/* Hannover Sprachakademie – Service Worker, Version 4, 09.12.2026
   Dieser SW meldet sich selbst ab: Chrome löst für cross-origin POST-Anfragen
   (Google Apps Script) einen CORS-Preflight (OPTIONS) aus, sobald ein SW registriert ist –
   auch ohne fetch-Listener. Google beantwortet OPTIONS nicht mit CORS-Headern → Fehler.
   Lösung: SW komplett abmelden → kein Preflight → Server-Aufrufe funktionieren wieder.
   PWA-Offline-Modus ist damit deaktiviert. Neue Version: VERSION ändern. */
var VERSION = 'ha-app-4';

self.addEventListener('install', function (e) {
  e.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', function (e) {
  e.waitUntil(
    self.registration.unregister()
      .then(function () { return caches.keys(); })
      .then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); })
      .then(function () { return self.clients.claim(); })
  );
});
