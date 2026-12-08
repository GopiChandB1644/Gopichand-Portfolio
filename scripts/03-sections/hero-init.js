/* ==========================================================================
   03-SECTIONS / HERO-INIT — Dynamic Role Typewriter, Metrics & Portrait Switch
   ========================================================================== */

window.initHero = function initHero() {
  const { roles, metrics } = window.PORTFOLIO_DATA.profile;

  // Render hero metrics dynamically
  const metricsHost = document.getElementById('heroMetrics');
  if (metricsHost) {
    metricsHost.innerHTML = metrics
      .map(
        (m) => `
      <div class="metric-item">
        <div class="metric-value" data-count="${m.value}" data-suffix="${m.suffix}">0${m.suffix}</div>
        <div class="metric-label">${m.label}</div>
      </div>`
      )
      .join('');
  }

  // Dynamic role typewriter
  const roleEl = document.getElementById('dynamicRoleText');
  if (roleEl && roles.length) {
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = false;

    function step() {
      const current = roles[roleIdx];
      if (!deleting) {
        charIdx++;
        roleEl.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(step, 2100);
          return;
        }
        setTimeout(step, 52);
      } else {
        charIdx--;
        roleEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(step, 320);
          return;
        }
        setTimeout(step, 30);
      }
    }

    setTimeout(() => {
      deleting = true;
      step();
    }, 2400);
  }

  // Portrait angle switcher (switches between Gopichand's two uploaded photos)
  const switchBtn = document.getElementById('portraitSwitchBtn');
  const portraitImg = document.getElementById('heroPortraitImg');
  if (switchBtn && portraitImg) {
    let showingPrimary = true;
    switchBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      showingPrimary = !showingPrimary;
      portraitImg.style.opacity = '0.25';
      setTimeout(() => {
        portraitImg.src = showingPrimary
          ? 'assets/images/gopichand-hero.jpg'
          : 'assets/images/gopichand-profile.jpg';
        portraitImg.style.opacity = '1';
      }, 180);
    });
  }
};
