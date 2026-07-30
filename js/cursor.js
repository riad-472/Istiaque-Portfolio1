// ===================================================
// CUSTOM CURSOR + MOUSE GLOW
// ===================================================
(function () {
  const isCoarsePointer = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  if (isCoarsePointer) return; // skip on touch devices

  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  document.body.appendChild(dot);
  document.body.appendChild(ring);

  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';

    const glow = document.querySelector('.mouse-glow');
    if (glow) {
      glow.style.setProperty('--mx', mouseX + 'px');
      glow.style.setProperty('--my', mouseY + 'px');
    }
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('a, button, .project-card, input, textarea').forEach((el) => {
    el.addEventListener('mouseenter', () => ring.classList.add('active'));
    el.addEventListener('mouseleave', () => ring.classList.remove('active'));
  });
})();
