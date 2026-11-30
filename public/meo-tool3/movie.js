(() => {
  const player = document.getElementById('officialMoviePlayer');
  if (!player) return;

  const poster = document.getElementById('officialMoviePoster');
  const play = document.getElementById('officialMoviePlay');
  const retry = document.getElementById('officialMovieRetry');
  const name = document.getElementById('officialMovieName');
  let frame;

  function loadVideo() {
    const source = new URL('https://www.youtube-nocookie.com/embed/PYlKfw8bIQY');
    source.searchParams.set('autoplay', '1');
    source.searchParams.set('playsinline', '1');
    const languages = { 'zh-Hans': 'zh-CN', 'zh-Hant': 'zh-TW' };
    source.searchParams.set('hl', languages[document.documentElement.lang] || document.documentElement.lang);

    const next = document.createElement('iframe');
    next.title = name.textContent.trim();
    next.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture; web-share';
    next.allowFullscreen = true;
    next.referrerPolicy = 'strict-origin-when-cross-origin';
    next.src = source.href;
    if (frame) frame.replaceWith(next);
    else player.append(next);
    frame = next;
    poster.hidden = true;
    play.hidden = true;
    retry.hidden = false;
    frame.focus({ preventScroll: true });
  }

  play.hidden = false;
  play.addEventListener('click', loadVideo);
  retry.addEventListener('click', loadVideo);
  document.addEventListener('k365-language', () => {
    if (frame) frame.title = name.textContent.trim();
  });
})();
