import { test } from 'node:test';
import { readFileSync } from 'node:fs';

const SOURCE = readFileSync(new URL('../public/meo-tool/form.js', import.meta.url), 'utf8');

function run(source, scenario) {
  const nodes=new Map(), scripts=[], calls=[];
  function el(id){
    if (!nodes.has(id)) nodes.set(id,{hidden:true,disabled:true,handlers:{},focus(){},scrollIntoView(){},setAttribute(){},removeAttribute(){},reset(){this.resetCalled=true;},remove(){this.removed=true;},reportValidity(){return true},addEventListener(e,h){this.handlers[e]=h;}});
    return nodes.get(id);
  }
  const window={};
  const doc={getElementById:el,querySelectorAll:()=>[],createElement:()=>({}),head:{append(s){scripts.push(s.src)}}};
  const fetch=async(url,o)=>{calls.push([url,o.method||'GET']);return {ok: scenario.http!==false,json: async()=>o.method?{ok: scenario.ok!==false}:{ready:true}}};
  const ls={getItem(){return scenario.savedConsent??null},setItem(){},removeItem(){}};
  const location={origin: scenario.origin||'https://spady.net',search:scenario.search||'',reload(){}};
  function URLSearchParams(s){this.getAll=()=>s.includes('ref=')?['test']:[]}
  function FormData(){this.set=()=>{};}
  new Function('document','window','location','fetch','localStorage','crypto','FormData','URLSearchParams',source)(doc,window,location,fetch,ls,{randomUUID:()=> 'id'},FormData,URLSearchParams);
  return (async()=>{
    for(let i=0;i<12;i++) await Promise.resolve();
    if(scripts.length) throw Error('Loaded before accepted submit');
    const submit=()=>el('diagnosisForm').handlers.submit({preventDefault(){}});
    await Promise.all([submit(),submit()]);
    if (scenario.repeats) await submit();
    const names=(window.dataLayer||[]).map(j=>j.event);
    if (names.length || scripts.length) throw Error('Ads tracking is disabled even with past consent');
    if (scenario.accepted) {
      if(calls.filter(([u,m])=>m==='POST').length!==1 || el('applicationSuccess').hidden || !el('diagnosisForm').removed) throw Error('Accepted once and form detached');
    } else if (!el('applicationSuccess').hidden) {
      throw Error('Failure or preview must not appear accepted');
    }
  })()
}
for (const s of [
{name:'accepted once, even with stored prior consent',savedConsent:'yes',accepted:true,repeats:true},
{name:'accepted without advertising consent',accepted:true},
{name:'server rejection',ok:false},
{name:'outreach link',search:'?ref=ignored',accepted:true},
{name:'preview',consent:'yes',origin:'https://preview.pages.dev'}
]) test('GTM: '+s.name, () => run(SOURCE,s));
