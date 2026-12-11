/* Grammatiktrainer – Modul Verbposition in einfachen Sätzen (B2–C1, Kapitel B·1)
   Position 2 · Position 1 · Satzklammer · Vorfeld · Verben am Satzende · Nachfeld */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-verbposition'] = {
  id: 'b2-verbposition', titel: 'Verbposition in einfachen Sätzen', ar: 'موقع الفعل في الجملة البسيطة', niveau: 'B2',
  intro: 'في الألمانية للفعل المصرَّف مكان ثابت. في الجملة الخبرية وسؤال W يقف في المكان الثاني، وفي سؤال نعم/لا والأمر يقف في المكان الأول. باقي أجزاء الفعل تذهب إلى آخر الجملة، فتتكوّن «القوس» (Satzklammer).',
  tabVerben: ['🧱', 'تراكيب القوس'],
  tabPraep: ['📍', 'المكان الأول'],
  verbenTitel: 'Typische Satzklammern',
  verbenAr: 'أهمّ التراكيب التي تكوّن القوس',
  verbenText: 'العمود الثالث يبيّن ما يقف في آخر الجملة.',
  verbenSuche: 'Struktur suchen … · ابحث عن تركيب',
  praepTitel: 'Was kann im Vorfeld stehen?',
  praepAr: 'ما الذي يمكن أن يقف في المكان الأول؟',
  praepSvg: 'satz-felder',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى موقع الفعل المصرَّف (مكتوب بخط عريض). ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Aussagesatz und W-Frage: Verb auf Position 2', ar: 'الجملة الخبرية وسؤال W: الفعل في المكان الثاني', svg: 'satz-felder',
      text: 'الفعل المصرَّف يقف دائمًا في المكان الثاني. المكان الأول قد يكون الفاعل أو ظرف الزمان أو المفعول به أو أداة الاستفهام. إذا لم يكن الفاعل في المكان الأول، فإنه يأتي مباشرةً بعد الفعل.',
      bsp: [['Ich **arbeite** seit zwei Jahren in Hannover.', 'أعمل منذ سنتين في هانوفر.'],
            ['Seit zwei Jahren **arbeite** ich in Hannover.', 'منذ سنتين أعمل في هانوفر.'],
            ['Wo **arbeitest** du?', 'أين تعمل؟']] },
    { titel: 'Position 1: Ja/Nein-Frage und Imperativ', ar: 'المكان الأول: سؤال نعم/لا والأمر', svg: 'ja-nein',
      text: 'في سؤال نعم/لا وفي صيغة الأمر يقف الفعل في المكان الأول. وقد تبدأ جملة الشرط بالفعل نفسه بدلًا من wenn، وهذا شائع في اللغة المكتوبة.',
      bsp: [['**Hast** du morgen Zeit?', 'هل عندك وقت غدًا؟'],
            ['**Rufen** Sie mich bitte zurück!', 'اتصل بي من فضلك!'],
            ['**Hast** du Fragen, (dann) ruf mich an.', 'إذا كانت عندك أسئلة، فاتصل بي.']] },
    { titel: 'Die Satzklammer', ar: 'القوس: الفعل المصرَّف في المكان الثاني وبقية الفعل في الآخر', svg: 'perf-klammer',
      text: 'إذا كان الفعل من جزأين، يقف الجزء المصرَّف في المكان الثاني، والجزء الآخر في نهاية الجملة. يحدث ذلك مع الأفعال المنفصلة والأفعال الناقصة والأزمنة المركّبة والمبني للمجهول.',
      bsp: [['Der Zug **kommt** um 8 Uhr **an**.', 'يصل القطار في الساعة الثامنة.'],
            ['Ich **muss** heute länger **arbeiten**.', 'يجب أن أعمل اليوم وقتًا أطول.'],
            ['Das Paket **ist** gestern **angekommen**.', 'وصل الطرد أمس.'],
            ['Die Straße **wird** morgen **gesperrt**.', 'سيُغلَق الشارع غدًا.']] },
    { titel: 'Mehrere Verben am Satzende', ar: 'عدّة أفعال في آخر الجملة', svg: 'modal-klammer',
      text: 'إذا وقف أكثر من فعل في آخر الجملة، يكون الفعل الذي يحمل المعنى أولًا، ثم الفعل المساعد. ويُقرأ الترتيب من اليمين إلى اليسار بحسب المعنى.',
      bsp: [['Das Formular **muss** bis Freitag **ausgefüllt werden**.', 'يجب ملء الاستمارة حتى يوم الجمعة.'],
            ['Er **wird** den Termin **vergessen haben**.', 'لا بدّ أنّه نسي الموعد.'],
            ['Wir **haben** lange **warten müssen**.', 'اضطُررنا إلى الانتظار طويلًا.']] },
    { titel: 'Das Nachfeld', ar: 'ما بعد القوس', svg: '',
      text: 'بعد الجزء الأخير من الفعل يمكن أن يأتي أحيانًا جزء إضافي، مثل المقارنة مع als أو wie، أو جملة فرعية. هذا يجعل الجملة أوضح وأسهل في الكلام.',
      bsp: [['Er **hat** mehr **gearbeitet** als sein Kollege.', 'عمل أكثر من زميله.'],
            ['Ich **habe** dir **geschrieben**, weil ich Hilfe brauche.', 'كتبت لك لأنّي أحتاج إلى مساعدة.'],
            ['Sie **ist** so schnell **gelaufen** wie noch nie.', 'جرت بسرعة لم تجرِ بها من قبل.']] }
  ],

  tabellen: [
    { titel: 'Die Satzfelder', ar: 'حقول الجملة',
      kopf: ['Vorfeld (Pos. 1)', 'Verb (Pos. 2)', 'Mittelfeld', 'Satzende', 'Nachfeld'],
      zeilen: [['Ich', '**rufe**', 'dich morgen', '**an**', ''], ['Morgen', '**rufe**', 'ich dich', '**an**', ''], ['Leider', '**konnte**', 'ich nicht', '**kommen**', ''], ['Der Brief', '**ist**', 'noch nicht', '**angekommen**', ''], ['Er', '**hat**', 'mehr', '**verdient**', 'als ich'], ['Wann', '**fängt**', 'der Kurs', '**an**', '?']] },
    { titel: 'Satzarten und Verbposition', ar: 'أنواع الجمل وموقع الفعل',
      kopf: ['Satzart', 'Position des Verbs', 'Beispiel'],
      zeilen: [['Aussagesatz', 'Position 2', 'Heute **bleibe** ich zu Hause.'], ['W-Frage', 'Position 2', 'Warum **bleibst** du zu Hause?'], ['Ja/Nein-Frage', 'Position 1', '**Bleibst** du zu Hause?'], ['Imperativ', 'Position 1', '**Bleib** doch zu Hause!'], ['Bedingung ohne wenn', 'Position 1', '**Regnet** es, (dann) bleibe ich zu Hause.'], ['Nebensatz', 'am Ende', '…, weil ich zu Hause **bleibe**.']] }
  ],

  // [Struktur, Arabisch, am Satzende, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['trennbares Verb', 'فعل منفصل', 'Präfix', 'Wir **kaufen** am Samstag **ein**.', 'نتسوّق يوم السبت.'],
      ['Modalverb + Infinitiv', 'فعل ناقص + مصدر', 'Infinitiv', 'Ich **kann** heute nicht **kommen**.', 'لا أستطيع أن آتي اليوم.'],
      ['Perfekt', 'الماضي التام', 'Partizip II', 'Sie **hat** lange **gewartet**.', 'انتظرت طويلًا.'],
      ['Futur I', 'المستقبل', 'Infinitiv', 'Es **wird** morgen **regnen**.', 'ستمطر غدًا.'],
      ['Passiv Präsens', 'المبني للمجهول', 'Partizip II', 'Hier **wird** ein Haus **gebaut**.', 'يُبنى هنا بيت.']
    ],
    b2: [
      ['Passiv mit Modalverb', 'مجهول مع فعل ناقص', 'Partizip II + werden', 'Der Antrag **muss** heute **abgegeben werden**.', 'يجب تسليم الطلب اليوم.'],
      ['Perfekt mit Modalverb', 'الماضي التام مع فعل ناقص', 'Infinitiv + Modalverb', 'Ich **habe** nicht **schlafen können**.', 'لم أستطع النوم.'],
      ['Futur II', 'المستقبل التام / التخمين', 'Partizip II + haben/sein', 'Sie **wird** schon **angekommen sein**.', 'لا بدّ أنّها وصلت.'],
      ['Passiv Perfekt', 'المجهول في الماضي التام', 'Partizip II + worden', 'Das Problem **ist** schon **gelöst worden**.', 'حُلّت المشكلة بالفعل.'],
      ['Verb + Infinitiv (lassen)', 'lassen + مصدر', 'Infinitiv', 'Ich **lasse** mein Auto **reparieren**.', 'أترك سيّارتي تُصلَح (عند غيري).'],
      ['Funktionsverbgefüge', 'تركيب اسم وفعل', 'Nomen + Verb', 'Wir **nehmen** auf Ihre Wünsche **Rücksicht**.', 'نراعي رغباتكم.']
    ]
  },

  // [Vorfeld, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Subjekt', 'الفاعل', '**Meine Schwester** studiert Medizin.', 'أختي تدرس الطبّ.', '👤', 'neutral'],
    ['Zeitangabe', 'ظرف زمان', '**Nächste Woche** beginnt der Kurs.', 'الأسبوع القادم تبدأ الدورة.', '🕒', 'sehr häufig'],
    ['Ortsangabe', 'ظرف مكان', '**In Kairo** ist es im Sommer heiß.', 'في القاهرة الجوّ حارّ صيفًا.', '📍', 'betont den Ort'],
    ['Objekt', 'المفعول به', '**Den Film** habe ich schon gesehen.', 'هذا الفيلم شاهدته من قبل.', '🎯', 'Kontrast / Betonung'],
    ['Nebensatz', 'جملة فرعية', '**Weil es regnet**, bleiben wir zu Hause.', 'لأنّها تمطر نبقى في البيت.', '🔗', 'Verb danach sofort'],
    ['Adverb', 'ظرف / كلمة رابطة', '**Leider** habe ich keine Zeit.', 'للأسف ليس عندي وقت.', '💬', 'deshalb, trotzdem …'],
    ['Infinitivgruppe', 'مجموعة مصدرية', '**Pünktlich zu sein** ist mir wichtig.', 'من المهمّ عندي أن أكون في الموعد.', '🧩', 'gehoben']
  ],
  praepHinweis: 'قاعدة ذهبية: شيء واحد فقط في المكان الأول، ثم الفعل المصرَّف مباشرةً. و «und, aber, oder, denn» لا تحسب مكانًا (Position 0).',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Wo steht das Verb?', ar: 'اختر الجملة الصحيحة', niveau: 'B2', items: [
      { s: 'Morgen …', o: ['fahre ich nach Berlin.', 'ich fahre nach Berlin.', 'ich nach Berlin fahre.'], a: 0, w: 'Zeitangabe auf Position 1 ← Verb auf Position 2, dann Subjekt.' },
      { s: 'Ja/Nein-Frage:', o: ['Kommst du heute mit?', 'Du kommst heute mit?', 'Heute du kommst mit?'], a: 0, w: 'Ja/Nein-Frage ← Verb auf Position 1.' },
      { s: 'Den Bericht …', o: ['habe ich gestern geschrieben.', 'ich habe gestern geschrieben.', 'habe gestern ich geschrieben.'], a: 0, w: 'Objekt im Vorfeld ← Verb, dann Subjekt.' },
      { s: 'Leider …', o: ['kann ich nicht kommen.', 'ich kann nicht kommen.', 'kann ich kommen nicht.'], a: 0, w: 'leider = Position 1; Infinitiv am Ende.' },
      { s: 'Imperativ (Sie):', o: ['Füllen Sie bitte das Formular aus!', 'Sie füllen bitte das Formular aus!', 'Füllen bitte das Formular Sie aus!'], a: 0, w: 'Imperativ ← Verb auf Position 1, Sie direkt danach.' },
      { s: 'Weil ich krank war, …', o: ['bin ich zu Hause geblieben.', 'ich bin zu Hause geblieben.', 'ich zu Hause geblieben bin.'], a: 0, w: 'Nebensatz = Position 1 ← dann sofort das Verb.' },
      { s: 'Wann …', o: ['beginnt die Sitzung?', 'die Sitzung beginnt?', 'beginnt?'], a: 0, w: 'W-Frage ← Verb auf Position 2.' },
      { s: 'Das Paket …', o: ['ist gestern angekommen.', 'gestern ist angekommen.', 'ist angekommen gestern.'], a: 0, w: 'Partizip II am Satzende.' }
    ] },
    { id: 'u2', typ: 'satzbau', titel: 'Bilde Aussagesätze', ar: 'رتّب الكلمات وابدأ بالكلمة الملوّنة', niveau: 'B2', items: [
      { w: ['Am', 'Wochenende', 'besuche', 'ich', 'meine', 'Eltern'], p: '.', alt: [['Ich', 'besuche', 'am', 'Wochenende', 'meine', 'Eltern']], ar: 'في نهاية الأسبوع أزور والديّ.', g: 'Am Wochenende = Position 1 ← besuche.' },
      { w: ['Der', 'Zug', 'kommt', 'um', 'acht', 'Uhr', 'an'], p: '.', alt: [['Um', 'acht', 'Uhr', 'kommt', 'der', 'Zug', 'an']], ar: 'يصل القطار في الساعة الثامنة.', g: 'kommt … an = Satzklammer.' },
      { w: ['Ich', 'habe', 'gestern', 'lange', 'gearbeitet'], p: '.', alt: [['Gestern', 'habe', 'ich', 'lange', 'gearbeitet']], ar: 'عملت أمس طويلًا.', g: 'habe … gearbeitet.' },
      { w: ['Leider', 'konnte', 'ich', 'nicht', 'kommen'], p: '.', alt: [['Ich', 'konnte', 'leider', 'nicht', 'kommen']], ar: 'للأسف لم أستطع المجيء.', g: 'konnte … kommen.' },
      { w: ['Der', 'Antrag', 'muss', 'heute', 'abgegeben', 'werden'], p: '.', alt: [['Heute', 'muss', 'der', 'Antrag', 'abgegeben', 'werden']], ar: 'يجب تسليم الطلب اليوم.', g: 'Partizip II + werden am Ende.' },
      { w: ['Wir', 'haben', 'nicht', 'schlafen', 'können'], p: '.', alt: [], ar: 'لم نستطع النوم.', g: 'Perfekt mit Modalverb: Infinitiv + können.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Setze das Verb ein', ar: 'اكتب الفعل في مكانه الصحيح', niveau: 'B2', items: [
      { s: 'Nächstes Jahr ___ ich in Deutschland studieren. (möchten)', a: ['möchte'], w: 'Position 2 nach der Zeitangabe.' },
      { s: '___ Sie bitte die Tür zu! (machen, Imperativ)', a: ['Machen', 'machen'], w: 'Imperativ ← Position 1.' },
      { s: 'Wann ___ der Unterricht an? (fangen)', a: ['fängt'], w: 'W-Frage ← Position 2; an am Ende.' },
      { s: 'Gestern ___ ich meinen Pass verloren. (haben)', a: ['habe'], w: 'Hilfsverb auf Position 2.' },
      { s: 'Die Brücke ist letztes Jahr gebaut ___. (werden, Partizip)', a: ['worden'], w: 'Passiv Perfekt: gebaut worden.' },
      { s: '___ du Lust, kommst du einfach vorbei. (haben)', a: ['Hast', 'hast'], w: 'Bedingung ohne wenn ← Verb auf Position 1.' }
    ] },
    { id: 'u4', typ: 'sortieren', titel: 'Position 1 oder 2?', ar: 'صنّف: الفعل في المكان الأول أم الثاني؟', niveau: 'B2',
      gruppen: ['Verb auf Position 1', 'Verb auf Position 2'], items: [
      { s: '*Hast* du heute Zeit?', a: 0, w: 'Ja/Nein-Frage.' },
      { s: '*Komm* bitte schnell!', a: 0, w: 'Imperativ.' },
      { s: '*Regnet* es, bleiben wir zu Hause.', a: 0, w: 'Bedingung ohne wenn.' },
      { s: '*Ruf* mich morgen an!', a: 0, w: 'Imperativ.' },
      { s: 'Wo *wohnst* du?', a: 1, w: 'W-Frage.' },
      { s: 'Heute *bleibe* ich zu Hause.', a: 1, w: 'Aussagesatz.' },
      { s: 'Den Schlüssel *habe* ich verloren.', a: 1, w: 'Objekt im Vorfeld.' },
      { s: 'Trotzdem *gehe* ich spazieren.', a: 1, w: 'trotzdem = Position 1.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الموجودة في المكان الخطأ', niveau: 'B2', items: [
      { s: 'Morgen ich fahre mit dem Zug nach Hamburg.', f: 1, k: 'fahre ich', w: 'nach Morgen ← zuerst das Verb.' },
      { s: 'Ich habe gestern gemacht meine Hausaufgaben.', f: 3, k: 'Partizip ans Ende', w: 'gemacht steht am Satzende.' },
      { s: 'Leider ich habe keine Zeit für ein Treffen.', f: 1, k: 'habe ich', w: 'leider = Position 1 ← Verb danach.' },
      { s: 'Wir müssen kaufen noch Brot und Milch heute.', f: 2, k: 'Infinitiv ans Ende', w: 'Modalverb + Infinitiv am Ende.' },
      { s: 'Wann du kommst morgen nach Hause zurück?', f: 1, k: 'kommst du', w: 'W-Frage ← Verb auf Position 2.' },
      { s: 'Weil ich krank war, ich bin zu Hause geblieben.', f: 4, k: 'bin ich', w: 'Nebensatz = Position 1 ← dann sofort das Verb.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Ein neuer Job', ar: 'وظيفة جديدة', niveau: 'B2', stimme: 'm',
      saetze: [
        'Seit Oktober **arbeite** ich als Ingenieur in einer Firma in Hannover.',
        'Am Anfang **war** alles neu und ziemlich anstrengend.',
        'Den Weg zur Arbeit **fahre** ich jeden Tag mit dem Fahrrad.',
        'Letzte Woche **musste** ich zum ersten Mal ein Projekt präsentieren.',
        'Weil ich sehr nervös war, **habe** ich die ganze Nacht nicht schlafen können.',
        'Trotzdem **ist** die Präsentation gut gelaufen, und mein Chef **war** zufrieden.'
      ],
      fragen: [
        { s: 'Wo arbeitet der Mann?', o: ['in einer Firma in Hannover', 'in Kairo', 'an einer Schule'], a: 0, w: 'in einer Firma in Hannover.' },
        { s: 'Wie fährt er zur Arbeit?', o: ['mit dem Fahrrad', 'mit dem Bus', 'mit dem Auto'], a: 0, w: 'mit dem Fahrrad.' },
        { s: 'Was musste er letzte Woche machen?', o: ['ein Projekt präsentieren', 'Urlaub nehmen', 'einen Kollegen besuchen'], a: 0, w: 'ein Projekt präsentieren.' },
        { s: 'Warum konnte er nicht schlafen?', o: ['Er war nervös.', 'Er war krank.', 'Es war zu laut.'], a: 0, w: 'Weil ich sehr nervös war …' }
      ] },
    { id: 'h2', titel: 'Eine Nachricht vom Vermieter', ar: 'رسالة من المؤجّر', niveau: 'B2', stimme: 'w',
      saetze: [
        'Liebe Mieterinnen und Mieter, nächste Woche **wird** im Haus die Heizung repariert.',
        'Am Montag **kommen** die Handwerker um acht Uhr.',
        'Die Heizung **muss** für zwei Tage ausgeschaltet werden.',
        '**Haben** Sie Fragen, rufen Sie mich bitte an.',
        '**Lassen** Sie die Kellertür bitte offen.',
        'Für Ihr Verständnis **danke** ich Ihnen herzlich.'
      ],
      fragen: [
        { s: 'Was wird repariert?', o: ['die Heizung', 'der Aufzug', 'das Dach'], a: 0, w: 'die Heizung.' },
        { s: 'Wann kommen die Handwerker?', o: ['am Montag um acht Uhr', 'am Freitag', 'am Wochenende'], a: 0, w: 'am Montag um acht Uhr.' },
        { s: 'Wie lange ist die Heizung aus?', o: ['zwei Tage', 'eine Woche', 'einen Tag'], a: 0, w: 'für zwei Tage.' },
        { s: 'Was sollen die Mieter tun?', o: ['die Kellertür offen lassen', 'den Schlüssel abgeben', 'zu Hause bleiben'], a: 0, w: 'Lassen Sie die Kellertür bitte offen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Heute ___ ich keine Zeit.', o: ['habe', 'ich habe', 'hätte ich'], a: 0, w: 'Position 2 nach heute.' },
    { typ: 'mc', s: '___ du morgen zur Party?', o: ['Kommst', 'Du kommst', 'Kommen'], a: 0, w: 'Ja/Nein-Frage ← Position 1.' },
    { typ: 'mc', s: 'Der Kurs fängt um neun Uhr ___.', o: ['an', 'ab', 'auf'], a: 0, w: 'anfangen: Präfix am Ende.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Gestern habe ich ihn getroffen.', 'Gestern ich habe ihn getroffen.', 'Gestern habe ich getroffen ihn.'], a: 0, w: 'Verb auf 2, Partizip am Ende.' },
    { typ: 'mc', s: 'Das Formular muss heute ___.', o: ['ausgefüllt werden', 'werden ausgefüllt', 'ausfüllen werden'], a: 0, w: 'Partizip II + werden.' },
    { typ: 'mc', s: 'Wir haben lange ___.', o: ['warten müssen', 'müssen warten', 'gewartet müssen'], a: 0, w: 'Infinitiv + Modalverb am Ende.' },
    { typ: 'mc', s: 'Weil es geregnet hat, ___', o: ['sind wir zu Hause geblieben.', 'wir sind zu Hause geblieben.', 'wir zu Hause geblieben sind.'], a: 0, w: 'Nebensatz im Vorfeld ← Verb sofort danach.' },
    { typ: 'mc', s: 'Welche Satzart hat das Verb auf Position 1?', o: ['Imperativ', 'W-Frage', 'Aussagesatz'], a: 0, w: 'Imperativ und Ja/Nein-Frage.' },
    { typ: 'mc', s: 'Er hat mehr gearbeitet ___ ich.', o: ['als', 'wie', 'dass'], a: 0, w: 'Vergleich im Nachfeld: als.' },
    { typ: 'mc', s: 'Den Schlüssel ___ ich nicht finden.', o: ['kann', 'ich kann', 'können'], a: 0, w: 'Objekt im Vorfeld ← Verb auf 2.' },
    { typ: 'mc', s: 'Sie wird den Zug verpasst ___.', o: ['haben', 'sein', 'werden'], a: 0, w: 'Futur II: verpasst haben.' },
    { typ: 'mc', s: '___ Sie bitte Platz!', o: ['Nehmen', 'Sie nehmen', 'Nimmt'], a: 0, w: 'Imperativ ← Position 1.' },
    { typ: 'luecke', s: 'Am Samstag ___ wir auf den Markt. (gehen)', a: ['gehen'], w: 'Position 2.' },
    { typ: 'luecke', s: 'Wo ___ du deinen Urlaub verbracht? (haben)', a: ['hast'], w: 'W-Frage ← Hilfsverb auf 2.' },
    { typ: 'luecke', s: '___ Sie mir bitte helfen? (können)', a: ['Können', 'können'], w: 'Ja/Nein-Frage ← Position 1.' },
    { typ: 'luecke', s: 'Das Haus ist 1990 gebaut ___. (werden, Partizip)', a: ['worden'], w: 'Passiv Perfekt.' },
    { typ: 'luecke', s: 'Leider ___ ich den Termin vergessen. (haben)', a: ['habe'], w: 'leider = Position 1.' },
    { typ: 'luecke', s: 'Ich habe gestern nicht arbeiten ___. (können)', a: ['können'], w: 'Ersatzinfinitiv am Ende.' },
    { typ: 'luecke', s: 'Der Zug kommt pünktlich ___. (an)', a: ['an'], w: 'ankommen: Präfix am Ende.' },
    { typ: 'luecke', s: '___ du Hunger, iss etwas! (haben)', a: ['Hast', 'hast'], w: 'Bedingung ohne wenn.' }
  ]
};
