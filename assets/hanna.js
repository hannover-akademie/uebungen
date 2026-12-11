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
  function blaseHanna(a, alt) {
    var b = el('div', 'hn-msg hanna');
    var kopf = el('div', 'hn-msg-kopf'); kopf.appendChild(el('span', 'hn-mini-orb')); kopf.appendChild(el('b', null, 'Hanna'));
    b.appendChild(kopf);
    if (a.de) {
      var p = el('p', 'hn-de', a.de); p.lang = 'de'; p.dir = 'ltr'; b.appendChild(p);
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
      var q = el('p', 'hn-ar-haupt', a.ar); q.dir = 'rtl'; q.lang = 'ar'; b.appendChild(q);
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
    chat.textContent = '';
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
    laeuft = true; feld.value = ''; groesse(); vorschl.textContent = '';
    stopSprechen();
    var meine = blaseIch(text), warte = tippen();
    status('Hanna schreibt …', 'denkt');
    var vorher = verlauf.slice(-16);
    token().then(function (tok) {
      return fetch(CFG.hannaUrl, { method: 'POST', body: JSON.stringify({ action: 'hanna', idToken: tok, modus: modus, niveau: niveau, vorname: vorname, verlauf: vorher, text: text }) });
    }).then(function (r) { return r.json(); }).then(function (j) {
      warte.remove();
      if (!j || !j.ok) {
        var code = j && (j.text === 'MINUTE' || j.text === 'TAG' || j.text === 'GESAMT') ? j.text : (j && j.fehler) || 'KI';
        var w = blaseHanna({ ar: FEHLER[code] || FEHLER.KI }); w.classList.add('hn-warn');
        status('Online · bereit'); return;
      }
      if (modus !== 'hilfe') korrekturZeigen(meine, j.korrektur);
      var istAr = modus === 'hilfe' && /[؀-ۿ]/.test(j.antwort || '');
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

  // ---------- Vorlesen (Stimme des Browsers) ----------
  var stimme = null;
  function stimmeWaehlen() {
    var vs = (window.speechSynthesis && speechSynthesis.getVoices()) || [];
    var de = vs.filter(function (v) { return /^de/i.test(v.lang); });
    stimme = de.filter(function (v) { return /Katja|Hedda|Amala|Seraphina|Vicki|Anna|Petra|Google Deutsch|female/i.test(v.name); })[0] || de[0] || null;
  }
  if (window.speechSynthesis) { stimmeWaehlen(); speechSynthesis.onvoiceschanged = stimmeWaehlen; }
  function sprechen(t) {
    if (!window.speechSynthesis || !t) return;
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(String(t).replace(/[→←⇒]/g, ', ').replace(/[„“"]/g, ''));
    u.lang = 'de-DE'; if (stimme) u.voice = stimme; u.rate = niveau === 'A1' ? 0.85 : niveau === 'A2' ? 0.92 : 1;
    u.onstart = function () { status('Hanna spricht …', 'spricht'); };
    u.onend = u.onerror = function () { status('Online · bereit'); };
    speechSynthesis.speak(u);
  }
  function stopSprechen() { if (window.speechSynthesis) speechSynthesis.cancel(); }

  // ---------- Sprechen (Mikrofon) ----------
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition, rec = null, hoert = false;
  if (!SR) { mic.disabled = true; mic.title = 'Spracheingabe in diesem Browser nicht möglich – bitte Chrome oder Edge · استخدم Chrome أو Edge للتحدث'; }
  mic.onclick = function () {
    if (!SR) return;
    if (hoert && rec) { rec.stop(); return; }
    stopSprechen();
    rec = new SR(); rec.lang = modus === 'hilfe' ? 'ar-EG' : 'de-DE'; rec.interimResults = true; rec.maxAlternatives = 1;
    var fertig = '';
    rec.onresult = function (ev) {
      var zwischen = ''; fertig = '';
      for (var i = 0; i < ev.results.length; i++) { if (ev.results[i].isFinal) fertig += ev.results[i][0].transcript; else zwischen += ev.results[i][0].transcript; }
      feld.value = (fertig + ' ' + zwischen).trim(); groesse();
    };
    rec.onstart = function () { hoert = true; mic.classList.add('an'); status('Ich höre zu … · أستمع إليك', 'hoert'); };
    rec.onerror = function (e) { if (e.error === 'not-allowed') { var w = blaseHanna({ ar: 'اسمح للمتصفح باستخدام الميكروفون (من علامة القفل بجوار عنوان الموقع) ثم حاول مرة أخرى.' }); w.classList.add('hn-warn'); } };
    rec.onend = function () { hoert = false; mic.classList.remove('an'); status('Online · bereit'); if (fertig.trim()) senden(feld.value); };
    try { rec.start(); } catch (e) {}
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
