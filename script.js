// Menü: "Eğitim ve Seminerler" + "Kitap ve Oyun" yerine "Atölye" açılır menüsü
(function () {
  var nav = document.querySelector('.site-nav');
  if (!nav) return;
  var edu = nav.querySelector('a[href$="danismanlik.html"]');
  var book = nav.querySelector('a[href$="kitap-ve-oyun.html"]');
  if (!edu || !book || edu.parentNode !== nav || book.parentNode !== nav) return;
  var prefix = edu.getAttribute('href').replace('danismanlik.html', '');
  var en = document.documentElement.lang === 'en';
  var labels = en
    ? ['Workshop', 'Training and Seminars', 'Play and Activities', 'Books, Films and Documentaries', 'Materials']
    : ['Atölye', 'Eğitim ve Seminerler', 'Oyun ve Etkinlikler', 'Kitap, Film ve Belgesel', 'Materyaller'];
  var pages = ['danismanlik.html', 'oyun-ve-etkinlikler.html', 'okuma-onerileri.html', 'kitap-ve-oyun.html'];
  var wrap = document.createElement('div');
  wrap.className = 'nav-dropdown';
  var top = document.createElement('a');
  top.href = prefix + 'index.html#atolye';
  top.textContent = labels[0];
  var menu = document.createElement('div');
  menu.className = 'nav-dropdown-menu';
  pages.forEach(function (p, i) {
    var a = document.createElement('a');
    a.href = prefix + p;
    a.textContent = labels[i + 1];
    menu.appendChild(a);
  });
  wrap.appendChild(top);
  wrap.appendChild(menu);
  nav.insertBefore(wrap, edu);
  nav.removeChild(edu);
  nav.removeChild(book);
})();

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
  var path = location.pathname;
  var hash = location.hash || '';
  var onEn = /^\/en(\/|$)/.test(path);
  if (onEn) {
    // İngilizce sayfadan Türkçe karşılığına: yoldaki /en kısmını çıkar
    var trPath = path.replace(/^\/en(\/|$)/, '/');
    if (trPath === '/' || trPath === '') trPath = '/index.html';
    links[0].href = trPath + hash;
  } else {
    // Türkçe sayfadan İngilizce karşılığına (varsa), yoksa İngilizce ana sayfaya
    var enPath = '/en' + (path === '/' ? '/index.html' : path);
    links[1].href = '/en/index.html';
    if (window.fetch) {
      fetch(enPath, { method: 'HEAD' }).then(function (r) {
        if (r.ok) links[1].href = enPath + hash;
      }).catch(function () {});
    }
  }
});
