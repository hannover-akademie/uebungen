/* Hannover Sprachakademie – Seite „Meinungen“: Karten im einheitlichen Design aus meinungen-daten.js */
(function () {
  'use strict';
  var D = window.HA_MEINUNGEN || [];
  var gitter = document.getElementById('gitter'), filter = document.getElementById('filter'), zahlen = document.getElementById('zahlen');
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  var QUELLE = { wa: 'واتساب', fb: 'فيسبوك' };
  var ERFOLG_IC = { pruefung: '🏆', visum: '✈️', arbeit: '💼' };
  var LANG = 300;

  function karte(m) {
    var k = el('article', 'mn-karte' + (m.tag ? ' erfolg' : '') + ' q-' + m.q);
    var kopf = el('div', 'mn-kopf');
    var st = el('span', 'mn-sterne', '★★★★★'); st.setAttribute('aria-label', '5 من 5'); kopf.appendChild(st);
    kopf.appendChild(el('span', 'mn-quelle ' + m.q, QUELLE[m.q] || ''));
    k.appendChild(kopf);
    if (m.erfolg) k.appendChild(el('span', 'mn-badge', (ERFOLG_IC[m.tag] || '⭐') + ' ' + m.erfolg)).setAttribute('data-ar-lassen', '');

    var body = el('div', 'mn-body');
    var t = el('blockquote', 'mn-text', m.text); t.setAttribute('dir', 'auto'); t.setAttribute('data-ar-lassen', ''); body.appendChild(t);   // echte Zitate bleiben im Original
    if (m.ar) { var u = el('p', 'mn-ueb', m.ar); u.setAttribute('dir', 'rtl'); body.appendChild(u); }
    if (m.de) {
      var d = el('details', 'mn-de'); d.appendChild(el('summary', null, 'رأي آخر له بالألمانية'));
      var dp = el('p', null, m.de); dp.setAttribute('dir', 'ltr'); d.appendChild(dp); body.appendChild(d);
    }
    k.appendChild(body);
    var laenge = m.text.length + (m.ar ? m.ar.length : 0);
    if (laenge > LANG) {
      body.classList.add('zu');
      var b = el('button', 'mn-mehr', 'اقرأ الرأي كاملًا'); b.type = 'button';
      b.onclick = function () { var zu = body.classList.toggle('zu'); b.textContent = zu ? 'اقرأ الرأي كاملًا' : 'إخفاء'; };
      k.appendChild(b);
    }

    var fuss = el('footer', 'mn-fuss');
    var named = !/^طالب/.test(m.name);
    fuss.appendChild(el('span', 'mn-avatar' + (named ? '' : ' anonym'), named ? m.name.charAt(0) : '🎓'));
    var wer = el('div', 'mn-wer');
    var nb = wer.appendChild(el('b', null, named ? m.name : (m.name === 'طالبة' ? 'طالبة في الأكاديمية' : 'طالب في الأكاديمية'))); nb.setAttribute('dir', 'auto'); if (named) nb.setAttribute('data-ar-lassen', '');
    var info = [m.info, m.lv ? 'المستوى ' + m.lv : ''].filter(Boolean).join(' · ');
    if (info) wer.appendChild(el('small', null, info));
    fuss.appendChild(wer);
    k.appendChild(fuss);
    return k;
  }

  var FILTER = [
    { id: 'alle', t: 'كل الآراء', f: function () { return true; } },
    { id: 'erfolg', t: '🏆 قصص نجاح', f: function (m) { return !!m.tag; } },
    { id: 'fb', t: 'فيسبوك', f: function (m) { return m.q === 'fb'; } },
    { id: 'wa', t: 'واتساب', f: function (m) { return m.q === 'wa'; } }
  ];
  // Masonry: Karten der Reihe nach in die jeweils kürzeste Spalte → die ersten Karten stehen oben nebeneinander
  var aktuell = 'alle', spalten = 0;
  function spaltenZahl() { var w = gitter.clientWidth || window.innerWidth; return w < 620 ? 1 : w < 960 ? 2 : 3; }
  function zeigen(id) {
    var F = FILTER.filter(function (x) { return x.id === id; })[0] || FILTER[0];
    aktuell = F.id; spalten = spaltenZahl();
    gitter.textContent = '';
    var cols = [], hoehe = [];
    for (var i = 0; i < spalten; i++) { cols.push(gitter.appendChild(el('div', 'mn-spalte'))); hoehe.push(0); }
    D.filter(F.f).forEach(function (m) {
      var j = hoehe.indexOf(Math.min.apply(null, hoehe));
      var k = cols[j].appendChild(karte(m));
      hoehe[j] += k.offsetHeight + 18;
    });
    Array.prototype.forEach.call(filter.children, function (b) { var an = b._id === F.id; b.classList.toggle('aktiv', an); b.setAttribute('aria-selected', an ? 'true' : 'false'); });
  }
  FILTER.forEach(function (F) {
    var b = el('button', 'mn-chip'); b.type = 'button'; b._id = F.id; b.setAttribute('role', 'tab');
    b.appendChild(el('span', null, F.t)); b.appendChild(el('em', null, String(D.filter(F.f).length)));
    b.onclick = function () { zeigen(F.id); };
    filter.appendChild(b);
  });

  [[D.length, 'رأي حقيقيّ'], [D.filter(function (m) { return m.tag; }).length, 'قصّة نجاح'], ['A1–C1', 'كل المستويات'], ['2015', 'منذ عام']].forEach(function (z) {
    var s = el('div', 'mn-zahl'); s.appendChild(el('b', null, String(z[0]))); s.appendChild(el('span', null, z[1])); zahlen.appendChild(s);
  });
  zeigen('alle');
  var t;
  window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { if (spaltenZahl() !== spalten) zeigen(aktuell); }, 150); });
})();
