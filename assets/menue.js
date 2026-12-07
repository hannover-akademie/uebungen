/* Hannover Sprachakademie – Hauptmenü der ganzen Website (weiße Leiste oben, wie hannover-akademie.com)
   Einbinden als ERSTES Element im <body>:  <script src="assets/menue.js"></script>
   Das Menü wird direkt vor dem Skript eingefügt (kein Flackern). Neue Seite = neuer Eintrag in PUNKTE. */
(function () {
  'use strict';
  var PUNKTE = [
    { t: 'الرئيسية', href: 'index.html', seiten: ['', 'index.html'] },
    { t: 'من نحن', href: 'ueber-uns.html' },
    { t: 'الدورات', href: 'kurse.html' },
    { t: 'مواعيد الدورات', href: 'termine.html' },
    { t: 'العربية والقرآن', href: 'arabisch.html' },
    { t: 'المدونة', href: 'blog.html', seiten: ['blog.html', 'artikel.html'] },
    { t: 'الاختبارات', href: 'uebungen.html', seiten: ['uebungen.html', 'uebung.html', 'wortschatz.html', 'grammatik.html', 'lernstand.html', 'einstufung.html', 'zertifikat.html'] },
    { t: 'آراء الطلاب', href: 'meinungen.html' },
    { t: 'تواصل معنا', href: 'kontakt.html' }
  ];
  var hier = (location.pathname.split('/').pop() || '').toLowerCase();
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  var kopf = el('header', 'sm-kopf'); kopf.setAttribute('dir', 'rtl');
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

  innen.appendChild(nav); innen.appendChild(aktionen); innen.appendChild(burger);
  kopf.appendChild(innen);

  burger.onclick = function () { var auf = kopf.classList.toggle('offen'); burger.setAttribute('aria-expanded', auf ? 'true' : 'false'); };

  var s = document.currentScript;
  if (s && s.parentNode) s.parentNode.insertBefore(kopf, s); else document.body.insertBefore(kopf, document.body.firstChild);
  document.documentElement.classList.add('mit-menue');
  if (!document.getElementById('hauptnav')) document.documentElement.classList.add('menue-fest');
})();
