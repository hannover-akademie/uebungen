/* Grammatiktrainer – Modul Indefinitpronomen für Menschen und Dinge (B2)
   etwas, nichts, alles, vieles, einiges, manches, weniges; was (= etwas, ugs.); etwas/nichts/viel/wenig + nominalisiertes Adjektiv (etwas Neues), alles + Adjektiv (alles Gute); alles, was … */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-indefinit-dinge'] = {
  id: 'b2-indefinit-dinge', titel: 'Indefinitpronomen für Menschen und Dinge', ar: 'ضمائر غير محدّدة للأشياء', niveau: 'B2',
  intro: 'للأشياء غير المحدّدة نستخدم etwas وnichts وalles وvieles وeiniges وmanches. ومعها نكوّن تعبيرات مهمّة جدًّا: etwas Neues (شيء جديد)، nichts Besonderes (لا شيء مميّز)، alles Gute (كلّ خير). وبعدها تأتي جملة الوصل بـ was: alles, was ich weiß.',
  tabVerben: ['📦', 'التعبيرات'],
  tabPraep: ['📋', 'القواعد'],
  verbenTitel: 'Pronomen für Dinge',
  verbenAr: 'ضمائر للأشياء',
  verbenText: 'العمود الثالث يبيّن القاعدة.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن تعبير',
  praepTitel: 'Pronomen + Adjektiv',
  praepAr: 'الضمير مع الصفة',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى etwas وnichts وalles. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'etwas, nichts, alles', ar: 'etwas وnichts وalles', svg: '',
      text: 'etwas = شيء ما، nichts = لا شيء، alles = كلّ شيء. لا تتغيّر etwas وnichts. alles يتغيّر: alles، allem (Dativ). في الكلام نقول أحيانًا was بدل etwas.',
      bsp: [['Möchtest du **etwas** trinken?', 'هل تريد أن تشرب شيئًا؟'],
            ['Ich habe **nichts** verstanden.', 'لم أفهم شيئًا.'],
            ['Danke für **alles**!', 'شكرًا على كلّ شيء!']] },
    { titel: 'vieles, einiges, manches', ar: 'vieles وeiniges وmanches', svg: '',
      text: 'بالمفرد المحايد تعني أشياء: vieles = أشياء كثيرة، einiges = بعض الأشياء، manches = بعض الأشياء (وليس كلّها)، weniges = أشياء قليلة.',
      bsp: [['In Deutschland ist **vieles** anders als in Ägypten.', 'في ألمانيا أشياء كثيرة مختلفة عن مصر.'],
            ['Ich habe heute **einiges** gelernt.', 'تعلّمت اليوم بعض الأشياء.'],
            ['**Manches** verstehe ich noch nicht.', 'بعض الأشياء لا أفهمها بعد.']] },
    { titel: 'etwas Neues, nichts Besonderes', ar: 'etwas Neues وnichts Besonderes', svg: '',
      text: 'بعد etwas وnichts وviel وwenig تصبح الصفة اسمًا (بحرف كبير) وتنتهي بـ -es: etwas Neues، nichts Gutes، viel Interessantes. في Dativ: -em: mit etwas Neuem.',
      bsp: [['Gibt es **etwas Neues**?', 'هل هناك جديد؟'],
            ['Am Wochenende habe ich **nichts Besonderes** gemacht.', 'في نهاية الأسبوع لم أفعل شيئًا مميّزًا.'],
            ['Im Museum gibt es **viel Interessantes**.', 'في المتحف أشياء كثيرة مثيرة للاهتمام.']] },
    { titel: 'alles Gute', ar: 'alles Gute', svg: '',
      text: 'بعد alles تنتهي الصفة بـ -e (مثل بعد das): alles Gute، alles Wichtige، alles Liebe.',
      bsp: [['**Alles Gute** zum Geburtstag!', 'عيد ميلاد سعيد!'],
            ['Ich habe dir **alles Wichtige** aufgeschrieben.', 'كتبت لك كلّ الأشياء المهمّة.']] },
    { titel: 'alles, was … / etwas, was …', ar: 'alles, was … / etwas, was …', svg: 'nebensatz',
      text: 'بعد alles وetwas وnichts وvieles وdas وأفعل التفضيل المحايد (das Beste) تأتي جملة الوصل بـ was.',
      bsp: [['Das ist **alles, was** ich weiß.', 'هذا كلّ ما أعرفه.'],
            ['Es gibt **nichts, was** ich nicht für dich tun würde.', 'لا يوجد شيء لا أفعله من أجلك.'],
            ['Das ist **das Beste, was** mir passieren konnte.', 'هذا أفضل ما كان يمكن أن يحدث لي.']] }
  ],

  tabellen: [
    { titel: 'Pronomen + Adjektiv', ar: 'الضمير مع الصفة',
      kopf: ['Pronomen', 'Nom./Akk.', 'Dativ'],
      zeilen: [['etwas', 'etwas Neues', 'mit etwas Neuem'], ['nichts', 'nichts Gutes', 'mit nichts Gutem'], ['viel', 'viel Schönes', 'mit viel Schönem'], ['wenig', 'wenig Neues', 'mit wenig Neuem'], ['alles', 'alles Gute', 'mit allem Guten']] },
    { titel: 'Relativsatz mit was', ar: 'جملة الوصل بـ was',
      kopf: ['Bezugswort', 'Beispiel'],
      zeilen: [['alles', 'Das ist alles, was ich habe.'], ['etwas', 'Gibt es etwas, was du brauchst?'], ['nichts', 'Es gibt nichts, was mir Angst macht.'], ['vieles', 'Vieles, was er sagt, ist richtig.'], ['das', 'Das, was du sagst, stimmt.'], ['das Beste', 'Das ist das Beste, was ich je gegessen habe.']] }
  ],

  // [Ausdruck, Arabisch, Regel, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['etwas', 'شيء ما', 'unveränderlich', 'Ich muss dir **etwas** sagen.', 'يجب أن أقول لك شيئًا.'],
      ['nichts', 'لا شيء', 'unveränderlich', 'Er hat den ganzen Tag **nichts** gegessen.', 'لم يأكل شيئًا طوال اليوم.'],
      ['alles', 'كلّ شيء', 'Dat. allem', '**Alles** ist in Ordnung.', 'كلّ شيء على ما يرام.'],
      ['Alles Gute!', 'كلّ خير!', 'alles + -e', '**Alles Gute** für die Prüfung!', 'بالتوفيق في الامتحان!'],
      ['etwas Neues', 'شيء جديد', 'etwas + -es', 'Ich möchte **etwas Neues** lernen.', 'أريد أن أتعلّم شيئًا جديدًا.'],
      ['nichts Besonderes', 'لا شيء مميّز', 'nichts + -es', 'Was hast du gemacht? – **Nichts Besonderes**.', 'ماذا فعلت؟ – لا شيء مميّز.']
    ],
    b2: [
      ['vieles', 'أشياء كثيرة', 'Singular neutral', '**Vieles** hat sich verändert.', 'تغيّرت أشياء كثيرة.'],
      ['einiges', 'بعض الأشياء', 'Singular neutral', 'Ich muss noch **einiges** erledigen.', 'ما زال عليّ إنجاز بعض الأشياء.'],
      ['manches', 'بعض الأشياء', 'Singular neutral', '**Manches** war schwieriger als gedacht.', 'بعض الأشياء كانت أصعب من المتوقّع.'],
      ['alles, was', 'كلّ ما', 'Relativsatz mit was', 'Das ist **alles, was** ich dazu sagen kann.', 'هذا كلّ ما يمكنني قوله عن ذلك.'],
      ['viel Interessantes', 'أشياء كثيرة مثيرة', 'viel + -es', 'Auf der Messe gab es **viel Interessantes**.', 'في المعرض كانت هناك أشياء كثيرة مثيرة للاهتمام.'],
      ['mit etwas Neuem', 'بشيء جديد', 'Dat. -em', 'Die Firma überrascht uns mit **etwas Neuem**.', 'الشركة تفاجئنا بشيء جديد.'],
      ['das Wichtigste', 'أهمّ شيء', 'Superlativ als Nomen', '**Das Wichtigste** ist die Gesundheit.', 'أهمّ شيء هو الصحّة.'],
      ['von allem etwas', 'من كلّ شيء قليلًا', 'Dat. allem', 'Ich nehme von **allem** ein bisschen.', 'آخذ من كلّ شيء قليلًا.']
    ]
  },

  // [Muster, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['etwas + Adjektiv-es', 'شيء + صفة', 'etwas Schönes', 'شيء جميل', '✨', 'Adjektiv groß'],
    ['nichts + Adjektiv-es', 'لا شيء + صفة', 'nichts Neues', 'لا جديد', '🚫', 'Adjektiv groß'],
    ['viel / wenig + Adjektiv-es', 'كثير / قليل', 'viel Gutes', 'خير كثير', '📈', 'Adjektiv groß'],
    ['alles + Adjektiv-e', 'كلّ + صفة', 'alles Gute', 'كلّ خير', '🎁', 'wie nach das'],
    ['alles / etwas / nichts, was', 'جملة وصل', 'alles, was du willst', 'كلّ ما تريد', '🔗', 'nicht: das'],
    ['vieles / einiges / manches', 'أشياء', 'Vieles ist neu.', 'أشياء كثيرة جديدة.', '📦', 'Verb im Singular']
  ],
  praepHinweis: 'خطأ شائع: alles, das ich weiß. الصحيح: alles, was ich weiß. وetwas neues ← etwas Neues (حرف كبير).',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welches Pronomen?', ar: 'أيّ ضمير؟', niveau: 'B2', items: [
      { s: 'Hast du Hunger? Möchtest du ___ essen?', o: ['etwas', 'nichts', 'alles'], a: 0, w: 'etwas.' },
      { s: 'Der Kühlschrank ist leer, es gibt ___ mehr.', o: ['nichts', 'etwas', 'alles'], a: 0, w: 'nichts.' },
      { s: 'Vielen Dank für ___!', o: ['alles', 'nichts', 'manches'], a: 0, w: 'alles.' },
      { s: 'Seit meiner Kindheit hat sich ___ verändert.', o: ['vieles', 'viele', 'nichts mehr'], a: 0, w: 'Dinge ← vieles.' },
      { s: 'Ich verstehe nicht alles, aber ___ verstehe ich schon.', o: ['einiges', 'nichts', 'niemand'], a: 0, w: 'einiges.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Pronomen + Adjektiv', ar: 'الضمير مع الصفة', niveau: 'B2', items: [
      { s: 'Gibt es etwas Neu___?', a: ['es'], w: 'etwas + -es.' },
      { s: 'Alles Gut___ zum Geburtstag!', a: ['e'], w: 'alles + -e.' },
      { s: 'Er hat nichts Interessant___ erzählt.', a: ['es'], w: 'nichts + -es.' },
      { s: 'Ich wünsche dir viel Schön___.', a: ['es'], w: 'viel + -es.' },
      { s: 'Sie beschäftigt sich mit etwas Neu___.', a: ['em'], w: 'Dativ ← -em.' },
      { s: 'Ich habe dir alles Wichtig___ geschrieben.', a: ['e'], w: 'alles + -e.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'was oder das?', ar: 'was أم das؟', niveau: 'B2', items: [
      { s: 'Das ist alles, ___ ich habe.', o: ['was', 'das', 'dass'], a: 0, w: 'alles ← was.' },
      { s: 'Gibt es etwas, ___ du mir sagen willst?', o: ['was', 'das', 'wo'], a: 0, w: 'etwas ← was.' },
      { s: 'Das Buch, ___ du mir geliehen hast, ist toll.', o: ['das', 'was', 'dass'], a: 0, w: 'das Buch ← das.' },
      { s: 'Das ist das Schönste, ___ ich je gesehen habe.', o: ['was', 'das', 'dass'], a: 0, w: 'Superlativ neutral ← was.' },
      { s: 'Es gibt nichts, ___ er nicht weiß.', o: ['was', 'das', 'wer'], a: 0, w: 'nichts ← was.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Das', 'ist', 'alles,', 'was', 'ich', 'weiß'], p: '.', alt: [], ar: 'هذا كلّ ما أعرفه.', g: 'alles, was.' },
      { w: ['Ich', 'habe', 'nichts', 'Besonderes', 'gemacht'], p: '.', alt: [], ar: 'لم أفعل شيئًا مميّزًا.', g: 'nichts Besonderes.' },
      { w: ['In', 'Deutschland', 'ist', 'vieles', 'anders'], p: '.', alt: [], ar: 'في ألمانيا أشياء كثيرة مختلفة.', g: 'vieles + Singular.' },
      { w: ['Das', 'Wichtigste', 'ist', 'die', 'Gesundheit'], p: '.', alt: [], ar: 'أهمّ شيء هو الصحّة.', g: 'das Wichtigste.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Das ist alles, das ich weiß.', f: 3, k: 'was', w: 'alles ← was.' },
      { s: 'Gibt es etwas neues?', f: 3, k: 'Neues?', w: 'groß schreiben.' },
      { s: 'Alles Guten zum Geburtstag!', f: 1, k: 'Gute', w: 'alles + -e.' },
      { s: 'Ich habe nichts Interessante gehört.', f: 3, k: 'Interessantes', w: 'nichts + -es.' },
      { s: 'Vieles haben sich verändert.', f: 1, k: 'hat', w: 'vieles + Singular.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Das erste Jahr', ar: 'السنة الأولى', niveau: 'B2', stimme: 'w',
      saetze: [
        'Im ersten Jahr in Deutschland war **vieles** neu für mich.',
        '**Manches** war schwierig, zum Beispiel die Bürokratie.',
        'Aber ich habe jeden Tag **etwas Neues** gelernt.',
        'Heute verstehe ich fast **alles**, **was** die Leute sagen.',
        'Das **Wichtigste**, **was** ich gelernt habe, ist Geduld.'
      ],
      fragen: [
        { s: 'Wie war das erste Jahr?', o: ['Vieles war neu.', 'Alles war bekannt.', 'Nichts war schwer.'], a: 0, w: 'vieles neu.' },
        { s: 'Was war schwierig?', o: ['die Bürokratie', 'das Essen', 'das Wetter'], a: 0, w: 'die Bürokratie.' },
        { s: 'Was versteht sie heute?', o: ['fast alles', 'nichts', 'wenig'], a: 0, w: 'fast alles.' },
        { s: 'Was hat sie vor allem gelernt?', o: ['Geduld', 'Kochen', 'Autofahren'], a: 0, w: 'Geduld.' }
      ] },
    { id: 'h2', titel: 'Am Telefon', ar: 'على الهاتف', niveau: 'B2', stimme: 'm',
      saetze: [
        'Hallo Mama, gibt es **etwas Neues** bei euch in Kairo?',
        'Bei mir gibt es **nichts Besonderes**, die Arbeit ist wie immer.',
        'Am Wochenende habe ich **einiges** im Haushalt erledigt.',
        'Ich schicke euch bald ein Paket mit **etwas Schönem** aus Deutschland.',
        'Sag Papa **alles Liebe** von mir!'
      ],
      fragen: [
        { s: 'Wo wohnt die Mutter?', o: ['in Kairo', 'in Berlin', 'in Alexandria'], a: 0, w: 'in Kairo.' },
        { s: 'Wie ist die Arbeit des Mannes?', o: ['wie immer', 'sehr neu', 'schrecklich'], a: 0, w: 'nichts Besonderes.' },
        { s: 'Was hat er am Wochenende gemacht?', o: ['einiges im Haushalt', 'eine Reise', 'nichts'], a: 0, w: 'einiges erledigt.' },
        { s: 'Was schickt er?', o: ['ein Paket', 'einen Brief', 'Geld'], a: 0, w: 'ein Paket.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich habe ___ gegessen, ich habe keinen Hunger.', o: ['etwas', 'nichts', 'niemand'], a: 0, w: 'etwas.' },
    { typ: 'mc', s: 'Er hat ___ verstanden, er fragt noch einmal.', o: ['nichts', 'alles', 'vieles'], a: 0, w: 'nichts.' },
    { typ: 'mc', s: '___ Gute für die Zukunft!', o: ['Alles', 'Alle', 'Allem'], a: 0, w: 'Alles Gute.' },
    { typ: 'mc', s: 'Gibt es etwas ___?', o: ['Neues', 'neues', 'Neue'], a: 0, w: 'etwas Neues.' },
    { typ: 'mc', s: 'Das ist alles, ___ ich brauche.', o: ['was', 'das', 'dass'], a: 0, w: 'was.' },
    { typ: 'mc', s: '___ hat sich in der Stadt verändert.', o: ['Vieles', 'Viele', 'Vielen'], a: 0, w: 'Dinge.' },
    { typ: 'mc', s: 'Im Urlaub habe ich ___ Schönes erlebt.', o: ['viel', 'vieles', 'viele'], a: 0, w: 'viel + Adjektiv.' },
    { typ: 'mc', s: 'Er kam mit etwas ___ nach Hause.', o: ['Neuem', 'Neues', 'Neue'], a: 0, w: 'Dativ.' },
    { typ: 'mc', s: 'Es gibt nichts, ___ mir mehr Spaß macht.', o: ['was', 'das', 'wer'], a: 0, w: 'was.' },
    { typ: 'mc', s: 'Das ___, was ich je gegessen habe.', o: ['ist das Beste', 'ist der Beste', 'sind die Besten'], a: 0, w: 'das Beste, was.' },
    { typ: 'mc', s: 'Ich muss heute noch ___ erledigen.', o: ['einiges', 'einige', 'einigen'], a: 0, w: 'Dinge.' },
    { typ: 'mc', s: 'Was hast du gemacht? – ___.', o: ['Nichts Besonderes', 'Nichts besonderes', 'Nichts Besondere'], a: 0, w: 'groß + -es.' },
    { typ: 'luecke', s: 'Ich wünsche dir alles Lieb___.', a: ['e'], w: 'alles + -e.' },
    { typ: 'luecke', s: 'Er hat etwas Wichtig___ vergessen.', a: ['es'], w: 'etwas + -es.' },
    { typ: 'luecke', s: 'Das ist alles, ___ ich sagen wollte.', a: ['was'], w: 'was.' },
    { typ: 'luecke', s: 'Ich habe ___ gehört, kein Wort. (لا شيء)', a: ['nichts'], w: 'nichts.' },
    { typ: 'luecke', s: 'Mit all___ bin ich zufrieden. (Dativ)', a: ['em'], w: 'allem.' },
    { typ: 'luecke', s: 'Im Kurs lernt man viel Nützlich___.', a: ['es'], w: 'viel + -es.' },
    { typ: 'luecke', s: 'Es gibt ___, was ich nicht verstehe. (شيء ما)', a: ['etwas'], w: 'etwas.' },
    { typ: 'luecke', s: 'Das Schönst___, was ich kenne, ist das Meer.', a: ['e'], w: 'das Schönste.' }
  ]
};
