/* Hannover Sprachakademie – Live-Quiz: Verbindung zur Firebase Realtime Database (REST + Server-Sent Events).
   Anonyme Anmeldung je Browser-Tab (sessionStorage). Keine Bibliothek nötig.
   window.HA_LIVE: get/put/patch/del(pfad[, daten]) · strom(pfad, rueckruf) · uid() · ZEIT (Serverzeit) */
(function () {
  'use strict';
  var CFG = window.HA_CONFIG || {};
  var DB = CFG.liveDb, KEY = CFG.firebaseApiKey, SK = 'ha_live_auth';
  var A = {};
  try { A = JSON.parse(sessionStorage.getItem(SK) || '{}') || {}; } catch (x) { A = {}; }
  function merken() { try { sessionStorage.setItem(SK, JSON.stringify(A)); } catch (x) {} }
  function json(r) { return r.json().catch(function () { return {}; }); }

  function neu() {
    return fetch('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=' + encodeURIComponent(KEY), {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ returnSecureToken: true })
    }).then(json).then(function (j) {
      if (!j.idToken) throw new Error('AUTH');
      A = { uid: j.localId, token: j.idToken, refresh: j.refreshToken, ablauf: Date.now() + Number(j.expiresIn) * 1000 };
      merken(); return A;
    });
  }
  var laufend = null;
  function anmelden() {
    if (A.token && Date.now() < A.ablauf - 120000) return Promise.resolve(A);
    if (laufend) return laufend;
    if (!A.refresh) laufend = neu();
    else laufend = fetch('https://securetoken.googleapis.com/v1/token?key=' + encodeURIComponent(KEY), {
      method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(A.refresh)
    }).then(json).then(function (j) {
      if (!j.id_token) { A = {}; return neu(); }
      A = { uid: j.user_id, token: j.id_token, refresh: j.refresh_token, ablauf: Date.now() + Number(j.expires_in) * 1000 };
      merken(); return A;
    });
    laufend.then(function () { laufend = null; }, function () { laufend = null; });
    return laufend;
  }

  function anfrage(methode, pfad, daten) {
    return anmelden().then(function (a) {
      var o = { method: methode };
      if (daten !== undefined) o.body = JSON.stringify(daten);
      return fetch(DB + '/' + pfad + '.json?auth=' + encodeURIComponent(a.token), o).then(function (r) {
        return json(r).then(function (j) {
          if (!r.ok) { var e = new Error(r.status === 401 ? 'VERWEIGERT' : 'NETZ'); e.status = r.status; throw e; }
          return j;
        });
      });
    });
  }

  // Live-Stream eines Pfades: rueckruf(daten) bei jeder Änderung. Rückgabe { stop() }.
  function strom(pfad, rueckruf) {
    var baum = null, es = null, aus = false, uhr;
    function setzen(p, d) {
      var t = p.split('/').filter(Boolean);
      if (!t.length) { baum = d; return; }
      if (baum === null || typeof baum !== 'object') baum = {};
      var o = baum;
      for (var i = 0; i < t.length - 1; i++) { if (o[t[i]] === null || typeof o[t[i]] !== 'object') o[t[i]] = {}; o = o[t[i]]; }
      if (d === null) delete o[t[t.length - 1]]; else o[t[t.length - 1]] = d;
    }
    function start() {
      anmelden().then(function (a) {
        if (aus) return;
        es = new EventSource(DB + '/' + pfad + '.json?auth=' + encodeURIComponent(a.token));
        es.addEventListener('put', function (e) { var j = JSON.parse(e.data); setzen(j.path, j.data); rueckruf(baum); });
        es.addEventListener('patch', function (e) {
          var j = JSON.parse(e.data), b = j.path === '/' ? '' : j.path;
          for (var k in j.data) if (Object.prototype.hasOwnProperty.call(j.data, k)) setzen(b + '/' + k, j.data[k]);
          rueckruf(baum);
        });
        es.addEventListener('auth_revoked', neustart);
        es.addEventListener('cancel', function () { rueckruf(baum, 'VERWEIGERT'); });
        es.onerror = function () { if (es && es.readyState === 2) neustart(); };
      }, function () { if (!aus) setTimeout(start, 3000); });
    }
    function neustart() { if (es) es.close(); es = null; if (!aus) setTimeout(start, 1000); }
    uhr = setInterval(function () { if (A.ablauf && Date.now() > A.ablauf - 180000) neustart(); }, 60000);
    start();
    return { stop: function () { aus = true; clearInterval(uhr); if (es) es.close(); } };
  }

  window.HA_LIVE = {
    bereit: !!(DB && KEY && window.fetch && window.EventSource),
    anmelden: anmelden,
    uid: function () { return A.uid || ''; },
    get: function (p) { return anfrage('GET', p); },
    put: function (p, d) { return anfrage('PUT', p, d); },
    patch: function (p, d) { return anfrage('PATCH', p, d); },
    del: function (p) { return anfrage('DELETE', p); },
    strom: strom,
    ZEIT: { '.sv': 'timestamp' },
    FARBEN: [['▲', 'rot'], ['◆', 'blau'], ['●', 'gelb'], ['■', 'gruen']]
  };
})();
