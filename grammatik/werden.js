/* Grammatiktrainer – Modul werden (B1, Einheit 60)
   werden als Vollverb (Veränderung), Futur, Passiv, würde (Konjunktiv II); Formen in allen Zeiten */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['werden'] = {
  id: 'werden', titel: 'Das Verb werden', ar: 'الفعل werden واستخداماته', niveau: 'B1',
  intro: 'الفعل werden من أهمّ الأفعال في الألمانية، وله أربعة استخدامات. معناه الأصلي أصبح، مثل Er wird Arzt. ونستخدمه أيضًا فعلًا مساعدًا للمستقبل (Futur)، وللمبني للمجهول (Passiv)، وفي صيغة würde (Konjunktiv II).',
  tabVerben: ['🔤', 'تعبيرات مع werden'],
  tabPraep: ['🧩', 'الاستخدامات الأربعة'],
  verbenTitel: 'Typische Ausdrücke mit werden',
  verbenAr: 'تعبيرات شائعة مع werden بمعنى أصبح',
  verbenText: 'في العمود الثالث الصيغة في Perfekt. انتبه: في Perfekt نقول ist geworden مع sein.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن تعبير',
  praepTitel: 'Die vier Funktionen von werden',
  praepAr: 'werden مع ماذا؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى أشكال werden المكتوبة بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'werden = Veränderung', ar: 'werden بمعنى أصبح', svg: 'werden',
      text: 'عندما يأتي werden مع اسم أو صفة، فمعناه أصبح أو صار. هذا هو الفعل الأساسي (Vollverb).',
      bsp: [['Mein Sohn **wird** Ingenieur.', 'ابني سيصبح مهندسًا.'],
            ['Im Winter **wird** es früh dunkel.', 'في الشتاء يحلّ الظلام مبكّرًا.'],
            ['Meine Tochter **wird** morgen zehn Jahre alt.', 'ابنتي ستُتمّ غدًا عشر سنوات.']] },
    { titel: 'werden in allen Zeiten', ar: 'werden في كل الأزمنة', svg: '',
      text: 'Präteritum من werden هو wurde. وفي Perfekt نقول ist geworden، أي مع sein ومع ge.',
      bsp: [['Er **wurde** 2015 Vater.', 'أصبح أبًا عام 2015.'],
            ['Sie **ist** Ärztin **geworden**.', 'أصبحت طبيبة.'],
            ['Es **ist** kalt **geworden**.', 'صار الجوّ باردًا.']] },
    { titel: 'werden + Infinitiv = Futur', ar: 'werden مع المصدر', svg: '',
      text: 'مع المصدر في آخر الجملة نتكلّم عن المستقبل أو نخمّن.',
      bsp: [['Ich **werde** dich morgen **anrufen**.', 'سأتّصل بك غدًا.'],
            ['Er **wird** wohl krank **sein**.', 'لعلّه مريض.']] },
    { titel: 'werden + Partizip II = Passiv', ar: 'werden مع التصريف الثالث', svg: '',
      text: 'مع التصريف الثالث في آخر الجملة يكون المعنى مبنيًّا للمجهول. في Perfekt نقول worden بدون ge.',
      bsp: [['Das Auto **wird repariert**.', 'السيارة تُصلَح.'],
            ['Das Auto **ist repariert worden**.', 'السيارة أُصلحت.']] },
    { titel: 'würde + Infinitiv = Konjunktiv II', ar: 'würde مع المصدر', svg: '',
      text: 'الصيغة würde هي Konjunktiv II من werden. نستخدمها للأمنيات والطلبات المهذّبة.',
      bsp: [['Ich **würde** gern in Hamburg **wohnen**.', 'أودّ أن أسكن في هامبورغ.'],
            ['**Würden** Sie mir bitte **helfen**?', 'هل تساعدني من فضلك؟']] },
    { titel: 'geworden oder worden?', ar: 'geworden أم worden؟', svg: '',
      text: 'geworden مع ge للفعل الأساسي بمعنى أصبح. و worden بدون ge فقط في Passiv بعد التصريف الثالث.',
      bsp: [['Er ist Lehrer **geworden**.', 'أصبح معلّمًا.'],
            ['Er ist **gefragt worden**.', 'سُئل.']] },
    { titel: 'Wie erkenne ich die Funktion?', ar: 'كيف أعرف الاستخدام؟', svg: '',
      text: 'انظر إلى آخر الجملة. إذا وجدت مصدرًا فهو Futur، وإذا وجدت التصريف الثالث فهو Passiv، وإذا وجدت اسمًا أو صفة فهو بمعنى أصبح.',
      bsp: [['Ali **wird** Koch.', '← اسم: أصبح'],
            ['Ali **wird kochen**.', '← مصدر: Futur'],
            ['Das Essen **wird gekocht**.', '← تصريف ثالث: Passiv']] }
  ],

  tabellen: [
    { titel: 'werden in allen Zeiten', ar: 'تصريف werden',
      kopf: ['Person', 'Präsens', 'Präteritum', 'Perfekt'],
      zeilen: [['ich', '**werde**', '**wurde**', 'bin **geworden**'], ['du', '**wirst**', '**wurdest**', 'bist **geworden**'], ['er / sie / es', '**wird**', '**wurde**', 'ist **geworden**'], ['wir', '**werden**', '**wurden**', 'sind **geworden**'], ['ihr', '**werdet**', '**wurdet**', 'seid **geworden**'], ['sie / Sie', '**werden**', '**wurden**', 'sind **geworden**']] },
    { titel: 'Konjunktiv II: würde', ar: 'صيغة würde',
      kopf: ['Person', 'Form'],
      zeilen: [['ich', '**würde**'], ['du', '**würdest**'], ['er / sie / es', '**würde**'], ['wir', '**würden**'], ['ihr', '**würdet**'], ['sie / Sie', '**würden**']] },
    { titel: 'Die vier Funktionen', ar: 'الاستخدامات الأربعة',
      kopf: ['Funktion', 'Form', 'Beispiel'],
      zeilen: [['Veränderung', 'werden + Nomen / Adjektiv', 'Sie **wird** Lehrerin.'], ['Futur I', 'werden + Infinitiv', 'Sie **wird** morgen **kommen**.'], ['Passiv', 'werden + Partizip II', 'Sie **wird** oft **gefragt**.'], ['Konjunktiv II', 'würde + Infinitiv', 'Sie **würde** gern **kommen**.']] }
  ],

  // [Ausdruck, Arabisch, Perfekt, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['alt werden', 'يكبر في السن', 'ist alt geworden', 'Mein Opa **wird** 80.', 'جدّي سيُتمّ 80 سنة.'],
      ['kalt werden', 'يبرد', 'ist kalt geworden', 'Es **wird** kalt.', 'الجوّ يبرد.'],
      ['warm werden', 'يدفأ', 'ist warm geworden', 'Im April **wird** es warm.', 'في أبريل يدفأ الجوّ.'],
      ['dunkel werden', 'يظلم', 'ist dunkel geworden', 'Es **wird** schon dunkel.', 'بدأ الظلام.'],
      ['Lehrer werden', 'يصبح معلّمًا', 'ist Lehrer geworden', 'Ich möchte Lehrer **werden**.', 'أريد أن أصبح معلّمًا.']
    ],
    a2: [
      ['krank werden', 'يمرض', 'ist krank geworden', 'Ich bin krank **geworden**.', 'مرضت.'],
      ['gesund werden', 'يتعافى', 'ist gesund geworden', '**Werde** schnell wieder gesund!', 'أتمنّى لك الشفاء العاجل!'],
      ['müde werden', 'يتعب', 'ist müde geworden', 'Die Kinder **werden** müde.', 'الأطفال يتعبون.'],
      ['Vater / Mutter werden', 'يصبح أبًا / أمًّا', 'ist Vater geworden', 'Er ist letztes Jahr Vater **geworden**.', 'أصبح أبًا السنة الماضية.'],
      ['teurer werden', 'يغلو', 'ist teurer geworden', 'Alles **wird** teurer.', 'كل شيء يغلو.'],
      ['besser werden', 'يتحسّن', 'ist besser geworden', 'Mein Deutsch **wird** besser.', 'لغتي الألمانية تتحسّن.'],
      ['fertig werden', 'ينتهي', 'ist fertig geworden', 'Wann **wirst** du fertig?', 'متى ستنتهي؟']
    ],
    b1: [
      ['nervös werden', 'يتوتّر', 'ist nervös geworden', 'Vor der Prüfung **werde** ich nervös.', 'قبل الامتحان أتوتّر.'],
      ['wütend werden', 'يغضب', 'ist wütend geworden', 'Der Chef **wurde** wütend.', 'المدير غضب.'],
      ['arbeitslos werden', 'يصبح عاطلًا', 'ist arbeitslos geworden', 'Er ist arbeitslos **geworden**.', 'أصبح عاطلًا عن العمل.'],
      ['selbstständig werden', 'يستقلّ / يعمل لحسابه', 'ist selbstständig geworden', 'Sie ist als Friseurin selbstständig **geworden**.', 'أصبحت تعمل لحسابها مصفّفة شعر.'],
      ['Mitglied werden', 'يصبح عضوًا', 'ist Mitglied geworden', 'Ich bin Mitglied im Sportverein **geworden**.', 'أصبحت عضوًا في النادي الرياضي.'],
      ['deutscher Staatsbürger werden', 'يحصل على الجنسيّة الألمانيّة', 'ist Staatsbürger geworden', 'Er will deutscher Staatsbürger **werden**.', 'يريد أن يحصل على الجنسيّة الألمانيّة.'],
      ['schlimmer werden', 'يزداد سوءًا', 'ist schlimmer geworden', 'Die Schmerzen **werden** schlimmer.', 'الألم يزداد سوءًا.'],
      ['klar werden', 'يتّضح', 'ist klar geworden', 'Mir **wurde** klar, dass ich Hilfe brauche.', 'اتّضح لي أنّي أحتاج إلى مساعدة.'],
      ['schlecht werden (+ Dativ)', 'يشعر بالغثيان', 'ist schlecht geworden', 'Mir **wird** im Bus schlecht.', 'أشعر بالغثيان في الباص.'],
      ['aus … wird …', 'يتحوّل … إلى …', 'ist geworden', 'Aus dem Hobby **wurde** ein Beruf.', 'تحوّلت الهواية إلى مهنة.'],
      ['zu … werden (B2)', 'يتحوّل إلى', 'ist geworden', 'Das Wasser **wird** zu Eis.', 'الماء يتحوّل إلى ثلج.']
    ]
  },

  // [Form, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['werden + Nomen', 'يصبح', 'Sie **wird** Ärztin.', 'ستصبح طبيبة.', '🧑‍⚕️', 'Vollverb'],
    ['werden + Adjektiv', 'يصبح / يصير', 'Es **wird** heiß.', 'الجوّ يصير حارًّا.', '🌡️', 'Vollverb'],
    ['werden + Infinitiv', 'المستقبل', 'Sie **wird** morgen **kommen**.', 'ستأتي غدًا.', '🔮', 'Futur I'],
    ['werden + Partizip II', 'المبني للمجهول', 'Das Brot **wird gebacken**.', 'الخبز يُخبز.', '⚙️', 'Passiv'],
    ['würde + Infinitiv', 'الأمنية / الطلب', 'Ich **würde** gern **reisen**.', 'أودّ أن أسافر.', '💭', 'Konjunktiv II'],
    ['ist … geworden', 'أصبح (ماضٍ)', 'Er **ist** Vater **geworden**.', 'أصبح أبًا.', '✅', 'Perfekt Vollverb'],
    ['ist … worden', 'المبني للمجهول (ماضٍ)', 'Er **ist** operiert **worden**.', 'أُجريت له عملية.', '🏥', 'Perfekt Passiv']
  ],
  praepHinweis: 'انظر دائمًا إلى آخر الجملة لتعرف الاستخدام.',

  uebungen: [
    { id: 'u1', typ: 'sortieren', titel: 'Welche Funktion hat werden?', ar: 'ما وظيفة werden؟', niveau: 'B1',
      gruppen: ['Veränderung', 'Futur', 'Passiv', 'Konjunktiv II'], items: [
      { s: 'Mein Bruder *wird* Polizist.', a: 0, w: 'werden + Nomen.' },
      { s: 'Wir *werden* am Samstag *grillen*.', a: 1, w: 'werden + Infinitiv.' },
      { s: 'Die Post *wird* morgens *gebracht*.', a: 2, w: 'werden + Partizip II.' },
      { s: 'Ich *würde* gern Pilot *werden*.', a: 3, w: 'würde.' },
      { s: 'Es *wird* langsam warm.', a: 0, w: 'werden + Adjektiv.' },
      { s: 'Er *wird* uns bestimmt *helfen*.', a: 1, w: 'werden + Infinitiv.' },
      { s: 'Hier *wird* ein Kindergarten *gebaut*.', a: 2, w: 'Passiv.' },
      { s: '*Würdest* du mir das Salz *geben*?', a: 3, w: 'würde.' },
      { s: 'Die Kinder *sind* groß *geworden*.', a: 0, w: 'Perfekt Vollverb.' },
      { s: 'Das Fenster *ist* geöffnet *worden*.', a: 2, w: 'Perfekt Passiv.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze werden im Präsens', ar: 'أكمل werden في المضارع', niveau: 'B1', items: [
      { s: 'Ich ___ im Mai 25 Jahre alt.', a: ['werde'], w: 'ich ← werde.' },
      { s: 'Du ___ ja ganz rot!', a: ['wirst'], w: 'du ← wirst.' },
      { s: 'Es ___ schon dunkel.', a: ['wird'], w: 'es ← wird.' },
      { s: 'Wir ___ langsam müde.', a: ['werden'], w: 'wir ← werden.' },
      { s: 'Was ___ ihr später von Beruf?', a: ['werdet'], w: 'ihr ← werdet.' },
      { s: 'Die Tage ___ im Sommer länger.', a: ['werden'], w: 'Plural ← werden.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'Präteritum und Perfekt', ar: 'werden في الماضي', niveau: 'B1', items: [
      { s: 'Letztes Jahr ___ sie Mutter.', o: ['wurde', 'wird', 'würde'], a: 0, w: 'Präteritum ← wurde.' },
      { s: 'Mein Bruder ist Arzt ___.', o: ['geworden', 'worden', 'gewurden'], a: 0, w: 'Vollverb ← geworden.' },
      { s: 'Es ___ gestern sehr kalt.', o: ['wurde', 'wird', 'worden'], a: 0, w: 'Präteritum ← wurde.' },
      { s: 'Wir ___ müde geworden.', o: ['sind', 'haben', 'werden'], a: 0, w: 'Perfekt mit sein.' },
      { s: 'Der Dieb ist gefasst ___.', o: ['worden', 'geworden', 'werden'], a: 0, w: 'Passiv ← worden.' },
      { s: 'Ihr ___ damals sehr schnell fertig.', o: ['wurdet', 'wurden', 'wurde'], a: 0, w: 'ihr ← wurdet.' }
    ] },
    { id: 'u4', typ: 'luecke', titel: 'Ergänze die Form von werden', ar: 'أكمل بالصيغة المناسبة', niveau: 'B1', items: [
      { s: 'Gestern ___ es plötzlich sehr windig.', a: ['wurde'], w: 'gestern ← wurde.' },
      { s: 'Sie ist letzte Woche Oma ___.', a: ['geworden'], w: 'Perfekt Vollverb.' },
      { s: '___ Sie mir bitte den Weg zeigen?', a: ['Würden'], w: 'höfliche Bitte ← Würden.' },
      { s: 'Das Paket ist gestern geliefert ___.', a: ['worden'], w: 'Perfekt Passiv.' },
      { s: 'Ich ___ gern mehr reisen, aber ich habe kein Geld.', a: ['würde'], w: 'Wunsch ← würde.' },
      { s: 'Nächstes Jahr ___ ich bestimmt besser Deutsch sprechen.', a: ['werde'], w: 'Futur ← werde.' }
    ] },
    { id: 'u5', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'B1', items: [
      { w: ['Mein', 'Sohn', 'möchte', 'Pilot', 'werden'], p: '.', alt: [], ar: 'ابني يريد أن يصبح طيّارًا.', g: 'Modalverb + werden am Ende.' },
      { w: ['Im', 'Winter', 'wird', 'es', 'früh', 'dunkel'], p: '.', alt: [['Es', 'wird', 'im', 'Winter', 'früh', 'dunkel']], ar: 'في الشتاء يحلّ الظلام مبكّرًا.', g: 'Veränderung.' },
      { w: ['Sie', 'ist', 'Krankenschwester', 'geworden'], p: '.', alt: [], ar: 'أصبحت ممرّضة.', g: 'Perfekt.' },
      { w: ['Mir', 'wird', 'im', 'Auto', 'schlecht'], p: '.', alt: [['Im', 'Auto', 'wird', 'mir', 'schlecht']], ar: 'أشعر بالغثيان في السيارة.', g: 'mir wird schlecht.' },
      { w: ['Aus', 'dem', 'Hobby', 'wurde', 'ein', 'Beruf'], p: '.', alt: [], ar: 'تحوّلت الهواية إلى مهنة.', g: 'aus … wird …' },
      { w: ['Wann', 'wirst', 'du', 'fertig'], p: '?', alt: [], ar: 'متى ستنتهي؟', g: 'W-Frage.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Er hat Lehrer geworden, weil er Kinder mag.', f: 1, k: 'ist', w: 'Perfekt mit sein.' },
      { s: 'Sie ist Ärztin worden und arbeitet in Kairo.', f: 3, k: 'geworden', w: 'Vollverb ← geworden.' },
      { s: 'Das Haus ist 1990 gebaut geworden und steht in Hannover.', f: 5, k: 'worden', w: 'Passiv ← worden.' },
      { s: 'Du wird immer besser in Deutsch.', f: 1, k: 'wirst', w: 'du ← wirst.' },
      { s: 'Gestern wird es sehr heiß.', f: 1, k: 'wurde', w: 'gestern ← wurde.' },
      { s: 'Ich werde gern einen Kaffee trinken, aber die Maschine ist kaputt.', f: 1, k: 'würde', w: 'Wunsch ← würde.' }
    ] },
    { id: 'u7', typ: 'mc', titel: 'geworden, worden oder werden?', ar: 'اختر الكلمة الصحيحة', niveau: 'B1', items: [
      { s: 'Mein Opa ist 90 Jahre alt ___.', o: ['geworden', 'worden', 'werden'], a: 0, w: 'Vollverb.' },
      { s: 'Der Brief ist schon geschrieben ___.', o: ['worden', 'geworden', 'werden'], a: 0, w: 'Passiv.' },
      { s: 'Ich will Mechaniker ___.', o: ['werden', 'geworden', 'worden'], a: 0, w: 'Modalverb + Infinitiv.' },
      { s: 'Die Straße muss repariert ___.', o: ['werden', 'worden', 'geworden'], a: 0, w: 'Passiv mit Modalverb.' },
      { s: 'Es ist plötzlich still ___.', o: ['geworden', 'worden', 'werden'], a: 0, w: 'Vollverb.' },
      { s: 'Wir sind zur Party eingeladen ___.', o: ['worden', 'geworden', 'werden'], a: 0, w: 'Passiv.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Wie aus einem Hobby ein Beruf wurde', ar: 'كيف أصبحت الهواية مهنة', niveau: 'B1', stimme: 'm',
      saetze: [
        'Als Kind in Mansoura habe ich gern mit meinem Vater Möbel repariert.',
        'Mit 18 **wurde** ich Soldat, aber das hat mir nicht gefallen.',
        'Später bin ich nach Deutschland gekommen und Tischler **geworden**.',
        'Am Anfang **wurde** ich oft nervös, weil mein Deutsch nicht so gut war.',
        'Aber mit der Zeit **ist** es immer besser **geworden**.',
        'Letztes Jahr **bin** ich selbstständig **geworden**.',
        'Jetzt **werden** in meiner Werkstatt schöne Tische und Schränke **gebaut**.',
        'Und nächstes Jahr **werde** ich einen Lehrling **ausbilden**.'
      ],
      fragen: [
        { s: 'Was machte er als Kind gern?', o: ['Möbel reparieren', 'Fußball spielen', 'kochen'], a: 0, w: 'Möbel repariert.' },
        { s: 'Was wurde er mit 18?', o: ['Soldat', 'Tischler', 'Lehrer'], a: 0, w: 'wurde ich Soldat.' },
        { s: 'Warum wurde er am Anfang oft nervös?', o: ['Sein Deutsch war nicht so gut.', 'Er hatte kein Geld.', 'Er war krank.'], a: 0, w: 'weil mein Deutsch nicht so gut war.' },
        { s: 'Was wird er nächstes Jahr machen?', o: ['einen Lehrling ausbilden', 'eine neue Werkstatt öffnen', 'nach Ägypten zurückgehen'], a: 0, w: 'einen Lehrling ausbilden.' }
      ] },
    { id: 'h2', titel: 'Herbst in Hannover', ar: 'الخريف في هانوفر', niveau: 'B1', stimme: 'w',
      saetze: [
        'Jetzt im Oktober **wird** es in Hannover langsam kalt.',
        'Die Blätter **werden** gelb und rot.',
        'Abends **wird** es schon um sechs Uhr dunkel.',
        'Viele Menschen **werden** in dieser Zeit schneller krank.',
        'Deshalb **wird** empfohlen, warme Kleidung zu tragen und viel Tee zu trinken.',
        'Letzten Winter **bin** ich zweimal krank **geworden**.',
        'Dieses Jahr **werde** ich besser auf meine Gesundheit **achten**.',
        'Ehrlich gesagt **würde** ich den Winter lieber in Ägypten **verbringen**.'
      ],
      fragen: [
        { s: 'Wann wird es abends dunkel?', o: ['um sechs Uhr', 'um acht Uhr', 'um vier Uhr'], a: 0, w: 'um sechs Uhr dunkel.' },
        { s: 'Was wird empfohlen?', o: ['warme Kleidung und viel Tee', 'viel Sport', 'Urlaub machen'], a: 0, w: 'warme Kleidung … viel Tee.' },
        { s: 'Wie oft war sie letzten Winter krank?', o: ['zweimal', 'einmal', 'nie'], a: 0, w: 'zweimal krank geworden.' },
        { s: 'Wo würde sie den Winter lieber verbringen?', o: ['in Ägypten', 'in Hannover', 'in den Bergen'], a: 0, w: 'lieber in Ägypten.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Mein Sohn ___ nächstes Jahr zehn.', o: ['wird', 'würde', 'wurde'], a: 0, w: 'Vollverb Präsens.' },
    { typ: 'mc', s: 'Sie ist Ärztin ___.', o: ['geworden', 'worden', 'gewurden'], a: 0, w: 'Vollverb Perfekt.' },
    { typ: 'mc', s: 'Das Auto ist repariert ___.', o: ['worden', 'geworden', 'werden'], a: 0, w: 'Passiv Perfekt.' },
    { typ: 'mc', s: 'Gestern ___ es sehr heiß.', o: ['wurde', 'wird', 'würde'], a: 0, w: 'Präteritum.' },
    { typ: 'mc', s: '___ du mir helfen? (höflich)', o: ['Würdest', 'Wurdest', 'Wirst'], a: 0, w: 'Konjunktiv II.' },
    { typ: 'mc', s: '„Er wird morgen kommen.“ ist …', o: ['Futur', 'Passiv', 'Veränderung'], a: 0, w: 'werden + Infinitiv.' },
    { typ: 'mc', s: '„Das Haus wird gebaut.“ ist …', o: ['Passiv', 'Futur', 'Konjunktiv II'], a: 0, w: 'werden + Partizip II.' },
    { typ: 'mc', s: '„Es wird kalt.“ ist …', o: ['Veränderung', 'Futur', 'Passiv'], a: 0, w: 'werden + Adjektiv.' },
    { typ: 'mc', s: 'Er ___ Vater geworden.', o: ['ist', 'hat', 'wird'], a: 0, w: 'Perfekt mit sein.' },
    { typ: 'mc', s: 'Du ___ ja ganz blass!', o: ['wirst', 'wird', 'werdest'], a: 0, w: 'du ← wirst.' },
    { typ: 'mc', s: 'Mir ___ im Bus immer schlecht.', o: ['wird', 'werde', 'bin'], a: 0, w: 'es wird mir schlecht.' },
    { typ: 'mc', s: 'Ich möchte Krankenpfleger ___.', o: ['werden', 'geworden', 'worden'], a: 0, w: 'Infinitiv.' },
    { typ: 'luecke', s: 'Es ___ im Herbst früh dunkel.', a: ['wird'], w: 'es ← wird.' },
    { typ: 'luecke', s: 'Wir sind letztes Jahr Eltern ___.', a: ['geworden'], w: 'Vollverb Perfekt.' },
    { typ: 'luecke', s: 'Der Termin ist verschoben ___.', a: ['worden'], w: 'Passiv Perfekt.' },
    { typ: 'luecke', s: 'Ihr ___ immer besser!', a: ['werdet'], w: 'ihr ← werdet.' },
    { typ: 'luecke', s: '2010 ___ er Lehrer.', a: ['wurde'], w: 'Präteritum.' },
    { typ: 'luecke', s: 'Ich ___ gern am Meer wohnen.', a: ['würde'], w: 'Wunsch ← würde.' },
    { typ: 'luecke', s: 'Er ___ morgen bestimmt anrufen.', a: ['wird'], w: 'Futur ← wird.' },
    { typ: 'luecke', s: 'Die Preise sind teurer ___.', a: ['geworden'], w: 'Vollverb Perfekt.' }
  ]
};
