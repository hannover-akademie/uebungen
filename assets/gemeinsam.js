/* Hannover Sprachakademie – gemeinsamer Code für Übungen (app.js) und Einstufungstest (einstufung.js)
   HA.el · HA.shuffle · HA.api (Server) · HA.geraet · HA.schreibSchutz (Einfügen) · HA.player / HA.stopAudio (Hören) */
(function () {
  'use strict';
  var CFG = window.HA_CONFIG || {};
  var HA = window.HA = {};

  HA.el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  HA.shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  HA.words = function (s) { s = String(s || '').trim(); return s ? s.split(/\s+/).length : 0; };

  // ---------- Server (Google Apps Script). Antwort: { ok, … } oder { ok:false, fehler, message } ----------
  HA.api = function (action, daten, ms) {
    if (!CFG.apiUrl) return Promise.resolve({ ok: false, fehler: 'OFFLINE', message: 'apiUrl fehlt' });
    var body = {}; for (var k in daten) if (Object.prototype.hasOwnProperty.call(daten, k)) body[k] = daten[k];
    body.action = action;
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, ms || 60000);
    return fetch(CFG.apiUrl, { method: 'POST', body: JSON.stringify(body), signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) { return r.json(); })
      .then(function (j) { clearTimeout(timer); return j || { ok: false, fehler: 'LEER' }; })
      .catch(function () { clearTimeout(timer); return { ok: false, fehler: 'NETZ', message: 'Keine Verbindung' }; });
  };

  // zufällige Gerätekennung (nur damit die Lehrkraft sieht, ob mehrere Namen vom selben Gerät kommen)
  HA.geraet = function () {
    try {
      var g = localStorage.getItem('ha_geraet');
      if (!g || !/^[a-z0-9]{8}$/.test(g)) { g = Math.random().toString(36).slice(2, 10); while (g.length < 8) g += '0'; localStorage.setItem('ha_geraet', g); }
      return g;
    } catch (e) { return 'unbekannt'; }
  };

  // ---------- Schreibschutz: Einfügen blockieren UND erkennen (wird der Lehrkraft gemeldet) ----------
  // h = { einfuegen: Versuche, sprung: große Einfügungen ohne Tippen, tasten: Tastenanschläge }
  HA.schreibSchutz = function (ta, h, onChange) {
    h.einfuegen = h.einfuegen || 0; h.sprung = h.sprung || 0; h.tasten = h.tasten || 0;
    function block(e) { e.preventDefault(); h.einfuegen++; onChange(); }
    ta.addEventListener('paste', block);
    ta.addEventListener('drop', block);
    ta.addEventListener('keydown', function () { h.tasten++; });
    var prev = ta.value, zurueck = false;
    ta.addEventListener('beforeinput', function (e) {
      var t = e.inputType || '';
      if (t === 'insertFromPaste' || t === 'insertFromDrop' || t === 'insertFromPasteAsQuotation') { block(e); return; }
      // z. B. document.execCommand('insertText', …) über die Konsole: viel Text auf einmal ohne Tippen
      if ((t === 'insertText' || t === 'insertReplacementText') && e.data && e.data.length > 25) {
        e.preventDefault(); zurueck = true;
        setTimeout(function () { zurueck = false; }, 0);   // falls der Browser das Einfügen schon verhindert hat (kein input-Ereignis)
      }
    });
    // Chrome lässt execCommand trotz preventDefault durch → Text sofort wieder entfernen (Sicherheitsnetz auch ohne beforeinput)
    ta.addEventListener('input', function () {
      if (zurueck || ta.value.length - prev.length > 40) {
        if (ta.value !== prev) {
          h.sprung++; ta.value = prev; zurueck = false; onChange();
          ta.dispatchEvent(new Event('input'));   // gespeicherte Antwort auf den alten Text zurücksetzen
          return;
        }
      }
      zurueck = false; prev = ta.value;
    });
  };

  // ---------- Hören: Sprachausgabe des Browsers ----------
  var synth = window.speechSynthesis;
  function deVoices() { if (!synth) return []; return synth.getVoices().filter(function (v) { return /^de([-_]|$)/i.test(v.lang); }); }
  function rank(v) { return (/natural|online|neural|premium|enhanced/i.test(v.name) ? 0 : 1) + (/de[-_]DE/i.test(v.lang) ? 0 : 0.5); }
  function pickVoices() {
    var vs = deVoices().sort(function (a, b) { return rank(a) - rank(b); });
    if (!vs.length) return null;
    var W = /katja|hedda|anna|petra|helena|marlene|vicki|amala|seraphina|elke|gisela|louisa|maja|tanja|ingrid|klara|female|weiblich|google deutsch/i;
    var M = /stefan|conrad|markus|yannick|hans|killian|florian|ralf|bernd|kasper|viktor|christoph|male|männlich/i;
    var ws = vs.filter(function (v) { return W.test(v.name) && !M.test(v.name); }), ms = vs.filter(function (v) { return M.test(v.name); });
    var w = ws[0] || vs[0], m = ms[0] || null;
    return {
      w: { v: w, pitch: 1.05 },
      w2: ws[1] ? { v: ws[1], pitch: 1 } : { v: w, pitch: 1.3 },
      m: m ? { v: m, pitch: 1 } : { v: w, pitch: 0.75 },
      m2: ms[1] ? { v: ms[1], pitch: 1 } : (m ? { v: m, pitch: 0.85 } : { v: w, pitch: 0.6 })
    };
  }
  // Akzent (Prüfungstraining): l.a = 'at' (Österreich) oder 'ch' (Schweiz) → passende Stimme, falls das Gerät eine hat
  function akzentStimme(a, s) {
    if (!synth || !a) return null;
    var re = a === 'at' ? /^de[-_]AT/i : a === 'ch' ? /^de[-_]CH/i : null;
    if (!re) return null;
    var vs = synth.getVoices().filter(function (v) { return re.test(v.lang); });
    if (!vs.length) return null;
    var M = /jonas|jan|male|männlich|stefan|karl/i, mann = s === 'm' || s === 'm2';
    var pass = vs.filter(function (v) { return mann ? M.test(v.name) : !M.test(v.name); });
    return { v: (pass[0] || vs[0]), pitch: pass.length ? 1 : (mann ? 0.8 : 1.1) };
  }
  HA.hatAkzent = function (a) { return !!akzentStimme(a, 'w'); };
  var lauf = 0;   // jede Wiedergabe hat eine Nummer; eine neue beendet die alte
  var aktuell = null;   // laufende Audiodatei (aufgenommener Hörtext)
  HA.stopAudio = function () { lauf++; try { if (synth) synth.cancel(); } catch (e) {} try { if (aktuell) { aktuell.pause(); aktuell = null; } } catch (e) {} };
  // Aufgenommene Hörtexte: pruefung/audio/liste.js setzt window.HA_AUDIO = { name: version }
  HA.audioDatei = function (name) { var L = window.HA_AUDIO; return L && L[name] ? 'pruefung/audio/' + name + '.m4a?v=' + L[name] : null; };
  function sentences(t) { return String(t).match(/[^.!?…:]+[.!?…:]*\s*/g) || [t]; }
  var SPRECHER = { w: 'Frau', w2: 'Frau 2', m: 'Mann', m2: 'Mann 2' };
  HA.transkript = function (lines) {
    return lines.map(function (l) { return (lines.length > 1 || l.n ? (l.n || SPRECHER[l.s] || '') + ': ' : '') + l.t; }).join('\n');
  };

  /* o = { lines: [{s,n,t}], max: 1|2, rate, titel, used(): Zahl, setUsed(n), frei: true = beliebig oft (nach der Abgabe),
           transkriptKnopf: true, ohneTon(): wird aufgerufen, wenn der Text gelesen statt gehört wird } */
  HA.player = function (o) {
    var el = HA.el;
    var MAX = o.frei ? 99 : (o.max || 2);
    var box = el('div', 'player');
    if (o.titel) box.appendChild(el('strong', 'player-titel', o.titel));
    var btn = el('button', 'btn', ''); btn.type = 'button';
    var info = el('span', 'player-info');
    var note = el('div', 'ar player-note');
    box.appendChild(btn); box.appendChild(info); box.appendChild(note);
    function label(playing) {
      var rest = MAX - o.used();
      btn.disabled = playing || rest <= 0;
      btn.textContent = playing ? '🔊 Läuft …' : (rest > 0 ? '▶ Abspielen' : '✓ Gehört');
      if (o.frei) { info.textContent = ''; return; }
      info.textContent = playing ? '' : (rest > 0 ? (MAX === 1 && rest === 1 ? 'Sie hören den Text einmal. · ستسمع النص مرة واحدة فقط.' : 'noch ' + rest + '× · ' + (rest === 2 ? 'متبقٍّ مرتان' : 'متبقٍّ مرة واحدة')) : 'Keine Wiederholung mehr · انتهى عدد مرات الاستماع');
    }
    function showText() { var tx = el('div', 'lesetext transkript'); tx.textContent = HA.transkript(o.lines); box.appendChild(tx); }
    function noVoice() {
      if (o.frei) return;
      note.textContent = 'لا يتوفر على جهازك صوت ألماني. جرّب متصفح Chrome أو Edge، أو افتح الصفحة من الهاتف. إذا لم يكن ذلك ممكنًا، فاضغط على الزر لقراءة النص بدلًا من سماعه.';
      var show = el('button', 'small-btn', 'Text anzeigen · اعرض النص'); show.type = 'button';
      show.onclick = function () { showText(); show.remove(); o.setUsed(MAX); if (o.ohneTon) o.ohneTon(); label(false); };
      note.appendChild(document.createElement('br')); note.appendChild(show);
    }
    // o.src: aufgenommene Audiodatei (natürliche Stimmen). Fehlt sie oder lädt sie nicht → Sprachausgabe des Browsers.
    var dateiKaputt = false;
    function spieleDatei() {
      HA.stopAudio();
      var run = lauf, au = new Audio(o.src), gestartet = false;
      aktuell = au;
      if (!o.frei) o.setUsed(o.used() + 1);
      label(true);
      function ende() { if (run === lauf) { aktuell = null; label(false); } }
      au.onplaying = function () { gestartet = true; };
      au.onended = ende;
      au.onerror = function () {
        if (run !== lauf) return;
        if (!gestartet) { dateiKaputt = true; if (!o.frei) o.setUsed(o.used() - 1); aktuell = null; label(false); sprich(); }
        else ende();
      };
      var p = au.play();
      if (p && p.catch) p.catch(function (e) { if (run === lauf && !gestartet && e && e.name !== 'AbortError') au.onerror(); });
    }
    btn.onclick = function () {
      if (o.src && !dateiKaputt) { spieleDatei(); return; }
      sprich();
    };
    function sprich() {
      if (!synth) { noVoice(); return; }
      var vo = pickVoices();
      if (!vo) {
        // Stimmenliste noch leer (häufig auf Android beim ersten Tippen): mit lang = de-DE versuchen
        if (synth.getVoices().length) { noVoice(); return; }
        vo = { w: { v: null, pitch: 1.05 }, w2: { v: null, pitch: 1.3 }, m: { v: null, pitch: 0.75 }, m2: { v: null, pitch: 0.6 } };
      }
      HA.stopAudio();
      var run = lauf;
      if (!o.frei) o.setUsed(o.used() + 1);
      label(true);
      var queue = [];
      o.lines.forEach(function (l, li) {
        var sp = akzentStimme(l.a, l.s) || vo[l.s] || vo.w;
        sentences(l.t).forEach(function (s) { queue.push({ text: s.trim(), sp: sp, pause: false, rate: l.r }); });
        if (li < o.lines.length - 1) queue[queue.length - 1].pause = true;
      });
      var i = 0;
      (function next() {
        if (i >= queue.length || run !== lauf) { label(false); return; }
        var q = queue[i++];
        var u = new SpeechSynthesisUtterance(String(q.text).replace(/\s*[\u2192\u2190\u21d2\u279c\u2794]\s*/g, ', '));
        u.lang = q.sp.v ? q.sp.v.lang : 'de-DE'; if (q.sp.v) u.voice = q.sp.v; u.pitch = q.sp.pitch; u.rate = (q.rate || 1) * (o.rate || 1);
        u.onend = function () { setTimeout(next, q.pause ? 450 : 60); };
        u.onerror = function () { setTimeout(next, 60); };
        synth.speak(u);
      })();
    };
    if (synth && !deVoices().length) { synth.onvoiceschanged = function () { label(false); }; }
    label(false);
    if (o.frei && o.transkriptKnopf) {
      var tb = el('button', 'small-btn', 'Transkript · نص الاستماع'); tb.type = 'button';
      tb.onclick = function () { showText(); tb.remove(); };
      box.appendChild(tb);
    }
    return box;
  };
  window.addEventListener('pagehide', HA.stopAudio);

  // ---------- KI-Korrektur anzeigen (gleich für Übungen und Einstufungstest) ----------
  HA.korrekturBox = function (K, mitPunkten) {
    var el = HA.el, s = el('div', 'korr');
    s.appendChild(el('p', 'anw', '🤖 KI-Korrektur · التصحيح الآلي'));
    var lvl = el('div', 'korr-lvl');
    if (mitPunkten) { lvl.appendChild(el('span', null, 'Punkte: ')); lvl.appendChild(el('strong', null, (K.punkte != null ? K.punkte : '–') + ' / 10')); lvl.appendChild(el('span', null, '  ·  ')); }
    lvl.appendChild(el('span', null, 'Niveau des Textes: ')); lvl.appendChild(el('strong', null, K.niveau || '–')); s.appendChild(lvl);
    if (K.begruendung_ar && !mitPunkten) s.appendChild(el('p', 'ar', K.begruendung_ar));
    if (K.inhalt_ar && mitPunkten) s.appendChild(el('p', 'ar', '📋 ' + K.inhalt_ar));
    if (K.lob_ar) s.appendChild(el('p', 'ar korr-lob', '👍 ' + K.lob_ar));
    var fl = Array.isArray(K.fehler) ? K.fehler : [];
    if (fl.length) {
      s.appendChild(el('p', 'anw', 'Fehler und Korrekturen · الأخطاء وتصحيحها'));
      var ul = el('ul', 'korr-list');
      fl.forEach(function (f) {
        var li = el('li'), l1 = el('div');
        l1.appendChild(el('del', null, f.falsch || '')); l1.appendChild(document.createTextNode(' → ')); l1.appendChild(el('ins', null, f.richtig || ''));
        li.appendChild(l1); if (f.erklaerung_ar) li.appendChild(el('div', 'ar', f.erklaerung_ar)); ul.appendChild(li);
      });
      s.appendChild(ul);
    } else s.appendChild(el('p', 'korr-lob', '✓ Keine Fehler gefunden. · لم يُعثر على أخطاء.'));
    if (K.korrigiert) { s.appendChild(el('p', 'anw', 'Korrigierte Fassung · النص بعد التصحيح')); s.appendChild(el('div', 'muster', K.korrigiert)); }
    if (K.tipp_ar) s.appendChild(el('p', 'ar', '💡 ' + K.tipp_ar));
    s.appendChild(el('p', 'wc', 'Automatische Korrektur durch KI – sie kann Fehler enthalten. Ihre Lehrkraft sieht Ihren Text ebenfalls. · هذا تصحيح آلي وقد يخطئ، والمحاضر يطّلع على نصك أيضًا.'));
    return s;
  };

  // Meldung bei Serverfehlern (Arabisch Fusha + Deutsch)
  HA.fehlerText = function (j) {
    var f = j && j.fehler;
    if (f === 'NETZ') return 'Keine Verbindung zum Server. Bitte prüfen Sie das Internet und versuchen Sie es erneut. · تعذّر الاتصال بالخادم. تحقّق من الإنترنت ثم أعد المحاولة.';
    if (f === 'CODE') return 'Dieser Code ist nicht bekannt. Bitte prüfen Sie ihn oder fragen Sie Ihre Lehrkraft. · هذا الرمز غير معروف. تحقّق منه أو اسأل المحاضر.';
    if (f === 'GESPERRT') return 'Dieser Code ist gesperrt. Bitte fragen Sie Ihre Lehrkraft. · هذا الرمز موقوف. تواصل مع المحاضر.';
    if (f === 'NIVEAU') return 'Dieser Kurs ist für Ihren Code nicht freigeschaltet. · هذا المستوى غير مفعَّل لرمزك. تواصل مع المحاضر.';
    if (f === 'FINAL') return 'Sie haben diesen Finaltest schon gemacht. Nur ein Versuch ist erlaubt. · لقد أدّيت هذا الامتحان النهائي من قبل، والمسموح محاولة واحدة فقط. تواصل مع المحاضر إذا احتجت إلى إعادته.';
    if (f === 'SERVER') return 'Serverfehler. Bitte versuchen Sie es später erneut. · خطأ في الخادم، أعد المحاولة لاحقًا.';
    if (f === 'LIMIT') return 'Zu viele Anfragen. Bitte warten Sie einen Moment. · طلبات كثيرة جدًّا. انتظر قليلًا ثم أعد المحاولة.';
    if (f === 'SITZUNG') return 'Die Sitzung ist ungültig. Bitte laden Sie die Seite neu. · الجلسة غير صالحة. أعد تحميل الصفحة.';
    if (f === 'ALT') return 'Bitte laden Sie die Seite neu (neue Version). · أعد تحميل الصفحة، فهناك نسخة جديدة.';
    return 'Fehler: ' + ((j && j.message) || 'unbekannt') + ' · حدث خطأ، أعد المحاولة.';
  };
})();
