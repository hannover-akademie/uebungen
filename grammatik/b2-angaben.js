/* Grammatiktrainer – Modul Position der Angaben im Mittelfeld (B2, Kapitel B·4)
   TeKaMoLo · Zeit vor Ort · Pronomen zuerst · Objekt und Angaben · Betonung im Vorfeld */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-angaben'] = {
  id: 'b2-angaben', titel: 'Position der Angaben im Mittelfeld', ar: 'ترتيب الظروف وسط الجملة', niveau: 'B2',
  intro: 'الظروف (Angaben) تجيب عن أسئلة مثل: متى؟ لماذا؟ كيف؟ أين؟ في وسط الجملة نرتّبها غالبًا بهذا الترتيب: الزمان ثم السبب ثم الطريقة ثم المكان. احفظ الكلمة: TeKaMoLo.',
  tabVerben: ['🧭', 'أمثلة الظروف'],
  tabPraep: ['🔤', 'TeKaMoLo'],
  verbenTitel: 'Typische Angaben',
  verbenAr: 'ظروف شائعة حسب نوعها',
  verbenText: 'العمود الثالث يبيّن نوع الظرف.',
  verbenSuche: 'Angabe suchen … · ابحث عن ظرف',
  praepTitel: 'TeKaMoLo: die Reihenfolge',
  praepAr: 'ترتيب الظروف',
  praepSvg: 'mittelfeld',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى ترتيب ظروف الزمان والسبب والطريقة والمكان. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'TeKaMoLo', ar: 'زمان، سبب، طريقة، مكان', svg: 'mittelfeld',
      text: 'temporal (متى؟) ثم kausal (لماذا؟) ثم modal (كيف؟) ثم lokal (أين؟ إلى أين؟). هذا هو الترتيب المحايد في وسط الجملة.',
      bsp: [['Ich fahre **morgen** **wegen eines Termins** **mit dem Zug** **nach Berlin**.', 'أسافر غدًا بسبب موعد بالقطار إلى برلين.'],
            ['Sie ist **gestern** **wegen der Hitze** **langsam** **nach Hause** gegangen.', 'مشت أمس ببطء إلى البيت بسبب الحرّ.']] },
    { titel: 'Nicht alle Angaben gleichzeitig', ar: 'غالبًا يوجد ظرفان أو ثلاثة فقط', svg: '',
      text: 'في الواقع نادرًا ما نستخدم الأربعة معًا. القاعدة الأهمّ: الزمان قبل المكان، والطريقة قبل المكان.',
      bsp: [['Wir treffen uns **um acht Uhr** **am Bahnhof**.', 'نلتقي في الساعة الثامنة عند المحطّة.'],
            ['Er fährt **jeden Tag** **mit dem Fahrrad** **zur Arbeit**.', 'يذهب كل يوم بالدرّاجة إلى العمل.']] },
    { titel: 'Pronomen zuerst, Richtung am Ende', ar: 'الضمائر أوّلًا، والاتجاه في الآخر', svg: '',
      text: 'الضمائر تأتي قبل الظروف. وظرف الاتجاه مع أفعال الحركة (nach Berlin، ins Kino) يرتبط بالفعل بقوّة، لذلك يقف في آخر وسط الجملة.',
      bsp: [['Ich habe **ihn** gestern im Supermarkt getroffen.', 'قابلته أمس في السوبرماركت.'],
            ['Wir gehen heute Abend zusammen **ins Kino**.', 'نذهب الليلة معًا إلى السينما.']] },
    { titel: 'Objekt und Angaben', ar: 'المفعول به والظروف', svg: '',
      text: 'المفعول به المعرَّف (den Brief) يأتي غالبًا بعد ظرف الزمان. والمفعول به النكرة (einen Brief) يأتي غالبًا قرب الفعل في الآخر، لأنه معلومة جديدة.',
      bsp: [['Ich habe gestern **den Brief** abgeschickt.', 'أرسلت الرسالة أمس.'],
            ['Ich habe gestern in der Stadt **eine Jacke** gekauft.', 'اشتريت أمس في المدينة جاكيتًا.']] },
    { titel: 'Betonung: eine Angabe ins Vorfeld', ar: 'للتأكيد: نضع ظرفًا في المكان الأول', svg: 'satz-felder',
      text: 'يمكن أن نضع ظرفًا واحدًا في المكان الأول لنؤكّده أو لنربطه بما قبله. بعده يأتي الفعل ثم الفاعل، وتبقى الظروف الأخرى بترتيبها.',
      bsp: [['**Wegen des Streiks** bin ich gestern mit dem Taxi zur Arbeit gefahren.', 'بسبب الإضراب ذهبت أمس بالتاكسي إلى العمل.'],
            ['**Morgen** fahre ich mit dem Bus in die Stadt.', 'غدًا أذهب بالحافلة إلى المدينة.']] }
  ],

  tabellen: [
    { titel: 'TeKaMoLo im Mittelfeld', ar: 'الترتيب في وسط الجملة',
      kopf: ['Subjekt + Verb', 'temporal', 'kausal', 'modal', 'lokal'],
      zeilen: [['Ich fahre', 'morgen', 'wegen der Arbeit', 'mit dem Auto', 'nach Hamburg.'], ['Sie ging', 'gestern', 'aus Angst', 'schnell', 'nach Hause.'], ['Wir bleiben', 'heute', 'wegen des Regens', 'gemütlich', 'zu Hause.'], ['Er lernt', 'jeden Abend', '–', 'konzentriert', 'in der Bibliothek.']] },
    { titel: 'Fragen zu den Angaben', ar: 'أسئلة الظروف',
      kopf: ['Typ', 'Frage', 'Beispiele'],
      zeilen: [['temporal', 'Wann? Wie lange? Wie oft?', 'heute, am Montag, seit einem Jahr, oft'], ['kausal', 'Warum? Weshalb?', 'wegen des Wetters, aus Liebe, vor Freude'], ['modal', 'Wie? Womit? Mit wem?', 'schnell, mit dem Bus, gern, zusammen'], ['lokal', 'Wo? Wohin? Woher?', 'in Kairo, nach Hause, aus der Schule']] }
  ],

  // [Angabe, Arabisch, Typ, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['am Wochenende', 'في نهاية الأسبوع', 'temporal', 'Ich besuche **am Wochenende** meine Eltern.', 'أزور والديّ في نهاية الأسبوع.'],
      ['seit drei Jahren', 'منذ ثلاث سنوات', 'temporal', 'Sie wohnt **seit drei Jahren** in Köln.', 'تسكن في كولونيا منذ ثلاث سنوات.'],
      ['wegen des Regens', 'بسبب المطر', 'kausal', 'Das Spiel fällt **wegen des Regens** aus.', 'تُلغى المباراة بسبب المطر.'],
      ['mit dem Bus', 'بالحافلة', 'modal', 'Ich fahre **mit dem Bus** zur Schule.', 'أذهب بالحافلة إلى المدرسة.'],
      ['gern', 'بكل سرور / بحبّ', 'modal', 'Ich koche **gern** für meine Familie.', 'أحبّ أن أطبخ لعائلتي.'],
      ['zu Hause', 'في البيت', 'lokal', 'Ich arbeite heute **zu Hause**.', 'أعمل اليوم في البيت.']
    ],
    b2: [
      ['aus Neugier', 'بدافع الفضول', 'kausal', 'Ich habe die Nachricht **aus Neugier** gelesen.', 'قرأت الرسالة بدافع الفضول.'],
      ['vor Freude', 'من الفرح', 'kausal', 'Das Kind hat **vor Freude** geweint.', 'بكى الطفل من الفرح.'],
      ['aufgrund der Verspätung', 'بسبب التأخير', 'kausal', 'Wir haben **aufgrund der Verspätung** den Anschluss verpasst.', 'فاتنا القطار التالي بسبب التأخير.'],
      ['ohne Pause', 'بلا استراحة', 'modal', 'Sie hat gestern **ohne Pause** gearbeitet.', 'عملت أمس بلا استراحة.'],
      ['heimlich', 'سرًّا', 'modal', 'Er hat **heimlich** ein Geschenk gekauft.', 'اشترى هديّة سرًّا.'],
      ['im Laufe des Tages', 'خلال اليوم', 'temporal', 'Wir melden uns **im Laufe des Tages** bei Ihnen.', 'سنتواصل معك خلال اليوم.'],
      ['ins Ausland', 'إلى الخارج', 'lokal', 'Viele junge Leute gehen **ins Ausland**.', 'كثير من الشباب يذهبون إلى الخارج.']
    ]
  },

  // [Typ, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['temporal', 'الزمان (متى؟)', 'Ich komme **morgen** …', 'سآتي غدًا …', '🕒', 'Te – zuerst'],
    ['kausal', 'السبب (لماذا؟)', '… **wegen der Arbeit** …', '… بسبب العمل …', '❓', 'Ka – danach'],
    ['modal', 'الطريقة (كيف؟)', '… **mit dem Auto** …', '… بالسيّارة …', '🚗', 'Mo – danach'],
    ['lokal', 'المكان (أين؟)', '… **nach Kairo**.', '… إلى القاهرة.', '📍', 'Lo – am Ende'],
    ['Pronomen', 'الضمائر', 'Ich habe **es** heute gekauft.', 'اشتريته اليوم.', '🔹', 'vor allen Angaben'],
    ['Merksatz', 'جملة للحفظ', 'Ich fahre heute wegen der Hochzeit mit dem Zug nach Assuan.', 'أسافر اليوم بسبب الفرح بالقطار إلى أسوان.', '🧠', 'Te-Ka-Mo-Lo']
  ],
  praepHinweis: 'إذا نسيت الترتيب كاملًا، فتذكّر على الأقل: الزمان قبل المكان.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Reihenfolge ist neutral?', ar: 'اختر الترتيب المحايد', niveau: 'B2', items: [
      { s: 'Ich fahre …', o: ['morgen mit dem Zug nach Berlin.', 'nach Berlin mit dem Zug morgen.', 'mit dem Zug nach Berlin morgen.'], a: 0, w: 'Te – Mo – Lo.' },
      { s: 'Wir treffen uns …', o: ['um sieben am Kino.', 'am Kino um sieben.', 'am um sieben Kino.'], a: 0, w: 'Zeit vor Ort.' },
      { s: 'Sie ist …', o: ['gestern wegen der Kälte zu Hause geblieben.', 'zu Hause wegen der Kälte gestern geblieben.', 'wegen der Kälte zu Hause gestern geblieben.'], a: 0, w: 'Te – Ka – Lo.' },
      { s: 'Er geht …', o: ['jeden Morgen schnell zur Arbeit.', 'zur Arbeit jeden Morgen schnell.', 'schnell zur Arbeit jeden Morgen.'], a: 0, w: 'Te – Mo – Lo.' },
      { s: 'Ich habe …', o: ['ihn gestern in der Stadt gesehen.', 'gestern in der Stadt ihn gesehen.', 'in der Stadt ihn gestern gesehen.'], a: 0, w: 'Pronomen zuerst, dann Te – Lo.' },
      { s: 'Das Kind hat …', o: ['gestern vor Freude laut gelacht.', 'laut vor Freude gestern gelacht.', 'vor Freude gestern laut gelacht.'], a: 0, w: 'Te – Ka – Mo.' },
      { s: 'Wir fliegen …', o: ['im Sommer wegen der Hochzeit nach Kairo.', 'nach Kairo im Sommer wegen der Hochzeit.', 'wegen der Hochzeit nach Kairo im Sommer.'], a: 0, w: 'Te – Ka – Lo.' }
    ] },
    { id: 'u2', typ: 'satzbau', titel: 'Ordne nach TeKaMoLo', ar: 'رتّب الجملة حسب TeKaMoLo', niveau: 'B2', items: [
      { w: ['Ich', 'fahre', 'heute', 'mit', 'dem', 'Fahrrad', 'zur', 'Arbeit'], p: '.', alt: [['Heute', 'fahre', 'ich', 'mit', 'dem', 'Fahrrad', 'zur', 'Arbeit']], ar: 'أذهب اليوم بالدرّاجة إلى العمل.', g: 'Te – Mo – Lo.' },
      { w: ['Wir', 'bleiben', 'heute', 'wegen', 'des', 'Regens', 'zu', 'Hause'], p: '.', alt: [['Heute', 'bleiben', 'wir', 'wegen', 'des', 'Regens', 'zu', 'Hause'], ['Wegen', 'des', 'Regens', 'bleiben', 'wir', 'heute', 'zu', 'Hause']], ar: 'نبقى اليوم في البيت بسبب المطر.', g: 'Te – Ka – Lo.' },
      { w: ['Sie', 'lernt', 'jeden', 'Abend', 'konzentriert', 'in', 'der', 'Bibliothek'], p: '.', alt: [['Jeden', 'Abend', 'lernt', 'sie', 'konzentriert', 'in', 'der', 'Bibliothek']], ar: 'تذاكر كل مساء بتركيز في المكتبة.', g: 'Te – Mo – Lo.' },
      { w: ['Er', 'ist', 'gestern', 'aus', 'Angst', 'nicht', 'gekommen'], p: '.', alt: [['Gestern', 'ist', 'er', 'aus', 'Angst', 'nicht', 'gekommen']], ar: 'لم يأتِ أمس بسبب الخوف.', g: 'Te – Ka; nicht vor dem Verb.' },
      { w: ['Wir', 'treffen', 'uns', 'um', 'acht', 'Uhr', 'vor', 'dem', 'Kino'], p: '.', alt: [['Um', 'acht', 'Uhr', 'treffen', 'wir', 'uns', 'vor', 'dem', 'Kino']], ar: 'نلتقي في الثامنة أمام السينما.', g: 'Pronomen, Te, Lo.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'Was für eine Angabe?', ar: 'صنّف الظرف حسب نوعه', niveau: 'B2',
      gruppen: ['temporal', 'kausal', 'modal', 'lokal'], items: [
      { s: '*seit Montag*', a: 0, w: 'Seit wann?' },
      { s: '*jeden Tag*', a: 0, w: 'Wie oft?' },
      { s: '*wegen der Prüfung*', a: 1, w: 'Warum?' },
      { s: '*aus Neugier*', a: 1, w: 'Warum?' },
      { s: '*mit dem Taxi*', a: 2, w: 'Wie?' },
      { s: '*sehr vorsichtig*', a: 2, w: 'Wie?' },
      { s: '*in der Küche*', a: 3, w: 'Wo?' },
      { s: '*nach Assuan*', a: 3, w: 'Wohin?' }
    ] },
    { id: 'u4', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الظرف الموجود في المكان الخطأ', niveau: 'B2', items: [
      { s: 'Ich fahre nach Berlin morgen mit dem Zug.', f: 4, k: 'morgen vor nach Berlin', w: 'Zeit vor Ort.' },
      { s: 'Wir haben im Park gestern Fußball gespielt.', f: 4, k: 'gestern vor im Park', w: 'Zeit vor Ort.' },
      { s: 'Sie geht zur Schule jeden Tag zu Fuß.', f: 4, k: 'jeden Tag zuerst', w: 'Te – Mo – Lo: jeden Tag zu Fuß zur Schule.' },
      { s: 'Ich habe gestern ihn im Supermarkt getroffen.', f: 3, k: 'ihn vor gestern', w: 'Pronomen vor Angaben.' },
      { s: 'Er ist nach Hause wegen des Regens gefahren.', f: 4, k: 'wegen des Regens vor nach Hause', w: 'Ka vor Lo.' }
    ] },
    { id: 'u5', typ: 'luecke', titel: 'Ergänze die Angabe', ar: 'أكمل بالظرف المناسب من القوس', niveau: 'B2', items: [
      { s: 'Ich gehe heute ___ ins Kino. (mit / Freunden – modal)', a: ['mit Freunden'], w: 'modal vor lokal.' },
      { s: 'Sie fährt ___ mit dem Bus zur Uni. (jeden Morgen)', a: ['jeden Morgen'], w: 'temporal zuerst.' },
      { s: 'Wir sind gestern ___ zu Hause geblieben. (wegen / Sturm, des)', a: ['wegen des Sturms'], w: 'kausal vor lokal; wegen + Genitiv.' },
      { s: 'Er hat das Geschenk gestern ___ gekauft. (heimlich)', a: ['heimlich'], w: 'modal nach temporal.' },
      { s: 'Ich lerne abends ___. (in / Bibliothek, die)', a: ['in der Bibliothek'], w: 'lokal am Ende; wo? ← Dativ.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Eine Reise nach Assuan', ar: 'رحلة إلى أسوان', niveau: 'B2', stimme: 'm',
      saetze: [
        'Im letzten Winter bin ich **wegen der Hochzeit meines Cousins** nach Assuan gefahren.',
        'Ich bin **abends** **mit dem Nachtzug** **von Kairo** losgefahren.',
        'Am nächsten Morgen sind wir **müde, aber glücklich** in Assuan angekommen.',
        'Wir haben **zwei Tage lang** **mit einem Boot** **auf dem Nil** Ausflüge gemacht.',
        'Die Hochzeit war **am Freitagabend** **in einem Hotel am Fluss**.'
      ],
      fragen: [
        { s: 'Warum ist der Mann nach Assuan gefahren?', o: ['wegen einer Hochzeit', 'wegen der Arbeit', 'wegen einer Prüfung'], a: 0, w: 'wegen der Hochzeit meines Cousins.' },
        { s: 'Wie ist er gefahren?', o: ['mit dem Nachtzug', 'mit dem Flugzeug', 'mit dem Auto'], a: 0, w: 'mit dem Nachtzug.' },
        { s: 'Wie lange haben sie Bootsausflüge gemacht?', o: ['zwei Tage', 'eine Woche', 'einen Nachmittag'], a: 0, w: 'zwei Tage lang.' },
        { s: 'Wo war die Hochzeit?', o: ['in einem Hotel am Fluss', 'in einer Moschee', 'zu Hause'], a: 0, w: 'in einem Hotel am Fluss.' }
      ] },
    { id: 'h2', titel: 'Mein Arbeitsweg', ar: 'طريقي إلى العمل', niveau: 'B2', stimme: 'w',
      saetze: [
        'Normalerweise fahre ich **morgens** **mit der S-Bahn** **ins Büro**.',
        'Letzte Woche bin ich **wegen eines Streiks** **mit dem Fahrrad** gefahren.',
        'Ich bin **sehr früh** losgefahren, weil ich **pünktlich** sein wollte.',
        'Ich bin **trotz des Regens** **nur zehn Minuten zu spät** angekommen.',
        'Seitdem fahre ich **bei gutem Wetter** **gern** mit dem Rad.'
      ],
      fragen: [
        { s: 'Wie fährt die Frau normalerweise ins Büro?', o: ['mit der S-Bahn', 'mit dem Auto', 'zu Fuß'], a: 0, w: 'mit der S-Bahn.' },
        { s: 'Warum ist sie mit dem Fahrrad gefahren?', o: ['wegen eines Streiks', 'wegen des schönen Wetters', 'weil ihr Auto kaputt war'], a: 0, w: 'wegen eines Streiks.' },
        { s: 'Wie viel zu spät war sie?', o: ['zehn Minuten', 'eine Stunde', 'gar nicht'], a: 0, w: 'nur zehn Minuten zu spät.' },
        { s: 'Wann fährt sie jetzt gern Rad?', o: ['bei gutem Wetter', 'nur am Wochenende', 'nie'], a: 0, w: 'bei gutem Wetter.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Was bedeutet „TeKaMoLo“?', o: ['temporal – kausal – modal – lokal', 'Text – Kasus – Modus – Logik', 'Tempus – Kasus – Modalverb – Lokal'], a: 0, w: 'die Reihenfolge der Angaben.' },
    { typ: 'mc', s: 'Ich fahre ___.', o: ['heute mit dem Auto zur Arbeit', 'zur Arbeit heute mit dem Auto', 'mit dem Auto zur Arbeit heute'], a: 0, w: 'Te – Mo – Lo.' },
    { typ: 'mc', s: 'Wir essen ___.', o: ['am Sonntag im Restaurant', 'im Restaurant am Sonntag', 'am im Restaurant Sonntag'], a: 0, w: 'Zeit vor Ort.' },
    { typ: 'mc', s: '„aus Liebe“ ist eine ___ Angabe.', o: ['kausale', 'lokale', 'temporale'], a: 0, w: 'Warum? ← kausal.' },
    { typ: 'mc', s: '„mit dem Taxi“ ist eine ___ Angabe.', o: ['modale', 'kausale', 'temporale'], a: 0, w: 'Wie? ← modal.' },
    { typ: 'mc', s: 'Ich habe ___ im Café getroffen.', o: ['sie gestern', 'gestern sie', 'im Café sie'], a: 0, w: 'Pronomen zuerst.' },
    { typ: 'mc', s: 'Neutral: Er kam ___ nach Hause.', o: ['gestern wegen des Staus', 'wegen des Staus gestern', 'gestern wegen der Stau'], a: 0, w: 'Te – Ka – Lo; der Stau ← des Staus.' },
    { typ: 'mc', s: 'Welcher Satz betont den Grund?', o: ['Wegen des Regens sind wir zu Hause geblieben.', 'Wir sind wegen des Regens zu Hause geblieben.', 'Wir sind zu Hause geblieben.'], a: 0, w: 'Angabe im Vorfeld = Betonung.' },
    { typ: 'mc', s: 'Sie lernt ___.', o: ['jeden Tag zwei Stunden in der Bibliothek', 'in der Bibliothek jeden Tag zwei Stunden', 'zwei Stunden in der Bibliothek jeden Tag'], a: 0, w: 'Zeitangaben vor Ort.' },
    { typ: 'mc', s: 'Wir fahren ___.', o: ['im August zusammen ans Meer', 'ans Meer im August zusammen', 'zusammen ans Meer im August'], a: 0, w: 'Te – Mo – Lo.' },
    { typ: 'mc', s: 'Wohin gehört „nach Hause“?', o: ['ans Ende des Mittelfelds', 'direkt nach dem Verb', 'immer ins Vorfeld'], a: 0, w: 'Richtung am Ende.' },
    { typ: 'mc', s: 'Ich habe ___ gekauft.', o: ['gestern in der Stadt eine Jacke', 'eine Jacke gestern in der Stadt', 'in der Stadt gestern eine Jacke'], a: 0, w: 'neue Information (eine Jacke) am Ende.' },
    { typ: 'luecke', s: 'Ich fahre morgen ___ nach Alexandria. (mit / Zug, der)', a: ['mit dem Zug'], w: 'modal vor lokal.' },
    { typ: 'luecke', s: 'Wir treffen uns ___ vor der Schule. (um / acht Uhr)', a: ['um acht Uhr'], w: 'temporal vor lokal.' },
    { typ: 'luecke', s: 'Das Konzert fällt heute ___ aus. (wegen / Regen, der)', a: ['wegen des Regens'], w: 'kausal; wegen + Genitiv.' },
    { typ: 'luecke', s: 'Ich habe ___ gestern angerufen. (er, Akkusativ)', a: ['ihn'], w: 'Pronomen vor Angaben.' },
    { typ: 'luecke', s: 'Sie geht jeden Tag ___ zur Arbeit. (zu / Fuß)', a: ['zu Fuß'], w: 'modal vor lokal.' },
    { typ: 'luecke', s: 'Er hat ___ laut gelacht. (vor / Freude)', a: ['vor Freude'], w: 'kausal vor modal.' },
    { typ: 'luecke', s: 'Wir bleiben am Wochenende ___. (zu / Hause)', a: ['zu Hause'], w: 'lokal am Ende.' },
    { typ: 'luecke', s: 'Ich lerne ___ in der Bibliothek. (jeden / Abend)', a: ['jeden Abend'], w: 'temporal zuerst.' }
  ]
};
