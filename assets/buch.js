/* Hannover Sprachakademie – Audio zum Buch „DTZ sicher bestehen · Band 1“ (Version 2, 22.12.2026)
   Nur Anhören auf der Website, kein Download:
   - Dateien liegen verschlüsselt (AES-256-CBC) in buch/dtz-b1/t/*.bin
   - Den Schlüssel gibt NUR der Server heraus (Apps Script, Aktion „buch“): nach der Aktivierung mit Buchcode +
     Seitencode einer zufälligen Buchseite; ein Konto, höchstens zwei Geräte; Sperre nach 5 Fehlversuchen.
   - Abspielen über Web Audio (AudioBuffer im Speicher): kein <audio>-Element, keine Datei-URL, kein Speichern-Menü */
(function () {
  'use strict';
  var D = window.HA_BUCH; if (!D) return;
  var CFG = window.HA_CONFIG || window.CONFIG || {};
  var main = document.getElementById('buch');
  var SLUG = D.slug || 'dtz-b1', PRUEF = D.pruef || 'HA-DTZ-B1-OK';
  var schluessel = null, ctx = null;
  var spieler = { buf: null, src: null, start: 0, pos: 0, laeuft: false, id: null, titel: '', laden: 0 };
  var konto = null; try { konto = JSON.parse(localStorage.getItem('ha_konto') || 'null'); } catch (e) {}

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function b64(s) { var b = atob(s), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
  function norm(c) { return String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function geraet() {
    var g = null; try { g = localStorage.getItem('ha_geraet'); } catch (e) {}
    if (!/^[a-f0-9]{32}$/.test(g || '')) {
      var a = new Uint8Array(16); crypto.getRandomValues(a);
      g = Array.prototype.map.call(a, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
      try { localStorage.setItem('ha_geraet', g); } catch (e) {}
    }
    return g;
  }

  /* ---------- Anmeldung + Server ---------- */
  function token() {
    var t = null;
    try { t = JSON.parse(sessionStorage.getItem('ha_tok') || 'null'); } catch (e) {}
    if (t && t.uid === konto.uid && t.bis > Date.now()) return Promise.resolve(t.id);
    return fetch('https://securetoken.googleapis.com/v1/token?key=' + encodeURIComponent(CFG.firebaseApiKey), {
      method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(konto.refreshToken)
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j.id_token) throw new Error('TOKEN');
      if (j.refresh_token && j.refresh_token !== konto.refreshToken) {
        var k = null; try { k = JSON.parse(localStorage.getItem('ha_konto') || 'null'); } catch (e) {}
        if (k && k.uid === konto.uid) { k.refreshToken = j.refresh_token; konto.refreshToken = j.refresh_token; try { localStorage.setItem('ha_konto', JSON.stringify(k)); } catch (e) {} }
      }
      try { sessionStorage.setItem('ha_tok', JSON.stringify({ uid: konto.uid, id: j.id_token, bis: Date.now() + 50 * 60000 })); } catch (e) {}
      return j.id_token;
    });
  }
  function server(daten) {
    return token().then(function (tok) {
      daten.action = 'buch'; if (D.slug) daten.buch = D.slug; daten.idToken = tok; daten.geraet = geraet();
      return fetch(CFG.apiUrl, { method: 'POST', body: JSON.stringify(daten) }).then(function (r) { return r.json(); });
    });
  }
  function holen(pfad, key) {
    // ?v= nach jeder Neuverschlüsselung ändern, sonst nimmt das Handy alte Dateien aus dem Cache
    return fetch(pfad + '?v=' + ((window.HA_BUCH && HA_BUCH.version) || 1), { cache: /pruef/.test(pfad) ? 'no-store' : 'default' }).then(function (r) { if (!r.ok) throw new Error('netz'); return r.arrayBuffer(); }).then(function (ab) {
      return crypto.subtle.decrypt({ name: 'AES-CBC', iv: new Uint8Array(ab, 0, 16) }, key, new Uint8Array(ab, 16));
    });
  }
  function freischalten(b64key) {
    return crypto.subtle.importKey('raw', b64(b64key), { name: 'AES-CBC' }, false, ['decrypt']).then(function (key) {
      return holen('buch/' + SLUG + '/pruef.bin', key).then(function (x) {
        if (new TextDecoder().decode(x) !== PRUEF) throw new Error('schluessel');
        schluessel = key; liste();
      });
    });
  }
  var MELDUNG = {
    GERAETE: 'هذا الحساب مفعَّل على جهازين بالفعل (هاتف أو حاسوب أو جهاز لوحي)، وهو الحد الأقصى. إذا غيّرت جهازك، تواصل مع الأكاديمية لإعادة التعيين.',
    GESPERRT: 'تم إيقاف هذا الحساب. تواصل مع الأكاديمية.',
    SPERRE: 'أدخلت بيانات خاطئة عدة مرات. حاول مرة أخرى بعد 6 ساعات.',
    UNBESTAETIGT: 'أكِّد بريدك الإلكتروني أولًا، ثم ادخل مرة أخرى.',
    KONTO: 'انتهت جلسة الدخول. سجِّل الدخول مرة أخرى.',
    LIMIT: 'الخادم مشغول الآن. حاول بعد دقيقة.',
    FRAGE: 'انتهت مدة السؤال. حاول مرة أخرى.',
    TAG: 'وصل التفعيل اليوم إلى الحدّ الأقصى. حاول غدًا، أو تواصل مع الأكاديمية.'
  };
  function fehlerText(j) { return (j && MELDUNG[j.fehler]) || 'حدث خطأ. حاول مرة أخرى.'; }
  function hinweis(text, err) { main.textContent = ''; var b = el('section', 'bu-tuer'); b.appendChild(el('p', 'bu-msg' + (err ? ' err' : ''), text)); main.appendChild(b); return b; }

  /* ---------- Aktivierung ---------- */
  function tuer(meldung) {
    main.textContent = '';
    var box = el('section', 'bu-tuer');
    box.appendChild(el('div', 'bu-schloss', '🔒'));
    box.appendChild(el('h2', null, 'تفعيل الملفات الصوتية'));
    box.appendChild(el('p', null, 'التفعيل مرة واحدة فقط لحسابك. بعدها تستمع على هذا الجهاز وعلى جهاز ثانٍ بحد أقصى. الهاتف والحاسوب (اللابتوب) والجهاز اللوحي: كلٌّ منها يُحسب جهازًا واحدًا.'));
    var form = el('form', 'bu-form bu-akt');
    var l1 = el('label', 'bu-lbl', (D.nurCode ? '' : '1. ') + 'رمز الدخول (في الصفحة الأخيرة من الكتاب)');
    var inp = el('input'); inp.type = 'text'; inp.dir = 'ltr'; inp.lang = 'de'; inp.autocomplete = 'off'; inp.spellcheck = false; inp.placeholder = D.platzhalter || 'DTZB1-XXXXX'; inp.maxLength = 20;
    l1.appendChild(inp); form.appendChild(l1);
    var l2 = el('label', 'bu-lbl'); l2.hidden = true;
    var frage = el('span'); l2.appendChild(frage);
    var inp2 = el('input', 'bu-kurz'); inp2.type = 'text'; inp2.dir = 'ltr'; inp2.autocomplete = 'off'; inp2.spellcheck = false; inp2.placeholder = 'XXX'; inp2.maxLength = 3;
    l2.appendChild(inp2); form.appendChild(l2);
    var btn = el('button', 's-btn gold', D.nurCode ? 'تفعيل' : 'التالي'); btn.type = 'submit'; form.appendChild(btn);
    box.appendChild(form);
    var msg = el('p', 'bu-msg', meldung || ''); msg.setAttribute('role', 'status'); box.appendChild(msg);
    var phase = 'code';
    function fehler(t) { btn.disabled = false; msg.className = 'bu-msg err'; msg.textContent = t; }
    function neueFrage() {
      return server({ schritt: 'frage' }).then(function (j) {
        if (!j.ok) { if (j.aktiv) return; return fehler(fehlerText(j)); }
        if (j.kap) {
          frage.textContent = '';
          function de(s, cls) { var x = el('span', cls || null, s); x.lang = 'de'; x.dir = 'ltr'; return x; }
          var kName = D.kapitelNamen && D.kapitelNamen[j.kap];
          var seite = D.seiten && D.seiten[j.kap + '-' + j.nr];
          frage.appendChild(document.createTextNode('2. افتح الكتاب على الفصل '));
          frage.appendChild(de(j.kap, 'bu-ort'));
          if (kName) { frage.appendChild(document.createTextNode(' ')); frage.appendChild(de('(' + kName + ')')); }
          frage.appendChild(document.createTextNode('، القسم رقم ' + j.nr + ' بعنوان:'));
          frage.appendChild(de(j.titel, 'bu-abschnitt'));
          frage.appendChild(document.createTextNode('في نهاية هذا القسم رمز صغير مكتوب بجانبه '));
          frage.appendChild(de('Audio-Code'));
          frage.appendChild(document.createTextNode('، من 3 حروف أو أرقام. ستجده بعد آخر سطر في هذا القسم، قبل عنوان القسم التالي مباشرة. أما الرمز الموجود فوق عنوان هذا القسم فهو رمز القسم السابق.' + (seite ? ' في الكتاب المطبوع تجده في الصفحة ' + seite + '.' : '') + ' اكتبه هنا:'));
        } else frage.textContent = '2. افتح الكتاب على الصفحة ' + j.seite + '. في الركن السفلي بجانب رقم الصفحة رمز صغير من 3 حروف أو أرقام. اكتبه هنا:';
        l2.hidden = false; inp2.value = ''; phase = 'seite'; btn.textContent = 'تفعيل'; btn.disabled = false;
        msg.className = 'bu-msg'; msg.textContent = ''; inp2.focus();
      });
    }
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (norm(inp.value).length < 8) { fehler('اكتب رمز الدخول كاملًا كما هو في الكتاب.'); return; }
      btn.disabled = true; msg.className = 'bu-msg'; msg.textContent = 'جارٍ التحقق…';
      if (phase === 'code' && D.nurCode) { phase = 'seite'; }
      if (phase === 'code') { neueFrage().catch(function () { fehler('تعذّر الاتصال. تأكّد من الإنترنت وحاول مرة أخرى.'); }); return; }
      if (!D.nurCode && norm(inp2.value).length !== 3) { fehler('الرمز الصغير مكوَّن من 3 حروف أو أرقام.'); return; }
      server({ schritt: 'aktivieren', code: inp.value, antwort: inp2.value }).then(function (j) {
        if (j.ok && j.schluessel) return freischalten(j.schluessel).catch(function () { fehler('تم التفعيل، لكن تعذّر فتح الملفات الصوتية على هذا الجهاز. حدِّث الصفحة.'); });
        if (j.fehler === 'FALSCH') {
          var t = j.falsch === 'code' ? 'رمز الدخول غير صحيح.' : 'الرمز الصغير غير صحيح.';
          if (D.nurCode) { fehler(t + ' المحاولات المتبقية: ' + j.rest + '.'); phase = 'code'; return; }
          fehler(t + ' المحاولات المتبقية: ' + j.rest + (D.slug ? '. سنسألك عن قسم آخر.' : '. سنسألك عن صفحة أخرى.'));
          if (j.rest > 0) return neueFrage().then(function () { msg.className = 'bu-msg err'; msg.textContent = t + ' المحاولات المتبقية: ' + j.rest + (D.slug ? '. هذا قسم آخر.' : '. هذه صفحة أخرى.'); });
          return;
        }
        fehler(fehlerText(j));
      }).catch(function () { fehler('تعذّر الاتصال. تأكّد من الإنترنت وحاول مرة أخرى.'); });
    });
    main.appendChild(box); inp.focus();
  }
  /* ---------- Liste ---------- */
  function liste() {
    main.textContent = '';
    var nav = el('nav', 'bu-nav'); nav.setAttribute('aria-label', 'الفصول');
    function art(k) { return k.art || (k.id[0] === 'M' ? 'm' : 'a'); }
    D.kapitel.forEach(function (k) { var a = el('a', 'bu-chip ' + art(k), k.id); a.href = '#' + k.id; nav.appendChild(a); });
    main.appendChild(nav);
    D.kapitel.forEach(function (k) {
      var sec = el('section', 'bu-kap ' + art(k)); sec.id = k.id;
      var h = el('h2'); h.appendChild(el('span', 'bu-code', k.id)); var ht = el('span', null, k.titel); ht.lang = 'de'; ht.dir = 'ltr'; h.appendChild(ht); sec.appendChild(h);
      k.gruppen.forEach(function (g) {
        var gh = el('h3', null, g.titel); gh.lang = 'de'; gh.dir = 'ltr'; sec.appendChild(gh);
        var ul = el('ul', 'bu-tracks');
        g.tracks.forEach(function (t) {
          var li = el('li'); var b = el('button', 'bu-track' + (t.fehlt ? ' fehlt' : '')); b.type = 'button'; b.dataset.id = t.id; b.dir = 'ltr';
          b.appendChild(el('span', 'bu-play', '▶')); b.appendChild(el('span', 'bu-nr', t.nr)); var tt = el('span', 'bu-tt', t.titel); tt.lang = 'de'; b.appendChild(tt);
          if (t.fehlt) { b.disabled = true; var q = el('span', 'bu-bald', 'قريبًا'); q.dir = 'rtl'; q.lang = 'ar'; b.appendChild(q); li.appendChild(b); ul.appendChild(li); return; }
          b.addEventListener('click', function () { if (spieler.id === t.id) { umschalten(); } else { spielen(t, k.id); } });
          li.appendChild(b); ul.appendChild(li);
        });
        sec.appendChild(ul);
      });
      main.appendChild(sec);
    });
    var hinweis = el('p', 'bu-recht', 'حقوق الملفات الصوتية محفوظة. الاستماع متاح على هذا الموقع فقط لمن يملك الكتاب، ولا يجوز تسجيلها أو نشرها.');
    main.appendChild(hinweis);
    leiste();
    springen();
  }
  function springen() {
    var id = (location.hash || '').slice(1); var z = id && document.getElementById(id);
    if (z && z.classList.contains('bu-kap')) { z.scrollIntoView({ behavior: 'smooth', block: 'start' }); z.classList.add('ziel'); setTimeout(function () { z.classList.remove('ziel'); }, 2500); }
  }
  window.addEventListener('hashchange', springen);

  /* ---------- Spieler (Web Audio) ---------- */
  var L = {};
  function leiste() {
    if (L.box) return;
    L.box = el('div', 'bu-leiste'); L.box.hidden = true; L.box.dir = 'ltr';
    L.zurueck = el('button', 'bu-k', '−10'); L.zurueck.type = 'button'; L.zurueck.title = '10 ثوانٍ إلى الخلف';
    L.pp = el('button', 'bu-k bu-pp', '▶'); L.pp.type = 'button'; L.pp.title = 'تشغيل / إيقاف';
    L.vor = el('button', 'bu-k', '+10'); L.vor.type = 'button'; L.vor.title = '10 ثوانٍ إلى الأمام';
    var mitte = el('div', 'bu-mitte');
    L.titel = el('div', 'bu-ltitel'); L.titel.lang = 'de';
    L.bar = el('input', 'bu-bar'); L.bar.type = 'range'; L.bar.min = 0; L.bar.max = 1000; L.bar.value = 0; L.bar.setAttribute('aria-label', 'الموضع');
    L.zeit = el('div', 'bu-zeit', '0:00 / 0:00');
    mitte.appendChild(L.titel); mitte.appendChild(L.bar); mitte.appendChild(L.zeit);
    L.box.appendChild(L.zurueck); L.box.appendChild(L.pp); L.box.appendChild(L.vor); L.box.appendChild(mitte);
    document.body.appendChild(L.box);
    L.pp.addEventListener('click', umschalten);
    L.zurueck.addEventListener('click', function () { springeZu(jetzt() - 10); });
    L.vor.addEventListener('click', function () { springeZu(jetzt() + 10); });
    L.bar.addEventListener('input', function () { if (spieler.buf) springeZu(L.bar.value / 1000 * spieler.buf.duration); });
    setInterval(anzeigen, 250);
    document.addEventListener('visibilitychange', function () { if (document.hidden && spieler.laeuft) pause(); });
  }
  function fmt(s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  function jetzt() { return spieler.laeuft ? ctx.currentTime - spieler.start : spieler.pos; }
  function anzeigen() {
    if (!spieler.buf) return;
    var t = Math.min(jetzt(), spieler.buf.duration);
    L.zeit.textContent = fmt(t) + ' / ' + fmt(spieler.buf.duration);
    if (document.activeElement !== L.bar) L.bar.value = Math.round(t / spieler.buf.duration * 1000);
    L.pp.textContent = spieler.laeuft ? '❚❚' : '▶';
    var alle = main.querySelectorAll('.bu-track');
    for (var i = 0; i < alle.length; i++) { var an = alle[i].dataset.id === spieler.id; alle[i].classList.toggle('an', an); alle[i].firstChild.textContent = an && spieler.laeuft ? '❚❚' : '▶'; }
  }
  function quelleStopp() { if (spieler.src) { spieler.src.onended = null; try { spieler.src.stop(); } catch (e) {} spieler.src.disconnect(); spieler.src = null; } }
  // Bildschirm anlassen, solange der Ton läuft (Wake Lock; ältere Browser ignorieren es)
  var wach = null;
  function wachHalten(an) {
    if (!('wakeLock' in navigator)) return;
    if (an && !wach) navigator.wakeLock.request('screen').then(function (w) { wach = w; w.addEventListener('release', function () { if (wach === w) wach = null; }); }).catch(function () {});
    if (!an && wach) { var w = wach; wach = null; w.release().catch(function () {}); }
  }
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible' && spieler.laeuft) wachHalten(true); });
  function los(ab) {
    quelleStopp();
    var s = ctx.createBufferSource(); s.buffer = spieler.buf; s.connect(ctx.destination);
    s.onended = function () { if (spieler.src === s) { spieler.src = null; spieler.laeuft = false; spieler.pos = 0; wachHalten(false); anzeigen(); } };
    s.start(0, ab); spieler.src = s; spieler.start = ctx.currentTime - ab; spieler.laeuft = true; wachHalten(true);
  }
  function pause() { if (!spieler.laeuft) return; spieler.pos = jetzt(); quelleStopp(); spieler.laeuft = false; wachHalten(false); anzeigen(); }
  function umschalten() {
    if (!spieler.buf) return;
    if (spieler.laeuft) pause(); else { if (ctx.state === 'suspended') ctx.resume(); los(spieler.pos >= spieler.buf.duration ? 0 : spieler.pos); }
    anzeigen();
  }
  function springeZu(t) { if (!spieler.buf) return; t = Math.max(0, Math.min(t, spieler.buf.duration - 0.05)); if (spieler.laeuft) los(t); else spieler.pos = t; anzeigen(); }
  function stopp() { quelleStopp(); wachHalten(false); spieler.buf = null; spieler.laeuft = false; spieler.id = null; if (L.box) L.box.hidden = true; }
  function spielen(t, kap) {
    if (!ctx) { var AC = window.AudioContext || window.webkitAudioContext; try { ctx = new AC({ sampleRate: 24000 }); } catch (e) { ctx = new AC(); } }
    if (ctx.state === 'suspended') ctx.resume();
    quelleStopp(); spieler.buf = null; spieler.laeuft = false; spieler.pos = 0; spieler.id = t.id;
    var nr = ++spieler.laden;
    L.box.hidden = false; L.titel.textContent = kap + ' · ' + t.nr + ' · ' + t.titel; L.zeit.textContent = 'جارٍ التحميل…'; L.bar.value = 0;
    holen('buch/' + SLUG + '/t/' + t.id + '.bin', schluessel).then(function (mp3) {
      return new Promise(function (ok, nein) { ctx.decodeAudioData(mp3, ok, nein); });
    }).then(function (buf) {
      if (nr !== spieler.laden) return;
      spieler.buf = buf; los(0); anzeigen();
    }, function () { if (nr === spieler.laden) { spieler.id = null; L.zeit.textContent = 'تعذّر تشغيل الملف. حاول مرة أخرى.'; } });
    anzeigen();
  }

  /* ---------- Start ---------- */
  if (!window.crypto || !crypto.subtle) { hinweis('هذا المتصفح قديم. افتح الصفحة في Chrome أو Safari حديث.', true); return; }
  if (!konto || !konto.refreshToken || !CFG.apiUrl) { hinweis('سجِّل الدخول أولًا.', true); return; }
  hinweis('جارٍ فتح الملفات…');
  server({ schritt: 'status' }).then(function (j) {
    if (j.ok && j.schluessel) return freischalten(j.schluessel);
    if (j.ok) return tuer();
    hinweis(fehlerText(j), true);
  }).catch(function () { hinweis('تعذّر الاتصال. تأكّد من الإنترنت ثم حدِّث الصفحة.', true); });  document.addEventListener('contextmenu', function (e) { if (e.target.closest && e.target.closest('.bu-kap, .bu-leiste')) e.preventDefault(); });
})();
