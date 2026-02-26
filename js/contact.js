/**
 * Queery.my.id V2 - Contact Form
 * Handles Formspree form submission
 */

class ContactForm {
  constructor() {
    this.form = document.getElementById('contactForm');
    this.statusDiv = document.getElementById('formStatus');

    this.init();
  }

  init() {
    if (!this.form) return;

    this.form.addEventListener('submit', async (e) => {
      e.preventDefault();
      await this.submitForm();
    });
  }

  async submitForm() {
    const formData = new FormData(this.form);
    const submitBtn = this.form.querySelector('.form-submit');
    const originalText = submitBtn.textContent;

    // Show loading state
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    try {
      const response = await fetch(this.form.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      const data = await response.json();

      if (response.ok) {
        this.showStatus('success', 'Thank you! Your message has been sent successfully. I\'ll get back to you soon.');
        this.form.reset();
      } else {
        this.showStatus('error', data.error || 'Oops! There was a problem sending your message. Please try again.');
      }
    } catch (error) {
      this.showStatus('error', 'Oops! There was a problem sending your message. Please try again.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  }

  showStatus(type, message) {
    if (!this.statusDiv) return;

    this.statusDiv.style.display = 'block';
    this.statusDiv.className = type === 'success' ? 'success-message' : 'error-message';
    this.statusDiv.innerHTML = `
      <div style="display: flex; align-items: center; gap: 0.5rem; padding: 1rem; border-radius: var(--radius-sm); ${type === 'success' ? 'background-color: rgba(34, 197, 94, 0.1); color: #4ade80; border: 1px solid rgba(34, 197, 94, 0.2);' : 'background-color: rgba(239, 68, 68, 0.1); color: #f87171; border: 1px solid rgba(239, 68, 68, 0.2);'}">
        <span class="material-symbols-outlined">${type === 'success' ? 'check_circle' : 'error'}</span>
        <span>${message}</span>
      </div>
    `;

    // Auto-hide success messages after 5 seconds
    if (type === 'success') {
      setTimeout(() => {
        this.statusDiv.style.display = 'none';
      }, 5000);
    }
  }
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  new ContactForm();
});
