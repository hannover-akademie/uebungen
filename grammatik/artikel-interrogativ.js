/* Grammatiktrainer – Modul Artikel: interrogativ und demonstrativ (A1–B1, Einheit 19)
   welcher, dieser, was für ein, der/die/das als Demonstrativ, jeder/alle, mancher, solcher, jener, derselbe, derjenige
   Markierung: [m:…] [f:…] [n:…] [p:…] nach Genus · **…** hervorheben · *…* markiertes Wort */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['artikel-interrogativ'] = {
  id: 'artikel-interrogativ', titel: 'welcher, dieser & Co.', ar: 'أدوات الاستفهام والإشارة', niveau: 'A1–B1',
  intro: 'بكلمة welcher نسأل عن شيء محدّد من مجموعة: أيّ قميص؟ وبكلمة dieser نشير إليه: هذا القميص. ونهايات هاتين الكلمتين مثل آخر حرف في الأداة der و die و das. وستتعلّم هنا أيضًا كلمات أخرى لها النهايات نفسها، مثل jeder و mancher و solcher، ثم was für ein و derselbe.',
  verbenTitel: 'Verben zum Auswählen und Vergleichen',
  verbenAr: 'أفعال الاختيار والمقارنة',
  verbenText: 'كل فعل مع التصريف الثالث (Perfekt) ومثال فيه welch- أو dies-، ملوّنة حسب جنس الاسم.',
  praepTitel: 'Präpositionen + welch- / dies-',
  praepAr: 'welch- و dies- بعد حروف الجر',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. كلمات الاستفهام والإشارة ملوّنة حسب جنس الاسم. ثم أجب عن الأسئلة. يمكنك إخفاء النص لتتدرّب على الفهم بالسمع فقط.',

  erklaerung: [
    { titel: 'Welcher? – Dieser!', ar: 'أيّ؟ – هذا!', svg: 'dies-szene',
      text: 'عندما نختار من بين أشياء نعرفها نسأل بـ welcher (أيّ؟)، ونجيب بـ dieser (هذا). في المحل مثلًا نسأل عن الكنزة التي تعجب صديقنا، فيشير إليها ويقول: Dieser hier!',
      bsp: [['[m:Welcher Pullover] gefällt dir? – [m:Dieser] hier.', 'أيّ كنزة تعجبك؟ – هذه هنا.'],
            ['[f:Welche Farbe] magst du? – Ich mag [f:diese Farbe].', 'أيّ لون تحبّ؟ – أحبّ هذا اللون.'],
            ['[n:Welches Kleid] nimmst du? – [n:Dieses].', 'أيّ فستان ستأخذين؟ – هذا.']] },
    { titel: 'Endungen wie der, die, das', ar: 'النهاية تأتي من الأداة', svg: 'dies-endungen',
      text: 'نهاية welch- و dies- هي آخر حرف في الأداة der أو die أو das، كما ترى في الرسم. ومع الجمع تكون النهاية ‎-e مثل die.',
      bsp: [['[m:Dieser Tisch] ist neu.', 'هذه الطاولة جديدة.'],
            ['[f:Diese Lampe] ist teuer.', 'هذا المصباح غالٍ.'],
            ['[n:Dieses Sofa] ist bequem.', 'هذه الأريكة مريحة.'],
            ['[p:Diese Stühle] sind billig.', 'هذه الكراسي رخيصة.']] },
    { titel: 'Akkusativ und Dativ', ar: 'في الحالات الأخرى', svg: '',
      text: 'القاعدة نفسها في كل الحالات: انظر إلى آخر حرف في الأداة. في الـ Akkusativ يتغيّر المذكر فقط، فنقول diesen مثل den. وفي الـ Dativ نقول مع المذكر diesem مثل dem. الصيغ كلها في قسم «الجداول».',
      bsp: [['Ich nehme [m:diesen Rock].', 'سآخذ هذه التنورة.'],
            ['Mit [m:welchem Bus] fährst du?', 'بأيّ حافلة تذهب؟'],
            ['In [f:dieser Straße] wohnt mein Freund.', 'في هذا الشارع يسكن صديقي.']] },
    { titel: 'Was für ein …?', ar: 'أيّ نوع؟ (A2)', svg: '',
      text: 'بكلمة welch- نسأل عن شيء محدّد من مجموعة معروفة، أما بـ was für ein فنسأل عن النوع أو الصفة. والجواب يأتي عادة بأداة نكرة. وفي الجمع وبدون أداة نقول was für فقط.',
      bsp: [['Was für [n:ein Auto] hast du? – Ein kleines Auto.', 'ما نوع سيارتك؟ – سيارة صغيرة.'],
            ['Was für [p:Bücher] liest du gern? – Krimis.', 'ما نوع الكتب التي تحبّ قراءتها؟ – روايات بوليسية.'],
            ['[n:Welches Auto] gehört dir? – Das rote da.', 'أيّ سيارة لك؟ – تلك الحمراء.']] },
    { titel: 'der, die, das als Demonstrativ', ar: 'der و die و das بمعنى «هذا» (A2)', svg: '',
      text: 'في الكلام اليومي نستخدم كثيرًا der و die و das بدلًا من dieser، ونضغط عليها في النطق. وتأتي غالبًا بدون اسم، وفي أول الجملة. انتبه: في الـ Dativ الجمع نقول denen.',
      bsp: [['Wie findest du den Film? – [m:Den] finde ich langweilig.', 'ما رأيك في الفيلم؟ – أجده مملًّا.'],
            ['Kennst du Frau Lehmann? – Nein, [f:die] kenne ich nicht.', 'هل تعرف السيدة ليمان؟ – لا، لا أعرفها.'],
            ['Die Nachbarn? Mit [p:denen] spreche ich oft.', 'الجيران؟ أتحدّث معهم كثيرًا.']] },
    { titel: 'jeder, jede, jedes – alle', ar: 'كلّ (A2)', svg: '',
      text: 'كلمة jeder تعني «كلّ»، وتأخذ نهايات dieser نفسها، وتأتي مع المفرد فقط. وفي الجمع نستخدم alle، وهي أيضًا مثل diese.',
      bsp: [['Ich lerne [m:jeden Tag] Deutsch.', 'أتعلّم الألمانية كل يوم.'],
            ['[f:Jede Woche] gehe ich zum Sport.', 'كل أسبوع أذهب إلى الرياضة.'],
            ['[p:Alle Kinder] spielen im Garten.', 'كل الأطفال يلعبون في الحديقة.']] },
    { titel: 'mancher, solcher, jener', ar: 'بعض / مثل هذا / ذلك (B1)', svg: '',
      text: 'وتأخذ نهايات dieser نفسها كلماتٌ أخرى: mancher بمعنى «بعض»، و solcher بمعنى «مثل هذا»، و jener بمعنى «ذلك» في اللغة المكتوبة.',
      bsp: [['[p:Manche Leute] trinken keinen Kaffee.', 'بعض الناس لا يشربون القهوة.'],
            ['Bei [n:solchem Wetter] bleibe ich zu Hause.', 'في مثل هذا الطقس أبقى في البيت.'],
            ['In [p:jenen Jahren] war das Leben einfacher.', 'في تلك السنوات كانت الحياة أبسط.']] },
    { titel: 'derselbe – der gleiche', ar: 'نفس الشيء (B1)', svg: '',
      text: 'كلمة derselbe تعني الشيء نفسه بالضبط، أما der gleiche فتعني شيئًا آخر مثله تمامًا. الجزء الأول منها يتغيّر مثل الأداة، والجزء الثاني مثل الصفة. و derselbe تُكتب كلمة واحدة.',
      bsp: [['Wir wohnen in [n:demselben Haus].', 'نسكن في البيت نفسه.'],
            ['Sie trägt [n:das gleiche Kleid] wie ich.', 'ترتدي فستانًا مثل فستاني.'],
            ['Ich habe [m:denselben Lehrer] wie du.', 'معلّمي هو معلّمك نفسه.']] },
    { titel: 'derjenige, der …', ar: 'الشخص الذي … (B2–C1)', svg: '',
      text: 'كلمة derjenige تشير إلى شخص أو شيء يشرحه بعدها جملة صلة. وتتغيّر مثل derselbe. وهي لغة رسمية أو مكتوبة غالبًا.',
      bsp: [['[m:Derjenige], der zuerst kommt, bekommt einen Platz.', 'مَن يأتي أولًا يحصل على مكان.'],
            ['Ich danke [p:denjenigen], die mir geholfen haben.', 'أشكر الذين ساعدوني.']] }
  ],

  tabellen: [
    { titel: 'dieser in drei Kasus', ar: 'نهايات dieser',
      kopf: ['', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nominativ', 'dies**er** Tisch', 'dies**e** Lampe', 'dies**es** Sofa', 'dies**e** Stühle'],
               ['Akkusativ', 'dies**en** Tisch', 'dies**e** Lampe', 'dies**es** Sofa', 'dies**e** Stühle'],
               ['Dativ', 'dies**em** Tisch', 'dies**er** Lampe', 'dies**em** Sofa', 'dies**en** Stühle**n**']],
      hinweis: 'الكلمات welch- و jed- و all- و manch- و solch- و jen- لها النهايات نفسها.' },
    { titel: 'Artikel – dieser – welcher', ar: 'المقارنة مع الأداة',
      kopf: ['', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nominativ', 'der · dies**er** · welch**er**', 'die · dies**e** · welch**e**', 'das · dies**es** · welch**es**', 'die · dies**e** · welch**e**'],
               ['Akkusativ', 'den · dies**en** · welch**en**', 'die · dies**e** · welch**e**', 'das · dies**es** · welch**es**', 'die · dies**e** · welch**e**'],
               ['Dativ', 'dem · dies**em** · welch**em**', 'der · dies**er** · welch**er**', 'dem · dies**em** · welch**em**', 'den · dies**en** · welch**en**']],
      hinweis: 'آخر حرف في dieser و welcher هو آخر حرف في الأداة.' },
    { titel: 'Was für ein …?', ar: 'السؤال عن النوع',
      kopf: ['', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nominativ', 'was für **ein** Hut?', 'was für **eine** Tasche?', 'was für **ein** Kleid?', 'was für Schuhe?'],
               ['Akkusativ', 'was für **einen** Hut?', 'was für **eine** Tasche?', 'was für **ein** Kleid?', 'was für Schuhe?'],
               ['Dativ', 'mit was für **einem** Hut?', 'mit was für **einer** Tasche?', 'mit was für **einem** Kleid?', 'mit was für Schuhe**n**?']],
      hinweis: 'كلمة für هنا لا تحدّد الحالة. الحالة يحدّدها دور الكلمة في الجملة.' },
    { titel: 'Demonstrativpronomen der, die, das', ar: 'ضمائر الإشارة',
      kopf: ['', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nominativ', 'der', 'die', 'das', 'die'],
               ['Akkusativ', '**den**', 'die', 'das', 'die'],
               ['Dativ', '**dem**', '**der**', '**dem**', '**denen**']],
      hinweis: 'في الـ Dativ الجمع نقول denen وليس den: Mit denen spreche ich nicht.' },
    { titel: 'derselbe und derjenige', ar: 'نفس الشيء / الذي',
      kopf: ['', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nominativ', 'derselbe · derjenige', 'dieselbe · diejenige', 'dasselbe · dasjenige', 'dieselben · diejenigen'],
               ['Akkusativ', 'denselben · denjenigen', 'dieselbe · diejenige', 'dasselbe · dasjenige', 'dieselben · diejenigen'],
               ['Dativ', 'demselben · demjenigen', 'derselben · derjenigen', 'demselben · demjenigen', 'denselben · denjenigen']],
      hinweis: 'بعد in و zu و von و bei نختصر غالبًا: im selben Haus، zur selben Zeit، vom selben Lehrer.' }
  ],

  // [Infinitiv, Arabisch, Perfekt, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['nehmen', 'يأخذ', 'hat genommen', 'Ich nehme [m:diesen Pullover].', 'سآخذ هذه الكنزة.'],
      ['kaufen', 'يشتري', 'hat gekauft', '[n:Welches Handy] kaufst du?', 'أيّ هاتف ستشتري؟'],
      ['mögen', 'يحبّ', 'hat gemocht', '[f:Welche Musik] magst du?', 'أيّ موسيقى تحبّ؟'],
      ['finden', 'يرى (رأي)', 'hat gefunden', 'Wie findest du [n:dieses Kleid]?', 'ما رأيك في هذا الفستان؟'],
      ['kosten', 'يكلّف', 'hat gekostet', 'Was kostet [f:diese Jacke]?', 'بكم هذه السترة؟'],
      ['gefallen', 'يعجب', 'hat gefallen', '[f:Welche Farbe] gefällt dir?', 'أيّ لون يعجبك؟'],
      ['anprobieren', 'يجرّب (ملابس)', 'hat anprobiert', 'Darf ich [m:diesen Rock] anprobieren?', 'هل يمكنني أن أجرّب هذه التنورة؟'],
      ['passen', 'يناسب', 'hat gepasst', 'Passt [f:diese Hose]?', 'هل يناسبك هذا البنطلون؟'],
      ['brauchen', 'يحتاج إلى', 'hat gebraucht', '[f:Welche Größe] brauchen Sie?', 'أيّ مقاس تحتاج حضرتك؟'],
      ['wählen', 'يختار', 'hat gewählt', '[m:Welchen Kurs] wählst du?', 'أيّ دورة تختار؟'],
      ['fahren', 'يركب / يسافر', 'ist gefahren', 'Mit [m:welchem Bus] fährst du?', 'بأيّ حافلة تذهب؟'],
      ['wohnen', 'يسكن', 'hat gewohnt', 'In [f:welcher Straße] wohnst du?', 'في أيّ شارع تسكن؟']
    ],
    a2: [
      ['aussuchen', 'يختار', 'hat ausgesucht', '[n:Welches Geschenk] hast du ausgesucht?', 'أيّ هدية اخترت؟'],
      ['vergleichen', 'يقارن', 'hat verglichen', 'Ich vergleiche [p:diese beiden Angebote].', 'أقارن بين هذين العرضين.'],
      ['empfehlen', 'يوصي بـ', 'hat empfohlen', '[n:Welches Restaurant] können Sie empfehlen?', 'أيّ مطعم توصي به حضرتك؟'],
      ['umtauschen', 'يستبدل', 'hat umgetauscht', 'Kann ich [f:diese Hose] umtauschen?', 'هل يمكنني أن أستبدل هذا البنطلون؟'],
      ['bestellen', 'يطلب', 'hat bestellt', '[f:Welche Pizza] bestellst du?', 'أيّ بيتزا ستطلب؟'],
      ['sich entscheiden für', 'يختار / يقرّر', 'hat sich entschieden', 'Ich entscheide mich für [n:dieses Modell].', 'أختار هذا الموديل.'],
      ['reservieren', 'يحجز', 'hat reserviert', 'Wir reservieren [m:diesen Tisch] am Fenster.', 'نحجز هذه الطاولة بجانب النافذة.'],
      ['tragen', 'يرتدي', 'hat getragen', 'Trägst du heute [n:dieses Kleid]?', 'هل سترتدين هذا الفستان اليوم؟'],
      ['zurückgeben', 'يُرجع', 'hat zurückgegeben', 'Ich gebe [p:diese Schuhe] zurück.', 'سأُرجع هذا الحذاء.'],
      ['behalten', 'يحتفظ بـ', 'hat behalten', 'Ich behalte [m:diesen Mantel].', 'سأحتفظ بهذا المعطف.'],
      ['gehören', 'يكون ملكًا لـ', 'hat gehört', '[m:Welcher Schlüssel] gehört dir?', 'أيّ مفتاح لك؟']
    ],
    b1: [
      ['bevorzugen', 'يفضّل', 'hat bevorzugt', '[f:Welche Lösung] bevorzugen Sie?', 'أيّ حلّ تفضّل حضرتك؟'],
      ['sich interessieren für', 'يهتمّ بـ', 'hat sich interessiert', 'Für [m:welchen Beruf] interessierst du dich?', 'بأيّ مهنة تهتمّ؟'],
      ['beurteilen', 'يقيّم', 'hat beurteilt', 'Wie beurteilen Sie [f:diese Entwicklung]?', 'كيف تقيّم حضرتك هذا التطوّر؟'],
      ['sich bewerben um', 'يتقدّم لـ', 'hat sich beworben', 'Um [f:welche Stelle] haben Sie sich beworben?', 'لأيّ وظيفة تقدّمت حضرتك؟'],
      ['bezweifeln', 'يشكّ في', 'hat bezweifelt', 'Ich bezweifle [f:diese Aussage].', 'أشكّ في هذا الكلام.'],
      ['sich unterscheiden', 'يختلف', 'hat sich unterschieden', 'Wie unterscheiden sich [p:diese beiden Wörter]?', 'ما الفرق بين هاتين الكلمتين؟'],
      ['teilnehmen an', 'يشارك في', 'hat teilgenommen', 'An [m:welchem Kurs] nehmen Sie teil?', 'في أيّ دورة تشارك حضرتك؟'],
      ['zustimmen', 'يوافق على', 'hat zugestimmt', 'Ich stimme [m:diesem Vorschlag] zu.', 'أوافق على هذا الاقتراح.'],
      ['ablehnen', 'يرفض', 'hat abgelehnt', 'Warum lehnen Sie [n:dieses Angebot] ab?', 'لماذا ترفض حضرتك هذا العرض؟'],
      ['bestätigen', 'يؤكّد', 'hat bestätigt', 'Können Sie [m:diesen Termin] bestätigen?', 'هل يمكن لحضرتك أن تؤكّد هذا الموعد؟']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['mit', 'مع / بـ', 'Mit [m:welchem Zug] kommst du?', 'بأيّ قطار ستأتي؟', 'mit', 'mit + Dativ: welchem, welcher, welchen.'],
    ['von', 'من', 'Von [f:welcher Firma] kommt der Brief?', 'من أيّ شركة جاءت الرسالة؟', 'von', ''],
    ['seit', 'منذ', 'Seit [m:diesem Sommer] wohne ich in Hannover.', 'منذ هذا الصيف أسكن في هانوفر.', 'seit', ''],
    ['zu', 'إلى', 'Zu [m:welchem Arzt] gehst du?', 'إلى أيّ طبيب تذهب؟', 'zu', ''],
    ['für', 'لـ', 'Für [m:diesen Kurs] brauchst du ein Buch.', 'لهذه الدورة تحتاج إلى كتاب.', 'fuer', 'für + Akkusativ: diesen, diese, dieses.'],
    ['ohne', 'بدون', 'Ohne [n:dieses Formular] geht es nicht.', 'بدون هذه الاستمارة لا يمكن.', 'ohne', ''],
    ['in (Wo?)', 'في', 'In [f:welcher Stadt] wohnst du?', 'في أيّ مدينة تسكن؟', '', 'السؤال Wo? يعني Dativ.'],
    ['in (Wohin?)', 'إلى', 'In [n:welches Land] möchtest du reisen?', 'إلى أيّ بلد تودّ أن تسافر؟', '', 'السؤال Wohin? يعني Akkusativ.'],
    ['an', 'في (يوم)', 'An [m:welchem Tag] hast du Zeit?', 'في أيّ يوم عندك وقت؟', '', 'مع الأيام والتواريخ: an + Dativ.']
  ],
  praepHinweis: 'نختار نهاية welch- و dies- حسب الحالة التي يحتاج إليها حرف الجر، تمامًا كما نختار بين der و den و dem.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'welcher, welche, welches?', ar: 'اختر كلمة الاستفهام الصحيحة', niveau: 'A1', items: [
      { s: '___ Pullover gefällt dir?', o: ['Welcher', 'Welche', 'Welches'], a: 0, w: 'Pullover مذكر، وهو الفاعل ← welcher.' },
      { s: '___ Farbe hat dein Auto?', o: ['Welcher', 'Welche', 'Welches'], a: 1, w: 'Farbe مؤنث ← welche.' },
      { s: '___ Buch liest du gerade?', o: ['Welcher', 'Welche', 'Welches'], a: 2, w: 'Buch محايد ← welches.' },
      { s: '___ Schuhe kaufst du?', o: ['Welcher', 'Welche', 'Welchen'], a: 1, w: 'Schuhe جمع ← welche.' },
      { s: '___ Film möchtest du sehen?', o: ['Welcher', 'Welchen', 'Welches'], a: 1, w: 'Film مذكر ومفعول به ← welchen.' },
      { s: 'In ___ Stadt wohnst du?', o: ['welche', 'welcher', 'welchem'], a: 1, w: 'السؤال Wo? ← in + Dativ، و Stadt مؤنث ← welcher.' },
      { s: 'Mit ___ Bus fährst du?', o: ['welchen', 'welchem', 'welcher'], a: 1, w: 'mit + Dativ، و Bus مذكر ← welchem.' },
      { s: 'An ___ Tag hast du Zeit?', o: ['welchen', 'welchem', 'welcher'], a: 1, w: 'an + Dativ مع الأيام، و Tag مذكر ← welchem.' },
      { s: '___ Kinder sind deine?', o: ['Welche', 'Welcher', 'Welches'], a: 0, w: 'Kinder جمع ← welche.' },
      { s: '___ Zimmer ist frei?', o: ['Welcher', 'Welche', 'Welches'], a: 2, w: 'Zimmer محايد ← welches.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'dieser, diese, dieses …', ar: 'اكتب dies- بالنهاية الصحيحة', niveau: 'A1', items: [
      { s: 'Ich finde ___ Tisch sehr schön. (dies-)', a: ['diesen'], w: 'finden + Akkusativ، و Tisch مذكر ← diesen.' },
      { s: 'Ich nehme ___ Jacke. (dies-)', a: ['diese'], w: 'Jacke مؤنث ← diese.' },
      { s: 'Wie findest du ___ Hemd? (dies-)', a: ['dieses'], w: 'Hemd محايد ← dieses.' },
      { s: 'Ich kaufe ___ Rock. (dies-)', a: ['diesen'], w: 'Rock مذكر ومفعول به ← diesen.' },
      { s: 'Sind ___ Äpfel frisch? (dies-)', a: ['diese'], w: 'Äpfel جمع ← diese.' },
      { s: 'Mit ___ Zug fahre ich nach Berlin. (dies-)', a: ['diesem'], w: 'mit + Dativ، و Zug مذكر ← diesem.' },
      { s: 'In ___ Straße gibt es viele Cafés. (dies-)', a: ['dieser'], w: 'in + Dativ (Wo?)، و Straße مؤنث ← dieser.' },
      { s: 'Ich arbeite seit ___ Jahr hier. (dies-)', a: ['diesem'], w: 'seit + Dativ، و Jahr محايد ← diesem.' },
      { s: 'Hast du ___ Woche frei? (dies-)', a: ['diese'], w: 'تعبير زمن في الـ Akkusativ، و Woche مؤنث ← diese.' },
      { s: 'Kennst du ___ Leute? (dies-)', a: ['diese'], w: 'Leute جمع ← diese.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'Nominativ, Akkusativ oder Dativ?', ar: 'صنّف الكلمات المظلّلة', niveau: 'A1–A2',
      gruppen: ['Nominativ', 'Akkusativ', 'Dativ'], items: [
      { s: '*Dieser Film* ist spannend.', a: 0, w: 'ما المثير؟ الفيلم ← فاعل (Nominativ).' },
      { s: 'Ich kenne *diesen Film* nicht.', a: 1, w: 'kennen + Akkusativ ← diesen Film.' },
      { s: 'In *diesem Film* spielt Omar Sharif.', a: 2, w: 'in + Dativ (Wo?) ← diesem Film.' },
      { s: '*Welche Jacke* ist deine?', a: 0, w: 'welche Jacke هي الفاعل في الجملة ← Nominativ.' },
      { s: '*Welchen Kurs* besuchst du?', a: 1, w: 'besuchen + Akkusativ ← welchen Kurs.' },
      { s: 'Mit *welchem Bus* kommst du?', a: 2, w: 'mit + Dativ ← welchem Bus.' },
      { s: 'Wir wohnen seit *diesem Jahr* hier.', a: 2, w: 'seit + Dativ ← diesem Jahr.' },
      { s: 'Ich nehme *dieses Kleid*.', a: 1, w: 'nehmen + Akkusativ ← dieses Kleid.' },
      { s: '*Jedes Kind* bekommt ein Geschenk.', a: 0, w: 'jedes Kind هو الفاعل ← Nominativ.' },
      { s: 'Ich gehe *jeden Morgen* joggen.', a: 1, w: 'تعبير زمن بدون حرف جر ← Akkusativ.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'welch- oder was für ein?', ar: 'شيء محدّد أم نوع؟', niveau: 'A2', items: [
      { s: '___ Auto hast du? – Einen alten VW.', o: ['Was für ein', 'Welches', 'Welcher'], a: 0, w: 'نسأل عن النوع ← was für ein.' },
      { s: '___ Auto gehört dir, das rote oder das blaue?', o: ['Welches', 'Was für ein', 'Welcher'], a: 0, w: 'نختار من سيارتين معروفتين ← welches.' },
      { s: '___ Zimmer nehmen Sie: Nummer 12 oder 14?', o: ['Welches', 'Was für ein', 'Welcher'], a: 0, w: 'نختار من غرفتين معروفتين ← welches.' },
      { s: '___ Wohnung suchen Sie? – Eine große Wohnung mit Balkon.', o: ['Was für eine', 'Welcher', 'Was für ein'], a: 0, w: 'الجواب يصف النوع، و Wohnung مؤنث ← was für eine.' },
      { s: '___ Schuhe trägst du? – Sportschuhe.', o: ['Was für', 'Was für eine', 'Welcher'], a: 0, w: 'نسأل عن النوع في الجمع ← was für بدون ein.' },
      { s: 'In ___ Haus wohnst du? – In einem Hochhaus.', o: ['was für einem', 'was für ein', 'welcher'], a: 0, w: 'نسأل عن النوع، و in + Dativ (Wo?) ← in was für einem Haus.' },
      { s: '___ Tag ist heute? – Dienstag.', o: ['Welcher', 'Was für ein', 'Welchen'], a: 0, w: 'نسأل عن يوم محدّد من أيام الأسبوع ← welcher.' },
      { s: '___ Film ist das? – Ein Krimi.', o: ['Was für ein', 'Welchen', 'Was für einen'], a: 0, w: 'الجواب يذكر النوع، و Film هنا فاعل ← was für ein.' }
    ] },
    { id: 'u5', typ: 'mc', titel: 'der, die, das als Demonstrativ', ar: 'اختر ضمير الإشارة الصحيح', niveau: 'A2', items: [
      { s: 'Wie findest du den Rock? – ___ finde ich schön.', o: ['Den', 'Der', 'Dem'], a: 0, w: 'der Rock مفعول به ← den.' },
      { s: 'Kennst du die Frau? – Nein, ___ kenne ich nicht.', o: ['die', 'der', 'den'], a: 0, w: 'die Frau في الـ Akkusativ ← die.' },
      { s: 'Wo ist das Buch? – ___ liegt auf dem Tisch.', o: ['Das', 'Dem', 'Der'], a: 0, w: 'das Buch فاعل ← das.' },
      { s: 'Hilfst du Herrn Ali? – Ja, ___ helfe ich gern.', o: ['dem', 'den', 'der'], a: 0, w: 'helfen + Dativ، مذكر ← dem.' },
      { s: 'Hast du mit den Nachbarn gesprochen? – Ja, mit ___ habe ich gesprochen.', o: ['denen', 'den', 'die'], a: 0, w: 'mit + Dativ في الجمع ← denen.' },
      { s: 'Der Film war super! – Ja, ___ war wirklich gut.', o: ['der', 'den', 'dem'], a: 0, w: 'der Film فاعل ← der.' },
      { s: 'Gefällt dir die Wohnung? – Ja, ___ gefällt mir sehr.', o: ['die', 'der', 'den'], a: 0, w: 'die Wohnung فاعل ← die.' },
      { s: 'Gibst du Sara das Geld? – Nein, ___ gebe ich nichts.', o: ['der', 'die', 'dem'], a: 0, w: 'Sara مؤنث، والفعل geben يحتاج Dativ للشخص ← der.' }
    ] },
    { id: 'u6', typ: 'satzbau', titel: 'Sätze bauen', ar: 'رتّب الكلمات لتكوّن جملة صحيحة', niveau: 'A1–B1', items: [
      { w: ['Welchen', 'Film', 'möchtest', 'du', 'sehen'], p: '?', alt: [], ar: 'أيّ فيلم تودّ أن تشاهد؟', g: 'كلمة الاستفهام مع الاسم في البداية، ثم الفعل، والمصدر في الآخر.' },
      { w: ['Ich', 'nehme', 'diesen', 'Pullover', 'hier'], p: '.', alt: ['Diesen Pullover hier nehme ich'], ar: 'سآخذ هذه الكنزة هنا.', g: 'Pullover مذكر ومفعول به ← diesen.' },
      { w: ['In', 'welcher', 'Straße', 'wohnen', 'Sie'], p: '?', alt: [], ar: 'في أيّ شارع تسكن حضرتك؟', g: 'in + Dativ (Wo?) ← welcher Straße.' },
      { w: ['Was', 'für', 'ein', 'Handy', 'hast', 'du'], p: '?', alt: [], ar: 'ما نوع هاتفك؟', g: 'was für ein مع الاسم في أول السؤال، ثم الفعل.' },
      { w: ['Jeden', 'Abend', 'lese', 'ich', 'ein', 'Buch'], p: '.', alt: ['Ich lese jeden Abend ein Buch'], ar: 'أقرأ كتابًا كل مساء.', g: 'jeden Abend تعبير زمن في الـ Akkusativ.' },
      { w: ['Wir', 'wohnen', 'in', 'demselben', 'Haus'], p: '.', alt: ['In demselben Haus wohnen wir'], ar: 'نسكن في البيت نفسه.', g: 'in + Dativ (Wo?)، محايد ← demselben.' }
    ] },
    { id: 'u7', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A1–B1', items: [
      { s: 'Welche Film siehst du gern?', f: 0, k: 'Welchen', w: 'Film مذكر ومفعول به ← Welchen.' },
      { s: 'Ich kaufe dieser Tisch.', f: 2, k: 'diesen', w: 'Tisch مذكر ومفعول به ← diesen.' },
      { s: 'Dieses Lampe ist teuer.', f: 0, k: 'Diese', w: 'Lampe مؤنث ← Diese.' },
      { s: 'Mit welchen Zug fährst du?', f: 1, k: 'welchem', w: 'mit + Dativ، و Zug مذكر ← welchem.' },
      { s: 'Jede Kinder bekommen ein Eis.', f: 0, k: 'Alle', w: 'jeder للمفرد فقط، وفي الجمع ← Alle.' },
      { s: 'Was für einen Wohnung suchst du?', f: 2, k: 'eine', w: 'Wohnung مؤنث في الـ Akkusativ ← eine.' },
      { s: 'In dieses Haus wohnt meine Tante.', f: 1, k: 'diesem', w: 'Wo? ← in + Dativ، محايد: diesem.' },
      { s: 'Wir haben dieselben Lehrerin.', f: 2, k: 'dieselbe', w: 'Lehrerin مؤنث مفرد ← dieselbe.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'jeder, alle, manche, solche, derselbe', ar: 'اختر الكلمة الصحيحة', niveau: 'A2–B1', items: [
      { s: '___ Tag lerne ich zehn neue Wörter.', o: ['Jeden', 'Jeder', 'Alle'], a: 0, w: 'تعبير زمن في الـ Akkusativ، و Tag مذكر ← jeden.' },
      { s: '___ Teilnehmer bekommen ein Zertifikat.', o: ['Alle', 'Jeder', 'Jede'], a: 0, w: 'الفعل bekommen للجمع ← alle.' },
      { s: '___ Teilnehmer bekommt ein Zertifikat.', o: ['Jeder', 'Alle', 'Jedes'], a: 0, w: 'الفعل bekommt للمفرد، و Teilnehmer مذكر ← jeder.' },
      { s: '___ Leute stehen früh auf, andere schlafen lange.', o: ['Manche', 'Mancher', 'Jede'], a: 0, w: 'Leute جمع ← manche.' },
      { s: 'Bei ___ Hitze gehe ich nicht spazieren.', o: ['solcher', 'solche', 'solchen'], a: 0, w: 'bei + Dativ، و Hitze مؤنث ← solcher.' },
      { s: 'Ich habe ___ Probleme nie gehabt.', o: ['solche', 'solcher', 'solches'], a: 0, w: 'Probleme جمع في الـ Akkusativ ← solche.' },
      { s: 'In ___ Zimmer steht ein Fernseher.', o: ['jedem', 'jeden', 'jedes'], a: 0, w: 'in + Dativ (Wo?)، و Zimmer محايد ← jedem.' },
      { s: 'Sie hat ___ Schuhe wie ich.', o: ['dieselben', 'denselben', 'dieselbe'], a: 0, w: 'Schuhe جمع في الـ Akkusativ ← dieselben.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Im Kaufhaus', ar: 'في المتجر الكبير', niveau: 'A1', stimme: 'w',
      saetze: [
        'Am Samstag gehe ich mit meiner Freundin Hana ins Kaufhaus.',
        'Ich brauche eine Jacke für den Winter.',
        'Die Verkäuferin fragt: „[f:Welche Größe] brauchen Sie?“',
        'Ich antworte: „Größe 38, bitte.“',
        'Hana zeigt auf eine rote Jacke und sagt: „[f:Diese] steht dir bestimmt gut!“',
        'Aber [f:diese Jacke] kostet 120 Euro.',
        '[f:Welche Jacke] kaufe ich am Ende? [f:Die] blaue für 60 Euro!',
        'Mit [f:dieser Jacke] ist mir im Winter nicht kalt.'
      ],
      fragen: [
        { s: 'Was braucht die Sprecherin?', o: ['eine Jacke', 'einen Pullover', 'Schuhe'], a: 0, w: 'Ich brauche eine Jacke für den Winter.' },
        { s: 'Welche Größe braucht sie?', o: ['38', '36', '40'], a: 0, w: 'Größe 38, bitte.' },
        { s: 'Welche Form hast du gehört? „___ steht dir bestimmt gut!“', o: ['Diese', 'Dieser', 'Dieses'], a: 0, w: 'die Jacke مؤنث ← diese.' },
        { s: 'Welche Jacke kauft sie?', o: ['die blaue für 60 Euro', 'die rote für 120 Euro', 'keine'], a: 0, w: 'Die blaue für 60 Euro!' }
      ] },
    { id: 'h2', titel: 'Welcher Kurs passt zu mir?', ar: 'أيّ دورة تناسبني؟', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        'Ich möchte im Herbst einen Deutschkurs machen, aber [m:welchen Kurs] soll ich wählen?',
        'In [f:dieser Sprachschule] gibt es Abendkurse und Intensivkurse.',
        '[m:Jeder Kurs] dauert acht Wochen.',
        '[m:Was für einen Kurs] brauche ich?',
        'Ich arbeite tagsüber, deshalb kommt nur ein Abendkurs in Frage.',
        '[p:Manche Kollegen] haben mir [f:diese Schule] empfohlen.',
        'Sie haben [m:denselben Lehrer] gehabt und waren sehr zufrieden.',
        'An [m:welchem Tag] beginnt der Kurs? Am ersten Oktober.'
      ],
      fragen: [
        { s: 'Wie lange dauert jeder Kurs?', o: ['acht Wochen', 'vier Wochen', 'ein Jahr'], a: 0, w: 'Jeder Kurs dauert acht Wochen.' },
        { s: 'Was für einen Kurs braucht der Sprecher?', o: ['einen Abendkurs', 'einen Intensivkurs', 'einen Onlinekurs'], a: 0, w: 'Ich arbeite tagsüber, deshalb kommt nur ein Abendkurs in Frage.' },
        { s: 'Wer hat ihm die Schule empfohlen?', o: ['manche Kollegen', 'sein Lehrer', 'seine Frau'], a: 0, w: 'Manche Kollegen haben mir diese Schule empfohlen.' },
        { s: 'Welche Form hast du gehört? „Sie haben ___ Lehrer gehabt.“', o: ['denselben', 'derselbe', 'demselben'], a: 0, w: 'Lehrer مذكر ومفعول به ← denselben.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: '___ Bus fährt zum Bahnhof?', o: ['Welcher', 'Welchen', 'Welches'], a: 0, w: 'Bus مذكر، وهو الفاعل ← welcher.' },
    { typ: 'mc', s: '___ Kleid kaufst du?', o: ['Welches', 'Welcher', 'Welche'], a: 0, w: 'Kleid محايد ← welches.' },
    { typ: 'mc', s: 'Ich finde ___ Lampe sehr schön.', o: ['diese', 'dieser', 'diesen'], a: 0, w: 'Lampe مؤنث ← diese.' },
    { typ: 'mc', s: 'Mit ___ Zug kommst du?', o: ['welchem', 'welchen', 'welcher'], a: 0, w: 'mit + Dativ، مذكر ← welchem.' },
    { typ: 'mc', s: 'Kennst du ___ Mann dort?', o: ['diesen', 'dieser', 'diesem'], a: 0, w: 'kennen + Akkusativ، مذكر ← diesen.' },
    { typ: 'mc', s: '___ Wohnung suchen Sie? – Eine kleine mit Balkon.', o: ['Was für eine', 'Welcher', 'Was für einen'], a: 0, w: 'الجواب يصف النوع، و Wohnung مؤنث ← was für eine.' },
    { typ: 'mc', s: 'Die Schuhe sind schön! – Ja, ___ kaufe ich.', o: ['die', 'den', 'der'], a: 0, w: 'die Schuhe جمع في الـ Akkusativ ← die.' },
    { typ: 'mc', s: '___ Kind hat ein eigenes Zimmer.', o: ['Jedes', 'Jeder', 'Alle'], a: 0, w: 'Kind محايد مفرد ← jedes.' },
    { typ: 'mc', s: 'Kennst du die Nachbarn? – Ja, aber mit ___ spreche ich nicht.', o: ['denen', 'den', 'die'], a: 0, w: 'mit + Dativ في الجمع ← denen.' },
    { typ: 'mc', s: 'Bei ___ Wetter bleiben wir zu Hause.', o: ['solchem', 'solchen', 'solches'], a: 0, w: 'bei + Dativ، و Wetter محايد ← solchem.' },
    { typ: 'mc', s: 'Wir arbeiten in ___ Firma.', o: ['derselben', 'dieselbe', 'demselben'], a: 0, w: 'in + Dativ (Wo?)، و Firma مؤنث ← derselben.' },
    { typ: 'mc', s: 'In ___ Land möchtest du reisen?', o: ['welches', 'welchem', 'welcher'], a: 0, w: 'Wohin? ← in + Akkusativ، و Land محايد ← welches.' },
    { typ: 'luecke', s: 'Ich nehme ___ Rock. (dies-)', a: ['diesen'], w: 'Rock مذكر ومفعول به ← diesen.' },
    { typ: 'luecke', s: 'In ___ Stadt wohnst du? (welch-)', a: ['welcher'], w: 'in + Dativ (Wo?)، مؤنث ← welcher.' },
    { typ: 'luecke', s: 'Hast du ___ Buch gelesen? (dies-)', a: ['dieses'], w: 'Buch محايد ← dieses.' },
    { typ: 'luecke', s: 'Ich trinke ___ Morgen Tee. (jed-)', a: ['jeden'], w: 'تعبير زمن في الـ Akkusativ، مذكر ← jeden.' },
    { typ: 'luecke', s: 'Seit ___ Woche lerne ich mehr. (dies-)', a: ['dieser'], w: 'seit + Dativ، مؤنث ← dieser.' },
    { typ: 'luecke', s: 'Mit ___ Kollegen arbeitest du? (welch-, Plural)', a: ['welchen'], w: 'mit + Dativ، جمع ← welchen.' },
    { typ: 'luecke', s: 'Wir haben ___ Hobby. (derselbe, neutral)', a: ['dasselbe'], w: 'Hobby محايد في الـ Akkusativ ← dasselbe.' },
    { typ: 'luecke', s: 'Was für ___ Auto fährst du? (ein)', a: ['ein'], w: 'Auto محايد في الـ Akkusativ ← ein.' }
  ]
};
