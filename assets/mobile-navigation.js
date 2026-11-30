const compactHeader = document.querySelector('.compact-header');
const menuToggle = compactHeader.querySelector('.mobile-menu-toggle');
const mainNavigation = compactHeader.querySelector('#main-navigation');

function closeMobileMenu() {
  if (mainNavigation.contains(document.activeElement) && menuToggle.getClientRects().length) {
    menuToggle.focus();
  }
  menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
});

compactHeader.addEventListener('click', (event) => {
  if (event.target.closest('a') && menuToggle.getAttribute('aria-expanded') === 'true') {
    closeMobileMenu();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    closeMobileMenu();
    menuToggle.focus();
  }
});

window.addEventListener('hashchange', closeMobileMenu);

const compactBreakpoint = compactHeader.classList.contains('top') ? 800 : 700;
matchMedia(`(max-width: ${compactBreakpoint}px)`).addEventListener('change', closeMobileMenu);
compactHeader.classList.add('mobile-menu-ready');
