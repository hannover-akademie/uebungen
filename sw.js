/* Hannover Sprachakademie – Service Worker (App / PWA), Version 2, 09.12.2026
   Regel: IMMER zuerst das Netz (neue Versionen sofort sichtbar), der Speicher nur, wenn kein Internet da ist.
   - Nur eigene GET-Anfragen (gleiche Herkunft). Anmeldung, Apps Script, Google Fonts usw. laufen am Service Worker vorbei.
   - data/k/ (verschlüsselte Lösungen, nur für den Server) wird nie gespeichert.
   - Ohne Internet: zuletzt besuchte Seiten aus dem Speicher, sonst offline.html.
   Neue Version: VERSION ändern → alte Speicher werden beim Aktivieren gelöscht. */
var VERSION = 'ha-app-2';
var MAX = 400;   // höchstens so viele Dateien im Speicher
var KERN = ['offline.html', 'assets/style.css', 'assets/logo.png', 'assets/app/icon-192.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(KERN); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function kuerzen(c) {
  c.keys().then(function (ks) { if (ks.length > MAX) for (var i = 0; i < ks.length - MAX; i++) c.delete(ks[i]); });
}
self.addEventListener('fetch', function (e) {
  var req = e.request;
  // Nicht-GET (POST, …) und Cross-Origin-Anfragen (Apps Script, Firebase, Fonts) explizit durchleiten,
  // damit Chrome kein CORS-Preflight auslöst, das Google Apps Script nicht beantwortet.
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) {
    e.respondWith(fetch(req).catch(function () { return Response.error(); }));
    return;
  }
  var url = new URL(req.url);
  if (/\/data\/k\//.test(url.pathname) || /\/sw\.js$/.test(url.pathname)) return;
  e.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok && res.type === 'basic') {
        var kopie = res.clone();
        caches.open(VERSION).then(function (c) { c.put(req, kopie).then(function () { kuerzen(c); }); });
      }
      return res;
    }).catch(function () {
      return caches.match(req).then(function (r) {
        if (r) return r;
        if (req.mode === 'navigate') return caches.match(req, { ignoreSearch: true }).then(function (r2) { return r2 || caches.match('offline.html'); });
        return Response.error();
      });
    })
  );
});
