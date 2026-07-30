// ===================================================
// LOADING SCREEN
// Hides the boot-sequence loader once the page and a
// minimum display time (so it doesn't just flash) are done.
// ===================================================
(function () {
  const loader = document.getElementById('loader');
  if (!loader) return;

  const MIN_DISPLAY_MS = 900;
  const start = Date.now();

  function hideLoader() {
    const elapsed = Date.now() - start;
    const wait = Math.max(0, MIN_DISPLAY_MS - elapsed);
    setTimeout(() => {
      loader.classList.add('loaded');
      document.body.style.overflow = '';
    }, wait);
  }

  window.addEventListener('load', hideLoader);
  // Fallback in case 'load' is delayed by slow external assets
  setTimeout(hideLoader, 4000);

  document.body.style.overflow = 'hidden';
})();
