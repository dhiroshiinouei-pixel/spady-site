import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {onRequestPost} from '../functions/api/kuchikomi365/diagnosis.js';

const path='/api/kuchikomi365/diagnosis', live='https://spady.net';
const env={K365_DIAGNOSIS_ENABLED:'true',K365_DIAGNOSIS_LARK_WEBHOOK:'https://open.larksuite.com/open-apis/bot/v2/hook/test'};
const fields={store:'架空店舗',name:'架空担当',email:'example@example.invalid',phone:'011-555-0100',consent:'yes'};
const ref='sp_AbcdefghijklmnopqrstvXYZ';
const request=(data=fields,origin=live,header=origin)=>{
 const body=new FormData();
 for(const [k,v] of Object.entries(data))body.set(k,v);
 return new Request(origin+path,{method:'POST',headers:{Origin:header},body});
};
test('preview, wrong origin and absent settings cannot send; validates data and consent; acknowledgement first',async t=>{
 const sent=[];
 let result={code:0};
 t.mock.method(globalThis,'fetch',async (target,options)=>{
  sent.push({target,options});
  return Response.json(result);
 });
 const run=(req,settings=env)=>onRequestPost({request:req,env:settings});
 assert.equal((await run(request(fields,'https://preview.example'))).status,503);
 assert.equal((await run(request(fields,live,'https://wrong.example'))).status,403);
 assert.equal((await run(request(),{})).status,503);
 const {phone: _phone, ...withoutPhone}=fields;
 for(const data of [withoutPhone,{...fields,phone:''},{...fields,phone:'   '},{...fields,consent:''},{...fields,email:'invalid'},{...fields,website:'bot'},{...fields,outreach_ref:'store.example'},{...fields,phone:'not-a-phone'}])
   assert.equal((await run(request(data))).status,400);
 assert.equal(sent.length,0);
 const accepted=await run(request({...fields,outreach_ref:ref}));
 assert.deepEqual(await accepted.json(),{ok:true});
 assert.equal(sent[0].target,env.K365_DIAGNOSIS_LARK_WEBHOOK);
 assert.match(sent[0].options.body,/紹介ID：SP-[0-9a-f-]{36}/);
 assert.ok(sent[0].options.body.includes(ref));
 assert.ok(sent[0].options.body.includes('電話：'+fields.phone));
 result={code:19001};
 assert.equal((await run(request())).status,502);
});

const script=readFileSync(new URL('../public/kuchikomi365/diagnosis.js',import.meta.url),'utf8');
const html=readFileSync(new URL('../public/kuchikomi365/index.html',import.meta.url),'utf8');
function browser({mode='preview',query='',accept=true,valid=true}={}) {
 const nodes=new Map(), calls=[], tags=[], meta=[];
 const get=id=>{
   if(!nodes.has(id))nodes.set(id,{hidden:true,disabled:true,dataset:{mode},handlers:{},addEventListener(k,fn){this.handlers[k]=fn},setAttribute(){},removeAttribute(){},focus(){},scrollIntoView(){},reportValidity:()=>valid,reset(){}});
   return nodes.get(id);
 };
 const window={fbq:(...a)=>meta.push(a)};
 vm.runInNewContext(script.replace("metaPixelId: ''","metaPixelId: '1234567890123'"),{
   window,document:{getElementById:get,querySelectorAll:()=>[],createElement:()=>({}),head:{append:node=>tags.push(node)}},
   URLSearchParams,location:{search:query},localStorage:{getItem:()=>null,setItem(){}},
   FormData:class extends Map {constructor(){super(Object.entries(fields))}},
   fetch:async (url,options)=>{calls.push([url,options]);return {ok:accept,json:async()=>({ok:true})}}
 });
 return {get,calls,tags,meta,submit:()=>get('diagnosisForm').handlers.submit({preventDefault(){}})};
}
test('preview never sends or pretends someone applied, and keeps required consent',async ()=>{
 assert.match(html,/data-mode="preview"/);
 assert.match(html,/<span>電話番号（必須）<\/span><input name="phone"[^>]*\brequired\b/);
 assert.match(html,/name="consent" type="checkbox" value="yes" required/);
 assert.doesNotMatch(html,/hubspot|consultation_details/i);
 const p=browser();
 await p.submit();
 assert.equal(p.calls.length,0);
 assert.equal(p.meta.length,0);
 assert.equal(p.get('applicationSuccess').hidden,true);
 assert.equal(p.get('applicationTested').hidden,false);
});
test('live response controls success, click duplication is ignored and referral never enters Meta',async ()=>{
 const p=browser({mode:'live',query:'?ref='+ref});
 await Promise.all([p.submit(),p.submit()]);
 assert.equal(p.calls.length,1);
 assert.equal(p.calls[0][1].body.get('outreach_ref'),ref);
 assert.equal(p.get('applicationSuccess').hidden,false);
 assert.equal(p.meta.length,0);
 const fail=browser({mode:'live',accept:false});
 await fail.submit();
 assert.equal(fail.get('applicationError').hidden,false);
 assert.equal(fail.get('applicationSuccess').hidden,true);
 assert.equal(fail.meta.length,0);
 const consent=browser({mode:'live'});
 assert.equal(consent.meta.length,0);
 consent.get('acceptMeta').handlers.click();
 await consent.submit();
 assert.equal(consent.meta.filter(a=>a[1]==='Lead').length,1);
 assert.ok(!JSON.stringify(consent.meta).includes(fields.email));
 assert.ok(!JSON.stringify(consent.meta).includes(fields.phone));
});

test('diagnosis flow has three illustrated and translated steps in order',()=>{
 const flow=html.match(/<ol class="steps diagnosis-steps">([\s\S]*?)<\/ol>/)?.[1] ?? '';
 const steps=[...flow.matchAll(/<li>([\s\S]*?)<\/li>/g)].map(x=>x[1]);
 assert.equal(steps.length,3);
 assert.deepEqual(steps.map(s=>s.match(/<strong>(.*?)<\/strong>/)?.[1]),['フォームで申し込む','本部と日程を決める','オンラインで無料診断']);
 for(const step of steps) {
   assert.match(step,/<svg[^>]*aria-hidden="true"/);
   const labels=[...step.matchAll(/<(?:strong|small)>(.*?)<\/(?:strong|small)>/g)].map(x=>x[1]);
   assert.equal(labels.length,2);
   for(const lang of ['en','zh-Hans','zh-Hant']){
     const messages=JSON.parse(readFileSync(new URL('../public/kuchikomi365/i18n-'+lang+'.json',import.meta.url),'utf8'));
     for(const label of labels)assert.ok(messages[label],lang+': '+label);
   }
 }
});

test('concise consent links to the purpose, sender and named recipient of the form data',()=>{
 assert.match(html,/<p id="diagnosis-sharing"[^>]*>無料診断の日程調整のため、入力内容はSpadyから口コミ365本部（イエロ株式会社）にお伝えします。<\/p>/);
 assert.match(html,/name="consent"[^>]*required[^>]*aria-describedby="diagnosis-sharing"[^>]*><span>上記の情報共有に同意する<\/span>/);
});
