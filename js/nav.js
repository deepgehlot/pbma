document.addEventListener('DOMContentLoaded', function () {
  const nav = document.getElementById('mainNav');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  // Mobile toggle: instant show/hide (no animation)
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen); // toggles X state
    hamburger.setAttribute('aria-expanded', String(isOpen));
    navLinks.setAttribute('aria-hidden', String(!isOpen));
  });

  // Scrolled detection: 1px trigger
  const onScroll = () => {
    if (window.scrollY > 0) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Close mobile nav when clicking a link
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      if (navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open'); // also reset hamburger icon
        hamburger.setAttribute('aria-expanded','false');
        navLinks.setAttribute('aria-hidden','true');
      }
    });
  });
});
