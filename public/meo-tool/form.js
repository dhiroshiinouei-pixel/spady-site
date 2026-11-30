(() => {
  'use strict';
  const GTM_ID = 'GTM-NV5VRH3G';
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
  // The email outreach identifiers must never reach ad platforms.
  const trackingAvailable = !preview && refs.length === 0;
  let consent = null;
  let phase = 'idle';

  function reportAcceptedLead() {
    if (!trackingAvailable || consent !== 'yes') return;
    try {
      // This container is loaded only after acceptance, when the inputs are cleared and detached.
      const queue = window.dataLayer = window.dataLayer || [];
      queue.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      queue.push({ event: 'k365_diagnosis_accepted' });
      const tag = document.createElement('script');
      tag.async = true;
      tag.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
      document.head.append(tag);
    } catch (_) { /* Tracking must not affect the accepted application. */ }
  }
  if (trackingAvailable) {
    try { consent = localStorage.getItem(consentKey); } catch (_) {}
    panel.hidden = consent === 'yes' || consent === 'no';
    reset.hidden = !panel.hidden;
  }
  function chooseConsent(value) {
    consent = value;
    try { localStorage.setItem(consentKey, value); } catch (_) {}
    panel.hidden = true;
    reset.hidden = false;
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
    if (typeof window.fbq !== 'function') return;
    try { window.fbq('consent', 'revoke'); } catch (_) {}
  }

  document.querySelectorAll('[data-cta]').forEach(link => {
    link.addEventListener('click', event => {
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
    form.remove();
    success.hidden = false;
    success.focus();
    reportAcceptedLead();
  });
})();
