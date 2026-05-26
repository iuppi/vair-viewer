/* Vair — scroll-reveal progressive enhancement
 * Pure JS, no dependencies. Adds 'in-view' to elements with class 'reveal'
 * when they enter the viewport. CSS handles the fade+lift transition.
 * Respects prefers-reduced-motion. Falls back to immediate-show without JS. */
(function () {
  document.documentElement.classList.add('js-on');
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in-view'); });
    return;
  }
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in-view'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
})();
