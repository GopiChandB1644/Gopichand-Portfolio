/* ==========================================================================
   03-SECTIONS / EDUCATION-RENDERER — Academic Cards
   ========================================================================== */

window.renderEducation = function renderEducation() {
  const eduHost = document.getElementById('educationGrid');
  if (!eduHost) return;

  eduHost.innerHTML = window.PORTFOLIO_DATA.education
    .map(
      (edu, idx) => `
    <article class="edu-card" data-reveal="up" data-delay="${idx * 90}">
      <div>
        <div class="edu-top">
          <span class="edu-year">${edu.year}</span>
          <span class="edu-score">${edu.score}</span>
        </div>
        <h3 class="edu-degree" style="margin-top: 1.15rem;">${edu.degree}</h3>
        <p class="edu-school">${edu.school}</p>
        <p class="edu-board">${edu.board}</p>
      </div>
      <div>
        <div style="display:flex; justify-content:space-between; font-family:var(--font-mono); font-size:0.7rem; color:var(--text-muted); margin-bottom:0.4rem;">
          <span>Academic Score</span>
          <span>${edu.score}</span>
        </div>
        <div class="edu-meter">
          <div class="edu-meter-fill" style="width: ${edu.meter}%;"></div>
        </div>
      </div>
    </article>`
    )
    .join('');
};
