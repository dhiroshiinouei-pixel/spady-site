// Only a dedicated Spady-owned Google Sheet. Never send to HQ or advertising systems.
const MAX = 16384;
const FIELDS = new Map([['store',120],['name',100],['last_name',49],['first_name',49],['consultation',1000],['location',100],['store_count',20],['email',200],['phone',32],['consent',3],['website',80],['outreach_ref',27],['request_key',36],['lp_source',12],['lead_channel',12]]);
const LP_SOURCES = new Set(['general','restaurant','lodging','salon']);
const LEAD_CHANNELS = new Set(['outreach','email','meta_ads','google_ads','other_paid','unattributed']);
const DETAILS = ['last_name','first_name','consultation','location','store_count'];
const STORE_COUNTS = new Set(['','1店舗','2店舗','3〜5店舗','6〜10店舗','11店舗以上']);
const REF = /^sp_[A-Za-z0-9_-]{24}$/;
const WEBAPP = /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/;
const KEY = /^[0-9a-f]{64}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const headers = { 'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff' };
const reply = (status, body = {ok:false}) => Response.json(body,{status,headers});
const hasConnection = (request, env) => new URL(request.url).origin === 'https://spady.net' &&
  WEBAPP.test(env.K365_SHEETS_WEBAPP || '') && KEY.test(env.K365_SHEETS_SECRET || '');
const configured = (request, env) => env.K365_SHEETS_ENABLED === 'true' && hasConnection(request,env);
export function onRequestGet({request, env}) {
  return reply(200, {ready: configured(request, env)});
}
async function signature(secret, timestamp, payload) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw',enc.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);
  return Array.from(new Uint8Array(await crypto.subtle.sign('HMAC',key,enc.encode(timestamp + '.' + payload))),
    v => v.toString(16).padStart(2,'0')).join('');
}

export async function onRequestPost({request, env}) {
  const origin = new URL(request.url).origin;
  if (request.headers.get('Origin') !== origin || (request.headers.get('Sec-Fetch-Site') || 'same-origin') !== 'same-origin') return reply(403);
  // The preview cannot receive customer data, even with production secrets.
  if (!configured(request,env)) {
    // Synthetic owner-only check; never accepts an applicant-provided payload while paused.
    const check = request.headers.get('x-spady-k365-probe') || '';
    const match = /^(\d{13})\.([0-9a-f]{64})$/.exec(check);
    if (!hasConnection(request,env) || !match || Math.abs(Date.now()-Number(match[1])) > 90000 || request.body) return reply(503);
    const expected = await signature(env.K365_SHEETS_SECRET,'spady-k365-probe.v1',match[1]);
    let diff = 0;
    for(let i=0;i<64;i++) diff |= expected.charCodeAt(i) ^ match[2].charCodeAt(i);
    if (diff) return reply(503);
    // The same signed diagnostic may safely be retried during its short validity.
    const k = match[2];
    const requestKey = `${k.slice(0,8)}-${k.slice(8,12)}-4${k.slice(13,16)}-8${k.slice(17,20)}-${k.slice(20,32)}`;
    return storeReceipt(env,{store:'Spady 受付診断テスト・転送禁止',name:'Spady QA',email:'qa@example.invalid',
      phone:'0000000000',consent:'yes',ref:'',request_key:requestKey},true);
  }
  const type = request.headers.get('Content-Type') || '';
  if (!/^multipart\/form-data;/i.test(type)) return reply(415);
  if (Number(request.headers.get('Content-Length')) > MAX) return reply(413);
  const reader = request.body?.getReader();
  if (!reader) return reply(400);
  const chunks = [];
  let size = 0;
  let form;
  try {
    for (;;) {
      const {done, value} = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX) { await reader.cancel(); return reply(413); }
      chunks.push(value);
    }
    form = await new Response(new Blob(chunks),{headers:{'Content-Type':type}}).formData();
  } catch { return reply(400); }
  const data = Object.create(null);
  for (const [key, value] of form) {
    if (!FIELDS.has(key) || Object.hasOwn(data,key) || typeof value !== 'string' ||
        value.length > FIELDS.get(key) || (key === 'consultation' ? /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/ : /[\x00-\x1f\x7f]/).test(value)) return reply(400);
    data[key] = (key === 'consultation' ? value.replace(/\r\n?/g, '\n') : value).trim();
  }
  const attributed = Object.hasOwn(data,'lp_source') || Object.hasOwn(data,'lead_channel');
  if (attributed && (!LP_SOURCES.has(data.lp_source) || !LEAD_CHANNELS.has(data.lead_channel))) return reply(400);
  const extended = DETAILS.some(k => Object.hasOwn(data,k));
  if (extended) {
    if (Object.hasOwn(data,'name') || !data.last_name || !data.first_name || !data.consultation ||
        !STORE_COUNTS.has(data.store_count || '')) return reply(400);
    data.name = data.last_name + ' ' + data.first_name;
  }
  const digits = (data.phone || '').replace(/[^0-9]/g,'');
  if (!data.store || !data.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email || '') ||
      !/^[0-9+()\-\s]{6,32}$/.test(data.phone || '') || digits.length < 6 || digits.length > 15 ||
      data.consent !== 'yes' || data.website || !UUID.test(data.request_key || '') ||
      (data.outreach_ref && !REF.test(data.outreach_ref))) return reply(400);
  return storeReceipt(env,{store:data.store,name:data.name,email:data.email,phone:data.phone,consent:'yes',
    ref:data.outreach_ref||'',request_key:data.request_key,
    ...(attributed && env.K365_SHEETS_ATTRIBUTION === 'true'
      ? {lp_source:data.lp_source,lead_channel:data.outreach_ref ? 'outreach' : data.lead_channel} : {}),
    ...(extended ? Object.fromEntries(DETAILS.map(k => [k,data[k] || ''])) : {})});
}
async function storeReceipt(env,data,diagnostic=false) {
  const payload=JSON.stringify(data);
  const timestamp=String(Date.now());
  let stage='write_fetch';
  // Only an authenticated synthetic probe can see these fixed stage labels.
  const fail=()=>diagnostic?reply(200,{ok:false,stage}):reply(502);
  try {
    const digest=await signature(env.K365_SHEETS_SECRET,timestamp,payload);
    const first=await fetch(env.K365_SHEETS_WEBAPP,{
      method:'POST',headers:{'Content-Type':'application/json'},redirect:'manual',
      body:JSON.stringify({timestamp,payload,digest}),signal:AbortSignal.timeout(15000),
    });
    let response=first;
    if(first.status===302 || first.status===303) {
      stage='redirect_target';
      const redirect=first.headers.get('Location') || '';
      if(!/^https:\/\/script\.googleusercontent\.com\/macros\/echo\?/.test(redirect)) return fail();
      stage='receipt_fetch';
      // Pages compatibility may reject redirect:'error' before sending.
      // No further redirect is followed: any non-2xx receipt is rejected below.
      response=await fetch(redirect,{method:'GET',redirect:'manual',signal:AbortSignal.timeout(15000)});
    }
    stage='receipt_http';
    if(!response.ok) return fail();
    stage='receipt_json';
    const ack=await response.json();
    stage='receipt_match';
    if(ack?.ok!==true || ack.request_key!==data.request_key || !/^SP-(?:(?!0+$)\d{3,9}|[0-9a-f-]{36})$/.test(ack.id)) return fail();
    return reply(200,{ok:true});
  } catch {return fail();}
}
