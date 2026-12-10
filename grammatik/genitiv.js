/* Grammatiktrainer – Modul Genitiv (B1, Einheit 63)
   Artikel, Endungen -s/-es, Namen, wessen, von + Dativ, Possessivartikel, Adjektiv (B1/B2), Genitiv-Präpositionen (Überblick) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['genitiv'] = {
  id: 'genitiv', titel: 'Der Genitiv', ar: 'حالة الإضافة Genitiv', niveau: 'B1',
  intro: 'نستخدم Genitiv غالبًا للتعبير عن الملكيّة أو العلاقة بين اسمين، مثل das Auto des Lehrers أي سيارة المعلّم. وهو يشبه الإضافة في العربيّة. السؤال عنه بـ wessen. في الكلام نستخدم كثيرًا von مع Dativ بدلًا منه.',
  tabVerben: ['🔤', 'الأسماء في Genitiv'],
  tabPraep: ['🔗', 'حروف جرّ مع Genitiv'],
  verbenTitel: 'Nomen im Genitiv',
  verbenAr: 'أسماء مهمّة في Genitiv',
  verbenText: 'في العمود الثالث شكل الاسم في Genitiv مع الأداة. الأسماء المذكّرة والمحايدة تأخذ s أو es.',
  verbenSuche: 'Nomen suchen … · ابحث عن اسم',
  praepTitel: 'Präpositionen mit Genitiv',
  praepAr: 'حروف جرّ تأتي بعدها Genitiv',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى أشكال Genitiv المكتوبة بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Wem gehört das?', ar: 'لمن هذا؟', svg: 'genitiv',
      text: 'الاسم في Genitiv يأتي بعد الاسم الآخر، تمامًا مثل الإضافة في العربيّة: سيارة المعلّم = das Auto des Lehrers.',
      bsp: [['Das ist das Auto **des Lehrers**.', 'هذه سيارة المعلّم.'],
            ['Die Tasche **der Frau** ist rot.', 'حقيبة المرأة حمراء.'],
            ['Das Zimmer **des Kindes** ist klein.', 'غرفة الطفل صغيرة.']] },
    { titel: 'Die Artikel', ar: 'أدوات التعريف والتنكير', svg: '',
      text: 'المذكّر والمحايد يأخذان des أو eines، والمؤنّث والجمع يأخذان der. وفي التنكير نقول eines و einer، وفي الجمع بدون أداة نستخدم von.',
      bsp: [['der Vater → das Haus **des Vaters**', 'بيت الأب'],
            ['die Mutter → das Handy **der Mutter**', 'هاتف الأم'],
            ['die Kinder → die Spielsachen **der Kinder**', 'ألعاب الأطفال'],
            ['ein Freund → das Auto **eines Freundes**', 'سيارة صديق']] },
    { titel: 'Die Endung -s oder -es', ar: 'النهاية s أو es', svg: '',
      text: 'الاسم المذكّر والمحايد يأخذ s. ويأخذ es غالبًا إذا كان من مقطع واحد أو ينتهي بـ s و ß و x و z. الاسم المؤنّث والجمع لا يتغيّران.',
      bsp: [['der Lehrer → des Lehrer**s**', 'المعلّم'],
            ['das Kind → des Kind**es**', 'الطفل'],
            ['das Haus → des Haus**es**', 'البيت'],
            ['die Stadt → der Stadt', 'المدينة (بدون تغيير)']] },
    { titel: 'Namen', ar: 'أسماء الأعلام', svg: '',
      text: 'مع الأسماء نضيف s ونضعها قبل الشيء، وبدون فاصلة علويّة. إذا انتهى الاسم بـ s أو x أو z نكتب فاصلة علويّة فقط.',
      bsp: [['**Monas** Bruder wohnt in Kairo.', 'أخو منى يسكن في القاهرة.'],
            ['Das ist **Karims** Fahrrad.', 'هذه دراجة كريم.'],
            ['**Thomas’** Frau kommt aus Syrien.', 'زوجة توماس من سوريا.']] },
    { titel: 'wessen?', ar: 'لمن؟', svg: '',
      text: 'نسأل عن Genitiv بـ wessen. في الكلام نقول غالبًا Wem gehört …؟',
      bsp: [['**Wessen** Jacke ist das? – Das ist die Jacke **meines Bruders**.', 'سترة مَن هذه؟ – هذه سترة أخي.'],
            ['**Wem** gehört die Jacke? – Meinem Bruder.', 'لمن السترة؟ – لأخي.']] },
    { titel: 'von + Dativ', ar: 'von مع Dativ', svg: '',
      text: 'في الكلام اليومي نستخدم von مع Dativ بدلًا من Genitiv. وفي الجمع بدون أداة يجب أن نستخدم von.',
      bsp: [['das Auto **des Lehrers** = das Auto **von dem** (vom) Lehrer', 'سيارة المعلّم'],
            ['die Wohnung **von** meiner Schwester', 'شقّة أختي'],
            ['die Preise **von** Lebensmitteln', 'أسعار الموادّ الغذائيّة']] },
    { titel: 'Possessivartikel und Adjektive', ar: 'ضمائر الملكيّة والصفات', svg: '',
      text: 'ضمائر الملكيّة تأخذ نفس نهايات eines و einer، مثل meines و meiner. والصفة بعد الأداة في Genitiv تأخذ دائمًا en.',
      bsp: [['das Auto **meines** Vater**s**', 'سيارة أبي'],
            ['die Freundin **meiner** Schwester', 'صديقة أختي'],
            ['die Farbe **des neuen** Autos', 'لون السيارة الجديدة'],
            ['die Wohnung **meiner alten** Nachbarin', 'شقّة جارتي القديمة']] },
    { titel: 'n-Deklination', ar: 'أسماء تأخذ n', svg: '',
      text: 'بعض الأسماء المذكّرة تأخذ n أو en في Genitiv بدلًا من s، مثل der Kollege و der Student و der Junge. (تفاصيل أكثر في وحدة n-Deklination.)',
      bsp: [['das Büro **des Kollegen**', 'مكتب الزميل'],
            ['das Zimmer **des Studenten**', 'غرفة الطالب'],
            ['der Name **des Herrn**', 'اسم السيّد']] }
  ],

  tabellen: [
    { titel: 'Artikel im Genitiv', ar: 'الأدوات في Genitiv',
      kopf: ['', 'maskulin', 'neutral', 'feminin', 'Plural'],
      zeilen: [['bestimmt', '**des** Mannes', '**des** Kindes', '**der** Frau', '**der** Leute'], ['unbestimmt', '**eines** Mannes', '**eines** Kindes', '**einer** Frau', '(von) Leuten'], ['Possessiv', '**meines** Mannes', '**meines** Kindes', '**meiner** Frau', '**meiner** Kinder'], ['negativ', '**keines** Mannes', '**keines** Kindes', '**keiner** Frau', '**keiner** Leute']] },
    { titel: 'Alle vier Fälle', ar: 'الحالات الأربع',
      kopf: ['Kasus', 'maskulin', 'neutral', 'feminin', 'Plural'],
      zeilen: [['Nominativ', 'der Vater', 'das Kind', 'die Mutter', 'die Eltern'], ['Akkusativ', 'den Vater', 'das Kind', 'die Mutter', 'die Eltern'], ['Dativ', 'dem Vater', 'dem Kind', 'der Mutter', 'den Eltern'], ['Genitiv', '**des Vaters**', '**des Kindes**', '**der Mutter**', '**der Eltern**']] },
    { titel: 'Adjektiv im Genitiv', ar: 'الصفة في Genitiv',
      kopf: ['', 'maskulin', 'neutral', 'feminin', 'Plural'],
      zeilen: [['mit Artikel', 'des neu**en** Lehrers', 'des neu**en** Autos', 'der neu**en** Lehrerin', 'der neu**en** Lehrer'], ['ohne Artikel (B2)', 'neu**en** Weins', 'frisch**en** Wassers', 'frisch**er** Milch', 'neu**er** Bücher']],
      hinweis: 'بعد الأداة تأخذ الصفة في Genitiv دائمًا en.' }
  ],

  // [Nomen, Arabisch, Genitiv, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['der Vater', 'الأب', 'des Vaters', 'Das ist das Auto **meines Vaters**.', 'هذه سيارة أبي.'],
      ['die Mutter', 'الأم', 'der Mutter', 'Der Geburtstag **der Mutter** ist im Mai.', 'عيد ميلاد الأم في مايو.'],
      ['das Kind', 'الطفل', 'des Kindes', 'Der Name **des Kindes** ist Omar.', 'اسم الطفل عمر.'],
      ['der Freund', 'الصديق', 'des Freundes', 'Die Wohnung **meines Freundes** ist groß.', 'شقّة صديقي كبيرة.'],
      ['die Schwester', 'الأخت', 'der Schwester', 'Der Mann **meiner Schwester** ist Arzt.', 'زوج أختي طبيب.'],
      ['das Haus', 'البيت', 'des Hauses', 'Die Tür **des Hauses** ist offen.', 'باب البيت مفتوح.']
    ],
    a2: [
      ['der Lehrer', 'المعلّم', 'des Lehrers', 'Das Buch **des Lehrers** liegt hier.', 'كتاب المعلّم هنا.'],
      ['die Firma', 'الشركة', 'der Firma', 'Der Chef **der Firma** ist nett.', 'مدير الشركة لطيف.'],
      ['das Jahr', 'السنة', 'des Jahres', 'Am Ende **des Jahres** fliegen wir.', 'في نهاية السنة سنسافر.'],
      ['die Woche', 'الأسبوع', 'der Woche', 'Am Anfang **der Woche** habe ich Kurs.', 'في بداية الأسبوع عندي دورة.'],
      ['der Monat', 'الشهر', 'des Monats', 'Die Miete kommt am Ersten **des Monats**.', 'الإيجار يُدفع في أوّل الشهر.'],
      ['die Stadt', 'المدينة', 'der Stadt', 'Im Zentrum **der Stadt** gibt es viele Geschäfte.', 'في مركز المدينة محلّات كثيرة.'],
      ['das Zimmer', 'الغرفة', 'des Zimmers', 'Die Fenster **des Zimmers** sind groß.', 'نوافذ الغرفة كبيرة.'],
      ['die Eltern', 'الوالدان', 'der Eltern', 'Das Haus **der Eltern** ist in Tanta.', 'بيت الوالدين في طنطا.']
    ],
    b1: [
      ['der Kollege', 'الزميل', 'des Kollegen', 'Das Büro **des Kollegen** ist neben meinem.', 'مكتب الزميل بجانب مكتبي.'],
      ['der Nachbar', 'الجار', 'des Nachbarn', 'Der Hund **des Nachbarn** bellt.', 'كلب الجار ينبح.'],
      ['der Herr', 'السيّد', 'des Herrn', 'Wie ist der Name **des Herrn**?', 'ما اسم السيّد؟'],
      ['der Student', 'الطالب', 'des Studenten', 'Die Prüfung **des Studenten** war gut.', 'امتحان الطالب كان جيّدًا.'],
      ['das Land', 'البلد', 'des Landes', 'Die Hauptstadt **des Landes** ist Kairo.', 'عاصمة البلد القاهرة.'],
      ['der Vertrag', 'العقد', 'des Vertrags / Vertrages', 'Das Ende **des Vertrags** ist im Mai.', 'نهاية العقد في مايو.'],
      ['der Antrag', 'الطلب', 'des Antrags / Antrages', 'Die Bearbeitung **des Antrags** dauert lange.', 'معالجة الطلب تستغرق وقتًا طويلًا.'],
      ['die Regierung', 'الحكومة', 'der Regierung', 'Die Entscheidung **der Regierung** ist neu.', 'قرار الحكومة جديد.'],
      ['die Gesundheit', 'الصحّة', 'der Gesundheit', 'Wegen **der Gesundheit** mache ich Sport.', 'بسبب الصحّة أمارس الرياضة.'],
      ['das Wetter', 'الطقس', 'des Wetters', 'Wegen **des Wetters** bleiben wir zu Hause.', 'بسبب الطقس نبقى في البيت.'],
      ['der Unterricht', 'الدرس', 'des Unterrichts', 'Während **des Unterrichts** ist das Handy aus.', 'أثناء الدرس يكون الهاتف مغلقًا.'],
      ['der Mensch', 'الإنسان', 'des Menschen', 'Die Würde **des Menschen** ist unantastbar.', 'كرامة الإنسان مصونة.'],
      ['das Ergebnis', 'النتيجة', 'des Ergebnisses', 'Ich warte auf die Mitteilung **des Ergebnisses**.', 'أنتظر إعلان النتيجة.'],
      ['das Gebäude', 'المبنى', 'des Gebäudes', 'Der Eingang **des Gebäudes** ist hinten.', 'مدخل المبنى في الخلف.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['wegen', 'بسبب', '**Wegen des** Regens bleiben wir zu Hause.', 'بسبب المطر نبقى في البيت.', '🌧️', 'Grund'],
    ['trotz', 'رغم', '**Trotz des** Regens gehen wir spazieren.', 'رغم المطر نتمشّى.', '☔', 'Gegengrund'],
    ['während', 'أثناء', '**Während des** Essens spricht man nicht viel.', 'أثناء الأكل لا نتكلّم كثيرًا.', '⏳', 'Zeit'],
    ['statt / anstatt', 'بدلًا من', '**Statt eines** Autos kaufe ich ein Fahrrad.', 'بدلًا من سيارة أشتري دراجة.', '🔄', 'Alternative'],
    ['innerhalb', 'خلال / داخل', '**Innerhalb einer** Woche bekommen Sie Antwort.', 'خلال أسبوع ستحصل على رد.', '📅', 'Zeit / Ort'],
    ['außerhalb', 'خارج', '**Außerhalb der** Stadt ist es ruhig.', 'خارج المدينة هادئ.', '🌳', 'Ort']
  ],
  praepHinweis: 'تفاصيل أكثر عن هذه الحروف في وحدة Präpositionen mit Genitiv.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Wähle den Artikel', ar: 'اختر الأداة في Genitiv', niveau: 'B1', items: [
      { s: 'Das ist das Auto ___ Nachbarin.', o: ['der', 'des', 'die'], a: 0, w: 'feminin ← der.' },
      { s: 'Die Farbe ___ Hauses ist weiß.', o: ['des', 'der', 'dem'], a: 0, w: 'neutral ← des.' },
      { s: 'Der Name ___ Lehrers ist Herr Braun.', o: ['des', 'der', 'den'], a: 0, w: 'maskulin ← des.' },
      { s: 'Die Zimmer ___ Kinder sind oben.', o: ['der', 'des', 'den'], a: 0, w: 'Plural ← der.' },
      { s: 'Das ist die Tasche ___ Freundin.', o: ['meiner', 'meines', 'meine'], a: 0, w: 'feminin ← meiner.' },
      { s: 'Das Handy ___ Bruders ist kaputt.', o: ['meines', 'meiner', 'meinem'], a: 0, w: 'maskulin ← meines.' },
      { s: 'Das ist die Adresse ___ Firma.', o: ['einer', 'eines', 'eine'], a: 0, w: 'feminin ← einer.' },
      { s: 'Ich habe das Auto ___ Kollegen gesehen.', o: ['eines', 'einer', 'einem'], a: 0, w: 'maskulin ← eines.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze die Endung', ar: 'أكمل نهاية الاسم', niveau: 'B1', items: [
      { s: 'Das Fahrrad des Vater___ ist neu. (-s / -es / –)', a: ['s'], w: 'der Vater ← des Vaters.' },
      { s: 'Das Spielzeug des Kind___ liegt hier. (-s / -es / –)', a: ['es', 's'], w: 'das Kind ← des Kindes.' },
      { s: 'Die Tür des Haus___ ist offen. (-s / -es / –)', a: ['es'], w: 'auf -s ← es.' },
      { s: 'Das Büro des Kolleg___ ist leer. (-s / -en / –)', a: ['en'], w: 'n-Deklination ← des Kollegen.' },
      { s: 'Das Ende des Film___ war traurig. (-s / -es / –)', a: ['s', 'es'], w: 'des Films / Filmes.' },
      { s: 'Der Preis des Ticket___ ist hoch. (-s / -es / –)', a: ['s'], w: 'das Ticket ← des Tickets.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Bilde den Genitiv', ar: 'اكتب الأداة والاسم في Genitiv', niveau: 'B1', items: [
      { s: 'das Auto (der Arzt) → das Auto ___', a: ['des Arztes', 'des Arzts'], w: 'der Arzt ← des Arztes.' },
      { s: 'die Wohnung (die Familie) → die Wohnung ___', a: ['der Familie'], w: 'feminin ← der Familie.' },
      { s: 'das Ende (das Jahr) → das Ende ___', a: ['des Jahres', 'des Jahrs'], w: 'des Jahres.' },
      { s: 'die Spielsachen (die Kinder) → die Spielsachen ___', a: ['der Kinder'], w: 'Plural ← der Kinder.' },
      { s: 'die Meinung (mein Vater) → die Meinung ___', a: ['meines Vaters'], w: 'meines Vaters.' },
      { s: 'der Hund (der Nachbar) → der Hund ___', a: ['des Nachbarn'], w: 'n-Deklination ← des Nachbarn.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'Namen im Genitiv', ar: 'أسماء الأعلام', niveau: 'B1', items: [
      { s: 'Das ist ___ Handy.', o: ['Aminas', 'Amina’s', 'von Aminas'], a: 0, w: 'Name + s, ohne Apostroph.' },
      { s: '___ Vater ist Ingenieur.', o: ['Karims', 'Karim’s', 'Des Karim'], a: 0, w: 'Karims.' },
      { s: '___ Auto ist rot.', o: ['Hans’', 'Hanss', 'Hans’s'], a: 0, w: 'auf -s ← nur Apostroph.' },
      { s: 'Wie heißt ___ Schwester?', o: ['Peters', 'Peter’s', 'Peter'], a: 0, w: 'Peters.' },
      { s: '___ Fahrrad ist das? – Das ist Lenas Fahrrad.', o: ['Wessen', 'Wem', 'Wen'], a: 0, w: 'Frage ← wessen.' }
    ] },
    { id: 'u5', typ: 'sortieren', titel: 'Genitiv oder Dativ?', ar: 'Genitiv أم Dativ؟', niveau: 'B1',
      gruppen: ['Genitiv', 'Dativ'], items: [
      { s: 'das Haus *des Onkels*', a: 0, w: 'des + -s = Genitiv.' },
      { s: 'das Haus *vom Onkel*', a: 1, w: 'von + Dativ.' },
      { s: 'die Tasche *der Lehrerin*', a: 0, w: 'Nomen + der = Genitiv.' },
      { s: 'Ich helfe *der Lehrerin*.', a: 1, w: 'helfen + Dativ.' },
      { s: 'wegen *des Wetters*', a: 0, w: 'wegen + Genitiv.' },
      { s: 'mit *dem Bus*', a: 1, w: 'mit + Dativ.' },
      { s: 'das Ende *des Films*', a: 0, w: 'Genitiv.' },
      { s: 'Ich gebe *dem Kind* einen Apfel.', a: 1, w: 'geben + Dativ.' }
    ] },
    { id: 'u6', typ: 'luecke', titel: 'von + Dativ → Genitiv', ar: 'حوّل إلى Genitiv', niveau: 'B1', items: [
      { s: 'das Auto von dem Lehrer = das Auto ___ Lehrers', a: ['des'], w: 'des.' },
      { s: 'das Haus von meiner Oma = das Haus ___ Oma', a: ['meiner'], w: 'meiner.' },
      { s: 'die Farbe von dem Kleid = die Farbe ___ Kleides', a: ['des'], w: 'des.' },
      { s: 'die Ideen von den Schülern = die Ideen ___ Schüler', a: ['der'], w: 'Plural ← der.' },
      { s: 'das Zimmer von meinem Sohn = das Zimmer ___ Sohnes', a: ['meines'], w: 'meines.' },
      { s: 'der Chef von einer Firma = der Chef ___ Firma', a: ['einer'], w: 'einer.' }
    ] },
    { id: 'u7', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'B1', items: [
      { w: ['Das', 'ist', 'das', 'Auto', 'meines', 'Vaters'], p: '.', alt: [], ar: 'هذه سيارة أبي.', g: 'Genitiv nach dem Nomen.' },
      { w: ['Die', 'Wohnung', 'meiner', 'Schwester', 'ist', 'groß'], p: '.', alt: [], ar: 'شقّة أختي كبيرة.', g: 'meiner Schwester.' },
      { w: ['Wessen', 'Schlüssel', 'ist', 'das'], p: '?', alt: [], ar: 'مفتاح مَن هذا؟', g: 'wessen + Nomen.' },
      { w: ['Am', 'Ende', 'des', 'Monats', 'zahle', 'ich', 'die', 'Miete'], p: '.', alt: [['Ich', 'zahle', 'die', 'Miete', 'am', 'Ende', 'des', 'Monats']], ar: 'في نهاية الشهر أدفع الإيجار.', g: 'des Monats.' },
      { w: ['Monas', 'Bruder', 'wohnt', 'in', 'Alexandria'], p: '.', alt: [['In', 'Alexandria', 'wohnt', 'Monas', 'Bruder']], ar: 'أخو منى يسكن في الإسكندرية.', g: 'Name + s.' },
      { w: ['Die', 'Farbe', 'des', 'neuen', 'Autos', 'gefällt', 'mir'], p: '.', alt: [], ar: 'لون السيارة الجديدة يعجبني.', g: 'des neuen Autos.' }
    ] },
    { id: 'u8', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Das ist das Auto des Lehrer, er fährt jeden Tag.', f: 5, k: 'Lehrers,', w: 'maskulin ← des Lehrers.' },
      { s: 'Die Tasche des Frau ist schwarz.', f: 2, k: 'der', w: 'feminin ← der.' },
      { s: 'Das Zimmer des Kind ist klein und hell.', f: 3, k: 'Kindes', w: 'Endung -es.' },
      { s: 'Ich habe Amina’s Mann getroffen.', f: 2, k: 'Aminas', w: 'ohne Apostroph.' },
      { s: 'Der Mann meines Schwester ist Arzt.', f: 2, k: 'meiner', w: 'feminin ← meiner.' },
      { s: 'Das Büro des Kollege ist im zweiten Stock.', f: 3, k: 'Kollegen', w: 'n-Deklination.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Meine Familie', ar: 'عائلتي', niveau: 'B1', stimme: 'w',
      saetze: [
        'Ich zeige euch ein Foto **meiner Familie**.',
        'Links steht mein Vater; das Geschäft **meines Vaters** ist in Assiut.',
        'Neben ihm sitzt meine Mutter. Der Garten **meiner Mutter** ist ihr ganzer Stolz.',
        'Rechts sieht man **Ahmeds** Frau, also meine Schwägerin.',
        'Die Kinder **meines Bruders** sind noch klein, sie sind drei und fünf.',
        'Das Haus **der Familie** steht direkt am Nil.',
        'Am Ende **des Sommers** fliege ich wieder hin.',
        'Dann feiern wir den Geburtstag **meiner Großmutter**: Sie wird neunzig!'
      ],
      fragen: [
        { s: 'Wo ist das Geschäft des Vaters?', o: ['in Assiut', 'in Kairo', 'in Luxor'], a: 0, w: 'in Assiut.' },
        { s: 'Worauf ist die Mutter stolz?', o: ['auf ihren Garten', 'auf ihr Haus', 'auf ihr Geschäft'], a: 0, w: 'Der Garten meiner Mutter ist ihr ganzer Stolz.' },
        { s: 'Wie alt sind die Kinder ihres Bruders?', o: ['drei und fünf', 'zwei und vier', 'fünf und sieben'], a: 0, w: 'drei und fünf.' },
        { s: 'Wann fliegt sie wieder hin?', o: ['am Ende des Sommers', 'im Winter', 'nächste Woche'], a: 0, w: 'Am Ende des Sommers.' }
      ] },
    { id: 'h2', titel: 'Im Fundbüro', ar: 'في مكتب المفقودات', niveau: 'B1', stimme: 'm',
      saetze: [
        'Guten Tag, ich habe gestern meinen Rucksack im Bus vergessen.',
        'Es war der Bus **der Linie** 100, am Nachmittag.',
        'Der Rucksack ist blau. Die Farbe **des Reißverschlusses** ist gelb.',
        'Darin sind die Schlüssel **meiner Wohnung** und das Ladekabel **meines Handys**.',
        'Außerdem ist darin ein Buch, die Bibliothek **der Universität** braucht es zurück.',
        'Woran man sieht, dass es meiner ist? Mein Name steht innen auf der Seite **des Rucksacks**.',
        'Der Mitarbeiter **des Fundbüros** sucht und findet ihn.',
        'Ich bin so froh – vielen Dank!'
      ],
      fragen: [
        { s: 'Wo hat er den Rucksack vergessen?', o: ['im Bus', 'in der Bahn', 'im Café'], a: 0, w: 'im Bus.' },
        { s: 'Welche Farbe hat der Reißverschluss?', o: ['gelb', 'blau', 'schwarz'], a: 0, w: 'gelb.' },
        { s: 'Was ist im Rucksack?', o: ['Schlüssel, Ladekabel und ein Buch', 'Geld und ein Pass', 'Kleidung'], a: 0, w: 'Schlüssel, Ladekabel, Buch.' },
        { s: 'Wo steht sein Name?', o: ['innen auf der Seite des Rucksacks', 'auf dem Buch', 'auf dem Schlüssel'], a: 0, w: 'innen auf der Seite des Rucksacks.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Das ist das Haus ___ Familie.', o: ['der', 'des', 'die'], a: 0, w: 'feminin ← der.' },
    { typ: 'mc', s: 'Der Name ___ Hundes ist Rex.', o: ['des', 'der', 'dem'], a: 0, w: 'maskulin ← des.' },
    { typ: 'mc', s: 'Die Farbe des ___ gefällt mir.', o: ['Autos', 'Auto', 'Autoes'], a: 0, w: 'des Autos.' },
    { typ: 'mc', s: 'Das Spielzeug ___ Kinder liegt überall.', o: ['der', 'des', 'den'], a: 0, w: 'Plural ← der.' },
    { typ: 'mc', s: '___ Jacke ist das?', o: ['Wessen', 'Wem', 'Wer'], a: 0, w: 'wessen.' },
    { typ: 'mc', s: 'Das ist ___ Fahrrad.', o: ['Samirs', 'Samir’s', 'Samires'], a: 0, w: 'Name + s.' },
    { typ: 'mc', s: 'Die Frau ___ Bruders ist Lehrerin.', o: ['meines', 'meiner', 'meinem'], a: 0, w: 'maskulin ← meines.' },
    { typ: 'mc', s: 'Das Büro des ___ ist hier.', o: ['Kollegen', 'Kolleges', 'Kollege'], a: 0, w: 'n-Deklination.' },
    { typ: 'mc', s: '___ des Regens gehen wir nicht raus.', o: ['Wegen', 'Mit', 'Bei'], a: 0, w: 'wegen + Genitiv.' },
    { typ: 'mc', s: 'Die Tür des ___ ist kaputt.', o: ['Hauses', 'Haus', 'Häuser'], a: 0, w: 'des Hauses.' },
    { typ: 'mc', s: 'Die Wohnung ___ neuen Nachbarin ist schön.', o: ['der', 'des', 'die'], a: 0, w: 'feminin ← der.' },
    { typ: 'mc', s: 'das Auto von meinem Onkel = das Auto ___', o: ['meines Onkels', 'meinem Onkels', 'meiner Onkel'], a: 0, w: 'meines Onkels.' },
    { typ: 'luecke', s: 'Das ist das Zimmer ___ Sohnes. (mein)', a: ['meines'], w: 'meines.' },
    { typ: 'luecke', s: 'Die Kinder ___ Lehrerin sind schon groß. (die)', a: ['der'], w: 'feminin ← der.' },
    { typ: 'luecke', s: 'Am Ende ___ Woche habe ich frei. (die)', a: ['der'], w: 'der Woche.' },
    { typ: 'luecke', s: 'Der Preis des ___ ist hoch. (Ticket)', a: ['Tickets'], w: 'des Tickets.' },
    { typ: 'luecke', s: 'Das Auto des ___ steht vor der Tür. (Nachbar)', a: ['Nachbarn'], w: 'n-Deklination.' },
    { typ: 'luecke', s: '___ Mutter kommt aus Luxor. (Fatma)', a: ['Fatmas'], w: 'Name + s.' },
    { typ: 'luecke', s: 'Die Meinung ___ Eltern ist mir wichtig. (meine)', a: ['meiner'], w: 'Plural ← meiner.' },
    { typ: 'luecke', s: 'Das Dach ___ Hauses ist rot. (das)', a: ['des'], w: 'neutral ← des.' }
  ]
};
