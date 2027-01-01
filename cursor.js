// ============================================
//  CUSTOM CURSOR — ring + dot (mouse devices only)
// ============================================
(function () {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const ring = document.createElement('div');
  const dot = document.createElement('div');
  ring.className = 'cursor-ring';
  dot.className = 'cursor-dot';
  document.body.append(ring, dot);
  document.documentElement.classList.add('has-custom-cursor');

  const ease = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0.18;
  const targets = 'a, button, input, textarea, .about-card, .timeline-content, .timeline-marker, .skill-card, .cert-card, .meta-pill, .img-frame';
  let x = 0, y = 0, rx = 0, ry = 0, seen = false;

  const show = (on) => {
    ring.classList.toggle('visible', on);
    dot.classList.toggle('visible', on);
  };

  document.addEventListener('mousemove', (e) => {
    x = e.clientX;
    y = e.clientY;
    if (!seen) { rx = x; ry = y; seen = true; }
    dot.style.transform = `translate(${x}px, ${y}px)`;
    show(true);
  });
  document.addEventListener('mouseover', (e) => {
    ring.classList.toggle('hovering', !!e.target.closest(targets));
  });
  document.documentElement.addEventListener('mouseleave', () => show(false));
  document.addEventListener('mousedown', () => ring.classList.add('pressed'));
  document.addEventListener('mouseup', () => ring.classList.remove('pressed'));

  (function follow() {
    rx += (x - rx) * ease;
    ry += (y - ry) * ease;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;
    requestAnimationFrame(follow);
  })();
})();
