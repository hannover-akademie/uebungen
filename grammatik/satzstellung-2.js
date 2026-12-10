/* Grammatiktrainer – Modul Wörter im Satz 2 (A1–B1, Einheit 12)
   Mittelfeld: Subjekt, Pronomen vor Nomen, Dativ vor Akkusativ, Akk.-Pronomen vor Dat.-Pronomen, TeKaMoLo, Position von nicht, Reflexivpronomen */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['satzstellung-2'] = {
  id: 'satzstellung-2', titel: 'Wörter im Satz 2: Die Mitte', ar: 'ترتيب الكلمات 2: وسط الجملة', niveau: 'A1–B1',
  intro: 'بين الفعل المصرّف وآخر الجملة تقع الكلمات الأخرى: الفاعل والمفعولات والزمن والسبب والطريقة والمكان. ولها أيضًا ترتيب ثابت. ستتعلّم هنا ترتيب المفعولين، وترتيب الضمائر، وقاعدة TeKaMoLo، وموقع nicht.',
  tabVerben: ['📦', 'أفعال بمفعولين'],
  tabPraep: ['🚫', 'موقع nicht'],
  verbenTitel: 'Verben mit Dativ und Akkusativ',
  verbenAr: 'أفعال تأخذ مفعولين',
  verbenText: 'في العمود الثالث: الشخص في الـ Dativ، والشيء في الـ Akkusativ.',
  praepTitel: 'Wo steht nicht?',
  praepAr: 'موقع nicht في الجملة',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. ركّز على ترتيب الكلمات في وسط الجملة. ثم أجب عن الأسئلة. يمكنك إخفاء النص لتتدرّب على الفهم بالسمع فقط.',

  erklaerung: [
    { titel: 'Zwei Objekte: die Reihenfolge', ar: 'ترتيب المفعولين', svg: 'mittelfeld',
      text: 'إذا كان المفعولان اسمين، يأتي الـ Dativ أولًا ثم الـ Akkusativ. وإذا كان أحدهما ضميرًا، يأتي الضمير أولًا. وإذا كانا ضميرين، يأتي ضمير الـ Akkusativ أولًا. انظر إلى الصفوف الثلاثة في الرسم.',
      bsp: [['Ich gebe [n:dem Kind] [m:den Ball].', 'أعطي الطفلَ الكرة.'],
            ['Ich gebe [m:ihn] [n:dem Kind].', 'أعطيها للطفل.'],
            ['Ich gebe [m:ihn] [n:ihm].', 'أعطيها له.']] },
    { titel: 'Das Subjekt nach dem Verb', ar: 'الفاعل بعد الفعل', svg: '',
      text: 'إذا لم يكن الفاعل في المكان الأول، فإنه يأتي غالبًا مباشرة بعد الفعل. ولكن إذا كان المفعول ضميرًا والفاعل اسمًا، فقد يأتي الضمير قبل الفاعل. وهذا في المستوى B1.',
      bsp: [['Heute schenkt **mein Mann** mir Blumen.', 'اليوم يهديني زوجي زهورًا.'],
            ['Gestern hat **er** mir Blumen geschenkt.', 'أمس أهداني زهورًا.'],
            ['Gestern hat **mir** mein Mann Blumen geschenkt.', 'أمس أهداني زوجي زهورًا. (B1)']] },
    { titel: 'Pronomen zuerst', ar: 'الضمائر أولًا', svg: '',
      text: 'الضمائر قصيرة، لذلك تأتي في بداية وسط الجملة، قبل الأسماء والظروف. وهذا يشمل الضمائر الشخصية والضمائر الانعكاسية.',
      bsp: [['Ich zeige **dir** morgen die Stadt.', 'سأريك المدينة غدًا.'],
            ['Kannst du **es** mir heute bringen?', 'هل تستطيع أن تحضره لي اليوم؟'],
            ['Er hat **sich** gestern sehr gefreut.', 'هو فرح كثيرًا أمس.']] },
    { titel: 'TeKaMoLo', ar: 'الزمن، السبب، الطريقة، المكان', svg: '',
      text: 'الكلمات التي تجيب عن الأسئلة متى ولماذا وكيف وأين لها ترتيب عادي: الزمن، ثم السبب، ثم الطريقة، ثم المكان. ونحفظها بكلمة TeKaMoLo، كما في الجزء السفلي من الرسم.',
      bsp: [['Ich fahre **morgen** **mit dem Zug** **nach Berlin**.', 'أسافر غدًا بالقطار إلى برلين.'],
            ['Sie bleibt **heute** **wegen der Erkältung** **zu Hause**.', 'هي تبقى اليوم في البيت بسبب نزلة البرد.'],
            ['Wir gehen **am Abend** **zusammen** **ins Kino**.', 'نذهب في المساء معًا إلى السينما.']] },
    { titel: 'Ein Teil auf Position 1', ar: 'جزء في المكان الأول', svg: '',
      text: 'كل جزء من TeKaMoLo يمكن أن ينتقل إلى المكان الأول، فيبقى الترتيب في البقية كما هو. والأكثر استخدامًا أن يأتي الزمن في المكان الأول.',
      bsp: [['**Morgen** fahre ich mit dem Zug nach Berlin.', 'غدًا أسافر بالقطار إلى برلين.'],
            ['**Mit dem Zug** fahre ich morgen nach Berlin.', 'بالقطار أسافر غدًا إلى برلين.'],
            ['**Nach Berlin** fahre ich morgen mit dem Zug.', 'إلى برلين أسافر غدًا بالقطار.']] },
    { titel: 'Objekte und Angaben', ar: 'المفعولات والظروف معًا', svg: '',
      text: 'المفعول في الـ Dativ يأتي غالبًا قبل الزمن، والمفعول في الـ Akkusativ يأتي غالبًا بعد الزمن. وحرف الجرّ الذي يحتاجه الفعل، كما في warten auf، يأتي غالبًا في آخر وسط الجملة.',
      bsp: [['Ich schreibe **meiner Mutter** heute **eine Karte**.', 'أكتب لأمي اليوم بطاقة.'],
            ['Er wartet schon seit einer Stunde **auf den Bus**.', 'هو ينتظر الباص منذ ساعة.'],
            ['Ich habe gestern lange **mit meiner Schwester** telefoniert.', 'تحدّثت أمس طويلًا مع أختي بالهاتف.']] },
    { titel: 'Wo steht nicht?', ar: 'موقع nicht', svg: '',
      text: 'إذا نفينا الجملة كلها، تأتي nicht غالبًا في الآخر، أو قبل الجزء الثاني من الفعل، أو قبل المكان والصفة. وإذا نفينا كلمة واحدة فقط، تأتي nicht قبل هذه الكلمة. والتفاصيل في قسم «موقع nicht» وفي الدرس 15.',
      bsp: [['Ich kenne den Mann **nicht**.', 'لا أعرف الرجل.'],
            ['Ich kann heute **nicht** kommen.', 'لا أستطيع أن آتي اليوم.'],
            ['Er wohnt **nicht** in Hannover.', 'هو لا يسكن في هانوفر.']] },
    { titel: 'Betonung verändert die Ordnung', ar: 'التأكيد يغيّر الترتيب (B1)', svg: '',
      text: 'المعلومة الجديدة أو المهمة تأتي غالبًا في آخر وسط الجملة. لذلك قد يتغيّر الترتيب العادي عندما نريد التأكيد على شيء.',
      bsp: [['Ich habe das Buch **meinem Bruder** gegeben. (nicht meiner Schwester)', 'أعطيت الكتاب لأخي. (وليس لأختي)'],
            ['Wir fahren mit dem Zug **morgen** nach Berlin, nicht heute.', 'نسافر بالقطار غدًا إلى برلين، وليس اليوم.'],
            ['Er hat den Brief **gestern** geschickt.', 'هو أرسل الخطاب أمس.']] }
  ],

  tabellen: [
    { titel: 'Dativ und Akkusativ im Mittelfeld', ar: 'ترتيب المفعولين',
      kopf: ['Fall', 'Reihenfolge', 'Beispiel'],
      zeilen: [['zwei Nomen', 'Dativ → Akkusativ', 'Ich schenke meiner Mutter einen Schal.'], ['Akk. ist Pronomen', 'Akkusativ → Dativ', 'Ich schenke ihn meiner Mutter.'], ['Dat. ist Pronomen', 'Dativ → Akkusativ', 'Ich schenke ihr einen Schal.'], ['zwei Pronomen', 'Akkusativ → Dativ', 'Ich schenke ihn ihr.']],
      hinweis: 'قاعدة قصيرة: الضمير قبل الاسم، وبين الضميرين يأتي الـ Akkusativ أولًا.' },
    { titel: 'TeKaMoLo', ar: 'ترتيب الظروف',
      kopf: ['', 'Frage', 'Beispiele'],
      zeilen: [['Te – temporal', 'wann? wie lange?', 'heute, am Montag, seit drei Jahren'], ['Ka – kausal', 'warum?', 'wegen des Wetters, deshalb'], ['Mo – modal', 'wie? womit? mit wem?', 'schnell, mit dem Auto, allein, gern'], ['Lo – lokal', 'wo? wohin? woher?', 'in Kairo, nach Hause, aus dem Büro']] },
    { titel: 'Die komplette Ordnung', ar: 'الترتيب الكامل للجملة',
      kopf: ['Pos. 1', 'Verb', 'Mitte', 'Ende'],
      zeilen: [['Ich', 'habe', 'dir gestern wegen des Staus mit dem Handy aus dem Auto', 'geschrieben.'], ['Gestern', 'habe', 'ich dir wegen des Staus mit dem Handy aus dem Auto', 'geschrieben.'], ['Meine Mutter', 'hat', 'ihn ihm am Abend schnell in die Tasche', 'gesteckt.']],
      hinweis: 'في الكلام لا نضع كل هذه الأجزاء في جملة واحدة غالبًا. الجدول يوضّح القاعدة فقط.' },
    { titel: 'Typische Fehler', ar: 'أخطاء شائعة',
      kopf: ['falsch', 'richtig', 'Regel'],
      zeilen: [['Ich gebe den Ball dem Kind.', 'Ich gebe dem Kind den Ball.', 'اسمان: Dativ أولًا'], ['Ich gebe dem Kind ihn.', 'Ich gebe ihn dem Kind.', 'الضمير أولًا'], ['Ich gebe ihm ihn.', 'Ich gebe ihn ihm.', 'ضميران: Akkusativ أولًا'],
               ['Ich fahre nach Berlin morgen.', 'Ich fahre morgen nach Berlin.', 'الزمن قبل المكان'], ['Ich fahre mit dem Bus heute.', 'Ich fahre heute mit dem Bus.', 'الزمن قبل الطريقة'], ['Ich nicht komme.', 'Ich komme nicht.', 'nicht بعد الفعل']] }
  ],

  // [Verb, Arabisch, Dativ + Akkusativ, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['geben', 'يعطي', 'jemandem etwas', 'Gib **mir** bitte **das Salz**!', 'أعطني الملح من فضلك!'],
      ['schenken', 'يهدي', 'jemandem etwas', 'Ich schenke **meiner Frau** **Blumen**.', 'أهدي زوجتي زهورًا.'],
      ['zeigen', 'يُري', 'jemandem etwas', 'Ich zeige **dir** **meine Wohnung**.', 'سأريك شقتي.'],
      ['bringen', 'يُحضر', 'jemandem etwas', 'Der Kellner bringt **uns** **die Karte**.', 'النادل يحضر لنا القائمة.'],
      ['schreiben', 'يكتب', 'jemandem etwas', 'Ich schreibe **meinem Freund** **eine Nachricht**.', 'أكتب لصديقي رسالة.'],
      ['kaufen', 'يشتري', 'jemandem etwas', 'Sie kauft **ihrem Sohn** **ein Fahrrad**.', 'هي تشتري لابنها دراجة.'],
      ['erklären', 'يشرح', 'jemandem etwas', 'Die Lehrerin erklärt **uns** **die Grammatik**.', 'المعلّمة تشرح لنا القواعد.'],
      ['sagen', 'يقول', 'jemandem etwas', 'Sag **mir** bitte **deine Telefonnummer**!', 'قل لي رقم هاتفك من فضلك!']
    ],
    a2: [
      ['empfehlen', 'ينصح بـ', 'jemandem etwas', 'Ich empfehle **Ihnen** **das Restaurant am Markt**.', 'أنصحك بالمطعم عند السوق.'],
      ['leihen', 'يُعير', 'jemandem etwas', 'Kannst du **mir** **dein Auto** leihen?', 'هل تستطيع أن تعيرني سيارتك؟'],
      ['schicken', 'يرسل', 'jemandem etwas', 'Ich schicke **dir** **die Fotos** heute Abend.', 'سأرسل لك الصور الليلة.'],
      ['erzählen', 'يحكي', 'jemandem etwas', 'Opa erzählt **den Kindern** **eine Geschichte**.', 'الجد يحكي للأطفال قصة.'],
      ['wünschen', 'يتمنّى لـ', 'jemandem etwas', 'Wir wünschen **dir** **alles Gute**.', 'نتمنّى لك كل خير.'],
      ['zurückgeben', 'يُرجع', 'jemandem etwas', 'Ich gebe **dir** **das Buch** morgen zurück.', 'سأرجع لك الكتاب غدًا.'],
      ['anbieten', 'يعرض', 'jemandem etwas', 'Darf ich **Ihnen** **etwas zu trinken** anbieten?', 'هل تسمح لي أن أعرض عليك شيئًا تشربه؟'],
      ['beschreiben', 'يصف', 'jemandem etwas', 'Können Sie **mir** **den Weg** beschreiben?', 'هل يمكنك أن تصف لي الطريق؟']
    ],
    b1: [
      ['mitteilen', 'يُبلغ', 'jemandem etwas', 'Bitte teilen Sie **uns** **Ihre neue Adresse** mit.', 'من فضلك أبلغنا بعنوانك الجديد.'],
      ['überweisen', 'يحوّل (مالًا)', 'jemandem etwas', 'Ich überweise **dem Vermieter** **die Miete**.', 'أحوّل الإيجار إلى المؤجّر.'],
      ['verbieten', 'يمنع', 'jemandem etwas', 'Der Arzt hat **ihm** **das Rauchen** verboten.', 'الطبيب منعه من التدخين.'],
      ['erlauben', 'يسمح', 'jemandem etwas', 'Die Eltern erlauben **ihr** **die Reise** nicht.', 'الوالدان لا يسمحان لها بالرحلة.'],
      ['vorschlagen', 'يقترح', 'jemandem etwas', 'Ich schlage **Ihnen** **einen neuen Termin** vor.', 'أقترح عليك موعدًا جديدًا.'],
      ['beweisen', 'يثبت', 'jemandem etwas', 'Ich beweise **dir** **das Gegenteil**.', 'سأثبت لك العكس.'],
      ['verschweigen', 'يُخفي', 'jemandem etwas', 'Er hat **mir** **die Wahrheit** verschwiegen.', 'هو أخفى عني الحقيقة.'],
      ['ausrichten', 'يبلّغ رسالة', 'jemandem etwas', 'Richten Sie **Ihrem Mann** **schöne Grüße** aus!', 'بلّغ زوجك تحياتي!']
    ]
  },

  // [Fall, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['ganzer Satz: am Ende', 'نفي الجملة: في الآخر', 'Ich verstehe dich **nicht**.', 'لا أفهمك.', '', ''],
    ['vor dem zweiten Verbteil', 'قبل الجزء الثاني من الفعل', 'Ich habe ihn **nicht** gesehen.', 'لم أره.', '', 'وكذلك قبل المصدر والسابقة.'],
    ['vor dem Adjektiv', 'قبل الصفة', 'Das Essen ist **nicht** scharf.', 'الطعام ليس حارًّا.', '', ''],
    ['vor dem Ort / der Richtung', 'قبل المكان أو الاتجاه', 'Wir fahren **nicht** nach Hamburg.', 'لا نسافر إلى هامبورغ.', '', ''],
    ['vor Präposition des Verbs', 'قبل حرف الجرّ الخاص بالفعل', 'Ich warte **nicht** auf dich.', 'لا أنتظرك.', '', ''],
    ['nach Zeit und Objekten', 'بعد الزمن والمفعولات', 'Ich habe meine Mutter gestern **nicht** angerufen.', 'لم أتصل بأمي أمس.', '', ''],
    ['vor einem Wort (Teilnegation)', 'نفي كلمة واحدة', 'Ich komme **nicht heute**, sondern morgen.', 'لا آتي اليوم، بل غدًا.', '', 'غالبًا مع sondern. (A2)'],
    ['nicht + Nomen mit Artikel', 'مع اسم معرّف', 'Das ist **nicht** mein Handy.', 'هذا ليس هاتفي.', '', 'مع النكرة: kein.']
  ],
  praepHinweis: 'قاعدة عملية: ضع nicht في آخر الجملة، ثم حرّكها إلى الأمام قبل الجزء الثاني من الفعل، أو قبل الصفة أو المكان إن وُجدت.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Dativ oder Akkusativ zuerst?', ar: 'اختر الترتيب الصحيح', niveau: 'A1–A2', items: [
      { s: 'Welcher Satz ist richtig?', o: ['Ich gebe dem Mann das Geld.', 'Ich gebe das Geld dem Mann.', 'Ich dem Mann gebe das Geld.'], a: 0, w: 'اسمان: Dativ أولًا.' },
      { s: 'Welcher Satz ist richtig?', o: ['Ich gebe es dem Mann.', 'Ich gebe dem Mann es.', 'Ich es gebe dem Mann.'], a: 0, w: 'الضمير أولًا.' },
      { s: 'Welcher Satz ist richtig?', o: ['Ich gebe ihm das Geld.', 'Ich gebe das Geld ihm.', 'Ihm ich gebe das Geld.'], a: 0, w: 'الضمير أولًا.' },
      { s: 'Welcher Satz ist richtig?', o: ['Ich gebe es ihm.', 'Ich gebe ihm es.', 'Ich es ihm gebe.'], a: 0, w: 'ضميران: Akkusativ أولًا.' },
      { s: 'Welcher Satz ist richtig?', o: ['Zeigst du mir dein Zimmer?', 'Zeigst du dein Zimmer mir?', 'Zeigst mir du dein Zimmer?'], a: 0, w: 'الضمير أولًا.' },
      { s: 'Welcher Satz ist richtig?', o: ['Sie schenkt ihrer Schwester eine Tasche.', 'Sie schenkt eine Tasche ihrer Schwester.', 'Sie ihrer Schwester schenkt eine Tasche.'], a: 0, w: 'اسمان: Dativ أولًا.' },
      { s: 'Welcher Satz ist richtig?', o: ['Sie schenkt sie ihrer Schwester.', 'Sie schenkt ihrer Schwester sie.', 'Sie sie schenkt ihrer Schwester.'], a: 0, w: 'الضمير أولًا.' },
      { s: 'Welcher Satz ist richtig?', o: ['Kannst du sie mir geben?', 'Kannst du mir sie geben?', 'Kannst du geben sie mir?'], a: 0, w: 'ضميران: Akkusativ أولًا.' }
    ] },
    { id: 'u2', typ: 'satzbau', titel: 'Zeit, Grund, Art, Ort', ar: 'رتّب الكلمات حسب TeKaMoLo', niveau: 'A2', items: [
      { w: ['Ich', 'fahre', 'morgen', 'mit', 'dem', 'Bus', 'zur', 'Arbeit'], p: '.', alt: [['Morgen', 'fahre', 'ich', 'mit', 'dem', 'Bus', 'zur', 'Arbeit']], ar: 'غدًا أذهب بالباص إلى العمل.', g: 'Te → Mo → Lo.' },
      { w: ['Wir', 'essen', 'am', 'Sonntag', 'oft', 'bei', 'meinen', 'Eltern'], p: '.', alt: [['Am', 'Sonntag', 'essen', 'wir', 'oft', 'bei', 'meinen', 'Eltern']], ar: 'يوم الأحد نأكل غالبًا عند والديّ.', g: 'Te → Lo.' },
      { w: ['Sie', 'geht', 'jeden', 'Morgen', 'zu', 'Fuß', 'in', 'die', 'Schule'], p: '.', alt: [['Jeden', 'Morgen', 'geht', 'sie', 'zu', 'Fuß', 'in', 'die', 'Schule']], ar: 'هي تذهب كل صباح سيرًا إلى المدرسة.', g: 'Te → Mo → Lo.' },
      { w: ['Er', 'bleibt', 'heute', 'wegen', 'des', 'Fiebers', 'im', 'Bett'], p: '.', alt: [['Heute', 'bleibt', 'er', 'wegen', 'des', 'Fiebers', 'im', 'Bett']], ar: 'هو يبقى اليوم في السرير بسبب الحمّى.', g: 'Te → Ka → Lo.' },
      { w: ['Ich', 'habe', 'gestern', 'allein', 'im', 'Park', 'gegessen'], p: '.', alt: [['Gestern', 'habe', 'ich', 'allein', 'im', 'Park', 'gegessen']], ar: 'أمس أكلت وحدي في الحديقة.', g: 'Te → Mo → Lo.' },
      { w: ['Wir', 'fliegen', 'im', 'August', 'mit', 'den', 'Kindern', 'nach', 'Assuan'], p: '.', alt: [['Im', 'August', 'fliegen', 'wir', 'mit', 'den', 'Kindern', 'nach', 'Assuan']], ar: 'في أغسطس نسافر مع الأطفال إلى أسوان.', g: 'Te → Mo → Lo.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'Pronomen ersetzen', ar: 'استبدل الاسم بضمير', niveau: 'A2', items: [
      { s: 'Ich gebe dem Kind den Apfel. → Ich gebe ___', o: ['ihn dem Kind.', 'dem Kind ihn.', 'ihm ihn.'], a: 0, w: 'الضمير أولًا.' },
      { s: 'Ich gebe dem Kind den Apfel. → Ich gebe ___', o: ['ihm den Apfel.', 'den Apfel ihm.', 'ihn ihm den Apfel.'], a: 0, w: 'الضمير أولًا.' },
      { s: 'Ich gebe dem Kind den Apfel. → Ich gebe ___', o: ['ihn ihm.', 'ihm ihn.', 'ihn es.'], a: 0, w: 'ضميران: Akkusativ أولًا.' },
      { s: 'Er zeigt seiner Frau die Fotos. → Er zeigt ___', o: ['sie ihr.', 'ihr sie.', 'sie sie.'], a: 0, w: 'ضميران: Akkusativ أولًا.' },
      { s: 'Wir schenken unserem Vater eine Uhr. → Wir schenken ___', o: ['ihm eine Uhr.', 'eine Uhr ihm.', 'ihr ihm.'], a: 0, w: 'الضمير أولًا.' },
      { s: 'Sie erklärt den Schülern die Aufgabe. → Sie erklärt ___', o: ['sie ihnen.', 'ihnen sie.', 'ihr sie.'], a: 0, w: 'ضميران: Akkusativ أولًا.' },
      { s: 'Ich bringe dir den Kaffee. → Ich bringe ___', o: ['ihn dir.', 'dir ihn.', 'dich ihn.'], a: 0, w: 'ضميران: Akkusativ أولًا.' },
      { s: 'Kannst du mir das Buch leihen? → Kannst du ___ leihen?', o: ['es mir', 'mir es', 'es mich'], a: 0, w: 'ضميران: Akkusativ أولًا.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'Wo steht nicht?', ar: 'اختر موقع nicht الصحيح', niveau: 'A1–A2', items: [
      { s: 'Welcher Satz ist richtig?', o: ['Ich kenne ihn nicht.', 'Ich nicht kenne ihn.', 'Ich kenne nicht ihn.'], a: 0, w: 'نفي الجملة: في الآخر.' },
      { s: 'Welcher Satz ist richtig?', o: ['Ich kann heute nicht kommen.', 'Ich kann heute kommen nicht.', 'Ich nicht kann heute kommen.'], a: 0, w: 'قبل المصدر.' },
      { s: 'Welcher Satz ist richtig?', o: ['Die Suppe ist nicht heiß.', 'Die Suppe ist heiß nicht.', 'Die Suppe nicht ist heiß.'], a: 0, w: 'قبل الصفة.' },
      { s: 'Welcher Satz ist richtig?', o: ['Wir wohnen nicht in Berlin.', 'Wir wohnen in Berlin nicht.', 'Wir nicht wohnen in Berlin.'], a: 0, w: 'قبل المكان.' },
      { s: 'Welcher Satz ist richtig?', o: ['Er hat die Hausaufgaben nicht gemacht.', 'Er hat nicht die Hausaufgaben gemacht.', 'Er hat die Hausaufgaben gemacht nicht.'], a: 0, w: 'بعد المفعول وقبل التصريف الثالث.' },
      { s: 'Welcher Satz ist richtig?', o: ['Ich rufe dich morgen nicht an.', 'Ich rufe dich nicht morgen an nicht.', 'Ich rufe nicht dich morgen an.'], a: 0, w: 'قبل السابقة.' },
      { s: 'Welcher Satz ist richtig?', o: ['Sie wartet nicht auf den Bus.', 'Sie wartet auf den Bus nicht.', 'Sie nicht wartet auf den Bus.'], a: 0, w: 'قبل حرف الجرّ الخاص بالفعل.' },
      { s: 'Welcher Satz ist richtig?', o: ['Das ist nicht meine Tasche.', 'Das ist meine Tasche nicht.', 'Das nicht ist meine Tasche.'], a: 0, w: 'قبل الاسم المعرّف.' }
    ] },
    { id: 'u5', typ: 'satzbau', titel: 'Sätze mit zwei Objekten', ar: 'رتّب الجمل', niveau: 'A2', items: [
      { w: ['Ich', 'schreibe', 'meiner', 'Oma', 'einen', 'Brief'], p: '.', alt: [], ar: 'أكتب لجدتي خطابًا.', g: 'Dativ ثم Akkusativ.' },
      { w: ['Kannst', 'du', 'mir', 'den', 'Weg', 'zeigen'], p: '?', alt: [], ar: 'هل تستطيع أن تريني الطريق؟', g: 'الضمير أولًا.' },
      { w: ['Ich', 'habe', 'es', 'ihm', 'gestern', 'gesagt'], p: '.', alt: [['Gestern', 'habe', 'ich', 'es', 'ihm', 'gesagt']], ar: 'قلت له ذلك أمس.', g: 'ضميران: Akkusativ أولًا، ثم الزمن.' },
      { w: ['Er', 'hat', 'ihr', 'zum', 'Geburtstag', 'Blumen', 'geschenkt'], p: '.', alt: [['Zum', 'Geburtstag', 'hat', 'er', 'ihr', 'Blumen', 'geschenkt']], ar: 'أهداها زهورًا في عيد ميلادها.', g: 'الضمير أولًا.' },
      { w: ['Bringst', 'du', 'sie', 'mir', 'morgen'], p: '?', alt: [], ar: 'هل تحضرها لي غدًا؟', g: 'Akkusativ ثم Dativ ثم الزمن.' },
      { w: ['Die', 'Ärztin', 'erklärt', 'dem', 'Patienten', 'die', 'Therapie'], p: '.', alt: [], ar: 'الطبيبة تشرح للمريض العلاج.', g: 'Dativ ثم Akkusativ.' }
    ] },
    { id: 'u6', typ: 'sortieren', titel: 'Te, Ka, Mo oder Lo?', ar: 'صنّف حسب TeKaMoLo', niveau: 'A2–B1',
      gruppen: ['Te (wann?)', 'Ka (warum?)', 'Mo (wie?)', 'Lo (wo / wohin?)'], items: [
      { s: '*am Montag*', a: 0, w: 'زمن.' },
      { s: '*wegen des Streiks*', a: 1, w: 'سبب.' },
      { s: '*mit dem Fahrrad*', a: 2, w: 'طريقة.' },
      { s: '*nach Hause*', a: 3, w: 'اتجاه.' },
      { s: '*seit zwei Jahren*', a: 0, w: 'زمن.' },
      { s: '*aus Angst*', a: 1, w: 'سبب.' },
      { s: '*zusammen*', a: 2, w: 'طريقة.' },
      { s: '*im Garten*', a: 3, w: 'مكان.' },
      { s: '*gestern Abend*', a: 0, w: 'زمن.' },
      { s: '*schnell*', a: 2, w: 'طريقة.' },
      { s: '*wegen der Kinder*', a: 1, w: 'سبب.' },
      { s: '*in die Stadt*', a: 3, w: 'اتجاه.' }
    ] },
    { id: 'u7', typ: 'mc', titel: 'Welcher Satz ist richtig?', ar: 'اختر الجملة الطبيعية', niveau: 'A2–B1', items: [
      { s: 'Welcher Satz ist richtig?', o: ['Ich fahre heute mit dem Auto nach Bremen.', 'Ich fahre nach Bremen heute mit dem Auto.', 'Ich fahre mit dem Auto nach Bremen heute.'], a: 0, w: 'Te → Mo → Lo.' },
      { s: 'Welcher Satz ist richtig?', o: ['Er arbeitet seit einem Jahr in einer Bank.', 'Er arbeitet in einer Bank seit einem Jahr.', 'Er seit einem Jahr arbeitet in einer Bank.'], a: 0, w: 'Te → Lo.' },
      { s: 'Welcher Satz ist richtig?', o: ['Sie hat mir gestern eine Nachricht geschickt.', 'Sie hat gestern eine Nachricht mir geschickt.', 'Sie hat eine Nachricht mir gestern geschickt.'], a: 0, w: 'الضمير أولًا، ثم الزمن.' },
      { s: 'Welcher Satz ist richtig?', o: ['Wir sind am Wochenende wegen des Regens zu Hause geblieben.', 'Wir sind zu Hause am Wochenende wegen des Regens geblieben.', 'Wir sind wegen des Regens zu Hause am Wochenende geblieben.'], a: 0, w: 'Te → Ka → Lo.' },
      { s: 'Welcher Satz ist richtig?', o: ['Ich habe mich sehr über das Geschenk gefreut.', 'Ich habe sehr über das Geschenk mich gefreut.', 'Ich habe über das Geschenk gefreut mich sehr.'], a: 0, w: 'الضمير الانعكاسي أولًا.' },
      { s: 'Welcher Satz ist richtig?', o: ['Heute gebe ich es dir zurück.', 'Heute gebe ich dir es zurück.', 'Heute ich gebe es dir zurück.'], a: 0, w: 'ضميران: Akkusativ أولًا.' },
      { s: 'Welcher Satz ist richtig?', o: ['Morgen bringt dir der Postbote das Paket.', 'Morgen bringt das Paket der Postbote dir.', 'Morgen der Postbote bringt dir das Paket.'], a: 0, w: 'الضمير قد يأتي قبل الفاعل الاسم. (B1)' },
      { s: 'Welcher Satz ist richtig?', o: ['Ich gehe jeden Tag gern zu Fuß zur Arbeit.', 'Ich gehe zur Arbeit jeden Tag gern zu Fuß.', 'Ich gehe gern zu Fuß zur Arbeit jeden Tag.'], a: 0, w: 'Te → Mo → Lo.' }
    ] },
    { id: 'u8', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A2–B1', items: [
      { s: 'Ich kaufe meine Tochter ein Fahrrad.', f: 2, k: 'meiner', w: 'الشخص في الـ Dativ ← meiner Tochter.' },
      { s: 'Ich wünsche dich alles Gute zum Geburtstag.', f: 2, k: 'dir', w: 'wünschen + Dativ (الشخص) ← dir.' },
      { s: 'Er hat seiner Mutter einen Brief geschreibt und ihn geschickt.', f: 6, k: 'geschrieben', w: 'schreiben ← geschrieben.' },
      { s: 'Ich habe dir gestern nicht angerufen.', f: 2, k: 'dich', w: 'anrufen + Akkusativ ← dich.' },
      { s: 'Wir schenken unserer Lehrerin einem Buch.', f: 4, k: 'ein', w: 'المفعول به ← Akkusativ: ein Buch.' },
      { s: 'Zeig mich bitte deine Fotos!', f: 1, k: 'mir', w: 'zeigen + Dativ (الشخص) ← mir.' },
      { s: 'Sie erklärt den Kinder die Regeln.', f: 3, k: 'Kindern', w: 'Dativ Plural ← den Kindern.' },
      { s: 'Ich gebe es ihn heute.', f: 3, k: 'ihm', w: 'الشخص في الـ Dativ ← ihm.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Geschenke für die Familie', ar: 'هدايا للعائلة', niveau: 'A2', stimme: 'w',
      saetze: [
        'Nächste Woche fliege ich mit meinen Kindern nach Kairo.',
        'Ich bringe meiner Familie viele Geschenke mit.',
        'Meiner Mutter kaufe ich einen warmen Schal.',
        'Meinem Vater schenke ich eine neue Uhr, er wünscht sie sich schon lange.',
        'Meiner Schwester habe ich ein Buch gekauft, ich gebe es ihr am ersten Abend.',
        'Den Kindern meines Bruders bringe ich deutsche Schokolade mit.',
        'Die Koffer packe ich am Wochenende zusammen mit meinem Mann.',
        'Hoffentlich gefallen ihnen die Geschenke!'
      ],
      fragen: [
        { s: 'Wohin fliegt die Frau?', o: ['nach Kairo', 'nach Alexandria', 'nach Berlin'], a: 0, w: 'fliege ich … nach Kairo.' },
        { s: 'Was bekommt die Mutter?', o: ['einen Schal', 'eine Uhr', 'ein Buch'], a: 0, w: 'Meiner Mutter kaufe ich einen warmen Schal.' },
        { s: 'Wann bekommt die Schwester das Buch?', o: ['am ersten Abend', 'am Flughafen', 'am letzten Tag'], a: 0, w: 'ich gebe es ihr am ersten Abend.' },
        { s: 'Was bekommen die Kinder des Bruders?', o: ['Schokolade', 'Spielzeug', 'Kleidung'], a: 0, w: 'deutsche Schokolade.' }
      ] },
    { id: 'h2', titel: 'Ein schwieriger Tag', ar: 'يوم صعب', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        'Gestern bin ich wegen eines Streiks nicht mit der Bahn zur Arbeit gefahren.',
        'Ich bin stattdessen mit dem Fahrrad durch die Stadt gefahren.',
        'Leider habe ich unterwegs mein Handy verloren.',
        'Ein netter Mann hat es gefunden und es mir am Nachmittag ins Büro gebracht.',
        'Ich habe ihm aus Dank eine Schachtel Pralinen geschenkt.',
        'Am Abend habe ich meiner Frau die ganze Geschichte erzählt.',
        'Sie hat mir gesagt: Du hast heute wirklich Glück gehabt!',
        'Heute fahre ich wieder ganz normal mit der Bahn.'
      ],
      fragen: [
        { s: 'Warum ist der Mann nicht mit der Bahn gefahren?', o: ['wegen eines Streiks', 'wegen des Regens', 'wegen einer Verspätung'], a: 0, w: 'wegen eines Streiks.' },
        { s: 'Was hat er unterwegs verloren?', o: ['sein Handy', 'seine Tasche', 'seinen Schlüssel'], a: 0, w: 'mein Handy verloren.' },
        { s: 'Wann hat der Mann das Handy ins Büro gebracht?', o: ['am Nachmittag', 'am Abend', 'am Morgen'], a: 0, w: 'am Nachmittag ins Büro gebracht.' },
        { s: 'Was hat er dem Mann geschenkt?', o: ['Pralinen', 'Geld', 'Blumen'], a: 0, w: 'eine Schachtel Pralinen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Ich schenke meinem Bruder ein Buch.', 'Ich schenke ein Buch meinem Bruder.', 'Ich meinem Bruder schenke ein Buch.'], a: 0, w: 'Dativ ثم Akkusativ.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Ich schenke es meinem Bruder.', 'Ich schenke meinem Bruder es.', 'Ich es schenke meinem Bruder.'], a: 0, w: 'الضمير أولًا.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Ich schenke es ihm.', 'Ich schenke ihm es.', 'Ich ihm es schenke.'], a: 0, w: 'ضميران: Akkusativ أولًا.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Wir fahren morgen nach Köln.', 'Wir fahren nach Köln morgen.', 'Wir morgen fahren nach Köln.'], a: 0, w: 'Te → Lo.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Sie fährt jeden Tag mit dem Rad zur Uni.', 'Sie fährt zur Uni jeden Tag mit dem Rad.', 'Sie fährt mit dem Rad zur Uni jeden Tag.'], a: 0, w: 'Te → Mo → Lo.' },
    { typ: 'mc', s: 'Was bedeutet TeKaMoLo?', o: ['temporal – kausal – modal – lokal', 'Telefon – Kasse – Montag – Lohn', 'Text – Kapitel – Modul – Lektion'], a: 0, w: 'ترتيب الظروف.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Ich habe ihn nicht gesehen.', 'Ich habe nicht ihn gesehen.', 'Ich habe ihn gesehen nicht.'], a: 0, w: 'nicht قبل التصريف الثالث.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Das Wetter ist heute nicht schön.', 'Das Wetter ist heute schön nicht.', 'Das Wetter nicht ist heute schön.'], a: 0, w: 'nicht قبل الصفة.' },
    { typ: 'mc', s: 'Kannst du ___ bitte geben? (die Tasche, mir)', o: ['sie mir', 'mir sie', 'sie mich'], a: 0, w: 'ضميران: Akkusativ أولًا.' },
    { typ: 'mc', s: 'Ich erkläre ___ die Aufgabe. (ihr)', o: ['ihr', 'sie', 'ihnen'], a: 0, w: 'الشخص في Dativ ← ihr.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Er ist gestern wegen des Staus zu spät gekommen.', 'Er ist wegen des Staus gestern zu spät gekommen zu spät.', 'Er ist zu spät gestern wegen des Staus gekommen.'], a: 0, w: 'Te → Ka.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Ich warte nicht auf dich.', 'Ich warte auf dich nicht.', 'Ich nicht warte auf dich.'], a: 0, w: 'nicht قبل حرف الجرّ الخاص بالفعل.' },
    { typ: 'luecke', s: 'Ich gebe ___ den Schlüssel. (du → Dativ)', a: ['dir'], w: 'Dativ ← dir.' },
    { typ: 'luecke', s: 'Ich gebe ___ dir. (der Schlüssel → Pronomen)', a: ['ihn'], w: 'Akkusativ ← ihn.' },
    { typ: 'luecke', s: 'Wir zeigen ___ unsere Stadt. (die Gäste → Dativ Plural, Pronomen)', a: ['ihnen'], w: 'Dativ Plural ← ihnen.' },
    { typ: 'luecke', s: 'Sie schenkt ___ ihrem Mann. (das Buch → Pronomen)', a: ['es'], w: 'Akkusativ ← es.' },
    { typ: 'luecke', s: 'Ich bringe es ___ morgen. (Sie → Dativ)', a: ['Ihnen'], w: 'Dativ formell ← Ihnen.' },
    { typ: 'luecke', s: 'Ich komme heute ___, ich bin krank.', a: ['nicht'], w: 'نفي الجملة.' },
    { typ: 'luecke', s: 'Ich habe ___ gestern eine E-Mail geschrieben. (er → Dativ)', a: ['ihm'], w: 'Dativ ← ihm.' },
    { typ: 'luecke', s: 'Kannst du ___ mir leihen? (dein Fahrrad → Pronomen)', a: ['es'], w: 'Akkusativ ← es.' }
  ]
};
