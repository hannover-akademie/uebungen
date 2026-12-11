/* Grammatiktrainer – Modul Konjunktiv II der Gegenwart: Formen (B2, Kapitel B·9)
   würde + Infinitiv · hätte/wäre · Modalverben · starke Verben (käme, ginge, wüsste …) · Passiv (würde … gemacht) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-konj2-gegenwart'] = {
  id: 'b2-konj2-gegenwart', titel: 'Konjunktiv II der Gegenwart: Formen', ar: 'صيغ Konjunktiv II في الحاضر', niveau: 'B2',
  intro: 'نستخدم Konjunktiv II للأشياء غير الواقعية والأمنيات والتهذيب. في الحاضر له صيغتان: würde + مصدر لأغلب الأفعال، وصيغة خاصة لأفعال مهمّة مثل hätte وwäre والأفعال الناقصة وبعض الأفعال القويّة.',
  tabVerben: ['🔤', 'الصيغ الخاصة'],
  tabPraep: ['🧭', 'würde أم الصيغة الخاصة؟'],
  verbenTitel: 'Wichtige Konjunktiv-II-Formen',
  verbenAr: 'أهمّ صيغ Konjunktiv II الخاصة',
  verbenText: 'العمود الثالث فيه صيغة Präteritum التي نأخذ منها Konjunktiv II.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'würde + Infinitiv oder eigene Form?',
  praepAr: 'متى نستخدم würde ومتى الصيغة الخاصة؟',
  praepSvg: 'konj2',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى صيغ Konjunktiv II المكتوبة بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'würde + Infinitiv', ar: 'würde + مصدر: الصيغة الأكثر استخدامًا', svg: 'konj2',
      text: 'لأغلب الأفعال نستخدم würde (مصرَّفًا) في المكان الثاني والمصدر في آخر الجملة.',
      bsp: [['Ich **würde** gern in Deutschland **arbeiten**.', 'كنت أودّ أن أعمل في ألمانيا.'],
            ['**Würdest** du mir bitte **helfen**?', 'هل يمكن أن تساعدني من فضلك؟'],
            ['Wir **würden** am liebsten ans Meer **fahren**.', 'كنّا نفضّل أن نسافر إلى البحر.']] },
    { titel: 'haben und sein: hätte, wäre', ar: 'haben و sein: hätte و wäre', svg: '',
      text: 'مع haben وsein لا نستخدم würde غالبًا، بل الصيغة الخاصة hätte وwäre.',
      bsp: [['Ich **hätte** gern einen Kaffee.', 'أريد قهوة من فضلك.'],
            ['Es **wäre** schön, wenn du kommst.', 'سيكون جميلًا لو أتيت.'],
            ['Wenn ich mehr Zeit **hätte**, **wäre** ich glücklicher.', 'لو كان عندي وقت أكثر لكنت أسعد.']] },
    { titel: 'Modalverben', ar: 'الأفعال الناقصة', svg: 'modal-klammer',
      text: 'الأفعال الناقصة لها صيغة خاصة دائمًا: könnte، müsste، dürfte، sollte، wollte، möchte. لاحظ: sollen وwollen بدون Umlaut.',
      bsp: [['**Könnten** Sie das bitte wiederholen?', 'هل يمكن أن تكرّر ذلك من فضلك؟'],
            ['Du **solltest** mehr schlafen.', 'يجب عليك (من الأفضل) أن تنام أكثر.'],
            ['Wir **müssten** eigentlich schon losfahren.', 'كان من المفروض أن ننطلق الآن.']] },
    { titel: 'Starke Verben: eigene Formen', ar: 'الأفعال القويّة: صيغ خاصة', svg: 'ablaut',
      text: 'نأخذ جذر Präteritum، ونضيف Umlaut إذا كان فيه a أو o أو u، ثم النهاية ‎-e. هذه الصيغ شائعة مع أفعال قليلة مهمّة: käme، ginge، gäbe، wüsste، bliebe، läge، fände، bräuchte.',
      bsp: [['kam ← **käme**: Wenn er doch **käme**!', 'ليته يأتي!'],
            ['wusste ← **wüsste**: Ich **wüsste** gern, wie das funktioniert.', 'أودّ أن أعرف كيف يعمل هذا.'],
            ['gab ← **gäbe**: Es **gäbe** viele Möglichkeiten.', 'ستكون هناك إمكانيات كثيرة.']] },
    { titel: 'Konjunktiv II im Passiv', ar: 'Konjunktiv II في المبني للمجهول', svg: '',
      text: 'في المبني للمجهول نستخدم würde مع اسم المفعول (Partizip II).',
      bsp: [['Das Problem **würde** schnell **gelöst**, wenn alle helfen würden.', 'كانت المشكلة ستُحلّ بسرعة لو ساعد الجميع.'],
            ['Die Straße **müsste** dringend **repariert werden**.', 'يجب إصلاح الشارع بشكل عاجل.']] }
  ],

  tabellen: [
    { titel: 'Konjugation: würde, hätte, wäre, könnte', ar: 'تصريف أهمّ الصيغ',
      kopf: ['Person', 'werden', 'haben', 'sein', 'können'],
      zeilen: [['ich', 'würde', 'hätte', 'wäre', 'könnte'], ['du', 'würdest', 'hättest', 'wär(e)st', 'könntest'], ['er/sie/es', 'würde', 'hätte', 'wäre', 'könnte'], ['wir', 'würden', 'hätten', 'wären', 'könnten'], ['ihr', 'würdet', 'hättet', 'wär(e)t', 'könntet'], ['sie/Sie', 'würden', 'hätten', 'wären', 'könnten']] },
    { titel: 'So bildet man starke Formen', ar: 'تكوين صيغ الأفعال القويّة',
      kopf: ['Infinitiv', 'Präteritum', 'Konjunktiv II', 'Alternative mit würde'],
      zeilen: [['kommen', 'kam', 'käme', 'würde kommen'], ['gehen', 'ging', 'ginge', 'würde gehen'], ['geben', 'gab', 'gäbe', 'würde geben'], ['wissen', 'wusste', 'wüsste', '(selten: würde wissen)'], ['bleiben', 'blieb', 'bliebe', 'würde bleiben'], ['brauchen', 'brauchte', 'bräuchte', 'würde brauchen']] }
  ],

  // [Verb, Arabisch, Präteritum, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['wäre (sein)', 'لكان', 'war', 'Das **wäre** eine gute Idee.', 'ستكون هذه فكرة جيّدة.'],
      ['hätte (haben)', 'لكان عنده', 'hatte', 'Ich **hätte** gern ein Zimmer mit Balkon.', 'أريد غرفة بشرفة من فضلك.'],
      ['könnte (können)', 'يمكن / لاستطاع', 'konnte', '**Könnten** Sie mir helfen?', 'هل يمكن أن تساعدني؟'],
      ['sollte (sollen)', 'ينبغي', 'sollte', 'Du **solltest** zum Arzt gehen.', 'ينبغي أن تذهب إلى الطبيب.'],
      ['würde (werden)', 'سوف (لو)', 'wurde', 'Ich **würde** gern mitkommen.', 'كنت أودّ أن آتي معكم.'],
      ['möchte (mögen)', 'يودّ', 'mochte', 'Ich **möchte** einen Termin vereinbaren.', 'أودّ أن أحدّد موعدًا.']
    ],
    b2: [
      ['müsste (müssen)', 'لوجب', 'musste', 'Eigentlich **müsste** ich jetzt lernen.', 'في الحقيقة كان يجب أن أذاكر الآن.'],
      ['dürfte (dürfen)', 'يُسمح / من المرجّح', 'durfte', 'Das **dürfte** kein Problem sein.', 'من المرجّح ألّا تكون هذه مشكلة.'],
      ['käme (kommen)', 'لأتى', 'kam', 'Wenn sie doch nur pünktlich **käme**!', 'ليتها تأتي في الموعد!'],
      ['ginge (gehen)', 'لذهب / لكان ممكنًا', 'ging', '**Ginge** es auch morgen?', 'هل يمكن غدًا أيضًا؟'],
      ['gäbe (geben)', 'لوُجد', 'gab', 'Ohne Wasser **gäbe** es kein Leben.', 'بدون ماء لما وُجدت حياة.'],
      ['wüsste (wissen)', 'لعرف', 'wusste', 'Ich **wüsste** nicht, was ich ohne dich täte.', 'لا أعرف ماذا كنت سأفعل بدونك.'],
      ['bliebe (bleiben)', 'لبقي', 'blieb', 'Wenn ich du wäre, **bliebe** ich zu Hause.', 'لو كنت مكانك لبقيت في البيت.'],
      ['läge (liegen)', 'لكان موجودًا', 'lag', 'Es **läge** an uns, etwas zu ändern.', 'الأمر بأيدينا لنغيّر شيئًا.'],
      ['fände (finden)', 'لوجد / لرأى', 'fand', 'Ich **fände** es besser, wenn wir früher anfangen.', 'أرى أنّ الأفضل أن نبدأ أبكر.'],
      ['bräuchte (brauchen)', 'لاحتاج', 'brauchte', 'Ich **bräuchte** noch etwas Zeit.', 'كنت سأحتاج إلى بعض الوقت.']
    ]
  },

  // [Fall, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['normale Verben', 'الأفعال العاديّة', 'Ich **würde** gern **reisen**.', 'أودّ أن أسافر.', '🚗', 'würde + Infinitiv'],
    ['haben / sein', 'haben و sein', 'Ich **hätte** gern Ruhe. / Das **wäre** toll.', 'أريد الهدوء. / سيكون ذلك رائعًا.', '⭐', 'immer eigene Form'],
    ['Modalverben', 'الأفعال الناقصة', 'Du **könntest** mich anrufen.', 'يمكنك أن تتّصل بي.', '🔧', 'immer eigene Form'],
    ['wissen, kommen, gehen, geben …', 'أفعال قويّة شائعة', 'Ich **wüsste** gern mehr.', 'أودّ أن أعرف أكثر.', '📚', 'eigene Form häufig'],
    ['Formen = Präteritum', 'نفس صيغة الماضي', 'Wenn ich mehr **verdiente** … ← besser: **verdienen würde**', 'لو كسبت أكثر …', '⚠️', 'schwache Verben ← würde'],
    ['Passiv', 'المجهول', 'Das **würde** sofort **erledigt**.', 'كان ذلك سيُنجز فورًا.', '🔄', 'würde + Partizip II']
  ],
  praepHinweis: 'الأفعال الضعيفة (machen، kaufen …) صيغتها الخاصة مثل Präteritum تمامًا، لذلك نستخدم معها würde دائمًا حتى يكون المعنى واضحًا.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Form passt?', ar: 'اختر صيغة Konjunktiv II الصحيحة', niveau: 'B2', items: [
      { s: 'Wenn ich Zeit ___, käme ich mit.', o: ['hätte', 'habe', 'hatte'], a: 0, w: 'haben ← hätte.' },
      { s: 'Das ___ wirklich schön!', o: ['wäre', 'war', 'würde'], a: 0, w: 'sein ← wäre.' },
      { s: '___ Sie mir bitte den Weg zeigen?', o: ['Könnten', 'Konnten', 'Können'], a: 0, w: 'höflich ← könnten (mit Umlaut).' },
      { s: 'Ich ___ gern eine Weltreise machen.', o: ['würde', 'wurde', 'werde'], a: 0, w: 'würde + Infinitiv.' },
      { s: 'Du ___ weniger Zucker essen.', o: ['solltest', 'söllest', 'sollst'], a: 0, w: 'sollen ← sollte (ohne Umlaut).' },
      { s: 'Wenn er doch nur ___!', o: ['käme', 'kam', 'kommte'], a: 0, w: 'kam + Umlaut + e ← käme.' },
      { s: 'Ich ___ gern, wie spät es ist.', o: ['wüsste', 'wusste', 'wisste'], a: 0, w: 'wusste ← wüsste.' },
      { s: 'Ohne dich ___ es keine Party.', o: ['gäbe', 'gab', 'gebe'], a: 0, w: 'gab ← gäbe.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Bilde Konjunktiv II', ar: 'اكتب صيغة Konjunktiv II', niveau: 'B2', items: [
      { s: 'Ich ___ gern ein Glas Wasser. (haben)', a: ['hätte'], w: 'haben ← hätte.' },
      { s: 'Es ___ besser, wenn du früher kommst. (sein)', a: ['wäre'], w: 'sein ← wäre.' },
      { s: '___ du mir kurz helfen? (können)', a: ['Könntest', 'könntest'], w: 'du ← könntest.' },
      { s: 'Wir ___ gern mehr reisen. (werden)', a: ['würden'], w: 'wir ← würden.' },
      { s: 'Ihr ___ mehr Sport machen. (sollen)', a: ['solltet'], w: 'ihr ← solltet.' },
      { s: 'Ich ___ noch zwei Tage. (brauchen, eigene Form)', a: ['bräuchte'], w: 'brauchte ← bräuchte.' },
      { s: 'Wenn ich du ___, bliebe ich hier. (sein)', a: ['wäre'], w: 'ich ← wäre.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'würde oder eigene Form?', ar: 'صنّف: الأفضل würde أم الصيغة الخاصة؟', niveau: 'B2',
      gruppen: ['meist würde + Infinitiv', 'meist eigene Form'], items: [
      { s: '*machen*', a: 0, w: 'schwaches Verb ← würde machen.' },
      { s: '*kaufen*', a: 0, w: 'schwaches Verb ← würde kaufen.' },
      { s: '*arbeiten*', a: 0, w: 'würde arbeiten.' },
      { s: '*spielen*', a: 0, w: 'würde spielen.' },
      { s: '*haben*', a: 1, w: 'hätte.' },
      { s: '*sein*', a: 1, w: 'wäre.' },
      { s: '*können*', a: 1, w: 'könnte.' },
      { s: '*wissen*', a: 1, w: 'wüsste.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde höfliche Sätze', ar: 'رتّب الجمل', niveau: 'B2', items: [
      { w: ['Könnten', 'Sie', 'das', 'Fenster', 'schließen'], p: '?', alt: [], ar: 'هل يمكن أن تغلق النافذة؟', g: 'Könnten am Anfang, Infinitiv am Ende.' },
      { w: ['Ich', 'würde', 'gern', 'mit', 'Ihnen', 'sprechen'], p: '.', alt: [['Gern', 'würde', 'ich', 'mit', 'Ihnen', 'sprechen']], ar: 'أودّ أن أتحدّث معك.', g: 'würde … sprechen.' },
      { w: ['Hätten', 'Sie', 'morgen', 'Zeit'], p: '?', alt: [], ar: 'هل عندك وقت غدًا؟', g: 'Hätten am Anfang.' },
      { w: ['Es', 'wäre', 'schön', 'dich', 'zu', 'sehen'], p: '.', alt: [], ar: 'سيكون جميلًا أن أراك.', g: 'Es wäre schön, … zu sehen.' },
      { w: ['Das', 'Problem', 'müsste', 'schnell', 'gelöst', 'werden'], p: '.', alt: [['Schnell', 'müsste', 'das', 'Problem', 'gelöst', 'werden']], ar: 'يجب أن تُحلّ المشكلة بسرعة.', g: 'Passiv: gelöst werden.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الصيغة الخطأ', niveau: 'B2', items: [
      { s: 'Wenn ich mehr Geld hatte, würde ich ein Auto kaufen.', f: 4, k: 'hätte', w: 'Konjunktiv II ← hätte.' },
      { s: 'Konnten Sie mir bitte das Salz geben?', f: 0, k: 'Könnten', w: 'höflich ← Könnten mit Umlaut.' },
      { s: 'Du söllest mehr Wasser trinken.', f: 1, k: 'solltest', w: 'sollen ← solltest (ohne Umlaut).' },
      { s: 'Ich würde gern nach Deutschland fahre, wenn ich Zeit hätte.', f: 5, k: 'fahren', w: 'würde + Infinitiv.' },
      { s: 'Das war wirklich nett, wenn du mitkommst.', f: 1, k: 'wäre', w: 'irreal ← wäre.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Mein Traumhaus', ar: 'بيت أحلامي', niveau: 'B2', stimme: 'w',
      saetze: [
        'Wenn ich genug Geld **hätte**, **würde** ich ein Haus am Meer **kaufen**.',
        'Das Haus **hätte** einen großen Garten mit Palmen.',
        'Meine Eltern **könnten** bei mir wohnen, und wir **wären** immer zusammen.',
        'Es **gäbe** viel Platz für Gäste.',
        'Aber ehrlich gesagt **wüsste** ich nicht, wer den Garten pflegen **würde**.'
      ],
      fragen: [
        { s: 'Wo wäre das Traumhaus?', o: ['am Meer', 'in der Stadt', 'in den Bergen'], a: 0, w: 'ein Haus am Meer.' },
        { s: 'Was hätte das Haus?', o: ['einen großen Garten', 'einen Pool', 'zwei Garagen'], a: 0, w: 'einen großen Garten mit Palmen.' },
        { s: 'Wer könnte bei ihr wohnen?', o: ['ihre Eltern', 'ihre Freundinnen', 'niemand'], a: 0, w: 'Meine Eltern könnten bei mir wohnen.' },
        { s: 'Was weiß sie nicht?', o: ['wer den Garten pflegen würde', 'wie viel das Haus kostet', 'wo sie arbeiten würde'], a: 0, w: 'wer den Garten pflegen würde.' }
      ] },
    { id: 'h2', titel: 'Im Hotel', ar: 'في الفندق', niveau: 'B2', stimme: 'm',
      saetze: [
        'Guten Abend, ich **hätte** gern ein Zimmer für zwei Nächte.',
        '**Wäre** es möglich, ein Zimmer mit Blick auf den Nil zu bekommen?',
        '**Könnten** Sie mir außerdem ein Taxi für morgen früh bestellen?',
        '**Würden** Sie mich bitte um sechs Uhr wecken?',
        'Und ich **bräuchte** noch ein zweites Kopfkissen.'
      ],
      fragen: [
        { s: 'Wie lange bleibt der Gast?', o: ['zwei Nächte', 'eine Woche', 'eine Nacht'], a: 0, w: 'für zwei Nächte.' },
        { s: 'Was für ein Zimmer möchte er?', o: ['mit Blick auf den Nil', 'mit Balkon', 'ein ruhiges Zimmer zum Hof'], a: 0, w: 'mit Blick auf den Nil.' },
        { s: 'Wann soll er geweckt werden?', o: ['um sechs Uhr', 'um sieben Uhr', 'um acht Uhr'], a: 0, w: 'um sechs Uhr.' },
        { s: 'Was braucht er noch?', o: ['ein zweites Kopfkissen', 'ein Handtuch', 'einen Föhn'], a: 0, w: 'ein zweites Kopfkissen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich ___ gern mehr Freizeit.', o: ['hätte', 'hatte', 'habe'], a: 0, w: 'haben ← hätte.' },
    { typ: 'mc', s: 'Das ___ super!', o: ['wäre', 'war', 'würde'], a: 0, w: 'sein ← wäre.' },
    { typ: 'mc', s: '___ Sie das bitte buchstabieren?', o: ['Könnten', 'Konnten', 'Kannten'], a: 0, w: 'können ← könnten.' },
    { typ: 'mc', s: 'Ich ___ gern einen Kaffee trinken.', o: ['würde', 'wurde', 'werde'], a: 0, w: 'würde + Infinitiv.' },
    { typ: 'mc', s: 'Du ___ dich mehr ausruhen.', o: ['solltest', 'söllest', 'soll'], a: 0, w: 'sollte ohne Umlaut.' },
    { typ: 'mc', s: 'Welche Form ist Konjunktiv II von „kommen“?', o: ['käme', 'kam', 'kommt'], a: 0, w: 'kam + Umlaut + e.' },
    { typ: 'mc', s: 'Welche Form ist Konjunktiv II von „wissen“?', o: ['wüsste', 'wusste', 'weiß'], a: 0, w: 'wusste ← wüsste.' },
    { typ: 'mc', s: 'Für „kaufen“ benutzt man meistens …', o: ['würde kaufen', 'käufte', 'kaufe'], a: 0, w: 'schwaches Verb ← würde.' },
    { typ: 'mc', s: 'Wir ___ eigentlich schon gehen.', o: ['müssten', 'mussten', 'müssen'], a: 0, w: 'müssen ← müssten.' },
    { typ: 'mc', s: 'Ohne Regen ___ es keine Ernte.', o: ['gäbe', 'gab', 'gebt'], a: 0, w: 'geben ← gäbe.' },
    { typ: 'mc', s: 'Die Brücke müsste dringend ___.', o: ['repariert werden', 'reparieren werden', 'repariert würde'], a: 0, w: 'Passiv mit Modalverb.' },
    { typ: 'mc', s: 'Das ___ kein Problem sein.', o: ['dürfte', 'durfte', 'darfte'], a: 0, w: 'dürfen ← dürfte.' },
    { typ: 'luecke', s: 'Wenn ich reich ___, würde ich viel reisen. (sein)', a: ['wäre'], w: 'sein ← wäre.' },
    { typ: 'luecke', s: 'Ich ___ gern eine Frage. (haben)', a: ['hätte'], w: 'haben ← hätte.' },
    { typ: 'luecke', s: 'Ihr ___ mich ruhig öfter besuchen. (können)', a: ['könntet'], w: 'ihr ← könntet.' },
    { typ: 'luecke', s: 'Er ___ gern Pilot werden. (werden, würde)', a: ['würde'], w: 'er ← würde.' },
    { typ: 'luecke', s: 'Ich ___ nicht, was ich sagen soll. (wissen)', a: ['wüsste'], w: 'wissen ← wüsste.' },
    { typ: 'luecke', s: 'Wenn sie doch nur früher ___! (kommen)', a: ['käme'], w: 'kommen ← käme.' },
    { typ: 'luecke', s: 'Du ___ öfter zum Zahnarzt gehen. (sollen)', a: ['solltest'], w: 'du ← solltest.' },
    { typ: 'luecke', s: 'Wir ___ noch etwas Zeit. (brauchen, eigene Form)', a: ['bräuchten'], w: 'wir ← bräuchten.' }
  ]
};
