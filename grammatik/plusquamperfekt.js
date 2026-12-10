/* Grammatiktrainer – Modul Plusquamperfekt (B1, Einheit 50)
   hatte/war + Partizip II, Vorvergangenheit, nachdem, Modalverben (B2) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['plusquamperfekt'] = {
  id: 'plusquamperfekt', titel: 'Plusquamperfekt', ar: 'الماضي التام', niveau: 'B1',
  intro: 'زمن Plusquamperfekt هو الماضي قبل الماضي. نستخدمه عندما نحكي عن حدثين في الماضي، والحدث الأول حدث قبل الثاني. يتكوّن من hatte أو war مع التصريف الثالث، مثل ich hatte gegessen أو er war gegangen.',
  tabVerben: ['🧳', 'الأفعال مع war'],
  tabPraep: ['⏪', 'كلمات الترتيب'],
  verbenTitel: 'Verben mit „sein“ im Plusquamperfekt',
  verbenAr: 'الأفعال التي تأخذ war حسب المستوى',
  verbenText: 'هذه الأفعال تأخذ war، والباقي يأخذ hatte. في العمود الثالث الشكل مع er.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Wörter für die Reihenfolge',
  praepAr: 'كلمات تبيّن أي حدث جاء أولًا',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. أفعال Plusquamperfekt بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Vor der Vergangenheit', ar: 'الماضي قبل الماضي', svg: 'plusquam',
      text: 'عندنا حدثان في الماضي. الحدث الذي جاء أولًا نكتبه بـ Plusquamperfekt، والحدث الثاني بـ Präteritum أو Perfekt. هكذا يفهم القارئ الترتيب.',
      bsp: [['Als ich zum Bahnhof kam, **war** der Zug schon **abgefahren**.', 'عندما وصلت إلى المحطة كان القطار قد غادر بالفعل.'],
            ['Ich **hatte** schon **gegessen**, deshalb hatte ich keinen Hunger.', 'كنت قد أكلت، لذلك لم أكن جائعًا.'],
            ['Er war müde, denn er **hatte** schlecht **geschlafen**.', 'كان متعبًا لأنه كان قد نام نومًا سيئًا.']] },
    { titel: 'hatte + Partizip II', ar: 'التكوين مع hatte', svg: '',
      text: 'معظم الأفعال تأخذ hatte. الفعل hatte في المكان الثاني، والتصريف الثالث في آخر الجملة. هذه نفس قاعدة Perfekt، لكن haben يكون في Präteritum.',
      bsp: [['Ich **hatte** die Hausaufgaben **gemacht**.', 'كنت قد عملت الواجب.'],
            ['Wir **hatten** das Hotel online **gebucht**.', 'كنا قد حجزنا الفندق على الإنترنت.'],
            ['**Hattest** du den Brief schon **gelesen**?', 'هل كنت قد قرأت الرسالة بالفعل؟']] },
    { titel: 'war + Partizip II', ar: 'التكوين مع war', svg: '',
      text: 'الأفعال التي تأخذ sein في Perfekt تأخذ war في Plusquamperfekt. هذه أفعال الحركة من مكان إلى مكان، وأفعال تغيّر الحالة، مثل einschlafen، وأيضًا sein، bleiben، passieren.',
      bsp: [['Sie **war** schon nach Hause **gegangen**.', 'كانت قد ذهبت إلى البيت بالفعل.'],
            ['Wir **waren** früh **aufgestanden**.', 'كنا قد استيقظنا مبكرًا.'],
            ['Was **war** vorher **passiert**?', 'ماذا كان قد حدث قبل ذلك؟']] },
    { titel: 'Die Formen', ar: 'التصريف', svg: '',
      text: 'نصرّف فقط hatte أو war حسب الفاعل. التصريف الثالث لا يتغيّر أبدًا.',
      bsp: [['Du **hattest** den Termin **vergessen**.', 'كنت قد نسيت الموعد.'],
            ['Ihr **wart** schon **losgefahren**.', 'كنتم قد انطلقتم بالفعل.'],
            ['Die Gäste **hatten** schon **gegessen**.', 'الضيوف كانوا قد أكلوا بالفعل.']] },
    { titel: 'nachdem + Plusquamperfekt', ar: 'بعد أن', svg: '',
      text: 'بعد nachdem يأتي غالبًا Plusquamperfekt، وفي الجملة الرئيسية Präteritum. الفعل المصرَّف في الجملة الفرعية يأتي في آخرها. وإذا بدأنا بالجملة الفرعية، يأتي فعل الجملة الرئيسية مباشرة بعد الفاصلة.',
      bsp: [['**Nachdem** ich **gefrühstückt hatte**, ging ich zur Arbeit.', 'بعد أن أفطرت ذهبت إلى العمل.'],
            ['Er rief mich an, **nachdem** er **angekommen war**.', 'اتصل بي بعد أن وصل.'],
            ['**Nachdem** wir die Wohnung **gefunden hatten**, zogen wir um.', 'بعد أن وجدنا الشقة انتقلنا.']] },
    { titel: 'bevor, als, weil', ar: 'مع روابط أخرى', svg: '',
      text: 'مع bevor يكون الحدث الأول في الجملة الرئيسية. ومع als أو weil يمكن أن يأتي Plusquamperfekt في أي جملة، المهم أن يكون الحدث الذي جاء أولًا.',
      bsp: [['Ich **hatte** alles **vorbereitet**, **bevor** die Gäste kamen.', 'كنت قد جهّزت كل شيء قبل أن يأتي الضيوف.'],
            ['**Als** ich ankam, **hatte** der Film schon **begonnen**.', 'عندما وصلت كان الفيلم قد بدأ.'],
            ['Sie war traurig, **weil** sie die Prüfung nicht **bestanden hatte**.', 'كانت حزينة لأنها لم تنجح في الامتحان.']] },
    { titel: 'schon, noch nie, vorher', ar: 'كلمات تساعد', svg: '',
      text: 'كلمات مثل schon، noch nie، vorher، zuvor تأتي كثيرًا مع Plusquamperfekt. هي تبيّن أن الحدث كان قبل لحظة معيّنة في الماضي.',
      bsp: [['Ich **hatte** **noch nie** Schnee **gesehen**.', 'لم أكن قد رأيت الثلج من قبل.'],
            ['Er **war** **vorher** in Deutschland **gewesen**.', 'كان قد زار ألمانيا من قبل.'],
            ['Der Unterricht **hatte** **schon** **angefangen**.', 'الدرس كان قد بدأ بالفعل.']] },
    { titel: 'Modalverben (B2)', ar: 'مع الأفعال المساعدة', svg: '',
      text: 'مع الأفعال المساعدة نستخدم hatte مع مصدرين في آخر الجملة، مثل hatte arbeiten müssen. هذا الشكل نادر ومستواه B2. في الحياة اليومية نقول غالبًا musste arbeiten.',
      bsp: [['Er **hatte** lange **warten müssen**.', 'كان قد اضطر إلى الانتظار طويلًا.'],
            ['Ich **hatte** nicht **kommen können**.', 'لم أكن قد استطعت المجيء.'],
            ['Wir **hatten** früh **aufstehen müssen**.', 'كنا قد اضطررنا إلى الاستيقاظ مبكرًا.']] }
  ],

  tabellen: [
    { titel: 'Konjugation', ar: 'التصريف',
      kopf: ['Person', 'mit hatte', 'mit war'],
      zeilen: [['ich', '**hatte** gearbeitet', '**war** gekommen'], ['du', '**hattest** gearbeitet', '**warst** gekommen'], ['er / sie / es', '**hatte** gearbeitet', '**war** gekommen'], ['wir', '**hatten** gearbeitet', '**waren** gekommen'], ['ihr', '**hattet** gearbeitet', '**wart** gekommen'], ['sie / Sie', '**hatten** gearbeitet', '**waren** gekommen']] },
    { titel: 'Drei Vergangenheitsformen', ar: 'مقارنة أزمنة الماضي',
      kopf: ['Zeitform', 'Bildung', 'Beispiel'],
      zeilen: [['Perfekt', 'habe / bin + Partizip II', 'Ich **habe** gegessen.'], ['Präteritum', 'Verbform', 'Ich **aß**.'], ['Plusquamperfekt', 'hatte / war + Partizip II', 'Ich **hatte** gegessen.']] },
    { titel: 'Satzbau', ar: 'ترتيب الجملة',
      kopf: ['Satzart', 'Position 2', 'Ende'],
      zeilen: [['Hauptsatz', 'Ich **hatte** den Bus', '**verpasst**.'], ['Nebensatz', '…, weil ich den Bus', '**verpasst hatte**.'], ['nachdem zuerst', 'Nachdem er gegessen hatte,', '**ging** er.']],
      hinweis: 'في الجملة الفرعية يأتي Partizip II ثم hatte/war في الآخر.' },
    { titel: 'Zeitfolge mit nachdem', ar: 'توافق الأزمنة',
      kopf: ['Nebensatz (zuerst)', 'Hauptsatz (danach)'],
      zeilen: [['Plusquamperfekt', 'Präteritum / Perfekt'], ['Perfekt', 'Präsens / Futur']],
      hinweis: 'Nachdem ich gegessen habe, gehe ich. ← للحاضر والعادات.' }
  ],

  // [Infinitiv, Arabisch, Plusquamperfekt (er), Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['gehen', 'يذهب', 'war gegangen', 'Er **war** schon **gegangen**.', 'كان قد ذهب بالفعل.'],
      ['kommen', 'يأتي', 'war gekommen', 'Sie **war** zu spät **gekommen**.', 'كانت قد جاءت متأخرة.'],
      ['fahren', 'يسافر', 'war gefahren', 'Wir **waren** nach Assuan **gefahren**.', 'كنا قد سافرنا إلى أسوان.'],
      ['fliegen', 'يطير', 'war geflogen', 'Er **war** nach Kairo **geflogen**.', 'كان قد سافر بالطائرة إلى القاهرة.'],
      ['laufen', 'يمشي / يجري', 'war gelaufen', 'Er **war** zur Schule **gelaufen**.', 'كان قد مشى إلى المدرسة.'],
      ['sein', 'يكون', 'war gewesen', 'Ich **war** krank **gewesen**.', 'كنت قد مرضت.'],
      ['bleiben', 'يبقى', 'war geblieben', 'Sie **war** zu Hause **geblieben**.', 'كانت قد بقيت في البيت.'],
      ['aufstehen', 'يستيقظ', 'war aufgestanden', 'Er **war** früh **aufgestanden**.', 'كان قد استيقظ مبكرًا.'],
      ['ankommen', 'يصل', 'war angekommen', 'Der Zug **war** pünktlich **angekommen**.', 'القطار كان قد وصل في موعده.'],
      ['einsteigen', 'يركب', 'war eingestiegen', 'Ich **war** in den falschen Bus **eingestiegen**.', 'كنت قد ركبت الباص الخطأ.'],
      ['aussteigen', 'ينزل', 'war ausgestiegen', 'Sie **war** am Bahnhof **ausgestiegen**.', 'كانت قد نزلت عند المحطة.'],
      ['umsteigen', 'يغيّر المواصلة', 'war umgestiegen', 'Wir **waren** in Hannover **umgestiegen**.', 'كنا قد غيّرنا القطار في هانوفر.']
    ],
    a2: [
      ['passieren', 'يحدث', 'war passiert', 'Was **war** **passiert**?', 'ماذا كان قد حدث؟'],
      ['werden', 'يصبح', 'war geworden', 'Es **war** kalt **geworden**.', 'كان الجو قد أصبح باردًا.'],
      ['einschlafen', 'ينام', 'war eingeschlafen', 'Das Baby **war** **eingeschlafen**.', 'الرضيع كان قد نام.'],
      ['aufwachen', 'يستيقظ', 'war aufgewacht', 'Ich **war** nachts **aufgewacht**.', 'كنت قد استيقظت ليلًا.'],
      ['umziehen', 'ينتقل', 'war umgezogen', 'Sie **waren** nach Berlin **umgezogen**.', 'كانوا قد انتقلوا إلى برلين.'],
      ['abfahren', 'يغادر', 'war abgefahren', 'Der Bus **war** schon **abgefahren**.', 'الباص كان قد غادر بالفعل.'],
      ['losfahren', 'ينطلق', 'war losgefahren', 'Wir **waren** um 6 Uhr **losgefahren**.', 'كنا قد انطلقنا الساعة 6.'],
      ['zurückkommen', 'يعود', 'war zurückgekommen', 'Er **war** spät **zurückgekommen**.', 'كان قد عاد متأخرًا.'],
      ['fallen', 'يسقط', 'war gefallen', 'Das Handy **war** ins Wasser **gefallen**.', 'الهاتف كان قد وقع في الماء.'],
      ['sterben', 'يموت', 'war gestorben', 'Sein Vater **war** früh **gestorben**.', 'أبوه كان قد توفّي مبكرًا.'],
      ['wachsen', 'ينمو', 'war gewachsen', 'Die Stadt **war** schnell **gewachsen**.', 'المدينة كانت قد نمت بسرعة.'],
      ['steigen', 'يصعد / يرتفع', 'war gestiegen', 'Die Preise **waren** **gestiegen**.', 'الأسعار كانت قد ارتفعت.'],
      ['begegnen', 'يصادف', 'war begegnet', 'Ich **war** ihm schon einmal **begegnet**.', 'كنت قد صادفته مرة من قبل.'],
      ['gelingen', 'ينجح', 'war gelungen', 'Das Essen **war** gut **gelungen**.', 'الأكل كان قد نجح جيدًا.']
    ],
    b1: [
      ['geschehen', 'يحدث', 'war geschehen', 'Niemand wusste, was **geschehen war**.', 'لم يعرف أحد ماذا كان قد حدث.'],
      ['verschwinden', 'يختفي', 'war verschwunden', 'Der Schlüssel **war** **verschwunden**.', 'المفتاح كان قد اختفى.'],
      ['erscheinen', 'يظهر / يصدر', 'war erschienen', 'Das Buch **war** 2019 **erschienen**.', 'الكتاب كان قد صدر في 2019.'],
      ['entstehen', 'ينشأ', 'war entstanden', 'Ein Problem **war** **entstanden**.', 'كانت قد نشأت مشكلة.'],
      ['gelangen', 'يصل إلى', 'war gelangt', 'Die Nachricht **war** zu uns **gelangt**.', 'الخبر كان قد وصل إلينا.'],
      ['wandern', 'يتنزّه سيرًا', 'war gewandert', 'Wir **waren** stundenlang **gewandert**.', 'كنا قد مشينا ساعات.'],
      ['auswandern', 'يهاجر', 'war ausgewandert', 'Sein Onkel **war** nach Kanada **ausgewandert**.', 'عمّه كان قد هاجر إلى كندا.'],
      ['ausziehen', 'يخرج من السكن', 'war ausgezogen', 'Der Mieter **war** schon **ausgezogen**.', 'المستأجر كان قد خرج من الشقة.'],
      ['zusammenbrechen', 'ينهار', 'war zusammengebrochen', 'Der Verkehr **war** **zusammengebrochen**.', 'المرور كان قد توقّف تمامًا.'],
      ['scheitern', 'يفشل', 'war gescheitert', 'Der Plan **war** **gescheitert**.', 'الخطة كانت قد فشلت.'],
      ['schwimmen', 'يسبح', 'war / hatte geschwommen', 'Er **war** über den Fluss **geschwommen**.', 'كان قد سبح عبر النهر.'],
      ['reiten (B2)', 'يركب الخيل', 'war / hatte geritten', 'Sie **war** zu den Pyramiden **geritten**.', 'كانت قد ركبت الخيل إلى الأهرامات.']
    ]
  },

  // [Wort, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['nachdem', 'بعد أن', '**Nachdem** er gegessen hatte, schlief er.', 'بعد أن أكل نام.', '', 'Nebensatz'],
    ['bevor', 'قبل أن', 'Ich hatte gepackt, **bevor** das Taxi kam.', 'كنت قد جهّزت الحقيبة قبل أن يأتي التاكسي.', '', 'Nebensatz'],
    ['als', 'عندما', '**Als** ich kam, war sie schon weg.', 'عندما جئت كانت قد ذهبت.', '', 'Nebensatz'],
    ['weil / da', 'لأن', 'Er war müde, **weil** er viel gearbeitet hatte.', 'كان متعبًا لأنه كان قد عمل كثيرًا.', '', 'Nebensatz'],
    ['schon / bereits', 'بالفعل', 'Der Film hatte **schon** begonnen.', 'الفيلم كان قد بدأ بالفعل.', '', 'Adverb'],
    ['noch nie', 'لم … من قبل', 'Ich hatte **noch nie** so viel Schnee gesehen.', 'لم أكن قد رأيت ثلجًا بهذا القدر من قبل.', '', 'Adverb'],
    ['vorher / zuvor', 'قبل ذلك', '**Vorher** hatte ich in Kairo gewohnt.', 'قبل ذلك كنت قد سكنت في القاهرة.', '', 'Adverb'],
    ['davor', 'قبل ذلك', '**Davor** war er Lehrer gewesen.', 'قبل ذلك كان مدرّسًا.', '', 'Adverb'],
    ['danach / dann', 'بعد ذلك', 'Ich hatte gegessen. **Danach** ging ich.', 'كنت قد أكلت. بعد ذلك ذهبت.', '', 'Adverb'],
    ['nach + Dativ', 'بعد', '**Nach dem** Essen ging er spazieren.', 'بعد الأكل تمشّى.', '', 'Präposition'],
    ['vor + Dativ', 'قبل', '**Vor der** Reise hatte er Arabisch gelernt.', 'قبل الرحلة كان قد تعلّم العربية.', '', 'Präposition'],
    ['kurz zuvor (B2)', 'قبلها بقليل', '**Kurz zuvor** hatte es geregnet.', 'قبلها بقليل كانت قد أمطرت.', '', 'Adverb']
  ],
  praepHinweis: 'nachdem جملة فرعية، و nach حرف جر مع Dativ: Nach dem Essen.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'hatte oder war?', ar: 'اختر الفعل المساعد', niveau: 'B1', items: [
      { s: 'Ich ___ schon gegessen.', o: ['hatte', 'war', 'habe'], a: 0, w: 'essen ← hatte.' },
      { s: 'Er ___ nach Hause gegangen.', o: ['war', 'hatte', 'ist'], a: 0, w: 'gehen (Bewegung) ← war.' },
      { s: 'Wir ___ das Ticket online gekauft.', o: ['hatten', 'waren', 'hatte'], a: 0, w: 'kaufen ← hatten.' },
      { s: 'Der Zug ___ schon abgefahren.', o: ['war', 'hatte', 'wurde'], a: 0, w: 'abfahren ← war.' },
      { s: 'Sie ___ lange geschlafen.', o: ['hatte', 'war', 'hat'], a: 0, w: 'schlafen ← hatte.' },
      { s: 'Das Kind ___ eingeschlafen.', o: ['war', 'hatte', 'ist'], a: 0, w: 'einschlafen (Zustandswechsel) ← war.' },
      { s: 'Ihr ___ zu Hause geblieben.', o: ['wart', 'hattet', 'waren'], a: 0, w: 'bleiben ← wart.' },
      { s: 'Du ___ den Schlüssel vergessen.', o: ['hattest', 'warst', 'hatte'], a: 0, w: 'vergessen ← hattest.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Bilde das Plusquamperfekt', ar: 'اكتب hatte أو war', niveau: 'B1', items: [
      { s: 'Wir ___ den Film schon gesehen.', a: ['hatten'], w: 'sehen ← hatten.' },
      { s: 'Sie ___ um 7 Uhr aufgestanden.', a: ['war'], w: 'aufstehen ← war.' },
      { s: 'Ich ___ krank gewesen.', a: ['war'], w: 'sein ← war.' },
      { s: 'Er ___ seine Mutter angerufen.', a: ['hatte'], w: 'anrufen ← hatte.' },
      { s: 'Die Kinder ___ im Park gespielt.', a: ['hatten'], w: 'spielen ← hatten.' },
      { s: '___ du schon einmal in Luxor gewesen?', a: ['Warst', 'warst'], w: 'sein ← warst.' },
      { s: 'Was ___ passiert?', a: ['war'], w: 'passieren ← war.' },
      { s: 'Ihr ___ die Prüfung bestanden.', a: ['hattet'], w: 'bestehen ← hattet.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'Ordne die Verben: haben oder sein?', ar: 'صنّف الأفعال', niveau: 'B1',
      gruppen: ['hatte', 'war'], items: [
      { s: '*essen*', a: 0, w: 'hatte gegessen.' },
      { s: '*fahren*', a: 1, w: 'war gefahren.' },
      { s: '*schreiben*', a: 0, w: 'hatte geschrieben.' },
      { s: '*bleiben*', a: 1, w: 'war geblieben.' },
      { s: '*kaufen*', a: 0, w: 'hatte gekauft.' },
      { s: '*passieren*', a: 1, w: 'war passiert.' },
      { s: '*arbeiten*', a: 0, w: 'hatte gearbeitet.' },
      { s: '*einschlafen*', a: 1, w: 'war eingeschlafen.' },
      { s: '*lernen*', a: 0, w: 'hatte gelernt.' },
      { s: '*umziehen*', a: 1, w: 'war umgezogen.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'Was war zuerst?', ar: 'أي حدث كان أولًا؟', niveau: 'B1', items: [
      { s: 'Als ich ankam, war der Bus schon abgefahren. Was war zuerst?', o: ['Der Bus fuhr ab.', 'Ich kam an.'], a: 0, w: 'Plusquamperfekt = zuerst.' },
      { s: 'Nachdem sie gegessen hatte, rief sie ihre Mutter an. Was war zuerst?', o: ['Sie aß.', 'Sie rief an.'], a: 0, w: 'nachdem + Plusquamperfekt = zuerst.' },
      { s: 'Ich hatte alles geputzt, bevor die Gäste kamen. Was war zuerst?', o: ['Ich putzte.', 'Die Gäste kamen.'], a: 0, w: 'bevor: Hauptsatz = zuerst.' },
      { s: 'Er war müde, weil er nicht geschlafen hatte. Was war zuerst?', o: ['Er schlief nicht.', 'Er war müde.'], a: 0, w: 'Plusquamperfekt = Grund davor.' },
      { s: 'Als der Arzt kam, war der Mann schon aufgewacht. Was war zuerst?', o: ['Der Mann wachte auf.', 'Der Arzt kam.'], a: 0, w: 'Plusquamperfekt = zuerst.' },
      { s: 'Sie fand die Tasche, die sie verloren hatte. Was war zuerst?', o: ['Sie verlor die Tasche.', 'Sie fand die Tasche.'], a: 0, w: 'Plusquamperfekt = zuerst.' }
    ] },
    { id: 'u5', typ: 'satzbau', titel: 'Bilde Sätze mit nachdem', ar: 'رتّب الكلمات', niveau: 'B1', items: [
      { w: ['Nachdem', 'ich', 'gegessen', 'hatte', 'ging', 'ich', 'spazieren'], p: '.', alt: [], ar: 'بعد أن أكلت تمشّيت.', g: 'Nebensatz zuerst ← Verb … Verb.' },
      { w: ['Er', 'rief', 'an', 'nachdem', 'er', 'angekommen', 'war'], p: '.', alt: [], ar: 'اتصل بعد أن وصل.', g: 'nachdem ← Verb am Ende.' },
      { w: ['Als', 'wir', 'kamen', 'war', 'das', 'Essen', 'schon', 'kalt', 'geworden'], p: '.', alt: [], ar: 'عندما جئنا كان الأكل قد برد.', g: 'als-Satz zuerst ← Verb, Verb.' },
      { w: ['Ich', 'hatte', 'noch', 'nie', 'das', 'Meer', 'gesehen'], p: '.', alt: [['Ich', 'hatte', 'das', 'Meer', 'noch', 'nie', 'gesehen']], ar: 'لم أكن قد رأيت البحر من قبل.', g: 'hatte … gesehen.' },
      { w: ['Sie', 'war', 'schon', 'nach', 'Hause', 'gegangen'], p: '.', alt: [], ar: 'كانت قد ذهبت إلى البيت بالفعل.', g: 'war … gegangen.' },
      { w: ['Nachdem', 'er', 'die', 'Prüfung', 'bestanden', 'hatte', 'feierte', 'er'], p: '.', alt: [], ar: 'بعد أن نجح في الامتحان احتفل.', g: 'Verb, Verb.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Ich hatte nach Hause gegangen.', f: 1, k: 'war', w: 'gehen ← war.' },
      { s: 'Er war das Buch gelesen.', f: 1, k: 'hatte', w: 'lesen ← hatte.' },
      { s: 'Wir hatte schon gegessen.', f: 1, k: 'hatten', w: 'wir ← hatten.' },
      { s: 'Sie hatte um acht Uhr angekommen.', f: 1, k: 'war', w: 'ankommen ← war.' },
      { s: 'Der Zug hatte schon abgefahren.', f: 2, k: 'war', w: 'abfahren ← war.' },
      { s: 'Ihr wart den Termin vergessen.', f: 1, k: 'hattet', w: 'vergessen ← hattet.' },
      { s: 'Wir waren den ganzen Tag gearbeitet.', f: 1, k: 'hatten', w: 'arbeiten ← hatten.' },
      { s: 'Sie hatten nach Berlin umgezogen.', f: 1, k: 'waren', w: 'umziehen ← waren.' }
    ] },
    { id: 'u7', typ: 'mc', titel: 'Welche Zeitform passt?', ar: 'اختر الزمن المناسب', niveau: 'B1', items: [
      { s: 'Nachdem er die E-Mail ___, schaltete er den Computer aus.', o: ['geschrieben hatte', 'schrieb', 'schreibt'], a: 0, w: 'nachdem + Plusquamperfekt.' },
      { s: 'Nachdem ich gefrühstückt ___, gehe ich zur Arbeit.', o: ['habe', 'hatte', 'war'], a: 0, w: 'Präsens im Hauptsatz ← Perfekt.' },
      { s: 'Als ich am Bahnhof ankam, ___ der Zug schon weg.', o: ['war', 'ist', 'hatte'], a: 0, w: 'weg sein ← war.' },
      { s: 'Ich konnte nicht schlafen, weil ich zu viel Kaffee ___.', o: ['getrunken hatte', 'getrunken war', 'trinke'], a: 0, w: 'trinken ← hatte.' },
      { s: 'Nachdem sie ___ war, besuchte sie ihre Oma.', o: ['angekommen', 'ankommen', 'angekommt'], a: 0, w: 'Partizip II.' },
      { s: 'Er erzählte mir, dass er in Luxor ___ war.', o: ['gewesen', 'gewest', 'sein'], a: 0, w: 'sein ← gewesen.' }
    ] },
    { id: 'u8', typ: 'luecke', titel: 'Sätze mit nachdem', ar: 'اكتب التصريف الثالث', niveau: 'B1', items: [
      { s: 'Nachdem wir die Wohnung ___ hatten, zogen wir ein. (finden)', a: ['gefunden'], w: 'finden ← gefunden.' },
      { s: 'Nachdem er ___ war, schlief er sofort ein. (ankommen)', a: ['angekommen'], w: 'ankommen ← angekommen.' },
      { s: 'Nachdem sie den Kurs ___ hatte, fand sie Arbeit. (beenden)', a: ['beendet'], w: 'untrennbar ← ohne ge-.' },
      { s: 'Nachdem ich den Arzt ___ hatte, ging es mir besser. (besuchen)', a: ['besucht'], w: 'be- ← ohne ge-.' },
      { s: 'Nachdem das Baby ___ war, sahen wir fern. (einschlafen)', a: ['eingeschlafen'], w: 'einschlafen ← eingeschlafen.' },
      { s: 'Nachdem wir den Koffer ___ hatten, fuhren wir los. (packen)', a: ['gepackt'], w: 'packen ← gepackt.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Der verpasste Zug', ar: 'القطار الذي فات', niveau: 'B1', stimme: 'w',
      saetze: [
        'Letzten Freitag wollte ich mit dem Zug nach Alexandria fahren.',
        'Ich **hatte** das Ticket schon eine Woche vorher **gekauft**.',
        'Am Morgen **war** ich aber zu spät **aufgewacht**, weil mein Wecker nicht **geklingelt hatte**.',
        'Als ich zum Bahnhof kam, **war** der Zug schon **abgefahren**.',
        'Ich war sehr wütend, denn ich **hatte** mich so auf die Reise **gefreut**.',
        'Zum Glück fuhr eine Stunde später noch ein Zug.',
        'Nachdem ich ein neues Ticket **gekauft hatte**, trank ich einen Tee im Bahnhofscafé.',
        'Am Ende kam ich doch noch am Meer an.'
      ],
      fragen: [
        { s: 'Wann hatte sie das Ticket gekauft?', o: ['eine Woche vorher', 'am Morgen', 'am Bahnhof'], a: 0, w: 'eine Woche vorher gekauft.' },
        { s: 'Warum war sie zu spät aufgewacht?', o: ['Der Wecker hatte nicht geklingelt.', 'Sie war krank.', 'Sie hatte lange gefeiert.'], a: 0, w: 'weil mein Wecker nicht **geklingelt hatte**.' },
        { s: 'Was war passiert, als sie zum Bahnhof kam?', o: ['Der Zug war schon abgefahren.', 'Der Zug hatte Verspätung.', 'Der Bahnhof war geschlossen.'], a: 0, w: 'war der Zug schon abgefahren.' },
        { s: 'Was machte sie, nachdem sie ein neues Ticket gekauft hatte?', o: ['Sie trank einen Tee.', 'Sie fuhr nach Hause.', 'Sie rief ihre Mutter an.'], a: 0, w: 'trank ich einen Tee.' }
      ] },
    { id: 'h2', titel: 'Mein erster Tag in Deutschland', ar: 'يومي الأول في ألمانيا', niveau: 'B1', stimme: 'm',
      saetze: [
        'Vor drei Jahren kam ich nach Deutschland.',
        'Vorher **hatte** ich zwei Jahre in Kairo Deutsch **gelernt**.',
        'Ich **hatte** auch schon viele Fotos von Hannover **gesehen**.',
        'Trotzdem war alles neu für mich, denn ich **war** noch nie in Europa **gewesen**.',
        'Am ersten Tag regnete es stark, und ich **hatte** meinen Regenschirm in Kairo **vergessen**.',
        'Mein Cousin, der schon fünf Jahre hier lebte, holte mich vom Flughafen ab.',
        'Nachdem wir zu Abend **gegessen hatten**, zeigte er mir die Stadt.',
        'Heute ist Hannover meine zweite Heimat.'
      ],
      fragen: [
        { s: 'Wo hatte er Deutsch gelernt?', o: ['in Kairo', 'in Hannover', 'in Alexandria'], a: 0, w: 'Vorher hatte ich zwei Jahre in Kairo Deutsch gelernt.' },
        { s: 'War er vorher schon in Europa gewesen?', o: ['Nein, noch nie.', 'Ja, einmal.', 'Ja, oft.'], a: 0, w: 'ich war noch nie in Europa gewesen.' },
        { s: 'Was hatte er vergessen?', o: ['seinen Regenschirm', 'seinen Pass', 'sein Handy'], a: 0, w: 'meinen Regenschirm … vergessen.' },
        { s: 'Wann zeigte ihm sein Cousin die Stadt?', o: ['nach dem Abendessen', 'am Morgen', 'am nächsten Tag'], a: 0, w: 'Nachdem wir zu Abend gegessen hatten.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich ___ die Hausaufgaben schon gemacht.', o: ['hatte', 'war', 'habe'], a: 0, w: 'machen ← hatte.' },
    { typ: 'mc', s: 'Sie ___ schon nach Hause gegangen.', o: ['war', 'hatte', 'wurde'], a: 0, w: 'gehen ← war.' },
    { typ: 'mc', s: 'Wir ___ lange gewartet.', o: ['hatten', 'waren', 'hatte'], a: 0, w: 'warten ← hatten.' },
    { typ: 'mc', s: 'Der Film ___ schon begonnen.', o: ['hatte', 'war', 'ist'], a: 0, w: 'beginnen ← hatte.' },
    { typ: 'mc', s: 'Was ___ passiert?', o: ['war', 'hatte', 'wurde'], a: 0, w: 'passieren ← war.' },
    { typ: 'mc', s: 'Nachdem er gegessen ___, ging er schlafen.', o: ['hatte', 'hat', 'war'], a: 0, w: 'nachdem + Plusquamperfekt.' },
    { typ: 'mc', s: 'Als ich kam, ___ das Baby schon eingeschlafen.', o: ['war', 'hatte', 'ist'], a: 0, w: 'einschlafen ← war.' },
    { typ: 'mc', s: 'Du ___ den Schlüssel vergessen.', o: ['hattest', 'warst', 'hattet'], a: 0, w: 'du ← hattest.' },
    { typ: 'mc', s: 'Ihr ___ in Ägypten gewesen.', o: ['wart', 'hattet', 'waren'], a: 0, w: 'ihr ← wart.' },
    { typ: 'mc', s: 'Nachdem sie ___ war, rief sie an.', o: ['angekommen', 'ankommen', 'kam an'], a: 0, w: 'Partizip II.' },
    { typ: 'mc', s: 'Plusquamperfekt = …', o: ['hatte / war + Partizip II', 'habe / bin + Partizip II', 'werde + Infinitiv'], a: 0, w: 'Präteritum von haben/sein.' },
    { typ: 'mc', s: 'Ich ___ noch nie Schnee gesehen.', o: ['hatte', 'war', 'wurde'], a: 0, w: 'sehen ← hatte.' },
    { typ: 'luecke', s: 'Wir ___ früh aufgestanden.', a: ['waren'], w: 'aufstehen ← waren.' },
    { typ: 'luecke', s: 'Er ___ das Auto repariert.', a: ['hatte'], w: 'reparieren ← hatte.' },
    { typ: 'luecke', s: 'Nachdem ich den Brief ___ hatte, ging ich zur Post. (schreiben)', a: ['geschrieben'], w: 'schreiben ← geschrieben.' },
    { typ: 'luecke', s: 'Der Bus ___ schon abgefahren.', a: ['war'], w: 'abfahren ← war.' },
    { typ: 'luecke', s: 'Sie ___ ihre Freundin eingeladen.', a: ['hatte'], w: 'einladen ← hatte.' },
    { typ: 'luecke', s: 'Nachdem er ___ war, duschte er. (zurückkommen)', a: ['zurückgekommen'], w: 'zurückkommen ← zurückgekommen.' },
    { typ: 'luecke', s: 'Die Kinder ___ im Garten gespielt.', a: ['hatten'], w: 'spielen ← hatten.' },
    { typ: 'luecke', s: 'Ich ___ zu Hause geblieben.', a: ['war'], w: 'bleiben ← war.' }
  ]
};
