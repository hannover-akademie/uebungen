/* Hannover Sprachakademie – Lernstand auf dem Gerät UND im Konto (Version 1, 07.12.2026)
   - Auf dem Gerät: wie bisher localStorage (schnell, auch ohne Internet).
   - Im Konto: Apps Script, Aktion „fortschritt“ (Blatt „Fortschritt“), damit nichts verloren geht
     (neues Handy, Browserdaten gelöscht, neue Domain).
   Ablauf: Seite lädt → Stand aus dem Konto holen → mit dem Gerät zusammenführen (immer das Beste von beiden)
   → Gerät aktualisieren → zurück ins Konto, wenn etwas Neues dabei ist. Danach alle 3 Minuten und beim Verlassen der Seite.
   Erst NACH erfolgreichem Laden wird gesendet: So überschreibt ein altes Gerät nie den Stand im Konto.
   Braucht: config.js (apiUrl, firebaseApiKey) und assets/konto.js (Anmeldung). */
(function () {
  'use strict';
  var CFG = window.HA_CONFIG || {};
  if (!CFG.apiUrl || !CFG.firebaseApiKey || !window.fetch || !window.JSON) return;
  var konto = lesen('ha_konto');
  if (!konto || !konto.uid || !konto.refreshToken || !konto.verified) return;

  var SCHLUESSEL = ['ha_ws_v1', 'ha_gr_v1', 'ha_tag_v1', 'ha_pr_v1', 'ha_ziel_v1', 'ha_plan_v1'];   // was gesichert wird (ha_pr_v1 = Prüfungstraining)
  var HASH = 'ha_sync_' + konto.uid;                        // Fingerabdruck des zuletzt gesicherten Stands
  var geladen = false, laeuft = false;

  function lesen(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function obj(v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
  function zahl(v) { v = Number(v); return isFinite(v) ? v : 0; }

  // ---------- Zusammenführen: immer das Bessere von beiden behalten ----------
  function maxMap(a, b) {   // { schluessel: Zahl } → größerer Wert
    var r = {}, k;
    a = obj(a); b = obj(b);
    for (k in a) if (a.hasOwnProperty(k)) r[k] = a[k];
    for (k in b) if (b.hasOwnProperty(k) && (r[k] == null || zahl(b[k]) > zahl(r[k]))) r[k] = b[k];
    return r;
  }
  var MISCHEN = {
    ha_ws_v1: function (a, b) {   // Wortschatz: Wort mit mehr Wiederholungen gewinnt; XP, Tage, Bestwerte = Maximum
      a = obj(a); b = obj(b);
      var r = {}, k, w = {}, wa = obj(a.w), wb = obj(b.w);
      for (k in a) if (a.hasOwnProperty(k)) r[k] = a[k];
      for (k in b) if (b.hasOwnProperty(k) && !(k in r)) r[k] = b[k];
      for (k in wa) if (wa.hasOwnProperty(k)) w[k] = wa[k];
      for (k in wb) if (wb.hasOwnProperty(k)) {
        var x = obj(w[k]), y = obj(wb[k]);
        if (!w[k] || zahl(y.n) > zahl(x.n) || (zahl(y.n) === zahl(x.n) && zahl(y.d) > zahl(x.d))) w[k] = wb[k];
      }
      r.w = w;
      r.xp = Math.max(zahl(a.xp), zahl(b.xp));
      r.tage = maxMap(a.tage, b.tage);
      r.best = maxMap(a.best, b.best);
      r.st = maxMap(a.st, b.st);   // Stationen des Lernwegs: bestes Ergebnis
      var p = {}, pa = obj(a.pruef), pb = obj(b.pruef);   // Kapitelprüfungen: besseres Ergebnis gewinnt
      for (k in pa) if (pa.hasOwnProperty(k)) p[k] = pa[k];
      for (k in pb) if (pb.hasOwnProperty(k) && (!p[k] || zahl(obj(pb[k]).best) > zahl(obj(p[k]).best))) p[k] = pb[k];
      if (Object.keys(p).length) r.pruef = p;
      if (a.ton != null) r.ton = a.ton;   // Einstellung des Geräts bleibt
      return r;
    },
    ha_gr_v1: function (a, b) {   // Grammatik: { modul: { übung: Prozent } } → Maximum
      a = obj(a); b = obj(b);
      var r = {}, k;
      for (k in a) if (a.hasOwnProperty(k)) r[k] = obj(a[k]);
      for (k in b) if (b.hasOwnProperty(k)) r[k] = maxMap(r[k], b[k]);
      return r;
    },
    ha_pr_v1: function (a, b) {   // Prüfungstraining: { teil: { best: Prozent, n: Versuche } } → Maximum
      a = obj(a); b = obj(b);
      var r = {}, k;
      for (k in a) if (a.hasOwnProperty(k)) r[k] = obj(a[k]);
      for (k in b) if (b.hasOwnProperty(k)) r[k] = maxMap(r[k], b[k]);
      return r;
    },
    ha_ziel_v1: function (a, b) {  // gewählte Prüfung + Termin: { ex, datum, t: Zeitstempel } → die neuere Wahl gilt
      a = obj(a); b = obj(b);
      return zahl(b.t) > zahl(a.t) ? b : a;
    },
    ha_plan_v1: function (a, b) {   // Lernplan: der neuere Plan gilt; beim selben Plan kommen die Häkchen von beiden Geräten zusammen
      a = obj(a); b = obj(b);
      if (zahl(a.neu) !== zahl(b.neu)) { if (!a.los !== !b.los) return a.los ? a : b; return zahl(b.neu) > zahl(a.neu) ? b : a; }
      var n = zahl(b.t) > zahl(a.t) ? b : a, r = {}, k;
      for (k in n) if (n.hasOwnProperty(k)) r[k] = n[k];
      r.done = maxMap(a.done, b.done); r.log = maxMap(a.log, b.log);
      return r;
    },
    ha_tag_v1: function (a, b) {  // Tagesaufgabe/Serie: { tage: {Datum: 1}, ch: {Datum: richtig+1} } → Maximum je Tag
      a = obj(a); b = obj(b);
      var r = {}, k;
      for (k in a) if (a.hasOwnProperty(k)) r[k] = a[k];
      for (k in b) if (b.hasOwnProperty(k)) {
        if (!(k in r)) r[k] = b[k];
        else if (typeof r[k] === 'object' && typeof b[k] === 'object') r[k] = maxMap(r[k], b[k]);
        else if (typeof r[k] === 'number' && typeof b[k] === 'number') r[k] = Math.max(r[k], b[k]);
      }
      return r;
    }
  };

  function geraetStand() {
    var d = {};
    SCHLUESSEL.forEach(function (k) { var v = lesen(k); if (v != null) d[k] = v; });
    return d;
  }
  function fingerabdruck(s) {   // kurzer Hash (FNV-1a), nur zum Vergleichen
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h * 16777619) >>> 0; }
    return s.length + '-' + h.toString(36);
  }

  // ---------- Packen (gzip + base64), sonst JSON ----------
  function b64(u8) {
    var s = '';
    for (var i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
    return btoa(s);
  }
  function unb64(t) { var s = atob(t), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
  function packen(o) {
    var s = JSON.stringify(o);
    if (!window.CompressionStream || !window.Response || !window.Blob) return Promise.resolve('j:' + s);
    try {
      var st = new Blob([s]).stream().pipeThrough(new CompressionStream('gzip'));
      return new Response(st).arrayBuffer().then(function (b) { return 'z:' + b64(new Uint8Array(b)); }, function () { return 'j:' + s; });
    } catch (e) { return Promise.resolve('j:' + s); }
  }
  function auspacken(t) {
    t = String(t || '');
    if (!t) return Promise.resolve({});
    if (t.slice(0, 2) === 'j:') return Promise.resolve(JSON.parse(t.slice(2)));
    if (t.slice(0, 2) !== 'z:' || !window.DecompressionStream) return Promise.reject(new Error('FORMAT'));
    var st = new Blob([unb64(t.slice(2))]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Response(st).text().then(function (s) { return JSON.parse(s); });
  }

  // ---------- Anmeldung (frisches ID-Token, 50 Minuten gemerkt) ----------
  function token() {
    var t = null;
    try { t = JSON.parse(sessionStorage.getItem('ha_tok') || 'null'); } catch (e) {}
    if (t && t.uid === konto.uid && t.bis > Date.now()) return Promise.resolve(t.id);
    return fetch('https://securetoken.googleapis.com/v1/token?key=' + encodeURIComponent(CFG.firebaseApiKey), {
      method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(konto.refreshToken)
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j.id_token) throw new Error('TOKEN');
      if (j.refresh_token && j.refresh_token !== konto.refreshToken) {
        var k = lesen('ha_konto');
        if (k && k.uid === konto.uid) { k.refreshToken = j.refresh_token; konto.refreshToken = j.refresh_token; try { localStorage.setItem('ha_konto', JSON.stringify(k)); } catch (e) {} }
      }
      try { sessionStorage.setItem('ha_tok', JSON.stringify({ uid: konto.uid, id: j.id_token, bis: Date.now() + 50 * 60000 })); } catch (e) {}
      return j.id_token;
    });
  }
  function server(body, keepalive) {
    var opt = { method: 'POST', body: JSON.stringify(body) };
    if (keepalive) opt.keepalive = true;
    return fetch(CFG.apiUrl, opt).then(function (r) { return r.json(); });
  }

  // ---------- Senden ----------
  function senden(keepalive) {
    if (!geladen || laeuft) return Promise.resolve(false);
    var d = geraetStand(), s = JSON.stringify(d);
    if (s === '{}' || fingerabdruck(s) === localStorage.getItem(HASH)) return Promise.resolve(false);
    laeuft = true;
    return packen({ v: 1, d: d }).then(function (p) {
      if (keepalive && p.length > 60000) keepalive = false;   // Browser-Grenze für keepalive
      return token().then(function (tok) { return server({ action: 'fortschritt', idToken: tok, daten: p }, keepalive); });
    }).then(function (j) {
      if (j && j.ok) { try { localStorage.setItem(HASH, fingerabdruck(s)); } catch (e) {} return true; }
      return false;
    }).catch(function () { return false; }).then(function (x) { laeuft = false; return x; });
  }

  // ---------- Laden + Zusammenführen ----------
  function laden() {
    return token().then(function (tok) { return server({ action: 'fortschritt', idToken: tok }); }).then(function (j) {
      if (!j || !j.ok) throw new Error((j && j.fehler) || 'SERVER');
      return auspacken(j.daten);
    }).then(function (paket) {
      var konto_d = obj(obj(paket).d), geraet = geraetStand(), neu = {}, geaendert = false;
      SCHLUESSEL.forEach(function (k) {
        var a = geraet[k], b = konto_d[k];
        if (a == null && b == null) return;
        var m = a == null ? b : b == null ? a : MISCHEN[k](a, b);
        neu[k] = m;
        if (JSON.stringify(m) !== JSON.stringify(a)) {
          geaendert = true;
          try { localStorage.setItem(k, JSON.stringify(m)); } catch (e) {}
        }
      });
      // Stand im Konto merken: Ist das Gerät nicht neuer, muss nichts gesendet werden
      if (JSON.stringify(neu) === JSON.stringify(konto_d)) { try { localStorage.setItem(HASH, fingerabdruck(JSON.stringify(geraetStand()))); } catch (e) {} }
      geladen = true;
      window.HA_SYNC.stand = 'ok';
      if (geaendert) melden();
      return senden(false);
    }).catch(function (e) { window.HA_SYNC.stand = 'fehler'; window.HA_SYNC.fehler = String(e && e.message || e); });
  }

  // Neuer Stand aus dem Konto: Seiten, die den Lernstand schon im Speicher haben, einmal neu laden
  function melden() {
    try { window.dispatchEvent(new CustomEvent('ha-sync', { detail: { neu: true } })); } catch (e) {}
    if (window.HA_SYNC_NEU_LADEN === false) return;
    if (/wortschatz\.html|grammatik\.html/.test(location.pathname) && !sessionStorage.getItem('ha_sync_neu')) {
      try { sessionStorage.setItem('ha_sync_neu', '1'); } catch (e) {}
      location.reload();
    }
  }

  window.HA_SYNC = { stand: 'laedt', jetzt: function () { return senden(false); }, token: token, _t: { mischen: MISCHEN, packen: packen, auspacken: auspacken } };
  function start() {
    laden();
    setInterval(function () { if (!document.hidden) senden(false); }, 3 * 60000);
    document.addEventListener('visibilitychange', function () { if (document.hidden) senden(true); });
    window.addEventListener('pagehide', function () { senden(true); });
  }
  if (document.readyState === 'complete') setTimeout(start, 300);
  else window.addEventListener('load', function () { setTimeout(start, 300); });
})();
