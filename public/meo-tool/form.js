(() => {
  'use strict';
  const CONFIG = { metaPixelId: '' };
  const get = id => document.getElementById(id);
  const form = get('diagnosisForm');
  const submit = get('applicationSubmit');
  const error = get('applicationError');
  const preview = location.origin !== 'https://spady.net';
  let ready = false;
  let requestKey = '';
  const reserve = get('reserve');
  const reserveTitle = get('reserve-title');
  const panel = get('metaConsent');
  const reset = get('resetMeta');
  const success = get('applicationSuccess');
  const sticky = get('mobileCta');
  const consentKey = 'spady_k365_meta_consent';
  const refs = new URLSearchParams(location.search).getAll('ref');
  const outreachId = refs.length === 1 && /^sp_[A-Za-z0-9_-]{24}$/.test(refs[0]) ? refs[0] : '';
  const validPixel = !preview && refs.length === 0 && /^\d{10,25}$/.test(CONFIG.metaPixelId);
  const steps = { view: 'K365_DiagnosisSectionView', cta: 'K365_DiagnosisCTAClick' };
  let metaEnabled = false;
  let consent = null;
  let seenReserve = false;
  let phase = 'idle';

  const safeMeta = (...args) => {
    if (consent !== 'yes' || !metaEnabled || typeof window.fbq !== 'function') return;
    try { window.fbq(...args); } catch (_) { /* Tracking cannot block booking. */ }
  };
  function trackStep(type, args = {}) {
    safeMeta('trackCustom', steps[type], args);
  }
  function enableMeta() {
    if (metaEnabled || !validPixel || consent !== 'yes') return;
    if (!window.fbq) {
      const q = function (...args) {
        if (q.callMethod) q.callMethod.apply(q, args);
        else q.queue.push(args);
      };
      window.fbq = q;
      window._fbq = q;
      q.push = q;
      q.loaded = true;
      q.version = '2.0';
      q.queue = [];
      const tag = document.createElement('script');
      tag.async = true;
      tag.src = 'https://connect.facebook.net/en_US/fbevents.js';
      document.head.append(tag);
    }
    metaEnabled = true;
    safeMeta('init', CONFIG.metaPixelId);
    safeMeta('track', 'PageView');
  }
  if (validPixel) {
    try { consent = localStorage.getItem(consentKey); } catch (_) {}
    panel.hidden = consent === 'yes' || consent === 'no';
    reset.hidden = !panel.hidden;
    enableMeta();
  }
  function chooseConsent(value) {
    consent = value;
    try { localStorage.setItem(consentKey, value); } catch (_) {}
    panel.hidden = true;
    reset.hidden = false;
    enableMeta();
    get('hero-cta').focus({ preventScroll: true });
  }
  get('acceptMeta').addEventListener('click', () => chooseConsent('yes'));
  get('declineMeta').addEventListener('click', () => chooseConsent('no'));
  reset.addEventListener('click', () => {
    consent = null;
    safeRevoke();
    try { localStorage.removeItem(consentKey); } catch (_) {}
    // A fresh document removes the already-loaded tag and enables a fresh choice.
    location.reload();
  });
  function safeRevoke() {
    if (!metaEnabled || typeof window.fbq !== 'function') return;
    try { window.fbq('consent', 'revoke'); } catch (_) {}
  }

  document.querySelectorAll('[data-cta]').forEach(link => {
    link.addEventListener('click', event => {
      trackStep('cta', { placement: link.dataset.cta });
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.hash !== '#reserve') history.pushState(null, '', '#reserve');
      reserve.scrollIntoView();
      reserveTitle.focus({ preventScroll: true });
    });
  });
  for (const id of ['footerPrivacy', 'formPrivacy']) {
    get(id).addEventListener('click', () => { get('booking-privacy').open = true; });
  }

  if ('IntersectionObserver' in window) {
    let heroPassed = false;
    let inReserve = true;
    let inConsent = true;
    const sync = () => { sticky.hidden = !heroPassed || inReserve || inConsent; };
    new IntersectionObserver(([hit]) => {
      heroPassed = !hit.isIntersecting && hit.boundingClientRect.bottom <= 0;
      sync();
    }).observe(get('hero-cta'));
    new IntersectionObserver(([hit]) => {
      inReserve = hit.isIntersecting;
      sync();
      if (hit.isIntersecting && !seenReserve) {
        seenReserve = true;
        trackStep('view');
      }
    }).observe(reserve);
    new IntersectionObserver(([hit]) => {
      inConsent = hit.isIntersecting;
      sync();
    }).observe(panel);
  }

  // Never transmit preview data, even if the server is accidentally configured.
  if (!preview) fetch('/api/meo-tool/diagnosis', {cache:'no-store', credentials:'same-origin'})
    .then(r => r.ok && r.json())
    .then(data => {
      if (data?.ready !== true || !crypto.randomUUID) return;
      requestKey = crypto.randomUUID();
      ready = true;
      form.hidden = false;
      get('formIntro').hidden = false;
      get('formUnavailable').hidden = true;
      submit.disabled = false;
    }).catch(() => {});

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!ready || phase !== 'idle' || !form.reportValidity()) return;
    error.hidden = true;
    phase = 'pending';
    submit.disabled = true;
    form.setAttribute('aria-busy', 'true');
    try {
      const body = new FormData(form);
      body.set('request_key', requestKey);
      if (outreachId) body.set('outreach_ref', outreachId);
      const response = await fetch('/api/meo-tool/diagnosis', {
        method: 'POST', body, headers: { Accept: 'application/json' },
        credentials: 'same-origin', referrerPolicy: 'no-referrer', cache: 'no-store',
      });
      if (!response.ok || (await response.json()).ok !== true) throw Error('Not accepted');
    } catch (_) {
      phase = 'idle';
      submit.disabled = false;
      error.hidden = false;
      error.focus();
    } finally {
      form.removeAttribute('aria-busy');
    }
    if (phase !== 'pending') return;
    phase = 'accepted';
    form.reset();
    form.hidden = true;
    success.hidden = false;
    success.focus();
    safeMeta('track', 'Lead', { content_name: 'K365 diagnosis request' });
  });
})();
