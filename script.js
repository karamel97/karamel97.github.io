document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.site-nav');
  var overlay = document.querySelector('.nav-overlay');
  if (!toggle || !nav) return;

  function closeMenu() {
    nav.classList.remove('open');
    toggle.classList.remove('active');
    document.body.classList.remove('menu-open-lock');
    if (overlay) overlay.classList.remove('show');
  }
  function openMenu() {
    nav.classList.add('open');
    toggle.classList.add('active');
    document.body.classList.add('menu-open-lock');
    if (overlay) overlay.classList.add('show');
  }

  toggle.addEventListener('click', function () {
    nav.classList.contains('open') ? closeMenu() : openMenu();
  });
  if (overlay) overlay.addEventListener('click', closeMenu);
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });
});

// Scroll'da nazikçe beliren öğeler
document.addEventListener('DOMContentLoaded', function () {
  var items = document.querySelectorAll('.reveal');
  if (!items.length) return;
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach(function (el) { observer.observe(el); });
});

// Yukarı çık butonu
document.addEventListener('DOMContentLoaded', function () {
  var btn = document.querySelector('.to-top');
  if (!btn) return;

  function toggleVisibility() {
    if (window.scrollY > 500) {
      btn.classList.add('show');
    } else {
      btn.classList.remove('show');
    }
  }

  window.addEventListener('scroll', toggleVisibility, { passive: true });
  toggleVisibility();

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

// Dil düğmesi (TR / EN): karşı dilin aynı sayfasına götürür
document.addEventListener('DOMContentLoaded', function () {
  var sw = document.querySelector('.lang-switch');
  if (!sw) return;
  var links = sw.querySelectorAll('a');
  if (links.length < 2) return;
  var isEn = document.documentElement.lang === 'en';
  var path = location.pathname;
  var inArticles = path.indexOf('/articles/') !== -1;
  var file = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
  var hash = location.hash || '';
  if (isEn) {
    links[0].href = (inArticles ? '../../articles/' + file : '../' + file) + hash;
  } else {
    var target = (inArticles ? '../en/articles/' + file : 'en/' + file);
    var home = inArticles ? '../en/index.html' : 'en/index.html';
    links[1].href = home;
    if (window.fetch) {
      fetch(target, { method: 'HEAD' }).then(function (r) {
        if (r.ok) links[1].href = target + hash;
      }).catch(function () {});
    }
  }
});
