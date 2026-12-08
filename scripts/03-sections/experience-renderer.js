/* ==========================================================================
   03-SECTIONS / EXPERIENCE-RENDERER — Career Timeline Builder
   ========================================================================== */

window.renderExperience = function renderExperience() {
  const listHost = document.getElementById('timelineList');
  if (!listHost) return;

  const { experiences } = window.PORTFOLIO_DATA;

  listHost.innerHTML = experiences
    .map(
      (exp, index) => `
    <article class="exp-card" data-reveal="up" data-delay="${index * 90}">
      <div class="exp-node ${exp.isCurrent ? 'current' : ''}" aria-hidden="true"></div>
      <div class="exp-header">
        <div>
          <h3 class="exp-role">${exp.role}</h3>
          <div class="exp-company">
            <strong>${exp.company}</strong>
            <span class="exp-type-badge ${exp.isCurrent ? 'live' : ''}">
              ${exp.isCurrent ? '● ' : ''}${exp.type}
            </span>
          </div>
        </div>
        <span class="exp-period">${exp.period}</span>
      </div>
      <p style="color: var(--text-secondary); margin-bottom: 1rem; font-size: 0.96rem;">
        ${exp.summary}
      </p>
      <ul class="exp-bullets">
        ${exp.bullets.map((b) => `<li>${b}</li>`).join('')}
      </ul>
      <div class="exp-tags">
        ${exp.tags.map((t) => `<span class="pill">${t}</span>`).join('')}
      </div>
    </article>`
    )
    .join('');
};
