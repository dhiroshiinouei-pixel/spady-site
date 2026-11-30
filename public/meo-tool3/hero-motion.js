(() => {
  const stage = document.querySelector('.phone-perspective');
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!stage || preference.matches || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    if (!preference.matches) stage.classList.add('show-phone');
  }, { threshold: 0.15 });
  observer.observe(stage);
})();
