(() => {
  'use strict';
  if (location.origin !== 'https://spady.net' || location.pathname !== '/meo-tool3/' ||
      navigator.globalPrivacyControl === true) return;
  const refs = new URLSearchParams(location.search).getAll('ref');
  if (refs.length !== 1 || !/^sp_[A-Za-z0-9_-]{24}$/.test(refs[0])) return;
  let sent = false;
  const send = () => {
    if (sent || document.visibilityState !== 'visible') return;
    sent = true;
    document.removeEventListener('visibilitychange',send);
    fetch('/api/meo-tool/outreach',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',
      cache:'no-store',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({ref:refs[0]})}).catch(()=>{});
  };
  document.addEventListener('visibilitychange',send);
  send();
})();
