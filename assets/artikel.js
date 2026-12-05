/* Hannover Sprachakademie – Blog-Artikel mit Prüfungsaufgaben (artikel.html?lv=a1&n=1)
   Daten: blog/<lv>.js (window.HA_BLOG[lv]). Teil 1 richtig/falsch · Teil 2 a/b/c · Teil 3 Lücken · Teil 4 offene Fragen mit Musterantwort. */
(function () {
  'use strict';
  var NIVEAUS = ['a1', 'a2', 'b1', 'b2', 'c1'];
  var q = new URLSearchParams(location.search);
  var lv = (q.get('lv') || 'a1').toLowerCase(); if (NIVEAUS.indexOf(lv) < 0) lv = 'a1';
  var nr = parseInt(q.get('n'), 10) || 1;
  var ziel = document.getElementById('artikel');
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function norm(s) { return String(s).toLowerCase().replace(/ß/g, 'ss').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/[.,!?;:„“"'()]/g, '').replace(/\s+/g, ' ').trim(); }

  var s = document.createElement('script');
  s.src = 'blog/' + lv + '.js';
  s.onload = start;
  s.onerror = function () { ziel.textContent = 'تعذّر تحميل المقال.'; };
  document.body.appendChild(s);

  function start() {
    var liste = (window.HA_BLOG || {})[lv] || [];
    var a = liste.filter(function (x) { return x.n === nr; })[0];
    if (!a) { ziel.appendChild(el('p', 'ar-hinweis', 'المقال غير موجود.')); return; }
    document.title = a.t + ' · ' + lv.toUpperCase() + ' | مدونة أكاديمية هانوفر';
    var woerter = a.text.join(' ').split(/\s+/).filter(function (w) { return /[\wäöüÄÖÜß\d]/.test(w); }).length;

    // Kopf
    var kopf = el('header', 'ak-kopf');
    var crumb = el('nav', 'ak-crumb'); var c1 = el('a', null, 'المدونة'); c1.href = 'blog.html'; crumb.appendChild(c1);
    crumb.appendChild(el('span', null, ' › ')); var c2 = el('a', null, 'مقالات ' + lv.toUpperCase()); c2.href = 'blog.html#' + lv; crumb.appendChild(c2);
    kopf.appendChild(crumb);
    var meta = el('div', 'ak-meta');
    meta.appendChild(el('span', 'ak-lv lv-' + lv, lv.toUpperCase()));
    meta.appendChild(el('span', null, 'المقال ' + a.n + ' من ' + liste.length));
    meta.appendChild(el('span', null, woerter + ' كلمة'));
    var min = Math.max(1, Math.round(woerter / 60));
    meta.appendChild(el('span', null, '⏱ ' + (min === 1 ? 'دقيقة واحدة' : min === 2 ? 'دقيقتان' : min + ' دقائق') + ' للقراءة'));
    kopf.appendChild(meta);
    var h1 = el('h1', 'ak-titel', a.t); h1.lang = 'de'; h1.dir = 'ltr'; kopf.appendChild(h1);
    kopf.appendChild(el('p', 'ak-ar', a.ar + ' · ' + a.thema));
    ziel.appendChild(kopf);

    // Bild
    if (a.bild) {
      var fig = el('figure', 'ak-bild');
      var img = el('img'); img.src = 'blog/bilder/' + a.bild.datei; img.alt = a.bild.alt || a.t; img.loading = 'eager'; fig.appendChild(img);
      var cap = el('figcaption'); cap.dir = 'ltr';
      cap.appendChild(document.createTextNode('Foto: '));
      var la = el('a', null, a.bild.autor); la.href = a.bild.quelle; la.target = '_blank'; la.rel = 'noopener'; cap.appendChild(la);
      cap.appendChild(document.createTextNode(' · ' + a.bild.lizenz + ' · Wikimedia Commons · verkleinert'));
      fig.appendChild(cap); ziel.appendChild(fig);
    }

    // Text
    var text = el('div', 'ak-text'); text.lang = 'de'; text.dir = 'ltr';
    a.text.forEach(function (absatz) {
      var p = el('p');
      absatz.split('\n').forEach(function (z, i) { if (i) p.appendChild(el('br')); p.appendChild(document.createTextNode(z)); });
      text.appendChild(p);
    });
    ziel.appendChild(text);

    // Wörter
    var wb = el('section', 'ak-woerter');
    wb.appendChild(el('h2', null, 'كلمات مهمّة · Wichtige Wörter'));
    var tab = el('div', 'ak-wliste');
    a.woerter.forEach(function (w) { var z = el('div', 'ak-w'); var d = el('b', null, w[0]); d.lang = 'de'; d.dir = 'ltr'; z.appendChild(d); z.appendChild(el('span', null, w[1])); tab.appendChild(z); });
    wb.appendChild(tab); ziel.appendChild(wb);

    // Aufgaben
    var blatt = el('section', 'ak-blatt'); blatt.dir = 'ltr'; blatt.lang = 'de';
    blatt.appendChild(el('h2', 'ak-blatt-t', 'Aufgaben zum Text'));
    var pruefer = [];

    function teil(nrT, titel, ar) {
      var t = el('div', 'ak-teil'); var h = el('h3'); h.appendChild(el('b', null, 'Teil ' + nrT)); h.appendChild(document.createTextNode(' ' + titel)); t.appendChild(h);
      var hi = el('p', 'ak-hilfe', ar); hi.dir = 'rtl'; hi.lang = 'ar'; t.appendChild(hi); blatt.appendChild(t); return t;
    }
    var nummer = 0;
    function zeile(t) { var z = el('div', 'ak-aufgabe'); z.appendChild(el('span', 'ak-nr', String(++nummer))); var inh = el('div', 'ak-inh'); z.appendChild(inh); t.appendChild(z); return { z: z, inh: inh }; }

    var t1 = teil(1, 'Lesen Sie den Text. Sind die Aussagen richtig oder falsch?', 'اقرأ النص. هل العبارات صحيحة أم خاطئة؟');
    a.rf.forEach(function (x, i) {
      var r = zeile(t1); r.inh.appendChild(el('p', 'ak-satz', x[0]));
      var opt = el('div', 'ak-opt'); var name = 'rf' + i;
      [['richtig', true], ['falsch', false]].forEach(function (o) {
        var l = el('label', 'ak-wahl'); var inp = el('input'); inp.type = 'radio'; inp.name = name; inp.value = String(o[1]); l.appendChild(inp); l.appendChild(el('span', null, o[0])); opt.appendChild(l);
      });
      r.inh.appendChild(opt);
      pruefer.push(function () { var w = opt.querySelector('input:checked'); return markiere(r.z, w && w.value === String(x[1]), x[1] ? 'richtig' : 'falsch'); });
    });

    var t2 = teil(2, 'Lesen Sie die Fragen. Kreuzen Sie an: a, b oder c.', 'اختر الإجابة الصحيحة: a أو b أو c.');
    a.mc.forEach(function (x, i) {
      var r = zeile(t2); r.inh.appendChild(el('p', 'ak-satz', x[0]));
      var opt = el('div', 'ak-opt senk');
      x[1].forEach(function (o, j) {
        var l = el('label', 'ak-wahl'); var inp = el('input'); inp.type = 'radio'; inp.name = 'mc' + i; inp.value = String(j); l.appendChild(inp);
        l.appendChild(el('b', null, 'abc'[j] + ')')); l.appendChild(el('span', null, o)); opt.appendChild(l);
      });
      r.inh.appendChild(opt);
      pruefer.push(function () { var w = opt.querySelector('input:checked'); return markiere(r.z, w && +w.value === x[2], 'abc'[x[2]] + ') ' + x[1][x[2]]); });
    });

    var t3 = teil(3, 'Ergänzen Sie die Sätze mit Wörtern aus dem Text.', 'أكمل الجمل بكلمات من النص.');
    a.luecke.forEach(function (x) {
      var r = zeile(t3); var p = el('p', 'ak-satz'); var teile = x[0].split('___');
      p.appendChild(document.createTextNode(teile[0]));
      var inp = el('input', 'ak-luecke'); inp.type = 'text'; inp.autocomplete = 'off'; inp.spellcheck = false; inp.setAttribute('aria-label', 'Lücke');
      p.appendChild(inp); p.appendChild(document.createTextNode(teile[1] || '')); r.inh.appendChild(p);
      pruefer.push(function () { var ok = x[1].some(function (l) { return norm(l) === norm(inp.value); }); return markiere(r.z, ok, x[1][0]); });
    });

    var t4 = teil(4, 'Antworten Sie in ganzen Sätzen.', 'أجب بجمل كاملة عن نفسك، ثم قارن إجابتك بالإجابة النموذجية.');
    a.offen.forEach(function (x) {
      var r = zeile(t4); r.inh.appendChild(el('p', 'ak-satz', x[0]));
      var ta = el('textarea', 'ak-offen'); ta.rows = 2; ta.setAttribute('aria-label', x[0]); r.inh.appendChild(ta);
      var k = el('button', 'ak-muster-k', 'Musterantwort · إجابة نموذجية'); k.type = 'button';
      var m = el('p', 'ak-muster', x[1]); m.hidden = true;
      k.onclick = function () { m.hidden = !m.hidden; };
      r.inh.appendChild(k); r.inh.appendChild(m);
    });

    var fuss = el('div', 'ak-pruefen');
    var kn = el('button', 's-btn gold', 'Prüfen · تحقّق من إجاباتك'); kn.type = 'button';
    var neu = el('button', 's-btn navy', 'Noch einmal · أعد المحاولة'); neu.type = 'button'; neu.hidden = true;
    var erg = el('p', 'ak-ergebnis'); erg.dir = 'rtl';
    kn.onclick = function () {
      var richtig = pruefer.map(function (f) { return f(); }).filter(Boolean).length;
      var proz = Math.round(richtig / pruefer.length * 100);
      erg.textContent = 'النتيجة: ' + richtig + ' من ' + pruefer.length + ' (' + proz + '%) · ' + (proz >= 80 ? 'ممتاز! 🎉' : proz >= 60 ? 'جيّد، راجع الأخطاء.' : 'اقرأ النص مرّة أخرى وحاول من جديد.') + ' — الجزء 4: قارن إجابتك بالإجابة النموذجية.';
      erg.className = 'ak-ergebnis ' + (proz >= 60 ? 'gut' : 'schwach');
      neu.hidden = false;
    };
    neu.onclick = function () {
      [].forEach.call(blatt.querySelectorAll('input'), function (i) { if (i.type === 'radio') i.checked = false; else i.value = ''; });
      [].forEach.call(blatt.querySelectorAll('.ak-aufgabe'), function (z) { z.classList.remove('ok', 'falsch'); var l = z.querySelector('.ak-loesung'); if (l) l.remove(); });
      erg.textContent = ''; erg.className = 'ak-ergebnis'; neu.hidden = true; blatt.scrollIntoView({ behavior: 'smooth' });
    };
    fuss.appendChild(kn); fuss.appendChild(neu); blatt.appendChild(fuss); blatt.appendChild(erg);
    ziel.appendChild(blatt);

    function markiere(z, ok, loesung) {
      z.classList.remove('ok', 'falsch'); z.classList.add(ok ? 'ok' : 'falsch');
      var alt = z.querySelector('.ak-loesung'); if (alt) alt.remove();
      if (!ok) z.querySelector('.ak-inh').appendChild(el('p', 'ak-loesung', '✓ ' + loesung));
      return ok;
    }

    // Vor / zurück
    var nav = el('nav', 'ak-weiter');
    var vor = liste.filter(function (x) { return x.n === nr - 1; })[0], nach = liste.filter(function (x) { return x.n === nr + 1; })[0];
    if (vor) { var av = el('a', 'ak-prev'); av.href = 'artikel.html?lv=' + lv + '&n=' + vor.n; av.appendChild(el('small', null, '→ المقال السابق')); var b2 = el('b', null, vor.t); b2.lang = 'de'; av.appendChild(b2); nav.appendChild(av); }
    else nav.appendChild(el('span'));
    if (nach) { var an = el('a', 'ak-next'); an.href = 'artikel.html?lv=' + lv + '&n=' + nach.n; an.appendChild(el('small', null, 'المقال التالي ←')); var b1 = el('b', null, nach.t); b1.lang = 'de'; an.appendChild(b1); nav.appendChild(an); }
    ziel.appendChild(nav);
  }
})();
