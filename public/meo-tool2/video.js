(() => {
  const play = document.getElementById('introVideoPlay');
  const frame = document.getElementById('introVideoFrame');
  const playerLanguages = { 'zh-Hans': 'zh-CN', 'zh-Hant': 'zh-TW' };

  play.hidden = false;
  play.addEventListener('click', () => {
    const source = new URL(frame.dataset.src);
    const language = document.documentElement.lang;
    source.searchParams.set('hl', playerLanguages[language] || language);
    source.searchParams.set('autoplay', '1');
    source.searchParams.set('playsinline', '1');
    frame.src = source.href;
    frame.hidden = false;
    play.hidden = true;
    frame.focus({ preventScroll: true });
  }, { once: true });
})();
