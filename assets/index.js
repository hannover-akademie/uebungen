/* Startseite: Bildwechsel und Kursliste (aus index.html ausgelagert wegen Content-Security-Policy) */
    // Bildwechsel im Kopfbereich (alle 6 Sekunden)
    (function () {
      var s = document.querySelectorAll('.slides .slide'), ort = document.getElementById('ort'), i = 0;
      if (!s.length || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
      setInterval(function () {
        s[i].classList.remove('on'); i = (i + 1) % s.length; s[i].classList.add('on');
        ort.textContent = s[i].getAttribute('data-ort');
      }, 6000);
    })();
    (function () {
      var box = document.getElementById('kurse');
      HA_CONFIG.kurse.forEach(function (k) {
        var sec = document.createElement('section'); sec.className = 'card'; sec.id = 'kurs-' + k.id;
        var h = document.createElement('h2'); h.textContent = k.name; sec.appendChild(h);
        var grid = document.createElement('div'); grid.className = 'kap-grid';
        k.kapitel.forEach(function (c) {
          var a = document.createElement(c.fertig ? 'a' : 'div');
          a.className = 'kap' + (c.fertig ? '' : ' soon');
          if (c.fertig) a.href = 'uebung.html?kurs=' + k.id + '&k=' + c.nr;
          a.innerHTML = '<span class="nr">' + c.nr + '</span><span class="t"></span><span class="s">' + (c.fertig ? 'Jetzt üben →' : 'bald') + '</span>';
          a.querySelector('.t').textContent = 'Kapitel ' + c.nr + ': ' + c.titel;
          grid.appendChild(a);
        });
        sec.appendChild(grid);
        if (k.final) {
          var f = document.createElement(k.final.fertig ? 'a' : 'div');
          f.className = 'final-card' + (k.final.fertig ? '' : ' soon');
          if (k.final.fertig) f.href = 'uebung.html?kurs=' + k.id + '&k=final';
          f.innerHTML = '<span class="trophy">🏆</span><span><strong></strong><small></small><em class="ar">امتحان نهائي للمستوى كاملًا: مفردات وقواعد وقراءة وكتابة</em></span><span class="go">' + (k.final.fertig ? 'Starten →' : 'bald') + '</span>';
          f.querySelector('strong').textContent = k.final.titel;
          f.querySelector('small').textContent = k.final.text || '';
          if (k.final.textAr) f.querySelector('em').textContent = k.final.textAr;
          sec.appendChild(f);
        }
        box.appendChild(sec);
      });
    })();

/* Wortschatztrainer-Kreise (Startseite): Kapitelzahl aus config.js; Niveaus ohne Kapitel = „bald“ (nicht klickbar) */
(function () {
  var W = (window.HA_CONFIG || {}).wortschatz || {};
  [].forEach.call(document.querySelectorAll('.wt-kreis:not(.gr-kreis)'), function (a) {
    var n = (W[a.getAttribute('data-kurs')] || []).length, i = a.querySelector('i');
    if (n) { i.textContent = n + ' Kapitel'; }
    else { a.classList.add('bald'); a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); i.textContent = 'bald · قريبًا'; }
  });
})();
/* Grammatiktrainer-Kreise: fertige Module aus config.js (grammatik), sonst „bald“ */
(function () {
  var G = (window.HA_CONFIG || {}).grammatik || [];
  [].forEach.call(document.querySelectorAll('.gr-kreis'), function (a) {
    var i = a.querySelector('i');
    if (G.indexOf(a.getAttribute('data-modul')) >= 0) { i.textContent = 'A1–B1'; }
    else { a.classList.add('bald'); a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); i.textContent = 'bald · قريبًا'; }
  });
})();
