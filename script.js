(() => {
  const videos = [...document.querySelectorAll('.publication video')];
  const button = document.querySelector('.motion-toggle');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reducedMotion.matches;

  function syncPlayback() {
    videos.forEach(video => {
      video.muted = true;
      video.autoplay = !paused;
      if (paused || document.hidden) video.pause();
      else video.play().catch(() => {
        // A browser may require a gesture before playing; keep playback available.
        video.controls = true;
      });
    });
    button.textContent = paused ? 'Play animations' : 'Pause animations';
    button.setAttribute('aria-pressed', String(paused));
  }

  button.hidden = false;
  button.addEventListener('click', () => { paused = !paused; syncPlayback(); });
  reducedMotion.addEventListener('change', event => { paused = event.matches; syncPlayback(); });
  document.addEventListener('visibilitychange', syncPlayback);
  syncPlayback();
})();
