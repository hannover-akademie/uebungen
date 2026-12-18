/* Hannover Sprachakademie – Hanna als schwebende Chat-Blase auf allen Seiten (wird von menue.js geladen).
   Besucher: nur „Fragen“ (Website, Kurse, Preise). Angemeldete Lernende: zusätzlich „Deutsch sprechen“.
   Nicht auf Prüfungs-/Übungsseiten (siehe menue.js). Verlauf nur im Browser (sessionStorage). */
(function () {
  'use strict';
  if (window.__haHanna) return; window.__haHanna = true;
  var CFG = window.HA_CONFIG || {};
  var URL_H = CFG.hannaUrl || 'https://script.google.com/macros/s/AKfycbwLGbJBRAEbK11XMxQviabPeBYpxFCLIHbt2t6-fhjZEdU0ZHkoROlF9clDkG1jY6BW/exec';
  var FB_KEY = CFG.firebaseApiKey || 'AIzaSyCTdHqyg5wdZC6lQa3HuDCUuHhrSWRKyoE';
  var nurDe = !!(window.HA_SPRACHE && window.HA_SPRACHE.nurDe);

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function lesen(k, s) { try { return JSON.parse((s || localStorage).getItem(k) || 'null'); } catch (e) { return null; } }
  function schreiben(k, v, s) { try { (s || localStorage).setItem(k, JSON.stringify(v)); } catch (e) {} }

  var konto = lesen('ha_konto') || {};
  var angemeldet = !!(konto.uid && konto.refreshToken && konto.verified);
  var vorname = String(konto.name || '').split(' ')[0];
  var st = lesen('ha_hanna_w') || {};
  var modus = angemeldet && st.modus === 'gespraech' ? 'gespraech' : 'hilfe';
  var niveau = st.niveau || 'A2';
  var verlauf = [], laeuft = false;

  // ---------- Aufbau ----------
  var blase = el('button', 'hw-blase'); blase.type = 'button'; blase.setAttribute('data-ar-lassen', '');
  blase.setAttribute('aria-label', 'Frag Hanna · اسأل هانا');
  blase.innerHTML = '<span class="hw-orb"><img src="assets/logo.png" alt=""></span><span class="hw-blase-t"><strong>Frag Hanna</strong><small>' + (nurDe ? 'KI-Assistentin' : 'اسأل هانا · مساعدة ذكية') + '</small></span>';

  var panel = el('section', 'hw-panel'); panel.setAttribute('data-ar-lassen', ''); panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Hanna'); panel.hidden = true;
  var kopf = el('header', 'hw-kopf');
  kopf.innerHTML = '<span class="hw-orb klein"><img src="assets/logo.png" alt=""></span><div class="hw-kopf-t"><strong>Hanna</strong><small><i></i>Online · KI-Assistentin</small></div>';
  var voll = el('a', 'hw-icon', '⤢'); voll.href = 'hanna.html'; voll.title = 'Vollbild · ملء الشاشة';
  var zu = el('button', 'hw-icon', '✕'); zu.type = 'button'; zu.title = 'Schließen · إغلاق';
  kopf.appendChild(voll); kopf.appendChild(zu);
  panel.appendChild(kopf);

  var tabs = el('div', 'hw-tabs');
  var tH = el('button', null, nurDe ? '❓ Fragen' : '❓ Fragen · أسئلة'); tH.type = 'button';
  var tG = el('button', null, nurDe ? '💬 Deutsch sprechen' : '💬 Deutsch sprechen · محادثة'); tG.type = 'button';
  var niv = el('select', 'hw-niv'); ['A1', 'A2', 'B1', 'B2', 'C1'].forEach(function (n) { var o = el('option', null, n); o.value = n; niv.appendChild(o); });
  niv.value = niveau; niv.title = 'Niveau';
  tabs.appendChild(tH); tabs.appendChild(tG); tabs.appendChild(niv);
  panel.appendChild(tabs);

  var chat = el('div', 'hw-chat'); chat.setAttribute('aria-live', 'polite'); panel.appendChild(chat);
  var vor = el('div', 'hw-vor'); panel.appendChild(vor);
  var form = el('form', 'hw-form');
  var mic = el('button', 'hw-mic', '🎤'); mic.type = 'button'; mic.title = 'Sprechen · تحدّث';
  var feld = el('textarea'); feld.rows = 1; feld.maxLength = 800; feld.dir = 'auto';
  var send = el('button', 'hw-send', '➤'); send.type = 'submit'; send.title = 'Senden · إرسال';
  var spr = el('button', 'hw-spr'); spr.type = 'button'; spr.title = 'Sprache des Mikrofons · لغة الميكروفون (ألماني / عربي)';
  form.appendChild(mic); form.appendChild(spr); form.appendChild(feld); form.appendChild(send);
  panel.appendChild(form);
  var fuss = el('p', 'hw-fuss', nurDe ? 'Hanna ist eine KI und kann sich irren. Keine persönlichen Daten eingeben.' : 'هانا ذكاء اصطناعي وقد تخطئ. لا تكتب بيانات شخصية.');
  panel.appendChild(fuss);

  document.body.appendChild(panel); document.body.appendChild(blase);
  document.documentElement.classList.add('mit-hanna');

  // ---------- Texte ----------
  function start() {
    if (modus === 'hilfe') return nurDe
      ? { de: 'Hallo! Ich bin Hanna, die KI-Assistentin der Hannover Sprachakademie. Fragen Sie mich nach Kursen, Preisen, Terminen oder wo Sie anfangen sollen.' }
      : { ar: 'مرحبًا! أنا هانا، المساعدة الذكية لأكاديمية هانوفر 👋 اسألني عن الدورات والأسعار والمواعيد، أو من أين تبدأ.' };
    return { de: 'Hallo' + (vorname ? ' ' + vorname : '') + '! Lass uns Deutsch sprechen. Worüber möchtest du reden?', ar: 'مرحبًا! لنتحدّث بالألمانية. عن أيّ موضوع تريد أن نتكلّم؟' };
  }
  var VOR = {
    hilfe: nurDe ? ['Wo fange ich an?', 'Was kostet der B1-Kurs?', 'Wie melde ich mich an?'] : ['من أين أبدأ؟', 'كم سعر دورة B1؟', 'كيف أسجّل في دورة؟', 'ما مستواي؟'],
    gespraech: ['Ich möchte mich vorstellen.', 'Was hast du heute gemacht?', 'Lass uns über Essen sprechen.']
  };
  var FEHLER = {
    MINUTE: 'رسائل كثيرة في وقت قصير. انتظر دقيقة ثم أكمل.', TAG: 'وصلت إلى حدّ الرسائل لليوم. نكمل غدًا إن شاء الله! 🌙',
    GESAMT: 'هانا مشغولة جدًا اليوم. حاول لاحقًا أو راسلنا على واتساب.', KI: 'هانا لا تستطيع الردّ الآن. حاول بعد قليل.',
    NETZ: 'لا يوجد اتصال. تحقّق من الإنترنت وحاول مرّة أخرى.', KONTO: 'سجّل الدخول لتتحدّث مع هانا بالألمانية.'
  };

  // ---------- Anzeige ----------
  // Seitennamen wie „einstufung.html“ in Antworten → anklickbare Links
  var SEITEN = { 'index.html': ['Startseite', 'الرئيسية'], 'ueber-uns.html': ['Über uns', 'من نحن'], 'kurse.html': ['Kurse & Preise', 'الدورات والأسعار'], 'termine.html': ['Kurstermine', 'مواعيد الدورات'],
    'arabisch.html': ['Arabisch & Koran', 'العربية والقرآن'], 'blog.html': ['Blog', 'المدونة'], 'kontakt.html': ['Kontakt', 'تواصل معنا'], 'meinungen.html': ['Meinungen', 'آراء الطلاب'],
    'uebungen.html': ['Übungen', 'تمارين المحاضرات'], 'einstufung.html': ['Einstufungstest', 'اختبار تحديد المستوى'], 'wortschatz.html': ['Wortschatztrainer', 'تمارين المفردات'],
    'grammatik.html': ['Grammatiktrainer', 'قواعد اللغة'], 'pruefungen.html': ['Prüfungen', 'الامتحانات الدولية'], 'lernstand.html': ['Lernstand', 'نتائجي'],
    'pruefung.html': ['Prüfungstraining B1', 'التدريب على امتحان B1'], 'pruefung-b1-dtz.html': ['DTZ-Training', 'التدريب على DTZ'], 'pruefung-b1-telc.html': ['telc-B1-Training', 'التدريب على telc B1'],
    'hanna.html': ['Hanna', 'هانا'], 'konto.html': ['Anmelden', 'تسجيل الدخول'], 'uebung.html': ['Übung', 'التمرين'], 'artikel.html': ['Blog-Artikel', 'مقال'] };
  // Links in Hannas Antwort: [Name](URL), volle URL oder seite.html – nur eigene Seiten und WhatsApp, sonst bleibt es Text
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
    text = String(text || ''); var de = nurDe || p.dir === 'ltr', pos = 0, m; LINK_RE.lastIndex = 0;
    while ((m = LINK_RE.exec(text))) {
      var roh = m[2] || m[3] || m[4], ziel = linkZiel(roh);
      if (!ziel) continue;
      if (m.index > pos) p.appendChild(document.createTextNode(text.slice(pos, m.index)));
      var a = el('a', 'hw-seite', '🔗 ' + (m[1] && !/[\u0600-\u06FF][A-Za-z]|[A-Za-z][\u0600-\u06FF]/.test(m[1]) ? m[1].trim() : linkName(ziel, de))); a.href = ziel;
      if (/^https:/.test(ziel)) { a.target = '_blank'; a.rel = 'noopener'; }
      // Link angeklickt → Chat zu (auch auf der nächsten Seite), damit man die Seite sieht und nicht wieder im Chat landet
      else a.onclick = function () { schreiben('ha_hanna_w_offen', 0, sessionStorage); panel.hidden = true; blase.classList.remove('offen'); document.documentElement.classList.remove('hw-auf'); stopp(); };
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
  function unten() { chat.scrollTop = chat.scrollHeight; }
  function hanna(a, warn) {
    var b = el('div', 'hw-msg hanna' + (warn ? ' warn' : ''));
    if (a.de) {
      var p = el('p', 'hw-de'); p.lang = 'de'; p.dir = 'ltr'; mitLinks(p, a.de); b.appendChild(p);
      var l = el('div', 'hw-leiste');
      var h = el('button', null, '🔊'); h.type = 'button'; h.title = 'Anhören'; h.onclick = function () { sprechen(a.de); }; l.appendChild(h);
      if (a.ar && !nurDe) {
        var u = el('p', 'hw-ar', a.ar); u.dir = 'rtl'; u.lang = 'ar'; u.hidden = true;
        var ub = el('button', null, 'عربي'); ub.type = 'button'; ub.onclick = function () { u.hidden = !u.hidden; unten(); };
        l.appendChild(ub); b.appendChild(l); b.appendChild(u);
      } else b.appendChild(l);
    } else if (a.ar) { var q = el('p', 'hw-ar haupt'); q.dir = 'rtl'; q.lang = 'ar'; mitLinks(q, a.ar); b.appendChild(q); }
    if (a.link) { var k = el('a', 'hw-link', a.link[0]); k.href = a.link[1]; b.appendChild(k); }
    if (a.tipp && !nurDe) { var t = el('p', 'hw-tipp', '💡 ' + a.tipp); t.dir = 'rtl'; b.appendChild(t); }
    chat.appendChild(b); unten(); return b;
  }
  function ich(text) { var b = el('div', 'hw-msg ich'); var p = el('p', null, text); p.dir = 'auto'; b.appendChild(p); chat.appendChild(b); unten(); return b; }
  function korrektur(b, korr) {
    if (!korr || !korr.length) return;
    var box = el('div', 'hw-korr');
    korr.forEach(function (k) {
      var z = el('div'); z.appendChild(el('s', null, k.falsch)); z.appendChild(document.createTextNode(' → ')); z.appendChild(el('b', null, k.richtig));
      if (k.erklaerung_ar && !nurDe) { var e = el('small', null, k.erklaerung_ar); e.dir = 'rtl'; z.appendChild(e); }
      box.appendChild(z);
    });
    b.appendChild(box); unten();
  }
  function vorschlaege() {
    vor.textContent = '';
    if (verlauf.length > 1) return;
    VOR[modus].forEach(function (s) { var c = el('button', null, s); c.type = 'button'; c.dir = 'auto'; c.onclick = function () { senden(s); }; vor.appendChild(c); });
  }
  function aufbauen() {
    chat.textContent = '';
    tH.classList.toggle('an', modus === 'hilfe'); tG.classList.toggle('an', modus === 'gespraech');
    niv.hidden = modus !== 'gespraech'; sprZeigen();
    feld.placeholder = modus === 'hilfe' ? (nurDe ? 'Ihre Frage …' : 'اكتب سؤالك …') : 'Schreib auf Deutsch …';
    hanna(start());
    verlauf = lesen('ha_hanna_w_' + modus, sessionStorage) || [];
    verlauf.forEach(function (v) { if (v.r === 'u') ich(v.t); else hanna(/[؀-ۿ]/.test(v.t) ? { ar: v.t } : { de: v.t, ar: v.ar }); });
    vorschlaege();
  }
  function merken() { schreiben('ha_hanna_w', { modus: modus, niveau: niveau }); schreiben('ha_hanna_w_' + modus, verlauf.slice(-30), sessionStorage); }

  // ---------- Anmeldung (nur wenn vorhanden) ----------
  function token() {
    if (!angemeldet) return Promise.resolve('');
    var t = lesen('ha_tok', sessionStorage);
    if (t && t.uid === konto.uid && t.bis > Date.now()) return Promise.resolve(t.id);
    return fetch('https://securetoken.googleapis.com/v1/token?key=' + encodeURIComponent(FB_KEY), {
      method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(konto.refreshToken)
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j.id_token) return '';
      if (j.refresh_token && j.refresh_token !== konto.refreshToken) { var k = lesen('ha_konto'); if (k && k.uid === konto.uid) { k.refreshToken = j.refresh_token; konto.refreshToken = j.refresh_token; schreiben('ha_konto', k); } }
      schreiben('ha_tok', { uid: konto.uid, id: j.id_token, bis: Date.now() + 50 * 60000 }, sessionStorage);
      return j.id_token;
    }).catch(function () { return ''; });
  }

  // ---------- Senden ----------
  function senden(text) {
    text = String(text || '').replace(/\s+/g, ' ').trim();
    if (!text || laeuft) return;
    micAus();   // Mikrofon läuft noch → sonst schreibt es denselben Text wieder ins Feld und schickt ihn doppelt
    tonBereit(); laeuft = true; feld.value = ''; groesse(); vor.textContent = ''; stopp();
    var meine = ich(text);
    var w = el('div', 'hw-msg hanna hw-tippt'); w.innerHTML = '<span></span><span></span><span></span>'; chat.appendChild(w); unten();
    var vorher = verlauf.slice(-16), vorschau = null, vorgeladen = false;
    function live(t) {   // Antwort erscheint Wort für Wort, solange sie noch geschrieben wird
      if (!t) return;
      if (!vorschau) { w.className = 'hw-msg hanna'; w.textContent = ''; vorschau = el('p', /[؀-ۿ]/.test(t) ? 'hw-ar haupt' : 'hw-de'); vorschau.dir = 'auto'; w.appendChild(vorschau); }
      vorschau.textContent = ''; mitLinks(vorschau, t); unten();
      if (!vorgeladen && modus === 'gespraech' && stimmeErlaubt && angemeldet && !/[؀-ۿ]/.test(t)) { var st0 = teile(fuerStimme(t)); if (st0.length > 1) { vorgeladen = true; holen(st0[0]); } }   // 1. Satz schon vertonen
    }
    token().then(function (tok) {
      return frage(URL_H, JSON.stringify({ action: 'hanna', idToken: tok, modus: modus, niveau: niveau, vorname: vorname, verlauf: vorher, text: text }), live);
    }).then(function (j) {
      w.remove();
      if (!j || !j.ok) {
        var c = j && /^(MINUTE|TAG|GESAMT)$/.test(j.text) ? j.text : (j && j.fehler) || 'KI';
        hanna(c === 'KONTO' ? { ar: FEHLER.KONTO, link: ['تسجيل الدخول ←', 'konto.html?weiter=' + encodeURIComponent(location.pathname.split('/').pop() || 'index.html')] } : { ar: FEHLER[c] || FEHLER.KI }, true);
        return;
      }
      if (modus === 'gespraech') korrektur(meine, j.korrektur);
      var istAr = arabischeAntwort(j.antwort);
      hanna(istAr ? { ar: j.antwort, tipp: j.tipp_ar } : { de: j.antwort, ar: j.uebersetzung_ar, tipp: j.tipp_ar });
      verlauf.push({ r: 'u', t: text }); verlauf.push({ r: 'h', t: j.antwort || '', ar: j.uebersetzung_ar || '' }); merken();
      if (!istAr && modus === 'gespraech' && stimmeErlaubt) sprechen(j.antwort);
    }).catch(function () { w.remove(); hanna({ ar: FEHLER.NETZ }, true); })
      .then(function () { laeuft = false; });
  }

  // ---------- Stimme: natürliche Gemini-Stimme (nur angemeldet), Web Audio ----------
  var stimmeErlaubt = false, ctx = null, quelle = null, tonCache = {};
  function tonBereit() { try { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); } catch (e) {} }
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
      return stimmeFrage(URL_H, JSON.stringify({ action: 'stimme', idToken: tok, niveau: niveau, text: s.replace(/[→←⇒]/g, ', ') }));
    }).then(function (j) {
      if (!j || !j.ok || !j.audio) return null;
      return (tonCache[s] = pcmPuffer(j.audio, j.rate || 24000));
    }).catch(function () { return null; });
  }
  function sprechen(t) {
    t = fuerStimme(t); if (!t || !angemeldet) return;
    tonBereit(); if (!ctx) return;
    stopp(); var nr = lauf, st = teile(t), ps = st.map(holen);
    (function weiter(i) {
      if (i >= ps.length) { return; }
      ps[i].then(function (buf) {
        if (nr !== lauf) return;
        if (!buf) { weiter(i + 1); return; }
        quelle = ctx.createBufferSource(); quelle.buffer = buf; quelle.connect(ctx.destination);
        quelle.onended = function () { quelle = null; weiter(i + 1); };
        quelle.start();
      });
    })(0);
  }
  function stopp() { lauf++; try { if (quelle) { quelle.onended = null; quelle.stop(); } } catch (e) {} quelle = null; }

  // Mikrofon: hört weiter bis 2,5 s Stille oder erneuter Klick
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition, rec = null, hoert = false, stille = null, gesagt = '', beenden = false;
  if (!SR) { mic.hidden = true; spr.hidden = true; }
  // Sprache des Mikrofons: Deutsch oder Arabisch (z. B. „عايز واجب الفصل 3“), je Modus gemerkt
  function micSprache() { var s = lesen('ha_hanna_mic_' + modus); return s === 'ar' || s === 'de' ? s : (modus === 'hilfe' && !nurDe ? 'ar' : 'de'); }
  function sprZeigen() { var ar = micSprache() === 'ar'; spr.textContent = ar ? 'ع' : 'DE'; spr.classList.toggle('ar', ar); }
  spr.onclick = function () { if (hoert) micAus(); schreiben('ha_hanna_mic_' + modus, micSprache() === 'ar' ? 'de' : 'ar'); sprZeigen(); };
  function micStopp() { beenden = true; clearTimeout(stille); try { rec && rec.stop(); } catch (e) {} }
  function micAus() {   // beim Senden: sofort aus, nichts mehr ins Feld schreiben, nicht noch einmal senden
    if (!hoert) return;
    beenden = true; hoert = false; clearTimeout(stille); gesagt = '';
    mic.classList.remove('an'); feld.placeholder = modus === 'hilfe' ? (nurDe ? 'Ihre Frage …' : 'اكتب سؤالك …') : 'Schreib auf Deutsch …';
    if (rec) { rec.onresult = null; rec.onend = null; try { rec.abort(); } catch (e) {} }
  }
  function micStart() {
    rec = new SR(); rec.lang = micSprache() === 'ar' ? 'ar-EG' : 'de-DE'; rec.interimResults = true; rec.continuous = true;
    var basis = gesagt;
    rec.onresult = function (ev) {
      var f = '', z = '';
      for (var i = 0; i < ev.results.length; i++) { if (ev.results[i].isFinal) f += ev.results[i][0].transcript + ' '; else z += ev.results[i][0].transcript; }
      gesagt = (basis + ' ' + f).replace(/\s+/g, ' ').trim(); feld.value = (gesagt + ' ' + z).trim(); groesse();
      clearTimeout(stille); stille = setTimeout(micStopp, 2500);
    };
    rec.onerror = function (e) { if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { beenden = true; hanna({ ar: 'اسمح للمتصفح باستخدام الميكروفون (من علامة القفل بجوار عنوان الموقع) ثم حاول مرة أخرى.' }, true); } };
    rec.onend = function () {
      if (!beenden) { try { micStart(); return; } catch (e) {} }
      hoert = false; mic.classList.remove('an'); feld.placeholder = modus === 'hilfe' ? (nurDe ? 'Ihre Frage …' : 'اكتب سؤالك …') : 'Schreib auf Deutsch …';
      var t = feld.value.trim(); if (t) senden(t);
    };
    rec.start();
  }
  mic.onclick = function () {
    tonBereit();
    if (hoert) { micStopp(); return; }
    stopp(); stimmeErlaubt = true; gesagt = ''; beenden = false; feld.value = '';
    hoert = true; mic.classList.add('an'); feld.placeholder = nurDe ? 'Ich höre zu … 🎤 = senden' : 'أستمع إليك … اضغط 🎤 للإرسال';
    try { micStart(); } catch (e) { hoert = false; mic.classList.remove('an'); }
  };

  // ---------- Bedienung ----------
  function groesse() { feld.style.height = 'auto'; feld.style.height = Math.min(feld.scrollHeight, 110) + 'px'; }
  feld.addEventListener('input', groesse);
  feld.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); senden(feld.value); } });
  form.addEventListener('submit', function (e) { e.preventDefault(); senden(feld.value); });
  var gebaut = false;
  function oeffnen() {
    if (!gebaut) { aufbauen(); gebaut = true; }
    panel.hidden = false; blase.classList.add('offen'); document.documentElement.classList.add('hw-auf');
    setTimeout(function () { feld.focus(); }, 50);
    schreiben('ha_hanna_w_offen', 1, sessionStorage);
  }
  function schliessen() { panel.hidden = true; blase.classList.remove('offen'); document.documentElement.classList.remove('hw-auf'); stopp(); schreiben('ha_hanna_w_offen', 0, sessionStorage); blase.focus(); }
  blase.onclick = function () { if (panel.hidden) oeffnen(); else schliessen(); };
  zu.onclick = schliessen;
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) schliessen(); });
  tH.onclick = function () { if (laeuft || modus === 'hilfe') return; modus = 'hilfe'; merken(); stopp(); aufbauen(); };
  tG.onclick = function () {
    if (laeuft || modus === 'gespraech') return;
    if (!angemeldet) { hanna({ ar: FEHLER.KONTO, de: nurDe ? 'Bitte melden Sie sich an, um mit Hanna Deutsch zu sprechen.' : '', link: [nurDe ? 'Anmelden →' : 'تسجيل الدخول ←', 'konto.html?weiter=' + encodeURIComponent(location.pathname.split('/').pop() || 'index.html')] }, true); return; }
    modus = 'gespraech'; stimmeErlaubt = true; merken(); stopp(); aufbauen();
  };
  niv.onchange = function () { niveau = niv.value; verlauf = []; merken(); aufbauen(); };
  if (lesen('ha_hanna_w_offen', sessionStorage) === 1) oeffnen();
})();
