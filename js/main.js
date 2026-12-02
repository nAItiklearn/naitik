/* ====================================================
   MAIN.JS — navigation controls
   ==================================================== */

const hamburger = document.getElementById('nav-hamburger');
const mobileNav = document.getElementById('nav-mobile');
const mobileClose = document.getElementById('nav-mobile-close');

const closeMobileNav = () => {
  mobileNav?.classList.remove('is-open');
  document.body.style.overflow = '';
  hamburger?.setAttribute('aria-expanded', 'false');
};

hamburger?.addEventListener('click', () => {
  mobileNav?.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  hamburger.setAttribute('aria-expanded', 'true');
});

mobileClose?.addEventListener('click', closeMobileNav);

document.querySelectorAll('.nav__mobile-link').forEach((link) => {
  link.addEventListener('click', closeMobileNav);
});
