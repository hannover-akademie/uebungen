/* Grammatiktrainer – Modul Nebensatz mit „dass“ und Infinitiv mit „zu“ (B2–C1)
   gleiches Subjekt → zu-Infinitiv möglich; anderes Subjekt → dass; Objekt = Subjekt (bitten, erlauben, empfehlen); Verben nur mit dass (sagen, glauben? beides); Vergangenheit: dass … hat / gemacht zu haben; Korrelat es / darauf, … zu */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-dass-infinitiv'] = {
  id: 'b2-dass-infinitiv', titel: 'Nebensatz mit „dass“ und Infinitiv mit „zu“', ar: 'جملة dass أم المصدر مع zu؟', niveau: 'B2–C1',
  intro: 'إذا كان الفاعل في الجملتين واحدًا، نستخدم غالبًا zu + مصدر (أقصر وأجمل): Ich hoffe, dich bald zu sehen. إذا كان الفاعل مختلفًا، نستخدم dass: Ich hoffe, dass du bald kommst. وبعد أفعال مثل bitten وerlauben يكون المفعول هو فاعل المصدر.',
  tabVerben: ['⚖️', 'الأفعال'],
  tabPraep: ['🔀', 'dass أم zu؟'],
  verbenTitel: 'Verben mit dass oder zu',
  verbenAr: 'أفعال مع dass أو zu',
  verbenText: 'العمود الثالث: ماذا يمكن بعد الفعل.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Die Regel',
  praepAr: 'القاعدة',
  praepSvg: 'nebensatz',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى dass وzu. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Gleiches Subjekt', ar: 'نفس الفاعل', svg: 'nebensatz',
      text: 'إذا كان الفاعل في الجملتين واحدًا، نحوّل dass إلى zu + مصدر، ونحذف الفاعل الثاني.',
      bsp: [['Ich hoffe, **dass** ich die Prüfung bestehe. → Ich hoffe, die Prüfung **zu** bestehen.', 'آمل أن أنجح في الامتحان.'],
            ['Er verspricht, **dass** er pünktlich kommt. → Er verspricht, pünktlich **zu** kommen.', 'يعد بأن يأتي في الموعد.']] },
    { titel: 'Anderes Subjekt', ar: 'فاعل مختلف', svg: '',
      text: 'إذا كان الفاعل مختلفًا، لا بدّ من dass.',
      bsp: [['Ich hoffe, **dass du** die Prüfung bestehst.', 'آمل أن تنجح في الامتحان.'],
            ['Die Eltern freuen sich, **dass ihr Sohn** heiratet.', 'الوالدان فرحان لأنّ ابنهما سيتزوّج.']] },
    { titel: 'Objekt = Subjekt', ar: 'المفعول هو الفاعل', svg: 'wem-was',
      text: 'بعد bitten، erlauben، verbieten، empfehlen، raten، helfen يكون المفعول هو الذي يقوم بالفعل، فنستخدم zu.',
      bsp: [['Ich bitte **dich**, mir **zu** helfen. (= du hilfst)', 'أطلب منك أن تساعدني.'],
            ['Der Arzt empfiehlt **mir**, mehr Obst **zu** essen.', 'الطبيب ينصحني بأكل فاكهة أكثر.']] },
    { titel: 'Nur dass', ar: 'dass فقط', svg: '',
      text: 'بعد أفعال القول والمعرفة مثل sagen، wissen، erzählen، merken، sehen نستخدم dass غالبًا، حتّى مع نفس الفاعل.',
      bsp: [['Er **sagt**, **dass** er krank ist.', 'يقول إنّه مريض.'],
            ['Ich **weiß**, **dass** ich Fehler mache.', 'أعرف أنّني أرتكب أخطاء.']] },
    { titel: 'Vergangenheit und Korrelat', ar: 'الماضي والكلمة المرافقة', svg: 'perf-partizip',
      text: 'للماضي: dass … hat/ist ← Partizip II + zu haben/sein. أحيانًا توجد كلمة مرافقة في الجملة الرئيسية: es، darauf، daran، davon …',
      bsp: [['Er ist stolz, **dass** er gewonnen hat. → Er ist stolz, gewonnen **zu haben**.', 'هو فخور بأنّه فاز.'],
            ['Ich freue mich **darauf**, dich **zu** sehen.', 'أتطلّع إلى رؤيتك.'],
            ['**Es** ist schön, **dass** du da bist.', 'جميل أنّك هنا.']] }
  ],

  tabellen: [
    { titel: 'Die Entscheidung', ar: 'كيف أختار؟',
      kopf: ['Situation', 'Form', 'Beispiel'],
      zeilen: [['gleiches Subjekt', 'zu (oder dass)', 'Ich plane, ein Auto zu kaufen.'], ['anderes Subjekt', 'nur dass', 'Ich plane, dass wir ein Auto kaufen.'], ['Objekt handelt (bitten …)', 'zu', 'Ich bitte dich, zu kommen.'], ['sagen, wissen, glauben …', 'meist dass', 'Ich glaube, dass er recht hat.'], ['Modalverb im dass-Satz', 'zu + können', 'Ich hoffe, kommen zu können.']] },
    { titel: 'dass → zu: Zeitformen', ar: 'من dass إلى zu: الأزمنة',
      kopf: ['dass-Satz', 'zu-Infinitiv'],
      zeilen: [['dass ich komme', 'zu kommen'], ['dass ich gekommen bin', 'gekommen zu sein'], ['dass ich gearbeitet habe', 'gearbeitet zu haben'], ['dass ich eingeladen werde', 'eingeladen zu werden'], ['dass ich helfen kann', 'helfen zu können']] }
  ],

  // [Verb, Arabisch, Möglichkeit, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['hoffen', 'يأمل', 'dass / zu', 'Ich **hoffe**, bald eine Stelle **zu** finden.', 'آمل أن أجد وظيفة قريبًا.'],
      ['sich freuen', 'يفرح', 'dass / zu', 'Ich **freue mich**, **dass** du kommst.', 'أنا سعيد بمجيئك.'],
      ['vergessen', 'ينسى', 'dass / zu', 'Ich habe **vergessen**, dich an**zu**rufen.', 'نسيت أن أتّصل بك.'],
      ['sagen', 'يقول', 'meist dass', 'Sie **sagt**, **dass** sie müde ist.', 'تقول إنّها متعبة.'],
      ['bitten', 'يطلب', 'zu (Objekt handelt)', 'Ich **bitte** Sie, leise **zu** sein.', 'أطلب منكم أن تكونوا هادئين.'],
      ['wissen', 'يعرف', 'dass', 'Ich **weiß**, **dass** das schwer ist.', 'أعرف أنّ ذلك صعب.']
    ],
    b2: [
      ['versprechen', 'يعد', 'dass / zu', 'Er **verspricht**, sich **zu** bessern.', 'يعد بأن يتحسّن.'],
      ['erlauben', 'يسمح', 'zu (Objekt handelt)', 'Die Eltern **erlauben** ihm, allein **zu** reisen.', 'الوالدان يسمحان له بالسفر وحده.'],
      ['empfehlen', 'ينصح', 'zu (Objekt handelt)', 'Ich **empfehle** dir, den Kurs **zu** machen.', 'أنصحك بأخذ الدورة.'],
      ['befürchten', 'يخشى', 'dass / zu', 'Ich **befürchte**, den Zug **zu** verpassen.', 'أخشى أن يفوتني القطار.'],
      ['bedauern', 'يأسف', 'dass / zu (oft Perfekt)', 'Ich **bedauere**, nicht früher gekommen **zu sein**.', 'أأسف لأنّني لم آتِ مبكّرًا.'],
      ['behaupten', 'يدّعي', 'dass / zu', 'Er **behauptet**, **dass** er nichts weiß.', 'يدّعي أنّه لا يعرف شيئًا.'],
      ['sich erinnern an', 'يتذكّر', 'daran, dass / zu', 'Ich **erinnere mich daran**, das Fenster geschlossen **zu** haben.', 'أتذكّر أنّني أغلقت النافذة.'],
      ['merken', 'يلاحظ', 'dass', 'Ich **merke**, **dass** mein Deutsch besser wird.', 'ألاحظ أنّ ألمانيّتي تتحسّن.']
    ]
  },

  // [Regel, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['gleiches Subjekt', 'نفس الفاعل', 'Ich hoffe, zu gewinnen.', 'آمل أن أفوز.', '👤', 'zu ist besser'],
    ['anderes Subjekt', 'فاعل آخر', 'Ich hoffe, dass du gewinnst.', 'آمل أن تفوز.', '👥', 'nur dass'],
    ['Objekt handelt', 'المفعول يفعل', 'Ich rate dir, zu warten.', 'أنصحك بالانتظار.', '👉', 'bitten, raten, erlauben'],
    ['sagen / wissen', 'القول والمعرفة', 'Ich weiß, dass ich recht habe.', 'أعرف أنّني على حقّ.', '💬', 'meist dass'],
    ['Vergangenheit', 'الماضي', 'Ich bin froh, gekommen zu sein.', 'أنا سعيد لأنّني جئت.', '⏪', 'Partizip II + zu sein/haben']
  ],
  praepHinweis: 'انتبه: Ich verspreche dir, pünktlich zu sein (أنا أكون في الموعد) ← الفاعل هو ich. لكن: Ich bitte dich, pünktlich zu sein (أنت تكون في الموعد) ← الفاعل هو المفعول dich.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'dass oder zu?', ar: 'dass أم zu؟', niveau: 'B2', items: [
      { s: 'Ich hoffe, ___ du bald gesund wirst.', o: ['dass', 'zu', 'um'], a: 0, w: 'anderes Subjekt ← dass.' },
      { s: 'Ich hoffe, bald gesund ___ werden.', o: ['zu', 'dass', 'um'], a: 0, w: 'gleiches Subjekt ← zu.' },
      { s: 'Der Arzt rät mir, weniger ___ arbeiten.', o: ['zu', 'dass', '–'], a: 0, w: 'Objekt handelt ← zu.' },
      { s: 'Er weiß, ___ er Glück hatte.', o: ['dass', 'zu', 'ob zu'], a: 0, w: 'wissen ← dass.' },
      { s: 'Wir freuen uns, ___ ihr uns besucht.', o: ['dass', 'zu', 'um'], a: 0, w: 'anderes Subjekt.' },
      { s: 'Sie verspricht, mir ___ helfen.', o: ['zu', 'dass', '–'], a: 0, w: 'gleiches Subjekt.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Umformen', ar: 'حوّل', niveau: 'B2', items: [
      { s: 'Ich plane, dass ich nach Berlin ziehe.', o: ['Ich plane, nach Berlin zu ziehen.', 'Ich plane, dass nach Berlin zu ziehen.', 'Ich plane, nach Berlin ziehen.'], a: 0, w: 'zu.' },
      { s: 'Er ist froh, dass er die Stelle bekommen hat.', o: ['Er ist froh, die Stelle bekommen zu haben.', 'Er ist froh, die Stelle zu bekommen haben.', 'Er ist froh, die Stelle bekommen zu sein.'], a: 0, w: 'Partizip II + zu haben.' },
      { s: 'Ich hoffe, dass ich kommen kann.', o: ['Ich hoffe, kommen zu können.', 'Ich hoffe, zu kommen können.', 'Ich hoffe, können zu kommen.'], a: 0, w: 'Infinitiv + zu können.' },
      { s: 'Sie befürchtet, dass sie entlassen wird.', o: ['Sie befürchtet, entlassen zu werden.', 'Sie befürchtet, zu entlassen werden.', 'Sie befürchtet, entlassen werden zu sein.'], a: 0, w: 'Passiv: zu werden.' },
      { s: 'Ich bedauere, dass ich nicht gekommen bin.', o: ['Ich bedauere, nicht gekommen zu sein.', 'Ich bedauere, nicht gekommen zu haben.', 'Ich bedauere, nicht zu kommen sein.'], a: 0, w: 'kommen ← sein.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze dass oder zu', ar: 'أكمل بـ dass أو zu', niveau: 'B2', items: [
      { s: 'Ich habe vergessen, die Blumen ___ gießen.', a: ['zu'], w: 'zu.' },
      { s: 'Es ist schön, ___ wir uns wiedersehen.', a: ['dass'], w: 'dass.' },
      { s: 'Die Lehrerin erlaubt uns, das Wörterbuch ___ benutzen.', a: ['zu'], w: 'zu.' },
      { s: 'Ich glaube, ___ er recht hat.', a: ['dass'], w: 'dass.' },
      { s: 'Er freut sich darauf, seine Familie ___ sehen.', a: ['zu'], w: 'zu.' },
      { s: 'Sie ärgert sich, ___ der Bus schon wieder zu spät ist.', a: ['dass'], w: 'dass.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Ich', 'hoffe,', 'die', 'Prüfung', 'zu', 'bestehen'], p: '.', alt: [], ar: 'آمل أن أنجح في الامتحان.', g: 'gleiches Subjekt.' },
      { w: ['Ich', 'hoffe,', 'dass', 'du', 'die', 'Prüfung', 'bestehst'], p: '.', alt: [], ar: 'آمل أن تنجح في الامتحان.', g: 'anderes Subjekt.' },
      { w: ['Er', 'bittet', 'mich,', 'ihm', 'zu', 'helfen'], p: '.', alt: [], ar: 'يطلب منّي أن أساعده.', g: 'Objekt handelt.' },
      { w: ['Sie', 'ist', 'stolz,', 'die', 'Prüfung', 'bestanden', 'zu', 'haben'], p: '.', alt: [], ar: 'هي فخورة بأنّها نجحت في الامتحان.', g: 'Infinitiv Perfekt.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Ich hoffe, dass du morgen kommen.', f: 5, k: 'kommst', w: 'anderes Subjekt: dass du kommst.' },
      { s: 'Ich freue mich, dass dich zu sehen.', f: 3, k: '(weg)', w: 'kein dass vor zu: Ich freue mich, dich zu sehen.' },
      { s: 'Der Arzt empfiehlt mir, mehr schlafen.', f: 5, k: 'zu schlafen', w: 'Objekt handelt ← zu.' },
      { s: 'Er ist froh, die Arbeit gefunden zu sein.', f: 7, k: 'haben', w: 'finden ← haben.' },
      { s: 'Ich hoffe, zu kommen können.', f: 2, k: 'kommen zu', w: 'richtig: kommen zu können.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Eine E-Mail an die Freundin', ar: 'رسالة إلى الصديقة', niveau: 'B2', stimme: 'w',
      saetze: [
        'Liebe Salma, ich freue mich sehr, **dass** du im Mai nach Hannover kommst.',
        'Ich hoffe, dir viele schöne Orte zeigen **zu** können.',
        'Meine Mutter bittet dich, ihr ein Kochbuch aus Kairo mit**zu**bringen.',
        'Ich habe vergessen, dir meine neue Adresse **zu** schicken.',
        'Ich weiß, **dass** die Reise lang ist, aber es lohnt sich!'
      ],
      fragen: [
        { s: 'Wann kommt Salma?', o: ['im Mai', 'im Juni', 'im Dezember'], a: 0, w: 'Mai.' },
        { s: 'Was möchte die Schreiberin Salma zeigen?', o: ['viele schöne Orte', 'ihre Arbeit', 'ihre Schule'], a: 0, w: 'Orte.' },
        { s: 'Was soll Salma mitbringen?', o: ['ein Kochbuch', 'Gewürze', 'Kleidung'], a: 0, w: 'Kochbuch.' },
        { s: 'Was hat die Schreiberin vergessen?', o: ['ihre neue Adresse zu schicken', 'Salma anzurufen', 'das Ticket zu kaufen'], a: 0, w: 'Adresse.' }
      ] },
    { id: 'h2', titel: 'Beim Arzt', ar: 'عند الطبيب', niveau: 'B2', stimme: 'm',
      saetze: [
        'Der Arzt hat mir empfohlen, weniger Kaffee **zu** trinken.',
        'Er glaubt, **dass** mein Stress die Ursache für die Kopfschmerzen ist.',
        'Ich habe ihm versprochen, mehr Pausen **zu** machen.',
        'Meine Frau freut sich, **dass** ich endlich zum Arzt gegangen bin.',
        'Ich bin froh, den Termin nicht abgesagt **zu** haben.'
      ],
      fragen: [
        { s: 'Was soll der Mann weniger trinken?', o: ['Kaffee', 'Tee', 'Saft'], a: 0, w: 'Kaffee.' },
        { s: 'Was ist laut Arzt die Ursache?', o: ['Stress', 'zu wenig Schlaf', 'das Wetter'], a: 0, w: 'Stress.' },
        { s: 'Was hat der Mann versprochen?', o: ['mehr Pausen zu machen', 'Sport zu machen', 'Urlaub zu nehmen'], a: 0, w: 'Pausen.' },
        { s: 'Warum freut sich seine Frau?', o: ['Er ist endlich zum Arzt gegangen.', 'Er hat Urlaub.', 'Er trinkt keinen Kaffee mehr.'], a: 0, w: 'zum Arzt gegangen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich hoffe, ___ das Wetter schön bleibt.', o: ['dass', 'zu', 'um'], a: 0, w: 'dass.' },
    { typ: 'mc', s: 'Ich versuche, jeden Tag ___ laufen.', o: ['zu', 'dass', '–'], a: 0, w: 'zu.' },
    { typ: 'mc', s: 'Sie bittet ihn, das Fenster ___ öffnen.', o: ['zu', 'dass', '–'], a: 0, w: 'zu.' },
    { typ: 'mc', s: 'Wir wissen, ___ das nicht einfach ist.', o: ['dass', 'zu', 'um'], a: 0, w: 'dass.' },
    { typ: 'mc', s: 'Er ist stolz, die Prüfung ___.', o: ['bestanden zu haben', 'zu bestanden haben', 'bestanden zu sein'], a: 0, w: 'Infinitiv Perfekt.' },
    { typ: 'mc', s: 'Ich freue mich, dass ___ kommst.', o: ['du', 'dich', 'zu'], a: 0, w: 'Subjekt du.' },
    { typ: 'mc', s: 'Ich habe Angst, ___ zu verlieren.', o: ['den Job', 'dass den Job', 'ich den Job'], a: 0, w: 'gleiches Subjekt.' },
    { typ: 'mc', s: 'Die Eltern verbieten ihm, so spät nach Hause ___.', o: ['zu kommen', 'kommen', 'dass er kommt'], a: 0, w: 'zu.' },
    { typ: 'mc', s: 'Ich hoffe, dass ich helfen kann. =', o: ['Ich hoffe, helfen zu können.', 'Ich hoffe, zu helfen können.', 'Ich hoffe, können zu helfen.'], a: 0, w: 'helfen zu können.' },
    { typ: 'mc', s: 'Er bedauert, nicht früher ___.', o: ['gekommen zu sein', 'gekommen zu haben', 'zu kommen sein'], a: 0, w: 'sein.' },
    { typ: 'mc', s: 'Sie erinnert sich ___, ihn schon mal gesehen zu haben.', o: ['daran', 'darauf', 'davon'], a: 0, w: 'sich erinnern an ← daran.' },
    { typ: 'mc', s: 'Ich freue mich ___, dich am Wochenende zu sehen.', o: ['darauf', 'daran', 'dafür'], a: 0, w: 'sich freuen auf (Zukunft) ← darauf.' },
    { typ: 'luecke', s: 'Er verspricht, pünktlich ___ sein.', a: ['zu'], w: 'zu.' },
    { typ: 'luecke', s: 'Ich glaube, ___ sie recht hat.', a: ['dass'], w: 'dass.' },
    { typ: 'luecke', s: 'Es ist wichtig, ___ alle Teilnehmer pünktlich sind.', a: ['dass'], w: 'anderes Subjekt.' },
    { typ: 'luecke', s: 'Sie hofft, eingeladen zu ___. (Passiv)', a: ['werden'], w: 'werden.' },
    { typ: 'luecke', s: 'Ich rate dir, mehr Wasser ___ trinken.', a: ['zu'], w: 'zu.' },
    { typ: 'luecke', s: 'Er ist froh, die Wohnung gefunden zu ___.', a: ['haben'], w: 'haben.' },
    { typ: 'luecke', s: 'Wir hoffen, ___ ihr gut angekommen seid.', a: ['dass'], w: 'dass.' },
    { typ: 'luecke', s: 'Ich bin froh, rechtzeitig angekommen zu ___.', a: ['sein'], w: 'sein.' }
  ]
};
