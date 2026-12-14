/* Hannover Sprachakademie – Prüfungsseite (pruefungen.html): Weg zur Prüfung, Prüfungsmappen, Umschlag (Version 2, 14.12.2026)
   Fortschritt: localStorage ha_pr_v1 (schreibt pruefung.js). Prüfung + Termin: ha_ziel_v1 { ex, datum, t } (beides sichert sync.js im Konto).
   Neue Prüfung fertig? Eintrag in EX ergänzen (p = Präfix der Fortschritts-Schlüssel, n = Zahl der Modelle, ids = Teile wie in P.voll)
   und den Text „In Vorbereitung“ (BALD) anpassen. CSP: keine style-Attribute im HTML, Werte laufen über data-v (siehe setze). */
(function () {
'use strict';
const $ = s => document.querySelector(s);
const nurDe = !!(window.HA_SPRACHE && HA_SPRACHE.nurDe);
const T = (ar, de) => nurDe ? de : ar;
const ORD = ['lesen', 'hoeren', 'schreiben', 'sprechen'];
const NAME = { lesen: T('القراءة', 'Lesen'), hoeren: T('الاستماع', 'Hören'), schreiben: T('الكتابة', 'Schreiben'), sprechen: T('المحادثة', 'Sprechen') };
const VON = T('من', 'von');
const IC = {
  lesen: '<path d="M3 5c4-1.5 7-1 9 1 2-2 5-2.5 9-1v14c-4-1.5-7-1-9 1-2-2-5-2.5-9-1zM12 6v14"/>',
  hoeren: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
  schreiben: '<path d="M4 20l1-5L16 4l4 4L9 19zM13 7l4 4"/>',
  sprechen: '<path d="M4 5h16v11h-9l-5 4v-4H4zM8 9h8M8 12h5"/>',
  ok: '<path d="M5 12l5 5 9-11"/>'
};
const ic = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;

const EX = [
  { id: 'telc', p: 'telc-b1', wer: 'telc', lv: ['B1'], name: 'telc Deutsch B1', f: '#0f6ea8', d: '#0a4f7a', n: 4, min: [90, 30, 30, 15], url: 'pruefung-b1-telc.html',
    ids: [['l1', 'l2', 'l3', 'sb1', 'sb2'], ['h1', 'h2', 'h3'], ['s1'], ['sp1', 'sp2', 'sp3']], blatt: ['Leseverstehen, Teil 1', 'Welche Überschrift passt zu welchem Text?'] },
  { id: 'goe1', p: 'b1', wer: 'Goethe / ÖSD', lv: ['B1'], name: 'Goethe-/ÖSD-Zertifikat B1', f: '#1f7a4d', d: '#145636', n: 4, min: [65, 40, 60, 15], url: 'pruefung.html',
    ids: [['l1', 'l2', 'l3', 'l4', 'l5'], ['h1', 'h2', 'h3', 'h4'], ['s1', 's2', 's3'], ['sp1', 'sp2', 'sp3']], blatt: ['Schreiben, Aufgabe 1', 'Schreiben Sie eine E-Mail (circa 80 Wörter).'] },
  { id: 'dtz', p: 'dtz-b1', wer: 'DTZ', lv: ['A2', 'B1'], name: 'Deutsch-Test für Zuwanderer', f: '#a3561a', d: '#763c0f', n: 3, min: [45, 25, 30, 16], url: 'pruefung-b1-dtz.html',
    ids: [['l1', 'l2', 'l3', 'l4', 'l5'], ['h1', 'h2', 'h3', 'h4'], ['s1'], ['sp1', 'sp2', 'sp3']], blatt: ['Sprechen, Teil 3', 'Planen Sie etwas gemeinsam.'] },
  { id: 'goe2', p: 'goethe-b2', wer: 'Goethe', lv: ['B2'], name: 'Goethe-Zertifikat B2', f: '#1f7a4d', d: '#145636', n: 4, min: [65, 40, 75, 15], url: 'pruefung-b2-goethe.html',
    ids: [['l1', 'l2', 'l3', 'l4', 'l5'], ['h1', 'h2', 'h3', 'h4'], ['s1', 's2'], ['sp1', 'sp2']], blatt: ['Sprechen, Teil 1', 'Halten Sie einen kurzen Vortrag.'] },
  { id: 'oesd', p: 'oesd-b2', wer: 'ÖSD', lv: ['B2'], name: 'ÖSD Zertifikat B2', f: '#b3202c', d: '#80141d', n: 2, min: [90, 30, 90, 15], url: 'pruefung-b2-oesd.html',
    ids: [['l1', 'l2', 'l3', 'l4'], ['h1', 'h2'], ['s1', 's2'], ['sp1', 'sp2', 'sp3']], blatt: ['Hören, Aufgabe 1', 'Sie hören ein Interview.'] }
];
const BALD = T('امتحانات <bdi>A1</bdi> و<bdi>C1</bdi>، وبقية امتحانات <bdi>A2</bdi>، وامتحان <bdi>telc B2</bdi>.', 'A1 und C1, weitere Prüfungen für A2 und telc Deutsch B2.');
const ARTEN = [
  ['Goethe', T('امتحانات معهد جوته، معترف بها دوليًّا وتُعقد في مصر وألمانيا. من <bdi>B1</bdi> فما فوق يمكن أداء كل وحدة (<bdi>Modul</bdi>) وحدها.', 'Prüfungen des Goethe-Instituts, international anerkannt, in Ägypten und Deutschland möglich. Ab B1 kann man jedes Modul einzeln ablegen.')],
  ['telc', T('امتحانات <bdi>telc</bdi> منتشرة جدًّا في ألمانيا في المدارس الخاصة ومراكز تعليم الكبار، ويقبلها كثير من الجهات للعمل والإقامة.', 'In Deutschland sehr verbreitet, z. B. an Volkshochschulen und privaten Sprachschulen. Viele Stellen akzeptieren telc für Arbeit und Aufenthalt.')],
  ['ÖSD', T('الشهادة النمساوية للغة الألمانية، معترف بها في النمسا وألمانيا وسويسرا. امتحان <bdi>B1</bdi> مشترك مع معهد جوته.', 'Das österreichische Sprachdiplom, anerkannt in Österreich, Deutschland und der Schweiz. Die Prüfung B1 ist dieselbe wie beim Goethe-Institut.')],
  ['DTZ', T('اختبار الألمانية للمهاجرين في نهاية دورة الاندماج في ألمانيا. امتحان واحد نتيجته <bdi>A2</bdi> أو <bdi>B1</bdi> حسب أدائك.', 'Der Deutsch-Test für Zuwanderer am Ende des Integrationskurses. Eine Prüfung, das Ergebnis ist A2 oder B1.')]
];

// ---------- Speicher ----------
const lesen = k => { try { const o = JSON.parse(localStorage.getItem(k) || '{}'); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } };
const pad = n => String(n).padStart(2, '0'), iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const heute = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
let pr = {}, wahl = {}, ex = EX[0], datum = '', filter = '', offen = '', timer = [];

// Ein Modell zählt, wenn die ganze Prüfung mit Zeit ODER alle Teile einzeln gemacht wurden
const eintrag = k => { const x = pr[k]; return x && typeof x === 'object' ? x : null; };
const voll = (x, i, n) => { const e = eintrag(`${x.p}-voll-${ORD[i]}-${n}`); return e && (e.best == null || e.best > 0) ? e : null; };
const fertig = (x, i, n) => !!voll(x, i, n) || x.ids[i].every(t => eintrag(`${x.p}-${t}${n > 1 ? '-m' + n : ''}`));
const modelle = x => Array.from({ length: x.n }, (_, k) => k + 1);
const stand = (x, i) => modelle(x).filter(n => fertig(x, i, n)).length;
const summe = x => ORD.reduce((s, _, i) => s + stand(x, i), 0);
// Nächste Station: wo am wenigsten fertig ist (bei Gleichstand in der Reihenfolge des Wegs); -1 = alles fertig
const start = () => { const v = ORD.map((_, i) => stand(ex, i)), m = Math.min(...v); return m >= ex.n ? -1 : v.indexOf(m); };
function naechstes(i) {   // nächstes offenes Modell, sonst das schwächste zur Wiederholung
  let liste = (i < 0 ? ORD.map((_, k) => k) : [i]).flatMap(k => modelle(ex).map(n => ({ i: k, n })));
  const neu = liste.find(z => !fertig(ex, z.i, z.n));
  if (neu) return neu;
  const best = z => { const e = voll(ex, z.i, z.n); return e && e.best != null ? e.best : -1; };
  return Object.assign(liste.sort((a, b) => best(a) - best(b))[0], { nochmal: true });
}
function laden() {
  pr = lesen('ha_pr_v1'); wahl = lesen('ha_ziel_v1');
  ex = EX.find(x => x.id === wahl.ex) || EX.slice().sort((a, b) => summe(b) - summe(a))[0];
  datum = /^\d{4}-\d\d-\d\d$/.test(wahl.datum || '') ? wahl.datum : '';
}
function sichern() {
  wahl = { ex: ex.id, datum, t: Date.now() };
  try { localStorage.setItem('ha_ziel_v1', JSON.stringify(wahl)); } catch (e) {}
  if (window.HA_SYNC && HA_SYNC.jetzt) HA_SYNC.jetzt();
}
function lerntage() {   // wie in lernstand.js
  const t = {}, dazu = o => { if (o && typeof o === 'object') for (const k in o) if (Number(o[k]) > 0) t[k] = 1; }, tg = lesen('ha_tag_v1');
  dazu(lesen('ha_ws_v1').tage); dazu(lesen('ha_gr_v1')._tage); dazu(tg.tage); dazu(tg.ch);
  return t;
}

// ---------- Aufbau ----------
// HTML einsetzen; data-v="left:10%;--p:20" wird danach als Stil gesetzt (style-Attribute sperrt die CSP)
function setze(ziel, html) {
  ziel.innerHTML = html;
  ziel.querySelectorAll('[data-v]').forEach(e => e.dataset.v.split(';').forEach(p => { const k = p.indexOf(':'); e.style.setProperty(p.slice(0, k), p.slice(k + 1)); }));
}
const app = $('#app');
app.lang = nurDe ? 'de' : 'ar'; app.dir = nurDe ? 'ltr' : 'rtl';
setze(app, `
<div class="wahlb"><div class="in wahl">
  <label for="examen">${T('امتحانك', 'Meine Prüfung')}<select id="examen">${EX.map(x => `<option value="${x.id}">${x.name}</option>`).join('')}</select></label>
  <label for="datum">${T('موعد الامتحان', 'Prüfungstermin')}<input id="datum" type="date"></label>
</div></div>
<section class="reise" aria-label="${T('طريقك إلى الامتحان', 'Dein Weg zur Prüfung')}">
  <div class="in kopf">
    <h1>${T('طريقك إلى الامتحان', 'Dein Weg zur Prüfung')}</h1>
    <div class="uhr" id="uhr" aria-live="polite"></div>
  </div>
  <div class="szene" id="szene">
    <img class="seite" src="assets/bg/rathaus-see.jpg" alt=""><img class="seite re" src="assets/bg/rathaus-see.jpg" alt="">
    <img class="foto" src="assets/bg/rathaus-see.jpg" alt="${T('مبنى بلدية هانوفر الجديد بقبته الخضراء منعكسًا على ماء البحيرة', 'Neues Rathaus Hannover mit grüner Kuppel, davor der Maschteich')}">
    <svg class="weg" id="weg" aria-hidden="true"></svg>
    <div id="stationen"></div>
    <div class="blase" id="blase" aria-live="polite"></div>
  </div>
</section>
<section class="schritt"><div class="in">
  <div><p>${T('خطوتك التالية', 'Dein nächster Schritt')}</p><h2 id="schrittT"></h2><p id="schrittZ"></p>
    <div class="zeile"><a class="knopf" id="los"></a><a class="teile" id="teile">${T('أو تدرّب جزءًا جزءًا مع الشرح', 'Oder Teil für Teil mit Erklärung üben')}</a></div></div>
  <div><p id="wocheT"></p><div class="woche" id="woche"></div></div>
</div></section>
<section class="mappen in" id="mappen">
  <div class="kopfz"><h2>${T('افتح ملف امتحانك', 'Öffne deine Prüfungsmappe')}</h2><div class="filter" id="filter"></div></div>
  <div class="raster" id="raster"></div>
  <p class="bald"><strong>${T('قيد الإعداد:', 'In Vorbereitung:')}</strong> ${BALD}</p>
</section>
<section class="tag" id="tag"><div class="in">
  <div><h2>${T('عِش لحظة الامتحان قبل موعدها', 'Erlebe den Prüfungsmoment schon heute')}</h2>
    <p>${T('ظرف مغلق، وعدّ تنازلي، وورقة أسئلة. اقرأ ثلاثة نصوص قصيرة وأجب، ثم شاهد نتيجتك مقارنةً بحدّ النجاح.', 'Ein verschlossener Umschlag, ein Countdown und ein Aufgabenblatt. Lies drei kurze Texte, antworte und vergleiche dein Ergebnis mit der Bestehensgrenze.')}</p>
    <p>${T('هذه تجربة قصيرة لا تُحسب في تقدّمك.', 'Das ist nur eine kurze Probe. Sie zählt nicht für deinen Fortschritt.')}</p></div>
  <div class="tisch" id="tisch" aria-live="polite"></div>
</div></section>
<section class="arten in"><h2>${T('ما الفرق بين الامتحانات؟', 'Welche Prüfung passt zu mir?')}</h2>
  <dl>${ARTEN.map(a => `<div><dt><bdi lang="de">${a[0]}</bdi></dt><dd>${a[1]}</dd></div>`).join('')}</dl>
  <p class="eigen">${T('كل المهام في هذا القسم من تأليف الأكاديمية على نمط الامتحان الحقيقي، وليست أسئلة امتحان رسمية.', 'Alle Aufgaben hier hat die Akademie selbst im Format der Prüfungen geschrieben. Es sind keine offiziellen Prüfungsaufgaben.')}</p>
</section>`);

// ---------- Weg ----------
const eng = () => innerWidth <= 820;
const ort = () => eng() ? [[87, 73], [62, 77], [38, 73], [13, 77]] : [[86, 78], [68, 82], [50, 78], [31, 82]];
const ziel = () => [50 - 13.5 * $('.pz .foto').clientWidth / $('#szene').clientWidth, eng() ? 56 : 65.5];
// Punkte: Grün = fertig, Gelb = bis zur gewählten Station, Weiß = noch offen
function weg(nr) {
  const W = $('#szene').clientWidth, H = $('#szene').clientHeight, R = Math.min(88, Math.max(62, innerWidth * .076)) / 2, px = p => [p[0] * W / 100, p[1] * H / 100];
  const o = ort(), alle = summe(ex) === ex.n * 4, p = [[106, o[0][1] + 6], ...o, [eng() ? 7 : 22, eng() ? 66 : 74], ziel()].map(px);
  const x = v => v * W / 100, y = v => v * H / 100, kreis = o.map(px).map(([a, b]) => [a, b - 36 + R]);
  let n = 0, aus = '', rest = 0;
  for (let i = 1; i < p.length; i++) {
    const a = p[i - 1], b = p[i], m = (a[0] + b[0]) / 2, s = i - 1, q = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const c = i === 5 ? [a[0] - x(6), a[1], b[0] - x(3), b[1] + y(5)] : i === 6 ? [a[0] + x(3), a[1] - y(5), b[0] - x(6), b[1] + y(5)] : [m, a[1], m, b[1]];
    q.setAttribute('d', `M${a}C${c} ${b}`);
    const farbe = s > 3 ? (alle ? 'gruen' : '') : stand(ex, s) === ex.n ? 'gruen' : nr >= s ? 'gelb' : '', jetzt = nr < 0 ? s > 3 : s === nr, l = q.getTotalLength();
    let k = 0, g = rest;
    for (; g < l; g += eng() ? 8 : 14) {
      const v = q.getPointAtLength(g);
      if (v.x > W + 6 || kreis.some(e => Math.hypot(e[0] - v.x, e[1] - v.y) < R + (eng() ? 5 : 8))) continue;
      aus += `<circle cx="${v.x.toFixed(1)}" cy="${v.y.toFixed(1)}" class="${farbe ? 'an ' + farbe : ''}${farbe && jetzt ? ' jetzt' : ''}" data-v="--i:${n++};--k:${k++}"/>`;
    }
    rest = g - l;
  }
  setze($('#weg'), aus);
}
function zeige(i, text) {   // Weg bis zur Station i beleuchten, Sprechblase und „nächster Schritt“ dazu
  weg(i);
  const W = $('#szene').clientWidth, H = $('#szene').clientHeight, p = i < 0 ? ziel() : ort()[i], x = p[0] * W / 100, l = Math.min(W - 124, Math.max(124, x)), b = $('#blase');
  b.textContent = text;
  b.style.left = l + 'px'; b.style.bottom = H - p[1] * H / 100 + (i < 0 ? 14 : eng() ? 70 : 52) + 'px'; b.style.setProperty('--sp', x - l + 'px');
  b.classList.remove('neu'); void b.offsetWidth; b.classList.add('neu');
  document.querySelectorAll('.pz .station').forEach((s, k) => s.classList.toggle('jetzt', k === i));
  const z = naechstes(i), m = NAME[ORD[z.i]];
  $('#schrittT').textContent = z.nochmal
    ? (i < 0 ? T(`أنهيت كل النماذج. أعد ${m}، النموذج ${z.n}`, `Alle Modelle sind fertig. Wiederhole ${m}, Modell ${z.n}`) : T(`أنهيت ${m}. أعد النموذج ${z.n}`, `${m} ist fertig. Wiederhole Modell ${z.n}`))
    : T(`${m}، النموذج ${z.n}`, `${m}, Modell ${z.n}`);
  $('#schrittZ').innerHTML = T(`امتحان كامل بالوقت: ${ex.min[z.i]} دقيقة، `, `Komplette Prüfung mit Zeit: ${ex.min[z.i]} Minuten, `) + `<bdi lang="de">${ex.name}</bdi>`;
  $('#los').textContent = T('ابدأ الآن', 'Jetzt starten');
  $('#los').href = `${ex.url}#voll-${ORD[z.i]}-${z.n}`; $('#teile').href = ex.url;
}
const tageWort = n => nurDe ? 'Tage' : n % 100 >= 3 && n % 100 <= 10 ? 'أيام' : n % 100 >= 11 ? 'يومًا' : 'يوم';
function zeit() {
  if (!datum) { $('#uhr').innerHTML = `<span class="frei">${T('متى امتحانك؟', 'Wann ist deine Prüfung?')}</span><p>${T('اختر الموعد في الأعلى ليبدأ العدّ التنازلي.', 'Wähle oben den Termin. Dann startet der Countdown.')}</p>`; return; }
  const v = datum.split('-').map(Number), d = new Date(v[0], v[1] - 1, v[2]), n = Math.round((d - heute()) / 864e5);
  const lang = d.toLocaleDateString(nurDe ? 'de-DE' : 'ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  $('#uhr').innerHTML = n > 2 ? `<b>${n}</b><span>${tageWort(n)} ${T('على الامتحان', 'bis zur Prüfung')}</span><p>${lang}</p>`
    : n > 0 ? `<span class="frei">${n === 1 ? T('امتحانك غدًا', 'Morgen ist deine Prüfung') : T('امتحانك بعد غد', 'Übermorgen ist deine Prüfung')}</span><p>${lang}</p>`
    : n === 0 ? `<span class="frei">${T('امتحانك اليوم. بالتوفيق!', 'Heute ist deine Prüfung. Viel Erfolg!')}</span>`
    : `<span class="frei">${T('مرّ موعد امتحانك', 'Dein Termin ist vorbei')}</span><p>${T('اختر موعدًا جديدًا في الأعلى.', 'Wähle oben einen neuen Termin.')}</p>`;
}
function woche() {
  const t = lerntage(), h = heute(), sa = new Date(h); sa.setDate(h.getDate() - (nurDe ? (h.getDay() + 6) % 7 : (h.getDay() + 1) % 7));
  const namen = nurDe ? ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'] : ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
  let w = 0;
  const html = namen.map((x, k) => { const d = new Date(sa); d.setDate(sa.getDate() + k); const an = !!t[iso(d)]; if (an) w++; return `<span class="${an ? 'an ' : ''}${iso(d) === iso(h) ? 'heute' : ''}"><i>${an ? ic('ok') : ''}</i>${x}</span>`; }).join('');
  $('#woche').innerHTML = html;
  $('#wocheT').textContent = !w ? T('تدرّب اليوم لتبدأ أسبوعك', 'Übe heute und starte in deine Woche')
    : nurDe ? `Diese Woche hast du an ${w} ${w === 1 ? 'Tag' : 'Tagen'} geübt` : `تدرّبت ${w === 1 ? 'يومًا واحدًا' : w === 2 ? 'يومين' : w + ' أيام'} هذا الأسبوع`;
}
function zeichne() {
  $('#examen').value = ex.id; $('#datum').value = datum; $('#datum').min = iso(heute());
  zeit(); woche(); mappen();
  const O = ort(), s = summe(ex), i = start();
  setze($('#stationen'), ORD.map((m, k) => { const f = stand(ex, k), ok = f === ex.n; return `<button type="button" class="station ${ok ? 'voll' : ''}" data-i="${k}" data-v="left:${O[k][0]}%;top:${O[k][1]}%"><span class="ring" data-v="--p:${f / ex.n * 100}"><i>${ic(ok ? 'ok' : m)}</i></span><strong>${NAME[m]}</strong><small>${f} ${VON} ${ex.n}</small></button>`; }).join(''));
  zeige(i, i < 0 ? T('وصلنا! أنت جاهز.', 'Geschafft! Du bist bereit.') : !s ? T('أهلًا! نبدأ من هنا معًا.', 'Willkommen! Hier geht es los.')
    : T(`أكملت ${s} من ${ex.n * 4}. محطتنا الآن: ${NAME[ORD[i]]}.`, `${s} von ${ex.n * 4} fertig. Nächste Station: ${NAME[ORD[i]]}.`));
}
function mappen() {
  $('#filter').innerHTML = [['', T('الكل', 'Alle')], ['A2', 'A2'], ['B1', 'B1'], ['B2', 'B2']].map(([k, t]) => `<button type="button" data-f="${k}" aria-pressed="${k === filter}">${t}</button>`).join('');
  setze($('#raster'), EX.filter(x => !filter || x.lv.includes(filter)).map(x => {
    const s = summe(x), g = x.n * 4, o = offen === x.id;
    return `<article data-v="--f:${x.f};--d:${x.d};--p:${s / g * 100}"><button type="button" class="mappe" data-m="${x.id}" aria-expanded="${o}"><span class="blatt" lang="de"><b>${x.blatt[0]}</b>${x.blatt[1]}<u></u><u></u></span><span class="front"><span class="wer" lang="de">${x.wer}<span>${x.lv.join('–')}</span></span><h3 lang="de">${x.name}</h3><span class="zeiten">${ORD.map((m, i) => `<span><b>${x.min[i]}</b>${NAME[m]}</span>`).join('')}</span></span></button><div class="stand"><i></i>${s} ${VON} ${g}</div>${o ? `<div class="auf"><a class="knopf" href="${x.url}">${T('افتح التدريب', 'Training öffnen')}</a>${x === ex ? '' : `<button type="button" class="knopf zwei" data-w="${x.id}">${T('اجعله امتحاني', 'Das ist meine Prüfung')}</button>`}</div>` : ''}</article>`;
  }).join(''));
}

// ---------- Umschlag (kurze Probe) ----------
const FR = [
  ['Wegen Bauarbeiten endet die Straßenbahnlinie 4 heute am Hauptbahnhof. Zwischen Hauptbahnhof und Stadion fahren Busse.', 'Zum Stadion kommt man heute mit dem Bus.', 1, T('بين المحطة الرئيسية والاستاد تسير حافلات بدل الترام.', 'Zwischen Hauptbahnhof und Stadion fahren Busse statt der Straßenbahn.')],
  ['Das Freibad ist täglich von 8 bis 20 Uhr geöffnet. Ab 17 Uhr zahlen Sie nur noch den halben Preis.', 'Am Vormittag ist der Eintritt billiger.', 0, T('نصف السعر يبدأ من الساعة 17، أي بعد الظهر لا في الصباح.', 'Den halben Preis zahlt man erst ab 17 Uhr, nicht am Vormittag.')],
  ['Ihr neuer Reisepass ist fertig. Sie können ihn ab Montag abholen, auch ohne Termin.', 'Für die Abholung braucht man keinen Termin.', 1, T('العبارة <bdi>„auch ohne Termin“</bdi> تعني: دون موعد أيضًا.', '„Auch ohne Termin“ bedeutet: Man braucht keinen Termin.')]
];
let nr = 0, gut = 0;
const warte = (f, ms) => timer.push(setTimeout(f, ms));
function kuvert() {
  timer.forEach(clearTimeout); timer = []; nr = gut = 0;
  const t = T('اضغط لفتح الظرف', 'Umschlag öffnen');
  $('#tisch').innerHTML = `<button type="button" class="kuvert" id="kuvert" aria-label="${t}"><svg viewBox="0 0 440 293" aria-hidden="true"><path fill="#c99a55" d="M0 12h440v281H0z"/><g class="brief"><path fill="#fff" d="M24 26h392v240H24z"/><path stroke="#12355b" stroke-width="5" d="M50 56h150"/><path stroke="#d9e3ec" stroke-width="5" d="M50 80h330M50 98h300M50 116h320"/></g><path fill="#deb273" d="M0 293V12l190 150h60L440 12v281z"/><path fill="#d3a45f" d="M0 293l180-140q40-28 80 0l180 140z"/><path class="lasche" fill="#e8c186" d="M0 12h440L244 178q-24 18-48 0z"/><g class="siegel"><circle cx="220" cy="172" r="38" fill="#a51c28"/><circle cx="220" cy="172" r="29" fill="none" stroke="#d65560" stroke-width="3"/><text x="220" y="180" text-anchor="middle" fill="#fff" font-family="Nunito,sans-serif" font-weight="800" font-size="22">HSA</text></g><text x="220" y="262" text-anchor="middle" fill="#12355b" font-family="Cairo,sans-serif" font-weight="800" font-size="20">${t}</text></svg></button>`;
  $('#kuvert').onclick = e => { const k = e.currentTarget; if (k.classList.contains('offen')) return; k.classList.add('offen'); warte(() => zaehl(3), 1300); };
}
function zaehl(n) { if (!n) return frage(); $('#tisch').innerHTML = `<div class="zahl puls">${n}</div>`; warte(() => zaehl(n - 1), 800); }
function frage() {
  const q = FR[nr];
  $('#tisch').innerHTML = `<div class="bogen"><header><span lang="de">Lesen</span><span>${T('السؤال', 'Frage')} ${nr + 1} ${VON} ${FR.length}</span></header><p class="text" lang="de">${q[0]}</p><p class="frage" lang="de">${q[1]}</p><div class="rf" lang="de"><button type="button" data-a="1">Richtig</button><button type="button" data-a="0">Falsch</button></div><p class="warum"></p></div>`;
  $('.pz .rf').onclick = e => {
    const b = e.target.closest('button'); if (!b || $('.pz .rf .gut')) return;
    const r = +b.dataset.a === q[2]; gut += r;
    if (!r) b.classList.add('falsch');
    $(`.pz .rf [data-a="${q[2]}"]`).classList.add('gut');
    $('.pz .warum').innerHTML = (r ? T('صحيح. ', 'Richtig. ') : T('ليس صحيحًا. ', 'Leider falsch. ')) + q[3];
    const w = document.createElement('button'); w.type = 'button'; w.className = 'knopf'; w.textContent = nr < FR.length - 1 ? T('السؤال التالي', 'Nächste Frage') : T('النتيجة', 'Ergebnis');
    w.onclick = () => ++nr < FR.length ? frage() : ergebnis(); $('.pz .bogen').append(w); w.focus({ preventScroll: true });
  };
}
function ergebnis() {
  const p = Math.round(gut / FR.length * 100), pt = g => { const a = Math.PI * (1 - g / 100); return [200 + 160 * Math.cos(a), 200 - 160 * Math.sin(a)].map(v => v.toFixed(1)).join(' '); };
  $('#tisch').innerHTML = `<div class="erg"><svg viewBox="0 0 400 250" role="img" aria-label="${p} / 100"><g fill="none" stroke-width="34"><path stroke="#e2a59b" d="M${pt(0)}A160 160 0 0 1 ${pt(60)}"/><path stroke="#1c7c54" d="M${pt(60)}A160 160 0 0 1 ${pt(100)}"/></g><g class="zeiger"><path fill="#12355b" d="M193 200l7-138 7 138z"/></g><circle cx="200" cy="200" r="15" fill="#12355b"/><text x="264" y="24" direction="ltr" text-anchor="start" font-family="Cairo" font-weight="800" font-size="17" fill="#12355b">${T('حد النجاح 60', 'bestanden ab 60')}</text><text x="200" y="246" text-anchor="middle" direction="ltr" font-family="Nunito" font-weight="800" font-size="32" fill="#12355b">${p} / 100</text></svg><p><strong>${p >= 60 ? T('تجاوزت حدّ النجاح. أحسنت!', 'Über der Bestehensgrenze. Sehr gut!') : T('اقتربت. جرّب مرة أخرى واقرأ النص ببطء.', 'Fast geschafft. Versuch es noch einmal und lies den Text langsam.')}</strong></p><button type="button" class="knopf" id="noch">${T('أعد التجربة', 'Noch einmal')}</button></div>`;
  requestAnimationFrame(() => requestAnimationFrame(() => { const z = $('.pz .zeiger'); if (z) z.style.transform = `rotate(${-90 + p * 1.8}deg)`; }));
  $('#noch').onclick = kuvert;
}

// ---------- Ereignisse ----------
$('#examen').onchange = e => { ex = EX.find(x => x.id === e.target.value); sichern(); zeichne(); };
$('#datum').onchange = e => { datum = e.target.value; sichern(); zeit(); };
$('#filter').onclick = e => { const b = e.target.closest('button'); if (b) { filter = b.dataset.f; mappen(); } };
$('#raster').onclick = e => {
  const w = e.target.closest('[data-w]'), m = e.target.closest('[data-m]');
  if (w) { ex = EX.find(x => x.id === w.dataset.w); offen = ''; sichern(); zeichne(); $('.pz .wahlb').scrollIntoView({ block: 'center' }); }
  else if (m) { offen = offen === m.dataset.m ? '' : m.dataset.m; mappen(); $(`.pz [data-m="${m.dataset.m}"]`).focus({ preventScroll: true }); }
};
$('#stationen').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  const i = +b.dataset.i, m = NAME[ORD[i]], f = stand(ex, i);
  zeige(i, T(`${m}: ${ex.min[i]} دقيقة في الامتحان. أنهيت ${f} من ${ex.n}.`, `${m}: ${ex.min[i]} Minuten in der Prüfung. ${f} von ${ex.n} fertig.`));
};
let breite = innerWidth;
addEventListener('resize', () => { if (innerWidth !== breite) { breite = innerWidth; zeichne(); } });
const neu = () => { laden(); zeichne(); };
addEventListener('ha-sync', neu);                                  // neuer Stand aus dem Konto
addEventListener('pageshow', e => { if (e.persisted) neu(); });    // zurück aus einer Prüfung
neu(); kuvert();
})();
