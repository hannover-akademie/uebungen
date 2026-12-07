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
  var synth = window.speechSynthesis, stimme = null, mann = null;
  var MANN = /stefan|conrad|markus|yannick|hans|killian|florian|ralf|bernd|kasper|viktor|christoph|jonas|jan\b|male|männlich/i;
  function waehleStimme() {
    if (!synth) return;
    var vs = synth.getVoices().filter(function (v) { return /^de[-_]DE/i.test(v.lang); });
    if (!vs.length) vs = synth.getVoices().filter(function (v) { return /^de([-_]|$)/i.test(v.lang); });
    vs.sort(function (a, b) { return (/natural|online|neural|google/i.test(b.name) ? 1 : 0) - (/natural|online|neural|google/i.test(a.name) ? 1 : 0); });
    stimme = vs.filter(function (v) { return !MANN.test(v.name); })[0] || vs[0] || null;
    mann = vs.filter(function (v) { return MANN.test(v.name); })[0] || null;
  }
  if (synth) { waehleStimme(); synth.onvoiceschanged = waehleStimme; }
  // geschlecht: 'm' = Männerstimme (wenn vorhanden, sonst tiefer), sonst Frauenstimme
  function sprich(t, fertig, geschlecht) {
    if (!synth) { if (fertig) fertig(); return; }
    try { synth.cancel(); } catch (e) {}
    var u = new SpeechSynthesisUtterance(String(t).replace(/[\/…]/g, ', '));
    var v = geschlecht === 'm' ? (mann || stimme) : stimme;
    u.lang = v ? v.lang : 'de-DE'; if (v) u.voice = v; u.rate = 0.95;
    if (geschlecht === 'm' && !mann) u.pitch = 0.75;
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
    { m: 'Lesen', ar: 'القراءة', ic: '📖', teile: [['l1', 'Teil 1', 'Blog · Richtig/Falsch'], ['l2', 'Teil 2', 'Pressetexte · a/b/c'], ['l3', 'Teil 3', 'Anzeigen zuordnen'], ['l4', 'Teil 4', 'Meinungen · Ja/Nein'], ['l5', 'Teil 5', 'Benutzungsordnung · a/b/c']] },
    { m: 'Hören', ar: 'الاستماع', ic: '🎧', teile: [['h1', 'Teil 1', 'Kurze Texte'], ['h2', 'Teil 2', 'Führung / Vortrag'], ['h3', 'Teil 3', 'Gespräch'], ['h4', 'Teil 4', 'Diskussion']] },
    { m: 'Schreiben', ar: 'الكتابة', ic: '✍️', teile: [['s1', 'Aufgabe 1', 'E-Mail an Freunde'], ['s2', 'Aufgabe 2', 'Meinung im Forum'], ['s3', 'Aufgabe 3', 'Formelle E-Mail']] },
    { m: 'Sprechen', ar: 'المحادثة', ic: '🗣️', teile: [['sp1', 'Teil 1', 'Gemeinsam planen'], ['sp2', 'Teil 2', 'Präsentation'], ['sp3', 'Teil 3', 'Rückmeldung + Fragen']] }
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
    var min = A.minuten || 20, ziel = A.woerter || 80, unten = Math.round(ziel * 0.75), oben = Math.round(ziel * 1.6);
    var b = blatt(T, 'Arbeitszeit: ' + min + ' Minuten');
    A.situation.split('\n').forEach(function (p) { b.appendChild(de('p', 'pr-blatt-sit', p)); });
    if (A.forum) b.appendChild(forumBox(A.forum));
    if (A.auftrag) b.appendChild(de('p', 'pr-blatt-anw', A.auftrag));
    if (A.punkte) {
      var ul = el('ul', 'pr-blatt-punkte'); ul.lang = 'de';
      A.punkte.forEach(function (p) { ul.appendChild(el('li', null, p)); });
      b.appendChild(ul);
    }
    A.hinweis.split('\n').forEach(function (p) { b.appendChild(de('p', 'pr-blatt-hinweis', p)); });
    c.appendChild(b);
    c.appendChild(ar('p', 'pr-uebersetzung', '🌐 ' + A.situation_ar));
    c.appendChild(timer(min));

    var ta = el('textarea', 'pr-text'); ta.lang = 'de'; ta.dir = 'ltr'; ta.rows = ziel < 60 ? 10 : 14; ta.spellcheck = false;
    ta.placeholder = A.placeholder || 'Liebe Lena,\n\nwie geht es dir? …';
    ta.value = entwurf(A.key);
    var wc = el('p', 'wc');
    function zaehlen() {
      var n = HA.words(ta.value);
      wc.textContent = 'Wörter: ' + n + ' · عدد الكلمات: ' + n + (n < unten ? ' · قليل، الهدف نحو ' + ziel : n > oben ? ' · طويل، ' + ziel + ' إلى ' + Math.round(ziel * 1.25) + ' تكفي' : ' · ممتاز ✓');
      wc.className = 'wc ' + (n >= unten && n <= oben ? 'gut' : '');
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
  // Gästebuch / Forum (Schreiben Aufgabe 2)
  function forumBox(F) {
    var br = el('div', 'pr-browser pr-forum');
    br.appendChild(h('div', 'pr-browser-leiste', [el('i'), el('i'), el('i'), de('span', null, F.seite)]));
    br.appendChild(h('div', 'pr-blog-kopf', [de('b', null, F.titel)]));
    br.appendChild(h('div', 'pr-forum-eintrag', [h('div', 'pr-forum-meta', [de('b', null, F.name), de('span', null, F.datum)]), de('p', null, F.text)]));
    if (F.naechstes) br.appendChild(h('div', 'pr-forum-eintrag pr-forum-leer', [h('div', 'pr-forum-meta', [de('b', null, 'Sie'), de('span', null, F.naechstes)]), de('p', null, '…')]));
    return br;
  }
  function kiKorrektur(T, text, aus, btn) {
    aus.innerHTML = '';
    var mindest = Math.min(30, Math.round((T.aufgabe.woerter || 80) / 2));
    if (HA.words(text) < mindest) { aus.appendChild(ar('p', 'pr-warn', 'اكتب نصًّا من ' + mindest + ' كلمة على الأقل أولًا.')); return; }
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
      var bx = bewertungBox(j.k, T);
      aus.appendChild(bx);
      merken(T.id, bx._punkte / bx._max * 100);
    }).catch(function () { btn.disabled = false; aus.innerHTML = ''; aus.appendChild(ar('p', 'pr-warn', 'تعذّر تسجيل الدخول. افتح صفحة الحساب ثم أعد المحاولة.')); });
  }
  // Punkte werden hier aus den Stufen und den Gewichten des Teils berechnet (A = 100 %, B = 75 %, C = 50 %, D = 25 %, E = 0)
  function bewertungBox(K, T) {
    var s = el('div', 'korr pr-korr');
    var KEYS = ['erfuellung', 'kohaerenz', 'wortschatz', 'strukturen'];
    var FAK = { A: 1, B: 0.75, C: 0.5, D: 0.25, E: 0 }, g = el('div', 'pr-kriterien'), summe = 0, max = 0;
    T.bewertung.forEach(function (b, i) {
      var key = KEYS[i], st = (K.stufen || {})[key] || '–', bg = (K.begruendung_ar || {})[key] || '';
      var p = FAK[st] != null ? Math.round(b[3] * FAK[st] * 10) / 10 : null;
      summe += p || 0; max += b[3];
      g.appendChild(h('div', 'pr-krit st-' + st, [h('div', 'pr-krit-kopf', [de('b', null, b[0]), ar('span', null, b[1]), de('em', null, st + ' · ' + (p != null ? String(p).replace('.', ',') : '–') + ' / ' + b[3])]), bg ? ar('p', null, bg) : null]));
    });
    if ((K.stufen || {}).erfuellung === 'E') summe = 0;
    summe = Math.round(summe * 10) / 10;
    s._punkte = summe; s._max = max;
    s.appendChild(h('div', 'pr-korr-summe', [de('b', null, String(summe).replace('.', ',') + ' / ' + max), ar('span', null, 'نقطة في هذه المهمة (من 100 لوحدة الكتابة كلها)')]));
    if ((K.stufen || {}).erfuellung === 'E') s.appendChild(ar('p', 'pr-warn', 'المهمة لم تُنفَّذ (E في «تنفيذ المهمة»)، لذلك درجة هذا الجزء كله صفر.'));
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
    var brief = /Grüße\n[^\n]+$/.test(M.text);
    c.appendChild(de('p', 'wc', (brief ? 'Wörter (Anrede bis Gruß): ' : 'Wörter: ') + HA.words(brief ? M.text.replace(/\n[^\n]+$/, '') : M.text)));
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
  // Auswahl mit beliebigen Werten (Ja/Nein, Buchstaben a–j/0)
  function chipWahl(werte, cls, onChange, beschriftung) {
    var w = el('div', cls || 'pr-wahl'), wert = null;
    werte.forEach(function (v, i) {
      var b = el('button', 'pr-wahl-b', beschriftung ? beschriftung[i] : v); b.type = 'button'; b.lang = 'de'; b.setAttribute('data-v', v);
      b.onclick = function () { if (w.classList.contains('fertig') || b.disabled) return; wert = v; Array.prototype.forEach.call(w.children, function (x) { x.classList.toggle('an', x === b); }); if (onChange) onChange(); };
      w.appendChild(b);
    });
    w.wert = function () { return wert; };
    w.setze = function (v) { wert = v; Array.prototype.forEach.call(w.children, function (x) { x.classList.toggle('an', x.getAttribute('data-v') === v); }); w.classList.add('fertig'); };
    w.markiere = function (ok, l) {
      w.classList.add('fertig');
      Array.prototype.forEach.call(w.children, function (x) { if (x.getAttribute('data-v') === l) x.classList.add('loesung'); if (x.classList.contains('an') && !ok) x.classList.add('falsch'); });
    };
    return w;
  }
  function zeile(nr, satz, w, cls) {
    var z = h('div', 'pr-item ' + (cls || ''), [de('span', 'pr-nr', String(nr)), de('span', 'pr-satz', satz)]);
    if (w) { z.appendChild(w); z._w = w; }
    return z;
  }
  function beispielAbc(bsp) {
    var w = abcWahl(bsp.o); w.children[bsp.l].classList.add('an'); w.classList.add('fertig');
    return zeile('Beispiel ' + bsp.nr, bsp.t, w, 'pr-item-abc pr-bsp');
  }
  function absaetze(ziel, text, tag) { text.split('\n').forEach(function (p) { ziel.appendChild(de(tag || 'p', null, p)); }); }
  // Prüfen-Knopf für alle Aufgaben eines Teils. z._w = Auswahl, z._it = Aufgabe, z._l = Lösung (sonst z._it.l)
  function pruefLeiste(c, alle, T, nachher) {
    var aus = el('div', 'pr-ausgabe');
    var pb = knopf('✔ Prüfen · صحّح إجاباتي', 'gold', function () {
      var offen = alle.filter(function (z) { return z._w.wert() == null; }).length;
      if (offen && !confirm('Noch ' + offen + ' Aufgabe(n) offen. Trotzdem prüfen?\nلم تُجب عن ' + offen + ' من الأسئلة. هل تريد التصحيح الآن؟')) return;
      if (HA.stopAudio) HA.stopAudio();
      var r = 0;
      alle.forEach(function (z) {
        var l = z._l != null ? z._l : z._it.l, ok = z._w.wert() === l; if (ok) r++;
        if (z._w.markiere) z._w.markiere(ok, l); else markieren(z._w, ok, l, typeof l === 'number');
        z.appendChild(h('div', 'pr-erkl ' + (ok ? 'ok' : 'nein'), [z._it.beleg ? de('q', null, z._it.beleg) : null, ar('p', null, (ok ? '✓ ' : '✗ ') + z._it.ar)]));
      });
      if (nachher) nachher();
      aus.innerHTML = ''; aus.appendChild(ergebnisZeile(r, alle.length, T.id));
      pb.disabled = true;
      aus.appendChild(knopf('↻ Noch einmal · أعد المحاولة', 'ghost', function () { zeigeTeil(T.id); }));
    });
    c.appendChild(pb); c.appendChild(aus);
  }
  // Teil 2: zwei Pressetexte, je 3 Aufgaben a/b/c
  function lesenPresse(T) {
    var A = T.aufgabe, c = karte('Prüfungsaufgabe', '٥ · التمرين بصيغة الامتحان');
    var b = blatt(T, 'Arbeitszeit: 20 Minuten'); A.anweisung.split('\n').forEach(function (p) { b.appendChild(de('p', 'pr-blatt-anw', p)); });
    var alle = [];
    A.texte.forEach(function (tx) {
      var art = el('article', 'pr-zeitung'); art.lang = 'de'; art.dir = 'ltr';
      art.appendChild(de('small', 'pr-zeitung-quelle', tx.quelle));
      art.appendChild(de('h3', null, tx.titel));
      art.appendChild(de('p', 'pr-zeitung-unter', tx.unter));
      absaetze(art, tx.text);
      b.appendChild(art);
      var liste = el('div', 'pr-items');
      if (tx.beispiel) liste.appendChild(beispielAbc(tx.beispiel));
      tx.items.forEach(function (it) { var z = zeile(it.nr, it.t, abcWahl(it.o), 'pr-item-abc'); z._it = it; liste.appendChild(z); alle.push(z); });
      b.appendChild(liste);
    });
    c.appendChild(b); c.appendChild(timer(20));
    pruefLeiste(c, alle, T);
    return c;
  }

  // Teil 3: Situationen ↔ Anzeigen a–j (jede einmal), eine Situation = 0
  function lesenAnzeigen(T) {
    var A = T.aufgabe, c = karte('Prüfungsaufgabe', '٥ · التمرين بصيغة الامتحان');
    var b = blatt(T, 'Arbeitszeit: 10 Minuten'); A.anweisung.split('\n').forEach(function (p) { b.appendChild(de('p', 'pr-blatt-anw', p)); });
    b.appendChild(de('p', 'pr-blatt-sit', A.kontext));
    var werte = 'abcdefghij'.split('').concat(['0']), alle = [];
    var liste = el('div', 'pr-items pr-situationen');
    function belegt() {
      var genutzt = {};
      alle.forEach(function (z) { var v = z._w.wert(); if (v && v !== '0') genutzt[v] = (genutzt[v] || 0) + 1; });
      alle.forEach(function (z) {
        Array.prototype.forEach.call(z._w.children, function (x) { var v = x.getAttribute('data-v'); x.classList.toggle('belegt', !!genutzt[v] && z._w.wert() !== v); });
      });
    }
    var bw = chipWahl(werte, 'pr-wahl pr-buchst'); bw.setze(A.beispiel.l);
    liste.appendChild(zeile('Beispiel ' + A.beispiel.nr, A.beispiel.t, bw, 'pr-bsp pr-item-buchst'));
    A.items.forEach(function (it) {
      var w = chipWahl(werte, 'pr-wahl pr-buchst', belegt);
      Array.prototype.forEach.call(w.children, function (x) { if (x.getAttribute('data-v') === A.beispiel.l) { x.disabled = true; x.classList.add('bsp'); } });
      var z = zeile(it.nr, it.t, w, 'pr-item-buchst'); z._it = it; liste.appendChild(z); alle.push(z);
    });
    b.appendChild(liste);
    var g = el('div', 'pr-anzeigen');
    A.anzeigen.forEach(function (a) {
      var k = el('div', 'pr-anzeige' + (a.b === A.beispiel.l ? ' bsp' : '')); k.lang = 'de'; k.dir = 'ltr';
      k.appendChild(h('div', 'pr-anzeige-kopf', [el('span', 'pr-anzeige-b', a.b), el('b', null, a.titel)]));
      absaetze(k, a.text);
      if (a.b === A.beispiel.l) k.appendChild(el('small', 'pr-anzeige-bsp', 'Beispiel'));
      g.appendChild(k);
    });
    b.appendChild(g);
    c.appendChild(b);
    c.appendChild(ar('p', 'pr-klein', '💡 الحرف المستخدم في موقف آخر يظهر باهتًا، لأن كل إعلان يُستخدم مرة واحدة فقط.'));
    c.appendChild(timer(10));
    pruefLeiste(c, alle, T);
    return c;
  }

  // Teil 4: Leserbriefe – Ja / Nein
  function lesenMeinungen(T) {
    var A = T.aufgabe, c = karte('Prüfungsaufgabe', '٥ · التمرين بصيغة الامتحان');
    var b = blatt(T, 'Arbeitszeit: 15 Minuten'); A.anweisung.split('\n').forEach(function (p) { b.appendChild(de('p', 'pr-blatt-anw', p)); });
    b.appendChild(de('p', 'pr-blatt-sit', A.kontext));
    b.appendChild(de('h3', 'pr-leser-kopf', A.ueberschrift));
    var alle = [];
    function brief(nr, it, bsp) {
      var w = chipWahl(['J', 'N'], 'pr-wahl pr-janein', null, ['Ja', 'Nein']);
      var z = el('div', 'pr-item pr-brief' + (bsp ? ' pr-bsp' : '')); z.lang = 'de'; z.dir = 'ltr';
      z.appendChild(h('div', 'pr-brief-kopf', [de('span', 'pr-nr', String(nr)), de('b', null, it.name)]));
      z.appendChild(de('p', 'pr-brief-text', it.t));
      z.appendChild(w); z._w = w; z._it = it;
      if (bsp) w.setze(it.l);
      return z;
    }
    b.appendChild(brief('Beispiel ' + A.beispiel.nr, A.beispiel, true));
    A.items.forEach(function (it) { var z = brief(it.nr, it); b.appendChild(z); alle.push(z); });
    c.appendChild(b); c.appendChild(timer(15));
    pruefLeiste(c, alle, T);
    return c;
  }

  // Teil 5: Benutzungsordnung – 4 Aufgaben a/b/c
  function lesenRegeln(T) {
    var A = T.aufgabe, c = karte('Prüfungsaufgabe', '٥ · التمرين بصيغة الامتحان');
    var b = blatt(T, 'Arbeitszeit: 10 Minuten'); A.anweisung.split('\n').forEach(function (p) { b.appendChild(de('p', 'pr-blatt-anw', p)); });
    b.appendChild(de('p', 'pr-blatt-sit', A.kontext));
    var alle = [], liste = el('div', 'pr-items');
    A.items.forEach(function (it) { var z = zeile(it.nr, it.t, abcWahl(it.o), 'pr-item-abc'); z._it = it; liste.appendChild(z); alle.push(z); });
    b.appendChild(liste);
    var o = el('div', 'pr-ordnung'); o.lang = 'de'; o.dir = 'ltr';
    o.appendChild(el('h3', null, A.ueberschrift));
    A.abschnitte.forEach(function (x) { o.appendChild(el('h4', null, x[0])); o.appendChild(el('p', null, x[1])); });
    b.appendChild(o);
    c.appendChild(b); c.appendChild(timer(10));
    pruefLeiste(c, alle, T);
    return c;
  }

  function uebungLesen(T) {
    if (T.typ === 'presse') return lesenPresse(T);
    if (T.typ === 'anzeigen') return lesenAnzeigen(T);
    if (T.typ === 'meinungen') return lesenMeinungen(T);
    if (T.typ === 'regeln') return lesenRegeln(T);
    return lesenBlog(T);
  }
  function lesenBlog(T) {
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
    var b = blatt(T, 'Dauer: ' + T.dauer);
    A.anweisung.split('\n').forEach(function (p) { b.appendChild(de('p', 'pr-blatt-anw', p)); });
    if (A.kontext) b.appendChild(de('p', 'pr-blatt-sit', A.kontext));
    var einmal = A.texte.every(function (tx) { return tx.max === 1; });
    c.appendChild(ar('p', 'pr-klein', '🎧 استخدم سماعات الأذن إن أمكن. ' + (einmal ? 'تسمع النص مرة واحدة فقط، كما في الامتحان. اقرأ الأسئلة أولًا!' : 'كل نص يُسمع مرتين فقط، كما في الامتحان.') + ' بعد التصحيح يمكنك الاستماع بلا حدود وقراءة النص.'));
    // Akzente (österreichisch / schweizerisch), wenn das Gerät solche Stimmen hat
    var akz = {};
    A.texte.forEach(function (tx) { tx.lines.forEach(function (l) { if (l.a) akz[l.a] = 1; }); });
    var namen = { at: 'نمساوية', ch: 'سويسرية' }, da = [], fehlt = [];
    Object.keys(akz).forEach(function (a) { (HA.hatAkzent && HA.hatAkzent(a) ? da : fehlt).push(namen[a] || a); });
    if (da.length) c.appendChild(ar('p', 'pr-klein', '🗣️ في هذا التمرين ستسمع أيضًا لهجة ' + da.join(' و') + '، كما يحدث في الامتحان.'));
    if (fehlt.length) c.appendChild(ar('p', 'pr-klein', '🗣️ بعض المتحدثين في الأصل بلهجة ' + fehlt.join(' و') + '، لكن جهازك لا يملك هذا الصوت، فستسمع صوتًا ألمانيًّا عاديًّا. (متصفح Edge على الكمبيوتر فيه هذه الأصوات.)'));
    var gehoert = {}, alle = [];
    if (A.personen) {
      var leg = el('div', 'pr-personen'); leg.lang = 'de';
      A.personen.forEach(function (p, i) { leg.appendChild(h('span', null, [el('b', null, 'abc'.charAt(i)), document.createTextNode(' ' + p)])); });
      b.appendChild(leg);
    }
    A.texte.forEach(function (tx, ti) {
      var box = el('div', 'pr-hoertext');
      box.appendChild(de('h3', null, tx.titel));
      var pl = HA.player({ lines: tx.lines, max: tx.max || 2, rate: 0.95, used: function () { return gehoert[ti] || 0; }, setUsed: function (n) { gehoert[ti] = n; } });
      box.appendChild(pl); box._pl = pl; box._tx = tx;
      if (A.beispiel && ti === 0) {
        var bw = abcWahl(A.personen); bw.children[A.beispiel.l].classList.add('an'); bw.classList.add('fertig');
        box.appendChild(zeile('Beispiel ' + A.beispiel.nr, A.beispiel.t, bw, 'pr-item-abc pr-bsp'));
      }
      tx.items.forEach(function (it) {
        var w = it.typ === 'abc' ? abcWahl(it.o) : it.typ === 'wer' ? abcWahl(A.personen) : rfWahl();
        var z = zeile(it.nr, it.t, w, it.typ === 'rf' || !it.typ ? '' : 'pr-item-abc'); z._it = it; box.appendChild(z); alle.push(z);
      });
      b.appendChild(box);
      tx._box = box;
    });
    c.appendChild(b);
    pruefLeiste(c, alle, T, function () {
      A.texte.forEach(function (tx) {
        var neu = HA.player({ lines: tx.lines, frei: true, transkriptKnopf: true, rate: 0.95, used: function () { return 0; }, setUsed: function () {} });
        tx._box.replaceChild(neu, tx._box._pl); tx._box._pl = neu;
      });
    });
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
        var gs = z.s === 'B' ? 'm' : 'w';
        sprich(z.t, function () { x.bl.classList.remove('spricht'); }, gs);
        steuer.appendChild(knopf('🔁 Wiederholen · أعد الجملة', 'ghost', function () { sprich(z.t, null, gs); }));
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
  function aufnahme(hinweis) {
    var box = el('div', 'pr-aufnahme');
    box.appendChild(ar('h3', null, '🎙️ سجّل صوتك واستمع إليه'));
    box.appendChild(ar('p', 'pr-klein', 'التسجيل يبقى على جهازك فقط، ولا يُرسَل إلى أي مكان. ' + (hinweis || 'تكلّم 3 دقائق كأنك في الامتحان، ثم استمع: هل تكلّمت بجمل كاملة؟ هل استخدمت عبارات الاقتراح والموافقة والرفض؟')));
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
  // ---------- Teil 2: Präsentation (5 Folien) ----------
  function uebungPraesentation(T) {
    var A = T.aufgabe, c = karte('Prüfungsaufgabe', '٥ · التمرين بصيغة الامتحان');
    var mk = karte('Musterpräsentation', '٦ · العرض النموذجي مع الشرح'); c._muster = mk;
    mk.appendChild(ar('p', 'pr-klein', 'اختر موضوعًا أولًا، ثم يظهر هنا العرض النموذجي.'));
    c.appendChild(ar('p', null, 'في الامتحان تختار موضوعًا من اثنين، وشريكك يقدّم موضوعًا آخر. اختر الموضوع الآن، ثم حضّر ملاحظاتك، ثم تدرّب شريحة بعد شريحة.'));
    var wahl = el('div', 'pr-themenwahl'), buehne = el('div', 'pr-thema-buehne');
    A.themen.forEach(function (th) {
      var k = el('button', 'pr-thema-karte'); k.type = 'button';
      k.appendChild(de('small', null, 'Thema ' + th.nr));
      k.appendChild(de('b', null, th.frage));
      k.appendChild(ar('span', null, th.frage_ar));
      k.onclick = function () { Array.prototype.forEach.call(wahl.children, function (x) { x.classList.toggle('an', x === k); }); zeigeThema(th); };
      wahl.appendChild(k);
    });
    c.appendChild(wahl); c.appendChild(buehne);

    function folie(th, i, gross) {
      var f = el('div', 'pr-folie' + (gross ? ' gross' : '')); f.lang = 'de'; f.dir = 'ltr';
      f.appendChild(h('div', 'pr-folie-kopf', [el('span', 'pr-folie-nr', String(i + 1)), el('b', null, i === 0 ? th.frage : th.folien[i - 1])]));
      if (i === 0) f.appendChild(el('p', 'pr-folie-zitat', th.zitat));
      f.appendChild(el('p', 'pr-folie-anw', A.anweisungen[i]));
      return f;
    }
    function zeigeThema(th) {
      if (HA.stopAudio) HA.stopAudio();
      if (synth) try { synth.cancel(); } catch (e) {}
      buehne.innerHTML = '';
      var b = blatt(T, 'Dauer: circa drei Minuten');
      b.appendChild(de('p', 'pr-blatt-anw', 'Thema ' + th.nr + ': Präsentieren Sie Ihren Zuhörerinnen und Zuhörern ein aktuelles Thema. Dazu finden Sie fünf Folien. Folgen Sie den Anweisungen links und notieren Sie rechts Ihre Ideen.'));
      for (var i = 0; i < 5; i++) {
        var n = el('textarea', 'pr-text pr-notiz'); n.rows = 4; n.lang = 'de'; n.dir = 'ltr'; n.placeholder = 'Notizen …';
        (function (n, k) { n.value = entwurf(k); n.addEventListener('input', function () { entwurf(k, n.value); }); })(n, 'b1-sp2-' + th.nr + '-' + i);
        b.appendChild(h('div', 'pr-folienreihe', [folie(th, i), n]));
      }
      buehne.appendChild(b);
      var ul = el('ol', 'pr-liste'); ul.dir = 'rtl';
      A.anweisungen_ar.forEach(function (t) { ul.appendChild(ar('li', null, t)); });
      buehne.appendChild(ar('p', 'pr-uebersetzung', '🌐 ما المطلوب في كل شريحة:'));
      buehne.appendChild(ul);
      buehne.appendChild(timer(5));
      buehne.appendChild(ar('p', 'pr-klein', 'في الامتحان لديك 15 دقيقة تحضير للأجزاء الثلاثة كلها. اكتب كلمات مفتاحية فقط، لا جملًا كاملة.'));

      // Folie für Folie üben
      var ueb = el('div', 'pr-rollenspiel');
      ueb.appendChild(ar('h3', null, '🎬 تدرّب شريحة بعد شريحة'));
      ueb.appendChild(ar('p', 'pr-klein', 'تظهر الشريحة مع نصيحة والعبارات المناسبة. تكلّم بصوت عالٍ في الوقت المقترح، ثم قارن كلامك بالنص النموذجي.'));
      var st = el('div', 'pr-folien-schritt');
      ueb.appendChild(knopf('▶ Üben starten · ابدأ التدريب', '', function () { schritt(0); }));
      ueb.appendChild(st);
      buehne.appendChild(ueb);
      function schritt(i) {
        if (synth) try { synth.cancel(); } catch (e) {}
        st.innerHTML = '';
        if (i >= 5) { st.appendChild(ar('p', 'pr-ergebnis gut', '👏 أكملت العرض كله! الآن سجّل العرض كاملًا (نحو 3 دقائق) دون توقف، واستمع إليه.')); merken('sp2', null); return; }
        st.appendChild(folie(th, i, true));
        st.appendChild(ar('p', 'pr-folie-tipp', '💡 ' + A.tipps[i] + ' · ⏱ ' + T.zeitplan[i][0]));
        var rm = el('div', 'pr-rm');
        [T.redemittel[i]].concat(i > 0 && i < 4 ? [T.redemittel[5]] : []).forEach(function (g) {
          g.r.forEach(function (r) { rm.appendChild(h('div', 'pr-rm-z', [lautKnopf(r[0]), de('span', 'pr-rm-de', r[0]), ar('span', 'pr-rm-ar', r[1])])); });
        });
        st.appendChild(rm);
        var m = de('p', 'pr-folie-muster', th.muster[i]); m.hidden = true;
        st.appendChild(m);
        var l = el('div', 'pr-leiste');
        if (i > 0) l.appendChild(knopf('◂ Zurück · السابق', 'ghost', function () { schritt(i - 1); }));
        l.appendChild(knopf('👁 Mustertext · النص النموذجي', 'gold', function () { m.hidden = false; }));
        l.appendChild(knopf('🔊 Anhören · استمع', 'ghost', function () { m.hidden = false; sprich(th.muster[i]); }));
        l.appendChild(knopf(i < 4 ? 'Nächste Folie ▸ · الشريحة التالية' : 'Fertig ✓ · انتهيت', '', function () { schritt(i + 1); }));
        st.appendChild(l);
        st.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
      buehne.appendChild(aufnahme('تكلّم نحو 3 دقائق عن الشرائح الخمس دون أن تقرأ، ثم استمع: هل ذكرت كل الشرائح؟ هل استخدمت جمل الانتقال؟ هل قلت رأيك بوضوح؟'));

      // Musterpräsentation
      mk.innerHTML = ''; mk.appendChild(el('div', 'pr-karte-kopf')); mk.firstChild.appendChild(ar('h2', null, '٦ · العرض النموذجي مع الشرح')); mk.firstChild.appendChild(de('span', 'pr-karte-de', 'Musterpräsentation · Thema ' + th.nr));
      mk.appendChild(ar('p', null, 'لاحظ: الشريحة 1 تعرض خطة الكلام، والشريحة 2 قصة بالماضي (Perfekt)، والشريحة 3 عن مصر، والشريحة 4 أطول جزء وفيها الرأي، والشريحة 5 قصيرة: خلاصة وشكر.'));
      th.muster.forEach(function (t, i) {
        var box = el('div', 'pr-muster-folie');
        box.appendChild(h('div', 'pr-muster-folie-kopf', [de('b', null, 'Folie ' + (i + 1) + ' · ' + (i === 0 ? th.frage : th.folien[i - 1])), lautKnopf(t)]));
        box.appendChild(de('p', null, t));
        mk.appendChild(box);
      });
      var alles = th.muster.join(' ');
      mk.appendChild(de('p', 'wc', 'Wörter: ' + HA.words(alles) + ' · ≈ 3 Minuten'));
    }
    return c;
  }

  // ---------- Teil 3: Rückmeldung, Frage, Antworten ----------
  function uebungRueckmeldung(T) {
    var A = T.aufgabe, TH = P._themen || [];
    var partner = TH.filter(function (th) { return th.nr === A.partner_thema; })[0], eigen = TH.filter(function (th) { return th.nr !== A.partner_thema; })[0];
    var c = karte('Prüfungsaufgabe', '٥ · التمرين بصيغة الامتحان');
    var b = blatt(T, 'Dauer: circa zwei Minuten');
    [A.nach_partner, A.nach_ihrer].forEach(function (t) {
      var k = el('div', 'pr-blatt-kasten'); k.lang = 'de'; k.dir = 'ltr';
      t.split('\n').forEach(function (z, i) { k.appendChild(el(i === 0 ? 'b' : 'p', null, z)); });
      b.appendChild(k);
    });
    c.appendChild(b);
    c.appendChild(ar('p', 'pr-uebersetzung', '🌐 بعد عرض شريكك: أعطِ تعليقًا قصيرًا (ما الذي أعجبك؟ ما الجديد عليك؟) واطرح سؤالًا واحدًا على الأقل. وبعد عرضك أنت: أجب عن أسئلة شريكك والممتحن.'));

    // 1) Rückmeldung + Frage
    var s1 = el('div', 'pr-rollenspiel');
    s1.appendChild(ar('h3', null, '١) استمع إلى عرض شريكك، ثم علّق واسأل'));
    s1.appendChild(h('p', 'pr-klein', [ar('span', null, 'شريكك يقدّم الموضوع ' + partner.nr + ': '), de('b', null, partner.frage)]));
    s1.appendChild(HA.player({ lines: partner.muster.map(function (t) { return { s: 'm', t: t }; }), frei: true, transkriptKnopf: true, rate: 0.95, used: function () { return 0; }, setUsed: function () {} }));
    var notiz = el('textarea', 'pr-text pr-notiz'); notiz.rows = 4; notiz.lang = 'de'; notiz.dir = 'ltr';
    notiz.placeholder = 'Gefallen: …\nNeu für mich: …\nFrage: …';
    notiz.value = entwurf('b1-sp3-notiz'); notiz.addEventListener('input', function () { entwurf('b1-sp3-notiz', notiz.value); });
    s1.appendChild(notiz);
    s1.appendChild(ar('p', 'pr-dran', '🎤 الآن قل تعليقك وسؤالك بصوت عالٍ (نحو 30 ثانية)، ثم قارن بالنموذج.'));
    var rmBox = el('div', 'pr-muster-box'); rmBox.hidden = true;
    rmBox.appendChild(h('div', 'pr-muster-folie-kopf', [de('b', null, 'Musterrückmeldung'), lautKnopf(A.rueckmeldung)]));
    rmBox.appendChild(de('p', null, A.rueckmeldung));
    var tb = el('table', 'pr-tab');
    A.rueckmeldung_teile.forEach(function (x) { tb.appendChild(h('tr', null, [de('td', 'pr-fett', x[0]), de('td', null, x[1])])); });
    var tw = el('div', 'pr-tabwrap'); tw.appendChild(tb); rmBox.appendChild(tw);
    s1.appendChild(knopf('👁 Musterrückmeldung · التعليق النموذجي', 'gold', function () { rmBox.hidden = false; }));
    s1.appendChild(rmBox);
    c.appendChild(s1);

    // 2) Fragen zur eigenen Präsentation
    var s2 = el('div', 'pr-rollenspiel');
    s2.appendChild(ar('h3', null, '٢) أجب عن الأسئلة عن عرضك أنت'));
    s2.appendChild(h('p', 'pr-klein', [ar('span', null, 'عرضك كان عن الموضوع ' + eigen.nr + ': '), de('b', null, eigen.frage), ar('span', null, ' (العرض النموذجي في الجزء الثاني). استمع إلى السؤال، ثم أجب بصوت عالٍ: جواب + سبب أو مثال.')]));
    var verlauf = el('div', 'pr-verlauf'), steuer = el('div', 'pr-leiste'), i = 0;
    function frage() {
      steuer.innerHTML = '';
      if (i >= A.fragen.length) { steuer.appendChild(ar('p', 'pr-ergebnis gut', '👏 أحسنت! أعد التمرين وحاول أن تجيب بجمل أطول، ثم سجّل نفسك.')); merken('sp3', null); return; }
      var f = A.fragen[i++];
      var bl = el('div', 'pr-blase partner spricht'); bl.appendChild(de('small', null, f.wer)); bl.appendChild(de('p', null, f.t)); verlauf.appendChild(bl);
      sprich(f.t, function () { bl.classList.remove('spricht'); }, f.s);
      var an = el('div', 'pr-blase ich'); an.appendChild(de('small', null, 'Sie')); var at = de('p', null, f.a); at.hidden = true; an.appendChild(at);
      var dran = ar('p', 'pr-dran', '🎤 دورك الآن: أجب بصوت عالٍ'); an.appendChild(dran); verlauf.appendChild(an);
      an.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      steuer.appendChild(knopf('🔁 Frage wiederholen · أعد السؤال', 'ghost', function () { sprich(f.t, null, f.s); }));
      steuer.appendChild(knopf('👁 Musterantwort · الإجابة النموذجية', 'gold', function () {
        at.hidden = false; if (dran.parentNode) an.removeChild(dran); steuer.innerHTML = '';
        steuer.appendChild(knopf('🔊', 'ghost', function () { sprich(f.a); }));
        steuer.appendChild(knopf(i < A.fragen.length ? 'Nächste Frage ▸ · السؤال التالي' : 'Fertig ✓ · انتهيت', '', frage));
      }));
    }
    s2.appendChild(knopf('▶ Fragen starten · ابدأ الأسئلة', '', function () { verlauf.innerHTML = ''; i = 0; frage(); }));
    s2.appendChild(verlauf); s2.appendChild(steuer);
    c.appendChild(s2);
    c.appendChild(aufnahme('سجّل تعليقك وسؤالك وإجاباتك، ثم استمع: هل ذكرت شيئًا محددًا من العرض؟ هل علّلت كل إجابة بـ weil أو denn أو بمثال؟'));
    return c;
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
    else if (T.modul === 'Sprechen') {
      if (T.typ === 'praesentation') { var u = uebungPraesentation(T); app.appendChild(u); app.appendChild(u._muster); }
      else if (T.typ === 'rueckmeldung') app.appendChild(uebungRueckmeldung(T));
      else { app.appendChild(uebungSprechen(T)); app.appendChild(musterSprechen(T)); }
    }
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
