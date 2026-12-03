(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const panel = document.querySelector('.dotto-guide');
  const trigger = document.querySelector('.dotto-toggle');
  if (!trigger || !panel) return;
  const pause = panel.querySelector('.dotto-pause');
  let paused = false;
  try { paused = sessionStorage.getItem('akindo-motion') === 'off'; } catch {}
  const still = () => paused || reduce.matches;
  const sync = () => {
    document.body.classList.toggle('akindo-still', still());
    pause.setAttribute('aria-pressed', String(paused));
    pause.textContent = paused ? 'アニメーションを再開する' : 'アニメーションを止める';
  };
  pause.addEventListener('click', () => {
    paused = !paused;
    try { sessionStorage.setItem('akindo-motion', paused ? 'off' : 'on'); } catch {}
    sync();
  });
  reduce.addEventListener('change', sync);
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

  sync();
})();
