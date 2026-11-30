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
  ack={...ack,request_key:'wrong'};
  assert.equal((await onRequestPost({request:req(),env})).status,502);
  redirect='https://other.example/';
  assert.equal((await onRequestPost({request:req(),env})).status,502);
  assert.equal(called,5);
});
test('Apps Script rejects fake signatures; stores literal input and deduplicates retry',()=>{
  const rows=[];
  const script=readFileSync(new URL('../docs/k365-diagnosis-sheets.gs',import.meta.url),'utf8');
  const tab={getLastRow:()=>1+rows.length,getRange:(row,col)=>(
    row===1?{getValues:()=>[ctx.headers]}:col===12?{
      createTextFinder:v=>({matchEntireCell:()=>({findNext:()=>rows.some(a=>a[11]===v)?{getRow:()=>2}:null})})
    }:{getValues:()=>[rows[row-2].slice(1,8).map(v=>String(v).replace(/^'/,''))]}
  ),appendRow:r=>rows.push(r)};
  const ctx=vm.createContext({
    ContentService:{createTextOutput:v=>({setMimeType:()=>JSON.parse(v)}),MimeType:{JSON:'json'}},
    PropertiesService:{getScriptProperties:()=>({getProperty:k=>k.endsWith('ID')?'private-sheet':env.K365_SHEETS_SECRET})},
    Utilities:{Charset:{UTF_8:'utf8'},computeHmacSha256Signature:(s,k)=>[...createHmac('sha256',k).update(s).digest()],getUuid:()=>resultId.slice(3),formatDate:()=>('2026-11-30 09:30:00')},
    LockService:{getScriptLock:()=>({tryLock:()=>true,releaseLock(){}})},
    SpreadsheetApp:{openById:()=>({getSheetByName:()=>tab}),flush(){}},
  });
  vm.runInContext(script+'\nthis.headers=K365_HEADERS;this.receive=doPost;',ctx);
  const submit=(over={},valid=true)=>{
    const payload=JSON.stringify({...data,ref:'',...over}),timestamp=String(Date.now());
    const digest=valid?createHmac('sha256',env.K365_SHEETS_SECRET).update(timestamp+'.'+payload).digest('hex'):'0'.repeat(64);
    return ctx.receive({postData:{contents:JSON.stringify({payload,timestamp,digest})}});
  };
  assert.equal(submit({},false).ok,false);
  assert.equal(submit({consent:'no'}).ok,false);
  assert.equal(rows.length,0);
  assert.deepEqual({...submit()},{ok:true,id:resultId,request_key:key});
  assert.equal(rows[0][2],"'=1+1");
  assert.equal(rows[0][5],"'0115550100");
  assert.equal(submit().ok,true);
  assert.equal(submit({store:'different'}).ok,false);
  assert.equal(rows.length,1);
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
