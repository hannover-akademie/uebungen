/* Grammatiktrainer – Modul Konsekutive Sätze (B2)
   sodass / so … dass / solch- … dass; also, folglich, infolgedessen; zu … als dass (Konj. II); infolge + Gen. */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-konsekutiv'] = {
  id: 'b2-konsekutiv', titel: 'Konsekutive Sätze', ar: 'جمل النتيجة', niveau: 'B2',
  intro: 'جمل النتيجة تقول: ماذا نتج عن شيء؟ الروابط: sodass، so … dass، solch- … dass، ومعها الفعل في آخر الجملة. وأيضًا also، folglich، infolgedessen مع الفعل بعدها مباشرة. zu … als dass معناه: أكثر من اللازم، لذلك لا يحدث الشيء.',
  tabVerben: ['➡️', 'الروابط'],
  tabPraep: ['🔁', 'أشكال أخرى'],
  verbenTitel: 'Konsekutive Konnektoren',
  verbenAr: 'روابط النتيجة',
  verbenText: 'العمود الثالث: نوع الرابط ومكان الفعل.',
  verbenSuche: 'Konnektor suchen … · ابحث عن رابط',
  praepTitel: 'Folge ausdrücken',
  praepAr: 'التعبير عن النتيجة',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى روابط النتيجة. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'sodass', ar: 'sodass = بحيث', svg: 'nebensatz',
      text: 'sodass (أو so dass) يبدأ جملة فرعية، والفعل في آخرها. الجملة تأتي دائمًا بعد الجملة الرئيسية.',
      bsp: [['Es hat stark geregnet, **sodass** die Straßen nass waren.', 'أمطرت بشدّة بحيث كانت الشوارع مبلّلة.'],
            ['Der Bus hatte Verspätung, **sodass** ich zu spät kam.', 'تأخّرت الحافلة بحيث وصلت متأخّرًا.']] },
    { titel: 'so … dass', ar: 'so … dass = لدرجة أنّ', svg: '',
      text: 'so + صفة في الجملة الرئيسية، ثمّ dass. هنا نركّز على الدرجة: كم كان الشيء قويًّا؟',
      bsp: [['Ich war **so** müde, **dass** ich sofort eingeschlafen bin.', 'كنت متعبًا لدرجة أنّني نمت فورًا.'],
            ['Er spricht **so** schnell, **dass** ich ihn nicht verstehe.', 'يتكلّم بسرعة لدرجة أنّني لا أفهمه.']] },
    { titel: 'solch- … dass', ar: 'solch- … dass', svg: '',
      text: 'مع الاسم نستخدم solch- (بنهاية الصفة) أو so ein-.',
      bsp: [['Es war **solch ein** Lärm / **so ein** Lärm, **dass** niemand schlafen konnte.', 'كانت هناك ضوضاء لدرجة أنّ أحدًا لم يستطع النوم.'],
            ['Sie hatte **solche** Angst, **dass** sie zitterte.', 'كانت خائفة لدرجة أنّها ارتجفت.']] },
    { titel: 'also, folglich, infolgedessen', ar: 'also وfolglich وinfolgedessen', svg: '',
      text: 'هذه الكلمات في المكان الأوّل، والفعل بعدها مباشرة. folglich وinfolgedessen رسميّة.',
      bsp: [['Das Geschäft ist geschlossen, **also** kaufen wir morgen ein.', 'المحلّ مغلق، إذن نتسوّق غدًا.'],
            ['Die Preise sind gestiegen. **Folglich** kaufen die Leute weniger.', 'ارتفعت الأسعار، وبالتالي يشتري الناس أقلّ.']] },
    { titel: 'zu … als dass', ar: 'zu … als dass = أكثر من أن', svg: '',
      text: 'zu + صفة … als dass + Konjunktiv II: النتيجة لا تحدث. المعنى سلبيّ دون nicht.',
      bsp: [['Der Koffer ist **zu** schwer, **als dass** ich ihn tragen **könnte**.', 'الحقيبة أثقل من أن أحملها.'],
            ['Es ist **zu** kalt, **als dass** wir schwimmen **könnten**.', 'الجوّ أبرد من أن نسبح.']] }
  ],

  tabellen: [
    { titel: 'Konsekutive Konnektoren', ar: 'روابط النتيجة',
      kopf: ['Konnektor', 'Typ', 'Verb'],
      zeilen: [['sodass', 'Nebensatz', 'am Ende'], ['so + Adjektiv … dass', 'Nebensatz', 'am Ende'], ['solch- / so ein- … dass', 'Nebensatz', 'am Ende'], ['also, folglich, infolgedessen', 'Adverb (Position 1)', 'direkt danach'], ['zu + Adjektiv … als dass', 'Nebensatz + Konj. II', 'am Ende'], ['infolge + Gen.', 'Präposition', 'kein Verb']] },
    { titel: 'Kausal ↔ konsekutiv', ar: 'سبب ↔ نتيجة',
      kopf: ['kausal (Grund)', 'konsekutiv (Folge)'],
      zeilen: [['Weil es regnete, blieben wir zu Hause.', 'Es regnete, sodass wir zu Hause blieben.'], ['Ich kam zu spät, weil der Bus Verspätung hatte.', 'Der Bus hatte Verspätung, sodass ich zu spät kam.'], ['Da ich krank war, konnte ich nicht kommen.', 'Ich war krank, folglich konnte ich nicht kommen.']] }
  ],

  // [Konnektor, Arabisch, Typ, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['deshalb', 'لذلك', 'Position 1', 'Ich habe Hunger, **deshalb** koche ich.', 'أنا جائع، لذلك أطبخ.'],
      ['also', 'إذن', 'Position 1', 'Du bist müde, **also** geh ins Bett!', 'أنت متعب، إذن اذهب إلى السرير!'],
      ['sodass', 'بحيث', 'Nebensatz', 'Er hat viel gelernt, **sodass** er die Prüfung bestanden hat.', 'درس كثيرًا بحيث نجح في الامتحان.'],
      ['so … dass', 'لدرجة أنّ', 'Nebensatz', 'Das Essen war **so** scharf, **dass** ich Wasser trinken musste.', 'كان الأكل حارًّا لدرجة أنّني اضطررت إلى شرب الماء.'],
      ['deswegen', 'لهذا', 'Position 1', 'Es ist spät, **deswegen** fahren wir mit dem Taxi.', 'الوقت متأخّر، لهذا نركب التاكسي.'],
      ['darum', 'لذلك', 'Position 1', 'Sie ist krank, **darum** bleibt sie zu Hause.', 'هي مريضة، لذلك تبقى في البيت.']
    ],
    b2: [
      ['folglich', 'وبالتالي', 'Position 1 (formell)', 'Er hat nicht bezahlt, **folglich** bekommt er eine Mahnung.', 'لم يدفع، وبالتالي يتلقّى إنذارًا.'],
      ['infolgedessen', 'ونتيجةً لذلك', 'Position 1 (formell)', 'Es gab einen Unfall. **Infolgedessen** war die Autobahn gesperrt.', 'وقع حادث، ونتيجةً لذلك أُغلق الطريق السريع.'],
      ['solch- … dass', 'لدرجة أنّ', 'mit Nomen', 'Er hatte **solchen** Hunger, **dass** er zwei Teller aß.', 'كان جائعًا لدرجة أنّه أكل طبقين.'],
      ['so ein- … dass', 'لدرجة أنّ', 'mit Nomen (Alltag)', 'Das war **so ein** schöner Tag, **dass** ich ihn nie vergesse.', 'كان يومًا جميلًا لدرجة أنّني لن أنساه.'],
      ['zu … als dass', 'أكثر من أن', 'mit Konj. II', 'Die Zeit ist **zu** kurz, **als dass** wir alles **schaffen könnten**.', 'الوقت أقصر من أن ننجز كلّ شيء.'],
      ['infolge + Gen.', 'نتيجةً لـ', 'Präposition', '**Infolge** des Sturms fiel der Strom aus.', 'نتيجةً للعاصفة انقطعت الكهرباء.'],
      ['dermaßen … dass', 'إلى حدّ أنّ', 'verstärkt', 'Es war **dermaßen** laut, **dass** ich nichts hörte.', 'كان الصوت عاليًا إلى حدّ أنّني لم أسمع شيئًا.'],
      ['somit', 'وبذلك', 'Position 1 (formell)', 'Alle Dokumente sind da, **somit** ist der Antrag vollständig.', 'كلّ الوثائق موجودة، وبذلك يكون الطلب كاملًا.']
    ]
  },

  // [Form, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['sodass', 'بحيث', '…, sodass wir zu spät kamen', '… بحيث وصلنا متأخّرين', '🔗', 'Nebensatz, nach dem Hauptsatz'],
    ['so + Adj. … dass', 'لدرجة', 'so laut, dass …', 'عاليًا لدرجة أنّ …', '📢', 'Betonung auf dem Grad'],
    ['solch- + Nomen … dass', 'لدرجة', 'solche Angst, dass …', 'خوفًا لدرجة أنّ …', '😱', 'mit Nomen'],
    ['folglich / also', 'إذن / وبالتالي', 'Folglich bleiben wir.', 'وبالتالي نبقى.', '➡️', 'Position 1 + Verb'],
    ['zu … als dass', 'أكثر من أن', 'zu teuer, als dass ich es kaufen könnte', 'أغلى من أن أشتريه', '🚫', 'Konjunktiv II, Bedeutung negativ'],
    ['infolge + Gen.', 'نتيجةً لـ', 'infolge des Regens', 'نتيجةً للمطر', '🌧️', 'Nominalstil']
  ],
  praepHinweis: 'قارن: Er ist so krank, dass er nicht arbeiten kann. = Er ist zu krank, als dass er arbeiten könnte. (الجملة الثانية بلا nicht).',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welcher Konnektor?', ar: 'أيّ رابط؟', niveau: 'B2', items: [
      { s: 'Es schneite stark, ___ die Schulen geschlossen blieben.', o: ['sodass', 'weil', 'obwohl'], a: 0, w: 'Folge ← sodass.' },
      { s: 'Die Musik war ___ laut, dass ich nicht schlafen konnte.', o: ['so', 'zu', 'sehr'], a: 0, w: 'so … dass.' },
      { s: 'Der Tee ist ___ heiß, als dass ich ihn trinken könnte.', o: ['zu', 'so', 'sehr'], a: 0, w: 'zu … als dass.' },
      { s: 'Er hatte ___ Kopfschmerzen, dass er zum Arzt ging.', o: ['solche', 'so', 'zu'], a: 0, w: 'mit Nomen ← solche.' },
      { s: 'Der Laden ist zu. ___ müssen wir morgen wiederkommen.', o: ['Also', 'Obwohl', 'Sodass'], a: 0, w: 'Position 1 ← also.' },
      { s: '___ des Sturms fielen viele Bäume um.', o: ['Infolge', 'Sodass', 'Folglich'], a: 0, w: 'Präposition + Gen.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Wo steht das Verb?', ar: 'أين الفعل؟', niveau: 'B2', items: [
      { s: 'Ich habe verschlafen, sodass ich ___', o: ['den Bus verpasst habe.', 'habe den Bus verpasst.', 'den Bus habe verpasst.'], a: 0, w: 'Verb am Ende.' },
      { s: 'Ich habe verschlafen, folglich ___', o: ['habe ich den Bus verpasst.', 'ich habe den Bus verpasst.', 'ich den Bus verpasst habe.'], a: 0, w: 'Position 1 + Verb.' },
      { s: 'Sie war so glücklich, dass sie ___', o: ['weinte.', 'weinte sie.', 'sie weinte.'], a: 0, w: 'Verb am Ende.' },
      { s: 'Das Buch ist zu schwer, als dass ich es ___', o: ['verstehen könnte.', 'könnte verstehen.', 'verstehen kann nicht.'], a: 0, w: 'Konj. II am Ende.' },
      { s: 'Alle sind da, also ___', o: ['können wir anfangen.', 'wir können anfangen.', 'wir anfangen können.'], a: 0, w: 'also + Verb.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze', ar: 'أكمل', niveau: 'B2', items: [
      { s: 'Es war ___ kalt, dass der See gefroren war.', a: ['so'], w: 'so … dass.' },
      { s: 'Die Wohnung ist zu teuer, ___ dass wir sie mieten könnten.', a: ['als'], w: 'zu … als dass.' },
      { s: 'Der Zug fiel aus, ___ ich ein Taxi nehmen musste. (ein Wort)', a: ['sodass'], w: 'sodass.' },
      { s: 'Er ist zu jung, als dass er allein reisen ___. (dürfen, Konj. II)', a: ['dürfte'], w: 'dürfte.' },
      { s: 'Es gab ___ einen Stau, dass wir drei Stunden brauchten. (so/solch)', a: ['so'], w: 'so einen.' },
      { s: 'Sie hat ___ Durst, dass sie eine ganze Flasche trinkt.', a: ['solchen'], w: 'solchen Durst.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Er', 'war', 'so', 'müde,', 'dass', 'er', 'sofort', 'einschlief'], p: '.', alt: [], ar: 'كان متعبًا لدرجة أنّه نام فورًا.', g: 'so … dass.' },
      { w: ['Es', 'regnete,', 'sodass', 'das', 'Spiel', 'ausfiel'], p: '.', alt: [], ar: 'أمطرت بحيث أُلغيت المباراة.', g: 'sodass.' },
      { w: ['Der', 'Film', 'ist', 'zu', 'lang,', 'als', 'dass', 'Kinder', 'ihn', 'sehen', 'könnten'], p: '.', alt: [], ar: 'الفيلم أطول من أن يشاهده الأطفال.', g: 'zu … als dass.' },
      { w: ['Infolge', 'des', 'Unfalls', 'war', 'die', 'Straße', 'gesperrt'], p: '.', alt: [], ar: 'نتيجةً للحادث كان الشارع مغلقًا.', g: 'infolge + Genitiv.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Es war sehr heiß, dass wir nicht schlafen konnten.', f: 2, k: 'so', w: 'so … dass, nicht sehr.' },
      { s: 'Es regnete stark, dass das Spiel ausfiel.', f: 3, k: 'sodass', w: 'Folge ohne so vor dem Adjektiv ← sodass.' },
      { s: 'Der Koffer ist so schwer, als dass ich ihn tragen könnte.', f: 3, k: 'zu', w: 'zu … als dass.' },
      { s: 'Er war so krank, sodass er nicht arbeiten konnte.', f: 4, k: 'dass', w: 'so … dass (nicht sodass).' },
      { s: 'Er hatte so Angst, dass er nicht schlafen konnte.', f: 2, k: 'solche', w: 'mit Nomen ← solche Angst.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Der Sturm', ar: 'العاصفة', niveau: 'B2', stimme: 'm',
      saetze: [
        'Letzte Nacht war der Wind **so** stark, **dass** viele Bäume umfielen.',
        '**Infolge** des Sturms fiel in vielen Häusern der Strom aus.',
        'Einige Straßen waren blockiert, **sodass** die Busse nicht fahren konnten.',
        'Die Schulen blieben geschlossen. **Folglich** konnten die Kinder zu Hause bleiben.',
        'Das Wetter ist heute immer noch **zu** schlecht, **als dass** man draußen arbeiten könnte.'
      ],
      fragen: [
        { s: 'Was passierte wegen des Windes?', o: ['Viele Bäume fielen um.', 'Ein Haus brannte.', 'Der Fluss trat über die Ufer.'], a: 0, w: 'Bäume fielen um.' },
        { s: 'Was fiel in vielen Häusern aus?', o: ['der Strom', 'das Wasser', 'das Internet'], a: 0, w: 'Strom.' },
        { s: 'Warum konnten die Busse nicht fahren?', o: ['Die Straßen waren blockiert.', 'Die Fahrer streikten.', 'Es gab kein Benzin.'], a: 0, w: 'blockiert.' },
        { s: 'Kann man heute draußen arbeiten?', o: ['Nein, das Wetter ist zu schlecht.', 'Ja, die Sonne scheint.', 'Ja, aber nur am Nachmittag.'], a: 0, w: 'zu schlecht.' }
      ] },
    { id: 'h2', titel: 'Die Prüfung', ar: 'الامتحان', niveau: 'B2', stimme: 'w',
      saetze: [
        'Ich hatte **solche** Angst vor der Prüfung, **dass** ich nachts nicht schlafen konnte.',
        'Am Morgen war ich **so** nervös, **dass** ich nichts essen konnte.',
        'Aber die Aufgaben waren leichter als gedacht, **sodass** ich früh fertig war.',
        'Ich habe alle Fragen beantwortet, **also** bin ich optimistisch.',
        'Das Ergebnis kommt in zwei Wochen, **somit** muss ich noch etwas warten.'
      ],
      fragen: [
        { s: 'Warum konnte die Frau nachts nicht schlafen?', o: ['Sie hatte Angst vor der Prüfung.', 'Es war zu laut.', 'Sie war krank.'], a: 0, w: 'Angst.' },
        { s: 'Was konnte sie am Morgen nicht?', o: ['essen', 'lesen', 'sprechen'], a: 0, w: 'essen.' },
        { s: 'Wie waren die Aufgaben?', o: ['leichter als gedacht', 'sehr schwer', 'zu lang'], a: 0, w: 'leichter.' },
        { s: 'Wann kommt das Ergebnis?', o: ['in zwei Wochen', 'morgen', 'in einem Monat'], a: 0, w: 'zwei Wochen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Es regnete, ___ wir nass wurden.', o: ['sodass', 'weil', 'obwohl'], a: 0, w: 'sodass.' },
    { typ: 'mc', s: 'Er lief ___ schnell, dass er den Bus noch erreichte.', o: ['so', 'zu', 'solch'], a: 0, w: 'so … dass.' },
    { typ: 'mc', s: 'Das Auto ist ___ alt, als dass man es reparieren könnte.', o: ['zu', 'so', 'sehr'], a: 0, w: 'zu … als dass.' },
    { typ: 'mc', s: 'Sie hatte ___ Glück, dass sie im Lotto gewann.', o: ['solches', 'so', 'zu'], a: 0, w: 'solches Glück.' },
    { typ: 'mc', s: 'Ich habe keine Zeit, ___ kann ich nicht kommen.', o: ['also', 'sodass', 'weil'], a: 0, w: 'also + Verb.' },
    { typ: 'mc', s: 'Er hat nicht gelernt. ___ hat er die Prüfung nicht bestanden.', o: ['Folglich', 'Obwohl', 'Sodass'], a: 0, w: 'folglich.' },
    { typ: 'mc', s: '___ der Hitze hatten viele Menschen Probleme.', o: ['Infolge', 'Sodass', 'Also'], a: 0, w: 'infolge + Gen.' },
    { typ: 'mc', s: 'Der Kaffee ist zu heiß, als dass ich ihn trinken ___.', o: ['könnte', 'kann', 'konnte'], a: 0, w: 'Konj. II.' },
    { typ: 'mc', s: 'Es war ___ ein schöner Tag, dass wir lange draußen blieben.', o: ['so', 'zu', 'solche'], a: 0, w: 'so ein.' },
    { typ: 'mc', s: 'Es gab einen Unfall. ___ war die Straße gesperrt.', o: ['Infolgedessen', 'Infolge', 'Sodass'], a: 0, w: 'Adverb.' },
    { typ: 'mc', s: 'Kausal: Weil er krank war, blieb er zu Hause. → Konsekutiv:', o: ['Er war krank, sodass er zu Hause blieb.', 'Er blieb zu Hause, sodass er krank war.', 'Sodass er krank war, blieb er zu Hause.'], a: 0, w: 'Grund → Folge.' },
    { typ: 'mc', s: 'Alle Unterlagen sind da, ___ können wir den Antrag abgeben.', o: ['somit', 'sodass', 'als dass'], a: 0, w: 'somit + Verb.' },
    { typ: 'luecke', s: 'Er war ___ müde, dass er im Bus einschlief.', a: ['so'], w: 'so.' },
    { typ: 'luecke', s: 'Es schneite, ___ der Flughafen geschlossen wurde. (ein Wort)', a: ['sodass'], w: 'sodass.' },
    { typ: 'luecke', s: 'Die Suppe ist zu salzig, ___ dass man sie essen könnte.', a: ['als'], w: 'als.' },
    { typ: 'luecke', s: 'Er hatte ___ Hunger, dass er drei Brötchen aß. (solch-)', a: ['solchen'], w: 'solchen.' },
    { typ: 'luecke', s: 'Das Wasser ist ___ kalt, als dass wir schwimmen könnten.', a: ['zu'], w: 'zu.' },
    { typ: 'luecke', s: 'Ich war krank, ___ konnte ich nicht kommen. (formell: Folge)', a: ['folglich', 'infolgedessen', 'somit'], w: 'folglich.' },
    { typ: 'luecke', s: '___ des Streiks blieben viele Geschäfte zu. (Präposition)', a: ['Infolge'], w: 'Infolge.' },
    { typ: 'luecke', s: 'Der Text ist zu schwer, als dass ich ihn verstehen ___. (können)', a: ['könnte'], w: 'könnte.' }
  ]
};
