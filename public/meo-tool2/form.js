(() => {
  'use strict';

  function init() {
    const links = document.querySelectorAll('a[data-cta]');
    const incoming = new URLSearchParams(location.search);
    const refs = incoming.getAll('ref');
    const campaignKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_id', 'utm_term', 'utm_content', 'fbclid', 'gclid', 'gbraid', 'wbraid'];

    function updateApplicationLinks() {
      const params = new URLSearchParams();
      params.set('lang', document.documentElement.lang);
      if (refs.length) {
        // The intake excludes all referral visits from ad measurement, even malformed ones.
        const valid = refs.length === 1 && /^sp_[A-Za-z0-9_-]{24}$/.test(refs[0]);
        params.set('ref', valid ? refs[0] : '');
      }
      for (const key of campaignKeys) {
        const value = incoming.get(key);
        if (value) params.set(key, value);
      }
      for (const link of links) link.href = '/meo-tool/?' + params.toString() + '#reserve';
    }

    updateApplicationLinks();
    document.getElementById('lpLanguage').addEventListener('change', updateApplicationLinks);
    const privacy = document.getElementById('booking-privacy');
    document.getElementById('footerPrivacy').addEventListener('click', () => { privacy.open = true; });

    const hero = document.getElementById('hero-cta');
    const reserve = document.getElementById('reserve');
    const sticky = document.getElementById('mobileCta');
    if (!('IntersectionObserver' in window)) return;
    let pastHero = false;
    let atReserve = false;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === hero) pastHero = !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
        if (entry.target === reserve) atReserve = entry.isIntersecting;
      }
      sticky.hidden = !pastHero || atReserve;
    });
    observer.observe(hero);
    observer.observe(reserve);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
