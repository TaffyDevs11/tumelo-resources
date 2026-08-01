(function () {
  'use strict';

  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Loading screen ---------- */
  var loader = document.getElementById('loader');
  function hideLoader() {
    loader.classList.add('loader-hidden');
    document.body.style.overflow = '';
  }
  document.body.style.overflow = 'hidden';
  // Wait for full asset load, but never block longer than ~2.2s
  var loaderTimeout = setTimeout(function () {
    hideLoader();
  }, 2200);
  window.addEventListener('load', function () {
    clearTimeout(loaderTimeout);
    setTimeout(hideLoader, 400); // let the bar animation feel intentional
  });

  /* ---------- Sticky header state ---------- */
  var header = document.getElementById('siteHeader');
  function onScrollHeader() {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.getElementById('navToggle');
  var mainNav = document.getElementById('mainNav');
  navToggle.addEventListener('click', function () {
    var isOpen = mainNav.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
  document.querySelectorAll('[data-nav]').forEach(function (link) {
    link.addEventListener('click', function () {
      mainNav.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Scroll-triggered reveal animations ---------- */
  var revealEls = document.querySelectorAll('.reveal, .core-sample');
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ---------- Parallax ---------- */
  var parallaxEls = Array.prototype.slice.call(document.querySelectorAll('.parallax'));
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ticking = false;

  function updateParallax() {
    var viewportH = window.innerHeight;
    parallaxEls.forEach(function (el) {
      var speed = parseFloat(el.getAttribute('data-speed')) || 0.2;
      var rect = el.parentElement.getBoundingClientRect();
      // Only animate elements near the viewport for performance
      if (rect.bottom < -200 || rect.top > viewportH + 200) return;
      var offset = (rect.top - viewportH / 2) * speed;
      el.style.transform = 'translate3d(0,' + offset.toFixed(1) + 'px,0)';
    });
    ticking = false;
  }

  function onScrollParallax() {
    if (!ticking) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }

  if (!prefersReducedMotion && parallaxEls.length) {
    window.addEventListener('scroll', onScrollParallax, { passive: true });
    window.addEventListener('resize', onScrollParallax);
    updateParallax();
  }

  /* ---------- Contact form (front-end only demo submit) ---------- */
  var form = document.getElementById('contactForm');
  var formNote = document.getElementById('formNote');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      formNote.textContent = 'Thanks — your message has been noted. We\u2019ll be in touch shortly.';
      form.reset();
    });
  }
})();
