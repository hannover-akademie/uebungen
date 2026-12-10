/* Grammatiktrainer – Modul Adjektivdeklination mit und ohne Artikel (B1, Einheit 79)
   bestimmter Artikel, unbestimmter Artikel, Nullartikel · Nominativ, Akkusativ, Dativ, Genitiv */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['adjektivdeklination'] = {
  id: 'adjektivdeklination', titel: 'Adjektivdeklination mit und ohne Artikel', ar: 'نهايات الصفات مع الأداة وبدونها', niveau: 'B1',
  intro: 'الصفة قبل الاسم تأخذ نهاية. هذه النهاية تتغيّر حسب الأداة: der أو ein أو بدون أداة. القاعدة الذهبيّة: إذا لم تُظهر الأداة جنس الاسم وحالته، فالصفة تُظهرهما.',
  tabVerben: ['🔤', 'أمثلة مهمّة'],
  tabPraep: ['🧩', 'قواعد سريعة'],
  verbenTitel: 'Typische Verbindungen',
  verbenAr: 'تراكيب شائعة: صفة + اسم',
  verbenText: 'في العمود الثالث نوع الأداة والحالة.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن تعبير',
  praepTitel: 'Schnelle Regeln',
  praepAr: 'قواعد سريعة للنهايات',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى نهايات الصفات المكتوبة بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Nach dem bestimmten Artikel', ar: 'بعد الأداة المعرّفة', svg: 'adj-dekl',
      text: 'بعد der و die و das (وكذلك dieser و jeder و welcher) تكون النهاية ‎-e أو ‎-en فقط. ‎-e في Nominativ المفرد، وفي Akkusativ المؤنّث والمحايد. وفي كل الحالات الأخرى ‎-en.',
      bsp: [['**der** neu**e** Kollege', 'الزميل الجديد'],
            ['Ich kenne **den** neu**en** Kollegen.', 'أعرف الزميل الجديد.'],
            ['mit **der** nett**en** Nachbarin', 'مع الجارة اللطيفة']] },
    { titel: 'Nach dem unbestimmten Artikel', ar: 'بعد الأداة النكرة', svg: '',
      text: 'بعد ein و kein و mein: في ثلاثة مواضع لا تُظهر الأداة الجنس (ein Mann، ein Kind، ein Kind في Akkusativ)، لذلك تأخذ الصفة ‎-er أو ‎-es.',
      bsp: [['**ein** neu**er** Computer', 'حاسوب جديد'],
            ['**ein** klein**es** Kind', 'طفل صغير'],
            ['Ich habe **eine** groß**e** Wohnung.', 'عندي شقّة كبيرة.'],
            ['mit **meinem** best**en** Freund', 'مع أعزّ صديق لي']] },
    { titel: 'Ohne Artikel', ar: 'بدون أداة', svg: '',
      text: 'إذا لم توجد أداة، تأخذ الصفة نهاية الأداة المعرّفة: ‎-er و ‎-es و ‎-e و ‎-em. استثناء: في Genitiv المذكّر والمحايد تكون النهاية ‎-en.',
      bsp: [['Ich trinke gern heiß**en** Tee.', 'أحبّ شرب الشاي الساخن.'],
            ['Frisch**es** Brot schmeckt gut.', 'الخبز الطازج لذيذ.'],
            ['mit groß**er** Freude', 'بفرح كبير'],
            ['Lieb**e** Grüße', 'تحيّات حارّة']] },
    { titel: 'Plural', ar: 'الجمع', svg: '',
      text: 'بعد die و keine و meine في الجمع: دائمًا ‎-en. وبدون أداة في الجمع: ‎-e في Nominativ و Akkusativ، و ‎-en في Dativ، و ‎-er في Genitiv.',
      bsp: [['**die** neu**en** Schuhe', 'الأحذية الجديدة'],
            ['**keine** gut**en** Ideen', 'لا أفكار جيّدة'],
            ['neu**e** Schuhe', 'أحذية جديدة'],
            ['mit neu**en** Freunden', 'مع أصدقاء جدد']] }
  ],

  tabellen: [
    { titel: 'Bestimmter Artikel', ar: 'بعد der / die / das',
      kopf: ['', 'maskulin', 'neutral', 'feminin', 'Plural'],
      zeilen: [['Nom.', 'der alt**e** Mann', 'das klein**e** Kind', 'die jung**e** Frau', 'die neu**en** Schuhe'], ['Akk.', 'den alt**en** Mann', 'das klein**e** Kind', 'die jung**e** Frau', 'die neu**en** Schuhe'], ['Dat.', 'dem alt**en** Mann', 'dem klein**en** Kind', 'der jung**en** Frau', 'den neu**en** Schuhen'], ['Gen.', 'des alt**en** Mannes', 'des klein**en** Kindes', 'der jung**en** Frau', 'der neu**en** Schuhe']] },
    { titel: 'Unbestimmter Artikel', ar: 'بعد ein / kein / mein',
      kopf: ['', 'maskulin', 'neutral', 'feminin', 'Plural (kein)'],
      zeilen: [['Nom.', 'ein alt**er** Mann', 'ein klein**es** Kind', 'eine jung**e** Frau', 'keine neu**en** Schuhe'], ['Akk.', 'einen alt**en** Mann', 'ein klein**es** Kind', 'eine jung**e** Frau', 'keine neu**en** Schuhe'], ['Dat.', 'einem alt**en** Mann', 'einem klein**en** Kind', 'einer jung**en** Frau', 'keinen neu**en** Schuhen'], ['Gen.', 'eines alt**en** Mannes', 'eines klein**en** Kindes', 'einer jung**en** Frau', 'keiner neu**en** Schuhe']] },
    { titel: 'Ohne Artikel', ar: 'بدون أداة',
      kopf: ['', 'maskulin', 'neutral', 'feminin', 'Plural'],
      zeilen: [['Nom.', 'heiß**er** Tee', 'frisch**es** Brot', 'kalt**e** Milch', 'neu**e** Schuhe'], ['Akk.', 'heiß**en** Tee', 'frisch**es** Brot', 'kalt**e** Milch', 'neu**e** Schuhe'], ['Dat.', 'heiß**em** Tee', 'frisch**em** Brot', 'kalt**er** Milch', 'neu**en** Schuhen'], ['Gen.', 'heiß**en** Tees', 'frisch**en** Brotes', 'kalt**er** Milch', 'neu**er** Schuhe']] }
  ],

  // [Ausdruck, Arabisch, Form, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['ein großes Haus', 'بيت كبير', 'ein + neutral, Nom./Akk.', 'Wir haben **ein großes** Haus.', 'عندنا بيت كبير.'],
      ['der rote Pullover', 'الكنزة الحمراء', 'der + maskulin, Nom.', '**Der rote** Pullover ist schön.', 'الكنزة الحمراء جميلة.']
    ],
    a2: [
      ['einen neuen Job', 'عملًا جديدًا', 'ein + maskulin, Akk.', 'Ich suche **einen neuen** Job.', 'أبحث عن عمل جديد.'],
      ['mit dem alten Auto', 'بالسيّارة القديمة', 'der + neutral, Dat.', 'Ich fahre **mit dem alten** Auto.', 'أقود السيّارة القديمة.'],
      ['in einer kleinen Stadt', 'في مدينة صغيرة', 'ein + feminin, Dat.', 'Ich wohne **in einer kleinen** Stadt.', 'أسكن في مدينة صغيرة.'],
      ['Liebe Grüße', 'تحيّات حارّة', 'ohne Artikel, Plural', '**Liebe** Grüße, deine Mona', 'تحيّات حارّة، منى']
    ],
    b1: [
      ['Sehr geehrte Damen und Herren', 'السادة الكرام', 'ohne Artikel, Plural', '**Sehr geehrte** Damen und Herren, …', 'السادة الكرام، …'],
      ['mit freundlichen Grüßen', 'مع أطيب التحيّات', 'ohne Artikel, Dat. Plural', '**Mit freundlichen** Grüßen, Ahmed Ali', 'مع أطيب التحيّات، أحمد علي'],
      ['mit großem Interesse', 'باهتمام كبير', 'ohne Artikel, Dat. neutral', 'Ich habe Ihre Anzeige **mit großem** Interesse gelesen.', 'قرأت إعلانكم باهتمام كبير.'],
      ['bei schönem Wetter', 'في الطقس الجميل', 'ohne Artikel, Dat. neutral', '**Bei schönem** Wetter grillen wir.', 'في الطقس الجميل نشوي.'],
      ['gute Deutschkenntnisse', 'معرفة جيّدة بالألمانيّة', 'ohne Artikel, Plural', 'Sie haben **gute** Deutschkenntnisse.', 'لديك معرفة جيّدة بالألمانيّة.'],
      ['eine unbefristete Stelle', 'وظيفة دائمة', 'ein + feminin, Akk.', 'Ich suche **eine unbefristete** Stelle.', 'أبحث عن وظيفة دائمة.'],
      ['des letzten Jahres', 'العام الماضي', 'der + neutral, Gen.', 'Am Ende **des letzten** Jahres bin ich umgezogen.', 'في نهاية العام الماضي انتقلت.'],
      ['in der nächsten Woche', 'في الأسبوع القادم', 'der + feminin, Dat.', '**In der nächsten** Woche habe ich frei.', 'في الأسبوع القادم عندي إجازة.'],
      ['viele nette Leute', 'كثير من الناس اللطفاء', 'ohne Artikel, Plural', 'Im Kurs habe ich **viele nette** Leute kennengelernt.', 'في الدورة تعرّفت على كثير من الناس اللطفاء.']
    ]
  },

  // [Wort, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['der / die / das + Adj.', 'مع الأداة المعرّفة', 'die nett**e** Frau', 'المرأة اللطيفة', '🅰️', 'nur -e oder -en'],
    ['ein (mask. Nom.)', 'مذكّر نكرة', 'ein nett**er** Mann', 'رجل لطيف', '♂️', '-er'],
    ['ein (neutr. Nom./Akk.)', 'محايد نكرة', 'ein nett**es** Kind', 'طفل لطيف', '⚪', '-es'],
    ['Dativ und Genitiv', 'Dativ و Genitiv', 'mit dem / einem nett**en** Mann', 'مع الرجل اللطيف', '📌', 'mit Artikel immer -en'],
    ['ohne Artikel', 'بدون أداة', 'mit nett**em** Gruß', 'مع تحيّة لطيفة', '🚫', 'Endung wie der Artikel'],
    ['Plural mit Artikel', 'الجمع مع أداة', 'die / keine nett**en** Leute', 'الناس اللطفاء', '👥', 'immer -en']
  ],
  praepHinweis: 'حيلة سريعة: في Dativ دائمًا ‎-en إذا كانت هناك أداة.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Wähle die Endung', ar: 'اختر النهاية الصحيحة', niveau: 'B1', items: [
      { s: 'Der neu___ Kollege kommt aus Syrien.', o: ['-e', '-en', '-er'], a: 0, w: 'der + Nom. ← -e.' },
      { s: 'Ich habe einen neu___ Kollegen.', o: ['-en', '-e', '-er'], a: 0, w: 'einen + Akk. ← -en.' },
      { s: 'Das ist ein schön___ Geschenk.', o: ['-es', '-e', '-en'], a: 0, w: 'ein + neutral ← -es.' },
      { s: 'Wir wohnen in einer klein___ Wohnung.', o: ['-en', '-e', '-er'], a: 0, w: 'Dativ ← -en.' },
      { s: 'Ich trinke gern kalt___ Wasser.', o: ['-es', '-e', '-en'], a: 0, w: 'ohne Artikel, neutral ← -es.' },
      { s: 'Mit freundlich___ Grüßen', o: ['-en', '-e', '-er'], a: 0, w: 'Dativ Plural ← -en.' },
      { s: 'Das ist ein nett___ Mann.', o: ['-er', '-e', '-en'], a: 0, w: 'ein + mask. Nom. ← -er.' },
      { s: 'Ich kaufe die rot___ Tasche.', o: ['-e', '-en', '-es'], a: 0, w: 'die + Akk. feminin ← -e.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze die Adjektivendung', ar: 'أكمل نهاية الصفة', niveau: 'B1', items: [
      { s: 'Ich suche eine groß___ Wohnung.', a: ['e'], w: 'eine + Akk. feminin ← -e.' },
      { s: 'Er hat ein neu___ Auto gekauft.', a: ['es'], w: 'ein + Akk. neutral ← -es.' },
      { s: 'Wir sprechen mit dem nett___ Nachbarn.', a: ['en'], w: 'Dativ ← -en.' },
      { s: 'Ich esse gern frisch___ Brot.', a: ['es'], w: 'ohne Artikel, Akk. neutral ← -es.' },
      { s: 'Bei schlecht___ Wetter bleiben wir zu Hause.', a: ['em'], w: 'ohne Artikel, Dativ neutral ← -em.' },
      { s: 'Die neu___ Schuhe sind bequem.', a: ['en'], w: 'die + Plural ← -en.' },
      { s: 'Ich trinke heiß___ Tee mit Minze.', a: ['en'], w: 'ohne Artikel, Akk. maskulin ← -en.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'Welche Endung fehlt?', ar: 'صنّف حسب النهاية', niveau: 'B1',
      gruppen: ['-e', '-en', '-er', '-es'], items: [
      { s: 'die *klein* Tochter (Nom.)', a: 0, w: 'die + Nom. ← -e.' },
      { s: 'das *alt* Haus (Akk.)', a: 0, w: 'das + Akk. ← -e.' },
      { s: 'mit dem *neu* Handy', a: 1, w: 'Dativ ← -en.' },
      { s: 'einen *gut* Job', a: 1, w: 'Akk. maskulin ← -en.' },
      { s: 'ein *jung* Arzt (Nom.)', a: 2, w: 'ein + mask. Nom. ← -er.' },
      { s: '*kalt* Milch (Dativ)', a: 2, w: 'ohne Artikel, Dativ feminin ← -er.' },
      { s: 'ein *klein* Zimmer', a: 3, w: 'ein + neutral ← -es.' },
      { s: '*frisch* Obst (Nom.)', a: 3, w: 'ohne Artikel, neutral ← -es.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde Sätze mit Adjektiven', ar: 'رتّب الكلمات', niveau: 'B1', items: [
      { w: ['Ich', 'suche', 'eine', 'günstige', 'Wohnung', 'in', 'Hannover'], p: '.', alt: [], ar: 'أبحث عن شقّة رخيصة في هانوفر.', g: 'Artikel + Adjektiv + Nomen.' },
      { w: ['Wir', 'haben', 'einen', 'neuen', 'Kühlschrank', 'gekauft'], p: '.', alt: [], ar: 'اشترينا ثلّاجة جديدة.', g: 'einen neuen.' },
      { w: ['Der', 'junge', 'Mann', 'arbeitet', 'in', 'einer', 'großen', 'Firma'], p: '.', alt: [], ar: 'الشاب يعمل في شركة كبيرة.', g: 'der junge · einer großen.' },
      { w: ['Bei', 'schönem', 'Wetter', 'gehen', 'wir', 'in', 'den', 'Park'], p: '.', alt: [], ar: 'في الطقس الجميل نذهب إلى الحديقة.', g: 'ohne Artikel, Dativ ← -em.' },
      { w: ['Sie', 'hat', 'ein', 'kleines', 'Kind', 'und', 'einen', 'großen', 'Hund'], p: '.', alt: [], ar: 'عندها طفل صغير وكلب كبير.', g: 'ein kleines · einen großen.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Ich habe einen neue Job in Hannover.', f: 3, k: 'neuen', w: 'einen + Akk. ← -en.' },
      { s: 'Das ist ein schöne Haus mit Garten.', f: 3, k: 'schönes', w: 'ein + neutral ← -es.' },
      { s: 'Wir wohnen in einer kleine Wohnung.', f: 4, k: 'kleinen', w: 'Dativ ← -en.' },
      { s: 'Mit freundliche Grüßen, Ahmed Ali', f: 1, k: 'freundlichen', w: 'Dativ Plural ← -en.' },
      { s: 'Der alten Mann wartet an der Haltestelle.', f: 1, k: 'alte', w: 'der + Nom. ← -e.' },
      { s: 'Ich trinke gern heißer Tee am Morgen.', f: 3, k: 'heißen', w: 'ohne Artikel, Akk. maskulin ← -en.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Wohnungsanzeige', ar: 'إعلان شقّة', niveau: 'B1', stimme: 'w',
      saetze: [
        'Wir vermieten eine **schöne** Dreizimmerwohnung in einem **ruhigen** Stadtteil.',
        'Die Wohnung hat ein **großes** Wohnzimmer und eine **moderne** Küche.',
        'Im **kleinen** Bad gibt es eine Dusche.',
        'Vom **hellen** Schlafzimmer sieht man einen **schönen** Park.',
        'Die Wohnung liegt im **dritten** Stock, aber es gibt einen **neuen** Aufzug.',
        'Wir suchen **nette** Mieter, gern auch eine Familie mit **kleinen** Kindern.',
        'Bei **großem** Interesse rufen Sie uns bitte an.'
      ],
      fragen: [
        { s: 'Wie ist der Stadtteil?', o: ['ruhig', 'laut', 'teuer'], a: 0, w: 'in einem ruhigen Stadtteil.' },
        { s: 'Wie ist die Küche?', o: ['modern', 'klein', 'alt'], a: 0, w: 'eine moderne Küche.' },
        { s: 'In welchem Stock liegt die Wohnung?', o: ['im dritten Stock', 'im ersten Stock', 'im Erdgeschoss'], a: 0, w: 'im dritten Stock.' },
        { s: 'Was sieht man vom Schlafzimmer?', o: ['einen Park', 'einen Parkplatz', 'eine Straße'], a: 0, w: 'einen schönen Park.' }
      ] },
    { id: 'h2', titel: 'Ein besonderer Tag', ar: 'يوم مميّز', niveau: 'B1', stimme: 'm',
      saetze: [
        'Letzten Samstag war die Hochzeit meines **besten** Freundes.',
        'Er hat eine **nette** Frau aus Alexandria geheiratet.',
        'Die Braut trug ein **weißes** Kleid und der Bräutigam einen **dunklen** Anzug.',
        'Im **großen** Saal gab es **leckeres** Essen und **arabische** Musik.',
        'Ich habe viele **alte** Freunde wiedergesehen.',
        'Mit **müden** Füßen, aber **glücklichem** Herzen bin ich spät nach Hause gekommen.'
      ],
      fragen: [
        { s: 'Wessen Hochzeit war es?', o: ['die Hochzeit seines besten Freundes', 'seine eigene Hochzeit', 'die Hochzeit seines Bruders'], a: 0, w: 'meines besten Freundes.' },
        { s: 'Woher kommt die Braut?', o: ['aus Alexandria', 'aus Kairo', 'aus Hannover'], a: 0, w: 'aus Alexandria.' },
        { s: 'Was trug der Bräutigam?', o: ['einen dunklen Anzug', 'ein weißes Hemd', 'eine Jeans'], a: 0, w: 'einen dunklen Anzug.' },
        { s: 'Welche Musik gab es?', o: ['arabische Musik', 'deutsche Musik', 'keine Musik'], a: 0, w: 'arabische Musik.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Die klein___ Kinder spielen im Garten.', o: ['-en', '-e', '-er'], a: 0, w: 'Plural mit Artikel ← -en.' },
    { typ: 'mc', s: 'Ich habe einen gut___ Arzt gefunden.', o: ['-en', '-er', '-e'], a: 0, w: 'Akk. maskulin ← -en.' },
    { typ: 'mc', s: 'Das ist ein interessant___ Buch.', o: ['-es', '-e', '-en'], a: 0, w: 'ein + neutral ← -es.' },
    { typ: 'mc', s: 'Er kommt mit seiner neu___ Freundin.', o: ['-en', '-e', '-er'], a: 0, w: 'Dativ ← -en.' },
    { typ: 'mc', s: 'Mein alt___ Laptop ist kaputt.', o: ['-er', '-e', '-en'], a: 0, w: 'mein + mask. Nom. ← -er.' },
    { typ: 'mc', s: 'Ich trinke kalt___ Milch.', o: ['-e', '-er', '-es'], a: 0, w: 'ohne Artikel, Akk. feminin ← -e.' },
    { typ: 'mc', s: 'Bei gut___ Wetter fahren wir ans Meer.', o: ['-em', '-en', '-es'], a: 0, w: 'ohne Artikel, Dativ ← -em.' },
    { typ: 'mc', s: 'Sehr geehrt___ Damen und Herren,', o: ['-e', '-en', '-er'], a: 0, w: 'ohne Artikel, Plural Nom. ← -e.' },
    { typ: 'mc', s: 'Der Vater des klein___ Jungen arbeitet hier.', o: ['-en', '-e', '-es'], a: 0, w: 'Genitiv ← -en.' },
    { typ: 'mc', s: 'Welche Form ist richtig?', o: ['ein großer Tisch', 'ein große Tisch', 'ein großen Tisch'], a: 0, w: 'ein + mask. Nom. ← -er.' },
    { typ: 'mc', s: 'Wir haben keine frei___ Termine mehr.', o: ['-en', '-e', '-er'], a: 0, w: 'keine + Plural ← -en.' },
    { typ: 'mc', s: 'Ich wünsche dir einen schön___ Tag!', o: ['-en', '-er', '-e'], a: 0, w: 'Akk. maskulin ← -en.' },
    { typ: 'luecke', s: 'Ich suche eine billig___ Wohnung.', a: ['e'], w: 'eine + Akk. feminin ← -e.' },
    { typ: 'luecke', s: 'Das ist ein gut___ Restaurant.', a: ['es'], w: 'ein + neutral ← -es.' },
    { typ: 'luecke', s: 'Wir fahren mit dem neu___ Auto.', a: ['en'], w: 'Dativ ← -en.' },
    { typ: 'luecke', s: 'Der jung___ Mann ist mein Bruder.', a: ['e'], w: 'der + Nom. ← -e.' },
    { typ: 'luecke', s: 'Ich habe einen klein___ Sohn.', a: ['en'], w: 'einen + Akk. ← -en.' },
    { typ: 'luecke', s: 'Mit freundlich___ Grüßen', a: ['en'], w: 'Dativ Plural ← -en.' },
    { typ: 'luecke', s: 'Ich esse gern frisch___ Obst.', a: ['es'], w: 'ohne Artikel, neutral ← -es.' },
    { typ: 'luecke', s: 'Das ist ein alt___ Mann.', a: ['er'], w: 'ein + mask. Nom. ← -er.' }
  ]
};
