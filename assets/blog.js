/* Hannover Sprachakademie – Artikelliste auf blog.html. Ziel: <div class="bl-liste" data-lv="a1">, Daten: blog/<lv>.js */
(function () {
  'use strict';
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  [].forEach.call(document.querySelectorAll('.bl-liste[data-lv]'), function (box) {
    var lv = box.getAttribute('data-lv'), liste = (window.HA_BLOG || {})[lv] || [];
    if (!liste.length) return;
    var leer = box.parentNode.querySelector('.s-bald'); if (leer) leer.remove();
    liste.forEach(function (a) {
      var k = el('a', 'bl-karte'); k.href = 'artikel.html?lv=' + lv + '&n=' + a.n;
      if (a.bild) { var img = el('img'); img.src = 'blog/bilder/' + a.bild.datei; img.alt = a.bild.alt || a.t; img.loading = 'lazy'; k.appendChild(img); }
      else k.appendChild(el('div', 'bl-ohne', lv.toUpperCase()));
      var inh = el('div', 'bl-inh');
      inh.appendChild(el('span', 'bl-nr', lv.toUpperCase() + ' · ' + (a.n < 10 ? '0' : '') + a.n));
      var t = el('span', 'bl-t', a.t); t.lang = 'de'; inh.appendChild(t);
      inh.appendChild(el('span', 'bl-ar', a.ar));
      k.appendChild(inh); box.appendChild(k);
    });
  });
  if (location.hash) { var z = document.getElementById(location.hash.slice(1)); if (z) setTimeout(function () { z.scrollIntoView(); }, 30); }
})();
