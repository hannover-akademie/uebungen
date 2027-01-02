/* Grammatiktrainer – Modul Präpositionen der Redewiedergabe und Referenz (C1)
   Quelle: laut (+ D / G), zufolge (+ D, nachgestellt), nach (+ D, oft nachgestellt: meiner Meinung nach), gemäß (+ D), entsprechend (+ D), unter Berufung auf (+ A);
   Bezug: bezüglich, hinsichtlich, betreffs (+ G), in Bezug auf, im Hinblick auf, mit Blick auf (+ A), was … betrifft / angeht */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['c1-praep-redewiedergabe'] = {
  id: 'c1-praep-redewiedergabe', titel: 'Präpositionen der Redewiedergabe und Referenz', ar: 'حروف الجرّ لنقل الكلام والإحالة', niveau: 'C1',
  intro: 'في الأخبار والرسائل الرسمية نحتاج إلى حروف جرّ تذكر مصدر المعلومة (laut، zufolge، nach، gemäß) أو الموضوع الذي نتحدّث عنه (bezüglich، hinsichtlich، in Bezug auf). هذه الكلمات تجعل الأسلوب رسميًّا ودقيقًا، وهي كثيرة في نصوص القراءة والرسائل في امتحان C1. انتبه إلى الحالة الإعرابية بعد كل منها وإلى موضعها (قبل الاسم أو بعده).',
  tabVerben: ['📚', 'الكلمات'],
  tabPraep: ['🔎', 'المصدر والموضوع'],
  verbenTitel: 'Präpositionen und Ausdrücke',
  verbenAr: 'حروف الجرّ والتعبيرات',
  verbenText: 'العمود الثالث: الحالة الإعرابية.',
  verbenSuche: 'Präposition suchen … · ابحث عن حرف جرّ',
  praepTitel: 'Quelle oder Thema?',
  praepAr: 'مصدر أم موضوع؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه: من أين تأتي المعلومات؟ وعن أيّ موضوع يدور الكلام؟ ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'laut und zufolge', ar: 'laut وzufolge', svg: '',
      text: 'laut (حسب) يأتي قبل الاسم، غالبًا بدون أداة: laut Polizei. مع أداة: Dativ أو Genitiv (laut dem Bericht / laut des Berichts). zufolge (وفقًا لـ) يأتي بعد الاسم في Dativ: dem Bericht zufolge.',
      bsp: [['**Laut** Wetterbericht wird es morgen regnen.', 'حسب النشرة الجوّية ستمطر غدًا.'],
            ['**Einer Studie zufolge** lesen Kinder immer weniger.', 'وفقًا لدراسة، يقرأ الأطفال أقلّ فأقلّ.']] },
    { titel: 'nach, gemäß, entsprechend', ar: 'nach وgemäß وentsprechend', svg: '',
      text: 'nach + Dativ بمعنى «حسب» يأتي غالبًا بعد الاسم: meiner Meinung nach، Angaben nach (أو nach Angaben). gemäß وentsprechend (طبقًا لـ) + Dativ، قبل الاسم أو بعده، في لغة القوانين والعقود.',
      bsp: [['**Meiner Meinung nach** ist das falsch.', 'في رأيي هذا خطأ.'],
            ['**Gemäß** § 5 des Vertrags ist die Miete im Voraus zu zahlen.', 'طبقًا للمادّة 5 من العقد يجب دفع الإيجار مقدّمًا.'],
            ['Die Löhne steigen **entsprechend** der Inflation.', 'ترتفع الأجور بما يتناسب مع التضخّم.']] },
    { titel: 'bezüglich, hinsichtlich, betreffs', ar: 'bezüglich وhinsichtlich وbetreffs', svg: '',
      text: 'كلّها بمعنى «بخصوص / فيما يتعلّق بـ» + Genitiv. رسمية جدًّا، كثيرة في الرسائل الرسمية: bezüglich Ihrer Anfrage = بخصوص استفسارك.',
      bsp: [['**Bezüglich** Ihrer Anfrage teile ich Ihnen mit, …', 'بخصوص استفسارك أودّ إبلاغك بأنّ …'],
            ['**Hinsichtlich** der Kosten gibt es noch Fragen.', 'فيما يتعلّق بالتكاليف ما زالت هناك أسئلة.']] },
    { titel: 'in Bezug auf, im Hinblick auf, mit Blick auf', ar: 'in Bezug auf وim Hinblick auf وmit Blick auf', svg: '',
      text: 'تعبيرات من عدّة كلمات + Akkusativ: in Bezug auf (فيما يتعلّق بـ)، im Hinblick auf (بالنظر إلى / استعدادًا لـ)، mit Blick auf (مع مراعاة). أقلّ رسمية قليلًا من bezüglich.',
      bsp: [['**In Bezug auf** den Termin melde ich mich morgen.', 'فيما يتعلّق بالموعد سأتواصل غدًا.'],
            ['**Im Hinblick auf** die Prüfung lernt sie jeden Tag.', 'استعدادًا للامتحان تذاكر كل يوم.']] },
    { titel: 'was … betrifft / angeht', ar: 'was … betrifft / angeht', svg: '',
      text: 'جملة فرعية صغيرة بمعنى «أمّا بالنسبة لـ …»: Was mich betrifft, … (أمّا أنا، …). الاسم بعد was في Akkusativ. شائعة في الكلام والكتابة.',
      bsp: [['**Was** mich **betrifft**, bin ich einverstanden.', 'أمّا أنا فموافق.'],
            ['**Was** den Preis **angeht**, können wir verhandeln.', 'أمّا السعر فيمكننا التفاوض عليه.']] }
  ],

  tabellen: [
    { titel: 'Quelle angeben', ar: 'ذكر المصدر',
      kopf: ['Präposition', 'Kasus / Stellung', 'Beispiel'],
      zeilen: [['laut', 'D oder G, vorne', 'laut Experten / laut dem Bericht'], ['zufolge', 'D, hinten', 'dem Bericht zufolge'], ['nach', 'D, oft hinten', 'meiner Ansicht nach'], ['gemäß', 'D, vorne oder hinten', 'gemäß der Vorschrift'], ['entsprechend', 'D', 'entsprechend Ihrem Wunsch'], ['unter Berufung auf', 'A', 'unter Berufung auf Regierungskreise']] },
    { titel: 'Thema angeben', ar: 'ذكر الموضوع',
      kopf: ['Präposition', 'Kasus', 'Beispiel'],
      zeilen: [['bezüglich', 'G', 'bezüglich Ihres Schreibens'], ['hinsichtlich', 'G', 'hinsichtlich der Qualität'], ['betreffs', 'G (Amtssprache)', 'betreffs Ihrer Bewerbung'], ['in Bezug auf', 'A', 'in Bezug auf das Angebot'], ['im Hinblick auf', 'A', 'im Hinblick auf die Zukunft'], ['mit Blick auf', 'A', 'mit Blick auf die Kosten'], ['was … betrifft', 'A', 'was die Lieferung betrifft']] }
  ],

  // [Präposition, Arabisch, Kasus, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['nach (Meinung)', 'حسب رأي', 'D, hinten', 'Meiner Meinung **nach** ist das zu teuer.', 'في رأيي هذا غالٍ جدًّا.'],
      ['laut', 'حسب', 'D / G', '**Laut** Fahrplan kommt der Bus um acht.', 'حسب الجدول يأتي الأتوبيس في الثامنة.'],
      ['über', 'عن', 'A', 'Wir sprechen **über** das Problem.', 'نتحدّث عن المشكلة.'],
      ['wegen', 'بسبب / بخصوص', 'G (D umgangssprachlich)', 'Ich rufe **wegen** der Rechnung an.', 'أتّصل بخصوص الفاتورة.'],
      ['zum Thema', 'حول موضوع', '—', '**Zum Thema** Umwelt habe ich eine Frage.', 'حول موضوع البيئة عندي سؤال.'],
      ['für', 'بالنسبة لـ', 'A', '**Für** mich ist das kein Problem.', 'بالنسبة لي هذه ليست مشكلة.']
    ],
    b2: [
      ['zufolge', 'وفقًا لـ', 'D, nachgestellt', 'Dem Experten **zufolge** sinken die Preise.', 'وفقًا للخبير ستنخفض الأسعار.'],
      ['gemäß', 'طبقًا لـ', 'D', '**Gemäß** der Hausordnung ist Rauchen verboten.', 'طبقًا للائحة العمارة التدخين ممنوع.'],
      ['entsprechend', 'بما يتوافق مع', 'D', '**Entsprechend** Ihrem Wunsch schicken wir die Ware per Post.', 'وفقًا لرغبتك نرسل البضاعة بالبريد.'],
      ['bezüglich', 'بخصوص', 'G', '**Bezüglich** Ihrer Bewerbung melden wir uns bald.', 'بخصوص طلب التوظيف سنتواصل قريبًا.'],
      ['hinsichtlich', 'فيما يتعلّق بـ', 'G', '**Hinsichtlich** der Sicherheit gibt es Bedenken.', 'هناك مخاوف فيما يتعلّق بالأمان.'],
      ['in Bezug auf', 'بالنسبة إلى', 'A', '**In Bezug auf** die Lieferzeit bin ich zufrieden.', 'بالنسبة إلى مدّة التوصيل أنا راضٍ.'],
      ['im Hinblick auf', 'بالنظر إلى', 'A', '**Im Hinblick auf** die Wahl wurde viel diskutiert.', 'بالنظر إلى الانتخابات دار نقاش كثير.'],
      ['unter Berufung auf', 'استنادًا إلى', 'A', 'Die Zeitung berichtet **unter Berufung auf** Insider.', 'تنقل الجريدة الخبر استنادًا إلى مصادر داخلية.']
    ]
  },

  // [Ausdruck, Arabisch, Beispiel, Beispiel AR, Symbol, Funktion]
  praep: [
    ['laut', 'حسب', 'laut Polizei', 'حسب الشرطة', '📰', 'Quelle'],
    ['zufolge', 'وفقًا لـ', 'der Studie zufolge', 'وفقًا للدراسة', '📊', 'Quelle, nachgestellt'],
    ['gemäß', 'طبقًا لـ', 'gemäß dem Gesetz', 'طبقًا للقانون', '⚖️', 'Regel / Vorschrift'],
    ['bezüglich', 'بخصوص', 'bezüglich des Termins', 'بخصوص الموعد', '📌', 'Thema, formell'],
    ['in Bezug auf', 'فيما يتعلّق بـ', 'in Bezug auf den Termin', 'فيما يتعلّق بالموعد', '🔗', 'Thema'],
    ['was … betrifft', 'أمّا بالنسبة لـ', 'was den Termin betrifft', 'أمّا بالنسبة للموعد', '💬', 'Thema, Satz']
  ],
  praepHinweis: 'في الرسالة الرسمية في الامتحان: ابدأ بـ «Bezüglich Ihrer Anzeige vom 3. Mai …» أو «In Bezug auf Ihr Schreiben …». ولنقل رأي الخبراء: «Experten zufolge …» أو «Laut einer aktuellen Studie …».',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welcher Kasus?', ar: 'أيّ حالة إعرابية؟', niveau: 'C1', items: [
      { s: '___ Bericht zufolge …', o: ['Dem', 'Des', 'Den'], a: 0, w: 'zufolge + Dativ: dem Bericht zufolge.' },
      { s: 'Bezüglich ___ Anfrage …', o: ['Ihrer', 'Ihre', 'Ihren'], a: 0, w: 'bezüglich + Genitiv.' },
      { s: 'In Bezug auf ___ Vertrag …', o: ['den', 'dem', 'des'], a: 0, w: 'auf + Akkusativ.' },
      { s: 'Gemäß ___ Vorschriften …', o: ['den', 'die', 'der'], a: 0, w: 'gemäß + Dativ Plural.' },
      { s: 'Hinsichtlich ___ Preise …', o: ['der', 'den', 'die'], a: 0, w: 'Genitiv Plural.' },
      { s: 'Was ___ Lieferung betrifft, …', o: ['die', 'der', 'den'], a: 0, w: 'betreffen + Akkusativ.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Welche Präposition passt?', ar: 'أيّ حرف جرّ مناسب؟', niveau: 'C1', items: [
      { s: '___ Polizei gab es keine Verletzten.', o: ['Laut', 'Zufolge', 'Bezüglich'], a: 0, w: 'laut vorne, ohne Artikel.' },
      { s: 'Meiner Meinung ___ ist das unfair.', o: ['nach', 'laut', 'gemäß'], a: 0, w: 'meiner Meinung nach.' },
      { s: '___ Ihres Schreibens vom 2. März teile ich Ihnen mit, …', o: ['Bezüglich', 'Zufolge', 'Laut'], a: 0, w: 'Thema: bezüglich.' },
      { s: 'Die Studie kommt ___ Experten zu einem anderen Ergebnis.', o: ['Experten zufolge', 'bezüglich Experten', 'was Experten'], a: 0, w: 'Quelle: zufolge.' },
      { s: '___ die Kosten müssen wir noch sprechen.', o: ['Über', 'Laut', 'Gemäß'], a: 0, w: 'sprechen über.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze', ar: 'أكمل', niveau: 'C1', items: [
      { s: 'Einer Umfrage ___ sind 70 % der Deutschen zufrieden.', a: ['zufolge'], w: 'zufolge.' },
      { s: '___ Wetterbericht soll es morgen schneien.', a: ['Laut'], w: 'Laut.' },
      { s: 'In Bezug ___ Ihre Frage kann ich Folgendes sagen.', a: ['auf'], w: 'in Bezug auf.' },
      { s: 'Im ___ auf die Prüfung lernt er viel.', a: ['Hinblick'], w: 'im Hinblick auf.' },
      { s: 'Was mich ___, bin ich dafür.', a: ['betrifft', 'angeht'], w: 'was mich betrifft.' },
      { s: 'Meiner Ansicht ___ ist der Plan gut.', a: ['nach'], w: 'nach.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'C1', items: [
      { w: ['Dem', 'Bericht', 'zufolge', 'steigen', 'die', 'Mieten'], p: '.', alt: [], ar: 'وفقًا للتقرير ترتفع الإيجارات.', g: 'zufolge nach dem Nomen.' },
      { w: ['Meiner', 'Meinung', 'nach', 'ist', 'das', 'richtig'], p: '.', alt: [], ar: 'في رأيي هذا صحيح.', g: 'nach hinten.' },
      { w: ['Bezüglich', 'Ihrer', 'Anfrage', 'melde', 'ich', 'mich', 'morgen'], p: '.', alt: [], ar: 'بخصوص استفسارك سأتواصل غدًا.', g: 'Genitiv.' },
      { w: ['Was', 'den', 'Preis', 'betrifft,', 'sind', 'wir', 'flexibel'], p: '.', alt: [], ar: 'أمّا بالنسبة للسعر فنحن مرنون.', g: 'was … betrifft.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'أين الخطأ؟', niveau: 'C1', items: [
      { s: 'Zufolge dem Bericht steigen die Preise.', f: 0, k: 'Laut', w: 'zufolge steht hinten; vorne: laut.' },
      { s: 'Bezüglich Ihre Anfrage melden wir uns.', f: 1, k: 'Ihrer', w: 'bezüglich + Genitiv.' },
      { s: 'In Bezug für das Angebot habe ich Fragen.', f: 2, k: 'auf', w: 'in Bezug auf.' },
      { s: 'Meiner Meinung laut ist das falsch.', f: 2, k: 'nach', w: 'meiner Meinung nach.' },
      { s: 'Was der Preis betrifft, sind wir flexibel.', f: 1, k: 'den', w: 'betreffen + Akkusativ: den Preis.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Eine Antwort der Stadtverwaltung', ar: 'ردّ من إدارة المدينة', niveau: 'C1', stimme: 'w',
      saetze: [
        'Sehr geehrter Herr Yilmaz, bezüglich Ihres Schreibens vom 10. März möchten wir Ihnen Folgendes mitteilen.',
        'Gemäß der städtischen Verordnung dürfen in Ihrer Straße keine Bäume gefällt werden.',
        'In Bezug auf Ihre Beschwerde über den Lärm haben wir die Baufirma kontaktiert.',
        'Laut Bauleitung sollen die Arbeiten Ende April beendet sein.',
        'Was die Parkplätze betrifft, prüfen wir Ihren Vorschlag noch.'
      ],
      fragen: [
        { s: 'Worauf antwortet die Stadt?', o: ['auf ein Schreiben von Herrn Yilmaz', 'auf einen Anruf', 'auf eine Rechnung'], a: 0, w: 'bezüglich Ihres Schreibens.' },
        { s: 'Was ist laut Verordnung verboten?', o: ['Bäume zu fällen', 'zu parken', 'zu bauen'], a: 0, w: 'gemäß der Verordnung.' },
        { s: 'Wann sollen die Bauarbeiten enden?', o: ['Ende April', 'am 10. März', 'nächstes Jahr'], a: 0, w: 'Laut Bauleitung.' },
        { s: 'Was prüft die Stadt noch?', o: ['den Vorschlag zu den Parkplätzen', 'die Bäume', 'die Lärmwerte'], a: 0, w: 'was die Parkplätze betrifft.' }
      ] },
    { id: 'h2', titel: 'Nachrichten aus der Wirtschaft', ar: 'أخبار الاقتصاد', niveau: 'C1', stimme: 'm',
      saetze: [
        'Einer aktuellen Studie zufolge arbeiten immer mehr Menschen im Homeoffice.',
        'Laut Statistischem Bundesamt ist die Zahl seit 2019 um 40 Prozent gestiegen.',
        'Hinsichtlich der Produktivität sind die Ergebnisse allerdings unterschiedlich.',
        'Die Zeitung berichtet unter Berufung auf Unternehmenskreise, dass viele Firmen Büroflächen reduzieren.',
        'Im Hinblick auf die Zukunft rechnen Experten mit mehr hybriden Modellen.'
      ],
      fragen: [
        { s: 'Was zeigt die Studie?', o: ['Mehr Menschen arbeiten zu Hause.', 'Weniger Menschen arbeiten.', 'Büros werden größer.'], a: 0, w: 'Homeoffice.' },
        { s: 'Woher kommt die Zahl 40 Prozent?', o: ['vom Statistischen Bundesamt', 'von einer Firma', 'von Experten im Ausland'], a: 0, w: 'Laut Statistischem Bundesamt.' },
        { s: 'Was ist bei der Produktivität?', o: ['Die Ergebnisse sind unterschiedlich.', 'Sie ist überall gestiegen.', 'Sie ist gesunken.'], a: 0, w: 'hinsichtlich.' },
        { s: 'Womit rechnen Experten?', o: ['mit mehr hybriden Modellen', 'mit dem Ende des Homeoffice', 'mit mehr Büros'], a: 0, w: 'im Hinblick auf die Zukunft.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: '___ Angaben der Polizei …', o: ['Nach', 'Zufolge', 'Bezüglich auf'], a: 0, w: 'nach Angaben.' },
    { typ: 'mc', s: 'Der Regierung ___ sinkt die Arbeitslosigkeit.', o: ['zufolge', 'laut', 'bezüglich'], a: 0, w: 'Dativ + zufolge.' },
    { typ: 'mc', s: 'bezüglich ___ Termins', o: ['des', 'dem', 'den'], a: 0, w: 'Genitiv.' },
    { typ: 'mc', s: 'hinsichtlich ___ Qualität', o: ['der', 'die', 'den'], a: 0, w: 'Genitiv feminin.' },
    { typ: 'mc', s: 'in Bezug ___ das Thema', o: ['auf', 'an', 'über'], a: 0, w: 'in Bezug auf.' },
    { typ: 'mc', s: 'gemäß ___ Vertrag', o: ['dem', 'den', 'des'], a: 0, w: 'Dativ.' },
    { typ: 'mc', s: 'Was ___ betrifft, habe ich keine Einwände.', o: ['mich', 'mir', 'ich'], a: 0, w: 'Akkusativ.' },
    { typ: 'mc', s: 'Welches Wort steht nach dem Nomen?', o: ['zufolge', 'laut', 'bezüglich'], a: 0, w: 'zufolge.' },
    { typ: 'mc', s: 'Sehr formell im Brief:', o: ['Bezüglich Ihrer Anfrage …', 'Wegen deiner Frage …', 'Zu deiner Frage …'], a: 0, w: 'bezüglich.' },
    { typ: 'mc', s: '___ die Prüfung lerne ich jeden Tag. (= zur Vorbereitung auf)', o: ['Im Hinblick auf', 'Laut', 'Zufolge'], a: 0, w: 'im Hinblick auf.' },
    { typ: 'mc', s: 'Seiner Ansicht ___ ist das Projekt zu teuer.', o: ['nach', 'zufolge', 'laut'], a: 0, w: 'nach.' },
    { typ: 'mc', s: 'Die Zeitung berichtet unter Berufung ___ Insider.', o: ['auf', 'an', 'zu'], a: 0, w: 'unter Berufung auf.' },
    { typ: 'luecke', s: '___ Statistik leben 84 Millionen Menschen in Deutschland. (vorne)', a: ['Laut'], w: 'Laut.' },
    { typ: 'luecke', s: 'Experten ___ wird das Wetter besser. (hinten)', a: ['zufolge'], w: 'zufolge.' },
    { typ: 'luecke', s: 'Bezüglich ___ Bewerbung (Ihre)', a: ['Ihrer'], w: 'Ihrer.' },
    { typ: 'luecke', s: 'Mit ___ auf die Kosten sollten wir sparen.', a: ['Blick'], w: 'mit Blick auf.' },
    { typ: 'luecke', s: 'Was den Urlaub ___, fahren wir nach Hurghada.', a: ['betrifft', 'angeht'], w: 'betrifft.' },
    { typ: 'luecke', s: '___ der Hausordnung ist Lärm nach 22 Uhr verboten. (= laut Vorschrift)', a: ['Gemäß', 'Laut'], w: 'Gemäß.' },
    { typ: 'luecke', s: 'In ___ auf Ihren Vorschlag sind wir einverstanden.', a: ['Bezug'], w: 'In Bezug auf.' },
    { typ: 'luecke', s: 'Unserer Meinung ___ sollte man mehr investieren.', a: ['nach'], w: 'nach.' }
  ]
};
