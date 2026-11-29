// Сборка фото из частей и появление элементов при прокрутке
(function () {
  var img = document.getElementById('photo');
  if (img && window.p1 && window.p2 && window.p3 && window.p4) {
    img.src = 'data:image/jpeg;base64,' + window.p1 + window.p2 + window.p3 + window.p4;
    img.onload = function () { img.classList.add('loaded'); };
    if (img.complete && img.naturalWidth > 0) img.classList.add('loaded');
  }

  var nav = document.getElementById('nav');
  if (nav) {
    window.addEventListener('scroll', function () {
      nav.classList.toggle('scrolled', window.scrollY > 30);
    }, { passive: true });
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
})();
