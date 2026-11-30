(() => {
  const figure = document.querySelector(".case-explorer");
  if (!figure || !("IntersectionObserver" in window) ||
      !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;

  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    figure.classList.add("is-playing");
    observer.disconnect();
  }, { threshold: 0.15 });
  figure.classList.add("spin-ready");
  observer.observe(figure);
})();
