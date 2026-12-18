/* Hannover Sprachakademie – Hanna, KI-Gesprächspartnerin (Seite hanna.html)
   Server: eigene Apps-Script-Web-App (CFG.hannaUrl, Quelle apps-script/hanna/Code.gs). Verlauf nur im Browser (sessionStorage). */
(function () {
  'use strict';
  var CFG = window.HA_CONFIG || {};
  var $ = function (id) { return document.getElementById(id); };
  var chat = $('chat'), form = $('form'), feld = $('text'), mic = $('mic'), orb = $('orb'), statusEl = $('status'), vorschl = $('vorschlaege');
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function lesen(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }

  var konto = lesen('ha_konto') || {};
  var vorname = String((window.HA_KONTO && window.HA_KONTO.name) || konto.name || '').split(' ')[0];
  var st = lesen('ha_hanna') || {};
  var modus = st.modus || 'gespraech', niveau = st.niveau || 'A2';
  var verlauf = [];   // [{r:'u'|'h', t}]
  var laeuft = false;

  var START = {
    gespraech: function () { return { de: 'Hallo' + (vorname ? ' ' + vorname : '') + '! Ich bin Hanna. Worüber möchtest du heute auf Deutsch sprechen?', ar: 'مرحبًا! أنا هانا. عن أيّ موضوع تريد أن نتحدّث اليوم بالألمانية؟' }; },
    pruefung: function () { return { de: 'Willkommen zur Übungsprüfung Sprechen auf Niveau ' + niveau + '. Ich bin heute deine Prüferin. Schreib „Start“, wenn du bereit bist. Mit „Ende“ bekommst du deine Bewertung.', ar: 'أهلًا بك في امتحان المحادثة التجريبي. اكتب «Start» عندما تكون جاهزًا، واكتب «Ende» لتحصل على التقييم.' }; },
    hilfe: function () { return { de: '', ar: 'مرحبًا! أنا هانا، مساعدة أكاديمية هانوفر. اسألني عن الدورات والأسعار والمواعيد أو عن أيّ صفحة في الموقع.' }; }
  };
  var VORSCHLAEGE = {
    gespraech: ['Ich möchte mich vorstellen.', 'Was hast du heute gemacht?', 'Lass uns über Essen sprechen.', 'Hilf mir bei einem Termin beim Arzt.'],
    pruefung: ['Start'],
    hilfe: ['من أين أبدأ؟', 'كم سعر دورة B1؟', 'أين أجد تمارين القواعد؟', 'كيف أسجّل في دورة؟']
  };

  // ---------- Anmeldung: frisches ID-Token (wie sync.js) ----------
  function token() {
    var t = null;
    try { t = JSON.parse(sessionStorage.getItem('ha_tok') || 'null'); } catch (e) {}
    if (t && t.uid === konto.uid && t.bis > Date.now()) return Promise.resolve(t.id);
    return fetch('https://securetoken.googleapis.com/v1/token?key=' + encodeURIComponent(CFG.firebaseApiKey), {
      method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(konto.refreshToken || '')
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j.id_token) throw new Error('TOKEN');
      if (j.refresh_token && j.refresh_token !== konto.refreshToken) {
        var k = lesen('ha_konto'); if (k && k.uid === konto.uid) { k.refreshToken = j.refresh_token; konto.refreshToken = j.refresh_token; try { localStorage.setItem('ha_konto', JSON.stringify(k)); } catch (e) {} }
      }
      try { sessionStorage.setItem('ha_tok', JSON.stringify({ uid: konto.uid, id: j.id_token, bis: Date.now() + 50 * 60000 })); } catch (e) {}
      return j.id_token;
    });
  }

  // ---------- Speichern / Laden ----------
  function merken() {
    try { localStorage.setItem('ha_hanna', JSON.stringify({ modus: modus, niveau: niveau })); } catch (e) {}
    try { sessionStorage.setItem('ha_hanna_' + modus, JSON.stringify(verlauf.slice(-30))); } catch (e) {}
  }
  function verlaufLaden() { try { return JSON.parse(sessionStorage.getItem('ha_hanna_' + modus) || '[]') || []; } catch (e) { return []; } }

  // ---------- Anzeige ----------
  function nachUnten() { chat.scrollTop = chat.scrollHeight; }
  // Links in Hannas Antwort: [Name](URL), volle URL oder seite.html – nur eigene Seiten und WhatsApp, sonst bleibt es Text
  var SEITEN = { 'index.html': ['Startseite', 'الرئيسية'], 'ueber-uns.html': ['Über uns', 'من نحن'], 'kurse.html': ['Kurse & Preise', 'الدورات والأسعار'], 'termine.html': ['Kurstermine', 'مواعيد الدورات'],
    'arabisch.html': ['Arabisch & Koran', 'العربية والقرآن'], 'blog.html': ['Blog', 'المدونة'], 'kontakt.html': ['Kontakt', 'تواصل معنا'], 'meinungen.html': ['Meinungen', 'آراء الطلاب'],
    'uebungen.html': ['Übungen', 'تمارين المحاضرات'], 'einstufung.html': ['Einstufungstest', 'اختبار تحديد المستوى'], 'wortschatz.html': ['Wortschatztrainer', 'تمارين المفردات'],
    'grammatik.html': ['Grammatiktrainer', 'قواعد اللغة'], 'pruefungen.html': ['Prüfungen', 'الامتحانات الدولية'], 'lernstand.html': ['Lernstand', 'نتائجي'],
    'pruefung.html': ['Prüfungstraining B1', 'التدريب على امتحان B1'], 'pruefung-b1-dtz.html': ['DTZ-Training', 'التدريب على DTZ'], 'pruefung-b1-telc.html': ['telc-B1-Training', 'التدريب على telc B1'],
    'hanna.html': ['Hanna', 'هانا'], 'konto.html': ['Anmelden', 'تسجيل الدخول'], 'uebung.html': ['Übung', 'التمرين'], 'artikel.html': ['Blog-Artikel', 'مقال'] };
  var LINK_RE = /\[([^\]\n]{1,90})\]\(\s*([^\s)]+)\s*\)|(https?:\/\/[^\s<>()\[\]]+[^\s<>()\[\].,;:!?،؟»"'])|\b([a-z-]+\.html(?:\?[\w=&.-]+)?(?:#[\w-]+)?)/g;
  function linkZiel(u) {
    if (/^[a-z-]+\.html(\?[\w=&.-]*)?(#[\w-]*)?$/.test(u)) return u;
    try { var x = new URL(u); } catch (e) { return null; }
    if (x.protocol !== 'https:') return null;
    if (x.hostname === 'lernen.hannover-akademie.com' || x.hostname === 'hannover-akademie.github.io') {
      var s = x.pathname.replace(/^\/(uebungen\/)?/, '') || 'index.html';
      return /^[a-z0-9-]+\.html$/.test(s) ? s + x.search + x.hash : null;
    }
    if (x.hostname === 'wa.me') return x.href;
    return null;
  }
  function linkName(z, de) {
    var d = z.split(/[?#]/)[0], q = {}; (z.split('?')[1] || '').split('#')[0].split('&').forEach(function (kv) { var p = kv.split('='); if (p[0]) q[p[0]] = decodeURIComponent(p[1] || ''); });
    if (/^https:\/\/wa\.me/.test(z)) return 'WhatsApp';
    var K = (q.kurs || q.lv || '').toUpperCase(), N = q.k || q.n;
    if (d === 'uebung.html' && K) return N === 'final' ? (de ? 'Finaltest ' : 'الاختبار النهائي ') + K : (de ? 'Übung ' + K + ' · Kapitel ' : 'تمارين ' + K + ' · الفصل ') + N;
    if (d === 'wortschatz.html' && K && N) return (de ? 'Wortschatz ' + K + ' · Kapitel ' : 'المفردات ' + K + ' · الفصل ') + N;
    if (d === 'artikel.html' && K && N) return (de ? 'Blog ' + K + ' · Artikel ' : 'المدونة ' + K + ' · مقال ') + N;
    if (d === 'grammatik.html' && q.m) return (de ? 'Grammatik: ' : 'القواعد: ') + q.m;
    return SEITEN[d] ? SEITEN[d][de ? 0 : 1] : d;
  }
  function mitLinks(p, text) {
    text = String(text || ''); var de = p.dir === 'ltr' || !/[؀-ۿ]/.test(text), pos = 0, m; LINK_RE.lastIndex = 0;
    while ((m = LINK_RE.exec(text))) {
      var roh = m[2] || m[3] || m[4], ziel = linkZiel(roh);
      if (!ziel) continue;
      if (m.index > pos) p.appendChild(document.createTextNode(text.slice(pos, m.index)));
      var a = el('a', 'hn-seite', '🔗 ' + (m[1] && !/[\u0600-\u06FF][A-Za-z]|[A-Za-z][\u0600-\u06FF]/.test(m[1]) ? m[1].trim() : linkName(ziel, de))); a.href = ziel;
      if (/^https:/.test(ziel)) { a.target = '_blank'; a.rel = 'noopener'; }
      p.appendChild(a); pos = m.index + m[0].length;
    }
    if (pos < text.length) p.appendChild(document.createTextNode(text.slice(pos)));
    return p;
  }
  function arabischeAntwort(t) {   // überwiegend arabische Buchstaben (Links/URLs nicht mitgezählt)
    t = fuerStimme(t); var ar = (t.match(/[؀-ۿ]/g) || []).length, la = (t.match(/[A-Za-zÄÖÜäöüß]/g) || []).length;
    return ar > 0 && ar >= la;
  }
  function fuerStimme(t) {   // Links nicht vorlesen: [Name](URL) → Name, URLs weg
    return String(t || '').replace(/\[([^\]\n]{1,90})\]\(\s*[^\s)]+\s*\)/g, '$1').replace(/https?:\/\/\S+/g, '').replace(/\s+([.,!?])/g, '$1').replace(/\s{2,}/g, ' ').trim();
  }
  function blaseHanna(a, alt) {
    var b = el('div', 'hn-msg hanna');
    var kopf = el('div', 'hn-msg-kopf'); kopf.appendChild(el('span', 'hn-mini-orb')); kopf.appendChild(el('b', null, 'Hanna'));
    b.appendChild(kopf);
    if (a.de) {
      var p = el('p', 'hn-de'); p.lang = 'de'; p.dir = 'ltr'; mitLinks(p, a.de); b.appendChild(p);
      var leiste = el('div', 'hn-msg-leiste');
      var hb = el('button', 'hn-klein', '🔊'); hb.type = 'button'; hb.title = 'Anhören · استمع'; hb.onclick = function () { sprechen(a.de); };
      leiste.appendChild(hb);
      if (a.ar) {
        var ub = el('button', 'hn-klein', 'عربي'); ub.type = 'button'; ub.title = 'Übersetzung · الترجمة';
        var u = el('p', 'hn-ar-text', a.ar); u.dir = 'rtl'; u.lang = 'ar'; u.hidden = !$('uebers').checked;
        ub.onclick = function () { u.hidden = !u.hidden; };
        leiste.appendChild(ub); b.appendChild(u);
      }
      b.insertBefore(leiste, b.children[2] || null);
    } else if (a.ar) {
      var q = el('p', 'hn-ar-haupt'); q.dir = 'rtl'; q.lang = 'ar'; mitLinks(q, a.ar); b.appendChild(q);
    }
    if (a.tipp) { var t = el('p', 'hn-tipp', '💡 ' + a.tipp); t.dir = 'rtl'; t.lang = 'ar'; b.appendChild(t); }
    chat.appendChild(b); if (!alt) nachUnten();
    return b;
  }
  function blaseIch(text, alt) {
    var b = el('div', 'hn-msg ich');
    var p = el('p', null, text); p.dir = 'auto'; b.appendChild(p);
    chat.appendChild(b); if (!alt) nachUnten();
    return b;
  }
  function korrekturZeigen(b, korr) {
    if (!korr || !korr.length) { b.appendChild(el('span', 'hn-ok', '✓ Super, keine Fehler!')); return; }
    var box = el('div', 'hn-korr');
    box.appendChild(el('b', null, '✏️ Korrektur · تصحيح'));
    korr.forEach(function (k) {
      var z = el('div', 'hn-korr-z');
      var f = el('span', 'falsch', k.falsch), r = el('span', 'richtig', k.richtig);
      z.appendChild(f); z.appendChild(el('span', 'pfeil', '→')); z.appendChild(r);
      if (k.erklaerung_ar) { var e = el('small', null, k.erklaerung_ar); e.dir = 'rtl'; z.appendChild(e); }
      box.appendChild(z);
    });
    b.appendChild(box);
  }
  function tippen() {
    var b = el('div', 'hn-msg hanna hn-tippt');
    b.appendChild(el('span')); b.appendChild(el('span')); b.appendChild(el('span'));
    chat.appendChild(b); nachUnten(); return b;
  }
  function status(t, art) { statusEl.textContent = t; orb.className = 'hn-orb' + (art ? ' ' + art : ''); }

  function vorschlaegeZeigen() {
    vorschl.textContent = '';
    if (verlauf.length > 2) return;
    VORSCHLAEGE[modus].forEach(function (s) {
      var b = el('button', 'hn-chip', s); b.type = 'button'; b.dir = 'auto';
      b.onclick = function () { senden(s); };
      vorschl.appendChild(b);
    });
  }

  function aufbauen() {
    chat.textContent = ''; sprZeigen();
    [].forEach.call(document.querySelectorAll('[data-modus]'), function (b) { var an = b.getAttribute('data-modus') === modus; b.classList.toggle('an', an); b.setAttribute('aria-selected', an); });
    [].forEach.call(document.querySelectorAll('[data-niveau]'), function (b) { b.classList.toggle('an', b.getAttribute('data-niveau') === niveau); });
    document.querySelector('.hn-niveaus').style.visibility = modus === 'hilfe' ? 'hidden' : '';
    feld.placeholder = modus === 'hilfe' ? 'اكتب سؤالك … · Deine Frage …' : 'Schreib auf Deutsch … · اكتب بالألمانية';
    blaseHanna(START[modus](), true);
    verlauf = verlaufLaden();
    verlauf.forEach(function (v) { if (v.r === 'u') blaseIch(v.t, true); else blaseHanna({ de: modus === 'hilfe' ? '' : v.t, ar: modus === 'hilfe' ? v.t : v.ar }, true); });
    vorschlaegeZeigen(); nachUnten();
    if (!CFG.hannaUrl) { var w = blaseHanna({ ar: 'هانا قيد التجهيز الآن. ستعمل خلال وقت قصير إن شاء الله.' }, false); w.classList.add('hn-warn'); }
  }

  // ---------- Senden ----------
  var FEHLER = {
    KONTO: 'انتهت جلسة الدخول. سجّل الدخول من جديد ثم حاول مرّة أخرى.',
    MINUTE: 'رسائل كثيرة في وقت قصير. انتظر دقيقة ثم أكمل.',
    TAG: 'وصلت إلى حدّ الرسائل لليوم. نكمل غدًا إن شاء الله! 🌙',
    GESAMT: 'هانا مشغولة جدًا اليوم. حاول لاحقًا من فضلك.',
    KI: 'هانا لا تستطيع الردّ الآن. حاول بعد قليل.',
    NETZ: 'لا يوجد اتصال بالإنترنت أو الخادم لا يردّ. حاول مرّة أخرى.'
  };
  function senden(text) {
    text = String(text || '').replace(/\s+/g, ' ').trim();
    if (!text || laeuft) return;
    if (!CFG.hannaUrl) return;
    micAus();   // Mikrofon läuft noch → sonst schreibt es denselben Text wieder ins Feld und schickt ihn doppelt
    tonBereit(); laeuft = true; feld.value = ''; groesse(); vorschl.textContent = '';
    stopSprechen();
    var meine = blaseIch(text), warte = tippen();
    status('Hanna schreibt …', 'denkt');
    var vorher = verlauf.slice(-16), vorschau = null, vorgeladen = false;
    function live(t) {   // Antwort erscheint Wort für Wort, solange sie noch geschrieben wird
      if (!t) return;
      if (!vorschau) {
        warte.className = 'hn-msg hanna'; warte.textContent = '';
        var kopf = el('div', 'hn-msg-kopf'); kopf.appendChild(el('span', 'hn-mini-orb')); kopf.appendChild(el('b', null, 'Hanna')); warte.appendChild(kopf);
        vorschau = el('p', /[؀-ۿ]/.test(t) ? 'hn-ar-haupt' : 'hn-de'); vorschau.dir = 'auto'; warte.appendChild(vorschau);
        status('Hanna schreibt …', 'spricht');
      }
      vorschau.textContent = ''; mitLinks(vorschau, t); nachUnten();
      if (!vorgeladen && $('vorlesen').checked && !/[؀-ۿ]/.test(t)) { var st0 = teile(fuerStimme(t)); if (st0.length > 1) { vorgeladen = true; holen(st0[0]); } }   // 1. Satz schon vertonen
    }
    token().then(function (tok) {
      return frage(CFG.hannaUrl, JSON.stringify({ action: 'hanna', idToken: tok, modus: modus, niveau: niveau, vorname: vorname, verlauf: vorher, text: text }), live);
    }).then(function (j) {
      warte.remove();
      if (!j || !j.ok) {
        var code = j && (j.text === 'MINUTE' || j.text === 'TAG' || j.text === 'GESAMT') ? j.text : (j && j.fehler) || 'KI';
        var w = blaseHanna({ ar: FEHLER[code] || FEHLER.KI }); w.classList.add('hn-warn');
        status('Online · bereit'); return;
      }
      if (modus !== 'hilfe') korrekturZeigen(meine, j.korrektur);
      var istAr = arabischeAntwort(j.antwort);   // auch im Gespräch: Website-Frage auf Arabisch → Antwort auf Arabisch mit Link
      blaseHanna(istAr ? { ar: j.antwort, tipp: j.tipp_ar } : { de: j.antwort, ar: j.uebersetzung_ar, tipp: j.tipp_ar });
      verlauf.push({ r: 'u', t: text }); verlauf.push({ r: 'h', t: j.antwort || '', ar: j.uebersetzung_ar || '' });
      merken();
      if (typeof j.rest === 'number') $('rest').textContent = 'Heute noch ' + j.rest + ' Nachrichten · ';
      status('Online · bereit');
      if (!istAr && $('vorlesen').checked) sprechen(j.antwort);
    }).catch(function (e) {
      warte.remove();
      var w = blaseHanna({ ar: e && e.message === 'TOKEN' ? FEHLER.KONTO : FEHLER.NETZ }); w.classList.add('hn-warn');
      status('Online · bereit');
    }).then(function () { laeuft = false; });
  }

  // ---------- Vorlesen: natürliche Stimme (Gemini-TTS über den Server, Web Audio) ----------
  var ctx = null, quelle = null, tonCache = {};
  function tonBereit() {   // muss bei einem Klick/Tastendruck laufen (Autoplay-Regeln)
    try { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); } catch (e) {}
  }
  function pcmPuffer(b64, rate) {
    var bin = atob(b64), n = bin.length >> 1, d = new Float32Array(n), i, k;
    for (i = 0; i < n; i++) { var v = bin.charCodeAt(2 * i) | (bin.charCodeAt(2 * i + 1) << 8); d[i] = (v >= 32768 ? v - 65536 : v) / 32768; }
    // Knall am Ende: Gemini hängt manchmal nach der Stille ein lautes, übersteuertes Geräusch an → dort abschneiden
    var w0 = Math.max(1, Math.round(rate * 0.02)), nw0 = Math.floor(n / w0), r0 = [], c0 = [], sp = [];
    for (k = 0; k < nw0; k++) {
      var s0 = 0, cl = 0;
      for (i = k * w0; i < (k + 1) * w0; i++) { s0 += d[i] * d[i]; if (d[i] > 0.97 || d[i] < -0.97) cl++; }
      r0.push(Math.sqrt(s0 / w0)); c0.push(cl); if (r0[k] > 0.05) sp.push(r0[k]);
    }
    sp.sort(function (x, y) { return x - y; });
    var med = sp.length ? sp[sp.length >> 1] : 0.15, grenze = Math.max(0.45, 2.5 * med), ab = Math.max(2, nw0 - 60), klippVorher = 0;
    for (k = 0; k < ab; k++) if (c0[k] >= 2) klippVorher++;
    for (k = ab; k < nw0; k++) {
      var knall = (klippVorher <= 3 && c0[k] >= 2) || r0[k] > grenze;
      if (knall && (r0[k - 1] < 0.02 || r0[k - 2] < 0.02)) { n = k * w0; break; }
    }
    // Störgeräusch am Ende entfernen: nach der letzten Pause ein kurzer, leiser oder rauschartiger Rest → abschneiden
    var w = Math.max(1, Math.round(rate * 0.02)), nw = Math.floor(n / w), rms = [], zcr = [], summe = 0, laut = 0;
    for (k = 0; k < nw; k++) {
      var s = 0, z = 0;
      for (i = k * w; i < (k + 1) * w; i++) { s += d[i] * d[i]; if (i > k * w && (d[i] >= 0) !== (d[i - 1] >= 0)) z++; }
      rms.push(Math.sqrt(s / w)); zcr.push(z / w);
      if (rms[k] > 0.02) { summe += rms[k]; laut++; }
    }
    var mittel = laut ? summe / laut : 0, ende = n;
    if (nw > 10) {
      var letzt = nw - 1; while (letzt > 0 && rms[letzt] < 0.01) letzt--;       // Stille am Ende
      var j = letzt, still = 0;
      while (j > 0) {                                                            // letzte Pause ≥ 250 ms suchen
        if (rms[j] < 0.01) { still++; if (still >= 12) break; } else { if (still) { still = 0; } }
        if ((letzt - j) * 0.02 > 1.0) { j = -1; break; }                         // Rest länger als 1 s → echte Sprache
        j--;
      }
      if (j > 0 && still >= 12) {
        var a = j + still, rs = 0, rz = 0, c = 0;
        for (k = a; k <= letzt; k++) { rs += rms[k]; rz += zcr[k]; c++; }
        if (c && (rs / c < 0.5 * mittel || rz / c > 0.3)) ende = (j + 5) * w;   // Rest = Geräusch
        else ende = Math.min(n, (letzt + 15) * w);
      } else ende = Math.min(n, (letzt + 15) * w);
    }
    var buf = ctx.createBuffer(1, ende, rate), ch = buf.getChannelData(0);
    var ein = Math.min(ende, Math.round(rate * 0.01)), aus = Math.min(ende, Math.round(rate * 0.05));
    for (i = 0; i < ende; i++) {
      var g = 1;
      if (i < ein) g = i / ein;
      if (i >= ende - aus) g = Math.min(g, (ende - i) / aus);
      ch[i] = d[i] * g;
    }
    return buf;
  }
  // Antwort holen: zuerst Cloudflare (schnell, Wort für Wort), sonst Apps Script (nach 18 s einmal neu fragen)
  var WORKER = CFG.hannaWorker || 'https://dry-star-a8f3hanna.ragap7lnaghy66.workers.dev';
  function frage(url, body, live) {
    function versuch(ms) {
      var ac = window.AbortController ? new AbortController() : null, t = ac ? setTimeout(function () { ac.abort(); }, ms) : 0;
      return fetch(url, { method: 'POST', body: body, signal: ac ? ac.signal : undefined }).then(function (r) { clearTimeout(t); return r.json(); });
    }
    function alt() {
      return versuch(18000).then(function (j) { return j && !j.ok && j.fehler === 'KI' ? versuch(30000) : j; }, function () { return versuch(30000); });
    }
    if (!WORKER || !window.ReadableStream || !window.TextDecoder || !window.AbortController) return alt();
    var eingabe = ''; try { eingabe = JSON.parse(body).text || ''; } catch (e) {}
    var ac = new AbortController(), uhr = setTimeout(function () { ac.abort(); }, 15000);
    return fetch(WORKER, { method: 'POST', body: body, signal: ac.signal }).then(function (r) {
      if (!r.ok) throw new Error('HTTP');
      if (/json/.test(r.headers.get('Content-Type') || '')) return r.json().then(function (j) {
        clearTimeout(uhr);
        return j && !j.ok && (j.fehler === 'KI' || j.fehler === 'SERVER') ? alt() : j;
      });
      var rest = Number(r.headers.get('X-Rest')), rd = r.body.getReader(), dec = new TextDecoder(), ganz = '';
      return (function weiter() {
        return rd.read().then(function (x) {
          if (x.done) return;
          ganz += dec.decode(x.value, { stream: true });
          clearTimeout(uhr); uhr = setTimeout(function () { ac.abort(); }, 15000);
          if (live) live(ganz.split('###')[0].replace(/#{1,2}\s*$/, '').trim());
          return weiter();
        });
      })().then(function () {
        clearTimeout(uhr);
        var i = ganz.indexOf('###'), antwort = (i >= 0 ? ganz.slice(0, i) : ganz).trim(), info = {};
        if (i >= 0) { var s = ganz.slice(i + 3), a = s.indexOf('{'), b = s.lastIndexOf('}'); if (a >= 0 && b > a) { try { info = JSON.parse(s.slice(a, b + 1)); } catch (e) {} } }
        if (!antwort) throw new Error('LEER');
        var korr = (Array.isArray(info.korrektur) ? info.korrektur : []).slice(0, 4).filter(function (k) {
          return k && k.falsch && k.richtig && eingabe.indexOf(String(k.falsch)) >= 0 && String(k.falsch) !== String(k.richtig);
        });
        return { ok: true, antwort: antwort, uebersetzung_ar: String(info.uebersetzung_ar || ''), korrektur: korr, tipp_ar: String(info.tipp_ar || ''), rest: isNaN(rest) ? undefined : rest };
      });
    }).catch(function () { clearTimeout(uhr); return alt(); });
  }
  function stimmeFrage(url, body) {   // Stimme: zuerst Cloudflare, sonst Apps Script
    function alt() { return fetch(url, { method: 'POST', body: body }).then(function (r) { return r.json(); }); }
    if (!WORKER) return alt();
    return fetch(WORKER, { method: 'POST', body: body }).then(function (r) { return r.json(); })
      .then(function (j) { return j && (j.ok || j.fehler === 'KONTO' || j.fehler === 'LIMIT') ? j : alt(); }, alt);
  }
  var lauf = 0;
  function teile(t) {   // 1. Satz sofort holen, Rest parallel → Hanna beginnt schneller
    var m = t.match(/^[\s\S]{12,}?[^\s.]{2}[.!?…](?=\s+[A-ZÄÖÜ„"])/);
    if (!m || t.length - m[0].length < 15) return [t];
    return [m[0].trim(), t.slice(m[0].length).trim()];
  }
  var tonWartet = {};
  function holen(s) {   // gleiche Anfrage nicht doppelt schicken (Vorladen während des Schreibens)
    if (tonCache[s]) return Promise.resolve(tonCache[s]);
    if (!tonWartet[s]) tonWartet[s] = holenNeu(s).then(function (b) { delete tonWartet[s]; return b; });
    return tonWartet[s];
  }
  function holenNeu(s) {
    if (tonCache[s]) return Promise.resolve(tonCache[s]);
    return token().then(function (tok) {
      return stimmeFrage(CFG.hannaUrl, JSON.stringify({ action: 'stimme', idToken: tok, niveau: niveau, text: s.replace(/[→←⇒]/g, ', ') }));
    }).then(function (j) {
      if (!j || !j.ok || !j.audio) return null;
      if (/tonprobe/.test(location.search)) tonProbe(j.audio, j.rate || 24000);
      return (tonCache[s] = pcmPuffer(j.audio, j.rate || 24000));
    }).catch(function () { return null; });
  }
  var probeNr = 0;
  function tonProbe(b64, rate) {   // nur mit ?tonprobe: Originalton als WAV speichern (zur Fehlersuche)
    var bin = atob(b64), n = bin.length, b = new Uint8Array(44 + n), v = new DataView(b.buffer), i;
    function str(o, s) { for (var k = 0; k < s.length; k++) b[o + k] = s.charCodeAt(k); }
    str(0, 'RIFF'); v.setUint32(4, 36 + n, true); str(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, n, true);
    for (i = 0; i < n; i++) b[44 + i] = bin.charCodeAt(i);
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([b], { type: 'audio/wav' })); a.download = 'hanna-ton-' + (++probeNr) + '.wav';
    document.body.appendChild(a); a.click(); a.remove();
  }
  function sprechen(t) {
    t = fuerStimme(t); if (!t) return;
    tonBereit(); if (!ctx) return;
    stopSprechen(); var nr = lauf, st = teile(t), ps = st.map(holen);
    if (!tonCache[st[0]]) status('Hanna spricht gleich …', 'denkt');
    (function weiter(i) {
      if (i >= ps.length) { if (nr === lauf) { status('Online · bereit'); } return; }
      ps[i].then(function (buf) {
        if (nr !== lauf) return;
        if (!buf) { weiter(i + 1); return; }
        quelle = ctx.createBufferSource(); quelle.buffer = buf; quelle.connect(ctx.destination);
        quelle.onended = function () { quelle = null; weiter(i + 1); };
        status('Hanna spricht …', 'spricht');quelle.start();
      });
    })(0);
  }
  function stopSprechen() { lauf++; try { if (quelle) { quelle.onended = null; quelle.stop(); } } catch (e) {} quelle = null; }

  // ---------- Sprechen (Mikrofon): hört weiter bis 2,5 s Stille oder erneuter Klick ----------
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition, rec = null, hoert = false, stille = null, gesagt = '', beenden = false;
  // Sprache des Mikrofons: Deutsch oder Arabisch (z. B. „عايز واجب الفصل 3“), je Modus gemerkt
  var spr = $('micsprache');
  function micSprache() { var s = null; try { s = localStorage.getItem('ha_hanna_mic_' + modus); } catch (e) {} return s === 'ar' || s === 'de' ? s : (modus === 'hilfe' ? 'ar' : 'de'); }
  function sprZeigen() { if (!spr) return; var ar = micSprache() === 'ar'; spr.textContent = ar ? 'ع' : 'DE'; spr.classList.toggle('ar', ar); }
  if (spr) spr.onclick = function () { if (hoert) micAus(); try { localStorage.setItem('ha_hanna_mic_' + modus, micSprache() === 'ar' ? 'de' : 'ar'); } catch (e) {} sprZeigen(); };
  sprZeigen();
  if (!SR) { if (spr) spr.hidden = true; mic.disabled = true; mic.title = 'Spracheingabe in diesem Browser nicht möglich – bitte Chrome oder Edge · استخدم Chrome أو Edge للتحدث'; }
  function micStopp() { beenden = true; clearTimeout(stille); try { rec && rec.stop(); } catch (e) {} }
  function micAus() {   // beim Senden: sofort aus, nichts mehr ins Feld schreiben, nicht noch einmal senden
    if (!hoert) return;
    beenden = true; hoert = false; clearTimeout(stille); gesagt = '';
    mic.classList.remove('an'); status('Online · bereit');
    if (rec) { rec.onresult = null; rec.onend = null; try { rec.abort(); } catch (e) {} }
  }
  function micStart() {
    rec = new SR(); rec.lang = micSprache() === 'ar' ? 'ar-EG' : 'de-DE'; rec.interimResults = true; rec.continuous = true; rec.maxAlternatives = 1;
    var basis = gesagt;
    rec.onresult = function (ev) {
      var fertig = '', zwischen = '';
      for (var i = 0; i < ev.results.length; i++) { if (ev.results[i].isFinal) fertig += ev.results[i][0].transcript + ' '; else zwischen += ev.results[i][0].transcript; }
      gesagt = (basis + ' ' + fertig).replace(/\s+/g, ' ').trim();
      feld.value = (gesagt + ' ' + zwischen).trim(); groesse();
      clearTimeout(stille); stille = setTimeout(micStopp, 2500);
    };
    rec.onerror = function (e) {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { beenden = true; var w = blaseHanna({ ar: 'اسمح للمتصفح باستخدام الميكروفون (من علامة القفل بجوار عنوان الموقع) ثم حاول مرة أخرى.' }); w.classList.add('hn-warn'); }
    };
    rec.onend = function () {
      if (!beenden) { try { micStart(); return; } catch (e) {} }   // Browser hat von selbst aufgehört → weiter zuhören
      hoert = false; mic.classList.remove('an'); status('Online · bereit');
      var t = feld.value.trim(); if (t) senden(t);
    };
    rec.start();
  }
  mic.onclick = function () {
    if (!SR) return;
    tonBereit();
    if (hoert) { micStopp(); return; }
    stopSprechen(); gesagt = ''; beenden = false; feld.value = '';
    hoert = true; mic.classList.add('an'); status('Ich höre zu … (zum Senden 🎤 drücken) · أستمع إليك', 'hoert');
    try { micStart(); } catch (e) { hoert = false; mic.classList.remove('an'); }
  };

  // ---------- Bedienung ----------
  function groesse() { feld.style.height = 'auto'; feld.style.height = Math.min(feld.scrollHeight, 140) + 'px'; }
  feld.addEventListener('input', groesse);
  feld.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); senden(feld.value); } });
  form.addEventListener('submit', function (e) { e.preventDefault(); senden(feld.value); });
  [].forEach.call(document.querySelectorAll('[data-modus]'), function (b) { b.onclick = function () { if (laeuft) return; modus = b.getAttribute('data-modus'); merken(); stopSprechen(); aufbauen(); }; });
  [].forEach.call(document.querySelectorAll('[data-niveau]'), function (b) { b.onclick = function () { if (laeuft) return; niveau = b.getAttribute('data-niveau'); verlauf = []; merken(); aufbauen(); }; });
  $('neu').onclick = function () { if (laeuft) return; verlauf = []; merken(); stopSprechen(); aufbauen(); };
  $('uebers').onchange = function () { [].forEach.call(chat.querySelectorAll('.hn-ar-text'), function (p) { p.hidden = !$('uebers').checked; }); };
  $('vorlesen').onchange = function () { if (!$('vorlesen').checked) stopSprechen(); };

  aufbauen();
})();
