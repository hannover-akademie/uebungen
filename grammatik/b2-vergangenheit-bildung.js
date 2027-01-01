/* Grammatiktrainer – Modul Bildung der Vergangenheitszeiten (B2)
   Präteritum (regelmäßig, unregelmäßig, Mischverben), Perfekt mit haben/sein, Partizip II (ge-, ohne ge-, trennbar), Plusquamperfekt */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-vergangenheit-bildung'] = {
  id: 'b2-vergangenheit-bildung', titel: 'Bildung der Vergangenheitszeiten', ar: 'تكوين أزمنة الماضي', niveau: 'B2',
  intro: 'في الألمانية ثلاثة أزمنة للماضي: Präteritum وPerfekt وPlusquamperfekt. في هذا الدرس نراجع تكوينها بدقّة: الأفعال المنتظمة وغير المنتظمة والمختلطة، واختيار haben أو sein، وشكل Partizip II.',
  tabVerben: ['📜', 'الأفعال'],
  tabPraep: ['🧱', 'التكوين'],
  verbenTitel: 'Stammformen wichtiger Verben',
  verbenAr: 'التصريفات الأساسية لأفعال مهمّة',
  verbenText: 'العمود الثالث: Präteritum – Perfekt.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'So bildet man die Zeiten',
  praepAr: 'طريقة تكوين كلّ زمن',
  praepSvg: 'zeiten',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى أفعال الماضي. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Präteritum', ar: 'Präteritum: الماضي البسيط', svg: 'praet-zeit',
      text: 'المنتظم: الجذر + te + النهاية (machte). غير المنتظم: جذر جديد بدون te (ging، kam). المختلط: جذر جديد + te (dachte، brachte، kannte، wusste). في ich وer/sie/es لا توجد نهاية.',
      bsp: [['Wir **arbeiteten** bis spät in die Nacht.', 'عملنا حتى وقت متأخّر من الليل.'],
            ['Er **kam** zu spät und **ging** sofort ins Büro.', 'جاء متأخّرًا وذهب فورًا إلى المكتب.'],
            ['Ich **dachte**, du **wusstest** es schon.', 'ظننت أنّك كنت تعرف ذلك.']] },
    { titel: 'Partizip II', ar: 'تكوين Partizip II', svg: 'perf-partizip',
      text: 'المنتظم: ge + الجذر + t (gemacht). غير المنتظم: ge + جذر + en (gefahren). الأفعال المنفصلة: ge في الوسط (eingekauft). بدون ge: الأفعال التي تبدأ بـ be-, ver-, er-, ent-, zer-, ge-, miss- والأفعال المنتهية بـ -ieren (besucht، verstanden، studiert).',
      bsp: [['Ich habe die Wohnung **aufgeräumt**.', 'رتّبت الشقّة.'],
            ['Hast du die Aufgabe **verstanden**?', 'هل فهمت المهمّة؟'],
            ['Sie hat in Kairo Medizin **studiert**.', 'درست الطبّ في القاهرة.']] },
    { titel: 'Perfekt mit haben oder sein', ar: 'Perfekt مع haben أو sein', svg: 'perf-sein',
      text: 'أغلب الأفعال مع haben. مع sein: أفعال الحركة من مكان إلى مكان (fahren، gehen، fliegen)، وأفعال تغيّر الحالة (aufwachen، einschlafen، sterben، werden)، وأيضًا sein وbleiben وpassieren.',
      bsp: [['Wir **sind** nach Hamburg **gefahren**.', 'سافرنا إلى هامبورغ.'],
            ['Das Kind **ist** sofort **eingeschlafen**.', 'نام الطفل فورًا.'],
            ['Was **ist** denn **passiert**?', 'ماذا حدث؟']] },
    { titel: 'haben oder sein: Bedeutung', ar: 'نفس الفعل مع haben أو sein', svg: '',
      text: 'بعض الأفعال تأخذ haben إذا كان بعدها مفعول به في Akkusativ، وsein إذا دلّت على حركة: Ich habe das Auto gefahren. / Ich bin nach Berlin gefahren.',
      bsp: [['Ich **habe** das Auto in die Garage **gefahren**.', 'قدت السيّارة إلى المرآب. (A)'],
            ['Ich **bin** mit dem Auto nach Berlin **gefahren**.', 'سافرت بالسيّارة إلى برلين. (حركة)']] },
    { titel: 'Plusquamperfekt', ar: 'Plusquamperfekt: الماضي قبل الماضي', svg: '',
      text: 'hatte / war في Präteritum + Partizip II. نستخدمه لحدث وقع قبل حدث آخر في الماضي، وكثيرًا مع nachdem.',
      bsp: [['Nachdem ich gegessen **hatte**, **ging** ich spazieren.', 'بعد أن أكلت، ذهبت للتنزّه.'],
            ['Als wir ankamen, **war** der Zug schon **abgefahren**.', 'عندما وصلنا، كان القطار قد غادر بالفعل.']] }
  ],

  tabellen: [
    { titel: 'Präteritum: Endungen', ar: 'نهايات Präteritum',
      kopf: ['Person', 'regelmäßig', 'unregelmäßig', 'Mischverb'],
      zeilen: [['ich', 'machte', 'ging', 'dachte'], ['du', 'machtest', 'gingst', 'dachtest'], ['er/sie/es', 'machte', 'ging', 'dachte'], ['wir', 'machten', 'gingen', 'dachten'], ['ihr', 'machtet', 'gingt', 'dachtet'], ['sie/Sie', 'machten', 'gingen', 'dachten']] },
    { titel: 'Partizip II: Typen', ar: 'أنواع Partizip II',
      kopf: ['Typ', 'Infinitiv', 'Partizip II'],
      zeilen: [['regelmäßig', 'kaufen', 'gekauft'], ['unregelmäßig', 'schreiben', 'geschrieben'], ['Mischverb', 'bringen', 'gebracht'], ['trennbar', 'anrufen', 'angerufen'], ['untrennbar', 'verkaufen', 'verkauft'], ['-ieren', 'telefonieren', 'telefoniert'], ['trennbar + -ieren', 'ausprobieren', 'ausprobiert']] }
  ],

  // [Verb, Arabisch, Präteritum – Perfekt, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['gehen', 'يذهب', 'ging – ist gegangen', 'Gestern **sind** wir ins Kino **gegangen**.', 'أمس ذهبنا إلى السينما.'],
      ['bringen', 'يحضر', 'brachte – hat gebracht', 'Er **brachte** Blumen mit.', 'أحضر معه زهورًا.'],
      ['denken', 'يفكّر', 'dachte – hat gedacht', 'Ich **habe** lange darüber **nachgedacht**.', 'فكّرت في ذلك طويلًا.'],
      ['bleiben', 'يبقى', 'blieb – ist geblieben', 'Wir **sind** zu Hause **geblieben**.', 'بقينا في البيت.'],
      ['einkaufen', 'يتسوّق', 'kaufte ein – hat eingekauft', 'Hast du schon **eingekauft**?', 'هل تسوّقت بالفعل؟'],
      ['werden', 'يصبح', 'wurde – ist geworden', 'Sie **ist** Ärztin **geworden**.', 'أصبحت طبيبة.']
    ],
    b2: [
      ['beginnen', 'يبدأ', 'begann – hat begonnen', 'Die Sitzung **hat** pünktlich **begonnen**.', 'بدأ الاجتماع في موعده.'],
      ['verlieren', 'يفقد', 'verlor – hat verloren', 'Ich **habe** meinen Ausweis **verloren**.', 'فقدت بطاقة هويّتي.'],
      ['kennen', 'يعرف', 'kannte – hat gekannt', 'Früher **kannte** ich hier jeden.', 'في الماضي كنت أعرف الجميع هنا.'],
      ['wissen', 'يعرف (معلومة)', 'wusste – hat gewusst', 'Das **habe** ich nicht **gewusst**.', 'لم أكن أعرف ذلك.'],
      ['entscheiden', 'يقرّر', 'entschied – hat entschieden', 'Wir **haben** uns für Berlin **entschieden**.', 'قرّرنا اختيار برلين.'],
      ['aufwachen', 'يستيقظ', 'wachte auf – ist aufgewacht', 'Ich **bin** um fünf Uhr **aufgewacht**.', 'استيقظت الساعة الخامسة.'],
      ['sterben', 'يموت', 'starb – ist gestorben', 'Mein Großvater **ist** letztes Jahr **gestorben**.', 'توفّي جدّي العام الماضي.'],
      ['reparieren', 'يصلح', 'reparierte – hat repariert', 'Der Techniker **hat** die Heizung **repariert**.', 'أصلح الفنّي التدفئة.']
    ]
  },

  // [Zeit, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Präteritum (regelmäßig)', 'الجذر + te', 'ich arbeitete', 'كنت أعمل / عملت', '📖', '-t/-d: arbeit-e-te'],
    ['Präteritum (unregelmäßig)', 'جذر جديد', 'ich fuhr, er sah', 'سافرت، رأى', '🔀', 'Stammformen lernen'],
    ['Präteritum (Mischverb)', 'جذر جديد + te', 'ich brachte, er kannte', 'أحضرت، كان يعرف', '🧪', 'denken, bringen, kennen, wissen'],
    ['Perfekt', 'haben/sein + Partizip II', 'ich habe gelernt', 'تعلّمت', '✅', 'sein bei Bewegung und Zustandswechsel'],
    ['Plusquamperfekt', 'hatte/war + Partizip II', 'ich hatte gelernt', 'كنت قد تعلّمت', '⏪', 'vor einem anderen Ereignis']
  ],
  praepHinweis: 'لا ge في Partizip II مع be-, ver-, er-, ent-, zer-, ge-, miss- ومع -ieren. في الأفعال المنفصلة: ge بين البادئة والجذر.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Präteritumform?', ar: 'أيّ شكل في Präteritum؟', niveau: 'B2', items: [
      { s: 'Gestern ___ ich lange im Büro. (arbeiten)', o: ['arbeitete', 'arbeitet', 'arbeitte'], a: 0, w: 'arbeit-e-te.' },
      { s: 'Er ___ mir ein Geschenk. (bringen)', o: ['brachte', 'bringte', 'brang'], a: 0, w: 'Mischverb: brachte.' },
      { s: 'Wir ___ den Film sehr spannend. (finden)', o: ['fanden', 'findeten', 'fandten'], a: 0, w: 'unregelmäßig: fanden.' },
      { s: 'Ich ___ nicht, dass du krank warst. (wissen)', o: ['wusste', 'wisste', 'weißte'], a: 0, w: 'Mischverb: wusste.' },
      { s: 'Sie ___ um 7 Uhr aus dem Haus. (gehen)', o: ['ging', 'gehte', 'gang'], a: 0, w: 'unregelmäßig: ging.' },
      { s: 'Du ___ damals in Alexandria. (wohnen)', o: ['wohntest', 'wohnte', 'wohnst'], a: 0, w: 'du: -test.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze das Partizip II', ar: 'أكمل Partizip II', niveau: 'B2', items: [
      { s: 'Ich habe meine Tante ___. (besuchen)', a: ['besucht'], w: 'be- ← ohne ge.' },
      { s: 'Wir haben im Supermarkt ___. (einkaufen)', a: ['eingekauft'], w: 'trennbar: ein-ge-kauft.' },
      { s: 'Hast du schon mit ihm ___? (telefonieren)', a: ['telefoniert'], w: '-ieren ← ohne ge.' },
      { s: 'Er hat einen langen Brief ___. (schreiben)', a: ['geschrieben'], w: 'unregelmäßig.' },
      { s: 'Sie hat das Fenster ___. (aufmachen)', a: ['aufgemacht'], w: 'trennbar.' },
      { s: 'Ich habe das nicht ___. (verstehen)', a: ['verstanden'], w: 'ver- ← ohne ge.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'haben oder sein?', ar: 'haben أم sein؟', niveau: 'B2', items: [
      { s: 'Wir ___ gestern nach Luxor geflogen.', o: ['sind', 'haben'], a: 0, w: 'Bewegung ← sein.' },
      { s: 'Ich ___ heute Nacht schlecht geschlafen.', o: ['habe', 'bin'], a: 0, w: 'schlafen ← haben.' },
      { s: 'Das Baby ___ um sechs Uhr aufgewacht.', o: ['ist', 'hat'], a: 0, w: 'Zustandswechsel ← sein.' },
      { s: 'Er ___ das Auto in die Werkstatt gefahren.', o: ['hat', 'ist'], a: 0, w: 'mit Akkusativobjekt ← haben.' },
      { s: 'Was ___ denn passiert?', o: ['ist', 'hat'], a: 0, w: 'passieren ← sein.' },
      { s: 'Sie ___ drei Wochen in Berlin geblieben.', o: ['ist', 'hat'], a: 0, w: 'bleiben ← sein.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Nachdem', 'er', 'gegessen', 'hatte,', 'ging', 'er', 'spazieren'], p: '.', alt: [], ar: 'بعد أن أكل، ذهب للتنزّه.', g: 'Plusquamperfekt im Nebensatz.' },
      { w: ['Der', 'Zug', 'war', 'schon', 'abgefahren'], p: '.', alt: [], ar: 'كان القطار قد غادر بالفعل.', g: 'war + Partizip II.' },
      { w: ['Wir', 'haben', 'die', 'neue', 'Methode', 'ausprobiert'], p: '.', alt: [], ar: 'جرّبنا الطريقة الجديدة.', g: 'ausprobieren ← ausprobiert.' },
      { w: ['Sie', 'ist', 'im', 'Kino', 'eingeschlafen'], p: '.', alt: [], ar: 'نامت في السينما.', g: 'einschlafen ← sein.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Ich habe gestern meine Oma gebesucht.', f: 5, k: 'besucht', w: 'be- ← ohne ge.' },
      { s: 'Wir haben nach Hamburg gefahren.', f: 1, k: 'sind', w: 'Bewegung ← sein.' },
      { s: 'Er hat mir das Buch gebringt.', f: 5, k: 'gebracht', w: 'Mischverb: gebracht.' },
      { s: 'Sie hat das Zimmer geaufräumt.', f: 4, k: 'aufgeräumt', w: 'trennbar: auf-ge-räumt.' },
      { s: 'Früher denkte ich anders darüber.', f: 1, k: 'dachte', w: 'Mischverb: dachte.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Ein schlechter Tag', ar: 'يوم سيّئ', niveau: 'B2', stimme: 'm',
      saetze: [
        'Gestern **war** wirklich kein guter Tag.',
        'Ich **habe** den Wecker nicht **gehört** und **bin** zu spät **aufgewacht**.',
        'Als ich zur Haltestelle **kam**, **war** der Bus schon **abgefahren**.',
        'Deshalb **bin** ich zu Fuß ins Büro **gegangen**.',
        'Dort **merkte** ich, dass ich mein Handy zu Hause **vergessen hatte**.'
      ],
      fragen: [
        { s: 'Warum ist der Mann zu spät aufgewacht?', o: ['Er hat den Wecker nicht gehört.', 'Er war krank.', 'Er hatte keinen Wecker.'], a: 0, w: 'den Wecker nicht gehört.' },
        { s: 'Was war mit dem Bus?', o: ['Er war schon weg.', 'Er hatte Verspätung.', 'Er war voll.'], a: 0, w: 'schon abgefahren.' },
        { s: 'Wie ist er ins Büro gekommen?', o: ['zu Fuß', 'mit dem Taxi', 'mit dem Fahrrad'], a: 0, w: 'zu Fuß.' },
        { s: 'Was hatte er vergessen?', o: ['sein Handy', 'seinen Schlüssel', 'seine Tasche'], a: 0, w: 'sein Handy.' }
      ] },
    { id: 'h2', titel: 'Der Weg nach Deutschland', ar: 'الطريق إلى ألمانيا', niveau: 'B2', stimme: 'w',
      saetze: [
        'Vor fünf Jahren **beschloss** ich, in Deutschland zu arbeiten.',
        'Zuerst **habe** ich in Kairo zwei Jahre Deutsch **gelernt**.',
        'Nachdem ich die B2-Prüfung **bestanden hatte**, **bewarb** ich mich bei mehreren Kliniken.',
        'Eine Klinik in Köln **hat** mich sofort **eingeladen**.',
        'Seitdem **ist** viel **passiert**, aber ich **habe** meine Entscheidung nie **bereut**.'
      ],
      fragen: [
        { s: 'Wo hat die Frau Deutsch gelernt?', o: ['in Kairo', 'in Köln', 'in Berlin'], a: 0, w: 'in Kairo.' },
        { s: 'Wann hat sie sich beworben?', o: ['nach der B2-Prüfung', 'vor dem Deutschkurs', 'nach einem Jahr in Köln'], a: 0, w: 'Nachdem sie die Prüfung bestanden hatte.' },
        { s: 'Wer hat sie eingeladen?', o: ['eine Klinik in Köln', 'eine Schule in Kairo', 'eine Firma in Berlin'], a: 0, w: 'eine Klinik in Köln.' },
        { s: 'Wie denkt sie heute über ihre Entscheidung?', o: ['Sie bereut sie nicht.', 'Sie bereut sie.', 'Sie weiß es nicht.'], a: 0, w: 'nie bereut.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Letztes Jahr ___ wir nach Spanien.', o: ['flogen', 'fliegten', 'flogten'], a: 0, w: 'fliegen – flog.' },
    { typ: 'mc', s: 'Er ___ sofort, was los war.', o: ['wusste', 'wisste', 'wusst'], a: 0, w: 'wissen – wusste.' },
    { typ: 'mc', s: 'Ich habe meinen Schlüssel ___.', o: ['verloren', 'geverloren', 'verliert'], a: 0, w: 'ver- ← ohne ge.' },
    { typ: 'mc', s: 'Wir ___ um Mitternacht nach Hause gekommen.', o: ['sind', 'haben', 'hatten'], a: 0, w: 'Bewegung ← sein.' },
    { typ: 'mc', s: 'Sie hat ihren Bruder ___.', o: ['angerufen', 'geanrufen', 'anrufen'], a: 0, w: 'trennbar.' },
    { typ: 'mc', s: 'Hast du das Rezept schon ___?', o: ['ausprobiert', 'ausgeprobiert', 'ausprobieret'], a: 0, w: 'trennbar + -ieren.' },
    { typ: 'mc', s: 'Nachdem er die Arbeit beendet ___, ging er nach Hause.', o: ['hatte', 'hat', 'war'], a: 0, w: 'Plusquamperfekt.' },
    { typ: 'mc', s: 'Als wir ankamen, ___ der Film schon angefangen.', o: ['hatte', 'war', 'ist'], a: 0, w: 'anfangen ← haben.' },
    { typ: 'mc', s: 'Früher ___ ich alle Nachbarn.', o: ['kannte', 'kennte', 'kann'], a: 0, w: 'kennen – kannte.' },
    { typ: 'mc', s: 'Ich ___ den ganzen Tag im Bett geblieben.', o: ['bin', 'habe', 'hatte'], a: 0, w: 'bleiben ← sein.' },
    { typ: 'mc', s: 'Er hat Informatik ___.', o: ['studiert', 'gestudiert', 'studieren'], a: 0, w: '-ieren.' },
    { typ: 'mc', s: 'Du ___ damals sehr müde.', o: ['warst', 'wart', 'wast'], a: 0, w: 'sein – du warst.' },
    { typ: 'luecke', s: 'Ich habe die Tür ___. (zumachen)', a: ['zugemacht'], w: 'trennbar.' },
    { typ: 'luecke', s: 'Sie hat ihm die Wahrheit ___. (erzählen)', a: ['erzählt'], w: 'er- ← ohne ge.' },
    { typ: 'luecke', s: 'Gestern ___ es den ganzen Tag. (regnen, Präteritum)', a: ['regnete'], w: 'regn-e-te.' },
    { typ: 'luecke', s: 'Wir ___ an dich. (denken, Präteritum)', a: ['dachten'], w: 'Mischverb.' },
    { typ: 'luecke', s: 'Er ist Vater ___. (werden)', a: ['geworden'], w: 'werden – geworden.' },
    { typ: 'luecke', s: 'Ich ___ den Brief schon gelesen, als du anriefst. (haben, Plusquamperfekt)', a: ['hatte'], w: 'hatte + Partizip II.' },
    { typ: 'luecke', s: 'Sie ___ nach Köln umgezogen. (sein, Perfekt)', a: ['ist'], w: 'umziehen ← sein.' },
    { typ: 'luecke', s: 'Der Kellner ___ das Essen. (bringen, Präteritum)', a: ['brachte'], w: 'Mischverb.' }
  ]
};
