/* ==========================================================================
   02-EFFECTS / CURSOR — Smooth Spring Dual-Layer Cursor & Contextual Pills
   ========================================================================== */

window.initCustomCursor = function initCustomCursor() {
  const isTouch = window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 768;
  if (isTouch) return;

  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  const labelEl = document.getElementById('cursorLabel');
  if (!dot || !ring || !labelEl) return;

  document.body.classList.add('custom-cursor-active');

  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
  }, { passive: true });

  window.addEventListener('mousedown', () => ring.classList.add('is-pressed'));
  window.addEventListener('mouseup', () => ring.classList.remove('is-pressed'));

  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity = '1';
    ring.style.opacity = '1';
  });

  // Smooth spring follow loop
  function render() {
    ringX += (mouseX - ringX) * 0.17;
    ringY += (mouseY - ringY) * 0.17;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);

  // Event delegation so dynamically rendered cards work seamlessly
  document.addEventListener('mouseover', (e) => {
    const labeledTarget = e.target.closest('[data-cursor]');
    if (labeledTarget) {
      labelEl.textContent = labeledTarget.getAttribute('data-cursor');
      ring.classList.add('is-labeled');
      ring.classList.remove('is-hover');
      return;
    }

    const interactive = e.target.closest('a, button, input, textarea, [role="button"]');
    if (interactive) {
      ring.classList.add('is-hover');
      ring.classList.remove('is-labeled');
    }
  });

  document.addEventListener('mouseout', (e) => {
    const fromTarget = e.target.closest('[data-cursor], a, button, input, textarea, [role="button"]');
    if (!fromTarget) return;
    const toTarget = e.relatedTarget?.closest?.('[data-cursor], a, button, input, textarea, [role="button"]');
    if (!toTarget) {
      ring.classList.remove('is-hover', 'is-labeled');
    }
  });
};
