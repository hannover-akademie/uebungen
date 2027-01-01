/* Hannover Sprachakademie – Wortschatztrainer
   wortschatz.html                 → Übersicht (alle Kapitel mit Fortschritt)
   wortschatz.html?kurs=a1&k=1     → Kapitel: Lernen · Üben · Prüfen
   Daten: wortschatz/<kurs>/k<N>.js (window.WS_DATA['<kurs>-<N>']) · Fortschritt nur im Browser (localStorage). */
(function () {
  'use strict';
  var CFG = window.HA_CONFIG || {};
  var WSCFG = CFG.wortschatz || {};
  var app = document.getElementById('app');
  var qs = new URLSearchParams(location.search);
  var KURS = qs.get('kurs'), KAP = qs.get('k');
  if (KURS && !/^[a-c][12]$/.test(KURS)) KURS = null;
  if (KAP && !/^\d{1,2}$/.test(KAP)) KAP = null;

  // ---------- Hilfsfunktionen ----------
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function btn(cls, text, fn) { var b = el('button', cls, text); b.type = 'button'; if (fn) b.onclick = fn; return b; }
  function arEl(tag, cls, text) { var e = el(tag, (cls ? cls + ' ' : '') + 'ar', text); e.dir = 'rtl'; return e; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function zufall(a) { return a[Math.floor(Math.random() * a.length)]; }
  function leeren(e) { if (e === app) { document.body.classList.remove('ws-im-spiel'); var l = document.querySelector('.ws-ergebnis'); if (l) l.remove(); document.body.classList.remove('ws-erg-offen'); } while (e.firstChild) e.removeChild(e.firstChild); }
  function nachOben() { window.scrollTo(0, 0); }
  var TYP = { n: ['Nomen', 'اسم'], v: ['Verb', 'فعل'], x: ['Wort', 'كلمة'], z: ['Zahl', 'عدد'], w: ['Wendung', 'عبارة'] };
  var PERS = [['ich', 'ich'], ['du', 'du'], ['er', 'er/sie'], ['Sie', 'Sie']];

  // ---------- Fortschritt (localStorage) ----------
  var KEY = 'ha_ws_v1', TAG = 86400000, IV = [0, 1, 2, 4, 7, 14];
  var S = (function () { try { var j = JSON.parse(localStorage.getItem(KEY) || '{}'); return j && typeof j === 'object' ? j : {}; } catch (e) { return {}; } })();
  S.w = S.w || {}; S.xp = S.xp || 0; S.tage = S.tage || {}; S.best = S.best || {}; S.st = S.st || {};
  if (S.ton == null) S.ton = true;
  var ansicht = null, ansichtD = null;   // 'weg' | 'uebersicht' | null (Übung, Wörterbuch …)
  window.HA_SYNC_NEU_LADEN = false;
  window.addEventListener('ha-sync', function () {
    try {
      var konto = JSON.parse(localStorage.getItem(KEY) || '{}'), m = window.HA_SYNC && window.HA_SYNC._t && window.HA_SYNC._t.mischen.ha_ws_v1;
      if (!m) return;
      var ton = S.ton; S = m(S, konto); S.w = S.w || {}; S.tage = S.tage || {}; S.best = S.best || {}; S.st = S.st || {}; S.xp = S.xp || 0; S.ton = ton;
      speichern(); obenStats();
      if (ansicht === 'weg' && ansichtD) kapitelSeite(ansichtD);
    } catch (e) {}
  });
  function speichern() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function heute(d) { d = d || new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function dKey(D) { return D.kurs + '-' + D.k; }
  function wKey(D, w) { return dKey(D) + '|' + w.de; }
  function st(D, w) { return S.w[wKey(D, w)] || { b: 0, d: 0, n: 0, ok: 0 }; }
  function xpPlus(n) { if (!n) return; S.xp += n; var h = heute(); S.tage[h] = (S.tage[h] || 0) + n; }
  function lernen(D, w, res) {
    var s = st(D, w); s.n++;
    if (res === true) { s.ok++; s.b = Math.min(5, s.b + 1); xpPlus(10); }
    else if (res === false) { s.b = s.b > 0 ? 1 : 0; xpPlus(0); }
    else xpPlus(5);
    s.d = Date.now() + IV[s.b] * TAG;
    S.w[wKey(D, w)] = s; speichern();
  }
  function serie() {
    var n = 0, d = new Date();
    if (!S.tage[heute(d)]) d.setDate(d.getDate() - 1);
    while (S.tage[heute(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function kapInfo(D) {
    var sum = 0, gel = 0, fae = 0, now = Date.now();
    D.w.forEach(function (w) { var s = st(D, w); sum += s.b; if (s.b >= 3) gel++; if (s.n > 0 && s.d <= now) fae++; });
    return { prozent: Math.round(sum / (5 * D.w.length) * 100), gelernt: gel, faellig: fae, n: D.w.length };
  }
  function obenStats() {
    var t = document.getElementById('topStats'); if (!t) return; leeren(t);
    add(t, el('span', 'ws-pill', '🔥 ' + serie()), el('span', 'ws-pill', '⭐ ' + S.xp + ' XP'));
    var tb = el('button', 'ws-pill', S.ton ? '🔔' : '🔕'); tb.type = 'button'; tb.title = 'Töne an/aus · الأصوات';
    tb.onclick = function () { S.ton = !S.ton; speichern(); obenStats(); }; t.appendChild(tb);
  }

  // ---------- Sprachausgabe ----------
  var synth = window.speechSynthesis, stimme = null;
  function stimmeWaehlen() {
    if (!synth) return;
    var vs = synth.getVoices().filter(function (v) { return /^de([-_]|$)/i.test(v.lang); });
    vs.sort(function (a, b) { return r(a) - r(b); });
    function r(v) { return (/natural|online|neural|premium|enhanced|google/i.test(v.name) ? 0 : 1) + (/de[-_]DE/i.test(v.lang) ? 0 : 0.5); }
    stimme = vs[0] || null;
  }
  if (synth) { stimmeWaehlen(); synth.onvoiceschanged = stimmeWaehlen; }
  function sprechText(t) { return String(t).replace(/\s*[\u2192\u2190\u21d2\u279c\u2794]\s*/g, ', ').replace(/\//g, ' oder ').replace(/…|\.\.\./g, '').replace(/\|/g, '').replace(/_/g, ' Unterstrich ').replace(/@/g, ' at '); }
  // Natürliche Aufnahme (assets/ton.js), sonst Gerätestimme
  function sprich(t, langsam) {
    if (window.HA_TON && HA_TON.spiele(t, { langsam: langsam, fehler: function () { geraet(t, langsam); } })) return;
    geraet(t, langsam);
  }
  function geraet(t, langsam) {
    if (!synth || !t) return;
    try {
      if (window.HA_TON) HA_TON.stopp();
      synth.cancel();
      var u = new SpeechSynthesisUtterance(sprechText(t));
      u.lang = stimme ? stimme.lang : 'de-DE'; if (stimme) u.voice = stimme;
      u.rate = langsam ? 0.6 : 0.92; synth.speak(u);
    } catch (e) {}
  }
  function audioKnopf(text, cls, langsam) {
    var b = btn('ws-audio' + (cls ? ' ' + cls : ''), langsam ? '🐢' : '🔊', function (e) { e.stopPropagation(); sprich(text, langsam); });
    b.title = langsam ? 'Langsam · ببطء' : 'Anhören · استمع'; b.setAttribute('aria-label', b.title); return b;
  }
  window.addEventListener('pagehide', function () { try { if (window.HA_TON) HA_TON.stopp(); if (synth) synth.cancel(); } catch (e) {} });

  // ---------- Töne (Web Audio, keine Dateien) ----------
  var actx = null;
  function ton(art) {
    if (!S.ton) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var noten = art === 'ok' ? [660, 880] : art === 'fast' ? [600, 600] : art === 'ende' ? [523, 659, 784, 1047] : [220, 180];
      noten.forEach(function (f, i) {
        var o = actx.createOscillator(), g = actx.createGain(), t0 = actx.currentTime + i * 0.11;
        o.type = art === 'falsch' ? 'sawtooth' : 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(art === 'falsch' ? 0.06 : 0.16, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.2);
        o.connect(g); g.connect(actx.destination); o.start(t0); o.stop(t0 + 0.22);
      });
    } catch (e) {}
  }

  // ---------- Wort-Hilfen ----------
  function artikel(w) { var m = /^(der|die|das) /.exec(w.de); return w.t === 'n' && m ? m[1] : null; }
  function nomen(w) { return artikel(w) ? w.de.slice(4) : w.de; }
  function wortEl(w, tag) {
    var e = el(tag || 'span'), a = artikel(w);
    if (a) { add(e, el('span', 'art-' + a, a + ' '), document.createTextNode(nomen(w))); } else e.textContent = w.de;
    return e;
  }
  function plText(p) { return p.replace(/^die /, ''); }
  function ohneKlammern(s) { return String(s || '').replace(/[{}]/g, ''); }
  function luecken(s) { return (String(s || '').match(/\{[^}]+\}/g) || []).map(function (x) { return x.slice(1, -1); }); }
  function sprechbar(w) { return !/…|\//.test(w.de); }
  function zusatz(w) { return w.f ? w.f : (w.pl ? 'Plural: ' + w.pl : (artikel(w) ? 'nur Singular' : '')); }

  // ---------- Antworten prüfen ----------
  function norm(s) { return String(s || '').replace(/[’`´]/g, "'").replace(/,/g, ' ').replace(/\s+/g, ' ').trim().replace(/\s*[.!?]+$/, '').trim(); }
  function fold(s) { return norm(s).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss'); }
  function lev(a, b) {
    var m = a.length, n = b.length, d = [], i, j;
    for (i = 0; i <= m; i++) d[i] = [i];
    for (j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  function pruefeText(eingabe, antworten, w) {
    var n = norm(eingabe), i;
    for (i = 0; i < antworten.length; i++) if (norm(antworten[i]) === n) return { res: true };
    for (i = 0; i < antworten.length; i++) if (fold(antworten[i]) === fold(n)) return { res: 'fast', note: 'Achten Sie auf Groß- und Kleinschreibung oder Umlaute. · انتبه إلى الحروف الكبيرة والصغيرة أو حروف Umlaut.' };
    if (w && artikel(w) && fold(nomen(w)) === fold(n)) return { res: 'fast', note: 'Den Artikel nicht vergessen! · لا تنسَ أداة التعريف!' };
    for (i = 0; i < antworten.length; i++) { var a = fold(antworten[i]); if (a.length >= 5 && lev(a, fold(n)) <= 1) return { res: 'fast', note: 'Ein kleiner Tippfehler. · خطأ إملائي بسيط.' }; }
    return { res: false };
  }

  // ---------- Ablenker ----------
  function ablenker(w, alle, n, wert) {
    var v = wert(w), gesehen = {}; gesehen[v] = 1;
    function passt(c) { return c !== w && !(w.sg && c.sg === w.sg) && c.de !== w.de && c.ar !== w.ar; }
    var gleich = shuffle(alle.filter(function (c) { return passt(c) && c.t === w.t; }));
    var andere = w.t === 'z' ? [] : shuffle(alle.filter(function (c) { return passt(c) && c.t !== w.t; }));
    var out = [];
    gleich.concat(andere).forEach(function (c) { var x = wert(c); if (out.length < n && !gesehen[x]) { gesehen[x] = 1; out.push(c); } });
    return out;
  }
  function pluralAblenker(w) {
    var b = nomen(w), richtig = plText(w.pl), uml = b.replace(/(au|a|o|u)(?=[^aouäöü]*$)/, function (x) { return x === 'au' ? 'äu' : { a: 'ä', o: 'ö', u: 'ü' }[x]; });
    var stamm = /e$/.test(b) ? b.slice(0, -1) : b;
    var kand = [b, b + 'e', b + 'en', b + 'n', b + 'er', b + 's', uml + 'e', uml + 'er', uml, stamm + 'en', stamm + 'er'];
    var seen = {}; seen[richtig] = 1;
    return shuffle(kand.filter(function (k) { if (seen[k]) return false; seen[k] = 1; return true; })).slice(0, 3).map(function (k) { return 'die ' + k; });
  }

  // ---------- Daten laden ----------
  function ladeSkript(src) {
    if (window.HA_ABO) return HA_ABO.laden(src);   // Abo: geschützte Kapitel verschlüsselt laden (sonst normales <script>)
    return new Promise(function (ok) { var s = document.createElement('script'); s.src = src; s.onload = function () { ok(true); }; s.onerror = function () { ok(false); }; document.head.appendChild(s); });
  }
  function kursInfo(id) { return (CFG.kurse || []).filter(function (k) { return k.id === id; })[0]; }

  // =====================================================================
  //  Übersicht
  // =====================================================================
  function uebersicht() {
    document.title = 'Wortschatztrainer | Hannover Sprachakademie';
    var kurse = Object.keys(WSCFG);
    // Mit ?kurs=a1 (Kreise auf der Startseite): nur dieses Niveau, keine zweite Niveauwahl
    var nurEiner = !!(KURS && WSCFG[KURS] && kursInfo(KURS));
    if (nurEiner) { kurse = [KURS]; document.title = 'Wortschatztrainer ' + KURS.toUpperCase() + ' | Hannover Sprachakademie'; }
    Promise.all(kurse.map(function (id) { return Promise.all(WSCFG[id].map(function (n) { return ladeSkript('wortschatz/' + id + '/k' + n + '.js'); })); })).then(function () {
      leeren(app); obenStats();
      var hero = add(el('section', 'ws-hero'), el('div', 'crumb'), el('h1', null, nurEiner ? 'Wortschatztrainer ' + KURS.toUpperCase() : 'Wortschatztrainer'),
        arEl('p', null, 'تدرّب على كل كلمات الدرس وتعبيراته: بطاقات تعليمية، ونطق، وأدوات التعريف، وصيغ الجمع، والكتابة، والمحادثات، واختبار في نهاية كل درس.'));
      hero.querySelector('.crumb').appendChild(el('a', null, '← Übungen & Tests')).href = 'uebungen.html';
      var gel = 0; Object.keys(S.w).forEach(function (k) { if (S.w[k].b >= 3) gel++; });
      var stats = el('div', 'ws-stats');
      [['🔥 ' + serie(), 'Tage in Folge · أيام متتالية'], ['⭐ ' + S.xp, 'XP · نقاط'], ['✅ ' + gel, 'gelernte Wörter · كلمات محفوظة'], ['📅 ' + (S.tage[heute()] || 0), 'XP heute · نقاط اليوم']].forEach(function (x) {
        add(stats, add(el('div', 'ws-stat'), el('b', null, x[0]), el('small', null, x[1])));
      });
      hero.appendChild(stats); app.appendChild(hero);

      var wie = add(el('section', 'card'), el('h2', null, 'So lernen Sie · طريقة التعلّم'));
      var ol = el('ol', 'ar'); ol.dir = 'rtl';
      ['اختر الدرس الذي تدرسه الآن.', 'اضغط «ابدأ» وامشِ في الطريق محطةً بعد محطة: تتعرّف على كلمات جديدة، ثم تحلّ تمارين قصيرة عليها.', 'في نهاية الطريق امتحان الدرس. والكلمات التي تخطئ فيها تعود إليك للمراجعة تلقائيًّا.']
        .forEach(function (t) { ol.appendChild(el('li', null, t)); });
      wie.appendChild(ol); app.appendChild(wie);

      // Kurswahl: Reiter A1 / A2 … ganz oben, damit kein Kurs unter einem anderen „verschwindet“
      var sektionen = {}, reiter = {};
      var wahl = add(el('section', 'card ws-kurswahl'), el('h2', null, 'Niveau wählen · اختر المستوى'));
      var reihe = el('div', 'ws-kurs-reiter'); wahl.appendChild(reihe);
      if (!nurEiner) app.appendChild(wahl);
      function zeigeKurs(id) {
        Object.keys(sektionen).forEach(function (k) { sektionen[k].hidden = k !== id; reiter[k].classList.toggle('aktiv', k === id); reiter[k].setAttribute('aria-pressed', k === id ? 'true' : 'false'); });
        try { history.replaceState(null, '', 'wortschatz.html?kurs=' + id); } catch (e) {}
      }
      kurse.forEach(function (id) {
        var K = kursInfo(id); if (!K) return;
        var b = el('button', 'ws-kurs-btn'); b.type = 'button';
        add(b, el('b', null, id.toUpperCase()), el('small', null, K.name + ' · ' + WSCFG[id].length + ' ' + (WSCFG[id].length === 1 ? 'Kapitel' : 'Kapitel')));
        b.addEventListener('click', function () { zeigeKurs(id); });
        reihe.appendChild(b); reiter[id] = b;
        var sec = add(el('section', 'card'), el('h2', null, K.name)); sektionen[id] = sec;
        var grid = el('div', 'ws-kap-grid');
        K.kapitel.forEach(function (c) {
          var D = window.WS_DATA && window.WS_DATA[id + '-' + c.nr], zu = !D && window.HA_ABO && HA_ABO.gesperrt('wortschatz/' + id + '/k' + c.nr + '.js');
          var a = el(D || zu ? 'a' : 'div', 'ws-kap' + (D ? '' : zu ? ' zu' : ' soon'));
          var p = D ? kapInfo(D).prozent : 0, ring = el('div', 'ws-ring'); ring.style.setProperty('--p', p);
          ring.appendChild(el('span', null, D ? p + '%' : c.nr));
          var t = el('div', 't', 'Kapitel ' + c.nr + ': ' + c.titel);
          t.appendChild(el('small', null, D ? D.w.length + ' Wörter und Wendungen · ' + D.w.length + ' كلمة وعبارة' : zu ? '🔒 mit Abo · بالاشتراك' : 'bald · قريبًا'));
          add(a, ring, t); if (D) a.href = 'wortschatz.html?kurs=' + id + '&k=' + c.nr; else if (zu) a.href = 'konto.html#abo';
          grid.appendChild(a);
        });
        sec.appendChild(grid); app.appendChild(sec);
      });
      var ids = Object.keys(sektionen);
      if (ids.length) zeigeKurs(KURS && sektionen[KURS] ? KURS : ids[0]);
    });
  }

  // =====================================================================
  //  Kapitel-Startseite
  // =====================================================================
  var auswahl = null;   // gewählte Themen (Indizes)
  function pool(D) { return D.w.filter(function (w) { return auswahl[w.g]; }); }
  function sitzWoerter(liste, n, D) {
    var now = Date.now();
    return shuffle(liste).sort(function (a, b) {
      var sa = st(D, a), sb = st(D, b);
      var fa = sa.n > 0 && sa.d <= now ? 0 : 1, fb = sb.n > 0 && sb.d <= now ? 0 : 1;
      return (sa.b - sb.b) || (fa - fb);
    }).slice(0, n);
  }

  // ---------- Lernweg: jedes Thema = 1–3 kurze Stationen (höchstens 7 Wörter) ----------
  var GROESSE = 8;
  function stationen(D) {
    var out = [];
    function teilen(ws, g, titel, ar) {
      if (!ws.length) return;
      var teile = Math.ceil(ws.length / GROESSE), pro = Math.ceil(ws.length / teile);
      for (var t = 0; t < teile; t++) out.push({ key: dKey(D) + '#' + g + '.' + t, g: g, teil: t, teile: teile, titel: titel, ar: ar, ws: ws.slice(t * pro, (t + 1) * pro) });
    }
    D.gruppen.forEach(function (g, gi) { teilen(D.w.filter(function (w) { return w.g === gi; }), gi, g.de, g.ar); });
    teilen(D.w.filter(function (w) { return !(w.g >= 0 && w.g < D.gruppen.length); }), 'x', 'Weitere Wörter', 'كلمات أخرى');
    out = out.concat(satzStationen(D));
    out.forEach(function (s, i) { s.nr = i + 1; s.i = i; });
    return out;
  }
  function stErg(s) { return S.st[s.key]; }
  function sterneVon(pz) { return pz == null ? 0 : pz >= 90 ? 3 : pz >= 70 ? 2 : 1; }

  // Eine Station: neue Wörter kennenlernen → erkennen → Paare → selbst finden / schreiben
  function stationItems(D, s) {
    var W = s.ws, items = [], neu = W.filter(function (w) { return st(D, w).n === 0; });
    neu.forEach(function (w) { items.push({ typ: 'neu', w: w }); });
    shuffle(W).forEach(function (w) { items.push(aufgBedeutung(D, w)); });
    var pw = paarWoerter(W, D); if (pw.length >= 3) items.push({ typ: 'paare', ws: pw });
    shuffle(W).forEach(function (w) {
      if (neu.indexOf(w) >= 0) items.push(artikel(w) && Math.random() < 0.5 ? { typ: 'artikel', w: w } : aufgDeutsch(D, w));
      else if (luecken(w.s).length === 1 && Math.random() < 0.5) items.push(aufgLuecke(w));
      else if (sprechbar(w)) items.push(Math.random() < 0.5 ? aufgHoeren(w) : aufgSchreiben(D, w));
      else items.push(aufgDeutsch(D, w));
    });
    return items;
  }
  function stationStart(D, SS, s) {
    sitzung(D, 'Station ' + s.nr + ' · ' + s.titel, s.satz ? satzItems(D, s) : stationItems(D, s), { station: s, stationen: SS, neu: function () { stationStart(D, SS, s); } });
  }

  function kapitelSeite(D, erg) {
    leeren(app); obenStats(); document.onkeydown = null; window.onresize = null; ansicht = 'weg'; ansichtD = D;
    if (!erg) nachOben();
    var K = kursInfo(D.kurs) || { name: D.kurs.toUpperCase() };
    document.title = 'Wortschatz Kapitel ' + D.k + ': ' + D.titel + ' – ' + K.name + ' | Hannover Sprachakademie';
    auswahl = {}; D.gruppen.forEach(function (g, i) { auswahl[i] = true; });
    var I = kapInfo(D), SS = stationen(D), M = modi(D, D.w);
    var fertigN = SS.filter(function (s) { return stErg(s) != null; }).length;
    var akt = SS.filter(function (s) { return stErg(s) == null; })[0] || null;
    var best = (S.pruef || {})[dKey(D)] ? S.pruef[dKey(D)].best : null;

    // ----- Kopf: wie weit bin ich, und ein großer Knopf zum Weitermachen -----
    var hero = el('section', 'ws-hero ws-kap-hero'), cr = el('div', 'crumb');
    var a1 = el('a', null, 'Wortschatztrainer ' + D.kurs.toUpperCase()); a1.href = 'wortschatz.html?kurs=' + D.kurs;
    add(cr, a1, document.createTextNode(' › ' + K.name));
    var ring = el('div', 'ws-ring gross'); ring.style.setProperty('--p', Math.round(fertigN / SS.length * 100));
    ring.appendChild(add(el('span'), el('b', null, fertigN + '/' + SS.length), el('small', null, 'Stationen · محطات')));
    var text = add(el('div', 'ws-kh-text'), cr, el('h1', null, 'Kapitel ' + D.k + ': ' + D.titel),
      arEl('p', null, akt ? 'امشِ في الطريق محطةً بعد محطة: كلمات جديدة، ثم تمارين قصيرة وممتعة.' : 'أنهيت كل المحطات! جرّب الآن امتحان الدرس.'));
    add(hero, add(el('div', 'ws-kh-oben'), text, ring));
    var chips = el('div', 'ws-kh-chips');
    [['✅', I.gelernt + '/' + I.n, 'gelernt · محفوظة'], ['🔁', I.faellig, 'fällig · للمراجعة'], ['🏆', best != null ? best + '%' : '–', 'Prüfung · الامتحان']].forEach(function (x) {
      add(chips, add(el('span', 'ws-kh-chip'), document.createTextNode(x[0] + ' '), el('b', null, String(x[1])), document.createTextNode(' ' + x[2])));
    });
    hero.appendChild(chips);
    var los = el('div', 'ws-kh-los');
    los.appendChild(btn('ws-los', akt ? '▶  ' + (fertigN ? 'Weiter · تابِع' : 'Start · ابدأ') + ' – Station ' + akt.nr : '🏆  Kapitelprüfung · امتحان الدرس', function () { if (akt) stationStart(D, SS, akt); else M.pruefung.start(); }));
    if (I.faellig) los.appendChild(btn('ws-los2', '🔁 Wiederholen · راجِع ' + I.faellig, M.wiederholen.start));
    hero.appendChild(los);
    app.appendChild(hero);

    // ----- Der Weg als U-Bahn-Netz: jedes Thema eine Linie (U1, U2 …), jede Station ein Halt -----
    var FARBEN = ['#1d6fd8', '#16a34a', '#e8730c', '#7c3aed', '#db2777', '#0d9488', '#b45309', '#475569', '#dc2626', '#2563eb'];
    var weg = el('section', 'ws-netz'); weg.dir = 'rtl'; weg.setAttribute('aria-label', 'Lernweg · طريق الدرس');
    var knoten = [], linieEl = null, halte = null, themaNr = 0;
    function wortVorschau(s) { if (s.satz) return s.vorschau; return s.ws.slice(0, 3).map(function (w) { return w.de; }).join(' · ') + (s.ws.length > 3 ? ' …' : ''); }
    SS.forEach(function (s, i) {
      if (!linieEl || s.g !== SS[i - 1].g) {
        themaNr++;
        var farbe = FARBEN[(themaNr - 1) % FARBEN.length];
        linieEl = el('div', 'ws-linie'); linieEl.style.setProperty('--c', farbe);
        var schild = add(el('div', 'ws-schild'), el('span', 'u', s.satz ? '✍️' : 'U' + themaNr), add(el('span', 'tt'), el('b', null, s.satz ? 'Schreiben: Sätze bilden' : s.titel), el('small', null, s.satz ? 'الكتابة: تكوين الجمل' : s.ar)));
        schild.querySelector('b').dir = 'ltr';
        halte = el('div', 'ws-halte');
        add(linieEl, schild, halte); weg.appendChild(linieEl);
      }
      var erg = stErg(s), zust = erg != null ? 'fertig' : s === akt ? 'aktuell' : 'offen';
      var naechste = SS[i + 1], erster = i === 0 || SS[i - 1].g !== s.g, letzter = !naechste || naechste.g !== s.g;
      var b = btn('ws-halt ' + zust + (erster ? ' erster' : '') + (letzter ? ' letzter' : ''), null, function () { stationStart(D, SS, s); });
      b.setAttribute('aria-label', 'Station ' + s.nr + ': ' + s.titel + (s.satz ? '' : ' · ' + s.ws.length + ' Wörter'));
      var t = el('span', 'tt');
      if (zust === 'aktuell') t.appendChild(el('span', 'hier', '🚋 Sie sind hier · أنت هنا'));
      add(t, el('b', null, 'Station ' + s.nr + ' · المحطة ' + s.nr));
      var vor = el('small', null, wortVorschau(s)); vor.dir = 'ltr'; t.appendChild(vor);
      add(b, el('span', 'punkt'), t);
      if (zust === 'fertig') { var st = el('span', 'stand'), n = sterneVon(erg), x = '✓ '; for (var k = 0; k < 3; k++) x += k < n ? '★' : '☆'; st.textContent = x; b.appendChild(st); }
      else if (zust === 'aktuell') b.appendChild(el('span', 'ws-los klein', '▶ Start · ابدأ'));
      else b.appendChild(el('span', 'anz', s.satz ? s.anz : s.ws.length + ' Wörter · كلمات'));
      halte.appendChild(b); knoten.push(b);
    });
    var ziel = btn('ws-endstation', null, M.pruefung.start);
    add(ziel, el('span', 'ic', '🏆'), add(el('span', 'tt'), el('b', null, 'Endstation: Kapitelprüfung'), el('small', null, 'المحطة الأخيرة: امتحان الدرس')), el('span', 'pf', '‹'));
    weg.appendChild(ziel);
    app.appendChild(weg);
    if (erg) {
      var fertigK = knoten[erg.station.i]; if (fertigK) fertigK.classList.add('gerade');
      var n = sterneVon(erg.pz), st3 = '';
      for (var z = 0; z < 3; z++) st3 += z < n ? '★' : '☆';
      var leiste = el('div', 'ws-ergebnis'); leiste.setAttribute('role', 'status');
      var txt = add(el('div', 'txt'), el('b', null, '✓ Station ' + erg.station.nr + ' · ' + erg.pz + ' %  ' + st3),
        arEl('small', null, 'أحسنت! أنهيت المحطة ' + erg.station.nr + (erg.xp > 0 ? ' (+' + erg.xp + ' XP)' : '') + (erg.fehler ? '. الكلمات التي أخطأت فيها (' + erg.fehler + ') تعود إليك للمراجعة.' : '.')));
      var nxt = akt ? btn('ws-los', '▶  Station ' + akt.nr, function () { leiste.remove(); stationStart(D, SS, akt); }) : btn('ws-los', '🏆  Prüfung · الامتحان', function () { leiste.remove(); M.pruefung.start(); });
      add(leiste, txt, btn('ws-ergebnis-x', '✕', function () { leiste.remove(); document.body.classList.remove('ws-erg-offen'); }), nxt);
      document.body.appendChild(leiste); document.body.classList.add('ws-erg-offen');
      if (erg.pz >= 80) konfetti();
    }
    if (akt && (fertigN || erg)) setTimeout(function () { var k = knoten[akt.i]; if (k && k.scrollIntoView) k.scrollIntoView({ block: 'center', behavior: erg ? 'smooth' : 'auto' }); }, erg ? 500 : 350);

    // ----- Mehr: Wörterbuch, Sprechen, alle Übungsarten -----
    var mehr = add(el('section', 'ws-mehr'), add(el('div', 'ws-sec-titel'), el('h2', null, 'Mehr üben · تدريب إضافي')));
    var reihe = el('div', 'ws-mehr-reihe');
    function mehrKnopf(m, de, ar) { if (!m.anzahl) return null; var b = btn('ws-mehr-btn', null, m.start); add(b, el('span', 'ic', m.ic), add(el('span'), el('strong', null, de), arEl('small', null, ar))); return b; }
    add(reihe,
      mehrKnopf(M.liste, 'Alle Wörter des Kapitels', 'قاموس الدرس: كل الكلمات بالصوت والمعنى'),
      mehrKnopf(M.karten, 'Karteikarten', 'بطاقات: اقلب البطاقة واختبر ذاكرتك'),
      mehrKnopf(M.gespraeche, 'Rollenspiele', 'محادثات كاملة: استمع ثم العب دورك'),
      mehrKnopf(M.fragen, 'Sprechkarten', 'كوّن سؤالًا وأجب عنه مثل امتحان المحادثة'),
      mehrKnopf(M.test, 'Schnelltest', 'اختبار سريع: 20 سؤالًا من كل الدرس'));
    mehr.appendChild(reihe);
    var frei = add(el('details', 'ws-frei'), el('summary', null, '🎮 Alle Übungsarten einzeln · كل أنواع التمارين'));
    var g = el('div', 'ws-modi');
    ['bedeutung', 'deutsch', 'artikel', 'plural', 'hoeren', 'schreiben', 'luecke', 'konj', 'satzbau', 'dialog', 'paare'].forEach(function (k) {
      var m = M[k]; if (!m.anzahl) return;
      var b = btn('ws-modus', null, m.start);
      add(b, el('span', 'ic', m.ic), add(el('span'), el('strong', null, m.de), arEl('div', null, m.ar)), el('span', 'badge', String(m.anzahl)));
      g.appendChild(b);
    });
    frei.appendChild(g); mehr.appendChild(frei);
    app.appendChild(mehr);
    app.appendChild(el('p', 'ws-quelle', 'Quelle: ' + (K.name || ('Netzwerk neu ' + D.kurs.toUpperCase())) + ', Kapitel ' + D.k + ' – ' + (D.quelle || '') + '. Übersetzungen und Beispielsätze: Hannover Sprachakademie.'));
  }

  // =====================================================================
  //  Übungsarten
  // =====================================================================
  function satzListe(D, P) {
    var out = [], seen = {};
    function neu(de, ar) {
      de = String(de || '').trim();
      if (!de || seen[de] || /[0-9–…\/@_]/.test(de) || /[.!?]\s/.test(de) || / und | oder /.test(de) || de.split(' ').length < 3) return;
      seen[de] = 1; out.push({ de: de, ar: ar });
    }
    P.forEach(function (w) { if (w.s && luecken(w.s).length) neu(ohneKlammern(w.s), w.sa); if (w.t === 'w') neu(w.de, w.ar); });
    (D.dialog || []).forEach(function (x) { neu(x.q, x.qa); neu(x.r, x.ra); });
    return out;
  }
  function verbItems(P) { var out = []; P.forEach(function (w) { if (w.konj) PERS.forEach(function (p) { out.push({ w: w, p: p }); }); }); return out; }

  function modi(D, P) {
    var nom = P.filter(artikel), pl = nom.filter(function (w) { return w.pl; }), sp = P.filter(sprechbar);
    var lue = P.filter(function (w) { return luecken(w.s).length === 1; });
    var vb = verbItems(P), saetze = satzListe(D, P), dlg = D.dialog || [];
    var now = Date.now(), faellig = D.w.filter(function (w) { var s = st(D, w); return s.n > 0 && s.d <= now; });
    function los(titel, items, opt) { var o = opt || {}; o.neu = function () { var x = items(); if (x.length) sitzung(D, titel, x, o); }; return o.neu; }
    return {
      karten: { ic: '🃏', de: 'Karteikarten', ar: 'بطاقات تعليمية: الكلمة والنطق والمعنى ومثال', anzahl: P.length, start: los('Karteikarten', function () { return sitzWoerter(P, 12, D).map(function (w) { return { typ: 'karte', w: w }; }); }, { karten: true }) },
      liste: { ic: '📖', de: 'Wörterbuch des Kapitels: alle Wörter und Redemittel', ar: 'المرجع: كل كلمات الدرس وتعبيراته مع النطق والمعنى والأمثلة. اقرأه واستمع إليه قبل التمارين.', anzahl: D.w.length, start: function () { woerterbuch(D); } },
      pruefung: { ic: '🎓', de: 'Kapitelprüfung: alle ' + D.w.length + ' Wörter und Wendungen · 8 Teile', ar: 'امتحان شامل على نمط الامتحانات الدولية يغطي كل كلمات الدرس وتعبيراته، بتقدير ونتيجة لكل جزء', anzahl: D.w.length, start: function () { pruefung(D); } },
      wiederholen: { ic: '🔁', de: 'Wiederholen (' + faellig.length + ' fällig)', ar: 'راجِع الكلمات التي حان وقت مراجعتها', anzahl: faellig.length, cls: 'faellig', start: los('Wiederholen', function () { return sitzWoerter(faellig, 12, D).map(function (w, i) { return i % 2 && sprechbar(w) ? aufgSchreiben(D, w) : aufgDeutsch(D, w); }); }) },
      bedeutung: { ic: '🎯', de: 'Was bedeutet das?', ar: 'اختر المعنى العربي للكلمة الألمانية', anzahl: P.length, start: los('Was bedeutet das?', function () { return sitzWoerter(P, 10, D).map(function (w) { return aufgBedeutung(D, w); }); }) },
      deutsch: { ic: '🔤', de: 'Wie heißt das auf Deutsch?', ar: 'اختر الكلمة الألمانية للمعنى العربي', anzahl: P.length, start: los('Auf Deutsch', function () { return sitzWoerter(P, 10, D).map(function (w) { return aufgDeutsch(D, w); }); }) },
      artikel: { ic: '🎨', de: 'der, die oder das?', ar: 'تدريب على أدوات التعريف مع ألوانها', anzahl: nom.length, start: los('der, die, das', function () { return sitzWoerter(nom, 10, D).map(function (w) { return { typ: 'artikel', w: w }; }); }) },
      plural: { ic: '👥', de: 'Plural', ar: 'اختر صيغة الجمع الصحيحة', anzahl: pl.length, start: los('Plural', function () { return sitzWoerter(pl, 10, D).map(function (w) { return aufgPlural(w); }); }) },
      hoeren: { ic: '🎧', de: 'Hören und schreiben', ar: 'استمع إلى الكلمة واكتبها (إملاء)', anzahl: sp.length, start: los('Hören und schreiben', function () { return sitzWoerter(sp, 10, D).map(function (w) { return aufgHoeren(w); }); }) },
      schreiben: { ic: '✍️', de: 'Schreiben', ar: 'اقرأ المعنى العربي واكتب الكلمة الألمانية', anzahl: sp.length, start: los('Schreiben', function () { return sitzWoerter(sp, 10, D).map(function (w) { return aufgSchreiben(D, w); }); }) },
      luecke: { ic: '🧩', de: 'Lückensätze', ar: 'أكمل الجملة بالكلمة الناقصة', anzahl: lue.length, start: los('Lückensätze', function () { return sitzWoerter(lue, 10, D).map(function (w) { return aufgLuecke(w); }); }) },
      konj: { ic: '🔧', de: 'Verben konjugieren', ar: 'صرّف الأفعال مع الضمائر', anzahl: vb.length, start: los('Verben konjugieren', function () { return shuffle(vb).slice(0, 10).map(function (x) { return aufgKonj(x.w, x.p); }); }) },
      satzbau: { ic: '🧱', de: 'Sätze bauen', ar: 'رتّب الكلمات لتكوين جملة صحيحة', anzahl: saetze.length, start: los('Sätze bauen', function () { return shuffle(saetze).slice(0, 8).map(function (x) { return { typ: 'ordnen', satz: x }; }); }) },
      gespraeche: { ic: '🎭', de: 'Rollenspiele: ganze Gespräche hören, mitspielen, frei sprechen', ar: 'محادثات كاملة من الحياة اليومية: استمع، ثم العب دورك، ثم تكلّم بنفسك وبدّل الدور', anzahl: (D.gespraeche || []).length, start: function () { gespraecheSeite(D); } },
      fragen: { ic: '🗣️', de: 'Sprechkarten: Fragen stellen und antworten', ar: 'بطاقات المحادثة: كوّن سؤالًا من كلمة، ثم أجب عن نفسك (مثل امتحان المحادثة)', anzahl: (D.fragen || []).length, start: function () { sprechkarten(D); } },
      dialog: { ic: '💬', de: 'Dialoge: Was passt?', ar: 'اختر الرد المناسب في المحادثة', anzahl: dlg.length, start: los('Dialoge', function () { return shuffle(dlg).slice(0, 10).map(function (x) { return aufgDialog(D, x); }); }) },
      paare: { ic: '⚡', de: 'Wortpaare', ar: 'لعبة: صِل كل كلمة بمعناها بسرعة', anzahl: P.length >= 5 ? P.length : 0, start: los('Wortpaare', function () { return [0, 1, 2].map(function () { return { typ: 'paare', ws: paarWoerter(P, D) }; }); }) },
      test: { ic: '⏱️', de: 'Schnelltest (20 Fragen)', ar: 'اختبار سريع من 20 سؤالًا مختلطًا', anzahl: D.w.length, start: los('Kapiteltest', function () { return testItems(D); }, { test: true }) }
    };
  }
  function paarWoerter(P, D) {
    var out = [], sgs = {}, ars = {};
    sitzWoerter(P, P.length, D).forEach(function (w) { if (out.length < 5 && !(w.sg && sgs[w.sg]) && !ars[w.ar]) { out.push(w); if (w.sg) sgs[w.sg] = 1; ars[w.ar] = 1; } });
    return out;
  }
  function testItems(D) {
    var A = D.w, nom = A.filter(artikel), lue = A.filter(function (w) { return luecken(w.s).length === 1; }), sp = A.filter(sprechbar);
    var benutzt = {}, items = [];
    function nimm(liste, n, f) { shuffle(liste).filter(function (w) { return !benutzt[w.de]; }).slice(0, n).forEach(function (w) { benutzt[w.de] = 1; items.push(f(w)); }); }
    nimm(A, 5, function (w) { return aufgBedeutung(D, w); });
    nimm(A, 4, function (w) { return aufgDeutsch(D, w); });
    nimm(nom, 3, function (w) { return { typ: 'artikel', w: w }; });
    nimm(lue, 3, function (w) { return aufgLuecke(w); });
    nimm(sp, 2, function (w) { return aufgHoeren(w); });
    shuffle(D.dialog || []).slice(0, 20 - items.length).forEach(function (x) { items.push(aufgDialog(D, x)); });
    nimm(A, 20 - items.length, function (w) { return aufgDeutsch(D, w); });
    return shuffle(items).slice(0, 20);
  }

  // Aufgaben-Objekte
  function aufgBedeutung(D, w) {
    var opts = [{ t: w.ar, ar: true, ok: true }].concat(ablenker(w, D.w, 3, function (c) { return c.ar; }).map(function (c) { return { t: c.ar, ar: true }; }));
    return { typ: 'mc', w: w, anw: 'Was bedeutet das?', anwAr: 'ما معنى هذه الكلمة؟', frageW: w, audio: w.de, opts: opts };
  }
  function aufgDeutsch(D, w) {
    var opts = [{ t: w.de, ok: true, w: w }].concat(ablenker(w, D.w, 3, function (c) { return c.de; }).map(function (c) { return { t: c.de, w: c }; }));
    return { typ: 'mc', w: w, anw: 'Wie heißt das auf Deutsch?', anwAr: 'ما الكلمة الألمانية المناسبة؟', frageAr: w.ar, opts: opts };
  }
  function aufgPlural(w) {
    var opts = [{ t: w.pl, ok: true }].concat(pluralAblenker(w).map(function (t) { return { t: t }; }));
    return { typ: 'mc', w: w, anw: 'Wie heißt der Plural?', anwAr: 'ما صيغة الجمع؟', frageW: w, frageSub: w.ar, audio: w.de, opts: opts, loesung: w.pl };
  }
  function aufgSchreiben(D, w) {
    return { typ: 'tippen', w: w, anw: 'Schreiben Sie auf Deutsch' + (artikel(w) ? ' (mit Artikel).' : '.'), anwAr: artikel(w) ? 'اكتب الكلمة بالألمانية مع أداة التعريف.' : 'اكتب الكلمة أو العبارة بالألمانية.', frageAr: w.ar, antworten: [w.de].concat(w.alt || []), tipp: w.de };
  }
  function aufgHoeren(w) {
    return { typ: 'tippen', w: w, hoeren: true, anw: 'Hören Sie und schreiben Sie' + (artikel(w) ? ' (mit Artikel).' : '.'), anwAr: 'استمع واكتب ما تسمعه' + (artikel(w) ? ' مع أداة التعريف.' : '.'), audio: w.de, antworten: [w.de].concat(w.alt || []), tipp: w.de };
  }
  function aufgLuecke(w) {
    var l = luecken(w.s)[0];
    return { typ: 'tippen', w: w, anw: 'Ergänzen Sie das fehlende Wort.', anwAr: 'أكمل الكلمة الناقصة.', satz: w.s, satzAr: w.sa, antworten: [l], tipp: l, loesung: ohneKlammern(w.s) };
  }
  function aufgKonj(w, p) {
    var f = w.konj[p[0]];
    return { typ: 'tippen', w: w, konj: true, anw: 'Ergänzen Sie die Verbform.', anwAr: 'اكتب الفعل في الصيغة الصحيحة.', person: p[1], infinitiv: w.de, frageSub: w.ar, antworten: [f], tipp: f, loesung: p[1] + ' ' + f };
  }
  function aufgDialog(D, x) {
    var seen = {}; seen[x.r] = 1;
    var andere = shuffle((D.dialog || []).filter(function (y) { return y.k !== x.k; })).filter(function (y) { if (seen[y.r]) return false; seen[y.r] = 1; return true; }).slice(0, 3);
    var opts = [{ t: x.r, ok: true }].concat(andere.map(function (y) { return { t: y.r }; }));
    return { typ: 'mc', dialog: x, anw: 'Was passt? Wählen Sie die Antwort.', anwAr: 'اختر الرد المناسب.', frageText: x.q, frageSub: x.qa, audio: x.q, opts: opts, loesung: x.r, loesungAr: x.ra };
  }

  // =====================================================================
  //  Sitzung
  // =====================================================================
  function sitzung(D, titel, items, opt) {
    leeren(app); nachOben(); obenStats(); document.body.classList.add('ws-im-spiel'); ansicht = null;
    var queue = items.slice(), pos = 0, erste = items.length, wertung = [], fehler = [], wiederholt = {}, start = Date.now(), xp0 = S.xp, combo = 0;
    window.onresize = null;
    var box = el('div', 'ws-sitzung');
    if (opt.station) box.appendChild(add(el('div', 'ws-s-titel'), el('span', null, titel), arEl('small', null, opt.station.ar)));
    var kopf = el('div', 'ws-s-kopf'), bar = el('div', 'ws-bar'), bi = el('i'), zahl = el('span', 'ws-s-zahl');
    bar.appendChild(bi);
    var comboEl = el('span', 'ws-combo'); comboEl.hidden = true;
    add(kopf, btn('ws-x', '✕', function () { if (pos === 0 || confirm('Übung beenden? · هل تريد إنهاء التمرين؟')) kapitelSeite(D); }), bar, comboEl, zahl);
    function zeigeCombo() {
      comboEl.hidden = combo < 3; if (combo < 3) return;
      comboEl.textContent = '🔥 ' + combo; comboEl.classList.remove('pop'); void comboEl.offsetWidth; comboEl.classList.add('pop');
    }
    function xpFlug(t) { var f = el('span', 'ws-xpflug', t); kopf.appendChild(f); setTimeout(function () { f.remove(); }, 1000); }
    var buehne = el('div');
    add(box, kopf, buehne); app.appendChild(box);
    var tasten = null;
    document.onkeydown = function (e) { if (tasten) tasten(e); };

    function fortschritt() { bi.style.width = Math.round(pos / queue.length * 100) + '%'; zahl.textContent = Math.min(pos + 1, queue.length) + '/' + queue.length; }
    function weiter() {
      if (pos >= queue.length) return ende();
      fortschritt(); leeren(buehne); tasten = null;
      var it = queue[pos]; INTERN.it = it;
      var r = RENDER[it.typ](it, D, function (res, info) { fertig(it, res, info || {}); }, function (f) { tasten = f; });
      r.classList.add('typ-' + (it.hoeren ? 'hoeren' : it.typ));
      buehne.appendChild(r);
      var inp = r.querySelector('input'); if (inp) setTimeout(function () { inp.focus(); }, 60);
    }
    function fertig(it, res, info) {
      if (info.neu) { pos++; return weiter(); }
      var erstversuch = !it._wdh;
      if (erstversuch && !opt.karten) { combo = res === true ? combo + 1 : 0; zeigeCombo(); }
      if (res === true && !opt.karten) xpFlug('+10 XP');
      if (erstversuch) wertung.push(res === true ? 1 : res === 'fast' ? 0.5 : 0);
      if (it.w && it.typ !== 'paare') lernen(D, it.w, res);
      if (res === false && erstversuch) fehler.push(it);
      if (res === false && !opt.test && !it._wdh && !wiederholt[pos]) { wiederholt[pos] = 1; var k = {}; for (var x in it) k[x] = it[x]; k._wdh = true; queue.push(k); }
      obenStats();
      if (info.ohneRueck) { pos++; return weiter(); }
      ton(res === true ? 'ok' : res === 'fast' ? 'fast' : 'falsch');
      buehne.firstChild.appendChild(rueckmeldung(it, res, info, function () { pos++; weiter(); }));
      var w = buehne.querySelector('.ws-weiter'); if (w) w.focus({ preventScroll: true });
      if (w && w.scrollIntoView) w.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      tasten = function (e) { if (e.key === 'Enter') { e.preventDefault(); pos++; weiter(); } };
    }
    function ende() {
      tasten = null; document.onkeydown = null; bi.style.width = '100%'; zahl.textContent = '';
      var sum = wertung.reduce(function (a, b) { return a + b; }, 0), pz = wertung.length ? Math.round(sum / wertung.length * 100) : 0;
      if (opt.test) { var alt = S.best[dKey(D)]; if (alt == null || pz > alt) S.best[dKey(D)] = pz; xpPlus(pz >= 90 ? 50 : pz >= 75 ? 25 : 0); speichern(); }
      var erstmals = false;
      if (opt.station) { var sk = opt.station.key; erstmals = S.st[sk] == null; if (erstmals || pz > S.st[sk]) S.st[sk] = pz; if (erstmals) xpPlus(20); speichern();
        var fw0 = {}; fehler.forEach(function (f) { if (f.w) fw0[f.w.de] = 1; });
        ton('ende'); return kapitelSeite(D, { station: opt.station, pz: pz, xp: S.xp - xp0, erstmals: erstmals, fehler: Object.keys(fw0).length });
      }
      obenStats(); leeren(buehne); ton('ende');
      var e = el('div', 'ws-ende');
      var sterne = pz >= 90 ? 3 : pz >= 70 ? 2 : pz >= 50 ? 1 : 0, sd = el('div', 'ws-sterne');
      for (var i = 0; i < 3; i++) sd.appendChild(el('span', i < sterne ? '' : 'aus', '⭐'));
      var lob = pz >= 90 ? ['Ausgezeichnet!', 'ممتاز!'] : pz >= 70 ? ['Sehr gut!', 'جيد جدًّا!'] : pz >= 50 ? ['Gut gemacht!', 'أحسنت، واصل التدريب!'] : ['Weiter üben!', 'تدرّب أكثر وستتحسّن!'];
      if (opt.station) lob = [(erstmals ? 'Station ' + opt.station.nr + ' geschafft! ' : '') + lob[0], (erstmals ? 'أنهيت المحطة ' + opt.station.nr + '! ' : '') + lob[1]];
      add(e, sd, el('div', 'prozent', opt.karten ? '✓' : pz + ' %'), el('h2', null, opt.karten ? 'Karten fertig!' : lob[0]), arEl('p', null, opt.karten ? 'أنهيت البطاقات. تدرّب الآن بالتمارين.' : lob[1]));
      var sec = Math.round((Date.now() - start) / 1000);
      var es = el('div', 'ws-ende-stats');
      [[opt.karten ? items.length : wertung.filter(function (x) { return x === 1; }).length + '/' + wertung.length, opt.karten ? 'Karten · بطاقات' : 'richtig · صحيح'], ['+' + (S.xp - xp0), 'XP'], [Math.floor(sec / 60) + ':' + ('0' + sec % 60).slice(-2), 'Zeit · الوقت']]
        .forEach(function (x) { add(es, add(el('div'), el('b', null, String(x[0])), el('small', null, x[1]))); });
      e.appendChild(es);
      if (opt.test) e.appendChild(el('p', 'ws-mini', 'Bestes Ergebnis in diesem Kapitel: ' + S.best[dKey(D)] + ' % · أفضل نتيجة لك في هذا الدرس'));
      var fw = fehler.filter(function (f) { return f.w; });
      if (fw.length) {
        e.appendChild(el('p', 'ws-anw', 'Diese Wörter üben Sie noch einmal: · راجِع هذه الكلمات:'));
        var ul = el('ul', 'ws-fehlerliste'), seen = {};
        fw.forEach(function (f) { if (seen[f.w.de]) return; seen[f.w.de] = 1; var li = el('li'); add(li, add(el('span'), audioKnopf(f.w.de, 'klein'), document.createTextNode(' '), wortEl(f.w, 'b')), arEl('span', null, f.w.ar)); ul.appendChild(li); });
        e.appendChild(ul);
      }
      var bt = el('div', 'ws-ende-btns');
      if (opt.station) {
        var nx = opt.stationen[opt.station.i + 1];
        add(bt, btn('ws-los', nx ? '▶  Nächste Station · المحطة التالية' : '🏆  Kapitelprüfung · امتحان الدرس', function () { if (nx) stationStart(D, opt.stationen, nx); else modi(D, D.w).pruefung.start(); }),
          btn('btn ws-btn2', 'Zum Lernweg · إلى الطريق', function () { kapitelSeite(D); }), btn('small-btn', '↻ Noch einmal · أعِد المحطة', opt.neu));
      } else add(bt, opt.neu ? btn('btn', 'Noch einmal · مرة أخرى', opt.neu) : null, btn('btn ws-btn2', 'Zum Kapitel · إلى الدرس', function () { kapitelSeite(D); }));
      e.appendChild(bt); buehne.appendChild(e);
      if (pz >= 80 || opt.karten) konfetti();
    }
    weiter();
  }

  function rueckmeldung(it, res, info, weiter) {
    var r = el('div', 'ws-rueck ' + (res === true ? 'ok' : res === 'fast' ? 'fast' : 'falsch'));
    var titel = res === true ? zufall([['Richtig!', 'أحسنت!'], ['Super!', 'رائع!'], ['Sehr gut!', 'ممتاز!'], ['Genau!', 'بالضبط!']]) : res === 'fast' ? ['Fast richtig!', 'قريب جدًّا!'] : ['Leider falsch.', 'إجابة غير صحيحة.'];
    r.appendChild(el('p', 'titel', titel[0] + ' · ' + titel[1]));
    if (info.note) r.appendChild(el('p', 'ws-mini', info.note));
    if (it.satzS) return satzRueck(r, it, res, info, weiter);
    var w = it.w, l = el('div', 'loes');
    if (res !== true) l.appendChild(el('span', 'ws-mini', 'Richtig ist: '));
    if (it.loesung) { add(l, audioKnopf(it.loesung, 'klein'), el('span', null, it.loesung)); }
    else if (w) { add(l, audioKnopf(w.de, 'klein'), wortEl(w)); }
    if (it.typ === 'ordnen') { l = el('div', 'loes'); if (res !== true) l.appendChild(el('span', 'ws-mini', 'Richtig ist: ')); add(l, audioKnopf(it.satz.de, 'klein'), el('span', null, it.satz.de)); }
    if (it.typ !== 'paare') r.appendChild(l);
    if (it.loesungAr) r.appendChild(arEl('p', null, it.loesungAr));
    else if (it.typ === 'ordnen' && it.satz.ar) r.appendChild(arEl('p', null, it.satz.ar));
    else if (w && it.typ !== 'paare') {
      r.appendChild(arEl('p', null, w.ar));
      if (zusatz(w) && it.typ !== 'konj') r.appendChild(el('div', 'ws-mini', zusatz(w)));
      if (w.s && it.typ !== 'tippen') { var b = el('div', 'bsp'); add(b, el('span', null, '„' + ohneKlammern(w.s) + '“ ')); r.appendChild(b); if (w.sa) r.appendChild(arEl('p', 'ws-mini', w.sa)); }
    }
    if (info.text) r.appendChild(el('p', null, info.text));
    var wb = btn('btn ws-weiter', 'Weiter · التالي ↵', weiter);
    r.appendChild(wb);
    if (res !== true && it.w && it.typ !== 'paare' && it.typ !== 'konj') sprich(it.loesung || it.w.de);
    return r;
  }

  function konfetti() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var k = el('div', 'ws-konfetti'), farben = ['#e8a33d', '#1f4e80', '#1f9d55', '#dc2626', '#f5c56b', '#2563eb'];
    for (var i = 0; i < 70; i++) { var c = el('i'); c.style.left = Math.random() * 100 + '%'; c.style.background = zufall(farben); c.style.animationDuration = (1.8 + Math.random() * 1.8) + 's'; c.style.animationDelay = Math.random() * 0.5 + 's'; k.appendChild(c); }
    document.body.appendChild(k); setTimeout(function () { k.remove(); }, 4500);
  }

  // =====================================================================
  //  Darstellung der Aufgaben
  // =====================================================================
  function kopfteil(card, it) {
    add(card, el('p', 'ws-anw', it.anw), arEl('p', 'ws-anw-ar', it.anwAr));
  }
  function audioZeile(text, gross) { return add(el('div', 'ws-audio-zeile'), audioKnopf(text, gross ? 'gross' : ''), audioKnopf(text, 'langsam', true)); }

  var RENDER = {
    neu: function (it, D, fertig, setTasten) {
      var w = it.w, card = el('div', 'ws-aufgabe ws-neu');
      card.appendChild(el('span', 'ws-neu-tag', '✨ Neues Wort · كلمة جديدة'));
      var wort = wortEl(w, 'div'); wort.className = 'ws-neu-wort';
      add(card, wort, zusatz(w) ? el('div', 'ws-sub', zusatz(w)) : null, audioZeile(w.de), arEl('div', 'ws-neu-ar', w.ar));
      if (w.s) { card.appendChild(add(el('div', 'ws-neu-bsp'), audioKnopf(ohneKlammern(w.s), 'klein'), el('span', null, '„' + ohneKlammern(w.s) + '“'))); if (w.sa) card.appendChild(arEl('p', 'ws-sub', w.sa)); }
      var ok = btn('btn ws-weiter ws-neu-ok', 'Verstanden · فهمت ✓', function () { fertig(true, { neu: true }); });
      card.appendChild(ok);
      setTimeout(function () { sprich(w.de); }, 250);
      setTasten(function (e) { if (e.key === 'Enter') { e.preventDefault(); ok.click(); } });
      return card;
    },
    karte: function (it, D, fertig, setTasten) {
      var w = it.w, card = el('div');
      var k = el('div', 'ws-karte'), inn = el('div', 'ws-karte-in');
      var vorne = el('div', 'ws-seite'), hinten = el('div', 'ws-seite hinten');
      var tag = el('span', 'ws-tag', TYP[w.t][0] + ' · ' + TYP[w.t][1]);
      add(vorne, tag, wortEl(w, 'div'), zusatz(w) ? el('div', w.f ? 'form' : 'pl', zusatz(w)) : null, add(el('div', 'ws-audio-zeile'), audioKnopf(w.de), audioKnopf(w.de, 'langsam', true)), el('span', 'hinweis', 'Tippen zum Umdrehen · اضغط لقلب البطاقة'));
      vorne.querySelector('div').className = 'wort';
      add(hinten, arEl('div', 'gross', w.ar));
      if (w.s) { var b = add(el('div', 'bsp'), el('div', null, '„' + ohneKlammern(w.s) + '“')); if (w.sa) b.appendChild(arEl('div', null, w.sa)); hinten.appendChild(b); hinten.appendChild(add(el('div', 'ws-audio-zeile'), audioKnopf(ohneKlammern(w.s), 'klein'))); }
      add(inn, vorne, hinten); k.appendChild(inn);
      var btns = el('div', 'ws-karte-btns'); btns.hidden = true;
      var umgedreht = false;
      function drehen() { k.classList.toggle('um'); if (!umgedreht) { umgedreht = true; btns.hidden = false; } }
      k.onclick = drehen;
      add(btns, btn('ws-nochmal', '✗ Noch einmal · لم أحفظها', function () { fertig(false, { ohneRueck: true }); }), btn('ws-kann', '✓ Kann ich · أعرفها', function () { fertig(true, { ohneRueck: true }); }));
      add(card, k, btns);
      setTimeout(function () { sprich(w.de); }, 250);
      setTasten(function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); drehen(); } else if (umgedreht && (e.key === '1' || e.key === 'ArrowLeft')) fertig(false, { ohneRueck: true }); else if (umgedreht && (e.key === '2' || e.key === 'ArrowRight')) fertig(true, { ohneRueck: true }); });
      // Höhe an den Inhalt anpassen
      setTimeout(function () { inn.style.minHeight = Math.max(300, vorne.scrollHeight, hinten.scrollHeight) + 'px'; }, 0);
      return card;
    },

    mc: function (it, D, fertig, setTasten) {
      var card = el('div', 'ws-aufgabe'); kopfteil(card, it);
      if (it.frageW) card.appendChild(wortEl(it.frageW, 'div')).className = 'ws-frage';
      if (it.frageText) card.appendChild(el('div', 'ws-frage satz', it.frageText));
      if (it.frageAr) card.appendChild(arEl('div', 'ws-frage', it.frageAr));
      if (it.frageSub) card.appendChild(arEl('p', 'ws-sub', it.frageSub));
      if (it.audio) { card.appendChild(audioZeile(it.audio)); setTimeout(function () { sprich(it.audio); }, 200); }
      var box = el('div', 'ws-opts'), knoepfe = [], fertigGemacht = false;
      shuffle(it.opts).forEach(function (o, i) {
        var b = btn('ws-opt' + (o.ar ? ' ar' : ''), null, function () { waehle(o, b); });
        if (o.ar) b.dir = 'rtl';
        add(b, el('span', 'k', String(i + 1)), o.w ? wortEl(o.w) : el('span', null, o.t));
        b._o = o; knoepfe.push(b); box.appendChild(b);
      });
      function waehle(o, b) {
        if (fertigGemacht) return; fertigGemacht = true;
        knoepfe.forEach(function (k) { k.disabled = true; if (k._o.ok) k.classList.add('ok'); });
        if (!o.ok) b.classList.add('falsch');
        fertig(!!o.ok);
      }
      card.appendChild(box);
      setTasten(function (e) { var n = parseInt(e.key, 10); if (n >= 1 && n <= knoepfe.length) knoepfe[n - 1].click(); });
      return card;
    },

    artikel: function (it, D, fertig, setTasten) {
      var w = it.w, card = el('div', 'ws-aufgabe');
      kopfteil(card, { anw: 'der, die oder das?', anwAr: 'اختر أداة التعريف الصحيحة.' });
      add(card, el('div', 'ws-frage', nomen(w)), arEl('p', 'ws-sub', w.ar));
      var reihe = el('div', 'ws-art-btns'), bs = [];
      ['der', 'die', 'das'].forEach(function (a) {
        var b = btn('ws-art ' + a, a, function () {
          bs.forEach(function (x) { x.disabled = true; if (x.textContent === artikel(w)) x.classList.add('ok'); });
          fertig(a === artikel(w));
        });
        bs.push(b); reihe.appendChild(b);
      });
      card.appendChild(reihe);
      setTasten(function (e) { var n = parseInt(e.key, 10); if (n >= 1 && n <= 3 && !bs[0].disabled) bs[n - 1].click(); });
      return card;
    },

    tippen: function (it, D, fertig, setTasten) {
      var card = el('div', 'ws-aufgabe'); kopfteil(card, it);
      if (it.hoeren) { card.appendChild(audioZeile(it.audio, true)); setTimeout(function () { sprich(it.audio); }, 250); }
      if (it.frageAr) card.appendChild(arEl('div', 'ws-frage', it.frageAr));
      if (it.satz) {
        var s = el('div', 'ws-frage satz'), teile = it.satz.replace(/\{[^}]+\}/, '\u0001').replace(/\{([^}]+)\}/g, '$1').split('\u0001');
        add(s, document.createTextNode(teile[0]), el('span', 'ws-luecke', ' ? '), document.createTextNode(teile[1] || ''));
        card.appendChild(s); if (it.satzAr) card.appendChild(arEl('p', 'ws-sub', it.satzAr));
      }
      if (it.konj) {
        var f = el('div', 'ws-frage satz'); add(f, document.createTextNode(it.person + ' '), el('span', 'ws-luecke', ' ? '), el('span', 'ws-mini', '  (' + it.infinitiv + ')'));
        add(card, f, arEl('p', 'ws-sub', it.frageSub));
      }
      var inp = el('input', 'ws-eingabe'); inp.type = 'text'; inp.autocomplete = 'off'; inp.spellcheck = false; inp.setAttribute('autocapitalize', 'off'); inp.setAttribute('autocorrect', 'off'); inp.lang = 'de';
      inp.placeholder = 'Ihre Antwort · إجابتك';
      card.appendChild(inp);
      var um = el('div', 'ws-umlaute');
      ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].forEach(function (z) {
        var b = btn(null, z, function () { var p = inp.selectionStart || inp.value.length; inp.value = inp.value.slice(0, p) + z + inp.value.slice(inp.selectionEnd || p); inp.focus(); inp.setSelectionRange(p + 1, p + 1); pr.disabled = !inp.value.trim(); });
        b.tabIndex = -1; um.appendChild(b);
      });
      card.appendChild(um);
      var tippStufe = 0, tippB = btn('small-btn ws-tipp-btn', '💡 Tipp · تلميح', function () {
        tippStufe++; var t = it.tipp || '';
        tippB.textContent = '💡 ' + t.slice(0, Math.min(t.length - 1, tippStufe)) + '…';
        if (tippStufe >= 2) tippB.disabled = true;
      });
      card.appendChild(tippB);
      var pr = btn('btn ws-pruefen', 'Prüfen · تحقّق', pruefen); pr.disabled = true;
      var wn = btn('small-btn ws-tipp-btn', 'Ich weiß es nicht · لا أعرف', function () { if (!fertigGemacht) { fertigGemacht = true; inp.disabled = true; inp.classList.add('falsch'); pr.hidden = true; wn.hidden = true; tippB.hidden = true; um.hidden = true; fertig(false); } });
      add(card, pr, wn);
      inp.oninput = function () { pr.disabled = !inp.value.trim(); };
      var fertigGemacht = false;
      function pruefen() {
        if (fertigGemacht || !inp.value.trim()) return; fertigGemacht = true;
        var r = pruefeText(inp.value, it.antworten, it.konj ? null : it.w);
        if (r.res === true && tippStufe > 0) r = { res: 'fast', note: 'Richtig – aber mit Tipp. · صحيح، لكن بمساعدة التلميح.' };
        inp.disabled = true; inp.classList.add(r.res === true ? 'ok' : r.res === 'fast' ? 'fast' : 'falsch');
        pr.hidden = true; wn.hidden = true; tippB.hidden = true; um.hidden = true;
        fertig(r.res, { note: r.note });
      }
      setTasten(function (e) { if (e.key === 'Enter') { e.preventDefault(); pruefen(); } });
      return card;
    },

    ordnen: function (it, D, fertig, setTasten) {
      var card = el('div', 'ws-aufgabe'); kopfteil(card, { anw: 'Bilden Sie den Satz.', anwAr: 'رتّب الكلمات لتكوين الجملة.' });
      if (it.satz.ar) card.appendChild(arEl('div', 'ws-frage', it.satz.ar));
      var ziel = it.satz.de.split(' '), zeile = el('div', 'ws-zeile'), bank = el('div', 'ws-bank'), gewaehlt = [];
      var gemischt = shuffle(ziel.map(function (t, i) { return { t: t, i: i }; }));
      if (gemischt.map(function (x) { return x.t; }).join(' ') === it.satz.de && ziel.length > 1) gemischt.push(gemischt.shift());
      var pr = btn('btn ws-pruefen', 'Prüfen · تحقّق', pruefen); pr.disabled = true;
      gemischt.forEach(function (x) {
        var b = btn('ws-token', x.t, function () {
          if (b.classList.contains('weg') || fertigGemacht) return;
          b.classList.add('weg');
          var c = btn('ws-token', x.t, function () { if (fertigGemacht) return; c.remove(); b.classList.remove('weg'); gewaehlt.splice(gewaehlt.indexOf(x), 1); pr.disabled = gewaehlt.length !== ziel.length; });
          zeile.appendChild(c); gewaehlt.push(x); pr.disabled = gewaehlt.length !== ziel.length;
        });
        bank.appendChild(b);
      });
      var fertigGemacht = false;
      function pruefen() {
        if (fertigGemacht || gewaehlt.length !== ziel.length) return; fertigGemacht = true;
        var ok = gewaehlt.map(function (x) { return x.t; }).join(' ') === it.satz.de;
        zeile.style.borderColor = ok ? 'var(--ok)' : 'var(--bad)'; pr.hidden = true;
        fertig(ok);
      }
      add(card, zeile, bank, pr);
      setTasten(function (e) { if (e.key === 'Enter') { e.preventDefault(); pruefen(); } });
      return card;
    },

    paare: function (it, D, fertig) {
      var card = el('div', 'ws-aufgabe'); kopfteil(card, { anw: 'Finden Sie die Paare.', anwAr: 'صِل كل كلمة ألمانية بمعناها العربي.' });
      var grid = el('div', 'ws-paare'), li = el('div', 'sp'), re = el('div', 'sp'), sel = null, rest = it.ws.length, fehlerW = {};
      function klick(b) {
        if (b.classList.contains('fertig')) return;
        if (!sel || sel.parentNode === b.parentNode) { if (sel) sel.classList.remove('sel'); sel = b; b.classList.add('sel'); if (b._seite === 'de') sprich(b._w.de); return; }
        var a = sel; sel = null; a.classList.remove('sel');
        if (a._w === b._w) {
          [a, b].forEach(function (x) { x.classList.add('fertig'); }); ton('ok'); rest--;
          lernen(D, a._w, fehlerW[a._w.de] ? 'fast' : true); obenStats();
          if (!rest) { var n = Object.keys(fehlerW).length; setTimeout(function () { fertig(n === 0 ? true : n <= 2 ? 'fast' : false, { text: n === 0 ? 'Alle Paare ohne Fehler! · كل الأزواج بدون أخطاء!' : n + ' Fehler · ' + n + ' أخطاء' }); }, 350); }
        } else {
          ton('falsch'); fehlerW[a._w.de] = 1; fehlerW[b._w.de] = 1;
          [a, b].forEach(function (x) { x.classList.add('falsch'); setTimeout(function () { x.classList.remove('falsch'); }, 450); });
        }
      }
      shuffle(it.ws).forEach(function (w) { var b = btn('ws-paar', null, function () { klick(b); }); b.appendChild(wortEl(w)); b._w = w; b._seite = 'de'; li.appendChild(b); });
      shuffle(it.ws).forEach(function (w) { var b = btn('ws-paar ar', w.ar, function () { klick(b); }); b.dir = 'rtl'; b._w = w; b._seite = 'ar'; re.appendChild(b); });
      add(grid, li, re); card.appendChild(grid);
      return card;
    }
  };

  // =====================================================================
  //  Wörterbuch des Kapitels (Nachschlagen vor dem Üben)
  // =====================================================================
  var folgeLauf = 0;
  function sprichFolge(liste, beiJedem, fertig) {
    var lauf = ++folgeLauf, i = 0;
    try { if (window.HA_TON) HA_TON.stopp(); if (synth) synth.cancel(); } catch (e) {}
    (function next() {
      if (lauf !== folgeLauf) return;
      if (i >= liste.length) { if (fertig) fertig(); return; }
      var x = liste[i++]; if (beiJedem) beiJedem(x);
      var weiterNach = function () { if (lauf === folgeLauf) setTimeout(next, x.pause || 700); };
      if (window.HA_TON && HA_TON.spiele(x.text, { weiter: true, ende: weiterNach, fehler: function () { geraetFolge(x, weiterNach); } })) return;
      geraetFolge(x, weiterNach);
    })();
  }
  function geraetFolge(x, danach) {
    if (!synth) { setTimeout(danach, 100); return; }
    (function () {
      var u = new SpeechSynthesisUtterance(sprechText(x.text));
      u.lang = stimme ? stimme.lang : 'de-DE'; if (stimme) u.voice = stimme; u.rate = 0.9;
      u.onend = danach; u.onerror = danach;
      synth.speak(u);
    })();
  }
  function stopFolge() { folgeLauf++; try { if (window.HA_TON) HA_TON.stopp(); if (synth) synth.cancel(); } catch (e) {} }

  function woerterbuch(D) {
    leeren(app); nachOben(); document.onkeydown = null; stopFolge(); obenStats();
    var hero = el('section', 'ws-hero'), cr = el('div', 'crumb'), zur = el('a', null, '← Kapitel ' + D.k); zur.href = 'wortschatz.html?kurs=' + D.kurs + '&k=' + D.k;
    zur.onclick = function (e) { e.preventDefault(); stopFolge(); kapitelSeite(D); };
    cr.appendChild(zur);
    add(hero, cr, el('h1', null, '📖 Wörterbuch · Kapitel ' + D.k + ': ' + D.titel),
      arEl('p', null, 'هذا مرجع الدرس: كل الكلمات والتعبيرات مرتبة حسب الموضوع. اقرأ كل كلمة، واستمع إلى نطقها، واقرأ المثال. بعد ذلك ابدأ التمارين ثم الامتحان.'));
    var stats = el('div', 'ws-stats');
    [[D.w.length, 'Wörter · كلمة'], [(D.dialog || []).length, 'Redemittel · تعبيرات'], [D.gruppen.length, 'Themen · مواضيع'], [D.w.filter(function (w) { return st(D, w).b >= 3; }).length, 'gelernt · محفوظة']]
      .forEach(function (x) { add(stats, add(el('div', 'ws-stat'), el('b', null, String(x[0])), el('small', null, x[1]))); });
    hero.appendChild(stats); app.appendChild(hero);

    // Werkzeuge
    var tools = el('div', 'ws-liste-tools wb-tools'), suche = el('input', 'ws-suche');
    suche.type = 'search'; suche.placeholder = 'Wort suchen … · ابحث عن كلمة …';
    var verdeckt = { de: false, ar: false };
    var tDe = btn('ws-toggle', '🙈 Deutsch verdecken', function () { verdeckt.de = !verdeckt.de; tDe.classList.toggle('on', verdeckt.de); zeichnen(); });
    var tAr = btn('ws-toggle', '🙈 أخفِ العربية', function () { verdeckt.ar = !verdeckt.ar; tAr.classList.toggle('on', verdeckt.ar); zeichnen(); });
    var druck = btn('ws-toggle', '🖨 Drucken · طباعة', function () { window.print(); });
    add(tools, suche, tDe, tAr, druck);
    app.appendChild(tools);
    var inhalt = el('nav', 'wb-inhalt');
    D.gruppen.forEach(function (g, gi) { var a = el('a', null, g.de); a.href = '#wb-g' + gi; inhalt.appendChild(a); });
    if (D.dialog && D.dialog.length) { var ar0 = el('a', 'rm', '💬 Redemittel'); ar0.href = '#wb-rm'; inhalt.appendChild(ar0); }
    if ((D.gespraeche || []).length) { var ag = el('a', 'rm', '🎭 Gespräche'); ag.href = '#wb-gs'; inhalt.appendChild(ag); }
    if ((D.fragen || []).length) { var ak = el('a', 'rm', '🗣️ Sprechkarten'); ak.href = '#wb-sk'; inhalt.appendChild(ak); }
    app.appendChild(inhalt);
    var liste = el('div'); app.appendChild(liste);
    var ende = el('section', 'card wb-ende');
    add(ende, el('h2', null, 'Fertig gelesen? · هل انتهيت من القراءة؟'), arEl('p', null, 'الخطوة التالية: احفظ الكلمات بالبطاقات التعليمية، ثم تدرّب، ثم أدِّ امتحان الدرس.'),
      add(el('div', 'ws-ende-btns'), (D.gespraeche || []).length ? btn('btn', '🎭 Rollenspiele', function () { stopFolge(); gespraecheSeite(D); }) : null, btn('btn', '🃏 Karteikarten', function () { stopFolge(); modi(D, D.w).karten.start(); }), btn('btn ws-btn2', '🎓 Kapitelprüfung', function () { stopFolge(); pruefung(D); }), btn('btn ws-btn2', '← Kapitel', function () { stopFolge(); kapitelSeite(D); })));
    app.appendChild(ende);
    suche.oninput = zeichnen;

    function verdecken(e, an) { if (an) { e.classList.add('ws-verdeckt'); e.title = 'Klicken zum Anzeigen · اضغط للإظهار'; e.onclick = function (ev) { ev.stopPropagation(); e.classList.remove('ws-verdeckt'); }; } return e; }
    function spielKnopf(liste, karte) {
      var b = btn('wb-play', '▶ Alles anhören · استمع للكل', function () {
        if (b.classList.contains('an')) { stopFolge(); b.classList.remove('an'); b.textContent = '▶ Alles anhören · استمع للكل'; return; }
        document.querySelectorAll('.wb-play.an').forEach(function (x) { x.classList.remove('an'); x.textContent = '▶ Alles anhören · استمع للكل'; });
        b.classList.add('an'); b.textContent = '⏹ Stopp · إيقاف';
        sprichFolge(liste, function (x) { document.querySelectorAll('.spielt').forEach(function (s) { s.classList.remove('spielt'); }); if (x.el) { x.el.classList.add('spielt'); if (x.el.scrollIntoView) x.el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } },
          function () { b.classList.remove('an'); b.textContent = '▶ Alles anhören · استمع للكل'; document.querySelectorAll('.spielt').forEach(function (s) { s.classList.remove('spielt'); }); });
      });
      return b;
    }
    function eintrag(w) {
      var e = el('article', 'wb-eintrag wb-' + w.t), kopf = el('div', 'wb-kopf'), de = el('div', 'wb-de');
      add(de, wortEl(w, 'strong'), zusatz(w) ? el('small', null, zusatz(w)) : null);
      add(kopf, audioKnopf(w.de, 'klein'), verdecken(de, verdeckt.de), el('span', 'wb-typ', TYP[w.t][0] + ' · ' + TYP[w.t][1]), el('i', 'ws-punkt' + (st(D, w).b ? ' b' + st(D, w).b : '')));
      add(e, kopf, verdecken(arEl('div', 'wb-ar', w.ar), verdeckt.ar));
      if (w.konj) {
        var k = el('div', 'wb-konj');
        PERS.forEach(function (p) { add(k, add(el('span'), el('small', null, p[1]), el('b', null, w.konj[p[0]]))); });
        e.appendChild(k);
      }
      if (w.s) {
        var b = el('div', 'wb-bsp'), z = el('div', 'wb-bsp-de');
        add(z, audioKnopf(ohneKlammern(w.s), 'mini'), el('span', null, ohneKlammern(w.s)));
        add(b, z, w.sa ? arEl('div', 'wb-bsp-ar', w.sa) : null); e.appendChild(b);
      }
      return e;
    }
    function zahlKachel(w) {
      var e = el('article', 'wb-zahl'); e.onclick = function () { sprich(w.de); };
      var d = (w.alt || [])[0] || '';
      add(e, el('b', null, d), verdecken(el('span', null, w.de), verdeckt.de), verdecken(arEl('small', null, w.ar.replace(/\s*\(\d+\)$/, '')), verdeckt.ar));
      return e;
    }
    function zeichnen() {
      stopFolge(); leeren(liste); var q = fold(suche.value), qa = suche.value.trim();
      D.gruppen.forEach(function (g, gi) {
        var ws = D.w.filter(function (w) { return w.g === gi && (!q || fold(w.de).indexOf(q) >= 0 || (qa && w.ar.indexOf(qa) >= 0)); });
        if (!ws.length) return;
        var sec = el('section', 'card wb-gruppe'); sec.id = 'wb-g' + gi;
        var folge = [];
        var kopf = add(el('div', 'wb-gkopf'), add(el('div'), el('h2', null, g.de), arEl('div', 'wb-gar', g.ar)), el('span', 'wb-anz', ws.length + ' Wörter'));
        sec.appendChild(kopf);
        var nurZahlen = ws.every(function (w) { return w.t === 'z' || /^die Zahl/.test(w.de); });
        var grid = el('div', nurZahlen ? 'wb-zahlen' : 'wb-grid');
        ws.forEach(function (w) {
          var e = nurZahlen && w.t === 'z' ? zahlKachel(w) : eintrag(w);
          grid.appendChild(e); folge.push({ text: w.de, el: e });
        });
        kopf.appendChild(spielKnopf(folge));
        sec.appendChild(grid); liste.appendChild(sec);
      });
      if (D.dialog && D.dialog.length && !q) {
        var rm = el('section', 'card wb-gruppe wb-rm'); rm.id = 'wb-rm';
        var folge = [];
        var kopf = add(el('div', 'wb-gkopf'), add(el('div'), el('h2', null, '💬 Redemittel: Fragen und Antworten'), arEl('div', 'wb-gar', 'تعبيرات المحادثة: سؤال وجواب')), el('span', 'wb-anz', D.dialog.length + ' Dialoge'));
        rm.appendChild(kopf);
        var themen = D.dialogThemen || {}, reihen = {};
        D.dialog.forEach(function (x) { (reihen[x.k] = reihen[x.k] || []).push(x); });
        Object.keys(reihen).forEach(function (k) {
          var t = themen[k] || [k, ''];
          var block = add(el('div', 'wb-rm-block'), add(el('div', 'wb-rm-titel'), el('strong', null, t[0]), arEl('span', null, t[1])));
          reihen[k].forEach(function (x) {
            var chat = el('div', 'wb-chat');
            var a = add(el('div', 'wb-blase frage'), add(el('div', 'wb-bl-de'), audioKnopf(x.q, 'mini'), verdecken(el('span', null, x.q), verdeckt.de)), verdecken(arEl('div', 'wb-bl-ar', x.qa), verdeckt.ar));
            var b = add(el('div', 'wb-blase antwort'), add(el('div', 'wb-bl-de'), audioKnopf(x.r, 'mini'), verdecken(el('span', null, x.r), verdeckt.de)), verdecken(arEl('div', 'wb-bl-ar', x.ra), verdeckt.ar));
            add(chat, a, b); block.appendChild(chat);
            folge.push({ text: x.q, el: a, pause: 350 }, { text: x.r, el: b, pause: 900 });
          });
          rm.appendChild(block);
        });
        kopf.appendChild(spielKnopf(folge));
        liste.appendChild(rm);
      }
      if ((D.gespraeche || []).length && !q) {
        var gsS = el('section', 'card wb-gruppe wb-gs'); gsS.id = 'wb-gs';
        var gKopf = add(el('div', 'wb-gkopf'), add(el('div'), el('h2', null, '🎭 Gespräche'), arEl('div', 'wb-gar', 'محادثات كاملة: اقرأها واستمع إليها، ثم العبها في «Rollenspiele»')), el('span', 'wb-anz', D.gespraeche.length + ' Gespräche'));
        gsS.appendChild(gKopf);
        var gFolge = [];
        D.gespraeche.forEach(function (g) {
          var block = add(el('div', 'wb-rm-block'), add(el('div', 'wb-rm-titel'), el('strong', null, g.titel), arEl('span', null, g.titelAr)), add(el('p', 'gs-sit'), el('strong', null, 'Situation: '), document.createTextNode(g.sit)), arEl('p', 'gs-sit-ar', g.sitAr));
          var chat = el('div', 'wb-chat');
          g.zeilen.forEach(function (z) {
            var b = add(el('div', 'wb-blase gs-blase ' + (z.p === 'b' ? 'antwort' : 'frage')), el('div', 'gs-wer', z.p === 'a' ? g.a || 'A' : g.b || 'B'),
              add(el('div', 'wb-bl-de'), audioKnopf(z.de, 'mini'), verdecken(el('span', null, z.de), verdeckt.de)), verdecken(arEl('div', 'wb-bl-ar', z.ar), verdeckt.ar));
            chat.appendChild(b); gFolge.push({ text: z.de, el: b, pause: 450 });
          });
          gFolge[gFolge.length - 1].pause = 1400;
          block.appendChild(chat); gsS.appendChild(block);
        });
        gKopf.appendChild(spielKnopf(gFolge));
        liste.appendChild(gsS);
      }
      if ((D.fragen || []).length && !q) {
        var skS = el('section', 'card wb-gruppe wb-sk'); skS.id = 'wb-sk';
        var sKopf = add(el('div', 'wb-gkopf'), add(el('div'), el('h2', null, '🗣️ Sprechkarten: Fragen und Antworten'), arEl('div', 'wb-gar', 'كلمة البطاقة ← السؤال ← نموذج إجابة')), el('span', 'wb-anz', D.fragen.length + ' Karten'));
        skS.appendChild(sKopf);
        var sFolge = [], sGrid = el('div', 'wb-sk-grid');
        D.fragen.forEach(function (f) {
          var k = add(el('article', 'wb-sk-karte'), el('div', 'sk-stich klein', f.stich));
          var fq = add(el('div', 'wb-sk-q'), add(el('div', 'wb-bl-de'), audioKnopf(f.q, 'mini'), verdecken(el('strong', null, f.q), verdeckt.de)), verdecken(arEl('div', 'wb-bl-ar', f.qa), verdeckt.ar));
          var fa = add(el('div', 'wb-sk-a'), add(el('div', 'wb-bl-de'), audioKnopf(f.a, 'mini'), verdecken(el('span', null, f.a), verdeckt.de)), verdecken(arEl('div', 'wb-bl-ar', f.aa), verdeckt.ar));
          add(k, fq, fa); sGrid.appendChild(k);
          sFolge.push({ text: f.q, el: k, pause: 400 }, { text: f.a, el: k, pause: 1000 });
        });
        sKopf.appendChild(spielKnopf(sFolge));
        skS.appendChild(sGrid); liste.appendChild(skS);
      }
      if (!liste.firstChild) liste.appendChild(add(el('section', 'card'), el('p', null, 'Nichts gefunden. · لا توجد نتائج.')));
    }
    zeichnen();
    window.addEventListener('pagehide', stopFolge);
  }

  // =====================================================================
  //  Sprechen: Rollenspiele (ganze Gespräche) und Sprechkarten (Fragen & Antworten)
  //  Daten: D.gespraeche[{titel,titelAr,sit,sitAr,a,b,zeilen[{p:'a'|'b',de,ar,d:[falsch,falsch]}]}]
  //         D.fragen[{stich,q,qa,a,aa}]
  // =====================================================================
  function sagen(t) {           // ohne cancel: Sätze laufen nacheinander
    if (window.HA_TON && HA_TON.spiele(t, { schlange: true, weiter: true, fehler: function () { sagenGeraet(t); } })) return;
    sagenGeraet(t);
  }
  function sagenGeraet(t) {
    if (!synth || !t) return;
    try { var u = new SpeechSynthesisUtterance(sprechText(t)); u.lang = stimme ? stimme.lang : 'de-DE'; if (stimme) u.voice = stimme; u.rate = 0.9; synth.speak(u); } catch (e) {}
  }
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function aehnlich(gesagt, ziel) {   // Anteil der Zielwörter, die gesagt wurden
    function w(s) { return fold(s).replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean); }
    var set = {}; w(gesagt).forEach(function (x) { set[x] = 1; });
    var Z = w(ziel); return Z.length ? Math.round(Z.filter(function (x) { return set[x]; }).length / Z.length * 100) : 0;
  }
  function mikroKnopf(ziel, ausgabe) {
    if (!SR) return null;
    var b = btn('btn ws-btn2 gs-mikro', '🎤 Sprechen · تكلّم', function () {
      try {
        var r = new SR(); r.lang = 'de-DE'; r.interimResults = false; r.maxAlternatives = 1;
        b.disabled = true; b.textContent = '🎙 Ich höre zu … · أستمع إليك …'; ausgabe.textContent = ''; ausgabe.className = 'gs-erkannt';
        r.onresult = function (e) { var t = e.results[0][0].transcript, p = aehnlich(t, ziel); ausgabe.className = 'gs-erkannt ' + (p >= 80 ? 'ok' : p >= 50 ? 'fast' : 'falsch'); ausgabe.textContent = 'Sie: „' + t + '“ · ' + p + ' %'; };
        r.onerror = function () { ausgabe.className = 'gs-erkannt'; ausgabe.textContent = 'Mikrofon nicht verfügbar. · الميكروفون غير متاح. قل الجملة بصوت عالٍ ثم اضغط «أظهر».'; };
        r.onend = function () { b.disabled = false; b.textContent = '🎤 Nochmal sprechen · تكلّم مرة أخرى'; };
        r.start();
      } catch (e) { b.disabled = false; }
    });
    b.title = 'Spracherkennung (Chrome/Edge) · التعرّف على الكلام'; return b;
  }
  function zurueckLink(D, hero) {
    var cr = el('div', 'crumb'), zur = el('a', null, '← Kapitel ' + D.k); zur.href = 'wortschatz.html?kurs=' + D.kurs + '&k=' + D.k;
    zur.onclick = function (e) { e.preventDefault(); stopFolge(); kapitelSeite(D); };
    cr.appendChild(zur); hero.appendChild(cr);
  }

  function gespraecheSeite(D) {
    leeren(app); nachOben(); document.onkeydown = null; stopFolge(); obenStats();
    var hero = el('section', 'ws-hero'); zurueckLink(D, hero);
    add(hero, el('h1', null, '🎭 Rollenspiele · Kapitel ' + D.k + ': ' + D.titel),
      arEl('p', null, 'محادثات كاملة من مواقف الحياة اليومية. ١) استمع إلى المحادثة. ٢) العب دورك واختر الرد الصحيح. ٣) تكلّم بنفسك بدون اختيارات، ثم بدّل الدور.'));
    app.appendChild(hero);
    S.gs = S.gs || {};
    D.gespraeche.forEach(function (g, gi) {
      var best = S.gs[dKey(D) + '|' + gi];
      var c = add(el('section', 'card gs-karte'),
        add(el('div', 'gs-kopf'), el('span', 'gs-nr', String(gi + 1)), add(el('div', 'gs-tt'), el('h2', null, g.titel), arEl('div', 'gs-titel-ar', g.titelAr)), best != null ? el('span', 'gs-best', '✓ ' + best + ' %') : null),
        add(el('p', 'gs-sit'), el('strong', null, 'Situation: '), document.createTextNode(g.sit)), arEl('p', 'gs-sit-ar', g.sitAr),
        add(el('div', 'ws-ende-btns'),
          btn('btn ws-btn2', '▶ 1 · Anhören · استمع', function () { rollenspiel(D, gi, 'hoeren'); }),
          btn('btn', '🎭 2 · Mitspielen · العب دورك', function () { rollenspiel(D, gi, 'waehlen'); }),
          btn('btn ws-btn2', '🗣️ 3 · Frei sprechen · تكلّم بنفسك', function () { rollenspiel(D, gi, 'sprechen'); })));
      app.appendChild(c);
    });
    app.appendChild(add(el('section', 'card'), add(el('div', 'ws-ende-btns'), btn('btn ws-btn2', '← Kapitel', function () { kapitelSeite(D); }))));
  }

  function rollenspiel(D, gi, modus, rolle) {
    leeren(app); nachOben(); document.onkeydown = null; stopFolge(); obenStats();
    var g = D.gespraeche[gi], ich = rolle || 'b', Z = g.zeilen, i = 0, punkte = 0, n = 0, lauf = folgeLauf;
    var namen = { a: g.a || 'A', b: g.b || 'B' };
    var box = el('section', 'card gs-spiel');
    var andere = namen[ich === 'a' ? 'b' : 'a'];
    var rolleDe = namen[ich] === 'Sie' ? 'Sie sprechen mit „' + andere + '“.' : 'Sie sind „' + namen[ich] + '“.';
    var rolleAr = namen[ich] === 'Sie' ? 'أنت تتحدّث مع «' + andere + '».' : 'أنت «' + namen[ich] + '».';
    var info = modus === 'hoeren' ? '▶ Hören und lesen Sie das ganze Gespräch. · استمع إلى المحادثة كاملة واقرأها.'
      : modus === 'waehlen' ? '🎭 ' + rolleDe + ' Wählen Sie Ihren Satz. · ' + rolleAr + ' اختر جملتك.'
      : '🗣️ ' + rolleDe + ' Sagen Sie Ihren Satz laut auf Deutsch, dann prüfen Sie. · ' + rolleAr + ' قل جملتك بالألمانية بصوت عالٍ، ثم تحقّق.';
    add(box, add(el('div', 'gs-kopf'), add(el('div', 'gs-tt'), el('h2', null, g.titel), arEl('div', 'gs-titel-ar', g.titelAr)), btn('ws-x', '✕', function () { stopFolge(); gespraecheSeite(D); })),
      add(el('p', 'gs-sit'), el('strong', null, 'Situation: '), document.createTextNode(g.sit)), arEl('p', 'gs-sit-ar', g.sitAr), el('p', 'gs-modus', info));
    var chat = el('div', 'gs-chat'), wahl = el('div', 'gs-wahl');
    add(box, chat, wahl); app.appendChild(box);
    function blase(z) {
      var b = el('div', 'wb-blase gs-blase ' + (z.p === 'b' ? 'antwort' : 'frage') + (modus !== 'hoeren' && z.p === ich ? ' ich' : ''));
      add(b, el('div', 'gs-wer', namen[z.p]), add(el('div', 'wb-bl-de'), audioKnopf(z.de, 'mini'), el('span', null, z.de)), arEl('div', 'wb-bl-ar', z.ar));
      chat.appendChild(b); if (b.scrollIntoView) b.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    function weiter() {
      if (lauf !== folgeLauf) return;
      leeren(wahl);
      if (i >= Z.length) return ende();
      var z = Z[i];
      if (modus === 'hoeren' || z.p !== ich) { blase(z); sagen(z.de); i++; return setTimeout(weiter, modus === 'hoeren' ? 1100 : 700); }
      n++;
      if (modus === 'waehlen' && (z.d || []).length) {
        var erster = true;
        wahl.appendChild(el('div', 'gs-frage', 'Was sagen Sie? · ماذا تقول؟'));
        shuffle([{ t: z.de, ok: true }].concat(z.d.map(function (d) { return { t: d }; }))).forEach(function (o, k) {
          var b = btn('ws-opt gs-opt', null, function () {
            if (b.disabled) return;
            if (o.ok) { ton('ok'); if (erster) punkte++; i++; [].forEach.call(wahl.querySelectorAll('button'), function (x) { x.disabled = true; }); blase(z); sagen(z.de); setTimeout(weiter, 500); }
            else { ton('falsch'); erster = false; b.classList.add('falsch'); b.disabled = true; }
          });
          b._o = o; add(b, el('span', 'k', 'abcd'[k]), el('span', null, o.t)); wahl.appendChild(b);
        });
      } else {
        var aus = el('div', 'gs-erkannt');
        add(wahl, add(el('div', 'gs-auftrag'), el('small', null, 'Sagen Sie auf Deutsch: · قل بالألمانية:'), arEl('strong', null, z.ar)), aus,
          add(el('div', 'gs-btns'), mikroKnopf(z.de, aus),
            btn('btn gs-zeigen', '👁 Lösung zeigen · أظهر الحل', function () {
              leeren(wahl); blase(z); sagen(z.de);
              add(wahl, el('div', 'gs-frage', 'Hatten Sie es richtig? · هل قلتها صحيحة؟'), add(el('div', 'gs-btns'),
                btn('btn gs-ja', '✓ Ja · نعم', function () { punkte++; ton('ok'); i++; weiter(); }),
                btn('btn ws-btn2 gs-nein', '✗ Nicht ganz · ليس تمامًا', function () { i++; weiter(); })));
            })));
      }
    }
    function ende() {
      var pz = n ? Math.round(punkte / n * 100) : 100, e = el('div', 'gs-ende');
      if (modus !== 'hoeren') {
        var key = dKey(D) + '|' + gi; S.gs = S.gs || {}; S.gs[key] = Math.max(S.gs[key] || 0, pz);
        xpPlus(pz >= 80 ? 30 : 10); speichern(); obenStats(); ton('ende'); if (pz === 100) konfetti();
        add(e, el('div', 'gs-pz', pz + ' %'), el('p', null, punkte + ' von ' + n + ' Sätzen beim ersten Mal richtig · ' + punkte + ' من ' + n + ' صحيحة من أول مرة'));
      } else add(e, el('p', 'gs-dran', 'Jetzt sind Sie dran! · الآن دورك!'));
      add(e, add(el('div', 'ws-ende-btns'),
        modus !== 'waehlen' ? btn('btn', '🎭 Mitspielen · العب دورك', function () { rollenspiel(D, gi, 'waehlen'); }) : btn('btn', '🗣️ Frei sprechen · تكلّم بنفسك', function () { rollenspiel(D, gi, 'sprechen'); }),
        modus === 'sprechen' ? btn('btn ws-btn2', '🔄 Rolle tauschen · بدّل الدور', function () { rollenspiel(D, gi, 'sprechen', ich === 'a' ? 'b' : 'a'); }) : null,
        modus !== 'hoeren' ? btn('btn ws-btn2', '🔁 Nochmal · مرة أخرى', function () { rollenspiel(D, gi, modus, ich); }) : null,
        gi + 1 < D.gespraeche.length ? btn('btn ws-btn2 gs-naechstes', '➜ Nächstes Gespräch · المحادثة التالية', function () { rollenspiel(D, gi + 1, 'hoeren'); }) : null,
        btn('btn ws-btn2', '← Alle Gespräche · كل المحادثات', function () { gespraecheSeite(D); })));
      wahl.appendChild(e);
    }
    weiter();
  }

  function sprechkarten(D) {
    leeren(app); nachOben(); document.onkeydown = null; stopFolge(); obenStats();
    var F = shuffle(D.fragen).map(function (f) { return { f: f }; }), pos = 0, gut = 0;
    var box = el('section', 'card gs-spiel sk'), kopf = el('div', 'ws-s-kopf'), bar = el('div', 'ws-bar'), bi = el('i'), zahl = el('span', 'ws-s-zahl'); bar.appendChild(bi);
    add(kopf, btn('ws-x', '✕', function () { stopFolge(); kapitelSeite(D); }), bar, zahl);
    var bue = el('div'); add(box, kopf, bue); app.appendChild(box);
    function zeig() {
      leeren(bue); bi.style.width = Math.round(pos / F.length * 100) + '%'; zahl.textContent = Math.min(pos + 1, F.length) + '/' + F.length;
      if (pos >= F.length) return ende();
      var x = F[pos], f = x.f;
      add(bue, el('p', 'ws-anw', '1 · Stellen Sie eine Frage zum Wort auf der Karte.'), arEl('p', 'ws-mini', 'كوّن سؤالًا بالكلمة المكتوبة على البطاقة (مثل الجزء الأول من امتحان المحادثة).'),
        add(el('div', 'sk-karte'), el('div', 'sk-label', 'Sprechen · Karte'), el('div', 'sk-stich', f.stich)));
      var aus1 = el('div', 'gs-erkannt');
      var s1 = add(el('div', 'gs-btns'), mikroKnopf(f.q, aus1), btn('btn sk-frage-zeigen', '👁 Frage zeigen · أظهر السؤال', function () {
        s1.remove(); aus1.remove(); sagen(f.q);
        add(bue, add(el('div', 'wb-blase frage gs-blase'), add(el('div', 'wb-bl-de'), audioKnopf(f.q, 'mini'), el('span', null, f.q)), arEl('div', 'wb-bl-ar', f.qa)),
          el('p', 'ws-anw', '2 · Antworten Sie laut: Erzählen Sie von sich.'), arEl('p', 'ws-mini', 'أجب عن نفسك بصوت عالٍ بجملة أو جملتين، ثم قارن بنموذج الإجابة.'));
        var aus2 = el('div', 'gs-erkannt');
        var s2 = add(el('div', 'gs-btns'), mikroKnopf(f.a, aus2), btn('btn sk-antwort-zeigen', '👁 Musterantwort · نموذج الإجابة', function () {
          s2.remove(); aus2.remove(); sagen(f.a);
          add(bue, add(el('div', 'wb-blase antwort gs-blase'), add(el('div', 'wb-bl-de'), audioKnopf(f.a, 'mini'), el('span', null, f.a)), arEl('div', 'wb-bl-ar', f.aa)),
            add(el('div', 'gs-btns'),
              btn('btn gs-ja', '✓ Konnte ich · استطعت', function () { if (!x.noch) gut++; pos++; xpPlus(5); speichern(); obenStats(); ton('ok'); zeig(); }),
              btn('btn ws-btn2 gs-nein', '↻ Noch üben · أحتاج تدريبًا', function () { if (!x.noch) { x.noch = true; F.push(x); } pos++; zeig(); })));
        }));
        add(bue, aus2, s2);
      }));
      add(bue, aus1, s1);
    }
    function ende() {
      var n = D.fragen.length, pz = Math.round(gut / n * 100);
      ton('ende'); if (pz === 100) konfetti();
      add(bue, add(el('div', 'gs-ende'), el('div', 'gs-pz', pz + ' %'), el('p', null, gut + ' von ' + n + ' Karten sofort gekonnt · ' + gut + ' من ' + n + ' بطاقة من أول مرة'),
        add(el('div', 'ws-ende-btns'), btn('btn', '🔁 Nochmal · مرة أخرى', function () { sprechkarten(D); }), btn('btn ws-btn2', '← Kapitel', function () { kapitelSeite(D); }))));
    }
    zeig();
  }

  // =====================================================================
  //  Kapitelprüfung (alle Wörter des Kapitels, 8 Teile, Note wie bei Goethe)
  // =====================================================================
  function note(pz) {
    if (pz >= 90) return ['sehr gut', 'ممتاز', 'n1'];
    if (pz >= 80) return ['gut', 'جيد جدًّا', 'n2'];
    if (pz >= 70) return ['befriedigend', 'جيد', 'n3'];
    if (pz >= 60) return ['ausreichend', 'مقبول (ناجح)', 'n4'];
    return ['nicht bestanden', 'غير ناجح', 'n5'];
  }
  function verteilen(liste, groesse) {          // Blöcke ohne Synonyme im selben Block
    var bloecke = [], n = Math.ceil(liste.length / groesse);
    for (var i = 0; i < n; i++) bloecke.push([]);
    shuffle(liste).forEach(function (w) {
      var ziel = bloecke.filter(function (b) { return b.length < groesse && !b.some(function (x) { return w.sg && x.sg === w.sg; }); })
        .sort(function (a, b) { return a.length - b.length; })[0] || bloecke.sort(function (a, b) { return a.length - b.length; })[0];
      ziel.push(w);
    });
    return bloecke.filter(function (b) { return b.length; });
  }

  // ----- Bausteine: jedes Item hat el, beantwortet(), pruefe() → {res, richtig}, zeige(r), loesen() (für Tests) -----
  function iMC(kopfEl, opts, w) {
    var box = el('div', 'pr-item'), liste = el('div', 'pr-opts'), wahl = null, kn = [];
    box.appendChild(kopfEl);
    shuffle(opts).forEach(function (o, i) {
      var b = btn('pr-opt' + (o.ar ? ' ar' : ''), null, function () { if (box._zu) return; kn.forEach(function (k) { k.classList.remove('sel'); }); b.classList.add('sel'); wahl = o; box.classList.add('fertig'); zaehle(); });
      if (o.ar) b.dir = 'rtl';
      add(b, el('span', 'k', 'abcd'[i]), o.w ? wortEl(o.w) : el('span', null, o.t)); b._o = o; kn.push(b); liste.appendChild(b);
    });
    box.appendChild(liste);
    var ok = opts.filter(function (o) { return o.ok; })[0];
    return { el: box, w: w, beantwortet: function () { return !!wahl; },
      pruefe: function () { return { res: !!(wahl && wahl.ok), richtig: ok.t }; },
      zeige: function (r) { box._zu = true; kn.forEach(function (k) { k.disabled = true; if (k._o.ok) k.classList.add('ok'); else if (k._o === wahl) k.classList.add('falsch'); }); },
      loesen: function () { kn.filter(function (k) { return k._o.ok; })[0].click(); } };
  }
  function iSelect(optionen, richtig, w, sortiert) {
    var s = el('select', 'pr-select'); s.appendChild(el('option', null, '—')).value = '';
    (sortiert ? optionen.slice().sort(function (a, b) { return a.localeCompare(b, 'de'); }) : shuffle(optionen)).forEach(function (o) { var op = el('option', null, o); op.value = o; s.appendChild(op); });
    s.onchange = function () { s.classList.toggle('gewaehlt', !!s.value); zaehle(); };
    var hinweis = el('span', 'pr-korr');
    return { el: s, nach: hinweis, w: w, beantwortet: function () { return !!s.value; },
      pruefe: function () { return { res: s.value === richtig, richtig: richtig }; },
      zeige: function (r) { s.disabled = true; s.classList.add(r.res ? 'ok' : 'falsch'); if (!r.res) hinweis.textContent = '✓ ' + richtig; },
      loesen: function () { s.value = richtig; s.onchange(); } };
  }
  function iText(antworten, w, mitArtikel, breit) {
    var inp = el('input', 'pr-input' + (breit ? ' breit' : '')); inp.type = 'text'; inp.autocomplete = 'off'; inp.spellcheck = false; inp.lang = 'de';
    inp.setAttribute('autocapitalize', 'off'); inp.setAttribute('autocorrect', 'off');
    inp.oninput = zaehle; inp.onfocus = function () { letztesFeld = inp; };
    var hinweis = el('span', 'pr-korr');
    return { el: inp, nach: hinweis, w: w, beantwortet: function () { return !!inp.value.trim(); },
      pruefe: function () { var r = inp.value.trim() ? pruefeText(inp.value, antworten, mitArtikel ? w : null) : { res: false }; r.richtig = antworten[0]; return r; },
      zeige: function (r) { inp.disabled = true; inp.classList.add(r.res === true ? 'ok' : r.res === 'fast' ? 'fast' : 'falsch'); if (r.res !== true) hinweis.textContent = '✓ ' + antworten[0] + (r.note ? '  (' + r.note.split(' · ')[0] + ')' : ''); },
      loesen: function () { inp.value = antworten[0]; } };
  }
  function iOrdnen(satz) {
    var box = el('div', 'pr-item'), ziel = satz.de.split(' '), zeile = el('div', 'ws-zeile'), bank = el('div', 'ws-bank'), gew = [], tk = [];
    if (satz.ar) box.appendChild(arEl('div', 'pr-frage-ar', satz.ar));
    var gemischt = shuffle(ziel.map(function (t, i) { return { t: t, i: i }; }));
    if (gemischt.map(function (x) { return x.t; }).join(' ') === satz.de) gemischt.push(gemischt.shift());
    gemischt.forEach(function (x) {
      var b = btn('ws-token', x.t, function () {
        if (box._zu || b.classList.contains('weg')) return; b.classList.add('weg');
        var c = btn('ws-token', x.t, function () { if (box._zu) return; c.remove(); b.classList.remove('weg'); gew.splice(gew.indexOf(x), 1); zaehle(); });
        zeile.appendChild(c); gew.push(x); zaehle();
      }); b._x = x; tk.push(b); bank.appendChild(b);
    });
    var hinweis = el('div', 'pr-korr');
    add(box, zeile, bank, hinweis);
    return { el: box, beantwortet: function () { return gew.length === ziel.length; },
      pruefe: function () { return { res: gew.length === ziel.length && gew.map(function (x) { return x.t; }).join(' ') === satz.de, richtig: satz.de }; },
      zeige: function (r) { box._zu = true; zeile.classList.add(r.res ? 'ok' : 'falsch'); if (!r.res) hinweis.textContent = '✓ ' + satz.de; },
      loesen: function () { ziel.forEach(function (t) { tk.filter(function (b) { return b._x.t === t && !b.classList.contains('weg'); })[0].click(); }); } };
  }
  var letztesFeld = null, zaehle = function () {};

  function baueTeile(D) {
    var T = [], erfasst = {};
    function markiere(w) { erfasst[w.de] = 1; }
    var nomenL = D.w.filter(artikel), zahlen = D.w.filter(function (w) { return w.t === 'z'; }), verben = D.w.filter(function (w) { return w.konj; });
    var sitW = (D.sit || []).map(function (s) { return D.w.filter(function (w) { return w.de === s.a; })[0]; });

    // Teil 2–5 zuerst bestimmen (für die Abdeckung), Teil 1 = alle übrigen Wörter
    nomenL.forEach(markiere); zahlen.forEach(markiere); verben.forEach(markiere); sitW.forEach(function (w) { if (w) markiere(w); });
    var rest = D.w.filter(function (w) { return !erfasst[w.de]; });

    // Teil 1: Zuordnung
    if (rest.length) {
      var t1 = { sek: 12, titel: 'Wörter und Bedeutungen', titelAr: 'الكلمات ومعانيها', anw: 'Was passt? Wählen Sie für jedes Wort die richtige Bedeutung (a–f).', anwAr: 'اختر لكل كلمة المعنى المناسب من القائمة.', items: [], bloecke: [] };
      verteilen(rest, 6).forEach(function (blk) {
        var bed = shuffle(blk), buch = 'abcdefgh', karte = el('div', 'pr-zuord'), links = el('div', 'pr-zu-l'), rechts = el('ol', 'pr-zu-r');
        bed.forEach(function (w, i) { var li = arEl('li', null, w.ar); li.setAttribute('data-b', buch[i]); rechts.appendChild(li); });
        shuffle(blk).forEach(function (w) {
          var it = iSelect(bed.map(function (x, i) { return buch[i]; }), buch[bed.indexOf(w)], w, true);
          var z = add(el('div', 'pr-zu-zeile'), el('span', 'pr-nr'), add(el('span', 'pr-zu-wort'), wortEl(w)), it.el, it.nach);
          it.zeile = z; links.appendChild(z); t1.items.push(it);
        });
        add(karte, links, rechts); t1.bloecke.push(karte);
      });
      T.push(t1);
    }

    // Teil 2: Nomen
    if (nomenL.length) {
      var t2 = { sek: 8, titel: 'Nomen: Artikel und Plural', titelAr: 'الأسماء: أداة التعريف والجمع', anw: 'A: Ergänzen Sie den Artikel (der, die, das). B: Wählen Sie den Plural.', anwAr: 'أ: اختر أداة التعريف. ب: اختر صيغة الجمع الصحيحة.', items: [], zeilen: [] };
      shuffle(nomenL).forEach(function (w) {
        var it = iSelect(['der', 'die', 'das'], artikel(w), w, true);
        it.zeile = add(el('div', 'pr-zeile'), el('span', 'pr-nr'), it.el, el('strong', null, nomen(w)), arEl('span', 'pr-mini-ar', w.ar), it.nach);
        t2.items.push(it);
      });
      t2.items.push({ trenner: 'B · Plural · الجمع' });
      shuffle(nomenL.filter(function (w) { return w.pl; })).slice(0, 8).forEach(function (w) {
        var it = iSelect([w.pl].concat(pluralAblenker(w)), w.pl, w);
        it.zeile = add(el('div', 'pr-zeile'), el('span', 'pr-nr'), wortEl(w, 'strong'), el('span', 'pr-pfeil', '→'), it.el, it.nach);
        t2.items.push(it);
      });
      T.push(t2);
    }

    // Teil 3: Zahlen
    if (zahlen.length) {
      var t3 = { sek: 20, titel: 'Zahlen hören und schreiben', titelAr: 'الأعداد: استماع وكتابة', anw: 'A: Hören Sie die Zahl (höchstens 2×) und schreiben Sie sie in Ziffern. B: Schreiben Sie die Zahl als Wort.', anwAr: 'أ: استمع إلى العدد (مرتين على الأكثر) واكتبه بالأرقام. ب: اكتب العدد بالحروف الألمانية.', items: [] };
      var zs = shuffle(zahlen), haelfte = Math.ceil(zs.length / 2);
      zs.slice(0, haelfte).forEach(function (w) {
        var it = iText([].concat(w.alt || [], [w.de]), w);
        it.zeile = add(el('div', 'pr-zeile'), el('span', 'pr-nr'), hoerKnopf(w.de), it.el, it.nach); t3.items.push(it);
      });
      t3.items.push({ trenner: 'B · als Wort schreiben · اكتب بالحروف' });
      zs.slice(haelfte).forEach(function (w) {
        var it = iText([w.de].concat((w.alt || []).filter(function (x) { return !/\d/.test(x); })), w);
        it.zeile = add(el('div', 'pr-zeile'), el('span', 'pr-nr'), el('b', 'pr-ziffer', (w.alt || [])[0]), el('span', 'pr-pfeil', '='), it.el, it.nach); t3.items.push(it);
      });
      T.push(t3);
    }

    // Teil 4: Verben
    if (verben.length) {
      var t4 = { sek: 20, titel: 'Verben konjugieren', titelAr: 'تصريف الأفعال', anw: 'Ergänzen Sie die richtige Verbform.', anwAr: 'اكتب الفعل في الصيغة الصحيحة مع الضمير.', items: [] };
      shuffle(verben).forEach(function (w) {
        var p = zufall(PERS), it = iText([w.konj[p[0]]], w);
        it.zeile = add(el('div', 'pr-zeile'), el('span', 'pr-nr'), el('strong', 'pr-pers', p[1]), it.el, el('span', 'pr-inf', '(' + w.de + ')'), arEl('span', 'pr-mini-ar', w.ar), it.nach);
        t4.items.push(it);
      });
      T.push(t4);
    }

    // Teil 5: Redemittel
    var t5 = { sek: 20, titel: 'Redemittel: Was sagen Sie?', titelAr: 'التعبيرات: ماذا تقول؟', anw: 'Lesen Sie die Situation. Was sagen Sie? Wählen Sie a, b, c oder d.', anwAr: 'اقرأ الموقف، ثم اختر ما تقوله.', items: [] };
    shuffle(D.sit || []).forEach(function (s) {
      var w = D.w.filter(function (x) { return x.de === s.a; })[0];
      var k = add(el('div', 'pr-frage'), el('span', 'pr-nr'), add(el('div'), el('div', 'pr-sit', s.s), arEl('div', 'pr-frage-ar', s.sa)));
      t5.items.push(iMC(k, [{ t: s.a, ok: true }].concat(s.d.map(function (d) { return { t: d }; })), w));
    });
    shuffle(D.dialog || []).slice(0, 8).forEach(function (x) {
      var a = aufgDialog(D, x);
      var k = add(el('div', 'pr-frage'), el('span', 'pr-nr'), add(el('div'), add(el('div', 'pr-sit'), document.createTextNode('Sie hören: „' + x.q + '“ – Was passt?')), arEl('div', 'pr-frage-ar', x.qa)));
      t5.items.push(iMC(k, a.opts, null));
    });
    if (t5.items.length) T.push(t5);

    // Teil 5b: Gespräche (ab A2): zwei ganze Gespräche, eigene Sätze wählen
    if ((D.gespraeche || []).length) {
      var tg = { sek: 25, titel: 'Gespräche: Was sagen Sie?', titelAr: 'المحادثات: ماذا تقول؟', anw: 'Lesen Sie die Gespräche. Wählen Sie für jede Lücke den passenden Satz (a, b oder c).', anwAr: 'اقرأ المحادثتين، واختر لكل فراغ الجملة المناسبة.', items: [], texte: [] };
      shuffle(D.gespraeche).slice(0, 2).forEach(function (g) {
        var tb = add(el('div', 'pr-text pr-gs'), add(el('div', 'pr-text-titel'), el('strong', null, g.titel), arEl('span', null, g.titelAr)), el('p', 'pr-sit', g.sit));
        g.zeilen.forEach(function (z) {
          var wer = el('b', 'pr-gs-wer', (z.p === 'a' ? g.a || 'A' : g.b || 'B') + ':');
          if (z.p !== 'b' || !(z.d || []).length) { tb.appendChild(add(el('div', 'pr-gs-zeile'), wer, el('span', null, z.de))); return; }
          var nrEl = el('span', 'pr-nr klein');
          var it = iMC(add(el('div', 'pr-gs-zeile luecke'), nrEl, wer, el('span', 'pr-gs-leer', '……')), [{ t: z.de, ok: true }].concat(z.d.map(function (d) { return { t: d }; })), null);
          it.nrEl = nrEl; it.el.classList.add('pr-gs-item'); tb.appendChild(it.el); tg.items.push(it);
        });
        tg.texte.push(tb);
      });
      if (tg.items.length) T.push(tg);
    }

    // Teil 6: Lückentext
    if ((D.texte || []).length) {
      var t6 = { sek: 12, titel: 'Lesen: Lückentext', titelAr: 'قراءة: نص بفراغات', anw: 'Lesen Sie den Text und ergänzen Sie die Lücken. Jedes Wort passt nur einmal.', anwAr: 'اقرأ النص وأكمل الفراغات. كل كلمة تناسب فراغًا واحدًا فقط.', items: [], texte: [] };
      D.texte.forEach(function (tx) {
        var box = add(el('div', 'pr-text'), add(el('div', 'pr-text-titel'), el('strong', null, tx.titel), arEl('span', null, tx.titelAr)));
        var bankEl = el('div', 'pr-bank'); tx.bank.slice().sort(function (a, b) { return a.localeCompare(b, 'de'); }).forEach(function (b) { bankEl.appendChild(el('span', null, b)); });
        box.appendChild(bankEl);
        tx.text.split('\n').forEach(function (zeile) {
          var p = el('p');
          zeile.split(/(\(\d+:[^)]+\))/).forEach(function (teil) {
            var m = /^\((\d+):([^)]+)\)$/.exec(teil);
            if (!m) { if (teil) p.appendChild(document.createTextNode(teil)); return; }
            var it = iSelect(tx.bank, m[2], null, true); it.nrEl = el('span', 'pr-nr klein');
            add(p, it.nrEl, it.el, it.nach); t6.items.push(it);
          });
          box.appendChild(p);
        });
        t6.texte.push(box);
      });
      T.push(t6);
    }

    // Teil 7: Schreiben
    var sch = shuffle(D.w.filter(function (w) { return w.t !== 'z' && sprechbar(w) && w.de.split(' ').length <= 3; })).slice(0, 10);
    if (sch.length) {
      var t7 = { sek: 30, titel: 'Schreiben: Wie heißt das auf Deutsch?', titelAr: 'كتابة: ما الكلمة بالألمانية؟', anw: 'Schreiben Sie das Wort auf Deutsch. Nomen immer mit Artikel!', anwAr: 'اكتب الكلمة بالألمانية. اكتب الأسماء دائمًا مع أداة التعريف.', items: [] };
      sch.forEach(function (w) {
        var it = iText([w.de].concat(w.alt || []), w, true, true);
        it.zeile = add(el('div', 'pr-zeile'), el('span', 'pr-nr'), arEl('strong', 'pr-ar-wort', w.ar), it.el, it.nach); t7.items.push(it);
      });
      T.push(t7);
    }

    // Teil 8: Sätze bauen
    var saetze = shuffle(satzListe(D, D.w)).slice(0, 5);
    if (saetze.length) {
      var t8 = { sek: 40, titel: 'Sätze bauen', titelAr: 'تكوين الجمل', anw: 'Bringen Sie die Wörter in die richtige Reihenfolge.', anwAr: 'رتّب الكلمات لتكوين جملة صحيحة.', items: [] };
      saetze.forEach(function (s) { var it = iOrdnen(s); it.el.insertBefore(el('span', 'pr-nr'), it.el.firstChild); t8.items.push(it); });
      T.push(t8);
    }
    return T;
  }
  function hoerKnopf(text) {
    var n = 0, b = btn('pr-hoer', '▶ 2×', function () { if (n >= 2) return; n++; sprich(text); b.textContent = n >= 2 ? '✓' : '▶ 1×'; if (n >= 2) b.disabled = true; });
    b.title = 'Anhören (höchstens 2×) · استمع (مرتين على الأكثر)'; return b;
  }
  function alleItems(T) { var a = []; T.forEach(function (t) { t.items.forEach(function (i) { if (!i.trenner) a.push(i); }); }); return a; }

  function pruefung(D) {
    leeren(app); nachOben(); document.onkeydown = null; obenStats();
    var T = baueTeile(D), items = alleItems(T), minuten = Math.max(15, Math.ceil(T.reduce(function (s, t) { return s + (t.sek || 25) * t.items.filter(function (x) { return !x.trenner; }).length; }, 0) / 60 / 5) * 5);
    INTERN.pruefungTeile = T;
    var karte = el('section', 'card pr-intro');
    add(karte, el('div', 'pr-badge', 'Kapitelprüfung · امتحان الدرس'), el('h1', null, 'Kapitel ' + D.k + ': ' + D.titel), el('p', 'ws-mini', (kursInfo(D.kurs) || {}).name + ' · Wortschatz und Redemittel'));
    var tab = el('table', 'pr-tab'), tb = el('tbody');
    add(tab, add(el('thead'), add(el('tr'), el('th', null, 'Teil'), el('th', null, 'Inhalt'), el('th', null, 'المحتوى'), el('th', null, 'Punkte'))), tb);
    T.forEach(function (t, i) { add(tb, add(el('tr'), el('td', null, String(i + 1)), el('td', null, t.titel), arEl('td', null, t.titelAr), el('td', null, String(t.items.filter(function (x) { return !x.trenner; }).length)))); });
    add(tb, add(el('tr', 'summe'), el('td'), el('td', null, 'Gesamt'), arEl('td', null, 'المجموع'), el('td', null, String(items.length))));
    karte.appendChild(tab);
    var regeln = arEl('ul', 'pr-regeln');
    ['يغطي الامتحان كل كلمات الدرس (' + D.w.length + ' كلمة وعبارة) وتعبيرات المحادثة.', 'المدة: ' + minuten + ' دقيقة. يظهر الوقت المتبقي في الشريط العلوي، وعند انتهائه يُسلَّم الامتحان تلقائيًّا.', 'يمكنك سماع كل عدد في جزء الاستماع مرتين على الأكثر.', 'الإجابة القريبة جدًّا (خطأ إملائي بسيط) تحصل على نصف درجة.', 'النجاح من 60 %. التقدير: ممتاز 90 % · جيد جدًّا 80 % · جيد 70 % · مقبول 60 %.', 'بعد التسليم ترى نتيجة كل جزء، والإجابات الصحيحة، والكلمات التي تحتاج إلى مراجعة.']
      .forEach(function (t) { regeln.appendChild(el('li', null, t)); });
    karte.appendChild(regeln);
    var nameIn = el('input', 'ws-suche pr-name'); nameIn.placeholder = 'Ihr Name (für den Ausdruck, freiwillig) · اسمك (اختياري)'; nameIn.maxLength = 60;
    try { nameIn.value = localStorage.getItem('ha_ws_name') || ''; } catch (e) {}
    add(karte, nameIn, add(el('div', 'ws-ende-btns'), btn('btn gold pr-start', '▶ Prüfung beginnen · ابدأ الامتحان', function () { try { localStorage.setItem('ha_ws_name', nameIn.value.trim()); } catch (e) {} los(); }), btn('btn ws-btn2', '← Kapitel', function () { kapitelSeite(D); })));
    app.appendChild(karte);

    function los() {
      leeren(app); nachOben();
      var start = Date.now(), ende = start + minuten * 60000, abgegeben = false;
      var leiste = el('div', 'pr-leiste'), uhr = el('span', 'pr-uhr'), stand = el('span', 'pr-stand'), sprung = el('div', 'pr-sprung');
      var umBar = el('span', 'pr-umlaute');
      ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].forEach(function (z) {
        var b = btn(null, z, function () { var f = letztesFeld; if (!f || f.disabled) return; var p = f.selectionStart || f.value.length; f.value = f.value.slice(0, p) + z + f.value.slice(f.selectionEnd || p); f.focus(); f.setSelectionRange(p + 1, p + 1); zaehle(); });
        b.tabIndex = -1; b.onmousedown = function (e) { e.preventDefault(); }; umBar.appendChild(b);
      });
      var abgabe = btn('btn gold', 'Abgeben · تسليم', function () { abgeben(false); });
      add(leiste, add(el('div', 'pr-l1'), uhr, stand, umBar, abgabe), sprung);
      app.appendChild(leiste);
      var nr = 0;
      T.forEach(function (t, ti) {
        var sec = el('section', 'card pr-teil'); sec.id = 'pr-t' + (ti + 1);
        var pk = t.items.filter(function (x) { return !x.trenner; }).length;
        add(sec, add(el('div', 'pr-teil-kopf'), el('span', 'pr-teil-nr', 'Teil ' + (ti + 1)), add(el('div'), el('h2', null, t.titel), arEl('div', null, t.titelAr)), el('span', 'pr-punkte', pk + ' P.')),
          el('p', 'pr-anw', t.anw), arEl('p', 'pr-anw-ar', t.anwAr));
        var a = el('a', null, String(ti + 1)); a.href = '#pr-t' + (ti + 1); a.title = t.titel; sprung.appendChild(a); t._link = a;
        if (t.bloecke) t.bloecke.forEach(function (b) { sec.appendChild(b); });
        if (t.texte) t.texte.forEach(function (b) { sec.appendChild(b); });
        t.items.forEach(function (it) {
          if (it.trenner) { sec.appendChild(el('div', 'pr-trenner', it.trenner)); return; }
          nr++;
          var host = it.zeile || it.el;
          var nrEl = it.nrEl || host.querySelector('.pr-nr'); if (nrEl) nrEl.textContent = nr;
          if (!t.bloecke && !t.texte) sec.appendChild(host);
          it.teil = t;
        });
        app.appendChild(sec);
      });
      var fuss = add(el('section', 'card pr-fuss'), arEl('p', null, 'راجع إجاباتك، ثم اضغط «تسليم».'), btn('btn gold pr-start', 'Prüfung abgeben · تسليم الامتحان', function () { abgeben(false); }));
      app.appendChild(fuss);
      zaehle = function () {
        var n = items.filter(function (i) { return i.beantwortet(); }).length;
        stand.textContent = '✎ ' + n + ' / ' + items.length;
        T.forEach(function (t) { var its = t.items.filter(function (x) { return !x.trenner; }); t._link.classList.toggle('voll', its.every(function (i) { return i.beantwortet(); })); });
      };
      zaehle();
      function tick() {
        if (abgegeben) return;
        var rest = Math.max(0, ende - Date.now()), m = Math.floor(rest / 60000), s = Math.floor(rest % 60000 / 1000);
        uhr.textContent = '⏱ ' + m + ':' + ('0' + s).slice(-2); uhr.classList.toggle('knapp', rest < 300000);
        if (rest <= 0) { abgeben(true); return; }
        setTimeout(tick, 1000);
      }
      tick();
      var warnen = function (e) { if (!abgegeben) { e.preventDefault(); e.returnValue = ''; } };
      window.addEventListener('beforeunload', warnen);
      INTERN.abgeben = function () { abgeben(true); };

      function abgeben(auto) {
        if (abgegeben) return;
        var offen = items.filter(function (i) { return !i.beantwortet(); }).length;
        if (!auto && offen && !confirm(offen + ' Aufgaben sind noch offen. Trotzdem abgeben?\nلم تُجب عن ' + offen + ' سؤالًا. هل تريد التسليم؟')) return;
        abgegeben = true; window.removeEventListener('beforeunload', warnen);
        var sum = 0, fehlerW = [], gesehen = {};
        T.forEach(function (t) { t._p = 0; t._n = 0; });
        items.forEach(function (it) {
          var r = it.pruefe(); it.zeige(r);
          var p = r.res === true ? 1 : r.res === 'fast' ? 0.5 : 0; sum += p; it.teil._p += p; it.teil._n++;
          if (it.w) { lernen(D, it.w, r.res); if (r.res !== true && !gesehen[it.w.de]) { gesehen[it.w.de] = 1; fehlerW.push(it.w); } }
        });
        var pz = Math.round(sum / items.length * 100), N = note(pz), dauer = Math.round((Date.now() - start) / 1000);
        S.pruef = S.pruef || {}; var alt = S.pruef[dKey(D)] || {};
        S.pruef[dKey(D)] = { best: Math.max(alt.best || 0, pz), letzte: pz, datum: heute() };
        xpPlus(pz >= 90 ? 100 : pz >= 60 ? 50 : 10); speichern(); obenStats();
        leiste.classList.add('zu'); umBar.remove(); abgabe.remove(); fuss.remove(); uhr.textContent = '⏱ ' + Math.floor(dauer / 60) + ':' + ('0' + dauer % 60).slice(-2);
        stand.textContent = sum + ' / ' + items.length + ' P.';
        var erg = el('section', 'card pr-ergebnis ' + N[2]);
        var nm = ''; try { nm = localStorage.getItem('ha_ws_name') || ''; } catch (e) {}
        add(erg, el('div', 'pr-badge', 'Ergebnis · النتيجة' + (auto ? ' (Zeit abgelaufen · انتهى الوقت)' : '')),
          el('h1', null, 'Kapitel ' + D.k + ': ' + D.titel), nm ? el('p', 'pr-name-z', nm + ' · ' + new Date().toLocaleDateString('de-DE')) : el('p', 'pr-name-z', new Date().toLocaleDateString('de-DE')),
          add(el('div', 'pr-note'), el('div', 'pz', pz + ' %'), add(el('div'), el('strong', null, N[0]), arEl('div', null, N[1]), el('small', null, sum + ' von ' + items.length + ' Punkten · ' + Math.floor(dauer / 60) + ' Min.'))));
        var tt = el('div', 'pr-teile-erg');
        T.forEach(function (t, i) {
          var q = t._n ? Math.round(t._p / t._n * 100) : 0, bar = el('div', 'ws-bar'), bi = el('i'); bar.appendChild(bi); bi.style.width = q + '%';
          bi.style.background = q >= 80 ? 'var(--ok)' : q >= 60 ? 'var(--gold)' : 'var(--bad)';
          add(tt, add(el('div', 'pr-te'), el('span', 'n', 'Teil ' + (i + 1)), add(el('span', 't'), document.createTextNode(t.titel), arEl('small', null, t.titelAr)), bar, el('b', null, t._p + '/' + t._n)));
        });
        erg.appendChild(tt);
        if (fehlerW.length) {
          erg.appendChild(el('p', 'ws-anw', 'Diese ' + fehlerW.length + ' Wörter sollten Sie wiederholen: · كلمات تحتاج إلى مراجعة:'));
          var ul = el('div', 'pr-fehlerwoerter');
          fehlerW.forEach(function (w) { add(ul, add(el('span', 'chip'), audioKnopf(w.de, 'mini'), wortEl(w), arEl('small', null, w.ar))); });
          erg.appendChild(ul);
        } else erg.appendChild(el('p', 'korr-lob', '🏆 Alles richtig! · كل الإجابات صحيحة!'));
        add(erg, add(el('div', 'ws-ende-btns no-print'),
          fehlerW.length ? btn('btn', '🔁 Fehler üben · تدرّب على الأخطاء', function () { sitzung(D, 'Fehler üben', fehlerW.map(function (w, i) { return i % 2 && sprechbar(w) ? aufgSchreiben(D, w) : aufgDeutsch(D, w); }), {}); }) : null,
          btn('btn ws-btn2', '🖨 Drucken · طباعة', function () { window.print(); }),
          btn('btn ws-btn2', '🎓 Neue Prüfung · امتحان جديد', function () { pruefung(D); }),
          btn('btn ws-btn2', '← Kapitel', function () { kapitelSeite(D); })),
          arEl('p', 'ws-mini', 'تحت النتيجة تجد الامتحان كاملًا: الإجابات الصحيحة باللون الأخضر، والخاطئة بالأحمر مع الحل الصحيح.'));
        app.insertBefore(erg, leiste.nextSibling);
        nachOben(); ton('ende'); if (pz >= 80) konfetti();
      }
    }
  }

  // =====================================================================
  //  Schreiben: Satzbau verstehen und Sätze schreiben (nur Schrift, kein Ton)
  //  Daten: wortschatz/<kurs>/s<N>.js → window.WS_SATZ['<kurs>-<N>'] = { regeln, saetze }
  // =====================================================================
  var ROLLE = {
    S: ['Subjekt', 'الفاعل', '#1d6fd8'],
    V: ['Verb', 'الفعل', '#dc2626'],
    E: ['Verb, Teil 2', 'الجزء الثاني من الفعل', '#dc2626'],
    A: ['Akkusativ', 'المفعول به (Akkusativ)', '#15803d'],
    D: ['Dativ', 'في حالة Dativ', '#c2410c'],
    O: ['Wo? (Dativ)', 'أين؟ (Dativ)', '#c2410c'],
    R: ['Wohin? (Akkusativ)', 'إلى أين؟ (Akkusativ)', '#15803d'],
    W: ['W-Wort', 'أداة الاستفهام', '#7c3aed'],
    Z: ['Angabe', 'معلومة إضافية', '#64748b'],
    N: ['Ergänzung', 'المكمّل', '#0f766e'],
    K: ['Konnektor', 'أداة الربط', '#a16207']
  };
  var FRAGE_ROLLE = {
    V: ['Wo ist das Verb?', 'أين الفعل؟'],
    S: ['Wo ist das Subjekt?', 'أين الفاعل؟ (مَن يقوم بالفعل؟)'],
    A: ['Wo ist der Akkusativ?', 'أين المفعول به (Akkusativ)؟'],
    W: ['Wo ist das W-Wort?', 'أين أداة الاستفهام؟'],
    D: ['Wo ist der Dativ?', 'أين المفعول في حالة Dativ؟'],
    K: ['Wo ist der Konnektor?', 'أين أداة الربط؟'],
    E: ['Wo ist der zweite Verbteil?', 'أين الجزء الثاني من الفعل؟']
  };
  function satzBloecke(x) { return x.b.split('|').map(function (p) { var i = p.lastIndexOf(':'); return { t: p.slice(0, i), r: p.slice(i + 1) }; }); }
  function satzZeichen(de) { var m = /[.!?]$/.exec(String(de || '').trim()); return m ? m[0] : ''; }
  function bloeckeEl(bl, zeichen, mitLabel) {
    var z = el('div', 'sz-satz' + (mitLabel ? ' mit-label' : '')); z.dir = 'ltr';
    bl.forEach(function (b, i) {
      var R = ROLLE[b.r] || ROLLE.Z, s = el('span', 'sz-block'); s.style.setProperty('--c', R[2]);
      s.appendChild(el('span', 'sz-t', b.t + (i === bl.length - 1 ? zeichen : '')));
      if (mitLabel) add(s, el('small', 'sz-l', R[0]), arEl('small', 'sz-l', R[1]));
      z.appendChild(s);
    });
    return z;
  }
  // Wörter mit ihrer Rolle (für die Erklärung der Fehler)
  function satzWoerter(x) { var out = []; satzBloecke(x).forEach(function (b, bi) { b.t.split(/\s+/).forEach(function (t) { out.push({ t: t, r: b.r, bi: bi }); }); }); return out; }
  function tokens(s) {
    s = String(s || '').replace(/[’`´]/g, "'").replace(/[„“"«»]/g, '').replace(/\s+/g, ' ').trim();
    var m = /[.!?]+$/.exec(s), z = m ? m[0].slice(-1) : '';
    s = s.replace(/[.!?]+$/, '').replace(/,/g, ' ').trim();
    return { w: s ? s.split(/\s+/) : [], z: z };
  }
  function tokVergleich(a, b) {
    if (a === b) return 0;
    var fa = fold(a), fb = fold(b);
    if (fa === fb) return 0.2;
    var d = lev(fa, fb);
    if ((d === 1 && fb.length >= 3) || (d === 2 && fb.length >= 6)) return 0.6;
    return 1.05;
  }
  function ausrichten(ein, soll) {
    var m = ein.length, n = soll.length, d = [], i, j;
    for (i = 0; i <= m; i++) { d[i] = []; for (j = 0; j <= n; j++) d[i][j] = i === 0 ? j : j === 0 ? i : 0; }
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + tokVergleich(ein[i - 1], soll[j - 1]));
    var ops = []; i = m; j = n;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && Math.abs(d[i][j] - (d[i - 1][j - 1] + tokVergleich(ein[i - 1], soll[j - 1]))) < 1e-9) {
        var c = tokVergleich(ein[i - 1], soll[j - 1]);
        ops.unshift({ typ: c === 0 ? 'ok' : c < 0.5 ? 'klein' : 'fehler', ein: ein[i - 1], soll: soll[j - 1], j: j - 1 }); i--; j--;
      } else if (j > 0 && (i === 0 || Math.abs(d[i][j] - (d[i][j - 1] + 1)) < 1e-9)) { ops.unshift({ typ: 'fehlt', soll: soll[j - 1], j: j - 1 }); j--; }
      else { ops.unshift({ typ: 'extra', ein: ein[i - 1] }); i--; }
    }
    return { ops: ops, kosten: d[m][n] };
  }
  var ARTIKEL_RE = /^(der|die|das|den|dem|des|ein|eine|einen|einem|einer|kein|keine|keinen|keinem|keiner|mein|meine|meinen|dein|deine|deinen|ihr|ihre|ihren|sein|seine|seinen|unser|unsere|unseren)$/i;
  var GRAMM_RE = /^(mich|dich|ihn|uns|euch|mir|dir|ihm|ihr|ihnen|zum|zur|im|ins|am|ans|beim|vom|diese|dieser|dieses|diesen|diesem|welche|welcher|welches|welchen|welchem|war|warst|waren|hatte|hattest|hatten|bin|bist|ist|sind|habe|hast|hat|haben)$/i;
  function nomenGenus(D, nomenText) {
    var f = fold(nomenText), hit = null;
    (D.w || []).forEach(function (w) { if (!hit && artikel(w) && fold(nomen(w)) === f) hit = w; });
    return hit;
  }
  function stellungsGrund(x, rolle) {
    var bl = satzBloecke(x), erst = bl[0].r, frage = satzZeichen(x.de) === '?';
    if (rolle === 'V') {
      if (erst === 'W') return ['Das Verb steht direkt nach dem W-Wort (Position 2).', 'في سؤال W يأتي الفعل مباشرة بعد أداة الاستفهام، أي في المكان الثاني.'];
      if (erst === 'V') return frage ? ['Ja/Nein-Frage: Das Verb steht auf Position 1.', 'في السؤال الذي جوابه «نعم» أو «لا» يأتي الفعل في أول الجملة.'] : ['Imperativ: Das Verb steht auf Position 1.', 'في جملة الأمر يأتي الفعل في أول الجملة.'];
      if (erst === 'K' && !/^(und|oder|aber|denn|sondern)$/i.test(bl[0].t.replace(/,/g, ''))) return ['Nach diesem Konnektor steht das Verb am Ende.', 'بعد أداة الربط هذه يأتي الفعل في آخر الجملة.'];
      if (bl.some(function (b) { return b.r === 'K'; })) return ['und, oder, aber, denn: Position 0 – danach Subjekt und Verb.', 'أدوات الربط und وoder وaber وdenn لا تُحسب في ترتيب الجملة: بعدها يأتي الفاعل ثم الفعل في المكان الثاني.'];
      return ['Das Verb steht immer auf Position 2.', 'الفعل يأتي دائمًا في المكان الثاني من الجملة.' + (erst !== 'S' ? ' والجملة هنا تبدأ بـ«' + bl[0].t + '»، لذلك يأتي الفاعل بعد الفعل مباشرة.' : '')];
    }
    if (rolle === 'S') {
      if (erst === 'V' || erst === 'W') return ['Das Subjekt steht hier nach dem Verb.', 'في السؤال وفي جملة الأمر يأتي الفاعل بعد الفعل.'];
      if (erst !== 'S') return ['Position 1 ist besetzt: Das Subjekt steht nach dem Verb.', 'الجملة تبدأ بـ«' + bl[0].t + '»، لذلك يأتي الفاعل بعد الفعل مباشرة.'];
      return ['Das Subjekt steht vor dem Verb.', 'في الجملة الخبرية العادية يأتي الفاعل قبل الفعل.'];
    }
    if (rolle === 'E') return ['Satzklammer: Der zweite Verbteil steht am Ende.', 'الجزء الثاني من الفعل (المصدر بعد الفعل المساعد، أو البادئة، أو Partizip II) يأتي في آخر الجملة.'];
    if (rolle === 'W') return ['Das W-Wort steht auf Position 1.', 'أداة الاستفهام تأتي في أول السؤال.'];
    return ['Die Wortstellung stimmt nicht.', 'ترتيب الكلمات غير صحيح. انظر إلى الترتيب الصحيح بالألوان.'];
  }
  function wortGrund(op, x, D, sw) {
    var a = op.ein, b = op.soll, j = op.j, r = sw[j] ? sw[j].r : 'Z', fa = fold(a), fb = fold(b);
    if (fa === fb) {
      if (a.toLowerCase() === b.toLowerCase()) {
        if (j === 0 && /^[A-ZÄÖÜ]/.test(b) && !/^[A-ZÄÖÜ]/.test(a)) return ['Großschreibung am Satzanfang: ' + b, 'الجملة تبدأ دائمًا بحرف كبير: ' + b];
        if (b === 'Sie' && j > 0) return ['Sie (formell) schreibt man groß.', '«Sie» للمخاطَب باحترام (حضرتك) يُكتب دائمًا بحرف كبير.'];
        if (/^[A-ZÄÖÜ]/.test(b)) return ['Nomen schreibt man groß: ' + b, 'الأسماء في الألمانية تبدأ دائمًا بحرف كبير: ' + b];
        return ['Kleinschreibung: ' + b, 'هذه الكلمة تُكتب بحرف صغير: ' + b];
      }
      return ['Achten Sie auf ä, ö, ü oder ß: ' + b, 'انتبه إلى حروف Umlaut (ä, ö, ü) أو حرف ß: ' + b];
    }
    if (ARTIKEL_RE.test(a) && ARTIKEL_RE.test(b)) {
      var nom = sw[j + 1] && sw[j + 1].bi === (sw[j] && sw[j].bi) ? sw[j + 1].t : '', wn = nom ? nomenGenus(D, nom) : null, genus = wn ? artikel(wn) : null;
      var verb = ''; sw.forEach(function (t) { if (!verb && t.r === 'V') verb = t.t; });
      if (r === 'A' && (fb === fa + 'en' || (fa === 'der' && fb === 'den'))) return ['Akkusativ maskulin: der → den, ein → einen, kein → keinen.', 'المفعول به المذكّر بعد الفعل «' + verb + '» يأتي في حالة Akkusativ، فيتغيّر: ' + a + (nom ? ' ' + nom : '') + ' → ' + b + (nom ? ' ' + nom : '') + '.'];
      if (r === 'A' && (fa === fb + 'en' || (fa === 'den' && /^(der|das|die)$/.test(fb)))) return ['Nur maskuline Nomen ändern sich im Akkusativ.', 'المذكّر فقط يتغيّر في Akkusativ. ' + (wn ? '«' + wn.de + '» ليس مذكّرًا، فيبقى: ' : 'الصحيح هنا: ') + b + (nom ? ' ' + nom : '') + '.'];
      if (r === 'O') return ['Wo? → Dativ: der/das → dem, die → der (im, am, in der, an der)', 'السؤال هنا «Wo?» (أين؟ بلا حركة)، لذلك تأتي حالة Dativ. الصحيح: ' + b + (nom ? ' ' + nom : '')];
      if (r === 'R') return ['Wohin? → Akkusativ: der → den, das → das, die → die (in den, ins, in die)', 'السؤال هنا «Wohin?» (إلى أين؟ مع حركة)، لذلك تأتي حالة Akkusativ. الصحيح: ' + b + (nom ? ' ' + nom : '')];
      if (r === 'D') return ['Dativ: der/das → dem, die → der, Plural → den' + (wn ? ' · ' + wn.de : ''), 'بعد حرف الجر هنا تأتي حالة Dativ. الصحيح: ' + b + (nom ? ' ' + nom : '')];
      if (genus) return ['Achten Sie auf den Artikel: ' + wn.de, 'انتبه إلى جنس الاسم: ' + wn.de + ' ← ' + b + ' ' + nom];
      return ['Der Artikel stimmt nicht: ' + b, 'أداة التعريف غير صحيحة هنا، الصحيح: ' + b];
    }
    var KURZ = /^(zum|zur|im|ins|am|ans|beim|vom)$/i;
    if (KURZ.test(a) || KURZ.test(b)) {
      var kh = ' (zu + dem = zum، zu + der = zur، in + dem = im، in + das = ins، an + dem = am، bei + dem = beim، von + dem = vom)';
      if (r === 'O') return ['Wo? → Dativ: in + dem = im, an + dem = am', 'السؤال هنا «Wo?» (بلا حركة)، لذلك تأتي حالة Dativ. الصحيح: ' + b];
      if (r === 'R') return ['Wohin? → Akkusativ: in + das = ins, an + das = ans', 'السؤال هنا «Wohin?» (مع حركة)، لذلك تأتي حالة Akkusativ. الصحيح: ' + b];
      return ['zu + dem = zum, zu + der = zur, in + dem = im, in + das = ins, bei + dem = beim, von + dem = vom', 'انتبه إلى حرف الجر مع أداة التعريف. الصحيح: ' + b];
    }
    var SEIN = /^(bin|bist|ist|sind|seid)$/i, HABEN = /^(habe|hast|hat|haben|habt)$/i;
    if (r === 'V' && (SEIN.test(a) || HABEN.test(a)) && (SEIN.test(b) || HABEN.test(b))) {
      var subj0 = sw.filter(function (t) { return t.r === 'S'; }).map(function (t) { return t.t; }).join(' ');
      if (SEIN.test(a) !== SEIN.test(b)) return ['Perfekt mit ' + (SEIN.test(b) ? 'sein' : 'haben'), SEIN.test(b) ? 'مع أفعال الحركة من مكان إلى مكان (fahren، gehen، kommen) ومع bleiben يأتي Perfekt مع sein. الصحيح: ' + b : 'أغلب الأفعال يأتي Perfekt معها مع haben. الصحيح: ' + b];
      return ['Achten Sie auf die Verbform: ' + b, 'انتبه إلى تصريف الفعل' + (subj0 ? ' مع الفاعل «' + subj0 + '»' : '') + '. الصحيح: ' + b];
    }
    var PRON_A = /^(mich|dich|ihn|sie|es|uns|euch)$/i, PRON_D = /^(mir|dir|ihm|ihr|uns|euch|ihnen)$/i;
    if ((PRON_A.test(a) || PRON_D.test(a)) && (PRON_A.test(b) || PRON_D.test(b))) {
      if (r === 'D') return ['Dativ: mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen', 'هنا يأتي الضمير في حالة Dativ. الصحيح: ' + b];
      if (r === 'A') return ['Akkusativ: mich, dich, ihn, sie, es, uns, euch', 'هنا يأتي الضمير في حالة Akkusativ. الصحيح: ' + b];
    }
    var DW = /^(dies|welch)(er|es|e|en|em)$/i;
    if (DW.test(a) && DW.test(b)) {
      if (r === 'A' && /en$/i.test(b)) return ['Akkusativ maskulin: dieser → diesen, welcher → welchen', 'مع المذكّر في حالة Akkusativ تكون النهاية ‎-en‎. الصحيح: ' + b];
      return ['Achten Sie auf die Endung: ' + b, 'نهاية dieser/welcher تتبع جنس الاسم مثل der/das/die (dieser، dieses، diese). الصحيح: ' + b];
    }
    if (r === 'E' && fa.length >= 3 && fb.length >= 3) {
      var hilf = ''; sw.forEach(function (t) { if (!hilf && t.r === 'V') hilf = t.t; });
      if (SEIN.test(hilf) || HABEN.test(hilf)) return ['Perfekt: Partizip II am Ende – ' + b, 'في Perfekt يأتي في آخر الجملة التصريف الثالث للفعل (Partizip II). الصحيح: ' + b];
      if (/^(muss|musst|müssen|müsst|kann|kannst|können|könnt|will|willst|wollen|wollt|darf|darfst|dürfen|dürft|soll|sollst|sollen|sollt|möchte|möchtest|möchten|möchtet)$/i.test(hilf)) return ['Nach dem Modalverb: Infinitiv am Ende – ' + b, 'بعد الفعل المساعد (' + hilf + ') يأتي الفعل في صيغة المصدر (Infinitiv) في آخر الجملة. الصحيح: ' + b];
    }
    if ((r === 'V' || r === 'E') && fa.length >= 3 && fb.length >= 3 && fa.slice(0, 3) === fb.slice(0, 3)) {
      var subj = sw.filter(function (t) { return t.r === 'S'; }).map(function (t) { return t.t; }).join(' ');
      return ['Achten Sie auf die Verbform: ' + b, 'انتبه إلى تصريف الفعل' + (subj ? ' مع الفاعل «' + subj + '»' : '') + '. الصحيح: ' + b];
    }
    if (op.typ === 'fehler' && tokVergleich(a, b) < 1) return ['Rechtschreibung: ' + b, 'خطأ في كتابة الكلمة. الصحيح: ' + b];
    return ['Hier passt ein anderes Wort: ' + b, 'هذه الكلمة غير صحيحة هنا. الصحيح: ' + b];
  }
  // Ergebnis: { res: true | 'fast' | false, gruende: [[de, ar]], ops, x (Lösung), alt (andere richtige Form getroffen) }
  function satzKorrektur(eingabe, x, D) {
    var E = tokens(eingabe), best = null;
    [x.de].concat(x.alt || []).forEach(function (kand, ki) {
      var L = tokens(kand), a = ausrichten(E.w, L.w);
      var gleich = E.w.map(fold).sort().join(' ') === L.w.map(fold).sort().join(' ') && fold(E.w.join(' ')) !== fold(L.w.join(' '));
      var k = gleich ? 1.5 : a.kosten;
      if (!best || k < best.k) best = { k: k, a: a, L: L, ki: ki, gleich: gleich, kand: kand };
    });
    var ops = best.a.ops, gruende = [], gesehen = {};
    for (var oi = 0; oi < ops.length - 1; oi++) {
      if (ops[oi].typ === 'extra' && ops[oi + 1].typ === 'fehler' && /^(in|an|zu|bei|von|auf)$/i.test(ops[oi].ein) && /^(zum|zur|im|ins|am|ans|beim|vom)$/i.test(ops[oi + 1].soll)) {
        ops[oi + 1].ein = ops[oi].ein + ' ' + ops[oi + 1].ein; ops.splice(oi, 1);
      }
    }
    function grund(g) { if (g && !gesehen[g[1]]) { gesehen[g[1]] = 1; gruende.push(g); } }
    var sw = best.ki === 0 ? satzWoerter(x) : best.L.w.map(function (t) { return { t: t, r: 'Z', bi: -1 }; });
    var swHaupt = satzWoerter(x);
    function rolleVon(t) { var f = fold(t), r = null; swHaupt.forEach(function (s) { if (!r && fold(s.t) === f) r = s.r; }); return r; }
    var schwer = 0, leicht = 0;
    if (best.gleich) {
      // gleiche Wörter, falsche Reihenfolge: welches Satzglied steht falsch?
      var soll = best.L.w.map(fold), ist = E.w.map(fold), rollen = ['W', 'V', 'S', 'E', 'K'], gefunden = false;
      rollen.forEach(function (ro) {
        if (gefunden) return;
        var idx = []; swHaupt.forEach(function (s, i) { if (s.r === ro) idx.push(i); });
        if (!idx.length || best.ki !== 0) return;
        if (idx.some(function (i) { var w0 = fold(swHaupt[i].t); return ist.indexOf(w0) !== soll.indexOf(w0); })) { grund(stellungsGrund(x, ro)); gefunden = true; }
      });
      if (!gefunden) grund(stellungsGrund(x, rolleVon(E.w[0]) === 'V' ? 'V' : 'X'));
      ops = E.w.map(function (t) { return { typ: 'stelle', ein: t }; });
      schwer = 1;
    } else {
      // verschobene Wörter: fehlt X + extra X → Wortstellung
      var fehlt = {}, extra = {};
      ops.forEach(function (o) { if (o.typ === 'fehlt') fehlt[fold(o.soll)] = o; if (o.typ === 'extra') extra[fold(o.ein)] = o; });
      Object.keys(fehlt).forEach(function (f) { if (extra[f]) { extra[f].typ = 'stelle'; fehlt[f].typ = 'stelle-soll'; grund(stellungsGrund(x, rolleVon(fehlt[f].soll) || 'X')); schwer++; } });
      ops.forEach(function (o) {
        if (o.typ === 'klein') { leicht++; grund(wortGrund(o, x, D, sw)); }
        else if (o.typ === 'fehler') { if (tokVergleich(o.ein, o.soll) < 1 && !ARTIKEL_RE.test(o.soll) && !GRAMM_RE.test(o.soll) && !GRAMM_RE.test(o.ein) && !(sw[o.j] && (sw[o.j].r === 'V' || sw[o.j].r === 'E') && fold(o.ein).slice(0, 3) === fold(o.soll).slice(0, 3))) leicht += 2; else schwer++; grund(wortGrund(o, x, D, sw)); }
        else if (o.typ === 'fehlt') { schwer++; grund(['Es fehlt ein Wort: ' + o.soll, 'هناك كلمة ناقصة: ' + o.soll]); }
        else if (o.typ === 'extra') { schwer++; grund(['Dieses Wort ist zu viel: ' + o.ein, 'هذه الكلمة زائدة: ' + o.ein]); }
      });
    }
    var zSoll = best.L.z;
    if (zSoll === '?' && E.z !== '?') { leicht++; grund(['Eine Frage endet mit „?“.', 'السؤال ينتهي دائمًا بعلامة الاستفهام (?).']); }
    else if (zSoll !== '?' && E.z === '?') { leicht++; grund(['Das ist keine Frage: Am Ende steht ein Punkt.', 'هذه ليست جملة سؤال، فتنتهي بنقطة (.) وليس بعلامة استفهام.']); }
    var res = schwer ? false : leicht === 0 ? true : leicht <= 2 ? 'fast' : false;
    return { res: res, gruende: gruende, ops: ops, x: x, alt: best.ki > 0 ? best.kand : null };
  }
  // Deutsche Wörter im arabischen Text als eigene LTR-Inseln (sonst springen Pfeile und Klammern)
  function ltrInseln(s) { return String(s).replace(/[A-Za-zÄÖÜäöüß(][A-Za-zÄÖÜäöüß0-9\s→\-()\/.?!]*[A-Za-zÄÖÜäöüß0-9)?!.]|[A-Za-zÄÖÜäöüß]/g, function (m) { return '\u2066' + m + '\u2069'; }); }
  function korrekturEl(K) {
    var box = el('div', 'sz-korr');
    if (K.res !== true || K.gruende.length) {
      var z = el('div', 'sz-ein'); z.dir = 'ltr';
      z.appendChild(el('span', 'ws-mini', 'Ihre Antwort: '));
      K.ops.forEach(function (o) {
        if (o.typ === 'ok') z.appendChild(el('span', 'sz-w ok', o.ein));
        else if (o.typ === 'klein' || o.typ === 'fehler') z.appendChild(add(el('span', 'sz-w'), el('s', 'sz-falsch', o.ein), el('span', 'sz-rich', o.soll)));
        else if (o.typ === 'fehlt') z.appendChild(el('span', 'sz-w sz-fehlt', '+ ' + o.soll));
        else if (o.typ === 'extra') z.appendChild(el('s', 'sz-w sz-falsch', o.ein));
        else if (o.typ === 'stelle') z.appendChild(el('span', 'sz-w sz-stelle', o.ein));
      });
      box.appendChild(z);
    }
    if (K.gruende.length) {
      var ul = el('ul', 'sz-gruende'); ul.dir = 'rtl';
      K.gruende.forEach(function (g) { var li = el('li'); add(li, el('span', 'ar', ltrInseln(g[1])), el('small', 'de', g[0])); li.lastChild.dir = 'ltr'; ul.appendChild(li); });
      box.appendChild(ul);
    }
    if (K.alt && K.res === true) box.appendChild(add(el('p', 'ws-mini'), document.createTextNode('Auch richtig · صحيح أيضًا: '), el('b', null, K.alt)));
    return box;
  }

  function satzStationen(D) {
    var X = D.satz; if (!X || !(X.saetze || []).length) return [];
    return [
      { key: dKey(D) + '#s.0', g: 's', satz: 'bau', titel: 'Satzbau verstehen', ar: 'افهم تركيب الجملة', vorschau: 'Satzbau verstehen: Regel · Satzteile · Sätze bauen', anz: 'Regel + 6 Aufgaben · قاعدة + 6 تمارين', ws: [] },
      { key: dKey(D) + '#s.1', g: 's', satz: 'schreiben', titel: 'Sätze schreiben', ar: 'اكتب الجمل بنفسك', vorschau: 'Sätze schreiben · mit Korrektur', anz: '8 Sätze · 8 جمل', ws: [] }
    ];
  }
  function satzItems(D, s) {
    var X = D.satz, SA = shuffle(X.saetze), items = [];
    if (s.satz === 'bau') {
      (X.regeln || []).forEach(function (r) { items.push({ typ: 'regel', regel: r }); });
      var mitRolle = SA.filter(function (x) { return satzBloecke(x).length >= 3; });
      mitRolle.slice(0, 3).forEach(function (x, i) {
        var bl = satzBloecke(x), da = {}; bl.forEach(function (b) { da[b.r] = (da[b.r] || 0) + 1; });
        var wahl = Object.keys(FRAGE_ROLLE).filter(function (ro) { return da[ro] === 1; });
        var ro = i === 0 && da.V === 1 ? 'V' : zufall(wahl.length ? wahl : ['V']);
        items.push({ typ: 'rolle', satzS: x, rolle: ro });
      });
      shuffle(SA.filter(function (x) { return satzBloecke(x).length >= 3; })).slice(0, 3).forEach(function (x) { items.push({ typ: 'bauen', satzS: x }); });
    } else {
      var lue = SA.filter(function (x) { return x.l; }).slice(0, 2), rest = SA.filter(function (x) { return lue.indexOf(x) < 0; });
      lue.forEach(function (x) {
        var l = luecken(x.l)[0];
        items.push({ typ: 'tippen', stumm: true, satzS: x, anw: 'Ergänzen Sie das fehlende Wort.', anwAr: 'أكمل الكلمة الناقصة بالشكل الصحيح.', satz: x.l, satzAr: x.ar + (x.li ? '  ·  (' + x.li + ')' : ''), antworten: [l], tipp: l, loesung: ohneKlammern(x.l) });
      });
      rest.slice(0, 3).forEach(function (x) { items.push({ typ: 'schreiben', satzS: x, mitWoertern: true }); });
      rest.slice(3, 6).forEach(function (x) { items.push({ typ: 'schreiben', satzS: x, mitWoertern: false }); });
    }
    return items;
  }

  function satzRueck(r, it, res, info, weiter) {
    if (info.note) r.appendChild(el('p', 'ws-mini', info.note));
    if (info.el) r.appendChild(info.el);
    if (info.text) r.appendChild(el('p', null, info.text));
    var x = it.satzS, l = el('div', 'loes sz-loes');
    l.appendChild(el('span', 'ws-mini', res === true ? 'Die Satzteile: · أجزاء الجملة:' : 'Richtig ist: · الإجابة الصحيحة:'));
    l.appendChild(bloeckeEl(satzBloecke(x), satzZeichen(x.de), true));
    add(r, l, arEl('p', null, x.ar));
    var wb = btn('btn ws-weiter', 'Weiter · التالي ↵', weiter);
    r.appendChild(wb);
    return r;
  }
  RENDER.regel = function (it, D, fertig, setTasten) {
    var R = it.regel, card = el('div', 'ws-aufgabe sz-regel');
    card.appendChild(el('span', 'ws-neu-tag', '📐 Grammatik · قاعدة'));
    var h = el('h3', 'sz-regel-titel', R.de); h.dir = 'ltr';
    add(card, h, arEl('p', 'sz-regel-ar', R.ar));
    (R.bsp || []).forEach(function (b) {
      var bx = el('div', 'sz-bsp');
      add(bx, bloeckeEl(satzBloecke(b), satzZeichen(b.de), true), arEl('p', 'ws-sub', b.ar));
      card.appendChild(bx);
    });
    if ((R.punkte || []).length) { var ul = el('ul', 'sz-punkte ar'); ul.dir = 'rtl'; R.punkte.forEach(function (p) { ul.appendChild(el('li', null, p)); }); card.appendChild(ul); }
    var ok = btn('btn ws-weiter ws-neu-ok', 'Verstanden · فهمت ✓', function () { fertig(true, { neu: true }); });
    card.appendChild(ok);
    setTasten(function (e) { if (e.key === 'Enter') { e.preventDefault(); ok.click(); } });
    return card;
  };
  RENDER.rolle = function (it, D, fertig, setTasten) {
    var x = it.satzS, bl = satzBloecke(x), F = FRAGE_ROLLE[it.rolle], card = el('div', 'ws-aufgabe');
    kopfteil(card, { anw: F[0] + ' Tippen Sie darauf.', anwAr: F[1] + ' اضغط عليه.' });
    var z = el('div', 'sz-satz sz-wahl'), knoepfe = []; z.dir = 'ltr';
    var fertigGemacht = false;
    bl.forEach(function (b, i) {
      var k = btn('sz-block-btn', b.t + (i === bl.length - 1 ? satzZeichen(x.de) : ''), function () {
        if (fertigGemacht) return; fertigGemacht = true;
        var ok = b.r === it.rolle;
        knoepfe.forEach(function (kk, j) { kk.disabled = true; if (bl[j].r === it.rolle) kk.classList.add('ok'); });
        if (!ok) k.classList.add('falsch');
        fertig(ok, { text: ok ? null : 'Das ist: ' + ROLLE[b.r][0] + ' · هذا: ' + ROLLE[b.r][1] });
      });
      knoepfe.push(k); z.appendChild(k);
    });
    add(card, z, arEl('p', 'ws-sub', x.ar));
    setTasten(function (e) { var n = parseInt(e.key, 10); if (n >= 1 && n <= knoepfe.length) knoepfe[n - 1].click(); });
    return card;
  };
  RENDER.bauen = function (it, D, fertig, setTasten) {
    var x = it.satzS, bl = satzBloecke(x), zeichen = satzZeichen(x.de), card = el('div', 'ws-aufgabe');
    kopfteil(card, { anw: 'Bauen Sie den Satz aus den Teilen.', anwAr: 'رتّب أجزاء الجملة بالترتيب الصحيح.' });
    card.appendChild(arEl('div', 'ws-frage', x.ar));
    var zeile = el('div', 'ws-zeile'), bank = el('div', 'ws-bank'), gewaehlt = [];
    zeile.dir = 'ltr'; bank.dir = 'ltr';
    var gemischt = shuffle(bl.map(function (b, i) { return { t: b.t, i: i }; }));
    if (gemischt.every(function (g, i) { return g.i === i; })) gemischt.push(gemischt.shift());
    var pr = btn('btn ws-pruefen', 'Prüfen · تحقّق', pruefen); pr.disabled = true;
    var fertigGemacht = false;
    gemischt.forEach(function (g) {
      var b = btn('ws-token', g.t, function () {
        if (b.classList.contains('weg') || fertigGemacht) return;
        b.classList.add('weg');
        var c = btn('ws-token', g.t, function () { if (fertigGemacht) return; c.remove(); b.classList.remove('weg'); gewaehlt.splice(gewaehlt.indexOf(g), 1); pr.disabled = gewaehlt.length !== bl.length; });
        zeile.appendChild(c); gewaehlt.push(g); pr.disabled = gewaehlt.length !== bl.length;
      });
      bank.appendChild(b);
    });
    function pruefen() {
      if (fertigGemacht || gewaehlt.length !== bl.length) return; fertigGemacht = true;
      var satz = gewaehlt.map(function (g) { return g.t; }).join(' ') + zeichen;
      satz = satz.charAt(0).toUpperCase() + satz.slice(1);
      var K = satzKorrektur(satz, x, D);
      var ok = K.res === true || (K.res === 'fast' && !K.ops.some(function (o) { return o.typ !== 'ok' && o.typ !== 'klein'; }));
      // Beim Bauen zählt nur die Reihenfolge (Großschreibung am Anfang kommt automatisch)
      zeile.style.borderColor = ok ? 'var(--ok)' : 'var(--bad)'; pr.hidden = true;
      fertig(ok ? true : false, { el: ok ? null : korrekturEl(K) });
    }
    add(card, zeile, bank, pr);
    setTasten(function (e) { if (e.key === 'Enter') { e.preventDefault(); pruefen(); } });
    return card;
  };
  RENDER.schreiben = function (it, D, fertig, setTasten) {
    var x = it.satzS, bl = satzBloecke(x), card = el('div', 'ws-aufgabe');
    kopfteil(card, it.mitWoertern ? { anw: 'Schreiben Sie den Satz auf Deutsch. Die Wörter helfen Ihnen.', anwAr: 'اكتب الجملة بالألمانية بنفسك. الكلمات تحت تساعدك، لكن رتّبها واكتبها كاملة.' } : { anw: 'Schreiben Sie den Satz auf Deutsch.', anwAr: 'ترجم الجملة إلى الألمانية واكتبها كاملة.' });
    card.appendChild(arEl('div', 'ws-frage', x.ar));
    function wolke() { var w = el('div', 'sz-wolke'); w.dir = 'ltr'; shuffle(bl).forEach(function (b) { w.appendChild(el('span', null, b.t)); }); return w; }
    var wk = null;
    if (it.mitWoertern) { wk = wolke(); card.appendChild(wk); }
    var inp = el('textarea', 'ws-eingabe sz-eingabe'); inp.rows = 2; inp.autocomplete = 'off'; inp.spellcheck = false; inp.setAttribute('autocapitalize', 'off'); inp.setAttribute('autocorrect', 'off'); inp.lang = 'de'; inp.dir = 'ltr';
    inp.placeholder = 'Schreiben Sie hier den ganzen Satz … · اكتب الجملة كاملة هنا';
    card.appendChild(inp);
    var um = el('div', 'ws-umlaute');
    ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü', '?'].forEach(function (zch) {
      var b = btn(null, zch, function () { var p = inp.selectionStart || inp.value.length; inp.value = inp.value.slice(0, p) + zch + inp.value.slice(inp.selectionEnd || p); inp.focus(); inp.setSelectionRange(p + 1, p + 1); pr.disabled = !inp.value.trim(); });
      b.tabIndex = -1; um.appendChild(b);
    });
    card.appendChild(um);
    var tippGenutzt = false, tippB = null;
    if (!it.mitWoertern) {
      tippB = btn('small-btn ws-tipp-btn', '💡 Wörter zeigen · أظهِر الكلمات', function () { tippGenutzt = true; tippB.hidden = true; wk = wolke(); card.insertBefore(wk, inp); inp.focus(); });
      card.appendChild(tippB);
    }
    var pr = btn('btn ws-pruefen', 'Prüfen · تحقّق', pruefen); pr.disabled = true;
    var wn = btn('small-btn ws-tipp-btn', 'Ich weiß es nicht · لا أعرف', function () { if (fertigGemacht) return; fertigGemacht = true; inp.disabled = true; pr.hidden = true; wn.hidden = true; um.hidden = true; if (tippB) tippB.hidden = true; fertig(false); });
    add(card, pr, wn);
    inp.oninput = function () { pr.disabled = !inp.value.trim(); };
    var fertigGemacht = false;
    function pruefen() {
      if (fertigGemacht || !inp.value.trim()) return; fertigGemacht = true;
      var K = satzKorrektur(inp.value, x, D), res = K.res;
      if (res === true && tippGenutzt) { res = 'fast'; K.gruende.push(['Richtig – mit Hilfe der Wörter.', 'صحيح، لكن بمساعدة الكلمات.']); }
      inp.disabled = true; inp.classList.add(res === true ? 'ok' : res === 'fast' ? 'fast' : 'falsch');
      pr.hidden = true; wn.hidden = true; um.hidden = true; if (tippB) tippB.hidden = true;
      fertig(res, { el: korrekturEl(K) });
    }
    setTasten(function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); pruefen(); } });
    return card;
  };

  // =====================================================================
  //  Start
  // =====================================================================
  // für die automatischen Tests (tools\test): keine Geheimnisse, die Daten sind ohnehin öffentlich
  var INTERN = window.WS_INTERN = { modi: modi, testItems: testItems, pruefeText: pruefeText, pluralAblenker: pluralAblenker, satzListe: satzListe, artikel: artikel, luecken: luecken, kapitelSeite: kapitelSeite, sprechbar: sprechbar, woerterbuch: function (D) { woerterbuch(D); }, pruefung: function (D) { pruefung(D); }, baueTeile: baueTeile, rollenspiel: rollenspiel, sprechkarten: sprechkarten, gespraecheSeite: gespraecheSeite, satzKorrektur: satzKorrektur, satzItems: satzItems, satzStationen: satzStationen, satzBloecke: satzBloecke, tokens: tokens, sitzung: sitzung };
  obenStats();
  if (KURS && KAP) {
    if (window.HA_TON) HA_TON.laden('ws-' + KURS);   // Liste der natürlichen Aufnahmen dieser Stufe
    ladeSkript('wortschatz/' + KURS + '/k' + KAP + '.js').then(function () {
      var D = window.WS_DATA && window.WS_DATA[KURS + '-' + KAP];
      if (!D && window.HA_ABO && HA_ABO.gesperrt('wortschatz/' + KURS + '/k' + KAP + '.js')) { leeren(app); HA_ABO.paywallInhalt(app); return; }
      if (!D) { leeren(app); app.appendChild(add(el('section', 'card'), el('h2', null, 'Dieses Kapitel kommt bald.'), arEl('p', null, 'هذا الدرس سيتوفر قريبًا.'))); return; }
      var SC = CFG.schreiben || {};
      if ((SC[KURS] || []).indexOf(+KAP) >= 0) ladeSkript('wortschatz/' + KURS + '/s' + KAP + '.js').then(function () { D.satz = window.WS_SATZ && window.WS_SATZ[KURS + '-' + KAP]; kapitelSeite(D); });
      else kapitelSeite(D);
    });
  } else { ansicht = 'uebersicht'; uebersicht(); }
})();
