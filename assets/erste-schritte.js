/* Hannover Sprachakademie – „Erste Schritte“ (ابدأ من الصفر): Lektionen für absolute Anfänger
   Inhalt: assets/erste-schritte-daten.js (window.ES). Ohne Anmeldung, ohne Server, Fortschritt nur im Gerät.
   Ton: Aufnahme assets/es-audio/<slug>.m4a (Liste: assets/es-audio/liste.js → window.ES_AUDIO), sonst deutsche Stimme des Geräts. */
(function () {
  'use strict';
  var CFG = window.HA_CONFIG || {}, ES = window.ES, AUD = window.ES_AUDIO || {};
  var ziel = document.getElementById('es');
  if (!ES || !ziel) return;
  // Dieselbe Maschine für mehrere Bereiche (Erste Schritte, Aussprache): Name, Speicher-Schlüssel und Texte aus den Daten
  var BEREICH = ES.bereich || 'ابدأ من الصفر', PREF = ES.speicher || 'ha_erste_schritte_';

  // ---------- Hilfen ----------
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function de(tag, cls, text) { var e = el(tag, ('es-de ' + (cls || '')).trim(), text); e.lang = 'de'; e.dir = 'ltr'; return e; }
  function btn(cls, text, f) { var b = el('button', cls, text); b.type = 'button'; b.onclick = f; return b; }
  function mischen(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // Dateiname: Kleinbuchstaben, ä→ae ö→oe ü→ue ß→ss (gleiche Regel in tools/erste-schritte-audio.ps1)
  function slug(w) { return String(w).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]/g, ''); }
  // Ton-Schlüssel: 'Wort', '§X' (Name des Buchstabens X) oder '♪Laut' (nur der Laut, z. B. ♪Ei → laut-ei)
  function tonText(k) { var c = k.charAt(0); return c === '§' ? ES.namen[k.slice(1)][0] : c === '♪' ? k.slice(1) : k.replace(/[{}]/g, ''); }
  function tonDatei(k) { var c = k.charAt(0), s = c === '§' ? 'bst-' + slug(k.slice(1)) : c === '♪' ? 'laut-' + slug(k.slice(1)) : slug(k); return AUD[s] ? 'assets/es-audio/' + s + '.m4a?v=' + AUD[s] : null; }
  function bst(k) { return '§' + k; }
  function kleinAnzeige(b) { return b === 'ß' ? 'ß' : b + ' ' + b.toLowerCase(); }

  var L = null, S = null, KEY = '';
  function laden(nr) {
    L = ES.lektionen.filter(function (x) { return x.nr === nr; })[0] || null; if (!L) return;
    KEY = PREF + nr; S = { schritt: 0, weit: 0, gehoert: {}, name: '', nummer: '', fertig: false };
    try { var alt = JSON.parse(localStorage.getItem(KEY) || 'null'); if (alt && typeof alt.schritt === 'number') for (var k in S) if (alt[k] != null) S[k] = alt[k]; } catch (e) {}
  }
  function merken() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function fertig(nr) { try { var x = JSON.parse(localStorage.getItem(PREF + nr) || 'null'); return x && x.fertig ? 2 : x ? 1 : 0; } catch (e) { return 0; } }

  // ---------- Ton ----------
  var synth = window.speechSynthesis, stimme = null, lauf = 0, player = null;
  function stimmeSuchen() {
    if (!synth) return;
    function r(v) { return (/natural|online|neural|premium|enhanced|google/i.test(v.name) ? 0 : 1) + (/de[-_]DE/i.test(v.lang) ? 0 : 0.5); }
    stimme = synth.getVoices().filter(function (v) { return /^de([-_]|$)/i.test(v.lang); }).sort(function (a, b) { return r(a) - r(b); })[0] || null;
  }
  if (synth) { stimmeSuchen(); synth.addEventListener ? synth.addEventListener('voiceschanged', stimmeSuchen) : (synth.onvoiceschanged = stimmeSuchen); }
  var warnung = el('p', 'es-warnung', 'لا يوجد على جهازك صوت ألماني. افتح الصفحة في متصفح Chrome على الهاتف لتسمع النطق الصحيح.');
  function keineStimme() { return !synth || (synth.getVoices().length > 0 && !stimme); }
  var mikroAn = null;   // laufende Spracherkennung (Schritt „sprechen“)
  function still() {
    lauf++; try { if (synth) synth.cancel(); } catch (e) {} if (player) { try { player.pause(); } catch (e) {} player = null; }
    if (mikroAn) { try { mikroAn.abort(); } catch (e) {} mikroAn = null; }
  }
  function geraet(text, fertig) {
    if (keineStimme()) { if (!warnung.parentNode) ziel.insertBefore(warnung, ziel.firstChild); fertig(true); return; }
    var u = new SpeechSynthesisUtterance(text); u.lang = stimme ? stimme.lang : 'de-DE'; if (stimme) u.voice = stimme; u.rate = 0.8;
    u.onend = u.onerror = function () { fertig(); }; synth.speak(u);
  }
  // keys: ein Schlüssel oder eine Liste (nacheinander); knopf: Element oder Liste von Elementen
  function sprich(keys, knopf, ende) {
    still(); var meiner = lauf, liste = [].concat(keys), i = 0;
    [].forEach.call(document.querySelectorAll('.spielt'), function (x) { x.classList.remove('spielt'); });
    (function weiter() {
      if (meiner !== lauf) return;
      if (i >= liste.length) { if (ende) ende(); return; }
      var k = liste[i], kn = Array.isArray(knopf) ? knopf[i] : knopf, datei = tonDatei(k), fertigGerufen = false; i++;
      if (kn) kn.classList.add('spielt');
      function fertig(abbruch) {
        if (fertigGerufen) return; fertigGerufen = true; if (kn) kn.classList.remove('spielt');
        if (meiner !== lauf) return; if (abbruch) { if (ende) ende(); return; } setTimeout(weiter, 300);
      }
      if (datei) {
        var a = player = new Audio(datei);
        a.onended = function () { fertig(); };
        a.onerror = function () { if (meiner === lauf) geraet(tonText(k), fertig); };
        var p = a.play(); if (p && p.catch) p.catch(function (e) { if (e && e.name === 'NotAllowedError') fertig(true); else if (meiner === lauf && !fertigGerufen) geraet(tonText(k), fertig); });
      } else geraet(tonText(k), fertig);
    })();
  }
  window.addEventListener('pagehide', still);

  // deutscher Text; Artikel am Anfang (der/die/das/ein/eine) farbig
  // {…} im Text = Ziel-Laut farbig markieren (z. B. B{r}ot); für Ton und Datei werden die Klammern entfernt
  function markiert(e, s) {
    String(s).split(/(\{[^}]*\})/).forEach(function (t) {
      if (!t) return;
      if (t.charAt(0) === '{') e.appendChild(el('mark', 'es-ziel', t.slice(1, -1))); else e.appendChild(document.createTextNode(t));
    });
  }
  function deText(tag, cls, w) {
    var e = de(tag, cls), m = /^(der|die|das|ein|eine) (.+)$/.exec(w);
    if (m) { var s = el('span', 'art-' + (m[1] === 'eine' ? 'die' : m[1] === 'ein' ? 'ein' : m[1]), m[1]); e.appendChild(s); markiert(e, ' ' + m[2]); }
    else markiert(e, w);
    return e;
  }
  function hoerKnopf(w, ar) { var b = btn('es-hoer', null, function () { sprich(w, b); }); b.appendChild(el('span', null, '🔊 ')); b.appendChild(deText('span', null, w)); b.appendChild(el('small', null, ' ' + ar)); return b; }
  function tipp(k, t) { if (t) k.appendChild(el('p', 'es-tipp', t)); }

  // ---------- Schritt-Typen ----------
  var TYP = {};
  TYP.woerter = function (k, x) {
    k.appendChild(el('p', null, x.text));
    var g = el('div', 'es-gitter');
    x.woerter.forEach(function (w) {
      var b = btn('es-wort' + (x.lesen ? ' lesen' : ''), null, function () { b.classList.add('offen'); sprich(w[0], b); });
      b.appendChild(el('span', 'bild', w[1])); b.appendChild(deText('span', 'de' + (w[0].length > 14 ? ' lang' : ''), w[0])); b.appendChild(el('span', 'ar', w[2])); g.appendChild(b);
    });
    k.appendChild(g); tipp(k, x.tipp);
  };

  TYP.abc = function (k, x) {
    k.appendChild(el('p', null, x.text));
    var box = el('div', 'es-buchstabe'); box.setAttribute('aria-live', 'polite'); k.appendChild(box);
    var g = el('div', 'es-abc' + (x.zeichen.length < 8 ? ' wenige' : '')), stand = el('p', 'es-schritt es-mitte'), knoepfe = {};
    function zeig(z) {
      box.innerHTML = '';
      var l = el('div'); l.appendChild(de('div', 'gross', kleinAnzeige(z[0]))); l.appendChild(el('div', 'name', 'اسمه: ' + ES.namen[z[0]][1])); box.appendChild(l);
      var r = el('div'); r.appendChild(el('div', 'bild', z[2]));
      var w = de('div', 'wort'), p = z[1].toLowerCase().indexOf(z[0].toLowerCase());
      w.appendChild(document.createTextNode(z[1].slice(0, p))); w.appendChild(el('em', null, z[1].charAt(p))); w.appendChild(document.createTextNode(z[1].slice(p + 1)));
      r.appendChild(w); r.appendChild(el('div', null, z[3])); box.appendChild(r);
      for (var q in knoepfe) knoepfe[q].classList.toggle('an', q === z[0]);
    }
    function zaehl() { if (!x.zaehlen) return; var n = x.zeichen.filter(function (z) { return S.gehoert[z[0]]; }).length; stand.textContent = n >= x.zeichen.length ? 'ممتاز! سمعت كل الحروف.' : 'سمعت ' + n + ' من ' + x.zeichen.length; }
    x.zeichen.forEach(function (z) {
      var b = btn(S.gehoert[z[0]] ? 'gehoert' : '', z[0], function () { S.gehoert[z[0]] = 1; merken(); b.classList.add('gehoert'); zeig(z); zaehl(); sprich([bst(z[0]), z[1]]); });
      b.lang = 'de'; knoepfe[z[0]] = b; g.appendChild(b);
    });
    k.appendChild(g); if (x.zaehlen) k.appendChild(stand); zeig(x.zeichen[0]); zaehl();
    if (x.alle) {
      var m = el('p', 'es-mitte');
      m.appendChild(btn('es-btn leise', '▶ اسمع كل الحروف بالترتيب', function () { sprich(x.zeichen.map(function (z) { return bst(z[0]); }), x.zeichen.map(function (z) { return knoepfe[z[0]]; })); }));
      k.appendChild(m);
    }
  };

  TYP.regeln = function (k, x) {
    k.appendChild(el('p', null, x.text));
    var r = el('div', 'es-regeln');
    x.regeln.forEach(function (z) {
      var d = el('div', 'es-regel'), zc;
      if (z[3]) { zc = btn('zeichen knopf es-de' + (z[0].length > 3 ? ' lang' : ''), null, function () { sprich(z[3], zc); }); zc.lang = 'de'; zc.appendChild(el('span', null, z[0])); zc.appendChild(el('small', null, '🔊')); zc.setAttribute('aria-label', 'اسمع صوت ' + z[0]); if (/^(der|die|das|ein|eine)$/.test(z[0])) zc.classList.add('art-' + (z[0] === 'eine' ? 'die' : z[0])); }
      else zc = de('div', 'zeichen' + (z[0].length > 3 ? ' lang' : ''), z[0]);
      d.appendChild(zc);
      var t = el('div'); t.appendChild(el('p', null, z[1])); z[2].forEach(function (w) { t.appendChild(hoerKnopf(w[0], w[1])); }); d.appendChild(t); r.appendChild(d);
    });
    k.appendChild(r); tipp(k, x.tipp);
  };

  TYP.paare = function (k, x) {
    k.appendChild(el('p', null, x.text));
    var r = el('div', 'es-regeln');
    x.paare.forEach(function (z) {
      var d = el('div', 'es-karte'); d.appendChild(el('h2', null, z[0])); d.appendChild(el('p', null, z[1]));
      var p = el('div', 'es-paar'), a = hoerKnopf(z[2][0][0], z[2][0][1]), b = hoerKnopf(z[2][1][0], z[2][1][1]);
      p.appendChild(a); p.appendChild(b); p.appendChild(btn('es-btn leise', 'اسمع الكلمتين', function () { sprich([z[2][0][0], z[2][1][0]], [a, b]); })); d.appendChild(p); r.appendChild(d);
    });
    k.appendChild(r); tipp(k, x.tipp);
  };

  TYP.tabelle = function (k, x) {
    k.appendChild(el('p', null, x.text));
    var t = el('table', 'es-tabelle'), tr = el('tr');
    x.kopf.forEach(function (h) { tr.appendChild(el('th', null, h)); }); t.appendChild(el('thead')).appendChild(tr);
    var tb = el('tbody'); t.appendChild(tb);
    x.zeilen.forEach(function (z) { var r = el('tr'); z.forEach(function (c) { var td = el('td'); td.appendChild(/[\u0600-\u06ff]/.test(c) ? el('span', 'ar', c) : deText('span', null, c)); r.appendChild(td); }); tb.appendChild(r); });
    k.appendChild(t); tipp(k, x.tipp);
  };

  TYP.name = function (k) {
    k.appendChild(el('p', null, 'في ألمانيا سيطلب منك الناس كثيرًا أن تتهجّى اسمك: في العيادة، وفي الدائرة الحكومية، وعلى الهاتف. اكتب اسمك بالحروف اللاتينية.'));
    var l = el('label', null, 'اسمك:'); l.htmlFor = 'es-name'; k.appendChild(l);
    var inp = el('input', 'es-name'); inp.id = 'es-name'; inp.type = 'text'; inp.maxLength = 16; inp.placeholder = 'Ahmed'; inp.autocomplete = 'off'; inp.spellcheck = false; inp.value = S.name || ''; k.appendChild(inp);
    var hin = el('p', 'es-schritt'); k.appendChild(hin);
    var kacheln = el('div', 'es-kacheln'); k.appendChild(kacheln);
    var liste = [], els = [];
    function zeig() {
      var roh = inp.value, sauber = roh.normalize ? roh.normalize('NFD').replace(/[̀-ͯ]/g, '') : roh;
      var t = (sauber.toUpperCase().match(/[A-Z]/g) || []);
      hin.textContent = /[؀-ۿ]/.test(roh) ? 'غيّر لوحة المفاتيح إلى الإنجليزية، واكتب الاسم بالحروف اللاتينية.' : '';
      if (!t.length) t = 'AHMED'.split('');
      kacheln.innerHTML = ''; liste = t;
      els = liste.map(function (b) { var kn = btn('es-kachel', null, function () { sprich(bst(b), kn); }); kn.appendChild(el('b', null, b)); kn.appendChild(el('small', null, ES.namen[b][1])); kacheln.appendChild(kn); return kn; });
    }
    inp.oninput = function () { still(); S.name = inp.value; merken(); zeig(); };
    var m = el('p', 'es-mitte'); m.appendChild(btn('es-btn', '▶ اسمع اسمك حرفًا حرفًا', function () { sprich(liste.map(bst), els); })); k.appendChild(m);
    k.appendChild(el('p', 'es-tipp', 'الآن دورك: أغلق عينيك وتهجَّ اسمك بصوت عالٍ ثلاث مرّات من دون أن تنظر.'));
    zeig();
  };

  // Runde, Buchstaben-Modus: [richtig, Buchstabe zum Hören, Auswahl, Hinweis]
  // Runde, Wort-Modus:       [Wort zum Hören, richtig, Auswahl, Hinweis, Lückenwort]
  TYP.spiel = function (k, x, unten) {
    var fragen = mischen(x.runden), nr = 0, punkte = 0, weiter = unten.querySelector('.weiter');
    weiter.disabled = false; weiter.className = 'es-btn leise weiter-s'; weiter.textContent = 'تخطَّ اللعبة';
    var feld = el('div', 'es-spiel'); k.appendChild(feld);
    function ton(f) { return x.buchstaben ? bst(f[1]) : f[0]; }
    function frage() {
      var f = fragen[nr], richtig = x.buchstaben ? f[0] : f[1], offen = true, erster = true;
      var wahl = Array.isArray(f[2]) ? f[2] : f[2].split('');
      feld.innerHTML = '';
      feld.appendChild(el('p', null, 'السؤال ' + (nr + 1) + ' من ' + fragen.length + ': ' + x.frage));
      if (!x.zeigen) { var laut = btn('es-laut', '🔊', function () { sprich(ton(f), laut); }); laut.setAttribute('aria-label', 'اسمع'); feld.appendChild(laut); }
      if (!x.buchstaben && f[4]) { var lu = de('p', 'es-luecke'); markiert(lu, f[4]); feld.appendChild(lu); }
      var lang = wahl.some(function (c) { return c.length > 3; }), w = el('div', 'es-wahl' + (wahl.length === 2 ? ' zwei' : wahl.length === 3 ? ' drei' : '') + (lang ? ' lang' : '')), urteil = el('div', 'es-urteil'); urteil.setAttribute('aria-live', 'polite');
      mischen(wahl).forEach(function (c) {
        var b = btn(/[\u0600-\u06ff]/.test(c) ? 'ar' : 'es-de', c, function () {
          if (!offen) return;
          if (c === richtig) {
            offen = false; b.classList.add('ok'); if (erster) punkte++;
            urteil.textContent = (erster ? 'صحيح! ' : 'نعم، هذا هو. ') + (!x.buchstaben ? f[3] + ' ' : '');
            var n = btn('es-btn', nr + 1 < fragen.length ? 'التالي' : 'النتيجة', function () { nr++; if (nr < fragen.length) { frage(); if (!x.zeigen) sprich(ton(fragen[nr])); } else ergebnis(); });
            urteil.appendChild(n); n.focus(); if (x.zeigen) sprich(f[0]);
          } else { erster = false; b.classList.add('falsch'); b.disabled = true; urteil.textContent = 'ليس هذا. ' + f[3] + (x.zeigen ? '' : ' اسمع مرّة أخرى.'); if (!x.zeigen) sprich(ton(f)); }
        }); w.appendChild(b);
      });
      feld.appendChild(w); feld.appendChild(urteil);
    }
    function ergebnis() {
      still(); feld.innerHTML = '';
      feld.appendChild(el('h2', null, punkte + ' من ' + fragen.length));
      feld.appendChild(el('p', null, punkte >= 8 ? 'رائع! أذنك بدأت تعتاد على الألمانية.' : 'بداية جيّدة. الأصوات المتشابهة تحتاج إلى تكرار، وهذا طبيعي تمامًا.'));
      feld.appendChild(btn('es-btn leise', 'العب مرّة أخرى', function () { fragen = mischen(x.runden); nr = 0; punkte = 0; frage(); }));
      weiter.className = 'es-btn weiter'; weiter.textContent = 'إنهاء المحاضرة';
    }
    frage();
  };

  // Verb konjugieren: Stamm + farbige Endung; selbst = Endung erst nach Klick zeigen
  // Ton je Zeile: erstes Pronomen + Form, z. B. „du kommst“ (gleiche Regel in tools/erste-schritte-audio.ps1)
  function verbTon(x, f) { return f[0].split(' / ')[0] + ' ' + x.stamm + f[1]; }
  TYP.verb = function (k, x) {
    k.appendChild(el('p', null, x.text));
    var kopf = btn('es-verbkopf', null, function () { sprich(x.verb, kopf); });
    var v = de('span', 'inf'); v.appendChild(document.createTextNode(x.stamm)); v.appendChild(el('span', 'en', x.verb.slice(x.stamm.length)));
    kopf.appendChild(el('span', null, '🔊 ')); kopf.appendChild(v); kopf.appendChild(el('span', 'ar', ' = ' + x.ar)); k.appendChild(kopf);
    var t = el('table', 'es-verb'), tb = el('tbody'), kn = []; t.appendChild(tb);
    x.formen.forEach(function (f) {
      var r = el('tr'), offen = !x.selbst;
      var c1 = el('td', 'pron'); c1.appendChild(de('span', null, f[0]));
      var c2 = el('td', 'form'), b = btn('es-form', null, function () { if (!offen) { offen = true; end.textContent = f[1]; end.classList.remove('frage'); } sprich(verbTon(x, f), b); });
      var w = de('span'); w.appendChild(document.createTextNode(x.stamm)); var end = el('b', 'endung' + (offen ? '' : ' frage'), offen ? f[1] : '?'); w.appendChild(end);
      b.appendChild(w); b.appendChild(el('small', null, '🔊')); c2.appendChild(b);
      var c3 = el('td', 'ar', f[2]);
      r.appendChild(c1); r.appendChild(c2); r.appendChild(c3); tb.appendChild(r); kn.push(b);
    });
    k.appendChild(t);
    if (!x.selbst) { var m = el('p', 'es-mitte'); m.appendChild(btn('es-btn leise', '▶ اسمع التصريف كلّه', function () { sprich(x.formen.map(function (f) { return verbTon(x, f); }), kn); })); k.appendChild(m); }
    tipp(k, x.tipp);
  };

  // Telefonnummer: Ziffern eingeben → jede Ziffer einzeln hören
  var ZIFFER = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun'];
  TYP.nummer = function (k) {
    k.appendChild(el('p', null, 'في ألمانيا تُقال أرقام الهاتف غالبًا رقمًا رقمًا. اكتب رقم هاتفك، واسمعه بالألمانية، ثم قله أنت.'));
    var l = el('label', null, 'رقم الهاتف:'); l.htmlFor = 'es-nummer'; k.appendChild(l);
    var inp = el('input', 'es-name'); inp.id = 'es-nummer'; inp.type = 'tel'; inp.maxLength = 15; inp.placeholder = '0100 123 4567'; inp.autocomplete = 'off'; inp.value = S.nummer || ''; k.appendChild(inp);
    var kacheln = el('div', 'es-kacheln'); k.appendChild(kacheln);
    var liste = [], els = [];
    function zeig() {
      var t = inp.value.replace(/[٠-٩]/g, function (c) { return String(c.charCodeAt(0) - 0x660); }).replace(/\D/g, '');
      if (!t) t = '01001234567';
      kacheln.innerHTML = ''; liste = t.split('').map(Number);
      els = liste.map(function (d) { var kn = btn('es-kachel', null, function () { sprich(ZIFFER[d], kn); }); kn.appendChild(el('b', null, String(d))); kn.appendChild(de('small', null, ZIFFER[d])); kacheln.appendChild(kn); return kn; });
    }
    inp.oninput = function () { still(); S.nummer = inp.value; merken(); zeig(); };
    var m = el('p', 'es-mitte'); m.appendChild(btn('es-btn', '▶ اسمع رقمك بالألمانية', function () { sprich(liste.map(function (d) { return ZIFFER[d]; }), els); })); k.appendChild(m);
    k.appendChild(el('p', 'es-tipp', 'معلومة: على الهاتف يقول الألمان أحيانًا zwo بدلًا من zwei، حتى لا تختلط مع drei.'));
    zeig();
  };

  // Dialog: [Person, Deutsch, Arabisch]
  TYP.dialog = function (k, x) {
    k.appendChild(el('p', null, x.text));
    var box = el('div', 'es-dialog'), kn = [];
    x.zeilen.forEach(function (z) {
      var r = el('div', 'es-zeile ' + (z[0] === 'A' ? 'a' : 'b'));
      r.appendChild(de('div', 'wer', x.personen[z[0]]));
      var b = btn('es-blase', null, function () { sprich(z[1], b); });
      b.appendChild(de('span', 'de', '🔊 ' + z[1])); b.appendChild(el('span', 'ar', z[2])); r.appendChild(b);
      kn.push(b); box.appendChild(r);
    });
    var m = el('p', 'es-mitte'); m.appendChild(btn('es-btn', '▶ اسمع الحوار كلّه', function () { sprich(x.zeilen.map(function (z) { return z[1]; }), kn); }));
    k.appendChild(m); k.appendChild(box); tipp(k, x.tipp);
  };

  // Lesetext: Sätze als Knöpfe (einzeln hören), ganzen Text hören, Übersetzung ein-/ausblenden
  TYP.lesen = function (k, x) {
    k.appendChild(el('p', null, x.text));
    var box = el('div', 'es-lesetext'), kn = [], ue = [];
    if (x.ueberschrift) box.appendChild(deText('h2', null, x.ueberschrift));
    var p = de('p');
    x.saetze.forEach(function (s) {
      var b = btn('es-satzknopf', null, function () { sprich(s[0], b); });
      markiert(b, s[0]); p.appendChild(b); p.appendChild(document.createTextNode(' ')); kn.push(b);
    });
    box.appendChild(p);
    var u = el('div', 'es-uebersetzung'); u.hidden = true;
    x.saetze.forEach(function (s) { u.appendChild(el('p', null, s[1])); });
    var m = el('p', 'es-mitte es-knoepfe');
    m.appendChild(btn('es-btn', '▶ اسمع النص كلّه', function () { sprich(x.saetze.map(function (s) { return s[0]; }), kn); }));
    var t = btn('es-btn leise', 'اعرض الترجمة', function () { u.hidden = !u.hidden; t.textContent = u.hidden ? 'اعرض الترجمة' : 'أخفِ الترجمة'; });
    m.appendChild(t);
    k.appendChild(m); k.appendChild(box); k.appendChild(u); tipp(k, x.tipp);
  };

  // Satzbau: Wörter in die richtige Reihenfolge bringen
  TYP.satzbau = function (k, x) {
    k.appendChild(el('p', null, x.text));
    var feld = el('div', 'es-satzbau'), nr = 0; k.appendChild(feld);
    function satz() {
      var s = x.saetze[nr], woerter = s[0].split(' '), pos = 0, fertig = false;
      feld.innerHTML = '';
      feld.appendChild(el('p', 'es-schritt', 'الجملة ' + (nr + 1) + ' من ' + x.saetze.length + ': ' + s[1]));
      var zeile = el('div', 'es-satz'); zeile.dir = 'ltr'; feld.appendChild(zeile);
      var wahl = el('div', 'es-teile'); wahl.dir = 'ltr'; feld.appendChild(wahl);
      var urteil = el('div', 'es-urteil'); urteil.setAttribute('aria-live', 'polite'); feld.appendChild(urteil);
      var teile = woerter.map(function (w, i) { return { w: w, i: i }; }), misch = mischen(teile), n = 0;
      while (woerter.length > 1 && misch.every(function (t, j) { return t.i === j; }) && n++ < 9) misch = mischen(teile);
      misch.forEach(function (t) {
        var b = btn('es-de', t.w, function () {
          if (fertig) return;
          if (woerter[pos] === t.w) {
            b.disabled = true; b.classList.add('weg'); zeile.appendChild(de('span', 'es-stein', t.w)); pos++; urteil.textContent = '';
            if (pos === woerter.length) {
              fertig = true; zeile.classList.add('ok'); sprich(s[0]);
              urteil.textContent = 'ممتاز! ';
              var w = btn('es-btn', nr + 1 < x.saetze.length ? 'الجملة التالية' : 'من البداية', function () { nr = (nr + 1) % x.saetze.length; satz(); });
              urteil.appendChild(w); w.focus();
            }
          } else { b.classList.add('falsch'); setTimeout(function () { b.classList.remove('falsch'); }, 500); urteil.textContent = pos === 1 ? 'تذكّر: الفعل في المكان الثاني.' : 'ليس هذا. جرّب كلمة أخرى.'; }
        });
        b.lang = 'de'; wahl.appendChild(b);
      });
    }
    satz();
  };

  // Nachsprechen: Satz hören → ins Mikrofon sprechen → Wort für Wort bewerten (Spracherkennung des Browsers)
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function faltWort(w) { return String(w).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]/g, ''); }
  function bewerten(gesagt, ziel) {   // je Zielwort: wurde es gesagt? (genau, damit falsche Endungen auffallen)
    var g = String(gesagt).split(/\s+/).map(faltWort).filter(Boolean), frei = g.map(function () { return true; });
    return ziel.split(' ').map(function (w) {
      var f = faltWort(w), j = -1;
      for (var i = 0; i < g.length; i++) if (frei[i] && g[i] === f) { j = i; break; }
      if (j >= 0) frei[j] = false; return j >= 0;
    });
  }
  TYP.sprechen = function (k, x) {
    k.appendChild(el('p', null, x.text));
    if (!SR) k.appendChild(el('p', 'es-tipp', 'التقييم الصوتي يعمل في متصفح Chrome أو Edge أو Safari. هنا: اسمع الجملة، ثم قلها بصوت عالٍ، ثم اسمعها مرّة أخرى وقارن.'));
    var feld = el('div', 'es-sprechen'), nr = 0, best = x.saetze.map(function () { return 0; }), erkenner = null; k.appendChild(feld);
    function stop() { if (erkenner) { try { erkenner.abort(); } catch (e) {} erkenner = null; } }
    function satz(abspielen) {
      stop(); var s = x.saetze[nr], versucht = false;
      feld.innerHTML = '';
      feld.appendChild(el('p', 'es-schritt', 'الجملة ' + (nr + 1) + ' من ' + x.saetze.length));
      var zeile = de('p', 'es-sprechsatz'); feld.appendChild(zeile);
      var woerter = s[0].split(' ').map(function (w) { var sp = el('span'); markiert(sp, w); zeile.appendChild(sp); zeile.appendChild(document.createTextNode(' ')); return sp; });
      feld.appendChild(el('p', 'es-sprech-ar', s[1]));
      var knoepfe = el('div', 'es-mitte es-knoepfe'); feld.appendChild(knoepfe);
      var hoer = btn('es-btn leise', '🔊 اسمع الجملة', function () { stop(); sprich(s[0], hoer); }); knoepfe.appendChild(hoer);
      var urteil = el('div', 'es-urteil'); urteil.setAttribute('aria-live', 'polite');
      var weiterB = btn('es-btn', nr + 1 < x.saetze.length ? 'الجملة التالية' : 'النتيجة', function () { nr++; if (nr < x.saetze.length) satz(true); else ergebnis(); });
      function weiterZeigen() { if (!versucht) { versucht = true; feld.appendChild(weiterB); } }
      if (SR) {
        var mikro = btn('es-mikro', null, function () {
          if (erkenner) { stop(); return; }
          still(); urteil.textContent = ''; urteil.className = 'es-urteil';
          woerter.forEach(function (w) { w.className = ''; });
          var r = erkenner = mikroAn = new SR(), ergebnisDa = false;
          r.lang = 'de-DE'; r.interimResults = false; r.maxAlternatives = 3;
          mikro.classList.add('hoert'); mtext.textContent = 'أستمع إليك … تكلّم الآن';
          r.onresult = function (e) {
            ergebnisDa = true; var alt = e.results[0], beste = null, besteN = -1, besteT = '';
            for (var i = 0; i < alt.length; i++) { var b = bewerten(alt[i].transcript, s[0]), n = b.filter(Boolean).length; if (n > besteN) { besteN = n; beste = b; besteT = alt[i].transcript; } }
            var p = Math.round(besteN / beste.length * 100); best[nr] = Math.max(best[nr], p);
            woerter.forEach(function (w, i) { w.className = beste[i] ? 'gut' : 'fehlt'; });
            urteil.innerHTML = '';
            urteil.className = 'es-urteil ' + (p === 100 ? 'ok' : p >= 60 ? 'fast' : 'nein');
            urteil.appendChild(el('div', 'es-sterne', p === 100 ? '⭐⭐⭐' : p >= 60 ? '⭐⭐' : '⭐'));
            urteil.appendChild(el('p', null, p === 100 ? 'ممتاز! نطقك واضح وصحيح.' : p >= 60 ? 'جيّد! انتبه للكلمات الحمراء: اسمع الجملة مرّة أخرى، ثم كرّرها.' : 'حاول مرّة أخرى: اسمع الجملة أوّلًا، ثم قلها ببطء وبوضوح.'));
            var g = el('p', 'es-gesagt', 'سمعتُ منك: '); g.appendChild(de('b', null, besteT)); urteil.appendChild(g);
            weiterZeigen();
          };
          r.onerror = function (e) {
            var f = e && e.error;
            urteil.className = 'es-urteil nein';
            urteil.textContent = f === 'no-speech' ? 'لم أسمع صوتك. اقترب من الميكروفون وتكلّم بوضوح.' :
              f === 'not-allowed' || f === 'service-not-allowed' ? 'اسمح للموقع باستخدام الميكروفون (من علامة القفل بجانب عنوان الصفحة)، ثم حاول مرّة أخرى.' :
              f === 'network' ? 'التقييم الصوتي يحتاج إلى اتصال بالإنترنت.' : f === 'aborted' ? '' : 'لم ينجح التسجيل. حاول مرّة أخرى.';
            if (f !== 'aborted') weiterZeigen();
          };
          r.onend = function () { if (erkenner === r) erkenner = null; if (mikroAn === r) mikroAn = null; mikro.classList.remove('hoert'); mtext.textContent = ergebnisDa ? 'قلها مرّة أخرى' : 'اضغط وقل الجملة'; };
          try { r.start(); } catch (e) { erkenner = null; mikro.classList.remove('hoert'); }
        });
        mikro.appendChild(el('span', 'ikon', '🎤')); var mtext = el('span', null, 'اضغط وقل الجملة'); mikro.appendChild(mtext);
        mikro.setAttribute('aria-label', 'تكلّم: قل الجملة بالألمانية');
        feld.appendChild(mikro);
      } else weiterZeigen();
      feld.insertBefore(urteil, versucht ? weiterB : null);
      if (abspielen) sprich(s[0], hoer);
    }
    function ergebnis() {
      stop(); still(); feld.innerHTML = '';
      var gut = best.filter(function (p) { return p === 100; }).length;
      feld.appendChild(el('h2', null, gut + ' من ' + x.saetze.length));
      feld.appendChild(el('p', null, SR ? (gut === x.saetze.length ? 'رائع! نطقت كل الجمل بشكل صحيح.' : 'جمل نطقتها بشكل كامل. التكرار هو السرّ: جرّب مرّة أخرى، وستتحسّن بسرعة.') : 'أحسنت! كرّر الجمل كل يوم بصوت عالٍ.'));
      feld.appendChild(btn('es-btn leise', 'من البداية', function () { nr = 0; satz(false); }));
    }
    satz(false);
  };

  TYP.ende = function (k, x) {
    S.fertig = true; merken();
    k.appendChild(el('p', null, 'أنهيت المحاضرة ' + ['الأولى', 'الثانية', 'الثالثة', 'الرابعة', 'الخامسة', 'السادسة', 'السابعة', 'الثامنة', 'التاسعة', 'العاشرة', 'الحادية عشرة', 'الثانية عشرة', 'الثالثة عشرة', 'الرابعة عشرة', 'الخامسة عشرة', 'السادسة عشرة', 'السابعة عشرة', 'الثامنة عشرة', 'التاسعة عشرة', 'العشرين'][L.nr - 1] + ' «' + L.titel + '». الآن تستطيع أن:'));
    var u = el('ul', 'es-liste'); x.kann.forEach(function (t) { u.appendChild(el('li', null, t)); }); k.appendChild(u);
    tipp(k, x.tipp);
    var m = el('p', 'es-mitte es-knoepfe'), naechste = ES.lektionen.filter(function (y) { return y.nr === L.nr + 1; })[0];
    if (naechste) { var a = el('a', 'es-btn weiter', 'المحاضرة التالية: ' + naechste.titel); a.href = '#l' + naechste.nr; m.appendChild(a); }
    else if (ES.bald && ES.bald[0]) k.appendChild(el('p', null, 'المحاضرة القادمة قريبًا: ' + ES.bald[0][0] + '.'));
    else (ES.danach || [['ابدأ المستوى A1 معنا', 'kurse.html', 'weiter'], ['تمارين مجّانية', 'uebungen.html', 'leise']]).forEach(function (d) {
      var a2 = el('a', 'es-btn ' + d[2], d[0]); a2.href = d[1]; m.appendChild(a2);
    });
    var z = el('a', 'es-btn leise', 'كل المحاضرات'); z.href = '#'; m.appendChild(z);
    if (CFG.whatsapp) {
      var w = el('a', 'es-btn wa', 'اسأل المحاضر على واتساب'); w.target = '_blank'; w.rel = 'noopener';
      w.href = 'https://wa.me/' + String(CFG.whatsapp).replace(/\D/g, '') + '?text=' + encodeURIComponent('مرحبًا، أنهيت محاضرة «' + L.titel + '» في قسم «' + BEREICH + '»، ' + (ES.waZusatz || 'وأريد أن أتعلّم الألمانية من البداية.'));
      m.appendChild(w);
    }
    k.appendChild(m);
  };

  // ---------- Übersicht ----------
  function uebersicht() {
    still(); ziel.innerHTML = ''; L = null; kopf(null);
    ziel.appendChild(el('p', 'es-einl', ES.einl || 'محاضرات قصيرة بالصوت والصور، خطوة بخطوة. ابدأ بالمحاضرة الأولى، وخذ وقتك: لا يوجد امتحان ولا تسجيل.'));
    var g = el('div', 'es-lektionen');
    ES.lektionen.forEach(function (x) {
      var st = fertig(x.nr), a = el('a', 'es-lektion' + (st === 2 ? ' fertig' : '')); a.href = '#l' + x.nr;
      a.appendChild(el('span', 'bild', x.bild));
      var t = el('span', 'txt'); t.appendChild(el('small', null, 'المحاضرة ' + x.nr)); t.appendChild(el('b', null, x.titel)); t.appendChild(de('span', 'de', x.de)); a.appendChild(t);
      a.appendChild(el('span', 'stand', st === 2 ? '✓ أنهيتها' : st === 1 ? 'تابِع' : 'ابدأ'));
      g.appendChild(a);
    });
    (ES.bald || []).forEach(function (x, i) {
      var d = el('div', 'es-lektion bald'); d.appendChild(el('span', 'bild', x[1]));
      var t = el('span', 'txt'); t.appendChild(el('small', null, 'المحاضرة ' + (ES.lektionen.length + i + 1))); t.appendChild(el('b', null, x[0])); d.appendChild(t);
      d.appendChild(el('span', 'stand', 'قريبًا')); g.appendChild(d);
    });
    ziel.appendChild(g);
    // Hinweis auf den anderen Bereich (z. B. „Erste Schritte“ ↔ „Aussprache“)
    if (ES.weiter) {
      var wk = el('a', 'es-lektion es-weiterkarte'); wk.href = ES.weiter.href;
      wk.appendChild(el('span', 'bild', ES.weiter.bild));
      var wt = el('span', 'txt'); wt.appendChild(el('small', null, ES.weiter.klein)); wt.appendChild(el('b', null, ES.weiter.titel)); wt.appendChild(el('span', 'ar-klein', ES.weiter.text)); wk.appendChild(wt);
      wk.appendChild(el('span', 'stand', 'افتح')); ziel.appendChild(wk);
    }
  }

  var kopfH1 = document.querySelector('.s-seitenkopf h1'), kopfP = document.querySelector('.s-seitenkopf h1 + p'), kopfText = kopfP ? kopfP.textContent : '';
  function kopf(l) {
    if (kopfP) kopfP.textContent = l ? 'المحاضرة ' + l.nr + ': ' + l.titel + '. ' + (ES.kopfZusatz || 'لا تحتاج إلى أيّ معرفة سابقة بالألمانية.') : kopfText;
    document.title = (l ? l.titel + ' | ' : '') + BEREICH + ' | أكاديمية هانوفر';
  }

  // ---------- Lektion ----------
  function zeigen(fokus) {
    still(); ziel.innerHTML = ''; kopf(L);
    var SCH = L.schritte, n = S.schritt = Math.max(0, Math.min(SCH.length - 1, S.schritt)); S.weit = Math.max(S.weit, n); merken();
    var oben = el('div', 'es-oben'), zur = el('a', 'es-zurueck', '→ كل المحاضرات'); zur.href = '#'; oben.appendChild(zur);
    oben.appendChild(el('span', 'es-lnr', 'المحاضرة ' + L.nr + ': ' + L.titel)); ziel.appendChild(oben);
    var weg = el('div', 'es-weg');
    SCH.forEach(function (x, i) {
      var t = x.titel || 'أحسنت!', b = btn(i === n ? 'jetzt' : i < S.weit || S.fertig ? 'fertig' : '', null, function () { S.schritt = i; zeigen(true); });
      b.appendChild(el('span')); b.setAttribute('aria-label', t); b.title = t; b.disabled = i > S.weit && !S.fertig; if (i === n) b.setAttribute('aria-current', 'step'); weg.appendChild(b);
    });
    ziel.appendChild(weg);
    var k = el('section', 'es-karte'); k.appendChild(el('p', 'es-schritt', 'الخطوة ' + (n + 1) + ' من ' + SCH.length));
    var h = el('h2', null, SCH[n].titel || 'أحسنت!'); h.tabIndex = -1; k.appendChild(h); ziel.appendChild(k);
    var unten = el('div', 'es-unten');
    unten.appendChild(n ? btn('es-btn leise', 'رجوع', function () { S.schritt--; zeigen(true); }) : el('span'));
    if (n < SCH.length - 1) unten.appendChild(btn('es-btn weiter', 'التالي', function () { S.schritt++; zeigen(true); }));
    else unten.appendChild(btn('es-btn leise', 'أعد المحاضرة من البداية', function () { S.schritt = 0; zeigen(true); }));
    TYP[SCH[n].typ](k, SCH[n], unten); ziel.appendChild(unten);
    if (fokus) { window.scrollTo(0, Math.max(0, ziel.getBoundingClientRect().top + window.pageYOffset - 80)); try { h.focus({ preventScroll: true }); } catch (e) {} }
  }

  function route(fokus) {
    var m = /^#l(\d+)$/.exec(location.hash || '');
    if (m) { laden(+m[1]); if (L) { zeigen(fokus); return; } }
    uebersicht();
    if (fokus) window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', function () { route(true); });
  route(false);
})();
