// ===================================================
// PARTICLE BACKGROUND — configures the particles.js library
// (library loaded via CDN in index.html)
// ===================================================
(function () {
  if (typeof particlesJS === 'undefined') return;
  const container = document.getElementById('particles-js');
  if (!container) return;

  particlesJS('particles-js', {
    particles: {
      number: { value: 46, density: { enable: true, value_area: 900 } },
      color: { value: ['#e8a24c', '#5fb8ad'] },
      shape: { type: 'circle' },
      opacity: { value: 0.35, random: true },
      size: { value: 2.4, random: true },
      line_linked: {
        enable: true,
        distance: 140,
        color: '#5fb8ad',
        opacity: 0.15,
        width: 1
      },
      move: {
        enable: true,
        speed: 0.8,
        direction: 'none',
        random: true,
        straight: false,
        out_mode: 'out'
      }
    },
    interactivity: {
      detect_on: 'canvas',
      events: {
        onhover: { enable: true, mode: 'grab' },
        onclick: { enable: false },
        resize: true
      },
      modes: {
        grab: { distance: 150, line_linked: { opacity: 0.4 } }
      }
    },
    retina_detect: true
  });
})();
