const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');
const year = document.getElementById('year');

if (year) year.textContent = new Date().getFullYear();

window.addEventListener('scroll', () => {
  header?.classList.toggle('scrolled', window.scrollY > 12);
}, { passive: true });

function closeMenu() {
  menuButton?.classList.remove('active');
  menuButton?.setAttribute('aria-expanded', 'false');
  navLinks?.classList.remove('open');
  document.body.classList.remove('menu-open');
}

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.classList.toggle('active');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  navLinks?.classList.toggle('open', isOpen);
  document.body.classList.toggle('menu-open', isOpen);
});

navItems.forEach((item) => item.addEventListener('click', closeMenu));
window.addEventListener('resize', () => {
  if (window.innerWidth > 820) closeMenu();
});

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index * 45, 220)}ms`;
    observer.observe(element);
  });
} else {
  document.querySelectorAll('.reveal').forEach((element) => element.classList.add('visible'));
}

// Subtle portrait parallax on pointer devices.
const visual = document.querySelector('.hero-visual');
const portrait = document.querySelector('.portrait-frame');

if (visual && portrait && !prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
  visual.addEventListener('pointermove', (event) => {
    const rect = visual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    portrait.style.transform = `rotate(${1.8 + x * 2}deg) translate3d(${x * 8}px, ${y * 8}px, 0)`;
  });

  visual.addEventListener('pointerleave', () => {
    portrait.style.transform = '';
  });
}
