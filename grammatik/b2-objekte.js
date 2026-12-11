/* Grammatiktrainer – Modul Position von Dativ- und Akkusativobjekt (B2, Kapitel B·3)
   Nomen: Dativ vor Akkusativ · Pronomen: Akkusativ vor Dativ · Pronomen vor Nomen · Pronomen vor dem Subjekt · neue Information am Ende */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-objekte'] = {
  id: 'b2-objekte', titel: 'Position von Dativ- und Akkusativobjekt', ar: 'ترتيب المفعولين في الجملة', niveau: 'B2',
  intro: 'بعض الأفعال تأخذ مفعولين: شخصًا في Dativ وشيئًا في Akkusativ (geben, schenken, zeigen …). ترتيبهما في وسط الجملة يتبع قواعد واضحة: الضمائر قبل الأسماء، والاسمان بترتيب Dativ ثم Akkusativ، والضميران بترتيب Akkusativ ثم Dativ.',
  tabVerben: ['🎁', 'أفعال بمفعولين'],
  tabPraep: ['🔢', 'قواعد الترتيب'],
  verbenTitel: 'Verben mit Dativ und Akkusativ',
  verbenAr: 'أفعال تأخذ شخصًا (Dativ) وشيئًا (Akkusativ)',
  verbenText: 'العمود الثالث فيه التصريف الثالث (Perfekt).',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Die Reihenfolge im Mittelfeld',
  praepAr: 'الترتيب في وسط الجملة',
  praepSvg: 'wem-was',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى ترتيب المفعولين بعد الفعل. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Zwei Nomen: Dativ vor Akkusativ', ar: 'اسمان: الشخص قبل الشيء', svg: 'wem-was',
      text: 'إذا كان المفعولان اسمين، يأتي الشخص (Dativ) أوّلًا، ثم الشيء (Akkusativ).',
      bsp: [['Ich schenke [m:meinem Vater] [f:eine Uhr].', 'أهدي أبي ساعة.'],
            ['Die Lehrerin erklärt [p:den Schülern] [f:die Aufgabe].', 'تشرح المعلّمة للتلاميذ المهمّة.']] },
    { titel: 'Zwei Pronomen: Akkusativ vor Dativ', ar: 'ضميران: ضمير الشيء قبل ضمير الشخص', svg: 'pron-stellung',
      text: 'إذا كان المفعولان ضميرين، ينعكس الترتيب: ضمير Akkusativ أوّلًا، ثم ضمير Dativ. احفظ: es ihm، sie ihr، ihn uns.',
      bsp: [['Ich schenke **sie ihm**.', 'أهديه إيّاها.'],
            ['Kannst du **es mir** erklären?', 'هل تستطيع أن تشرحه لي؟']] },
    { titel: 'Pronomen vor Nomen', ar: 'الضمير قبل الاسم دائمًا', svg: '',
      text: 'إذا كان أحد المفعولين ضميرًا والآخر اسمًا، يأتي الضمير أوّلًا، مهما كانت حالته.',
      bsp: [['Ich schenke **ihm** [f:eine Uhr].', 'أهديه ساعة.'],
            ['Ich schenke **sie** [m:meinem Vater].', 'أهديها لأبي.'],
            ['Zeig **mir** bitte [n:das Foto]!', 'أرني الصورة من فضلك!']] },
    { titel: 'Pronomen direkt nach dem Verb', ar: 'الضمير يأتي مباشرةً بعد الفعل', svg: '',
      text: 'في وسط الجملة تأتي الضمائر القصيرة في البداية. لذلك يمكن أن يأتي ضمير المفعول قبل الفاعل إذا كان الفاعل اسمًا.',
      bsp: [['Gestern hat **ihn** mein Bruder angerufen.', 'أمس اتّصل به أخي.'],
            ['Hat **dir** der Arzt das Medikament gegeben?', 'هل أعطاك الطبيب الدواء؟']] },
    { titel: 'Neue Information am Ende (B2)', ar: 'المعلومة الجديدة في آخر الجملة', svg: '',
      text: 'في الكلام نضع المعلومة الجديدة أو المهمّة في الآخر. إذا كان الشيء معروفًا (أداة تعريف) والشخص جديدًا (أداة نكرة)، يجوز أن يأتي الشيء قبل الشخص.',
      bsp: [['Ich habe das Buch **einer Freundin** geliehen.', 'أعرت الكتاب لصديقة.'],
            ['Wem hast du den Schlüssel gegeben? – Ich habe ihn **dem Nachbarn** gegeben.', 'لمن أعطيت المفتاح؟ – أعطيته للجار.']] }
  ],

  tabellen: [
    { titel: 'Die vier Grundregeln', ar: 'القواعد الأربع',
      kopf: ['Fall', 'Reihenfolge', 'Beispiel'],
      zeilen: [['Nomen + Nomen', 'Dativ → Akkusativ', 'Ich gebe dem Kind den Ball.'], ['Pronomen + Nomen', 'Pronomen → Nomen', 'Ich gebe ihm den Ball.'], ['Nomen + Pronomen', 'Pronomen → Nomen', 'Ich gebe ihn dem Kind.'], ['Pronomen + Pronomen', 'Akkusativ → Dativ', 'Ich gebe ihn ihm.']] },
    { titel: 'Personalpronomen im Dativ und Akkusativ', ar: 'الضمائر في Dativ و Akkusativ',
      kopf: ['Nominativ', 'Akkusativ', 'Dativ'],
      zeilen: [['ich', 'mich', 'mir'], ['du', 'dich', 'dir'], ['er', 'ihn', 'ihm'], ['sie', 'sie', 'ihr'], ['es', 'es', 'ihm'], ['wir', 'uns', 'uns'], ['ihr', 'euch', 'euch'], ['sie / Sie', 'sie / Sie', 'ihnen / Ihnen']] }
  ],

  // [Verb, Arabisch, Perfekt, Beispiel, Beispiel AR]
  verben: {
    a2: [
      ['geben', 'يعطي', 'hat gegeben', 'Gib [m:dem Hund] [n:das Futter].', 'أعطِ الكلب الطعام.'],
      ['schenken', 'يهدي', 'hat geschenkt', 'Wir schenken [f:unserer Mutter] [p:Blumen].', 'نهدي أمّنا ورودًا.'],
      ['zeigen', 'يُري', 'hat gezeigt', 'Ich zeige **dir** [f:die Stadt].', 'سأريك المدينة.'],
      ['bringen', 'يُحضر', 'hat gebracht', 'Der Kellner bringt **uns** [f:die Rechnung].', 'النادل يحضر لنا الفاتورة.'],
      ['schreiben', 'يكتب', 'hat geschrieben', 'Ich schreibe [m:meinem Freund] [f:eine E-Mail].', 'أكتب لصديقي بريدًا إلكترونيًا.']
    ],
    b1: [
      ['erklären', 'يشرح', 'hat erklärt', 'Kannst du **mir** [f:die Regel] erklären?', 'هل تشرح لي القاعدة؟'],
      ['empfehlen', 'يوصي بـ', 'hat empfohlen', 'Der Arzt hat **ihr** [m:einen Spezialisten] empfohlen.', 'أوصاها الطبيب بأخصّائي.'],
      ['leihen', 'يُعير', 'hat geliehen', 'Leihst du **mir** [n:dein Fahrrad]?', 'هل تعيرني درّاجتك؟'],
      ['schicken', 'يرسل', 'hat geschickt', 'Ich schicke **Ihnen** [p:die Unterlagen] morgen.', 'سأرسل لك الأوراق غدًا.'],
      ['wünschen', 'يتمنّى لـ', 'hat gewünscht', 'Wir wünschen **Ihnen** [n:ein schönes Wochenende].', 'نتمنّى لك نهاية أسبوع جميلة.']
    ],
    b2: [
      ['mitteilen', 'يُبلغ', 'hat mitgeteilt', 'Wir teilen **Ihnen** [f:die Entscheidung] schriftlich mit.', 'سنبلغك القرار كتابيًا.'],
      ['anbieten', 'يعرض', 'hat angeboten', 'Die Firma hat **ihm** [f:eine feste Stelle] angeboten.', 'عرضت عليه الشركة وظيفة ثابتة.'],
      ['verbieten', 'يمنع', 'hat verboten', 'Der Arzt hat **mir** [m:den Zucker] verboten.', 'منعني الطبيب من السكّر.'],
      ['beweisen', 'يُثبت', 'hat bewiesen', 'Er hat **uns** [f:seine Ehrlichkeit] bewiesen.', 'أثبت لنا صدقه.'],
      ['überlassen', 'يترك لـ', 'hat überlassen', 'Ich überlasse **dir** [f:die Entscheidung].', 'أترك لك القرار.'],
      ['vorstellen', 'يقدّم / يعرّف', 'hat vorgestellt', 'Darf ich **Ihnen** [m:meinen Kollegen] vorstellen?', 'هل تسمح أن أعرّفك بزميلي؟']
    ]
  },

  // [Regel, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Nomen + Nomen', 'اسمان', 'Ich gebe **dem Kind** **den Ball**.', 'أعطي الطفل الكرة.', '👤🎁', 'Dativ vor Akkusativ'],
    ['Pronomen + Nomen', 'ضمير واسم', 'Ich gebe **ihm** **den Ball**.', 'أعطيه الكرة.', '🔹👤', 'Pronomen zuerst'],
    ['Nomen + Pronomen', 'اسم وضمير', 'Ich gebe **ihn** **dem Kind**.', 'أعطيها للطفل.', '🔹🎁', 'Pronomen zuerst'],
    ['Pronomen + Pronomen', 'ضميران', 'Ich gebe **ihn ihm**.', 'أعطيه إيّاها.', '🎁👤', 'Akkusativ vor Dativ'],
    ['Pronomen vor Subjekt', 'الضمير قبل الفاعل', 'Heute hat **mich** mein Chef gelobt.', 'اليوم مدحني مديري.', '⬅️', 'wenn das Subjekt ein Nomen ist'],
    ['Neues am Ende', 'الجديد في الآخر', 'Ich habe das Auto **einem Freund** verkauft.', 'بعت السيّارة لصديق.', '❗', 'Stil, B2']
  ],
  praepHinweis: 'تذكّر الجملة: «Ich gebe ihn ihm». الضميران معًا: الشيء أوّلًا ثم الشخص.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Reihenfolge stimmt?', ar: 'اختر الترتيب الصحيح', niveau: 'B2', items: [
      { s: 'Ich schenke …', o: ['meiner Schwester ein Buch.', 'ein Buch meiner Schwester.', 'meiner Schwester es.'], a: 0, w: 'zwei Nomen ← Dativ vor Akkusativ.' },
      { s: 'Ich schenke …', o: ['es ihr.', 'ihr es.', 'es meiner Schwester ihr.'], a: 0, w: 'zwei Pronomen ← Akkusativ vor Dativ.' },
      { s: 'Ich schenke …', o: ['ihr ein Buch.', 'ein Buch ihr.', 'ihr es Buch.'], a: 0, w: 'Pronomen vor Nomen.' },
      { s: 'Ich schenke …', o: ['es meiner Schwester.', 'meiner Schwester es.', 'es ihr meiner Schwester.'], a: 0, w: 'Pronomen vor Nomen.' },
      { s: 'Kannst du …', o: ['mir den Weg zeigen?', 'den Weg mir zeigen?', 'zeigen mir den Weg?'], a: 0, w: 'Pronomen vor Nomen.' },
      { s: 'Hast du den Schlüssel? – Ja, ich gebe …', o: ['ihn dir gleich.', 'dir ihn gleich.', 'gleich dir ihn.'], a: 0, w: 'ihn (Akk.) vor dir (Dat.).' },
      { s: 'Gestern hat …', o: ['mich meine Mutter angerufen.', 'meine Mutter angerufen mich.', 'angerufen mich meine Mutter.'], a: 0, w: 'Pronomen darf vor dem Subjekt-Nomen stehen.' },
      { s: 'Der Kellner bringt …', o: ['den Gästen die Speisekarte.', 'die Speisekarte die Gästen.', 'den Gästen sie die Speisekarte.'], a: 0, w: 'Dativ vor Akkusativ.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ersetze durch Pronomen', ar: 'استبدل الاسمين بضميرين', niveau: 'B2', items: [
      { s: 'Ich gebe dem Mann den Pass. ← Ich gebe ___ ihm.', a: ['ihn'], w: 'den Pass ← ihn (Akkusativ zuerst).' },
      { s: 'Sie zeigt den Kindern das Bild. ← Sie zeigt es ___.', a: ['ihnen'], w: 'den Kindern ← ihnen.' },
      { s: 'Wir schicken der Firma die Rechnung. ← Wir schicken sie ___.', a: ['ihr'], w: 'der Firma ← ihr.' },
      { s: 'Er leiht seinem Bruder das Auto. ← Er leiht ___ ihm.', a: ['es'], w: 'das Auto ← es.' },
      { s: 'Ich erkläre dir die Regel. ← Ich erkläre sie ___.', a: ['dir'], w: 'sie (Akk.) vor dir (Dat.).' },
      { s: 'Bringst du mir den Kaffee? ← Bringst du ___ mir?', a: ['ihn'], w: 'den Kaffee ← ihn.' }
    ] },
    { id: 'u3', typ: 'satzbau', titel: 'Ordne die Objekte', ar: 'رتّب الكلمات', niveau: 'B2', items: [
      { w: ['Ich', 'schenke', 'meiner', 'Mutter', 'Blumen'], p: '.', alt: [], ar: 'أهدي أمّي ورودًا.', g: 'Dativ vor Akkusativ.' },
      { w: ['Ich', 'schenke', 'sie', 'ihr'], p: '.', alt: [], ar: 'أهديها إيّاها.', g: 'Akkusativ vor Dativ.' },
      { w: ['Der', 'Arzt', 'hat', 'mir', 'das', 'Medikament', 'verschrieben'], p: '.', alt: [['Das', 'Medikament', 'hat', 'mir', 'der', 'Arzt', 'verschrieben']], ar: 'وصف لي الطبيب الدواء.', g: 'Pronomen vor Nomen.' },
      { w: ['Kannst', 'du', 'es', 'mir', 'erklären'], p: '?', alt: [], ar: 'هل تستطيع أن تشرحه لي؟', g: 'es (Akk.) vor mir (Dat.).' },
      { w: ['Gestern', 'hat', 'ihn', 'die', 'Polizei', 'angehalten'], p: '.', alt: [['Gestern', 'hat', 'die', 'Polizei', 'ihn', 'angehalten']], ar: 'أمس أوقفته الشرطة.', g: 'Pronomen gern direkt nach dem Verb.' }
    ] },
    { id: 'u4', typ: 'sortieren', titel: 'Richtig oder falsch?', ar: 'صنّف: صحيح أم خطأ؟', niveau: 'B2',
      gruppen: ['richtig', 'falsch'], items: [
      { s: 'Ich gebe *es ihm*.', a: 0, w: 'Akkusativ vor Dativ.' },
      { s: 'Ich gebe *ihm das Geld*.', a: 0, w: 'Pronomen vor Nomen.' },
      { s: 'Ich gebe *dem Kind den Ball*.', a: 0, w: 'Dativ vor Akkusativ.' },
      { s: 'Ich gebe *ihn dem Kind*.', a: 0, w: 'Pronomen vor Nomen.' },
      { s: 'Ich gebe *ihm es*.', a: 1, w: 'richtig: es ihm.' },
      { s: 'Ich gebe *das Geld ihm*.', a: 1, w: 'richtig: ihm das Geld.' },
      { s: 'Ich gebe *dem Kind ihn*.', a: 1, w: 'richtig: ihn dem Kind.' },
      { s: 'Ich gebe *ihr sie*.', a: 1, w: 'richtig: sie ihr.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الموجودة في المكان الخطأ', niveau: 'B2', items: [
      { s: 'Ich habe ihm es gestern schon gesagt.', f: 2, k: 'es ihm', w: 'zwei Pronomen ← Akkusativ vor Dativ.' },
      { s: 'Kannst du das Salz mir bitte geben?', f: 4, k: 'mir das Salz', w: 'Pronomen vor Nomen.' },
      { s: 'Wir schicken die Rechnung Ihnen morgen per Post.', f: 4, k: 'Ihnen die Rechnung', w: 'Pronomen vor Nomen.' },
      { s: 'Sie hat ihr sie zum Geburtstag geschenkt.', f: 2, k: 'sie ihr', w: 'Akkusativ vor Dativ.' },
      { s: 'Der Lehrer erklärt die Aufgabe uns noch einmal.', f: 5, k: 'uns die Aufgabe', w: 'Pronomen vor Nomen.' },
      { s: 'Ich zeige dem Kind ihn später im Zoo.', f: 4, k: 'ihn dem Kind', w: 'Pronomen vor Nomen.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Geschenke zum Zuckerfest', ar: 'هدايا العيد', niveau: 'B2', stimme: 'w',
      saetze: [
        'Zum Zuckerfest kaufe ich **meiner ganzen Familie** kleine Geschenke.',
        '**Meinem Vater** schenke ich ein neues Hemd.',
        'Meine Mutter wünscht sich ein Kochbuch, deshalb kaufe ich **es ihr** in der Buchhandlung.',
        'Mein kleiner Bruder möchte einen Fußball, und ich gebe **ihn ihm** am Morgen nach dem Gebet.',
        'Meine Oma bekommt Datteln aus Ägypten, mein Onkel hat **sie mir** extra mitgebracht.'
      ],
      fragen: [
        { s: 'Was bekommt der Vater?', o: ['ein neues Hemd', 'ein Kochbuch', 'einen Fußball'], a: 0, w: 'Meinem Vater schenke ich ein neues Hemd.' },
        { s: 'Wo kauft sie das Kochbuch?', o: ['in der Buchhandlung', 'im Supermarkt', 'im Internet'], a: 0, w: 'in der Buchhandlung.' },
        { s: 'Wann bekommt der Bruder den Ball?', o: ['am Morgen nach dem Gebet', 'am Abend', 'eine Woche später'], a: 0, w: 'am Morgen nach dem Gebet.' },
        { s: 'Wer hat die Datteln mitgebracht?', o: ['der Onkel', 'die Oma', 'der Vater'], a: 0, w: 'mein Onkel hat sie mir mitgebracht.' }
      ] },
    { id: 'h2', titel: 'Am Schalter der Bank', ar: 'عند شبّاك البنك', niveau: 'B2', stimme: 'm',
      saetze: [
        'Guten Tag, können Sie **mir** bitte **die neue Bankkarte** geben?',
        'Natürlich, ich gebe **sie Ihnen** sofort, ich brauche nur Ihren Ausweis.',
        'Hier ist er. Die Geheimzahl schicken wir **Ihnen** in einem separaten Brief.',
        'Können Sie **mir** auch **die Online-App** erklären?',
        'Gern, ich zeige **sie Ihnen** gleich auf meinem Bildschirm.'
      ],
      fragen: [
        { s: 'Was möchte der Kunde haben?', o: ['die neue Bankkarte', 'einen Kredit', 'Bargeld'], a: 0, w: 'die neue Bankkarte.' },
        { s: 'Was braucht die Mitarbeiterin?', o: ['den Ausweis', 'die Geheimzahl', 'die Adresse'], a: 0, w: 'Ihren Ausweis.' },
        { s: 'Wie bekommt der Kunde die Geheimzahl?', o: ['in einem separaten Brief', 'per SMS', 'sofort am Schalter'], a: 0, w: 'in einem separaten Brief.' },
        { s: 'Was erklärt die Mitarbeiterin?', o: ['die Online-App', 'den Vertrag', 'die Zinsen'], a: 0, w: 'die Online-App.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich gebe ___ das Buch.', o: ['dir', 'dich', 'du'], a: 0, w: 'Person = Dativ.' },
    { typ: 'mc', s: 'Ich gebe ___.', o: ['es dir', 'dir es', 'es du'], a: 0, w: 'Akkusativ vor Dativ.' },
    { typ: 'mc', s: 'Wir schenken ___ einen Gutschein.', o: ['unserem Lehrer', 'unseren Lehrer', 'unser Lehrer'], a: 0, w: 'Dativ: unserem.' },
    { typ: 'mc', s: 'Der Arzt hat ___ verschrieben.', o: ['ihr Tabletten', 'Tabletten ihr', 'sie Tabletten'], a: 0, w: 'Pronomen vor Nomen.' },
    { typ: 'mc', s: 'Hast du Anna das Foto gezeigt? – Ja, ich habe ___ gezeigt.', o: ['es ihr', 'ihr es', 'sie es'], a: 0, w: 'Akkusativ vor Dativ.' },
    { typ: 'mc', s: 'Den Rasenmäher? Ich leihe ___ dem Nachbarn.', o: ['ihn', 'ihm', 'er'], a: 0, w: 'Akkusativ-Pronomen vor Dativ-Nomen.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Er erklärt uns die Grammatik.', 'Er erklärt die Grammatik uns.', 'Er erklärt uns sie die Grammatik.'], a: 0, w: 'Pronomen vor Nomen.' },
    { typ: 'mc', s: 'Heute hat ___ mein Chef gelobt.', o: ['mich', 'mir', 'ich'], a: 0, w: 'loben + Akkusativ; Pronomen vor dem Subjekt-Nomen.' },
    { typ: 'mc', s: 'Kannst du ___ bitte bringen?', o: ['ihn mir', 'mir ihn', 'mich ihn'], a: 0, w: 'Akkusativ vor Dativ.' },
    { typ: 'mc', s: 'Die Firma hat ___ eine Stelle angeboten.', o: ['ihm', 'ihn', 'er'], a: 0, w: 'anbieten: Person im Dativ.' },
    { typ: 'mc', s: 'Wir wünschen ___ alles Gute.', o: ['Ihnen', 'Sie', 'Ihr'], a: 0, w: 'wünschen + Dativ.' },
    { typ: 'mc', s: 'Ich habe die Wohnung ___ vermietet.', o: ['einer Studentin', 'eine Studentin', 'die Studentin ihr'], a: 0, w: 'neue Information am Ende, Dativ.' },
    { typ: 'luecke', s: 'Der Pass? Ich gebe ___ Ihnen gleich. (Pronomen)', a: ['ihn'], w: 'der Pass ← ihn.' },
    { typ: 'luecke', s: 'Die Fotos? Ich schicke sie ___ morgen. (du)', a: ['dir'], w: 'du ← dir (Dativ).' },
    { typ: 'luecke', s: 'Ich schenke ___ Vater eine Uhr. (mein)', a: ['meinem'], w: 'Dativ maskulin ← meinem.' },
    { typ: 'luecke', s: 'Das Problem? Er hat es ___ erklärt. (wir)', a: ['uns'], w: 'wir ← uns.' },
    { typ: 'luecke', s: 'Die Rechnung? Bringen Sie ___ uns bitte. (Pronomen)', a: ['sie'], w: 'die Rechnung ← sie.' },
    { typ: 'luecke', s: 'Der Kellner bringt ___ Gästen die Getränke. (die)', a: ['den'], w: 'Dativ Plural ← den.' },
    { typ: 'luecke', s: 'Das Geld? Ich gebe es ___ morgen zurück. (er)', a: ['ihm'], w: 'er ← ihm.' },
    { typ: 'luecke', s: 'Darf ich ___ meine Frau vorstellen? (Sie)', a: ['Ihnen'], w: 'Sie ← Ihnen (Dativ).' }
  ]
};
