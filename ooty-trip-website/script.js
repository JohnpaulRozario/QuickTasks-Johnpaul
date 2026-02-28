/* =============================================
   MADRAS PAPER – OOTY TRIP WEBSITE
   script.js
   ============================================= */

/* ---- Navbar scroll effect ---- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* ---- Mobile menu toggle ---- */
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) navLinks.classList.remove('open');
});

/* ---- Confetti ---- */
(function spawnConfetti() {
  const container = document.getElementById('confetti');
  const colors = ['#C8860A', '#2E7D32', '#8B2635', '#ffffff', '#FFD700', '#4CAF50'];
  const shapes = ['square', 'circle', 'triangle'];

  for (let i = 0; i < 60; i++) {
    const piece = document.createElement('div');
    piece.classList.add('confetti-piece');

    const color = colors[Math.floor(Math.random() * colors.length)];
    const left   = Math.random() * 100;
    const delay  = Math.random() * 8;
    const dur    = 5 + Math.random() * 7;
    const size   = 6 + Math.random() * 10;

    piece.style.cssText = `
      left: ${left}%;
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      animation-duration: ${dur}s;
      animation-delay: ${delay}s;
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      opacity: ${0.5 + Math.random() * 0.5};
    `;
    container.appendChild(piece);
  }
})();

/* ---- Scroll fade-in ---- */
const observerOptions = { threshold: 0.15 };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

const animatables = [
  '.about-card',
  '.timeline-card',
  '.place-card',
  '.essential-card',
  '.gallery-item',
  '.team-card',
  '.about-quote',
  '.section-header',
];

document.querySelectorAll(animatables.join(', ')).forEach((el, i) => {
  el.classList.add('fade-in-up');
  el.style.transitionDelay = `${(i % 4) * 0.1}s`;
  observer.observe(el);
});

/* ---- Active nav link on scroll ---- */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--secondary)' : '';
  });
});

/* ---- Smooth close mobile nav on link click ---- */
navAnchors.forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});
