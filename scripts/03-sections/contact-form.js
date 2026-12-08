/* ==========================================================================
   03-SECTIONS / CONTACT-FORM — Copy Channels, Toast & Inquiry Dispatch
   ========================================================================== */

window.initContact = function initContact() {
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  }

  // Copy-to-clipboard buttons
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied to clipboard: ${value}`);
      } catch {
        showToast(`Contact: ${value}`);
      }
    });
  });

  // Contact Inquiry Form
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('#senderName')?.value.trim() || '';
      const email = form.querySelector('#senderEmail')?.value.trim() || '';
      const subject = form.querySelector('#senderSubject')?.value.trim() || 'Mobile App Engineering Inquiry';
      const message = form.querySelector('#senderMessage')?.value.trim() || '';

      const body = encodeURIComponent(`Hi Gopichand,\n\nFrom: ${name} (${email})\n\n${message}`);
      const mailtoUrl = `mailto:${window.PORTFOLIO_DATA.profile.email}?subject=${encodeURIComponent(subject)}&body=${body}`;

      showToast('Opening your email client with your message...');
      window.location.href = mailtoUrl;
      form.reset();
    });
  }
};
