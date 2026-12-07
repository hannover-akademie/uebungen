/* Hannover Sprachakademie – Prüfungstraining (pruefung.html), Pilot B1, 07.12.2026
   Daten: pruefung/b1.js (window.HA_PRUEFUNG). Braucht gemeinsam.js (HA.el, HA.player, HA.api, HA.korrekturBox).
   Fortschritt: localStorage ha_pr_v1 = { 'b1-l1': { best: Prozent, n: Versuche }, … } (wird mit sync.js im Konto gesichert). */
(function () {
  'use strict';
  var P = window.HA_PRUEFUNG, HA = window.HA, app = document.getElementById('app');
  if (!P || !HA || !app) return;
  var el = HA.el;
  var KEY = 'ha_pr_v1';

  // ---------- Speicher ----------
  function lesen() { try { var o = JSON.parse(localStorage.getItem(KEY) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  function merken(teil, prozent) {
    var o = lesen(), k = P.id + '-' + teil, x = o[k] && typeof o[k] === 'object' ? o[k] : {};
    x.n = (Number(x.n) || 0) + 1;
    if (prozent != null) x.best = Math.max(Number(x.best) || 0, Math.round(prozent));
    o[k] = x;
    try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {}
    if (window.HA_SYNC && HA_SYNC.jetzt) setTimeout(HA_SYNC.jetzt, 500);
  }
  function stand(teil) { var x = lesen()[P.id + '-' + teil]; return x && typeof x === 'object' ? x : null; }
  function entwurf(k, v) { try { if (v == null) return localStorage.getItem('ha_pr_txt_' + k) || ''; localStorage.setItem('ha_pr_txt_' + k, v); } catch (e) { return ''; } }

  // ---------- kleine Bausteine ----------
  function h(tag, cls, kinder) { var e = el(tag, cls); (kinder || []).forEach(function (c) { if (c == null) return; e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); }); return e; }
  // Arabischer Text: deutsche Stücke (auch mit „…“) als <bdi dir="ltr">, damit Anführungszeichen und Reihenfolge stimmen
  var LATEIN = /[„"]?[A-Za-zÄÖÜäöüß](?:[A-Za-zÄÖÜäöüß0-9 ,.!?\/…'’\-:]*[A-Za-zÄÖÜäöüß0-9!?…“"])?/g;
  function ar(tag, cls, text) {
    var e = el(tag, 'ar ' + (cls || '')); e.dir = 'rtl';
    if (text == null) return e;
    var s = String(text), pos = 0, m;
    LATEIN.lastIndex = 0;
    while ((m = LATEIN.exec(s))) {
      if (m.index > pos) e.appendChild(document.createTextNode(s.slice(pos, m.index)));
      var b = el('bdi', null, m[0]); b.dir = 'ltr'; e.appendChild(b);
      pos = m.index + m[0].length;
    }
    if (pos < s.length) e.appendChild(document.createTextNode(s.slice(pos)));
    return e;
  }
  function de(tag, cls, text) { var e = el(tag, cls, text); e.lang = 'de'; e.dir = 'ltr'; return e; }
  function knopf(text, cls, fn) { var b = el('button', 'btn ' + (cls || ''), text); b.type = 'button'; b.onclick = fn; return b; }
  function karte(titelDe, titelAr, cls) {
    var c = el('section', 'card pr-karte ' + (cls || ''));
    var k = el('div', 'pr-karte-kopf');
    if (titelAr) k.appendChild(ar('h2', null, titelAr));
    if (titelDe) k.appendChild(de('span', 'pr-karte-de', titelDe));
    c.appendChild(k); return c;
  }

  // ---------- Vorlesen (einzelne Ausdrücke) ----------
  var synth = window.speechSynthesis, stimme = null;
  function waehleStimme() {
    if (!synth) return;
    var vs = synth.getVoices().filter(function (v) { return /^de([-_]|$)/i.test(v.lang); });
    vs.sort(function (a, b) { return (/natural|online|neural|google/i.test(b.name) ? 1 : 0) - (/natural|online|neural|google/i.test(a.name) ? 1 : 0); });
    stimme = vs[0] || null;
  }
  if (synth) { waehleStimme(); synth.onvoiceschanged = waehleStimme; }
  function sprich(t, fertig, pitch) {
    if (!synth) { if (fertig) fertig(); return; }
    try { synth.cancel(); } catch (e) {}
    var u = new SpeechSynthesisUtterance(String(t).replace(/[\/…]/g, ', '));
    u.lang = stimme ? stimme.lang : 'de-DE'; if (stimme) u.voice = stimme; u.rate = 0.95; if (pitch) u.pitch = pitch;
    if (fertig) { u.onend = fertig; u.onerror = fertig; }
    synth.speak(u);
  }
  function lautKnopf(t) { var b = el('button', 'pr-laut', '🔊'); b.type = 'button'; b.title = 'Anhören · استمع'; b.onclick = function () { sprich(t); }; return b; }

  // ---------- Timer ----------
  function timer(minuten) {
    var box = el('div', 'pr-timer'), anz = el('span', 'pr-timer-zeit', minuten + ':00'), rest = minuten * 60, id = null;
    var b = knopf('⏱ Zeit starten · ابدأ الوقت', 'ghost', function () {
      if (id) { clearInterval(id); id = null; b.textContent = '⏱ Weiter · تابِع'; return; }
      b.textContent = '⏸ Pause · إيقاف مؤقت';
      id = setInterval(function () {
        rest--; var m = Math.floor(Math.max(rest, 0) / 60), s = Math.max(rest, 0) % 60;
        anz.textContent = m + ':' + (s < 10 ? '0' : '') + s;
        box.classList.toggle('knapp', rest <= 120);
        if (rest <= 0) { clearInterval(id); id = null; anz.textContent = 'Zeit ist um! · انتهى الوقت'; b.disabled = true; box.classList.add('ende'); }
      }, 1000);
    });
    box.appendChild(b); box.appendChild(anz);
    return box;
  }

  // =====================================================================
  // Startseite
  // =====================================================================
  var MODULE = [
    { m: 'Lesen', ar: 'القراءة', ic: '📖', teile: [['l1', 'Teil 1', 'Blog · Richtig/Falsch'], [null, 'Teil 2', 'Pressetexte · a/b/c'], [null, 'Teil 3', 'Anzeigen zuordnen'], [null, 'Teil 4', 'Meinungen · Ja/Nein'], [null, 'Teil 5', 'Hausordnung · a/b/c']] },
    { m: 'Hören', ar: 'الاستماع', ic: '🎧', teile: [['h1', 'Teil 1', 'Kurze Texte'], [null, 'Teil 2', 'Führung / Vortrag'], [null, 'Teil 3', 'Gespräch'], [null, 'Teil 4', 'Diskussion']] },
    { m: 'Schreiben', ar: 'الكتابة', ic: '✍️', teile: [['s1', 'Aufgabe 1', 'E-Mail an Freunde'], [null, 'Aufgabe 2', 'Meinung im Forum'], [null, 'Aufgabe 3', 'Formelle E-Mail']] },
    { m: 'Sprechen', ar: 'المحادثة', ic: '🗣️', teile: [['sp1', 'Teil 1', 'Gemeinsam planen'], [null, 'Teil 2', 'Präsentation'], [null, 'Teil 3', 'Rückmeldung + Fragen']] }
  ];
  function start() {
    app.innerHTML = '';
    var hero = el('section', 'pr-hero');
    hero.appendChild(ar('p', 'pr-hero-klein', 'التدريب على الامتحانات'));
    hero.appendChild(de('h1', null, P.titel));
    hero.appendChild(ar('p', 'pr-hero-text', 'تدريب خطوة بخطوة على كل جزء من أجزاء الامتحان: ماذا يُطلب منك، وكيف تبدأ، وكم من الوقت تحتاج، وما العبارات المناسبة، ثم تمرين بصيغة الامتحان الحقيقي مع الحل والشرح.'));
    app.appendChild(hero);

    var c = karte('Die Prüfung auf einen Blick', 'الامتحان في لمحة');
    c.appendChild(ar('p', null, P.ueberblick.ar));
    var t = el('div', 'pr-modulraster');
    P.ueberblick.module.forEach(function (m) {
      t.appendChild(h('div', 'pr-modul-kurz', [de('b', null, m.de), ar('span', null, m.ar), de('small', null, m.zeit), de('small', null, m.teile)]));
    });
    c.appendChild(t);
    var sk = el('div', 'pr-skala');
    P.ueberblick.skala.forEach(function (s, i) { sk.appendChild(h('span', 'pr-skala-' + i, [de('b', null, s[0]), de('small', null, s[1])])); });
    c.appendChild(ar('p', 'pr-klein', 'سلّم الدرجات لكل وحدة (Modul):'));
    c.appendChild(sk);
    app.appendChild(c);

    MODULE.forEach(function (M) {
      var sec = el('section', 'card pr-modul');
      sec.appendChild(h('div', 'pr-modul-kopf', [el('span', 'pr-modul-ic', M.ic), de('h2', null, M.m), ar('span', null, M.ar)]));
      var g = el('div', 'pr-teile');
      M.teile.forEach(function (T) {
        var a = el(T[0] ? 'a' : 'div', 'pr-teil' + (T[0] ? '' : ' bald'));
        if (T[0]) a.href = '#' + T[0];
        a.appendChild(de('b', null, T[1])); a.appendChild(de('span', null, T[2]));
        if (!T[0]) a.appendChild(ar('em', null, 'قريبًا'));
        else { var s = stand(T[0]); a.appendChild(el('em', 'pr-stand', s ? (s.best != null ? '✓ ' + s.best + ' %' : '✓') : 'Start ▸')); }
        g.appendChild(a);
      });
      sec.appendChild(g);
      app.appendChild(sec);
    });
    app.appendChild(ar('p', 'pr-hinweis', 'كل المهام هنا من تأليف الأكاديمية على نمط الامتحان الحقيقي، وليست أسئلة امتحان رسمية. النماذج الرسمية متاحة مجانًا على موقعي معهد جوته و ÖSD.'));
  }

  // =====================================================================
  // Teil-Seite: gemeinsame Abschnitte
  // =====================================================================
  function kopf(T) {
    var k = el('section', 'pr-teilkopf pr-f-' + T.farbe);
    k.appendChild(h('a', 'pr-zurueck', ['‹ Alle Teile · كل الأجزاء'])); k.firstChild.href = '#';
    k.appendChild(h('div', 'pr-teilkopf-t', [el('span', 'pr-teilkopf-ic', T.ic), h('div', null, [de('small', null, T.modul + ' · ' + (T.modul === 'Schreiben' ? 'Aufgabe ' : 'Teil ') + T.nr), de('h1', null, T.name), ar('p', null, T.name_ar)])]));
    var chips = el('div', 'pr-chips');
    [['⏱', T.dauer], ['📏', T.umfang], ['🏅', T.punkte]].forEach(function (c) { chips.appendChild(de('span', 'pr-chip', c[0] + ' ' + c[1])); });
    k.appendChild(chips);
    return k;
  }
  function abschnittWas(T) {
    var c = karte('Was müssen Sie tun?', '١ · ماذا يُطلب منك؟');
    c.appendChild(ar('p', 'pr-gross', T.was));
    var tb = el('table', 'pr-tab');
    tb.appendChild(h('tr', null, [de('th', null, 'Kriterium'), ar('th', null, 'المعيار'), ar('th', null, 'ماذا يُقيَّم؟'), de('th', 'pr-zahl', 'max.')]));
    T.bewertung.forEach(function (b) { tb.appendChild(h('tr', null, [de('td', 'pr-fett', b[0]), ar('td', null, b[1]), ar('td', null, b[2]), de('td', 'pr-zahl', String(b[3]))])); });
    c.appendChild(ar('h3', null, 'كيف يُقيَّم هذا الجزء؟'));
    var w = el('div', 'pr-tabwrap'); w.appendChild(tb); c.appendChild(w);
    if (T.bewertung_hinweis) c.appendChild(ar('p', 'pr-klein', T.bewertung_hinweis));
    return c;
  }
  function abschnittSchritte(T) {
    var c = karte('Schritt für Schritt', '٢ · خطوات الحل');
    var ol = el('ol', 'pr-schritte'); ol.dir = 'rtl';
    T.schritte.forEach(function (s) { ol.appendChild(h('li', null, [ar('b', null, s[0]), ar('span', null, s[1])])); });
    c.appendChild(ol);
    var z = el('div', 'pr-zeitplan');
    T.zeitplan.forEach(function (x) { z.appendChild(h('span', null, [de('b', null, x[0]), ar('small', null, x[1])])); });
    c.appendChild(ar('h3', null, '⏱ تقسيم الوقت'));
    c.appendChild(z);
    return c;
  }
  function abschnittFallen(T) {
    var c = karte('Typische Fehler', '٣ · فخاخ شائعة', 'pr-fallen');
    var ul = el('ul', 'pr-liste'); ul.dir = 'rtl';
    T.fallen.forEach(function (f) { ul.appendChild(ar('li', null, f)); });
    c.appendChild(ul);
    return c;
  }
  function abschnittRedemittel(T) {
    var c = karte('Redemittel', '٤ · العبارات المفيدة');
    T.redemittel.forEach(function (g) {
      c.appendChild(h('h3', 'pr-rm-t', [de('span', null, g.t)]));
      var tb = el('div', 'pr-rm');
      g.r.forEach(function (r) {
        tb.appendChild(h('div', 'pr-rm-z', [lautKnopf(r[0]), de('span', 'pr-rm-de', r[0]), ar('span', 'pr-rm-ar', r[1])]));
      });
      c.appendChild(tb);
    });
    return c;
  }
  // Prüfungsblatt (sieht aus wie ein Aufgabenblatt, ohne fremde Logos)
  function blatt(T, arbeitszeit) {
    var b = el('div', 'pr-blatt');
    b.appendChild(h('div', 'pr-blatt-band', [de('b', null, 'Prüfungstraining B1'), de('span', null, T.modul.toUpperCase())]));
    b.appendChild(h('p', 'pr-blatt-kopf', [de('b', null, (T.modul === 'Schreiben' ? 'Aufgabe ' : 'Teil ') + T.nr), de('span', null, arbeitszeit)]));
    return b;
  }

  // =====================================================================
  // Schreiben
  // =====================================================================
  function uebungSchreiben(T) {
    var A = T.aufgabe, c = karte('Prüfungsaufgabe', '٥ · التمرين بصيغة الامتحان');
    var b = blatt(T, 'Arbeitszeit: 20 Minuten');
    b.appendChild(de('p', 'pr-blatt-sit', A.situation));
    var ul = el('ul', 'pr-blatt-punkte'); ul.lang = 'de';
    A.punkte.forEach(function (p) { ul.appendChild(el('li', null, p)); });
    b.appendChild(ul);
    b.appendChild(de('p', 'pr-blatt-hinweis', A.hinweis));
    c.appendChild(b);
    c.appendChild(ar('p', 'pr-uebersetzung', '🌐 ' + A.situation_ar));
    c.appendChild(timer(20));

    var ta = el('textarea', 'pr-text'); ta.lang = 'de'; ta.dir = 'ltr'; ta.rows = 14; ta.spellcheck = false;
    ta.placeholder = 'Liebe Lena,\n\nwie geht es dir? …';
    ta.value = entwurf(A.key);
    var wc = el('p', 'wc');
    function zaehlen() {
      var n = HA.words(ta.value);
      wc.textContent = 'Wörter: ' + n + ' · عدد الكلمات: ' + n + (n < 60 ? ' · قليل، الهدف نحو 80' : n > 130 ? ' · طويل، 80 إلى 100 تكفي' : ' · ممتاز ✓');
      wc.className = 'wc ' + (n >= 60 && n <= 130 ? 'gut' : '');
      entwurf(A.key, ta.value);
    }
    ta.addEventListener('input', zaehlen); zaehlen();
    c.appendChild(ta); c.appendChild(wc);

    // Selbstkontrolle
    var pl = el('div', 'pr-pruefliste');
    pl.appendChild(ar('p', 'anw', '✅ راجع نصك بنفسك قبل التصحيح:'));
    A.pruefliste.forEach(function (p) { var l = el('label'); var cb = el('input'); cb.type = 'checkbox'; l.appendChild(cb); l.appendChild(de('span', null, ' ' + p)); pl.appendChild(l); });
    c.appendChild(pl);

    var aus = el('div', 'pr-ausgabe');
    var leiste = el('div', 'pr-leiste');
    var kiBtn = knopf('🤖 KI-Korrektur · صحّح نصي', 'gold', function () { kiKorrektur(T, ta.value, aus, kiBtn); });
    leiste.appendChild(kiBtn);
    leiste.appendChild(knopf('📄 Mustertext · النص النموذجي', 'ghost', function () { var m = document.getElementById('pr-muster'); if (m) { m.hidden = false; m.scrollIntoView({ behavior: 'smooth' }); } }));
    c.appendChild(leiste); c.appendChild(aus);
    return c;
  }
  function kiKorrektur(T, text, aus, btn) {
    aus.innerHTML = '';
    if (HA.words(text) < 30) { aus.appendChild(ar('p', 'pr-warn', 'اكتب نصًّا من 30 كلمة على الأقل أولًا.')); return; }
    var konto = null; try { konto = JSON.parse(localStorage.getItem('ha_konto') || 'null'); } catch (e) {}
    if (!konto || !konto.verified || !window.HA_SYNC || !HA_SYNC.token) {
      var p = ar('p', 'pr-warn', 'التصحيح الآلي متاح للمسجَّلين فقط (مجانًا). ');
      var a = el('a', null, 'سجّل الدخول أو أنشئ حسابًا'); a.href = 'konto.html?weiter=' + encodeURIComponent('pruefung.html' + location.hash);
      p.appendChild(a); aus.appendChild(p); return;
    }
    btn.disabled = true;
    var w = ar('p', 'korr-wait', '⏳ يقرأ المصحّح نصك الآن … (حتى 30 ثانية)'); aus.appendChild(w);
    HA_SYNC.token().then(function (tok) {
      return HA.api('pruefungKorrektur', { idToken: tok, aufgabe: T.aufgabe.key, text: text }, 120000);
    }).then(function (j) {
      btn.disabled = false; aus.innerHTML = '';
      if (!j || !j.ok) {
        var m = j && j.fehler === 'LIMIT' && /Tageslimit$/.test(j.message || '') ? 'وصلت إلى الحد الأقصى (8 تصحيحات كل 6 ساعات). جرّب لاحقًا، وفي الأثناء قارن نصك بالنص النموذجي.' :
          j && j.fehler === 'KONTO' ? 'انتهت صلاحية تسجيل الدخول. سجّل الدخول من جديد.' :
          j && j.fehler === 'KI' ? 'خدمة التصحيح الآلي مشغولة الآن بسبب كثرة الطلبات. نصك محفوظ، فأعد المحاولة بعد دقيقة أو دقيقتين (لم تُحسب هذه المحاولة من حدّك).' : HA.fehlerText(j);
        aus.appendChild(ar('p', 'pr-warn', m)); return;
      }
      aus.appendChild(bewertungBox(j.k));
      merken(T.id, j.k.punkte / (j.k.max || 40) * 100);
    }).catch(function () { btn.disabled = false; aus.innerHTML = ''; aus.appendChild(ar('p', 'pr-warn', 'تعذّر تسجيل الدخول. افتح صفحة الحساب ثم أعد المحاولة.')); });
  }
  function bewertungBox(K) {
    var s = el('div', 'korr pr-korr');
    s.appendChild(h('div', 'pr-korr-summe', [de('b', null, K.punkte + ' / ' + (K.max || 40)), ar('span', null, 'نقطة في هذه المهمة (من 100 لوحدة الكتابة كلها)')]));
    var P4 = [['erfuellung', 'Erfüllung', 'تنفيذ المهمة'], ['kohaerenz', 'Kohärenz', 'ترابط النص'], ['wortschatz', 'Wortschatz', 'المفردات'], ['strukturen', 'Strukturen', 'القواعد']];
    var PKT = { A: 10, B: 7.5, C: 5, D: 2.5, E: 0 }, g = el('div', 'pr-kriterien');
    P4.forEach(function (x) {
      var st = (K.stufen || {})[x[0]] || '–', bg = (K.begruendung_ar || {})[x[0]] || '';
      g.appendChild(h('div', 'pr-krit st-' + st, [h('div', 'pr-krit-kopf', [de('b', null, x[1]), ar('span', null, x[2]), de('em', null, st + ' · ' + (PKT[st] != null ? PKT[st] : '–'))]), bg ? ar('p', null, bg) : null]));
    });
    s.appendChild(g);
    if (K.inhalt_ar) s.appendChild(ar('p', null, '📋 ' + K.inhalt_ar));
    var k2 = {}; for (var k in K) if (Object.prototype.hasOwnProperty.call(K, k)) k2[k] = K[k];
    delete k2.punkte; delete k2.begruendung_ar;
    s.appendChild(HA.korrekturBox(k2, false));
    return s;
  }
  function musterSchreiben(T) {
    var M = T.muster, c = karte('Mustertext', '٦ · النص النموذجي مع الشرح');
    c.id = 'pr-muster'; c.hidden = true;
    c.appendChild(de('div', 'muster pr-musterbrief', M.text));
    c.appendChild(de('p', 'wc', 'Wörter (Anrede bis Gruß): ' + HA.words(M.text.replace(/\nAhmed$/, ''))));
    var tb = el('table', 'pr-tab');
    tb.appendChild(h('tr', null, [de('th', null, 'Teil'), de('th', null, 'Beispiel'), ar('th', null, 'لماذا هذا جيد؟')]));
    M.teile.forEach(function (x) { tb.appendChild(h('tr', null, [de('td', 'pr-fett', x[0]), de('td', null, x[1]), ar('td', null, x[2])])); });
    var w = el('div', 'pr-tabwrap'); w.appendChild(tb); c.appendChild(w);
    c.appendChild(knopf('🔊 Vorlesen · استمع', 'ghost', function () { sprich(M.text.replace(/\n+/g, ' ')); }));
    return c;
  }

  // =====================================================================
  // Lesen
  // =====================================================================
  function rfWahl(name, onChange) {
    var w = el('div', 'pr-rf'), wert = null;
    ['R', 'F'].forEach(function (v) {
      var b = el('button', 'pr-rf-b', v === 'R' ? 'Richtig' : 'Falsch'); b.type = 'button'; b.lang = 'de';
      b.onclick = function () { if (w.classList.contains('fertig')) return; wert = v; Array.prototype.forEach.call(w.children, function (x) { x.classList.toggle('an', x === b); }); if (onChange) onChange(); };
      w.appendChild(b);
    });
    w.wert = function () { return wert; };
    return w;
  }
  function abcWahl(opts, onChange) {
    var w = el('div', 'pr-abc'), wert = null;
    opts.forEach(function (o, i) {
      var b = el('button', 'pr-abc-b'); b.type = 'button'; b.lang = 'de';
      b.appendChild(el('span', 'pr-abc-l', 'abc'.charAt(i))); b.appendChild(el('span', null, o));
      b.onclick = function () { if (w.classList.contains('fertig')) return; wert = i; Array.prototype.forEach.call(w.children, function (x) { x.classList.toggle('an', x === b); }); if (onChange) onChange(); };
      w.appendChild(b);
    });
    w.wert = function () { return wert; };
    return w;
  }
  function markieren(w, richtig, loesung, istAbc) {
    w.classList.add('fertig');
    Array.prototype.forEach.call(w.children, function (x, i) {
      var v = istAbc ? i : (i === 0 ? 'R' : 'F');
      if (v === loesung) x.classList.add('loesung');
      if (x.classList.contains('an') && !richtig) x.classList.add('falsch');
    });
  }
  function ergebnisZeile(r, n, teil) {
    var p = Math.round(r / n * 100), e = el('div', 'pr-ergebnis ' + (p >= 60 ? 'gut' : 'schwach'));
    e.appendChild(de('b', null, r + ' / ' + n));
    e.appendChild(ar('span', null, p >= 80 ? 'ممتاز! أنت مستعد لهذا الجزء.' : p >= 60 ? 'جيد. اقرأ الشرح تحت الأخطاء لتعرف سببها.' : 'تحتاج إلى مزيد من التدريب. اقرأ الشرح، ثم أعد المحاولة.'));
    merken(teil, p);
    return e;
  }
  function uebungLesen(T) {
    var A = T.aufgabe, c = karte('Prüfungsaufgabe', '٥ · التمرين بصيغة الامتحان');
    var b = blatt(T, 'Arbeitszeit: 10 Minuten');
    b.appendChild(de('p', 'pr-blatt-anw', A.anweisung));
    var br = el('div', 'pr-browser');
    br.appendChild(h('div', 'pr-browser-leiste', [el('i'), el('i'), el('i'), de('span', null, 'https://www.' + A.blog.kopf.toLowerCase())]));
    br.appendChild(h('div', 'pr-blog-kopf', [de('b', null, A.blog.kopf), de('small', null, A.blog.unter)]));
    var bt = el('div', 'pr-blog-text'); bt.lang = 'de';
    bt.appendChild(el('p', 'pr-blog-datum', A.blog.datum));
    var absaetze = A.blog.text.split('\n');
    absaetze.forEach(function (a) { bt.appendChild(el('p', null, a)); });
    br.appendChild(bt); b.appendChild(br);

    var liste = el('div', 'pr-items');
    var bz = h('div', 'pr-item pr-bsp', [de('span', 'pr-nr', 'Beispiel 0'), de('span', 'pr-satz', A.beispiel.t)]);
    var bw = rfWahl(); bw.firstChild.classList.add('an'); bw.classList.add('fertig'); bz.appendChild(bw); liste.appendChild(bz);
    var ws = A.items.map(function (it) {
      var z = h('div', 'pr-item', [de('span', 'pr-nr', String(it.nr)), de('span', 'pr-satz', it.t)]);
      var w = rfWahl(); z.appendChild(w); liste.appendChild(z); z._w = w; z._it = it; return z;
    });
    b.appendChild(liste); c.appendChild(b);
    c.appendChild(timer(10));
    var aus = el('div', 'pr-ausgabe');
    var pb = knopf('✔ Prüfen · صحّح إجاباتي', 'gold', function () {
      var offen = ws.filter(function (z) { return !z._w.wert(); }).length;
      if (offen && !confirm('Noch ' + offen + ' Aufgabe(n) offen. Trotzdem prüfen?\nلم تُجب عن ' + offen + ' من الأسئلة. هل تريد التصحيح الآن؟')) return;
      var r = 0;
      ws.forEach(function (z) {
        var ok = z._w.wert() === z._it.l; if (ok) r++;
        markieren(z._w, ok, z._it.l, false);
        var erk = h('div', 'pr-erkl ' + (ok ? 'ok' : 'nein'), [de('q', null, z._it.beleg), ar('p', null, (ok ? '✓ ' : '✗ ') + z._it.ar)]);
        z.appendChild(erk);
      });
      // Belege im Text markieren (je Absatz einmal neu aufbauen, damit mehrere Markierungen erhalten bleiben)
      Array.prototype.forEach.call(bt.querySelectorAll('p'), function (p) {
        var txt = p.textContent, treffer = [];
        ws.forEach(function (z) {
          var stueck = z._it.beleg.split('…')[0].trim(), i = txt.indexOf(stueck);
          if (i >= 0) treffer.push({ i: i, n: stueck.length, nr: z._it.nr });
        });
        if (!treffer.length) return;
        treffer.sort(function (a, b) { return a.i - b.i; });
        p.textContent = ''; var pos = 0;
        treffer.forEach(function (t) {
          if (t.i < pos) return;
          p.appendChild(document.createTextNode(txt.slice(pos, t.i)));
          var mk = el('mark', null, txt.substr(t.i, t.n)); mk.appendChild(el('sup', null, String(t.nr))); mk.title = 'Aufgabe ' + t.nr; p.appendChild(mk);
          pos = t.i + t.n;
        });
        p.appendChild(document.createTextNode(txt.slice(pos)));
      });
      aus.innerHTML = ''; aus.appendChild(ergebnisZeile(r, ws.length, T.id));
      pb.disabled = true;
      aus.appendChild(knopf('↻ Noch einmal · أعد المحاولة', 'ghost', function () { zeigeTeil(T.id); }));
    });
    c.appendChild(pb); c.appendChild(aus);
    return c;
  }

  // =====================================================================
  // Hören
  // =====================================================================
  function uebungHoeren(T) {
    var A = T.aufgabe, c = karte('Prüfungsaufgabe', '٥ · التمرين بصيغة الامتحان');
    var b = blatt(T, 'Dauer: ca. 10 Minuten');
    b.appendChild(de('p', 'pr-blatt-anw', A.anweisung));
    c.appendChild(ar('p', 'pr-klein', '🎧 استخدم سماعات الأذن إن أمكن. كل نص يُسمع مرتين فقط، كما في الامتحان. بعد التصحيح يمكنك الاستماع بلا حدود وقراءة النص.'));
    var gehoert = {}, alle = [];
    A.texte.forEach(function (tx, ti) {
      var box = el('div', 'pr-hoertext');
      box.appendChild(de('h3', null, tx.titel));
      var pl = HA.player({ lines: tx.lines, max: 2, rate: 0.95, used: function () { return gehoert[ti] || 0; }, setUsed: function (n) { gehoert[ti] = n; } });
      box.appendChild(pl); box._pl = pl; box._tx = tx;
      tx.items.forEach(function (it) {
        var z = h('div', 'pr-item' + (it.typ === 'abc' ? ' pr-item-abc' : ''), [de('span', 'pr-nr', String(it.nr)), de('span', 'pr-satz', it.t)]);
        var w = it.typ === 'abc' ? abcWahl(it.o) : rfWahl(); z.appendChild(w); z._w = w; z._it = it; box.appendChild(z); alle.push(z);
      });
      b.appendChild(box);
      tx._box = box;
    });
    c.appendChild(b);
    var aus = el('div', 'pr-ausgabe');
    var pb = knopf('✔ Prüfen · صحّح إجاباتي', 'gold', function () {
      var offen = alle.filter(function (z) { return z._w.wert() == null; }).length;
      if (offen && !confirm('Noch ' + offen + ' Aufgabe(n) offen. Trotzdem prüfen?\nلم تُجب عن ' + offen + ' من الأسئلة. هل تريد التصحيح الآن؟')) return;
      HA.stopAudio();
      var r = 0;
      alle.forEach(function (z) {
        var ok = z._w.wert() === z._it.l; if (ok) r++;
        markieren(z._w, ok, z._it.l, z._it.typ === 'abc');
        z.appendChild(h('div', 'pr-erkl ' + (ok ? 'ok' : 'nein'), [ar('p', null, (ok ? '✓ ' : '✗ ') + z._it.ar)]));
      });
      A.texte.forEach(function (tx) {
        var neu = HA.player({ lines: tx.lines, frei: true, transkriptKnopf: true, rate: 0.95, used: function () { return 0; }, setUsed: function () {} });
        tx._box.replaceChild(neu, tx._box._pl); tx._box._pl = neu;
      });
      aus.innerHTML = ''; aus.appendChild(ergebnisZeile(r, alle.length, T.id));
      pb.disabled = true;
      aus.appendChild(knopf('↻ Noch einmal · أعد المحاولة', 'ghost', function () { zeigeTeil(T.id); }));
    });
    c.appendChild(pb); c.appendChild(aus);
    return c;
  }

  // =====================================================================
  // Sprechen
  // =====================================================================
  function uebungSprechen(T) {
    var A = T.aufgabe, c = karte('Prüfungsaufgabe', '٥ · التمرين بصيغة الامتحان');
    var b = blatt(T, 'Dauer: circa drei Minuten');
    b.appendChild(de('p', 'pr-blatt-sit', A.situation));
    b.appendChild(de('p', 'pr-blatt-anw', A.anweisung));
    var k = el('div', 'pr-blatt-kasten'); k.lang = 'de';
    k.appendChild(el('b', null, A.kasten));
    var ul = el('ul'); A.punkte.forEach(function (p) { ul.appendChild(el('li', null, p)); }); k.appendChild(ul);
    b.appendChild(k);
    c.appendChild(b);
    c.appendChild(ar('p', 'pr-uebersetzung', '🌐 ' + A.situation_ar));
    c.appendChild(ar('h3', null, '🕒 التحضير: اكتب ملاحظاتك'));
    var notiz = el('textarea', 'pr-text pr-notiz'); notiz.rows = 6; notiz.lang = 'de'; notiz.dir = 'ltr';
    notiz.placeholder = 'Wann/wo: Freitag, Park → billig, schönes Wetter\nWen: …\nEssen: …\nGeschenk: …\n…: …';
    notiz.value = entwurf('b1-sp1-notiz'); notiz.addEventListener('input', function () { entwurf('b1-sp1-notiz', notiz.value); });
    c.appendChild(notiz);
    c.appendChild(timer(5));
    c.appendChild(ar('p', 'pr-klein', 'في الامتحان لديك 15 دقيقة تحضير للأجزاء الثلاثة كلها، أي نحو 5 دقائق لهذا الجزء.'));

    // Rollenspiel
    var rs = el('div', 'pr-rollenspiel');
    rs.appendChild(ar('h3', null, '🎭 تدرّب على الحوار: أنت تتكلم، والكمبيوتر هو شريكك'));
    rs.appendChild(ar('p', 'pr-klein', 'اختر دورك. يقرأ الكمبيوتر جملة شريكك بصوت مسموع، ثم تقول أنت ردّك بصوت عالٍ. بعد ذلك يمكنك أن ترى الرد النموذجي وتقارن.'));
    var wahl = el('div', 'pr-leiste'), buehne = el('div', 'pr-buehne');
    ['A', 'B'].forEach(function (rolle) {
      wahl.appendChild(knopf('Ich bin ' + rolle + (rolle === 'A' ? ' (beginnt) · أنا أبدأ الحوار' : ' · أنا الطرف الثاني'), rolle === 'A' ? '' : 'ghost', function () { rollenspiel(A.dialog, rolle, buehne); }));
    });
    rs.appendChild(wahl); rs.appendChild(buehne);
    c.appendChild(rs);
    c.appendChild(aufnahme());
    return c;
  }
  function rollenspiel(D, rolle, buehne) {
    buehne.innerHTML = ''; var i = 0;
    var verlauf = el('div', 'pr-verlauf'), steuer = el('div', 'pr-leiste');
    buehne.appendChild(verlauf); buehne.appendChild(steuer);
    function blase(z, zeigen) {
      var mein = z.s === rolle;
      var bl = el('div', 'pr-blase ' + (mein ? 'ich' : 'partner'));
      bl.appendChild(de('small', null, (mein ? 'Sie (' : 'Partner (') + z.s + ') · ' + z.f));
      var t = de('p', null, z.t); if (!zeigen) t.hidden = true; bl.appendChild(t);
      verlauf.appendChild(bl); bl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      return { bl: bl, t: t };
    }
    function weiter() {
      steuer.innerHTML = '';
      if (i >= D.length) {
        steuer.appendChild(ar('p', 'pr-ergebnis gut', '👏 انتهى الحوار! أعده بالدور الآخر، ثم سجّل نفسك وقارن.'));
        merken('sp1', null); return;
      }
      var z = D[i++];
      if (z.s !== rolle) {
        var x = blase(z, true);
        x.bl.classList.add('spricht');
        sprich(z.t, function () { x.bl.classList.remove('spricht'); }, z.s === 'A' ? 1.05 : 0.9);
        steuer.appendChild(knopf('🔁 Wiederholen · أعد الجملة', 'ghost', function () { sprich(z.t); }));
        steuer.appendChild(knopf('Weiter ▸ · التالي', '', weiter));
      } else {
        var y = blase(z, false);
        y.bl.appendChild(ar('p', 'pr-dran', '🎤 دورك الآن: قل ردّك بصوت عالٍ (' + z.f + ')'));
        steuer.appendChild(knopf('👁 Musterantwort zeigen · الرد النموذجي', 'gold', function () { y.t.hidden = false; y.bl.removeChild(y.bl.lastChild); steuer.innerHTML = ''; steuer.appendChild(knopf('🔊', 'ghost', function () { sprich(z.t); })); steuer.appendChild(knopf('Weiter ▸ · التالي', '', weiter)); }));
      }
    }
    weiter();
  }
  // Eigene Stimme aufnehmen (bleibt nur im Browser, wird nirgends hochgeladen)
  function aufnahme() {
    var box = el('div', 'pr-aufnahme');
    box.appendChild(ar('h3', null, '🎙️ سجّل صوتك واستمع إليه'));
    box.appendChild(ar('p', 'pr-klein', 'التسجيل يبقى على جهازك فقط، ولا يُرسَل إلى أي مكان. تكلّم 3 دقائق كأنك في الامتحان، ثم استمع: هل تكلّمت بجمل كاملة؟ هل استخدمت عبارات الاقتراح والموافقة والرفض؟'));
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) { box.appendChild(ar('p', 'pr-warn', 'متصفحك لا يدعم التسجيل. جرّب Chrome أو Edge.')); return box; }
    var rec = null, teile = [], strom = null, sek = 0, uhr = null, anz = el('span', 'pr-timer-zeit', '0:00'), audio = el('div');
    var b = knopf('⏺ Aufnahme starten · ابدأ التسجيل', '', function () {
      if (rec && rec.state === 'recording') { rec.stop(); return; }
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
        strom = s; teile = []; sek = 0; rec = new MediaRecorder(s);
        rec.ondataavailable = function (e) { if (e.data && e.data.size) teile.push(e.data); };
        rec.onstop = function () {
          clearInterval(uhr); strom.getTracks().forEach(function (t) { t.stop(); });
          b.textContent = '⏺ Neue Aufnahme · تسجيل جديد'; box.classList.remove('laeuft');
          audio.innerHTML = ''; var au = el('audio'); au.controls = true; au.src = URL.createObjectURL(new Blob(teile, { type: rec.mimeType || 'audio/webm' })); audio.appendChild(au);
        };
        rec.start(); box.classList.add('laeuft'); b.textContent = '⏹ Stopp · إيقاف';
        uhr = setInterval(function () { sek++; anz.textContent = Math.floor(sek / 60) + ':' + (sek % 60 < 10 ? '0' : '') + (sek % 60); if (sek >= 240) rec.stop(); }, 1000);
      }).catch(function () { audio.innerHTML = ''; audio.appendChild(ar('p', 'pr-warn', 'لم يُسمح باستخدام الميكروفون. اسمح به من إعدادات المتصفح.')); });
    });
    box.appendChild(h('div', 'pr-timer', [b, anz])); box.appendChild(audio);
    return box;
  }
  function musterSprechen(T) {
    var c = karte('Mustergespräch', '٦ · الحوار النموذجي مع الشرح');
    c.appendChild(ar('p', null, 'لاحظ: كل شخص يقترح ويردّ ويسأل، وهناك رفض واحد على الأقل مع اقتراح بديل، وفي النهاية تلخيص. الكلمات بين القوسين تبيّن وظيفة كل جملة.'));
    var v = el('div', 'pr-verlauf pr-muster-dialog');
    T.aufgabe.dialog.forEach(function (z) {
      var bl = el('div', 'pr-blase ' + (z.s === 'A' ? 'ich' : 'partner'));
      bl.appendChild(h('small', null, [z.s + ' · ' + z.f + ' ', lautKnopf(z.t)]));
      bl.appendChild(de('p', null, z.t)); v.appendChild(bl);
    });
    c.appendChild(v);
    return c;
  }

  // =====================================================================
  // Routing
  // =====================================================================
  function zeigeTeil(id) {
    var T = P.teile.filter(function (t) { return t.id === id; })[0];
    if (!T) { start(); return; }
    if (HA.stopAudio) HA.stopAudio();
    app.innerHTML = '';
    app.appendChild(kopf(T));
    app.appendChild(abschnittWas(T));
    app.appendChild(abschnittSchritte(T));
    app.appendChild(abschnittFallen(T));
    app.appendChild(abschnittRedemittel(T));
    if (T.modul === 'Schreiben') { app.appendChild(uebungSchreiben(T)); app.appendChild(musterSchreiben(T)); }
    else if (T.modul === 'Lesen') app.appendChild(uebungLesen(T));
    else if (T.modul === 'Hören') app.appendChild(uebungHoeren(T));
    else if (T.modul === 'Sprechen') { app.appendChild(uebungSprechen(T)); app.appendChild(musterSprechen(T)); }
    var nav = el('div', 'pr-leiste pr-unten');
    var a = el('a', 'btn ghost', '‹ Alle Teile · كل الأجزاء'); a.href = '#'; nav.appendChild(a);
    app.appendChild(nav);
  }
  function route() {
    var id = location.hash.replace(/^#/, '');
    if (id) zeigeTeil(id); else start();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  route();
})();
