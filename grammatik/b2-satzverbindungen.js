/* Grammatiktrainer – Modul Verbposition in Satzverbindungen (B2, Kapitel B·2)
   Position 0 (und, aber, oder, denn, sondern) · Position 1 (deshalb, trotzdem …) · Nebensatz (Verb am Ende) · Nebensatz vorn */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-satzverbindungen'] = {
  id: 'b2-satzverbindungen', titel: 'Verbposition in Satzverbindungen', ar: 'موقع الفعل في الجمل المركّبة', niveau: 'B2',
  intro: 'نربط الجمل بثلاثة أنواع من الروابط. النوع الأول لا يغيّر الترتيب (Position 0). النوع الثاني يأخذ المكان الأول، فيأتي الفعل بعده مباشرةً. النوع الثالث يفتح جملة فرعية، فيذهب الفعل المصرَّف إلى آخرها.',
  tabVerben: ['🔗', 'الروابط'],
  tabPraep: ['🚦', 'الأنواع الثلاثة'],
  verbenTitel: 'Konnektoren mit Bedeutung',
  verbenAr: 'الروابط ومعانيها',
  verbenText: 'العمود الثالث يبيّن نوع الرابط: Position 0 أو Position 1 أو جملة فرعية.',
  verbenSuche: 'Konnektor suchen … · ابحث عن رابط',
  praepTitel: 'Drei Typen von Konnektoren',
  praepAr: 'ثلاثة أنواع من الروابط',
  praepSvg: 'nebensatz',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى الروابط وإلى موقع الفعل بعدها. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Position 0: und, aber, oder, denn, sondern', ar: 'روابط لا تأخذ مكانًا', svg: 'pos0',
      text: 'هذه الروابط تقف بين جملتين رئيسيّتين ولا تحسب مكانًا. بعدها يأتي الترتيب العادي: الفاعل ثم الفعل، أو كلمة أخرى ثم الفعل.',
      bsp: [['Ich bin müde, **aber** ich **muss** noch arbeiten.', 'أنا متعب، لكن يجب أن أعمل بعد.'],
            ['Wir bleiben zu Hause, **denn** es **regnet**.', 'نبقى في البيت، لأنّها تمطر.'],
            ['Er kommt nicht heute, **sondern** er **kommt** morgen.', 'لن يأتي اليوم، بل سيأتي غدًا.']] },
    { titel: 'Position 1: deshalb, trotzdem, dann …', ar: 'روابط تأخذ المكان الأول', svg: 'pos1',
      text: 'هذه الكلمات ظروف، وتأخذ المكان الأول في الجملة الثانية. لذلك يأتي الفعل بعدها مباشرةً ثم الفاعل.',
      bsp: [['Es regnet, **deshalb** **bleiben** wir zu Hause.', 'إنّها تمطر، لذلك نبقى في البيت.'],
            ['Ich war krank, **trotzdem** **bin** ich zur Arbeit gegangen.', 'كنت مريضًا، ومع ذلك ذهبت إلى العمل.'],
            ['Zuerst lese ich die Aufgabe, **dann** **schreibe** ich die Antwort.', 'أقرأ المهمّة أوّلًا، ثم أكتب الإجابة.']] },
    { titel: 'Nebensatz: Verb am Ende', ar: 'الجملة الفرعية: الفعل في الآخر', svg: 'nebensatz',
      text: 'بعد weil وdass وobwohl وwenn وأمثالها تبدأ جملة فرعية، ويذهب الفعل المصرَّف إلى آخرها. وإذا كان في آخرها أكثر من فعل، يكون المصرَّف هو الأخير.',
      bsp: [['Ich lerne Deutsch, **weil** ich in Deutschland **arbeiten möchte**.', 'أتعلّم الألمانية لأنّي أريد أن أعمل في ألمانيا.'],
            ['Sie sagt, **dass** der Kurs morgen **beginnt**.', 'تقول إنّ الدورة تبدأ غدًا.'],
            ['Ich weiß, **dass** er gestern **angerufen hat**.', 'أعرف أنّه اتّصل أمس.']] },
    { titel: 'Nebensatz am Anfang', ar: 'الجملة الفرعية في البداية', svg: '',
      text: 'إذا بدأنا بالجملة الفرعية، فإنها تأخذ المكان الأول كلّه. لذلك يأتي بعد الفاصلة الفعلُ المصرَّف مباشرةً، ثم الفاعل. النتيجة: فعل، فاصلة، فعل.',
      bsp: [['**Weil** ich krank **war**, **bin** ich zu Hause geblieben.', 'لأنّي كنت مريضًا بقيت في البيت.'],
            ['**Wenn** du Zeit **hast**, **ruf** mich an.', 'إذا كان عندك وقت فاتصل بي.'],
            ['**Obwohl** es **regnete**, **sind** wir spazieren gegangen.', 'رغم أنّها كانت تمطر، خرجنا للتنزّه.']] },
    { titel: 'Besonderheit: Modalverb im Perfekt im Nebensatz', ar: 'حالة خاصة في الجملة الفرعية (B2–C1)', svg: '',
      text: 'إذا اجتمع في الجملة الفرعية فعل ناقص في الماضي التام مع مصدرين، يقف haben قبل المصدرين، وليس في الآخر.',
      bsp: [['…, weil ich lange **habe warten müssen**.', '… لأنّي اضطُررت إلى الانتظار طويلًا.'],
            ['…, dass er nicht **hat kommen können**.', '… أنّه لم يستطع المجيء.']] }
  ],

  tabellen: [
    { titel: 'Drei Typen im Vergleich', ar: 'مقارنة الأنواع الثلاثة',
      kopf: ['Typ', 'Konnektor', 'Beispiel'],
      zeilen: [['Position 0', 'und, aber, oder, denn, sondern', 'Ich bleibe zu Hause, **denn** ich **bin** krank.'], ['Position 1', 'deshalb, darum, deswegen, trotzdem, dann, sonst, außerdem', 'Ich bin krank, **deshalb** **bleibe** ich zu Hause.'], ['Nebensatz', 'weil, da, dass, obwohl, wenn, als, damit, sodass …', 'Ich bleibe zu Hause, **weil** ich krank **bin**.']] },
    { titel: 'Satzfelder in Satzverbindungen', ar: 'حقول الجملة مع الروابط',
      kopf: ['Pos. 0', 'Pos. 1', 'Verb', 'Mittelfeld', 'Ende'],
      zeilen: [['aber', 'ich', '**muss**', 'noch', '**arbeiten**'], ['–', 'deshalb', '**bleibe**', 'ich zu Hause', '–'], ['–', 'trotzdem', '**ist**', 'er', '**gekommen**'], ['–', 'Weil ich krank war,', '**bin**', 'ich zu Hause', '**geblieben**']] }
  ],

  // [Konnektor, Arabisch, Typ, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['und', 'و', 'Position 0', 'Ich koche, **und** mein Mann deckt den Tisch.', 'أطبخ، وزوجي يجهّز المائدة.'],
      ['aber', 'لكن', 'Position 0', 'Das Hotel ist schön, **aber** es ist teuer.', 'الفندق جميل لكنّه غالٍ.'],
      ['denn', 'لأنّ', 'Position 0', 'Ich nehme ein Taxi, **denn** es ist spät.', 'آخذ تاكسي لأنّ الوقت متأخر.'],
      ['deshalb', 'لذلك', 'Position 1', 'Ich habe Hunger, **deshalb** koche ich jetzt.', 'أنا جائع، لذلك أطبخ الآن.'],
      ['trotzdem', 'ومع ذلك', 'Position 1', 'Es ist kalt, **trotzdem** gehe ich schwimmen.', 'الجوّ بارد، ومع ذلك أذهب للسباحة.'],
      ['weil', 'لأنّ', 'Nebensatz', 'Ich komme später, **weil** der Bus Verspätung hat.', 'سآتي متأخرًا لأنّ الحافلة متأخّرة.'],
      ['obwohl', 'رغم أنّ', 'Nebensatz', 'Er arbeitet, **obwohl** er krank ist.', 'يعمل رغم أنّه مريض.'],
      ['dass', 'أنّ', 'Nebensatz', 'Ich hoffe, **dass** du bald kommst.', 'آمل أن تأتي قريبًا.']
    ],
    b2: [
      ['sondern', 'بل', 'Position 0', 'Er wohnt nicht in Berlin, **sondern** in Köln.', 'لا يسكن في برلين بل في كولونيا.'],
      ['sonst', 'وإلّا', 'Position 1', 'Beeil dich, **sonst** verpasst du den Zug.', 'أسرع، وإلّا فاتك القطار.'],
      ['außerdem', 'بالإضافة إلى ذلك', 'Position 1', 'Die Wohnung ist groß, **außerdem** ist sie günstig.', 'الشقّة كبيرة، وفوق ذلك رخيصة.'],
      ['folglich', 'وبالتالي', 'Position 1', 'Er hat nicht gelernt, **folglich** hat er die Prüfung nicht bestanden.', 'لم يذاكر، وبالتالي لم ينجح في الامتحان.'],
      ['da', 'بما أنّ', 'Nebensatz', '**Da** der Zug ausfiel, kamen wir zu spät.', 'بما أنّ القطار أُلغي وصلنا متأخرين.'],
      ['sodass', 'بحيث / حتى إنّ', 'Nebensatz', 'Es regnete stark, **sodass** das Spiel abgesagt wurde.', 'أمطرت بشدّة حتى أُلغيت المباراة.'],
      ['während', 'بينما', 'Nebensatz', 'Er liest, **während** sie kocht.', 'هو يقرأ بينما هي تطبخ.'],
      ['indem', 'عن طريق أن', 'Nebensatz', 'Man lernt Wörter, **indem** man sie oft wiederholt.', 'نتعلّم الكلمات عن طريق تكرارها كثيرًا.']
    ]
  },

  // [Typ, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Position 0', 'لا تأخذ مكانًا', 'Ich bin müde, **aber** ich arbeite weiter.', 'أنا متعب، لكنّي أواصل العمل.', '0️⃣', 'und, aber, oder, denn, sondern'],
    ['Position 1', 'تأخذ المكان الأول', 'Ich bin müde, **deshalb** gehe ich ins Bett.', 'أنا متعب، لذلك أذهب إلى السرير.', '1️⃣', 'Verb sofort danach'],
    ['Nebensatz', 'جملة فرعية', 'Ich gehe ins Bett, **weil** ich müde bin.', 'أذهب إلى السرير لأنّي متعب.', '🔚', 'Verb am Ende'],
    ['Nebensatz vorn', 'الفرعية أوّلًا', '**Weil** ich müde bin, gehe ich ins Bett.', 'لأنّي متعب أذهب إلى السرير.', '🔁', 'Verb, Verb'],
    ['denn oder weil?', 'المعنى واحد', '…, denn ich bin müde. / …, weil ich müde bin.', 'لأنّي متعب.', '⚖️', 'nur die Position ist anders'],
    ['Komma', 'الفاصلة', 'vor aber, denn, sondern und vor Nebensätzen', 'قبل aber وdenn وsondern وقبل الجمل الفرعية', '✏️', 'bei und/oder meist kein Komma']
  ],
  praepHinweis: 'اسأل نفسك: هل الرابط Position 0 أم Position 1 أم يبدأ جملة فرعية؟ الجواب يحدّد مكان الفعل.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Satzhälfte passt?', ar: 'اختر النصف الصحيح للجملة', niveau: 'B2', items: [
      { s: 'Ich habe keine Zeit, deshalb …', o: ['komme ich nicht.', 'ich komme nicht.', 'ich nicht komme.'], a: 0, w: 'deshalb = Position 1 ← Verb sofort danach.' },
      { s: 'Ich komme nicht, weil …', o: ['ich keine Zeit habe.', 'habe ich keine Zeit.', 'ich habe keine Zeit.'], a: 0, w: 'weil = Nebensatz ← Verb am Ende.' },
      { s: 'Ich komme nicht, denn …', o: ['ich habe keine Zeit.', 'habe ich keine Zeit.', 'ich keine Zeit habe.'], a: 0, w: 'denn = Position 0 ← normale Wortstellung.' },
      { s: 'Obwohl es regnet, …', o: ['gehen wir spazieren.', 'wir gehen spazieren.', 'wir spazieren gehen.'], a: 0, w: 'Nebensatz vorn ← Verb direkt nach dem Komma.' },
      { s: 'Es ist schon spät, trotzdem …', o: ['arbeitet er weiter.', 'er arbeitet weiter.', 'er weiter arbeitet.'], a: 0, w: 'trotzdem = Position 1.' },
      { s: 'Er sagt, dass …', o: ['er morgen kommt.', 'kommt er morgen.', 'er kommt morgen.'], a: 0, w: 'dass ← Verb am Ende.' },
      { s: 'Sie trinkt keinen Kaffee, sondern …', o: ['sie trinkt Tee.', 'trinkt sie Tee.', 'sie Tee trinkt.'], a: 0, w: 'sondern = Position 0.' },
      { s: 'Beeil dich, sonst …', o: ['verpasst du den Bus.', 'du verpasst den Bus.', 'du den Bus verpasst.'], a: 0, w: 'sonst = Position 1.' }
    ] },
    { id: 'u2', typ: 'satzbau', titel: 'Verbinde mit Position 1', ar: 'رتّب الجزء الثاني بعد الرابط', niveau: 'B2', items: [
      { w: ['deshalb', 'nehme', 'ich', 'ein', 'Taxi'], p: '.', alt: [], ar: '… لذلك آخذ تاكسي.', g: 'deshalb + Verb + Subjekt.' },
      { w: ['trotzdem', 'gehen', 'wir', 'spazieren'], p: '.', alt: [], ar: '… ومع ذلك نذهب للتنزّه.', g: 'trotzdem + Verb + Subjekt.' },
      { w: ['dann', 'schreibe', 'ich', 'die', 'E-Mail'], p: '.', alt: [], ar: '… ثم أكتب البريد الإلكتروني.', g: 'dann + Verb + Subjekt.' },
      { w: ['sonst', 'wird', 'das', 'Essen', 'kalt'], p: '.', alt: [], ar: '… وإلّا برد الطعام.', g: 'sonst + Verb + Subjekt.' },
      { w: ['außerdem', 'ist', 'die', 'Miete', 'niedrig'], p: '.', alt: [], ar: '… وفوق ذلك الإيجار منخفض.', g: 'außerdem + Verb + Subjekt.' }
    ] },
    { id: 'u3', typ: 'satzbau', titel: 'Bilde den Nebensatz', ar: 'رتّب الجملة الفرعية', niveau: 'B2', items: [
      { w: ['weil', 'ich', 'morgen', 'arbeiten', 'muss'], p: '.', alt: [], ar: '… لأنّي يجب أن أعمل غدًا.', g: 'Modalverb ganz am Ende.' },
      { w: ['dass', 'der', 'Kurs', 'ausfällt'], p: '.', alt: [], ar: '… أنّ الدورة أُلغيت.', g: 'trennbares Verb zusammen am Ende.' },
      { w: ['obwohl', 'sie', 'krank', 'gewesen', 'ist'], p: '.', alt: [], ar: '… رغم أنّها كانت مريضة.', g: 'Hilfsverb ganz am Ende.' },
      { w: ['wenn', 'du', 'Zeit', 'hast'], p: ',', alt: [], ar: 'إذا كان عندك وقت …', g: 'Verb am Ende.' },
      { w: ['weil', 'er', 'nicht', 'hat', 'kommen', 'können'], p: '.', alt: [], ar: '… لأنّه لم يستطع المجيء.', g: 'Ersatzinfinitiv: hat vor den Infinitiven.' }
    ] },
    { id: 'u4', typ: 'sortieren', titel: 'Ordne die Konnektoren', ar: 'صنّف الروابط حسب النوع', niveau: 'B2',
      gruppen: ['Position 0', 'Position 1', 'Nebensatz'], items: [
      { s: '*aber*', a: 0, w: 'Position 0.' },
      { s: '*denn*', a: 0, w: 'Position 0.' },
      { s: '*sondern*', a: 0, w: 'Position 0.' },
      { s: '*deshalb*', a: 1, w: 'Adverb ← Position 1.' },
      { s: '*trotzdem*', a: 1, w: 'Adverb ← Position 1.' },
      { s: '*sonst*', a: 1, w: 'Adverb ← Position 1.' },
      { s: '*weil*', a: 2, w: 'Subjunktion ← Verb am Ende.' },
      { s: '*obwohl*', a: 2, w: 'Subjunktion ← Verb am Ende.' },
      { s: '*sodass*', a: 2, w: 'Subjunktion ← Verb am Ende.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الموجودة في المكان الخطأ', niveau: 'B2', items: [
      { s: 'Es regnet, deshalb wir bleiben heute zu Hause.', f: 3, k: 'bleiben wir', w: 'deshalb = Position 1 ← Verb vor dem Subjekt.' },
      { s: 'Ich lerne Deutsch, weil ich will in Berlin studieren.', f: 5, k: 'will ans Ende', w: 'weil ← Verb am Ende: … studieren will.' },
      { s: 'Ich gehe nicht mit, denn habe ich keine Zeit.', f: 5, k: 'ich habe', w: 'denn = Position 0 ← Subjekt, dann Verb.' },
      { s: 'Obwohl sie müde war, sie hat weitergearbeitet.', f: 4, k: 'hat sie', w: 'Nebensatz vorn ← Verb direkt nach dem Komma.' },
      { s: 'Er hat gesagt, dass er kommt morgen pünktlich.', f: 5, k: 'kommt ans Ende', w: 'dass ← Verb am Ende.' },
      { s: 'Ich war müde, trotzdem ich bin ins Kino gegangen.', f: 4, k: 'bin ich', w: 'trotzdem = Position 1.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Warum Deutsch?', ar: 'لماذا الألمانية؟', niveau: 'B2', stimme: 'w',
      saetze: [
        'Ich lerne seit einem Jahr Deutsch, **weil** ich in Deutschland als Ärztin arbeiten möchte.',
        'Die Grammatik ist manchmal schwer, **aber** sie macht mir Spaß.',
        'Ich arbeite tagsüber im Krankenhaus, **deshalb** lerne ich meistens abends.',
        '**Obwohl** ich oft müde bin, mache ich jeden Tag meine Hausaufgaben.',
        'Am Wochenende spreche ich mit einer Tandempartnerin, **denn** ich will besser sprechen.',
        'Ich hoffe, **dass** ich die Prüfung im Sommer bestehe.'
      ],
      fragen: [
        { s: 'Warum lernt die Frau Deutsch?', o: ['Sie möchte in Deutschland als Ärztin arbeiten.', 'Sie will in Deutschland Urlaub machen.', 'Ihr Mann ist Deutscher.'], a: 0, w: 'weil ich in Deutschland als Ärztin arbeiten möchte.' },
        { s: 'Wann lernt sie meistens?', o: ['abends', 'morgens', 'nur am Wochenende'], a: 0, w: 'deshalb lerne ich meistens abends.' },
        { s: 'Mit wem spricht sie am Wochenende?', o: ['mit einer Tandempartnerin', 'mit ihrem Lehrer', 'mit ihrer Mutter'], a: 0, w: 'mit einer Tandempartnerin.' },
        { s: 'Was hofft sie?', o: ['dass sie die Prüfung besteht', 'dass sie Urlaub bekommt', 'dass der Kurs ausfällt'], a: 0, w: 'dass ich die Prüfung im Sommer bestehe.' }
      ] },
    { id: 'h2', titel: 'Ein verpasster Termin', ar: 'موعد فات', niveau: 'B2', stimme: 'm',
      saetze: [
        'Gestern hatte ich einen Termin beim Jobcenter, **aber** ich bin zu spät gekommen.',
        'Die Straßenbahn ist ausgefallen, **deshalb** musste ich zu Fuß gehen.',
        '**Weil** ich mein Handy vergessen hatte, konnte ich nicht anrufen.',
        'Die Mitarbeiterin war freundlich, **trotzdem** musste ich einen neuen Termin machen.',
        'Nächstes Mal fahre ich früher los, **sonst** passiert das wieder.'
      ],
      fragen: [
        { s: 'Wo hatte der Mann einen Termin?', o: ['beim Jobcenter', 'beim Arzt', 'bei der Bank'], a: 0, w: 'beim Jobcenter.' },
        { s: 'Warum musste er zu Fuß gehen?', o: ['Die Straßenbahn ist ausgefallen.', 'Er hatte kein Geld.', 'Er wollte Sport machen.'], a: 0, w: 'Die Straßenbahn ist ausgefallen.' },
        { s: 'Warum konnte er nicht anrufen?', o: ['Er hatte sein Handy vergessen.', 'Das Telefon war kaputt.', 'Niemand war da.'], a: 0, w: 'Weil ich mein Handy vergessen hatte …' },
        { s: 'Was macht er nächstes Mal?', o: ['Er fährt früher los.', 'Er nimmt ein Taxi.', 'Er bleibt zu Hause.'], a: 0, w: 'Nächstes Mal fahre ich früher los.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich bin krank, deshalb ___ zu Hause.', o: ['bleibe ich', 'ich bleibe', 'ich bleiben'], a: 0, w: 'deshalb = Position 1.' },
    { typ: 'mc', s: 'Ich bleibe zu Hause, weil ich krank ___.', o: ['bin', 'ist', 'war ich'], a: 0, w: 'Nebensatz ← Verb am Ende.' },
    { typ: 'mc', s: 'Ich bleibe zu Hause, denn ___ krank.', o: ['ich bin', 'bin ich', 'ich krank bin'], a: 0, w: 'denn = Position 0.' },
    { typ: 'mc', s: 'Weil der Bus nicht kam, ___ zu spät.', o: ['kam ich', 'ich kam', 'ich zu spät kam'], a: 0, w: 'Nebensatz vorn ← Verb, Verb.' },
    { typ: 'mc', s: 'Welcher Konnektor steht auf Position 0?', o: ['sondern', 'trotzdem', 'obwohl'], a: 0, w: 'und, aber, oder, denn, sondern.' },
    { typ: 'mc', s: 'Welcher Konnektor leitet einen Nebensatz ein?', o: ['obwohl', 'deshalb', 'aber'], a: 0, w: 'obwohl ← Verb am Ende.' },
    { typ: 'mc', s: 'Es war kalt, trotzdem ___ schwimmen.', o: ['gingen wir', 'wir gingen', 'wir schwimmen gingen'], a: 0, w: 'trotzdem = Position 1.' },
    { typ: 'mc', s: 'Ich weiß, dass er gestern ___.', o: ['angerufen hat', 'hat angerufen', 'anrief hat'], a: 0, w: 'Hilfsverb ganz am Ende.' },
    { typ: 'mc', s: '…, weil ich lange ___.', o: ['habe warten müssen', 'warten müssen habe', 'müssen warten habe'], a: 0, w: 'Ersatzinfinitiv: habe vor den Infinitiven.' },
    { typ: 'mc', s: 'Beeil dich, sonst ___ den Zug.', o: ['verpasst du', 'du verpasst', 'du den Zug verpasst'], a: 0, w: 'sonst = Position 1.' },
    { typ: 'mc', s: 'Er wohnt nicht in Kairo, ___ in Alexandria.', o: ['sondern', 'aber', 'deshalb'], a: 0, w: 'nicht …, sondern …' },
    { typ: 'mc', s: 'Wenn du Fragen hast, ___ mich an.', o: ['ruf', 'du rufst', 'rufst du mich'], a: 0, w: 'Nebensatz vorn ← Imperativ direkt danach.' },
    { typ: 'luecke', s: 'Ich habe Hunger, deshalb ___ ich jetzt etwas. (essen)', a: ['esse'], w: 'Position 1 ← Verb danach.' },
    { typ: 'luecke', s: 'Sie lernt viel, weil sie die Prüfung bestehen ___. (wollen)', a: ['will'], w: 'Modalverb am Ende.' },
    { typ: 'luecke', s: 'Obwohl es spät ___, arbeitet er noch. (sein)', a: ['ist'], w: 'obwohl ← Verb am Ende.' },
    { typ: 'luecke', s: 'Wir nehmen ein Taxi, denn es ___ stark. (regnen)', a: ['regnet'], w: 'denn = Position 0.' },
    { typ: 'luecke', s: 'Weil ich verschlafen habe, ___ ich zu spät gekommen. (sein)', a: ['bin'], w: 'Nebensatz vorn ← Verb, Verb.' },
    { typ: 'luecke', s: 'Ich hoffe, dass du bald gesund ___. (werden)', a: ['wirst'], w: 'dass ← Verb am Ende.' },
    { typ: 'luecke', s: 'Es war teuer, trotzdem ___ wir das Hotel gebucht. (haben)', a: ['haben'], w: 'trotzdem = Position 1.' },
    { typ: 'luecke', s: 'Er sagt, dass er nicht hat kommen ___. (können)', a: ['können'], w: 'Ersatzinfinitiv.' }
  ]
};
