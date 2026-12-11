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

  // B2/C1: Strukturen im Text markiert als [[1|Text]] → farbig, Nummer = Eintrag in „Sprache im Text“
  var MARKE = /\[\[(\d)\|([^\]]+)\]\]/g;
  function mitMarken(ziel, s) {
    var last = 0, m; MARKE.lastIndex = 0;
    while ((m = MARKE.exec(s))) {
      if (m.index > last) ziel.appendChild(document.createTextNode(s.slice(last, m.index)));
      var mk = el('mark', 'ak-gr g' + m[1], m[2]); mk.title = 'اللغة في النص ' + m[1]; ziel.appendChild(mk);
      last = MARKE.lastIndex;
    }
    if (last < s.length) ziel.appendChild(document.createTextNode(s.slice(last)));
  }

  var ARTEN = { 'Blog': 'تدوينة', 'Forum': 'منتدى', 'Interview': 'مقابلة', 'Informationstext': 'نص معلوماتي', 'Ratgeber': 'نصائح', 'E-Mail': 'رسالة إلكترونية', 'Zeitungsartikel': 'مقال صحفي', 'Anzeige': 'إعلان', 'Brief': 'رسالة', 'Dialog': 'حوار', 'Umfrage': 'استطلاع رأي', 'Leserbrief': 'رسائل القرّاء', 'Reportage': 'تحقيق صحفي', 'Kommentar': 'مقال رأي' };

  // Sätze trennen (nicht nach Zahlen wie „1.“ und nur vor einem Großbuchstaben, „ oder einer Zahl)
  function saetze(t) {
    var res = [], last = 0, m, re = /([.!?…]+)([“"»]?)(\s+)/g;
    while ((m = re.exec(t))) {
      var ende = m.index + m[1].length + m[2].length;
      if (m[1] === '.' && /\d/.test(t.charAt(m.index - 1))) continue;
      if (!/[A-ZÄÖÜ„"\d\[]/.test(t.charAt(re.lastIndex))) continue;
      res.push(t.slice(last, ende)); last = re.lastIndex;
    }
    res.push(t.slice(last));
    return res.filter(function (x) { return x.trim(); });
  }

  // ---------- Vorlesen mit der Sprachausgabe des Browsers (Satz für Satz, aktueller Satz markiert) ----------
  var synth = window.speechSynthesis;
  function deStimmen() { return synth ? synth.getVoices().filter(function (v) { return /^de([-_]|$)/i.test(v.lang); }) : []; }
  function stimmenWaehlen() {
    var rang = function (v) { return (/natural|online|neural|premium|enhanced/i.test(v.name) ? 0 : 1) + (/de[-_]DE/i.test(v.lang) ? 0 : 0.5); };
    var vs = deStimmen().sort(function (x, y) { return rang(x) - rang(y); });
    var W = /katja|hedda|anna|petra|helena|marlene|vicki|amala|seraphina|elke|gisela|louisa|maja|tanja|ingrid|klara|female|weiblich|google deutsch/i;
    var M = /stefan|conrad|markus|yannick|hans|killian|florian|ralf|bernd|kasper|viktor|christoph|male|männlich/i;
    var ws = vs.filter(function (v) { return W.test(v.name) && !M.test(v.name); }), ms = vs.filter(function (v) { return M.test(v.name); });
    var w = ws[0] || vs[0] || null, mm = ms[0] || null;
    return {
      w: { v: w, pitch: 1 },
      w2: ws[1] ? { v: ws[1], pitch: 1 } : { v: w, pitch: 1.2 },
      m: mm ? { v: mm, pitch: 1 } : { v: w, pitch: 0.75 },
      m2: ms[1] ? { v: ms[1], pitch: 1 } : (mm ? { v: mm, pitch: 0.85 } : { v: w, pitch: 0.65 })
    };
  }
  function vorleser(spans, textBox) {
    var box = el('section', 'ak-hoeren'); box.dir = 'rtl';
    var kopf = el('div', 'ak-h-kopf');
    kopf.appendChild(el('b', null, '🎧 استمع إلى النص واقرأ معه'));
    box.appendChild(kopf);
    var leiste = el('div', 'ak-h-leiste');
    var play = el('button', 's-btn gold ak-h-play', '▶ استمع · Anhören'); play.type = 'button';
    var stop = el('button', 'ak-h-k', '⏹'); stop.type = 'button'; stop.title = 'إيقاف'; stop.disabled = true;
    var tempo = el('div', 'ak-h-tempo');
    var rate = 1;
    [['🐢 بطيء', 0.8], ['عادي', 1]].forEach(function (t) {
      var b = el('button', 'ak-h-k' + (t[1] === 1 ? ' an' : ''), t[0]); b.type = 'button';
      b.onclick = function () { rate = t[1]; [].forEach.call(tempo.children, function (x) { x.classList.remove('an'); }); b.classList.add('an'); if (laeuft) { starte(idx); } };
      tempo.appendChild(b);
    });
    var verst = el('button', 'ak-h-k', '🙈 أخفِ النص'); verst.type = 'button';
    verst.onclick = function () { var v = textBox.classList.toggle('verdeckt'); verst.textContent = v ? '👁 أظهر النص' : '🙈 أخفِ النص'; };
    leiste.appendChild(play); leiste.appendChild(stop); leiste.appendChild(tempo); leiste.appendChild(verst);
    box.appendChild(leiste);
    var info = el('p', 'ak-h-info', 'اضغط «استمع» أو اضغط على أيّ جملة لتسمعها. الجملة التي تُقرأ الآن تظهر بلون مختلف. تدريب استماع: أخفِ النص واستمع أوّلًا، ثم اقرأ.');
    box.appendChild(info);

    var laeuft = false, pause = false, idx = 0, lauf = 0, stimmen = null;
    function markiere(i) { spans.forEach(function (s, j) { s.classList.toggle('ak-jetzt', j === i); }); }
    function sichtbar(s) { var r = s.getBoundingClientRect(); if (r.top < 70 || r.bottom > window.innerHeight - 20) s.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    function zustand() {
      play.textContent = laeuft ? '⏸ إيقاف مؤقّت' : (pause ? '▶ تابِع' : '▶ استمع · Anhören');
      stop.disabled = !laeuft && !pause;
    }
    function ende() { laeuft = false; pause = false; idx = 0; markiere(-1); zustand(); }
    function starte(i) {
      if (!synth) { info.textContent = 'متصفّحك لا يدعم القراءة الصوتية. جرّب Chrome أو Edge.'; return; }
      if (!stimmen || !stimmen.w.v) stimmen = stimmenWaehlen();
      if (!stimmen.w.v && synth.getVoices().length) { info.textContent = 'لا يوجد صوت ألماني على جهازك. جرّب متصفّح Chrome أو Edge، أو افتح الصفحة من الهاتف.'; }
      lauf++; var mein = lauf;
      try { synth.cancel(); } catch (e) {}
      idx = i; laeuft = true; pause = false; zustand();
      (function weiter() {
        if (mein !== lauf) return;
        if (idx >= spans.length) { ende(); return; }
        var s = spans[idx]; markiere(idx); sichtbar(s);
        var st = stimmen[s.stimme] || stimmen.w;
        var u = new SpeechSynthesisUtterance(s.textContent.replace(/\s*[\u2192\u2190\u21d2\u279c\u2794]\s*/g, ', '));
        u.lang = st.v ? st.v.lang : 'de-DE'; if (st.v) u.voice = st.v; u.pitch = st.pitch; u.rate = rate;
        u.onend = function () { if (mein !== lauf) return; var p = s.absatzEnde ? 450 : 120; idx++; setTimeout(weiter, p); };
        u.onerror = function () { if (mein !== lauf) return; idx++; setTimeout(weiter, 60); };
        synth.speak(u);
      })();
    }
    play.onclick = function () {
      if (laeuft) { lauf++; try { synth.cancel(); } catch (e) {} laeuft = false; pause = true; zustand(); return; }
      starte(pause ? idx : 0);
    };
    stop.onclick = function () { lauf++; try { synth.cancel(); } catch (e) {} ende(); };
    spans.forEach(function (s, i) { s.title = 'اضغط لتسمع هذه الجملة'; s.onclick = function () { starte(i); }; });
    if (synth && !deStimmen().length) synth.onvoiceschanged = function () { stimmen = null; };
    window.addEventListener('pagehide', function () { lauf++; try { synth && synth.cancel(); } catch (e) {} });
    return box;
  }

  // ---------- Echte Aufnahme (blog/audio/<lv>-<nn>.mp3), falls vorhanden ----------
  function zeit(t) { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); }
  function aufnahme(datei, dauer, textBox, ersatz) {
    var box = el('section', 'ak-hoeren'); box.dir = 'rtl';
    var kopf = el('div', 'ak-h-kopf'); kopf.appendChild(el('b', null, '🎧 استمع إلى النص واقرأ معه')); box.appendChild(kopf);
    var ton = new Audio(); ton.preload = 'metadata'; ton.src = datei;
    var leiste = el('div', 'ak-h-leiste');
    var play = el('button', 's-btn gold ak-h-play', '▶ استمع · Anhören'); play.type = 'button';
    var stop = el('button', 'ak-h-k', '⏹'); stop.type = 'button'; stop.title = 'إيقاف'; stop.disabled = true;
    var tempo = el('div', 'ak-h-tempo');
    [['🐢 بطيء', 0.85], ['عادي', 1]].forEach(function (t) {
      var b = el('button', 'ak-h-k' + (t[1] === 1 ? ' an' : ''), t[0]); b.type = 'button';
      b.onclick = function () { ton.playbackRate = t[1]; [].forEach.call(tempo.children, function (x) { x.classList.remove('an'); }); b.classList.add('an'); };
      tempo.appendChild(b);
    });
    var verst = el('button', 'ak-h-k', '🙈 أخفِ النص'); verst.type = 'button';
    verst.onclick = function () { var v = textBox.classList.toggle('verdeckt'); verst.textContent = v ? '👁 أظهر النص' : '🙈 أخفِ النص'; };
    leiste.appendChild(play); leiste.appendChild(stop); leiste.appendChild(tempo); leiste.appendChild(verst);
    box.appendChild(leiste);
    var lauf = el('div', 'ak-h-lauf'); lauf.dir = 'ltr';
    var pos = el('input', 'ak-h-pos'); pos.type = 'range'; pos.min = 0; pos.max = Math.round(dauer * 10); pos.value = 0; pos.step = 1; pos.setAttribute('aria-label', 'Position');
    var anz = el('span', 'ak-h-zeit', '0:00 / ' + zeit(dauer));
    lauf.appendChild(pos); lauf.appendChild(anz); box.appendChild(lauf);
    box.appendChild(el('p', 'ak-h-info', 'تسجيل صوتي حقيقي للنص. تدريب استماع: أخفِ النص واستمع أوّلًا، ثم اقرأ.'));
    var ziehen = false;
    function zustand() { play.textContent = !ton.paused ? '⏸ إيقاف مؤقّت' : (ton.currentTime > 0 && !ton.ended ? '▶ تابِع' : '▶ استمع · Anhören'); stop.disabled = ton.paused && !(ton.currentTime > 0); }
    function zeige() { var d = isFinite(ton.duration) ? ton.duration : dauer; if (!ziehen) pos.value = Math.round(ton.currentTime * 10); pos.max = Math.round(d * 10); anz.textContent = zeit(ton.currentTime) + ' / ' + zeit(d); }
    play.onclick = function () { if (ton.paused) { var p = ton.play(); if (p && p.catch) p.catch(function () {}); } else ton.pause(); };
    stop.onclick = function () { ton.pause(); ton.currentTime = 0; zustand(); zeige(); };
    pos.oninput = function () { ziehen = true; anz.textContent = zeit(pos.value / 10) + ' / ' + zeit(isFinite(ton.duration) ? ton.duration : dauer); };
    pos.onchange = function () { ziehen = false; ton.currentTime = pos.value / 10; };
    ton.onplay = ton.onpause = zustand;
    ton.onended = function () { ton.currentTime = 0; zustand(); zeige(); };
    ton.ontimeupdate = zeige; ton.onloadedmetadata = zeige;
    ton.onerror = function () { if (box.parentNode) box.parentNode.replaceChild(ersatz(), box); };   // Datei fehlt → Sprachausgabe des Browsers
    window.addEventListener('pagehide', function () { ton.pause(); });
    return box;
  }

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
    var woerter = a.text.join(' ').replace(MARKE, '$2').split(/\s+/).filter(function (w) { return /[\wäöüÄÖÜß\d]/.test(w); }).length;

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
    if (a.art) meta.appendChild(el('span', null, '📄 ' + (ARTEN[a.art] || a.art)));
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

    // Text: jeder Satz ein <span>, damit er beim Vorlesen markiert werden kann
    var text = el('div', 'ak-text'); text.lang = 'de'; text.dir = 'ltr';
    var grundStimme = a.stimme || (a.n % 2 ? 'w' : 'm');
    var spans = [];
    a.text.forEach(function (absatz) {
      var p = el('p'), stimme = grundStimme;
      var r = absatz.match(/^((?:Herr |Frau )?[A-ZÄÖÜ][A-Za-zÄÖÜäöüß]+): ([\s\S]*)$/);
      if (r && a.rollen && a.rollen[r[1]]) { stimme = a.rollen[r[1]]; p.appendChild(el('b', 'ak-rolle', r[1] + ': ')); absatz = r[2]; p.className = 'ak-dialog'; }
      absatz.split('\n').forEach(function (z, i) {
        if (i) p.appendChild(el('br'));
        saetze(z).forEach(function (s, j) {
          if (j) p.appendChild(document.createTextNode(' '));
          var sp = el('span', 'ak-s'); mitMarken(sp, s); sp.stimme = stimme; spans.push(sp); p.appendChild(sp);
        });
      });
      if (spans.length) spans[spans.length - 1].absatzEnde = true;
      text.appendChild(p);
    });
    var tonDauer = (window.HA_BLOG_TON || {})[lv + '-' + a.n];
    ziel.appendChild(tonDauer ? aufnahme('blog/audio/' + lv + '-' + ('0' + a.n).slice(-2) + '.mp3', tonDauer, text, function () { return vorleser(spans, text); }) : vorleser(spans, text));
    ziel.appendChild(text);

    // B2/C1: Landeskunde „Deutschland entdecken“
    if (a.kultur) {
      var ku = el('section', 'ak-kultur');
      var kh = el('h2', null, '🇩🇪 ألمانيا عن قرب · Deutschland entdecken'); ku.appendChild(kh);
      if (a.kultur.titel) { var kt = el('h3', null, a.kultur.titel); kt.lang = 'de'; kt.dir = 'ltr'; ku.appendChild(kt); }
      var kd = el('p', 'ak-k-de', a.kultur.de); kd.lang = 'de'; kd.dir = 'ltr'; ku.appendChild(kd);
      ku.appendChild(el('p', 'ak-k-ar', a.kultur.ar));
      if (a.kultur.aegypten) { var ke = el('p', 'ak-k-eg'); ke.appendChild(el('b', null, '🇪🇬 وفي مصر؟ ')); ke.appendChild(document.createTextNode(a.kultur.aegypten)); ku.appendChild(ke); }
      ziel.appendChild(ku);
    }

    // B2/C1: „Sprache im Text“ – Strukturen, im Text farbig markiert
    if (a.sprache && a.sprache.length) {
      var sb = el('section', 'ak-sprache');
      sb.appendChild(el('h2', null, '🧩 اللغة في النص · Sprache im Text'));
      sb.appendChild(el('p', 'ak-sp-hinweis', 'التراكيب التالية ملوّنة في النص بالرقم نفسه. اقرأ الشرح، ثم ابحث عنها في النص.'));
      a.sprache.forEach(function (g, i) {
        var k = el('div', 'ak-sp g' + (i + 1));
        var h = el('h3'); h.appendChild(el('span', 'ak-sp-nr', String(i + 1)));
        var hn = el('span', 'ak-sp-name', g.name); hn.lang = 'de'; hn.dir = 'ltr'; h.appendChild(hn);
        h.appendChild(el('span', 'ak-sp-ar', g.ar)); k.appendChild(h);
        k.appendChild(el('p', 'ak-sp-regel', g.regel));
        (g.bsp || []).forEach(function (b) {
          var z = el('div', 'ak-sp-bsp'); var d = el('p', 'de', b[0]); d.lang = 'de'; d.dir = 'ltr'; z.appendChild(d);
          if (b[1]) z.appendChild(el('p', 'ar', b[1])); k.appendChild(z);
        });
        sb.appendChild(k);
      });
      ziel.appendChild(sb);
    }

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

    var t3 = a.sprache ? teil(3, 'Ergänzen Sie die Sätze. Achten Sie auf die Strukturen aus „Sprache im Text“.', 'أكمل الجمل. انتبه إلى التراكيب في «اللغة في النص».')
      : teil(3, 'Ergänzen Sie die Sätze mit Wörtern aus dem Text.', 'أكمل الجمل بكلمات من النص.');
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
      if (window.HA_SPRACHE && window.HA_SPRACHE.nurDe) { erg.dir = 'ltr'; erg.textContent = 'Ergebnis: ' + richtig + ' von ' + pruefer.length + ' (' + proz + ' %) · ' + (proz >= 80 ? 'Sehr gut! 🎉' : proz >= 60 ? 'Gut. Sehen Sie sich die Fehler an.' : 'Lesen Sie den Text noch einmal und versuchen Sie es erneut.') + ' – Teil 4: Vergleichen Sie Ihre Antwort mit der Musterantwort.'; erg.setAttribute('data-ar-lassen', ''); }
      else erg.textContent = 'النتيجة: ' + richtig + ' من ' + pruefer.length + ' (' + proz + '%) · ' + (proz >= 80 ? 'ممتاز! 🎉' : proz >= 60 ? 'جيّد، راجع الأخطاء.' : 'اقرأ النص مرّة أخرى وحاول من جديد.') + ' — الجزء 4: قارن إجابتك بالإجابة النموذجية.';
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
