(() => {
  'use strict';
  const get = id => document.getElementById(id);
  const form = get('diagnosisForm');
  const submit = get('applicationSubmit');
  const error = get('applicationError');
  const preview = location.origin !== 'https://spady.net';
  let ready = false;
  let requestKey = '';
  const reserve = get('reserve');
  const reserveTitle = get('reserve-title');
  const success = get('applicationSuccess');
  const sticky = get('mobileCta');
  const params = new URLSearchParams(location.search);
  const refs = params.getAll('ref');
  const outreachId = refs.length === 1 && /^sp_[A-Za-z0-9_-]{24}$/.test(refs[0]) ? refs[0] : '';
  const path = location.pathname.replace(/\/$/, '');
  const lp = new Map([['/meo-tool','general'],['/meo-tool2','restaurant'],['/meo-tool3','lodging'],['/meo-tool4','salon']]).get(path);
  const fbclid = params.get('fbclid') || '';
  const safeMetaClick = !fbclid.startsWith('sp_') && /^[A-Za-z0-9_-]{10,300}$/.test(fbclid);
  const source = (params.get('utm_source') || '').toLowerCase();
  const medium = (params.get('utm_medium') || '').toLowerCase();
  const paid = /^(cpc|ppc|paid|paid[-_](social|search))$/.test(medium);
  const leadChannel = refs.length ? 'outreach' :
    paid && /^(facebook|instagram|meta|fb|ig)$/.test(source) ? 'meta_ads' :
    paid && source === 'google' ? 'google_ads' : paid ? 'other_paid' :
    medium === 'email' ? 'email' : 'unattributed';
  let phase = 'idle';

  function canReportAcceptedLead() {
    // Destination GTM rules currently authorize only the general LP, never outreach.
    if (preview || lp !== 'general' || refs.length || window.navigator?.globalPrivacyControl === true) return false;
    try {
      const site = localStorage.getItem('spady_cookie_consent');
      const legacy = localStorage.getItem('spady_k365_meta_consent');
      if (site === 'denied' || legacy === 'no' || (site !== 'granted' && legacy !== 'yes')) return false;
      // Some tags automatically use the page location and referrer. Do not include query/fragment data
      // from the referring page; allow only the Meta click ID and language on the current URL.
      if (document.referrer) {
        const previous = new URL(document.referrer);
        if (previous.search || previous.hash || previous.pathname !== '/') return false;
      }
      if (location.search || (location.hash && location.hash !== '#reserve')) {
        const clean = new URLSearchParams();
        if (safeMetaClick) clean.set('fbclid', fbclid);
        if (/^(ja|en|zh-Hans|zh-Hant)$/.test(params.get('lang') || '')) clean.set('lang', params.get('lang'));
        window.history.replaceState(window.history.state, '', path + '/' +
          (clean.size ? '?' + clean.toString() : '') + (location.hash === '#reserve' ? '#reserve' : ''));
      }
      return true;
    } catch (_) {
      return false;
    }
  }

  function reportAcceptedLead() {
    if (!canReportAcceptedLead()) return;
    try {
      // The form has already been cleared and detached when the container loads.
      const queue = window.dataLayer = window.dataLayer || [];
      queue.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      queue.push({ event: 'k365_diagnosis_accepted' });
      const tag = document.createElement('script');
      tag.async = true;
      tag.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-NV5VRH3G';
      document.head.append(tag);
    } catch (_) { /* Tracking cannot affect the accepted application. */ }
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
    const sync = () => { sticky.hidden = !heroPassed || inReserve; };
    new IntersectionObserver(([hit]) => {
      heroPassed = !hit.isIntersecting && hit.boundingClientRect.bottom <= 0;
      sync();
    }).observe(get('hero-cta'));
    new IntersectionObserver(([hit]) => {
      inReserve = hit.isIntersecting;
      sync();
    }).observe(reserve);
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

  if (preview && form.dataset?.commonPreview === 'true') {
    form.hidden = false;
    submit.disabled = false;
    get('formUnavailable').hidden = true;
    get('commonPreviewNote').hidden = false;
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      form.reset();
      form.remove();
      get('commonPreviewNote').hidden = true;
      const result = get('commonPreviewSuccess');
      result.hidden = false;
      result.focus();
    });
    return;
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!ready || phase !== 'idle' || !form.reportValidity()) return;
    error.hidden = true;
    phase = 'pending';
    submit.disabled = true;
    form.setAttribute('aria-busy', 'true');
    try {
      const body = new FormData(form);
      const note = String(body.get('consultation_note') || '').trim();
      if (note) body.set('consultation', String(body.get('consultation') || '') + '\n' + note);
      body.delete('consultation_note');
      body.set('request_key', requestKey);
      if (lp) {
        body.set('lp_source', lp);
        body.set('lead_channel', leadChannel);
      }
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
