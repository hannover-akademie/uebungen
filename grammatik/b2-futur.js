/* Grammatiktrainer – Modul Vermutung und Zukunft mit Futur I und II (B2–C1)
   Futur I (werden + Infinitiv): Zukunft, Versprechen, Aufforderung, Vermutung (wohl, wahrscheinlich); Futur II (werden + Partizip II + haben/sein): abgeschlossen in der Zukunft, Vermutung über Vergangenheit */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-futur'] = {
  id: 'b2-futur', titel: 'Vermutung und Zukunft mit Futur I und II', ar: 'التخمين والمستقبل بـ Futur I وFutur II', niveau: 'B2–C1',
  intro: 'للحديث عن المستقبل نستخدم غالبًا Präsens مع ظرف زمان: Morgen fahre ich nach Berlin. أمّا Futur I (werden + مصدر) فنستخدمه للوعود والتوقّعات والتخمين عن الحاضر. وFutur II (werden + Partizip II + haben/sein) لحدث سينتهي في المستقبل أو للتخمين عن الماضي.',
  tabVerben: ['🔮', 'أمثلة'],
  tabPraep: ['📐', 'التكوين'],
  verbenTitel: 'Futur I und II im Gebrauch',
  verbenAr: 'استخدامات Futur I وFutur II',
  verbenText: 'العمود الثالث يبيّن الوظيفة.',
  verbenSuche: 'Beispiel suchen … · ابحث عن مثال',
  praepTitel: 'Formen und Bedeutungen',
  praepAr: 'الأشكال والمعاني',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه: هل الكلام عن المستقبل أم تخمين؟ ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Futur I: Form', ar: 'تكوين Futur I', svg: 'modal-klammer',
      text: 'werden (مصرّف في المكان الثاني) + المصدر في آخر الجملة: ich werde, du wirst, er wird, wir werden, ihr werdet, sie werden.',
      bsp: [['Ich **werde** dich morgen **anrufen**.', 'سأتّصل بك غدًا.'],
            ['Es **wird** bald **regnen**.', 'ستمطر قريبًا.']] },
    { titel: 'Futur I: Zukunft und Versprechen', ar: 'Futur I: مستقبل ووعد وتوقّع', svg: '',
      text: 'نستخدم Futur I للوعد والقرار والتوقّعات والتنبّؤات، وأحيانًا للأمر القويّ.',
      bsp: [['Ich **werde** nie wieder **rauchen**, versprochen!', 'لن أدخّن مرّة أخرى أبدًا، أعدك!'],
            ['In zwanzig Jahren **werden** viele Menschen Elektroautos **fahren**.', 'بعد عشرين سنة سيقود كثير من الناس سيّارات كهربائية.'],
            ['Du **wirst** jetzt sofort deine Hausaufgaben **machen**!', 'ستعمل واجباتك الآن فورًا!']] },
    { titel: 'Futur I: Vermutung über jetzt', ar: 'Futur I: تخمين عن الحاضر', svg: '',
      text: 'مع wohl وwahrscheinlich وvermutlich وsicher يعبّر Futur I عن تخمين عن الآن.',
      bsp: [['Sara ist nicht da. Sie **wird wohl** krank **sein**.', 'سارة ليست هنا. ربّما هي مريضة.'],
            ['Das Handy klingelt. Das **wird** sicher meine Mutter **sein**.', 'الهاتف يرنّ. بالتأكيد هذه أمّي.']] },
    { titel: 'Futur II: Form', ar: 'تكوين Futur II', svg: '',
      text: 'werden + Partizip II + haben أو sein في آخر الجملة. في الجملة الفرعية: werden في النهاية.',
      bsp: [['Bis Freitag **werde** ich den Bericht **geschrieben haben**.', 'حتى يوم الجمعة سأكون قد كتبت التقرير.'],
            ['Um 10 Uhr **wird** der Zug schon **abgefahren sein**.', 'في الساعة العاشرة سيكون القطار قد غادر.'],
            ['Ich hoffe, dass ich bis Juni die Prüfung **bestanden haben werde**.', 'أتمنّى أن أكون قد نجحت في الامتحان حتى يونيو.']] },
    { titel: 'Futur II: Vermutung über gestern', ar: 'Futur II: تخمين عن الماضي', svg: '',
      text: 'مع wohl أو sicher يعبّر Futur II عن تخمين عن حدث في الماضي. المعنى مثل: Er hat wahrscheinlich …',
      bsp: [['Er ist nicht gekommen. Er **wird** den Termin **wohl vergessen haben**.', 'لم يأتِ. ربّما نسي الموعد.'],
            ['Die Straße ist nass. Es **wird** in der Nacht **geregnet haben**.', 'الشارع مبلّل. لا بدّ أنّها أمطرت في الليل.']] }
  ],

  tabellen: [
    { titel: 'werden: Konjugation', ar: 'تصريف werden',
      kopf: ['Person', 'werden', 'Futur I', 'Futur II'],
      zeilen: [['ich', 'werde', 'werde kommen', 'werde gekommen sein'], ['du', 'wirst', 'wirst kommen', 'wirst gekommen sein'], ['er/sie/es', 'wird', 'wird kommen', 'wird gekommen sein'], ['wir', 'werden', 'werden kommen', 'werden gekommen sein'], ['ihr', 'werdet', 'werdet kommen', 'werdet gekommen sein'], ['sie/Sie', 'werden', 'werden kommen', 'werden gekommen sein']] },
    { titel: 'Bedeutungen', ar: 'المعاني',
      kopf: ['Form', 'Bedeutung', 'Beispiel'],
      zeilen: [['Präsens + Zeitangabe', 'مستقبل (الأكثر استخدامًا)', 'Nächste Woche fliege ich nach Kairo.'], ['Futur I', 'وعد / قرار / توقّع', 'Ich werde dir helfen.'], ['Futur I + wohl', 'تخمين عن الحاضر', 'Er wird wohl im Büro sein.'], ['Futur II', 'منتهٍ في المستقبل', 'Bis Montag werde ich es gelesen haben.'], ['Futur II + wohl', 'تخمين عن الماضي', 'Sie wird den Bus verpasst haben.']] }
  ],

  // [Satz, Arabisch, Funktion, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['Ich werde dir helfen.', 'سأساعدك.', 'Versprechen', 'Keine Sorge, ich **werde** dir beim Umzug **helfen**.', 'لا تقلق، سأساعدك في النقل.'],
      ['Morgen fahre ich.', 'غدًا أسافر.', 'Zukunft (Präsens)', 'Morgen **fahre** ich zu meinen Eltern.', 'غدًا أسافر إلى والديّ.'],
      ['Es wird regnen.', 'ستمطر.', 'Vorhersage', 'Laut Wetterbericht **wird** es morgen **regnen**.', 'حسب النشرة الجوية ستمطر غدًا.'],
      ['Sie wird wohl müde sein.', 'ربّما هي متعبة.', 'Vermutung jetzt', 'Sie hat lange gearbeitet. Sie **wird wohl** müde **sein**.', 'عملت طويلًا. ربّما هي متعبة.'],
      ['Ich werde Arzt.', 'سأصبح طبيبًا.', 'werden = Vollverb', 'Mein Sohn **wird** Arzt.', 'ابني سيصبح طبيبًا.'],
      ['Du wirst das schaffen!', 'ستنجح في ذلك!', 'Ermutigung', 'Keine Angst, du **wirst** die Prüfung **schaffen**!', 'لا تخف، ستنجح في الامتحان!']
    ],
    b2: [
      ['Bis dahin werde ich fertig sein.', 'حتى ذلك الوقت سأكون قد انتهيت.', 'Futur I (Zustand)', 'Bis zum Abend **werde** ich mit der Arbeit fertig **sein**.', 'حتى المساء سأكون قد انتهيت من العمل.'],
      ['… geschrieben haben', 'سأكون قد كتبت', 'Futur II', 'Bis Ende Mai **werde** ich meine Bachelorarbeit **geschrieben haben**.', 'حتى نهاية مايو سأكون قد كتبت رسالة البكالوريوس.'],
      ['… angekommen sein', 'سيكون قد وصل', 'Futur II', 'Um 18 Uhr **werden** die Gäste schon **angekommen sein**.', 'في الساعة السادسة مساءً سيكون الضيوف قد وصلوا.'],
      ['… wohl vergessen haben', 'ربّما نسي', 'Vermutung Vergangenheit', 'Er antwortet nicht. Er **wird** die Nachricht **wohl** nicht **gelesen haben**.', 'لا يردّ. ربّما لم يقرأ الرسالة.'],
      ['… wird wohl stimmen', 'ربّما صحيح', 'Vermutung jetzt', 'Das **wird wohl stimmen**.', 'ربّما هذا صحيح.'],
      ['… wird sicher im Stau stehen', 'بالتأكيد هو في الزحمة', 'Vermutung jetzt', 'Papa ist noch nicht da. Er **wird** sicher im Stau **stehen**.', 'أبي لم يصل بعد. بالتأكيد هو عالق في الزحمة.'],
      ['… wird passiert sein', 'لا بدّ أنّه حدث', 'Vermutung Vergangenheit', 'Was **wird** da **passiert sein**?', 'ماذا تُرى حدث هناك؟'],
      ['…, dass … haben wird', 'أنّه سيكون قد …', 'Futur II im Nebensatz', 'Ich bin sicher, dass sie bis dahin alles **erledigt haben wird**.', 'أنا متأكّد أنّها ستكون قد أنجزت كلّ شيء حتى ذلك الحين.']
    ]
  },

  // [Form, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Präsens + Zeit', 'المستقبل في الكلام اليومي', 'Am Montag beginne ich.', 'يوم الإثنين أبدأ.', '📅', 'am häufigsten'],
    ['werden + Infinitiv', 'Futur I', 'Ich werde kommen.', 'سآتي.', '🔮', 'Versprechen, Prognose'],
    ['wohl + Futur I', 'تخمين عن الآن', 'Er wird wohl schlafen.', 'ربّما هو نائم.', '🤔', 'auch: wahrscheinlich, sicher'],
    ['werden + Partizip II + haben/sein', 'Futur II', 'Ich werde es gemacht haben.', 'سأكون قد فعلته.', '🏁', 'abgeschlossen in der Zukunft'],
    ['wohl + Futur II', 'تخمين عن الماضي', 'Er wird es wohl vergessen haben.', 'ربّما نسيه.', '🕵️', '= Er hat es wahrscheinlich vergessen.']
  ],
  praepHinweis: 'werden له ثلاث وظائف: فعل أساسي (Ich werde Lehrer)، Futur (Ich werde lernen)، Passiv (Das Haus wird gebaut). انتبه إلى ما يأتي في آخر الجملة.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Zukunft oder Vermutung?', ar: 'مستقبل أم تخمين؟', niveau: 'B2', items: [
      { s: 'Ahmed ist nicht im Büro. Er wird wohl krank sein.', o: ['Vermutung', 'Zukunft', 'Versprechen'], a: 0, w: 'wohl ← Vermutung.' },
      { s: 'Ich werde dich nie vergessen.', o: ['Versprechen', 'Vermutung', 'Passiv'], a: 0, w: 'Versprechen.' },
      { s: 'Sie wird den Zug verpasst haben.', o: ['Vermutung über die Vergangenheit', 'Zukunft', 'Passiv'], a: 0, w: 'Futur II ← Vermutung.' },
      { s: 'Das Haus wird renoviert.', o: ['Passiv', 'Futur I', 'Vermutung'], a: 0, w: 'werden + Partizip II ← Passiv.' },
      { s: 'Im Jahr 2050 werden mehr Menschen in Städten leben.', o: ['Prognose', 'Vermutung über jetzt', 'Passiv'], a: 0, w: 'Prognose.' },
      { s: 'Meine Tochter wird Lehrerin.', o: ['werden als Vollverb', 'Futur I', 'Passiv'], a: 0, w: 'werden + Nomen.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze werden', ar: 'أكمل بـ werden', niveau: 'B2', items: [
      { s: 'Ich ___ dich morgen anrufen.', a: ['werde'], w: 'ich werde.' },
      { s: 'Du ___ das schon schaffen.', a: ['wirst'], w: 'du wirst.' },
      { s: 'Es ___ wohl gleich regnen.', a: ['wird'], w: 'es wird.' },
      { s: 'Wir ___ pünktlich da sein.', a: ['werden'], w: 'wir werden.' },
      { s: '___ ihr uns im Sommer besuchen?', a: ['Werdet', 'werdet'], w: 'ihr werdet.' },
      { s: 'Die Kinder ___ schon schlafen.', a: ['werden'], w: 'sie werden.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'Futur II', ar: 'Futur II', niveau: 'B2', items: [
      { s: 'Bis Freitag ___ ich das Buch gelesen haben.', o: ['werde', 'wird', 'habe'], a: 0, w: 'werde … gelesen haben.' },
      { s: 'Um acht Uhr wird er schon ___.', o: ['gegangen sein', 'gegangen haben', 'gehen sein'], a: 0, w: 'gehen ← sein.' },
      { s: 'Sie ist so glücklich. Sie wird die Prüfung ___.', o: ['bestanden haben', 'bestanden sein', 'bestehen haben'], a: 0, w: 'bestehen ← haben.' },
      { s: 'Die Tür ist offen. Jemand wird sie ___.', o: ['geöffnet haben', 'geöffnet sein', 'öffnen haben'], a: 0, w: 'öffnen ← haben.' },
      { s: 'Ich hoffe, dass wir bis Juli umgezogen ___.', o: ['sein werden', 'werden sein', 'haben werden'], a: 0, w: 'Nebensatz: sein werden.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Er', 'wird', 'wohl', 'im', 'Stau', 'stehen'], p: '.', alt: [], ar: 'ربّما هو عالق في الزحمة.', g: 'Futur I + wohl.' },
      { w: ['Bis', 'morgen', 'werde', 'ich', 'alles', 'erledigt', 'haben'], p: '.', alt: [], ar: 'حتى الغد سأكون قد أنجزت كلّ شيء.', g: 'Futur II.' },
      { w: ['Sie', 'wird', 'den', 'Termin', 'vergessen', 'haben'], p: '.', alt: [], ar: 'لا بدّ أنّها نسيت الموعد.', g: 'Futur II ← Vermutung.' },
      { w: ['Ich', 'werde', 'dir', 'bei', 'der', 'Arbeit', 'helfen'], p: '.', alt: [], ar: 'سأساعدك في العمل.', g: 'Futur I.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Ich wirde dich morgen besuchen.', f: 1, k: 'werde', w: 'ich werde.' },
      { s: 'Er wird wohl krank sind.', f: 4, k: 'sein', w: 'Infinitiv am Ende.' },
      { s: 'Bis Montag werde ich den Text geschrieben sein.', f: 7, k: 'haben', w: 'schreiben ← haben.' },
      { s: 'Um zehn wird der Bus schon abgefahren haben.', f: 7, k: 'sein', w: 'abfahren ← sein.' },
      { s: 'Du werdest das bestimmt schaffen.', f: 1, k: 'wirst', w: 'du wirst.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Pläne für die Zukunft', ar: 'خطط للمستقبل', niveau: 'B2', stimme: 'w',
      saetze: [
        'Nächsten Monat **beginne** ich meine Ausbildung als Pflegefachfrau in Stuttgart.',
        'Ich **werde** bestimmt viel **lernen** müssen, aber ich freue mich darauf.',
        'In drei Jahren **werde** ich die Ausbildung **abgeschlossen haben**.',
        'Dann **werde** ich hoffentlich eine feste Stelle in einem Krankenhaus **finden**.',
        'Meine Eltern in Kairo **werden** sehr stolz auf mich **sein**.'
      ],
      fragen: [
        { s: 'Was beginnt die Frau nächsten Monat?', o: ['eine Ausbildung', 'ein Studium', 'einen Sprachkurs'], a: 0, w: 'eine Ausbildung als Pflegefachfrau.' },
        { s: 'Wo macht sie die Ausbildung?', o: ['in Stuttgart', 'in Kairo', 'in Berlin'], a: 0, w: 'in Stuttgart.' },
        { s: 'Wann wird sie fertig sein?', o: ['in drei Jahren', 'in einem Jahr', 'nächsten Monat'], a: 0, w: 'in drei Jahren.' },
        { s: 'Wie werden ihre Eltern reagieren?', o: ['Sie werden stolz sein.', 'Sie werden traurig sein.', 'Sie werden es nicht wissen.'], a: 0, w: 'stolz.' }
      ] },
    { id: 'h2', titel: 'Wo ist Karim?', ar: 'أين كريم؟', niveau: 'B2', stimme: 'm',
      saetze: [
        'Karim ist noch nicht zum Training gekommen.',
        'Er **wird wohl** noch im Büro **sein**, er arbeitet oft lange.',
        'Oder er **wird** den Bus **verpasst haben**.',
        'Vielleicht **wird** er das Training auch **vergessen haben**.',
        'Ich rufe ihn an, dann **werden** wir es gleich **wissen**.'
      ],
      fragen: [
        { s: 'Wohin ist Karim nicht gekommen?', o: ['zum Training', 'zur Arbeit', 'zum Kurs'], a: 0, w: 'zum Training.' },
        { s: 'Was ist die erste Vermutung?', o: ['Er ist noch im Büro.', 'Er ist krank.', 'Er ist im Urlaub.'], a: 0, w: 'Er wird wohl noch im Büro sein.' },
        { s: 'Was vermutet der Sprecher über den Bus?', o: ['Karim hat ihn verpasst.', 'Der Bus ist kaputt.', 'Karim fährt nie Bus.'], a: 0, w: 'den Bus verpasst haben.' },
        { s: 'Was macht der Sprecher jetzt?', o: ['Er ruft Karim an.', 'Er geht nach Hause.', 'Er wartet eine Stunde.'], a: 0, w: 'Ich rufe ihn an.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich ___ dir morgen das Geld zurückgeben.', o: ['werde', 'wird', 'werden'], a: 0, w: 'ich werde.' },
    { typ: 'mc', s: 'Er ___ wohl noch schlafen.', o: ['wird', 'werdet', 'wirst'], a: 0, w: 'er wird.' },
    { typ: 'mc', s: 'Bis Sonntag werde ich die Wohnung ___.', o: ['gestrichen haben', 'gestrichen sein', 'streichen haben'], a: 0, w: 'Futur II mit haben.' },
    { typ: 'mc', s: 'Sie werden schon ___.', o: ['angekommen sein', 'angekommen haben', 'ankommen sein'], a: 0, w: 'ankommen ← sein.' },
    { typ: 'mc', s: 'Die Straße ist nass. Es wird ___.', o: ['geregnet haben', 'geregnet sein', 'regnen gehabt'], a: 0, w: 'Futur II ← Vermutung.' },
    { typ: 'mc', s: 'Was drückt „Er wird wohl zu Hause sein“ aus?', o: ['eine Vermutung', 'ein Versprechen', 'Passiv'], a: 0, w: 'wohl ← Vermutung.' },
    { typ: 'mc', s: 'Was ist Passiv?', o: ['Die Brücke wird gebaut.', 'Er wird kommen.', 'Sie wird Ärztin.'], a: 0, w: 'werden + Partizip II.' },
    { typ: 'mc', s: 'Ich bin sicher, dass du die Prüfung ___.', o: ['bestehen wirst', 'wirst bestehen', 'bestehen werdest'], a: 0, w: 'Nebensatz: werden am Ende.' },
    { typ: 'mc', s: 'Im Alltag sagt man für die Zukunft meistens:', o: ['Morgen fahre ich nach Bonn.', 'Morgen werde ich nach Bonn gefahren sein.', 'Morgen bin ich nach Bonn gefahren.'], a: 0, w: 'Präsens + Zeitangabe.' },
    { typ: 'mc', s: '___ ihr zur Hochzeit kommen?', o: ['Werdet', 'Wird', 'Werden'], a: 0, w: 'ihr werdet.' },
    { typ: 'mc', s: 'Er antwortet nicht. Er wird die E-Mail nicht ___.', o: ['gelesen haben', 'lesen haben', 'gelesen sein'], a: 0, w: 'Futur II.' },
    { typ: 'mc', s: 'In zehn Jahren ___ viele Autos elektrisch fahren.', o: ['werden', 'wird', 'worden'], a: 0, w: 'Plural ← werden.' },
    { typ: 'luecke', s: 'Du ___ sehen, alles wird gut.', a: ['wirst'], w: 'du wirst.' },
    { typ: 'luecke', s: 'Sie wird wohl im Urlaub ___. (sein)', a: ['sein'], w: 'Infinitiv.' },
    { typ: 'luecke', s: 'Bis Mittag werden wir alles vorbereitet ___.', a: ['haben'], w: 'Futur II mit haben.' },
    { typ: 'luecke', s: 'Um 9 Uhr wird der Film schon begonnen ___.', a: ['haben'], w: 'beginnen ← haben.' },
    { typ: 'luecke', s: 'Er wird nach Hause gegangen ___.', a: ['sein'], w: 'gehen ← sein.' },
    { typ: 'luecke', s: 'Wir ___ euch nächstes Jahr besuchen.', a: ['werden'], w: 'wir werden.' },
    { typ: 'luecke', s: 'Ich verspreche dir, ich ___ pünktlich sein.', a: ['werde'], w: 'ich werde.' },
    { typ: 'luecke', s: 'Er ist nicht da. Er ___ wohl krank sein.', a: ['wird'], w: 'er wird.' }
  ]
};
