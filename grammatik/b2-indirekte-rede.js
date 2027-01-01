/* Grammatiktrainer – Modul Indirekte Rede und Konjunktiv I (B2)
   Konjunktiv I (er habe, sei, komme, könne, werde), Ersatzform Konjunktiv II (sie hätten, kämen), Pronomen- und Ortswechsel, indirekte Fragen (ob / W-Wort), Aufforderungen (sollen / mögen), dass-Satz */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-indirekte-rede'] = {
  id: 'b2-indirekte-rede', titel: 'Indirekte Rede und Konjunktiv I', ar: 'الكلام المنقول وصيغة Konjunktiv I', niveau: 'B2',
  intro: 'في الأخبار والتقارير ننقل كلام الآخرين بصيغة Konjunktiv I، لنبيّن أنّ هذا كلامهم وليس رأينا: Der Minister sagt, die Lage sei stabil. في الكلام اليومي نستخدم غالبًا Indikativ مع dass. إذا كان Konjunktiv I مثل Indikativ (خاصّة في الجمع)، نستخدم Konjunktiv II.',
  tabVerben: ['🗞️', 'الأفعال'],
  tabPraep: ['🔁', 'التحويل'],
  verbenTitel: 'Konjunktiv I wichtiger Verben',
  verbenAr: 'Konjunktiv I لأفعال مهمّة',
  verbenText: 'العمود الثالث: er/sie/es في Konjunktiv I.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Von direkt zu indirekt',
  praepAr: 'من الكلام المباشر إلى المنقول',
  praepSvg: '',
  hoerenInfo: 'استمع إلى الخبر، وانتبه إلى Konjunktiv I. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Konjunktiv I: Formen', ar: 'تكوين Konjunktiv I', svg: '',
      text: 'جذر المصدر + نهايات: ich -e، du -est، er -e، wir -en، ihr -et، sie -en. أهمّ شكل هو er/sie/es: er komme، er habe، er könne، er werde. الفعل sein شاذّ: ich sei، du sei(e)st، er sei، wir seien، ihr seiet، sie seien.',
      bsp: [['Er sagt, er **komme** morgen.', 'يقول إنّه سيأتي غدًا.'],
            ['Sie sagt, sie **habe** keine Zeit.', 'تقول إنّه ليس عندها وقت.'],
            ['Der Arzt meint, das **sei** nicht gefährlich.', 'يرى الطبيب أنّ ذلك ليس خطيرًا.']] },
    { titel: 'Ersatzform Konjunktiv II', ar: 'البديل: Konjunktiv II', svg: '',
      text: 'إذا كان Konjunktiv I مثل Indikativ (مثل: sie haben، wir kommen)، نستخدم Konjunktiv II: sie hätten، wir kämen، أو würde + مصدر.',
      bsp: [['Die Kollegen sagen, sie **hätten** keine Zeit. (nicht: haben)', 'الزملاء يقولون إنّه ليس لديهم وقت.'],
            ['Sie sagen, sie **würden** morgen **kommen**.', 'يقولون إنّهم سيأتون غدًا.']] },
    { titel: 'Pronomen wechseln', ar: 'تغيير الضمائر', svg: '',
      text: 'في الكلام المنقول نغيّر الضمائر والظروف حسب المنظور: ich → er/sie، mein → sein/ihr، hier → dort، heute → an diesem Tag (في التقارير).',
      bsp: [['Ahmed: „Ich bin müde.“ → Ahmed sagt, **er sei** müde.', 'أحمد يقول إنّه متعب.'],
            ['Sara: „Mein Bruder wohnt hier.“ → Sara sagt, **ihr** Bruder wohne **dort**.', 'سارة تقول إنّ أخاها يسكن هناك.']] },
    { titel: 'Fragen', ar: 'الأسئلة المنقولة', svg: 'nebensatz',
      text: 'سؤال بنعم/لا ← ob. سؤال بأداة استفهام ← نفس الأداة. الفعل في آخر الجملة.',
      bsp: [['„Kommst du mit?“ → Er fragt, **ob** ich mitkomme / mitkäme.', 'يسأل إن كنت سآتي معه.'],
            ['„Wo wohnen Sie?“ → Sie fragt, **wo** ich **wohne**.', 'تسأل أين أسكن.']] },
    { titel: 'Aufforderungen', ar: 'الأوامر المنقولة', svg: '',
      text: 'الأمر ينقل بـ sollen (أمر) أو mögen (طلب مهذّب) في Konjunktiv I.',
      bsp: [['„Warten Sie bitte!“ → Er sagt, ich **solle** warten.', 'يقول إنّ عليّ أن أنتظر.'],
            ['„Rufen Sie bitte zurück!“ → Sie bittet, er **möge** zurückrufen.', 'تطلب منه أن يعاود الاتّصال.']] }
  ],

  tabellen: [
    { titel: 'Konjunktiv I: sein, haben, können, werden', ar: 'Konjunktiv I: أفعال مهمّة',
      kopf: ['Person', 'sein', 'haben', 'können', 'werden'],
      zeilen: [['ich', 'sei', '(hätte)', 'könne', '(würde)'], ['du', 'sei(e)st', 'habest', 'könnest', 'werdest'], ['er/sie/es', 'sei', 'habe', 'könne', 'werde'], ['wir', 'seien', '(hätten)', '(könnten)', '(würden)'], ['ihr', 'seiet', 'habet', 'könnet', 'werdet'], ['sie/Sie', 'seien', '(hätten)', '(könnten)', '(würden)']] },
    { titel: 'Direkt → indirekt', ar: 'مباشر ← منقول',
      kopf: ['direkte Rede', 'indirekte Rede'],
      zeilen: [['„Ich bin krank.“', 'Er sagt, er sei krank.'], ['„Wir haben keine Zeit.“', 'Sie sagen, sie hätten keine Zeit.'], ['„Kommst du?“', 'Sie fragt, ob ich komme.'], ['„Wann beginnt der Kurs?“', 'Er fragt, wann der Kurs beginne.'], ['„Setzen Sie sich!“', 'Er sagt, ich solle mich setzen.'], ['„Bitte helfen Sie mir!“', 'Sie bittet, man möge ihr helfen.']] }
  ],

  // [Verb, Arabisch, Konjunktiv I (er), Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['sein', 'يكون', 'er sei', 'Er sagt, er **sei** krank.', 'يقول إنّه مريض.'],
      ['haben', 'يملك', 'er habe', 'Sie sagt, sie **habe** Kopfschmerzen.', 'تقول إنّ عندها صداع.'],
      ['kommen', 'يأتي', 'er komme', 'Er sagt, er **komme** später.', 'يقول إنّه سيأتي لاحقًا.'],
      ['können', 'يستطيع', 'er könne', 'Sie sagt, sie **könne** nicht kommen.', 'تقول إنّها لا تستطيع المجيء.'],
      ['müssen', 'يجب', 'er müsse', 'Er sagt, er **müsse** noch arbeiten.', 'يقول إنّ عليه أن يعمل بعد.'],
      ['wissen', 'يعرف', 'er wisse', 'Sie sagt, sie **wisse** es nicht.', 'تقول إنّها لا تعرف.']
    ],
    b2: [
      ['werden', 'سوف / يصبح', 'er werde', 'Der Minister sagt, es **werde** bald besser.', 'الوزير يقول إنّ الوضع سيتحسّن قريبًا.'],
      ['geben', 'يعطي / يوجد', 'es gebe', 'Die Polizei teilt mit, es **gebe** keine Verletzten.', 'الشرطة تعلن أنّه لا يوجد مصابون.'],
      ['wollen', 'يريد', 'er wolle', 'Der Bürgermeister sagt, er **wolle** mehr Parks bauen.', 'العمدة يقول إنّه يريد بناء حدائق أكثر.'],
      ['sollen', 'مطلوب منه', 'er solle', 'Der Arzt sagt, ich **solle** mich ausruhen.', 'الطبيب يقول إنّ عليّ أن أرتاح.'],
      ['dürfen', 'يُسمح', 'er dürfe', 'Sie sagt, man **dürfe** hier nicht parken.', 'تقول إنّه لا يُسمح بالوقوف هنا.'],
      ['gehen', 'يذهب / يسير', 'es gehe', 'Er sagt, es **gehe** ihm gut.', 'يقول إنّه بخير.'],
      ['mögen', 'يرجو', 'er möge', 'Sie bittet, man **möge** leise sein.', 'تطلب أن يكون الناس هادئين.'],
      ['stehen', 'يقف', 'er stehe', 'Laut Bericht **stehe** die Firma vor großen Problemen.', 'حسب التقرير تواجه الشركة مشكلات كبيرة.']
    ]
  },

  // [Fall, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Aussage', 'جملة خبرية', 'Er sagt, er sei müde.', 'يقول إنّه متعب.', '💬', 'auch: …, dass er müde sei'],
    ['Ja/Nein-Frage', 'سؤال نعم/لا', 'Sie fragt, ob er komme.', 'تسأل إن كان سيأتي.', '❓', 'ob + Verb am Ende'],
    ['W-Frage', 'سؤال بأداة', 'Er fragt, wo sie wohne.', 'يسأل أين تسكن.', '📍', 'W-Wort + Verb am Ende'],
    ['Aufforderung', 'أمر', 'Er sagt, ich solle warten.', 'يقول إنّ عليّ أن أنتظر.', '👉', 'sollen'],
    ['Bitte', 'طلب مهذّب', 'Sie bittet, er möge helfen.', 'تطلب أن يساعد.', '🙏', 'mögen'],
    ['Ersatzform', 'Konjunktiv II', 'Sie sagen, sie hätten Zeit.', 'يقولون إنّ عندهم وقتًا.', '🔄', 'wenn Konj. I = Indikativ']
  ],
  praepHinweis: 'في الكلام اليومي يكفي غالبًا: Er sagt, dass er krank ist. أمّا في الأخبار والكتابة الرسمية وامتحان B2 فنستخدم Konjunktiv I.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Form?', ar: 'أيّ شكل؟', niveau: 'B2', items: [
      { s: '„Ich bin müde.“ → Er sagt, er ___ müde.', o: ['sei', 'ist gewesen', 'wäre gewesen'], a: 0, w: 'sein ← sei.' },
      { s: '„Ich habe Hunger.“ → Sie sagt, sie ___ Hunger.', o: ['habe', 'hat', 'hätte gehabt'], a: 0, w: 'habe.' },
      { s: '„Wir haben keine Zeit.“ → Sie sagen, sie ___ keine Zeit.', o: ['hätten', 'haben', 'habe'], a: 0, w: 'Konj. I = Indikativ ← hätten.' },
      { s: '„Ich kann nicht kommen.“ → Er sagt, er ___ nicht kommen.', o: ['könne', 'kann', 'könnte gewesen'], a: 0, w: 'könne.' },
      { s: '„Es gibt keine Probleme.“ → Er sagt, es ___ keine Probleme.', o: ['gebe', 'gibt', 'gab'], a: 0, w: 'gebe.' },
      { s: '„Ich komme morgen.“ → Sie sagt, sie ___ morgen.', o: ['komme', 'kommt', 'kam'], a: 0, w: 'komme.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Fragen und Aufforderungen', ar: 'أسئلة وأوامر', niveau: 'B2', items: [
      { s: '„Kommst du mit?“ → Er fragt, ___ ich mitkomme.', o: ['ob', 'dass', 'wenn'], a: 0, w: 'Ja/Nein-Frage ← ob.' },
      { s: '„Wann beginnt der Film?“ → Sie fragt, ___ der Film beginne.', o: ['wann', 'ob', 'dass'], a: 0, w: 'W-Frage.' },
      { s: '„Warten Sie hier!“ → Er sagt, ich ___ hier warten.', o: ['solle', 'möge', 'wolle'], a: 0, w: 'Aufforderung ← sollen.' },
      { s: '„Bitte rufen Sie mich an!“ → Sie bittet, ich ___ sie anrufen.', o: ['möge', 'solle', 'könne'], a: 0, w: 'höfliche Bitte ← mögen.' },
      { s: '„Wo wohnen Sie?“ → Er fragt, wo ich ___.', o: ['wohne', 'wohnen', 'wohnst'], a: 0, w: 'ich wohne.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze Konjunktiv I', ar: 'أكمل Konjunktiv I', niveau: 'B2', items: [
      { s: 'Der Arzt sagt, die Operation ___ gut gelaufen. (sein)', a: ['sei'], w: 'sei.' },
      { s: 'Sie sagt, sie ___ keine Lust. (haben)', a: ['habe'], w: 'habe.' },
      { s: 'Er behauptet, er ___ das nicht. (wissen)', a: ['wisse'], w: 'wisse.' },
      { s: 'Die Chefin sagt, wir ___ morgen früher kommen. (müssen, Ersatzform)', a: ['müssten'], w: 'wir müssen = Indikativ ← müssten.' },
      { s: 'Laut Polizei ___ es keine Verletzten. (geben)', a: ['gebe'], w: 'gebe.' },
      { s: 'Er sagt, er ___ nächstes Jahr heiraten. (wollen)', a: ['wolle'], w: 'wolle.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Er', 'sagt,', 'er', 'sei', 'krank'], p: '.', alt: [], ar: 'يقول إنّه مريض.', g: 'sei.' },
      { w: ['Sie', 'fragt,', 'ob', 'ich', 'Zeit', 'habe'], p: '.', alt: [], ar: 'تسأل إن كان عندي وقت.', g: 'ob + Verb am Ende.' },
      { w: ['Der', 'Arzt', 'sagt,', 'ich', 'solle', 'mich', 'ausruhen'], p: '.', alt: [], ar: 'الطبيب يقول إنّ عليّ أن أرتاح.', g: 'solle.' },
      { w: ['Die', 'Polizei', 'meldet,', 'es', 'gebe', 'keine', 'Verletzten'], p: '.', alt: [], ar: 'الشرطة تعلن أنّه لا يوجد مصابون.', g: 'gebe.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Er sagt, er seie sehr müde.', f: 3, k: 'sei', w: 'sein ← sei.' },
      { s: 'Sie fragt, dass ich morgen komme.', f: 2, k: 'ob', w: 'Ja/Nein-Frage ← ob.' },
      { s: 'Die Kinder sagen, sie haben Hunger.', f: 4, k: 'hätten', w: 'Konj. I = Indikativ ← hätten.' },
      { s: 'Sie sagt, sie habt keine Zeit.', f: 3, k: 'habe', w: 'Konjunktiv I: sie habe.' },
      { s: 'Der Lehrer sagt, wir möge leise sein.', f: 4, k: 'sollten', w: 'Aufforderung, Plural ← sollten.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Nachrichten', ar: 'نشرة الأخبار', niveau: 'B2', stimme: 'm',
      saetze: [
        'Der Bürgermeister von Hannover erklärte gestern, die Stadt **plane** neue Radwege.',
        'Er sagte, der Verkehr in der Innenstadt **sei** zu stark.',
        'Nach seinen Worten **werde** der Bau im Frühling beginnen.',
        'Kritiker meinen, das Projekt **sei** zu teuer.',
        'Die Stadt betont dagegen, es **gebe** genug Geld dafür.'
      ],
      fragen: [
        { s: 'Was plant die Stadt?', o: ['neue Radwege', 'eine neue Brücke', 'ein Stadion'], a: 0, w: 'neue Radwege.' },
        { s: 'Warum?', o: ['Der Verkehr ist zu stark.', 'Es gibt zu viele Fahrräder.', 'Die Straßen sind alt.'], a: 0, w: 'der Verkehr sei zu stark.' },
        { s: 'Wann soll der Bau beginnen?', o: ['im Frühling', 'im Winter', 'nächsten Monat'], a: 0, w: 'im Frühling.' },
        { s: 'Was sagen die Kritiker?', o: ['Das Projekt ist zu teuer.', 'Das Projekt ist zu klein.', 'Das Projekt ist zu spät.'], a: 0, w: 'zu teuer.' }
      ] },
    { id: 'h2', titel: 'Was hat der Arzt gesagt?', ar: 'ماذا قال الطبيب؟', niveau: 'B2', stimme: 'w',
      saetze: [
        'Der Arzt hat gesagt, ich **habe** eine leichte Grippe.',
        'Er meinte, das **sei** nicht schlimm.',
        'Ich **solle** viel trinken und eine Woche zu Hause bleiben.',
        'Er hat gefragt, **ob** ich Fieber **habe**.',
        'Außerdem hat er gesagt, ich **dürfe** in dieser Woche keinen Sport machen.'
      ],
      fragen: [
        { s: 'Was hat die Frau?', o: ['eine leichte Grippe', 'eine schwere Krankheit', 'einen Unfall'], a: 0, w: 'leichte Grippe.' },
        { s: 'Wie lange soll sie zu Hause bleiben?', o: ['eine Woche', 'einen Tag', 'einen Monat'], a: 0, w: 'eine Woche.' },
        { s: 'Was hat der Arzt gefragt?', o: ['ob sie Fieber hat', 'wo sie arbeitet', 'wie alt sie ist'], a: 0, w: 'ob sie Fieber habe.' },
        { s: 'Was darf sie nicht machen?', o: ['Sport', 'essen', 'schlafen'], a: 0, w: 'keinen Sport.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Er sagt, er ___ keine Zeit.', o: ['habe', 'hat', 'haben'], a: 0, w: 'habe.' },
    { typ: 'mc', s: 'Sie sagt, sie ___ in Kairo geboren.', o: ['sei', 'ist', 'seie'], a: 0, w: 'sei.' },
    { typ: 'mc', s: 'Die Schüler sagen, sie ___ die Aufgabe nicht.', o: ['verstünden', 'verstehen', 'verstehe'], a: 0, w: 'Ersatzform Konj. II (auch: würden verstehen).' },
    { typ: 'mc', s: 'Er fragt, ___ ich Arabisch spreche.', o: ['ob', 'dass', 'was'], a: 0, w: 'ob.' },
    { typ: 'mc', s: 'Sie fragt, wann der Zug ___.', o: ['ankomme', 'kommt an', 'ankommen'], a: 0, w: 'Verb am Ende.' },
    { typ: 'mc', s: '„Setzen Sie sich!“ → Er sagt, ich ___ mich setzen.', o: ['solle', 'möge', 'könne'], a: 0, w: 'sollen.' },
    { typ: 'mc', s: 'Laut Bericht ___ die Arbeitslosigkeit gesunken.', o: ['sei', 'habe', 'werde'], a: 0, w: 'sinken ← sein.' },
    { typ: 'mc', s: 'Der Minister sagt, er ___ zurücktreten.', o: ['wolle', 'will', 'wollen'], a: 0, w: 'wolle.' },
    { typ: 'mc', s: 'Sie sagt, es ___ ihr gut.', o: ['gehe', 'geht', 'ginge gewesen'], a: 0, w: 'gehe.' },
    { typ: 'mc', s: '„Ich kann nicht schwimmen.“ → Er sagt, er ___ nicht schwimmen.', o: ['könne', 'kann', 'können'], a: 0, w: 'könne.' },
    { typ: 'mc', s: 'Die Nachbarn sagen, sie ___ nichts gehört.', o: ['hätten', 'haben', 'habe'], a: 0, w: 'Ersatzform.' },
    { typ: 'mc', s: '„Mein Auto ist kaputt.“ → Sara sagt, ___ Auto sei kaputt.', o: ['ihr', 'mein', 'sein'], a: 0, w: 'Pronomenwechsel.' },
    { typ: 'luecke', s: 'Er sagt, er ___ müde. (sein)', a: ['sei'], w: 'sei.' },
    { typ: 'luecke', s: 'Sie behauptet, sie ___ das nicht gewusst. (haben)', a: ['habe'], w: 'habe.' },
    { typ: 'luecke', s: 'Er fragt, ___ wir mitkommen. (Ja/Nein)', a: ['ob'], w: 'ob.' },
    { typ: 'luecke', s: 'Die Lehrerin sagt, ich ___ mehr lesen. (sollen)', a: ['solle'], w: 'solle.' },
    { typ: 'luecke', s: 'Der Chef sagt, er ___ morgen nicht im Büro. (sein)', a: ['sei'], w: 'sei.' },
    { typ: 'luecke', s: 'Laut Wetterbericht ___ es morgen regnen. (werden)', a: ['werde'], w: 'werde.' },
    { typ: 'luecke', s: 'Er sagt, er ___ kein Geld. (haben)', a: ['habe'], w: 'habe.' },
    { typ: 'luecke', s: 'Sie sagen, sie ___ keine Zeit. (haben, Ersatzform)', a: ['hätten'], w: 'hätten.' }
  ]
};
