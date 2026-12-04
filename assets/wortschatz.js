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
  function leeren(e) { while (e.firstChild) e.removeChild(e.firstChild); }
  function nachOben() { window.scrollTo(0, 0); }
  var TYP = { n: ['Nomen', 'اسم'], v: ['Verb', 'فعل'], x: ['Wort', 'كلمة'], z: ['Zahl', 'عدد'], w: ['Wendung', 'عبارة'] };
  var PERS = [['ich', 'ich'], ['du', 'du'], ['er', 'er/sie'], ['Sie', 'Sie']];

  // ---------- Fortschritt (localStorage) ----------
  var KEY = 'ha_ws_v1', TAG = 86400000, IV = [0, 1, 2, 4, 7, 14];
  var S = (function () { try { var j = JSON.parse(localStorage.getItem(KEY) || '{}'); return j && typeof j === 'object' ? j : {}; } catch (e) { return {}; } })();
  S.w = S.w || {}; S.xp = S.xp || 0; S.tage = S.tage || {}; S.best = S.best || {};
  if (S.ton == null) S.ton = true;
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
  function sprechText(t) { return String(t).replace(/\//g, ' oder ').replace(/…|\.\.\./g, '').replace(/\|/g, '').replace(/_/g, ' Unterstrich ').replace(/@/g, ' at '); }
  function sprich(t, langsam) {
    if (!synth || !t) return;
    try {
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
  window.addEventListener('pagehide', function () { try { if (synth) synth.cancel(); } catch (e) {} });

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
    return new Promise(function (ok) { var s = document.createElement('script'); s.src = src; s.onload = function () { ok(true); }; s.onerror = function () { ok(false); }; document.head.appendChild(s); });
  }
  function kursInfo(id) { return (CFG.kurse || []).filter(function (k) { return k.id === id; })[0]; }

  // =====================================================================
  //  Übersicht
  // =====================================================================
  function uebersicht() {
    document.title = 'Wortschatztrainer | Hannover Sprachakademie';
    var kurse = Object.keys(WSCFG);
    Promise.all(kurse.map(function (id) { return Promise.all(WSCFG[id].map(function (n) { return ladeSkript('wortschatz/' + id + '/k' + n + '.js'); })); })).then(function () {
      leeren(app); obenStats();
      var hero = add(el('section', 'ws-hero'), el('div', 'crumb'), el('h1', null, 'Wortschatztrainer'),
        arEl('p', null, 'تدرّب على كل كلمات الدرس وتعبيراته: بطاقات تعليمية، ونطق، وأدوات التعريف، وصيغ الجمع، والكتابة، والمحادثات، واختبار في نهاية كل درس.'));
      hero.querySelector('.crumb').appendChild(el('a', null, '← Übungen & Tests')).href = 'index.html';
      var gel = 0; Object.keys(S.w).forEach(function (k) { if (S.w[k].b >= 3) gel++; });
      var stats = el('div', 'ws-stats');
      [['🔥 ' + serie(), 'Tage in Folge · أيام متتالية'], ['⭐ ' + S.xp, 'XP · نقاط'], ['✅ ' + gel, 'gelernte Wörter · كلمات محفوظة'], ['📅 ' + (S.tage[heute()] || 0), 'XP heute · نقاط اليوم']].forEach(function (x) {
        add(stats, add(el('div', 'ws-stat'), el('b', null, x[0]), el('small', null, x[1])));
      });
      hero.appendChild(stats); app.appendChild(hero);

      var wie = add(el('section', 'card'), el('h2', null, 'So lernen Sie · طريقة التعلّم'));
      var ol = el('ol', 'ar'); ol.dir = 'rtl';
      ['ابدأ بالبطاقات التعليمية: استمع إلى الكلمة واقرأ معناها ومثالًا عليها.', 'تدرّب بالتمارين المختلفة: المعنى، وأداة التعريف، والجمع، والاستماع، والكتابة، والمحادثات.', 'أدِّ اختبار الدرس. الكلمات التي تخطئ فيها تعود إليك للمراجعة في الأيام التالية تلقائيًّا.']
        .forEach(function (t) { ol.appendChild(el('li', null, t)); });
      wie.appendChild(ol); app.appendChild(wie);

      kurse.forEach(function (id) {
        var K = kursInfo(id); if (!K) return;
        var sec = add(el('section', 'card'), el('h2', null, K.name));
        var grid = el('div', 'ws-kap-grid');
        K.kapitel.forEach(function (c) {
          var D = window.WS_DATA && window.WS_DATA[id + '-' + c.nr], a = el(D ? 'a' : 'div', 'ws-kap' + (D ? '' : ' soon'));
          var p = D ? kapInfo(D).prozent : 0, ring = el('div', 'ws-ring'); ring.style.setProperty('--p', p);
          ring.appendChild(el('span', null, D ? p + '%' : c.nr));
          var t = el('div', 't', 'Kapitel ' + c.nr + ': ' + c.titel);
          t.appendChild(el('small', null, D ? D.w.length + ' Wörter und Wendungen · ' + D.w.length + ' كلمة وعبارة' : 'bald · قريبًا'));
          add(a, ring, t); if (D) a.href = 'wortschatz.html?kurs=' + id + '&k=' + c.nr;
          grid.appendChild(a);
        });
        sec.appendChild(grid); app.appendChild(sec);
      });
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

  function kapitelSeite(D) {
    leeren(app); obenStats(); nachOben();
    var K = kursInfo(D.kurs) || { name: D.kurs.toUpperCase() };
    document.title = 'Wortschatz Kapitel ' + D.k + ': ' + D.titel + ' – ' + K.name + ' | Hannover Sprachakademie';
    if (!auswahl) { auswahl = {}; D.gruppen.forEach(function (g, i) { auswahl[i] = true; }); }
    var I = kapInfo(D);
    var hero = el('section', 'ws-hero'), cr = el('div', 'crumb');
    var a1 = el('a', null, 'Wortschatztrainer'); a1.href = 'wortschatz.html';
    add(cr, a1, document.createTextNode(' › ' + K.name));
    add(hero, cr, el('h1', null, 'Kapitel ' + D.k + ': ' + D.titel), arEl('p', null, 'كل كلمات الدرس ' + D.k + ' وتعبيراته في تمارين تفاعلية'));
    var stats = el('div', 'ws-stats');
    var best = S.best[dKey(D)];
    [[I.n, 'Wörter · كلمة'], [I.gelernt, 'gelernt · محفوظة'], [I.faellig, 'fällig · للمراجعة'], [best != null ? best + '%' : '–', 'Kapiteltest · الاختبار']].forEach(function (x) {
      add(stats, add(el('div', 'ws-stat'), el('b', null, String(x[0])), el('small', null, x[1])));
    });
    var bar = el('div', 'ws-bar'), bi = el('i'); bar.appendChild(bi); setTimeout(function () { bi.style.width = I.prozent + '%'; }, 30);
    add(hero, stats, bar, el('p', 'ws-mini', 'Lernfortschritt: ' + I.prozent + ' % · نسبة الإتقان'));
    hero.lastChild.style.color = '#e7eefb'; hero.lastChild.style.position = 'relative'; hero.lastChild.style.zIndex = 1; hero.lastChild.style.margin = '6px 0 0';
    app.appendChild(hero);

    // Themen
    var tsec = add(el('section', 'card'), add(el('div', 'ws-sec-titel'), el('h2', null, 'Themen · المواضيع')));
    var alleBtn = btn('ws-linkbtn', 'Alle auswählen · الكل', function () { D.gruppen.forEach(function (g, i) { auswahl[i] = true; }); kapitelSeite(D); });
    tsec.firstChild.appendChild(alleBtn);
    var chips = el('div', 'ws-chips');
    D.gruppen.forEach(function (g, i) {
      var n = D.w.filter(function (w) { return w.g === i; }).length;
      var c = btn('ws-chip' + (auswahl[i] ? ' on' : ''), null, function () {
        var an = Object.keys(auswahl).filter(function (k) { return auswahl[k]; }).length;
        if (auswahl[i] && an === 1) return;          // mindestens ein Thema
        auswahl[i] = !auswahl[i]; kapitelSeite(D);
      });
      add(c, add(el('span'), el('span', null, (auswahl[i] ? '✓ ' : '') + g.de + ' '), el('span', 'cnt', n)), el('small', null, g.ar));
      chips.appendChild(c);
    });
    add(tsec, chips, el('p', 'ws-mini', 'Die Übungen nehmen nur Wörter aus den gewählten Themen. · التمارين تشمل المواضيع المختارة فقط.'));
    app.appendChild(tsec);

    var P = pool(D);
    var M = modi(D, P);
    function karte(m, gross) {
      var b = btn('ws-modus' + (gross ? ' gross' : '') + (m.cls ? ' ' + m.cls : ''), null, m.start);
      b.disabled = !m.anzahl;
      add(b, el('span', 'ic', m.ic), add(el('span'), el('strong', null, m.de), arEl('div', null, m.ar)));
      if (gross) b.appendChild(el('span', 'go', 'Start →')); else if (m.anzahl) b.appendChild(el('span', 'badge', String(m.anzahl)));
      return b;
    }
    function abschnitt(titel, keys, grossKey) {
      var s = add(el('section'), add(el('div', 'ws-sec-titel'), el('h2', null, titel)));
      var g = el('div', 'ws-modi');
      if (grossKey) g.appendChild(karte(M[grossKey], true));
      keys.forEach(function (k) { g.appendChild(karte(M[k])); });
      s.appendChild(g); app.appendChild(s);
    }
    var empf = I.faellig > 0 ? 'wiederholen' : 'karten';
    abschnitt('1 · Lernen · تعلَّم', ['liste'].concat(empf === 'wiederholen' ? ['karten'] : []), empf);
    abschnitt('2 · Üben · تدرَّب', ['bedeutung', 'deutsch', 'artikel', 'plural', 'hoeren', 'schreiben', 'luecke', 'konj', 'satzbau', 'dialog', 'paare']);
    abschnitt('3 · Prüfen · اختبِر نفسك', [], 'test');
    var q = el('p', 'ws-quelle', 'Quelle: Netzwerk neu ' + D.kurs.toUpperCase() + ', Kapitel ' + D.k + ' – ' + (D.quelle || '') + '. Übersetzungen und Beispielsätze: Hannover Sprachakademie.');
    app.appendChild(q);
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
      liste: { ic: '📋', de: 'Wortliste', ar: 'كل كلمات الدرس مع النطق والمعنى، وإمكانية الطباعة', anzahl: D.w.length, start: function () { wortliste(D); } },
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
      dialog: { ic: '💬', de: 'Dialoge: Was passt?', ar: 'اختر الرد المناسب في المحادثة', anzahl: dlg.length, start: los('Dialoge', function () { return shuffle(dlg).slice(0, 10).map(function (x) { return aufgDialog(D, x); }); }) },
      paare: { ic: '⚡', de: 'Wortpaare', ar: 'لعبة: صِل كل كلمة بمعناها بسرعة', anzahl: P.length >= 5 ? P.length : 0, start: los('Wortpaare', function () { return [0, 1, 2].map(function () { return { typ: 'paare', ws: paarWoerter(P, D) }; }); }) },
      test: { ic: '🏆', de: 'Kapiteltest (20 Fragen)', ar: 'اختبار شامل من 20 سؤالًا على كل كلمات الدرس وتعبيراته', anzahl: D.w.length, start: los('Kapiteltest', function () { return testItems(D); }, { test: true }) }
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
    leeren(app); nachOben(); obenStats();
    var queue = items.slice(), pos = 0, erste = items.length, wertung = [], fehler = [], wiederholt = {}, start = Date.now(), xp0 = S.xp;
    var box = el('div', 'ws-sitzung');
    var kopf = el('div', 'ws-s-kopf'), bar = el('div', 'ws-bar'), bi = el('i'), zahl = el('span', 'ws-s-zahl');
    bar.appendChild(bi);
    add(kopf, btn('ws-x', '✕', function () { if (pos === 0 || confirm('Übung beenden? · هل تريد إنهاء التمرين؟')) kapitelSeite(D); }), bar, zahl);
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
      buehne.appendChild(r);
      var inp = r.querySelector('input'); if (inp) setTimeout(function () { inp.focus(); }, 60);
    }
    function fertig(it, res, info) {
      var erstversuch = !it._wdh;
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
      obenStats(); leeren(buehne); ton('ende');
      var e = el('div', 'ws-ende');
      var sterne = pz >= 90 ? 3 : pz >= 70 ? 2 : pz >= 50 ? 1 : 0, sd = el('div', 'ws-sterne');
      for (var i = 0; i < 3; i++) sd.appendChild(el('span', i < sterne ? '' : 'aus', '⭐'));
      var lob = pz >= 90 ? ['Ausgezeichnet!', 'ممتاز!'] : pz >= 70 ? ['Sehr gut!', 'جيد جدًّا!'] : pz >= 50 ? ['Gut gemacht!', 'أحسنت، واصل التدريب!'] : ['Weiter üben!', 'تدرّب أكثر وستتحسّن!'];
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
      add(bt, opt.neu ? btn('btn', 'Noch einmal · مرة أخرى', opt.neu) : null, btn('btn ws-btn2', 'Zum Kapitel · إلى الدرس', function () { kapitelSeite(D); }));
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
        var s = el('div', 'ws-frage satz'), teile = it.satz.split(/\{[^}]+\}/);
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
  //  Wortliste
  // =====================================================================
  function wortliste(D) {
    leeren(app); nachOben(); document.onkeydown = null;
    var hero = el('section', 'ws-hero'), cr = el('div', 'crumb'), zur = el('a', null, '← Kapitel ' + D.k); zur.href = 'wortschatz.html?kurs=' + D.kurs + '&k=' + D.k;
    zur.onclick = function (e) { e.preventDefault(); kapitelSeite(D); };
    cr.appendChild(zur);
    add(hero, cr, el('h1', null, 'Wortliste · Kapitel ' + D.k + ': ' + D.titel), arEl('p', null, 'قائمة كل كلمات الدرس وتعبيراته. اضغط 🔊 للاستماع، أو أخفِ المعنى لتختبر نفسك.'));
    app.appendChild(hero);
    var sec = el('section', 'card'), tools = el('div', 'ws-liste-tools'), suche = el('input', 'ws-suche');
    suche.type = 'search'; suche.placeholder = 'Suchen … · بحث …';
    var verdeckt = { de: false, ar: false };
    var tDe = btn('ws-toggle', 'Deutsch verdecken · أخفِ الألمانية', function () { verdeckt.de = !verdeckt.de; tDe.classList.toggle('on', verdeckt.de); zeichnen(); });
    var tAr = btn('ws-toggle', 'Arabisch verdecken · أخفِ العربية', function () { verdeckt.ar = !verdeckt.ar; tAr.classList.toggle('on', verdeckt.ar); zeichnen(); });
    var druck = btn('ws-toggle', '🖨 Drucken · طباعة', function () { window.print(); });
    add(tools, suche, tDe, tAr, druck);
    var leg = el('div', 'ws-legende');
    [['', 'neu · جديدة'], ['b1', 'begonnen · بدأت'], ['b3', 'fast sicher · شبه محفوظة'], ['b5', 'sicher · محفوظة']].forEach(function (x) { add(leg, add(el('span'), el('i', 'ws-punkt ' + x[0]), document.createTextNode(x[1]))); });
    var liste = el('div');
    add(sec, tools, leg, liste); app.appendChild(sec);
    suche.oninput = zeichnen;
    function verdecken(e, an) { if (an) { e.classList.add('ws-verdeckt'); e.title = 'Klicken zum Anzeigen'; e.onclick = function () { e.classList.remove('ws-verdeckt'); }; } return e; }
    function zeichnen() {
      leeren(liste); var q = fold(suche.value);
      D.gruppen.forEach(function (g, gi) {
        var ws = D.w.filter(function (w) { return w.g === gi && (!q || fold(w.de).indexOf(q) >= 0 || w.ar.indexOf(suche.value.trim()) >= 0); });
        if (!ws.length) return;
        liste.appendChild(add(el('div', 'ws-gruppe-titel'), el('h3', null, g.de), arEl('h3', null, g.ar)));
        ws.forEach(function (w) {
          var z = el('div', 'ws-zeile-w'), de = el('div', 'de');
          add(de, wortEl(w, 'b'), zusatz(w) ? el('small', null, zusatz(w)) : null);
          var b = st(D, w).b;
          add(z, audioKnopf(w.de, 'klein'), verdecken(de, verdeckt.de), verdecken(arEl('div', null, w.ar), verdeckt.ar), el('i', 'ws-punkt' + (b ? ' b' + b : '')));
          if (w.s) { var bs = el('div', 'bsp'); add(bs, el('span', null, '„' + ohneKlammern(w.s) + '“'), w.sa ? arEl('div', null, w.sa) : null); z.appendChild(bs); }
          liste.appendChild(z);
        });
      });
      if (D.dialog && D.dialog.length && !q) {
        liste.appendChild(add(el('div', 'ws-gruppe-titel'), el('h3', null, 'Redemittel: Fragen und Antworten'), arEl('h3', null, 'تعبيرات: أسئلة وأجوبة')));
        D.dialog.forEach(function (x) {
          var z = el('div', 'ws-zeile-w'), de = el('div', 'de');
          add(de, el('b', null, x.q), el('small', null, '→ ' + x.r));
          add(z, audioKnopf(x.q + ' ' + x.r, 'klein'), verdecken(de, verdeckt.de), verdecken(arEl('div', null, x.qa + ' ← ' + x.ra), verdeckt.ar), el('i'));
          liste.appendChild(z);
        });
      }
    }
    zeichnen();
  }

  // =====================================================================
  //  Start
  // =====================================================================
  // für die automatischen Tests (tools\test): keine Geheimnisse, die Daten sind ohnehin öffentlich
  var INTERN = window.WS_INTERN = { modi: modi, testItems: testItems, pruefeText: pruefeText, pluralAblenker: pluralAblenker, satzListe: satzListe, artikel: artikel, luecken: luecken, kapitelSeite: kapitelSeite, sprechbar: sprechbar };
  obenStats();
  if (KURS && KAP) {
    ladeSkript('wortschatz/' + KURS + '/k' + KAP + '.js').then(function () {
      var D = window.WS_DATA && window.WS_DATA[KURS + '-' + KAP];
      if (!D) { leeren(app); app.appendChild(add(el('section', 'card'), el('h2', null, 'Dieses Kapitel kommt bald.'), arEl('p', null, 'هذا الدرس سيتوفر قريبًا.'))); return; }
      kapitelSeite(D);
    });
  } else uebersicht();
})();
