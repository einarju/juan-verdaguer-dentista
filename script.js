/* =============================================
   DR. JUAN JOSÉ VERDAGUER MARTÍN — SCRIPTS
   ============================================= */

(function () {
  'use strict';

  /* ── NAVBAR SCROLL STATE ───────────────────── */
  const navbar = document.getElementById('navbar');

  function updateNavbar() {
    if (window.scrollY > 60) {
      navbar.classList.remove('transparent');
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.add('transparent');
      navbar.classList.remove('scrolled');
    }
  }

  // Initial state
  navbar.classList.add('transparent');
  updateNavbar();

  window.addEventListener('scroll', updateNavbar, { passive: true });

  /* ── MOBILE MENU ───────────────────────────── */
  const burger      = document.getElementById('burger');
  const navPanel    = document.getElementById('navPanel');
  const navOverlay  = document.getElementById('navOverlay');
  const navPanelClose = document.getElementById('navPanelClose');
  const panelLinks  = document.querySelectorAll('.nav-panel-link, .nav-panel-cta');

  function openMenu() {
    navPanel.classList.add('active');
    navOverlay.classList.add('active');
    burger.classList.add('active');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    navPanel.classList.remove('active');
    navOverlay.classList.remove('active');
    burger.classList.remove('active');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  burger.addEventListener('click', function () {
    const isOpen = navPanel.classList.contains('active');
    if (isOpen) { closeMenu(); } else { openMenu(); }
  });

  navPanelClose.addEventListener('click', closeMenu);
  navOverlay.addEventListener('click', closeMenu);

  panelLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeMenu(); }
  });

  /* ── SMOOTH SCROLL for anchor links ────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navHeight = navbar.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* ── INTERSECTION OBSERVER — fade-up animations */
  const fadeEls = document.querySelectorAll('.servicio-card, .porque-card, .enfoque-item, .doctor-grid, .contacto-grid');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    fadeEls.forEach(function (el) {
      el.classList.add('fade-up');
      observer.observe(el);
    });
  } else {
    // Fallback: show all immediately
    fadeEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ── ACTIVE NAV LINK on scroll ──────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveLink() {
    const scrollPos = window.scrollY + navbar.offsetHeight + 80;
    let current = '';

    sections.forEach(function (sec) {
      if (sec.offsetTop <= scrollPos) {
        current = sec.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove('active-link');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active-link');
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });

})();
