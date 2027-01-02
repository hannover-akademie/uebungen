/* Grammatiktrainer – Modul Wann ist Passiv möglich, wann nicht? (C1)
   Kein Passiv: haben, besitzen, bekommen, erhalten, kennen, wissen, enthalten, kosten, wiegen, es gibt, reflexive Verben, Verben der Bewegung mit sein,
   Zustandsverben (gefallen, gehören), Modalverben als Vollverb; Vorgangspassiv mit Akk-Objekt; unpersönliches Passiv nur bei Tätigkeiten von Menschen;
   Passiv nur mit Handlung durch Agens; Alternativen (man, lassen, sein + zu) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['c1-passiv-moeglich'] = {
  id: 'c1-passiv-moeglich', titel: 'Wann ist Passiv möglich, wann nicht?', ar: 'متى يكون المبني للمجهول ممكنًا ومتى لا يكون؟', niveau: 'C1',
  intro: 'ليس كل فعل يمكن أن يُبنى للمجهول. المبني للمجهول يحتاج إلى فعل يعبّر عن «عمل» يقوم به شخص. أفعال الملكية (haben، besitzen، bekommen)، والمعرفة (wissen، kennen)، والقياس (kosten، wiegen، enthalten)، والأفعال الانعكاسية، وأفعال الحركة مع sein لا تُبنى للمجهول. في هذا الدرس تتعلّم القاعدة والبدائل.',
  tabVerben: ['⛔', 'الأفعال'],
  tabPraep: ['✅', 'ممكن / غير ممكن'],
  verbenTitel: 'Verben ohne Passiv',
  verbenAr: 'أفعال لا تُبنى للمجهول',
  verbenText: 'العمود الثالث: السبب.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Passiv: ja oder nein?',
  praepAr: 'المبني للمجهول: نعم أم لا؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه: أيّ الجمل في المبني للمجهول وأيّها لا يمكن أن تكون كذلك؟ ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Passiv braucht eine Handlung', ar: 'المبني للمجهول يحتاج إلى فعل إرادي', svg: '',
      text: 'نستخدم المبني للمجهول عندما يقوم شخص (أو مؤسّسة) بعمل، والعمل أهمّ من الفاعل: Das Haus wird renoviert. إذا لم يكن هناك عمل إرادي بل حالة أو ملكية فلا يمكن بناء المجهول.',
      bsp: [['Die Brücke **wird** neu **gebaut**. (Handlung)', 'الجسر يُبنى من جديد.'],
            ['Er hat ein Auto. → kein Passiv (Besitz)', 'عنده سيارة.']] },
    { titel: 'Besitz, Wissen, Maß', ar: 'الملكية والمعرفة والقياس', svg: '',
      text: 'haben، besitzen، bekommen، erhalten (بمعنى يحصل على)، kennen، wissen، kosten، wiegen، enthalten، umfassen: هذه أفعال لها مفعول في Akkusativ، لكنّها لا تُبنى للمجهول.',
      bsp: [['Ich **bekomme** einen Brief. – nicht: Ein Brief wird von mir bekommen.', 'يصلني خطاب.'],
            ['Das Buch **kostet** 20 Euro. – kein Passiv.', 'الكتاب ثمنه 20 يورو.'],
            ['Die Flasche **enthält** einen Liter. – kein Passiv.', 'الزجاجة تحتوي على لتر.']] },
    { titel: 'Reflexive Verben und sein-Verben', ar: 'الأفعال الانعكاسية وأفعال sein', svg: '',
      text: 'الأفعال الانعكاسية (sich freuen، sich erholen) لا تُبنى للمجهول عادةً. وكذلك الأفعال التي تصرّف Perfekt مع sein (fahren بمعنى يسافر، kommen، sterben، wachsen، einschlafen).',
      bsp: [['Er **erholt sich** im Urlaub. – kein Passiv.', 'يستريح في الإجازة.'],
            ['Die Pflanze **ist gewachsen**. – kein Passiv.', 'نمت النبتة.']] },
    { titel: 'Unpersönliches Passiv nur mit Menschen', ar: 'المجهول بدون فاعل: فقط لأفعال البشر', svg: '',
      text: 'المجهول بدون فاعل (Es wird getanzt) يعني دائمًا أنّ أشخاصًا يفعلون شيئًا. لذلك لا نقول: Es wird geregnet أو Es wird geblüht. وأفعال الطبيعة والأشياء لا تُبنى للمجهول.',
      bsp: [['Im Saal **wird getanzt**. (Menschen)', 'في القاعة يرقص الناس.'],
            ['Der Hund bellt. – nicht: Es wird gebellt (nur im Scherz).', 'الكلب ينبح.']] },
    { titel: 'Alternativen zum Passiv', ar: 'بدائل المبني للمجهول', svg: '',
      text: 'بدلًا من المجهول يمكن: (1) man + فعل: Man repariert das Auto. (2) sich lassen + مصدر = يمكن: Das lässt sich reparieren. (3) sein + zu + مصدر = يجب / يمكن: Das ist zu reparieren. (4) صفات بـ -bar: Das ist reparierbar. (5) bekommen + Partizip II: Er bekommt das Paket geschickt.',
      bsp: [['Das Problem **lässt sich** leicht **lösen**.', 'المشكلة يمكن حلّها بسهولة.'],
            ['Der Antrag **ist** bis Freitag **abzugeben**.', 'يجب تقديم الطلب حتى الجمعة.'],
            ['Sie **bekam** die Blumen **geschenkt**.', 'أُهديت الزهور.']] }
  ],

  tabellen: [
    { titel: 'Kein Passiv möglich', ar: 'لا يمكن بناء المجهول',
      kopf: ['Gruppe', 'Verben', 'Beispiel'],
      zeilen: [['Besitz', 'haben, besitzen, bekommen, erhalten', 'Sie besitzt zwei Häuser.'], ['Wissen', 'wissen, kennen', 'Ich kenne ihn gut.'], ['Maß / Inhalt', 'kosten, wiegen, enthalten, umfassen, messen (= groß sein)', 'Der Koffer wiegt 20 kg.'], ['Zustand', 'gefallen, gehören, passen, fehlen', 'Das Buch gehört mir.'], ['reflexiv', 'sich freuen, sich ärgern, sich erholen', 'Er freut sich.'], ['Perfekt mit sein', 'kommen, fahren (reisen), wachsen, sterben', 'Er ist gestorben.'], ['es gibt', 'es gibt', 'Es gibt ein Problem.']] },
    { titel: 'Alternativen', ar: 'البدائل',
      kopf: ['Form', 'Beispiel', 'Bedeutung'],
      zeilen: [['man + Verb', 'Man baut hier eine Schule.', 'allgemein'], ['sich lassen + Infinitiv', 'Das lässt sich ändern.', 'kann … werden'], ['sein + zu + Infinitiv', 'Das ist zu ändern.', 'muss / kann … werden'], ['-bar / -lich', 'Das ist änderbar.', 'kann … werden'], ['bekommen + Partizip II', 'Er bekommt die Ware geliefert.', 'Dativ-Passiv']] }
  ],

  // [Verb, Arabisch, Grund, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['haben', 'يملك', 'Besitz', 'Wir **haben** einen Garten.', 'عندنا حديقة.'],
      ['bekommen', 'يحصل على', 'Empfang', 'Ich **habe** ein Geschenk **bekommen**.', 'حصلت على هديّة.'],
      ['kennen', 'يعرف', 'Wissen', 'Kennst du diesen Mann?', 'هل تعرف هذا الرجل؟'],
      ['wissen', 'يعلم', 'Wissen', 'Ich **weiß** die Antwort nicht.', 'لا أعرف الإجابة.'],
      ['kosten', 'يكلّف', 'Preis', 'Die Tasche **kostet** 50 Euro.', 'الحقيبة ثمنها 50 يورو.'],
      ['gefallen', 'يعجب', 'Zustand, Dativ', 'Der Film **gefällt** mir.', 'الفيلم يعجبني.']
    ],
    b2: [
      ['besitzen', 'يمتلك', 'Besitz', 'Die Familie **besitzt** mehrere Wohnungen.', 'تمتلك العائلة عدّة شقق.'],
      ['erhalten', 'يتلقّى', 'Empfang', 'Sie **erhielt** eine Auszeichnung.', 'تلقّت جائزة.'],
      ['enthalten', 'يحتوي على', 'Inhalt', 'Der Saft **enthält** viel Zucker.', 'العصير يحتوي على سكّر كثير.'],
      ['wiegen', 'يزن', 'Maß', 'Das Paket **wiegt** drei Kilo.', 'الطرد يزن ثلاثة كيلوجرامات.'],
      ['umfassen', 'يشمل', 'Inhalt', 'Der Kurs **umfasst** 40 Stunden.', 'الدورة تشمل 40 ساعة.'],
      ['gehören', 'يخصّ', 'Zustand', 'Das Grundstück **gehört** der Stadt.', 'الأرض ملك للمدينة.'],
      ['sich erholen', 'يستريح', 'reflexiv', 'Sie **hat sich** gut **erholt**.', 'استراحت جيّدًا.'],
      ['sterben', 'يموت', 'sein-Verb, kein Akkusativ', 'Der Dichter **starb** 1950.', 'مات الشاعر عام 1950.']
    ]
  },

  // [Verb, Arabisch, Beispiel, Beispiel AR, Symbol, Passiv?]
  praep: [
    ['reparieren', 'يصلح', 'Das Auto wird repariert.', 'السيارة تُصلَح.', '✅', 'ja: Handlung'],
    ['helfen', 'يساعد', 'Ihm wird geholfen.', 'يُساعَد.', '✅', 'ja: ohne Subjekt'],
    ['haben', 'يملك', 'Er hat ein Haus.', 'عنده بيت.', '⛔', 'nein: Besitz'],
    ['kosten', 'يكلّف', 'Das kostet viel.', 'هذا يكلّف كثيرًا.', '⛔', 'nein: Maß'],
    ['sich freuen', 'يفرح', 'Sie freut sich.', 'هي فرحة.', '⛔', 'nein: reflexiv'],
    ['ankommen', 'يصل', 'Der Zug kommt an.', 'القطار يصل.', '⛔', 'nein: sein-Verb']
  ],
  praepHinweis: 'حالة خاصّة: erhalten بمعنى «يحافظ على» يمكن بناؤه للمجهول: Das alte Haus wird erhalten (يُحافَظ على البيت القديم). أمّا erhalten بمعنى «يتلقّى» فلا.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Passiv möglich?', ar: 'هل المجهول ممكن؟', niveau: 'C1', items: [
      { s: 'Der Arzt untersucht den Patienten.', o: ['ja', 'nein'], a: 0, w: 'Handlung: Der Patient wird untersucht.' },
      { s: 'Der Patient hat Fieber.', o: ['nein', 'ja'], a: 0, w: 'haben: kein Passiv.' },
      { s: 'Das Zimmer kostet 80 Euro pro Nacht.', o: ['nein', 'ja'], a: 0, w: 'kosten: kein Passiv.' },
      { s: 'Die Firma entlässt 200 Mitarbeiter.', o: ['ja', 'nein'], a: 0, w: 'Handlung: 200 Mitarbeiter werden entlassen.' },
      { s: 'Sie freut sich über das Geschenk.', o: ['nein', 'ja'], a: 0, w: 'reflexiv.' },
      { s: 'Man hilft den Flüchtlingen.', o: ['ja', 'nein'], a: 0, w: 'Den Flüchtlingen wird geholfen.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Welche Alternative passt?', ar: 'أيّ بديل مناسب؟', niveau: 'C1', items: [
      { s: 'Das Problem kann gelöst werden. =', o: ['Das Problem lässt sich lösen.', 'Das Problem hat sich gelöst.', 'Das Problem wird lösen.'], a: 0, w: 'sich lassen = kann … werden.' },
      { s: 'Das Formular muss ausgefüllt werden. =', o: ['Das Formular ist auszufüllen.', 'Das Formular lässt ausfüllen.', 'Das Formular füllt aus.'], a: 0, w: 'sein + zu.' },
      { s: 'Man schickte ihm die Unterlagen. =', o: ['Er bekam die Unterlagen geschickt.', 'Er wurde die Unterlagen geschickt.', 'Er schickte die Unterlagen.'], a: 0, w: 'bekommen-Passiv.' },
      { s: 'Der Fehler kann korrigiert werden. =', o: ['Der Fehler ist korrigierbar.', 'Der Fehler korrigiert.', 'Der Fehler hat korrigiert.'], a: 0, w: '-bar.' },
      { s: 'Passiv von „Er besitzt ein Haus.“ ist nicht möglich. Alternative:', o: ['Das Haus gehört ihm.', 'Das Haus wird von ihm besessen.', 'Das Haus ist besessen.'], a: 0, w: 'gehören.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze die Alternative', ar: 'أكمل البديل', niveau: 'C1', items: [
      { s: 'Das Fenster kann nicht geöffnet werden. → Das Fenster ___ sich nicht öffnen.', a: ['lässt'], w: 'lässt sich.' },
      { s: 'Die Miete muss pünktlich bezahlt werden. → Die Miete ist pünktlich zu ___.', a: ['bezahlen'], w: 'zu bezahlen.' },
      { s: 'Man liefert ihr die Möbel. → Sie ___ die Möbel geliefert.', a: ['bekommt'], w: 'bekommt … geliefert.' },
      { s: 'Das Wasser kann getrunken werden. → Das Wasser ist trink___.', a: ['bar'], w: 'trinkbar.' },
      { s: 'Die Regeln müssen beachtet werden. → Die Regeln sind zu ___.', a: ['beachten'], w: 'zu beachten.' },
      { s: 'Das kann man leicht erklären. → Das lässt sich leicht ___.', a: ['erklären'], w: 'erklären.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'C1', items: [
      { w: ['Das', 'Problem', 'lässt', 'sich', 'schnell', 'lösen'], p: '.', alt: [], ar: 'المشكلة يمكن حلّها بسرعة.', g: 'sich lassen.' },
      { w: ['Der', 'Antrag', 'ist', 'bis', 'Montag', 'abzugeben'], p: '.', alt: [], ar: 'يجب تقديم الطلب حتى الإثنين.', g: 'sein + zu.' },
      { w: ['Er', 'bekam', 'das', 'Buch', 'geschenkt'], p: '.', alt: [], ar: 'أُهدي الكتاب.', g: 'bekommen-Passiv.' },
      { w: ['Die', 'alte', 'Brücke', 'wird', 'abgerissen'], p: '.', alt: [], ar: 'الجسر القديم يُهدَم.', g: 'Vorgangspassiv.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'أين الخطأ؟', niveau: 'C1', items: [
      { s: 'Der Brief wurde von mir gestern bekommen.', f: 6, k: 'geschrieben.', w: 'bekommen hat kein Passiv; z. B.: Der Brief wurde gestern geschrieben.' },
      { s: 'Das Problem lässt sich nicht gelöst.', f: 5, k: 'lösen.', w: 'sich lassen + Infinitiv.' },
      { s: 'Die Rechnung ist bis Montag zu bezahlt.', f: 6, k: 'bezahlen.', w: 'sein + zu + Infinitiv: zu bezahlen.' },
      { s: 'Er wurde das Paket geschickt.', f: 1, k: 'bekam', w: 'Er bekam das Paket geschickt.' },
      { s: 'Das Fahrrad lasst sich reparieren.', f: 2, k: 'lässt', w: 'lassen: es lässt.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Das neue Stadtmuseum', ar: 'المتحف الجديد في المدينة', niveau: 'C1', stimme: 'w',
      saetze: [
        'Das alte Rathaus wird zurzeit zu einem Museum umgebaut.',
        'Die historische Fassade wird erhalten, aber innen wird fast alles erneuert.',
        'Das Gebäude gehört seit 1900 der Stadt und umfasst heute mehr als 3000 Quadratmeter.',
        'Der Umbau kostet rund zwölf Millionen Euro und lässt sich nur mit Hilfe des Landes finanzieren.',
        'Die Eröffnung ist für den Herbst geplant, die Eintrittskarten sind online zu bestellen.'
      ],
      fragen: [
        { s: 'Was passiert mit dem alten Rathaus?', o: ['Es wird zu einem Museum umgebaut.', 'Es wird abgerissen.', 'Es wird verkauft.'], a: 0, w: 'umgebaut.' },
        { s: 'Was bleibt erhalten?', o: ['die Fassade', 'die Fenster innen', 'die alten Möbel'], a: 0, w: 'Fassade.' },
        { s: 'Wie kann der Umbau finanziert werden?', o: ['nur mit Hilfe des Landes', 'nur von der Stadt', 'durch Spenden'], a: 0, w: 'lässt sich nur mit Hilfe des Landes finanzieren.' },
        { s: 'Wo kann man Karten bestellen?', o: ['online', 'im Rathaus', 'bei der Bank'], a: 0, w: 'online zu bestellen.' }
      ] },
    { id: 'h2', titel: 'Ein Paket kommt nicht an', ar: 'طرد لا يصل', niveau: 'C1', stimme: 'm',
      saetze: [
        'Ich habe vor zwei Wochen ein Paket bestellt, aber ich habe es bis heute nicht bekommen.',
        'Laut Sendungsverfolgung wurde es schon am Montag verschickt.',
        'Der Kundenservice sagt, das Paket lasse sich im Moment nicht finden.',
        'Ich bekomme mein Geld zurückerstattet, wenn das Paket bis Freitag nicht da ist.',
        'Der Antrag auf Erstattung ist allerdings schriftlich zu stellen.'
      ],
      fragen: [
        { s: 'Was ist das Problem?', o: ['Das Paket ist nicht angekommen.', 'Das Paket ist kaputt.', 'Das Paket ist zu teuer.'], a: 0, w: 'nicht bekommen.' },
        { s: 'Wann wurde das Paket verschickt?', o: ['am Montag', 'vor zwei Wochen', 'am Freitag'], a: 0, w: 'Montag.' },
        { s: 'Was sagt der Kundenservice?', o: ['Man kann das Paket nicht finden.', 'Das Paket kommt morgen.', 'Das Paket wurde zurückgeschickt.'], a: 0, w: 'lasse sich nicht finden.' },
        { s: 'Wie muss der Antrag gestellt werden?', o: ['schriftlich', 'telefonisch', 'persönlich'], a: 0, w: 'schriftlich zu stellen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Welcher Satz hat kein Passiv?', o: ['Er hat zwei Kinder.', 'Er baut ein Haus.', 'Er repariert das Auto.'], a: 0, w: 'haben.' },
    { typ: 'mc', s: 'Welcher Satz hat kein Passiv?', o: ['Das Paket wiegt 5 kg.', 'Man wiegt das Paket.', 'Der Arzt wiegt das Baby.'], a: 0, w: 'wiegen = schwer sein.' },
    { typ: 'mc', s: 'Passiv von „Man wiegt das Baby.“:', o: ['Das Baby wird gewogen.', 'Das Baby wiegt.', 'Das Baby ist wiegen.'], a: 0, w: 'Handlung: ja.' },
    { typ: 'mc', s: 'Passiv von „Man hilft ihm.“:', o: ['Ihm wird geholfen.', 'Er wird geholfen.', 'Ihn wird geholfen.'], a: 0, w: 'Dativ.' },
    { typ: 'mc', s: '„Das kann man nicht ändern.“ =', o: ['Das lässt sich nicht ändern.', 'Das lässt nicht ändern.', 'Das hat sich nicht geändert.'], a: 0, w: 'sich lassen.' },
    { typ: 'mc', s: '„Die Hausaufgaben müssen gemacht werden.“ =', o: ['Die Hausaufgaben sind zu machen.', 'Die Hausaufgaben lassen machen.', 'Die Hausaufgaben machen sich.'], a: 0, w: 'sein + zu.' },
    { typ: 'mc', s: 'Welches Verb hat ein Passiv?', o: ['öffnen', 'besitzen', 'kennen'], a: 0, w: 'Die Tür wird geöffnet.' },
    { typ: 'mc', s: 'Welches Verb hat kein Passiv?', o: ['sich ärgern', 'bauen', 'verkaufen'], a: 0, w: 'reflexiv.' },
    { typ: 'mc', s: 'Das alte Schloss wird ___. (= man bewahrt es)', o: ['erhalten', 'bekommen', 'gehabt'], a: 0, w: 'erhalten = bewahren: Passiv möglich.' },
    { typ: 'mc', s: 'Sie ___ die Haare geschnitten.', o: ['bekommt', 'wird', 'lässt sich'], a: 0, w: 'bekommen-Passiv.' },
    { typ: 'mc', s: 'Das Wasser ist nicht ___.', o: ['trinkbar', 'getrunken', 'trinken'], a: 0, w: '-bar.' },
    { typ: 'mc', s: 'Unpersönliches Passiv ist falsch:', o: ['Es wird geregnet.', 'Es wird getanzt.', 'Es wird gearbeitet.'], a: 0, w: 'regnen: keine Menschen.' },
    { typ: 'luecke', s: 'Die Tür ___ sich nur schwer öffnen.', a: ['lässt'], w: 'lässt.' },
    { typ: 'luecke', s: 'Das Formular ist bis Montag ab___geben.', a: ['zu'], w: 'abzugeben.' },
    { typ: 'luecke', s: 'Er ___ die Pizza nach Hause geliefert. (Präsens, bekommen)', a: ['bekommt'], w: 'bekommt.' },
    { typ: 'luecke', s: 'Dieser Fehler ist leicht vermeid___.', a: ['bar'], w: 'vermeidbar.' },
    { typ: 'luecke', s: 'Man kann das Problem lösen. → Das Problem ___ gelöst werden.', a: ['kann'], w: 'kann … werden.' },
    { typ: 'luecke', s: 'Der Preis ist nicht zu ___. (akzeptieren)', a: ['akzeptieren'], w: 'zu akzeptieren.' },
    { typ: 'luecke', s: 'Kein Passiv: Das Buch ___ 300 Seiten. (umfassen)', a: ['umfasst'], w: 'umfasst.' },
    { typ: 'luecke', s: 'Kein Passiv: Die Wohnung ___ meinem Onkel. (gehören)', a: ['gehört'], w: 'gehört.' }
  ]
};
