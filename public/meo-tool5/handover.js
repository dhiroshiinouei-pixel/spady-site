(() => {
  'use strict';
  const section = document.getElementById('handover');
  const buttons = [...section.querySelectorAll('button[data-step]')];
  const phone = section.querySelector('.phone');

  function showExample(selected) {
    for (const button of buttons) {
      const active = button === selected;
      button.setAttribute('aria-expanded', String(active));
      document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
    }
  }
  for (const button of buttons) {
    button.addEventListener('click', () => showExample(button));
  }

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || !('IntersectionObserver' in window)) return;
  const stop = () => phone.classList.remove('is-playing');
  phone.addEventListener('animationend', stop, { once: true });
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    if (!motion.matches) phone.classList.add('is-playing');
  }, { threshold: 0.35 });
  motion.addEventListener('change', event => {
    if (event.matches) {
      observer.disconnect();
      stop();
    }
  });
  observer.observe(phone);
})();
