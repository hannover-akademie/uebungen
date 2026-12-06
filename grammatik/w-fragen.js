/* Grammatiktrainer – Modul Fragen mit Fragewort (A1–B1, Einheit 9)
   W-Wörter, Position, wer/wen/wem, wie + Adjektiv, wo/woher/wohin, Präposition + W-Wort, welcher / was für ein, wo(r)- (Ausblick) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['w-fragen'] = {
  id: 'w-fragen', titel: 'Fragen mit Fragewort', ar: 'أسئلة بأداة استفهام', niveau: 'A1–B1',
  intro: 'السؤال بأداة استفهام (W-Frage) يبدأ بكلمة استفهام، وأغلبها يبدأ بحرف W. وبعدها مباشرة يأتي الفعل المصرّف، ثم الفاعل. ستتعلّم هنا كل أدوات الاستفهام، من المستوى A1 حتى B1، وكيف نكوّن السؤال الصحيح، وكيف نجيب عنه.',
  tabVerben: ['❔', 'أدوات الاستفهام'],
  tabPraep: ['🧭', 'wo / woher / wohin'],
  verbenTitel: 'Alle Fragewörter',
  verbenAr: 'كل أدوات الاستفهام حسب المستوى',
  verbenText: 'في العمود الثالث نوع الإجابة المتوقّعة.',
  verbenSuche: 'Fragewort suchen … · ابحث عن أداة استفهام',
  praepTitel: 'Fragen nach Ort und Richtung',
  praepAr: 'السؤال عن المكان والاتجاه',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. أدوات الاستفهام بخط عريض. ثم أجب عن الأسئلة. يمكنك إخفاء النص لتتدرّب على الفهم بالسمع فقط.',

  erklaerung: [
    { titel: 'W-Wort + Verb + Subjekt', ar: 'ترتيب السؤال', svg: 'w-fragen',
      text: 'أداة الاستفهام في المكان الأول، والفعل المصرّف في المكان الثاني، ثم الفاعل. وفي آخر السؤال علامة الاستفهام. وفي الرسم أهم أدوات الاستفهام مع معناها.',
      bsp: [['**Woher** kommst du?', 'من أين أنت؟'],
            ['**Was** machen Sie beruflich?', 'ماذا تعمل؟'],
            ['**Wann** beginnt der Kurs?', 'متى تبدأ الدورة؟']] },
    { titel: 'Die Satzklammer bleibt', ar: 'القوس يبقى', svg: '',
      text: 'إذا كان في السؤال فعل ناقص أو فعل منفصل أو Perfekt، فالجزء الثاني يذهب إلى آخر السؤال كما في الجملة الخبرية.',
      bsp: [['**Wann** stehst du morgen **auf**?', 'متى تستيقظ غدًا؟'],
            ['**Was** möchten Sie **trinken**?', 'ماذا تودّ أن تشرب؟'],
            ['**Wo** hast du Deutsch **gelernt**?', 'أين تعلّمت الألمانية؟']] },
    { titel: 'wer – wen – wem', ar: 'مَن بالحالات الثلاث', svg: '',
      text: 'كلمة wer تسأل عن الفاعل. وإذا سألنا عن المفعول به في الـ Akkusativ نقول wen، وفي الـ Dativ نقول wem. والإجابة تأتي في نفس الحالة.',
      bsp: [['**Wer** ist das? – Das ist [m:mein Bruder].', 'مَن هذا؟ – هذا أخي.'],
            ['**Wen** besuchst du? – [f:Meine Tante].', 'مَن تزور؟ – عمتي.'],
            ['**Wem** gehört das Handy? – [m:Dem Lehrer].', 'لِمن هذا الهاتف؟ – للمعلّم.']] },
    { titel: 'wie + Adjektiv / Adverb', ar: 'wie مع صفة', svg: '',
      text: 'نستطيع أن نضع بعد wie صفة أو ظرفًا لنسأل بدقة، مثل: wie alt للعمر، و wie lange للمدة، و wie oft للتكرار، و wie viel للكمية.',
      bsp: [['**Wie alt** ist deine Tochter?', 'كم عمر ابنتك؟'],
            ['**Wie lange** wohnen Sie schon in Hannover?', 'منذ متى تسكن في هانوفر؟'],
            ['**Wie oft** gehst du zum Sport?', 'كم مرة تذهب إلى الرياضة؟']] },
    { titel: 'wie viel oder wie viele?', ar: 'الكمية والعدد', svg: '',
      text: 'نستخدم wie viel مع الأشياء التي لا تُعدّ، مثل الماء والمال والوقت. ونستخدم wie viele مع الأشياء المعدودة في الجمع.',
      bsp: [['**Wie viel** kostet das?', 'بكم هذا؟'],
            ['**Wie viel** Zeit hast du?', 'كم عندك من الوقت؟'],
            ['**Wie viele** Kinder haben Sie?', 'كم طفلًا عندك؟']] },
    { titel: 'Präposition + W-Wort', ar: 'حرف جرّ مع أداة الاستفهام (A2)', svg: '',
      text: 'إذا كان الفعل يحتاج إلى حرف جرّ، فحرف الجرّ يأتي قبل أداة الاستفهام في المكان الأول. ومع الأشخاص نستخدم wem أو wen بعد حرف الجرّ.',
      bsp: [['**Mit wem** fährst du in Urlaub?', 'مع مَن تسافر في الإجازة؟'],
            ['**Für wen** ist das Geschenk?', 'لمن الهدية؟'],
            ['**Seit wann** lernst du Deutsch?', 'منذ متى تتعلّم الألمانية؟']] },
    { titel: 'welcher und was für ein', ar: 'أيّ؟ وأيّ نوع؟ (A1–A2)', svg: '',
      text: 'نستخدم welcher عندما نختار من أشياء معروفة. ونستخدم was für ein عندما نسأل عن النوع أو الصفة. وكلاهما يأخذ نهايات حسب الجنس والحالة، والتفاصيل في الدرس 19.',
      bsp: [['**Welchen** Pullover nimmst du, den roten oder den blauen?', 'أيّ بلوفر تأخذ، الأحمر أم الأزرق؟'],
            ['**Was für ein** Auto hast du? – Einen kleinen Opel.', 'ما نوع سيارتك؟ – أوبل صغيرة.'],
            ['**Welche** Sprachen sprechen Sie?', 'أيّ لغات تتحدّث؟']] },
    { titel: 'wo(r) + Präposition', ar: 'السؤال عن الأشياء مع حرف جرّ (B1)', svg: '',
      text: 'مع الأشياء لا نقول «mit was» في اللغة الرسمية، بل نضع wo قبل حرف الجرّ، مثل womit. وإذا بدأ حرف الجرّ بحرف علّة نضيف r، مثل worauf. والتفاصيل في الدرس 54.',
      bsp: [['**Womit** fährst du zur Arbeit? – Mit dem Bus.', 'بماذا تذهب إلى العمل؟ – بالباص.'],
            ['**Worauf** wartest du? – Auf den Bus.', 'ماذا تنتظر؟ – الباص.'],
            ['**Worüber** sprecht ihr? – Über die Prüfung.', 'عمّ تتحدّثون؟ – عن الامتحان.']] }
  ],

  tabellen: [
    { titel: 'Fragewörter und Antworten', ar: 'أداة الاستفهام والإجابة',
      kopf: ['Fragewort', 'fragt nach', 'Beispiel', 'Antwort'],
      zeilen: [['wer?', 'Person (Nominativ)', 'Wer kommt heute?', 'Herr Saleh.'], ['wen?', 'Person (Akkusativ)', 'Wen rufst du an?', 'Meinen Vater.'], ['wem?', 'Person (Dativ)', 'Wem hilfst du?', 'Meiner Mutter.'],
               ['was?', 'Sache, Handlung', 'Was kaufst du?', 'Brot.'], ['wo?', 'Ort', 'Wo wohnst du?', 'In Linden.'], ['woher?', 'Herkunft', 'Woher kommst du?', 'Aus Ägypten.'], ['wohin?', 'Richtung, Ziel', 'Wohin gehst du?', 'Zum Arzt.'],
               ['wann?', 'Zeitpunkt', 'Wann kommst du?', 'Um 8 Uhr.'], ['wie?', 'Art und Weise', 'Wie fährst du?', 'Mit dem Bus.'], ['warum?', 'Grund', 'Warum lernst du Deutsch?', 'Weil ich hier arbeite.'], ['welcher?', 'Auswahl', 'Welches Kleid?', 'Das grüne.']] },
    { titel: 'wie + …', ar: 'أسئلة مركّبة مع wie',
      kopf: ['Frage', 'بالعربية', 'Beispiel'],
      zeilen: [['Wie alt …?', 'كم عمر …؟', 'Wie alt bist du?'], ['Wie spät ist es?', 'كم الساعة؟', 'Es ist halb drei.'], ['Um wie viel Uhr …?', 'في أي ساعة …؟', 'Um wie viel Uhr beginnt der Film?'], ['Wie lange …?', 'كم من الوقت؟ / منذ متى؟', 'Wie lange dauert der Kurs?'],
               ['Wie oft …?', 'كم مرة …؟', 'Wie oft trainierst du?'], ['Wie viel …?', 'كم (كمية / سعر)؟', 'Wie viel Geld brauchst du?'], ['Wie viele …?', 'كم (عدد)؟', 'Wie viele Geschwister hast du?'], ['Wie weit …?', 'كم المسافة؟', 'Wie weit ist es bis zum Bahnhof?'], ['Wie groß …?', 'كم الحجم / الطول؟', 'Wie groß ist die Wohnung?']] },
    { titel: 'Präposition + Fragewort', ar: 'حرف الجرّ مع أداة الاستفهام',
      kopf: ['Person', 'Sache (B1)', 'Zeit', 'Niveau'],
      zeilen: [['mit wem?', 'womit?', 'seit wann?', 'A2'], ['für wen?', 'wofür?', 'bis wann?', 'A2'], ['an wen?', 'woran?', 'ab wann?', 'A2–B1'], ['von wem?', 'wovon?', 'von wann bis wann?', 'A2–B1'], ['über wen?', 'worüber?', 'wie lange?', 'B1'], ['auf wen?', 'worauf?', '–', 'B1']],
      hinweis: 'مع الأشخاص: حرف جرّ + wen أو wem. ومع الأشياء: wo أو wor + حرف الجرّ.' },
    { titel: 'Synonyme für warum', ar: 'كلمات بمعنى لماذا',
      kopf: ['Fragewort', 'Stil', 'Beispiel'],
      zeilen: [['warum?', 'neutral', 'Warum bist du müde?'], ['wieso?', 'gesprochen', 'Wieso kommst du so spät?'], ['weshalb?', 'formell (B1)', 'Weshalb haben Sie gekündigt?'], ['wozu?', 'Ziel (B1)', 'Wozu brauchst du das Geld?']] }
  ],

  // [Fragewort, Arabisch, Antwort, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['wer?', 'مَن؟', 'eine Person', '**Wer** ist deine Lehrerin?', 'مَن معلّمتك؟'],
      ['was?', 'ماذا؟ / ما؟', 'eine Sache', '**Was** ist das?', 'ما هذا؟'],
      ['wo?', 'أين؟', 'ein Ort', '**Wo** ist die Toilette?', 'أين الحمّام؟'],
      ['woher?', 'من أين؟', 'Herkunft', '**Woher** kommen Sie?', 'من أين أنت؟'],
      ['wohin?', 'إلى أين؟', 'ein Ziel', '**Wohin** fährt dieser Bus?', 'إلى أين يذهب هذا الباص؟'],
      ['wann?', 'متى؟', 'eine Zeit', '**Wann** hast du Geburtstag?', 'متى عيد ميلادك؟'],
      ['wie?', 'كيف؟', 'Art und Weise', '**Wie** heißen Sie?', 'ما اسمك؟'],
      ['wie alt?', 'كم العمر؟', 'Alter', '**Wie alt** sind Ihre Kinder?', 'كم أعمار أطفالك؟'],
      ['wie viel?', 'كم؟ (سعر، كمية)', 'Menge, Preis', '**Wie viel** kosten die Tomaten?', 'بكم الطماطم؟'],
      ['wie viele?', 'كم؟ (عدد)', 'Anzahl', '**Wie viele** Personen sind Sie?', 'كم شخصًا أنتم؟'],
      ['wie spät?', 'كم الساعة؟', 'Uhrzeit', '**Wie spät** ist es?', 'كم الساعة؟'],
      ['um wie viel Uhr?', 'في أي ساعة؟', 'Uhrzeit', '**Um wie viel Uhr** öffnet die Bank?', 'في أي ساعة يفتح البنك؟'],
      ['warum?', 'لماذا؟', 'Grund', '**Warum** lernst du Deutsch?', 'لماذا تتعلّم الألمانية؟'],
      ['welcher / welche / welches?', 'أيّ؟', 'Auswahl', '**Welche** Farbe magst du?', 'أيّ لون تحب؟'],
      ['wen?', 'مَن؟ (مفعول به)', 'Person, Akkusativ', '**Wen** fragst du?', 'مَن تسأل؟'],
      ['wem?', 'لِمن؟ (Dativ)', 'Person, Dativ', '**Wem** schreibst du?', 'لِمن تكتب؟']
    ],
    a2: [
      ['wie lange?', 'كم المدة؟', 'Dauer', '**Wie lange** dauert die Fahrt?', 'كم تستغرق الرحلة؟'],
      ['wie oft?', 'كم مرة؟', 'Häufigkeit', '**Wie oft** rufst du deine Eltern an?', 'كم مرة تتصل بوالديك؟'],
      ['seit wann?', 'منذ متى؟', 'Beginn bis jetzt', '**Seit wann** bist du in Deutschland?', 'منذ متى أنت في ألمانيا؟'],
      ['bis wann?', 'حتى متى؟', 'Ende', '**Bis wann** muss ich das Formular abgeben?', 'حتى متى يجب أن أسلّم الاستمارة؟'],
      ['ab wann?', 'ابتداءً من متى؟', 'Beginn', '**Ab wann** ist die Wohnung frei?', 'ابتداءً من متى تكون الشقة فارغة؟'],
      ['mit wem?', 'مع مَن؟', 'Person', '**Mit wem** wohnst du zusammen?', 'مع مَن تسكن؟'],
      ['für wen?', 'لِمن؟', 'Person', '**Für wen** kaufst du die Blumen?', 'لِمن تشتري الزهور؟'],
      ['was für ein?', 'ما نوع …؟', 'Art, Eigenschaft', '**Was für eine** Wohnung suchen Sie?', 'أيّ نوع من الشقق تبحث عنه؟'],
      ['wieso?', 'لماذا؟ (عامية)', 'Grund', '**Wieso** bist du so spät?', 'لماذا تأخّرت هكذا؟'],
      ['wie weit?', 'كم المسافة؟', 'Entfernung', '**Wie weit** ist es bis zum Zentrum?', 'كم المسافة إلى وسط المدينة؟'],
      ['wie groß?', 'كم الحجم / الطول؟', 'Größe', '**Wie groß** ist dein Sohn?', 'كم طول ابنك؟']
    ],
    b1: [
      ['wessen?', 'لِمن؟ (Genitiv)', 'Besitzer', '**Wessen** Tasche ist das?', 'حقيبة مَن هذه؟'],
      ['weshalb?', 'لأيّ سبب؟ (رسمي)', 'Grund', '**Weshalb** haben Sie die Stelle gewechselt?', 'لأي سبب غيّرت الوظيفة؟'],
      ['wozu?', 'لأيّ غرض؟', 'Ziel, Zweck', '**Wozu** brauchen Sie die Bescheinigung?', 'لأي غرض تحتاج الشهادة؟'],
      ['womit?', 'بماذا؟', 'Mittel', '**Womit** hast du das Loch repariert?', 'بماذا أصلحت الثقب؟'],
      ['worauf?', 'على ماذا؟ / ماذا (تنتظر)؟', 'Sache', '**Worauf** freust du dich?', 'ماذا تنتظر بفرح؟'],
      ['worüber?', 'عن ماذا؟', 'Thema', '**Worüber** ärgerst du dich?', 'ممّ تنزعج؟'],
      ['wofür?', 'لأي شيء؟', 'Zweck, Sache', '**Wofür** interessieren Sie sich?', 'بماذا تهتم؟'],
      ['woran?', 'بماذا / في ماذا؟', 'Sache', '**Woran** denkst du gerade?', 'بماذا تفكّر الآن؟'],
      ['wovon?', 'عن ماذا / من ماذا؟', 'Sache', '**Wovon** träumst du?', 'بماذا تحلم؟'],
      ['inwiefern?', 'إلى أي حدّ؟', 'Ausmaß', '**Inwiefern** hat sich Ihr Leben verändert?', 'إلى أي حد تغيّرت حياتك؟'],
      ['wie lange schon?', 'منذ متى بالفعل؟', 'Dauer bis jetzt', '**Wie lange** arbeiten Sie **schon** hier?', 'منذ متى تعمل هنا؟']
    ]
  },

  // [Fragewort, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['wo? + Dativ', 'أين؟ (المكان)', '**Wo** bist du? – Im Park.', 'أين أنت؟ – في الحديقة.', '', 'مع أفعال ثابتة مثل wohnen.'],
    ['wohin? + Akkusativ', 'إلى أين؟ (الاتجاه)', '**Wohin** gehst du? – In den Park.', 'إلى أين تذهب؟ – إلى الحديقة.', '', 'مع أفعال الحركة مثل fahren.'],
    ['woher? + Dativ', 'من أين؟ (المصدر)', '**Woher** kommst du? – Aus dem Park.', 'من أين أتيت؟ – من الحديقة.', '', 'غالبًا مع aus أو von.'],
    ['wo? – bei / in', 'عند / في', '**Wo** warst du? – Beim Arzt.', 'أين كنت؟ – عند الطبيب.', '', ''],
    ['wohin? – zu / nach', 'إلى', '**Wohin** fährst du? – Nach Kairo. / Zu meiner Oma.', 'إلى أين تسافر؟ – إلى القاهرة. / إلى جدتي.', '', 'nach مع المدن والدول، و zu مع الأشخاص والأماكن.'],
    ['woher? – aus / von', 'من', '**Woher** kommst du gerade? – Vom Supermarkt.', 'من أين أتيت الآن؟ – من السوبرماركت.', '', 'aus من الداخل أو من بلد، و von من شخص أو مكان.'],
    ['Wo … hin? (gesprochen)', 'إلى أين؟ (عامية)', '**Wo** gehst du **hin**?', 'إلى أين تذهب؟', '', 'في الكلام نفصل wohin أحيانًا.'],
    ['Wo … her? (gesprochen)', 'من أين؟ (عامية)', '**Wo** kommst du **her**?', 'من أين أنت؟', '', '']
  ],
  praepHinweis: 'قاعدة سهلة: مكان ثابت = wo. حركة نحو هدف = wohin. نقطة البداية أو الأصل = woher.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welches Fragewort?', ar: 'اختر أداة الاستفهام', niveau: 'A1', items: [
      { s: '___ heißen Sie? – Ich heiße Amal.', o: ['Wie', 'Was', 'Wer'], a: 0, w: 'الاسم ← Wie heißen Sie?' },
      { s: '___ kommen Sie? – Aus Ägypten.', o: ['Woher', 'Wo', 'Wohin'], a: 0, w: 'الأصل ← woher.' },
      { s: '___ wohnst du? – In Hannover.', o: ['Wo', 'Wohin', 'Woher'], a: 0, w: 'مكان ← wo.' },
      { s: '___ ist das? – Das ist mein Mann.', o: ['Wer', 'Was', 'Wen'], a: 0, w: 'شخص (فاعل) ← wer.' },
      { s: '___ machst du am Wochenende? – Ich besuche Freunde.', o: ['Was', 'Wie', 'Wer'], a: 0, w: 'نشاط ← was.' },
      { s: '___ beginnt der Film? – Um 20 Uhr.', o: ['Wann', 'Wie', 'Wo'], a: 0, w: 'زمن ← wann.' },
      { s: '___ fährst du? – Nach Berlin.', o: ['Wohin', 'Wo', 'Woher'], a: 0, w: 'اتجاه ← wohin.' },
      { s: '___ kommst du nicht? – Weil ich krank bin.', o: ['Warum', 'Wann', 'Wie'], a: 0, w: 'سبب ← warum.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Frage zur Antwort', ar: 'اكتب أداة الاستفهام المناسبة للإجابة', niveau: 'A1', items: [
      { s: '___ alt bist du? – 25.', a: ['Wie'], w: 'Wie alt?' },
      { s: '___ kostet das Brot? – 2 Euro.', a: ['Wie viel'], w: 'Wie viel?' },
      { s: '___ Geschwister hast du? – Drei.', a: ['Wie viele'], w: 'عدد ← Wie viele?' },
      { s: '___ spät ist es? – Es ist acht Uhr.', a: ['Wie'], w: 'Wie spät?' },
      { s: '___ Sprachen sprichst du? – Arabisch und Deutsch.', a: ['Welche'], w: 'اختيار ← Welche?' },
      { s: '___ besuchst du heute? – Meine Oma.', a: ['Wen'], w: 'شخص (Akkusativ) ← wen.' },
      { s: '___ hilfst du? – Meinem Nachbarn.', a: ['Wem'], w: 'شخص (Dativ) ← wem.' },
      { s: '___ ist dein Lieblingsessen? – Molokhia.', a: ['Was'], w: 'شيء ← was.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'Wo, wohin oder woher?', ar: 'صنّف الأسئلة', niveau: 'A1',
      gruppen: ['wo?', 'wohin?', 'woher?'], items: [
      { s: '___ *wohnst* du?', a: 0, w: 'مكان ← wo.' },
      { s: '___ *fährst* du im Urlaub?', a: 1, w: 'اتجاه ← wohin.' },
      { s: '___ *kommst* du? (Heimat)', a: 2, w: 'أصل ← woher.' },
      { s: '___ *arbeitet* dein Mann?', a: 0, w: 'مكان ← wo.' },
      { s: '___ *gehst* du jetzt?', a: 1, w: 'اتجاه ← wohin.' },
      { s: '___ *ist* meine Brille?', a: 0, w: 'مكان ← wo.' },
      { s: '___ *stammt* deine Familie?', a: 2, w: 'أصل ← woher.' },
      { s: '___ *fliegt* das Flugzeug?', a: 1, w: 'اتجاه ← wohin.' },
      { s: '___ *hast* du die Information?', a: 2, w: 'مصدر ← woher.' },
      { s: '___ *treffen* wir uns?', a: 0, w: 'مكان ← wo.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Fragen bauen', ar: 'رتّب الكلمات لتكوّن سؤالًا صحيحًا', niveau: 'A1–A2', items: [
      { w: ['Wo', 'wohnen', 'Sie'], p: '?', alt: [], ar: 'أين تسكن؟', g: 'W-Wort + الفعل + الفاعل.' },
      { w: ['Was', 'trinkst', 'du', 'gern'], p: '?', alt: [], ar: 'ماذا تحب أن تشرب؟', g: 'الفعل في المكان الثاني.' },
      { w: ['Wann', 'fängt', 'der', 'Unterricht', 'an'], p: '?', alt: [], ar: 'متى يبدأ الدرس؟', g: 'السابقة في الآخر.' },
      { w: ['Wie', 'lange', 'lernst', 'du', 'schon', 'Deutsch'], p: '?', alt: [], ar: 'منذ متى تتعلّم الألمانية؟', g: 'Wie lange معًا في المكان الأول.' },
      { w: ['Mit', 'wem', 'gehst', 'du', 'ins', 'Kino'], p: '?', alt: [], ar: 'مع مَن تذهب إلى السينما؟', g: 'حرف الجرّ + wem في المكان الأول.' },
      { w: ['Was', 'hast', 'du', 'gestern', 'gemacht'], p: '?', alt: [], ar: 'ماذا فعلت أمس؟', g: 'Perfekt: التصريف الثالث في الآخر.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A1–A2', items: [
      { s: 'Wo wohnt du jetzt?', f: 1, k: 'wohnst', w: 'du ← wohnst.' },
      { s: 'Wohin kommst du? – Aus Syrien.', f: 0, k: 'Woher', w: 'الأصل ← woher.' },
      { s: 'Wie viel Kinder haben Sie?', f: 1, k: 'viele', w: 'عدد ← wie viele.' },
      { s: 'Wer hast du gestern getroffen?', f: 0, k: 'Wen', w: 'مفعول به ← wen.' },
      { s: 'Wo gehst du heute Abend? – Ins Kino.', f: 0, k: 'Wohin', w: 'اتجاه ← wohin.' },
      { s: 'Wen gehört das Fahrrad?', f: 0, k: 'Wem', w: 'gehören + Dativ ← wem.' },
      { s: 'Wie alt hast du? – Ich bin 30.', f: 2, k: 'bist', w: 'العمر مع sein.' },
      { s: 'Was Uhr ist es?', f: 0, k: 'Wie viel', w: 'Wie viel Uhr ist es?' }
    ] },
    { id: 'u6', typ: 'mc', titel: 'wer, wen oder wem?', ar: 'اختر الحالة الصحيحة', niveau: 'A1–A2', items: [
      { s: '___ wohnt neben dir?', o: ['Wer', 'Wen', 'Wem'], a: 0, w: 'فاعل ← wer.' },
      { s: '___ rufst du an?', o: ['Wen', 'Wer', 'Wem'], a: 0, w: 'anrufen + Akkusativ ← wen.' },
      { s: '___ gibst du das Buch?', o: ['Wem', 'Wen', 'Wer'], a: 0, w: 'geben + Dativ (الشخص) ← wem.' },
      { s: '___ hat das gesagt?', o: ['Wer', 'Wem', 'Wen'], a: 0, w: 'فاعل ← wer.' },
      { s: '___ gefällt der Film nicht?', o: ['Wem', 'Wen', 'Wer'], a: 0, w: 'gefallen + Dativ ← wem.' },
      { s: '___ siehst du dort?', o: ['Wen', 'Wem', 'Wer'], a: 0, w: 'sehen + Akkusativ ← wen.' },
      { s: 'Mit ___ sprichst du?', o: ['wem', 'wen', 'wer'], a: 0, w: 'mit + Dativ ← wem.' },
      { s: 'Für ___ ist der Kuchen?', o: ['wen', 'wem', 'wer'], a: 0, w: 'für + Akkusativ ← wen.' }
    ] },
    { id: 'u7', typ: 'mc', titel: 'Zeit, Dauer, Häufigkeit', ar: 'الزمن والمدة والتكرار', niveau: 'A2', items: [
      { s: '___ bist du in Deutschland? – Seit zwei Jahren.', o: ['Seit wann', 'Wann', 'Wie oft'], a: 0, w: 'seit ← Seit wann?' },
      { s: '___ dauert der Kurs? – Sechs Monate.', o: ['Wie lange', 'Wann', 'Seit wann'], a: 0, w: 'مدة ← Wie lange?' },
      { s: '___ gehst du schwimmen? – Zweimal pro Woche.', o: ['Wie oft', 'Wie lange', 'Wann'], a: 0, w: 'تكرار ← Wie oft?' },
      { s: '___ hast du Urlaub? – Bis Freitag.', o: ['Bis wann', 'Seit wann', 'Wie oft'], a: 0, w: 'bis ← Bis wann?' },
      { s: '___ kann ich die Wohnung haben? – Ab 1. Mai.', o: ['Ab wann', 'Bis wann', 'Wie lange'], a: 0, w: 'ab ← Ab wann?' },
      { s: '___ fährt der Zug ab? – Um 14:10 Uhr.', o: ['Um wie viel Uhr', 'Wie spät', 'Wie lange'], a: 0, w: 'وقت محدّد ← Um wie viel Uhr?' },
      { s: '___ ist es? – Viertel nach zwei.', o: ['Wie spät', 'Wann', 'Wie lange'], a: 0, w: 'الساعة الآن ← Wie spät ist es?' },
      { s: '___ kommst du zurück? – Nächste Woche.', o: ['Wann', 'Wie oft', 'Seit wann'], a: 0, w: 'زمن ← Wann?' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'welcher, was für ein, wo(r)-', ar: 'تمرين شامل', niveau: 'A2–B1', items: [
      { s: '___ Bluse gefällt dir besser, die rote oder die weiße?', o: ['Welche', 'Was für eine', 'Wie'], a: 0, w: 'اختيار من معروف ← welche.' },
      { s: '___ Wohnung suchen Sie? – Eine helle mit Balkon.', o: ['Was für eine', 'Welche', 'Wo'], a: 0, w: 'نوع ← was für eine.' },
      { s: '___ wartest du? – Auf meine Freundin.', o: ['Auf wen', 'Worauf', 'Wo'], a: 0, w: 'شخص ← auf wen.' },
      { s: '___ wartest du? – Auf den Bus.', o: ['Worauf', 'Auf wen', 'Auf was'], a: 0, w: 'شيء ← worauf.' },
      { s: '___ interessierst du dich? – Für Fußball.', o: ['Wofür', 'Für wen', 'Was'], a: 0, w: 'شيء ← wofür.' },
      { s: '___ Auto ist das? – Das ist das Auto von Herrn Becker.', o: ['Wessen', 'Wem', 'Wer'], a: 0, w: 'ملكية ← wessen (B1).' },
      { s: '___ brauchen Sie die Kopie? – Für den Antrag.', o: ['Wozu', 'Wo', 'Wann'], a: 0, w: 'غرض ← wozu.' },
      { s: '___ sprecht ihr? – Über den Urlaub.', o: ['Worüber', 'Über wen', 'Wohin'], a: 0, w: 'شيء ← worüber.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Das erste Gespräch', ar: 'أول محادثة', niveau: 'A1', stimme: 'w',
      saetze: [
        'Hallo! Ich bin Sara. **Wie** heißt du?',
        'Ich heiße Youssef. **Woher** kommst du, Sara?',
        'Ich komme aus Deutschland, aus Bremen. Und du?',
        'Ich komme aus Ägypten, aus Mansoura. **Wo** wohnst du jetzt?',
        'In Hannover, in der Südstadt. **Was** machst du hier in der Schule?',
        'Ich lerne Deutsch, der Kurs beginnt um neun. **Wann** beginnt dein Kurs?',
        'Um zehn. **Wie viele** Leute sind in deinem Kurs?',
        'Fünfzehn. Und **warum** lernst du Deutsch? – Weil ich hier als Ingenieur arbeiten möchte.'
      ],
      fragen: [
        { s: 'Woher kommt Sara?', o: ['aus Bremen', 'aus Hannover', 'aus Mansoura'], a: 0, w: 'Ich komme aus Deutschland, aus Bremen.' },
        { s: 'Wo wohnt Sara jetzt?', o: ['in der Südstadt', 'in Bremen', 'in Linden'], a: 0, w: 'In Hannover, in der Südstadt.' },
        { s: 'Wann beginnt Youssefs Kurs?', o: ['um neun', 'um zehn', 'um acht'], a: 0, w: 'der Kurs beginnt um neun.' },
        { s: 'Warum lernt Youssef Deutsch?', o: ['Er möchte als Ingenieur arbeiten.', 'Er möchte studieren.', 'Seine Frau ist Deutsche.'], a: 0, w: 'Weil ich hier als Ingenieur arbeiten möchte.' }
      ] },
    { id: 'h2', titel: 'Am Telefon mit der Vermieterin', ar: 'مكالمة مع المؤجّرة', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        'Guten Tag, ich rufe wegen der Wohnung an. **Wie groß** ist sie denn?',
        'Sie hat drei Zimmer und ist 75 Quadratmeter groß.',
        '**Wie viel** kostet die Miete mit Nebenkosten?',
        '850 Euro warm. **Wie viele** Personen sind Sie?',
        'Wir sind vier: meine Frau, zwei Kinder und ich. **Ab wann** ist die Wohnung frei?',
        'Ab dem ersten März. **Was für eine** Arbeit haben Sie?',
        'Ich bin Krankenpfleger. **Wann** kann ich die Wohnung besichtigen?',
        'Am Samstag um elf. Und **worauf** müssen wir achten? – Auf die Hausordnung, die schicke ich Ihnen per E-Mail.'
      ],
      fragen: [
        { s: 'Wie groß ist die Wohnung?', o: ['75 Quadratmeter', '57 Quadratmeter', '85 Quadratmeter'], a: 0, w: 'ist 75 Quadratmeter groß.' },
        { s: 'Wie viel kostet die Miete warm?', o: ['850 Euro', '750 Euro', '580 Euro'], a: 0, w: '850 Euro warm.' },
        { s: 'Ab wann ist die Wohnung frei?', o: ['ab dem ersten März', 'ab sofort', 'ab dem ersten Mai'], a: 0, w: 'Ab dem ersten März.' },
        { s: 'Was ist der Mann von Beruf?', o: ['Krankenpfleger', 'Ingenieur', 'Lehrer'], a: 0, w: 'Ich bin Krankenpfleger.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: '___ ist Ihr Name?', o: ['Wie', 'Wo', 'Wann'], a: 0, w: 'Wie ist Ihr Name?' },
    { typ: 'mc', s: '___ kommt deine Familie? – Aus Alexandria.', o: ['Woher', 'Wohin', 'Wo'], a: 0, w: 'أصل ← woher.' },
    { typ: 'mc', s: '___ fährst du im Sommer? – Nach Ägypten.', o: ['Wohin', 'Wo', 'Woher'], a: 0, w: 'اتجاه ← wohin.' },
    { typ: 'mc', s: '___ Personen kommen zur Party?', o: ['Wie viele', 'Wie viel', 'Was'], a: 0, w: 'عدد ← wie viele.' },
    { typ: 'mc', s: '___ besuchst du am Sonntag?', o: ['Wen', 'Wer', 'Wem'], a: 0, w: 'Akkusativ ← wen.' },
    { typ: 'mc', s: '___ gehört die Jacke?', o: ['Wem', 'Wen', 'Wer'], a: 0, w: 'gehören + Dativ ← wem.' },
    { typ: 'mc', s: 'Welche Frage ist richtig?', o: ['Wann kommt der Bus?', 'Wann der Bus kommt?', 'Der Bus kommt wann?'], a: 0, w: 'الفعل في المكان الثاني.' },
    { typ: 'mc', s: '___ wohnst du schon hier? – Seit drei Jahren.', o: ['Wie lange', 'Wann', 'Wie oft'], a: 0, w: 'مدة ← wie lange.' },
    { typ: 'mc', s: '___ telefonierst du? – Mit meiner Schwester.', o: ['Mit wem', 'Womit', 'Wem'], a: 0, w: 'شخص ← mit wem.' },
    { typ: 'mc', s: '___ Handy ist das, deins oder meins?', o: ['Welches', 'Was für ein', 'Wie'], a: 0, w: 'اختيار ← welches.' },
    { typ: 'mc', s: '___ freust du dich? – Auf die Ferien.', o: ['Worauf', 'Auf wen', 'Wofür'], a: 0, w: 'شيء ← worauf.' },
    { typ: 'mc', s: '___ isst du Fleisch? – Zweimal pro Woche.', o: ['Wie oft', 'Wie viel', 'Wann'], a: 0, w: 'تكرار ← wie oft.' },
    { typ: 'luecke', s: '___ wohnen Sie? – In der Goethestraße.', a: ['Wo'], w: 'Wo?' },
    { typ: 'luecke', s: '___ ist das? – Das ist Frau Schulz.', a: ['Wer'], w: 'Wer?' },
    { typ: 'luecke', s: '___ trinkst du? – Tee.', a: ['Was'], w: 'Was?' },
    { typ: 'luecke', s: '___ hast du Zeit? – Am Montag.', a: ['Wann'], w: 'Wann?' },
    { typ: 'luecke', s: '___ bist du so müde? – Ich habe schlecht geschlafen.', a: ['Warum', 'Wieso', 'Weshalb'], w: 'Warum?' },
    { typ: 'luecke', s: '___ alt ist dein Vater? – 62.', a: ['Wie'], w: 'Wie alt?' },
    { typ: 'luecke', s: '___ kostet die Fahrkarte? – 3,50 Euro.', a: ['Wie viel'], w: 'Wie viel?' },
    { typ: 'luecke', s: 'Für ___ ist das Geschenk? – Für meine Mutter.', a: ['wen'], w: 'für + Akkusativ ← wen.' }
  ]
};
