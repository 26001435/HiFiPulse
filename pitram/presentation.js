/* Slides remain readable as a scrollable document without JavaScript. */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    var slides = Array.from(document.querySelectorAll('.slide'));
    var prev = document.getElementById('prev');
    var next = document.getElementById('next');
    var position = document.getElementById('position');
    var index = Math.max(0, slides.findIndex(function (slide) {
      return '#' + slide.id === window.location.hash;
    }));
    function show(n) {
      index = Math.max(0, Math.min(slides.length - 1, n));
      slides.forEach(function (slide, i) {
        slide.classList.toggle('is-active', i === index);
        slide.setAttribute('aria-hidden', i === index ? 'false' : 'true');
      });
      position.textContent = (index + 1) + ' / ' + slides.length;
      prev.disabled = index === 0;
      next.disabled = index === slides.length - 1;
      try { window.history.replaceState(null, '', '#' + slides[index].id); } catch (e) { /* file:// viewers may restrict history. */ }
      window.scrollTo(0, 0);
    }
    document.body.classList.add('deck-ready');
    prev.addEventListener('click', function () { show(index - 1); });
    next.addEventListener('click', function () { show(index + 1); });
    document.getElementById('print-deck').addEventListener('click', function () { window.print(); });
    document.addEventListener('keydown', function (event) {
      if (event.altKey || event.ctrlKey || event.metaKey ||
          /INPUT|TEXTAREA|SELECT|BUTTON/.test(document.activeElement.tagName)) return;
      if (event.key === 'ArrowRight' || event.key === 'PageDown') { event.preventDefault(); show(index + 1); }
      if (event.key === 'ArrowLeft' || event.key === 'PageUp') { event.preventDefault(); show(index - 1); }
    });
    window.addEventListener('hashchange', function () {
      var found = slides.findIndex(function (slide) { return '#' + slide.id === window.location.hash; });
      if (found >= 0) show(found);
    });
    show(index);
  });
})();
