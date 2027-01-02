/* Grammatiktrainer – Modul Informationsverteilung im Satz (C1)
   Thema–Rhema (bekannt vor neu), Vorfeld (Anschluss, Kontrast, Zeit/Ort), Mittelfeld: Pronomen vor Nomen, Akk-Pronomen vor Dat-Pronomen,
   Dativ-Nomen vor Akkusativ-Nomen (neue Information nach hinten), Angaben te-ka-mo-lo, Satzklammer / Nachfeld (Ausklammerung von Vergleichen und langen Präpositionalgruppen) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['c1-informationsverteilung'] = {
  id: 'c1-informationsverteilung', titel: 'Informationsverteilung im Satz', ar: 'توزيع المعلومات في الجملة', niveau: 'C1',
  intro: 'ترتيب الكلمات في الجملة الألمانية ليس ثابتًا تمامًا: الفعل له مكان ثابت، لكنّ باقي الأجزاء تتحرّك حسب أهمّية المعلومة. القاعدة الأساسية: المعلومة المعروفة أوّلًا، والمعلومة الجديدة أو المهمّة في آخر الجملة. في الكتابة على مستوى C1 يجعل هذا الترتيبُ النصَّ مترابطًا وسهل القراءة.',
  tabVerben: ['🧭', 'القواعد'],
  tabPraep: ['🧱', 'المواضع'],
  verbenTitel: 'Regeln für die Wortstellung',
  verbenAr: 'قواعد ترتيب الكلمات',
  verbenText: 'العمود الثالث: القاعدة.',
  verbenSuche: 'Regel suchen … · ابحث عن قاعدة',
  praepTitel: 'Vorfeld – Mittelfeld – Nachfeld',
  praepAr: 'الموضع الأوّل – الوسط – بعد نهاية الجملة',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه: بماذا تبدأ كل جملة؟ وما المعلومة الجديدة في آخرها؟ ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Bekannt vor neu', ar: 'المعروف قبل الجديد', svg: '',
      text: 'المعلومة التي يعرفها القارئ (Thema) تأتي في البداية، والمعلومة الجديدة (Rhema) تأتي في النهاية حيث يقع النبر. لذلك تبدأ الجملة الثانية غالبًا بما قيل في الجملة الأولى.',
      bsp: [['Ich habe ein Buch gekauft. **Das Buch** habe ich meiner Schwester geschenkt.', 'اشتريت كتابًا. الكتاب أهديته لأختي.'],
            ['Wem hast du das Buch geschenkt? – Ich habe das Buch **meiner Schwester** geschenkt.', 'لمن أهديت الكتاب؟ – أهديت الكتاب لأختي.']] },
    { titel: 'Das Vorfeld', ar: 'الموضع الأوّل (قبل الفعل)', svg: '',
      text: 'في الموضع الأوّل نضع: (1) ما يربط بالجملة السابقة (Das / Deshalb / Danach)، (2) الزمان أو المكان كإطار، (3) جزءًا نريد مقابلته بغيره (Kontrast). الفاعل ليس ضروريًّا في الموضع الأوّل.',
      bsp: [['Die Firma hatte Probleme. **Deshalb** hat sie Mitarbeiter entlassen.', 'كانت الشركة تواجه مشكلات. لذلك سرّحت موظّفين.'],
            ['**Kaffee** trinke ich nicht, aber **Tee** trinke ich gern.', 'القهوة لا أشربها، لكنّ الشاي أحبّ شربه.']] },
    { titel: 'Pronomen vor Nomen', ar: 'الضمير قبل الاسم', svg: '',
      text: 'في وسط الجملة: الضمائر تأتي أوّلًا، مباشرة بعد الفعل (أو بعد الفاعل). ضمير Akkusativ قبل ضمير Dativ: Ich gebe es ihm. ومع الأسماء: Dativ قبل Akkusativ عادةً: Ich gebe dem Kind den Ball. وإذا كان أحدهما ضميرًا والآخر اسمًا يأتي الضمير أوّلًا.',
      bsp: [['Ich gebe **es ihm**.', 'أعطيه إيّاه.'],
            ['Ich gebe **ihm das Buch**. / Ich gebe **es dem Kind**.', 'أعطيه الكتاب. / أعطيه للطفل.'],
            ['Gestern hat **ihn** der Arzt untersucht.', 'أمس فحصه الطبيب.']] },
    { titel: 'Angaben im Mittelfeld', ar: 'الظروف في وسط الجملة', svg: '',
      text: 'الترتيب المعتاد للظروف: الزمان – السبب – الكيفية – المكان (te-ka-mo-lo). لكن الجزء المهمّ الجديد يمكن أن يتأخّر. nicht يقف قبل الجزء الذي ننفيه، أو في النهاية لنفي الجملة كلّها.',
      bsp: [['Er fährt **morgen wegen der Arbeit mit dem Zug nach Köln**.', 'سيسافر غدًا بسبب العمل بالقطار إلى كولونيا.'],
            ['Ich fahre **nicht** morgen, sondern übermorgen.', 'لن أسافر غدًا، بل بعد غد.']] },
    { titel: 'Das Nachfeld', ar: 'ما بعد نهاية الجملة', svg: '',
      text: 'بعد الجزء الثاني من الفعل (Partizip، مصدر، بادئة) يمكن أن تأتي أجزاء طويلة أو مقارنات: Vergleiche mit als / wie، جمل فرعية، وأحيانًا مجموعات حرف جرّ طويلة. هذا يجعل الجملة أسهل للفهم.',
      bsp: [['Er ist schneller gelaufen **als sein Bruder**.', 'جرى أسرع من أخيه.'],
            ['Wir haben lange diskutiert **über die Frage, wer zahlt**.', 'ناقشنا طويلًا مسألة من سيدفع.']] }
  ],

  tabellen: [
    { titel: 'Reihenfolge im Mittelfeld', ar: 'الترتيب في وسط الجملة',
      kopf: ['Fall', 'Reihenfolge', 'Beispiel'],
      zeilen: [['zwei Pronomen', 'Akkusativ vor Dativ', 'Ich zeige es ihr.'], ['zwei Nomen', 'Dativ vor Akkusativ', 'Ich zeige der Frau den Weg.'], ['Pronomen + Nomen', 'Pronomen zuerst', 'Ich zeige ihr den Weg. / Ich zeige ihn der Frau.'], ['Angaben', 'temporal – kausal – modal – lokal', 'heute wegen des Regens mit dem Bus zur Arbeit'], ['neue Information', 'möglichst weit hinten', 'Ich habe den Schlüssel meinem Nachbarn gegeben.'], ['Reflexivpronomen', 'früh im Mittelfeld', 'Gestern hat sich der Kunde beschwert.']] },
    { titel: 'Satzfelder', ar: 'حقول الجملة',
      kopf: ['Vorfeld', 'Verb 1', 'Mittelfeld', 'Verb 2', 'Nachfeld'],
      zeilen: [['Gestern', 'hat', 'er mir das Buch', 'gegeben', '—'], ['Das Buch', 'habe', 'ich gestern', 'gelesen', '—'], ['Sie', 'hat', 'mehr', 'verdient', 'als ihr Mann.'], ['Wir', 'haben', 'lange', 'gewartet', 'auf den Bus.'], ['Er', 'hat', '—', 'gesagt,', 'dass er kommt.']] }
  ],

  // [Regel, Arabisch, Kurzform, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['Verb auf Position 2', 'الفعل في الموضع الثاني', 'Aussagesatz', 'Heute **gehe** ich ins Kino.', 'اليوم أذهب إلى السينما.'],
      ['Satzklammer', 'الإطار الفعلي', 'Verb 1 … Verb 2', 'Ich **habe** gestern lange **gearbeitet**.', 'عملت أمس طويلًا.'],
      ['Zeit vor Ort', 'الزمان قبل المكان', 'te … lo', 'Wir treffen uns **um acht am Bahnhof**.', 'نلتقي في الثامنة عند المحطّة.'],
      ['Dativ vor Akkusativ', 'Dativ قبل Akkusativ', 'zwei Nomen', 'Ich schenke **meiner Mutter Blumen**.', 'أهدي أمّي زهورًا.'],
      ['Pronomen zuerst', 'الضمير أوّلًا', 'Pronomen + Nomen', 'Ich schenke **ihr** Blumen.', 'أهديها زهورًا.'],
      ['Nebensatz: Verb am Ende', 'الفعل في آخر الجملة الفرعية', 'weil / dass …', 'Ich weiß, dass er morgen **kommt**.', 'أعرف أنّه سيأتي غدًا.']
    ],
    b2: [
      ['bekannt vor neu', 'المعروف قبل الجديد', 'Thema – Rhema', 'Das Auto habe ich **meinem Bruder** verkauft.', 'السيارة بعتها لأخي.'],
      ['Anschluss im Vorfeld', 'الربط في الموضع الأوّل', 'Textverknüpfung', 'Er war krank. **Trotzdem** ging er zur Arbeit.', 'كان مريضًا. ومع ذلك ذهب إلى العمل.'],
      ['Kontrast im Vorfeld', 'المقابلة في الموضع الأوّل', 'Betonung', '**Fleisch** esse ich nicht, **Fisch** schon.', 'اللحم لا آكله، أمّا السمك فنعم.'],
      ['Akk- vor Dat-Pronomen', 'ضمير Akkusativ قبل ضمير Dativ', 'es ihm', 'Kannst du **es mir** erklären?', 'هل تستطيع أن تشرحه لي؟'],
      ['Pronomen vor Subjekt', 'الضمير قبل الفاعل', 'Mittelfeld', 'Gestern hat **mich** meine Chefin angerufen.', 'أمس اتّصلت بي مديرتي.'],
      ['nicht vor dem Fokus', 'nicht قبل الجزء المنفي', 'Teilnegation', 'Ich habe **nicht** ihn gemeint, sondern sie.', 'لم أقصده هو، بل قصدتها هي.'],
      ['Vergleich im Nachfeld', 'المقارنة بعد نهاية الجملة', 'als / wie', 'Sie hat mehr gearbeitet **als ich**.', 'عملت أكثر منّي.'],
      ['lange Gruppe im Nachfeld', 'مجموعة طويلة في النهاية', 'Ausklammerung', 'Er hat sich beschwert **über den Lärm in der Nacht**.', 'اشتكى من الضوضاء في الليل.']
    ]
  },

  // [Feld, Arabisch, Beispiel, Beispiel AR, Symbol, Funktion]
  praep: [
    ['Vorfeld', 'الموضع الأوّل', 'Deshalb hat er gekündigt.', 'لذلك استقال.', '⬅️', 'Anschluss, Rahmen, Kontrast'],
    ['Verb 1', 'الفعل الأوّل', 'Er hat …', 'هو قد …', '2️⃣', 'immer Position 2'],
    ['Mittelfeld vorne', 'بداية الوسط', '… hat es ihm …', '… أعطاه إيّاه …', '🔹', 'Pronomen, bekannte Information'],
    ['Mittelfeld hinten', 'نهاية الوسط', '… seiner Tochter ein Fahrrad …', '… لابنته درّاجة …', '🔸', 'neue, wichtige Information'],
    ['Verb 2', 'الفعل الثاني', '… geschenkt.', '… أهدى.', '🔚', 'Partizip, Infinitiv, Präfix'],
    ['Nachfeld', 'بعد نهاية الجملة', '… als erwartet.', '… ممّا كان متوقّعًا.', '➡️', 'Vergleich, Nebensatz, lange Gruppe']
  ],
  praepHinweis: 'في الامتحان: لا تبدأ كل جملة بالفاعل (Ich … Ich … Ich …). ابدأ أحيانًا بأداة ربط أو بالزمان أو بما قيل قبلها. هذا يجعل نصّك أكثر ترابطًا وهو من معايير تقييم الكتابة في C1.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Reihenfolge ist richtig?', ar: 'أيّ ترتيب صحيح؟', niveau: 'C1', items: [
      { s: 'Ich gebe ___.', o: ['es ihm', 'ihm es', 'es dem ihm'], a: 0, w: 'Akkusativ-Pronomen vor Dativ-Pronomen.' },
      { s: 'Ich gebe ___.', o: ['dem Kind den Ball', 'den Ball dem Kind ihm', 'dem den Ball Kind'], a: 0, w: 'zwei Nomen: Dativ vor Akkusativ.' },
      { s: 'Ich gebe ___.', o: ['ihn dem Kind', 'dem Kind ihn', 'dem ihn Kind'], a: 0, w: 'Pronomen vor Nomen.' },
      { s: 'Gestern hat ___ angerufen.', o: ['mich mein Chef', 'mein Chef mich ihn', 'angerufen mich'], a: 0, w: 'Pronomen vor Subjekt-Nomen möglich.' },
      { s: 'Wir fahren ___.', o: ['morgen mit dem Zug nach Berlin', 'nach Berlin morgen mit dem Zug', 'mit dem Zug nach Berlin morgen'], a: 0, w: 'te-ka-mo-lo.' },
      { s: 'Sie verdient mehr ___.', o: ['als ihr Mann', 'ihr Mann als', 'wie ihr Mann als'], a: 0, w: 'Vergleich im Nachfeld.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Welcher zweite Satz passt besser?', ar: 'أيّ جملة ثانية أفضل؟', niveau: 'C1', items: [
      { s: 'Ich habe mir ein neues Fahrrad gekauft. ___', o: ['Das Fahrrad hat 500 Euro gekostet.', '500 Euro hat ein Fahrrad gekostet.', 'Gekostet hat 500 Euro das Fahrrad.'], a: 0, w: 'bekannt (das Fahrrad) vorne.' },
      { s: 'Wem hast du den Schlüssel gegeben? ___', o: ['Ich habe ihn meinem Nachbarn gegeben.', 'Meinem Nachbarn habe ich ihn gegeben, den Schlüssel.', 'Den Schlüssel habe ich gegeben.'], a: 0, w: 'neue Information (meinem Nachbarn) hinten.' },
      { s: 'Die Preise sind stark gestiegen. ___', o: ['Deshalb kaufen viele Menschen weniger.', 'Viele Menschen deshalb kaufen weniger.', 'Weniger deshalb kaufen viele.'], a: 0, w: 'Anschluss im Vorfeld.' },
      { s: 'Isst du Fleisch? ___', o: ['Fleisch esse ich nicht, aber Fisch.', 'Ich Fleisch esse nicht.', 'Nicht esse ich Fleisch.'], a: 0, w: 'Kontrast im Vorfeld.' },
      { s: 'Wann kommt der Techniker? ___', o: ['Er kommt morgen um zehn.', 'Morgen um zehn kommt er, der Techniker, wann.', 'Der Techniker er kommt morgen.'], a: 0, w: 'neue Information hinten.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze das Pronomen', ar: 'أكمل الضمير', niveau: 'C1', items: [
      { s: 'Das Buch? Ich habe ___ ihr schon gegeben. (das Buch)', a: ['es'], w: 'es ihr.' },
      { s: 'Der Brief? Sie hat ___ ihm geschickt. (der Brief)', a: ['ihn'], w: 'ihn ihm.' },
      { s: 'Die Fotos? Ich zeige sie ___ morgen. (du)', a: ['dir'], w: 'sie dir.' },
      { s: 'Gestern hat ___ der Arzt besucht. (wir)', a: ['uns'], w: 'Pronomen vor Subjekt.' },
      { s: 'Kannst du ___ mir bitte erklären? (das)', a: ['es', 'das'], w: 'es mir.' },
      { s: 'Die Schlüssel? Ich habe ___ dem Hausmeister gegeben.', a: ['sie'], w: 'sie dem Hausmeister.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'C1', items: [
      { w: ['Deshalb', 'hat', 'er', 'die', 'Stelle', 'gekündigt'], p: '.', alt: [], ar: 'لذلك استقال من الوظيفة.', g: 'Anschluss im Vorfeld.' },
      { w: ['Ich', 'habe', 'es', 'ihm', 'gestern', 'gegeben'], p: '.', alt: [], ar: 'أعطيته إيّاه أمس.', g: 'es ihm.' },
      { w: ['Gestern', 'hat', 'mich', 'meine', 'Mutter', 'angerufen'], p: '.', alt: ['Gestern hat meine Mutter mich angerufen.'], ar: 'أمس اتّصلت بي أمّي.', g: 'Pronomen früh.' },
      { w: ['Sie', 'ist', 'schneller', 'gelaufen', 'als', 'ich'], p: '.', alt: [], ar: 'جرت أسرع منّي.', g: 'Vergleich im Nachfeld.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'أين الخطأ؟', niveau: 'C1', items: [
      { s: 'Das Buch? Ich habe es ihn gegeben.', f: 5, k: 'ihm', w: 'geben + Dativ: es ihm.' },
      { s: 'Die Preise sind gestiegen. Obwohl kaufen die Leute weniger.', f: 4, k: 'Deshalb', w: 'Anschluss mit Folge im Vorfeld: Deshalb.' },
      { s: 'Gestern hat mir meine Mutter besucht.', f: 2, k: 'mich', w: 'besuchen + Akkusativ: mich.' },
      { s: 'Sie hat mehr verdient wie ihr Bruder.', f: 4, k: 'als', w: 'Komparativ + als (im Nachfeld).' },
      { s: 'Die Fotos? Ich zeige sie dich morgen.', f: 5, k: 'dir', w: 'zeigen + Dativ: sie dir.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Ein Geschenk für die Nachbarin', ar: 'هديّة للجارة', niveau: 'C1', stimme: 'w',
      saetze: [
        'Letzte Woche habe ich auf dem Markt eine schöne Vase gekauft.',
        'Die Vase wollte ich eigentlich meiner Mutter schenken.',
        'Dann hat mir aber meine Nachbarin beim Umzug geholfen, deshalb habe ich sie ihr gegeben.',
        'Über das Geschenk hat sie sich mehr gefreut, als ich erwartet hatte.',
        'Meiner Mutter kaufe ich nächste Woche etwas anderes.'
      ],
      fragen: [
        { s: 'Was hat die Frau gekauft?', o: ['eine Vase', 'Blumen', 'ein Buch'], a: 0, w: 'Vase.' },
        { s: 'Für wen war die Vase zuerst gedacht?', o: ['für ihre Mutter', 'für die Nachbarin', 'für sich selbst'], a: 0, w: 'Mutter.' },
        { s: 'Warum hat die Nachbarin die Vase bekommen?', o: ['Sie hat beim Umzug geholfen.', 'Sie hatte Geburtstag.', 'Sie wollte sie kaufen.'], a: 0, w: 'Umzug.' },
        { s: 'Wie hat die Nachbarin reagiert?', o: ['Sie hat sich sehr gefreut.', 'Sie war enttäuscht.', 'Sie hat sie zurückgegeben.'], a: 0, w: 'mehr gefreut als erwartet.' }
      ] },
    { id: 'h2', titel: 'Ein Bericht über eine Firma', ar: 'تقرير عن شركة', niveau: 'C1', stimme: 'm',
      saetze: [
        'Vor zehn Jahren gründeten zwei Studentinnen in Leipzig eine kleine Softwarefirma.',
        'Diese Firma beschäftigt heute mehr als 200 Mitarbeiter.',
        'Ihren Erfolg verdankt sie vor allem einer App für Sprachenlernen.',
        'Die App haben inzwischen drei Millionen Menschen heruntergeladen.',
        'Deshalb plant das Unternehmen jetzt Büros in Wien und Zürich.'
      ],
      fragen: [
        { s: 'Wer hat die Firma gegründet?', o: ['zwei Studentinnen', 'ein Professor', 'eine große Bank'], a: 0, w: 'zwei Studentinnen.' },
        { s: 'Wie viele Mitarbeiter hat die Firma heute?', o: ['mehr als 200', 'zehn', 'drei Millionen'], a: 0, w: '200.' },
        { s: 'Womit hatte die Firma Erfolg?', o: ['mit einer App für Sprachenlernen', 'mit einem Spiel', 'mit Büros in Wien'], a: 0, w: 'App.' },
        { s: 'Was plant die Firma?', o: ['neue Büros in Wien und Zürich', 'eine zweite App', 'einen Umzug nach Berlin'], a: 0, w: 'Büros.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Das Handy? Ich habe ___ gegeben.', o: ['es ihr', 'ihr es', 'es sie'], a: 0, w: 'es ihr.' },
    { typ: 'mc', s: 'Ich erkläre ___ die Aufgabe.', o: ['dir', 'dich', 'du'], a: 0, w: 'Dativ-Pronomen vor Akk-Nomen.' },
    { typ: 'mc', s: 'Sie schenkt ___.', o: ['ihrem Sohn ein Fahrrad', 'ein Fahrrad ihrem Sohn ihm', 'ihm ihrem Sohn'], a: 0, w: 'Dativ vor Akkusativ.' },
    { typ: 'mc', s: 'Das Geld? Er hat ___ der Bank zurückgegeben.', o: ['es', 'ihm', 'ihr'], a: 0, w: 'es der Bank.' },
    { typ: 'mc', s: 'Der Zug war zu spät. ___ kam ich zu spät zur Arbeit.', o: ['Deshalb', 'Trotzdem', 'Obwohl'], a: 0, w: 'Anschluss.' },
    { typ: 'mc', s: 'Wir treffen uns ___.', o: ['heute um acht vor dem Kino', 'vor dem Kino heute um acht', 'um acht vor dem Kino heute'], a: 0, w: 'Zeit vor Ort.' },
    { typ: 'mc', s: 'Er ist größer ___.', o: ['als sein Vater', 'wie sein Vater als', 'sein Vater als'], a: 0, w: 'Nachfeld.' },
    { typ: 'mc', s: 'Was steht normalerweise am Satzende im Mittelfeld?', o: ['die neue Information', 'das Pronomen', 'die bekannte Information'], a: 0, w: 'Rhema hinten.' },
    { typ: 'mc', s: 'Welcher Satz betont einen Kontrast?', o: ['Kaffee trinke ich nicht.', 'Ich trinke keinen Kaffee.', 'Ich trinke nicht gern Kaffee.'], a: 0, w: 'Kontrast im Vorfeld.' },
    { typ: 'mc', s: 'Gestern hat ___ die Lehrerin gelobt.', o: ['ihn', 'er', 'ihm'], a: 0, w: 'Akkusativ-Pronomen früh.' },
    { typ: 'mc', s: 'Ich habe ___ gemeint, sondern dich.', o: ['nicht ihn', 'ihn nicht', 'kein ihn'], a: 0, w: 'nicht vor dem Fokus.' },
    { typ: 'mc', s: 'Die Tasche? Kannst du ___ tragen?', o: ['sie mir', 'mir sie', 'sie mich'], a: 0, w: 'Akk vor Dat.' },
    { typ: 'luecke', s: 'Der Schlüssel? Ich habe ___ dir gegeben.', a: ['ihn'], w: 'ihn dir.' },
    { typ: 'luecke', s: 'Die Nachricht? Er hat ___ mir geschickt.', a: ['sie'], w: 'sie mir.' },
    { typ: 'luecke', s: 'Das Problem? Ich erkläre ___ euch morgen.', a: ['es'], w: 'es euch.' },
    { typ: 'luecke', s: 'Es regnete. ___ gingen wir spazieren. (Gegensatz)', a: ['Trotzdem'], w: 'Trotzdem.' },
    { typ: 'luecke', s: 'Sie arbeitet mehr ___ ihre Kollegen.', a: ['als'], w: 'als.' },
    { typ: 'luecke', s: 'Gestern hat ___ meine Tante besucht. (ich, Akkusativ)', a: ['mich'], w: 'mich.' },
    { typ: 'luecke', s: 'Ich gebe ___ Kind den Ball. (das Kind, Dativ)', a: ['dem'], w: 'dem.' },
    { typ: 'luecke', s: 'Das Foto? Ich zeige ___ meiner Freundin.', a: ['es'], w: 'es meiner Freundin.' }
  ]
};
