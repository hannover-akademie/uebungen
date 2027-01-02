/* Grammatiktrainer – Modul Relativpronomen im Genitiv (B2–C1)
   dessen (mask./neutr.), deren (fem./Plural); Nomen danach ohne Artikel, Adjektiv stark; Präposition + dessen/deren; Unterschied zu Possessivartikel sein/ihr */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-relativ-genitiv'] = {
  id: 'b2-relativ-genitiv', titel: 'Relativpronomen im Genitiv', ar: 'ضمائر الصلة في Genitiv', niveau: 'B2–C1',
  intro: 'ضمير الصلة في Genitiv يعبّر عن الملكية: der Mann, dessen Auto kaputt ist (الرجل الذي سيّارته معطّلة). dessen للمذكّر والمحايد، deren للمؤنّث والجمع. الاسم بعده يأتي بدون أداة، وشكل dessen/deren لا يتغيّر.',
  tabVerben: ['🔑', 'أمثلة'],
  tabPraep: ['📌', 'مع حرف جرّ'],
  verbenTitel: 'Relativsätze mit dessen und deren',
  verbenAr: 'جمل صلة مع dessen وderen',
  verbenText: 'العمود الثالث: جنس الاسم الأوّل.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن تعبير',
  praepTitel: 'Präposition + dessen / deren',
  praepAr: 'حرف جرّ + dessen / deren',
  praepSvg: 'praep-gen',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى dessen وderen. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'dessen und deren', ar: 'dessen وderen', svg: 'praep-gen',
      text: 'نختار حسب الاسم الأوّل (المالك): مذكّر أو محايد ← dessen، مؤنّث أو جمع ← deren. الاسم الثاني (المملوك) لا يؤثّر.',
      bsp: [['der Nachbar, **dessen** Hund laut bellt', 'الجار الذي كلبه ينبح بصوت عالٍ'],
            ['die Frau, **deren** Sohn Arzt ist', 'المرأة التي ابنها طبيب'],
            ['die Kinder, **deren** Eltern arbeiten', 'الأطفال الذين يعمل آباؤهم']] },
    { titel: 'So entsteht der Satz', ar: 'كيف تتكوّن الجملة', svg: 'nebensatz',
      text: 'جملتان: Das ist mein Freund. Sein Vater ist Pilot. ← sein Vater = der Vater des Freundes ← dessen Vater.',
      bsp: [['Das ist mein Freund, **dessen** Vater Pilot ist.', 'هذا صديقي الذي أبوه طيّار.'],
            ['Ich kenne die Autorin, **deren** Bücher ich lese.', 'أعرف الكاتبة التي أقرأ كتبها.']] },
    { titel: 'Nomen ohne Artikel', ar: 'الاسم بدون أداة', svg: 'adj-na',
      text: 'بعد dessen/deren لا تأتي أداة. إذا جاءت صفة، تأخذ نهاية قويّة (مثل بدون أداة).',
      bsp: [['der Mann, **dessen** neues Auto rot ist', 'الرجل الذي سيّارته الجديدة حمراء'],
            ['die Firma, **deren** junge Mitarbeiter motiviert sind', 'الشركة التي موظّفوها الشباب متحمّسون']] },
    { titel: 'Kasus des zweiten Nomens', ar: 'حالة الاسم الثاني', svg: '',
      text: 'الاسم الثاني يأخذ حالته من جملة الصلة، لكنّ dessen/deren لا يتغيّر.',
      bsp: [['der Kollege, **dessen** Frau ich kenne (Akk.)', 'الزميل الذي أعرف زوجته'],
            ['der Kollege, **dessen** Frau ich helfe (Dat.)', 'الزميل الذي أساعد زوجته']] },
    { titel: 'Mit Präposition', ar: 'مع حرف جرّ', svg: '',
      text: 'حرف الجرّ يأتي قبل dessen/deren، والصفة بعدهما تأخذ نهاية الحالة التي يطلبها حرف الجرّ.',
      bsp: [['der Freund, **mit dessen** Auto ich fahre', 'الصديق الذي أقود سيّارته'],
            ['die Stadt, **in deren** Zentrum das Museum liegt', 'المدينة التي يقع المتحف في وسطها']] }
  ],

  tabellen: [
    { titel: 'Genitiv-Relativpronomen', ar: 'ضمائر الصلة في Genitiv',
      kopf: ['Bezugswort', 'Pronomen', 'Beispiel'],
      zeilen: [['maskulin', 'dessen', 'der Arzt, dessen Praxis …'], ['neutral', 'dessen', 'das Kind, dessen Mutter …'], ['feminin', 'deren', 'die Lehrerin, deren Klasse …'], ['Plural', 'deren', 'die Leute, deren Haus …']] },
    { titel: 'Possessivartikel → Relativpronomen', ar: 'ضمير الملكية ← ضمير الصلة',
      kopf: ['zwei Sätze', 'ein Satz'],
      zeilen: [['Das ist Herr Ali. Seine Tochter studiert Medizin.', 'Das ist Herr Ali, dessen Tochter Medizin studiert.'], ['Das ist Frau Nour. Ihr Mann ist Koch.', 'Das ist Frau Nour, deren Mann Koch ist.'], ['Das ist das Hotel. Sein Restaurant ist berühmt.', 'Das ist das Hotel, dessen Restaurant berühmt ist.'], ['Das sind die Nachbarn. Ihre Kinder sind laut.', 'Das sind die Nachbarn, deren Kinder laut sind.']] }
  ],

  // [Ausdruck, Arabisch, Bezugswort, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['dessen Auto', 'الذي سيّارته', 'maskulin', 'Der Mann, **dessen** Auto dort steht, wohnt hier.', 'الرجل الذي سيّارته هناك يسكن هنا.'],
      ['deren Sohn', 'التي ابنها', 'feminin', 'Die Frau, **deren** Sohn krank ist, ruft den Arzt.', 'المرأة التي ابنها مريض تتّصل بالطبيب.'],
      ['dessen Mutter', 'الذي أمّه', 'neutral', 'Das Kind, **dessen** Mutter Lehrerin ist, lernt gut.', 'الطفل الذي أمّه معلّمة يتعلّم جيّدًا.'],
      ['deren Eltern', 'الذين آباؤهم', 'Plural', 'Die Kinder, **deren** Eltern arbeiten, gehen in den Hort.', 'الأطفال الذين يعمل آباؤهم يذهبون إلى الرعاية.'],
      ['dessen Name', 'الذي اسمه', 'maskulin', 'Der Schauspieler, **dessen** Namen ich vergessen habe, ist berühmt.', 'الممثّل الذي نسيت اسمه مشهور.'],
      ['deren Wohnung', 'الذين شقّتهم', 'Plural', 'Die Nachbarn, **deren** Wohnung renoviert wird, wohnen im Hotel.', 'الجيران الذين تُجدَّد شقّتهم يسكنون في فندق.']
    ],
    b2: [
      ['dessen Meinung', 'الذي رأيه', 'maskulin', 'Der Experte, **dessen** Meinung ich schätze, spricht heute.', 'الخبير الذي أقدّر رأيه يتحدّث اليوم.'],
      ['deren Ziel', 'التي هدفها', 'feminin', 'Die Organisation, **deren** Ziel die Bildung ist, sucht Helfer.', 'المنظّمة التي هدفها التعليم تبحث عن متطوّعين.'],
      ['mit dessen Hilfe', 'الذي بمساعدته', 'mask. + mit', 'Der Lehrer, **mit dessen** Hilfe ich bestanden habe, geht in Rente.', 'المعلّم الذي نجحت بمساعدته يتقاعد.'],
      ['in deren Mitte', 'التي في وسطها', 'fem. + in', 'Die Stadt, **in deren** Mitte ein Fluss fließt, ist schön.', 'المدينة التي يجري نهر في وسطها جميلة.'],
      ['deren Preise', 'التي أسعارها', 'Plural', 'Die Produkte, **deren** Preise gestiegen sind, verkaufen sich schlecht.', 'المنتجات التي ارتفعت أسعارها تُباع بشكل سيّئ.'],
      ['dessen Ergebnis', 'الذي نتيجته', 'neutral', 'Das Projekt, **dessen** Ergebnis wir bald sehen, war teuer.', 'المشروع الذي سنرى نتيجته قريبًا كان مكلفًا.'],
      ['wegen deren', 'التي بسببها', 'fem. + wegen', 'Die Krankheit, **wegen deren** er fehlte, ist nicht schlimm.', 'المرض الذي غاب بسببه ليس خطيرًا.'],
      ['dessen jüngste Tochter', 'الذي ابنته الصغرى', 'mask. + Adjektiv', 'Mein Kollege, **dessen** jüngste Tochter heiratet, ist glücklich.', 'زميلي الذي تتزوّج ابنته الصغرى سعيد.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['mit dessen', 'بـ … الذي', 'der Freund, mit dessen Auto …', 'الصديق الذي بسيّارته …', '🚗', 'mit + Dativ (Auto)'],
    ['in deren', 'في … التي', 'die Stadt, in deren Zentrum …', 'المدينة التي في وسطها …', '🏙️', 'in + Dativ (Zentrum)'],
    ['von dessen', 'عن … الذي', 'der Plan, von dessen Erfolg …', 'الخطّة التي عن نجاحها …', '📈', 'von + Dativ'],
    ['für deren', 'لـ … الذين', 'die Kinder, für deren Zukunft …', 'الأطفال الذين من أجل مستقبلهم …', '👧', 'für + Akkusativ'],
    ['trotz dessen', 'رغم … الذي', 'der Sturm, trotz dessen Stärke …', 'العاصفة التي رغم قوّتها …', '🌪️', 'formell']
  ],
  praepHinweis: 'لا تقل: der Mann, dessen sein Auto … ولا: der Mann, dessen das Auto … الصحيح: der Mann, dessen Auto … (بدون أداة).',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'dessen oder deren?', ar: 'dessen أم deren؟', niveau: 'B2', items: [
      { s: 'Der Mann, ___ Frau Ärztin ist, heißt Samir.', o: ['dessen', 'deren', 'dem'], a: 0, w: 'der Mann ← dessen.' },
      { s: 'Die Frau, ___ Mann Arzt ist, heißt Laila.', o: ['deren', 'dessen', 'der'], a: 0, w: 'die Frau ← deren.' },
      { s: 'Das Kind, ___ Fahrrad kaputt ist, weint.', o: ['dessen', 'deren', 'das'], a: 0, w: 'das Kind ← dessen.' },
      { s: 'Die Studenten, ___ Noten gut sind, bekommen ein Stipendium.', o: ['deren', 'dessen', 'denen'], a: 0, w: 'Plural ← deren.' },
      { s: 'Die Firma, ___ Chef ich kenne, sucht Mitarbeiter.', o: ['deren', 'dessen', 'die'], a: 0, w: 'die Firma ← deren.' },
      { s: 'Der Autor, ___ Bücher ich liebe, kommt nach Hannover.', o: ['dessen', 'deren', 'den'], a: 0, w: 'der Autor ← dessen.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Zwei Sätze → ein Satz', ar: 'جملتان ← جملة', niveau: 'B2', items: [
      { s: 'Das ist Frau Kamel. Ihre Tochter studiert in Berlin.', o: ['Das ist Frau Kamel, deren Tochter in Berlin studiert.', 'Das ist Frau Kamel, dessen Tochter in Berlin studiert.', 'Das ist Frau Kamel, deren ihre Tochter in Berlin studiert.'], a: 0, w: 'deren, ohne ihre.' },
      { s: 'Das ist Herr Braun. Sein Hund ist sehr groß.', o: ['Das ist Herr Braun, dessen Hund sehr groß ist.', 'Das ist Herr Braun, deren Hund sehr groß ist.', 'Das ist Herr Braun, dessen der Hund sehr groß ist.'], a: 0, w: 'dessen.' },
      { s: 'Ich wohne in einem Haus. Sein Garten ist groß.', o: ['Ich wohne in einem Haus, dessen Garten groß ist.', 'Ich wohne in einem Haus, deren Garten groß ist.', 'Ich wohne in einem Haus, das Garten groß ist.'], a: 0, w: 'das Haus ← dessen.' },
      { s: 'Wir helfen den Familien. Ihre Häuser sind zerstört.', o: ['Wir helfen den Familien, deren Häuser zerstört sind.', 'Wir helfen den Familien, denen Häuser zerstört sind.', 'Wir helfen den Familien, dessen Häuser zerstört sind.'], a: 0, w: 'Plural ← deren.' },
      { s: 'Das ist mein Freund. Mit seinem Auto fahre ich.', o: ['Das ist mein Freund, mit dessen Auto ich fahre.', 'Das ist mein Freund, dessen mit Auto ich fahre.', 'Das ist mein Freund, mit deren Auto ich fahre.'], a: 0, w: 'Präposition + dessen.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze dessen oder deren', ar: 'أكمل بـ dessen أو deren', niveau: 'B2', items: [
      { s: 'Die Lehrerin, ___ Unterricht mir gefällt, ist neu.', a: ['deren'], w: 'deren.' },
      { s: 'Der Arzt, ___ Praxis in der Stadt ist, ist sehr gut.', a: ['dessen'], w: 'dessen.' },
      { s: 'Das Restaurant, ___ Essen ich liebe, ist heute zu.', a: ['dessen'], w: 'dessen.' },
      { s: 'Die Nachbarn, ___ Kinder laut sind, sind nett.', a: ['deren'], w: 'deren.' },
      { s: 'Die Stadt, in ___ Zentrum ich wohne, ist Alexandria.', a: ['deren'], w: 'deren.' },
      { s: 'Der Kollege, mit ___ Hilfe ich es geschafft habe, heißt Tarek.', a: ['dessen'], w: 'dessen.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Der', 'Mann,', 'dessen', 'Auto', 'kaputt', 'ist,', 'fährt', 'Bus'], p: '.', alt: [], ar: 'الرجل الذي سيّارته معطّلة يركب الحافلة.', g: 'dessen + Nomen.' },
      { w: ['Die', 'Frau,', 'deren', 'Sohn', 'ich', 'kenne,', 'ist', 'Ärztin'], p: '.', alt: [], ar: 'المرأة التي أعرف ابنها طبيبة.', g: 'deren.' },
      { w: ['Ich', 'kenne', 'die', 'Leute,', 'deren', 'Haus', 'verkauft', 'wurde'], p: '.', alt: [], ar: 'أعرف الناس الذين بيع بيتهم.', g: 'deren.' },
      { w: ['Das', 'ist', 'der', 'Freund,', 'mit', 'dessen', 'Bruder', 'ich', 'studiere'], p: '.', alt: [], ar: 'هذا هو الصديق الذي أدرس مع أخيه.', g: 'mit dessen.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Die Frau, dessen Mann Koch ist, kocht nie.', f: 2, k: 'deren', w: 'die Frau ← deren.' },
      { s: 'Der Mann, deren Hund bellt, ist unfreundlich.', f: 2, k: 'dessen', w: 'der Mann ← dessen.' },
      { s: 'Das ist der Nachbar, dessen der Garten schön ist.', f: 5, k: '(weg)', w: 'kein Artikel nach dessen.' },
      { s: 'Die Kinder, dessen Eltern arbeiten, essen in der Schule.', f: 2, k: 'deren', w: 'Plural ← deren.' },
      { s: 'Der Mann, dessen neue Auto rot ist, wohnt hier.', f: 3, k: 'neues', w: 'ohne Artikel ← starke Endung: neues Auto.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Meine Nachbarn', ar: 'جيراني', niveau: 'B2', stimme: 'w',
      saetze: [
        'Neben mir wohnt Herr Schulz, **dessen** Hund jeden Morgen bellt.',
        'Über mir wohnt eine Familie, **deren** drei Kinder sehr laut spielen.',
        'Unten wohnt Frau Aziz, **deren** Mann aus Marokko kommt.',
        'Im Erdgeschoss ist ein Café, **dessen** Kuchen sehr lecker ist.',
        'Der Hausmeister, **mit dessen** Hilfe ich eingezogen bin, ist sehr nett.'
      ],
      fragen: [
        { s: 'Was macht der Hund von Herrn Schulz?', o: ['Er bellt jeden Morgen.', 'Er schläft immer.', 'Er beißt.'], a: 0, w: 'bellt.' },
        { s: 'Wie viele Kinder hat die Familie oben?', o: ['drei', 'zwei', 'vier'], a: 0, w: 'drei.' },
        { s: 'Woher kommt der Mann von Frau Aziz?', o: ['aus Marokko', 'aus Ägypten', 'aus Tunesien'], a: 0, w: 'Marokko.' },
        { s: 'Wer hat beim Einzug geholfen?', o: ['der Hausmeister', 'Herr Schulz', 'Frau Aziz'], a: 0, w: 'Hausmeister.' }
      ] },
    { id: 'h2', titel: 'Ein berühmter Schriftsteller', ar: 'كاتب مشهور', niveau: 'B2', stimme: 'm',
      saetze: [
        'Nagib Machfus ist ein ägyptischer Schriftsteller, **dessen** Romane in viele Sprachen übersetzt wurden.',
        'Er bekam 1988 den Nobelpreis für Literatur.',
        'Seine Kairo-Trilogie, **deren** Handlung in der Altstadt spielt, ist sehr bekannt.',
        'Kairo ist die Stadt, **in deren** Straßen viele seiner Geschichten spielen.',
        'Leser, **deren** Lieblingsautor er ist, besuchen oft die Altstadt von Kairo.'
      ],
      fragen: [
        { s: 'Woher kommt Nagib Machfus?', o: ['aus Ägypten', 'aus Deutschland', 'aus dem Libanon'], a: 0, w: 'Ägypten.' },
        { s: 'Wann bekam er den Nobelpreis?', o: ['1988', '1998', '1978'], a: 0, w: '1988.' },
        { s: 'Wo spielt die Kairo-Trilogie?', o: ['in der Altstadt', 'in Alexandria', 'auf dem Land'], a: 0, w: 'Altstadt.' },
        { s: 'Was besuchen seine Leser oft?', o: ['die Altstadt von Kairo', 'sein Haus in Alexandria', 'seine Schule'], a: 0, w: 'Altstadt.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Der Junge, ___ Vater Polizist ist, heißt Ali.', o: ['dessen', 'deren', 'dem'], a: 0, w: 'dessen.' },
    { typ: 'mc', s: 'Die Sängerin, ___ Lieder ich mag, gibt ein Konzert.', o: ['deren', 'dessen', 'der'], a: 0, w: 'deren.' },
    { typ: 'mc', s: 'Das Land, ___ Sprache ich lerne, ist Deutschland.', o: ['dessen', 'deren', 'das'], a: 0, w: 'dessen.' },
    { typ: 'mc', s: 'Die Kollegen, ___ Büro neben meinem liegt, sind nett.', o: ['deren', 'dessen', 'denen'], a: 0, w: 'deren.' },
    { typ: 'mc', s: 'Der Freund, ___ Auto ich leihe, ist im Urlaub.', o: ['dessen', 'den', 'deren'], a: 0, w: 'dessen.' },
    { typ: 'mc', s: 'Die Stadt, ___ Einwohner sehr freundlich sind, heißt Assuan.', o: ['deren', 'dessen', 'die'], a: 0, w: 'deren.' },
    { typ: 'mc', s: 'Der Mann, dessen ___ Auto vor der Tür steht, ist mein Onkel.', o: ['neues', 'neue', 'neuen'], a: 0, w: 'stark: neues Auto.' },
    { typ: 'mc', s: 'Die Firma, in ___ Büro ich arbeite, ist groß.', o: ['deren', 'dessen', 'der'], a: 0, w: 'die Firma ← deren.' },
    { typ: 'mc', s: 'Das ist die Lehrerin, ___ Tipps mir sehr geholfen haben.', o: ['deren', 'dessen', 'die'], a: 0, w: 'deren.' },
    { typ: 'mc', s: 'Der Sportler, ___ Verletzung schlimm war, spielt wieder.', o: ['dessen', 'deren', 'der'], a: 0, w: 'dessen.' },
    { typ: 'mc', s: 'Ich danke den Leuten, mit ___ Unterstützung ich es geschafft habe.', o: ['deren', 'dessen', 'denen'], a: 0, w: 'Plural ← deren.' },
    { typ: 'mc', s: 'Das Buch, ___ Titel ich vergessen habe, war spannend.', o: ['dessen', 'deren', 'das'], a: 0, w: 'dessen.' },
    { typ: 'luecke', s: 'Der Nachbar, ___ Katze weggelaufen ist, sucht sie überall.', a: ['dessen'], w: 'dessen.' },
    { typ: 'luecke', s: 'Die Schülerin, ___ Aufsatz der beste war, bekommt einen Preis.', a: ['deren'], w: 'deren.' },
    { typ: 'luecke', s: 'Die Eltern, ___ Kinder krank sind, bleiben zu Hause.', a: ['deren'], w: 'deren.' },
    { typ: 'luecke', s: 'Das Hotel, ___ Zimmer sehr sauber sind, ist günstig.', a: ['dessen'], w: 'dessen.' },
    { typ: 'luecke', s: 'Der Professor, in ___ Kurs ich bin, ist streng.', a: ['dessen'], w: 'dessen.' },
    { typ: 'luecke', s: 'Die Frau, ___ Handy ich gefunden habe, bedankt sich.', a: ['deren'], w: 'deren.' },
    { typ: 'luecke', s: 'Das Mädchen, ___ Mutter Lehrerin ist, ist meine Nichte.', a: ['dessen'], w: 'dessen.' },
    { typ: 'luecke', s: 'Die Nachbarn, mit ___ Sohn ich spiele, sind nett.', a: ['deren'], w: 'deren.' }
  ]
};
