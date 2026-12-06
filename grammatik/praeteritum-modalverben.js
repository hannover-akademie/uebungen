/* Grammatiktrainer – Modul Präteritum der Modalverben (A2, Einheit 27)
   konnte, musste, durfte, wollte, sollte, mochte; möchte → wollte; Satzklammer; Nebensatz; Perfekt (B1) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['praeteritum-modalverben'] = {
  id: 'praeteritum-modalverben', titel: 'Präteritum: Modalverben', ar: 'الماضي البسيط للأفعال الناقصة', niveau: 'A2–B1',
  intro: 'عندما نتكلّم عن الماضي مع الأفعال الناقصة (können، müssen، dürfen، wollen، sollen، mögen) نستخدم Präteritum وليس Perfekt، حتى في الكلام اليومي. القاعدة سهلة: نحذف علامة Umlaut ونضيف te. مثل: Ich konnte gestern nicht kommen.',
  tabVerben: ['🕰️', 'الأفعال'],
  tabPraep: ['🎯', 'المعاني'],
  verbenTitel: 'Modalverben im Präteritum',
  verbenAr: 'الأفعال الناقصة وأفعال مشابهة في الماضي',
  verbenText: 'في العمود الثالث صيغة Präteritum مع ich و er.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Was bedeuten die Modalverben in der Vergangenheit?',
  praepAr: 'معاني الأفعال الناقصة في الماضي',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. الأفعال الناقصة في Präteritum بخط عريض. ثم أجب عن الأسئلة. يمكنك إخفاء النص لتتدرّب على الفهم بالسمع فقط.',

  erklaerung: [
    { titel: 'Die Formen', ar: 'الصيغ: بدون Umlaut + te', svg: 'modal-praet',
      text: 'نأخذ جذر الفعل، ونحذف علامة Umlaut إن وُجدت، ثم نضيف te. وللفعل mögen صيغة خاصة: mochte. والنهايات في الصف الثاني من الرسم.',
      bsp: [['können → ich **konnte**', 'يستطيع ← استطعت'],
            ['müssen → ich **musste**', 'يجب ← كان عليّ'],
            ['dürfen → ich **durfte**', 'يُسمح ← كان مسموحًا لي']] },
    { titel: 'ich = er/sie/es', ar: 'ich و er بنفس الصيغة', svg: '',
      text: 'في Präteritum تكون صيغة ich هي نفس صيغة er، sie، es، بدون أي نهاية إضافية. ولا نضيف t مع er.',
      bsp: [['**Ich konnte** gut schwimmen. – **Er konnte** gut schwimmen.', 'كنت أجيد السباحة. – كان يجيد السباحة.'],
            ['**Ich wollte** dich anrufen. – **Sie wollte** dich anrufen.', 'أردت أن أتصل بك. – أرادت أن تتصل بك.'],
            ['**Du musstest** warten. – **Ihr musstet** warten.', 'كان عليك أن تنتظر. – كان عليكم أن تنتظروا.']] },
    { titel: 'Präteritum statt Perfekt', ar: 'لماذا Präteritum؟', svg: '',
      text: 'مع أغلب الأفعال نستخدم Perfekt في الكلام. لكن مع الأفعال الناقصة و sein و haben نستخدم Präteritum في الكلام والكتابة. لذلك نقول: Ich konnte nicht kommen، ونادرًا ما نقول: Ich habe nicht kommen können.',
      bsp: [['Ich **konnte** gestern nicht kommen.', 'لم أستطع أن آتي أمس.'],
            ['Wir **mussten** lange warten.', 'كان علينا أن ننتظر طويلًا.'],
            ['Ich **war** krank und **hatte** Fieber.', 'كنت مريضًا وكانت عندي حمّى.']] },
    { titel: 'Modalverb + Infinitiv', ar: 'الفعل الناقص + المصدر', svg: 'modal-klammer',
      text: 'كما في المضارع: الفعل الناقص في الموقع الثاني، والمصدر في آخر الجملة. وإذا كان الفعل منفصلًا يأتي المصدر كاملًا في الآخر.',
      bsp: [['Ich **musste** gestern lange **arbeiten**.', 'كان عليّ أن أعمل طويلًا أمس.'],
            ['**Konntest** du gut **schlafen**?', 'هل استطعت أن تنام جيدًا؟'],
            ['Wir **wollten** um acht **losfahren**.', 'أردنا أن ننطلق الساعة الثامنة.']] },
    { titel: 'möchten → wollten', ar: 'ماضي möchten هو wollte', svg: '',
      text: 'الفعل möchten ليس له Präteritum خاص. للتعبير عن رغبة في الماضي نستخدم wollte. وصيغة mochte تعني «كان يحب».',
      bsp: [['Heute **möchte** ich Tee. – Gestern **wollte** ich Kaffee.', 'اليوم أريد شايًا. – أمس أردت قهوة.'],
            ['Früher **mochte** ich keinen Fisch.', 'في الماضي لم أكن أحب السمك.'],
            ['Als Kind **wollte** sie Ärztin werden.', 'عندما كانت طفلة أرادت أن تصبح طبيبة.']] },
    { titel: 'Im Nebensatz', ar: 'في الجملة الفرعية', svg: '',
      text: 'في الجملة الفرعية بعد weil، dass، als يأتي الفعل الناقص في الآخر، بعد المصدر.',
      bsp: [['Ich war müde, weil ich früh **aufstehen musste**.', 'كنت متعبًا لأنه كان عليّ أن أستيقظ مبكرًا.'],
            ['Er hat gesagt, dass er nicht **kommen konnte**.', 'قال إنه لم يستطع أن يأتي.'],
            ['Als ich klein war, **durfte** ich nicht allein **rausgehen**.', 'عندما كنت صغيرًا لم يكن مسموحًا لي أن أخرج وحدي.']] },
    { titel: 'Nicht verwechseln!', ar: 'لا تخلط بين الصيغ', svg: '',
      text: 'الصيغ könnte، müsste، dürfte بعلامة Umlaut هي Konjunktiv II، وتعني «ربما» أو «لو». وفي الماضي نكتب بدون Umlaut: konnte، musste، durfte.',
      bsp: [['Gestern **konnte** ich nicht kommen.', 'أمس لم أستطع أن آتي. (ماضٍ)'],
            ['**Könnten** Sie mir helfen?', 'هل يمكنك أن تساعدني؟ (طلب مهذّب)'],
            ['Du **solltest** mehr schlafen.', 'ينبغي أن تنام أكثر. (نصيحة)']] },
    { titel: 'Perfekt der Modalverben (B1)', ar: 'Perfekt للأفعال الناقصة', svg: '',
      text: 'في B1 تقرأ أحيانًا Perfekt مع مصدرين: habe + المصدر + الفعل الناقص في صيغة المصدر. وإذا جاء الفعل الناقص وحده، نستخدم gekonnt، gemusst، gewollt.',
      bsp: [['Ich **habe** nicht **kommen können**.', 'لم أستطع أن آتي.'],
            ['Das **habe** ich nicht **gewollt**.', 'لم أكن أريد ذلك.'],
            ['Sie **hat** Deutsch sehr gut **gekonnt**.', 'كانت تجيد الألمانية جدًا.']] }
  ],

  tabellen: [
    { titel: 'Präteritum der Modalverben', ar: 'تصريف الأفعال الناقصة في الماضي',
      kopf: ['Person', 'können', 'müssen', 'dürfen', 'wollen', 'sollen', 'mögen'],
      zeilen: [['ich', 'konnte', 'musste', 'durfte', 'wollte', 'sollte', 'mochte'], ['du', 'konntest', 'musstest', 'durftest', 'wolltest', 'solltest', 'mochtest'], ['er / sie / es', 'konnte', 'musste', 'durfte', 'wollte', 'sollte', 'mochte'],
               ['wir', 'konnten', 'mussten', 'durften', 'wollten', 'sollten', 'mochten'], ['ihr', 'konntet', 'musstet', 'durftet', 'wolltet', 'solltet', 'mochtet'], ['sie / Sie', 'konnten', 'mussten', 'durften', 'wollten', 'sollten', 'mochten']] },
    { titel: 'Präsens – Präteritum', ar: 'المضارع والماضي',
      kopf: ['Präsens', 'Präteritum', 'بالعربية'],
      zeilen: [['Ich kann gut kochen.', 'Ich konnte gut kochen.', 'كنت أجيد الطبخ.'], ['Er muss arbeiten.', 'Er musste arbeiten.', 'كان عليه أن يعمل.'], ['Wir dürfen hier parken.', 'Wir durften hier parken.', 'كان مسموحًا لنا أن نركن هنا.'], ['Sie will reisen.', 'Sie wollte reisen.', 'أرادت أن تسافر.'],
               ['Du sollst anrufen.', 'Du solltest anrufen.', 'كان مطلوبًا منك أن تتصل.'], ['Ich mag Tee.', 'Ich mochte Tee.', 'كنت أحب الشاي.'], ['Ich möchte Tee.', 'Ich wollte Tee.', 'أردت شايًا.']] },
    { titel: 'Präteritum oder Konjunktiv II?', ar: 'الماضي أم Konjunktiv II؟',
      kopf: ['Präteritum (Vergangenheit)', 'Konjunktiv II (höflich / irreal)'],
      zeilen: [['ich konnte', 'ich könnte'], ['ich musste', 'ich müsste'], ['ich durfte', 'ich dürfte'], ['ich mochte', 'ich möchte'], ['ich wollte', 'ich wollte (gleich)'], ['ich sollte', 'ich sollte (gleich)']],
      hinweis: 'wollte و sollte لهما نفس الشكل في الحالتين، والمعنى يُفهم من السياق: gestern ← ماضٍ.' }
  ],

  // [Verb / Ausdruck, Arabisch, Präteritum, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['können', 'يستطيع', 'ich / er konnte', 'Ich **konnte** nicht schlafen.', 'لم أستطع أن أنام.'],
      ['müssen', 'يجب', 'ich / er musste', 'Er **musste** zum Arzt gehen.', 'كان عليه أن يذهب إلى الطبيب.'],
      ['dürfen', 'يُسمح له', 'ich / er durfte', 'Wir **durften** nicht rauchen.', 'لم يكن مسموحًا لنا أن ندخّن.'],
      ['wollen', 'يريد', 'ich / er wollte', 'Sie **wollte** Lehrerin werden.', 'أرادت أن تصبح مدرّسة.'],
      ['sollen', 'مطلوب منه', 'ich / er sollte', 'Ich **sollte** um acht da sein.', 'كان مطلوبًا مني أن أكون هناك الساعة الثامنة.'],
      ['mögen', 'يحب', 'ich / er mochte', 'Als Kind **mochte** ich keine Milch.', 'عندما كنت طفلًا لم أكن أحب الحليب.'],
      ['möchten', 'يريد (بلطف)', 'ich / er wollte', 'Ich **wollte** einen Kaffee bestellen.', 'أردت أن أطلب قهوة.']
    ],
    a2: [
      ['lange warten müssen', 'كان عليه أن ينتظر طويلًا', 'musste … warten', 'Beim Arzt **musste** ich lange **warten**.', 'عند الطبيب كان عليّ أن أنتظر طويلًا.'],
      ['nicht kommen können', 'لم يستطع أن يأتي', 'konnte … nicht kommen', 'Leider **konnte** ich nicht **kommen**.', 'للأسف لم أستطع أن آتي.'],
      ['länger aufbleiben dürfen', 'سُمح له أن يسهر', 'durfte … aufbleiben', 'Am Wochenende **durften** die Kinder länger **aufbleiben**.', 'في عطلة نهاية الأسبوع سُمح للأطفال أن يسهروا.'],
      ['anrufen wollen', 'أراد أن يتصل', 'wollte … anrufen', 'Ich **wollte** dich gestern **anrufen**.', 'أردت أن أتصل بك أمس.'],
      ['Bescheid sagen sollen', 'كان مطلوبًا منه أن يُبلغ', 'sollte … sagen', 'Du **solltest** mir doch Bescheid **sagen**!', 'كان المفروض أن تُبلغني!'],
      ['früh aufstehen müssen', 'اضطرّ أن يستيقظ مبكرًا', 'musste … aufstehen', 'Als Kind **musste** ich früh **aufstehen**.', 'عندما كنت طفلًا كان عليّ أن أستيقظ مبكرًا.'],
      ['gut Fußball spielen können', 'كان يجيد كرة القدم', 'konnte … spielen', 'Mein Bruder **konnte** gut Fußball **spielen**.', 'أخي كان يجيد كرة القدم.'],
      ['allein reisen dürfen', 'سُمح له أن يسافر وحده', 'durfte … reisen', 'Mit 18 **durfte** ich allein **reisen**.', 'في سنّ 18 سُمح لي أن أسافر وحدي.'],
      ['nicht mitkommen wollen', 'لم يُرد أن يأتي معهم', 'wollte … mitkommen', 'Er **wollte** nicht **mitkommen**.', 'لم يُرد أن يأتي معنا.'],
      ['das Formular ausfüllen sollen', 'كان مطلوبًا منه ملء الاستمارة', 'sollte … ausfüllen', 'Wir **sollten** das Formular **ausfüllen**.', 'كان مطلوبًا منا أن نملأ الاستمارة.']
    ],
    b1: [
      ['wissen', 'يعرف', 'ich / er wusste', 'Das **wusste** ich nicht.', 'لم أكن أعرف ذلك.'],
      ['brauchen … zu', 'لا يحتاج أن', 'ich / er brauchte', 'Du **brauchtest** nicht **zu** kommen.', 'لم تكن بحاجة إلى أن تأتي.'],
      ['lassen', 'يدع / يترك', 'ich / er ließ', 'Er **ließ** mich nicht schlafen.', 'لم يدعني أنام.'],
      ['Perfekt: kommen können', 'Perfekt بمصدرين', 'habe … kommen können', 'Ich **habe** nicht **kommen können**.', 'لم أستطع أن آتي.'],
      ['Perfekt: arbeiten müssen', 'Perfekt بمصدرين', 'habe … arbeiten müssen', 'Sie **hat** am Sonntag **arbeiten müssen**.', 'كان عليها أن تعمل يوم الأحد.'],
      ['Vollverb: gekonnt', 'كفعل كامل', 'habe … gekonnt', 'Die Aufgabe **habe** ich nicht **gekonnt**.', 'لم أستطع حلّ المسألة.'],
      ['Vollverb: gewollt', 'كفعل كامل', 'habe … gewollt', 'Das **habe** ich nicht **gewollt**.', 'لم أكن أريد ذلك.'],
      ['Vollverb: gemocht', 'كفعل كامل', 'habe … gemocht', 'Ich **habe** ihn sofort **gemocht**.', 'أحببته فورًا.'],
      ['Plusquamperfekt', 'الماضي الأسبق', 'hatte … gekonnt', 'Er **hatte** die Antwort nicht **gewusst**.', 'لم يكن يعرف الإجابة.']
    ]
  },

  // [Modalverb, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['konnte = Fähigkeit', 'كان يستطيع (قدرة)', 'Mit fünf Jahren **konnte** ich schon lesen.', 'في سنّ الخامسة كنت أستطيع القراءة.', '', ''],
    ['konnte = Möglichkeit', 'كان ممكنًا', 'Wegen des Streiks **konnten** wir nicht fliegen.', 'بسبب الإضراب لم نستطع أن نسافر.', '', ''],
    ['musste = Pflicht', 'كان عليه (اضطرار)', 'Ich **musste** eine Strafe bezahlen.', 'كان عليّ أن أدفع غرامة.', '', ''],
    ['musste nicht = nicht nötig', 'لم يكن ضروريًا', 'Wir **mussten** nicht warten.', 'لم يكن علينا أن ننتظر.', '', 'ليس منعًا!'],
    ['durfte = Erlaubnis', 'كان مسموحًا', 'Im Krankenhaus **durfte** ich sie besuchen.', 'في المستشفى سُمح لي أن أزورها.', '', ''],
    ['durfte nicht = Verbot', 'كان ممنوعًا', 'Wir **durften** im Bus nicht essen.', 'كان ممنوعًا علينا أن نأكل في الباص.', '', ''],
    ['wollte = Wunsch / Plan', 'أراد / خطّط', 'Ich **wollte** Medizin studieren.', 'أردت أن أدرس الطب.', '', ''],
    ['sollte = Auftrag', 'كان مطلوبًا (من شخص آخر)', 'Der Arzt sagte, ich **sollte** mehr trinken.', 'قال الطبيب إنه يجب أن أشرب أكثر.', '', ''],
    ['sollte = Plan / Erwartung', 'كان من المفروض', 'Der Zug **sollte** um 9 Uhr kommen.', 'كان من المفروض أن يصل القطار الساعة التاسعة.', '', ''],
    ['mochte = gern haben', 'كان يحب', 'Früher **mochte** ich keinen Kaffee.', 'في الماضي لم أكن أحب القهوة.', '', 'غالبًا بدون مصدر.'],
    ['wollte (statt möchte)', 'رغبة في الماضي', 'Gestern **wollte** ich ins Kino gehen.', 'أمس أردت أن أذهب إلى السينما.', '', 'möchten ليس له ماضٍ.']
  ],
  praepHinweis: 'انتبه: musste nicht = لم يكن ضروريًا. و durfte nicht = كان ممنوعًا.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Die richtige Form', ar: 'اختر الصيغة الصحيحة', niveau: 'A2', items: [
      { s: 'Gestern ___ ich nicht kommen.', o: ['konnte', 'könnte', 'kannte'], a: 0, w: 'können ← konnte.' },
      { s: 'Er ___ lange arbeiten.', o: ['musste', 'müsste', 'musstet'], a: 0, w: 'er ← musste.' },
      { s: 'Wir ___ nicht im Park grillen.', o: ['durften', 'dürften', 'durftet'], a: 0, w: 'wir ← durften.' },
      { s: '___ du nicht mitkommen?', o: ['Wolltest', 'Wollte', 'Wolltet'], a: 0, w: 'du ← wolltest.' },
      { s: 'Ihr ___ um acht Uhr hier sein.', o: ['solltet', 'solltest', 'sollten'], a: 0, w: 'ihr ← solltet.' },
      { s: 'Als Kind ___ ich keinen Spinat.', o: ['mochte', 'möchte', 'mögte'], a: 0, w: 'mögen ← mochte.' },
      { s: 'Die Kinder ___ gestern nicht in die Schule gehen.', o: ['konnten', 'konnte', 'könnten'], a: 0, w: 'sie (Plural) ← konnten.' },
      { s: 'Gestern ___ ich ein Eis, aber es war zu kalt.', o: ['wollte', 'möchtete', 'mochtete'], a: 0, w: 'möchten ← wollte.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Konjugation', ar: 'اكتب الصيغة الصحيحة في Präteritum', niveau: 'A2', items: [
      { s: 'Ich ___ gestern zum Zahnarzt. (müssen)', a: ['musste'], w: 'ich ← musste.' },
      { s: 'Du ___ sehr gut tanzen. (können)', a: ['konntest'], w: 'du ← konntest.' },
      { s: 'Sie ___ früher nicht allein ausgehen. (dürfen, Singular)', a: ['durfte'], w: 'sie ← durfte.' },
      { s: 'Wir ___ nach Hurghada fliegen. (wollen)', a: ['wollten'], w: 'wir ← wollten.' },
      { s: 'Ihr ___ doch anrufen! (sollen)', a: ['solltet'], w: 'ihr ← solltet.' },
      { s: 'Er ___ das Essen nicht. (mögen)', a: ['mochte'], w: 'er ← mochte.' },
      { s: '___ ihr pünktlich kommen? (können)', a: ['Konntet'], w: 'ihr ← konntet.' },
      { s: 'Meine Eltern ___ viel arbeiten. (müssen)', a: ['mussten'], w: 'sie ← mussten.' }
    ] },
    { id: 'u3', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'A2', items: [
      { w: ['Ich', 'musste', 'gestern', 'lange', 'arbeiten'], p: '.', alt: [['Gestern', 'musste', 'ich', 'lange', 'arbeiten']], ar: 'كان عليّ أن أعمل طويلًا أمس.', g: 'المصدر في الآخر.' },
      { w: ['Konntest', 'du', 'gut', 'schlafen'], p: '?', alt: [], ar: 'هل استطعت أن تنام جيدًا؟', g: 'سؤال نعم / لا.' },
      { w: ['Wir', 'durften', 'nicht', 'fotografieren'], p: '.', alt: [], ar: 'لم يكن مسموحًا لنا أن نصوّر.', g: 'nicht قبل المصدر.' },
      { w: ['Er', 'wollte', 'mich', 'abholen'], p: '.', alt: [], ar: 'أراد أن يأخذني.', g: 'الفعل المنفصل كاملًا في الآخر.' },
      { w: ['Warum', 'konntet', 'ihr', 'nicht', 'kommen'], p: '?', alt: [], ar: 'لماذا لم تستطيعوا أن تأتوا؟', g: 'سؤال بأداة استفهام.' },
      { w: ['Als', 'Kind', 'mochte', 'ich', 'keinen', 'Fisch'], p: '.', alt: [['Ich', 'mochte', 'als', 'Kind', 'keinen', 'Fisch']], ar: 'عندما كنت طفلًا لم أكن أحب السمك.', g: 'mochte بدون مصدر.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'Welches Modalverb passt?', ar: 'اختر الفعل الناقص المناسب للمعنى', niveau: 'A2', items: [
      { s: 'Der Arzt hat es erlaubt: Ich ___ wieder Sport machen.', o: ['durfte', 'musste', 'sollte'], a: 0, w: 'إذن ← durfte.' },
      { s: 'Ich hatte kein Auto, deshalb ___ ich zu Fuß gehen.', o: ['musste', 'durfte', 'mochte'], a: 0, w: 'اضطرار ← musste.' },
      { s: 'Es war zu laut, ich ___ nicht schlafen.', o: ['konnte', 'wollte', 'sollte'], a: 0, w: 'عدم إمكانية ← konnte.' },
      { s: 'Mein Plan war: Ich ___ nach Berlin fahren.', o: ['wollte', 'durfte', 'musste'], a: 0, w: 'خطة ← wollte.' },
      { s: 'Die Chefin hat gesagt, ich ___ den Bericht schreiben.', o: ['sollte', 'wollte', 'mochte'], a: 0, w: 'طلب من شخص آخر ← sollte.' },
      { s: 'Früher ___ ich Kaffee nicht, heute trinke ich ihn gern.', o: ['mochte', 'konnte', 'durfte'], a: 0, w: 'حب ← mochte.' },
      { s: 'Das Rauchen war verboten. Man ___ nicht rauchen.', o: ['durfte', 'musste', 'wollte'], a: 0, w: 'منع ← durfte nicht.' },
      { s: 'Es war nicht nötig: Wir ___ nicht warten.', o: ['mussten', 'durften', 'konnten'], a: 0, w: 'غير ضروري ← mussten nicht.' }
    ] },
    { id: 'u5', typ: 'sortieren', titel: 'Präsens oder Präteritum?', ar: 'صنّف الفعل المظلّل: مضارع أم ماضٍ؟', niveau: 'A2',
      gruppen: ['Präsens', 'Präteritum'], items: [
      { s: 'Er *will* heute kochen.', a: 0, w: 'will = Präsens.' },
      { s: 'Wir *wollten* gestern kochen.', a: 1, w: 'wollten = Präteritum.' },
      { s: 'Du *musst* jetzt gehen.', a: 0, w: 'musst = Präsens.' },
      { s: 'Ihr *durftet* damals nicht ausgehen.', a: 1, w: 'durftet = Präteritum.' },
      { s: 'Ich *mag* Fisch.', a: 0, w: 'mag = Präsens.' },
      { s: 'Sie *mochte* früher keinen Fisch.', a: 1, w: 'mochte = Präteritum.' },
      { s: 'Ich *kann* gut schwimmen.', a: 0, w: 'kann = Präsens.' },
      { s: 'Er *konnte* letztes Jahr nicht schwimmen.', a: 1, w: 'konnte = Präteritum.' },
      { s: 'Wir *dürfen* hier parken.', a: 0, w: 'dürfen = Präsens.' },
      { s: 'Ihr *musstet* gestern lange warten.', a: 1, w: 'musstet = Präteritum.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A2', items: [
      { s: 'Gestern könnte ich nicht kommen, weil ich krank war.', f: 1, k: 'konnte', w: 'الماضي بدون Umlaut ← konnte.' },
      { s: 'Als Kind durfte ich nicht lange fernsehen, ich müsste um acht ins Bett.', f: 8, k: 'musste', w: 'الماضي ← musste.' },
      { s: 'Er wollt gestern Fußball spielen, aber es hat geregnet.', f: 1, k: 'wollte', w: 'er ← wollte.' },
      { s: 'Du konntet die Aufgabe gut lösen.', f: 1, k: 'konntest', w: 'du ← konntest.' },
      { s: 'Ich möchtete gestern einen Kaffee trinken.', f: 1, k: 'wollte', w: 'möchten ← wollte.' },
      { s: 'Ich konntest gestern nicht schlafen, weil es so laut war.', f: 1, k: 'konnte', w: 'ich ← konnte.' },
      { s: 'Die Kinder durfte nicht im Garten spielen.', f: 2, k: 'durften', w: 'sie (Plural) ← durften.' },
      { s: 'Sie musstet gestern lange arbeiten.', f: 1, k: 'musste', w: 'sie ← musste.' }
    ] },
    { id: 'u7', typ: 'luecke', titel: 'Präsens → Präteritum', ar: 'حوّل الفعل الناقص إلى الماضي', niveau: 'A2', items: [
      { s: 'Ich kann nicht kommen. → Gestern ___ ich nicht kommen.', a: ['konnte'], w: 'kann ← konnte.' },
      { s: 'Wir müssen warten. → Gestern ___ wir warten.', a: ['mussten'], w: 'müssen ← mussten.' },
      { s: 'Du darfst hier parken. → Gestern ___ du hier parken.', a: ['durftest'], w: 'darfst ← durftest.' },
      { s: 'Er will Arzt werden. → Früher ___ er Arzt werden.', a: ['wollte'], w: 'will ← wollte.' },
      { s: 'Ihr sollt anrufen. → Gestern ___ ihr anrufen.', a: ['solltet'], w: 'sollt ← solltet.' },
      { s: 'Sie mag keine Katzen. → Früher ___ sie keine Katzen.', a: ['mochte'], w: 'mag ← mochte.' },
      { s: 'Ich möchte ein Eis. → Gestern ___ ich ein Eis.', a: ['wollte'], w: 'möchte ← wollte.' },
      { s: 'Könnt ihr helfen? → Gestern: ___ ihr helfen?', a: ['Konntet'], w: 'könnt ← konntet.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Nebensatz und Perfekt (B1)', ar: 'الجملة الفرعية و Perfekt', niveau: 'A2–B1', items: [
      { s: 'Ich war müde, weil ich früh ___.', o: ['aufstehen musste', 'musste aufstehen', 'aufgestanden musste'], a: 0, w: 'في الجملة الفرعية: musste في الآخر.' },
      { s: 'Er hat gesagt, dass er nicht ___.', o: ['kommen konnte', 'konnte kommen', 'kommen gekonnt'], a: 0, w: 'konnte في الآخر.' },
      { s: 'Ich habe gestern nicht ___.', o: ['kommen können', 'kommen gekonnt', 'gekommen können'], a: 0, w: 'Perfekt بمصدرين.' },
      { s: 'Das habe ich wirklich nicht ___.', o: ['gewollt', 'wollen', 'gewolltet'], a: 0, w: 'وحده ← gewollt.' },
      { s: 'Als ich klein war, ___ ich jeden Tag Milch trinken.', o: ['musste', 'muss', 'müsste'], a: 0, w: 'الماضي ← musste.' },
      { s: '___ Sie mir bitte helfen? (höflich)', o: ['Könnten', 'Konnten', 'Können gestern'], a: 0, w: 'طلب مهذّب ← Könnten.' },
      { s: 'Das ___ ich nicht. Niemand hat es mir gesagt.', o: ['wusste', 'wisste', 'weißte'], a: 0, w: 'wissen ← wusste.' },
      { s: 'Du ___ nicht zu kommen, wir hatten genug Leute.', o: ['brauchtest', 'brauchst gestern', 'gebraucht'], a: 0, w: 'brauchen … zu ← brauchtest.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Meine Kindheit in Ägypten', ar: 'طفولتي في مصر', niveau: 'A2', stimme: 'm',
      saetze: [
        'Ich bin in einem kleinen Dorf in Oberägypten aufgewachsen.',
        'Als Kind **musste** ich jeden Morgen um sechs Uhr aufstehen.',
        'Die Schule war weit weg, deshalb **mussten** wir eine halbe Stunde laufen.',
        'Nach der Schule **sollte** ich meinem Vater auf dem Feld helfen.',
        'Am Freitag **durften** wir am Nil spielen und schwimmen.',
        'Ich **konnte** schon mit acht Jahren gut schwimmen.',
        'Ich **wollte** immer Lehrer werden, wie mein Onkel.',
        'Und heute unterrichte ich wirklich, aber in Deutschland!'
      ],
      fragen: [
        { s: 'Wann musste der Mann als Kind aufstehen?', o: ['um sechs Uhr', 'um acht Uhr', 'um sieben Uhr'], a: 0, w: 'jeden Morgen um sechs Uhr.' },
        { s: 'Was sollte er nach der Schule machen?', o: ['seinem Vater helfen', 'Hausaufgaben machen', 'schwimmen'], a: 0, w: 'sollte ich meinem Vater auf dem Feld helfen.' },
        { s: 'Was durften die Kinder am Freitag machen?', o: ['am Nil spielen', 'fernsehen', 'in die Stadt fahren'], a: 0, w: 'durften wir am Nil spielen und schwimmen.' },
        { s: 'Was wollte er werden?', o: ['Lehrer', 'Arzt', 'Bauer'], a: 0, w: 'Ich wollte immer Lehrer werden.' }
      ] },
    { id: 'h2', titel: 'Ein langer Tag beim Amt', ar: 'يوم طويل في المكتب الحكومي', niveau: 'A2–B1', stimme: 'w',
      saetze: [
        'Letzte Woche **musste** ich zur Ausländerbehörde, weil ich ein neues Visum brauchte.',
        'Ich **wollte** früh da sein, aber der Bus hatte Verspätung.',
        'Im Wartezimmer **musste** ich zwei Stunden warten.',
        'Man **durfte** dort nicht telefonieren, deshalb **konnte** ich meinen Chef nicht anrufen.',
        'Die Beamtin war freundlich, aber ich **sollte** noch einen Mietvertrag bringen.',
        'Den Vertrag hatte ich leider nicht dabei.',
        'Zum Glück **durfte** ich ihn per E-Mail schicken.',
        'Am Ende **konnte** ich alles erledigen, aber ich war sehr müde.'
      ],
      fragen: [
        { s: 'Warum musste die Frau zur Ausländerbehörde?', o: ['Sie brauchte ein neues Visum.', 'Sie wollte einen Pass.', 'Sie hatte einen Unfall.'], a: 0, w: 'weil ich ein neues Visum brauchte.' },
        { s: 'Wie lange musste sie warten?', o: ['zwei Stunden', 'eine halbe Stunde', 'den ganzen Tag'], a: 0, w: 'musste ich zwei Stunden warten.' },
        { s: 'Warum konnte sie ihren Chef nicht anrufen?', o: ['Man durfte nicht telefonieren.', 'Ihr Handy war kaputt.', 'Der Chef war nicht da.'], a: 0, w: 'Man durfte dort nicht telefonieren.' },
        { s: 'Wie konnte sie den Mietvertrag schicken?', o: ['per E-Mail', 'per Post', 'per Fax'], a: 0, w: 'durfte ich ihn per E-Mail schicken.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Gestern ___ ich lange arbeiten.', o: ['musste', 'muss', 'müsste'], a: 0, w: 'musste.' },
    { typ: 'mc', s: 'Er ___ nicht kommen, er war krank.', o: ['konnte', 'konntet', 'könnte'], a: 0, w: 'er ← konnte.' },
    { typ: 'mc', s: 'Wir ___ im Museum nicht fotografieren.', o: ['durften', 'durftet', 'dürfen gestern'], a: 0, w: 'wir ← durften.' },
    { typ: 'mc', s: '___ du gestern nicht ins Kino gehen?', o: ['Wolltest', 'Wollte', 'Willst gestern'], a: 0, w: 'du ← wolltest.' },
    { typ: 'mc', s: 'Als Kind ___ sie keine Tomaten.', o: ['mochte', 'möchte', 'mögte'], a: 0, w: 'mögen ← mochte.' },
    { typ: 'mc', s: 'Ihr ___ doch um 9 Uhr kommen!', o: ['solltet', 'solltest', 'sollten'], a: 0, w: 'ihr ← solltet.' },
    { typ: 'mc', s: 'Was ist die Vergangenheit von „Ich möchte ein Eis“?', o: ['Ich wollte ein Eis.', 'Ich möchtete ein Eis.', 'Ich mochte ein Eis.'], a: 0, w: 'möchten ← wollte.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Ich konnte gestern nicht schlafen.', 'Ich konnte gestern nicht geschlafen.', 'Ich gestern konnte nicht schlafen.'], a: 0, w: 'المصدر في الآخر.' },
    { typ: 'mc', s: 'Ich war traurig, weil ich nicht mitkommen ___.', o: ['durfte', 'durften', 'darf'], a: 0, w: 'ich ← durfte في الآخر.' },
    { typ: 'mc', s: 'Es war nicht nötig. Wir ___ nicht warten.', o: ['mussten', 'durften', 'wollten'], a: 0, w: 'musste nicht = لم يكن ضروريًا.' },
    { typ: 'mc', s: 'Die Kinder ___ schon früh lesen.', o: ['konnten', 'konnte', 'konntet'], a: 0, w: 'sie ← konnten.' },
    { typ: 'mc', s: 'Ich habe gestern nicht ___ können.', o: ['kommen', 'gekommen', 'kam'], a: 0, w: 'Perfekt بمصدرين.' },
    { typ: 'luecke', s: 'Ich ___ den Bus nehmen. (müssen)', a: ['musste'], w: 'ich ← musste.' },
    { typ: 'luecke', s: 'Du ___ sehr gut singen. (können)', a: ['konntest'], w: 'du ← konntest.' },
    { typ: 'luecke', s: 'Er ___ nicht rauchen. (dürfen)', a: ['durfte'], w: 'er ← durfte.' },
    { typ: 'luecke', s: 'Wir ___ ein Haus kaufen. (wollen)', a: ['wollten'], w: 'wir ← wollten.' },
    { typ: 'luecke', s: 'Ich ___ dich anrufen, aber ich habe es vergessen. (sollen)', a: ['sollte'], w: 'ich ← sollte.' },
    { typ: 'luecke', s: 'Früher ___ ich keinen Käse. (mögen)', a: ['mochte'], w: 'ich ← mochte.' },
    { typ: 'luecke', s: '___ ihr gestern lange schlafen? (können)', a: ['Konntet'], w: 'ihr ← konntet.' },
    { typ: 'luecke', s: 'Meine Eltern ___ viel arbeiten. (müssen)', a: ['mussten'], w: 'sie ← mussten.' }
  ]
};
