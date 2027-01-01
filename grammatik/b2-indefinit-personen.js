/* Grammatiktrainer – Modul Indefinitpronomen für Personen (B2–C1)
   man (einen, einem), jemand / niemand (jemanden, jemandem), jeder, alle, einige, manche, mancher, wer (= jemand, ugs.) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-indefinit-personen'] = {
  id: 'b2-indefinit-personen', titel: 'Indefinitpronomen für Personen', ar: 'ضمائر غير محدّدة للأشخاص', niveau: 'B2–C1',
  intro: 'عندما نتحدّث عن أشخاص غير محدّدين نستخدم man وjemand وniemand وjeder وalle وeinige وmanche. أهمّ نقطتين: man في Akkusativ يصبح einen وفي Dativ einem، وjemand / niemand تأخذ -en في Akkusativ و-em في Dativ (في اللغة المكتوبة).',
  tabVerben: ['👤', 'أمثلة'],
  tabPraep: ['📋', 'الأشكال'],
  verbenTitel: 'Pronomen für Personen',
  verbenAr: 'ضمائر للأشخاص',
  verbenText: 'العمود الثالث يبيّن الحالة.',
  verbenSuche: 'Pronomen suchen … · ابحث عن ضمير',
  praepTitel: 'Bedeutungen',
  praepAr: 'المعاني',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى man وjemand وniemand. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'man – einen – einem', ar: 'man – einen – einem', svg: '',
      text: 'man = أيّ شخص، الناس عمومًا. الفعل معه مفرد. في Akkusativ: einen، وفي Dativ: einem. الضمير الانعكاسي: sich. لا نكرّر man بـ er.',
      bsp: [['In Deutschland **trennt** man den Müll.', 'في ألمانيا يفرز الناس القمامة.'],
            ['Das Wetter macht **einen** müde.', 'الطقس يجعل الإنسان متعبًا.'],
            ['So etwas kann **einem** jeden Tag passieren.', 'شيء كهذا قد يحدث لأيّ شخص كلّ يوم.']] },
    { titel: 'jemand und niemand', ar: 'jemand وniemand', svg: '',
      text: 'jemand = شخص ما، niemand = لا أحد. في الكتابة: Akkusativ jemanden / niemanden، Dativ jemandem / niemandem. في الكلام يُستخدم أيضًا الشكل بدون نهاية.',
      bsp: [['Hat **jemand** meinen Schlüssel gesehen?', 'هل رأى أحد مفتاحي؟'],
            ['Ich kenne hier **niemanden**.', 'لا أعرف أحدًا هنا.'],
            ['Hast du das **jemandem** erzählt?', 'هل حكيت ذلك لأحد؟']] },
    { titel: 'jeder und alle', ar: 'jeder وalle', svg: '',
      text: 'jeder (كلّ شخص) مفرد ويتصرّف مثل der: jeder، jeden، jedem. alle (الجميع) جمع: alle، allen.',
      bsp: [['**Jeder** muss seinen Ausweis zeigen.', 'يجب على كلّ شخص إظهار هويّته.'],
            ['Der Lehrer gibt **jedem** ein Blatt.', 'المعلّم يعطي كلّ واحد ورقة.'],
            ['**Alle** haben die Prüfung bestanden.', 'نجح الجميع في الامتحان.']] },
    { titel: 'einige, manche, viele, wenige', ar: 'einige وmanche وviele وwenige', svg: '',
      text: 'einige = بعض (عدد قليل)، manche = بعض (وليس الكلّ)، viele = كثيرون، wenige = قليلون. كلّها جمع.',
      bsp: [['**Einige** sind schon nach Hause gegangen.', 'بعضهم ذهب إلى البيت بالفعل.'],
            ['**Manche** mögen keinen Kaffee.', 'بعض الناس لا يحبّون القهوة.'],
            ['Nur **wenige** wissen das.', 'قليلون فقط يعرفون ذلك.']] },
    { titel: 'wer = jemand (ugs.)', ar: 'wer بمعنى jemand (عامّية)', svg: '',
      text: 'في الكلام اليومي نقول أحيانًا wer بدل jemand: Ist da wer? = Ist da jemand? وفي الكتابة نستخدم jemand.',
      bsp: [['Hat **wer** mein Handy gesehen? (ugs.)', 'هل رأى أحد هاتفي؟ (عامّية)'],
            ['Da hat **jemand** angerufen.', 'اتّصل أحدهم.']] }
  ],

  tabellen: [
    { titel: 'Formen', ar: 'الأشكال',
      kopf: ['Nominativ', 'Akkusativ', 'Dativ'],
      zeilen: [['man', 'einen', 'einem'], ['jemand', 'jemanden', 'jemandem'], ['niemand', 'niemanden', 'niemandem'], ['jeder', 'jeden', 'jedem'], ['alle', 'alle', 'allen'], ['einige / manche', 'einige / manche', 'einigen / manchen']] },
    { titel: 'Bedeutungen', ar: 'المعاني',
      kopf: ['Pronomen', 'Bedeutung', 'Beispiel'],
      zeilen: [['man', 'الناس / أيّ شخص', 'Hier darf man nicht rauchen.'], ['jemand', 'شخص ما', 'Jemand hat geklingelt.'], ['niemand', 'لا أحد', 'Niemand war zu Hause.'], ['jeder', 'كلّ شخص', 'Jeder kennt das.'], ['alle', 'الجميع', 'Alle sind da.'], ['einige', 'بعض', 'Einige fehlen heute.']] }
  ],

  // [Pronomen, Arabisch, Kasus, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['man', 'المرء / الناس', 'Nom.', 'Wie sagt **man** das auf Deutsch?', 'كيف يُقال هذا بالألمانية؟'],
      ['jemand', 'شخص ما', 'Nom.', '**Jemand** hat an der Tür geklopft.', 'طرق أحدهم الباب.'],
      ['niemand', 'لا أحد', 'Nom.', '**Niemand** hat mir geholfen.', 'لم يساعدني أحد.'],
      ['jeder', 'كلّ شخص', 'Nom.', '**Jeder** macht mal Fehler.', 'كلّ إنسان يخطئ أحيانًا.'],
      ['alle', 'الجميع', 'Nom.', '**Alle** freuen sich auf die Ferien.', 'الجميع يتطلّع إلى العطلة.'],
      ['viele', 'كثيرون', 'Nom.', '**Viele** arbeiten am Wochenende.', 'كثيرون يعملون في نهاية الأسبوع.']
    ],
    b2: [
      ['einen', 'المرء (Akk.)', 'Akk. von man', 'Lärm stört **einen** beim Lernen.', 'الضوضاء تزعج المرء أثناء المذاكرة.'],
      ['einem', 'للمرء (Dat.)', 'Dat. von man', 'Das tut **einem** gut.', 'هذا مفيد للإنسان.'],
      ['jemanden', 'شخصًا ما (Akk.)', 'Akk.', 'Kennst du **jemanden**, der Arabisch spricht?', 'هل تعرف أحدًا يتكلّم العربية؟'],
      ['niemandem', 'لأحد (Dat.)', 'Dat.', 'Ich habe es **niemandem** gesagt.', 'لم أقل ذلك لأحد.'],
      ['jedem', 'لكلّ شخص (Dat.)', 'Dat.', 'Das kann **jedem** passieren.', 'هذا قد يحدث لأيّ شخص.'],
      ['manche', 'بعض', 'Nom. Pl.', '**Manche** finden das Essen zu scharf.', 'بعض الناس يجدون الطعام حارًّا جدًّا.'],
      ['einige', 'بعض', 'Nom. Pl.', '**Einige** sind früher gegangen.', 'بعضهم ذهب مبكّرًا.'],
      ['allen', 'للجميع (Dat.)', 'Dat. Pl.', 'Ich danke **allen** für ihre Hilfe.', 'أشكر الجميع على مساعدتهم.']
    ]
  },

  // [Pronomen, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['man / einen / einem', 'الناس عمومًا', 'Das macht einen müde.', 'هذا يتعب الإنسان.', '👥', 'Verb im Singular'],
    ['jemand', 'شخص ما', 'Ich suche jemanden.', 'أبحث عن شخص ما.', '❓', 'Akk. -en, Dat. -em'],
    ['niemand', 'لا أحد', 'Ich sehe niemanden.', 'لا أرى أحدًا.', '🚫', 'keine zweite Negation'],
    ['jeder', 'كلّ واحد', 'Jeder hat eine Chance.', 'كلّ واحد لديه فرصة.', '☝️', 'Singular'],
    ['alle', 'الجميع', 'Alle sind eingeladen.', 'الجميع مدعوّون.', '🙌', 'Plural'],
    ['einige / manche', 'بعض', 'Manche kommen später.', 'بعضهم يأتي لاحقًا.', '🤏', 'Plural']
  ],
  praepHinweis: 'مع niemand لا نستخدم nicht: Niemand ist gekommen (وليس: Niemand ist nicht gekommen).',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welches Pronomen passt?', ar: 'أيّ ضمير يناسب؟', niveau: 'B2', items: [
      { s: 'Ist hier ___? Die Tür ist offen.', o: ['jemand', 'niemand', 'man'], a: 0, w: 'jemand = شخص ما.' },
      { s: 'Das Haus war leer, ___ war zu Hause.', o: ['niemand', 'jemand', 'jeder'], a: 0, w: 'niemand = لا أحد.' },
      { s: 'Im Kino darf ___ nicht telefonieren.', o: ['man', 'jemand', 'alle'], a: 0, w: 'allgemein ← man.' },
      { s: '___ Schüler bekommt ein Zeugnis.', o: ['Jeder', 'Alle', 'Manche'], a: 0, w: 'Singular ← jeder.' },
      { s: '___ Gäste sind schon da.', o: ['Alle', 'Jeder', 'Man'], a: 0, w: 'Plural ← alle.' },
      { s: 'Nicht alle mögen Sport, ___ lesen lieber.', o: ['manche', 'jeder', 'niemand'], a: 0, w: 'manche = بعضهم.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'man – einen – einem', ar: 'man – einen – einem', niveau: 'B2', items: [
      { s: 'Dieser Lärm macht ___ verrückt.', o: ['einen', 'man', 'einem'], a: 0, w: 'Akk. ← einen.' },
      { s: 'So ein Fehler kann ___ leicht passieren.', o: ['einem', 'einen', 'man'], a: 0, w: 'Dat. ← einem.' },
      { s: 'Wenn ___ müde ist, sollte man schlafen.', o: ['man', 'einen', 'einem'], a: 0, w: 'Nom. ← man.' },
      { s: 'Ein Spaziergang tut ___ gut.', o: ['einem', 'einen', 'man'], a: 0, w: 'gut tun + Dat.' },
      { s: 'Diese Nachricht freut ___.', o: ['einen', 'einem', 'man'], a: 0, w: 'Akk.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'jemand / niemand', ar: 'jemand / niemand', niveau: 'B2', items: [
      { s: 'Ich habe jemand___ gefragt. (Akk.)', a: ['en'], w: 'jemanden.' },
      { s: 'Sie hat niemand___ etwas gesagt. (Dat.)', a: ['em'], w: 'niemandem.' },
      { s: 'Ich suche jemand___, der mir hilft. (Akk.)', a: ['en'], w: 'jemanden.' },
      { s: 'Das Buch gehört niemand___. (Dat.)', a: ['em'], w: 'niemandem.' },
      { s: 'Er hat jed___ die Hand gegeben. (Dat.)', a: ['em'], w: 'jedem.' },
      { s: 'Ich danke all___ für die Geschenke. (Dat.)', a: ['en'], w: 'allen.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Ich', 'habe', 'es', 'niemandem', 'erzählt'], p: '.', alt: [], ar: 'لم أحكِ ذلك لأحد.', g: 'niemandem.' },
      { w: ['Kennst', 'du', 'jemanden', 'in', 'Berlin'], p: '?', alt: [], ar: 'هل تعرف أحدًا في برلين؟', g: 'jemanden.' },
      { w: ['Das', 'kann', 'jedem', 'passieren'], p: '.', alt: [], ar: 'هذا قد يحدث لأيّ شخص.', g: 'jedem.' },
      { w: ['In', 'Ägypten', 'trinkt', 'man', 'viel', 'Tee'], p: '.', alt: [], ar: 'في مصر يشرب الناس الشاي كثيرًا.', g: 'man + Singular.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Niemand hat nicht angerufen.', f: 2, k: '—', w: 'niemand ohne nicht.' },
      { s: 'Hier man darf nicht parken.', f: 1, k: 'darf', w: 'Verb an Position 2: Hier darf man …' },
      { s: 'In Deutschland trinken man viel Kaffee.', f: 2, k: 'trinkt', w: 'man + Singular.' },
      { s: 'Alle muss morgen pünktlich sein.', f: 1, k: 'müssen', w: 'alle + Plural.' },
      { s: 'Der Lärm stört man beim Schlafen.', f: 3, k: 'einen', w: 'Akk. von man ← einen.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Das Leben in Deutschland', ar: 'الحياة في ألمانيا', niveau: 'B2', stimme: 'm',
      saetze: [
        'In Deutschland muss **man** sich nach dem Umzug beim Bürgeramt anmelden.',
        'Am Anfang kennt **man** oft **niemanden**.',
        'Aber wenn **man** **jemanden** um Hilfe bittet, helfen die meisten gern.',
        '**Manche** Nachbarn sind zuerst zurückhaltend, aber **einige** werden später gute Freunde.',
        'Am Sonntag sind fast alle Geschäfte geschlossen, das überrascht **einen** am Anfang.'
      ],
      fragen: [
        { s: 'Was muss man nach dem Umzug machen?', o: ['sich beim Bürgeramt anmelden', 'eine Party feiern', 'ein Auto kaufen'], a: 0, w: 'beim Bürgeramt anmelden.' },
        { s: 'Wen kennt man am Anfang oft?', o: ['niemanden', 'alle Nachbarn', 'viele Kollegen'], a: 0, w: 'niemanden.' },
        { s: 'Wie sind manche Nachbarn zuerst?', o: ['zurückhaltend', 'sehr laut', 'unfreundlich'], a: 0, w: 'zurückhaltend.' },
        { s: 'Was überrascht am Anfang?', o: ['Am Sonntag sind die Geschäfte zu.', 'Das Wetter ist warm.', 'Alles ist billig.'], a: 0, w: 'Sonntag geschlossen.' }
      ] },
    { id: 'h2', titel: 'Die Klassenfahrt', ar: 'رحلة الفصل', niveau: 'B2', stimme: 'w',
      saetze: [
        'Morgen fahren **alle** Schüler der Klasse 9 nach Hamburg.',
        '**Jeder** muss einen Ausweis und etwas Geld mitbringen.',
        '**Einige** Eltern fahren als Begleiter mit.',
        'Ich habe **jedem** eine Liste mit den wichtigsten Regeln gegeben.',
        'Falls **jemand** krank ist, soll er bitte bis heute Abend anrufen.'
      ],
      fragen: [
        { s: 'Wohin fährt die Klasse?', o: ['nach Hamburg', 'nach Berlin', 'nach München'], a: 0, w: 'nach Hamburg.' },
        { s: 'Was muss jeder mitbringen?', o: ['einen Ausweis und Geld', 'ein Zelt', 'ein Fahrrad'], a: 0, w: 'Ausweis und Geld.' },
        { s: 'Wer fährt als Begleiter mit?', o: ['einige Eltern', 'alle Lehrer', 'niemand'], a: 0, w: 'einige Eltern.' },
        { s: 'Was soll man tun, wenn man krank ist?', o: ['bis heute Abend anrufen', 'trotzdem kommen', 'eine E-Mail schreiben'], a: 0, w: 'anrufen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Hat ___ meine Brille gesehen?', o: ['jemand', 'niemand', 'jeder'], a: 0, w: 'jemand.' },
    { typ: 'mc', s: 'Ich kenne hier ___.', o: ['niemanden', 'niemand nicht', 'keinen niemand'], a: 0, w: 'niemanden.' },
    { typ: 'mc', s: 'Das macht ___ glücklich.', o: ['einen', 'man', 'einem'], a: 0, w: 'Akk. von man.' },
    { typ: 'mc', s: 'Das kann ___ passieren.', o: ['jedem', 'jeden', 'jeder'], a: 0, w: 'Dat.' },
    { typ: 'mc', s: 'In der Bibliothek ___ man leise sein.', o: ['muss', 'müssen', 'musst'], a: 0, w: 'man + Singular.' },
    { typ: 'mc', s: '___ sind zur Hochzeit gekommen.', o: ['Alle', 'Jeder', 'Man'], a: 0, w: 'Plural.' },
    { typ: 'mc', s: 'Ich habe ___ meine Telefonnummer gegeben.', o: ['niemandem', 'niemand nicht', 'niemanden'], a: 0, w: 'Dat.' },
    { typ: 'mc', s: 'Ich suche ___, der Englisch kann.', o: ['jemanden', 'jemandem', 'niemand'], a: 0, w: 'Akk.' },
    { typ: 'mc', s: '___ Teilnehmer bekommt ein Zertifikat.', o: ['Jeder', 'Alle', 'Einige'], a: 0, w: 'Singular.' },
    { typ: 'mc', s: 'Ein Urlaub tut ___ gut.', o: ['einem', 'einen', 'man'], a: 0, w: 'Dat.' },
    { typ: 'mc', s: 'Nicht alle, aber ___ sind dagegen.', o: ['einige', 'jeder', 'niemand'], a: 0, w: 'einige.' },
    { typ: 'mc', s: 'Wie schreibt ___ dieses Wort?', o: ['man', 'jemand', 'einen'], a: 0, w: 'man.' },
    { typ: 'luecke', s: 'Kennst du jemand___ mit einem Auto? (Akk.)', a: ['en'], w: 'jemanden.' },
    { typ: 'luecke', s: 'Ich habe niemand___ geholfen. (Dat.)', a: ['em'], w: 'niemandem.' },
    { typ: 'luecke', s: 'Das Wetter macht ___ müde. (man, Akk.)', a: ['einen'], w: 'einen.' },
    { typ: 'luecke', s: 'Das schadet ___ nicht. (man, Dat.)', a: ['einem'], w: 'einem.' },
    { typ: 'luecke', s: 'Der Chef hat jed___ gratuliert. (Dat.)', a: ['em'], w: 'jedem.' },
    { typ: 'luecke', s: '___ war zu Hause, das Haus war leer.', a: ['Niemand', 'niemand'], w: 'niemand.' },
    { typ: 'luecke', s: 'Ich danke all___ herzlich. (Dat.)', a: ['en'], w: 'allen.' },
    { typ: 'luecke', s: 'Hier darf ___ nicht rauchen.', a: ['man'], w: 'man.' }
  ]
};
