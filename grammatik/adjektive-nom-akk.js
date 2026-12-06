/* Grammatiktrainer – Modul Adjektive: Nominativ und Akkusativ (A2, Einheit 36)
   prädikativ/attributiv, nach der-Wörtern, nach ein-Wörtern, ohne Artikel, Sonderformen, mehrere Adjektive */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['adjektive-nom-akk'] = {
  id: 'adjektive-nom-akk', titel: 'Adjektive: Nominativ und Akkusativ', ar: 'نهايات الصفات في Nominativ و Akkusativ', niveau: 'A2–B1',
  intro: 'إذا جاءت الصفة بعد الفعل sein فهي بدون نهاية: Der Tisch ist neu. أما إذا جاءت قبل الاسم فتأخذ نهاية: der neue Tisch، ein neuer Tisch. والنهاية تعتمد على الأداة قبلها، وعلى جنس الاسم، وعلى الحالة. ستتعلّم هنا النهايات في Nominativ و Akkusativ مع الأداة المعرّفة والنكرة وبدون أداة.',
  tabVerben: ['🎨', 'الصفات'],
  tabPraep: ['🏷️', 'الأدوات قبل الصفة'],
  verbenTitel: 'Wichtige Adjektive und ihr Gegenteil',
  verbenAr: 'أهم الصفات وعكسها حسب المستوى',
  verbenText: 'في العمود الثالث عكس الصفة.',
  verbenSuche: 'Adjektiv suchen … · ابحث عن صفة',
  praepTitel: 'Welche Wörter stehen vor dem Adjektiv?',
  praepAr: 'الكلمات التي تأتي قبل الصفة ونوع النهاية',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. الصفات بخط عريض. انتبه إلى النهايات. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Die Endungen im Überblick', ar: 'النهايات في جدول واحد', svg: 'adj-na',
      text: 'في السطر العلوي من كل خانة النهاية بعد der، die، das، وفي السطر السفلي النهاية بعد ein. وفي الجمع لا توجد ein، لذلك ترى neue بدون أداة. لاحظ: في Akkusativ يتغيّر المذكر فقط، ويأخذ en.',
      bsp: [['[m:Der neue] Tisch ist schön. – Ich kaufe [m:den neuen] Tisch.', 'الطاولة الجديدة جميلة. – أشتري الطاولة الجديدة.'],
            ['Das ist [m:ein neuer] Tisch. – Ich kaufe [m:einen neuen] Tisch.', 'هذه طاولة جديدة. – أشتري طاولة جديدة.'],
            ['Das ist [n:ein neues] Sofa. – Ich kaufe [n:ein neues] Sofa.', 'هذه كنبة جديدة. – أشتري كنبة جديدة.']] },
    { titel: 'Mit oder ohne Endung?', ar: 'بنهاية أم بدونها؟', svg: '',
      text: 'إذا جاءت الصفة بعد sein أو werden أو bleiben فلا تأخذ نهاية أبدًا. وإذا جاءت بين الأداة والاسم فتأخذ نهاية دائمًا.',
      bsp: [['Die Wohnung ist **groß**.', 'الشقة كبيرة.'],
            ['Das ist [f:eine große] Wohnung.', 'هذه شقة كبيرة.'],
            ['Wir suchen [f:eine große] Wohnung.', 'نبحث عن شقة كبيرة.']] },
    { titel: 'Nach der, die, das', ar: 'بعد الأداة المعرّفة: e أو en', svg: '',
      text: 'بعد der، die، das (وكذلك dieser، jeder، welcher) تأخذ الصفة في Nominativ النهاية e. وفي Akkusativ: المذكر en، والمؤنث والمحايد e. وفي الجمع دائمًا en.',
      bsp: [['[m:Der alte] Mann – [f:die alte] Frau – [n:das alte] Haus', 'الرجل العجوز – المرأة العجوز – البيت القديم'],
            ['Ich kenne [m:den alten] Mann.', 'أعرف الرجل العجوز.'],
            ['[p:Die alten] Häuser sind schön.', 'البيوت القديمة جميلة.']] },
    { titel: 'Nach ein, kein, mein', ar: 'بعد الأداة النكرة وأدوات الملكية', svg: '',
      text: 'بعد ein لا نعرف الجنس من الأداة، لذلك تُظهر الصفة الجنس: er للمذكر، e للمؤنث، es للمحايد. وفي الجمع بعد keine و meine تأخذ الصفة en.',
      bsp: [['[m:ein großer] Hund – [f:eine große] Katze – [n:ein großes] Pferd', 'كلب كبير – قطة كبيرة – حصان كبير'],
            ['Ich habe [m:keinen großen] Hund.', 'ليس عندي كلب كبير.'],
            ['Das sind [p:meine neuen] Schuhe.', 'هذا حذائي الجديد.']] },
    { titel: 'Ohne Artikel', ar: 'بدون أداة', svg: '',
      text: 'إذا لم توجد أداة، تأخذ الصفة نهاية الأداة المعرّفة: er (der)، e (die)، es (das)، e (die في الجمع). وفي Akkusativ المذكر en. وهذا كثير مع الطعام والشراب والإعلانات.',
      bsp: [['Ich trinke gern [m:frischen] Kaffee.', 'أحب شرب القهوة الطازجة.'],
            ['[f:Frische] Milch ist gesund.', 'الحليب الطازج صحي.'],
            ['Wir verkaufen [p:gebrauchte] Möbel.', 'نبيع أثاثًا مستعملًا.']] },
    { titel: 'Akkusativ: nur maskulin', ar: 'في Akkusativ يتغيّر المذكر فقط', svg: '',
      text: 'القاعدة السهلة: إذا لم يكن الاسم مذكرًا، فنهاية الصفة في Akkusativ مثل Nominativ. ومع المذكر نستخدم دائمًا en: den neuen، einen neuen، neuen. أما في Dativ و Genitiv (B1) فالنهاية غالبًا en، وستتعلّمها في الدرس التالي.',
      bsp: [['Ich suche [m:einen günstigen] Kühlschrank.', 'أبحث عن ثلاجة رخيصة.'],
            ['Ich suche [f:eine günstige] Waschmaschine.', 'أبحث عن غسالة رخيصة.'],
            ['Ich suche [n:ein günstiges] Fahrrad.', 'أبحث عن دراجة رخيصة.']] },
    { titel: 'Besondere Adjektive', ar: 'صفات خاصة', svg: '',
      text: 'بعض الصفات تفقد حرف e عند إضافة نهاية: teuer → teure، dunkel → dunkle، sauer → saure. والصفة hoch تصبح hohe. وبعض الألوان مثل lila، rosa، orange لا تأخذ نهاية في اللغة الرسمية.',
      bsp: [['Das ist eine **teure** Tasche.', 'هذه حقيبة غالية.'],
            ['Er trägt einen **dunklen** Anzug.', 'هو يرتدي بدلة داكنة.'],
            ['Sie hat ein **lila** Kleid.', 'عندها فستان بنفسجي.']] },
    { titel: 'Mehrere Adjektive (B1)', ar: 'أكثر من صفة', svg: '',
      text: 'إذا جاءت عدّة صفات قبل الاسم، تأخذ كلها نفس النهاية، ونفصل بينها بفاصلة. وفي إعلانات الشقق والعمل نستخدم كثيرًا صفات بدون أداة.',
      bsp: [['Wir haben einen **großen, schönen** Garten.', 'عندنا حديقة كبيرة وجميلة.'],
            ['Vermiete **helle, ruhige** 3-Zimmer-Wohnung.', 'أؤجّر شقة من 3 غرف مضيئة وهادئة.'],
            ['Wir suchen **freundliche, zuverlässige** Mitarbeiter.', 'نبحث عن موظفين لطفاء يمكن الاعتماد عليهم.']] }
  ],

  tabellen: [
    { titel: 'Nach dem bestimmten Artikel', ar: 'بعد der، die، das',
      kopf: ['', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nominativ', '[m:der] alt**e** Tisch', '[f:die] alt**e** Lampe', '[n:das] alt**e** Bett', '[p:die] alt**en** Stühle'], ['Akkusativ', '[m:den] alt**en** Tisch', '[f:die] alt**e** Lampe', '[n:das] alt**e** Bett', '[p:die] alt**en** Stühle']],
      hinweis: 'وكذلك بعد dieser، jeder، welcher، mancher، alle.' },
    { titel: 'Nach dem unbestimmten Artikel', ar: 'بعد ein، kein، mein',
      kopf: ['', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nominativ', '[m:ein] alt**er** Tisch', '[f:eine] alt**e** Lampe', '[n:ein] alt**es** Bett', '[p:keine] alt**en** Stühle'], ['Akkusativ', '[m:einen] alt**en** Tisch', '[f:eine] alt**e** Lampe', '[n:ein] alt**es** Bett', '[p:keine] alt**en** Stühle']],
      hinweis: 'وكذلك بعد mein، dein، sein، ihr، unser، euer، Ihr.' },
    { titel: 'Ohne Artikel', ar: 'بدون أداة',
      kopf: ['', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nominativ', 'heiß**er** Tee', 'kalt**e** Milch', 'frisch**es** Brot', 'neu**e** Stühle'], ['Akkusativ', 'heiß**en** Tee', 'kalt**e** Milch', 'frisch**es** Brot', 'neu**e** Stühle']],
      hinweis: 'وكذلك بعد الأعداد و viele، einige، wenige: zwei neue Stühle، viele nette Leute.' },
    { titel: 'Sonderformen', ar: 'صيغ خاصة',
      kopf: ['Adjektiv', 'mit Endung', 'Beispiel'],
      zeilen: [['teuer', 'teur-', 'eine teure Uhr'], ['dunkel', 'dunkl-', 'ein dunkles Zimmer'], ['sauer', 'saur-', 'saure Gurken'], ['hoch', 'hoh-', 'ein hoher Berg'], ['lila, rosa, orange, prima', 'ohne Endung', 'ein rosa Pullover'], ['Städte + -er', 'ohne Endung', 'der Kölner Dom, die Berliner Mauer']] }
  ],

  // [Adjektiv, Arabisch, Gegenteil, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['groß', 'كبير', 'klein', 'Wir haben eine **große** Familie.', 'عندنا عائلة كبيرة.'],
      ['neu', 'جديد', 'alt', 'Ich habe ein **neues** Handy.', 'عندي هاتف جديد.'],
      ['jung', 'شاب / صغير السن', 'alt', 'Er ist ein **junger** Mann.', 'هو رجل شاب.'],
      ['schön', 'جميل', 'hässlich', 'Das ist eine **schöne** Stadt.', 'هذه مدينة جميلة.'],
      ['gut', 'جيد', 'schlecht', 'Ich suche einen **guten** Arzt.', 'أبحث عن طبيب جيد.'],
      ['teuer', 'غالٍ', 'billig', 'Das ist ein **teures** Restaurant.', 'هذا مطعم غالٍ.'],
      ['lang', 'طويل', 'kurz', 'Sie hat **lange** Haare.', 'عندها شعر طويل.'],
      ['warm', 'دافئ', 'kalt', 'Ich brauche eine **warme** Jacke.', 'أحتاج جاكيتًا دافئًا.'],
      ['hell', 'مضيء / فاتح', 'dunkel', 'Wir suchen eine **helle** Wohnung.', 'نبحث عن شقة مضيئة.'],
      ['schnell', 'سريع', 'langsam', 'Er hat ein **schnelles** Auto.', 'عنده سيارة سريعة.'],
      ['laut', 'عالٍ / مزعج', 'leise', 'Das ist eine **laute** Straße.', 'هذا شارع مزعج.'],
      ['schwer', 'ثقيل / صعب', 'leicht', 'Das war eine **schwere** Prüfung.', 'كان امتحانًا صعبًا.'],
      ['voll', 'ممتلئ', 'leer', 'Der Bus ist **voll**.', 'الباص ممتلئ.'],
      ['nett', 'لطيف', 'unfreundlich', 'Wir haben **nette** Nachbarn.', 'عندنا جيران لطفاء.'],
      ['rot / blau / grün', 'أحمر / أزرق / أخضر', '–', 'Ich mag den **roten** Pullover.', 'يعجبني البلوفر الأحمر.'],
      ['weiß / schwarz', 'أبيض / أسود', '–', 'Sie trägt eine **schwarze** Hose.', 'هي ترتدي بنطلونًا أسود.']
    ],
    a2: [
      ['bequem', 'مريح', 'unbequem', 'Das ist ein **bequemes** Sofa.', 'هذه كنبة مريحة.'],
      ['gemütlich', 'دافئ ومريح (جو)', 'ungemütlich', 'Wir haben ein **gemütliches** Wohnzimmer.', 'عندنا غرفة معيشة مريحة.'],
      ['modern', 'حديث', 'altmodisch', 'Sie hat eine **moderne** Küche.', 'عندها مطبخ حديث.'],
      ['sauber', 'نظيف', 'schmutzig', 'Ich brauche ein **sauberes** Handtuch.', 'أحتاج منشفة نظيفة.'],
      ['frisch', 'طازج', 'alt', 'Ich kaufe **frisches** Obst.', 'أشتري فاكهة طازجة.'],
      ['gesund', 'صحي', 'ungesund', 'Das ist ein **gesundes** Essen.', 'هذا طعام صحي.'],
      ['scharf', 'حارّ', 'mild', 'Ich esse gern **scharfes** Essen.', 'أحب الطعام الحارّ.'],
      ['ruhig', 'هادئ', 'laut', 'Wir wohnen in einer **ruhigen** Gegend.', 'نسكن في منطقة هادئة.'],
      ['eng', 'ضيّق', 'weit', 'Die Hose ist zu **eng**.', 'البنطلون ضيّق جدًا.'],
      ['dick', 'سميك / بدين', 'dünn', 'Ich lese ein **dickes** Buch.', 'أقرأ كتابًا سميكًا.'],
      ['hoch', 'عالٍ', 'niedrig', 'Das ist ein **hohes** Haus.', 'هذا بيت عالٍ.'],
      ['breit', 'عريض', 'schmal', 'Es gibt einen **breiten** Fluss.', 'يوجد نهر عريض.'],
      ['praktisch', 'عملي', 'unpraktisch', 'Das ist eine **praktische** Tasche.', 'هذه حقيبة عملية.'],
      ['freundlich', 'ودود', 'unfreundlich', 'Ein **freundlicher** Mann hat mir geholfen.', 'ساعدني رجل ودود.'],
      ['interessant', 'مثير للاهتمام', 'langweilig', 'Ich habe einen **interessanten** Film gesehen.', 'شاهدت فيلمًا مثيرًا للاهتمام.'],
      ['dunkel', 'مظلم / داكن', 'hell', 'Er trägt einen **dunklen** Mantel.', 'يرتدي معطفًا داكنًا.']
    ],
    b1: [
      ['zuverlässig', 'يُعتمد عليه', 'unzuverlässig', 'Wir suchen einen **zuverlässigen** Fahrer.', 'نبحث عن سائق يُعتمد عليه.'],
      ['geduldig', 'صبور', 'ungeduldig', 'Sie ist eine **geduldige** Lehrerin.', 'هي مدرّسة صبورة.'],
      ['ehrlich', 'صادق', 'unehrlich', 'Ich mag **ehrliche** Menschen.', 'أحب الناس الصادقين.'],
      ['ordentlich', 'مرتّب', 'unordentlich', 'Er hat ein **ordentliches** Zimmer.', 'عنده غرفة مرتّبة.'],
      ['selbstständig', 'مستقل', 'unselbstständig', 'Wir suchen eine **selbstständige** Mitarbeiterin.', 'نبحث عن موظفة مستقلة.'],
      ['umweltfreundlich', 'صديق للبيئة', 'umweltschädlich', 'Das ist ein **umweltfreundliches** Auto.', 'هذه سيارة صديقة للبيئة.'],
      ['preiswert', 'مناسب السعر', 'überteuert', 'Ich suche ein **preiswertes** Hotel.', 'أبحث عن فندق مناسب السعر.'],
      ['gebraucht', 'مستعمل', 'neu', 'Er kauft ein **gebrauchtes** Fahrrad.', 'يشتري دراجة مستعملة.'],
      ['möbliert', 'مفروش', 'unmöbliert', 'Wir vermieten ein **möbliertes** Zimmer.', 'نؤجّر غرفة مفروشة.'],
      ['zentral', 'في وسط المدينة', 'abgelegen', 'Das ist eine **zentrale** Lage.', 'هذا موقع في وسط المدينة.'],
      ['ausgezeichnet', 'ممتاز', 'miserabel', 'Sie hat ein **ausgezeichnetes** Zeugnis.', 'عندها شهادة ممتازة.'],
      ['flexibel', 'مرن', 'unflexibel', 'Wir bieten **flexible** Arbeitszeiten.', 'نقدّم ساعات عمل مرنة.'],
      ['hilfsbereit', 'مستعد للمساعدة', 'egoistisch', 'Er ist ein **hilfsbereiter** Kollege.', 'هو زميل مستعد للمساعدة.'],
      ['kreativ', 'مبدع', 'einfallslos', 'Wir suchen eine **kreative** Designerin.', 'نبحث عن مصمّمة مبدعة.'],
      ['erfahren', 'خبير', 'unerfahren', 'Ein **erfahrener** Arzt hat mich untersucht.', 'فحصني طبيب خبير.'],
      ['höflich', 'مهذّب', 'unhöflich', 'Das war eine **höfliche** Antwort.', 'كان ردًا مهذّبًا.']
    ]
  },

  // [Wort, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['der, die, das', 'أداة التعريف', '**der** neue Chef, **die** neue Chefin', 'المدير الجديد، المديرة الجديدة', '', 'e / en'],
    ['dieser, diese, dieses', 'هذا / هذه', '**dieser** schöne Tag', 'هذا اليوم الجميل', '', 'e / en'],
    ['jeder, jede, jedes', 'كل', '**jedes** kleine Kind', 'كل طفل صغير', '', 'e / en'],
    ['welcher, welche, welches', 'أيّ', '**Welchen** neuen Film hast du gesehen?', 'أيّ فيلم جديد شاهدت؟', '', 'e / en'],
    ['alle (Plural)', 'كل (جمع)', '**alle** neuen Studenten', 'كل الطلاب الجدد', '', 'en'],
    ['ein, eine', 'أداة النكرة', '**ein** neuer Chef, **ein** neues Büro', 'مدير جديد، مكتب جديد', '', 'er / e / es'],
    ['kein, keine', 'لا (نفي)', '**kein** großes Problem, **keine** großen Probleme', 'ليست مشكلة كبيرة، ليست مشاكل كبيرة', '', 'Plural: en'],
    ['mein, dein, sein, ihr …', 'أدوات الملكية', '**mein** alter Freund, **meine** alten Freunde', 'صديقي القديم، أصدقائي القدامى', '', 'Plural: en'],
    ['ohne Artikel', 'بدون أداة', 'kalt**es** Wasser, frisch**er** Saft', 'ماء بارد، عصير طازج', '', 'مثل نهاية der / die / das'],
    ['Zahlen (zwei, drei …)', 'الأعداد', '**zwei** kleine Kinder', 'طفلان صغيران', '', 'مثل بدون أداة'],
    ['viele, einige, wenige', 'كثير، بعض، قليل', '**viele** nette Leute', 'أناس لطفاء كثيرون', '', 'مثل بدون أداة'],
    ['etwas, mehr, wenig + Nomen (Sg.)', 'شيء من، أكثر', '**etwas** frisches Brot', 'شيء من الخبز الطازج', '', 'مثل بدون أداة']
  ],
  praepHinweis: 'ثلاث مجموعات: بعد der-Wörter ← e أو en. بعد ein-Wörter ← تُظهر الصفة الجنس. بدون أداة ← الصفة تأخذ نهاية der أو die أو das.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Nach der, die, das', ar: 'اختر النهاية بعد الأداة المعرّفة', niveau: 'A2', items: [
      { s: 'Der klein___ Junge spielt im Garten.', o: ['e', 'en', 'er'], a: 0, w: 'Nominativ ← e.' },
      { s: 'Ich sehe den klein___ Jungen.', o: ['en', 'e', 'er'], a: 0, w: 'Akkusativ maskulin ← en.' },
      { s: 'Die neu___ Lehrerin ist nett.', o: ['e', 'en', 'es'], a: 0, w: 'feminin ← e.' },
      { s: 'Ich mag das rot___ Auto.', o: ['e', 'es', 'en'], a: 0, w: 'neutral nach das ← e.' },
      { s: 'Die alt___ Häuser sind schön.', o: ['en', 'e', 'er'], a: 0, w: 'Plural ← en.' },
      { s: 'Wir nehmen diesen schwarz___ Tisch.', o: ['en', 'e', 'er'], a: 0, w: 'Akkusativ maskulin ← en.' },
      { s: 'Welche grün___ Jacke gefällt dir?', o: ['e', 'en', 'es'], a: 0, w: 'feminin ← e.' },
      { s: 'Ich kaufe die billig___ Schuhe.', o: ['en', 'e', 'es'], a: 0, w: 'Plural ← en.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Nach ein, kein, mein', ar: 'اكتب نهاية الصفة', niveau: 'A2', items: [
      { s: 'Das ist ein gut___ Film.', a: ['er'], w: 'maskulin Nominativ ← er.' },
      { s: 'Ich habe einen gut___ Film gesehen.', a: ['en'], w: 'maskulin Akkusativ ← en.' },
      { s: 'Sie hat eine schön___ Stimme.', a: ['e'], w: 'feminin ← e.' },
      { s: 'Wir haben ein groß___ Problem.', a: ['es'], w: 'neutral ← es.' },
      { s: 'Das sind meine neu___ Kollegen.', a: ['en'], w: 'Plural nach meine ← en.' },
      { s: 'Ich habe keinen warm___ Mantel.', a: ['en'], w: 'maskulin Akkusativ ← en.' },
      { s: 'Mein alt___ Laptop ist kaputt.', a: ['er'], w: 'maskulin Nominativ nach mein ← er.' },
      { s: 'Er sucht ein billig___ Zimmer.', a: ['es'], w: 'neutral ← es.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: '-e oder -en?', ar: 'صنّف: هل النهاية e أم en؟', niveau: 'A2',
      gruppen: ['-e', '-en'], items: [
      { s: '*der jung___* Mann', a: 0, w: 'Nominativ ← e.' },
      { s: 'Ich kenne *den jung___* Mann.', a: 1, w: 'Akkusativ maskulin ← en.' },
      { s: '*die jung___* Frau', a: 0, w: 'feminin ← e.' },
      { s: 'Ich kenne *die jung___* Frau.', a: 0, w: 'feminin Akkusativ ← e.' },
      { s: '*die jung___* Leute', a: 1, w: 'Plural ← en.' },
      { s: '*das jung___* Mädchen', a: 0, w: 'neutral ← e.' },
      { s: 'Ich sehe *das jung___* Mädchen.', a: 0, w: 'neutral Akkusativ ← e.' },
      { s: 'Ich habe *keine jung___* Geschwister.', a: 1, w: 'Plural nach keine ← en.' },
      { s: 'Wir besuchen *diesen jung___* Künstler.', a: 1, w: 'Akkusativ maskulin ← en.' },
      { s: '*Jede jung___* Familie braucht Hilfe.', a: 0, w: 'feminin ← e.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'Ohne Artikel', ar: 'اختر النهاية بدون أداة', niveau: 'A2', items: [
      { s: 'Ich trinke gern heiß___ Tee.', o: ['en', 'er', 'es'], a: 0, w: 'Akkusativ maskulin ← en.' },
      { s: 'Heiß___ Tee ist gut gegen Erkältung.', o: ['er', 'en', 'e'], a: 0, w: 'Nominativ maskulin ← er.' },
      { s: 'Ich kaufe frisch___ Brot.', o: ['es', 'e', 'en'], a: 0, w: 'neutral ← es.' },
      { s: 'Kalt___ Milch schmeckt mir nicht.', o: ['e', 'er', 'es'], a: 0, w: 'feminin ← e.' },
      { s: 'Wir haben nett___ Nachbarn.', o: ['e', 'en', 'er'], a: 0, w: 'Plural ohne Artikel ← e.' },
      { s: 'Zwei klein___ Kinder spielen draußen.', o: ['e', 'en', 'es'], a: 0, w: 'Zahl ← e.' },
      { s: 'Sie hat lang___ Haare.', o: ['e', 'en', 'es'], a: 0, w: 'Plural ← e.' },
      { s: 'Ich esse gern scharf___ Essen.', o: ['es', 'e', 'en'], a: 0, w: 'neutral ← es.' }
    ] },
    { id: 'u5', typ: 'luecke', titel: 'Besondere Adjektive', ar: 'اكتب الصفة بالشكل الصحيح', niveau: 'A2', items: [
      { s: 'Das ist eine ___ Uhr. (teuer)', a: ['teure'], w: 'teuer ← teure.' },
      { s: 'Er hat einen ___ Bart. (dunkel)', a: ['dunklen'], w: 'dunkel ← dunklen.' },
      { s: 'Wir sehen einen ___ Turm. (hoch)', a: ['hohen'], w: 'hoch ← hohen.' },
      { s: 'Ich mag ___ Gurken. (sauer)', a: ['saure'], w: 'sauer ← saure.' },
      { s: 'Sie trägt ein ___ Kleid. (rosa)', a: ['rosa'], w: 'rosa ← بدون نهاية.' },
      { s: 'Das ist ein ___ Restaurant. (teuer)', a: ['teures'], w: 'teuer ← teures.' },
      { s: 'Hier steht ein ___ Baum. (hoch)', a: ['hoher'], w: 'hoch ← hoher.' },
      { s: 'Wir besuchen das ___ Tor. (Brandenburg)', a: ['Brandenburger'], w: 'اسم مدينة + er ← بدون نهاية أخرى.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A2', items: [
      { s: 'Ich habe einen neue Laptop gekauft.', f: 3, k: 'neuen', w: 'Akkusativ maskulin ← neuen.' },
      { s: 'Das ist ein schöne Haus mit Garten.', f: 3, k: 'schönes', w: 'neutral nach ein ← es.' },
      { s: 'Das Zimmer ist kleines und dunkel.', f: 3, k: 'klein', w: 'بعد sein ← بدون نهاية.' },
      { s: 'Sie trägt heute ein rotes Kleid und eine schwarzer Jacke.', f: 8, k: 'schwarze', w: 'feminin ← e.' },
      { s: 'Ich trinke gern kalten Wasser im Sommer.', f: 3, k: 'kaltes', w: 'neutral ohne Artikel ← es.' },
      { s: 'Das ist eine teuere Tasche aus Italien.', f: 3, k: 'teure', w: 'teuer ← teure.' },
      { s: 'Wir haben keine neue Möbel in der Wohnung.', f: 3, k: 'neuen', w: 'Plural nach keine ← en.' },
      { s: 'Ich mag den grüne Pullover sehr.', f: 3, k: 'grünen', w: 'Akkusativ maskulin ← en.' }
    ] },
    { id: 'u7', typ: 'mc', titel: 'Mit oder ohne Endung?', ar: 'اختر الشكل الصحيح', niveau: 'A2', items: [
      { s: 'Das Wetter ist heute ___.', o: ['schön', 'schönes', 'schöne'], a: 0, w: 'بعد sein ← بدون نهاية.' },
      { s: 'Heute ist ___ Wetter.', o: ['schönes', 'schön', 'schöner'], a: 0, w: 'قبل الاسم ← نهاية.' },
      { s: 'Mein Sohn wird bald ___.', o: ['groß', 'großer', 'große'], a: 0, w: 'بعد werden ← بدون نهاية.' },
      { s: 'Ich habe einen ___ Sohn.', o: ['großen', 'groß', 'großer'], a: 0, w: 'Akkusativ maskulin.' },
      { s: 'Die Suppe ist zu ___.', o: ['salzig', 'salzige', 'salziges'], a: 0, w: 'بعد sein.' },
      { s: 'Das ist eine ___ Suppe.', o: ['salzige', 'salzig', 'salziger'], a: 0, w: 'feminin ← e.' },
      { s: 'Die Kinder sind ___.', o: ['müde', 'müden', 'müder'], a: 0, w: 'بعد sein.' },
      { s: 'Die ___ Kinder schlafen.', o: ['müden', 'müde', 'müder'], a: 0, w: 'Plural nach die ← en.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Anzeigen lesen (B1)', ar: 'قراءة الإعلانات', niveau: 'B1', items: [
      { s: 'Vermiete ___ 2-Zimmer-Wohnung in zentraler Lage.', o: ['schöne', 'schöner', 'schönen'], a: 0, w: 'feminin ohne Artikel ← e.' },
      { s: 'Verkaufe ___ Kinderwagen, fast neu.', o: ['gebrauchten', 'gebrauchter', 'gebrauchtes'], a: 0, w: 'Akkusativ maskulin ← en.' },
      { s: 'Wir suchen ___ Mitarbeiter für unser Team.', o: ['freundliche', 'freundlichen', 'freundlicher'], a: 0, w: 'Plural ohne Artikel ← e.' },
      { s: 'Suche ___ Zimmer, max. 400 Euro.', o: ['möbliertes', 'möblierte', 'möblierter'], a: 0, w: 'neutral ← es.' },
      { s: 'Wir haben einen großen, ___ Balkon.', o: ['sonnigen', 'sonniger', 'sonnig'], a: 0, w: 'نفس النهاية ← en.' },
      { s: 'Biete ___ Arbeitszeiten und gutes Gehalt.', o: ['flexible', 'flexiblen', 'flexibles'], a: 0, w: 'Plural ← e.' },
      { s: 'Verkaufe ___ Sofa, nur 50 Euro.', o: ['bequemes', 'bequeme', 'bequemen'], a: 0, w: 'neutral ohne Artikel ← es.' },
      { s: 'Das ist ___ großes Problem.', o: ['kein', 'keine', 'keinen'], a: 0, w: 'neutral ← kein.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Unsere neue Wohnung', ar: 'شقتنا الجديدة', niveau: 'A2', stimme: 'w',
      saetze: [
        'Endlich haben wir eine **neue** Wohnung gefunden!',
        'Sie hat ein **großes** Wohnzimmer und eine **moderne** Küche.',
        'Das Schlafzimmer ist **klein**, aber sehr **hell**.',
        'Die Kinder haben ein **eigenes** Zimmer mit einem **schönen** Blick auf den Park.',
        'Wir brauchen noch einen **neuen** Kühlschrank, denn der **alte** Kühlschrank ist kaputt.',
        'Für das Wohnzimmer kaufen wir ein **bequemes** Sofa und einen **runden** Tisch.',
        'Die Nachbarn sind **nett**, und neben uns wohnt eine **ägyptische** Familie.',
        'Nur die Miete ist ein bisschen **teuer**.'
      ],
      fragen: [
        { s: 'Wie ist die Küche?', o: ['modern', 'alt', 'klein'], a: 0, w: 'eine moderne Küche.' },
        { s: 'Wie ist das Schlafzimmer?', o: ['klein, aber hell', 'groß und dunkel', 'modern'], a: 0, w: 'Das Schlafzimmer ist klein, aber sehr hell.' },
        { s: 'Was brauchen sie noch?', o: ['einen neuen Kühlschrank', 'ein neues Bett', 'eine neue Küche'], a: 0, w: 'Wir brauchen noch einen neuen Kühlschrank.' },
        { s: 'Was ist das Problem?', o: ['Die Miete ist teuer.', 'Die Straße ist laut.', 'Die Nachbarn sind unfreundlich.'], a: 0, w: 'Nur die Miete ist ein bisschen teuer.' }
      ] },
    { id: 'h2', titel: 'Auf dem Flohmarkt', ar: 'في سوق الأشياء المستعملة', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        'Jeden Samstag gehe ich auf den **großen** Flohmarkt am Maschsee.',
        'Dort findet man **alte** Bücher, **gebrauchte** Kleidung und **schönes** Geschirr.',
        'Letzte Woche habe ich einen **warmen** Wintermantel für nur zehn Euro gekauft.',
        'Meine Frau wollte eine **kleine** Lampe für das Kinderzimmer.',
        'Eine **freundliche** Verkäuferin hatte eine **gelbe** Lampe in Form eines Mondes.',
        'Die Lampe war **perfekt**, aber leider **kaputt**.',
        'Am Ende haben wir ein **buntes** Bilderbuch und einen **lila** Teddy gekauft.',
        'Unsere Tochter liebt den **neuen** Teddy!'
      ],
      fragen: [
        { s: 'Wo ist der Flohmarkt?', o: ['am Maschsee', 'am Bahnhof', 'im Park'], a: 0, w: 'auf den großen Flohmarkt am Maschsee.' },
        { s: 'Wie viel hat der Wintermantel gekostet?', o: ['zehn Euro', 'zwanzig Euro', 'fünf Euro'], a: 0, w: 'für nur zehn Euro.' },
        { s: 'Warum haben sie die Lampe nicht gekauft?', o: ['Sie war kaputt.', 'Sie war zu teuer.', 'Sie war zu groß.'], a: 0, w: 'aber leider kaputt.' },
        { s: 'Welche Farbe hat der Teddy?', o: ['lila', 'gelb', 'bunt'], a: 0, w: 'einen lila Teddy.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Der neu___ Kollege kommt aus Syrien.', o: ['e', 'er', 'en'], a: 0, w: 'Nominativ nach der ← e.' },
    { typ: 'mc', s: 'Ich habe einen neu___ Kollegen.', o: ['en', 'er', 'e'], a: 0, w: 'Akkusativ maskulin ← en.' },
    { typ: 'mc', s: 'Das ist ein neu___ Auto.', o: ['es', 'e', 'er'], a: 0, w: 'neutral nach ein ← es.' },
    { typ: 'mc', s: 'Die neu___ Schuhe sind bequem.', o: ['en', 'e', 'er'], a: 0, w: 'Plural nach die ← en.' },
    { typ: 'mc', s: 'Ich brauche eine neu___ Brille.', o: ['e', 'en', 'es'], a: 0, w: 'feminin ← e.' },
    { typ: 'mc', s: 'Er trinkt gern schwarz___ Kaffee.', o: ['en', 'er', 'es'], a: 0, w: 'ohne Artikel Akkusativ maskulin ← en.' },
    { typ: 'mc', s: 'Das ist mein alt___ Freund Omar.', o: ['er', 'e', 'en'], a: 0, w: 'maskulin nach mein ← er.' },
    { typ: 'mc', s: 'Wir haben keine klein___ Kinder.', o: ['en', 'e', 'er'], a: 0, w: 'Plural nach keine ← en.' },
    { typ: 'mc', s: 'Die Wohnung ist ___.', o: ['teuer', 'teure', 'teuere'], a: 0, w: 'بعد sein ← بدون نهاية.' },
    { typ: 'mc', s: 'Das ist eine ___ Wohnung.', o: ['teure', 'teuere', 'teuer'], a: 0, w: 'teuer ← teure.' },
    { typ: 'mc', s: 'Frisch___ Obst ist gesund.', o: ['es', 'e', 'er'], a: 0, w: 'neutral ohne Artikel ← es.' },
    { typ: 'mc', s: 'Kennst du diesen interessant___ Film?', o: ['en', 'e', 'er'], a: 0, w: 'Akkusativ maskulin ← en.' },
    { typ: 'luecke', s: 'Ich kaufe einen rot___ Rock.', a: ['en'], w: 'Akkusativ maskulin.' },
    { typ: 'luecke', s: 'Das ist eine nett___ Frau.', a: ['e'], w: 'feminin.' },
    { typ: 'luecke', s: 'Wir haben ein klein___ Haus.', a: ['es'], w: 'neutral nach ein.' },
    { typ: 'luecke', s: 'Das klein___ Haus gehört uns.', a: ['e'], w: 'neutral nach das.' },
    { typ: 'luecke', s: 'Die alt___ Fotos sind toll.', a: ['en'], w: 'Plural nach die.' },
    { typ: 'luecke', s: 'Ich trinke kalt___ Wasser.', a: ['es'], w: 'neutral ohne Artikel.' },
    { typ: 'luecke', s: 'Mein neu___ Handy ist super.', a: ['es'], w: 'neutral nach mein.' },
    { typ: 'luecke', s: 'Er hat einen ___ Mantel. (dunkel)', a: ['dunklen'], w: 'dunkel ← dunklen.' }
  ]
};
