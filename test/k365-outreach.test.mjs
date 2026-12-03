import assert from 'node:assert/strict';
import test from 'node:test';
import vm from 'node:vm';
import fs from 'node:fs';
import {createHmac} from 'node:crypto';
import {onRequestPost} from '../functions/api/meo-tool/outreach.js';

const secret='c'.repeat(64);
const nonce='A'.repeat(12);
const ref='sp_'+ nonce + createHmac('sha256',secret).update('k365.outreach.link.v1.'+nonce).digest('base64url').slice(0,12);
const sheetId='T'.repeat(44);
const signedUrl='https://script.google.com/macros/s/ABC/exec';
const env={K365_OUTREACH_ENABLED:'true',K365_SHEETS_SECRET:secret,K365_SHEETS_WEBAPP:signedUrl};
const makeRequest=(body={ref},options={})=>new Request(options.url||'https://spady.net/api/meo-tool/outreach',{
  method:'POST',headers:{'Content-Type':'application/json',Origin:options.origin||'https://spady.net',...options.headers},
  body:JSON.stringify(body),
});
test('outreach API is opt-in, production only, same-origin, and honours GPC', async()=>{
  for(const [req,settings,want] of [
    [makeRequest(),{},503],
    [makeRequest({ref},{url:'https://preview.pages.dev/api/meo-tool/outreach',origin:'https://preview.pages.dev'}),env,503],
    [makeRequest({ref},{origin:'https://example.org'}),env,403],
    [makeRequest({ref},{headers:{'Sec-GPC':'1'}}),env,204],
    [makeRequest({ref,email:'not allowed'}),env,400],
    [makeRequest({ref:'bad'}),env,400],
    [makeRequest({ref:'sp_'+'B'.repeat(24)}),env,204],
    [makeRequest({ref:'a'.repeat(1024)}),env,400],
  ]) assert.equal((await onRequestPost({request:req,env:settings})).status,want);
});
test('valid request forwards only the signed opaque identifier and accepts the Google receipt',async()=>{
  const saved=globalThis.fetch;
  const calls=[];
  globalThis.fetch=async(url,opts)=>{
    calls.push([url,opts]);
    if(calls.length===1) return new Response(null,{status:302,headers:{Location:'https://script.googleusercontent.com/macros/echo?ok=1'}});
    return Response.json({ok:true});
  };
  try{
    const response=await onRequestPost({request:makeRequest(),env});
    assert.equal(response.status,204);
    assert.equal(response.headers.get('Cache-Control'),'no-store');
    assert.equal(calls.length,2);
    assert.equal(calls[0][0],signedUrl);
    const data=JSON.parse(calls[0][1].body);
    assert.deepEqual(JSON.parse(data.payload),{kind:'outreach-access-v1',ref});
    assert.equal(data.digest,createHmac('sha256',env.K365_SHEETS_SECRET).update(data.timestamp+'.'+data.payload).digest('hex'));
    assert.deepEqual(Object.keys(calls[0][1].headers),['Content-Type']);
    assert.equal(calls[1][1].method,'GET');
    globalThis.fetch=async()=>new Response(null,{status:302,headers:{Location:'https://example.org/'}});
    assert.equal((await onRequestPost({request:makeRequest(),env})).status,502);
  }finally{globalThis.fetch=saved;}
});
test('Apps Script counts known active links only, locking and aggregating repeated hits',()=>{
  const headers=['送付識別ID','施設名','営業メール用リンク','計測状態','計測期限（JST）','アクセス回数','初回アクセス（JST）','最終アクセス（JST）'];
  const row=[ref,'QA','','有効','2099-12-31',0,'','',0];
  const props={K365_SHEETS_SECRET:env.K365_SHEETS_SECRET,K365_SHEET_ID:'intake',K365_OUTREACH_LEDGER_ID:sheetId};
  let clock=Date.parse('2026-12-03T03:00:00Z'),locked=false,calls=0;
  class FixedDate extends Date{static now(){return clock;}}
  const tab={getLastRow:()=>2,getRange(r,c,n,w){
    if(r===1)return {getValues:()=>[headers]};
    if(c===1&&w===1)return {createTextFinder:v=>({matchEntireCell:()=>({matchCase:()=>({findAll:()=>v===ref?[{getRow:()=>2}]:[]})})})};
    if(c===4)return {getValues:()=>[row.slice(3,8)]};
    assert.equal(c,6);return {setValues:([values])=>{assert(locked);row.splice(5,3,...values);}};
  }};
  const scope=vm.createContext({
    Date:FixedDate,
    PropertiesService:{getScriptProperties:()=>({getProperty:k=>props[k]})},
    ContentService:{MimeType:{JSON:'JSON'},createTextOutput:v=>({setMimeType:()=>JSON.parse(v)})},
    Utilities:{Charset:{UTF_8:'UTF'},computeHmacSha256Signature:(value,secret)=>Array.from(createHmac('sha256',secret).update(value).digest()),
      formatDate:(d,tz,format)=>new Date(+d+9*3600e3).toISOString().replace('T',' ').slice(0,format.length)},
    SpreadsheetApp:{openById:id=>{assert.equal(id,sheetId);calls++;return {getSheetByName:title=>{assert.equal(title,'口コミ365_リンク反応');return tab;}}},flush:()=>{}},
    LockService:{getScriptLock:()=>({tryLock:()=>locked=true,releaseLock:()=>locked=false})},
  });
  vm.runInContext(fs.readFileSync('docs/k365-diagnosis-sheets.gs','utf8'),scope);
  function send(id=ref,key=env.K365_SHEETS_SECRET){
    const payload=JSON.stringify({kind:'outreach-access-v1',ref:id}),timestamp=String(clock);
    return scope.doPost({postData:{contents:JSON.stringify({payload,timestamp,digest:createHmac('sha256',key).update(timestamp+'.'+payload).digest('hex')})}}).ok;
  }
  assert.equal(send(ref,'wrong'),false);assert.equal(calls,0);
  assert.equal(send('sp_'+'B'.repeat(24)),true);assert.equal(row[5],0);
  assert.equal(send(),true);assert.equal(row[5],1);assert.equal(row[6],'2026-12-03 12:00:00');
  clock+=60e3;assert.equal(send(),true);assert.equal(row[5],1);assert.equal(row[7],'2026-12-03 12:01:00');
  clock+=5*60e3;assert.equal(send(),true);assert.equal(row[5],2);assert.equal(row[6],'2026-12-03 12:00:00');
  row[3]='準備中';clock+=5*60e3;assert.equal(send(),true);assert.equal(row[5],2);
  row[3]='有効';row[4]='2026-12-02';assert.equal(send(),true);assert.equal(row[5],2);
});
test('lodging browser sends only the opaque identifier from a visible, production-only page',()=>{
  const hit=[];
  const source=fs.readFileSync('public/meo-tool3/outreach.js','utf8');
  function run(url='',gpc=false,visibilityState='visible'){
    const document={visibilityState,addEventListener(_,cb){this.visible=cb;},removeEventListener(){}};
    vm.runInNewContext(source,{location:new URL('https://spady.net/meo-tool3/'+url),document,navigator:{globalPrivacyControl:gpc},URLSearchParams,
      fetch:(target,opts)=>{hit.push([target,opts]);return Promise.resolve({ok:true});}});
    return document;
  }
  run('');run('?ref='+ref+'&ref='+ref);run('?ref='+ref,true);assert.equal(hit.length,0);
  const d=run('?ref='+ref,false,'hidden');assert.equal(hit.length,0);
  d.visibilityState='visible';d.visible();d.visible();assert.equal(hit.length,1);
  assert.equal(hit[0][0],'/api/meo-tool/outreach');
  assert.deepEqual(JSON.parse(hit[0][1].body),{ref});
  assert.equal(hit[0][1].credentials,'omit');
  assert.equal(hit[0][1].referrerPolicy,'no-referrer');
});

test('a repeat hit in one edge location does not call Sheets again within the cache window',async()=>{
  const previous=globalThis.fetch;
  const items=new Map();
  const cache={match:async req=>items.get(req.url),put:async(req,value)=>items.set(req.url,value)};
  let calls=0;
  globalThis.fetch=async()=>{calls++;return Response.json({ok:true});};
  try{
    const endpoint={env,cache};
    assert.equal((await onRequestPost({...endpoint,request:makeRequest()})).status,204);
    assert.equal((await onRequestPost({...endpoint,request:makeRequest()})).status,204);
    assert.equal(calls,1);
    assert(![...items.keys()][0].includes(ref));
  } finally {globalThis.fetch=previous;}
});
