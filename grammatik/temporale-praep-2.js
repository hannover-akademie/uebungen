/* Grammatiktrainer – Modul Temporale Präpositionen 2 (B1, Einheit 78)
   vor, nach, seit, ab, bis, während, innerhalb, binnen (B2) · über, für, in, gegen, zwischen temporal */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['temporale-praep-2'] = {
  id: 'temporale-praep-2', titel: 'Temporale Präpositionen 2', ar: 'حروف جرّ الزمن 2', niveau: 'B1',
  intro: 'في المستوى B1 نحتاج حروف جرّ زمنيّة أدقّ، مثل seit zwei Jahren (منذ سنتين) و in einer Woche (بعد أسبوع) و für drei Tage (لمدّة ثلاثة أيام) و über das Wochenende (طوال عطلة نهاية الأسبوع). كل حرف جرّ له حالة إعرابيّة ثابتة.',
  tabVerben: ['🔤', 'حروف الجرّ والحالة'],
  tabPraep: ['🧩', 'كلمات تختلط ببعضها'],
  verbenTitel: 'Temporale Präpositionen und ihr Kasus',
  verbenAr: 'حروف جرّ الزمن وحالتها الإعرابيّة',
  verbenText: 'في العمود الثالث الحالة الإعرابيّة: Dativ أو Akkusativ أو Genitiv.',
  verbenSuche: 'Präposition suchen … · ابحث عن حرف جرّ',
  praepTitel: 'Leicht verwechselt',
  praepAr: 'حروف جرّ تختلط ببعضها',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى حروف جرّ الزمن المكتوبة بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Mit Dativ: vor, nach, seit, ab, in, zwischen', ar: 'مع Dativ', svg: 'temp-praep-2',
      text: 'vor (قبل) و nach (بعد) و seit (منذ) و ab (ابتداءً من) و in (بعد / في) و zwischen (بين) يأتي بعدها Dativ.',
      bsp: [['**Vor dem** Essen wasche ich mir die Hände.', 'قبل الأكل أغسل يديّ.'],
            ['Ich wohne **seit einem** Jahr in Hannover.', 'أسكن في هانوفر منذ سنة.'],
            ['**Ab nächstem** Montag arbeite ich Vollzeit.', 'ابتداءً من الاثنين القادم أعمل بدوام كامل.'],
            ['Der Arzt hat **zwischen 8 und 12** Uhr Sprechstunde.', 'عند الطبيب ساعات استقبال بين 8 و 12.']] },
    { titel: 'seit oder vor?', ar: 'seit أم vor؟', svg: '',
      text: 'seit: شيء بدأ في الماضي وما زال مستمرًّا، والفعل غالبًا في Präsens. vor: شيء حدث مرّة واحدة في الماضي وانتهى، والفعل في Perfekt أو Präteritum.',
      bsp: [['Ich lerne **seit** drei Monaten Deutsch.', 'أتعلّم الألمانيّة منذ ثلاثة أشهر (وما زلت).'],
            ['Ich bin **vor** drei Monaten nach Deutschland gekommen.', 'جئت إلى ألمانيا قبل ثلاثة أشهر.']] },
    { titel: 'in oder nach?', ar: 'in أم nach؟', svg: '',
      text: 'in + مدّة: بعد مدّة من الآن (في المستقبل). nach + حدث: بعد حدث معيّن.',
      bsp: [['Der Kurs beginnt **in einer** Woche.', 'تبدأ الدورة بعد أسبوع (من الآن).'],
            ['**Nach dem** Kurs gehe ich einkaufen.', 'بعد الدورة أذهب للتسوّق.']] },
    { titel: 'Mit Akkusativ: für, über, bis, gegen', ar: 'مع Akkusativ', svg: '',
      text: 'für (لمدّة، للمستقبل) و über (طوال) و bis (حتّى) و gegen (حوالي، مع الساعة) يأتي بعدها Akkusativ. bis تأتي كثيرًا بدون أداة، أو مع zum / zur.',
      bsp: [['Ich fahre **für zwei** Wochen nach Ägypten.', 'سأسافر إلى مصر لمدّة أسبوعين.'],
            ['Wir bleiben **über das** Wochenende bei meiner Schwester.', 'نبقى عند أختي طوال عطلة نهاية الأسبوع.'],
            ['Das Büro ist **bis** Freitag geschlossen.', 'المكتب مغلق حتّى الجمعة.'],
            ['Ich komme **gegen** 18 Uhr.', 'سآتي حوالي الساعة السادسة مساءً.']] },
    { titel: 'Mit Genitiv: während, innerhalb', ar: 'مع Genitiv', svg: '',
      text: 'während (أثناء) و innerhalb (خلال) يأتي بعدهما Genitiv. binnen بمعنى innerhalb، وهي رسميّة (B2).',
      bsp: [['**Während des** Urlaubs habe ich viel gelesen.', 'أثناء الإجازة قرأت كثيرًا.'],
            ['Bitte antworten Sie **innerhalb einer** Woche.', 'من فضلك ردّ خلال أسبوع.'],
            ['Die Ware wird **binnen** drei Tagen geliefert. (B2)', 'تُسلّم البضاعة خلال ثلاثة أيام.']] }
  ],

  tabellen: [
    { titel: 'Präposition und Kasus', ar: 'حرف الجرّ والحالة',
      kopf: ['Dativ', 'Akkusativ', 'Genitiv'],
      zeilen: [['**vor** dem Essen', '**für** einen Monat', '**während** des Kurses'], ['**nach** der Arbeit', '**über** das Wochenende', '**innerhalb** einer Woche'], ['**seit** einem Jahr', '**bis** nächsten Montag', '**außerhalb** der Sprechzeiten'], ['**ab** dem 1. Mai', '**gegen** Mittag', ''], ['**in** einer Stunde', '', ''], ['**zwischen** den Terminen', '', '']] },
    { titel: 'Zeitpunkt oder Zeitraum?', ar: 'نقطة زمنيّة أم مدّة؟',
      kopf: ['Frage', 'Präposition', 'Beispiel'],
      zeilen: [['Seit wann?', '**seit**', 'seit Januar'], ['Ab wann?', '**ab**', 'ab morgen'], ['Bis wann?', '**bis**', 'bis Freitag'], ['Wie lange (Zukunft)?', '**für**', 'für zwei Wochen'], ['Wann (ab jetzt)?', '**in**', 'in drei Tagen'], ['Wann (in der Vergangenheit)?', '**vor**', 'vor drei Tagen']] }
  ],

  // [Präposition, Arabisch, Kasus, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['vor', 'قبل', 'Dativ', '**Vor dem** Frühstück trinke ich Wasser.', 'قبل الفطور أشرب ماء.'],
      ['nach', 'بعد', 'Dativ', '**Nach der** Arbeit gehe ich nach Hause.', 'بعد العمل أذهب إلى البيت.'],
      ['bis', 'حتّى', 'Akkusativ', 'Ich arbeite **bis** 17 Uhr.', 'أعمل حتّى الخامسة.']
    ],
    a2: [
      ['seit', 'منذ', 'Dativ', 'Ich wohne **seit zwei** Jahren hier.', 'أسكن هنا منذ سنتين.'],
      ['ab', 'ابتداءً من', 'Dativ', '**Ab nächster** Woche habe ich Urlaub.', 'ابتداءً من الأسبوع القادم عندي إجازة.'],
      ['in', 'بعد (مدّة)', 'Dativ', 'Der Zug kommt **in zehn** Minuten.', 'يصل القطار بعد عشر دقائق.'],
      ['für', 'لمدّة', 'Akkusativ', 'Ich bleibe **für eine** Woche.', 'أبقى لمدّة أسبوع.']
    ],
    b1: [
      ['über', 'طوال', 'Akkusativ', 'Wir fahren **über das** Wochenende weg.', 'نسافر طوال عطلة نهاية الأسبوع.'],
      ['gegen', 'حوالي', 'Akkusativ', 'Ich bin **gegen** 20 Uhr zu Hause.', 'أكون في البيت حوالي الثامنة.'],
      ['zwischen', 'بين', 'Dativ', '**Zwischen den** Feiertagen ist das Amt geschlossen.', 'بين أيّام العطل يكون المكتب مغلقًا.'],
      ['während', 'أثناء', 'Genitiv', '**Während des** Gesprächs hat er geschwiegen.', 'أثناء الحديث ظلّ صامتًا.'],
      ['innerhalb', 'خلال', 'Genitiv', 'Zahlen Sie **innerhalb eines** Monats.', 'ادفع خلال شهر.'],
      ['außerhalb', 'خارج', 'Genitiv', '**Außerhalb der** Sprechzeiten rufen Sie bitte die 116 117 an.', 'خارج ساعات الاستقبال اتّصل بالرقم 116 117.'],
      ['bis zu', 'حتّى', 'Dativ (zum / zur)', 'Bitte bleiben Sie **bis zum** Ende.', 'من فضلك ابقَ حتّى النهاية.'],
      ['von … an', 'من … فصاعدًا', 'Dativ', '**Von** heute **an** rauche ich nicht mehr.', 'من اليوم فصاعدًا لن أدخّن.'],
      ['binnen', 'خلال (رسمي)', 'Dativ / Genitiv (B2)', 'Die Antwort kommt **binnen** einer Woche.', 'يصل الرد خلال أسبوع.']
    ]
  },

  // [Wort, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['seit', 'منذ (وما زال)', 'Ich lerne **seit** einem Jahr.', 'أتعلّم منذ سنة.', '⏳', 'bis heute'],
    ['vor', 'قبل (انتهى)', 'Ich kam **vor** einem Jahr.', 'جئت قبل سنة.', '⏮️', 'vorbei'],
    ['in', 'بعد (من الآن)', 'Ich komme **in** einer Stunde.', 'آتي بعد ساعة.', '⏭️', 'Zukunft'],
    ['nach', 'بعد (حدث)', '**Nach** dem Termin rufe ich an.', 'بعد الموعد أتّصل.', '➡️', 'nach + Ereignis'],
    ['für', 'لمدّة', 'Ich fahre **für** zwei Wochen weg.', 'أسافر لمدّة أسبوعين.', '📅', 'Akkusativ'],
    ['ab', 'ابتداءً من', '**Ab** Montag gilt der neue Plan.', 'ابتداءً من الاثنين تسري الخطّة الجديدة.', '▶️', 'Beginn']
  ],
  praepHinweis: 'خطأ شائع: لا تقل Ich bin seit einem Jahr gekommen. الصحيح: Ich bin vor einem Jahr gekommen. ونقول: Ich wohne seit einem Jahr hier.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'seit, vor oder in?', ar: 'اختر seit أو vor أو in', niveau: 'B1', items: [
      { s: 'Ich wohne ___ drei Jahren in Deutschland.', o: ['seit', 'vor', 'in'], a: 0, w: 'bis heute ← seit.' },
      { s: 'Ich bin ___ drei Jahren nach Deutschland gekommen.', o: ['vor', 'seit', 'in'], a: 0, w: 'vorbei ← vor.' },
      { s: 'Der Kurs beginnt ___ einer Woche.', o: ['in', 'vor', 'seit'], a: 0, w: 'Zukunft ← in.' },
      { s: 'Mein Sohn geht ___ September in die Schule.', o: ['seit', 'vor', 'in'], a: 0, w: 'bis heute ← seit.' },
      { s: '___ zwei Tagen habe ich meinen Pass verloren.', o: ['Vor', 'Seit', 'In'], a: 0, w: 'vorbei ← vor.' },
      { s: 'Der Bus kommt ___ fünf Minuten.', o: ['in', 'vor', 'seit'], a: 0, w: 'Zukunft ← in.' },
      { s: 'Ich warte schon ___ einer Stunde auf dich!', o: ['seit', 'vor', 'in'], a: 0, w: 'bis jetzt ← seit.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze die Präposition', ar: 'أكمل بحرف الجرّ المناسب', niveau: 'B1', items: [
      { s: 'Ich fahre ___ zwei Wochen nach Kairo. (Dauer, Zukunft)', a: ['für'], w: 'für + Zeitraum.' },
      { s: 'Wir bleiben ___ das Wochenende bei Freunden. (die ganze Zeit)', a: ['über'], w: 'über das Wochenende.' },
      { s: 'Das Geschäft ist ___ Montag wieder geöffnet. (Beginn)', a: ['ab'], w: 'ab = Beginn.' },
      { s: 'Ich komme ___ 19 Uhr, ungefähr. (ca.)', a: ['gegen'], w: 'gegen + Uhrzeit.' },
      { s: 'Bitte schicken Sie das Formular ___ einer Woche zurück. (Frist)', a: ['innerhalb'], w: 'innerhalb + Genitiv.' },
      { s: '___ der Arbeit gehe ich ins Fitnessstudio. (danach)', a: ['Nach'], w: 'nach + Ereignis.' },
      { s: '___ des Gesprächs darf man nicht telefonieren. (gleichzeitig)', a: ['Während'], w: 'während + Genitiv.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'Welcher Kasus folgt?', ar: 'صنّف حسب الحالة الإعرابيّة', niveau: 'B1',
      gruppen: ['Dativ', 'Akkusativ', 'Genitiv'], items: [
      { s: '*seit* einem Jahr', a: 0, w: 'seit + Dativ.' },
      { s: '*vor* dem Essen', a: 0, w: 'vor + Dativ.' },
      { s: '*ab* dem 1. Juni', a: 0, w: 'ab + Dativ.' },
      { s: '*für* einen Monat', a: 1, w: 'für + Akkusativ.' },
      { s: '*über* das Wochenende', a: 1, w: 'über + Akkusativ.' },
      { s: '*gegen* Mittag', a: 1, w: 'gegen + Akkusativ.' },
      { s: '*während* des Urlaubs', a: 2, w: 'während + Genitiv.' },
      { s: '*innerhalb* eines Monats', a: 2, w: 'innerhalb + Genitiv.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde Zeitangaben', ar: 'رتّب الكلمات', niveau: 'B1', items: [
      { w: ['Ich', 'lerne', 'seit', 'einem', 'Jahr', 'Deutsch'], p: '.', alt: [], ar: 'أتعلّم الألمانيّة منذ سنة.', g: 'seit + Dativ.' },
      { w: ['Vor', 'zwei', 'Wochen', 'habe', 'ich', 'die', 'Prüfung', 'gemacht'], p: '.', alt: [], ar: 'قبل أسبوعين أدّيت الامتحان.', g: 'vor + Perfekt.' },
      { w: ['Ab', 'nächstem', 'Monat', 'arbeite', 'ich', 'in', 'einer', 'Bäckerei'], p: '.', alt: [], ar: 'ابتداءً من الشهر القادم أعمل في مخبز.', g: 'ab + Dativ.' },
      { w: ['Wir', 'fahren', 'für', 'drei', 'Wochen', 'nach', 'Ägypten'], p: '.', alt: [], ar: 'نسافر إلى مصر لمدّة ثلاثة أسابيع.', g: 'für + Zeitraum.' },
      { w: ['Während', 'des', 'Urlaubs', 'habe', 'ich', 'viel', 'geschlafen'], p: '.', alt: [], ar: 'أثناء الإجازة نمت كثيرًا.', g: 'während + Genitiv.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Ich bin seit zwei Jahren nach Deutschland gekommen.', f: 2, k: 'vor', w: 'einmal, vorbei ← vor.' },
      { s: 'Ich wohne vor einem Jahr in dieser Wohnung.', f: 2, k: 'seit', w: 'bis heute ← seit.' },
      { s: 'Wir bleiben über dem Wochenende bei meiner Tante.', f: 3, k: 'das', w: 'über + Akkusativ: über das Wochenende.' },
      { s: 'Ich lerne seit einen Monat Deutsch.', f: 3, k: 'einem', w: 'seit + Dativ.' },
      { s: 'Während dem Urlaubs habe ich viel gelesen.', f: 1, k: 'des', w: 'während + Genitiv.' },
      { s: 'Wir fahren für einem Monat nach Kairo.', f: 3, k: 'einen', w: 'für + Akkusativ.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Meine Zeit in Deutschland', ar: 'وقتي في ألمانيا', niveau: 'B1', stimme: 'm',
      saetze: [
        'Ich bin **vor** vier Jahren aus Alexandria nach Deutschland gekommen.',
        '**Seit** zwei Jahren wohne ich mit meiner Familie in Hannover.',
        '**Während des** ersten Jahres habe ich einen Integrationskurs gemacht.',
        '**Nach dem** Kurs habe ich eine Stelle in einem Lager gefunden.',
        '**Ab** nächstem Monat mache ich eine Ausbildung als Elektriker.',
        'Im Sommer fliegen wir **für** drei Wochen nach Ägypten.',
        '**In** zwei Monaten ist es so weit, und die Kinder freuen sich schon sehr.'
      ],
      fragen: [
        { s: 'Wann ist er nach Deutschland gekommen?', o: ['vor vier Jahren', 'vor zwei Jahren', 'vor einem Jahr'], a: 0, w: 'vor vier Jahren.' },
        { s: 'Seit wann wohnt er in Hannover?', o: ['seit zwei Jahren', 'seit vier Jahren', 'seit einem Monat'], a: 0, w: 'Seit zwei Jahren.' },
        { s: 'Was macht er ab nächstem Monat?', o: ['eine Ausbildung', 'einen Deutschkurs', 'Urlaub'], a: 0, w: 'Ausbildung als Elektriker.' },
        { s: 'Wie lange fliegt die Familie nach Ägypten?', o: ['für drei Wochen', 'für zwei Monate', 'für eine Woche'], a: 0, w: 'für drei Wochen.' }
      ] },
    { id: 'h2', titel: 'Anrufbeantworter der Arztpraxis', ar: 'الرد الآلي في عيادة الطبيب', niveau: 'B1', stimme: 'w',
      saetze: [
        'Guten Tag, Sie sind mit der Praxis Dr. Becker verbunden.',
        'Unsere Praxis ist **vom** 23. Dezember **bis zum** 2. Januar geschlossen.',
        '**Ab dem** 3. Januar sind wir wieder für Sie da.',
        'Unsere Sprechzeiten sind montags bis freitags **zwischen** 8 **und** 12 Uhr.',
        '**Außerhalb der** Sprechzeiten wählen Sie bitte die Nummer 116 117.',
        'Rezepte sind **innerhalb von** zwei Tagen fertig.',
        'Wir wünschen Ihnen schöne Feiertage.'
      ],
      fragen: [
        { s: 'Bis wann ist die Praxis geschlossen?', o: ['bis zum 2. Januar', 'bis zum 23. Dezember', 'bis zum 3. Januar'], a: 0, w: 'bis zum 2. Januar.' },
        { s: 'Ab wann ist die Praxis wieder geöffnet?', o: ['ab dem 3. Januar', 'ab dem 2. Januar', 'ab Montag'], a: 0, w: 'Ab dem 3. Januar.' },
        { s: 'Wann sind die Sprechzeiten?', o: ['zwischen 8 und 12 Uhr', 'zwischen 12 und 18 Uhr', 'den ganzen Tag'], a: 0, w: 'zwischen 8 und 12 Uhr.' },
        { s: 'Wann sind Rezepte fertig?', o: ['innerhalb von zwei Tagen', 'nach einer Woche', 'sofort'], a: 0, w: 'innerhalb von zwei Tagen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich lebe ___ fünf Jahren in Berlin.', o: ['seit', 'vor', 'für'], a: 0, w: 'bis heute ← seit.' },
    { typ: 'mc', s: 'Er hat ___ einer Woche angerufen.', o: ['vor', 'seit', 'in'], a: 0, w: 'vorbei ← vor.' },
    { typ: 'mc', s: 'Das Essen ist ___ zehn Minuten fertig.', o: ['in', 'vor', 'seit'], a: 0, w: 'Zukunft ← in.' },
    { typ: 'mc', s: 'Wir mieten die Wohnung ___ ein Jahr.', o: ['für', 'seit', 'vor'], a: 0, w: 'Zeitraum ← für.' },
    { typ: 'mc', s: 'Seit ___ Monat habe ich eine neue Arbeit.', o: ['einem', 'einen', 'eines'], a: 0, w: 'seit + Dativ.' },
    { typ: 'mc', s: 'Während ___ Kurses mache ich Notizen.', o: ['des', 'dem', 'den'], a: 0, w: 'während + Genitiv.' },
    { typ: 'mc', s: 'Wir fahren über ___ Feiertage zu meinen Eltern.', o: ['die', 'den', 'der'], a: 0, w: 'über + Akkusativ (Plural).' },
    { typ: 'mc', s: 'Ich komme ___ Mittag, so um zwölf.', o: ['gegen', 'seit', 'vor'], a: 0, w: 'ungefähr ← gegen.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Ich bin vor zwei Jahren umgezogen.', 'Ich bin seit zwei Jahren umgezogen.', 'Ich bin in zwei Jahren umgezogen.'], a: 0, w: 'vorbei ← vor.' },
    { typ: 'mc', s: '___ dem 1. März gilt der neue Fahrplan.', o: ['Ab', 'Seit', 'Für'], a: 0, w: 'Beginn ← ab.' },
    { typ: 'mc', s: 'Bitte zahlen Sie ___ einer Woche.', o: ['innerhalb', 'seit', 'vor'], a: 0, w: 'Frist ← innerhalb.' },
    { typ: 'mc', s: 'Das Büro ist ___ Freitag geschlossen.', o: ['bis', 'seit', 'für'], a: 0, w: 'Ende ← bis.' },
    { typ: 'luecke', s: 'Ich lerne ___ einem Jahr Deutsch. (bis heute)', a: ['seit'], w: 'seit.' },
    { typ: 'luecke', s: 'Ich bin ___ einem Jahr nach Deutschland gekommen. (vorbei)', a: ['vor'], w: 'vor.' },
    { typ: 'luecke', s: 'Der Zug fährt ___ fünf Minuten ab. (ab jetzt)', a: ['in'], w: 'in.' },
    { typ: 'luecke', s: 'Wir fahren ___ zwei Wochen in Urlaub. (Dauer)', a: ['für'], w: 'für.' },
    { typ: 'luecke', s: '___ der Arbeit gehe ich einkaufen. (danach)', a: ['Nach'], w: 'nach.' },
    { typ: 'luecke', s: 'Vor ___ Essen wasche ich mir die Hände.', a: ['dem'], w: 'vor + Dativ: dem Essen.' },
    { typ: 'luecke', s: 'Ich bleibe ___ das Wochenende hier. (die ganze Zeit)', a: ['über'], w: 'über das Wochenende.' },
    { typ: 'luecke', s: 'Während ___ Reise habe ich viele Fotos gemacht.', a: ['der'], w: 'die Reise ← der Reise.' }
  ]
};
