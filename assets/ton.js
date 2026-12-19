/* Natürliche Aufnahmen für Wortschatz- und Grammatiktrainer.
   Ein Text → Schlüssel (gleich wie tools/ton-skripte.cjs) → Stelle in einer Aufnahme assets/ton/s/<aufnahme>.mp3
   (von … bis, in 1/100 s). Das steht in assets/ton/liste-<bereich>.js (erzeugt von tools/ton-umwandeln.ps1, HA_TON_KARTE).
   HA_TON.spiele(text, {langsam, ende, fehler}) → true, wenn eine Aufnahme gespielt wird; sonst false
   (dann spricht die Seite wie bisher mit der Gerätestimme). */
(function () {
  'use strict';
  function tonText(t) {
    return String(t).replace(/\[(?:m|f|n|p):([^\]]+)\]/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1')
      .replace(/[{}]/g, '').replace(/\s+/g, ' ').trim();
  }
  function cyrb53(str) {
    var h1 = 0xdeadbeef, h2 = 0x41c6ce57, i, ch;
    for (i = 0; i < str.length; i++) { ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507); h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507); h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return 4294967296 * (2097151 & h2) + (h1 >>> 0);
  }
  function schluessel(t) { return cyrb53(tonText(t)).toString(36); }

  var skript = document.currentScript, basis = skript ? skript.src.replace(/ton\.js(\?.*)?$/, '') : 'assets/';
  var da = {}, geladen = {}, audio = null;
  var d = new Date(), tag = '' + d.getFullYear() + (d.getMonth() + 1) + d.getDate();
  // Aufruf aus liste-<bereich>.js
  window.HA_TON_LISTE = function (bereich, s) { String(s || '').split(' ').forEach(function (k) { if (k) da[k] = 1; }); };
  // neue Listen: eine Datei pro Aufnahme, jede Zeile = Schlüssel, Datei-Nr., von, bis (1/100 s)
  window.HA_TON_KARTE = function (bereich, dateien, s) {
    var d = String(dateien || '').split(' ');
    String(s || '').split(';').forEach(function (x) { var p = x.split(','); if (p.length === 4 && d[+p[1]]) da[p[0]] = [d[+p[1]], +p[2] / 100, +p[3] / 100]; });
  };
  function laden(bereich) {
    if (!bereich || geladen[bereich]) return; geladen[bereich] = 1;
    var s = document.createElement('script'); s.src = basis + 'ton/liste-' + bereich + '.js?v=' + tag; s.async = true;
    (document.head || document.documentElement).appendChild(s);
  }
  var schlange = [];   // {schlange:true}: nacheinander abspielen (Gespräche), wie die Warteschlange der Gerätestimme
  function anhalten() {
    if (!audio) return;
    var a = audio; audio = null; a._weg = true; a.onended = a.onerror = null;
    try { a.pause(); } catch (e) {}
  }
  function stopp() { schlange = []; anhalten(); }
  function naechster() {
    var n = schlange.shift(); if (!n) return;
    var o = {}; for (var x in n[1]) o[x] = n[1][x]; o.schlange = false; o.weiter = true;
    if (!spiele(n[0], o)) { if (o.fehler) o.fehler(); naechster(); }
  }
  function spiele(t, o) {
    o = o || {};
    if (!t) return false;
    var k = schluessel(t);
    if (!da[k]) return false;
    if (o.schlange && audio) { schlange.push([t, o]); return true; }
    if (!o.weiter) schlange = [];
    anhalten();
    try { if (window.speechSynthesis && !o.weiter) window.speechSynthesis.cancel(); } catch (e) {}
    var v = da[k], stueck = v !== 1;
    var a = new Audio(stueck ? basis + 'ton/s/' + v[0] + '.mp3#t=' + v[1].toFixed(2) + ',' + v[2].toFixed(2) : basis + 'ton/' + k + '.m4a'), fertig = false, uhr = null;
    a.preload = 'auto';
    if (o.langsam) { a.playbackRate = 0.75; try { a.preservesPitch = true; } catch (e) {} }
    function ende() { if (uhr) clearInterval(uhr); if (fertig || a._weg) return; fertig = true; if (audio === a) audio = null; if (o.ende) o.ende(); naechster(); }
    function fehl() { if (uhr) clearInterval(uhr); if (fertig || a._weg) return; fertig = true; delete da[k]; if (audio === a) audio = null; if (o.fehler) o.fehler(); else if (o.ende) o.ende(); naechster(); }
    a.onended = ende; a.onerror = fehl;
    if (stueck) {
      // Ende der Zeile: der Browser hält bei #t=…,bis an (Ereignis pause); zur Sicherheit auch selbst prüfen
      a.onpause = function () { if (!a._weg && a.currentTime >= v[2] - 0.2) ende(); };
      a.onplaying = function () {
        if (a.currentTime < v[1] - 0.3 || a.currentTime > v[2]) { try { a.currentTime = v[1]; } catch (e) {} }
        if (!uhr) uhr = setInterval(function () { if (a._weg) { clearInterval(uhr); return; } if (a.currentTime >= v[2]) { try { a.pause(); } catch (e) {} ende(); } }, 40);
      };
    }
    audio = a;
    try { var p = a.play(); if (p && p.catch) p.catch(function (e) { if (a._weg) return; if (e && e.name === 'NotAllowedError') { ende(); return; } fehl(); }); }
    catch (e) { fehl(); }
    return true;
  }
  window.addEventListener('pagehide', stopp);
  window.HA_TON = { schluessel: schluessel, tonText: tonText, laden: laden, spiele: spiele, stopp: stopp, hat: function (t) { return !!da[schluessel(t)]; } };
})();
