// Only a dedicated Spady-owned Google Sheet. Never send to HQ or advertising systems.
const MAX = 4096;
const FIELDS = new Map([['store',120],['name',100],['email',200],['phone',32],['consent',3],['website',80],['outreach_ref',27],['request_key',36]]);
const REF = /^sp_[A-Za-z0-9_-]{24}$/;
const WEBAPP = /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/;
const KEY = /^[0-9a-f]{64}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const headers = { 'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff' };
const reply = (status, body = {ok:false}) => Response.json(body,{status,headers});
const configured = (request, env) => new URL(request.url).origin === 'https://spady.net' &&
  env.K365_SHEETS_ENABLED === 'true' && WEBAPP.test(env.K365_SHEETS_WEBAPP || '') &&
  KEY.test(env.K365_SHEETS_SECRET || '');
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
  if (!configured(request,env)) return reply(503);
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
        value.length > FIELDS.get(key) || /[\x00-\x1f\x7f]/.test(value)) return reply(400);
    data[key] = value.trim();
  }
  const digits = (data.phone || '').replace(/[^0-9]/g,'');
  if (!data.store || !data.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email || '') ||
      !/^[0-9+()\-\s]{6,32}$/.test(data.phone || '') || digits.length < 6 || digits.length > 15 ||
      data.consent !== 'yes' || data.website || !UUID.test(data.request_key || '') ||
      (data.outreach_ref && !REF.test(data.outreach_ref))) return reply(400);
  const payload = JSON.stringify({
    store:data.store,name:data.name,email:data.email,phone:data.phone,consent:'yes',
    ref:data.outreach_ref||'',request_key:data.request_key,
  });
  const timestamp = String(Date.now());
  try {
    const digest = await signature(env.K365_SHEETS_SECRET,timestamp,payload);
    const first = await fetch(env.K365_SHEETS_WEBAPP,{
      method:'POST',headers:{'Content-Type':'application/json'},redirect:'manual',
      body:JSON.stringify({timestamp,payload,digest}),signal:AbortSignal.timeout(15000),
    });
    let response=first;
    if (first.status === 302 || first.status === 303) {
      const redirect=first.headers.get('Location') || '';
      if (!/^https:\/\/script\.googleusercontent\.com\/macros\/echo\?/.test(redirect)) return reply(502);
      // A slow write must not consume the time allotted to retrieving its receipt.
      response=await fetch(redirect,{method:'GET',redirect:'error',signal:AbortSignal.timeout(15000)});
    }
    if (!response.ok) return reply(502);
    const ack=await response.json();
    if (ack?.ok !== true || ack.request_key !== data.request_key || !/^SP-[0-9a-f-]{36}$/.test(ack.id)) return reply(502);
    return reply(200,{ok:true});
  } catch { return reply(502); }
}
