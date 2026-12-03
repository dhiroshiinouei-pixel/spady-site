(() => {
  const stage = document.querySelector('.brand-intro');
  if (!stage) return;
  const key = 'spady-opening:' + stage.dataset.in;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const skip = stage.querySelector('.intro-skip');
  const replay = document.querySelector('[data-intro-replay]');
  let timer, finish, keyboardReplay = false;
  const hide = (focus) => {
    clearTimeout(timer);
    clearTimeout(finish);
    stage.hidden = true;
    stage.classList.remove('is-leaving');
    if (focus) (keyboardReplay && replay ? replay : document.querySelector('main h1'))?.focus({preventScroll:true});
    keyboardReplay = false;
  };
  const close = (immediately = false, focus = stage.contains(document.activeElement)) => {
    if (stage.hidden) return;
    if (immediately || reduced.matches) { hide(focus); return; }
    stage.classList.add('is-leaving');
    finish = setTimeout(() => hide(focus), 440);
  };
  const start = (manual = false, keyboard = false) => {
    if (!stage.hidden) return;
    keyboardReplay = keyboard;
    stage.hidden = false;
    if (keyboard) skip.focus({preventScroll:true});
    timer = setTimeout(close, reduced.matches && manual ? 1050 : Number(stage.dataset.duration));
  };
  skip.addEventListener('click', () => close(true, true));
  replay?.addEventListener('click', e => start(true, e.detail === 0));
  document.addEventListener('keydown', e => {
    if (stage.hidden) return;
    if (e.key === 'Escape' || (e.key === 'Tab' && !stage.contains(document.activeElement))) close(true);
  });
  window.addEventListener('wheel', () => close(true), {passive:true});
  window.addEventListener('scroll', () => close(true), {passive:true});
  stage.addEventListener('touchmove', () => close(true), {passive:true});
  window.addEventListener('pagehide', () => hide(false));
  reduced.addEventListener?.('change', () => { if (reduced.matches) close(true); });
  let seen = false;
  try { seen = sessionStorage.getItem(key) === '1'; } catch {}
  const type = performance.getEntriesByType('navigation')[0]?.type;
  if (!seen && !reduced.matches && !location.hash && !window.scrollY && type !== 'back_forward' && document.visibilityState === 'visible') {
    try { sessionStorage.setItem(key,'1'); } catch {}
    start();
  }
})();
