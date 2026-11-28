/**
 * Prachi Singh Portfolio — Contact Page JavaScript
 * Handles dual-persona tab switching, URL parameter detection, form validation, and mailto/WhatsApp generation
 */

document.addEventListener('DOMContentLoaded', () => {
  initContactTabs();
  checkUrlParams();
  initFormSubmissions();
});

/**
 * Switch between Full-Time and Freelance Inquiry Tabs
 */
function initContactTabs() {
  const tabs = document.querySelectorAll('.contact-tab-btn');
  const forms = document.querySelectorAll('.inquiry-form-panel');

  if (!tabs.length || !forms.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetType = tab.getAttribute('data-tab');
      activateTab(targetType);
    });
  });
}

function activateTab(type) {
  const tabs = document.querySelectorAll('.contact-tab-btn');
  const forms = document.querySelectorAll('.inquiry-form-panel');

  tabs.forEach(tab => {
    if (tab.getAttribute('data-tab') === type) {
      tab.classList.add('active');
    } else {
      tab.classList.remove('active');
    }
  });

  forms.forEach(form => {
    if (form.getAttribute('data-panel') === type) {
      form.style.display = 'block';
    } else {
      form.style.display = 'none';
    }
  });
}

/**
 * Check URL query parameter (e.g. ?type=freelance or ?type=fulltime)
 */
function checkUrlParams() {
  const urlParams = new URLSearchParams(window.location.search);
  const typeParam = urlParams.get('type');

  if (typeParam === 'freelance') {
    activateTab('freelance');
  } else if (typeParam === 'fulltime') {
    activateTab('fulltime');
  }
}

/**
 * Handle form submissions and build mailto / WhatsApp messages
 */
function initFormSubmissions() {
  // Full-time form
  const ftForm = document.getElementById('fulltime-form');
  if (ftForm) {
    ftForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleFulltimeSubmit(ftForm);
    });
  }

  // Freelance form
  const flForm = document.getElementById('freelance-form');
  if (flForm) {
    flForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleFreelanceSubmit(flForm);
    });
  }
}

function handleFulltimeSubmit(form) {
  const name = form.querySelector('[name="name"]').value.trim();
  const email = form.querySelector('[name="email"]').value.trim();
  const company = form.querySelector('[name="company"]').value.trim();
  const role = form.querySelector('[name="role"]').value;
  const locationType = form.querySelector('[name="location_type"]').value;
  const message = form.querySelector('[name="message"]').value.trim();

  const recipient = 'prachi.m.singh06@gmail.com';
  const subject = `[Career Inquiry] ${role} at ${company} — ${name}`;
  const body = `Hi Prachi,

My name is ${name} from ${company}.

We are interested in discussing an opportunity for a ${role} role (${locationType}).

Message / Context:
${message}

You can reply to me at: ${email}

Best regards,
${name}
${company}`;

  triggerMailto(recipient, subject, body);
  showSuccessConfirmation('Full-Time Inquiry Prepared', name, body, subject);
}

function handleFreelanceSubmit(form) {
  const name = form.querySelector('[name="name"]').value.trim();
  const email = form.querySelector('[name="email"]').value.trim();
  const company = form.querySelector('[name="company"]').value.trim();
  const timeline = form.querySelector('[name="timeline"]').value;
  const details = form.querySelector('[name="details"]').value.trim();

  // Collect checked sprint types
  const checkedBoxes = form.querySelectorAll('input[name="sprint_type"]:checked');
  const sprintTypes = Array.from(checkedBoxes).map(cb => cb.value).join(', ') || 'Growth Marketing Sprint';

  const recipient = 'prachi.m.singh06@gmail.com';
  const subject = `[Project Inquiry] ${sprintTypes} — ${company} (${name})`;
  const body = `Hi Prachi,

My name is ${name} from ${company}.

We are looking for strategic support on: ${sprintTypes}
Estimated Timeline: ${timeline}

Project Overview:
${details}

Contact Email: ${email}

Looking forward to hearing from you.

Best regards,
${name}`;

  triggerMailto(recipient, subject, body);
  showSuccessConfirmation('Freelance Sprint Inquiry Prepared', name, body, subject);
}

function triggerMailto(recipient, subject, body) {
  const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailtoUrl;
}

function showSuccessConfirmation(title, senderName, bodyText, subjectText = 'Portfolio Inquiry') {
  const container = document.querySelector('.form-container-box');
  if (!container) return;

  const encodedBody = encodeURIComponent(bodyText);
  const encodedSubject = encodeURIComponent(subjectText);
  const waUrl = `https://wa.me/919864800901?text=${encodedBody}`;

  container.innerHTML = `
    <div style="text-align: center; padding: 2.5rem 1rem;">
      <div style="width: 60px; height: 60px; border-radius: 50%; background-color: var(--badge-green-bg); color: var(--badge-green); display: flex; align-items: center; justify-content: center; font-size: 2rem; margin: 0 auto 1.5rem auto;">
        ✓
      </div>
      <h3 style="font-size: 1.6rem; margin-bottom: 0.75rem;">${title}</h3>
      <p style="color: var(--text-secondary); max-width: 480px; margin: 0 auto 1.75rem auto;">
        Thank you, <strong>${senderName}</strong>! Your email draft has been generated. If your email client did not automatically open, choose one of the options below:
      </p>
      <div style="display: flex; flex-direction: column; gap: 0.75rem; max-width: 320px; margin: 0 auto;">
        <a href="mailto:prachi.m.singh06@gmail.com?subject=${encodedSubject}&body=${encodedBody}" class="btn btn-primary" style="width: 100%;">
          Open Email Client (Gmail / Outlook) ✉
        </a>
        <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-secondary" style="width: 100%;">
          Send Directly on WhatsApp ↗
        </a>
        <button onclick="window.location.reload()" class="btn btn-outline btn-sm" style="margin-top: 0.5rem;">
          Send Another Message
        </button>
      </div>
    </div>
  `;
}
