// 追従ヘッダー：スクロールで縮小＆背景表示
(function () {
  var header = document.getElementById('lpHeader');
  var floatCta = document.getElementById('floatCta');
  function onScroll() {
    var y = window.pageYOffset;
    if (header) header.classList.toggle('scrolled', y > 60);
    if (floatCta) floatCta.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// スマホメニュー開閉
(function () {
  var toggle = document.getElementById('navToggle');
  var navSp = document.getElementById('navSp');
  if (!toggle || !navSp) return;
  function close() { toggle.classList.remove('open'); navSp.classList.remove('open'); }
  toggle.addEventListener('click', function () {
    toggle.classList.toggle('open');
    navSp.classList.toggle('open');
  });
  navSp.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', close); });
})();

// スクロールで浮かび上がる（fade-up）
(function () {
  var els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  if (!('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('show'); });
    return;
  }
  var io = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  els.forEach(function (el) { io.observe(el); });
})();
