/* ==========================================================================
   04-CORE / MAIN — Application Entry & Ordered Initialization
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Render dynamic sections from PORTFOLIO_DATA
  window.initHero?.();
  window.renderExperience?.();
  window.renderProjects?.();
  window.renderSkills?.();
  window.renderEducation?.();
  window.initContact?.();

  // 2. Initialize theme, navigation & interactive effects
  window.initThemeAndNav?.();
  window.initScrollAnimations?.();
  window.initTiltAndFlip?.();
  window.initMagneticElements?.();
  window.initCustomCursor?.();
});
