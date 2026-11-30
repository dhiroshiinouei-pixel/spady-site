import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';

const SOURCE = readFileSync(new URL('../public/meo-tool/form.js', import.meta.url), 'utf8');

function run(source, scenario) {
  const nodes=new Map(), scripts=[], pushed=[], calls=[];
  function el(id){
    if (!nodes.has(id)) nodes.set(id,{hidden:true,disabled:true,checked:false,handlers:{},focus(){},scrollIntoView(){},setAttribute(){},removeAttribute(){},reset(){this.resetCalled=true;},remove(){this.removed=true;},reportValidity(){return true},addEventListener(e,h){this.handlers[e]=h;}});
    return nodes.get(id);
  }
  const historyChanges=[];
  const window={history:{replaceState(_state,_title,url){historyChanges.push(url)}},navigator:{globalPrivacyControl:scenario.gpc||false}};
  let noFormAtLoad=false;
  const doc={referrer:scenario.referrer||'',getElementById:el,querySelectorAll:()=>[],createElement:()=>({}),head:{append(s){noFormAtLoad=el('diagnosisForm').removed===true && el('diagnosisForm').resetCalled===true;scripts.push(s.src);pushed.push(...(window.dataLayer||[]))}}};
  const fetch=async(url,o)=>{calls.push([url,o.method||'GET']);if(o.body) submissions.push(Object.fromEntries(o.body.fields));return {ok: scenario.http!==false,json: async()=>o.method?{ok: scenario.ok!==false}:{ready:true}}};
  const ls={getItem(){return arguments[0]==='spady_cookie_consent' ? scenario.siteConsent??null : scenario.stored??null},setItem(){},removeItem(){}};
  const location={origin: scenario.origin||'https://spady.net',pathname:scenario.pathname||'/meo-tool/',search:scenario.search||'',reload(){}};
  const submissions=[];
  function FormData(){this.fields=new Map(Object.entries({consultation:'口コミ対応',...scenario.fields}));this.set=(k,v)=>this.fields.set(k,v);this.get=k=>this.fields.get(k);this.delete=k=>this.fields.delete(k);}
  new Function('document','window','location','fetch','localStorage','crypto','FormData','URLSearchParams',source)(doc,window,location,fetch,ls,{randomUUID:()=> 'id'},FormData,URLSearchParams);
  return (async()=>{
    for(let i=0;i<12;i++) await Promise.resolve();
    if(scripts.length) throw Error('Loaded before accepted submit');
    const submit=()=>el('diagnosisForm').handlers.submit({preventDefault(){}});
    await Promise.all([submit(),submit()]);
    if (scenario.repeats) await submit();
    const names=(window.dataLayer||[]).map(j=>j.event);
    const expected=scenario.emit?['gtm.js','k365_diagnosis_accepted']:[];
    if(JSON.stringify(names)!==JSON.stringify(expected) || scripts.length!==Number(!!scenario.emit)) throw Error(scenario.name+': got '+JSON.stringify(names)+'; want '+JSON.stringify(expected));
    if (scenario.unmeasuredAcceptance &&
      (el('applicationSuccess').hidden || calls.filter(([,method])=>method==='POST').length!==1)) {
      throw Error('Second LP must accept once without offering legacy ad measurement');
    }
    if (scenario.history) assert.deepEqual(historyChanges,scenario.history);
    if (scenario.expected) assert.deepEqual(submissions[0],scenario.expected);
    if (scenario.emit) {
      if (!noFormAtLoad) throw Error('Contact inputs must be cleared and detached before loading the container');
      if(!scripts[0].endsWith('GTM-NV5VRH3G') || pushed[1]?.event !== expected[1] || Object.keys(pushed[1]).join()!=='event') throw Error('GTM script or minimal payload mismatch');
      if(calls.filter(([u,m])=>m==='POST').length!==1 || el('applicationSuccess').hidden) throw Error('duplicate or success UI absent');
    }
  })()
}
for (const s of [
{name:'unchecked by default',repeats:true},
{name:'sitewide advertising consent without LP interface',siteConsent:'granted',emit:true,repeats:true},
{name:'preserve valid previous consent',stored:'yes',emit:true},
{name:'sitewide refusal overrides legacy consent',stored:'yes',siteConsent:'denied'},
{name:'previous LP refusal is respected',stored:'no',siteConsent:'granted'},
{name:'server rejection',siteConsent:'granted',ok:false},
{name:'HTTP error',siteConsent:'granted',http:false},
{name:'outreach link',stored:'yes',search:'?ref=ignored'},
{name:'detailed referrer cannot be passed',siteConsent:'granted',referrer:'https://spady.net/meo-tool/?ref=private'},
{name:'browser privacy control blocks Meta',siteConsent:'granted',gpc:true},
{name:'only Meta click ID and language stay in location',siteConsent:'granted',search:'?email=pii&fbclid=IwExample123&lang=en&x=private',emit:true,history:['/meo-tool/?fbclid=IwExample123&lang=en']},
{name:'second LP does not load ad tags after acceptance',pathname:'/meo-tool2/',stored:'yes',repeats:true,unmeasuredAcceptance:true},
{name:'combines required topic and optional details, storing only classified traffic',pathname:'/meo-tool2/',search:'?utm_source=instagram&utm_medium=paid_social',fields:{consultation_note:' 英語の返信 '},expected:{consultation:'口コミ対応\n英語の返信',request_key:'id',lp_source:'restaurant',lead_channel:'meta_ads'}},
{name:'preview',stored:'yes',origin:'https://preview.pages.dev'}
]) test('GTM: '+s.name, () => run(SOURCE,s));

test('shared LP has no separate advertising consent UI and keeps headquarters consent',()=>{const html=readFileSync(new URL('../public/meo-tool/index.html',import.meta.url),'utf8');assert.doesNotMatch(html,/adMeasurementChoice|広告計測を許可する/);assert.match(html,/name="consent"[^>]+required/);});
