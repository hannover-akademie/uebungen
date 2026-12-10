/* Grammatiktrainer – Modul Konjunktiv II: Gebrauch (B1, Einheit 56)
   Wünsche, irreale Bedingungen, Bitten, Ratschläge, Vorschläge, Vermutungen, als ob (B2) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['konjunktiv-2-gebrauch'] = {
  id: 'konjunktiv-2-gebrauch', titel: 'Konjunktiv 2: Gebrauch', ar: 'استخدامات Konjunktiv II', niveau: 'B1',
  intro: 'نستخدم Konjunktiv II في مواقف كثيرة، مثل الأمنيات غير الحقيقيّة، والشرط غير الواقعي، والطلبات المهذّبة، والنصائح والاقتراحات. في هذه الوحدة تتعلّم متى تستخدمه وكيف تبني الجملة.',
  tabVerben: ['🗂️', 'المواقف'],
  tabPraep: ['💬', 'جمل جاهزة'],
  verbenTitel: 'Redemittel mit Konjunktiv II nach Niveau',
  verbenAr: 'تعبيرات مع Konjunktiv II حسب المستوى',
  verbenText: 'في العمود الثالث الموقف الذي نستخدم فيه التعبير. هذه التعبيرات مهمّة جدًّا في امتحان الكلام والكتابة.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن تعبير',
  praepTitel: 'Typische Sätze in der Prüfung',
  praepAr: 'جمل مفيدة لامتحان DTZ',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى جمل Konjunktiv II المكتوبة بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Irreale Wünsche', ar: 'الأمنيات غير الحقيقيّة', svg: 'konj2-wunsch',
      text: 'نتمنّى شيئًا ليس حقيقيًّا الآن. نستخدم wenn مع doch أو nur، والفعل في آخر الجملة. ويمكن أن نحذف wenn، وعندها يأتي الفعل في البداية.',
      bsp: [['Wenn ich doch mehr Zeit **hätte**!', 'ليت عندي وقتًا أكثر!'],
            ['**Hätte** ich doch mehr Zeit!', 'ليت عندي وقتًا أكثر!'],
            ['Wenn es nur nicht so heiß **wäre**!', 'ليت الجوّ ليس حارًّا هكذا!']] },
    { titel: 'Irreale Bedingungen', ar: 'الشرط غير الواقعي', svg: '',
      text: 'الشرط غير حقيقي، فنستخدم Konjunktiv II في الجملتين. في جملة wenn يأتي الفعل في الآخر. وإذا بدأنا بجملة wenn، يأتي الفعل في أوّل الجملة الثانية.',
      bsp: [['Wenn ich reich **wäre**, **würde** ich ein Haus am Meer **kaufen**.', 'لو كنت غنيًّا لاشتريت بيتًا على البحر.'],
            ['Ich **käme** mit, wenn ich Zeit **hätte**.', 'كنت سآتي معكم لو كان عندي وقت.'],
            ['Wenn du mich gefragt **hättest**, **hätte** ich dir **geholfen**.', 'لو سألتني لساعدتك.']] },
    { titel: 'Real oder irreal?', ar: 'حقيقي أم غير حقيقي؟', svg: '',
      text: 'إذا كان الشرط ممكنًا نستخدم Indikativ. وإذا كان غير ممكن أو مجرّد فكرة نستخدم Konjunktiv II.',
      bsp: [['Wenn es morgen regnet, **bleiben** wir zu Hause.', 'إذا أمطرت غدًا سنبقى في البيت. (ممكن)'],
            ['Wenn es hier öfter **regnen würde**, **wäre** alles grün.', 'لو كانت تمطر هنا أكثر لكان كل شيء أخضر. (غير حقيقي)'],
            ['Wenn ich Zeit habe, **rufe** ich dich **an**.', 'إذا كان عندي وقت سأتّصل بك.']] },
    { titel: 'Höfliche Bitten', ar: 'الطلبات المهذّبة', svg: '',
      text: 'مع Konjunktiv II يصبح الطلب أكثر تهذيبًا. نستخدم غالبًا könnten أو würden أو wäre.',
      bsp: [['**Könnten** Sie mir bitte sagen, wo der Bahnhof ist?', 'هل يمكن أن تقول لي أين المحطة؟'],
            ['**Würden** Sie bitte die Tür schließen?', 'هل تغلق الباب من فضلك؟'],
            ['**Wäre** es möglich, dass ich morgen später komme?', 'هل من الممكن أن آتي غدًا متأخرًا؟']] },
    { titel: 'Ratschläge und Vorschläge', ar: 'النصائح والاقتراحات', svg: '',
      text: 'للنصيحة نستخدم sollte أو An deiner Stelle würde ich. وللاقتراح نستخدم könnten أو Wie wäre es mit.',
      bsp: [['Du **solltest** öfter Pausen machen.', 'ينبغي أن تأخذ استراحات أكثر.'],
            ['An deiner Stelle **würde** ich mit dem Chef **sprechen**.', 'لو كنت مكانك لتكلّمت مع المدير.'],
            ['Wir **könnten** am Wochenende ins Kino gehen.', 'يمكننا أن نذهب إلى السينما في نهاية الأسبوع.'],
            ['Wie **wäre** es mit einem Picknick am Nil?', 'ما رأيك في نزهة على النيل؟']] },
    { titel: 'Vermutungen', ar: 'التخمين', svg: '',
      text: 'مع könnte و dürfte نعبّر عن احتمال. dürfte معناها أنّ الأمر محتمل جدًّا (B2).',
      bsp: [['Das **könnte** der neue Lehrer sein.', 'قد يكون هذا المعلّم الجديد.'],
            ['Er **könnte** krank sein.', 'ربما يكون مريضًا.'],
            ['Das **dürfte** etwa 50 Euro kosten. (B2)', 'هذا سيكلّف غالبًا حوالي 50 يورو.']] },
    { titel: 'Irreale Vergleiche (B2)', ar: 'المقارنة غير الحقيقيّة', svg: '',
      text: 'مع als ob يأتي الفعل في الآخر، ومع als وحدها يأتي الفعل مباشرة بعد als. هذا الشكل مستواه B2.',
      bsp: [['Er tut so, als ob er alles **wüsste**.', 'يتصرّف كأنّه يعرف كل شيء.'],
            ['Sie sieht aus, als **wäre** sie müde.', 'تبدو كأنّها متعبة.'],
            ['Du redest, als ob du der Chef **wärst**.', 'تتكلّم كأنّك المدير.']] }
  ],

  tabellen: [
    { titel: 'Wann benutze ich Konjunktiv II?', ar: 'متى أستخدم Konjunktiv II؟',
      kopf: ['Situation', 'Beispiel'],
      zeilen: [['Wunsch', 'Wenn ich doch Urlaub **hätte**!'], ['irreale Bedingung', 'Wenn ich Zeit **hätte**, **würde** ich kommen.'], ['höfliche Bitte', '**Könnten** Sie mir helfen?'], ['Rat', 'Du **solltest** zum Arzt gehen.'], ['Vorschlag', 'Wir **könnten** zusammen kochen.'], ['Vermutung', 'Das **könnte** Ali sein.'], ['Vergleich (B2)', 'Er tut so, als ob er krank **wäre**.']] },
    { titel: 'Satzbau mit wenn', ar: 'ترتيب الجملة مع wenn',
      kopf: ['Teil 1', 'Teil 2'],
      zeilen: [['Wenn ich Geld **hätte**,', '**würde** ich ein Auto kaufen.'], ['Ich **würde** ein Auto kaufen,', 'wenn ich Geld **hätte**.'], ['**Hätte** ich Geld,', '**würde** ich ein Auto kaufen.']],
      hinweis: 'إذا بدأت بجملة wenn، فإنّ الفعل في الجملة الثانية يأتي أوّلًا.' },
    { titel: 'Gegenwart und Vergangenheit', ar: 'الحاضر والماضي',
      kopf: ['Zeit', 'Wunsch', 'Bedingung'],
      zeilen: [['Gegenwart', 'Wenn ich doch fit **wäre**!', 'Wenn ich fit **wäre**, **würde** ich laufen.'], ['Vergangenheit', 'Wenn ich doch fit **gewesen wäre**!', 'Wenn ich fit **gewesen wäre**, **wäre** ich **gelaufen**.']] }
  ],

  // [Ausdruck, Arabisch, Situation, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['Ich hätte gern …', 'أريد … من فضلك', 'bestellen', 'Ich **hätte** gern ein Stück Kuchen.', 'أريد قطعة كعك من فضلك.'],
      ['Ich möchte …', 'أريد', 'Wunsch', 'Ich **möchte** einen Termin.', 'أريد موعدًا.'],
      ['Könnten Sie …?', 'هل يمكنك …؟', 'Bitte', '**Könnten** Sie das buchstabieren?', 'هل يمكنك أن تتهجّى هذا؟'],
      ['Das wäre schön.', 'سيكون هذا جميلًا', 'Reaktion', 'Ein Ausflug? Das **wäre** schön!', 'رحلة؟ سيكون هذا جميلًا!']
    ],
    a2: [
      ['Würden Sie …?', 'هل تتفضّل بـ …؟', 'Bitte', '**Würden** Sie mir den Weg zeigen?', 'هل تريني الطريق من فضلك؟'],
      ['Du solltest …', 'ينبغي أن …', 'Rat', 'Du **solltest** mehr Obst essen.', 'ينبغي أن تأكل فاكهة أكثر.'],
      ['Wir könnten …', 'يمكننا أن …', 'Vorschlag', 'Wir **könnten** zusammen lernen.', 'يمكننا أن نتعلّم معًا.'],
      ['Ich würde gern …', 'أودّ أن …', 'Wunsch', 'Ich **würde** gern Arzt werden.', 'أودّ أن أصبح طبيبًا.'],
      ['Hättest du Lust, …?', 'هل عندك رغبة في …؟', 'Vorschlag', '**Hättest** du Lust, mitzukommen?', 'هل تحبّ أن تأتي معنا؟']
    ],
    b1: [
      ['Wenn ich doch …!', 'ليت …', 'irrealer Wunsch', 'Wenn ich doch fliegen **könnte**!', 'ليتني أستطيع أن أطير!'],
      ['Wenn ich …, würde ich …', 'لو … لـ …', 'irreale Bedingung', 'Wenn ich Zeit **hätte**, **würde** ich Gitarre lernen.', 'لو كان عندي وقت لتعلّمت الغيتار.'],
      ['An deiner Stelle würde ich …', 'لو كنت مكانك لـ …', 'Rat', 'An deiner Stelle **würde** ich mehr schlafen.', 'لو كنت مكانك لنمت أكثر.'],
      ['Wie wäre es mit …?', 'ما رأيك في …؟', 'Vorschlag', 'Wie **wäre** es mit einem Kaffee?', 'ما رأيك في فنجان قهوة؟'],
      ['Wäre es möglich, …?', 'هل من الممكن …؟', 'höfliche Bitte', '**Wäre** es möglich, früher zu gehen?', 'هل يمكن أن أذهب أبكر؟'],
      ['Es wäre nett, wenn …', 'سيكون لطيفًا لو …', 'höfliche Bitte', 'Es **wäre** nett, wenn Sie mich zurückrufen **würden**.', 'سيكون لطيفًا لو اتّصلت بي.'],
      ['Ich würde vorschlagen, …', 'أقترح أن …', 'Vorschlag', 'Ich **würde** vorschlagen, dass wir uns um zehn treffen.', 'أقترح أن نلتقي في العاشرة.'],
      ['Das könnte …', 'قد يكون …', 'Vermutung', 'Das **könnte** schwierig werden.', 'قد يصبح هذا صعبًا.'],
      ['Ich hätte … sollen', 'كان يجب أن …', 'Bedauern (B2)', 'Ich **hätte** mehr üben **sollen**.', 'كان يجب أن أتمرّن أكثر.'],
      ['Ich wünschte, …', 'ليت …', 'Wunsch (B2)', 'Ich **wünschte**, ich **hätte** mehr Geduld.', 'ليت عندي صبرًا أكثر.'],
      ['als ob …', 'كأنّ …', 'Vergleich (B2)', 'Er tut so, als ob er nichts **wüsste**.', 'يتصرّف كأنّه لا يعرف شيئًا.'],
      ['Das dürfte …', 'غالبًا …', 'Vermutung (B2)', 'Das **dürfte** reichen.', 'هذا يكفي غالبًا.']
    ]
  },

  // [Ausdruck, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Wir könnten …', 'يمكننا أن …', 'Wir **könnten** am Samstag einen Kuchen backen.', 'يمكننا أن نخبز كعكة يوم السبت.', '', 'Teil 3: vorschlagen'],
    ['Wie wäre es, wenn …?', 'ما رأيك لو …؟', 'Wie **wäre** es, wenn wir uns um drei treffen?', 'ما رأيك لو التقينا في الثالثة؟', '', 'Teil 3: vorschlagen'],
    ['Es wäre besser, wenn …', 'من الأفضل لو …', 'Es **wäre** besser, wenn wir früher anfangen.', 'من الأفضل لو بدأنا أبكر.', '', 'Teil 3: widersprechen'],
    ['Ich würde lieber …', 'أفضّل أن …', 'Ich **würde** lieber am Sonntag fahren.', 'أفضّل أن نسافر يوم الأحد.', '', 'Teil 3: Alternative'],
    ['Könnten Sie mir bitte … schicken?', 'هل يمكنك أن ترسل لي …؟', '**Könnten** Sie mir bitte die Unterlagen schicken?', 'هل يمكنك أن ترسل لي الأوراق؟', '', 'Brief: Bitte'],
    ['Ich wäre Ihnen dankbar, wenn …', 'سأكون ممتنًّا لك لو …', 'Ich **wäre** Ihnen dankbar, wenn Sie mir antworten **würden**.', 'سأكون ممتنًّا لك لو رددت عليّ.', '', 'Brief: formell'],
    ['Hätten Sie Zeit, …?', 'هل عندك وقت لـ …؟', '**Hätten** Sie morgen Zeit, mit mir zu sprechen?', 'هل عندك وقت غدًا لتتحدّث معي؟', '', 'Brief: Termin'],
    ['Wenn ich mehr Zeit hätte, …', 'لو كان عندي وقت أكثر …', 'Wenn ich mehr Zeit **hätte**, **würde** ich einen Kurs machen.', 'لو كان عندي وقت أكثر لأخذت دورة.', '', 'Sprechen: Meinung']
  ],
  praepHinweis: 'في الجزء الثالث من امتحان الكلام (التخطيط معًا) تحتاج هذه الجمل كثيرًا.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Funktion hat der Satz?', ar: 'ما وظيفة الجملة؟', niveau: 'B1', items: [
      { s: 'Du solltest weniger rauchen.', o: ['Rat', 'Wunsch', 'Vermutung'], a: 0, w: 'sollte = Rat.' },
      { s: 'Wenn ich doch Urlaub hätte!', o: ['Wunsch', 'Bitte', 'Rat'], a: 0, w: 'wenn … doch = Wunsch.' },
      { s: 'Könnten Sie das Fenster öffnen?', o: ['höfliche Bitte', 'Vermutung', 'Wunsch'], a: 0, w: 'Könnten Sie …? = Bitte.' },
      { s: 'Das könnte Herr Weber sein.', o: ['Vermutung', 'Rat', 'Bitte'], a: 0, w: 'könnte … sein = Vermutung.' },
      { s: 'Wir könnten heute Abend grillen.', o: ['Vorschlag', 'Wunsch', 'Bitte'], a: 0, w: 'Wir könnten … = Vorschlag.' },
      { s: 'Wenn ich Zeit hätte, würde ich mitkommen.', o: ['irreale Bedingung', 'Rat', 'Vermutung'], a: 0, w: 'Bedingung, nicht real.' },
      { s: 'An deiner Stelle würde ich das Auto verkaufen.', o: ['Rat', 'Vorschlag', 'Wunsch'], a: 0, w: 'An deiner Stelle = Rat.' }
    ] },
    { id: 'u2', typ: 'sortieren', titel: 'Real oder irreal?', ar: 'ممكن أم غير حقيقي؟', niveau: 'B1',
      gruppen: ['real (Indikativ)', 'irreal (Konjunktiv II)'], items: [
      { s: 'Wenn es morgen *regnet*, bleiben wir zu Hause.', a: 0, w: 'möglich ← Indikativ.' },
      { s: 'Wenn ich ein Vogel *wäre*, würde ich fliegen.', a: 1, w: 'unmöglich ← Konjunktiv II.' },
      { s: 'Wenn du Hunger *hast*, iss etwas.', a: 0, w: 'real.' },
      { s: 'Wenn ich Millionär *wäre*, würde ich nicht arbeiten.', a: 1, w: 'irreal.' },
      { s: 'Wenn der Bus *kommt*, steigen wir ein.', a: 0, w: 'real.' },
      { s: 'Wenn ich besser Deutsch *könnte*, würde ich studieren.', a: 1, w: 'irreal.' },
      { s: 'Wenn ich Zeit *habe*, rufe ich dich an.', a: 0, w: 'real.' },
      { s: 'Wenn ich doch nur Zeit *hätte*!', a: 1, w: 'Wunsch, irreal.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze die Wünsche', ar: 'أكمل الأمنيات', niveau: 'B1', items: [
      { s: 'Ich habe kein Auto. Wenn ich doch ein Auto ___!', a: ['hätte'], w: 'haben ← hätte.' },
      { s: 'Ich bin müde. Wenn ich doch nicht so müde ___!', a: ['wäre'], w: 'sein ← wäre.' },
      { s: 'Ich kann nicht schwimmen. Wenn ich doch schwimmen ___!', a: ['könnte'], w: 'können ← könnte.' },
      { s: 'Mein Bruder kommt nicht. Wenn er doch ___!', a: ['käme', 'kommen würde'], w: 'käme / kommen würde.' },
      { s: 'Ich weiß die Antwort nicht. Wenn ich sie doch ___!', a: ['wüsste'], w: 'wissen ← wüsste.' },
      { s: 'Es ist so laut. Wenn es doch ruhiger ___!', a: ['wäre'], w: 'sein ← wäre.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'Wenn-Sätze', ar: 'جمل الشرط', niveau: 'B1', items: [
      { s: 'Wenn ich mehr Geld hätte, ___ ich ein Haus kaufen.', o: ['würde', 'werde', 'wurde'], a: 0, w: 'irreal ← würde.' },
      { s: 'Wenn du früher ___, hättest du den Zug bekommen.', o: ['aufgestanden wärst', 'aufstehen würdest', 'aufgestanden hättest'], a: 0, w: 'aufstehen ← wärst aufgestanden.' },
      { s: 'Ich würde dir helfen, wenn ich Zeit ___.', o: ['hätte', 'habe', 'hatte'], a: 0, w: 'irreal ← hätte.' },
      { s: 'Wenn ich du ___, würde ich zum Arzt gehen.', o: ['wäre', 'bin', 'wärst'], a: 0, w: 'ich ← wäre.' },
      { s: '___ ich Zeit, würde ich kommen.', o: ['Hätte', 'Habe', 'Hatte'], a: 0, w: 'ohne wenn ← Verb zuerst.' },
      { s: 'Wenn es morgen schön ist, ___ wir an den Strand.', o: ['fahren', 'würden', 'führen'], a: 0, w: 'real ← Indikativ.' }
    ] },
    { id: 'u5', typ: 'satzbau', titel: 'Bilde irreale Sätze', ar: 'كوّن جملة شرط غير حقيقيّة', niveau: 'B1', items: [
      { w: ['Wenn', 'ich', 'Zeit', 'hätte', 'würde', 'ich', 'mehr', 'lesen'], p: '.', alt: [], ar: 'لو كان عندي وقت لقرأت أكثر.', g: 'Nach dem wenn-Satz steht das Verb zuerst.' },
      { w: ['Ich', 'würde', 'kommen', 'wenn', 'ich', 'nicht', 'krank', 'wäre'], p: '.', alt: [], ar: 'كنت سآتي لو لم أكن مريضًا.', g: 'wenn-Satz: Verb am Ende.' },
      { w: ['Wenn', 'ich', 'doch', 'mehr', 'Geld', 'hätte'], p: '!', alt: [], ar: 'ليت عندي مالًا أكثر!', g: 'Wunsch mit doch.' },
      { w: ['An', 'deiner', 'Stelle', 'würde', 'ich', 'mehr', 'lernen'], p: '.', alt: [], ar: 'لو كنت مكانك لتعلّمت أكثر.', g: 'Rat.' },
      { w: ['Wie', 'wäre', 'es', 'mit', 'einem', 'Ausflug'], p: '?', alt: [], ar: 'ما رأيك في رحلة؟', g: 'Vorschlag.' },
      { w: ['Hätte', 'ich', 'das', 'gewusst', 'wäre', 'ich', 'gekommen'], p: '.', alt: [], ar: 'لو كنت أعرف ذلك لجئت.', g: 'Vergangenheit ohne wenn.' }
    ] },
    { id: 'u6', typ: 'luecke', titel: 'Gib Ratschläge', ar: 'قدّم نصيحة', niveau: 'B1', items: [
      { s: 'Ich bin immer müde. – Du ___ früher ins Bett gehen.', a: ['solltest'], w: 'Rat ← solltest.' },
      { s: 'Mein Deutsch ist nicht gut. – An deiner Stelle ___ ich einen Kurs machen.', a: ['würde'], w: 'An deiner Stelle würde ich …' },
      { s: 'Wir haben Kopfschmerzen. – Ihr ___ mehr Wasser trinken.', a: ['solltet'], w: 'ihr ← solltet.' },
      { s: 'Ich langweile mich. – Wie ___ es mit einem Spaziergang?', a: ['wäre'], w: 'Wie wäre es mit …?' },
      { s: 'Er hat Zahnschmerzen. – Er ___ zum Zahnarzt gehen.', a: ['sollte'], w: 'er ← sollte.' },
      { s: 'Was machen wir heute? – Wir ___ ins Museum gehen.', a: ['könnten'], w: 'Vorschlag ← könnten.' }
    ] },
    { id: 'u7', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Wenn ich Zeit habe, würde ich dich besuchen.', f: 3, k: 'hätte,', w: 'irreal ← hätte.' },
      { s: 'Wenn ich reich wäre, werde ich ein Schiff kaufen.', f: 4, k: 'würde', w: 'irreal ← würde.' },
      { s: 'Hatte ich doch mehr Zeit für meine Familie!', f: 0, k: 'Hätte', w: 'Wunsch ← hätte.' },
      { s: 'Du sollst mehr Sport machen, das wäre gut für dich.', f: 1, k: 'solltest', w: 'Rat ← solltest.' },
      { s: 'Wenn du gekommen hättest, wäre ich froh gewesen.', f: 3, k: 'wärst,', w: 'kommen ← wärst gekommen.' },
      { s: 'Könnten du mir bitte helfen?', f: 0, k: 'Könntest', w: 'du ← könntest.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Vergangenheit: Was wäre gewesen?', ar: 'ماذا كان سيحدث؟', niveau: 'B1', items: [
      { s: 'Ich hatte kein Geld. Sonst ___ ich das Handy gekauft.', o: ['hätte', 'wäre', 'würde'], a: 0, w: 'kaufen ← hätte gekauft.' },
      { s: 'Wenn du mich angerufen hättest, ___ ich gekommen.', o: ['wäre', 'hätte', 'würde'], a: 0, w: 'kommen ← wäre gekommen.' },
      { s: 'Wenn wir den Bus nicht verpasst ___, wären wir pünktlich gewesen.', o: ['hätten', 'wären', 'würden'], a: 0, w: 'verpassen ← hätten verpasst.' },
      { s: 'Ich habe nicht gelernt. Ich ___ mehr lernen sollen.', o: ['hätte', 'wäre', 'würde'], a: 0, w: 'hätte … sollen (B2).' },
      { s: 'Wenn es nicht geregnet hätte, ___ wir gegrillt.', o: ['hätten', 'wären', 'würden'], a: 0, w: 'grillen ← hätten gegrillt.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Ein Ratschlag unter Freunden', ar: 'نصيحة بين صديقين', niveau: 'B1', stimme: 'w',
      saetze: [
        'Hallo Karim, du hast mir geschrieben, dass du keine Wohnung findest.',
        'An deiner Stelle **würde** ich nicht nur im Internet suchen.',
        'Du **solltest** auch die Anzeigen im Supermarkt lesen.',
        'Außerdem **könntest** du deine Kollegen fragen, denn oft weiß jemand etwas.',
        'Wenn ich eine größere Wohnung **hätte**, **könntest** du natürlich bei mir wohnen.',
        'Aber leider habe ich nur ein Zimmer.',
        'Wie **wäre** es, wenn wir am Samstag zusammen Wohnungen anschauen?',
        'Ich **würde** mich freuen, wenn ich dir helfen **könnte**.'
      ],
      fragen: [
        { s: 'Was ist Karims Problem?', o: ['Er findet keine Wohnung.', 'Er hat keine Arbeit.', 'Er ist krank.'], a: 0, w: 'du keine Wohnung findest.' },
        { s: 'Wo soll Karim auch suchen?', o: ['im Supermarkt', 'in der Zeitung', 'bei der Bank'], a: 0, w: 'die Anzeigen im Supermarkt.' },
        { s: 'Warum kann Karim nicht bei ihr wohnen?', o: ['Sie hat nur ein Zimmer.', 'Ihr Mann will das nicht.', 'Sie zieht bald um.'], a: 0, w: 'nur ein Zimmer.' },
        { s: 'Was schlägt sie vor?', o: ['am Samstag zusammen Wohnungen anschauen', 'eine Anzeige schreiben', 'zum Amt gehen'], a: 0, w: 'Wie wäre es, wenn wir am Samstag …' }
      ] },
    { id: 'h2', titel: 'Mein Traum', ar: 'حلمي', niveau: 'B1', stimme: 'm',
      saetze: [
        'Ich arbeite in einem Lager, aber eigentlich **wäre** ich gern Koch.',
        'Wenn ich genug Geld **hätte**, **würde** ich ein kleines Restaurant **eröffnen**.',
        'Dort **würde** ich ägyptisches Essen **kochen**, zum Beispiel Koschari und Molochia.',
        'Meine Frau **könnte** die Kasse machen, weil sie gut rechnen kann.',
        'Leider habe ich früher keine Ausbildung gemacht.',
        'Wenn ich damals in Deutschland gewesen **wäre**, **hätte** ich eine Ausbildung **gemacht**.',
        'Aber vielleicht ist es noch nicht zu spät.',
        'Mein Lehrer sagt: Du **solltest** dich bei der Berufsberatung informieren.'
      ],
      fragen: [
        { s: 'Was wäre der Mann gern?', o: ['Koch', 'Lehrer', 'Fahrer'], a: 0, w: 'ich wäre gern Koch.' },
        { s: 'Was würde er im Restaurant kochen?', o: ['ägyptisches Essen', 'Pizza', 'deutsches Essen'], a: 0, w: 'ägyptisches Essen.' },
        { s: 'Was könnte seine Frau machen?', o: ['die Kasse', 'kochen', 'putzen'], a: 0, w: 'die Kasse machen.' },
        { s: 'Was rät sein Lehrer?', o: ['sich bei der Berufsberatung informieren', 'sofort ein Restaurant eröffnen', 'weiter im Lager arbeiten'], a: 0, w: 'bei der Berufsberatung informieren.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Wenn ich doch mehr Zeit ___!', o: ['hätte', 'habe', 'hatte'], a: 0, w: 'Wunsch ← hätte.' },
    { typ: 'mc', s: 'Wenn ich du wäre, ___ ich das nicht machen.', o: ['würde', 'werde', 'wurde'], a: 0, w: 'würde.' },
    { typ: 'mc', s: '___ Sie mir bitte helfen?', o: ['Könnten', 'Konnten', 'Kann'], a: 0, w: 'Bitte ← Könnten.' },
    { typ: 'mc', s: 'Du ___ mehr Gemüse essen.', o: ['solltest', 'sollst', 'solle'], a: 0, w: 'Rat ← solltest.' },
    { typ: 'mc', s: 'Wie ___ es mit einem Tee?', o: ['wäre', 'war', 'würde'], a: 0, w: 'Wie wäre es mit …?' },
    { typ: 'mc', s: 'Wenn es morgen regnet, ___ wir zu Hause.', o: ['bleiben', 'blieben', 'würden'], a: 0, w: 'real ← Indikativ.' },
    { typ: 'mc', s: 'Wenn ich Geld hätte, ___ ich reisen.', o: ['würde', 'werde', 'hätte'], a: 0, w: 'würde reisen.' },
    { typ: 'mc', s: '___ ich das gewusst, wäre ich gekommen.', o: ['Hätte', 'Wäre', 'Würde'], a: 0, w: 'wissen ← hätte gewusst.' },
    { typ: 'mc', s: 'Das ___ der neue Nachbar sein.', o: ['könnte', 'konnte', 'kann'], a: 0, w: 'Vermutung ← könnte.' },
    { typ: 'mc', s: 'Wenn du gekommen ___, hätten wir gefeiert.', o: ['wärst', 'hättest', 'würdest'], a: 0, w: 'kommen ← wärst gekommen.' },
    { typ: 'mc', s: 'Welcher Satz ist ein Vorschlag?', o: ['Wir könnten zusammen kochen.', 'Wenn ich doch kochen könnte!', 'Er könnte krank sein.'], a: 0, w: 'Wir könnten … = Vorschlag.' },
    { typ: 'mc', s: 'Er tut so, als ob er krank ___. (B2)', o: ['wäre', 'ist', 'war'], a: 0, w: 'als ob ← wäre.' },
    { typ: 'luecke', s: 'Ich bin nicht reich. Wenn ich doch reich ___!', a: ['wäre'], w: 'sein ← wäre.' },
    { typ: 'luecke', s: 'An deiner Stelle ___ ich zum Arzt gehen.', a: ['würde'], w: 'würde.' },
    { typ: 'luecke', s: 'Ihr ___ pünktlicher sein. (Rat)', a: ['solltet'], w: 'ihr ← solltet.' },
    { typ: 'luecke', s: 'Wenn ich Flügel ___, würde ich fliegen.', a: ['hätte'], w: 'haben ← hätte.' },
    { typ: 'luecke', s: 'Ich ___ Ihnen dankbar, wenn Sie mir helfen könnten.', a: ['wäre'], w: 'Ich wäre Ihnen dankbar …' },
    { typ: 'luecke', s: 'Wenn ich das gewusst ___, hätte ich angerufen.', a: ['hätte'], w: 'wissen ← hätte gewusst.' },
    { typ: 'luecke', s: 'Wenn wir früher losgefahren ___, wären wir pünktlich gewesen.', a: ['wären'], w: 'losfahren ← wären losgefahren.' },
    { typ: 'luecke', s: '___ es möglich, den Termin zu verschieben?', a: ['Wäre'], w: 'Wäre es möglich …?' }
  ]
};
