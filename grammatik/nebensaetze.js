/* Grammatiktrainer – Modul Nebensätze (A2, Einheit 42)
   weil/da, dass, wenn, ob, obwohl; Verb am Ende (trennbar, Modal, Perfekt); Nebensatz zuerst; Ausblick B1 */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['nebensaetze'] = {
  id: 'nebensaetze', titel: 'Nebensätze', ar: 'الجمل الفرعية', niveau: 'A2–B1',
  intro: 'الجملة الفرعية (Nebensatz) لا تقف وحدها، بل تكمّل جملة رئيسية. تبدأ بأداة مثل weil أو dass أو wenn أو ob أو obwohl، والفعل المصرّف فيها يذهب إلى آخر الجملة. وبين الجملتين توجد فاصلة دائمًا.',
  tabVerben: ['💬', 'بدايات مفيدة'],
  tabPraep: ['🔗', 'أدوات الجمل الفرعية'],
  verbenTitel: 'Nützliche Satzanfänge mit Nebensatz',
  verbenAr: 'عبارات مفيدة للكلام والكتابة في الامتحان',
  verbenText: 'في العمود الثالث الأداة التي تبدأ بها الجملة الفرعية.',
  verbenSuche: 'Satzanfang suchen … · ابحث عن عبارة',
  praepTitel: 'Konnektoren für Nebensätze',
  praepAr: 'كل أدوات الجمل الفرعية مع المستوى',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. أدوات الجمل الفرعية بخط عريض. انتبه إلى الفعل في آخر الجملة. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Das Verb steht am Ende', ar: 'الفعل في آخر الجملة', svg: 'nebensatz',
      text: 'بعد weil، dass، wenn، ob، obwohl يذهب الفعل المصرّف إلى آخر الجملة. والفاعل يأتي عادةً بعد الأداة مباشرة. ونضع فاصلة قبل الأداة.',
      bsp: [['Ich lerne Deutsch, **weil** ich in Deutschland arbeiten *möchte*.', 'أتعلّم الألمانية لأنني أريد أن أعمل في ألمانيا.'],
            ['Ich glaube, **dass** das Wetter morgen schön *wird*.', 'أظن أن الطقس سيكون جميلًا غدًا.'],
            ['Ich weiß nicht, **ob** er heute *kommt*.', 'لا أعرف إن كان سيأتي اليوم.']] },
    { titel: 'weil und da: der Grund', ar: 'السبب', svg: '',
      text: 'weil تذكر السبب وتجيب عن السؤال Warum. ويمكن أن تأتي الجملة مع weil وحدها كإجابة قصيرة. و da (B1) تعني نفس الشيء، وتأتي غالبًا في أول الجملة.',
      bsp: [['Warum kommst du nicht? – **Weil** ich krank *bin*.', 'لماذا لا تأتي؟ – لأنني مريض.'],
            ['Ich nehme ein Taxi, **weil** der Bus nicht *kommt*.', 'آخذ تاكسي لأن الباص لا يأتي.'],
            ['**Da** ich kein Visum *hatte*, konnte ich nicht reisen.', 'بما أنه لم يكن معي تأشيرة، لم أستطع السفر.']] },
    { titel: 'dass: der Inhalt', ar: 'أنّ', svg: '',
      text: 'dass تأتي بعد أفعال الرأي والمعرفة والشعور: glauben، finden، denken، wissen، hoffen، sagen، sich freuen. وبعد تعبيرات مثل: Es ist wichtig, dass … وهي مهمة جدًا في الامتحان.',
      bsp: [['Ich finde, **dass** Sport gesund *ist*.', 'أرى أن الرياضة صحية.'],
            ['Ich hoffe, **dass** du bald gesund *wirst*.', 'أتمنّى أن تُشفى قريبًا.'],
            ['Es ist wichtig, **dass** man pünktlich *ist*.', 'من المهم أن يكون الإنسان في الموعد.']] },
    { titel: 'wenn: die Bedingung', ar: 'إذا / عندما', svg: '',
      text: 'wenn تعبّر عن شرط: إذا حدث هذا، يحدث ذاك. وتعبّر أيضًا عن الزمن في الحاضر والمستقبل، وعن شيء يتكرّر. ستتعلّم الفرق بين wenn و als في درس B1.',
      bsp: [['**Wenn** es *regnet*, bleiben wir zu Hause.', 'إذا أمطرت نبقى في البيت.'],
            ['Ruf mich an, **wenn** du in Hannover *ankommst*.', 'اتصل بي عندما تصل إلى هانوفر.'],
            ['**Wenn** ich Zeit *habe*, besuche ich meine Oma.', 'عندما يكون عندي وقت أزور جدّتي.']] },
    { titel: 'ob: die indirekte Ja/Nein-Frage', ar: 'هل (سؤال غير مباشر)', svg: '',
      text: 'ob تحوّل سؤال نعم ولا إلى جملة فرعية. نستخدمها بعد: Ich weiß nicht، Können Sie mir sagen، Ich frage mich. والأسئلة مع W-Wort ستتعلّمها في درس الأسئلة غير المباشرة.',
      bsp: [['Kommt er heute? – Ich weiß nicht, **ob** er heute *kommt*.', 'هل سيأتي اليوم؟ – لا أعرف إن كان سيأتي اليوم.'],
            ['Können Sie mir sagen, **ob** der Zug pünktlich *ist*?', 'هل يمكن أن تقول لي هل القطار في موعده؟'],
            ['Ich frage mich, **ob** das richtig *ist*.', 'أتساءل إن كان هذا صحيحًا.']] },
    { titel: 'obwohl: der Gegengrund', ar: 'رغم أنّ', svg: '',
      text: 'obwohl تعني أن النتيجة غير متوقّعة. معناها مثل trotzdem، لكن الفعل يأتي في الآخر.',
      bsp: [['Er geht zur Arbeit, **obwohl** er Fieber *hat*.', 'يذهب إلى العمل رغم أن عنده حمّى.'],
            ['**Obwohl** es *regnet*, gehen wir spazieren.', 'رغم أنها تمطر، نتمشّى.'],
            ['Es regnet, **trotzdem** gehen wir spazieren.', 'نفس المعنى مع trotzdem.']] },
    { titel: 'Trennbare Verben, Modalverben, Perfekt', ar: 'الأفعال المنفصلة والمساعدة', svg: '',
      text: 'في الجملة الفرعية يرجع الفعل المنفصل كلمة واحدة: anrufen ← dass er anruft. ومع الأفعال المساعدة و Perfekt يأتي الفعل المصرّف في الآخر تمامًا: kommen kann، gearbeitet hat.',
      bsp: [['Ich weiß, dass er heute **anruft**.', 'أعرف أنه سيتصل اليوم.'],
            ['Ich glaube, dass sie nicht kommen **kann**.', 'أظن أنها لا تستطيع أن تأتي.'],
            ['Er ist müde, weil er lange gearbeitet **hat**.', 'هو متعب لأنه عمل طويلًا.']] },
    { titel: 'Nebensatz zuerst', ar: 'الجملة الفرعية في البداية', svg: '',
      text: 'إذا جاءت الجملة الفرعية أولًا، فهي تأخذ المكان 1. لذلك يأتي فعل الجملة الرئيسية بعد الفاصلة مباشرة: فعل، فاصلة، فعل. وفي المستوى B1 ستتعلّم أدوات أخرى مثل als، damit، nachdem، bevor.',
      bsp: [['**Weil** ich kein Auto *habe*, *fahre* ich mit dem Bus.', 'لأنه ليس عندي سيارة، أذهب بالباص.'],
            ['**Wenn** du Hilfe *brauchst*, *helfe* ich dir.', 'إذا احتجت مساعدة، سأساعدك.'],
            ['**Obwohl** er müde *ist*, *arbeitet* er weiter.', 'رغم أنه متعب، يواصل العمل.']] }
  ],

  tabellen: [
    { titel: 'Die wichtigsten Konnektoren', ar: 'أهم أدوات الجمل الفرعية',
      kopf: ['Konnektor', 'Bedeutung', 'Frage', 'Beispiel'],
      zeilen: [['**weil / da**', 'لأنّ', 'Warum?', 'Ich bleibe hier, weil ich krank bin.'], ['**dass**', 'أنّ', 'Was?', 'Ich hoffe, dass du kommst.'], ['**wenn**', 'إذا / عندما', 'Wann? Unter welcher Bedingung?', 'Wenn es regnet, bleibe ich zu Hause.'], ['**ob**', 'هل', 'Ja oder nein?', 'Ich weiß nicht, ob er kommt.'], ['**obwohl**', 'رغم أنّ', 'Gegengrund', 'Ich gehe raus, obwohl es kalt ist.']] },
    { titel: 'Was steht am Ende?', ar: 'ما الذي يأتي في الآخر؟',
      kopf: ['Verbtyp', 'Hauptsatz', 'Nebensatz'],
      zeilen: [['normales Verb', 'Er kommt heute.', '…, dass er heute **kommt**.'], ['trennbares Verb', 'Er ruft heute an.', '…, dass er heute **anruft**.'], ['Modalverb', 'Er kann heute kommen.', '…, dass er heute kommen **kann**.'], ['Perfekt', 'Er ist gekommen.', '…, dass er gekommen **ist**.'], ['Futur (B1)', 'Er wird kommen.', '…, dass er kommen **wird**.'], ['Passiv (B1)', 'Das Paket wird gebracht.', '…, dass das Paket gebracht **wird**.']] },
    { titel: 'Hauptsatz zuerst oder Nebensatz zuerst', ar: 'ترتيب الجملتين',
      kopf: ['Reihenfolge', 'Beispiel'],
      zeilen: [['Hauptsatz + Nebensatz', 'Ich *fahre* mit dem Bus, weil ich kein Auto *habe*.'], ['Nebensatz + Hauptsatz', 'Weil ich kein Auto *habe*, *fahre* ich mit dem Bus.']],
      hinweis: 'عندما تبدأ بالجملة الفرعية: فعل، فاصلة، فعل.' }
  ],

  // [Satzanfang, Arabisch, Konnektor, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['Ich glaube, dass …', 'أظن أنّ', 'dass', 'Ich glaube, **dass** er recht hat.', 'أظن أنه على حق.'],
      ['Ich weiß, dass …', 'أعرف أنّ', 'dass', 'Ich weiß, **dass** du müde bist.', 'أعرف أنك متعب.'],
      ['Ich weiß nicht, ob …', 'لا أعرف إن كان', 'ob', 'Ich weiß nicht, **ob** ich Zeit habe.', 'لا أعرف إن كان عندي وقت.'],
      ['Warum? – Weil …', 'لماذا؟ – لأنّ', 'weil', 'Warum lernst du Deutsch? – **Weil** ich hier lebe.', 'لماذا تتعلّم الألمانية؟ – لأنني أعيش هنا.'],
      ['Wenn ich Zeit habe, …', 'عندما يكون عندي وقت', 'wenn', '**Wenn** ich Zeit habe, koche ich gern.', 'عندما يكون عندي وقت أحب أن أطبخ.']
    ],
    a2: [
      ['Ich finde, dass …', 'أرى أنّ', 'dass', 'Ich finde, **dass** die Wohnung zu teuer ist.', 'أرى أن الشقة غالية جدًا.'],
      ['Ich denke, dass …', 'أعتقد أنّ', 'dass', 'Ich denke, **dass** das eine gute Idee ist.', 'أعتقد أن هذه فكرة جيدة.'],
      ['Ich hoffe, dass …', 'أتمنّى أنّ', 'dass', 'Ich hoffe, **dass** wir uns bald sehen.', 'أتمنّى أن نلتقي قريبًا.'],
      ['Es ist wichtig, dass …', 'من المهم أنّ', 'dass', 'Es ist wichtig, **dass** Kinder viel lesen.', 'من المهم أن يقرأ الأطفال كثيرًا.'],
      ['Ich freue mich, dass …', 'يسعدني أنّ', 'dass', 'Ich freue mich, **dass** du da bist.', 'يسعدني أنك هنا.'],
      ['Es tut mir leid, dass …', 'آسف لأنّ', 'dass', 'Es tut mir leid, **dass** ich zu spät komme.', 'آسف لأنني تأخّرت.'],
      ['Können Sie mir sagen, ob …?', 'هل يمكن أن تقول لي هل …؟', 'ob', 'Können Sie mir sagen, **ob** der Arzt heute da ist?', 'هل يمكن أن تقول لي هل الطبيب موجود اليوم؟'],
      ['Obwohl …, …', 'رغم أنّ', 'obwohl', '**Obwohl** ich müde bin, lerne ich weiter.', 'رغم أنني متعب، أواصل المذاكرة.']
    ],
    b1: [
      ['Ich bin der Meinung, dass …', 'رأيي أنّ', 'dass', 'Ich bin der Meinung, **dass** Kinder früh Sprachen lernen sollten.', 'رأيي أن الأطفال يجب أن يتعلّموا اللغات مبكرًا.'],
      ['Ich bin sicher, dass …', 'أنا متأكد أنّ', 'dass', 'Ich bin sicher, **dass** du die Prüfung schaffst.', 'أنا متأكد أنك ستنجح في الامتحان.'],
      ['Ich bin nicht sicher, ob …', 'لست متأكدًا إن كان', 'ob', 'Ich bin nicht sicher, **ob** das stimmt.', 'لست متأكدًا إن كان هذا صحيحًا.'],
      ['Ich frage mich, ob …', 'أتساءل إن كان', 'ob', 'Ich frage mich, **ob** ich die richtige Entscheidung getroffen habe.', 'أتساءل إن كنت اتخذت القرار الصحيح.'],
      ['Es kommt darauf an, ob …', 'هذا يعتمد على إن كان', 'ob', 'Es kommt darauf an, **ob** ich frei bekomme.', 'هذا يعتمد على إن كنت سأحصل على إجازة.'],
      ['Ich habe gehört, dass …', 'سمعت أنّ', 'dass', 'Ich habe gehört, **dass** die Mieten steigen.', 'سمعت أن الإيجارات ترتفع.'],
      ['Es ist bekannt, dass …', 'من المعروف أنّ', 'dass', 'Es ist bekannt, **dass** Bewegung gesund ist.', 'من المعروف أن الحركة صحية.'],
      ['Da …, …', 'بما أنّ', 'da', '**Da** ich morgen frei habe, können wir uns treffen.', 'بما أن عندي عطلة غدًا، يمكننا أن نلتقي.'],
      ['Mir gefällt, dass …', 'يعجبني أنّ', 'dass', 'Mir gefällt, **dass** die Leute hier pünktlich sind.', 'يعجبني أن الناس هنا ملتزمون بالمواعيد.'],
      ['Ein Vorteil ist, dass …', 'من المزايا أنّ', 'dass', 'Ein Vorteil ist, **dass** man flexibel arbeiten kann.', 'من المزايا أن الإنسان يستطيع أن يعمل بمرونة.']
    ]
  },

  // [Wort, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['weil', 'لأنّ', '…, **weil** ich krank bin.', 'لأنني مريض.', '', 'A2 · Grund'],
    ['dass', 'أنّ', '…, **dass** du kommst.', 'أنك ستأتي.', '', 'A2 · Inhalt'],
    ['wenn', 'إذا / عندما', '**Wenn** es regnet, …', 'إذا أمطرت …', '', 'A2 · Bedingung, Zeit'],
    ['ob', 'هل', '…, **ob** er kommt.', 'إن كان سيأتي.', '', 'A2 · Ja/Nein-Frage'],
    ['obwohl', 'رغم أنّ', '…, **obwohl** es kalt ist.', 'رغم أن الجو بارد.', '', 'A2/B1 · Gegengrund'],
    ['da', 'بما أنّ', '**Da** ich Zeit habe, …', 'بما أن عندي وقتًا …', '', 'B1 · Grund'],
    ['als', 'عندما (في الماضي مرة واحدة)', '**Als** ich klein war, …', 'عندما كنت صغيرًا …', '', 'B1 · Einheit 72'],
    ['damit', 'لكي', '…, **damit** du es verstehst.', 'لكي تفهمه.', '', 'B1 · Einheit 74'],
    ['bevor', 'قبل أن', '**Bevor** ich esse, …', 'قبل أن آكل …', '', 'B1 · Einheit 73'],
    ['nachdem', 'بعد أن', '**Nachdem** ich gegessen habe, …', 'بعد أن أكلت …', '', 'B1 · Einheit 73'],
    ['während', 'بينما / أثناء', '**Während** ich koche, …', 'بينما أطبخ …', '', 'B1 · Einheit 73'],
    ['seit / seitdem', 'منذ أن', '**Seit** ich hier wohne, …', 'منذ أن أسكن هنا …', '', 'B1 · Einheit 73'],
    ['bis', 'حتى', '…, **bis** der Bus kommt.', 'حتى يأتي الباص.', '', 'B1 · Einheit 73'],
    ['sodass / so …, dass', 'بحيث', '…, **sodass** wir zu spät kamen.', 'بحيث تأخّرنا.', '', 'B1'],
    ['falls', 'في حال', '**Falls** es regnet, …', 'في حال أمطرت …', '', 'B1 · wie wenn'],
    ['wie, wo, wann … (W-Wort)', 'أدوات الاستفهام', '…, **wo** der Bahnhof ist.', 'أين المحطة.', '', 'B1 · Einheit 67'],
    ['der, die, das (Relativsatz)', 'الذي / التي', 'der Mann, **der** hier wohnt', 'الرجل الذي يسكن هنا', '', 'B1 · Einheit 70']
  ],
  praepHinweis: 'كل هذه الأدوات تنقل الفعل المصرّف إلى آخر الجملة، وقبلها فاصلة دائمًا.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welcher Konnektor?', ar: 'اختر الأداة المناسبة', niveau: 'A2', items: [
      { s: 'Ich lerne Deutsch, ___ ich in Deutschland arbeiten möchte.', o: ['weil', 'dass', 'ob'], a: 0, w: 'Grund ← weil.' },
      { s: 'Ich glaube, ___ das Wetter morgen schön wird.', o: ['dass', 'ob', 'wenn'], a: 0, w: 'Meinung ← dass.' },
      { s: 'Ich weiß nicht, ___ er heute kommt.', o: ['ob', 'dass', 'weil'], a: 0, w: 'Ja/Nein-Frage ← ob.' },
      { s: '___ es regnet, bleiben wir zu Hause.', o: ['Wenn', 'Ob', 'Dass'], a: 0, w: 'Bedingung ← wenn.' },
      { s: 'Er geht zur Arbeit, ___ er krank ist.', o: ['obwohl', 'weil', 'ob'], a: 0, w: 'Gegengrund ← obwohl.' },
      { s: 'Es ist wichtig, ___ du pünktlich bist.', o: ['dass', 'ob', 'weil'], a: 0, w: 'Es ist wichtig, dass …' },
      { s: 'Kannst du mir sagen, ___ der Supermarkt sonntags offen ist?', o: ['ob', 'dass', 'wenn'], a: 0, w: 'Ja/Nein-Frage ← ob.' },
      { s: 'Ich rufe dich an, ___ ich in Kairo bin.', o: ['wenn', 'ob', 'dass'], a: 0, w: 'Zeit ← wenn.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Das Verb am Ende', ar: 'اكتب الفعل في آخر الجملة الفرعية', niveau: 'A2', items: [
      { s: 'Ich bleibe zu Hause, weil ich krank ___. (sein)', a: ['bin'], w: 'Verb am Ende.' },
      { s: 'Ich hoffe, dass du bald ___. (kommen)', a: ['kommst'], w: 'Verb am Ende.' },
      { s: 'Wenn du Zeit ___, besuch uns! (haben)', a: ['hast'], w: 'Verb am Ende des Nebensatzes.' },
      { s: 'Ich weiß nicht, ob er Arabisch ___. (sprechen)', a: ['spricht'], w: 'Verb am Ende.' },
      { s: 'Er ist glücklich, weil er die Prüfung bestanden ___. (haben)', a: ['hat'], w: 'Perfekt: Hilfsverb am Ende.' },
      { s: 'Ich glaube, dass sie heute nicht kommen ___. (können)', a: ['kann'], w: 'Modalverb am Ende.' },
      { s: 'Sie ist müde, obwohl sie lange geschlafen ___. (haben)', a: ['hat'], w: 'Perfekt: Hilfsverb am Ende.' },
      { s: 'Ruf mich an, wenn du in Hannover ___. (ankommen)', a: ['ankommst'], w: 'trennbares Verb ← zusammen.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'Hauptsatz oder Nebensatz?', ar: 'أين يقف الفعل بعد الأداة؟', niveau: 'A2',
      gruppen: ['Verb auf Position 2', 'Verb am Ende'], items: [
      { s: '*denn*', a: 0, w: 'Position 0 ← Hauptsatz.' },
      { s: '*weil*', a: 1, w: 'Nebensatz.' },
      { s: '*deshalb*', a: 0, w: 'Position 1 ← Hauptsatz.' },
      { s: '*dass*', a: 1, w: 'Nebensatz.' },
      { s: '*trotzdem*', a: 0, w: 'Position 1 ← Hauptsatz.' },
      { s: '*obwohl*', a: 1, w: 'Nebensatz.' },
      { s: '*aber*', a: 0, w: 'Position 0 ← Hauptsatz.' },
      { s: '*wenn*', a: 1, w: 'Nebensatz.' },
      { s: '*sondern*', a: 0, w: 'Position 0 ← Hauptsatz.' },
      { s: '*ob*', a: 1, w: 'Nebensatz.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'Die richtige Wortstellung', ar: 'اختر الترتيب الصحيح', niveau: 'A2', items: [
      { s: 'Ich bleibe zu Hause, weil ___', o: ['ich krank bin.', 'ich bin krank.', 'bin ich krank.'], a: 0, w: 'Verb am Ende.' },
      { s: 'Ich glaube, dass ___', o: ['er morgen kommt.', 'er kommt morgen.', 'kommt er morgen.'], a: 0, w: 'Verb am Ende.' },
      { s: 'Ruf mich an, wenn ___', o: ['du zu Hause ankommst.', 'du kommst zu Hause an.', 'du zu Hause kommst an.'], a: 0, w: 'trennbares Verb zusammen am Ende.' },
      { s: 'Ich weiß nicht, ob ___', o: ['ich heute arbeiten muss.', 'ich muss heute arbeiten.', 'ich heute muss arbeiten.'], a: 0, w: 'Modalverb ganz am Ende.' },
      { s: 'Er ist froh, weil ___', o: ['er eine Wohnung gefunden hat.', 'er hat eine Wohnung gefunden.', 'er eine Wohnung hat gefunden.'], a: 0, w: 'Hilfsverb ganz am Ende.' },
      { s: 'Obwohl es regnet, ___', o: ['gehen wir spazieren.', 'wir gehen spazieren.', 'wir spazieren gehen.'], a: 0, w: 'Nebensatz zuerst ← Verb, Verb.' },
      { s: 'Wenn ich Zeit habe, ___', o: ['besuche ich dich.', 'ich besuche dich.', 'ich dich besuche.'], a: 0, w: 'Verb, Verb.' },
      { s: 'Weil der Bus nicht kommt, ___', o: ['nehmen wir ein Taxi.', 'wir nehmen ein Taxi.', 'wir ein Taxi nehmen.'], a: 0, w: 'Verb, Verb.' }
    ] },
    { id: 'u5', typ: 'satzbau', titel: 'Warum? – Weil …', ar: 'رتّب الإجابة القصيرة', niveau: 'A2', items: [
      { w: ['Weil', 'ich', 'krank', 'bin'], p: '.', alt: [], ar: 'لأنني مريض.', g: 'weil … Verb am Ende.' },
      { w: ['Weil', 'mein', 'Auto', 'kaputt', 'ist'], p: '.', alt: [], ar: 'لأن سيارتي معطّلة.', g: 'Verb am Ende.' },
      { w: ['Weil', 'ich', 'morgen', 'früh', 'aufstehen', 'muss'], p: '.', alt: [], ar: 'لأنني يجب أن أستيقظ غدًا مبكرًا.', g: 'Modalverb ganz am Ende.' },
      { w: ['Weil', 'wir', 'den', 'Bus', 'verpasst', 'haben'], p: '.', alt: [], ar: 'لأنه فاتنا الباص.', g: 'Perfekt: haben am Ende.' },
      { w: ['Weil', 'sie', 'ihre', 'Familie', 'anruft'], p: '.', alt: [], ar: 'لأنها تتصل بعائلتها.', g: 'trennbares Verb zusammen.' },
      { w: ['Weil', 'es', 'heute', 'sehr', 'stark', 'regnet'], p: '.', alt: [], ar: 'لأنها تمطر بشدة اليوم.', g: 'Verb am Ende.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الأداة الخطأ', niveau: 'A2', items: [
      { s: 'Ich weiß nicht, dass er heute kommt.', f: 3, k: 'ob', w: 'Ich weiß nicht + Ja/Nein ← ob.' },
      { s: 'Ich bleibe zu Hause, obwohl ich krank bin.', f: 4, k: 'weil', w: 'Grund ← weil.' },
      { s: 'Ich glaube, ob du recht hast.', f: 2, k: 'dass', w: 'Meinung ← dass.' },
      { s: 'Er geht zur Arbeit, weil er Fieber hat.', f: 4, k: 'obwohl', w: 'Gegengrund ← obwohl.' },
      { s: 'Ich lerne Deutsch, denn ich in Deutschland arbeiten möchte.', f: 3, k: 'weil', w: 'Verb am Ende ← weil.' },
      { s: 'Ob ich Zeit habe, komme ich mit.', f: 0, k: 'Wenn', w: 'Bedingung ← wenn.' },
      { s: 'Wenn er morgen kommt, weiß ich nicht.', f: 0, k: 'Ob', w: 'Ja/Nein-Frage ← ob.' },
      { s: 'Es ist wichtig, weil du regelmäßig lernst.', f: 3, k: 'dass', w: 'Es ist wichtig, dass …' }
    ] },
    { id: 'u7', typ: 'mc', titel: 'Welcher Satz ist richtig?', ar: 'اختر الجملة الصحيحة', niveau: 'A2', items: [
      { s: 'Welcher Satz ist richtig?', o: ['Ich gehe zum Arzt, weil ich Zahnschmerzen habe.', 'Ich gehe zum Arzt, weil ich habe Zahnschmerzen.', 'Ich gehe zum Arzt, weil habe ich Zahnschmerzen.'], a: 0, w: 'Verb am Ende.' },
      { s: 'Welcher Satz ist richtig?', o: ['Obwohl er müde ist, arbeitet er weiter.', 'Obwohl er ist müde, arbeitet er weiter.', 'Obwohl er müde ist, er arbeitet weiter.'], a: 0, w: 'Verb, Verb.' },
      { s: 'Welcher Satz ist richtig?', o: ['Ich hoffe, dass du die Prüfung bestehst.', 'Ich hoffe, dass du bestehst die Prüfung.', 'Ich hoffe, dass bestehst du die Prüfung.'], a: 0, w: 'Verb am Ende.' },
      { s: 'Welcher Satz ist richtig?', o: ['Wenn das Wetter schön ist, fahren wir ans Meer.', 'Wenn das Wetter ist schön, fahren wir ans Meer.', 'Wenn das Wetter schön ist, wir fahren ans Meer.'], a: 0, w: 'Verb, Verb.' },
      { s: 'Welcher Satz ist richtig?', o: ['Weißt du, ob der Kurs heute stattfindet?', 'Weißt du, ob der Kurs findet heute statt?', 'Weißt du, ob findet der Kurs heute statt?'], a: 0, w: 'trennbares Verb zusammen.' },
      { s: 'Welcher Satz ist richtig?', o: ['Sie ist traurig, weil ihre Freundin weggezogen ist.', 'Sie ist traurig, weil ihre Freundin ist weggezogen.', 'Sie ist traurig, weil ist ihre Freundin weggezogen.'], a: 0, w: 'Hilfsverb am Ende.' },
      { s: 'Welcher Satz ist richtig?', o: ['Ich weiß, dass du mich anrufen willst.', 'Ich weiß, dass du willst mich anrufen.', 'Ich weiß, dass du mich willst anrufen.'], a: 0, w: 'Modalverb ganz am Ende.' },
      { s: 'Welcher Satz ist richtig?', o: ['Weil ich kein Auto habe, fahre ich mit dem Bus.', 'Weil ich kein Auto habe, ich fahre mit dem Bus.', 'Weil ich habe kein Auto, fahre ich mit dem Bus.'], a: 0, w: 'Verb, Verb.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Redemittel (B1)', ar: 'عبارات المستوى B1', niveau: 'B1', items: [
      { s: 'Ich bin der Meinung, ___ alle Kinder eine Fremdsprache lernen sollten.', o: ['dass', 'ob', 'weil'], a: 0, w: 'Meinung ← dass.' },
      { s: '___ ich kein Visum hatte, konnte ich nicht reisen.', o: ['Da', 'Ob', 'Dass'], a: 0, w: 'Grund ← da.' },
      { s: 'Es hängt vom Wetter ab, ___ wir grillen.', o: ['ob', 'dass', 'weil'], a: 0, w: 'ja oder nein ← ob.' },
      { s: 'Ich frage mich, ___ ich das richtig verstanden habe.', o: ['ob', 'dass', 'wenn'], a: 0, w: 'ich frage mich ← ob.' },
      { s: 'Ich habe gehört, ___ die Mieten steigen.', o: ['dass', 'ob', 'wenn'], a: 0, w: 'Information ← dass.' },
      { s: '___ du mir hilfst, bin ich schneller fertig.', o: ['Wenn', 'Ob', 'Obwohl'], a: 0, w: 'Bedingung ← wenn.' },
      { s: 'Er hat die Stelle bekommen, ___ er wenig Erfahrung hat.', o: ['obwohl', 'weil', 'dass'], a: 0, w: 'Gegengrund ← obwohl.' },
      { s: 'Es kommt darauf an, ___ der Termin passt.', o: ['ob', 'dass', 'weil'], a: 0, w: 'ja oder nein ← ob.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Warum ich Deutsch lerne', ar: 'لماذا أتعلّم الألمانية', niveau: 'A2', stimme: 'w',
      saetze: [
        'Ich lerne Deutsch, **weil** ich als Krankenschwester in Deutschland arbeiten möchte.',
        'In Ägypten habe ich schon fünf Jahre in einem Krankenhaus gearbeitet.',
        'Ich weiß, **dass** die Arbeit hier anstrengend ist.',
        'Aber ich glaube, **dass** ich hier viel lernen kann.',
        '**Obwohl** ich jeden Tag lerne, ist die Grammatik manchmal schwer.',
        '**Wenn** ich etwas nicht verstehe, frage ich meine Lehrerin.',
        'Im Moment weiß ich noch nicht, **ob** ich in Hannover oder in Berlin arbeiten werde.',
        'Ich hoffe, **dass** ich die B1-Prüfung im März bestehe.'
      ],
      fragen: [
        { s: 'Warum lernt sie Deutsch?', o: ['Sie möchte als Krankenschwester arbeiten.', 'Sie möchte studieren.', 'Ihr Mann lebt in Deutschland.'], a: 0, w: 'weil ich als Krankenschwester arbeiten möchte.' },
        { s: 'Wie lange hat sie in Ägypten gearbeitet?', o: ['fünf Jahre', 'drei Jahre', 'zehn Jahre'], a: 0, w: 'schon fünf Jahre.' },
        { s: 'Was macht sie, wenn sie etwas nicht versteht?', o: ['Sie fragt ihre Lehrerin.', 'Sie sucht im Internet.', 'Sie fragt ihren Mann.'], a: 0, w: 'frage ich meine Lehrerin.' },
        { s: 'Was weiß sie noch nicht?', o: ['in welcher Stadt sie arbeiten wird', 'wann die Prüfung ist', 'wie viel sie verdient'], a: 0, w: 'ob ich in Hannover oder in Berlin arbeiten werde.' }
      ] },
    { id: 'h2', titel: 'Die Heizung ist kaputt', ar: 'التدفئة معطّلة', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        'Guten Tag, Herr Schulz, ich rufe an, **weil** unsere Heizung nicht funktioniert.',
        'Seit gestern ist es in der Wohnung sehr kalt, **obwohl** die Heizung auf fünf steht.',
        'Können Sie mir sagen, **ob** heute noch ein Techniker kommen kann?',
        'Es ist wichtig, **dass** das schnell geht, denn wir haben ein kleines Baby.',
        'Ich glaube, **dass** der Techniker erst morgen Zeit hat.',
        '**Wenn** er morgen kommt, bin ich ab acht Uhr zu Hause.',
        'Gut, ich rufe Sie noch einmal an, **wenn** ich mit dem Techniker gesprochen habe.',
        'Vielen Dank! Ich hoffe, **dass** die Wohnung bald wieder warm ist.'
      ],
      fragen: [
        { s: 'Warum ruft der Mann an?', o: ['Die Heizung funktioniert nicht.', 'Das Wasser ist kaputt.', 'Die Miete ist zu hoch.'], a: 0, w: 'weil unsere Heizung nicht funktioniert.' },
        { s: 'Seit wann ist es kalt?', o: ['seit gestern', 'seit einer Woche', 'seit heute Morgen'], a: 0, w: 'Seit gestern ist es sehr kalt.' },
        { s: 'Warum muss es schnell gehen?', o: ['Sie haben ein kleines Baby.', 'Er ist krank.', 'Es kommt Besuch.'], a: 0, w: 'denn wir haben ein kleines Baby.' },
        { s: 'Ab wann ist der Mann morgen zu Hause?', o: ['ab acht Uhr', 'ab zehn Uhr', 'ab Mittag'], a: 0, w: 'bin ich ab acht Uhr zu Hause.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich trinke Tee, ___ ich keinen Kaffee mag.', o: ['weil', 'dass', 'ob'], a: 0, w: 'Grund.' },
    { typ: 'mc', s: 'Ich finde, ___ Deutsch eine schöne Sprache ist.', o: ['dass', 'ob', 'wenn'], a: 0, w: 'Meinung.' },
    { typ: 'mc', s: 'Weißt du, ___ der Arzt heute Sprechstunde hat?', o: ['ob', 'dass', 'weil'], a: 0, w: 'Ja/Nein-Frage.' },
    { typ: 'mc', s: '___ ich Urlaub habe, fliege ich nach Ägypten.', o: ['Wenn', 'Ob', 'Dass'], a: 0, w: 'Bedingung / Zeit.' },
    { typ: 'mc', s: 'Er kommt mit, ___ er keine Zeit hat.', o: ['obwohl', 'weil', 'ob'], a: 0, w: 'Gegengrund.' },
    { typ: 'mc', s: 'Ich bleibe zu Hause, weil ___', o: ['ich Fieber habe.', 'ich habe Fieber.', 'habe ich Fieber.'], a: 0, w: 'Verb am Ende.' },
    { typ: 'mc', s: 'Wenn du Hilfe brauchst, ___', o: ['helfe ich dir.', 'ich helfe dir.', 'ich dir helfe.'], a: 0, w: 'Verb, Verb.' },
    { typ: 'mc', s: 'Ich weiß, dass ___', o: ['du recht hast.', 'du hast recht.', 'hast du recht.'], a: 0, w: 'Verb am Ende.' },
    { typ: 'mc', s: 'Sie sagt, dass sie morgen ___', o: ['anruft.', 'ruft an.', 'an ruft.'], a: 0, w: 'trennbares Verb zusammen.' },
    { typ: 'mc', s: 'Ich glaube, dass er krank ___', o: ['gewesen ist.', 'ist gewesen.', 'gewesen.'], a: 0, w: 'Hilfsverb ganz am Ende.' },
    { typ: 'mc', s: 'Er fragt, ob wir ihm helfen ___', o: ['können.', 'kann.', 'könnt.'], a: 0, w: 'wir ← können.' },
    { typ: 'mc', s: '___ der Zug Verspätung hatte, kam ich zu spät.', o: ['Da', 'Ob', 'Dass'], a: 0, w: 'Grund ← da (B1).' },
    { typ: 'luecke', s: 'Ich gehe früh ins Bett, ___ ich morgen früh arbeiten muss.', a: ['weil', 'da'], w: 'Grund.' },
    { typ: 'luecke', s: 'Ich hoffe, ___ es dir gut geht.', a: ['dass'], w: 'Inhalt.' },
    { typ: 'luecke', s: 'Ich weiß nicht, ___ ich das schaffe.', a: ['ob'], w: 'Ja/Nein-Frage.' },
    { typ: 'luecke', s: '___ es morgen regnet, bleiben wir zu Hause.', a: ['Wenn', 'wenn', 'Falls', 'falls'], w: 'Bedingung.' },
    { typ: 'luecke', s: 'Sie lacht, ___ sie traurig ist.', a: ['obwohl'], w: 'Gegengrund.' },
    { typ: 'luecke', s: 'Er ist glücklich, weil er eine neue Arbeit gefunden ___. (haben)', a: ['hat'], w: 'Hilfsverb am Ende.' },
    { typ: 'luecke', s: 'Ich glaube, dass sie heute nicht ___. (kommen)', a: ['kommt'], w: 'Verb am Ende.' },
    { typ: 'luecke', s: 'Ruf mich an, wenn du am Bahnhof ___. (ankommen)', a: ['ankommst'], w: 'trennbares Verb zusammen.' }
  ]
};
