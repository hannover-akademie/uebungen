/* Grammatiktrainer – Modul Vergleichssätze (B1, Einheit 76)
   je … desto / umso, Komparativ + als (Nebensatz), so … wie, anders als, als ob (B2) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['vergleichssaetze'] = {
  id: 'vergleichssaetze', titel: 'Vergleichssätze: je … desto, als, wie', ar: 'جمل المقارنة', niveau: 'B1',
  intro: 'نقارن بجمل كاملة. مع je … desto نقول كلّما … كلّما، مثل Je mehr ich lerne, desto besser spreche ich. ومع als و wie نقارن بما توقّعناه، مثل Der Kurs war leichter, als ich dachte.',
  tabVerben: ['🔤', 'تعبيرات المقارنة'],
  tabPraep: ['🧩', 'als أم wie؟'],
  verbenTitel: 'Typische Vergleiche',
  verbenAr: 'تعبيرات المقارنة الشائعة',
  verbenText: 'في العمود الثالث الشكل. انتبه إلى مكان الفعل.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن تعبير',
  praepTitel: 'als oder wie?',
  praepAr: 'متى أستخدم als ومتى wie؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى جمل المقارنة المكتوبة بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'je … desto', ar: 'كلّما … كلّما', svg: 'je-desto',
      text: 'بعد je تأتي صفة في صيغة المقارنة (Komparativ)، والفعل في آخر الجملة الأولى. بعد desto تأتي صفة في صيغة المقارنة، ثم الفعل مباشرة.',
      bsp: [['**Je** mehr ich **übe**, **desto** besser **spreche** ich.', 'كلّما تمرّنت أكثر، تكلّمت أفضل.'],
            ['**Je** älter er **wird**, **desto** ruhiger **ist** er.', 'كلّما كبر في السن، صار أهدأ.'],
            ['**Je** früher wir **losfahren**, **desto** weniger Stau **gibt** es.', 'كلّما انطلقنا أبكر، قلّ الزحام.']] },
    { titel: 'je … umso', ar: 'je … umso', svg: '',
      text: 'بدلًا من desto يمكن أن نقول umso، والمعنى واحد.',
      bsp: [['**Je** länger ich in Deutschland **lebe**, **umso** besser **verstehe** ich die Kultur.', 'كلّما عشت في ألمانيا أطول، فهمت الثقافة أفضل.']] },
    { titel: 'Komparativ + als + Satz', ar: 'صيغة المقارنة + als + جملة', svg: '',
      text: 'إذا كانت النتيجة مختلفة عن التوقّع، نستخدم صيغة المقارنة مع als، والفعل في الآخر.',
      bsp: [['Die Prüfung war **leichter, als** ich **gedacht habe**.', 'الامتحان كان أسهل ممّا ظننت.'],
            ['Das Essen ist **teurer, als** ich **erwartet hatte**.', 'الطعام أغلى ممّا توقّعت.'],
            ['Er spricht **besser** Deutsch, **als** man **glaubt**.', 'يتكلّم الألمانيّة أفضل ممّا يظنّ الناس.']] },
    { titel: 'so … wie + Satz', ar: 'مثلما', svg: '',
      text: 'إذا كانت النتيجة مثل التوقّع، نستخدم so مع الصفة العاديّة ثم wie. ومع النفي معناها ليس كما.',
      bsp: [['Der Urlaub war **so** schön, **wie** ich **gehofft hatte**.', 'الإجازة كانت جميلة كما تمنّيت.'],
            ['Die Wohnung ist **nicht so** groß, **wie** sie im Internet **aussah**.', 'الشقّة ليست كبيرة كما بدت في الإنترنت.']] },
    { titel: 'wie und anders als', ar: 'كما، وعلى عكس', svg: '',
      text: 'wie بمعنى كما (التشابه)، و anders als بمعنى على عكس ما (الاختلاف).',
      bsp: [['**Wie** ich schon **gesagt habe**, komme ich später.', 'كما قلت سابقًا، سآتي متأخّرًا.'],
            ['**Anders als** ich **dachte**, war der Test schwer.', 'على عكس ما ظننت، كان الاختبار صعبًا.']] },
    { titel: 'als ob (B2)', ar: 'كأنّ (B2)', svg: '',
      text: 'als ob للمقارنة غير الحقيقيّة، والفعل غالبًا في Konjunktiv II. هذا الشكل مستواه B2.',
      bsp: [['Er tut so, **als ob** er alles **wüsste**.', 'يتصرّف كأنّه يعرف كل شيء.'],
            ['Es sieht so aus, **als ob** es gleich **regnen würde**.', 'يبدو كأنّها ستمطر حالًا.']] }
  ],

  tabellen: [
    { titel: 'je … desto: Satzbau', ar: 'ترتيب الجملة',
      kopf: ['je + Komparativ', '… Verb am Ende,', 'desto + Komparativ', 'Verb + Subjekt …'],
      zeilen: [['Je **mehr**', 'ich lese,', 'desto **mehr**', 'lerne ich.'], ['Je **später**', 'es wird,', 'desto **müder**', 'bin ich.'], ['Je **wärmer**', 'das Wetter ist,', 'desto **lieber**', 'gehe ich raus.']] },
    { titel: 'als oder wie?', ar: 'als أم wie؟',
      kopf: ['Vergleich', 'Wort', 'Beispiel'],
      zeilen: [['ungleich (Komparativ)', '**als**', 'größer **als** ich dachte'], ['gleich (so + Grundform)', '**wie**', 'so groß **wie** ich dachte'], ['ungleich (anders)', '**als**', 'anders **als** erwartet'], ['nicht gleich', '**wie**', 'nicht so teuer **wie** gedacht']] },
    { titel: 'Wichtige Komparative', ar: 'صيغ مقارنة مهمّة',
      kopf: ['Grundform', 'Komparativ'],
      zeilen: [['viel', '**mehr**'], ['gut', '**besser**'], ['gern', '**lieber**'], ['alt / jung', '**älter** / **jünger**'], ['groß / hoch', '**größer** / **höher**'], ['wenig', '**weniger**']] }
  ],

  // [Ausdruck, Arabisch, Form, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['größer als', 'أكبر من', 'Komparativ + als', 'Kairo ist **größer als** Hannover.', 'القاهرة أكبر من هانوفر.'],
      ['so groß wie', 'بنفس حجم', 'so … wie', 'Mein Sohn ist **so groß wie** ich.', 'ابني بطولي.']
    ],
    a2: [
      ['besser als', 'أفضل من', 'Komparativ + als', 'Mein Deutsch ist **besser als** letztes Jahr.', 'ألمانيّتي أفضل من السنة الماضية.'],
      ['lieber als', 'أفضّل … على', 'Komparativ + als', 'Ich trinke **lieber** Tee **als** Kaffee.', 'أفضّل الشاي على القهوة.'],
      ['nicht so … wie', 'ليس بقدر', 'so … wie', 'Hannover ist **nicht so** heiß **wie** Assuan.', 'هانوفر ليست حارّة مثل أسوان.'],
      ['genauso … wie', 'تمامًا مثل', 'so … wie', 'Sie kocht **genauso** gut **wie** ihre Mutter.', 'تطبخ جيّدًا تمامًا مثل أمّها.']
    ],
    b1: [
      ['je … desto', 'كلّما … كلّما', 'je + Satz, desto + Satz', '**Je** mehr ich lese, **desto** mehr Wörter kenne ich.', 'كلّما قرأت أكثر، عرفت كلمات أكثر.'],
      ['je … umso', 'كلّما … كلّما', 'je + Satz, umso + Satz', '**Je** früher, **umso** besser.', 'كلّما كان أبكر كان أفضل.'],
      ['… als ich dachte', 'ممّا ظننت', 'Komparativ + als-Satz', 'Es war **schwerer, als ich dachte**.', 'كان أصعب ممّا ظننت.'],
      ['… als erwartet', 'ممّا كان متوقّعًا', 'Komparativ + als', 'Der Bus kam **früher als erwartet**.', 'جاء الباص أبكر ممّا كان متوقّعًا.'],
      ['so … wie erwartet', 'كما كان متوقّعًا', 'so … wie', 'Das Ergebnis ist **so** gut **wie erwartet**.', 'النتيجة جيّدة كما كان متوقّعًا.'],
      ['wie gesagt', 'كما قلت', 'wie', '**Wie gesagt**, ich komme später.', 'كما قلت، سآتي متأخّرًا.'],
      ['anders als', 'على عكس', 'anders als', '**Anders als** in Ägypten isst man hier früh zu Abend.', 'على عكس مصر، يتناولون العشاء هنا مبكّرًا.'],
      ['immer + Komparativ', 'يزداد …', 'immer mehr', 'Es wird **immer** wärmer.', 'الجوّ يزداد دفئًا.'],
      ['als ob', 'كأنّ', 'als ob + Konj. II (B2)', 'Er tut so, **als ob** er krank wäre.', 'يتظاهر كأنّه مريض.']
    ]
  },

  // [Wort, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Komparativ + als', 'أكثر من', 'Er ist älter **als** ich.', 'هو أكبر منّي.', '≠', 'ungleich'],
    ['so + Grundform + wie', 'مثل', 'Er ist so alt **wie** ich.', 'هو في مثل عمري.', '=', 'gleich'],
    ['nicht so … wie', 'ليس مثل', 'Er ist nicht so alt **wie** ich.', 'هو ليس في مثل عمري.', '≠', 'Negation mit wie'],
    ['anders als', 'مختلف عن', 'Das ist anders **als** bei uns.', 'هذا مختلف عمّا عندنا.', '↔️', 'mit als'],
    ['wie (Satz)', 'كما', '**Wie** du weißt, bin ich umgezogen.', 'كما تعرف، انتقلت.', '✔️', 'Konnektor'],
    ['je … desto', 'كلّما … كلّما', '**Je** öfter, **desto** besser.', 'كلّما تكرّر أكثر كان أفضل.', '📈', 'zwei Komparative']
  ],
  praepHinweis: 'خطأ شائع: لا تقل größer wie. الصحيح größer als.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'als oder wie?', ar: 'اختر als أو wie', niveau: 'B1', items: [
      { s: 'Mein Bruder ist größer ___ ich.', o: ['als', 'wie'], a: 0, w: 'Komparativ ← als.' },
      { s: 'Sie ist so alt ___ meine Schwester.', o: ['wie', 'als'], a: 0, w: 'so … wie.' },
      { s: 'Die Prüfung war schwerer, ___ ich dachte.', o: ['als', 'wie'], a: 0, w: 'Komparativ ← als.' },
      { s: 'Der Film war nicht so gut, ___ alle gesagt haben.', o: ['wie', 'als'], a: 0, w: 'nicht so … wie.' },
      { s: 'Hier ist alles anders ___ in Ägypten.', o: ['als', 'wie'], a: 0, w: 'anders als.' },
      { s: '___ ich dir schon gesagt habe, komme ich morgen.', o: ['Wie', 'Als'], a: 0, w: 'wie gesagt.' },
      { s: 'Ich trinke lieber Tee ___ Kaffee.', o: ['als', 'wie'], a: 0, w: 'lieber ← als.' },
      { s: 'Das Wetter ist genauso schön ___ gestern.', o: ['wie', 'als'], a: 0, w: 'genauso … wie.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze den Komparativ', ar: 'أكمل صيغة المقارنة', niveau: 'B1', items: [
      { s: 'Je ___ ich schlafe, desto fitter bin ich. (lang)', a: ['länger'], w: 'lang ← länger.' },
      { s: 'Je mehr du übst, desto ___ wirst du. (gut)', a: ['besser'], w: 'gut ← besser.' },
      { s: 'Je ___ das Wetter ist, desto lieber gehe ich raus. (warm)', a: ['wärmer'], w: 'warm ← wärmer.' },
      { s: 'Je ___ man isst, desto dicker wird man. (viel)', a: ['mehr'], w: 'viel ← mehr.' },
      { s: 'Je ___ wir losfahren, desto weniger Stau gibt es. (früh)', a: ['früher'], w: 'früh ← früher.' },
      { s: 'Die Wohnung ist ___, als ich dachte. (teuer)', a: ['teurer'], w: 'teuer ← teurer.' }
    ] },
    { id: 'u3', typ: 'satzbau', titel: 'Bilde je-desto-Sätze', ar: 'رتّب جملة je … desto', niveau: 'B1', items: [
      { w: ['Je', 'mehr', 'ich', 'lerne', 'desto', 'besser', 'verstehe', 'ich'], p: '.', alt: [], ar: 'كلّما تعلّمت أكثر، فهمت أفضل.', g: 'je … Verb am Ende, desto … Verb + Subjekt.' },
      { w: ['Je', 'älter', 'man', 'wird', 'desto', 'ruhiger', 'ist', 'man'], p: '.', alt: [], ar: 'كلّما كبر الإنسان صار أهدأ.', g: 'je … desto.' },
      { w: ['Je', 'später', 'es', 'wird', 'desto', 'müder', 'bin', 'ich'], p: '.', alt: [], ar: 'كلّما تأخّر الوقت صرت أكثر تعبًا.', g: 'je … desto.' },
      { w: ['Der', 'Kurs', 'war', 'leichter', 'als', 'ich', 'gedacht', 'habe'], p: '.', alt: [], ar: 'الدورة كانت أسهل ممّا ظننت.', g: 'als + Verb am Ende.' },
      { w: ['Die', 'Stadt', 'ist', 'nicht', 'so', 'groß', 'wie', 'ich', 'dachte'], p: '.', alt: [], ar: 'المدينة ليست كبيرة كما ظننت.', g: 'nicht so … wie.' },
      { w: ['Je', 'öfter', 'ich', 'Deutsch', 'spreche', 'desto', 'sicherer', 'werde', 'ich'], p: '.', alt: [], ar: 'كلّما تكلّمت الألمانيّة أكثر، صرت أكثر ثقة.', g: 'je … desto.' }
    ] },
    { id: 'u4', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Mein Bruder ist größer wie ich, aber jünger.', f: 4, k: 'als', w: 'Komparativ ← als.' },
      { s: 'Je mehr ich lerne, desto besser ich verstehe den Text.', f: 6, k: 'verstehe ich', w: 'desto + Komparativ + Verb + Subjekt: desto besser verstehe ich.' },
      { s: 'Je viel du übst, desto besser wirst du.', f: 1, k: 'mehr', w: 'je + Komparativ ← mehr.' },
      { s: 'Die Prüfung war leichter, wie ich gedacht hatte.', f: 4, k: 'als', w: 'Komparativ ← als.' },
      { s: 'Er ist so groß als sein Vater, aber dünner.', f: 4, k: 'wie', w: 'so … wie.' },
      { s: 'Je mehr ich schlafe, desto müde bin ich.', f: 5, k: 'müder', w: 'desto + Komparativ.' }
    ] },
    { id: 'u5', typ: 'mc', titel: 'Wähle die richtige Satzform', ar: 'اختر الترتيب الصحيح', niveau: 'B1', items: [
      { s: 'Je mehr Sport ich mache, ___.', o: ['desto fitter bin ich', 'desto ich bin fitter', 'desto bin ich fitter'], a: 0, w: 'desto + Komparativ + Verb + Subjekt.' },
      { s: 'Der Zug kam später, ___.', o: ['als wir gedacht hatten', 'als wir hatten gedacht', 'wie wir gedacht hatten'], a: 0, w: 'als + Verb am Ende.' },
      { s: 'Je ___, desto besser.', o: ['früher', 'früh', 'am frühesten'], a: 0, w: 'Komparativ.' },
      { s: 'Das Hotel war genauso schön, ___.', o: ['wie im Prospekt', 'als im Prospekt', 'wie im Prospekt war es'], a: 0, w: 'genauso … wie.' },
      { s: 'Es wird ___ kälter.', o: ['immer', 'je', 'desto'], a: 0, w: 'immer + Komparativ.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Deutsch lernen: meine Erfahrung', ar: 'تعلّم الألمانيّة: تجربتي', niveau: 'B1', stimme: 'w',
      saetze: [
        'Am Anfang war Deutsch für mich viel **schwerer, als** ich **gedacht hatte**.',
        'Die Grammatik war **nicht so** logisch, **wie** ich **gehofft hatte**.',
        'Aber mein Lehrer sagte immer: **Je mehr** du sprichst, **desto schneller** lernst du.',
        'Und er hatte recht: **Je öfter** ich mit meinen Nachbarn gesprochen habe, **desto sicherer** bin ich geworden.',
        'Heute verstehe ich **mehr, als** ich je **erwartet hätte**.',
        '**Anders als** in Ägypten sprechen die Leute hier sehr direkt.',
        '**Wie** mein Lehrer **gesagt hat**: Fehler sind normal.',
        '**Je länger** ich hier lebe, **umso** besser **fühle** ich mich.'
      ],
      fragen: [
        { s: 'Wie war Deutsch am Anfang?', o: ['schwerer als gedacht', 'leichter als gedacht', 'so leicht wie Arabisch'], a: 0, w: 'schwerer, als ich gedacht hatte.' },
        { s: 'Was sagte ihr Lehrer?', o: ['Je mehr du sprichst, desto schneller lernst du.', 'Lerne nur Grammatik.', 'Sprich wenig.'], a: 0, w: 'Je mehr du sprichst …' },
        { s: 'Mit wem hat sie oft gesprochen?', o: ['mit ihren Nachbarn', 'mit ihrer Familie', 'mit Kollegen'], a: 0, w: 'mit meinen Nachbarn.' },
        { s: 'Wie sprechen die Leute in Deutschland?', o: ['sehr direkt', 'sehr leise', 'sehr schnell'], a: 0, w: 'sehr direkt.' }
      ] },
    { id: 'h2', titel: 'Ein Vergleich: Kairo und Hannover', ar: 'مقارنة: القاهرة وهانوفر', niveau: 'B1', stimme: 'm',
      saetze: [
        'Kairo ist natürlich viel **größer als** Hannover.',
        'In Hannover ist es **nicht so** laut **wie** in Kairo.',
        'Der Verkehr in Kairo ist **schlimmer, als** man sich **vorstellen kann**.',
        '**Je** später es in Kairo **wird**, **desto** voller **sind** die Straßen.',
        'In Hannover dagegen ist es abends ruhiger, **als** ich **erwartet hatte**.',
        'Das Essen in Kairo schmeckt mir **besser als** hier, aber das ist normal.',
        'Die Menschen hier sind **genauso** hilfsbereit **wie** in Ägypten, wenn man sie fragt.',
        '**Je** besser ich die Stadt **kenne**, **desto** mehr **gefällt** sie mir.'
      ],
      fragen: [
        { s: 'Wo ist es lauter?', o: ['in Kairo', 'in Hannover', 'gleich laut'], a: 0, w: 'nicht so laut wie in Kairo.' },
        { s: 'Wann sind die Straßen in Kairo voller?', o: ['je später es wird', 'am Morgen', 'am Freitag'], a: 0, w: 'Je später …, desto voller.' },
        { s: 'Wo schmeckt ihm das Essen besser?', o: ['in Kairo', 'in Hannover', 'überall gleich'], a: 0, w: 'in Kairo … besser als hier.' },
        { s: 'Wie findet er die Menschen in Hannover?', o: ['genauso hilfsbereit wie in Ägypten', 'unfreundlich', 'sehr laut'], a: 0, w: 'genauso hilfsbereit.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Er ist älter ___ ich.', o: ['als', 'wie', 'so'], a: 0, w: 'Komparativ ← als.' },
    { typ: 'mc', s: 'Sie ist so groß ___ ihr Vater.', o: ['wie', 'als', 'je'], a: 0, w: 'so … wie.' },
    { typ: 'mc', s: 'Je mehr ich lese, ___ mehr weiß ich.', o: ['desto', 'als', 'wie'], a: 0, w: 'je … desto.' },
    { typ: 'mc', s: 'Je mehr du trainierst, desto ___ du.', o: ['stärker wirst', 'wirst stärker', 'stark wirst'], a: 0, w: 'desto + Komparativ + Verb.' },
    { typ: 'mc', s: 'Das war billiger, ___ ich dachte.', o: ['als', 'wie', 'dass'], a: 0, w: 'Komparativ ← als.' },
    { typ: 'mc', s: 'Je ___ es ist, desto mehr schwitze ich.', o: ['heißer', 'heiß', 'am heißesten'], a: 0, w: 'Komparativ.' },
    { typ: 'mc', s: 'Das ist nicht so einfach, ___ es aussieht.', o: ['wie', 'als', 'desto'], a: 0, w: 'nicht so … wie.' },
    { typ: 'mc', s: 'Hier ist es anders ___ bei uns.', o: ['als', 'wie', 'so'], a: 0, w: 'anders als.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Je länger ich warte, desto nervöser werde ich.', 'Je länger ich warte, desto ich werde nervöser.', 'Je länger warte ich, desto nervöser werde ich.'], a: 0, w: 'Satzbau je … desto.' },
    { typ: 'mc', s: 'Je früher, ___ besser.', o: ['umso', 'als', 'wie'], a: 0, w: 'je … umso.' },
    { typ: 'mc', s: 'Es wird ___ dunkler.', o: ['immer', 'desto', 'je'], a: 0, w: 'immer + Komparativ.' },
    { typ: 'mc', s: 'Er tut so, als ob er alles ___. (B2)', o: ['wüsste', 'weiß', 'wusste'], a: 0, w: 'als ob + Konj. II.' },
    { typ: 'luecke', s: 'Mein Auto ist schneller ___ deins.', a: ['als'], w: 'Komparativ ← als.' },
    { typ: 'luecke', s: 'Je ___ ich esse, desto müder bin ich. (viel)', a: ['mehr'], w: 'viel ← mehr.' },
    { typ: 'luecke', s: 'Je mehr Geld er hat, ___ mehr gibt er aus.', a: ['desto', 'umso'], w: 'desto / umso.' },
    { typ: 'luecke', s: 'Der Test war so leicht, ___ ich gehofft hatte.', a: ['wie'], w: 'so … wie.' },
    { typ: 'luecke', s: 'Die Reise war ___, als wir geplant hatten. (lang)', a: ['länger'], w: 'lang ← länger.' },
    { typ: 'luecke', s: '___ ich schon sagte, bin ich morgen nicht da.', a: ['Wie'], w: 'wie gesagt.' },
    { typ: 'luecke', s: 'Je ___ ich Deutsch spreche, desto sicherer werde ich. (oft)', a: ['öfter'], w: 'oft ← öfter.' },
    { typ: 'luecke', s: 'Ich trinke lieber Wasser ___ Saft.', a: ['als'], w: 'lieber ← als.' }
  ]
};
