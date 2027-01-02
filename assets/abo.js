/* Hannover Sprachakademie – Abo (Plan vom 01.01.2027)
   HA_ABO.token()            frisches Firebase-ID-Token (aus dem gespeicherten Konto)
   HA_ABO.status(neu)        Abo-Status vom Server (10 Minuten im Tab gemerkt)
   HA_ABO.paywall(box, s)    Karte „Weiter mit dem Abo“ (Übungsseite)
   HA_ABO.karte(box)         Abo-Karte auf „Mein Konto“ (Status, Akademie-Code, Bestellung)
   Solange im Blatt „Abo-Einstellungen“ „nein“ steht (s.an = false), zeigt keine Seite etwas vom Abo. */
(function () {
  'use strict';
  var CFG = window.HA_CONFIG || {};
  var MERK = 'ha_abo_status';

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function konto() { try { return JSON.parse(localStorage.getItem('ha_konto') || 'null'); } catch (e) { return null; } }

  function token() {
    var k = konto();
    if (!k || !k.refreshToken) return Promise.resolve('');
    var t = null;
    try { t = JSON.parse(sessionStorage.getItem('ha_tok') || 'null'); } catch (e) {}
    if (t && t.uid === k.uid && t.bis > Date.now()) return Promise.resolve(t.id);
    return fetch('https://securetoken.googleapis.com/v1/token?key=' + encodeURIComponent(CFG.firebaseApiKey), {
      method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(k.refreshToken)
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j.id_token) return '';
      if (j.refresh_token && j.refresh_token !== k.refreshToken) { k.refreshToken = j.refresh_token; try { localStorage.setItem('ha_konto', JSON.stringify(k)); } catch (e) {} }
      try { sessionStorage.setItem('ha_tok', JSON.stringify({ uid: k.uid, id: j.id_token, bis: Date.now() + 50 * 60000 })); } catch (e) {}
      return j.id_token;
    }).catch(function () { return ''; });
  }

  function server(daten) {
    return token().then(function (tok) {
      if (!tok) return { ok: false, fehler: 'KONTO' };
      daten.action = 'abo'; daten.idToken = tok;
      return fetch(CFG.apiUrl, { method: 'POST', body: JSON.stringify(daten) }).then(function (r) { return r.json(); });
    }).catch(function () { return { ok: false, fehler: 'NETZ' }; });
  }
  function merken(s) { try { if (s && s.ok) sessionStorage.setItem(MERK, JSON.stringify({ t: Date.now(), s: s })); else sessionStorage.removeItem(MERK); } catch (e) {} }
  function status(neu) {
    if (!neu) {
      try { var m = JSON.parse(sessionStorage.getItem(MERK) || 'null'); if (m && Date.now() - m.t < 600000) return Promise.resolve(m.s); } catch (e) {}
    }
    return server({ was: 'status' }).then(function (s) { merken(s); return s; });
  }

  function fehlerText(j) {
    var f = j && j.fehler;
    if (f === 'NETZ') return 'Keine Verbindung. Bitte erneut versuchen. · تعذّر الاتصال. أعد المحاولة.';
    if (f === 'CODE') return 'Dieser Code ist nicht bekannt. · هذا الرمز غير معروف. تحقّق منه أو اسأل المحاضر.';
    if (f === 'GESPERRT') return 'Dieser Code ist nicht mehr aktiv. · هذا الرمز لم يعد مفعَّلًا.';
    if (f === 'VERGEBEN') return 'Dieser Code gehört zu einem anderen Konto. · هذا الرمز مرتبط بحساب آخر.';
    if (f === 'AUS') return 'Der Verkauf ist noch nicht eröffnet. · البيع لم يبدأ بعد.';
    if (f === 'OFFEN') return 'Ihre Bestellung wird schon geprüft. · طلبك قيد المراجعة بالفعل.';
    if (f === 'DATEN') return 'Bitte die Referenznummer aus InstaPay prüfen (6–40 Zeichen). · تحقّق من رقم العملية في إنستاباي (من 6 إلى 40 خانة).';
    if (f === 'LIMIT') return 'Zu viele Versuche. Bitte später erneut. · محاولات كثيرة. أعد المحاولة لاحقًا.';
    if (f === 'KONTO') return 'Bitte melden Sie sich erneut an. · سجّل الدخول مرة أخرى.';
    return 'Fehler. Bitte später erneut versuchen. · حدث خطأ. أعد المحاولة لاحقًا.';
  }
  function mbox(text, art) { var m = el('div', 'k-meldung abo-m ' + art); String(text).split(' · ').forEach(function (x, i) { var s = el('span', i ? 'ar' : null, x); if (i) s.dir = 'rtl'; m.appendChild(s); }); return m; }
  function preisBox(s) { var p = el('p', 'abo-preis'); add(p, el('span', null, s.preis + ' EGP / ' + s.tage + ' Tage'), el('span', 'ar', s.preis + ' جنيهًا لمدة ' + s.tage + ' يومًا')); return p; }
  function zeile(de, ar) { var p = el('p', 'abo-z'); add(p, el('span', null, de)); if (ar) add(p, el('span', 'ar', ar)); return p; }

  /* ---------- Übungsseite: Kapitel nur mit Abo ---------- */
  function paywall(box, s) {
    var c = el('section', 'card abo-wand');
    add(c, el('div', 'abo-schloss', '🔒'), el('h2', null, 'Weiter mit dem Abo · أكمل بالاشتراك'));
    if (s && s.ok) {
      c.appendChild(zeile('Kapitel 1–' + s.frei + ' jedes Niveaus sind kostenlos. Für dieses Kapitel und alle weiteren brauchen Sie ein Abo.',
        'الفصول من 1 إلى ' + s.frei + ' في كل مستوى مجانية. لهذا الفصل وكل الفصول التالية تحتاج إلى اشتراك.'));
      c.appendChild(preisBox(s));
      if (s.akademie) c.appendChild(el('p', 'ar abo-hinweis', 'هذا سعر طلاب الأكاديمية.'));
      else c.appendChild(el('p', 'ar abo-hinweis', 'طالب في الأكاديمية؟ اكتب رمزك الشخصي في «حسابي» لتحصل على سعر ' + s.preisAk + ' جنيهًا.'));
      if (s.offen) c.appendChild(zeile('Ihre Bestellung ' + s.offen.nr + ' wird geprüft. Das Abo startet nach der Bestätigung der Zahlung.',
        'طلبك رقم ' + s.offen.nr + ' قيد المراجعة. يبدأ الاشتراك بعد تأكيد الدفع.'));
    } else {
      c.appendChild(zeile('Für dieses Kapitel brauchen Sie ein Abo.', 'هذا الفصل متاح بالاشتراك.'));
    }
    var a = el('a', 'btn gold', s && s.offen ? 'Status ansehen · متابعة الطلب' : 'Jetzt abonnieren · اشترك الآن'); a.href = 'konto.html#abo';
    var z = el('a', 'btn ghost', 'Zu den Übungen · إلى التمارين'); z.href = 'uebungen.html';
    add(c, add(el('div', 'row'), a, z));
    box.appendChild(c);
  }

  /* ---------- Mein Konto: Abo-Karte ---------- */
  function karte(box) {
    var c = el('section', 'card k-card abo-karte'); c.id = 'abo'; c.hidden = true;
    box.appendChild(c);
    function zeichnen(s, meldung, art) {
      while (c.firstChild) c.removeChild(c.firstChild);
      if (!s || !s.ok || !s.an) { c.hidden = true; return; }
      c.hidden = false;
      var f = el('div', 'k-form');
      f.appendChild(el('h2', null, '⭐ Mein Abo · اشتراكي'));
      if (meldung) { f.appendChild(mbox(meldung, art || 'err')); }
      if (s.aktiv) {
        f.appendChild(mbox('Aktiv bis ' + s.bis + ' · اشتراكك ساري حتى ' + s.bis, 'ok'));
        if (s.rest != null && s.rest >= 0 && s.rest <= 3) f.appendChild(zeile('Ihr Abo endet bald. Verlängern Sie jetzt, damit Sie ohne Pause weiterlernen.',
          'ينتهي اشتراكك ' + ['اليوم', 'غدًا', 'بعد يومين', 'بعد 3 أيام'][s.rest] + '. جدِّده الآن لتكمل دون انقطاع.'));
      } else {
        f.appendChild(zeile('Kapitel 1–' + s.frei + ' jedes Niveaus sind kostenlos. Mit dem Abo öffnen Sie alle Kapitel und Finaltests.',
          'الفصول من 1 إلى ' + s.frei + ' في كل مستوى مجانية. بالاشتراك تُفتح لك كل الفصول والامتحانات النهائية.'));
      }
      f.appendChild(preisBox(s));
      f.appendChild(el('p', 'ar abo-hinweis', s.akademie ? 'سعر طلاب الأكاديمية (رمزك الشخصي مفعَّل).' : 'السعر العادي. طلاب الأكاديمية يدفعون ' + s.preisAk + ' جنيهًا.'));

      // Akademie-Code
      if (!s.akademie) {
        var fa = el('form', 'abo-teil'); fa.noValidate = true;
        var la = el('label', 'kf'); add(la, add(el('span', 'kf-t'), el('b', null, 'Code von der Lehrkraft'), el('small', 'ar', 'رمزك الشخصي من المحاضر')));
        var ia = el('input'); ia.type = 'text'; ia.placeholder = 'XXXX-XXXX'; ia.maxLength = 12; ia.autocomplete = 'off'; ia.spellcheck = false; ia.dir = 'ltr';
        la.appendChild(ia); fa.appendChild(la);
        var ba = el('button', 'btn ghost', 'Akademie-Preis aktivieren · تفعيل سعر الأكاديمية'); ba.type = 'submit'; fa.appendChild(ba);
        fa.onsubmit = function (e) {
          e.preventDefault();
          var code = ia.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
          if (code.length !== 8) { zeichnen(s, 'Der Code hat 8 Zeichen. · الرمز مكوَّن من 8 خانات.'); return; }
          ba.disabled = true;
          server({ was: 'akademie', code: code }).then(function (j) {
            if (j && j.ok) { merken(j); zeichnen(j, 'Akademie-Preis aktiviert. · تم تفعيل سعر الأكاديمية.', 'ok'); }
            else { ba.disabled = false; zeichnen(s, fehlerText(j)); }
          });
        };
        f.appendChild(fa);
      }

      // Bestellung
      if (s.offen) {
        f.appendChild(mbox('Bestellung ' + s.offen.nr + ' vom ' + s.offen.am + ' wird geprüft. · طلبك رقم ' + s.offen.nr + ' بتاريخ ' + s.offen.am + ' قيد المراجعة. يبدأ الاشتراك بعد تأكيد الدفع.', 'ok'));
      } else if (!s.aktiv || (s.rest != null && s.rest <= 3)) {
        var fb = el('form', 'abo-teil'); fb.noValidate = true;
        fb.appendChild(el('h3', null, (s.aktiv ? 'Verlängern' : 'Abonnieren') + ' · ' + (s.aktiv ? 'تجديد الاشتراك' : 'الاشتراك')));
        fb.appendChild(zeile('1. Überweisen Sie ' + s.preis + ' EGP:', '١. حوِّل ' + s.preis + ' جنيهًا:'));
        fb.appendChild(el('p', 'abo-konto', s.zahlung));
        fb.appendChild(zeile('2. Schreiben Sie die Referenznummer aus InstaPay:', '٢. اكتب رقم العملية من إنستاباي:'));
        var ib = el('input'); ib.type = 'text'; ib.maxLength = 40; ib.autocomplete = 'off'; ib.spellcheck = false; ib.dir = 'ltr'; ib.placeholder = 'Referenznummer';
        var lb = el('label', 'kf'); lb.appendChild(ib); fb.appendChild(lb);
        fb.appendChild(zeile('3. Wir prüfen die Zahlung. Danach ist Ihr Abo ' + s.tage + ' Tage aktiv.', '٣. نراجع التحويل، ثم يُفعَّل اشتراكك لمدة ' + s.tage + ' يومًا.'));
        var bb = el('button', 'btn gold', 'Bestellung senden · إرسال الطلب'); bb.type = 'submit'; fb.appendChild(bb);
        fb.onsubmit = function (e) {
          e.preventDefault();
          var ref = ib.value.replace(/\s+/g, '');
          if (!/^[A-Za-z0-9-]{6,40}$/.test(ref)) { zeichnen(s, fehlerText({ fehler: 'DATEN' })); return; }
          bb.disabled = true;
          server({ was: 'bestellen', ref: ref }).then(function (j) {
            if (j && j.ok) { merken(j); zeichnen(j, 'Danke! Ihre Bestellung ist angekommen. · شكرًا، وصل طلبك.', 'ok'); }
            else { bb.disabled = false; zeichnen(s, fehlerText(j)); }
          });
        };
        f.appendChild(fb);
      }
      f.appendChild(el('p', 'ar abo-hinweis', 'يعمل الاشتراك على جهازين بحدٍّ أقصى. تقدّمك محفوظ دائمًا، حتى بعد انتهاء الاشتراك.'));
      c.appendChild(f);
      if (location.hash === '#abo') setTimeout(function () { c.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 50);
    }
    status(true).then(function (s) { zeichnen(s); });
  }

  /* ---------- Phase 2: geschützte Inhalte (assets/abo-liste.js, tools/abo-build.ps1) ----------
     laden(src) → Promise<true|false>. Nicht geschützt oder Schutz aus → normales <script>.
     Geschützt → Schlüssel vom Server (alle Anfragen eines Augenblicks in EINER Anfrage), dann X.abo entschlüsseln. */
  var L = window.HA_ABO_LISTE || { schutz: false, dateien: [] };
  var KMERK = 'ha_abo_k', warte = [], timer = null, sperre = '';
  function geschuetzt(src) { var p = String(src).split('?')[0]; return L.dateien.indexOf(p) >= 0 ? p : ''; }
  function skript(src) { return new Promise(function (ok) { var s = document.createElement('script'); s.src = src; s.onload = function () { ok(true); }; s.onerror = function () { ok(false); }; document.head.appendChild(s); }); }
  function geraet() {
    try {
      var g = localStorage.getItem('ha_geraet');
      if (!g || !/^[a-z0-9]{8}$/.test(g)) { g = Math.random().toString(36).slice(2, 10); while (g.length < 8) g += '0'; localStorage.setItem('ha_geraet', g); }
      return g;
    } catch (e) { return 'unbekannt'; }
  }
  function kLesen() { try { var m = JSON.parse(sessionStorage.getItem(KMERK) || 'null'); if (m && m.v === L.v) return m.k; } catch (e) {} return {}; }
  function kSchreiben(k) { try { sessionStorage.setItem(KMERK, JSON.stringify({ v: L.v, k: k })); } catch (e) {} }
  function schluessel(pfade) {
    return new Promise(function (ok) { warte.push({ p: pfade, ok: ok }); if (!timer) timer = setTimeout(abholen, 0); });
  }
  function abholen() {
    timer = null;
    var jobs = warte; warte = [];
    var km = kLesen(), fehlt = [];
    jobs.forEach(function (j) { j.p.forEach(function (p) { if (!km[p] && fehlt.indexOf(p) < 0) fehlt.push(p); }); });
    var anfrage = fehlt.length ? server({ was: 'schluessel', dateien: fehlt, geraet: geraet() }) : Promise.resolve({ ok: true, schluessel: {} });
    anfrage.then(function (j) {
      if (j && j.ok) { var s = j.schluessel || {}; Object.keys(s).forEach(function (p) { km[p] = s[p]; }); kSchreiben(km); sperre = j.gesperrt || ''; }
      else sperre = (j && j.fehler) || 'NETZ';
      jobs.forEach(function (x) { x.ok(km); });
    });
  }
  function bytes(b64) { var s = atob(b64), a = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; }
  function entschluesseln(p, b64key) {
    return fetch(p.replace(/\.js$/, '.abo') + '?v=' + L.v).then(function (r) { if (!r.ok) throw new Error('netz'); return r.arrayBuffer(); }).then(function (ab) {
      return crypto.subtle.importKey('raw', bytes(b64key), { name: 'AES-CBC' }, false, ['decrypt']).then(function (k) {
        return crypto.subtle.decrypt({ name: 'AES-CBC', iv: new Uint8Array(ab, 0, 16) }, k, new Uint8Array(ab, 16));
      });
    }).then(function (buf) {
      JSON.parse(new TextDecoder().decode(buf)).forEach(function (x) {
        if (x.z === 'HA_PRUEFUNG.modelle') { var P = window.HA_PRUEFUNG = window.HA_PRUEFUNG || {}; (P.modelle = P.modelle || {})[x.k] = x.w; }
        else { window[x.z] = window[x.z] || {}; window[x.z][x.k] = x.w; }
      });
      return true;
    }).catch(function () { return false; });
  }
  // Schutz an für diese Datei? (schutz = alles; schutzPruefung = nur die Modellsätze der Prüfungen, Prüfungskauf)
  function schutzFuer(p) { return !!p && (L.schutz || (L.schutzPruefung && /^pruefung\//.test(p))); }
  function laden(src) {
    var p = geschuetzt(src);
    if (!schutzFuer(p)) return skript(src);
    return schluessel([p]).then(function (km) { return km[p] ? entschluesseln(p, km[p]) : false; });
  }
  // true = Datei ist geschützt und gerade nicht freigeschaltet (Abo fehlt / Gerät / Netz)
  function gesperrt(src) { return schutzFuer(geschuetzt(src)); }

  /* ---------- Prüfungskauf (02.01.2027): jede Prüfung einzeln, Modellsatz 1 frei ----------
     window.HA_ABO_PRUEFUNG = Kennung der Prüfung (assets/abo-start.js), z. B. 'dtz-b1' */
  function betragText(s) { return s.waehrung === 'EUR' ? [s.betrag + ' €', s.betrag + ' يورو'] : [s.betrag + ' EGP', s.betrag + ' جنيه']; }
  function prKarte(box, p) {
    var c = el('section', 'card abo-wand abo-pr');
    box.appendChild(c);
    function zeichnen(s, meldung, art) {
      while (c.firstChild) c.removeChild(c.firstChild);
      add(c, el('div', 'abo-schloss', '🔒'), el('h2', null, 'Alle Modellsätze öffnen · افتح كل نماذج الامتحان'));
      if (meldung) c.appendChild(mbox(meldung, art || 'err'));
      if (!konto()) {
        c.appendChild(zeile('Modellsatz 1 ist kostenlos. Für alle weiteren Modellsätze melden Sie sich an und kaufen diese Prüfung.',
          'النموذج الأول مجاني. لفتح باقي النماذج سجّل الدخول، ثم اشترِ هذا الامتحان.'));
        var a = el('a', 'btn gold', 'Anmelden · تسجيل الدخول'); a.href = 'konto.html';
        add(c, add(el('div', 'row'), a));
        return;
      }
      if (!s || !s.ok) { if (!meldung) c.appendChild(mbox(fehlerText(s), 'err')); return; }
      var bt = betragText(s);
      if (s.aktiv) {
        if (sperre === 'GERAETE') c.appendChild(zeile('Ihr Kauf ist schon auf ' + s.geraete + ' Geräten aktiv.', 'الشراء مفعَّل بالفعل على الحد الأقصى من الأجهزة (' + s.geraete + '). تواصل مع الأكاديمية لتغيير جهاز.'));
        else {
          c.appendChild(mbox('Gekauft – gültig bis ' + s.bis + '. Bitte laden Sie die Seite neu. · تم الشراء، وهو ساري حتى ' + s.bis + '. أعد تحميل الصفحة.', 'ok'));
          var nb = el('button', 'btn gold', 'Seite neu laden · إعادة تحميل الصفحة'); nb.type = 'button'; nb.onclick = function () { try { sessionStorage.removeItem(KMERK); } catch (e) {} location.reload(); };
          add(c, add(el('div', 'row'), nb));
        }
        return;
      }
      c.appendChild(zeile('Modellsatz 1 ist kostenlos. Mit dem Kauf öffnen Sie alle Modellsätze von „' + s.name + '“ für ' + s.tage + ' Tage.',
        'النموذج الأول مجاني. بالشراء تُفتح لك كل نماذج «' + s.name + '» لمدة ' + s.tage + ' يومًا.'));
      var pb = el('p', 'abo-preis'); add(pb, el('span', null, bt[0] + ' · ' + s.name), el('span', 'ar', bt[1] + ' للامتحان كاملًا'));
      c.appendChild(pb);
      if (s.offen) {
        c.appendChild(mbox('Bestellung ' + s.offen.nr + ' vom ' + s.offen.am + ' wird geprüft. · طلبك رقم ' + s.offen.nr + ' بتاريخ ' + s.offen.am + ' قيد المراجعة. تُفتح النماذج بعد تأكيد الدفع.', 'ok'));
        return;
      }
      var f = el('form', 'abo-teil'); f.noValidate = true;
      f.appendChild(el('h3', null, 'Prüfung kaufen · شراء الامتحان'));
      f.appendChild(zeile('1. Überweisen Sie ' + bt[0] + ':', '١. حوِّل ' + bt[1] + ':'));
      f.appendChild(el('p', 'abo-konto', s.zahlung));
      f.appendChild(zeile('2. Schreiben Sie die Referenznummer der Zahlung:', '٢. اكتب رقم العملية (من إنستاباي أو من إيصال التحويل البنكي):'));
      var ib = el('input', 'abo-ref'); ib.type = 'text'; ib.maxLength = 40; ib.autocomplete = 'off'; ib.spellcheck = false; ib.dir = 'ltr'; ib.placeholder = 'Referenznummer';
      f.appendChild(ib);
      f.appendChild(zeile('3. Wir prüfen die Zahlung. Danach sind alle Modellsätze ' + s.tage + ' Tage offen.', '٣. نراجع التحويل، ثم تُفتح لك كل النماذج لمدة ' + s.tage + ' يومًا.'));
      var bb = el('button', 'btn gold', 'Bestellung senden · إرسال الطلب'); bb.type = 'submit'; f.appendChild(bb);
      f.onsubmit = function (e) {
        e.preventDefault();
        var ref = ib.value.replace(/\s+/g, '');
        if (!/^[A-Za-z0-9-]{6,40}$/.test(ref)) { zeichnen(s, 'Bitte die Referenznummer prüfen (6–40 Zeichen). · تحقّق من رقم العملية (من 6 إلى 40 خانة).'); return; }
        bb.disabled = true;
        server({ was: 'pkaufen', p: p, ref: ref }).then(function (j) {
          if (j && j.ok) zeichnen(j, 'Danke! Ihre Bestellung ist angekommen. · شكرًا، وصل طلبك.', 'ok');
          else { bb.disabled = false; zeichnen(s, fehlerText(j)); }
        });
      };
      c.appendChild(f);
      c.appendChild(el('p', 'ar abo-hinweis', 'يعمل الشراء على جهازين بحدٍّ أقصى. كل امتحان يُشترى وحده.'));
    }
    if (!konto()) zeichnen(null);
    else { c.appendChild(el('p', 'abo-hinweis', '…')); server({ was: 'pstatus', p: p }).then(function (s) { zeichnen(s); }); }
    return c;
  }

  /* Karte für Trainer und Prüfungen */
  function paywallInhalt(box) {
    if (window.HA_ABO_PRUEFUNG && L.schutzPruefung) return prKarte(box, window.HA_ABO_PRUEFUNG);
    var c = el('section', 'card abo-wand');
    add(c, el('div', 'abo-schloss', '🔒'), el('h2', null, 'Teil des Abos · متاح بالاشتراك'));
    if (sperre === 'GERAETE') c.appendChild(zeile('Ihr Abo ist schon auf 2 Geräten aktiv.', 'اشتراكك مفعَّل بالفعل على جهازين، وهذا هو الحد الأقصى. تواصل مع الأكاديمية لتغيير جهاز.'));
    else if (sperre === 'NETZ' || sperre === 'LIMIT' || sperre === 'SERVER') c.appendChild(zeile('Keine Verbindung zum Server. Bitte später erneut versuchen.', 'تعذّر الاتصال بالخادم. أعد المحاولة لاحقًا.'));
    c.appendChild(zeile('Kostenlos sind: Kapitel 1–' + (L.frei || 3) + ' jedes Niveaus, die ersten ' + (L.frei || 3) + ' Grammatikthemen jedes Niveaus und Modellsatz 1 jeder Prüfung. Alles andere öffnen Sie mit dem Abo.',
      'المجاني: الفصول من 1 إلى ' + (L.frei || 3) + ' في كل مستوى، وأول ' + (L.frei || 3) + ' موضوعات قواعد في كل مستوى، والنموذج الأول من كل امتحان. وكل ما عدا ذلك يُفتح بالاشتراك.'));
    var a = el('a', 'btn gold', 'Jetzt abonnieren · اشترك الآن'); a.href = 'konto.html#abo';
    add(c, add(el('div', 'row'), a));
    box.appendChild(c);
    return c;
  }

  window.HA_ABO = { token: token, status: status, paywall: paywall, paywallInhalt: paywallInhalt, karte: karte, fehlerText: fehlerText, laden: laden, gesperrt: gesperrt, geschuetzt: function (s) { return !!geschuetzt(s); } };
})();
