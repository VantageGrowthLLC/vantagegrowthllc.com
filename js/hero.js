// Homepage photo: dusk falls and the headlight comes on shortly after the page opens.
(function () {
  var hero = document.querySelector('.hero-live');
  if (!hero) return;
  var still = matchMedia('(prefers-reduced-motion: reduce)');
  var dusk = function () { hero.classList.add('is-dusk'); };
  if (still.matches) dusk();
  else if (document.readyState === 'complete') setTimeout(dusk, 1300);
  else addEventListener('load', function () { setTimeout(dusk, 1300); });
  var waiting = 0;
  var paint = function () { waiting = 0; hero.style.setProperty('--sy', still.matches ? 0 : Math.min(scrollY, 900)); };
  addEventListener('scroll', function () { if (!waiting) waiting = requestAnimationFrame(paint); }, { passive: true });
})();
