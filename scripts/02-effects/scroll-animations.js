/* ==========================================================================
   02-EFFECTS / SCROLL-ANIMATIONS — Scroll Progress, Reveals, Counters & Spine
   ========================================================================== */

window.initScrollAnimations = function initScrollAnimations() {
  const progressBar = document.getElementById('scrollProgressBar');
  const timelineWrapper = document.getElementById('timelineWrapper');
  const timelineProgress = document.getElementById('timelineProgress');
  const orbs = document.querySelectorAll('.ambient-orb');

  // 1. Scroll progress bar, timeline fill & subtle orb parallax
  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (progressBar) {
      progressBar.style.width = `${pct}%`;
    }

    if (timelineWrapper && timelineProgress) {
      const rect = timelineWrapper.getBoundingClientRect();
      const viewportMid = window.innerHeight * 0.62;
      const filled = Math.max(0, Math.min(rect.height, viewportMid - rect.top));
      const spinePct = rect.height > 0 ? (filled / rect.height) * 100 : 0;
      timelineProgress.style.height = `${spinePct}%`;
    }

    orbs.forEach((orb, idx) => {
      const speed = (idx + 1) * 0.04;
      orb.style.transform = `translate3d(0, ${scrollTop * speed}px, 0)`;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 2. Intersection Observer for staggered [data-reveal] elements
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute('data-delay') || '0';
          entry.target.style.transitionDelay = `${delay}ms`;
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el));

  // 3. Skill bar fills when visible
  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const fills = entry.target.querySelectorAll('.skill-bar-fill');
          fills.forEach((fill) => {
            fill.style.width = `${fill.getAttribute('data-level')}%`;
          });
          skillObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  document.querySelectorAll('.skill-group-card').forEach((card) => skillObserver.observe(card));

  // 4. Metric count-up animation
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'), 10);
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 1200;
        const startTime = performance.now();

        function tick(now) {
          const elapsed = now - startTime;
          const progress = Math.min(1, elapsed / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(eased * target);
          el.textContent = `${current.toLocaleString()}${suffix}`;
          if (progress < 1) requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );

  document.querySelectorAll('[data-count]').forEach((el) => counterObserver.observe(el));
};
