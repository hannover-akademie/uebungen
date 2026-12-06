/* Grammatiktrainer – Modul Personalpronomen (A1–B1, Einheit 1)
   ich, du, er, sie, es, wir, ihr, sie, Sie; du oder Sie; er/sie/es für Sachen; man; es als Subjekt */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['personalpronomen'] = {
  id: 'personalpronomen', titel: 'Personalpronomen', ar: 'الضمائر الشخصية', niveau: 'A1–B1',
  intro: 'الضمائر الشخصية مثل ich، du، wir هي أول ما نتعلّمه في الألمانية، لأن الفعل يتغيّر حسب الضمير. ستتعلّم هنا كل الضمائر في حالة الفاعل، والفرق بين du و Sie، وكيف نستخدم er، sie، es مع الأشياء، ثم man و es في جمل مثل es regnet.',
  tabPraep: ['🤝', 'du أو Sie؟'],
  verbenTitel: 'Wichtige Verben mit Pronomen',
  verbenAr: 'أفعال مهمة مع الضمائر',
  verbenText: 'كل فعل مع معناه وصيغة الـ Perfekt ومثال بضمير.',
  praepTitel: 'du oder Sie? Situationen im Alltag',
  praepAr: 'متى نقول du ومتى نقول Sie؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. الضمائر بخط عريض. ثم أجب عن الأسئلة. يمكنك إخفاء النص لتتدرّب على الفهم بالسمع فقط.',

  erklaerung: [
    { titel: 'Die Personalpronomen', ar: 'الضمائر الشخصية', svg: 'pron-personen',
      text: 'في الألمانية تسعة ضمائر للفاعل. انظر إلى الرسم: في السطر الأول المفرد، وفي السطر الثاني الجمع والضمير الرسمي Sie. والفعل يأخذ نهاية مختلفة مع كل ضمير.',
      bsp: [['**Ich** heiße Amira.', 'اسمي أميرة.'],
            ['**Wir** kommen aus Ägypten.', 'نحن من مصر.'],
            ['Woher kommen **Sie**?', 'من أين حضرتك؟']] },
    { titel: 'sie – sie – Sie', ar: 'ثلاث كلمات sie', svg: '',
      text: 'كلمة sie لها ثلاثة معانٍ: «هي» للمفرد المؤنث، و«هم» للجمع، و Sie بحرف كبير للمخاطب الرسمي. ونعرف المعنى من الفعل ومن السياق، و Sie الرسمية تُكتب دائمًا بحرف كبير.',
      bsp: [['**Sie** ist Lehrerin. (Singular)', 'هي معلّمة.'],
            ['**Sie** sind Lehrer. (Plural)', 'هم معلّمون.'],
            ['Frau Ali, sind **Sie** Lehrerin? (formell)', 'سيدة علي، هل حضرتك معلّمة؟']] },
    { titel: 'du oder Sie?', ar: 'المخاطَب: غير رسمي أم رسمي؟', svg: '',
      text: 'نقول du للعائلة والأصدقاء والأطفال، وبين الشباب والزملاء غالبًا. ونقول Sie للكبار الذين لا نعرفهم، وفي المصالح والعمل والمحلات. وفي الجمع نقول ihr لعدة أشخاص نقول لكل منهم du.',
      bsp: [['Mama, hast **du** Zeit?', 'ماما، هل عندك وقت؟'],
            ['Entschuldigung, können **Sie** mir helfen?', 'عفوًا، هل يمكن لحضرتك أن تساعدني؟'],
            ['Kinder, habt **ihr** Hunger?', 'يا أولاد، هل أنتم جائعون؟']] },
    { titel: 'er, sie, es für Sachen', ar: 'الضمائر مع الأشياء', svg: '',
      text: 'في الألمانية نستخدم er، sie، es أيضًا مع الأشياء، حسب أداة الاسم: الاسم المذكر يصبح er، والمؤنث sie، والمحايد es، والجمع sie.',
      bsp: [['Wo ist [m:der Schlüssel]? – **Er** ist auf dem Tisch.', 'أين المفتاح؟ – إنه على الطاولة.'],
            ['Wie ist [f:die Wohnung]? – **Sie** ist sehr schön.', 'كيف الشقة؟ – إنها جميلة جدًا.'],
            ['Wie viel kostet [n:das Handy]? – **Es** kostet 300 Euro.', 'كم ثمن الهاتف؟ – ثمنه 300 يورو.'],
            ['Wo sind [p:die Kinder]? – **Sie** sind im Garten.', 'أين الأطفال؟ – إنهم في الحديقة.']] },
    { titel: 'Das Pronomen und das Verb', ar: 'الضمير ونهاية الفعل', svg: '',
      text: 'كل ضمير له نهاية فعل خاصة به، وتتعلّمها بالتفصيل في الدرس 2. لاحظ أن er، sie، es لها النهاية نفسها، وأن wir، sie، Sie لها النهاية نفسها أيضًا.',
      bsp: [['ich wohn**e**, du wohn**st**, er wohn**t**', 'أسكن، تسكن، يسكن'],
            ['wir wohn**en**, ihr wohn**t**, sie / Sie wohn**en**', 'نسكن، تسكنون، يسكنون'],
            ['**Er** wohnt in Kairo, **sie** wohnt in Gizeh.', 'هو يسكن في القاهرة، وهي تسكن في الجيزة.']] },
    { titel: 'man', ar: 'الضمير العام man (A2)', svg: '',
      text: 'نستخدم man عندما نتكلّم عن الناس عامة، وليس عن شخص معيّن. والفعل معه مثل er. وفي العربية نترجمه غالبًا بالمبني للمجهول أو بكلمة «الناس».',
      bsp: [['In Deutschland trennt **man** den Müll.', 'في ألمانيا تُفصل القمامة.'],
            ['Wie sagt **man** das auf Deutsch?', 'كيف يُقال هذا بالألمانية؟'],
            ['Hier darf **man** nicht rauchen.', 'هنا لا يُسمح بالتدخين.']] },
    { titel: 'es ohne Bedeutung', ar: 'es كفاعل شكلي (A2–B1)', svg: '',
      text: 'في بعض الجمل يكون es فاعلًا بدون معنى حقيقي، مثل الطقس والوقت وبعض التعبيرات الثابتة. ولا يمكن حذفه في هذه الجمل.',
      bsp: [['**Es** regnet. **Es** ist kalt.', 'إنها تمطر. الجو بارد.'],
            ['**Es** ist acht Uhr.', 'الساعة الثامنة.'],
            ['Wie geht **es** dir? – **Es** geht mir gut.', 'كيف حالك؟ – أنا بخير.'],
            ['**Es** gibt hier ein gutes Restaurant.', 'يوجد هنا مطعم جيد.']] },
    { titel: 'Pronomen in allen Kasus', ar: 'الضمائر في كل الحالات (A1–B1)', svg: '',
      text: 'للضمائر صيغ أخرى في الـ Akkusativ والـ Dativ، وصيغ قليلة الاستخدام في الـ Genitiv. تجد الجدول الكامل في قسم «الجداول»، والتفاصيل في الدرس 20.',
      bsp: [['**Ich** sehe **dich**. (Nominativ, Akkusativ)', 'أنا أراك.'],
            ['Kannst **du** **mir** helfen? (Nominativ, Dativ)', 'هل تستطيع أن تساعدني؟'],
            ['Das Geschenk ist für **ihn**.', 'الهدية له.']] }
  ],

  tabellen: [
    { titel: 'Personalpronomen im Nominativ', ar: 'الضمائر في حالة الفاعل',
      kopf: ['', 'Singular', 'بالعربية', 'Plural', 'بالعربية'],
      zeilen: [['1. Person', '**ich**', 'أنا', '**wir**', 'نحن'], ['2. Person', '**du**', 'أنتَ / أنتِ', '**ihr**', 'أنتم / أنتنّ'],
               ['3. Person', '**er / sie / es**', 'هو / هي / هو (محايد)', '**sie**', 'هم / هنّ'], ['formell', '**Sie**', 'حضرتك', '**Sie**', 'حضراتكم']],
      hinweis: 'Sie الرسمية واحدة للمفرد والجمع، وتُكتب دائمًا بحرف كبير.' },
    { titel: 'Pronomen für Sachen', ar: 'الضمير حسب أداة الاسم',
      kopf: ['Nomen', 'Pronomen', 'Beispiel'],
      zeilen: [['[m:der] Tisch', '**er**', 'Der Tisch ist neu. **Er** war teuer.'], ['[f:die] Lampe', '**sie**', 'Die Lampe ist kaputt. **Sie** geht nicht.'],
               ['[n:das] Buch', '**es**', 'Das Buch ist gut. **Es** ist spannend.'], ['[p:die] Schuhe', '**sie**', 'Die Schuhe sind schön. **Sie** passen gut.']] },
    { titel: 'Alle Formen der Personalpronomen', ar: 'الضمائر في كل الحالات',
      kopf: ['Nominativ', 'Akkusativ', 'Dativ', 'Genitiv (B2)'],
      zeilen: [['ich', 'mich', 'mir', 'meiner'], ['du', 'dich', 'dir', 'deiner'], ['er', 'ihn', 'ihm', 'seiner'], ['sie', 'sie', 'ihr', 'ihrer'], ['es', 'es', 'ihm', 'seiner'],
               ['wir', 'uns', 'uns', 'unser'], ['ihr', 'euch', 'euch', 'euer'], ['sie', 'sie', 'ihnen', 'ihrer'], ['Sie', 'Sie', 'Ihnen', 'Ihrer']],
      hinweis: 'صيغ الـ Genitiv نادرة جدًا اليوم، مثل: Wir gedenken seiner. أما الـ Akkusativ والـ Dativ فمهمّان جدًا.' },
    { titel: 'man und es', ar: 'man و es',
      kopf: ['Form', 'Gebrauch', 'Beispiel'],
      zeilen: [['man', 'Menschen allgemein (Verb wie bei er)', 'Man lernt nie aus.'], ['einen / einem', 'man im Akkusativ / Dativ (B1)', 'Das macht einen müde. Das kann einem passieren.'],
               ['es + Wetter', 'regnen, schneien, donnern', 'Es schneit.'], ['es + Zeit', 'Uhrzeit, Tageszeit', 'Es ist spät.'], ['es + Befinden', 'gehen, gefallen', 'Es geht mir gut.'], ['es gibt', 'etwas existiert', 'Es gibt viele Parks.']],
      hinweis: 'لا نكرّر man بـ er: Wenn man müde ist, soll man schlafen.' }
  ],

  // [Infinitiv, Arabisch, Perfekt, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['heißen', 'يُسمّى', 'hat geheißen', '**Ich** heiße Omar. Wie heißt **du**?', 'اسمي عمر. ما اسمك؟'],
      ['kommen', 'يأتي', 'ist gekommen', '**Wir** kommen aus Alexandria.', 'نحن من الإسكندرية.'],
      ['wohnen', 'يسكن', 'hat gewohnt', 'Wo wohnen **Sie**?', 'أين تسكن حضرتك؟'],
      ['sprechen', 'يتكلّم', 'hat gesprochen', '**Sie** spricht Arabisch und Deutsch.', 'هي تتكلّم العربية والألمانية.'],
      ['lernen', 'يتعلّم', 'hat gelernt', '**Ihr** lernt schnell!', 'أنتم تتعلّمون بسرعة!'],
      ['arbeiten', 'يعمل', 'hat gearbeitet', '**Er** arbeitet als Koch.', 'هو يعمل طبّاخًا.'],
      ['sein', 'يكون', 'ist gewesen', '**Ich** bin verheiratet.', 'أنا متزوّج.'],
      ['haben', 'يملك', 'hat gehabt', '**Wir** haben zwei Kinder.', 'عندنا طفلان.'],
      ['machen', 'يفعل', 'hat gemacht', 'Was macht **ihr** am Wochenende?', 'ماذا تفعلون في عطلة نهاية الأسبوع؟'],
      ['kosten', 'يكلّف', 'hat gekostet', 'Der Tee? **Er** kostet zwei Euro.', 'الشاي؟ ثمنه يوروان.'],
      ['gehen', 'يذهب', 'ist gegangen', 'Wie geht **es** **Ihnen**?', 'كيف حال حضرتك؟'],
      ['spielen', 'يلعب', 'hat gespielt', '**Sie** spielen im Park. (Plural)', 'هم يلعبون في الحديقة.']
    ],
    a2: [
      ['regnen', 'تمطر', 'hat geregnet', 'Heute regnet **es** den ganzen Tag.', 'اليوم تمطر طوال اليوم.'],
      ['schneien', 'تثلج', 'hat geschneit', 'Im Januar schneit **es** oft.', 'في يناير تثلج كثيرًا.'],
      ['gefallen', 'يعجب', 'hat gefallen', 'Die Stadt? **Sie** gefällt mir sehr.', 'المدينة؟ تعجبني جدًا.'],
      ['passen', 'يناسب', 'hat gepasst', 'Die Hose? **Sie** passt gut.', 'البنطلون؟ مقاسه مناسب.'],
      ['dürfen', 'يُسمح له', 'hat gedurft', 'Hier darf **man** parken.', 'هنا يُسمح بالركن.'],
      ['sagen', 'يقول', 'hat gesagt', 'Wie sagt **man** „شكرًا“ auf Deutsch?', 'كيف نقول «شكرًا» بالألمانية؟'],
      ['siezen', 'يخاطب بـ Sie', 'hat gesiezt', 'Meinen Chef sieze **ich**.', 'أخاطب مديري بـ Sie.'],
      ['duzen', 'يخاطب بـ du', 'hat geduzt', 'Wollen **wir** uns duzen?', 'هل نتخاطب بـ du؟'],
      ['funktionieren', 'يعمل (جهاز)', 'hat funktioniert', 'Der Drucker? **Er** funktioniert nicht.', 'الطابعة؟ إنها لا تعمل.'],
      ['klingeln', 'يرنّ', 'hat geklingelt', '**Es** klingelt an der Tür.', 'الجرس يرنّ عند الباب.'],
      ['dauern', 'يستغرق', 'hat gedauert', 'Der Kurs? **Er** dauert sechs Monate.', 'الدورة؟ تستمر ستة أشهر.'],
      ['schmecken', 'طعمه', 'hat geschmeckt', 'Die Suppe? **Sie** schmeckt super.', 'الشوربة؟ طعمها رائع.']
    ],
    b1: [
      ['sich handeln um', 'يتعلّق الأمر بـ', 'hat sich gehandelt', 'Bei dem Brief handelt **es** sich um eine Rechnung.', 'الخطاب عبارة عن فاتورة.'],
      ['ankommen auf', 'يتوقّف على', 'ist angekommen', '**Es** kommt auf das Wetter an.', 'الأمر يتوقّف على الطقس.'],
      ['sich lohnen', 'يستحق', 'hat sich gelohnt', '**Es** lohnt sich, Deutsch zu lernen.', 'تعلّم الألمانية يستحق العناء.'],
      ['fehlen', 'ينقص', 'hat gefehlt', '**Es** fehlt nur noch eine Unterschrift.', 'ينقص توقيع واحد فقط.'],
      ['gelingen', 'ينجح', 'ist gelungen', '**Es** ist mir gelungen, eine Wohnung zu finden.', 'نجحت في إيجاد شقة.'],
      ['passieren', 'يحدث', 'ist passiert', 'Das kann **einem** schnell passieren.', 'هذا قد يحدث لأيّ شخص بسرعة.'],
      ['sich anfühlen', 'يبدو (إحساسًا)', 'hat sich angefühlt', '**Es** fühlt sich gut an, wieder zu Hause zu sein.', 'شعور جميل أن أعود إلى البيت.'],
      ['gehen um', 'يدور حول', 'ist gegangen', 'Worum geht **es** in dem Film?', 'عمّ يدور الفيلم؟'],
      ['vorkommen', 'يحدث', 'ist vorgekommen', '**Es** kommt vor, dass der Zug Verspätung hat.', 'يحدث أن يتأخّر القطار.'],
      ['zugehen', 'يجري (الأمر)', 'ist zugegangen', 'Auf dem Markt geht **es** laut zu.', 'في السوق يكون الجو صاخبًا.']
    ]
  },

  // [Situation, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Familie', 'du', 'Papa, kommst **du** mit?', 'بابا، هل تأتي معنا؟', '', 'مع كل أفراد العائلة، حتى الجدّ والجدّة.'],
    ['Freunde', 'du', 'Hast **du** heute Zeit?', 'هل عندك وقت اليوم؟', '', ''],
    ['Kinder und Jugendliche', 'du', 'Wie alt bist **du**?', 'كم عمرك؟', '', 'حتى سن 16 تقريبًا.'],
    ['im Deutschkurs', 'du أو Sie', 'Können **Sie** das bitte wiederholen?', 'هل يمكن أن تعيد ذلك من فضلك؟', '', 'بين المشاركين غالبًا du، ومع المعلّم حسب ما يقترحه.'],
    ['Arbeit: Kollegen', 'du غالبًا', 'Trinkst **du** auch einen Kaffee?', 'هل تشرب قهوة أنت أيضًا؟', '', 'في شركات كثيرة اليوم du، لكن انتظر حتى يقترحه الآخرون.'],
    ['Arbeit: Chef, Kunden', 'Sie', 'Haben **Sie** einen Moment Zeit?', 'هل لدى حضرتك لحظة؟', '', ''],
    ['Behörden, Arzt, Bank', 'Sie', 'Brauchen **Sie** meinen Pass?', 'هل تحتاج حضرتك جواز سفري؟', '', 'دائمًا Sie.'],
    ['Fremde Erwachsene', 'Sie', 'Entschuldigung, wissen **Sie**, wo der Bahnhof ist?', 'عفوًا، هل تعرف حضرتك أين المحطة؟', '', ''],
    ['im Internet, in Sozialen Medien', 'du غالبًا', 'Hast **du** Fragen? Schreib uns!', 'هل لديك أسئلة؟ اكتب لنا!', '', 'كثير من الشركات تستخدم du في الإعلانات.'],
    ['Wechsel von Sie zu du', 'الانتقال إلى du', 'Wollen wir uns duzen? Ich bin Petra.', 'هل نتخاطب بـ du؟ أنا بيترا.', '', 'الأكبر سنًّا أو صاحب المنصب الأعلى يقترح ذلك عادةً.']
  ],
  praepHinweis: 'إذا لم تكن متأكدًا فقل Sie، فهذا مهذّب دائمًا. وإذا قال لك أحد du، يمكنك أن تقول له du أيضًا.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welches Pronomen?', ar: 'اختر الضمير المناسب', niveau: 'A1', items: [
      { s: '___ heiße Karim.', o: ['Ich', 'Du', 'Er'], a: 0, w: 'heiße ← ich.' },
      { s: 'Woher kommst ___?', o: ['du', 'ihr', 'Sie'], a: 0, w: 'kommst ← du.' },
      { s: '___ wohnen in Berlin.', o: ['Wir', 'Er', 'Du'], a: 0, w: 'wohnen ← wir أو sie أو Sie.' },
      { s: 'Was macht ___ am Abend? (Ahmed)', o: ['er', 'sie', 'es'], a: 0, w: 'Ahmed رجل ← er.' },
      { s: 'Wo arbeitet ___? (Maria)', o: ['sie', 'er', 'es'], a: 0, w: 'Maria امرأة ← sie.' },
      { s: 'Lernt ___ zusammen? (Mona und du)', o: ['ihr', 'wir', 'sie'], a: 0, w: 'أنتما ← ihr.' },
      { s: 'Herr Weber, kommen ___ aus Hamburg?', o: ['Sie', 'du', 'ihr'], a: 0, w: 'مخاطب رسمي ← Sie.' },
      { s: 'Mein Mann und ich – ___ sind seit zehn Jahren verheiratet.', o: ['wir', 'sie', 'ihr'], a: 0, w: 'أنا وزوجي ← wir.' },
      { s: 'Wo sind die Kinder? ___ sind im Garten.', o: ['Sie', 'Wir', 'Ihr'], a: 0, w: 'die Kinder ← sie (جمع).' },
      { s: 'Das Baby schläft. ___ ist müde.', o: ['Es', 'Er', 'Sie'], a: 0, w: 'das Baby ← es.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'er, sie oder es?', ar: 'اكتب الضمير المناسب للشيء', niveau: 'A1', items: [
      { s: 'Der Kaffee ist heiß. ___ ist sehr gut.', a: ['er'], w: 'der Kaffee ← er.' },
      { s: 'Die Tasche ist neu. ___ war teuer.', a: ['sie'], w: 'die Tasche ← sie.' },
      { s: 'Das Zimmer ist klein, aber ___ ist hell.', a: ['es'], w: 'das Zimmer ← es.' },
      { s: 'Wo ist mein Handy? Ist ___ in deiner Tasche?', a: ['es'], w: 'das Handy ← es.' },
      { s: 'Wie findest du den Film? – Ich finde, ___ ist langweilig.', a: ['er'], w: 'der Film ← er.' },
      { s: 'Die Äpfel sind frisch. ___ kommen aus dem Garten.', a: ['sie'], w: 'جمع ← sie.' },
      { s: 'Die Wohnung ist teuer, aber ___ liegt zentral.', a: ['sie'], w: 'die Wohnung ← sie.' },
      { s: 'Der Bus kommt nicht. Ist ___ heute zu spät?', a: ['er'], w: 'der Bus ← er.' },
      { s: 'Das Wetter ist schön. ___ ist warm und sonnig.', a: ['es'], w: 'das Wetter ← es.' },
      { s: 'Die Schuhe sind toll. Wie viel kosten ___?', a: ['sie'], w: 'جمع ← sie.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'du, ihr oder Sie?', ar: 'صنّف المخاطَب', niveau: 'A1–A2',
      gruppen: ['du', 'ihr', 'Sie'], items: [
      { s: 'zu deiner *Schwester*', a: 0, w: 'العائلة ← du.' },
      { s: 'zu deinen *Freunden* (mehrere)', a: 1, w: 'عدة أصدقاء ← ihr.' },
      { s: 'zum *Arzt*', a: 2, w: 'رسمي ← Sie.' },
      { s: 'zu einem *Kind*', a: 0, w: 'طفل ← du.' },
      { s: 'zur *Mitarbeiterin* im Bürgeramt', a: 2, w: 'مصلحة ← Sie.' },
      { s: 'zu deinen *Eltern* (beide)', a: 1, w: 'شخصان من العائلة ← ihr.' },
      { s: 'zu einer *fremden* Frau auf der Straße', a: 2, w: 'شخص غريب بالغ ← Sie.' },
      { s: 'zu deinem besten *Freund*', a: 0, w: 'صديق ← du.' },
      { s: 'zu den *Kindern* im Kindergarten', a: 1, w: 'عدة أطفال ← ihr.' },
      { s: 'zu deinem neuen *Vermieter*', a: 2, w: 'علاقة رسمية ← Sie.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'sie, sie oder Sie?', ar: 'ماذا تعني sie هنا؟', niveau: 'A1', items: [
      { s: 'Sie wohnt in Köln.', o: ['هي', 'هم', 'حضرتك'], a: 0, w: 'wohnt ← مفرد مؤنث.' },
      { s: 'Sie wohnen in Köln? (Frage an einen Mann)', o: ['حضرتك', 'هي', 'هم'], a: 0, w: 'سؤال لشخص ← Sie الرسمية.' },
      { s: 'Die Kinder? Sie spielen draußen.', o: ['هم', 'هي', 'حضرتك'], a: 0, w: 'die Kinder ← جمع.' },
      { s: 'Meine Mutter? Sie ist Ärztin.', o: ['هي', 'هم', 'حضرتك'], a: 0, w: 'ist ← مفرد.' },
      { s: 'Entschuldigung, sprechen Sie Englisch?', o: ['حضرتك', 'هي', 'هم'], a: 0, w: 'سؤال مهذّب ← Sie.' },
      { s: 'Die Nachbarn? Sie sind sehr nett.', o: ['هم', 'هي', 'حضرتك'], a: 0, w: 'sind + Nachbarn ← جمع.' },
      { s: 'Die Lampe? Sie ist kaputt.', o: ['هي (المصباح)', 'هم', 'حضرتك'], a: 0, w: 'die Lampe ← sie.' },
      { s: 'Frau Schmidt, haben Sie Kinder?', o: ['حضرتك', 'هي', 'هم'], a: 0, w: 'مخاطبة مباشرة ← Sie.' }
    ] },
    { id: 'u5', typ: 'mc', titel: 'man und es', ar: 'man و es', niveau: 'A2–B1', items: [
      { s: 'In Ägypten isst ___ viel Brot.', o: ['man', 'es', 'er'], a: 0, w: 'الناس عامة ← man.' },
      { s: 'Heute regnet ___.', o: ['es', 'man', 'er'], a: 0, w: 'الطقس ← es.' },
      { s: 'Wie geht ___ dir?', o: ['es', 'man', 'du'], a: 0, w: 'Wie geht es dir?' },
      { s: 'Hier darf ___ nicht parken.', o: ['man', 'es', 'sie'], a: 0, w: 'قاعدة عامة ← man.' },
      { s: '___ ist schon zehn Uhr!', o: ['Es', 'Man', 'Er'], a: 0, w: 'الوقت ← es.' },
      { s: '___ gibt hier keinen Supermarkt.', o: ['Es', 'Man', 'Er'], a: 0, w: 'es gibt.' },
      { s: 'Wie schreibt ___ das?', o: ['man', 'es', 'ihr'], a: 0, w: 'سؤال عام ← man.' },
      { s: 'Worum geht ___ in dem Buch?', o: ['es', 'man', 'er'], a: 0, w: 'es geht um (B1).' }
    ] },
    { id: 'u6', typ: 'satzbau', titel: 'Sätze bauen', ar: 'رتّب الكلمات لتكوّن جملة صحيحة', niveau: 'A1–A2', items: [
      { w: ['Ich', 'komme', 'aus', 'Ägypten'], p: '.', alt: ['Aus Ägypten komme ich'], ar: 'أنا من مصر.', g: 'ich + komme.' },
      { w: ['Woher', 'kommen', 'Sie'], p: '?', alt: [], ar: 'من أين حضرتك؟', g: 'سؤال: أداة الاستفهام ثم الفعل ثم Sie.' },
      { w: ['Wir', 'wohnen', 'jetzt', 'in', 'Hannover'], p: '.', alt: ['Jetzt wohnen wir in Hannover'], ar: 'نسكن الآن في هانوفر.', g: 'wir + wohnen.' },
      { w: ['Habt', 'ihr', 'heute', 'Zeit'], p: '?', alt: [], ar: 'هل عندكم وقت اليوم؟', g: 'ihr + habt.' },
      { w: ['In', 'Deutschland', 'trennt', 'man', 'den', 'Müll'], p: '.', alt: ['Man trennt in Deutschland den Müll'], ar: 'في ألمانيا تُفصل القمامة.', g: 'man + trennt.' },
      { w: ['Heute', 'regnet', 'es', 'sehr', 'stark'], p: '.', alt: ['Es regnet heute sehr stark'], ar: 'اليوم تمطر بشدّة.', g: 'es regnet.' }
    ] },
    { id: 'u7', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A1–A2', items: [
      { s: 'Du komme aus Syrien.', f: 0, k: 'Ich', w: 'komme ← ich.' },
      { s: 'Wir wohnt in Bonn.', f: 1, k: 'wohnen', w: 'wir ← wohnen.' },
      { s: 'Der Tisch ist neu, sie war teuer.', f: 4, k: 'er', w: 'der Tisch ← er.' },
      { s: 'Herr Ali, kommen du aus Kairo?', f: 3, k: 'Sie', w: 'مع Herr Ali ← رسمي: kommen Sie.' },
      { s: 'Das Kind ist müde, er schläft.', f: 4, k: 'es', w: 'das Kind ← es.' },
      { s: 'Heute regnet man.', f: 2, k: 'es', w: 'الطقس ← es.' },
      { s: 'Frau Becker, kommen ihr morgen?', f: 3, k: 'Sie', w: 'شخص واحد رسمي ← kommen Sie.' },
      { s: 'In Deutschland isst er viel Brot.', f: 3, k: 'man', w: 'الناس عامة ← man.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Das passende Pronomen', ar: 'اختر الضمير المناسب في الحوار', niveau: 'A1–A2', items: [
      { s: 'A: Wo ist Papa? – B: ___ ist in der Küche.', o: ['Er', 'Es', 'Sie'], a: 0, w: 'Papa ← er.' },
      { s: 'A: Wie ist die Pizza? – B: ___ ist lecker.', o: ['Sie', 'Er', 'Es'], a: 0, w: 'die Pizza ← sie.' },
      { s: 'A: Kommt ihr mit? – B: Ja, ___ kommen mit.', o: ['wir', 'ihr', 'sie'], a: 0, w: 'سؤال بـ ihr ← جواب بـ wir.' },
      { s: 'A: Hast du Zeit? – B: Ja, ___ habe Zeit.', o: ['ich', 'du', 'er'], a: 0, w: 'سؤال بـ du ← جواب بـ ich.' },
      { s: 'A: Sprechen Sie Deutsch? – B: Ja, ___ spreche ein bisschen Deutsch.', o: ['ich', 'Sie', 'wir'], a: 0, w: 'سؤال بـ Sie ← جواب بـ ich.' },
      { s: 'A: Wo ist das Auto? – B: ___ steht vor dem Haus.', o: ['Es', 'Er', 'Sie'], a: 0, w: 'das Auto ← es.' },
      { s: 'A: Wo sind meine Schlüssel? – B: ___ liegen auf dem Tisch.', o: ['Sie', 'Er', 'Es'], a: 0, w: 'جمع ← sie.' },
      { s: 'A: Wie heißt der Lehrer? – B: ___ heißt Herr Krause.', o: ['Er', 'Sie', 'Es'], a: 0, w: 'der Lehrer ← er.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Meine Familie und ich', ar: 'عائلتي وأنا', niveau: 'A1', stimme: 'w',
      saetze: [
        'Hallo! **Ich** heiße Salma und **ich** komme aus Ägypten.',
        '**Ich** wohne mit meiner Familie in Hannover.',
        'Mein Mann heißt Tarek, **er** arbeitet in einem Krankenhaus.',
        'Wir haben eine Tochter, **sie** ist sieben Jahre alt.',
        'Und wir haben ein Baby, **es** heißt Adam.',
        '**Wir** sprechen zu Hause Arabisch und ein bisschen Deutsch.',
        'Meine Eltern wohnen in Kairo, **sie** besuchen uns im Sommer.',
        'Und **Sie**? Woher kommen **Sie**?'
      ],
      fragen: [
        { s: 'Woher kommt Salma?', o: ['aus Ägypten', 'aus Syrien', 'aus Hannover'], a: 0, w: 'ich komme aus Ägypten.' },
        { s: 'Wo arbeitet Tarek?', o: ['in einem Krankenhaus', 'in einer Schule', 'in einem Restaurant'], a: 0, w: 'er arbeitet in einem Krankenhaus.' },
        { s: 'Wie heißt das Baby?', o: ['Adam', 'Tarek', 'Omar'], a: 0, w: 'es heißt Adam.' },
        { s: 'Wer besucht die Familie im Sommer?', o: ['die Eltern', 'die Tochter', 'die Nachbarn'], a: 0, w: 'Meine Eltern … sie besuchen uns im Sommer.' }
      ] },
    { id: 'h2', titel: 'Du oder Sie?', ar: 'du أم Sie؟', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        'Als ich nach Deutschland gekommen bin, waren „du“ und „Sie“ für mich schwierig.',
        'Im Arabischen sagt **man** zu fast allen Menschen dasselbe Wort.',
        'Am ersten Arbeitstag habe **ich** meinen Kollegen gefragt: „Woher kommen **Sie**?“',
        '**Er** hat gelacht und gesagt: „Hier sagen **wir** alle du. **Ich** bin Jan.“',
        'Aber meinen Chef sieze **ich** bis heute, und **er** siezt mich auch.',
        'Beim Arzt und beim Amt sagt **man** natürlich immer **Sie**.',
        'Meine Kinder duzen ihre Lehrerin nicht, **sie** sagen „Frau Wagner“ und **Sie**.',
        'Mein Tipp: Wenn **man** unsicher ist, sagt **man** am besten **Sie**.'
      ],
      fragen: [
        { s: 'Was hat Jan gesagt?', o: ['Hier sagen wir alle du.', 'Bitte sagen Sie Sie.', 'Ich komme aus Berlin.'], a: 0, w: 'Hier sagen wir alle du. Ich bin Jan.' },
        { s: 'Wie spricht der Mann mit seinem Chef?', o: ['mit Sie', 'mit du', 'auf Englisch'], a: 0, w: 'meinen Chef sieze ich bis heute.' },
        { s: 'Wie sprechen die Kinder mit der Lehrerin?', o: ['mit Sie', 'mit du', 'mit ihr'], a: 0, w: 'sie sagen „Frau Wagner“ und Sie.' },
        { s: 'Was ist sein Tipp?', o: ['Wenn man unsicher ist, Sie sagen.', 'Immer du sagen.', 'Nichts sagen.'], a: 0, w: 'Wenn man unsicher ist, sagt man am besten Sie.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: '___ wohne in Köln.', o: ['Ich', 'Er', 'Wir'], a: 0, w: 'wohne ← ich.' },
    { typ: 'mc', s: 'Wie heißt ___?', o: ['du', 'ich', 'wir'], a: 0, w: 'heißt + سؤال ← du.' },
    { typ: 'mc', s: '___ kommen aus Marokko. (Lina und ich)', o: ['Wir', 'Sie', 'Ihr'], a: 0, w: 'أنا ولينا ← wir.' },
    { typ: 'mc', s: 'Wo arbeitet ihr Mann? ___ arbeitet bei der Post.', o: ['Er', 'Sie', 'Es'], a: 0, w: 'der Mann ← er.' },
    { typ: 'mc', s: 'Kinder, seid ___ fertig?', o: ['ihr', 'du', 'Sie'], a: 0, w: 'عدة أطفال ← ihr.' },
    { typ: 'mc', s: 'Frau Klein, haben ___ einen Termin?', o: ['Sie', 'du', 'ihr'], a: 0, w: 'رسمي ← Sie.' },
    { typ: 'mc', s: 'Der Tee ist kalt. ___ schmeckt nicht.', o: ['Er', 'Sie', 'Es'], a: 0, w: 'der Tee ← er.' },
    { typ: 'mc', s: 'Die Brille ist neu. ___ war teuer.', o: ['Sie', 'Er', 'Es'], a: 0, w: 'die Brille ← sie.' },
    { typ: 'mc', s: 'Das Hotel ist schön. ___ liegt am Meer.', o: ['Es', 'Er', 'Sie'], a: 0, w: 'das Hotel ← es.' },
    { typ: 'mc', s: 'Heute schneit ___.', o: ['es', 'man', 'er'], a: 0, w: 'الطقس ← es.' },
    { typ: 'mc', s: 'Im Kino darf ___ nicht telefonieren.', o: ['man', 'es', 'er'], a: 0, w: 'قاعدة عامة ← man.' },
    { typ: 'mc', s: 'Wie sagt man zum Arzt?', o: ['Sie', 'du', 'ihr'], a: 0, w: 'الطبيب ← Sie.' },
    { typ: 'luecke', s: 'Mein Bruder ist 20. ___ studiert in Mansura.', a: ['er'], w: 'mein Bruder ← er.' },
    { typ: 'luecke', s: 'Meine Schwester ist Lehrerin. ___ arbeitet in Kairo.', a: ['sie'], w: 'meine Schwester ← sie.' },
    { typ: 'luecke', s: 'Das Kind ist krank. ___ hat Fieber.', a: ['es'], w: 'das Kind ← es.' },
    { typ: 'luecke', s: 'Meine Freunde und ich – ___ spielen Fußball.', a: ['wir'], w: 'أنا وأصدقائي ← wir.' },
    { typ: 'luecke', s: 'Wo sind die Tickets? – ___ sind in meiner Tasche.', a: ['sie'], w: 'جمع ← sie.' },
    { typ: 'luecke', s: 'Wie geht ___ Ihnen?', a: ['es'], w: 'Wie geht es Ihnen?' },
    { typ: 'luecke', s: 'Anna und Paul, kommt ___ morgen?', a: ['ihr'], w: 'مخاطبة شخصين ← ihr.' },
    { typ: 'luecke', s: 'Wie schreibt ___ das Wort? (allgemein)', a: ['man'], w: 'سؤال عام ← man.' }
  ]
};
