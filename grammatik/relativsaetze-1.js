/* Grammatiktrainer – Modul Relativsätze 1 (B1, Einheit 70)
   Relativpronomen im Nominativ, Akkusativ, Dativ; Genus/Numerus vom Bezugswort, Kasus vom Verb; Verb am Ende; Komma */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['relativsaetze-1'] = {
  id: 'relativsaetze-1', titel: 'Relativsätze 1: Nominativ, Akkusativ, Dativ', ar: 'جمل الصلة 1', niveau: 'B1',
  intro: 'جملة الصلة (Relativsatz) تصف اسمًا وتعطي معلومات إضافيّة عنه، مثل الذي والتي في العربيّة. تبدأ بضمير الصلة (der و die و das …)، والفعل يأتي في آخرها، ونضع فاصلة قبلها وبعدها. الجنس والعدد نأخذهما من الاسم، والحالة (Kasus) نأخذها من فعل جملة الصلة.',
  tabVerben: ['🔤', 'أفعال وحالاتها'],
  tabPraep: ['🧩', 'ضمائر الصلة'],
  verbenTitel: 'Welcher Kasus im Relativsatz?',
  verbenAr: 'أفعال تحدّد الحالة في جملة الصلة',
  verbenText: 'في العمود الثالث الحالة التي يحتاجها الفعل. هذه الحالة تحدّد ضمير الصلة.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Die Relativpronomen',
  praepAr: 'ضمائر الصلة',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى جمل الصلة المكتوبة بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Was ist ein Relativsatz?', ar: 'ما جملة الصلة؟', svg: 'relativ',
      text: 'نجمع جملتين في جملة واحدة. الاسم المشترك نستبدله في الجملة الثانية بضمير الصلة، والفعل ينتقل إلى الآخر.',
      bsp: [['Das ist mein Bruder. **Er** wohnt in Kairo.', 'هذا أخي. هو يسكن في القاهرة.'],
            ['→ Das ist mein Bruder, **der** in Kairo **wohnt**.', '← هذا أخي الذي يسكن في القاهرة.'],
            ['Der Mann, **der** dort **steht**, ist mein Lehrer.', 'الرجل الذي يقف هناك هو معلّمي.']] },
    { titel: 'Nominativ', ar: 'Nominativ', svg: '',
      text: 'إذا كان ضمير الصلة هو الفاعل في جملة الصلة، نستخدم Nominativ: der و die و das، وفي الجمع die.',
      bsp: [['Der Kurs, **der** um neun beginnt, ist voll.', 'الدورة التي تبدأ في التاسعة ممتلئة.'],
            ['Die Frau, **die** neben mir wohnt, ist Ärztin.', 'المرأة التي تسكن بجانبي طبيبة.'],
            ['Das Kind, **das** dort spielt, ist mein Sohn.', 'الطفل الذي يلعب هناك ابني.']] },
    { titel: 'Akkusativ', ar: 'Akkusativ', svg: '',
      text: 'إذا كان ضمير الصلة مفعولًا به في Akkusativ، فالمذكّر يصبح den. أمّا die و das فلا يتغيّران.',
      bsp: [['Der Film, **den** ich gestern **gesehen habe**, war toll.', 'الفيلم الذي شاهدته أمس كان رائعًا.'],
            ['Die Wohnung, **die** wir **mieten**, ist hell.', 'الشقّة التي نستأجرها مضيئة.'],
            ['Das Buch, **das** du mir **gegeben hast**, ist spannend.', 'الكتاب الذي أعطيتني إيّاه مشوّق.']] },
    { titel: 'Dativ', ar: 'Dativ', svg: '',
      text: 'إذا احتاج الفعل Dativ (helfen و danken و gefallen …)، نستخدم dem و der و dem، وفي الجمع denen.',
      bsp: [['Der Kollege, **dem** ich **helfe**, ist neu.', 'الزميل الذي أساعده جديد.'],
            ['Die Nachbarin, **der** ich den Schlüssel **gegeben habe**, ist nett.', 'الجارة التي أعطيتها المفتاح لطيفة.'],
            ['Die Kinder, **denen** ich Deutsch **beibringe**, lernen schnell.', 'الأطفال الذين أعلّمهم الألمانيّة يتعلّمون بسرعة.']] },
    { titel: 'Genus und Kasus', ar: 'الجنس والحالة', svg: '',
      text: 'خطوتان: 1) انظر إلى الاسم: مذكّر أم مؤنّث أم محايد أم جمع؟ 2) انظر إلى فعل جملة الصلة: أيّ حالة يحتاج؟',
      bsp: [['der Mann → Ich kenne **den** Mann. → der Mann, **den** ich kenne', 'الرجل الذي أعرفه'],
            ['der Mann → Ich helfe **dem** Mann. → der Mann, **dem** ich helfe', 'الرجل الذي أساعده'],
            ['der Mann → **Der** Mann arbeitet hier. → der Mann, **der** hier arbeitet', 'الرجل الذي يعمل هنا']] },
    { titel: 'Position und Komma', ar: 'المكان والفاصلة', svg: '',
      text: 'جملة الصلة تأتي مباشرة بعد الاسم الذي تصفه. إذا جاءت في وسط الجملة نضع فاصلة قبلها وبعدها.',
      bsp: [['Die Tasche, **die** auf dem Tisch **liegt**, gehört mir.', 'الحقيبة الموجودة على الطاولة لي.'],
            ['Ich kaufe die Tasche, **die** im Schaufenster **liegt**.', 'سأشتري الحقيبة الموجودة في الواجهة.']] }
  ],

  tabellen: [
    { titel: 'Relativpronomen', ar: 'ضمائر الصلة',
      kopf: ['Kasus', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nominativ', '**der**', '**die**', '**das**', '**die**'], ['Akkusativ', '**den**', '**die**', '**das**', '**die**'], ['Dativ', '**dem**', '**der**', '**dem**', '**denen**']],
      hinweis: 'مثل أداة التعريف تقريبًا. الاختلاف الوحيد هنا: denen في Dativ الجمع.' },
    { titel: 'Beispiele', ar: 'أمثلة',
      kopf: ['Bezugswort', 'Nominativ', 'Akkusativ', 'Dativ'],
      zeilen: [['der Arzt', 'der Arzt, **der** hilft', 'der Arzt, **den** ich kenne', 'der Arzt, **dem** ich danke'], ['die Ärztin', 'die Ärztin, **die** hilft', 'die Ärztin, **die** ich kenne', 'die Ärztin, **der** ich danke'], ['das Team', 'das Team, **das** hilft', 'das Team, **das** ich kenne', 'das Team, **dem** ich danke'], ['die Ärzte', 'die Ärzte, **die** helfen', 'die Ärzte, **die** ich kenne', 'die Ärzte, **denen** ich danke']] }
  ],

  // [Verb, Arabisch, Kasus, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['kennen', 'يعرف', 'Akkusativ', 'Das ist der Mann, **den** ich **kenne**.', 'هذا الرجل الذي أعرفه.'],
      ['sehen', 'يرى', 'Akkusativ', 'Das ist das Haus, **das** ich **sehe**.', 'هذا البيت الذي أراه.'],
      ['kaufen', 'يشتري', 'Akkusativ', 'Die Jacke, **die** ich **kaufe**, ist blau.', 'السترة التي أشتريها زرقاء.'],
      ['wohnen', 'يسكن', 'Nominativ (Subjekt)', 'Die Frau, **die** hier **wohnt**, ist nett.', 'المرأة التي تسكن هنا لطيفة.'],
      ['arbeiten', 'يعمل', 'Nominativ (Subjekt)', 'Der Mann, **der** hier **arbeitet**, heißt Omar.', 'الرجل الذي يعمل هنا اسمه عمر.']
    ],
    a2: [
      ['helfen', 'يساعد', 'Dativ', 'Der Junge, **dem** ich **helfe**, ist zehn.', 'الولد الذي أساعده عمره عشر سنوات.'],
      ['danken', 'يشكر', 'Dativ', 'Die Ärztin, **der** ich **danke**, war sehr gut.', 'الطبيبة التي أشكرها كانت ممتازة.'],
      ['gefallen', 'يعجب', 'Dativ', 'Die Leute, **denen** das Essen **gefällt**, kommen wieder.', 'الناس الذين يعجبهم الطعام يعودون.'],
      ['gehören', 'يخصّ', 'Dativ', 'Der Mann, **dem** das Auto **gehört**, ist weg.', 'الرجل الذي تخصّه السيارة ذهب.'],
      ['besuchen', 'يزور', 'Akkusativ', 'Die Tante, **die** wir **besuchen**, wohnt in Gizeh.', 'العمّة التي نزورها تسكن في الجيزة.'],
      ['treffen', 'يقابل', 'Akkusativ', 'Der Freund, **den** ich **treffe**, kommt aus Syrien.', 'الصديق الذي أقابله من سوريا.'],
      ['schenken', 'يهدي', 'Dativ + Akkusativ', 'Das Kind, **dem** ich ein Buch **schenke**, liest gern.', 'الطفل الذي أهديه كتابًا يحبّ القراءة.']
    ],
    b1: [
      ['antworten', 'يردّ على', 'Dativ', 'Die Kundin, **der** ich **antworte**, ist zufrieden.', 'الزبونة التي أردّ عليها راضية.'],
      ['gratulieren', 'يهنّئ', 'Dativ', 'Der Kollege, **dem** wir **gratulieren**, hat Geburtstag.', 'الزميل الذي نهنّئه عنده عيد ميلاد.'],
      ['vertrauen', 'يثق بـ', 'Dativ', 'Das ist eine Freundin, **der** ich **vertraue**.', 'هذه صديقة أثق بها.'],
      ['begegnen', 'يصادف', 'Dativ', 'Der Mann, **dem** ich im Bus **begegnet bin**, war freundlich.', 'الرجل الذي صادفته في الباص كان لطيفًا.'],
      ['zuhören', 'يستمع إلى', 'Dativ', 'Die Lehrerin, **der** wir **zuhören**, erklärt gut.', 'المعلّمة التي نستمع إليها تشرح جيّدًا.'],
      ['empfehlen', 'يوصي', 'Akkusativ (Sache)', 'Das Restaurant, **das** du **empfohlen hast**, war super.', 'المطعم الذي أوصيت به كان رائعًا.'],
      ['brauchen', 'يحتاج', 'Akkusativ', 'Die Unterlagen, **die** Sie **brauchen**, liegen hier.', 'الأوراق التي تحتاجها موجودة هنا.'],
      ['einladen', 'يدعو', 'Akkusativ', 'Die Gäste, **die** wir **eingeladen haben**, kommen um acht.', 'الضيوف الذين دعوناهم يأتون في الثامنة.'],
      ['passen', 'يناسب', 'Dativ', 'Der Termin, **der** mir **passt**, ist am Montag.', 'الموعد الذي يناسبني يوم الاثنين.'],
      ['wehtun', 'يؤلم', 'Dativ', 'Der Patient, **dem** der Rücken **wehtut**, wartet.', 'المريض الذي يؤلمه ظهره ينتظر.'],
      ['fehlen', 'يفتقد / ينقص', 'Dativ', 'Die Familie, **der** ich **fehle**, wohnt in Ägypten.', 'العائلة التي تفتقدني تسكن في مصر.'],
      ['erklären', 'يشرح', 'Dativ (Person)', 'Der Schüler, **dem** ich die Aufgabe **erkläre**, versteht sie jetzt.', 'الطالب الذي أشرح له التمرين يفهمه الآن.']
    ]
  },

  // [Pronomen, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['der', 'الذي (مذكّر Nom.) / التي (مؤنّث Dat.)', 'der Bus, **der** zum Bahnhof fährt', 'الباص الذي يذهب إلى المحطّة', '🔵', 'mask. Nom. · fem. Dat.'],
    ['den', 'الذي (مذكّر Akk.)', 'der Bus, **den** ich nehme', 'الباص الذي آخذه', '🔵', 'mask. Akk.'],
    ['dem', 'الذي (مذكّر / محايد Dat.)', 'der Fahrer, **dem** ich danke', 'السائق الذي أشكره', '🔵', 'mask. / neutr. Dat.'],
    ['die', 'التي / الذين', 'die Frau, **die** ich kenne · die Leute, **die** hier wohnen', 'المرأة التي أعرفها · الناس الذين يسكنون هنا', '🔴', 'fem. Nom./Akk. · Plural Nom./Akk.'],
    ['das', 'الذي (محايد Nom./Akk.)', 'das Auto, **das** mir gefällt', 'السيارة التي تعجبني', '🟢', 'neutr. Nom./Akk.'],
    ['denen', 'الذين (جمع Dat.)', 'die Kinder, **denen** ich helfe', 'الأطفال الذين أساعدهم', '🟣', 'Plural Dat.']
  ],
  praepHinweis: 'الجنس من الاسم، والحالة من فعل جملة الصلة.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Nominativ', ar: 'ضمير الصلة في Nominativ', niveau: 'B1', items: [
      { s: 'Der Mann, ___ dort steht, ist mein Onkel.', o: ['der', 'den', 'das'], a: 0, w: 'maskulin, Subjekt ← der.' },
      { s: 'Die Frau, ___ hier arbeitet, kommt aus Tunesien.', o: ['die', 'der', 'das'], a: 0, w: 'feminin ← die.' },
      { s: 'Das Kind, ___ weint, hat Hunger.', o: ['das', 'die', 'der'], a: 0, w: 'neutral ← das.' },
      { s: 'Die Leute, ___ im Bus sitzen, sind müde.', o: ['die', 'denen', 'der'], a: 0, w: 'Plural ← die.' },
      { s: 'Der Zug, ___ nach Berlin fährt, ist pünktlich.', o: ['der', 'den', 'dem'], a: 0, w: 'Subjekt ← der.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Akkusativ', ar: 'ضمير الصلة في Akkusativ', niveau: 'B1', items: [
      { s: 'Der Film, ___ ich gesehen habe, war lustig.', o: ['den', 'der', 'dem'], a: 0, w: 'sehen + Akk. ← den.' },
      { s: 'Die Wohnung, ___ wir gemietet haben, ist groß.', o: ['die', 'der', 'den'], a: 0, w: 'feminin Akk. ← die.' },
      { s: 'Das Handy, ___ ich gekauft habe, ist kaputt.', o: ['das', 'den', 'dem'], a: 0, w: 'neutral Akk. ← das.' },
      { s: 'Der Kollege, ___ ich morgen treffe, heißt Tarek.', o: ['den', 'der', 'dem'], a: 0, w: 'treffen + Akk. ← den.' },
      { s: 'Die Schuhe, ___ du trägst, sind schön.', o: ['die', 'denen', 'den'], a: 0, w: 'Plural Akk. ← die.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'Dativ', ar: 'ضمير الصلة في Dativ', niveau: 'B1', items: [
      { s: 'Der Nachbar, ___ ich helfe, ist alt.', o: ['dem', 'den', 'der'], a: 0, w: 'helfen + Dat. ← dem.' },
      { s: 'Die Kollegin, ___ ich danke, ist sehr nett.', o: ['der', 'die', 'dem'], a: 0, w: 'feminin Dat. ← der.' },
      { s: 'Das Mädchen, ___ das Fahrrad gehört, sucht es.', o: ['dem', 'das', 'der'], a: 0, w: 'gehören + Dat. ← dem.' },
      { s: 'Die Kinder, ___ ich Nachhilfe gebe, sind fleißig.', o: ['denen', 'die', 'den'], a: 0, w: 'Plural Dat. ← denen.' },
      { s: 'Die Gäste, ___ das Essen geschmeckt hat, kommen wieder.', o: ['denen', 'die', 'der'], a: 0, w: 'schmecken + Dat. ← denen.' }
    ] },
    { id: 'u4', typ: 'luecke', titel: 'Ergänze das Relativpronomen', ar: 'أكمل ضمير الصلة', niveau: 'B1', items: [
      { s: 'Das ist die Lehrerin, ___ ich am meisten mag.', a: ['die'], w: 'feminin Akk. ← die.' },
      { s: 'Der Bus, ___ um acht kommt, ist immer voll.', a: ['der'], w: 'Subjekt ← der.' },
      { s: 'Die Nachbarn, ___ ich beim Umzug geholfen habe, haben mich eingeladen.', a: ['denen'], w: 'helfen + Dat. Plural ← denen.' },
      { s: 'Wo ist der Schlüssel, ___ ich dir gegeben habe?', a: ['den'], w: 'geben + Akk. (Sache) ← den.' },
      { s: 'Das Restaurant, ___ am Nil liegt, ist teuer.', a: ['das'], w: 'neutral Nom. ← das.' },
      { s: 'Die Frau, ___ ich den Weg gezeigt habe, kam aus Polen.', a: ['der'], w: 'zeigen + Dat. (Person) ← der.' },
      { s: 'Der Arzt, ___ ich vertraue, ist in Rente gegangen.', a: ['dem'], w: 'vertrauen + Dat. ← dem.' },
      { s: 'Die Bücher, ___ auf dem Tisch liegen, gehören mir.', a: ['die'], w: 'Plural Nom. ← die.' }
    ] },
    { id: 'u5', typ: 'satzbau', titel: 'Bilde Relativsätze', ar: 'رتّب جملة الصلة', niveau: 'B1', items: [
      { w: ['Das', 'ist', 'der', 'Mann', 'der', 'neben', 'uns', 'wohnt'], p: '.', alt: [], ar: 'هذا الرجل الذي يسكن بجانبنا.', g: 'Verb am Ende.' },
      { w: ['Die', 'Jacke', 'die', 'ich', 'gekauft', 'habe', 'ist', 'warm'], p: '.', alt: [], ar: 'السترة التي اشتريتها دافئة.', g: 'Relativsatz in der Mitte.' },
      { w: ['Ich', 'suche', 'eine', 'Wohnung', 'die', 'einen', 'Balkon', 'hat'], p: '.', alt: [], ar: 'أبحث عن شقّة فيها شرفة.', g: 'die … hat.' },
      { w: ['Der', 'Kollege', 'dem', 'ich', 'helfe', 'ist', 'neu'], p: '.', alt: [], ar: 'الزميل الذي أساعده جديد.', g: 'helfen + Dat.' },
      { w: ['Die', 'Kinder', 'denen', 'ich', 'vorlese', 'sind', 'fünf'], p: '.', alt: [], ar: 'الأطفال الذين أقرأ لهم عمرهم خمس سنوات.', g: 'denen.' },
      { w: ['Kennst', 'du', 'das', 'Café', 'das', 'neu', 'eröffnet', 'hat'], p: '?', alt: [], ar: 'هل تعرف المقهى الذي افتُتح حديثًا؟', g: 'das … eröffnet hat.' }
    ] },
    { id: 'u6', typ: 'luecke', titel: 'Verbinde die Sätze', ar: 'اجمع الجملتين', niveau: 'B1', items: [
      { s: 'Ich habe einen Freund. Er spricht fünf Sprachen. → Ich habe einen Freund, ___ fünf Sprachen spricht.', a: ['der'], w: 'Subjekt ← der.' },
      { s: 'Das ist das Kleid. Ich möchte es kaufen. → Das ist das Kleid, ___ ich kaufen möchte.', a: ['das'], w: 'Akk. neutral ← das.' },
      { s: 'Wo ist die Frau? Ich muss ihr das Paket geben. → Wo ist die Frau, ___ ich das Paket geben muss?', a: ['der'], w: 'Dat. feminin ← der.' },
      { s: 'Der Computer ist alt. Ich benutze ihn. → Der Computer, ___ ich benutze, ist alt.', a: ['den'], w: 'Akk. maskulin ← den.' },
      { s: 'Die Studenten sind nett. Ich wohne mit ihnen. → Die Studenten, mit ___ ich wohne, sind nett.', a: ['denen'], w: 'mit + Dat. Plural ← denen.' },
      { s: 'Der Kuchen war lecker. Du hast ihn gebacken. → Der Kuchen, ___ du gebacken hast, war lecker.', a: ['den'], w: 'Akk. ← den.' }
    ] },
    { id: 'u7', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Der Mann, den dort steht, ist mein Vater.', f: 2, k: 'der', w: 'Subjekt ← der.' },
      { s: 'Die Frau, der ich kenne, ist Lehrerin.', f: 2, k: 'die', w: 'kennen + Akk. ← die.' },
      { s: 'Das Kind, dem ich gesehen habe, hat geweint.', f: 2, k: 'das', w: 'sehen + Akk. ← das.' },
      { s: 'Die Kinder, die ich helfe, sind klein.', f: 2, k: 'denen', w: 'helfen + Dat. Plural ← denen.' },
      { s: 'Das Buch, das ich gestern gelesen hat, war spannend.', f: 6, k: 'habe,', w: 'ich ← habe.' },
      { s: 'Der Bus, die zum Bahnhof fährt, ist da.', f: 2, k: 'der', w: 'der Bus ← der.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Mein Kollegium', ar: 'زملائي في العمل', niveau: 'B1', stimme: 'm',
      saetze: [
        'Ich arbeite in einem Supermarkt, **der** im Zentrum von Hannover **liegt**.',
        'Mein Chef ist ein Mann, **den** alle sehr **mögen**.',
        'Die Kollegin, **die** an der Kasse **arbeitet**, kommt aus dem Iran.',
        'Der Kollege, **dem** ich am Anfang viel **geholfen habe**, ist jetzt mein bester Freund.',
        'Die Kunden, **die** jeden Morgen **kommen**, kennen mich schon.',
        'Es gibt auch eine alte Dame, **der** ich immer die Taschen zum Auto **trage**.',
        'Die Arbeit, **die** ich **mache**, ist nicht leicht.',
        'Aber das Team, **das** ich **habe**, ist wunderbar.'
      ],
      fragen: [
        { s: 'Wo liegt der Supermarkt?', o: ['im Zentrum von Hannover', 'am Stadtrand', 'am Bahnhof'], a: 0, w: 'im Zentrum.' },
        { s: 'Woher kommt die Kollegin an der Kasse?', o: ['aus dem Iran', 'aus Ägypten', 'aus der Türkei'], a: 0, w: 'aus dem Iran.' },
        { s: 'Wer ist jetzt sein bester Freund?', o: ['der Kollege, dem er geholfen hat', 'sein Chef', 'ein Kunde'], a: 0, w: 'Der Kollege, dem ich … geholfen habe.' },
        { s: 'Was macht er für die alte Dame?', o: ['Er trägt die Taschen zum Auto.', 'Er kocht für sie.', 'Er fährt sie nach Hause.'], a: 0, w: 'die Taschen zum Auto tragen.' }
      ] },
    { id: 'h2', titel: 'Wohnungsbesichtigung', ar: 'معاينة شقّة', niveau: 'B1', stimme: 'w',
      saetze: [
        'Wir suchen eine Wohnung, **die** drei Zimmer **hat**.',
        'Gestern haben wir eine Wohnung gesehen, **die** uns sehr **gefallen hat**.',
        'Die Vermieterin, **der** wir viele Fragen **gestellt haben**, war sehr geduldig.',
        'Das Kinderzimmer, **das** zum Garten **geht**, ist besonders schön.',
        'Der Balkon, **den** die Wohnung **hat**, ist leider klein.',
        'Die Nachbarn, **die** wir im Treppenhaus **getroffen haben**, waren freundlich.',
        'Nur die Miete, **die** wir bezahlen **müssten**, ist ein bisschen hoch.',
        'Wir entscheiden uns bis Freitag.'
      ],
      fragen: [
        { s: 'Wie viele Zimmer soll die Wohnung haben?', o: ['drei', 'zwei', 'vier'], a: 0, w: 'drei Zimmer.' },
        { s: 'Wie war die Vermieterin?', o: ['sehr geduldig', 'unfreundlich', 'in Eile'], a: 0, w: 'sehr geduldig.' },
        { s: 'Was ist besonders schön?', o: ['das Kinderzimmer zum Garten', 'der Balkon', 'die Küche'], a: 0, w: 'Das Kinderzimmer, das zum Garten geht.' },
        { s: 'Was ist das Problem?', o: ['Die Miete ist ein bisschen hoch.', 'Die Nachbarn sind laut.', 'Es gibt keinen Balkon.'], a: 0, w: 'die Miete … ein bisschen hoch.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Der Mann, ___ dort sitzt, ist mein Chef.', o: ['der', 'den', 'dem'], a: 0, w: 'Nom. ← der.' },
    { typ: 'mc', s: 'Die Stadt, ___ ich am meisten liebe, ist Alexandria.', o: ['die', 'der', 'den'], a: 0, w: 'Akk. fem. ← die.' },
    { typ: 'mc', s: 'Der Film, ___ wir gesehen haben, war langweilig.', o: ['den', 'der', 'dem'], a: 0, w: 'Akk. mask. ← den.' },
    { typ: 'mc', s: 'Das Mädchen, ___ ich helfe, ist neun.', o: ['dem', 'das', 'der'], a: 0, w: 'Dat. neutr. ← dem.' },
    { typ: 'mc', s: 'Die Freunde, ___ ich vertraue, sind wichtig.', o: ['denen', 'die', 'den'], a: 0, w: 'Dat. Plural ← denen.' },
    { typ: 'mc', s: 'Die Frau, ___ ich das Buch gebe, ist meine Lehrerin.', o: ['der', 'die', 'dem'], a: 0, w: 'Dat. fem. ← der.' },
    { typ: 'mc', s: 'Das Auto, ___ vor der Tür steht, gehört mir.', o: ['das', 'dem', 'den'], a: 0, w: 'Nom. neutr. ← das.' },
    { typ: 'mc', s: 'Ich habe einen Bruder, ___ in Kanada lebt.', o: ['der', 'den', 'die'], a: 0, w: 'Nom. ← der.' },
    { typ: 'mc', s: 'Die Schuhe, ___ ich gekauft habe, sind zu klein.', o: ['die', 'denen', 'der'], a: 0, w: 'Akk. Plural ← die.' },
    { typ: 'mc', s: 'Wo steht das Verb im Relativsatz?', o: ['am Ende', 'auf Position 2', 'am Anfang'], a: 0, w: 'am Ende.' },
    { typ: 'mc', s: 'Der Kollege, ___ ich gratuliere, hat heute Geburtstag.', o: ['dem', 'den', 'der'], a: 0, w: 'gratulieren + Dat. ← dem.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Das ist die Frau, die ich gestern getroffen habe.', 'Das ist die Frau, die ich habe gestern getroffen.', 'Das ist die Frau, der ich gestern getroffen habe.'], a: 0, w: 'Akk. + Verb am Ende.' },
    { typ: 'luecke', s: 'Das ist der Lehrer, ___ mir geholfen hat.', a: ['der'], w: 'Nom. ← der.' },
    { typ: 'luecke', s: 'Die Tasche, ___ ich verloren habe, ist schwarz.', a: ['die'], w: 'Akk. fem. ← die.' },
    { typ: 'luecke', s: 'Der Arzt, ___ ich gestern besucht habe, war nett.', a: ['den'], w: 'Akk. mask. ← den.' },
    { typ: 'luecke', s: 'Die Leute, ___ ich geantwortet habe, waren zufrieden.', a: ['denen'], w: 'Dat. Plural ← denen.' },
    { typ: 'luecke', s: 'Das Geschenk, ___ du mir gegeben hast, ist toll.', a: ['das'], w: 'Akk. neutr. ← das.' },
    { typ: 'luecke', s: 'Die Kollegin, ___ ich danke, heißt Anna.', a: ['der'], w: 'Dat. fem. ← der.' },
    { typ: 'luecke', s: 'Der Junge, ___ das Fahrrad gehört, ist da.', a: ['dem'], w: 'gehören + Dat. ← dem.' },
    { typ: 'luecke', s: 'Die Kinder, ___ im Garten spielen, sind laut.', a: ['die'], w: 'Nom. Plural ← die.' }
  ]
};
