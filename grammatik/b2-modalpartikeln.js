/* Grammatiktrainer – Modul Modalpartikeln (B2)
   doch, ja, mal, denn, eben/halt, eigentlich, wohl, schon, bloß/nur, aber; Bedeutung nach Satzart (Aussage, Frage, Aufforderung, Ausruf); Stellung im Mittelfeld; Kombinationen (doch mal) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-modalpartikeln'] = {
  id: 'b2-modalpartikeln', titel: 'Modalpartikeln', ar: 'كلمات التلوين', niveau: 'B2',
  intro: 'كلمات التلوين (doch، ja، mal، denn، eben، halt، eigentlich، wohl، bloß، schon) صغيرة، لكنّها تعطي الجملة شعورًا: لطفًا، تعجّبًا، استعجالًا، اهتمامًا، أو نفاد صبر. لا تُترجم حرفيًّا، ولا تأتي في المكان الأوّل. هي كثيرة جدًّا في الكلام اليومي، وتجعل ألمانيّتك طبيعية.',
  tabVerben: ['🎨', 'الكلمات'],
  tabPraep: ['💬', 'حسب نوع الجملة'],
  verbenTitel: 'Modalpartikeln und ihre Wirkung',
  verbenAr: 'كلمات التلوين وتأثيرها',
  verbenText: 'العمود الثالث: نوع الجملة.',
  verbenSuche: 'Partikel suchen … · ابحث عن كلمة',
  praepTitel: 'Partikel nach Satzart',
  praepAr: 'الكلمة حسب نوع الجملة',
  praepSvg: '',
  hoerenInfo: 'استمع إلى الحوار، وانتبه إلى كلمات التلوين. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'mal und doch in Aufforderungen', ar: 'mal وdoch في الطلب', svg: '',
      text: 'mal تجعل الطلب لطيفًا وغير رسميّ. doch تجعله أقوى أو تشجّع. doch mal معًا: تشجيع ودّيّ.',
      bsp: [['Komm **mal** her!', 'تعالَ هنا لحظة!'],
            ['Setz dich **doch**!', 'تفضّل اجلس!'],
            ['Ruf **doch mal** an!', 'اتّصل إذن مرّة!']] },
    { titel: 'denn in Fragen', ar: 'denn في السؤال', svg: '',
      text: 'denn في السؤال تُظهر الاهتمام أو الاستغراب، وتجعل السؤال أكثر ودًّا.',
      bsp: [['Wie geht es dir **denn**?', 'وكيف حالك إذن؟'],
            ['Was ist **denn** hier los?', 'ما الذي يحدث هنا؟']] },
    { titel: 'ja und doch in Aussagen', ar: 'ja وdoch في الجملة الخبرية', svg: '',
      text: 'ja: شيء معروف للطرفين، أو تعجّب. doch: تذكير بشيء معروف، أو اعتراض.',
      bsp: [['Du weißt **ja**, dass ich keine Zeit habe.', 'أنت تعرف أنّني ليس عندي وقت.'],
            ['Das ist **ja** toll!', 'هذا رائع فعلًا!'],
            ['Das habe ich dir **doch** gestern gesagt!', 'لقد قلت لك ذلك أمس!']] },
    { titel: 'eben / halt, eigentlich, wohl', ar: 'eben / halt وeigentlich وwohl', svg: '',
      text: 'eben / halt: هكذا الأمر ولا يمكن تغييره. eigentlich: في الحقيقة / بالمناسبة (يغيّر الموضوع بلطف). wohl: احتمال (ربّما).',
      bsp: [['Das ist **halt** so.', 'هكذا الأمر.'],
            ['Wie heißt du **eigentlich**?', 'بالمناسبة، ما اسمك؟'],
            ['Er ist **wohl** krank.', 'ربّما هو مريض.']] },
    { titel: 'Stellung', ar: 'المكان', svg: '',
      text: 'كلمات التلوين تأتي في وسط الجملة، غالبًا بعد الفعل والضمائر، وقبل المعلومة الجديدة. لا تأتي في المكان الأوّل أبدًا، ولا تأخذ نبرة قويّة.',
      bsp: [['Kannst du mir **mal** das Salz geben?', 'هل يمكنك أن تعطيني الملح؟'],
            ['Das Wetter ist heute **aber** schön!', 'ما أجمل الطقس اليوم!']] }
  ],

  tabellen: [
    { titel: 'Partikel nach Satzart', ar: 'الكلمة حسب نوع الجملة',
      kopf: ['Satzart', 'Partikel', 'Wirkung', 'Beispiel'],
      zeilen: [['Aufforderung', 'mal', 'freundlich', 'Hilf mir mal!'], ['Aufforderung', 'doch', 'Ermunterung', 'Komm doch mit!'], ['Aufforderung', 'bloß / nur', 'Warnung', 'Fass das bloß nicht an!'], ['Frage', 'denn', 'Interesse', 'Woher kommst du denn?'], ['Frage', 'eigentlich', 'Themenwechsel', 'Was machst du eigentlich beruflich?'], ['Aussage', 'ja', 'bekannt / Staunen', 'Du bist ja schon da!'], ['Aussage', 'doch', 'Erinnerung / Widerspruch', 'Das weißt du doch!'], ['Aussage', 'eben / halt', 'Resignation', 'Dann warte ich eben.'], ['Ausruf', 'aber / vielleicht', 'Verstärkung', 'Das war aber lecker!']] },
    { titel: 'doch – drei Bedeutungen', ar: 'doch – ثلاثة معانٍ',
      kopf: ['Funktion', 'Beispiel', 'Arabisch'],
      zeilen: [['Antwort auf negative Frage', 'Kommst du nicht? – Doch!', 'ألن تأتي؟ – بلى!'], ['Modalpartikel (Aufforderung)', 'Nimm doch noch ein Stück!', 'خذ قطعة أخرى!'], ['Modalpartikel (Erinnerung)', 'Du kennst ihn doch.', 'أنت تعرفه طبعًا.']] }
  ],

  // [Partikel, Arabisch, Satzart, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['mal', 'لحظة / مرّة', 'Aufforderung', 'Schau **mal**!', 'انظر!'],
      ['doch', 'إذن / هيّا', 'Aufforderung', 'Komm **doch** mit!', 'تعالَ معنا!'],
      ['denn', 'إذن', 'Frage', 'Was machst du **denn** hier?', 'ماذا تفعل هنا؟'],
      ['ja', 'فعلًا / كما تعرف', 'Aussage', 'Das ist **ja** interessant!', 'هذا مثير للاهتمام فعلًا!'],
      ['aber', 'ما أ…!', 'Ausruf', 'Du bist **aber** groß geworden!', 'كم كبرت!'],
      ['eigentlich', 'في الحقيقة / بالمناسبة', 'Frage', 'Wo wohnst du **eigentlich**?', 'بالمناسبة، أين تسكن؟']
    ],
    b2: [
      ['halt / eben', 'هكذا الأمر', 'Aussage', 'Wenn der Bus nicht kommt, nehmen wir **halt** ein Taxi.', 'إذا لم تأتِ الحافلة، نأخذ تاكسي وخلاص.'],
      ['wohl', 'ربّما', 'Aussage', 'Sie hat **wohl** den Termin vergessen.', 'ربّما نسيت الموعد.'],
      ['bloß / nur', 'إيّاك / فقط', 'Warnung, Wunsch', 'Vergiss **bloß** nicht deinen Pass!', 'إيّاك أن تنسى جوازك!'],
      ['schon', 'بالتأكيد / سـ', 'Beruhigung', 'Das schaffst du **schon**!', 'ستنجح بالتأكيد!'],
      ['vielleicht', 'يا له من …!', 'Ausruf', 'Das war **vielleicht** ein Stress!', 'يا له من ضغط!'],
      ['doch mal', 'هيّا جرّب', 'Aufforderung', 'Probier **doch mal** das Essen!', 'جرّب الأكل إذن!'],
      ['ruhig', 'لا بأس / براحتك', 'Erlaubnis', 'Du kannst **ruhig** mein Handy benutzen.', 'يمكنك استخدام هاتفي براحتك.'],
      ['etwa', 'هل يعقل أن', 'Frage (Befürchtung)', 'Hast du **etwa** mein Geld genommen?', 'هل يعقل أنّك أخذت مالي؟']
    ]
  },

  // [Partikel, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['mal', 'لطف', 'Kannst du mal kommen?', 'هل يمكنك أن تأتي لحظة؟', '🙂', 'Aufforderung, Bitte'],
    ['denn', 'اهتمام', 'Was ist denn passiert?', 'ماذا حدث؟', '🤔', 'nur in Fragen'],
    ['ja', 'معروف / تعجّب', 'Das ist ja super!', 'هذا رائع!', '😮', 'Aussage, Ausruf'],
    ['doch', 'تذكير / تشجيع', 'Nimm doch Platz!', 'تفضّل اجلس!', '👉', 'Aussage, Aufforderung'],
    ['halt / eben', 'قبول الأمر', 'Es ist halt so.', 'هكذا الأمر.', '🤷', 'halt eher im Süden'],
    ['bloß', 'تحذير', 'Sei bloß vorsichtig!', 'كن حذرًا جدًّا!', '⚠️', 'Aufforderung'],
    ['eigentlich', 'بالمناسبة', 'Wie alt bist du eigentlich?', 'بالمناسبة، كم عمرك؟', '💡', 'Themenwechsel']
  ],
  praepHinweis: 'في الكتابة الرسمية (رسالة إلى مصلحة مثلًا) لا نستخدم كلمات التلوين تقريبًا. أمّا في الكلام والرسائل الشخصية فهي طبيعية جدًّا.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Partikel passt?', ar: 'أيّ كلمة تناسب؟', niveau: 'B2', items: [
      { s: 'Wie spät ist es ___? (Frage, Interesse)', o: ['denn', 'ja', 'halt'], a: 0, w: 'Frage ← denn.' },
      { s: 'Gib mir ___ das Salz, bitte. (freundlich)', o: ['mal', 'ja', 'denn'], a: 0, w: 'Bitte ← mal.' },
      { s: 'Du bist ___ schon da! (Staunen)', o: ['ja', 'denn', 'mal'], a: 0, w: 'Staunen ← ja.' },
      { s: 'Das habe ich dir ___ schon dreimal gesagt! (Erinnerung)', o: ['doch', 'denn', 'mal'], a: 0, w: 'Erinnerung ← doch.' },
      { s: 'Der Zug fällt aus. Dann fahren wir ___ morgen. (Resignation)', o: ['eben', 'denn', 'ja'], a: 0, w: 'eben / halt.' },
      { s: 'Pass ___ auf! Das Messer ist scharf! (Warnung)', o: ['bloß', 'denn', 'eigentlich'], a: 0, w: 'Warnung ← bloß.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Was bedeutet die Partikel?', ar: 'ماذا تعني الكلمة؟', niveau: 'B2', items: [
      { s: 'Er ist wohl im Urlaub.', o: ['Vermutung', 'Befehl', 'Staunen'], a: 0, w: 'wohl = Vermutung.' },
      { s: 'Wie heißen Sie eigentlich?', o: ['Themenwechsel', 'Warnung', 'Ärger'], a: 0, w: 'eigentlich.' },
      { s: 'Das schaffst du schon!', o: ['Beruhigung', 'Vorwurf', 'Frage'], a: 0, w: 'schon = Beruhigung.' },
      { s: 'Du kannst ruhig das Fenster öffnen.', o: ['Erlaubnis', 'Verbot', 'Vermutung'], a: 0, w: 'ruhig = Erlaubnis.' },
      { s: 'Das war vielleicht ein langer Tag!', o: ['Verstärkung', 'Unsicherheit', 'Frage'], a: 0, w: 'Ausruf ← Verstärkung.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze die Partikel', ar: 'أكمل الكلمة', niveau: 'B2', items: [
      { s: 'Was machst du ___ hier? (Frage)', a: ['denn'], w: 'denn.' },
      { s: 'Komm ___ mit ins Kino! (Ermunterung)', a: ['doch'], w: 'doch.' },
      { s: 'Warte ___ kurz! (freundlich, kurz)', a: ['mal'], w: 'mal.' },
      { s: 'Das Essen ist ___ lecker! (Ausruf)', a: ['aber', 'ja'], w: 'aber.' },
      { s: 'Sie hat ___ keine Zeit. Sie antwortet nicht. (Vermutung)', a: ['wohl'], w: 'wohl.' },
      { s: 'Ich habe kein Geld mehr. Das ist ___ so. (Resignation)', a: ['halt', 'eben'], w: 'halt.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Kannst', 'du', 'mir', 'mal', 'helfen'], p: '?', alt: [], ar: 'هل يمكنك مساعدتي لحظة؟', g: 'mal nach den Pronomen.' },
      { w: ['Was', 'ist', 'denn', 'passiert'], p: '?', alt: [], ar: 'ماذا حدث؟', g: 'denn nach dem Verb.' },
      { w: ['Das', 'weißt', 'du', 'doch'], p: '!', alt: [], ar: 'أنت تعرف ذلك!', g: 'doch.' },
      { w: ['Setzen', 'Sie', 'sich', 'doch'], p: '!', alt: [], ar: 'تفضّل اجلس!', g: 'doch nach Pronomen.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Denn wo wohnst du?', f: 0, k: '(nach hinten)', w: 'Partikel nie auf Position 1: Wo wohnst du denn?' },
      { s: 'Komm denn her!', f: 1, k: 'mal', w: 'denn nur in Fragen; Aufforderung ← mal.' },
      { s: 'Wie spät ist es mal?', f: 4, k: 'denn', w: 'Frage ← denn.' },
      { s: 'Was ist mal passiert?', f: 2, k: 'denn', w: 'Frage ← denn.' },
      { s: 'Setz dich denn!', f: 2, k: 'doch', w: 'Aufforderung ← doch (denn nur in Fragen).' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Besuch bei Freunden', ar: 'زيارة الأصدقاء', niveau: 'B2', stimme: 'w',
      saetze: [
        'Hallo, schön, dass ihr da seid! Kommt **doch** rein!',
        'Setzt euch **mal** ins Wohnzimmer, ich mache Tee.',
        'Wie war **denn** die Fahrt? Gab es viel Stau?',
        'Oh, ihr habt **ja** einen Kuchen mitgebracht! Das ist **aber** lieb!',
        'Nehmt **ruhig** noch ein Stück, es ist genug da.'
      ],
      fragen: [
        { s: 'Wohin sollen sich die Gäste setzen?', o: ['ins Wohnzimmer', 'in die Küche', 'auf den Balkon'], a: 0, w: 'Wohnzimmer.' },
        { s: 'Was macht die Gastgeberin?', o: ['Tee', 'Kaffee', 'Saft'], a: 0, w: 'Tee.' },
        { s: 'Was fragt sie?', o: ['wie die Fahrt war', 'wie spät es ist', 'wo sie wohnen'], a: 0, w: 'Fahrt.' },
        { s: 'Was haben die Gäste mitgebracht?', o: ['einen Kuchen', 'Blumen', 'Wein'], a: 0, w: 'Kuchen.' }
      ] },
    { id: 'h2', titel: 'Der verlorene Schlüssel', ar: 'المفتاح الضائع', niveau: 'B2', stimme: 'm',
      saetze: [
        'Wo ist **denn** mein Schlüssel? Ich finde ihn nicht!',
        'Du hattest ihn **doch** gestern noch in der Hand.',
        'Er liegt **wohl** im Auto. Schau **mal** unter den Sitz!',
        'Nein, da ist er nicht. Dann nehme ich **halt** den Ersatzschlüssel.',
        'Aber verlier den **bloß** nicht auch noch!'
      ],
      fragen: [
        { s: 'Was sucht der Mann?', o: ['seinen Schlüssel', 'sein Handy', 'seine Brille'], a: 0, w: 'Schlüssel.' },
        { s: 'Wo liegt der Schlüssel vielleicht?', o: ['im Auto', 'im Büro', 'in der Küche'], a: 0, w: 'Auto.' },
        { s: 'Was nimmt der Mann am Ende?', o: ['den Ersatzschlüssel', 'ein Taxi', 'den Bus'], a: 0, w: 'Ersatzschlüssel.' },
        { s: 'Was soll er nicht tun?', o: ['den Ersatzschlüssel verlieren', 'zu spät kommen', 'das Auto nehmen'], a: 0, w: 'nicht verlieren.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Woher kommst du ___?', o: ['denn', 'mal', 'halt'], a: 0, w: 'Frage.' },
    { typ: 'mc', s: 'Mach ___ das Fenster zu, bitte.', o: ['mal', 'denn', 'wohl'], a: 0, w: 'Bitte.' },
    { typ: 'mc', s: 'Das ist ___ eine Überraschung!', o: ['ja', 'denn', 'mal'], a: 0, w: 'Staunen.' },
    { typ: 'mc', s: 'Du kennst meine Schwester ___. (bekannt)', o: ['doch', 'denn', 'mal'], a: 0, w: 'Erinnerung.' },
    { typ: 'mc', s: 'Er kommt nicht. Er ist ___ krank. (Vermutung)', o: ['wohl', 'mal', 'denn'], a: 0, w: 'wohl.' },
    { typ: 'mc', s: 'Vergiss ___ nicht die Tickets! (Warnung)', o: ['bloß', 'denn', 'eigentlich'], a: 0, w: 'bloß.' },
    { typ: 'mc', s: 'Was machst du ___ beruflich? (Themenwechsel)', o: ['eigentlich', 'bloß', 'halt'], a: 0, w: 'eigentlich.' },
    { typ: 'mc', s: 'Keine Sorge, das klappt ___!', o: ['schon', 'denn', 'etwa'], a: 0, w: 'Beruhigung.' },
    { typ: 'mc', s: 'Hast du ___ schon wieder vergessen, die Tür abzuschließen?', o: ['etwa', 'ruhig', 'halt'], a: 0, w: 'Befürchtung.' },
    { typ: 'mc', s: 'Du kannst ___ hier bleiben, es stört niemanden.', o: ['ruhig', 'bloß', 'etwa'], a: 0, w: 'Erlaubnis.' },
    { typ: 'mc', s: 'Kommst du nicht mit? – ___! Ich komme mit.', o: ['Doch', 'Ja', 'Mal'], a: 0, w: 'Antwort auf negative Frage.' },
    { typ: 'mc', s: 'In welchem Text passen Modalpartikeln am wenigsten?', o: ['im Brief an das Amt', 'im Gespräch mit Freunden', 'in einer SMS an die Schwester'], a: 0, w: 'formell.' },
    { typ: 'luecke', s: 'Wie geht es dir ___? (Frage)', a: ['denn'], w: 'denn.' },
    { typ: 'luecke', s: 'Hör ___ zu! (freundlich)', a: ['mal'], w: 'mal.' },
    { typ: 'luecke', s: 'Nimm ___ noch etwas Kuchen! (Ermunterung)', a: ['doch'], w: 'doch.' },
    { typ: 'luecke', s: 'Das weißt du ___! (Erinnerung, j…)', a: ['ja', 'doch'], w: 'ja.' },
    { typ: 'luecke', s: 'Der Laden ist zu. Dann kaufen wir ___ morgen ein. (Resignation, h…)', a: ['halt'], w: 'halt.' },
    { typ: 'luecke', s: 'Das Konzert war ___ laut! (Ausruf, a…)', a: ['aber'], w: 'aber.' },
    { typ: 'luecke', s: 'Sie ist ___ schon nach Hause gegangen. (Vermutung)', a: ['wohl'], w: 'wohl.' },
    { typ: 'luecke', s: 'Sei ___ vorsichtig auf der Straße! (Warnung)', a: ['bloß', 'nur'], w: 'bloß.' }
  ]
};
