// Фото из частей + вся интерактивность страницы
(function () {
  var img = document.getElementById('photo');
  if (img && window.p1 && window.p2 && window.p3 && window.p4) {
    img.src = 'data:image/jpeg;base64,' + window.p1 + window.p2 + window.p3 + window.p4;
    img.onload = function () { img.classList.add('loaded'); };
    if (img.complete && img.naturalWidth > 0) img.classList.add('loaded');
  }

  var nav = document.getElementById('nav');
  var progress = document.getElementById('progress');
  var totop = document.getElementById('totop');
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var st = window.scrollY;
      var h = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.width = (h > 0 ? (st / h * 100) : 0) + '%';
      if (nav) nav.classList.toggle('scrolled', st > 30);
      if (totop) totop.classList.toggle('show', st > 600);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (totop) totop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

  // анимированные счётчики в полосе цифр
  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-target'), 10) || 0;
    var start = null, dur = 1400;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counterIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { animateCounter(e.target); counterIO.unobserve(e.target); }
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('[data-target]').forEach(function (el) { counterIO.observe(el); });

  // подсветка активного раздела в меню
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
  var sectionIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        links.forEach(function (l) {
          l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  ['about', 'work', 'awards', 'exp', 'contacts'].forEach(function (id) {
    var s = document.getElementById(id);
    if (s) sectionIO.observe(s);
  });

  // наклон карточек за курсором
  document.querySelectorAll('.card[data-tilt]').forEach(function (card) {
    card.addEventListener('mousemove', function (ev) {
      var r = card.getBoundingClientRect();
      var x = (ev.clientX - r.left) / r.width - 0.5;
      var y = (ev.clientY - r.top) / r.height - 0.5;
      card.style.transform = 'perspective(900px) rotateX(' + (-y * 6) + 'deg) rotateY(' + (x * 8) + 'deg) translateY(-6px)';
    });
    card.addEventListener('mouseleave', function () { card.style.transform = ''; });
  });

  // свечение фона за курсором в первом экране
  var header = document.querySelector('header');
  if (header && window.matchMedia('(pointer:fine)').matches) {
    header.addEventListener('mousemove', function (ev) {
      var x = (ev.clientX / window.innerWidth - 0.5) * 40;
      var y = (ev.clientY / window.innerHeight - 0.5) * 30;
      header.querySelectorAll('.glow').forEach(function (g, i) {
        g.style.transform = 'translate(' + (x * (i ? -1 : 1)) + 'px,' + y + 'px)';
      });
    });
  }

  // аккордеон в блоке о лагере
  document.querySelectorAll('.acc-head').forEach(function (head) {
    head.addEventListener('click', function () {
      var item = head.parentElement;
      var wasOpen = item.classList.contains('open');
      document.querySelectorAll('.acc.open').forEach(function (o) { o.classList.remove('open'); });
      if (!wasOpen) item.classList.add('open');
    });
  });
})();
