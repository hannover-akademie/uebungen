/* Hannover Sprachakademie – Abo: Daten einer Prüfungsseite laden (geschützte Modellsätze verschlüsselt), danach die Seite starten.
   <script src="assets/abo-start.js" data-dateien="pruefung/x-modell2.js?v=…,…" data-danach="assets/pruefung.js?v=…,assets/sync.js?v=…"></script>
   window.HA_ABO_FEHLT = Anzahl der Dateien, die nicht geladen werden konnten (Abo fehlt). */
(function () {
  'use strict';
  var me = document.currentScript;
  function liste(a) { return String(me.getAttribute(a) || '').split(',').map(function (x) { return x.trim(); }).filter(function (x) { return x; }); }
  var dateien = liste('data-dateien'), danach = liste('data-danach');
  // Prüfungskauf: Kennung der Prüfung aus dem ersten Modellsatz (pruefung/dtz-b1-modell2.js → dtz-b1)
  var m = dateien.length && /^pruefung\/([a-z0-9-]+?)-modell\d+\.js/.exec(dateien[0]);
  if (m) window.HA_ABO_PRUEFUNG = m[1];
  function weiter(i) {
    if (i >= danach.length) return;
    var s = document.createElement('script'); s.src = danach[i];
    s.onload = s.onerror = function () { weiter(i + 1); };
    document.body.appendChild(s);
  }
  Promise.all(dateien.map(function (p) { return window.HA_ABO ? HA_ABO.laden(p) : Promise.resolve(false); })).then(function (r) {
    window.HA_ABO_FEHLT = r.filter(function (x) { return !x; }).length;
    weiter(0);
  });
})();