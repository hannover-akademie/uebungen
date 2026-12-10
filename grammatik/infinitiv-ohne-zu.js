/* Grammatiktrainer – Modul Infinitiv ohne zu (B1, Einheit 69)
   Modalverben, werden, lassen, gehen/kommen/fahren + Infinitiv, bleiben, sehen/hören/fühlen, lernen/helfen; Perfekt */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['infinitiv-ohne-zu'] = {
  id: 'infinitiv-ohne-zu', titel: 'Infinitiv ohne zu', ar: 'المصدر بدون zu', niveau: 'B1',
  intro: 'بعد بعض الأفعال يأتي المصدر بدون zu. أهمّها الأفعال الناقصة و werden و lassen، وأفعال الحركة مثل gehen و fahren، و bleiben، وأفعال الإدراك مثل sehen و hören. تعلّم هذه المجموعة، لأنّ معظم الأفعال الأخرى تحتاج zu.',
  tabVerben: ['🔤', 'الأفعال بدون zu'],
  tabPraep: ['🧩', 'تعبيرات ثابتة'],
  verbenTitel: 'Verben mit Infinitiv ohne zu',
  verbenAr: 'أفعال يأتي بعدها المصدر بدون zu',
  verbenText: 'في العمود الثالث الصيغة في Perfekt مع مصدر. مع الأفعال الناقصة و lassen و sehen و hören نستخدم في Perfekt مصدرين.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Feste Ausdrücke',
  praepAr: 'تعبيرات ثابتة بدون zu',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى المصادر بدون zu المكتوبة بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Modalverben, werden, lassen', ar: 'الأفعال الناقصة و werden و lassen', svg: 'ohne-zu',
      text: 'بعد können و müssen و dürfen و sollen و wollen و möchten، وبعد werden و lassen، يأتي المصدر بدون zu في آخر الجملة.',
      bsp: [['Ich **kann** gut **schwimmen**.', 'أستطيع أن أسبح جيّدًا.'],
            ['Wir **werden** morgen **kommen**.', 'سنأتي غدًا.'],
            ['Ich **lasse** mein Auto **waschen**.', 'أغسل سيارتي في المغسلة.']] },
    { titel: 'Bewegung: gehen, kommen, fahren', ar: 'أفعال الحركة', svg: '',
      text: 'مع gehen و kommen و fahren نقول إلى أين نذهب لنفعل شيئًا، بدون zu.',
      bsp: [['Wir **gehen** heute **einkaufen**.', 'سنذهب للتسوّق اليوم.'],
            ['**Kommst** du mit Kaffee **trinken**?', 'هل تأتي معنا لشرب القهوة؟'],
            ['Am Samstag **fahren** wir **einkaufen**.', 'يوم السبت نذهب بالسيارة للتسوّق.']] },
    { titel: 'bleiben', ar: 'يبقى', svg: '',
      text: 'bleiben مع sitzen و stehen و liegen و wohnen يأتي بدون zu.',
      bsp: [['Bitte **bleiben** Sie **sitzen**.', 'ابقَ جالسًا من فضلك.'],
            ['Der Bus **bleibt** plötzlich **stehen**.', 'الباص يتوقّف فجأة.'],
            ['Am Sonntag **bleibe** ich lange im Bett **liegen**.', 'يوم الأحد أبقى في السرير طويلًا.']] },
    { titel: 'sehen, hören, fühlen', ar: 'أفعال الإدراك', svg: '',
      text: 'بعد sehen و hören و fühlen يأتي شخص أو شيء في Akkusativ، ثم المصدر بدون zu.',
      bsp: [['Ich **sehe** die Kinder im Garten **spielen**.', 'أرى الأطفال يلعبون في الحديقة.'],
            ['Wir **hören** den Nachbarn **singen**.', 'نسمع الجار يغنّي.'],
            ['Sie **fühlt** ihr Herz schnell **schlagen**.', 'تشعر بقلبها يدقّ بسرعة.']] },
    { titel: 'lernen und helfen', ar: 'lernen و helfen', svg: '',
      text: 'مع جملة قصيرة يأتي بعد lernen و helfen المصدر بدون zu. ومع جملة طويلة يمكن أن نستخدم zu.',
      bsp: [['Mein Sohn **lernt** **schwimmen**.', 'ابني يتعلّم السباحة.'],
            ['Ich **helfe** dir **tragen**.', 'سأساعدك في الحمل.'],
            ['Er lernt, sich in der neuen Stadt **zurechtzufinden**.', 'يتعلّم أن يتدبّر أمره في المدينة الجديدة. (مع zu)']] },
    { titel: 'Perfekt: zwei Infinitive', ar: 'Perfekt: مصدران', svg: '',
      text: 'مع الأفعال الناقصة و lassen، وغالبًا مع sehen و hören، نقول في Perfekt مصدرين في آخر الجملة. ومع gehen نقول ist … gegangen.',
      bsp: [['Ich **habe** nicht **kommen können**.', 'لم أستطع أن آتي.'],
            ['Wir **haben** das Auto **reparieren lassen**.', 'أصلحنا السيارة عند الميكانيكي.'],
            ['Sie **ist** **einkaufen gegangen**.', 'ذهبت للتسوّق.']] },
    { titel: 'Achtung: brauchen', ar: 'انتبه: brauchen', svg: '',
      text: 'brauchen مع النفي يأخذ zu في اللغة المكتوبة، مثل Du brauchst nicht zu kommen. في الكلام نسمعه أحيانًا بدون zu، لكن في الامتحان اكتب zu.',
      bsp: [['Du **brauchst** nicht **zu warten**.', 'لا داعي أن تنتظر.']] }
  ],

  tabellen: [
    { titel: 'Verben ohne zu', ar: 'الأفعال بدون zu',
      kopf: ['Gruppe', 'Verben', 'Beispiel'],
      zeilen: [['Modalverben', 'können, müssen, dürfen, sollen, wollen, möchten', 'Ich **muss** **gehen**.'], ['Futur / lassen', 'werden, lassen', 'Er **wird** **kommen**.'], ['Bewegung', 'gehen, kommen, fahren', 'Wir **gehen** **essen**.'], ['bleiben', 'bleiben + sitzen / stehen / liegen', 'Er **bleibt** **stehen**.'], ['Wahrnehmung', 'sehen, hören, fühlen, spüren', 'Ich **höre** ihn **lachen**.'], ['oft ohne zu', 'lernen, helfen', 'Sie **lernt** **lesen**.']] },
    { titel: 'Perfekt', ar: 'Perfekt',
      kopf: ['Präsens', 'Perfekt'],
      zeilen: [['Ich **kann** nicht **kommen**.', 'Ich **habe** nicht **kommen können**.'], ['Ich **lasse** das Auto **waschen**.', 'Ich **habe** das Auto **waschen lassen**.'], ['Ich **sehe** ihn **kommen**.', 'Ich **habe** ihn **kommen sehen**.'], ['Wir **gehen** **schwimmen**.', 'Wir **sind** **schwimmen gegangen**.'], ['Er **bleibt** **sitzen**.', 'Er **ist** **sitzen geblieben**.']] }
  ],

  // [Verb, Arabisch, Perfekt, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['können', 'يستطيع', 'hat … können', 'Ich **kann** Arabisch **sprechen**.', 'أستطيع أن أتكلّم العربيّة.'],
      ['müssen', 'يجب', 'hat … müssen', 'Ich **muss** jetzt **gehen**.', 'يجب أن أذهب الآن.'],
      ['wollen', 'يريد', 'hat … wollen', 'Wir **wollen** ein Haus **kaufen**.', 'نريد أن نشتري بيتًا.'],
      ['möchten', 'يودّ', '–', 'Ich **möchte** **bezahlen**.', 'أريد أن أدفع.'],
      ['gehen + Infinitiv', 'يذهب لـ', 'ist … gegangen', 'Wir **gehen** **schwimmen**.', 'نذهب للسباحة.']
    ],
    a2: [
      ['dürfen', 'يُسمح', 'hat … dürfen', 'Hier **darf** man nicht **parken**.', 'لا يُسمح بالوقوف هنا.'],
      ['sollen', 'ينبغي', 'hat … sollen', 'Du **sollst** mehr **schlafen**.', 'ينبغي أن تنام أكثر.'],
      ['werden', 'سوف', '–', 'Ich **werde** dich **anrufen**.', 'سأتّصل بك.'],
      ['lassen', 'يجعل / يترك', 'hat … lassen', 'Ich **lasse** mir die Haare **schneiden**.', 'أقصّ شعري عند الحلّاق.'],
      ['kommen + Infinitiv', 'يأتي لـ', 'ist … gekommen', '**Kommst** du mit **essen**?', 'هل تأتي معنا للأكل؟'],
      ['fahren + Infinitiv', 'يسافر لـ', 'ist … gefahren', 'Wir **fahren** am Samstag **einkaufen**.', 'نذهب يوم السبت بالسيارة للتسوّق.'],
      ['lernen', 'يتعلّم', 'hat … gelernt', 'Meine Tochter **lernt** Fahrrad **fahren**.', 'ابنتي تتعلّم ركوب الدراجة.']
    ],
    b1: [
      ['bleiben', 'يبقى', 'ist … geblieben', 'Bitte **bleiben** Sie **sitzen**!', 'ابقَ جالسًا من فضلك!'],
      ['sehen', 'يرى', 'hat … sehen / gesehen', 'Ich **sehe** den Bus **kommen**.', 'أرى الباص قادمًا.'],
      ['hören', 'يسمع', 'hat … hören / gehört', 'Ich **höre** das Baby **weinen**.', 'أسمع الطفل يبكي.'],
      ['fühlen / spüren', 'يشعر', 'hat … gefühlt', 'Ich **spüre** mein Herz **klopfen**.', 'أشعر بقلبي يدقّ.'],
      ['helfen', 'يساعد', 'hat … helfen / geholfen', 'Hilfst du mir den Koffer **tragen**?', 'هل تساعدني في حمل الحقيبة؟'],
      ['spazieren gehen', 'يتنزّه', 'ist spazieren gegangen', 'Abends **gehen** wir am Nil **spazieren**.', 'في المساء نتمشّى على النيل.'],
      ['stehen bleiben', 'يتوقّف', 'ist stehen geblieben', 'Meine Uhr ist **stehen geblieben**.', 'ساعتي توقّفت.'],
      ['liegen bleiben', 'يبقى مستلقيًا / يبقى في مكانه', 'ist liegen geblieben', 'Ich bin krank und **bleibe** im Bett **liegen**.', 'أنا مريض وأبقى في السرير.'],
      ['kennenlernen', 'يتعرّف', 'hat kennengelernt', 'Wo hast du deine Frau **kennengelernt**?', 'أين تعرّفت على زوجتك؟'],
      ['schlafen gehen', 'يذهب للنوم', 'ist schlafen gegangen', 'Die Kinder **gehen** um acht **schlafen**.', 'الأطفال ينامون في الثامنة.'],
      ['essen gehen', 'يأكل في الخارج', 'ist essen gegangen', 'Am Freitag **gehen** wir **essen**.', 'يوم الجمعة نأكل في مطعم.'],
      ['baden gehen', 'يذهب للسباحة', 'ist baden gegangen', 'Im Sommer **gehen** wir im Meer **baden**.', 'في الصيف نسبح في البحر.']
    ]
  },

  // [Ausdruck, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['einkaufen gehen', 'يذهب للتسوّق', 'Ich **gehe** schnell **einkaufen**.', 'سأذهب للتسوّق بسرعة.', '🛒', 'Bewegung'],
    ['spazieren gehen', 'يتمشّى', 'Wir **gehen** im Park **spazieren**.', 'نتمشّى في الحديقة.', '🚶', 'Bewegung'],
    ['schwimmen gehen', 'يذهب للسباحة', '**Gehst** du mit **schwimmen**?', 'هل تأتي معي للسباحة؟', '🏊', 'Bewegung'],
    ['tanzen gehen', 'يذهب للرقص', 'Am Samstag **gehen** sie **tanzen**.', 'يوم السبت يذهبون للرقص.', '💃', 'Bewegung'],
    ['sitzen bleiben', 'يبقى جالسًا', 'Er **bleibt** einfach **sitzen**.', 'يبقى جالسًا ببساطة.', '🪑', 'bleiben'],
    ['stehen bleiben', 'يتوقّف', 'Bitte **bleiben** Sie hier **stehen**.', 'من فضلك قف هنا.', '🛑', 'bleiben'],
    ['kennenlernen', 'يتعرّف', 'Ich möchte dich **kennenlernen**.', 'أريد أن أتعرّف عليك.', '🤝', 'ein Wort'],
    ['Rad fahren lernen', 'يتعلّم ركوب الدراجة', 'Mein Sohn **lernt** **Rad fahren**.', 'ابني يتعلّم ركوب الدراجة.', '🚲', 'lernen']
  ],
  praepHinweis: 'تذكّر: معظم الأفعال الأخرى (versuchen و vergessen و anfangen …) تحتاج zu.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Mit oder ohne zu?', ar: 'مع zu أم بدونها؟', niveau: 'B1', items: [
      { s: 'Wir gehen heute ___.', o: ['schwimmen', 'zu schwimmen'], a: 0, w: 'gehen ← ohne zu.' },
      { s: 'Ich vergesse oft, ___.', o: ['zu frühstücken', 'frühstücken'], a: 0, w: 'vergessen ← mit zu.' },
      { s: 'Bitte bleiben Sie ___.', o: ['sitzen', 'zu sitzen'], a: 0, w: 'bleiben ← ohne zu.' },
      { s: 'Ich höre die Vögel ___.', o: ['singen', 'zu singen'], a: 0, w: 'hören ← ohne zu.' },
      { s: 'Er versucht, die Tür ___.', o: ['zu öffnen', 'öffnen'], a: 0, w: 'versuchen ← mit zu.' },
      { s: 'Sie lässt den Arzt ___.', o: ['kommen', 'zu kommen'], a: 0, w: 'lassen ← ohne zu.' },
      { s: 'Mein Bruder lernt ___.', o: ['Auto fahren', 'Auto zu fahren'], a: 0, w: 'lernen (kurz) ← ohne zu.' },
      { s: 'Es ist schön, dich ___.', o: ['zu sehen', 'sehen'], a: 0, w: 'Es ist … ← zu.' }
    ] },
    { id: 'u2', typ: 'sortieren', titel: 'Welche Verben brauchen zu?', ar: 'أيّ الأفعال تحتاج zu؟', niveau: 'B1',
      gruppen: ['ohne zu', 'mit zu'], items: [
      { s: '*können*', a: 0, w: 'Modalverb.' },
      { s: '*versuchen*', a: 1, w: 'mit zu.' },
      { s: '*gehen*', a: 0, w: 'Bewegung.' },
      { s: '*vergessen*', a: 1, w: 'mit zu.' },
      { s: '*lassen*', a: 0, w: 'ohne zu.' },
      { s: '*anfangen*', a: 1, w: 'mit zu.' },
      { s: '*sehen*', a: 0, w: 'Wahrnehmung.' },
      { s: '*vorhaben*', a: 1, w: 'mit zu.' },
      { s: '*bleiben*', a: 0, w: 'ohne zu.' },
      { s: '*hoffen*', a: 1, w: 'mit zu.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze den Infinitiv', ar: 'أكمل بالمصدر (مع zu أو بدونها)', niveau: 'B1', items: [
      { s: 'Ich gehe jetzt ___. (einkaufen)', a: ['einkaufen'], w: 'gehen ← ohne zu.' },
      { s: 'Ich habe keine Lust, ___. (einkaufen)', a: ['einzukaufen'], w: 'Lust haben ← zu.' },
      { s: 'Wir sehen die Sonne ___. (aufgehen)', a: ['aufgehen'], w: 'sehen ← ohne zu.' },
      { s: 'Er hat vergessen, das Fenster ___. (zumachen)', a: ['zuzumachen'], w: 'zu + zumachen ← zuzumachen.' },
      { s: 'Du sollst nicht so viel ___. (essen)', a: ['essen'], w: 'Modalverb ← ohne zu.' },
      { s: 'Ich lasse meinen Sohn heute länger ___. (schlafen)', a: ['schlafen'], w: 'lassen ← ohne zu.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'B1', items: [
      { w: ['Wir', 'gehen', 'am', 'Abend', 'spazieren'], p: '.', alt: [['Am', 'Abend', 'gehen', 'wir', 'spazieren']], ar: 'نتمشّى في المساء.', g: 'gehen + Infinitiv.' },
      { w: ['Ich', 'höre', 'die', 'Kinder', 'lachen'], p: '.', alt: [], ar: 'أسمع الأطفال يضحكون.', g: 'hören + Akk. + Infinitiv.' },
      { w: ['Bitte', 'bleiben', 'Sie', 'sitzen'], p: '!', alt: [], ar: 'ابقَ جالسًا من فضلك!', g: 'bleiben + Infinitiv.' },
      { w: ['Ich', 'habe', 'nicht', 'kommen', 'können'], p: '.', alt: [], ar: 'لم أستطع أن آتي.', g: 'Perfekt: zwei Infinitive.' },
      { w: ['Sie', 'ist', 'einkaufen', 'gegangen'], p: '.', alt: [], ar: 'ذهبت للتسوّق.', g: 'ist … gegangen.' },
      { w: ['Mein', 'Sohn', 'lernt', 'schwimmen'], p: '.', alt: [], ar: 'ابني يتعلّم السباحة.', g: 'lernen + Infinitiv.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Wir gehen heute zu schwimmen, weil es heiß ist.', f: 3, k: '(weg)', w: 'gehen ← ohne zu.' },
      { s: 'Ich kann dir morgen zu helfen, wenn du willst.', f: 4, k: '(weg)', w: 'Modalverb ← ohne zu.' },
      { s: 'Ich habe vergessen, die Blumen gießen, deshalb sind sie trocken.', f: 5, k: 'zu gießen,', w: 'vergessen ← mit zu.' },
      { s: 'Ich sehe den Zug zu kommen und laufe schnell.', f: 4, k: '(weg)', w: 'sehen ← ohne zu.' },
      { s: 'Ich habe nicht kommen gekonnt, weil ich krank war.', f: 4, k: 'können,', w: 'Perfekt: zwei Infinitive.' },
      { s: 'Wir haben gestern einkaufen gegangen.', f: 1, k: 'sind', w: 'gehen ← sein.' }
    ] },
    { id: 'u6', typ: 'mc', titel: 'Perfekt mit Infinitiv', ar: 'Perfekt مع مصدر', niveau: 'B1', items: [
      { s: 'Ich ___ gestern nicht arbeiten können.', o: ['habe', 'bin', 'hatte gekonnt'], a: 0, w: 'Modalverb ← haben.' },
      { s: 'Wir sind am Samstag tanzen ___.', o: ['gegangen', 'gehen', 'gegeht'], a: 0, w: 'ist … gegangen.' },
      { s: 'Sie hat das Kleid ändern ___.', o: ['lassen', 'gelassen', 'lässt'], a: 0, w: 'zwei Infinitive.' },
      { s: 'Der Bus ist plötzlich stehen ___.', o: ['geblieben', 'bleiben', 'gestanden'], a: 0, w: 'ist … geblieben.' },
      { s: 'Ich habe ihn nicht kommen ___.', o: ['sehen', 'gesehen gehabt', 'sah'], a: 0, w: 'zwei Infinitive (auch: gesehen).' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Ein Sonntag mit der Familie', ar: 'يوم أحد مع العائلة', niveau: 'B1', stimme: 'w',
      saetze: [
        'Am Sonntag **bleiben** wir morgens lange im Bett **liegen**.',
        'Dann **gehen** wir mit den Kindern im Park **spazieren**.',
        'Mein Sohn **lernt** gerade Fahrrad **fahren**, und ich **helfe** ihm **üben**.',
        'Wir **hören** die Enten auf dem See **schnattern**, und die Kinder lachen.',
        'Mittags **gehen** wir manchmal **essen**, aber diesmal haben wir zu Hause gekocht.',
        'Am Nachmittag **kommt** meine Schwester Kaffee **trinken**.',
        'Abends **sehe** ich die Kinder müde auf dem Sofa **einschlafen**.',
        'Dann **müssen** wir sie nur noch ins Bett **tragen**.'
      ],
      fragen: [
        { s: 'Was macht die Familie am Morgen?', o: ['Sie bleibt lange im Bett liegen.', 'Sie geht schwimmen.', 'Sie fährt einkaufen.'], a: 0, w: 'lange im Bett liegen.' },
        { s: 'Was lernt der Sohn?', o: ['Fahrrad fahren', 'schwimmen', 'lesen'], a: 0, w: 'Fahrrad fahren.' },
        { s: 'Wer kommt am Nachmittag?', o: ['ihre Schwester', 'ihre Mutter', 'die Nachbarn'], a: 0, w: 'meine Schwester.' },
        { s: 'Wo schlafen die Kinder abends ein?', o: ['auf dem Sofa', 'im Auto', 'im Park'], a: 0, w: 'auf dem Sofa.' }
      ] },
    { id: 'h2', titel: 'Ein schwieriger Tag', ar: 'يوم صعب', niveau: 'B1', stimme: 'm',
      saetze: [
        'Gestern war ein schwieriger Tag.',
        'Morgens ist mein Auto plötzlich **stehen geblieben**.',
        'Ich **habe** es in die Werkstatt **bringen lassen** und bin mit dem Bus gefahren.',
        'Deshalb **habe** ich nicht pünktlich zur Arbeit **kommen können**.',
        'Mein Chef war nicht böse, aber ich **musste** länger **bleiben**.',
        'Abends **wollte** ich eigentlich mit Freunden Fußball **spielen gehen**.',
        'Aber ich war zu müde und bin früh **schlafen gegangen**.',
        'Heute **kann** ich das Auto wieder **abholen**.'
      ],
      fragen: [
        { s: 'Was ist mit dem Auto passiert?', o: ['Es ist stehen geblieben.', 'Es wurde gestohlen.', 'Es hatte einen Unfall.'], a: 0, w: 'stehen geblieben.' },
        { s: 'Wie ist er zur Arbeit gefahren?', o: ['mit dem Bus', 'mit dem Fahrrad', 'mit dem Taxi'], a: 0, w: 'mit dem Bus.' },
        { s: 'Was wollte er abends machen?', o: ['Fußball spielen gehen', 'ins Kino gehen', 'kochen'], a: 0, w: 'Fußball spielen gehen.' },
        { s: 'Was kann er heute machen?', o: ['das Auto abholen', 'frei nehmen', 'Fußball spielen'], a: 0, w: 'das Auto wieder abholen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Wir gehen heute Abend ___.', o: ['essen', 'zu essen', 'gegessen'], a: 0, w: 'gehen ← ohne zu.' },
    { typ: 'mc', s: 'Ich muss morgen früh ___.', o: ['aufstehen', 'aufzustehen', 'zu aufstehen'], a: 0, w: 'Modalverb.' },
    { typ: 'mc', s: 'Ich versuche, früh ___.', o: ['aufzustehen', 'aufstehen', 'aufgestanden'], a: 0, w: 'versuchen ← zu.' },
    { typ: 'mc', s: 'Er bleibt einfach ___.', o: ['stehen', 'zu stehen', 'gestanden'], a: 0, w: 'bleiben.' },
    { typ: 'mc', s: 'Ich sehe dich ___.', o: ['kommen', 'zu kommen', 'gekommen'], a: 0, w: 'sehen.' },
    { typ: 'mc', s: 'Sie lässt ihr Handy ___.', o: ['reparieren', 'zu reparieren', 'repariert'], a: 0, w: 'lassen.' },
    { typ: 'mc', s: 'Ich habe nicht schlafen ___.', o: ['können', 'gekonnt', 'zu können'], a: 0, w: 'zwei Infinitive.' },
    { typ: 'mc', s: 'Wir ___ gestern schwimmen gegangen.', o: ['sind', 'haben', 'werden'], a: 0, w: 'gehen ← sein.' },
    { typ: 'mc', s: 'Ich höre jemanden ___.', o: ['rufen', 'zu rufen', 'gerufen'], a: 0, w: 'hören.' },
    { typ: 'mc', s: 'Meine Tochter lernt ___.', o: ['lesen', 'zu lesen', 'gelesen'], a: 0, w: 'lernen (kurz).' },
    { typ: 'mc', s: 'Es ist verboten, hier ___.', o: ['zu baden', 'baden', 'gebadet'], a: 0, w: 'Es ist … zu.' },
    { typ: 'mc', s: 'Kommst du mit Kaffee ___?', o: ['trinken', 'zu trinken', 'getrunken'], a: 0, w: 'kommen ← ohne zu.' },
    { typ: 'luecke', s: 'Wir fahren am Samstag ___. (einkaufen)', a: ['einkaufen'], w: 'fahren ← ohne zu.' },
    { typ: 'luecke', s: 'Ich habe keine Zeit, ___. (einkaufen)', a: ['einzukaufen'], w: 'Zeit haben ← zu.' },
    { typ: 'luecke', s: 'Bitte bleiben Sie ___! (sitzen)', a: ['sitzen'], w: 'bleiben.' },
    { typ: 'luecke', s: 'Ich höre das Telefon ___. (klingeln)', a: ['klingeln'], w: 'hören.' },
    { typ: 'luecke', s: 'Sie hat angefangen, Deutsch ___. (lernen)', a: ['zu lernen'], w: 'anfangen ← zu.' },
    { typ: 'luecke', s: 'Er ist schon schlafen ___. (gehen)', a: ['gegangen'], w: 'ist … gegangen.' },
    { typ: 'luecke', s: 'Ich habe mein Auto waschen ___. (lassen)', a: ['lassen'], w: 'zwei Infinitive.' },
    { typ: 'luecke', s: 'Du darfst hier nicht ___. (rauchen)', a: ['rauchen'], w: 'Modalverb.' }
  ]
};
