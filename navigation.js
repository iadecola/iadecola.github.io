const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
function toggleMenu(open) {
  nav.classList.toggle('is-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
menuToggle.addEventListener('click', () => toggleMenu(!nav.classList.contains('is-open')));
document.addEventListener('click', event => {
  if (!menuToggle.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    toggleMenu(false);
    menuToggle.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.bar')) toggleMenu(false);
});
