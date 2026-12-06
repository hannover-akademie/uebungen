/* Grammatiktrainer – Modul Personalpronomen: Akkusativ und Dativ (A1–B1, Einheit 20)
   Markierung: **…** = Pronomen hervorheben · [m:…] [f:…] [n:…] [p:…] nach Genus · *…* markiertes Wort */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['pronomen-akk-dat'] = {
  id: 'pronomen-akk-dat', titel: 'mich oder mir?', ar: 'الضمائر الشخصية في Akkusativ و Dativ', niveau: 'A1–B1',
  intro: 'الضمائر الشخصية تحلّ محلّ الأسماء حتى لا نكرّرها. في هذا الدرس تجمع صيغها في الحالات كلها، وتتعلّم متى تستخدم صيغة الـ Akkusativ ومتى تستخدم صيغة الـ Dativ، وأين يأتي الضمير في الجملة.',
  verbenTitel: 'Verben mit Pronomen im Akkusativ und Dativ',
  verbenAr: 'أفعال مع الضمائر',
  verbenText: 'كل فعل مع التصريف الثالث (Perfekt) ومثال. الضمير في المثال بخط عريض، والمعنى بالعربية يوضّح الحالة.',
  praepTitel: 'Präposition + Pronomen',
  praepAr: 'الضمير بعد حرف الجر',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. الضمائر بخط عريض. ثم أجب عن الأسئلة. يمكنك إخفاء النص لتتدرّب على الفهم بالسمع فقط.',

  erklaerung: [
    { titel: 'Pronomen ersetzen Nomen', ar: 'الضمير بدل الاسم', svg: '',
      text: 'نستخدم الضمير بدلًا من اسم ذكرناه من قبل. والضمير يتبع جنس الاسم في الألمانية، لا في العربية: الاسم المذكر يصبح er، والمؤنث sie، والمحايد es، حتى لو كان شيئًا لا شخصًا.',
      bsp: [['Wo ist [m:der Schlüssel]? – **Er** liegt auf dem Tisch.', 'أين المفتاح؟ – إنه على الطاولة.'],
            ['Wie ist [f:die Wohnung]? – **Sie** ist groß und hell.', 'كيف الشقة؟ – إنها كبيرة ومضيئة.'],
            ['Ich kaufe [n:das Buch]. **Es** ist sehr interessant.', 'سأشتري الكتاب. إنه ممتع جدًا.']] },
    { titel: 'Akkusativ: mich, dich, ihn …', ar: 'صيغ Akkusativ', svg: 'pronomen',
      text: 'بعد الأفعال التي تأخذ مفعولًا به مثل sehen، kennen، besuchen، lieben، وبعد حروف الجر التي تأخذ Akkusativ مثل für، ohne، gegen، نستخدم صيغة الـ Akkusativ.',
      bsp: [['Ich sehe **dich** morgen.', 'أراك غدًا.'],
            ['Der Film? Ich finde **ihn** langweilig.', 'الفيلم؟ أجده مملًّا.'],
            ['Das Geschenk ist für **euch**.', 'الهدية لكم.']] },
    { titel: 'Dativ: mir, dir, ihm …', ar: 'صيغ Dativ', svg: 'dat-pronomen',
      text: 'بعد الأفعال التي تأخذ Dativ مثل helfen، danken، gefallen، gehören، وبعد حروف الجر التي تأخذ Dativ مثل mit، bei، von، zu، نستخدم صيغة الـ Dativ.',
      bsp: [['Kannst du **mir** helfen?', 'هل يمكنك أن تساعدني؟'],
            ['Ich fahre mit **ihr** nach Luxor.', 'أسافر معها إلى الأقصر.'],
            ['Das Handy gehört **ihm**.', 'الهاتف ملكه.']] },
    { titel: 'Gleiche Formen: uns, euch, sie, Sie', ar: 'صيغ متشابهة', svg: '',
      text: 'بعض الضمائر لها الصيغة نفسها في أكثر من حالة: uns و euch متشابهان في الـ Akkusativ والـ Dativ، و sie و Sie متشابهان في الـ Nominativ والـ Akkusativ. لذلك يجب أن تعرف ما يحتاج إليه الفعل أو حرف الجر.',
      bsp: [['Er besucht **uns**. – Er hilft **uns**.', 'يزورنا. – يساعدنا.'],
            ['Ich rufe **Sie** morgen an. – Ich danke **Ihnen**.', 'سأتّصل بحضرتك غدًا. – أشكر حضرتك.']] },
    { titel: 'Zwei Objekte im Satz', ar: 'ترتيب المفعولين', svg: 'pron-stellung',
      text: 'إذا كان في الجملة مفعولان فالترتيب كما في الرسم: إذا كانا اسمين يأتي الـ Dativ أولًا. وإذا كان أحدهما ضميرًا يأتي الضمير أولًا. وإذا كانا ضميرين يأتي الـ Akkusativ أولًا.',
      bsp: [['Ich gebe [n:dem Kind] [m:den Ball].', 'أعطي الطفل الكرة.'],
            ['Ich gebe **ihm** [m:den Ball].', 'أعطيه الكرة.'],
            ['Ich gebe **ihn** [n:dem Kind].', 'أعطي الكرة للطفل.'],
            ['Ich gebe **ihn ihm**.', 'أعطيه إياها.']] },
    { titel: 'Pronomen nach Präpositionen', ar: 'الضمير بعد حرف الجر', svg: '',
      text: 'بعد حرف الجر يأتي الضمير في الحالة التي يحتاج إليها الحرف، مثل mit mir و für dich. انتبه: هذا للأشخاص. أما للأشياء فنقول غالبًا damit و dafür، وستتعلّم ذلك في المستوى B1.',
      bsp: [['Kommst du mit **mir** ins Kino?', 'هل تأتي معي إلى السينما؟'],
            ['Ich habe ein Geschenk für **dich**.', 'عندي هدية لك.'],
            ['Das ist mein neues Handy. Ich bin sehr zufrieden **damit**.', 'هذا هاتفي الجديد. أنا راضٍ عنه جدًا.']] },
    { titel: 'Pronomen stehen früh im Satz', ar: 'الضمير يأتي مبكرًا', svg: '',
      text: 'الضمائر كلمات قصيرة، لذلك تأتي مبكرًا في الجملة: بعد الفعل مباشرة أو بعد الفاعل، وقبل تعبيرات الزمن والمكان.',
      bsp: [['Ich rufe **dich** morgen an.', 'سأتّصل بك غدًا.'],
            ['Morgen rufe ich **dich** an.', 'غدًا سأتّصل بك.'],
            ['Hat er **dir** gestern geholfen?', 'هل ساعدك أمس؟']] },
    { titel: 'Genitiv: meiner, deiner … (C1)', ar: 'صيغ Genitiv النادرة', svg: '',
      text: 'للضمائر الشخصية أيضًا صيغة Genitiv، لكنها نادرة جدًا اليوم، وتأتي في اللغة المكتوبة الرسمية فقط، مثلًا بعد statt أو مع الفعل gedenken.',
      bsp: [['Statt **meiner** kommt meine Kollegin.', 'تأتي زميلتي بدلًا مني.'],
            ['Wir gedenken **ihrer**.', 'نتذكّرهم بإجلال.']] }
  ],

  tabellen: [
    { titel: 'Personalpronomen in allen Kasus', ar: 'الضمائر في كل الحالات',
      kopf: ['Nominativ', 'Akkusativ', 'Dativ', 'Genitiv (C1)', 'بالعربية'],
      zeilen: [['ich', '**mich**', '**mir**', 'meiner', 'أنا'], ['du', '**dich**', '**dir**', 'deiner', 'أنتَ / أنتِ'], ['er', '**ihn**', '**ihm**', 'seiner', 'هو'],
               ['sie', '**sie**', '**ihr**', 'ihrer', 'هي'], ['es', '**es**', '**ihm**', 'seiner', 'هو (محايد)'], ['wir', '**uns**', '**uns**', 'unser', 'نحن'],
               ['ihr', '**euch**', '**euch**', 'euer', 'أنتم'], ['sie', '**sie**', '**ihnen**', 'ihrer', 'هم'], ['Sie', '**Sie**', '**Ihnen**', 'Ihrer', 'حضرتك']],
      hinweis: 'صيغة Genitiv نادرة جدًا، وتكفي معرفتها للقراءة.' },
    { titel: 'Reihenfolge der Objekte', ar: 'ترتيب المفعولين',
      kopf: ['Objekte', 'Reihenfolge', 'Beispiel'],
      zeilen: [['Nomen + Nomen', 'Dativ → Akkusativ', 'Ich gebe dem Kind den Ball.'],
               ['Pronomen + Nomen', 'Pronomen → Nomen', 'Ich gebe ihm den Ball. / Ich gebe ihn dem Kind.'],
               ['Pronomen + Pronomen', 'Akkusativ → Dativ', 'Ich gebe ihn ihm.']] },
    { titel: 'Verb + Akkusativ oder Dativ?', ar: 'الفعل يحدّد الحالة',
      kopf: ['+ Akkusativ', '+ Dativ'],
      zeilen: [['sehen: Ich sehe **ihn**.', 'helfen: Ich helfe **ihm**.'], ['besuchen: Ich besuche **sie**.', 'danken: Ich danke **ihr**.'],
               ['anrufen: Ich rufe **dich** an.', 'antworten: Ich antworte **dir**.'], ['fragen: Ich frage **euch**.', 'gratulieren: Ich gratuliere **euch**.'],
               ['lieben: Ich liebe **dich**.', 'gefallen: Das gefällt **mir**.'], ['kennen: Kennst du **mich**?', 'gehören: Das gehört **mir**.']],
      hinweis: 'انتبه: fragen يأخذ Akkusativ، أما antworten فيأخذ Dativ.' },
    { titel: 'Präposition + Pronomen', ar: 'حرف الجر يحدّد الحالة',
      kopf: ['Präposition', 'Kasus', 'Beispiel'],
      zeilen: [['für, ohne, gegen, um, durch', 'Akkusativ', 'für **mich** · ohne **dich** · gegen **ihn**'],
               ['mit, bei, von, zu, nach, aus, seit', 'Dativ', 'mit **mir** · bei **dir** · von **ihm** · zu **ihr**'],
               ['außer, gegenüber', 'Dativ (B1)', 'außer **ihm** · **mir** gegenüber']],
      hinweis: 'gegenüber تأتي غالبًا بعد الضمير: Sie ist mir gegenüber freundlich.' }
  ],

  // [Infinitiv, Arabisch, Perfekt, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['sehen', 'يرى (+ Akkusativ)', 'hat gesehen', 'Ich sehe **dich** morgen.', 'أراك غدًا.'],
      ['besuchen', 'يزور (+ Akkusativ)', 'hat besucht', 'Wir besuchen **euch** am Sonntag.', 'نزوركم يوم الأحد.'],
      ['anrufen', 'يتّصل بـ (+ Akkusativ)', 'hat angerufen', 'Ich rufe **Sie** heute an.', 'سأتّصل بحضرتك اليوم.'],
      ['fragen', 'يسأل (+ Akkusativ)', 'hat gefragt', 'Frag **ihn** doch!', 'اسأله!'],
      ['kennen', 'يعرف (+ Akkusativ)', 'hat gekannt', 'Kennst du **sie**?', 'هل تعرفها؟'],
      ['lieben', 'يحبّ (+ Akkusativ)', 'hat geliebt', 'Ich liebe **euch**.', 'أحبّكم.'],
      ['helfen', 'يساعد (+ Dativ)', 'hat geholfen', 'Hilfst du **mir**?', 'هل تساعدني؟'],
      ['danken', 'يشكر (+ Dativ)', 'hat gedankt', 'Ich danke **dir**.', 'أشكرك.'],
      ['gefallen', 'يعجب (+ Dativ)', 'hat gefallen', 'Gefällt **dir** die Stadt?', 'هل تعجبك المدينة؟'],
      ['gehören', 'يكون ملكًا لـ (+ Dativ)', 'hat gehört', 'Gehört das Buch **ihr**?', 'هل الكتاب ملكها؟'],
      ['antworten', 'يجيب (+ Dativ)', 'hat geantwortet', 'Bitte antworte **mir** schnell.', 'من فضلك أجبني بسرعة.'],
      ['geben', 'يعطي (+ Dativ + Akkusativ)', 'hat gegeben', 'Gib **mir** bitte das Salz.', 'أعطني الملح من فضلك.'],
      ['schmecken', 'يعجبه طعمه (+ Dativ)', 'hat geschmeckt', 'Schmeckt **dir** das Essen?', 'هل يعجبك الطعام؟']
    ],
    a2: [
      ['einladen', 'يدعو (+ Akkusativ)', 'hat eingeladen', 'Ich lade **euch** zu meiner Hochzeit ein.', 'أدعوكم إلى حفل زفافي.'],
      ['abholen', 'يصطحب (+ Akkusativ)', 'hat abgeholt', 'Ich hole **dich** um acht Uhr ab.', 'سأمرّ عليك الساعة الثامنة.'],
      ['vermissen', 'يفتقد (+ Akkusativ)', 'hat vermisst', 'Ich vermisse **dich**.', 'أفتقدك.'],
      ['stören', 'يُزعج (+ Akkusativ)', 'hat gestört', 'Störe ich **Sie**?', 'هل أزعج حضرتك؟'],
      ['begleiten', 'يرافق (+ Akkusativ)', 'hat begleitet', 'Ich begleite **dich** zum Arzt.', 'سأرافقك إلى الطبيب.'],
      ['gratulieren', 'يهنّئ (+ Dativ)', 'hat gratuliert', 'Wir gratulieren **dir**!', 'نهنّئك!'],
      ['zuhören', 'يستمع إلى (+ Dativ)', 'hat zugehört', 'Hör **mir** bitte zu!', 'استمع إليّ من فضلك!'],
      ['wehtun', 'يؤلم (+ Dativ)', 'hat wehgetan', 'Tut **dir** etwas weh?', 'هل يؤلمك شيء؟'],
      ['erklären', 'يشرح (+ Dativ + Akkusativ)', 'hat erklärt', 'Kannst du **es mir** erklären?', 'هل يمكنك أن تشرحه لي؟'],
      ['schenken', 'يهدي (+ Dativ + Akkusativ)', 'hat geschenkt', 'Den Ring? Ich schenke **ihn ihr** morgen.', 'الخاتم؟ سأهديه لها غدًا.'],
      ['zeigen', 'يُري (+ Dativ + Akkusativ)', 'hat gezeigt', 'Zeig **es mir**!', 'أرني إياه!'],
      ['leihen', 'يُعير (+ Dativ + Akkusativ)', 'hat geliehen', 'Ich leihe **es dir** gern.', 'سأعيرك إياه بكل سرور.']
    ],
    b1: [
      ['überraschen', 'يفاجئ (+ Akkusativ)', 'hat überrascht', 'Wir überraschen **sie** mit einer Party.', 'سنفاجئها بحفلة.'],
      ['unterstützen', 'يدعم (+ Akkusativ)', 'hat unterstützt', 'Wir unterstützen **euch**.', 'ندعمكم.'],
      ['beraten', 'يقدّم الاستشارة لـ (+ Akkusativ)', 'hat beraten', 'Darf ich **Sie** beraten?', 'هل يمكنني أن أساعد حضرتك في الاختيار؟'],
      ['benachrichtigen', 'يُبلغ (+ Akkusativ)', 'hat benachrichtigt', 'Wir benachrichtigen **Sie** per E-Mail.', 'سنبلغ حضرتك بالبريد الإلكتروني.'],
      ['enttäuschen', 'يخيّب أمل (+ Akkusativ)', 'hat enttäuscht', 'Du hast **mich** enttäuscht.', 'لقد خيّبت أملي.'],
      ['vertrauen', 'يثق بـ (+ Dativ)', 'hat vertraut', 'Ich vertraue **dir**.', 'أثق بك.'],
      ['widersprechen', 'يعارض (+ Dativ)', 'hat widersprochen', 'Da muss ich **Ihnen** widersprechen.', 'هنا يجب أن أعارض حضرتك.'],
      ['verzeihen', 'يسامح (+ Dativ)', 'hat verziehen', 'Kannst du **mir** verzeihen?', 'هل يمكنك أن تسامحني؟'],
      ['ausrichten', 'يُبلّغ رسالة (+ Dativ)', 'hat ausgerichtet', 'Kannst du **ihm** etwas ausrichten?', 'هل يمكنك أن تبلّغه رسالة؟'],
      ['empfehlen', 'يوصي بـ (+ Dativ + Akkusativ)', 'hat empfohlen', 'Ich kann **es Ihnen** empfehlen.', 'أستطيع أن أوصي حضرتك به.'],
      ['mitteilen', 'يُبلغ بـ (+ Dativ + Akkusativ)', 'hat mitgeteilt', 'Wir teilen **es Ihnen** schriftlich mit.', 'سنبلغ حضرتك بذلك كتابيًا.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['für', 'لـ', 'Das ist für **dich**.', 'هذا لك.', 'fuer', 'Akkusativ'],
    ['ohne', 'بدون', 'Ohne **dich** gehe ich nicht.', 'لن أذهب بدونك.', 'ohne', 'Akkusativ'],
    ['gegen', 'ضدّ', 'Ich habe nichts gegen **ihn**.', 'ليس عندي شيء ضدّه.', 'gegen', 'Akkusativ'],
    ['um … herum', 'حول', 'Die Kinder laufen um **uns** herum.', 'الأطفال يجرون حولنا.', 'um', 'Akkusativ'],
    ['durch', 'عن طريق', 'Durch **sie** habe ich die Stelle bekommen.', 'عن طريقها حصلت على الوظيفة.', 'durch', 'Akkusativ'],
    ['mit', 'مع', 'Kommst du mit **uns**?', 'هل تأتي معنا؟', 'mit', 'Dativ'],
    ['bei', 'عند', 'Ich wohne bei **ihnen**.', 'أسكن عندهم.', 'bei', 'Dativ'],
    ['von', 'من / عن', 'Ich habe lange nichts von **dir** gehört.', 'لم أسمع عنك شيئًا منذ مدة طويلة.', 'von', 'Dativ'],
    ['zu', 'إلى', 'Komm doch morgen zu **mir**!', 'تعالَ إليّ غدًا!', 'zu', 'Dativ'],
    ['nach', 'بعد', 'Nach **Ihnen**!', 'تفضّل حضرتك أولًا!', 'nach', 'Dativ: عبارة مهذّبة عند الباب.'],
    ['aus', 'من', 'Aus **ihm** ist ein guter Arzt geworden.', 'أصبح طبيبًا جيدًا.', 'aus', 'Dativ (B1)'],
    ['außer', 'ما عدا', 'Alle außer **ihm** waren da.', 'كان الجميع هناك ما عداه.', '', 'Dativ (B1)'],
    ['gegenüber', 'تجاه / مع', 'Sie ist **mir** gegenüber immer freundlich.', 'هي دائمًا لطيفة معي.', '', 'Dativ: تأتي بعد الضمير (B1).']
  ],
  praepHinweis: 'مع الأشخاص نستخدم حرف الجر ثم الضمير. أما مع الأشياء فنستخدم غالبًا da- مع حرف الجر، مثل: Ich fahre mit dem Bus → Ich fahre damit. وستتعلّم ذلك في وحدة Präpositionaladverbien.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'mich, dich, ihn …', ar: 'اختر ضمير Akkusativ', niveau: 'A1', items: [
      { s: 'Ich besuche ___ morgen. (du)', o: ['dich', 'dir', 'du'], a: 0, w: 'besuchen + Akkusativ ← dich.' },
      { s: 'Kennst du ___? (ich)', o: ['mich', 'mir', 'ich'], a: 0, w: 'kennen + Akkusativ ← mich.' },
      { s: 'Der Kaffee ist kalt. Ich trinke ___ nicht.', o: ['ihn', 'er', 'ihm'], a: 0, w: 'der Kaffee مذكر ومفعول به ← ihn.' },
      { s: 'Die Suppe ist lecker. Ich esse ___ gern.', o: ['sie', 'ihr', 'ihn'], a: 0, w: 'die Suppe مؤنث ← sie.' },
      { s: 'Das Auto ist alt. Wir verkaufen ___.', o: ['es', 'ihn', 'ihm'], a: 0, w: 'das Auto محايد ← es.' },
      { s: 'Wir warten auf ___. (ihr)', o: ['euch', 'ihr', 'ihnen'], a: 0, w: 'warten auf + Akkusativ ← euch.' },
      { s: 'Frau Weber, ich rufe ___ morgen an.', o: ['Sie', 'Ihnen', 'sie'], a: 0, w: 'anrufen + Akkusativ، للمخاطَب الرسمي ← Sie.' },
      { s: 'Die Kinder sind laut. Hörst du ___?', o: ['sie', 'ihnen', 'ihr'], a: 0, w: 'die Kinder جمع ومفعول به ← sie.' },
      { s: 'Das Geschenk ist für ___. (wir)', o: ['uns', 'wir', 'unser'], a: 0, w: 'für + Akkusativ ← uns.' },
      { s: 'Ohne ___ fahre ich nicht. (er)', o: ['ihn', 'ihm', 'er'], a: 0, w: 'ohne + Akkusativ ← ihn.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'mir, dir, ihm …', ar: 'اكتب ضمير Dativ', niveau: 'A1', items: [
      { s: 'Kannst du ___ helfen? (ich)', a: ['mir'], w: 'helfen + Dativ ← mir.' },
      { s: 'Wie geht es ___? (du)', a: ['dir'], w: 'في التعبير Wie geht es …? يأتي Dativ ← dir.' },
      { s: 'Das Buch gehört ___. (er)', a: ['ihm'], w: 'gehören + Dativ ← ihm.' },
      { s: 'Ich danke ___ für die Blumen. (sie, Singular)', a: ['ihr'], w: 'danken + Dativ، و sie (هي) ← ihr.' },
      { s: 'Gefällt ___ die Wohnung? (ihr)', a: ['euch'], w: 'gefallen + Dativ، و ihr (أنتم) ← euch.' },
      { s: 'Der Kuchen schmeckt ___. (wir)', a: ['uns'], w: 'schmecken + Dativ ← uns.' },
      { s: 'Herr Ali, ich gratuliere ___ zum Geburtstag! (Sie)', a: ['Ihnen'], w: 'gratulieren + Dativ، للمخاطَب الرسمي ← Ihnen.' },
      { s: 'Die Kinder haben Hunger. Ich gebe ___ Brot. (sie, Plural)', a: ['ihnen'], w: 'لمن أعطي؟ ← Dativ جمع: ihnen.' },
      { s: 'Ich fahre mit ___ nach Assuan. (er)', a: ['ihm'], w: 'mit + Dativ ← ihm.' },
      { s: 'Kommst du morgen zu ___? (ich)', a: ['mir'], w: 'zu + Dativ ← mir.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'Akkusativ oder Dativ?', ar: 'صنّف الضمير المظلّل', niveau: 'A1–A2',
      gruppen: ['Akkusativ', 'Dativ'], items: [
      { s: 'Ich sehe *ihn* jeden Tag.', a: 0, w: 'sehen + Akkusativ ← ihn.' },
      { s: 'Ich helfe *ihm* jeden Tag.', a: 1, w: 'helfen + Dativ ← ihm.' },
      { s: 'Das ist für *dich*.', a: 0, w: 'für + Akkusativ ← dich.' },
      { s: 'Ich komme mit *dir*.', a: 1, w: 'mit + Dativ ← dir.' },
      { s: 'Wir besuchen *euch* bald.', a: 0, w: 'besuchen + Akkusativ ← euch.' },
      { s: 'Wir antworten *euch* bald.', a: 1, w: 'antworten + Dativ ← euch (الصيغة نفسها!).' },
      { s: 'Frag *mich* doch!', a: 0, w: 'fragen + Akkusativ ← mich.' },
      { s: 'Glaub *mir*!', a: 1, w: 'glauben (يصدّق شخصًا) + Dativ ← mir.' },
      { s: 'Ich kenne *Sie* nicht.', a: 0, w: 'kennen + Akkusativ ← Sie.' },
      { s: 'Ich danke *Ihnen*.', a: 1, w: 'danken + Dativ ← Ihnen.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'Zwei Objekte: die Reihenfolge', ar: 'اختر الترتيب الصحيح', niveau: 'A2', items: [
      { s: 'Der Ball? Ich gebe ___.', o: ['ihn dem Kind', 'dem Kind ihn', 'ihm ihn'], a: 0, w: 'ضمير واسم ← الضمير أولًا: ihn dem Kind.' },
      { s: 'Das Buch? Ich gebe ___.', o: ['es ihm', 'ihm es', 'es ihn'], a: 0, w: 'ضميران ← الـ Akkusativ أولًا: es ihm.' },
      { s: 'Ich gebe ___ den Schlüssel. (sie, Singular)', o: ['ihr', 'sie', 'ihnen'], a: 0, w: 'لمن أعطي؟ ← Dativ: ihr.' },
      { s: 'Ich zeige ___ meine Fotos. (du)', o: ['dir', 'dich', 'du'], a: 0, w: 'zeigen + Dativ للشخص ← dir.' },
      { s: 'Die Fotos? Ich zeige ___ morgen.', o: ['sie dir', 'dir sie', 'sie dich'], a: 0, w: 'ضميران ← الـ Akkusativ (sie) قبل الـ Dativ (dir).' },
      { s: 'Kannst du ___ das erklären? (wir)', o: ['uns', 'unser', 'wir'], a: 0, w: 'erklären + Dativ للشخص ← uns.' },
      { s: 'Ich schenke ___ eine Uhr.', o: ['meinem Vater', 'meinen Vater', 'mein Vater'], a: 0, w: 'لمن أهدي؟ ← Dativ: meinem Vater.' },
      { s: 'Die Uhr? Ich schenke ___.', o: ['sie meinem Vater', 'meinem Vater sie', 'ihr meinem Vater'], a: 0, w: 'ضمير واسم ← الضمير (sie) أولًا.' }
    ] },
    { id: 'u5', typ: 'mc', titel: 'Präposition + Pronomen', ar: 'اختر الضمير بعد حرف الجر', niveau: 'A1–B1', items: [
      { s: 'Ich habe ein Geschenk für ___. (du)', o: ['dich', 'dir', 'du'], a: 0, w: 'für + Akkusativ ← dich.' },
      { s: 'Kommst du mit ___? (wir)', o: ['uns', 'wir', 'unser'], a: 0, w: 'mit + Dativ ← uns.' },
      { s: 'Ich wohne bei ___. (sie, Plural)', o: ['ihnen', 'sie', 'ihr'], a: 0, w: 'bei + Dativ، جمع ← ihnen.' },
      { s: 'Was hast du gegen ___? (er)', o: ['ihn', 'ihm', 'er'], a: 0, w: 'gegen + Akkusativ ← ihn.' },
      { s: 'Ich habe lange nichts von ___ gehört. (ihr)', o: ['euch', 'ihr', 'ihnen'], a: 0, w: 'von + Dativ، و ihr (أنتم) ← euch.' },
      { s: 'Ohne ___ schaffe ich das nicht. (Sie)', o: ['Sie', 'Ihnen', 'Ihr'], a: 0, w: 'ohne + Akkusativ ← Sie.' },
      { s: 'Komm doch morgen zu ___! (ich)', o: ['mir', 'mich', 'ich'], a: 0, w: 'zu + Dativ ← mir.' },
      { s: 'Alle außer ___ sind gekommen. (sie, Singular)', o: ['ihr', 'sie', 'ihnen'], a: 0, w: 'außer + Dativ، و sie (هي) ← ihr.' }
    ] },
    { id: 'u6', typ: 'satzbau', titel: 'Sätze bauen', ar: 'رتّب الكلمات لتكوّن جملة صحيحة', niveau: 'A1–A2', items: [
      { w: ['Ich', 'gebe', 'es', 'dir', 'morgen'], p: '.', alt: ['Morgen gebe ich es dir'], ar: 'سأعطيك إياه غدًا.', g: 'ضميران: الـ Akkusativ (es) قبل الـ Dativ (dir).' },
      { w: ['Kannst', 'du', 'mir', 'bitte', 'helfen'], p: '?', alt: [], ar: 'هل يمكنك أن تساعدني من فضلك؟', g: 'helfen + Dativ ← mir، والضمير يأتي مبكرًا.' },
      { w: ['Ich', 'rufe', 'Sie', 'heute', 'Abend', 'an'], p: '.', alt: ['Heute Abend rufe ich Sie an'], ar: 'سأتّصل بحضرتك مساء اليوم.', g: 'anrufen + Akkusativ ← Sie، و an في آخر الجملة.' },
      { w: ['Zeig', 'sie', 'mir', 'bitte'], p: '!', alt: [], ar: 'أرني إياها من فضلك!', g: 'الأمر في البداية، ثم الـ Akkusativ (sie) قبل الـ Dativ (mir).' },
      { w: ['Hat', 'er', 'dir', 'die', 'Wahrheit', 'gesagt'], p: '?', alt: [], ar: 'هل قال لك الحقيقة؟', g: 'الضمير dir يأتي قبل الاسم die Wahrheit.' },
      { w: ['Wir', 'fahren', 'mit', 'ihnen', 'nach', 'Hurghada'], p: '.', alt: ['Mit ihnen fahren wir nach Hurghada', 'Nach Hurghada fahren wir mit ihnen'], ar: 'نسافر معهم إلى الغردقة.', g: 'mit + Dativ ← ihnen.' }
    ] },
    { id: 'u7', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A1–A2', items: [
      { s: 'Ich helfe dich gern.', f: 2, k: 'dir', w: 'helfen + Dativ ← dir.' },
      { s: 'Kannst du mich das erklären?', f: 2, k: 'mir', w: 'erklären: الشخص في الـ Dativ ← mir.' },
      { s: 'Ich besuche ihm morgen.', f: 2, k: 'ihn', w: 'besuchen + Akkusativ ← ihn.' },
      { s: 'Das Geschenk ist für dir.', f: 4, k: 'dich', w: 'für + Akkusativ ← dich.' },
      { s: 'Ich danke Sie für die Hilfe.', f: 2, k: 'Ihnen', w: 'danken + Dativ ← Ihnen.' },
      { s: 'Kommst du mit mich?', f: 3, k: 'mir', w: 'mit + Dativ ← mir.' },
      { s: 'Wir rufen euer morgen an.', f: 2, k: 'euch', w: 'anrufen + Akkusativ ← euch.' },
      { s: 'Ich frage ihr nach dem Weg.', f: 2, k: 'sie', w: 'fragen + Akkusativ ← sie.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'er, sie oder es für Sachen', ar: 'الضمير يتبع جنس الاسم', niveau: 'A1–A2', items: [
      { s: 'Wo ist der Löffel? – ___ liegt in der Schublade.', o: ['Er', 'Es', 'Sie'], a: 0, w: 'der Löffel مذكر ← er.' },
      { s: 'Wie findest du die Jacke? – Ich finde ___ toll.', o: ['sie', 'ihn', 'es'], a: 0, w: 'die Jacke مؤنث ← sie.' },
      { s: 'Wo ist mein Handy? – Ich habe ___ nicht gesehen.', o: ['es', 'ihn', 'sie'], a: 0, w: 'das Handy محايد ← es.' },
      { s: 'Der Computer ist kaputt. Kannst du ___ reparieren?', o: ['ihn', 'er', 'es'], a: 0, w: 'der Computer مذكر ومفعول به ← ihn.' },
      { s: 'Die Blumen sind schön. Wer hat ___ gekauft?', o: ['sie', 'ihr', 'ihnen'], a: 0, w: 'die Blumen جمع ومفعول به ← sie.' },
      { s: 'Das Wetter ist schlecht. ___ regnet schon seit Tagen.', o: ['Es', 'Er', 'Sie'], a: 0, w: 'مع الطقس نستخدم دائمًا es.' },
      { s: 'Der Tee ist zu heiß. Ich trinke ___ später.', o: ['ihn', 'er', 'es'], a: 0, w: 'der Tee مذكر ومفعول به ← ihn.' },
      { s: 'Die Tür ist offen. Mach ___ bitte zu!', o: ['sie', 'ihr', 'ihn'], a: 0, w: 'die Tür مؤنث ← sie.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Ein Anruf von Oma', ar: 'مكالمة من الجدّة', niveau: 'A1', stimme: 'w',
      saetze: [
        'Oma ruft **mich** am Sonntag an.',
        'Sie fragt: „Wie geht es **dir**, mein Schatz?“',
        'Ich antworte **ihr**: „Danke, **mir** geht es gut.“',
        'Dann fragt sie nach meinem Bruder Karim.',
        'Ich sage: „Er hat jetzt eine Arbeit. Ich habe **ihn** gestern besucht.“',
        'Oma freut sich und sagt: „Grüß **ihn** von **mir**!“',
        'Im Sommer besuchen wir **sie** in Alexandria.',
        'Wir bringen **ihr** Fotos von **uns** mit.'
      ],
      fragen: [
        { s: 'Wer ruft am Sonntag an?', o: ['die Oma', 'der Bruder', 'die Mutter'], a: 0, w: 'Oma ruft mich am Sonntag an.' },
        { s: 'Was hat die Sprecherin gestern gemacht?', o: ['Sie hat ihren Bruder besucht.', 'Sie hat ihre Oma besucht.', 'Sie hat Fotos gemacht.'], a: 0, w: 'Ich habe ihn gestern besucht: ihn = Karim.' },
        { s: 'Welche Form hast du gehört? „Grüß ___ von mir!“', o: ['ihn', 'ihm', 'er'], a: 0, w: 'grüßen + Akkusativ ← ihn.' },
        { s: 'Was bringen sie der Oma mit?', o: ['Fotos', 'Blumen', 'einen Kuchen'], a: 0, w: 'Wir bringen ihr Fotos von uns mit.' }
      ] },
    { id: 'h2', titel: 'Hilfe beim Umzug', ar: 'المساعدة في الانتقال', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        'Mein Freund Tarek zieht nächste Woche um, und ich helfe **ihm**.',
        'Er hat **mich** gestern angerufen und gefragt, ob ich Zeit habe.',
        'Ich habe **ihm** gesagt: „Natürlich helfe ich **dir**!“',
        'Seine Nachbarn haben **ihm** einen Transporter geliehen.',
        'Er hat **ihn** heute abgeholt und will **ihn** am Montag zurückgeben.',
        'Seine Schwester kann leider nicht kommen, aber sie schickt **uns** Essen.',
        'Nach dem Umzug lädt Tarek **uns** alle zum Grillen ein.',
        'Ich freue mich schon darauf, denn mit **ihm** ist es immer lustig.'
      ],
      fragen: [
        { s: 'Wann zieht Tarek um?', o: ['nächste Woche', 'heute', 'letzten Montag'], a: 0, w: 'Mein Freund Tarek zieht nächste Woche um.' },
        { s: 'Wer hat Tarek den Transporter geliehen?', o: ['seine Nachbarn', 'seine Schwester', 'der Sprecher'], a: 0, w: 'Seine Nachbarn haben ihm einen Transporter geliehen.' },
        { s: 'Welche Form hast du gehört? „Natürlich helfe ich ___!“', o: ['dir', 'dich', 'du'], a: 0, w: 'helfen + Dativ ← dir.' },
        { s: 'Was macht Tarek nach dem Umzug?', o: ['Er lädt alle zum Grillen ein.', 'Er gibt eine Party im Büro.', 'Er fährt in den Urlaub.'], a: 0, w: 'Nach dem Umzug lädt Tarek uns alle zum Grillen ein.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich sehe ___ morgen. (du)', o: ['dich', 'dir', 'du'], a: 0, w: 'sehen + Akkusativ ← dich.' },
    { typ: 'mc', s: 'Hilfst du ___? (ich)', o: ['mir', 'mich', 'ich'], a: 0, w: 'helfen + Dativ ← mir.' },
    { typ: 'mc', s: 'Der Film ist gut. Ich finde ___ spannend.', o: ['ihn', 'er', 'ihm'], a: 0, w: 'der Film مذكر ومفعول به ← ihn.' },
    { typ: 'mc', s: 'Die Kinder sind müde. Ich bringe ___ ins Bett.', o: ['sie', 'ihnen', 'ihr'], a: 0, w: 'die Kinder جمع ومفعول به ← sie.' },
    { typ: 'mc', s: 'Das Fahrrad gehört ___. (er)', o: ['ihm', 'ihn', 'er'], a: 0, w: 'gehören + Dativ ← ihm.' },
    { typ: 'mc', s: 'Herr Ali, wie geht es ___?', o: ['Ihnen', 'Sie', 'Ihr'], a: 0, w: 'Wie geht es …? + Dativ، رسمي ← Ihnen.' },
    { typ: 'mc', s: 'Das ist für ___. (ihr)', o: ['euch', 'ihr', 'ihnen'], a: 0, w: 'für + Akkusativ، و ihr (أنتم) ← euch.' },
    { typ: 'mc', s: 'Die Tasche? Ich gebe ___.', o: ['sie dir', 'dir sie', 'ihr dich'], a: 0, w: 'ضميران ← الـ Akkusativ (sie) أولًا.' },
    { typ: 'mc', s: 'Ich danke ___ für die Einladung. (ihr)', o: ['euch', 'ihr', 'ihnen'], a: 0, w: 'danken + Dativ، و ihr (أنتم) ← euch.' },
    { typ: 'mc', s: 'Wo ist die Zeitung? – ___ liegt auf dem Sofa.', o: ['Sie', 'Er', 'Es'], a: 0, w: 'die Zeitung مؤنث ← sie.' },
    { typ: 'mc', s: 'Kommst du mit ___? (sie, Plural)', o: ['ihnen', 'sie', 'ihr'], a: 0, w: 'mit + Dativ، جمع ← ihnen.' },
    { typ: 'mc', s: 'Meine Schwester hat Geburtstag. Ich gratuliere ___.', o: ['ihr', 'sie', 'ihm'], a: 0, w: 'gratulieren + Dativ، مؤنث ← ihr.' },
    { typ: 'luecke', s: 'Ich liebe ___. (du)', a: ['dich'], w: 'lieben + Akkusativ ← dich.' },
    { typ: 'luecke', s: 'Kannst du ___ das Salz geben? (ich)', a: ['mir'], w: 'geben: الشخص في الـ Dativ ← mir.' },
    { typ: 'luecke', s: 'Wir besuchen ___ am Wochenende. (sie, Plural)', a: ['sie'], w: 'besuchen + Akkusativ، جمع ← sie.' },
    { typ: 'luecke', s: 'Das Essen schmeckt ___. (wir)', a: ['uns'], w: 'schmecken + Dativ ← uns.' },
    { typ: 'luecke', s: 'Ich rufe ___ später an. (er)', a: ['ihn'], w: 'anrufen + Akkusativ ← ihn.' },
    { typ: 'luecke', s: 'Ich wohne bei ___. (er)', a: ['ihm'], w: 'bei + Dativ ← ihm.' },
    { typ: 'luecke', s: 'Ohne ___ gehe ich nicht. (du)', a: ['dich'], w: 'ohne + Akkusativ ← dich.' },
    { typ: 'luecke', s: 'Gefällt ___ das Hotel? (Sie)', a: ['Ihnen'], w: 'gefallen + Dativ، رسمي ← Ihnen.' }
  ]
};
