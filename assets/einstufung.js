/* Hannover Sprachakademie – Einstufungstest
   Ablauf: Start (Startstufe nach Vorkenntnissen) → Stufen A1 … C1 (je 30 Aufgaben, feste Zeit; Lesen, Hören,
   Sprachbausteine, ab A2 C-Test; bestanden ≥ 60 % → höher, sonst tiefer/Ende) → Sprechprobe (Aufnahme) → Schreiben → Ergebnis
   Bewertung NUR auf dem Server (Apps Script): start → stufe (je Stufe) → sprechen → abgabe (Texte) → korrektur (je Text).
   Die Daten (data/einstufung.js) enthalten keine Lösungen. Hören: HA.player (gemeinsam.js), höchstens 2× pro Text. */
(function () {
  'use strict';
  var CFG = window.HA_CONFIG || {};
  var E = window.EINSTUFUNG;
  var el = HA.el, words = HA.words;
  var app = document.getElementById('app');
  var KEY = 'ha_einstufung_v3';   // v3: Test Version 2 (30 Aufgaben je Stufe, Startstufe, Sprechprobe)
  var state = load() || neu();

  function neu() { return { phase: 'start', name: '', tel: '', sid: '', stufe: 0, startStufe: 0, answers: {}, scores: [], bestanden: 0, plays: {}, texts: {}, hinweise: {}, korr: {}, frist: {}, result: null }; }
  var uhr = null;   // Countdown der aktuellen Stufe
  function uhrStopp() { if (uhr) { clearInterval(uhr); uhr = null; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function load() { try { var s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.phase) return s; } catch (e) {} return null; }
  function top() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

  function progress(txt, pct) {
    var p = document.getElementById('progress'); p.hidden = false;
    document.getElementById('bar').style.width = pct + '%';
    document.getElementById('ptext').textContent = txt;
  }
  function warten(titel, ar) {
    app.innerHTML = '';
    var c = el('section', 'card start');
    c.appendChild(el('h2', null, titel)); c.appendChild(el('div', 'spinner')); c.appendChild(el('p', 'ar', ar));
    app.appendChild(c); top();
  }
  function fehlerKarte(j, nochmal, zurueck) {
    app.innerHTML = '';
    var c = el('section', 'card start');
    c.appendChild(el('h2', null, 'Das hat nicht geklappt'));
    c.appendChild(el('p', 'err', HA.fehlerText(j)));
    var row = el('div', 'row');
    var b = el('button', 'btn gold', 'Erneut versuchen · أعد المحاولة'); b.onclick = nochmal; row.appendChild(b);
    if (zurueck) { var z = el('button', 'btn ghost', 'Zurück · رجوع'); z.onclick = zurueck; row.appendChild(z); }
    c.appendChild(row); app.appendChild(c); top();
  }

  // ------------------------------------------------------------ Start
  function kursCode() { try { return localStorage.getItem('ha_kurscode') || ''; } catch (e) { return ''; } }
  function renderStart(meldung) {
    HA.stopAudio();
    app.innerHTML = '';
    var c = el('section', 'card start');
    c.appendChild(el('p', 'sub', 'Hannover Sprachakademie'));
    c.appendChild(el('h1', null, 'Einstufungstest Deutsch'));
    c.appendChild(el('p', 'ar', 'اختبار تحديد المستوى في اللغة الألمانية (من A1 إلى C1)'));
    var info = el('div', 'lesetext einst-info');
    info.textContent = 'So funktioniert der Test:\n' +
      '1. Sie beginnen auf der Stufe, die zu Ihren Vorkenntnissen passt. Jede Stufe ist schwerer als die davor – bis C1.\n' +
      '2. Jede Stufe hat 30 Aufgaben: Lesen, Hören, Sprachbausteine und einen Lückentext (C-Test). Für jede Stufe gibt es eine feste Zeit.\n' +
      '3. Ist eine Stufe zu schwer, prüft der Test die Stufe darunter oder endet. Das ist ganz normal!\n' +
      '4. Danach sprechen Sie kurz (Aufnahme mit dem Mikrofon) und schreiben einen oder mehrere kurze Texte.\n' +
      '5. Am Ende sehen Sie Ihr Niveau und den passenden Kurs.\n' +
      'Dauer: je nach Niveau etwa 1 bis 3 Stunden. Bitte benutzen Sie keine Hilfsmittel (Wörterbuch, Übersetzer).';
    c.appendChild(info);
    c.appendChild(el('p', 'ar', 'تبدأ من المرحلة المناسبة لما درسته من قبل، وكل مرحلة أصعب من التي قبلها حتى C1. في كل مرحلة 30 سؤالًا: قراءة واستماع وتراكيب لغوية ونص بكلمات ناقصة، ولكل مرحلة وقت محدّد. إذا كانت المرحلة صعبة عليك يختبرك النظام في المرحلة التي قبلها أو ينتهي هذا الجزء، وهذا أمر طبيعي. بعد ذلك تتحدّث قليلًا (تسجيل بالميكروفون) وتكتب نصًّا قصيرًا أو أكثر، ثم تظهر لك نتيجتك والدورة المناسبة لك. المدة: من ساعة إلى ثلاث ساعات تقريبًا حسب مستواك. أجب وحدك من دون قاموس أو مترجم، لتكون النتيجة دقيقة.'));
    c.appendChild(el('p', 'ar', '🎧 في جزء الاستماع ستسمع تسجيلات صوتية، فشغّل الصوت أو استخدم السمّاعات. 🎤 وفي جزء التحدّث تحتاج إلى ميكروفون (الهاتف يكفي).'));
    if (window.HA_GAST) c.appendChild(el('p', 'ar', '✨ يمكنك بدء الاختبار الآن دون حساب. ولرؤية نتيجتك في النهاية تسجّل الدخول أو تنشئ حسابًا مجانيًا في دقيقة واحدة.'));
    c.appendChild(el('p', null, 'Ihr vollständiger Name:'));
    var inp = el('input'); inp.type = 'text'; inp.placeholder = 'Vorname Nachname'; inp.autocomplete = 'name'; inp.maxLength = 80; inp.value = state.name || (window.HA_KONTO && HA_KONTO.name) || '';
    c.appendChild(inp);
    c.appendChild(el('p', null, 'Ihre Telefonnummer / WhatsApp (freiwillig):'));
    var tel = el('input'); tel.type = 'text'; tel.placeholder = 'z. B. 0176 12345678'; tel.autocomplete = 'tel'; tel.inputMode = 'tel'; tel.maxLength = 25; tel.value = state.tel || '';
    c.appendChild(tel);
    c.appendChild(el('p', 'ar', 'رقم الهاتف اختياري، ويساعد المحاضر على التواصل معك بشأن الدورة.'));
    var startWahl = state.startStufe || 0;
    if (E.start && E.start.length) {
      c.appendChild(el('p', null, 'Ihre Vorkenntnisse:'));
      c.appendChild(el('p', 'ar', 'ما الذي درسته من قبل؟ اختر بصدق، فالاختبار يبدأ من هنا.'));
      var vw = el('div', 'opts einst-start');
      E.start.forEach(function (o) {
        var lab = el('label', 'opt'); var r = el('input'); r.type = 'radio'; r.name = 'startstufe'; r.value = o.stufe;
        if (o.stufe === startWahl) r.checked = true;
        r.onchange = function () { startWahl = o.stufe; };
        var sp = el('span'); sp.appendChild(document.createTextNode(o.t)); sp.appendChild(el('small', 'ar', ' ' + o.ar));
        lab.appendChild(r); lab.appendChild(sp); vw.appendChild(lab);
      });
      c.appendChild(vw);
    }
    var err = el('p', 'err', meldung || ''); c.appendChild(err);
    var row = el('div', 'row'); var b = el('button', 'btn gold', 'Test starten'); row.appendChild(b); c.appendChild(row);
    b.onclick = function () {
      var n = inp.value.replace(/\s+/g, ' ').trim();
      if (n.length < 3 || n.indexOf(' ') < 0) { err.textContent = 'Bitte Vor- und Nachnamen schreiben. · اكتب الاسم الأول واسم العائلة.'; return; }
      var t = tel.value.replace(/[^\d+ ]/g, '').trim().slice(0, 25);
      b.disabled = true; err.textContent = 'Einen Moment … · لحظة من فضلك…';
      HA.api('start', { pruefung: 'einstufung', v: E.v, name: n, tel: t, geraet: HA.geraet(), code: kursCode() }, 30000).then(function (j) {
        b.disabled = false;
        if (!j.ok) { err.textContent = HA.fehlerText(j); return; }
        state = neu(); state.name = n; state.tel = t; state.sid = j.sid;
        state.startStufe = state.stufe = startWahl;
        state.phase = 'test'; save(); renderStufe();
      });
    };
    app.appendChild(c);
  }

  // ------------------------------------------------------------ Stufe
  // C-Test: Text mit Eingabefeldern an den Stellen [[n]]
  function cTest(t) {
    var box = el('div', 'lesetext ctest'); box.lang = 'de';
    var anfang = '';   // Wortanfang vor der Lücke: mit dem Feld zusammen, damit er nicht allein am Zeilenende steht
    String(t.text).split(/\[\[(\d+)\]\]/).forEach(function (teil, i) {
      if (i % 2 === 0) { var m = teil.match(/^([\s\S]*?)(\S*)$/); box.appendChild(document.createTextNode(m[1])); anfang = m[2]; return; }
      var it = t.items[Number(teil)], id = it.id;
      var inp = el('input', 'ct-gap'); inp.type = 'text'; inp.value = state.answers[id] || ''; inp.maxLength = 20;
      inp.setAttribute('autocomplete', 'off'); inp.setAttribute('autocorrect', 'off'); inp.setAttribute('autocapitalize', 'off'); inp.spellcheck = false;
      inp.setAttribute('aria-label', 'Lücke ' + (Number(teil) + 1));
      inp.oninput = function () { var v = inp.value.trim(); if (v) state.answers[id] = v; else delete state.answers[id]; save(); };
      var wort = el('span', 'ct-wort'); wort.appendChild(document.createTextNode(anfang)); wort.appendChild(inp); box.appendChild(wort);
      anfang = '';
    });
    if (anfang) box.appendChild(document.createTextNode(anfang));   // letztes Wort des Textes
    return box;
  }
  function uhrStart(si) {
    uhrStopp();
    var st = E.stufen[si], box = document.getElementById('einst-uhr');
    if (!st.minuten || !box) return;
    if (!state.frist[si]) { state.frist[si] = Date.now() + st.minuten * 60000; save(); }
    function tick() {
      var rest = Math.max(0, Math.round((state.frist[si] - Date.now()) / 1000));
      box.textContent = '⏱ ' + Math.floor(rest / 60) + ':' + ('0' + rest % 60).slice(-2);
      box.classList.toggle('knapp', rest <= 120);
      if (rest <= 0) { uhrStopp(); alertZeit(si); }
    }
    tick(); uhr = setInterval(tick, 1000);
  }
  function alertZeit(si) {
    var m = el('div', 'ar einst-zeit', '⏱ Die Zeit für diese Stufe ist vorbei. Ihre Antworten werden jetzt ausgewertet. · انتهى وقت هذه المرحلة، وتُرسَل إجاباتك الآن.');
    app.insertBefore(m, app.firstChild);
    setTimeout(function () { weiter(si, false); }, 1500);
  }

  function renderStufe() {
    HA.stopAudio(); uhrStopp();
    var si = state.stufe, st = E.stufen[si];
    progress('Stufe ' + st.niveau, Math.round(si / E.stufen.length * 100));
    app.innerHTML = '';
    var head = el('section', 'card');
    head.appendChild(el('h2', null, 'Stufe ' + st.niveau));
    head.appendChild(el('p', null, 'Name: ' + state.name + (st.minuten ? ' · Zeit: ' + st.minuten + ' Minuten' : '')));
    head.appendChild(el('p', 'ar', 'المرحلة ' + st.niveau + ' — أجب عن جميع الأسئلة' + (st.minuten ? ' خلال ' + st.minuten + ' دقيقة' : '') + '، ثم اضغط على «Weiter». إذا انتهى الوقت تُرسَل إجاباتك تلقائيًا.'));
    var uhrBox = el('div', 'einst-uhr'); uhrBox.id = 'einst-uhr'; uhrBox.setAttribute('aria-live', 'off');
    app.appendChild(uhrBox);
    app.appendChild(head);

    st.teile.forEach(function (t, ti) {
      var c = el('section', 'card teil');
      var h = el('h2'); h.appendChild(el('span', 'badge', t.bereich)); h.appendChild(document.createTextNode(' ' + t.titel)); c.appendChild(h);
      c.appendChild(el('p', 'anw', t.anweisung));
      c.appendChild(el('p', 'ar anw-ar', t.anweisungAr));
      if (t.typ === 'ctest') { c.appendChild(cTest(t)); app.appendChild(c); return; }
      if (t.text) c.appendChild(el('div', 'lesetext', t.text));
      if (t.lines) {
        var pid = si + '.' + ti;
        c.appendChild(HA.player({
          lines: t.lines, max: 2, rate: t.rate || 1, src: t.audio && HA.audioDatei ? HA.audioDatei(t.audio) : null,
          used: function () { return state.plays[pid] || 0; },
          setUsed: function (n) { state.plays[pid] = n; save(); },
          ohneTon: function () { state.ohneTon = true; save(); }
        }));
      }
      t.items.forEach(function (it, ii) {
        var id = it.id;
        var box = el('div', 'item');
        var q = el('div', 'q'); q.appendChild(el('span', 'num', (ii + 1) + '.')); q.appendChild(document.createTextNode(it.q)); box.appendChild(q);
        var opts = t.typ === 'tf' ? ['Richtig', 'Falsch'] : (it._o || (it._o = HA.shuffle(it.o)));
        var wrap = el('div', 'opts');
        opts.forEach(function (o) {
          var lab = el('label', 'opt'); var r = el('input'); r.type = 'radio'; r.name = 'r' + id; r.value = o;
          if (state.answers[id] === o) r.checked = true;
          r.onchange = function () { state.answers[id] = o; save(); };
          lab.appendChild(r); lab.appendChild(el('span', null, o)); wrap.appendChild(lab);
        });
        box.appendChild(wrap); c.appendChild(box);
      });
      app.appendChild(c);
    });

    var bar = el('div', 'submit-bar');
    var b = el('button', 'btn gold', 'Weiter →');
    b.onclick = function () { weiter(si, true); };
    bar.appendChild(b);
    app.appendChild(bar);
    top();
    uhrStart(si);
  }

  function weiter(si, fragen) {
    var st = E.stufen[si], offen = 0, antw = {};
    st.teile.forEach(function (t) { t.items.forEach(function (it) { if (!state.answers[it.id]) offen++; else antw[it.id] = state.answers[it.id]; }); });
    if (fragen && offen && !confirm(offen + ' Aufgabe(n) sind noch offen. Trotzdem weiter?\n\nما زال ' + offen + ' سؤالًا دون إجابة. هل تريد المتابعة؟')) return;
    HA.stopAudio(); uhrStopp();
    warten('Auswertung …', 'جارٍ تقييم هذه المرحلة…');
    HA.api('stufe', { sid: state.sid, stufe: si, antworten: antw }, 45000).then(function (j) {
      if (!j.ok) { fehlerKarte(j, function () { weiter(si, false); }, renderStufe); return; }
      state.scores[si] = { niveau: st.niveau, p: j.p, max: j.max };
      state.bestanden = j.bestanden;
      if (j.weiter && j.naechste != null) { state.stufe = j.naechste; save(); renderStufe(); return; }
      state.phase = E.sprechen ? 'sprechen' : 'schreiben'; save();
      if (E.sprechen) renderSprechen(); else renderSchreiben();
    });
  }

  // ------------------------------------------------------------ Sprechprobe (Aufnahme → Lehrkraft)
  function sprechFragen() { var b = state.bestanden || 0; return E.sprechen.fragen.filter(function (f) { return b >= f.ab; }); }
  function renderSprechen() {
    HA.stopAudio(); uhrStopp();
    progress('Sprechen', 85);
    app.innerHTML = '';
    var MAX = E.sprechen.sekunden || 180;
    var c = el('section', 'card teil');
    var h = el('h2'); h.appendChild(el('span', 'badge', 'Sprechen')); h.appendChild(document.createTextNode(' Eine kurze Sprechprobe')); c.appendChild(h);
    c.appendChild(el('p', 'anw', 'Beantworten Sie die Fragen mündlich. Drücken Sie auf „Aufnahme starten“ und sprechen Sie frei (höchstens ' + Math.round(MAX / 60) + ' Minuten). Ihre Lehrkraft hört sich die Aufnahme an.'));
    c.appendChild(el('p', 'ar anw-ar', 'أجب عن الأسئلة شفهيًّا. اضغط على «Aufnahme starten» وتحدّث بحرية (' + Math.round(MAX / 60) + ' دقائق على الأكثر). سيستمع المحاضر إلى تسجيلك. تحدّث بنفسك من دون قراءة نص مكتوب.'));
    var ul = el('ol', 'lesetext sprech-fragen'); ul.lang = 'de';
    sprechFragen().forEach(function (f) { var li = el('li'); li.appendChild(el('div', null, f.t)); li.appendChild(el('div', 'ar', f.ar)); ul.appendChild(li); });
    c.appendChild(ul);
    var info = el('p', 'sprech-info'), row = el('div', 'row'), vorschau = el('div');
    var los = el('button', 'btn gold', '● Aufnahme starten'), stopp = el('button', 'btn', '■ Stopp'), senden = el('button', 'btn gold', 'Aufnahme senden und weiter →'), ohne = el('button', 'small-btn', 'Ohne Aufnahme weiter · المتابعة دون تسجيل');
    stopp.hidden = true; senden.hidden = true;
    row.appendChild(los); row.appendChild(stopp); row.appendChild(senden);
    c.appendChild(row); c.appendChild(info); c.appendChild(vorschau); c.appendChild(ohne);
    app.appendChild(c);
    var rec = null, chunks = [], blob = null, sek = 0, tim = null, strom = null;
    function typ() { var t = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus']; for (var i = 0; i < t.length; i++) { if (window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t[i])) return t[i]; } return ''; }
    function aus() { if (tim) { clearInterval(tim); tim = null; } if (strom) { strom.getTracks().forEach(function (x) { x.stop(); }); strom = null; } }
    los.onclick = function () {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) { info.textContent = 'Ihr Browser kann leider nicht aufnehmen. · متصفحك لا يدعم التسجيل. جرّب Chrome أو افتح الصفحة من الهاتف، أو تابع دون تسجيل.'; return; }
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
        strom = s; chunks = []; blob = null; vorschau.innerHTML = ''; senden.hidden = true;
        var mt = typ(); rec = mt ? new MediaRecorder(s, { mimeType: mt, audioBitsPerSecond: 32000 }) : new MediaRecorder(s);
        rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
        rec.onstop = function () {
          aus();
          blob = new Blob(chunks, { type: (rec.mimeType || mt || 'audio/webm') });
          var a = document.createElement('audio'); a.controls = true; a.src = URL.createObjectURL(blob); vorschau.appendChild(a);
          los.textContent = '● Neu aufnehmen'; los.hidden = false; stopp.hidden = true;
          if (sek < 10) { info.textContent = 'Die Aufnahme ist zu kurz (mindestens 10 Sekunden). · التسجيل قصير جدًّا (10 ثوانٍ على الأقل).'; return; }
          info.textContent = 'Hören Sie die Aufnahme an. Sie können sie senden oder neu aufnehmen. · استمع إلى تسجيلك، ثم أرسله أو سجّل من جديد.';
          senden.hidden = false;
        };
        sek = 0; rec.start(1000); los.hidden = true; stopp.hidden = false;
        info.textContent = '🔴 Aufnahme läuft … 0:00 / ' + Math.floor(MAX / 60) + ':' + ('0' + MAX % 60).slice(-2);
        tim = setInterval(function () { sek++; info.textContent = '🔴 Aufnahme läuft … ' + Math.floor(sek / 60) + ':' + ('0' + sek % 60).slice(-2) + ' / ' + Math.floor(MAX / 60) + ':' + ('0' + MAX % 60).slice(-2); if (sek >= MAX && rec.state === 'recording') rec.stop(); }, 1000);
      }, function () { info.textContent = 'Kein Zugriff auf das Mikrofon. Bitte erlauben Sie den Zugriff im Browser. · لم يُسمح بالوصول إلى الميكروفون. اسمح به من إعدادات المتصفح ثم حاول مرة أخرى.'; });
    };
    stopp.onclick = function () { if (rec && rec.state === 'recording') rec.stop(); };
    senden.onclick = function () {
      if (!blob) return;
      senden.disabled = true; los.disabled = true; info.textContent = 'Die Aufnahme wird gesendet … · جارٍ إرسال التسجيل…';
      var fr = new FileReader();
      fr.onload = function () {
        var b64 = String(fr.result).split(',')[1] || '';
        HA.api('sprechen', { sid: state.sid, mime: blob.type, sek: sek, b64: b64 }, 120000).then(function (j) {
          if (!j.ok) { senden.disabled = false; los.disabled = false; info.textContent = HA.fehlerText(j) + ' · لم يُرسَل التسجيل. حاول مرة أخرى.'; return; }
          state.sprechen = 'ok'; state.phase = 'schreiben'; save(); renderSchreiben();
        });
      };
      fr.readAsDataURL(blob);
    };
    ohne.onclick = function () {
      if (!confirm('Ohne Sprechprobe weiter? Dann kann die Lehrkraft Ihr Sprechen nicht einschätzen.\n\nهل تريد المتابعة دون تسجيل؟ لن يتمكّن المحاضر حينها من تقييم مستواك في التحدّث.')) return;
      if (rec && rec.state === 'recording') { rec.onstop = null; rec.stop(); }
      aus(); state.sprechen = 'ohne'; state.phase = 'schreiben'; save(); renderSchreiben();
    };
    top();
  }

  // ------------------------------------------------------------ Schreiben
  function aufgaben() { var b = state.bestanden || 0; return E.schreiben.filter(function (w) { return b >= w.ab; }); }

  function renderSchreiben() {
    HA.stopAudio();
    progress('Schreiben', 90);
    app.innerHTML = '';
    var head = el('section', 'card');
    head.appendChild(el('h2', null, 'Letzter Teil: Schreiben'));
    head.appendChild(el('p', null, 'Schreiben Sie so gut, wie Sie können. Wenn eine Aufgabe zu schwer ist, lassen Sie das Feld leer.'));
    head.appendChild(el('p', 'ar', 'الجزء الأخير: الكتابة. اكتب بأفضل ما تستطيع ومن دون مترجم. إذا كانت إحدى المهام صعبة عليك، فاترك خانتها فارغة. ستُصحَّح نصوصك فورًا، وتصل كذلك إلى المحاضر.'));
    app.appendChild(head);
    aufgaben().forEach(function (w, wi) {
      var c = el('section', 'card teil');
      var h = el('h2'); h.appendChild(el('span', 'badge', 'Schreiben')); h.appendChild(document.createTextNode(' ' + w.titel.replace(/^Schreiben \d+: /, ''))); c.appendChild(h);
      c.appendChild(el('div', 'lesetext', w.aufgabe));
      c.appendChild(el('p', 'ar anw-ar', w.aufgabeAr));
      var ta = el('textarea'); ta.value = state.texts[wi] || ''; ta.spellcheck = false; ta.maxLength = 6000;
      ta.setAttribute('autocorrect', 'off'); ta.setAttribute('autocapitalize', 'sentences');
      var wc = el('div', 'wc'), warn = el('div', 'ar wc');
      var h2 = state.hinweise[wi] = state.hinweise[wi] || {};
      function count() { wc.textContent = words(ta.value) + ' Wörter (Ziel: mindestens ' + w.min + ')'; }
      function hinweis() { save(); warn.textContent = (h2.einfuegen || h2.sprung) ? 'النسخ واللصق غير مسموح به هنا. اكتب نصك بنفسك؛ يُبلَّغ المحاضر بمحاولات اللصق.' : ''; }
      ta.oninput = function () { state.texts[wi] = ta.value; save(); count(); };
      HA.schreibSchutz(ta, h2, hinweis);
      count(); hinweis(); c.appendChild(ta); c.appendChild(wc); c.appendChild(warn);
      app.appendChild(c);
    });
    var bar = el('div', 'submit-bar');
    var b = el('button', 'btn gold', 'Abgeben und Ergebnis sehen ✓');
    b.onclick = abgeben; bar.appendChild(b);
    bar.appendChild(el('p', 'ar', 'بعد الضغط لا يمكن تغيير الإجابات.'));
    app.appendChild(bar);
    top();
  }

  function abgeben() {
    var leer = aufgaben().filter(function (w, wi) { return words(state.texts[wi]) < 3; }).length;
    var msg = (leer ? leer + ' Text(e) sind leer. ' : '') + 'Jetzt abgeben?\n\n' + (leer ? 'هناك ' + leer + ' نص فارغ. ' : '') + 'هل تريد التسليم الآن؟';
    if (!confirm(msg)) return;
    state.phase = 'auswertung'; save();
    senden();
  }

  // ------------------------------------------------------------ Abgabe (Server berechnet das Ergebnis) + KI-Korrektur
  function senden() {
    progress('Auswertung', 100);
    warten('Ihre Texte werden korrigiert …', 'جارٍ تصحيح نصوصك… قد يستغرق ذلك دقيقة واحدة. لا تغلق الصفحة.');
    var texte = aufgaben().map(function (w, wi) { return String(state.texts[wi] || '').trim(); });
    HA.api('abgabe', { sid: state.sid, texte: texte, hinweise: state.hinweise, ohneTon: !!state.ohneTon }, 60000).then(function (j) {
      if (!j.ok) { fehlerKarte(j, senden); return; }
      state.result = j.ergebnis; save();
      var jobs = texte.map(function (t, wi) {
        if (words(t) < 3 || (state.korr[wi] && state.korr[wi].ok)) return Promise.resolve();
        return HA.api('korrektur', { sid: state.sid, nr: wi }, 120000).then(function (k) { state.korr[wi] = k && k.ok ? { ok: true, k: k.k } : { ok: false }; save(); });
      });
      Promise.all(jobs).then(fertig, fertig);
    });
  }
  function fertig() { state.phase = 'fertig'; save(); renderErgebnis(); }

  // ------------------------------------------------------------ Ergebnis
  var LV_AR = { 'unter A1': 'مبتدئ (لم تبلغ A1 بعد)', A1: 'A1 (مبتدئ)', A2: 'A2 (أساسي)', B1: 'B1 (متوسط)', B2: 'B2 (فوق المتوسط)', C1: 'C1 (متقدم)' };
  function kursAr(code) { return code === 'C1+' ? 'دورة تحضيرية لامتحان C1 أو دورة C2' : 'دورة ' + code; }

  // Gäste (ohne Anmeldung, siehe konto.js): Ergebnis erst nach Anmeldung; danach kehrt konto.html hierher zurück.
  function renderGesperrt() {
    HA.stopAudio();
    progress('Fertig', 100);
    app.innerHTML = '';
    var c = el('section', 'card result');
    c.appendChild(el('h2', null, '✓ Test abgeschlossen'));
    c.appendChild(el('p', 'ar', 'أحسنت، انتهيت من الاختبار، ونتيجتك جاهزة.'));
    var box = el('div', 'anmelden');
    box.appendChild(el('h3', null, '🔒 Ihr Ergebnis · نتيجتك'));
    box.appendChild(el('p', 'ar', 'سجّل الدخول أو أنشئ حسابًا مجانيًا في دقيقة واحدة، وستظهر لك نتيجتك فورًا: مستواك، والدورة المناسبة لك، وتصحيح ما كتبته. الحساب نفسه يفتح لك أيضًا كل التمارين المجانية على الموقع.'));
    var b = el('a', 'btn gold', 'Anmelden und Ergebnis sehen · سجّل الدخول وشاهد نتيجتي');
    b.href = 'konto.html?weiter=' + encodeURIComponent('einstufung.html');
    box.appendChild(b);
    box.appendChild(el('p', 'ar', 'لا تقلق: نتيجتك محفوظة على هذا الجهاز وفي الأكاديمية، فلن تحتاج إلى إعادة الاختبار.'));
    c.appendChild(box);
    app.appendChild(c);
    top();
  }

  // Kursangebot zum Ergebnis (Preise aus assets/kurse-daten.js, Buchung auf der Hauptseite)
  var BUCHEN = { A1: 'a1-beginner', A2: 'a2-elementary', B1: 'b1-intermediate', B2: 'B2', C1: 'c1-fortgeschrittene' };
  function zahl(n) { return Number(n).toLocaleString('en-US'); }
  function angebot(r) {
    var lv = r.niveau === 'unter A1' ? 'A1' : String(r.code || '').slice(0, 2);
    var teil = String(r.code || '');
    var K = (window.HA_KURSE && window.HA_KURSE.liste) || [];
    var kurs = null;
    K.forEach(function (x) { if (!kurs && (x.lv === teil || x.lv === lv)) kurs = x; });
    if (!kurs && /^(B2|C1)/.test(lv)) K.forEach(function (x) { if (!kurs && x.lv.indexOf(lv) === 0) kurs = x; });
    var box = el('div', 'anmelden');
    box.appendChild(el('h3', null, '🎁 Ihr Kursangebot · عرض التسجيل'));
    if (r.code === 'C1+' || !BUCHEN[lv] || !kurs) {
      box.appendChild(el('p', 'ar', 'مستواك متقدّم جدًّا. تواصل مع المحاضر عبر واتساب، وسيقترح عليك الدورة أو التحضير المناسب لامتحانك.'));
      return box;
    }
    var preis = kurs.preis;
    box.appendChild(el('p', 'ar', 'الدورة المناسبة لك: ' + kurs.t + ' — ' + zahl(preis) + ' جنيه مصري، شاملة المواد التعليمية.'));
    box.appendChild(el('p', 'ar', 'احجز مكانك الآن بعربون 10٪ فقط (' + zahl(Math.round(preis / 10)) + ' جنيه)، ويُخصم العربون من سعر الدورة. لا تدفع شيئًا على الموقع.'));
    box.appendChild(el('p', 'ar', 'الدراسة أونلاين في مجموعات صغيرة مع محاضر مباشر.'));
    var row = el('div', 'row');
    var bk = el('a', 'btn gold', 'Platz reservieren · احجز مكانك');
    bk.href = 'https://hannover-akademie.com/ar/booking/' + BUCHEN[lv];
    bk.target = '_blank'; bk.rel = 'noopener';
    row.appendChild(bk);
    var alle = el('a', 'btn ghost', 'كل الدورات والأسعار'); alle.href = 'kurse.html'; row.appendChild(alle);
    box.appendChild(row);
    return box;
  }

  function renderErgebnis() {
    if (!window.HA_KONTO) { renderGesperrt(); return; }
    HA.stopAudio();
    var r = state.result;
    progress('Fertig', 100);
    app.innerHTML = '';
    var c = el('section', 'card result');
    c.appendChild(el('p', 'sub', state.name));
    c.appendChild(el('h2', null, 'Ihr Ergebnis'));
    var lv = el('div', 'lvl-box');
    var a = el('div', 'lvl'); a.appendChild(el('small', null, 'Ihr Niveau · مستواك')); a.appendChild(el('strong', null, r.niveau)); a.appendChild(el('span', 'ar', LV_AR[r.niveau] || ''));
    var k = el('div', 'lvl gold'); k.appendChild(el('small', null, 'Empfohlener Kurs · الدورة المناسبة')); k.appendChild(el('strong', null, r.kurs)); k.appendChild(el('span', 'ar', kursAr(r.code)));
    lv.appendChild(a); lv.appendChild(k); c.appendChild(lv);
    if (r.niveau === 'unter A1') {
      var start = el('div', 'anmelden');
      start.appendChild(el('h3', null, '🌱 Erste Schritte · ابدأ من الصفر'));
      start.appendChild(el('p', 'ar', 'ننصحك أن تبدأ بمحاضراتنا التمهيدية المجّانية: الحروف والنطق والأرقام والتحيّة وأوّل جمل، بالصوت والصور، خطوة بخطوة. لا تحتاج إلى أيّ معرفة سابقة.'));
      var sl = el('a', 'btn', 'ابدأ المحاضرات التمهيدية'); sl.href = 'erste-schritte.html'; start.appendChild(sl);
      c.appendChild(start);
    }
    c.appendChild(angebot(r));

    var pl = el('div', 'anmelden');
    pl.appendChild(el('h3', null, '🗺️ Ihr Lernplan · خطتك اليومية'));
    pl.appendChild(el('p', 'ar', 'الآن عرفت مستواك. خذ خطة مجانية تقول لك ماذا تذاكر كل يوم، ومتى تصل إلى المستوى التالي.'));
    var pa = el('a', 'btn', 'Meinen Plan erstellen · اصنع خطتي'); pa.href = 'lernplan.html'; pl.appendChild(pa);
    c.appendChild(pl);

    var tab = el('div', 'stufen');
    E.stufen.forEach(function (st, i) {
      var s = r.stufen[i];
      var row = el('div', 'stufe-row');
      row.appendChild(el('span', 'st-n', st.niveau));
      var barw = el('div', 'st-bar'); var fill = el('span');
      var test = s && !s.angenommen;
      fill.style.width = (test ? Math.round(s.p / s.max * 100) : s && s.angenommen ? 100 : 0) + '%';
      if (s) fill.className = s.angenommen || s.ok ? 'ok' : 'bad';
      barw.appendChild(fill); row.appendChild(barw);
      row.appendChild(el('span', 'st-p', test ? s.p + ' / ' + s.max : s && s.angenommen ? '✓' : '–'));
      tab.appendChild(row);
    });
    c.appendChild(tab);
    var parts = el('p', 'teile-sum');
    parts.textContent = ['Lesen', 'Hören', 'Sprache'].map(function (k2) { var x = r.sum[k2] || [0, 0]; return (k2 === 'Sprache' ? 'Wortschatz & Grammatik' : k2) + ': ' + x[0] + '/' + x[1]; }).join('  ·  ');
    c.appendChild(parts);
    c.appendChild(el('p', 'ar', 'المستوى محسوب من أجزاء القراءة والاستماع والتراكيب اللغوية والنص ذي الكلمات الناقصة. المراحل التي قبل مرحلة البداية (✓) تُحتسب ناجحة. أما الكتابة فتجد تقييمها وتصحيحها في الأسفل، ويراجعها المحاضر أيضًا. الدورة المقترحة توصية أولية، يناقشها المحاضر معك عند التسجيل.'));
    c.appendChild(el('p', 'ar', r.audio ? '🎤 وصل تسجيلك الصوتي إلى المحاضر، وسيستمع إليه ليقيّم مستواك في التحدّث.' : '🎤 لم تُرسل تسجيلًا صوتيًّا، لذلك سيقيّم المحاضر مستواك في التحدّث في أول لقاء.'));

    var reg = el('div', 'anmelden');
    reg.appendChild(el('h3', null, 'Jetzt für den Kurs anmelden'));
    reg.appendChild(el('p', 'ar', 'هل تريد التسجيل في الدورة المناسبة لمستواك؟ اضغط على الزر، وأرسل الرسالة الجاهزة إلى المحاضر عبر واتساب.'));
    if (CFG.whatsapp) {
      var txt = 'Hallo! Ich bin ' + state.name + '. Ich habe den Einstufungstest gemacht.\n' +
        'Mein Niveau: ' + r.niveau + '\nEmpfohlener Kurs: ' + r.kurs + '\n' +
        'Ich möchte mich gern für einen Deutschkurs anmelden.\n\n' +
        'مرحبًا، أنا ' + state.name + '. أنهيتُ اختبار تحديد المستوى، وأرغب في التسجيل في دورة اللغة الألمانية.';
      var wa = el('a', 'btn wa', '💬 Anmelden per WhatsApp');
      wa.href = 'https://wa.me/' + String(CFG.whatsapp).replace(/\D/g, '') + '?text=' + encodeURIComponent(txt);
      wa.target = '_blank'; wa.rel = 'noopener';
      reg.appendChild(wa);
    }
    if (CFG.anmeldeUrl) { var f = el('a', 'btn ghost', 'Anmeldeformular öffnen'); f.href = CFG.anmeldeUrl; f.target = '_blank'; f.rel = 'noopener'; reg.appendChild(f); }
    c.appendChild(reg);
    c.appendChild(el('div', 'send ok', '✓ Ihr Ergebnis wurde an die Akademie gesendet. · أُرسلت نتيجتك إلى الأكاديمية.'));
    app.appendChild(c);

    aufgaben().forEach(function (w, wi) {
      var text = String(state.texts[wi] || '').trim();
      var s = el('section', 'card teil');
      var h = el('h2'); h.appendChild(el('span', 'badge', 'Schreiben')); h.appendChild(document.createTextNode(' ' + w.titel.replace(/^Schreiben \d+: /, ''))); s.appendChild(h);
      if (words(text) < 3) { s.appendChild(el('p', 'ar', 'لم تكتب نصًّا في هذه المهمة.')); app.appendChild(s); return; }
      s.appendChild(el('p', 'anw', 'Ihr Text:'));
      s.appendChild(el('div', 'lesetext', text));
      var kk = state.korr[wi];
      if (!kk || !kk.ok) {
        s.appendChild(el('p', 'ar', 'لم يتوفر التصحيح الفوري الآن. سيصحّح المحاضر نصك بنفسه، فقد وصله.'));
        var again = el('button', 'small-btn', 'Korrektur erneut versuchen · أعد محاولة التصحيح');
        again.onclick = function () {
          again.disabled = true;
          HA.api('korrektur', { sid: state.sid, nr: wi }, 120000).then(function (k2) { state.korr[wi] = k2 && k2.ok ? { ok: true, k: k2.k } : { ok: false }; save(); renderErgebnis(); });
        };
        s.appendChild(again);
        app.appendChild(s); return;
      }
      s.appendChild(HA.korrekturBox(kk.k, false));
      app.appendChild(s);
    });

    var end = el('div', 'row');
    var home = el('a', 'btn ghost', 'Zur Startseite'); home.href = 'uebungen.html';
    var re = el('button', 'small-btn', 'Test neu beginnen'); re.onclick = function () {
      if (!confirm('Den Test wirklich neu beginnen? Ihr Ergebnis wird auf diesem Gerät gelöscht.\nهل تريد فعلًا بدء الاختبار من جديد؟')) return;
      state = neu(); save(); renderStart();
    };
    end.appendChild(home); end.appendChild(re); app.appendChild(end);
    top();
  }

  // ------------------------------------------------------------ Start
  if (!E) { app.textContent = 'Fehler: Testdaten fehlen.'; return; }
  if (state.phase === 'test' && E.stufen[state.stufe]) renderStufe();
  else if (state.phase === 'sprechen' && E.sprechen) renderSprechen();
  else if (state.phase === 'schreiben') renderSchreiben();
  else if (state.phase === 'auswertung') senden();
  else if (state.phase === 'fertig' && state.result) renderErgebnis();
  else renderStart();
})();
