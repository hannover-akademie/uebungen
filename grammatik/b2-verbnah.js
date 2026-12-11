/* Grammatiktrainer – Modul Informationen direkt zum Verb (B2, Kapitel B·5)
   Prädikativ · Richtung/Ort als Ergänzung · Präpositionalergänzung · feste Verbindungen · Funktionsverbgefüge – stehen am Ende des Mittelfelds */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-verbnah'] = {
  id: 'b2-verbnah', titel: 'Informationen direkt zum Verb', ar: 'معلومات مرتبطة مباشرة بالفعل', niveau: 'B2',
  intro: 'بعض أجزاء الجملة مرتبطة بالفعل ارتباطًا قويًّا، فهي تكمل معناه. لذلك تقف في آخر وسط الجملة، قريبة جدًّا من الفعل أو من الجزء الأخير منه، وبعد كل الظروف الأخرى.',
  tabVerben: ['🧲', 'تراكيب قريبة من الفعل'],
  tabPraep: ['📌', 'الأنواع'],
  verbenTitel: 'Feste Verbindungen mit dem Verb',
  verbenAr: 'تراكيب ثابتة مع الفعل',
  verbenText: 'العمود الثالث يبيّن نوع التركيب.',
  verbenSuche: 'Verbindung suchen … · ابحث عن تركيب',
  praepTitel: 'Was steht direkt beim Verb?',
  praepAr: 'ما الذي يقف بجوار الفعل مباشرةً؟',
  praepSvg: 'mittelfeld',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى الأجزاء التي تقف قبل الفعل مباشرةً في آخر الجملة. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Prädikativ: sein, werden, bleiben', ar: 'الخبر مع sein و werden و bleiben', svg: '',
      text: 'الاسم أو الصفة بعد sein وwerden وbleiben يكمل الفعل. لذلك يقف في آخر وسط الجملة، بعد الظروف.',
      bsp: [['Mein Bruder ist seit zwei Jahren **Arzt**.', 'أخي طبيب منذ سنتين.'],
            ['Sie ist nach der Operation lange **krank** geblieben.', 'بقيت مريضة طويلًا بعد العملية.'],
            ['Er will später unbedingt **Ingenieur** werden.', 'يريد أن يصبح مهندسًا في المستقبل.']] },
    { titel: 'Richtung und Ort als Ergänzung', ar: 'الاتجاه والمكان المرتبطان بالفعل', svg: 'wo-wohin',
      text: 'مع أفعال مثل fahren وgehen وwohnen وlegen يكون المكان أو الاتجاه جزءًا من المعنى. لذلك يقف في الآخر، حتى بعد ظرف الطريقة.',
      bsp: [['Wir fahren morgen mit dem Auto **nach Alexandria**.', 'نسافر غدًا بالسيّارة إلى الإسكندرية.'],
            ['Meine Eltern wohnen schon lange **in Gizeh**.', 'والداي يسكنان في الجيزة منذ زمن طويل.'],
            ['Leg das Handy bitte sofort **auf den Tisch**!', 'ضع الهاتف على الطاولة فورًا من فضلك!']] },
    { titel: 'Präpositionalergänzung', ar: 'المفعول مع حرف جرّ ثابت', svg: 'verb-praep',
      text: 'الأفعال التي لها حرف جرّ ثابت (warten auf، sich interessieren für) تضع هذا الجزء غالبًا في آخر وسط الجملة.',
      bsp: [['Ich warte schon seit einer Stunde **auf den Bus**.', 'أنتظر الحافلة منذ ساعة.'],
            ['Sie interessiert sich schon immer **für Geschichte**.', 'هي مهتمّة بالتاريخ منذ زمن.']] },
    { titel: 'Feste Verbindungen', ar: 'تراكيب ثابتة: اسم + فعل', svg: '',
      text: 'في تراكيب مثل Auto fahren وKlavier spielen وDeutsch sprechen يكون الاسم جزءًا من الفعل تقريبًا. لذلك يقف مباشرةً قبل الفعل، وأداة النفي nicht تأتي قبله.',
      bsp: [['Mein Vater kann seit dem Unfall nicht mehr **Auto fahren**.', 'أبي لم يعد يستطيع قيادة السيّارة منذ الحادث.'],
            ['Wir haben gestern den ganzen Abend **Karten gespielt**.', 'لعبنا الورق أمس طوال المساء.']] },
    { titel: 'Funktionsverbgefüge', ar: 'تراكيب الاسم والفعل', svg: '',
      text: 'في Funktionsverbgefüge يحمل الاسم المعنى، والفعل ضعيف المعنى (nehmen، kommen، bringen، stellen). الاسم مع حرف الجرّ يقف في آخر وسط الجملة.',
      bsp: [['Das Thema kommt morgen in der Sitzung **zur Sprache**.', 'سيُطرح الموضوع غدًا في الاجتماع.'],
            ['Bitte nehmen Sie auf die anderen Fahrgäste **Rücksicht**.', 'من فضلك راعِ الركّاب الآخرين.']] }
  ],

  tabellen: [
    { titel: 'Die Ordnung im Mittelfeld', ar: 'الترتيب في وسط الجملة',
      kopf: ['Pronomen', 'Angaben (TeKaMoLo)', 'nicht', 'verbnahe Teile', 'Verb (Ende)'],
      zeilen: [['ich', 'morgen mit dem Zug', '', 'nach Berlin', 'fahren'], ['–', 'seit Jahren', '', 'Lehrerin', 'gewesen'], ['dich', 'heute', 'nicht', 'nach Hause', 'bringen'], ['–', 'leider', 'nicht', 'Auto', 'fahren'], ['–', 'schon lange', '', 'auf die Antwort', 'gewartet']] },
    { titel: 'Verbnah oder nicht?', ar: 'مرتبط بالفعل أم ظرف حرّ؟',
      kopf: ['Satz', 'Teil', 'Typ'],
      zeilen: [['Er wohnt **in Kairo**.', 'in Kairo', 'Ergänzung (ohne geht es nicht)'], ['Er arbeitet **in Kairo**.', 'in Kairo', 'Angabe (frei)'], ['Sie ist **müde**.', 'müde', 'Prädikativ'], ['Ich fahre **nach Hause**.', 'nach Hause', 'Richtung (Ergänzung)'], ['Ich warte **auf dich**.', 'auf dich', 'Präpositionalergänzung']] }
  ],

  // [Verbindung, Arabisch, Typ, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['Auto fahren', 'يقود السيّارة', 'feste Verbindung', 'Ich kann noch nicht gut **Auto fahren**.', 'لا أستطيع بعد أن أقود السيّارة جيّدًا.'],
      ['Rad fahren', 'يركب الدرّاجة', 'feste Verbindung', 'Die Kinder wollen heute **Rad fahren**.', 'يريد الأطفال ركوب الدرّاجة اليوم.'],
      ['Klavier spielen', 'يعزف البيانو', 'feste Verbindung', 'Meine Tochter lernt seit einem Jahr **Klavier spielen**.', 'ابنتي تتعلّم العزف على البيانو منذ سنة.'],
      ['nach Hause gehen', 'يذهب إلى البيت', 'Richtung', 'Ich möchte jetzt endlich **nach Hause gehen**.', 'أريد أخيرًا أن أذهب إلى البيت الآن.'],
      ['zu Hause bleiben', 'يبقى في البيت', 'Ort', 'Heute bleibe ich wegen der Erkältung **zu Hause**.', 'اليوم أبقى في البيت بسبب الزكام.'],
      ['Lehrer werden', 'يصبح معلّمًا', 'Prädikativ', 'Er möchte nach dem Studium **Lehrer werden**.', 'يريد أن يصبح معلّمًا بعد الدراسة.']
    ],
    b2: [
      ['in Frage kommen', 'يكون واردًا / ممكنًا', 'Funktionsverbgefüge', 'Ein Umzug kommt für uns im Moment nicht **in Frage**.', 'الانتقال ليس واردًا بالنسبة إلينا الآن.'],
      ['Rücksicht nehmen auf', 'يراعي', 'Funktionsverbgefüge', 'Man muss im Bus **auf ältere Menschen Rücksicht nehmen**.', 'يجب أن نراعي كبار السنّ في الحافلة.'],
      ['zur Verfügung stehen', 'يكون متاحًا', 'Funktionsverbgefüge', 'Ich stehe Ihnen für Fragen gern **zur Verfügung**.', 'أنا تحت تصرّفك لأيّ أسئلة.'],
      ['in Kraft treten', 'يدخل حيّز التنفيذ', 'Funktionsverbgefüge', 'Das neue Gesetz tritt am 1. Januar **in Kraft**.', 'يدخل القانون الجديد حيّز التنفيذ في أوّل يناير.'],
      ['Bescheid sagen', 'يُخبر', 'feste Verbindung', 'Sag mir bitte rechtzeitig **Bescheid**.', 'أخبرني في الوقت المناسب من فضلك.'],
      ['Wert legen auf', 'يهتمّ بـ / يعطي قيمة لـ', 'Funktionsverbgefüge', 'Unsere Firma legt großen **Wert auf Pünktlichkeit**.', 'شركتنا تهتمّ كثيرًا بالدقّة في المواعيد.'],
      ['ums Leben kommen', 'يلقى حتفه', 'Funktionsverbgefüge', 'Bei dem Unfall ist zum Glück niemand **ums Leben gekommen**.', 'لحسن الحظ لم يمت أحد في الحادث.']
    ]
  },

  // [Typ, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Prädikativ', 'الخبر', 'Sie ist seit gestern **krank**.', 'هي مريضة منذ أمس.', '🩺', 'sein, werden, bleiben'],
    ['Richtung', 'الاتجاه', 'Wir fahren morgen **nach Luxor**.', 'نسافر غدًا إلى الأقصر.', '➡️', 'fahren, gehen, fliegen'],
    ['Ort als Ergänzung', 'المكان المطلوب', 'Sie wohnt jetzt **in München**.', 'تسكن الآن في ميونخ.', '🏠', 'wohnen, sitzen, liegen'],
    ['Präpositionalergänzung', 'حرف جرّ ثابت', 'Ich denke oft **an meine Familie**.', 'أفكّر كثيرًا في عائلتي.', '🔗', 'denken an, warten auf'],
    ['feste Verbindung', 'تركيب ثابت', 'Er kann nicht **Fahrrad fahren**.', 'لا يستطيع ركوب الدرّاجة.', '🚲', 'nicht davor'],
    ['Funktionsverbgefüge', 'اسم + فعل', 'Das kommt nicht **in Frage**.', 'هذا غير وارد.', '📄', 'B2–C1']
  ],
  praepHinweis: 'إذا لم يكتمل معنى الفعل بدون هذا الجزء، فمكانه في الآخر، قبل الفعل مباشرةً.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Wo steht der verbnahe Teil?', ar: 'اختر الجملة الصحيحة', niveau: 'B2', items: [
      { s: 'Sie fährt …', o: ['morgen mit dem Zug nach Hamburg.', 'nach Hamburg morgen mit dem Zug.', 'morgen nach Hamburg mit dem Zug.'], a: 0, w: 'Richtung ganz am Ende.' },
      { s: 'Mein Onkel ist …', o: ['seit 20 Jahren Taxifahrer.', 'Taxifahrer seit 20 Jahren.', 'seit Taxifahrer 20 Jahren.'], a: 0, w: 'Prädikativ am Ende.' },
      { s: 'Ich warte …', o: ['schon seit Wochen auf eine Antwort.', 'auf eine Antwort schon seit Wochen.', 'schon auf eine Antwort seit Wochen.'], a: 0, w: 'Präpositionalergänzung am Ende.' },
      { s: 'Mein Opa kann …', o: ['leider nicht mehr Auto fahren.', 'leider Auto nicht mehr fahren.', 'Auto leider nicht mehr fahren.'], a: 0, w: 'nicht vor der festen Verbindung.' },
      { s: 'Wir wohnen …', o: ['seit 2020 in einer kleinen Wohnung.', 'in einer kleinen Wohnung seit 2020.', 'seit in einer kleinen Wohnung 2020.'], a: 0, w: 'Ort als Ergänzung am Ende.' },
      { s: 'Dieser Vorschlag kommt …', o: ['für mich nicht in Frage.', 'in Frage für mich nicht.', 'nicht in Frage für mich.'], a: 0, w: 'Funktionsverbgefüge am Ende.' },
      { s: 'Er ist …', o: ['nach dem Essen sofort müde geworden.', 'müde nach dem Essen sofort geworden.', 'sofort müde nach dem Essen geworden.'], a: 0, w: 'Prädikativ direkt vor dem Partizip.' }
    ] },
    { id: 'u2', typ: 'satzbau', titel: 'Bilde Sätze mit Ergänzung', ar: 'رتّب الكلمات', niveau: 'B2', items: [
      { w: ['Ich', 'fahre', 'morgen', 'mit', 'dem', 'Bus', 'nach', 'Kairo'], p: '.', alt: [['Morgen', 'fahre', 'ich', 'mit', 'dem', 'Bus', 'nach', 'Kairo']], ar: 'أسافر غدًا بالحافلة إلى القاهرة.', g: 'Richtung am Ende.' },
      { w: ['Sie', 'ist', 'seit', 'drei', 'Jahren', 'Lehrerin'], p: '.', alt: [['Seit', 'drei', 'Jahren', 'ist', 'sie', 'Lehrerin']], ar: 'هي معلّمة منذ ثلاث سنوات.', g: 'Prädikativ am Ende.' },
      { w: ['Wir', 'warten', 'schon', 'lange', 'auf', 'den', 'Zug'], p: '.', alt: [], ar: 'ننتظر القطار منذ مدّة طويلة.', g: 'Präpositionalergänzung am Ende.' },
      { w: ['Er', 'kann', 'noch', 'nicht', 'Fahrrad', 'fahren'], p: '.', alt: [], ar: 'لا يستطيع بعد ركوب الدرّاجة.', g: 'nicht + Fahrrad fahren.' },
      { w: ['Ich', 'stehe', 'Ihnen', 'gern', 'zur', 'Verfügung'], p: '.', alt: [['Gern', 'stehe', 'ich', 'Ihnen', 'zur', 'Verfügung']], ar: 'أنا تحت تصرّفك بكل سرور.', g: 'zur Verfügung stehen.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'Ergänzung oder freie Angabe?', ar: 'هل الجزء الملوّن مرتبط بالفعل أم ظرف حرّ؟', niveau: 'B2',
      gruppen: ['verbnah (Ergänzung)', 'freie Angabe'], items: [
      { s: 'Er wohnt *in Gizeh*.', a: 0, w: 'wohnen braucht einen Ort.' },
      { s: 'Wir fahren *nach Hause*.', a: 0, w: 'Richtung zu fahren.' },
      { s: 'Sie ist *Ärztin*.', a: 0, w: 'Prädikativ.' },
      { s: 'Ich warte *auf dich*.', a: 0, w: 'warten auf.' },
      { s: 'Er arbeitet *in Gizeh*.', a: 1, w: 'arbeiten geht auch ohne Ort.' },
      { s: 'Wir essen *um acht Uhr*.', a: 1, w: 'Zeitangabe.' },
      { s: 'Sie lacht *vor Freude*.', a: 1, w: 'kausale Angabe.' },
      { s: 'Ich lerne *mit meiner Freundin*.', a: 1, w: 'modale Angabe.' }
    ] },
    { id: 'u4', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الجزء الموجود في المكان الخطأ', niveau: 'B2', items: [
      { s: 'Ich fahre nach Berlin morgen mit dem Auto.', f: 2, k: 'nach Berlin ans Ende', w: 'Richtung steht am Ende.' },
      { s: 'Sie ist krank seit gestern leider immer noch.', f: 2, k: 'krank ans Ende', w: 'Prädikativ am Ende: … immer noch krank.' },
      { s: 'Er kann Auto nicht fahren, weil er keinen Führerschein hat.', f: 2, k: 'nicht Auto fahren', w: 'nicht steht vor Auto.' },
      { s: 'Wir warten auf den Bus schon seit zwanzig Minuten.', f: 2, k: 'auf den Bus ans Ende', w: 'Präpositionalergänzung am Ende.' },
      { s: 'Das kommt in Frage leider nicht für mich.', f: 2, k: 'in Frage ans Ende', w: 'Funktionsverbgefüge am Ende.' }
    ] },
    { id: 'u5', typ: 'luecke', titel: 'Ergänze das Funktionsverbgefüge', ar: 'أكمل التركيب الثابت', niveau: 'B2', items: [
      { s: 'Ich stehe Ihnen gern zur ___. (Verfügung)', a: ['Verfügung'], w: 'zur Verfügung stehen.' },
      { s: 'Ein Umzug kommt für uns nicht in ___. (Frage)', a: ['Frage'], w: 'in Frage kommen.' },
      { s: 'Bitte nehmen Sie auf Ihre Nachbarn ___. (Rücksicht)', a: ['Rücksicht'], w: 'Rücksicht nehmen auf.' },
      { s: 'Das Gesetz tritt im Januar in ___. (Kraft)', a: ['Kraft'], w: 'in Kraft treten.' },
      { s: 'Sag mir bitte rechtzeitig ___. (Bescheid)', a: ['Bescheid'], w: 'Bescheid sagen.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Die Familie stellt sich vor', ar: 'العائلة تعرّف بنفسها', niveau: 'B2', stimme: 'w',
      saetze: [
        'Mein Mann ist seit fünfzehn Jahren **Elektriker**.',
        'Wir wohnen seit unserer Hochzeit **in einem Vorort von Kairo**.',
        'Unser Sohn möchte nach dem Abitur unbedingt **Arzt werden**.',
        'Unsere Tochter lernt seit einem Jahr **Klavier spielen**.',
        'Im Sommer fahren wir jedes Jahr zusammen **ans Rote Meer**.'
      ],
      fragen: [
        { s: 'Was ist der Mann von Beruf?', o: ['Elektriker', 'Arzt', 'Lehrer'], a: 0, w: 'Mein Mann ist seit fünfzehn Jahren Elektriker.' },
        { s: 'Wo wohnt die Familie?', o: ['in einem Vorort von Kairo', 'in Alexandria', 'in Deutschland'], a: 0, w: 'in einem Vorort von Kairo.' },
        { s: 'Was möchte der Sohn werden?', o: ['Arzt', 'Elektriker', 'Pilot'], a: 0, w: 'Arzt werden.' },
        { s: 'Wohin fährt die Familie im Sommer?', o: ['ans Rote Meer', 'nach Assuan', 'nach Europa'], a: 0, w: 'ans Rote Meer.' }
      ] },
    { id: 'h2', titel: 'Eine E-Mail an den Kunden', ar: 'بريد إلكتروني إلى زبون', niveau: 'B2', stimme: 'm',
      saetze: [
        'Sehr geehrte Frau Hassan, vielen Dank für Ihr Interesse an unserem Angebot.',
        'Leider kommt eine Lieferung vor dem 15. März **nicht in Frage**.',
        'Die neuen Geräte kommen erst Anfang März **in unser Lager**.',
        'Wir legen großen **Wert auf Qualität** und prüfen jedes Gerät genau.',
        'Für weitere Fragen stehe ich Ihnen jederzeit gern **zur Verfügung**.'
      ],
      fragen: [
        { s: 'Wann ist eine Lieferung nicht möglich?', o: ['vor dem 15. März', 'nach dem 15. März', 'im April'], a: 0, w: 'vor dem 15. März nicht in Frage.' },
        { s: 'Wann kommen die Geräte ins Lager?', o: ['Anfang März', 'Ende März', 'im Januar'], a: 0, w: 'erst Anfang März.' },
        { s: 'Worauf legt die Firma Wert?', o: ['auf Qualität', 'auf niedrige Preise', 'auf schnelle Lieferung'], a: 0, w: 'großen Wert auf Qualität.' },
        { s: 'Was bietet der Mann an?', o: ['Er steht für Fragen zur Verfügung.', 'Er gibt einen Rabatt.', 'Er kommt vorbei.'], a: 0, w: 'stehe Ihnen gern zur Verfügung.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Wir fahren ___.', o: ['heute mit dem Zug nach Luxor', 'nach Luxor heute mit dem Zug', 'heute nach Luxor mit dem Zug'], a: 0, w: 'Richtung am Ende.' },
    { typ: 'mc', s: 'Sie ist ___.', o: ['seit Montag krank', 'krank seit Montag', 'seit krank Montag'], a: 0, w: 'Prädikativ am Ende.' },
    { typ: 'mc', s: 'Er kann ___.', o: ['nicht Klavier spielen', 'Klavier nicht spielen', 'spielen nicht Klavier'], a: 0, w: 'nicht vor der festen Verbindung.' },
    { typ: 'mc', s: 'Ich warte ___.', o: ['schon lange auf dich', 'auf dich schon lange', 'schon auf lange dich'], a: 0, w: 'Präpositionalergänzung am Ende.' },
    { typ: 'mc', s: 'In welchem Satz ist „in Kairo“ eine Ergänzung?', o: ['Er wohnt in Kairo.', 'Er arbeitet in Kairo.', 'Er isst in Kairo.'], a: 0, w: 'wohnen braucht einen Ort.' },
    { typ: 'mc', s: 'Das neue Gesetz tritt nächstes Jahr ___.', o: ['in Kraft', 'zur Kraft', 'an Kraft'], a: 0, w: 'in Kraft treten.' },
    { typ: 'mc', s: 'Ich stehe Ihnen gern ___.', o: ['zur Verfügung', 'in Verfügung', 'auf Verfügung'], a: 0, w: 'zur Verfügung stehen.' },
    { typ: 'mc', s: 'Er möchte später ___.', o: ['Pilot werden', 'werden Pilot', 'Pilot zu werden'], a: 0, w: 'Prädikativ vor dem Infinitiv.' },
    { typ: 'mc', s: 'Leg die Schlüssel bitte ___!', o: ['sofort auf den Tisch', 'auf den Tisch sofort', 'sofort den Tisch auf'], a: 0, w: 'Richtung am Ende.' },
    { typ: 'mc', s: 'Wir haben gestern den ganzen Abend ___.', o: ['Karten gespielt', 'gespielt Karten', 'Karten zu spielen'], a: 0, w: 'feste Verbindung vor dem Partizip.' },
    { typ: 'mc', s: 'Das kommt für mich ___.', o: ['nicht in Frage', 'in Frage nicht', 'nicht Frage in'], a: 0, w: 'nicht vor in Frage.' },
    { typ: 'mc', s: 'Man muss ___ Rücksicht nehmen.', o: ['auf Kinder', 'für Kinder', 'an Kinder'], a: 0, w: 'Rücksicht nehmen auf.' },
    { typ: 'luecke', s: 'Mein Bruder ist seit einem Jahr ___. (Polizist)', a: ['Polizist'], w: 'Prädikativ am Ende.' },
    { typ: 'luecke', s: 'Ich fahre morgen mit dem Auto ___ Alexandria. (nach)', a: ['nach'], w: 'Richtung: nach + Stadt.' },
    { typ: 'luecke', s: 'Sie interessiert sich sehr ___ Kunst. (für)', a: ['für'], w: 'sich interessieren für.' },
    { typ: 'luecke', s: 'Bitte sag mir morgen ___. (Bescheid)', a: ['Bescheid'], w: 'Bescheid sagen.' },
    { typ: 'luecke', s: 'Wir legen großen Wert ___ Pünktlichkeit. (auf)', a: ['auf'], w: 'Wert legen auf.' },
    { typ: 'luecke', s: 'Er kann seit dem Unfall nicht mehr Auto ___. (fahren)', a: ['fahren'], w: 'Auto fahren.' },
    { typ: 'luecke', s: 'Ich denke oft ___ meine Großeltern. (an)', a: ['an'], w: 'denken an.' },
    { typ: 'luecke', s: 'Bei dem Unfall ist niemand ums Leben ___. (kommen, Partizip)', a: ['gekommen'], w: 'ums Leben kommen.' }
  ]
};
