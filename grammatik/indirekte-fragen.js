/* Grammatiktrainer – Modul Indirekte Fragen (B1, Einheit 67)
   W-Wort / ob + Verb am Ende; Einleitungen; Satzzeichen; trennbare Verben, Modalverben, Perfekt im Nebensatz */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['indirekte-fragen'] = {
  id: 'indirekte-fragen', titel: 'Indirekte Fragen', ar: 'الأسئلة غير المباشرة', niveau: 'B1',
  intro: 'السؤال غير المباشر أكثر تهذيبًا من السؤال المباشر. نبدأ بجملة مثل Können Sie mir sagen أو Ich möchte wissen، ثم تأتي أداة السؤال (W-Wort) أو ob، والفعل في آخر الجملة. مثال: Wo ist der Bahnhof؟ ← Können Sie mir sagen, wo der Bahnhof ist؟',
  tabVerben: ['🔤', 'جمل البداية'],
  tabPraep: ['❓', 'أدوات السؤال'],
  verbenTitel: 'Einleitungen für indirekte Fragen',
  verbenAr: 'جمل نبدأ بها السؤال غير المباشر',
  verbenText: 'في العمود الثالث علامة آخر الجملة: إذا كانت جملة البداية سؤالًا نكتب علامة استفهام، وإلّا نكتب نقطة.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن تعبير',
  praepTitel: 'Fragewörter und ob',
  praepAr: 'أدوات السؤال و ob',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى الأسئلة غير المباشرة المكتوبة بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'W-Fragen indirekt', ar: 'أسئلة الاستفهام بشكل غير مباشر', svg: 'indirekt',
      text: 'أداة السؤال تبقى، لكن الفعل ينتقل إلى آخر الجملة الفرعيّة. وبين الجملتين فاصلة.',
      bsp: [['Wo **ist** die Post? → Können Sie mir sagen, **wo** die Post **ist**?', 'أين البريد؟ ← هل يمكن أن تقول لي أين البريد؟'],
            ['Wann **beginnt** der Kurs? → Ich möchte wissen, **wann** der Kurs **beginnt**.', 'متى تبدأ الدورة؟ ← أريد أن أعرف متى تبدأ الدورة.'],
            ['Wie viel **kostet** das? → Wissen Sie, **wie viel** das **kostet**?', 'كم ثمن هذا؟ ← هل تعرف كم ثمنه؟']] },
    { titel: 'Ja/Nein-Fragen mit ob', ar: 'أسئلة نعم/لا مع ob', svg: '',
      text: 'إذا لم تكن في السؤال أداة استفهام، نستخدم ob (إذا كان / هل). والفعل يأتي في الآخر.',
      bsp: [['**Hat** der Arzt heute Sprechstunde? → Wissen Sie, **ob** der Arzt heute Sprechstunde **hat**?', 'هل عند الطبيب عيادة اليوم؟'],
            ['**Kommst** du morgen? → Ich frage mich, **ob** du morgen **kommst**.', 'أتساءل إن كنت ستأتي غدًا.'],
            ['**Gibt** es hier WLAN? → Darf ich fragen, **ob** es hier WLAN **gibt**?', 'هل يمكنني أن أسأل إن كان هنا إنترنت لاسلكي؟']] },
    { titel: 'Fragezeichen oder Punkt?', ar: 'علامة استفهام أم نقطة؟', svg: '',
      text: 'علامة آخر الجملة تعتمد على جملة البداية. إذا كانت سؤالًا (Können Sie …؟) نكتب علامة استفهام. وإذا كانت جملة خبريّة (Ich weiß nicht …) نكتب نقطة.',
      bsp: [['**Wissen Sie**, wann der Zug kommt**?**', 'هل تعرف متى يأتي القطار؟'],
            ['**Ich weiß nicht**, wann der Zug kommt**.**', 'لا أعرف متى يأتي القطار.']] },
    { titel: 'Trennbare Verben', ar: 'الأفعال المنفصلة', svg: '',
      text: 'في الجملة الفرعيّة لا ينفصل الفعل، بل يأتي كاملًا في الآخر.',
      bsp: [['Wann **fährt** der Bus **ab**? → Wissen Sie, wann der Bus **abfährt**?', 'متى ينطلق الباص؟'],
            ['**Rufst** du mich **an**? → Sag mir, ob du mich **anrufst**.', 'قل لي إن كنت ستتّصل بي.']] },
    { titel: 'Modalverben und Perfekt', ar: 'الأفعال الناقصة و Perfekt', svg: '',
      text: 'الفعل المصرَّف يأتي في آخر الجملة تمامًا، بعد المصدر أو التصريف الثالث.',
      bsp: [['Wo **kann** ich parken? → Können Sie mir sagen, wo ich parken **kann**?', 'أين يمكنني أن أركن؟'],
            ['Was **hat** er gesagt? → Ich habe nicht verstanden, was er gesagt **hat**.', 'لم أفهم ماذا قال.'],
            ['Muss ich das Formular unterschreiben? → Ich weiß nicht, ob ich das Formular unterschreiben **muss**.', 'لا أعرف إن كان يجب أن أوقّع الاستمارة.']] },
    { titel: 'Höflichkeit in der Prüfung', ar: 'التهذيب في الامتحان', svg: '',
      text: 'في امتحان DTZ (الكلام والكتابة) تجعل الأسئلة غير المباشرة كلامك مهذّبًا ورسميًّا. استخدمها في الرسائل الرسميّة وعند طلب المعلومات.',
      bsp: [['Könnten Sie mir bitte mitteilen, **wann** ich den Termin bekomme?', 'هل يمكنك أن تخبرني متى سأحصل على الموعد؟'],
            ['Ich möchte gern wissen, **ob** der Kurs auch am Abend stattfindet.', 'أودّ أن أعرف إن كانت الدورة تُعقد مساءً أيضًا.']] }
  ],

  tabellen: [
    { titel: 'Direkt und indirekt', ar: 'مباشر وغير مباشر',
      kopf: ['direkte Frage', 'indirekte Frage'],
      zeilen: [['Wo **wohnt** er?', 'Weißt du, wo er **wohnt**?'], ['Wann **kommt** der Zug?', 'Ich weiß nicht, wann der Zug **kommt**.'], ['**Ist** das richtig?', 'Ich frage mich, ob das richtig **ist**.'], ['Wann **fängt** der Kurs **an**?', 'Wissen Sie, wann der Kurs **anfängt**?'], ['Was **hast** du **gemacht**?', 'Sag mir, was du **gemacht hast**.']] },
    { titel: 'Satzbau', ar: 'ترتيب الجملة',
      kopf: ['Hauptsatz', 'W-Wort / ob', 'Mittelfeld', 'Verb'],
      zeilen: [['Können Sie mir sagen,', 'wo', 'die Toiletten', '**sind**?'], ['Ich möchte wissen,', 'ob', 'ich hier rauchen', '**darf**.'], ['Wissen Sie,', 'wann', 'der Arzt', '**zurückkommt**?']] }
  ],

  // [Einleitung, Arabisch, Satzzeichen, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['Weißt du, …?', 'هل تعرف …؟', '?', 'Weißt du, **wo** Ali **wohnt**?', 'هل تعرف أين يسكن علي؟'],
      ['Wissen Sie, …?', 'هل تعرف (رسمي) …؟', '?', 'Wissen Sie, **wie spät** es **ist**?', 'هل تعرف كم الساعة؟'],
      ['Ich weiß nicht, …', 'لا أعرف …', '.', 'Ich weiß nicht, **wo** mein Handy **ist**.', 'لا أعرف أين هاتفي.']
    ],
    a2: [
      ['Können Sie mir sagen, …?', 'هل يمكن أن تقول لي …؟', '?', 'Können Sie mir sagen, **wo** die Apotheke **ist**?', 'هل يمكن أن تقول لي أين الصيدلية؟'],
      ['Ich möchte wissen, …', 'أريد أن أعرف …', '.', 'Ich möchte wissen, **wann** der Kurs **beginnt**.', 'أريد أن أعرف متى تبدأ الدورة.'],
      ['Sag mir bitte, …', 'قل لي من فضلك …', '.', 'Sag mir bitte, **ob** du **kommst**.', 'قل لي من فضلك إن كنت ستأتي.'],
      ['Ich frage mich, …', 'أتساءل …', '.', 'Ich frage mich, **warum** er nicht **anruft**.', 'أتساءل لماذا لا يتّصل.'],
      ['Weißt du schon, …?', 'هل تعرف بالفعل …؟', '?', 'Weißt du schon, **ob** du Urlaub **bekommst**?', 'هل تعرف بالفعل إن كنت ستحصل على إجازة؟']
    ],
    b1: [
      ['Könnten Sie mir bitte sagen, …?', 'هل يمكنك من فضلك أن تقول لي …؟', '?', 'Könnten Sie mir bitte sagen, **wie lange** das **dauert**?', 'هل يمكنك أن تقول لي كم يستغرق هذا؟'],
      ['Darf ich fragen, …?', 'هل يمكنني أن أسأل …؟', '?', 'Darf ich fragen, **wie alt** Sie **sind**?', 'هل يمكنني أن أسأل كم عمرك؟'],
      ['Ich würde gern wissen, …', 'أودّ أن أعرف …', '.', 'Ich würde gern wissen, **ob** es noch freie Plätze **gibt**.', 'أودّ أن أعرف إن كانت هناك أماكن شاغرة.'],
      ['Teilen Sie mir bitte mit, …', 'أخبرني من فضلك …', '.', 'Teilen Sie mir bitte mit, **wann** ich kommen **soll**.', 'أخبرني من فضلك متى يجب أن آتي.'],
      ['Haben Sie eine Ahnung, …?', 'هل عندك فكرة …؟', '?', 'Haben Sie eine Ahnung, **wo** der Chef **ist**?', 'هل عندك فكرة أين المدير؟'],
      ['Ich bin nicht sicher, …', 'لست متأكّدًا …', '.', 'Ich bin nicht sicher, **ob** das stimmt.', 'لست متأكّدًا إن كان هذا صحيحًا.'],
      ['Es ist noch unklar, …', 'ما زال غير واضح …', '.', 'Es ist noch unklar, **wann** die Straße fertig **ist**.', 'ما زال غير واضح متى سينتهي الشارع.'],
      ['Ich habe nicht verstanden, …', 'لم أفهم …', '.', 'Ich habe nicht verstanden, **was** Sie gesagt **haben**.', 'لم أفهم ماذا قلت.'],
      ['Erklären Sie mir bitte, …', 'اشرح لي من فضلك …', '.', 'Erklären Sie mir bitte, **wie** das **funktioniert**.', 'اشرح لي من فضلك كيف يعمل هذا.'],
      ['Ich interessiere mich dafür, …', 'يهمّني أن أعرف …', '.', 'Ich interessiere mich dafür, **wie** man Erzieher **wird**.', 'يهمّني أن أعرف كيف يصبح المرء مربّيًا.'],
      ['Es hängt davon ab, …', 'يعتمد على …', '.', 'Es hängt davon ab, **ob** ich frei **bekomme**.', 'يعتمد على إن كنت سأحصل على إجازة.']
    ]
  },

  // [Fragewort, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['wo', 'أين', 'Wissen Sie, **wo** der Ausgang ist?', 'هل تعرف أين المخرج؟', '📍', 'Ort'],
    ['wohin / woher', 'إلى أين / من أين', 'Ich weiß nicht, **woher** er kommt.', 'لا أعرف من أين هو.', '🧭', 'Richtung'],
    ['wann', 'متى', 'Sag mir, **wann** du Zeit hast.', 'قل لي متى عندك وقت.', '🕒', 'Zeit'],
    ['wie / wie lange / wie viel', 'كيف / كم من الوقت / كم', 'Wissen Sie, **wie lange** der Kurs dauert?', 'هل تعرف كم تستغرق الدورة؟', '❔', 'Art / Menge'],
    ['warum', 'لماذا', 'Ich verstehe nicht, **warum** der Bus nicht kommt.', 'لا أفهم لماذا لا يأتي الباص.', '🤔', 'Grund'],
    ['was / wer / wen / wem', 'ماذا / مَن', 'Weißt du, **wer** das gemacht hat?', 'هل تعرف مَن فعل هذا؟', '👤', 'Person / Sache'],
    ['welch-', 'أيّ', 'Können Sie mir sagen, **welcher** Bus zum Bahnhof fährt?', 'هل يمكن أن تقول لي أيّ باص يذهب إلى المحطّة؟', '🚌', 'Auswahl'],
    ['ob', 'إن كان / هل', 'Ich weiß nicht, **ob** er kommt.', 'لا أعرف إن كان سيأتي.', '✅❌', 'Ja/Nein-Frage']
  ],
  praepHinweis: 'لا تستخدم ob مع أداة استفهام. إمّا أداة استفهام وإمّا ob.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'W-Wort oder ob?', ar: 'أداة استفهام أم ob؟', niveau: 'B1', items: [
      { s: 'Kommt der Bus pünktlich? → Wissen Sie, ___ der Bus pünktlich kommt?', o: ['ob', 'wann', 'dass'], a: 0, w: 'Ja/Nein-Frage ← ob.' },
      { s: 'Wann kommt der Bus? → Wissen Sie, ___ der Bus kommt?', o: ['wann', 'ob', 'wenn'], a: 0, w: 'W-Frage ← wann.' },
      { s: 'Ist das Geschäft heute offen? → Ich weiß nicht, ___ das Geschäft heute offen ist.', o: ['ob', 'wo', 'dass'], a: 0, w: 'ob.' },
      { s: 'Wo wohnt Karim? → Weißt du, ___ Karim wohnt?', o: ['wo', 'ob', 'wohin'], a: 0, w: 'wo.' },
      { s: 'Warum lernst du Deutsch? → Er fragt, ___ ich Deutsch lerne.', o: ['warum', 'ob', 'weil'], a: 0, w: 'warum.' },
      { s: 'Hast du Zeit? → Sie möchte wissen, ___ ich Zeit habe.', o: ['ob', 'wenn', 'was'], a: 0, w: 'ob.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Wo steht das Verb?', ar: 'أين يأتي الفعل؟', niveau: 'B1', items: [
      { s: 'Können Sie mir sagen, wo ___?', o: ['die Post ist', 'ist die Post', 'die ist Post'], a: 0, w: 'Verb am Ende.' },
      { s: 'Ich weiß nicht, wann ___.', o: ['der Film anfängt', 'fängt der Film an', 'der Film fängt an'], a: 0, w: 'trennbar: zusammen am Ende.' },
      { s: 'Weißt du, ob ___?', o: ['Mona heute kommen kann', 'Mona kann heute kommen', 'kann Mona heute kommen'], a: 0, w: 'Modalverb am Ende.' },
      { s: 'Ich habe vergessen, was ___.', o: ['er gesagt hat', 'hat er gesagt', 'er hat gesagt'], a: 0, w: 'Perfekt: hat am Ende.' },
      { s: 'Darf ich fragen, wie ___?', o: ['Sie heißen', 'heißen Sie', 'Sie heißt'], a: 0, w: 'Verb am Ende.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze das Fragewort oder ob', ar: 'أكمل بأداة السؤال أو ob', niveau: 'B1', items: [
      { s: 'Wissen Sie, ___ der Zug nach Hamburg abfährt? (Uhrzeit)', a: ['wann'], w: 'Zeit ← wann.' },
      { s: 'Ich weiß nicht, ___ ich morgen arbeiten muss. (ja/nein)', a: ['ob'], w: 'ob.' },
      { s: 'Können Sie mir sagen, ___ das Ticket kostet? (Preis)', a: ['wie viel', 'was'], w: 'wie viel / was.' },
      { s: 'Weißt du, ___ Herr Ali kommt? (Land)', a: ['woher'], w: 'Herkunft ← woher.' },
      { s: 'Ich verstehe nicht, ___ du so traurig bist. (Grund)', a: ['warum', 'wieso', 'weshalb'], w: 'Grund ← warum.' },
      { s: 'Sag mir bitte, ___ das Paket gebracht hat. (Person)', a: ['wer'], w: 'Person ← wer.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde indirekte Fragen', ar: 'رتّب السؤال غير المباشر', niveau: 'B1', items: [
      { w: ['Können', 'Sie', 'mir', 'sagen', 'wo', 'der', 'Bahnhof', 'ist'], p: '?', alt: [], ar: 'هل يمكن أن تقول لي أين المحطّة؟', g: 'wo … ist.' },
      { w: ['Ich', 'weiß', 'nicht', 'ob', 'er', 'heute', 'kommt'], p: '.', alt: [], ar: 'لا أعرف إن كان سيأتي اليوم.', g: 'ob … Verb am Ende.' },
      { w: ['Wissen', 'Sie', 'wann', 'der', 'Kurs', 'anfängt'], p: '?', alt: [], ar: 'هل تعرف متى تبدأ الدورة؟', g: 'trennbar am Ende.' },
      { w: ['Ich', 'möchte', 'wissen', 'wie', 'viel', 'das', 'kostet'], p: '.', alt: [], ar: 'أريد أن أعرف كم ثمن هذا.', g: 'wie viel … kostet.' },
      { w: ['Weißt', 'du', 'ob', 'ich', 'hier', 'parken', 'darf'], p: '?', alt: [], ar: 'هل تعرف إن كان مسموحًا لي أن أركن هنا؟', g: 'Modalverb am Ende.' },
      { w: ['Ich', 'habe', 'nicht', 'verstanden', 'was', 'sie', 'gesagt', 'hat'], p: '.', alt: [], ar: 'لم أفهم ماذا قالت.', g: 'Perfekt: hat am Ende.' }
    ] },
    { id: 'u5', typ: 'luecke', titel: 'Mache die Frage indirekt', ar: 'حوّل إلى سؤال غير مباشر', niveau: 'B1', items: [
      { s: 'Wo ist die Toilette? → Können Sie mir sagen, wo die Toilette ___?', a: ['ist'], w: 'Verb am Ende.' },
      { s: 'Wann fährt der Zug ab? → Wissen Sie, wann der Zug ___?', a: ['abfährt'], w: 'trennbar zusammen.' },
      { s: 'Kann ich mit Karte zahlen? → Darf ich fragen, ob ich mit Karte zahlen ___?', a: ['kann'], w: 'Modalverb am Ende.' },
      { s: 'Hat er angerufen? → Weißt du, ob er angerufen ___?', a: ['hat'], w: 'Perfekt.' },
      { s: 'Wie lange dauert die Prüfung? → Ich möchte wissen, wie lange die Prüfung ___.', a: ['dauert'], w: 'Verb am Ende.' },
      { s: 'Gibt es hier ein Café? → Wissen Sie, ob es hier ein Café ___?', a: ['gibt'], w: 'Verb am Ende.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Wissen Sie, wo die Toiletten ist und wo der Ausgang ist?', f: 5, k: 'sind', w: 'die Toiletten (Plural) ← sind.' },
      { s: 'Ich weiß nicht, wenn der Kurs beginnt.', f: 3, k: 'wann', w: 'Frage nach Zeit ← wann.' },
      { s: 'Können Sie mir sagen, dass der Arzt heute da ist?', f: 4, k: 'ob', w: 'Ja/Nein-Frage ← ob.' },
      { s: 'Ich möchte wissen, ob wann der Bus kommt.', f: 3, k: 'wann', w: 'nur ein Fragewort.' },
      { s: 'Weißt du, wann der Film fängt an heute Abend?', f: 5, k: 'anfängt', w: 'trennbar: …, wann der Film heute Abend anfängt.' },
      { s: 'Sag mir bitte, ob du morgen kommt, denn ich koche.', f: 6, k: 'kommst,', w: 'du ← kommst.' }
    ] },
    { id: 'u7', typ: 'mc', titel: 'Fragezeichen oder Punkt?', ar: 'علامة استفهام أم نقطة؟', niveau: 'B1', items: [
      { s: 'Wissen Sie, wo die Bank ist___', o: ['?', '.'], a: 0, w: 'Einleitung ist Frage ← ?' },
      { s: 'Ich weiß nicht, wo die Bank ist___', o: ['.', '?'], a: 0, w: 'Aussage ← .' },
      { s: 'Ich frage mich, ob das stimmt___', o: ['.', '?'], a: 0, w: 'Aussage ← .' },
      { s: 'Können Sie mir sagen, wann das Büro öffnet___', o: ['?', '.'], a: 0, w: 'Frage ← ?' },
      { s: 'Ich möchte wissen, wie lange das dauert___', o: ['.', '?'], a: 0, w: 'Aussage ← .' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Am Telefon mit der Sprachschule', ar: 'مكالمة مع مدرسة اللغة', niveau: 'B1', stimme: 'w',
      saetze: [
        'Guten Tag, hier spricht Nour Ibrahim. Ich interessiere mich für einen B1-Kurs.',
        'Können Sie mir bitte sagen, **wann der nächste Kurs beginnt**?',
        'Ich möchte auch wissen, **ob der Kurs am Vormittag oder am Abend stattfindet**.',
        'Ich arbeite nämlich bis 16 Uhr.',
        'Außerdem würde ich gern wissen, **wie viel der Kurs kostet** und **ob das Jobcenter die Kosten übernimmt**.',
        'Darf ich noch fragen, **ob es eine Kinderbetreuung gibt**?',
        'Und könnten Sie mir mitteilen, **welche Unterlagen ich mitbringen muss**?',
        'Vielen Dank, ich warte auf Ihren Rückruf.'
      ],
      fragen: [
        { s: 'Welchen Kurs sucht Nour?', o: ['einen B1-Kurs', 'einen A2-Kurs', 'einen Computerkurs'], a: 0, w: 'einen B1-Kurs.' },
        { s: 'Bis wann arbeitet sie?', o: ['bis 16 Uhr', 'bis 14 Uhr', 'bis 18 Uhr'], a: 0, w: 'bis 16 Uhr.' },
        { s: 'Was möchte sie über die Kosten wissen?', o: ['ob das Jobcenter sie übernimmt', 'ob man in Raten zahlen kann', 'ob es Rabatt gibt'], a: 0, w: 'ob das Jobcenter die Kosten übernimmt.' },
        { s: 'Was fragt sie noch?', o: ['ob es eine Kinderbetreuung gibt', 'ob es Parkplätze gibt', 'wer der Lehrer ist'], a: 0, w: 'ob es eine Kinderbetreuung gibt.' }
      ] },
    { id: 'h2', titel: 'Am Bahnhof', ar: 'في المحطّة', niveau: 'B1', stimme: 'm',
      saetze: [
        'Entschuldigung, können Sie mir helfen? Ich bin zum ersten Mal in Hannover.',
        'Wissen Sie, **von welchem Gleis der Zug nach Bremen abfährt**?',
        'Gleis 7? Danke. Und können Sie mir sagen, **ob ich hier eine Fahrkarte kaufen kann**?',
        'Ah, am Automaten. Ich weiß aber nicht, **wie der Automat funktioniert**.',
        'Ich verstehe auch nicht, **warum der Zug heute Verspätung hat**.',
        'Haben Sie eine Ahnung, **wie lange die Verspätung dauert**?',
        'Zwanzig Minuten? Dann frage ich mich, **ob ich noch einen Kaffee trinken kann**.',
        'Vielen Dank, Sie sind sehr freundlich!'
      ],
      fragen: [
        { s: 'Wohin möchte der Mann fahren?', o: ['nach Bremen', 'nach Hamburg', 'nach Berlin'], a: 0, w: 'nach Bremen.' },
        { s: 'Von welchem Gleis fährt der Zug?', o: ['Gleis 7', 'Gleis 3', 'Gleis 11'], a: 0, w: 'Gleis 7.' },
        { s: 'Wo kann er eine Fahrkarte kaufen?', o: ['am Automaten', 'im Zug', 'am Schalter'], a: 0, w: 'am Automaten.' },
        { s: 'Wie lange hat der Zug Verspätung?', o: ['zwanzig Minuten', 'zehn Minuten', 'eine Stunde'], a: 0, w: 'Zwanzig Minuten.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Wissen Sie, wo ___?', o: ['das Rathaus ist', 'ist das Rathaus', 'das ist Rathaus'], a: 0, w: 'Verb am Ende.' },
    { typ: 'mc', s: 'Ich weiß nicht, ___ er kommt.', o: ['ob', 'dass', 'wenn'], a: 0, w: 'Ja/Nein ← ob.' },
    { typ: 'mc', s: 'Können Sie mir sagen, ___ der Kurs kostet?', o: ['wie viel', 'ob', 'wie lange'], a: 0, w: 'Preis ← wie viel.' },
    { typ: 'mc', s: 'Weißt du, wann der Bus ___?', o: ['abfährt', 'fährt ab', 'ab fährt'], a: 0, w: 'trennbar zusammen.' },
    { typ: 'mc', s: 'Ich möchte wissen, ob ich hier rauchen ___.', o: ['darf', 'dürfen', 'darfst'], a: 0, w: 'ich ← darf.' },
    { typ: 'mc', s: 'Er fragt, ___ ich aus Ägypten komme.', o: ['ob', 'woher', 'dass'], a: 0, w: 'Ja/Nein ← ob.' },
    { typ: 'mc', s: 'Weißt du, ___ das Handy gehört?', o: ['wem', 'wer', 'wen'], a: 0, w: 'gehören + Dativ ← wem.' },
    { typ: 'mc', s: 'Ich habe vergessen, wie er ___.', o: ['heißt', 'heiße', 'heißen'], a: 0, w: 'er ← heißt.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Ich frage mich, warum er nicht anruft.', 'Ich frage mich, warum ruft er nicht an.', 'Ich frage mich, warum er ruft nicht an.'], a: 0, w: 'Verb am Ende.' },
    { typ: 'mc', s: 'Darf ich fragen, wie alt Sie ___?', o: ['sind', 'ist', 'seid'], a: 0, w: 'Sie ← sind.' },
    { typ: 'mc', s: 'Ich weiß nicht, was er gesagt ___.', o: ['hat', 'haben', 'ist'], a: 0, w: 'Perfekt: hat.' },
    { typ: 'mc', s: 'Weißt du, ___ Bus zum Krankenhaus fährt?', o: ['welcher', 'welchen', 'welches'], a: 0, w: 'der Bus, Nominativ ← welcher.' },
    { typ: 'luecke', s: 'Können Sie mir sagen, ___ die Apotheke ist? (Ort)', a: ['wo'], w: 'Ort ← wo.' },
    { typ: 'luecke', s: 'Ich weiß nicht, ___ ich das schaffe. (ja/nein)', a: ['ob'], w: 'ob.' },
    { typ: 'luecke', s: 'Wissen Sie, wann der Laden ___? (aufmachen)', a: ['aufmacht'], w: 'trennbar zusammen.' },
    { typ: 'luecke', s: 'Sag mir, ___ du so spät kommst. (Grund)', a: ['warum', 'wieso', 'weshalb'], w: 'Grund ← warum.' },
    { typ: 'luecke', s: 'Ich möchte wissen, wie lange der Kurs ___. (dauern)', a: ['dauert'], w: 'Verb am Ende.' },
    { typ: 'luecke', s: 'Weißt du, ob Mona morgen kommen ___? (können)', a: ['kann'], w: 'Modalverb am Ende.' },
    { typ: 'luecke', s: 'Ich weiß nicht, ___ er wohnt. (Ort)', a: ['wo'], w: 'wo.' },
    { typ: 'luecke', s: 'Haben Sie eine Ahnung, ___ das gemacht hat? (Person)', a: ['wer'], w: 'Person ← wer.' }
  ]
};
