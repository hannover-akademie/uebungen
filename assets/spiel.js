/* Hannover Sprachakademie – Live-Quiz, Seite der Lernenden (Handy).
   Beitreten mit Spiel-PIN und Namen; Antworten über window.HA_LIVE (Firebase Realtime Database). */
(function () {
  'use strict';
  var H = window.HA_LIVE, root = document.getElementById('ls');
  if (!root) return;
  var FORM = ['▲', '◆', '●', '■'];
  var Z = { pin: '', name: '', spiel: undefined, spieler: {}, beigetreten: false, geantwortet: {}, schluessel: '', stroeme: [] };
  var SK = 'ha_live_spiel';

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function de(tag, cls, text) { var e = el(tag, cls, text); e.lang = 'de'; e.dir = 'ltr'; return e; }
  function leeren(cls) { root.innerHTML = ''; root.className = 'ls ' + (cls || ''); }
  function stoppen() { Z.stroeme.forEach(function (s) { s.stop(); }); Z.stroeme = []; }
  function merken(an) { try { if (an) sessionStorage.setItem(SK, JSON.stringify({ pin: Z.pin, name: Z.name })); else sessionStorage.removeItem(SK); } catch (x) {} }

  if (!H || !H.bereit) { leeren(); root.appendChild(el('p', 'ls-info', 'متصفّحك لا يدعم هذه اللعبة. استخدم Chrome أو Safari حديثًا.')); return; }

  // ---------------------------------------------------------------- Beitreten
  function beitretenSeite(meldung) {
    stoppen(); Z.beigetreten = false; Z.schluessel = '';
    leeren('start');
    var k = el('section', 'ls-karte');
    k.appendChild(el('img', 'ls-logo')).src = 'assets/logo.png';
    k.appendChild(el('h1', '', 'مسابقة مباشرة'));
    var fehl = el('p', 'ls-fehler', meldung || '');
    var pin = el('input', 'ls-eingabe'); pin.inputMode = 'numeric'; pin.maxLength = 7; pin.placeholder = 'رمز اللعبة'; pin.autocomplete = 'off'; pin.dir = 'ltr';
    var name = el('input', 'ls-eingabe'); name.maxLength = 20; name.placeholder = 'اسمك'; name.autocomplete = 'off'; name.dir = 'auto';
    var q = /[?&]pin=(\d{6})/.exec(location.search);
    pin.value = Z.pin || (q ? q[1] : '');
    name.value = Z.name || '';
    var los = el('button', 'ls-los', 'دخول'); los.type = 'button';
    los.addEventListener('click', function () {
      var p = pin.value.replace(/\D/g, ''), n = name.value.replace(/\s+/g, ' ').trim();
      if (p.length !== 6) { fehl.textContent = 'رمز اللعبة يتكوّن من 6 أرقام. تجده على شاشة الفصل.'; return; }
      if (!n) { fehl.textContent = 'اكتب اسمك.'; name.focus(); return; }
      if (n.length > 20) n = n.slice(0, 20);
      los.disabled = true; fehl.textContent = '';
      beitreten(p, n).then(null, function (e) { los.disabled = false; fehl.textContent = e.message; });
    });
    [pin, name].forEach(function (i) { i.addEventListener('keydown', function (e) { if (e.key === 'Enter') los.click(); }); });
    k.appendChild(pin); k.appendChild(name); k.appendChild(los); k.appendChild(fehl);
    k.appendChild(el('p', 'ls-klein', 'يُحفظ اسمك مؤقتًا أثناء اللعبة فقط، ويُحذف عند انتهائها. لا تكتب بيانات شخصية أخرى.'));
    root.appendChild(k);
    (pin.value.length === 6 ? name : pin).focus();
  }

  function fehler(text) { return new Error(text); }
  function beitreten(pin, name) {
    return H.anmelden().then(function () {
      return H.get('spiele/' + pin + '/status');
    }).then(function (status) {
      if (!status) throw fehler('لا توجد لعبة بهذا الرمز. تأكّد من الرقم.');
      return H.get('spieler/' + pin).then(function (alle) { return { status: status, alle: alle }; });
    }).then(function (x) {
      var alle = x.alle || {}, ich = H.uid();
      if (alle[ich]) return;   // nach Neuladen wieder dabei
      if (x.status === 'ende') throw fehler('انتهت هذه اللعبة.');
      for (var id in alle) if (alle[id] && String(alle[id].name).toLowerCase() === name.toLowerCase()) throw fehler('هذا الاسم مستخدم. اختر اسمًا آخر.');
      return H.put('spieler/' + pin + '/' + ich, { name: name });
    }).then(function () {
      Z.pin = pin; Z.name = name; Z.beigetreten = true; Z.spiel = undefined; Z.spieler = {}; Z.spielerDa = false; Z.geantwortet = {};
      merken(true);
      Z.stroeme.push(H.strom('spiele/' + pin, function (d) { Z.spiel = d; zeigen(); }));
      Z.stroeme.push(H.strom('spieler/' + pin, function (d) { Z.spieler = d || {}; Z.spielerDa = true; zeigen(); }));
      leeren('warten'); root.appendChild(el('p', 'ls-info', 'جارٍ الاتصال …'));
    }, function (e) {
      if (e && e.message === 'NETZ') throw fehler('لا يوجد اتصال. تحقّق من الإنترنت.');
      if (e && e.message === 'VERWEIGERT') throw fehler('تعذّر الدخول. حاول مرة أخرى.');
      throw e;
    });
  }

  // ---------------------------------------------------------------- Anzeige nach Spielstand
  function rang() {
    var ich = H.uid(), liste = Object.keys(Z.spieler).map(function (id) { return { id: id, p: Z.spieler[id].punkte || 0 }; });
    liste.sort(function (a, b) { return b.p - a.p; });
    for (var i = 0; i < liste.length; i++) if (liste[i].id === ich) return { platz: i + 1, von: liste.length };
    return { platz: 0, von: liste.length };
  }
  function kopf(punkte) {
    var k = el('div', 'ls-kopf');
    k.appendChild(de('span', 'ls-name', Z.name));
    if (punkte != null) k.appendChild(el('span', 'ls-punkte', punkte + ' نقطة'));
    root.appendChild(k);
  }
  function zeigen() {
    if (!Z.beigetreten || Z.spiel === undefined || (Z.spiel && !Z.spielerDa)) return;
    var s = Z.spiel, ich = Z.spieler[H.uid()];
    if (!s || (!ich && s.status === 'ende')) { stoppen(); merken(false); Z.beigetreten = false; leeren('ende'); root.appendChild(el('p', 'ls-gross', 'انتهت اللعبة')); root.appendChild(el('p', 'ls-info', 'شكرًا لمشاركتك!')); nochmal(); return; }
    if (!ich) {
      merken(false); beitretenSeite('أخرجك المحاضر من اللعبة. يمكنك الدخول باسم آخر.');
      return;
    }
    var schl = s.status + '|' + s.nr + '|' + (ich.punkte || 0) + '|' + Object.keys(Z.spieler).length + '|' + (Z.geantwortet[s.nr] != null);
    if (schl === Z.schluessel) return;
    Z.schluessel = schl;
    var f = s.frage || {};
    if (s.status === 'lobby') {
      leeren('warten'); kopf(null);
      root.appendChild(el('p', 'ls-gross', 'أنت في اللعبة! ✓'));
      root.appendChild(el('p', 'ls-info', 'هل ترى اسمك على شاشة الفصل؟ انتظر حتى يبدأ المحاضر.'));
      root.appendChild(el('div', 'ls-punkte-warten'));
    } else if (s.status === 'frage' && Z.geantwortet[s.nr] == null) {
      leeren('frage'); kopf(ich.punkte || 0);
      root.appendChild(el('p', 'ls-nr', 'سؤال ' + (s.nr + 1) + (s.anzahl ? ' / ' + s.anzahl : '')));
      if (f.art) root.appendChild(de('p', 'ls-art', f.art));
      if (f.text) root.appendChild(de('p', 'ls-text' + (f.gross ? ' gross' : ''), f.text));
      var g = el('div', 'ls-knoepfe n' + (f.antworten || []).length);
      (f.antworten || []).forEach(function (a, i) {
        var b = el('button', 'ls-btn f' + i); b.type = 'button';
        b.appendChild(el('span', 'ls-form', FORM[i]));
        b.appendChild(de('span', 'ls-atext', a));
        b.addEventListener('click', function () { antworten(s.nr, i); });
        g.appendChild(b);
      });
      root.appendChild(g);
    } else if (s.status === 'frage' || s.status === 'zu') {
      leeren('warten'); kopf(ich.punkte || 0);
      var meine = Z.geantwortet[s.nr];
      if (meine != null) {
        var w = el('div', 'ls-gewaehlt f' + meine); w.appendChild(el('span', 'ls-form', FORM[meine])); w.appendChild(de('span', '', (f.antworten || [])[meine] || '')); root.appendChild(w);
        root.appendChild(el('p', 'ls-gross', s.status === 'zu' ? 'انتهى الوقت' : 'تم إرسال إجابتك'));
        root.appendChild(el('p', 'ls-info', 'انتظر النتيجة …'));
      } else root.appendChild(el('p', 'ls-gross', '⏰ انتهى الوقت'));
    } else if (s.status === 'ergebnis') {
      var richtig = !!ich.richtig, r = rang();
      leeren(richtig ? 'richtig' : 'falsch'); kopf(ich.punkte || 0);
      root.appendChild(el('p', 'ls-riesig', richtig ? '✓' : (ich.beantwortet ? '✗' : '⏰')));
      root.appendChild(el('p', 'ls-gross', richtig ? 'صحيح!' : (ich.beantwortet ? 'خطأ' : 'لم تُجب')));
      if (richtig) root.appendChild(el('p', 'ls-plus', '+' + (ich.letzte || 0)));
      if (richtig && ich.serie > 1) root.appendChild(el('p', 'ls-info', '🔥 ' + ich.serie + ' إجابات صحيحة متتالية'));
      if (!richtig && s.loesung != null && f.antworten) {
        root.appendChild(el('p', 'ls-info', 'الإجابة الصحيحة:'));
        root.appendChild(de('p', 'ls-loesung', FORM[s.loesung] + ' ' + f.antworten[s.loesung]));
      }
      if (r.platz) root.appendChild(el('p', 'ls-rang', 'ترتيبك: ' + r.platz + ' من ' + r.von));
    } else if (s.status === 'ende') {
      var e = rang();
      leeren('ende'); kopf(ich.punkte || 0);
      root.appendChild(el('p', 'ls-riesig', ['🥇', '🥈', '🥉'][e.platz - 1] || '🎉'));
      root.appendChild(el('p', 'ls-gross', 'ترتيبك النهائي: ' + e.platz + ' من ' + e.von));
      root.appendChild(el('p', 'ls-info', (ich.punkte || 0) + ' نقطة · أحسنت!'));
    }
  }
  function antworten(nr, i) {
    if (Z.geantwortet[nr] != null) return;
    Z.geantwortet[nr] = i;
    try { if (navigator.vibrate) navigator.vibrate(30); } catch (x) {}
    zeigen();
    H.put('antworten/' + Z.pin + '/' + nr + '/' + H.uid(), { a: i, t: H.ZEIT }).then(null, function () {
      // zu spät (Zeit vorbei) oder Netz: Anzeige zurücksetzen
      if (Z.spiel && Z.spiel.nr === nr && Z.spiel.status === 'frage') { delete Z.geantwortet[nr]; Z.schluessel = ''; zeigen(); }
    });
  }
  function nochmal() {
    var b = el('button', 'ls-los', 'لعبة جديدة'); b.type = 'button';
    b.addEventListener('click', function () { Z.pin = ''; beitretenSeite(); });
    root.appendChild(b);
  }

  // ---------------------------------------------------------------- Start (nach Neuladen wieder ins Spiel)
  var alt = null; try { alt = JSON.parse(sessionStorage.getItem(SK) || 'null'); } catch (x) {}
  if (alt && alt.pin && alt.name) {
    Z.pin = alt.pin; Z.name = alt.name;
    beitreten(alt.pin, alt.name).then(null, function (e) { merken(false); beitretenSeite(e.message); });
  } else beitretenSeite();
})();
