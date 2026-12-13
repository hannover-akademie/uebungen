/* Hannover Sprachakademie – Privatunterricht: Übersicht (privat.html) + Profil/Buchung (lehrkraft.html).
   Daten: assets/privat-daten.js (window.PRIVAT). Phase 1: Buchung wird nur angezeigt (vorschau),
   später sendet sie an Apps Script (Aktion 'buchung'). */
(function () {
  'use strict';
  var P = window.PRIVAT;
  if (!P) return;

  var TAGE = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  var TAGE_KURZ = ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
  var MONATE = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var KAIRO = 'Africa/Cairo', BERLIN = 'Europe/Berlin';
  var VORLAUF_STD = 12; // frühestens 12 Stunden im Voraus buchbar

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function $(id) { return document.getElementById(id); }
  function kursVon(id) { for (var i = 0; i < P.kurse.length; i++) if (P.kurse[i].id === id) return P.kurse[i]; return null; }
  function paketVon(id) { for (var i = 0; i < P.pakete.length; i++) if (P.pakete[i].id === id) return P.pakete[i]; return null; }
  function lehrerVon(id) { for (var i = 0; i < P.lehrer.length; i++) if (P.lehrer[i].id === id) return P.lehrer[i]; return null; }
  function zahl(n) { var r = Math.round(n * 100) / 100; var s = (r % 1 === 0) ? String(r) : r.toFixed(2).replace('.', ','); return s.replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function geld(n) { return zahl(n) + ' ج.م'; }
  function preisJe(kurs, paket) { return kurs.preis * (1 - (paket ? paket.rabatt : 0) / 100); }
  function abPreis(l) { var m = Infinity; l.kurse.forEach(function (k) { var x = kursVon(k); if (x && x.preis < m) m = x.preis; }); return m; }
  function zweistellig(n) { return (n < 10 ? '0' : '') + n; }

  /* ---------- Zeitzonen ---------- */
  function teile(datum, tz) {
    var o = {};
    new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
      .formatToParts(datum).forEach(function (p) { o[p.type] = +p.value; });
    return o;
  }
  function versatz(tz, datum) { var t = teile(datum, tz); return (Date.UTC(t.year, t.month - 1, t.day, t.hour % 24, t.minute) - Math.floor(datum.getTime() / 60000) * 60000) / 3600000; }
  /* Kairo-Wandzeit → Date (UTC) */
  function kairoZeit(y, m, d, h) { var g = new Date(Date.UTC(y, m, d, h)); return new Date(g.getTime() - versatz(KAIRO, g) * 3600000); }
  function berlinStunde(datum) { var t = teile(datum, BERLIN); return t.hour; }
  var nutzerTz = ''; try { nutzerTz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { nutzerTz = ''; }
  var zone = /^Europe\//.test(nutzerTz) ? 'de' : 'eg';

  /* freie Termine der nächsten n Tage */
  function termine(l, tage) {
    var jetzt = new Date(), heute = teile(jetzt, KAIRO), aus = [];
    for (var i = 0; i < tage; i++) {
      var tg = new Date(Date.UTC(heute.year, heute.month - 1, heute.day + i));
      var wt = tg.getUTCDay(), std = (l.zeiten[wt] || []);
      var tag = { y: tg.getUTCFullYear(), m: tg.getUTCMonth(), d: tg.getUTCDate(), wt: wt, slots: [] };
      std.forEach(function (h) {
        var z = kairoZeit(tag.y, tag.m, tag.d, +h);
        if (z.getTime() - jetzt.getTime() >= VORLAUF_STD * 3600000) tag.slots.push({ h: +h, zeit: z, de: berlinStunde(z) });
      });
      aus.push(tag);
    }
    return aus;
  }
  function slotText(s, z) { var h = (z || zone) === 'de' ? s.de : s.h; return zweistellig(h) + ':00'; }
  function tagText(t, lang) { return (lang ? TAGE[t.wt] : TAGE_KURZ[t.wt]) + ' ' + t.d + ' ' + MONATE[t.m]; }

  /* ---------- gemeinsame Bausteine ---------- */
  function avatar(l, gross) {
    var a = el('div', 'pv-avatar' + (gross ? ' gross' : ''));
    a.style.background = 'linear-gradient(145deg,' + l.farbe[0] + ',' + l.farbe[1] + ')';
    if (l.foto) {
      a.classList.add('mit-foto');
      var im = el('img'); im.src = l.foto; im.alt = l.name; im.loading = 'lazy'; im.decoding = 'async'; a.appendChild(im);
    } else {
      var n = l.name.replace(/^أ\.\s*/, '');
      a.appendChild(el('span', 'pv-avatar-b', n.charAt(0)));
      a.appendChild(el('span', 'pv-avatar-de', l.nameDe));
    }
    var h = el('span', 'pv-haken'); h.title = 'معتمد من الأكاديمية'; h.textContent = '✓'; a.appendChild(h);
    return a;
  }
  function chipsKurse(l) {
    var w = el('div', 'pv-tags');
    l.kurse.forEach(function (k) { var x = kursVon(k); if (x) w.appendChild(el('span', 'pv-tag' + (x.gruppe === 'pruefung' ? ' pruef' : ''), x.t)); });
    return w;
  }
  function vorschauHinweis() {
    if (!P.vorschau) return;
    var v = $('vorschau'); if (!v) return;
    v.hidden = false;
    v.appendChild(el('b', null, 'معاينة'));
    v.appendChild(el('span', null, 'هذا القسم قيد الإعداد. الملفات المعروضة نماذج توضيحية، والحجز لا يُرسل بعد.'));
  }
  function musterBand(l) { return l.muster ? el('span', 'pv-muster', 'ملف توضيحي') : null; }
  function zeitraeume(l) {
    // 7 Tage × 3 Zeiträume (vormittags < 12, mittags 12–16, abends ≥ 17)
    var r = [];
    for (var wt = 0; wt < 7; wt++) {
      var z = [0, 0, 0];
      (l.zeiten[wt] || []).forEach(function (h) { h = +h; z[h < 12 ? 0 : (h < 17 ? 1 : 2)]++; });
      r.push(z);
    }
    return r;
  }
  function waLink(text) { return 'https://wa.me/' + P.whatsapp + '?text=' + encodeURIComponent(text); }

  /* =================== Übersicht =================== */
  function uebersicht() {
    vorschauHinweis();
    var filter = { kurs: '', zeit: '' };

    // Uhr + Abfahrtstafel
    function uhr() { var t = teile(new Date(), KAIRO); $('uhr').textContent = 'القاهرة ' + zweistellig(t.hour) + ':' + zweistellig(t.minute); }
    uhr(); setInterval(uhr, 20000);
    var alle = [];
    P.lehrer.forEach(function (l) {
      termine(l, 4).forEach(function (t) { t.slots.forEach(function (s) { alle.push({ l: l, t: t, s: s }); }); });
    });
    alle.sort(function (a, b) { return a.s.zeit - b.s.zeit; });
    var gesehen = {}, zeilen = [];
    alle.forEach(function (x) { var k = x.l.id + x.t.d; if (zeilen.length < 6 && !gesehen[k]) { gesehen[k] = 1; zeilen.push(x); } });
    var tafel = $('tafel');
    zeilen.forEach(function (x, i) {
      var li = el('li', 'pv-tafel-zeile');
      li.style.setProperty('--i', i);
      var heute = teile(new Date(), KAIRO).day === x.t.d;
      var z1 = el('span', 'pv-f zeit'); z1.appendChild(el('b', null, slotText(x.s, 'eg'))); z1.appendChild(el('small', null, heute ? 'اليوم' : TAGE_KURZ[x.t.wt]));
      var kurs = kursVon(x.l.kurse[x.l.kurse.length - 1]);
      li.appendChild(z1);
      li.appendChild(el('span', 'pv-f name', x.l.name));
      li.appendChild(el('span', 'pv-f kurs', kurs.t.replace(/^تحضير /, '')));
      li.appendChild(el('span', 'pv-f gleis', x.l.stufen[0] + '–' + x.l.stufen[x.l.stufen.length - 1]));
      var a = el('a', 'pv-tafel-link'); a.href = 'lehrkraft.html?id=' + encodeURIComponent(x.l.id) + '#termine'; a.setAttribute('aria-label', 'احجز مع ' + x.l.name);
      li.appendChild(a);
      tafel.appendChild(li);
    });

    // Filter-Chips
    function chipGruppe(box, werte, schluessel) {
      werte.forEach(function (w, i) {
        var b = el('button', 'pv-chip' + (i === 0 ? ' an' : ''), w[1]); b.type = 'button';
        b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', i === 0 ? 'true' : 'false');
        b.addEventListener('click', function () {
          [].forEach.call(box.children, function (c) { c.classList.remove('an'); c.setAttribute('aria-checked', 'false'); });
          b.classList.add('an'); b.setAttribute('aria-checked', 'true');
          filter[schluessel] = w[0]; liste();
        });
        box.appendChild(b);
      });
    }
    chipGruppe($('f-kurs'), [['', 'الكل']].concat(P.kurse.map(function (k) { return [k.id, k.t.replace(/^عام /, '')]; })), 'kurs');
    chipGruppe($('f-zeit'), [['', 'أي وقت'], ['0', 'صباحًا'], ['1', 'ظهرًا'], ['2', 'مساءً']], 'zeit');
    $('f-sort').addEventListener('change', liste);

    function karte(l) {
      var k = el('article', 'pv-karte');
      var links = el('div', 'pv-karte-a');
      links.appendChild(avatar(l));
      k.appendChild(links);

      var mitte = el('div', 'pv-karte-m');
      var kopf = el('div', 'pv-karte-kopf');
      var h = el('h3'); var a = el('a', null, l.name); a.href = 'lehrkraft.html?id=' + encodeURIComponent(l.id); h.appendChild(a); kopf.appendChild(h);
      kopf.appendChild(el('span', 'pv-badge', 'معتمد'));
      var m = musterBand(l); if (m) kopf.appendChild(m);
      mitte.appendChild(kopf);
      mitte.appendChild(el('p', 'pv-titel', l.titel));
      var meta = el('ul', 'pv-meta');
      meta.appendChild(el('li', null, 'خبرة ' + l.erfahrung + ' سنوات'));
      meta.appendChild(el('li', null, 'يتحدث ' + l.sprachen.map(function (s) { return s[0]; }).join('، ')));
      meta.appendChild(el('li', null, l.bewertung ? ('★ ' + l.bewertung) : 'أستاذ جديد على المنصة'));
      mitte.appendChild(meta);
      mitte.appendChild(el('p', 'pv-kurz', l.kurz));
      mitte.appendChild(chipsKurse(l));
      k.appendChild(mitte);

      var rechts = el('div', 'pv-karte-z');
      var pr = el('div', 'pv-ab');
      pr.appendChild(el('small', null, 'تبدأ من'));
      pr.appendChild(el('b', null, geld(abPreis(l))));
      pr.appendChild(el('small', null, 'للحصة · 60 دقيقة'));
      rechts.appendChild(pr);
      // Wochenraster
      var wr = el('div', 'pv-woche'); wr.setAttribute('aria-label', 'الأوقات المتاحة أسبوعيًا');
      var zr = zeitraeume(l);
      [6, 0, 1, 2, 3, 4, 5].forEach(function (wt) {
        var sp = el('div', 'pv-woche-sp');
        zr[wt].forEach(function (n, i) { var c = el('i', 'pv-w' + Math.min(n, 3)); c.title = TAGE[wt] + ' · ' + ['صباحًا', 'ظهرًا', 'مساءً'][i]; sp.appendChild(c); });
        sp.appendChild(el('span', null, 'حنثرخجس'.charAt(wt)));
        wr.appendChild(sp);
      });
      rechts.appendChild(wr);
      var b1 = el('a', 'pv-btn gold', 'حصة تجريبية · ' + P.probe.preis + ' ج.م'); b1.href = 'lehrkraft.html?id=' + encodeURIComponent(l.id) + '#probe';
      var b2 = el('a', 'pv-btn hell', 'عرض الملف'); b2.href = 'lehrkraft.html?id=' + encodeURIComponent(l.id);
      rechts.appendChild(b1); rechts.appendChild(b2);
      k.appendChild(rechts);
      return k;
    }

    function liste() {
      var sort = $('f-sort').value;
      var l = P.lehrer.filter(function (x) {
        if (filter.kurs && x.kurse.indexOf(filter.kurs) < 0) return false;
        if (filter.zeit !== '' && zeitraeume(x).every(function (z) { return !z[+filter.zeit]; })) return false;
        return true;
      });
      if (sort === 'preis') l.sort(function (a, b) { return abPreis(a) - abPreis(b); });
      if (sort === 'erfahrung') l.sort(function (a, b) { return b.erfahrung - a.erfahrung; });
      var box = $('liste'); box.textContent = '';
      $('anzahl').textContent = l.length === 0 ? '' : (l.length === 1 ? 'أستاذ واحد متاح' : (l.length === 2 ? 'أستاذان متاحان' : l.length + ' أساتذة متاحون'));
      if (!l.length) {
        var leer = el('div', 'pv-leer');
        leer.appendChild(el('b', null, 'لا يوجد أستاذ بهذه الاختيارات الآن.'));
        leer.appendChild(el('span', null, 'غيّر وقت الحصة، أو اكتب لنا على واتساب ونجد لك موعدًا مناسبًا.'));
        var w = el('a', 'pv-btn hell', 'اسألنا على واتساب'); w.href = waLink('السلام عليكم، أبحث عن أستاذ لحصص خاصة.'); w.target = '_blank'; w.rel = 'noopener';
        leer.appendChild(w); box.appendChild(leer); return;
      }
      l.forEach(function (x) { box.appendChild(karte(x)); });
    }
    liste();

    // Preise
    var aktivPaket = 'einzel';
    function preise() {
      var g = $('preis-gitter'); g.textContent = '';
      var pk = paketVon(aktivPaket);
      P.kurse.forEach(function (k) {
        var c = el('div', 'pv-preis' + (k.gruppe === 'pruefung' ? ' pruef' : ''));
        c.appendChild(el('span', 'pv-preis-art', k.gruppe === 'pruefung' ? 'تحضير امتحان' : 'لغة عامة'));
        c.appendChild(el('h3', null, k.t.replace(/^تحضير /, '').replace(/^عام /, '')));
        var je = preisJe(k, pk);
        var p = el('p', 'pv-preis-zahl'); p.appendChild(el('b', null, zahl(je))); p.appendChild(el('span', null, ' ج.م للحصة')); c.appendChild(p);
        if (pk.n > 1) {
          c.appendChild(el('p', 'pv-preis-ges', 'الإجمالي ' + geld(je * pk.n)));
          c.appendChild(el('p', 'pv-preis-spar', 'توفّر ' + geld(k.preis * pk.n - je * pk.n)));
        } else c.appendChild(el('p', 'pv-preis-ges', 'ادفع حصة بحصة'));
        g.appendChild(c);
      });
    }
    var um = $('paket-wahl');
    P.pakete.forEach(function (pk) {
      var b = el('button', 'pv-um' + (pk.id === aktivPaket ? ' an' : '')); b.type = 'button';
      b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', pk.id === aktivPaket ? 'true' : 'false');
      b.appendChild(el('span', null, pk.t)); if (pk.rabatt) b.appendChild(el('small', null, '−' + pk.rabatt + '%'));
      b.addEventListener('click', function () {
        aktivPaket = pk.id;
        [].forEach.call(um.children, function (c) { c.classList.remove('an'); c.setAttribute('aria-checked', 'false'); });
        b.classList.add('an'); b.setAttribute('aria-checked', 'true'); preise();
      });
      um.appendChild(b);
    });
    preise();

    // Fragen
    var f = $('fragen');
    P.fragen.forEach(function (q) {
      var d = el('details', 'pv-frage'); d.appendChild(el('summary', null, q[0])); d.appendChild(el('p', null, q[1])); f.appendChild(d);
    });
    $('bewerben').href = waLink('السلام عليكم، أنا أستاذ لغة ألمانية وأريد الانضمام إلى قسم الحصص الخاصة.');
    $('bewerben').target = '_blank'; $('bewerben').rel = 'noopener';
  }

  /* =================== Profil + Buchung =================== */
  function profil() {
    vorschauHinweis();
    var id = new URLSearchParams(location.search).get('id') || '';
    var l = lehrerVon(id);
    var main = $('profil');
    if (!l) {
      var leer = el('div', 'pv-leer gross');
      leer.appendChild(el('b', null, 'لم نجد هذا الأستاذ.'));
      var z = el('a', 'pv-btn gold', 'كل الأساتذة'); z.href = 'privat.html'; leer.appendChild(z);
      main.appendChild(leer); return;
    }
    document.title = l.name + ' | حصص خاصة | أكاديمية هانوفر';

    // Kopfband
    var band = el('section', 'pv-pkopf');
    var bin = el('div', 'pv-pkopf-in');
    var pfad = el('nav', 'pv-pfad'); var pa = el('a', null, 'حصص خاصة'); pa.href = 'privat.html'; pfad.appendChild(pa); pfad.appendChild(el('span', null, ' / ' + l.name));
    bin.appendChild(pfad);
    var wer = el('div', 'pv-wer');
    wer.appendChild(avatar(l, true));
    var wt = el('div', 'pv-wer-t');
    var h1 = el('h1', null, l.name); wer.appendChild(wt); wt.appendChild(h1);
    var bz = el('div', 'pv-wer-zeile'); bz.appendChild(el('span', 'pv-badge hell', 'معتمد من الأكاديمية')); var mb = musterBand(l); if (mb) bz.appendChild(mb); wt.appendChild(bz);
    wt.appendChild(el('p', 'pv-titel', l.titel));
    var st = el('ul', 'pv-stats');
    function stat(w, t) { var li = el('li'); li.appendChild(el('b', null, w)); li.appendChild(el('span', null, t)); st.appendChild(li); }
    stat(String(l.erfahrung), 'سنوات خبرة');
    stat(l.stunden ? String(l.stunden) : 'جديد', 'حصص على المنصة');
    stat(l.bewertung ? '★ ' + l.bewertung : '—', 'التقييم');
    stat(l.stufen[0] + '–' + l.stufen[l.stufen.length - 1], 'المستويات');
    wt.appendChild(st);
    bin.appendChild(wer);
    var vid = el('div', 'pv-video');
    vid.style.background = 'linear-gradient(145deg,' + l.farbe[0] + ',' + l.farbe[1] + ')';
    var play = el('span', 'pv-play'); play.setAttribute('aria-hidden', 'true'); vid.appendChild(play);
    vid.appendChild(el('b', null, 'فيديو التعريف'));
    vid.appendChild(el('small', null, 'يظهر هنا بعد اعتماد الأستاذ'));
    bin.appendChild(vid);
    band.appendChild(bin);
    main.appendChild(band);

    var raster = el('div', 'pv-praster');
    var inhalt = el('div', 'pv-pinhalt');
    raster.appendChild(inhalt);

    function abschnitt(titel, idA) { var s = el('section', 'pv-abschnitt'); if (idA) s.id = idA; s.appendChild(el('h2', null, titel)); inhalt.appendChild(s); return s; }

    var s1 = abschnitt('عن الأستاذ');
    l.ueber.forEach(function (t) { s1.appendChild(el('p', null, t)); });
    var spr = el('ul', 'pv-sprachen');
    l.sprachen.forEach(function (s) { var li = el('li'); li.appendChild(el('b', null, s[0])); li.appendChild(el('span', null, s[1])); spr.appendChild(li); });
    s1.appendChild(spr);

    var s2 = abschnitt('ماذا يدرّس');
    var kl = el('div', 'pv-kursliste');
    l.kurse.forEach(function (kid) {
      var k = kursVon(kid); if (!k) return;
      var r = el('button', 'pv-kurszeile'); r.type = 'button';
      r.appendChild(el('span', 'pv-preis-art', k.gruppe === 'pruefung' ? 'تحضير امتحان' : 'لغة عامة'));
      r.appendChild(el('b', null, k.t));
      r.appendChild(el('span', 'pv-kurszeile-p', geld(k.preis)));
      r.addEventListener('click', function () { oeffneBuchung({ typ: 'einzel', kurs: kid }); });
      kl.appendChild(r);
    });
    s2.appendChild(kl);

    // Termine
    var s3 = abschnitt('المواعيد المتاحة', 'termine');
    var tz = el('div', 'pv-tz');
    tz.appendChild(el('span', null, 'اعرض الوقت بتوقيت'));
    var tzb = el('div', 'pv-umschalter klein');
    [['eg', 'القاهرة'], ['de', 'ألمانيا']].forEach(function (x) {
      var b = el('button', 'pv-um' + (zone === x[0] ? ' an' : ''), x[1]); b.type = 'button';
      b.addEventListener('click', function () { zone = x[0]; [].forEach.call(tzb.children, function (c) { c.classList.toggle('an', c === b); }); kalender(); });
      tzb.appendChild(b);
    });
    tz.appendChild(tzb);
    s3.appendChild(tz);
    var kal = el('div', 'pv-kalender'); s3.appendChild(kal);
    var tageListe = termine(l, 14);
    function kalender() {
      kal.textContent = '';
      var mitSlots = tageListe.filter(function (t) { return t.slots.length; });
      if (!mitSlots.length) { kal.appendChild(el('p', 'pv-hinweis', 'لا توجد مواعيد فارغة في الأسبوعين القادمين.')); return; }
      mitSlots.slice(0, 7).forEach(function (t) {
        var sp = el('div', 'pv-kal-tag');
        var k = el('div', 'pv-kal-kopf'); k.appendChild(el('b', null, TAGE[t.wt])); k.appendChild(el('span', null, t.d + ' ' + MONATE[t.m])); sp.appendChild(k);
        t.slots.forEach(function (s) {
          var b = el('button', 'pv-slot', slotText(s)); b.type = 'button';
          b.setAttribute('aria-label', TAGE[t.wt] + ' ' + t.d + ' ' + MONATE[t.m] + '، الساعة ' + slotText(s));
          b.addEventListener('click', function () { oeffneBuchung({ typ: 'einzel', kurs: l.kurse[0], slot: { t: t, s: s } }); });
          sp.appendChild(b);
        });
        kal.appendChild(sp);
      });
    }
    kalender();

    var s4 = abschnitt('التقييمات');
    var lr = el('div', 'pv-leer klein');
    lr.appendChild(el('b', null, 'لا توجد تقييمات بعد.'));
    lr.appendChild(el('span', null, 'نعرض هنا فقط تقييمات طلاب حضروا حصة فعلًا مع هذا الأستاذ.'));
    s4.appendChild(lr);

    var s5 = abschnitt('المؤهلات');
    var ql = el('ul', 'pv-quali'); l.qualifikationen.forEach(function (q) { ql.appendChild(el('li', null, q)); }); s5.appendChild(ql);

    // Buchungskarte (sticky)
    var seite = el('aside', 'pv-bkarte');
    var bk = el('div', 'pv-bkarte-in');
    var gewPaket = 'einzel', gewKurs = l.kurse[0];
    var preisBox = el('div', 'pv-bk-preis');
    var um = el('div', 'pv-umschalter voll');
    P.pakete.forEach(function (pk) {
      var b = el('button', 'pv-um' + (pk.id === gewPaket ? ' an' : '')); b.type = 'button';
      b.appendChild(el('span', null, pk.n === 1 ? 'حصة واحدة' : (pk.n < 11 ? pk.n + ' حصص' : pk.n + ' حصة')));
      if (pk.rabatt) b.appendChild(el('small', null, '−' + pk.rabatt + '%'));
      b.addEventListener('click', function () { gewPaket = pk.id; [].forEach.call(um.children, function (c) { c.classList.toggle('an', c === b); }); bkPreis(); });
      um.appendChild(b);
    });
    var ks = el('select', 'pv-select'); ks.setAttribute('aria-label', 'نوع الحصة');
    l.kurse.forEach(function (kid) { var k = kursVon(kid); var o = el('option', null, k.t); o.value = kid; ks.appendChild(o); });
    ks.addEventListener('change', function () { gewKurs = ks.value; bkPreis(); });
    function bkPreis() {
      preisBox.textContent = '';
      var k = kursVon(gewKurs), pk = paketVon(gewPaket), je = preisJe(k, pk);
      var z = el('p', 'pv-bk-zahl'); z.appendChild(el('b', null, zahl(je))); z.appendChild(el('span', null, ' ج.م / حصة 60 دقيقة')); preisBox.appendChild(z);
      preisBox.appendChild(el('p', 'pv-bk-ges', pk.n > 1 ? ('الإجمالي ' + geld(je * pk.n) + ' · ' + pk.gueltig) : 'بدون التزام · ادفع حصة بحصة'));
    }
    bk.appendChild(um); bk.appendChild(ks); bk.appendChild(preisBox); bkPreis();
    var jetzt = el('button', 'pv-btn gold voll', 'احجز الآن'); jetzt.type = 'button';
    jetzt.addEventListener('click', function () { oeffneBuchung({ typ: gewPaket, kurs: gewKurs }); });
    var probe = el('button', 'pv-btn hell voll', 'حصة تجريبية 30 دقيقة · ' + P.probe.preis + ' ج.م'); probe.type = 'button'; probe.id = 'probe-knopf';
    probe.addEventListener('click', function () { oeffneBuchung({ typ: 'probe', kurs: gewKurs }); });
    bk.appendChild(jetzt); bk.appendChild(probe);
    var gar = el('ul', 'pv-garantie');
    ['إلغاء مجاني حتى 24 ساعة قبل الحصة', 'الدفع لحساب الأكاديمية الرسمي فقط', 'تغيير الأستاذ داخل الباقة دون رسوم'].forEach(function (g) { gar.appendChild(el('li', null, g)); });
    bk.appendChild(gar);
    var frage = el('a', 'pv-bk-frage', 'عندك سؤال قبل الحجز؟ اكتب لنا على واتساب'); frage.href = waLink('السلام عليكم، عندي سؤال عن الحصص الخاصة مع ' + l.name + '.'); frage.target = '_blank'; frage.rel = 'noopener';
    bk.appendChild(frage);
    seite.appendChild(bk);
    raster.appendChild(seite);
    main.appendChild(raster);

    // mobile Leiste unten
    var mob = el('div', 'pv-mobil');
    var mp = el('div'); mp.appendChild(el('small', null, 'تبدأ من')); mp.appendChild(el('b', null, geld(abPreis(l)))); mob.appendChild(mp);
    var mb2 = el('button', 'pv-btn gold', 'احجز'); mb2.type = 'button'; mb2.addEventListener('click', function () { oeffneBuchung({ typ: gewPaket, kurs: gewKurs }); });
    mob.appendChild(mb2);
    document.body.appendChild(mob);

    /* ---------- Buchungsdialog ---------- */
    var dlg = $('buchung'), body = $('b-body'), schritt = 0, B = {};
    $('b-unter').textContent = 'مع ' + l.name;
    $('b-zu').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    $('b-zurueck').addEventListener('click', function () { if (schritt > 0 && schritt < 3) zeige(schritt - 1); });
    $('b-weiter').addEventListener('click', function () {
      if (schritt === 3) { dlg.close(); return; }
      var f = pruefe(); if (f) { fehler(f); return; }
      zeige(schritt + 1);
    });
    var tdlg = $('bedingungen');
    $('t-zu').addEventListener('click', function () { tdlg.close(); });
    (P.bedingungen || []).forEach(function (b, i) {
      var s = el('section'); s.appendChild(el('h3', null, (i + 1) + '. ' + b[0]));
      var ol = el('ol'); b[1].forEach(function (t) { ol.appendChild(el('li', null, t)); }); s.appendChild(ol);
      $('t-body').appendChild(s);
    });

    function oeffneBuchung(start) {
      B = { typ: start.typ || 'einzel', kurs: start.kurs || l.kurse[0], slot: start.slot || null, name: B.name || '', vorwahl: B.vorwahl || (zone === 'de' ? '49' : '20'), tel: B.tel || '', stufe: B.stufe || '', notiz: B.notiz || '', ok: false };
      zeige(B.slot ? 2 : 0);
      if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    }
    function summe() {
      if (B.typ === 'probe') return P.probe.preis;
      var pk = paketVon(B.typ); return preisJe(kursVon(B.kurs), pk) * pk.n;
    }
    function fehler(t) {
      var alt = body.querySelector('.pv-fehler'); if (alt) alt.remove();
      var f = el('p', 'pv-fehler', t); f.setAttribute('role', 'alert'); body.appendChild(f);
    }
    function pruefe() {
      if (schritt === 1 && !B.slot) return 'اختر موعد الحصة.';
      if (schritt === 2) {
        if (B.name.trim().split(/\s+/).length < 2) return 'اكتب اسمك الأول واسم العائلة.';
        if (!/^\d{8,12}$/.test(B.tel.replace(/\D/g, '').replace(/^0+/, ''))) return 'اكتب رقم واتساب صحيحًا.';
        if (!B.stufe) return 'اختر مستواك الحالي.';
        if (!B.ok) return 'وافق على شروط الحجز للمتابعة.';
      }
      return '';
    }
    function zeige(n) {
      schritt = n; body.textContent = ''; body.scrollTop = 0;
      [].forEach.call($('b-stepper').children, function (li, i) { li.className = i < n ? 'fertig' : (i === n ? 'jetzt' : ''); });
      $('b-zurueck').hidden = n === 0 || n === 3;
      $('b-weiter').textContent = n === 2 ? 'تأكيد الحجز' : (n === 3 ? 'تم' : 'متابعة');
      [schritt0, schritt1, schritt2, schritt3][n]();
      $('b-summe').textContent = n < 3 ? ('الإجمالي: ' + geld(summe())) : '';
    }
    function karteWahl(box, werte, aktiv, beiWahl) {
      werte.forEach(function (w) {
        var b = el('button', 'pv-wahl' + (w.id === aktiv ? ' an' : '')); b.type = 'button';
        b.setAttribute('aria-pressed', w.id === aktiv ? 'true' : 'false');
        b.appendChild(el('b', null, w.t)); if (w.u) b.appendChild(el('span', null, w.u)); if (w.p) b.appendChild(el('em', null, w.p));
        b.addEventListener('click', function () { [].forEach.call(box.children, function (c) { c.classList.remove('an'); c.setAttribute('aria-pressed', 'false'); }); b.classList.add('an'); b.setAttribute('aria-pressed', 'true'); beiWahl(w.id); });
        box.appendChild(b);
      });
    }
    function schritt0() {
      body.appendChild(el('h3', 'pv-b-h', 'ماذا تريد أن تحجز؟'));
      var g = el('div', 'pv-wahl-gitter');
      var k = kursVon(B.kurs);
      var w = [{ id: 'probe', t: 'حصة تجريبية', u: '30 دقيقة · مرة واحدة', p: geld(P.probe.preis) }];
      P.pakete.forEach(function (pk) { var je = preisJe(k, pk); w.push({ id: pk.id, t: pk.t, u: pk.n > 1 ? (zahl(je) + ' ج.م للحصة · ' + pk.gueltig) : '60 دقيقة', p: geld(je * pk.n) }); });
      karteWahl(g, w, B.typ, function (id) { B.typ = id; $('b-summe').textContent = 'الإجمالي: ' + geld(summe()); });
      body.appendChild(g);
      body.appendChild(el('h3', 'pv-b-h', 'نوع الحصة'));
      var ks2 = el('div', 'pv-wahl-gitter klein');
      karteWahl(ks2, l.kurse.map(function (kid) { var x = kursVon(kid); return { id: kid, t: x.t, u: geld(x.preis) + ' للحصة' }; }), B.kurs, function (id) { B.kurs = id; zeige(0); });
      body.appendChild(ks2);
    }
    function schritt1() {
      body.appendChild(el('h3', 'pv-b-h', B.typ === 'p8' || B.typ === 'p16' ? 'اختر موعد الحصة الأولى' : 'اختر الموعد'));
      if (B.typ === 'p8' || B.typ === 'p16') body.appendChild(el('p', 'pv-hinweis', 'باقي مواعيد الباقة تتفق عليها مع الأستاذ في الحصة الأولى.'));
      var tzz = el('div', 'pv-umschalter klein');
      [['eg', 'بتوقيت القاهرة'], ['de', 'بتوقيت ألمانيا']].forEach(function (x) {
        var b = el('button', 'pv-um' + (zone === x[0] ? ' an' : ''), x[1]); b.type = 'button';
        b.addEventListener('click', function () { zone = x[0]; zeige(1); kalender(); });
        tzz.appendChild(b);
      });
      body.appendChild(tzz);
      var tage = tageListe.filter(function (t) { return t.slots.length; });
      var leiste = el('div', 'pv-tagleiste');
      var aktiv = B.slot ? B.slot.t : tage[0];
      var zeitBox = el('div', 'pv-zeiten');
      function zeiten(t) {
        zeitBox.textContent = '';
        t.slots.forEach(function (s) {
          var an = B.slot && B.slot.t === t && B.slot.s === s;
          var b = el('button', 'pv-slot' + (an ? ' an' : ''), slotText(s)); b.type = 'button';
          b.addEventListener('click', function () { B.slot = { t: t, s: s }; zeiten(t); var f = body.querySelector('.pv-fehler'); if (f) f.remove(); });
          zeitBox.appendChild(b);
        });
      }
      tage.forEach(function (t) {
        var b = el('button', 'pv-tagknopf' + (t === aktiv ? ' an' : '')); b.type = 'button';
        b.appendChild(el('small', null, TAGE_KURZ[t.wt])); b.appendChild(el('b', null, String(t.d))); b.appendChild(el('small', null, MONATE[t.m]));
        b.addEventListener('click', function () { [].forEach.call(leiste.children, function (c) { c.classList.toggle('an', c === b); }); zeiten(t); });
        leiste.appendChild(b);
      });
      body.appendChild(leiste);
      body.appendChild(zeitBox);
      if (aktiv) zeiten(aktiv);
      body.appendChild(el('p', 'pv-hinweis', zone === 'de' ? 'الأوقات بتوقيت ألمانيا (برلين).' : 'الأوقات بتوقيت القاهرة. ألمانيا أقل بساعة.'));
    }
    function feld(label, input) { var f = el('label', 'pv-formfeld'); f.appendChild(el('span', null, label)); f.appendChild(input); return f; }
    function schritt2() {
      body.appendChild(el('h3', 'pv-b-h', 'بياناتك'));
      var n = el('input', 'pv-input'); n.type = 'text'; n.autocomplete = 'name'; n.value = B.name; n.placeholder = 'مثال: أحمد محمد';
      n.addEventListener('input', function () { B.name = n.value; });
      body.appendChild(feld('الاسم الكامل', n));
      var telZ = el('div', 'pv-telzeile');
      var vw = el('select', 'pv-select'); vw.setAttribute('aria-label', 'مفتاح الدولة');
      [['20', '🇪🇬 ‎+20'], ['49', '🇩🇪 ‎+49'], ['43', '🇦🇹 ‎+43'], ['41', '🇨🇭 ‎+41'], ['966', '🇸🇦 ‎+966'], ['971', '🇦🇪 ‎+971']].forEach(function (x) { var o = el('option', null, x[1]); o.value = x[0]; vw.appendChild(o); });
      vw.value = B.vorwahl; vw.addEventListener('change', function () { B.vorwahl = vw.value; });
      var t = el('input', 'pv-input'); t.type = 'tel'; t.inputMode = 'tel'; t.autocomplete = 'tel-national'; t.dir = 'ltr'; t.value = B.tel; t.placeholder = '1012345678';
      t.addEventListener('input', function () { B.tel = t.value; });
      telZ.appendChild(t); telZ.appendChild(vw);
      var tf = el('div', 'pv-formfeld'); tf.appendChild(el('span', null, 'رقم واتساب (يصلك عليه رابط الحصة)')); tf.appendChild(telZ); body.appendChild(tf);
      var st = el('select', 'pv-select');
      [['', 'اختر…'], ['0', 'مبتدئ تمامًا'], ['A1', 'A1'], ['A2', 'A2'], ['B1', 'B1'], ['B2', 'B2'], ['C1', 'C1'], ['?', 'لا أعرف مستواي']].forEach(function (x) { var o = el('option', null, x[1]); o.value = x[0]; st.appendChild(o); });
      st.value = B.stufe; st.addEventListener('change', function () { B.stufe = st.value; });
      body.appendChild(feld('مستواك الحالي', st));
      var no = el('textarea', 'pv-input'); no.rows = 2; no.value = B.notiz; no.placeholder = 'مثال: امتحاني في مارس، وأريد التركيز على الكتابة.';
      no.addEventListener('input', function () { B.notiz = no.value; });
      body.appendChild(feld('هدفك أو ملاحظة للأستاذ (اختياري)', no));
      var zl = el('label', 'pv-zustimmung');
      var cb = el('input'); cb.type = 'checkbox'; cb.checked = B.ok; cb.addEventListener('change', function () { B.ok = cb.checked; });
      zl.appendChild(cb);
      var zt = el('span'); zt.appendChild(document.createTextNode('قرأت '));
      var tl = el('button', 'pv-textlink', 'شروط الحجز'); tl.type = 'button';
      tl.addEventListener('click', function (e) { e.preventDefault(); if (typeof tdlg.showModal === 'function') tdlg.showModal(); });
      zt.appendChild(tl); zt.appendChild(document.createTextNode(' وأوافق عليها، ومنها: الإلغاء مجاني حتى 24 ساعة قبل الحصة.'));
      zl.appendChild(zt);
      body.appendChild(zl);
      var zus = el('div', 'pv-zusammen');
      var k = kursVon(B.kurs);
      zus.appendChild(el('b', null, B.typ === 'probe' ? 'حصة تجريبية · 30 دقيقة' : (paketVon(B.typ).t + ' · ' + k.t)));
      zus.appendChild(el('span', null, B.slot ? (TAGE[B.slot.t.wt] + ' ' + B.slot.t.d + ' ' + MONATE[B.slot.t.m] + ' · ' + slotText(B.slot.s) + (zone === 'de' ? ' بتوقيت ألمانيا' : ' بتوقيت القاهرة')) : ''));
      body.appendChild(zus);
    }
    function nummer() { var a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = ''; var r = new Uint32Array(6); (window.crypto || window.msCrypto).getRandomValues(r); for (var i = 0; i < 6; i++) s += a.charAt(r[i] % a.length); return 'HP-' + s.slice(0, 3) + '-' + s.slice(3); }
    function kopierKnopf(text) {
      var b = el('button', 'pv-kopier', 'نسخ'); b.type = 'button';
      b.addEventListener('click', function () {
        var ok = function () { b.textContent = 'تم النسخ ✓'; setTimeout(function () { b.textContent = 'نسخ'; }, 1800); };
        if (navigator.clipboard) navigator.clipboard.writeText(text).then(ok, function () {}); else ok();
      });
      return b;
    }
    function schritt3() {
      var nr = nummer(), betrag = summe();
      var ok = el('div', 'pv-ok');
      ok.appendChild(el('span', 'pv-ok-ic', '✓'));
      ok.appendChild(el('h3', null, 'تم حجز الموعد لك مؤقتًا'));
      ok.appendChild(el('p', null, 'ادفع خلال 24 ساعة لتأكيد الحصة. بعدها يصبح الموعد متاحًا لغيرك.'));
      body.appendChild(ok);
      if (P.vorschau) body.appendChild(el('p', 'pv-vorschau-zeile', 'معاينة: هذا الحجز لم يُرسل، ولا تحوّل أي مبلغ الآن.'));
      var box = el('div', 'pv-zahlung');
      function zeile(t, w, kopie, gross) {
        var z = el('div', 'pv-zahl-zeile' + (gross ? ' gross' : ''));
        z.appendChild(el('span', null, t)); var b = el('b', null, w); b.dir = 'ltr'; z.appendChild(b);
        if (kopie) z.appendChild(kopierKnopf(kopie));
        box.appendChild(z);
      }
      zeile('رقم الحجز', nr, nr, true);
      zeile('المبلغ', geld(betrag), String(Math.round(betrag * 100) / 100));
      var K = P.konto || {};
      if (K.nummer) {
        if (K.bank) zeile('البنك', K.bank);
        if (K.inhaber) zeile('اسم الحساب', K.inhaber);
        zeile('رقم الحساب', K.nummer, K.nummer.replace(/\s/g, ''));
        if (K.iban) zeile('IBAN', K.iban, K.iban.replace(/\s/g, ''));
        if (K.swift) zeile('SWIFT', K.swift + ' (للتحويل من خارج مصر)', K.swift);
      } else zeile('رقم الحساب', 'يظهر هنا رقم حساب الأكاديمية البنكي الرسمي');
      body.appendChild(box);
      var ol = el('ol', 'pv-zahl-schritte');
      ['حوّل المبلغ إلى رقم الحساب أعلاه، من تطبيق إنستاباي («تحويل إلى حساب بنكي») أو من تطبيق البنك.', 'اكتب رقم الحجز ' + nr + ' في ملاحظة التحويل.', 'ارفع صورة الإيصال هنا أو أرسلها على واتساب الأكاديمية.', 'نراجع الدفع ونرسل لك رابط الحصة على واتساب.'].forEach(function (s) { ol.appendChild(el('li', null, s)); });
      body.appendChild(ol);
      var up = el('button', 'pv-btn hell voll', 'رفع صورة الإيصال'); up.type = 'button'; up.disabled = !!P.vorschau;
      body.appendChild(up);
      var wa = el('a', 'pv-bk-frage', 'أرسل الإيصال على واتساب بدلًا من ذلك'); wa.href = waLink('السلام عليكم، هذا إيصال الدفع لرقم الحجز ' + nr + '.'); wa.target = '_blank'; wa.rel = 'noopener';
      body.appendChild(wa);
      var uhr = el('p', 'pv-countdown'); body.appendChild(uhr);
      var ende = Date.now() + 24 * 3600000;
      function tick() { var r = Math.max(0, ende - Date.now()); var h = Math.floor(r / 3600000), m = Math.floor(r % 3600000 / 60000), s = Math.floor(r % 60000 / 1000); uhr.textContent = 'الوقت المتبقي للدفع: ' + zweistellig(h) + ':' + zweistellig(m) + ':' + zweistellig(s); }
      tick(); var iv = setInterval(function () { if (!dlg.open) { clearInterval(iv); return; } tick(); }, 1000);
    }

    if (location.hash === '#probe') setTimeout(function () { oeffneBuchung({ typ: 'probe', kurs: l.kurse[0] }); }, 250);
    if (location.hash === '#termine') setTimeout(function () { var t = $('termine'); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 250);
  }

  if (document.body.classList.contains('pv-profilseite')) profil(); else uebersicht();
})();
