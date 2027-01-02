/* Grammatiktrainer – Modul Verben mit Genitiv (C1)
   Verben mit Genitivobjekt (gedenken, bedürfen, sich bedienen, sich erinnern (gehoben), sich enthalten, sich rühmen, sich schämen (gehoben), sich annehmen, sich vergewissern, sich bewusst sein),
   Verben mit Akkusativ + Genitiv (anklagen, beschuldigen, verdächtigen, überführen, berauben, verweisen, entheben, würdigen), Stil/Register, Ersatz durch Präpositionen */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['c1-verben-genitiv'] = {
  id: 'c1-verben-genitiv', titel: 'Verben mit Genitiv', ar: 'أفعال تأخذ المضاف إليه (Genitiv)', niveau: 'C1',
  intro: 'بعض الأفعال الألمانية يأتي مفعولها في حالة Genitiv. هذه الأفعال قليلة، وأغلبها في اللغة الرسمية والقانونية والصحفية: مثل gedenken وbedürfen وsich bedienen، أو Akkusativ + Genitiv مثل jemanden eines Verbrechens beschuldigen. في الكلام اليومي يُستبدل كثير منها بحرف جرّ، لكنّها مطلوبة في مستوى C1 للقراءة والكتابة الرسمية.',
  tabVerben: ['📜', 'الأفعال'],
  tabPraep: ['⚖️', 'البدائل'],
  verbenTitel: 'Verben mit Genitiv',
  verbenAr: 'أفعال مع Genitiv',
  verbenText: 'العمود الثالث: التركيب.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Genitiv oder Präposition?',
  praepAr: 'Genitiv أم حرف جرّ؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى الأفعال التي تأتي مع Genitiv. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Verb + Genitivobjekt', ar: 'فعل + مفعول في Genitiv', svg: '',
      text: 'قليل من الأفعال يأتي مفعوله في Genitiv: gedenken (يُحيي ذكرى)، bedürfen (يحتاج إلى)، harren (ينتظر، أدبي). المفعول يأتي بأداة Genitiv: des / der / eines / einer.',
      bsp: [['Wir **gedenken der Opfer** des Krieges.', 'نُحيي ذكرى ضحايا الحرب.'],
            ['Diese Frage **bedarf einer genauen Prüfung**.', 'هذه المسألة تحتاج إلى فحص دقيق.']] },
    { titel: 'Reflexive Verben + Genitiv', ar: 'أفعال انعكاسية + Genitiv', svg: '',
      text: 'أفعال مع sich + Genitiv: sich bedienen (يستخدم)، sich enthalten (يمتنع عن)، sich annehmen (يتولّى أمر)، sich vergewissern (يتأكّد من)، sich rühmen (يتباهى بـ)، sich erinnern (في اللغة الرفيعة). الضمير sich في Akkusativ.',
      bsp: [['Er **bediente sich eines Tricks**.', 'استخدم حيلة.'],
            ['Sie **enthielt sich der Stimme**.', 'امتنعت عن التصويت.'],
            ['Ich **vergewissere mich**, dass die Tür zu ist.', 'أتأكّد أنّ الباب مغلق.']] },
    { titel: 'Akkusativ + Genitiv', ar: 'Akkusativ + Genitiv', svg: '',
      text: 'في لغة القانون والمحاكم: الشخص في Akkusativ، والتهمة أو الشيء في Genitiv: jemanden anklagen / beschuldigen / verdächtigen / überführen + Genitiv. وأيضًا: jemanden eines Besseren belehren، jemanden des Landes verweisen.',
      bsp: [['Man **beschuldigt ihn des Diebstahls**.', 'يتّهمونه بالسرقة.'],
            ['Der Staatsanwalt **klagt die Frau des Betrugs an**.', 'المدّعي العام يتّهم المرأة بالاحتيال.'],
            ['Die Diebe **beraubten den Mann seines Geldes**.', 'سلب اللصوص الرجلَ ماله.']] },
    { titel: 'sich … bewusst sein / sicher sein', ar: 'صفات مع Genitiv', svg: '',
      text: 'بعض الصفات مع sein تأخذ Genitiv أيضًا: sich einer Sache bewusst sein (يعي)، sich einer Sache sicher sein (متأكّد من)، einer Sache müde / würdig / schuldig sein.',
      bsp: [['Sie **ist sich der Gefahr bewusst**.', 'هي واعية بالخطر.'],
            ['Er **ist sich seiner Sache sicher**.', 'هو متأكّد من موقفه.']] },
    { titel: 'Register: Genitiv oder Präposition?', ar: 'مستوى اللغة: Genitiv أم حرف جرّ؟', svg: '',
      text: 'في الكلام اليومي نستخدم غالبًا حرف جرّ: sich an etwas erinnern بدل sich einer Sache erinnern، etwas brauchen بدل einer Sache bedürfen، etwas benutzen بدل sich einer Sache bedienen. في الرسائل الرسمية والصحف والنصوص القانونية يبقى Genitiv.',
      bsp: [['gehoben: Ich **erinnere mich des Tages**. → normal: Ich erinnere mich **an den Tag**.', 'أتذكّر ذلك اليوم.'],
            ['gehoben: Das **bedarf keiner Erklärung**. → normal: Das **braucht keine Erklärung**.', 'هذا لا يحتاج إلى شرح.']] }
  ],

  tabellen: [
    { titel: 'Verben mit Genitiv', ar: 'أفعال مع Genitiv',
      kopf: ['Verb', 'Beispiel', 'alltagssprachlich'],
      zeilen: [['gedenken + G', 'der Toten gedenken', 'an die Toten denken'], ['bedürfen + G', 'der Hilfe bedürfen', 'Hilfe brauchen'], ['sich bedienen + G', 'sich eines Wörterbuchs bedienen', 'ein Wörterbuch benutzen'], ['sich enthalten + G', 'sich der Stimme enthalten', 'nicht abstimmen'], ['sich annehmen + G', 'sich eines Problems annehmen', 'sich um ein Problem kümmern'], ['sich vergewissern + G', 'sich der Fakten vergewissern', 'die Fakten prüfen'], ['sich erinnern + G', 'sich des Tages erinnern', 'sich an den Tag erinnern'], ['sich schämen + G', 'sich seiner Tat schämen', 'sich für seine Tat schämen']] },
    { titel: 'Akkusativ + Genitiv (Recht)', ar: 'Akkusativ + Genitiv (لغة القانون)',
      kopf: ['Verb', 'Beispiel', 'Arabisch'],
      zeilen: [['anklagen', 'jemanden des Mordes anklagen', 'يتّهم أمام المحكمة'], ['beschuldigen', 'jemanden des Diebstahls beschuldigen', 'يتّهم'], ['verdächtigen', 'jemanden des Betrugs verdächtigen', 'يشتبه في'], ['überführen', 'jemanden der Tat überführen', 'يُثبت عليه'], ['berauben', 'jemanden seiner Freiheit berauben', 'يسلب'], ['verweisen', 'jemanden des Landes verweisen', 'يطرد من البلد'], ['entheben', 'jemanden seines Amtes entheben', 'يعزل من منصبه'], ['bezichtigen', 'jemanden der Lüge bezichtigen', 'ينسب إليه تهمة']] }
  ],

  // [Verb, Arabisch, Struktur, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['sich erinnern', 'يتذكّر', 'an + A (normal) / + G (gehoben)', 'Ich **erinnere mich** gern **an** meine Schulzeit.', 'أتذكّر أيام المدرسة بسرور.'],
      ['brauchen', 'يحتاج', '+ A', 'Wir **brauchen** deine Hilfe.', 'نحتاج إلى مساعدتك.'],
      ['benutzen', 'يستخدم', '+ A', 'Ich **benutze** oft ein Wörterbuch.', 'أستخدم القاموس كثيرًا.'],
      ['sich kümmern', 'يعتني / يهتمّ', 'um + A', 'Sie **kümmert sich um** ihre Mutter.', 'تعتني بأمّها.'],
      ['sich schämen', 'يخجل', 'für + A', 'Er **schämt sich für** seinen Fehler.', 'يخجل من خطئه.'],
      ['denken', 'يفكّر', 'an + A', 'Wir **denken an** unsere Großeltern.', 'نفكّر في أجدادنا.']
    ],
    b2: [
      ['gedenken', 'يُحيي ذكرى', '+ G', 'Am Sonntag **gedenkt** die Stadt **der Opfer** des Unglücks.', 'يوم الأحد تُحيي المدينة ذكرى ضحايا الكارثة.'],
      ['bedürfen', 'يحتاج إلى (رسمي)', '+ G', 'Der Vertrag **bedarf der Schriftform**.', 'العقد يجب أن يكون مكتوبًا.'],
      ['sich bedienen', 'يستخدم (رسمي)', '+ G', 'Der Autor **bedient sich einer einfachen Sprache**.', 'يستخدم الكاتب لغة بسيطة.'],
      ['sich enthalten', 'يمتنع عن', '+ G', 'Drei Abgeordnete **enthielten sich der Stimme**.', 'امتنع ثلاثة نوّاب عن التصويت.'],
      ['sich annehmen', 'يتولّى أمر', '+ G', 'Die Leiterin **nimmt sich des Problems an**.', 'المديرة تتولّى أمر المشكلة.'],
      ['sich vergewissern', 'يتأكّد من', '+ G', 'Der Arzt **vergewissert sich der Diagnose**.', 'يتأكّد الطبيب من التشخيص.'],
      ['beschuldigen', 'يتّهم', '+ A + G', 'Man **beschuldigt den Fahrer der Fahrerflucht**.', 'يتّهمون السائق بالهروب بعد الحادث.'],
      ['verdächtigen', 'يشتبه في', '+ A + G', 'Die Polizei **verdächtigt den Nachbarn des Einbruchs**.', 'تشتبه الشرطة في أنّ الجار هو من اقتحم البيت.']
    ]
  },

  // [Genitiv-Form, Arabisch, Beispiel, Beispiel AR, Symbol, Alternative]
  praep: [
    ['einer Sache bedürfen', 'يحتاج إلى شيء', 'Das bedarf einer Erklärung.', 'هذا يحتاج إلى تفسير.', '📌', 'etwas brauchen'],
    ['sich einer Sache bedienen', 'يستخدم شيئًا', 'Er bedient sich eines Tricks.', 'يستخدم حيلة.', '🛠️', 'etwas benutzen'],
    ['sich einer Sache erinnern', 'يتذكّر شيئًا', 'Ich erinnere mich des Abends.', 'أتذكّر تلك الأمسية.', '💭', 'sich an etwas erinnern'],
    ['sich einer Sache annehmen', 'يتولّى أمر شيء', 'Sie nimmt sich der Sache an.', 'تتولّى الأمر.', '🤝', 'sich um etwas kümmern'],
    ['jemandes gedenken', 'يُحيي ذكرى شخص', 'Wir gedenken der Verstorbenen.', 'نُحيي ذكرى الموتى.', '🕯️', 'an jemanden denken / erinnern'],
    ['sich einer Sache schämen', 'يخجل من شيء', 'Er schämt sich seiner Worte.', 'يخجل من كلماته.', '😳', 'sich für etwas schämen']
  ],
  praepHinweis: 'في امتحان C1 (الكتابة الرسمية والقراءة) تظهر أفعال Genitiv كثيرًا. لا تخلط: sich erinnern an + Akkusativ (عادي)، sich erinnern + Genitiv (رفيع). لا نقول: sich an des Tages erinnern.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Form passt?', ar: 'أيّ صيغة مناسبة؟', niveau: 'C1', items: [
      { s: 'Die Stadt gedenkt ___ Opfer.', o: ['der', 'den', 'die'], a: 0, w: 'gedenken + Genitiv Plural: der Opfer.' },
      { s: 'Das Projekt bedarf ___ gründlichen Planung.', o: ['einer', 'eine', 'einem'], a: 0, w: 'bedürfen + Genitiv: einer Planung.' },
      { s: 'Er bediente sich ___ Wörterbuchs.', o: ['eines', 'ein', 'einem'], a: 0, w: 'sich bedienen + Genitiv: eines Wörterbuchs.' },
      { s: 'Man beschuldigt ihn ___ Betrugs.', o: ['des', 'dem', 'den'], a: 0, w: 'beschuldigen + A + G: des Betrugs.' },
      { s: 'Sie ist sich ___ Verantwortung bewusst.', o: ['ihrer', 'ihre', 'ihrem'], a: 0, w: 'sich bewusst sein + Genitiv: ihrer Verantwortung.' },
      { s: 'Zwei Mitglieder enthielten sich ___ Stimme.', o: ['der', 'die', 'dem'], a: 0, w: 'sich enthalten + Genitiv: der Stimme.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Gehoben oder alltäglich?', ar: 'لغة رفيعة أم يومية؟', niveau: 'C1', items: [
      { s: 'alltagssprachlich für „einer Sache bedürfen“:', o: ['etwas brauchen', 'etwas bedienen', 'etwas gedenken'], a: 0, w: 'bedürfen = brauchen.' },
      { s: 'alltagssprachlich für „sich eines Problems annehmen“:', o: ['sich um ein Problem kümmern', 'ein Problem vergessen', 'sich über ein Problem freuen'], a: 0, w: 'sich annehmen = sich kümmern um.' },
      { s: 'alltagssprachlich für „sich eines Computers bedienen“:', o: ['einen Computer benutzen', 'einen Computer kaufen', 'einen Computer reparieren'], a: 0, w: 'sich bedienen = benutzen.' },
      { s: 'alltagssprachlich für „sich des Tages erinnern“:', o: ['sich an den Tag erinnern', 'sich auf den Tag erinnern', 'sich für den Tag erinnern'], a: 0, w: 'sich erinnern an + Akkusativ.' },
      { s: 'alltagssprachlich für „sich seiner Tat schämen“:', o: ['sich für seine Tat schämen', 'sich mit seiner Tat schämen', 'sich an seiner Tat schämen'], a: 0, w: 'sich schämen für + Akkusativ.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze den Artikel im Genitiv', ar: 'أكمل الأداة في Genitiv', niveau: 'C1', items: [
      { s: 'Wir gedenken ___ Verstorbenen. (die Verstorbenen)', a: ['der'], w: 'Genitiv Plural: der.' },
      { s: 'Die Polizei verdächtigt ihn ___ Diebstahls. (der Diebstahl)', a: ['des'], w: 'Genitiv maskulin: des Diebstahls.' },
      { s: 'Der Antrag bedarf ___ Unterschrift. (eine Unterschrift)', a: ['einer'], w: 'Genitiv feminin: einer.' },
      { s: 'Sie nahm sich ___ Kindes an. (das Kind)', a: ['des'], w: 'Genitiv neutral: des Kindes.' },
      { s: 'Der Minister wurde ___ Amtes enthoben. (sein Amt)', a: ['seines'], w: 'Genitiv: seines Amtes.' },
      { s: 'Ich vergewissere mich ___ Fakten. (die Fakten)', a: ['der'], w: 'Genitiv Plural: der Fakten.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'C1', items: [
      { w: ['Die', 'Stadt', 'gedenkt', 'der', 'Opfer'], p: '.', alt: [], ar: 'تُحيي المدينة ذكرى الضحايا.', g: 'gedenken + Genitiv.' },
      { w: ['Man', 'beschuldigt', 'den', 'Mann', 'des', 'Diebstahls'], p: '.', alt: [], ar: 'يتّهمون الرجل بالسرقة.', g: 'Akkusativ vor Genitiv.' },
      { w: ['Diese', 'Frage', 'bedarf', 'einer', 'Antwort'], p: '.', alt: [], ar: 'هذا السؤال يحتاج إلى إجابة.', g: 'bedürfen + Genitiv.' },
      { w: ['Sie', 'ist', 'sich', 'der', 'Gefahr', 'bewusst'], p: '.', alt: [], ar: 'هي واعية بالخطر.', g: 'sich einer Sache bewusst sein.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'أين الخطأ؟', niveau: 'C1', items: [
      { s: 'Wir gedenken die Opfer des Unfalls.', f: 2, k: 'der', w: 'gedenken + Genitiv: der Opfer.' },
      { s: 'Das bedarf eine Prüfung.', f: 2, k: 'einer', w: 'bedürfen + Genitiv: einer Prüfung.' },
      { s: 'Man beschuldigt ihn die Lüge.', f: 3, k: 'der', w: 'beschuldigen + Genitiv: der Lüge.' },
      { s: 'Er bediente sich ein Tricks.', f: 3, k: 'eines', w: 'sich bedienen + Genitiv: eines Tricks.' },
      { s: 'Sie ist sich die Gefahr bewusst.', f: 3, k: 'der', w: 'sich bewusst sein + Genitiv: der Gefahr.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Eine Gedenkfeier', ar: 'حفل تأبين', niveau: 'C1', stimme: 'm',
      saetze: [
        'Am Sonntag gedachte die Stadt der Opfer des großen Hochwassers vor zwanzig Jahren.',
        'Der Bürgermeister erinnerte an die vielen Helfer, die sich damals der Verletzten angenommen hatten.',
        'Er betonte, dass man sich der Gefahr durch Hochwasser bis heute bewusst sein müsse.',
        'Der Schutz der Stadt bedürfe deshalb weiterer Investitionen.',
        'Nach der Rede legten die Gäste Blumen am Denkmal nieder.'
      ],
      fragen: [
        { s: 'Wessen gedachte die Stadt?', o: ['der Opfer eines Hochwassers', 'eines Dichters', 'der Gründer der Stadt'], a: 0, w: 'Opfer des Hochwassers.' },
        { s: 'Was taten die Helfer damals?', o: ['Sie kümmerten sich um die Verletzten.', 'Sie bauten ein Denkmal.', 'Sie verließen die Stadt.'], a: 0, w: 'sich der Verletzten annehmen.' },
        { s: 'Was braucht der Schutz der Stadt?', o: ['weitere Investitionen', 'weniger Helfer', 'ein neues Rathaus'], a: 0, w: 'bedürfe weiterer Investitionen.' },
        { s: 'Was machten die Gäste am Ende?', o: ['Sie legten Blumen nieder.', 'Sie hielten Reden.', 'Sie gingen nach Hause.'], a: 0, w: 'Blumen am Denkmal.' }
      ] },
    { id: 'h2', titel: 'Aus dem Gericht', ar: 'من المحكمة', niveau: 'C1', stimme: 'w',
      saetze: [
        'Vor dem Landgericht steht seit Montag ein 45-jähriger Mann.',
        'Die Staatsanwaltschaft klagt ihn des Betrugs in zwölf Fällen an.',
        'Er soll sich gefälschter Rechnungen bedient haben, um Geld von einer Versicherung zu bekommen.',
        'Der Angeklagte bestreitet die Vorwürfe und enthält sich bisher jeder weiteren Aussage.',
        'Ob man ihn der Tat überführen kann, hängt von den Aussagen der Zeugen ab.'
      ],
      fragen: [
        { s: 'Wessen wird der Mann angeklagt?', o: ['des Betrugs', 'des Diebstahls', 'des Mordes'], a: 0, w: 'Betrug in zwölf Fällen.' },
        { s: 'Was soll er benutzt haben?', o: ['gefälschte Rechnungen', 'ein falsches Auto', 'einen falschen Pass'], a: 0, w: 'sich gefälschter Rechnungen bedient.' },
        { s: 'Wie verhält sich der Angeklagte?', o: ['Er sagt nichts mehr dazu.', 'Er gesteht alles.', 'Er ist nicht gekommen.'], a: 0, w: 'enthält sich jeder Aussage.' },
        { s: 'Wovon hängt das Urteil ab?', o: ['von den Aussagen der Zeugen', 'vom Wetter', 'von der Versicherung'], a: 0, w: 'Zeugen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Wir gedenken ___ Toten.', o: ['der', 'den', 'die'], a: 0, w: 'Genitiv Plural.' },
    { typ: 'mc', s: 'Das Gesetz bedarf ___ Änderung.', o: ['einer', 'eine', 'einem'], a: 0, w: 'bedürfen + G.' },
    { typ: 'mc', s: 'Sie bedient sich ___ einfachen Methode.', o: ['einer', 'eine', 'einen'], a: 0, w: 'sich bedienen + G.' },
    { typ: 'mc', s: 'Man verdächtigt sie ___ Diebstahls.', o: ['des', 'dem', 'den'], a: 0, w: 'A + G.' },
    { typ: 'mc', s: 'Er schämt sich ___ Verhaltens.', o: ['seines', 'seinem', 'sein'], a: 0, w: 'sich schämen + G (gehoben).' },
    { typ: 'mc', s: 'Die Direktorin nimmt sich ___ Sache an.', o: ['der', 'die', 'dem'], a: 0, w: 'sich annehmen + G.' },
    { typ: 'mc', s: 'normal für „sich einer Sache bedienen“:', o: ['etwas benutzen', 'etwas bedienen lassen', 'etwas gedenken'], a: 0, w: 'benutzen.' },
    { typ: 'mc', s: 'Ich erinnere mich gern ___ diesen Tag.', o: ['an', 'auf', 'für'], a: 0, w: 'sich erinnern an + A.' },
    { typ: 'mc', s: 'Der Politiker wurde ___ Amtes enthoben.', o: ['seines', 'seinem', 'sein'], a: 0, w: 'entheben + G.' },
    { typ: 'mc', s: 'Bist du dir ___ Sache sicher?', o: ['der', 'die', 'dem'], a: 0, w: 'sich einer Sache sicher sein.' },
    { typ: 'mc', s: 'Drei Länder enthielten sich ___ Stimme.', o: ['der', 'die', 'den'], a: 0, w: 'sich enthalten + G.' },
    { typ: 'mc', s: 'Welches Verb hat Akkusativ + Genitiv?', o: ['anklagen', 'gedenken', 'bedürfen'], a: 0, w: 'jemanden einer Sache anklagen.' },
    { typ: 'luecke', s: 'Man klagt ihn ___ Mordes an. (der Mord)', a: ['des'], w: 'des Mordes.' },
    { typ: 'luecke', s: 'Die Sache bedarf ___ Klärung. (eine Klärung)', a: ['einer'], w: 'einer Klärung.' },
    { typ: 'luecke', s: 'Wir gedenken ___ Großvaters. (unser Großvater)', a: ['unseres', 'unsres'], w: 'unseres Großvaters.' },
    { typ: 'luecke', s: 'Sie vergewissert sich ___ Richtigkeit. (die Richtigkeit)', a: ['der'], w: 'der Richtigkeit.' },
    { typ: 'luecke', s: 'Er ist sich ___ Fehlers bewusst. (sein Fehler)', a: ['seines'], w: 'seines Fehlers.' },
    { typ: 'luecke', s: 'Die Diebe beraubten die Frau ___ Tasche. (ihre Tasche)', a: ['ihrer'], w: 'ihrer Tasche.' },
    { typ: 'luecke', s: 'normal: sich ___ etwas kümmern (= sich einer Sache annehmen)', a: ['um'], w: 'sich um etwas kümmern.' },
    { typ: 'luecke', s: 'normal: sich ___ etwas schämen (= sich einer Sache schämen)', a: ['für'], w: 'sich für etwas schämen.' }
  ]
};
