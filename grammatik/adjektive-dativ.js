/* Grammatiktrainer – Modul Adjektive im Dativ (A2, Einheit 37)
   mit Artikel immer -en, ohne Artikel -em/-er/-em/-en, Plural-Nomen + -n, wo/wohin, Gesamttabellen inkl. Genitiv (B1) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['adjektive-dativ'] = {
  id: 'adjektive-dativ', titel: 'Adjektive im Dativ', ar: 'نهايات الصفات في Dativ', niveau: 'A2–B1',
  intro: 'في Dativ القاعدة سهلة: بعد الأداة المعرّفة أو النكرة تأخذ الصفة دائمًا en: mit dem neuen Auto، in einer kleinen Wohnung. وبدون أداة تأخذ الصفة نهاية الأداة: mit heißem Tee، mit kalter Milch. ستتعلّم أيضًا متى نستخدم Dativ، وفي النهاية جدولًا كاملًا لكل الحالات مع Genitiv (B1).',
  tabVerben: ['💬', 'تعبيرات'],
  tabPraep: ['🎯', 'متى Dativ؟'],
  verbenTitel: 'Feste Ausdrücke mit Adjektiv im Dativ',
  verbenAr: 'تعبيرات شائعة فيها صفة في Dativ حسب المستوى',
  verbenText: 'في العمود الثالث الكلمة التي تجعل الجملة في Dativ.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن تعبير',
  praepTitel: 'Wann steht der Dativ?',
  praepAr: 'الكلمات التي تجعل الصفة في Dativ',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. الصفات بخط عريض. انتبه: هل هي في Nominativ أم Akkusativ أم Dativ؟ ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Die Endungen im Dativ', ar: 'النهايات في Dativ', svg: 'adj-dat',
      text: 'في السطر الأول: مع الأداة تكون النهاية دائمًا en في كل الأجناس وفي الجمع. في السطر الثاني: بدون أداة تأخذ الصفة نهاية الأداة: em للمذكر والمحايد، er للمؤنث، en للجمع.',
      bsp: [['Ich spreche mit [m:dem neuen] Lehrer.', 'أتكلّم مع المدرّس الجديد.'],
            ['Ich spreche mit [f:der neuen] Lehrerin.', 'أتكلّم مع المدرّسة الجديدة.'],
            ['Ich trinke Tee mit [f:frischer] Minze.', 'أشرب الشاي بالنعناع الطازج.']] },
    { titel: 'Mit Artikel: immer -en', ar: 'مع الأداة: دائمًا en', svg: '',
      text: 'بعد dem، der، den، وبعد einem، einer، keinen، meinem، meiner … تنتهي الصفة في Dativ دائمًا بـ en. لا تحتاج أن تفكّر في الجنس هنا.',
      bsp: [['Wir wohnen in [n:einem kleinen] Haus.', 'نسكن في بيت صغير.'],
            ['Er arbeitet bei [f:einer großen] Firma.', 'يعمل في شركة كبيرة.'],
            ['Das gehört [m:meinem kleinen] Bruder.', 'هذا ملك أخي الصغير.']] },
    { titel: 'Wann steht der Dativ?', ar: 'متى نستخدم Dativ؟', svg: '',
      text: 'نستخدم Dativ بعد حروف الجر aus، bei، mit، nach، seit، von، zu. وبعد حروف الجر المتغيّرة مع السؤال Wo. وبعد أفعال مثل helfen، gefallen، gehören، danken. وللشخص الذي يأخذ شيئًا مع geben و schenken.',
      bsp: [['Ich komme aus [f:einer großen] Stadt in Ägypten.', 'أنا من مدينة كبيرة في مصر.'],
            ['Das Kleid gefällt [f:meiner kleinen] Schwester.', 'الفستان يعجب أختي الصغيرة.'],
            ['Ich schenke [m:dem netten] Nachbarn Blumen.', 'أهدي الجار اللطيف زهورًا.']] },
    { titel: 'Plural: Nomen + -n', ar: 'في الجمع: الاسم يأخذ n', svg: '',
      text: 'في Dativ الجمع تأخذ الصفة en، والاسم نفسه يأخذ n في آخره إذا لم ينتهِ بـ n أو s.',
      bsp: [['Ich spiele mit [p:den kleinen] Kinder**n**.', 'ألعب مع الأطفال الصغار.'],
            ['Wir sprechen mit [p:unseren neuen] Kollegen.', 'نتكلّم مع زملائنا الجدد.'],
            ['Ich telefoniere oft mit [p:meinen alten] Freunden in Kairo.', 'أتصل كثيرًا بأصدقائي القدامى في القاهرة.']] },
    { titel: 'Ohne Artikel', ar: 'بدون أداة', svg: '',
      text: 'إذا لم توجد أداة، تُظهر الصفة نفسها الحالة: em (مثل dem)، er (مثل der)، em (مثل dem)، en (مثل den). وهذا كثير مع الطعام والطقس والتعبيرات الثابتة.',
      bsp: [['Bei [n:schönem] Wetter gehen wir an den Nil.', 'في الطقس الجميل نذهب إلى النيل.'],
            ['Ich esse Brot mit [m:weißem] Käse.', 'آكل الخبز بالجبن الأبيض.'],
            ['Seit [f:langer] Zeit lerne ich Deutsch.', 'أتعلّم الألمانية منذ وقت طويل.']] },
    { titel: 'Wo? oder Wohin?', ar: 'مع حروف الجر المتغيّرة', svg: '',
      text: 'مع in، an، auf، unter، über، vor، hinter، neben، zwischen: السؤال Wo يعني Dativ والصفة en. والسؤال Wohin يعني Akkusativ، والصفة كما في درس Akkusativ.',
      bsp: [['Wir sitzen in [m:dem großen] Garten.', 'نجلس في الحديقة الكبيرة.'],
            ['Wir gehen in [m:den großen] Garten.', 'نذهب إلى الحديقة الكبيرة.'],
            ['Ich hänge das Bild an [f:die weiße] Wand.', 'أعلّق الصورة على الحائط الأبيض.']] },
    { titel: 'Besondere Formen', ar: 'صيغ خاصة وتعبيرات ثابتة', svg: '',
      text: 'الصفات teuer، dunkel، hoch تتغيّر هنا أيضًا: in einem teuren Hotel، in der dunklen Nacht، auf einem hohen Berg. وبعض التعبيرات الثابتة تأتي بدون أداة، مثل: mit freundlichen Grüßen، in letzter Zeit.',
      bsp: [['Wir übernachten in einem **teuren** Hotel.', 'نبيت في فندق غالٍ.'],
            ['In **letzter** Zeit schlafe ich schlecht.', 'في الفترة الأخيرة أنام بشكل سيئ.'],
            ['Mit **freundlichen** Grüßen', 'مع أطيب التحيات']] },
    { titel: 'Genitiv (B1)', ar: 'نهايات الصفة في Genitiv', svg: '',
      text: 'في Genitiv تكون النهاية مع الأداة دائمًا en: des neuen Chefs، einer neuen Kollegin. وبدون أداة: المذكر والمحايد en، والمؤنث والجمع er. ونستخدمه بعد trotz، wegen، während.',
      bsp: [['Trotz **des schlechten** Wetters fahren wir ans Meer.', 'رغم الطقس السيئ نذهب إلى البحر.'],
            ['Wegen **eines kranken** Kollegen arbeite ich länger.', 'بسبب زميل مريض أعمل وقتًا أطول.'],
            ['Während **der langen** Fahrt haben wir geschlafen.', 'أثناء الرحلة الطويلة نمنا.']] }
  ],

  tabellen: [
    { titel: 'Dativ mit Artikel', ar: 'Dativ بعد الأداة: دائمًا en',
      kopf: ['', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['der / die / das', '[m:dem] alt**en** Mann', '[f:der] alt**en** Frau', '[n:dem] alt**en** Kind', '[p:den] alt**en** Leute**n**'], ['ein / kein / mein', '[m:einem] alt**en** Mann', '[f:einer] alt**en** Frau', '[n:einem] alt**en** Kind', '[p:keinen] alt**en** Leute**n**']] },
    { titel: 'Dativ ohne Artikel', ar: 'Dativ بدون أداة',
      kopf: ['maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['mit heiß**em** Tee', 'mit kalt**er** Milch', 'mit frisch**em** Brot', 'mit nett**en** Leute**n**']] },
    { titel: 'Alle Fälle nach der, die, das', ar: 'كل الحالات بعد الأداة المعرّفة',
      kopf: ['', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nominativ', 'der neu**e**', 'die neu**e**', 'das neu**e**', 'die neu**en**'], ['Akkusativ', 'den neu**en**', 'die neu**e**', 'das neu**e**', 'die neu**en**'], ['Dativ', 'dem neu**en**', 'der neu**en**', 'dem neu**en**', 'den neu**en**'], ['Genitiv (B1)', 'des neu**en**', 'der neu**en**', 'des neu**en**', 'der neu**en**']],
      hinweis: 'خمس خانات فقط فيها e، وكل الباقي en.' },
    { titel: 'Alle Fälle nach ein, kein, mein', ar: 'كل الحالات بعد الأداة النكرة',
      kopf: ['', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nominativ', 'ein neu**er**', 'eine neu**e**', 'ein neu**es**', 'keine neu**en**'], ['Akkusativ', 'einen neu**en**', 'eine neu**e**', 'ein neu**es**', 'keine neu**en**'], ['Dativ', 'einem neu**en**', 'einer neu**en**', 'einem neu**en**', 'keinen neu**en**'], ['Genitiv (B1)', 'eines neu**en**', 'einer neu**en**', 'eines neu**en**', 'keiner neu**en**']] },
    { titel: 'Alle Fälle ohne Artikel', ar: 'كل الحالات بدون أداة',
      kopf: ['', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nominativ', 'gut**er** Kaffee', 'gut**e** Milch', 'gut**es** Brot', 'gut**e** Freunde'], ['Akkusativ', 'gut**en** Kaffee', 'gut**e** Milch', 'gut**es** Brot', 'gut**e** Freunde'], ['Dativ', 'gut**em** Kaffee', 'gut**er** Milch', 'gut**em** Brot', 'gut**en** Freunden'], ['Genitiv (B1)', 'gut**en** Kaffees', 'gut**er** Milch', 'gut**en** Brotes', 'gut**er** Freunde']],
      hinweis: 'بدون أداة تأخذ الصفة نهاية der أو die أو das، إلا في Genitiv المذكر والمحايد: en.' }
  ],

  // [Ausdruck, Arabisch, Dativ-Signal, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['mit freundlichen Grüßen', 'مع أطيب التحيات', 'mit + Plural', 'Mit **freundlichen** Grüßen, Amira Hassan', 'مع أطيب التحيات، أميرة حسن'],
      ['bei schönem Wetter', 'في الطقس الجميل', 'bei', 'Bei **schönem** Wetter gehen wir in den Park.', 'في الطقس الجميل نذهب إلى الحديقة.'],
      ['am nächsten Tag', 'في اليوم التالي', 'an (wann?)', 'Am **nächsten** Tag hat er angerufen.', 'في اليوم التالي اتصل.'],
      ['in der ersten Woche', 'في الأسبوع الأول', 'in (wann?)', 'In der **ersten** Woche war alles neu.', 'في الأسبوع الأول كان كل شيء جديدًا.'],
      ['mit meinem kleinen Bruder', 'مع أخي الصغير', 'mit', 'Ich spiele mit meinem **kleinen** Bruder.', 'ألعب مع أخي الصغير.'],
      ['im großen Zimmer', 'في الغرفة الكبيرة', 'in (wo?)', 'Das Bett steht im **großen** Zimmer.', 'السرير في الغرفة الكبيرة.'],
      ['aus einem kleinen Dorf', 'من قرية صغيرة', 'aus', 'Ich komme aus einem **kleinen** Dorf in Ägypten.', 'أنا من قرية صغيرة في مصر.'],
      ['zum alten Bahnhof', 'إلى المحطة القديمة', 'zu', 'Fahren Sie bis zum **alten** Bahnhof.', 'اذهب حتى المحطة القديمة.'],
      ['mit heißem Wasser', 'بماء ساخن', 'mit', 'Waschen Sie die Hose nicht mit **heißem** Wasser.', 'لا تغسل البنطلون بماء ساخن.'],
      ['bei der netten Nachbarin', 'عند الجارة اللطيفة', 'bei', 'Der Schlüssel ist bei der **netten** Nachbarin.', 'المفتاح عند الجارة اللطيفة.']
    ],
    a2: [
      ['in letzter Zeit', 'في الفترة الأخيرة', 'in', 'In **letzter** Zeit schlafe ich schlecht.', 'في الفترة الأخيرة أنام بشكل سيئ.'],
      ['seit langer Zeit', 'منذ وقت طويل', 'seit', 'Wir kennen uns seit **langer** Zeit.', 'نعرف بعضنا منذ وقت طويل.'],
      ['mit großem Interesse', 'باهتمام كبير', 'mit', 'Ich habe Ihre Anzeige mit **großem** Interesse gelesen.', 'قرأت إعلانكم باهتمام كبير.'],
      ['in der nächsten Woche', 'في الأسبوع القادم', 'in (wann?)', 'In der **nächsten** Woche habe ich Urlaub.', 'في الأسبوع القادم عندي إجازة.'],
      ['nach dem langen Tag', 'بعد اليوم الطويل', 'nach', 'Nach dem **langen** Tag war ich müde.', 'بعد اليوم الطويل كنت متعبًا.'],
      ['von einem guten Freund', 'من صديق جيد', 'von', 'Ich habe das Buch von einem **guten** Freund bekommen.', 'حصلت على الكتاب من صديق جيد.'],
      ['mit öffentlichen Verkehrsmitteln', 'بالمواصلات العامة', 'mit + Plural', 'Ich fahre mit **öffentlichen** Verkehrsmitteln zur Arbeit.', 'أذهب إلى العمل بالمواصلات العامة.'],
      ['bei schlechtem Wetter', 'في الطقس السيئ', 'bei', 'Bei **schlechtem** Wetter bleiben wir zu Hause.', 'في الطقس السيئ نبقى في البيت.'],
      ['in einer kleinen Wohnung', 'في شقة صغيرة', 'in (wo?)', 'Wir wohnen in einer **kleinen** Wohnung.', 'نسكن في شقة صغيرة.'],
      ['mit einem netten Kollegen', 'مع زميل لطيف', 'mit', 'Ich arbeite mit einem **netten** Kollegen zusammen.', 'أعمل مع زميل لطيف.']
    ],
    b1: [
      ['aus gesundheitlichen Gründen', 'لأسباب صحية', 'aus + Plural', 'Ich kann aus **gesundheitlichen** Gründen nicht kommen.', 'لا أستطيع الحضور لأسباب صحية.'],
      ['aus persönlichen Gründen', 'لأسباب شخصية', 'aus + Plural', 'Er hat aus **persönlichen** Gründen gekündigt.', 'استقال لأسباب شخصية.'],
      ['zu einem günstigen Preis', 'بسعر مناسب', 'zu', 'Wir verkaufen das Sofa zu einem **günstigen** Preis.', 'نبيع الكنبة بسعر مناسب.'],
      ['unter großem Druck', 'تحت ضغط كبير', 'unter (wo?)', 'Er arbeitet unter **großem** Druck.', 'يعمل تحت ضغط كبير.'],
      ['mit hoher Wahrscheinlichkeit', 'على الأرجح', 'mit', 'Morgen regnet es mit **hoher** Wahrscheinlichkeit.', 'على الأرجح ستمطر غدًا.'],
      ['in hohem Maße', 'بدرجة كبيرة', 'in', 'Der Erfolg hängt in **hohem** Maße vom Lernen ab.', 'النجاح يعتمد بدرجة كبيرة على المذاكرة.'],
      ['in voller Höhe', 'بالكامل (مبلغ)', 'in', 'Die Kosten werden in **voller** Höhe erstattet.', 'تُرَدّ التكاليف بالكامل.'],
      ['bei nächster Gelegenheit', 'في أقرب فرصة', 'bei', 'Ich rufe Sie bei **nächster** Gelegenheit an.', 'سأتصل بك في أقرب فرصة.'],
      ['von großer Bedeutung', 'ذو أهمية كبيرة', 'von', 'Diese Prüfung ist für mich von **großer** Bedeutung.', 'هذا الامتحان مهم جدًا بالنسبة لي.'],
      ['im kommenden Jahr', 'في العام القادم', 'in (wann?)', 'Im **kommenden** Jahr möchte ich eine Ausbildung machen.', 'في العام القادم أريد أن أبدأ تدريبًا مهنيًا.'],
      ['mit besten Grüßen', 'مع أطيب التحيات', 'mit + Plural', 'Mit **besten** Grüßen, Karim Mahmoud', 'مع أطيب التحيات، كريم محمود'],
      ['mit freundlicher Unterstützung', 'بدعم كريم من', 'mit', 'Das Fest findet mit **freundlicher** Unterstützung der Stadt statt.', 'يُقام الحفل بدعم كريم من المدينة.']
    ]
  },

  // [Wort, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['aus', 'من (مكان الأصل)', 'aus einem **kleinen** Dorf', 'من قرية صغيرة', '', 'Dativ'],
    ['bei', 'عند / في', 'bei einer **großen** Firma', 'في شركة كبيرة', '', 'Dativ'],
    ['mit', 'مع / بـ', 'mit dem **neuen** Auto', 'بالسيارة الجديدة', '', 'Dativ'],
    ['nach', 'بعد', 'nach dem **langen** Tag', 'بعد اليوم الطويل', '', 'Dativ'],
    ['seit', 'منذ', 'seit **langer** Zeit', 'منذ وقت طويل', '', 'Dativ'],
    ['von', 'من / عن', 'von einem **guten** Freund', 'من صديق جيد', '', 'Dativ'],
    ['zu', 'إلى', 'zum **alten** Bahnhof', 'إلى المحطة القديمة', '', 'Dativ'],
    ['gegenüber', 'مقابل', 'gegenüber dem **neuen** Supermarkt', 'مقابل السوبرماركت الجديد', '', 'Dativ'],
    ['in, an, auf … (wo?)', 'حروف الجر المتغيّرة مع Wo', 'in der **großen** Küche', 'في المطبخ الكبير', '', 'Dativ'],
    ['in, an, auf … (wohin?)', 'حروف الجر المتغيّرة مع Wohin', 'in die **große** Küche', 'إلى المطبخ الكبير', '', 'Akkusativ!'],
    ['helfen, danken, gratulieren', 'أفعال Dativ', 'Ich helfe dem **alten** Mann.', 'أساعد الرجل العجوز.', '', 'Dativ'],
    ['gefallen, gehören, passen', 'أفعال Dativ', 'Die Jacke passt meinem **kleinen** Sohn.', 'الجاكيت مناسب لابني الصغير.', '', 'Dativ'],
    ['geben, schenken, zeigen (Person)', 'الشخص الذي يأخذ', 'Ich zeige der **neuen** Kollegin das Büro.', 'أُري الزميلة الجديدة المكتب.', '', 'Person: Dativ'],
    ['trotz, wegen, während (B1)', 'رغم، بسبب، أثناء', 'wegen des **schlechten** Wetters', 'بسبب الطقس السيئ', '', 'Genitiv: en']
  ],
  praepHinweis: 'اسأل نفسك: هل قبل الصفة حرف جر أو فعل يحتاج Dativ؟ إذا كانت هناك أداة ← en. إذا لم تكن هناك أداة ← em أو er أو en.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welcher Fall?', ar: 'اختر النهاية الصحيحة (انتبه للحالة)', niveau: 'A2', items: [
      { s: 'Ich helfe dem alt___ Mann.', o: ['en', 'e', 'er'], a: 0, w: 'helfen + Dativ ← en.' },
      { s: 'Der alt___ Mann wohnt allein.', o: ['e', 'en', 'er'], a: 0, w: 'Nominativ nach der ← e.' },
      { s: 'Wir gratulieren der jung___ Frau.', o: ['en', 'e', 'er'], a: 0, w: 'gratulieren + Dativ ← en.' },
      { s: 'Das gehört meinem klein___ Bruder.', o: ['en', 'em', 'er'], a: 0, w: 'gehören + Dativ ← en.' },
      { s: 'Ich schenke meiner Mutter einen schön___ Schal.', o: ['en', 'em', 'e'], a: 0, w: 'der Schal ist Akkusativ maskulin ← en.' },
      { s: 'Sie spricht mit einer nett___ Kollegin.', o: ['en', 'e', 'er'], a: 0, w: 'mit + Dativ ← en.' },
      { s: 'Er gibt den klein___ Kindern Bonbons.', o: ['en', 'e', 'em'], a: 0, w: 'Dativ Plural ← en.' },
      { s: 'Das neu___ Handy gefällt mir.', o: ['e', 'en', 'es'], a: 0, w: 'Nominativ nach das ← e.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ohne Artikel', ar: 'اكتب نهاية الصفة بدون أداة', niveau: 'A2', items: [
      { s: 'Ich wasche die Hose mit kalt___ Wasser.', a: ['em'], w: 'das Wasser ← em.' },
      { s: 'Bei schlecht___ Wetter bleiben wir zu Hause.', a: ['em'], w: 'das Wetter ← em.' },
      { s: 'Er trinkt Tee mit frisch___ Minze.', a: ['er'], w: 'die Minze ← er.' },
      { s: 'Seit lang___ Zeit lerne ich Deutsch.', a: ['er'], w: 'die Zeit ← er.' },
      { s: 'Ich esse Brot mit weiß___ Käse.', a: ['em'], w: 'der Käse ← em.' },
      { s: 'Mit freundlich___ Grüßen, Ihr Ahmed Ali', a: ['en'], w: 'Plural ← en.' },
      { s: 'Wir spielen mit klein___ Kindern.', a: ['en'], w: 'Plural ← en.' },
      { s: 'Ich habe den Brief mit groß___ Freude gelesen.', a: ['er'], w: 'die Freude ← er.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: '-en, -em oder -er?', ar: 'صنّف حسب النهاية', niveau: 'A2',
      gruppen: ['-en', '-em', '-er'], items: [
      { s: 'mit *dem neu___* Auto', a: 0, w: 'mit Artikel ← en.' },
      { s: 'bei *schön___* Wetter', a: 1, w: 'das Wetter ohne Artikel ← em.' },
      { s: 'mit *kalt___* Milch', a: 2, w: 'die Milch ohne Artikel ← er.' },
      { s: 'in *einer groß___* Stadt', a: 0, w: 'mit Artikel ← en.' },
      { s: 'mit *frisch___* Obst', a: 1, w: 'das Obst ← em.' },
      { s: 'seit *lang___* Zeit', a: 2, w: 'die Zeit ← er.' },
      { s: 'mit *klein___* Kindern', a: 0, w: 'Plural ← en.' },
      { s: 'zu *günstig___* Preisen', a: 0, w: 'Plural ← en.' },
      { s: 'mit *heiß___* Kaffee', a: 1, w: 'der Kaffee ← em.' },
      { s: 'nach *kurz___* Pause', a: 2, w: 'die Pause ← er.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'Wo? oder Wohin?', ar: 'Dativ أم Akkusativ؟', niveau: 'A2', items: [
      { s: 'Das Bild hängt an der weiß___ Wand.', o: ['en', 'e', 'er'], a: 0, w: 'Wo? ← Dativ ← en.' },
      { s: 'Ich hänge das Bild an die weiß___ Wand.', o: ['e', 'en', 'er'], a: 0, w: 'Wohin? ← Akkusativ feminin ← e.' },
      { s: 'Die Katze schläft auf dem alt___ Sofa.', o: ['en', 'e', 'es'], a: 0, w: 'Wo? ← en.' },
      { s: 'Die Katze springt auf das alt___ Sofa.', o: ['e', 'en', 'es'], a: 0, w: 'Wohin? ← Akkusativ neutral ← e.' },
      { s: 'Wir sitzen im groß___ Garten.', o: ['en', 'e', 'em'], a: 0, w: 'Wo? ← en.' },
      { s: 'Wir gehen in den groß___ Garten.', o: ['en', 'e', 'er'], a: 0, w: 'Wohin? ← Akkusativ maskulin ← en.' },
      { s: 'Das Buch liegt unter einem schwer___ Koffer.', o: ['en', 'er', 'em'], a: 0, w: 'Wo? ← en.' },
      { s: 'Ich stelle die Tasche neben ein klein___ Regal.', o: ['es', 'en', 'em'], a: 0, w: 'Wohin? ← Akkusativ neutral nach ein ← es.' }
    ] },
    { id: 'u5', typ: 'luecke', titel: 'Schreib das Adjektiv', ar: 'اكتب الصفة بالشكل الصحيح', niveau: 'A2', items: [
      { s: 'Wir wohnen in einem ___ Haus. (alt)', a: ['alten'], w: 'Dativ mit Artikel ← en.' },
      { s: 'Ich arbeite bei einer ___ Firma. (groß)', a: ['großen'], w: 'bei + Dativ ← en.' },
      { s: 'Sie schläft in einem ___ Zimmer. (dunkel)', a: ['dunklen'], w: 'dunkel ← dunklen.' },
      { s: 'Wir übernachten in einem ___ Hotel. (teuer)', a: ['teuren'], w: 'teuer ← teuren.' },
      { s: 'Er wohnt in einem ___ Haus. (hoch)', a: ['hohen'], w: 'hoch ← hohen.' },
      { s: 'Ich spreche mit den ___ Kollegen. (neu)', a: ['neuen'], w: 'Dativ Plural ← en.' },
      { s: 'Das Auto fährt mit ___ Tempo. (hoch)', a: ['hohem'], w: 'das Tempo ohne Artikel ← hohem.' },
      { s: 'Wir trinken Tee mit ___ Milch. (warm)', a: ['warmer'], w: 'die Milch ohne Artikel ← er.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A2', items: [
      { s: 'Ich wohne in einem kleine Haus am Stadtrand.', f: 4, k: 'kleinen', w: 'Dativ mit Artikel ← en.' },
      { s: 'Wir helfen dem neue Kollegen bei der Arbeit.', f: 3, k: 'neuen', w: 'helfen + Dativ ← en.' },
      { s: 'Er fährt mit seinem alter Auto zur Arbeit.', f: 4, k: 'alten', w: 'mit + Dativ ← en.' },
      { s: 'Bei schönen Wetter gehen wir in den Park.', f: 1, k: 'schönem', w: 'ohne Artikel, das Wetter ← em.' },
      { s: 'Das Kleid gefällt meiner kleine Tochter sehr.', f: 4, k: 'kleinen', w: 'gefallen + Dativ ← en.' },
      { s: 'Ich trinke Kaffee mit warmem Milch am Morgen.', f: 4, k: 'warmer', w: 'die Milch ohne Artikel ← er.' },
      { s: 'Wir sprechen mit den neuen Nachbar im Hof.', f: 5, k: 'Nachbarn', w: 'Dativ Plural: das Nomen bekommt -n.' },
      { s: 'Das Bild hängt an der weißen Wand neben dem großes Fenster.', f: 9, k: 'großen', w: 'neben (wo?) + Dativ ← en.' }
    ] },
    { id: 'u7', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'A2', items: [
      { w: ['Ich', 'fahre', 'mit', 'dem', 'neuen', 'Fahrrad', 'zur', 'Arbeit'], p: '.', alt: [['Mit', 'dem', 'neuen', 'Fahrrad', 'fahre', 'ich', 'zur', 'Arbeit'], ['Zur', 'Arbeit', 'fahre', 'ich', 'mit', 'dem', 'neuen', 'Fahrrad']], ar: 'أذهب إلى العمل بالدراجة الجديدة.', g: 'mit + Dativ ← en.' },
      { w: ['Wir', 'wohnen', 'in', 'einer', 'kleinen', 'Wohnung'], p: '.', alt: [['In', 'einer', 'kleinen', 'Wohnung', 'wohnen', 'wir']], ar: 'نسكن في شقة صغيرة.', g: 'in (wo?) + Dativ.' },
      { w: ['Das', 'Kleid', 'gefällt', 'meiner', 'kleinen', 'Schwester'], p: '.', alt: [['Meiner', 'kleinen', 'Schwester', 'gefällt', 'das', 'Kleid']], ar: 'الفستان يعجب أختي الصغيرة.', g: 'gefallen + Dativ.' },
      { w: ['Bei', 'schönem', 'Wetter', 'gehen', 'wir', 'spazieren'], p: '.', alt: [['Wir', 'gehen', 'bei', 'schönem', 'Wetter', 'spazieren']], ar: 'في الطقس الجميل نتمشّى.', g: 'ohne Artikel ← em.' },
      { w: ['Er', 'hilft', 'dem', 'alten', 'Nachbarn'], p: '.', alt: [['Dem', 'alten', 'Nachbarn', 'hilft', 'er']], ar: 'هو يساعد الجار العجوز.', g: 'helfen + Dativ.' },
      { w: ['Ich', 'komme', 'aus', 'einer', 'großen', 'Stadt', 'in', 'Ägypten'], p: '.', alt: [['Aus', 'einer', 'großen', 'Stadt', 'in', 'Ägypten', 'komme', 'ich']], ar: 'أنا من مدينة كبيرة في مصر.', g: 'aus + Dativ.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Briefe und Genitiv (B1)', ar: 'في الرسائل ومع Genitiv', niveau: 'B1', items: [
      { s: 'Mit freundlich___ Grüßen', o: ['en', 'em', 'er'], a: 0, w: 'Dativ Plural ← en.' },
      { s: 'Trotz des schlecht___ Wetters fahren wir los.', o: ['en', 'e', 'es'], a: 0, w: 'Genitiv mit Artikel ← en.' },
      { s: 'Wegen eines krank___ Kindes kann sie nicht kommen.', o: ['en', 'es', 'em'], a: 0, w: 'Genitiv ← en.' },
      { s: 'Ich habe Ihre Anzeige mit groß___ Interesse gelesen.', o: ['em', 'en', 'es'], a: 0, w: 'das Interesse ohne Artikel ← em.' },
      { s: 'Ich kann aus persönlich___ Gründen nicht teilnehmen.', o: ['en', 'em', 'e'], a: 0, w: 'Dativ Plural ← en.' },
      { s: 'Während der lang___ Fahrt habe ich gelesen.', o: ['en', 'e', 'er'], a: 0, w: 'Genitiv feminin ← en.' },
      { s: 'Ich interessiere mich für die frei___ Stelle.', o: ['e', 'en', 'er'], a: 0, w: 'für + Akkusativ feminin ← e.' },
      { s: 'Vielen Dank für Ihre schnell___ Antwort.', o: ['e', 'en', 'er'], a: 0, w: 'für + Akkusativ feminin ← e.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Eine E-Mail nach Kairo', ar: 'رسالة إلى القاهرة', niveau: 'A2', stimme: 'w',
      saetze: [
        'Liebe Mama, ich bin jetzt seit einer **ganzen** Woche in Hannover.',
        'Ich wohne bei einer **netten** Familie in einem **ruhigen** Stadtteil.',
        'Mein Zimmer liegt im **zweiten** Stock und hat einen Balkon mit einem **schönen** Blick.',
        'Jeden Morgen fahre ich mit der **gelben** Straßenbahn zur Sprachschule.',
        'In meinem **neuen** Kurs sind Leute aus **vielen** Ländern.',
        'Ich sitze neben einer **jungen** Frau aus Syrien.',
        'Bei **schlechtem** Wetter vermisse ich die **ägyptische** Sonne sehr.',
        'Viele **liebe** Grüße an Papa und an meinen **kleinen** Bruder!'
      ],
      fragen: [
        { s: 'Seit wann ist sie in Hannover?', o: ['seit einer Woche', 'seit einem Monat', 'seit einem Jahr'], a: 0, w: 'seit einer ganzen Woche.' },
        { s: 'Wo wohnt sie?', o: ['bei einer netten Familie', 'in einem Wohnheim', 'bei ihrer Tante'], a: 0, w: 'Ich wohne bei einer netten Familie.' },
        { s: 'Wie fährt sie zur Sprachschule?', o: ['mit der Straßenbahn', 'mit dem Bus', 'mit dem Fahrrad'], a: 0, w: 'mit der gelben Straßenbahn.' },
        { s: 'Woher kommt ihre Nachbarin im Kurs?', o: ['aus Syrien', 'aus Ägypten', 'aus der Türkei'], a: 0, w: 'neben einer jungen Frau aus Syrien.' }
      ] },
    { id: 'h2', titel: 'Der Weg zum Rathaus', ar: 'الطريق إلى مبنى البلدية', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        'Entschuldigung, wie komme ich zum **neuen** Rathaus?',
        'Gehen Sie zuerst geradeaus bis zur **großen** Kreuzung.',
        'Dort sehen Sie auf der **linken** Seite eine Apotheke.',
        'Neben der Apotheke ist ein Café mit **roten** Stühlen.',
        'Biegen Sie nach dem **kleinen** Café rechts ab.',
        'Dann gehen Sie an einem **alten** Brunnen vorbei.',
        'Das Rathaus ist das Gebäude mit dem **grünen** Dach.',
        'Zu Fuß brauchen Sie bei **gutem** Wetter nur zehn Minuten.'
      ],
      fragen: [
        { s: 'Wohin möchte der Mann?', o: ['zum neuen Rathaus', 'zum Bahnhof', 'zur Apotheke'], a: 0, w: 'wie komme ich zum neuen Rathaus?' },
        { s: 'Was ist auf der linken Seite?', o: ['eine Apotheke', 'ein Café', 'ein Brunnen'], a: 0, w: 'auf der linken Seite eine Apotheke.' },
        { s: 'Welche Farbe hat das Dach des Rathauses?', o: ['grün', 'rot', 'gelb'], a: 0, w: 'mit dem grünen Dach.' },
        { s: 'Wie lange braucht man zu Fuß?', o: ['zehn Minuten', 'fünf Minuten', 'zwanzig Minuten'], a: 0, w: 'nur zehn Minuten.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich wohne bei einer nett___ Familie.', o: ['en', 'e', 'er'], a: 0, w: 'bei + Dativ ← en.' },
    { typ: 'mc', s: 'Er kommt aus einem klein___ Dorf.', o: ['en', 'es', 'em'], a: 0, w: 'aus + Dativ ← en.' },
    { typ: 'mc', s: 'Wir fahren mit dem neu___ Zug.', o: ['en', 'e', 'em'], a: 0, w: 'mit + Dativ ← en.' },
    { typ: 'mc', s: 'Bei gut___ Wetter grillen wir.', o: ['em', 'en', 'es'], a: 0, w: 'ohne Artikel, das Wetter ← em.' },
    { typ: 'mc', s: 'Ich trinke Tee mit frisch___ Milch.', o: ['er', 'em', 'e'], a: 0, w: 'die Milch ohne Artikel ← er.' },
    { typ: 'mc', s: 'Das Auto gehört meinem alt___ Onkel.', o: ['en', 'em', 'er'], a: 0, w: 'gehören + Dativ ← en.' },
    { typ: 'mc', s: 'Ich spiele mit den klein___ Kindern.', o: ['en', 'e', 'em'], a: 0, w: 'Dativ Plural ← en.' },
    { typ: 'mc', s: 'Ich sehe einen groß___ Hund.', o: ['en', 'er', 'em'], a: 0, w: 'Akkusativ maskulin ← en.' },
    { typ: 'mc', s: 'Wir sitzen in der neu___ Küche.', o: ['en', 'e', 'er'], a: 0, w: 'Wo? ← Dativ ← en.' },
    { typ: 'mc', s: 'Wir gehen in die neu___ Küche.', o: ['e', 'en', 'er'], a: 0, w: 'Wohin? ← Akkusativ feminin ← e.' },
    { typ: 'mc', s: 'Seit lang___ Zeit warte ich auf den Bus.', o: ['er', 'em', 'en'], a: 0, w: 'die Zeit ohne Artikel ← er.' },
    { typ: 'mc', s: 'Wir gehen trotz des schlecht___ Wetters spazieren.', o: ['en', 'e', 'em'], a: 0, w: 'Genitiv ← en (B1).' },
    { typ: 'luecke', s: 'Sie arbeitet in einem groß___ Krankenhaus.', a: ['en'], w: 'in (wo?) + Dativ.' },
    { typ: 'luecke', s: 'Ich esse Brot mit weiß___ Käse.', a: ['em'], w: 'der Käse ohne Artikel.' },
    { typ: 'luecke', s: 'Er hilft der alt___ Nachbarin.', a: ['en'], w: 'helfen + Dativ.' },
    { typ: 'luecke', s: 'Wir sprechen mit nett___ Leuten.', a: ['en'], w: 'Plural ohne Artikel.' },
    { typ: 'luecke', s: 'Das Kind spielt mit dem rot___ Ball.', a: ['en'], w: 'mit + Dativ.' },
    { typ: 'luecke', s: 'Wir danken den neu___ Kollegen.', a: ['en'], w: 'danken + Dativ Plural.' },
    { typ: 'luecke', s: 'Ich wohne in einer ___ Wohnung. (teuer)', a: ['teuren'], w: 'teuer ← teuren.' },
    { typ: 'luecke', s: 'Ich wasche die Jacke mit kalt___ Wasser.', a: ['em'], w: 'das Wasser ohne Artikel.' }
  ]
};
