/* Grammatiktrainer – Modul Modalverben in der Grundbedeutung (B2)
   können, dürfen, müssen, sollen, wollen, mögen/möchten; nicht müssen vs. nicht dürfen; nicht brauchen zu; sollen = Auftrag/Rat; Alternativen (in der Lage sein, es ist erlaubt …) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-modalverben'] = {
  id: 'b2-modalverben', titel: 'Modalverben in der Grundbedeutung', ar: 'أفعال الكيفية بمعناها الأساسي', niveau: 'B2',
  intro: 'أفعال الكيفية تغيّر معنى الفعل: قدرة، إذن، ضرورة، واجب، رغبة. في B2 نتعلّم الفروق الدقيقة، مثل nicht müssen (ليس ضروريًّا) وnicht dürfen (ممنوع)، ونتعلّم تعبيرات بديلة للكتابة الرسمية، مثل in der Lage sein وes ist verboten.',
  tabVerben: ['🎛️', 'أفعال الكيفية'],
  tabPraep: ['🔁', 'البدائل'],
  verbenTitel: 'Modalverben und ihre Bedeutungen',
  verbenAr: 'أفعال الكيفية ومعانيها',
  verbenText: 'العمود الثالث يبيّن المعنى.',
  verbenSuche: 'Modalverb suchen … · ابحث عن فعل',
  praepTitel: 'Alternativen zu Modalverben',
  praepAr: 'تعبيرات بديلة لأفعال الكيفية',
  praepSvg: 'modal-bedeutung',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى أفعال الكيفية ومعانيها. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'können und dürfen', ar: 'können وdürfen', svg: 'modal-bedeutung',
      text: 'können: قدرة أو إمكانية. dürfen: إذن (مسموح). في السؤال المهذّب: Darf ich …? / Kann ich …?',
      bsp: [['Meine Tochter **kann** schon gut schwimmen.', 'ابنتي تستطيع السباحة جيّدًا.'],
            ['Hier **darf** man nicht parken.', 'لا يُسمح بالوقوف هنا.'],
            ['**Darf** ich kurz Ihr Telefon benutzen?', 'هل يمكنني استخدام هاتفك قليلًا؟']] },
    { titel: 'müssen und sollen', ar: 'müssen وsollen', svg: '',
      text: 'müssen: ضرورة من الداخل أو من الظروف. sollen: واجب أو طلب من شخص آخر، أو نصيحة. Der Arzt sagt, ich soll mehr schlafen.',
      bsp: [['Ich **muss** heute bis 20 Uhr arbeiten.', 'يجب أن أعمل اليوم حتى الثامنة.'],
            ['Der Chef sagt, wir **sollen** den Bericht bis Freitag schicken.', 'المدير يقول إنّ علينا إرسال التقرير حتى الجمعة.'],
            ['**Soll** ich das Fenster zumachen?', 'هل تريدني أن أغلق النافذة؟']] },
    { titel: 'wollen, möchten, mögen', ar: 'wollen وmöchten وmögen', svg: '',
      text: 'wollen: إرادة قويّة أو خطّة. möchten: رغبة مهذّبة. mögen: يحبّ (غالبًا مع اسم).',
      bsp: [['Ich **will** nächstes Jahr in Deutschland studieren.', 'أريد أن أدرس في ألمانيا العام القادم.'],
            ['Ich **möchte** bitte einen Tee.', 'أريد شايًا من فضلك.'],
            ['Sie **mag** keinen Kaffee.', 'هي لا تحبّ القهوة.']] },
    { titel: 'nicht müssen ≠ nicht dürfen', ar: 'nicht müssen ≠ nicht dürfen', svg: '',
      text: 'nicht müssen = ليس ضروريًّا (يمكنك لكن لا يجب). nicht dürfen = ممنوع. بدل nicht müssen نقول أيضًا nicht brauchen + zu.',
      bsp: [['Du **musst** nicht kommen, wenn du keine Zeit hast.', 'لست مضطرًّا إلى المجيء إذا لم يكن عندك وقت.'],
            ['Du **brauchst** nicht **zu** kommen.', 'لا داعي لأن تأتي.'],
            ['Im Krankenhaus **darf** man nicht rauchen.', 'في المستشفى ممنوع التدخين.']] },
    { titel: 'Alternativen im formellen Text', ar: 'بدائل في النصّ الرسمي', svg: '',
      text: 'في الكتابة الرسمية نستبدل أفعال الكيفية أحيانًا: können → in der Lage sein / die Möglichkeit haben. dürfen → es ist erlaubt. nicht dürfen → es ist verboten. müssen → es ist notwendig / verpflichtet sein. sollen → die Aufgabe haben. wollen → die Absicht haben.',
      bsp: [['Er **ist** nicht **in der Lage**, allein zu arbeiten. = Er kann nicht allein arbeiten.', 'هو غير قادر على العمل وحده.'],
            ['**Es ist verboten**, hier zu rauchen. = Man darf hier nicht rauchen.', 'ممنوع التدخين هنا.'],
            ['Alle Mitarbeiter **sind verpflichtet**, an der Schulung teilzunehmen.', 'كلّ الموظّفين ملزمون بالمشاركة في التدريب.']] }
  ],

  tabellen: [
    { titel: 'Modalverben im Präsens', ar: 'أفعال الكيفية في Präsens',
      kopf: ['Person', 'können', 'dürfen', 'müssen', 'sollen', 'wollen', 'mögen'],
      zeilen: [['ich', 'kann', 'darf', 'muss', 'soll', 'will', 'mag'], ['du', 'kannst', 'darfst', 'musst', 'sollst', 'willst', 'magst'], ['er/sie/es', 'kann', 'darf', 'muss', 'soll', 'will', 'mag'], ['wir', 'können', 'dürfen', 'müssen', 'sollen', 'wollen', 'mögen'], ['ihr', 'könnt', 'dürft', 'müsst', 'sollt', 'wollt', 'mögt'], ['sie/Sie', 'können', 'dürfen', 'müssen', 'sollen', 'wollen', 'mögen']] },
    { titel: 'Präteritum', ar: 'Präteritum',
      kopf: ['Infinitiv', 'ich / er', 'wir / sie'],
      zeilen: [['können', 'konnte', 'konnten'], ['dürfen', 'durfte', 'durften'], ['müssen', 'musste', 'mussten'], ['sollen', 'sollte', 'sollten'], ['wollen', 'wollte', 'wollten'], ['mögen', 'mochte', 'mochten']] }
  ],

  // [Modalverb, Arabisch, Bedeutung, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['können', 'يستطيع', 'Fähigkeit / Möglichkeit', 'Ich **kann** drei Sprachen sprechen.', 'أستطيع التحدّث بثلاث لغات.'],
      ['dürfen', 'يُسمح له', 'Erlaubnis', 'Kinder unter 12 **dürfen** den Film nicht sehen.', 'الأطفال تحت 12 سنة لا يُسمح لهم بمشاهدة الفيلم.'],
      ['müssen', 'يجب', 'Notwendigkeit', 'Ich **muss** morgen früh aufstehen.', 'يجب أن أستيقظ مبكّرًا غدًا.'],
      ['sollen', 'مطلوب منه', 'Auftrag / Rat', 'Der Arzt sagt, ich **soll** weniger Zucker essen.', 'الطبيب يقول إنّه عليّ أكل سكر أقلّ.'],
      ['wollen', 'يريد', 'Wille / Plan', 'Wir **wollen** im Sommer ans Meer fahren.', 'نريد الذهاب إلى البحر في الصيف.'],
      ['möchten', 'يودّ', 'höflicher Wunsch', 'Ich **möchte** einen Termin vereinbaren.', 'أودّ تحديد موعد.']
    ],
    b2: [
      ['nicht müssen', 'ليس ضروريًّا', 'keine Notwendigkeit', 'Sie **müssen** nicht sofort bezahlen.', 'لست مضطرًّا إلى الدفع فورًا.'],
      ['nicht brauchen zu', 'لا داعي', 'keine Notwendigkeit', 'Du **brauchst** keine Angst **zu** haben.', 'لا داعي لأن تخاف.'],
      ['nicht dürfen', 'ممنوع', 'Verbot', 'Während der Prüfung **darf** man nicht sprechen.', 'أثناء الامتحان ممنوع الكلام.'],
      ['in der Lage sein', 'قادر على', '= können (formell)', 'Er **ist** nach dem Unfall nicht **in der Lage**, zu arbeiten.', 'بعد الحادث هو غير قادر على العمل.'],
      ['verpflichtet sein', 'ملزم بـ', '= müssen (formell)', 'Der Vermieter **ist verpflichtet**, die Heizung zu reparieren.', 'المؤجّر ملزم بإصلاح التدفئة.'],
      ['es ist erlaubt', 'مسموح', '= dürfen (formell)', '**Es ist erlaubt**, Hunde mitzubringen.', 'مسموح إحضار الكلاب.'],
      ['die Absicht haben', 'ينوي', '= wollen (formell)', 'Die Stadt **hat die Absicht**, einen neuen Park zu bauen.', 'المدينة تنوي بناء حديقة جديدة.'],
      ['den Auftrag haben', 'مكلّف بـ', '= sollen (formell)', 'Ich **habe den Auftrag**, die Gäste zu begrüßen.', 'أنا مكلّف باستقبال الضيوف.']
    ]
  },

  // [Modalverb, Arabisch, Alternative, Alternative AR, Symbol, Hinweis]
  praep: [
    ['können', 'قدرة / إمكانية', 'in der Lage sein, die Möglichkeit haben, es ist möglich', 'قادر، عنده إمكانية، ممكن', '💪', '+ zu-Infinitiv'],
    ['dürfen', 'إذن', 'es ist erlaubt, die Erlaubnis haben', 'مسموح، عنده إذن', '✅', '+ zu-Infinitiv'],
    ['nicht dürfen', 'منع', 'es ist verboten, es ist nicht gestattet', 'ممنوع، غير مسموح', '⛔', '+ zu-Infinitiv'],
    ['müssen', 'ضرورة', 'es ist notwendig, verpflichtet sein, gezwungen sein', 'ضروري، ملزم، مجبر', '❗', '+ zu-Infinitiv'],
    ['sollen', 'واجب / مهمّة', 'die Aufgabe haben, den Auftrag haben', 'عنده مهمّة، مكلّف', '📋', '+ zu-Infinitiv'],
    ['wollen', 'إرادة', 'die Absicht haben, vorhaben, planen', 'ينوي، يخطّط', '🎯', '+ zu-Infinitiv']
  ],
  praepHinweis: 'كلّ البدائل تأتي مع zu + مصدر: Ich bin in der Lage, das Problem zu lösen.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welches Modalverb passt?', ar: 'أيّ فعل كيفية يناسب؟', niveau: 'B2', items: [
      { s: 'Hier ___ man nicht rauchen. Das ist verboten.', o: ['darf', 'muss', 'will'], a: 0, w: 'Verbot ← nicht dürfen.' },
      { s: 'Du ___ nicht kommen, wenn du müde bist. Es ist nicht nötig.', o: ['musst', 'darfst', 'sollst'], a: 0, w: 'nicht nötig ← nicht müssen.' },
      { s: 'Der Arzt hat gesagt, ich ___ viel Wasser trinken.', o: ['soll', 'darf', 'mag'], a: 0, w: 'Rat von anderen ← sollen.' },
      { s: 'Mein Bruder ___ Pilot werden. Das ist sein Traum.', o: ['will', 'darf', 'soll'], a: 0, w: 'Wille ← wollen.' },
      { s: '___ ich Ihnen helfen?', o: ['Kann', 'Muss', 'Will'], a: 0, w: 'Angebot ← können.' },
      { s: 'Ich ___ keine Milch, ich trinke lieber Tee.', o: ['mag', 'kann', 'darf'], a: 0, w: 'mögen = gern haben.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Formell ausdrücken', ar: 'التعبير بأسلوب رسمي', niveau: 'B2', items: [
      { s: 'Man darf hier nicht fotografieren. = Es ist ___, hier zu fotografieren.', o: ['verboten', 'erlaubt', 'notwendig'], a: 0, w: 'nicht dürfen ← verboten.' },
      { s: 'Er kann das Problem lösen. = Er ist ___, das Problem zu lösen.', o: ['in der Lage', 'verpflichtet', 'erlaubt'], a: 0, w: 'können ← in der Lage sein.' },
      { s: 'Alle müssen den Ausweis zeigen. = Alle sind ___, den Ausweis zu zeigen.', o: ['verpflichtet', 'in der Lage', 'erlaubt'], a: 0, w: 'müssen ← verpflichtet sein.' },
      { s: 'Wir wollen ein Haus kaufen. = Wir haben die ___, ein Haus zu kaufen.', o: ['Absicht', 'Aufgabe', 'Erlaubnis'], a: 0, w: 'wollen ← Absicht.' },
      { s: 'Man darf hier parken. = Es ist ___, hier zu parken.', o: ['erlaubt', 'verboten', 'notwendig'], a: 0, w: 'dürfen ← erlaubt.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze die richtige Form', ar: 'أكمل الشكل الصحيح', niveau: 'B2', items: [
      { s: 'Du ___ sehr gut kochen! (können)', a: ['kannst'], w: 'du kannst.' },
      { s: 'Ihr ___ hier nicht laut sein. (dürfen)', a: ['dürft'], w: 'ihr dürft.' },
      { s: 'Er ___ jeden Tag Tabletten nehmen. (müssen)', a: ['muss'], w: 'er muss.' },
      { s: 'Gestern ___ ich nicht kommen. (können, Präteritum)', a: ['konnte'], w: 'Präteritum.' },
      { s: 'Du brauchst nicht ___ warten.', a: ['zu'], w: 'nicht brauchen zu.' },
      { s: '___ ich das Fenster öffnen? (sollen)', a: ['Soll', 'soll'], w: 'Angebot ← Soll ich …?' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Sie', 'brauchen', 'keinen', 'Termin', 'zu', 'vereinbaren'], p: '.', alt: [], ar: 'لا داعي لتحديد موعد.', g: 'nicht brauchen zu.' },
      { w: ['Es', 'ist', 'verboten,', 'hier', 'zu', 'parken'], p: '.', alt: [], ar: 'ممنوع الوقوف هنا.', g: 'es ist verboten + zu.' },
      { w: ['Wir', 'sollen', 'das', 'Formular', 'bis', 'Montag', 'abgeben'], p: '.', alt: [], ar: 'علينا تسليم الاستمارة حتى الإثنين.', g: 'sollen = Auftrag.' },
      { w: ['Er', 'ist', 'nicht', 'in', 'der', 'Lage,', 'allein', 'zu', 'wohnen'], p: '.', alt: [], ar: 'هو غير قادر على السكن وحده.', g: 'in der Lage sein + zu.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Du darfst nicht kommen, wenn du keine Lust hast. Es ist egal.', f: 1, k: 'musst', w: 'nicht nötig ← nicht müssen.' },
      { s: 'Ich kann gut schwimmen, aber er kannt es nicht.', f: 6, k: 'kann', w: 'er kann.' },
      { s: 'Du brauchst nicht kommen.', f: 3, k: 'zu kommen', w: 'nicht brauchen + zu.' },
      { s: 'Er musst heute bis 20 Uhr arbeiten.', f: 1, k: 'muss', w: 'er muss.' },
      { s: 'Er ist verpflichtet, die Miete pünktlich bezahlen.', f: 6, k: 'zu bezahlen', w: 'verpflichtet sein + zu.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Regeln im Wohnheim', ar: 'قواعد السكن الطلّابي', niveau: 'B2', stimme: 'w',
      saetze: [
        'Herzlich willkommen im Studentenwohnheim!',
        'In den Zimmern **darf** man nicht rauchen, das ist streng verboten.',
        'Besuch **dürfen** Sie jederzeit empfangen, aber nach 22 Uhr **müssen** alle leise sein.',
        'Den Müll **sollen** Sie bitte immer trennen.',
        'Die Küche **brauchen** Sie nicht selbst **zu** putzen, das macht eine Firma.'
      ],
      fragen: [
        { s: 'Was ist in den Zimmern verboten?', o: ['Rauchen', 'Besuch', 'Kochen'], a: 0, w: 'nicht rauchen.' },
        { s: 'Was müssen alle nach 22 Uhr?', o: ['leise sein', 'zu Hause sein', 'das Licht ausmachen'], a: 0, w: 'leise sein.' },
        { s: 'Was sollen die Bewohner mit dem Müll machen?', o: ['ihn trennen', 'ihn verbrennen', 'ihn in die Küche stellen'], a: 0, w: 'trennen.' },
        { s: 'Wer putzt die Küche?', o: ['eine Firma', 'die Studenten', 'der Hausmeister'], a: 0, w: 'eine Firma.' }
      ] },
    { id: 'h2', titel: 'Beim Arzt', ar: 'عند الطبيب', niveau: 'B2', stimme: 'm',
      saetze: [
        'Herr Salah, Sie **müssen** sich keine großen Sorgen machen.',
        'Aber Sie **sollen** in den nächsten zwei Wochen keinen Sport treiben.',
        'Schwere Sachen **dürfen** Sie auch nicht tragen.',
        'Arbeiten **können** Sie ab Montag wieder.',
        'Wenn Sie wollen, **können** Sie in zwei Wochen noch einmal zur Kontrolle kommen.'
      ],
      fragen: [
        { s: 'Muss Herr Salah sich große Sorgen machen?', o: ['Nein.', 'Ja.', 'Das weiß man nicht.'], a: 0, w: 'keine großen Sorgen.' },
        { s: 'Was soll er zwei Wochen nicht machen?', o: ['Sport treiben', 'arbeiten', 'essen'], a: 0, w: 'keinen Sport.' },
        { s: 'Ab wann kann er wieder arbeiten?', o: ['ab Montag', 'in zwei Wochen', 'sofort'], a: 0, w: 'ab Montag.' },
        { s: 'Was darf er nicht tragen?', o: ['schwere Sachen', 'eine Brille', 'Schuhe'], a: 0, w: 'schwere Sachen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Im Museum ___ man nicht fotografieren.', o: ['darf', 'muss', 'mag'], a: 0, w: 'Verbot.' },
    { typ: 'mc', s: 'Du ___ nicht bezahlen, der Eintritt ist frei.', o: ['musst', 'darfst', 'willst'], a: 0, w: 'nicht nötig.' },
    { typ: 'mc', s: 'Meine Mutter sagt, ich ___ meine Oma anrufen.', o: ['soll', 'darf', 'kann'], a: 0, w: 'Auftrag.' },
    { typ: 'mc', s: 'Ich ___ Arabisch, Deutsch und Englisch.', o: ['kann', 'darf', 'soll'], a: 0, w: 'Fähigkeit.' },
    { typ: 'mc', s: 'Er ___ unbedingt ein neues Auto kaufen.', o: ['will', 'darf', 'soll'], a: 0, w: 'Wille.' },
    { typ: 'mc', s: 'Du brauchst keine Angst ___ haben.', o: ['zu', 'für', 'um'], a: 0, w: 'brauchen zu.' },
    { typ: 'mc', s: 'Es ist ___, im Bus zu essen.', o: ['verboten', 'verpflichtet', 'in der Lage'], a: 0, w: 'Verbot.' },
    { typ: 'mc', s: 'Er ist nicht ___, die Treppe zu steigen.', o: ['in der Lage', 'erlaubt', 'verboten'], a: 0, w: '= nicht können.' },
    { typ: 'mc', s: 'Gestern ___ wir lange warten.', o: ['mussten', 'müssten', 'musten'], a: 0, w: 'Präteritum.' },
    { typ: 'mc', s: '___ ich Ihnen einen Kaffee bringen?', o: ['Soll', 'Muss', 'Will'], a: 0, w: 'Angebot.' },
    { typ: 'mc', s: 'Als Kind ___ ich kein Gemüse.', o: ['mochte', 'möchte', 'magte'], a: 0, w: 'mögen – mochte.' },
    { typ: 'mc', s: 'Alle Fahrgäste sind ___, einen Fahrschein zu haben.', o: ['verpflichtet', 'erlaubt', 'möglich'], a: 0, w: '= müssen.' },
    { typ: 'luecke', s: 'Ihr ___ morgen nicht kommen, es ist frei. (müssen)', a: ['müsst'], w: 'ihr müsst.' },
    { typ: 'luecke', s: 'Er ___ sehr gut tanzen. (können)', a: ['kann'], w: 'er kann.' },
    { typ: 'luecke', s: '___ ich hier sitzen? (dürfen)', a: ['Darf', 'darf'], w: 'Darf ich …?' },
    { typ: 'luecke', s: 'Sie ___ nächstes Jahr heiraten. (wollen)', a: ['will', 'wollen'], w: 'sie will / sie wollen.' },
    { typ: 'luecke', s: 'Du brauchst das nicht ___ machen.', a: ['zu'], w: 'brauchen zu.' },
    { typ: 'luecke', s: 'Es ist nicht ___, hier zu rauchen. (gestattet)', a: ['gestattet', 'erlaubt'], w: 'nicht gestattet.' },
    { typ: 'luecke', s: 'Gestern ___ er nicht kommen. (dürfen, Präteritum)', a: ['durfte'], w: 'durfte.' },
    { typ: 'luecke', s: 'Wir haben die ___, nach Kanada zu ziehen. (wollen)', a: ['Absicht'], w: 'die Absicht haben.' }
  ]
};
