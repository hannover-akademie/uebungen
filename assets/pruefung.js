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
    lerntag();
    if (window.HA_SYNC && HA_SYNC.jetzt) setTimeout(HA_SYNC.jetzt, 500);
  }
  function lerntag() {   // Prüfungstraining zählt als Lerntag (Serie in "لوحتي", Woche auf pruefungen.html)
    try {
      var d = new Date(), k = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2), t = JSON.parse(localStorage.getItem('ha_tag_v1') || '{}') || {};
      if (!t.tage || typeof t.tage !== 'object') t.tage = {};
      t.tage[k] = 1; localStorage.setItem('ha_tag_v1', JSON.stringify(t));
    } catch (e) {}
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
  // Prüfungsmodus (ganze Prüfung mit Zeit): Teile melden ihre Aufgaben hier an, statt eigene Knöpfe/Timer zu zeigen
  var MODUS = null, laufendStop = null;
  function karte(titelDe, titelAr, cls) {
    if (MODUS && MODUS.titel && titelDe === 'Prüfungsaufgabe') { titelDe = MODUS.titel.de; titelAr = MODUS.titel.ar; }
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
    var u = new SpeechSynthesisUtterance(String(t).replace(/[\/…]/g, ', ').replace(/\s*[\u2192\u2190\u21d2\u279c\u2794]\s*/g, ', '));
    var v = geschlecht === 'm' ? (mann || stimme) : stimme;
    u.lang = v ? v.lang : 'de-DE'; if (v) u.voice = v; u.rate = 0.95;
    if (geschlecht === 'm' && !mann) u.pitch = 0.75;
    if (fertig) { u.onend = fertig; u.onerror = fertig; }
    synth.speak(u);
  }
  function lautKnopf(t) { var b = el('button', 'pr-laut', '🔊'); b.type = 'button'; b.title = 'Anhören · استمع'; b.onclick = function () { sprich(t); }; return b; }

  // ---------- Timer ----------
  function timer(minuten) {
    if (MODUS) return el('span');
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
  // Andere Prüfungen (telc, DTZ) geben Module, Vollprüfungen, Regeln usw. in den Daten an; ohne Angabe gilt Goethe/ÖSD B1.
  var MODULE = P.module || [
    { m: 'Lesen', ar: 'القراءة', ic: '📖', teile: [['l1', 'Teil 1', 'Blog · Richtig/Falsch'], ['l2', 'Teil 2', 'Pressetexte · a/b/c'], ['l3', 'Teil 3', 'Anzeigen zuordnen'], ['l4', 'Teil 4', 'Meinungen · Ja/Nein'], ['l5', 'Teil 5', 'Benutzungsordnung · a/b/c']] },
    { m: 'Hören', ar: 'الاستماع', ic: '🎧', teile: [['h1', 'Teil 1', 'Kurze Texte'], ['h2', 'Teil 2', 'Führung / Vortrag'], ['h3', 'Teil 3', 'Gespräch'], ['h4', 'Teil 4', 'Diskussion']] },
    { m: 'Schreiben', ar: 'الكتابة', ic: '✍️', teile: [['s1', 'Aufgabe 1', 'E-Mail an Freunde'], ['s2', 'Aufgabe 2', 'Meinung im Forum'], ['s3', 'Aufgabe 3', 'Formelle E-Mail']] },
    { m: 'Sprechen', ar: 'المحادثة', ic: '🗣️', teile: [['sp1', 'Teil 1', 'Gemeinsam planen'], ['sp2', 'Teil 2', 'Präsentation'], ['sp3', 'Teil 3', 'Rückmeldung + Fragen']] }
  ];
  // Modellsätze: Modell 1 = Daten im Teil selbst, weitere in P.modelle[n][teilId] = { aufgabe, muster }
  var MODELLE = [1].concat(Object.keys(P.modelle || {}).map(Number).filter(function (n) { return n > 1; }).sort());
  function teilMitModell(id, n) {
    var T = P.teile.filter(function (t) { return t.id === id; })[0];
    if (!T) return null;
    var X = {}, k; for (k in T) X[k] = T[k];
    X.basis = id; X.modell = 1;
    var M = n > 1 && P.modelle && P.modelle[n] && P.modelle[n][id];
    if (M) {
      var a = {}; for (k in T.aufgabe) a[k] = T.aufgabe[k]; for (k in M.aufgabe) a[k] = M.aufgabe[k];
      X.aufgabe = a; if (M.muster) X.muster = M.muster;
      X.modell = n; X.id = id + '-m' + n;
    }
    return X;
  }
  function modellId(id, n) { return n > 1 ? id + '-m' + n : id; }
  var VOLL = P.voll || {
    lesen: { m: 'Lesen', ar: 'القراءة', ic: '📖', min: 65, ids: ['l1', 'l2', 'l3', 'l4', 'l5'] },
    hoeren: { m: 'Hören', ar: 'الاستماع', ic: '🎧', min: 40, ids: ['h1', 'h2', 'h3', 'h4'] },
    schreiben: { m: 'Schreiben', ar: 'الكتابة', ic: '✍️', min: 60, ids: ['s1', 's2', 's3'] },
    sprechen: { m: 'Sprechen', ar: 'المحادثة', ic: '🗣️', min: 15, vorb: 15, ids: ['sp1', 'sp2', 'sp3'] }
  };
  var VOLL_ORDNUNG = P.vollOrdnung || ['lesen', 'hoeren', 'schreiben', 'sprechen'];
  var BAND = P.band || 'Prüfungstraining B1';
  // Bezeichnung eines Teils: „Teil 2“, „Aufgabe 1“ oder eigene (T.label)
  function teilName(T) { return T.label || ((T.modul === 'Schreiben' ? 'Aufgabe ' : 'Teil ') + T.nr); }
  // k = Modul der ganzen Prüfung (lesen, hoeren, schreiben, sprechen); DTZ bewertet je Modul anders (A2 / B1)
  function praedikat(p, k) {
    if (P.praedikat) return P.praedikat(p, k);
    return p >= 90 ? ['sehr gut', 'ممتاز'] : p >= 80 ? ['gut', 'جيد جدًّا'] : p >= 70 ? ['befriedigend', 'جيد'] : p >= 60 ? ['ausreichend', 'مقبول (ناجح)'] : ['nicht bestanden', 'لم تنجح بعد'];
  }

  function start() {
    app.innerHTML = '';
    var zur = el('a', 'pr-zurueck', '← Alle Prüfungen · كل الامتحانات والمستويات'); zur.href = P.zurueck || 'pruefungen.html#b1'; app.appendChild(zur);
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

    // Ganze Prüfung mit Zeit
    var vk = karte('Prüfung komplett · mit Zeit', '🎓 امتحان كامل بالوقت', 'pr-voll-karte');
    vk.appendChild(ar('p', null, P.voll_ar || 'جرّب الوحدة كاملة كما في الامتحان: كل الأجزاء معًا، بوقت محدد، دون شرح أثناء الحل. في النهاية تحصل على درجتك من 100 وتقديرك. ابدأ بأي وحدة وبأي نموذج.'));
    var vr = el('div', 'pr-voll-raster');
    MODELLE.forEach(function (n) {
      var z = el('div', 'pr-voll-zeile');
      z.appendChild(de('b', 'pr-voll-name', 'Modellsatz ' + n));
      VOLL_ORDNUNG.forEach(function (k) {
        var V = VOLL[k], a = el('a', 'pr-voll-link'); a.href = '#voll-' + k + '-' + n;
        a.appendChild(de('span', null, V.ic + ' ' + V.m));
        var s = stand('voll-' + k + '-' + n);
        a.appendChild(el('em', s && s.best != null ? 'fertig' : null, s && s.best != null ? s.best + ' / 100' : (V.vorb ? V.vorb + ' + ' + V.min + ' Min.' : V.min + ' Min.')));
        z.appendChild(a);
      });
      vr.appendChild(z);
    });
    vk.appendChild(vr);
    app.appendChild(vk);
    if (window.HA_ABO_FEHLT && window.HA_ABO) HA_ABO.paywallInhalt(app);   // Abo: weitere Modellsätze gesperrt
    app.appendChild(ar('h2', 'pr-zwischen', '📚 التدريب جزءًا جزءًا (مع الشرح والحل)'));

    MODULE.forEach(function (M) {
      var sec = el('section', 'card pr-modul');
      sec.appendChild(h('div', 'pr-modul-kopf', [el('span', 'pr-modul-ic', M.ic), de('h2', null, M.m), ar('span', null, M.ar)]));
      var g = el('div', 'pr-teile');
      M.teile.forEach(function (T) {
        var a = el(T[0] ? 'a' : 'div', 'pr-teil' + (T[0] ? '' : ' bald'));
        if (T[0]) a.href = '#' + T[0];
        a.appendChild(de('b', null, T[1])); a.appendChild(de('span', null, T[2]));
        if (!T[0]) a.appendChild(ar('em', null, 'قريبًا'));
        else {
          var s = stand(T[0]); a.appendChild(el('em', 'pr-stand', s ? (s.best != null ? '✓ ' + s.best + ' %' : '✓') : 'Start ▸'));
          if (MODELLE.length > 1) {
            var fertig = MODELLE.filter(function (n) { return stand(modellId(T[0], n)); }).length;
            a.appendChild(de('small', 'pr-mod-zahl', fertig + ' / ' + MODELLE.length + ' Modelle'));
          }
        }
        g.appendChild(a);
      });
      sec.appendChild(g);
      app.appendChild(sec);
    });
    app.appendChild(ar('p', 'pr-hinweis', P.hinweis_ar || 'كل المهام هنا من تأليف الأكاديمية على نمط الامتحان الحقيقي، وليست أسئلة امتحان رسمية. النماذج الرسمية متاحة مجانًا على موقعي معهد جوته و ÖSD.'));
  }

  // =====================================================================
  // Teil-Seite: gemeinsame Abschnitte
  // =====================================================================
  function kopf(T) {
    var k = el('section', 'pr-teilkopf pr-f-' + T.farbe);
    k.appendChild(h('a', 'pr-zurueck', ['‹ Alle Teile · كل الأجزاء'])); k.firstChild.href = '#';
    k.appendChild(h('div', 'pr-teilkopf-t', [el('span', 'pr-teilkopf-ic', T.ic), h('div', null, [de('small', null, T.modul + ' · ' + teilName(T)), de('h1', null, T.name), ar('p', null, T.name_ar)])]));
    var chips = el('div', 'pr-chips');
    [['⏱', T.dauer], ['📏', T.umfang], ['🏅', T.punkte]].forEach(function (c) { chips.appendChild(de('span', 'pr-chip', c[0] + ' ' + c[1])); });
    k.appendChild(chips);
    return k;
  }
  function abschnittWas(T) {
    var c = karte('Was müssen Sie tun?', '١ · ماذا يُطلب منك؟', 'nur-ar-hilfe');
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
    var c = karte('Schritt für Schritt', '٢ · خطوات الحل', 'nur-ar-hilfe');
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
    var c = karte('Typische Fehler', '٣ · فخاخ شائعة', 'pr-fallen nur-ar-hilfe');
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
    b.appendChild(h('div', 'pr-blatt-band', [de('b', null, BAND), de('span', null, T.modul.toUpperCase())]));
    b.appendChild(h('p', 'pr-blatt-kopf', [de('b', null, teilName(T)), de('span', null, T.arbeitszeit || arbeitszeit)]));
    return b;
  }

  // =====================================================================
  // Schreiben
  // =====================================================================
  // DTZ Schreiben: zwei Aufgaben (A / B) auf dem Blatt, die Lernenden wählen eine davon
  function schreibenWahl(T) {
    var A = T.aufgabe, S = MODUS, titel = MODUS && MODUS.titel, box = el('div', 'pr-schreibwahl');
    var c = karte('Prüfungsaufgabe', '٥ · التمرين بصيغة الامتحان');
    var b = blatt(T, 'Arbeitszeit: ' + (A.minuten || 30) + ' Minuten');
    if (A.anweisung) anweisungen(b, A);
    A.wahl.forEach(function (o) {
      var k = el('div', 'pr-blatt-kasten'); k.lang = 'de'; k.dir = 'ltr';
      k.appendChild(el('b', null, (A.wahlWort || 'Aufgabe') + ' ' + o.buchstabe));
      o.situation.split('\n').forEach(function (p) { k.appendChild(el('p', null, p)); });
      if (o.zitate) k.appendChild(zitatBoxen(o.zitate));
      if (o.auftrag) k.appendChild(el('p', null, o.auftrag));
      var ul = el('ul'); o.punkte.forEach(function (p) { ul.appendChild(el('li', null, p)); }); k.appendChild(ul);
      if (o.hinweis) o.hinweis.split('\n').forEach(function (p) { k.appendChild(el('p', 'pr-blatt-hinweis', p)); });
      b.appendChild(k);
    });
    c.appendChild(b);
    if (!S) A.wahl.forEach(function (o) { c.appendChild(ar('p', 'pr-uebersetzung', '🌐 ' + o.buchstabe + ': ' + o.situation_ar)); });
    c.appendChild(ar('p', 'pr-klein', A.wahl_ar || 'في الامتحان تختار مهمة واحدة فقط من المهمتين (A أو B) وتكتب عنها. اقرأ المهمتين بسرعة، ثم اختر التي تعرف كلماتها أكثر.'));
    var leiste = el('div', 'pr-leiste'), slot = el('div'), knoepfe = [], gesperrt = false;
    A.wahl.forEach(function (o, i) {
      var kb = knopf('✍️ Ich schreibe ' + (A.wahlWort || 'Aufgabe') + ' ' + o.buchstabe + ' · أكتب ' + (A.wahlWort ? 'الصيغة ' : 'المهمة ') + o.buchstabe, 'ghost', function () { waehle(i); });
      knoepfe.push(kb); leiste.appendChild(kb);
    });
    c.appendChild(leiste);
    box.appendChild(c); box.appendChild(slot);
    if (S) { S.wahlen = S.wahlen || []; S.wahlen.push(function () { gesperrt = true; knoepfe.forEach(function (x) { x.disabled = true; }); }); }
    function waehle(i) {
      if (gesperrt) return;
      var o = A.wahl[i], X = {}, a = {}, k;
      for (k in T) X[k] = T[k];
      for (k in A) if (k !== 'wahl') a[k] = A[k];
      for (k in o) if (k !== 'muster') a[k] = o[k];
      X.aufgabe = a; X.muster = o.muster; X.wahlTitel = o.buchstabe; X.wahlWort = A.wahlWort;
      knoepfe.forEach(function (x, j) { x.classList.toggle('ghost', j !== i); });
      if (S) S.texte = S.texte.filter(function (x) { return x.basisT !== T; });
      slot.innerHTML = '';
      var alt = MODUS, u; MODUS = S; if (S) S.titel = titel;
      try { u = uebungSchreiben(X); } finally { MODUS = alt; }
      if (S) S.texte[S.texte.length - 1].basisT = T;
      slot.appendChild(u);
      if (!S) slot.appendChild(musterSchreiben(X));
      u.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return box;
  }
  function uebungSchreiben(T) {
    var A = T.aufgabe, c = T.wahlTitel ? karte((T.wahlWort || 'Aufgabe') + ' ' + T.wahlTitel, '✍️ نصّك: ' + (T.wahlWort ? 'الصيغة ' : 'المهمة ') + T.wahlTitel) : karte('Prüfungsaufgabe', '٥ · التمرين بصيغة الامتحان');
    var min = A.minuten || 20, ziel = A.woerter || 80, unten = Math.round(ziel * 0.75), oben = Math.round(ziel * 1.6);
    var b = blatt(T, 'Arbeitszeit: ' + min + ' Minuten');
    A.situation.split('\n').forEach(function (p) { b.appendChild(de('p', 'pr-blatt-sit', p)); });
    if (A.inserat) b.appendChild(inseratBox(A.inserat));
    if (A.zitate) b.appendChild(zitatBoxen(A.zitate));
    if (A.forum) b.appendChild(forumBox(A.forum));
    if (A.auftrag) b.appendChild(de('p', 'pr-blatt-anw', A.auftrag));
    if (A.punkte) {
      var ul = el('ul', 'pr-blatt-punkte'); ul.lang = 'de';
      A.punkte.forEach(function (p) { ul.appendChild(el('li', null, p)); });
      b.appendChild(ul);
    }
    if (A.hinweis) A.hinweis.split('\n').forEach(function (p) { b.appendChild(de('p', 'pr-blatt-hinweis', p)); });
    c.appendChild(b);
    if (!MODUS) c.appendChild(ar('p', 'pr-uebersetzung', '🌐 ' + A.situation_ar));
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
    if (MODUS) { var ausM = el('div', 'pr-ausgabe'); c.appendChild(ausM); MODUS.texte.push({ T: T, ta: ta, aus: ausM, karte: c }); return c; }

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
  // Anzeige mit handschriftlichen Notizen (ÖSD B2 Schreiben Aufgabe 1): I.zeilen = ['Text' | ['Text', 'Notiz']]
  function inseratBox(I) {
    var box = el('div', 'pr-inserat'); box.lang = 'de'; box.dir = 'ltr';
    I.zeilen.forEach(function (z, i) {
      var t = [].concat(z), r = el('div', 'pr-inserat-z' + (i === 0 ? ' kopf' : '') + (t[2] ? ' ' + t[2] : ''));
      r.appendChild(el('span', null, t[0]));
      if (t[1]) r.appendChild(el('em', 'pr-notizhand', '← ' + t[1]));
      box.appendChild(r);
    });
    if (I.fuss) box.appendChild(el('p', 'pr-inserat-fuss', I.fuss));
    return box;
  }
  // Äußerungen / Schlagzeilen als Kästen (ÖSD B2 Schreiben Aufgabe 2)
  function zitatBoxen(Z) {
    var g = el('div', 'pr-zitate'); g.lang = 'de'; g.dir = 'ltr';
    Z.forEach(function (z) {
      var k = el('div', 'pr-zitat' + (z.titel ? ' schlagzeile' : ''));
      if (z.titel) k.appendChild(el('b', null, z.titel));
      if (z.t) k.appendChild(el('p', null, z.t));
      if (z.wer) k.appendChild(el('small', null, z.wer));
      g.appendChild(k);
    });
    return g;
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
    if (!angemeldet()) { aus.appendChild(anmeldeHinweis()); return; }
    btn.disabled = true;
    var w = ar('p', 'korr-wait', '⏳ يقرأ المصحّح نصك الآن … (حتى 30 ثانية)'); aus.appendChild(w);
    kiAnfrage(T, text).then(function (j) {
      btn.disabled = false; aus.innerHTML = '';
      if (!j || !j.ok) { aus.appendChild(ar('p', 'pr-warn', kiFehler(j))); return; }
      var bx = bewertungBox(j.k, T);
      aus.appendChild(bx);
      merken(T.id, bx._punkte / bx._max * 100);
    }).catch(function () { btn.disabled = false; aus.innerHTML = ''; aus.appendChild(ar('p', 'pr-warn', 'تعذّر تسجيل الدخول. افتح صفحة الحساب ثم أعد المحاولة.')); });
  }
  function angemeldet() {
    var konto = null; try { konto = JSON.parse(localStorage.getItem('ha_konto') || 'null'); } catch (e) {}
    return !!(konto && konto.verified && window.HA_SYNC && HA_SYNC.token);
  }
  function anmeldeHinweis() {
    var p = ar('p', 'pr-warn', 'التصحيح الآلي متاح للمسجَّلين فقط (مجانًا). ');
    var a = el('a', null, 'سجّل الدخول أو أنشئ حسابًا'); a.href = 'konto.html?weiter=' + encodeURIComponent((location.pathname.split('/').pop() || 'pruefung.html') + location.hash);
    p.appendChild(a); return p;
  }
  function kiAnfrage(T, text) {
    return HA_SYNC.token().then(function (tok) { return HA.api('pruefungKorrektur', { idToken: tok, aufgabe: T.aufgabe.key, text: text }, 120000); });
  }
  function kiFehler(j) {
    return j && j.fehler === 'LIMIT' && /Tageslimit$/.test(j.message || '') ? 'وصلت إلى الحد الأقصى (8 تصحيحات كل 6 ساعات). جرّب لاحقًا، وفي الأثناء قارن نصك بالنص النموذجي.' :
      j && j.fehler === 'KONTO' ? 'انتهت صلاحية تسجيل الدخول. سجّل الدخول من جديد.' :
      j && j.fehler === 'KI' ? 'خدمة التصحيح الآلي مشغولة الآن بسبب كثرة الطلبات. نصك محفوظ، فأعد المحاولة بعد دقيقة أو دقيقتين (لم تُحسب هذه المحاولة من حدّك).' : HA.fehlerText(j);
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
    s.appendChild(h('div', 'pr-korr-summe', [de('b', null, String(summe).replace('.', ',') + ' / ' + max), ar('span', null, T.summe_ar || P.summe_ar || 'نقطة في هذه المهمة (من 100 لوحدة الكتابة كلها)')]));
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
      b.appendChild(el('span', 'pr-abc-l', (P.abcGross ? 'ABC' : 'abc').charAt(i))); b.appendChild(el('span', null, o));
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
  function ergebnisZeile(r, n, teil, T) {
    var tp = T ? teilPunkte(T, r, n) : null;
    var p = tp != null ? Math.round(tp / (T.punkteMax || T.umrechnung[0][1]) * 100) : Math.round(r / n * 100), e = el('div', 'pr-ergebnis ' + (p >= 60 ? 'gut' : 'schwach'));
    e.appendChild(de('b', null, r + ' / ' + n + (tp != null ? ' → ' + String(tp).replace('.', ',') + ' / ' + (T.punkteMax || T.umrechnung[0][1]) + ' P.' : '')));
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
  // Ergebnis = Messpunkte: normal 1 je Aufgabe; Eingabefelder prüfen selbst (z._w.pruefe); Ankreuz-Gruppen geben 0–2 (z._w.punkte, z._max)
  function auswerten(alle) {
    var r = 0;
    alle.forEach(function (z) {
      var l = z._l != null ? z._l : z._it.l, pts, ok;
      if (z._w.punkte) { pts = z._w.punkte(l); ok = pts === (z._max || 1); }
      else { ok = z._w.pruefe ? z._w.pruefe(l) : z._w.wert() === l; pts = ok ? 1 : 0; }
      r += pts;
      if (z._w.markiere) z._w.markiere(ok, l); else markieren(z._w, ok, l, typeof l === 'number');
      if (z._kurz) { if (!ok && z._it.ar) z.appendChild(ar('small', 'pr-erkl-kurz', z._it.ar)); return; }
      z.appendChild(h('div', 'pr-erkl ' + (ok ? 'ok' : 'nein'), [z._it.beleg ? de('q', null, z._it.beleg) : null, ar('p', null, (ok ? '✓ ' : '✗ ') + z._it.ar)]));
    });
    return r;
  }
  function maxVon(alle) { return alle.reduce(function (s, z) { return s + (z._max || 1); }, 0); }
  // ÖSD: richtige Lösungen → Punkte laut Tabelle (T.umrechnung = [[ab, Punkte], …]) oder anteilig (T.punkteMax)
  function teilPunkte(T, r, max) {
    if (T.umrechnung) { for (var i = 0; i < T.umrechnung.length; i++) if (r >= T.umrechnung[i][0]) return T.umrechnung[i][1]; return 0; }
    if (T.punkteMax) return Math.round(r / max * T.punkteMax * 10) / 10;
    return null;
  }
  function antwortNorm(s) { return String(s == null ? '' : s).toLowerCase().replace(/ß/g, 'ss').replace(/[^a-z0-9äöü]/g, ''); }
  // Eingabefeld für offene Lösungen (ein Wort, Wortende, Zahl); l = Liste der richtigen Lösungen
  function eingabe(cls, maxLen, platzhalter) {
    var i = el('input', 'pr-ein ' + (cls || '')); i.type = 'text'; i.autocomplete = 'off'; i.spellcheck = false; i.lang = 'de'; i.dir = 'ltr';
    i.setAttribute('autocapitalize', 'off'); if (maxLen) i.maxLength = maxLen; if (platzhalter) i.placeholder = platzhalter;
    i.wert = function () { var v = i.value.trim(); return v ? v : null; };
    i.pruefe = function (l) { var v = antwortNorm(i.value); return !!v && [].concat(l).some(function (x) { return antwortNorm(x) === v; }); };
    i.markiere = function (ok, l) {
      i.readOnly = true; i.classList.add(ok ? 'ok' : 'falsch');
      if (!ok) { var s = el('span', 'pr-ein-loesung', [].concat(l).join(' / ')); s.lang = 'de'; i.parentNode && i.parentNode.insertBefore(s, i.nextSibling); }
    };
    return i;
  }
  function pruefLeiste(c, alle, T, nachher) {
    if (MODUS) { MODUS.gruppen.push({ alle: alle, T: T, nachher: nachher }); return; }
    var aus = el('div', 'pr-ausgabe');
    var pb = knopf('✔ Prüfen · صحّح إجاباتي', 'gold', function () {
      var offen = alle.filter(function (z) { return z._w.wert() == null; }).length;
      if (offen && !confirm('Noch ' + offen + ' Aufgabe(n) offen. Trotzdem prüfen?\nلم تُجب عن ' + offen + ' من الأسئلة. هل تريد التصحيح الآن؟')) return;
      if (HA.stopAudio) HA.stopAudio();
      var r = auswerten(alle);
      if (nachher) nachher();
      aus.innerHTML = ''; aus.appendChild(ergebnisZeile(r, maxVon(alle), T.id, (T.umrechnung || T.punkteMax) ? T : null));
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
      var art = el('article', 'pr-zeitung' + (tx.art ? ' pr-art-' + tx.art : '')); art.lang = 'de'; art.dir = 'ltr';
      if (tx.quelle) art.appendChild(de('small', 'pr-zeitung-quelle', tx.quelle));
      if (tx.titel) art.appendChild(de('h3', null, tx.titel));
      if (tx.unter) art.appendChild(de('p', 'pr-zeitung-unter', tx.unter));
      absaetze(art, tx.text);
      b.appendChild(art);
      var liste = el('div', 'pr-items');
      if (tx.beispiel) liste.appendChild(beispielAbc(tx.beispiel));
      // Aufgaben a/b/c oder Richtig/Falsch (DTZ Lesen Teil 3)
      tx.items.forEach(function (it) { var rf = it.typ === 'rf'; var z = zeile(it.nr, it.t, rf ? rfWahl() : abcWahl(it.o), rf ? '' : 'pr-item-abc'); z._it = it; liste.appendChild(z); alle.push(z); });
      b.appendChild(liste);
    });
    c.appendChild(b); c.appendChild(timer(T.minuten || 20));
    pruefLeiste(c, alle, T);
    return c;
  }

  // Teil 3: Situationen ↔ Anzeigen a–j (jede einmal), eine Situation = 0
  function lesenAnzeigen(T) {
    var A = T.aufgabe, c = karte('Prüfungsaufgabe', '٥ · التمرين بصيغة الامتحان');
    var b = blatt(T, 'Arbeitszeit: 10 Minuten'); A.anweisung.split('\n').forEach(function (p) { b.appendChild(de('p', 'pr-blatt-anw', p)); });
    if (A.kontext) b.appendChild(de('p', 'pr-blatt-sit', A.kontext));
    // Goethe: a–j + 0 mit Beispiel · telc: a–l + x · DTZ: a–h + X (ohne Beispiel)
    var KEINE = A.keine || '0', werte = (A.buchstaben || 'abcdefghij').split('').concat(A.ohneKeine ? [] : [KEINE]), alle = [], BSP = A.beispiel || { l: null };
    var liste = el('div', 'pr-items pr-situationen');
    function belegt() {
      var genutzt = {};
      alle.forEach(function (z) { var v = z._w.wert(); if (v && v !== KEINE) genutzt[v] = (genutzt[v] || 0) + 1; });
      alle.forEach(function (z) {
        Array.prototype.forEach.call(z._w.children, function (x) { var v = x.getAttribute('data-v'); x.classList.toggle('belegt', !!genutzt[v] && z._w.wert() !== v); });
      });
    }
    if (A.beispiel) {
      var bw = chipWahl(werte, 'pr-wahl pr-buchst'); bw.setze(A.beispiel.l);
      liste.appendChild(zeile('Beispiel ' + A.beispiel.nr, A.beispiel.t, bw, 'pr-bsp pr-item-buchst'));
    }
    A.items.forEach(function (it) {
      var w = chipWahl(werte, 'pr-wahl pr-buchst', belegt);
      Array.prototype.forEach.call(w.children, function (x) { if (x.getAttribute('data-v') === BSP.l) { x.disabled = true; x.classList.add('bsp'); } });
      var z = zeile(it.nr, it.t, w, 'pr-item-buchst'); z._it = it; liste.appendChild(z); alle.push(z);
    });
    b.appendChild(liste);
    var g = el('div', 'pr-anzeigen');
    A.anzeigen.forEach(function (a) {
      var k = el('div', 'pr-anzeige' + (a.b === BSP.l ? ' bsp' : '')); k.lang = 'de'; k.dir = 'ltr';
      k.appendChild(h('div', 'pr-anzeige-kopf', [el('span', 'pr-anzeige-b', a.b), el('b', null, a.titel)]));
      absaetze(k, a.text);
      if (a.b === BSP.l) k.appendChild(el('small', 'pr-anzeige-bsp', 'Beispiel'));
      g.appendChild(k);
    });
    b.appendChild(g);
    c.appendChild(b);
    c.appendChild(ar('p', 'pr-klein', A.hinweis_ar || '💡 الحرف المستخدم في موقف آخر يظهر باهتًا، لأن كل إعلان يُستخدم مرة واحدة فقط.'));
    c.appendChild(timer(T.minuten || 10));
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
    c.appendChild(b); c.appendChild(timer(T.minuten || 15));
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
    c.appendChild(b); c.appendChild(timer(T.minuten || 10));
    pruefLeiste(c, alle, T);
    return c;
  }

  var BUCHST = 'abcdefghijklmnopqrstuvwxyz';
  // „belegt“: Buchstaben, die schon bei einer anderen Aufgabe gewählt sind, blass zeigen (jede Lösung nur einmal)
  function belegtFuer(alle, ausser) {
    return function () {
      var genutzt = {};
      alle.forEach(function (z) { var v = z._w.wert(); if (v != null && v !== ausser) genutzt[v] = 1; });
      alle.forEach(function (z) { Array.prototype.forEach.call(z._w.children, function (x) { var v = x.getAttribute('data-v'); x.classList.toggle('belegt', !!genutzt[v] && z._w.wert() !== v); }); });
    };
  }
  function anweisungen(b, A) { A.anweisung.split('\n').forEach(function (p) { b.appendChild(de('p', 'pr-blatt-anw', p)); }); }

  // telc Lesen Teil 1: fünf Texte, zehn Überschriften a–j (jede höchstens einmal)
  function lesenUeberschriften(T) {
    var A = T.aufgabe, c = karte('Prüfungsaufgabe', '٥ · التمرين بصيغة الامتحان');
    var b = blatt(T, 'Arbeitszeit: ' + (T.minuten || 15) + ' Minuten'); anweisungen(b, A);
    var werte = A.ueberschriften.map(function (u, i) { return BUCHST.charAt(i); }), alle = [];
    var ul = el('div', 'pr-ueberschriften'); ul.lang = 'de'; ul.dir = 'ltr';
    A.ueberschriften.forEach(function (u, i) { ul.appendChild(h('div', 'pr-ueb', [el('span', 'pr-anzeige-b', werte[i]), el('span', null, u)])); });
    b.appendChild(ul);
    var belegt = belegtFuer(alle), frage = A.frage || 'Welche Überschrift passt?';
    // Goethe B2 Lesen Teil 5: Beispiel-Paragraf mit Lösung; dieser Buchstabe ist danach gesperrt
    if (A.beispiel) {
      var ba = el('article', 'pr-zeitung pr-kurztext'); ba.lang = 'de'; ba.dir = 'ltr';
      if (A.beispiel.titel) ba.appendChild(de('h4', null, A.beispiel.titel));
      absaetze(ba, A.beispiel.text); b.appendChild(ba);
      var bw = chipWahl(werte, 'pr-wahl pr-buchst'); bw.setze(A.beispiel.l);
      b.appendChild(zeile('Beispiel', frage, bw, 'pr-item-buchst pr-bsp'));
    }
    A.items.forEach(function (it) {
      var art = el('article', 'pr-zeitung pr-kurztext'); art.lang = 'de'; art.dir = 'ltr';
      if (it.titel) art.appendChild(de('h4', null, it.titel));
      absaetze(art, it.text);
      b.appendChild(art);
      var w = chipWahl(werte, 'pr-wahl pr-buchst', belegt);
      if (A.beispiel) Array.prototype.forEach.call(w.children, function (x) { if (x.getAttribute('data-v') === A.beispiel.l) { x.disabled = true; x.classList.add('bsp'); } });
      var z = zeile(it.nr, frage, w, 'pr-item-buchst'); z._it = it;
      b.appendChild(z); alle.push(z);
    });
    c.appendChild(b); c.appendChild(timer(T.minuten || 15));
    c.appendChild(ar('p', 'pr-klein', A.hinweis_ar || '💡 عشرة عناوين لخمسة نصوص: خمسة عناوين لا تناسب أي نص. العنوان المستخدم يظهر باهتًا.'));
    pruefLeiste(c, alle, T);
    return c;
  }

  // Lückentext: a/b/c je Lücke (telc Sprachbausteine 1, DTZ Lesen 5) oder Wortliste a–o (telc Sprachbausteine 2)
  // Text mit {{21}} an den Lücken; Auswahl erscheint sofort im Text
  function lesenLuecke(T) {
    var A = T.aufgabe, bank = !!A.woerter, c = karte('Prüfungsaufgabe', '٥ · التمرين بصيغة الامتحان');
    var b = blatt(T, 'Arbeitszeit: ' + (T.minuten || 15) + ' Minuten'); anweisungen(b, A);
    var luecken = {}, txt = el('div', 'pr-lueckentext' + (A.brief ? ' pr-lueckenbrief' : '')); txt.lang = 'de'; txt.dir = 'ltr';
    A.text.split('\n').forEach(function (absatz) {
      var p = el('p');
      absatz.split(/(\{\{\d+\}\})/).forEach(function (t) {
        var m = /^\{\{(\d+)\}\}$/.exec(t);
        if (m && m[1] === '0' && A.beispiel) p.appendChild(el('span', 'pr-luecke voll', '0 ' + A.beispiel.o[A.beispiel.l]));
        else if (m) { var s = el('span', 'pr-luecke', m[1]); luecken[m[1]] = s; p.appendChild(s); }
        else if (t) p.appendChild(document.createTextNode(t));
      });
      txt.appendChild(p);
    });
    b.appendChild(txt);
    var werte = null;
    if (bank) {
      werte = A.woerter.map(function (w, i) { return BUCHST.charAt(i); });
      var wl = el('div', 'pr-ueberschriften pr-wortliste'); wl.lang = 'de'; wl.dir = 'ltr';
      A.woerter.forEach(function (w, i) { wl.appendChild(h('div', 'pr-ueb', [el('span', 'pr-anzeige-b', werte[i]), el('span', null, w)])); });
      b.appendChild(wl);
    }
    var alle = [], liste = el('div', 'pr-items'), belegt = belegtFuer(alle);
    if (A.beispiel && !bank) liste.appendChild(beispielAbc({ nr: 0, t: '', o: A.beispiel.o, l: A.beispiel.l }));
    function zeigen(z) {
      var v = z._w.wert(), s = luecken[z._it.nr]; if (!s) return;
      s.textContent = v == null ? z._it.nr : z._it.nr + ' ' + (bank ? A.woerter[BUCHST.indexOf(v)] : z._it.o[v]);
      s.classList.toggle('voll', v != null);
    }
    A.items.forEach(function (it) {
      var z = null, w = bank ? chipWahl(werte, 'pr-wahl pr-buchst', function () { belegt(); zeigen(z); }) : abcWahl(it.o, function () { zeigen(z); });
      z = zeile(it.nr, '', w, bank ? 'pr-item-buchst' : 'pr-item-abc'); z._it = it; liste.appendChild(z); alle.push(z);
    });
    b.appendChild(liste);
    c.appendChild(b); c.appendChild(timer(T.minuten || 15));
    if (A.hinweis_ar) c.appendChild(ar('p', 'pr-klein', A.hinweis_ar));
    else if (bank) c.appendChild(ar('p', 'pr-klein', '💡 خمس عشرة كلمة لعشر فجوات: كل كلمة تُستخدم مرة واحدة، وخمس كلمات تبقى. الكلمة التي تختارها تظهر في النص مباشرة.'));
    else c.appendChild(ar('p', 'pr-klein', '💡 الكلمة التي تختارها تظهر في النص مباشرة، فاقرأ الجملة كاملة مرة أخرى قبل أن تنتقل.'));
    pruefLeiste(c, alle, T);
    return c;
  }

  // DTZ Lesen Teil 1: Wegweiser / Informationstafel, Aufgaben a/b/c
  function lesenWegweiser(T) {
    var A = T.aufgabe, c = karte('Prüfungsaufgabe', '٥ · التمرين بصيغة الامتحان');
    var b = blatt(T, 'Arbeitszeit: ' + (T.minuten || 10) + ' Minuten'); anweisungen(b, A);
    if (A.kontext) b.appendChild(de('p', 'pr-blatt-sit', A.kontext));
    var alle = [], liste = el('div', 'pr-items');
    if (A.beispiel) liste.appendChild(beispielAbc(A.beispiel));
    A.items.forEach(function (it) { var z = zeile(it.nr, it.t, abcWahl(it.o), 'pr-item-abc'); z._it = it; liste.appendChild(z); alle.push(z); });
    b.appendChild(liste);
    var tf = el('div', 'pr-wegweiser'); tf.lang = 'de'; tf.dir = 'ltr';
    tf.appendChild(el('h3', null, A.tafel.titel));
    var tb = el('table');
    A.tafel.zeilen.forEach(function (r) { tb.appendChild(h('tr', null, [el('th', null, r[0]), el('td', null, r[1])])); });
    tf.appendChild(tb); b.appendChild(tf);
    c.appendChild(b); c.appendChild(timer(T.minuten || 10));
    pruefLeiste(c, alle, T);
    return c;
  }

  // ÖSD B2 Lesen Aufgabe 3: rechter Rand abgeschnitten, fehlende Wörter/Wortteile (max. 3 Buchstaben) an den Rand schreiben
  // A.zeilen: [{ t: 'Text bis zum Rand', nr: 1 } | { t: '…', bsp: 'a', l: 'ahl' } | { t: '…' }]
  function lesenRand(T) {
    var A = T.aufgabe, c = karte('Prüfungsaufgabe', '٥ · التمرين بصيغة الامتحان');
    var b = blatt(T, 'Arbeitszeit: ' + (T.minuten || 20) + ' Minuten'); anweisungen(b, A);
    var its = {}; A.items.forEach(function (it) { its[it.nr] = it; });
    var blattR = el('div', 'pr-rand'); blattR.lang = 'de'; blattR.dir = 'ltr';
    if (A.titel) blattR.appendChild(el('h3', null, A.titel));
    var alle = [];
    A.zeilen.forEach(function (zl) {
      var r = el('div', 'pr-rand-zeile' + (zl.titel ? ' titel' : ''));
      r.appendChild(el('span', 'pr-rand-text', zl.t));
      var feld = el('span', 'pr-rand-feld');
      if (zl.bsp) { feld.appendChild(el('span', 'pr-rand-bsp', zl.l)); feld.appendChild(el('small', 'pr-rand-nr', '(' + zl.bsp + ')')); }
      else if (zl.nr) {
        var w = eingabe('pr-ein-rand', 12);
        feld.appendChild(w); feld.appendChild(el('small', 'pr-rand-nr', String(zl.nr)));
        var z = el('span', 'pr-rand-item'); z.appendChild(feld); z._w = w; z._it = its[zl.nr]; z._kurz = true; alle.push(z);
        r.appendChild(z); blattR.appendChild(r); return;
      }
      r.appendChild(feld); blattR.appendChild(r);
    });
    b.appendChild(blattR);
    c.appendChild(b); c.appendChild(timer(T.minuten || 20));
    c.appendChild(ar('p', 'pr-klein', '💡 اقرأ السطر التالي أيضًا قبل أن تكتب: الكلمة الناقصة تكمّل السطر، وأحيانًا تبدأ الجملة الجديدة في السطر التالي. اكتب الحروف الناقصة فقط (3 حروف على الأكثر)، والحروف الكبيرة أو الصغيرة لا تهمّ.'));
    pruefLeiste(c, alle, T);
    return c;
  }
  // ÖSD B2 Lesen Aufgabe 4: Text mit offenen Lücken {{n}}, je ein Wort (Beispiel {{0}})
  function lesenOffen(T) {
    var A = T.aufgabe, c = karte('Prüfungsaufgabe', '٥ · التمرين بصيغة الامتحان');
    var b = blatt(T, 'Arbeitszeit: ' + (T.minuten || 20) + ' Minuten'); anweisungen(b, A);
    var its = {}; A.items.forEach(function (it) { its[it.nr] = it; });
    var txt = el('div', 'pr-lueckentext' + (A.brief ? ' pr-lueckenbrief' : '')); txt.lang = 'de'; txt.dir = 'ltr';
    var alle = [];
    A.text.split('\n').forEach(function (absatz) {
      var p = el('p');
      absatz.split(/(\{\{\d+\}\})/).forEach(function (t) {
        var m = /^\{\{(\d+)\}\}$/.exec(t);
        if (m && m[1] === '0') p.appendChild(h('span', 'pr-offen', [el('small', null, '(0)'), el('span', 'pr-luecke voll', A.beispiel)]));
        else if (m) {
          var w = eingabe('pr-ein-wort', 25), z = h('span', 'pr-offen', [el('small', null, '(' + m[1] + ')'), w]);
          z._w = w; z._it = its[m[1]]; z._kurz = true; alle.push(z); p.appendChild(z);
        }
        else if (t) p.appendChild(document.createTextNode(t));
      });
      txt.appendChild(p);
    });
    b.appendChild(txt);
    c.appendChild(b); c.appendChild(timer(T.minuten || 20));
    c.appendChild(ar('p', 'pr-klein', '💡 كل فجوة = كلمة واحدة بالضبط. اقرأ الجملة كاملة ثم اسأل: هل أحتاج حرف جر؟ ضميرًا؟ أداة ربط؟ أداة تعريف؟ وأي حالة إعرابية؟ لا تترك أي فجوة فارغة.'));
    pruefLeiste(c, alle, T);
    return c;
  }

  // Goethe B2 Lesen Teil 1: vier Personen (Texte a–d), Aussagen zuordnen; Personen können mehrmals gewählt werden
  function lesenPersonen(T) {
    var A = T.aufgabe, c = karte('Prüfungsaufgabe', '٥ · التمرين بصيغة الامتحان');
    var b = blatt(T, 'Arbeitszeit: ' + (T.minuten || 15) + ' Minuten'); anweisungen(b, A);
    var werte = A.personen.map(function (p) { return p.b; }), alle = [], liste = el('div', 'pr-items');
    if (A.beispiel) { var bw = chipWahl(werte, 'pr-wahl pr-buchst'); bw.setze(A.beispiel.l); liste.appendChild(zeile('Beispiel ' + A.beispiel.nr, A.beispiel.t, bw, 'pr-item-buchst pr-bsp')); }
    A.items.forEach(function (it) { var z = zeile(it.nr, it.t, chipWahl(werte, 'pr-wahl pr-buchst'), 'pr-item-buchst'); z._it = it; liste.appendChild(z); alle.push(z); });
    b.appendChild(liste);
    var g = el('div', 'pr-anzeigen');
    A.personen.forEach(function (p) {
      var k = el('div', 'pr-anzeige'); k.lang = 'de'; k.dir = 'ltr';
      k.appendChild(h('div', 'pr-anzeige-kopf', [el('span', 'pr-anzeige-b', p.b), el('b', null, p.name)]));
      absaetze(k, p.text); g.appendChild(k);
    });
    b.appendChild(g);
    c.appendChild(b);
    c.appendChild(ar('p', 'pr-klein', A.hinweis_ar || '💡 يمكن أن تختار الشخص نفسه لأكثر من عبارة، وقد لا يُختار شخص ما أبدًا.'));
    c.appendChild(timer(T.minuten || 15));
    pruefLeiste(c, alle, T);
    return c;
  }
  function uebungLesen(T) {
    if (T.typ === 'personen') return lesenPersonen(T);
    if (T.typ === 'rand') return lesenRand(T);
    if (T.typ === 'offen') return lesenOffen(T);
    if (T.typ === 'ueberschriften') return lesenUeberschriften(T);
    if (T.typ === 'luecke') return lesenLuecke(T);
    if (T.typ === 'wegweiser') return lesenWegweiser(T);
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
    c.appendChild(timer(T.minuten || 10));
    pruefLeiste(c, ws, T, function () {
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
    });
    return c;
  }

  // =====================================================================
  // Hören
  // =====================================================================
  // Ankreuzen mit mehreren richtigen Kästchen (ÖSD „polytome Items“): alle Kästchen richtig = 2, mindestens die Hälfte = 1
  function kreuzGruppe(optionen) {
    var w = el('span', 'pr-kreuze'), boxen = [];
    optionen.forEach(function (o) {
      var l = el('label', 'pr-kreuz'), cb = el('input'); cb.type = 'checkbox';
      l.appendChild(cb); l.appendChild(de('span', null, ' ' + o)); w.appendChild(l); boxen.push(cb);
    });
    w.wert = function () { return ''; };   // leer lassen kann richtig sein
    function treffer(l) { var m = 0; boxen.forEach(function (cb, i) { if (cb.checked === (l.indexOf(i) >= 0)) m++; }); return m; }
    w.punkte = function (l) { var m = treffer(l), k = boxen.length; return m === k ? 2 : m * 2 >= k ? 1 : 0; };
    w.markiere = function (ok, l) {
      boxen.forEach(function (cb, i) {
        cb.disabled = true; var soll = l.indexOf(i) >= 0, lab = cb.parentNode;
        if (soll) lab.classList.add('loesung'); if (cb.checked && !soll) lab.classList.add('falsch');
      });
      w.classList.add(ok ? 'ok' : 'teil');
    };
    return w;
  }
  // ÖSD B2 Hören Aufgabe 2: Informationen in eine Tabelle eintragen oder ankreuzen, 1× hören
  function hoerenTabelle(T) {
    var A = T.aufgabe, c = karte('Prüfungsaufgabe', '٥ · التمرين بصيغة الامتحان'), tx = A.texte[0];
    var b = blatt(T, 'Dauer: ' + T.dauer);
    anweisungen(b, A);
    if (A.kontext) b.appendChild(de('p', 'pr-blatt-sit', A.kontext));
    c.appendChild(ar('p', 'pr-klein', '🎧 تسمع الحوار مرة واحدة فقط، كما في الامتحان. اقرأ الجدول أولًا (في الامتحان 90 ثانية)، واكتب الأرقام والكلمات القصيرة أثناء الاستماع. بعد التصحيح يمكنك الاستماع بلا حدود وقراءة النص.'));
    var gehoert = 0, src = HA.audioDatei && HA.audioDatei(P.id + '-m' + (T.modell || 1) + '-' + (T.basis || T.id) + '-1');
    var box = el('div', 'pr-hoertext'); box.appendChild(de('h3', null, tx.titel));
    var pl = HA.player({ lines: tx.lines, src: src, max: tx.max || 1, rate: 0.95, used: function () { return gehoert; }, setUsed: function (n) { gehoert = n; } });
    box.appendChild(pl); b.appendChild(box);
    var tb = el('table', 'pr-hoertab'); tb.lang = 'de'; tb.dir = 'ltr';
    tb.appendChild(h('tr', null, A.tabelle.kopf.map(function (k) { return el('th', null, k); })));
    var alle = [];
    A.tabelle.zeilen.forEach(function (zl) {
      var tr = el('tr'); tr.appendChild(el('th', null, zl.t));
      zl.zellen.forEach(function (zz) {
        var td = el('td');
        if (zz.bsp) { td.classList.add('bsp'); td.appendChild(el('span', null, zz.bsp)); }
        else {
          var w = zz.k ? kreuzGruppe(zz.k) : eingabe('pr-ein-tab', 30);
          var z = el('span', 'pr-tab-item');
          if (zz.vor) z.appendChild(el('span', null, zz.vor + ' '));
          z.appendChild(w);
          if (zz.nach) z.appendChild(el('span', null, ' ' + zz.nach));
          z.appendChild(el('sup', 'pr-tab-nr', String(zz.nr)));
          z._w = w; z._it = { l: zz.l, ar: zz.ar }; z._kurz = true; if (zz.k) z._max = zz.k.length > 1 ? 2 : 1;
          td.appendChild(z); alle.push(z);
        }
        tr.appendChild(td);
      });
      tb.appendChild(tr);
    });
    var tw = el('div', 'pr-tabwrap'); tw.appendChild(tb); b.appendChild(tw);
    c.appendChild(b);
    c.appendChild(ar('p', 'pr-klein', '💡 الخانة التي فيها أكثر من مربع: قد يكون الصحيح مربعًا واحدًا أو أكثر. إذا كانت كل المربعات صحيحة تأخذ نقطتين، وإذا كان نصفها على الأقل صحيحًا تأخذ نقطة واحدة.'));
    pruefLeiste(c, alle, T, function () {
      var neu = HA.player({ lines: tx.lines, src: src, frei: true, transkriptKnopf: true, rate: 0.95, used: function () { return 0; }, setUsed: function () {} });
      box.replaceChild(neu, pl); pl = neu;
    });
    return c;
  }
  function uebungHoeren(T) {
    if (T.typ === 'tabelle') return hoerenTabelle(T);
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
    var mitDatei = A.texte.every(function (tx, ti) { return HA.audioDatei && HA.audioDatei(P.id + '-m' + (T.modell || 1) + '-' + (T.basis || T.id) + '-' + (ti + 1)); });
    if (mitDatei) akz = {};   // aufgenommene Dateien: Akzente sind schon in der Aufnahme
    Object.keys(akz).forEach(function (a) { (HA.hatAkzent && HA.hatAkzent(a) ? da : fehlt).push(namen[a] || a); });
    if (da.length) c.appendChild(ar('p', 'pr-klein', '🗣️ في هذا التمرين ستسمع أيضًا لهجة ' + da.join(' و') + '، كما يحدث في الامتحان.'));
    if (fehlt.length) c.appendChild(ar('p', 'pr-klein', '🗣️ بعض المتحدثين في الأصل بلهجة ' + fehlt.join(' و') + '، لكن جهازك لا يملك هذا الصوت، فستسمع صوتًا ألمانيًّا عاديًّا. (متصفح Edge على الكمبيوتر فيه هذه الأصوات.)'));
    var gehoert = {}, alle = [];
    if (A.personen) {
      var leg = el('div', 'pr-personen'); leg.lang = 'de';
      A.personen.forEach(function (p, i) { leg.appendChild(h('span', null, [el('b', null, 'abc'.charAt(i)), document.createTextNode(' ' + p)])); });
      b.appendChild(leg);
    }
    // DTZ Hören Teil 4: Aussagen a–f, jede Person bekommt eine (drei bleiben übrig)
    var zWerte = null, zBelegt = null;
    if (A.aussagen) {
      zWerte = A.aussagen.map(function (x, i) { return BUCHST.charAt(i); });
      var al = el('div', 'pr-ueberschriften'); al.lang = 'de'; al.dir = 'ltr';
      A.aussagen.forEach(function (x, i) { al.appendChild(h('div', 'pr-ueb', [el('span', 'pr-anzeige-b', zWerte[i]), el('span', null, x)])); });
      b.appendChild(al);
      zBelegt = belegtFuer(alle);
    }
    A.texte.forEach(function (tx, ti) {
      var box = el('div', 'pr-hoertext');
      box.appendChild(de('h3', null, tx.titel));
      tx._src = HA.audioDatei && HA.audioDatei(P.id + '-m' + (T.modell || 1) + '-' + (T.basis || T.id) + '-' + (ti + 1));
      var pl = HA.player({ lines: tx.lines, src: tx._src, max: tx.max || 2, rate: 0.95, used: function () { return gehoert[ti] || 0; }, setUsed: function (n) { gehoert[ti] = n; } });
      box.appendChild(pl); box._pl = pl; box._tx = tx;
      if (A.beispiel && ti === 0) {
        var bw = abcWahl(A.personen); bw.children[A.beispiel.l].classList.add('an'); bw.classList.add('fertig');
        box.appendChild(zeile('Beispiel ' + A.beispiel.nr, A.beispiel.t, bw, 'pr-item-abc pr-bsp'));
      }
      // DTZ: Beispieltext mit schon gelöster Aufgabe (a/b/c, Richtig/Falsch oder Zuordnung)
      if (tx.beispiel) [].concat(tx.beispiel).forEach(function (bx) {
        var bw;
        if (bx.typ === 'rf') { bw = rfWahl(); bw.children[bx.l === 'R' ? 0 : 1].classList.add('an'); bw.classList.add('fertig'); }
        else if (bx.typ === 'zuord') { bw = chipWahl(zWerte, 'pr-wahl pr-buchst'); bw.setze(bx.l); }
        else { bw = abcWahl(bx.o); bw.children[bx.l].classList.add('an'); bw.classList.add('fertig'); }
        box.appendChild(zeile('Beispiel ' + (bx.nr != null ? bx.nr : 0), bx.t, bw, (bx.typ === 'zuord' ? 'pr-item-buchst' : bx.typ === 'rf' ? '' : 'pr-item-abc') + ' pr-bsp'));
      });
      tx.items.forEach(function (it) {
        var zu = it.typ === 'zuord';
        var w = it.typ === 'abc' ? abcWahl(it.o) : it.typ === 'wer' ? abcWahl(A.personen) : zu ? chipWahl(zWerte, 'pr-wahl pr-buchst', function () { zBelegt(); }) : rfWahl();
        if (zu && A.beispiel_buchstabe) Array.prototype.forEach.call(w.children, function (x) { if (x.getAttribute('data-v') === A.beispiel_buchstabe) { x.disabled = true; x.classList.add('bsp'); } });
        var z = zeile(it.nr, it.t, w, zu ? 'pr-item-buchst' : it.typ === 'rf' || !it.typ ? '' : 'pr-item-abc'); z._it = it; box.appendChild(z); alle.push(z);
      });
      b.appendChild(box);
      tx._box = box;
    });
    c.appendChild(b);
    pruefLeiste(c, alle, T, function () {
      A.texte.forEach(function (tx) {
        var neu = HA.player({ lines: tx.lines, src: tx._src, frei: true, transkriptKnopf: true, rate: 0.95, used: function () { return 0; }, setUsed: function () {} });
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
    var b = blatt(T, 'Dauer: ' + (T.dauer || 'circa drei Minuten'));
    b.appendChild(de('p', 'pr-blatt-sit', A.situation));
    b.appendChild(de('p', 'pr-blatt-anw', A.anweisung));
    var k = el('div', 'pr-blatt-kasten'); k.lang = 'de';
    if (A.kasten) k.appendChild(el('b', null, A.kasten));
    var ul = el('ul'); A.punkte.forEach(function (p) { ul.appendChild(el('li', null, p)); }); k.appendChild(ul);
    b.appendChild(k);
    // ÖSD B2 Aufgabe 3: zwei Stellungnahmen, Sie vertreten eine davon
    if (A.stellungnahmen) {
      var g = el('div', 'pr-zitate zwei'); g.lang = 'de'; g.dir = 'ltr';
      A.stellungnahmen.forEach(function (s, i) {
        g.appendChild(h('div', 'pr-zitat', [el('b', null, 'Person ' + (i + 1)), el('p', null, s.t), el('small', null, s.wer)]));
      });
      b.appendChild(g);
    }
    c.appendChild(b);
    c.appendChild(ar('p', 'pr-uebersetzung', '🌐 ' + A.situation_ar));
    c.appendChild(ar('h3', null, '🕒 التحضير: اكتب ملاحظاتك'));
    var notiz = el('textarea', 'pr-text pr-notiz'); notiz.rows = 6; notiz.lang = 'de'; notiz.dir = 'ltr';
    notiz.placeholder = A.punkte.map(function (p) { return p.replace(/\?$/, '') + ': …'; }).join('\n');
    notiz.value = entwurf(P.id + '-' + T.id + '-notiz'); notiz.addEventListener('input', function () { entwurf(P.id + '-' + T.id + '-notiz', notiz.value); });
    c.appendChild(notiz);
    c.appendChild(timer(T.minuten || 5));
    c.appendChild(ar('p', 'pr-klein', A.vorbereitung_ar || P.vorbereitung_ar || 'في الامتحان لديك 15 دقيقة تحضير للأجزاء الثلاثة كلها، أي نحو 5 دقائق لهذا الجزء.'));

    // Rollenspiel
    var rs = el('div', 'pr-rollenspiel');
    rs.appendChild(ar('h3', null, '🎭 تدرّب على الحوار: أنت تتكلم، والكمبيوتر هو شريكك'));
    rs.appendChild(ar('p', 'pr-klein', 'اختر دورك. يقرأ الكمبيوتر جملة شريكك بصوت مسموع، ثم تقول أنت ردّك بصوت عالٍ. بعد ذلك يمكنك أن ترى الرد النموذجي وتقارن.'));
    var wahl = el('div', 'pr-leiste'), buehne = el('div', 'pr-buehne');
    ['A', 'B'].forEach(function (rolle, ri) {
      var name = A.rollen ? A.rollen[ri] : 'Ich bin ' + rolle + (rolle === 'A' ? ' (beginnt) · أنا أبدأ الحوار' : ' · أنا الطرف الثاني');
      wahl.appendChild(knopf(name, rolle === 'A' ? '' : 'ghost', function () { rollenspiel(A.dialog, rolle, buehne, T.id); }));
    });
    rs.appendChild(wahl); rs.appendChild(buehne);
    c.appendChild(rs);
    c.appendChild(aufnahme());
    return c;
  }
  function rollenspiel(D, rolle, buehne, tid) {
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
        merken(tid, null); return;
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
        (function (n, k) { n.value = entwurf(k); n.addEventListener('input', function () { entwurf(k, n.value); }); })(n, P.id + '-' + T.id + '-' + th.nr + '-' + i);
        b.appendChild(h('div', 'pr-folienreihe', [folie(th, i), n]));
      }
      buehne.appendChild(b);
      var ul = el('ol', 'pr-liste'); ul.dir = 'rtl';
      A.anweisungen_ar.forEach(function (t) { ul.appendChild(ar('li', null, t)); });
      buehne.appendChild(ar('p', 'pr-uebersetzung', '🌐 ما المطلوب في كل شريحة:'));
      buehne.appendChild(ul);
      buehne.appendChild(timer(T.minuten || 5));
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
        if (i >= 5) { st.appendChild(ar('p', 'pr-ergebnis gut', '👏 أكملت العرض كله! الآن سجّل العرض كاملًا (نحو 3 دقائق) دون توقف، واستمع إليه.')); merken(T.id, null); return; }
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
    var A = T.aufgabe, TH = teilMitModell('sp2', T.modell || 1).aufgabe.themen;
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
    notiz.value = entwurf(P.id + '-' + T.id + '-notiz'); notiz.addEventListener('input', function () { entwurf(P.id + '-' + T.id + '-notiz', notiz.value); });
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
      if (i >= A.fragen.length) { steuer.appendChild(ar('p', 'pr-ergebnis gut', '👏 أحسنت! أعد التمرين وحاول أن تجيب بجمل أطول، ثم سجّل نفسك.')); merken(T.id, null); return; }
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

  // Fragen nacheinander: Prüfer/Partner fragt (Stimme), Sie antworten laut, dann Musterantwort
  function fragenBox(fragen, titelAr, hinweisAr, tid) {
    var s = el('div', 'pr-rollenspiel');
    s.appendChild(ar('h3', null, titelAr));
    if (hinweisAr) s.appendChild(ar('p', 'pr-klein', hinweisAr));
    var verlauf = el('div', 'pr-verlauf'), steuer = el('div', 'pr-leiste'), i = 0;
    function frage() {
      steuer.innerHTML = '';
      if (i >= fragen.length) { steuer.appendChild(ar('p', 'pr-ergebnis gut', '👏 أحسنت! أعد التمرين وحاول أن تجيب بجمل أطول، ثم سجّل نفسك.')); merken(tid, null); return; }
      var f = fragen[i++];
      var bl = el('div', 'pr-blase partner spricht'); bl.appendChild(de('small', null, f.wer || 'Prüferin')); bl.appendChild(de('p', null, f.t)); verlauf.appendChild(bl);
      sprich(f.t, function () { bl.classList.remove('spricht'); }, f.s);
      var an = el('div', 'pr-blase ich'); an.appendChild(de('small', null, 'Sie')); var at = de('p', null, f.a); at.hidden = true; an.appendChild(at);
      var dran = ar('p', 'pr-dran', '🎤 دورك الآن: أجب بصوت عالٍ'); an.appendChild(dran); verlauf.appendChild(an);
      an.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      steuer.appendChild(knopf('🔁 Frage wiederholen · أعد السؤال', 'ghost', function () { sprich(f.t, null, f.s); }));
      steuer.appendChild(knopf('👁 Musterantwort · الإجابة النموذجية', 'gold', function () {
        at.hidden = false; if (dran.parentNode) an.removeChild(dran); steuer.innerHTML = '';
        steuer.appendChild(knopf('🔊', 'ghost', function () { sprich(f.a); }));
        steuer.appendChild(knopf(i < fragen.length ? 'Nächste Frage ▸ · السؤال التالي' : 'Fertig ✓ · انتهيت', '', frage));
      }));
    }
    s.appendChild(knopf('▶ Fragen starten · ابدأ الأسئلة', '', function () { verlauf.innerHTML = ''; i = 0; frage(); }));
    s.appendChild(verlauf); s.appendChild(steuer);
    return s;
  }
  function musterBox(titelDe, text, knopfAr) {
    var box = el('div', 'pr-muster-box'); box.hidden = true;
    box.appendChild(h('div', 'pr-muster-folie-kopf', [de('b', null, titelDe), lautKnopf(text)]));
    text.split('\n').forEach(function (p) { box.appendChild(de('p', null, p)); });
    var w = el('div'); w.appendChild(knopf('👁 ' + titelDe + ' · ' + knopfAr, 'gold', function () { box.hidden = false; })); w.appendChild(box);
    return w;
  }
  // telc Sprechen Teil 1 (Kontaktaufnahme) · DTZ Sprechen Teil 1 (über sich sprechen)
  function uebungFragen(T) {
    var A = T.aufgabe, c = karte('Prüfungsaufgabe', '٥ · التمرين بصيغة الامتحان');
    var b = blatt(T, 'Dauer: ' + T.dauer);
    if (A.situation) b.appendChild(de('p', 'pr-blatt-sit', A.situation));
    if (A.anweisung) b.appendChild(de('p', 'pr-blatt-anw', A.anweisung));
    if (A.punkte) {
      var k = el('div', 'pr-blatt-kasten'); k.lang = 'de';
      if (A.kasten) k.appendChild(el('b', null, A.kasten));
      var ul = el('ul'); A.punkte.forEach(function (p) { ul.appendChild(el('li', null, p)); }); k.appendChild(ul);
      b.appendChild(k);
    }
    c.appendChild(b);
    if (A.situation_ar) c.appendChild(ar('p', 'pr-uebersetzung', '🌐 ' + A.situation_ar));
    if (A.vorstellung) {
      c.appendChild(ar('h3', null, '١) قدّم نفسك (نحو دقيقة)'));
      c.appendChild(ar('p', 'pr-klein', 'تكلّم بصوت عالٍ عن النقاط المذكورة، ثم قارن بالنموذج.'));
      c.appendChild(musterBox('Mustervorstellung', A.vorstellung, 'التقديم النموذجي'));
    }
    c.appendChild(fragenBox(A.fragen, A.fragen_titel_ar || '🗣️ أجب عن الأسئلة', A.fragen_ar || 'يقرأ الكمبيوتر السؤال بصوت مسموع. أجب بصوت عالٍ بجملتين أو ثلاث (جواب + سبب أو مثال)، ثم قارن بالإجابة النموذجية.', T.id));
    c.appendChild(aufnahme(A.aufnahme_ar));
    return c;
  }
  // telc Sprechen Teil 2 (Gespräch über ein Thema, Text) · DTZ Sprechen Teil 2 (Bild beschreiben, über Erfahrungen sprechen)
  function uebungThema(T) {
    var A = T.aufgabe, c = karte('Prüfungsaufgabe', '٥ · التمرين بصيغة الامتحان');
    var b = blatt(T, 'Dauer: ' + T.dauer);
    if (A.situation) b.appendChild(de('p', 'pr-blatt-sit', A.situation));
    if (A.anweisung) b.appendChild(de('p', 'pr-blatt-anw', A.anweisung));
    if (A.bild) {
      var fig = el('figure', 'pr-foto'); var img = el('img'); img.src = A.bild.datei; img.alt = A.bild.alt || ''; img.loading = 'lazy'; fig.appendChild(img);
      if (A.bild.autor) { var cap = el('figcaption'); cap.lang = 'de'; cap.textContent = 'Foto: ' + A.bild.autor + ' · ' + A.bild.lizenz; fig.appendChild(cap); }
      b.appendChild(fig);
    }
    if (A.text) {
      var art = el('article', 'pr-zeitung'); art.lang = 'de'; art.dir = 'ltr';
      if (A.text.quelle) art.appendChild(de('small', 'pr-zeitung-quelle', A.text.quelle));
      art.appendChild(de('h3', null, A.text.titel));
      absaetze(art, A.text.text);
      b.appendChild(art);
    }
    c.appendChild(b);
    if (A.situation_ar) c.appendChild(ar('p', 'pr-uebersetzung', '🌐 ' + A.situation_ar));
    var notiz = el('textarea', 'pr-text pr-notiz'); notiz.rows = 4; notiz.lang = 'de'; notiz.dir = 'ltr'; notiz.placeholder = A.notiz_vorlage || 'Notizen …';
    notiz.value = entwurf(P.id + '-' + T.id + '-notiz'); notiz.addEventListener('input', function () { entwurf(P.id + '-' + T.id + '-notiz', notiz.value); });
    c.appendChild(ar('h3', null, '🕒 ' + (A.notiz_ar || 'التحضير: اكتب كلمات مفتاحية')));
    c.appendChild(notiz);
    if (A.muster) {
      c.appendChild(ar('h3', null, A.muster_ar || '١) تكلّم أنت أولًا'));
      c.appendChild(ar('p', 'pr-klein', A.muster_hinweis_ar || 'تكلّم بصوت عالٍ نحو دقيقة، ثم قارن بالنموذج.'));
      c.appendChild(musterBox(A.muster_titel || 'Mustertext', A.muster, 'النص النموذجي'));
    }
    if (A.partner) {
      var s1 = el('div', 'pr-rollenspiel');
      s1.appendChild(ar('h3', null, A.partner_ar || '٢) استمع إلى شريكك'));
      s1.appendChild(h('p', 'pr-klein', [de('b', null, A.partner.titel)]));
      s1.appendChild(HA.player({ lines: A.partner.text.split('\n').map(function (t) { return { s: 'm', t: t }; }), frei: true, transkriptKnopf: true, rate: 0.95, used: function () { return 0; }, setUsed: function () {} }));
      c.appendChild(s1);
    }
    if (A.fragen) c.appendChild(fragenBox(A.fragen, A.fragen_titel_ar || '٣) النقاش: أجب عن الأسئلة', A.fragen_ar, T.id));
    c.appendChild(aufnahme(A.aufnahme_ar));
    return c;
  }

  // Goethe B2 Sprechen Teil 1: Vortrag (Thema 1 oder 2 wählen), danach Fragen; eine Frage zum Vortrag des Partners
  function uebungVortrag(T) {
    var A = T.aufgabe, c = karte('Prüfungsaufgabe', '٥ · التمرين بصيغة الامتحان');
    var b = blatt(T, 'Dauer: ' + T.dauer);
    if (A.anweisung) A.anweisung.split('\n').forEach(function (p) { b.appendChild(de('p', 'pr-blatt-anw', p)); });
    var wahl = el('div', 'pr-themenwahl'), buehne = el('div', 'pr-thema-buehne');
    A.themen.forEach(function (th) {
      var k = el('button', 'pr-thema-karte'); k.type = 'button';
      k.appendChild(de('small', null, 'Thema ' + th.nr));
      k.appendChild(de('b', null, th.titel));
      var ul = el('ul', 'pr-blatt-punkte'); ul.lang = 'de'; th.punkte.forEach(function (p) { ul.appendChild(el('li', null, p)); }); k.appendChild(ul);
      k.onclick = function () { Array.prototype.forEach.call(wahl.children, function (x) { x.classList.toggle('an', x === k); }); zeige(th); };
      wahl.appendChild(k);
    });
    b.appendChild(wahl);
    c.appendChild(b);
    if (A.situation_ar) c.appendChild(ar('p', 'pr-uebersetzung', '🌐 ' + A.situation_ar));
    c.appendChild(ar('p', 'pr-klein', '👆 اختر موضوعًا بالضغط عليه، فيظهر التحضير والعرض النموذجي والأسئلة.'));
    c.appendChild(buehne);
    function zeige(th) {
      if (synth) try { synth.cancel(); } catch (e) {}
      buehne.innerHTML = '';
      if (th.punkte_ar) buehne.appendChild(ar('p', 'pr-uebersetzung', '🌐 ' + th.punkte_ar));
      buehne.appendChild(ar('h3', null, '🕒 التحضير: اكتب كلمات مفتاحية لكل نقطة'));
      var notiz = el('textarea', 'pr-text pr-notiz'); notiz.rows = 6; notiz.lang = 'de'; notiz.dir = 'ltr';
      notiz.placeholder = th.punkte.map(function (p) { return p + ': …'; }).join('\n');
      var key = P.id + '-' + T.id + '-' + (T.modell || 1) + '-' + th.nr;
      notiz.value = entwurf(key); notiz.addEventListener('input', function () { entwurf(key, notiz.value); });
      buehne.appendChild(notiz);
      buehne.appendChild(timer(T.minuten || 4));
      buehne.appendChild(ar('h3', null, '١) قدّم عرضك: نحو 4 دقائق'));
      buehne.appendChild(ar('p', 'pr-klein', 'تكلّم بصوت عالٍ أو سجّل نفسك، ثم قارن بالعرض النموذجي. لاحظ أن النموذج يذكر النقاط بترتيب ورقة الامتحان.'));
      buehne.appendChild(musterBox('Mustervortrag · Thema ' + th.nr, th.muster, 'العرض النموذجي'));
      if (th.fragen) buehne.appendChild(fragenBox(th.fragen, '٢) أسئلة الشريك والممتحِن بعد عرضك', 'بعد العرض يسألك شريكك سؤالًا، وقد يسألك الممتحِن أيضًا. أجب بجملتين أو ثلاث مع سبب أو مثال.', T.id));
      if (A.partner_frage) {
        buehne.appendChild(ar('h3', null, '٣) بعد عرض شريكك: اطرح سؤالًا'));
        buehne.appendChild(ar('p', 'pr-klein', A.partner_frage_ar || 'استمع إلى عرض شريكك، ثم اطرح عليه سؤالًا واحدًا عن تفصيل في عرضه.'));
        buehne.appendChild(musterBox('Musterfrage', A.partner_frage, 'السؤال النموذجي'));
      }
      buehne.appendChild(aufnahme('تكلّم نحو 4 دقائق دون أن تقرأ، ثم استمع: هل ذكرت النقاط كلها بالترتيب؟ هل لكل جزء جملة انتقال؟ هل قلت رأيك وقيّمت المزايا والعيوب؟'));
      buehne.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return c;
  }

  // ÖSD B2 Sprechen Aufgabe 2: drei Bilder, eines wählen, begründen, beschreiben, interpretieren; danach Fragen der Prüferin
  function uebungBildwahl(T) {
    var A = T.aufgabe, c = karte('Prüfungsaufgabe', '٥ · التمرين بصيغة الامتحان');
    var b = blatt(T, 'Dauer: ' + T.dauer);
    if (A.situation) b.appendChild(de('p', 'pr-blatt-sit', A.situation));
    if (A.punkte) { var ul = el('ul', 'pr-blatt-punkte'); ul.lang = 'de'; A.punkte.forEach(function (p) { ul.appendChild(el('li', null, p)); }); b.appendChild(ul); }
    var g = el('div', 'pr-bildwahl'), buehne = el('div');
    A.bilder.forEach(function (bi, i) {
      var k = el('button', 'pr-bild-karte'); k.type = 'button';
      var img = el('img'); img.src = bi.datei; img.alt = bi.alt || ''; img.loading = 'lazy'; k.appendChild(img);
      k.appendChild(de('b', null, 'Bild ' + (i + 1) + ': ' + bi.titel));
      k.onclick = function () { Array.prototype.forEach.call(g.children, function (x) { x.classList.toggle('an', x === k); }); zeige(bi, i); };
      g.appendChild(k);
    });
    b.appendChild(g);
    var cr = el('p', 'pr-bild-credits'); cr.lang = 'de';
    cr.textContent = 'Fotos: ' + A.bilder.map(function (bi, i) { return (i + 1) + ' ' + bi.autor + ' · ' + bi.lizenz; }).join(' | ') + ' (Wikimedia Commons)';
    b.appendChild(cr);
    c.appendChild(b);
    if (A.situation_ar) c.appendChild(ar('p', 'pr-uebersetzung', '🌐 ' + A.situation_ar));
    c.appendChild(ar('p', 'pr-klein', '👆 اختر صورة واحدة بالضغط عليها، فيظهر التحضير والنص النموذجي وأسئلة الممتحِن لهذه الصورة.'));
    c.appendChild(buehne);
    function zeige(bi, i) {
      if (synth) try { synth.cancel(); } catch (e) {}
      buehne.innerHTML = '';
      var fig = el('figure', 'pr-foto'); var img = el('img'); img.src = bi.datei; img.alt = bi.alt || ''; fig.appendChild(img);
      fig.appendChild(de('figcaption', null, 'Bild ' + (i + 1) + ': „' + bi.titel + '“ · Foto: ' + bi.autor + ' · ' + bi.lizenz));
      buehne.appendChild(fig);
      buehne.appendChild(ar('h3', null, '🕒 التحضير: اكتب كلمات مفتاحية للنقاط الثلاث'));
      var notiz = el('textarea', 'pr-text pr-notiz'); notiz.rows = 5; notiz.lang = 'de'; notiz.dir = 'ltr';
      notiz.placeholder = 'Warum dieses Bild? …\nWas sehe ich? (vorne / hinten / links / rechts) …\nThema · Aussage · Meinung · Vermutungen …';
      var key = P.id + '-' + T.id + '-' + (T.modell || 1) + '-' + i;
      notiz.value = entwurf(key); notiz.addEventListener('input', function () { entwurf(key, notiz.value); });
      buehne.appendChild(notiz);
      buehne.appendChild(ar('h3', null, '١) تكلّم أنت: نحو 3 دقائق'));
      buehne.appendChild(ar('p', 'pr-klein', 'سجّل نفسك أو تكلّم بصوت عالٍ: لماذا اخترت الصورة، ثم وصفها، ثم موضوعها ورأيك وتخميناتك. بعد ذلك قارن بالنص النموذجي.'));
      buehne.appendChild(musterBox('Mustertext · Bild ' + (i + 1), bi.muster, 'النص النموذجي'));
      if (bi.fragen) buehne.appendChild(fragenBox(bi.fragen, '٢) أسئلة الممتحِن بعد كلامك', 'يسألك الممتحِن سؤالًا أو سؤالين عن الموضوع. أجب بجمل كاملة مع سبب أو مثال.', T.id));
      buehne.appendChild(aufnahme('تكلّم نحو 3 دقائق دون أن تقرأ من ورقتك، ثم استمع: هل علّلت اختيارك؟ هل وصفت الصورة بترتيب (في المقدمة، في الخلفية)؟ هل قلت رأيك وخمّنت (vermutlich, es könnte sein, dass …)؟'));
      buehne.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return c;
  }

  function musterSprechen(T) {
    var c = karte('Mustergespräch', '٦ · الحوار النموذجي مع الشرح');
    c.appendChild(ar('p', null, T.aufgabe.muster_ar || 'لاحظ: كل شخص يقترح ويردّ ويسأل، وهناك رفض واحد على الأقل مع اقتراح بديل، وفي النهاية تلخيص. الكلمات بين القوسين تبيّن وظيفة كل جملة.'));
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
  function modellLeiste(T) {
    var l = el('div', 'pr-modelle');
    l.appendChild(ar('span', null, 'اختر النموذج:'));
    MODELLE.forEach(function (n) {
      var id = modellId(T.basis, n), a = el('a', 'pr-modell' + (n === T.modell ? ' an' : '')); a.href = '#' + id;
      a.appendChild(de('span', null, 'Modell ' + n));
      var s = stand(id); if (s) a.appendChild(el('em', null, s.best != null ? s.best + ' %' : '✓'));
      l.appendChild(a);
    });
    return l;
  }
  function uebungFuer(T) {
    if (T.modul === 'Schreiben') return T.aufgabe.wahl ? schreibenWahl(T) : uebungSchreiben(T);
    if (/^(Lesen|Leseverstehen|Sprachbausteine)$/.test(T.modul)) return uebungLesen(T);
    if (/^(Hören|Hörverstehen)$/.test(T.modul)) return uebungHoeren(T);
    if (T.typ === 'praesentation') return uebungPraesentation(T);
    if (T.typ === 'rueckmeldung') return uebungRueckmeldung(T);
    if (T.typ === 'fragen') return uebungFragen(T);
    if (T.typ === 'thema') return uebungThema(T);
    if (T.typ === 'bildwahl') return uebungBildwahl(T);
    if (T.typ === 'vortrag') return uebungVortrag(T);
    return uebungSprechen(T);
  }
  function zeigeTeil(hid) {
    var m = /^([a-z]+\d)(?:-m(\d+))?$/.exec(hid || ''), T = m && teilMitModell(m[1], Number(m[2] || 1));
    if (!T) { start(); return; }
    if (HA.stopAudio) HA.stopAudio();
    app.innerHTML = '';
    app.appendChild(kopf(T));
    if (MODELLE.length > 1) app.appendChild(modellLeiste(T));
    app.appendChild(abschnittWas(T));
    app.appendChild(abschnittSchritte(T));
    app.appendChild(abschnittFallen(T));
    app.appendChild(abschnittRedemittel(T));
    if (MODELLE.length > 1) app.appendChild(modellLeiste(T));
    var u = uebungFuer(T); app.appendChild(u);
    if (T.modul === 'Schreiben') { if (!T.aufgabe.wahl) app.appendChild(musterSchreiben(T)); }
    else if (u._muster) app.appendChild(u._muster);
    else if (T.modul === 'Sprechen' && !T.typ) app.appendChild(musterSprechen(T));
    var nav = el('div', 'pr-leiste pr-unten');
    var a = el('a', 'btn ghost', '‹ Alle Teile · كل الأجزاء'); a.href = '#'; nav.appendChild(a);
    app.appendChild(nav);
  }

  // =====================================================================
  // Ganze Prüfung mit Zeit (#voll-lesen-2 …)
  // =====================================================================
  var REGELN = P.regeln || {
    lesen: ['لديك 65 دقيقة للأجزاء الخمسة (30 سؤالًا).', 'لا يوجد شرح أثناء الامتحان. يمكنك أن تبدأ بأي جزء.', 'عندما ينتهي الوقت تُصحَّح إجاباتك تلقائيًّا. ويمكنك أن تسلّم قبل ذلك.', 'تنجح إذا حصلت على 60 من 100 (نحو 18 إجابة صحيحة من 30).'],
    hoeren: ['أربعة أجزاء و30 سؤالًا، نحو 40 دقيقة.', 'الجزآن 1 و4: تسمع كل نص مرتين. الجزآن 2 و3: مرة واحدة فقط.', 'اقرأ الأسئلة قبل أن تضغط على زر التشغيل، كما في الامتحان.', 'استخدم سماعات الأذن، ولا تغلق الصفحة قبل التسليم.'],
    schreiben: ['ثلاث مهام في 60 دقيقة: نحو 20 + 25 + 15 دقيقة.', 'اكتب في المربعات مباشرة، ونصك يُحفظ على جهازك.', 'عند التسليم يصحّح الذكاء الاصطناعي المهام الثلاث (للمسجَّلين، 3 من حدّك اليومي)، وتحصل على درجتك من 100.', 'بعد التصحيح تظهر النصوص النموذجية.'],
    sprechen: ['15 دقيقة تحضير للأجزاء الثلاثة: اقرأ المهام واكتب كلمات مفتاحية.', 'ثم نحو 15 دقيقة كلام: الجزء 1 حوار مع الكمبيوتر، الجزء 2 عرضك (سجّله)، الجزء 3 تعليق وسؤال وإجابات.', 'في النهاية تقيّم نفسك بمعايير الامتحان، فتحصل على درجة تقريبية من 100.']
  };
  function mmss(s) { s = Math.max(s, 0); return Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + (s % 60); }
  function vollPruefung(k, n) {
    var V = VOLL[k];
    if (!V || MODELLE.indexOf(n) < 0) { start(); return; }
    if (HA.stopAudio) HA.stopAudio();
    app.innerHTML = '';
    var c = karte('Modellsatz ' + n + ' · ' + V.m, '🎓 امتحان كامل: ' + V.ar, 'pr-voll-intro');
    var ul = el('ul', 'pr-liste'); ul.dir = 'rtl';
    REGELN[k].forEach(function (t) { ul.appendChild(ar('li', null, t)); });
    c.appendChild(ul);
    var s = stand('voll-' + k + '-' + n);
    if (s && s.best != null) c.appendChild(ar('p', 'pr-klein', 'أفضل نتيجة سابقة لك هنا: ' + s.best + ' من 100.'));
    var l = el('div', 'pr-leiste');
    l.appendChild(knopf('▶ Prüfung starten · ابدأ الامتحان', 'gold', function () { vollLos(k, n); }));
    var zu = el('a', 'btn ghost', '‹ Zurück · رجوع'); zu.href = '#'; l.appendChild(zu);
    c.appendChild(l);
    app.appendChild(c);
  }
  function vollLos(k, n) {
    var V = VOLL[k], S = { gruppen: [], texte: [], teile: [] };
    app.innerHTML = '';
    var mitVorb = k === 'sprechen' && V.vorb > 0, startMin = mitVorb ? V.vorb : V.min;
    var bar = el('div', 'pr-vollbar'), phase = ar('small', null, mitVorb ? 'التحضير' : 'الوقت المتبقي'), anz = el('span', 'pr-timer-zeit', mmss(startMin * 60));
    var abg = knopf(mitVorb ? '▶ Prüfung beginnen · ابدأ الكلام' : k === 'sprechen' ? '✅ Fertig · قيّم نفسك' : '📤 Abgeben · سلّم', 'gold', function () { fertig(false); });
    bar.appendChild(de('b', null, 'Modellsatz ' + n + ' · ' + V.m));
    bar.appendChild(h('span', 'pr-vollbar-zeit', [phase, anz]));
    bar.appendChild(abg);
    app.appendChild(bar);
    var ergebnis = el('div'); app.appendChild(ergebnis);
    MODUS = S;
    try {
      V.ids.forEach(function (id) {
        var T = teilMitModell(id, n);
        S.teile.push(T);
        MODUS.titel = { de: V.m + ' · ' + teilName(T), ar: T.name_ar };
        app.appendChild(uebungFuer(T));
      });
    } finally { MODUS = null; }
    var unten = el('div', 'pr-leiste pr-unten'), za = el('a', 'btn ghost', '‹ Alle Teile · كل الأجزاء'); za.href = '#'; unten.appendChild(za);
    app.appendChild(unten);

    var rest = startMin * 60, sprechPhase = mitVorb ? 0 : 1, fertigSchon = false;
    var uhr = setInterval(function () {
      rest--; anz.textContent = mmss(rest);
      bar.classList.toggle('knapp', rest <= 300);
      if (rest <= 0) {
        if (k === 'sprechen') { if (sprechPhase === 0) fertig(true); else { clearInterval(uhr); anz.textContent = 'Zeit ist um · انتهى الوقت'; } }
        else fertig(true);
      }
    }, 1000);
    laufendStop = function () { clearInterval(uhr); };

    function fertig(auto) {
      if (fertigSchon) return;
      if (k === 'sprechen') {
        if (sprechPhase === 0) {   // Vorbereitung → Prüfung
          sprechPhase = 1; rest = V.min * 60; anz.textContent = mmss(rest); phase.textContent = 'الامتحان'; bar.classList.remove('knapp');
          abg.textContent = '✅ Fertig · قيّم نفسك';
          return;
        }
        fertigSchon = true; clearInterval(uhr); abg.disabled = true; anz.textContent = '✓';
        if (HA.stopAudio) HA.stopAudio();
        ergebnis.appendChild(selbstBewertung(S, n)); ergebnis.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      if (!auto) {
        var offen = 0; S.gruppen.forEach(function (g) { offen += g.alle.filter(function (z) { return z._w.wert() == null; }).length; });
        var leer = S.texte.filter(function (x) { return !x.ta.value.trim(); }).length;
        var frage = k === 'schreiben' ? (leer ? leer + ' Aufgabe(n) ohne Text. Trotzdem abgeben?\nهناك ' + leer + ' مهمة بلا نص. هل تريد التسليم الآن؟' : 'Jetzt abgeben?\nهل تريد التسليم الآن؟')
          : (offen ? 'Noch ' + offen + ' Aufgabe(n) offen. Trotzdem abgeben?\nلم تُجب عن ' + offen + ' من الأسئلة. هل تريد التسليم الآن؟' : 'Jetzt abgeben?\nهل تريد التسليم الآن؟');
        if (!confirm(frage)) return;
      }
      fertigSchon = true; clearInterval(uhr); abg.disabled = true;
      if (HA.stopAudio) HA.stopAudio();
      if (auto) ergebnis.appendChild(ar('p', 'pr-warn', '⏰ انتهى الوقت، فسُلِّمت إجاباتك تلقائيًّا.'));
      if (k === 'schreiben') vollSchreiben(S, n, ergebnis);
      else vollObjektiv(S, k, n, ergebnis);
    }
  }
  function ergebnisKarte(punkte, zeilen, titelAr, k, n) {
    var pr = praedikat(punkte, k), gut = P.bestanden ? P.bestanden(punkte, k) : punkte >= 60;
    var c = karte('Ergebnis', titelAr || 'نتيجتك', 'pr-erg-karte ' + (gut ? 'gut' : 'schwach'));
    c.appendChild(h('div', 'pr-erg-gross', [de('b', null, punkte + ' / 100'), h('span', null, [de('strong', null, pr[0]), ar('small', null, pr[1])])]));
    if (zeilen && zeilen.length) {
      var tb = el('table', 'pr-tab');
      zeilen.forEach(function (z) { tb.appendChild(h('tr', null, [de('td', 'pr-fett', z[0]), ar('td', null, z[1]), de('td', 'pr-zahl', z[2])])); });
      var w = el('div', 'pr-tabwrap'); w.appendChild(tb); c.appendChild(w);
    }
    var txt = P.ergebnisText ? P.ergebnisText(punkte, k) : null;
    c.appendChild(ar('p', null, txt || (gut ? 'ممتاز! هذه النتيجة تكفي للنجاح في هذه الوحدة. راجع الأسئلة الخاطئة في الأسفل، ثم جرّب نموذجًا آخر.' : 'تحتاج إلى 60 نقطة للنجاح. اقرأ الشرح تحت الأسئلة الخاطئة، وتدرّب على الأجزاء الأضعف جزءًا جزءًا، ثم أعد المحاولة.')));
    // DTZ: Hören und Lesen zählen zusammen (… / 45)
    var zus = P.vollZusatz && n ? P.vollZusatz(k, n, punkte, stand) : null;
    if (zus) c.appendChild(ar('p', 'pr-hinweis', zus));
    return c;
  }
  function vollObjektiv(S, k, n, ziel) {
    // T.punkteJe: Punkte pro Aufgabe wie im echten Prüfungsbogen (telc), sonst zählt jede Aufgabe gleich
    var r = 0, ges = 0, pr = 0, pmax = 0, mitP = false, zeilen = [];
    S.gruppen.forEach(function (g) {
      var x = auswerten(g.alle), je = g.T.punkteJe || 1, n = maxVon(g.alle); if (g.nachher) g.nachher();
      var tp = teilPunkte(g.T, x, n);
      if (tp != null) {   // ÖSD: Umrechnungstabelle
        mitP = true; r += x; ges += n; pr += tp; pmax += g.T.punkteMax || g.T.umrechnung[0][1];
        zeilen.push([teilName(g.T), g.T.name_ar, x + ' / ' + n + ' · ' + String(tp).replace('.', ',') + ' / ' + (g.T.punkteMax || g.T.umrechnung[0][1]) + ' P.']);
        return;
      }
      if (g.T.punkteJe) mitP = true;
      r += x; ges += n; pr += x * je; pmax += n * je;
      zeilen.push([teilName(g.T), g.T.name_ar, x + ' / ' + n + (g.T.punkteJe ? ' · ' + String(x * je).replace('.', ',') + ' P.' : '')]);
    });
    var punkte = pmax ? Math.round(pr / pmax * 100) : 0;
    zeilen.push(['Summe', 'المجموع', r + ' / ' + ges + (mitP ? ' · ' + String(pr).replace('.', ',') + ' / ' + pmax + ' P.' : '')]);
    merken('voll-' + k + '-' + n, punkte);
    ziel.appendChild(ergebnisKarte(punkte, zeilen, null, k, n));
    ziel.scrollIntoView({ behavior: 'smooth' });
  }
  function vollSchreiben(S, n, ziel) {
    S.texte.forEach(function (x) { x.ta.readOnly = true; });
    (S.wahlen || []).forEach(function (f) { f(); });
    function musterZeigen() { S.texte.forEach(function (x) { var m = musterSchreiben(x.T); m.hidden = false; m.removeAttribute('id'); x.karte.appendChild(m); }); }
    if (!S.texte.length) {   // DTZ: keine Aufgabe gewählt
      ziel.appendChild(ar('p', 'pr-warn', 'لم تختر مهمة ولم تكتب نصًّا، لذلك درجة الكتابة صفر.'));
      merken('voll-schreiben-' + n, 0); ziel.appendChild(ergebnisKarte(0, null, null, 'schreiben', n)); return;
    }
    if (!angemeldet()) {
      ziel.appendChild(anmeldeHinweis());
      ziel.appendChild(ar('p', 'pr-klein', 'قارن نصوصك الآن بالنصوص النموذجية تحت كل مهمة.'));
      musterZeigen(); return;
    }
    var info = ar('p', 'korr-wait', '⏳ يصحّح المصحّح نصوصك الثلاثة الآن … (حتى دقيقة ونصف)'); ziel.appendChild(info);
    ziel.scrollIntoView({ behavior: 'smooth' });
    var summe = 0, maxGes = 0, vollstaendig = true, zeilen = [], i = 0;
    S.texte.forEach(function (x) { x.T.bewertung.forEach(function (b) { maxGes += b[3]; }); });
    function aufHundert(s) { return maxGes ? Math.round(s / maxGes * 100) : 0; }
    function naechste() {
      if (i >= S.texte.length) {
        info.parentNode && info.parentNode.removeChild(info);
        summe = Math.round(summe * 10) / 10;
        if (maxGes !== 100) zeilen.push(['Summe', 'المجموع', String(summe).replace('.', ',') + ' / ' + maxGes + ' P.']);
        if (vollstaendig) { merken('voll-schreiben-' + n, aufHundert(summe)); ziel.appendChild(ergebnisKarte(aufHundert(summe), zeilen, null, 'schreiben', n)); }
        else {
          ziel.appendChild(ar('p', 'pr-warn', 'لم يُصحَّح كل النصوص، لذلك لم تُحسب درجة كاملة. النتائج الموجودة تحت كل مهمة.'));
          var tb = ergebnisKarte(aufHundert(summe), zeilen, 'نتيجة جزئية', 'schreiben'); ziel.appendChild(tb);
        }
        musterZeigen(); return;
      }
      var x = S.texte[i++], text = x.ta.value, mindest = Math.min(30, Math.round((x.T.aufgabe.woerter || 80) / 2)), max = 0;
      x.T.bewertung.forEach(function (b) { max += b[3]; });
      var name = teilName(x.T);
      if (HA.words(text) < mindest) {
        x.aus.appendChild(ar('p', 'pr-warn', 'النص أقصر من نصف عدد الكلمات المطلوب، لذلك درجة هذه المهمة صفر.'));
        zeilen.push([name, x.T.name_ar, '0 / ' + max]); naechste(); return;
      }
      kiAnfrage(x.T, text).then(function (j) {
        if (!j || !j.ok) { vollstaendig = false; x.aus.appendChild(ar('p', 'pr-warn', kiFehler(j))); zeilen.push([name, x.T.name_ar, '– / ' + max]); naechste(); return; }
        var bx = bewertungBox(j.k, x.T); x.aus.appendChild(bx);
        summe += bx._punkte; zeilen.push([name, x.T.name_ar, String(bx._punkte).replace('.', ',') + ' / ' + max]);
        naechste();
      }).catch(function () { vollstaendig = false; x.aus.appendChild(ar('p', 'pr-warn', 'تعذّر تسجيل الدخول. افتح صفحة الحساب ثم أعد المحاولة.')); zeilen.push([name, x.T.name_ar, '– / ' + max]); naechste(); });
    }
    naechste();
  }
  // Sprechen: Selbstbewertung nach den Kriterien (Teil 1: 28, Teil 2: 40, Teil 3: 16, Aussprache: 16)
  function selbstBewertung(S, n) {
    var c = karte('Selbstbewertung', 'قيّم نفسك بمعايير الامتحان', 'pr-selbst');
    c.appendChild(ar('p', null, 'استمع إلى تسجيلاتك، ثم اختر لكل معيار الدرجة التي تناسبك بصدق: A = ممتاز تقريبًا، B = جيد مع أخطاء قليلة، C = مقبول، D = ضعيف، E = لم تفعل ذلك.'));
    var FAK = { A: 1, B: 0.75, C: 0.5, D: 0.25, E: 0 }, reihen = [];
    var gruppen = S.teile.map(function (T) { return { titel: teilName(T) + ' · ' + T.name, krit: T.bewertung }; });
    if (P.sprachKriterien) gruppen.push({ titel: P.sprachKriterien_titel || 'Sprache (alle Teile)', krit: P.sprachKriterien });
    else if (P.aussprache !== 0) gruppen.push({ titel: 'Aussprache', krit: [['Aussprache', 'النطق', 'هل كلامك واضح ومفهوم؟ هل التنغيم والنبر طبيعيان؟ (يُقيَّم مرة واحدة للأجزاء الثلاثة)', P.aussprache || 16]] });
    var summe = de('b', null, '0 / 100'), knopfSp = knopf('💾 Ergebnis speichern · احفظ النتيجة', 'gold', speichern); knopfSp.disabled = true;
    gruppen.forEach(function (g) {
      c.appendChild(de('h3', 'pr-rm-t', g.titel));
      g.krit.forEach(function (kr) {
        var w = chipWahl(['A', 'B', 'C', 'D', 'E'], 'pr-wahl pr-buchst', rechnen);
        reihen.push({ w: w, max: kr[3] });
        c.appendChild(h('div', 'pr-selbst-zeile', [h('div', null, [de('b', null, kr[0] + ' '), ar('span', null, kr[1] + ' · ' + kr[2])]), de('em', null, 'max. ' + kr[3]), w]));
      });
    });
    var erg = el('div');
    c.appendChild(h('div', 'pr-korr-summe', [summe, ar('span', null, 'درجتك التقريبية في المحادثة')]));
    c.appendChild(knopfSp); c.appendChild(erg);
    var punkte = 0;
    function rechnen() {
      punkte = 0; var alle = true;
      var gesamt = 0;
      reihen.forEach(function (r) { var v = r.w.wert(); gesamt += r.max; if (v == null) alle = false; else punkte += r.max * FAK[v]; });
      punkte = gesamt ? Math.round(punkte / gesamt * 100) : 0; summe.textContent = punkte + ' / 100'; knopfSp.disabled = !alle;
    }
    function speichern() {
      merken('voll-sprechen-' + n, punkte); knopfSp.disabled = true;
      erg.innerHTML = ''; erg.appendChild(ergebnisKarte(punkte, null, 'نتيجتك التقريبية', 'sprechen', n));
    }
    return c;
  }

  function route() {
    if (laufendStop) { laufendStop(); laufendStop = null; }
    var id = location.hash.replace(/^#/, ''), v = /^voll-([a-z]+)-(\d+)$/.exec(id);
    if (v) vollPruefung(v[1], Number(v[2]));
    else if (id) zeigeTeil(id); else start();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  route();
})();
