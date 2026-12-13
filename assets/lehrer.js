/* Hannover Sprachakademie – Lehrerbereich (nur mit Lehrercode).
   Inhalte kommen vom Server (Aktion „lehrer“, verschlüsselt in data/k/l-*.txt) – nie im öffentlichen Code.
   Typen: hoeren · lesen · sprechen · quiz · luecken · bilder · sortieren · puzzle · zahlen · buchstabieren · memory
          · gespraech (Frage → Satzanfang → Musterantwort → Nachfragen) · rollenspiel · umfrage · uhr.
   Werkzeuge: Namensrad, Timer, Punkte. */
(function () {
  'use strict';
  var CFG = window.HA_CONFIG || {};
  var root = document.getElementById('lb');
  if (!root) return;
  var S = { code: '', name: '', liste: [], stunde: null, nr: 0, teams: [0, 0], ansicht: '' };
  var TYP = {
    hoeren: ['🎧', 'Hören'], lesen: ['📖', 'Lesen'], sprechen: ['🗣️', 'Sprechen'], quiz: ['❓', 'Fragen'],
    luecken: ['✏️', 'Lückentext'], bilder: ['🖼️', 'Bilder'], sortieren: ['🗂️', 'Sortieren'], puzzle: ['🧩', 'Satzpuzzle'],
    zahlen: ['🔢', 'Zahlen'], memory: ['🃏', 'Memory'], buchstabieren: ['🔤', 'Buchstabieren'],
    gespraech: ['💬', 'Gelenktes Gespräch'], rollenspiel: ['🎭', 'Rollenspiel'], umfrage: ['👥', 'Umfrage in der Klasse'], uhr: ['🕒', 'Uhrzeit']
  };
  var FEHLER = {
    CODE: 'Der Code ist nicht korrekt. Bitte prüfen Sie ihn oder fragen Sie die Akademieleitung.',
    GESPERRT: 'Dieser Code ist gesperrt. Bitte wenden Sie sich an die Akademieleitung.',
    LIMIT: 'Zu viele Versuche. Bitte warten Sie einige Minuten und versuchen Sie es dann erneut.',
    NIVEAU: 'Dieses Niveau ist für Ihren Code nicht freigeschaltet.',
    NETZ: 'Keine Verbindung zum Server. Bitte prüfen Sie Ihre Internetverbindung.',
    OFFLINE: 'Der Server ist nicht eingerichtet.',
    ALT: 'Der Server ist für den Bereich für Lehrkräfte noch nicht aktualisiert.'
  };

  // ---------------------------------------------------------------- Hilfen
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function de(tag, cls, text) { var e = el(tag, cls, text); e.lang = 'de'; e.dir = 'ltr'; return e; } function ar(tag, cls, text) { var e = el(tag, cls, text); e.lang = 'ar'; e.dir = 'rtl'; return e; }
  function btn(text, cls, fn) { var b = el('button', 'lb-btn ' + (cls || ''), text); b.type = 'button'; b.addEventListener('click', fn); return b; }
  function leeren() {
    root.innerHTML = ''; root.classList.remove('lv'); window.scrollTo(0, 0);
    // Großer Kopf nur bei Anmeldung und Übersicht; in Lektionen und Aktivitäten eine schmale Leiste (mehr Platz am Beamer)
    setTimeout(function () { document.body.classList.toggle('lk-kompakt', S.ansicht !== 'login' && S.ansicht !== 'liste'); }, 0);
  }
  function mischen(a, seed) {
    a = a.slice(); var s = seed || 7;
    for (var i = a.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; var j = Math.floor(s / 233280 * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function api(daten) {
    daten.action = 'lehrer';
    if (window.HA_LEHRER_TEST) return Promise.resolve(window.HA_LEHRER_TEST(daten));
    if (!CFG.apiUrl) return Promise.resolve({ ok: false, fehler: 'OFFLINE' });
    return fetch(CFG.apiUrl, { method: 'POST', body: JSON.stringify(daten) })
      .then(function (r) { return r.json(); })
      .catch(function () { return { ok: false, fehler: 'NETZ' }; });
  }
  function meldung(j) { return FEHLER[j && j.fehler] || 'Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.'; }
  function laden(text) { leeren(); root.appendChild(el('p', 'lb-laden', text || 'Wird geladen …')); }

  // ---------------------------------------------------------------- Anmeldung
  function anmelden() {
    leeren(); S.ansicht = 'login';
    var k = el('section', 'lb-karte lb-login');
    k.appendChild(el('h2', '', 'Anmeldung für Lehrkräfte'));
    k.appendChild(el('p', '', 'Geben Sie Ihren persönlichen Code ein. Sie erhalten ihn von der Akademieleitung.'));
    var inp = el('input', 'lb-code'); inp.type = 'text'; inp.placeholder = 'XXXX-XXXX'; inp.autocomplete = 'off'; inp.dir = 'ltr'; inp.maxLength = 12;
    var fehl = el('p', 'lb-fehler');
    var los = btn('Anmelden','lb-haupt', function () {
      var c = inp.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (c.length !== 8) { fehl.textContent = 'Der Code besteht aus 8 Buchstaben und Ziffern.'; return; }
      los.disabled = true; fehl.textContent = '';
      api({ code: c }).then(function (j) {
        los.disabled = false;
        if (!j || !j.ok) { fehl.textContent = meldung(j); return; }
        S.code = c; S.name = j.name; S.liste = j.liste || [];
        try { sessionStorage.setItem('ha_lehrer', c); } catch (x) {}
        uebersicht();
      });
    });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') los.click(); });
    k.appendChild(inp); k.appendChild(los); k.appendChild(fehl);
    root.appendChild(k);
    inp.focus();
  }
  function abmelden() { try { sessionStorage.removeItem('ha_lehrer'); } catch (x) {} S.code = ''; anmelden(); }

  // ---------------------------------------------------------------- Übersicht
  function uebersicht() {
    leeren(); S.ansicht = 'liste';
    var kopf = el('div', 'lb-kopf');
    kopf.appendChild(el('h2', '', 'Willkommen, ' + S.name));
    kopf.appendChild(btn('Abmelden','lb-leise', abmelden));
    root.appendChild(kopf);
    var w = el('section', 'lb-werkzeuge');
    w.appendChild(el('h3', '', 'Werkzeuge für den Unterricht'));
    var r = el('div', 'lb-reihe');
    r.appendChild(btn('🎡 Namensrad', 'lb-werkzeug', namensrad));
    r.appendChild(btn('⏱️ Timer', 'lb-werkzeug', timer));
    w.appendChild(r); root.appendChild(w);
    var gruppen = {};
    S.liste.forEach(function (x) { (gruppen[x.kurs] = gruppen[x.kurs] || []).push(x); });
    Object.keys(gruppen).sort().forEach(function (kurs) {
      var sec = el('section', 'lb-kurs');
      sec.appendChild(de('h3', '', kurs));
      var g = el('div', 'lb-raster');
      gruppen[kurs].sort(function (a, b) { return a.nr - b.nr; }).forEach(function (x) {
        var c = el('button', 'lb-stunde'); c.type = 'button';
        if (x.nr != null && !/^Lektion/i.test(x.titel)) c.appendChild(el('span', 'lb-nr', 'Lektion ' + x.nr));
        c.appendChild(de('strong', '', x.titel));
        c.appendChild(de('span', 'lb-buch', x.buch));
        c.appendChild(el('span', 'lb-zahl', x.spiele + ' Aktivitäten'));
        c.addEventListener('click', function () { stundeLaden(x.id); });
        g.appendChild(c);
      });
      sec.appendChild(g); root.appendChild(sec);
    });
    if (!S.liste.length) root.appendChild(el('p', 'lb-hinweis', 'Für Ihren Code sind noch keine Lektionen freigeschaltet.'));
  }
  function stundeLaden(id) {
    laden();
    api({ code: S.code, stunde: id }).then(function (j) {
      if (!j || !j.ok) { uebersicht(); root.insertBefore(el('p', 'lb-fehler', meldung(j)), root.firstChild); return; }
      S.stunde = j.stunde; stunde();
    });
  }

  // ---------------------------------------------------------------- Stunde
  function stunde() {
    leeren(); S.ansicht = 'stunde'; stopTon();
    var st = S.stunde;
    var kopf = el('div', 'lb-kopf');
    kopf.appendChild(btn('← Alle Lektionen', 'lb-leise', uebersicht));
    root.appendChild(kopf);
    root.appendChild(de('h2', 'lb-titel', st.titel));
    root.appendChild(de('p', 'lb-buch', st.buch));
    var g = el('div', 'lb-raster lb-liste');
    st.spiele.forEach(function (sp, i) {
      var c = el('button', 'lb-spielkarte t-' + sp.typ); c.type = 'button';
      var t = TYP[sp.typ] || ['•', ''];
      c.appendChild(el('span', 'lb-icon', t[0]));
      c.appendChild(el('span', 'lb-typ', t[1]));
      c.appendChild(de('strong', '', sp.titel));
      if (sp.ziel) c.appendChild(de('span', 'lb-ziel', sp.ziel));
      c.addEventListener('click', function () { spiel(i); });
      g.appendChild(c);
    });
    root.appendChild(g);
    if (window.HA_LIVE && window.HA_LIVE.bereit && liveFragen(st).length >= 5) {
      var lv = el('section', 'lb-live-start');
      lv.appendChild(el('h3', '', '🎮 Live-Quiz'));
      lv.appendChild(el('p', '', 'Die Lernenden scannen den QR-Code und beantworten die Fragen dieser Lektion auf dem Handy, alle im eigenen Tempo. Sie verfolgen den Fortschritt auf dem Bildschirm, am Ende erscheinen die Ergebnisse.'));
      lv.appendChild(btn('Quiz starten', 'lb-haupt', liveEinstellungen));
      root.appendChild(lv);
    }
  }

  // ---------------------------------------------------------------- Live-Quiz (wie Kahoot)
  // Fragen entstehen aus den Aktivitäten der Stunde. Die Lösung bleibt im Browser des Lehrers, bis er sie zeigt.
  function liveFragen(st) {
    // Eigener, von Hand geprüfter Fragensatz der Stunde: [Thema, Frage, richtig, falsch, falsch, falsch]
    if (st.live && st.live.length) {
      return mischen(st.live.map(function (q) {
        var opt = mischen(q.slice(2), Math.floor(Math.random() * 9999) + 1);
        return { art: q[0], text: q[1], antworten: opt, loesung: opt.indexOf(q[2]), gross: !/[A-Za-zÄÖÜäöüß؀-ۿ]/.test(q[1]) };
      }), Math.floor(Math.random() * 9999) + 1);
    }
    var quellen = [];
    function eindeutig(liste, richtig) {
      var gesehen = {}, aus = []; gesehen[richtig.toLowerCase()] = 1;
      liste.forEach(function (x) { var k = String(x).toLowerCase(); if (x && !gesehen[k]) { gesehen[k] = 1; aus.push(x); } });
      return aus;
    }
    function frage(art, text, richtig, pool, gross) {
      var falsch = mischen(eindeutig(pool, richtig), Math.floor(Math.random() * 9999) + 1).slice(0, 3);
      if (falsch.length < 1) return null;
      var opt = mischen(falsch.concat([richtig]), Math.floor(Math.random() * 9999) + 1);
      return { art: art, text: text, antworten: opt, loesung: opt.indexOf(richtig), gross: !!gross };
    }
    (st.spiele || []).forEach(function (sp) {
      var q = [];
      if (sp.typ === 'bilder') {
        var w = sp.items.map(function (it) { return it[2]; });
        sp.items.forEach(function (it) { q.push(frage('Was ist das?', it[0] + (it[1] ? '  ' + it[1] : ''), it[2], w, true)); });
      // memory bewusst nicht: Paare wie „der Opa – die Oma / die Großmutter“ hätten zwei richtige Antworten
      } else if (sp.typ === 'luecken') {
        // Großschreibung nur wegen Satzanfang zurücknehmen, dann passend zur Lücke angleichen
        var la = sp.items.map(function (it) { return /^\s*___/.test(it[0]) ? it[1].charAt(0).toLowerCase() + it[1].slice(1) : it[1]; });
        sp.items.forEach(function (it) {
          if (it[0].indexOf('___') < 0) return;
          var anfang = /^\s*___/.test(it[0]);
          var pool = la.map(function (x) { return anfang ? x.charAt(0).toUpperCase() + x.slice(1) : x; });
          q.push(frage('Ergänzen Sie.', it[0].replace('___', '……'), it[1], pool));
        });
      } else if (sp.typ === 'sortieren' && sp.kategorien.length >= 2 && sp.kategorien.length <= 4) {
        sp.karten.forEach(function (k) { q.push(frage('Welche Gruppe?', k[0], sp.kategorien[k[1]], sp.kategorien)); });
      } else if (sp.typ === 'quiz') {
        var qa = sp.items.map(function (it) { return it[1].split(' / ')[0]; });
        sp.items.forEach(function (it) { q.push(frage('Was sagen Sie?', it[0], it[1].split(' / ')[0], qa)); });
      } else if (sp.typ === 'zahlen' && sp.items) {
        var za = sp.items.map(function (it) { return it[1]; });
        sp.items.forEach(function (it) { if (String(it[1]).length <= 60) q.push(frage('Wie sagt man das?', String(it[0]), it[1], za, true)); });
      } else if (sp.typ === 'uhr' && sp.items) {
        var ut = sp.items.map(function (z) { var m = /^(\d+):(\d+)$/.exec(z); return uhrOffiziell(+m[1], +m[2]); });
        sp.items.forEach(function (z, i) { q.push(frage('Wie spät ist es? (offiziell)', uhrDigital(+z.split(':')[0], +z.split(':')[1]), ut[i], ut, true)); });
      }
      q = q.filter(Boolean);
      if (q.length) quellen.push(mischen(q, Math.floor(Math.random() * 9999) + 1));
    });
    var aus = [], weiter = true;
    while (weiter) { weiter = false; quellen.forEach(function (l) { if (l.length) { aus.push(l.shift()); weiter = true; } }); }
    return aus;
  }

  if (window.HA_LEHRER_TEST) window.HA_LB_FRAGEN = liveFragen;
  // Live-Quiz im eigenen Tempo (wie Quizizz): Jeder Lernende spielt auf dem Handy alle Fragen nacheinander,
  // die Lehrkraft sieht nur die Übersicht und am Ende die Ergebnisse. Kein „Weiter“-Klicken nötig.
  var L = null;   // laufendes Live-Spiel
  function liveTon(art) {
    try {
      var C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      if (!liveTon.c) liveTon.c = new C();
      var c = liveTon.c, folge = { neu: [[880, 0, 0.08], [1175, 0.09, 0.12]], fertig: [[660, 0, 0.12], [880, 0.13, 0.2]], sieg: [[523, 0, 0.15], [659, 0.16, 0.15], [784, 0.32, 0.15], [1047, 0.48, 0.4]] }[art] || [];
      folge.forEach(function (n) { var o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.value = n[0]; o.connect(g); g.connect(c.destination); g.gain.value = 0.2; o.start(c.currentTime + n[1]); o.stop(c.currentTime + n[1] + n[2]); });
    } catch (x) {}
  }
  // Punkte wie in spiel.js: richtig = 500 … 1000 je nach Schnelligkeit, dazu Serienbonus (max. +500)
  function livePunkte(richtig, ms, dauer, serie) {
    if (!richtig) return 0;
    var max = (dauer || 30) * 1000, ms2 = Math.min(max, Math.max(0, Number(ms) || 0));
    return 500 + Math.round(500 * (1 - ms2 / max)) + Math.min(Math.max(serie - 1, 0), 5) * 100;
  }
  function liveCode(pin, nr) { return (Number(pin) * 7 + nr * 13) % 97; }
  // Avatar: Initiale + feste Farbe je Name (gleiche Formel in spiel.js)
  var AV_FARBEN = ['#CF4F45', '#2D66C4', '#C98A16', '#1E8C69', '#7A5BC7', '#B8527A', '#1F8FA8', '#D06A2E'];
  function avFarbe(name) { var h = 0; for (var i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 9973; return AV_FARBEN[h % AV_FARBEN.length]; }
  function avatar(name, cls) {
    var a = el('span', 'lv-av' + (cls ? ' ' + cls : ''), (name.trim().charAt(0) || '?').toUpperCase());
    a.style.setProperty('--av', avFarbe(name)); return a;
  }
  function liveKopf(titel) {
    leeren(); stopTon(); S.ansicht = 'live'; aktion = null;
    root.classList.add('lv');
    var l = el('div', 'lv-leiste');
    l.appendChild(btn('✕ Abbrechen', 'lv-leise', function () { if (!L || confirm('Quiz abbrechen und alle Daten löschen?')) liveEnde(true); }));
    var mitte = el('div', 'lv-marke');
    mitte.appendChild(el('span', 'lv-punkt'));
    mitte.appendChild(de('strong', '', titel || ''));
    l.appendChild(mitte);
    l.appendChild(btn('⛶ Vollbild', 'lv-leise', vollbild));
    root.appendChild(l);
  }
  function liveEinstellungen() {
    var fragen = liveFragen(S.stunde);
    leeren(); S.ansicht = 'live'; aktion = null;
    root.classList.add('lv');
    var l = el('div', 'lv-leiste');
    l.appendChild(btn('← Aktivitäten', 'lv-leise', function () { root.classList.remove('lv'); stunde(); }));
    root.appendChild(l);
    var box = el('section', 'lv-einst');
    box.appendChild(el('h2', '', 'Live-Quiz'));
    box.appendChild(de('p', 'lv-einst-titel', S.stunde.titel));
    box.appendChild(el('p', 'lv-einst-erkl', 'Alle scannen den QR-Code und antworten auf dem eigenen Handy im eigenen Tempo; die Reihenfolge der Fragen ist bei allen verschieden. Sie verfolgen das Rennen auf dem Bildschirm und zeigen danach die Ergebnisse.'));
    var wahl = { anzahl: Math.min(10, fragen.length), dauer: 30 };
    function gruppe(titel, werte, schluessel, text) {
      var g = el('div', 'lv-gruppe');
      g.appendChild(el('span', 'lv-gruppe-t', titel));
      var r = el('div', 'lv-seg'), knoepfe = [];
      werte.forEach(function (v) {
        var b = btn(text(v), v === wahl[schluessel] ? 'an' : '', function () { wahl[schluessel] = v; knoepfe.forEach(function (x) { x.classList.remove('an'); }); b.classList.add('an'); });
        knoepfe.push(b); r.appendChild(b);
      });
      g.appendChild(r); box.appendChild(g);
    }
    gruppe('Anzahl der Fragen', [5, 10, 15, 20].filter(function (n) { return n <= fragen.length; }), 'anzahl', function (n) { return String(n); });
    gruppe('Zeit pro Frage', [20, 30, 60, 0], 'dauer', function (n) { return n ? n + ' s' : 'ohne Limit'; });
    var fehl = el('p', 'lv-fehler');
    var los = btn('Quiz erstellen', 'lv-haupt', function () {
      los.disabled = true; fehl.textContent = '';
      liveAnlegen(fragen.slice(0, wahl.anzahl), wahl.dauer, 0).catch(function () { los.disabled = false; fehl.textContent = 'Das Quiz konnte nicht erstellt werden. Bitte prüfen Sie die Internetverbindung und versuchen Sie es erneut.'; });
    });
    box.appendChild(los); box.appendChild(fehl);
    root.appendChild(box);
  }
  function liveAnlegen(fragen, dauer, versuch) {
    var H = window.HA_LIVE, pin = String(100000 + Math.floor(Math.random() * 900000));
    // Die Lösung reist nur verschleiert mit (k), damit sie nicht offen im Netz steht.
    var oeffentlich = fragen.map(function (f, nr) {
      return { art: f.art, text: f.text, antworten: f.antworten, gross: !!f.gross, k: (f.loesung + liveCode(pin, nr)) % f.antworten.length };
    });
    return H.anmelden().then(function (a) {
      return H.put('spiele/' + pin, { host: a.uid, status: 'laeuft', modus: 'selbst', anzahl: fragen.length, dauer: dauer, titel: S.stunde.titel, fragen: oeffentlich, erstellt: H.ZEIT });
    }).then(function () {
      L = { pin: pin, fragen: fragen, dauer: dauer, spieler: {}, antworten: {}, stroeme: [], alleFertig: false, bahnen: {} };
      L.stroeme.push(H.strom('spieler/' + L.pin, function (d) { if (!L) return; var alt = Object.keys(L.spieler).length; L.spieler = d || {}; if (Object.keys(L.spieler).length > alt) liveTon('neu'); liveZeichnen(); }));
      L.stroeme.push(H.strom('antworten/' + L.pin, function (d) { if (!L) return; L.antworten = d || {}; liveZeichnen(); }));
      liveUebersicht();
    }, function (e) {
      if (e && e.message === 'VERWEIGERT' && versuch < 4) return liveAnlegen(fragen, dauer, versuch + 1);
      throw e;
    });
  }
  function liveLink() { return location.origin + location.pathname.replace(/[^\/]*$/, '') + 'spiel.html'; }
  function liveQr(text) {
    var box = el('div', 'lv-qr');
    if (!window.qrcode) return box;
    try {
      var q = qrcode(0, 'M'); q.addData(text); q.make();
      var n = q.getModuleCount(), r = 2, ges = n + r * 2, NS = 'http://www.w3.org/2000/svg', d = '';
      var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 ' + ges + ' ' + ges); svg.setAttribute('shape-rendering', 'crispEdges');
      var bg = document.createElementNS(NS, 'rect'); bg.setAttribute('width', ges); bg.setAttribute('height', ges); bg.setAttribute('fill', '#fff'); svg.appendChild(bg);
      for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (q.isDark(y, x)) d += 'M' + (x + r) + ' ' + (y + r) + 'h1v1h-1z';
      var p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('fill', '#10294A'); svg.appendChild(p);
      box.appendChild(svg);
    } catch (x) {}
    return box;
  }
  // Auswertung: je Lernender Punkte, richtige Antworten, Fortschritt; je Frage Anteil richtig
  function liveStand() {
    var n = L.fragen.length, proFrage = L.fragen.map(function () { return { richtig: 0, gesamt: 0 }; });
    var liste = Object.keys(L.spieler).map(function (id) {
      var alle = [];
      for (var nr = 0; nr < n; nr++) { var a = L.antworten[nr] && L.antworten[nr][id]; if (a) alle.push({ nr: nr, a: a.a, t: a.t || 0, d: a.d }); }
      alle.sort(function (x, y) { return x.t - y.t; });
      var punkte = 0, richtig = 0, serie = 0;
      alle.forEach(function (x) {
        var ok = x.a === L.fragen[x.nr].loesung;
        serie = ok ? serie + 1 : 0;
        if (ok) richtig++;
        punkte += livePunkte(ok, x.d, L.dauer, serie);
        proFrage[x.nr].gesamt++; if (ok) proFrage[x.nr].richtig++;
      });
      return { id: id, name: L.spieler[id].name, punkte: punkte, richtig: richtig, beantwortet: alle.length, fertig: alle.length >= n, serie: serie };
    });
    liste.sort(function (a, b) { return b.punkte - a.punkte || b.richtig - a.richtig; });
    return { liste: liste, proFrage: proFrage };
  }
  function liveUebersicht() {
    liveKopf(S.stunde.titel);
    var buehne = el('div', 'lv-buehne');
    var seite = el('aside', 'lv-beitritt');
    seite.appendChild(liveQr(liveLink() + '?pin=' + L.pin));
    seite.appendChild(ar('p', 'lv-b-hinweis', 'امسح الرمز بكاميرا الهاتف'));
    seite.appendChild(ar('p', 'lv-b-oder', 'أو افتح'));
    seite.appendChild(de('p', 'lv-b-url', liveLink().replace(/^https?:\/\//, '')));
    seite.appendChild(ar('p', 'lv-b-oder', 'وأدخل الرمز'));
    seite.appendChild(de('p', 'lv-b-pin', L.pin.slice(0, 3) + ' ' + L.pin.slice(3)));
    var zahlen = el('div', 'lv-zahlen');
    seite.appendChild(zahlen);
    buehne.appendChild(seite);
    var rennen = el('section', 'lv-rennen');
    var kopf = el('div', 'lv-rennen-kopf');
    kopf.appendChild(el('h2', '', 'Das Rennen'));
    kopf.appendChild(el('span', 'lv-ziel', '🏁 ' + L.fragen.length + ' Fragen'));
    rennen.appendChild(kopf);
    var bahnen = el('div', 'lv-bahnen');
    var leer = el('div', 'lv-leer');
    leer.appendChild(el('span', 'lv-leer-puls'));
    leer.appendChild(el('p', '', 'Warten auf die ersten Teilnehmenden …'));
    bahnen.appendChild(leer);
    rennen.appendChild(bahnen);
    rennen.appendChild(el('p', 'lv-tipp', 'Klicken Sie auf einen Namen, um die Person aus dem Quiz zu entfernen.'));
    buehne.appendChild(rennen);
    root.appendChild(buehne);
    var fuss = el('div', 'lv-fuss');
    var ende = btn('Ergebnisse zeigen', 'lv-haupt', function () {
      var st = liveStand(), offen = st.liste.filter(function (s) { return !s.fertig; }).length;
      if (offen && !confirm(offen + ' Lernende sind noch nicht fertig. Quiz jetzt beenden?')) return;
      liveErgebnis();
    });
    var endeInfo = el('span', 'lv-fuss-info', '');
    fuss.appendChild(endeInfo); fuss.appendChild(ende);
    root.appendChild(fuss);
    L.bahnen = {};
    L.ansicht = { zahlen: zahlen, bahnen: bahnen, leer: leer, ende: ende, endeInfo: endeInfo };
    liveZeichnen();
  }
  function liveBahn(s) {
    var n = L.fragen.length, b = el('div', 'lv-bahn');
    var wer = el('button', 'lv-wer'); wer.type = 'button';
    wer.appendChild(el('span', 'lv-platz', ''));
    wer.appendChild(de('span', 'lv-name', s.name));
    wer.addEventListener('click', function () { if (confirm('„' + s.name + '“ aus dem Quiz entfernen?')) window.HA_LIVE.del('spieler/' + L.pin + '/' + s.id); });
    b.appendChild(wer);
    var spur = el('div', 'lv-spur');
    for (var i = 1; i < n; i++) { var m = el('i', 'lv-marke-q'); m.style.insetInlineStart = (i / n * 100) + '%'; spur.appendChild(m); }
    var lauf = el('div', 'lv-lauf');
    var av = avatar(s.name, 'lv-laeufer');
    lauf.appendChild(av);
    spur.appendChild(lauf);
    b.appendChild(spur);
    var werte = el('div', 'lv-werte');
    var ok = el('span', 'lv-ok', ''), p = el('span', 'lv-p', '0');
    werte.appendChild(ok); werte.appendChild(p);
    b.appendChild(werte);
    return { el: b, lauf: lauf, platz: wer.firstChild, ok: ok, p: p, av: av };
  }
  function liveZeichnen() {
    if (!L || !L.ansicht || S.ansicht !== 'live') return;
    if (L.zeichnenGeplant) return;
    L.zeichnenGeplant = true;
    setTimeout(function () {
      if (!L || !L.ansicht) return;
      L.zeichnenGeplant = false;
      var st = liveStand(), A = L.ansicht, n = L.fragen.length;
      var fertig = st.liste.filter(function (s) { return s.fertig; }).length;
      var gesB = 0, gesR = 0; st.liste.forEach(function (s) { gesB += s.beantwortet; gesR += s.richtig; });
      A.zahlen.innerHTML = '';
      [[String(st.liste.length), 'Lernende'], [fertig + '/' + st.liste.length, 'fertig'], [gesB ? Math.round(gesR / gesB * 100) + '%' : '–', 'richtig']].forEach(function (z) {
        var b = el('div', 'lv-zahl'), zb = el('b', '', z[0]); zb.dir = 'ltr';
        b.appendChild(zb); b.appendChild(el('span', '', z[1])); A.zahlen.appendChild(b);
      });
      var alle = st.liste.length > 0 && fertig === st.liste.length;
      A.ende.classList.toggle('bereit', alle);
      A.endeInfo.textContent = alle ? 'Alle sind fertig ✓' : (st.liste.length ? (st.liste.length - fertig) + ' spielen noch' : '');
      if (alle && !L.alleFertig) liveTon('fertig');
      L.alleFertig = alle;
      A.leer.style.display = st.liste.length ? 'none' : '';
      var da = {};
      st.liste.forEach(function (s, i) {
        da[s.id] = 1;
        var B = L.bahnen[s.id];
        if (!B) { B = L.bahnen[s.id] = liveBahn(s); }
        A.bahnen.appendChild(B.el);   // Reihenfolge = Rangliste
        B.platz.textContent = String(i + 1);
        B.el.classList.toggle('fertig', s.fertig);
        B.el.classList.toggle('vorn', i === 0 && s.punkte > 0);
        B.lauf.style.insetInlineStart = 'calc((100% - 70px) * ' + (s.beantwortet / n) + ' + 4px)';
        B.ok.textContent = s.richtig + '✓';
        B.p.textContent = String(s.punkte);
        if (s.serie >= 3) B.av.setAttribute('data-serie', '🔥'); else B.av.removeAttribute('data-serie');
      });
      Object.keys(L.bahnen).forEach(function (id) { if (!da[id]) { L.bahnen[id].el.remove(); delete L.bahnen[id]; } });
    }, 120);
  }
  function liveErgebnis() {
    var H = window.HA_LIVE, st = liveStand(), n = L.fragen.length;
    L.ansicht = null;
    var rang = {};
    st.liste.forEach(function (s, i) { rang[s.id] = { platz: i + 1, punkte: s.punkte, richtig: s.richtig }; });
    H.patch('spiele/' + L.pin, { status: 'ende', rang: rang, von: st.liste.length }).catch(function () {});
    liveKopf(S.stunde.titel);
    var liste = st.liste;
    var t = el('div', 'lv-podest');
    [1, 0, 2].forEach(function (i) {
      var s = liste[i]; if (!s) return;
      var platz = el('div', 'lv-stufe p' + (i + 1));
      var kopf = el('div', 'lv-stufe-kopf');
      kopf.appendChild(avatar(s.name, 'gross'));
      kopf.appendChild(de('span', 'n', s.name));
      kopf.appendChild(el('span', 'p', s.punkte + ' Punkte'));
      platz.appendChild(kopf);
      platz.appendChild(el('div', 'lv-sockel', String(i + 1)));
      t.appendChild(platz);
    });
    root.appendChild(t);
    var unten = el('div', 'lv-unten');
    var rl = el('section', 'lv-karte');
    rl.appendChild(el('h3', '', 'Gesamtrangliste'));
    liste.forEach(function (s, i) {
      var z = el('div', 'lv-rz');
      z.appendChild(el('span', 'lv-rz-pl', String(i + 1)));
      z.appendChild(avatar(s.name));
      z.appendChild(de('span', 'lv-rz-n', s.name));
      z.appendChild(el('span', 'lv-rz-ok', s.richtig + ' von ' + n));
      z.appendChild(el('span', 'lv-rz-p', String(s.punkte)));
      rl.appendChild(z);
    });
    unten.appendChild(rl);
    // Schwierigste Fragen zuerst: gut für die Besprechung im Kurs
    var fr = L.fragen.map(function (f, i) { var p = st.proFrage[i]; return { f: f, q: p.gesamt ? p.richtig / p.gesamt : 1, p: p }; })
      .filter(function (x) { return x.p.gesamt; }).sort(function (a, b) { return a.q - b.q; });
    if (fr.length) {
      var box = el('section', 'lv-karte');
      box.appendChild(el('h3', '', 'Diese Fragen gemeinsam besprechen'));
      fr.slice(0, 5).forEach(function (x) {
        var pz = Math.round(x.q * 100);
        var z = el('div', 'lv-sz');
        var tx = el('div', 'lv-sz-t');
        tx.appendChild(de('span', 'f', x.f.text));
        tx.appendChild(de('span', 'l', x.f.antworten[x.f.loesung]));
        z.appendChild(tx);
        var bal = el('div', 'lv-sz-bal' + (pz < 50 ? ' schlecht' : pz < 80 ? ' mittel' : ''));
        var fi = el('i'); fi.style.width = Math.max(pz, 3) + '%'; bal.appendChild(fi);
        var pzt = el('span', '', pz + '%'); pzt.dir = 'ltr'; bal.appendChild(pzt);
        z.appendChild(bal);
        box.appendChild(z);
      });
      unten.appendChild(box);
    }
    root.appendChild(unten);
    liveTon('sieg');
    var fuss = el('div', 'lv-fuss');
    fuss.appendChild(btn('Quiz beenden und Daten löschen', 'lv-haupt', function () { liveEnde(true); }));
    root.appendChild(fuss);
  }
  function liveEnde(zurueck) {
    var H = window.HA_LIVE, g = L;
    L = null;
    if (g) {
      g.stroeme.forEach(function (s) { s.stop(); });
      H.patch('spiele/' + g.pin, { status: 'ende' }).then(function () { return H.del('antworten/' + g.pin); }).then(function () { return H.del('spieler/' + g.pin); }).then(function () { return H.del('spiele/' + g.pin); }).catch(function () {});
    }
    if (zurueck) stunde();
  }
  window.addEventListener('pagehide', function () { if (L) liveEnde(false); });

  // ---------------------------------------------------------------- Spielrahmen
  var aktion = null;   // Leertaste: aufdecken / weiter
  function spiel(i) {
    leeren(); stopTon(); S.ansicht = 'spiel'; S.nr = i; aktion = null;
    var st = S.stunde, sp = st.spiele[i];
    var leiste = el('div', 'lb-leiste');
    leiste.appendChild(btn('← Aktivitäten', 'lb-leise', stunde));
    var nav = el('div', 'lb-nav');
    var z = btn('← Vorherige Aktivität', 'lb-leise', function () { spiel(i - 1); }); z.disabled = i === 0; nav.appendChild(z);
    nav.appendChild(el('span', 'lb-zaehler', (i + 1) + ' / ' + st.spiele.length));
    var v = btn('Nächste Aktivität →', 'lb-leise', function () { spiel(i + 1); }); v.disabled = i === st.spiele.length - 1; nav.appendChild(v);
    leiste.appendChild(nav);
    leiste.appendChild(punkte());
    leiste.appendChild(btn('⛶ Vollbild', 'lb-leise', vollbild));
    root.appendChild(leiste);
    var t = TYP[sp.typ] || ['', ''];
    var h = el('div', 'lb-spielkopf');
    h.appendChild(el('span', 'lb-typ', t[0] + ' ' + t[1]));
    h.appendChild(de('h2', '', sp.titel));
    if (sp.ziel) h.appendChild(de('p', 'lb-ziel', sp.ziel));
    root.appendChild(h);
    if (sp.anleitung) {
      var d = el('details', 'lb-anleitung');
      d.appendChild(el('summary', '', 'Hinweise für die Lehrkraft'));
      d.appendChild(el('p', '', sp.anleitung));
      root.appendChild(d);
    }
    var buehne = el('div', 'lb-buehne');
    root.appendChild(buehne);
    var f = { quiz: frageKarten, sprechen: frageKarten, luecken: frageKarten, bilder: bilder, sortieren: sortieren, puzzle: puzzle, lesen: lesen, hoeren: hoeren,
      zahlen: zahlen, memory: memory, buchstabieren: buchstabieren, gespraech: gespraech, rollenspiel: rollenspiel, umfrage: umfrage, uhr: uhr }[sp.typ];
    if (f) f(buehne, sp); else buehne.appendChild(el('p', '', 'Unbekannter Typ'));
  }
  var teamZahlen = [];
  function punktPlus(k) { S.teams[k]++; if (teamZahlen[k]) teamZahlen[k].textContent = S.teams[k]; }
  function punkte() {
    var p = el('div', 'lb-punkte'); teamZahlen = [];
    ['A', 'B'].forEach(function (n, k) {
      var box = el('span', 'lb-team t' + k);
      var zahl = el('b', '', String(S.teams[k])); teamZahlen[k] = zahl;
      box.appendChild(de('span', '', 'Team ' + n));
      box.appendChild(btn('−', 'lb-mini', function () { S.teams[k] = Math.max(0, S.teams[k] - 1); zahl.textContent = S.teams[k]; }));
      box.appendChild(zahl);
      box.appendChild(btn('+', 'lb-mini', function () { S.teams[k]++; zahl.textContent = S.teams[k]; }));
      p.appendChild(box);
    });
    p.appendChild(btn('↺', 'lb-mini', function () { S.teams = [0, 0]; spiel(S.nr); }));
    return p;
  }
  function vollbild() {
    var d = document;
    if (d.fullscreenElement) { d.exitFullscreen(); return; }
    if (root.requestFullscreen) root.requestFullscreen();
  }

  // ---------------------------------------------------------------- Fragekarten (quiz · sprechen · luecken)
  function frageKarten(b, sp) {
    var n = 0, offen = false, items = sp.items;
    var karte = el('div', 'lb-frage'), zahl = el('p', 'lb-zaehler'), frage = de('p', 'lb-gross'), antwort = de('p', 'lb-antwort');
    karte.appendChild(zahl); karte.appendChild(frage); karte.appendChild(antwort);
    var r = el('div', 'lb-reihe lb-mitte');
    var zurueck = btn('← Zurück','', function () { if (n > 0) { n--; zeige(); } });
    var auf = btn('Lösung zeigen', 'lb-haupt', function () { aufdecken(); });
    var weiter = btn('Weiter →','', function () { if (n < items.length - 1) { n++; zeige(); } });
    r.appendChild(zurueck); r.appendChild(auf); r.appendChild(weiter);
    b.appendChild(karte); b.appendChild(r);
    function zeige() {
      offen = false; zahl.textContent = (n + 1) + ' / ' + items.length;
      frage.innerHTML = '';
      var f = items[n][0];
      if (sp.typ === 'luecken' && f.indexOf('___') >= 0) {
        var teile = f.split('___');
        frage.appendChild(document.createTextNode(teile[0]));
        frage.appendChild(el('span', 'lb-luecke', '……'));
        frage.appendChild(document.createTextNode(teile.slice(1).join('___')));
      } else frage.textContent = f;
      antwort.textContent = ''; antwort.className = 'lb-antwort';
      if (sp.typ === 'sprechen') antwort.setAttribute('data-label', 'Musterantwort');
      zurueck.disabled = n === 0; weiter.disabled = n === items.length - 1;
      auf.textContent = 'Lösung zeigen';
    }
    function aufdecken() {
      if (offen) { if (n < items.length - 1) { n++; zeige(); } return; }
      offen = true;
      var l = frage.querySelector('.lb-luecke');
      if (l) { l.textContent = items[n][1]; l.className = 'lb-luecke voll'; }
      else { antwort.textContent = items[n][1]; antwort.className = 'lb-antwort sichtbar'; }
      auf.textContent = n < items.length - 1 ? 'Weiter →' : 'Lösung zeigen';
    }
    aktion = aufdecken;
    zeige();
  }

  // ---------------------------------------------------------------- Bilder
  function bilder(b, sp) {
    var g = el('div', 'lb-bilder'), karten = [];
    sp.items.forEach(function (it) {
      var c = el('button', 'lb-bild'); c.type = 'button';
      c.appendChild(el('span', 'lb-emoji', it[0]));
      if (it[1]) c.appendChild(de('span', 'lb-zeit', it[1]));
      var a = de('span', 'lb-bildantwort', it[2]);
      var m = /^(der|das|die)\s/.exec(it[2]); if (m) a.className += ' art-' + m[1];
      c.appendChild(a);
      c.addEventListener('click', function () { c.classList.toggle('offen'); if (c.classList.contains('offen') && sp.ton !== false) sag(it[2]); });
      karten.push(c); g.appendChild(c);
    });
    b.appendChild(g);
    if (sp.ton !== false) b.appendChild(el('p', 'lb-hinweis', '🔊 Beim Aufdecken wird das Wort vorgesprochen.'));
    var r = el('div', 'lb-reihe lb-mitte');
    r.appendChild(btn('Alle zeigen', '', function () { karten.forEach(function (c) { c.classList.add('offen'); }); }));
    r.appendChild(btn('Alle verdecken', '', function () { karten.forEach(function (c) { c.classList.remove('offen'); }); }));
    b.appendChild(r);
    aktion = function () { for (var i = 0; i < karten.length; i++) if (!karten[i].classList.contains('offen')) { karten[i].click(); return; } };
  }

  // ---------------------------------------------------------------- Sortieren
  function sortieren(b, sp) {
    var spalten = el('div', 'lb-spalten'), ziele = [];
    sp.kategorien.forEach(function (k, i) {
      var s = el('div', 'lb-spalte s' + i + (/^(der|das|die)$/.test(k) ? ' k-' + k : ''));
      s.appendChild(de('h3', '', k));
      var z = el('div', 'lb-ziel-liste'); s.appendChild(z); ziele.push(z);
      spalten.appendChild(s);
    });
    var pool = el('div', 'lb-pool'), karten = [];
    mischen(sp.karten, sp.karten.length * 13).forEach(function (k) {
      var c = de('button', 'lb-kaertchen', k[0]); c.type = 'button';
      c.addEventListener('click', function () { if (c.parentNode === pool) { ziele[k[1]].appendChild(c); c.className = 'lb-kaertchen fertig s' + k[1] + (/^(der|das|die)$/.test(sp.kategorien[k[1]]) ? ' k-' + sp.kategorien[k[1]] : ''); } });
      karten.push(c); pool.appendChild(c);
    });
    b.appendChild(pool); b.appendChild(spalten);
    var r = el('div', 'lb-reihe lb-mitte');
    r.appendChild(btn('Alle zeigen', '', function () { karten.forEach(function (c) { if (c.parentNode === pool) c.click(); }); }));
    r.appendChild(btn('Neu starten', '', function () { spiel(S.nr); }));
    b.appendChild(r);
    aktion = function () { var c = pool.querySelector('.lb-kaertchen'); if (c) c.click(); };
  }

  // ---------------------------------------------------------------- Satzpuzzle
  function puzzle(b, sp) {
    var n = 0;
    var zahl = el('p', 'lb-zaehler'), zeile = el('div', 'lb-satzzeile'), kacheln = el('div', 'lb-kacheln'), status = el('p', 'lb-status');
    b.appendChild(zahl); b.appendChild(zeile); b.appendChild(kacheln); b.appendChild(status);
    var r = el('div', 'lb-reihe lb-mitte');
    var zurueck = btn('← Zurück','', function () { if (n > 0) { n--; zeige(); } });
    var loes = btn('Lösung','lb-haupt', function () { loesung(); });
    var weiter = btn('Weiter →','', function () { if (n < sp.saetze.length - 1) { n++; zeige(); } });
    r.appendChild(zurueck); r.appendChild(loes); r.appendChild(weiter); b.appendChild(r);
    function woerter(s) { var m = /^(.*?)([.?!])$/.exec(s); var w = (m ? m[1] : s).split(/\s+/); if (m) w[w.length - 1] += m[2]; return w; }
    function zeige() {
      zahl.textContent = (n + 1) + ' / ' + sp.saetze.length;
      zeile.innerHTML = ''; kacheln.innerHTML = ''; status.textContent = ''; status.className = 'lb-status';
      var w = woerter(sp.saetze[n]), gem = mischen(w, n * 31 + 11);
      if (gem.join(' ') === w.join(' ')) gem.reverse();
      gem.forEach(function (x) {
        var k = de('button', 'lb-kachel', x.replace(/[.?!]$/, '')); k.type = 'button'; k.setAttribute('data-w', x);
        k.addEventListener('click', function () {
          if (k.parentNode === kacheln) zeile.appendChild(k); else kacheln.appendChild(k);
          pruefen();
        });
        kacheln.appendChild(k);
      });
      zurueck.disabled = n === 0; weiter.disabled = n === sp.saetze.length - 1;
    }
    function pruefen() {
      status.textContent = ''; status.className = 'lb-status';
      if (kacheln.children.length) return;
      var gebaut = Array.prototype.map.call(zeile.children, function (k) { return k.getAttribute('data-w'); }).join(' ');
      var ok = gebaut.replace(/[.?!]$/, '').toLowerCase() === sp.saetze[n].replace(/[.?!]$/, '').toLowerCase();
      status.textContent = ok ? '✓ Richtig!' : '✗ Noch nicht richtig. Klicken Sie auf ein Wort, um es zurückzulegen.';
      status.className = 'lb-status ' + (ok ? 'gut' : 'schlecht');
      if (ok) zeile.lastChild.textContent = zeile.lastChild.getAttribute('data-w');
    }
    function loesung() {
      var w = woerter(sp.saetze[n]);
      var alle = Array.prototype.slice.call(zeile.children).concat(Array.prototype.slice.call(kacheln.children));
      w.forEach(function (x) { for (var i = 0; i < alle.length; i++) if (alle[i] && alle[i].getAttribute('data-w') === x) { zeile.appendChild(alle[i]); alle[i] = null; break; } });
      pruefen();
    }
    aktion = function () { if (!status.classList.contains('gut')) loesung(); else if (n < sp.saetze.length - 1) { n++; zeige(); } };
    zeige();
  }

  // ---------------------------------------------------------------- Aufgabenliste (lesen · hoeren)
  function aufgaben(b, liste) {
    var ol = el('ol', 'lb-aufgaben'), zeilen = [];
    liste.forEach(function (a) {
      var li = el('li', 'lb-aufgabe');
      li.appendChild(de('span', 'lb-aufgabe-text', a[0]));
      var l = de('span', 'lb-loesung');
      if (a[1] === 'R') { l.textContent = '✓ richtig'; l.className += ' r'; }
      else if (a[1] === 'F') { l.textContent = '✗ falsch' + (a[2] ? ' – ' + a[2] : ''); l.className += ' f'; }
      else l.textContent = a[1];
      li.appendChild(l);
      li.addEventListener('click', function () { li.classList.toggle('offen'); });
      zeilen.push(li); ol.appendChild(li);
    });
    b.appendChild(ol);
    var r = el('div', 'lb-reihe lb-mitte');
    r.appendChild(btn('Alle Lösungen zeigen', '', function () { zeilen.forEach(function (z) { z.classList.add('offen'); }); }));
    r.appendChild(btn('Lösungen verdecken', '', function () { zeilen.forEach(function (z) { z.classList.remove('offen'); }); }));
    b.appendChild(r);
    aktion = function () { for (var i = 0; i < zeilen.length; i++) if (!zeilen[i].classList.contains('offen')) { zeilen[i].classList.add('offen'); return; } };
  }
  function lesen(b, sp) {
    var t = el('div', 'lb-lesetext');
    sp.text.split('\n').forEach(function (p) { t.appendChild(de('p', '', p)); });
    b.appendChild(t);
    var nurRF = sp.aufgaben.every(function (a) { return a[1] === 'R' || a[1] === 'F'; });
    b.appendChild(el('h3', 'lb-unter', nurRF ? 'Richtig oder falsch? Klicken Sie auf einen Satz, um die Lösung zu zeigen.' : 'Fragen: Klicken Sie auf eine Frage, um die Lösung zu zeigen.'));
    aufgaben(b, sp.aufgaben);
  }

  // ---------------------------------------------------------------- Hören (eigene Aufnahmen, sonst Gerätestimme)
  var tonAktiv = null;
  function stopTon() {
    if (tonAktiv) { tonAktiv.stop = true; if (tonAktiv.audio) { tonAktiv.audio.pause(); } }
    try { window.speechSynthesis.cancel(); } catch (x) {}
    tonAktiv = null;
  }
  function stimme(geschlecht) {
    var v = [];
    try { v = window.speechSynthesis.getVoices().filter(function (x) { return /^de/i.test(x.lang); }); } catch (x) {}
    if (!v.length) return null;
    var w = /katja|hedda|petra|anna|marlene|vicki|amala|female|frau|seraphina|elke|louisa/i, m = /conrad|stefan|hans|killian|male|mann|florian|ralf|bernd|jonas/i;
    var t = v.filter(function (x) { return (geschlecht === 'm' ? m : w).test(x.name); });
    return t[0] || v[geschlecht === 'm' ? v.length - 1 : 0];
  }
  function hoeren(b, sp) {
    var r = el('div', 'lb-reihe lb-mitte');
    var spielen = btn('▶ Dialog abspielen', 'lb-haupt', function () { abspielen(); });
    var stop = btn('⏹ Stopp', '', function () { stopTon(); markiere(-1); });
    var skriptBtn = btn('📄 Transkript', '', function () { skript.classList.toggle('offen'); });
    r.appendChild(spielen); r.appendChild(stop); r.appendChild(skriptBtn);
    b.appendChild(r);
    if (!sp.aufnahme) b.appendChild(el('p', 'lb-hinweis', 'Dieser Dialog ist noch nicht aufgenommen; er wird mit der Gerätestimme vorgelesen.'));
    var skript = el('div', 'lb-skript'), zeilen = [];
    sp.skript.forEach(function (z) {
      var p = de('p', 'lb-skriptzeile');
      p.appendChild(el('b', '', z[0] + ': ')); p.appendChild(document.createTextNode(z[1]));
      zeilen.push(p); skript.appendChild(p);
    });
    b.appendChild(skript);
    b.appendChild(el('h3', 'lb-unter', 'Fragen: Klicken Sie auf eine Frage, um die Lösung zu zeigen.'));
    aufgaben(b, sp.aufgaben);
    function markiere(i) { zeilen.forEach(function (p, k) { p.classList.toggle('jetzt', k === i); }); }
    function abspielen() {
      stopTon();
      var lauf = tonAktiv = { stop: false };
      var i = 0;
      function naechste() {
        if (lauf.stop || i >= sp.skript.length) { markiere(-1); return; }
        markiere(i);
        var z = sp.skript[i], fertig = function () { i++; setTimeout(naechste, 450); };
        if (sp.aufnahme) {
          var a = new Audio('assets/lehrer-audio/' + sp.audio + '/' + ('0' + (i + 1)).slice(-2) + '.m4a');
          lauf.audio = a; a.onended = fertig; a.onerror = fertig; a.play().catch(fertig);
        } else {
          try {
            var u = new SpeechSynthesisUtterance(z[2] || z[1]); u.lang = 'de-DE'; u.rate = 0.88;
            var v = stimme((sp.sprecher || {})[z[0]] || 'w'); if (v) u.voice = v;
            u.onend = fertig; u.onerror = fertig;
            window.speechSynthesis.speak(u);
          } catch (x) { fertig(); }
        }
      }
      naechste();
    }
  }

  // ---------------------------------------------------------------- Vorsprechen: eigene Aufnahme (assets/es-audio), sonst Gerätestimme
  function einmal(f) { var d = false; return function () { if (d) return; d = true; f(); }; }
  function slug(t) { return t.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]/g, ''); }
  function tts(text, fertig, g) {
    try {
      var u = new SpeechSynthesisUtterance(text); u.lang = 'de-DE'; u.rate = 0.85;
      var v = stimme(g || 'w'); if (v) u.voice = v;
      if (fertig) { u.onend = fertig; u.onerror = fertig; }
      window.speechSynthesis.speak(u);
    } catch (x) { if (fertig) fertig(); }
  }
  function datei(url, lauf, ersatz, fertig) {
    var a = new Audio(url); lauf.audio = a;
    ersatz = einmal(ersatz);
    a.onended = function () { if (!lauf.stop && fertig) fertig(); };
    a.onerror = function () { if (!lauf.stop) ersatz(); };
    var p = a.play(); if (p && p.catch) p.catch(function () { if (!lauf.stop) ersatz(); });
  }
  function sag(text, fertig) {
    stopTon();
    var lauf = tonAktiv = { stop: false };
    var t = String(text).split(' / ')[0].replace(/\(.*?\)/g, '').replace(/[^A-Za-z0-9äöüÄÖÜß\s.,!?'’:–-]/g, '').trim();
    var weiter = function () { if (!lauf.stop && fertig) fertig(); };
    var s = slug(t);
    if (!s) return;
    if (s.length > 40) { tts(t, weiter); return; }
    datei('assets/es-audio/' + s + '.m4a', lauf, function () { tts(t, weiter); }, weiter);
  }
  var BST = { A: 'A', B: 'Be', C: 'Ce', D: 'De', E: 'E', F: 'Eff', G: 'Ge', H: 'Ha', I: 'I', J: 'Jott', K: 'Ka', L: 'Ell', M: 'Emm', N: 'Enn', O: 'O', P: 'Pe', Q: 'Ku', R: 'Err', S: 'Ess', T: 'Te', U: 'U', V: 'Vau', W: 'We', X: 'Iks', Y: 'Ypsilon', Z: 'Zett', 'Ä': 'Ä', 'Ö': 'Ö', 'Ü': 'Ü', 'ß': 'Eszett' };
  function buchstabenVon(w) { return w.split('').filter(function (c) { return /[A-Za-zÄÖÜäöüß]/.test(c); }).map(function (c) { return c === 'ß' ? c : c.toUpperCase(); }); }
  function buchstabierenTon(w, markiere) {
    stopTon();
    var lauf = tonAktiv = { stop: false }, L = buchstabenVon(w), i = 0;
    function naechste() {
      if (lauf.stop || i >= L.length) { if (markiere) markiere(-1); return; }
      if (markiere) markiere(i);
      var c = L[i], f = einmal(function () { i++; setTimeout(naechste, 380); });
      datei('assets/es-audio/bst-' + slug(c) + '.m4a', lauf, function () { tts(BST[c] || c, f); }, f);
    }
    naechste();
  }
  var EINS = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
  var ZEHN = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
  function zahlWort(n) {
    if (n < 20) return EINS[n];
    if (n < 100) { var e = n % 10, z = Math.floor(n / 10); return e ? (e === 1 ? 'ein' : EINS[e]) + 'und' + ZEHN[z] : ZEHN[z]; }
    if (n < 1000) { var h = Math.floor(n / 100), r = n % 100; return (h === 1 ? 'ein' : EINS[h]) + 'hundert' + (r ? zahlWort(r) : ''); }
    var t = Math.floor(n / 1000), r2 = n % 1000; return (t === 1 ? 'ein' : zahlWort(t)) + 'tausend' + (r2 ? zahlWort(r2) : '');
  }

  // ---------------------------------------------------------------- Zahlen (lesen ↔ hören)
  function zahlen(b, sp) {
    var items, n = 0, offen = false, hoermodus = sp.modus === 'hoeren';
    function erzeugen() {
      if (sp.items) { items = sp.items; return; }
      var von = sp.von || 0, bis = sp.bis || 20, anz = Math.min(sp.anzahl || 12, bis - von + 1), pool = [];
      for (var k = von; k <= bis; k++) pool.push(k);
      items = mischen(pool, Math.floor(Math.random() * 9000) + 1).slice(0, anz).map(function (x) { return [String(x), zahlWort(x)]; });
    }
    var karte = el('div', 'lb-frage'), zahl = el('p', 'lb-zaehler'), gross = de('p', 'lb-zahl-gross'), wort = de('p', 'lb-antwort');
    karte.appendChild(zahl); karte.appendChild(gross); karte.appendChild(wort);
    var modus = btn('', 'lb-leise', function () { hoermodus = !hoermodus; zeige(); });
    var r = el('div', 'lb-reihe lb-mitte');
    var zurueck = btn('← Zurück','', function () { if (n > 0) { n--; zeige(); } });
    var hoer = btn('🔊 Anhören', '', function () { sag(items[n][1]); });
    var auf = btn('Lösung zeigen', 'lb-haupt', function () { aufdecken(); });
    var weiter = btn('Weiter →','', function () { if (n < items.length - 1) { n++; zeige(); } });
    r.appendChild(zurueck); r.appendChild(hoer); r.appendChild(auf); r.appendChild(weiter);
    var r2 = el('div', 'lb-reihe lb-mitte'); r2.appendChild(modus);
    if (!sp.items) r2.appendChild(btn('🔀 Neue Zahlen', 'lb-leise', function () { erzeugen(); n = 0; zeige(); }));
    b.appendChild(r2); b.appendChild(karte); b.appendChild(r);
    function zeige() {
      offen = false; zahl.textContent = (n + 1) + ' / ' + items.length;
      modus.textContent = hoermodus ? '👂 Hörmodus: Die Lernenden schreiben die Zahl (klicken zum Wechseln)' : '👀 Lesemodus: Die Lernenden sagen die Zahl (klicken zum Wechseln)';
      gross.textContent = hoermodus ? '?' : items[n][0];
      wort.textContent = ''; wort.className = 'lb-antwort';
      zurueck.disabled = n === 0; weiter.disabled = n === items.length - 1; auf.textContent = 'Lösung zeigen';
      if (hoermodus) sag(items[n][1]);
    }
    function aufdecken() {
      if (offen) { if (n < items.length - 1) { n++; zeige(); } return; }
      offen = true; gross.textContent = items[n][0];
      wort.textContent = items[n][1]; wort.className = 'lb-antwort sichtbar';
      if (!hoermodus) sag(items[n][1]);
      auf.textContent = n < items.length - 1 ? 'Weiter →' : 'Lösung zeigen';
    }
    aktion = aufdecken;
    erzeugen(); zeige();
  }

  // ---------------------------------------------------------------- Buchstabieren
  function buchstabieren(b, sp) {
    var n = 0, offen = false, hoermodus = sp.modus === 'hoeren', items = sp.items;
    var karte = el('div', 'lb-frage'), zahl = el('p', 'lb-zaehler'), gross = de('p', 'lb-gross'), reihe = de('div', 'lb-buchstaben'), hin = el('p', 'lb-ziel');
    karte.appendChild(zahl); karte.appendChild(hin); karte.appendChild(gross); karte.appendChild(reihe);
    var modus = btn('', 'lb-leise', function () { hoermodus = !hoermodus; zeige(); });
    var r = el('div', 'lb-reihe lb-mitte');
    var zurueck = btn('← Zurück','', function () { if (n > 0) { n--; zeige(); } });
    var hoer = btn('🔊 Buchstabieren', '', function () { buchstabierenTon(items[n][0], markiere); });
    var auf = btn('Lösung zeigen', 'lb-haupt', function () { aufdecken(); });
    var weiter = btn('Weiter →','', function () { if (n < items.length - 1) { n++; zeige(); } });
    r.appendChild(zurueck); r.appendChild(hoer); r.appendChild(auf); r.appendChild(weiter);
    var r2 = el('div', 'lb-reihe lb-mitte'); r2.appendChild(modus);
    b.appendChild(r2); b.appendChild(karte); b.appendChild(r);
    function markiere(i) { Array.prototype.forEach.call(reihe.children, function (s, k) { s.classList.toggle('jetzt', k === i); }); }
    function zeige() {
      offen = false; stopTon(); zahl.textContent = (n + 1) + ' / ' + items.length;
      modus.textContent = hoermodus ? '👂 Diktat: Das Gerät buchstabiert, die Lernenden schreiben (klicken zum Wechseln)' : '👀 Die Lernenden buchstabieren das Wort laut (klicken zum Wechseln)';
      hin.textContent = items[n][1] || '';
      gross.textContent = hoermodus ? '? ? ?' : items[n][0];
      reihe.innerHTML = '';
      buchstabenVon(items[n][0]).forEach(function (c) { reihe.appendChild(el('span', '', c)); });
      reihe.className = 'lb-buchstaben';
      zurueck.disabled = n === 0; weiter.disabled = n === items.length - 1; auf.textContent = 'Lösung zeigen';
      if (hoermodus) buchstabierenTon(items[n][0], markiere);
    }
    function aufdecken() {
      if (offen) { if (n < items.length - 1) { n++; zeige(); } return; }
      offen = true; gross.textContent = items[n][0]; reihe.className = 'lb-buchstaben sichtbar';
      if (!hoermodus) buchstabierenTon(items[n][0], markiere);
      auf.textContent = n < items.length - 1 ? 'Weiter →' : 'Lösung zeigen';
    }
    aktion = aufdecken;
    zeige();
  }

  // ---------------------------------------------------------------- Memory (Paare finden, Teams abwechselnd)
  function memory(b, sp) {
    var karten = [], offen = [], team = 0, gefunden = 0, warten = false;
    var zug = el('p', 'lb-zug');
    var g = el('div', 'lb-memory');
    var alle = [];
    sp.paare.forEach(function (p, i) { alle.push([p[0], i]); alle.push([p[1], i]); });
    alle = mischen(alle, Math.floor(Math.random() * 9000) + 1);
    alle.forEach(function (x, k) {
      var c = el('button', 'lb-mkarte'); c.type = 'button';
      c.appendChild(el('span', 'lb-mnr', String(k + 1)));
      c.appendChild(de('span', 'lb-mtext', x[0]));
      c.addEventListener('click', function () { waehle(c, x); });
      karten.push(c); g.appendChild(c);
    });
    function zeigeZug() { zug.textContent = gefunden === sp.paare.length ? '🎉 Spiel beendet!' : 'Am Zug: Team ' + (team ? 'B' : 'A'); zug.className = 'lb-zug t' + team; }
    function waehle(c, x) {
      if (warten || c.classList.contains('offen')) return;
      c.classList.add('offen'); offen.push([c, x]);
      if (/^[A-Za-zÄÖÜäöüß]/.test(x[0]) && sp.ton !== false) sag(x[0]);
      if (offen.length < 2) return;
      var a = offen[0], z = offen[1]; offen = [];
      if (a[1][1] === z[1][1]) {
        a[0].classList.add('paar', 'p' + team); z[0].classList.add('paar', 'p' + team);
        gefunden++; punktPlus(team); zeigeZug();
      } else {
        warten = true;
        setTimeout(function () { a[0].classList.remove('offen'); z[0].classList.remove('offen'); warten = false; team = 1 - team; zeigeZug(); }, 1600);
      }
    }
    b.appendChild(zug); b.appendChild(g);
    var r = el('div', 'lb-reihe lb-mitte');
    r.appendChild(btn('Alle zeigen', '', function () { karten.forEach(function (c) { c.classList.add('offen'); }); }));
    r.appendChild(btn('Neu starten', '', function () { spiel(S.nr); }));
    b.appendChild(r);
    zeigeZug();
  }

  // ---------------------------------------------------------------- Redemittel-Kasten (aufklappbar)
  function redemittelBox(b, liste, titel) {
    if (!liste || !liste.length) return null;
    var box = el('div', 'lb-redemittel');
    box.appendChild(btn('💡 ' + (titel || 'Nützliche Redemittel'), 'lb-leise', function () { box.classList.toggle('offen'); }));
    var ul = el('ul', '');
    liste.forEach(function (r) { ul.appendChild(de('li', '', r)); });
    box.appendChild(ul); b.appendChild(box);
    return box;
  }
  function sprich(text, g) { stopTon(); tonAktiv = { stop: false }; tts(text, null, g); }

  // ---------------------------------------------------------------- Gespräch: Frage → Satzanfang → Musterantwort → Nachfragen
  function gespraech(b, sp) {
    redemittelBox(b, sp.redemittel);
    var n = 0, schritt = 0, items = sp.items, zuletzt = '';
    var karte = el('div', 'lb-frage lb-gespraech'), zahl = el('p', 'lb-zaehler'), frage = de('p', 'lb-gross'),
      hilfe = de('p', 'lb-hilfe'), antwort = de('p', 'lb-antwort'), nach = el('div', 'lb-nachfragen');
    antwort.setAttribute('data-label', 'Musterantwort');
    [zahl, frage, hilfe, antwort, nach].forEach(function (x) { karte.appendChild(x); });
    var r = el('div', 'lb-reihe lb-mitte');
    var zurueck = btn('← Zurück','', function () { if (n > 0) { n--; zeige(); } });
    var hilfeBtn = btn('💡 Satzanfang', '', function () { hilfe.classList.add('sichtbar'); });
    var auf = btn('', 'lb-haupt', function () { schrittWeiter(); });
    var ton = btn('🔊', '', function () { if (zuletzt) sprich(zuletzt); });
    var weiter = btn('Weiter →','', function () { if (n < items.length - 1) { n++; zeige(); } });
    [zurueck, hilfeBtn, auf, ton, weiter].forEach(function (x) { r.appendChild(x); });
    b.appendChild(karte); b.appendChild(r);
    b.appendChild(ar('p', 'lb-hinweis', '👥 بعد كل إجابة: اطرح السؤال نفسه على زميلك، ثم اسأله سؤال متابعة من عندك.'));
    function schritte(it) { var s = ['antwort']; (it.nach || []).forEach(function (x, k) { s.push('f' + k, 'a' + k); }); return s; }
    function beschriften() {
      var k = schritte(items[n])[schritt];
      if (!k) auf.textContent = n < items.length - 1 ? 'Nächste Frage →' : '✓ Alle Fragen erledigt';
      else if (k === 'antwort') auf.textContent = 'Musterantwort zeigen';
      else if (k.charAt(0) === 'f') auf.textContent = '↪ Nachfrage';
      else auf.textContent = 'Antwort zeigen';
    }
    function zeige() {
      var it = items[n]; schritt = 0; stopTon();
      zahl.textContent = (n + 1) + ' / ' + items.length;
      frage.textContent = it.f; zuletzt = it.f;
      hilfe.textContent = it.hilfe ? '💡 ' + it.hilfe : ''; hilfe.className = 'lb-hilfe'; hilfeBtn.style.display = it.hilfe ? '' : 'none';
      antwort.textContent = ''; antwort.className = 'lb-antwort';
      nach.innerHTML = '';
      zurueck.disabled = n === 0; weiter.disabled = n === items.length - 1;
      beschriften();
    }
    function schrittWeiter() {
      var it = items[n], k = schritte(it)[schritt];
      if (!k) { if (n < items.length - 1) { n++; zeige(); } return; }
      if (k === 'antwort') { antwort.textContent = it.a; antwort.className = 'lb-antwort sichtbar'; zuletzt = it.a; }
      else {
        var x = it.nach[+k.slice(1)];
        if (k.charAt(0) === 'f') {
          var z = el('div', 'lb-nf');
          z.appendChild(de('p', 'lb-nf-frage', '↪ ' + x[0]));
          z.appendChild(de('p', 'lb-nf-antwort'));
          nach.appendChild(z); zuletzt = x[0];
        } else {
          var a = nach.lastChild.querySelector('.lb-nf-antwort');
          a.textContent = x[1]; a.className = 'lb-nf-antwort sichtbar'; zuletzt = x[1];
        }
      }
      schritt++; beschriften();
    }
    aktion = schrittWeiter;
    zeige();
  }

  // ---------------------------------------------------------------- Rollenspiel: Situation, Rollenkarten, Musterdialog
  function rollenspiel(b, sp) {
    var sit = el('div', 'lb-situation');
    sit.appendChild(de('p', 'lb-sit-de', sp.situation));
    if (sp.situation_ar) sit.appendChild(ar('p', 'lb-sit-ar', sp.situation_ar));
    b.appendChild(sit);
    if (sp.info) {
      var inf = de('div', 'lb-info');
      sp.info.split('\n').forEach(function (z) { inf.appendChild(de('p', '', z)); });
      b.appendChild(inf);
    }
    var rollen = el('div', 'lb-rollen');
    sp.rollen.forEach(function (ro, k) {
      var c = el('div', 'lb-rolle t' + k);
      c.appendChild(de('h3', '', ro.name));
      var ul = el('ul', 'lb-rollen-aufgaben');
      ro.aufgaben.forEach(function (a) { ul.appendChild(de('li', '', a)); });
      c.appendChild(ul);
      redemittelBox(c, ro.redemittel, 'Hilfreiche Redemittel');
      rollen.appendChild(c);
    });
    b.appendChild(rollen);
    b.appendChild(el('h3', 'lb-unter', 'Musterdialog: Nachdem die Lernenden die Situation gespielt haben, erscheint er Zeile für Zeile.'));
    var dlg = el('div', 'lb-skript offen'), zeilen = [];
    sp.dialog.forEach(function (z) {
      var p = de('p', 'lb-skriptzeile verdeckt');
      p.appendChild(el('b', '', z[0] + ': ')); p.appendChild(document.createTextNode(z[1]));
      zeilen.push(p); dlg.appendChild(p);
    });
    b.appendChild(dlg);
    var r = el('div', 'lb-reihe lb-mitte');
    r.appendChild(btn('Nächste Zeile', 'lb-haupt', function () { naechste(); }));
    r.appendChild(btn('Alle zeigen', '', function () { zeilen.forEach(function (p) { p.classList.remove('verdeckt'); }); }));
    r.appendChild(btn('Verdecken','', function () { stopTon(); markiere(-1); zeilen.forEach(function (p) { p.classList.add('verdeckt'); }); }));
    r.appendChild(btn('▶ Dialog anhören', '', function () { abspielen(); }));
    r.appendChild(btn('⏹', '', function () { stopTon(); markiere(-1); }));
    b.appendChild(r);
    function g(z) { return (sp.sprecher || {})[z[0]] || 'w'; }
    function markiere(i) { zeilen.forEach(function (p, k) { p.classList.toggle('jetzt', k === i); }); }
    function naechste() {
      for (var i = 0; i < zeilen.length; i++) if (zeilen[i].classList.contains('verdeckt')) {
        zeilen[i].classList.remove('verdeckt'); markiere(i); sprich(sp.dialog[i][2] || sp.dialog[i][1], g(sp.dialog[i])); return;
      }
    }
    function abspielen() {
      stopTon();
      var lauf = tonAktiv = { stop: false }, i = 0;
      function weiter() {
        if (lauf.stop || i >= sp.dialog.length) { markiere(-1); return; }
        zeilen[i].classList.remove('verdeckt'); markiere(i);
        var z = sp.dialog[i];
        tts(z[2] || z[1], einmal(function () { i++; setTimeout(weiter, 450); }), g(z));
      }
      weiter();
    }
    aktion = naechste;
  }

  // ---------------------------------------------------------------- Umfrage: „Finde jemanden, der …“
  function umfrage(b, sp) {
    var g = el('div', 'lb-umfrage'), karten = [];
    sp.items.forEach(function (it, k) {
      var c = el('button', 'lb-ukarte'); c.type = 'button';
      c.appendChild(el('span', 'lb-unr', String(k + 1)));
      c.appendChild(de('span', 'lb-usatz', it[0]));
      c.appendChild(de('span', 'lb-ufrage', it[1]));
      if (it[2]) c.appendChild(de('span', 'lb-unach', '↪ ' + it[2]));
      c.addEventListener('click', function () { c.classList.toggle('offen'); if (c.classList.contains('offen')) sprich(it[1]); });
      karten.push(c); g.appendChild(c);
    });
    b.appendChild(ar('p', 'lb-hinweis', 'كوِّنوا السؤال بأنفسكم، ثم تجوّلوا في الفصل واكتبوا اسم من يجيب بـ «Ja».')); b.appendChild(el('p', 'lb-hinweis', 'Klicken Sie auf eine Karte, um die richtige Frage und die Nachfrage zu zeigen.'));
    b.appendChild(g);
    var r = el('div', 'lb-reihe lb-mitte');
    r.appendChild(btn('Alle Fragen zeigen', '', function () { karten.forEach(function (c) { c.classList.add('offen'); }); }));
    r.appendChild(btn('Fragen verdecken', '', function () { karten.forEach(function (c) { c.classList.remove('offen'); }); }));
    b.appendChild(r);
    aktion = function () { for (var i = 0; i < karten.length; i++) if (!karten[i].classList.contains('offen')) { karten[i].click(); return; } };
  }

  // ---------------------------------------------------------------- Uhrzeit (analog/digital · lesen/hören)
  function uhrStunde(x) { x = x % 12; if (x === 0) x = 12; return x === 1 ? 'eins' : zahlWort(x); }
  function uhrText(h, m) {
    if (m === 0) return (h % 12 === 1 ? 'ein' : uhrStunde(h)) + ' Uhr';
    if (m === 15) return 'Viertel nach ' + uhrStunde(h);
    if (m === 30) return 'halb ' + uhrStunde(h + 1);
    if (m === 45) return 'Viertel vor ' + uhrStunde(h + 1);
    if (m < 25) return zahlWort(m) + ' nach ' + uhrStunde(h);
    if (m === 25) return 'fünf vor halb ' + uhrStunde(h + 1);
    if (m === 35) return 'fünf nach halb ' + uhrStunde(h + 1);
    return zahlWort(60 - m) + ' vor ' + uhrStunde(h + 1);
  }
  function uhrOffiziell(h, m) { return (h === 1 ? 'ein' : zahlWort(h)) + ' Uhr' + (m ? ' ' + zahlWort(m) : ''); }
  function uhrDigital(h, m) { return ('0' + h).slice(-2) + ':' + ('0' + m).slice(-2); }
  function uhrSvg(h, m) {
    var NS = 'http://www.w3.org/2000/svg', s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', '0 0 200 200'); s.setAttribute('class', 'lb-uhr-svg');
    function e(t, a) { var x = document.createElementNS(NS, t); for (var k in a) x.setAttribute(k, a[k]); s.appendChild(x); return x; }
    function P(r, w) { return [100 + r * Math.sin(w), 100 - r * Math.cos(w)]; }
    e('circle', { cx: 100, cy: 100, r: 94, 'class': 'rand' });
    for (var i = 0; i < 60; i++) {
      var w = i * Math.PI / 30, lang = i % 5 === 0, a = P(lang ? 80 : 86, w), z = P(91, w);
      e('line', { x1: a[0], y1: a[1], x2: z[0], y2: z[1], 'class': lang ? 'strich lang' : 'strich' });
    }
    for (var k = 1; k <= 12; k++) { var p = P(62, k * Math.PI / 6), t = e('text', { x: p[0], y: p[1] + 7, 'text-anchor': 'middle', 'class': 'ziffer' }); t.textContent = k; }
    var hz = P(46, ((h % 12) + m / 60) * Math.PI / 6), mz = P(74, m * Math.PI / 30);
    e('line', { x1: 100, y1: 100, x2: hz[0], y2: hz[1], 'class': 'zeiger h' });
    e('line', { x1: 100, y1: 100, x2: mz[0], y2: mz[1], 'class': 'zeiger m' });
    e('circle', { cx: 100, cy: 100, r: 6, 'class': 'mitte' });
    return s;
  }
  function uhr(b, sp) {
    var items, n = 0, offen = false, hoermodus = sp.modus === 'hoeren', digital = sp.anzeige === 'digital';
    function erzeugen() {
      if (sp.items) { items = sp.items.map(function (t) { var p = t.split(':'); return [+p[0], +p[1]]; }); return; }
      var min = sp.minuten || [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55], anz = sp.anzahl || 10;
      items = [];
      for (var k = 0; k < anz; k++) items.push([Math.floor(Math.random() * 24), min[Math.floor(Math.random() * min.length)]]);
    }
    var karte = el('div', 'lb-frage'), zahl = el('p', 'lb-zaehler'), bild = el('div', 'lb-uhrbild'),
      text = de('p', 'lb-antwort'), klein = de('p', 'lb-uhr-klein');
    [zahl, bild, text, klein].forEach(function (x) { karte.appendChild(x); });
    var r2 = el('div', 'lb-reihe lb-mitte');
    var modus = btn('', 'lb-leise', function () { hoermodus = !hoermodus; zeige(); });
    var anzeige = btn('', 'lb-leise', function () { digital = !digital; zeige(); });
    r2.appendChild(modus); r2.appendChild(anzeige);
    if (!sp.items) r2.appendChild(btn('🔀 Neue Uhrzeiten', 'lb-leise', function () { erzeugen(); n = 0; zeige(); }));
    var r = el('div', 'lb-reihe lb-mitte');
    var zurueck = btn('← Zurück','', function () { if (n > 0) { n--; zeige(); } });
    var hoer = btn('🔊 Anhören', '', function () { sprich(sprechText()); });
    var auf = btn('Lösung zeigen', 'lb-haupt', function () { aufdecken(); });
    var weiter = btn('Weiter →','', function () { if (n < items.length - 1) { n++; zeige(); } });
    [zurueck, hoer, auf, weiter].forEach(function (x) { r.appendChild(x); });
    b.appendChild(r2); b.appendChild(karte); b.appendChild(r);
    function sprechText() { var it = items[n]; return digital ? uhrOffiziell(it[0], it[1]) : uhrText(it[0], it[1]); }
    function zeichne(zeigen) {
      var it = items[n]; bild.innerHTML = '';
      if (!zeigen) bild.appendChild(el('p', 'lb-zahl-gross', '?'));
      else if (digital) bild.appendChild(de('p', 'lb-zahl-gross', uhrDigital(it[0], it[1])));
      else bild.appendChild(uhrSvg(it[0], it[1]));
    }
    function zeige() {
      offen = false; stopTon(); zahl.textContent = (n + 1) + ' / ' + items.length;
      modus.textContent = hoermodus ? '👂 Hörmodus: Die Lernenden zeichnen oder schreiben die Uhrzeit (klicken zum Wechseln)' : '👀 Lesemodus: Die Lernenden sagen die Uhrzeit (klicken zum Wechseln)';
      anzeige.textContent = digital ? '🔢 Digitaluhr: offizielle Form (klicken zum Wechseln)' : '🕒 Zeigeruhr: inoffizielle Form (klicken zum Wechseln)';
      zeichne(!hoermodus);
      text.textContent = ''; text.className = 'lb-antwort'; klein.textContent = '';
      zurueck.disabled = n === 0; weiter.disabled = n === items.length - 1; auf.textContent = 'Lösung zeigen';
      if (hoermodus) sprich(sprechText());
    }
    function aufdecken() {
      if (offen) { if (n < items.length - 1) { n++; zeige(); } return; }
      offen = true; var it = items[n]; zeichne(true);
      var h12 = it[0] % 12;
      text.textContent = 'Es ist ' + (digital ? uhrOffiziell(it[0], it[1]) : uhrText(it[0], it[1])) + '.'; text.className = 'lb-antwort sichtbar';
      klein.textContent = digital ? 'im Alltag: ' + uhrText(it[0], it[1])
        : uhrDigital(h12, it[1]) + ' = ' + uhrOffiziell(h12, it[1]) + '  ·  ' + uhrDigital(h12 + 12, it[1]) + ' = ' + uhrOffiziell(h12 + 12, it[1]);
      if (!hoermodus) sprich(sprechText());
      auf.textContent = n < items.length - 1 ? 'Weiter →' : 'Lösung zeigen';
    }
    aktion = aufdecken;
    erzeugen(); zeige();
  }

  // ---------------------------------------------------------------- Werkzeuge
  function werkzeugKopf(titel) {
    leeren(); stopTon(); S.ansicht = 'werkzeug'; aktion = null;
    var l = el('div', 'lb-leiste');
    l.appendChild(btn('← Zurück', 'lb-leise', function () { if (S.stunde) stunde(); else uebersicht(); }));
    l.appendChild(btn('⛶ Vollbild', 'lb-leise', vollbild));
    root.appendChild(l);
    root.appendChild(el('h2', 'lb-titel', titel));
  }
  function namensrad() {
    werkzeugKopf('🎡 Namensrad');
    var gespeichert = ''; try { gespeichert = localStorage.getItem('ha_lehrer_namen') || ''; } catch (x) {}
    var ta = el('textarea', 'lb-namen'); ta.value = gespeichert; ta.dir = 'auto'; ta.placeholder = 'Einen Namen pro Zeile eingeben';
    ta.addEventListener('input', function () { try { localStorage.setItem('ha_lehrer_namen', ta.value); } catch (x) {} });
    var anzeige = el('p', 'lb-rad', '?');
    var ohne = el('label', 'lb-check'); var cb = el('input'); cb.type = 'checkbox'; cb.checked = true; ohne.appendChild(cb); ohne.appendChild(document.createTextNode(' Ohne Wiederholung, bis alle dran waren'));
    var schon = [];
    var dreh = btn('Person auswählen', 'lb-haupt', function () {
      var namen = ta.value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
      if (!namen.length) { anzeige.textContent = 'Bitte zuerst Namen eingeben'; return; }
      var frei = cb.checked ? namen.filter(function (x) { return schon.indexOf(x) < 0; }) : namen;
      if (!frei.length) { schon = []; frei = namen; }
      var ziel = frei[Math.floor(Math.random() * frei.length)], t = 0;
      dreh.disabled = true; anzeige.className = 'lb-rad dreht';
      var iv = setInterval(function () {
        anzeige.textContent = namen[t++ % namen.length];
        if (t > 18) { clearInterval(iv); anzeige.textContent = ziel; anzeige.className = 'lb-rad fertig'; schon.push(ziel); dreh.disabled = false; }
      }, 80);
    });
    root.appendChild(anzeige);
    var r = el('div', 'lb-reihe lb-mitte'); r.appendChild(dreh); root.appendChild(r);
    root.appendChild(ohne); root.appendChild(ta);
    aktion = function () { if (!dreh.disabled) dreh.click(); };
  }
  function timer() {
    werkzeugKopf('⏱️ Timer');
    var rest = 120, laeuft = null;
    var anzeige = el('p', 'lb-uhr', '02:00');
    function zeigen() { anzeige.textContent = ('0' + Math.floor(rest / 60)).slice(-2) + ':' + ('0' + rest % 60).slice(-2); anzeige.classList.toggle('ende', rest === 0); }
    function piep() {
      try {
        var C = window.AudioContext || window.webkitAudioContext, c = new C();
        [0, 0.35, 0.7].forEach(function (t) { var o = c.createOscillator(), g = c.createGain(); o.frequency.value = 880; o.connect(g); g.connect(c.destination); g.gain.value = 0.25; o.start(c.currentTime + t); o.stop(c.currentTime + t + 0.25); });
      } catch (x) {}
    }
    function start() {
      if (laeuft) return;
      laeuft = setInterval(function () { if (S.ansicht !== 'werkzeug') { clearInterval(laeuft); return; } if (rest > 0) { rest--; zeigen(); if (rest === 0) { clearInterval(laeuft); laeuft = null; piep(); } } }, 1000);
    }
    function pause() { clearInterval(laeuft); laeuft = null; }
    root.appendChild(anzeige);
    var w = el('div', 'lb-reihe lb-mitte');
    [1, 2, 3, 5, 10].forEach(function (m) { w.appendChild(btn(m + ' min', '', function () { pause(); rest = m * 60; zeigen(); })); });
    root.appendChild(w);
    var r = el('div', 'lb-reihe lb-mitte');
    r.appendChild(btn('▶ Start', 'lb-haupt', start)); r.appendChild(btn('⏸ Pause', '', pause));
    r.appendChild(btn('↺ Zurücksetzen', '', function () { pause(); rest = 120; zeigen(); }));
    root.appendChild(r);
    aktion = function () { if (laeuft) pause(); else start(); };
  }

  // ---------------------------------------------------------------- Tastatur (Beamer-Fernbedienung)
  document.addEventListener('keydown', function (e) {
    var t = e.target && e.target.tagName;
    if (t === 'INPUT' || t === 'TEXTAREA') return;
    if (S.ansicht === 'spiel') {
      if (e.key === 'ArrowLeft' || e.key === 'PageDown') { if (S.nr < S.stunde.spiele.length - 1) spiel(S.nr + 1); e.preventDefault(); return; }
      if (e.key === 'ArrowRight' || e.key === 'PageUp') { if (S.nr > 0) spiel(S.nr - 1); e.preventDefault(); return; }
    }
    if ((e.key === ' ' || e.key === 'Enter') && aktion && (S.ansicht === 'spiel' || S.ansicht === 'werkzeug' || S.ansicht === 'live')) {
      e.preventDefault(); if (t === 'BUTTON') e.target.blur(); aktion();
    }
  });

  // ---------------------------------------------------------------- Start
  var gespeichert = ''; try { gespeichert = sessionStorage.getItem('ha_lehrer') || ''; } catch (x) {}
  if (gespeichert) {
    laden();
    api({ code: gespeichert }).then(function (j) {
      if (j && j.ok) { S.code = gespeichert; S.name = j.name; S.liste = j.liste || []; uebersicht(); } else anmelden();
    });
  } else anmelden();
})();
