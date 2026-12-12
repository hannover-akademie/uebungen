/* Hannover Sprachakademie – Hauptmenü der ganzen Website (weiße Leiste oben, wie hannover-akademie.com)
   Einbinden als ERSTES Element im <body>:  <script src="assets/menue.js"></script>
   Das Menü wird direkt vor dem Skript eingefügt (kein Flackern). Neue Seite = neuer Eintrag in PUNKTE. */
(function () {
  'use strict';
  var PUNKTE = [
    { t: 'الرئيسية', href: 'index.html', seiten: ['', 'index.html'] },
    { t: 'ابدأ من الصفر', href: 'erste-schritte.html' },
    { t: 'أسرار النطق', href: 'aussprache.html' },
    { t: 'من نحن', href: 'ueber-uns.html' },
    { t: 'الدورات', href: 'kurse.html' },
    { t: 'مواعيد الدورات', href: 'termine.html' },
    { t: 'العربية والقرآن', href: 'arabisch.html' },
    { t: 'المدونة', href: 'blog.html', seiten: ['blog.html', 'artikel.html'] },
    { t: 'الاختبارات', href: 'uebungen.html', seiten: ['uebungen.html', 'uebung.html', 'wortschatz.html', 'grammatik.html', 'lernstand.html', 'pruefung.html', 'pruefungen.html', 'einstufung.html', 'zertifikat.html'] },
    { t: 'آراء الطلاب', href: 'meinungen.html' },
    { t: 'تواصل معنا', href: 'kontakt.html' }
  ];
  var hier = (location.pathname.split('/').pop() || '').toLowerCase();
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  var kopf = el('header', 'sm-kopf'); kopf.setAttribute('dir', (document.documentElement.classList.contains('nur-de') && document.documentElement.hasAttribute('data-de-ltr') ? 'ltr' : 'rtl'));
  var innen = el('div', 'sm-in');

  var logo = el('a', 'sm-logo'); logo.href = 'index.html'; logo.title = 'Hannover Sprachakademie';
  var img = el('img'); img.src = 'assets/logo.png'; img.alt = 'Hannover Sprachakademie'; logo.appendChild(img);
  var lt = el('span', 'sm-logo-t'); lt.appendChild(el('b', null, 'أكاديمية هانوفر')); lt.appendChild(el('small', null, 'Hannover Sprachakademie')); logo.appendChild(lt);
  innen.appendChild(logo);

  var burger = el('button', 'sm-burger'); burger.type = 'button'; burger.setAttribute('aria-label', 'القائمة'); burger.setAttribute('aria-expanded', 'false');
  burger.appendChild(el('span')); burger.appendChild(el('span')); burger.appendChild(el('span'));

  var nav = el('nav', 'sm-nav'); nav.setAttribute('aria-label', 'القائمة الرئيسية');
  var ul = el('ul', 'sm-liste');
  PUNKTE.forEach(function (p) {
    var li = el('li'), a = el('a', 'sm-link', p.t); a.href = p.href;
    if ((p.seiten || [p.href]).indexOf(hier) >= 0) { a.classList.add('aktiv'); a.setAttribute('aria-current', 'page'); }
    li.appendChild(a); ul.appendChild(li);
  });
  nav.appendChild(ul);

  var aktionen = el('div', 'sm-aktionen');
  var k = null; try { k = JSON.parse(localStorage.getItem('ha_konto') || 'null'); } catch (e) { k = null; }
  var angemeldet = !!(k && k.uid && k.verified);
  var konto = el('a', 'sm-konto'); konto.href = angemeldet ? 'konto.html' : 'konto.html?weiter=uebungen.html';
  konto.title = angemeldet ? 'حسابي' : 'تسجيل الدخول';
  konto.appendChild(el('span', 'sm-konto-ic', '👤'));
  konto.appendChild(el('span', 'sm-konto-t', angemeldet ? ((k.name || k.email || '').split(/\s+/)[0] || 'حسابي') : 'دخول'));
  aktionen.appendChild(konto);
  var test = el('a', 'sm-test'); test.href = 'einstufung.html';
  test.appendChild(el('span', 'sm-test-ic', '🧭')); test.appendChild(el('span', null, 'اختبار تحديد المستوى'));
  aktionen.appendChild(test);

  // ---------- App (PWA): Service Worker + Knopf „التطبيق“ ----------
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
  var alsApp = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  var ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var appKnopf = el('button', 'sm-app'); appKnopf.type = 'button'; appKnopf.hidden = true;
  appKnopf.title = 'App installieren · تثبيت التطبيق';
  appKnopf.appendChild(el('span', 'sm-app-ic', '📲')); appKnopf.appendChild(el('span', null, 'التطبيق'));
  var aufforderung = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); aufforderung = e; if (!alsApp) appKnopf.hidden = false; });
  window.addEventListener('appinstalled', function () { aufforderung = null; appKnopf.hidden = true; });
  if (ios && !alsApp) appKnopf.hidden = false;
  appKnopf.onclick = function () {
    if (aufforderung) { aufforderung.prompt(); aufforderung.userChoice.then(function () { aufforderung = null; }, function () {}); return; }
    appHilfe();
  };
  function appHilfe() {
    var huelle = el('div', 'app-hilfe'), box = el('div', 'app-hilfe-box'); box.setAttribute('dir', (document.documentElement.classList.contains('nur-de') && document.documentElement.hasAttribute('data-de-ltr') ? 'ltr' : 'rtl'));
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    var bild = el('img'); bild.src = 'assets/app/icon-192.png'; bild.alt = '';
    box.appendChild(bild); box.appendChild(el('h2', null, 'ثبّت تطبيق أكاديمية هانوفر'));
    var ol = el('ol');
    (ios ? ['افتح الموقع في متصفح Safari.', 'اضغط زر المشاركة ⬆️ في أسفل الشاشة.', 'اختر «إضافة إلى الشاشة الرئيسية».', 'اضغط «إضافة». ستظهر أيقونة الأكاديمية على شاشتك.']
         : ['افتح قائمة المتصفح ⋮ في أعلى الشاشة.', 'اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».', 'اضغط «تثبيت». ستظهر أيقونة الأكاديمية على شاشتك.'])
      .forEach(function (t) { ol.appendChild(el('li', null, t)); });
    box.appendChild(ol);
    box.appendChild(el('p', 'app-de', ios ? 'Safari: Teilen ⬆️ → „Zum Home-Bildschirm“ → „Hinzufügen“.' : 'Browsermenü ⋮ → „App installieren“ oder „Zum Startbildschirm hinzufügen“.'));
    var zu = el('button', null, 'حسنًا'); zu.type = 'button';
    function schliessen() { if (huelle.parentNode) huelle.parentNode.removeChild(huelle); }
    zu.onclick = schliessen; huelle.onclick = function (e) { if (e.target === huelle) schliessen(); };
    box.appendChild(zu); huelle.appendChild(box); document.body.appendChild(huelle); zu.focus();
  }
  aktionen.insertBefore(appKnopf, aktionen.firstChild);

  innen.appendChild(nav); innen.appendChild(aktionen); innen.appendChild(burger);
  kopf.appendChild(innen);

  burger.onclick = function () { var auf = kopf.classList.toggle('offen'); burger.setAttribute('aria-expanded', auf ? 'true' : 'false'); };

  var s = document.currentScript;
  if (s && s.parentNode) s.parentNode.insertBefore(kopf, s); else document.body.insertBefore(kopf, document.body.firstChild);
  document.documentElement.classList.add('mit-menue');
  if (!document.getElementById('hauptnav')) document.documentElement.classList.add('menue-fest');

  // Hanna (KI-Assistentin) als Chat-Blase – nicht während Prüfungen, Übungen und Einstufung
  var seite = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if (!/^(einstufung|uebung|pruefung|pruefung-b1-dtz|pruefung-b1-telc|konto|hanna|datenschutz|offline)\.html$/.test(seite)) {
    var hv = '?v=20261211q', hl = document.createElement('link'); hl.rel = 'stylesheet'; hl.href = 'assets/hanna-widget.css' + hv; document.head.appendChild(hl);
    var hs = document.createElement('script'); hs.src = 'assets/hanna-widget.js' + hv; hs.defer = true; document.body.appendChild(hs);
  }
})();
