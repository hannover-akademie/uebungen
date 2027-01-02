/* Grammatiktrainer – Modul Kommaregeln (B2)
   Komma vor/nach Nebensatz (dass, weil, wenn, obwohl, Relativsatz), Aufzählung (kein Komma vor und/oder), vor aber/sondern/doch, Infinitivgruppen (um/ohne/anstatt … zu immer; mit Korrelat/Nomen), Einschübe/Apposition, Anrede, Ausrufe, Datum; Hauptsätze mit und (Komma freiwillig) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-kommaregeln'] = {
  id: 'b2-kommaregeln', titel: 'Kommaregeln', ar: 'قواعد الفاصلة', niveau: 'B2',
  intro: 'الفاصلة في الألمانية لها قواعد ثابتة، وهي مهمّة في الكتابة في الامتحان. أهمّ القواعد: فاصلة قبل الجملة الفرعية وبعدها، فاصلة في القائمة (لكن ليس قبل und / oder)، فاصلة قبل aber / sondern، فاصلة مع um … zu، وفاصلة حول الإضافة في وسط الجملة.',
  tabVerben: ['✒️', 'الكلمات'],
  tabPraep: ['📏', 'القواعد'],
  verbenTitel: 'Wörter, vor denen ein Komma steht',
  verbenAr: 'كلمات تأتي قبلها فاصلة',
  verbenText: 'العمود الثالث: القاعدة.',
  verbenSuche: 'Wort suchen … · ابحث عن كلمة',
  praepTitel: 'Die wichtigsten Regeln',
  praepAr: 'أهمّ القواعد',
  praepSvg: 'nebensatz',
  hoerenInfo: 'استمع إلى النص، وتخيّل أين توضع الفواصل. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Nebensätze', ar: 'الجمل الفرعية', svg: 'nebensatz',
      text: 'الجملة الفرعية (dass، weil، wenn، obwohl، ob، als، Relativsatz …) تُفصل دائمًا بفاصلة عن الجملة الرئيسية: قبلها وبعدها.',
      bsp: [['Ich weiß**,** dass du recht hast.', 'أعرف أنّك على حقّ.'],
            ['Wenn es regnet**,** bleiben wir zu Hause.', 'إذا أمطرت، نبقى في البيت.'],
            ['Der Mann**,** der dort steht**,** ist mein Onkel.', 'الرجل الذي يقف هناك هو عمّي.']] },
    { titel: 'Aufzählungen', ar: 'القوائم', svg: '',
      text: 'بين أجزاء القائمة فاصلة. قبل und وoder لا نضع فاصلة.',
      bsp: [['Ich kaufe Brot**,** Milch**,** Eier und Käse.', 'أشتري خبزًا وحليبًا وبيضًا وجبنًا.'],
            ['Möchtest du Tee**,** Kaffee oder Saft?', 'هل تريد شايًا أم قهوة أم عصيرًا؟']] },
    { titel: 'aber, sondern, doch', ar: 'aber وsondern وdoch', svg: '',
      text: 'قبل aber وsondern وdoch (بمعنى لكن) نضع فاصلة دائمًا.',
      bsp: [['Das Hotel ist teuer**,** aber schön.', 'الفندق غالٍ لكنّه جميل.'],
            ['Er kommt nicht heute**,** sondern morgen.', 'لن يأتي اليوم بل غدًا.']] },
    { titel: 'Infinitivgruppen', ar: 'جمل المصدر', svg: '',
      text: 'مع um، ohne، anstatt، außer، als … zu نضع فاصلة دائمًا. وأيضًا إذا كان قبل zu اسم أو كلمة مرافقة (es، daran …). في الحالات البسيطة الفاصلة اختيارية، لكنّها لا تكون خطأ.',
      bsp: [['Ich lerne Deutsch**,** um in Deutschland zu arbeiten.', 'أتعلّم الألمانية لكي أعمل في ألمانيا.'],
            ['Ich habe keine Lust**,** heute zu kochen.', 'ليس عندي رغبة في الطبخ اليوم.'],
            ['Er denkt daran**,** sich eine Wohnung zu suchen.', 'يفكّر في البحث عن شقّة.']] },
    { titel: 'Einschübe, Anrede, Ausruf', ar: 'الإضافات والنداء والتعجّب', svg: '',
      text: 'الإضافة في وسط الجملة (Apposition) بين فاصلتين. النداء والتعجّب يُفصلان بفاصلة. وفي التاريخ: Hannover, 2. Januar 2027.',
      bsp: [['Herr Ali**,** mein Nachbar**,** ist Arzt.', 'السيّد علي، جاري، طبيب.'],
            ['Sara**,** kommst du mit?', 'يا سارة، هل تأتين معنا؟'],
            ['Ach**,** das ist schade!', 'آه، هذا مؤسف!']] }
  ],

  tabellen: [
    { titel: 'Komma: ja oder nein?', ar: 'فاصلة: نعم أم لا؟',
      kopf: ['Fall', 'Komma?', 'Beispiel'],
      zeilen: [['vor dass / weil / wenn / ob …', 'ja', 'Ich glaube, dass …'], ['nach Nebensatz am Anfang', 'ja', 'Weil ich krank bin, …'], ['Relativsatz', 'ja (vorne und hinten)', 'Das Buch, das ich lese, …'], ['vor und / oder (Aufzählung)', 'nein', 'Tee, Kaffee und Saft'], ['vor aber / sondern / doch', 'ja', '…, aber …'], ['um / ohne / anstatt … zu', 'ja', '…, um … zu …'], ['vor denn', 'ja', '…, denn ich bin müde.'], ['zwei Hauptsätze mit und', 'möglich, nicht nötig', 'Ich koche und er putzt.'], ['nach Anrede im Brief', 'ja', 'Liebe Sara,']] },
    { titel: 'Typische Fehler', ar: 'أخطاء شائعة',
      kopf: ['falsch', 'richtig'],
      zeilen: [['Ich weiß dass du kommst.', 'Ich weiß, dass du kommst.'], ['Ich kaufe Brot, und Milch.', 'Ich kaufe Brot und Milch.'], ['Wenn ich Zeit habe rufe ich an.', 'Wenn ich Zeit habe, rufe ich an.'], ['Ich spare um ein Auto zu kaufen.', 'Ich spare, um ein Auto zu kaufen.'], ['Die Frau die dort wohnt ist nett.', 'Die Frau, die dort wohnt, ist nett.']] }
  ],

  // [Wort, Arabisch, Regel, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['dass', 'أنّ', 'Nebensatz: Komma davor', 'Ich hoffe**,** dass es dir gut geht.', 'آمل أن تكون بخير.'],
      ['weil', 'لأنّ', 'Nebensatz: Komma davor', 'Ich komme nicht**,** weil ich krank bin.', 'لن آتي لأنّني مريض.'],
      ['wenn', 'إذا', 'Nebensatz', 'Wenn du Zeit hast**,** ruf mich an.', 'إذا كان عندك وقت، اتّصل بي.'],
      ['aber', 'لكن', 'immer Komma davor', 'Ich bin müde**,** aber glücklich.', 'أنا متعب لكن سعيد.'],
      ['denn', 'لأنّ', 'immer Komma davor', 'Ich gehe ins Bett**,** denn ich bin müde.', 'أذهب إلى السرير لأنّني متعب.'],
      ['und', 'و', 'in Aufzählung: kein Komma', 'Ich spreche Arabisch**,** Englisch und Deutsch.', 'أتكلّم العربية والإنجليزية والألمانية.']
    ],
    b2: [
      ['obwohl', 'رغم أنّ', 'Nebensatz', 'Obwohl es kalt ist**,** gehen wir spazieren.', 'رغم أنّ الجوّ بارد، نتمشّى.'],
      ['Relativpronomen', 'الذي / التي', 'Komma vorne und hinten', 'Die Stadt**,** in der ich wohne**,** ist klein.', 'المدينة التي أسكن فيها صغيرة.'],
      ['um … zu', 'لكي', 'immer Komma', 'Er spart**,** um ein Haus zu kaufen.', 'يدّخر لكي يشتري بيتًا.'],
      ['ohne … zu', 'دون أن', 'immer Komma', 'Sie ging**,** ohne sich zu verabschieden.', 'ذهبت دون أن تودّع.'],
      ['sondern', 'بل', 'immer Komma davor', 'Nicht ich**,** sondern mein Bruder hat angerufen.', 'لست أنا، بل أخي من اتّصل.'],
      ['ob', 'إن / هل', 'indirekte Frage', 'Weißt du**,** ob der Laden offen ist?', 'هل تعرف إن كان المحلّ مفتوحًا؟'],
      ['Apposition', 'بدل / إضافة', 'Komma vorne und hinten', 'Kairo**,** die Hauptstadt Ägyptens**,** ist sehr groß.', 'القاهرة، عاصمة مصر، كبيرة جدًّا.'],
      ['Anrede', 'النداء', 'Komma nach dem Namen', 'Liebe Mona**,** vielen Dank für deinen Brief.', 'عزيزتي منى، شكرًا جزيلًا على رسالتك.']
    ]
  },

  // [Regel, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Nebensatz', 'الجملة الفرعية', 'Ich glaube, dass er kommt.', 'أظنّ أنّه سيأتي.', '🔗', 'immer Komma'],
    ['Aufzählung', 'القائمة', 'Äpfel, Birnen und Bananen', 'تفّاح وكمّثرى وموز', '📝', 'kein Komma vor und / oder'],
    ['Gegensatz', 'التناقض', 'klein, aber fein', 'صغير لكن جميل', '⚖️', 'vor aber, sondern, doch'],
    ['Infinitiv mit um / ohne / anstatt', 'المصدر مع um وohne وanstatt', 'Er kam, um zu helfen.', 'جاء ليساعد.', '🎯', 'immer Komma'],
    ['Einschub', 'الإضافة', 'Mein Bruder, ein Arzt, wohnt in Kairo.', 'أخي، وهو طبيب، يسكن في القاهرة.', '↔️', 'Komma vorne und hinten'],
    ['Anrede und Ausruf', 'النداء والتعجّب', 'Oh, wie schön!', 'آه، ما أجمل ذلك!', '📣', 'nach Ja / Nein / Ach / Namen']
  ],
  praepHinweis: 'في الرسالة الألمانية: بعد التحيّة (Liebe Sara,) نضع فاصلة، والسطر التالي يبدأ بحرف صغير (إلّا إذا كانت الكلمة اسمًا): Liebe Sara, vielen Dank …',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Wo fehlt das Komma?', ar: 'أين الفاصلة؟', niveau: 'B2', items: [
      { s: 'Welcher Satz ist richtig?', o: ['Ich glaube, dass er recht hat.', 'Ich glaube dass, er recht hat.', 'Ich glaube dass er recht hat.'], a: 0, w: 'Komma vor dass.' },
      { s: 'Welcher Satz ist richtig?', o: ['Wenn ich Zeit habe, koche ich.', 'Wenn ich Zeit, habe koche ich.', 'Wenn, ich Zeit habe koche ich.'], a: 0, w: 'Komma nach dem Nebensatz.' },
      { s: 'Welcher Satz ist richtig?', o: ['Ich kaufe Reis, Nudeln und Tomaten.', 'Ich kaufe Reis, Nudeln, und Tomaten.', 'Ich kaufe, Reis Nudeln und Tomaten.'], a: 0, w: 'kein Komma vor und.' },
      { s: 'Welcher Satz ist richtig?', o: ['Der Mann, der dort wartet, ist mein Chef.', 'Der Mann der dort wartet, ist mein Chef.', 'Der Mann, der dort wartet ist mein Chef.'], a: 0, w: 'Relativsatz: Komma vorne und hinten.' },
      { s: 'Welcher Satz ist richtig?', o: ['Ich spare, um ein Auto zu kaufen.', 'Ich spare um, ein Auto zu kaufen.', 'Ich spare um ein Auto, zu kaufen.'], a: 0, w: 'Komma vor um.' },
      { s: 'Welcher Satz ist richtig?', o: ['Das Essen war gut, aber teuer.', 'Das Essen war gut aber, teuer.', 'Das Essen, war gut aber teuer.'], a: 0, w: 'Komma vor aber.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Komma: ja oder nein?', ar: 'فاصلة: نعم أم لا؟', niveau: 'B2', items: [
      { s: 'Tee ___ oder Kaffee?', o: ['kein Komma', 'Komma'], a: 0, w: 'vor oder kein Komma.' },
      { s: 'Er kommt nicht ___ weil er krank ist.', o: ['Komma', 'kein Komma'], a: 0, w: 'vor weil.' },
      { s: 'Ich gehe nicht ins Kino ___ sondern ins Theater.', o: ['Komma', 'kein Komma'], a: 0, w: 'vor sondern.' },
      { s: 'Liebe Fatma ___ wie geht es dir?', o: ['Komma', 'kein Komma'], a: 0, w: 'nach der Anrede.' },
      { s: 'Ich trinke Tee ___ und mein Mann trinkt Kaffee.', o: ['beides ist möglich', 'Komma ist Pflicht'], a: 0, w: 'zwei Hauptsätze mit und: freiwillig.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Komma? Schreib ja oder nein', ar: 'فاصلة؟ اكتب ja أو nein', niveau: 'B2', items: [
      { s: 'Ich weiß ( ) dass du müde bist.', a: ['ja'], w: 'vor dass.' },
      { s: 'Äpfel, Birnen ( ) und Bananen', a: ['nein'], w: 'vor und.' },
      { s: 'Obwohl es regnet ( ) gehen wir raus.', a: ['ja'], w: 'nach Nebensatz.' },
      { s: 'Er ging ( ) ohne zu bezahlen.', a: ['ja'], w: 'ohne … zu.' },
      { s: 'Mein Onkel ( ) ein Lehrer ( ) wohnt in Luxor. (beide Stellen)', a: ['ja'], w: 'Apposition.' },
      { s: 'Möchtest du Wasser ( ) oder Saft?', a: ['nein'], w: 'vor oder.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Ich', 'hoffe,', 'dass', 'du', 'bald', 'kommst'], p: '.', alt: [], ar: 'آمل أن تأتي قريبًا.', g: 'Komma vor dass.' },
      { w: ['Wenn', 'es', 'regnet,', 'bleibe', 'ich', 'zu', 'Hause'], p: '.', alt: [], ar: 'إذا أمطرت، أبقى في البيت.', g: 'Komma nach Nebensatz.' },
      { w: ['Die', 'Frau,', 'die', 'dort', 'wohnt,', 'ist', 'nett'], p: '.', alt: [], ar: 'المرأة التي تسكن هناك لطيفة.', g: 'Relativsatz.' },
      { w: ['Er', 'lernt', 'viel,', 'um', 'die', 'Prüfung', 'zu', 'bestehen'], p: '.', alt: [], ar: 'يذاكر كثيرًا لكي ينجح في الامتحان.', g: 'Komma vor um.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Wo fehlt / stört ein Komma?', ar: 'أين الخطأ في الفاصلة؟', niveau: 'B2', items: [
      { s: 'Ich glaube dass er recht hat.', f: 1, k: 'glaube,', w: 'Komma vor dass.' },
      { s: 'Ich kaufe Brot, Milch, und Eier.', f: 3, k: 'Milch', w: 'kein Komma vor und.' },
      { s: 'Wenn ich Zeit habe rufe ich dich an.', f: 3, k: 'habe,', w: 'Komma nach dem Nebensatz.' },
      { s: 'Das Auto ist alt aber es fährt gut.', f: 3, k: 'alt,', w: 'Komma vor aber.' },
      { s: 'Der Film, den ich gesehen habe war toll.', f: 5, k: 'habe,', w: 'Relativsatz: Komma auch am Ende.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Ein Brief an die Freundin', ar: 'رسالة إلى الصديقة', niveau: 'B2', stimme: 'w',
      saetze: [
        'Liebe Sara, vielen Dank für deine Einladung.',
        'Ich freue mich sehr, dass du im Sommer heiratest.',
        'Leider kann ich nicht kommen, weil ich an dem Tag eine Prüfung habe.',
        'Ich schicke dir ein Geschenk, ein Bild aus Kairo, mit der Post.',
        'Ich wünsche dir und deinem Mann viel Glück, Liebe und Gesundheit.'
      ],
      fragen: [
        { s: 'Warum schreibt die Frau?', o: ['Sie hat eine Einladung bekommen.', 'Sie hat Geburtstag.', 'Sie zieht um.'], a: 0, w: 'Einladung.' },
        { s: 'Was macht Sara im Sommer?', o: ['Sie heiratet.', 'Sie macht Urlaub.', 'Sie macht eine Prüfung.'], a: 0, w: 'heiratet.' },
        { s: 'Warum kann die Frau nicht kommen?', o: ['Sie hat eine Prüfung.', 'Sie ist krank.', 'Sie hat kein Geld.'], a: 0, w: 'Prüfung.' },
        { s: 'Was schickt sie?', o: ['ein Bild aus Kairo', 'Blumen', 'Geld'], a: 0, w: 'Bild.' }
      ] },
    { id: 'h2', titel: 'Eine Beschwerde', ar: 'شكوى', niveau: 'B2', stimme: 'm',
      saetze: [
        'Sehr geehrte Damen und Herren, ich schreibe Ihnen, weil meine Heizung nicht funktioniert.',
        'Das Problem, das ich schon im Oktober gemeldet habe, ist immer noch nicht gelöst.',
        'Ich habe mehrmals angerufen, aber niemand hat mir geholfen.',
        'Ich bitte Sie, den Techniker so schnell wie möglich zu schicken.',
        'Wenn das Problem nicht bald gelöst wird, muss ich die Miete mindern.'
      ],
      fragen: [
        { s: 'Was funktioniert nicht?', o: ['die Heizung', 'die Dusche', 'das Licht'], a: 0, w: 'Heizung.' },
        { s: 'Seit wann gibt es das Problem?', o: ['seit Oktober', 'seit gestern', 'seit einem Jahr'], a: 0, w: 'Oktober.' },
        { s: 'Was hat der Mann schon gemacht?', o: ['mehrmals angerufen', 'selbst repariert', 'nichts'], a: 0, w: 'angerufen.' },
        { s: 'Was passiert, wenn das Problem bleibt?', o: ['Er mindert die Miete.', 'Er zieht aus.', 'Er ruft die Polizei.'], a: 0, w: 'Miete mindern.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich weiß ___ dass du recht hast.', o: ['Komma', 'kein Komma'], a: 0, w: 'vor dass.' },
    { typ: 'mc', s: 'Milch ___ Butter und Käse', o: ['Komma', 'kein Komma'], a: 0, w: 'in der Aufzählung.' },
    { typ: 'mc', s: 'Milch, Butter ___ und Käse', o: ['kein Komma', 'Komma'], a: 0, w: 'vor und.' },
    { typ: 'mc', s: 'Weil ich müde bin ___ gehe ich schlafen.', o: ['Komma', 'kein Komma'], a: 0, w: 'nach Nebensatz.' },
    { typ: 'mc', s: 'Sie ist klein ___ aber stark.', o: ['Komma', 'kein Komma'], a: 0, w: 'vor aber.' },
    { typ: 'mc', s: 'Er kam ___ um mir zu helfen.', o: ['Komma', 'kein Komma'], a: 0, w: 'um … zu.' },
    { typ: 'mc', s: 'Das Haus ___ in dem ich wohne ___ ist alt.', o: ['Komma … Komma', 'kein Komma', 'nur das erste Komma'], a: 0, w: 'Relativsatz.' },
    { typ: 'mc', s: 'Ja ___ das stimmt.', o: ['Komma', 'kein Komma'], a: 0, w: 'nach Ja.' },
    { typ: 'mc', s: 'Lieber Ahmed ___ danke für deine Nachricht.', o: ['Komma', 'Punkt', 'kein Zeichen'], a: 0, w: 'nach Anrede.' },
    { typ: 'mc', s: 'Kairo ___ die Hauptstadt Ägyptens ___ liegt am Nil.', o: ['Komma … Komma', 'kein Komma', 'nur ein Komma'], a: 0, w: 'Apposition.' },
    { typ: 'mc', s: 'Willst du Tee ___ oder Kaffee?', o: ['kein Komma', 'Komma'], a: 0, w: 'vor oder.' },
    { typ: 'mc', s: 'Ich gehe nicht zu Fuß ___ sondern fahre mit dem Bus.', o: ['Komma', 'kein Komma'], a: 0, w: 'vor sondern.' },
    { typ: 'luecke', s: 'Komma vor „dass“? (ja/nein)', a: ['ja'], w: 'ja.' },
    { typ: 'luecke', s: 'Komma vor „und“ in einer Aufzählung? (ja/nein)', a: ['nein'], w: 'nein.' },
    { typ: 'luecke', s: 'Komma vor „aber“? (ja/nein)', a: ['ja'], w: 'ja.' },
    { typ: 'luecke', s: 'Komma vor „um … zu“? (ja/nein)', a: ['ja'], w: 'ja.' },
    { typ: 'luecke', s: 'Komma vor „oder“ zwischen zwei Wörtern? (ja/nein)', a: ['nein'], w: 'nein.' },
    { typ: 'luecke', s: 'Komma nach einem Nebensatz am Satzanfang? (ja/nein)', a: ['ja'], w: 'ja.' },
    { typ: 'luecke', s: 'Komma vor einem Relativsatz? (ja/nein)', a: ['ja'], w: 'ja.' },
    { typ: 'luecke', s: 'Komma nach „Liebe Sara“ im Brief? (ja/nein)', a: ['ja'], w: 'ja.' }
  ]
};
