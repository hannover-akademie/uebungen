/* Grammatiktrainer – Modul Partikeln (A2, Einheit 44)
   denn, doch, mal, ja, aber, eigentlich, schon; Ja/Nein/Doch; sehr, ziemlich, ganz, zu …; eben/halt, wohl, bloß, ruhig, etwa (B1) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['partikeln'] = {
  id: 'partikeln', titel: 'Partikeln', ar: 'الكلمات الصغيرة (Partikeln)', niveau: 'A2–B1',
  intro: 'الألمان يستخدمون في الكلام كلمات صغيرة مثل denn، doch، mal، ja. هذه الكلمات لا تغيّر المعنى الأساسي، لكنها تجعل الجملة أكثر لطفًا أو تُظهر الاهتمام أو المفاجأة. بدونها يبدو الكلام أحيانًا جافًّا أو غير مهذّب. وتتعلّم هنا أيضًا كلمات الدرجة مثل sehr، ziemlich، zu، والإجابة Doch.',
  tabVerben: ['✨', 'Partikeln'],
  tabPraep: ['🎭', 'في المواقف'],
  verbenTitel: 'Partikeln nach Niveau',
  verbenAr: 'الكلمات الصغيرة حسب المستوى',
  verbenText: 'في العمود الثالث وظيفة الكلمة.',
  verbenSuche: 'Partikel suchen … · ابحث عن كلمة',
  praepTitel: 'Partikeln in typischen Situationen',
  praepAr: 'أي كلمة في أي موقف؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى الحوار، وتابع الجملة المقروءة وهي تُظلَّل. الكلمات الصغيرة بخط عريض. انتبه كيف تجعل الكلام لطيفًا وطبيعيًا. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Kleine Wörter – große Wirkung', ar: 'كلمات صغيرة بتأثير كبير', svg: 'partikeln',
      text: 'كل فقاعة فيها كلمة صغيرة بلون ذهبي. doch تجعل الطلب لطيفًا، و denn تُظهر الاهتمام في السؤال، و ja تُظهر المفاجأة، و eben تعني أن الأمر لا يمكن تغييره. هذه الكلمات تأتي في وسط الجملة ولا نضغط عليها في النطق.',
      bsp: [['Komm **doch** mal vorbei!', 'تعال زرنا!'],
            ['Wie heißt du **denn**?', 'ما اسمك؟'],
            ['Das ist **ja** toll!', 'هذا رائع!']] },
    { titel: 'denn in Fragen', ar: 'denn في الأسئلة', svg: '',
      text: 'في الأسئلة تجعل denn السؤال أكثر ودًّا واهتمامًا. تأتي بعد الفعل والفاعل. انتبه: هنا denn ليست «لأن».',
      bsp: [['Woher kommst du **denn**?', 'من أين أنت؟'],
            ['Was ist **denn** los?', 'ماذا حدث؟'],
            ['Wo wohnen Sie **denn**?', 'أين تسكن؟']] },
    { titel: 'doch und mal in Bitten', ar: 'doch و mal في الطلبات', svg: '',
      text: 'mal تجعل الطلب قصيرًا وخفيفًا. و doch تعطي نصيحة أو دعوة لطيفة. ونستخدمهما معًا كثيرًا: doch mal.',
      bsp: [['Kannst du mir **mal** helfen?', 'هل يمكنك أن تساعدني؟'],
            ['Setzen Sie sich **doch**!', 'تفضّل اجلس!'],
            ['Ruf **doch mal** deine Oma an!', 'اتصل بجدّتك!']] },
    { titel: 'ja und aber: Überraschung', ar: 'المفاجأة والتعجّب', svg: '',
      text: 'ja تُظهر المفاجأة، أو تعني أن الشيء معروف للطرفين. و aber في جملة تعجّب تعني «كم!». وهنا aber ليست «لكن».',
      bsp: [['Du bist **ja** schon da!', 'أنت هنا بالفعل!'],
            ['Das Essen ist **aber** lecker!', 'كم هو لذيذ هذا الأكل!'],
            ['Du sprichst **aber** gut Deutsch!', 'كم تتكلّم الألمانية جيدًا!']] },
    { titel: 'Ja – Nein – Doch', ar: 'الإجابة بـ Doch', svg: '',
      text: 'إذا كان السؤال منفيًّا (فيه nicht أو kein) والإجابة إيجابية، نقول Doch وليس Ja. هذه قاعدة مهمة جدًا ويخطئ فيها كثير من المتعلّمين.',
      bsp: [['Hast du Hunger? – **Ja**, ich habe Hunger.', 'هل أنت جائع؟ – نعم، أنا جائع.'],
            ['Hast du keinen Hunger? – **Doch**, ich habe Hunger!', 'ألست جائعًا؟ – بلى، أنا جائع!'],
            ['Hast du keinen Hunger? – **Nein**, ich habe keinen Hunger.', 'ألست جائعًا؟ – لا، لست جائعًا.']] },
    { titel: 'eigentlich und schon', ar: 'eigentlich و schon', svg: '',
      text: 'eigentlich في السؤال تفتح موضوعًا جديدًا («بالمناسبة»)، وفي الجملة تعني «في الحقيقة». و schon تعني «بالفعل»، أو تعني «سيكون كذلك، لا تقلق».',
      bsp: [['Wie geht es **eigentlich** deiner Mutter?', 'بالمناسبة، كيف حال أمك؟'],
            ['Ich wollte **eigentlich** zu Hause bleiben.', 'في الحقيقة كنت أريد أن أبقى في البيت.'],
            ['Keine Sorge, das schaffst du **schon**!', 'لا تقلق، ستنجح حتمًا!']] },
    { titel: 'sehr, ziemlich, ganz, zu', ar: 'كلمات الدرجة', svg: '',
      text: 'هذه الكلمات تبيّن الدرجة: sehr (جدًا)، ziemlich (إلى حد كبير)، ganz (إلى حد ما)، ein bisschen أو etwas (قليلًا). و zu تعني «أكثر من اللازم»، وهي سلبية دائمًا.',
      bsp: [['Der Tee ist **sehr** gut.', 'الشاي جيد جدًا.'],
            ['Der Tee ist **zu** heiß. Ich kann ihn nicht trinken.', 'الشاي ساخن أكثر من اللازم. لا أستطيع شربه.'],
            ['Das Essen war **ganz** gut, aber nicht super.', 'الأكل كان جيدًا إلى حد ما، لكن ليس ممتازًا.']] },
    { titel: 'Mehr Partikeln (B1)', ar: 'كلمات في المستوى B1', svg: '',
      text: 'eben و halt تعنيان أن الأمر هكذا ولا يمكن تغييره. wohl تعني «على الأرجح». bloß في الأمر تعني تحذيرًا قويًّا. ruhig تعني «لا مانع، افعل». و etwa في السؤال تُظهر الدهشة أو عدم الرضا.',
      bsp: [['Das ist **eben** so.', 'الأمر هكذا.'],
            ['Er ist **wohl** krank.', 'على الأرجح هو مريض.'],
            ['Komm **bloß** nicht zu spät!', 'إيّاك أن تتأخّر!']] }
  ],

  tabellen: [
    { titel: 'Die wichtigsten Modalpartikeln', ar: 'أهم الكلمات الصغيرة',
      kopf: ['Partikel', 'Satzart', 'Wirkung', 'Beispiel'],
      zeilen: [['**denn**', 'Frage', 'freundlich, interessiert', 'Wie geht es dir denn?'], ['**mal**', 'Bitte', 'kurz, locker', 'Komm mal her!'], ['**doch**', 'Bitte, Rat', 'freundliche Aufforderung', 'Nimm doch noch ein Stück!'], ['**ja**', 'Aussage', 'Überraschung, bekannt', 'Das ist ja super!'], ['**aber**', 'Ausruf', 'Bewunderung', 'Du bist aber groß!'], ['**eigentlich**', 'Frage', 'neues Thema', 'Was machst du eigentlich beruflich?'], ['**schon**', 'Aussage', 'beruhigen', 'Das klappt schon.'], ['**eben / halt** (B1)', 'Aussage', 'nicht zu ändern', 'Das ist halt so.'], ['**wohl** (B1)', 'Aussage', 'Vermutung', 'Sie ist wohl schon weg.'], ['**bloß / nur** (B1)', 'Aufforderung', 'Warnung', 'Vergiss bloß nicht den Pass!'], ['**ruhig** (B1)', 'Aufforderung', 'Erlaubnis', 'Frag ruhig!'], ['**etwa** (B1)', 'Frage', 'Erstaunen', 'Bist du etwa krank?']] },
    { titel: 'Ja, Nein oder Doch?', ar: 'الإجابة الصحيحة',
      kopf: ['Frage', 'positiv', 'negativ'],
      zeilen: [['Kommst du?', '**Ja**, ich komme.', '**Nein**, ich komme nicht.'], ['Kommst du nicht?', '**Doch**, ich komme.', '**Nein**, ich komme nicht.'], ['Hast du Zeit?', '**Ja**, ich habe Zeit.', '**Nein**, ich habe keine Zeit.'], ['Hast du keine Zeit?', '**Doch**, ich habe Zeit.', '**Nein**, ich habe keine Zeit.']] },
    { titel: 'Von wenig bis zu viel', ar: 'من قليل إلى أكثر من اللازم',
      kopf: ['Wort', 'Bedeutung', 'Beispiel'],
      zeilen: [['nicht so', 'ليس كثيرًا', 'Das Wasser ist nicht so warm.'], ['ein bisschen / etwas', 'قليلًا', 'Das Wasser ist ein bisschen kalt.'], ['ganz', 'إلى حد ما', 'Das Wasser ist ganz angenehm.'], ['ziemlich', 'إلى حد كبير', 'Das Wasser ist ziemlich kalt.'], ['sehr', 'جدًا', 'Das Wasser ist sehr kalt.'], ['total / echt (ugs.)', 'جدًا جدًا', 'Das Wasser ist total kalt.'], ['zu', 'أكثر من اللازم', 'Das Wasser ist zu kalt. Ich gehe nicht rein.']],
      hinweis: 'ganz مع صفة إيجابية تعني «إلى حد ما»: ganz gut. ومع بعض الصفات تعني «تمامًا»: ganz richtig.' }
  ],

  // [Partikel, Arabisch, Funktion, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['sehr', 'جدًا', 'Grad', 'Das ist **sehr** schön.', 'هذا جميل جدًا.'],
      ['zu', 'أكثر من اللازم', 'Grad (negativ)', 'Die Jacke ist **zu** groß.', 'الجاكيت كبير أكثر من اللازم.'],
      ['ein bisschen', 'قليلًا', 'Grad', 'Ich spreche **ein bisschen** Deutsch.', 'أتكلّم الألمانية قليلًا.'],
      ['mal', '(تلطيف الطلب)', 'Bitte', 'Warte **mal**!', 'انتظر لحظة!'],
      ['Doch!', 'بلى', 'Antwort auf negative Frage', 'Kommst du nicht? – **Doch**!', 'ألن تأتي؟ – بلى!'],
      ['auch', 'أيضًا', 'Zusatz', 'Ich komme **auch**.', 'أنا آتٍ أيضًا.'],
      ['nur', 'فقط', 'Einschränkung', 'Ich habe **nur** zehn Euro.', 'معي عشرة يورو فقط.'],
      ['noch', 'بعد / ما زال', 'Zeit', 'Ich bin **noch** müde.', 'ما زلت متعبًا.']
    ],
    a2: [
      ['denn', '(اهتمام في السؤال)', 'Frage', 'Was machst du **denn** da?', 'ماذا تفعل هناك؟'],
      ['doch', '(دعوة أو نصيحة لطيفة)', 'Bitte, Rat', 'Bleib **doch** noch ein bisschen!', 'ابقَ قليلًا بعد!'],
      ['ja', '(مفاجأة / شيء معروف)', 'Aussage', 'Es regnet **ja**!', 'إنها تمطر!'],
      ['aber', 'كم! (تعجّب)', 'Ausruf', 'Das ist **aber** teuer!', 'كم هذا غالٍ!'],
      ['eigentlich', 'في الحقيقة / بالمناسبة', 'Frage, Aussage', 'Wie alt bist du **eigentlich**?', 'بالمناسبة، كم عمرك؟'],
      ['schon', 'بالفعل / حتمًا', 'Zeit, beruhigen', 'Er ist **schon** da.', 'هو هنا بالفعل.'],
      ['ziemlich', 'إلى حد كبير', 'Grad', 'Die Prüfung war **ziemlich** schwer.', 'الامتحان كان صعبًا إلى حد كبير.'],
      ['ganz', 'إلى حد ما / تمامًا', 'Grad', 'Der Film war **ganz** gut.', 'الفيلم كان جيدًا إلى حد ما.'],
      ['total', 'جدًا (عامية)', 'Grad', 'Das ist **total** lecker!', 'هذا لذيذ جدًا!'],
      ['besonders', 'خصوصًا', 'Grad', 'Ich mag **besonders** Mangos.', 'أحب المانجو خصوصًا.'],
      ['erst', 'فقط / ليس قبل', 'Zeit', 'Ich bin **erst** seit Mai hier.', 'أنا هنا منذ مايو فقط.'],
      ['gar nicht', 'أبدًا', 'Verneinung', 'Das ist **gar nicht** schwer.', 'هذا ليس صعبًا أبدًا.']
    ],
    b1: [
      ['eben', 'هكذا الأمر', 'nicht zu ändern', 'Das ist **eben** so.', 'الأمر هكذا.'],
      ['halt', 'هكذا الأمر (عامية)', 'nicht zu ändern', 'Ich muss **halt** arbeiten.', 'لا بد أن أعمل، هكذا الأمر.'],
      ['wohl', 'على الأرجح', 'Vermutung', 'Er hat den Termin **wohl** vergessen.', 'على الأرجح نسي الموعد.'],
      ['bloß', 'إيّاك / ليت', 'Warnung, Wunsch', 'Vergiss **bloß** nicht den Schlüssel!', 'إيّاك أن تنسى المفتاح!'],
      ['ruhig', 'لا مانع', 'Erlaubnis', 'Du kannst **ruhig** später kommen.', 'لا مانع أن تأتي لاحقًا.'],
      ['etwa', 'هل يا ترى؟ (دهشة)', 'Frage', 'Hast du **etwa** keine Zeit?', 'هل يُعقل أنه ليس عندك وقت؟'],
      ['überhaupt', 'على الإطلاق / أصلًا', 'Verstärkung', 'Ich habe **überhaupt** keine Lust.', 'ليس عندي رغبة على الإطلاق.'],
      ['sogar', 'حتى', 'Steigerung', 'Er spricht **sogar** Chinesisch.', 'هو يتكلّم حتى الصينية.'],
      ['sowieso / eh', 'على أي حال', 'ohnehin', 'Ich fahre **sowieso** in die Stadt.', 'أنا ذاهب إلى المدينة على أي حال.'],
      ['nun mal', 'هكذا الأمر', 'nicht zu ändern', 'Regeln sind **nun mal** Regeln.', 'القواعد هي القواعد.'],
      ['ausgerechnet', 'بالذات (للأسف)', 'Ärger', '**Ausgerechnet** heute regnet es!', 'بالذات اليوم تمطر!'],
      ['immerhin', 'على الأقل', 'positiv sehen', 'Wir haben verloren, aber **immerhin** ein Tor geschossen.', 'خسرنا، لكن على الأقل سجّلنا هدفًا.']
    ]
  },

  // [Situation, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['höflich bitten', 'طلب بلطف', 'Können Sie **mal** kurz warten?', 'هل يمكن أن تنتظر قليلًا؟', '', 'mal'],
    ['einladen, anbieten', 'دعوة وعرض', 'Nehmen Sie **doch** noch ein Stück Kuchen!', 'خذ قطعة كعك أخرى!', '', 'doch'],
    ['freundlich fragen', 'سؤال بودّ', 'Was möchtest du **denn** trinken?', 'ماذا تريد أن تشرب؟', '', 'denn'],
    ['überrascht sein', 'مفاجأة', 'Das ist **ja** eine Überraschung!', 'هذه مفاجأة!', '', 'ja'],
    ['bewundern', 'إعجاب', 'Deine Wohnung ist **aber** schön!', 'كم شقتك جميلة!', '', 'aber'],
    ['das Thema wechseln', 'تغيير الموضوع', 'Was machst du **eigentlich** am Wochenende?', 'بالمناسبة، ماذا ستفعل في العطلة؟', '', 'eigentlich'],
    ['beruhigen', 'طمأنة', 'Das wird **schon** wieder.', 'سيكون كل شيء على ما يرام.', '', 'schon'],
    ['widersprechen', 'اعتراض', 'Du hast keine Zeit? – **Doch**, heute schon!', 'ليس عندك وقت؟ – بلى، اليوم عندي!', '', 'Doch'],
    ['akzeptieren (B1)', 'تقبّل الأمر', 'Der Bus ist weg. Dann laufen wir **eben**.', 'الباص فات. إذن نمشي.', '', 'eben / halt'],
    ['vermuten (B1)', 'توقّع', 'Sie ist **wohl** im Urlaub.', 'على الأرجح هي في إجازة.', '', 'wohl'],
    ['warnen (B1)', 'تحذير', 'Fass das **bloß** nicht an!', 'إيّاك أن تلمس هذا!', '', 'bloß / nur'],
    ['erlauben (B1)', 'إذن', 'Ruf mich **ruhig** an, wenn du Fragen hast.', 'لا مانع أن تتصل بي إذا كان عندك أسئلة.', '', 'ruhig']
  ],
  praepHinweis: 'هذه الكلمات للكلام والرسائل الشخصية. في الرسائل الرسمية نستخدمها قليلًا.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Partikel passt?', ar: 'اختر الكلمة المناسبة', niveau: 'A2', items: [
      { s: 'Wie heißt du ___?', o: ['denn', 'doch', 'ja'], a: 0, w: 'Frage ← denn.' },
      { s: 'Komm ___ mal vorbei!', o: ['doch', 'denn', 'ja'], a: 0, w: 'Einladung ← doch.' },
      { s: 'Das ist ___ toll!', o: ['ja', 'denn', 'mal'], a: 0, w: 'Überraschung ← ja.' },
      { s: 'Kannst du mir ___ helfen?', o: ['mal', 'denn', 'ja'], a: 0, w: 'Bitte ← mal.' },
      { s: 'Hast du keinen Hunger? – ___, ich habe Hunger!', o: ['Doch', 'Ja', 'Nein'], a: 0, w: 'negative Frage + positive Antwort ← Doch.' },
      { s: 'Wo wohnst du ___?', o: ['denn', 'mal', 'doch'], a: 0, w: 'Frage ← denn.' },
      { s: 'Du bist ___ groß geworden!', o: ['aber', 'denn', 'mal'], a: 0, w: 'Bewunderung ← aber.' },
      { s: 'Was machst du ___ beruflich?', o: ['eigentlich', 'mal', 'doch'], a: 0, w: 'neues Thema ← eigentlich.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ja, Nein oder Doch?', ar: 'اكتب Ja أو Nein أو Doch', niveau: 'A2', items: [
      { s: 'Kommst du heute? – ___, ich komme.', a: ['Ja'], w: 'positive Frage ← Ja.' },
      { s: 'Kommst du heute nicht? – ___, ich komme!', a: ['Doch'], w: 'negative Frage, positive Antwort ← Doch.' },
      { s: 'Hast du kein Auto? – ___, ich habe kein Auto.', a: ['Nein'], w: 'negative Antwort ← Nein.' },
      { s: 'Bist du müde? – ___, ich bin nicht müde.', a: ['Nein'], w: 'Nein.' },
      { s: 'Bist du nicht müde? – ___, ich bin sehr müde.', a: ['Doch'], w: 'Doch.' },
      { s: 'Sprichst du Arabisch? – ___, natürlich.', a: ['Ja'], w: 'Ja.' },
      { s: 'Magst du keinen Fisch? – ___, ich mag Fisch sehr gern.', a: ['Doch'], w: 'Doch.' },
      { s: 'Hast du keine Zeit? – ___, leider nicht.', a: ['Nein'], w: 'Nein.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'Frage, Bitte oder Überraschung?', ar: 'صنّف الجمل', niveau: 'A2',
      gruppen: ['Frage', 'Bitte', 'Überraschung'], items: [
      { s: 'Wie spät ist es *denn*?', a: 0, w: 'denn in Fragen.' },
      { s: 'Hilf mir *doch* mal!', a: 1, w: 'doch in Bitten.' },
      { s: 'Das ist *ja* super!', a: 2, w: 'ja ← Überraschung.' },
      { s: 'Woher kommst du *denn*?', a: 0, w: 'denn in Fragen.' },
      { s: 'Ruf mich *mal* an!', a: 1, w: 'mal in Bitten.' },
      { s: 'Du sprichst *aber* gut Deutsch!', a: 2, w: 'aber ← Bewunderung.' },
      { s: 'Was ist *denn* los?', a: 0, w: 'denn in Fragen.' },
      { s: 'Setz dich *doch*!', a: 1, w: 'doch ← Einladung.' },
      { s: 'Du bist *ja* schon da!', a: 2, w: 'ja ← Überraschung.' },
      { s: 'Mach *mal* das Fenster zu!', a: 1, w: 'mal in Bitten.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'sehr, ziemlich, ganz oder zu?', ar: 'كلمات الدرجة', niveau: 'A2', items: [
      { s: 'Die Schuhe sind ___ klein. Sie passen mir nicht.', o: ['zu', 'ganz', 'ein bisschen'], a: 0, w: 'negativ ← zu.' },
      { s: 'Das Essen war ___ gut, aber nicht super.', o: ['ganz', 'zu', 'total'], a: 0, w: 'ganz gut = إلى حد ما.' },
      { s: 'Der Film war ___ spannend – ich war begeistert!', o: ['total', 'zu', 'ein bisschen'], a: 0, w: 'sehr stark ← total.' },
      { s: 'Kannst du ___ langsamer sprechen?', o: ['etwas', 'sehr', 'zu'], a: 0, w: 'etwas + Komparativ.' },
      { s: 'Ich bin ___ müde, aber ich kann noch arbeiten.', o: ['ein bisschen', 'zu', 'total'], a: 0, w: 'nur wenig ← ein bisschen.' },
      { s: 'Deutsch ist ___ schwer, aber es macht Spaß.', o: ['ziemlich', 'zu', 'gar'], a: 0, w: 'ziemlich schwer.' },
      { s: 'Ich esse gern Obst, ___ Mangos aus Ägypten.', o: ['besonders', 'sehr', 'zu'], a: 0, w: 'besonders = خصوصًا.' },
      { s: 'Das Zimmer ist ___ teuer für mich. Ich kann es nicht bezahlen.', o: ['zu', 'ganz', 'ein bisschen'], a: 0, w: 'negativ ← zu.' }
    ] },
    { id: 'u5', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'A2', items: [
      { w: ['Komm', 'doch', 'mal', 'vorbei'], p: '!', alt: [], ar: 'تعال زرنا!', g: 'doch mal.' },
      { w: ['Wie', 'heißt', 'du', 'denn'], p: '?', alt: [], ar: 'ما اسمك؟', g: 'denn nach dem Subjekt.' },
      { w: ['Das', 'ist', 'ja', 'toll'], p: '!', alt: [], ar: 'هذا رائع!', g: 'ja ← Überraschung.' },
      { w: ['Kannst', 'du', 'mir', 'mal', 'helfen'], p: '?', alt: [], ar: 'هل يمكنك أن تساعدني؟', g: 'mal ← Bitte.' },
      { w: ['Wo', 'wohnst', 'du', 'eigentlich'], p: '?', alt: [], ar: 'بالمناسبة، أين تسكن؟', g: 'eigentlich ← neues Thema.' },
      { w: ['Setzen', 'Sie', 'sich', 'doch'], p: '!', alt: [], ar: 'تفضّل اجلس!', g: 'doch ← Einladung.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A2', items: [
      { s: 'Wie heißt doch deine Schwester?', f: 2, k: 'denn', w: 'Frage ← denn.' },
      { s: 'Hilf mir denn mal mit dem Koffer!', f: 2, k: 'doch', w: 'Bitte ← doch.' },
      { s: 'Das Wasser ist sehr kalt, ich kann nicht schwimmen.', f: 3, k: 'zu', w: 'negativ ← zu.' },
      { s: 'Was machst du ja hier?', f: 3, k: 'denn', w: 'Frage ← denn.' },
      { s: 'Die Hose ist zu schön, ich kaufe sie.', f: 3, k: 'sehr', w: 'positiv ← sehr.' },
      { s: 'Ruf mich bitte denn an, wenn du ankommst.', f: 3, k: 'mal', w: 'Bitte ← mal.' },
      { s: 'Du sprichst denn gut Deutsch!', f: 2, k: 'aber', w: 'Bewunderung ← aber.' },
      { s: 'Mach doch denn das Fenster zu!', f: 2, k: 'mal', w: 'Bitte ← doch mal.' }
    ] },
    { id: 'u7', typ: 'mc', titel: 'Was sagen Sie?', ar: 'ماذا تقول في هذا الموقف؟', niveau: 'A2', items: [
      { s: 'Sie möchten höflich bitten:', o: ['Machen Sie doch bitte die Tür zu.', 'Machen Sie denn die Tür zu.', 'Machen Sie ja die Tür zu.'], a: 0, w: 'Bitte ← doch.' },
      { s: 'Sie sind überrascht:', o: ['Du bist ja schon da!', 'Du bist denn schon da!', 'Du bist mal schon da!'], a: 0, w: 'Überraschung ← ja.' },
      { s: 'Sie fragen interessiert:', o: ['Was machst du denn beruflich?', 'Was machst du ja beruflich?', 'Was machst du doch beruflich?'], a: 0, w: 'Frage ← denn.' },
      { s: 'Ihr Gast steht noch. Sie sagen:', o: ['Setz dich doch!', 'Setz dich denn!', 'Setz dich aber!'], a: 0, w: 'Einladung ← doch.' },
      { s: 'Ihr Freund fragt: „Hast du keinen Hunger?“ Sie haben Hunger:', o: ['Doch!', 'Ja!', 'Nein!'], a: 0, w: 'Doch.' },
      { s: 'Sie können nichts ändern:', o: ['Das ist eben so.', 'Das ist denn so.', 'Das ist mal so.'], a: 0, w: 'nicht zu ändern ← eben.' },
      { s: 'Sie loben das Essen:', o: ['Du kochst aber gut!', 'Du kochst denn gut!', 'Du kochst mal gut!'], a: 0, w: 'Bewunderung ← aber.' },
      { s: 'Sie beginnen ein neues Thema:', o: ['Wie geht es eigentlich deiner Mutter?', 'Wie geht es ja deiner Mutter?', 'Wie geht es mal deiner Mutter?'], a: 0, w: 'neues Thema ← eigentlich.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Partikeln (B1)', ar: 'كلمات المستوى B1', niveau: 'B1', items: [
      { s: 'Er ist nicht gekommen. Er ist ___ krank.', o: ['wohl', 'bloß', 'ruhig'], a: 0, w: 'Vermutung ← wohl.' },
      { s: 'Komm ___ nicht zu spät!', o: ['bloß', 'wohl', 'eben'], a: 0, w: 'Warnung ← bloß.' },
      { s: 'Du kannst ___ das Fenster aufmachen, es stört mich nicht.', o: ['ruhig', 'bloß', 'etwa'], a: 0, w: 'Erlaubnis ← ruhig.' },
      { s: 'Hast du ___ keine Hausaufgaben gemacht?', o: ['etwa', 'ruhig', 'eben'], a: 0, w: 'Erstaunen ← etwa.' },
      { s: 'Ich muss am Samstag ___ arbeiten, da kann man nichts machen.', o: ['halt', 'etwa', 'ruhig'], a: 0, w: 'nicht zu ändern ← halt.' },
      { s: 'Er hat ___ den Bürgermeister getroffen!', o: ['sogar', 'eben', 'wohl'], a: 0, w: 'Steigerung ← sogar.' },
      { s: 'Ich habe ___ keine Lust auf Kino.', o: ['überhaupt', 'ruhig', 'etwa'], a: 0, w: 'Verstärkung ← überhaupt.' },
      { s: 'Ich nehme dich mit, ich fahre ___ in die Stadt.', o: ['sowieso', 'sogar', 'bloß'], a: 0, w: 'ohnehin ← sowieso.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Besuch bei der Nachbarin', ar: 'زيارة الجارة', niveau: 'A2', stimme: 'w',
      saetze: [
        'Hallo Frau Becker! Kommen Sie **doch** herein!',
        'Setzen Sie sich **ruhig** aufs Sofa.',
        'Möchten Sie **mal** unseren ägyptischen Tee probieren?',
        'Oh, der ist **aber** lecker! Was ist **denn** da drin?',
        'Das ist Tee mit frischer Minze, den trinken wir in Ägypten sehr oft.',
        'Und die Kekse sind **ja** wunderbar! Haben Sie die selbst gebacken?',
        'Ja, die backe ich **eigentlich** nur zum Zuckerfest, aber heute **mal** extra für Sie.',
        'Das ist **aber** nett! Bitte geben Sie mir **doch** das Rezept.'
      ],
      fragen: [
        { s: 'Was trinken die Frauen?', o: ['Tee mit Minze', 'Kaffee', 'Saft'], a: 0, w: 'Tee mit frischer Minze.' },
        { s: 'Wie findet Frau Becker den Tee?', o: ['lecker', 'zu süß', 'zu stark'], a: 0, w: 'der ist aber lecker!' },
        { s: 'Wann backt die Frau die Kekse normalerweise?', o: ['zum Zuckerfest', 'jeden Sonntag', 'zum Geburtstag'], a: 0, w: 'eigentlich nur zum Zuckerfest.' },
        { s: 'Was möchte Frau Becker haben?', o: ['das Rezept', 'noch einen Tee', 'die Telefonnummer'], a: 0, w: 'geben Sie mir doch das Rezept.' }
      ] },
    { id: 'h2', titel: 'Im Büro', ar: 'في المكتب', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        'Sag **mal**, wo ist **denn** der Chef heute?',
        'Er ist **wohl** krank, er hat heute Morgen angerufen.',
        'Schade, ich wollte **eigentlich** mit ihm über meinen Urlaub sprechen.',
        'Schreib ihm **doch** eine E-Mail!',
        'Ja, das mache ich nach der Pause.',
        'Hast du die Präsentation **etwa** noch nicht fertig?',
        '**Doch**, sie ist **schon** fertig, ich muss sie nur noch drucken.',
        'Na gut, dann ist **ja** alles in Ordnung.'
      ],
      fragen: [
        { s: 'Warum ist der Chef nicht da?', o: ['Er ist wahrscheinlich krank.', 'Er ist im Urlaub.', 'Er hat einen Termin.'], a: 0, w: 'Er ist wohl krank.' },
        { s: 'Worüber wollte der Mann mit dem Chef sprechen?', o: ['über seinen Urlaub', 'über sein Gehalt', 'über die Präsentation'], a: 0, w: 'über meinen Urlaub.' },
        { s: 'Was soll er machen?', o: ['eine E-Mail schreiben', 'den Chef besuchen', 'warten'], a: 0, w: 'Schreib ihm doch eine E-Mail!' },
        { s: 'Ist die Präsentation fertig?', o: ['Ja, er muss sie nur noch drucken.', 'Nein, noch nicht.', 'Er weiß es nicht.'], a: 0, w: 'Doch, sie ist schon fertig.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Woher kommst du ___?', o: ['denn', 'doch', 'mal'], a: 0, w: 'Frage ← denn.' },
    { typ: 'mc', s: 'Ruf mich ___ an!', o: ['mal', 'denn', 'ja'], a: 0, w: 'Bitte ← mal.' },
    { typ: 'mc', s: 'Bist du nicht müde? – ___, sehr!', o: ['Doch', 'Ja', 'Nein'], a: 0, w: 'Doch.' },
    { typ: 'mc', s: 'Das ist ___ eine schöne Überraschung!', o: ['ja', 'denn', 'mal'], a: 0, w: 'Überraschung ← ja.' },
    { typ: 'mc', s: 'Der Koffer ist ___ schwer, ich kann ihn nicht tragen.', o: ['zu', 'ganz', 'ein bisschen'], a: 0, w: 'negativ ← zu.' },
    { typ: 'mc', s: 'Setzen Sie sich ___!', o: ['doch', 'denn', 'ja'], a: 0, w: 'Einladung ← doch.' },
    { typ: 'mc', s: 'Was ist ___ los?', o: ['denn', 'mal', 'doch'], a: 0, w: 'Frage ← denn.' },
    { typ: 'mc', s: 'Du hast ___ schöne Haare!', o: ['aber', 'denn', 'mal'], a: 0, w: 'Bewunderung ← aber.' },
    { typ: 'mc', s: 'Der Film war ___ gut, nicht super, aber okay.', o: ['ganz', 'zu', 'total'], a: 0, w: 'ganz gut.' },
    { typ: 'mc', s: 'Hast du kein Geld? – ___, ich habe kein Geld.', o: ['Nein', 'Doch', 'Ja'], a: 0, w: 'Nein.' },
    { typ: 'mc', s: 'Er antwortet nicht. Er schläft ___.', o: ['wohl', 'ruhig', 'bloß'], a: 0, w: 'Vermutung (B1).' },
    { typ: 'mc', s: 'Mach das ___ nicht noch einmal!', o: ['bloß', 'ruhig', 'wohl'], a: 0, w: 'Warnung (B1).' },
    { typ: 'luecke', s: 'Wie spät ist es ___?', a: ['denn'], w: 'Frage.' },
    { typ: 'luecke', s: 'Gib mir ___ das Salz, bitte.', a: ['mal'], w: 'Bitte.' },
    { typ: 'luecke', s: 'Kommst du nicht? – ___, ich komme gleich!', a: ['Doch'], w: 'negative Frage, positive Antwort.' },
    { typ: 'luecke', s: 'Die Musik ist ___ laut. Mach sie bitte leiser!', a: ['zu'], w: 'negativ.' },
    { typ: 'luecke', s: 'Du sprichst ___ gut Deutsch!', a: ['aber', 'ja', 'sehr', 'wirklich', 'echt', 'total'], w: 'Bewunderung.' },
    { typ: 'luecke', s: 'Komm ___ mit ins Kino!', a: ['doch', 'mal'], w: 'Einladung.' },
    { typ: 'luecke', s: 'Ich bin ___ müde, aber es geht noch.', a: ['etwas', 'ziemlich'], w: 'Grad.' },
    { typ: 'luecke', s: 'Das kann man nicht ändern. Das ist ___ so.', a: ['eben', 'halt'], w: 'nicht zu ändern.' }
  ]
};
