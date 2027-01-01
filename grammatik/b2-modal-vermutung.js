/* Grammatiktrainer – Modul Modalverben: Vermutungen über die Gegenwart (B2)
   Sicherheitsskala: muss (fast sicher), dürfte (wahrscheinlich), kann/könnte (möglich), kann nicht (unmöglich); Alternativen mit Adverbien (bestimmt, wahrscheinlich, vielleicht) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-modal-vermutung'] = {
  id: 'b2-modal-vermutung', titel: 'Modalverben: Vermutungen über die Gegenwart', ar: 'أفعال الكيفية للتخمين عن الحاضر', niveau: 'B2',
  intro: 'أفعال الكيفية لا تعبّر فقط عن القدرة أو الواجب، بل أيضًا عن درجة اليقين: Er muss krank sein = أنا شبه متأكّد. Er dürfte krank sein = محتمل جدًّا. Er könnte krank sein = ممكن. Er kann nicht krank sein = مستحيل. وكلّ درجة لها ظرف مقابل: bestimmt، wahrscheinlich، vielleicht.',
  tabVerben: ['🌡️', 'درجات اليقين'],
  tabPraep: ['🔁', 'ظروف بديلة'],
  verbenTitel: 'Vermutungen mit Modalverben',
  verbenAr: 'تخمينات بأفعال الكيفية',
  verbenText: 'العمود الثالث يبيّن درجة اليقين.',
  verbenSuche: 'Beispiel suchen … · ابحث عن مثال',
  praepTitel: 'Modalverb = Adverb',
  praepAr: 'فعل الكيفية والظرف المقابل له',
  praepSvg: '',
  hoerenInfo: 'استمع إلى الحوار، وانتبه: ما مدى تأكّد المتحدّث؟ ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'müssen: fast sicher', ar: 'müssen: شبه متأكّد (90%)', svg: '',
      text: 'عندنا دليل قويّ. المعنى: bestimmt / sicher / ganz sicher.',
      bsp: [['Das Licht ist an. Sie **muss** zu Hause **sein**.', 'النور مضاء. لا بدّ أنّها في البيت.'],
            ['Er hat den ganzen Tag gearbeitet. Er **muss** sehr müde **sein**.', 'عمل طوال اليوم. لا بدّ أنّه متعب جدًّا.']] },
    { titel: 'dürfte: wahrscheinlich', ar: 'dürfte: غالبًا (75%)', svg: '',
      text: 'dürfte (Konjunktiv II من dürfen) = wahrscheinlich / vermutlich. يُستخدم كثيرًا في الأخبار والنصوص الرسمية.',
      bsp: [['Das Paket **dürfte** morgen **ankommen**.', 'غالبًا سيصل الطرد غدًا.'],
            ['Die Reparatur **dürfte** etwa 200 Euro **kosten**.', 'غالبًا سيكلّف الإصلاح حوالي 200 يورو.']] },
    { titel: 'können / könnte: möglich', ar: 'können / könnte: ممكن (50%)', svg: '',
      text: 'kann أو könnte = vielleicht / möglicherweise. könnte أقلّ تأكيدًا قليلًا.',
      bsp: [['Er ist noch nicht da. Er **könnte** im Stau **stehen**.', 'لم يصل بعد. ربّما هو عالق في الزحمة.'],
            ['Das **kann** schon **sein**.', 'هذا ممكن.']] },
    { titel: 'kann nicht: unmöglich', ar: 'kann nicht: مستحيل (0%)', svg: '',
      text: 'kann nicht / kann kein = ich bin sicher, dass es nicht so ist. لاحظ: muss nicht تعني «ليس بالضرورة»، وليس «مستحيل».',
      bsp: [['Das **kann** nicht **stimmen**! Ich habe ihn gerade gesehen.', 'هذا لا يمكن أن يكون صحيحًا! رأيته للتوّ.'],
            ['Teuer **muss** nicht immer gut **sein**.', 'الغالي ليس بالضرورة جيّدًا دائمًا.']] },
    { titel: 'Die Skala', ar: 'سلّم اليقين', svg: '',
      text: 'من الأقوى إلى الأضعف: muss (90%) → dürfte (75%) → kann (50%) → könnte (40%) → kann nicht (0%). في الجملة الفرعية: …, dass er krank sein muss.',
      bsp: [['Ich glaube, dass sie im Urlaub sein **muss**.', 'أظنّ أنّها لا بدّ في إجازة.'],
            ['Ich denke, dass das Paket morgen ankommen **dürfte**.', 'أظنّ أنّ الطرد غالبًا سيصل غدًا.']] }
  ],

  tabellen: [
    { titel: 'Die Sicherheitsskala', ar: 'سلّم درجات اليقين',
      kopf: ['Sicherheit', 'Modalverb', 'Adverb', 'Beispiel'],
      zeilen: [['90 %', 'muss', 'bestimmt, sicher', 'Er muss zu Hause sein.'], ['75 %', 'dürfte', 'wahrscheinlich, vermutlich', 'Er dürfte zu Hause sein.'], ['50 %', 'kann', 'vielleicht', 'Er kann zu Hause sein.'], ['40 %', 'könnte', 'möglicherweise', 'Er könnte zu Hause sein.'], ['0 %', 'kann nicht', 'auf keinen Fall', 'Er kann nicht zu Hause sein.']] },
    { titel: 'Modalverb oder Adverb?', ar: 'فعل كيفية أم ظرف؟',
      kopf: ['mit Modalverb', 'mit Adverb'],
      zeilen: [['Sie muss krank sein.', 'Sie ist bestimmt krank.'], ['Das dürfte teuer sein.', 'Das ist wahrscheinlich teuer.'], ['Er könnte recht haben.', 'Er hat vielleicht recht.'], ['Das kann nicht wahr sein.', 'Das ist auf keinen Fall wahr.']] }
  ],

  // [Satz, Arabisch, Sicherheit, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['Er muss krank sein.', 'لا بدّ أنّه مريض.', '90 %', 'Er hustet die ganze Zeit. Er **muss** krank **sein**.', 'يسعل طوال الوقت. لا بدّ أنّه مريض.'],
      ['Sie kann zu Hause sein.', 'ربّما هي في البيت.', '50 %', 'Ruf sie an, sie **kann** zu Hause **sein**.', 'اتّصل بها، ربّما هي في البيت.'],
      ['Das kann nicht sein.', 'هذا مستحيل.', '0 %', 'Du bist schon 40? Das **kann** nicht **sein**!', 'عمرك 40 سنة؟ هذا مستحيل!'],
      ['Er ist bestimmt müde.', 'بالتأكيد هو متعب.', 'Adverb 90 %', 'Er ist **bestimmt** müde nach der Reise.', 'بالتأكيد هو متعب بعد السفر.'],
      ['Sie ist vielleicht im Büro.', 'ربّما هي في المكتب.', 'Adverb 50 %', 'Sie ist **vielleicht** noch im Büro.', 'ربّما هي ما زالت في المكتب.'],
      ['Das ist wahrscheinlich richtig.', 'غالبًا هذا صحيح.', 'Adverb 75 %', 'Deine Antwort ist **wahrscheinlich** richtig.', 'غالبًا إجابتك صحيحة.']
    ],
    b2: [
      ['Das dürfte teuer sein.', 'غالبًا هذا غالٍ.', '75 %', 'Eine Wohnung im Zentrum **dürfte** sehr teuer **sein**.', 'شقّة في وسط المدينة غالبًا غالية جدًّا.'],
      ['Er könnte recht haben.', 'ربّما هو محقّ.', '40 %', 'Hör ihm zu, er **könnte** recht **haben**.', 'استمع إليه، ربّما هو محقّ.'],
      ['Das muss ein Fehler sein.', 'لا بدّ أنّ هذا خطأ.', '90 %', 'Die Rechnung ist viel zu hoch. Das **muss** ein Fehler **sein**.', 'الفاتورة عالية جدًّا. لا بدّ أنّ هذا خطأ.'],
      ['Sie dürfte bald kommen.', 'غالبًا ستأتي قريبًا.', '75 %', 'Der Zug ist pünktlich, sie **dürfte** bald **kommen**.', 'القطار في موعده، غالبًا ستأتي قريبًا.'],
      ['Das kann kein Zufall sein.', 'لا يمكن أن تكون صدفة.', '0 %', 'Schon wieder er? Das **kann** kein Zufall **sein**.', 'هو مرّة أخرى؟ لا يمكن أن تكون صدفة.'],
      ['Das muss nicht stimmen.', 'ليس بالضرورة صحيحًا.', 'nicht unbedingt', 'Was im Internet steht, **muss** nicht **stimmen**.', 'ما يُكتب على الإنترنت ليس بالضرورة صحيحًا.'],
      ['Es könnte regnen.', 'ربّما تمطر.', '40 %', 'Nimm einen Schirm mit, es **könnte** regnen.', 'خذ مظلّة معك، ربّما تمطر.'],
      ['Er dürfte um die 50 sein.', 'غالبًا عمره حوالي 50.', '75 %', 'Der neue Chef **dürfte** um die 50 **sein**.', 'المدير الجديد غالبًا عمره حوالي 50 سنة.']
    ]
  },

  // [Modalverb, Arabisch, Adverb, Adverb AR, Symbol, Hinweis]
  praep: [
    ['muss', 'لا بدّ', 'bestimmt, sicher, ganz sicher', 'بالتأكيد', '🔴', '90 %'],
    ['dürfte', 'غالبًا', 'wahrscheinlich, vermutlich', 'على الأرجح', '🟠', '75 %, oft in Medien'],
    ['kann', 'ممكن', 'vielleicht', 'ربّما', '🟡', '50 %'],
    ['könnte', 'قد يكون', 'möglicherweise, eventuell', 'من الممكن', '🟢', '40 %'],
    ['kann nicht', 'مستحيل', 'auf keinen Fall, sicher nicht', 'مستحيل', '⚫', '0 %'],
    ['muss nicht', 'ليس بالضرورة', 'nicht unbedingt', 'ليس بالضرورة', '⚪', 'nicht = unmöglich!']
  ],
  praepHinweis: 'لا تخلط: Er kann nicht krank sein = مستحيل أن يكون مريضًا. Er muss nicht krank sein = ليس بالضرورة أن يكون مريضًا.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Wie sicher ist der Sprecher?', ar: 'ما مدى تأكّد المتحدّث؟', niveau: 'B2', items: [
      { s: 'Sie muss im Urlaub sein.', o: ['fast sicher', 'möglich', 'unmöglich'], a: 0, w: 'muss ← 90 %.' },
      { s: 'Er könnte noch schlafen.', o: ['möglich', 'fast sicher', 'unmöglich'], a: 0, w: 'könnte ← möglich.' },
      { s: 'Das kann nicht wahr sein.', o: ['unmöglich', 'wahrscheinlich', 'möglich'], a: 0, w: 'kann nicht ← 0 %.' },
      { s: 'Das Konzert dürfte ausverkauft sein.', o: ['wahrscheinlich', 'unmöglich', 'sicher nicht'], a: 0, w: 'dürfte ← 75 %.' },
      { s: 'Das muss nicht teuer sein.', o: ['nicht unbedingt teuer', 'sicher nicht teuer', 'sicher teuer'], a: 0, w: 'muss nicht ← nicht unbedingt.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Welches Modalverb passt?', ar: 'أيّ فعل كيفية يناسب؟', niveau: 'B2', items: [
      { s: 'Sie hat Fieber und Husten. Sie ___ krank sein. (90 %)', o: ['muss', 'könnte', 'kann nicht'], a: 0, w: '90 % ← muss.' },
      { s: 'Nimm eine Jacke mit, es ___ kalt werden. (40 %)', o: ['könnte', 'muss', 'kann nicht'], a: 0, w: '40 % ← könnte.' },
      { s: 'Er war gestern noch gesund. Er ___ nicht im Krankenhaus sein. (0 %)', o: ['kann', 'muss', 'dürfte'], a: 0, w: '0 % ← kann nicht.' },
      { s: 'Die Preise ___ im nächsten Jahr steigen. (75 %)', o: ['dürften', 'müssen nicht', 'können nicht'], a: 0, w: '75 % ← dürften.' },
      { s: 'Der Laden ist dunkel. Er ___ schon geschlossen sein. (90 %)', o: ['muss', 'könnte', 'darf'], a: 0, w: '90 % ← muss.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'Modalverb → Adverb', ar: 'من فعل الكيفية إلى الظرف', niveau: 'B2', items: [
      { s: 'Er muss zu Hause sein. = Er ist ___ zu Hause.', o: ['bestimmt', 'vielleicht', 'auf keinen Fall'], a: 0, w: 'muss ← bestimmt.' },
      { s: 'Sie könnte recht haben. = Sie hat ___ recht.', o: ['vielleicht', 'sicher', 'bestimmt'], a: 0, w: 'könnte ← vielleicht.' },
      { s: 'Das dürfte teuer sein. = Das ist ___ teuer.', o: ['wahrscheinlich', 'auf keinen Fall', 'sicher nicht'], a: 0, w: 'dürfte ← wahrscheinlich.' },
      { s: 'Das kann nicht stimmen. = Das stimmt ___.', o: ['auf keinen Fall', 'vielleicht', 'wahrscheinlich'], a: 0, w: 'kann nicht ← auf keinen Fall.' },
      { s: 'Er ist vielleicht krank. = Er ___ krank sein.', o: ['kann', 'muss', 'kann nicht'], a: 0, w: 'vielleicht ← kann.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Das', 'Paket', 'dürfte', 'morgen', 'ankommen'], p: '.', alt: [], ar: 'غالبًا سيصل الطرد غدًا.', g: 'dürfte ← 75 %.' },
      { w: ['Das', 'kann', 'kein', 'Zufall', 'sein'], p: '.', alt: [], ar: 'لا يمكن أن تكون صدفة.', g: 'kann kein ← 0 %.' },
      { w: ['Er', 'muss', 'sehr', 'müde', 'sein'], p: '.', alt: [], ar: 'لا بدّ أنّه متعب جدًّا.', g: 'muss ← 90 %.' },
      { w: ['Es', 'könnte', 'heute', 'Abend', 'regnen'], p: '.', alt: [], ar: 'ربّما تمطر هذا المساء.', g: 'könnte ← möglich.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Sie hat gerade angerufen, also muss sie nicht im Flugzeug sein.', f: 5, k: 'kann', w: 'unmöglich ← kann nicht.' },
      { s: 'Er hustet ständig. Er könnte nicht gesund sein.', f: 4, k: 'kann', w: 'unmöglich ← kann nicht.' },
      { s: 'Das Restaurant ist immer voll, das Essen muss gut sind.', f: 9, k: 'sein', w: 'Infinitiv am Ende.' },
      { s: 'Die Reparatur durfte etwa 100 Euro kosten.', f: 2, k: 'dürfte', w: 'Vermutung ← dürfte.' },
      { s: 'Nimm den Schirm mit, es musst regnen.', f: 5, k: 'könnte', w: 'möglich ← könnte.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Wer ist das?', ar: 'من هذا؟', niveau: 'B2', stimme: 'w',
      saetze: [
        'Schau mal, der Mann dort drüben mit dem Anzug!',
        'Er **dürfte** etwa 40 Jahre alt **sein**.',
        'Er telefoniert die ganze Zeit, er **muss** sehr beschäftigt **sein**.',
        'Vielleicht ist er der neue Chef, er **könnte** aber auch ein Kunde **sein**.',
        'Ein Tourist **kann** er nicht **sein**, er hat eine Firmenkarte.'
      ],
      fragen: [
        { s: 'Wie alt ist der Mann wahrscheinlich?', o: ['etwa 40', 'etwa 20', 'etwa 60'], a: 0, w: 'Er dürfte etwa 40 sein.' },
        { s: 'Warum muss er beschäftigt sein?', o: ['Er telefoniert die ganze Zeit.', 'Er rennt.', 'Er schreibt.'], a: 0, w: 'Er telefoniert die ganze Zeit.' },
        { s: 'Was ist möglich?', o: ['Er ist der Chef oder ein Kunde.', 'Er ist ein Tourist.', 'Er ist ein Schüler.'], a: 0, w: 'Chef oder Kunde.' },
        { s: 'Was ist unmöglich?', o: ['Er ist ein Tourist.', 'Er ist ein Kunde.', 'Er ist der Chef.'], a: 0, w: 'Ein Tourist kann er nicht sein.' }
      ] },
    { id: 'h2', titel: 'Die Wohnungsbesichtigung', ar: 'معاينة الشقّة', niveau: 'B2', stimme: 'm',
      saetze: [
        'Die Wohnung ist groß und hell, sie **muss** sehr beliebt **sein**.',
        'Die Miete **dürfte** über 900 Euro **liegen**.',
        'Die Nachbarn **könnten** laut **sein**, weil eine Kneipe im Haus ist.',
        'Aber die Lage **kann** nicht besser **sein**: direkt neben der U-Bahn.',
        'Viele Bewerber heißt aber nicht, dass wir keine Chance haben. Das **muss** nicht so **sein**.'
      ],
      fragen: [
        { s: 'Wie ist die Wohnung?', o: ['groß und hell', 'klein und dunkel', 'alt und kalt'], a: 0, w: 'groß und hell.' },
        { s: 'Wie hoch ist die Miete wahrscheinlich?', o: ['über 900 Euro', 'unter 500 Euro', 'genau 700 Euro'], a: 0, w: 'Sie dürfte über 900 Euro liegen.' },
        { s: 'Warum könnten die Nachbarn laut sein?', o: ['Im Haus ist eine Kneipe.', 'Es gibt viele Kinder.', 'Die Wände sind dünn.'], a: 0, w: 'eine Kneipe im Haus.' },
        { s: 'Wie ist die Lage?', o: ['perfekt', 'schlecht', 'weit weg'], a: 0, w: 'kann nicht besser sein.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Er hat den ganzen Tag nichts gegessen. Er ___ Hunger haben.', o: ['muss', 'kann nicht', 'darf'], a: 0, w: '90 %.' },
    { typ: 'mc', s: 'Ich bin nicht sicher, aber sie ___ noch im Büro sein.', o: ['könnte', 'muss', 'kann nicht'], a: 0, w: 'möglich.' },
    { typ: 'mc', s: 'Das ___ nicht stimmen! Ich war doch dabei.', o: ['kann', 'muss', 'dürfte'], a: 0, w: 'unmöglich.' },
    { typ: 'mc', s: 'Die Fahrt ___ etwa drei Stunden dauern.', o: ['dürfte', 'darf', 'durfte'], a: 0, w: 'Vermutung ← dürfte.' },
    { typ: 'mc', s: '„Er muss krank sein.“ bedeutet:', o: ['Er ist bestimmt krank.', 'Er ist vielleicht krank.', 'Er ist nicht krank.'], a: 0, w: 'muss ← bestimmt.' },
    { typ: 'mc', s: '„Das muss nicht teuer sein.“ bedeutet:', o: ['Es ist nicht unbedingt teuer.', 'Es ist auf keinen Fall teuer.', 'Es ist sicher teuer.'], a: 0, w: 'muss nicht ← nicht unbedingt.' },
    { typ: 'mc', s: '„Sie könnte recht haben.“ bedeutet:', o: ['Vielleicht hat sie recht.', 'Sie hat sicher recht.', 'Sie hat nie recht.'], a: 0, w: 'könnte ← vielleicht.' },
    { typ: 'mc', s: 'Es ist schon 23 Uhr. Die Kinder ___ schon schlafen.', o: ['müssten', 'können nicht', 'dürfen'], a: 0, w: 'müssten ← sehr wahrscheinlich.' },
    { typ: 'mc', s: 'Das Handy ist ganz neu. Es ___ nicht kaputt sein.', o: ['kann', 'muss', 'dürfte'], a: 0, w: 'unmöglich.' },
    { typ: 'mc', s: 'Die Zahl der Touristen ___ in diesem Jahr steigen.', o: ['dürfte', 'darf', 'durfte'], a: 0, w: 'Prognose ← dürfte.' },
    { typ: 'mc', s: 'Er ist ___ müde. (= Er muss müde sein.)', o: ['bestimmt', 'vielleicht', 'kaum'], a: 0, w: 'bestimmt.' },
    { typ: 'mc', s: 'Sie ist ___ krank. (= Sie könnte krank sein.)', o: ['vielleicht', 'bestimmt', 'sicher'], a: 0, w: 'vielleicht.' },
    { typ: 'luecke', s: 'Er hat im Lotto gewonnen. Er ___ sehr glücklich sein. (90 %)', a: ['muss'], w: 'muss.' },
    { typ: 'luecke', s: 'Das ___ kein Zufall sein. (0 %)', a: ['kann'], w: 'kann kein.' },
    { typ: 'luecke', s: 'Die Reparatur ___ teuer werden. (75 %)', a: ['dürfte'], w: 'dürfte.' },
    { typ: 'luecke', s: 'Nimm eine Jacke mit, es ___ kalt werden. (40 %)', a: ['könnte'], w: 'könnte.' },
    { typ: 'luecke', s: 'Sie ist ___ zu Hause. (= Sie muss zu Hause sein.)', a: ['bestimmt', 'sicher'], w: 'bestimmt.' },
    { typ: 'luecke', s: 'Das ist ___ richtig. (= Das dürfte richtig sein.)', a: ['wahrscheinlich', 'vermutlich'], w: 'wahrscheinlich.' },
    { typ: 'luecke', s: 'Er kann nicht zu Hause ___.', a: ['sein'], w: 'Infinitiv.' },
    { typ: 'luecke', s: 'Was im Internet steht, ___ nicht stimmen. (nicht unbedingt)', a: ['muss'], w: 'muss nicht.' }
  ]
};
