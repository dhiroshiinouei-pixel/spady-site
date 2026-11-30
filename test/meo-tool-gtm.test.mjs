import { test } from 'node:test';
import { readFileSync } from 'node:fs';

const SOURCE = readFileSync(new URL('../public/meo-tool/form.js', import.meta.url), 'utf8');

function run(source, scenario) {
  const nodes=new Map(), scripts=[], pushed=[], calls=[];
  function el(id){
    if (!nodes.has(id)) nodes.set(id,{hidden:true,disabled:true,checked:false,handlers:{},focus(){},scrollIntoView(){},setAttribute(){},removeAttribute(){},reset(){this.resetCalled=true;},remove(){this.removed=true;},reportValidity(){return true},addEventListener(e,h){this.handlers[e]=h;}});
    return nodes.get(id);
  }
  const window={};
  let noFormAtLoad=false;
  const doc={getElementById:el,querySelectorAll:()=>[],createElement:()=>({}),head:{append(s){noFormAtLoad=el('diagnosisForm').removed===true && el('diagnosisForm').resetCalled===true;scripts.push(s.src);pushed.push(...(window.dataLayer||[]))}}};
  const fetch=async(url,o)=>{calls.push([url,o.method||'GET']);return {ok: scenario.http!==false,json: async()=>o.method?{ok: scenario.ok!==false}:{ready:true}}};
  const ls={getItem(){return scenario.stored??null},setItem(){},removeItem(){}};
  const location={origin: scenario.origin||'https://spady.net',pathname:scenario.pathname||'/meo-tool/',search:scenario.search||'',reload(){}};
  function URLSearchParams(s){this.getAll=()=>s.includes('ref=')?['test']:[]}
  function FormData(){this.set=()=>{};}
  new Function('document','window','location','fetch','localStorage','crypto','FormData','URLSearchParams',source)(doc,window,location,fetch,ls,{randomUUID:()=> 'id'},FormData,URLSearchParams);
  return (async()=>{
    for(let i=0;i<12;i++) await Promise.resolve();
    if (typeof scenario.choice === 'boolean') {
      const setting = el('adMeasurementChoice');
      setting.checked = scenario.choice;
      setting.handlers.change?.();
    }
    if(scripts.length) throw Error('Loaded before accepted submit');
    const submit=()=>el('diagnosisForm').handlers.submit({preventDefault(){}});
    await Promise.all([submit(),submit()]);
    if (scenario.repeats) await submit();
    const names=(window.dataLayer||[]).map(j=>j.event);
    const expected=scenario.emit?['gtm.js','k365_diagnosis_accepted']:[];
    if(JSON.stringify(names)!==JSON.stringify(expected) || scripts.length!==Number(!!scenario.emit)) throw Error(scenario.name+': got '+JSON.stringify(names)+'; want '+JSON.stringify(expected));
    if (scenario.unmeasuredAcceptance &&
      (el('applicationSuccess').hidden || !el('adMeasurementSettings').hidden || calls.filter(([,method])=>method==='POST').length!==1)) {
      throw Error('Second LP must accept once without offering legacy ad measurement');
    }
    if (scenario.emit) {
      if (!noFormAtLoad) throw Error('Contact inputs must be cleared and detached before loading the container');
      if(!scripts[0].endsWith('GTM-NV5VRH3G') || pushed[1]?.event !== expected[1] || Object.keys(pushed[1]).join()!=='event') throw Error('GTM script or minimal payload mismatch');
      if(calls.filter(([u,m])=>m==='POST').length!==1 || el('applicationSuccess').hidden) throw Error('duplicate or success UI absent');
    }
  })()
}
for (const s of [
{name:'unchecked by default',repeats:true},
{name:'explicit footer opt-in',choice:true,emit:true,repeats:true},
{name:'preserve valid previous consent',stored:'yes',emit:true},
{name:'footer opt-out overrides previous consent',stored:'yes',choice:false},
{name:'server rejection',choice:true,ok:false},
{name:'HTTP error',choice:true,http:false},
{name:'outreach link',stored:'yes',search:'?ref=ignored'},
{name:'second LP does not load ad tags after acceptance',pathname:'/meo-tool2/',stored:'yes',repeats:true,unmeasuredAcceptance:true},
{name:'preview',stored:'yes',origin:'https://preview.pages.dev'}
]) test('GTM: '+s.name, () => run(SOURCE,s));
