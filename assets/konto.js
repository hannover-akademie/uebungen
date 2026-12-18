/* Hannover Sprachakademie – Anmeldung (Tür + Konto-Knopf)
   Wird im <head> JEDER Seite geladen (außer konto.html und datenschutz.html).
   - Ohne bestätigte Anmeldung → sofort zu konto.html?weiter=<diese Seite>.
   - Danach: Knopf „Mein Konto“ (Name) oben rechts in der Kopfzeile.
   Passwörter sieht die Website nie: Anmeldung über Google Firebase (siehe assets/konto-seite.js). */
(function () {
  'use strict';
  // Schutz gegen Clickjacking: keine Seite der Akademie in einer fremden Seite (iframe) anzeigen.
  if (window.top !== window.self) { document.documentElement.style.display = 'none'; try { window.top.location.replace(window.self.location.href); } catch (e) {} return; }
  var SCHLUESSEL = 'ha_konto';
  var k = null;
  try { k = JSON.parse(localStorage.getItem(SCHLUESSEL) || 'null'); } catch (e) { k = null; }
  var ok = !!(k && k.uid && k.refreshToken && k.verified);
  // Seiten, die Gäste ohne Anmeldung öffnen dürfen (Einstufungstest: Ergebnis erst nach Anmeldung, siehe einstufung.js)
  var OFFEN = { 'einstufung.html': 1 };
  var datei = location.pathname.split('/').pop() || 'index.html';
  if (!ok) {
    var seite = datei + location.search + location.hash;
    if (OFFEN[datei]) {
      window.HA_GAST = true;
      var gast = function () {
        var bar = document.querySelector('header.topbar');
        if (!bar || bar.querySelector('.konto-knopf')) return;
        var a = document.createElement('a');
        a.className = 'konto-knopf'; a.href = 'konto.html?weiter=' + encodeURIComponent(seite);
        a.title = 'Anmelden · تسجيل الدخول';
        var ic = document.createElement('span'); ic.className = 'konto-ic'; ic.textContent = '👤';
        var t = document.createElement('span'); t.className = 'konto-t'; t.textContent = 'تسجيل الدخول';
        a.appendChild(ic); a.appendChild(t); bar.appendChild(a);
      };
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', gast); else gast();
      return;
    }
    location.replace('konto.html?weiter=' + encodeURIComponent(seite));
    return;
  }
  window.HA_KONTO = { uid: k.uid, email: k.email, name: k.name || '' };
  function knopf() {
    var bar = document.querySelector('header.topbar');
    if (!bar || bar.querySelector('.konto-knopf')) return;
    var a = document.createElement('a');
    a.className = 'konto-knopf'; a.href = 'konto.html';
    a.title = 'Mein Konto · حسابي';
    var vorname = (k.name || k.email || '').split(/\s+/)[0];
    var ic = document.createElement('span'); ic.className = 'konto-ic'; ic.textContent = '👤';
    var t = document.createElement('span'); t.className = 'konto-t'; t.textContent = vorname;
    a.appendChild(ic); a.appendChild(t);
    bar.appendChild(a);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', knopf); else knopf();
})();
