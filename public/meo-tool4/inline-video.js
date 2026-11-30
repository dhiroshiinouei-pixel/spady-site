(() => {
  'use strict';

  const player = document.getElementById('salonVideoPlayer');
  const play = document.getElementById('videoPlay');
  const retry = document.getElementById('videoRetry');
  const heading = document.getElementById('video-title');
  const poster = document.getElementById('videoPoster');
  let frame;

  function loadPlayer() {
    const language = document.documentElement.lang;
    const locales = { 'zh-Hant': 'zh-TW', 'zh-Hans': 'zh-CN' };
    const url = new URL('https://www.youtube-nocookie.com/embed/PYlKfw8bIQY');
    url.searchParams.set('autoplay', '1');
    url.searchParams.set('playsinline', '1');
    url.searchParams.set('rel', '0');
    url.searchParams.set('hl', locales[language] || language);

    const next = document.createElement('iframe');
    next.id = 'salonVideoFrame';
    next.title = heading.textContent;
    next.setAttribute('sandbox', 'allow-scripts allow-same-origin');
    next.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    next.allowFullscreen = true;
    next.referrerPolicy = 'strict-origin-when-cross-origin';
    next.src = url.href;
    if (frame) frame.replaceWith(next);
    else player.appendChild(next);
    frame = next;
    poster.hidden = true;
    play.hidden = true;
    retry.hidden = false;
    next.focus({ preventScroll: true });
  }

  play.hidden = false;
  play.addEventListener('click', loadPlayer);
  retry.addEventListener('click', loadPlayer);
  new MutationObserver(() => {
    if (frame) frame.title = heading.textContent;
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
