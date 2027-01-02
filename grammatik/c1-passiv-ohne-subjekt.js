/* Grammatiktrainer – Modul Passivsätze ohne Subjekt (C1)
   unpersönliches Passiv (Vorgangspassiv ohne Akkusativobjekt): Es wird getanzt. / Hier wird nicht geraucht. / Dem Mann wurde geholfen.
   „es“ nur auf Position 1, fällt weg, wenn etwas anderes vorne steht; Verb immer 3. Person Singular; Dativ-/Präpositionalobjekt bleibt;
   Gebrauch: Aufforderung (Jetzt wird geschlafen!), allgemeine Tätigkeit, Modalverb (Hier darf nicht geparkt werden.) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['c1-passiv-ohne-subjekt'] = {
  id: 'c1-passiv-ohne-subjekt', titel: 'Passivsätze ohne Subjekt', ar: 'جمل المبني للمجهول بدون فاعل', niveau: 'C1',
  intro: 'في الألمانية يمكن بناء المبني للمجهول من أفعال ليس لها مفعول في Akkusativ: tanzen، arbeiten، helfen، lachen. عندئذٍ لا يوجد فاعل في الجملة، والفعل werden يكون دائمًا في المفرد الغائب: Am Samstag wird getanzt. إذا لم يوجد شيء في الموضع الأوّل نضع es: Es wird getanzt. ويُستخدم هذا النوع كثيرًا في الإعلانات والقواعد والأوامر.',
  tabVerben: ['🚫', 'الأفعال'],
  tabPraep: ['📍', 'الموضع'],
  verbenTitel: 'Verben im unpersönlichen Passiv',
  verbenAr: 'أفعال في المبني للمجهول غير الشخصي',
  verbenText: 'العمود الثالث: التركيب.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Wann steht „es“?',
  praepAr: 'متى نضع es؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى الجمل التي لا فاعل فيها. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Die Form', ar: 'التركيب', svg: '',
      text: 'werden (دائمًا المفرد الغائب: wird / wurde / ist … worden) + Partizip II. لا يوجد فاعل، ولذلك لا يتغيّر الفعل حتى لو كان المعنى عن أشخاص كثيرين.',
      bsp: [['Am Wochenende **wird** viel **gefeiert**.', 'في نهاية الأسبوع يكثر الاحتفال.'],
            ['Gestern **wurde** bis Mitternacht **gearbeitet**.', 'أمس استمرّ العمل حتى منتصف الليل.']] },
    { titel: 'es auf Position 1', ar: 'es في الموضع الأوّل', svg: '',
      text: 'es هنا مجرّد كلمة لملء الموضع الأوّل. إذا وضعنا كلمة أخرى في البداية (ظرف، مفعول، حرف جرّ …) يختفي es. وفي الجملة الفرعية لا يوجد es أبدًا.',
      bsp: [['**Es** wird hier nicht geraucht.', 'التدخين هنا ممنوع.'],
            ['Hier wird nicht geraucht.', 'هنا لا يُدخَّن.'],
            ['Ich weiß, dass hier nicht geraucht wird.', 'أعرف أنّه لا يُدخَّن هنا.']] },
    { titel: 'Dativ bleibt Dativ', ar: 'Dativ يبقى Dativ', svg: '',
      text: 'مع أفعال Dativ مثل helfen وdanken وgratulieren وfolgen وwidersprechen يبقى المفعول في Dativ، ولا يصبح فاعلًا. خطأ: Der Mann wurde geholfen. صحيح: Dem Mann wurde geholfen.',
      bsp: [['**Dem** Patienten **wurde** sofort **geholfen**.', 'سوعد المريض فورًا.'],
            ['**Ihr** wird zum Geburtstag **gratuliert**.', 'تُهنَّأ بعيد ميلادها.']] },
    { titel: 'Mit Präpositionalobjekt', ar: 'مع مفعول بحرف جرّ', svg: '',
      text: 'أفعال مع حرف جرّ (warten auf، sprechen über، sich kümmern um) تعمل مثلها: حرف الجرّ يبقى، ولا يوجد فاعل.',
      bsp: [['Über das Thema **wird** viel **diskutiert**.', 'يكثر النقاش حول هذا الموضوع.'],
            ['Auf die Ergebnisse **wird** noch **gewartet**.', 'ما زال الانتظار مستمرًّا للنتائج.']] },
    { titel: 'Gebrauch: Regeln und Aufforderungen', ar: 'الاستخدام: القواعد والأوامر', svg: '',
      text: 'يُستخدم في اللافتات والقواعد (Hier wird nicht geparkt.) ومع أفعال الكيفية (Hier darf nicht gegessen werden.)، وكأمر قويّ في الكلام: Jetzt wird geschlafen! = نَم الآن!',
      bsp: [['Im Museum **darf** nicht **fotografiert werden**.', 'لا يُسمح بالتصوير في المتحف.'],
            ['Jetzt **wird** nicht mehr **diskutiert**!', 'كفى نقاشًا الآن!']] }
  ],

  tabellen: [
    { titel: 'Alle Zeiten (Verb: arbeiten)', ar: 'كل الأزمنة (الفعل arbeiten)',
      kopf: ['Zeit', 'mit es', 'ohne es'],
      zeilen: [['Präsens', 'Es wird gearbeitet.', 'Heute wird gearbeitet.'], ['Präteritum', 'Es wurde gearbeitet.', 'Gestern wurde gearbeitet.'], ['Perfekt', 'Es ist gearbeitet worden.', 'Hier ist viel gearbeitet worden.'], ['Plusquamperfekt', 'Es war gearbeitet worden.', 'Vorher war gearbeitet worden.'], ['mit Modalverb', 'Es muss gearbeitet werden.', 'Heute muss gearbeitet werden.']] },
    { titel: 'Aktiv → Passiv ohne Subjekt', ar: 'من المبني للمعلوم إلى المجهول بدون فاعل',
      kopf: ['Aktiv', 'Passiv'],
      zeilen: [['Man tanzt im Saal.', 'Im Saal wird getanzt.'], ['Man hilft dem Kind.', 'Dem Kind wird geholfen.'], ['Man spricht über Politik.', 'Über Politik wird gesprochen.'], ['Man raucht hier nicht.', 'Hier wird nicht geraucht.'], ['Man dankt den Helfern.', 'Den Helfern wird gedankt.'], ['Man muss sofort handeln.', 'Es muss sofort gehandelt werden.']] }
  ],

  // [Verb, Arabisch, Struktur, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['tanzen', 'يرقص', 'es wird getanzt', 'Auf der Hochzeit **wurde** viel **getanzt**.', 'في الفرح رقص الناس كثيرًا.'],
      ['arbeiten', 'يعمل', 'es wird gearbeitet', 'Am Sonntag **wird** nicht **gearbeitet**.', 'يوم الأحد لا يُعمل.'],
      ['rauchen', 'يدخّن', 'es wird geraucht', 'Hier **wird** nicht **geraucht**.', 'هنا لا يُدخَّن.'],
      ['lachen', 'يضحك', 'es wird gelacht', 'In der Klasse **wird** oft **gelacht**.', 'في الفصل يضحك الجميع كثيرًا.'],
      ['helfen', 'يساعد', 'jemandem wird geholfen', 'Den Touristen **wurde geholfen**.', 'سوعد السيّاح.'],
      ['feiern', 'يحتفل', 'es wird gefeiert', 'Heute Abend **wird gefeiert**!', 'الليلة سنحتفل!']
    ],
    b2: [
      ['danken', 'يشكر', 'jemandem wird gedankt', 'Allen Helfern **wird** herzlich **gedankt**.', 'كل المساعدين يُشكرون بحرارة.'],
      ['gratulieren', 'يهنّئ', 'jemandem wird gratuliert', 'Dem Sieger **wurde gratuliert**.', 'هُنّئ الفائز.'],
      ['widersprechen', 'يعترض على', 'jemandem wird widersprochen', 'Dem Minister **wurde** heftig **widersprochen**.', 'اعتُرض على الوزير بشدّة.'],
      ['diskutieren über', 'يناقش', 'über etwas wird diskutiert', 'Über die Reform **wird** seit Monaten **diskutiert**.', 'النقاش حول الإصلاح مستمرّ منذ شهور.'],
      ['warten auf', 'ينتظر', 'auf etwas wird gewartet', 'Auf die Antwort **wird** noch **gewartet**.', 'ما زالوا ينتظرون الردّ.'],
      ['sprechen über', 'يتحدّث عن', 'über etwas wird gesprochen', 'In der Familie **wird** offen über Probleme **gesprochen**.', 'في الأسرة يُتحدَّث عن المشكلات بصراحة.'],
      ['handeln', 'يتصرّف', 'es muss gehandelt werden', 'Jetzt **muss** schnell **gehandelt werden**.', 'يجب التصرّف بسرعة الآن.'],
      ['streiken', 'يضرب عن العمل', 'es wird gestreikt', 'Am Flughafen **wird** heute **gestreikt**.', 'في المطار إضراب اليوم.']
    ]
  },

  // [Fall, Arabisch, Beispiel, Beispiel AR, Symbol, Regel]
  praep: [
    ['nichts vor dem Verb', 'لا شيء قبل الفعل', 'Es wird getanzt.', 'هناك رقص.', '1️⃣', 'es ist Pflicht'],
    ['Adverb vorne', 'ظرف في البداية', 'Heute wird getanzt.', 'اليوم هناك رقص.', '🕐', 'kein es'],
    ['Dativ vorne', 'Dativ في البداية', 'Ihm wird geholfen.', 'يُساعَد.', '🤝', 'kein es'],
    ['Präposition vorne', 'حرف جرّ في البداية', 'Darüber wird gesprochen.', 'يُتحدَّث عن ذلك.', '💬', 'kein es'],
    ['Nebensatz', 'جملة فرعية', '…, weil hier gebaut wird.', 'لأنّ هنا أعمال بناء.', '🔗', 'nie es'],
    ['Ja/Nein-Frage', 'سؤال نعم/لا', 'Wird hier geraucht?', 'هل يُدخَّن هنا؟', '❓', 'kein es']
  ],
  praepHinweis: 'لا تخلط بين es هنا وes الفاعل الحقيقي: Es regnet (es فاعل ويبقى دائمًا). أمّا في Es wird getanzt فـ es يملأ الموضع فقط ويختفي: Heute wird getanzt.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Mit oder ohne es?', ar: 'مع es أم بدونها؟', niveau: 'C1', items: [
      { s: '___ wird hier nicht gegessen.', o: ['Es', '—'], a: 0, w: 'Position 1 leer: es.' },
      { s: 'Hier wird ___ nicht gegessen.', o: ['—', 'es'], a: 0, w: 'Hier auf Position 1: kein es.' },
      { s: 'Ich weiß, dass ___ heute gestreikt wird.', o: ['—', 'es'], a: 0, w: 'Nebensatz: kein es.' },
      { s: 'Wird ___ hier geraucht?', o: ['—', 'es'], a: 0, w: 'Frage: kein es.' },
      { s: 'Dem Kind wurde ___ geholfen.', o: ['—', 'es'], a: 0, w: 'Dativ vorne: kein es.' },
      { s: '___ muss sofort gehandelt werden.', o: ['Es', '—'], a: 0, w: 'Position 1 leer: es.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Welche Form ist richtig?', ar: 'أيّ صيغة صحيحة؟', niveau: 'C1', items: [
      { s: 'Den Gästen ___ gedankt.', o: ['wurde', 'wurden', 'haben'], a: 0, w: 'immer Singular.' },
      { s: '___ wurde sofort geholfen.', o: ['Dem Mann', 'Der Mann', 'Den Mann'], a: 0, w: 'helfen + Dativ.' },
      { s: 'Über die Kosten ___ lange gesprochen.', o: ['wurde', 'wurden', 'ist'], a: 0, w: 'Präteritum Passiv.' },
      { s: 'Im Krankenhaus darf nicht laut ___.', o: ['gesprochen werden', 'gesprochen worden', 'sprechen werden'], a: 0, w: 'Modalverb + Partizip II + werden.' },
      { s: 'In der Nacht ist viel ___.', o: ['gefeiert worden', 'gefeiert geworden', 'feiern worden'], a: 0, w: 'Perfekt Passiv: worden.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Bilde das Passiv ohne Subjekt', ar: 'كوّن المبني للمجهول بدون فاعل', niveau: 'C1', items: [
      { s: 'Man tanzt heute. → Heute ___ getanzt.', a: ['wird'], w: 'wird.' },
      { s: 'Man half den Opfern. → Den Opfern ___ geholfen.', a: ['wurde'], w: 'wurde.' },
      { s: 'Man spricht über das Problem. → Über das Problem wird ___.', a: ['gesprochen'], w: 'gesprochen.' },
      { s: 'Man raucht hier nicht. → ___ wird hier nicht geraucht.', a: ['Es'], w: 'Es.' },
      { s: 'Man muss mehr lernen. → Es muss mehr gelernt ___.', a: ['werden'], w: 'werden.' },
      { s: 'Man hat lange gewartet. → Es ist lange gewartet ___.', a: ['worden'], w: 'worden.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'C1', items: [
      { w: ['Am', 'Sonntag', 'wird', 'nicht', 'gearbeitet'], p: '.', alt: [], ar: 'يوم الأحد لا يُعمل.', g: 'kein es.' },
      { w: ['Es', 'wird', 'hier', 'nicht', 'geparkt'], p: '.', alt: [], ar: 'لا يُسمح بالوقوف هنا.', g: 'es auf Position 1.' },
      { w: ['Dem', 'Patienten', 'wurde', 'sofort', 'geholfen'], p: '.', alt: [], ar: 'سوعد المريض فورًا.', g: 'Dativ bleibt.' },
      { w: ['Über', 'das', 'Thema', 'wird', 'viel', 'diskutiert'], p: '.', alt: [], ar: 'يكثر النقاش حول الموضوع.', g: 'Präposition bleibt.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'أين الخطأ؟', niveau: 'C1', items: [
      { s: 'Der Mann wurde sofort geholfen.', f: 0, k: 'Dem', w: 'helfen + Dativ: dem Mann.' },
      { s: 'Gestern werden bis spät gearbeitet.', f: 1, k: 'wurde', w: 'Präteritum, immer Singular: wurde.' },
      { s: 'Den Helfern wurden herzlich gedankt.', f: 2, k: 'wurde', w: 'immer Singular: wurde.' },
      { s: 'Hier darf nicht geraucht worden.', f: 4, k: 'werden.', w: 'Modalverb: geraucht werden.' },
      { s: 'Dem Sieger wurde gratulieren.', f: 3, k: 'gratuliert.', w: 'Partizip II: gratuliert.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Die Hausordnung', ar: 'لائحة العمارة', niveau: 'C1', stimme: 'm',
      saetze: [
        'Im Treppenhaus wird nicht geraucht, und Fahrräder dürfen dort nicht abgestellt werden.',
        'Zwischen 22 und 6 Uhr wird Ruhe gehalten, es wird also nicht laut Musik gehört.',
        'Am Samstagvormittag wird im Hof gekehrt, das übernimmt jede Woche eine andere Familie.',
        'Wenn etwas kaputt ist, wird dem Hausmeister sofort Bescheid gegeben.',
        'Über Probleme mit den Nachbarn wird zuerst persönlich gesprochen, bevor man die Verwaltung anruft.'
      ],
      fragen: [
        { s: 'Was ist im Treppenhaus verboten?', o: ['Rauchen und Fahrräder abstellen', 'Musik hören', 'Sprechen'], a: 0, w: 'nicht geraucht, keine Fahrräder.' },
        { s: 'Wann muss es ruhig sein?', o: ['zwischen 22 und 6 Uhr', 'am Samstagvormittag', 'den ganzen Tag'], a: 0, w: '22–6 Uhr.' },
        { s: 'Wer kehrt den Hof?', o: ['jede Woche eine andere Familie', 'der Hausmeister', 'niemand'], a: 0, w: 'andere Familie.' },
        { s: 'Was macht man zuerst bei Problemen mit Nachbarn?', o: ['persönlich mit ihnen sprechen', 'die Polizei rufen', 'ausziehen'], a: 0, w: 'persönlich gesprochen.' }
      ] },
    { id: 'h2', titel: 'Streik am Flughafen', ar: 'إضراب في المطار', niveau: 'C1', stimme: 'w',
      saetze: [
        'Am Flughafen wird seit heute Morgen gestreikt.',
        'Den Reisenden wird geraten, sich vor der Fahrt zum Flughafen über ihren Flug zu informieren.',
        'Zwischen der Gewerkschaft und den Arbeitgebern wird seit Wochen über höhere Löhne verhandelt.',
        'Bisher ist noch keine Einigung erzielt worden.',
        'Es wird erwartet, dass am Abend wieder normal gearbeitet wird.'
      ],
      fragen: [
        { s: 'Was passiert am Flughafen?', o: ['Es wird gestreikt.', 'Es wird gebaut.', 'Es wird gefeiert.'], a: 0, w: 'Streik.' },
        { s: 'Was wird den Reisenden empfohlen?', o: ['sich über ihren Flug zu informieren', 'zu Hause zu bleiben', 'mit dem Zug zu fahren'], a: 0, w: 'informieren.' },
        { s: 'Worüber wird verhandelt?', o: ['über höhere Löhne', 'über neue Flugzeuge', 'über Urlaub'], a: 0, w: 'Löhne.' },
        { s: 'Was erwartet man für den Abend?', o: ['Es wird wieder normal gearbeitet.', 'Der Streik geht weiter.', 'Der Flughafen schließt.'], a: 0, w: 'normal gearbeitet.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: '___ wird gefeiert!', o: ['Es', 'Sie', 'Man'], a: 0, w: 'es auf Position 1.' },
    { typ: 'mc', s: 'Morgen ___ gestreikt.', o: ['wird', 'werden', 'wird es'], a: 0, w: 'kein es nach Morgen.' },
    { typ: 'mc', s: '___ wurde gratuliert.', o: ['Der Siegerin', 'Die Siegerin', 'Den Siegerin'], a: 0, w: 'Dativ.' },
    { typ: 'mc', s: 'Den Kindern ___ geholfen.', o: ['wird', 'werden', 'sind'], a: 0, w: 'Singular.' },
    { typ: 'mc', s: 'Perfekt: Es ___ viel gelacht worden.', o: ['ist', 'hat', 'wird'], a: 0, w: 'ist … worden.' },
    { typ: 'mc', s: 'Hier kann nicht ___.', o: ['geparkt werden', 'geparkt worden', 'parken werden'], a: 0, w: 'Modalverb.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Dem Lehrer wurde widersprochen.', 'Der Lehrer wurde widersprochen.', 'Den Lehrer wurde widersprochen.'], a: 0, w: 'widersprechen + Dativ.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Gestern wurde lange gearbeitet.', 'Gestern wurde es lange gearbeitet.', 'Es gestern wurde lange gearbeitet.'], a: 0, w: 'kein es.' },
    { typ: 'mc', s: 'Aufforderung an Kinder: „Jetzt ___ geschlafen!“', o: ['wird', 'werdet', 'werden'], a: 0, w: 'Jetzt wird geschlafen!' },
    { typ: 'mc', s: 'Auf den Bus ___ schon eine halbe Stunde gewartet.', o: ['wird', 'werden', 'wartet'], a: 0, w: 'Präpositionalobjekt bleibt.' },
    { typ: 'mc', s: 'Ich hoffe, dass bald ___ wird.', o: ['entschieden', 'es entschieden', 'entscheiden'], a: 0, w: 'Nebensatz ohne es.' },
    { typ: 'mc', s: 'Was ist ein echtes Subjekt-es?', o: ['Es regnet.', 'Es wird getanzt.', 'Es wird gearbeitet.'], a: 0, w: 'regnen: es bleibt immer.' },
    { typ: 'luecke', s: '___ wird in der Bibliothek nicht gesprochen.', a: ['Es'], w: 'Es.' },
    { typ: 'luecke', s: 'Dem Verletzten ___ sofort geholfen. (Präteritum)', a: ['wurde'], w: 'wurde.' },
    { typ: 'luecke', s: 'Über das neue Gesetz wird heftig ___. (diskutieren)', a: ['diskutiert'], w: 'diskutiert.' },
    { typ: 'luecke', s: 'Hier muss leise gesprochen ___.', a: ['werden'], w: 'werden.' },
    { typ: 'luecke', s: 'Bis spät in die Nacht ist getanzt ___.', a: ['worden'], w: 'worden.' },
    { typ: 'luecke', s: '___ Gästen wurde für ihr Kommen gedankt. (die Gäste)', a: ['Den'], w: 'Dativ Plural: den.' },
    { typ: 'luecke', s: 'Am Montag ___ an der Uni gestreikt. (Präsens)', a: ['wird'], w: 'wird.' },
    { typ: 'luecke', s: 'Es darf hier nicht ___ werden. (fotografieren)', a: ['fotografiert'], w: 'fotografiert.' }
  ]
};
