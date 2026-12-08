/* ==========================================================================
   03-SECTIONS / PROJECTS-RENDERER — Ecosystems, 3D Flip Grid & Modal Deep-Dive
   ========================================================================== */

window.renderProjects = function renderProjects() {
  const ecoHost = document.getElementById('ecosystemsStrip');
  const gridHost = document.getElementById('projectsGrid');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const modal = document.getElementById('projectModal');
  const modalBody = document.getElementById('projectModalBody');
  const modalCloseBtn = document.getElementById('projectModalClose');

  const { ecosystems, projects } = window.PORTFOLIO_DATA;

  if (ecoHost) {
    ecoHost.innerHTML = ecosystems
      .map(
        (eco, idx) => `
      <div class="ecosystem-banner" data-reveal="up" data-delay="${idx * 90}">
        <div class="eco-top">
          <h3>${eco.title}</h3>
          <span class="eco-badge">${eco.badge}</span>
        </div>
        <p style="font-size: 0.92rem; color: var(--text-secondary); line-height: 1.6;">
          ${eco.description}
        </p>
        <div class="eco-apps">
          ${eco.apps.map((app) => `<span class="pill pill-accent">${app}</span>`).join('')}
        </div>
      </div>`
      )
      .join('');
  }

  if (gridHost) {
    gridHost.innerHTML = projects
      .map(
        (proj, idx) => `
      <div class="project-card-slot"
           tabindex="0"
           role="button"
           aria-label="${proj.title} — Flip card for technical architecture"
           data-category="${proj.category}"
           data-project-id="${proj.id}"
           data-cursor="FLIP ↻"
           data-reveal="scale"
           data-delay="${(idx % 3) * 85}">
        <div class="flip-card">
          <!-- FRONT FACE -->
          <div class="flip-face flip-front">
            <div class="project-visual ${proj.visualClass}">
              <div class="visual-top-row">
                <span class="project-kind-pill">${proj.ecosystem}</span>
                <span class="flip-cue">Flip ↻</span>
              </div>
              <div class="mini-phone-mock">
                <div class="mock-metric">
                  <strong>${proj.metricNum}</strong>
                  <span>${proj.metricUnit}</span>
                </div>
                <div class="mock-screen" aria-hidden="true">
                  <div class="mock-bar accent"></div>
                  <div class="mock-bar" style="width: 50%"></div>
                  <div class="mock-card-mini"></div>
                </div>
              </div>
            </div>
            <div class="project-front-body">
              <h3 class="project-title">${proj.title}</h3>
              <p class="project-subtitle">${proj.subtitle}</p>
              <div class="project-tech-row">
                ${proj.tech.map((t) => `<span class="pill">${t}</span>`).join('')}
              </div>
              <div class="project-front-footer">
                <span>${proj.architecture}</span>
                <span>Hover / Tap ↻</span>
              </div>
            </div>
          </div>

          <!-- BACK FACE -->
          <div class="flip-face flip-back">
            <div>
              <div class="back-header">
                <div>
                  <h4>${proj.title}</h4>
                  <div class="back-arch-label">${proj.architecture}</div>
                </div>
                <span class="pill pill-accent">${proj.category === 'team' ? 'Team Work' : 'Personal'}</span>
              </div>
              <ul class="back-bullets">
                ${proj.highlights.map((h) => `<li>${h}</li>`).join('')}
              </ul>
            </div>
            <div class="back-actions">
              <button type="button"
                      class="btn btn-primary inspect-project-btn"
                      data-project-id="${proj.id}"
                      data-cursor="INSPECT">
                Architecture →
              </button>
              ${
                proj.repoUrl
                  ? `<a href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" data-cursor="OPEN">GitHub ↗</a>`
                  : `<button type="button" class="btn btn-secondary flip-back-btn">Flip Front</button>`
              }
            </div>
          </div>
        </div>
      </div>`
      )
      .join('');
  }

  // Category Filtering
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.getAttribute('data-filter');

      document.querySelectorAll('.project-card-slot').forEach((card) => {
        card.classList.remove('is-flipped');
        const matches = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('hidden-card', !matches);
      });

      if (ecoHost) {
        ecoHost.style.display = filter === 'personal' ? 'none' : 'grid';
      }
    });
  });

  // Flip back helper button & Deep Dive Modal
  function openModal(projectId) {
    const proj = projects.find((p) => p.id === projectId);
    if (!proj || !modal || !modalBody) return;

    modalBody.innerHTML = `
      <div class="modal-header">
        <div>
          <span class="mono-tag">${proj.ecosystem}</span>
          <h3 style="font-size: 1.7rem; margin-top: 0.4rem;">${proj.title}</h3>
          <p style="color: var(--accent-primary); font-family: var(--font-mono); font-size: 0.8rem; margin-top: 0.25rem;">
            ${proj.deepDive.role} • ${proj.architecture}
          </p>
        </div>
      </div>
      <p style="color: var(--text-secondary); line-height: 1.72;">${proj.deepDive.overview}</p>

      <div class="modal-grid">
        <div class="modal-box">
          <h5>Core Feature Modules</h5>
          <ul class="exp-bullets" style="margin-bottom: 0;">
            ${proj.deepDive.modules.map((m) => `<li>${m}</li>`).join('')}
          </ul>
        </div>
        <div class="modal-box">
          <h5>Key Engineering Highlights</h5>
          <ul class="exp-bullets" style="margin-bottom: 0;">
            ${proj.highlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>
        </div>
      </div>

      <div class="modal-box">
        <h5>Production Packages & Stack</h5>
        <div style="display: flex; flex-wrap: wrap; gap: 0.45rem;">
          ${proj.deepDive.packages.map((pkg) => `<span class="pill pill-accent">${pkg}</span>`).join('')}
        </div>
      </div>

      ${
        proj.repoUrl
          ? `<div style="margin-top: 1.35rem; display: flex; justify-content: flex-end;">
               <a href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                 View GitHub Repository ↗
               </a>
             </div>`
          : ''
      }
    `;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  gridHost?.addEventListener('click', (e) => {
    const inspectBtn = e.target.closest('.inspect-project-btn');
    if (inspectBtn) {
      e.stopPropagation();
      openModal(inspectBtn.getAttribute('data-project-id'));
      return;
    }

    const flipBackBtn = e.target.closest('.flip-back-btn');
    if (flipBackBtn) {
      e.stopPropagation();
      flipBackBtn.closest('.project-card-slot')?.classList.remove('is-flipped');
    }
  });

  modalCloseBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('open')) closeModal();
  });
};
