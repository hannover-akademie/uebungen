/* Grammatiktrainer – Modul Die wichtigsten temporalen Präpositionen (B2)
   Zeitpunkt: um, an, in, zu, gegen; Vergangenheit/Zukunft: vor, in, nach; Dauer: seit, ab, bis, von … an/bis, für, über, während; Kasus */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-temporale-praep'] = {
  id: 'b2-temporale-praep', titel: 'Die wichtigsten temporalen Präpositionen', ar: 'أهم حروف جرّ الزمن', niveau: 'B2',
  intro: 'نراجع في هذا الدرس أهمّ حروف جرّ الزمن بنظام واضح: نقطة في الزمن (متى؟)، والماضي والمستقبل (vor / in / nach)، والمدّة (منذ متى؟ إلى متى؟ كم من الوقت؟). وننتبه دائمًا إلى الحالة.',
  tabVerben: ['🗓️', 'أمثلة'],
  tabPraep: ['⏰', 'الحروف والحالة'],
  verbenTitel: 'Temporale Präpositionen in Beispielen',
  verbenAr: 'حروف جرّ الزمن في أمثلة',
  verbenText: 'العمود الثالث فيه الحالة والسؤال.',
  verbenSuche: 'Präposition suchen … · ابحث عن حرف',
  praepTitel: 'Präpositionen und Kasus',
  praepAr: 'الحروف والحالة',
  praepSvg: 'temp-um-am-im',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى حروف جرّ الزمن. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Zeitpunkt: um, am, im', ar: 'نقطة في الزمن: um و am و im', svg: 'temp-um-am-im',
      text: 'um للساعة، am للأيّام وأجزاء اليوم والتواريخ، im للشهور والفصول والسنوات مع Jahr. والسنوات وحدها بدون حرف جرّ أو مع im Jahr.',
      bsp: [['**Um** 8 Uhr, **am** Montag, **am** 3. Mai, **am** Abend', 'الساعة 8، يوم الاثنين، في 3 مايو، في المساء'],
            ['**Im** Juli, **im** Winter, **im** Jahr 2020', 'في يوليو، في الشتاء، في سنة 2020'],
            ['Er ist 1990 geboren. = Er ist **im** Jahr 1990 geboren.', 'وُلد سنة 1990.']] },
    { titel: 'zu und gegen', ar: 'zu و gegen', svg: '',
      text: 'zu للأعياد (zu Ostern، zum Geburtstag). gegen + A = حوالي (ساعة غير دقيقة).',
      bsp: [['**Zu** Weihnachten fahren viele nach Hause.', 'في عيد الميلاد يسافر كثيرون إلى بيوتهم.'],
            ['**Zum** Ramadan kommt die ganze Familie zusammen.', 'في رمضان تجتمع العائلة كلها.'],
            ['Ich komme **gegen** 18 Uhr.', 'آتي حوالي الساعة السادسة مساءً.']] },
    { titel: 'vor, in, nach', ar: 'vor و in و nach', svg: 'temp-strahl',
      text: 'vor + D = قبل (من الآن، في الماضي). in + D = بعد (من الآن، في المستقبل). nach + D = بعد (حدث معيّن).',
      bsp: [['**Vor** zwei Jahren bin ich nach Deutschland gekommen.', 'قبل سنتين جئت إلى ألمانيا.'],
            ['**In** zwei Wochen habe ich Prüfung.', 'بعد أسبوعين عندي امتحان.'],
            ['**Nach** dem Unterricht gehe ich einkaufen.', 'بعد الدرس أذهب للتسوّق.']] },
    { titel: 'seit, ab, bis', ar: 'seit و ab و bis', svg: 'temp-praep-2',
      text: 'seit + D = منذ (بدأ في الماضي ومستمرّ). ab + D = بدءًا من (الآن أو المستقبل). bis = حتى (بدون أداة) أو bis zu + D.',
      bsp: [['Ich lerne **seit** einem Jahr Deutsch.', 'أتعلّم الألمانية منذ سنة.'],
            ['**Ab** nächster Woche arbeite ich Vollzeit.', 'بدءًا من الأسبوع القادم أعمل دوامًا كاملًا.'],
            ['Das Büro ist **bis** Freitag geschlossen.', 'المكتب مغلق حتى الجمعة.']] },
    { titel: 'Dauer: für, über, während', ar: 'المدّة: für و über و während', svg: '',
      text: 'für + A = لمدّة (مخطّط لها). über + A = طوال (مع الأعياد وعطلة الأسبوع). während + G = أثناء.',
      bsp: [['Ich fahre **für** zwei Wochen in Urlaub.', 'أسافر في إجازة لمدّة أسبوعين.'],
            ['**Über** das Wochenende bleiben wir zu Hause.', 'طوال عطلة الأسبوع نبقى في البيت.'],
            ['**Während des** Unterrichts ist das Handy aus.', 'أثناء الدرس يكون الهاتف مغلقًا.']] }
  ],

  tabellen: [
    { titel: 'Frage und Präposition', ar: 'السؤال وحرف الجرّ',
      kopf: ['Frage', 'Präposition', 'Kasus', 'Beispiel'],
      zeilen: [['Wann?', 'um, am, im, zu, gegen', 'D / A (gegen)', 'am Montag, gegen 9 Uhr'], ['Wann? (Vergangenheit)', 'vor', 'D', 'vor einem Jahr'], ['Wann? (Zukunft)', 'in', 'D', 'in einer Stunde'], ['Seit wann?', 'seit', 'D', 'seit dem Sommer'], ['Ab wann?', 'ab', 'D', 'ab dem 1. Mai'], ['Bis wann?', 'bis (zu)', '— / D', 'bis Montag, bis zum Ende'], ['Wie lange?', 'für, über', 'A', 'für eine Woche, über Ostern'], ['Wann? (gleichzeitig)', 'während', 'G', 'während der Pause']] },
    { titel: 'Achtung: in, vor, nach', ar: 'انتبه: in و vor و nach',
      kopf: ['Satz', 'Bedeutung'],
      zeilen: [['Vor einer Woche war ich in Berlin.', 'قبل أسبوع (من الآن)'], ['In einer Woche fahre ich nach Berlin.', 'بعد أسبوع (من الآن)'], ['Nach einer Woche war ich wieder gesund.', 'بعد أسبوع (من حدث في الماضي)'], ['Nach dem Essen trinke ich Tee.', 'بعد الأكل']] }
  ],

  // [Präposition, Arabisch, Kasus/Frage, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['um', 'الساعة', '— / Wann?', 'Der Kurs beginnt **um** halb neun.', 'تبدأ الدورة الساعة الثامنة والنصف.'],
      ['am', 'في (يوم)', 'D / Wann?', '**Am** Wochenende besuche ich meine Eltern.', 'في عطلة الأسبوع أزور والديّ.'],
      ['im', 'في (شهر، فصل)', 'D / Wann?', '**Im** Sommer ist es in Kairo sehr heiß.', 'في الصيف يكون الجوّ حارًّا جدًّا في القاهرة.'],
      ['vor', 'قبل', 'D / Wann?', '**Vor** drei Jahren habe ich geheiratet.', 'تزوّجت قبل ثلاث سنوات.'],
      ['seit', 'منذ', 'D / Seit wann?', 'Ich wohne **seit** zwei Jahren in Hannover.', 'أسكن في هانوفر منذ سنتين.'],
      ['bis', 'حتى', '— / Bis wann?', 'Ich arbeite heute **bis** 17 Uhr.', 'أعمل اليوم حتى الساعة الخامسة.']
    ],
    b2: [
      ['gegen', 'حوالي', 'A / Wann?', 'Wir treffen uns **gegen** Mittag.', 'نلتقي حوالي الظهر.'],
      ['zu', 'في (عيد)', 'D / Wann?', '**Zum** Zuckerfest schenken wir den Kindern Geld.', 'في عيد الفطر نعطي الأطفال عيديّة.'],
      ['in', 'بعد (مستقبل)', 'D / Wann?', '**In** einem Monat ziehen wir um.', 'بعد شهر ننتقل إلى بيت جديد.'],
      ['ab', 'بدءًا من', 'D / Ab wann?', '**Ab** dem ersten Januar gilt die neue Regel.', 'بدءًا من أوّل يناير يسري القانون الجديد.'],
      ['von … an', 'من … فصاعدًا', 'D / Ab wann?', '**Von** heute **an** rauche ich nicht mehr.', 'من اليوم فصاعدًا لن أدخّن.'],
      ['für', 'لمدّة', 'A / Wie lange?', 'Sie geht **für** ein Jahr nach Deutschland.', 'تذهب إلى ألمانيا لمدّة سنة.'],
      ['über', 'طوال', 'A / Wie lange?', '**Über** die Feiertage ist die Praxis geschlossen.', 'طوال أيّام العطل تكون العيادة مغلقة.'],
      ['während', 'أثناء', 'G / Wann?', '**Während der** Fahrt hat er geschlafen.', 'أثناء الرحلة نام.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['um', 'الساعة', 'um 9 Uhr', 'الساعة 9', '🕘', 'Uhrzeit'],
    ['am (an + D)', 'في', 'am Freitag, am Morgen', 'يوم الجمعة، في الصباح', '📅', 'Tage, Tageszeiten, Datum'],
    ['im (in + D)', 'في', 'im Mai, im Herbst', 'في مايو، في الخريف', '🍂', 'Monate, Jahreszeiten'],
    ['vor + D', 'قبل', 'vor einer Woche', 'قبل أسبوع', '⏪', 'Vergangenheit'],
    ['in + D', 'بعد', 'in einer Woche', 'بعد أسبوع', '⏩', 'Zukunft'],
    ['nach + D', 'بعد', 'nach der Arbeit', 'بعد العمل', '➡️', 'nach einem Ereignis'],
    ['seit + D', 'منذ', 'seit drei Monaten', 'منذ ثلاثة أشهر', '⏳', 'bis jetzt'],
    ['für + A', 'لمدّة', 'für zwei Tage', 'لمدّة يومين', '🧳', 'geplante Dauer'],
    ['während + G', 'أثناء', 'während des Essens', 'أثناء الأكل', '🍽️', 'gleichzeitig']
  ],
  praepHinweis: 'معظم حروف الزمن مع Dativ. استثناءات: für و über و gegen و um مع Akkusativ، و während مع Genitiv.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'um, am oder im?', ar: 'um أم am أم im؟', niveau: 'B2', items: [
      { s: 'Der Zug fährt ___ 7:15 Uhr.', o: ['um', 'am', 'im'], a: 0, w: 'Uhrzeit ← um.' },
      { s: '___ Dienstag habe ich einen Termin.', o: ['Am', 'Im', 'Um'], a: 0, w: 'Tag ← am.' },
      { s: '___ August fahren wir nach Alexandria.', o: ['Im', 'Am', 'Um'], a: 0, w: 'Monat ← im.' },
      { s: '___ Abend lese ich gern.', o: ['Am', 'Im', 'Um'], a: 0, w: 'Tageszeit ← am.' },
      { s: '___ Frühling blühen die Bäume.', o: ['Im', 'Am', 'Zu'], a: 0, w: 'Jahreszeit ← im.' },
      { s: '___ 15. März ist mein Geburtstag.', o: ['Am', 'Im', 'Um'], a: 0, w: 'Datum ← am.' },
      { s: 'Wir sehen uns ___ Ostern.', o: ['zu', 'im', 'um'], a: 0, w: 'Feiertag ← zu.' },
      { s: 'Ich komme ___ 20 Uhr, vielleicht etwas später.', o: ['gegen', 'am', 'seit'], a: 0, w: 'ungefähr ← gegen.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'vor, in oder nach?', ar: 'vor أم in أم nach؟', niveau: 'B2', items: [
      { s: '___ zwei Jahren habe ich das Abitur gemacht.', o: ['Vor', 'In', 'Nach'], a: 0, w: 'Vergangenheit ← vor.' },
      { s: '___ zwei Wochen beginnt der neue Kurs.', o: ['In', 'Vor', 'Seit'], a: 0, w: 'Zukunft ← in.' },
      { s: '___ der Arbeit gehe ich ins Fitnessstudio.', o: ['Nach', 'In', 'Vor'], a: 0, w: 'nach einem Ereignis.' },
      { s: 'Das Paket kommt ___ drei Tagen.', o: ['in', 'vor', 'seit'], a: 0, w: 'Zukunft ← in.' },
      { s: '___ dem Essen wasche ich mir die Hände.', o: ['Vor', 'In', 'Seit'], a: 0, w: 'vor einem Ereignis.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'seit, ab, für oder während?', ar: 'seit أم ab أم für أم während؟', niveau: 'B2', items: [
      { s: 'Ich lerne ___ einem Jahr Deutsch.', o: ['seit', 'ab', 'für'], a: 0, w: 'bis jetzt ← seit.' },
      { s: '___ Montag gibt es neue Öffnungszeiten.', o: ['Ab', 'Seit', 'Für'], a: 0, w: 'Zukunft ← ab.' },
      { s: 'Wir fahren ___ eine Woche ans Meer.', o: ['für', 'seit', 'während'], a: 0, w: 'geplante Dauer ← für.' },
      { s: '___ des Films hat niemand gesprochen.', o: ['Während', 'Seit', 'Für'], a: 0, w: 'gleichzeitig ← während + G.' },
      { s: '___ die Feiertage besuchen wir die Familie.', o: ['Über', 'Seit', 'Während'], a: 0, w: 'über + A.' },
      { s: 'Er ist ___ drei Tagen krank.', o: ['seit', 'ab', 'vor'], a: 0, w: 'bis jetzt ← seit.' }
    ] },
    { id: 'u4', typ: 'luecke', titel: 'Ergänze den Artikel', ar: 'أكمل الأداة', niveau: 'B2', items: [
      { s: 'Seit ___ Umzug geht es mir besser. (der)', a: ['dem'], w: 'seit + D.' },
      { s: 'Während ___ Prüfung war ich nervös. (die)', a: ['der'], w: 'während + G.' },
      { s: 'Ich bleibe für ___ Woche in Berlin. (eine)', a: ['eine'], w: 'für + A.' },
      { s: 'Vor ___ Jahr habe ich ihn kennengelernt. (ein)', a: ['einem'], w: 'vor + D.' },
      { s: 'In ___ Stunde fährt der Zug. (eine)', a: ['einer'], w: 'in + D.' },
      { s: 'Nach ___ Unterricht gehen wir essen. (der)', a: ['dem'], w: 'nach + D.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Ich wohne seit zwei Jahre in Deutschland und arbeite hier.', f: 4, k: 'Jahren', w: 'seit + D Plural: Jahren.' },
      { s: 'Im Montag habe ich einen Termin beim Arzt.', f: 0, k: 'Am', w: 'Tag ← am.' },
      { s: 'Vor zwei Wochen fahre ich in Urlaub, ich freue mich schon.', f: 0, k: 'In', w: 'Zukunft ← in.' },
      { s: 'Während dem Unterricht dürfen wir nicht telefonieren.', f: 1, k: 'des', w: 'während + G.' },
      { s: 'Ich komme im Ostern zu euch, wenn ich Zeit habe.', f: 2, k: 'zu', w: 'Feiertag ← zu.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Mein Leben in Deutschland', ar: 'حياتي في ألمانيا', niveau: 'B2', stimme: 'w',
      saetze: [
        '**Vor** drei Jahren bin ich aus Kairo nach Deutschland gekommen.',
        '**Seit** einem Jahr arbeite ich als Krankenpflegerin in einem Krankenhaus.',
        '**Während der** Woche arbeite ich oft **bis** 20 Uhr.',
        '**Am** Wochenende treffe ich gern Freunde oder telefoniere mit meiner Familie.',
        '**In** zwei Monaten fliege ich **für** drei Wochen nach Hause, **zum** Zuckerfest.'
      ],
      fragen: [
        { s: 'Wann ist die Frau nach Deutschland gekommen?', o: ['vor drei Jahren', 'vor einem Jahr', 'in zwei Monaten'], a: 0, w: 'Vor drei Jahren.' },
        { s: 'Seit wann arbeitet sie im Krankenhaus?', o: ['seit einem Jahr', 'seit drei Jahren', 'seit zwei Monaten'], a: 0, w: 'Seit einem Jahr.' },
        { s: 'Wie lange bleibt sie in Ägypten?', o: ['drei Wochen', 'zwei Monate', 'ein Jahr'], a: 0, w: 'für drei Wochen.' },
        { s: 'Warum fliegt sie nach Hause?', o: ['zum Zuckerfest', 'zu einer Hochzeit', 'wegen der Arbeit'], a: 0, w: 'zum Zuckerfest.' }
      ] },
    { id: 'h2', titel: 'Neue Öffnungszeiten', ar: 'مواعيد عمل جديدة', niveau: 'B2', stimme: 'm',
      saetze: [
        'Liebe Kundinnen und Kunden, **ab** dem ersten März haben wir neue Öffnungszeiten.',
        'Wir öffnen dann montags bis freitags schon **um** sieben Uhr.',
        '**Über** die Osterfeiertage bleibt das Geschäft geschlossen.',
        '**Während der** Umbauarbeiten im Februar ist nur der Eingang an der Seite geöffnet.',
        'Die Arbeiten dauern voraussichtlich **bis** Ende Februar.'
      ],
      fragen: [
        { s: 'Ab wann gelten die neuen Öffnungszeiten?', o: ['ab dem ersten März', 'ab Ostern', 'ab Februar'], a: 0, w: 'ab dem ersten März.' },
        { s: 'Wann öffnet das Geschäft dann?', o: ['um sieben Uhr', 'um acht Uhr', 'um neun Uhr'], a: 0, w: 'um sieben Uhr.' },
        { s: 'Wann ist das Geschäft geschlossen?', o: ['über die Osterfeiertage', 'im März', 'jeden Montag'], a: 0, w: 'Über die Osterfeiertage.' },
        { s: 'Bis wann dauern die Arbeiten?', o: ['bis Ende Februar', 'bis Ostern', 'bis Mitte März'], a: 0, w: 'bis Ende Februar.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Der Film beginnt ___ 20 Uhr.', o: ['um', 'am', 'im'], a: 0, w: 'Uhrzeit.' },
    { typ: 'mc', s: '___ Sonntag schlafe ich lange.', o: ['Am', 'Im', 'Um'], a: 0, w: 'Tag.' },
    { typ: 'mc', s: '___ Winter ist es in Deutschland kalt.', o: ['Im', 'Am', 'Um'], a: 0, w: 'Jahreszeit.' },
    { typ: 'mc', s: '___ einem Monat war ich in Kairo.', o: ['Vor', 'In', 'Seit'], a: 0, w: 'Vergangenheit.' },
    { typ: 'mc', s: '___ einem Monat fliege ich nach Kairo.', o: ['In', 'Vor', 'Seit'], a: 0, w: 'Zukunft.' },
    { typ: 'mc', s: 'Ich wohne ___ 2020 in Hannover.', o: ['seit', 'ab', 'vor'], a: 0, w: 'bis jetzt.' },
    { typ: 'mc', s: '___ nächster Woche arbeite ich nur halbtags.', o: ['Ab', 'Seit', 'Vor'], a: 0, w: 'Zukunft ← ab.' },
    { typ: 'mc', s: 'Wir fahren ___ zehn Tage in Urlaub.', o: ['für', 'seit', 'während'], a: 0, w: 'geplante Dauer.' },
    { typ: 'mc', s: '___ des Essens sieht er fern.', o: ['Während', 'Seit', 'Für'], a: 0, w: 'während + G.' },
    { typ: 'mc', s: 'Ich bin ___ 18 Uhr zu Hause, nicht genau.', o: ['gegen', 'um', 'am'], a: 0, w: 'ungefähr.' },
    { typ: 'mc', s: '___ Weihnachten fahren wir zu den Großeltern.', o: ['Zu', 'Im', 'Um'], a: 0, w: 'Feiertag ← zu.' },
    { typ: 'mc', s: 'Die Praxis ist ___ Freitag geschlossen.', o: ['bis', 'seit', 'vor'], a: 0, w: 'bis.' },
    { typ: 'luecke', s: 'Seit ___ Sommer lebe ich hier. (der)', a: ['dem'], w: 'seit + D.' },
    { typ: 'luecke', s: 'Vor ___ Woche war ich krank. (eine)', a: ['einer'], w: 'vor + D.' },
    { typ: 'luecke', s: 'Während ___ Urlaubs habe ich viel gelesen. (der)', a: ['des'], w: 'während + G.' },
    { typ: 'luecke', s: 'Ich bleibe für ___ Monat. (ein)', a: ['einen'], w: 'für + A.' },
    { typ: 'luecke', s: '___ Montag habe ich frei. (an + dem)', a: ['Am', 'am'], w: 'am.' },
    { typ: 'luecke', s: 'Nach ___ Arbeit bin ich müde. (die)', a: ['der'], w: 'nach + D.' },
    { typ: 'luecke', s: 'Von heute ___ esse ich gesünder.', a: ['an'], w: 'von … an.' },
    { typ: 'luecke', s: 'Über ___ Wochenende bleiben wir hier. (das)', a: ['das'], w: 'über + A.' }
  ]
};
