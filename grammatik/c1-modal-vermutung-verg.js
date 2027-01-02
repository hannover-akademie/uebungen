/* Grammatiktrainer – Modul Modalverben: Vermutungen über die Vergangenheit (C1)
   müssen / dürfte / können / könnte / mag / kann nicht + Partizip II + haben/sein (Infinitiv Perfekt); Sicherheitsgrade;
   sollen / wollen + Infinitiv Perfekt (fremde / eigene Behauptung); werden + Infinitiv Perfekt; Abgrenzung zu objektivem Gebrauch (hat … müssen) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['c1-modal-vermutung-verg'] = {
  id: 'c1-modal-vermutung-verg', titel: 'Modalverben: Vermutungen über die Vergangenheit', ar: 'أفعال الكيفية: التخمين عن الماضي', niveau: 'C1',
  intro: 'عندما نخمّن شيئًا حدث في الماضي نستخدم فعل الكيفية في المضارع + مصدر الماضي (Partizip II + haben / sein): Er muss den Zug verpasst haben = لا بدّ أنّه فاتَه القطار. درجة اليقين تختلف حسب الفعل: muss (متأكّد تقريبًا) ← dürfte (غالبًا) ← kann / könnte (ممكن) ← kann nicht (مستحيل). ومع sollen وwollen ننقل كلام الآخرين أو ادّعاء الشخص نفسه.',
  tabVerben: ['🔍', 'الأفعال'],
  tabPraep: ['📊', 'درجة اليقين'],
  verbenTitel: 'Modalverb + Infinitiv Perfekt',
  verbenAr: 'فعل الكيفية + مصدر الماضي',
  verbenText: 'العمود الثالث: المعنى ودرجة اليقين.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Wie sicher bin ich?',
  praepAr: 'ما درجة يقيني؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه: هل المتكلّم متأكّد أم يخمّن أم ينقل كلام غيره؟ ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Die Form', ar: 'التركيب', svg: '',
      text: 'فعل الكيفية يأتي في المضارع (أو في Konjunktiv II: dürfte، könnte)، وفي آخر الجملة Partizip II + haben أو sein (Infinitiv Perfekt). في الجملة الفرعية يأتي فعل الكيفية في النهاية.',
      bsp: [['Er **muss** den Zug **verpasst haben**.', 'لا بدّ أنّه فاتَه القطار.'],
            ['Sie **könnte** schon **abgereist sein**.', 'ربّما سافرت بالفعل.'],
            ['Ich glaube, dass er krank **gewesen sein muss**.', 'أظنّ أنّه لا بدّ كان مريضًا.']] },
    { titel: 'Sehr sicher: muss / kann nicht', ar: 'يقين كبير: muss وkann nicht', svg: '',
      text: 'muss + Infinitiv Perfekt: أنا شبه متأكّد (لا بدّ أنّ …). kann nicht / können nicht: أنا شبه متأكّد أنّ ذلك لم يحدث (مستحيل أن …).',
      bsp: [['Das Licht ist aus. Sie **muss** schon **gegangen sein**.', 'النور مطفأ. لا بدّ أنّها ذهبت.'],
            ['Er **kann** das **nicht gesagt haben**. Er war gar nicht da.', 'مستحيل أن يكون قال ذلك. لم يكن هناك أصلًا.']] },
    { titel: 'Wahrscheinlich: dürfte / wird', ar: 'على الأرجح: dürfte وwird', svg: '',
      text: 'dürfte + Infinitiv Perfekt: على الأرجح (حوالي 75٪). werden + Infinitiv Perfekt: تخمين أيضًا، غالبًا مع wohl: Er wird wohl eingeschlafen sein.',
      bsp: [['Der Brief **dürfte** gestern **angekommen sein**.', 'الرسالة على الأرجح وصلت أمس.'],
            ['Sie **wird** den Termin wohl **vergessen haben**.', 'على الأغلب نسيت الموعد.']] },
    { titel: 'Möglich: kann / könnte / mag', ar: 'ممكن: kann وkönnte وmag', svg: '',
      text: 'kann + Infinitiv Perfekt: ممكن. könnte: ممكن لكنّي لست متأكّدًا (أضعف). mag + Infinitiv Perfekt: يُستخدم بمعنى «قد يكون … لكنّ …» ويأتي غالبًا مع aber.',
      bsp: [['Er **kann** sich **verfahren haben**.', 'ممكن أنّه ضلّ الطريق.'],
            ['Das **könnte** ein Missverständnis **gewesen sein**.', 'ربّما كان ذلك سوء فهم.'],
            ['Er **mag** recht **gehabt haben**, aber sein Ton war unhöflich.', 'قد يكون على حقّ، لكنّ أسلوبه كان غير مهذّب.']] },
    { titel: 'sollen und wollen', ar: 'sollen وwollen', svg: '',
      text: 'soll + Infinitiv Perfekt: يُقال إنّ … (كلام الآخرين، خبر غير مؤكّد). will + Infinitiv Perfekt: يدّعي هو نفسه أنّه … (لكنّ المتكلّم يشكّ). انتبه: Er hat gehen müssen = كان مضطرًّا (معنى موضوعي)، وEr muss gegangen sein = لا بدّ أنّه ذهب (تخمين).',
      bsp: [['Der Täter **soll** durch das Fenster **geflohen sein**.', 'يُقال إنّ الجاني هرب من النافذة.'],
            ['Er **will** nichts **gesehen haben**.', 'يدّعي أنّه لم يرَ شيئًا.'],
            ['objektiv: Er **hat** früher **gehen müssen**. – Vermutung: Er **muss** früher **gegangen sein**.', 'كان مضطرًّا إلى الذهاب مبكّرًا. – لا بدّ أنّه ذهب مبكّرًا.']] }
  ],

  tabellen: [
    { titel: 'Sicherheitsgrade', ar: 'درجات اليقين',
      kopf: ['Modalverb', 'Sicherheit', 'Beispiel'],
      zeilen: [['muss', 'fast sicher (ca. 90 %)', 'Er muss es gewusst haben.'], ['dürfte', 'wahrscheinlich (ca. 75 %)', 'Er dürfte es gewusst haben.'], ['wird (wohl)', 'Vermutung', 'Er wird es wohl gewusst haben.'], ['kann', 'möglich (ca. 50 %)', 'Er kann es gewusst haben.'], ['könnte', 'vielleicht (unter 50 %)', 'Er könnte es gewusst haben.'], ['kann nicht', 'fast sicher nicht', 'Er kann es nicht gewusst haben.']] },
    { titel: 'Vermutung oder objektiv?', ar: 'تخمين أم معنى موضوعي؟',
      kopf: ['Satz', 'Bedeutung'],
      zeilen: [['Er muss lange gearbeitet haben.', 'Vermutung: لا بدّ أنّه عمل طويلًا'], ['Er hat lange arbeiten müssen.', 'objektiv: كان مضطرًّا إلى العمل طويلًا'], ['Sie kann das gesagt haben.', 'Vermutung: ممكن أنّها قالت ذلك'], ['Sie hat das sagen können.', 'objektiv: كانت قادرة على قول ذلك'], ['Er soll reich gewesen sein.', 'Gerücht: يُقال إنّه كان غنيًّا'], ['Er will reich gewesen sein.', 'Behauptung: يدّعي أنّه كان غنيًّا']] }
  ],

  // [Form, Arabisch, Bedeutung, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['muss + Infinitiv', 'لا بدّ أنّ (الآن)', 'Vermutung Gegenwart', 'Er **muss** sehr müde **sein**.', 'لا بدّ أنّه متعب جدًّا.'],
      ['kann + Infinitiv', 'ممكن أن (الآن)', 'Möglichkeit Gegenwart', 'Das **kann** stimmen.', 'ممكن أن يكون هذا صحيحًا.'],
      ['vielleicht', 'ربّما', 'Adverb', 'Er hat den Bus **vielleicht** verpasst.', 'ربّما فاتَه الأتوبيس.'],
      ['wahrscheinlich', 'على الأرجح', 'Adverb', 'Sie ist **wahrscheinlich** schon zu Hause.', 'على الأرجح هي في البيت الآن.'],
      ['bestimmt', 'بالتأكيد', 'Adverb', 'Er hat das **bestimmt** gewusst.', 'بالتأكيد كان يعرف ذلك.'],
      ['sicher', 'أكيد', 'Adverb', 'Das war **sicher** ein Fehler.', 'أكيد كان ذلك خطأً.']
    ],
    b2: [
      ['muss … haben / sein', 'لا بدّ أنّه …', 'fast sicher', 'Sie **muss** die Nachricht **gelesen haben**.', 'لا بدّ أنّها قرأت الرسالة.'],
      ['dürfte … haben / sein', 'على الأرجح …', 'wahrscheinlich', 'Das Paket **dürfte** schon **angekommen sein**.', 'على الأرجح وصل الطرد بالفعل.'],
      ['kann … haben / sein', 'ممكن أنّه …', 'möglich', 'Er **kann** sich **geirrt haben**.', 'ممكن أنّه أخطأ.'],
      ['könnte … haben / sein', 'ربّما …', 'eher unsicher', 'Der Schlüssel **könnte** im Auto **geblieben sein**.', 'ربّما بقي المفتاح في السيارة.'],
      ['kann nicht … haben / sein', 'مستحيل أنّه …', 'fast sicher nicht', 'Sie **kann** das Geld **nicht genommen haben**.', 'مستحيل أن تكون أخذت المال.'],
      ['wird wohl … haben / sein', 'على الأغلب …', 'Vermutung', 'Er **wird** wohl im Stau **gestanden haben**.', 'على الأغلب كان واقفًا في الزحام.'],
      ['soll … haben / sein', 'يُقال إنّه …', 'fremde Aussage', 'Der Sänger **soll** in Kairo **geboren sein**.', 'يُقال إنّ المغنّي وُلد في القاهرة.'],
      ['will … haben / sein', 'يدّعي أنّه …', 'eigene Behauptung', 'Der Zeuge **will** den Unfall **gesehen haben**.', 'يدّعي الشاهد أنّه رأى الحادث.']
    ]
  },

  // [Modalverb, Arabisch, Beispiel, Beispiel AR, Symbol, Sicherheit]
  praep: [
    ['muss', 'لا بدّ', 'Er muss es vergessen haben.', 'لا بدّ أنّه نسي ذلك.', '🟢', 'fast sicher'],
    ['dürfte', 'على الأرجح', 'Er dürfte es vergessen haben.', 'على الأرجح نسي ذلك.', '🟢', 'wahrscheinlich'],
    ['kann', 'ممكن', 'Er kann es vergessen haben.', 'ممكن أنّه نسي ذلك.', '🟡', 'möglich'],
    ['könnte', 'ربّما', 'Er könnte es vergessen haben.', 'ربّما نسي ذلك.', '🟠', 'eher unsicher'],
    ['kann nicht', 'مستحيل', 'Er kann es nicht vergessen haben.', 'مستحيل أن يكون نسي ذلك.', '🔴', 'fast sicher nicht'],
    ['soll / will', 'يُقال / يدّعي', 'Er soll / will es vergessen haben.', 'يُقال إنّه / يدّعي أنّه نسي ذلك.', '💬', 'Aussage, nicht Vermutung']
  ],
  praepHinweis: 'لا نستخدم mögen بمعنى التخمين القوي؛ mag … haben معناه «قد يكون صحيحًا، لكن …». وانتبه إلى haben أو sein حسب الفعل: Er muss gegangen sein (gehen → sein)، Er muss gearbeitet haben (arbeiten → haben).',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Form passt?', ar: 'أيّ صيغة مناسبة؟', niveau: 'C1', items: [
      { s: 'Die Tür ist offen. Jemand ___ hier gewesen sein.', o: ['muss', 'hat', 'wird'], a: 0, w: 'fast sicher: muss … gewesen sein.' },
      { s: 'Er ist nicht da. Er ___ den Zug verpasst haben.', o: ['könnte', 'hätte', 'wollte'], a: 0, w: 'Möglichkeit: könnte … verpasst haben.' },
      { s: 'Sie muss schon nach Hause ___.', o: ['gegangen sein', 'gegangen haben', 'gehen haben'], a: 0, w: 'gehen → sein: gegangen sein.' },
      { s: 'Der Brief dürfte gestern ___.', o: ['angekommen sein', 'angekommen haben', 'ankommen sein'], a: 0, w: 'ankommen → sein.' },
      { s: 'Das ___ er nicht gesagt haben – er war im Urlaub.', o: ['kann', 'muss', 'soll'], a: 0, w: 'unmöglich: kann nicht.' },
      { s: 'Er ___ den Täter gesehen haben, sagt er. Aber niemand glaubt ihm.', o: ['will', 'soll', 'muss'], a: 0, w: 'eigene Behauptung: will.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Was bedeutet der Satz?', ar: 'ماذا تعني الجملة؟', niveau: 'C1', items: [
      { s: 'Er soll sehr reich gewesen sein.', o: ['Man sagt, dass er sehr reich war.', 'Er sagt, dass er reich war.', 'Er musste reich sein.'], a: 0, w: 'sollen = fremde Aussage.' },
      { s: 'Sie will die Prüfung bestanden haben.', o: ['Sie behauptet, dass sie bestanden hat.', 'Sie möchte bestehen.', 'Man sagt, dass sie bestanden hat.'], a: 0, w: 'wollen = eigene Behauptung.' },
      { s: 'Er muss krank gewesen sein.', o: ['Ich bin fast sicher, dass er krank war.', 'Er war gezwungen, krank zu sein.', 'Vielleicht war er krank.'], a: 0, w: 'muss = fast sicher.' },
      { s: 'Er hat zum Arzt gehen müssen.', o: ['Er war gezwungen, zum Arzt zu gehen.', 'Vielleicht war er beim Arzt.', 'Man sagt, er war beim Arzt.'], a: 0, w: 'objektiv: Notwendigkeit.' },
      { s: 'Das dürfte ein Fehler gewesen sein.', o: ['Das war wahrscheinlich ein Fehler.', 'Das war sicher kein Fehler.', 'Das war erlaubt.'], a: 0, w: 'dürfte = wahrscheinlich.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze haben oder sein', ar: 'أكمل بـ haben أو sein', niveau: 'C1', items: [
      { s: 'Er muss den Schlüssel verloren ___.', a: ['haben'], w: 'verlieren → haben.' },
      { s: 'Sie könnte schon eingeschlafen ___.', a: ['sein'], w: 'einschlafen → sein.' },
      { s: 'Das Kind dürfte hingefallen ___.', a: ['sein'], w: 'hinfallen → sein.' },
      { s: 'Der Chef soll die Firma verkauft ___.', a: ['haben'], w: 'verkaufen → haben.' },
      { s: 'Sie kann das nicht gewusst ___.', a: ['haben'], w: 'wissen → haben.' },
      { s: 'Er will um 8 Uhr zu Hause gewesen ___.', a: ['sein'], w: 'sein → sein.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'C1', items: [
      { w: ['Er', 'muss', 'den', 'Bus', 'verpasst', 'haben'], p: '.', alt: [], ar: 'لا بدّ أنّه فاتَه الأتوبيس.', g: 'muss + Partizip II + haben.' },
      { w: ['Sie', 'dürfte', 'schon', 'angekommen', 'sein'], p: '.', alt: [], ar: 'على الأرجح وصلت بالفعل.', g: 'dürfte + Partizip II + sein.' },
      { w: ['Der', 'Dieb', 'soll', 'durch', 'das', 'Fenster', 'geflohen', 'sein'], p: '.', alt: [], ar: 'يُقال إنّ اللصّ هرب من النافذة.', g: 'soll = man sagt.' },
      { w: ['Ich', 'glaube,', 'dass', 'er', 'krank', 'gewesen', 'sein', 'muss'], p: '.', alt: [], ar: 'أظنّ أنّه لا بدّ كان مريضًا.', g: 'Nebensatz: Modalverb am Ende.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'أين الخطأ؟', niveau: 'C1', items: [
      { s: 'Er muss nach Hause gegangen haben.', f: 5, k: 'sein.', w: 'gehen → sein: gegangen sein.' },
      { s: 'Sie dürfte den Termin vergessen sein.', f: 5, k: 'haben.', w: 'vergessen → haben.' },
      { s: 'Er kann das nicht gesehen hat.', f: 5, k: 'haben.', w: 'Infinitiv: haben, nicht hat.' },
      { s: 'Der Zeuge will den Unfall sehen haben.', f: 5, k: 'gesehen', w: 'Partizip II: gesehen haben.' },
      { s: 'Er soll in Kairo geboren haben.', f: 5, k: 'sein.', w: 'geboren sein (Zustandspassiv).' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Wo ist Herr Braun?', ar: 'أين السيّد براون؟', niveau: 'C1', stimme: 'w',
      saetze: [
        'Herr Braun ist heute nicht zur Besprechung gekommen, und niemand weiß, warum.',
        'Sein Auto steht nicht auf dem Parkplatz, also muss er zu Hause geblieben sein.',
        'Er könnte auch im Stau gestanden haben, denn auf der Autobahn gab es einen Unfall.',
        'Vergessen kann er den Termin nicht haben, weil er ihn selbst vorgeschlagen hat.',
        'Seine Kollegin meint, er dürfte krank geworden sein, denn gestern hatte er schon Fieber.'
      ],
      fragen: [
        { s: 'Was vermutet man zuerst?', o: ['Er ist zu Hause geblieben.', 'Er ist im Urlaub.', 'Er ist im Büro.'], a: 0, w: 'muss zu Hause geblieben sein.' },
        { s: 'Welche andere Möglichkeit gibt es?', o: ['Er stand im Stau.', 'Er hat verschlafen.', 'Er hat gekündigt.'], a: 0, w: 'könnte im Stau gestanden haben.' },
        { s: 'Warum kann er den Termin nicht vergessen haben?', o: ['Er hat ihn selbst vorgeschlagen.', 'Er hat einen Kalender.', 'Die Kollegin hat ihn erinnert.'], a: 0, w: 'selbst vorgeschlagen.' },
        { s: 'Was hält die Kollegin für wahrscheinlich?', o: ['Er ist krank geworden.', 'Er ist umgezogen.', 'Er hat einen Unfall gehabt.'], a: 0, w: 'dürfte krank geworden sein.' }
      ] },
    { id: 'h2', titel: 'Eine Nachricht aus der Zeitung', ar: 'خبر من الجريدة', niveau: 'C1', stimme: 'm',
      saetze: [
        'In der Nacht zum Samstag sollen Unbekannte in ein Museum in der Innenstadt eingebrochen sein.',
        'Sie sollen drei wertvolle Bilder gestohlen haben.',
        'Ein Wachmann will gegen zwei Uhr ein Geräusch gehört haben, aber er hat niemanden gesehen.',
        'Die Polizei glaubt, dass die Täter das Gebäude gut gekannt haben müssen.',
        'Die Bilder dürften inzwischen ins Ausland gebracht worden sein.'
      ],
      fragen: [
        { s: 'Was ist im Museum passiert?', o: ['Man sagt, dass eingebrochen wurde.', 'Es gab ein Feuer.', 'Es wurde renoviert.'], a: 0, w: 'sollen eingebrochen sein.' },
        { s: 'Was behauptet der Wachmann?', o: ['Er hat ein Geräusch gehört.', 'Er hat die Täter gesehen.', 'Er hat geschlafen.'], a: 0, w: 'will gehört haben.' },
        { s: 'Was vermutet die Polizei?', o: ['Die Täter kannten das Gebäude gut.', 'Die Täter waren Touristen.', 'Die Täter sind noch im Museum.'], a: 0, w: 'müssen gekannt haben.' },
        { s: 'Wo sind die Bilder wahrscheinlich jetzt?', o: ['im Ausland', 'bei der Polizei', 'im Museum'], a: 0, w: 'dürften ins Ausland gebracht worden sein.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Es ist nass. Es ___ geregnet haben.', o: ['muss', 'hat', 'will'], a: 0, w: 'fast sicher.' },
    { typ: 'mc', s: 'Er muss sehr früh ___ sein.', o: ['aufgestanden', 'aufstehen', 'aufgestehen'], a: 0, w: 'Partizip II.' },
    { typ: 'mc', s: 'Sie dürfte die E-Mail gelesen ___.', o: ['haben', 'sein', 'hat'], a: 0, w: 'lesen → haben.' },
    { typ: 'mc', s: 'Er ___ den Fehler nicht gemacht haben. Er war krank.', o: ['kann', 'muss', 'will'], a: 0, w: 'unmöglich.' },
    { typ: 'mc', s: '„Man sagt, dass er im Gefängnis war.“ =', o: ['Er soll im Gefängnis gewesen sein.', 'Er will im Gefängnis gewesen sein.', 'Er muss im Gefängnis sein.'], a: 0, w: 'sollen.' },
    { typ: 'mc', s: '„Er behauptet, dass er unschuldig ist.“ =', o: ['Er will unschuldig sein.', 'Er soll unschuldig sein.', 'Er dürfte unschuldig sein.'], a: 0, w: 'wollen.' },
    { typ: 'mc', s: 'Welcher Satz ist eine Vermutung?', o: ['Er muss lange gewartet haben.', 'Er hat lange warten müssen.', 'Er musste lange warten.'], a: 0, w: 'muss + Infinitiv Perfekt.' },
    { typ: 'mc', s: 'Was ist am unsichersten?', o: ['Er könnte es gewusst haben.', 'Er muss es gewusst haben.', 'Er dürfte es gewusst haben.'], a: 0, w: 'könnte.' },
    { typ: 'mc', s: 'Sie wird wohl den Bus ___ haben.', o: ['genommen', 'nehmen', 'nahm'], a: 0, w: 'werden + Infinitiv Perfekt.' },
    { typ: 'mc', s: 'Er mag recht gehabt haben, ___ er war unfreundlich.', o: ['aber', 'weil', 'dass'], a: 0, w: 'mag … aber.' },
    { typ: 'mc', s: 'Ich denke, dass er sich verfahren ___.', o: ['haben muss', 'muss haben', 'hat müssen'], a: 0, w: 'Nebensatz.' },
    { typ: 'mc', s: 'Der Täter soll ins Ausland ___ sein.', o: ['geflohen', 'fliehen', 'floh'], a: 0, w: 'Partizip II + sein.' },
    { typ: 'luecke', s: 'Er muss eingeschlafen ___. (haben/sein)', a: ['sein'], w: 'einschlafen → sein.' },
    { typ: 'luecke', s: 'Sie könnte den Schlüssel vergessen ___. (haben/sein)', a: ['haben'], w: 'vergessen → haben.' },
    { typ: 'luecke', s: 'Das Paket dürfte schon angekommen ___. (haben/sein)', a: ['sein'], w: 'ankommen → sein.' },
    { typ: 'luecke', s: 'Der Politiker soll Geld genommen ___. (haben/sein)', a: ['haben'], w: 'nehmen → haben.' },
    { typ: 'luecke', s: 'Er ___ nichts gehört haben, sagt er. (Behauptung)', a: ['will'], w: 'wollen.' },
    { typ: 'luecke', s: 'Die Sängerin ___ in Alexandria geboren sein, sagt man.', a: ['soll'], w: 'sollen.' },
    { typ: 'luecke', s: 'Es ist unmöglich: Er ___ das nicht getan haben.', a: ['kann'], w: 'kann nicht.' },
    { typ: 'luecke', s: 'Fast sicher: Sie ___ den Zug verpasst haben.', a: ['muss'], w: 'muss.' }
  ]
};
