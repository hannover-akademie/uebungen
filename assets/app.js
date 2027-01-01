/* Hannover Sprachakademie – Übungsseite
   Typen: mcq, tf, select, gap, match, order, words, write (ein Item darf mit typ den Typ des Teils überschreiben)
   Daten: data/<kurs>/k<n>.js setzt window.UEBUNG (OHNE Lösungen – erzeugt von tools/build.ps1 aus quelle/data)
   Hören: data/<kurs>/hoeren.js setzt window.HOEREN = { k1: [Teile], …, final: [Teile] }; die Teile werden vor dem Schreiben eingefügt
   Bewertung: nur auf dem Server (Apps Script): start → abgabe → korrektur. Der Browser kennt die Lösungen nicht. */
(function () {
  'use strict';
  var CFG = window.HA_CONFIG || {};
  var el = HA.el, shuffle = HA.shuffle;
  var params = new URLSearchParams(location.search);
  var kursId = (params.get('kurs') || 'a1').replace(/[^a-z0-9]/gi, '').toLowerCase();
  var kRaw = String(params.get('k') || '1').toLowerCase();
  var kap = kRaw === 'final' ? 'final' : 'k' + (parseInt(kRaw, 10) || 1);
  var app = document.getElementById('app');
  var U = null;               // Übungsdaten (ohne Lösungen)
  var state = neu();
  var KEY = 'ha2_' + kursId + '_' + kap;

  function neu() { return { name: '', answers: {}, sid: '', submitted: false, result: null, hinweise: {}, plays: {}, korr: {} }; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function load() { try { var s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && typeof s === 'object') return s; } catch (e) {} return null; }

  // ---------- Daten laden ----------
  function loadScript(src, ok, bad) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = bad; document.body.appendChild(s); }
  loadScript('data/' + kursId + '/' + kap + '.js', function () {
    U = window.UEBUNG; if (!U) return fail();
    loadScript('data/' + kursId + '/hoeren.js', function () { addHoeren(); init(); }, init);
  }, fail);
  function addHoeren() {
    var H = window.HOEREN;
    if (!H || !H[kap] || U._hoeren) return;
    var pos = -1;
    U.teile.forEach(function (t, i) { if (pos < 0 && /Schreiben/.test((t.teil || '') + ' ' + t.titel)) pos = i; });
    if (pos < 0) pos = U.teile.length;
    Array.prototype.splice.apply(U.teile, [pos, 0].concat(H[kap]));
    // Namen der echten Aufnahmen: <kurs>-<kap>-h<Teil>[-<Text>] → pruefung/audio/<name>.m4a (sonst Sprachausgabe)
    H[kap].forEach(function (t, hi) {
      var base = kursId + '-' + kap + '-h' + (hi + 1);
      if (t.audio) t._an = base;
      (t.items || []).forEach(function (it, ii) { if (it.audio) it._an = base + '-' + (ii + 1); });
    });
    U._hoeren = true;
  }
  function fail() { app.innerHTML = ''; var c = el('div', 'card'); c.appendChild(el('h2', null, 'Diese Übung gibt es noch nicht.')); c.appendChild(el('p', 'ar', 'هذا التمرين غير متاح بعد.')); var a = el('a', 'btn', 'Zur Startseite'); a.href = 'uebungen.html'; c.appendChild(a); app.appendChild(c); }

  function label() { return U.label || ('Kapitel ' + U.kapitel); }
  function full() { return U.label ? U.label + ': ' + U.titel : 'Kapitel ' + U.kapitel + ': ' + U.titel; }
  function allItems(fn) { U.teile.forEach(function (t, ti) { t.items.forEach(function (it, ii) { fn(t, it, ti, ii); }); }); }
  function totalItems() { var n = 0; allItems(function () { n++; }); return n; }
  function typOf(t, it) { return it.typ || t.typ; }

  // ---------- Start ----------
  function init() {
    document.getElementById('kursname').textContent = U.kurs + ' · ' + label();
    document.title = 'Hannover Sprachakademie – ' + U.kurs + ' ' + label();
    var old = load();
    if (old && old.name) { state = old; state.hinweise = state.hinweise || {}; state.plays = state.plays || {}; state.korr = state.korr || {}; }
    if (state.submitted && state.result) { renderExercises(); showResult(state.result, true); return; }
    if (!meinCode() && !state.konto) { renderStart(); return; }         // Anmeldung mit persönlichem Code (oder mit Konto, wenn das Abo eröffnet ist)
    if (state.submitted) { renderExercises(); abgeben(); return; }   // Abgabe wurde unterbrochen → erneut senden
    if (state.name && state.sid) { renderExercises(); return; }
    renderStart();
  }

  // persönlicher Code (vom Lehrer) – bleibt auf diesem Gerät gespeichert, bis man sich abmeldet
  function meinCode() { try { return localStorage.getItem('ha_code') || ''; } catch (e) { return ''; } }
  function meinName() { try { return localStorage.getItem('ha_name') || ''; } catch (e) { return ''; } }
  function abmelden() { try { localStorage.removeItem('ha_code'); localStorage.removeItem('ha_name'); } catch (e) {} }

  // Abo (01.01.2027): ohne Code erst fragen, ob das Abo eröffnet ist. Wenn nein, bleibt alles wie bisher (Code nötig).
  var aboS = null, mitCode = false;
  function renderStart(meldung) {
    if (!meinCode() && !mitCode && aboS === null && window.HA_ABO) {
      app.innerHTML = ''; app.appendChild(el('p', 'sub', 'Einen Moment … · لحظة من فضلك…'));
      HA_ABO.status().then(function (s) { aboS = s && s.ok ? s : false; renderStart(meldung); });
      return;
    }
    app.innerHTML = '';
    var c = el('section', 'card start');
    c.appendChild(el('p', 'sub', U.kurs));
    c.appendChild(el('h1', null, full()));
    c.appendChild(el('p', 'ar', U.titelAr ? U.titelAr + ' — ' + totalItems() + ' سؤال' : ''));
    if (U.hinweis) c.appendChild(el('p', 'lesetext', U.hinweis));
    if (U.hinweisAr) c.appendChild(el('p', 'ar', U.hinweisAr));
    if (U.kapitel === 'final' || /final/i.test(U.id || '')) c.appendChild(el('p', 'err', 'Finaltest: nur EIN Versuch. · الامتحان النهائي: محاولة واحدة فقط.'));
    var code = meinCode(), inp = null;
    if (code && meinName()) {
      c.appendChild(el('p', null, 'Angemeldet als: ' + meinName()));
      c.appendChild(el('p', 'ar', 'أنت مسجَّل باسم: ' + meinName()));
      var aus = el('button', 'small-btn', 'Nicht Sie? Abmelden · لست أنت؟ تسجيل الخروج');
      aus.onclick = function () { abmelden(); renderStart(); };
      c.appendChild(aus);
    } else if (aboS && aboS.an && !mitCode) {
      c.appendChild(el('p', null, 'Sie üben mit Ihrem Konto.'));
      c.appendChild(el('p', 'ar', 'ستتدرّب بحسابك.'));
      var mc = el('button', 'small-btn', 'Code von der Lehrkraft? · معك رمز من المحاضر؟');
      mc.onclick = function () { mitCode = true; renderStart(); };
      c.appendChild(mc);
    } else {
      c.appendChild(el('p', null, 'Ihr persönlicher Code (von Ihrer Lehrkraft):'));
      c.appendChild(el('p', 'ar', 'اكتب رمزك الشخصي الذي أعطاك إياه المحاضر (مثال: K7MQ-2QXA):'));
      inp = el('input'); inp.type = 'text'; inp.placeholder = 'XXXX-XXXX'; inp.autocomplete = 'off'; inp.maxLength = 12; inp.spellcheck = false;
      inp.style.textTransform = 'uppercase'; c.appendChild(inp);
    }
    var err = el('p', 'err', meldung || ''); c.appendChild(err);
    var row = el('div', 'row'); var b = el('button', 'btn gold', 'Los geht\'s!'); row.appendChild(b); c.appendChild(row);
    function go() {
      if (inp) {
        var cc = inp.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
        if (cc.length !== 8) { err.textContent = 'Der Code hat 8 Zeichen. · الرمز مكوَّن من 8 خانات.'; return; }
        code = cc;
      }
      b.disabled = true; err.textContent = 'Einen Moment … · لحظة من فضلك…';
      starten(code).then(function (j) {
        b.disabled = false;
        if (j.ok) {
          if (code) { try { localStorage.setItem('ha_code', code); localStorage.setItem('ha_name', j.name); } catch (e) {} }
          if (state.name !== j.name) state = neu();      // anderer Schüler → leere Übung; sonst Antworten behalten
          state.name = j.name; state.sid = j.sid; state.konto = !code; state.submitted = false; state.result = null; save(); renderExercises(); return;
        }
        if (j.fehler === 'CODE' || j.fehler === 'GESPERRT') { abmelden(); renderStart(HA.fehlerText(j)); return; }
        if (j.fehler === 'ABO' && window.HA_ABO) { app.innerHTML = ''; HA_ABO.status(true).then(function (s) { HA_ABO.paywall(app, s); }); return; }
        err.textContent = abofehler(j) || HA.fehlerText(j);
      });
    }
    b.onclick = go; if (inp) { inp.onkeydown = function (e) { if (e.key === 'Enter') go(); }; }
    app.appendChild(c); if (inp) inp.focus();
  }
  function abofehler(j) {
    if (j.fehler === 'GERAETE') return 'Ihr Abo ist schon auf 2 Geräten aktiv. · اشتراكك مفعَّل بالفعل على جهازين، وهذا هو الحد الأقصى. تواصل مع الأكاديمية لتغيير جهاز.';
    if (j.fehler === 'KONTO') return 'Bitte melden Sie sich erneut an. · سجّل الدخول مرة أخرى.';
    return '';
  }
  function starten(code) {
    var c = code || meinCode();
    var tok = window.HA_ABO ? HA_ABO.token() : Promise.resolve('');
    return tok.then(function (t) { return HA.api('start', { pruefung: U.id, v: U.v, code: c, idToken: t, geraet: HA.geraet() }, 30000); });
  }

  // ---------- Übungen ----------
  var renderers = {};

  function renderExercises() {
    HA.stopAudio();
    app.innerHTML = '';
    var head = el('section', 'card');
    head.appendChild(el('h2', null, full()));
    head.appendChild(el('p', null, 'Name: ' + state.name));
    app.appendChild(head);

    U.teile.forEach(function (t, ti) {
      var c = el('section', 'card teil'); c.id = 'teil-' + ti;
      var h = el('h2'); h.appendChild(el('span', 'badge', (t.teil || ('Übung ' + (ti + 1))))); h.appendChild(document.createTextNode(' ' + t.titel)); c.appendChild(h);
      if (t.anweisung) c.appendChild(el('p', 'anw', t.anweisung));
      if (t.anweisungAr) c.appendChild(el('p', 'ar anw-ar', t.anweisungAr));
      if (t.audio) c.appendChild(player('p' + ti, t, t, t.audioTitel || ''));
      if (t.text) c.appendChild(el('div', 'lesetext', t.text));
      var tn = 0;
      t.items.forEach(function (it, ii) {
        if (it.audio) c.appendChild(player('p' + ti + '.' + ii, t, it, it.audioTitel || ('Text ' + (++tn))));
        var box = el('div', 'item'); box.id = 'it-' + it.id;
        renderers[typOf(t, it)](box, t, it, it.id, ii);
        c.appendChild(box);
      });
      app.appendChild(c);
    });

    if (!state.submitted) {
      var bar = el('div', 'submit-bar');
      var b = el('button', 'btn gold', 'Abgeben ✓');
      b.onclick = submit; bar.appendChild(b);
      bar.appendChild(el('p', 'ar', 'عندما تنتهي من جميع التمارين، اضغط على "Abgeben".'));
      app.appendChild(bar);
    }
    updateProgress();
  }

  function setAnswer(id, v) { if (state.submitted) return; state.answers[id] = v; save(); updateProgress(); }
  function answered(id) { var v = state.answers[id]; if (v == null) return false; if (Array.isArray(v)) return v.length > 0; if (typeof v === 'object') return Object.keys(v).length > 0; return String(v).trim() !== ''; }
  function updateProgress() {
    var tot = 0, done = 0;
    allItems(function (t, it) { tot++; if (answered(it.id)) done++; });
    var p = document.getElementById('progress'); p.hidden = false;
    document.getElementById('bar').style.width = Math.round(done / tot * 100) + '%';
    document.getElementById('ptext').textContent = done + ' / ' + tot;
  }
  function qline(box, it, ii) { var q = el('div', 'q'); q.appendChild(el('span', 'num', (ii + 1) + '.')); q.appendChild(document.createTextNode(it.q || '')); box.appendChild(q); }

  function radios(box, id, options) {
    var wrap = el('div', 'opts');
    options.forEach(function (o) {
      var lab = el('label', 'opt'); var r = el('input'); r.type = 'radio'; r.name = 'r' + id; r.value = o;
      if (state.answers[id] === o) r.checked = true;
      r.onchange = function () { setAnswer(id, o); };
      lab.appendChild(r); lab.appendChild(el('span', null, o)); wrap.appendChild(lab);
    });
    box.appendChild(wrap);
  }
  renderers.mcq = function (box, t, it, id, ii) {
    qline(box, it, ii);
    if (!it._order) it._order = shuffle(it.o);
    radios(box, id, it._order);
  };
  renderers.tf = function (box, t, it, id, ii) { qline(box, it, ii); radios(box, id, ['Richtig', 'Falsch']); };

  // Satz mit ___ : select oder gap
  function sentence(box, it, ii, makeField) {
    var p = el('div', 'q sent'); p.appendChild(el('span', 'num', (ii + 1) + '.'));
    var parts = it.q.split('___');
    parts.forEach(function (part, i) {
      p.appendChild(document.createTextNode(part));
      if (i < parts.length - 1) p.appendChild(makeField());
    });
    // Zuordnungsaufgaben ohne Lücke: Auswahlfeld hinter dem Satz anzeigen
    if (parts.length === 1) { p.appendChild(document.createTextNode(' → ')); p.appendChild(makeField()); }
    box.appendChild(p);
  }
  renderers.select = function (box, t, it, id, ii) {
    sentence(box, it, ii, function () {
      var sel = el('select'); sel.appendChild(el('option', null, '…')).value = '';
      (it.o || t.o).forEach(function (o) { var op = el('option', null, o); op.value = o; sel.appendChild(op); });
      sel.value = state.answers[id] || '';
      sel.onchange = function () { setAnswer(id, sel.value); };
      return sel;
    });
  };
  renderers.gap = function (box, t, it, id, ii) {
    sentence(box, it, ii, function () {
      var inp = el('input'); inp.type = 'text'; inp.autocomplete = 'off'; inp.spellcheck = false; inp.setAttribute('autocapitalize', 'off'); inp.maxLength = 200;
      inp.value = state.answers[id] || '';
      inp.oninput = function () { setAnswer(id, inp.value); };
      return inp;
    });
  };
  renderers.match = function (box, t, it, id, ii) {
    qline(box, { q: it.q || '' }, ii);
    var cur = state.answers[id] || {};
    if (!it._right) it._right = shuffle(it.rechts);
    it.links.forEach(function (left, pi) {
      var row = el('div', 'match-row');
      row.appendChild(el('div', null, left));
      var sel = el('select'); sel.appendChild(el('option', null, '…')).value = '';
      it._right.forEach(function (r) { var op = el('option', null, r); op.value = r; sel.appendChild(op); });
      sel.value = cur[pi] || '';
      sel.onchange = function () { var a = state.answers[id] || {}; if (sel.value) a[pi] = sel.value; else delete a[pi]; setAnswer(id, a); };
      row.appendChild(sel); box.appendChild(row);
    });
  };
  renderers.order = function (box, t, it, id, ii) {
    qline(box, it, ii);
    var cur = state.answers[id];
    var lines = (cur && cur.length === it.lines.length) ? cur.slice() : shuffle(it.lines);
    var ul = el('ul', 'order-list');
    function draw() {
      ul.innerHTML = '';
      lines.forEach(function (ln, i) {
        var li = el('li'); li.appendChild(el('strong', null, (i + 1) + '.'));
        li.appendChild(el('span', 'txt', ln));
        var up = el('button', null, '▲'); up.type = 'button'; up.disabled = i === 0 || state.submitted; up.setAttribute('aria-label', 'nach oben');
        var dn = el('button', null, '▼'); dn.type = 'button'; dn.disabled = i === lines.length - 1 || state.submitted; dn.setAttribute('aria-label', 'nach unten');
        up.onclick = function () { var x = lines[i - 1]; lines[i - 1] = lines[i]; lines[i] = x; setAnswer(id, lines.slice()); draw(); };
        dn.onclick = function () { var x = lines[i + 1]; lines[i + 1] = lines[i]; lines[i] = x; setAnswer(id, lines.slice()); draw(); };
        li.appendChild(up); li.appendChild(dn); ul.appendChild(li);
      });
    }
    if (!cur) state.answers[id] = lines.slice();   // auch ohne Verschieben zählt die angezeigte Reihenfolge als Antwort
    draw(); box.appendChild(ul);
  };
  renderers.words = function (box, t, it, id, ii) {
    qline(box, it, ii);
    if (!it._tiles) it._tiles = shuffle(it.w.map(function (w, i) { return { w: w, i: i }; }));
    var chosen = [];
    (state.answers[id + '#w'] || []).forEach(function (w) {
      for (var k = 0; k < it._tiles.length; k++) { if (it._tiles[k].w === w && chosen.indexOf(k) < 0) { chosen.push(k); break; } }
    });
    var built = el('div', 'built'); var pool = el('div', 'words');
    function draw() {
      built.innerHTML = ''; pool.innerHTML = '';
      chosen.forEach(function (ti, k) {
        var b = el('button', 'word', it._tiles[ti].w); b.type = 'button'; b.disabled = state.submitted;
        b.onclick = function () { chosen.splice(k, 1); store(); draw(); };
        built.appendChild(b);
      });
      it._tiles.forEach(function (tile, ti) {
        var used = chosen.indexOf(ti) >= 0;
        var b = el('button', 'word' + (used ? ' used' : ''), tile.w); b.type = 'button'; b.disabled = used || state.submitted;
        b.onclick = function () { chosen.push(ti); store(); draw(); };
        pool.appendChild(b);
      });
    }
    function store() {
      if (state.submitted) return;
      var ws = chosen.map(function (ti) { return it._tiles[ti].w; });
      state.answers[id + '#w'] = ws;
      setAnswer(id, ws.join(' '));
    }
    draw(); box.appendChild(pool); box.appendChild(built);
    box.appendChild(el('div', 'ar wc', 'اضغط على الكلمات بالترتيب الصحيح. لإعادة كلمة إلى مكانها، اضغط عليها داخل الجملة.'));
  };
  renderers.write = function (box, t, it, id, ii) {
    qline(box, it, ii);
    var ta = el('textarea'); ta.value = state.answers[id] || ''; ta.spellcheck = false; ta.maxLength = 6000;
    var wc = el('div', 'wc');
    var warn = el('div', 'ar wc');
    var h = state.hinweise[id] = state.hinweise[id] || {};
    function count() { var n = HA.words(ta.value); wc.textContent = n + ' Wörter' + (it.min ? ' (mindestens ' + it.min + ')' : ''); }
    function hinweis() { save(); warn.textContent = (h.einfuegen || h.sprung) ? 'النسخ واللصق غير مسموح به هنا. اكتب نصك بنفسك؛ يُبلَّغ المحاضر بمحاولات اللصق.' : ''; }
    ta.oninput = function () { setAnswer(id, ta.value); count(); };
    if (!state.submitted) HA.schreibSchutz(ta, h, hinweis);
    count(); hinweis(); box.appendChild(ta); box.appendChild(wc); box.appendChild(warn);
  };

  // ---------- Hören ----------
  function player(pid, t, src, titel) {
    return HA.player({
      lines: src.audio, src: src._an && HA.audioDatei ? HA.audioDatei(src._an) : null, max: src.plays || t.plays || 2, rate: src.rate || t.rate || U.rate || 1, titel: titel,
      frei: state.submitted, transkriptKnopf: true,
      used: function () { return state.plays[pid] || 0; },
      setUsed: function (n) { state.plays[pid] = n; save(); },
      ohneTon: function () { state.ohneTon = true; save(); }
    });
  }

  // ---------- Abgabe: Bewertung auf dem Server ----------
  function submit() {
    var missing = 0;
    allItems(function (t, it) { if (!answered(it.id)) missing++; });
    if (missing > 0 && !confirm('Sie haben ' + missing + ' Aufgabe(n) noch nicht gelöst. Trotzdem abgeben?\n\nما زال هناك ' + missing + ' سؤالًا دون إجابة. هل تريد الإرسال مع ذلك؟')) return;
    if (!confirm('Jetzt abgeben? Danach können Sie nichts mehr ändern.\n\nهل تريد الإرسال الآن؟ لن تتمكن بعد ذلك من تغيير إجاباتك.')) return;
    state.submitted = true; save();
    renderExercises();
    abgeben();
  }

  function warteKarte(text, retry) {
    var old = document.getElementById('result'); if (old) old.remove();
    var c = el('section', 'card result'); c.id = 'result';
    c.appendChild(el('h2', null, 'Ihr Ergebnis'));
    var st = el('div', retry ? 'send bad' : 'send wait', text); c.appendChild(st);
    if (retry) { var b = el('button', 'small-btn', 'Erneut senden · أعد الإرسال'); b.onclick = abgeben; st.appendChild(document.createTextNode(' ')); st.appendChild(b); }
    else c.appendChild(el('div', 'spinner'));
    app.insertBefore(c, app.children[1] || null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function abgeben() {
    document.querySelectorAll('.teil input, .teil select, .teil textarea').forEach(function (x) { x.disabled = true; });
    warteKarte('Ihre Antworten werden ausgewertet … · جارٍ تقييم إجاباتك…', false);
    var p = state.sid ? Promise.resolve({ ok: true, sid: state.sid }) : starten();
    p.then(function (j) {
      if (!j.ok) return j;
      state.sid = j.sid; save();
      var antw = {};
      Object.keys(state.answers).forEach(function (k) { if (k.indexOf('#') < 0) antw[k] = state.answers[k]; });
      return HA.api('abgabe', { sid: state.sid, antworten: antw, hinweise: state.hinweise, ohneTon: !!state.ohneTon }, 60000);
    }).then(function (j) {
      if (j && (j.fehler === 'SITZUNG' || j.fehler === 'CODE' || j.fehler === 'GESPERRT')) {   // neu anmelden; die Antworten bleiben erhalten
        state.sid = ''; state.submitted = false; save(); if (j.fehler !== 'SITZUNG') abmelden(); renderStart(HA.fehlerText(j)); return;
      }
      if (j && (j.fehler === 'FINAL' || j.fehler === 'NIVEAU')) { warteKarte(HA.fehlerText(j), false); var sp = document.querySelector('.spinner'); if (sp) sp.remove(); return; }
      if (!j || !j.ok) { warteKarte('Noch nicht gesendet. ' + HA.fehlerText(j), true); return; }
      state.result = j.ergebnis; save();
      renderExercises(); showResult(state.result, false);
      kiKorrektur();
    });
  }

  // ---------- KI-Korrektur der Schreibteile (Server liest den abgegebenen Text selbst) ----------
  function kiKorrektur() {
    var offen = [];
    allItems(function (t, it) { if (typOf(t, it) === 'write' && HA.words(state.answers[it.id]) >= 3 && !(state.korr[it.id] && state.korr[it.id].ok)) offen.push(it.id); });
    offen.forEach(function (id) {
      var b = document.getElementById('it-' + id);
      if (b) { var w = el('div', 'fb korr-wait', '⏳ KI-Korrektur läuft … · جارٍ التصحيح…'); w.id = 'kw-' + id; b.appendChild(w); }
      HA.api('korrektur', { sid: state.sid, id: id }, 120000).then(function (j) {
        state.korr[id] = j && j.ok ? { ok: true, k: j.k } : { ok: false }; save();
        zeigeKorrektur(id, state.korr[id]);
      });
    });
  }
  function zeigeKorrektur(id, kk) {
    var box = document.getElementById('it-' + id); if (!box) return;
    var w = document.getElementById('kw-' + id); if (w) w.remove();
    var old = document.getElementById('ki-' + id); if (old) old.remove();
    var s;
    if (!kk || !kk.ok) { s = el('div', 'korr'); s.appendChild(el('p', 'ar', 'لم يتوفر التصحيح الآلي الآن، وسيصحّح المحاضر نصك بنفسه.')); }
    else s = HA.korrekturBox(kk.k, true);
    s.id = 'ki-' + id;
    var muster = box.querySelector('.muster'); box.insertBefore(s, muster || null);
  }

  function showResult(res, fromStorage) {
    var det = {}; (res.details || []).forEach(function (d) { det[d.id] = d; });
    allItems(function (t, it) {
      var box = document.getElementById('it-' + it.id); if (!box) return;
      var d = det[it.id] || { s: 'bad' };
      if (typOf(t, it) === 'write') {
        box.classList.add('manual');
        box.appendChild(el('div', 'fb', '✎ Wird von der Lehrkraft korrigiert. · سيصحّح المحاضر هذا الجزء.'));
        if (res.muster && res.muster[it.id]) { var m = el('div', 'muster'); m.textContent = 'Mustertext:\n' + res.muster[it.id]; box.appendChild(m); }
        return;
      }
      box.classList.add(d.s === 'ok' ? 'ok' : 'bad');
      if (d.s === 'ok') box.appendChild(el('div', 'fb', '✓ Richtig'));
      else box.appendChild(el('div', 'fb', d.l ? '✗ Richtige Lösung: ' + d.l : '✗ Falsch'));
    });
    document.querySelectorAll('.teil').forEach(function (c) { c.classList.add('locked'); });
    document.querySelectorAll('.teil input, .teil select, .teil textarea').forEach(function (x) { x.disabled = true; });

    var c = el('section', 'card result'); c.id = 'result';
    c.appendChild(el('h2', null, 'Ihr Ergebnis'));
    c.appendChild(el('div', 'score', res.punkte + ' / ' + res.max));
    var stars = res.prozent >= 90 ? '★★★' : res.prozent >= 70 ? '★★☆' : res.prozent >= 50 ? '★☆☆' : '☆☆☆';
    c.appendChild(el('div', 'stars', stars));
    var msg = res.prozent >= 90 ? 'Super! Sehr gut gemacht!' : res.prozent >= 70 ? 'Gut gemacht!' : res.prozent >= 50 ? 'Nicht schlecht – üben Sie weiter!' : 'Bitte wiederholen Sie das Kapitel.';
    c.appendChild(el('div', 'pct', res.prozent + ' % – ' + msg));
    c.appendChild(el('p', 'ar', res.loesungen ? 'الإجابات الخاطئة مميّزة باللون الأحمر، وبجانب كل منها الحل الصحيح. راجعها جيدًا.' : 'الإجابات الخاطئة مميّزة باللون الأحمر. في الامتحان النهائي لا تُعرض الحلول، ويمكنك مراجعتها مع المحاضر.'));
    c.appendChild(el('div', 'send ok', '✓ An die Lehrkraft gesendet' + (res.versuch > 1 ? ' (Versuch ' + res.versuch + ')' : '') + '. · أُرسلت إلى المحاضر.'));
    if (res.uebung) c.appendChild(el('p', 'ar', 'هذه محاولة تدريب: الدرجة المحتسبة هي درجة محاولتك الأولى فقط.'));
    var row = el('div', 'row');
    if (res.loesungen) {   // Finaltest: kein zweiter Versuch
      var again = el('button', 'btn ghost', 'Noch einmal üben'); again.onclick = function () {
        if (!confirm('Neuer Versuch nur zum Üben: Es zählt nur Ihr erster Versuch.\nمحاولة جديدة للتدريب فقط: تُحتسب محاولتك الأولى فقط.')) return;
        var n = state.name; state = neu(); state.name = n; save();
        starten().then(function (j) {
          if (j.ok) { state.sid = j.sid; save(); renderExercises(); window.scrollTo(0, 0); }
          else { abmelden(); renderStart(HA.fehlerText(j)); }
        });
      };
      row.appendChild(again);
    }
    var home = el('a', 'btn', 'Zur Startseite'); home.href = 'uebungen.html';
    row.appendChild(home); c.appendChild(row);
    var oldR = document.getElementById('result'); if (oldR) oldR.remove();
    app.insertBefore(c, app.children[1] || null);
    Object.keys(state.korr || {}).forEach(function (id) { zeigeKorrektur(id, state.korr[id]); });
    if (fromStorage) kiKorrektur();   // Seite wurde während der Korrektur geschlossen
    if (!fromStorage) window.scrollTo({ top: 0, behavior: 'smooth' });
  }
})();
