// Temporary owner pairing only. Never used for diagnostic requests or group messages.
const NO_STORE = { 'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff' };
const limit = 16384;
const response = s => new Response(null,{status:s,headers:NO_STORE});
const bytes = s => new TextEncoder().encode(s);
const hmac = (secret,usage) => crypto.subtle.importKey('raw',bytes(secret),{name:'HMAC',hash:'SHA-256'},false,[usage]);

export async function onRequestPost({request,env}) {
  if (new URL(request.url).origin!=='https://spady.net' ||
    !/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(env.K365_SHEETS_WEBAPP||'') ||
    !/^[0-9a-f]{64}$/.test(env.K365_SHEETS_SECRET||'')) return response(404);
  let config;
  try { config=JSON.parse(env.K365_LINE_PAIRING_CONFIG||'null'); } catch {return response(404);}
  const now=Date.now();
  if (!config || !/^[0-9a-f]{32}$/.test(config.channelSecret||'') ||
      !/^Spady通知テスト [0-9a-f]{16}$/.test(config.code||'') ||
      !Number.isSafeInteger(config.expires) || config.expires<=now || config.expires-now>1800000) return response(404);
  const signature=request.headers.get('x-line-signature')||'';
  if (!/^[A-Za-z0-9+/]{43}=$/.test(signature)) return response(403);
  if (!/^application\/json(?:;|$)/i.test(request.headers.get('content-type')||'')) return response(415);
  if (Number(request.headers.get('content-length'))>limit || !request.body) return response(413);
  const reader=request.body.getReader();
  let body, total=0;
  try {
    const chunks=[];
    for (;;) {
      const {value,done}=await reader.read();
      if(done) break;
      total+=value.byteLength;
      if(total>limit){await reader.cancel();return response(413);}
      chunks.push(value);
    }
    body=new Uint8Array(await new Blob(chunks).arrayBuffer());
    const sig=Uint8Array.from(atob(signature),c=>c.charCodeAt(0));
    if(!await crypto.subtle.verify('HMAC',await hmac(config.channelSecret,'verify'),sig,body)) return response(403);
  } catch {return response(400);}
  let events;
  try {events=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(body)).events;} catch {return response(400);}
  if(!Array.isArray(events)) return response(400);
  const matches=events.filter(e=>e?.mode==='active' && e.type==='message' && Number.isSafeInteger(e.timestamp) &&
    Math.abs(e.timestamp-now)<300000 && e.source?.type==='user' && /^U[0-9a-f]{32}$/.test(e.source.userId||'') &&
    !e.source.groupId && !e.source.roomId && e.message?.type==='text' && e.message.text===config.code);
  if(matches.length!==1) return response(200);
  try {
    const payload=JSON.stringify({kind:'line-owner-pair',owner:matches[0].source.userId});
    const timestamp=String(Date.now());
    const digest=Array.from(new Uint8Array(await crypto.subtle.sign('HMAC',await hmac(env.K365_SHEETS_SECRET,'sign'),bytes(timestamp+'.'+payload))),
      b=>b.toString(16).padStart(2,'0')).join('');
    let r=await fetch(env.K365_SHEETS_WEBAPP,{method:'POST',redirect:'manual',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({timestamp,payload,digest}),signal:AbortSignal.timeout(12000)});
    if(r.status===302||r.status===303) {
      const location=r.headers.get('location')||'';
      if(!/^https:\/\/script\.googleusercontent\.com\/macros\/echo\?/.test(location)) return response(502);
      r=await fetch(location,{method:'GET',redirect:'manual',signal:AbortSignal.timeout(12000)});
    }
    if(!r.ok) return response(502);
    const ack=await r.json();
    return response(ack?.ok===true && ack.paired===true ? 200 : 409);
  } catch {return response(502);}
}
