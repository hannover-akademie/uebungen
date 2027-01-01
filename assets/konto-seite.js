/* Hannover Sprachakademie – Seite konto.html: Anmelden · Konto erstellen · Passwort vergessen · Mein Konto
   Anmeldung über Google Firebase Authentication (REST). Die Passwörter speichert nur Google, nie die Website oder das Blatt.
   Name (wie im Pass) und Telefon gehen an das Google-Blatt „Konten“ (Apps Script, Aktion „konto“);
   der Server prüft die Anmeldung selbst bei Google (accounts:lookup), bevor er etwas speichert.
   Ein Konto für beide Websites (14.12.2026): Mit CFG.hauptkonto = 'https://hannover-akademie.com' fragt die Seite zuerst still dort nach
   (/api/lernen, Antwort im #-Teil der Adresse). Wer dort angemeldet ist, kommt ohne zweites Passwort herein. */
(function () {
  'use strict';
  // Schutz gegen Clickjacking: Die Anmeldeseite darf nicht in einer fremden Seite (iframe) laufen.
  if (window.top !== window.self) { document.documentElement.style.display = 'none'; try { window.top.location.replace(window.self.location.href); } catch (e) {} return; }
  var CFG = window.HA_CONFIG || {};
  var KEY = CFG.firebaseApiKey;
  var ID = 'https://identitytoolkit.googleapis.com/v1/accounts:';
  var SPEICHER = 'ha_konto', PROFIL = 'ha_konto_profil';
  var app = document.getElementById('app');

  // ------------------------------------------------------------ Hilfen
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function leeren() { while (app.firstChild) app.removeChild(app.firstChild); }
  function lesen(s) { try { return JSON.parse(localStorage.getItem(s) || 'null'); } catch (e) { return null; } }
  function schreiben(s, v) { try { if (v == null) localStorage.removeItem(s); else localStorage.setItem(s, JSON.stringify(v)); } catch (e) {} }

  var qs = new URLSearchParams(location.search);
  var weiter = qs.get('weiter') || 'uebungen.html';
  if (!/^[a-z0-9-]+\.html(\?[^#\s]*)?(#[\w-]*)?$/.test(weiter) || /^konto\.html/.test(weiter)) weiter = 'uebungen.html';

  var FEHLER = {
    EMAIL_EXISTS: ['Diese E-Mail-Adresse hat schon ein Konto. Bitte melden Sie sich an.', 'هذا البريد الإلكتروني له حساب بالفعل. يُرجى تسجيل الدخول.'],
    INVALID_LOGIN_CREDENTIALS: ['E-Mail oder Passwort ist falsch.', 'البريد الإلكتروني أو كلمة المرور غير صحيحة.'],
    INVALID_PASSWORD: ['E-Mail oder Passwort ist falsch.', 'البريد الإلكتروني أو كلمة المرور غير صحيحة.'],
    EMAIL_NOT_FOUND: ['E-Mail oder Passwort ist falsch.', 'البريد الإلكتروني أو كلمة المرور غير صحيحة.'],
    INVALID_EMAIL: ['Die E-Mail-Adresse ist ungültig.', 'البريد الإلكتروني غير صالح.'],
    USER_DISABLED: ['Dieses Konto ist gesperrt. Bitte wenden Sie sich an die Akademie.', 'هذا الحساب موقوف. يُرجى التواصل مع الأكاديمية.'],
    TOO_MANY_ATTEMPTS_TRY_LATER: ['Zu viele Versuche. Bitte warten Sie einige Minuten.', 'محاولات كثيرة جدًّا. يُرجى الانتظار بضع دقائق.'],
    WEAK_PASSWORD: ['Das Passwort ist zu schwach: mindestens 10 Zeichen, mit Buchstaben und Zahlen.', 'كلمة المرور ضعيفة: 10 أحرف على الأقل، وفيها حروف وأرقام.'],
    PASSWORD_DOES_NOT_MEET_REQUIREMENTS: ['Das Passwort ist zu schwach: mindestens 10 Zeichen, mit Buchstaben und Zahlen.', 'كلمة المرور ضعيفة: 10 أحرف على الأقل، وفيها حروف وأرقام.'],
    NETZ: ['Keine Verbindung. Bitte prüfen Sie Ihr Internet.', 'لا يوجد اتصال. يُرجى التحقق من الإنترنت.']
  };
  function fehlerText(code) {
    code = String(code || '').split(' ')[0].split(':')[0];
    var f = FEHLER[code] || ['Es ist ein Fehler aufgetreten (' + code + '). Bitte versuchen Sie es erneut.', 'حدث خطأ. يُرجى المحاولة مرة أخرى.'];
    return f[0] + ' · ' + f[1];
  }

  function firebase(methode, body) {
    return fetch(ID + methode + '?key=' + encodeURIComponent(KEY), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error((j && j.error && j.error.message) || 'HTTP' + r.status); return j; }); },
        function () { throw new Error('NETZ'); });
  }
  function server(body) {   // Google-Blatt (Apps Script); Fehler hier blockieren die Anmeldung nicht
    if (!CFG.apiUrl) return Promise.resolve({ ok: false });
    return fetch(CFG.apiUrl, { method: 'POST', body: JSON.stringify(body) }).then(function (r) { return r.json(); }).catch(function () { return { ok: false, fehler: 'NETZ' }; });
  }

  // ------------------------------------------------------------ Ein Konto mit hannover-akademie.com
  var HAUPT = CFG.hauptkonto || '', SSO = 'ha_sso', AUS = 'ha_sso_aus';
  function sMerken(s, v) { try { if (v == null) sessionStorage.removeItem(s); else sessionStorage.setItem(s, v); } catch (e) {} }
  function sLesen(s) { try { return sessionStorage.getItem(s); } catch (e) { return null; } }
  function zumHauptkonto(art) {   // art: 'still' (nur nachsehen) | 'neu' (Konto erstellen) | '' (anmelden)
    var zufall = new Uint8Array(24); crypto.getRandomValues(zufall);
    var state = Array.prototype.map.call(zufall, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
    sMerken(SSO, state);
    if (sLesen(SSO) !== state) return false;   // ohne Speicher keine sichere Rückkehr
    if (art !== 'still') schreiben(AUS, null);
    var sp = 'ar'; try { if (localStorage.getItem('ha_sprache') === 'de') sp = 'de'; } catch (e) {}
    var q = new URLSearchParams({ state: state, weiter: weiter, lang: sp }); if (art) q.set(art, '1');
    location.replace(HAUPT + '/api/lernen?' + q);
    return true;
  }
  function rueckkehr() {   // Antwort von /api/lernen lesen und sofort aus der Adresse entfernen
    if (!/^#sso=/.test(location.hash)) return null;
    var a = new URLSearchParams(location.hash.slice(1)), state = sLesen(SSO);
    sMerken(SSO, null);
    history.replaceState(null, '', location.pathname + location.search);
    return state && a.get('state') === state ? a : new URLSearchParams('sso=fehler');
  }
  var NAME_OK = /^[A-Za-zÀ-ÖØ-öø-ÿ'’-]+( [A-Za-zÀ-ÖØ-öø-ÿ'’-]+){3,}$/;
  // Admin-Konto der Akademie (Postfach bei der Webfirma): keine Bestätigungs-E-Mail, nur bei Anmeldung über hannover-akademie.com
  // (Merkmal "sb" der Hauptseite am Konto). Der Server prüft dasselbe noch einmal (mailAusnahme_ in Code.gs).
  function mailAusnahme(u) {
    if (String(u.email || '').trim().toLowerCase() !== 'admin@gmail.com') return false;
    try { return !!JSON.parse(u.customAttributes || '{}').sb; } catch (e) { return false; }
  }
  function ssoFertig(sitzung, name, tel) {   // sitzung: Antwort von Firebase mit idToken und refreshToken
    return firebase('lookup', { idToken: sitzung.idToken }).then(function (l) {
      var u = (l.users || [])[0] || {};
      if (!u.emailVerified && !mailAusnahme(u)) return mailBestaetigen(u, sitzung, name, tel);
      var anfrage = { action: 'konto', idToken: sitzung.idToken, telefon: tel || '' };
      if (NAME_OK.test(name || '')) anfrage.name = name;
      return server(anfrage).then(function (s) {
        if (s && s.ok && !s.name) return nameFragen(u, sitzung, tel);
        eintreten(u, sitzung, (s && s.ok && s.name) || u.displayName || name || '');
      });
    });
  }
  function eintreten(u, sitzung, name) {
    schreiben(SPEICHER, { uid: u.localId, email: u.email, name: name, refreshToken: sitzung.refreshToken, verified: true, seit: Date.now() });
    schreiben(AUS, null);
    location.replace(weiter);
  }
  function schritt(deTitel, arText) {   // Karte für einen einzelnen Schritt
    var card = rahmen(''), f = el('form', 'k-form'); f.noValidate = true;
    f.appendChild(el('h2', null, deTitel)); f.appendChild(el('p', 'ar', arText));
    var box = el('div', 'k-meldung'); box.hidden = true; f.appendChild(box);
    card.appendChild(f);
    return { f: f, box: box };
  }
  function mailBestaetigen(u, sitzung, name, tel) {
    var s = schritt('E-Mail-Adresse bestätigen', 'خطوة واحدة لمرة واحدة فقط: أرسلنا رسالة إلى بريدك. اضغط على الرابط الموجود فيها، ثم عُد إلى هنا واضغط على الزر. إذا لم تجدها فابحث في مجلد الرسائل غير المرغوب فيها (Spam).');
    var adr = el('p', 'k-adresse', u.email); adr.dir = 'ltr'; s.f.insertBefore(adr, s.box);
    function senden() {
      return firebase('sendOobCode', { requestType: 'VERIFY_EMAIL', idToken: sitzung.idToken }).then(function () {
        sMerken('ha_mail_t', String(Date.now()));
        meldung(s.box, 'Die E-Mail wurde gesendet. · تم إرسال الرسالة.', 'ok');
      }, function (err) { meldung(s.box, fehlerText(err.message)); });
    }
    var b = knopf('Ich habe den Link geöffnet · فتحت الرابط'); s.f.appendChild(b);
    var nochmal = el('button', 'k-link', 'E-Mail erneut senden · إعادة إرسال الرسالة'); nochmal.type = 'button';
    nochmal.onclick = function () { nochmal.disabled = true; senden().then(function () { setTimeout(function () { nochmal.disabled = false; }, 30000); }); };
    s.f.appendChild(nochmal);
    s.f.onsubmit = function (e) {
      e.preventDefault(); warte(b, true); meldung(s.box, '');
      firebase('lookup', { idToken: sitzung.idToken }).then(function (l) {
        if (((l.users || [])[0] || {}).emailVerified) return ssoFertig(sitzung, name, tel);
        warte(b, false); meldung(s.box, 'Die Adresse ist noch nicht bestätigt. Bitte öffnen Sie zuerst den Link in der E-Mail. · لم يتم تأكيد البريد بعد. افتح الرابط الموجود في الرسالة أولًا.');
      }).catch(function (err) { warte(b, false); meldung(s.box, fehlerText(err.message)); });
    };
    if (Date.now() - Number(sLesen('ha_mail_t') || 0) > 600000) senden();
  }
  function nameFragen(u, sitzung, tel) {
    var s = schritt('Ihr Name für das Zertifikat', 'اكتب اسمك الرباعي بالحروف اللاتينية كما في جواز السفر. سيظهر هذا الاسم على شهادتك.');
    var i = feld(s.f, 'k-name', 'Vollständiger Name', 'الاسم الرباعي', 'text', { ac: 'name', dir: 'ltr', max: 100, ph: 'z. B. Ahmed Mohamed Ali Hassan' });
    var b = knopf('Speichern und weiter · حفظ ومتابعة'); s.f.appendChild(b);
    s.f.onsubmit = function (e) {
      e.preventDefault();
      var n = i.value.replace(/\s+/g, ' ').trim();
      if (!NAME_OK.test(n)) return meldung(s.box, 'Bitte mindestens 4 Namensteile in lateinischen Buchstaben eingeben. · يُرجى كتابة الاسم الرباعي على الأقل بالحروف اللاتينية.');
      warte(b, true); meldung(s.box, '');
      server({ action: 'konto', idToken: sitzung.idToken, name: n, telefon: tel || '' }).then(function (r) {
        if (!r || !r.ok) { warte(b, false); return meldung(s.box, fehlerText('NETZ')); }
        eintreten(u, sitzung, r.name || n);
      });
    };
    i.focus();
  }
  function verknuepfen(mail, ticket) {   // altes Lernplattform-Konto mit derselben E-Mail: einmal mit dessen Passwort bestätigen
    var s = schritt('Ihre Konten verbinden', 'لديك حساب سابق في منصة التدريب بالبريد نفسه. اكتب كلمة مروره مرة واحدة فقط، وسنربطه بحسابك في الأكاديمية. تبقى نتائجك وشهاداتك كما هي.');
    var adr = el('p', 'k-adresse', mail); adr.dir = 'ltr'; s.f.insertBefore(adr, s.box);
    var pw = feld(s.f, 'k-pw', 'Passwort der Lernplattform', 'كلمة مرور منصة التدريب', 'password', { ac: 'current-password', dir: 'ltr', max: 100 });
    var b = knopf('Verbinden · ربط الحسابين'); s.f.appendChild(b);
    var v = el('button', 'k-link', 'Passwort vergessen? · نسيت كلمة المرور؟'); v.type = 'button';
    v.onclick = function () {
      v.disabled = true;
      firebase('sendOobCode', { requestType: 'PASSWORD_RESET', email: mail }).then(function () {
        meldung(s.box, 'Wir haben Ihnen einen Link für ein neues Passwort geschickt. Geben Sie es danach hier ein. · أرسلنا إليك رابطًا لاختيار كلمة مرور جديدة. اكتبها هنا بعد ذلك.', 'ok');
      }, function (err) { v.disabled = false; meldung(s.box, fehlerText(err.message)); });
    };
    s.f.appendChild(v);
    s.f.onsubmit = function (e) {
      e.preventDefault();
      if (!pw.value) return;
      warte(b, true); meldung(s.box, '');
      firebase('signInWithPassword', { email: mail, password: pw.value, returnSecureToken: true }).then(function (j) {
        return fetch(HAUPT + '/api/lernen/verknuepfen', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ticket: ticket, idToken: j.idToken }) })
          .catch(function () {})   // Verbinden hat nicht geklappt: trotzdem anmelden, nächstes Mal wird wieder gefragt
          .then(function () { return ssoFertig(j, '', ''); });
      }).catch(function (err) { warte(b, false); meldung(s.box, fehlerText(err.message)); });
    };
    pw.focus();
  }
  function starten() {
    var a = HAUPT && rueckkehr();
    if (a) {
      var art = a.get('sso');
      if (art === 'ok') {
        return firebase('signInWithCustomToken', { token: a.get('token'), returnSecureToken: true })
          .then(function (j) { return ssoFertig(j, (a.get('name') || '').replace(/\s+/g, ' ').trim(), a.get('tel')); })
          .catch(function (err) { anmelden('', null, fehlerText(err.message)); });
      }
      if (art === 'verknuepfen') return verknuepfen(a.get('email'), a.get('ticket'));
      if (art === 'gesperrt') return anmelden('', null, fehlerText('USER_DISABLED'));
      if (art === 'fehler') return anmelden('', null, 'Die Anmeldung über hannover-akademie.com hat nicht geklappt. Bitte versuchen Sie es noch einmal. · لم يكتمل الدخول بحساب الأكاديمية. يُرجى المحاولة مرة أخرى.');
      return anmelden();
    }
    if (qs.get('neu') === '1') return HAUPT && zumHauptkonto('neu') ? null : registrieren();
    if (HAUPT && !lesen(AUS) && zumHauptkonto('still')) return;
    anmelden();
  }

  // ------------------------------------------------------------ Formular-Bausteine
  function feld(form, id, de, ar, typ, opt) {
    opt = opt || {};
    var w = el('label', 'kf');
    var t = el('span', 'kf-t'); t.appendChild(el('b', null, de)); t.appendChild(el('small', 'ar', ar)); w.appendChild(t);
    var i = el('input'); i.id = id; i.type = typ || 'text'; i.required = true;
    if (opt.ac) i.autocomplete = opt.ac;
    if (opt.ph) i.placeholder = opt.ph;
    if (opt.dir) i.dir = opt.dir;
    if (opt.min) i.minLength = opt.min;
    if (opt.max) i.maxLength = opt.max;
    w.appendChild(i);
    if (opt.hilfe) w.appendChild(el('small', 'kf-h', opt.hilfe));
    form.appendChild(w); return i;
  }
  function meldung(box, text, art) { box.textContent = text; box.className = 'k-meldung ' + (art || 'err'); box.hidden = !text; }
  function knopf(text) { var b = el('button', 'btn', text); b.type = 'submit'; return b; }
  function warte(b, an) { b.disabled = an; b.classList.toggle('laedt', an); }

  // ------------------------------------------------------------ Kopf mit Reitern
  function rahmen(aktiv) {
    leeren();
    var hero = add(el('section', 'k-hero'), el('h1', null, 'Willkommen bei der Hannover Sprachakademie'),
      el('p', 'ar', 'مرحبًا بك في أكاديمية هانوفر للغات. للدخول إلى التمارين والاختبارات يُرجى تسجيل الدخول أو إنشاء حساب.'));
    app.appendChild(hero);
    var card = el('section', 'card k-card');
    var reiter = el('div', 'k-reiter');
    [['anmelden', 'Anmelden', 'تسجيل الدخول'], ['registrieren', 'Konto erstellen', 'إنشاء حساب']].forEach(function (r) {
      var b = el('button', 'k-tab' + (r[0] === aktiv ? ' aktiv' : '')); b.type = 'button';
      b.appendChild(el('b', null, r[1])); b.appendChild(el('small', 'ar', r[2]));
      b.onclick = function () { if (r[0] === 'registrieren' && HAUPT && zumHauptkonto('neu')) return; zeige(r[0]); };
      reiter.appendChild(b);
    });
    if (aktiv) card.appendChild(reiter);
    app.appendChild(card);
    return card;
  }

  // ------------------------------------------------------------ Anmelden
  function anmelden(vorEmail, hinweis, fehler) {
    var card = rahmen('anmelden'), ziel = card;
    if (HAUPT) {   // ein Konto: zuerst das Akademie-Konto, das alte Formular aufklappbar darunter
      var sso = el('div', 'k-form');
      if (hinweis || fehler) { var hb = el('div', 'k-meldung'); meldung(hb, hinweis || fehler, hinweis ? 'ok' : 'err'); sso.appendChild(hb); hinweis = null; }
      sso.appendChild(el('p', 'ar', 'حساب واحد للموقعين: ادخل بحسابك في hannover-akademie.com، ولا تحتاج إلى حساب آخر هنا.'));
      var gehe = el('button', 'btn', 'Mit dem Akademie-Konto anmelden · الدخول بحساب الأكاديمية'); gehe.type = 'button';
      gehe.onclick = function () { zumHauptkonto(''); };
      sso.appendChild(gehe); card.appendChild(sso);
      ziel = el('details', 'k-alt');
      ziel.appendChild(el('summary', null, 'Altes Lernplattform-Konto · لديّ حساب سابق في منصة التدريب فقط'));
      card.appendChild(ziel);
    }
    var f = el('form', 'k-form'); f.noValidate = true;
    var box = el('div', 'k-meldung'); box.hidden = true; f.appendChild(box);
    if (hinweis) meldung(box, hinweis, 'ok');
    var mail = feld(f, 'k-mail', 'E-Mail', 'البريد الإلكتروني', 'email', { ac: 'email', dir: 'ltr', max: 120 });
    if (vorEmail) mail.value = vorEmail;
    var pw = feld(f, 'k-pw', 'Passwort', 'كلمة المرور', 'password', { ac: 'current-password', dir: 'ltr', max: 100 });
    var b = knopf('Anmelden · تسجيل الدخول'); f.appendChild(b);
    var vergessen = el('button', 'k-link', 'Passwort vergessen? · نسيت كلمة المرور؟'); vergessen.type = 'button';
    vergessen.onclick = function () { passwortVergessen(mail.value.trim()); };
    f.appendChild(vergessen);
    f.onsubmit = function (e) {
      e.preventDefault();
      var m = mail.value.trim(), p = pw.value;
      if (!m || !p) return meldung(box, 'Bitte E-Mail und Passwort eingeben. · يُرجى إدخال البريد الإلكتروني وكلمة المرور.');
      warte(b, true); meldung(box, '');
      var sitzung;
      firebase('signInWithPassword', { email: m, password: p, returnSecureToken: true }).then(function (j) {
        sitzung = j;
        return firebase('lookup', { idToken: j.idToken });
      }).then(function (l) {
        var u = (l.users || [])[0] || {};
        if (!u.emailVerified) {
          warte(b, false);
          meldung(box, 'Bitte bestätigen Sie zuerst Ihre E-Mail-Adresse (Link in der E-Mail, auch im Spam-Ordner nachsehen). · يُرجى أولًا تأكيد بريدك الإلكتروني (الرابط في الرسالة، وابحث أيضًا في مجلد الرسائل غير المرغوب فيها).');
          var nochmal = el('button', 'k-link', 'E-Mail erneut senden · إعادة إرسال الرسالة'); nochmal.type = 'button';
          nochmal.onclick = function () {
            nochmal.disabled = true;
            firebase('sendOobCode', { requestType: 'VERIFY_EMAIL', idToken: sitzung.idToken }).then(function () {
              meldung(box, 'Die E-Mail wurde erneut gesendet. · تم إرسال الرسالة مرة أخرى.', 'ok');
            }, function (err) { meldung(box, fehlerText(err.message)); });
          };
          box.appendChild(document.createElement('br')); box.appendChild(nochmal);
          return;
        }
        var profil = lesen(PROFIL);
        var anfrage = { action: 'konto', idToken: sitzung.idToken };
        if (profil && profil.uid === u.localId) { anfrage.name = profil.name; anfrage.telefon = profil.telefon; }
        return server(anfrage).then(function (s) {
          if (s && s.ok && profil && profil.uid === u.localId) schreiben(PROFIL, null);
          var name = (s && s.ok && s.name) || u.displayName || (profil && profil.uid === u.localId && profil.name) || '';
          schreiben(SPEICHER, { uid: u.localId, email: u.email, name: name, refreshToken: sitzung.refreshToken, verified: true, seit: Date.now() });
          location.replace(weiter);
        });
      }).catch(function (err) { warte(b, false); meldung(box, fehlerText(err.message)); });
    };
    ziel.appendChild(f);
    if (!HAUPT) mail.focus();
  }

  // ------------------------------------------------------------ Konto erstellen
  function registrieren() {
    var card = rahmen('registrieren');
    var f = el('form', 'k-form'); f.noValidate = true;
    var box = el('div', 'k-meldung'); box.hidden = true; f.appendChild(box);
    var name = feld(f, 'k-name', 'Vollständiger Name (wie im Reisepass)', 'الاسم الرباعي بالحروف اللاتينية كما في جواز السفر', 'text',
      { ac: 'name', dir: 'ltr', max: 100, ph: 'z. B. Ahmed Mohamed Ali Hassan', hilfe: 'Dieser Name steht später auf Ihrem Zertifikat. · سيُكتب هذا الاسم على شهادتك.' });
    var mail = feld(f, 'k-mail', 'E-Mail', 'البريد الإلكتروني', 'email', { ac: 'email', dir: 'ltr', max: 120 });
    var tel = feld(f, 'k-tel', 'Telefonnummer (mit Ländervorwahl)', 'رقم الهاتف (مع مفتاح الدولة)', 'tel', { ac: 'tel', dir: 'ltr', max: 25, ph: '+20 10 1234 5678' });
    var pw = feld(f, 'k-pw', 'Passwort (mindestens 10 Zeichen, Buchstaben und Zahlen)', 'كلمة المرور (10 أحرف على الأقل، حروف وأرقام)', 'password', { ac: 'new-password', dir: 'ltr', min: 10, max: 100 });
    var pw2 = feld(f, 'k-pw2', 'Passwort wiederholen', 'أعد كتابة كلمة المرور', 'password', { ac: 'new-password', dir: 'ltr', min: 10, max: 100 });
    var ds = el('label', 'k-check'), cb = el('input'); cb.type = 'checkbox'; cb.id = 'k-ds';
    var dsT = el('span');
    dsT.appendChild(document.createTextNode('Ich habe die '));
    var dl = el('a', null, 'Datenschutzerklärung'); dl.href = 'datenschutz.html'; dl.target = '_blank'; dl.rel = 'noopener';
    dsT.appendChild(dl); dsT.appendChild(document.createTextNode(' gelesen und bin einverstanden.'));
    dsT.appendChild(el('small', 'ar', 'قرأت سياسة الخصوصية وأوافق عليها.'));
    add(ds, cb, dsT); f.appendChild(ds);
    var b = knopf('Konto erstellen · إنشاء الحساب'); f.appendChild(b);

    f.onsubmit = function (e) {
      e.preventDefault();
      var n = name.value.replace(/\s+/g, ' ').trim(), m = mail.value.trim(), t = tel.value.replace(/\s+/g, ' ').trim();
      if (!/^[A-Za-zÀ-ÖØ-öø-ÿ'’-]+( [A-Za-zÀ-ÖØ-öø-ÿ'’-]+){3,}$/.test(n))
        return meldung(box, 'Bitte den vollständigen Namen (mindestens 4 Teile) in lateinischen Buchstaben wie im Reisepass eingeben. · يُرجى كتابة الاسم الرباعي على الأقل بالحروف اللاتينية كما في جواز السفر.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)) return meldung(box, fehlerText('INVALID_EMAIL'));
      if (!/^\+?[0-9][0-9 ()\/-]{6,22}$/.test(t) || t.replace(/\D/g, '').length < 8)
        return meldung(box, 'Bitte eine gültige Telefonnummer eingeben. · يُرجى إدخال رقم هاتف صحيح.');
      if (pw.value.length < 10 || !/[A-Za-z]/.test(pw.value) || !/[0-9]/.test(pw.value)) return meldung(box, fehlerText('WEAK_PASSWORD'));
      if (pw.value !== pw2.value) return meldung(box, 'Die Passwörter sind nicht gleich. · كلمتا المرور غير متطابقتين.');
      if (!cb.checked) return meldung(box, 'Bitte bestätigen Sie die Datenschutzerklärung. · يُرجى الموافقة على سياسة الخصوصية.');
      warte(b, true); meldung(box, '');
      var j;
      firebase('signUp', { email: m, password: pw.value, returnSecureToken: true }).then(function (r) {
        j = r;
        schreiben(PROFIL, { uid: r.localId, name: n, telefon: t });   // falls das Blatt gerade nicht erreichbar ist: beim Anmelden nachholen
        return firebase('update', { idToken: r.idToken, displayName: n, returnSecureToken: false });
      }).then(function () {
        return firebase('sendOobCode', { requestType: 'VERIFY_EMAIL', idToken: j.idToken });
      }).then(function () {
        return server({ action: 'konto', idToken: j.idToken, name: n, telefon: t }).then(function (s) { if (s && s.ok) schreiben(PROFIL, null); });
      }).then(function () {
        fertigRegistriert(m);
      }).catch(function (err) { warte(b, false); meldung(box, fehlerText(err.message)); });
    };
    card.appendChild(f);
    name.focus();
  }
  function fertigRegistriert(mail) {
    var card = rahmen('registrieren');
    var box = el('div', 'k-erfolg');
    add(box, el('div', 'k-gross', '📧'),
      el('h2', null, 'Fast geschafft!'),
      el('p', null, 'Wir haben eine E-Mail an ' + mail + ' geschickt. Bitte klicken Sie auf den Link in der E-Mail, um Ihre Adresse zu bestätigen. Danach können Sie sich anmelden.'),
      el('p', 'ar', 'أرسلنا رسالة إلى بريدك الإلكتروني. اضغط على الرابط الموجود فيها لتأكيد عنوانك، ثم سجّل الدخول. إذا لم تجد الرسالة فابحث في مجلد الرسائل غير المرغوب فيها (Spam).'));
    var b = el('button', 'btn', 'Zur Anmeldung · إلى تسجيل الدخول'); b.type = 'button';
    b.onclick = function () { anmelden(mail); };
    box.appendChild(b); card.appendChild(box);
  }

  // ------------------------------------------------------------ Passwort vergessen
  function passwortVergessen(vorEmail) {
    var card = rahmen('');
    var f = el('form', 'k-form'); f.noValidate = true;
    f.appendChild(el('h2', null, 'Passwort vergessen · نسيت كلمة المرور'));
    f.appendChild(el('p', 'ar', 'اكتب بريدك الإلكتروني، وسنرسل إليك رابطًا لاختيار كلمة مرور جديدة.'));
    var box = el('div', 'k-meldung'); box.hidden = true; f.appendChild(box);
    var mail = feld(f, 'k-mail', 'E-Mail', 'البريد الإلكتروني', 'email', { ac: 'email', dir: 'ltr', max: 120 });
    if (vorEmail) mail.value = vorEmail;
    var b = knopf('Link senden · إرسال الرابط'); f.appendChild(b);
    var zur = el('button', 'k-link', '← Zur Anmeldung · العودة إلى تسجيل الدخول'); zur.type = 'button';
    zur.onclick = function () { anmelden(mail.value.trim()); };
    f.appendChild(zur);
    f.onsubmit = function (e) {
      e.preventDefault();
      var m = mail.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)) return meldung(box, fehlerText('INVALID_EMAIL'));
      warte(b, true);
      var gleich = function () { warte(b, false); meldung(box, 'Wenn ein Konto mit dieser E-Mail existiert, haben wir einen Link geschickt. · إذا كان هناك حساب بهذا البريد فقد أرسلنا إليه رابطًا.', 'ok'); };
      firebase('sendOobCode', { requestType: 'PASSWORD_RESET', email: m }).then(gleich, function (err) {
        if (/EMAIL_NOT_FOUND/.test(err.message)) gleich(); else { warte(b, false); meldung(box, fehlerText(err.message)); }
      });
    };
    card.appendChild(f);
    mail.focus();
  }

  // ------------------------------------------------------------ Mein Konto
  function meinKonto(k) {
    leeren();
    var hero = add(el('section', 'k-hero'), el('h1', null, 'Mein Konto · حسابي'));
    app.appendChild(hero);
    var card = el('section', 'card k-card');
    var dl = el('dl', 'k-daten');
    [['Name', 'الاسم', k.name || '—'], ['E-Mail', 'البريد الإلكتروني', k.email]].forEach(function (z) {
      var dt = el('dt'); dt.appendChild(el('b', null, z[0])); dt.appendChild(el('small', 'ar', z[1]));
      add(dl, dt, el('dd', null, z[2]));
    });
    card.appendChild(dl);
    var zz = el('div', 'k-knoepfe');
    var los = el('a', 'btn', 'Zu den Übungen · إلى التمارين'); los.href = 'uebungen.html';
    var aus = el('button', 'btn ghost', 'Abmelden · تسجيل الخروج'); aus.type = 'button';
    aus.onclick = function () { schreiben(SPEICHER, null); schreiben(AUS, 1); anmelden(k.email, 'Sie sind abgemeldet. · تم تسجيل الخروج.'); };
    add(zz, los, aus); card.appendChild(zz);
    card.appendChild(el('p', 'k-klein ar', 'لتغيير الاسم أو رقم الهاتف تواصل مع الأكاديمية.'));
    app.appendChild(card);

    // Zertifikate (vom Server, nach Freigabe durch die Lehrkraft)
    var zc = add(el('section', 'card k-card k-zert'), el('h2', null, '🎓 Meine Zertifikate · شهاداتي'));
    var zi = el('div', 'k-zert-in'); zi.appendChild(el('p', 'k-laden', 'Laden … · جارٍ التحميل …')); zc.appendChild(zi);
    app.appendChild(zc);
    if (window.HA_ABO) HA_ABO.karte(app);   // Abo-Karte (unsichtbar, solange das Abo nicht eröffnet ist)
    neuesToken(k).then(function (tok) { return server({ action: 'konto', idToken: tok }); }).then(function (s) {
      while (zi.firstChild) zi.removeChild(zi.firstChild);
      if (!s || !s.ok) { zi.appendChild(el('p', 'ar', 'تعذّر تحميل الشهادات الآن. حاول لاحقًا.')); return; }
      if (s.name && s.name !== k.name) { k.name = s.name; schreiben(SPEICHER, k); }
      var liste = s.zertifikate || [];
      if (!liste.length) {
        zi.appendChild(el('p', null, 'Noch kein Zertifikat. Ihr Zertifikat erscheint hier, sobald die Lehrkraft es freigegeben hat.'));
        zi.appendChild(el('p', 'ar', 'لا توجد شهادة بعد. ستظهر شهادتك هنا بعد أن يوافق عليها المحاضر.'));
        return;
      }
      liste.forEach(function (z) {
        var a = el('a', 'k-zert-link'); a.href = 'zertifikat.html?nr=' + encodeURIComponent(z.nr);
        add(a, el('span', 'k-zert-lv', z.niveau), add(el('span', 'k-zert-t'), el('b', null, 'Zertifikat Deutsch ' + z.niveau), el('small', null, z.nr)), el('span', 'k-zert-go', 'Öffnen · فتح →'));
        zi.appendChild(a);
      });
    });
  }
  function neuesToken(k) {   // frisches ID-Token aus dem Refresh-Token (Google securetoken)
    return fetch('https://securetoken.googleapis.com/v1/token?key=' + encodeURIComponent(KEY), {
      method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(k.refreshToken)
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (j.refresh_token && j.refresh_token !== k.refreshToken) { k.refreshToken = j.refresh_token; schreiben(SPEICHER, k); }
      return j.id_token || '';
    }).catch(function () { return ''; });
  }

  function zeige(was) { if (was === 'registrieren') registrieren(); else anmelden(); }

  if (!KEY) { app.textContent = 'Konfiguration fehlt (firebaseApiKey).'; return; }
  var k = lesen(SPEICHER);
  if (k && k.uid && k.verified) meinKonto(k);
  else starten();
})();
