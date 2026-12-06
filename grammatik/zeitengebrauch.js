/* Grammatiktrainer – Modul Zeitengebrauch (A2, Einheit 28)
   Präsens (auch Zukunft, seit), Perfekt (gesprochen), Präteritum (geschrieben; sein, haben, Modalverben), Plusquamperfekt, Futur I */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['zeitengebrauch'] = {
  id: 'zeitengebrauch', titel: 'Zeitengebrauch', ar: 'استخدام الأزمنة', niveau: 'A2–B1',
  intro: 'في الألمانية ستة أزمنة، لكن في الحياة اليومية نحتاج غالبًا ثلاثة: Präsens للحاضر وللمستقبل، و Perfekt للماضي في الكلام، و Präteritum للماضي في الكتابة ومع sein، haben، والأفعال الناقصة. وفي B1 نضيف Plusquamperfekt و Futur I. ستتعلّم هنا متى تستخدم كل زمن.',
  tabVerben: ['📅', 'التصريفات'],
  tabPraep: ['⏱️', 'كلمات زمنية'],
  verbenTitel: 'Stammformen wichtiger Verben',
  verbenAr: 'الصيغ الأساسية لأهم الأفعال حسب المستوى',
  verbenText: 'في العمود الثالث: Präteritum – Perfekt.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Signalwörter',
  praepAr: 'كلمات تدلّ على الزمن المناسب',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. الأفعال بخط عريض. انتبه إلى الزمن في كل جملة. ثم أجب عن الأسئلة. يمكنك إخفاء النص لتتدرّب على الفهم بالسمع فقط.',

  erklaerung: [
    { titel: 'Die Zeiten im Überblick', ar: 'الأزمنة على خط الزمن', svg: 'zeiten',
      text: 'انظر إلى خط الزمن: Präsens للآن وللمستقبل القريب، و Perfekt أو Präteritum للماضي، و Plusquamperfekt لما حدث قبل حدث آخر في الماضي، و Futur I للتوقّعات والوعود.',
      bsp: [['Heute **esse** ich Fisch.', 'اليوم آكل سمكًا.'],
            ['Gestern **habe** ich Fisch **gegessen**.', 'أمس أكلت سمكًا.'],
            ['Morgen **esse** ich wieder Fisch.', 'غدًا آكل سمكًا مرة أخرى.']] },
    { titel: 'Präsens', ar: 'المضارع: الآن ودائمًا والمستقبل', svg: '',
      text: 'نستخدم Präsens لما يحدث الآن، ولما يحدث دائمًا أو بانتظام، وللمستقبل إذا وُجدت كلمة زمنية مثل morgen أو nächste Woche.',
      bsp: [['Ich **lerne** gerade Deutsch.', 'أتعلّم الألمانية الآن.'],
            ['Wir **gehen** jeden Freitag in die Moschee.', 'نذهب إلى المسجد كل جمعة.'],
            ['Nächste Woche **fahre** ich nach Berlin.', 'الأسبوع القادم أسافر إلى برلين.']] },
    { titel: 'seit + Präsens', ar: 'seit مع المضارع', svg: '',
      text: 'إذا بدأ شيء في الماضي وما زال مستمرًا الآن، نستخدم seit مع Präsens وليس مع Perfekt. وهذا خطأ شائع عند المتكلّمين بالعربية.',
      bsp: [['Ich **wohne** seit drei Jahren in Hannover.', 'أسكن في هانوفر منذ ثلاث سنوات.'],
            ['Sie **lernt** seit einem Jahr Deutsch.', 'هي تتعلّم الألمانية منذ سنة.'],
            ['Wie lange **arbeiten** Sie schon hier?', 'منذ متى تعمل هنا؟']] },
    { titel: 'Perfekt: beim Sprechen', ar: 'Perfekt في الكلام', svg: '',
      text: 'عندما نحكي عن الماضي في الكلام اليومي، وفي الرسائل الشخصية والدردشة، نستخدم غالبًا Perfekt.',
      bsp: [['Was **hast** du am Wochenende **gemacht**?', 'ماذا فعلت في عطلة نهاية الأسبوع؟'],
            ['Ich **habe** meine Tante **besucht**.', 'زرت خالتي.'],
            ['Wir **sind** zusammen ins Kino **gegangen**.', 'ذهبنا معًا إلى السينما.']] },
    { titel: 'Präteritum: beim Schreiben', ar: 'Präteritum في الكتابة', svg: '',
      text: 'في النصوص المكتوبة مثل الأخبار والتقارير والحكايات نستخدم Präteritum. وفي الكلام أيضًا نستخدم Präteritum مع sein، haben، والأفعال الناقصة و es gab.',
      bsp: [['Es **war** einmal ein König.', 'كان يا ما كان ملك.'],
            ['Die Polizei **kam** sofort.', 'جاءت الشرطة فورًا.'],
            ['Gestern **war** ich krank und **konnte** nicht kommen.', 'أمس كنت مريضًا ولم أستطع أن آتي.']] },
    { titel: 'Perfekt und Präteritum zusammen', ar: 'الزمنان معًا في جملة واحدة', svg: '',
      text: 'في الكلام نخلط بين الزمنين بشكل طبيعي: Präteritum لـ sein، haben، والأفعال الناقصة، و Perfekt لباقي الأفعال.',
      bsp: [['Am Samstag **war** ich in Köln und **habe** den Dom **besichtigt**.', 'يوم السبت كنت في كولونيا وزرت الكاتدرائية.'],
            ['Ich **hatte** Hunger, also **habe** ich Pizza **bestellt**.', 'كنت جائعًا، فطلبت بيتزا.'],
            ['Wir **mussten** warten, aber dann **hat** der Arzt uns **geholfen**.', 'كان علينا أن ننتظر، لكن بعدها ساعدنا الطبيب.']] },
    { titel: 'Plusquamperfekt (B1)', ar: 'الماضي الأسبق', svg: '',
      text: 'نستخدم Plusquamperfekt لحدث وقع قبل حدث آخر في الماضي، وغالبًا مع nachdem. ونكوّنه بـ hatte أو war مع التصريف الثالث.',
      bsp: [['Nachdem ich **gegessen hatte**, bin ich spazieren gegangen.', 'بعد أن أكلت، تمشّيت.'],
            ['Als ich ankam, **war** der Zug schon **abgefahren**.', 'عندما وصلت، كان القطار قد غادر.'],
            ['Ich **hatte** meinen Schlüssel **vergessen**.', 'كنت قد نسيت مفتاحي.']] },
    { titel: 'Futur I (B1)', ar: 'المستقبل', svg: '',
      text: 'نستخدم Futur I (werden + المصدر) للتوقّعات والوعود والخطط البعيدة، وللتخمين في الحاضر مع wohl أو wahrscheinlich.',
      bsp: [['Morgen **wird** es **regnen**.', 'غدًا ستمطر.'],
            ['Ich **werde** dir **helfen**, versprochen!', 'سأساعدك، أعدك!'],
            ['Er ist nicht da. Er **wird** wohl krank **sein**.', 'هو ليس هنا. ربما هو مريض.']] }
  ],

  tabellen: [
    { titel: 'Sechs Zeiten', ar: 'الأزمنة الستة',
      kopf: ['Zeit', 'Beispiel', 'Gebrauch'],
      zeilen: [['Präsens', 'ich esse', 'الآن، دائمًا، المستقبل'], ['Perfekt', 'ich habe gegessen', 'الماضي في الكلام'], ['Präteritum', 'ich aß', 'الماضي في الكتابة'], ['Plusquamperfekt (B1)', 'ich hatte gegessen', 'قبل حدث في الماضي'], ['Futur I (B1)', 'ich werde essen', 'توقّع، وعد، تخمين'], ['Futur II (C1)', 'ich werde gegessen haben', 'سيكون قد حدث']] },
    { titel: 'Im Gespräch: Präteritum oder Perfekt?', ar: 'في الكلام: أيّ زمن؟',
      kopf: ['meist Präteritum', 'meist Perfekt'],
      zeilen: [['sein: ich war', 'gehen: ich bin gegangen'], ['haben: ich hatte', 'essen: ich habe gegessen'], ['Modalverben: ich konnte, ich musste', 'kaufen: ich habe gekauft'], ['es gab', 'sehen: ich habe gesehen'], ['wissen: ich wusste', 'fahren: ich bin gefahren'], ['denken: ich dachte (oft)', 'machen: ich habe gemacht']] },
    { titel: 'Präsens mit Zukunftsbedeutung', ar: 'المضارع بمعنى المستقبل',
      kopf: ['Zeitangabe', 'Beispiel'],
      zeilen: [['morgen', 'Morgen habe ich frei.'], ['übermorgen', 'Übermorgen kommt mein Bruder.'], ['nächste Woche', 'Nächste Woche beginnt der Kurs.'], ['bald', 'Bald ist Ramadan.'], ['im Sommer', 'Im Sommer fliegen wir nach Ägypten.'], ['in zwei Tagen', 'In zwei Tagen habe ich Prüfung.']] }
  ],

  // [Infinitiv, Arabisch, Präteritum – Perfekt, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['sein', 'يكون', 'war – ist gewesen', 'Ich **war** gestern zu Hause.', 'كنت أمس في البيت.'],
      ['haben', 'يملك', 'hatte – hat gehabt', 'Wir **hatten** keine Zeit.', 'لم يكن عندنا وقت.'],
      ['werden', 'يصبح', 'wurde – ist geworden', 'Es **wurde** dunkel.', 'أصبح الجو مظلمًا.'],
      ['gehen', 'يذهب', 'ging – ist gegangen', 'Er **ging** nach Hause.', 'ذهب إلى البيت.'],
      ['kommen', 'يأتي', 'kam – ist gekommen', 'Der Bus **kam** zu spät.', 'جاء الباص متأخّرًا.'],
      ['essen', 'يأكل', 'aß – hat gegessen', 'Wir **aßen** zusammen.', 'أكلنا معًا.'],
      ['trinken', 'يشرب', 'trank – hat getrunken', 'Sie **trank** einen Tee.', 'شربت شايًا.'],
      ['sehen', 'يرى', 'sah – hat gesehen', 'Ich **sah** einen Unfall.', 'رأيت حادثًا.'],
      ['lesen', 'يقرأ', 'las – hat gelesen', 'Er **las** die Zeitung.', 'قرأ الجريدة.'],
      ['schreiben', 'يكتب', 'schrieb – hat geschrieben', 'Sie **schrieb** einen Brief.', 'كتبت رسالة.'],
      ['fahren', 'يسافر / يركب', 'fuhr – ist gefahren', 'Wir **fuhren** ans Meer.', 'سافرنا إلى البحر.'],
      ['machen', 'يعمل', 'machte – hat gemacht', 'Ich **machte** eine Pause.', 'أخذت استراحة.'],
      ['arbeiten', 'يعمل', 'arbeitete – hat gearbeitet', 'Er **arbeitete** in einer Bank.', 'كان يعمل في بنك.'],
      ['wohnen', 'يسكن', 'wohnte – hat gewohnt', 'Wir **wohnten** in Gizeh.', 'كنّا نسكن في الجيزة.']
    ],
    a2: [
      ['geben', 'يعطي', 'gab – hat gegeben', 'Früher **gab** es hier einen Markt.', 'في الماضي كان هنا سوق.'],
      ['nehmen', 'يأخذ', 'nahm – hat genommen', 'Ich **nahm** ein Taxi.', 'أخذت تاكسي.'],
      ['finden', 'يجد', 'fand – hat gefunden', 'Sie **fand** eine Wohnung.', 'وجدت شقة.'],
      ['bleiben', 'يبقى', 'blieb – ist geblieben', 'Er **blieb** zu Hause.', 'بقي في البيت.'],
      ['helfen', 'يساعد', 'half – hat geholfen', 'Mein Nachbar **half** mir.', 'ساعدني جاري.'],
      ['sprechen', 'يتكلّم', 'sprach – hat gesprochen', 'Wir **sprachen** lange.', 'تكلّمنا طويلًا.'],
      ['treffen', 'يقابل', 'traf – hat getroffen', 'Ich **traf** meine Freundin.', 'قابلت صديقتي.'],
      ['denken', 'يفكّر', 'dachte – hat gedacht', 'Ich **dachte**, du kommst nicht.', 'ظننت أنك لن تأتي.'],
      ['bringen', 'يُحضر', 'brachte – hat gebracht', 'Er **brachte** Blumen mit.', 'أحضر معه ورودًا.'],
      ['wissen', 'يعرف', 'wusste – hat gewusst', 'Das **wusste** ich nicht.', 'لم أكن أعرف ذلك.'],
      ['kennen', 'يعرف', 'kannte – hat gekannt', 'Niemand **kannte** ihn.', 'لم يعرفه أحد.'],
      ['schlafen', 'ينام', 'schlief – hat geschlafen', 'Das Baby **schlief** sofort.', 'نام الرضيع فورًا.'],
      ['liegen', 'يرقد / يقع', 'lag – hat gelegen', 'Das Handy **lag** auf dem Tisch.', 'كان الهاتف على الطاولة.'],
      ['sitzen', 'يجلس', 'saß – hat gesessen', 'Wir **saßen** im Garten.', 'جلسنا في الحديقة.'],
      ['stehen', 'يقف', 'stand – hat gestanden', 'Er **stand** an der Tür.', 'وقف عند الباب.'],
      ['fliegen', 'يطير', 'flog – ist geflogen', 'Sie **flog** nach Kairo.', 'سافرت بالطائرة إلى القاهرة.'],
      ['laufen', 'يجري', 'lief – ist gelaufen', 'Das Kind **lief** zur Mutter.', 'جرى الطفل إلى أمه.'],
      ['anrufen', 'يتصل', 'rief an – hat angerufen', 'Sie **rief** mich **an**.', 'اتصلت بي.']
    ],
    b1: [
      ['beginnen', 'يبدأ', 'begann – hat begonnen', 'Der Film **begann** um acht.', 'بدأ الفيلم الساعة الثامنة.'],
      ['bitten', 'يرجو', 'bat – hat gebeten', 'Er **bat** mich um Hilfe.', 'طلب مني المساعدة.'],
      ['ziehen', 'ينتقل / يسحب', 'zog – ist / hat gezogen', 'Wir **zogen** nach Bremen.', 'انتقلنا إلى بريمن.'],
      ['verlieren', 'يفقد', 'verlor – hat verloren', 'Ich **verlor** meinen Pass.', 'فقدت جواز سفري.'],
      ['gewinnen', 'يفوز', 'gewann – hat gewonnen', 'Ägypten **gewann** das Spiel.', 'فازت مصر بالمباراة.'],
      ['schließen', 'يغلق', 'schloss – hat geschlossen', 'Sie **schloss** die Tür.', 'أغلقت الباب.'],
      ['sterben', 'يموت', 'starb – ist gestorben', 'Mein Großvater **starb** 2019.', 'توفّي جدّي سنة 2019.'],
      ['vergessen', 'ينسى', 'vergaß – hat vergessen', 'Ich **vergaß** den Termin.', 'نسيت الموعد.'],
      ['empfehlen', 'ينصح', 'empfahl – hat empfohlen', 'Der Arzt **empfahl** mir Ruhe.', 'نصحني الطبيب بالراحة.'],
      ['entscheiden', 'يقرّر', 'entschied – hat entschieden', 'Sie **entschied** sich für Deutschland.', 'قرّرت أن تختار ألمانيا.'],
      ['fallen', 'يسقط', 'fiel – ist gefallen', 'Das Glas **fiel** auf den Boden.', 'سقط الكوب على الأرض.'],
      ['halten', 'يمسك / يتوقّف', 'hielt – hat gehalten', 'Der Bus **hielt** vor der Schule.', 'توقّف الباص أمام المدرسة.'],
      ['rufen', 'ينادي', 'rief – hat gerufen', 'Er **rief** die Polizei.', 'استدعى الشرطة.'],
      ['singen', 'يغنّي', 'sang – hat gesungen', 'Die Kinder **sangen** ein Lied.', 'غنّى الأطفال أغنية.'],
      ['springen', 'يقفز', 'sprang – ist gesprungen', 'Der Hund **sprang** ins Wasser.', 'قفز الكلب في الماء.'],
      ['tragen', 'يحمل / يرتدي', 'trug – hat getragen', 'Sie **trug** ein blaues Kleid.', 'ارتدت فستانًا أزرق.'],
      ['verlassen', 'يغادر', 'verließ – hat verlassen', 'Er **verließ** das Haus früh.', 'غادر البيت مبكرًا.'],
      ['werfen', 'يرمي', 'warf – hat geworfen', 'Er **warf** den Ball.', 'رمى الكرة.'],
      ['waschen', 'يغسل', 'wusch – hat gewaschen', 'Sie **wusch** die Wäsche.', 'غسلت الغسيل.'],
      ['steigen', 'يرتفع / يصعد', 'stieg – ist gestiegen', 'Die Preise **stiegen** stark.', 'ارتفعت الأسعار كثيرًا.']
    ]
  },

  // [Signalwort, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['jetzt, gerade, im Moment', 'الآن', 'Ich **koche** gerade.', 'أطبخ الآن.', '', 'Präsens'],
    ['immer, oft, jeden Tag', 'دائمًا، كثيرًا، كل يوم', 'Er **trinkt** jeden Morgen Kaffee.', 'يشرب القهوة كل صباح.', '', 'Präsens'],
    ['seit', 'منذ (وما زال)', 'Ich **lebe** seit 2021 in Deutschland.', 'أعيش في ألمانيا منذ 2021.', '', 'Präsens!'],
    ['morgen, nächste Woche, bald', 'غدًا، الأسبوع القادم، قريبًا', 'Morgen **besuche** ich dich.', 'غدًا أزورك.', '', 'Präsens'],
    ['gestern, letzte Woche, vor einem Jahr', 'أمس، الأسبوع الماضي، منذ سنة', 'Letzte Woche **habe** ich einen Job **gefunden**.', 'الأسبوع الماضي وجدت عملًا.', '', 'Perfekt (gesprochen)'],
    ['schon, noch nicht, schon mal', 'بالفعل، ليس بعد، من قبل', '**Hast** du schon **gegessen**?', 'هل أكلت بالفعل؟', '', 'Perfekt'],
    ['früher, damals, als Kind', 'في الماضي، آنذاك', 'Früher **war** hier ein Park.', 'في الماضي كان هنا حديقة.', '', 'Präteritum / Perfekt'],
    ['es war einmal', 'كان يا ما كان', 'Es **war** einmal ein armer Fischer.', 'كان يا ما كان صيّاد فقير.', '', 'Präteritum (Märchen)'],
    ['nachdem', 'بعد أن', 'Nachdem er **angekommen war**, rief er an.', 'بعد أن وصل، اتصل.', '', 'Plusquamperfekt (B1)'],
    ['in Zukunft, später, in zehn Jahren', 'في المستقبل، لاحقًا', 'In zehn Jahren **werde** ich ein Restaurant **haben**.', 'بعد عشر سنوات سيكون عندي مطعم.', '', 'Futur I (B1)'],
    ['wohl, wahrscheinlich', 'ربما، على الأرجح', 'Sie **wird** wohl im Stau **stehen**.', 'ربما هي عالقة في الزحام.', '', 'Futur I = Vermutung']
  ],
  praepHinweis: 'الكلمة الزمنية تساعدك على اختيار الزمن، لكن انتبه: seit ← Präsens، و morgen ← غالبًا Präsens.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Zeit passt?', ar: 'اختر الفعل في الزمن المناسب', niveau: 'A2', items: [
      { s: 'Gestern ___ ich meine Oma besucht.', o: ['habe', 'hatte', 'werde'], a: 0, w: 'gestern + Perfekt.' },
      { s: 'Morgen ___ ich nach Hamburg.', o: ['fahre', 'bin gefahren', 'fuhr'], a: 0, w: 'morgen + Präsens.' },
      { s: 'Ich ___ seit zwei Jahren in Hannover.', o: ['wohne', 'habe gewohnt', 'wohnte'], a: 0, w: 'seit + Präsens.' },
      { s: 'Letzte Woche ___ ich krank.', o: ['war', 'bin', 'habe gewesen'], a: 0, w: 'sein ← Präteritum.' },
      { s: 'Im Moment ___ meine Schwester in Kairo.', o: ['studiert', 'hat studiert', 'studierte'], a: 0, w: 'im Moment ← Präsens.' },
      { s: '___ du schon mal in Berlin?', o: ['Warst', 'Bist', 'Wirst'], a: 0, w: 'schon mal + sein ← warst.' },
      { s: 'Früher ___ ich nicht gut schwimmen.', o: ['konnte', 'kann', 'habe gekonnt'], a: 0, w: 'Modalverb ← Präteritum.' },
      { s: 'Nächstes Jahr ___ wir heiraten.', o: ['wollen', 'wollten', 'haben gewollt'], a: 0, w: 'المستقبل ← Präsens.' }
    ] },
    { id: 'u2', typ: 'sortieren', titel: 'Im Gespräch: Präteritum oder Perfekt?', ar: 'صنّف: ماذا نستخدم غالبًا في الكلام؟', niveau: 'A2',
      gruppen: ['meist Präteritum', 'meist Perfekt'], items: [
      { s: '*sein*', a: 0, w: 'war.' },
      { s: '*kaufen*', a: 1, w: 'habe gekauft.' },
      { s: '*haben*', a: 0, w: 'hatte.' },
      { s: '*gehen*', a: 1, w: 'bin gegangen.' },
      { s: '*können*', a: 0, w: 'konnte.' },
      { s: '*essen*', a: 1, w: 'habe gegessen.' },
      { s: '*es gibt*', a: 0, w: 'es gab.' },
      { s: '*schreiben*', a: 1, w: 'habe geschrieben.' },
      { s: '*müssen*', a: 0, w: 'musste.' },
      { s: '*fahren*', a: 1, w: 'bin gefahren.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Präteritum im Gespräch', ar: 'اكتب الصيغة في Präteritum', niveau: 'A2', items: [
      { s: 'Gestern ___ ich keine Zeit. (haben)', a: ['hatte'], w: 'haben ← hatte.' },
      { s: 'Wo ___ du am Wochenende? (sein)', a: ['warst'], w: 'du ← warst.' },
      { s: 'Wir ___ lange warten. (müssen)', a: ['mussten'], w: 'wir ← mussten.' },
      { s: 'Früher ___ es hier keinen Supermarkt. (geben)', a: ['gab'], w: 'es gibt ← es gab.' },
      { s: 'Das ___ ich nicht. (wissen)', a: ['wusste'], w: 'wissen ← wusste.' },
      { s: 'Ihr ___ sehr müde. (sein)', a: ['wart'], w: 'ihr ← wart.' },
      { s: 'Meine Eltern ___ ein kleines Geschäft. (haben)', a: ['hatten'], w: 'sie ← hatten.' },
      { s: 'Ich ___ leider nicht kommen. (können)', a: ['konnte'], w: 'ich ← konnte.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'seit oder vor?', ar: 'seit مع المضارع، و vor مع الماضي', niveau: 'A2', items: [
      { s: 'Ich ___ seit fünf Jahren Taxifahrer.', o: ['bin', 'war', 'bin gewesen'], a: 0, w: 'seit + Präsens.' },
      { s: 'Ich bin ___ fünf Jahren nach Deutschland gekommen.', o: ['vor', 'seit', 'in'], a: 0, w: 'حدث منتهٍ ← vor.' },
      { s: 'Wir ___ uns seit der Schule.', o: ['kennen', 'kannten', 'haben gekannt'], a: 0, w: 'seit + Präsens.' },
      { s: '___ drei Monaten habe ich meine Prüfung bestanden.', o: ['Vor', 'Seit', 'Ab'], a: 0, w: 'حدث منتهٍ ← vor.' },
      { s: 'Wie lange ___ du schon Deutsch?', o: ['lernst', 'hast gelernt', 'lerntest'], a: 0, w: 'schon + Präsens.' },
      { s: 'Sie ___ seit gestern Fieber.', o: ['hat', 'hatte', 'hat gehabt'], a: 0, w: 'seit + Präsens.' },
      { s: '___ einer Woche wohnen wir in einer neuen Wohnung.', o: ['Seit', 'Vor', 'Nach'], a: 0, w: 'مستمر ← Seit.' },
      { s: 'Er hat ___ zwei Tagen angerufen.', o: ['vor', 'seit', 'ab'], a: 0, w: 'حدث منتهٍ ← vor.' }
    ] },
    { id: 'u5', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'A2–B1', items: [
      { w: ['Ich', 'lerne', 'seit', 'einem', 'Jahr', 'Deutsch'], p: '.', alt: [['Seit', 'einem', 'Jahr', 'lerne', 'ich', 'Deutsch']], ar: 'أتعلّم الألمانية منذ سنة.', g: 'seit + Präsens.' },
      { w: ['Gestern', 'war', 'ich', 'beim', 'Arzt'], p: '.', alt: [['Ich', 'war', 'gestern', 'beim', 'Arzt']], ar: 'أمس كنت عند الطبيب.', g: 'sein ← Präteritum.' },
      { w: ['Wir', 'haben', 'am', 'Sonntag', 'gegrillt'], p: '.', alt: [['Am', 'Sonntag', 'haben', 'wir', 'gegrillt']], ar: 'شوينا يوم الأحد.', g: 'Perfekt.' },
      { w: ['Morgen', 'fliege', 'ich', 'nach', 'Kairo'], p: '.', alt: [['Ich', 'fliege', 'morgen', 'nach', 'Kairo']], ar: 'غدًا أسافر إلى القاهرة.', g: 'morgen + Präsens.' },
      { w: ['Morgen', 'wird', 'es', 'schneien'], p: '.', alt: [['Es', 'wird', 'morgen', 'schneien']], ar: 'غدًا ستتساقط الثلوج.', g: 'Futur I: توقّع.' },
      { w: ['Der', 'Zug', 'war', 'schon', 'abgefahren'], p: '.', alt: [], ar: 'كان القطار قد غادر بالفعل.', g: 'Plusquamperfekt.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الفعل في الزمن الخطأ', niveau: 'A2', items: [
      { s: 'Früher war ich sehr schüchtern, aber jetzt war ich mutig.', f: 7, k: 'bin', w: 'jetzt ← Präsens.' },
      { s: 'Gestern bin ich krank und konnte nicht arbeiten.', f: 1, k: 'war', w: 'gestern ← war.' },
      { s: 'Letztes Jahr fliege ich nach Ägypten.', f: 2, k: 'flog', w: 'letztes Jahr ← الماضي.' },
      { s: 'Morgen war ich beim Arzt, ich habe einen Termin um zehn.', f: 1, k: 'bin', w: 'morgen ← Präsens.' },
      { s: 'Ich wohne seit 2020 in Deutschland, vorher wohne ich in Gizeh.', f: 7, k: 'wohnte', w: 'vorher ← الماضي.' },
      { s: 'Es gibt früher hier einen kleinen Laden.', f: 1, k: 'gab', w: 'früher ← es gab.' },
      { s: 'Im Moment arbeitete ich in einem Restaurant.', f: 2, k: 'arbeite', w: 'im Moment ← Präsens.' },
      { s: 'Ich kann gestern nicht kommen, weil ich arbeiten musste.', f: 1, k: 'konnte', w: 'gestern ← konnte.' }
    ] },
    { id: 'u7', typ: 'mc', titel: 'Gesprochen oder geschrieben?', ar: 'اختر الجملة الأنسب للموقف', niveau: 'A2', items: [
      { s: 'Du erzählst einer Freundin am Telefon:', o: ['Ich habe gestern einen tollen Film gesehen.', 'Ich sah gestern einen tollen Film.', 'Ich werde gestern einen Film sehen.'], a: 0, w: 'كلام ← Perfekt.' },
      { s: 'In der Zeitung steht:', o: ['Der Präsident besuchte gestern Kairo.', 'Der Präsident hat gestern Kairo besucht, echt!', 'Der Präsident besucht gestern Kairo.'], a: 0, w: 'جريدة ← Präteritum.' },
      { s: 'Ein Märchen beginnt so:', o: ['Es war einmal eine Prinzessin.', 'Es ist einmal eine Prinzessin gewesen.', 'Es ist einmal eine Prinzessin.'], a: 0, w: 'حكاية ← Präteritum.' },
      { s: 'Du schreibst eine WhatsApp-Nachricht:', o: ['Bin gut angekommen!', 'Ich kam gut an.', 'Ich werde gut ankommen gestern.'], a: 0, w: 'دردشة ← Perfekt.' },
      { s: 'Du erzählst im Kurs:', o: ['Am Wochenende war ich müde und habe viel geschlafen.', 'Am Wochenende bin ich müde gewesen und schlief viel.', 'Am Wochenende werde ich müde.'], a: 0, w: 'war + Perfekt.' },
      { s: 'Ein Polizeibericht:', o: ['Der Fahrer verlor die Kontrolle über das Auto.', 'Der Fahrer hat total die Kontrolle verloren, oh nein!', 'Der Fahrer verliert gestern die Kontrolle.'], a: 0, w: 'تقرير ← Präteritum.' },
      { s: 'Du sprichst mit dem Arzt:', o: ['Ich hatte drei Tage Fieber.', 'Ich habe drei Tage Fieber gehabt gewesen.', 'Ich werde drei Tage Fieber.'], a: 0, w: 'haben ← hatte.' },
      { s: 'Du erzählst deinem Kollegen:', o: ['Ich konnte gestern nicht schlafen.', 'Ich habe gestern nicht schlafen gekonnt.', 'Ich kann gestern nicht schlafen.'], a: 0, w: 'Modalverb ← Präteritum.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Plusquamperfekt und Futur I (B1)', ar: 'الماضي الأسبق والمستقبل', niveau: 'B1', items: [
      { s: 'Nachdem ich die Hausaufgaben ___, habe ich ferngesehen.', o: ['gemacht hatte', 'gemacht habe', 'mache'], a: 0, w: 'nachdem + Plusquamperfekt.' },
      { s: 'Als wir ankamen, ___ der Film schon ___.', o: ['hatte … begonnen', 'hat … begonnen', 'wird … beginnen'], a: 0, w: 'قبل حدث في الماضي.' },
      { s: 'Ich ___ dich morgen bestimmt anrufen. Versprochen!', o: ['werde', 'wurde', 'würde'], a: 0, w: 'وعد ← werde.' },
      { s: 'Ali ist nicht im Kurs. Er ___ wohl krank sein.', o: ['wird', 'wurde', 'hat'], a: 0, w: 'تخمين ← wird … sein.' },
      { s: 'Sie ___ schon nach Hause gegangen, als ich kam.', o: ['war', 'ist', 'hatte'], a: 0, w: 'gehen ← war gegangen.' },
      { s: 'In zehn Jahren ___ es mehr Elektroautos geben.', o: ['wird', 'wurde', 'ist'], a: 0, w: 'توقّع ← wird.' },
      { s: 'Ich ___ meinen Schlüssel vergessen und musste klingeln.', o: ['hatte', 'habe', 'werde'], a: 0, w: 'Plusquamperfekt.' },
      { s: 'Keine Sorge, du ___ die Prüfung bestimmt bestehen.', o: ['wirst', 'wurdest', 'bist'], a: 0, w: 'توقّع ← wirst.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Gestern, heute, morgen', ar: 'أمس واليوم وغدًا', niveau: 'A2', stimme: 'w',
      saetze: [
        'Ich **heiße** Amira und **komme** aus Alexandria.',
        'Früher **war** ich Lehrerin an einer Grundschule.',
        'Vor vier Jahren **bin** ich mit meinem Mann nach Deutschland **gekommen**.',
        'Am Anfang **konnte** ich kein Wort Deutsch, das **war** schwer.',
        'Seit zwei Jahren **arbeite** ich in einem Kindergarten in Hannover.',
        'Letzten Monat **habe** ich die B1-Prüfung **bestanden**.',
        'Nächstes Jahr **mache** ich eine Ausbildung zur Erzieherin.',
        'Ich glaube, ich **werde** in Deutschland glücklich **sein**.'
      ],
      fragen: [
        { s: 'Was war Amira früher von Beruf?', o: ['Lehrerin', 'Erzieherin', 'Ärztin'], a: 0, w: 'Früher war ich Lehrerin.' },
        { s: 'Wann ist sie nach Deutschland gekommen?', o: ['vor vier Jahren', 'vor zwei Jahren', 'letzten Monat'], a: 0, w: 'Vor vier Jahren bin ich … gekommen.' },
        { s: 'Wo arbeitet sie jetzt?', o: ['in einem Kindergarten', 'in einer Grundschule', 'in einem Krankenhaus'], a: 0, w: 'Seit zwei Jahren arbeite ich in einem Kindergarten.' },
        { s: 'Was macht sie nächstes Jahr?', o: ['eine Ausbildung', 'die B1-Prüfung', 'eine Reise nach Ägypten'], a: 0, w: 'Nächstes Jahr mache ich eine Ausbildung.' }
      ] },
    { id: 'h2', titel: 'Zeitungsmeldung: Feuer in der Bäckerei', ar: 'خبر في الجريدة: حريق في المخبز', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        'Am Montagmorgen **brannte** es in einer Bäckerei in der Innenstadt.',
        'Ein Mitarbeiter **bemerkte** das Feuer gegen fünf Uhr.',
        'Er **rief** sofort die Feuerwehr.',
        'Die Feuerwehr **kam** nach wenigen Minuten und **löschte** das Feuer.',
        'Niemand **wurde** verletzt.',
        'Nach Angaben der Polizei **hatte** ein alter Ofen das Feuer **verursacht**.',
        'Die Bäckerei **bleibt** bis Ende der Woche geschlossen.',
        'Der Besitzer sagt: Wir **werden** schnell wieder **öffnen**.'
      ],
      fragen: [
        { s: 'Wann hat es gebrannt?', o: ['am Montagmorgen', 'am Sonntagabend', 'am Freitag'], a: 0, w: 'Am Montagmorgen brannte es.' },
        { s: 'Wer hat die Feuerwehr gerufen?', o: ['ein Mitarbeiter', 'der Besitzer', 'ein Kunde'], a: 0, w: 'Ein Mitarbeiter … rief sofort die Feuerwehr.' },
        { s: 'Was war der Grund für das Feuer?', o: ['ein alter Ofen', 'eine Zigarette', 'ein Kurzschluss im Auto'], a: 0, w: 'hatte ein alter Ofen das Feuer verursacht.' },
        { s: 'Wie lange bleibt die Bäckerei geschlossen?', o: ['bis Ende der Woche', 'einen Monat', 'nur einen Tag'], a: 0, w: 'bleibt bis Ende der Woche geschlossen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich ___ seit drei Monaten in Köln.', o: ['wohne', 'habe gewohnt', 'wohnte'], a: 0, w: 'seit + Präsens.' },
    { typ: 'mc', s: 'Gestern ___ ich einen Kuchen gebacken.', o: ['habe', 'bin', 'werde'], a: 0, w: 'Perfekt mit haben.' },
    { typ: 'mc', s: 'Letzte Woche ___ ich keine Zeit.', o: ['hatte', 'habe', 'hätte'], a: 0, w: 'haben ← hatte.' },
    { typ: 'mc', s: 'Nächsten Montag ___ der Kurs.', o: ['beginnt', 'begann', 'hat begonnen'], a: 0, w: 'Zukunft ← Präsens.' },
    { typ: 'mc', s: 'Es ___ einmal ein kleines Mädchen.', o: ['war', 'ist', 'wird'], a: 0, w: 'Märchen ← war.' },
    { typ: 'mc', s: 'Früher ___ es hier keinen Bahnhof.', o: ['gab', 'gibt', 'gegeben'], a: 0, w: 'es gab.' },
    { typ: 'mc', s: 'Im Gespräch sagt man meistens:', o: ['Ich habe Pizza gegessen.', 'Ich aß Pizza.', 'Ich esse gestern Pizza.'], a: 0, w: 'Perfekt.' },
    { typ: 'mc', s: 'In der Zeitung liest man:', o: ['Der Minister reiste nach Paris.', 'Der Minister ist nach Paris gereist, echt toll.', 'Der Minister reist gestern nach Paris.'], a: 0, w: 'Präteritum.' },
    { typ: 'mc', s: '___ zwei Jahren habe ich geheiratet.', o: ['Vor', 'Seit', 'In'], a: 0, w: 'حدث منتهٍ ← vor.' },
    { typ: 'mc', s: 'Nachdem er gegessen ___, ging er schlafen.', o: ['hatte', 'hat', 'wird'], a: 0, w: 'Plusquamperfekt.' },
    { typ: 'mc', s: 'Morgen ___ es wahrscheinlich regnen.', o: ['wird', 'wurde', 'hat'], a: 0, w: 'Futur I.' },
    { typ: 'mc', s: 'Ich ___ gestern nicht kommen.', o: ['konnte', 'kann', 'könnte'], a: 0, w: 'Präteritum.' },
    { typ: 'luecke', s: 'Gestern ___ ich beim Friseur. (sein)', a: ['war'], w: 'sein ← war.' },
    { typ: 'luecke', s: 'Wir ___ seit 2022 verheiratet. (sein)', a: ['sind'], w: 'seit + Präsens.' },
    { typ: 'luecke', s: 'Am Wochenende ___ ich viel gelesen. (haben)', a: ['habe'], w: 'Perfekt.' },
    { typ: 'luecke', s: 'Letztes Jahr ___ wir nach Assuan gereist. (sein)', a: ['sind'], w: 'reisen ← sein.' },
    { typ: 'luecke', s: 'Früher ___ ich keinen Computer. (haben)', a: ['hatte'], w: 'haben ← hatte.' },
    { typ: 'luecke', s: 'Morgen ___ ich frei. (haben)', a: ['habe'], w: 'Zukunft ← Präsens.' },
    { typ: 'luecke', s: 'Er ___ wohl im Stau stehen. (werden)', a: ['wird'], w: 'Vermutung ← wird.' },
    { typ: 'luecke', s: 'Als ich ankam, ___ die Party schon zu Ende. (sein)', a: ['war'], w: 'sein ← war.' }
  ]
};
