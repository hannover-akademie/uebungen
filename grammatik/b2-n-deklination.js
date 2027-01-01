/* Grammatiktrainer – Modul n-Deklination (B2)
   Maskuline Nomen auf -e (Kollege), -ent, -ant, -ist, -at, -oge, -soph; Einzelwörter (Herr, Mensch, Nachbar, Bauer, Bär, Prinz); Sonderformen mit -ns (Name, Gedanke, Glaube, Wille, Buchstabe); das Herz */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-n-deklination'] = {
  id: 'b2-n-deklination', titel: 'n-Deklination', ar: 'تصريف n للأسماء المذكّرة', niveau: 'B2',
  intro: 'بعض الأسماء المذكّرة تأخذ -(e)n في كلّ الحالات ما عدا Nominativ المفرد: der Kollege → den / dem / des Kollegen. في B2 نتعلّم كلّ المجموعات، والاستثناءات مثل der Name → des Namens، ونقطة مهمّة: der Herr → den Herrn (مفرد) / die Herren (جمع).',
  tabVerben: ['👥', 'الأسماء'],
  tabPraep: ['🔚', 'المجموعات'],
  verbenTitel: 'Nomen der n-Deklination',
  verbenAr: 'أسماء من تصريف n',
  verbenText: 'العمود الثالث: Akkusativ / Genitiv.',
  verbenSuche: 'Nomen suchen … · ابحث عن اسم',
  praepTitel: 'Welche Nomen?',
  praepAr: 'أيّ أسماء تتبع تصريف n؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى نهاية -n في الأسماء. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Die Regel', ar: 'القاعدة', svg: '',
      text: 'Nominativ مفرد بدون نهاية. كلّ الحالات الأخرى (Akkusativ وDativ وGenitiv والجمع) تنتهي بـ -n أو -en.',
      bsp: [['**Der** Kollege ist nett. Ich kenne **den** Kolleg**en**.', 'الزميل لطيف. أنا أعرف الزميل.'],
            ['Ich helfe **dem** Student**en**.', 'أساعد الطالب.'],
            ['Das ist das Buch **des** Patient**en**.', 'هذا كتاب المريض.']] },
    { titel: 'Maskulin auf -e', ar: 'مذكّر ينتهي بـ -e', svg: '',
      text: 'أغلب الأسماء المذكّرة المنتهية بـ -e للأشخاص والحيوانات: der Kollege، der Kunde، der Junge، der Neffe، der Experte، der Löwe، der Affe، der Franzose، der Türke.',
      bsp: [['Wir haben **einen** neuen Kund**en**.', 'عندنا عميل جديد.'],
            ['Ich frage **einen** Expert**en**.', 'أسأل خبيرًا.']] },
    { titel: 'Fremdwörter', ar: 'كلمات أجنبية الأصل', svg: '',
      text: 'النهايات -ent, -ant, -ist, -at, -oge, -graf, -soph للأشخاص: der Student، der Praktikant، der Journalist، der Kandidat، der Biologe، der Fotograf، der Philosoph.',
      bsp: [['Der Arzt untersucht **den** Patient**en**.', 'الطبيب يفحص المريض.'],
            ['Das Interview mit **dem** Journalist**en** war interessant.', 'كانت المقابلة مع الصحفي مثيرة للاهتمام.']] },
    { titel: 'Einzelwörter: Herr, Mensch, Nachbar', ar: 'كلمات خاصّة', svg: '',
      text: 'der Herr (den Herrn، الجمع die Herren)، der Mensch، der Nachbar، der Bauer، der Held، der Prinz، der Bär. في الرسائل: Sehr geehrter Herr Braun، لكن: an Herrn Braun.',
      bsp: [['Ich schreibe **an Herrn** Müller.', 'أكتب إلى السيّد مولر.'],
            ['Kennst du **den** neuen Nachbar**n**?', 'هل تعرف الجار الجديد؟'],
            ['Jeder braucht **einen** Mensch**en**, der ihm zuhört.', 'كلّ إنسان يحتاج إلى شخص يستمع إليه.']] },
    { titel: 'Sonderfall: -ns im Genitiv', ar: 'حالة خاصّة: -ns في Genitiv', svg: '',
      text: 'بعض الكلمات تأخذ -n في Akkusativ وDativ، و-ns في Genitiv: der Name → des Namens، der Gedanke، der Glaube، der Wille، der Buchstabe. والكلمة المحايدة das Herz: das Herz، dem Herzen، des Herzens.',
      bsp: [['Ich habe **den** Name**n** vergessen.', 'نسيت الاسم.'],
            ['Die Bedeutung **des** Name**ns** ist schön.', 'معنى الاسم جميل.'],
            ['Ich danke Ihnen von **ganzem** Herz**en**.', 'أشكرك من كلّ قلبي.']] }
  ],

  tabellen: [
    { titel: 'n-Deklination: Formen', ar: 'تصريف n: الأشكال',
      kopf: ['Kasus', 'der Kollege', 'der Student', 'der Herr', 'der Name'],
      zeilen: [['Nominativ', 'der Kollege', 'der Student', 'der Herr', 'der Name'], ['Akkusativ', 'den Kollegen', 'den Studenten', 'den Herrn', 'den Namen'], ['Dativ', 'dem Kollegen', 'dem Studenten', 'dem Herrn', 'dem Namen'], ['Genitiv', 'des Kollegen', 'des Studenten', 'des Herrn', 'des Namens'], ['Plural', 'die Kollegen', 'die Studenten', 'die Herren', 'die Namen']] },
    { titel: 'Gruppen', ar: 'المجموعات',
      kopf: ['Gruppe', 'Beispiele'],
      zeilen: [['-e (Personen, Tiere)', 'der Kollege, der Kunde, der Junge, der Experte, der Löwe'], ['-ent / -ant', 'der Student, der Patient, der Präsident, der Praktikant, der Elefant'], ['-ist / -at', 'der Polizist, der Tourist, der Kandidat, der Soldat'], ['-oge / -graf / -soph', 'der Psychologe, der Fotograf, der Philosoph'], ['Einzelwörter', 'der Herr, der Mensch, der Nachbar, der Bauer, der Held, der Prinz, der Bär'], ['Genitiv -ns', 'der Name, der Gedanke, der Glaube, der Wille, der Buchstabe; das Herz']] }
  ],

  // [Nomen, Arabisch, Akk. / Gen., Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['der Kollege', 'الزميل', 'den Kollegen / des Kollegen', 'Ich rufe **den** Kolleg**en** an.', 'أتّصل بالزميل.'],
      ['der Student', 'الطالب', 'den Studenten / des Studenten', 'Die Lehrerin lobt **den** Student**en**.', 'المعلّمة تمدح الطالب.'],
      ['der Junge', 'الولد', 'den Jungen / des Jungen', 'Ich sehe **einen** klein**en** Jung**en**.', 'أرى ولدًا صغيرًا.'],
      ['der Herr', 'السيّد', 'den Herrn / des Herrn', 'Kennen Sie **Herrn** Schmidt?', 'هل تعرف السيّد شميت؟'],
      ['der Nachbar', 'الجار', 'den Nachbarn / des Nachbarn', 'Ich helfe **dem** Nachbar**n**.', 'أساعد الجار.'],
      ['der Tourist', 'السائح', 'den Touristen / des Touristen', 'Der Führer zeigt **den** Tourist**en** die Stadt.', 'المرشد يُري السيّاح المدينة.']
    ],
    b2: [
      ['der Patient', 'المريض', 'den Patienten / des Patienten', 'Die Ärztin beruhigt **den** Patient**en**.', 'الطبيبة تهدّئ المريض.'],
      ['der Kunde', 'العميل', 'den Kunden / des Kunden', 'Wir müssen **dem** Kund**en** antworten.', 'يجب أن نردّ على العميل.'],
      ['der Experte', 'الخبير', 'den Experten / des Experten', 'Laut **einem** Expert**en** steigen die Preise.', 'حسب خبير سترتفع الأسعار.'],
      ['der Kandidat', 'المرشّح', 'den Kandidaten / des Kandidaten', 'Viele wählen **den** jungen Kandidat**en**.', 'كثيرون ينتخبون المرشّح الشابّ.'],
      ['der Name', 'الاسم', 'den Namen / des Namens', 'Wie war noch einmal Ihr **Name**? Ich habe **den** Name**n** vergessen.', 'ما اسمك مرّة أخرى؟ نسيت الاسم.'],
      ['der Gedanke', 'الفكرة', 'den Gedanken / des Gedankens', 'Ich finde **den** Gedank**en** gut.', 'أجد الفكرة جيّدة.'],
      ['der Mensch', 'الإنسان', 'den Menschen / des Menschen', 'Die Würde **des** Mensch**en** ist unantastbar.', 'كرامة الإنسان مصونة.'],
      ['das Herz', 'القلب', 'das Herz / des Herzens', 'Das liegt mir sehr am **Herzen**.', 'هذا الأمر عزيز جدًّا على قلبي.']
    ]
  },

  // [Gruppe, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['maskulin auf -e', 'مذكّر ينتهي بـ -e', 'der Kollege → den Kollegen', 'الزميل', '👔', 'Personen und Tiere'],
    ['-ent / -ant', 'أجنبي الأصل', 'der Student → den Studenten', 'الطالب', '🎓', 'nur maskulin'],
    ['-ist / -at', 'أجنبي الأصل', 'der Polizist → den Polizisten', 'الشرطي', '👮', 'nur Personen'],
    ['-oge / -graf', 'أجنبي الأصل', 'der Biologe → den Biologen', 'عالم الأحياء', '🔬', ''],
    ['Herr, Mensch, Nachbar', 'كلمات خاصّة', 'der Herr → den Herrn', 'السيّد', '🎩', 'Plural: die Herren'],
    ['Name, Gedanke, Glaube', 'Genitiv -ns', 'des Namens, des Gedankens', 'الاسم، الفكرة', '🔤', 'Akk./Dat.: -n']
  ],
  praepHinweis: 'لا تنطبق n-Deklination على المؤنّث ولا على المحايد (إلّا das Herz). der Käse وder Charakter ليسا منها.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Form?', ar: 'أيّ شكل؟', niveau: 'B2', items: [
      { s: 'Ich kenne den ___ nicht.', o: ['Kollegen', 'Kollege', 'Kolleges'], a: 0, w: 'Akkusativ ← -n.' },
      { s: 'Die Ärztin spricht mit dem ___.', o: ['Patienten', 'Patient', 'Patients'], a: 0, w: 'Dativ ← -en.' },
      { s: 'Der ___ wohnt neben uns.', o: ['Nachbar', 'Nachbarn', 'Nachbars'], a: 0, w: 'Nominativ ← ohne Endung.' },
      { s: 'Ich habe einen Brief an Herrn ___ geschrieben.', o: ['Braun', 'Brauns', 'Braunen'], a: 0, w: 'an Herrn Braun.' },
      { s: 'Die Bedeutung des ___ ist interessant.', o: ['Namens', 'Namen', 'Name'], a: 0, w: 'Genitiv ← -ns.' },
      { s: 'Der Polizist hat den ___ nach dem Weg gefragt.', o: ['Touristen', 'Tourist', 'Touristes'], a: 0, w: 'Akkusativ ← -en.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze die Endung', ar: 'أكمل النهاية', niveau: 'B2', items: [
      { s: 'Wir haben einen neuen Praktikant___.', a: ['en'], w: 'Akkusativ.' },
      { s: 'Ich gebe dem Kunde___ die Rechnung.', a: ['n'], w: 'Dativ.' },
      { s: 'Das ist die Tasche des Junge___.', a: ['n'], w: 'Genitiv.' },
      { s: 'Das ist die Wohnung des Student___.', a: ['en'], w: 'Genitiv.' },
      { s: 'Der Arzt fragt den Patient___ nach den Schmerzen.', a: ['en'], w: 'Akkusativ.' },
      { s: 'Ich kann mich nicht an den Name___ erinnern.', a: ['n'], w: 'Akkusativ: den Namen.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'n-Deklination oder nicht?', ar: 'تصريف n أم لا؟', niveau: 'B2', items: [
      { s: 'der Lehrer → den ___', o: ['Lehrer', 'Lehrern', 'Lehreren'], a: 0, w: 'keine n-Deklination.' },
      { s: 'der Experte → den ___', o: ['Experten', 'Experte', 'Expertes'], a: 0, w: 'n-Deklination.' },
      { s: 'der Arzt → dem ___', o: ['Arzt', 'Arzten', 'Ärzten'], a: 0, w: 'keine n-Deklination.' },
      { s: 'der Fotograf → den ___', o: ['Fotografen', 'Fotograf', 'Fotografs'], a: 0, w: 'n-Deklination (-graf).' },
      { s: 'der Freund → dem ___', o: ['Freund', 'Freunden', 'Freundn'], a: 0, w: 'keine n-Deklination.' },
      { s: 'der Mensch → den ___', o: ['Menschen', 'Mensch', 'Menschs'], a: 0, w: 'n-Deklination.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Ich', 'habe', 'den', 'Namen', 'vergessen'], p: '.', alt: [], ar: 'نسيت الاسم.', g: 'den Namen.' },
      { w: ['Die', 'Ärztin', 'untersucht', 'den', 'Patienten'], p: '.', alt: [], ar: 'الطبيبة تفحص المريض.', g: 'den Patienten.' },
      { w: ['Kennst', 'du', 'den', 'neuen', 'Kollegen'], p: '?', alt: [], ar: 'هل تعرف الزميل الجديد؟', g: 'den Kollegen.' },
      { w: ['Bitte', 'geben', 'Sie', 'das', 'Herrn', 'Schulz'], p: '.', alt: [], ar: 'من فضلك أعطِ هذا للسيّد شولتس.', g: 'Dativ: Herrn.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Ich habe gestern den Student getroffen.', f: 4, k: 'Studenten', w: 'Akkusativ ← -en.' },
      { s: 'Wir danken dem Kunde für seinen Einkauf.', f: 3, k: 'Kunden', w: 'Dativ ← -n.' },
      { s: 'Das ist das Auto des Nachbars.', f: 5, k: 'Nachbarn.', w: 'Genitiv ← -n.' },
      { s: 'Ich schreibe eine E-Mail an Herr Weber.', f: 5, k: 'Herrn', w: 'an + Akkusativ ← Herrn.' },
      { s: 'Die Bedeutung des Namen ist schön.', f: 3, k: 'Namens', w: 'Genitiv ← -ns.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Im Krankenhaus', ar: 'في المستشفى', niveau: 'B2', stimme: 'w',
      saetze: [
        'Heute Morgen hat die Ärztin **den** neuen **Patienten** untersucht.',
        'Sie hat **dem Patienten** erklärt, dass er noch zwei Tage bleiben muss.',
        'Danach hat sie mit **einem Kollegen** aus der Kardiologie gesprochen.',
        'Der **Kollege** hat **den Namen** eines guten Medikaments genannt.',
        'Am Nachmittag besucht **der Neffe des Patienten** seinen Onkel.'
      ],
      fragen: [
        { s: 'Wen hat die Ärztin untersucht?', o: ['den neuen Patienten', 'einen Kollegen', 'den Neffen'], a: 0, w: 'den neuen Patienten.' },
        { s: 'Wie lange muss der Patient bleiben?', o: ['noch zwei Tage', 'eine Woche', 'bis heute Abend'], a: 0, w: 'noch zwei Tage.' },
        { s: 'Mit wem hat die Ärztin gesprochen?', o: ['mit einem Kollegen', 'mit dem Chef', 'mit der Familie'], a: 0, w: 'mit einem Kollegen.' },
        { s: 'Wer besucht den Patienten?', o: ['sein Neffe', 'seine Frau', 'sein Sohn'], a: 0, w: 'der Neffe.' }
      ] },
    { id: 'h2', titel: 'Ein Brief', ar: 'رسالة', niveau: 'B2', stimme: 'm',
      saetze: [
        'Sehr geehrter **Herr** Becker,',
        'vielen Dank für das Gespräch mit Ihnen und **Ihrem Kollegen**, **Herrn** Wagner.',
        'Ich habe **den Gedanken** an eine Zusammenarbeit mit großem Interesse aufgenommen.',
        'Bitte grüßen Sie auch **den Praktikanten**, der uns so freundlich empfangen hat.',
        'Mit freundlichen Grüßen, Ahmed Fathy'
      ],
      fragen: [
        { s: 'An wen schreibt Ahmed?', o: ['an Herrn Becker', 'an Herrn Wagner', 'an einen Praktikanten'], a: 0, w: 'Sehr geehrter Herr Becker.' },
        { s: 'Wer ist Herr Wagner?', o: ['ein Kollege von Herrn Becker', 'Ahmeds Chef', 'ein Kunde'], a: 0, w: 'Ihrem Kollegen, Herrn Wagner.' },
        { s: 'Wofür interessiert sich Ahmed?', o: ['für eine Zusammenarbeit', 'für eine Wohnung', 'für ein Praktikum'], a: 0, w: 'Zusammenarbeit.' },
        { s: 'Wen soll Herr Becker grüßen?', o: ['den Praktikanten', 'seine Frau', 'den Direktor'], a: 0, w: 'den Praktikanten.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich habe den ___ angerufen.', o: ['Kunden', 'Kunde', 'Kundes'], a: 0, w: 'Akkusativ.' },
    { typ: 'mc', s: 'Das Büro des ___ ist im ersten Stock.', o: ['Präsidenten', 'Präsident', 'Präsidents'], a: 0, w: 'Genitiv.' },
    { typ: 'mc', s: 'Der ___ hat sich beschwert.', o: ['Nachbar', 'Nachbarn', 'Nachbaren'], a: 0, w: 'Nominativ.' },
    { typ: 'mc', s: 'Ich habe ___ Schulz eine Nachricht geschickt.', o: ['Herrn', 'Herr', 'Herren'], a: 0, w: 'Dativ Singular.' },
    { typ: 'mc', s: 'Meine Damen und ___!', o: ['Herren', 'Herrn', 'Herr'], a: 0, w: 'Plural.' },
    { typ: 'mc', s: 'Wie schreibt man den Anfang des ___?', o: ['Namens', 'Namen', 'Name'], a: 0, w: 'Genitiv -ns.' },
    { typ: 'mc', s: 'Die Polizei sucht einen ___.', o: ['Zeugen', 'Zeuge', 'Zeuges'], a: 0, w: 'der Zeuge ← n-Deklination.' },
    { typ: 'mc', s: 'Ich frage den ___ nach der Rechnung.', o: ['Kellner', 'Kellnern', 'Kellneren'], a: 0, w: 'keine n-Deklination.' },
    { typ: 'mc', s: 'Die Lehrerin hilft dem ___.', o: ['Jungen', 'Junge', 'Junges'], a: 0, w: 'Dativ.' },
    { typ: 'mc', s: 'Ich habe keinen ___ an die Prüfung verschwendet.', o: ['Gedanken', 'Gedanke', 'Gedankens'], a: 0, w: 'Akkusativ.' },
    { typ: 'mc', s: 'Die Rechte des ___ sind wichtig.', o: ['Menschen', 'Mensch', 'Menschs'], a: 0, w: 'Genitiv.' },
    { typ: 'mc', s: 'Die Fotos des ___ sind toll.', o: ['Fotografen', 'Fotograf', 'Fotografs'], a: 0, w: 'Genitiv.' },
    { typ: 'luecke', s: 'Ich kenne den Journalist___.', a: ['en'], w: 'Akkusativ.' },
    { typ: 'luecke', s: 'Wir helfen dem Nachbar___.', a: ['n'], w: 'Dativ.' },
    { typ: 'luecke', s: 'Das ist das Handy des Kollege___.', a: ['n'], w: 'Genitiv.' },
    { typ: 'luecke', s: 'Der Arzt spricht mit dem Patient___.', a: ['en'], w: 'Dativ.' },
    { typ: 'luecke', s: 'Ich habe Herr___ Klein gesehen.', a: ['n'], w: 'Akkusativ: Herrn.' },
    { typ: 'luecke', s: 'Die Bedeutung des Name___', a: ['ns'], w: 'Genitiv: Namens.' },
    { typ: 'luecke', s: 'Wir haben einen neuen Kollege___.', a: ['n'], w: 'Akkusativ.' },
    { typ: 'luecke', s: 'Der Löwe jagt den Affe___.', a: ['n'], w: 'Akkusativ.' }
  ]
};
