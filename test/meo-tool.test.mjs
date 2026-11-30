import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHmac} from 'node:crypto';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {onRequestGet,onRequestPost} from '../functions/api/meo-tool/diagnosis.js';
const env={K365_SHEETS_ENABLED:'true',K365_SHEETS_WEBAPP:'https://script.google.com/macros/s/test/exec',K365_SHEETS_SECRET:'1'.repeat(64)};
const url='https://spady.net/api/meo-tool/diagnosis';
const key='00000000-0000-4000-8000-000000000001';
const data={store:'=1+1',name:'テスト担当',email:'test@example.invalid',phone:'0115550100',consent:'yes',request_key:key};
const resultId='SP-00000000-0000-4000-8000-000000000002';
const req=(d=data,u=url,o=new URL(u).origin)=>{
  const body=new FormData; for(const [k,v] of Object.entries(d)) body.set(k,v);
  return new Request(u,{method:'POST',headers:{Origin:o},body});
};
test('Pages sends only a signed, valid application and requires matching Google receipt',async t=>{
  let ack={ok:true,id:resultId,request_key:key}, called=0, redirect='https://script.googleusercontent.com/macros/echo?x=1';
  t.mock.method(globalThis,'fetch', async (target,options)=>{
    called++;
    if (target.startsWith('https://script.google.com/')) {
      assert.equal(options.method,'POST');
      const {timestamp,payload,digest}=JSON.parse(options.body);
      assert.equal(digest,createHmac('sha256',env.K365_SHEETS_SECRET).update(timestamp+'.'+payload).digest('hex'));
      assert.equal(JSON.parse(payload).phone,data.phone);
      return new Response(null,{status:302,headers:{Location:redirect}});
    }
    assert.equal(options.method,'GET'); assert.equal(options.body,undefined);
    if (options.redirect === 'error') throw new TypeError('unsupported redirect mode in deployed Worker');
    assert.equal(options.redirect,'manual');
    return Response.json(ack);
  });
  assert.deepEqual(await onRequestGet({request:new Request(url),env}).json(),{ready:true});
  assert.deepEqual(await onRequestGet({request:new Request(url),env:{}}).json(),{ready:false});
  assert.equal((await onRequestPost({request:req(),env:{}})).status,503);
  assert.equal((await onRequestPost({request:req(data,'https://preview.example/api/meo-tool/diagnosis'),env})).status,503);
  assert.equal((await onRequestPost({request:req(data,url,'https://wrong.example'),env})).status,403);
  for(const fields of [{phone:''},{phone:'------'},{consent:''},{website:'bot'},{request_key:'bad'}])
    assert.equal((await onRequestPost({request:req({...data,...fields}),env})).status,400);
  assert.equal(called,0);
  assert.deepEqual(await (await onRequestPost({request:req(),env})).json(),{ok:true});
  assert.equal(called,2);
  ack={...ack,id:'SP-001'};
  assert.equal((await onRequestPost({request:req(),env})).status,200);
  ack={...ack,id:'SP-000'};
  assert.equal((await onRequestPost({request:req(),env})).status,502);
  ack={...ack,request_key:'wrong',id:resultId};
  assert.equal((await onRequestPost({request:req(),env})).status,502);
  redirect='https://other.example/';
  assert.equal((await onRequestPost({request:req(),env})).status,502);
  assert.equal(called,9);
});
test('Apps Script rejects fake signatures; stores literal input and deduplicates retry',()=>{
  const rows=[], numbers=new Map();
  const script=readFileSync(new URL('../docs/k365-diagnosis-sheets.gs',import.meta.url),'utf8');
  const tab={getLastRow:()=>1+rows.length,getRange:(row,col,height,width)=>(
    row===2&&col===2&&width===1?{getValues:()=>rows.slice(0,height).map(r=>[r[1]])}:row===1?{getValues:()=>[col===23?ctx.sourceHeaders:col===18?ctx.extraHeaders:ctx.headers]}:col===23?{getValues:()=>[rows[row-2].slice(22,24)]}:col===18?{getValues:()=>[Array.from({length:5},(_,i)=>String(rows[row-2][17+i]??'').replace(/^'/,''))]}:col===12?{
      createTextFinder:v=>({matchEntireCell:()=>({findNext:()=>{const i=rows.findIndex(a=>a[11]===v);return i>=0?{getRow:()=>i+2}:null}})})
    }:{getValues:()=>[rows[row-2].slice(1,8).map(v=>String(v).replace(/^'/,''))]}
  ),appendRow:r=>rows.push(r)};
  const ctx=vm.createContext({
    ContentService:{createTextOutput:v=>({setMimeType:()=>JSON.parse(v)}),MimeType:{JSON:'json'}},
    PropertiesService:{getScriptProperties:()=>({getProperty:k=>k==='K365_SHEET_ID'?'private-sheet':k==='K365_SHEETS_SECRET'?env.K365_SHEETS_SECRET:(numbers.get(k)||null),setProperty:(k,v)=>numbers.set(k,v)})},
    Utilities:{Charset:{UTF_8:'utf8'},computeHmacSha256Signature:(s,k)=>[...createHmac('sha256',k).update(s).digest()],getUuid:()=>resultId.slice(3),formatDate:()=>('2026-11-30 09:30:00')},
    LockService:{getScriptLock:()=>({tryLock:()=>true,releaseLock(){}})},
    SpreadsheetApp:{openById:()=>({getSheetByName:()=>tab}),flush(){}},
  });
  vm.runInContext(script+'\nthis.headers=K365_HEADERS;this.extraHeaders=K365_EXTRA_HEADERS;this.sourceHeaders=["申込LP","流入区分"];this.receive=doPost;',ctx);
  const submit=(over={},valid=true)=>{
    const payload=JSON.stringify({...data,ref:'',...over}),timestamp=String(Date.now());
    const digest=valid?createHmac('sha256',env.K365_SHEETS_SECRET).update(timestamp+'.'+payload).digest('hex'):'0'.repeat(64);
    return ctx.receive({postData:{contents:JSON.stringify({payload,timestamp,digest})}});
  };
  assert.equal(submit({},false).ok,false);
  assert.equal(submit({consent:'no'}).ok,false);
  assert.equal(rows.length,0);
  assert.deepEqual({...submit()},{ok:true,id:'SP-001',request_key:key});
  assert.equal(rows[0][1],'SP-001');
  assert.match(rows[0][15],/紹介ID：SP-001/);
  assert.equal(rows[0][2],"'=1+1");
  assert.equal(rows[0][5],"'0115550100");
  assert.equal(submit().id,'SP-001');
  assert.equal(submit({store:'different'}).ok,false);
  assert.equal(rows.length,1);
  const more={name:'姓 名',last_name:'姓',first_name:'名',consultation:'=1+1\n複数行',location:'北海道',store_count:'2店舗',
    request_key:'00000000-0000-4000-8000-000000000003'};
  assert.equal(submit({...more,consultation:''}).ok,false);
  assert.equal(submit(more).id,'SP-002');
  assert.deepEqual(Array.from(rows[1].slice(17)),["'姓","'名","'=1+1\n複数行","'北海道","'2店舗"]);
  assert.equal(submit(more).ok,true);
  assert.equal(submit({...more,consultation:'changed'}).ok,false);
  assert.equal(rows.length,2);
  rows.splice(1,1); // Removing the last row must not reuse its ID.
  const third={...more,request_key:'00000000-0000-4000-8000-000000000004'};
  assert.equal(submit(third).id,'SP-003');
  rows.push([null,'SP-050']);
  const fourth={...more,request_key:'00000000-0000-4000-8000-000000000005'};
  assert.equal(submit(fourth).id,'SP-051');
  const fifth={...more,request_key:'00000000-0000-4000-8000-000000000006',lp_source:'lodging',lead_channel:'meta_ads'};
  assert.equal(submit(fifth).id,'SP-052');
  assert.deepEqual(Array.from(rows.at(-1).slice(22,24)),['lodging','meta_ads']);
  assert.equal(submit(fifth).id,'SP-052');
  assert.equal(submit({...fifth,lead_channel:'email'}).ok,false);
});
test('Published route keeps requested phone, consent, prominent fallback and no HubSpot',()=>{
  const html=readFileSync(new URL('../public/meo-tool/index.html',import.meta.url),'utf8');
  assert.match(html,/rel="canonical" href="https:\/\/spady.net\/meo-tool\//);
  assert.match(html,/id="formUnavailable"/);
  assert.match(html,/id="diagnosisForm"[^>]+hidden/);
  assert.match(html,/name="phone"[^>]+required/);
  assert.match(html,/ name="consent"[^>]+required/);
  assert.doesNotMatch(html,/hubspot|noindex/);
});
test('LINE sends copy-ready text only to the fixed personal account after sheet acceptance',()=>{
  const rows=[['JST','SP-001','架空のお店','SECRET PERSON','secret@example.invalid','0115550100','同意済み','sp_Abcdefghijklmnopqrstuvw','新規','','',key,'待機',0,'','',Date.now()+100000]];
  const sent=[];
  let result=200, enabled='true', owner='U'+'a'.repeat(32);
  const tab={getLastRow:()=>2,getRange:(row,col)=>row===1?{getValues:()=>[ctx.headers]}:
    (row===2&&col===13?{
      createTextFinder:()=>({matchEntireCell:()=>({findAll:()=>[{getRow:()=>2}]})}),
      setValue:v=>{rows[0][12]=v},setValues:([vs])=>{rows[0].splice(12,3,...vs)}
    }:{getValues:()=>[rows[0]]})};
  const ctx=vm.createContext({
    PropertiesService:{getScriptProperties:()=>({getProperty:k=>({
      K365_LINE_ENABLED:enabled,K365_LINE_OWNER_USER_ID:owner,K365_LINE_ACCESS_TOKEN:'synthetic-token',K365_SHEET_ID:'private-sheet'
    })[k]})},
    SpreadsheetApp:{openById:()=>({getSheetByName:()=>tab})},
    LockService:{getUserLock:()=>({tryLock:()=>true,releaseLock(){}})},
    UrlFetchApp:{fetch:(url,options)=>{sent.push([url,options]);return {
      getResponseCode:()=>result,getAllHeaders:()=>result===409?{'x-line-accepted-request-id':'test'}:{}
    }}},
  });
  vm.runInContext(readFileSync(new URL('../docs/k365-diagnosis-sheets.gs',import.meta.url),'utf8')+'\nthis.headers=K365_HEADERS;this.run=notifyK365Owner;',ctx);
  enabled='false'; ctx.run(); assert.equal(sent.length,0);
  enabled='true'; owner='C'+'a'.repeat(32); ctx.run(); assert.equal(sent.length,0);
  owner='U'+'a'.repeat(32); result=503; ctx.run(); assert.equal(sent.length,1); assert.equal(rows[0][12],'待機');
  rows[0][14]=0; result=409; ctx.run(); assert.equal(sent.length,2); assert.equal(rows[0][12],'LINE受付済み');
  ctx.run(); assert.equal(sent.length,2);
  const [url,opts]=sent[0];
  assert.equal(url,'https://api.line.me/v2/bot/message/push');
  assert.equal(opts.headers['X-Line-Retry-Key'],key);
  const actual=JSON.parse(opts.payload);
  assert.equal(actual.to,owner);
  assert.equal(actual.messages.length,2);
  assert.match(actual.messages[1].text,/紹介ID：SP-001/);
  assert.match(actual.messages[1].text,/架空のお店[\s\S]*0115550100/);
  assert.doesNotMatch(opts.payload,/secret@example|SECRET PERSON|sp_Abcdef/);
});

test('the signed Google write and redirect lookup have independent deadlines',async t=>{
  let writeSignal, call=0;
  t.mock.method(globalThis,'fetch',async (target, options)=>{
    call++;
    if(call===1){
      writeSignal=options.signal;
      return new Response(null,{status:302,headers:{Location:'https://script.googleusercontent.com/macros/echo?x=1'}});
    }
    // A write may use almost all of its time budget. That does not spend
    // the separate budget for a safe GET of the receipt.
    assert.notEqual(options.signal,writeSignal);
    assert.equal(options.signal.aborted,false);
    return Response.json({ok:true,id:resultId,request_key:key});
  });
  const result=await onRequestPost({request:req(),env});
  assert.equal(result.status,200);
  assert.deepEqual(await result.json(),{ok:true});
  assert.equal(call,2);
});

test('a paused deployment runs only an authenticated fixed-payload receipt check', async t=>{
  const paused={...env,K365_SHEETS_ENABLED:'false'};
  const stamp=String(Date.now());
  const tag=createHmac('sha256',env.K365_SHEETS_SECRET).update('spady-k365-probe.v1.'+stamp).digest('hex');
  const probeHeaders={Origin:'https://spady.net','x-spady-k365-probe':stamp+'.'+tag};
  let calls=0;
  t.mock.method(globalThis,'fetch', async (target, opts)=>{
    calls++;
    if(calls===1){
      const p=JSON.parse(JSON.parse(opts.body).payload);
      assert.equal(p.store,'Spady 受付診断テスト・転送禁止');
      assert.equal(p.email,'qa@example.invalid');
      return new Response(null,{status:302,headers:{Location:'https://script.googleusercontent.com/macros/echo?x=1'}});
    }
    throw new Error('must not reveal this upstream error');
  });
  assert.equal((await onRequestPost({request:req(),env:paused})).status,503);
  assert.equal((await onRequestPost({request:new Request(url,{method:'POST',headers:{...probeHeaders,'x-spady-k365-probe':'wrong'}}),env:paused})).status,503);
  assert.equal(calls,0);
  const checked=await onRequestPost({request:new Request(url,{method:'POST',headers:probeHeaders}),env:paused});
  assert.deepEqual(await checked.json(),{ok:false,stage:'receipt_fetch'});
  assert.equal(calls,2);
});

test('new form accepts split names, required multiline consultation and optional store details',async t=>{
  const next={...data,last_name:'井上',first_name:'太郎',consultation:'口コミの整理\n返信も相談したい',location:'北海道',store_count:'3〜5店舗'};
  delete next.name;
  const payloads=[];
  t.mock.method(globalThis,'fetch',async (_target,options)=>{
    payloads.push(JSON.parse(JSON.parse(options.body).payload));
    return Response.json({ok:true,id:resultId,request_key:key});
  });
  const html=readFileSync(new URL('../public/meo-tool/index.html',import.meta.url),'utf8');
  for(const field of ['last_name','first_name','consultation']) assert.match(html,new RegExp('name="'+field+'"[^>]+required'));
  assert.match(html,/<select name="store_count"/);
  for(const invalid of [{consultation:'  '},{first_name:''},{store_count:'unlisted'},{location:'複数\n行'}]) {
    assert.equal((await onRequestPost({request:req({...next,...invalid}),env})).status,400);
  }
  assert.equal(payloads.length,0);
  assert.equal((await onRequestPost({request:req(next),env})).status,200);
  assert.equal(payloads[0].name,'井上 太郎');
  assert.equal(payloads[0].consultation,next.consultation);
  assert.equal(payloads[0].location,'北海道');
  assert.equal(payloads[0].store_count,'3〜5店舗');
  assert.equal((await onRequestPost({request:req({...next,location:'',store_count:''}),env})).status,200);
});

test('LINE pairing accepts only a signed timely one-to-one message with the exact setup code', async t=>{
  const {onRequestPost: pair}=await import('../functions/api/meo-tool/line-pairing.js');
  const stamp=Date.now(), code='Spady通知テスト 72a667fa97a10a34', channelSecret='b'.repeat(32);
  const cfg={...env,K365_LINE_PAIRING_CONFIG:JSON.stringify({channelSecret,code,expires:stamp+600000})};
  const endpoint='https://spady.net/api/meo-tool/line-pairing';
  const owner='U'+'c'.repeat(32);
  const event={mode:'active',type:'message',timestamp:stamp,source:{type:'user',userId:owner},message:{type:'text',text:code}};
  let calls=0;
  t.mock.method(globalThis,'fetch',async (target, options)=>{
    calls++;
    assert.equal(target,env.K365_SHEETS_WEBAPP);
    const {timestamp,payload,digest}=JSON.parse(options.body);
    assert.deepEqual(JSON.parse(payload),{kind:'line-owner-pair',owner});
    assert.equal(digest,createHmac('sha256',env.K365_SHEETS_SECRET).update(timestamp+'.'+payload).digest('hex'));
    return Response.json({ok:true,paired:true});
  });
  const send=(events, sign=true, at=endpoint)=>{
    const body=JSON.stringify({events});
    return pair({request:new Request(at,{method:'POST',headers:{'x-line-signature':createHmac('sha256',sign?channelSecret:'wrong').update(body).digest('base64'),'content-type':'application/json'},body}),env:cfg});
  };
  assert.equal((await send([event],false)).status,403);
  assert.equal((await send([event],true,'https://preview.example/api/meo-tool/line-pairing')).status,404);
  assert.equal((await send([])).status,200);
  assert.equal((await send([{...event,source:{type:'group',groupId:'C'+'a'.repeat(32),userId:owner}}])).status,200);
  assert.equal((await send([{...event,message:{type:'text',text:'wrong'}}])).status,200);
  assert.equal((await send([{...event,timestamp:stamp-1800000}])).status,200);
  assert.equal(calls,0);
  assert.equal((await send([event])).status,200);
  assert.equal(calls,1);
});

test('LINE pairing saves a confirmed profile only once and does not turn on notifications',()=>{
  const script=readFileSync(new URL('../docs/k365-diagnosis-sheets.gs',import.meta.url),'utf8');
  const props=new Map([['K365_LINE_PAIRING_UNTIL',String(Date.now()+600000)],['K365_LINE_ACCESS_TOKEN','fake-test-token']]);
  const api={getProperty:k=>props.get(k),setProperty:(k,v)=>props.set(k,v),deleteProperty:k=>props.delete(k)};
  const id='U'+'a'.repeat(32);
  let status=404;
  let attempts=0;
  const c=vm.createContext({
    ContentService:{createTextOutput:v=>({setMimeType:()=>JSON.parse(v)}),MimeType:{JSON:'json'}},
    LockService:{getScriptLock:()=>({tryLock:()=>true,releaseLock(){}})},
    UrlFetchApp:{fetch:(url,opt)=>{attempts++;assert.equal(url,'https://api.line.me/v2/bot/profile/'+id);
      assert.equal(opt.headers.Authorization,'Bearer fake-test-token');
      return {getResponseCode:()=>status,getContentText:()=>JSON.stringify({userId:id})};}},
  });
  vm.runInContext(script+'\nthis.pair=k365PairOwner;',c);
  assert.equal(c.pair(api,{kind:'line-owner-pair',owner:'C'+'a'.repeat(32)}).ok,false);
  assert.equal(c.pair(api,{kind:'line-owner-pair',owner:id}).ok,false);
  assert.equal(props.has('K365_LINE_OWNER_USER_ID'),false);
  status=200;
  assert.equal(c.pair(api,{kind:'line-owner-pair',owner:id}).paired,true);
  assert.equal(c.pair(api,{kind:'line-owner-pair',owner:id}).ok,false);
  assert.equal(attempts,2);
  assert.equal(props.get('K365_LINE_OWNER_USER_ID'),id);
  assert.equal(props.has('K365_LINE_ENABLED'),false);
  assert.equal(props.has('K365_LINE_PAIRING_UNTIL'),false);
});

test('source metadata is allowlisted and forwarded only after the private sheet rollout is enabled',async t=>{
  const seen=[];
  t.mock.method(globalThis,'fetch',async (_url,options)=>{
    seen.push(JSON.parse(JSON.parse(options.body).payload));
    return Response.json({ok:true,id:resultId,request_key:key});
  });
  const src={...data,lp_source:'salon',lead_channel:'email'};
  const enabled={...env,K365_SHEETS_ATTRIBUTION:'true'};
  assert.equal((await onRequestPost({request:req(src),env})).status,200);
  assert.equal(seen.at(-1).lp_source,undefined);
  assert.equal((await onRequestPost({request:req(src),env:enabled})).status,200);
  assert.equal(seen.at(-1).lp_source,'salon');
  assert.equal(seen.at(-1).lead_channel,'email');
  assert.equal((await onRequestPost({request:req({...src,lead_channel:'private@example.invalid'}),env:enabled})).status,400);
  assert.equal(seen.length,2);
});
