/* Grammatiktrainer – Modul Infinitiv mit zu (B1, Einheit 68)
   Verben + zu, Nomen + zu (Lust/Zeit/Angst), Adjektive (Es ist wichtig, … zu), trennbare Verben, nicht brauchen zu, dass-Satz-Alternative */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['infinitiv-zu'] = {
  id: 'infinitiv-zu', titel: 'Infinitiv mit zu', ar: 'المصدر مع zu', niveau: 'B1',
  intro: 'بعد أفعال وأسماء وصفات كثيرة يأتي المصدر مع zu في آخر الجملة، مثل Ich versuche, mehr Deutsch zu sprechen. مع الأفعال المنفصلة تأتي zu في الوسط، مثل anzurufen. أمّا بعد الأفعال الناقصة فلا نستخدم zu.',
  tabVerben: ['🔤', 'أفعال مع zu'],
  tabPraep: ['🧩', 'أسماء وصفات مع zu'],
  verbenTitel: 'Verben mit zu-Infinitiv',
  verbenAr: 'أفعال يأتي بعدها المصدر مع zu',
  verbenText: 'في العمود الثالث الصيغة في Perfekt. بعد هذه الأفعال يأتي المصدر مع zu في آخر الجملة.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Nomen und Adjektive mit zu',
  praepAr: 'أسماء وصفات يأتي بعدها zu',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى المصادر مع zu المكتوبة بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Verb + zu + Infinitiv', ar: 'فعل + zu + مصدر', svg: 'zu-inf',
      text: 'بعد أفعال مثل versuchen و vergessen و anfangen يأتي المصدر مع zu في آخر الجملة. نضع غالبًا فاصلة قبل جملة zu.',
      bsp: [['Ich **versuche**, jeden Tag Deutsch **zu sprechen**.', 'أحاول أن أتكلّم الألمانية كل يوم.'],
            ['Er hat **vergessen**, die Tür **zu schließen**.', 'نسي أن يغلق الباب.'],
            ['Es **hat angefangen** **zu regnen**.', 'بدأت تمطر.']] },
    { titel: 'Trennbare Verben', ar: 'الأفعال المنفصلة', svg: '',
      text: 'مع الأفعال المنفصلة تأتي zu بين البادئة والفعل، وتُكتب كلمة واحدة.',
      bsp: [['anrufen → Vergiss nicht, mich **anzurufen**!', 'لا تنسَ أن تتّصل بي!'],
            ['einkaufen → Ich habe keine Zeit, **einzukaufen**.', 'ليس عندي وقت للتسوّق.'],
            ['aufstehen → Es ist schwer, früh **aufzustehen**.', 'من الصعب الاستيقاظ مبكّرًا.']] },
    { titel: 'Nomen + zu', ar: 'اسم + zu', svg: '',
      text: 'بعد تعبيرات مثل Lust haben و Zeit haben و Angst haben يأتي المصدر مع zu.',
      bsp: [['Hast du **Lust**, ins Kino **zu gehen**?', 'هل لديك رغبة في الذهاب إلى السينما؟'],
            ['Ich habe keine **Zeit**, dich **abzuholen**.', 'ليس عندي وقت لآخذك.'],
            ['Sie hat **Angst**, allein **zu fliegen**.', 'تخاف أن تسافر بالطائرة وحدها.']] },
    { titel: 'Es ist + Adjektiv + zu', ar: 'من … أن …', svg: '',
      text: 'بعد Es ist مع صفة مثل wichtig و schwer و leicht و verboten يأتي المصدر مع zu.',
      bsp: [['**Es ist wichtig**, pünktlich **zu sein**.', 'من المهم الالتزام بالموعد.'],
            ['**Es ist verboten**, hier **zu rauchen**.', 'التدخين ممنوع هنا.'],
            ['**Es ist nicht leicht**, eine Wohnung **zu finden**.', 'ليس من السهل إيجاد شقّة.']] },
    { titel: 'Ohne zu: Modalverben', ar: 'بدون zu: الأفعال الناقصة', svg: '',
      text: 'بعد الأفعال الناقصة (können و müssen و wollen …) وبعد werden و lassen و gehen و sehen و hören لا نستخدم zu.',
      bsp: [['Ich **muss** heute **arbeiten**. (nicht: zu arbeiten)', 'يجب أن أعمل اليوم.'],
            ['Wir **gehen** heute **schwimmen**.', 'سنذهب للسباحة اليوم.'],
            ['Ich **versuche**, heute **zu arbeiten**.', 'أحاول أن أعمل اليوم. (مع zu)']] },
    { titel: 'zu-Infinitiv oder dass-Satz?', ar: 'zu أم dass؟', svg: '',
      text: 'إذا كان الفاعل في الجملتين هو نفس الشخص نستخدم zu غالبًا. وإذا كان الفاعل مختلفًا نستخدم dass.',
      bsp: [['**Ich** hoffe, dass **ich** die Prüfung bestehe. → Ich hoffe, die Prüfung **zu bestehen**.', 'أتمنّى أن أنجح في الامتحان.'],
            ['**Ich** hoffe, dass **du** die Prüfung bestehst.', 'أتمنّى أن تنجح أنت. (dass فقط)']] },
    { titel: 'nicht brauchen zu', ar: 'لا داعي أن …', svg: '',
      text: 'nicht brauchen مع zu معناها لا يجب، أي لا داعي. وهي عكس müssen.',
      bsp: [['Du **brauchst** morgen nicht **zu kommen**.', 'لا داعي أن تأتي غدًا.'],
            ['Sie **brauchen** keinen Termin **zu machen**.', 'لا داعي لحجز موعد.']] }
  ],

  tabellen: [
    { titel: 'Satzbau', ar: 'ترتيب الجملة',
      kopf: ['Hauptsatz', 'Komma', 'Ergänzungen', 'zu + Infinitiv'],
      zeilen: [['Ich versuche', ',', 'mehr Obst', '**zu essen**.'], ['Ich habe vergessen', ',', 'dich', '**anzurufen**.'], ['Es ist wichtig', ',', 'jeden Tag', '**zu üben**.'], ['Hast du Lust', ',', 'mit mir', '**zu kochen**?']] },
    { titel: 'Mit oder ohne zu?', ar: 'مع zu أم بدونها؟',
      kopf: ['mit zu', 'ohne zu'],
      zeilen: [['Ich **versuche**, **zu** kommen.', 'Ich **kann** kommen.'], ['Ich **habe vor**, **zu** reisen.', 'Ich **will** reisen.'], ['Ich **vergesse**, **zu** essen.', 'Ich **gehe** essen.'], ['Er **braucht** nicht **zu** arbeiten.', 'Er **muss** nicht arbeiten.']] },
    { titel: 'Verben mit Vorsilbe', ar: 'الأفعال المنفصلة وغير المنفصلة',
      kopf: ['Verb', 'mit zu'],
      zeilen: [['anrufen', 'an**zu**rufen'], ['einkaufen', 'ein**zu**kaufen'], ['mitkommen', 'mit**zu**kommen'], ['bezahlen (untrennbar)', '**zu** bezahlen'], ['verstehen (untrennbar)', '**zu** verstehen']] }
  ],

  // [Verb, Arabisch, Perfekt, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['vergessen', 'ينسى', 'hat vergessen', 'Vergiss nicht, Brot **zu kaufen**!', 'لا تنسَ أن تشتري خبزًا!'],
      ['anfangen', 'يبدأ', 'hat angefangen', 'Es fängt an **zu regnen**.', 'بدأت تمطر.'],
      ['Lust haben', 'لديه رغبة', 'hat Lust gehabt', 'Hast du Lust, Tee **zu trinken**?', 'هل تريد أن تشرب شايًا؟'],
      ['Zeit haben', 'لديه وقت', 'hat Zeit gehabt', 'Ich habe keine Zeit, **zu kochen**.', 'ليس عندي وقت للطبخ.']
    ],
    a2: [
      ['versuchen', 'يحاول', 'hat versucht', 'Ich versuche, früh **aufzustehen**.', 'أحاول أن أستيقظ مبكّرًا.'],
      ['beginnen', 'يبدأ', 'hat begonnen', 'Er hat begonnen, Deutsch **zu lernen**.', 'بدأ يتعلّم الألمانية.'],
      ['aufhören', 'يتوقّف', 'hat aufgehört', 'Ich höre auf **zu rauchen**.', 'أتوقّف عن التدخين.'],
      ['vorhaben', 'ينوي', 'hat vorgehabt', 'Wir haben vor, **umzuziehen**.', 'ننوي الانتقال.'],
      ['hoffen', 'يأمل', 'hat gehofft', 'Ich hoffe, dich bald **zu sehen**.', 'آمل أن أراك قريبًا.'],
      ['Angst haben', 'يخاف', 'hat Angst gehabt', 'Sie hat Angst, Fehler **zu machen**.', 'تخاف أن تخطئ.'],
      ['sich freuen', 'يفرح', 'hat sich gefreut', 'Ich freue mich, Sie **kennenzulernen**.', 'سعيد بالتعرّف عليك.'],
      ['planen', 'يخطّط', 'hat geplant', 'Wir planen, im Mai **zu heiraten**.', 'نخطّط أن نتزوّج في مايو.']
    ],
    b1: [
      ['beschließen', 'يقرّر', 'hat beschlossen', 'Er hat beschlossen, eine Ausbildung **zu machen**.', 'قرّر أن يقوم بتدريب مهني.'],
      ['sich entschließen', 'يعزم', 'hat sich entschlossen', 'Ich habe mich entschlossen, **umzuziehen**.', 'عزمت على الانتقال.'],
      ['empfehlen', 'ينصح بـ', 'hat empfohlen', 'Der Arzt empfiehlt mir, mehr **zu laufen**.', 'الطبيب ينصحني أن أمشي أكثر.'],
      ['raten', 'ينصح', 'hat geraten', 'Ich rate dir, den Vertrag genau **zu lesen**.', 'أنصحك أن تقرأ العقد بدقّة.'],
      ['bitten', 'يطلب', 'hat gebeten', 'Sie bittet mich, leiser **zu sprechen**.', 'تطلب منّي أن أتكلّم بصوت أخفض.'],
      ['erlauben', 'يسمح', 'hat erlaubt', 'Der Chef erlaubt uns, früher **zu gehen**.', 'المدير يسمح لنا بالانصراف مبكّرًا.'],
      ['verbieten', 'يمنع', 'hat verboten', 'Der Vermieter verbietet, Hunde **zu halten**.', 'المؤجّر يمنع تربية الكلاب.'],
      ['vorschlagen', 'يقترح', 'hat vorgeschlagen', 'Ich schlage vor, am Samstag **zu feiern**.', 'أقترح أن نحتفل يوم السبت.'],
      ['versprechen', 'يعد', 'hat versprochen', 'Er verspricht, pünktlich **zu sein**.', 'يعد أن يكون في الموعد.'],
      ['sich bemühen', 'يجتهد', 'hat sich bemüht', 'Ich bemühe mich, keine Fehler **zu machen**.', 'أجتهد ألّا أخطئ.'],
      ['es schaffen', 'ينجح في', 'hat es geschafft', 'Ich habe es geschafft, die Prüfung **zu bestehen**.', 'نجحت في اجتياز الامتحان.'],
      ['die Möglichkeit haben', 'لديه الفرصة', 'hat die Möglichkeit gehabt', 'Ich habe die Möglichkeit, ein Praktikum **zu machen**.', 'لديّ فرصة للقيام بتدريب.'],
      ['nicht brauchen', 'لا داعي', 'hat nicht gebraucht', 'Du brauchst nicht **zu warten**.', 'لا داعي أن تنتظر.'],
      ['sich weigern', 'يرفض', 'hat sich geweigert', 'Er weigert sich, die Rechnung **zu bezahlen**.', 'يرفض دفع الفاتورة.'],
      ['drohen', 'يهدّد', 'hat gedroht', 'Der Vermieter droht, die Wohnung **zu kündigen**. (B2)', 'المؤجّر يهدّد بفسخ عقد الشقّة.']
    ]
  },

  // [Ausdruck, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Es ist wichtig, … zu', 'من المهم أن …', 'Es ist wichtig, regelmäßig **zu lernen**.', 'من المهم التعلّم بانتظام.', '❗', 'Adjektiv'],
    ['Es ist schwer / leicht, … zu', 'من الصعب / السهل …', 'Es ist schwer, die Grammatik **zu verstehen**.', 'من الصعب فهم القواعد.', '⚖️', 'Adjektiv'],
    ['Es ist verboten / erlaubt, … zu', 'ممنوع / مسموح …', 'Es ist erlaubt, hier **zu parken**.', 'مسموح الوقوف هنا.', '🚫', 'Adjektiv'],
    ['Es ist schön, … zu', 'من الجميل …', 'Es ist schön, dich **zu sehen**.', 'من الجميل أن أراك.', '😊', 'Adjektiv'],
    ['Es macht Spaß, … zu', 'من الممتع …', 'Es macht Spaß, mit Kindern **zu spielen**.', 'من الممتع اللعب مع الأطفال.', '🎉', 'Ausdruck'],
    ['Lust haben, … zu', 'رغبة في …', 'Ich habe Lust, **zu tanzen**.', 'عندي رغبة في الرقص.', '💃', 'Nomen'],
    ['Zeit haben, … zu', 'وقت لـ …', 'Hast du Zeit, mir **zu helfen**?', 'هل عندك وقت لتساعدني؟', '⏰', 'Nomen'],
    ['Angst haben, … zu', 'خوف من …', 'Er hat Angst, den Job **zu verlieren**.', 'يخاف أن يفقد عمله.', '😟', 'Nomen'],
    ['die Idee / der Plan, … zu', 'فكرة / خطّة …', 'Ich habe die Idee, ein Café **zu eröffnen**.', 'عندي فكرة افتتاح مقهى.', '💡', 'Nomen'],
    ['Ich finde es gut, … zu', 'أجد من الجيّد …', 'Ich finde es gut, Sport **zu machen**.', 'أجد من الجيّد ممارسة الرياضة.', '👍', 'Meinung']
  ],
  praepHinweis: 'في امتحان الكتابة: Es ist wichtig, … zu … و Ich habe vor, … zu … جمل مفيدة جدًّا.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Mit oder ohne zu?', ar: 'مع zu أم بدونها؟', niveau: 'B1', items: [
      { s: 'Ich kann heute nicht ___.', o: ['kommen', 'zu kommen'], a: 0, w: 'Modalverb ← ohne zu.' },
      { s: 'Ich versuche, heute ___.', o: ['zu kommen', 'kommen'], a: 0, w: 'versuchen ← mit zu.' },
      { s: 'Wir gehen am Sonntag ___.', o: ['schwimmen', 'zu schwimmen'], a: 0, w: 'gehen ← ohne zu.' },
      { s: 'Hast du Lust, ___?', o: ['mitzukommen', 'mitkommen'], a: 0, w: 'Lust haben ← zu.' },
      { s: 'Er will ein Auto ___.', o: ['kaufen', 'zu kaufen'], a: 0, w: 'wollen ← ohne zu.' },
      { s: 'Er hat vor, ein Auto ___.', o: ['zu kaufen', 'kaufen'], a: 0, w: 'vorhaben ← zu.' },
      { s: 'Es ist verboten, hier ___.', o: ['zu parken', 'parken'], a: 0, w: 'Es ist … ← zu.' },
      { s: 'Ich lasse mein Auto ___.', o: ['reparieren', 'zu reparieren'], a: 0, w: 'lassen ← ohne zu.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Trennbare Verben mit zu', ar: 'اكتب الفعل المنفصل مع zu', niveau: 'B1', items: [
      { s: 'Vergiss nicht, mich ___! (anrufen)', a: ['anzurufen'], w: 'an + zu + rufen.' },
      { s: 'Ich habe keine Zeit, ___. (einkaufen)', a: ['einzukaufen'], w: 'ein + zu + kaufen.' },
      { s: 'Es ist schwer, um fünf Uhr ___. (aufstehen)', a: ['aufzustehen'], w: 'auf + zu + stehen.' },
      { s: 'Hast du Lust, ___? (mitkommen)', a: ['mitzukommen'], w: 'mit + zu + kommen.' },
      { s: 'Ich freue mich, Sie ___. (kennenlernen)', a: ['kennenzulernen'], w: 'kennen + zu + lernen.' },
      { s: 'Wir haben vor, nächstes Jahr ___. (umziehen)', a: ['umzuziehen'], w: 'um + zu + ziehen.' },
      { s: 'Er hat vergessen, die Rechnung ___. (bezahlen)', a: ['zu bezahlen'], w: 'untrennbar ← zu bezahlen.' },
      { s: 'Es ist wichtig, die Aufgabe ___. (verstehen)', a: ['zu verstehen'], w: 'untrennbar ← zu verstehen.' }
    ] },
    { id: 'u3', typ: 'satzbau', titel: 'Bilde Sätze mit zu', ar: 'رتّب الكلمات', niveau: 'B1', items: [
      { w: ['Ich', 'versuche', 'jeden', 'Tag', 'Deutsch', 'zu', 'sprechen'], p: '.', alt: [], ar: 'أحاول أن أتكلّم الألمانية كل يوم.', g: 'zu + Infinitiv am Ende.' },
      { w: ['Es', 'ist', 'wichtig', 'pünktlich', 'zu', 'sein'], p: '.', alt: [], ar: 'من المهم الالتزام بالموعد.', g: 'Es ist … zu.' },
      { w: ['Hast', 'du', 'Lust', 'ins', 'Kino', 'zu', 'gehen'], p: '?', alt: [], ar: 'هل لديك رغبة في الذهاب إلى السينما؟', g: 'Lust haben … zu.' },
      { w: ['Er', 'hat', 'vergessen', 'mich', 'anzurufen'], p: '.', alt: [], ar: 'نسي أن يتّصل بي.', g: 'anzurufen.' },
      { w: ['Wir', 'haben', 'vor', 'im', 'Sommer', 'nach', 'Ägypten', 'zu', 'fliegen'], p: '.', alt: [], ar: 'ننوي السفر إلى مصر في الصيف.', g: 'vorhaben … zu.' },
      { w: ['Du', 'brauchst', 'nicht', 'zu', 'warten'], p: '.', alt: [], ar: 'لا داعي أن تنتظر.', g: 'nicht brauchen zu.' }
    ] },
    { id: 'u4', typ: 'luecke', titel: 'dass-Satz → zu-Infinitiv', ar: 'حوّل dass إلى zu', niveau: 'B1', items: [
      { s: 'Ich hoffe, dass ich bald Arbeit finde. → Ich hoffe, bald Arbeit ___.', a: ['zu finden'], w: 'gleiches Subjekt ← zu.' },
      { s: 'Er verspricht, dass er pünktlich ist. → Er verspricht, pünktlich ___.', a: ['zu sein'], w: 'zu sein.' },
      { s: 'Sie hat Angst, dass sie den Bus verpasst. → Sie hat Angst, den Bus ___.', a: ['zu verpassen'], w: 'zu verpassen.' },
      { s: 'Ich freue mich, dass ich dich sehe. → Ich freue mich, dich ___.', a: ['zu sehen'], w: 'zu sehen.' },
      { s: 'Wir planen, dass wir im Juli umziehen. → Wir planen, im Juli ___.', a: ['umzuziehen'], w: 'umzuziehen.' },
      { s: 'Er bittet uns, dass wir die Tür abschließen. → Er bittet uns, die Tür ___.', a: ['abzuschließen'], w: 'abzuschließen.' }
    ] },
    { id: 'u5', typ: 'mc', titel: 'zu oder dass?', ar: 'zu أم dass؟', niveau: 'B1', items: [
      { s: 'Ich hoffe, ___ du gesund bist.', o: ['dass', 'zu'], a: 0, w: 'anderes Subjekt ← dass.' },
      { s: 'Ich hoffe, gesund ___ bleiben.', o: ['zu', 'dass'], a: 0, w: 'gleiches Subjekt ← zu.' },
      { s: 'Der Arzt rät mir, mehr ___ trinken.', o: ['zu', 'dass'], a: 0, w: 'raten + zu.' },
      { s: 'Ich weiß, ___ er krank ist.', o: ['dass', 'zu'], a: 0, w: 'wissen ← dass.' },
      { s: 'Es ist schön, ___ du da bist.', o: ['dass', 'zu'], a: 0, w: 'anderes Subjekt ← dass.' },
      { s: 'Es ist schön, hier ___ sein.', o: ['zu', 'dass'], a: 0, w: 'Es ist … zu.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Ich muss heute zu arbeiten, weil mein Kollege krank ist.', f: 3, k: '(weg)', w: 'Modalverb ← ohne zu: Ich muss heute arbeiten.' },
      { s: 'Ich versuche, mehr Deutsch sprechen und zu lesen.', f: 4, k: 'zu sprechen', w: 'versuchen ← zu sprechen.' },
      { s: 'Vergiss nicht, mich anrufen, wenn du ankommst.', f: 3, k: 'anzurufen,', w: 'trennbar ← anzurufen.' },
      { s: 'Es ist wichtig, dass jeden Tag zu üben.', f: 3, k: '(weg)', w: 'zu-Infinitiv ohne dass.' },
      { s: 'Hast du Lust, morgen mit mir ins Kino gehen, Ali?', f: 8, k: 'zu gehen,', w: 'Lust haben … zu gehen.' },
      { s: 'Ich habe vor, ein Auto kaufen, aber es ist teuer.', f: 5, k: 'zu kaufen,', w: 'vorhaben ← zu.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Meine Ziele', ar: 'أهدافي', niveau: 'B1', stimme: 'm',
      saetze: [
        'Ich lebe seit einem Jahr in Deutschland und habe viele Pläne.',
        'Zuerst habe ich vor, die B1-Prüfung **zu machen**.',
        'Es ist nicht leicht, neben der Arbeit **zu lernen**, aber ich versuche, jeden Abend eine Stunde **zu üben**.',
        'Mein Lehrer hat mir geraten, viel deutsches Radio **zu hören**.',
        'Außerdem habe ich beschlossen, eine Ausbildung als Elektriker **anzufangen**.',
        'Ich habe ein bisschen Angst, Fehler **zu machen**, aber meine Kollegen helfen mir.',
        'Am Wochenende habe ich manchmal keine Lust, früh **aufzustehen**.',
        'Trotzdem hoffe ich, meine Ziele bald **zu erreichen**.'
      ],
      fragen: [
        { s: 'Was hat er zuerst vor?', o: ['die B1-Prüfung zu machen', 'umzuziehen', 'zu heiraten'], a: 0, w: 'die B1-Prüfung.' },
        { s: 'Was hat ihm sein Lehrer geraten?', o: ['viel deutsches Radio zu hören', 'mehr zu schlafen', 'Bücher zu kaufen'], a: 0, w: 'deutsches Radio.' },
        { s: 'Welche Ausbildung möchte er machen?', o: ['als Elektriker', 'als Koch', 'als Fahrer'], a: 0, w: 'als Elektriker.' },
        { s: 'Wovor hat er ein bisschen Angst?', o: ['Fehler zu machen', 'allein zu wohnen', 'Auto zu fahren'], a: 0, w: 'Fehler zu machen.' }
      ] },
    { id: 'h2', titel: 'Die Hausordnung', ar: 'لائحة البيت', niveau: 'B1', stimme: 'w',
      saetze: [
        'Liebe Mieterinnen und Mieter, bitte beachten Sie unsere Hausordnung.',
        'Es ist verboten, im Treppenhaus **zu rauchen**.',
        'Es ist nicht erlaubt, Fahrräder im Flur **abzustellen**.',
        'Bitte vergessen Sie nicht, die Haustür abends **abzuschließen**.',
        'Wir bitten Sie, nach 22 Uhr keine laute Musik **zu machen**.',
        'Es ist wichtig, den Müll richtig **zu trennen**.',
        'Sie brauchen den Hausmeister nicht **anzurufen**, wenn die Lampe im Keller kaputt ist. Schreiben Sie einfach eine E-Mail.',
        'Vielen Dank, Ihre Hausverwaltung.'
      ],
      fragen: [
        { s: 'Wo darf man nicht rauchen?', o: ['im Treppenhaus', 'auf dem Balkon', 'im Hof'], a: 0, w: 'im Treppenhaus.' },
        { s: 'Was soll man abends machen?', o: ['die Haustür abschließen', 'das Licht ausmachen', 'den Müll rausbringen'], a: 0, w: 'die Haustür abschließen.' },
        { s: 'Ab wann soll es ruhig sein?', o: ['ab 22 Uhr', 'ab 20 Uhr', 'ab Mitternacht'], a: 0, w: 'nach 22 Uhr.' },
        { s: 'Wie meldet man eine kaputte Lampe im Keller?', o: ['per E-Mail', 'per Telefon', 'persönlich'], a: 0, w: 'eine E-Mail.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich versuche, früher ___.', o: ['aufzustehen', 'aufstehen', 'zu aufstehen'], a: 0, w: 'trennbar ← aufzustehen.' },
    { typ: 'mc', s: 'Ich kann gut ___.', o: ['kochen', 'zu kochen', 'gekocht'], a: 0, w: 'Modalverb ← ohne zu.' },
    { typ: 'mc', s: 'Es ist wichtig, gesund ___ essen.', o: ['zu', 'um', 'dass'], a: 0, w: 'Es ist … zu.' },
    { typ: 'mc', s: 'Hast du Zeit, mir ___?', o: ['zu helfen', 'helfen', 'zuhelfen'], a: 0, w: 'Zeit haben … zu.' },
    { typ: 'mc', s: 'Vergiss nicht, das Licht ___!', o: ['auszumachen', 'zu ausmachen', 'ausmachen'], a: 0, w: 'trennbar.' },
    { typ: 'mc', s: 'Ich hoffe, ___ du kommst.', o: ['dass', 'zu', 'um'], a: 0, w: 'anderes Subjekt ← dass.' },
    { typ: 'mc', s: 'Du brauchst nicht ___ kommen.', o: ['zu', 'um', 'dass'], a: 0, w: 'nicht brauchen zu.' },
    { typ: 'mc', s: 'Wir gehen heute Abend ___.', o: ['tanzen', 'zu tanzen', 'getanzt'], a: 0, w: 'gehen ← ohne zu.' },
    { typ: 'mc', s: 'Er hat beschlossen, mit dem Rauchen ___.', o: ['aufzuhören', 'aufhören', 'zu aufhören'], a: 0, w: 'aufzuhören.' },
    { typ: 'mc', s: 'Ich freue mich, Sie ___.', o: ['kennenzulernen', 'kennen zu lernen zu', 'zu kennenlernen'], a: 0, w: 'kennenzulernen.' },
    { typ: 'mc', s: 'Es ist verboten, hier ___.', o: ['zu fotografieren', 'fotografieren', 'fotografiert'], a: 0, w: 'Es ist … zu.' },
    { typ: 'mc', s: 'Der Arzt rät mir, weniger Zucker ___.', o: ['zu essen', 'essen', 'esse'], a: 0, w: 'raten + zu.' },
    { typ: 'luecke', s: 'Ich habe vergessen, Milch ___. (kaufen)', a: ['zu kaufen'], w: 'zu kaufen.' },
    { typ: 'luecke', s: 'Hast du Lust, ___? (mitkommen)', a: ['mitzukommen'], w: 'mitzukommen.' },
    { typ: 'luecke', s: 'Es ist schwer, eine Wohnung ___. (finden)', a: ['zu finden'], w: 'zu finden.' },
    { typ: 'luecke', s: 'Bitte vergessen Sie nicht, mich ___. (anrufen)', a: ['anzurufen'], w: 'anzurufen.' },
    { typ: 'luecke', s: 'Er verspricht, die Rechnung bald ___. (bezahlen)', a: ['zu bezahlen'], w: 'zu bezahlen.' },
    { typ: 'luecke', s: 'Ich muss heute lange ___. (arbeiten)', a: ['arbeiten'], w: 'Modalverb ← ohne zu.' },
    { typ: 'luecke', s: 'Wir planen, im Herbst ___. (umziehen)', a: ['umzuziehen'], w: 'umzuziehen.' },
    { typ: 'luecke', s: 'Sie hat angefangen, Gitarre ___. (spielen)', a: ['zu spielen'], w: 'zu spielen.' }
  ]
};
