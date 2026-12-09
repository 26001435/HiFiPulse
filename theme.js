/* Shared, persistent light/dark preference. System setting is the default. */
(function () {
  'use strict';
  function preference() {
    try {
      var saved = localStorage.getItem('hifipulse:theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (e) { /* Storage can be disabled. */ }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function apply(value) {
    document.documentElement.dataset.theme = value;
    // The supplied dark artwork has its own black background and wordmark.
    // Keep the light artwork on light pages; only the header logo switches.
    document.querySelectorAll('.brand-logo').forEach(function (image) {
      var source = value === 'dark' ? 'assets/hifipulse-mark-dark.png' : 'assets/hifipulse-mark.png';
      if (image.getAttribute('src') !== source) image.setAttribute('src', source);
    });
    document.querySelectorAll('.theme-toggle').forEach(function (button) {
      var dark = value === 'dark';
      button.textContent = dark ? 'Light mode' : 'Dark mode';
      button.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      button.setAttribute('aria-pressed', String(dark));
    });
  }
  apply(preference());
  document.addEventListener('DOMContentLoaded', function () {
    apply(preference());
    document.querySelectorAll('.theme-toggle').forEach(function (button) {
      button.addEventListener('click', function () {
        var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem('hifipulse:theme', next); } catch (e) {}
        apply(next);
      });
    });
    // Keep in-page anchors clear of the actual (responsive) sticky header.
    var header = document.querySelector('.site-header');
    if (header) {
      var updateHeaderHeight = function () {
        document.documentElement.style.setProperty('--site-header-height', Math.ceil(header.getBoundingClientRect().height) + 'px');
      };
      updateHeaderHeight();
      if (window.ResizeObserver) new ResizeObserver(updateHeaderHeight).observe(header);
      else window.addEventListener('resize', updateHeaderHeight);
    }
    var backToTop = document.createElement('button');
    backToTop.type = 'button';
    backToTop.className = 'back-to-top';
    backToTop.textContent = '↑ Back to top';
    backToTop.setAttribute('aria-label', 'Back to top');
    backToTop.hidden = true;
    document.body.appendChild(backToTop);
    var updateBackToTop = function () { backToTop.hidden = window.scrollY < 300; };
    window.addEventListener('scroll', updateBackToTop, { passive: true });
    updateBackToTop();
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    });
    var dropdowns = Array.prototype.slice.call(document.querySelectorAll('.nav-dropdown'));
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function closeDropdown(dropdown) {
      if (!dropdown.open || dropdown.classList.contains('is-closing')) return;
      if (reduceMotion) { dropdown.open = false; return; }
      dropdown.classList.add('is-closing');
      window.setTimeout(function () {
        dropdown.open = false;
        dropdown.classList.remove('is-closing');
      }, 170);
    }
    dropdowns.forEach(function (dropdown) {
      dropdown.querySelector('summary').addEventListener('click', function (event) {
        if (dropdown.open) { event.preventDefault(); closeDropdown(dropdown); }
      });
      dropdown.addEventListener('toggle', function () {
        if (dropdown.open && !dropdown.classList.contains('is-closing')) dropdowns.forEach(function (other) {
          if (other !== dropdown) closeDropdown(other);
        });
      });
    });
    document.addEventListener('click', function (event) {
      if (!event.target.closest('.nav-dropdown')) dropdowns.forEach(closeDropdown);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') return;
      dropdowns.forEach(function (dropdown) {
        if (dropdown.open && !dropdown.classList.contains('is-closing')) {
          closeDropdown(dropdown);
          dropdown.querySelector('summary').focus();
        }
      });
    });
    if (window.matchMedia) {
      var media = window.matchMedia('(prefers-color-scheme: dark)');
      var onSystemChange = function () {
        try { if (localStorage.getItem('hifipulse:theme')) return; } catch (e) {}
        apply(preference());
      };
      if (media.addEventListener) media.addEventListener('change', onSystemChange);
      else if (media.addListener) media.addListener(onSystemChange);
    }
  });
})();
