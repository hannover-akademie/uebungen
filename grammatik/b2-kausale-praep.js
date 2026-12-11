/* Grammatiktrainer – Modul Kausale Präpositionen (B2)
   wegen, aufgrund, dank, infolge, angesichts (+G); aus, vor (+D, ohne Artikel); durch (+A); Umformung Präposition ↔ Nebensatz (weil/da) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-kausale-praep'] = {
  id: 'b2-kausale-praep', titel: 'Kausale Präpositionen', ar: 'حروف جرّ السبب', niveau: 'B2',
  intro: 'نعبّر عن السبب بجملة weil، أو باختصار بحرف جرّ: wegen، aufgrund، dank، infolge، aus، vor. في النصوص الرسمية وفي امتحان B2 نحتاج أن نحوّل الجملة إلى اسم مع حرف جرّ، والعكس.',
  tabVerben: ['❓', 'أمثلة'],
  tabPraep: ['🔍', 'حروف السبب'],
  verbenTitel: 'Nomen mit kausalen Präpositionen',
  verbenAr: 'أسماء شائعة مع حروف السبب',
  verbenText: 'العمود الثالث فيه نفس المعنى بجملة weil.',
  verbenSuche: 'Nomen suchen … · ابحث عن اسم',
  praepTitel: 'Kausale Präpositionen',
  praepAr: 'حروف السبب ومعانيها',
  praepSvg: 'praep-gen',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى حروف السبب. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'wegen und aufgrund', ar: 'wegen و aufgrund = بسبب', svg: 'praep-gen',
      text: 'wegen + G = بسبب (في الكلام اليومي نسمع أيضًا Dativ). aufgrund + G = بسبب (رسمي، للأسباب الموضوعية).',
      bsp: [['**Wegen des** Regens bleiben wir zu Hause.', 'بسبب المطر نبقى في البيت.'],
            ['**Aufgrund der** hohen Kosten wurde das Projekt gestoppt.', 'بسبب التكاليف العالية أُوقف المشروع.'],
            ['**Aufgrund von** Bauarbeiten ist die Straße gesperrt.', 'بسبب أعمال البناء الشارع مغلق.']] },
    { titel: 'dank', ar: 'dank = بفضل', svg: '',
      text: 'dank + G (أو D) = بفضل. نستخدمها فقط مع سبب إيجابي.',
      bsp: [['**Dank deiner** Hilfe habe ich die Prüfung bestanden.', 'بفضل مساعدتك نجحت في الامتحان.'],
            ['**Dank des** guten Wetters konnten wir draußen essen.', 'بفضل الطقس الجيّد استطعنا الأكل في الخارج.']] },
    { titel: 'infolge und angesichts', ar: 'infolge و angesichts', svg: '',
      text: 'infolge + G = نتيجة لـ (رسمي). angesichts + G = نظرًا لـ / أمام (رسمي).',
      bsp: [['**Infolge des** Unfalls gab es einen langen Stau.', 'نتيجة للحادث كان هناك ازدحام طويل.'],
            ['**Angesichts der** Lage müssen wir schnell handeln.', 'نظرًا للوضع يجب أن نتصرّف بسرعة.']] },
    { titel: 'aus und vor', ar: 'aus و vor = من (شعور)', svg: '',
      text: 'aus + D و vor + D مع اسم بدون أداة. aus: سبب لفعل مقصود (aus Liebe، aus Angst). vor: ردّ فعل غير مقصود (vor Freude weinen، vor Kälte zittern).',
      bsp: [['Er hat **aus** Liebe geheiratet.', 'تزوّج عن حبّ.'],
            ['Sie hat **vor** Freude geweint.', 'بكت من الفرح.'],
            ['Ich habe **aus** Versehen deine Tasse genommen.', 'أخذت كوبك بالخطأ.']] },
    { titel: 'Präposition oder Nebensatz?', ar: 'حرف جرّ أم جملة فرعية؟', svg: 'nebensatz',
      text: 'في الامتحان نحوّل: weil + فعل ← حرف جرّ + اسم. الفعل يصبح اسمًا، والصفة تبقى صفة.',
      bsp: [['**Weil** es stark **regnet**, … → **Wegen des** starken **Regens** …', 'لأنّها تمطر بشدّة … ← بسبب المطر الشديد …'],
            ['**Weil** er krank **war**, … → **Wegen seiner** **Krankheit** …', 'لأنّه كان مريضًا … ← بسبب مرضه …'],
            ['**Da** die Preise **gestiegen sind**, … → **Aufgrund der** gestiegenen **Preise** …', 'لأنّ الأسعار ارتفعت … ← بسبب ارتفاع الأسعار …']] }
  ],

  tabellen: [
    { titel: 'Kausale Präpositionen im Überblick', ar: 'حروف السبب: نظرة عامّة',
      kopf: ['Präposition', 'Kasus', 'Bedeutung', 'Beispiel'],
      zeilen: [['wegen', 'G (ugs. D)', 'بسبب', 'wegen des Streiks'], ['aufgrund', 'G / von + D', 'بسبب (رسمي)', 'aufgrund der Krankheit'], ['dank', 'G / D', 'بفضل (إيجابي)', 'dank seiner Hilfe'], ['infolge', 'G', 'نتيجة لـ', 'infolge des Sturms'], ['angesichts', 'G', 'نظرًا لـ', 'angesichts der Situation'], ['aus', 'D (ohne Artikel)', 'عن (قصد)', 'aus Neugier'], ['vor', 'D (ohne Artikel)', 'من (بلا قصد)', 'vor Angst'], ['durch', 'A', 'بسبب / عن طريق', 'durch einen Fehler']] },
    { titel: 'Satz → Nomen', ar: 'من جملة إلى اسم',
      kopf: ['weil-Satz', 'Präposition + Nomen'],
      zeilen: [['weil es schneit', 'wegen des Schnees'], ['weil er krank ist', 'wegen seiner Krankheit'], ['weil sie gut geholfen hat', 'dank ihrer guten Hilfe'], ['weil der Verkehr stark war', 'aufgrund des starken Verkehrs'], ['weil die Preise steigen', 'aufgrund steigender Preise'], ['weil er neugierig war', 'aus Neugier']] }
  ],

  // [Ausdruck, Arabisch, weil-Satz, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['wegen des Wetters', 'بسبب الطقس', 'weil das Wetter schlecht ist', '**Wegen des** schlechten Wetters fällt das Spiel aus.', 'بسبب الطقس السيّئ تُلغى المباراة.'],
      ['wegen der Krankheit', 'بسبب المرض', 'weil er krank ist', '**Wegen seiner** Krankheit kann er nicht kommen.', 'بسبب مرضه لا يستطيع المجيء.'],
      ['wegen des Staus', 'بسبب الازدحام', 'weil Stau war', '**Wegen des** Staus bin ich zu spät gekommen.', 'بسبب الازدحام تأخّرت.'],
      ['aus Angst', 'من الخوف', 'weil er Angst hatte', 'Er hat **aus** Angst nichts gesagt.', 'لم يقل شيئًا من الخوف.'],
      ['vor Freude', 'من الفرح', 'weil sie sich so freute', 'Sie ist **vor** Freude in die Luft gesprungen.', 'قفزت من الفرح.'],
      ['dank deiner Hilfe', 'بفضل مساعدتك', 'weil du geholfen hast', '**Dank deiner** Hilfe bin ich fertig.', 'بفضل مساعدتك انتهيت.']
    ],
    b2: [
      ['aufgrund der Kosten', 'بسبب التكاليف', 'weil es zu teuer ist', '**Aufgrund der** hohen Kosten verzichten wir darauf.', 'بسبب التكاليف العالية نستغني عن ذلك.'],
      ['aufgrund von Bauarbeiten', 'بسبب أعمال البناء', 'weil gebaut wird', '**Aufgrund von** Bauarbeiten fährt der Zug nicht.', 'بسبب أعمال البناء لا يسير القطار.'],
      ['infolge des Unfalls', 'نتيجة للحادث', 'weil ein Unfall passiert war', '**Infolge des** Unfalls war die Autobahn gesperrt.', 'نتيجة للحادث كان الطريق السريع مغلقًا.'],
      ['angesichts der Lage', 'نظرًا للوضع', 'weil die Lage so ist', '**Angesichts der** schwierigen Lage sparen viele.', 'نظرًا للوضع الصعب يدّخر كثيرون.'],
      ['aus Neugier', 'بدافع الفضول', 'weil sie neugierig war', 'Sie hat den Brief **aus** Neugier geöffnet.', 'فتحت الرسالة بدافع الفضول.'],
      ['vor Kälte', 'من البرد', 'weil es so kalt war', 'Die Kinder zitterten **vor** Kälte.', 'كان الأطفال يرتجفون من البرد.'],
      ['aus Versehen', 'بالخطأ', 'weil er nicht aufgepasst hat', 'Er hat **aus** Versehen die Datei gelöscht.', 'حذف الملفّ بالخطأ.'],
      ['durch einen Fehler', 'بسبب خطأ', 'weil ein Fehler passiert ist', '**Durch einen** Fehler im System gingen Daten verloren.', 'بسبب خطأ في النظام ضاعت بيانات.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['wegen + G', 'بسبب', 'wegen des Streiks', 'بسبب الإضراب', '❓', 'allgemein; ugs. + D'],
    ['aufgrund + G', 'بسبب (رسمي)', 'aufgrund der Verspätung', 'بسبب التأخير', '📄', 'ohne Artikel: aufgrund von'],
    ['dank + G/D', 'بفضل', 'dank ihrer Erfahrung', 'بفضل خبرتها', '🙏', 'nur positiv'],
    ['infolge + G', 'نتيجة لـ', 'infolge des Sturms', 'نتيجة للعاصفة', '🌪️', 'formell'],
    ['angesichts + G', 'نظرًا لـ', 'angesichts der Kosten', 'نظرًا للتكاليف', '👁️', 'formell'],
    ['aus + D', 'عن / بدافع', 'aus Liebe, aus Angst', 'عن حبّ، من الخوف', '💗', 'bewusste Handlung, ohne Artikel'],
    ['vor + D', 'من', 'vor Freude, vor Kälte', 'من الفرح، من البرد', '😭', 'unwillkürliche Reaktion, ohne Artikel'],
    ['durch + A', 'بسبب / عن طريق', 'durch einen Fehler', 'بسبب خطأ', '⚙️', 'Ursache, Mittel']
  ],
  praepHinweis: 'aus: فعل مقصود (aus Liebe heiraten). vor: ردّ فعل لا إرادي (vor Freude weinen). dank فقط للسبب الإيجابي.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Präposition passt?', ar: 'أيّ حرف يناسب؟', niveau: 'B2', items: [
      { s: '___ des Streiks fahren heute keine Busse.', o: ['Wegen', 'Dank', 'Aus'], a: 0, w: 'negativer Grund ← wegen.' },
      { s: '___ deiner Hilfe habe ich die Wohnung schnell gefunden.', o: ['Dank', 'Wegen', 'Vor'], a: 0, w: 'positiv ← dank.' },
      { s: 'Sie hat ___ Freude geweint.', o: ['vor', 'aus', 'wegen'], a: 0, w: 'unwillkürlich ← vor.' },
      { s: 'Er hat ihr ___ Liebe einen Brief geschrieben.', o: ['aus', 'vor', 'dank'], a: 0, w: 'bewusst ← aus.' },
      { s: '___ von Bauarbeiten ist die Straße gesperrt.', o: ['Aufgrund', 'Wegen', 'Dank'], a: 0, w: 'aufgrund von.' },
      { s: '___ des Sturms fielen viele Bäume um.', o: ['Infolge', 'Dank', 'Aus'], a: 0, w: 'Folge ← infolge.' },
      { s: 'Die Kinder zitterten ___ Kälte.', o: ['vor', 'aus', 'durch'], a: 0, w: 'unwillkürlich ← vor.' },
      { s: 'Ich habe ___ Versehen die falsche Nummer gewählt.', o: ['aus', 'vor', 'wegen'], a: 0, w: 'aus Versehen.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze den Genitiv', ar: 'أكمل بـ Genitiv', niveau: 'B2', items: [
      { s: 'wegen ___ Regens (der)', a: ['des'], w: 'Genitiv maskulin.' },
      { s: 'aufgrund ___ Verspätung (die)', a: ['der'], w: 'Genitiv feminin.' },
      { s: 'dank ___ Unterstützung (ihre)', a: ['ihrer'], w: 'Genitiv feminin.' },
      { s: 'infolge ___ Unfalls (ein)', a: ['eines'], w: 'Genitiv.' },
      { s: 'angesichts ___ Probleme (die, Plural)', a: ['der'], w: 'Genitiv Plural.' },
      { s: 'wegen ___ Wetters (das)', a: ['des'], w: 'Genitiv neutral.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'Vom Satz zum Nomen', ar: 'من الجملة إلى الاسم', niveau: 'B2', items: [
      { s: 'Weil es stark schneit, … = ___ …', o: ['Wegen des starken Schneefalls', 'Wegen stark schneien', 'Dank des Schnees'], a: 0, w: 'schneien ← Schneefall.' },
      { s: 'Weil er krank war, … = ___ …', o: ['Wegen seiner Krankheit', 'Wegen er krank', 'Aus seiner Krankheit'], a: 0, w: 'krank ← Krankheit.' },
      { s: 'Weil sie neugierig war, … = ___ …', o: ['Aus Neugier', 'Vor Neugier', 'Dank Neugier'], a: 0, w: 'neugierig ← aus Neugier.' },
      { s: 'Weil die Mieten steigen, … = ___ …', o: ['Aufgrund der steigenden Mieten', 'Aufgrund die Mieten steigen', 'Dank der Mieten'], a: 0, w: 'steigen ← steigende.' },
      { s: 'Weil du so gut erklärt hast, … = ___ …', o: ['Dank deiner guten Erklärung', 'Wegen deiner guten Erklärung', 'Vor deiner Erklärung'], a: 0, w: 'positiv ← dank.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'aus oder vor?', ar: 'aus أم vor؟', niveau: 'B2', items: [
      { s: 'Er konnte ___ Schmerzen nicht schlafen.', o: ['vor', 'aus'], a: 0, w: 'unwillkürlich ← vor.' },
      { s: 'Sie hat ___ Mitleid Geld gespendet.', o: ['aus', 'vor'], a: 0, w: 'bewusst ← aus.' },
      { s: 'Wir haben ___ Lachen fast geweint.', o: ['vor', 'aus'], a: 0, w: 'unwillkürlich ← vor.' },
      { s: 'Er hat ___ Eifersucht ihr Handy kontrolliert.', o: ['aus', 'vor'], a: 0, w: 'bewusst ← aus.' },
      { s: 'Sie wurde ___ Wut ganz rot.', o: ['vor', 'aus'], a: 0, w: 'unwillkürlich ← vor.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Dank des Unfalls kamen wir zwei Stunden zu spät.', f: 0, k: 'Wegen', w: 'negativ ← wegen.' },
      { s: 'Aufgrund die hohen Preise kaufen viele weniger.', f: 1, k: 'der', w: 'aufgrund + G.' },
      { s: 'Sie hat aus Freude laut geschrien, als sie die Nachricht hörte.', f: 2, k: 'vor', w: 'unwillkürlich ← vor.' },
      { s: 'Wegen des schlechte Wetters bleiben wir heute zu Hause.', f: 2, k: 'schlechten', w: 'Genitiv: des schlechten.' },
      { s: 'Infolge dem Sturm fiel in der ganzen Stadt der Strom aus.', f: 1, k: 'des', w: 'infolge + G.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Verkehrsnachrichten', ar: 'أخبار المرور', niveau: 'B2', stimme: 'm',
      saetze: [
        'Und nun die Verkehrsnachrichten.',
        '**Infolge eines** Unfalls ist die A2 zwischen Hannover und Braunschweig gesperrt.',
        '**Aufgrund von** Bauarbeiten gibt es auch auf der A7 lange Staus.',
        '**Wegen des** starken Schneefalls fahren heute viele Busse nicht.',
        '**Dank des** schnellen Einsatzes der Feuerwehr wurde niemand schwer verletzt.'
      ],
      fragen: [
        { s: 'Warum ist die A2 gesperrt?', o: ['wegen eines Unfalls', 'wegen Bauarbeiten', 'wegen Schnee'], a: 0, w: 'Infolge eines Unfalls.' },
        { s: 'Warum gibt es auf der A7 Staus?', o: ['wegen Bauarbeiten', 'wegen eines Unfalls', 'wegen eines Streiks'], a: 0, w: 'Aufgrund von Bauarbeiten.' },
        { s: 'Warum fahren viele Busse nicht?', o: ['wegen des Schneefalls', 'wegen eines Streiks', 'wegen Bauarbeiten'], a: 0, w: 'Wegen des starken Schneefalls.' },
        { s: 'Warum wurde niemand schwer verletzt?', o: ['dank der schnellen Feuerwehr', 'wegen des Schnees', 'aus Glück'], a: 0, w: 'Dank des schnellen Einsatzes.' }
      ] },
    { id: 'h2', titel: 'Eine Liebesgeschichte', ar: 'قصّة حبّ', niveau: 'B2', stimme: 'w',
      saetze: [
        'Meine Großeltern haben sich **durch** Zufall in einem Zug von Kairo nach Luxor kennengelernt.',
        'Mein Großvater war so nervös, dass er **vor** Aufregung kaum sprechen konnte.',
        '**Aus** Höflichkeit hat er ihr seinen Platz angeboten.',
        '**Dank dieser** kleinen Geste haben sie angefangen, miteinander zu reden.',
        'Ein Jahr später haben sie **aus** Liebe geheiratet, obwohl die Familien zuerst dagegen waren.'
      ],
      fragen: [
        { s: 'Wo haben sich die Großeltern kennengelernt?', o: ['in einem Zug', 'an der Universität', 'auf einer Hochzeit'], a: 0, w: 'in einem Zug.' },
        { s: 'Warum konnte der Großvater kaum sprechen?', o: ['vor Aufregung', 'aus Höflichkeit', 'wegen einer Krankheit'], a: 0, w: 'vor Aufregung.' },
        { s: 'Warum hat er ihr seinen Platz angeboten?', o: ['aus Höflichkeit', 'aus Angst', 'vor Freude'], a: 0, w: 'Aus Höflichkeit.' },
        { s: 'Was haben die Familien zuerst gedacht?', o: ['Sie waren dagegen.', 'Sie waren sehr froh.', 'Sie wussten nichts.'], a: 0, w: 'die Familien waren dagegen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: '___ des Regens bleiben wir drinnen.', o: ['Wegen', 'Dank', 'Vor'], a: 0, w: 'wegen.' },
    { typ: 'mc', s: 'Wegen ___ Streiks fällt der Unterricht aus.', o: ['des', 'dem', 'den'], a: 0, w: 'Genitiv.' },
    { typ: 'mc', s: '___ seiner Hilfe habe ich es geschafft.', o: ['Dank', 'Wegen', 'Infolge'], a: 0, w: 'positiv ← dank.' },
    { typ: 'mc', s: 'Er hat ___ Angst gelogen.', o: ['aus', 'vor', 'dank'], a: 0, w: 'bewusste Handlung ← aus.' },
    { typ: 'mc', s: 'Sie zitterte ___ Angst.', o: ['vor', 'aus', 'wegen'], a: 0, w: 'unwillkürlich ← vor.' },
    { typ: 'mc', s: 'Aufgrund ___ Verspätung verpassten wir den Anschluss.', o: ['der', 'die', 'den'], a: 0, w: 'Genitiv.' },
    { typ: 'mc', s: '___ von Krankheit bleibt das Büro geschlossen.', o: ['Aufgrund', 'Dank', 'Infolge des'], a: 0, w: 'aufgrund von.' },
    { typ: 'mc', s: '___ des Erdbebens wurden viele Häuser zerstört.', o: ['Infolge', 'Dank', 'Aus'], a: 0, w: 'Folge ← infolge.' },
    { typ: 'mc', s: 'Weil er krank war, … = ___', o: ['Wegen seiner Krankheit …', 'Wegen er krank …', 'Aus seiner Krankheit …'], a: 0, w: 'krank ← Krankheit.' },
    { typ: 'mc', s: '___ der schwierigen Lage sparen viele Familien.', o: ['Angesichts', 'Dank', 'Vor'], a: 0, w: 'angesichts + G.' },
    { typ: 'mc', s: 'Ich habe ___ Versehen deinen Schlüssel mitgenommen.', o: ['aus', 'vor', 'durch'], a: 0, w: 'aus Versehen.' },
    { typ: 'mc', s: '___ einen Fehler im System gingen Daten verloren.', o: ['Durch', 'Wegen', 'Aus'], a: 0, w: 'durch + A.' },
    { typ: 'luecke', s: 'Wegen ___ Staus kam ich zu spät. (der)', a: ['des'], w: 'Genitiv.' },
    { typ: 'luecke', s: 'Dank ___ Erfahrung fand sie schnell eine Stelle. (ihre)', a: ['ihrer'], w: 'Genitiv.' },
    { typ: 'luecke', s: 'Er weinte ___ Glück. (unwillkürlich)', a: ['vor'], w: 'vor.' },
    { typ: 'luecke', s: 'Sie hat ___ Neugier die Tür geöffnet. (bewusst)', a: ['aus'], w: 'aus.' },
    { typ: 'luecke', s: 'Aufgrund ___ Bauarbeiten ist die Straße gesperrt. (ohne Artikel)', a: ['von'], w: 'aufgrund von.' },
    { typ: 'luecke', s: 'Infolge ___ Sturms fiel der Strom aus. (der)', a: ['des'], w: 'Genitiv.' },
    { typ: 'luecke', s: 'Weil es regnet = wegen des ___', a: ['Regens'], w: 'Genitiv: Regens.' },
    { typ: 'luecke', s: 'Weil er krank ist = wegen seiner ___', a: ['Krankheit'], w: 'krank ← Krankheit.' }
  ]
};
