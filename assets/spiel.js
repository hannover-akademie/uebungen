/* Hannover Sprachakademie – Live-Quiz, Seite der Lernenden (Handy).
   Eigenes Tempo (wie Quizizz): beitreten mit Spiel-PIN und Namen, dann alle Fragen nacheinander,
   sofortige Rückmeldung nach jeder Antwort. Ergebnis und Platz kommen, wenn die Lehrkraft beendet.
   Daten über window.HA_LIVE (Firebase Realtime Database). */
(function () {
  'use strict';
  var H = window.HA_LIVE, root = document.getElementById('ls');
  if (!root) return;
  var FORM = ['▲', '◆', '●', '■'];
  var Z = { pin: '', name: '', spiel: null, stroeme: [], uhr: null, fort: null, reihe: [], pos: 0, ende: false };
  var SK = 'ha_live_spiel';

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function de(tag, cls, text) { var e = el(tag, cls, text); e.lang = 'de'; e.dir = 'ltr'; return e; }
  function leeren(cls) { clearInterval(Z.uhr); root.innerHTML = ''; root.className = 'ls ' + (cls || ''); }
  function stoppen() { Z.stroeme.forEach(function (s) { s.stop(); }); Z.stroeme = []; clearInterval(Z.uhr); }
  function merken(an) { try { if (an) sessionStorage.setItem(SK, JSON.stringify({ pin: Z.pin, name: Z.name })); else sessionStorage.removeItem(SK); } catch (x) {} }
  function fortSchluessel() { return 'ha_live_fort_' + Z.pin + '_' + H.uid(); }
  function fortSpeichern() { try { sessionStorage.setItem(fortSchluessel(), JSON.stringify(Z.fort)); } catch (x) {} }
  // gleiche Formeln wie in lehrer.js
  function punkteFuer(richtig, ms, dauer, serie) {
    if (!richtig) return 0;
    var max = (dauer || 30) * 1000, ms2 = Math.min(max, Math.max(0, Number(ms) || 0));
    return 500 + Math.round(500 * (1 - ms2 / max)) + Math.min(Math.max(serie - 1, 0), 5) * 100;
  }
  function code(pin, nr) { return (Number(pin) * 7 + nr * 13) % 97; }
  function loesung(nr) { var f = Z.spiel.fragen[nr], n = f.antworten.length; return ((f.k - code(Z.pin, nr)) % n + n) % n; }
  // eigene, feste Reihenfolge je Lernendem (damit niemand abschreibt)
  function zufall(seed) { var s = seed % 2147483647; if (s <= 0) s += 2147483646; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  function mischen(a, r) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function saat(t) { var h = 7; for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) % 2147483647; return h || 1; }

  if (!H || !H.bereit) { leeren(); root.appendChild(el('p', 'ls-info', 'متصفّحك لا يدعم هذه المسابقة. استخدم Chrome أو Safari حديثًا.')); return; }

  // ---------------------------------------------------------------- Beitreten
  function beitretenSeite(meldung) {
    stoppen();
    leeren('start');
    var k = el('section', 'ls-karte');
    k.appendChild(el('img', 'ls-logo')).src = 'assets/logo.png';
    k.appendChild(el('h1', '', 'مسابقة مباشرة'));
    var fehl = el('p', 'ls-fehler', meldung || '');
    var pin = el('input', 'ls-eingabe'); pin.inputMode = 'numeric'; pin.maxLength = 7; pin.placeholder = 'رمز المسابقة'; pin.autocomplete = 'off'; pin.dir = 'ltr';
    var name = el('input', 'ls-eingabe'); name.maxLength = 20; name.placeholder = 'اسمك'; name.autocomplete = 'off'; name.dir = 'auto';
    var q = /[?&]pin=(\d{6})/.exec(location.search);
    pin.value = Z.pin || (q ? q[1] : '');
    name.value = Z.name || '';
    if (q && !Z.pin) pin.style.display = 'none';   // über QR-Code gekommen: nur den Namen eingeben
    var los = el('button', 'ls-los', 'ابدأ ←'); los.type = 'button';
    los.addEventListener('click', function () {
      var p = pin.value.replace(/\D/g, ''), n = name.value.replace(/\s+/g, ' ').trim();
      if (p.length !== 6) { pin.style.display = ''; fehl.textContent = 'رمز المسابقة يتكوّن من 6 أرقام. تجده على شاشة الفصل.'; return; }
      if (!n) { fehl.textContent = 'اكتب اسمك.'; name.focus(); return; }
      if (n.length > 20) n = n.slice(0, 20);
      los.disabled = true; fehl.textContent = '';
      beitreten(p, n).then(null, function (e) { los.disabled = false; fehl.textContent = e.message; });
    });
    [pin, name].forEach(function (i) { i.addEventListener('keydown', function (e) { if (e.key === 'Enter') los.click(); }); });
    k.appendChild(pin); k.appendChild(name); k.appendChild(los); k.appendChild(fehl);
    k.appendChild(el('p', 'ls-klein', 'يُحفظ اسمك مؤقتًا أثناء المسابقة فقط، ويُحذف عند انتهائها. لا تكتب بيانات شخصية أخرى.'));
    root.appendChild(k);
    (pin.value.length === 6 ? name : pin).focus();
  }

  function fehler(text) { return new Error(text); }
  function beitreten(pin, name) {
    var spiel;
    return H.anmelden().then(function () {
      return H.get('spiele/' + pin);
    }).then(function (s) {
      if (!s || !s.fragen) throw fehler('لا توجد مسابقة بهذا الرمز. تأكّد من الرقم.');
      spiel = s;
      return H.get('spieler/' + pin);
    }).then(function (alle) {
      alle = alle || {}; var ich = H.uid();
      if (alle[ich]) return;   // nach Neuladen wieder dabei
      if (spiel.status === 'ende') throw fehler('انتهت هذه المسابقة.');
      for (var id in alle) if (alle[id] && String(alle[id].name).toLowerCase() === name.toLowerCase()) throw fehler('هذا الاسم مستخدم. اختر اسمًا آخر.');
      return H.put('spieler/' + pin + '/' + ich, { name: name });
    }).then(function () {
      Z.pin = pin; Z.name = name; Z.spiel = spiel; Z.ende = false;
      merken(true);
      var n = spiel.fragen.length, r = zufall(saat(H.uid() + pin));
      Z.reihe = mischen(Array.apply(null, { length: n }).map(function (x, i) { return i; }), r);
      Z.optionen = Z.reihe.map(function (nr) { return mischen(spiel.fragen[nr].antworten.map(function (x, i) { return i; }), r); });
      try { Z.fort = JSON.parse(sessionStorage.getItem(fortSchluessel()) || 'null'); } catch (x) { Z.fort = null; }
      if (!Z.fort) Z.fort = { erledigt: {}, punkte: 0, richtig: 0, serie: 0 };
      // Status (Ende) und Rauswurf beobachten
      Z.stroeme.push(H.strom('spiele/' + pin + '/status', function (st) {
        if (st === 'ende' && !Z.ende) { Z.ende = true; H.get('spiele/' + pin).then(function (s) { if (s) Z.spiel.rang = s.rang; endeSeite(); }, endeSeite); }
        else if (st === null && !Z.ende) { Z.ende = true; endeSeite(); }
      }));
      Z.stroeme.push(H.strom('spieler/' + pin + '/' + H.uid(), function (d) {
        if (d === null && !Z.ende) { stoppen(); merken(false); Z.pin = pin; beitretenSeite('أخرجك المحاضر من المسابقة. يمكنك الدخول باسم آخر.'); }
      }));
      weiter();
    }, function (e) {
      if (e && e.message === 'NETZ') throw fehler('لا يوجد اتصال. تحقّق من الإنترنت.');
      if (e && e.message === 'VERWEIGERT') throw fehler('تعذّر الدخول. حاول مرة أخرى.');
      throw e;
    });
  }

  // ---------------------------------------------------------------- Fragen im eigenen Tempo
  function kopf() {
    var k = el('div', 'ls-kopf');
    k.appendChild(de('span', 'ls-name', Z.name));
    k.appendChild(el('span', 'ls-punkte', Z.fort.punkte + ' نقطة'));
    root.appendChild(k);
  }
  function weiter() {
    if (Z.ende) return;
    var n = Z.reihe.length, pos = 0;
    while (pos < n && Z.fort.erledigt[Z.reihe[pos]] != null) pos++;
    if (pos >= n) { fertigSeite(); return; }
    frageSeite(pos);
  }
  function frageSeite(pos) {
    var nr = Z.reihe[pos], f = Z.spiel.fragen[nr], dauer = Number(Z.spiel.dauer) || 0, start = Date.now(), fertig = false;
    leeren('frage'); kopf();
    var fort = el('div', 'ls-fortschritt'), fi = el('i'); fi.style.width = (pos / Z.reihe.length * 100) + '%'; fort.appendChild(fi); root.appendChild(fort);
    root.appendChild(el('p', 'ls-nr', 'سؤال ' + (pos + 1) + ' من ' + Z.reihe.length));
    if (f.art) root.appendChild(de('p', 'ls-art', f.art));
    root.appendChild(de('p', 'ls-text' + (f.gross ? ' gross' : ''), f.text));
    var zeit = null;
    if (dauer) { zeit = el('div', 'ls-zeit'); var zb = el('i'); zeit.appendChild(zb); root.appendChild(zeit); }
    var g = el('div', 'ls-knoepfe n' + f.antworten.length);
    Z.optionen[pos].forEach(function (orig, i) {
      var b = el('button', 'ls-btn f' + i); b.type = 'button';
      b.appendChild(el('span', 'ls-form', FORM[i]));
      b.appendChild(de('span', 'ls-atext', f.antworten[orig]));
      b.addEventListener('click', function () { if (!fertig) { fertig = true; antworten(pos, orig, Date.now() - start); } });
      g.appendChild(b);
    });
    root.appendChild(g);
    if (dauer) {
      Z.uhr = setInterval(function () {
        var rest = dauer * 1000 - (Date.now() - start);
        zeit.firstChild.style.width = Math.max(0, rest / (dauer * 1000) * 100) + '%';
        zeit.classList.toggle('knapp', rest < 5000);
        if (rest <= 0 && !fertig) { fertig = true; clearInterval(Z.uhr); antworten(pos, -1, dauer * 1000); }
      }, 100);
    }
  }
  function senden(nr, a, ms, versuch) {
    H.put('antworten/' + Z.pin + '/' + nr + '/' + H.uid(), { a: a, t: H.ZEIT, d: Math.round(ms) }).then(null, function (e) {
      if (e && e.status && e.status !== 401 && versuch < 3) setTimeout(function () { senden(nr, a, ms, versuch + 1); }, 1500);
      else if ((!e || !e.status) && versuch < 5) setTimeout(function () { senden(nr, a, ms, versuch + 1); }, 2000);
    });
  }
  function antworten(pos, a, ms) {
    clearInterval(Z.uhr);
    var nr = Z.reihe[pos], f = Z.spiel.fragen[nr], l = loesung(nr), richtig = a === l;
    Z.fort.serie = richtig ? Z.fort.serie + 1 : 0;
    var plus = punkteFuer(richtig, ms, Number(Z.spiel.dauer) || 0, Z.fort.serie);
    Z.fort.punkte += plus; if (richtig) Z.fort.richtig++;
    Z.fort.erledigt[nr] = a; fortSpeichern();
    senden(nr, a, ms, 0);
    try { if (navigator.vibrate) navigator.vibrate(richtig ? 30 : [40, 60, 40]); } catch (x) {}
    leeren(richtig ? 'richtig' : 'falsch'); kopf();
    root.appendChild(el('p', 'ls-riesig', richtig ? '✓' : (a < 0 ? '⏰' : '✗')));
    root.appendChild(el('p', 'ls-gross', richtig ? 'صحيح!' : (a < 0 ? 'انتهى الوقت' : 'خطأ')));
    if (richtig) root.appendChild(el('p', 'ls-plus', '+' + plus));
    if (richtig && Z.fort.serie > 1) root.appendChild(el('p', 'ls-info', '🔥 ' + Z.fort.serie + ' إجابات صحيحة متتالية'));
    if (!richtig) {
      root.appendChild(el('p', 'ls-info', 'الإجابة الصحيحة:'));
      root.appendChild(de('p', 'ls-loesung', f.antworten[l]));
    }
    var b = el('button', 'ls-los ls-weiter', pos + 1 < Z.reihe.length ? 'السؤال التالي ←' : 'النتيجة ←'); b.type = 'button';
    var t = setTimeout(weiter, richtig ? 1800 : 3500);
    b.addEventListener('click', function () { clearTimeout(t); weiter(); });
    root.appendChild(b);
  }
  function fertigSeite() {
    leeren('warten'); kopf();
    root.appendChild(el('p', 'ls-riesig', '🎉'));
    root.appendChild(el('p', 'ls-gross', 'أنهيت المسابقة!'));
    root.appendChild(el('p', 'ls-info', Z.fort.richtig + ' من ' + Z.reihe.length + ' إجابات صحيحة · ' + Z.fort.punkte + ' نقطة'));
    root.appendChild(el('p', 'ls-info', 'انتظر حتى يعرض المحاضر النتيجة النهائية على شاشة الفصل.'));
    root.appendChild(el('div', 'ls-punkte-warten'));
  }
  function endeSeite() {
    stoppen(); merken(false); clearInterval(Z.uhr);
    var mein = Z.spiel && Z.spiel.rang && Z.spiel.rang[H.uid()];
    leeren('ende');
    if (Z.fort) kopf();
    if (mein) {
      root.appendChild(el('p', 'ls-riesig', ['🥇', '🥈', '🥉'][mein.platz - 1] || '🎉'));
      root.appendChild(el('p', 'ls-gross', 'ترتيبك: ' + mein.platz + (Z.spiel.von ? ' من ' + Z.spiel.von : '')));
      root.appendChild(el('p', 'ls-info', mein.richtig + ' من ' + Z.reihe.length + ' إجابات صحيحة · ' + mein.punkte + ' نقطة · أحسنت!'));
    } else {
      root.appendChild(el('p', 'ls-gross', 'انتهت المسابقة'));
      root.appendChild(el('p', 'ls-info', 'شكرًا لمشاركتك!'));
    }
    var b = el('button', 'ls-los', 'مسابقة جديدة'); b.type = 'button';
    b.addEventListener('click', function () { Z.pin = ''; Z.fort = null; beitretenSeite(); });
    root.appendChild(b);
  }

  // ---------------------------------------------------------------- Start (nach Neuladen weiter, wo man war)
  var alt = null; try { alt = JSON.parse(sessionStorage.getItem(SK) || 'null'); } catch (x) {}
  if (alt && alt.pin && alt.name) {
    Z.pin = alt.pin; Z.name = alt.name;
    leeren('warten'); root.appendChild(el('p', 'ls-info', 'جارٍ الاتصال …'));
    beitreten(alt.pin, alt.name).then(null, function (e) { merken(false); beitretenSeite(e.message); });
  } else beitretenSeite();
})();
