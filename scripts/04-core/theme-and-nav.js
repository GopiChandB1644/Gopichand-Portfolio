/* ==========================================================================
   04-CORE / THEME-AND-NAV — Theme Switcher, Navbar Scroll-Spy & Mobile Drawer
   ========================================================================== */

window.initThemeAndNav = function initThemeAndNav() {
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeToggleBtn');
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeBtn) {
      themeBtn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
      themeBtn.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
    }
  }

  applyTheme(savedTheme);

  themeBtn?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    localStorage.setItem('portfolio-theme', next);
    applyTheme(next);
  });

  // Navbar backdrop on scroll + active link tracking
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  function syncNav() {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 24);
    }

    let currentId = 'hero';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 160;
      if (window.scrollY >= top) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', syncNav, { passive: true });
  syncNav();

  // Mobile Drawer
  const drawer = document.getElementById('mobileDrawer');
  const openBtn = document.getElementById('mobileMenuOpen');
  const closeBtn = document.getElementById('mobileMenuClose');

  openBtn?.addEventListener('click', () => drawer?.classList.add('open'));
  closeBtn?.addEventListener('click', () => drawer?.classList.remove('open'));
  drawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => drawer.classList.remove('open'));
  });
};
