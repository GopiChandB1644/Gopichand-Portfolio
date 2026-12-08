/* ==========================================================================
   02-EFFECTS / TILT-AND-FLIP — 3D Portrait Tilt & Card Flip Interactions
   ========================================================================== */

window.initTiltAndFlip = function initTiltAndFlip() {
  // 1. Subtle 3D Parallax Tilt on Hero Studio Portrait
  const portraitCard = document.getElementById('portraitTiltCard');
  if (portraitCard && window.matchMedia('(pointer: fine)').matches) {
    portraitCard.addEventListener('mousemove', (e) => {
      const rect = portraitCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateY = x * 7;
      const rotateX = -y * 6;
      portraitCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    portraitCard.addEventListener('mouseleave', () => {
      portraitCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  // 2. Click / Tap / Keyboard Flip for Project Cards
  const projectsGrid = document.getElementById('projectsGrid');
  if (!projectsGrid) return;

  projectsGrid.addEventListener('click', (e) => {
    // Do not toggle flip if user clicked a button/link inside the back face
    if (e.target.closest('button, a')) return;
    const slot = e.target.closest('.project-card-slot');
    if (slot) {
      slot.classList.toggle('is-flipped');
    }
  });

  projectsGrid.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    if (e.target.closest('button, a')) return;
    const slot = e.target.closest('.project-card-slot');
    if (slot) {
      e.preventDefault();
      slot.classList.toggle('is-flipped');
    }
  });
};
