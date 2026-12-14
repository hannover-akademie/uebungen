/* Hannover Sprachakademie – Startseite: Bilderwechsel im Kopf, Kurskarten aus kurse-daten.js, Zähler */
(function () {
  'use strict';
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  var K = window.HA_KURSE || { liste: [], hinweise: [], whatsapp: '201118833314' };

  // Bilderwechsel
  var slides = [].slice.call(document.querySelectorAll('.s-hero .slide')), ort = document.getElementById('ort'), i = 0;
  if (slides.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(function () {
      slides[i].classList.remove('on'); i = (i + 1) % slides.length; slides[i].classList.add('on');
      if (ort) ort.textContent = slides[i].getAttribute('data-ort') || '';
    }, 6000);
  }

  // Kurse und Preise
  function waLink(text) { return 'https://wa.me/' + K.whatsapp + '?text=' + encodeURIComponent(text); }
  var ziel = document.getElementById('kurse-liste');
  if (ziel) {
    var nur = ziel.getAttribute('data-anzahl') ? +ziel.getAttribute('data-anzahl') : K.liste.length;
    K.liste.slice(0, nur).forEach(function (k) {
      var c = el('article', 's-kurs f-' + k.farbe); c.id = 'kurs-' + k.id;
      var kopf = el('div', 's-kurs-kopf'); kopf.appendChild(el('b', null, k.lv)); kopf.appendChild(el('h3', null, k.t)); c.appendChild(kopf);
      c.appendChild(el('p', null, k.text));
      var info = el('div', 's-kurs-info');
      if (k.dauer) info.appendChild(el('span', null, '⏱ ' + k.dauer));
      if (k.stunden) info.appendChild(el('span', null, '🕒 ' + k.stunden + ' ساعة'));
      info.appendChild(el('span', null, '💻 أونلاين'));
      c.appendChild(info);
      var pr = el('div', 's-preis'); pr.appendChild(el('b', null, k.preis.toLocaleString('en-US'))); pr.appendChild(el('span', null, 'جنيه مصري')); c.appendChild(pr);
      var a = el('a', 's-btn wa', 'احجز مكانك عبر واتساب'); a.href = waLink('السلام عليكم، أريد الاستفسار عن دورة: ' + k.t); a.target = '_blank'; a.rel = 'noopener';
      c.appendChild(a);
      ziel.appendChild(c);
    });
  }
  var hw = document.getElementById('kurse-hinweise');
  if (hw) K.hinweise.forEach(function (h) { hw.appendChild(el('span', null, '✓ ' + h)); });

  // WhatsApp-Knöpfe mit Vorlage
  [].forEach.call(document.querySelectorAll('[data-wa]'), function (a) { a.href = waLink(a.getAttribute('data-wa')); a.target = '_blank'; a.rel = 'noopener'; });

  // Zähler Meinungen
  var n = document.getElementById('anzahl-meinungen');
  if (n && window.HA_MEINUNGEN) n.textContent = window.HA_MEINUNGEN.length + '+';
})();

// Lernplan-Karte: Wer schon einen Plan hat, macht dort weiter
(function () {
  'use strict';
  var b = document.getElementById('plan-knopf'), p = null;
  try { p = JSON.parse(localStorage.getItem('ha_plan_v1') || 'null'); } catch (e) {}
  if (b && p && p.los) b.textContent = window.HA_SPRACHE && HA_SPRACHE.nurDe ? 'Weiter mit Ihrem Plan' : 'تابع خطتك';
})();
