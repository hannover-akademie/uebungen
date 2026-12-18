/* Hannover Sprachakademie – Navigationsleiste oben (Startseite + Wortschatztrainer)
   Baut die Knöpfe aus config.js. Auf der Startseite: Sprung zum Abschnitt + aktiver Knopf beim Scrollen.
   Auf anderen Seiten: Links zur Startseite (index.html#…). */
(function () {
  'use strict';
  var nav = document.getElementById('hauptnav');
  if (!nav) return;
  var CFG = window.HA_CONFIG || {};
  var start = !!document.getElementById('kurse');          // Startseite?
  var hier = nav.getAttribute('data-seite') || '';
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  // Zwei Kategorien, kompakt, damit alles auf eine Zeile passt (Meinungen stehen im Hauptmenü)
  var gruppen = [
    { t: 'أدوات', punkte: [
      { id: 'einstufung', ic: '🧭', t: 'تحديد المستوى', de: 'Einstufungstest', cls: 'n-einst', seite: 'einstufung.html' },
      { id: 'wortschatz', ic: '🃏', t: 'تمارين المفردات', de: 'Wortschatztrainer', cls: 'n-wort', seite: 'wortschatz.html' },
      { id: 'grammatik', ic: '🧩', t: 'قواعد اللغة', de: 'Grammatiktrainer', cls: 'n-gram', seite: 'grammatik.html' },
      { id: 'lernstand', ic: '📊', t: 'نتائجي', de: 'Mein Lernstand', cls: 'n-lern', seite: 'lernstand.html' },
      { id: 'pruefung', ic: '🎓', t: 'الامتحانات الدولية', de: 'Prüfungstraining', cls: 'n-pruef', seite: 'pruefungen.html' }
    ] },
    { t: 'تمارين المحاضرات', punkte: (CFG.kurse || []).map(function (k) {
      return { id: 'kurs-' + k.id, lv: k.id.toUpperCase(), de: k.name, cls: 'n-' + k.id };
    }) }
  ];

  var innen = el('div', 'nav-in'), links = [];
  innen.setAttribute('dir', 'rtl');
  gruppen.forEach(function (g) {
    if (!g.punkte.length) return;
    var box = el('div', 'nav-gruppe');
    box.appendChild(el('span', 'nav-kat', g.t));
    g.punkte.forEach(function (p) {
      var a = el('a', 'nav-btn ' + p.cls + (p.lv ? ' nav-rund' : ''));
      if (p.seite) a.href = p.seite;
      else if (p.id === 'wortschatz' && hier === 'wortschatz') a.href = 'wortschatz.html';
      else if (p.id === 'grammatik' && hier === 'grammatik') a.href = 'grammatik.html';
      else a.href = (start ? '' : 'uebungen.html') + '#' + p.id;
      a.title = p.de;
      if (p.lv) { a.appendChild(el('b', 'nav-lv', p.lv)); a.setAttribute('aria-label', p.de); }
      else { a.appendChild(el('span', 'nav-ic', p.ic)); a.appendChild(el('span', 'nav-t', p.t)); }
      if (p.id === hier) a.classList.add('aktiv');
      a._id = p.id; a._seite = !!p.seite; links.push(a); box.appendChild(a);
    });
    innen.appendChild(box);
  });
  nav.appendChild(innen);

  // Nach oben
  var hoch = el('button', 'nach-oben', '↑'); hoch.type = 'button'; hoch.title = 'Nach oben · إلى الأعلى'; hoch.setAttribute('aria-label', hoch.title);
  hoch.onclick = function () { window.scrollTo({ top: 0, behavior: 'smooth' }); };
  document.body.appendChild(hoch);
  window.addEventListener('scroll', function () { hoch.classList.toggle('zeigen', window.scrollY > 500); }, { passive: true });

  if (!start) return;

  // Startseite: weich springen, aktiven Knopf markieren
  function aktiv(id) {
    links.forEach(function (a) {
      var an = a._id === id; a.classList.toggle('aktiv', an);
      if (an && innen.scrollWidth > innen.clientWidth) innen.scrollTo({ left: a.offsetLeft - innen.clientWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' });
    });
  }
  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (a._seite) return;   // eigene Seite: direkt öffnen (kein Zwischenschritt)
      var z = document.getElementById(a._id); if (!z) return;
      e.preventDefault(); z.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', '#' + a._id); aktiv(a._id);
    });
  });
  function bereit() {
    var ziele = links.map(function (a) { return document.getElementById(a._id); }).filter(Boolean);
    if (!ziele.length) return;
    function pruefen() {
      var y = nav.getBoundingClientRect().bottom + 40, cur = null;
      ziele.forEach(function (z) { if (z.getBoundingClientRect().top <= y) cur = z.id; });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = ziele[ziele.length - 1].id;
      links.forEach(function (a) { if (a.classList.contains('aktiv') !== (a._id === cur)) aktiv(cur); });
    }
    window.addEventListener('scroll', pruefen, { passive: true }); pruefen();
    if (location.hash) { var z = document.getElementById(location.hash.slice(1)); if (z) setTimeout(function () { z.scrollIntoView({ block: 'start', behavior: 'instant' }); pruefen(); }, 50); }
  }
  // Kursabschnitte werden von index.js erzeugt → danach starten
  if (document.readyState === 'complete') bereit(); else window.addEventListener('load', bereit);
})();
