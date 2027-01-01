/* Grammatiktrainer – Modul Temporale Nebensätze (B2)
   als / wenn / während / bevor / nachdem (Zeitenfolge) / seit(dem) / bis / sobald / solange; Präpositionen (bei, während, vor, nach, seit, bis zu) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-temporale-ns'] = {
  id: 'b2-temporale-ns', titel: 'Temporale Nebensätze', ar: 'جمل الزمن الفرعية', niveau: 'B2',
  intro: 'جمل الزمن تجيب عن سؤال: متى؟ أهمّ الروابط: als، wenn، während، bevor، nachdem، seit(dem)، bis، sobald، solange. الفعل في آخر الجملة. بعد nachdem يتغيّر الزمن: الحدث الأوّل يكون في زمن أقدم. وفي الكتابة الرسمية نستخدم بدلها حروف جرّ مثل: beim Essen، nach dem Studium.',
  tabVerben: ['⏱️', 'الروابط'],
  tabPraep: ['🔁', 'بحرف جرّ'],
  verbenTitel: 'Temporale Konnektoren',
  verbenAr: 'روابط الزمن',
  verbenText: 'العمود الثالث يشرح المعنى.',
  verbenSuche: 'Konnektor suchen … · ابحث عن رابط',
  praepTitel: 'Nebensatz ↔ Präposition',
  praepAr: 'جملة فرعية ↔ حرف جرّ',
  praepSvg: 'praep',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى روابط الزمن. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'als oder wenn?', ar: 'als أم wenn؟', svg: 'nebensatz',
      text: 'als: مرّة واحدة في الماضي. wenn: في الحاضر أو المستقبل، أو مرّات متكرّرة في الماضي (immer wenn).',
      bsp: [['**Als** ich klein war, wohnten wir in Alexandria.', 'عندما كنت صغيرًا، كنّا نسكن في الإسكندرية.'],
            ['**Wenn** ich Zeit habe, lese ich.', 'عندما يكون عندي وقت، أقرأ.'],
            ['Immer **wenn** ich meine Oma besuchte, kochte sie für mich.', 'كلّما زرت جدّتي، طبخت لي.']] },
    { titel: 'während und solange', ar: 'während وsolange', svg: '',
      text: 'während: حدثان في الوقت نفسه. solange: طوال المدّة التي يستمرّ فيها شيء.',
      bsp: [['**Während** ich koche, hört mein Mann Musik.', 'بينما أطبخ، يستمع زوجي إلى الموسيقى.'],
            ['**Solange** du Fieber hast, bleibst du im Bett.', 'ما دامت عندك حمّى، تبقى في السرير.']] },
    { titel: 'bevor und nachdem', ar: 'bevor وnachdem', svg: 'zeiten',
      text: 'bevor: قبل أن. nachdem: بعد أن. مع nachdem يكون الحدث الأوّل في زمن أقدم: Präsens ← Perfekt، Präteritum ← Plusquamperfekt.',
      bsp: [['**Bevor** ich zur Arbeit gehe, trinke ich Kaffee.', 'قبل أن أذهب إلى العمل، أشرب القهوة.'],
            ['**Nachdem** ich gegessen habe, gehe ich spazieren.', 'بعد أن آكل، أتمشّى.'],
            ['**Nachdem** er gegessen hatte, ging er spazieren.', 'بعد أن أكل، تمشّى.']] },
    { titel: 'seit, bis, sobald', ar: 'seit وbis وsobald', svg: '',
      text: 'seit(dem): من بداية شيء حتّى الآن. bis: حتّى نهاية شيء. sobald: فورًا بعد أن.',
      bsp: [['**Seit** ich in Deutschland lebe, spreche ich besser Deutsch.', 'منذ أن أعيش في ألمانيا، أتكلّم الألمانية أفضل.'],
            ['Warte hier, **bis** ich zurückkomme.', 'انتظر هنا حتّى أعود.'],
            ['**Sobald** ich ankomme, rufe ich dich an.', 'بمجرّد أن أصل، أتّصل بك.']] },
    { titel: 'Nominalstil', ar: 'الأسلوب الاسمي', svg: 'praep',
      text: 'في الكتابة الرسمية: als/wenn ← bei، während ← während + Genitiv، bevor ← vor، nachdem ← nach، seit ← seit، bis ← bis zu.',
      bsp: [['**Beim** Kochen höre ich Musik. (= Wenn ich koche, …)', 'أثناء الطبخ أستمع إلى الموسيقى.'],
            ['**Nach dem** Studium suche ich eine Stelle.', 'بعد الدراسة أبحث عن وظيفة.'],
            ['**Vor der** Prüfung war ich nervös.', 'قبل الامتحان كنت متوتّرًا.']] }
  ],

  tabellen: [
    { titel: 'Temporale Konnektoren', ar: 'روابط الزمن',
      kopf: ['Konnektor', 'Bedeutung', 'Präposition'],
      zeilen: [['als / wenn', 'عندما', 'bei + Dat.'], ['während', 'بينما', 'während + Gen.'], ['bevor', 'قبل أن', 'vor + Dat.'], ['nachdem', 'بعد أن', 'nach + Dat.'], ['seit(dem)', 'منذ أن', 'seit + Dat.'], ['bis', 'حتّى', 'bis zu + Dat.'], ['sobald', 'بمجرّد أن', 'gleich nach + Dat.'], ['solange', 'ما دام', 'während + Gen.']] },
    { titel: 'Zeitenfolge mit nachdem', ar: 'توافق الأزمنة مع nachdem',
      kopf: ['Nebensatz (nachdem)', 'Hauptsatz'],
      zeilen: [['Perfekt: nachdem ich gegessen habe', 'Präsens: gehe ich los'], ['Plusquamperfekt: nachdem ich gegessen hatte', 'Präteritum: ging ich los'], ['Plusquamperfekt: nachdem sie angekommen war', 'Perfekt: hat sie angerufen']] }
  ],

  // [Konnektor, Arabisch, Bedeutung, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['als', 'عندما (مرّة في الماضي)', 'einmal, Vergangenheit', '**Als** ich 18 war, habe ich das Abitur gemacht.', 'عندما كان عمري 18 سنة، حصلت على الثانوية.'],
      ['wenn', 'عندما / كلّما', 'Gegenwart, Zukunft, wiederholt', '**Wenn** es regnet, nehme ich den Bus.', 'عندما تمطر، آخذ الحافلة.'],
      ['während', 'بينما', 'gleichzeitig', '**Während** die Kinder schlafen, räume ich auf.', 'بينما ينام الأطفال، أرتّب.'],
      ['bevor', 'قبل أن', 'vorher', '**Bevor** du gehst, mach das Licht aus.', 'قبل أن تخرج، أطفئ النور.'],
      ['nachdem', 'بعد أن', 'nachher', '**Nachdem** ich geduscht habe, frühstücke ich.', 'بعد أن أستحمّ، أفطر.'],
      ['bis', 'حتّى', 'Endpunkt', 'Ich warte, **bis** du fertig bist.', 'أنتظر حتّى تنتهي.']
    ],
    b2: [
      ['seitdem', 'منذ أن', 'Beginn bis jetzt', '**Seitdem** ich Sport mache, schlafe ich besser.', 'منذ أن أمارس الرياضة، أنام أفضل.'],
      ['sobald', 'بمجرّد أن', 'sofort danach', '**Sobald** ich das Ergebnis habe, schreibe ich dir.', 'بمجرّد أن تصلني النتيجة، أكتب لك.'],
      ['solange', 'ما دام', 'gleich lange', '**Solange** das Wetter schön ist, bleiben wir draußen.', 'ما دام الطقس جميلًا، نبقى في الخارج.'],
      ['sooft', 'كلّما', 'jedes Mal', '**Sooft** ich in Kairo bin, besuche ich meinen Onkel.', 'كلّما كنت في القاهرة، أزور عمّي.'],
      ['kaum dass', 'ما إن', 'unmittelbar danach', '**Kaum dass** er zu Hause war, klingelte das Telefon.', 'ما إن وصل إلى البيت حتّى رنّ الهاتف.'],
      ['bei + Dativ', 'أثناء / عند', 'Nominalstil für wenn / als', '**Bei** schlechtem Wetter bleiben wir zu Hause.', 'في حالة الطقس السيّئ نبقى في البيت.'],
      ['nach + Dativ', 'بعد', 'Nominalstil für nachdem', '**Nach dem** Essen trinken wir Tee.', 'بعد الأكل نشرب الشاي.'],
      ['vor + Dativ', 'قبل', 'Nominalstil für bevor', '**Vor dem** Schlafen lese ich ein bisschen.', 'قبل النوم أقرأ قليلًا.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['bei + Dat.', 'أثناء / عند', 'beim Autofahren', 'أثناء قيادة السيّارة', '🚗', '= wenn / als ich Auto fahre'],
    ['während + Gen.', 'خلال', 'während des Urlaubs', 'خلال الإجازة', '🏖️', '= während ich Urlaub habe'],
    ['vor + Dat.', 'قبل', 'vor der Abfahrt', 'قبل المغادرة', '⏮️', '= bevor wir abfahren'],
    ['nach + Dat.', 'بعد', 'nach dem Unterricht', 'بعد الدرس', '⏭️', '= nachdem der Unterricht zu Ende ist'],
    ['seit + Dat.', 'منذ', 'seit meiner Ankunft', 'منذ وصولي', '📅', '= seit ich angekommen bin'],
    ['bis zu + Dat.', 'حتّى', 'bis zum Ende des Kurses', 'حتّى نهاية الدورة', '🏁', '= bis der Kurs zu Ende ist']
  ],
  praepHinweis: 'كثيرًا ما نصنع الاسم من الفعل: essen → das Essen، ankommen → die Ankunft، abfahren → die Abfahrt، beginnen → der Beginn.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'als oder wenn?', ar: 'als أم wenn؟', niveau: 'B2', items: [
      { s: '___ ich ein Kind war, spielte ich oft Fußball.', o: ['Als', 'Wenn', 'Bevor'], a: 0, w: 'einmal, Vergangenheit (Zeitraum) ← als.' },
      { s: '___ ich morgen Zeit habe, komme ich vorbei.', o: ['Wenn', 'Als', 'Seit'], a: 0, w: 'Zukunft ← wenn.' },
      { s: 'Immer ___ er kam, brachte er Blumen mit.', o: ['wenn', 'als', 'bis'], a: 0, w: 'wiederholt ← wenn.' },
      { s: '___ wir in Berlin ankamen, regnete es.', o: ['Als', 'Wenn', 'Solange'], a: 0, w: 'einmal ← als.' },
      { s: '___ ich müde bin, trinke ich Kaffee.', o: ['Wenn', 'Als', 'Nachdem'], a: 0, w: 'Gegenwart ← wenn.' },
      { s: '___ ich 2020 nach Deutschland kam, konnte ich kein Deutsch.', o: ['Als', 'Wenn', 'Während'], a: 0, w: 'als.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Welcher Konnektor?', ar: 'أيّ رابط؟', niveau: 'B2', items: [
      { s: '___ ich koche, telefoniere ich mit meiner Mutter.', o: ['Während', 'Bevor', 'Bis'], a: 0, w: 'gleichzeitig.' },
      { s: 'Wasch dir die Hände, ___ du isst.', o: ['bevor', 'nachdem', 'seit'], a: 0, w: 'vorher.' },
      { s: '___ ich hier wohne, fahre ich mit dem Fahrrad.', o: ['Seit', 'Bis', 'Als'], a: 0, w: 'Beginn bis jetzt.' },
      { s: 'Bleib im Bett, ___ das Fieber weg ist.', o: ['bis', 'seit', 'während'], a: 0, w: 'Endpunkt.' },
      { s: '___ ich die Nachricht bekomme, melde ich mich.', o: ['Sobald', 'Solange', 'Seit'], a: 0, w: 'sofort danach.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'nachdem: die richtige Zeit', ar: 'nachdem: الزمن الصحيح', niveau: 'B2', items: [
      { s: 'Nachdem ich gefrühstückt ___, gehe ich zur Arbeit.', a: ['habe'], w: 'Präsens ← Perfekt.' },
      { s: 'Nachdem er gefrühstückt ___, ging er zur Arbeit.', a: ['hatte'], w: 'Präteritum ← Plusquamperfekt.' },
      { s: 'Nachdem wir angekommen ___, riefen wir die Familie an.', a: ['waren'], w: 'ankommen ← sein, Plusquamperfekt.' },
      { s: 'Nachdem sie die Prüfung bestanden hat, ___ sie eine Party. (machen, Präsens)', a: ['macht'], w: 'Präsens.' },
      { s: 'Nachdem der Film zu Ende ___, gingen wir nach Hause.', a: ['war'], w: 'Plusquamperfekt (zu Ende sein).' },
      { s: 'Nachdem ich ___ habe, gehe ich ins Bett. (duschen)', a: ['geduscht'], w: 'Partizip II.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Bevor', 'ich', 'schlafe,', 'lese', 'ich', 'ein', 'Buch'], p: '.', alt: [], ar: 'قبل أن أنام، أقرأ كتابًا.', g: 'Nebensatz zuerst → Verb am Anfang des Hauptsatzes.' },
      { w: ['Seit', 'ich', 'Sport', 'mache,', 'fühle', 'ich', 'mich', 'besser'], p: '.', alt: [], ar: 'منذ أن أمارس الرياضة، أشعر بتحسّن.', g: 'seit.' },
      { w: ['Nach', 'dem', 'Unterricht', 'gehen', 'wir', 'ins', 'Café'], p: '.', alt: [], ar: 'بعد الدرس نذهب إلى المقهى.', g: 'nach + Dativ.' },
      { w: ['Ruf', 'mich', 'an,', 'sobald', 'du', 'angekommen', 'bist'], p: '!', alt: [], ar: 'اتّصل بي بمجرّد أن تصل!', g: 'sobald.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Wenn ich gestern nach Hause kam, war niemand da.', f: 0, k: 'Als', w: 'einmal, Vergangenheit ← als.' },
      { s: 'Nachdem er gegessen hat, ging er schlafen.', f: 3, k: 'hatte', w: 'Präteritum ← Plusquamperfekt.' },
      { s: 'Ich rufe dich an, sobald ich angekommen habe.', f: 7, k: 'bin', w: 'ankommen ← sein: angekommen bin.' },
      { s: 'Während dem Essen sprechen wir nicht.', f: 1, k: 'des', w: 'während + Genitiv: während des Essens.' },
      { s: 'Ich warte, seit du fertig bist.', f: 2, k: 'bis', w: 'Endpunkt ← bis.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Mein erster Tag in Deutschland', ar: 'يومي الأوّل في ألمانيا', niveau: 'B2', stimme: 'm',
      saetze: [
        '**Als** ich vor drei Jahren in Hannover ankam, war es sehr kalt.',
        '**Nachdem** ich meinen Koffer abgeholt hatte, nahm ich ein Taxi.',
        '**Während** der Fahrt sah ich viele Fahrräder auf den Straßen.',
        '**Sobald** ich im Hotel war, rief ich meine Familie in Kairo an.',
        '**Seitdem** ich hier lebe, fahre ich auch mit dem Fahrrad.'
      ],
      fragen: [
        { s: 'Wann kam der Mann nach Hannover?', o: ['vor drei Jahren', 'letztes Jahr', 'vor zehn Jahren'], a: 0, w: 'vor drei Jahren.' },
        { s: 'Wie war das Wetter?', o: ['sehr kalt', 'sehr heiß', 'regnerisch'], a: 0, w: 'sehr kalt.' },
        { s: 'Was sah er während der Fahrt?', o: ['viele Fahrräder', 'viele Busse', 'viele Kamele'], a: 0, w: 'Fahrräder.' },
        { s: 'Was machte er im Hotel zuerst?', o: ['Er rief seine Familie an.', 'Er schlief.', 'Er aß etwas.'], a: 0, w: 'Familie angerufen.' }
      ] },
    { id: 'h2', titel: 'Ein normaler Morgen', ar: 'صباح عادي', niveau: 'B2', stimme: 'w',
      saetze: [
        '**Bevor** meine Kinder aufwachen, trinke ich in Ruhe einen Kaffee.',
        '**Während** sie frühstücken, packe ich ihre Schultaschen.',
        '**Nachdem** ich sie zur Schule gebracht habe, fahre ich ins Büro.',
        '**Wenn** ich Glück habe, finde ich sofort einen Parkplatz.',
        '**Bis** die Kinder um zwei Uhr nach Hause kommen, arbeite ich.'
      ],
      fragen: [
        { s: 'Was macht die Frau, bevor die Kinder aufwachen?', o: ['Sie trinkt Kaffee.', 'Sie kocht.', 'Sie joggt.'], a: 0, w: 'Kaffee.' },
        { s: 'Was macht sie, während die Kinder frühstücken?', o: ['Sie packt die Schultaschen.', 'Sie duscht.', 'Sie liest Zeitung.'], a: 0, w: 'Schultaschen.' },
        { s: 'Wohin fährt sie nach der Schule?', o: ['ins Büro', 'nach Hause', 'zum Supermarkt'], a: 0, w: 'Büro.' },
        { s: 'Wann kommen die Kinder nach Hause?', o: ['um zwei Uhr', 'um zwölf Uhr', 'um vier Uhr'], a: 0, w: 'zwei Uhr.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: '___ ich jung war, wohnte ich in Assiut.', o: ['Als', 'Wenn', 'Bis'], a: 0, w: 'als.' },
    { typ: 'mc', s: '___ die Sonne scheint, gehen wir an den See.', o: ['Wenn', 'Als', 'Seit'], a: 0, w: 'wenn.' },
    { typ: 'mc', s: '___ ich dusche, singe ich.', o: ['Während', 'Nachdem', 'Bis'], a: 0, w: 'gleichzeitig.' },
    { typ: 'mc', s: 'Lies den Vertrag, ___ du unterschreibst.', o: ['bevor', 'nachdem', 'seit'], a: 0, w: 'vorher.' },
    { typ: 'mc', s: 'Nachdem wir gegessen ___, tranken wir Tee.', o: ['hatten', 'haben', 'hätten'], a: 0, w: 'Plusquamperfekt.' },
    { typ: 'mc', s: '___ ich in Deutschland bin, lerne ich jeden Tag.', o: ['Seit', 'Bis', 'Als'], a: 0, w: 'seit.' },
    { typ: 'mc', s: 'Wir warten, ___ der Regen aufhört.', o: ['bis', 'seit', 'als'], a: 0, w: 'bis.' },
    { typ: 'mc', s: '___ ich das Geld habe, kaufe ich das Ticket.', o: ['Sobald', 'Solange', 'Als'], a: 0, w: 'sobald.' },
    { typ: 'mc', s: '___ du krank bist, darfst du nicht arbeiten.', o: ['Solange', 'Sobald', 'Bevor'], a: 0, w: 'solange.' },
    { typ: 'mc', s: '___ Essen sehen wir nicht fern.', o: ['Beim', 'Bei', 'Während'], a: 0, w: 'bei + dem = beim.' },
    { typ: 'mc', s: 'Nachdem = ___', o: ['nach + Dativ', 'vor + Dativ', 'seit + Dativ'], a: 0, w: 'nach.' },
    { typ: 'mc', s: '___ des Urlaubs habe ich viel gelesen.', o: ['Während', 'Bei', 'Nach'], a: 0, w: 'während + Genitiv.' },
    { typ: 'luecke', s: '___ ich gestern anrief, warst du nicht da. (als/wenn)', a: ['Als'], w: 'Als.' },
    { typ: 'luecke', s: 'Nachdem ich die Arbeit beendet ___, gehe ich nach Hause.', a: ['habe'], w: 'Perfekt.' },
    { typ: 'luecke', s: '___ dem Frühstück putze ich mir die Zähne. (nachher)', a: ['Nach'], w: 'Nach.' },
    { typ: 'luecke', s: '___ der Prüfung lerne ich viel. (vorher)', a: ['Vor'], w: 'Vor.' },
    { typ: 'luecke', s: 'Warte, ___ ich fertig bin. (Endpunkt)', a: ['bis'], w: 'bis.' },
    { typ: 'luecke', s: 'Immer ___ ich Stress habe, bekomme ich Kopfschmerzen.', a: ['wenn'], w: 'wiederholt ← wenn.' },
    { typ: 'luecke', s: 'Nachdem sie angekommen ___, rief sie an. (sein)', a: ['war'], w: 'Plusquamperfekt.' },
    { typ: 'luecke', s: '___ meiner Ankunft lerne ich Deutsch. (Beginn bis jetzt)', a: ['Seit'], w: 'Seit.' }
  ]
};
