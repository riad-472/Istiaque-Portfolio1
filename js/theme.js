// ===================================================
// THEME TOGGLE (dark / light) — persisted in localStorage
// ===================================================
(function () {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  const STORAGE_KEY = 'portfolio-theme';

  function applyTheme(theme) {
    if (theme === 'light') {
      root.setAttribute('data-theme', 'light');
    } else {
      root.removeAttribute('data-theme');
    }
  }

  function getPreferredTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  let current = getPreferredTheme();
  applyTheme(current);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      current = current === 'light' ? 'dark' : 'light';
      applyTheme(current);
      localStorage.setItem(STORAGE_KEY, current);
    });
  }
})();
