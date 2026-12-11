/* Hannover Sprachakademie – „Erste Schritte“, Lektion 1: Buchstaben und Aussprache
   Ohne Anmeldung, ohne Server. Fortschritt nur im Gerät (localStorage). Ton: deutsche Stimme des Geräts. */
(function () {
  'use strict';
  var CFG = window.HA_CONFIG || {};
  var ziel = document.getElementById('es');
  var KEY = 'ha_erste_schritte_1';

  // ---------- Inhalt ----------
  // [Wort, Bild, Arabisch]
  var BEKANNT = [
    ['Hotel', '🏨', 'فندق'], ['Taxi', '🚕', 'تاكسي'], ['Pizza', '🍕', 'بيتزا'], ['Banane', '🍌', 'موزة'],
    ['Telefon', '☎️', 'هاتف'], ['Radio', '📻', 'راديو'], ['Computer', '💻', 'كمبيوتر'], ['Jacke', '🧥', 'جاكيت']
  ];
  // [Buchstabe, was die Stimme sagt, Name in arabischer Schrift, Wort, Bild, Arabisch]
  var ABC = [
    ['A', 'A', 'آ', 'Ananas', '🍍', 'أناناس'], ['B', 'B', 'بيه', 'Banane', '🍌', 'موزة'], ['C', 'C', 'تسيه', 'Computer', '💻', 'كمبيوتر'],
    ['D', 'D', 'ديه', 'Doktor', '👨‍⚕️', 'دكتور'], ['E', 'E', 'إيه', 'Elefant', '🐘', 'فيل'], ['F', 'F', 'إف', 'Foto', '📷', 'صورة'],
    ['G', 'G', 'جيه', 'Gitarre', '🎸', 'جيتار'], ['H', 'H', 'ها', 'Hotel', '🏨', 'فندق'], ['I', 'I', 'إي', 'Igel', '🦔', 'قنفذ'],
    ['J', 'Jot', 'يُت', 'Jacke', '🧥', 'جاكيت'], ['K', 'K', 'كا', 'Kaffee', '☕', 'قهوة'], ['L', 'L', 'إل', 'Lampe', '💡', 'مصباح'],
    ['M', 'M', 'إم', 'Mango', '🥭', 'مانجو'], ['N', 'N', 'إن', 'Nase', '👃', 'أنف'], ['O', 'O', 'أوه', 'Oma', '👵', 'جدّة'],
    ['P', 'P', 'پيه', 'Pizza', '🍕', 'بيتزا'], ['Q', 'Q', 'كو', 'Quadrat', '🟦', 'مربّع'], ['R', 'R', 'إر', 'Radio', '📻', 'راديو'],
    ['S', 'S', 'إس', 'Sofa', '🛋️', 'كنبة'], ['T', 'T', 'تيه', 'Tomate', '🍅', 'طماطم'], ['U', 'U', 'أُو', 'Uhr', '⌚', 'ساعة'],
    ['V', 'Vau', 'فاو', 'Vogel', '🐦', 'طائر'], ['W', 'W', 'ڤيه', 'Wasser', '💧', 'ماء'], ['X', 'X', 'إكس', 'Taxi', '🚕', 'تاكسي'],
    ['Y', 'Ypsilon', 'إبسيلون', 'Yoga', '🧘', 'يوجا'], ['Z', 'Zett', 'تسِت', 'Zitrone', '🍋', 'ليمونة']
  ];
  // [Zeichen, Erklärung, [[Wort, Arabisch] …]]
  var REGELN = [
    ['J', 'مثل الياء العربية، وليس مثل الإنجليزية.', [['ja', 'نعم'], ['Jacke', 'جاكيت']]],
    ['V', 'غالبًا مثل الفاء. وفي بعض الكلمات الأجنبية يُنطق ڤ.', [['Vogel', 'طائر'], ['Vater', 'أب']]],
    ['W', 'مثل ڤ في كلمة «ڤيديو»، وليس مثل الواو.', [['Wasser', 'ماء'], ['wo', 'أين']]],
    ['Z', 'حرفان معًا بسرعة: تس.', [['Zitrone', 'ليمونة'], ['zehn', 'عشرة']]],
    ['S', 'في أوّل الكلمة وبعده حركة: مثل الزاي.', [['Sofa', 'كنبة'], ['Sonne', 'شمس']]],
    ['G', 'مثل الجيم في اللهجة المصرية.', [['Gitarre', 'جيتار'], ['gut', 'جيّد']]],
    ['R', 'راء خفيفة من الحلق، قريبة من الغين.', [['Radio', 'راديو'], ['rot', 'أحمر']]]
  ];
  var PAARE = [
    ['B و P', 'في B لا يخرج هواء تقريبًا. وفي P يخرج نفَس قويّ. ضع ورقة أمام فمك: مع P يجب أن تتحرّك.', [['backen', 'يخبز'], ['packen', 'يحزم']]],
    ['E و I', 'الأولى مثل الياء في «ليه» بالعامّية، والثانية مثل الياء في «فيل».', [['wer', 'مَن؟'], ['wir', 'نحن']]],
    ['O و U', 'الأولى مثل الواو في «يوم» بالعامّية، والثانية مثل الواو في «فول».', [['Mond', 'قمر'], ['Mund', 'فم']]]
  ];
  // Spiel: Name des Buchstabens hören → Buchstabe wählen. [richtig, Auswahl, Hinweis]
  var SPIEL = [
    ['M', 'AMTK', 'اسمه «إم».'],
    ['E', 'EIAO', 'E اسمه «إيه»، أمّا I فاسمه «إي».'],
    ['J', 'GJIY', 'J اسمه «يُت»، أمّا G فاسمه «جيه».'],
    ['P', 'BPTD', 'P معه نفَس قويّ: «پيه».'],
    ['A', 'AEHI', 'A اسمه «آ» دائمًا.'],
    ['W', 'VWFU', 'W اسمه «ڤيه»، أمّا V فاسمه «فاو».'],
    ['Z', 'SCZX', 'Z اسمه «تسِت».'],
    ['I', 'EIYU', 'I اسمه «إي»، مثل الياء في «فيل».'],
    ['V', 'FWBV', 'V اسمه «فاو».'],
    ['O', 'UOAE', 'O مثل الواو في «يوم» بالعامّية، وU مثل الواو في «فول».']
  ];

  // ---------- Hilfen ----------
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function de(tag, cls, text) { var e = el(tag, ('es-de ' + (cls || '')).trim(), text); e.lang = 'de'; e.dir = 'ltr'; return e; }
  function btn(cls, text, f) { var b = el('button', cls, text); b.type = 'button'; b.onclick = f; return b; }
  function mischen(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function eintrag(b) { return ABC.filter(function (x) { return x[0] === b; })[0]; }
  var S = { schritt: 0, weit: 0, gehoert: {}, name: '', fertig: false };
  try { var alt = JSON.parse(localStorage.getItem(KEY) || 'null'); if (alt && typeof alt.schritt === 'number') for (var k in S) if (alt[k] != null) S[k] = alt[k]; } catch (e) {}
  function merken() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  // ---------- Stimme ----------
  var synth = window.speechSynthesis, stimme = null, lauf = 0;
  function laden() {
    if (!synth) return;
    function r(v) { return (/natural|online|neural|premium|enhanced|google/i.test(v.name) ? 0 : 1) + (/de[-_]DE/i.test(v.lang) ? 0 : 0.5); }
    stimme = synth.getVoices().filter(function (v) { return /^de([-_]|$)/i.test(v.lang); }).sort(function (a, b) { return r(a) - r(b); })[0] || null;
  }
  if (synth) { laden(); synth.addEventListener ? synth.addEventListener('voiceschanged', laden) : (synth.onvoiceschanged = laden); }
  var warnung = el('p', 'es-warnung', 'لا يوجد على جهازك صوت ألماني. افتح الصفحة في متصفح Chrome على الهاتف لتسمع النطق الصحيح.');
  function keineStimme() { return !synth || (synth.getVoices().length > 0 && !stimme); }
  function sprich(texte, knopf, ende) {   // texte: ein Text oder eine Liste (nacheinander); knopf: Element oder Liste
    lauf++; var meiner = lauf, liste = [].concat(texte), i = 0;
    [].forEach.call(document.querySelectorAll('.spielt'), function (x) { x.classList.remove('spielt'); });
    if (keineStimme()) { if (!warnung.parentNode) ziel.insertBefore(warnung, ziel.firstChild); if (ende) ende(); return; }
    try { synth.cancel(); } catch (e) {}
    (function weiter() {
      if (meiner !== lauf) return;
      if (i >= liste.length) { if (ende) ende(); return; }
      var kn = Array.isArray(knopf) ? knopf[i] : knopf, u = new SpeechSynthesisUtterance(liste[i]); i++;
      u.lang = stimme ? stimme.lang : 'de-DE'; if (stimme) u.voice = stimme; u.rate = 0.8;
      if (kn) kn.classList.add('spielt');
      u.onend = u.onerror = function () { if (kn) kn.classList.remove('spielt'); setTimeout(weiter, 280); };
      synth.speak(u);
    })();
  }
  function still() { lauf++; try { if (synth) synth.cancel(); } catch (e) {} }
  window.addEventListener('pagehide', still);

  function hoerKnopf(w, ar) { var b = btn('es-hoer', null, function () { sprich(w, b); }); b.appendChild(el('span', null, '🔊 ')); b.appendChild(de('span', null, w)); b.appendChild(el('small', null, ' ' + ar)); return b; }

  // ---------- Schritte ----------
  function s1(k) {
    k.appendChild(el('p', null, 'أهلًا بك! لديك مفاجأة: أنت تعرف بعض الكلمات الألمانية من الآن. اضغط على الصورة واسمع، ثم كرّر بصوت عالٍ.'));
    var g = el('div', 'es-gitter');
    BEKANNT.forEach(function (w) {
      var b = btn('es-wort', null, function () { sprich(w[0], b); });
      b.appendChild(el('span', 'bild', w[1])); b.appendChild(de('span', 'de', w[0])); b.appendChild(el('span', 'ar', w[2])); g.appendChild(b);
    });
    k.appendChild(g);
    k.appendChild(el('p', 'es-tipp', 'خبر جيّد: الألمانية تُقرأ غالبًا كما تُكتب. تعلّم صوت كل حرف، وستقدر على قراءة كلمات كثيرة.'));
  }

  function s2(k) {
    k.appendChild(el('p', null, 'في الألمانية 26 حرفًا مثل الإنجليزية، لكنّ أسماءها مختلفة. اضغط على كل حرف: ستسمع اسمه، ثم كلمة تحتوي عليه.'));
    var box = el('div', 'es-buchstabe'); box.setAttribute('aria-live', 'polite'); k.appendChild(box);
    var g = el('div', 'es-abc'), stand = el('p', 'es-schritt es-mitte'), knoepfe = {};
    function zeig(x) {
      box.innerHTML = '';
      var l = el('div'); l.appendChild(de('div', 'gross', x[0] + ' ' + x[0].toLowerCase())); l.appendChild(el('div', 'name', 'اسمه: ' + x[2])); box.appendChild(l);
      var r = el('div'); r.appendChild(el('div', 'bild', x[4]));
      var w = de('div', 'wort'), p = x[3].toLowerCase().indexOf(x[0].toLowerCase());
      w.appendChild(document.createTextNode(x[3].slice(0, p))); w.appendChild(el('em', null, x[3].charAt(p))); w.appendChild(document.createTextNode(x[3].slice(p + 1)));
      r.appendChild(w); r.appendChild(el('div', null, x[5])); box.appendChild(r);
      for (var q in knoepfe) knoepfe[q].classList.toggle('an', q === x[0]);
    }
    function zaehl() { var n = Object.keys(S.gehoert).length; stand.textContent = n >= 26 ? 'ممتاز! سمعت كل الحروف.' : 'سمعت ' + n + ' من 26'; }
    ABC.forEach(function (x) {
      var b = btn(S.gehoert[x[0]] ? 'gehoert' : '', x[0], function () { S.gehoert[x[0]] = 1; merken(); b.classList.add('gehoert'); zeig(x); zaehl(); sprich([x[1], x[3]]); });
      b.lang = 'de'; knoepfe[x[0]] = b; g.appendChild(b);
    });
    k.appendChild(g); k.appendChild(stand); zeig(ABC[0]); zaehl();
    var alle = btn('es-btn leise', '▶ اسمع كل الحروف بالترتيب', function () { sprich(ABC.map(function (x) { return x[1]; }), ABC.map(function (x) { return knoepfe[x[0]]; })); });
    var m = el('p', 'es-mitte'); m.appendChild(alle); k.appendChild(m);
  }

  function s3(k) {
    k.appendChild(el('p', null, 'انتبه إلى نطق هذه الحروف، فبعضها مختلف تمامًا عن الإنجليزية. اسمع كل كلمة وكرّرها مرّتين.'));
    var r = el('div', 'es-regeln');
    REGELN.forEach(function (x) {
      var d = el('div', 'es-regel'); d.appendChild(de('div', 'zeichen', x[0]));
      var t = el('div'); t.appendChild(el('p', null, x[1])); x[2].forEach(function (w) { t.appendChild(hoerKnopf(w[0], w[1])); }); d.appendChild(t); r.appendChild(d);
    });
    k.appendChild(r);
  }

  function s4(k) {
    k.appendChild(el('p', null, 'هذه الأصوات متقاربة عند المتحدّث بالعربية. حرف واحد يغيّر معنى الكلمة كلّه. اسمع الكلمتين وقارن بينهما.'));
    var r = el('div', 'es-regeln');
    PAARE.forEach(function (x) {
      var d = el('div', 'es-karte'), h = el('h2', null, x[0]); d.appendChild(h); d.appendChild(el('p', null, x[1]));
      var p = el('div', 'es-paar'), a = hoerKnopf(x[2][0][0], x[2][0][1]), b = hoerKnopf(x[2][1][0], x[2][1][1]);
      p.appendChild(a); p.appendChild(b); p.appendChild(btn('es-btn leise', 'اسمع الكلمتين', function () { sprich([x[2][0][0], x[2][1][0]], [a, b]); })); d.appendChild(p); r.appendChild(d);
    });
    k.appendChild(r);
  }

  function s5(k) {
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
      kacheln.innerHTML = ''; liste = t.map(eintrag);
      els = liste.map(function (x) { var b = btn('es-kachel', null, function () { sprich(x[1], b); }); b.appendChild(el('b', null, x[0])); b.appendChild(el('small', null, x[2])); kacheln.appendChild(b); return b; });
    }
    inp.oninput = function () { still(); S.name = inp.value; merken(); zeig(); };
    var m = el('p', 'es-mitte'); m.appendChild(btn('es-btn', '▶ اسمع اسمك حرفًا حرفًا', function () { sprich(liste.map(function (x) { return x[1]; }), els); })); k.appendChild(m);
    k.appendChild(el('p', 'es-tipp', 'الآن دورك: أغلق عينيك وتهجَّ اسمك بصوت عالٍ ثلاث مرّات من دون أن تنظر.'));
    zeig();
  }

  function s6(k, unten) {
    var fragen = mischen(SPIEL), nr = 0, punkte = 0, weiter = unten.querySelector('.weiter');
    weiter.disabled = false; weiter.className = 'es-btn leise weiter-s'; weiter.textContent = 'تخطَّ اللعبة';
    var feld = el('div', 'es-spiel'); k.appendChild(feld);
    function frage() {
      var f = fragen[nr], x = eintrag(f[0]), offen = true, erster = true;
      feld.innerHTML = '';
      feld.appendChild(el('p', null, 'السؤال ' + (nr + 1) + ' من ' + fragen.length + ': اسمع اسم الحرف، ثم اختره.'));
      var laut = btn('es-laut', '🔊', function () { sprich(x[1]); }); laut.setAttribute('aria-label', 'اسمع الحرف'); feld.appendChild(laut);
      var w = el('div', 'es-wahl'), urteil = el('div', 'es-urteil'); urteil.setAttribute('aria-live', 'polite');
      mischen(f[1].split('')).forEach(function (c) {
        var b = btn('es-de', c, function () {
          if (!offen) return;
          if (c === f[0]) {
            offen = false; b.classList.add('ok'); if (erster) punkte++;
            urteil.textContent = erster ? 'صحيح! ' : 'نعم، هذا هو. ';
            var n = btn('es-btn', nr + 1 < fragen.length ? 'التالي' : 'النتيجة', function () { nr++; if (nr < fragen.length) { frage(); sprich(eintrag(fragen[nr][0])[1]); } else ergebnis(); });
            urteil.appendChild(n); n.focus();
          } else { erster = false; b.classList.add('falsch'); b.disabled = true; urteil.textContent = 'ليس هذا. ' + f[2] + ' اسمع مرّة أخرى.'; sprich(x[1]); }
        }); w.appendChild(b);
      });
      feld.appendChild(w); feld.appendChild(urteil);
    }
    function ergebnis() {
      still(); feld.innerHTML = '';
      feld.appendChild(el('h2', null, punkte + ' من ' + fragen.length));
      feld.appendChild(el('p', null, punkte >= 8 ? 'رائع! أذنك بدأت تعتاد على الألمانية.' : 'بداية جيّدة. الحروف المتشابهة تحتاج إلى تكرار، وهذا طبيعي تمامًا.'));
      feld.appendChild(btn('es-btn leise', 'العب مرّة أخرى', function () { fragen = mischen(SPIEL); nr = 0; punkte = 0; frage(); }));
      weiter.className = 'es-btn weiter'; weiter.textContent = 'إنهاء المحاضرة';
    }
    frage();
  }

  function s7(k) {
    S.fertig = true; merken();
    k.appendChild(el('p', null, 'أنهيت أوّل محاضرة في اللغة الألمانية. الآن تستطيع أن:'));
    var u = el('ul', 'es-liste');
    ['تنطق أسماء الحروف الألمانية الستّة والعشرين', 'تقرأ J و V و W و Z بطريقة صحيحة', 'تفرّق بين B و P، وبين E و I', 'تتهجّى اسمك على الهاتف'].forEach(function (t) { u.appendChild(el('li', null, t)); });
    k.appendChild(u);
    k.appendChild(el('p', 'es-tipp', 'واجبك لليوم: تهجَّ اسمك واسم شخص من عائلتك بصوت عالٍ. خمس دقائق كل يوم أفضل من ساعة واحدة في الأسبوع.'));
    k.appendChild(el('p', null, 'المحاضرة القادمة قريبًا: الحروف الخاصّة Ä و Ö و Ü و ß.'));
    if (CFG.whatsapp) {
      var a = el('a', 'es-btn wa', 'اسأل المحاضر على واتساب'); a.target = '_blank'; a.rel = 'noopener';
      a.href = 'https://wa.me/' + String(CFG.whatsapp).replace(/\D/g, '') + '?text=' + encodeURIComponent('مرحبًا، أنهيت المحاضرة الأولى «الحروف والنطق»، وأريد أن أتعلّم الألمانية من البداية.');
      var m = el('p', 'es-mitte'); m.appendChild(a); k.appendChild(m);
    }
  }

  var SCHRITTE = [
    ['كلمات تعرفها من قبل', s1], ['الحروف من A إلى Z', s2], ['سبعة حروف انتبه لها', s3], ['أصوات متشابهة', s4],
    ['تهجَّ اسمك', s5], ['لعبة: أيّ حرف تسمع؟', s6], ['أحسنت!', s7]
  ];

  function zeigen(fokus) {
    still(); ziel.innerHTML = '';
    var n = S.schritt = Math.max(0, Math.min(SCHRITTE.length - 1, S.schritt)); S.weit = Math.max(S.weit, n); merken();
    var weg = el('div', 'es-weg');
    SCHRITTE.forEach(function (x, i) {
      var b = btn(i === n ? 'jetzt' : i < S.weit || S.fertig ? 'fertig' : '', null, function () { S.schritt = i; zeigen(true); });
      b.appendChild(el('span')); b.setAttribute('aria-label', x[0]); b.title = x[0]; b.disabled = i > S.weit; if (i === n) b.setAttribute('aria-current', 'step'); weg.appendChild(b);
    });
    ziel.appendChild(weg);
    var k = el('section', 'es-karte'); k.appendChild(el('p', 'es-schritt', 'الخطوة ' + (n + 1) + ' من ' + SCHRITTE.length));
    var h = el('h2', null, SCHRITTE[n][0]); h.tabIndex = -1; k.appendChild(h); ziel.appendChild(k);
    var unten = el('div', 'es-unten');
    unten.appendChild(n ? btn('es-btn leise', 'رجوع', function () { S.schritt--; zeigen(true); }) : el('span'));
    if (n < SCHRITTE.length - 1) unten.appendChild(btn('es-btn weiter', 'التالي', function () { S.schritt++; zeigen(true); }));
    else unten.appendChild(btn('es-btn leise', 'أعد المحاضرة من البداية', function () { S.schritt = 0; zeigen(true); }));
    SCHRITTE[n][1](k, unten); ziel.appendChild(unten);
    if (fokus) { window.scrollTo(0, Math.max(0, ziel.getBoundingClientRect().top + window.pageYOffset - 80)); try { h.focus({ preventScroll: true }); } catch (e) {} }
  }
  zeigen(false);
})();
