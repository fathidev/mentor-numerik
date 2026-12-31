/* Anime les boutons « Bilan gratuit » : à leur apparition à l'écran, puis toutes les 12 secondes */
(function () {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var boutons = document.querySelectorAll('a[data-bilan], a[href$="#bilan"]');
  var visibles = new Set();
  function animer(b) { b.classList.add('bilan-anime'); }
  var obs = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { visibles.add(e.target); animer(e.target); } else visibles.delete(e.target);
    });
  }, { threshold: .6 });
  boutons.forEach(function (b) {
    obs.observe(b);
    b.addEventListener('animationend', function () { b.classList.remove('bilan-anime'); });
  });
  setInterval(function () { if (!document.hidden) visibles.forEach(animer); }, 12000);
})();
