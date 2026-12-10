/* Grammatiktrainer – Modul Präpositionen mit Genitiv (B1, Einheit 77)
   wegen, trotz, während, statt, innerhalb, außerhalb · aufgrund, dank (B1/B2) · Dativ in der Umgangssprache */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['praep-genitiv'] = {
  id: 'praep-genitiv', titel: 'Präpositionen mit Genitiv', ar: 'حروف الجرّ مع Genitiv', niveau: 'B1',
  intro: 'بعض حروف الجرّ يأتي بعدها Genitiv، مثل wegen des Regens (بسبب المطر) و trotz der Kälte (رغم البرد). نستخدمها كثيرًا في الرسائل الرسميّة وفي الأخبار.',
  tabVerben: ['🔤', 'حروف الجرّ مع أمثلة'],
  tabPraep: ['🧩', 'Genitiv أم Dativ؟'],
  verbenTitel: 'Präpositionen mit Genitiv',
  verbenAr: 'حروف الجرّ التي يأتي بعدها Genitiv',
  verbenText: 'في العمود الثالث المعنى أو الاستخدام. انتبه إلى نهاية الأداة والاسم في Genitiv.',
  verbenSuche: 'Präposition suchen … · ابحث عن حرف جرّ',
  praepTitel: 'Genitiv oder Dativ?',
  praepAr: 'في الكلام اليومي نسمع أحيانًا Dativ',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى حروف الجرّ مع Genitiv المكتوبة بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Präposition + Genitiv', ar: 'حرف الجرّ + Genitiv', svg: 'praep-gen',
      text: 'بعد wegen و trotz و während و statt و innerhalb و außerhalb يأتي Genitiv. في المذكّر والمحايد: des + الاسم ‎-s أو ‎-es. في المؤنّث والجمع: der.',
      bsp: [['**Wegen des** Regen**s** bleiben wir zu Hause.', 'بسبب المطر نبقى في البيت.'],
            ['**Trotz der** Kälte gehen die Kinder raus.', 'رغم البرد يخرج الأطفال.'],
            ['**Während des** Unterricht**s** ist das Handy aus.', 'أثناء الدرس يكون الهاتف مغلقًا.']] },
    { titel: 'Die Formen im Genitiv', ar: 'أشكال Genitiv', svg: '',
      text: 'مذكّر ومحايد: des / eines + ‎-s. مؤنّث: der / einer. جمع: der. الصفة بعد الأداة تأخذ ‎-en.',
      bsp: [['wegen **des** schlecht**en** Wetter**s**', 'بسبب الطقس السيّئ'],
            ['trotz **einer** lang**en** Pause', 'رغم استراحة طويلة'],
            ['während **der** Ferien', 'أثناء العطلة']] },
    { titel: 'Zeit und Ort: innerhalb, außerhalb', ar: 'الزمان والمكان', svg: '',
      text: 'innerhalb بمعنى خلال أو داخل، و außerhalb بمعنى خارج.',
      bsp: [['Bitte zahlen Sie **innerhalb einer** Woche.', 'من فضلك ادفع خلال أسبوع.'],
            ['Wir wohnen **außerhalb der** Stadt.', 'نسكن خارج المدينة.']] },
    { titel: 'statt / anstatt', ar: 'بدلًا من', svg: '',
      text: 'statt و anstatt بنفس المعنى، ويأتي بعدهما Genitiv.',
      bsp: [['**Statt eines** Autos kaufe ich ein Fahrrad.', 'بدلًا من سيّارة أشتري درّاجة.'],
            ['**Anstatt des** Kaffee**s** trinke ich Tee.', 'بدلًا من القهوة أشرب الشاي.']] },
    { titel: 'aufgrund und dank', ar: 'بسبب وبفضل', svg: '',
      text: 'aufgrund مثل wegen، ونجده في اللغة الرسميّة. dank تعني بفضل، وتأتي مع نتيجة إيجابيّة.',
      bsp: [['**Aufgrund einer** Baustelle fährt der Bus heute nicht.', 'بسبب أعمال بناء لا يعمل الباص اليوم.'],
            ['**Dank der** Hilfe meiner Nachbarin habe ich eine Wohnung gefunden.', 'بفضل مساعدة جارتي وجدت شقّة.']] },
    { titel: 'Umgangssprache: Dativ', ar: 'في الكلام اليومي: Dativ', svg: '',
      text: 'في الكلام اليومي يقول كثير من الألمان wegen dem Regen. هذا مقبول في الحديث. أمّا في الكتابة وفي الامتحان فاستخدم Genitiv.',
      bsp: [['gesprochen: **wegen dem** Regen', 'في الكلام: بسبب المطر'],
            ['geschrieben: **wegen des** Regens', 'في الكتابة: بسبب المطر']] }
  ],

  tabellen: [
    { titel: 'Artikel im Genitiv', ar: 'الأدوات في Genitiv',
      kopf: ['', 'maskulin', 'neutral', 'feminin', 'Plural'],
      zeilen: [['bestimmt', '**des** Termins', '**des** Wetters', '**der** Pause', '**der** Ferien'], ['unbestimmt', '**eines** Termins', '**eines** Problems', '**einer** Pause', '– Ferien'], ['mit Adjektiv', 'des lang**en** Tages', 'des kalt**en** Wetters', 'der kurz**en** Pause', 'der neu**en** Regeln']] },
    { titel: 'Die wichtigsten Präpositionen', ar: 'أهمّ حروف الجرّ',
      kopf: ['Präposition', 'Bedeutung', 'Beispiel'],
      zeilen: [['**wegen**', 'Grund', 'wegen der Arbeit'], ['**trotz**', 'Gegengrund', 'trotz des Regens'], ['**während**', 'Zeit', 'während der Pause'], ['**statt**', 'Alternative', 'statt eines Briefes'], ['**innerhalb**', 'Zeit / Ort', 'innerhalb eines Monats'], ['**außerhalb**', 'Ort', 'außerhalb der Stadt']] }
  ],

  // [Präposition, Arabisch, Gebrauch, Beispiel, Beispiel AR]
  verben: {
    a1: [],
    a2: [
      ['wegen', 'بسبب', 'Grund', '**Wegen des** Staus komme ich zu spät.', 'بسبب الزحام أتأخّر.'],
      ['während', 'أثناء', 'Zeit', '**Während der** Arbeit trinke ich viel Wasser.', 'أثناء العمل أشرب ماء كثيرًا.']
    ],
    b1: [
      ['trotz', 'رغم', 'Gegengrund', '**Trotz des** Fiebers ist er zur Arbeit gegangen.', 'رغم الحمّى ذهب إلى العمل.'],
      ['statt / anstatt', 'بدلًا من', 'Alternative', '**Statt eines** Geschenks gebe ich Geld.', 'بدلًا من هديّة أعطي مالًا.'],
      ['innerhalb', 'خلال / داخل', 'Zeit / Ort', 'Sie bekommen die Antwort **innerhalb einer** Woche.', 'ستحصل على الرد خلال أسبوع.'],
      ['außerhalb', 'خارج', 'Ort / Zeit', '**Außerhalb der** Öffnungszeiten ist das Büro geschlossen.', 'خارج ساعات العمل يكون المكتب مغلقًا.'],
      ['aufgrund', 'بسبب (رسمي)', 'Grund, formell', '**Aufgrund einer** Störung fällt der Zug aus.', 'بسبب عطل يُلغى القطار.'],
      ['dank', 'بفضل', 'positiver Grund', '**Dank des** Kurses habe ich die Prüfung bestanden.', 'بفضل الدورة نجحت في الامتحان.'],
      ['wegen + Pronomen', 'بسببي / بسببك', 'meinetwegen …', 'Du musst **meinetwegen** nicht warten.', 'لا داعي أن تنتظر بسببي.'],
      ['trotzdem', 'مع ذلك', 'Adverb, kein Genitiv', 'Es regnet. **Trotzdem** gehen wir spazieren.', 'إنّها تمطر، ومع ذلك نتمشّى.']
    ]
  },

  // [Wort, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['wegen + Genitiv', 'بسبب', 'wegen **des** Regens', 'بسبب المطر', '✍️', 'schriftlich'],
    ['wegen + Dativ', 'بسبب', 'wegen **dem** Regen', 'بسبب المطر', '🗣️', 'gesprochen'],
    ['trotz + Genitiv', 'رغم', 'trotz **des** Verbots', 'رغم المنع', '✍️', 'schriftlich'],
    ['trotz + Dativ', 'رغم', 'trotz **dem** Verbot', 'رغم المنع', '🗣️', 'gesprochen'],
    ['dank + Genitiv', 'بفضل', 'dank **seiner** Hilfe', 'بفضل مساعدته', '👍', 'auch Dativ möglich'],
    ['Plural ohne Artikel', 'جمع بلا أداة', 'wegen **Bauarbeiten**', 'بسبب أعمال بناء', 'ℹ️', 'oft ohne Endung sichtbar']
  ],
  praepHinweis: 'في الامتحان وفي الرسائل اكتب دائمًا Genitiv: wegen des Termins، trotz der Kälte.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Wähle den Artikel', ar: 'اختر الأداة الصحيحة', niveau: 'B1', items: [
      { s: 'Wegen ___ Regens fällt das Fest aus.', o: ['des', 'dem', 'den'], a: 0, w: 'der Regen ← des Regens.' },
      { s: 'Trotz ___ Kälte spielen die Kinder draußen.', o: ['der', 'die', 'des'], a: 0, w: 'die Kälte ← der Kälte.' },
      { s: 'Während ___ Unterrichts ist Handyverbot.', o: ['des', 'der', 'dem'], a: 0, w: 'der Unterricht ← des Unterrichts.' },
      { s: 'Statt ___ Briefes schreibe ich eine E-Mail.', o: ['eines', 'einer', 'einem'], a: 0, w: 'der Brief ← eines Briefes.' },
      { s: 'Bitte antworten Sie innerhalb ___ Woche.', o: ['einer', 'eines', 'eine'], a: 0, w: 'die Woche ← einer Woche.' },
      { s: 'Wir wohnen außerhalb ___ Stadt.', o: ['der', 'des', 'die'], a: 0, w: 'die Stadt ← der Stadt.' },
      { s: 'Während ___ Ferien fahren wir nach Ägypten.', o: ['der', 'den', 'des'], a: 0, w: 'Plural ← der Ferien.' },
      { s: 'Aufgrund ___ Streiks fahren heute keine Busse.', o: ['eines', 'einem', 'einen'], a: 0, w: 'der Streik ← eines Streiks.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze die Präposition', ar: 'أكمل بحرف الجرّ المناسب', niveau: 'B1', items: [
      { s: '___ des Staus bin ich zu spät gekommen. (Grund)', a: ['Wegen', 'Aufgrund'], w: 'Grund ← wegen.' },
      { s: '___ des schlechten Wetters sind wir spazieren gegangen. (Gegengrund)', a: ['Trotz'], w: 'Gegengrund ← trotz.' },
      { s: '___ der Pause trinke ich einen Kaffee. (Zeit)', a: ['Während'], w: 'Zeit ← während.' },
      { s: '___ eines Taxis nehmen wir den Bus. (Alternative)', a: ['Statt', 'Anstatt'], w: 'Alternative ← statt.' },
      { s: 'Das Krankenhaus liegt ___ der Stadt. (nicht in der Stadt)', a: ['außerhalb'], w: 'außerhalb.' },
      { s: '___ der Hilfe meines Lehrers habe ich die Prüfung bestanden. (positiv)', a: ['Dank'], w: 'positiver Grund ← dank.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'Grund, Gegengrund oder Zeit?', ar: 'صنّف: سبب، رغم، أم زمن؟', niveau: 'B1',
      gruppen: ['Grund', 'Gegengrund', 'Zeit'], items: [
      { s: '*Wegen* der Krankheit', a: 0, w: 'wegen = Grund.' },
      { s: '*Aufgrund* eines Fehlers', a: 0, w: 'aufgrund = Grund.' },
      { s: '*Dank* deiner Hilfe', a: 0, w: 'dank = positiver Grund.' },
      { s: '*Trotz* des Regens', a: 1, w: 'trotz = Gegengrund.' },
      { s: '*Trotz* der Müdigkeit', a: 1, w: 'trotz = Gegengrund.' },
      { s: '*Während* des Essens', a: 2, w: 'während = Zeit.' },
      { s: '*Innerhalb* eines Monats', a: 2, w: 'innerhalb = Zeit.' },
      { s: '*Während* der Reise', a: 2, w: 'während = Zeit.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde Sätze mit Genitiv', ar: 'رتّب الكلمات', niveau: 'B1', items: [
      { w: ['Wegen', 'des', 'Termins', 'komme', 'ich', 'später'], p: '.', alt: [], ar: 'بسبب الموعد سآتي متأخّرًا.', g: 'Präposition + Genitiv auf Position 1, dann das Verb.' },
      { w: ['Trotz', 'der', 'Kälte', 'gehen', 'wir', 'spazieren'], p: '.', alt: [], ar: 'رغم البرد نتمشّى.', g: 'trotz + Genitiv.' },
      { w: ['Während', 'des', 'Films', 'hat', 'mein', 'Handy', 'geklingelt'], p: '.', alt: [], ar: 'أثناء الفيلم رنّ هاتفي.', g: 'während + Genitiv.' },
      { w: ['Sie', 'müssen', 'die', 'Rechnung', 'innerhalb', 'einer', 'Woche', 'bezahlen'], p: '.', alt: [], ar: 'يجب أن تدفع الفاتورة خلال أسبوع.', g: 'innerhalb + Genitiv.' },
      { w: ['Statt', 'eines', 'Kuchens', 'bringe', 'ich', 'Obst', 'mit'], p: '.', alt: [], ar: 'بدلًا من كعكة أحضر فاكهة.', g: 'statt + Genitiv.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Wegen den Regen bleiben wir heute zu Hause.', f: 1, k: 'des', w: 'wegen + Genitiv: des Regens.' },
      { s: 'Trotz des Regen sind wir spazieren gegangen.', f: 2, k: 'Regens', w: 'maskulin ← Genitiv mit -s.' },
      { s: 'Während die Pause rauche ich nicht mehr.', f: 1, k: 'der', w: 'während + Genitiv: der Pause.' },
      { s: 'Statt einem Brief schreibe ich eine E-Mail.', f: 1, k: 'eines', w: 'statt + Genitiv: eines Briefes.' },
      { s: 'Bitte zahlen Sie innerhalb eines Woche.', f: 4, k: 'einer', w: 'die Woche ← einer Woche.' },
      { s: 'Wegen des schlechte Wetters fällt das Fest aus.', f: 2, k: 'schlechten', w: 'Adjektiv im Genitiv ← -en.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Durchsage am Bahnhof', ar: 'إعلان في محطّة القطار', niveau: 'B1', stimme: 'w',
      saetze: [
        'Sehr geehrte Fahrgäste, **aufgrund einer** Störung hat der ICE nach Berlin heute dreißig Minuten Verspätung.',
        '**Wegen der** Bauarbeiten fährt der Zug heute von Gleis sieben ab.',
        '**Während der** Fahrt bitten wir Sie, Ihr Gepäck nicht im Gang abzustellen.',
        '**Statt des** Regionalzugs nach Celle fährt ein Bus vor dem Bahnhof.',
        '**Innerhalb der** nächsten Stunde fahren zwei weitere Busse.',
        '**Trotz der** Verspätung erreichen Sie Ihren Anschlusszug in Berlin.',
        'Wir bitten um Ihr Verständnis.'
      ],
      fragen: [
        { s: 'Warum hat der ICE Verspätung?', o: ['wegen einer Störung', 'wegen des Wetters', 'wegen eines Streiks'], a: 0, w: 'aufgrund einer Störung.' },
        { s: 'Von welchem Gleis fährt der Zug heute?', o: ['Gleis sieben', 'Gleis drei', 'Gleis zehn'], a: 0, w: 'Gleis sieben.' },
        { s: 'Was fährt statt des Regionalzugs nach Celle?', o: ['ein Bus', 'ein Taxi', 'ein ICE'], a: 0, w: 'Statt des Regionalzugs … ein Bus.' },
        { s: 'Erreichen die Fahrgäste ihren Anschlusszug?', o: ['Ja, trotz der Verspätung.', 'Nein.', 'Nur mit dem Bus.'], a: 0, w: 'Trotz der Verspätung erreichen Sie …' }
      ] },
    { id: 'h2', titel: 'Eine Nachricht an die Lehrerin', ar: 'رسالة إلى المعلّمة', niveau: 'B1', stimme: 'm',
      saetze: [
        'Liebe Frau Schulz, leider kann ich **wegen einer** Erkältung morgen nicht zum Kurs kommen.',
        '**Trotz des** Fiebers habe ich heute die Hausaufgaben gemacht.',
        'Ich schicke sie Ihnen **statt eines** Briefes per E-Mail.',
        '**Während der** Krankheit lerne ich zu Hause mit dem Buch.',
        '**Dank Ihrer** Hilfe verstehe ich die Grammatik jetzt viel besser.',
        'Ich bringe die Krankmeldung **innerhalb einer** Woche mit.',
        'Viele Grüße, Ahmed'
      ],
      fragen: [
        { s: 'Warum kommt Ahmed morgen nicht?', o: ['wegen einer Erkältung', 'wegen der Arbeit', 'wegen eines Termins'], a: 0, w: 'wegen einer Erkältung.' },
        { s: 'Was hat er trotz des Fiebers gemacht?', o: ['die Hausaufgaben', 'einen Ausflug', 'Sport'], a: 0, w: 'Trotz des Fiebers … Hausaufgaben.' },
        { s: 'Wie schickt er die Hausaufgaben?', o: ['per E-Mail', 'per Post', 'mit einem Freund'], a: 0, w: 'statt eines Briefes per E-Mail.' },
        { s: 'Wann bringt er die Krankmeldung?', o: ['innerhalb einer Woche', 'morgen', 'in einem Monat'], a: 0, w: 'innerhalb einer Woche.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Wegen ___ Arbeit habe ich keine Zeit.', o: ['der', 'die', 'dem'], a: 0, w: 'die Arbeit ← der Arbeit.' },
    { typ: 'mc', s: 'Trotz ___ Regens fahren wir los.', o: ['des', 'dem', 'der'], a: 0, w: 'der Regen ← des Regens.' },
    { typ: 'mc', s: 'Während ___ Essens spricht man nicht mit vollem Mund.', o: ['des', 'dem', 'das'], a: 0, w: 'das Essen ← des Essens.' },
    { typ: 'mc', s: 'Statt ___ Kaffees trinke ich Tee.', o: ['eines', 'einem', 'einen'], a: 0, w: 'der Kaffee ← eines Kaffees.' },
    { typ: 'mc', s: 'Wir wohnen ___ der Stadt, auf dem Land.', o: ['außerhalb', 'innerhalb', 'während'], a: 0, w: 'auf dem Land ← außerhalb.' },
    { typ: 'mc', s: 'Sie bekommen das Geld ___ eines Monats.', o: ['innerhalb', 'außerhalb', 'trotz'], a: 0, w: 'Zeit ← innerhalb.' },
    { typ: 'mc', s: '___ einer Störung fällt die Bahn aus.', o: ['Aufgrund', 'Trotz', 'Statt'], a: 0, w: 'Grund ← aufgrund.' },
    { typ: 'mc', s: '___ seiner Hilfe habe ich es geschafft.', o: ['Dank', 'Trotz', 'Statt'], a: 0, w: 'positiv ← dank.' },
    { typ: 'mc', s: 'Was ist richtig im Brief?', o: ['wegen des Termins', 'wegen dem Termin', 'wegen den Termin'], a: 0, w: 'schriftlich ← Genitiv.' },
    { typ: 'mc', s: 'Trotz ___ Wetters war es ein schöner Tag.', o: ['des schlechten', 'des schlechte', 'dem schlechten'], a: 0, w: 'Genitiv: des schlechten Wetters.' },
    { typ: 'mc', s: 'Während ___ Ferien besuchen wir die Oma.', o: ['der', 'den', 'die'], a: 0, w: 'Plural ← der.' },
    { typ: 'mc', s: 'Es regnet. ___ gehen wir raus.', o: ['Trotzdem', 'Trotz', 'Wegen'], a: 0, w: 'Adverb ← trotzdem.' },
    { typ: 'luecke', s: 'Wegen ___ Staus kam ich zu spät.', a: ['des'], w: 'der Stau ← des Staus.' },
    { typ: 'luecke', s: 'Trotz ___ Kälte gehe ich joggen.', a: ['der'], w: 'die Kälte ← der Kälte.' },
    { typ: 'luecke', s: 'Bitte melden Sie sich innerhalb ___ Woche.', a: ['einer'], w: 'die Woche ← einer Woche.' },
    { typ: 'luecke', s: '___ der Pause esse ich ein Brot. (Zeit)', a: ['Während'], w: 'während.' },
    { typ: 'luecke', s: 'Statt ___ Autos kaufe ich ein Fahrrad.', a: ['eines'], w: 'das Auto ← eines Autos.' },
    { typ: 'luecke', s: 'Trotz des Regen___ sind wir gelaufen.', a: ['s'], w: 'des Regens.' },
    { typ: 'luecke', s: 'Wir wohnen ___ der Stadt, im Zentrum.', a: ['innerhalb'], w: 'im Zentrum ← innerhalb.' },
    { typ: 'luecke', s: '___ der Hilfe meiner Freunde habe ich eine Wohnung gefunden. (positiv)', a: ['Dank'], w: 'dank.' }
  ]
};
