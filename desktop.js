/* شريط الحاسوب الجانبي وحلقة الختمة */
(function () {
  function digits(x) { return String(x).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  function build() {
    var side = document.getElementById('side-nav');
    if (!side || side.dataset.done) return;
    side.dataset.done = '1';
    var icons = (typeof ICONS !== 'undefined') ? ICONS : {};
    var sections = (typeof SECTIONS !== 'undefined') ? SECTIONS : [];
    var names = {
      'mushaf-card': 'المصحف الشريف', 'parallel': 'التفاسير', 'waqafat-card': 'الهدايات واللطائف',
      'surah-card': 'بطاقة السورة', 'books-card': 'الكتب والمصادر', 'khatma-card': 'الختمة والورد',
      'nazair': 'النظائر القرآنية', 'prayer-card': 'مواقيت الصلاة', 'search-card': 'البحث'
    };
    var home = document.createElement('button');
    home.type = 'button';
    home.className = 'side-item on';
    home.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z"/></svg><span>الرئيسية</span>';
    home.addEventListener('click', function () {
      if (typeof showView === 'function') showView('home');
      setActive(home);
    });
    side.appendChild(home);
    sections.forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'side-item';
      b.innerHTML = (icons[s.id] || '') + '<span>' + (names[s.id] || s.label) + '</span>';
      b.addEventListener('click', function () {
        if (s.id === 'nazair' && typeof openNazair === 'function') { openNazair(window.state ? state.surah : 1, 1); setActive(b); return; }
        if (typeof showView === 'function') showView(s.id, names[s.id] || s.label);
        setActive(b);
      });
      side.appendChild(b);
    });
    function setActive(el) {
      [].forEach.call(side.querySelectorAll('.side-item'), function (x) { x.classList.toggle('on', x === el); });
    }
    var d = document.getElementById('side-date');
    if (d) {
      try {
        var now = new Date();
        d.textContent = now.toLocaleDateString('ar-EG', { weekday: 'long' }) + ' • ' +
          new Intl.DateTimeFormat('ar-SA-u-ca-islamic', { day: 'numeric', month: 'long', year: 'numeric' }).format(now);
      } catch (e) {}
    }
    var box = document.getElementById('home-khatma');
    if (box && !box.dataset.done) {
      box.dataset.done = '1';
      var page = null;
      try { var kh = JSON.parse(localStorage.getItem('manhal.khatma.v1') || 'null'); page = kh && kh.page ? kh.page : null; } catch (e) {}
      var pct = page ? Math.min(100, Math.round((page / 604) * 100)) : 0;
      box.innerHTML = '<div class="kh-card"><div class="kh-ring" style="--p:' + pct + '%"><i>' + digits(pct) + '٪</i></div>' +
        '<div class="kh-tx"><b>الختمة والورد اليومي</b><span>' +
        (page ? 'وصلت إلى صفحة ' + digits(page) + ' من ٦٠٤' : 'لم يُضبط الورد بعد — ابدأ خطة ختمتك') +
        '</span></div><button type="button" class="kh-btn">' + (page ? 'متابعة الورد' : 'اضبط الورد') + '</button></div>';
      var btn = box.querySelector('.kh-btn');
      if (btn) btn.addEventListener('click', function () { if (typeof showView === 'function') showView('khatma-card', 'الختمة'); });
    }
  }
  window.addEventListener('load', function () { setTimeout(build, 600); });
  setTimeout(build, 1500);
})();
