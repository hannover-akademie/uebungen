/* Hannover Sprachakademie – Laufband „آراء الطلاب“ (bewegt sich nach links und rechts)
   Braucht assets/meinungen-daten.js. Ziel: <div id="meinungen-band"></div>. Zwei Reihen in Gegenrichtung, Pause beim Darüberfahren. */
(function () {
  'use strict';
  var ziel = document.getElementById('meinungen-band'), D = window.HA_MEINUNGEN || [];
  if (!ziel || !D.length) return;
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function kurz(t) { t = t.replace(/\s*\n\s*/g, ' '); return t.length > 190 ? t.slice(0, t.lastIndexOf(' ', 185)) + ' …' : t; }

  function karte(m) {
    var a = el('a', 'mb-karte' + (m.tag ? ' erfolg' : '')); a.href = 'meinungen.html';
    var kopf = el('div', 'mb-kopf'); kopf.appendChild(el('span', 'mb-sterne', '★★★★★'));
    if (m.erfolg) kopf.appendChild(el('span', 'mb-badge', m.erfolg));
    a.appendChild(kopf);
    var p = el('p', 'mb-text', kurz(m.text)); p.setAttribute('dir', 'auto'); a.appendChild(p);
    var named = !/^طالب/.test(m.name);
    var wer = el('span', 'mb-wer', named ? m.name : (m.name === 'طالبة' ? 'طالبة في الأكاديمية' : 'طالب في الأكاديمية'));
    wer.setAttribute('dir', 'auto');
    a.appendChild(wer);
    return a;
  }
  // Auswahl: Erfolgsgeschichten zuerst, dann mittellange Meinungen
  var erfolg = D.filter(function (m) { return m.tag; }), rest = D.filter(function (m) { return !m.tag && m.text.length >= 50; });
  var alle = [], i = 0;
  while (erfolg.length || rest.length) { if (erfolg.length) alle.push(erfolg.shift()); if (rest.length) alle.push(rest.shift()); if (rest.length && i++ % 2) alle.push(rest.shift()); }
  var reihen = [alle.filter(function (_, j) { return j % 2 === 0; }), alle.filter(function (_, j) { return j % 2 === 1; })];

  reihen.forEach(function (r, n) {
    var reihe = el('div', 'mb-reihe' + (n ? ' rueck' : ''));
    var spur = el('div', 'mb-spur');
    for (var w = 0; w < 2; w++) r.forEach(function (m) { var k = karte(m); if (w) k.setAttribute('aria-hidden', 'true'), k.tabIndex = -1; spur.appendChild(k); });
    spur.style.setProperty('--dauer', (r.length * 7) + 's');
    reihe.appendChild(spur); ziel.appendChild(reihe);
  });
})();
