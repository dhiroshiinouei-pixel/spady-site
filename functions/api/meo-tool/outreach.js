// First-party access measurement for individually issued lodging links.
const refPattern = /^sp_[A-Za-z0-9_-]{24}$/;
const appPattern = /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/;
const maxBody = 80;
const reply = status => new Response(null, {status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
export async function onRequestPost({request,env}) {
  const origin = new URL(request.url).origin;
  if (origin !== 'https://spady.net' || env.K365_OUTREACH_ENABLED !== 'true' ||
      !appPattern.test(env.K365_SHEETS_WEBAPP || '') || !/^[a-f0-9]{64}$/.test(env.K365_SHEETS_SECRET || '')) return reply(503);
  if (request.headers.get('Origin') !== origin ||
      (request.headers.get('Sec-Fetch-Site') || 'same-origin') !== 'same-origin') return reply(403);
  if (request.headers.get('Sec-GPC') === '1') return reply(204);
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('Content-Type') || '') ||
      Number(request.headers.get('Content-Length') || 0) > maxBody || !request.body) return reply(400);
  let data;
  try {
    const reader=request.body.getReader(), bytes=new Uint8Array(maxBody);
    let length=0;
    while (true) {
      const {done,value}=await reader.read();
      if (done) break;
      if (length + value.length > maxBody) { await reader.cancel(); return reply(400); }
      bytes.set(value,length);
      length+=value.length;
    }
    data=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes.subarray(0,length)));
  } catch { return reply(400); }
  if (!data || typeof data.ref !== 'string' || !refPattern.test(data.ref) || Object.keys(data).length !== 1) return reply(400);
  try {
    const payload=JSON.stringify({kind:'outreach-access-v1',ref:data.ref});
    const timestamp=String(Date.now()), enc=new TextEncoder();
    const key=await crypto.subtle.importKey('raw',enc.encode(env.K365_SHEETS_SECRET),{name:'HMAC',hash:'SHA-256'},false,['sign']);
    const digest=Array.from(new Uint8Array(await crypto.subtle.sign('HMAC',key,enc.encode(timestamp+'.'+payload))),
      byte=>byte.toString(16).padStart(2,'0')).join('');
    let result=await fetch(env.K365_SHEETS_WEBAPP,{method:'POST',headers:{'Content-Type':'application/json'},redirect:'manual',
      signal:AbortSignal.timeout(7000),body:JSON.stringify({timestamp,payload,digest})});
    if (result.status===302 || result.status===303) {
      const target=result.headers.get('Location') || '';
      if (!/^https:\/\/script\.googleusercontent\.com\/macros\/echo\?/.test(target)) return reply(502);
      result=await fetch(target,{method:'GET',redirect:'manual',signal:AbortSignal.timeout(7000)});
    }
    return reply(result.ok && (await result.json())?.ok===true ? 204 : 502);
  } catch { return reply(502); }
}
