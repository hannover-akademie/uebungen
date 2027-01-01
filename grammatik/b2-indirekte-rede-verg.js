/* Grammatiktrainer – Modul Indirekte Rede: Vergangenheit und Zukunft (B2)
   Vergangenheit: habe/sei + Partizip II (Ersatz: hätten/wären + Partizip II); Zukunft: werde + Infinitiv (Ersatz: würden); Passiv: sei … worden; Modalverb: habe … müssen */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-indirekte-rede-verg'] = {
  id: 'b2-indirekte-rede-verg', titel: 'Indirekte Rede: Vergangenheit und Zukunft', ar: 'الكلام المنقول في الماضي والمستقبل', niveau: 'B2',
  intro: 'في الكلام المنقول لا يوجد إلّا شكل واحد للماضي: habe/sei + Partizip II، مهما كان الأصل Präteritum أو Perfekt أو Plusquamperfekt. للمستقبل: werde + مصدر. وإذا كان الشكل مثل Indikativ نستخدم hätten / wären / würden.',
  tabVerben: ['🕰️', 'الأفعال'],
  tabPraep: ['🔁', 'التحويل'],
  verbenTitel: 'Vergangenheit im Konjunktiv I',
  verbenAr: 'الماضي في Konjunktiv I',
  verbenText: 'العمود الثالث: الشكل مع er/sie/es.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Zeitform → indirekte Rede',
  praepAr: 'الزمن ← الكلام المنقول',
  praepSvg: 'zeiten',
  hoerenInfo: 'استمع إلى التقرير، وانتبه إلى الماضي في الكلام المنقول. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Eine Vergangenheit', ar: 'ماضٍ واحد فقط', svg: 'zeiten',
      text: 'Präteritum وPerfekt وPlusquamperfekt تصبح كلّها في الكلام المنقول: habe / sei + Partizip II.',
      bsp: [['„Ich war krank.“ → Er sagt, er **sei** krank **gewesen**.', 'يقول إنّه كان مريضًا.'],
            ['„Ich habe das Buch gelesen.“ → Sie sagt, sie **habe** das Buch **gelesen**.', 'تقول إنّها قرأت الكتاب.'],
            ['„Wir hatten schon gegessen.“ → Sie sagen, sie **hätten** schon **gegessen**.', 'يقولون إنّهم كانوا قد أكلوا.']] },
    { titel: 'haben oder sein?', ar: 'haben أم sein؟', svg: 'perf-sein',
      text: 'نختار habe أو sei كما في Perfekt: أفعال الحركة وتغيّر الحالة مع sein، والباقي مع haben.',
      bsp: [['Er sagt, er **sei** nach Kairo **geflogen**.', 'يقول إنّه سافر بالطائرة إلى القاهرة.'],
            ['Sie sagt, sie **habe** lange **geschlafen**.', 'تقول إنّها نامت طويلًا.']] },
    { titel: 'Zukunft', ar: 'المستقبل', svg: '',
      text: 'المستقبل: werde + مصدر. في الجمع (sie werden = Indikativ) نستخدم würden + مصدر.',
      bsp: [['„Ich werde dich anrufen.“ → Er sagt, er **werde** mich **anrufen**.', 'يقول إنّه سيتّصل بي.'],
            ['„Wir kommen morgen.“ → Sie sagen, sie **würden** morgen **kommen**.', 'يقولون إنّهم سيأتون غدًا.']] },
    { titel: 'Ersatzformen', ar: 'الأشكال البديلة', svg: '',
      text: 'مع ich وwir وsie (الجمع) يكون habe / haben مثل Indikativ، فنستخدم hätte / hätten. أمّا sei فهو واضح دائمًا.',
      bsp: [['Die Kinder sagen, sie **hätten** nichts **gesehen**.', 'الأطفال يقولون إنّهم لم يروا شيئًا.'],
            ['Die Gäste sagen, sie **seien** zu spät **gekommen**.', 'الضيوف يقولون إنّهم جاؤوا متأخّرين.']] },
    { titel: 'Passiv und Modalverben', ar: 'المبني للمجهول وأفعال الصيغة', svg: '',
      text: 'المجهول في الماضي: sei + Partizip II + worden. فعل الصيغة في الماضي: habe + مصدر + مصدر فعل الصيغة.',
      bsp: [['Laut Polizei **sei** der Dieb **festgenommen worden**.', 'حسب الشرطة تمّ القبض على اللصّ.'],
            ['Er sagt, er **habe** länger **arbeiten müssen**.', 'يقول إنّه اضطرّ إلى العمل مدّة أطول.']] }
  ],

  tabellen: [
    { titel: 'Zeitformen', ar: 'الأزمنة',
      kopf: ['direkte Rede', 'indirekte Rede'],
      zeilen: [['Präsens: Ich arbeite.', 'er arbeite'], ['Präteritum: Ich arbeitete.', 'er habe gearbeitet'], ['Perfekt: Ich habe gearbeitet.', 'er habe gearbeitet'], ['Plusquamperfekt: Ich hatte gearbeitet.', 'er habe gearbeitet'], ['Futur: Ich werde arbeiten.', 'er werde arbeiten'], ['Präteritum: Ich ging.', 'er sei gegangen']] },
    { titel: 'Ersatzformen im Plural', ar: 'البدائل في الجمع',
      kopf: ['direkte Rede', 'Konj. I = Indikativ?', 'indirekte Rede'],
      zeilen: [['Wir haben gewartet.', 'ja (sie haben)', 'sie hätten gewartet'], ['Wir sind gefahren.', 'nein (sie seien)', 'sie seien gefahren'], ['Wir werden kommen.', 'ja (sie werden)', 'sie würden kommen'], ['Wir mussten warten.', 'ja (sie haben)', 'sie hätten warten müssen']] }
  ],

  // [Verb, Arabisch, Form (er), Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['sein', 'كان', 'er sei gewesen', 'Er sagt, er **sei** im Urlaub **gewesen**.', 'يقول إنّه كان في إجازة.'],
      ['haben', 'كان لديه', 'er habe gehabt', 'Sie sagt, sie **habe** Fieber **gehabt**.', 'تقول إنّه كانت عندها حمّى.'],
      ['fahren', 'سافر', 'er sei gefahren', 'Er sagt, er **sei** mit dem Zug **gefahren**.', 'يقول إنّه سافر بالقطار.'],
      ['kaufen', 'اشترى', 'er habe gekauft', 'Sie sagt, sie **habe** ein Auto **gekauft**.', 'تقول إنّها اشترت سيّارة.'],
      ['vergessen', 'نسي', 'er habe vergessen', 'Er sagt, er **habe** den Termin **vergessen**.', 'يقول إنّه نسي الموعد.'],
      ['kommen', 'جاء', 'er sei gekommen', 'Sie sagt, sie **sei** gestern **gekommen**.', 'تقول إنّها جاءت أمس.']
    ],
    b2: [
      ['passieren', 'حدث', 'es sei passiert', 'Der Zeuge sagt, der Unfall **sei** um 8 Uhr **passiert**.', 'الشاهد يقول إنّ الحادث وقع في الثامنة.'],
      ['sehen', 'رأى', 'er habe gesehen', 'Die Nachbarin sagt, sie **habe** nichts **gesehen**.', 'الجارة تقول إنّها لم ترَ شيئًا.'],
      ['festnehmen (Passiv)', 'قُبض عليه', 'er sei festgenommen worden', 'Laut Polizei **sei** ein Mann **festgenommen worden**.', 'حسب الشرطة تمّ القبض على رجل.'],
      ['müssen (Vergangenheit)', 'اضطرّ', 'er habe … müssen', 'Er sagt, er **habe** lange **warten müssen**.', 'يقول إنّه اضطرّ إلى الانتظار طويلًا.'],
      ['steigen', 'ارتفع', 'er sei gestiegen', 'Der Bericht sagt, die Zahl **sei** stark **gestiegen**.', 'التقرير يقول إنّ العدد ارتفع كثيرًا.'],
      ['werden (Futur)', 'سوف', 'er werde …', 'Die Firma teilt mit, sie **werde** 100 Stellen **schaffen**.', 'الشركة تعلن أنّها ستوفّر 100 وظيفة.'],
      ['entscheiden', 'قرّر', 'er habe entschieden', 'Das Gericht sagt, es **habe** noch nicht **entschieden**.', 'المحكمة تقول إنّها لم تقرّر بعد.'],
      ['bauen (Passiv)', 'بُني', 'es sei gebaut worden', 'Man sagt, die Brücke **sei** 1950 **gebaut worden**.', 'يقال إنّ الجسر بُني عام 1950.']
    ]
  },

  // [Zeitform, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Präsens', 'المضارع', 'Er sagt, er arbeite.', 'يقول إنّه يعمل.', '▶️', 'Konj. I Präsens'],
    ['Präteritum / Perfekt', 'الماضي', 'Er sagt, er habe gearbeitet.', 'يقول إنّه عمل.', '⏪', 'habe / sei + Partizip II'],
    ['Plusquamperfekt', 'الماضي التامّ', 'Er sagt, er sei schon gegangen.', 'يقول إنّه كان قد ذهب.', '⏮️', 'auch habe / sei + Partizip II'],
    ['Futur', 'المستقبل', 'Er sagt, er werde kommen.', 'يقول إنّه سيأتي.', '⏩', 'werde + Infinitiv'],
    ['Passiv Vergangenheit', 'مجهول ماضٍ', 'Es sei repariert worden.', 'قيل إنّه أُصلح.', '🔧', 'sei + Partizip II + worden'],
    ['Plural-Ersatz', 'بديل الجمع', 'Sie sagen, sie hätten gewartet.', 'يقولون إنّهم انتظروا.', '🔄', 'hätten / würden']
  ],
  praepHinweis: 'انتبه: لا نقول „er hätte gearbeitet“ إذا كان Konjunktiv I واضحًا (er habe gearbeitet). البديل فقط إذا كان Konjunktiv I مثل Indikativ.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Form?', ar: 'أيّ شكل؟', niveau: 'B2', items: [
      { s: '„Ich war müde.“ → Er sagt, er ___ müde gewesen.', o: ['sei', 'habe', 'wäre'], a: 0, w: 'sein ← sei gewesen.' },
      { s: '„Ich habe gekocht.“ → Sie sagt, sie ___ gekocht.', o: ['habe', 'sei', 'hat'], a: 0, w: 'haben ← habe.' },
      { s: '„Wir sind spät angekommen.“ → Sie sagen, sie ___ spät angekommen.', o: ['seien', 'hätten', 'sind'], a: 0, w: 'sein, Plural: seien (klar).' },
      { s: '„Wir haben nichts gehört.“ → Sie sagen, sie ___ nichts gehört.', o: ['hätten', 'haben', 'seien'], a: 0, w: 'haben = Indikativ ← hätten.' },
      { s: '„Ich werde morgen anrufen.“ → Er sagt, er ___ morgen anrufen.', o: ['werde', 'wird', 'würde gewesen'], a: 0, w: 'Futur ← werde.' },
      { s: '„Ich ging nach Hause.“ → Sie sagt, sie ___ nach Hause gegangen.', o: ['sei', 'habe', 'ist'], a: 0, w: 'gehen ← sein.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze die Form', ar: 'أكمل الشكل', niveau: 'B2', items: [
      { s: 'Er sagt, er ___ gestern im Kino gewesen. (sein)', a: ['sei'], w: 'sei.' },
      { s: 'Sie sagt, sie ___ den Brief schon geschrieben. (haben)', a: ['habe'], w: 'habe.' },
      { s: 'Die Schüler sagen, sie ___ die Hausaufgaben vergessen. (haben, Ersatz)', a: ['hätten'], w: 'hätten.' },
      { s: 'Laut Polizei ___ niemand verletzt worden. (sein)', a: ['sei'], w: 'Passiv: sei … worden.' },
      { s: 'Er sagt, er ___ lange warten müssen. (haben)', a: ['habe'], w: 'habe … müssen.' },
      { s: 'Sie sagen, sie ___ nächste Woche kommen. (werden, Ersatz)', a: ['würden'], w: 'würden.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'Direkt → indirekt', ar: 'مباشر ← منقول', niveau: 'B2', items: [
      { s: '„Der Zug hatte Verspätung.“', o: ['Er sagt, der Zug habe Verspätung gehabt.', 'Er sagt, der Zug hatte Verspätung gehabt.', 'Er sagt, der Zug sei Verspätung gehabt.'], a: 0, w: 'habe gehabt.' },
      { s: '„Ich bin in Kairo geboren.“', o: ['Sie sagt, sie sei in Kairo geboren.', 'Sie sagt, sie habe in Kairo geboren.', 'Sie sagt, sie wäre in Kairo geboren worden gewesen.'], a: 0, w: 'sei geboren.' },
      { s: '„Das Haus wurde renoviert.“', o: ['Er sagt, das Haus sei renoviert worden.', 'Er sagt, das Haus habe renoviert worden.', 'Er sagt, das Haus sei renoviert geworden.'], a: 0, w: 'Passiv: sei … worden.' },
      { s: '„Ich musste arbeiten.“', o: ['Er sagt, er habe arbeiten müssen.', 'Er sagt, er sei arbeiten müssen.', 'Er sagt, er habe arbeiten gemusst.'], a: 0, w: 'habe + Infinitiv + müssen.' },
      { s: '„Wir werden helfen.“', o: ['Sie sagen, sie würden helfen.', 'Sie sagen, sie werden helfen gewesen.', 'Sie sagen, sie seien helfen.'], a: 0, w: 'würden.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Er', 'sagt,', 'er', 'sei', 'krank', 'gewesen'], p: '.', alt: [], ar: 'يقول إنّه كان مريضًا.', g: 'sei … gewesen.' },
      { w: ['Sie', 'sagt,', 'sie', 'habe', 'nichts', 'gesehen'], p: '.', alt: [], ar: 'تقول إنّها لم ترَ شيئًا.', g: 'habe … gesehen.' },
      { w: ['Laut', 'Polizei', 'sei', 'der', 'Dieb', 'gefasst', 'worden'], p: '.', alt: [], ar: 'حسب الشرطة تمّ القبض على اللصّ.', g: 'sei … worden.' },
      { w: ['Er', 'sagt,', 'er', 'werde', 'uns', 'helfen'], p: '.', alt: [], ar: 'يقول إنّه سيساعدنا.', g: 'werde + Infinitiv.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Er sagt, er habe nach Berlin gefahren.', f: 3, k: 'sei', w: 'fahren ← sei.' },
      { s: 'Sie sagt, sie sei einen Kuchen gebacken.', f: 3, k: 'habe', w: 'backen ← habe.' },
      { s: 'Die Kinder sagen, sie haben nichts gegessen.', f: 4, k: 'hätten', w: 'Ersatzform ← hätten.' },
      { s: 'Laut Bericht sei die Straße gesperrt geworden.', f: 6, k: 'worden', w: 'Passiv Perfekt ← worden.' },
      { s: 'Er sagt, er war gestern krank gewesen.', f: 3, k: 'sei', w: 'Konjunktiv I ← sei.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Ein Unfall', ar: 'حادث', niveau: 'B2', stimme: 'm',
      saetze: [
        'Die Polizei berichtet, am Montagmorgen **sei** ein Unfall auf der A2 **passiert**.',
        'Ein Lkw **sei** gegen ein Auto **gefahren**.',
        'Der Fahrer des Autos **sei** leicht **verletzt worden**.',
        'Ein Zeuge sagte, der Lkw **sei** zu schnell **gewesen**.',
        'Die Autobahn **werde** bis zum Nachmittag gesperrt bleiben.'
      ],
      fragen: [
        { s: 'Wann war der Unfall?', o: ['am Montagmorgen', 'am Sonntagabend', 'am Freitag'], a: 0, w: 'Montagmorgen.' },
        { s: 'Was ist passiert?', o: ['Ein Lkw ist gegen ein Auto gefahren.', 'Zwei Busse sind zusammengestoßen.', 'Ein Fahrrad ist umgefallen.'], a: 0, w: 'Lkw gegen Auto.' },
        { s: 'Wie geht es dem Autofahrer?', o: ['Er ist leicht verletzt.', 'Er ist unverletzt.', 'Er ist schwer verletzt.'], a: 0, w: 'leicht verletzt.' },
        { s: 'Was sagte der Zeuge?', o: ['Der Lkw war zu schnell.', 'Das Auto war zu schnell.', 'Es hat geregnet.'], a: 0, w: 'Lkw zu schnell.' }
      ] },
    { id: 'h2', titel: 'Das Gespräch mit dem Chef', ar: 'الحديث مع المدير', niveau: 'B2', stimme: 'w',
      saetze: [
        'Mein Kollege erzählte, er **habe** gestern mit dem Chef **gesprochen**.',
        'Der Chef **habe** gesagt, die Firma **sei** im letzten Jahr stark **gewachsen**.',
        'Deshalb **werde** man im Sommer zehn neue Mitarbeiter einstellen.',
        'Außerdem **habe** der Chef versprochen, alle **würden** mehr Geld bekommen.',
        'Mein Kollege meinte, er **sei** sehr froh **gewesen**.'
      ],
      fragen: [
        { s: 'Mit wem hat der Kollege gesprochen?', o: ['mit dem Chef', 'mit einem Kunden', 'mit der Sekretärin'], a: 0, w: 'Chef.' },
        { s: 'Wie war das letzte Jahr für die Firma?', o: ['Sie ist stark gewachsen.', 'Sie hat Geld verloren.', 'Es war normal.'], a: 0, w: 'gewachsen.' },
        { s: 'Wie viele neue Mitarbeiter kommen?', o: ['zehn', 'zwei', 'hundert'], a: 0, w: 'zehn.' },
        { s: 'Was hat der Chef versprochen?', o: ['mehr Geld', 'mehr Urlaub', 'ein neues Büro'], a: 0, w: 'mehr Geld.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: '„Ich war im Urlaub.“ → Er sagt, er ___ im Urlaub gewesen.', o: ['sei', 'habe', 'war'], a: 0, w: 'sei.' },
    { typ: 'mc', s: '„Ich habe Fußball gespielt.“ → Er sagt, er ___ Fußball gespielt.', o: ['habe', 'sei', 'hätte gewesen'], a: 0, w: 'habe.' },
    { typ: 'mc', s: '„Wir haben das nicht gewusst.“ → Sie sagen, sie ___ das nicht gewusst.', o: ['hätten', 'haben', 'habe'], a: 0, w: 'Ersatz.' },
    { typ: 'mc', s: '„Wir sind umgezogen.“ → Sie sagen, sie ___ umgezogen.', o: ['seien', 'hätten', 'sind'], a: 0, w: 'seien.' },
    { typ: 'mc', s: '„Ich werde kommen.“ → Sie sagt, sie ___ kommen.', o: ['werde', 'würde gewesen', 'wird'], a: 0, w: 'werde.' },
    { typ: 'mc', s: '„Das Fenster wurde repariert.“ → Er sagt, das Fenster sei repariert ___.', o: ['worden', 'geworden', 'werden'], a: 0, w: 'worden.' },
    { typ: 'mc', s: '„Ich konnte nicht schlafen.“ → Er sagt, er habe nicht schlafen ___.', o: ['können', 'gekonnt', 'konnte'], a: 0, w: 'Infinitiv + können.' },
    { typ: 'mc', s: '„Ich stand früh auf.“ → Sie sagt, sie ___ früh aufgestanden.', o: ['sei', 'habe', 'stand'], a: 0, w: 'aufstehen ← sein.' },
    { typ: 'mc', s: '„Der Film hatte schon begonnen.“ → Er sagt, der Film ___ schon begonnen.', o: ['habe', 'sei', 'hatte'], a: 0, w: 'beginnen ← haben.' },
    { typ: 'mc', s: '„Wir werden bald heiraten.“ → Sie sagen, sie ___ bald heiraten.', o: ['würden', 'werden', 'werde'], a: 0, w: 'würden.' },
    { typ: 'mc', s: '„Ich bin gestern angekommen.“ → Er sagt, er sei gestern ___.', o: ['angekommen', 'ankommen', 'angekommt'], a: 0, w: 'Partizip II.' },
    { typ: 'mc', s: '„Ich habe die Prüfung bestanden.“ → Sie sagt, sie ___ die Prüfung bestanden.', o: ['habe', 'sei', 'hat'], a: 0, w: 'habe.' },
    { typ: 'luecke', s: 'Er sagt, er ___ krank gewesen. (sein)', a: ['sei'], w: 'sei.' },
    { typ: 'luecke', s: 'Sie sagt, sie ___ das Auto verkauft. (haben)', a: ['habe'], w: 'habe.' },
    { typ: 'luecke', s: 'Die Nachbarn sagen, sie ___ nichts gehört. (haben, Ersatz)', a: ['hätten'], w: 'hätten.' },
    { typ: 'luecke', s: 'Laut Polizei sei der Täter festgenommen ___.', a: ['worden'], w: 'worden.' },
    { typ: 'luecke', s: 'Er sagt, er ___ nach Hamburg gefahren. (sein)', a: ['sei'], w: 'sei.' },
    { typ: 'luecke', s: 'Sie sagt, sie ___ morgen anrufen. (werden)', a: ['werde'], w: 'werde.' },
    { typ: 'luecke', s: 'Er sagt, er habe den ganzen Tag arbeiten ___. (müssen)', a: ['müssen'], w: 'müssen.' },
    { typ: 'luecke', s: 'Sie sagen, sie ___ zu spät gekommen. (sein)', a: ['seien'], w: 'seien.' }
  ]
};
