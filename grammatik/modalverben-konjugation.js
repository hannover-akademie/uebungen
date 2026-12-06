/* Grammatiktrainer – Modul Modalverben: Konjugation und Position (A1–B1, Einheit 5)
   können, dürfen, müssen, wollen, sollen, mögen, möchten; Satzklammer; Frage, Negation, Nebensatz */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['modalverben-konjugation'] = {
  id: 'modalverben-konjugation', titel: 'Modalverben: Konjugation und Position', ar: 'الأفعال الناقصة: التصريف والموقع', niveau: 'A1–B1',
  intro: 'الأفعال الناقصة (Modalverben) تعبّر عن القدرة أو الإذن أو الواجب أو الرغبة. ونستخدمها غالبًا مع فعل آخر في المصدر يأتي في آخر الجملة. ستتعلّم هنا تصريف الأفعال السبعة كلها، وموقعها في الجملة الخبرية والسؤال والنفي والجملة الفرعية. ومعانيها بالتفصيل في الدرس 6.',
  tabVerben: ['💬', 'جمل مفيدة'],
  tabPraep: ['❓', 'السؤال والنفي'],
  verbenTitel: 'Nützliche Sätze mit Modalverben',
  verbenAr: 'جمل تحتاجها كل يوم',
  verbenText: 'في العمود الثالث الفعل الناقص ومعناه. والجمل مرتّبة حسب المستوى.',
  verbenSuche: 'Satz suchen … · ابحث عن جملة',
  praepTitel: 'Fragen und Negation',
  praepAr: 'موقع الفعل الناقص في السؤال والنفي',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. الأفعال الناقصة بخط عريض. ثم أجب عن الأسئلة. يمكنك إخفاء النص لتتدرّب على الفهم بالسمع فقط.',

  erklaerung: [
    { titel: 'Die Satzklammer', ar: 'القوس في الجملة', svg: 'modal-klammer',
      text: 'الفعل الناقص هو الفعل المصرّف، ويقف في المكان الثاني. والفعل الآخر يبقى في المصدر، ويذهب إلى آخر الجملة. وبينهما تقع بقية الكلمات. وهذا يشبه القوس كما في الرسم.',
      bsp: [['Ich **kann** gut Deutsch **sprechen**.', 'أستطيع أن أتحدّث الألمانية جيدًا.'],
            ['Morgen **muss** ich früh **aufstehen**.', 'غدًا يجب أن أستيقظ مبكرًا.'],
            ['Wir **möchten** einen Tisch für vier Personen **reservieren**.', 'نريد أن نحجز طاولة لأربعة أشخاص.']] },
    { titel: 'ich und er: gleich, ohne Endung', ar: 'صيغة ich مثل صيغة er', svg: '',
      text: 'في الأفعال الناقصة تكون صيغة ich مثل صيغة er / sie / es تمامًا، وبدون نهاية. وهذا مختلف عن الأفعال العادية. والجدول الكامل في قسم «الجداول».',
      bsp: [['Ich **kann** schwimmen. Er **kann** auch schwimmen.', 'أنا أستطيع السباحة. وهو أيضًا يستطيع السباحة.'],
            ['Ich **muss** arbeiten, und sie **muss** lernen.', 'يجب أن أعمل، ويجب أن تتعلّم هي.'],
            ['Ich **will** Arzt werden, und mein Bruder **will** Pilot werden.', 'أريد أن أصبح طبيبًا، وأخي يريد أن يصبح طيّارًا.']] },
    { titel: 'Vokalwechsel im Singular', ar: 'تغيير حرف العلّة في المفرد', svg: '',
      text: 'خمسة أفعال يتغيّر فيها حرف العلّة مع ضمائر المفرد كلها. أما الفعل sollen فلا يتغيّر. وفي الجمع تعود الأفعال كلها إلى حرف المصدر.',
      bsp: [['können → ich **kann**, du **kannst**', 'يستطيع'],
            ['dürfen → ich **darf**, du **darfst**', 'مسموح له'],
            ['wollen → ich **will**, du **willst**', 'يريد']] },
    { titel: 'Der Plural ist regelmäßig', ar: 'الجمع منتظم', svg: '',
      text: 'في الجمع نصرّف الأفعال الناقصة مثل الأفعال العادية: مع wir و sie نستخدم صيغة المصدر، ومع ihr نضيف t إلى الجذع.',
      bsp: [['Wir **können** morgen kommen.', 'نستطيع أن نأتي غدًا.'],
            ['**Müsst** ihr heute arbeiten?', 'هل يجب أن تعملوا اليوم؟'],
            ['Die Kinder **dürfen** im Garten spielen.', 'مسموح للأطفال أن يلعبوا في الحديقة.']] },
    { titel: 'möchten und mögen', ar: 'يودّ / يحبّ', svg: '',
      text: 'الفعل möchte هو صيغة مهذّبة من mögen، ومعناه «أودّ». ونستخدمه كثيرًا في التسوّق وفي المطعم. أما mögen فمعناه «يحبّ»، ونستخدمه غالبًا مع اسم بدون فعل آخر. وانتبه: صيغة er هي er möchte بدون t.',
      bsp: [['Ich **möchte** einen Kaffee, bitte.', 'أودّ قهوة، من فضلك.'],
            ['**Möchtest** du mitkommen?', 'هل تودّ أن تأتي معنا؟'],
            ['Ich **mag** Schokolade. **Magst** du Fisch?', 'أحب الشوكولاتة. هل تحب السمك؟']] },
    { titel: 'Fragen', ar: 'السؤال', svg: '',
      text: 'في سؤال نعم أو لا يقف الفعل الناقص في المكان الأول. وفي السؤال بأداة استفهام يقف في المكان الثاني. وفي الحالتين يبقى المصدر في آخر الجملة.',
      bsp: [['**Kannst** du mir **helfen**?', 'هل تستطيع أن تساعدني؟'],
            ['Wann **müssen** wir am Bahnhof **sein**?', 'متى يجب أن نكون في المحطة؟'],
            ['**Darf** ich hier **parken**?', 'هل مسموح لي أن أركن هنا؟']] },
    { titel: 'Negation', ar: 'النفي', svg: '',
      text: 'نضع nicht غالبًا قبل المصدر في آخر الجملة. ومع الاسم النكرة نستخدم kein. وانتبه: «nicht müssen» معناه «ليس ضروريًا»، وليس «ممنوع». و«nicht dürfen» معناه «ممنوع».',
      bsp: [['Ich kann heute **nicht** kommen.', 'لا أستطيع أن آتي اليوم.'],
            ['Er möchte **keinen** Tee trinken.', 'هو لا يريد أن يشرب شايًا.'],
            ['Du **musst nicht** kommen. ≠ Du **darfst nicht** kommen.', 'ليس ضروريًا أن تأتي. ≠ ممنوع أن تأتي.']] },
    { titel: 'Im Nebensatz und in der Vergangenheit', ar: 'في الجملة الفرعية وفي الماضي (A2–B1)', svg: '',
      text: 'في الجملة الفرعية يذهب الفعل الناقص المصرّف إلى آخر الجملة، بعد المصدر. وفي الماضي نستخدم غالبًا الـ Präteritum، والتفاصيل في الدرس 27.',
      bsp: [['Ich komme nicht, weil ich **arbeiten muss**.', 'لن آتي لأنني يجب أن أعمل.'],
            ['Weißt du, ob wir hier **parken dürfen**?', 'هل تعرف إذا كان مسموحًا لنا أن نركن هنا؟'],
            ['Gestern **musste** ich lange warten.', 'أمس كان يجب أن أنتظر طويلًا.']] }
  ],

  tabellen: [
    { titel: 'können, dürfen, müssen, wollen', ar: 'التصريف في المضارع (1)',
      kopf: ['Person', 'können', 'dürfen', 'müssen', 'wollen'],
      zeilen: [['ich', '**kann**', '**darf**', '**muss**', '**will**'], ['du', '**kannst**', '**darfst**', '**musst**', '**willst**'], ['er / sie / es', '**kann**', '**darf**', '**muss**', '**will**'],
               ['wir', 'können', 'dürfen', 'müssen', 'wollen'], ['ihr', 'könnt', 'dürft', 'müsst', 'wollt'], ['sie / Sie', 'können', 'dürfen', 'müssen', 'wollen']],
      hinweis: 'المفرد بالخط العريض: حرف علّة آخر، وصيغة ich مثل صيغة er.' },
    { titel: 'sollen, mögen, möchten', ar: 'التصريف في المضارع (2)',
      kopf: ['Person', 'sollen', 'mögen', 'möchten'],
      zeilen: [['ich', '**soll**', '**mag**', '**möchte**'], ['du', '**sollst**', '**magst**', 'möchtest'], ['er / sie / es', '**soll**', '**mag**', '**möchte**'],
               ['wir', 'sollen', 'mögen', 'möchten'], ['ihr', 'sollt', 'mögt', 'möchtet'], ['sie / Sie', 'sollen', 'mögen', 'möchten']],
      hinweis: 'sollen لا يتغيّر فيه حرف العلّة، ولكن صيغة ich مثل صيغة er أيضًا.' },
    { titel: 'Die Position im Satz', ar: 'موقع الفعل الناقص',
      kopf: ['Satzart', 'Beispiel', 'Niveau'],
      zeilen: [['Aussagesatz: Position 2', 'Ich **muss** heute **arbeiten**.', 'A1'], ['Aussagesatz mit anderem Anfang', 'Heute **muss** ich **arbeiten**.', 'A1'], ['W-Frage: Position 2', 'Wann **musst** du **arbeiten**?', 'A1'],
               ['Ja/Nein-Frage: Position 1', '**Musst** du heute **arbeiten**?', 'A1'], ['mit trennbarem Verb', 'Ich **muss** früh **aufstehen**.', 'A1'], ['Nebensatz: am Ende', '…, weil ich heute **arbeiten muss**.', 'A2–B1'], ['Perfekt: doppelter Infinitiv', 'Ich **habe** gestern **arbeiten müssen**.', 'B2']],
      hinweis: 'في الماضي نفضّل الـ Präteritum: Ich musste gestern arbeiten.' },
    { titel: 'Präteritum der Modalverben', ar: 'الماضي البسيط (A2)',
      kopf: ['Infinitiv', 'ich / er', 'du', 'wir / sie'],
      zeilen: [['können', 'konnte', 'konntest', 'konnten'], ['dürfen', 'durfte', 'durftest', 'durften'], ['müssen', 'musste', 'musstest', 'mussten'], ['wollen', 'wollte', 'wolltest', 'wollten'], ['sollen', 'sollte', 'solltest', 'sollten'], ['mögen', 'mochte', 'mochtest', 'mochten'], ['möchten', 'wollte (!)', 'wolltest', 'wollten']],
      hinweis: 'لا يوجد ماضٍ من möchte، ونستخدم بدلًا منه wollte. ولا توجد Umlaute في الماضي.' }
  ],

  // [Satz, Arabisch, Modalverb – Bedeutung, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['Kann ich …?', 'هل أستطيع …؟', 'können – Möglichkeit', '**Kann** ich mit Karte **bezahlen**?', 'هل أستطيع الدفع بالبطاقة؟'],
      ['Können Sie bitte …?', 'هل يمكنك من فضلك …؟', 'können – Bitte', '**Können** Sie bitte langsamer **sprechen**?', 'هل يمكنك أن تتحدّث ببطء أكثر من فضلك؟'],
      ['Ich kann (nicht) gut …', 'أستطيع / لا أستطيع … جيدًا', 'können – Fähigkeit', 'Ich **kann** nicht gut **kochen**.', 'لا أستطيع الطبخ جيدًا.'],
      ['Darf ich …?', 'هل مسموح لي …؟', 'dürfen – Erlaubnis', '**Darf** ich das Fenster **öffnen**?', 'هل تسمح لي أن أفتح النافذة؟'],
      ['Hier darf man nicht …', 'ممنوع هنا …', 'dürfen – Verbot', 'Hier **darf** man nicht **rauchen**.', 'ممنوع التدخين هنا.'],
      ['Ich muss …', 'يجب عليّ …', 'müssen – Pflicht', 'Ich **muss** zum Arzt **gehen**.', 'يجب أن أذهب إلى الطبيب.'],
      ['Ich möchte …', 'أودّ …', 'möchten – höflicher Wunsch', 'Ich **möchte** einen Termin **machen**.', 'أودّ أن آخذ موعدًا.'],
      ['Möchtest du …?', 'هل تودّ …؟', 'möchten – Angebot', '**Möchtest** du etwas **trinken**?', 'هل تودّ أن تشرب شيئًا؟'],
      ['Ich will …', 'أريد …', 'wollen – Plan, Wille', 'Ich **will** Deutsch **lernen**.', 'أريد أن أتعلّم الألمانية.'],
      ['Was soll ich …?', 'ماذا يجب أن …؟ (حسب رأي غيري)', 'sollen – Auftrag', 'Was **soll** ich **mitbringen**?', 'ماذا تريدني أن أحضر معي؟'],
      ['Ich mag …', 'أحبّ …', 'mögen – gern haben', 'Ich **mag** meine Lehrerin.', 'أحب معلّمتي.']
    ],
    a2: [
      ['Könnten Sie …?', 'هل يمكنك …؟ (أكثر تهذيبًا)', 'können – Konjunktiv II', '**Könnten** Sie mir bitte **helfen**?', 'هل يمكنك مساعدتي من فضلك؟'],
      ['Sie dürfen hier nicht …', 'ممنوع عليك هنا …', 'dürfen – Verbot', 'Sie **dürfen** hier nicht **parken**.', 'ممنوع عليك أن تركن هنا.'],
      ['Du musst nicht …', 'ليس ضروريًا أن …', 'müssen – keine Pflicht', 'Du **musst** heute nicht **kochen**.', 'ليس ضروريًا أن تطبخ اليوم.'],
      ['Ich soll …', 'طُلب مني أن …', 'sollen – Auftrag', 'Der Arzt sagt, ich **soll** viel **trinken**.', 'الطبيب يقول إنه يجب أن أشرب كثيرًا.'],
      ['Soll ich …?', 'هل تريد أن …؟ (عرض المساعدة)', 'sollen – Angebot', '**Soll** ich das Fenster **zumachen**?', 'هل تريد أن أغلق النافذة؟'],
      ['Ich kann leider nicht …', 'للأسف لا أستطيع …', 'können – Absage', 'Ich **kann** leider nicht **kommen**.', 'للأسف لا أستطيع أن آتي.'],
      ['Wir wollen …', 'نخطّط أن …', 'wollen – Plan', 'Im Sommer **wollen** wir nach Ägypten **fliegen**.', 'في الصيف نخطّط أن نسافر إلى مصر.'],
      ['Ich mag keinen / keine …', 'لا أحب …', 'mögen – Abneigung', 'Ich **mag** keine Milch.', 'لا أحب الحليب.'],
      ['Man muss …', 'يجب على المرء …', 'müssen – Regel', 'In Deutschland **muss** man den Müll **trennen**.', 'في ألمانيا يجب فرز القمامة.']
    ],
    b1: [
      ['Du solltest …', 'من الأفضل أن …', 'sollen – Ratschlag (Konj. II)', 'Du **solltest** mehr Sport **machen**.', 'من الأفضل أن تمارس رياضة أكثر.'],
      ['Es kann sein, dass …', 'من الممكن أن …', 'können – Möglichkeit', 'Es **kann** sein, dass der Zug Verspätung hat.', 'من الممكن أن يتأخّر القطار.'],
      ['Könnten Sie mir sagen, …?', 'هل يمكنك أن تقول لي …؟', 'können – indirekte Frage', '**Könnten** Sie mir **sagen**, wo das Bürgeramt ist?', 'هل يمكنك أن تقول لي أين مكتب المواطنين؟'],
      ['Dürfte ich …?', 'هل تسمح لي …؟ (رسمي جدًا)', 'dürfen – Konjunktiv II', '**Dürfte** ich kurz Ihr Telefon **benutzen**?', 'هل تسمح لي أن أستخدم هاتفك لحظة؟'],
      ['Ich müsste eigentlich …', 'كان من المفروض أن …', 'müssen – Konjunktiv II', 'Ich **müsste** eigentlich noch **lernen**.', 'كان من المفروض أن أذاكر بعد.'],
      ['Wir möchten Sie bitten, …', 'نودّ أن نطلب منكم أن …', 'möchten – formelle Bitte', 'Wir **möchten** Sie **bitten**, pünktlich zu kommen.', 'نودّ أن نطلب منكم الحضور في الموعد.'],
      ['…, damit wir … können', 'لكي نستطيع …', 'können – im Nebensatz', 'Ich spare Geld, damit wir eine Reise **machen können**.', 'أدّخر المال لكي نستطيع القيام برحلة.'],
      ['…, weil ich … muss', 'لأنه يجب أن …', 'müssen – im Nebensatz', 'Ich bin müde, weil ich früh **aufstehen musste**.', 'أنا متعب لأنه كان يجب أن أستيقظ مبكرًا.']
    ]
  },

  // [Satzart, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Ja/Nein-Frage', 'سؤال نعم أو لا', '**Kannst** du Auto **fahren**?', 'هل تستطيع قيادة السيارة؟', '', 'الفعل الناقص في المكان الأول.'],
    ['W-Frage', 'سؤال بأداة استفهام', 'Wo **kann** ich ein Ticket **kaufen**?', 'أين أستطيع شراء تذكرة؟', '', 'الفعل الناقص في المكان الثاني.'],
    ['höfliche Frage mit Sie', 'سؤال مهذّب', '**Können** Sie mir bitte **helfen**?', 'هل يمكنك مساعدتي من فضلك؟', '', ''],
    ['Antwort: Ja / Nein / Doch', 'الإجابة', 'Kannst du nicht kommen? – **Doch**, ich kann kommen.', 'ألا تستطيع أن تأتي؟ – بلى، أستطيع.', '', 'بعد سؤال منفي نجيب بـ doch.'],
    ['nicht vor dem Infinitiv', 'nicht قبل المصدر', 'Ich kann heute **nicht** kommen.', 'لا أستطيع أن آتي اليوم.', '', ''],
    ['nicht vor dem Ort / Adjektiv', 'nicht قبل المكان أو الصفة', 'Wir dürfen **nicht** im Park grillen.', 'ممنوع علينا الشواء في الحديقة.', '', ''],
    ['kein + Nomen', 'kein مع الاسم', 'Ich möchte **keine** Suppe essen.', 'لا أريد أن آكل شوربة.', '', 'مع الاسم النكرة.'],
    ['nicht müssen = nicht brauchen zu', 'ليس ضروريًا', 'Du **musst nicht** warten. = Du **brauchst nicht** zu warten.', 'ليس ضروريًا أن تنتظر.', '', 'B1'],
    ['nicht dürfen = Verbot', 'ممنوع', 'Hier **darf** man **nicht** schwimmen.', 'ممنوع السباحة هنا.', '', 'انتبه: ليس مثل nicht müssen.'],
    ['Modalverb ohne Infinitiv', 'بدون مصدر (A2)', 'Ich **kann** Deutsch. Ich **muss** jetzt nach Hause.', 'أعرف الألمانية. يجب أن أذهب إلى البيت الآن.', '', 'المصدر مفهوم من السياق.']
  ],
  praepHinweis: 'قاعدة سهلة: الفعل الناقص يأخذ مكان الفعل العادي في الجملة، والفعل العادي يذهب في المصدر إلى آخر الجملة.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'können und müssen', ar: 'اختر الصيغة الصحيحة', niveau: 'A1', items: [
      { s: 'Ich ___ gut schwimmen.', o: ['kann', 'kanne', 'könne'], a: 0, w: 'ich ← kann، بدون نهاية.' },
      { s: '___ du mir helfen?', o: ['Kannst', 'Könnst', 'Kann'], a: 0, w: 'du ← kannst.' },
      { s: 'Er ___ heute lange arbeiten.', o: ['muss', 'musst', 'müsst'], a: 0, w: 'er ← muss.' },
      { s: 'Wir ___ morgen früh aufstehen.', o: ['müssen', 'muss', 'müsst'], a: 0, w: 'wir ← müssen.' },
      { s: '___ ihr Deutsch sprechen?', o: ['Könnt', 'Kannt', 'Können'], a: 0, w: 'ihr ← könnt.' },
      { s: 'Sie ___ nicht kommen, sie ist krank.', o: ['kann', 'können', 'kannst'], a: 0, w: 'sie (مفرد) ← kann.' },
      { s: 'Du ___ den Brief noch schreiben.', o: ['musst', 'muss', 'müsst'], a: 0, w: 'du ← musst.' },
      { s: 'Die Kinder ___ schon lesen.', o: ['können', 'kann', 'könnt'], a: 0, w: 'جمع ← können.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'dürfen, wollen, sollen', ar: 'اكتب الفعل الناقص في الصيغة الصحيحة', niveau: 'A1', items: [
      { s: '___ ich hier rauchen? (dürfen)', a: ['Darf'], w: 'ich ← darf.' },
      { s: 'Er ___ Ingenieur werden. (wollen)', a: ['will'], w: 'er ← will.' },
      { s: 'Was ___ ich mitbringen? (sollen)', a: ['soll'], w: 'ich ← soll.' },
      { s: 'Ihr ___ hier nicht spielen. (dürfen)', a: ['dürft'], w: 'ihr ← dürft.' },
      { s: '___ du mit ins Kino kommen? (wollen)', a: ['Willst'], w: 'du ← willst.' },
      { s: 'Du ___ den Chef anrufen. (sollen)', a: ['sollst'], w: 'du ← sollst.' },
      { s: 'Wir ___ nach Ägypten fliegen. (wollen)', a: ['wollen'], w: 'wir ← wollen.' },
      { s: 'Die Schüler ___ das Handy nicht benutzen. (dürfen)', a: ['dürfen'], w: 'جمع ← dürfen.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'Welche Person?', ar: 'صنّف الصيغ حسب الضمير', niveau: 'A1',
      gruppen: ['ich / er / sie / es', 'du', 'wir / sie / Sie'], items: [
      { s: '*kann*', a: 0, w: 'ich kann, er kann.' },
      { s: '*darfst*', a: 1, w: 'du darfst.' },
      { s: '*müssen*', a: 2, w: 'wir müssen.' },
      { s: '*will*', a: 0, w: 'ich will, er will.' },
      { s: '*sollst*', a: 1, w: 'du sollst.' },
      { s: '*möchten*', a: 2, w: 'wir möchten.' },
      { s: '*mag*', a: 0, w: 'ich mag, er mag.' },
      { s: '*möchtest*', a: 1, w: 'du möchtest.' },
      { s: '*dürfen*', a: 2, w: 'wir dürfen.' },
      { s: '*muss*', a: 0, w: 'ich muss, er muss.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'möchten oder mögen?', ar: 'اختر الفعل المناسب', niveau: 'A1', items: [
      { s: 'Ich ___ bitte ein Glas Wasser.', o: ['möchte', 'mag', 'möchten'], a: 0, w: 'طلب مهذّب ← möchte.' },
      { s: '___ du Katzen? – Ja, sehr!', o: ['Magst', 'Möchtest', 'Mögst'], a: 0, w: 'يحبّ ← mögen.' },
      { s: 'Er ___ einen Tee bestellen.', o: ['möchte', 'möchtet', 'mag'], a: 0, w: 'er ← möchte (بدون t).' },
      { s: 'Wir ___ unsere Nachbarn sehr.', o: ['mögen', 'möchten', 'mag'], a: 0, w: 'يحبّ ← mögen.' },
      { s: 'Was ___ Sie trinken?', o: ['möchten', 'mögen', 'möchtet'], a: 0, w: 'سؤال مهذّب ← möchten.' },
      { s: 'Meine Tochter ___ keinen Spinat.', o: ['mag', 'möchtet', 'mögt'], a: 0, w: 'لا تحب ← mag.' },
      { s: '___ ihr noch Kuchen?', o: ['Möchtet', 'Möchtest', 'Mag'], a: 0, w: 'ihr ← möchtet.' },
      { s: 'Ich ___ im Sommer nach Alexandria fahren.', o: ['möchte', 'mag', 'mögen'], a: 0, w: 'رغبة + مصدر ← möchte.' }
    ] },
    { id: 'u5', typ: 'satzbau', titel: 'Sätze bauen', ar: 'رتّب الكلمات لتكوّن جملة صحيحة', niveau: 'A1–A2', items: [
      { w: ['Ich', 'muss', 'heute', 'einkaufen'], p: '.', alt: [['Heute', 'muss', 'ich', 'einkaufen']], ar: 'يجب أن أتسوّق اليوم.', g: 'المصدر في آخر الجملة.' },
      { w: ['Kannst', 'du', 'mich', 'morgen', 'anrufen'], p: '?', alt: [], ar: 'هل تستطيع أن تتصل بي غدًا؟', g: 'سؤال نعم أو لا: الفعل الناقص أولًا.' },
      { w: ['Wann', 'möchtest', 'du', 'essen'], p: '?', alt: [], ar: 'متى تودّ أن تأكل؟', g: 'W-Frage: الفعل الناقص ثانيًا.' },
      { w: ['Hier', 'darf', 'man', 'nicht', 'parken'], p: '.', alt: [['Man', 'darf', 'hier', 'nicht', 'parken']], ar: 'ممنوع الركن هنا.', g: 'nicht قبل المصدر.' },
      { w: ['Wir', 'wollen', 'im', 'Sommer', 'nach', 'Kairo', 'fliegen'], p: '.', alt: [['Im', 'Sommer', 'wollen', 'wir', 'nach', 'Kairo', 'fliegen']], ar: 'نريد أن نسافر إلى القاهرة في الصيف.', g: 'القوس: wollen … fliegen.' },
      { w: ['Ich', 'komme', 'nicht,', 'weil', 'ich', 'lernen', 'muss'], p: '.', alt: [], ar: 'لن آتي لأنني يجب أن أذاكر.', g: 'في الجملة الفرعية الفعل الناقص في الآخر.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A1–A2', items: [
      { s: 'Ich kanne gut Deutsch sprechen.', f: 1, k: 'kann', w: 'ich ← kann، بدون نهاية.' },
      { s: 'Wir müsst heute früh aufstehen.', f: 1, k: 'müssen', w: 'wir ← müssen.' },
      { s: 'Darfst ich hier parken?', f: 0, k: 'Darf', w: 'ich ← darf.' },
      { s: 'Er willt Arzt werden.', f: 1, k: 'will', w: 'er ← will.' },
      { s: 'Sie möchtet einen Kaffee trinken.', f: 1, k: 'möchte', w: 'sie (مفرد) ← möchte.' },
      { s: 'Du sollt mehr Wasser trinken.', f: 1, k: 'sollst', w: 'du ← sollst.' },
      { s: 'Ich mag nicht Fisch essen.', f: 2, k: 'keinen', w: 'مع الاسم النكرة ← kein.' },
      { s: 'Mein Bruder können gut schwimmen.', f: 2, k: 'kann', w: 'er ← kann.' }
    ] },
    { id: 'u7', typ: 'mc', titel: 'Welcher Satz ist richtig?', ar: 'اختر الجملة الصحيحة', niveau: 'A1–B1', items: [
      { s: 'Welcher Satz ist richtig?', o: ['Ich muss heute arbeiten.', 'Ich muss arbeiten heute.', 'Ich arbeiten muss heute.'], a: 0, w: 'المصدر في آخر الجملة.' },
      { s: 'Welcher Satz ist richtig?', o: ['Kannst du mir helfen?', 'Du kannst mir helfen?', 'Kannst du helfen mir?'], a: 0, w: 'سؤال: الفعل الناقص أولًا، والمصدر آخرًا.' },
      { s: 'Welcher Satz ist richtig?', o: ['Morgen will ich ausschlafen.', 'Morgen ich will ausschlafen.', 'Morgen will ich schlafen aus.'], a: 0, w: 'الفعل الناقص ثانيًا، والمصدر المنفصل كاملًا في الآخر.' },
      { s: 'Welcher Satz ist richtig?', o: ['Wo kann ich bezahlen?', 'Wo ich kann bezahlen?', 'Wo kann bezahlen ich?'], a: 0, w: 'W-Frage: الفعل الناقص ثانيًا.' },
      { s: 'Welcher Satz ist richtig?', o: ['Ich darf keinen Zucker essen.', 'Ich darf nicht Zucker essen.', 'Ich darf essen keinen Zucker.'], a: 0, w: 'kein مع الاسم.' },
      { s: 'Welcher Satz ist richtig?', o: ['Er sagt, dass er arbeiten muss.', 'Er sagt, dass er muss arbeiten.', 'Er sagt, dass muss er arbeiten.'], a: 0, w: 'في الجملة الفرعية الفعل الناقص في الآخر.' },
      { s: 'Welcher Satz ist richtig?', o: ['Wir möchten ein Zimmer buchen.', 'Wir möchten buchen ein Zimmer.', 'Wir möchte ein Zimmer buchen.'], a: 0, w: 'wir ← möchten، والمصدر في الآخر.' },
      { s: 'Welcher Satz ist richtig?', o: ['Ich weiß nicht, ob ich kommen kann.', 'Ich weiß nicht, ob ich kann kommen.', 'Ich weiß nicht, ob kann ich kommen.'], a: 0, w: 'في الجملة الفرعية الفعل الناقص في الآخر.' }
    ] },
    { id: 'u8', typ: 'luecke', titel: 'Gemischt', ar: 'تمرين شامل', niveau: 'A2–B1', items: [
      { s: 'Gestern ___ ich lange warten. (müssen, Präteritum)', a: ['musste'], w: 'Präteritum: musste.' },
      { s: 'Als Kind ___ er nicht schwimmen. (können, Präteritum)', a: ['konnte'], w: 'Präteritum: konnte.' },
      { s: 'Du ___ mehr schlafen. (Ratschlag: sollen)', a: ['solltest'], w: 'نصيحة ← solltest.' },
      { s: '___ Sie mir bitte helfen? (höflich: können)', a: ['Könnten'], w: 'Konjunktiv II ← Könnten.' },
      { s: 'Ich lerne viel, damit ich die Prüfung bestehen ___. (können)', a: ['kann'], w: 'في الجملة الفرعية الفعل الناقص في الآخر.' },
      { s: 'Er sagt, dass wir hier nicht parken ___. (dürfen)', a: ['dürfen'], w: 'wir ← dürfen، في الآخر.' },
      { s: 'Früher ___ ich keinen Kaffee. (mögen, Präteritum)', a: ['mochte'], w: 'Präteritum: mochte.' },
      { s: 'Du ___ nicht kommen, wenn du keine Zeit hast. (müssen)', a: ['musst'], w: 'ليس ضروريًا ← nicht müssen.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Regeln im Deutschkurs', ar: 'قواعد في دورة اللغة', niveau: 'A1', stimme: 'w',
      saetze: [
        'Guten Morgen! Ich bin Frau Weber, Ihre Lehrerin.',
        'Der Kurs beginnt um neun Uhr, Sie **müssen** also pünktlich sein.',
        'Im Unterricht **dürfen** Sie das Handy nicht benutzen.',
        'Sie **können** aber in der Pause telefonieren.',
        'Wer krank ist, **soll** bitte die Schule anrufen.',
        'Sie **dürfen** im Kursraum Wasser trinken, aber nicht essen.',
        'Wer **möchte** heute die Wörter an die Tafel schreiben?',
        'Und jetzt **wollen** wir zusammen anfangen!'
      ],
      fragen: [
        { s: 'Wann beginnt der Kurs?', o: ['um neun Uhr', 'um acht Uhr', 'um zehn Uhr'], a: 0, w: 'Der Kurs beginnt um neun Uhr.' },
        { s: 'Wann darf man telefonieren?', o: ['in der Pause', 'im Unterricht', 'nie'], a: 0, w: 'Sie können aber in der Pause telefonieren.' },
        { s: 'Was soll man machen, wenn man krank ist?', o: ['die Schule anrufen', 'eine E-Mail schreiben', 'zum Kurs kommen'], a: 0, w: 'Wer krank ist, soll bitte die Schule anrufen.' },
        { s: 'Was darf man im Kursraum nicht?', o: ['essen', 'Wasser trinken', 'schreiben'], a: 0, w: 'Wasser trinken, aber nicht essen.' }
      ] },
    { id: 'h2', titel: 'Die neue Wohnung', ar: 'الشقة الجديدة', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        'Herr Ibrahim **möchte** mit seiner Familie in eine größere Wohnung ziehen.',
        'Heute **kann** er eine Wohnung im Stadtteil Linden besichtigen.',
        'Der Vermieter erklärt: In der Wohnung **darf** man nicht rauchen.',
        'Haustiere **dürfen** die Mieter nur mit Erlaubnis haben.',
        'Die Kaution **muss** man vor dem Einzug bezahlen.',
        'Herr Ibrahim fragt, ob die Kinder im Hof spielen **dürfen**.',
        'Der Vermieter sagt, dass sie dort spielen **können**, aber nicht nach acht Uhr abends.',
        'Herr Ibrahim **will** zuerst mit seiner Frau sprechen und morgen anrufen.'
      ],
      fragen: [
        { s: 'Wo ist die Wohnung?', o: ['in Linden', 'in der Innenstadt', 'in Kairo'], a: 0, w: 'eine Wohnung im Stadtteil Linden.' },
        { s: 'Was muss man vor dem Einzug bezahlen?', o: ['die Kaution', 'die erste Miete', 'den Strom'], a: 0, w: 'Die Kaution muss man vor dem Einzug bezahlen.' },
        { s: 'Bis wann dürfen die Kinder im Hof spielen?', o: ['bis acht Uhr abends', 'bis sechs Uhr', 'den ganzen Tag'], a: 0, w: 'aber nicht nach acht Uhr abends.' },
        { s: 'Was will Herr Ibrahim zuerst machen?', o: ['mit seiner Frau sprechen', 'den Vertrag unterschreiben', 'die Kaution bezahlen'], a: 0, w: 'Herr Ibrahim will zuerst mit seiner Frau sprechen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich ___ heute nicht kommen.', o: ['kann', 'kanne', 'können'], a: 0, w: 'ich ← kann.' },
    { typ: 'mc', s: '___ du Auto fahren?', o: ['Kannst', 'Kann', 'Könnt'], a: 0, w: 'du ← kannst.' },
    { typ: 'mc', s: 'Er ___ zum Zahnarzt gehen.', o: ['muss', 'musst', 'müsse'], a: 0, w: 'er ← muss.' },
    { typ: 'mc', s: 'Hier ___ man nicht rauchen.', o: ['darf', 'dürft', 'darfst'], a: 0, w: 'man = er ← darf.' },
    { typ: 'mc', s: 'Was ___ Sie bestellen?', o: ['möchten', 'möchtet', 'mag'], a: 0, w: 'Sie ← möchten.' },
    { typ: 'mc', s: 'Meine Kinder ___ keine Milch.', o: ['mögen', 'möchten', 'mag'], a: 0, w: 'يحبّون ← mögen.' },
    { typ: 'mc', s: 'Ihr ___ eure Hausaufgaben machen.', o: ['sollt', 'sollst', 'sollen'], a: 0, w: 'ihr ← sollt.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Wir wollen morgen einkaufen.', 'Wir wollen einkaufen morgen.', 'Wir einkaufen wollen morgen.'], a: 0, w: 'المصدر في آخر الجملة.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Darf ich das Fenster öffnen?', 'Darf ich öffnen das Fenster?', 'Ich darf das Fenster öffnen?'], a: 0, w: 'سؤال نعم أو لا.' },
    { typ: 'mc', s: 'Du ___ nicht warten, ich habe einen Schlüssel.', o: ['musst', 'darfst', 'willst'], a: 0, w: 'ليس ضروريًا ← nicht müssen.' },
    { typ: 'mc', s: '…, weil ich morgen früh ___ .', o: ['aufstehen muss', 'muss aufstehen', 'aufstehe muss'], a: 0, w: 'في الجملة الفرعية الفعل الناقص في الآخر.' },
    { typ: 'mc', s: 'Gestern ___ ich nicht schlafen.', o: ['konnte', 'kann', 'könnte'], a: 0, w: 'الماضي ← konnte.' },
    { typ: 'luecke', s: 'Ich ___ Lehrerin werden. (wollen)', a: ['will'], w: 'ich ← will.' },
    { typ: 'luecke', s: '___ ich Ihnen helfen? (dürfen)', a: ['Darf'], w: 'ich ← darf.' },
    { typ: 'luecke', s: 'Wir ___ jetzt gehen. (müssen)', a: ['müssen'], w: 'wir ← müssen.' },
    { typ: 'luecke', s: 'Er ___ ein Stück Kuchen. (möchten)', a: ['möchte'], w: 'er ← möchte.' },
    { typ: 'luecke', s: 'Was ___ ich tun? (sollen)', a: ['soll'], w: 'ich ← soll.' },
    { typ: 'luecke', s: '___ ihr schon Deutsch? (können)', a: ['Könnt'], w: 'ihr ← könnt.' },
    { typ: 'luecke', s: '___ du Fußball? (mögen)', a: ['Magst'], w: 'du ← magst.' },
    { typ: 'luecke', s: 'Sie ___ morgen nicht arbeiten. (müssen, Singular)', a: ['muss'], w: 'sie ← muss.' }
  ]
};
