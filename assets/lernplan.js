/* Hannover Sprachakademie – „Mein Lernplan“ (lernplan.html), Version 1, 14.12.2026
   4 Fragen → persönlicher Plan: Aufgaben für heute, Woche, Stationen A1–C1, voraussichtliches Ziel-Datum. Offen für alle, ohne Anmeldung.
   Speicher: localStorage ha_plan_v1 { neu, t, los, start, ziel, zweck, min, tage, done{id:1|0}, log{Datum:1}, heute{d,ids,wd} } (sync.js sichert ihn im Konto).
   Häkchen kommen auch automatisch aus dem Lernstand: Wortschatz (ha_ws_v1), Grammatik (ha_gr_v1), Erste Schritte, Aussprache.
   CSP: keine style-Attribute im HTML, Werte laufen über data-v (siehe setze). */
(function () {
  'use strict';
  var P = window.HA_PLAN, T = P.T, nurDe = P.nurDe, KEY = 'ha_plan_v1', $ = function (s) { return document.querySelector(s); };
  function lesen(k) { try { var o = JSON.parse(localStorage.getItem(k) || 'null'); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } }
  function leer() { return { neu: Date.now(), t: 0, los: 0, start: '', ziel: '', zweck: '', min: 45, tage: 5, done: {}, log: {}, heute: null }; }
  var S;
  function laden() {
    var a = lesen(KEY); S = leer();
    for (var k in S) if (a[k] != null) S[k] = a[k];
    if (!S.done || typeof S.done !== 'object') S.done = {}; if (!S.log || typeof S.log !== 'object') S.log = {};
    if (P.folge.indexOf(S.ziel) < 0 || (S.start !== 'null' && P.folge.indexOf(S.start) < 0)) S.los = 0;
  }
  function merken() { S.t = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function bdi(s) { return nurDe ? esc(s) : esc(s).replace(/[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß0-9 ,.!?…:–()\-\/„“’&]*[A-Za-zÄÖÜäöüß0-9.!?…)]|[A-Za-z]/g, '<bdi lang="de">$&</bdi>'); }
  function setze(ziel, html) { ziel.innerHTML = html; Array.prototype.forEach.call(ziel.querySelectorAll('[data-v]'), function (e) { e.getAttribute('data-v').split(';').forEach(function (p) { var k = p.indexOf(':'); e.style.setProperty(p.slice(0, k), p.slice(k + 1)); }); }); }
  function zahl(n, eins, zwei, wenig, viel) { return n === 1 ? eins : n === 2 ? zwei : n <= 10 ? n + ' ' + wenig : n + ' ' + viel; }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  var IC = {
    w: '<path d="M4 5h7v15H4zM13 5h7v15h-7"/>', g: '<path d="M4 18h16M4 12h10M4 6h16"/>', h: '<path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H4zM17 14h3v6h-3z"/>',
    s: '<path d="M4 5h16v11H11l-5 4v-4H4z"/>', c: '<path d="M4 20l1-5L16 4l4 4L9 19z"/>', p: '<path d="M5 12l5 5L20 6"/>', r: '<path d="M4 12a8 8 0 1 0 3-6M4 4v5h5"/>'
  };
  var ART = { w: T('كلمات', 'Wörter'), g: T('قواعد', 'Grammatik'), h: T('استماع وقراءة', 'Hören und Lesen'), s: T('تحدّث', 'Sprechen'), c: T('كتابة', 'Schreiben'), p: T('اختبار', 'Test'), r: T('مراجعة', 'Wiederholen') };
  function ic(a) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC[a] + '</svg>'; }

  // ---------- Automatische Häkchen aus dem Lernstand ----------
  var auto = {};
  function autoLesen() {
    var ws = lesen('ha_ws_v1'), gr = lesen('ha_gr_v1'), n = {}, w = ws.w || {}, pr = ws.pruef || {}, k;
    for (k in w) { var i = k.indexOf('|'); if (i > 0 && w[k] && w[k].n > 0) n[k.slice(0, i)] = (n[k.slice(0, i)] || 0) + 1; }
    auto = {};
    P.folge.forEach(function (lv) {
      P.L[lv].st.forEach(function (s) {
        s.auf.forEach(function (a) {
          var x = a.id.slice(a.id.indexOf(':') + 1), z = n[s.id] || 0, m, ok = false;
          if (s.id === 'a0-1') ok = lesen('ha_erste_schritte_' + x.slice(1)).fertig;
          else if (x === 'w1') ok = z >= 10; else if (x === 'w2') ok = z >= 40; else if (x === 'w3') ok = z >= 80;
          else if (x === 'p') ok = pr[s.id] && pr[s.id].best >= 80;
          else if ((m = /^g-(.+)$/.exec(x))) ok = gr[m[1]] && Object.keys(gr[m[1]]).length > 0;
          else if ((m = /^u-(.+)$/.exec(x))) ok = gr[m[1]] && gr[m[1]].test != null;
          else if (x === 'a' && (m = /#l(\d+)$/.exec(a.link))) ok = lesen('ha_aussprache_' + m[1]).fertig;
          if (ok) auto[a.id] = 1;
        });
      });
    });
  }
  function fertig(id) { return S.done[id] != null ? !!S.done[id] : !!auto[id]; }

  // ---------- Rechnen ----------
  var WT = { 3: [6, 1, 3], 5: [0, 1, 2, 3, 4], 6: [6, 0, 1, 2, 3, 4], 7: [0, 1, 2, 3, 4, 5, 6] };
  function ab() { return S.start === 'null' ? 'a1' : S.start; }
  function weg() { return P.folge.slice(P.folge.indexOf(ab()), P.folge.indexOf(S.ziel) + 1); }
  function stationen() { var r = []; weg().forEach(function (k) { P.L[k].st.forEach(function (s) { if (s.id === 'a0-1' && S.start !== 'null') return; r.push({ k: k, s: s }); }); }); return r; }
  function offen() { var r = []; stationen().forEach(function (x) { x.s.auf.forEach(function (a) { if (!fertig(a.id)) r.push(a); }); }); return r; }
  function mittag() { var d = new Date(); d.setHours(12, 0, 0, 0); return d; }
  function ankunft(min) { var d = mittag(); d.setDate(d.getDate() + Math.ceil(offen().reduce(function (s, a) { return s + a.min; }, 0) * 1.2 / (min * S.tage) * 7)); return d; }
  function datum(d) { return new Intl.DateTimeFormat(nurDe ? 'de-DE' : 'ar-EG-u-nu-latn', { month: 'long', year: 'numeric' }).format(d); }
  function dauer(d) {
    var m = Math.max(1, Math.round((d - mittag()) / 2629800000)), j = Math.floor(m / 12), r = m % 12;
    if (nurDe) { var mo = function (n) { return n === 1 ? 'einem Monat' : n + ' Monaten'; }, js = j === 1 ? 'einem Jahr' : j + ' Jahren'; return !j ? mo(m) : r ? js + ' und ' + mo(r) : js; }
    var a = zahl(r, 'شهر', 'شهرين', 'أشهر', 'شهرًا'), b = zahl(j, 'سنة', 'سنتين', 'سنوات', 'سنة');
    return !j ? a : r ? b + ' و' + a : b;
  }
  function wied() { return Math.max(5, Math.round(S.min / 6 / 5) * 5); }
  function tagFuellen(liste) {   // nimmt Aufgaben von vorn, bis die Tageszeit voll ist
    var zeit = S.min - wied(), r = [], su = 0;
    while (liste.length && (!r.length || su + liste[0].min <= zeit + 5)) { su += liste[0].min; r.push(liste.shift()); }
    return r;
  }
  function suchen(id) { var r = null; P.folge.forEach(function (k) { P.L[k].st.forEach(function (s) { s.auf.forEach(function (a) { if (a.id === id) r = a; }); }); }); return r; }
  function ids(l) { return l.map(function (a) { return a.id; }); }
  function heute() {   // Aufgaben bleiben den ganzen Tag gleich, auch wenn einige schon fertig sind
    var h = iso(new Date());
    if (!S.heute || S.heute.d !== h || !Array.isArray(S.heute.ids)) { S.heute = { d: h, ids: ids(tagFuellen(offen())), wd: 0 }; merken(); }
    return S.heute.ids.map(suchen).filter(Boolean);
  }
  function anteil(st) { return st.auf.filter(function (a) { return fertig(a.id); }).length / st.auf.length; }

  // ---------- Fragen ----------
  var schritt = 0;
  var ZWECK = {
    familie: [T('لمّ الشمل والسفر إلى الأسرة', 'zur Familie nach Deutschland'), 'a1', T('تأشيرة لمّ شمل الزوجين تتطلّب عادةً A1.', 'Für den Ehegattennachzug ist meist A1 nötig.')],
    ausbildung: [T('تدريب مهني Ausbildung', 'Ausbildung'), 'b1', T('تطلب معظم الجهات B1، وكثير منها يفضّل B2.', 'Meist wird B1 verlangt, oft lieber B2.')],
    arbeit: [T('العمل في ألمانيا', 'Arbeit in Deutschland'), 'b2', T('المطلوب يختلف بحسب المهنة، وB2 يفتح أبوابًا أكثر.', 'Das hängt vom Beruf ab. Mit B2 haben Sie mehr Möglichkeiten.')],
    studium: [T('الدراسة الجامعية', 'Studium'), 'c1', T('الدراسة باللغة الألمانية تتطلّب عادةً مستوى C1.', 'Für ein Studium auf Deutsch ist meist C1 nötig.')],
    leben: [T('أعيش في ألمانيا', 'Leben in Deutschland'), 'b1', T('مستوى B1 يكفي للحياة اليومية ومعظم المعاملات.', 'B1 genügt für den Alltag und die meisten Termine.')],
    hobby: [T('حبًّا في اللغة', 'aus Freude an der Sprache'), 'a2', T('هدف قريب وواضح، ويمكنك أن تكمل بعده.', 'Ein nahes, klares Ziel. Danach können Sie weitermachen.')]
  };
  function wahl(feld, wert, titel, sub, cls) { return '<button type="button" class="wahl ' + (cls || '') + (String(S[feld]) === String(wert) ? ' an' : '') + '" data-f="' + feld + '" data-w="' + wert + '"><b>' + bdi(titel) + '</b>' + (sub ? '<span>' + bdi(sub) + '</span>' : '') + '</button>'; }
  function testErgebnis() {   // fertiger Einstufungstest auf diesem Gerät → Startniveau
    var r = lesen('ha_einstufung_v3').result; if (!r || !r.niveau) return null;
    if (r.niveau === 'unter A1') return { start: 'null', text: r.niveau };
    var c = String(r.code || '').slice(0, 2).toLowerCase(); return P.folge.indexOf(c) >= 0 ? { start: c, text: r.niveau } : null;
  }
  function fragen() {
    var h = '<div class="fort" aria-hidden="true">' + [0, 1, 2, 3].map(function (i) { return '<i class="' + (i <= schritt ? 'an' : '') + '"></i>'; }).join('') + '</div>';
    if (schritt === 0) {
      var e = testErgebnis();
      h += '<h2 tabindex="-1">' + T('أين أنت الآن؟', 'Wo stehen Sie?') + '</h2>';
      if (e) h += '<p class="rat">' + (e.start === 'null' ? T('بحسب اختبار تحديد المستوى، الأنسب لك أن تبدأ من الصفر.', 'Nach Ihrem Einstufungstest beginnen Sie am besten bei null.') : T('بحسب اختبار تحديد المستوى، الأنسب لك أن تبدأ <bdi>' + e.start.toUpperCase() + '</bdi>.', 'Nach Ihrem Einstufungstest beginnen Sie am besten mit ' + e.start.toUpperCase() + '.')) + '</p>';
      h += '<div class="gitter">' + wahl('start', 'null', T('أبدأ من الصفر', 'Ich beginne bei null'), T('لا أعرف شيئًا بعد', 'noch keine Vorkenntnisse')) + wahl('start', 'a1', T('أبدأ A1', 'Ich beginne A1'), T('أعرف الحروف والأرقام', 'Alphabet und Zahlen kann ich')) + ['a2', 'b1', 'b2', 'c1'].map(function (k) { var v = P.folge[P.folge.indexOf(k) - 1].toUpperCase(); return wahl('start', k, T('أبدأ ', 'Ich beginne ') + k.toUpperCase(), T('أنهيت ' + v, v + ' habe ich fertig')); }).join('') + '</div>';
      if (!e) h += '<p class="klein">' + T('لا تعرف مستواك؟ <a href="einstufung.html">أجرِ اختبار تحديد المستوى مجانًا</a>، ثم عد إلى هنا.', 'Sie kennen Ihr Niveau nicht? <a href="einstufung.html">Machen Sie den kostenlosen Einstufungstest</a> und kommen Sie zurück.') + '</p>';
    }
    if (schritt === 1) h += '<h2 tabindex="-1">' + T('لماذا تتعلّم الألمانية؟', 'Warum lernen Sie Deutsch?') + '</h2><div class="gitter">' + Object.keys(ZWECK).map(function (z) { return wahl('zweck', z, ZWECK[z][0]); }).join('') + '</div>';
    if (schritt === 2) h += '<h2 tabindex="-1">' + T('إلى أي مستوى تريد أن تصل؟', 'Welches Niveau möchten Sie erreichen?') + '</h2><p class="rat">' + bdi(ZWECK[S.zweck][2]) + ' ' + T('تأكّد دائمًا من شروط الجهة التي ستتقدّم إليها.', 'Prüfen Sie immer die Bedingungen der zuständigen Stelle.') + '</p><div class="gitter stufen">' + P.folge.slice(P.folge.indexOf(ab())).map(function (k) { return wahl('ziel', k, k.toUpperCase(), P.L[k].name); }).join('') + '</div><button type="button" class="haupt" data-weiter>' + T('التالي', 'Weiter') + '</button>';
    if (schritt === 3) h += '<h2 tabindex="-1">' + T('كم من الوقت لديك؟', 'Wie viel Zeit haben Sie?') + '</h2><p class="feld">' + T('في اليوم الواحد', 'pro Tag') + '</p><div class="reihe">' + [20, 30, 45, 60, 90, 120].map(function (m) { return wahl('min', m, m + T(' دقيقة', ' Minuten'), '', 'kl'); }).join('') + '</div><p class="feld">' + T('أيام الدراسة في الأسبوع', 'Lerntage pro Woche') + '</p><div class="reihe">' + [3, 5, 6, 7].map(function (m) { return wahl('tage', m, m + T(' أيام', ' Tage'), '', 'kl'); }).join('') + '</div><p class="vorschau">' + T('ستصل إلى <bdi>' + S.ziel.toUpperCase() + '</bdi> تقريبًا في <b>' + datum(ankunft(S.min)) + '</b>', 'Sie erreichen ' + S.ziel.toUpperCase() + ' ungefähr im <b>' + datum(ankunft(S.min)) + '</b>') + '</p><button type="button" class="haupt" data-fertig>' + T('اعرض خطتي', 'Meinen Plan zeigen') + '</button>';
    if (schritt) h += '<button type="button" class="zurueck" data-zurueck>' + T('رجوع', 'Zurück') + '</button>';
    setze($('#lp-karte'), h);
  }
  $('#lp-karte').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var alt = schritt;
    if (b.dataset.f) {
      var f = b.dataset.f, w = b.dataset.w; S[f] = f === 'min' || f === 'tage' ? Number(w) : w;
      if (f === 'zweck') S.ziel = P.folge[Math.max(P.folge.indexOf(ZWECK[w][1]), P.folge.indexOf(ab()))];
      if (f === 'start' || f === 'zweck') schritt++;
    } else if ('weiter' in b.dataset) schritt++;
    else if ('zurueck' in b.dataset) schritt--;
    else if ('fertig' in b.dataset) { S.los = 1; S.heute = null; merken(); zeigen(); window.scrollTo(0, 0); if (window.HA_SYNC && HA_SYNC.jetzt) HA_SYNC.jetzt(); return; }
    fragen();
    var ziel = alt !== schritt ? $('#lp-karte h2') : $('#lp-karte [data-f="' + b.dataset.f + '"][data-w="' + b.dataset.w + '"]'); if (ziel) ziel.focus({ preventScroll: alt === schritt });
  });

  // ---------- Plan ----------
  var blick = null;
  function akt() { var l = stationen(); for (var i = 0; i < l.length; i++) if (anteil(l[i].s) < 1) return l[i]; return l[l.length - 1]; }
  function aufgabe(a, ok) {
    var fremd = /^http/.test(a.link);
    return '<li class="auf' + (ok ? ' ok' : '') + '"><button type="button" class="haken" data-id="' + a.id + '" aria-pressed="' + ok + '" aria-label="' + esc(a.titel) + T(': أُنجزت', ': erledigt') + '"></button><span class="aic a-' + a.art + '">' + ic(a.art) + '</span><div><small>' + ART[a.art] + ' · ' + a.min + T(' دقيقة', ' Minuten') + '</small><b>' + bdi(a.titel) + '</b>' + (a.hilfe ? '<span>' + bdi(a.hilfe) + '</span>' : '') + '</div>' + (a.link ? '<a class="los" href="' + esc(a.link) + '"' + (fremd ? ' target="_blank" rel="noopener"' : '') + '>' + T('ابدأ', 'Start') + '</a>' : '') + '</li>';
  }
  function zeichnen() {
    autoLesen();
    var W = weg(), A = akt(), H = heute(), E = ankunft(S.min), st = stationen(), alles = !offen().length;
    var tagNr = Object.keys(S.log).filter(function (d) { return d !== S.heute.d; }).length + 1;
    // Am allerersten Tag gibt es nichts zu wiederholen
    var rev = tagNr > 1 || Object.keys(auto).length ? [{ id: '__w', art: 'r', titel: T('راجع كلماتك المستحقّة اليوم', 'Fällige Wörter wiederholen'), min: wied(), link: 'lernstand.html', hilfe: T('المراجعة أولًا، ثم الجديد.', 'Zuerst wiederholen, dann Neues lernen.') }] : [];
    var n = H.filter(function (a) { return fertig(a.id); }).length + (rev.length && S.heute.wd ? 1 : 0), von = H.length + rev.length, zu = n === von;
    setze($('#lp-titel'), T('خطتك ' + (S.start === 'null' ? 'من الصفر' : 'من <bdi>' + S.start.toUpperCase() + '</bdi>') + ' إلى <bdi>' + S.ziel.toUpperCase() + '</bdi>', 'Ihr Plan von ' + (S.start === 'null' ? 'null' : S.start.toUpperCase()) + ' bis ' + S.ziel.toUpperCase()));
    setze($('#lp-ankunft'), '<b>' + datum(E) + '</b><span>' + T('موعد وصولك المتوقّع، بعد ', 'voraussichtlich am Ziel, in ') + dauer(E) + '</span>');
    var mehr = S.min < 120 ? S.min + (S.min < 60 ? 15 : 30) : 0;
    setze($('#lp-hebel'), mehr && !alles ? T('لو ذاكرت ' + mehr + ' دقيقة يوميًا بدلًا من ' + S.min + '، تصل في <b>' + datum(ankunft(mehr)) + '</b>.', 'Mit ' + mehr + ' statt ' + S.min + ' Minuten am Tag sind Sie schon im <b>' + datum(ankunft(mehr)) + '</b> am Ziel.') : '');
    var B = blick || A.k;
    setze($('#lp-linie'), W.map(function (k) {
      var ss = st.filter(function (x) { return x.k === k; }), p = ss.reduce(function (s, x) { return s + anteil(x.s); }, 0) / ss.length;
      return '<button type="button" class="ab' + (B === k ? ' an' : '') + '" aria-pressed="' + (B === k) + '" data-k="' + k + '" data-v="--f:' + P.L[k].farbe + ';--p:' + (p * 100).toFixed(1) + '%"><span class="schild" lang="de">' + k.toUpperCase() + '</span><span class="gleis"><i></i>' + ss.map(function (x) { return '<em class="' + (anteil(x.s) >= 1 ? 'ok' : x.s === A.s ? 'hier' : '') + '"></em>'; }).join('') + '</span><small>' + P.L[k].name + ' · ' + T(zahl(ss.length, 'محطة', 'محطتان', 'محطات', 'محطة'), ss.length + ' Stationen') + '</small></button>';
    }).join('') + '<div class="endstation"><b lang="de">' + S.ziel.toUpperCase() + '</b><small>' + T('هدفك', 'Ihr Ziel') + '</small></div>');
    // Heute
    var frei = WT[S.tage].indexOf(new Date().getDay()) < 0 && tagNr > 1;
    setze($('#lp-heute'), '<div class="hkopf"><div><h2>' + (tagNr === 1 ? T('اليوم الأول', 'Ihr erster Tag') : T('مهام اليوم', 'Heute')) + '</h2><p>' + T('المحطة ', 'Station ') + esc(A.s.nr) + ': <bdi lang="de">' + esc(A.s.titel) + '</bdi></p></div><div class="ring" data-v="--r:' + (von ? n / von * 360 : 360) + 'deg"><b>' + n + '/' + von + '</b></div></div>'
      + (frei && !n ? '<p class="rat">' + T('اليوم يوم راحة في خطتك. إن أردت أن تذاكر، فهذه مهامك القادمة.', 'Heute haben Sie laut Plan frei. Wenn Sie möchten, sind das Ihre nächsten Aufgaben.') + '</p>' : '')
      + '<ul>' + rev.concat(H).map(function (a) { return aufgabe(a, a.id === '__w' ? !!S.heute.wd : fertig(a.id)); }).join('') + '</ul>'
      + (alles ? '<div class="geschafft"><b>' + T('وصلت إلى هدفك. ألف مبروك!', 'Sie sind am Ziel. Herzlichen Glückwunsch!') + '</b> ' + T('اصنع خطة جديدة للمستوى التالي.', 'Machen Sie einen neuen Plan für das nächste Niveau.') + '</div>'
        : zu ? '<div class="geschafft"><b>' + T('أنهيت يومك.', 'Für heute fertig.') + '</b> ' + T('أغلق الكتاب واسترح، فالنوم جزء من الحفظ. مهام يومك التالي ستظهر هنا.', 'Machen Sie Pause: Auch im Schlaf lernt das Gedächtnis. Die nächsten Aufgaben erscheinen hier am nächsten Tag.') + '<button type="button" class="alles" data-mehr>' + T('أريد المزيد اليوم', 'Ich möchte heute noch mehr') + '</button></div>'
        : '<p class="hinw">' + T('بعد كل مهمة عد إلى هنا وعلّم عليها. تمارين الكلمات والقواعد تُعلَّم تلقائيًا.', 'Kommen Sie nach jeder Aufgabe zurück und haken Sie sie ab. Wörter und Grammatik werden automatisch abgehakt.') + '</p>'));
    // Anmeldung
    var k = lesen('ha_konto'), drin = k.uid && k.verified;
    setze($('#lp-konto'), drin ? '' : '<div class="konto"><p><b>' + T('احفظ خطتك في حسابك', 'Plan im Konto speichern') + '</b> ' + T('الخطة محفوظة الآن على هذا الجهاز فقط. بحساب مجاني تفتحها على أي جهاز، وتدخل إلى كل التمارين.', 'Der Plan ist jetzt nur auf diesem Gerät gespeichert. Mit einem kostenlosen Konto öffnen Sie ihn überall und können alle Übungen machen.') + '</p><a class="haupt" href="konto.html?weiter=lernplan.html">' + T('حساب مجاني', 'Kostenloses Konto') + '</a></div>');
    // Woche
    var da = {}; S.heute.ids.forEach(function (i) { da[i] = 1; });
    var q = offen().filter(function (x) { return !da[x.id]; }), tage = [];
    for (var i = 0; i < 7; i++) {
      var x = mittag(); x.setDate(x.getDate() + i);
      var lern = i === 0 || WT[S.tage].indexOf(x.getDay()) >= 0, l = i === 0 ? H : lern ? tagFuellen(q) : [];
      tage.push('<div class="tag' + (i ? '' : ' jetzt') + (lern ? '' : ' frei') + '"><b>' + (i ? new Intl.DateTimeFormat(nurDe ? 'de-DE' : 'ar', { weekday: 'long' }).format(x) : T('اليوم', 'Heute')) + '</b>' + (lern ? '<ul>' + l.map(function (a) { return '<li><span class="aic a-' + a.art + '">' + ic(a.art) + '</span><span>' + bdi(a.titel) + '</span></li>'; }).join('') + '</ul>' : '<p>' + T('راحة. اسمع أغنية ألمانية إن أردت.', 'Frei. Hören Sie ein deutsches Lied, wenn Sie möchten.') + '</p>') + '</div>');
    }
    setze($('#lp-woche'), tage.join(''));
    // Stationen
    setze($('#lp-sttitel'), T('محطات <bdi>' + B.toUpperCase() + '</bdi>', 'Stationen ' + B.toUpperCase()));
    var kasten = $('#lp-stationen'); kasten.style.setProperty('--f', P.L[B].farbe);
    setze(kasten, st.filter(function (y) { return y.k === B; }).map(function (y) {
      var s = y.s, p = anteil(s), h = s === A.s, std = Math.round(s.auf.reduce(function (a, b) { return a + b.min; }, 0) * 1.2 / 60), ok = s.auf.filter(function (a) { return fertig(a.id); }).length;
      return '<details class="st' + (p >= 1 ? ' ok' : h ? ' hier' : '') + '"' + (h ? ' open' : '') + '><summary><span class="punkt">' + (p >= 1 ? '' : esc(s.nr)) + '</span><span class="stx"><b lang="de" dir="ltr">' + esc(s.titel) + '</b><span>' + T('بعدها تستطيع أن: ', 'Danach können Sie: ') + bdi(s.kann) + '</span></span><span class="std">' + (h ? '<em>' + T('أنت هنا', 'Sie sind hier') + '</em>' : '') + T(zahl(std, 'ساعة', 'ساعتان', 'ساعات', 'ساعة'), std + ' Stunden') + '</span></summary><div class="inh">'
        + (s.gr.length ? '<p><strong>' + T('القواعد', 'Grammatik') + '</strong> <span dir="ltr" lang="de">' + s.gr.map(esc).join(' · ') + '</span></p>' : '') + (s.art.length ? '<p><strong>' + T('القراءة والاستماع', 'Lesen und Hören') + '</strong> <span dir="ltr" lang="de">' + s.art.map(esc).join(' · ') + '</span></p>' : '')
        + '<p><strong>' + T('المهام', 'Aufgaben') + '</strong> ' + T('أنجزت ' + ok + ' من ' + s.auf.length, ok + ' von ' + s.auf.length + ' erledigt') + '</p>'
        + (p < 1 && !h ? '<button type="button" class="sprung" data-s="' + s.id + '">' + T('أعرف ما قبلها، ابدأ من هنا', 'Das davor kann ich schon, hier beginnen') + '</button>' : '') + '</div></details>';
    }).join(''));
  }
  function zeigen() {
    $('#lp-start').hidden = !!S.los; $('#lp-plan').hidden = !S.los;
    if (S.los) zeichnen(); else { autoLesen(); fragen(); }
  }
  function lerntag() {   // zählt auch für die Serie im Lernstand
    var h = S.heute.d; S.log[h] = 1;
    try { var t = lesen('ha_tag_v1'); t.tage = t.tage || {}; t.tage[h] = t.tage[h] || 1; localStorage.setItem('ha_tag_v1', JSON.stringify(t)); } catch (e) {}
  }
  $('#lp-plan').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var y = b.dataset;
    if (y.id === '__w') { S.heute.wd = S.heute.wd ? 0 : 1; if (S.heute.wd) lerntag(); }
    else if (y.id) { var an = !fertig(y.id); S.done[y.id] = an ? 1 : 0; if (an) lerntag(); }
    else if ('mehr' in y) S.heute.ids = S.heute.ids.concat(ids(tagFuellen(offen())));
    else if (y.k) { blick = y.k; zeichnen(); return; }
    else if (y.s) {
      if (!b.dataset.sicher) { b.dataset.sicher = 1; b.textContent = T('متأكد؟ اضغط مرة أخرى لتخطّي كل ما قبلها', 'Sicher? Noch einmal klicken, um alles davor zu überspringen'); return; }
      var l = stationen(); for (var i = 0; i < l.length && l[i].s.id !== y.s; i++) l[i].s.auf.forEach(function (a) { S.done[a.id] = 1; }); S.heute = null; blick = null;
    }
    else if ('neu' in y) {
      if (!b.dataset.sicher) { b.dataset.sicher = 1; b.textContent = T('متأكد؟ اضغط مرة أخرى لحذف الخطة الحالية', 'Sicher? Noch einmal klicken, um den jetzigen Plan zu löschen'); return; }
      b.textContent = T('ابدأ خطة جديدة', 'Neuen Plan beginnen'); delete b.dataset.sicher; S = leer(); schritt = 0; blick = null;
    }
    else if ('zeit' in y) { S.los = 0; schritt = 3; S.heute = null; }
    else return;
    merken(); zeigen();
    if ('neu' in y || 'zeit' in y) window.scrollTo(0, 0);
    else if (y.s) $('#lp-heute').scrollIntoView({ block: 'center' });
    else if (y.id) { var z = $('#lp-heute [data-id="' + y.id + '"]'); if (z) z.focus({ preventScroll: true }); }
  });
  // Zurück von einer Übung oder neuer Stand aus dem Konto: Plan neu lesen
  function auffrischen() { if ($('#lp-plan').hidden && schritt > 0) return; laden(); zeigen(); }
  window.addEventListener('pageshow', function (e) { if (e.persisted) auffrischen(); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) auffrischen(); });
  window.addEventListener('ha-sync', auffrischen);
  laden(); zeigen();
})();
