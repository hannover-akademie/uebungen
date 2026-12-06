/* Grammatiktrainer – Modul Aus Wörtern neue Wörter machen (A2, Einheit 46)
   Komposita, Fugen-s, Nomen aus Verben (-ung, -er, Infinitiv), -heit/-keit, -in, -chen, un-/-los/-bar/-lich/-ig/-isch, Endungen und Artikel (B1) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['wortbildung'] = {
  id: 'wortbildung', titel: 'Aus Wörtern neue Wörter machen', ar: 'تكوين كلمات جديدة', niveau: 'A2–B1',
  intro: 'في الألمانية نصنع كلمات جديدة كثيرة من كلمات نعرفها. نضع اسمين معًا: das Haus + die Tür = die Haustür. أو نضيف نهاية: wohnen ← die Wohnung، frei ← die Freiheit. أو نضيف بداية: freundlich ← unfreundlich. إذا عرفت هذه القواعد، تفهم كلمات جديدة بدون قاموس، وتعرف أداتها أيضًا.',
  tabVerben: ['🧩', 'كلمات مركّبة'],
  tabPraep: ['🏷️', 'النهاية والأداة'],
  verbenTitel: 'Wichtige Wörter und ihre Bildung',
  verbenAr: 'كلمات مهمة وكيف تكوّنت',
  verbenText: 'في العمود الثالث مكوّنات الكلمة.',
  verbenSuche: 'Wort suchen … · ابحث عن كلمة',
  praepTitel: 'Endungen zeigen den Artikel',
  praepAr: 'النهاية تدلّ على الأداة',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. الكلمات المركّبة والمشتقّة بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Wortbausteine', ar: 'مكوّنات الكلمات', svg: 'wortbildung',
      text: 'في الرسم أربع طرق: اسم مع اسم (die Haustür)، بداية مع صفة (unfreundlich)، صفة مع نهاية (die Freiheit)، فعل مع نهاية (lesbar). لون المربع الأخير يبيّن أداة الكلمة الجديدة.',
      bsp: [['das Haus + die Tür = [f:die Haustür]', 'البيت + الباب = باب البيت'],
            ['un- + freundlich = **unfreundlich**', 'غير ودود'],
            ['frei + -heit = [f:die Freiheit]', 'الحرية']] },
    { titel: 'Nomen + Nomen', ar: 'اسم + اسم', svg: '',
      text: 'الكلمة الأخيرة هي الكلمة الأساسية، وهي تحدّد الأداة والمعنى. الكلمة الأولى تصف نوعها. die Haustür هي باب، و das Kinderzimmer هي غرفة. ويمكن أيضًا: فعل + اسم (der Schreibtisch) أو صفة + اسم (die Großstadt).',
      bsp: [['das Kind + das Zimmer = [n:das Kinderzimmer]', 'غرفة الأطفال'],
            ['schreiben + der Tisch = [m:der Schreibtisch]', 'مكتب الكتابة'],
            ['groß + die Stadt = [f:die Großstadt]', 'مدينة كبيرة']] },
    { titel: 'Verbindungsbuchstaben', ar: 'الحروف الرابطة', svg: '',
      text: 'أحيانًا نضيف حرفًا بين الكلمتين: s أو n أو en أو er. لا توجد قاعدة سهلة دائمًا، لكن بعد ung، heit، keit، ion، tät نضيف دائمًا s.',
      bsp: [['die Arbeit + der Platz = [m:der] Arbeit**s**platz', 'مكان العمل'],
            ['die Straße + die Bahn = [f:die] Straße**n**bahn', 'الترام'],
            ['die Wohnung + die Tür = [f:die] Wohnung**s**tür', 'باب الشقة']] },
    { titel: 'Nomen aus Verben', ar: 'أسماء من الأفعال', svg: '',
      text: 'من الفعل نصنع أسماء كثيرة: المصدر مع das (das Essen)، ونهاية ung مع die (die Wohnung)، ونهاية er للشخص مع der (der Fahrer). وللمرأة نضيف in: die Fahrerin.',
      bsp: [['essen ← [n:das Essen]', 'الأكل'],
            ['wohnen ← [f:die Wohnung]', 'الشقة'],
            ['fahren ← [m:der Fahrer] ← [f:die Fahrerin]', 'السائق ← السائقة']] },
    { titel: 'Nomen aus Adjektiven', ar: 'أسماء من الصفات', svg: '',
      text: 'من الصفة نصنع اسمًا بالنهاية heit أو keit، وهي دائمًا مع die. keit تأتي غالبًا بعد lich، ig، bar.',
      bsp: [['gesund ← [f:die Gesundheit]', 'الصحة'],
            ['freundlich ← [f:die Freundlichkeit]', 'اللطف'],
            ['möglich ← [f:die Möglichkeit]', 'الإمكانية']] },
    { titel: 'Frauen und kleine Dinge', ar: 'المؤنث والتصغير', svg: '',
      text: 'للمرأة نضيف in، والأداة die: der Lehrer ← die Lehrerin. وأحيانًا يأتي Umlaut: der Arzt ← die Ärztin. وللتصغير نضيف chen أو lein، والأداة دائمًا das، ومعها غالبًا Umlaut.',
      bsp: [['der Arzt ← [f:die Ärztin]', 'الطبيب ← الطبيبة'],
            ['das Haus ← [n:das Häuschen]', 'بيت صغير'],
            ['die Tasche ← [n:das Täschchen]', 'حقيبة صغيرة']] },
    { titel: 'Adjektive bilden', ar: 'تكوين الصفات', svg: '',
      text: 'un في البداية تعني النفي (unfreundlich). los تعني «بدون» (arbeitslos). bar تعني «يمكن» (waschbar). ig، lich، isch تصنع صفة من اسم: die Sonne ← sonnig، der Freund ← freundlich، Ägypten ← ägyptisch.',
      bsp: [['**un**pünktlich, **un**möglich, **un**glücklich', 'غير ملتزم بالموعد، مستحيل، تعيس'],
            ['kosten**los**, arbeits**los**, hilf**los**', 'مجاني، عاطل، عاجز'],
            ['sonn**ig**, freund**lich**, ägypt**isch**', 'مشمس، ودود، مصري']] },
    { titel: 'Endungen zeigen den Artikel (B1)', ar: 'النهاية تدلّ على الأداة', svg: '',
      text: 'بعض النهايات تعطيك الأداة بدون حفظ: ung، heit، keit، schaft، ion، tät مع die. و chen، lein، ment، um مع das. و ling و ismus، وغالبًا er للأشخاص، مع der.',
      bsp: [['[f:die] Zeit**ung**, [f:die] Freund**schaft**, [f:die] Informat**ion**', 'الجريدة، الصداقة، المعلومة'],
            ['[n:das] Mäd**chen**, [n:das] Doku**ment**, [n:das] Zentr**um**', 'البنت، المستند، المركز'],
            ['[m:der] Lehr**ling**, [m:der] Tour**ismus**, [m:der] Lehr**er**', 'المتدرّب، السياحة، المدرّس']] }
  ],

  tabellen: [
    { titel: 'Nomen + Nomen', ar: 'الكلمة الأخيرة تحدّد الأداة',
      kopf: ['Wort 1', 'Wort 2', 'Kompositum'],
      zeilen: [['das Haus', '[f:die Tür]', '[f:die Haustür]'], ['das Kind', '[n:das Zimmer]', '[n:das Kinderzimmer]'], ['die Bahn', '[m:der Hof]', '[m:der Bahnhof]'], ['kühl', '[m:der Schrank]', '[m:der Kühlschrank]'], ['der Geburt + s', '[m:der Tag]', '[m:der Geburtstag]'], ['die Orange + n', '[m:der Saft]', '[m:der Orangensaft]'], ['das Haus', '[f:die Aufgabe]', '[f:die Hausaufgabe]'], ['fahren', '[f:die Karte]', '[f:die Fahrkarte]']] },
    { titel: 'Nomen aus Verben', ar: 'من الفعل إلى الاسم',
      kopf: ['Verb', 'das + Infinitiv', 'die + -ung', 'der + -er / die + -erin'],
      zeilen: [['lesen', 'das Lesen', 'die Lesung (B1)', 'der Leser / die Leserin'], ['wohnen', 'das Wohnen', 'die Wohnung', 'der Bewohner (B1)'], ['fahren', 'das Fahren', '–', 'der Fahrer / die Fahrerin'], ['einladen', '–', 'die Einladung', '–'], ['bewerben', '–', 'die Bewerbung', 'der Bewerber / die Bewerberin'], ['verkaufen', 'das Verkaufen', '–', 'der Verkäufer / die Verkäuferin'], ['erfahren', '–', 'die Erfahrung', '–'], ['spielen', 'das Spielen', '–', 'der Spieler / die Spielerin']] },
    { titel: 'Adjektive mit Vorsilbe und Nachsilbe', ar: 'تكوين الصفات',
      kopf: ['Baustein', 'Bedeutung', 'Beispiele'],
      zeilen: [['**un-**', 'nicht', 'unfreundlich, unmöglich, unpünktlich, unbekannt'], ['**-los**', 'ohne', 'arbeitslos, kostenlos, hilflos, fehlerlos'], ['**-bar**', 'man kann …', 'waschbar, essbar, trinkbar, erreichbar'], ['**-ig**', 'mit / wie', 'sonnig, windig, salzig, lustig'], ['**-lich**', 'wie / mit', 'freundlich, ärztlich, täglich, glücklich'], ['**-isch**', 'Herkunft, Art', 'ägyptisch, deutsch, praktisch, typisch'], ['**-frei** (B1)', 'ohne', 'rauchfrei, zuckerfrei, rezeptfrei']] }
  ],

  // [Wort, Arabisch, Bildung, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['die Haustür', 'باب البيت', 'Haus + Tür', 'Schließ bitte die **Haustür** ab.', 'أغلق باب البيت بالمفتاح من فضلك.'],
      ['das Kinderzimmer', 'غرفة الأطفال', 'Kinder + Zimmer', 'Das **Kinderzimmer** ist hell.', 'غرفة الأطفال مضيئة.'],
      ['der Bahnhof', 'محطة القطار', 'Bahn + Hof', 'Wir treffen uns am **Bahnhof**.', 'نلتقي عند المحطة.'],
      ['der Schreibtisch', 'مكتب الكتابة', 'schreiben + Tisch', 'Der Laptop liegt auf dem **Schreibtisch**.', 'اللابتوب على المكتب.'],
      ['der Kühlschrank', 'الثلاجة', 'kühl + Schrank', 'Die Milch ist im **Kühlschrank**.', 'الحليب في الثلاجة.'],
      ['die Hausaufgabe', 'الواجب المنزلي', 'Haus + Aufgabe', 'Ich mache meine **Hausaufgaben**.', 'أعمل واجباتي.'],
      ['der Geburtstag', 'عيد الميلاد', 'Geburt + s + Tag', 'Heute ist mein **Geburtstag**.', 'اليوم عيد ميلادي.'],
      ['die Lehrerin', 'المدرّسة', 'Lehrer + in', 'Die **Lehrerin** erklärt die Grammatik.', 'المدرّسة تشرح القواعد.'],
      ['die Fahrkarte', 'التذكرة', 'fahren + Karte', 'Ich kaufe eine **Fahrkarte**.', 'أشتري تذكرة.'],
      ['das Schlafzimmer', 'غرفة النوم', 'schlafen + Zimmer', 'Das **Schlafzimmer** ist oben.', 'غرفة النوم في الأعلى.']
    ],
    a2: [
      ['die Wohnung', 'الشقة', 'wohnen + -ung', 'Wir suchen eine neue **Wohnung**.', 'نبحث عن شقة جديدة.'],
      ['die Zeitung', 'الجريدة', 'Zeit + -ung', 'Mein Vater liest jeden Morgen die **Zeitung**.', 'أبي يقرأ الجريدة كل صباح.'],
      ['die Einladung', 'الدعوة', 'einladen + -ung', 'Danke für die **Einladung**!', 'شكرًا على الدعوة!'],
      ['der Fahrer', 'السائق', 'fahren + -er', 'Der **Fahrer** ist sehr nett.', 'السائق لطيف جدًا.'],
      ['die Verkäuferin', 'البائعة', 'verkaufen + -er + -in', 'Die **Verkäuferin** hilft mir.', 'البائعة تساعدني.'],
      ['das Essen', 'الأكل', 'essen (Infinitiv)', 'Das **Essen** ist fertig.', 'الأكل جاهز.'],
      ['die Gesundheit', 'الصحة', 'gesund + -heit', '**Gesundheit** ist wichtig.', 'الصحة مهمة.'],
      ['die Krankheit', 'المرض', 'krank + -heit', 'Er hat eine schwere **Krankheit**.', 'عنده مرض خطير.'],
      ['der Arbeitsplatz', 'مكان العمل', 'Arbeit + s + Platz', 'Mein **Arbeitsplatz** ist im Zentrum.', 'مكان عملي في وسط المدينة.'],
      ['die Straßenbahn', 'الترام', 'Straße + n + Bahn', 'Ich fahre mit der **Straßenbahn**.', 'أركب الترام.'],
      ['das Häuschen', 'بيت صغير', 'Haus + -chen', 'Sie wohnen in einem **Häuschen** am See.', 'يسكنون في بيت صغير عند البحيرة.'],
      ['unfreundlich', 'غير ودود', 'un- + freundlich', 'Der Kellner war **unfreundlich**.', 'النادل كان غير ودود.'],
      ['arbeitslos', 'عاطل عن العمل', 'Arbeit + s + -los', 'Er ist seit zwei Monaten **arbeitslos**.', 'هو عاطل منذ شهرين.'],
      ['sonnig', 'مشمس', 'Sonne + -ig', 'Morgen wird es **sonnig**.', 'غدًا سيكون الجو مشمسًا.'],
      ['ägyptisch', 'مصري', 'Ägypten + -isch', 'Ich koche gern **ägyptisches** Essen.', 'أحب أن أطبخ الأكل المصري.']
    ],
    b1: [
      ['die Möglichkeit', 'الإمكانية', 'möglich + -keit', 'Es gibt viele **Möglichkeiten**.', 'توجد إمكانيات كثيرة.'],
      ['die Pünktlichkeit', 'الالتزام بالمواعيد', 'pünktlich + -keit', '**Pünktlichkeit** ist in Deutschland wichtig.', 'الالتزام بالمواعيد مهم في ألمانيا.'],
      ['die Erfahrung', 'الخبرة', 'erfahren + -ung', 'Ich habe viel **Erfahrung** in der Pflege.', 'عندي خبرة كبيرة في التمريض.'],
      ['die Bewerbung', 'طلب التوظيف', 'bewerben + -ung', 'Ich schreibe eine **Bewerbung**.', 'أكتب طلب توظيف.'],
      ['die Ausbildung', 'التدريب المهني', 'ausbilden + -ung', 'Sie macht eine **Ausbildung** als Köchin.', 'هي تتدرّب لتصبح طبّاخة.'],
      ['die Freundschaft', 'الصداقة', 'Freund + -schaft', 'Unsere **Freundschaft** ist mir wichtig.', 'صداقتنا مهمة لي.'],
      ['die Mannschaft', 'الفريق', 'Mann + -schaft', 'Die ägyptische **Mannschaft** hat gewonnen.', 'الفريق المصري فاز.'],
      ['die Sauberkeit', 'النظافة', 'sauber + -keit', 'Im Krankenhaus ist **Sauberkeit** sehr wichtig.', 'النظافة مهمة جدًا في المستشفى.'],
      ['die Kündigung', 'الاستقالة / الفصل', 'kündigen + -ung', 'Er hat die **Kündigung** bekommen.', 'وصله قرار الفصل.'],
      ['der Teilnehmer', 'المشارك', 'teilnehmen + -er', 'Jeder **Teilnehmer** bekommt ein Zertifikat.', 'كل مشارك يحصل على شهادة.'],
      ['kostenlos', 'مجاني', 'Kosten + -los', 'Der Eintritt ist **kostenlos**.', 'الدخول مجاني.'],
      ['waschbar', 'قابل للغسل', 'waschen + -bar', 'Die Jacke ist **waschbar**.', 'الجاكيت يمكن غسله.'],
      ['erreichbar', 'يمكن الوصول إليه', 'erreichen + -bar', 'Ich bin ab 9 Uhr **erreichbar**.', 'يمكن الاتصال بي من الساعة 9.'],
      ['rauchfrei', 'ممنوع التدخين', 'Rauch + -frei', 'Das Restaurant ist **rauchfrei**.', 'المطعم خالٍ من التدخين.'],
      ['hilfsbereit', 'مستعد للمساعدة', 'Hilfe + s + bereit', 'Meine Kollegen sind sehr **hilfsbereit**.', 'زملائي مستعدّون للمساعدة دائمًا.']
    ]
  },

  // [Endung, Arabisch, Beispiel, Beispiel AR, Symbol, Artikel]
  praep: [
    ['-ung', 'اسم من فعل', '[f:die] Wohnung, Zeitung, Übung', 'الشقة، الجريدة، التمرين', '', 'die'],
    ['-heit', 'اسم من صفة', '[f:die] Freiheit, Gesundheit, Krankheit', 'الحرية، الصحة، المرض', '', 'die'],
    ['-keit', 'اسم من صفة', '[f:die] Möglichkeit, Freundlichkeit', 'الإمكانية، اللطف', '', 'die'],
    ['-schaft', 'مجموعة / علاقة', '[f:die] Freundschaft, Mannschaft', 'الصداقة، الفريق', '', 'die'],
    ['-ion', 'كلمات أجنبية', '[f:die] Information, Lektion', 'المعلومة، الدرس', '', 'die'],
    ['-tät', 'كلمات أجنبية', '[f:die] Universität, Qualität', 'الجامعة، الجودة', '', 'die'],
    ['-in', 'المؤنث', '[f:die] Lehrerin, Ärztin', 'المدرّسة، الطبيبة', '', 'die'],
    ['-e (oft)', 'كثير من الأسماء', '[f:die] Lampe, Tasche, Straße', 'المصباح، الحقيبة، الشارع', '', 'meist die'],
    ['-chen', 'تصغير', '[n:das] Mädchen, Brötchen', 'البنت، الخبز الصغير', '', 'das'],
    ['-lein', 'تصغير', '[n:das] Fräulein, Büchlein', 'الآنسة (قديم)، كتيّب', '', 'das'],
    ['-ment', 'كلمات أجنبية', '[n:das] Dokument, Instrument', 'المستند، الآلة الموسيقية', '', 'das'],
    ['-um', 'كلمات أجنبية', '[n:das] Zentrum, Museum', 'المركز، المتحف', '', 'das'],
    ['Infinitiv', 'المصدر كاسم', '[n:das] Essen, Schwimmen', 'الأكل، السباحة', '', 'das'],
    ['-er (Person)', 'الشخص الذي يفعل', '[m:der] Fahrer, Lehrer', 'السائق، المدرّس', '', 'der'],
    ['-ling', 'شخص', '[m:der] Lehrling, Flüchtling', 'المتدرّب، اللاجئ', '', 'der'],
    ['-ismus', 'مذهب / مجال', '[m:der] Tourismus, Journalismus', 'السياحة، الصحافة', '', 'der']
  ],
  praepHinweis: 'في الكلمة المركّبة: الأداة دائمًا من الكلمة الأخيرة.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Der Artikel vom Kompositum', ar: 'اختر أداة الكلمة المركّبة', niveau: 'A2', items: [
      { s: '___ Haustür (das Haus + die Tür)', o: ['die', 'das', 'der'], a: 0, w: 'letztes Wort: die Tür.' },
      { s: '___ Kinderzimmer (die Kinder + das Zimmer)', o: ['das', 'die', 'der'], a: 0, w: 'letztes Wort: das Zimmer.' },
      { s: '___ Bahnhof (die Bahn + der Hof)', o: ['der', 'die', 'das'], a: 0, w: 'letztes Wort: der Hof.' },
      { s: '___ Kühlschrank (kühl + der Schrank)', o: ['der', 'die', 'das'], a: 0, w: 'der Schrank.' },
      { s: '___ Straßenbahn (die Straße + die Bahn)', o: ['die', 'der', 'das'], a: 0, w: 'die Bahn.' },
      { s: '___ Geburtstag (die Geburt + der Tag)', o: ['der', 'die', 'das'], a: 0, w: 'der Tag.' },
      { s: '___ Hausaufgabe (das Haus + die Aufgabe)', o: ['die', 'das', 'der'], a: 0, w: 'die Aufgabe.' },
      { s: '___ Arbeitsplatz (die Arbeit + der Platz)', o: ['der', 'die', 'das'], a: 0, w: 'der Platz.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Bilde das Kompositum', ar: 'اكتب الكلمة المركّبة', niveau: 'A2', items: [
      { s: 'das Zimmer zum Schlafen = das ___', a: ['Schlafzimmer'], w: 'schlafen + Zimmer.' },
      { s: 'der Tisch zum Schreiben = der ___', a: ['Schreibtisch'], w: 'schreiben + Tisch.' },
      { s: 'die Karte für die Fahrt = die ___', a: ['Fahrkarte'], w: 'fahren + Karte.' },
      { s: 'eine Stadt, die sehr groß ist = die ___', a: ['Großstadt'], w: 'groß + Stadt.' },
      { s: 'die Tür von einem Haus = die ___', a: ['Haustür'], w: 'Haus + Tür.' },
      { s: 'der Saft aus Orangen = der ___', a: ['Orangensaft'], w: 'Orange + n + Saft.' },
      { s: 'ein Buch mit Rezepten zum Kochen = das ___', a: ['Kochbuch'], w: 'kochen + Buch.' },
      { s: 'der Platz, wo man arbeitet = der ___', a: ['Arbeitsplatz'], w: 'Arbeit + s + Platz.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'der, die oder das?', ar: 'صنّف حسب النهاية', niveau: 'A2',
      gruppen: ['der', 'die', 'das'], items: [
      { s: '*Wohnung*', a: 1, w: '-ung ← die.' },
      { s: '*Freiheit*', a: 1, w: '-heit ← die.' },
      { s: '*Mädchen*', a: 2, w: '-chen ← das.' },
      { s: '*Fahrer*', a: 0, w: '-er (Person) ← der.' },
      { s: '*Freundlichkeit*', a: 1, w: '-keit ← die.' },
      { s: '*Dokument*', a: 2, w: '-ment ← das.' },
      { s: '*Information*', a: 1, w: '-ion ← die.' },
      { s: '*Tourismus*', a: 0, w: '-ismus ← der.' },
      { s: '*Zentrum*', a: 2, w: '-um ← das.' },
      { s: '*Freundschaft*', a: 1, w: '-schaft ← die.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'Nomen aus Verben', ar: 'اختر الاسم المناسب', niveau: 'A2', items: [
      { s: 'wohnen → die ___', o: ['Wohnung', 'Wohner', 'Wohnheit'], a: 0, w: '-ung ← die.' },
      { s: 'fahren → der ___ (Person)', o: ['Fahrer', 'Fahrung', 'Fahrheit'], a: 0, w: '-er ← Person.' },
      { s: 'lesen → das ___ (die Tätigkeit)', o: ['Lesen', 'Leser', 'Lesheit'], a: 0, w: 'Infinitiv ← das.' },
      { s: 'erfahren → die ___', o: ['Erfahrung', 'Erfahrer', 'Erfahrheit'], a: 0, w: '-ung.' },
      { s: 'verkaufen → die ___ (Frau)', o: ['Verkäuferin', 'Verkaufin', 'Verkaufung'], a: 0, w: '-er + -in, mit Umlaut.' },
      { s: 'bewerben → die ___', o: ['Bewerbung', 'Bewerbheit', 'Bewerbkeit'], a: 0, w: '-ung.' },
      { s: 'malen → der ___ (Person)', o: ['Maler', 'Malung', 'Malheit'], a: 0, w: '-er ← Person.' },
      { s: 'einladen → die ___', o: ['Einladung', 'Einlader', 'Einladheit'], a: 0, w: '-ung.' }
    ] },
    { id: 'u5', typ: 'luecke', titel: 'Adjektive bilden', ar: 'اكتب الصفة', niveau: 'A2', items: [
      { s: 'nicht freundlich = ___', a: ['unfreundlich'], w: 'un- = nicht.' },
      { s: 'ohne Arbeit = ___', a: ['arbeitslos'], w: '-los = ohne.' },
      { s: 'Man kann das Wasser trinken. Es ist ___.', a: ['trinkbar'], w: '-bar = man kann.' },
      { s: 'Heute scheint die Sonne. Es ist ___.', a: ['sonnig'], w: 'Sonne + -ig.' },
      { s: 'Das Essen kommt aus Ägypten. Es ist ___.', a: ['ägyptisch'], w: '-isch ← Herkunft.' },
      { s: 'Es kostet nichts. Es ist ___.', a: ['kostenlos', 'gratis'], w: '-los = ohne Kosten.' },
      { s: 'nicht pünktlich = ___', a: ['unpünktlich'], w: 'un- = nicht.' },
      { s: 'Es gibt viel Wind. Es ist ___.', a: ['windig'], w: 'Wind + -ig.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A2', items: [
      { s: 'Ich habe das Haustür schon abgeschlossen.', f: 2, k: 'die', w: 'die Tür ← die Haustür.' },
      { s: 'Der Kinderzimmer ist sehr klein.', f: 0, k: 'Das', w: 'das Zimmer ← das Kinderzimmer.' },
      { s: 'Die Kühlschrank ist leider kaputt.', f: 0, k: 'Der', w: 'der Schrank ← der Kühlschrank.' },
      { s: 'Wo ist das Fahrkarte für den Zug?', f: 2, k: 'die', w: 'die Karte ← die Fahrkarte.' },
      { s: 'Das Freiheit ist sehr wichtig.', f: 0, k: 'Die', w: '-heit ← die.' },
      { s: 'Die Mädchen spielt im Garten.', f: 0, k: 'Das', w: '-chen ← das.' },
      { s: 'Ich lese der Zeitung jeden Morgen.', f: 2, k: 'die', w: '-ung ← die (Akkusativ: die).' },
      { s: 'Meine Schwester ist Lehrer von Beruf.', f: 3, k: 'Lehrerin', w: 'Frau ← -in.' }
    ] },
    { id: 'u7', typ: 'mc', titel: 'Was bedeutet das?', ar: 'ما معنى الكلمة؟', niveau: 'A2', items: [
      { s: 'unmöglich bedeutet:', o: ['nicht möglich', 'sehr möglich', 'vielleicht möglich'], a: 0, w: 'un- = nicht.' },
      { s: 'arbeitslos bedeutet:', o: ['ohne Arbeit', 'mit viel Arbeit', 'gern arbeiten'], a: 0, w: '-los = ohne.' },
      { s: 'waschbar bedeutet:', o: ['Man kann es waschen.', 'Es ist schon gewaschen.', 'Es ist schmutzig.'], a: 0, w: '-bar = man kann.' },
      { s: 'das Häuschen ist:', o: ['ein kleines Haus', 'ein großes Haus', 'ein altes Haus'], a: 0, w: '-chen = klein.' },
      { s: 'eine Großstadt ist:', o: ['eine große Stadt', 'eine alte Stadt', 'ein Dorf'], a: 0, w: 'groß + Stadt.' },
      { s: 'die Fahrerin ist:', o: ['eine Frau, die fährt', 'ein Auto', 'eine Fahrt'], a: 0, w: '-er + -in.' },
      { s: 'sonnig bedeutet:', o: ['mit viel Sonne', 'ohne Sonne', 'am Sonntag'], a: 0, w: '-ig = mit.' },
      { s: 'das Schwimmen ist:', o: ['die Tätigkeit „schwimmen“', 'ein Schwimmbad', 'eine Person, die schwimmt'], a: 0, w: 'Infinitiv als Nomen.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Endungen (B1)', ar: 'النهايات في المستوى B1', niveau: 'B1', items: [
      { s: 'Pünktlich___ ist in Deutschland sehr wichtig.', o: ['keit', 'heit', 'ung'], a: 0, w: 'nach -lich ← -keit.' },
      { s: 'Die Gesund___ ist das Wichtigste.', o: ['heit', 'keit', 'ung'], a: 0, w: 'gesund ← -heit.' },
      { s: 'Ich habe viel Erfahr___ in der Pflege.', o: ['ung', 'heit', 'keit'], a: 0, w: 'Verb ← -ung.' },
      { s: 'Zwischen uns ist eine gute Freund___ entstanden.', o: ['schaft', 'heit', 'ung'], a: 0, w: 'Freund ← -schaft.' },
      { s: 'Dieses Medikament ist rezept___.', o: ['frei', 'los', 'bar'], a: 0, w: 'rezeptfrei = ohne Rezept.' },
      { s: 'Die Möglich___, online zu lernen, ist praktisch.', o: ['keit', 'heit', 'ung'], a: 0, w: 'nach -lich ← -keit.' },
      { s: 'Jeder Teilnehm___ muss sich anmelden.', o: ['er', 'ung', 'heit'], a: 0, w: 'Person ← -er.' },
      { s: 'Das Wasser hier ist nicht trink___.', o: ['bar', 'lich', 'ig'], a: 0, w: '-bar = man kann.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Meine neue Wohnung', ar: 'شقتي الجديدة', niveau: 'A2', stimme: 'w',
      saetze: [
        'Ich habe endlich eine **Wohnung** in der **Innenstadt** gefunden.',
        'Sie hat ein **Wohnzimmer**, ein **Schlafzimmer** und ein kleines **Kinderzimmer**.',
        'In der Küche gibt es einen großen **Kühlschrank** und eine **Spülmaschine**.',
        'Vor dem Haus ist eine **Bushaltestelle**, und die **Straßenbahn** fährt auch in der Nähe.',
        'Mein **Vermieter** ist sehr **freundlich** und **hilfsbereit**.',
        'Die **Nachbarin** ist **Lehrerin** an einer **Grundschule**.',
        'Leider ist die **Wohnung** nicht billig, aber die Lage ist **unglaublich** gut.',
        'Die **Einladung** zur **Einweihungsparty** schicke ich euch morgen!'
      ],
      fragen: [
        { s: 'Wo liegt die Wohnung?', o: ['in der Innenstadt', 'auf dem Land', 'am Stadtrand'], a: 0, w: 'eine Wohnung in der Innenstadt.' },
        { s: 'Was gibt es in der Küche?', o: ['einen Kühlschrank und eine Spülmaschine', 'nur einen Herd', 'eine Waschmaschine'], a: 0, w: 'einen großen Kühlschrank und eine Spülmaschine.' },
        { s: 'Was ist die Nachbarin von Beruf?', o: ['Lehrerin', 'Ärztin', 'Verkäuferin'], a: 0, w: 'Die Nachbarin ist Lehrerin.' },
        { s: 'Was schickt die Frau morgen?', o: ['die Einladung', 'die Miete', 'ein Foto'], a: 0, w: 'Die Einladung … schicke ich euch morgen.' }
      ] },
    { id: 'h2', titel: 'Ein Ausbildungsplatz', ar: 'مكان للتدريب المهني', niveau: 'B1', stimme: 'm',
      saetze: [
        'Ich suche einen **Ausbildungsplatz** als **Elektroniker**.',
        'Ich habe schon eine **Bewerbung** an eine Firma in Hannover geschickt.',
        'Für die **Ausbildung** braucht man **Pünktlichkeit**, **Zuverlässigkeit** und **Teamfähigkeit**.',
        'In Ägypten hatte ich schon **Berufserfahrung** in einer **Werkstatt**.',
        'Meine **Deutschkenntnisse** sind jetzt auf B1-Niveau.',
        'Gestern habe ich eine **Einladung** zum **Vorstellungsgespräch** bekommen.',
        'Ich bin ein bisschen nervös, aber auch sehr **glücklich**.',
        'Wenn alles klappt, beginnt meine **Ausbildung** im Herbst.'
      ],
      fragen: [
        { s: 'Was möchte er werden?', o: ['Elektroniker', 'Mechaniker', 'Koch'], a: 0, w: 'einen Ausbildungsplatz als Elektroniker.' },
        { s: 'Was braucht man für die Ausbildung?', o: ['Pünktlichkeit, Zuverlässigkeit und Teamfähigkeit', 'ein Auto', 'viel Geld'], a: 0, w: 'Pünktlichkeit, Zuverlässigkeit und Teamfähigkeit.' },
        { s: 'Wo hatte er Berufserfahrung?', o: ['in einer Werkstatt in Ägypten', 'in einem Hotel', 'in einem Krankenhaus'], a: 0, w: 'In Ägypten … in einer Werkstatt.' },
        { s: 'Was hat er gestern bekommen?', o: ['eine Einladung zum Vorstellungsgespräch', 'eine Absage', 'einen Arbeitsvertrag'], a: 0, w: 'eine Einladung zum Vorstellungsgespräch.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: '___ Schreibtisch', o: ['der', 'die', 'das'], a: 0, w: 'der Tisch.' },
    { typ: 'mc', s: '___ Fahrkarte', o: ['die', 'der', 'das'], a: 0, w: 'die Karte.' },
    { typ: 'mc', s: '___ Wohnzimmer', o: ['das', 'der', 'die'], a: 0, w: 'das Zimmer.' },
    { typ: 'mc', s: 'Die Frau, die unterrichtet, ist eine ___.', o: ['Lehrerin', 'Lehrer', 'Lehrung'], a: 0, w: '-in.' },
    { typ: 'mc', s: 'wohnen → die ___', o: ['Wohnung', 'Wohnheit', 'Wohnkeit'], a: 0, w: '-ung.' },
    { typ: 'mc', s: '___ Mädchen', o: ['das', 'die', 'der'], a: 0, w: '-chen ← das.' },
    { typ: 'mc', s: 'nicht freundlich = ___', o: ['unfreundlich', 'freundlos', 'freundbar'], a: 0, w: 'un-.' },
    { typ: 'mc', s: 'ohne Arbeit = ___', o: ['arbeitslos', 'unarbeitlich', 'arbeitbar'], a: 0, w: '-los.' },
    { typ: 'mc', s: '___ Freiheit', o: ['die', 'der', 'das'], a: 0, w: '-heit ← die.' },
    { typ: 'mc', s: 'Es regnet viel. Das Wetter ist ___.', o: ['regnerisch', 'regenbar', 'unregen'], a: 0, w: 'regnerisch.' },
    { typ: 'mc', s: '___ Zeitung', o: ['die', 'der', 'das'], a: 0, w: '-ung ← die.' },
    { typ: 'mc', s: 'pünktlich → die ___', o: ['Pünktlichkeit', 'Pünktlichheit', 'Pünktlichung'], a: 0, w: '-keit (B1).' },
    { typ: 'luecke', s: 'das Zimmer für Kinder = das ___', a: ['Kinderzimmer'], w: 'Kinder + Zimmer.' },
    { typ: 'luecke', s: 'der Mann, der Taxi fährt = der ___', a: ['Taxifahrer'], w: 'Taxi + Fahrer.' },
    { typ: 'luecke', s: 'die Frau, die verkauft = die ___', a: ['Verkäuferin'], w: '-er + -in.' },
    { typ: 'luecke', s: 'krank → die ___', a: ['Krankheit'], w: '-heit.' },
    { typ: 'luecke', s: 'ein kleines Haus = das ___', a: ['Häuschen'], w: '-chen + Umlaut.' },
    { typ: 'luecke', s: 'Man kann es essen. Es ist ___.', a: ['essbar'], w: '-bar.' },
    { typ: 'luecke', s: 'nicht möglich = ___', a: ['unmöglich'], w: 'un-.' },
    { typ: 'luecke', s: 'Ich lade dich ein. Hier ist die ___.', a: ['Einladung'], w: 'einladen + -ung.' }
  ]
};
