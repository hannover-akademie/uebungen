/* Grammatiktrainer – Modul Finalsätze (B1, Einheit 74)
   um … zu (gleiches Subjekt), damit (verschiedenes Subjekt / immer möglich), wozu?, für + Akk., zum + nominalisierter Infinitiv */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['finalsaetze'] = {
  id: 'finalsaetze', titel: 'Finalsätze: um … zu und damit', ar: 'جمل الغرض: um … zu و damit', niveau: 'B1',
  intro: 'جمل الغرض تجيب عن السؤال wozu؟ أو warum؟ بمعنى لماذا / لأيّ هدف. نستخدم um … zu إذا كان الفاعل في الجملتين واحدًا، و damit إذا كان الفاعل مختلفًا. damit ممكنة أيضًا مع نفس الفاعل.',
  tabVerben: ['🔤', 'أمثلة حسب المستوى'],
  tabPraep: ['🎯', 'طرق أخرى للتعبير عن الهدف'],
  verbenTitel: 'Typische Ziele',
  verbenAr: 'أهداف شائعة في الحياة اليوميّة',
  verbenText: 'في العمود الثالث الشكل المناسب: um … zu أو damit.',
  verbenSuche: 'Beispiel suchen … · ابحث عن مثال',
  praepTitel: 'Andere Möglichkeiten',
  praepAr: 'طرق أخرى للتعبير عن الهدف',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى um … zu و damit المكتوبتين بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'um … zu', ar: 'um … zu: لكي (نفس الفاعل)', svg: 'final',
      text: 'إذا كان الشخص في الجملتين واحدًا، نستخدم um في بداية الجملة و zu مع المصدر في آخرها. لا يوجد فاعل في جملة um … zu.',
      bsp: [['Ich lerne Deutsch, **um** in Deutschland **zu arbeiten**.', 'أتعلّم الألمانيّة لكي أعمل في ألمانيا.'],
            ['Er spart Geld, **um** ein Auto **zu kaufen**.', 'يدّخر المال لكي يشتري سيارة.'],
            ['Wir fahren nach Kairo, **um** unsere Familie **zu besuchen**.', 'نسافر إلى القاهرة لكي نزور عائلتنا.']] },
    { titel: 'damit', ar: 'damit: لكي (فاعل مختلف)', svg: '',
      text: 'إذا كان الشخص في الجملتين مختلفًا، نستخدم damit مع فاعل، والفعل في الآخر.',
      bsp: [['Ich spreche langsam, **damit** **du** mich **verstehst**.', 'أتكلّم ببطء لكي تفهمني.'],
            ['Die Eltern arbeiten viel, **damit** **die Kinder** studieren **können**.', 'الوالدان يعملان كثيرًا لكي يستطيع الأبناء الدراسة.'],
            ['Ich gebe dir meine Nummer, **damit** **du** mich **anrufen** kannst.', 'أعطيك رقمي لكي تتّصل بي.']] },
    { titel: 'Gleiches Subjekt: beides möglich', ar: 'نفس الفاعل: الاثنان ممكنان', svg: '',
      text: 'مع نفس الفاعل يمكن أن نستخدم damit أيضًا، لكن um … zu أقصر وأجمل.',
      bsp: [['Ich lerne viel, **um** die Prüfung **zu bestehen**.', 'أتعلّم كثيرًا لكي أنجح في الامتحان.'],
            ['Ich lerne viel, **damit** ich die Prüfung **bestehe**.', 'أتعلّم كثيرًا لكي أنجح في الامتحان.']] },
    { titel: 'Trennbare Verben', ar: 'الأفعال المنفصلة', svg: '',
      text: 'مع um … zu تأتي zu بين البادئة والفعل.',
      bsp: [['Ich stehe früh auf, **um** pünktlich **anzukommen**.', 'أستيقظ مبكّرًا لكي أصل في الموعد.'],
            ['Sie geht zum Markt, **um** **einzukaufen**.', 'تذهب إلى السوق لكي تتسوّق.']] },
    { titel: 'Achtung: keine Modalverben', ar: 'انتبه: بدون wollen و möchten', svg: '',
      text: 'في جمل الغرض لا نستخدم wollen و möchten، لأنّ الهدف مفهوم من um أو damit.',
      bsp: [['Ich spare, **um** zu reisen. (nicht: um reisen zu wollen)', 'أدّخر لكي أسافر.'],
            ['Ich spare, **damit** ich reisen **kann**. (können ist möglich)', 'أدّخر لكي أستطيع السفر.']] },
    { titel: 'Wozu?', ar: 'لأيّ غرض؟', svg: '',
      text: 'نسأل عن الهدف بـ Wozu؟ أو Warum؟ والجواب يمكن أن يكون جملة um … zu أو damit أو اسمًا مع für أو zum.',
      bsp: [['**Wozu** brauchst du das Geld? – **Um** einen Kurs **zu bezahlen**.', 'لماذا تحتاج المال؟ – لأدفع ثمن دورة.'],
            ['**Wozu** ist das Messer? – **Zum** Schneiden.', 'لأيّ شيء هذه السكّين؟ – للتقطيع.']] }
  ],

  tabellen: [
    { titel: 'um … zu oder damit?', ar: 'um … zu أم damit؟',
      kopf: ['Situation', 'Beispiel'],
      zeilen: [['gleiches Subjekt', '**Ich** lerne, **um** die Prüfung **zu bestehen**.'], ['gleiches Subjekt', '**Ich** lerne, **damit** **ich** die Prüfung bestehe.'], ['verschiedenes Subjekt', '**Ich** erkläre es, **damit** **du** es verstehst.'], ['verschiedenes Subjekt', 'nicht möglich: um … zu']] },
    { titel: 'Satzbau', ar: 'ترتيب الجملة',
      kopf: ['Hauptsatz', 'Konnektor', 'Mittelfeld', 'Ende'],
      zeilen: [['Ich spare,', '**um**', 'ein Fahrrad', '**zu kaufen**.'], ['Ich spare,', '**damit**', 'mein Sohn ein Fahrrad', '**bekommt**.'], ['**Um** Geld zu sparen,', '–', 'fahre ich', 'mit dem Rad.']],
      hinweis: 'إذا بدأت بجملة الغرض، يأتي الفعل في أوّل الجملة الرئيسيّة.' }
  ],

  // [Ziel, Arabisch, Form, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['einkaufen', 'يتسوّق', 'um … zu', 'Ich gehe in den Supermarkt, **um** **einzukaufen**.', 'أذهب إلى السوبرماركت لكي أتسوّق.'],
      ['Deutsch lernen', 'يتعلّم الألمانيّة', 'um … zu', 'Ich besuche einen Kurs, **um** Deutsch **zu lernen**.', 'أحضر دورة لكي أتعلّم الألمانيّة.'],
      ['Geld abheben', 'يسحب مالًا', 'um … zu', 'Ich gehe zur Bank, **um** Geld **abzuheben**.', 'أذهب إلى البنك لكي أسحب مالًا.']
    ],
    a2: [
      ['fit bleiben', 'يبقى لائقًا', 'um … zu', 'Ich laufe jeden Tag, **um** fit **zu bleiben**.', 'أركض كل يوم لكي أبقى لائقًا.'],
      ['pünktlich sein', 'يكون في الموعد', 'um … zu', 'Ich nehme ein Taxi, **um** pünktlich **zu sein**.', 'آخذ تاكسي لكي أكون في الموعد.'],
      ['verstehen', 'يفهم', 'damit', 'Ich spreche langsam, **damit** alle mich **verstehen**.', 'أتكلّم ببطء لكي يفهمني الجميع.'],
      ['nicht frieren', 'لا يبرد', 'damit', 'Zieh eine Jacke an, **damit** du nicht **frierst**.', 'البس سترة لكي لا تبرد.'],
      ['Geld sparen', 'يوفّر المال', 'um … zu', 'Wir kochen zu Hause, **um** Geld **zu sparen**.', 'نطبخ في البيت لكي نوفّر المال.']
    ],
    b1: [
      ['eine Arbeit finden', 'يجد عملًا', 'um … zu', 'Ich mache die B1-Prüfung, **um** eine bessere Arbeit **zu finden**.', 'أقدّم امتحان B1 لكي أجد عملًا أفضل.'],
      ['die Kinder sollen lernen', 'ليتعلّم الأطفال', 'damit', 'Wir sprechen zu Hause Arabisch, **damit** die Kinder die Sprache nicht **vergessen**.', 'نتكلّم العربيّة في البيت لكي لا ينسى الأطفال اللغة.'],
      ['einen Termin bekommen', 'يحصل على موعد', 'um … zu', 'Ich rufe früh an, **um** einen Termin **zu bekommen**.', 'أتّصل مبكّرًا لكي أحصل على موعد.'],
      ['der Vermieter soll reparieren', 'ليصلح المؤجّر', 'damit', 'Ich schreibe dem Vermieter, **damit** er die Heizung **repariert**.', 'أكتب للمؤجّر لكي يصلح التدفئة.'],
      ['sich informieren', 'يستعلم', 'um … zu', 'Ich gehe zur Beratung, **um** mich **zu informieren**.', 'أذهب إلى الاستشارة لكي أستعلم.'],
      ['die Umwelt schützen', 'يحمي البيئة', 'um … zu', 'Ich fahre Rad, **um** die Umwelt **zu schützen**.', 'أركب الدراجة لكي أحمي البيئة.'],
      ['nichts vergessen', 'لا ينسى شيئًا', 'damit', 'Ich schreibe eine Liste, **damit** ich nichts **vergesse**.', 'أكتب قائمة لكي لا أنسى شيئًا.'],
      ['Kontakte knüpfen', 'يكوّن علاقات', 'um … zu', 'Ich gehe in einen Verein, **um** Leute **kennenzulernen**.', 'أنضمّ إلى جمعيّة لكي أتعرّف على الناس.'],
      ['der Chef soll wissen', 'ليعرف المدير', 'damit', 'Ich rufe den Chef an, **damit** er **weiß**, dass ich krank bin.', 'أتّصل بالمدير لكي يعرف أنّي مريض.'],
      ['Erfahrung sammeln', 'يكتسب خبرة', 'um … zu', 'Ich mache ein Praktikum, **um** Erfahrung **zu sammeln**.', 'أقوم بتدريب لكي أكتسب خبرة.']
    ]
  },

  // [Form, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['für + Akkusativ', 'من أجل', 'Ich spare **für** ein neues Handy.', 'أدّخر من أجل هاتف جديد.', '🎁', 'mit Nomen'],
    ['zum + Infinitiv als Nomen', 'لـ (الفعل كاسم)', 'Ich brauche eine Brille **zum** Lesen.', 'أحتاج نظّارة للقراءة.', '👓', 'zum Lesen, zum Kochen'],
    ['zur + Nomen', 'لـ', 'Ich gehe **zur** Erholung ans Meer.', 'أذهب إلى البحر للاستجمام.', '🏖️', 'feminin'],
    ['deshalb / deswegen', 'لذلك', 'Ich will in Deutschland arbeiten. **Deshalb** lerne ich Deutsch.', 'أريد أن أعمل في ألمانيا. لذلك أتعلّم الألمانيّة.', '➡️', 'Hauptsatz, Verb Position 2'],
    ['Das Ziel ist, … zu', 'الهدف هو …', '**Mein Ziel ist**, Krankenpfleger **zu werden**.', 'هدفي أن أصبح ممرّضًا.', '🎯', 'Prüfung: Sprechen'],
    ['Ich möchte …, deshalb …', 'أريد … لذلك …', 'Ich möchte studieren, **deshalb** mache ich C1.', 'أريد أن أدرس، لذلك آخذ C1.', '💬', 'Redemittel']
  ],
  praepHinweis: 'في الامتحان: استخدم um … zu و damit لتبرّر خططك، مثل Ich mache den Kurs, um … zu …',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'um … zu oder damit?', ar: 'اختر um أو damit', niveau: 'B1', items: [
      { s: 'Ich lerne Deutsch, ___ in Deutschland zu studieren.', o: ['um', 'damit'], a: 0, w: 'zu + Infinitiv, gleiches Subjekt ← um.' },
      { s: 'Ich erkläre es noch einmal, ___ du es verstehst.', o: ['damit', 'um'], a: 0, w: 'anderes Subjekt ← damit.' },
      { s: 'Wir sparen, ___ unsere Kinder studieren können.', o: ['damit', 'um'], a: 0, w: 'anderes Subjekt ← damit.' },
      { s: 'Er geht zum Arzt, ___ sich untersuchen zu lassen.', o: ['um', 'damit'], a: 0, w: 'zu + Infinitiv ← um.' },
      { s: 'Mach das Fenster zu, ___ das Baby nicht friert.', o: ['damit', 'um'], a: 0, w: 'anderes Subjekt ← damit.' },
      { s: 'Sie steht früh auf, ___ den Bus nicht zu verpassen.', o: ['um', 'damit'], a: 0, w: 'um … zu.' },
      { s: 'Ich schreibe dir die Adresse auf, ___ du sie nicht vergisst.', o: ['damit', 'um'], a: 0, w: 'damit.' },
      { s: 'Ich gehe zur Post, ___ ein Paket abzuholen.', o: ['um', 'damit'], a: 0, w: 'um … zu.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze den Infinitiv mit zu', ar: 'أكمل المصدر مع zu', niveau: 'B1', items: [
      { s: 'Ich gehe zum Bäcker, um Brot ___. (kaufen)', a: ['zu kaufen'], w: 'zu kaufen.' },
      { s: 'Ich rufe an, um einen Termin ___. (vereinbaren)', a: ['zu vereinbaren'], w: 'untrennbar ← zu vereinbaren.' },
      { s: 'Sie nimmt ein Taxi, um pünktlich ___. (ankommen)', a: ['anzukommen'], w: 'trennbar ← anzukommen.' },
      { s: 'Wir gehen in den Park, um ___. (spazieren gehen)', a: ['spazieren zu gehen'], w: 'spazieren zu gehen.' },
      { s: 'Er arbeitet nachts, um mehr Geld ___. (verdienen)', a: ['zu verdienen'], w: 'zu verdienen.' },
      { s: 'Ich mache das Licht an, um besser ___. (sehen)', a: ['zu sehen'], w: 'zu sehen.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Verbinde mit damit', ar: 'اجمع الجملتين بـ damit', niveau: 'B1', items: [
      { s: 'Ich spreche laut. Alle sollen mich hören. → Ich spreche laut, damit alle mich ___.', a: ['hören'], w: 'Verb am Ende.' },
      { s: 'Die Mutter kocht. Die Kinder sollen gesund essen. → Die Mutter kocht, damit die Kinder gesund ___.', a: ['essen'], w: 'Verb am Ende.' },
      { s: 'Ich gebe dir Geld. Du kannst ein Ticket kaufen. → …, damit du ein Ticket kaufen ___.', a: ['kannst'], w: 'Modalverb am Ende.' },
      { s: 'Ich lege den Schlüssel unter die Matte. Mein Mann findet ihn. → …, damit mein Mann ihn ___.', a: ['findet'], w: 'Verb am Ende.' },
      { s: 'Ich schreibe eine E-Mail. Der Chef weiß Bescheid. → …, damit der Chef Bescheid ___.', a: ['weiß'], w: 'Verb am Ende.' },
      { s: 'Wir sprechen Arabisch. Die Kinder vergessen es nicht. → …, damit die Kinder es nicht ___.', a: ['vergessen'], w: 'Verb am Ende.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde Finalsätze', ar: 'رتّب الكلمات', niveau: 'B1', items: [
      { w: ['Ich', 'lerne', 'viel', 'um', 'die', 'Prüfung', 'zu', 'bestehen'], p: '.', alt: [], ar: 'أتعلّم كثيرًا لكي أنجح في الامتحان.', g: 'um … zu + Infinitiv.' },
      { w: ['Ich', 'spreche', 'langsam', 'damit', 'du', 'mich', 'verstehst'], p: '.', alt: [], ar: 'أتكلّم ببطء لكي تفهمني.', g: 'damit … Verb am Ende.' },
      { w: ['Um', 'Geld', 'zu', 'sparen', 'fahre', 'ich', 'mit', 'dem', 'Rad'], p: '.', alt: [], ar: 'لكي أوفّر المال أركب الدراجة.', g: 'Verb zuerst im Hauptsatz.' },
      { w: ['Wir', 'fliegen', 'nach', 'Ägypten', 'um', 'Oma', 'zu', 'besuchen'], p: '.', alt: [], ar: 'نسافر إلى مصر لكي نزور الجدّة.', g: 'um … zu.' },
      { w: ['Zieh', 'die', 'Jacke', 'an', 'damit', 'du', 'nicht', 'frierst'], p: '!', alt: [], ar: 'البس السترة لكي لا تبرد!', g: 'damit.' },
      { w: ['Ich', 'stehe', 'früh', 'auf', 'um', 'pünktlich', 'anzukommen'], p: '.', alt: [], ar: 'أستيقظ مبكّرًا لكي أصل في الموعد.', g: 'anzukommen.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Ich erkläre es dir, um du es verstehst.', f: 4, k: 'damit', w: 'anderes Subjekt ← damit.' },
      { s: 'Um in Deutschland arbeiten, lerne ich Deutsch.', f: 3, k: 'zu arbeiten,', w: 'um … zu + Infinitiv.' },
      { s: 'Ich spare, damit ich ein Auto kaufen will, das neu ist.', f: 7, k: 'kann,', w: 'Finalsatz ohne wollen ← kann.' },
      { s: 'Ich gehe zum Markt, um zu einkaufen und Obst zu holen.', f: 5, k: 'einzukaufen', w: 'trennbar ← einzukaufen.' },
      { s: 'Ich gebe dir meine Nummer, damit du mich anrufen kann, wenn nötig.', f: 9, k: 'kannst,', w: 'du ← kannst.' },
      { s: 'Um pünktlich zu sein, ich nehme ein Taxi.', f: 4, k: 'nehme ich', w: 'Verb zuerst: …, nehme ich ein Taxi.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Warum ich Deutsch lerne', ar: 'لماذا أتعلّم الألمانيّة', niveau: 'B1', stimme: 'm',
      saetze: [
        'Ich lerne Deutsch, **um** als Ingenieur in Deutschland **zu arbeiten**.',
        'In Ägypten habe ich Maschinenbau studiert.',
        'Jetzt mache ich einen B1-Kurs, **damit** mein Diplom anerkannt **wird**.',
        'Jeden Abend höre ich deutsche Podcasts, **um** mein Hörverstehen **zu verbessern**.',
        'Meine Frau lernt auch Deutsch, **damit** sie mit den Lehrern unserer Kinder sprechen **kann**.',
        'Wir sprechen zu Hause Arabisch, **damit** die Kinder ihre Muttersprache nicht **vergessen**.',
        'Am Wochenende gehe ich in einen Fußballverein, **um** Kontakte **zu knüpfen**.',
        'Mein Ziel ist, in zwei Jahren eine feste Stelle **zu haben**.'
      ],
      fragen: [
        { s: 'Was hat er in Ägypten studiert?', o: ['Maschinenbau', 'Medizin', 'Informatik'], a: 0, w: 'Maschinenbau.' },
        { s: 'Wozu hört er Podcasts?', o: ['um sein Hörverstehen zu verbessern', 'um zu schlafen', 'um Arabisch zu üben'], a: 0, w: 'Hörverstehen.' },
        { s: 'Warum lernt seine Frau Deutsch?', o: ['um mit den Lehrern der Kinder zu sprechen', 'um zu arbeiten', 'um zu studieren'], a: 0, w: 'mit den Lehrern … sprechen.' },
        { s: 'Warum geht er in einen Fußballverein?', o: ['um Kontakte zu knüpfen', 'um abzunehmen', 'um Geld zu verdienen'], a: 0, w: 'Kontakte knüpfen.' }
      ] },
    { id: 'h2', titel: 'Tipps zum Energiesparen', ar: 'نصائح لتوفير الطاقة', niveau: 'B1', stimme: 'w',
      saetze: [
        'Viele Familien wollen Energie sparen, **um** weniger **zu bezahlen**.',
        'Machen Sie das Licht aus, **wenn** Sie den Raum verlassen.',
        'Lüften Sie kurz und kräftig, **damit** die Wohnung nicht zu kalt **wird**.',
        'Kochen Sie mit Deckel, **um** Strom **zu sparen**.',
        'Stellen Sie die Heizung nachts niedriger, **damit** die Kosten **sinken**.',
        'Viele Leute duschen kürzer, **um** Wasser **zu sparen**.',
        'Erklären Sie die Regeln auch den Kindern, **damit** alle **mitmachen**.',
        'So schützen wir die Umwelt und unseren Geldbeutel.'
      ],
      fragen: [
        { s: 'Warum wollen Familien Energie sparen?', o: ['um weniger zu bezahlen', 'um umzuziehen', 'um mehr zu heizen'], a: 0, w: 'um weniger zu bezahlen.' },
        { s: 'Wie soll man lüften?', o: ['kurz und kräftig', 'den ganzen Tag', 'gar nicht'], a: 0, w: 'kurz und kräftig.' },
        { s: 'Wozu kocht man mit Deckel?', o: ['um Strom zu sparen', 'damit es schneller schmeckt', 'um Wasser zu sparen'], a: 0, w: 'um Strom zu sparen.' },
        { s: 'Warum soll man den Kindern die Regeln erklären?', o: ['damit alle mitmachen', 'damit sie schlafen', 'um Geld zu verdienen'], a: 0, w: 'damit alle mitmachen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich lerne, ___ die Prüfung zu bestehen.', o: ['um', 'damit', 'weil'], a: 0, w: 'um … zu.' },
    { typ: 'mc', s: 'Ich erkläre es, ___ du es verstehst.', o: ['damit', 'um', 'weil'], a: 0, w: 'anderes Subjekt.' },
    { typ: 'mc', s: 'Er spart, um ein Haus ___.', o: ['zu kaufen', 'kaufen', 'kauft'], a: 0, w: 'zu + Infinitiv.' },
    { typ: 'mc', s: 'Ich stehe früh auf, um pünktlich ___.', o: ['anzukommen', 'ankommen', 'zu ankommen'], a: 0, w: 'trennbar.' },
    { typ: 'mc', s: 'Ich gebe dir Geld, damit du ein Eis ___.', o: ['kaufst', 'zu kaufen', 'kaufen'], a: 0, w: 'damit + Verb am Ende.' },
    { typ: 'mc', s: 'Um Geld zu sparen, ___ ich zu Fuß.', o: ['gehe', 'ich gehe', 'zu gehen'], a: 0, w: 'Verb zuerst.' },
    { typ: 'mc', s: '___ brauchst du das Werkzeug? – Um das Regal aufzubauen.', o: ['Wozu', 'Wo', 'Wann'], a: 0, w: 'Wozu?' },
    { typ: 'mc', s: 'Ich brauche eine Brille ___ Lesen.', o: ['zum', 'zur', 'für'], a: 0, w: 'zum Lesen.' },
    { typ: 'mc', s: 'Die Eltern arbeiten, ___ die Kinder studieren können.', o: ['damit', 'um', 'dass'], a: 0, w: 'anderes Subjekt.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Ich spare, um zu reisen.', 'Ich spare, um reisen zu wollen.', 'Ich spare, um ich reise.'], a: 0, w: 'ohne wollen.' },
    { typ: 'mc', s: 'Ich schreibe eine Liste, damit ich nichts ___.', o: ['vergesse', 'zu vergessen', 'vergessen'], a: 0, w: 'ich ← vergesse.' },
    { typ: 'mc', s: 'Ich spare ___ einen neuen Laptop.', o: ['für', 'um', 'damit'], a: 0, w: 'für + Akk.' },
    { typ: 'luecke', s: 'Ich gehe zur Apotheke, ___ Medikamente zu holen.', a: ['um'], w: 'um … zu.' },
    { typ: 'luecke', s: 'Sprich lauter, ___ Oma dich hört!', a: ['damit'], w: 'anderes Subjekt.' },
    { typ: 'luecke', s: 'Er trainiert, um fit ___ bleiben.', a: ['zu'], w: 'um … zu.' },
    { typ: 'luecke', s: 'Ich rufe an, um mich ___. (anmelden)', a: ['anzumelden'], w: 'trennbar.' },
    { typ: 'luecke', s: 'Ich kaufe Obst, damit die Kinder gesund ___. (essen)', a: ['essen'], w: 'Verb am Ende.' },
    { typ: 'luecke', s: 'Wir fahren nach Luxor, um die Tempel ___. (besichtigen)', a: ['zu besichtigen'], w: 'zu besichtigen.' },
    { typ: 'luecke', s: 'Ich mache ein Praktikum, ___ Erfahrung zu sammeln.', a: ['um'], w: 'um … zu.' },
    { typ: 'luecke', s: 'Ich gebe dir den Schlüssel, ___ du reinkommst.', a: ['damit'], w: 'damit.' }
  ]
};
