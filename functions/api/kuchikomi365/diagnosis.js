// Dedicated recipient only. Never borrow a generic webhook or send to HQ directly.
const MAX = 4096;
const FIELDS = new Map([['store',120],['name',100],['email',200],['phone',32],['consent',3],['website',80],['outreach_ref',27]]);
const REF = /^sp_[A-Za-z0-9_-]{24}$/;
const WEBHOOK = /^https:\/\/open(?:-jp)?\.larksuite\.com\/open-apis\/bot\/v2\/hook\/[a-zA-Z0-9-]+$/;
const headers = { 'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff' };
const reply = (status, body = {ok:false}) => Response.json(body,{status,headers});
const safe = value => value.replaceAll('<','＜').replaceAll('>','＞');

export async function onRequestPost({request, env}) {
  const origin = new URL(request.url).origin;
  if (request.headers.get('Origin') !== origin || (request.headers.get('Sec-Fetch-Site') || 'same-origin') !== 'same-origin') return reply(403);
  // The preview cannot receive customer data, regardless of any existing Pages credentials.
  if (origin !== 'https://spady.net' || env.K365_DIAGNOSIS_ENABLED !== 'true' || !WEBHOOK.test(env.K365_DIAGNOSIS_LARK_WEBHOOK || '')) return reply(503);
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
  if (!data.store || !data.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email || '') ||
      (data.phone && !/^[0-9+()\-\s]{6,32}$/.test(data.phone)) || data.consent !== 'yes' || data.website ||
      (data.outreach_ref && !REF.test(data.outreach_ref))) return reply(400);

  const id = 'SP-' + crypto.randomUUID();
  const content = [
    '【口コミ365・無料診断申込】', '紹介ID：' + id, '店舗・施設：' + safe(data.store),
    '担当者：' + safe(data.name), 'メール：' + safe(data.email), ...(data.phone ? ['電話：' + data.phone] : []),
    ...(data.outreach_ref ? ['メール送付識別ID：' + data.outreach_ref] : []),
    '受付日時（UTC）：' + new Date().toISOString(), '本部への情報共有に同意済み',
  ].join('\n');
  try {
    const response = await fetch(env.K365_DIAGNOSIS_LARK_WEBHOOK,{
      method:'POST',headers:{'Content-Type':'application/json'},redirect:'error',
      body:JSON.stringify({msg_type:'text',content:{text:content}}),signal:AbortSignal.timeout(8000),
    });
    if (!response.ok) return reply(502);
    const payload = await response.json();
    if (!payload || (payload.code ?? payload.StatusCode) !== 0) return reply(502);
    return reply(200,{ok:true});
  } catch { return reply(502); }
}
