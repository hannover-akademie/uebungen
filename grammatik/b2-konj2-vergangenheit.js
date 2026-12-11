/* Grammatiktrainer – Modul Konjunktiv II der Vergangenheit: Formen (B2–C1, Kapitel B·10)
   hätte/wäre + Partizip II · Modalverb: hätte + Infinitiv + Modalverb · Passiv: wäre … worden · Nebensatz: hätte vor den Infinitiven */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-konj2-vergangenheit'] = {
  id: 'b2-konj2-vergangenheit', titel: 'Konjunktiv II der Vergangenheit: Formen', ar: 'صيغ Konjunktiv II في الماضي', niveau: 'B2',
  intro: 'نستخدم Konjunktiv II في الماضي لنتكلّم عن شيء لم يحدث في الماضي: «لو كنت … لكنت …». الصيغة سهلة: hätte أو wäre مع اسم المفعول (Partizip II). نختار hätte أو wäre كما في Perfekt.',
  tabVerben: ['🕰️', 'أمثلة بالأفعال'],
  tabPraep: ['🧭', 'hätte أم wäre؟'],
  verbenTitel: 'Verben im Konjunktiv II der Vergangenheit',
  verbenAr: 'أفعال شائعة في Konjunktiv II الماضي',
  verbenText: 'العمود الثالث فيه الصيغة الكاملة.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'hätte oder wäre?',
  praepAr: 'نختار مثل Perfekt',
  praepSvg: 'perf-sein',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى الأشياء التي لم تحدث (hätte / wäre + Partizip). ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'hätte / wäre + Partizip II', ar: 'hätte أو wäre مع اسم المفعول', svg: 'perf-klammer',
      text: 'الصيغة مثل Perfekt تمامًا، لكن نستبدل habe بـ hätte، وbin بـ wäre. اسم المفعول في آخر الجملة.',
      bsp: [['Ich **hätte** dich gern **besucht**.', 'كنت أودّ أن أزورك (لكنّي لم أزرك).'],
            ['Wir **wären** gern länger **geblieben**.', 'كنّا نودّ أن نبقى مدّة أطول.'],
            ['Wenn ich das **gewusst hätte**, **wäre** ich früher **gekommen**.', 'لو كنت أعرف ذلك لأتيت أبكر.']] },
    { titel: 'Mit Modalverb: Doppelinfinitiv', ar: 'مع فعل ناقص: مصدران في الآخر', svg: 'modal-klammer',
      text: 'مع الأفعال الناقصة نستخدم hätte دائمًا، وفي الآخر مصدران: الفعل الأصلي ثم الفعل الناقص.',
      bsp: [['Du **hättest** mich **anrufen sollen**.', 'كان يجب أن تتّصل بي.'],
            ['Wir **hätten** früher **losfahren müssen**.', 'كان علينا أن ننطلق أبكر.'],
            ['Er **hätte** die Prüfung **bestehen können**.', 'كان بإمكانه أن ينجح في الامتحان.']] },
    { titel: 'Im Nebensatz', ar: 'في الجملة الفرعية', svg: 'nebensatz',
      text: 'في الجملة الفرعية يذهب hätte أو wäre إلى الآخر. لكن مع المصدرين يقف hätte قبلهما.',
      bsp: [['…, wenn ich mehr **gelernt hätte**.', '… لو كنت ذاكرت أكثر.'],
            ['…, obwohl er **hätte kommen können**.', '… رغم أنّه كان يستطيع المجيء.'],
            ['Ich weiß, dass ich dich **hätte fragen sollen**.', 'أعرف أنّه كان يجب أن أسألك.']] },
    { titel: 'Passiv', ar: 'المبني للمجهول', svg: 'passiv',
      text: 'في المبني للمجهول نستخدم wäre + اسم المفعول + worden.',
      bsp: [['Der Unfall **wäre** vermieden **worden**, wenn er langsamer gefahren wäre.', 'كان الحادث سيُتجنَّب لو قاد ببطء أكثر.'],
            ['Das Projekt **hätte** früher beendet **werden müssen**.', 'كان يجب إنهاء المشروع أبكر.']] },
    { titel: 'Wofür braucht man das?', ar: 'متى نستخدم هذه الصيغة؟', svg: '',
      text: 'نستخدمها للشرط غير الواقعي في الماضي، وللندم، وللّوم، وللأمنية التي لم تتحقّق.',
      bsp: [['Wenn ich den Bus nicht verpasst **hätte**, **wäre** ich pünktlich **gewesen**.', 'لو لم تفتني الحافلة لكنت في الموعد.'],
            ['Hätte ich doch nur mehr **gelernt**!', 'ليتني ذاكرت أكثر!'],
            ['Das **hättest** du mir früher **sagen müssen**.', 'كان يجب أن تقول لي ذلك من قبل.']] }
  ],

  tabellen: [
    { titel: 'Gegenwart und Vergangenheit', ar: 'الحاضر والماضي',
      kopf: ['', 'Gegenwart', 'Vergangenheit'],
      zeilen: [['haben', 'ich hätte Zeit', 'ich hätte Zeit gehabt'], ['sein', 'ich wäre da', 'ich wäre da gewesen'], ['gehen', 'ich würde gehen', 'ich wäre gegangen'], ['machen', 'ich würde machen', 'ich hätte gemacht'], ['können', 'ich könnte kommen', 'ich hätte kommen können'], ['Passiv', 'es würde gemacht', 'es wäre gemacht worden']] },
    { titel: 'Konjugation', ar: 'التصريف',
      kopf: ['Person', 'mit haben', 'mit sein'],
      zeilen: [['ich', 'hätte gewartet', 'wäre gefahren'], ['du', 'hättest gewartet', 'wär(e)st gefahren'], ['er/sie/es', 'hätte gewartet', 'wäre gefahren'], ['wir', 'hätten gewartet', 'wären gefahren'], ['ihr', 'hättet gewartet', 'wär(e)t gefahren'], ['sie/Sie', 'hätten gewartet', 'wären gefahren']] }
  ],

  // [Verb, Arabisch, Form, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['kommen', 'يأتي', 'wäre gekommen', 'Ich **wäre** gern zu deiner Hochzeit **gekommen**.', 'كنت أودّ أن آتي إلى زفافك.'],
      ['fahren', 'يسافر', 'wäre gefahren', 'Wir **wären** mit dem Zug **gefahren**.', 'كنّا سنسافر بالقطار.'],
      ['kaufen', 'يشتري', 'hätte gekauft', 'Ich **hätte** die Jacke fast **gekauft**.', 'كدت أشتري الجاكيت.'],
      ['wissen', 'يعرف', 'hätte gewusst', 'Wenn ich das **gewusst hätte**!', 'لو كنت أعرف ذلك!'],
      ['sein', 'يكون', 'wäre gewesen', 'Das **wäre** schön **gewesen**.', 'كان ذلك سيكون جميلًا.'],
      ['haben', 'يملك', 'hätte gehabt', 'Ich **hätte** gern mehr Zeit **gehabt**.', 'كنت أودّ أن يكون عندي وقت أكثر.']
    ],
    b2: [
      ['bleiben', 'يبقى', 'wäre geblieben', 'Bei schlechtem Wetter **wären** wir zu Hause **geblieben**.', 'في الطقس السيّئ كنّا سنبقى في البيت.'],
      ['passieren', 'يحدث', 'wäre passiert', 'Ohne Helm **wäre** viel mehr **passiert**.', 'لولا الخوذة لحدث أكثر بكثير.'],
      ['sollen', 'ينبغي', 'hätte … sollen', 'Du **hättest** früher zum Arzt **gehen sollen**.', 'كان ينبغي أن تذهب إلى الطبيب أبكر.'],
      ['müssen', 'يجب', 'hätte … müssen', 'Wir **hätten** einen Tisch **reservieren müssen**.', 'كان يجب أن نحجز طاولة.'],
      ['können', 'يستطيع', 'hätte … können', 'Das **hätte** jedem **passieren können**.', 'كان يمكن أن يحدث هذا لأيّ شخص.'],
      ['dürfen', 'يُسمح', 'hätte … dürfen', 'Das **hätte** nicht **passieren dürfen**.', 'ما كان يجب أن يحدث هذا.'],
      ['verpassen', 'يفوته', 'hätte verpasst', 'Fast **hätte** ich den Flug **verpasst**.', 'كادت تفوتني الطائرة.'],
      ['retten (Passiv)', 'يُنقذ', 'wäre gerettet worden', 'Mit mehr Hilfe **wäre** das Haus **gerettet worden**.', 'بمساعدة أكثر كان البيت سيُنقذ.']
    ]
  },

  // [Fall, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Perfekt mit haben', 'مع haben', 'ich habe gelernt ← ich **hätte** gelernt', 'كنت سأذاكر', '📘', 'die meisten Verben'],
    ['Perfekt mit sein', 'مع sein', 'ich bin gefahren ← ich **wäre** gefahren', 'كنت سأسافر', '🚆', 'Bewegung, Veränderung'],
    ['sein, bleiben, passieren', 'أفعال مع sein', 'es **wäre** passiert', 'كان سيحدث', '⚠️', 'immer wäre'],
    ['Modalverben', 'الأفعال الناقصة', 'ich **hätte** gehen müssen', 'كان عليّ أن أذهب', '🔧', 'immer hätte'],
    ['Passiv', 'المجهول', 'es **wäre** gebaut worden', 'كان سيُبنى', '🏗️', 'wäre … worden'],
    ['fast / beinahe', 'كاد', 'Fast **wäre** ich gefallen.', 'كدت أسقط.', '😮', 'Konj. II Vergangenheit']
  ],
  praepHinweis: 'اسأل: ماذا نقول في Perfekt؟ «ich bin gefahren» ← «ich wäre gefahren». «ich habe gekauft» ← «ich hätte gekauft».',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'hätte oder wäre?', ar: 'اختر hätte أو wäre', niveau: 'B2', items: [
      { s: 'Ich ___ gern mitgekommen.', o: ['wäre', 'hätte'], a: 0, w: 'mitkommen ← Perfekt mit sein.' },
      { s: 'Wir ___ das gern gewusst.', o: ['hätten', 'wären'], a: 0, w: 'wissen ← Perfekt mit haben.' },
      { s: 'Er ___ beinahe gefallen.', o: ['wäre', 'hätte'], a: 0, w: 'fallen ← sein.' },
      { s: 'Du ___ mich anrufen können.', o: ['hättest', 'wärst'], a: 0, w: 'Modalverb ← immer hätte.' },
      { s: 'Ohne dich ___ ich das nicht geschafft.', o: ['hätte', 'wäre'], a: 0, w: 'schaffen ← haben.' },
      { s: 'Das ___ nicht passiert, wenn du aufgepasst hättest.', o: ['wäre', 'hätte'], a: 0, w: 'passieren ← sein.' },
      { s: 'Sie ___ gern länger geblieben.', o: ['wäre', 'hätte'], a: 0, w: 'bleiben ← sein.' },
      { s: 'Ihr ___ den Zug fast verpasst.', o: ['hättet', 'wärt'], a: 0, w: 'verpassen ← haben.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Setze ins Partizip II', ar: 'اكتب اسم المفعول', niveau: 'B2', items: [
      { s: 'Wenn ich Zeit gehabt hätte, hätte ich dich ___. (besuchen)', a: ['besucht'], w: 'besuchen ← besucht.' },
      { s: 'Wir wären gern ans Meer ___. (fahren)', a: ['gefahren'], w: 'fahren ← gefahren.' },
      { s: 'Ohne Wecker hätte ich ___. (verschlafen)', a: ['verschlafen'], w: 'verschlafen ← verschlafen.' },
      { s: 'Das wäre schön ___. (sein)', a: ['gewesen'], w: 'sein ← gewesen.' },
      { s: 'Fast wäre ich ___. (hinfallen)', a: ['hingefallen'], w: 'hinfallen ← hingefallen.' },
      { s: 'Das Haus wäre fast verkauft ___. (werden, Passiv)', a: ['worden'], w: 'Passiv: verkauft worden.' }
    ] },
    { id: 'u3', typ: 'satzbau', titel: 'Bilde Sätze mit Doppelinfinitiv', ar: 'رتّب الجمل مع المصدرين', niveau: 'B2', items: [
      { w: ['Du', 'hättest', 'früher', 'kommen', 'sollen'], p: '.', alt: [['Früher', 'hättest', 'du', 'kommen', 'sollen']], ar: 'كان ينبغي أن تأتي أبكر.', g: 'hätte … kommen sollen.' },
      { w: ['Wir', 'hätten', 'einen', 'Tisch', 'reservieren', 'müssen'], p: '.', alt: [['Einen', 'Tisch', 'hätten', 'wir', 'reservieren', 'müssen']], ar: 'كان يجب أن نحجز طاولة.', g: 'Infinitiv + Modalverb am Ende.' },
      { w: ['Das', 'hätte', 'jedem', 'passieren', 'können'], p: '.', alt: [['Jedem', 'hätte', 'das', 'passieren', 'können']], ar: 'كان يمكن أن يحدث هذا لأيّ شخص.', g: 'hätte … passieren können.' },
      { w: ['weil', 'ich', 'nicht', 'hätte', 'kommen', 'können'], p: '.', alt: [['weil', 'ich', 'hätte', 'nicht', 'kommen', 'können']], ar: '… لأنّي ما كنت أستطيع المجيء.', g: 'Nebensatz: hätte vor den Infinitiven.' },
      { w: ['Ich', 'wäre', 'gern', 'länger', 'geblieben'], p: '.', alt: [['Gern', 'wäre', 'ich', 'länger', 'geblieben']], ar: 'كنت أودّ أن أبقى مدّة أطول.', g: 'wäre … geblieben.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'Gegenwart oder Vergangenheit?', ar: 'اختر الصيغة المناسبة للزمن', niveau: 'B2', items: [
      { s: 'Gestern: Wenn ich Zeit ___, wäre ich gekommen.', o: ['gehabt hätte', 'hätte', 'würde haben'], a: 0, w: 'Vergangenheit ← gehabt hätte.' },
      { s: 'Jetzt: Wenn ich Zeit ___, käme ich.', o: ['hätte', 'gehabt hätte', 'gehabt habe'], a: 0, w: 'Gegenwart ← hätte.' },
      { s: 'Letztes Jahr: Ich ___ gern nach Deutschland gereist.', o: ['wäre', 'würde', 'hätte'], a: 0, w: 'reisen ← wäre gereist.' },
      { s: 'Morgen: Ich ___ gern mit dir ins Kino gehen.', o: ['würde', 'wäre', 'hätte'], a: 0, w: 'Gegenwart/Zukunft ← würde gehen.' },
      { s: 'Gestern: Du ___ das nicht sagen dürfen.', o: ['hättest', 'würdest', 'wärst'], a: 0, w: 'hättest … sagen dürfen.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Wenn ich das gewusst hätte, hätte ich früher gekommen.', f: 5, k: 'wäre', w: 'kommen ← sein.' },
      { s: 'Du hättest mich anrufen gesollt, dann wäre ich gekommen.', f: 4, k: 'sollen', w: 'Doppelinfinitiv: anrufen sollen.' },
      { s: 'Wir wären den Film gern gesehen, aber es war zu spät.', f: 1, k: 'hätten', w: 'sehen ← haben.' },
      { s: 'Wenn du mich gefragt hättest, würde ich dir gestern geholfen.', f: 5, k: 'hätte', w: 'Vergangenheit: hätte … geholfen.' },
      { s: 'Das Haus wäre fast verkauft geworden, aber dann kam der Brief.', f: 5, k: 'worden', w: 'Passiv: verkauft worden.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Der verpasste Flug', ar: 'الطائرة التي فاتت', niveau: 'B2', stimme: 'm',
      saetze: [
        'Letzten Monat habe ich meinen Flug nach Kairo verpasst.',
        'Wenn ich früher aufgestanden **wäre**, **hätte** ich den Flug **erreicht**.',
        'Ich **hätte** mir am Abend vorher ein Taxi **bestellen sollen**.',
        'Mein Bruder **hätte** mich auch zum Flughafen **bringen können**, aber ich wollte ihn nicht fragen.',
        'Zum Glück gab es am nächsten Tag noch einen Platz, sonst **wäre** ich nicht zur Hochzeit meiner Schwester **gekommen**.'
      ],
      fragen: [
        { s: 'Was ist passiert?', o: ['Er hat seinen Flug verpasst.', 'Der Flug wurde gestrichen.', 'Er hat seinen Pass verloren.'], a: 0, w: 'habe ich meinen Flug verpasst.' },
        { s: 'Was hätte er tun sollen?', o: ['ein Taxi bestellen', 'mit dem Bus fahren', 'zu Hause bleiben'], a: 0, w: 'ein Taxi bestellen sollen.' },
        { s: 'Wer hätte ihn bringen können?', o: ['sein Bruder', 'sein Vater', 'ein Freund'], a: 0, w: 'Mein Bruder hätte mich bringen können.' },
        { s: 'Warum war der nächste Flug so wichtig?', o: ['wegen der Hochzeit seiner Schwester', 'wegen eines Termins', 'wegen der Arbeit'], a: 0, w: 'zur Hochzeit meiner Schwester.' }
      ] },
    { id: 'h2', titel: 'Rückblick auf die Schulzeit', ar: 'نظرة إلى أيّام المدرسة', niveau: 'B2', stimme: 'w',
      saetze: [
        'In der Schule **hätte** ich mehr Fremdsprachen **lernen sollen**.',
        'Damals **wäre** ich lieber Künstlerin **geworden**, aber meine Eltern wollten, dass ich Medizin studiere.',
        'Heute bin ich Ärztin, und ich **hätte** keinen besseren Beruf **finden können**.',
        'Trotzdem **hätte** ich gern ein Jahr im Ausland **verbracht**.',
        'Vielleicht **wäre** mein Deutsch dann schon viel besser **gewesen**.'
      ],
      fragen: [
        { s: 'Was hätte sie in der Schule lernen sollen?', o: ['mehr Fremdsprachen', 'mehr Mathematik', 'Musik'], a: 0, w: 'mehr Fremdsprachen.' },
        { s: 'Was wäre sie damals lieber geworden?', o: ['Künstlerin', 'Lehrerin', 'Ingenieurin'], a: 0, w: 'Künstlerin.' },
        { s: 'Was ist sie heute von Beruf?', o: ['Ärztin', 'Künstlerin', 'Lehrerin'], a: 0, w: 'Heute bin ich Ärztin.' },
        { s: 'Was hätte sie gern gemacht?', o: ['ein Jahr im Ausland verbringen', 'ein Haus kaufen', 'Musik studieren'], a: 0, w: 'ein Jahr im Ausland verbracht.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich ___ gern gekommen.', o: ['wäre', 'hätte', 'würde'], a: 0, w: 'kommen ← sein.' },
    { typ: 'mc', s: 'Wir ___ das gern gewusst.', o: ['hätten', 'wären', 'würden'], a: 0, w: 'wissen ← haben.' },
    { typ: 'mc', s: 'Du hättest mich ___.', o: ['fragen sollen', 'gefragt sollen', 'sollen fragen'], a: 0, w: 'Doppelinfinitiv.' },
    { typ: 'mc', s: 'Wenn ich mehr gelernt ___, hätte ich bestanden.', o: ['hätte', 'wäre', 'würde'], a: 0, w: 'lernen ← haben.' },
    { typ: 'mc', s: 'Fast ___ ich hingefallen.', o: ['wäre', 'hätte', 'bin'], a: 0, w: 'fallen ← sein.' },
    { typ: 'mc', s: 'Das ___ nicht passieren dürfen.', o: ['hätte', 'wäre', 'würde'], a: 0, w: 'Modalverb ← hätte.' },
    { typ: 'mc', s: '…, weil er nicht ___.', o: ['hätte kommen können', 'kommen können hätte', 'kommen hätte können'], a: 0, w: 'Nebensatz: hätte vor den Infinitiven.' },
    { typ: 'mc', s: 'Die Brücke ___ fast zerstört worden.', o: ['wäre', 'hätte', 'würde'], a: 0, w: 'Passiv ← wäre … worden.' },
    { typ: 'mc', s: 'Welche Form ist Vergangenheit?', o: ['ich hätte gearbeitet', 'ich würde arbeiten', 'ich arbeitete'], a: 0, w: 'hätte + Partizip II.' },
    { typ: 'mc', s: 'Hätte ich doch nur mehr ___!', o: ['gespart', 'sparen', 'spare'], a: 0, w: 'Wunsch: hätte + Partizip II.' },
    { typ: 'mc', s: 'Sie ___ gern Ärztin geworden.', o: ['wäre', 'hätte', 'würde'], a: 0, w: 'werden ← sein.' },
    { typ: 'mc', s: 'Wir hätten früher ___ müssen.', o: ['losfahren', 'losgefahren', 'loszufahren'], a: 0, w: 'Infinitiv + müssen.' },
    { typ: 'luecke', s: 'Wenn ich das gewusst ___, hätte ich geholfen. (haben)', a: ['hätte'], w: 'wissen ← hätte.' },
    { typ: 'luecke', s: 'Wir ___ gern länger geblieben. (sein)', a: ['wären'], w: 'bleiben ← wären.' },
    { typ: 'luecke', s: 'Du hättest früher zum Arzt gehen ___. (sollen)', a: ['sollen'], w: 'Doppelinfinitiv.' },
    { typ: 'luecke', s: 'Ohne Hilfe hätte ich das nie ___. (schaffen)', a: ['geschafft'], w: 'schaffen ← geschafft.' },
    { typ: 'luecke', s: 'Das wäre schön ___. (sein)', a: ['gewesen'], w: 'sein ← gewesen.' },
    { typ: 'luecke', s: 'Fast ___ ich den Bus verpasst. (haben)', a: ['hätte'], w: 'verpassen ← hätte.' },
    { typ: 'luecke', s: 'Das Problem wäre schneller gelöst ___. (werden, Passiv)', a: ['worden'], w: 'wäre … worden.' },
    { typ: 'luecke', s: 'Ich weiß, dass ich ihn hätte anrufen ___. (müssen)', a: ['müssen'], w: 'hätte … anrufen müssen.' }
  ]
};
