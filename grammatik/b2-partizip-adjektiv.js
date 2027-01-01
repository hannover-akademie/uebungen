/* Grammatiktrainer – Modul Partizip I und II als Adjektiv (B2)
   Partizip I (Infinitiv + d: das weinende Kind = aktiv, gleichzeitig), Partizip II (das reparierte Auto = passiv/abgeschlossen; die angekommenen Gäste = aktiv bei sein-Verben); Umformung Relativsatz ↔ Partizipialattribut */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-partizip-adjektiv'] = {
  id: 'b2-partizip-adjektiv', titel: 'Partizip I und II als Adjektiv', ar: 'اسم الفاعل واسم المفعول كصفة', niveau: 'B2',
  intro: 'يمكن أن نستخدم Partizip كصفة قبل الاسم: das weinende Kind (الطفل الباكي)، das reparierte Auto (السيّارة المُصلَحة). Partizip I (المصدر + d) معناه نشط ويحدث الآن. Partizip II معناه غالبًا مبنيّ للمجهول أو منتهٍ. وكلاهما يأخذ نهاية الصفة. في النصوص الرسمية نستخدمه بدل جملة الوصل.',
  tabVerben: ['🧪', 'أمثلة'],
  tabPraep: ['🔁', 'التحويل'],
  verbenTitel: 'Partizipien als Adjektive',
  verbenAr: 'Partizip كصفة',
  verbenText: 'العمود الثالث يبيّن النوع.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن تعبير',
  praepTitel: 'Partizip I oder II?',
  praepAr: 'Partizip I أم II؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى الصفات المصنوعة من الأفعال. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Partizip I', ar: 'Partizip I = اسم الفاعل', svg: '',
      text: 'المصدر + d: weinen → weinend. المعنى نشط: الاسم يفعل الشيء الآن. قبل الاسم يأخذ نهاية الصفة.',
      bsp: [['das **weinende** Kind = das Kind, das weint', 'الطفل الباكي = الطفل الذي يبكي'],
            ['Wir suchen einen **passenden** Termin.', 'نبحث عن موعد مناسب.'],
            ['Bei **steigenden** Preisen sparen viele.', 'مع ارتفاع الأسعار يدّخر كثيرون.']] },
    { titel: 'Partizip II', ar: 'Partizip II = اسم المفعول', svg: 'perf-partizip',
      text: 'Partizip II قبل الاسم معناه غالبًا مبنيّ للمجهول: das reparierte Auto = das Auto, das repariert wurde. مع أفعال sein (ankommen، einschlafen) معناه نشط ومنتهٍ: die angekommenen Gäste.',
      bsp: [['das **reparierte** Auto = das Auto, das repariert wurde', 'السيّارة المُصلَحة'],
            ['Ich esse gern **gekochte** Eier.', 'أحبّ أكل البيض المسلوق.'],
            ['Die **angekommenen** Gäste warten im Saal.', 'الضيوف الذين وصلوا ينتظرون في القاعة.']] },
    { titel: 'Relativsatz → Partizip', ar: 'من جملة الوصل إلى Partizip', svg: 'nebensatz',
      text: 'في النصوص الرسمية نختصر جملة الوصل: الفعل يصبح Partizip قبل الاسم، وباقي الكلمات تأتي قبله.',
      bsp: [['der Zug, der gerade ankommt → der gerade **ankommende** Zug', 'القطار الذي يصل الآن'],
            ['die Briefe, die gestern geschrieben wurden → die gestern **geschriebenen** Briefe', 'الرسائل التي كُتبت أمس'],
            ['die Kinder, die im Garten spielen → die im Garten **spielenden** Kinder', 'الأطفال الذين يلعبون في الحديقة']] },
    { titel: 'Feste Ausdrücke', ar: 'تعبيرات ثابتة', svg: '',
      text: 'كثير من Partizipien أصبحت صفات عادية: spannend، überzeugend، folgend، dringend، bekannt، verheiratet، geschlossen، verletzt.',
      bsp: [['Der Film war sehr **spannend**.', 'كان الفيلم مشوّقًا جدًّا.'],
            ['Bitte beantworten Sie die **folgenden** Fragen.', 'من فضلك أجب عن الأسئلة التالية.'],
            ['Das Geschäft ist am Sonntag **geschlossen**.', 'المحلّ مغلق يوم الأحد.']] },
    { titel: 'Als Nomen', ar: 'كاسم', svg: '',
      text: 'Partizip يمكن أن يصبح اسمًا ويُصرَّف مثل الصفة: der Reisende (المسافر)، die Studierenden، der Verletzte، der Angestellte.',
      bsp: [['Alle **Reisenden** müssen ihren Pass zeigen.', 'يجب على كلّ المسافرين إظهار جوازاتهم.'],
            ['Die **Verletzten** wurden ins Krankenhaus gebracht.', 'نُقل المصابون إلى المستشفى.']] }
  ],

  tabellen: [
    { titel: 'Partizip I und II', ar: 'Partizip I وII',
      kopf: ['', 'Partizip I', 'Partizip II'],
      zeilen: [['Bildung', 'Infinitiv + d', 'ge- … -t / -en'], ['Bedeutung', 'aktiv, gleichzeitig', 'passiv oder abgeschlossen'], ['Beispiel', 'das kochende Wasser (يغلي)', 'das gekochte Wasser (مغليّ)'], ['Relativsatz', 'das Wasser, das kocht', 'das Wasser, das gekocht wurde'], ['sein-Verben', 'der abfahrende Zug', 'der abgefahrene Zug (غادر)']] },
    { titel: 'Umformung', ar: 'التحويل',
      kopf: ['Relativsatz', 'Partizipialattribut'],
      zeilen: [['die Frau, die lacht', 'die lachende Frau'], ['das Haus, das renoviert wurde', 'das renovierte Haus'], ['der Preis, der steigt', 'der steigende Preis'], ['die Gäste, die angekommen sind', 'die angekommenen Gäste'], ['die Studenten, die in Kairo studieren', 'die in Kairo studierenden Studenten'], ['das Essen, das gut gewürzt ist', 'das gut gewürzte Essen']] }
  ],

  // [Ausdruck, Arabisch, Typ, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['spannend', 'مشوّق', 'Partizip I', 'Das war ein **spannendes** Spiel.', 'كانت مباراة مشوّقة.'],
      ['geschlossen', 'مغلق', 'Partizip II', 'Die **geschlossene** Tür ist aus Holz.', 'الباب المغلق من الخشب.'],
      ['das schlafende Baby', 'الطفل النائم', 'Partizip I', 'Sei leise, du weckst das **schlafende** Baby!', 'اهدأ، ستوقظ الطفل النائم!'],
      ['gebratener Fisch', 'سمك مقلي', 'Partizip II', 'Ich esse gern **gebratenen** Fisch.', 'أحبّ أكل السمك المقلي.'],
      ['folgend', 'التالي', 'Partizip I', 'Lesen Sie den **folgenden** Text.', 'اقرأ النصّ التالي.'],
      ['verheiratet', 'متزوّج', 'Partizip II', 'Er ist seit fünf Jahren **verheiratet**.', 'هو متزوّج منذ خمس سنوات.']
    ],
    b2: [
      ['steigende Preise', 'أسعار مرتفعة', 'Partizip I', '**Steigende** Preise belasten die Familien.', 'الأسعار المرتفعة تثقل كاهل العائلات.'],
      ['die renovierte Wohnung', 'الشقّة المجدّدة', 'Partizip II', 'Die **renovierte** Wohnung ist jetzt teurer.', 'الشقّة المجدّدة أغلى الآن.'],
      ['der ankommende Zug', 'القطار القادم', 'Partizip I', 'Der **ankommende** Zug hat zehn Minuten Verspätung.', 'القطار القادم متأخّر عشر دقائق.'],
      ['die vergangene Woche', 'الأسبوع الماضي', 'Partizip II (sein)', 'In der **vergangenen** Woche war ich krank.', 'في الأسبوع الماضي كنت مريضًا.'],
      ['überzeugend', 'مقنع', 'Partizip I', 'Sie hat eine **überzeugende** Präsentation gehalten.', 'قدّمت عرضًا مقنعًا.'],
      ['die Reisenden', 'المسافرون', 'Partizip I als Nomen', 'Alle **Reisenden** nach Kairo gehen bitte zu Gate B.', 'كلّ المسافرين إلى القاهرة يتوجّهون من فضلكم إلى البوابة B.'],
      ['die gestern gekauften Tickets', 'التذاكر التي اشتُريت أمس', 'Partizip II + Angabe', 'Wo sind die gestern **gekauften** Tickets?', 'أين التذاكر التي اشتريناها أمس؟'],
      ['dringend', 'عاجل', 'Partizip I', 'Ich habe eine **dringende** Frage.', 'عندي سؤال عاجل.']
    ]
  },

  // [Typ, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Partizip I', 'يحدث الآن (نشط)', 'die singende Frau', 'المرأة التي تغنّي', '▶️', 'Infinitiv + d'],
    ['Partizip II (haben-Verb)', 'مبنيّ للمجهول', 'das gewaschene Auto', 'السيّارة المغسولة', '✅', '= wurde gewaschen'],
    ['Partizip II (sein-Verb)', 'حدث وانتهى (نشط)', 'der eingeschlafene Hund', 'الكلب الذي نام', '⏹️', '= ist eingeschlafen'],
    ['mit Angabe', 'مع كلمات إضافية', 'die seit Jahren steigenden Mieten', 'الإيجارات المرتفعة منذ سنوات', '📝', 'Angaben vor dem Partizip'],
    ['als Nomen', 'كاسم', 'die Studierenden', 'الطلّاب', '🧑‍🎓', 'wie Adjektiv dekliniert']
  ],
  praepHinweis: 'قارن: das kochende Wasser (يغلي الآن) / das gekochte Wasser (تمّ غليه). die überraschende Nachricht (خبر مفاجئ) / die überraschten Gäste (ضيوف متفاجئون).',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Partizip I oder II?', ar: 'Partizip I أم II؟', niveau: 'B2', items: [
      { s: 'das Kind, das lacht = das ___ Kind', o: ['lachende', 'gelachte', 'lachte'], a: 0, w: 'aktiv ← Partizip I.' },
      { s: 'das Auto, das repariert wurde = das ___ Auto', o: ['reparierte', 'reparierende', 'reparieren'], a: 0, w: 'passiv ← Partizip II.' },
      { s: 'die Preise, die steigen = die ___ Preise', o: ['steigenden', 'gestiegenen', 'steigten'], a: 0, w: 'gleichzeitig ← Partizip I.' },
      { s: 'die Gäste, die angekommen sind = die ___ Gäste', o: ['angekommenen', 'ankommenden', 'angekommen'], a: 0, w: 'abgeschlossen ← Partizip II.' },
      { s: 'der Brief, der geschrieben wurde = der ___ Brief', o: ['geschriebene', 'schreibende', 'geschrieben'], a: 0, w: 'passiv.' },
      { s: 'die Frau, die telefoniert = die ___ Frau', o: ['telefonierende', 'telefonierte', 'telefoniert'], a: 0, w: 'aktiv.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze die Endung', ar: 'أكمل النهاية', niveau: 'B2', items: [
      { s: 'Ich habe einen spannend___ Film gesehen.', a: ['en'], w: 'einen → -en.' },
      { s: 'Das gekocht___ Ei ist noch warm.', a: ['e'], w: 'das → -e.' },
      { s: 'Wir helfen den verletzt___ Personen.', a: ['en'], w: 'Dativ Plural.' },
      { s: 'Sie hat ein überzeugend___ Argument.', a: ['es'], w: 'ein (neutr.) → -es.' },
      { s: 'Bei steigend___ Temperaturen (Plural, Dat.)', a: ['en'], w: 'Dativ Plural ohne Artikel.' },
      { s: 'Die renoviert___ Schule ist sehr modern.', a: ['e'], w: 'die → -e.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'Relativsatz → Partizip', ar: 'من جملة الوصل إلى Partizip', niveau: 'B2', items: [
      { s: 'die Kinder, die im Park spielen', o: ['die im Park spielenden Kinder', 'die spielenden im Park Kinder', 'die im Park gespielten Kinder'], a: 0, w: 'Angabe vor Partizip.' },
      { s: 'das Haus, das 1900 gebaut wurde', o: ['das 1900 gebaute Haus', 'das bauende Haus 1900', 'das 1900 bauende Haus'], a: 0, w: 'passiv ← gebaute.' },
      { s: 'der Bus, der gerade abfährt', o: ['der gerade abfahrende Bus', 'der gerade abgefahrene Bus', 'der abfahrend Bus'], a: 0, w: 'jetzt ← Partizip I.' },
      { s: 'die Mitarbeiter, die neu eingestellt wurden', o: ['die neu eingestellten Mitarbeiter', 'die neu einstellenden Mitarbeiter', 'die eingestellt neuen Mitarbeiter'], a: 0, w: 'passiv.' },
      { s: 'die Frau, die am Fenster sitzt', o: ['die am Fenster sitzende Frau', 'die am Fenster gesessene Frau', 'die sitzende am Fenster Frau'], a: 0, w: 'aktiv, jetzt.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Die', 'steigenden', 'Mieten', 'sind', 'ein', 'Problem'], p: '.', alt: [], ar: 'الإيجارات المرتفعة مشكلة.', g: 'steigenden.' },
      { w: ['Wo', 'sind', 'die', 'gestern', 'gekauften', 'Tickets'], p: '?', alt: [], ar: 'أين التذاكر التي اشتريناها أمس؟', g: 'gestern gekauften.' },
      { w: ['Bitte', 'lesen', 'Sie', 'den', 'folgenden', 'Text'], p: '.', alt: [], ar: 'من فضلك اقرأ النصّ التالي.', g: 'folgenden.' },
      { w: ['Alle', 'Reisenden', 'müssen', 'ihren', 'Pass', 'zeigen'], p: '.', alt: [], ar: 'يجب على كلّ المسافرين إظهار جوازاتهم.', g: 'Reisenden.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Das weinend Kind sucht seine Mutter.', f: 1, k: 'weinende', w: 'Endung: weinende.' },
      { s: 'Der gestern reparierende Drucker ist schon wieder kaputt.', f: 2, k: 'reparierte', w: 'passiv ← Partizip II.' },
      { s: 'Die repariertende Waschmaschine funktioniert wieder.', f: 1, k: 'reparierte', w: 'passiv ← Partizip II.' },
      { s: 'Wir haben eine überzeugte Präsentation gesehen.', f: 3, k: 'überzeugende', w: 'die Präsentation überzeugt ← Partizip I.' },
      { s: 'Die angekommende Gäste sitzen im Saal.', f: 1, k: 'angekommenen', w: 'abgeschlossen ← Partizip II.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Am Bahnhof', ar: 'في محطّة القطار', niveau: 'B2', stimme: 'w',
      saetze: [
        'Achtung auf Gleis 5: Der **einfahrende** Zug endet hier.',
        'Alle **Reisenden** nach Berlin steigen bitte in den Zug auf Gleis 7 um.',
        'Der für 14 Uhr **geplante** Zug nach München fällt heute aus.',
        'Fahrgäste mit bereits **gekauften** Tickets können den nächsten Zug nehmen.',
        'Wir bitten die **wartenden** Fahrgäste um Verständnis.'
      ],
      fragen: [
        { s: 'Was passiert mit dem Zug auf Gleis 5?', o: ['Er endet hier.', 'Er fährt nach Berlin.', 'Er fällt aus.'], a: 0, w: 'endet hier.' },
        { s: 'Wohin sollen die Reisenden nach Berlin gehen?', o: ['zu Gleis 7', 'zu Gleis 5', 'zum Ausgang'], a: 0, w: 'Gleis 7.' },
        { s: 'Welcher Zug fällt aus?', o: ['der Zug nach München um 14 Uhr', 'der Zug nach Berlin', 'alle Züge'], a: 0, w: 'München, 14 Uhr.' },
        { s: 'Was dürfen Fahrgäste mit Tickets machen?', o: ['den nächsten Zug nehmen', 'ein Taxi bestellen', 'das Geld zurückbekommen'], a: 0, w: 'den nächsten Zug nehmen.' }
      ] },
    { id: 'h2', titel: 'Die neue Wohnung', ar: 'الشقّة الجديدة', niveau: 'B2', stimme: 'm',
      saetze: [
        'Wir haben eine frisch **renovierte** Wohnung gefunden.',
        'Die **gestrichenen** Wände sind weiß, und der Boden ist neu.',
        'Im **angrenzenden** Park spielen viele Kinder.',
        'Die **steigenden** Mieten in der Stadt sind ein Problem, aber diese Wohnung ist bezahlbar.',
        'Die schon **gepackten** Kartons stehen im Flur.'
      ],
      fragen: [
        { s: 'Wie ist die Wohnung?', o: ['frisch renoviert', 'sehr alt', 'dunkel'], a: 0, w: 'frisch renoviert.' },
        { s: 'Welche Farbe haben die Wände?', o: ['weiß', 'gelb', 'blau'], a: 0, w: 'weiß.' },
        { s: 'Was gibt es neben der Wohnung?', o: ['einen Park', 'eine Schule', 'einen Supermarkt'], a: 0, w: 'angrenzender Park.' },
        { s: 'Wo stehen die Kartons?', o: ['im Flur', 'im Auto', 'im Keller'], a: 0, w: 'im Flur.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'das Baby, das schläft = das ___ Baby', o: ['schlafende', 'geschlafene', 'schlafte'], a: 0, w: 'Partizip I.' },
    { typ: 'mc', s: 'das Fenster, das geöffnet wurde = das ___ Fenster', o: ['geöffnete', 'öffnende', 'geöffnend'], a: 0, w: 'Partizip II.' },
    { typ: 'mc', s: 'Ich suche eine ___ Lösung.', o: ['passende', 'gepasste', 'passend'], a: 0, w: 'Partizip I + Endung.' },
    { typ: 'mc', s: 'Die ___ Gäste haben Hunger.', o: ['angekommenen', 'ankommend', 'angekommene'], a: 0, w: 'die … -en.' },
    { typ: 'mc', s: 'Bitte beantworten Sie die ___ Fragen.', o: ['folgenden', 'gefolgten', 'folgende'], a: 0, w: 'die folgenden.' },
    { typ: 'mc', s: 'Ich mag ___ Kartoffeln.', o: ['gebratene', 'bratende', 'gebraten'], a: 0, w: 'passiv, Plural ohne Artikel.' },
    { typ: 'mc', s: 'Vorsicht, ___ Wasser!', o: ['kochendes', 'gekochtes', 'kochend'], a: 0, w: 'jetzt ← Partizip I.' },
    { typ: 'mc', s: 'Die ___ wurden ins Krankenhaus gebracht.', o: ['Verletzten', 'Verletzenden', 'verletzten'], a: 0, w: 'als Nomen, groß.' },
    { typ: 'mc', s: 'das Kind, das im Garten spielt', o: ['das im Garten spielende Kind', 'das spielende im Garten Kind', 'das im Garten gespielte Kind'], a: 0, w: 'Angabe vor Partizip.' },
    { typ: 'mc', s: 'Er hat eine ___ Nachricht bekommen.', o: ['überraschende', 'überraschte', 'überrascht'], a: 0, w: 'die Nachricht überrascht ← Partizip I.' },
    { typ: 'mc', s: 'Die ___ Zuschauer applaudierten.', o: ['begeisterten', 'begeisternden', 'begeistert'], a: 0, w: 'Zuschauer sind begeistert ← Partizip II.' },
    { typ: 'mc', s: 'In der ___ Woche hatte ich viel zu tun.', o: ['vergangenen', 'vergehenden', 'vergangen'], a: 0, w: 'vergangen.' },
    { typ: 'luecke', s: 'Das war ein sehr spannend___ Buch.', a: ['es'], w: 'ein … -es.' },
    { typ: 'luecke', s: 'Die geschlossen___ Tür (Nom.)', a: ['e'], w: 'die … -e.' },
    { typ: 'luecke', s: 'mit dem reparierten Auto → das ___ Auto (reparieren)', a: ['reparierte'], w: 'reparierte.' },
    { typ: 'luecke', s: 'die Frau, die lacht → die ___ Frau', a: ['lachende'], w: 'lachende.' },
    { typ: 'luecke', s: 'Alle Reisend___ müssen aussteigen.', a: ['en'], w: 'alle … -en.' },
    { typ: 'luecke', s: 'Ich habe eine dringend___ Bitte.', a: ['e'], w: 'eine … -e.' },
    { typ: 'luecke', s: 'die gestern gekauft___ Brötchen', a: ['en'], w: 'die (Plural) … -en.' },
    { typ: 'luecke', s: 'bei steigend___ Preisen', a: ['en'], w: 'Dativ Plural.' }
  ]
};
