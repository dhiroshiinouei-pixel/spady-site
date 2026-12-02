(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const panel = document.querySelector('.dotto-guide');
  const trigger = document.querySelector('.dotto-toggle');
  const art = trigger?.querySelector('canvas');
  const fallback = trigger?.querySelector('img');
  if (!art || !fallback || !panel) return;
  const pause = panel.querySelector('.dotto-pause');
  let paused = false;
  let frame = 0;
  let render = null;
  let dotsReady = false;
  let animateWhenReady = false;
  try { paused = sessionStorage.getItem('akindo-motion') === 'off'; } catch {}
  const still = () => paused || reduce.matches;
  const sync = () => {
    document.body.classList.toggle('akindo-still', still());
    pause.setAttribute('aria-pressed', String(paused));
    pause.textContent = paused ? 'アニメーションを再開する' : 'アニメーションを止める';
    cancelAnimationFrame(frame);
    if (!render) return;
    if (still()) { render(0); return; }
    if (!document.hidden) frame = requestAnimationFrame(tick);
  };
  const tick = t => { render(t / 1000); frame = requestAnimationFrame(tick); };
  pause.addEventListener('click', () => {
    paused = !paused;
    try { sessionStorage.setItem('akindo-motion', paused ? 'off' : 'on'); } catch {}
    sync();
  });
  reduce.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  if (!('popover' in HTMLElement.prototype)) {
    panel.hidden = true;
    trigger.addEventListener('click', () => { panel.hidden = !panel.hidden; if (!panel.hidden) panel.querySelector('.dotto-close').focus(); });
    panel.querySelector('.dotto-close').addEventListener('click', () => { panel.hidden = true; trigger.focus(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { panel.hidden = true; trigger.focus(); } });
  }
  if ('IntersectionObserver' in window && !still()) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('reveal-once');
      observer.unobserve(entry.target);
    }), { threshold: 0.12 });
    document.querySelectorAll('.event,.card,.scene figure,.profile-grid,.faq-list').forEach(el => observer.observe(el));
  }

  // The same crowned cloud as Spady's AI Room guide, modeled in three dimensions.
  function mount() {
    let gl;
    try { gl = art.getContext('webgl', { alpha: true, antialias: true }); } catch {}
    if (!gl) return null;
    const shader = (type, source) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, source);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error('3D shader unavailable');
      return s;
    };
    const program = gl.createProgram();
    gl.attachShader(program, shader(gl.VERTEX_SHADER, `
     attribute vec3 p; attribute vec3 n; attribute vec3 c;
     uniform float yaw; uniform float pitch; uniform float blink;
     varying vec3 normal; varying vec3 color;
     vec3 spin(vec3 q){float a=cos(yaw),b=sin(yaw),d=cos(pitch),e=sin(pitch);
       vec3 r=vec3(a*q.x+b*q.z,q.y,-b*q.x+a*q.z);
       return vec3(r.x,d*r.y-e*r.z,e*r.y+d*r.z);}
     void main(){vec3 v=p;if(c.r<.2) v.y=.08+(v.y-.08)*blink;
       vec3 q=spin(v);float perspective=1.0/(1.0-.10*q.z);
       gl_Position=vec4(q.x*.68*perspective,(q.y-.13)*.68*perspective,-q.z*.36,1.0);
       normal=spin(n);color=c;}
    `));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, `
     precision mediump float; varying vec3 normal; varying vec3 color;
     void main(){vec3 n=normalize(normal);vec3 l=normalize(vec3(-.45,.85,.67));
       float diff=max(0.0,dot(n,l));float shine=pow(max(0.0,dot(n,normalize(l+vec3(0.,0.,1.)))),30.);
       vec3 tint=mix(vec3(.66,.70,.83),vec3(1.02,1.02,1.0),diff);
       gl_FragColor=vec4(min(vec3(1.),color*tint+shine*.12),1.0);}
    `));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    const mesh=[];
    const add=(p,n,c)=>mesh.push(...p,...n,...c);
    function ball(x,y,z,a,b,c,color) {
      function sample(u,v) {
        const i=Math.cos(u)*Math.sin(v), j=Math.cos(v), k=Math.sin(u)*Math.sin(v);
        const norm=Math.hypot(i/a,j/b,k/c);
        return [[x+a*i,y+b*j,z+c*k],[i/a/norm,j/b/norm,k/c/norm]];
      }
      for(let j=0;j<14;j++) for(let i=0;i<20;i++){
        const u=i*Math.PI/10,v=j*Math.PI/14;
        const A=sample(u,v),B=sample(u+Math.PI/10,v),C=sample(u+Math.PI/10,v+Math.PI/14),D=sample(u,v+Math.PI/14);
        for(const a of [A,B,C,A,C,D]) add(...a,color);
      }
    }
    const pearl=[.97,.98,1], lime=[.69,.82,.12], leaf=[.51,.66,.095], eye=[.08,.09,.13];
    ball(0,-.14,0,.66,.66,.43,pearl);
    ball(-.52,-.11,.02,.34,.32,.33,pearl);
    ball(.48,.02,.01,.34,.35,.33,pearl);
    ball(-.35,-.48,.02,.33,.32,.33,pearl);
    ball(.28,-.55,-.01,.31,.34,.33,pearl);
    ball(0,.33,-.04,.52,.30,.37,pearl);
    ball(-.19,.081,.413,.059,.10,.034,eye);
    ball(.19,.081,.413,.059,.10,.034,eye);
    // Crown wall: alternating peaks and valleys on a slightly tilted ring.
    const high=[.94,1.05,1.11,1.21,1.03,1.00,1.00,.92], count=96;
    for(let i=0;i<count;i++){
      function ring(j,upper){
        const t=j/count*Math.PI*2,k=j/12,a=Math.floor(k),f=k-a;
        const peak=high[a%8]; const h=.80+(peak-.80)*Math.pow(Math.abs(f-.5)*2,2);
        const r=upper?.345+.035*Math.pow(Math.abs(f-.5)*2,2):.282;
        return [[Math.cos(t)*r-.06,(upper?h:.69)-Math.cos(t)*.065,Math.sin(t)*r-.02],[Math.cos(t),.13,Math.sin(t)]];
      }
      const A=ring(i,false),B=ring(i+1,false),C=ring(i+1,true),D=ring(i,true);
      for(const a of [A,B,C,A,C,D]) add(...a,lime);
    }
    ball(-.06,.707,-.02,.299,.067,.299,leaf);
    for(let i=0;i<8;i++){const a=i*Math.PI/4;ball(Math.cos(a)*.38-.06,high[i]-Math.cos(a)*.065,Math.sin(a)*.38-.02,.04,.044,.04,lime);}
    const buf=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,buf);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(mesh),gl.STATIC_DRAW);
    gl.useProgram(program);
    for(const [key,index] of [['p',0],['n',12],['c',24]]){
      const at=gl.getAttribLocation(program,key);gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,3,gl.FLOAT,false,36,index);
    }
    const u=Object.fromEntries(['yaw','pitch','blink'].map(k=>[k,gl.getUniformLocation(program,k)]));
    gl.clearColor(0,0,0,0);
    gl.enable(gl.DEPTH_TEST);
    gl.viewport(0,0,art.width,art.height);
    return t => {
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(u.yaw, Math.sin(t*1.48)*.28);
      gl.uniform1f(u.pitch, Math.sin(t*.91)*.11);
      gl.uniform1f(u.blink, 1-.91*Math.pow(Math.max(0,Math.sin(t*1.18-.9)),115));
      gl.drawArrays(gl.TRIANGLES,0,mesh.length/9);
    };
  }
  function start() {
    if (dotsReady) return;
    dotsReady = true;
    try { render = mount(); } catch { render = null; }
    if (render) { art.hidden = false; fallback.hidden = true; render(0); sync(); }
  }
  art.addEventListener('webglcontextlost', e => {
    e.preventDefault();
    cancelAnimationFrame(frame);
    render = null;
    art.hidden = true;
    fallback.hidden = false;
  });
  const canStart = () => {
    if (getComputedStyle(trigger).visibility === 'hidden') return;
    consentObserver?.disconnect();
    if (!animateWhenReady) {
      animateWhenReady = true;
      if ('requestIdleCallback' in window) requestIdleCallback(start, {timeout:1000});
      else setTimeout(start, 150);
    }
  };
  const banner = document.querySelector('.spady-legacy-consent');
  const consentObserver = banner ? new MutationObserver(canStart) : null;
  consentObserver?.observe(banner, { attributes: true, attributeFilter: ['hidden'] });
  sync();
  canStart();
})();
