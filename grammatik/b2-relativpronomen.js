/* Grammatiktrainer – Modul Relativpronomen im Nominativ, Akkusativ und Dativ (B2)
   der/die/das/die; den; dem/der/dem/denen; Präposition + Relativpronomen; Stellung (direkt nach dem Nomen, Verb am Ende); Kasus aus dem Relativsatz */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-relativpronomen'] = {
  id: 'b2-relativpronomen', titel: 'Relativpronomen im Nominativ, Akkusativ und Dativ', ar: 'ضمائر الصلة', niveau: 'B2',
  intro: 'جملة الصلة تشرح اسمًا: der Mann, der dort steht (الرجل الذي يقف هناك). الجنس والعدد يأتيان من الاسم، أمّا الحالة (Nominativ / Akkusativ / Dativ) فتأتي من الفعل داخل جملة الصلة. الفعل في آخر الجملة. انتبه: الجمع في Dativ هو denen.',
  tabVerben: ['🔗', 'أمثلة'],
  tabPraep: ['📌', 'مع حرف جرّ'],
  verbenTitel: 'Relativsätze mit wichtigen Verben',
  verbenAr: 'جمل صلة مع أفعال مهمّة',
  verbenText: 'العمود الثالث: الحالة داخل جملة الصلة.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Präposition + Relativpronomen',
  praepAr: 'حرف جرّ + ضمير صلة',
  praepSvg: 'dat-praep',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى ضمائر الصلة. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Die Formen', ar: 'الأشكال', svg: '',
      text: 'ضمائر الصلة تشبه أدوات التعريف، إلّا في Dativ الجمع: denen.',
      bsp: [['der Mann, **der** …  /  den Mann, **den** …  /  dem Mann, **dem** …', 'الرجل الذي …'],
            ['die Kinder, **denen** ich helfe', 'الأطفال الذين أساعدهم']] },
    { titel: 'Genus und Numerus vom Nomen', ar: 'الجنس والعدد من الاسم', svg: 'genus-endungen',
      text: 'ننظر إلى الاسم قبل الفاصلة: مذكّر أم مؤنّث أم محايد أم جمع؟',
      bsp: [['Das ist die Frau, **die** in Kairo wohnt.', 'هذه هي المرأة التي تسكن في القاهرة.'],
            ['Das ist das Buch, **das** ich lese.', 'هذا هو الكتاب الذي أقرؤه.']] },
    { titel: 'Kasus aus dem Relativsatz', ar: 'الحالة من جملة الصلة', svg: 'wem-was',
      text: 'الحالة تأتي من الفعل داخل جملة الصلة: فاعل ← Nominativ، مفعول مباشر ← Akkusativ، فعل مع Dativ (helfen، danken، gehören) ← Dativ.',
      bsp: [['der Kollege, **der** mir hilft (er hilft = Nom.)', 'الزميل الذي يساعدني'],
            ['der Kollege, **den** ich anrufe (ich rufe ihn an = Akk.)', 'الزميل الذي أتّصل به'],
            ['der Kollege, **dem** ich helfe (ich helfe ihm = Dat.)', 'الزميل الذي أساعده']] },
    { titel: 'Mit Präposition', ar: 'مع حرف جرّ', svg: 'dat-praep',
      text: 'حرف الجرّ يأتي قبل ضمير الصلة، وهو يحدّد الحالة.',
      bsp: [['Das ist die Stadt, **in der** ich geboren bin.', 'هذه هي المدينة التي وُلدت فيها.'],
            ['Der Freund, **mit dem** ich reise, heißt Omar.', 'الصديق الذي أسافر معه اسمه عمر.'],
            ['Das Thema, **über das** wir sprechen, ist wichtig.', 'الموضوع الذي نتحدّث عنه مهمّ.']] },
    { titel: 'Stellung', ar: 'مكان جملة الصلة', svg: 'nebensatz',
      text: 'جملة الصلة تأتي مباشرة بعد الاسم، حتّى لو كانت في وسط الجملة الرئيسية. الفعل في آخرها.',
      bsp: [['Der Mann, **der** neben mir **wohnt**, ist Arzt.', 'الرجل الذي يسكن بجانبي طبيب.'],
            ['Ich habe das Kleid, **das** du mir **geschenkt hast**, heute an.', 'ألبس اليوم الفستان الذي أهديتني إيّاه.']] }
  ],

  tabellen: [
    { titel: 'Relativpronomen', ar: 'ضمائر الصلة',
      kopf: ['Kasus', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nominativ', 'der', 'die', 'das', 'die'], ['Akkusativ', 'den', 'die', 'das', 'die'], ['Dativ', 'dem', 'der', 'dem', 'denen'], ['Genitiv', 'dessen', 'deren', 'dessen', 'deren']] },
    { titel: 'So findest du das Pronomen', ar: 'هكذا تجد الضمير',
      kopf: ['Schritt', 'Beispiel: die Kinder, ___ ich Geschenke gebe'],
      zeilen: [['1. Nomen: Genus/Numerus?', 'die Kinder → Plural'], ['2. Verb im Relativsatz?', 'geben (jemandem etwas)'], ['3. Kasus?', 'den Kindern → Dativ'], ['4. Pronomen', 'denen']] }
  ],

  // [Verb, Arabisch, Kasus, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['wohnen', 'يسكن', 'Nominativ', 'Die Frau, **die** über uns wohnt, ist Lehrerin.', 'المرأة التي تسكن فوقنا معلّمة.'],
      ['kaufen', 'يشتري', 'Akkusativ', 'Der Pullover, **den** ich gekauft habe, war günstig.', 'البلوفر الذي اشتريته كان رخيصًا.'],
      ['helfen', 'يساعد', 'Dativ', 'Der Nachbar, **dem** ich geholfen habe, hat sich bedankt.', 'الجار الذي ساعدته شكرني.'],
      ['sehen', 'يرى', 'Akkusativ', 'Der Film, **den** wir gesehen haben, war toll.', 'الفيلم الذي شاهدناه كان رائعًا.'],
      ['gehören', 'يخصّ', 'Dativ', 'Die Frau, **der** das Auto gehört, ist nicht da.', 'المرأة التي تملك السيّارة ليست هنا.'],
      ['arbeiten', 'يعمل', 'Nominativ', 'Die Leute, **die** hier arbeiten, sind nett.', 'الناس الذين يعملون هنا لطفاء.']
    ],
    b2: [
      ['danken', 'يشكر', 'Dativ Plural', 'Die Kollegen, **denen** ich danken möchte, sind heute nicht da.', 'الزملاء الذين أودّ شكرهم ليسوا هنا اليوم.'],
      ['vertrauen', 'يثق', 'Dativ', 'Er ist ein Mensch, **dem** man vertrauen kann.', 'هو إنسان يمكن الوثوق به.'],
      ['sich erinnern an', 'يتذكّر', 'an + Akk.', 'Das ist der Tag, **an den** ich mich oft erinnere.', 'هذا هو اليوم الذي أتذكّره كثيرًا.'],
      ['sprechen über', 'يتحدّث عن', 'über + Akk.', 'Das Problem, **über das** wir gesprochen haben, ist gelöst.', 'المشكلة التي تحدّثنا عنها حُلّت.'],
      ['warten auf', 'ينتظر', 'auf + Akk.', 'Der Bus, **auf den** ich warte, kommt nicht.', 'الحافلة التي أنتظرها لا تأتي.'],
      ['sich kümmern um', 'يعتني بـ', 'um + Akk.', 'Die Patienten, **um die** sie sich kümmert, mögen sie.', 'المرضى الذين تعتني بهم يحبّونها.'],
      ['teilnehmen an', 'يشارك في', 'an + Dat.', 'Der Kurs, **an dem** ich teilnehme, ist sehr gut.', 'الدورة التي أشارك فيها جيّدة جدًّا.'],
      ['gratulieren', 'يهنّئ', 'Dativ', 'Die Freundin, **der** ich gratuliert habe, hat geheiratet.', 'الصديقة التي هنّأتها تزوّجت.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['mit + Dat.', 'مع', 'die Kollegin, mit der ich arbeite', 'الزميلة التي أعمل معها', '🤝', 'mit der (fem. Dat.)'],
    ['in + Dat.', 'في', 'das Haus, in dem ich wohne', 'البيت الذي أسكن فيه', '🏠', 'auch: wo'],
    ['für + Akk.', 'لـ / من أجل', 'die Leute, für die ich koche', 'الناس الذين أطبخ لهم', '🍲', 'für die (Pl. Akk.)'],
    ['von + Dat.', 'عن / من', 'die Kinder, von denen ich erzählt habe', 'الأطفال الذين حكيت عنهم', '👧', 'denen (Pl. Dat.)'],
    ['auf + Akk.', 'على', 'der Brief, auf den ich warte', 'الرسالة التي أنتظرها', '✉️', 'warten auf'],
    ['zu + Dat.', 'إلى', 'der Arzt, zu dem ich gehe', 'الطبيب الذي أذهب إليه', '🩺', 'zu dem (nicht: zum)']
  ],
  praepHinweis: 'مع حرف الجرّ لا ندمج: zu dem (وليس zum)، in dem (وليس im). وبعد أماكن يمكن أيضًا wo: die Stadt, wo ich wohne.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Nominativ, Akkusativ oder Dativ?', ar: 'Nominativ أم Akkusativ أم Dativ؟', niveau: 'B2', items: [
      { s: 'Der Mann, ___ dort steht, ist mein Onkel.', o: ['der', 'den', 'dem'], a: 0, w: 'er steht ← Nominativ.' },
      { s: 'Der Mann, ___ ich gestern getroffen habe, ist Arzt.', o: ['den', 'der', 'dem'], a: 0, w: 'ich treffe ihn ← Akkusativ.' },
      { s: 'Der Mann, ___ ich geholfen habe, war sehr dankbar.', o: ['dem', 'den', 'der'], a: 0, w: 'helfen ← Dativ.' },
      { s: 'Die Frau, ___ ich die Blumen gebe, ist meine Mutter.', o: ['der', 'die', 'denen'], a: 0, w: 'Dativ feminin ← der.' },
      { s: 'Die Kinder, ___ ich Geschichten erzähle, hören gut zu.', o: ['denen', 'die', 'den'], a: 0, w: 'Dativ Plural ← denen.' },
      { s: 'Das Auto, ___ ich fahre, ist alt.', o: ['das', 'dem', 'den'], a: 0, w: 'Akkusativ neutral ← das.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Mit Präposition', ar: 'مع حرف جرّ', niveau: 'B2', items: [
      { s: 'Die Stadt, ___ ich geboren bin, heißt Tanta.', o: ['in der', 'in die', 'in dem'], a: 0, w: 'die Stadt, in + Dat.' },
      { s: 'Der Freund, ___ ich in Urlaub fahre, heißt Karim.', o: ['mit dem', 'mit den', 'mit der'], a: 0, w: 'der Freund, mit + Dat.' },
      { s: 'Die Kollegen, ___ ich oft spreche, sind nett.', o: ['mit denen', 'mit den', 'mit die'], a: 0, w: 'Plural Dativ.' },
      { s: 'Das Geschenk, ___ ich mich freue, ist von meiner Schwester.', o: ['über das', 'über dem', 'über den'], a: 0, w: 'sich freuen über + Akk.' },
      { s: 'Der Zug, ___ wir warten, hat Verspätung.', o: ['auf den', 'auf dem', 'auf der'], a: 0, w: 'warten auf + Akk.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze das Relativpronomen', ar: 'أكمل ضمير الصلة', niveau: 'B2', items: [
      { s: 'Das ist die Lehrerin, ___ uns Deutsch unterrichtet.', a: ['die'], w: 'Nominativ fem.' },
      { s: 'Hier ist der Schlüssel, ___ du gesucht hast.', a: ['den'], w: 'Akkusativ mask.' },
      { s: 'Die Nachbarn, ___ ich vertraue, haben meinen Schlüssel.', a: ['denen'], w: 'Dativ Plural.' },
      { s: 'Das Kind, ___ der Ball gehört, weint.', a: ['dem'], w: 'Dativ neutral.' },
      { s: 'Das ist die Firma, bei ___ ich arbeite.', a: ['der'], w: 'bei + Dativ fem.' },
      { s: 'Die Wohnung, ___ wir gemietet haben, ist hell.', a: ['die'], w: 'Akkusativ fem.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Der', 'Mann,', 'der', 'neben', 'mir', 'wohnt,', 'ist', 'Arzt'], p: '.', alt: [], ar: 'الرجل الذي يسكن بجانبي طبيب.', g: 'Relativsatz direkt nach dem Nomen.' },
      { w: ['Das', 'ist', 'das', 'Buch,', 'das', 'ich', 'lese'], p: '.', alt: [], ar: 'هذا هو الكتاب الذي أقرؤه.', g: 'das (Akk.).' },
      { w: ['Die', 'Kinder,', 'denen', 'ich', 'helfe,', 'sind', 'nett'], p: '.', alt: [], ar: 'الأطفال الذين أساعدهم لطفاء.', g: 'denen.' },
      { w: ['Das', 'ist', 'die', 'Stadt,', 'in', 'der', 'ich', 'studiert', 'habe'], p: '.', alt: [], ar: 'هذه هي المدينة التي درست فيها.', g: 'in der.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Der Film, der ich gesehen habe, war gut.', f: 2, k: 'den', w: 'Akkusativ ← den.' },
      { s: 'Die Leute, die ich helfe, sind alt.', f: 2, k: 'denen', w: 'helfen + Dativ Plural ← denen.' },
      { s: 'Die Frau, die ich das Buch gegeben habe, ist meine Nachbarin.', f: 2, k: 'der', w: 'geben: der Frau (Dativ) ← der.' },
      { s: 'Der Arzt, zum ich gehe, ist gut.', f: 2, k: 'zu dem', w: 'keine Verschmelzung: zu dem.' },
      { s: 'Die Stadt, in die ich wohne, ist schön.', f: 3, k: 'der', w: 'wohnen in + Dativ ← in der.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Meine neue Arbeit', ar: 'عملي الجديد', niveau: 'B2', stimme: 'w',
      saetze: [
        'Die Firma, **in der** ich seit Januar arbeite, ist in Hannover.',
        'Meine Chefin, **die** aus Hamburg kommt, ist sehr freundlich.',
        'Der Kollege, **mit dem** ich das Büro teile, heißt Jonas.',
        'Die Kunden, **denen** wir helfen, kommen aus der ganzen Welt.',
        'Das Projekt, **an dem** ich gerade arbeite, ist sehr spannend.'
      ],
      fragen: [
        { s: 'Wo ist die Firma?', o: ['in Hannover', 'in Hamburg', 'in Berlin'], a: 0, w: 'Hannover.' },
        { s: 'Woher kommt die Chefin?', o: ['aus Hamburg', 'aus Hannover', 'aus Kairo'], a: 0, w: 'Hamburg.' },
        { s: 'Wie heißt der Kollege?', o: ['Jonas', 'Jan', 'Jakob'], a: 0, w: 'Jonas.' },
        { s: 'Woher kommen die Kunden?', o: ['aus der ganzen Welt', 'nur aus Deutschland', 'aus Ägypten'], a: 0, w: 'ganze Welt.' }
      ] },
    { id: 'h2', titel: 'Ein Foto', ar: 'صورة', niveau: 'B2', stimme: 'm',
      saetze: [
        'Das ist ein Foto, **das** ich in Luxor gemacht habe.',
        'Der Mann, **der** links steht, ist mein Bruder Hany.',
        'Die Frau, **der** er gerade etwas zeigt, ist seine Frau.',
        'Der Tempel, **den** man im Hintergrund sieht, ist sehr alt.',
        'Die Reise, **von der** ich dir erzählt habe, war wunderschön.'
      ],
      fragen: [
        { s: 'Wo wurde das Foto gemacht?', o: ['in Luxor', 'in Kairo', 'in Assuan'], a: 0, w: 'Luxor.' },
        { s: 'Wer steht links?', o: ['sein Bruder Hany', 'sein Vater', 'sein Freund'], a: 0, w: 'Hany.' },
        { s: 'Wem zeigt Hany etwas?', o: ['seiner Frau', 'seinem Sohn', 'dem Fotografen'], a: 0, w: 'seiner Frau.' },
        { s: 'Was sieht man im Hintergrund?', o: ['einen alten Tempel', 'das Meer', 'ein Hotel'], a: 0, w: 'Tempel.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Der Bus, ___ zum Bahnhof fährt, kommt gleich.', o: ['der', 'den', 'dem'], a: 0, w: 'Nom.' },
    { typ: 'mc', s: 'Die Jacke, ___ ich trage, ist neu.', o: ['die', 'der', 'den'], a: 0, w: 'Akk. fem.' },
    { typ: 'mc', s: 'Der Freund, ___ ich geschrieben habe, antwortet nicht.', o: ['dem', 'den', 'der'], a: 0, w: 'schreiben jemandem ← Dat.' },
    { typ: 'mc', s: 'Die Studenten, ___ der Lehrer die Noten gibt, sind nervös.', o: ['denen', 'die', 'den'], a: 0, w: 'Dat. Plural.' },
    { typ: 'mc', s: 'Das Haus, ___ wir kaufen wollen, ist teuer.', o: ['das', 'dem', 'der'], a: 0, w: 'Akk. neutral.' },
    { typ: 'mc', s: 'Die Kollegin, ___ ich oft zusammenarbeite, ist krank.', o: ['mit der', 'mit die', 'mit dem'], a: 0, w: 'mit + Dat. fem.' },
    { typ: 'mc', s: 'Das Hotel, ___ wir übernachtet haben, war sauber.', o: ['in dem', 'in das', 'in den'], a: 0, w: 'in + Dat.' },
    { typ: 'mc', s: 'Die Freunde, ___ ich mich verlassen kann, sind wichtig.', o: ['auf die', 'auf denen', 'auf den'], a: 0, w: 'sich verlassen auf + Akk. Plural.' },
    { typ: 'mc', s: 'Der Mann, ___ das Fahrrad gehört, ist nicht hier.', o: ['dem', 'den', 'der'], a: 0, w: 'gehören ← Dat.' },
    { typ: 'mc', s: 'Die Leute, ___ neben uns wohnen, sind laut.', o: ['die', 'denen', 'der'], a: 0, w: 'Nom. Plural.' },
    { typ: 'mc', s: 'Der Kurs, ___ ich teilnehme, ist kostenlos.', o: ['an dem', 'an den', 'an das'], a: 0, w: 'teilnehmen an + Dat.' },
    { typ: 'mc', s: 'Das Thema, ___ wir diskutieren, ist aktuell.', o: ['über das', 'über dem', 'über den'], a: 0, w: 'über + Akk.' },
    { typ: 'luecke', s: 'Das ist der Arzt, ___ mir geholfen hat.', a: ['der'], w: 'Nom.' },
    { typ: 'luecke', s: 'Das ist der Arzt, ___ ich empfehle.', a: ['den'], w: 'Akk.' },
    { typ: 'luecke', s: 'Das ist der Arzt, ___ ich vertraue.', a: ['dem'], w: 'Dat.' },
    { typ: 'luecke', s: 'Die Gäste, ___ wir das Essen servieren, sind hungrig.', a: ['denen'], w: 'Dat. Plural.' },
    { typ: 'luecke', s: 'Die Frau, mit ___ ich spreche, ist meine Chefin.', a: ['der'], w: 'mit der.' },
    { typ: 'luecke', s: 'Das Kind, ___ im Garten spielt, ist mein Sohn.', a: ['das'], w: 'Nom. neutral.' },
    { typ: 'luecke', s: 'Die Bücher, ___ ich gelesen habe, waren spannend.', a: ['die'], w: 'Akk. Plural.' },
    { typ: 'luecke', s: 'Der Brief, auf ___ ich warte, ist noch nicht da.', a: ['den'], w: 'auf den.' }
  ]
};
