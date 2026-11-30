(() => {
  const video = document.getElementById('stayGuideVideo');
  if (!video) return;

  function showPageCaptions() {
    const language = document.documentElement.lang.toLowerCase();
    for (const track of video.textTracks) {
      track.mode = track.language.toLowerCase() === language ? 'showing' : 'disabled';
    }
  }

  showPageCaptions();
  document.addEventListener('k365-language', showPageCaptions);
})();
