/* Hannover Sprachakademie – Sprachmodus der Lernseiten: „عربي + Deutsch“ (Standard) oder „Nur Deutsch“.
   Nur Deutsch: arabische Hilfen werden ausgeblendet, zweisprachige Texte „Deutsch · عربي“ auf den deutschen Teil gekürzt,
   reine arabische Bedienelemente über WOERTER übersetzt. Muss im <head> geladen werden (vor dem Seiteninhalt).
   Wahl in localStorage 'ha_sprache' ('de' | 'ar'). */
(function () {
  'use strict';
  var KEY = 'ha_sprache', modus = 'ar';
  try { modus = localStorage.getItem(KEY) === 'de' ? 'de' : 'ar'; } catch (e) {}
  var root = document.documentElement;
  window.HA_SPRACHE = { modus: modus, nurDe: modus === 'de', setzen: function (m) { try { localStorage.setItem(KEY, m); } catch (e) {} location.reload(); } };

  // Reine arabische Bedienelemente → Deutsch (exakter Text, ohne Leerzeichen am Rand)
  var WOERTER = window.HA_SPRACHE_WOERTER = {
    'أدوات': 'Werkzeuge', 'التمارين': 'Übungen', 'الامتحانات': 'Prüfungen', 'تحديد المستوى': 'Einstufung', 'المفردات': 'Wortschatz', 'القواعد': 'Grammatik', 'لوحتي': 'Lernstand',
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
    var k = kuerzen(s); if (k != null) { t.nodeValue = k; return; }
    var roh = s.trim();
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
  function bearbeiten(n) {
    if (n.nodeType === 3) { textKnoten(n); return; }
    if (n.nodeType !== 1 || n.closest && n.closest('script,style,.ar-weg,[data-ar-lassen]')) return;
    if (n.classList && n.classList.contains('ar') && arWeg(n)) { verstecken(n); return; }
    attribute(n);
    var w = document.createTreeWalker(n, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT), x, liste = [];
    while ((x = w.nextNode())) liste.push(x);
    liste.forEach(function (y) {
      if (y.nodeType === 3) textKnoten(y);
      else { attribute(y); if (y.classList.contains('ar') && !y.closest('[data-ar-lassen]') && arWeg(y)) verstecken(y); }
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
    var t0 = document.title; if (AR.test(t0)) { var kt = kuerzen(t0); if (kt) document.title = kt.trim(); }
  }

  // Umschalter oben rechts in der Kopfzeile (oder schwebend, falls keine Kopfzeile)
  function knopf() {
    if (document.getElementById('ha-sprache')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.id = 'ha-sprache'; b.className = 'ha-sprache'; b.setAttribute('data-ar-lassen', '');
    b.title = modus === 'de' ? 'Arabische Hilfen einblenden · إظهار الشرح العربي' : 'Nur Deutsch · الألمانية فقط';
    b.innerHTML = modus === 'de'
      ? '<span>🌐</span><span class="ha-spr-t"> Deutsch + عربي</span>'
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
