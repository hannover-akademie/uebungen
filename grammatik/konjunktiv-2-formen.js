/* Grammatiktrainer – Modul Konjunktiv II: Formen (B1, Einheit 55)
   würde + Infinitiv, hätte, wäre, Modalverben, eigene Formen starker Verben, Vergangenheit (B1/B2) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['konjunktiv-2-formen'] = {
  id: 'konjunktiv-2-formen', titel: 'Konjunktiv 2: Formen', ar: 'صيغ Konjunktiv II', niveau: 'B1',
  intro: 'صيغة Konjunktiv II نستخدمها لما ليس حقيقيًّا، مثل الأمنيات والطلبات المهذّبة والنصائح. معظم الأفعال تكوّنها بـ würde مع المصدر، مثل ich würde fahren. وبعض الأفعال المهمّة لها صيغة خاصّة، مثل hätte و wäre و könnte.',
  tabVerben: ['🔤', 'صيغ الأفعال'],
  tabPraep: ['💬', 'تعبيرات مفيدة'],
  verbenTitel: 'Konjunktiv-II-Formen nach Niveau',
  verbenAr: 'صيغ Konjunktiv II حسب المستوى',
  verbenText: 'في العمود الثالث الصيغة مع ich و er. الأفعال القويّة في B1 تُستخدم غالبًا في الكتابة، وفي الكلام نقول würde مع المصدر.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Nützliche Ausdrücke mit Konjunktiv II',
  praepAr: 'جمل جاهزة نستخدمها كثيرًا',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى صيغ Konjunktiv II المكتوبة بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'würde + Infinitiv', ar: 'würde مع المصدر', svg: 'konj2',
      text: 'معظم الأفعال نكوّن منها Konjunktiv II بـ würde في المكان الثاني والمصدر في آخر الجملة. هذا الشكل سهل ويُستخدم كثيرًا في الكلام.',
      bsp: [['Ich **würde** gern nach Luxor **fahren**.', 'أودّ أن أسافر إلى الأقصر.'],
            ['**Würdest** du mir bitte **helfen**?', 'هل يمكن أن تساعدني من فضلك؟'],
            ['Wir **würden** gern ein Haus **kaufen**.', 'نودّ أن نشتري بيتًا.']] },
    { titel: 'hätte und wäre', ar: 'hätte و wäre', svg: '',
      text: 'الفعلان haben و sein لا نستخدم معهما würde غالبًا. نقول hätte و wäre مباشرة.',
      bsp: [['Ich **hätte** gern einen Tee.', 'أريد شايًا من فضلك.'],
            ['Das **wäre** schön!', 'سيكون هذا جميلًا!'],
            ['Wenn ich Zeit **hätte**, **wäre** ich glücklich.', 'لو كان عندي وقت لكنت سعيدًا.']] },
    { titel: 'Modalverben', ar: 'الأفعال الناقصة', svg: '',
      text: 'الأفعال الناقصة لها صيغة خاصّة. könnte و müsste و dürfte تأخذ Umlaut، أما sollte و wollte فلا تتغيّر عن Präteritum. والفعل möchte هو أصلًا Konjunktiv II من mögen.',
      bsp: [['**Könnten** Sie das bitte wiederholen?', 'هل يمكنك أن تكرّر هذا من فضلك؟'],
            ['Du **solltest** mehr schlafen.', 'يجب عليك أن تنام أكثر. (نصيحة)'],
            ['Wir **müssten** eigentlich früher losfahren.', 'كان ينبغي لنا في الحقيقة أن ننطلق أبكر.']] },
    { titel: 'Die Endungen', ar: 'نهايات التصريف', svg: '',
      text: 'النهايات متشابهة في كل الصيغ. ich و er/sie/es لهما نفس الشكل بدون نهاية. مع du نضيف st، ومع ihr نضيف t، ومع wir و sie نضيف n.',
      bsp: [['ich **wäre**, du **wärst**, er **wäre**', 'أنا كنت، أنت كنت، هو كان (لو …)'],
            ['wir **hätten**, ihr **hättet**, sie **hätten**', 'نحن، أنتم، هم (لو كان عندنا …)'],
            ['ich **würde**, du **würdest**, ihr **würdet**', 'صيغ würde']] },
    { titel: 'Starke Verben (B1)', ar: 'الأفعال القويّة', svg: '',
      text: 'بعض الأفعال القويّة لها صيغة خاصّة من Präteritum مع Umlaut إن أمكن ونهاية e، مثل kam ← käme و ging ← ginge. هذه الصيغ نسمعها مع أفعال كثيرة الاستعمال مثل kommen و gehen و wissen و geben و finden. أما مع الأفعال الأخرى فنستخدم würde.',
      bsp: [['Wenn er doch **käme**!', 'ليته يأتي!'],
            ['Ich **wüsste** gern, wie spät es ist.', 'أودّ أن أعرف كم الساعة.'],
            ['Es **gäbe** viel zu tun.', 'سيكون هناك الكثير لعمله.']] },
    { titel: 'Konjunktiv II der Vergangenheit', ar: 'Konjunktiv II في الماضي', svg: '',
      text: 'للماضي نستخدم hätte أو wäre مع التصريف الثالث. نعبّر به عن شيء لم يحدث في الماضي، أو عن ندم.',
      bsp: [['Ich **hätte** gern mehr **gelernt**.', 'كنت أودّ أن أتعلّم أكثر.'],
            ['Wenn du früher gekommen **wärst**, **hättest** du ihn **gesehen**.', 'لو جئت أبكر لكنت رأيته.'],
            ['Wir **wären** gern länger **geblieben**.', 'كنّا نودّ أن نبقى مدّة أطول.']] },
    { titel: 'Modalverben in der Vergangenheit (B2)', ar: 'الأفعال الناقصة في الماضي', svg: '',
      text: 'مع الأفعال الناقصة نستخدم hätte مع مصدرين في آخر الجملة. هذا الشكل مستواه B2.',
      bsp: [['Du **hättest** mich **anrufen sollen**.', 'كان يجب أن تتّصل بي.'],
            ['Ich **hätte** früher **kommen können**.', 'كان بإمكاني أن آتي أبكر.'],
            ['Er **hätte** nicht so viel **essen dürfen**.', 'ما كان ينبغي أن يأكل كثيرًا هكذا.']] }
  ],

  tabellen: [
    { titel: 'Die wichtigsten Formen', ar: 'أهم الصيغ',
      kopf: ['Person', 'sein', 'haben', 'werden', 'können'],
      zeilen: [['ich', '**wäre**', '**hätte**', '**würde**', '**könnte**'], ['du', '**wärst**', '**hättest**', '**würdest**', '**könntest**'], ['er / sie / es', '**wäre**', '**hätte**', '**würde**', '**könnte**'], ['wir', '**wären**', '**hätten**', '**würden**', '**könnten**'], ['ihr', '**wärt**', '**hättet**', '**würdet**', '**könntet**'], ['sie / Sie', '**wären**', '**hätten**', '**würden**', '**könnten**']] },
    { titel: 'Modalverben', ar: 'الأفعال الناقصة',
      kopf: ['Infinitiv', 'Präteritum', 'Konjunktiv II'],
      zeilen: [['können', 'konnte', '**könnte**'], ['müssen', 'musste', '**müsste**'], ['dürfen', 'durfte', '**dürfte**'], ['mögen', 'mochte', '**möchte**'], ['sollen', 'sollte', '**sollte**'], ['wollen', 'wollte', '**wollte**']],
      hinweis: 'sollte و wollte مثل Präteritum تمامًا، والسياق يوضّح المعنى.' },
    { titel: 'Gegenwart und Vergangenheit', ar: 'الحاضر والماضي',
      kopf: ['', 'Gegenwart', 'Vergangenheit'],
      zeilen: [['würde-Form', 'Ich **würde** kommen.', 'Ich **wäre** gekommen.'], ['haben', 'Ich **hätte** Zeit.', 'Ich **hätte** Zeit gehabt.'], ['sein', 'Ich **wäre** froh.', 'Ich **wäre** froh gewesen.'], ['Modalverb', 'Ich **könnte** helfen.', 'Ich **hätte** helfen können.']] },
    { titel: 'Starke Verben', ar: 'من Präteritum إلى Konjunktiv II',
      kopf: ['Infinitiv', 'Präteritum', 'Konjunktiv II'],
      zeilen: [['kommen', 'kam', '**käme**'], ['gehen', 'ging', '**ginge**'], ['wissen', 'wusste', '**wüsste**'], ['geben', 'gab', '**gäbe**'], ['finden', 'fand', '**fände**'], ['bleiben', 'blieb', '**bliebe**'], ['lassen', 'ließ', '**ließe**'], ['tun', 'tat', '**täte**']] }
  ],

  // [Infinitiv, Arabisch, Konjunktiv II (ich / er), Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['sein', 'يكون', 'wäre', 'Das **wäre** toll!', 'سيكون هذا رائعًا!'],
      ['haben', 'يملك', 'hätte', 'Ich **hätte** gern ein Wasser.', 'أريد ماءً من فضلك.'],
      ['werden', 'يصبح', 'würde', 'Ich **würde** gern tanzen.', 'أودّ أن أرقص.'],
      ['können', 'يستطيع', 'könnte', '**Könnten** Sie mir helfen?', 'هل يمكنك أن تساعدني؟'],
      ['mögen', 'يحبّ', 'möchte', 'Ich **möchte** einen Kaffee.', 'أريد قهوة.']
    ],
    a2: [
      ['müssen', 'يجب', 'müsste', 'Ich **müsste** mehr lernen.', 'ينبغي أن أتعلّم أكثر.'],
      ['dürfen', 'يُسمح', 'dürfte', '**Dürfte** ich kurz stören?', 'هل يمكن أن أزعجك لحظة؟'],
      ['sollen', 'ينبغي', 'sollte', 'Du **solltest** zum Arzt gehen.', 'ينبغي أن تذهب إلى الطبيب.'],
      ['wollen', 'يريد', 'wollte', 'Ich **wollte** dich etwas fragen.', 'كنت أريد أن أسألك شيئًا.'],
      ['machen', 'يعمل', 'würde machen', 'Was **würdest** du **machen**?', 'ماذا كنت ستفعل؟'],
      ['fahren', 'يسافر', 'würde fahren', 'Ich **würde** gern ans Meer **fahren**.', 'أودّ أن أسافر إلى البحر.'],
      ['helfen', 'يساعد', 'würde helfen', '**Würden** Sie mir **helfen**?', 'هل تساعدني من فضلك؟'],
      ['kaufen', 'يشتري', 'würde kaufen', 'Ich **würde** das Kleid **kaufen**.', 'كنت سأشتري الفستان.']
    ],
    b1: [
      ['kommen', 'يأتي', 'käme', 'Wenn er doch **käme**!', 'ليته يأتي!'],
      ['gehen', 'يذهب', 'ginge', 'Wie **ginge** das am besten?', 'كيف يمكن أن يتمّ هذا بأفضل شكل؟'],
      ['wissen', 'يعرف', 'wüsste', 'Ich **wüsste** gern mehr darüber.', 'أودّ أن أعرف المزيد عن ذلك.'],
      ['geben', 'يعطي', 'gäbe', 'Dann **gäbe** es kein Problem.', 'عندها لن تكون هناك مشكلة.'],
      ['finden', 'يجد', 'fände', 'Ich **fände** das gut.', 'سأجد ذلك جيدًا.'],
      ['bleiben', 'يبقى', 'bliebe', 'Mir **bliebe** keine Zeit.', 'لن يبقى لي وقت.'],
      ['lassen', 'يترك', 'ließe', 'Er **ließe** sich helfen.', 'كان سيسمح بأن يساعده أحد.'],
      ['tun', 'يفعل', 'täte', 'Das **täte** mir leid.', 'سأكون آسفًا لذلك.'],
      ['sehen', 'يرى', 'sähe', 'Das **sähe** schön aus.', 'سيبدو هذا جميلًا.'],
      ['nehmen', 'يأخذ', 'nähme', 'Ich **nähme** den Bus. (B2)', 'كنت سآخذ الباص.'],
      ['brauchen', 'يحتاج', 'bräuchte', 'Du **bräuchtest** mehr Ruhe. (umgangssprachlich)', 'تحتاج إلى راحة أكثر.'],
      ['halten', 'يمسك / يعتبر', 'hielte', 'Ich **hielte** das für richtig. (B2)', 'كنت سأعتبر هذا صحيحًا.'],
      ['liegen', 'يقع', 'läge', 'Das **läge** am Wetter. (B2)', 'هذا سيكون بسبب الطقس.'],
      ['stehen', 'يقف', 'stünde / stände', 'Es **stünde** dir gut. (B2)', 'سيليق بك.']
    ]
  },

  // [Ausdruck, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Ich hätte gern …', 'أريد … من فضلك', 'Ich **hätte** gern zwei Brötchen.', 'أريد رغيفين من فضلك.', '', 'bestellen'],
    ['Ich möchte …', 'أريد', 'Ich **möchte** bezahlen.', 'أريد أن أدفع.', '', 'Wunsch'],
    ['Könnten Sie …?', 'هل يمكنك …؟', '**Könnten** Sie das Fenster öffnen?', 'هل يمكنك أن تفتح النافذة؟', '', 'Bitte'],
    ['Würden Sie …?', 'هل تتفضّل بـ …؟', '**Würden** Sie bitte langsamer sprechen?', 'هل تتكلّم أبطأ من فضلك؟', '', 'Bitte'],
    ['Wäre es möglich, …?', 'هل من الممكن …؟', '**Wäre** es möglich, den Termin zu verschieben?', 'هل يمكن تأجيل الموعد؟', '', 'Bitte'],
    ['Du solltest …', 'ينبغي أن …', 'Du **solltest** mehr Wasser trinken.', 'ينبغي أن تشرب ماءً أكثر.', '', 'Rat'],
    ['An deiner Stelle würde ich …', 'لو كنت مكانك لـ …', 'An deiner Stelle **würde** ich das Angebot annehmen.', 'لو كنت مكانك لقبلت العرض.', '', 'Rat'],
    ['Es wäre schön, wenn …', 'سيكون جميلًا لو …', 'Es **wäre** schön, wenn du kommst.', 'سيكون جميلًا لو جئت.', '', 'Wunsch'],
    ['Wenn ich … hätte, …', 'لو كان عندي …', 'Wenn ich Geld **hätte**, **würde** ich reisen.', 'لو كان عندي مال لسافرت.', '', 'irreal'],
    ['Ich wünschte, …', 'ليت …', 'Ich **wünschte**, ich **wäre** am Meer.', 'ليتني كنت على البحر.', '', 'Wunsch (B2)'],
    ['Ich hätte … sollen', 'كان يجب أن …', 'Ich **hätte** früher anrufen **sollen**.', 'كان يجب أن أتّصل أبكر.', '', 'Bedauern (B2)']
  ],
  praepHinweis: 'في الطلبات المهذّبة نستخدم könnten أو würden مع Sie.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Wähle die richtige Form', ar: 'اختر الصيغة الصحيحة', niveau: 'B1', items: [
      { s: 'Ich ___ gern einen Tee.', o: ['hätte', 'habe', 'hatte'], a: 0, w: 'höflich bestellen ← hätte.' },
      { s: 'Das ___ wirklich schön!', o: ['wäre', 'war', 'würde'], a: 0, w: 'sein ← wäre.' },
      { s: '___ Sie mir bitte helfen?', o: ['Könnten', 'Konnten', 'Können'], a: 0, w: 'höfliche Bitte ← könnten.' },
      { s: 'Du ___ mehr Sport machen.', o: ['solltest', 'sollst', 'sollen'], a: 0, w: 'Rat ← solltest.' },
      { s: 'Wir ___ gern nach Hurghada fahren.', o: ['würden', 'wurden', 'werden'], a: 0, w: 'würde + Infinitiv.' },
      { s: 'Wenn ich Zeit ___, käme ich mit.', o: ['hätte', 'habe', 'hätten'], a: 0, w: 'ich ← hätte.' },
      { s: 'Ihr ___ eigentlich früher aufstehen.', o: ['müsstet', 'musstet', 'müsst'], a: 0, w: 'ihr ← müsstet.' },
      { s: '___ du mir dein Buch leihen?', o: ['Würdest', 'Würde', 'Wirst'], a: 0, w: 'du ← würdest.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze die Form', ar: 'اكتب صيغة Konjunktiv II', niveau: 'B1', items: [
      { s: 'Ich ___ gern reich. (sein)', a: ['wäre'], w: 'sein ← wäre.' },
      { s: 'Wir ___ gern mehr Urlaub. (haben)', a: ['hätten'], w: 'wir ← hätten.' },
      { s: 'Du ___ das schaffen. (können)', a: ['könntest'], w: 'du ← könntest.' },
      { s: 'Er ___ mehr lernen. (müssen)', a: ['müsste'], w: 'er ← müsste.' },
      { s: 'Ihr ___ glücklich. (sein)', a: ['wärt', 'wäret'], w: 'ihr ← wärt.' },
      { s: 'Sie ___ gern ein Auto kaufen. (werden)', a: ['würde', 'würden'], w: 'würde + Infinitiv.' },
      { s: 'Ich ___ gern, wo er wohnt. (wissen)', a: ['wüsste'], w: 'wissen ← wüsste.' },
      { s: 'Dann ___ es kein Problem. (geben)', a: ['gäbe'], w: 'geben ← gäbe.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'Wirklich oder nur gedacht?', ar: 'حقيقي أم مجرّد فكرة؟', niveau: 'B1',
      gruppen: ['Indikativ (real)', 'Konjunktiv II'], items: [
      { s: 'Ich *habe* Zeit.', a: 0, w: 'habe = Indikativ.' },
      { s: 'Ich *hätte* Zeit.', a: 1, w: 'hätte = Konjunktiv II.' },
      { s: 'Er *war* krank.', a: 0, w: 'war = Präteritum.' },
      { s: 'Er *wäre* froh.', a: 1, w: 'wäre = Konjunktiv II.' },
      { s: 'Sie *konnte* schwimmen.', a: 0, w: 'konnte = Präteritum.' },
      { s: 'Sie *könnte* helfen.', a: 1, w: 'könnte = Konjunktiv II.' },
      { s: 'Wir *werden* reisen.', a: 0, w: 'werden = Futur.' },
      { s: 'Wir *würden* reisen.', a: 1, w: 'würden = Konjunktiv II.' },
      { s: 'Ich *kam* spät.', a: 0, w: 'kam = Präteritum.' },
      { s: 'Wenn er doch *käme*!', a: 1, w: 'käme = Konjunktiv II.' }
    ] },
    { id: 'u4', typ: 'luecke', titel: 'würde + Infinitiv', ar: 'اكتب صيغة würde', niveau: 'B1', items: [
      { s: 'Ich ___ gern Arabisch unterrichten.', a: ['würde'], w: 'ich ← würde.' },
      { s: '___ du mir bitte das Salz geben?', a: ['Würdest'], w: 'du ← würdest.' },
      { s: 'Wir ___ gern in Hannover bleiben.', a: ['würden'], w: 'wir ← würden.' },
      { s: 'Was ___ ihr an meiner Stelle tun?', a: ['würdet'], w: 'ihr ← würdet.' },
      { s: 'Er ___ nie lügen.', a: ['würde'], w: 'er ← würde.' },
      { s: '___ Sie bitte langsamer sprechen?', a: ['Würden'], w: 'Sie ← würden.' }
    ] },
    { id: 'u5', typ: 'mc', titel: 'Gegenwart oder Vergangenheit?', ar: 'الحاضر أم الماضي؟', niveau: 'B1', items: [
      { s: 'Gestern hatte ich keine Zeit. Ich ___ gern gekommen.', o: ['wäre', 'würde', 'hätte'], a: 0, w: 'kommen ← wäre gekommen.' },
      { s: 'Ich habe die Prüfung nicht bestanden. Ich ___ mehr lernen sollen.', o: ['hätte', 'wäre', 'würde'], a: 0, w: 'Modalverb Vergangenheit ← hätte … sollen.' },
      { s: 'Wenn du gestern angerufen ___, hätte ich dir geholfen.', o: ['hättest', 'wärst', 'würdest'], a: 0, w: 'anrufen ← hättest angerufen.' },
      { s: 'Leider ist er nicht da. Wenn er doch hier ___!', o: ['wäre', 'war', 'ist'], a: 0, w: 'Gegenwart ← wäre.' },
      { s: 'Wir sind nicht geblieben. Wir ___ gern länger geblieben.', o: ['wären', 'hätten', 'würden'], a: 0, w: 'bleiben ← wären geblieben.' },
      { s: 'Ich habe kein Auto. Mit einem Auto ___ ich schneller.', o: ['wäre', 'war', 'hätte'], a: 0, w: 'Gegenwart ← wäre.' }
    ] },
    { id: 'u6', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'B1', items: [
      { w: ['Ich', 'würde', 'gern', 'eine', 'Weltreise', 'machen'], p: '.', alt: [], ar: 'أودّ أن أقوم برحلة حول العالم.', g: 'würde … Infinitiv am Ende.' },
      { w: ['Könnten', 'Sie', 'mir', 'bitte', 'helfen'], p: '?', alt: [['Könnten', 'Sie', 'bitte', 'mir', 'helfen']], ar: 'هل يمكنك أن تساعدني من فضلك؟', g: 'Verb auf Position 1.' },
      { w: ['Du', 'solltest', 'weniger', 'Kaffee', 'trinken'], p: '.', alt: [], ar: 'ينبغي أن تشرب قهوة أقل.', g: 'Rat mit sollte.' },
      { w: ['Ich', 'hätte', 'gern', 'ein', 'Glas', 'Wasser'], p: '.', alt: [], ar: 'أريد كوب ماء من فضلك.', g: 'hätte gern.' },
      { w: ['Das', 'wäre', 'eine', 'gute', 'Idee'], p: '.', alt: [], ar: 'ستكون هذه فكرة جيدة.', g: 'wäre.' },
      { w: ['Wir', 'wären', 'gern', 'länger', 'geblieben'], p: '.', alt: [], ar: 'كنّا نودّ أن نبقى مدّة أطول.', g: 'wären … geblieben.' }
    ] },
    { id: 'u7', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Ich würde gern ein Tee haben.', f: 3, k: 'einen', w: 'der Tee ← einen Tee.' },
      { s: 'Wenn ich Zeit hatte, würde ich kommen.', f: 3, k: 'hätte,', w: 'Konjunktiv ← hätte.' },
      { s: 'Könntest Sie mir bitte helfen?', f: 0, k: 'Könnten', w: 'Sie ← könnten.' },
      { s: 'Er könntest mir das Buch geben.', f: 1, k: 'könnte', w: 'er ← könnte.' },
      { s: 'Ich würde gern ein Auto gekauft, aber es ist zu teuer.', f: 5, k: 'kaufen,', w: 'würde + Infinitiv.' },
      { s: 'Ich hätte gern gekommen, aber ich war krank.', f: 1, k: 'wäre', w: 'kommen ← wäre gekommen.' },
      { s: 'Er wärst bestimmt froh darüber.', f: 1, k: 'wäre', w: 'er ← wäre.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Präteritum oder Konjunktiv II?', ar: 'ماضٍ أم Konjunktiv؟', niveau: 'B1', items: [
      { s: 'Früher ___ ich gut schwimmen. Heute nicht mehr.', o: ['konnte', 'könnte'], a: 0, w: 'Vergangenheit ← konnte.' },
      { s: 'Ich ___ dir morgen helfen, wenn du willst.', o: ['könnte', 'konnte'], a: 0, w: 'Angebot ← könnte.' },
      { s: 'Letztes Jahr ___ wir in Alexandria.', o: ['waren', 'wären'], a: 0, w: 'Vergangenheit ← waren.' },
      { s: 'Ohne dich ___ wir verloren.', o: ['wären', 'waren'], a: 0, w: 'irreal ← wären.' },
      { s: 'Als Kind ___ ich einen Hund.', o: ['hatte', 'hätte'], a: 0, w: 'Vergangenheit ← hatte.' },
      { s: 'Ich ___ gern einen Hund, aber die Wohnung ist zu klein.', o: ['hätte', 'hatte'], a: 0, w: 'Wunsch ← hätte.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Wenn ich im Lotto gewinnen würde', ar: 'لو ربحت اليانصيب', niveau: 'B1', stimme: 'm',
      saetze: [
        'Manchmal träume ich davon, wie mein Leben mit viel Geld **wäre**.',
        'Zuerst **würde** ich meinen Eltern in Kairo eine neue Wohnung **kaufen**.',
        'Dann **würde** ich mit meiner Frau eine lange Reise **machen**.',
        'Wir **hätten** endlich Zeit für uns.',
        'Ich **müsste** nicht mehr so viel arbeiten.',
        'Aber ich **würde** trotzdem nicht ganz aufhören, denn meine Arbeit macht mir Spaß.',
        'Ein Teil des Geldes **ginge** an eine Schule in meinem Heimatdorf.',
        'Das **wäre** mein größter Wunsch.'
      ],
      fragen: [
        { s: 'Was würde er zuerst kaufen?', o: ['eine Wohnung für seine Eltern', 'ein Auto', 'ein Haus am Meer'], a: 0, w: 'meinen Eltern … eine neue Wohnung kaufen.' },
        { s: 'Mit wem würde er reisen?', o: ['mit seiner Frau', 'mit seinen Eltern', 'mit Freunden'], a: 0, w: 'mit meiner Frau.' },
        { s: 'Würde er ganz aufhören zu arbeiten?', o: ['Nein, die Arbeit macht ihm Spaß.', 'Ja, sofort.', 'Ja, nach einem Jahr.'], a: 0, w: 'nicht ganz aufhören.' },
        { s: 'Was ist sein größter Wunsch?', o: ['Geld für eine Schule im Heimatdorf', 'eine Weltreise', 'ein großes Haus'], a: 0, w: 'an eine Schule in meinem Heimatdorf.' }
      ] },
    { id: 'h2', titel: 'Im Restaurant', ar: 'في المطعم', niveau: 'B1', stimme: 'w',
      saetze: [
        'Guten Abend, wir **hätten** gern einen Tisch für zwei Personen.',
        '**Könnten** wir am Fenster sitzen?',
        'Ich **hätte** gern die Linsensuppe und danach den Fisch.',
        'Mein Mann **würde** lieber das Gemüse mit Reis **nehmen**.',
        '**Wäre** es möglich, die Soße extra zu bekommen?',
        'Und **könnten** Sie uns bitte noch eine Flasche Wasser bringen?',
        'Am Ende **möchten** wir gern zusammen bezahlen.',
        'Das Essen war sehr lecker, wir **würden** gern wiederkommen.'
      ],
      fragen: [
        { s: 'Wo möchten die Gäste sitzen?', o: ['am Fenster', 'draußen', 'an der Tür'], a: 0, w: 'Könnten wir am Fenster sitzen?' },
        { s: 'Was bestellt die Frau?', o: ['Linsensuppe und Fisch', 'Gemüse mit Reis', 'nur Salat'], a: 0, w: 'die Linsensuppe und danach den Fisch.' },
        { s: 'Was möchte sie extra?', o: ['die Soße', 'das Brot', 'den Salat'], a: 0, w: 'die Soße extra zu bekommen.' },
        { s: 'Wie bezahlen sie?', o: ['zusammen', 'getrennt', 'mit Karte'], a: 0, w: 'zusammen bezahlen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich ___ gern einen Kaffee.', o: ['hätte', 'hatte', 'habe'], a: 0, w: 'höflich ← hätte.' },
    { typ: 'mc', s: 'Das ___ super!', o: ['wäre', 'war', 'würde'], a: 0, w: 'sein ← wäre.' },
    { typ: 'mc', s: '___ Sie das Fenster schließen?', o: ['Könnten', 'Konnten', 'Kannst'], a: 0, w: 'Bitte ← könnten.' },
    { typ: 'mc', s: 'Du ___ zum Arzt gehen.', o: ['solltest', 'sollst', 'sollte'], a: 0, w: 'Rat ← solltest.' },
    { typ: 'mc', s: 'Wir ___ gern mitkommen.', o: ['würden', 'wurden', 'werden'], a: 0, w: 'würden + Infinitiv.' },
    { typ: 'mc', s: 'Wenn ich reich ___, würde ich reisen.', o: ['wäre', 'war', 'bin'], a: 0, w: 'irreal ← wäre.' },
    { typ: 'mc', s: 'Ich ___ gern, wie das funktioniert.', o: ['wüsste', 'wusste', 'weiß'], a: 0, w: 'wissen ← wüsste.' },
    { typ: 'mc', s: 'Ihr ___ mehr üben.', o: ['müsstet', 'müsst', 'musstet'], a: 0, w: 'ihr ← müsstet.' },
    { typ: 'mc', s: 'Ich ___ gern gekommen, aber ich war krank.', o: ['wäre', 'hätte', 'würde'], a: 0, w: 'kommen ← wäre gekommen.' },
    { typ: 'mc', s: 'Er ___ das nicht gemacht.', o: ['hätte', 'wäre', 'würde'], a: 0, w: 'machen ← hätte gemacht.' },
    { typ: 'mc', s: 'Konjunktiv II von „können“ mit „du“:', o: ['könntest', 'konntest', 'kannst'], a: 0, w: 'du ← könntest.' },
    { typ: 'mc', s: 'Wenn er doch ___!', o: ['käme', 'kam', 'kommt'], a: 0, w: 'kommen ← käme.' },
    { typ: 'luecke', s: 'Ich ___ gern am Meer. (sein)', a: ['wäre'], w: 'sein ← wäre.' },
    { typ: 'luecke', s: 'Wir ___ gern mehr Zeit. (haben)', a: ['hätten'], w: 'wir ← hätten.' },
    { typ: 'luecke', s: 'Du ___ mir helfen. (können)', a: ['könntest'], w: 'du ← könntest.' },
    { typ: 'luecke', s: 'Ich ___ gern nach Japan fliegen. (werden)', a: ['würde'], w: 'ich ← würde.' },
    { typ: 'luecke', s: 'Er ___ eigentlich arbeiten. (müssen)', a: ['müsste'], w: 'er ← müsste.' },
    { typ: 'luecke', s: 'Dann ___ es keinen Streit. (geben)', a: ['gäbe'], w: 'geben ← gäbe.' },
    { typ: 'luecke', s: 'Ihr ___ gern dabei gewesen. (sein)', a: ['wärt', 'wäret'], w: 'ihr ← wärt.' },
    { typ: 'luecke', s: 'Sie ___ gern einen Termin. (haben, Höflichkeitsform)', a: ['hätten'], w: 'Sie ← hätten.' }
  ]
};
