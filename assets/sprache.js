/* Hannover Sprachakademie – Sprachmodus der Lernseiten: „عربي + Deutsch“ (Standard) oder „Nur Deutsch“.
   Nur Deutsch: arabische Hilfen werden ausgeblendet, zweisprachige Texte „Deutsch · عربي“ auf den deutschen Teil gekürzt,
   reine arabische Bedienelemente über WOERTER übersetzt. Muss im <head> geladen werden (vor dem Seiteninhalt).
   Wahl in localStorage 'ha_sprache' ('de' | 'ar'). */
(function () {
  'use strict';
  var KEY = 'ha_sprache', modus = 'ar', gespeichert = null;
  try { gespeichert = localStorage.getItem(KEY); modus = gespeichert === 'de' ? 'de' : 'ar'; } catch (e) {}
  var root = document.documentElement;
  var DE = window.HA_SPRACHE_DE || {};   // ganze arabische Texte der öffentlichen Seiten → Deutsch (sprache-de.js)
  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  window.HA_SPRACHE = { modus: modus, nurDe: modus === 'de', setzen: function (m) { try { localStorage.setItem(KEY, m); } catch (e) {} location.reload(); } };

  // Reine arabische Bedienelemente → Deutsch (exakter Text, ohne Leerzeichen am Rand)
  var WOERTER = window.HA_SPRACHE_WOERTER = {
    'أدوات': 'Werkzeuge', 'التمارين': 'Übungen', 'الامتحانات': 'Prüfungen', 'تحديد المستوى': 'Einstufung', 'المفردات': 'Wortschatz', 'القواعد': 'Grammatik', 'لوحتي': 'Lernstand', 'نتائجي': 'Meine Ergebnisse', 'الامتحانات الدولية': 'Prüfungen', 'قواعد اللغة': 'Grammatik', 'تمارين المفردات': 'Wortschatz', 'تمارين المحاضرات': 'Übungen',
    'دخول': 'Anmelden', 'التطبيق': 'App', 'اختبار تحديد المستوى': 'Einstufungstest',
    'الرئيسية': 'Startseite', 'من نحن': 'Über uns', 'الدورات': 'Kurse', 'مواعيد الدورات': 'Kurstermine', 'العربية والقرآن': 'Arabisch & Koran', 'المدونة': 'Blog', 'الاختبارات': 'Übungen & Tests', 'آراء الطلاب': 'Meinungen', 'تواصل معنا': 'Kontakt',
    'فيسبوك': 'Facebook', 'إنستغرام': 'Instagram', 'تيك توك': 'TikTok', 'يوتيوب': 'YouTube', 'واتساب': 'WhatsApp', 'الدورات والأسعار': 'Kurse & Preise', 'الاختبارات والتمارين': 'Übungen & Tests', 'تدريب المفردات': 'Wortschatztrainer', 'التحقّق من الشهادة': 'Zertifikat prüfen', 'كل آراء الطلاب ←': 'Alle Meinungen →'
  };

  var AR = /[؀-ۿ]/, AR_G = /[؀-ۿ]/g, LAT_G = /[A-Za-zÄÖÜäöüß]/g;
  var SEP = /\s+[·•|]\s+/;
  var BEDIEN = { BUTTON: 1, A: 1, LABEL: 1, OPTION: 1, SUMMARY: 1, TH: 1, SELECT: 1 };

  function zaehl(s, re) { var m = s.match(re); return m ? m.length : 0; }
  function kuerzen(s) {   // „Deutsch · عربي“ → „Deutsch“
    if (!AR.test(s) || !SEP.test(s)) return null;
    var teile = s.split(SEP), rest = teile.filter(function (t) { return !AR.test(t) && t.trim(); });
    if (!rest.length) return null;
    var vorn = /^\s*/.exec(s)[0], hinten = /\s*$/.exec(s)[0];
    return vorn + rest.join(' · ') + hinten;
  }
  function verstecken(e) { e.classList.add('ar-weg'); }
  function arWeg(e) { var b = bedienung(e); return !b || zaehl(b.textContent.replace(e.textContent, ''), LAT_G) > 0; }
  function bedienung(e) { while (e && e !== document.body) { if (BEDIEN[e.tagName]) return e; e = e.parentElement; } return null; }

  function textKnoten(t) {
    var s = t.nodeValue;
    if (!s || !AR.test(s)) return;
    var p = t.parentElement; if (!p || p.closest('script,style,textarea,.ar-weg,[data-ar-lassen]')) return;
    var roh = s.trim(), nr = norm(s);
    if (DE[roh] != null && DE[roh].charAt(0) !== '<') { t.nodeValue = s.replace(roh, DE[roh]); return; }
    if (DE[nr] != null && DE[nr].charAt(0) !== '<') { t.nodeValue = (/^\s/.test(s) ? ' ' : '') + DE[nr] + (/\s$/.test(s) ? ' ' : ''); return; }
    var k = kuerzen(s); if (k != null) { t.nodeValue = k; return; }
    if (WOERTER[roh]) { t.nodeValue = s.replace(roh, WOERTER[roh]); return; }
    // Element mit überwiegend arabischem Text → ausblenden, sonst nur das arabische Stück entfernen
    var ganz = p.textContent, ar = zaehl(ganz, AR_G), lat = zaehl(ganz, LAT_G);
    var b = bedienung(p);
    if (b && zaehl(b.textContent, LAT_G) === 0) { (window.HA_SPRACHE_REST = window.HA_SPRACHE_REST || []).push(roh); return; }   // Knopf ohne Deutsch: lieber Arabisch lassen
    if (ar >= lat && p !== b) { verstecken(p); return; }   // Teil eines Knopfs/Links mit deutschem Text: nur diesen Teil
    t.nodeValue = s.replace(/[؀-ۿ][؀-ۿ\sً-ْ،؛؟:.,!()«»\-–0-9٠-٩]*/g, '').replace(/\s{2,}/g, ' ');
  }
  function attribute(e) {
    ['placeholder', 'title', 'aria-label'].forEach(function (a) {
      var v = e.getAttribute && e.getAttribute(a); if (!v || !AR.test(v)) return;
      var k = kuerzen(v); if (k != null) e.setAttribute(a, k.trim()); else if (WOERTER[v.trim()]) e.setAttribute(a, WOERTER[v.trim()]);
    });
  }
  // Ganzes Element mit bekanntem Text (auch mit <b>, <span> … darin) → deutsche Fassung
  var INLINE = { SPAN: 1, B: 1, STRONG: 1, EM: 1, I: 1, BDI: 1, SMALL: 1, BR: 1 };
  function elementDE(e) {
    if (e.hasAttribute('data-de') || !AR.test(e.textContent)) return false;
    var d = DE[norm(e.textContent)]; if (d == null) return false;
    var alle = e.getElementsByTagName('*');
    for (var i = 0; i < alle.length; i++) if (!INLINE[alle[i].tagName]) return false;
    if (d.charAt(0) === '<') e.innerHTML = d; else e.textContent = d;
    e.setAttribute('data-de', '');
    return true;
  }
  function bearbeiten(n) {
    if (n.nodeType === 3) { textKnoten(n); return; }
    if (n.nodeType !== 1 || n.closest && n.closest('script,style,.ar-weg,[data-ar-lassen]')) return;
    if (elementDE(n)) return;
    if (n.classList && n.classList.contains('ar') && arWeg(n)) { verstecken(n); return; }
    attribute(n);
    var w = document.createTreeWalker(n, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT), x, liste = [];
    while ((x = w.nextNode())) liste.push(x);
    liste.forEach(function (y) {
      if (!y.isConnected) return;
      if (y.nodeType === 3) { if (!y.parentElement || !y.parentElement.closest('[data-de]')) textKnoten(y); return; }
      if (y.closest('[data-ar-lassen],[data-de]')) return;
      if (elementDE(y)) return;
      attribute(y); if (y.classList.contains('ar') && arWeg(y)) verstecken(y);
    });
  }

  if (modus === 'de') {
    root.classList.add('nur-de');
    var mo = new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === 'characterData') textKnoten(m.target);
        else if (m.type === 'attributes') attribute(m.target);
        else Array.prototype.forEach.call(m.addedNodes, bearbeiten);
      });
    });
    mo.observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'title', 'aria-label'] });
    document.addEventListener('DOMContentLoaded', function () { bearbeiten(document.body); });
    var t0 = document.title;
    if (AR.test(t0)) { var kt = DE[norm(t0)] || kuerzen(t0); if (kt) document.title = kt.trim(); }
    if (root.hasAttribute('data-de-ltr')) { root.setAttribute('dir', 'ltr'); root.setAttribute('lang', 'de'); }
  }

  // Erster Besuch einer öffentlichen Seite: Sprache wählen lassen
  function wahl() {
    if (gespeichert || !root.hasAttribute('data-sprache-wahl') || document.querySelector('.ha-wahl')) return;
    var d = document.createElement('div');
    d.className = 'ha-wahl'; d.setAttribute('data-ar-lassen', ''); d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.setAttribute('aria-label', 'Sprache wählen · اختيار اللغة');
    d.innerHTML = '<div class="ha-wahl-box" dir="ltr">'
      + '<img src="assets/logo.png" alt="Hannover Sprachakademie">'
      + '<h2>Willkommen · <span lang="ar" dir="rtl">أهلًا بك</span></h2>'
      + '<p>Wie möchten Sie die Website sehen?<br><span lang="ar" dir="rtl">كيف تريد أن تعرض الموقع؟</span></p>'
      + '<div class="ha-wahl-knoepfe">'
      + '<button type="button" class="haupt" data-m="de">Nur Deutsch<small lang="ar" dir="rtl">الألمانية فقط</small></button>'
      + '<button type="button" data-m="ar"><span dir="ltr">Deutsch + عربي</span><small lang="ar" dir="rtl">الألمانية مع الشرح العربي</small></button>'
      + '</div>'
      + '<p class="ha-wahl-hinweis">Sie können die Sprache jederzeit oben mit 🌐 ändern.<br><span lang="ar" dir="rtl">يمكنك تغيير اللغة في أي وقت من زر 🌐 في الأعلى.</span></p>'
      + '</div>';
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest('button[data-m]'); if (!b) return;
      var m = b.getAttribute('data-m');
      if (m === 'de') { window.HA_SPRACHE.setzen('de'); return; }
      try { localStorage.setItem(KEY, 'ar'); } catch (e) {}
      d.remove();
    });
    document.body.appendChild(d);
    var erster = d.querySelector('button.haupt'); if (erster) erster.focus();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wahl); else wahl();

  // Umschalter oben rechts in der Kopfzeile (oder schwebend, falls keine Kopfzeile)
  function knopf() {
    if (document.getElementById('ha-sprache')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.id = 'ha-sprache'; b.className = 'ha-sprache'; b.setAttribute('data-ar-lassen', '');
    b.title = modus === 'de' ? 'Arabische Hilfen einblenden · إظهار الشرح العربي' : 'Nur Deutsch · الألمانية فقط';
    b.innerHTML = modus === 'de'
      ? '<span>🌐</span><span class="ha-spr-t" dir="ltr"> Deutsch + عربي</span>'
      : '<span>🌐</span><span class="ha-spr-t"> Nur Deutsch · ألماني فقط</span>';
    b.onclick = function () { window.HA_SPRACHE.setzen(modus === 'de' ? 'ar' : 'de'); };
    var smAkt = document.querySelector('.sm-aktionen');
    var kopf  = document.querySelector('header.topbar');
    if (smAkt)       smAkt.insertBefore(b, smAkt.firstChild);
    else if (kopf)   kopf.appendChild(b);
    else             { b.classList.add('schwebend'); document.body.appendChild(b); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', knopf); else knopf();
})();
