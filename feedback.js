/* أثر فوري لكل ضغطة + مؤشر تحميل عام */
(function () {
  function buzz(ms) { try { if (navigator.vibrate) navigator.vibrate(ms || 12); } catch (e) {} }

  var bar = document.createElement('div');
  bar.id = 'mh-progress';
  function mount() { if (!bar.isConnected && document.body) document.body.appendChild(bar); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();

  var live = 0;
  function start() { live++; mount(); bar.classList.add('on'); bar.style.width = '35%'; setTimeout(function () { if (live) bar.style.width = '72%'; }, 400); }
  function done() { live = Math.max(0, live - 1); if (!live) { bar.style.width = '100%'; setTimeout(function () { bar.classList.remove('on'); bar.style.width = '0'; }, 220); } }

  var origFetch = window.fetch;
  if (origFetch) {
    window.fetch = function () {
      start();
      return origFetch.apply(this, arguments).then(function (r) { done(); return r; }, function (e) { done(); throw e; });
    };
  }

  function mark(el) {
    if (!el || !el.classList) return;
    el.classList.add('pressed');
    setTimeout(function () { el.classList.remove('pressed'); }, 180);
  }

  document.addEventListener('pointerdown', function (e) {
    var el = e.target.closest ? e.target.closest('button, .home-tile, .mcard, .bn, .side-item, .kh-btn, .back-home') : null;
    if (!el) return;
    buzz(12);
    mark(el);
  }, { passive: true });

  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('button, .home-tile, .mcard, .bn, .side-item, .kh-btn, .back-home') : null;
    if (!el) return;
    buzz(8);
  }, true);
})();
