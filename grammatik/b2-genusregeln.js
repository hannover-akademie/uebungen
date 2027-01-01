/* Grammatiktrainer – Modul Genusregeln (B2)
   Genus nach Bedeutung (Tage, Monate, Jahreszeiten, Autos = der; Bäume, Blumen, Zahlen = die; Metalle, Farben, Infinitive = das) und nach Endung (-ung, -heit, -keit, -schaft, -ion, -tät, -ik = die; -ismus, -ling, -or, -ant = der; -chen, -lein, -ment, -um = das); Komposita */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-genusregeln'] = {
  id: 'b2-genusregeln', titel: 'Genusregeln', ar: 'قواعد جنس الاسم', niveau: 'B2',
  intro: 'جنس الاسم في الألمانية (der / die / das) ليس عشوائيًّا دائمًا. كثير من الأسماء نعرف جنسها من النهاية (die Zeitung، das Mädchen) أو من المعنى (der Montag، die Rose). في الأسماء المركّبة تحدّد الكلمة الأخيرة الجنس: das Haus + die Tür = die Haustür.',
  tabVerben: ['🏷️', 'أمثلة'],
  tabPraep: ['🔚', 'النهايات'],
  verbenTitel: 'Nomen mit typischen Endungen',
  verbenAr: 'أسماء بنهايات نموذجية',
  verbenText: 'العمود الثالث يبيّن الأداة.',
  verbenSuche: 'Nomen suchen … · ابحث عن اسم',
  praepTitel: 'Endungen und Genus',
  praepAr: 'النهايات والجنس',
  praepSvg: 'genus-endungen',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى أدوات الأسماء. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'der: nach Bedeutung', ar: 'der حسب المعنى', svg: '',
      text: 'غالبًا der: الأيّام والشهور والفصول (der Montag، der Mai، der Winter)، الاتّجاهات (der Norden)، الطقس (der Regen، der Schnee)، أنواع السيّارات (der BMW)، المشروبات الكحولية تقريبًا (der Wein، لكن das Bier)، والأشخاص الذكور (der Lehrer).',
      bsp: [['**Der** Sommer in Kairo ist sehr heiß.', 'الصيف في القاهرة حارّ جدًّا.'],
            ['**Der** Regen hat endlich aufgehört.', 'توقّف المطر أخيرًا.']] },
    { titel: 'die: nach Bedeutung', ar: 'die حسب المعنى', svg: '',
      text: 'غالبًا die: كثير من الأشجار والزهور (die Eiche، die Rose)، الأرقام (die Eins، die Zehn)، الأشخاص الإناث (die Lehrerin)، كثير من الأنهار الألمانية (die Elbe، لكن der Rhein).',
      bsp: [['**Die** Rose ist meine Lieblingsblume.', 'الوردة زهرتي المفضّلة.'],
            ['Er hat in Mathe **eine** Eins bekommen.', 'حصل في الرياضيات على درجة «واحد» (ممتاز).']] },
    { titel: 'das: nach Bedeutung', ar: 'das حسب المعنى', svg: '',
      text: 'غالبًا das: المصدر كاسم (das Essen، das Lernen)، الألوان كأسماء (das Blau)، المعادن (das Gold، das Silber)، الفنادق والمقاهي والسينما (das Hilton، das Kino)، صغار الحيوانات (das Kalb).',
      bsp: [['**Das** Lernen macht mir Spaß.', 'التعلّم يمتعني.'],
            ['**Das** Gold ist in diesem Jahr teurer geworden.', 'أصبح الذهب أغلى هذا العام.']] },
    { titel: 'Endungen', ar: 'النهايات', svg: 'genus-endungen',
      text: 'die: -ung, -heit, -keit, -schaft, -ion, -tät, -ik, -ie, -ur, -enz. der: -ismus, -ling, -or, -ant, -ist, -ent, -er (أشخاص). das: -chen, -lein, -ment, -um, -nis (غالبًا)، Ge- (Gebäude).',
      bsp: [['**die** Wohnung, **die** Freiheit, **die** Universität', 'الشقّة، الحرّية، الجامعة'],
            ['**der** Tourismus, **der** Lehrling, **der** Motor', 'السياحة، المتدرّب، المحرّك'],
            ['**das** Mädchen, **das** Instrument, **das** Zentrum', 'الفتاة، الآلة، المركز']] },
    { titel: 'Komposita', ar: 'الأسماء المركّبة', svg: '',
      text: 'في الاسم المركّب تحدّد الكلمة الأخيرة الجنس والجمع.',
      bsp: [['das Haus + **die** Tür = **die** Haustür', 'البيت + الباب = باب البيت'],
            ['die Kinder + **der** Garten = **der** Kindergarten', 'الأطفال + الحديقة = روضة الأطفال'],
            ['die Arbeit + **das** Zimmer = **das** Arbeitszimmer', 'العمل + الغرفة = غرفة العمل']] }
  ],

  tabellen: [
    { titel: 'Endungen und Genus', ar: 'النهايات والجنس',
      kopf: ['Genus', 'Endungen', 'Beispiele'],
      zeilen: [['die', '-ung, -heit, -keit, -schaft', 'die Meinung, die Gesundheit, die Möglichkeit, die Freundschaft'], ['die', '-ion, -tät, -ik, -ie, -ur, -enz', 'die Situation, die Qualität, die Musik, die Energie, die Kultur, die Konferenz'], ['der', '-ismus, -ling, -or, -ant', 'der Journalismus, der Frühling, der Direktor, der Praktikant'], ['der', '-ist, -ent, -eur', 'der Tourist, der Student, der Friseur'], ['das', '-chen, -lein, -ment, -um', 'das Brötchen, das Fräulein, das Dokument, das Museum'], ['das', '-nis (oft), Ge-', 'das Ergebnis, das Gebäude']] },
    { titel: 'Achtung: Ausnahmen', ar: 'انتبه: استثناءات',
      kopf: ['Regel', 'Ausnahme'],
      zeilen: [['-nis = das', 'die Erlaubnis, die Kenntnis'], ['-um = das', 'der Irrtum, der Reichtum'], ['Bäume = die', 'der Ahorn'], ['Autos = der', 'die Vespa (Motorroller = die)'], ['Getränke mit Alkohol = der', 'das Bier'], ['Menschen: natürliches Genus', 'das Mädchen, das Kind']] }
  ],

  // [Nomen, Arabisch, Artikel / Regel, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['Zeitung', 'جريدة', 'die (-ung)', '**Die** Zeitung liegt auf dem Tisch.', 'الجريدة على الطاولة.'],
      ['Freiheit', 'حرّية', 'die (-heit)', '**Die** Freiheit ist sehr wichtig.', 'الحرّية مهمّة جدًّا.'],
      ['Brötchen', 'خبز صغير', 'das (-chen)', '**Das** Brötchen ist noch warm.', 'الخبز ما زال دافئًا.'],
      ['Montag', 'الإثنين', 'der (Wochentag)', '**Der** Montag ist immer stressig.', 'يوم الإثنين مرهق دائمًا.'],
      ['Museum', 'متحف', 'das (-um)', '**Das** Museum ist heute geschlossen.', 'المتحف مغلق اليوم.'],
      ['Student', 'طالب', 'der (-ent)', '**Der** Student wohnt im Wohnheim.', 'الطالب يسكن في السكن الطلّابي.']
    ],
    b2: [
      ['Gesellschaft', 'مجتمع', 'die (-schaft)', '**Die** Gesellschaft verändert sich schnell.', 'المجتمع يتغيّر بسرعة.'],
      ['Qualität', 'جودة', 'die (-tät)', '**Die** Qualität der Produkte ist hoch.', 'جودة المنتجات عالية.'],
      ['Tourismus', 'سياحة', 'der (-ismus)', '**Der** Tourismus ist wichtig für Ägypten.', 'السياحة مهمّة لمصر.'],
      ['Ergebnis', 'نتيجة', 'das (-nis)', '**Das** Ergebnis war besser als erwartet.', 'كانت النتيجة أفضل من المتوقّع.'],
      ['Dokument', 'وثيقة', 'das (-ment)', 'Bitte unterschreiben Sie **das** Dokument.', 'من فضلك وقّع الوثيقة.'],
      ['Praktikant', 'متدرّب', 'der (-ant)', '**Der** Praktikant bleibt drei Monate.', 'المتدرّب يبقى ثلاثة أشهر.'],
      ['Erlaubnis', 'إذن', 'die (Ausnahme -nis)', 'Sie brauchen **eine** Erlaubnis.', 'تحتاج إلى إذن.'],
      ['Reichtum', 'ثراء', 'der (Ausnahme -um)', '**Der** Reichtum macht nicht immer glücklich.', 'الثراء لا يجعل الإنسان سعيدًا دائمًا.']
    ]
  },

  // [Endung, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['-ung / -heit / -keit', 'die', 'die Wohnung, die Krankheit, die Fähigkeit', 'الشقّة، المرض، القدرة', '🔴', 'immer die'],
    ['-schaft / -ion / -tät', 'die', 'die Mannschaft, die Nation, die Realität', 'الفريق، الأمّة، الواقع', '🔴', 'immer die'],
    ['-ik / -ie / -ur', 'die', 'die Politik, die Chemie, die Natur', 'السياسة، الكيمياء، الطبيعة', '🔴', 'fast immer die'],
    ['-ismus / -ling / -or', 'der', 'der Optimismus, der Schmetterling, der Autor', 'التفاؤل، الفراشة، المؤلّف', '🔵', 'immer der'],
    ['-ist / -ent / -ant', 'der', 'der Polizist, der Patient, der Lieferant', 'الشرطي، المريض، المورّد', '🔵', 'Personen, n-Deklination'],
    ['-chen / -lein', 'das', 'das Häuschen, das Büchlein', 'بيت صغير، كتيّب', '🟢', 'immer das'],
    ['-ment / -um', 'das', 'das Medikament, das Datum', 'الدواء، التاريخ', '🟢', 'Ausnahmen: der Irrtum'],
    ['Infinitiv als Nomen', 'das', 'das Schwimmen, das Rauchen', 'السباحة، التدخين', '🟢', 'immer das']
  ],
  praepHinweis: 'احفظ الاسم دائمًا مع أداته وجمعه: die Wohnung – die Wohnungen. النهايات تساعدك في أكثر من نصف الأسماء.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welcher Artikel?', ar: 'أيّ أداة؟', niveau: 'B2', items: [
      { s: '___ Meinung', o: ['die', 'der', 'das'], a: 0, w: '-ung ← die.' },
      { s: '___ Optimismus', o: ['der', 'die', 'das'], a: 0, w: '-ismus ← der.' },
      { s: '___ Medikament', o: ['das', 'der', 'die'], a: 0, w: '-ment ← das.' },
      { s: '___ Möglichkeit', o: ['die', 'der', 'das'], a: 0, w: '-keit ← die.' },
      { s: '___ Häuschen', o: ['das', 'die', 'der'], a: 0, w: '-chen ← das.' },
      { s: '___ Universität', o: ['die', 'das', 'der'], a: 0, w: '-tät ← die.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Genus nach Bedeutung', ar: 'الجنس حسب المعنى', niveau: 'B2', items: [
      { s: '___ Januar', o: ['der', 'die', 'das'], a: 0, w: 'Monat ← der.' },
      { s: '___ Schwimmen', o: ['das', 'der', 'die'], a: 0, w: 'Infinitiv ← das.' },
      { s: '___ Rose', o: ['die', 'der', 'das'], a: 0, w: 'Blume ← die.' },
      { s: '___ Silber', o: ['das', 'der', 'die'], a: 0, w: 'Metall ← das.' },
      { s: '___ Süden', o: ['der', 'die', 'das'], a: 0, w: 'Himmelsrichtung ← der.' },
      { s: '___ Drei', o: ['die', 'der', 'das'], a: 0, w: 'Zahl ← die.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Komposita', ar: 'الأسماء المركّبة', niveau: 'B2', items: [
      { s: '___ Haustür (das Haus + die Tür)', a: ['die'], w: 'letztes Wort: die Tür.' },
      { s: '___ Kindergarten (die Kinder + der Garten)', a: ['der'], w: 'der Garten.' },
      { s: '___ Arbeitszimmer (die Arbeit + das Zimmer)', a: ['das'], w: 'das Zimmer.' },
      { s: '___ Handynummer (das Handy + die Nummer)', a: ['die'], w: 'die Nummer.' },
      { s: '___ Bahnhof (die Bahn + der Hof)', a: ['der'], w: 'der Hof.' },
      { s: '___ Stadtzentrum (die Stadt + das Zentrum)', a: ['das'], w: 'das Zentrum.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'Welches Nomen hat einen anderen Artikel?', ar: 'أيّ اسم أداته مختلفة؟', niveau: 'B2', items: [
      { s: 'Welches Wort ist nicht „die“?', o: ['Optimismus', 'Hoffnung', 'Freiheit'], a: 0, w: 'der Optimismus.' },
      { s: 'Welches Wort ist nicht „das“?', o: ['Situation', 'Dokument', 'Brötchen'], a: 0, w: 'die Situation.' },
      { s: 'Welches Wort ist nicht „der“?', o: ['Museum', 'Lehrling', 'Motor'], a: 0, w: 'das Museum.' },
      { s: 'Welches Wort ist nicht „die“?', o: ['Ergebnis', 'Kultur', 'Energie'], a: 0, w: 'das Ergebnis.' },
      { s: 'Welches Wort ist nicht „das“?', o: ['Irrtum', 'Zentrum', 'Datum'], a: 0, w: 'der Irrtum (Ausnahme).' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Der Zeitung liegt auf dem Tisch.', f: 0, k: 'Die', w: '-ung ← die.' },
      { s: 'Ich habe das Ergebnis und der Dokument bekommen.', f: 5, k: 'das', w: '-ment ← das.' },
      { s: 'Die Tourismus ist wichtig für die Wirtschaft.', f: 0, k: 'Der', w: '-ismus ← der.' },
      { s: 'Das Freundschaft zwischen uns ist sehr stark.', f: 0, k: 'Die', w: '-schaft ← die.' },
      { s: 'Der Mädchen spielt im Garten.', f: 0, k: 'Das', w: '-chen ← das.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Eine Stadtführung', ar: 'جولة في المدينة', niveau: 'B2', stimme: 'w',
      saetze: [
        'Willkommen in Hannover! Wir beginnen unsere Führung am Bahnhof.',
        '**Das** Zentrum ist nur fünf Minuten entfernt.',
        'Links sehen Sie **das** Neue Rathaus, **das** bekannteste Gebäude der Stadt.',
        '**Die** Besichtigung der Kuppel dauert etwa eine halbe Stunde.',
        'Danach besuchen wir **das** Museum und machen eine kurze Pause.'
      ],
      fragen: [
        { s: 'Wo beginnt die Führung?', o: ['am Bahnhof', 'am Rathaus', 'im Museum'], a: 0, w: 'am Bahnhof.' },
        { s: 'Wie weit ist das Zentrum?', o: ['fünf Minuten', 'eine Stunde', 'zehn Kilometer'], a: 0, w: 'fünf Minuten.' },
        { s: 'Was ist das bekannteste Gebäude?', o: ['das Neue Rathaus', 'das Museum', 'der Bahnhof'], a: 0, w: 'das Neue Rathaus.' },
        { s: 'Wie lange dauert die Besichtigung der Kuppel?', o: ['eine halbe Stunde', 'zwei Stunden', 'zehn Minuten'], a: 0, w: 'eine halbe Stunde.' }
      ] },
    { id: 'h2', titel: 'Ein Vortrag', ar: 'محاضرة', niveau: 'B2', stimme: 'm',
      saetze: [
        'Heute spreche ich über **die** Entwicklung **des** Tourismus in Ägypten.',
        '**Die** Situation hat sich in den letzten Jahren verbessert.',
        '**Der** Tourismus ist eine wichtige Einnahmequelle für **die** Wirtschaft.',
        '**Die** Qualität der Hotels ist gestiegen.',
        '**Das** Ergebnis: Immer mehr Besucher kommen aus Europa.'
      ],
      fragen: [
        { s: 'Worüber spricht der Mann?', o: ['über den Tourismus in Ägypten', 'über die Landwirtschaft', 'über das Wetter'], a: 0, w: 'den Tourismus.' },
        { s: 'Wie hat sich die Situation entwickelt?', o: ['Sie hat sich verbessert.', 'Sie ist schlechter geworden.', 'Sie ist gleich geblieben.'], a: 0, w: 'verbessert.' },
        { s: 'Was ist gestiegen?', o: ['die Qualität der Hotels', 'die Preise', 'die Zahl der Hotels'], a: 0, w: 'die Qualität.' },
        { s: 'Woher kommen immer mehr Besucher?', o: ['aus Europa', 'aus Asien', 'aus Amerika'], a: 0, w: 'aus Europa.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: '___ Bedeutung', o: ['die', 'der', 'das'], a: 0, w: '-ung.' },
    { typ: 'mc', s: '___ Direktor', o: ['der', 'die', 'das'], a: 0, w: '-or.' },
    { typ: 'mc', s: '___ Instrument', o: ['das', 'der', 'die'], a: 0, w: '-ment.' },
    { typ: 'mc', s: '___ Krankheit', o: ['die', 'das', 'der'], a: 0, w: '-heit.' },
    { typ: 'mc', s: '___ Frühling', o: ['der', 'die', 'das'], a: 0, w: '-ling / Jahreszeit.' },
    { typ: 'mc', s: '___ Religion', o: ['die', 'der', 'das'], a: 0, w: '-ion.' },
    { typ: 'mc', s: '___ Kochen', o: ['das', 'der', 'die'], a: 0, w: 'Infinitiv.' },
    { typ: 'mc', s: '___ Politik', o: ['die', 'der', 'das'], a: 0, w: '-ik.' },
    { typ: 'mc', s: '___ Studium', o: ['das', 'der', 'die'], a: 0, w: '-um.' },
    { typ: 'mc', s: '___ Erlaubnis', o: ['die', 'das', 'der'], a: 0, w: 'Ausnahme: die Erlaubnis.' },
    { typ: 'mc', s: '___ Kühlschrank (kühl + der Schrank)', o: ['der', 'die', 'das'], a: 0, w: 'der Schrank.' },
    { typ: 'mc', s: '___ Dezember', o: ['der', 'die', 'das'], a: 0, w: 'Monat.' },
    { typ: 'luecke', s: '___ Wohnung ist groß.', a: ['Die', 'die'], w: '-ung.' },
    { typ: 'luecke', s: '___ Kapitalismus (Artikel)', a: ['der', 'Der'], w: '-ismus.' },
    { typ: 'luecke', s: '___ Kätzchen schläft. (Artikel)', a: ['Das', 'das'], w: '-chen.' },
    { typ: 'luecke', s: '___ Nationalität (Artikel)', a: ['die', 'Die'], w: '-tät.' },
    { typ: 'luecke', s: '___ Patient wartet. (Artikel)', a: ['Der', 'der'], w: '-ent.' },
    { typ: 'luecke', s: '___ Zentrum (Artikel)', a: ['das', 'Das'], w: '-um.' },
    { typ: 'luecke', s: '___ Mannschaft hat gewonnen. (Artikel)', a: ['Die', 'die'], w: '-schaft.' },
    { typ: 'luecke', s: '___ Gold ist teuer. (Artikel)', a: ['Das', 'das'], w: 'Metall.' }
  ]
};
