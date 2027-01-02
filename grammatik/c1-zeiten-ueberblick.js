/* Grammatiktrainer – Modul Überblick über die Zeiten (C1)
   Präsens (auch Zukunft / historisches Präsens), Präteritum (Schriftsprache, Erzählung), Perfekt (gesprochen), Plusquamperfekt (Vorzeitigkeit),
   Futur I (Absicht, Vermutung), Futur II (Vermutung über Vergangenes, abgeschlossen in der Zukunft); Zeitenfolge mit nachdem / als / bevor */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['c1-zeiten-ueberblick'] = {
  id: 'c1-zeiten-ueberblick', titel: 'Überblick über die Zeiten', ar: 'نظرة عامّة على الأزمنة', niveau: 'C1',
  intro: 'في الألمانية ستّة أزمنة: Präsens وPräteritum وPerfekt وPlusquamperfekt وFutur I وFutur II. في مستوى C1 لا يكفي أن تعرف الصيغة، بل يجب أن تعرف متى تستخدم كل زمن: Perfekt في الكلام، Präteritum في الكتابة والقصص، Plusquamperfekt لما حدث قبل حدث آخر في الماضي، وFutur للنيّة والتخمين.',
  tabVerben: ['⏳', 'الأفعال'],
  tabPraep: ['🕰️', 'الاستخدام'],
  verbenTitel: 'Wichtige Verben in allen Zeiten',
  verbenAr: 'أفعال مهمّة في كل الأزمنة',
  verbenText: 'العمود الثالث: Präteritum – Perfekt.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Welche Zeit wofür?',
  praepAr: 'أيّ زمن لأيّ غرض؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى الأزمنة: ماذا حدث أوّلًا؟ وماذا سيحدث؟ ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Präsens', ar: 'المضارع', svg: '',
      text: 'Präsens للحاضر وللعادات، وأيضًا للمستقبل مع كلمة زمن (morgen، nächste Woche). وفي الصحف والتاريخ يُستخدم أحيانًا للماضي لجعل الحدث حيًّا (historisches Präsens).',
      bsp: [['Ich **fahre** morgen nach Berlin.', 'سأسافر غدًا إلى برلين.'],
            ['1989 **fällt** die Berliner Mauer.', 'في عام 1989 سقط جدار برلين.']] },
    { titel: 'Perfekt und Präteritum', ar: 'Perfekt وPräteritum', svg: '',
      text: 'المعنى واحد تقريبًا: حدث في الماضي. Perfekt أكثر في الكلام والرسائل الشخصية، وPräteritum في الكتابة الرسمية والقصص والأخبار. مع sein وhaben وأفعال الكيفية نستخدم Präteritum حتى في الكلام: ich war، ich hatte، ich musste.',
      bsp: [['Gestern **habe** ich lange **gearbeitet**. (gesprochen)', 'أمس عملت طويلًا.'],
            ['Der Minister **besuchte** gestern die Klinik. (Zeitung)', 'زار الوزير العيادة أمس.'],
            ['Ich **war** müde, deshalb **musste** ich schlafen.', 'كنت متعبًا، لذلك اضطررت إلى النوم.']] },
    { titel: 'Plusquamperfekt', ar: 'الماضي التام', svg: '',
      text: 'Plusquamperfekt = hatte / war + Partizip II. يعبّر عن حدث وقع قبل حدث آخر في الماضي. يأتي كثيرًا مع nachdem: الجملة مع nachdem في Plusquamperfekt، والجملة الرئيسية في Präteritum.',
      bsp: [['**Nachdem** er gegessen **hatte**, **ging** er spazieren.', 'بعد أن أكل، خرج للتمشية.'],
            ['Als wir ankamen, **war** der Zug schon **abgefahren**.', 'عندما وصلنا كان القطار قد غادر.']] },
    { titel: 'Futur I', ar: 'المستقبل الأوّل', svg: '',
      text: 'Futur I = werden + Infinitiv. يُستخدم للنيّة والوعد والتوقّع، وللتخمين عن الحاضر (غالبًا مع wohl). إذا كان المستقبل واضحًا من السياق نستخدم Präsens في الغالب.',
      bsp: [['Ich **werde** dir morgen **helfen**. (Versprechen)', 'سأساعدك غدًا.'],
            ['Er ist nicht da. Er **wird** wohl krank **sein**. (Vermutung)', 'هو غير موجود. على الأغلب هو مريض.']] },
    { titel: 'Futur II', ar: 'المستقبل الثاني', svg: '',
      text: 'Futur II = werden + Partizip II + haben / sein. له معنيان: (1) حدث سيكون قد انتهى في وقت في المستقبل. (2) تخمين عن الماضي (غالبًا مع wohl).',
      bsp: [['Bis Freitag **werde** ich den Bericht **geschrieben haben**.', 'بحلول الجمعة سأكون قد كتبت التقرير.'],
            ['Sie **wird** den Bus wohl **verpasst haben**.', 'على الأغلب فاتها الأتوبيس.']] }
  ],

  tabellen: [
    { titel: 'Die sechs Zeiten (Verb: fahren)', ar: 'الأزمنة الستّة (الفعل fahren)',
      kopf: ['Zeit', 'Form', 'Beispiel'],
      zeilen: [['Präsens', 'Verb konjugiert', 'Ich fahre.'], ['Präteritum', 'Präteritumform', 'Ich fuhr.'], ['Perfekt', 'haben / sein + Partizip II', 'Ich bin gefahren.'], ['Plusquamperfekt', 'hatte / war + Partizip II', 'Ich war gefahren.'], ['Futur I', 'werden + Infinitiv', 'Ich werde fahren.'], ['Futur II', 'werden + Partizip II + haben / sein', 'Ich werde gefahren sein.']] },
    { titel: 'Zeitenfolge mit Konnektoren', ar: 'تتابع الأزمنة مع أدوات الربط',
      kopf: ['Konnektor', 'Nebensatz', 'Hauptsatz'],
      zeilen: [['nachdem (Vergangenheit)', 'Plusquamperfekt', 'Präteritum'], ['nachdem (Gegenwart)', 'Perfekt', 'Präsens'], ['als', 'Präteritum', 'Präteritum / Plusquamperfekt'], ['bevor', 'Präteritum', 'Präteritum'], ['sobald (Zukunft)', 'Perfekt', 'Präsens / Futur I'], ['seitdem', 'Präsens / Präteritum', 'gleiche Zeit']] }
  ],

  // [Verb, Arabisch, Präteritum – Perfekt, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['sein', 'يكون', 'war – ist gewesen', 'Früher **war** das Viertel ruhiger.', 'في الماضي كان الحيّ أهدأ.'],
      ['haben', 'يملك', 'hatte – hat gehabt', 'Wir **hatten** damals kein Auto.', 'لم تكن عندنا سيارة وقتها.'],
      ['gehen', 'يذهب', 'ging – ist gegangen', 'Sie **ist** früh nach Hause **gegangen**.', 'ذهبت إلى البيت مبكّرًا.'],
      ['kommen', 'يأتي', 'kam – ist gekommen', 'Der Arzt **kam** sofort.', 'جاء الطبيب فورًا.'],
      ['sehen', 'يرى', 'sah – hat gesehen', 'Ich **habe** den Film schon **gesehen**.', 'شاهدت الفيلم بالفعل.'],
      ['bleiben', 'يبقى', 'blieb – ist geblieben', 'Wir **sind** zu Hause **geblieben**.', 'بقينا في البيت.']
    ],
    b2: [
      ['beginnen', 'يبدأ', 'begann – hat begonnen', 'Die Konferenz **begann** pünktlich.', 'بدأ المؤتمر في موعده.'],
      ['entscheiden', 'يقرّر', 'entschied – hat entschieden', 'Das Gericht **entschied** gegen den Kläger.', 'حكمت المحكمة ضدّ المدّعي.'],
      ['geschehen', 'يحدث', 'geschah – ist geschehen', 'Der Unfall **geschah** gegen Mitternacht.', 'وقع الحادث حوالي منتصف الليل.'],
      ['verlieren', 'يخسر', 'verlor – hat verloren', 'Die Firma **hatte** viel Geld **verloren**.', 'كانت الشركة قد خسرت مالًا كثيرًا.'],
      ['steigen', 'يرتفع', 'stieg – ist gestiegen', 'Die Preise **sind** stark **gestiegen**.', 'ارتفعت الأسعار كثيرًا.'],
      ['wachsen', 'ينمو', 'wuchs – ist gewachsen', 'Die Stadt **wuchs** schnell.', 'نمت المدينة بسرعة.'],
      ['gelingen', 'ينجح', 'gelang – ist gelungen', 'Es **ist** ihr **gelungen**, die Prüfung zu bestehen.', 'نجحت في اجتياز الامتحان.'],
      ['vergehen', 'يمضي', 'verging – ist vergangen', 'Seitdem **sind** zehn Jahre **vergangen**.', 'مضت منذ ذلك الحين عشر سنوات.']
    ]
  },

  // [Zeit, Arabisch, Beispiel, Beispiel AR, Symbol, Gebrauch]
  praep: [
    ['Präsens', 'المضارع', 'Wir fliegen im Mai.', 'سنسافر بالطائرة في مايو.', '▶️', 'jetzt / Gewohnheit / Zukunft mit Zeitangabe'],
    ['Perfekt', 'الماضي (في الكلام)', 'Ich habe ihn gestern getroffen.', 'قابلته أمس.', '💬', 'Vergangenheit, gesprochen'],
    ['Präteritum', 'الماضي (في الكتابة)', 'Er öffnete langsam die Tür.', 'فتح الباب ببطء.', '📰', 'Vergangenheit, geschrieben'],
    ['Plusquamperfekt', 'الماضي التام', 'Sie hatte schon gegessen.', 'كانت قد أكلت بالفعل.', '⏮️', 'vor einem anderen Ereignis'],
    ['Futur I', 'المستقبل', 'Das wird schon klappen.', 'سينجح الأمر بالتأكيد.', '🔮', 'Absicht / Vermutung'],
    ['Futur II', 'المستقبل التام', 'Bis dahin werde ich fertig geworden sein.', 'حتى ذلك الوقت سأكون قد انتهيت.', '🏁', 'abgeschlossen in der Zukunft / Vermutung']
  ],
  praepHinweis: 'خطأ شائع: استخدام Plusquamperfekt بدل Perfekt أو Präteritum عندما لا يوجد حدثان. Plusquamperfekt يحتاج دائمًا إلى حدث ثانٍ في الماضي بعده.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Zeit passt?', ar: 'أيّ زمن مناسب؟', niveau: 'C1', items: [
      { s: 'Nachdem er die Prüfung ___, feierte er mit Freunden.', o: ['bestanden hatte', 'bestanden hat', 'besteht'], a: 0, w: 'nachdem + Plusquamperfekt, Hauptsatz Präteritum.' },
      { s: 'Als wir ankamen, ___ der Film schon begonnen.', o: ['hatte', 'hat', 'wird'], a: 0, w: 'vorher: Plusquamperfekt.' },
      { s: 'Bis nächsten Montag ___ ich die Arbeit abgegeben haben.', o: ['werde', 'habe', 'hatte'], a: 0, w: 'Futur II.' },
      { s: 'Sobald ich ___ habe, rufe ich dich an.', o: ['gegessen', 'essen', 'gegessen hatte'], a: 0, w: 'sobald + Perfekt, Hauptsatz Präsens.' },
      { s: 'In der Zeitung: Der Präsident ___ gestern nach Paris.', o: ['reiste', 'ist gereist gewesen', 'wird reisen'], a: 0, w: 'Zeitung: Präteritum.' },
      { s: 'Er ist nicht gekommen. Er ___ wohl krank sein.', o: ['wird', 'hat', 'war'], a: 0, w: 'Vermutung: Futur I mit wohl.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Was bedeutet der Satz?', ar: 'ماذا تعني الجملة؟', niveau: 'C1', items: [
      { s: 'Sie wird das Paket wohl schon abgeholt haben.', o: ['Ich vermute, dass sie es abgeholt hat.', 'Sie holt es morgen ab.', 'Sie will es abholen.'], a: 0, w: 'Futur II als Vermutung.' },
      { s: 'Ich werde dich anrufen.', o: ['Ich verspreche, dich anzurufen.', 'Ich habe dich angerufen.', 'Vielleicht rufst du an.'], a: 0, w: 'Futur I: Versprechen.' },
      { s: 'Der Zug war schon abgefahren.', o: ['Er fuhr vor einem anderen Ereignis ab.', 'Er fährt gleich ab.', 'Er fährt nicht ab.'], a: 0, w: 'Plusquamperfekt: vorher.' },
      { s: '1969 landet der erste Mensch auf dem Mond.', o: ['historisches Präsens: Vergangenheit', 'Zukunft', 'Gegenwart'], a: 0, w: 'Jahreszahl der Vergangenheit.' },
      { s: 'Um 18 Uhr werden wir angekommen sein.', o: ['Die Ankunft ist um 18 Uhr abgeschlossen.', 'Wir sind schon angekommen.', 'Wir kommen vielleicht nie an.'], a: 0, w: 'Futur II: abgeschlossen in der Zukunft.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze hatte oder war', ar: 'أكمل بـ hatte أو war', niveau: 'C1', items: [
      { s: 'Als ich kam, ___ er schon gegangen.', a: ['war'], w: 'gehen → sein.' },
      { s: 'Nachdem sie gekocht ___, aßen wir.', a: ['hatte'], w: 'kochen → haben.' },
      { s: 'Er ___ die Tür vergessen abzuschließen.', a: ['hatte'], w: 'vergessen → haben.' },
      { s: 'Nachdem das Flugzeug gelandet ___, stiegen alle aus.', a: ['war'], w: 'landen → sein.' },
      { s: 'Wir ___ die Wohnung schon gekündigt.', a: ['hatten'], w: 'wir hatten.' },
      { s: 'Die Kinder ___ schon eingeschlafen.', a: ['waren'], w: 'einschlafen → sein, Plural.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'C1', items: [
      { w: ['Nachdem', 'er', 'gegessen', 'hatte,', 'ging', 'er', 'schlafen'], p: '.', alt: [], ar: 'بعد أن أكل، ذهب لينام.', g: 'Plusquamperfekt + Präteritum.' },
      { w: ['Bis', 'Juni', 'werde', 'ich', 'das', 'Buch', 'gelesen', 'haben'], p: '.', alt: [], ar: 'بحلول يونيو سأكون قد قرأت الكتاب.', g: 'Futur II.' },
      { w: ['Sie', 'wird', 'wohl', 'im', 'Stau', 'stehen'], p: '.', alt: [], ar: 'على الأغلب هي واقفة في الزحام.', g: 'Futur I als Vermutung.' },
      { w: ['Als', 'wir', 'ankamen,', 'war', 'der', 'Zug', 'abgefahren'], p: '.', alt: [], ar: 'عندما وصلنا كان القطار قد غادر.', g: 'Plusquamperfekt.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'أين الخطأ؟', niveau: 'C1', items: [
      { s: 'Nachdem er gegessen hat, ging er spazieren.', f: 3, k: 'hatte,', w: 'nachdem + Plusquamperfekt, wenn der Hauptsatz im Präteritum steht.' },
      { s: 'Gestern hatte ich einen Film gesehen.', f: 1, k: 'habe', w: 'kein zweites Ereignis: Perfekt.' },
      { s: 'Als ich kam, hatte er schon gegangen.', f: 3, k: 'war', w: 'gehen → war gegangen.' },
      { s: 'Bis morgen werde ich fertig gewesen.', f: 5, k: 'sein.', w: 'richtig: Bis morgen werde ich fertig sein.' },
      { s: 'Er wird wohl den Termin vergessen hat.', f: 6, k: 'haben.', w: 'Futur II: vergessen haben.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Ein schwieriger Tag', ar: 'يوم صعب', niveau: 'C1', stimme: 'w',
      saetze: [
        'Gestern bin ich zu spät zur Arbeit gekommen, weil mein Wecker nicht geklingelt hatte.',
        'Als ich im Büro ankam, hatte die Besprechung schon angefangen.',
        'Nachdem die Besprechung zu Ende gegangen war, musste ich sofort einen Bericht schreiben.',
        'Morgen werde ich früher aufstehen, das habe ich mir fest vorgenommen.',
        'Bis Freitag werde ich hoffentlich alle Aufgaben erledigt haben.'
      ],
      fragen: [
        { s: 'Warum kam die Frau zu spät?', o: ['Der Wecker hatte nicht geklingelt.', 'Der Bus war zu spät.', 'Sie war krank.'], a: 0, w: 'Wecker.' },
        { s: 'Was war passiert, als sie ankam?', o: ['Die Besprechung hatte begonnen.', 'Alle waren nach Hause gegangen.', 'Der Chef war krank.'], a: 0, w: 'hatte schon angefangen.' },
        { s: 'Was tat sie nach der Besprechung?', o: ['Sie schrieb einen Bericht.', 'Sie ging nach Hause.', 'Sie rief ihren Mann an.'], a: 0, w: 'Bericht.' },
        { s: 'Was will sie bis Freitag geschafft haben?', o: ['alle Aufgaben', 'einen Urlaub', 'eine neue Stelle'], a: 0, w: 'Futur II: erledigt haben.' }
      ] },
    { id: 'h2', titel: 'Aus der Geschichte einer Stadt', ar: 'من تاريخ مدينة', niveau: 'C1', stimme: 'm',
      saetze: [
        'Die Stadt wurde im 12. Jahrhundert gegründet und wuchs schnell zu einem wichtigen Handelsort.',
        'Nachdem ein großer Brand 1842 fast die ganze Altstadt zerstört hatte, baute man sie neu auf.',
        'Im 20. Jahrhundert kamen viele Menschen aus dem Ausland, um in den Fabriken zu arbeiten.',
        'Heute leben hier Menschen aus mehr als hundert Ländern.',
        'Bis 2030 wird die Stadt voraussichtlich ein neues Kulturzentrum gebaut haben.'
      ],
      fragen: [
        { s: 'Wann wurde die Stadt gegründet?', o: ['im 12. Jahrhundert', '1842', 'im 20. Jahrhundert'], a: 0, w: '12. Jahrhundert.' },
        { s: 'Was geschah nach dem Brand?', o: ['Man baute die Altstadt neu auf.', 'Alle verließen die Stadt.', 'Man baute Fabriken.'], a: 0, w: 'neu aufgebaut.' },
        { s: 'Warum kamen im 20. Jahrhundert viele Menschen?', o: ['um in den Fabriken zu arbeiten', 'um zu studieren', 'wegen des Brandes'], a: 0, w: 'Fabriken.' },
        { s: 'Was wird bis 2030 wahrscheinlich fertig sein?', o: ['ein Kulturzentrum', 'ein Flughafen', 'eine neue Altstadt'], a: 0, w: 'Futur II.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Nachdem sie angekommen ___, rief sie an.', o: ['war', 'hatte', 'ist'], a: 0, w: 'Plusquamperfekt mit sein.' },
    { typ: 'mc', s: 'Präteritum von „geschehen“:', o: ['geschah', 'geschehte', 'geschieht'], a: 0, w: 'geschah.' },
    { typ: 'mc', s: 'Perfekt von „steigen“: Die Preise ___ gestiegen.', o: ['sind', 'haben', 'werden'], a: 0, w: 'sein.' },
    { typ: 'mc', s: 'Als ich ihn anrief, ___ er schon eingeschlafen.', o: ['war', 'hatte', 'ist'], a: 0, w: 'war eingeschlafen.' },
    { typ: 'mc', s: 'Futur II: Ich ___ es bis morgen geschafft haben.', o: ['werde', 'würde', 'wurde'], a: 0, w: 'werde.' },
    { typ: 'mc', s: 'Im gesprochenen Deutsch sagt man meistens:', o: ['Ich habe gestern gekocht.', 'Ich kochte gestern.', 'Ich hatte gestern gekocht.'], a: 0, w: 'Perfekt.' },
    { typ: 'mc', s: 'Auch im Gespräch meist Präteritum:', o: ['Ich war krank.', 'Ich bin krank gewesen.', 'Ich werde krank sein.'], a: 0, w: 'sein: Präteritum.' },
    { typ: 'mc', s: 'Sobald ich ___ habe, komme ich.', o: ['geduscht', 'dusche', 'geduscht hatte'], a: 0, w: 'Perfekt.' },
    { typ: 'mc', s: 'Vermutung über jetzt: Sie ___ wohl noch im Büro sein.', o: ['wird', 'hat', 'wurde'], a: 0, w: 'Futur I.' },
    { typ: 'mc', s: 'Präteritum von „gelingen“: Es ___ ihm.', o: ['gelang', 'gelingte', 'gelungen'], a: 0, w: 'gelang.' },
    { typ: 'mc', s: 'Welcher Satz hat Plusquamperfekt?', o: ['Er hatte alles vorbereitet.', 'Er hat alles vorbereitet.', 'Er bereitete alles vor.'], a: 0, w: 'hatte + Partizip II.' },
    { typ: 'mc', s: 'Bevor er ging, ___ er sich.', o: ['verabschiedete', 'verabschiedet hatte', 'wird verabschieden'], a: 0, w: 'bevor: gleiche Zeit, Präteritum.' },
    { typ: 'luecke', s: 'Präteritum: Die Konferenz ___ um 9 Uhr. (beginnen)', a: ['begann'], w: 'begann.' },
    { typ: 'luecke', s: 'Perfekt: Seitdem ___ viele Jahre vergangen.', a: ['sind'], w: 'vergehen → sein.' },
    { typ: 'luecke', s: 'Plusquamperfekt: Er ___ das Geld verloren.', a: ['hatte'], w: 'hatte.' },
    { typ: 'luecke', s: 'Futur I: Ich ___ dir morgen helfen.', a: ['werde'], w: 'werde.' },
    { typ: 'luecke', s: 'Futur II: Bis Mai werden wir umgezogen ___.', a: ['sein'], w: 'umziehen → sein.' },
    { typ: 'luecke', s: 'Präteritum: Das Gericht ___ gegen ihn. (entscheiden)', a: ['entschied'], w: 'entschied.' },
    { typ: 'luecke', s: 'Präteritum: Die Stadt ___ schnell. (wachsen)', a: ['wuchs'], w: 'wuchs.' },
    { typ: 'luecke', s: 'Nachdem wir gegessen ___, gingen wir spazieren.', a: ['hatten'], w: 'hatten.' }
  ]
};
