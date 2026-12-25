const header = document.querySelector('[data-header]');
const menu = document.getElementById('mobile-menu');
const toggle = document.querySelector('.nav-toggle');
const main = document.getElementById('main');
const footer = document.querySelector('.footer');
const skipLink = document.querySelector('.skip-link');
const mobileLinks = menu ? menu.querySelectorAll('a') : [];
const desktopBreakpoint = window.matchMedia('(min-width: 881px)');

function updateHeader() {
  if (!header) return;
  header.classList.toggle('is-scrolled', window.scrollY > 12);
}

function setMenuState(open) {
  if (!menu || !toggle) return;

  menu.classList.toggle('is-open', open);
  menu.setAttribute('aria-hidden', String(!open));
  menu.inert = !open;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  document.body.classList.toggle('menu-open', open);
  header.classList.toggle('menu-active', open);
  if (main) main.inert = open;
  if (footer) footer.inert = open;
  if (skipLink) skipLink.inert = open;
}

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setMenuState(!isOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenuState(false);
      toggle.focus();
    }
  });

  desktopBreakpoint.addEventListener('change', (event) => {
    if (event.matches) setMenuState(false);
  });
}

updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const navLinks = document.querySelectorAll('.nav-links a[href^="#"], .mobile-links a[href^="#"]');
const sections = document.querySelectorAll('main section[id]');

function setCurrentSection(id) {
  navLinks.forEach((link) => {
    if (link.getAttribute('href') === `#${id}`) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

if ('IntersectionObserver' in window && sections.length > 0) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setCurrentSection(entry.target.id);
      });
    },
    { rootMargin: '-42% 0px -52% 0px', threshold: 0 }
  );

  sections.forEach((section) => sectionObserver.observe(section));
}

const revealElements = document.querySelectorAll('.reveal');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (
  revealElements.length > 0 &&
  'IntersectionObserver' in window &&
  !reducedMotion.matches
) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.1 }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('is-visible'));
}
