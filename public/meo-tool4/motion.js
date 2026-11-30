(() => {
  const device = document.querySelector('.phone');
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  if (!device || !motion.matches || !('IntersectionObserver' in window)) return;

  const finish = () => device.classList.remove('is-playing');
  device.addEventListener('animationend', finish, { once: true });
  device.addEventListener('animationcancel', finish, { once: true });
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    if (motion.matches) device.classList.add('is-playing');
  }, { threshold: 0.10 });
  observer.observe(device);
})();
