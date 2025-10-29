// Mobile nav toggle
const toggle = document.getElementById('nav-toggle');
const menu = document.getElementById('nav-menu');
if (toggle && menu) {
  toggle.addEventListener('click', () => menu.classList.toggle('open'));
  // close on link click (mobile)
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
  }));
}

// Smooth scroll offset for sticky header
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const targetId = link.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  });
});

// Current year
document.getElementById('year').textContent = new Date().getFullYear();

// Basic form handler (optional for Netlify-like static forms)
const form = document.querySelector('form.contact-form');
if (form) {
  form.addEventListener('submit', async (e) => {
    // For pure GitHub Pages, consider Formspree or similar
    // This prevents actual navigation while you wire up a backend
    e.preventDefault();
    alert('Thanks! Your message has been captured locally. Configure a form service to receive submissions.');
  });
}
