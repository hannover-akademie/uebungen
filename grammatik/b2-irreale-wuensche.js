/* Grammatiktrainer – Modul Wünsche, irreale Wünsche und irreale Bedingungen (B2–C1)
   wenn … doch / nur, Wunsch ohne wenn (Verb vorn), Ich wünschte, …; irreale Bedingung Gegenwart/Vergangenheit, ohne wenn, gemischte Zeiten */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-irreale-wuensche'] = {
  id: 'b2-irreale-wuensche', titel: 'Wünsche, irreale Wünsche und irreale Bedingungen', ar: 'الأمنيات والشروط غير الواقعية', niveau: 'B2–C1',
  intro: 'نتعلّم في هذا الدرس كيف نعبّر عن أمنية لا تتحقّق («ليت …») وعن شرط غير واقعي («لو … لـ …») في الحاضر وفي الماضي. ونتعلّم أيضًا الصيغة بدون wenn، وخلط الأزمنة.',
  tabVerben: ['🌠', 'أمثلة'],
  tabPraep: ['🔀', 'أنواع الجمل'],
  verbenTitel: 'Typische Wünsche und Bedingungen',
  verbenAr: 'أمنيات وشروط شائعة',
  verbenText: 'العمود الثالث يبيّن النوع: أمنية أو شرط، حاضر أو ماضٍ.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Satztypen',
  praepAr: 'أنواع الجمل',
  praepSvg: 'konj2-wunsch',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى الأمنيات والشروط غير الواقعية. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Irreale Wünsche mit wenn', ar: 'الأمنية مع wenn', svg: 'konj2-wunsch',
      text: 'نبدأ بـ wenn، ونضع doch أو nur أو doch nur، والفعل في الآخر. الجملة تنتهي بعلامة تعجّب.',
      bsp: [['**Wenn** ich **doch** mehr Zeit **hätte**!', 'ليت عندي وقتًا أكثر!'],
            ['**Wenn** es **nur** nicht so kalt **wäre**!', 'ليت الجوّ ليس باردًا هكذا!'],
            ['**Wenn** ich **doch nur** früher **gekommen wäre**!', 'ليتني جئت أبكر!']] },
    { titel: 'Irreale Wünsche ohne wenn', ar: 'الأمنية بدون wenn', svg: 'pos1',
      text: 'بدون wenn يأتي الفعل في البداية: Hätte ich …! Wäre ich …! Würde er …!',
      bsp: [['**Hätte** ich **doch** mehr Geld!', 'ليت عندي مالًا أكثر!'],
            ['**Wäre** ich **nur** nicht so müde!', 'ليتني لست متعبًا هكذا!'],
            ['**Hätte** ich das **doch** früher **gewusst**!', 'ليتني عرفت ذلك من قبل!']] },
    { titel: 'Ich wünschte, …', ar: 'Ich wünschte = أتمنّى لو', svg: '',
      text: 'بعد «Ich wünschte» أو «Ich wollte» نضع جملة رئيسية بـ Konjunktiv II، بدون dass.',
      bsp: [['**Ich wünschte**, ich **könnte** fliegen.', 'أتمنّى لو أستطيع الطيران.'],
            ['**Ich wünschte**, du **wärst** hier.', 'أتمنّى لو كنت هنا.'],
            ['**Ich wünschte**, ich **hätte** mehr gelernt.', 'أتمنّى لو كنت ذاكرت أكثر.']] },
    { titel: 'Irreale Bedingungen', ar: 'الشرط غير الواقعي', svg: 'nebensatz',
      text: 'جملة wenn فيها الشرط، والجملة الرئيسية فيها النتيجة. في الحاضر: hätte / wäre / würde + مصدر. في الماضي: hätte / wäre + اسم المفعول.',
      bsp: [['**Wenn** ich reich **wäre**, **würde** ich die Welt **bereisen**.', 'لو كنت غنيًّا لسافرت حول العالم.'],
            ['**Wenn** du mich **gefragt hättest**, **hätte** ich dir **geholfen**.', 'لو سألتني لساعدتك.'],
            ['Ich **würde** mitkommen, **wenn** ich Zeit **hätte**.', 'كنت سآتي معك لو عندي وقت.']] },
    { titel: 'Bedingung ohne wenn', ar: 'الشرط بدون wenn', svg: '',
      text: 'يمكن حذف wenn، فيأتي الفعل في البداية. وغالبًا تبدأ الجملة الثانية بـ dann أو so.',
      bsp: [['**Hätte** ich Zeit, (dann) **würde** ich kommen.', 'لو عندي وقت لأتيت.'],
            ['**Wäre** das Wetter besser **gewesen**, **wären** wir **geblieben**.', 'لو كان الطقس أفضل لبقينا.']] },
    { titel: 'Gemischte Zeiten', ar: 'خلط الأزمنة', svg: 'temp-strahl',
      text: 'أحيانًا يكون الشرط في الماضي والنتيجة في الحاضر، أو العكس.',
      bsp: [['**Wenn** ich Medizin **studiert hätte**, **wäre** ich jetzt Ärztin.', 'لو درست الطب لكنت الآن طبيبة.'],
            ['**Wenn** ich nicht so schüchtern **wäre**, **hätte** ich sie gestern **angesprochen**.', 'لو لم أكن خجولًا لكلّمتها أمس.']] }
  ],

  tabellen: [
    { titel: 'Wunsch: drei Formen', ar: 'الأمنية: ثلاث صيغ',
      kopf: ['Form', 'Gegenwart', 'Vergangenheit'],
      zeilen: [['mit wenn', 'Wenn ich doch Zeit hätte!', 'Wenn ich doch Zeit gehabt hätte!'], ['ohne wenn', 'Hätte ich doch Zeit!', 'Hätte ich doch Zeit gehabt!'], ['Ich wünschte, …', 'Ich wünschte, ich hätte Zeit.', 'Ich wünschte, ich hätte Zeit gehabt.']] },
    { titel: 'Real oder irreal?', ar: 'واقعي أم غير واقعي؟',
      kopf: ['', 'Satz', 'Bedeutung'],
      zeilen: [['real', 'Wenn ich Zeit habe, komme ich.', 'ممكن أن يحدث'], ['irreal (jetzt)', 'Wenn ich Zeit hätte, würde ich kommen.', 'ليس عندي وقت'], ['irreal (früher)', 'Wenn ich Zeit gehabt hätte, wäre ich gekommen.', 'لم يكن عندي وقت']] }
  ],

  // [Satz, Arabisch, Typ, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['Wenn ich doch … hätte!', 'ليت عندي …!', 'Wunsch Gegenwart', 'Wenn ich **doch** ein Auto **hätte**!', 'ليت عندي سيارة!'],
      ['Wenn ich doch … wäre!', 'ليتني كنت …!', 'Wunsch Gegenwart', 'Wenn ich **doch** schon im Urlaub **wäre**!', 'ليتني الآن في الإجازة!'],
      ['Wenn … könnte!', 'ليت … يستطيع!', 'Wunsch Gegenwart', 'Wenn ich **nur** besser Deutsch sprechen **könnte**!', 'ليتني أتكلّم الألمانية أفضل!'],
      ['Wenn …, würde ich …', 'لو … لـ …', 'Bedingung Gegenwart', 'Wenn ich Zeit hätte, **würde** ich dich **besuchen**.', 'لو عندي وقت لزرتك.'],
      ['Wenn …, wäre …', 'لو … لكان …', 'Bedingung Gegenwart', 'Wenn du hier wärst, **wäre** alles einfacher.', 'لو كنت هنا لكان كل شيء أسهل.'],
      ['Ich würde …, wenn …', 'كنت سـ … لو …', 'Bedingung Gegenwart', 'Ich **würde** helfen, wenn ich **könnte**.', 'كنت سأساعد لو أستطيع.']
    ],
    b2: [
      ['Hätte ich doch …!', 'ليت عندي …!', 'Wunsch ohne wenn', '**Hätte** ich **doch** mehr Geduld!', 'ليت عندي صبرًا أكثر!'],
      ['Wäre ich nur …!', 'ليتني …!', 'Wunsch ohne wenn', '**Wäre** ich **nur** zu Hause geblieben!', 'ليتني بقيت في البيت!'],
      ['Ich wünschte, …', 'أتمنّى لو …', 'Wunsch', 'Ich **wünschte**, ich **hätte** mehr Freizeit.', 'أتمنّى لو كان عندي وقت فراغ أكثر.'],
      ['Wenn … hätte, hätte …', 'لو … لـ … (ماضٍ)', 'Bedingung Vergangenheit', 'Wenn ich das **gewusst hätte**, **hätte** ich dich **gewarnt**.', 'لو عرفت ذلك لحذّرتك.'],
      ['Wenn … wäre, wäre …', 'لو … لـ … (ماضٍ)', 'Bedingung Vergangenheit', 'Wenn der Zug pünktlich **gewesen wäre**, **wären** wir rechtzeitig **angekommen**.', 'لو كان القطار في موعده لوصلنا في الوقت.'],
      ['Hätte …, (dann) …', 'لو … (بدون wenn)', 'Bedingung ohne wenn', '**Hätte** ich Zeit, **würde** ich mitkommen.', 'لو عندي وقت لأتيت معك.'],
      ['Wenn … hätte, wäre … jetzt', 'لو … (ماضٍ) لكان … الآن', 'gemischt', 'Wenn ich gespart **hätte**, **wäre** ich jetzt nicht pleite.', 'لو ادّخرت لما كنت الآن مفلسًا.'],
      ['Wenn … nicht gewesen wäre, …', 'لولا …', 'Bedingung Vergangenheit', 'Wenn du nicht **gewesen wärst**, **hätte** ich es nicht **geschafft**.', 'لولاك ما نجحت.']
    ]
  },

  // [Satztyp, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Wunsch mit wenn', 'أمنية مع wenn', '**Wenn** ich **doch** Zeit **hätte**!', 'ليت عندي وقت!', '🌠', 'Verb am Ende, doch / nur'],
    ['Wunsch ohne wenn', 'أمنية بدون wenn', '**Hätte** ich **doch** Zeit!', 'ليت عندي وقت!', '⭐', 'Verb auf Position 1'],
    ['Ich wünschte, …', 'أتمنّى لو', 'Ich **wünschte**, ich **hätte** Zeit.', 'أتمنّى لو عندي وقت.', '💭', 'ohne dass'],
    ['Bedingung Gegenwart', 'شرط في الحاضر', 'Wenn ich Zeit **hätte**, **würde** ich kommen.', 'لو عندي وقت لأتيت.', '🔁', 'hätte / wäre / würde'],
    ['Bedingung Vergangenheit', 'شرط في الماضي', 'Wenn ich Zeit **gehabt hätte**, **wäre** ich **gekommen**.', 'لو كان عندي وقت لأتيت.', '🕰️', 'hätte / wäre + Partizip II'],
    ['Bedingung ohne wenn', 'شرط بدون wenn', '**Hätte** ich Zeit, **würde** ich kommen.', 'لو عندي وقت لأتيت.', '↪️', 'Verb auf Position 1']
  ],
  praepHinweis: 'في الأمنية لا ننسى doch أو nur وعلامة التعجّب. بعد Ich wünschte تأتي جملة رئيسية بدون dass.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Wähle die richtige Form', ar: 'اختر الصيغة الصحيحة', niveau: 'B2', items: [
      { s: 'Wenn ich doch mehr Zeit ___!', o: ['hätte', 'habe', 'hatte'], a: 0, w: 'Wunsch ← Konjunktiv II.' },
      { s: '___ ich nur nicht so müde!', o: ['Wäre', 'Bin', 'War'], a: 0, w: 'Wunsch ohne wenn ← Wäre.' },
      { s: 'Ich wünschte, du ___ hier.', o: ['wärst', 'bist', 'seist'], a: 0, w: 'Ich wünschte ← Konjunktiv II.' },
      { s: 'Wenn ich reich wäre, ___ ich ein Haus kaufen.', o: ['würde', 'werde', 'wurde'], a: 0, w: 'würde + Infinitiv.' },
      { s: 'Wenn er gelernt hätte, ___ er die Prüfung bestanden.', o: ['hätte', 'wäre', 'würde'], a: 0, w: 'bestehen ← hätte.' },
      { s: 'Wenn wir früher losgefahren wären, ___ wir pünktlich angekommen.', o: ['wären', 'hätten', 'würden'], a: 0, w: 'ankommen ← wären.' },
      { s: 'Hätte ich das gewusst, ___ ich nicht gekommen.', o: ['wäre', 'hätte', 'würde'], a: 0, w: 'kommen ← wäre.' },
      { s: 'Wenn ich Medizin studiert hätte, ___ ich jetzt Arzt.', o: ['wäre', 'hätte', 'würde'], a: 0, w: 'gemischt: jetzt ← wäre.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Schreibe den Wunsch', ar: 'اكتب الأمنية بالصيغة الصحيحة', niveau: 'B2', items: [
      { s: 'Ich habe kein Auto. → Wenn ich doch ein Auto ___!', a: ['hätte'], w: 'haben ← hätte.' },
      { s: 'Es regnet so viel. → Wenn es doch nicht so viel ___ würde! (regnen)', a: ['regnen'], w: 'würde + Infinitiv: regnen.' },
      { s: 'Ich bin krank. → ___ ich doch gesund!', a: ['Wäre', 'wäre'], w: 'Wunsch ohne wenn ← Wäre.' },
      { s: 'Ich kann nicht schwimmen. → Ich wünschte, ich ___ schwimmen.', a: ['könnte'], w: 'können ← könnte.' },
      { s: 'Ich habe den Bus verpasst. → Hätte ich ihn doch nicht ___!', a: ['verpasst'], w: 'Vergangenheit ← verpasst.' },
      { s: 'Ich bin nicht mitgefahren. → Wäre ich doch ___!', a: ['mitgefahren'], w: 'mitfahren ← mitgefahren.' }
    ] },
    { id: 'u3', typ: 'satzbau', titel: 'Bilde irreale Bedingungen', ar: 'رتّب جمل الشرط غير الواقعي', niveau: 'B2', items: [
      { w: ['Wenn', 'ich', 'Zeit', 'hätte,', 'würde', 'ich', 'mitkommen'], p: '.', alt: [], ar: 'لو عندي وقت لأتيت معك.', g: 'Wenn … hätte, würde ich …' },
      { w: ['Hätte', 'ich', 'mehr', 'Geld,', 'würde', 'ich', 'reisen'], p: '.', alt: [], ar: 'لو عندي مال أكثر لسافرت.', g: 'ohne wenn: Verb zuerst.' },
      { w: ['Wenn', 'du', 'gefragt', 'hättest,', 'hätte', 'ich', 'geholfen'], p: '.', alt: [], ar: 'لو سألت لساعدت.', g: 'Vergangenheit.' },
      { w: ['Ich', 'wünschte,', 'ich', 'wäre', 'am', 'Meer'], p: '.', alt: [], ar: 'أتمنّى لو كنت عند البحر.', g: 'Ich wünschte, + Hauptsatz.' },
      { w: ['Wäre', 'ich', 'doch', 'zu', 'Hause', 'geblieben'], p: '!', alt: [], ar: 'ليتني بقيت في البيت!', g: 'Wunsch ohne wenn, Vergangenheit.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'Real oder irreal?', ar: 'واقعي أم غير واقعي؟', niveau: 'B2', items: [
      { s: 'Wenn ich morgen Zeit habe, rufe ich dich an.', o: ['real', 'irreal'], a: 0, w: 'Indikativ = möglich.' },
      { s: 'Wenn ich Flügel hätte, würde ich fliegen.', o: ['irreal', 'real'], a: 0, w: 'Konjunktiv II = nicht wirklich.' },
      { s: 'Wenn es regnet, bleiben wir zu Hause.', o: ['real', 'irreal'], a: 0, w: 'Indikativ.' },
      { s: 'Wenn du angerufen hättest, wäre ich gekommen.', o: ['irreal', 'real'], a: 0, w: 'Vergangenheit, nicht passiert.' },
      { s: 'Wäre das Wetter schön, könnten wir grillen.', o: ['irreal', 'real'], a: 0, w: 'Konjunktiv II ohne wenn.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Wenn ich mehr Zeit habe, wäre ich glücklicher.', f: 4, k: 'hätte', w: 'irreal ← hätte.' },
      { s: 'Ich wünschte, ich kann besser kochen.', f: 3, k: 'könnte', w: 'Ich wünschte + Konjunktiv II.' },
      { s: 'Wenn ich das gewusst hätte, würde ich dich gestern gewarnt.', f: 5, k: 'hätte', w: 'Vergangenheit ← hätte … gewarnt.' },
      { s: 'Hätte ich Zeit, ich würde dich besuchen.', f: 3, k: 'würde ich', w: 'nach dem Nebensatz: Verb zuerst.' },
      { s: 'Wenn wir früher losgegangen hätten, wären wir pünktlich gewesen.', f: 4, k: 'wären', w: 'losgehen ← sein.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Träume eines Studenten', ar: 'أحلام طالب', niveau: 'B2', stimme: 'm',
      saetze: [
        'Ich studiere Informatik und arbeite nebenbei in einem Café.',
        '**Wenn** ich mehr Geld **hätte**, **müsste** ich nicht so viel arbeiten.',
        'Dann **hätte** ich mehr Zeit für das Studium und **würde** bessere Noten **bekommen**.',
        '**Hätte** ich **doch** früher ein Stipendium **beantragt**!',
        '**Ich wünschte**, ich **könnte** im nächsten Semester ein Praktikum in Berlin machen.'
      ],
      fragen: [
        { s: 'Was studiert der Mann?', o: ['Informatik', 'Medizin', 'Wirtschaft'], a: 0, w: 'Ich studiere Informatik.' },
        { s: 'Was würde er machen, wenn er mehr Geld hätte?', o: ['weniger arbeiten', 'eine Reise machen', 'ein Auto kaufen'], a: 0, w: 'nicht so viel arbeiten.' },
        { s: 'Was bedauert er?', o: ['dass er kein Stipendium beantragt hat', 'dass er Informatik studiert', 'dass er im Café arbeitet'], a: 0, w: 'Hätte ich doch früher ein Stipendium beantragt!' },
        { s: 'Was wünscht er sich?', o: ['ein Praktikum in Berlin', 'eine neue Wohnung', 'einen neuen Job im Café'], a: 0, w: 'ein Praktikum in Berlin.' }
      ] },
    { id: 'h2', titel: 'Ein verpasstes Konzert', ar: 'حفلة فاتت', niveau: 'B2', stimme: 'w',
      saetze: [
        'Letzte Woche hat meine Lieblingsband in Hannover gespielt.',
        'Leider habe ich zu spät von dem Konzert erfahren.',
        '**Wenn** ich es früher **gewusst hätte**, **hätte** ich sofort Karten **gekauft**.',
        '**Wäre** ich **doch nur** auf der Seite der Band **gewesen**!',
        '**Wenn** ich die Band gesehen **hätte**, **wäre** ich jetzt immer noch glücklich.'
      ],
      fragen: [
        { s: 'Wo hat die Band gespielt?', o: ['in Hannover', 'in Berlin', 'in Hamburg'], a: 0, w: 'in Hannover.' },
        { s: 'Warum war die Frau nicht beim Konzert?', o: ['Sie hat zu spät davon erfahren.', 'Sie war krank.', 'Die Karten waren zu teuer.'], a: 0, w: 'zu spät erfahren.' },
        { s: 'Was hätte sie gemacht, wenn sie es früher gewusst hätte?', o: ['Karten gekauft', 'die Band angerufen', 'eine Party gemacht'], a: 0, w: 'sofort Karten gekauft.' },
        { s: 'Welcher Satz mischt Vergangenheit und Gegenwart?', o: ['Wenn ich die Band gesehen hätte, wäre ich jetzt glücklich.', 'Wäre ich doch auf der Seite gewesen!', 'Leider habe ich zu spät erfahren.'], a: 0, w: 'gesehen hätte (früher) – wäre jetzt (heute).' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Wenn ich doch mehr Geld ___!', o: ['hätte', 'habe', 'würde'], a: 0, w: 'Wunsch ← hätte.' },
    { typ: 'mc', s: '___ ich doch schon fertig!', o: ['Wäre', 'Bin', 'Würde'], a: 0, w: 'ohne wenn ← Wäre.' },
    { typ: 'mc', s: 'Ich wünschte, ich ___ besser singen.', o: ['könnte', 'kann', 'konnte'], a: 0, w: 'könnte.' },
    { typ: 'mc', s: 'Wenn ich du ___, würde ich das nicht machen.', o: ['wäre', 'bin', 'hätte'], a: 0, w: 'Wenn ich du wäre …' },
    { typ: 'mc', s: 'Wenn er mich angerufen hätte, ___ ich ihm geholfen.', o: ['hätte', 'wäre', 'würde'], a: 0, w: 'helfen ← hätte.' },
    { typ: 'mc', s: 'Hätte ich Zeit, ___ ich mitkommen.', o: ['würde', 'werde', 'wäre'], a: 0, w: 'würde mitkommen.' },
    { typ: 'mc', s: 'Wenn wir den Bus nicht verpasst ___, wären wir pünktlich.', o: ['hätten', 'wären', 'würden'], a: 0, w: 'verpassen ← hätten.' },
    { typ: 'mc', s: 'Welcher Satz ist irreal?', o: ['Wenn ich Zeit hätte, käme ich.', 'Wenn ich Zeit habe, komme ich.', 'Weil ich Zeit habe, komme ich.'], a: 0, w: 'Konjunktiv II.' },
    { typ: 'mc', s: 'Ich wünschte, ___ mehr Freizeit.', o: ['ich hätte', 'dass ich hätte', 'ich habe'], a: 0, w: 'ohne dass.' },
    { typ: 'mc', s: 'Wenn ich gespart hätte, ___ ich jetzt ein Auto.', o: ['hätte', 'habe', 'würde'], a: 0, w: 'gemischt: jetzt ← hätte.' },
    { typ: 'mc', s: 'Wäre ich doch nur nicht so spät ___!', o: ['aufgestanden', 'aufstehen', 'aufgestehen'], a: 0, w: 'Partizip II: aufgestanden.' },
    { typ: 'mc', s: 'Wenn es nicht geregnet hätte, ___ wir gegrillt.', o: ['hätten', 'wären', 'würden'], a: 0, w: 'grillen ← hätten.' },
    { typ: 'luecke', s: 'Wenn ich doch Zeit ___! (haben)', a: ['hätte'], w: 'hätte.' },
    { typ: 'luecke', s: '___ ich doch zu Hause geblieben! (sein)', a: ['Wäre', 'wäre'], w: 'bleiben ← Wäre.' },
    { typ: 'luecke', s: 'Ich wünschte, du ___ hier. (sein)', a: ['wärst', 'wärest'], w: 'wärst.' },
    { typ: 'luecke', s: 'Wenn ich reich wäre, ___ ich nicht arbeiten. (müssen)', a: ['müsste'], w: 'müssen ← müsste.' },
    { typ: 'luecke', s: 'Wenn du früher gekommen ___, hättest du ihn getroffen. (sein)', a: ['wärst', 'wärest'], w: 'kommen ← wärst.' },
    { typ: 'luecke', s: 'Hätte ich das gewusst, ___ ich dich gewarnt. (haben)', a: ['hätte'], w: 'warnen ← hätte.' },
    { typ: 'luecke', s: 'Wenn ich fliegen ___, würde ich nach Hause fliegen. (können)', a: ['könnte'], w: 'könnte.' },
    { typ: 'luecke', s: 'Wenn er Deutsch gelernt hätte, ___ er jetzt einen besseren Job. (haben)', a: ['hätte'], w: 'gemischt: jetzt ← hätte.' }
  ]
};
