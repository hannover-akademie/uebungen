/* Hannover Sprachakademie – Service Worker (App / PWA), Version 3, 09.12.2026
   Kein fetch-Event-Listener: Chrome löst sonst für cross-origin POST-Anfragen (Google Apps Script)
   einen CORS-Preflight (OPTIONS) aus, den Google nicht mit CORS-Headern beantwortet.
   Ohne fetch-Listener gehen alle Anfragen direkt ans Netz – Apps Script und alle anderen
   Server-Aufrufe funktionieren wieder korrekt.
   Neue Version: VERSION ändern → alte Speicher werden beim Aktivieren gelöscht. */
var VERSION = 'ha-app-3';

self.addEventListener('install', function (e) {
  e.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
