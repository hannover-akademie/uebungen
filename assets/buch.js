/* Hannover Sprachakademie – Audio zum Buch „DTZ sicher bestehen · Band 1“
   Nur Anhören auf der Website, kein Download:
   - Dateien liegen verschlüsselt (AES-256-CBC) in buch/dtz-b1/t/*.bin
   - Schlüssel = PBKDF2-SHA256(Code aus dem Buch) – der Code steht nirgends auf der Website
   - Abspielen über Web Audio (AudioBuffer im Speicher): kein <audio>-Element, keine Datei-URL, kein Speichern-Menü */
(function () {
  'use strict';
  var D = window.HA_BUCH; if (!D) return;
  var SPEICHER = 'ha_buch_dtzb1';
  var main = document.getElementById('buch');
  var schluessel = null, ctx = null;
  var spieler = { buf: null, src: null, start: 0, pos: 0, laeuft: false, id: null, titel: '', laden: 0 };

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function b64(s) { var b = atob(s), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
  function norm(c) { c = String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); if (c.length === 5) c = 'DTZB1' + c; return c; }

  function ableiten(code) {
    var enc = new TextEncoder();
    return crypto.subtle.importKey('raw', enc.encode(code), 'PBKDF2', false, ['deriveKey']).then(function (basis) {
      return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64(D.salz), iterations: D.runden, hash: 'SHA-256' }, basis, { name: 'AES-CBC', length: 256 }, false, ['decrypt']);
    });
  }
  function holen(pfad, key) {
    return fetch(pfad, { cache: 'force-cache' }).then(function (r) { if (!r.ok) throw new Error('netz'); return r.arrayBuffer(); }).then(function (ab) {
      return crypto.subtle.decrypt({ name: 'AES-CBC', iv: new Uint8Array(ab, 0, 16) }, key, new Uint8Array(ab, 16));
    });
  }
  function pruefen(code) {
    return ableiten(code).then(function (key) {
      return holen('buch/dtz-b1/pruef.bin', key).then(function (x) {
        if (new TextDecoder().decode(x) !== 'HA-DTZ-B1-OK') throw new Error('falsch');
        return key;
      }, function (e) { if (e && e.message === 'netz') throw e; throw new Error('falsch'); });
    });
  }

  /* ---------- Code-Eingabe ---------- */
  function tuer(meldung) {
    main.textContent = '';
    var box = el('section', 'bu-tuer');
    box.appendChild(el('div', 'bu-schloss', '🔒'));
    box.appendChild(el('h2', null, 'أدخل رمز الدخول'));
    box.appendChild(el('p', null, 'تجد الرمز في الصفحة الأخيرة من الكتاب. تكتبه مرة واحدة فقط على هذا الجهاز.'));
    var form = el('form', 'bu-form');
    var inp = el('input'); inp.type = 'text'; inp.dir = 'ltr'; inp.lang = 'de'; inp.autocomplete = 'off'; inp.spellcheck = false; inp.placeholder = 'DTZB1-XXXXX'; inp.maxLength = 20; inp.setAttribute('aria-label', 'رمز الدخول');
    var btn = el('button', 's-btn gold', 'فتح الملفات'); btn.type = 'submit';
    form.appendChild(inp); form.appendChild(btn); box.appendChild(form);
    var msg = el('p', 'bu-msg', meldung || ''); msg.setAttribute('role', 'status'); box.appendChild(msg);
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var code = norm(inp.value); if (code.length < 8) { msg.textContent = 'اكتب الرمز كاملًا كما هو في الكتاب.'; return; }
      btn.disabled = true; msg.className = 'bu-msg'; msg.textContent = 'جارٍ التحقق…';
      pruefen(code).then(function (key) {
        try { localStorage.setItem(SPEICHER, code); } catch (e) {}
        schluessel = key; liste();
      }, function (e) {
        btn.disabled = false; msg.className = 'bu-msg err';
        msg.textContent = e && e.message === 'netz' ? 'تعذّر الاتصال بالموقع. تأكّد من الإنترنت وحاول مرة أخرى.' : 'الرمز غير صحيح. اكتبه كما هو في الصفحة الأخيرة من الكتاب.';
      });
    });
    main.appendChild(box); inp.focus();
  }

  /* ---------- Liste ---------- */
  function liste() {
    main.textContent = '';
    var nav = el('nav', 'bu-nav'); nav.setAttribute('aria-label', 'الفصول');
    D.kapitel.forEach(function (k) { var a = el('a', 'bu-chip ' + (k.id[0] === 'M' ? 'm' : 'a'), k.id); a.href = '#' + k.id; nav.appendChild(a); });
    main.appendChild(nav);
    D.kapitel.forEach(function (k) {
      var sec = el('section', 'bu-kap ' + (k.id[0] === 'M' ? 'm' : 'a')); sec.id = k.id;
      var h = el('h2'); h.appendChild(el('span', 'bu-code', k.id)); var ht = el('span', null, k.titel); ht.lang = 'de'; ht.dir = 'ltr'; h.appendChild(ht); sec.appendChild(h);
      k.gruppen.forEach(function (g) {
        var gh = el('h3', null, g.titel); gh.lang = 'de'; gh.dir = 'ltr'; sec.appendChild(gh);
        var ul = el('ul', 'bu-tracks');
        g.tracks.forEach(function (t) {
          var li = el('li'); var b = el('button', 'bu-track'); b.type = 'button'; b.dataset.id = t.id; b.dir = 'ltr';
          b.appendChild(el('span', 'bu-play', '▶')); b.appendChild(el('span', 'bu-nr', t.nr)); var tt = el('span', 'bu-tt', t.titel); tt.lang = 'de'; b.appendChild(tt);
          b.addEventListener('click', function () { if (spieler.id === t.id) { umschalten(); } else { spielen(t, k.id); } });
          li.appendChild(b); ul.appendChild(li);
        });
        sec.appendChild(ul);
      });
      main.appendChild(sec);
    });
    var hinweis = el('p', 'bu-recht', 'حقوق الملفات الصوتية محفوظة. الاستماع متاح على هذا الموقع فقط لمن يملك الكتاب، ولا يجوز تسجيلها أو نشرها.');
    main.appendChild(hinweis);
    var abm = el('button', 'bu-abmelden', 'حذف الرمز من هذا الجهاز'); abm.type = 'button';
    abm.addEventListener('click', function () { stopp(); try { localStorage.removeItem(SPEICHER); } catch (e) {} schluessel = null; tuer(); });
    main.appendChild(abm);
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
  function los(ab) {
    quelleStopp();
    var s = ctx.createBufferSource(); s.buffer = spieler.buf; s.connect(ctx.destination);
    s.onended = function () { if (spieler.src === s) { spieler.src = null; spieler.laeuft = false; spieler.pos = 0; anzeigen(); } };
    s.start(0, ab); spieler.src = s; spieler.start = ctx.currentTime - ab; spieler.laeuft = true;
  }
  function pause() { if (!spieler.laeuft) return; spieler.pos = jetzt(); quelleStopp(); spieler.laeuft = false; anzeigen(); }
  function umschalten() {
    if (!spieler.buf) return;
    if (spieler.laeuft) pause(); else { if (ctx.state === 'suspended') ctx.resume(); los(spieler.pos >= spieler.buf.duration ? 0 : spieler.pos); }
    anzeigen();
  }
  function springeZu(t) { if (!spieler.buf) return; t = Math.max(0, Math.min(t, spieler.buf.duration - 0.05)); if (spieler.laeuft) los(t); else spieler.pos = t; anzeigen(); }
  function stopp() { quelleStopp(); spieler.buf = null; spieler.laeuft = false; spieler.id = null; if (L.box) L.box.hidden = true; }
  function spielen(t, kap) {
    if (!ctx) { var AC = window.AudioContext || window.webkitAudioContext; try { ctx = new AC({ sampleRate: 24000 }); } catch (e) { ctx = new AC(); } }
    if (ctx.state === 'suspended') ctx.resume();
    quelleStopp(); spieler.buf = null; spieler.laeuft = false; spieler.pos = 0; spieler.id = t.id;
    var nr = ++spieler.laden;
    L.box.hidden = false; L.titel.textContent = kap + ' · ' + t.nr + ' · ' + t.titel; L.zeit.textContent = 'جارٍ التحميل…'; L.bar.value = 0;
    holen('buch/dtz-b1/t/' + t.id + '.bin', schluessel).then(function (mp3) {
      return new Promise(function (ok, nein) { ctx.decodeAudioData(mp3, ok, nein); });
    }).then(function (buf) {
      if (nr !== spieler.laden) return;
      spieler.buf = buf; los(0); anzeigen();
    }, function () { if (nr === spieler.laden) { spieler.id = null; L.zeit.textContent = 'تعذّر تشغيل الملف. حاول مرة أخرى.'; } });
    anzeigen();
  }

  /* ---------- Start ---------- */
  if (!window.crypto || !crypto.subtle) { main.appendChild(el('p', 'bu-msg err', 'هذا المتصفح قديم. افتح الصفحة في Chrome أو Safari حديث.')); return; }
  var gespeichert = null; try { gespeichert = localStorage.getItem(SPEICHER); } catch (e) {}
  if (gespeichert) {
    main.appendChild(el('p', 'bu-msg', 'جارٍ فتح الملفات…'));
    pruefen(norm(gespeichert)).then(function (key) { schluessel = key; liste(); }, function () { tuer(); });
  } else tuer();
  document.addEventListener('contextmenu', function (e) { if (e.target.closest && e.target.closest('.bu-kap, .bu-leiste')) e.preventDefault(); });
})();
