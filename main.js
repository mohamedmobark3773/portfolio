/* ==========================================================================
   Mohamed Mobark — portfolio behaviour
   Vanilla JS, no dependencies. Everything degrades gracefully without it.
   ========================================================================== */

(function () {
  'use strict';

  /* ---------------------------------------------------------------- i18n --
     English lives in the HTML, Arabic in data-ar attributes. Switching
     swaps text (and alt text) and flips lang/dir on <html>; the CSS uses
     logical properties, so the layout mirrors itself.
     ---------------------------------------------------------------------- */

  var root = document.documentElement;
  var STORE_KEY = 'mm-lang';
  var toggle = document.getElementById('lang-toggle');
  var toggleLabel = toggle ? toggle.querySelector('.lang__label') : null;

  function rememberEnglish() {
    document.querySelectorAll('[data-ar]').forEach(function (el) {
      if (typeof el.dataset.en !== 'string') el.dataset.en = el.textContent;
    });
    document.querySelectorAll('[data-ar-alt]').forEach(function (el) {
      if (typeof el.dataset.enAlt !== 'string') el.dataset.enAlt = el.getAttribute('alt') || '';
    });
  }

  function applyLanguage(lang) {
    var ar = lang === 'ar';
    root.setAttribute('lang', ar ? 'ar' : 'en');
    root.setAttribute('dir', ar ? 'rtl' : 'ltr');

    document.querySelectorAll('[data-ar]').forEach(function (el) {
      var next = ar ? el.dataset.ar : el.dataset.en;
      if (typeof next === 'string') el.textContent = next;
    });
    document.querySelectorAll('[data-ar-alt]').forEach(function (el) {
      var next = ar ? el.dataset.arAlt : el.dataset.enAlt;
      if (typeof next === 'string') el.setAttribute('alt', next);
    });

    if (toggle) {
      toggle.setAttribute('aria-pressed', ar ? 'true' : 'false');
      toggle.setAttribute('aria-label', ar ? 'Switch to English' : 'Switch to Arabic');
    }
    if (toggleLabel) toggleLabel.textContent = ar ? 'English' : 'العربية';

    try { localStorage.setItem(STORE_KEY, ar ? 'ar' : 'en'); } catch (err) { /* private mode */ }
  }

  function preferredLanguage() {
    var fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (fromUrl === 'ar' || fromUrl === 'en') return fromUrl;
    try {
      var saved = localStorage.getItem(STORE_KEY);
      if (saved === 'ar' || saved === 'en') return saved;
    } catch (err) { /* private mode */ }
    return 'en';
  }

  if (toggle) {
    rememberEnglish();
    var initial = preferredLanguage();
    if (initial === 'ar') applyLanguage('ar');
    else applyLanguage('en');

    toggle.addEventListener('click', function () {
      applyLanguage(root.getAttribute('lang') === 'ar' ? 'en' : 'ar');
    });
  }

  /* -------------------------------------------------------------- header -- */

  var header = document.getElementById('site-header');
  if (header) {
    var setHeaderState = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    setHeaderState();
    window.addEventListener('scroll', setHeaderState, { passive: true });
  }

  /* -------------------------------------------------------------- reveal -- */

  var revealables = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  if ('IntersectionObserver' in window && revealables.length) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });

    revealables.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ------------------------------------------------------------ scrollspy -- */

  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  var clearCurrent = function () {
    navLinks.forEach(function (link) { link.removeAttribute('aria-current'); });
  };

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        if (window.scrollY < 120) { clearCurrent(); return; }
        navLinks.forEach(function (link) {
          var active = link.getAttribute('href') === '#' + entry.target.id;
          if (active) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(function (section) { spy.observe(section); });
    window.addEventListener('scroll', function () {
      if (window.scrollY < 120) clearCurrent();
    }, { passive: true });
  }

  /* ---------------------------------------------------- screenshot slots -- */

  Array.prototype.slice.call(document.querySelectorAll('[data-shot]')).forEach(function (slot) {
    var img = slot.querySelector('img');
    if (!img) return;

    var markLoaded = function () { slot.classList.remove('is-missing'); };
    var markMissing = function () { slot.classList.add('is-missing'); };

    img.addEventListener('load', markLoaded);
    img.addEventListener('error', markMissing);

    if (img.complete) {
      if (img.naturalWidth > 0) markLoaded();
      else markMissing();
    }
  });

  /* ----------------------------------------------------------------- year -- */

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
