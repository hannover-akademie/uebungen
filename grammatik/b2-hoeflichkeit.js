/* Grammatiktrainer – Modul Höflichkeit, Vorschläge, Ratschläge und Vorwürfe (B2)
   Konjunktiv II als Sprechhandlung: Bitte, Vorschlag, Rat, Vorwurf, Bedauern */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-hoeflichkeit'] = {
  id: 'b2-hoeflichkeit', titel: 'Höflichkeit, Vorschläge, Ratschläge und Vorwürfe', ar: 'التهذيب والاقتراح والنصيحة واللوم', niveau: 'B2',
  intro: 'نستخدم Konjunktiv II كثيرًا في الكلام اليومي: لنطلب بأدب، ولنقترح شيئًا، ولننصح أحدًا، وللّوم على شيء حدث في الماضي. في هذا الدرس نتعلّم الصيغ المناسبة لكل موقف.',
  tabVerben: ['💬', 'عبارات مفيدة'],
  tabPraep: ['🎯', 'الموقف والصيغة'],
  verbenTitel: 'Redemittel mit Konjunktiv II',
  verbenAr: 'عبارات شائعة مع Konjunktiv II',
  verbenText: 'العمود الثالث يوضّح الموقف: طلب، اقتراح، نصيحة، لوم.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن عبارة',
  praepTitel: 'Welche Form passt?',
  praepAr: 'أيّ صيغة تناسب الموقف؟',
  praepSvg: 'konj2',
  hoerenInfo: 'استمع إلى الحوار، وانتبه: هل يطلب المتكلّم، أم يقترح، أم ينصح، أم يلوم؟ ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Höfliche Bitten', ar: 'الطلب المهذّب', svg: 'konj2',
      text: 'الطلب بـ Konjunktiv II أكثر أدبًا من الأمر. نستخدم könnten، würden، hätten، dürfte.',
      bsp: [['**Könnten** Sie mir bitte helfen?', 'هل يمكنك مساعدتي من فضلك؟'],
            ['**Würden** Sie bitte das Fenster schließen?', 'هل تتفضّل بإغلاق النافذة؟'],
            ['**Hätten** Sie kurz Zeit für mich?', 'هل عندك وقت قصير لي؟'],
            ['**Dürfte** ich Sie etwas fragen?', 'هل تسمح لي أن أسألك شيئًا؟']] },
    { titel: 'Vorschläge', ar: 'الاقتراح', svg: '',
      text: 'للاقتراح نستخدم könnten أو wie wäre es mit / wie wäre es, wenn.',
      bsp: [['Wir **könnten** am Wochenende ins Museum gehen.', 'يمكننا أن نذهب إلى المتحف في عطلة الأسبوع.'],
            ['**Wie wäre es mit** einem Spaziergang?', 'ما رأيك في نزهة؟'],
            ['**Wie wäre es, wenn** wir zusammen kochen **würden**?', 'ما رأيك لو طبخنا معًا؟']] },
    { titel: 'Ratschläge', ar: 'النصيحة', svg: '',
      text: 'للنصيحة نستخدم sollte أو an deiner Stelle würde ich … أو Es wäre besser, wenn …',
      bsp: [['Du **solltest** mehr schlafen.', 'يجب أن تنام أكثر (نصيحة).'],
            ['**An deiner Stelle würde ich** zum Arzt gehen.', 'لو كنت مكانك لذهبت إلى الطبيب.'],
            ['**Es wäre besser, wenn** du früher anfangen **würdest**.', 'سيكون من الأفضل أن تبدأ أبكر.']] },
    { titel: 'Vorwürfe', ar: 'اللوم', svg: 'modal-klammer',
      text: 'اللوم يكون على شيء في الماضي: hätte + المصدر + sollen / müssen. ومع النفي: hätte … nicht … dürfen.',
      bsp: [['Du **hättest** mich **anrufen sollen**!', 'كان يجب أن تتّصل بي!'],
            ['Sie **hätten** früher Bescheid **sagen müssen**.', 'كان عليك أن تخبرنا أبكر.'],
            ['Das **hättest** du nicht **sagen dürfen**.', 'ما كان يجب أن تقول ذلك.']] },
    { titel: 'Bedauern', ar: 'الندم', svg: 'konj2-wunsch',
      text: 'الندم يكون على شيء لم نفعله في الماضي: Ich hätte … sollen / Wenn ich doch … hätte!',
      bsp: [['Ich **hätte** mehr **lernen sollen**.', 'كان يجب أن أذاكر أكثر.'],
            ['**Hätte** ich doch nur auf dich **gehört**!', 'ليتني سمعت كلامك!']] }
  ],

  tabellen: [
    { titel: 'Situation und Form', ar: 'الموقف والصيغة',
      kopf: ['Situation', 'Form', 'Beispiel'],
      zeilen: [['Bitte', 'könnten / würden / hätten', 'Könnten Sie mir helfen?'], ['Erlaubnis', 'dürfte / könnte', 'Dürfte ich kurz stören?'], ['Vorschlag', 'könnten / wie wäre es', 'Wie wäre es mit Tee?'], ['Rat', 'sollte / an deiner Stelle', 'Du solltest dich ausruhen.'], ['Vorwurf', 'hätte … sollen', 'Du hättest fragen sollen.'], ['Bedauern', 'hätte … sollen / Hätte ich doch …', 'Ich hätte früher kommen sollen.']] },
    { titel: 'Von direkt zu höflich', ar: 'من المباشر إلى المهذّب',
      kopf: ['direkt', 'höflich', 'sehr höflich'],
      zeilen: [['Helfen Sie mir!', 'Können Sie mir helfen?', 'Könnten Sie mir bitte helfen?'], ['Ich will einen Kaffee.', 'Ich möchte einen Kaffee.', 'Ich hätte gern einen Kaffee.'], ['Mach das Fenster zu!', 'Machst du das Fenster zu?', 'Würdest du bitte das Fenster zumachen?']] }
  ],

  // [Ausdruck, Arabisch, Situation, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['Könnten Sie …?', 'هل يمكنك …؟', 'Bitte', '**Könnten** Sie das bitte wiederholen?', 'هل يمكنك أن تعيد ذلك من فضلك؟'],
      ['Würden Sie …?', 'هل تتفضّل بـ …؟', 'Bitte', '**Würden** Sie mir bitte Ihre Nummer geben?', 'هل تتفضّل بإعطائي رقمك؟'],
      ['Ich hätte gern …', 'أودّ أن آخذ …', 'Bitte', 'Ich **hätte gern** ein Glas Wasser.', 'أودّ كوب ماء.'],
      ['Wir könnten …', 'يمكننا …', 'Vorschlag', 'Wir **könnten** heute Abend grillen.', 'يمكننا أن نشوي الليلة.'],
      ['Du solltest …', 'يجب أن …', 'Rat', 'Du **solltest** mehr Wasser trinken.', 'يجب أن تشرب ماء أكثر.'],
      ['Ich würde gern …', 'أودّ أن …', 'Wunsch', 'Ich **würde gern** einen Termin vereinbaren.', 'أودّ أن أحدّد موعدًا.']
    ],
    b2: [
      ['Dürfte ich …?', 'هل تسمح لي أن …؟', 'Erlaubnis', '**Dürfte** ich kurz Ihr Telefon benutzen?', 'هل تسمح لي باستخدام هاتفك قليلًا؟'],
      ['Wäre es möglich, dass …?', 'هل من الممكن أن …؟', 'Bitte', '**Wäre es möglich, dass** wir den Termin verschieben?', 'هل من الممكن أن نؤجّل الموعد؟'],
      ['Wie wäre es mit …?', 'ما رأيك في …؟', 'Vorschlag', '**Wie wäre es mit** einem Ausflug ans Meer?', 'ما رأيك في رحلة إلى البحر؟'],
      ['An deiner Stelle würde ich …', 'لو كنت مكانك لـ …', 'Rat', '**An deiner Stelle würde ich** den Vertrag genau lesen.', 'لو كنت مكانك لقرأت العقد بدقّة.'],
      ['Es wäre besser, wenn …', 'سيكون من الأفضل أن …', 'Rat', '**Es wäre besser, wenn** du dich entschuldigen würdest.', 'سيكون من الأفضل أن تعتذر.'],
      ['Du hättest … sollen', 'كان يجب أن …', 'Vorwurf', 'Du **hättest** pünktlich **kommen sollen**.', 'كان يجب أن تأتي في الموعد.'],
      ['Das hättest du nicht … dürfen', 'ما كان يجب أن …', 'Vorwurf', 'Das **hättest** du nicht **tun dürfen**.', 'ما كان يجب أن تفعل ذلك.'],
      ['Ich hätte … sollen', 'كان يجب أن (أنا)', 'Bedauern', 'Ich **hätte** dich früher **fragen sollen**.', 'كان يجب أن أسألك أبكر.']
    ]
  },

  // [Situation, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Bitte', 'طلب', '**Könnten** Sie mir helfen?', 'هل يمكنك مساعدتي؟', '🙏', 'könnten, würden'],
    ['Erlaubnis', 'استئذان', '**Dürfte** ich etwas fragen?', 'هل تسمح لي بسؤال؟', '✋', 'dürfte, könnte'],
    ['Vorschlag', 'اقتراح', '**Wie wäre es mit** Kino?', 'ما رأيك في السينما؟', '💡', 'könnten, wie wäre es'],
    ['Rat', 'نصيحة', 'Du **solltest** dich ausruhen.', 'يجب أن ترتاح.', '🧭', 'sollte, an deiner Stelle'],
    ['Vorwurf', 'لوم', 'Du **hättest** anrufen **sollen**!', 'كان يجب أن تتّصل!', '😠', 'hätte … sollen (Vergangenheit)'],
    ['Bedauern', 'ندم', 'Ich **hätte** mehr lernen **sollen**.', 'كان يجب أن أذاكر أكثر.', '😔', 'ich hätte … sollen']
  ],
  praepHinweis: 'الطلب والاقتراح والنصيحة للحاضر أو المستقبل. اللوم والندم للماضي: hätte + المصدر + sollen.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Was ist das?', ar: 'طلب أم اقتراح أم نصيحة أم لوم؟', niveau: 'B2', items: [
      { s: 'Könnten Sie mir bitte den Weg zeigen?', o: ['Bitte', 'Vorwurf', 'Rat'], a: 0, w: 'Könnten Sie …? = Bitte.' },
      { s: 'Du solltest weniger Zucker essen.', o: ['Rat', 'Bitte', 'Vorwurf'], a: 0, w: 'sollte = Rat.' },
      { s: 'Du hättest mir die Wahrheit sagen sollen!', o: ['Vorwurf', 'Vorschlag', 'Bitte'], a: 0, w: 'hätte … sollen = Vorwurf.' },
      { s: 'Wie wäre es mit einem Picknick im Park?', o: ['Vorschlag', 'Rat', 'Vorwurf'], a: 0, w: 'Wie wäre es mit … = Vorschlag.' },
      { s: 'An deiner Stelle würde ich das Angebot annehmen.', o: ['Rat', 'Bitte', 'Bedauern'], a: 0, w: 'An deiner Stelle = Rat.' },
      { s: 'Ich hätte mehr für die Prüfung lernen sollen.', o: ['Bedauern', 'Bitte', 'Vorschlag'], a: 0, w: 'ich hätte … sollen = Bedauern.' },
      { s: 'Dürfte ich kurz Ihr Telefon benutzen?', o: ['Erlaubnis', 'Vorwurf', 'Rat'], a: 0, w: 'Dürfte ich …? = Erlaubnis.' },
      { s: 'Wir könnten am Sonntag zusammen frühstücken.', o: ['Vorschlag', 'Vorwurf', 'Bedauern'], a: 0, w: 'Wir könnten … = Vorschlag.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze die höfliche Form', ar: 'أكمل بالصيغة المهذّبة', niveau: 'B2', items: [
      { s: '___ Sie mir bitte helfen? (können)', a: ['Könnten', 'könnten'], w: 'können ← könnten.' },
      { s: 'Ich ___ gern einen Tee. (haben)', a: ['hätte'], w: 'haben ← hätte gern.' },
      { s: 'Du ___ mehr Sport machen. (sollen)', a: ['solltest'], w: 'Rat: solltest.' },
      { s: '___ ich Sie kurz stören? (dürfen)', a: ['Dürfte', 'dürfte'], w: 'dürfen ← dürfte.' },
      { s: 'Wie ___ es mit einem Kaffee? (sein)', a: ['wäre'], w: 'Wie wäre es mit …' },
      { s: '___ Sie bitte langsamer sprechen? (werden)', a: ['Würden', 'würden'], w: 'werden ← würden.' }
    ] },
    { id: 'u3', typ: 'satzbau', titel: 'Bilde Vorwürfe', ar: 'رتّب جمل اللوم', niveau: 'B2', items: [
      { w: ['Du', 'hättest', 'mich', 'anrufen', 'sollen'], p: '!', alt: [['Mich', 'hättest', 'du', 'anrufen', 'sollen']], ar: 'كان يجب أن تتّصل بي!', g: 'hätte … anrufen sollen.' },
      { w: ['Sie', 'hätten', 'früher', 'Bescheid', 'sagen', 'müssen'], p: '.', alt: [['Früher', 'hätten', 'Sie', 'Bescheid', 'sagen', 'müssen']], ar: 'كان عليك أن تخبرنا أبكر.', g: 'hätte … sagen müssen.' },
      { w: ['Das', 'hättest', 'du', 'nicht', 'tun', 'dürfen'], p: '.', alt: [['Du', 'hättest', 'das', 'nicht', 'tun', 'dürfen']], ar: 'ما كان يجب أن تفعل ذلك.', g: 'hätte … nicht … dürfen.' },
      { w: ['Ihr', 'hättet', 'den', 'Müll', 'rausbringen', 'sollen'], p: '!', alt: [['Den', 'Müll', 'hättet', 'ihr', 'rausbringen', 'sollen']], ar: 'كان يجب أن تُخرجوا القمامة!', g: 'hättet … rausbringen sollen.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'Welche Reaktion passt?', ar: 'اختر الردّ المناسب', niveau: 'B2', items: [
      { s: 'Ich habe seit Tagen Kopfschmerzen. – ___', o: ['Du solltest zum Arzt gehen.', 'Du hättest zum Arzt gehen sollen.', 'Würden Sie zum Arzt gehen?'], a: 0, w: 'Rat für jetzt ← solltest.' },
      { s: 'Ich habe den Zug verpasst. – ___', o: ['Du hättest früher losgehen sollen.', 'Du solltest früher losgehen.', 'Wir könnten losgehen.'], a: 0, w: 'Vergangenheit ← hättest … sollen.' },
      { s: 'Mir ist langweilig. – ___', o: ['Wir könnten einen Film sehen.', 'Du hättest einen Film sehen sollen.', 'Dürfte ich einen Film sehen?'], a: 0, w: 'Vorschlag ← könnten.' },
      { s: 'Im Restaurant zum Kellner: ___', o: ['Ich hätte gern die Speisekarte.', 'Du solltest die Speisekarte bringen.', 'Sie hätten die Speisekarte bringen müssen.'], a: 0, w: 'Bitte ← hätte gern.' },
      { s: 'Ich weiß nicht, ob ich die Stelle annehmen soll. – ___', o: ['An deiner Stelle würde ich sie annehmen.', 'Du hättest sie annehmen dürfen.', 'Würden Sie sie annehmen?'], a: 0, w: 'Rat ← an deiner Stelle.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Könntest Sie mir bitte das Salz geben?', f: 0, k: 'Könnten', w: 'Sie ← Könnten.' },
      { s: 'Du hättest mich gestern anrufen gesollt, dann wäre alles gut.', f: 5, k: 'sollen', w: 'Doppelinfinitiv: anrufen sollen.' },
      { s: 'Wie wärst es mit einem Kaffee in der Pause?', f: 1, k: 'wäre', w: 'Wie wäre es …' },
      { s: 'An deiner Stelle würde ich mehr Wasser getrunken, das hilft.', f: 7, k: 'trinken', w: 'würde + Infinitiv: trinken.' },
      { s: 'Wie wäre es mit ein Spaziergang am Nachmittag?', f: 4, k: 'einem', w: 'mit + Dativ: einem.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Im Büro', ar: 'في المكتب', niveau: 'B2', stimme: 'w',
      saetze: [
        'Herr Weber, **könnten** Sie mir bitte kurz bei der Präsentation helfen?',
        'Natürlich. Aber Sie **hätten** mich schon gestern **fragen sollen**, heute habe ich wenig Zeit.',
        'Das stimmt, es tut mir leid. **Wäre es möglich, dass** wir uns um vierzehn Uhr treffen?',
        'Ja, das geht. **An Ihrer Stelle würde ich** die Folien noch einmal vereinfachen.',
        'Gute Idee. **Wie wäre es**, **wenn** ich Ihnen die Datei vorher schicke?'
      ],
      fragen: [
        { s: 'Worum bittet die Frau?', o: ['um Hilfe bei der Präsentation', 'um einen freien Tag', 'um eine Datei'], a: 0, w: 'bei der Präsentation helfen.' },
        { s: 'Was wirft Herr Weber ihr vor?', o: ['Sie hätte ihn gestern fragen sollen.', 'Sie ist zu spät gekommen.', 'Sie hat die Datei vergessen.'], a: 0, w: 'Sie hätten mich gestern fragen sollen.' },
        { s: 'Wann treffen sie sich?', o: ['um 14 Uhr', 'um 10 Uhr', 'morgen'], a: 0, w: 'um vierzehn Uhr.' },
        { s: 'Was rät Herr Weber?', o: ['die Folien vereinfachen', 'mehr Folien machen', 'die Präsentation absagen'], a: 0, w: 'die Folien vereinfachen.' }
      ] },
    { id: 'h2', titel: 'Ein Gespräch unter Freunden', ar: 'حديث بين صديقين', niveau: 'B2', stimme: 'm',
      saetze: [
        'Ich bin total müde, ich habe die ganze Nacht für die Prüfung gelernt.',
        'Du **hättest** nicht so lange **wach bleiben sollen**.',
        'Ich weiß. Ich **hätte** früher **anfangen sollen**, nicht erst eine Woche vorher.',
        'Beim nächsten Mal **solltest** du einen Lernplan machen.',
        'Gute Idee. Wir **könnten** auch zusammen lernen, **wie wäre es mit** Montag?'
      ],
      fragen: [
        { s: 'Warum ist der Mann müde?', o: ['Er hat die ganze Nacht gelernt.', 'Er hat lange gearbeitet.', 'Er war auf einer Party.'], a: 0, w: 'die ganze Nacht gelernt.' },
        { s: 'Was bedauert er?', o: ['dass er nicht früher angefangen hat', 'dass er zur Party gegangen ist', 'dass er krank war'], a: 0, w: 'Ich hätte früher anfangen sollen.' },
        { s: 'Was rät ihm der Freund?', o: ['einen Lernplan zu machen', 'weniger zu schlafen', 'die Prüfung zu verschieben'], a: 0, w: 'solltest einen Lernplan machen.' },
        { s: 'Was schlägt er am Ende vor?', o: ['am Montag zusammen zu lernen', 'am Montag ins Kino zu gehen', 'die Prüfung abzusagen'], a: 0, w: 'zusammen lernen, Montag.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: '___ Sie mir bitte helfen?', o: ['Könnten', 'Konnten', 'Können'], a: 0, w: 'höflich ← Könnten.' },
    { typ: 'mc', s: 'Ich ___ gern einen Kaffee.', o: ['hätte', 'habe', 'wäre'], a: 0, w: 'hätte gern.' },
    { typ: 'mc', s: 'Du ___ mehr schlafen. (Rat)', o: ['solltest', 'hättest', 'würdest'], a: 0, w: 'Rat ← solltest.' },
    { typ: 'mc', s: 'Du hättest mich ___.', o: ['anrufen sollen', 'angerufen sollen', 'anrufen gesollt'], a: 0, w: 'Doppelinfinitiv.' },
    { typ: 'mc', s: 'Wie wäre es ___ einem Ausflug?', o: ['mit', 'für', 'von'], a: 0, w: 'Wie wäre es mit …' },
    { typ: 'mc', s: '___ ich kurz stören?', o: ['Dürfte', 'Durfte', 'Dürfe'], a: 0, w: 'Erlaubnis ← Dürfte.' },
    { typ: 'mc', s: 'An deiner Stelle ___ ich das nicht machen.', o: ['würde', 'wäre', 'hätte'], a: 0, w: 'an deiner Stelle würde ich.' },
    { typ: 'mc', s: 'Welcher Satz ist ein Vorwurf?', o: ['Du hättest pünktlich sein müssen.', 'Du solltest pünktlich sein.', 'Könntest du pünktlich sein?'], a: 0, w: 'Vergangenheit ← Vorwurf.' },
    { typ: 'mc', s: 'Welcher Satz ist ein Vorschlag?', o: ['Wir könnten zusammen kochen.', 'Du hättest kochen sollen.', 'Ich hätte gern Suppe.'], a: 0, w: 'Wir könnten = Vorschlag.' },
    { typ: 'mc', s: 'Es wäre besser, wenn du dich ___.', o: ['entschuldigen würdest', 'entschuldigt hättest werden', 'entschuldigen wärst'], a: 0, w: 'wenn … würdest.' },
    { typ: 'mc', s: 'Das hättest du nicht sagen ___.', o: ['dürfen', 'gedurft', 'darfst'], a: 0, w: 'hätte … nicht … dürfen.' },
    { typ: 'mc', s: 'Ich ___ mehr lernen sollen. (Bedauern)', o: ['hätte', 'wäre', 'würde'], a: 0, w: 'hätte … sollen.' },
    { typ: 'luecke', s: '___ Sie bitte das Fenster schließen? (werden)', a: ['Würden', 'würden'], w: 'Würden Sie …?' },
    { typ: 'luecke', s: 'Wie ___ es mit einem Spaziergang? (sein)', a: ['wäre'], w: 'Wie wäre es …' },
    { typ: 'luecke', s: 'Du ___ weniger Kaffee trinken. (sollen, Rat)', a: ['solltest'], w: 'solltest.' },
    { typ: 'luecke', s: 'Sie hätten früher Bescheid sagen ___. (müssen)', a: ['müssen'], w: 'Doppelinfinitiv.' },
    { typ: 'luecke', s: 'Wir ___ am Wochenende wandern. (können, Vorschlag)', a: ['könnten'], w: 'Vorschlag ← könnten.' },
    { typ: 'luecke', s: '___ ich Sie etwas fragen? (dürfen)', a: ['Dürfte', 'dürfte'], w: 'Dürfte ich …?' },
    { typ: 'luecke', s: 'Ich ___ gern einen Termin. (haben)', a: ['hätte'], w: 'hätte gern.' },
    { typ: 'luecke', s: 'Du hättest mich fragen ___! (sollen)', a: ['sollen'], w: 'hätte … fragen sollen.' }
  ]
};
