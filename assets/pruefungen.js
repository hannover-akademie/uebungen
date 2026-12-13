/* Hannover Sprachakademie – Übersicht aller Prüfungen (pruefungen.html): Stufe → Prüfung → Training
   Neue Prüfung fertig? Im Eintrag "seite" setzen (z. B. 'pruefung-b1-telc.html'), dann ist die Karte aktiv. */
(function () {
  'use strict';
  var app = document.getElementById('app');
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function de(tag, cls, text) { var e = el(tag, cls, text); e.lang = 'de'; e.dir = 'ltr'; return e; }
  function ar(tag, cls, text) { var e = el(tag, 'ar ' + (cls || ''), text); e.dir = 'rtl'; return e; }

  // Anbieter: kurze Erklärung (einmal oben)
  var ANBIETER = [
    ['Goethe', 'معهد جوته', 'امتحانات معهد جوته، معترف بها دوليًّا وتُعقد في مصر وألمانيا. من B1 فما فوق يمكن أداء كل وحدة (Modul) وحدها.'],
    ['telc', 'telc', 'امتحانات telc منتشرة جدًّا في ألمانيا في المدارس الخاصة ومراكز تعليم الكبار، ويقبلها كثير من الجهات للعمل والإقامة.'],
    ['ÖSD', 'ÖSD', 'الشهادة النمساوية للغة الألمانية، معترف بها في النمسا وألمانيا وسويسرا. امتحان B1 مشترك مع معهد جوته.'],
    ['DTZ', 'DTZ', 'اختبار الألمانية للمهاجرين في نهاية دورة الاندماج في ألمانيا. امتحان واحد نتيجته A2 أو B1 حسب أدائك.']
  ];

  // Stufen und Prüfungen. seite = fertige Trainingsseite (sonst „bald“)
  var STUFEN = [
    { id: 'a1', lv: 'A1', ar: 'المستوى المبتدئ', pruef: [
      { anb: 'Goethe', name: 'Goethe-Zertifikat A1: Start Deutsch 1' },
      { anb: 'telc', name: 'telc Deutsch A1 (Start Deutsch 1)' },
      { anb: 'ÖSD', name: 'ÖSD Zertifikat A1' }
    ] },
    { id: 'a2', lv: 'A2', ar: 'المستوى الأساسي', pruef: [
      { anb: 'Goethe', name: 'Goethe-Zertifikat A2' },
      { anb: 'telc', name: 'telc Deutsch A2' },
      { anb: 'ÖSD', name: 'ÖSD Zertifikat A2' },
      { anb: 'DTZ', name: 'Deutsch-Test für Zuwanderer (A2–B1)', hinweis: 'امتحان واحد لمستويَي A2 و B1', seite: 'pruefung-b1-dtz.html', stand: 'dtz-b1-voll-', voll: 12 }
    ] },
    { id: 'b1', lv: 'B1', ar: 'المستوى المتوسط', pruef: [
      { anb: 'Goethe', anb2: 'ÖSD', name: 'Goethe-/ÖSD-Zertifikat B1', hinweis: 'امتحان واحد مشترك بين معهد جوته و ÖSD', seite: 'pruefung.html', stand: 'b1-voll-', voll: 16 },
      { anb: 'telc', name: 'telc Deutsch B1 (Zertifikat Deutsch)', seite: 'pruefung-b1-telc.html', stand: 'telc-b1-voll-', voll: 12 },
      { anb: 'DTZ', name: 'Deutsch-Test für Zuwanderer (A2–B1)', hinweis: 'امتحان واحد لمستويَي A2 و B1', seite: 'pruefung-b1-dtz.html', stand: 'dtz-b1-voll-', voll: 12 }
    ] },
    { id: 'b2', lv: 'B2', ar: 'فوق المتوسط', pruef: [
      { anb: 'Goethe', name: 'Goethe-Zertifikat B2', seite: 'pruefung-b2-goethe.html', stand: 'goethe-b2-voll-', voll: 16 },
      { anb: 'telc', name: 'telc Deutsch B2' },
      { anb: 'ÖSD', name: 'ÖSD Zertifikat B2', seite: 'pruefung-b2-oesd.html', stand: 'oesd-b2-voll-', voll: 8 }
    ] },
    { id: 'c1', lv: 'C1', ar: 'المستوى المتقدم', pruef: [
      { anb: 'Goethe', name: 'Goethe-Zertifikat C1' },
      { anb: 'telc', name: 'telc Deutsch C1' },
      { anb: 'telc', name: 'telc Deutsch C1 Hochschule', hinweis: 'للدراسة في الجامعات الألمانية' },
      { anb: 'ÖSD', name: 'ÖSD Zertifikat C1' }
    ] }
  ];

  var stand = {}; try { stand = JSON.parse(localStorage.getItem('ha_pr_v1') || '{}') || {}; } catch (e) {}
  function fertigeVoll(prefix) { return Object.keys(stand).filter(function (k) { return k.indexOf(prefix) === 0; }).length; }
  function marke(anb) { var s = de('span', 'pe-anb pe-anb-' + anb.replace('Ö', 'O').toLowerCase(), anb); return s; }

  app.innerHTML = '';
  var hero = el('section', 'pr-hero');
  hero.appendChild(ar('p', 'pr-hero-klein', 'التدريب على الامتحانات'));
  hero.appendChild(de('h1', null, 'Prüfungstraining'));
  hero.appendChild(ar('p', 'pr-hero-text', 'اختر مستواك أولًا، ثم الامتحان الذي ستدخله. لكل امتحان شكله الخاص، لذلك تتدرّب هنا على الشكل نفسه الذي ستراه يوم الامتحان.'));
  app.appendChild(hero);

  // Stufen-Sprungleiste
  var leiste = el('div', 'pe-stufen');
  STUFEN.forEach(function (s) {
    var a = el('a', 'pe-stufe pe-' + s.id); a.href = '#' + s.id;
    a.appendChild(de('b', null, s.lv)); a.appendChild(ar('small', null, s.ar));
    var n = s.pruef.filter(function (p) { return p.seite; }).length;
    a.appendChild(el('em', null, n ? n + ' verfügbar · متاح' : 'bald · قريبًا'));
    leiste.appendChild(a);
  });
  app.appendChild(leiste);

  STUFEN.forEach(function (s) {
    var sec = el('section', 'card pr-karte pe-sektion'); sec.id = s.id;
    var kopf = el('div', 'pe-kopf');
    kopf.appendChild(de('span', 'pe-lv pe-' + s.id, s.lv));
    kopf.appendChild(ar('h2', null, 'امتحانات المستوى ' + s.lv + ' · ' + s.ar));
    sec.appendChild(kopf);
    var raster = el('div', 'pe-raster');
    s.pruef.forEach(function (p) {
      var k = el(p.seite ? 'a' : 'div', 'pe-pruef' + (p.seite ? '' : ' bald'));
      if (p.seite) k.href = p.seite;
      var oben = el('div', 'pe-marken'); oben.appendChild(marke(p.anb)); if (p.anb2) oben.appendChild(marke(p.anb2));
      k.appendChild(oben);
      k.appendChild(de('b', 'pe-name', p.name));
      if (p.hinweis) k.appendChild(ar('small', null, p.hinweis));
      if (p.seite) {
        var f = p.stand ? fertigeVoll(p.stand) : 0;
        k.appendChild(el('em', 'pe-status', '✅ Verfügbar · متاح – ابدأ التدريب'));
        if (p.voll) k.appendChild(el('small', 'pe-fort', 'Komplette Prüfungen: ' + f + ' / ' + p.voll + ' · امتحانات كاملة أنهيتها'));
      } else k.appendChild(el('em', 'pe-status', '⏳ Bald · قريبًا'));
      raster.appendChild(k);
    });
    sec.appendChild(raster);
    app.appendChild(sec);
  });

  var info = el('section', 'card pr-karte');
  var ik = el('div', 'pr-karte-kopf'); ik.appendChild(ar('h2', null, 'ما الفرق بين الامتحانات؟')); ik.appendChild(de('span', 'pr-karte-de', 'Welche Prüfung passt zu mir?'));
  info.appendChild(ik);
  var liste = el('div', 'pe-info');
  ANBIETER.forEach(function (a) {
    var z = el('div', 'pe-info-z'); z.appendChild(marke(a[0])); z.appendChild(ar('p', null, a[2])); liste.appendChild(z);
  });
  info.appendChild(liste);
  info.appendChild(ar('p', 'pr-klein', 'كل المهام في هذا القسم من تأليف الأكاديمية على نمط الامتحان الحقيقي، وليست أسئلة امتحان رسمية.'));
  app.appendChild(info);

  if (location.hash) { var z = document.getElementById(location.hash.slice(1)); if (z) setTimeout(function () { z.scrollIntoView({ block: 'start' }); }, 30); }
})();
