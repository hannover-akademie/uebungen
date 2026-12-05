/* Hannover Sprachakademie – Zertifikat anzeigen (zertifikat.html?nr=…) und Echtheit prüfen (pruefen.html?nr=…)
   Die Daten kommen IMMER vom Server (Blatt „Zertifikate“, Aktion „pruefen“) – nie aus der Adresse.
   Öffentlich (ohne Anmeldung), damit jeder ein Zertifikat per QR-Code prüfen kann. */
(function () {
  'use strict';
  var CFG = window.HA_CONFIG || {};
  var ZCFG = CFG.zertifikat || {};
  var BASIS = 'https://hannover-akademie.github.io/uebungen/';
  var app = document.getElementById('app');
  var modus = document.body.getAttribute('data-modus') || 'zertifikat';
  var qs = new URLSearchParams(location.search);
  var NR = String(qs.get('nr') || '').toUpperCase().replace(/\s+/g, '');
  var FORM = /^HSA-(A1|A2|B1|B2|C1|C2)-[A-Z0-9]{4}-[A-Z0-9]{4}$/;

  var GER = {
    A1: 'Elementare Sprachverwendung', A2: 'Elementare Sprachverwendung',
    B1: 'Selbstständige Sprachverwendung', B2: 'Selbstständige Sprachverwendung',
    C1: 'Kompetente Sprachverwendung', C2: 'Kompetente Sprachverwendung'
  };
  var LEHRWERK = { A1: 'Netzwerk neu A1', A2: 'Netzwerk neu A2', B1: 'Netzwerk neu B1', B2: 'Aspekte neu B2', C1: 'Aspekte neu C1' };

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function leeren() { while (app.firstChild) app.removeChild(app.firstChild); }

  function laden(nr) {
    if (!CFG.apiUrl) return Promise.resolve({ ok: false });
    return fetch(CFG.apiUrl, { method: 'POST', body: JSON.stringify({ action: 'pruefen', nr: nr }) })
      .then(function (r) { return r.json(); }).catch(function () { return { ok: false, fehler: 'NETZ' }; });
  }

  // QR-Code als SVG (Bibliothek qrcode-generator, MIT) – ohne innerHTML
  function qrSvg(text, groesse) {
    var q = qrcode(0, 'M'); q.addData(text); q.make();
    var n = q.getModuleCount(), rand = 2, ges = n + rand * 2, NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + ges + ' ' + ges); svg.setAttribute('width', groesse); svg.setAttribute('height', groesse);
    svg.setAttribute('shape-rendering', 'crispEdges'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'QR-Code');
    var bg = document.createElementNS(NS, 'rect'); bg.setAttribute('width', ges); bg.setAttribute('height', ges); bg.setAttribute('fill', '#fff'); svg.appendChild(bg);
    var d = '';
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (q.isDark(r, c)) d += 'M' + (c + rand) + ' ' + (r + rand) + 'h1v1h-1z';
    var p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('fill', '#12355b'); svg.appendChild(p);
    return svg;
  }

  function meldung(icon, de, ar, art) {
    var c = el('section', 'card zp-ergebnis ' + (art || ''));
    add(c, el('div', 'zp-icon', icon), el('h2', null, de), el('p', 'ar', ar));
    return c;
  }

  // ------------------------------------------------------------ Zertifikat
  function zertifikat(z) {
    leeren();
    document.title = 'Zertifikat ' + z.niveau + ' – ' + z.name + ' | Hannover Sprachakademie';
    var leiste = el('div', 'zt-leiste');
    var druck = el('button', 'btn gold', '🖨️ Als PDF speichern / drucken · حفظ PDF أو طباعة'); druck.type = 'button';
    druck.onclick = function () { window.print(); };
    var tipp = el('p', 'ar zt-tipp', 'لحفظ الشهادة PDF: اضغط الزر، ثم اختر «Als PDF speichern» أو «Microsoft Print to PDF»، والاتجاه «Querformat» (أفقي).');
    var zu = el('a', 'btn ghost', '← Mein Konto · حسابي'); zu.href = 'konto.html';
    add(leiste, druck, zu); app.appendChild(leiste); app.appendChild(tipp);

    var huelle = el('div', 'zt-huelle'), b = el('article', 'zt');
    huelle.appendChild(b);
    var rahmen = el('div', 'zt-rahmen'); b.appendChild(rahmen);
    var wz = el('img', 'zt-wasser'); wz.src = 'assets/logo.png'; wz.alt = ''; b.appendChild(wz);

    var kopf = el('header', 'zt-kopf');
    var logo = el('img', 'zt-logo'); logo.src = 'assets/logo.png'; logo.alt = 'Logo Hannover Sprachakademie';
    add(kopf, logo, add(el('div', 'zt-akad'), el('strong', null, 'Hannover Sprachakademie'), el('span', null, 'Deutsch als Fremdsprache')));
    b.appendChild(kopf);
    b.appendChild(el('div', 'zt-flagge'));

    b.appendChild(el('h1', 'zt-titel', 'Zertifikat'));
    b.appendChild(el('p', 'zt-unter', 'Deutsch · Niveau ' + z.niveau));
    b.appendChild(el('p', 'zt-text', 'Hiermit wird bescheinigt, dass'));
    b.appendChild(el('p', 'zt-name', z.name));
    var lw = LEHRWERK[z.niveau];
    b.appendChild(el('p', 'zt-text', 'den Deutschkurs auf dem Niveau ' + z.niveau + ' des Gemeinsamen Europäischen Referenzrahmens für Sprachen (GER) – ' +
      (GER[z.niveau] || '') + ' –' + (lw ? ' mit dem Lehrwerk „' + lw + '“' : '') + ' erfolgreich abgeschlossen hat.'));
    var pr = el('p', 'zt-praedikat'); pr.appendChild(document.createTextNode('Gesamtergebnis: ')); pr.appendChild(el('b', null, z.praedikat));
    b.appendChild(pr);

    var fuss = el('footer', 'zt-fuss');
    add(fuss,
      add(el('div', 'zt-feld'), el('span', 'zt-wert', z.datum), el('span', 'zt-linie'), el('span', 'zt-label', 'Datum der Ausstellung')),
      add(el('div', 'zt-feld zt-sig'), el('span', 'zt-wert zt-sig-platz', ' '), el('span', 'zt-linie'),
        ZCFG.unterschrift ? el('span', 'zt-sig-name', ZCFG.unterschrift) : null, el('span', 'zt-label', ZCFG.funktion || 'Kursleitung')),
      add(el('div', 'zt-qr'), qrSvg(BASIS + 'pruefen.html?nr=' + z.nr, 104),
        add(el('div', 'zt-qr-t'), el('span', null, 'Zertifikats-Nr.'), el('b', null, z.nr), el('span', null, 'Echtheit prüfen:'), el('span', null, 'hannover-akademie.github.io/uebungen/pruefen.html')))
    );
    b.appendChild(fuss);
    b.appendChild(el('p', 'zt-hinweis', 'Dieses Zertifikat bescheinigt den erfolgreichen Abschluss eines Kurses der Hannover Sprachakademie. ' +
      'Es ist kein Zertifikat einer offiziellen Prüfungsinstitution (z. B. Goethe-Institut, telc, ÖSD).'));
    app.appendChild(huelle);

    function skalieren() {
      var w = huelle.clientWidth, s = Math.min(1, w / 1123);
      b.style.transform = 'scale(' + s + ')'; huelle.style.height = Math.ceil(794 * s) + 'px';
    }
    window.addEventListener('resize', skalieren); skalieren();
  }

  // ------------------------------------------------------------ Echtheit prüfen
  function pruefSeite() {
    leeren();
    app.appendChild(add(el('section', 'k-hero'), el('h1', null, 'Zertifikat prüfen'), el('p', 'ar', 'التحقّق من صحّة شهادة صادرة عن أكاديمية هانوفر للغات')));
    var f = el('form', 'card zp-form'); f.noValidate = true;
    var lab = el('label', 'kf'); var lt = el('span', 'kf-t'); lt.appendChild(el('b', null, 'Zertifikats-Nummer')); lt.appendChild(el('small', 'ar', 'رقم الشهادة'));
    var i = el('input'); i.type = 'text'; i.dir = 'ltr'; i.placeholder = 'HSA-B1-XXXX-XXXX'; i.maxLength = 20; i.value = NR; i.autocomplete = 'off';
    add(lab, lt, i); f.appendChild(lab);
    var b = el('button', 'btn', 'Prüfen · تحقّق'); b.type = 'submit'; f.appendChild(b);
    app.appendChild(f);
    var erg = el('div'); app.appendChild(erg);
    f.onsubmit = function (e) {
      e.preventDefault();
      var nr = i.value.toUpperCase().replace(/\s+/g, '');
      while (erg.firstChild) erg.removeChild(erg.firstChild);
      if (!FORM.test(nr)) { erg.appendChild(meldung('❓', 'Ungültiges Format', 'صيغة الرقم غير صحيحة. مثال: HSA-B1-ABCD-2345', 'warn')); return; }
      b.disabled = true; erg.appendChild(el('p', 'k-laden', 'Prüfen … · جارٍ التحقّق …'));
      laden(nr).then(function (s) {
        b.disabled = false;
        while (erg.firstChild) erg.removeChild(erg.firstChild);
        try { history.replaceState(null, '', 'pruefen.html?nr=' + nr); } catch (x) {}
        if (!s || !s.ok) { erg.appendChild(meldung('⚠️', 'Prüfung zurzeit nicht möglich', 'تعذّر التحقّق الآن. حاول مرة أخرى لاحقًا.', 'warn')); return; }
        if (!s.gefunden) { erg.appendChild(meldung('❌', 'Kein Zertifikat mit dieser Nummer gefunden', 'لا توجد شهادة بهذا الرقم. قد تكون الشهادة مزوّرة.', 'bad')); return; }
        if (!s.gueltig) { erg.appendChild(meldung('⛔', 'Dieses Zertifikat ist ungültig (widerrufen)', 'هذه الشهادة لم تعد صالحة.', 'bad')); return; }
        var c = meldung('✅', 'Echtes Zertifikat der Hannover Sprachakademie', 'هذه شهادة صحيحة صادرة عن أكاديمية هانوفر للغات.', 'ok');
        var dl = el('dl', 'zp-daten');
        [['Name', s.name], ['Niveau', s.niveau + (LEHRWERK[s.niveau] ? ' (' + LEHRWERK[s.niveau] + ')' : '')], ['Gesamtergebnis', s.praedikat], ['Ausgestellt am', s.datum], ['Nummer', s.nr]]
          .forEach(function (z) { add(dl, el('dt', null, z[0]), el('dd', null, z[1])); });
        c.appendChild(dl);
        var a = el('a', 'btn ghost', 'Zertifikat ansehen · عرض الشهادة'); a.href = 'zertifikat.html?nr=' + encodeURIComponent(s.nr);
        c.appendChild(a);
        erg.appendChild(c);
      });
    };
    if (NR) f.onsubmit({ preventDefault: function () {} });
  }

  if (modus === 'pruefen') { pruefSeite(); return; }
  if (!FORM.test(NR)) { leeren(); app.appendChild(meldung('❓', 'Keine gültige Zertifikats-Nummer', 'رقم الشهادة غير صحيح.', 'warn')); return; }
  laden(NR).then(function (s) {
    if (!s || !s.ok) { leeren(); app.appendChild(meldung('⚠️', 'Zertifikat zurzeit nicht abrufbar', 'تعذّر تحميل الشهادة الآن. حاول لاحقًا.', 'warn')); return; }
    if (!s.gefunden || !s.gueltig) { leeren(); app.appendChild(meldung('❌', 'Zertifikat nicht gefunden oder ungültig', 'الشهادة غير موجودة أو لم تعد صالحة.', 'bad')); return; }
    zertifikat(s);
  });
})();
