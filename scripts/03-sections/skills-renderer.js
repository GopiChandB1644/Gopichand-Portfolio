/* ==========================================================================
   03-SECTIONS / SKILLS-RENDERER — Marquee & Categorized Engineering Matrix
   ========================================================================== */

window.renderSkills = function renderSkills() {
  const marqueeHost = document.getElementById('skillsMarquee');
  const gridHost = document.getElementById('skillsGrid');

  const marqueeItems = [
    'Flutter',
    'Dart',
    'BLoC / Cubit',
    'Provider',
    'GetX',
    'Google Maps SDK',
    'Pusher Channels',
    'Centrifuge WebSockets',
    'Firebase Auth & Firestore',
    'Drift + SQLite',
    'Google ML Kit OCR',
    'Cashfree & Razorpay PG',
    'GoRouter',
    'Foreground GPS Services'
  ];

  if (marqueeHost) {
    const markup = marqueeItems
      .map((item) => `<div class="marquee-item"><span>◆</span> ${item}</div>`)
      .join('');
    // Duplicate seamlessly for continuous scroll
    marqueeHost.innerHTML = markup + markup;
  }

  if (gridHost) {
    gridHost.innerHTML = window.PORTFOLIO_DATA.skillGroups
      .map(
        (group, idx) => `
      <article class="skill-group-card" data-reveal="up" data-delay="${(idx % 3) * 80}">
        <div class="skill-group-head">
          <div class="skill-group-icon" aria-hidden="true">${group.icon}</div>
          <h3>${group.title}</h3>
        </div>
        <div class="skill-bars">
          ${group.skills
            .map(
              (s) => `
            <div>
              <div class="skill-row-top">
                <span>${s.name}</span>
                <span>${s.level}%</span>
              </div>
              <div class="skill-bar-track">
                <div class="skill-bar-fill" data-level="${s.level}"></div>
              </div>
            </div>`
            )
            .join('')}
        </div>
        <div class="skill-chips">
          ${group.chips.map((c) => `<span class="pill">${c}</span>`).join('')}
        </div>
      </article>`
      )
      .join('');
  }
};
