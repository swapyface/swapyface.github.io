/* =============================================================
   PORTFOLIO — main.js
   Features: dark mode toggle, navbar scroll fx, mobile menu,
             scroll-reveal (IntersectionObserver), active nav
   ============================================================= */

(function () {
  'use strict';

  /* ─────────────────────────────────────────
     THEME — persist user preference
  ───────────────────────────────────────── */
  const html         = document.documentElement;
  const themeToggle  = document.getElementById('themeToggle');

  function getStoredTheme() {
    return localStorage.getItem('portfolio-theme');
  }
  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }

  // On load: use stored pref, or fall back to OS preference
  (function initTheme() {
    const stored   = getStoredTheme();
    const osDark   = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const resolved = stored || (osDark ? 'dark' : 'light');
    setTheme(resolved);
  })();

  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  });


  /* ─────────────────────────────────────────
     NAVBAR — add scrolled class + hide/show
  ───────────────────────────────────────── */
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  function handleNavScroll() {
    const y = window.scrollY;
    if (y > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = y;
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll(); // run once on load


  /* ─────────────────────────────────────────
     MOBILE MENU — hamburger toggle
  ───────────────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
    hamburger.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    // Lock body scroll when menu open
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close menu when a nav link is clicked
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.setAttribute('aria-label', 'Open navigation menu');
      document.body.style.overflow = '';
    });
  });

  // Close menu on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      hamburger.focus();
    }
  });


  /* ─────────────────────────────────────────
     SCROLL-REVEAL — IntersectionObserver
  ───────────────────────────────────────── */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Unobserve after reveal so it doesn't re-hide on scroll-back
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -48px 0px',
    }
  );

  document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
  });


  /* ─────────────────────────────────────────
     ACTIVE NAV LINK — scroll spy
  ───────────────────────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-link');

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navItems.forEach(link => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === `#${id}`
            );
          });
        }
      });
    },
    {
      rootMargin: '-40% 0px -55% 0px',
    }
  );

  sections.forEach(section => spyObserver.observe(section));


  /* ─────────────────────────────────────────
     SMOOTH SCROLL — polyfill for browsers
     that don't support scroll-behavior:smooth
  ───────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').slice(1);
      const target   = document.getElementById(targetId);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });


  /* ─────────────────────────────────────────
     YEAR — auto-update footer copyright
  ───────────────────────────────────────── */
  const yearSpans = document.querySelectorAll('.footer-bottom p');
  const year = new Date().getFullYear();
  yearSpans.forEach(el => {
    el.innerHTML = el.innerHTML.replace(/\d{4}/, year);
  });

})();
