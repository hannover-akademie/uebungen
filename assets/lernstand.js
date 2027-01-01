/* Hannover Sprachakademie – „Mein Lernstand“ · لوحتي (lernstand.html), Version 1, 07.12.2026
   - Serie 🔥: alle Lerntage zusammen (Wortschatz ha_ws_v1.tage, Grammatik ha_gr_v1._tage, Tagesaufgabe ha_tag_v1).
   - Tagesaufgabe 🎯: 5 Fragen pro Tag (3 Wörter + 2 Grammatik), für jeden Lernenden und Tag gleich (Startwert = Datum + Konto).
   - Wiederholen 🔁: alle fälligen Wörter aus allen Kapiteln (gleiche Abstände wie im Wortschatztrainer: 0, 1, 2, 4, 7, 14 Tage).
   - Fortschritt 📊: Wörter je Niveau, Grammatik-Einheiten mit Test.
   Gespeichert wird nur auf dem Gerät; assets/sync.js sichert es zusätzlich im Konto. */
(function () {
  'use strict';
  var CFG = window.HA_CONFIG || {};
  var app = document.getElementById('app');
  if (!app) return;
  var TAG = 86400000, IV = [0, 1, 2, 4, 7, 14], RUNDE = 20;
  var ansicht = 'start';

  // ---------- Hilfen ----------
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function leeren(e) { while (e.firstChild) e.removeChild(e.firstChild); }
  function btn(cls, text, fn) { var b = el('button', cls, text); b.type = 'button'; b.onclick = fn; return b; }
  function zwei(de, ar, cls) { var d = el('div', cls || 'ls-zwei'); add(d, el('span', 'ls-de', de), el('span', 'ls-ar ar', ar)); return d; }
  function obj(v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
  function zahl(v) { v = Number(v); return isFinite(v) ? v : 0; }
  function lesen(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function schreiben(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function heute(d) { d = d || new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function oben() { window.scrollTo(0, 0); }
  function rein(s) { return String(s == null ? '' : s).replace(/\[(?:m|f|n|p):([^\]]+)\]/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1').replace(/[{}]/g, ''); }
  function zufallVon(seed) {   // gleiche Folge für gleichen Startwert
    var h = 2166136261;
    for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () { h += 0x6D2B79F5; var t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function mischen(a, r) { a = a.slice(); r = r || Math.random; for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var skripte = {};
  function laden(src) {
    if (!skripte[src] && window.HA_ABO) skripte[src] = HA_ABO.laden(src);   // Abo: geschützte Dateien verschlüsselt laden
    if (!skripte[src]) skripte[src] = new Promise(function (ok) { var s = document.createElement('script'); s.src = src; s.onload = function () { ok(true); }; s.onerror = function () { ok(false); }; document.body.appendChild(s); });
    return skripte[src];
  }
  function kapitelLaden(id) {   // id = 'a1-3'
    var m = /^([a-z]\d)-(\d+)$/.exec(id); if (!m) return Promise.resolve(null);
    return laden('wortschatz/' + m[1] + '/k' + m[2] + '.js').then(function () { return (window.WS_DATA || {})[id] || null; });
  }
  function modulLaden(id) {
    if (!/^[a-z0-9-]+$/.test(id)) return Promise.resolve(null);
    return laden('grammatik/' + id + '.js').then(function () { return (window.GR_DATA || {})[id] || null; });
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
  function sprich(t) {
    if (!synth || !t) return;
    try { synth.cancel(); var u = new SpeechSynthesisUtterance(rein(t).replace(/\s*[\u2192\u2190\u21d2\u279c\u2794]\s*/g, ', ').replace(/\//g, ' oder ').replace(/…|\.\.\./g, '')); u.lang = stimme ? stimme.lang : 'de-DE'; if (stimme) u.voice = stimme; u.rate = 0.92; synth.speak(u); } catch (e) {}
  }

  // ---------- Lernstand lesen/schreiben (immer frisch aus dem Speicher) ----------
  function ws() { var s = obj(lesen('ha_ws_v1')); s.w = obj(s.w); s.xp = zahl(s.xp); s.tage = obj(s.tage); s.best = obj(s.best); if (s.ton == null) s.ton = true; return s; }
  function gr() { return obj(lesen('ha_gr_v1')); }
  function tg() { var t = obj(lesen('ha_tag_v1')); t.tage = obj(t.tage); t.ch = obj(t.ch); return t; }
  function xpPlus(n) { if (!n) return; var s = ws(), h = heute(); s.xp += n; s.tage[h] = zahl(s.tage[h]) + n; schreiben('ha_ws_v1', s); }
  function wortLernen(key, res) {   // wie im Wortschatztrainer
    var s = ws(), x = obj(s.w[key]), h = heute();
    x = { b: zahl(x.b), d: zahl(x.d), n: zahl(x.n) + 1, ok: zahl(x.ok) };
    if (res) { x.ok++; x.b = Math.min(5, x.b + 1); s.xp += 10; s.tage[h] = zahl(s.tage[h]) + 10; }
    else { x.b = x.b > 0 ? 1 : 0; s.tage[h] = zahl(s.tage[h]); }
    x.d = Date.now() + IV[x.b] * TAG;
    s.w[key] = x; schreiben('ha_ws_v1', s);
  }
  function lerntage() {
    var t = {}, s = ws(), g = obj(gr()._tage), d = tg(), k;
    for (k in s.tage) if (zahl(s.tage[k]) > 0) t[k] = 1;
    for (k in g) if (zahl(g[k]) > 0) t[k] = 1;
    for (k in d.tage) if (zahl(d.tage[k]) > 0) t[k] = 1;
    for (k in d.ch) if (zahl(d.ch[k]) > 0) t[k] = 1;
    return t;
  }
  function serie() {
    var t = lerntage(), n = 0, d = new Date();
    if (!t[heute(d)]) d.setDate(d.getDate() - 1);
    while (t[heute(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function faellige() {
    var s = ws(), jetzt = Date.now(), r = [];
    for (var k in s.w) if (s.w.hasOwnProperty(k)) { var x = obj(s.w[k]); if (zahl(x.n) > 0 && zahl(x.d) <= jetzt && k.indexOf('|') > 0) r.push({ key: k, d: zahl(x.d) }); }
    r.sort(function (a, b) { return a.d - b.d; });
    return r;
  }
  function kapitelBegonnen() {
    var s = ws(), c = {};
    for (var k in s.w) if (s.w.hasOwnProperty(k)) { var i = k.indexOf('|'); if (i > 0) c[k.slice(0, i)] = 1; }
    return Object.keys(c).filter(function (id) { return /^[a-z]\d-\d+$/.test(id) && (CFG.wortschatz || {})[id.split('-')[0]] && CFG.wortschatz[id.split('-')[0]].indexOf(Number(id.split('-')[1])) >= 0; });
  }
  function moduleBegonnen() {
    var g = gr(), alle = CFG.grammatik || [];
    return Object.keys(g).filter(function (m) { return m.charAt(0) !== '_' && alle.indexOf(m) >= 0; });
  }

  // ---------- Übersicht ----------
  function kachel(ic, zahlText, de, ar, cls) {
    var k = el('div', 'ls-kachel' + (cls ? ' ' + cls : ''));
    add(k, add(el('div', 'ls-k-oben'), el('span', 'ls-k-ic', ic), el('b', 'ls-k-zahl', String(zahlText))), el('div', 'ls-k-de', de), el('div', 'ls-k-ar ar', ar));
    return k;
  }
  function start() {
    ansicht = 'start'; leeren(app); oben();
    var konto = window.HA_KONTO || {}, vorname = String(konto.name || '').split(/\s+/)[0];
    var s = ws(), g = gr(), d = tg(), h = heute(), fae = faellige();
    var gelernt = 0; for (var k in s.w) if (zahl(obj(s.w[k]).b) >= 3) gelernt++;
    var mods = moduleBegonnen(), mitTest = mods.filter(function (m) { return obj(g[m]).test != null; });

    var hero = el('section', 'ls-hero');
    add(hero, el('h1', null, (vorname ? 'Hallo ' + vorname + '!' : 'Mein Lernstand')), el('p', 'ar ls-hero-ar', 'أهلًا بك! هذه لوحتك: تقدّمك كله في مكان واحد.'));
    var kacheln = el('div', 'ls-kacheln');
    add(kacheln, kachel('🔥', serie(), 'Tage in Folge', 'أيام متتالية', 'ls-feuer'), kachel('⭐', s.xp, 'XP', 'نقاط'),
      kachel('✅', gelernt, 'gelernte Wörter', 'كلمات محفوظة'), kachel('🔁', fae.length, 'Wörter fällig', 'كلمات للمراجعة', fae.length ? 'ls-warn' : ''),
      kachel('🧩', mitTest.length + ' / ' + (CFG.grammatik || []).length, 'Grammatik-Tests', 'اختبارات القواعد'));
    hero.appendChild(kacheln);
    hero.appendChild(woche());
    app.appendChild(hero);
    var plan = el('a', 'btn ghost', 'Mein Lernplan: Was lerne ich heute? · خطتي: ماذا أذاكر اليوم؟'); plan.href = 'lernplan.html'; hero.appendChild(plan);

    // Tagesaufgabe
    var c1 = el('section', 'card ls-card ls-tages');
    add(c1, add(el('h2'), el('span', null, '🎯 Tagesaufgabe '), el('span', 'ar', '· تحدّي اليوم')));
    var erg = zahl(d.ch[h]);
    if (erg > 0) {
      add(c1, zwei('Heute erledigt: ' + (erg - 1) + ' von 5 richtig. Morgen gibt es neue Fragen.', 'أنجزت تحدّي اليوم. الإجابات الصحيحة: ' + (erg - 1) + ' من 5. غدًا أسئلة جديدة.', 'ls-zwei ls-fertig'));
      c1.appendChild(btn('btn ghost', 'Noch einmal üben · تدرّب مرة أخرى', function () { tagesaufgabe(true); }));
    } else {
      add(c1, zwei('5 Fragen – jeden Tag neu: 3 Wörter und 2 Grammatikfragen.', 'خمسة أسئلة جديدة كل يوم: ثلاث كلمات وسؤالان في القواعد.'));
      c1.appendChild(btn('btn gold ls-gross', '▶ Starten · ابدأ', function () { tagesaufgabe(false); }));
    }
    app.appendChild(c1);

    // Wiederholen
    var c2 = el('section', 'card ls-card');
    add(c2, add(el('h2'), el('span', null, '🔁 Wörter wiederholen '), el('span', 'ar', '· مراجعة الكلمات')));
    if (fae.length) {
      add(c2, zwei(fae.length + (fae.length === 1 ? ' Wort ist' : ' Wörter sind') + ' heute fällig – aus allen Kapiteln.', 'عدد الكلمات المطلوب مراجعتها اليوم من كل الدروس: ' + fae.length));
      c2.appendChild(btn('btn ls-gross', '▶ Jetzt wiederholen · راجِع الآن' + (fae.length > RUNDE ? ' (' + RUNDE + ')' : ''), wiederholen));
    } else {
      add(c2, zwei(gelernt || Object.keys(s.w).length ? 'Heute ist nichts fällig. Sehr gut!' : 'Noch keine Wörter. Beginnen Sie im Wortschatztrainer.', gelernt || Object.keys(s.w).length ? 'لا توجد كلمات للمراجعة اليوم. أحسنت!' : 'لم تبدأ بعد. ابدأ من تدريب المفردات.'));
      var a = el('a', 'btn ghost', '🃏 Zum Wortschatztrainer · إلى تدريب المفردات'); a.href = 'wortschatz.html'; c2.appendChild(a);
    }
    app.appendChild(c2);

    // Fortschritt
    app.appendChild(fortschritt(s, g, mods));

    var st = el('p', 'ls-sync ar'); st.id = 'lsSync'; app.appendChild(st); syncText();
  }
  function woche() {
    var t = lerntage(), w = el('div', 'ls-woche'), d = new Date(), namen = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
    d.setDate(d.getDate() - 6);
    for (var i = 0; i < 7; i++) {
      var an = !!t[heute(d)], z = el('div', 'ls-tag' + (an ? ' an' : '') + (i === 6 ? ' heute' : ''));
      add(z, el('span', 'ls-tag-p', an ? '🔥' : '·'), el('span', 'ls-tag-n', namen[d.getDay()]));
      w.appendChild(z); d.setDate(d.getDate() + 1);
    }
    return w;
  }
  function fortschritt(s, g, mods) {
    var c = el('section', 'card ls-card');
    add(c, add(el('h2'), el('span', null, '📊 Mein Fortschritt '), el('span', 'ar', '· تقدّمي')));
    var ws_ = CFG.wortschatz || {}, tab = el('div', 'ls-niveaus');
    Object.keys(ws_).forEach(function (kurs) {
      var ges = 0, gel = 0, kap = {};
      for (var k in s.w) if (s.w.hasOwnProperty(k) && k.indexOf(kurs + '-') === 0) { ges++; if (zahl(obj(s.w[k]).b) >= 3) gel++; kap[k.split('|')[0]] = 1; }
      var z = el('a', 'ls-niveau'); z.href = 'wortschatz.html?kurs=' + kurs; z.setAttribute('data-kurs', kurs);
      var p = ges ? Math.round(gel / ges * 100) : 0;
      var bar = el('div', 'ls-bar'), f = el('span'); f.style.width = p + '%'; bar.appendChild(f);
      add(z, el('b', 'ls-lv', kurs.toUpperCase()), add(el('div', 'ls-n-t'), el('span', null, 'Gelernte Wörter: ' + gel + ' · Kapitel: ' + Object.keys(kap).length + ' / ' + ws_[kurs].length), el('small', 'ar', 'الكلمات المحفوظة: ' + gel + ' · الدروس: ' + Object.keys(kap).length + ' من ' + ws_[kurs].length)), bar);
      tab.appendChild(z);
    });
    c.appendChild(add(el('h3', 'ls-h3'), el('span', null, '🃏 Wortschatz '), el('span', 'ar', '· المفردات')));
    c.appendChild(tab);
    c.appendChild(add(el('h3', 'ls-h3'), el('span', null, '🧩 Grammatik '), el('span', 'ar', '· القواعد')));
    var mitTest = mods.filter(function (m) { return obj(g[m]).test != null; });
    if (!mods.length) {
      c.appendChild(zwei('Noch keine Grammatik-Einheit begonnen.', 'لم تبدأ أي وحدة قواعد بعد.'));
    } else {
      var schnitt = mitTest.length ? Math.round(mitTest.reduce(function (a, m) { return a + zahl(g[m].test); }, 0) / mitTest.length) : 0;
      c.appendChild(zwei('Begonnene Einheiten: ' + mods.length + ' · Tests: ' + mitTest.length + (mitTest.length ? ' (Durchschnitt ' + schnitt + ' %)' : ''), 'الوحدات التي بدأتها: ' + mods.length + ' · الاختبارات: ' + mitTest.length + (mitTest.length ? ' (المتوسط ' + schnitt + ' %)' : '')));
      var liste = el('div', 'ls-module');
      var schwach = mitTest.filter(function (m) { return zahl(g[m].test) < 80; });
      schwach.sort(function (a, b) { return zahl(g[a].test) - zahl(g[b].test); }).slice(0, 6).forEach(function (m) {
        var p = zahl(g[m].test), a = el('a', 'ls-modul' + (p >= 80 ? ' gut' : p >= 50 ? ' mittel' : ' schwach'));
        var t = el('span', 'ls-m-t', m);
        a.href = 'grammatik.html?m=' + encodeURIComponent(m); add(a, el('span', 'ls-m-p', p + ' %'), t);
        modulLaden(m).then(function (M) { if (M && M.titel) { t.textContent = M.titel; if (M.ar) t.appendChild(el('small', 'ar', M.ar)); } });
        liste.appendChild(a);
      });
      if (schwach.length) { c.appendChild(zwei('Diese Einheiten sollten Sie zuerst wiederholen:', 'ابدأ المراجعة بهذه الوحدات أولًا:', 'ls-zwei ls-klein')); c.appendChild(liste); }
    }
    return c;
  }
  function syncText() {
    var e = document.getElementById('lsSync'); if (!e) return;
    var st = (window.HA_SYNC || {}).stand;
    e.textContent = st === 'ok' ? '☁️ تقدّمك محفوظ على هذا الجهاز وفي حسابك.' : st === 'fehler' ? '⚠️ تقدّمك محفوظ على هذا الجهاز. تعذّر الحفظ في الحساب الآن، وسنحاول مرة أخرى تلقائيًّا.' : '☁️ جارٍ مزامنة تقدّمك مع حسابك …';
  }
  window.addEventListener('ha-sync', function () { if (ansicht === 'start') start(); });
  var syncPruef = setInterval(function () { syncText(); var st = (window.HA_SYNC || {}).stand; if (st === 'ok' || st === 'fehler') clearInterval(syncPruef); }, 1000);

  // ---------- Fragen bauen ----------
  function wortFrage(D, w, r) {
    var andere = D.w.filter(function (x) { return x !== w && x.ar !== w.ar && !(w.sg && x.sg === w.sg); });
    var gleich = mischen(andere.filter(function (x) { return x.t === w.t; }), r), rest = mischen(andere.filter(function (x) { return x.t !== w.t; }), r);
    var opt = [w.ar], wahl = gleich.concat(rest);   // zuerst gleiche Wortart (Nomen/Verb/Wendung …), damit die Frage nicht zu leicht ist
    for (var i = 0; i < wahl.length && opt.length < 4; i++) if (opt.indexOf(wahl[i].ar) < 0) opt.push(wahl[i].ar);
    var reihe = mischen([0, 1, 2, 3].slice(0, opt.length), r);
    return { art: 'wort', key: D.kurs + '-' + D.k + '|' + w.de, frage: w.de, de: 'Was bedeutet das?', ar: 'ما معنى هذه الكلمة؟', opt: reihe.map(function (i) { return opt[i]; }), richtig: reihe.indexOf(0), optAr: true,
      info: (w.pl ? 'Plural: ' + w.pl + ' · ' : '') + (w.s ? rein(w.s) : ''), quelle: D.kurs.toUpperCase() + ' · Kapitel ' + D.k };
  }
  function grammatikFrage(M, it, r) {
    var reihe = mischen(it.o.map(function (x, i) { return i; }), r);
    return { art: 'gram', frage: rein(it.s), de: 'Welche Antwort ist richtig?', ar: 'اختر الإجابة الصحيحة.', opt: reihe.map(function (i) { return rein(it.o[i]); }), richtig: reihe.indexOf(zahl(it.a)), optAr: false,
      info: it.w ? rein(it.w) : '', quelle: 'Grammatik · ' + (M.titel || M.id) };
  }
  function tagesFragen(seed) {
    var r = zufallVon(seed);
    var kap = kapitelBegonnen(); if (!kap.length) kap = ['a1-1', 'a1-2', 'a1-3'];
    var mods = moduleBegonnen(); if (!mods.length) mods = (CFG.grammatik || []).slice(0, 12);
    var kWahl = mischen(kap, r).slice(0, 3), mWahl = mischen(mods, r).slice(0, 2);
    return Promise.all(kWahl.map(kapitelLaden)).then(function (Ds) {
      Ds = Ds.filter(function (D) { return D && D.w && D.w.length > 4; });
      var fr = [], versuche = 0;
      function neuesWort(D) { var w = D.w[Math.floor(r() * D.w.length)]; if (!fr.some(function (f) { return f.frage === w.de; })) fr.push(wortFrage(D, w, r)); }
      while (fr.length < 3 && Ds.length && versuche++ < 60) neuesWort(Ds[fr.length % Ds.length]);
      return Promise.all(mWahl.map(modulLaden)).then(function (Ms) {
        Ms = Ms.filter(function (M) { return M && M.test; });
        var gfr = [];
        Ms.forEach(function (M) { var mc = M.test.filter(function (t) { return t.typ === 'mc' && t.o && t.o.length > 1; }); if (mc.length) gfr.push(grammatikFrage(M, mc[Math.floor(r() * mc.length)], r)); });
        versuche = 0;
        while (fr.length + gfr.length < 5 && Ds.length && versuche++ < 60) neuesWort(Ds[Math.floor(r() * Ds.length)]);
        return mischen(fr.concat(gfr), r).slice(0, 5);
      });
    });
  }

  // ---------- Quiz (Tagesaufgabe und Wiederholen) ----------
  function ladeAnzeige(de, ar) { leeren(app); oben(); add(app, add(el('section', 'card ls-card ls-mitte'), zwei(de, ar))); }
  function tagesaufgabe(nochmal) {
    ansicht = 'quiz';
    ladeAnzeige('Fragen werden geladen …', 'جارٍ تحميل الأسئلة …');
    var seed = heute() + '|' + ((window.HA_KONTO || {}).uid || '') + (nochmal ? '|' + Date.now() : '');
    tagesFragen(seed).then(function (fr) {
      if (!fr.length) { ladeAnzeige('Heute konnten keine Fragen geladen werden. Bitte später noch einmal.', 'تعذّر تحميل الأسئلة الآن. حاول لاحقًا.'); app.firstChild.appendChild(btn('btn ghost', '← Übersicht · اللوحة', start)); return; }
      quiz(fr, { titel: '🎯 Tagesaufgabe · تحدّي اليوم', ende: function (richtig) {
        var h = heute();
        if (!nochmal) { var d = tg(); d.ch[h] = Math.max(zahl(d.ch[h]), richtig + 1); d.tage[h] = 1; schreiben('ha_tag_v1', d); if (richtig === fr.length) xpPlus(20); }
        return nochmal ? null : (richtig === fr.length ? '+20 XP Bonus: alles richtig! · مكافأة: كل الإجابات صحيحة!' : null);
      } });
    });
  }
  function wiederholen() {
    ansicht = 'quiz';
    ladeAnzeige('Wörter werden geladen …', 'جارٍ تحميل الكلمات …');
    var liste = faellige().slice(0, RUNDE * 2), kap = {};
    liste.forEach(function (x) { kap[x.key.split('|')[0]] = 1; });
    Promise.all(Object.keys(kap).map(function (id) { return kapitelLaden(id).then(function (D) { return [id, D]; }); })).then(function (paare) {
      var Dm = {}; paare.forEach(function (p) { if (p[1] && p[1].w) Dm[p[0]] = p[1]; });
      var fr = [];
      liste.forEach(function (x) {
        if (fr.length >= RUNDE) return;
        var i = x.key.indexOf('|'), D = Dm[x.key.slice(0, i)], de = x.key.slice(i + 1);
        var w = D && D.w.filter(function (y) { return y.de === de; })[0];
        if (w && D.w.length > 4) fr.push(wortFrage(D, w));
      });
      if (!fr.length) { ladeAnzeige('Keine fälligen Wörter gefunden.', 'لا توجد كلمات للمراجعة.'); app.firstChild.appendChild(btn('btn ghost', '← Übersicht · اللوحة', start)); return; }
      quiz(fr, { titel: '🔁 Wiederholen · مراجعة', ende: function () { return null; } });
    });
  }
  function quiz(fr, opt) {
    var i = 0, richtig = 0;
    function zeige() {
      leeren(app); oben();
      var f = fr[i], c = el('section', 'card ls-card ls-quiz');
      var kopf = el('div', 'ls-q-kopf');
      add(kopf, el('span', 'ls-q-titel', opt.titel), el('span', 'ls-q-nr', (i + 1) + ' / ' + fr.length));
      var bar = el('div', 'ls-bar ls-q-bar'), b = el('span'); b.style.width = Math.round(i / fr.length * 100) + '%'; bar.appendChild(b);
      add(c, kopf, bar, zwei(f.de, f.ar, 'ls-zwei ls-q-auf'));
      var fz = el('div', 'ls-q-frage' + (f.art === 'wort' ? ' wort' : ''));
      fz.appendChild(el('span', null, f.frage));
      if (f.art === 'wort') { var hb = btn('ls-audio', '🔊', function () { sprich(f.frage); }); hb.title = 'Anhören · استمع'; hb.setAttribute('aria-label', hb.title); fz.appendChild(hb); }
      c.appendChild(fz);
      c.appendChild(el('div', 'ls-q-quelle', f.quelle));
      var ops = el('div', 'ls-q-opt' + (f.optAr ? ' ar' : '')), knoepfe = [];
      var fuss = el('div', 'ls-q-fuss');
      f.opt.forEach(function (o, j) {
        var k = btn('ls-o', o, function () {
          if (c.classList.contains('beantwortet')) return;
          c.classList.add('beantwortet');
          var ok = j === f.richtig; if (ok) richtig++;
          knoepfe.forEach(function (x, n) { x.disabled = true; if (n === f.richtig) x.classList.add('richtig'); else if (n === j) x.classList.add('falsch'); });
          if (f.art === 'wort' && f.key) wortLernen(f.key, ok); else if (ok) xpPlus(10);
          if (f.art === 'wort') sprich(f.frage);
          var rm = el('div', 'ls-rm ' + (ok ? 'ok' : 'bad'));
          add(rm, zwei(ok ? 'Richtig! +10 XP' : 'Leider falsch. Richtig ist: ' + f.opt[f.richtig], ok ? 'إجابة صحيحة!' : 'للأسف إجابة خاطئة. الإجابة الصحيحة مظلّلة بالأخضر.'));
          if (f.info) rm.appendChild(el('p', 'ls-info', f.info));
          fuss.appendChild(rm);
          fuss.appendChild(btn('btn ls-weiter', i + 1 < fr.length ? 'Weiter · التالي →' : 'Ergebnis · النتيجة →', function () { i++; if (i < fr.length) zeige(); else ende(); }));
        });
        knoepfe.push(k); ops.appendChild(k);
      });
      add(c, ops, fuss);
      app.appendChild(c);
    }
    function ende() {
      var extra = opt.ende(richtig);
      leeren(app); oben();
      var c = el('section', 'card ls-card ls-mitte ls-ende');
      var p = Math.round(richtig / fr.length * 100);
      add(c, el('div', 'ls-ende-ic', p === 100 ? '🏆' : p >= 60 ? '🎉' : '💪'), el('h2', null, richtig + ' / ' + fr.length + ' richtig'),
        el('p', 'ar', p === 100 ? 'ممتاز! كل الإجابات صحيحة.' : p >= 60 ? 'أحسنت! استمرّ كل يوم.' : 'لا بأس، التدريب اليومي يصنع الفرق.'));
      if (extra) c.appendChild(el('p', 'ls-bonus', extra));
      add(c, add(el('p', 'ls-ende-serie'), el('b', null, '🔥 ' + serie()), el('span', null, ' Tage in Folge · أيام متتالية')));
      var r = el('div', 'row');
      r.appendChild(btn('btn gold', '← Zur Übersicht · إلى اللوحة', start));
      var rest = faellige().length;
      if (rest) r.appendChild(btn('btn ghost', '🔁 Weiter wiederholen (' + rest + ') · تابع المراجعة', wiederholen));
      c.appendChild(r);
      app.appendChild(c);
      if (window.HA_SYNC && HA_SYNC.jetzt) HA_SYNC.jetzt();
    }
    zeige();
  }

  start();
})();
