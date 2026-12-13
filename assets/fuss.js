/* Hannover Sprachakademie – Fußzeile der Website (Kontakt, Links, soziale Netzwerke)
   Einbinden als LETZTES Element im <body>:  <script src="assets/fuss.js"></script> */
(function () {
  'use strict';
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function link(href, text, neu) { var a = el('a', null, text); a.href = href; if (neu) { a.target = '_blank'; a.rel = 'noopener'; } return a; }

  var f = el('footer', 'sf'); f.setAttribute('dir', (document.documentElement.classList.contains('nur-de') && document.documentElement.hasAttribute('data-de-ltr') ? 'ltr' : 'rtl'));
  var in_ = el('div', 'sf-in');

  var s1 = el('div', 'sf-sp sf-marke');
  var lg = el('img'); lg.src = 'assets/logo.png'; lg.alt = 'Hannover Sprachakademie'; s1.appendChild(lg);
  s1.appendChild(el('b', null, 'أكاديمية هانوفر لتعليم اللغة الألمانية'));
  s1.appendChild(el('p', null, 'منذ 2015 نرافق طلابنا من الحرف الأوّل حتى الامتحان والدراسة والعمل في ألمانيا.'));
  var soz = el('div', 'sf-sozial');
  [['https://www.facebook.com/HannoverSprachakademie', 'فيسبوك', 'fb'], ['https://www.instagram.com/hannoversprachakademie/', 'إنستغرام', 'ig'],
   ['https://www.tiktok.com/@hannover.sprachak', 'تيك توك', 'tt'], ['https://www.youtube.com/@hannoversprachakademie303', 'يوتيوب', 'yt'],
   ['https://wa.me/201118833314', 'واتساب', 'wa']].forEach(function (x) { var a = link(x[0], x[1], true); a.className = 'sf-s ' + x[2]; soz.appendChild(a); });
  s1.appendChild(soz);

  var s2 = el('div', 'sf-sp'); s2.appendChild(el('h3', null, 'روابط سريعة'));
  var u2 = el('ul');
  [['index.html', 'الرئيسية'], ['ueber-uns.html', 'من نحن'], ['kurse.html', 'الدورات والأسعار'], ['termine.html', 'مواعيد الدورات'], ['blog.html', 'المدونة'], ['meinungen.html', 'آراء الطلاب']]
    .forEach(function (x) { var li = el('li'); li.appendChild(link(x[0], x[1])); u2.appendChild(li); });
  s2.appendChild(u2);

  var s3 = el('div', 'sf-sp'); s3.appendChild(el('h3', null, 'تعلّم معنا'));
  var u3 = el('ul');
  [['einstufung.html', 'اختبار تحديد المستوى'], ['uebungen.html', 'الاختبارات والتمارين'], ['wortschatz.html', 'تدريب المفردات'], ['arabisch.html', 'العربية والقرآن'], ['pruefen.html', 'التحقّق من الشهادة']]
    .forEach(function (x) { var li = el('li'); li.appendChild(link(x[0], x[1])); u3.appendChild(li); });
  s3.appendChild(u3);

  var s4 = el('div', 'sf-sp'); s4.appendChild(el('h3', null, 'تواصل معنا'));
  var u4 = el('ul', 'sf-kontakt');
  var li1 = el('li'); li1.appendChild(el('span', null, '📞 ')); var t = link('tel:+201118833314', '01118833314'); t.setAttribute('dir', 'ltr'); li1.appendChild(t); u4.appendChild(li1);
  var li2 = el('li'); li2.appendChild(el('span', null, '✉️ ')); var m = link('mailto:info@hannover-akademie.com', 'info@hannover-akademie.com'); m.setAttribute('dir', 'ltr'); li2.appendChild(m); u4.appendChild(li2);
  u4.appendChild(el('li', null, '📍 ٨٦ شارع عباس العقاد، مدينة نصر، القاهرة – الدور الرابع'));
  s4.appendChild(u4);

  [s1, s2, s3, s4].forEach(function (s) { in_.appendChild(s); });
  f.appendChild(in_);
  var unten = el('div', 'sf-unten');
  unten.appendChild(el('span', null, '© ' + new Date().getFullYear() + ' Hannover Sprachakademie · أكاديمية هانوفر'));
  unten.appendChild(link('datenschutz.html', 'الخصوصية · Datenschutz'));
  var lk = link('lehrer.html', '🔒 أعضاء هيئة التدريس · Lehrkräfte'); lk.title = 'للمحاضرين فقط · الدخول برمز'; unten.appendChild(lk);
  f.appendChild(unten);

  var s = document.currentScript;
  if (s && s.parentNode) s.parentNode.insertBefore(f, s); else document.body.appendChild(f);
})();
