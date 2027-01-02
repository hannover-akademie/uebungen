/* Grammatiktrainer – Modul Präposition – Adverb – Konnektor 1: temporal (C1)
   Gleichzeitigkeit: während (Präp./Konn.), währenddessen / inzwischen (Adv.), bei (Präp.), als / wenn (Konn.), solange;
   Vorzeitigkeit: nach (Präp.), danach / anschließend (Adv.), nachdem / sobald (Konn.); Nachzeitigkeit: vor (Präp.), vorher / zuvor (Adv.), bevor / ehe (Konn.);
   Beginn/Ende: seit / seitdem (Präp./Adv./Konn.), bis (Präp./Konn.), bis dahin (Adv.) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['c1-pak-temporal'] = {
  id: 'c1-pak-temporal', titel: 'Präposition – Adverb – Konnektor 1: temporal', ar: 'حرف جرّ – ظرف – أداة ربط 1: الزمن', niveau: 'C1',
  intro: 'يمكن التعبير عن العلاقة الزمنية بثلاث طرق: (1) حرف جرّ + اسم: Nach dem Essen … (2) ظرف في جملة رئيسية: Danach … (3) أداة ربط في جملة فرعية: Nachdem wir gegessen hatten, … في مستوى C1 يجب أن تحوّل بين الطرق الثلاث بسهولة، لأنّ ذلك يجعل كتابتك متنوّعة، ولأنّه جزء من تمارين القواعد في امتحانات C1.',
  tabVerben: ['⏱️', 'الكلمات'],
  tabPraep: ['🔀', 'التحويل'],
  verbenTitel: 'Temporale Wörter',
  verbenAr: 'كلمات الزمن',
  verbenText: 'العمود الثالث: نوع الكلمة.',
  verbenSuche: 'Wort suchen … · ابحث عن كلمة',
  praepTitel: 'Präposition – Adverb – Konnektor',
  praepAr: 'حرف جرّ – ظرف – أداة ربط',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى ترتيب الأحداث: ماذا حدث قبل وماذا حدث بعد؟ ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Gleichzeitig', ar: 'في الوقت نفسه', svg: '',
      text: 'حرف جرّ: während + Genitiv، bei + Dativ. ظرف: währenddessen، gleichzeitig، inzwischen. أداة ربط: während، als (مرّة واحدة في الماضي)، wenn (تكرار أو مستقبل)، solange (طوال المدّة).',
      bsp: [['**Während des Essens** klingelte das Telefon.', 'أثناء الأكل رنّ الهاتف.'],
            ['Wir aßen. **Währenddessen** klingelte das Telefon.', 'كنّا نأكل. في أثناء ذلك رنّ الهاتف.'],
            ['**Während** wir aßen, klingelte das Telefon.', 'بينما كنّا نأكل رنّ الهاتف.']] },
    { titel: 'Vorher – nachher: nach', ar: 'قبل – بعد: nach', svg: '',
      text: 'حرف جرّ: nach + Dativ. ظرف: danach، anschließend، dann. أداة ربط: nachdem (مع تغيير الزمن: Plusquamperfekt → Präteritum)، sobald (بمجرّد أن).',
      bsp: [['**Nach der Arbeit** gehe ich einkaufen.', 'بعد العمل أذهب للتسوّق.'],
            ['Ich arbeite. **Danach** gehe ich einkaufen.', 'أعمل. بعد ذلك أذهب للتسوّق.'],
            ['**Nachdem** ich gearbeitet habe, gehe ich einkaufen.', 'بعد أن أعمل أذهب للتسوّق.']] },
    { titel: 'Vorher – nachher: vor', ar: 'قبل – بعد: vor', svg: '',
      text: 'حرف جرّ: vor + Dativ. ظرف: vorher، zuvor، davor. أداة ربط: bevor، ehe (رسمي). مع bevor يبقى الزمن نفسه في الجملتين.',
      bsp: [['**Vor der Prüfung** war ich nervös.', 'قبل الامتحان كنت متوتّرًا.'],
            ['Ich hatte eine Prüfung. **Vorher** war ich nervös.', 'كان عندي امتحان. قبله كنت متوتّرًا.'],
            ['**Bevor** die Prüfung begann, war ich nervös.', 'قبل أن يبدأ الامتحان كنت متوتّرًا.']] },
    { titel: 'Seit und bis', ar: 'seit وbis', svg: '',
      text: 'seit: حرف جرّ + Dativ (seit dem Umzug)، ظرف: seitdem / seither، أداة ربط: seit / seitdem. bis: حرف جرّ (bis Montag، bis zum Ende)، ظرف: bis dahin، أداة ربط: bis.',
      bsp: [['**Seit ihrem Umzug** ist sie glücklicher.', 'منذ انتقالها هي أسعد.'],
            ['Sie ist umgezogen. **Seitdem** ist sie glücklicher.', 'انتقلت. ومنذ ذلك الحين هي أسعد.'],
            ['**Bis** der Bus kommt, warten wir hier.', 'حتى يأتي الأتوبيس ننتظر هنا.']] },
    { titel: 'Wortstellung', ar: 'ترتيب الكلمات', svg: '',
      text: 'حرف الجرّ: جزء من الجملة، الفعل بعده في الموضع الثاني. الظرف: في الموضع الأوّل ثم الفعل مباشرة (Danach gehe ich …). أداة الربط: الفعل في آخر الجملة الفرعية، ثم الفعل الرئيسي (Nachdem ich …, gehe ich …).',
      bsp: [['Danach **gehe** ich nach Hause.', 'بعد ذلك أذهب إلى البيت.'],
            ['Nachdem ich gegessen **habe**, **gehe** ich nach Hause.', 'بعد أن آكل أذهب إلى البيت.']] }
  ],

  tabellen: [
    { titel: 'Drei Formen', ar: 'ثلاث صيغ',
      kopf: ['Präposition', 'Adverb', 'Konnektor'],
      zeilen: [['während (+ G), bei (+ D)', 'währenddessen, gleichzeitig', 'während, als, wenn'], ['nach (+ D)', 'danach, anschließend', 'nachdem, sobald'], ['vor (+ D)', 'vorher, zuvor, davor', 'bevor, ehe'], ['seit (+ D)', 'seitdem, seither', 'seit, seitdem'], ['bis (zu) (+ D / A)', 'bis dahin', 'bis'], ['—', 'solange', 'solange']] },
    { titel: 'Ein Inhalt – drei Sätze', ar: 'معنى واحد – ثلاث جمل',
      kopf: ['Form', 'Beispiel'],
      zeilen: [['Präposition', 'Nach dem Studium fand sie eine Stelle.'], ['Adverb', 'Sie studierte. Danach fand sie eine Stelle.'], ['Konnektor', 'Nachdem sie studiert hatte, fand sie eine Stelle.'], ['Präposition', 'Bei seiner Ankunft regnete es.'], ['Adverb', 'Er kam an. Gleichzeitig begann es zu regnen.'], ['Konnektor', 'Als er ankam, regnete es.']] }
  ],

  // [Wort, Arabisch, Wortart, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['nach', 'بعد', 'Präposition + D', '**Nach** dem Frühstück fahre ich los.', 'بعد الفطور أنطلق.'],
      ['vor', 'قبل', 'Präposition + D', '**Vor** dem Essen wasche ich die Hände.', 'قبل الأكل أغسل يديّ.'],
      ['dann', 'ثمّ', 'Adverb', 'Ich dusche, **dann** frühstücke ich.', 'أستحمّ ثمّ أفطر.'],
      ['als', 'عندما (ماضٍ، مرّة)', 'Konnektor', '**Als** ich klein war, wohnten wir in Tanta.', 'عندما كنت صغيرًا كنّا نسكن في طنطا.'],
      ['wenn', 'عندما (تكرار)', 'Konnektor', '**Wenn** ich Zeit habe, lese ich.', 'عندما يكون عندي وقت أقرأ.'],
      ['seit', 'منذ', 'Präposition + D', '**Seit** einem Jahr lerne ich Deutsch.', 'منذ سنة أتعلّم الألمانية.']
    ],
    b2: [
      ['während', 'أثناء / بينما', 'Präposition + G / Konnektor', '**Während** des Fluges schlief ich.', 'أثناء الرحلة نمت.'],
      ['währenddessen', 'في أثناء ذلك', 'Adverb', 'Er kochte. **Währenddessen** deckte sie den Tisch.', 'كان يطبخ. وفي أثناء ذلك أعدّت المائدة.'],
      ['nachdem', 'بعد أن', 'Konnektor', '**Nachdem** er gegessen hatte, ging er.', 'بعد أن أكل ذهب.'],
      ['anschließend', 'بعد ذلك مباشرة', 'Adverb', 'Wir essen, **anschließend** gehen wir ins Kino.', 'نأكل، وبعد ذلك مباشرة نذهب إلى السينما.'],
      ['bevor', 'قبل أن', 'Konnektor', '**Bevor** du gehst, mach das Licht aus.', 'قبل أن تذهب أطفئ النور.'],
      ['zuvor', 'قبل ذلك', 'Adverb', 'Er wurde Arzt. **Zuvor** hatte er in Kairo studiert.', 'أصبح طبيبًا. وقبل ذلك كان قد درس في القاهرة.'],
      ['sobald', 'بمجرّد أن', 'Konnektor', '**Sobald** ich ankomme, rufe ich an.', 'بمجرّد أن أصل سأتّصل.'],
      ['seitdem', 'منذ ذلك الحين / منذ أن', 'Adverb / Konnektor', 'Er zog um. **Seitdem** sehen wir uns selten.', 'انتقل. ومنذ ذلك الحين نادرًا ما نلتقي.']
    ]
  },

  // [Präposition, Arabisch, Adverb, Konnektor, Symbol, Bedeutung]
  praep: [
    ['während des Films', 'أثناء الفيلم', 'währenddessen', 'während', '⏸️', 'gleichzeitig'],
    ['nach dem Film', 'بعد الفيلم', 'danach', 'nachdem', '⏭️', 'danach'],
    ['vor dem Film', 'قبل الفيلم', 'vorher', 'bevor', '⏮️', 'davor'],
    ['seit dem Film', 'منذ الفيلم', 'seitdem', 'seit(dem)', '🔛', 'Beginn'],
    ['bis zum Film', 'حتى الفيلم', 'bis dahin', 'bis', '🔚', 'Ende'],
    ['beim Film', 'أثناء الفيلم', 'dabei', 'als / wenn', '🎬', 'gleichzeitig']
  ],
  praepHinweis: 'مع nachdem تتغيّر الأزمنة: الحدث الأوّل في Plusquamperfekt والثاني في Präteritum، أو الأوّل في Perfekt والثاني في Präsens. أمّا مع bevor فالزمن غالبًا واحد.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Präposition, Adverb oder Konnektor?', ar: 'حرف جرّ أم ظرف أم أداة ربط؟', niveau: 'C1', items: [
      { s: '___ des Unterrichts darf man nicht telefonieren.', o: ['Während', 'Währenddessen', 'Nachdem'], a: 0, w: 'vor Nomen: Präposition.' },
      { s: 'Sie las. ___ hörte sie Musik.', o: ['Gleichzeitig', 'Während', 'Bei'], a: 0, w: 'Hauptsatz: Adverb.' },
      { s: '___ er angekommen war, rief er an.', o: ['Nachdem', 'Nach', 'Danach'], a: 0, w: 'Nebensatz: Konnektor.' },
      { s: '___ der Arbeit treffe ich Freunde.', o: ['Nach', 'Nachdem', 'Danach'], a: 0, w: 'Präposition.' },
      { s: 'Wir putzten. ___ kamen die Gäste.', o: ['Danach', 'Nachdem', 'Nach'], a: 0, w: 'Adverb.' },
      { s: '___ du gehst, schließ bitte die Tür ab.', o: ['Bevor', 'Vor', 'Vorher'], a: 0, w: 'Konnektor.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Welcher Satz bedeutet dasselbe?', ar: 'أيّ جملة لها نفس المعنى؟', niveau: 'C1', items: [
      { s: 'Nach dem Abitur ging sie nach Berlin.', o: ['Nachdem sie das Abitur gemacht hatte, ging sie nach Berlin.', 'Bevor sie das Abitur machte, ging sie nach Berlin.', 'Während sie das Abitur machte, ging sie nach Berlin.'], a: 0, w: 'nach = nachdem.' },
      { s: 'Bevor er schlafen ging, las er.', o: ['Vor dem Schlafengehen las er.', 'Nach dem Schlafengehen las er.', 'Beim Lesen ging er schlafen.'], a: 0, w: 'bevor = vor.' },
      { s: 'Seit seiner Heirat wohnt er in Alexandria.', o: ['Seitdem er geheiratet hat, wohnt er in Alexandria.', 'Bevor er heiratete, wohnte er in Alexandria.', 'Bis er heiratete, wohnte er in Alexandria.'], a: 0, w: 'seit = seitdem.' },
      { s: 'Beim Kochen hört sie Radio.', o: ['Wenn sie kocht, hört sie Radio.', 'Nachdem sie gekocht hat, hört sie Radio.', 'Bevor sie kocht, hört sie Radio.'], a: 0, w: 'bei = wenn / während.' },
      { s: 'Bis zur Abfahrt haben wir noch Zeit.', o: ['Bis der Zug abfährt, haben wir noch Zeit.', 'Seit der Zug abfährt, haben wir Zeit.', 'Nachdem der Zug abgefahren ist, haben wir Zeit.'], a: 0, w: 'bis.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze das Adverb', ar: 'أكمل الظرف', niveau: 'C1', items: [
      { s: 'Erst arbeite ich, ___ mache ich Sport. (nachher)', a: ['danach', 'anschließend', 'dann'], w: 'danach.' },
      { s: 'Er ist umgezogen. ___ habe ich ihn nicht gesehen. (seit dieser Zeit)', a: ['Seitdem', 'Seither'], w: 'Seitdem.' },
      { s: 'Die Prüfung ist morgen. ___ muss ich noch viel lernen. (vor der Prüfung)', a: ['Vorher', 'Davor', 'Zuvor'], w: 'Vorher.' },
      { s: 'Sie telefonierte. ___ schrieb sie eine E-Mail. (zur gleichen Zeit)', a: ['Gleichzeitig', 'Währenddessen'], w: 'Gleichzeitig.' },
      { s: 'Der Kurs endet im Juni. Bis ___ muss ich die Arbeit abgeben.', a: ['dahin'], w: 'bis dahin.' },
      { s: 'Ich warte hier. ___ kannst du einkaufen gehen. (in dieser Zeit)', a: ['Inzwischen', 'Währenddessen'], w: 'Inzwischen.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'C1', items: [
      { w: ['Nach', 'dem', 'Essen', 'trinken', 'wir', 'Tee'], p: '.', alt: [], ar: 'بعد الأكل نشرب الشاي.', g: 'Präposition.' },
      { w: ['Danach', 'trinken', 'wir', 'Tee'], p: '.', alt: [], ar: 'بعد ذلك نشرب الشاي.', g: 'Adverb + Verb.' },
      { w: ['Nachdem', 'wir', 'gegessen', 'haben,', 'trinken', 'wir', 'Tee'], p: '.', alt: [], ar: 'بعد أن نأكل نشرب الشاي.', g: 'Konnektor.' },
      { w: ['Während', 'der', 'Fahrt', 'schlief', 'das', 'Kind'], p: '.', alt: [], ar: 'أثناء الرحلة نام الطفل.', g: 'während + Genitiv.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'أين الخطأ؟', niveau: 'C1', items: [
      { s: 'Nachdem dem Essen gingen wir spazieren.', f: 0, k: 'Nach', w: 'vor Nomen: Präposition nach.' },
      { s: 'Wir aßen. Nachdem gingen wir spazieren.', f: 2, k: 'Danach', w: 'Hauptsatz: Adverb danach.' },
      { s: 'Bevor der Prüfung war ich nervös.', f: 0, k: 'Vor', w: 'vor + Dativ.' },
      { s: 'Während des Essen klingelte das Telefon.', f: 2, k: 'Essens', w: 'während + Genitiv: des Essens.' },
      { s: 'Seitdem dem Umzug ist er glücklicher.', f: 0, k: 'Seit', w: 'vor Nomen: Präposition seit.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Mein Weg nach Deutschland', ar: 'طريقي إلى ألمانيا', niveau: 'C1', stimme: 'm',
      saetze: [
        'Nach meinem Studium in Assiut habe ich zwei Jahre in einem Krankenhaus gearbeitet.',
        'Während dieser Zeit habe ich abends Deutsch gelernt.',
        'Bevor ich nach Deutschland kam, hatte ich schon das B2-Zertifikat.',
        'Seitdem ich hier bin, arbeite ich in einer Klinik in Hannover.',
        'Bis ich die Anerkennung bekomme, arbeite ich noch als Assistenzarzt.'
      ],
      fragen: [
        { s: 'Was machte der Mann nach dem Studium?', o: ['Er arbeitete in einem Krankenhaus.', 'Er ging nach Deutschland.', 'Er studierte weiter.'], a: 0, w: 'nach meinem Studium.' },
        { s: 'Wann lernte er Deutsch?', o: ['abends, während er im Krankenhaus arbeitete', 'nach seiner Ankunft', 'während des Studiums'], a: 0, w: 'während dieser Zeit.' },
        { s: 'Was hatte er vor der Reise?', o: ['das B2-Zertifikat', 'eine Wohnung', 'die Anerkennung'], a: 0, w: 'bevor.' },
        { s: 'Wie lange arbeitet er noch als Assistenzarzt?', o: ['bis er die Anerkennung bekommt', 'für immer', 'zwei Jahre'], a: 0, w: 'bis.' }
      ] },
    { id: 'h2', titel: 'Ein Kochabend', ar: 'أمسية طبخ', niveau: 'C1', stimme: 'w',
      saetze: [
        'Vor dem Kochen haben wir zusammen auf dem Markt eingekauft.',
        'Während mein Mann das Gemüse schnitt, bereitete ich die Soße vor.',
        'Sobald das Wasser kochte, gaben wir den Reis hinein.',
        'Anschließend haben wir den Tisch gedeckt und die Gäste begrüßt.',
        'Nach dem Essen saßen wir noch lange zusammen und tranken Tee.'
      ],
      fragen: [
        { s: 'Was machten sie vor dem Kochen?', o: ['Sie kauften auf dem Markt ein.', 'Sie tranken Tee.', 'Sie begrüßten die Gäste.'], a: 0, w: 'vor dem Kochen.' },
        { s: 'Was machte die Frau, während der Mann Gemüse schnitt?', o: ['Sie bereitete die Soße vor.', 'Sie deckte den Tisch.', 'Sie kaufte ein.'], a: 0, w: 'während.' },
        { s: 'Wann kam der Reis ins Wasser?', o: ['sobald das Wasser kochte', 'vor dem Einkauf', 'nach dem Essen'], a: 0, w: 'sobald.' },
        { s: 'Was taten sie nach dem Essen?', o: ['Sie saßen zusammen und tranken Tee.', 'Sie gingen schlafen.', 'Sie kochten weiter.'], a: 0, w: 'nach dem Essen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: '___ des Konzerts war es sehr laut.', o: ['Während', 'Währenddessen', 'Als'], a: 0, w: 'Präposition + G.' },
    { typ: 'mc', s: 'Er duschte. ___ frühstückte er.', o: ['Anschließend', 'Nachdem', 'Nach'], a: 0, w: 'Adverb.' },
    { typ: 'mc', s: '___ sie die Nachricht gelesen hatte, weinte sie.', o: ['Nachdem', 'Nach', 'Danach'], a: 0, w: 'Konnektor.' },
    { typ: 'mc', s: '___ seiner Krankheit arbeitet er nicht mehr.', o: ['Seit', 'Seitdem', 'Bis'], a: 0, w: 'seit + Dativ.' },
    { typ: 'mc', s: 'Sie zog nach Köln. ___ arbeitet sie dort.', o: ['Seitdem', 'Seit', 'Bevor'], a: 0, w: 'Adverb.' },
    { typ: 'mc', s: '___ der Abreise packen wir die Koffer.', o: ['Vor', 'Bevor', 'Vorher'], a: 0, w: 'Präposition.' },
    { typ: 'mc', s: 'Wir reisen ab. ___ packen wir die Koffer.', o: ['Vorher', 'Vor', 'Bevor'], a: 0, w: 'Adverb.' },
    { typ: 'mc', s: '___ ich in Rente gehe, möchte ich reisen.', o: ['Bevor', 'Vor', 'Vorher'], a: 0, w: 'Konnektor.' },
    { typ: 'mc', s: '___ meiner Ankunft rufe ich dich an. (gleich danach)', o: ['Nach', 'Nachdem', 'Danach'], a: 0, w: 'Präposition.' },
    { typ: 'mc', s: '___ ich Zeit habe, helfe ich dir. (jedes Mal)', o: ['Wenn', 'Als', 'Bei'], a: 0, w: 'wenn.' },
    { typ: 'mc', s: '___ ich Kind war, spielte ich viel Fußball.', o: ['Als', 'Wenn', 'Während'], a: 0, w: 'als.' },
    { typ: 'mc', s: 'Warte hier, ___ ich zurückkomme.', o: ['bis', 'bis dahin', 'seit'], a: 0, w: 'Konnektor bis.' },
    { typ: 'luecke', s: '___ dem Frühstück putze ich die Zähne. (danach)', a: ['Nach'], w: 'Nach.' },
    { typ: 'luecke', s: '___ des Urlaubs habe ich viel gelesen. (in der Zeit)', a: ['Während'], w: 'Während.' },
    { typ: 'luecke', s: '___ wir essen, waschen wir die Hände. (vorher)', a: ['Bevor'], w: 'Bevor.' },
    { typ: 'luecke', s: 'Ich lerne, ___ gehe ich schlafen. (Adverb, danach)', a: ['danach', 'anschließend', 'dann'], w: 'danach.' },
    { typ: 'luecke', s: '___ ich hier wohne, fühle ich mich wohl. (Konnektor, Beginn)', a: ['Seit', 'Seitdem'], w: 'Seit.' },
    { typ: 'luecke', s: '___ der Bus kommt, steige ich ein. (sofort wenn)', a: ['Sobald'], w: 'Sobald.' },
    { typ: 'luecke', s: 'Die Party beginnt um acht. ___ dahin muss alles fertig sein.', a: ['Bis'], w: 'Bis dahin.' },
    { typ: 'luecke', s: '___ der Arbeit trinke ich oft Kaffee. (gleichzeitig, bei + dem)', a: ['Bei'], w: 'Bei der Arbeit.' }
  ]
};
