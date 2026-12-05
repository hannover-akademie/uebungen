/* Hannover Sprachakademie – Einstufungstest
   Ablauf: Start → Stufe A1 … C1 (Lesen, Hören, Sprachbausteine; weiter nur bei ≥ 60 %) → Schreiben → Ergebnis
   Bewertung NUR auf dem Server (Apps Script): start → stufe (je Stufe) → abgabe (Texte) → korrektur (je Text).
   Die Daten (data/einstufung.js) enthalten keine Lösungen. Hören: HA.player (gemeinsam.js), höchstens 2× pro Text. */
(function () {
  'use strict';
  var CFG = window.HA_CONFIG || {};
  var E = window.EINSTUFUNG;
  var el = HA.el, words = HA.words;
  var app = document.getElementById('app');
  var KEY = 'ha_einstufung_v2';
  var state = load() || neu();

  function neu() { return { phase: 'start', name: '', tel: '', sid: '', stufe: 0, answers: {}, scores: [], bestanden: 0, plays: {}, texts: {}, hinweise: {}, korr: {}, result: null }; }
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
      '1. Der Test beginnt leicht (A1) und wird Stufe für Stufe schwerer – bis C1.\n' +
      '2. Jede Stufe hat drei Teile: Lesen, Hören und Wortschatz/Grammatik.\n' +
      '3. Wenn eine Stufe zu schwer ist, endet dieser Teil automatisch. Das ist ganz normal!\n' +
      '4. Danach schreiben Sie einen oder mehrere kurze Texte.\n' +
      '5. Am Ende sehen Sie Ihr Niveau und den passenden Kurs.\n' +
      'Dauer: ca. 20–60 Minuten. Bitte benutzen Sie keine Hilfsmittel (Wörterbuch, Übersetzer).';
    c.appendChild(info);
    c.appendChild(el('p', 'ar', 'يبدأ الاختبار سهلًا (A1) ثم يزداد صعوبة مرحلةً بعد مرحلة حتى C1. في كل مرحلة: قراءة واستماع ومفردات وقواعد. إذا كانت المرحلة صعبة عليك ينتهي هذا الجزء تلقائيًا، وهذا أمر طبيعي. بعد ذلك تكتب نصًّا قصيرًا أو أكثر، ثم تظهر لك نتيجتك والدورة المناسبة لك. المدة: من 20 إلى 60 دقيقة تقريبًا. أجب وحدك من دون قاموس أو مترجم، لتكون النتيجة دقيقة.'));
    c.appendChild(el('p', 'ar', '🎧 في جزء الاستماع يُقرأ النص بصوت ألماني من جهازك، فشغّل الصوت أو استخدم السمّاعات.'));
    c.appendChild(el('p', null, 'Ihr vollständiger Name:'));
    var inp = el('input'); inp.type = 'text'; inp.placeholder = 'Vorname Nachname'; inp.autocomplete = 'name'; inp.maxLength = 80; inp.value = state.name || '';
    c.appendChild(inp);
    c.appendChild(el('p', null, 'Ihre Telefonnummer / WhatsApp (freiwillig):'));
    var tel = el('input'); tel.type = 'text'; tel.placeholder = 'z. B. 0176 12345678'; tel.autocomplete = 'tel'; tel.inputMode = 'tel'; tel.maxLength = 25; tel.value = state.tel || '';
    c.appendChild(tel);
    c.appendChild(el('p', 'ar', 'رقم الهاتف اختياري، ويساعد المحاضر على التواصل معك بشأن الدورة.'));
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
        state.phase = 'test'; save(); renderStufe();
      });
    };
    app.appendChild(c);
  }

  // ------------------------------------------------------------ Stufe
  function renderStufe() {
    HA.stopAudio();
    var si = state.stufe, st = E.stufen[si];
    progress('Stufe ' + (si + 1) + ' / ' + E.stufen.length, Math.round(si / E.stufen.length * 100));
    app.innerHTML = '';
    var head = el('section', 'card');
    head.appendChild(el('h2', null, 'Stufe ' + (si + 1) + ' von ' + E.stufen.length));
    head.appendChild(el('p', null, 'Name: ' + state.name));
    head.appendChild(el('p', 'ar', 'المرحلة ' + (si + 1) + ' من ' + E.stufen.length + ' — أجب عن جميع الأسئلة، ثم اضغط على «Weiter».'));
    app.appendChild(head);

    st.teile.forEach(function (t, ti) {
      var c = el('section', 'card teil');
      var h = el('h2'); h.appendChild(el('span', 'badge', t.bereich)); h.appendChild(document.createTextNode(' ' + t.titel)); c.appendChild(h);
      c.appendChild(el('p', 'anw', t.anweisung));
      c.appendChild(el('p', 'ar anw-ar', t.anweisungAr));
      if (t.text) c.appendChild(el('div', 'lesetext', t.text));
      if (t.lines) {
        var pid = si + '.' + ti;
        c.appendChild(HA.player({
          lines: t.lines, max: 2, rate: t.rate || 1,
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
    var b = el('button', 'btn gold', si < E.stufen.length - 1 ? 'Weiter →' : 'Weiter zum Schreiben →');
    b.onclick = function () { weiter(si, true); };
    bar.appendChild(b);
    app.appendChild(bar);
    top();
  }

  function weiter(si, fragen) {
    var st = E.stufen[si], offen = 0, antw = {};
    st.teile.forEach(function (t) { t.items.forEach(function (it) { if (!state.answers[it.id]) offen++; else antw[it.id] = state.answers[it.id]; }); });
    if (fragen && offen && !confirm(offen + ' Aufgabe(n) sind noch offen. Trotzdem weiter?\n\nما زال ' + offen + ' سؤالًا دون إجابة. هل تريد المتابعة؟')) return;
    HA.stopAudio();
    warten('Auswertung …', 'جارٍ تقييم هذه المرحلة…');
    HA.api('stufe', { sid: state.sid, stufe: si, antworten: antw }, 45000).then(function (j) {
      if (!j.ok) { fehlerKarte(j, function () { weiter(si, false); }, renderStufe); return; }
      state.scores[si] = { niveau: st.niveau, p: j.p, max: j.max };
      state.bestanden = j.bestanden;
      if (j.weiter) { state.stufe = si + 1; save(); renderStufe(); return; }
      state.phase = 'schreiben'; save(); renderSchreiben();
    });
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

  function renderErgebnis() {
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

    var tab = el('div', 'stufen');
    E.stufen.forEach(function (st, i) {
      var s = r.stufen[i];
      var row = el('div', 'stufe-row');
      row.appendChild(el('span', 'st-n', st.niveau));
      var barw = el('div', 'st-bar'); var fill = el('span');
      fill.style.width = (s ? Math.round(s.p / s.max * 100) : 0) + '%';
      if (s) fill.className = s.ok ? 'ok' : 'bad';
      barw.appendChild(fill); row.appendChild(barw);
      row.appendChild(el('span', 'st-p', s ? s.p + ' / ' + s.max : '–'));
      tab.appendChild(row);
    });
    c.appendChild(tab);
    var parts = el('p', 'teile-sum');
    parts.textContent = ['Lesen', 'Hören', 'Sprache'].map(function (k2) { var x = r.sum[k2] || [0, 0]; return (k2 === 'Sprache' ? 'Wortschatz & Grammatik' : k2) + ': ' + x[0] + '/' + x[1]; }).join('  ·  ');
    c.appendChild(parts);
    c.appendChild(el('p', 'ar', 'المستوى محسوب من أجزاء القراءة والاستماع والمفردات والقواعد. أما الكتابة فتجد تقييمها وتصحيحها في الأسفل، ويراجعها المحاضر أيضًا. الدورة المقترحة توصية أولية، يناقشها المحاضر معك عند التسجيل.'));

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
  if (state.phase === 'test') renderStufe();
  else if (state.phase === 'schreiben') renderSchreiben();
  else if (state.phase === 'auswertung') senden();
  else if (state.phase === 'fertig' && state.result) renderErgebnis();
  else renderStart();
})();
