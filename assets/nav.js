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

  var punkte = [
    { id: 'einstufung', ic: '🧭', t: 'Einstufungstest', ar: 'تحديد المستوى', cls: 'n-einst' },
    { id: 'wortschatz', ic: '🃏', t: 'Wortschatz', ar: 'المفردات', cls: 'n-wort', href: 'wortschatz.html' },
    { id: 'meinungen', ic: '⭐', t: 'Meinungen', ar: 'آراء الطلاب', cls: 'n-mein', seite: 'meinungen.html' }
  ];
  (CFG.kurse || []).forEach(function (k) {
    punkte.push({ id: 'kurs-' + k.id, lv: k.id.toUpperCase(), t: k.name.replace(/\s*[ABC][12]$/, ''), cls: 'n-' + k.id });
  });

  var innen = el('div', 'nav-in'), links = [];
  punkte.forEach(function (p) {
    var a = el('a', 'nav-btn ' + p.cls);
    if (p.seite) a.href = p.seite;
    else if (p.id === 'wortschatz' && hier === 'wortschatz') a.href = 'wortschatz.html';
    else a.href = (start ? '' : 'index.html') + '#' + p.id;
    if (p.lv) { a.appendChild(el('b', 'nav-lv', p.lv)); a.appendChild(el('span', 'nav-t', p.t)); a.title = p.t + ' ' + p.lv; }
    else { a.appendChild(el('span', 'nav-ic', p.ic)); var s = el('span', 'nav-t'); s.appendChild(el('span', null, p.t)); s.appendChild(el('small', 'ar', p.ar)); a.appendChild(s); }
    if (p.id === hier) a.classList.add('aktiv');
    a._id = p.id; links.push(a); innen.appendChild(a);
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
