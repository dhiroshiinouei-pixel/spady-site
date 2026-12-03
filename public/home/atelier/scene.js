/* Hand-built 3D meshes, perspective camera and directional lighting. No dependencies. */
const TAU=Math.PI*2, rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const palettes={
  dotto:{a:'#f8f5ff',b:'#dfef71',ink:'#332343',sky:'#bd99ff'},
  ad:{a:'#ff9b55',b:'#755bff',ink:'#311a35',sky:'#ff87ad'},
  line:{a:'#a9ea83',b:'#f7eb8c',ink:'#234435',sky:'#5fd0bb'},
  web:{a:'#baa5ff',b:'#fd9ec9',ink:'#31213f',sky:'#a8dcff'}
};
const addFace=(m,pts,color,shade=1)=>m.push({pts,color:rgb(color),shade});
function sphere(m,x,y,z,rx,ry,rz,color,n=14){
  const at=(i,j)=>{let a=i*Math.PI/(n/2),b=j*TAU/n;return [x+rx*Math.sin(a)*Math.cos(b),y+ry*Math.cos(a),z+rz*Math.sin(a)*Math.sin(b)]};
  for(let i=0;i<n/2;i++)for(let j=0;j<n;j++)addFace(m,[at(i,j),at(i,j+1),at(i+1,j+1),at(i+1,j)],color);
}
function box(m,x,y,z,w,h,d,c){
 const a=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]].map(([i,j,k])=>[x+i*w/2,y+j*h/2,z+k*d/2]);
 for(const f of [[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5],[0,1,5,4],[3,7,6,2]])addFace(m,f.map(j=>a[j]),c);
}
function star(m,x,y,z,r,d,c,n=5){
 const at=(i,k)=>{let a=i*Math.PI/n+Math.PI/2,v=i%2?r*.46:r;return[x+Math.cos(a)*v,y+Math.sin(a)*v,z+k*d/2]};
 for(let i=0;i<n*2;i++){
  const j=i+1;addFace(m,[[x,y,z+d/2],at(i,1),at(j,1)],c);
  addFace(m,[[x,y,z-d/2],at(j,-1),at(i,-1)],c);
  addFace(m,[at(j,1),at(i,1),at(i,-1),at(j,-1)],c);
 }
}
function face(m,p,z=0.65){for(const x of [-.24,.24])sphere(m,x,.06,z,.113,.16,.06,p.ink,10)}
function make(mode){
 const p=palettes[mode],m=[];
 if(mode==='dotto'){
  sphere(m,0,.02,0,.88,.70,.64,p.a);
  for(const i of [-1,1]){sphere(m,i*.57,-.32,.01,.39,.37,.49,p.a);sphere(m,i*.42,.22,-.04,.42,.51,.47,p.a)}
  face(m,p,.64);box(m,0,.67,.04,.56,.25,.46,p.b);
  [-.22,0,.22].forEach((x,i)=>star(m,x,.82+(i===1?.07:0),.08,.19,.32,p.b,4));
 }else if(mode==='ad'){
  sphere(m,0,-.03,0,.69,.70,.65,p.a);face(m,p,.65);
  for(const i of [-1,1]){sphere(m,i*.44,-.62,.19,.24,.19,.29,p.a,10);sphere(m,i*.63,-.05,.02,.22,.21,.21,p.a,10)}
  sphere(m,0,.47,.03,.52,.31,.49,p.b);sphere(m,.14,.43,.37,.49,.075,.31,p.b);
 }else if(mode==='line'){
  sphere(m,0,.08,0,.92,.66,.55,p.a);
  box(m,-.47,-.46,.06,.32,.29,.26,p.a);
  for(const i of [-1,0,1])sphere(m,i*.28,.08,.54,.12,.12,.075,p.ink,10);
 }else{
  box(m,-.12,.02,-.05,1.62,1.21,.36,p.a);box(m,-.12,.02,.148,1.43,1.02,.035,'#fff5dd');box(m,-.12,.43,.18,1.43,.19,.045,p.b);
  for(const i of [-1,0,1])sphere(m,-.63+i*.105,.43,.208,.026,.026,.017,p.ink,8);
  box(m,-.37,-.08,.193,.62,.51,.035,p.sky);for(let i=0;i<3;i++)box(m,.19,-.02-i*.14,.195,.31,.045,.032,p.ink);
  star(m,.60,-.39,.36,.54,.23,p.b,4);
 }
 star(m,-1.35,.55,-.25,.34,.18,p.b,4);star(m,1.15,.78,.02,.26,.15,p.sky,4);
 sphere(m,-1.45,-.43,-.17,.105,.105,.10,p.sky,10);sphere(m,1.32,-.38,.22,.135,.135,.13,p.a,10);
 return m;
}
const shapes=Object.fromEntries(Object.keys(palettes).map(k=>[k,make(k)]));
function rise(root){
 const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d',{alpha:true});if(!ctx)return;
 const modes=[...root.querySelectorAll('[data-atlas-mode]')], turn=root.querySelector('[data-atlas-spin]'), pause=root.querySelector('[data-atlas-pause]');
 const prefers=matchMedia('(prefers-reduced-motion: reduce)');
 let kind=root.dataset.start in palettes?root.dataset.start:'dotto', a=-.23,target=a,y=-.08,ty=y,active=false,drag=null,raf=0,paused=prefers.matches,width=1,height=1,last=0,wakeUntil=0;
 const mix=(x,y,t)=>x+(y-x)*t;
 const clamp=(v,m,M)=>Math.min(M,Math.max(m,v));
 function size(){
   const rect=canvas.getBoundingClientRect(); const d=Math.min(devicePixelRatio,1.75);
   width=Math.max(1,rect.width);height=Math.max(1,rect.height);canvas.width=Math.round(width*d);canvas.height=Math.round(height*d);ctx.setTransform(d,0,0,d,0,0);
   draw(performance.now());
 }
 function draw(time){
   const cy=Math.cos(a),sy=Math.sin(a),cx=Math.cos(y),sx=Math.sin(y),s=Math.min(width*.29,height*.48);
   const moving=active&&!paused&&!document.hidden;const bob=moving?Math.sin(time/620)*.058:0;
   const tr=([x,y,z])=>{const tx=x*cy+z*sy,tz=z*cy-x*sy;return[tx,y*cx-tz*sx+bob,tz*cx+y*sx]};
   const screen=([x,y,z])=>{const zoom=5/(5-z);return[width*.5+x*s*zoom,height*.5-y*s*zoom]};
   ctx.clearRect(0,0,width,height);
   ctx.save();ctx.translate(width*.5,height*.77);ctx.scale(1,.24);
   let g=ctx.createRadialGradient(0,0,0,0,0,s*1.1);g.addColorStop(0,'#29183e70');g.addColorStop(1,'#29183e00');
   ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,s*1.1,0,TAU);ctx.fill();ctx.restore();
   const faces=[];
   for(const f of shapes[kind]){
    const pts=f.pts.map(tr),[u,v,w]=pts,ab=v.map((x,i)=>x-u[i]),ac=w.map((x,i)=>x-u[i]);
    const n=[ab[1]*ac[2]-ab[2]*ac[1],ab[2]*ac[0]-ab[0]*ac[2],ab[0]*ac[1]-ab[1]*ac[0]];
    const norm=Math.hypot(...n);if(norm<.000001)continue;
    const z=pts.reduce((k,p)=>k+p[2],0)/pts.length;
    const light=clamp((-.38*n[0]+.58*n[1]+.71*n[2])/norm,0,1);
    const pick=f.color.map(q=>Math.round(clamp(q*(.69+.28*light)+21*light,0,255)));
    faces.push({z,poly:pts.map(screen),fill:'rgb('+pick.join(',')+')'});
   }
   faces.sort((a,b)=>a.z-b.z);
   for(const {poly,fill} of faces){ctx.beginPath();for(const [i,[x,y]] of poly.entries()){if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)}ctx.closePath();ctx.fillStyle=fill;ctx.strokeStyle=fill;ctx.lineWidth=.85;ctx.fill();ctx.stroke()}
 }
 function frame(t){raf=0;const dt=last?Math.min(35,t-last):16;last=t;
  if(active&&!paused&&!drag&&!document.hidden)target+=dt*.00028;
  a=mix(a,target,.15);y=mix(y,ty,.15);draw(t);
  if((active&&!paused&&!document.hidden)||drag||t<wakeUntil||Math.abs(a-target)>.015||Math.abs(y-ty)>.015)raf=requestAnimationFrame(frame);else last=0;
 }
 function wake(){if(!raf)raf=requestAnimationFrame(frame)}
 let burstId;
 function burst(){if(prefers.matches)return;root.removeAttribute('data-burst');clearTimeout(burstId);requestAnimationFrame(()=>{root.dataset.burst='';burstId=setTimeout(()=>root.removeAttribute('data-burst'),740)});}
 function choose(mode){if(!(mode in palettes))return;kind=mode;root.dataset.active=kind;
   modes.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.atlasMode===kind)));
   const copy=root.querySelector('[data-atlas-caption]'), current=modes.find(b=>b.dataset.atlasMode===kind);
   if(copy&&current)copy.textContent=current.dataset.caption??'';
   if(!prefers.matches){target+=.34;wakeUntil=performance.now()+260;wake()}else draw(performance.now());
 }
 const pauseState=()=>{root.classList.toggle('atlas-is-paused',paused);pause?.setAttribute('aria-pressed',String(paused));if(pause)pause.textContent=paused?'自動で回す':'自動回転を止める'};
 function spin(amount){target+=amount;if(prefers.matches){a=target;draw(performance.now())}else wake()}
 modes.forEach(b=>b.addEventListener('click',()=>{choose(b.dataset.atlasMode);burst()}));
 turn?.addEventListener('click',()=>{spin(Math.PI/2);burst()});
 pause?.addEventListener('click',()=>{paused=!paused;pauseState();wake()});
 root.addEventListener('keydown',e=>{if(e.target!==canvas)return;if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();spin(e.key==='ArrowLeft'?-.48:.48)});
 canvas.addEventListener('pointerdown',e=>{if(e.button!==0||e.isPrimary===false)return;drag={x:e.clientX,y:e.clientY,id:e.pointerId};canvas.setPointerCapture(e.pointerId);wake()});
 canvas.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;target+=(e.clientX-drag.x)*.015;ty=clamp(ty+(e.clientY-drag.y)*.008,-.5,.5);drag.x=e.clientX;drag.y=e.clientY;if(prefers.matches){a=target;y=ty}});
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(ev,()=>{drag=null;wake()});
 prefers.addEventListener('change',()=>{paused=prefers.matches;pauseState();wake()});
 document.addEventListener('visibilitychange',wake);
 const ro=new ResizeObserver(size);ro.observe(canvas);
 const io=new IntersectionObserver(([e])=>{active=e.isIntersecting;wake()},{threshold:.08});io.observe(canvas);
 root.dataset.ready='true';pauseState();choose(kind);size();
}
for(const root of document.querySelectorAll('[data-atlas]'))rise(root);
