/* Grammatiktrainer – Modul Hauptsätze verbinden: Position 1 (A2, Einheit 41)
   deshalb/deswegen/darum, trotzdem, dann/danach, außerdem, sonst, also; daher, dennoch, stattdessen … (B1) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['hauptsaetze-pos1'] = {
  id: 'hauptsaetze-pos1', titel: 'Hauptsätze verbinden (Position 1)', ar: 'ربط الجمل الرئيسية: deshalb, trotzdem …', niveau: 'A2–B1',
  intro: 'كلمات مثل deshalb، trotzdem، dann، außerdem، sonst تربط جملتين أيضًا، لكنها تقف في المكان 1. لذلك يأتي الفعل بعدها مباشرة، ثم الفاعل: Ich bin müde, deshalb gehe ich ins Bett. ويمكن أن تقف هذه الكلمات أيضًا في وسط الجملة بعد الفعل.',
  tabVerben: ['🔗', 'أدوات الربط'],
  tabPraep: ['🗂️', 'حسب المعنى'],
  verbenTitel: 'Konnektoren auf Position 1',
  verbenAr: 'أدوات الربط في المكان 1 حسب المستوى',
  verbenText: 'في العمود الثالث معنى الأداة.',
  verbenSuche: 'Konnektor suchen … · ابحث عن أداة',
  praepTitel: 'Konnektoren nach Bedeutung',
  praepAr: 'أدوات الربط مرتّبة حسب المعنى',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. أدوات الربط بخط عريض. انتبه إلى الفعل بعدها. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Position 1: Verb sofort danach', ar: 'المكان 1: الفعل بعد الأداة مباشرة', svg: 'pos1',
      text: 'الأداة تأخذ المكان 1 في الجملة الثانية. الفعل يبقى في المكان 2، لذلك يأتي الفاعل بعد الفعل. هذا هو الفرق الكبير عن und، aber، denn.',
      bsp: [['Ich bin müde, **deshalb** *gehe* ich früh ins Bett.', 'أنا متعب، لذلك أذهب إلى السرير مبكرًا.'],
            ['Es regnet, **trotzdem** *gehen* wir spazieren.', 'إنها تمطر، ومع ذلك نتمشّى.'],
            ['Ich bin müde, **denn** ich *habe* schlecht geschlafen.', 'للمقارنة: بعد denn يأتي الفاعل أولًا.']] },
    { titel: 'deshalb, deswegen, darum', ar: 'لذلك (النتيجة)', svg: '',
      text: 'الكلمات الثلاث لها نفس المعنى: الجملة الأولى هي السبب، والجملة الثانية هي النتيجة. قارن مع denn: بعد denn يأتي السبب.',
      bsp: [['Der Bus kommt nicht, **deshalb** nehmen wir ein Taxi.', 'الباص لا يأتي، لذلك نأخذ تاكسي.'],
            ['Mein Auto ist kaputt, **deswegen** fahre ich mit dem Rad.', 'سيارتي معطّلة، لذلك أذهب بالدراجة.'],
            ['Ich möchte in Deutschland arbeiten, **darum** lerne ich Deutsch.', 'أريد أن أعمل في ألمانيا، لذلك أتعلّم الألمانية.']] },
    { titel: 'trotzdem', ar: 'ومع ذلك', svg: '',
      text: 'trotzdem تعني أن النتيجة غير متوقّعة: السبب موجود، لكن الشيء يحدث رغم ذلك. ستتعلّم obwohl بنفس المعنى في الجمل الفرعية.',
      bsp: [['Ich habe Fieber, **trotzdem** gehe ich zur Arbeit.', 'عندي حمّى، ومع ذلك أذهب إلى العمل.'],
            ['Das Handy ist teuer, **trotzdem** kaufe ich es.', 'الهاتف غالٍ، ومع ذلك أشتريه.'],
            ['Er hat viel gelernt, **trotzdem** hat er die Prüfung nicht bestanden.', 'ذاكر كثيرًا، ومع ذلك لم ينجح في الامتحان.']] },
    { titel: 'zuerst, dann, danach, zum Schluss', ar: 'الترتيب الزمني', svg: '',
      text: 'لنحكي الأحداث بالترتيب نستخدم: zuerst ثم dann ثم danach ثم zum Schluss. كلها في المكان 1 والفعل بعدها مباشرة. وهذا مهم جدًا في الامتحان الشفهي والكتابي.',
      bsp: [['**Zuerst** koche ich den Reis.', 'أولًا أطبخ الأرز.'],
            ['**Dann** mache ich die Soße, **danach** brate ich die Zwiebeln.', 'ثم أصنع الصلصة، بعد ذلك أقلي البصل.'],
            ['**Zum Schluss** essen wir zusammen.', 'في النهاية نأكل معًا.']] },
    { titel: 'außerdem', ar: 'بالإضافة إلى ذلك', svg: '',
      text: 'außerdem تضيف معلومة أخرى أو سببًا آخر. نستخدمها كثيرًا في الرسائل والنقاش.',
      bsp: [['Die Wohnung ist hell, **außerdem** hat sie einen Balkon.', 'الشقة مضيئة، وبالإضافة إلى ذلك فيها شرفة.'],
            ['Ich habe keine Zeit, **außerdem** bin ich müde.', 'ليس عندي وقت، وفوق ذلك أنا متعب.'],
            ['Sport ist gesund, **außerdem** macht er Spaß.', 'الرياضة صحية، وهي أيضًا ممتعة.']] },
    { titel: 'sonst und also', ar: 'وإلّا / إذن', svg: '',
      text: 'sonst تعني «وإلّا»: إذا لم تفعل الشيء الأول، يحدث الشيء الثاني. و also تعني «إذن» وتذكر نتيجة منطقية.',
      bsp: [['Beeil dich, **sonst** verpassen wir den Bus!', 'أسرع، وإلّا سيفوتنا الباص!'],
            ['Zieh eine Jacke an, **sonst** erkältest du dich.', 'البس جاكيت، وإلّا ستصاب بالبرد.'],
            ['Wir haben kein Brot mehr, **also** gehe ich zum Bäcker.', 'لم يعد عندنا خبز، إذن سأذهب إلى المخبز.']] },
    { titel: 'In der Satzmitte und mit und', ar: 'في وسط الجملة ومع und', svg: '',
      text: 'يمكن أن تقف هذه الأدوات بعد الفعل في وسط الجملة، ويبقى الفاعل قبل الفعل. ويمكن أيضًا أن نجمعها مع und أو aber: und (المكان 0) ثم deshalb (المكان 1).',
      bsp: [['Ich bin müde. Ich gehe **deshalb** früh ins Bett.', 'أنا متعب. لذلك أذهب إلى السرير مبكرًا.'],
            ['Es regnet. Wir gehen **trotzdem** spazieren.', 'إنها تمطر. ومع ذلك نتمشّى.'],
            ['Ich war krank, **und deshalb** konnte ich nicht kommen.', 'كنت مريضًا، ولذلك لم أستطع الحضور.']] },
    { titel: 'Mehr Konnektoren (B1)', ar: 'أدوات ربط في المستوى B1', svg: '',
      text: 'في المستوى B1 نستخدم أيضًا: daher (لذلك)، dennoch (ومع ذلك)، stattdessen (بدلًا من ذلك)، anschließend (بعد ذلك)، allerdings (لكن)، folglich (بالتالي). وكلها في المكان 1 أو في وسط الجملة.',
      bsp: [['Der Flug wurde gestrichen, **daher** mussten wir im Hotel schlafen.', 'أُلغيت الرحلة، لذلك اضطررنا إلى النوم في الفندق.'],
            ['Wir wollten grillen. **Stattdessen** haben wir Pizza bestellt.', 'أردنا أن نشوي. بدلًا من ذلك طلبنا بيتزا.'],
            ['Das Angebot klingt gut, **allerdings** ist der Preis sehr hoch.', 'العرض يبدو جيدًا، لكن السعر مرتفع جدًا.']] }
  ],

  tabellen: [
    { titel: 'Die wichtigsten Konnektoren', ar: 'أهم الأدوات في المكان 1',
      kopf: ['Konnektor', 'Bedeutung', 'Beispiel'],
      zeilen: [['**deshalb / deswegen / darum**', 'لذلك', 'Ich bin krank, deshalb bleibe ich zu Hause.'], ['**trotzdem**', 'ومع ذلك', 'Ich bin krank, trotzdem gehe ich zur Arbeit.'], ['**dann / danach**', 'ثم / بعد ذلك', 'Ich esse, dann schlafe ich.'], ['**außerdem**', 'بالإضافة إلى ذلك', 'Das Hotel ist billig, außerdem ist es zentral.'], ['**sonst**', 'وإلّا', 'Lern viel, sonst schaffst du die Prüfung nicht.'], ['**also**', 'إذن', 'Es ist schon spät, also gehen wir.']] },
    { titel: 'Die Wortstellung', ar: 'ترتيب الكلمات',
      kopf: ['Satz 1', 'Position 1', 'Position 2', 'Position 3', 'Rest'],
      zeilen: [['Ich bin krank,', '**deshalb**', '*bleibe*', 'ich', 'zu Hause.'], ['Es regnet,', '**trotzdem**', '*gehen*', 'wir', 'spazieren.'], ['Ich dusche,', '**dann**', '*frühstücke*', 'ich.', ''], ['Beeil dich,', '**sonst**', '*verpassen*', 'wir', 'den Bus.']],
      hinweis: 'الفعل دائمًا في المكان 2، والفاعل بعده.' },
    { titel: 'Position 0, Position 1, Nebensatz', ar: 'ثلاث طرق لنفس المعنى',
      kopf: ['Bedeutung', 'Position 0', 'Position 1', 'Nebensatz'],
      zeilen: [['Grund / Folge', 'denn', 'deshalb, deswegen, darum', 'weil, da'], ['Gegensatz', 'aber', 'trotzdem', 'obwohl'], ['Zeit', 'und', 'dann, danach', 'nachdem (B1)'], ['Bedingung', 'oder', 'sonst', 'wenn … nicht']] }
  ],

  // [Konnektor, Arabisch, Bedeutung, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['dann', 'ثم', 'Reihenfolge', 'Ich frühstücke, **dann** gehe ich zur Arbeit.', 'أفطر، ثم أذهب إلى العمل.'],
      ['zuerst', 'أولًا', 'Reihenfolge', '**Zuerst** lese ich die Aufgabe.', 'أولًا أقرأ المهمة.'],
      ['danach', 'بعد ذلك', 'Reihenfolge', '**Danach** schreibe ich die Antwort.', 'بعد ذلك أكتب الإجابة.'],
      ['später', 'لاحقًا', 'Zeit', '**Später** rufe ich dich an.', 'سأتصل بك لاحقًا.'],
      ['heute / morgen', 'اليوم / غدًا', 'Zeit auf Position 1', '**Morgen** habe ich frei.', 'غدًا عندي عطلة.']
    ],
    a2: [
      ['deshalb', 'لذلك', 'Folge', 'Ich habe Hunger, **deshalb** koche ich jetzt.', 'أنا جائع، لذلك أطبخ الآن.'],
      ['deswegen', 'لذلك', 'Folge', 'Es ist kalt, **deswegen** bleiben wir drinnen.', 'الجو بارد، لذلك نبقى في الداخل.'],
      ['darum', 'لذلك', 'Folge', 'Er hat Geburtstag, **darum** feiern wir.', 'عنده عيد ميلاد، لذلك نحتفل.'],
      ['trotzdem', 'ومع ذلك', 'Gegensatz', 'Ich bin müde, **trotzdem** lerne ich weiter.', 'أنا متعب، ومع ذلك أواصل المذاكرة.'],
      ['außerdem', 'بالإضافة إلى ذلك', 'Zusatz', 'Das Zimmer ist ruhig, **außerdem** ist es billig.', 'الغرفة هادئة، وفوق ذلك رخيصة.'],
      ['sonst', 'وإلّا', 'Alternative / Warnung', 'Sei pünktlich, **sonst** wartet niemand.', 'كن في الموعد، وإلّا لن ينتظر أحد.'],
      ['also', 'إذن', 'Folge', 'Der Laden ist zu, **also** kaufen wir morgen ein.', 'المحل مغلق، إذن سنتسوّق غدًا.'],
      ['zum Schluss', 'في النهاية', 'Reihenfolge', '**Zum Schluss** räumen wir auf.', 'في النهاية نرتّب المكان.']
    ],
    b1: [
      ['daher', 'لذلك', 'Folge', 'Die Straße ist gesperrt, **daher** müssen wir einen Umweg fahren.', 'الشارع مغلق، لذلك يجب أن نسلك طريقًا آخر.'],
      ['dennoch', 'ومع ذلك', 'Gegensatz', 'Die Arbeit ist hart, **dennoch** macht sie mir Spaß.', 'العمل شاق، ومع ذلك يمتعني.'],
      ['stattdessen', 'بدلًا من ذلك', 'Alternative', 'Ich trinke keinen Kaffee mehr. **Stattdessen** trinke ich Tee.', 'لم أعد أشرب القهوة. بدلًا من ذلك أشرب الشاي.'],
      ['anschließend', 'بعد ذلك مباشرة', 'Reihenfolge', 'Wir essen zu Mittag, **anschließend** gehen wir ins Museum.', 'نتناول الغداء، ثم نذهب إلى المتحف.'],
      ['folglich', 'بالتالي', 'Folge', 'Er hat nicht bezahlt, **folglich** bekommt er eine Mahnung.', 'لم يدفع، وبالتالي سيصله إنذار.'],
      ['allerdings', 'لكن / غير أنّ', 'Einschränkung', 'Die Wohnung ist schön, **allerdings** ist sie laut.', 'الشقة جميلة، غير أنها مزعجة.'],
      ['jedoch', 'لكن', 'Gegensatz', 'Er hat sich beworben, **jedoch** hat er keine Antwort bekommen.', 'تقدّم للوظيفة، لكنه لم يحصل على رد.'],
      ['schließlich', 'في النهاية / أخيرًا', 'Reihenfolge', 'Ich habe lange gesucht, **schließlich** habe ich eine Wohnung gefunden.', 'بحثت طويلًا، وأخيرًا وجدت شقة.'],
      ['inzwischen', 'في هذه الأثناء / الآن', 'Zeit', 'Er hat in Berlin gelebt, **inzwischen** wohnt er in München.', 'عاش في برلين، والآن يسكن في ميونخ.'],
      ['zudem (B2)', 'علاوة على ذلك', 'Zusatz', 'Das Hotel ist modern, **zudem** liegt es zentral.', 'الفندق حديث، وعلاوة على ذلك يقع في المركز.']
    ]
  },

  // [Wort, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['deshalb, deswegen, darum, daher', 'لذلك', 'Es regnet, **deshalb** bleibe ich hier.', 'إنها تمطر، لذلك أبقى هنا.', '', 'Folge'],
    ['also, folglich (B1)', 'إذن / بالتالي', 'Es ist spät, **also** gehen wir.', 'الوقت متأخر، إذن نذهب.', '', 'Folge'],
    ['trotzdem, dennoch (B1)', 'ومع ذلك', 'Es regnet, **trotzdem** gehe ich raus.', 'إنها تمطر، ومع ذلك أخرج.', '', 'Gegensatz'],
    ['allerdings, jedoch (B1)', 'لكن', 'Das ist gut, **allerdings** teuer.', 'هذا جيد، لكنه غالٍ.', '', 'Einschränkung'],
    ['zuerst', 'أولًا', '**Zuerst** dusche ich.', 'أولًا أستحم.', '', 'Reihenfolge'],
    ['dann, danach, anschließend (B1)', 'ثم / بعد ذلك', '**Danach** frühstücke ich.', 'بعد ذلك أفطر.', '', 'Reihenfolge'],
    ['zum Schluss, schließlich (B1)', 'في النهاية', '**Zum Schluss** gehe ich los.', 'في النهاية أنطلق.', '', 'Reihenfolge'],
    ['außerdem, zudem (B2)', 'بالإضافة إلى ذلك', '**Außerdem** ist es billig.', 'وفوق ذلك هو رخيص.', '', 'Zusatz'],
    ['sonst', 'وإلّا', 'Komm, **sonst** gehe ich allein.', 'تعال، وإلّا سأذهب وحدي.', '', 'Warnung'],
    ['stattdessen (B1)', 'بدلًا من ذلك', '**Stattdessen** bleibe ich zu Hause.', 'بدلًا من ذلك أبقى في البيت.', '', 'Alternative'],
    ['inzwischen (B1)', 'في هذه الأثناء', '**Inzwischen** spreche ich gut Deutsch.', 'الآن أتكلّم الألمانية جيدًا.', '', 'Zeit']
  ],
  praepHinweis: 'كل هذه الأدوات في المكان 1: الأداة ← الفعل ← الفاعل.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welcher Konnektor?', ar: 'اختر الأداة المناسبة', niveau: 'A2', items: [
      { s: 'Ich bin krank, ___ bleibe ich im Bett.', o: ['deshalb', 'trotzdem', 'sonst'], a: 0, w: 'Folge ← deshalb.' },
      { s: 'Ich bin krank, ___ gehe ich zur Arbeit.', o: ['trotzdem', 'deshalb', 'außerdem'], a: 0, w: 'unerwartet ← trotzdem.' },
      { s: 'Zuerst frühstücke ich, ___ putze ich die Zähne.', o: ['dann', 'sonst', 'trotzdem'], a: 0, w: 'Reihenfolge ← dann.' },
      { s: 'Die Wohnung ist groß, ___ hat sie einen Balkon.', o: ['außerdem', 'sonst', 'deshalb'], a: 0, w: 'Zusatz ← außerdem.' },
      { s: 'Nimm einen Regenschirm mit, ___ wirst du nass.', o: ['sonst', 'deshalb', 'dann'], a: 0, w: 'Warnung ← sonst.' },
      { s: 'Es regnet, ___ gehen wir spazieren.', o: ['trotzdem', 'deshalb', 'außerdem'], a: 0, w: 'unerwartet ← trotzdem.' },
      { s: 'Der Bus kommt nicht, ___ nehmen wir ein Taxi.', o: ['deshalb', 'trotzdem', 'sonst'], a: 0, w: 'Folge ← deshalb.' },
      { s: 'Ich habe viel gelernt, ___ habe ich die Prüfung bestanden.', o: ['deshalb', 'trotzdem', 'sonst'], a: 0, w: 'Folge ← deshalb.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Das Verb nach dem Konnektor', ar: 'اكتب الفعل بعد الأداة', niveau: 'A2', items: [
      { s: 'Es ist kalt, deshalb ___ ich eine Jacke an. (ziehen)', a: ['ziehe'], w: 'deshalb + Verb + Subjekt.' },
      { s: 'Er hat wenig Zeit, trotzdem ___ er uns. (helfen)', a: ['hilft'], w: 'trotzdem + Verb.' },
      { s: 'Zuerst gehe ich einkaufen, dann ___ ich. (kochen)', a: ['koche'], w: 'dann + Verb.' },
      { s: 'Wir müssen uns beeilen, sonst ___ wir den Zug. (verpassen)', a: ['verpassen'], w: 'sonst + Verb.' },
      { s: 'Das Hotel ist billig, außerdem ___ es sehr sauber. (sein)', a: ['ist'], w: 'außerdem + Verb.' },
      { s: 'Mein Auto ist kaputt, darum ___ ich mit dem Bus. (fahren)', a: ['fahre'], w: 'darum + Verb.' },
      { s: 'Sie ist müde, trotzdem ___ sie noch lernen. (wollen)', a: ['will'], w: 'Modalverb auf Position 2.' },
      { s: 'Ich habe Hunger, deswegen ___ ich jetzt etwas. (essen)', a: ['esse'], w: 'deswegen + Verb.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'Folge, Gegensatz oder Reihenfolge?', ar: 'صنّف حسب المعنى', niveau: 'A2',
      gruppen: ['Folge', 'Gegensatz', 'Reihenfolge'], items: [
      { s: '*deshalb*', a: 0, w: 'لذلك' },
      { s: '*trotzdem*', a: 1, w: 'ومع ذلك' },
      { s: '*dann*', a: 2, w: 'ثم' },
      { s: '*deswegen*', a: 0, w: 'لذلك' },
      { s: '*danach*', a: 2, w: 'بعد ذلك' },
      { s: '*darum*', a: 0, w: 'لذلك' },
      { s: '*zum Schluss*', a: 2, w: 'في النهاية' },
      { s: '*dennoch* (B1)', a: 1, w: 'ومع ذلك' },
      { s: '*daher* (B1)', a: 0, w: 'لذلك' },
      { s: '*anschließend* (B1)', a: 2, w: 'بعد ذلك' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'Die richtige Wortstellung', ar: 'اختر الترتيب الصحيح', niveau: 'A2', items: [
      { s: 'Ich habe keine Zeit, deshalb ___', o: ['komme ich nicht.', 'ich komme nicht.', 'ich nicht komme.'], a: 0, w: 'deshalb + Verb + Subjekt.' },
      { s: 'Das Wetter ist schlecht, trotzdem ___', o: ['fahren wir ans Meer.', 'wir fahren ans Meer.', 'wir ans Meer fahren.'], a: 0, w: 'trotzdem + Verb + Subjekt.' },
      { s: 'Zuerst lese ich den Text, dann ___', o: ['beantworte ich die Fragen.', 'ich beantworte die Fragen.', 'ich die Fragen beantworte.'], a: 0, w: 'dann + Verb + Subjekt.' },
      { s: 'Beeil dich, sonst ___', o: ['kommst du zu spät.', 'du kommst zu spät.', 'du zu spät kommst.'], a: 0, w: 'sonst + Verb + Subjekt.' },
      { s: 'Die Wohnung ist hell, außerdem ___', o: ['ist sie billig.', 'sie ist billig.', 'sie billig ist.'], a: 0, w: 'außerdem + Verb + Subjekt.' },
      { s: 'Ich bin müde. Ich gehe ___ früh ins Bett.', o: ['deshalb', 'denn', 'weil'], a: 0, w: 'deshalb kann auch nach dem Verb stehen.' },
      { s: 'Ich hatte Zeit, und deshalb ___', o: ['habe ich dir geholfen.', 'ich habe dir geholfen.', 'ich dir geholfen habe.'], a: 0, w: 'und (0) + deshalb (1) + Verb (2).' },
      { s: 'Es regnet. Wir gehen ___ spazieren.', o: ['trotzdem', 'aber', 'obwohl'], a: 0, w: 'trotzdem nach dem Verb.' }
    ] },
    { id: 'u5', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'A2', items: [
      { w: ['Deshalb', 'bleibe', 'ich', 'heute', 'zu', 'Hause'], p: '.', alt: [['Ich', 'bleibe', 'deshalb', 'heute', 'zu', 'Hause'], ['Ich', 'bleibe', 'heute', 'deshalb', 'zu', 'Hause'], ['Heute', 'bleibe', 'ich', 'deshalb', 'zu', 'Hause']], ar: 'لذلك أبقى اليوم في البيت.', g: 'deshalb + Verb + Subjekt.' },
      { w: ['Trotzdem', 'gehen', 'wir', 'spazieren'], p: '.', alt: [['Wir', 'gehen', 'trotzdem', 'spazieren']], ar: 'ومع ذلك نتمشّى.', g: 'trotzdem + Verb + Subjekt.' },
      { w: ['Danach', 'trinken', 'wir', 'einen', 'Tee'], p: '.', alt: [['Wir', 'trinken', 'danach', 'einen', 'Tee']], ar: 'بعد ذلك نشرب شايًا.', g: 'danach + Verb + Subjekt.' },
      { w: ['Außerdem', 'ist', 'die', 'Wohnung', 'sehr', 'hell'], p: '.', alt: [['Die', 'Wohnung', 'ist', 'außerdem', 'sehr', 'hell']], ar: 'وبالإضافة إلى ذلك الشقة مضيئة جدًا.', g: 'außerdem + Verb + Subjekt.' },
      { w: ['Sonst', 'verpassen', 'wir', 'den', 'Bus'], p: '!', alt: [['Wir', 'verpassen', 'sonst', 'den', 'Bus']], ar: 'وإلّا سيفوتنا الباص!', g: 'sonst + Verb + Subjekt.' },
      { w: ['Zuerst', 'lese', 'ich', 'den', 'Text', 'und', 'dann', 'beantworte', 'ich', 'die', 'Fragen'], p: '.', alt: [['Ich', 'lese', 'zuerst', 'den', 'Text', 'und', 'dann', 'beantworte', 'ich', 'die', 'Fragen']], ar: 'أولًا أقرأ النص ثم أجيب عن الأسئلة.', g: 'zuerst … und dann.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الأداة الخطأ', niveau: 'A2', items: [
      { s: 'Es regnet, deshalb gehen wir spazieren.', f: 2, k: 'trotzdem', w: 'Gegensatz ← trotzdem.' },
      { s: 'Ich bin krank, trotzdem bleibe ich im Bett.', f: 3, k: 'deshalb', w: 'Folge ← deshalb.' },
      { s: 'Beeil dich, außerdem kommst du zu spät.', f: 2, k: 'sonst', w: 'Warnung ← sonst.' },
      { s: 'Zuerst dusche ich, sonst frühstücke ich.', f: 3, k: 'dann', w: 'Reihenfolge ← dann.' },
      { s: 'Das Zimmer ist groß, sonst ist es billig.', f: 4, k: 'außerdem', w: 'Zusatz ← außerdem.' },
      { s: 'Ich habe viel gelernt, trotzdem habe ich die Prüfung bestanden.', f: 4, k: 'deshalb', w: 'Folge ← deshalb.' },
      { s: 'Ich habe viel geübt, denn spreche ich gut Deutsch.', f: 4, k: 'deshalb', w: 'Verb direkt danach ← deshalb (Position 1).' },
      { s: 'Ich war müde, weil bin ich früh ins Bett gegangen.', f: 3, k: 'deshalb', w: 'Verb direkt danach ← deshalb.' }
    ] },
    { id: 'u7', typ: 'mc', titel: 'Was passt?', ar: 'اختر النهاية المنطقية', niveau: 'A2', items: [
      { s: 'Ich habe Kopfschmerzen, deshalb ___', o: ['nehme ich eine Tablette.', 'gehe ich in die Disko.', 'höre ich laute Musik.'], a: 0, w: 'logische Folge.' },
      { s: 'Ich habe Kopfschmerzen, trotzdem ___', o: ['gehe ich zur Arbeit.', 'nehme ich eine Tablette.', 'gehe ich zum Arzt.'], a: 0, w: 'unerwartet.' },
      { s: 'Das Handy ist teuer, trotzdem ___', o: ['kaufe ich es.', 'kaufe ich es nicht.', 'spare ich Geld.'], a: 0, w: 'unerwartet.' },
      { s: 'Das Handy ist teuer, deshalb ___', o: ['kaufe ich es nicht.', 'kaufe ich es sofort.', 'ist es gut.'], a: 0, w: 'logische Folge.' },
      { s: 'Zieh eine Jacke an, sonst ___', o: ['erkältest du dich.', 'ist dir warm.', 'bist du gesund.'], a: 0, w: 'Warnung.' },
      { s: 'Das Restaurant ist billig, außerdem ___', o: ['ist das Essen lecker.', 'ist es teuer.', 'kostet es viel.'], a: 0, w: 'noch ein Vorteil.' },
      { s: 'Zuerst gehen wir zum Markt, danach ___', o: ['kochen wir zusammen.', 'gehen wir zum Markt.', 'waren wir zu Hause.'], a: 0, w: 'Reihenfolge.' },
      { s: 'Wir haben kein Brot mehr, also ___', o: ['gehe ich zum Bäcker.', 'essen wir viel Brot.', 'ist der Kühlschrank voll.'], a: 0, w: 'logische Folge.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Konnektoren (B1)', ar: 'أدوات ربط متقدّمة', niveau: 'B1', items: [
      { s: 'Der Flug wurde gestrichen, ___ mussten wir im Hotel übernachten.', o: ['daher', 'dennoch', 'stattdessen'], a: 0, w: 'Folge ← daher.' },
      { s: 'Er war schwer krank, ___ hat er die Prüfung geschafft.', o: ['dennoch', 'daher', 'also'], a: 0, w: 'Gegensatz ← dennoch.' },
      { s: 'Wir wollten grillen, aber es hat geregnet. ___ haben wir Pizza bestellt.', o: ['Stattdessen', 'Daher', 'Außerdem'], a: 0, w: 'Alternative ← stattdessen.' },
      { s: 'Zuerst gibt es einen Vortrag, ___ können Sie Fragen stellen.', o: ['anschließend', 'dennoch', 'sonst'], a: 0, w: 'Reihenfolge ← anschließend.' },
      { s: 'Die Firma hat wenige Kunden, ___ muss sie sparen.', o: ['folglich', 'dennoch', 'stattdessen'], a: 0, w: 'Folge ← folglich.' },
      { s: 'Das Angebot klingt gut, ___ ist der Preis sehr hoch.', o: ['allerdings', 'deshalb', 'außerdem'], a: 0, w: 'Einschränkung ← allerdings.' },
      { s: 'Ich habe lange gesucht, ___ habe ich eine Wohnung gefunden.', o: ['schließlich', 'sonst', 'stattdessen'], a: 0, w: 'am Ende ← schließlich.' },
      { s: 'Er hat drei Jahre in Berlin gelebt, ___ wohnt er in München.', o: ['inzwischen', 'sonst', 'dennoch'], a: 0, w: 'jetzt ← inzwischen.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Ein schlechter Morgen', ar: 'صباح سيئ', niveau: 'A2', stimme: 'm',
      saetze: [
        'Heute Morgen hat mein Wecker nicht geklingelt, **deshalb** bin ich zu spät aufgestanden.',
        'Ich hatte keine Zeit für das Frühstück, **trotzdem** habe ich schnell einen Tee getrunken.',
        '**Dann** bin ich zur Bushaltestelle gelaufen, aber der Bus war schon weg.',
        'Der nächste Bus kam erst nach zwanzig Minuten, **deswegen** habe ich ein Taxi genommen.',
        'Das Taxi war teuer, **außerdem** gab es viel Verkehr.',
        'Ich bin **trotzdem** nur zehn Minuten zu spät zur Arbeit gekommen.',
        'Mein Chef war zum Glück nicht da, **darum** hat er nichts gemerkt.',
        'Heute Abend stelle ich zwei Wecker, **sonst** passiert das morgen wieder!'
      ],
      fragen: [
        { s: 'Warum ist er zu spät aufgestanden?', o: ['Der Wecker hat nicht geklingelt.', 'Er war krank.', 'Er hat lange gefeiert.'], a: 0, w: 'mein Wecker hat nicht geklingelt.' },
        { s: 'Was hat er getrunken?', o: ['einen Tee', 'einen Kaffee', 'nichts'], a: 0, w: 'trotzdem habe ich schnell einen Tee getrunken.' },
        { s: 'Warum hat er ein Taxi genommen?', o: ['Der nächste Bus kam erst nach zwanzig Minuten.', 'Es hat geregnet.', 'Er hatte viel Gepäck.'], a: 0, w: 'deswegen habe ich ein Taxi genommen.' },
        { s: 'Was macht er heute Abend?', o: ['Er stellt zwei Wecker.', 'Er geht früh ins Bett.', 'Er ruft seinen Chef an.'], a: 0, w: 'Heute Abend stelle ich zwei Wecker.' }
      ] },
    { id: 'h2', titel: 'Koshari kochen', ar: 'طبخ الكشري', niveau: 'A2–B1', stimme: 'w',
      saetze: [
        'Heute koche ich Koshari, denn das ist das Lieblingsessen meiner Familie.',
        '**Zuerst** koche ich den Reis und die braunen Linsen.',
        '**Dann** koche ich die Nudeln in einem anderen Topf.',
        '**Danach** mache ich die Tomatensoße mit Knoblauch und ein bisschen Essig.',
        '**Außerdem** brate ich viele Zwiebeln, bis sie braun und knusprig sind.',
        '**Anschließend** mische ich Reis, Linsen und Nudeln.',
        '**Zum Schluss** kommen die Soße, die Kichererbsen und die Zwiebeln darauf.',
        'Das dauert lange, **trotzdem** koche ich es jede Woche!'
      ],
      fragen: [
        { s: 'Was kocht sie zuerst?', o: ['den Reis und die Linsen', 'die Nudeln', 'die Soße'], a: 0, w: 'Zuerst koche ich den Reis und die braunen Linsen.' },
        { s: 'Was ist in der Soße?', o: ['Tomaten, Knoblauch und Essig', 'Zwiebeln und Reis', 'Linsen und Nudeln'], a: 0, w: 'die Tomatensoße mit Knoblauch und ein bisschen Essig.' },
        { s: 'Was kommt zum Schluss darauf?', o: ['Soße, Kichererbsen und Zwiebeln', 'Reis und Nudeln', 'Käse und Brot'], a: 0, w: 'Zum Schluss kommen die Soße, die Kichererbsen und die Zwiebeln darauf.' },
        { s: 'Wie oft kocht sie Koshari?', o: ['jede Woche', 'jeden Tag', 'einmal im Monat'], a: 0, w: 'trotzdem koche ich es jede Woche.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich habe Hunger, ___ esse ich ein Brot.', o: ['deshalb', 'trotzdem', 'sonst'], a: 0, w: 'Folge.' },
    { typ: 'mc', s: 'Er ist müde, ___ arbeitet er weiter.', o: ['trotzdem', 'deshalb', 'außerdem'], a: 0, w: 'Gegensatz.' },
    { typ: 'mc', s: 'Nimm deinen Schlüssel mit, ___ kommst du nicht in die Wohnung.', o: ['sonst', 'deshalb', 'dann'], a: 0, w: 'Warnung.' },
    { typ: 'mc', s: 'Zuerst wasche ich das Gemüse, ___ schneide ich es.', o: ['dann', 'sonst', 'trotzdem'], a: 0, w: 'Reihenfolge.' },
    { typ: 'mc', s: 'Das Hotel liegt zentral, ___ hat es einen Pool.', o: ['außerdem', 'trotzdem', 'sonst'], a: 0, w: 'Zusatz.' },
    { typ: 'mc', s: 'Es ist spät, deshalb ___', o: ['gehe ich nach Hause.', 'ich gehe nach Hause.', 'ich nach Hause gehe.'], a: 0, w: 'deshalb + Verb + Subjekt.' },
    { typ: 'mc', s: 'Sie hat Fieber, trotzdem ___', o: ['geht sie zur Arbeit.', 'sie geht zur Arbeit.', 'sie zur Arbeit geht.'], a: 0, w: 'trotzdem + Verb + Subjekt.' },
    { typ: 'mc', s: 'Ich komme heute nicht, ___ ich bin krank.', o: ['denn', 'deshalb', 'trotzdem'], a: 0, w: 'Subjekt + Verb ← denn (Position 0).' },
    { typ: 'mc', s: 'Ich bin krank, ___ komme ich heute nicht.', o: ['deshalb', 'denn', 'weil'], a: 0, w: 'Verb + Subjekt ← deshalb.' },
    { typ: 'mc', s: 'Wir müssen uns beeilen. Der Film beginnt ___ ohne uns.', o: ['sonst', 'deshalb', 'außerdem'], a: 0, w: 'Warnung ← sonst.' },
    { typ: 'mc', s: 'Er hat viel gelernt. ___ hat er die Prüfung nicht bestanden.', o: ['Trotzdem', 'Deshalb', 'Außerdem'], a: 0, w: 'Gegensatz.' },
    { typ: 'mc', s: 'Der Zug fiel aus. ___ sind wir mit dem Bus gefahren.', o: ['Stattdessen', 'Dennoch', 'Sonst'], a: 0, w: 'Alternative (B1).' },
    { typ: 'luecke', s: 'Es regnet, ___ nehme ich einen Schirm mit.', a: ['deshalb', 'deswegen', 'darum', 'daher', 'also'], w: 'Folge.' },
    { typ: 'luecke', s: 'Es regnet, ___ gehe ich ohne Schirm raus.', a: ['trotzdem', 'dennoch'], w: 'Gegensatz.' },
    { typ: 'luecke', s: 'Zuerst frühstücke ich, ___ gehe ich zur Arbeit.', a: ['dann', 'danach', 'anschließend'], w: 'Reihenfolge.' },
    { typ: 'luecke', s: 'Schreib es auf, ___ vergisst du es.', a: ['sonst'], w: 'Warnung.' },
    { typ: 'luecke', s: 'Die Wohnung ist hell, ___ hat sie einen Balkon.', a: ['außerdem', 'zudem'], w: 'Zusatz.' },
    { typ: 'luecke', s: 'Ich bin müde. Ich gehe ___ früh ins Bett.', a: ['deshalb', 'deswegen', 'darum', 'daher', 'also'], w: 'Folge.' },
    { typ: 'luecke', s: 'Das Essen war kalt. Er hat es ___ gegessen.', a: ['trotzdem', 'dennoch'], w: 'Gegensatz.' },
    { typ: 'luecke', s: 'Ich arbeite heute bis 18 Uhr, ___ gehe ich einkaufen.', a: ['dann', 'danach', 'anschließend'], w: 'Reihenfolge.' }
  ]
};
