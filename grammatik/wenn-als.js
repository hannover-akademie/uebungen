/* Grammatiktrainer – Modul wenn oder als? (B1, Einheit 72)
   als: einmalig in der Vergangenheit; wenn: Gegenwart/Zukunft, wiederholt (immer wenn), Bedingung; Satzbau; wann (Frage) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['wenn-als'] = {
  id: 'wenn-als', titel: 'wenn oder als?', ar: 'wenn أم als؟', niveau: 'B1',
  intro: 'كلمتا wenn و als معناهما عندما، لكنّنا نستخدمهما في مواقف مختلفة. als لحدث حصل مرّة واحدة في الماضي أو لفترة واحدة في الماضي. و wenn للحاضر والمستقبل، وللأشياء التي تكرّرت في الماضي (immer wenn). والفعل يأتي في آخر الجملة مع الاثنين.',
  tabVerben: ['🔤', 'تعبيرات زمنيّة'],
  tabPraep: ['🧭', 'القاعدة بسرعة'],
  verbenTitel: 'Typische Signalwörter',
  verbenAr: 'كلمات تساعدك على الاختيار',
  verbenText: 'في العمود الثالث الكلمة المناسبة: als أو wenn.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن تعبير',
  praepTitel: 'Die Regel auf einen Blick',
  praepAr: 'القاعدة باختصار',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى als و wenn المكتوبتين بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'als: einmal in der Vergangenheit', ar: 'als: مرّة واحدة في الماضي', svg: 'wenn-als',
      text: 'نستخدم als لحدث واحد في الماضي، أو لفترة واحدة من الحياة، مثل als ich Kind war.',
      bsp: [['**Als** ich nach Deutschland **kam**, war es sehr kalt.', 'عندما جئت إلى ألمانيا كان الجوّ باردًا جدًّا.'],
            ['**Als** ich ein Kind **war**, wohnten wir in Tanta.', 'عندما كنت طفلًا كنّا نسكن في طنطا.'],
            ['**Als** wir gestern nach Hause **kamen**, schliefen die Kinder schon.', 'عندما عدنا أمس إلى البيت كان الأطفال نائمين.']] },
    { titel: 'wenn: Gegenwart und Zukunft', ar: 'wenn: الحاضر والمستقبل', svg: '',
      text: 'للحاضر والمستقبل نستخدم دائمًا wenn، سواء كان الحدث مرّة واحدة أو أكثر.',
      bsp: [['**Wenn** ich Zeit **habe**, rufe ich dich an.', 'عندما يكون عندي وقت سأتّصل بك.'],
            ['**Wenn** der Kurs **zu Ende ist**, mache ich die Prüfung.', 'عندما تنتهي الدورة سأقدّم الامتحان.'],
            ['**Wenn** ich nach Hause **komme**, trinke ich zuerst Tee.', 'عندما أعود إلى البيت أشرب الشاي أوّلًا.']] },
    { titel: 'wenn: mehrmals in der Vergangenheit', ar: 'wenn: تكرار في الماضي', svg: '',
      text: 'إذا تكرّر الشيء في الماضي، نستخدم wenn، وغالبًا مع immer أو jedes Mal.',
      bsp: [['**Immer wenn** ich Oma **besuchte**, kochte sie Molochia.', 'كلّما زرت جدّتي كانت تطبخ الملوخيّة.'],
            ['**Jedes Mal, wenn** es **regnete**, blieben wir zu Hause.', 'كل مرّة كانت تمطر كنّا نبقى في البيت.'],
            ['**Wenn** mein Vater nach Hause **kam**, brachte er Süßigkeiten mit.', 'كلّما عاد أبي إلى البيت كان يحضر حلويات.']] },
    { titel: 'wenn: Bedingung', ar: 'wenn: الشرط', svg: '',
      text: 'wenn معناها أيضًا إذا (شرط). هذا المعنى مع الحاضر والمستقبل و Konjunktiv II.',
      bsp: [['**Wenn** es morgen **regnet**, bleiben wir zu Hause.', 'إذا أمطرت غدًا سنبقى في البيت.'],
            ['**Wenn** ich reich **wäre**, würde ich reisen.', 'لو كنت غنيًّا لسافرت.']] },
    { titel: 'Satzbau', ar: 'ترتيب الجملة', svg: '',
      text: 'في جملة als و wenn يأتي الفعل في الآخر. وإذا بدأنا بها، يأتي الفعل في أوّل الجملة الثانية.',
      bsp: [['**Als** ich jung **war**, **spielte** ich Fußball.', 'عندما كنت شابًّا كنت ألعب كرة القدم.'],
            ['Ich **spielte** Fußball, **als** ich jung **war**.', 'كنت ألعب كرة القدم عندما كنت شابًّا.']] },
    { titel: 'wann ist ein Fragewort', ar: 'wann أداة سؤال', svg: '',
      text: 'لا تخلط بين wann و wenn. wann أداة سؤال، حتى في السؤال غير المباشر. و wenn أداة ربط.',
      bsp: [['**Wann** kommst du? – **Wenn** ich fertig bin.', 'متى ستأتي؟ – عندما أنتهي.'],
            ['Ich weiß nicht, **wann** der Zug kommt.', 'لا أعرف متى يأتي القطار.']] }
  ],

  tabellen: [
    { titel: 'als oder wenn?', ar: 'als أم wenn؟',
      kopf: ['', 'einmal', 'mehrmals / immer'],
      zeilen: [['Vergangenheit', '**als**', '**wenn** (immer wenn)'], ['Gegenwart', '**wenn**', '**wenn**'], ['Zukunft', '**wenn**', '**wenn**']] },
    { titel: 'Beispiele', ar: 'أمثلة',
      kopf: ['Situation', 'Beispiel'],
      zeilen: [['einmal, Vergangenheit', '**Als** ich 18 war, machte ich den Führerschein.'], ['Lebensphase, Vergangenheit', '**Als** ich in Kairo wohnte, fuhr ich viel U-Bahn.'], ['oft, Vergangenheit', '**Immer wenn** ich krank war, blieb ich im Bett.'], ['Gegenwart', '**Wenn** ich müde bin, schlafe ich früh.'], ['Zukunft', '**Wenn** ich die Prüfung bestanden habe, feiere ich.']] }
  ],

  // [Ausdruck, Arabisch, als/wenn, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['als ich Kind war', 'عندما كنت طفلًا', 'als', '**Als** ich Kind war, wohnte ich in Assiut.', 'عندما كنت طفلًا كنت أسكن في أسيوط.'],
      ['wenn ich Zeit habe', 'عندما يكون عندي وقت', 'wenn', '**Wenn** ich Zeit habe, lese ich.', 'عندما يكون عندي وقت أقرأ.'],
      ['wenn ich müde bin', 'عندما أكون متعبًا', 'wenn', '**Wenn** ich müde bin, trinke ich Kaffee.', 'عندما أكون متعبًا أشرب قهوة.']
    ],
    a2: [
      ['gestern, als …', 'أمس عندما …', 'als', 'Gestern, **als** ich einkaufte, traf ich Ali.', 'أمس عندما كنت أتسوّق قابلت علي.'],
      ['letztes Jahr, als …', 'السنة الماضية عندما …', 'als', '**Als** wir letztes Jahr in Hurghada waren, war es heiß.', 'عندما كنّا في الغردقة السنة الماضية كان الجوّ حارًّا.'],
      ['immer wenn …', 'كلّما …', 'wenn', '**Immer wenn** ich Zeit hatte, ging ich schwimmen.', 'كلّما كان عندي وقت كنت أذهب للسباحة.'],
      ['jedes Mal, wenn …', 'كل مرّة …', 'wenn', '**Jedes Mal, wenn** ich anrufe, ist er nicht da.', 'كل مرّة أتّصل لا يكون موجودًا.'],
      ['morgen, wenn …', 'غدًا عندما …', 'wenn', '**Wenn** du morgen kommst, koche ich.', 'عندما تأتي غدًا سأطبخ.']
    ],
    b1: [
      ['als ich nach Deutschland kam', 'عندما جئت إلى ألمانيا', 'als', '**Als** ich nach Deutschland kam, sprach ich kein Deutsch.', 'عندما جئت إلى ألمانيا لم أكن أتكلّم الألمانيّة.'],
      ['als ich jung war', 'عندما كنت شابًّا', 'als', '**Als** ich jung war, wollte ich Pilot werden.', 'عندما كنت شابًّا أردت أن أصبح طيّارًا.'],
      ['als ich in … wohnte', 'عندما كنت أسكن في …', 'als', '**Als** ich in Kairo wohnte, fuhr ich jeden Tag Metro.', 'عندما كنت أسكن في القاهرة كنت أركب المترو كل يوم.'],
      ['als … geboren wurde', 'عندما وُلد …', 'als', '**Als** meine Tochter geboren wurde, war ich sehr glücklich.', 'عندما وُلدت ابنتي كنت سعيدًا جدًّا.'],
      ['früher, wenn …', 'في الماضي كلّما …', 'wenn', 'Früher, **wenn** Ramadan war, aßen wir mit der ganzen Familie.', 'في الماضي كلّما جاء رمضان كنّا نأكل مع العائلة كلّها.'],
      ['wenn ich fertig bin', 'عندما أنتهي', 'wenn', '**Wenn** ich mit der Ausbildung fertig bin, suche ich Arbeit.', 'عندما أنهي التدريب سأبحث عن عمل.'],
      ['sobald (B1/B2)', 'بمجرّد أن', 'wenn (sofort)', '**Sobald** ich Zeit habe, melde ich mich.', 'بمجرّد أن يكون عندي وقت سأتواصل معك.'],
      ['jedes Mal, als (falsch!)', 'خطأ شائع', 'wenn!', 'Jedes Mal, **wenn** ich kam, … (nicht: als)', 'مع jedes Mal نستخدم wenn.']
    ]
  },

  // [Regel, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['als', 'مرّة واحدة في الماضي', '**Als** ich die Prüfung bestand, war ich froh.', 'عندما نجحت في الامتحان كنت سعيدًا.', '1️⃣', 'Vergangenheit, einmal'],
    ['als', 'فترة في الماضي', '**Als** ich Student war, hatte ich wenig Geld.', 'عندما كنت طالبًا كان مالي قليلًا.', '📅', 'Vergangenheit, Phase'],
    ['wenn', 'تكرار في الماضي', '**Wenn** ich krank war, kam der Arzt.', 'كلّما مرضت كان يأتي الطبيب.', '🔁', 'Vergangenheit, oft'],
    ['wenn', 'الحاضر', '**Wenn** ich Hunger habe, esse ich.', 'عندما أجوع آكل.', '▶️', 'Gegenwart'],
    ['wenn', 'المستقبل', '**Wenn** ich in Rente bin, reise ich.', 'عندما أتقاعد سأسافر.', '🔮', 'Zukunft'],
    ['wann', 'متى (سؤال)', '**Wann** beginnt der Film?', 'متى يبدأ الفيلم؟', '❓', 'Frage']
  ],
  praepHinweis: 'سؤال مساعد: هل حدث في الماضي مرّة واحدة؟ ← als. في كل الحالات الأخرى ← wenn.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'wenn oder als?', ar: 'اختر wenn أو als', niveau: 'B1', items: [
      { s: '___ ich ein Kind war, hatte ich einen Hund.', o: ['Als', 'Wenn'], a: 0, w: 'Lebensphase, Vergangenheit ← als.' },
      { s: '___ ich Zeit habe, gehe ich ins Fitnessstudio.', o: ['Wenn', 'Als'], a: 0, w: 'Gegenwart ← wenn.' },
      { s: '___ ich gestern nach Hause kam, war niemand da.', o: ['Als', 'Wenn'], a: 0, w: 'einmal, gestern ← als.' },
      { s: 'Immer ___ ich Oma besuchte, gab sie mir Geld.', o: ['wenn', 'als'], a: 0, w: 'immer ← wenn.' },
      { s: '___ du morgen kommst, bring bitte Brot mit.', o: ['Wenn', 'Als'], a: 0, w: 'Zukunft ← wenn.' },
      { s: '___ meine Tochter geboren wurde, war ich in Kairo.', o: ['Als', 'Wenn'], a: 0, w: 'einmal ← als.' },
      { s: 'Jedes Mal, ___ es regnete, war die Straße nass.', o: ['wenn', 'als'], a: 0, w: 'jedes Mal ← wenn.' },
      { s: '___ ich 2022 nach Deutschland kam, konnte ich kein Deutsch.', o: ['Als', 'Wenn'], a: 0, w: 'einmal, 2022 ← als.' }
    ] },
    { id: 'u2', typ: 'sortieren', titel: 'Einmal oder mehrmals?', ar: 'مرّة واحدة أم أكثر؟', niveau: 'B1',
      gruppen: ['als', 'wenn'], items: [
      { s: '… ich letzten Sommer in Ägypten *war*, …', a: 0, w: 'einmal ← als.' },
      { s: '… ich jeden Sommer in Ägypten *war*, …', a: 1, w: 'jeden Sommer ← wenn.' },
      { s: '… ich nächstes Jahr fertig *bin*, …', a: 1, w: 'Zukunft ← wenn.' },
      { s: '… ich meinen Mann *kennenlernte*, …', a: 0, w: 'einmal ← als.' },
      { s: '… ich abends müde *bin*, …', a: 1, w: 'Gegenwart ← wenn.' },
      { s: '… wir 2019 *heirateten*, …', a: 0, w: 'einmal ← als.' },
      { s: '… früher Besuch *kam*, …', a: 1, w: 'oft ← wenn.' },
      { s: '… ich zur Schule *ging*, …', a: 0, w: 'Lebensphase ← als.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze wenn, als oder wann', ar: 'أكمل بـ wenn أو als أو wann', niveau: 'B1', items: [
      { s: '___ beginnt der Kurs? (Frage)', a: ['Wann'], w: 'Frage ← wann.' },
      { s: 'Ich rufe dich an, ___ ich angekommen bin.', a: ['wenn'], w: 'Zukunft ← wenn.' },
      { s: '___ ich 15 war, zogen wir nach Alexandria.', a: ['Als'], w: 'einmal ← als.' },
      { s: 'Weißt du, ___ der Bus kommt?', a: ['wann'], w: 'indirekte Frage ← wann.' },
      { s: 'Immer ___ ich Kopfschmerzen hatte, nahm ich eine Tablette.', a: ['wenn'], w: 'immer ← wenn.' },
      { s: '___ ich die Nachricht las, freute ich mich sehr.', a: ['Als'], w: 'einmal ← als.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'B1', items: [
      { w: ['Als', 'ich', 'Kind', 'war', 'wohnte', 'ich', 'in', 'Luxor'], p: '.', alt: [], ar: 'عندما كنت طفلًا كنت أسكن في الأقصر.', g: 'als … war, wohnte ich …' },
      { w: ['Wenn', 'ich', 'Zeit', 'habe', 'koche', 'ich'], p: '.', alt: [], ar: 'عندما يكون عندي وقت أطبخ.', g: 'Verb zuerst im Hauptsatz.' },
      { w: ['Ich', 'war', 'glücklich', 'als', 'ich', 'die', 'Prüfung', 'bestand'], p: '.', alt: [], ar: 'كنت سعيدًا عندما نجحت في الامتحان.', g: 'als-Satz hinten.' },
      { w: ['Immer', 'wenn', 'es', 'regnete', 'blieben', 'wir', 'zu', 'Hause'], p: '.', alt: [], ar: 'كلّما كانت تمطر كنّا نبقى في البيت.', g: 'immer wenn.' },
      { w: ['Ruf', 'mich', 'an', 'wenn', 'du', 'ankommst'], p: '!', alt: [], ar: 'اتّصل بي عندما تصل!', g: 'Zukunft ← wenn.' },
      { w: ['Als', 'ich', 'ankam', 'war', 'der', 'Zug', 'schon', 'weg'], p: '.', alt: [], ar: 'عندما وصلت كان القطار قد رحل.', g: 'einmal ← als.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Wenn ich gestern im Supermarkt war, traf ich meinen Lehrer.', f: 0, k: 'Als', w: 'einmal, gestern ← als.' },
      { s: 'Als ich morgen Zeit habe, besuche ich dich.', f: 0, k: 'Wenn', w: 'Zukunft ← wenn.' },
      { s: 'Immer als ich nach Hause kam, war meine Mutter in der Küche.', f: 1, k: 'wenn', w: 'immer ← wenn.' },
      { s: 'Ich weiß nicht, wenn der Film beginnt.', f: 3, k: 'wann', w: 'Frage ← wann.' },
      { s: 'Als ich jung war, spiele ich viel Fußball.', f: 4, k: 'spielte', w: 'Vergangenheit ← spielte.' },
      { s: 'Wenn ich klein war, hatte ich Angst vor Hunden.', f: 0, k: 'Als', w: 'Lebensphase ← als.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Erinnerungen an Ägypten', ar: 'ذكريات من مصر', niveau: 'B1', stimme: 'm',
      saetze: [
        '**Als** ich ein Kind war, wohnten wir in einem kleinen Dorf am Nil.',
        '**Immer wenn** Ramadan kam, gingen wir abends mit Laternen auf die Straße.',
        '**Wenn** meine Großmutter Besuch hatte, kochte sie für zwanzig Personen.',
        '**Als** ich zwölf war, zogen wir nach Kairo.',
        'Das war schwer für mich, denn **als** wir ankamen, kannte ich niemanden.',
        '**Als** ich 2021 nach Deutschland kam, war es Winter und sehr kalt.',
        'Heute, **wenn** ich an mein Dorf denke, werde ich ein bisschen traurig.',
        'Aber **wenn** ich im Sommer hinfliege, bin ich wieder glücklich.'
      ],
      fragen: [
        { s: 'Wo wohnte er als Kind?', o: ['in einem Dorf am Nil', 'in Kairo', 'am Meer'], a: 0, w: 'in einem kleinen Dorf am Nil.' },
        { s: 'Was machten sie immer im Ramadan?', o: ['mit Laternen auf die Straße gehen', 'ans Meer fahren', 'Fußball spielen'], a: 0, w: 'mit Laternen.' },
        { s: 'Wie alt war er, als die Familie nach Kairo zog?', o: ['zwölf', 'zehn', 'fünfzehn'], a: 0, w: 'zwölf.' },
        { s: 'Wie war das Wetter, als er nach Deutschland kam?', o: ['kalt, es war Winter', 'heiß', 'regnerisch, im Herbst'], a: 0, w: 'Winter und sehr kalt.' }
      ] },
    { id: 'h2', titel: 'Tipps für die Prüfung', ar: 'نصائح للامتحان', niveau: 'B1', stimme: 'w',
      saetze: [
        '**Als** ich letztes Jahr die B1-Prüfung gemacht habe, war ich sehr nervös.',
        'Deshalb gebe ich euch ein paar Tipps.',
        '**Wenn** ihr den Hörtext nicht sofort versteht, bleibt ruhig.',
        '**Wenn** ihr einen Brief schreibt, lest zuerst alle vier Punkte genau.',
        '**Als** ich meinen Brief geschrieben hatte, hatte ich noch zehn Minuten Zeit.',
        'Ich habe alles noch einmal gelesen, und **als** ich einen Fehler fand, habe ich ihn korrigiert.',
        '**Wenn** ihr beim Sprechen etwas nicht versteht, fragt einfach nach.',
        'Und **wenn** ihr die Prüfung bestanden habt, feiert ihr!'
      ],
      fragen: [
        { s: 'Wann hat sie die Prüfung gemacht?', o: ['letztes Jahr', 'letzten Monat', 'vor drei Jahren'], a: 0, w: 'letztes Jahr.' },
        { s: 'Was soll man beim Brief zuerst machen?', o: ['alle vier Punkte genau lesen', 'den Namen schreiben', 'schnell anfangen'], a: 0, w: 'alle vier Punkte genau lesen.' },
        { s: 'Wie viel Zeit hatte sie nach dem Brief noch?', o: ['zehn Minuten', 'eine halbe Stunde', 'keine Zeit'], a: 0, w: 'noch zehn Minuten.' },
        { s: 'Was soll man beim Sprechen machen, wenn man etwas nicht versteht?', o: ['nachfragen', 'schweigen', 'lachen'], a: 0, w: 'fragt einfach nach.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: '___ ich jung war, spielte ich Tennis.', o: ['Als', 'Wenn', 'Wann'], a: 0, w: 'Lebensphase ← als.' },
    { typ: 'mc', s: '___ ich Hunger habe, esse ich ein Brot.', o: ['Wenn', 'Als', 'Wann'], a: 0, w: 'Gegenwart ← wenn.' },
    { typ: 'mc', s: '___ kommst du nach Hause?', o: ['Wann', 'Wenn', 'Als'], a: 0, w: 'Frage ← wann.' },
    { typ: 'mc', s: 'Immer ___ ich krank war, kochte meine Mutter Suppe.', o: ['wenn', 'als', 'wann'], a: 0, w: 'immer ← wenn.' },
    { typ: 'mc', s: '___ wir gestern ankamen, regnete es.', o: ['Als', 'Wenn', 'Wann'], a: 0, w: 'einmal ← als.' },
    { typ: 'mc', s: '___ du nächste Woche Zeit hast, gehen wir essen.', o: ['Wenn', 'Als', 'Wann'], a: 0, w: 'Zukunft ← wenn.' },
    { typ: 'mc', s: 'Ich weiß nicht, ___ der Arzt kommt.', o: ['wann', 'wenn', 'als'], a: 0, w: 'Frage ← wann.' },
    { typ: 'mc', s: 'Jedes Mal, ___ ich ihn sah, lachte er.', o: ['wenn', 'als', 'wann'], a: 0, w: 'jedes Mal ← wenn.' },
    { typ: 'mc', s: '___ mein Sohn geboren wurde, war ich 25.', o: ['Als', 'Wenn', 'Wann'], a: 0, w: 'einmal ← als.' },
    { typ: 'mc', s: 'Wo steht das Verb im wenn-Satz?', o: ['am Ende', 'auf Position 2', 'am Anfang'], a: 0, w: 'am Ende.' },
    { typ: 'mc', s: 'Als ich nach Hause kam, ___ ich müde.', o: ['war', 'ich war', 'bin'], a: 0, w: 'Hauptsatz: Verb zuerst ← war ich.' },
    { typ: 'mc', s: '___ ich in Rente bin, ziehe ich ans Meer.', o: ['Wenn', 'Als', 'Wann'], a: 0, w: 'Zukunft ← wenn.' },
    { typ: 'luecke', s: '___ ich 2020 heiratete, war ich 28 Jahre alt.', a: ['Als'], w: 'einmal ← als.' },
    { typ: 'luecke', s: '___ es morgen schön ist, grillen wir.', a: ['Wenn'], w: 'Zukunft ← wenn.' },
    { typ: 'luecke', s: 'Früher, ___ ich Ferien hatte, besuchte ich meine Oma.', a: ['wenn'], w: 'oft ← wenn.' },
    { typ: 'luecke', s: '___ fährt der nächste Zug? (Frage)', a: ['Wann'], w: 'Frage ← wann.' },
    { typ: 'luecke', s: '___ ich das hörte, war ich überrascht.', a: ['Als'], w: 'einmal ← als.' },
    { typ: 'luecke', s: 'Ich gehe schlafen, ___ der Film zu Ende ist.', a: ['wenn'], w: 'Zukunft ← wenn.' },
    { typ: 'luecke', s: '___ ich Kind war, hatte ich Angst vor Katzen.', a: ['Als'], w: 'Lebensphase ← als.' },
    { typ: 'luecke', s: 'Immer ___ das Telefon klingelte, rannte er hin.', a: ['wenn'], w: 'immer ← wenn.' }
  ]
};
