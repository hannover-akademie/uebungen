/* Grammatiktrainer – Modul Trennbare und untrennbare Verben 1 (B2–C1)
   trennbare Präfixe (ab, an, auf, aus, ein, mit, nach, vor, zu, zurück, weg …), untrennbare (be, ge, er, ver, zer, ent, emp, miss), Betonung, Partizip II, zu-Infinitiv, Bedeutungsänderung */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-trennbar-1'] = {
  id: 'b2-trennbar-1', titel: 'Trennbare und untrennbare Verben 1', ar: 'الأفعال المنفصلة وغير المنفصلة (1)', niveau: 'B2–C1',
  intro: 'البادئة تغيّر معنى الفعل: kommen (يأتي)، ankommen (يصل)، bekommen (يحصل على). بعض البادئات تنفصل عن الفعل في الجملة (ankommen → Ich komme an)، وبعضها لا ينفصل أبدًا (bekommen). في هذا الدرس نتعلّم القاعدة والنبر وPartizip II وzu.',
  tabVerben: ['🧩', 'الأفعال'],
  tabPraep: ['🔠', 'البادئات'],
  verbenTitel: 'Wichtige Verben mit Präfix',
  verbenAr: 'أفعال مهمّة مع بادئة',
  verbenText: 'العمود الثالث: trennbar أو untrennbar.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Präfixe',
  praepAr: 'البادئات ومعانيها',
  praepSvg: 'trennbar',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى الأفعال المنفصلة. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Trennbare Verben', ar: 'الأفعال المنفصلة', svg: 'trennbar',
      text: 'البادئة منبورة (تُنطق بقوّة): ANrufen، EINkaufen. في Präsens وPräteritum تذهب البادئة إلى آخر الجملة.',
      bsp: [['Ich **rufe** dich heute Abend **an**.', 'سأتّصل بك هذا المساء.'],
            ['Der Zug **kam** pünktlich in Hamburg **an**.', 'وصل القطار إلى هامبورغ في موعده.']] },
    { titel: 'Untrennbare Verben', ar: 'الأفعال غير المنفصلة', svg: '',
      text: 'البادئات be-, ge-, er-, ver-, zer-, ent-, emp-, miss- لا تنفصل أبدًا، وهي غير منبورة: beSUchen، verSTEhen.',
      bsp: [['Wir **besuchen** morgen unsere Großeltern.', 'نزور أجدادنا غدًا.'],
            ['Ich **verstehe** die Frage nicht.', 'لا أفهم السؤال.'],
            ['Der Arzt **empfiehlt** mir Ruhe.', 'الطبيب ينصحني بالراحة.']] },
    { titel: 'Partizip II', ar: 'Partizip II', svg: 'perf-partizip',
      text: 'المنفصل: ge بين البادئة والجذر (eingekauft، angerufen). غير المنفصل: بدون ge (besucht، verstanden).',
      bsp: [['Hast du schon **eingekauft**?', 'هل تسوّقت بالفعل؟'],
            ['Ich habe alles **verstanden**.', 'فهمت كلّ شيء.']] },
    { titel: 'zu-Infinitiv und Nebensatz', ar: 'zu والجملة الفرعية', svg: 'nebensatz',
      text: 'المنفصل: zu بين البادئة والجذر (anzurufen). غير المنفصل: zu قبل الفعل (zu besuchen). في الجملة الفرعية يبقى الفعل المنفصل كاملًا في آخر الجملة.',
      bsp: [['Vergiss nicht, mich **anzurufen**!', 'لا تنسَ أن تتّصل بي!'],
            ['Ich habe keine Zeit, dich **zu besuchen**.', 'ليس عندي وقت لزيارتك.'],
            ['Ich weiß nicht, wann der Film **anfängt**.', 'لا أعرف متى يبدأ الفيلم.']] },
    { titel: 'Präfix ändert die Bedeutung', ar: 'البادئة تغيّر المعنى', svg: '',
      text: 'من فعل واحد نحصل على أفعال كثيرة بمعانٍ مختلفة: stehen → aufstehen (يستيقظ)، verstehen (يفهم)، entstehen (ينشأ)، bestehen (ينجح / يتكوّن).',
      bsp: [['Ich **stehe** jeden Tag um 6 Uhr **auf**.', 'أستيقظ كلّ يوم الساعة السادسة.'],
            ['Sie hat die Prüfung **bestanden**.', 'نجحت في الامتحان.'],
            ['So **entstehen** viele Missverständnisse.', 'هكذا تنشأ سوء تفاهمات كثيرة.']] }
  ],

  tabellen: [
    { titel: 'Trennbar oder untrennbar?', ar: 'منفصل أم غير منفصل؟',
      kopf: ['', 'trennbar', 'untrennbar'],
      zeilen: [['Präfixe', 'ab, an, auf, aus, bei, ein, fest, fort, her, hin, los, mit, nach, vor, weg, zu, zurück, zusammen', 'be, emp, ent, er, ge, miss, ver, zer'], ['Betonung', 'auf dem Präfix: ANrufen', 'auf dem Verb: verSTEhen'], ['Präsens', 'Ich rufe an.', 'Ich verstehe.'], ['Partizip II', 'angerufen', 'verstanden'], ['zu-Infinitiv', 'anzurufen', 'zu verstehen']] },
    { titel: 'Eine Familie: kommen', ar: 'عائلة الفعل kommen',
      kopf: ['Verb', 'Bedeutung', 'Typ'],
      zeilen: [['ankommen', 'يصل', 'trennbar'], ['mitkommen', 'يأتي معه', 'trennbar'], ['zurückkommen', 'يعود', 'trennbar'], ['vorkommen', 'يحدث / يوجد', 'trennbar'], ['bekommen', 'يحصل على', 'untrennbar'], ['entkommen', 'يفلت / يهرب', 'untrennbar'], ['verkommen', 'يتدهور', 'untrennbar']] }
  ],

  // [Verb, Arabisch, Typ, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['anrufen', 'يتّصل', 'trennbar', 'Ich **rufe** dich morgen **an**.', 'سأتّصل بك غدًا.'],
      ['aufstehen', 'يستيقظ / يقوم', 'trennbar', 'Wann **stehst** du **auf**?', 'متى تستيقظ؟'],
      ['einladen', 'يدعو', 'trennbar', 'Wir **laden** euch zur Hochzeit **ein**.', 'ندعوكم إلى الزفاف.'],
      ['bekommen', 'يحصل على', 'untrennbar', 'Ich **bekomme** nächste Woche mein Zeugnis.', 'أحصل على شهادتي الأسبوع القادم.'],
      ['verstehen', 'يفهم', 'untrennbar', '**Verstehen** Sie mich?', 'هل تفهمني؟'],
      ['erzählen', 'يحكي', 'untrennbar', 'Sie **erzählt** gern von ihrer Kindheit.', 'تحبّ أن تحكي عن طفولتها.']
    ],
    b2: [
      ['abschließen', 'يُنهي / يقفل', 'trennbar', 'Er **schließt** sein Studium im Sommer **ab**.', 'ينهي دراسته في الصيف.'],
      ['vorschlagen', 'يقترح', 'trennbar', 'Ich **schlage** vor, dass wir früher anfangen.', 'أقترح أن نبدأ مبكّرًا.'],
      ['zunehmen', 'يزداد / يزيد وزنه', 'trennbar', 'Die Zahl der Touristen **nimmt** jedes Jahr **zu**.', 'عدد السيّاح يزداد كلّ سنة.'],
      ['entwickeln', 'يطوّر', 'untrennbar', 'Die Firma **entwickelt** neue Medikamente.', 'الشركة تطوّر أدوية جديدة.'],
      ['zerstören', 'يدمّر', 'untrennbar', 'Der Sturm hat viele Häuser **zerstört**.', 'دمّرت العاصفة بيوتًا كثيرة.'],
      ['missverstehen', 'يسيء الفهم', 'untrennbar', 'Sie haben mich **missverstanden**.', 'لقد أسأت فهمي.'],
      ['empfangen', 'يستقبل', 'untrennbar', 'Der Direktor **empfängt** die Gäste.', 'المدير يستقبل الضيوف.'],
      ['zurückgeben', 'يُرجع', 'trennbar', 'Bitte **gib** mir das Buch bis Freitag **zurück**.', 'من فضلك أرجع لي الكتاب حتى الجمعة.']
    ]
  },

  // [Präfix, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['an-', 'بداية / اتّصال', 'anfangen, anrufen', 'يبدأ، يتّصل', '▶️', 'trennbar'],
    ['auf-', 'إلى أعلى / فتح', 'aufstehen, aufmachen', 'يقوم، يفتح', '⬆️', 'trennbar'],
    ['aus-', 'إلى الخارج / إنهاء', 'aussteigen, ausmachen', 'ينزل، يطفئ', '🚪', 'trennbar'],
    ['ein-', 'إلى الداخل', 'einsteigen, einkaufen', 'يركب، يتسوّق', '📥', 'trennbar'],
    ['ver-', 'تغيير / خطأ', 'verkaufen, sich verlaufen', 'يبيع، يضلّ الطريق', '🔄', 'untrennbar'],
    ['ent-', 'إزالة / بداية', 'entfernen, entstehen', 'يزيل، ينشأ', '✂️', 'untrennbar'],
    ['zer-', 'تكسير', 'zerbrechen, zerstören', 'ينكسر، يدمّر', '💥', 'untrennbar'],
    ['miss-', 'خطأ', 'missverstehen, misslingen', 'يسيء الفهم، يفشل', '❌', 'untrennbar']
  ],
  praepHinweis: 'قاعدة سريعة: إذا كان النبر على البادئة ← منفصل. إذا كان النبر على الفعل ← غير منفصل.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Trennbar oder untrennbar?', ar: 'منفصل أم غير منفصل؟', niveau: 'B2', items: [
      { s: 'einkaufen', o: ['trennbar', 'untrennbar'], a: 0, w: 'ein- ← trennbar.' },
      { s: 'verkaufen', o: ['untrennbar', 'trennbar'], a: 0, w: 'ver- ← untrennbar.' },
      { s: 'zurückgeben', o: ['trennbar', 'untrennbar'], a: 0, w: 'zurück- ← trennbar.' },
      { s: 'entscheiden', o: ['untrennbar', 'trennbar'], a: 0, w: 'ent- ← untrennbar.' },
      { s: 'mitbringen', o: ['trennbar', 'untrennbar'], a: 0, w: 'mit- ← trennbar.' },
      { s: 'erklären', o: ['untrennbar', 'trennbar'], a: 0, w: 'er- ← untrennbar.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Partizip II', ar: 'Partizip II', niveau: 'B2', items: [
      { s: 'Ich habe das Fenster ___. (aufmachen)', a: ['aufgemacht'], w: 'trennbar.' },
      { s: 'Er hat mir alles ___. (erklären)', a: ['erklärt'], w: 'untrennbar ← ohne ge.' },
      { s: 'Wir haben Freunde ___. (einladen)', a: ['eingeladen'], w: 'trennbar.' },
      { s: 'Sie hat ihr Auto ___. (verkaufen)', a: ['verkauft'], w: 'untrennbar.' },
      { s: 'Der Zug ist schon ___. (abfahren)', a: ['abgefahren'], w: 'trennbar.' },
      { s: 'Das Glas ist ___. (zerbrechen)', a: ['zerbrochen'], w: 'untrennbar.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'zu-Infinitiv', ar: 'المصدر مع zu', niveau: 'B2', items: [
      { s: 'Vergiss nicht, das Licht ___.', o: ['auszumachen', 'zu ausmachen', 'ausmachenzu'], a: 0, w: 'trennbar ← aus-zu-machen.' },
      { s: 'Es ist schwer, ihn ___.', o: ['zu verstehen', 'verzustehen', 'verstehen zu'], a: 0, w: 'untrennbar ← zu verstehen.' },
      { s: 'Ich habe keine Lust, heute ___.', o: ['einzukaufen', 'zu einkaufen', 'einkaufen zu'], a: 0, w: 'ein-zu-kaufen.' },
      { s: 'Er versucht, das Problem ___.', o: ['zu erklären', 'erzuklären', 'erklären zu'], a: 0, w: 'zu erklären.' },
      { s: 'Sie hat vor, nächstes Jahr ___.', o: ['umzuziehen', 'zu umziehen', 'umziehenzu'], a: 0, w: 'um-zu-ziehen.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Der', 'Film', 'fängt', 'um', 'acht', 'Uhr', 'an'], p: '.', alt: [], ar: 'يبدأ الفيلم الساعة الثامنة.', g: 'an am Ende.' },
      { w: ['Ich', 'weiß', 'nicht,', 'wann', 'der', 'Bus', 'abfährt'], p: '.', alt: [], ar: 'لا أعرف متى تغادر الحافلة.', g: 'Nebensatz: abfährt zusammen am Ende.' },
      { w: ['Sie', 'hat', 'die', 'Prüfung', 'bestanden'], p: '.', alt: [], ar: 'نجحت في الامتحان.', g: 'bestehen ← bestanden.' },
      { w: ['Vergiss', 'nicht,', 'die', 'Tür', 'abzuschließen'], p: '!', alt: [], ar: 'لا تنسَ أن تقفل الباب!', g: 'ab-zu-schließen.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Ich anrufe dich morgen.', f: 1, k: 'rufe', w: 'Ich rufe dich morgen an.' },
      { s: 'Er hat das Auto geverkauft.', f: 4, k: 'verkauft', w: 'ver- ← ohne ge.' },
      { s: 'Wir haben euch zur Party eingeladet.', f: 5, k: 'eingeladen', w: 'einladen ← eingeladen.' },
      { s: 'Ich versuche, früher zu aufstehen.', f: 4, k: 'aufzustehen.', w: 'auf-zu-stehen.' },
      { s: 'Der Film hat schon angefangt.', f: 4, k: 'angefangen.', w: 'anfangen ← angefangen.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Ein Montagmorgen', ar: 'صباح يوم الإثنين', niveau: 'B2', stimme: 'w',
      saetze: [
        'Am Montag **stehe** ich um halb sechs **auf**.',
        'Ich **mache** das Radio **an** und **bereite** das Frühstück **vor**.',
        'Um sieben **steige** ich in die U-Bahn **ein** und **komme** um halb acht im Büro **an**.',
        'Zuerst **beantworte** ich meine E-Mails.',
        'Danach **bespreche** ich mit meinem Team die Aufgaben für die Woche.'
      ],
      fragen: [
        { s: 'Wann steht die Frau auf?', o: ['um halb sechs', 'um sieben', 'um halb acht'], a: 0, w: 'um halb sechs.' },
        { s: 'Was macht sie zuerst zu Hause?', o: ['Sie macht das Radio an.', 'Sie duscht.', 'Sie liest Zeitung.'], a: 0, w: 'Radio an.' },
        { s: 'Wann kommt sie im Büro an?', o: ['um halb acht', 'um acht', 'um sieben'], a: 0, w: 'um halb acht.' },
        { s: 'Was macht sie im Büro zuerst?', o: ['Sie beantwortet E-Mails.', 'Sie trinkt Kaffee.', 'Sie telefoniert.'], a: 0, w: 'E-Mails beantworten.' }
      ] },
    { id: 'h2', titel: 'Die Prüfung', ar: 'الامتحان', niveau: 'B2', stimme: 'm',
      saetze: [
        'Letzte Woche **habe** ich die B2-Prüfung **abgelegt**.',
        'Am Anfang **habe** ich eine Frage **missverstanden**, aber dann **habe** ich sie noch einmal gelesen.',
        'Heute **habe** ich das Ergebnis **bekommen**: Ich **habe** **bestanden**!',
        'Meine Familie in Tanta **hat** mich sofort **angerufen**.',
        'Am Wochenende **lade** ich meine Freunde zum Essen **ein**.'
      ],
      fragen: [
        { s: 'Was hat der Mann letzte Woche gemacht?', o: ['die B2-Prüfung abgelegt', 'eine Reise gemacht', 'einen Job angefangen'], a: 0, w: 'die Prüfung abgelegt.' },
        { s: 'Was ist am Anfang passiert?', o: ['Er hat eine Frage missverstanden.', 'Er war zu spät.', 'Er war krank.'], a: 0, w: 'missverstanden.' },
        { s: 'Was war das Ergebnis?', o: ['Er hat bestanden.', 'Er ist durchgefallen.', 'Er weiß es noch nicht.'], a: 0, w: 'bestanden.' },
        { s: 'Was macht er am Wochenende?', o: ['Er lädt Freunde zum Essen ein.', 'Er fährt nach Tanta.', 'Er lernt weiter.'], a: 0, w: 'Freunde einladen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Wann ___ der Zug ___?', o: ['kommt … an', 'ankommt …', 'bekommt … an'], a: 0, w: 'trennbar.' },
    { typ: 'mc', s: 'Ich ___ die Aufgabe nicht.', o: ['verstehe', 'stehe … ver', 'verstehe ver'], a: 0, w: 'untrennbar.' },
    { typ: 'mc', s: 'Hast du schon ___?', o: ['eingekauft', 'geeinkauft', 'einkauft'], a: 0, w: 'ein-ge-kauft.' },
    { typ: 'mc', s: 'Er hat sein Fahrrad ___.', o: ['verkauft', 'geverkauft', 'verkaufen'], a: 0, w: 'ohne ge.' },
    { typ: 'mc', s: 'Vergiss nicht, mich ___!', o: ['anzurufen', 'zu anrufen', 'anrufen zu'], a: 0, w: 'an-zu-rufen.' },
    { typ: 'mc', s: 'Ich habe keine Zeit, dich ___.', o: ['zu besuchen', 'bezusuchen', 'besuchen zu'], a: 0, w: 'zu besuchen.' },
    { typ: 'mc', s: 'Ich weiß nicht, wann das Konzert ___.', o: ['anfängt', 'fängt an', 'an fängt'], a: 0, w: 'Nebensatz.' },
    { typ: 'mc', s: 'Welches Verb ist untrennbar?', o: ['entscheiden', 'anfangen', 'mitkommen'], a: 0, w: 'ent-.' },
    { typ: 'mc', s: 'Welches Verb ist trennbar?', o: ['zurückkommen', 'bekommen', 'verkommen'], a: 0, w: 'zurück-.' },
    { typ: 'mc', s: 'Sie hat die Prüfung ___.', o: ['bestanden', 'gebestanden', 'bestehen'], a: 0, w: 'be- ← ohne ge.' },
    { typ: 'mc', s: 'Bitte ___ Sie hier ___.', o: ['steigen … aus', 'aussteigen …', 'steigen … ein aus'], a: 0, w: 'trennbar.' },
    { typ: 'mc', s: 'Der Sturm hat den Wald ___.', o: ['zerstört', 'gezerstört', 'zerstöret'], a: 0, w: 'zer- ← ohne ge.' },
    { typ: 'luecke', s: 'Ich ___ morgen um 6 Uhr auf. (stehen)', a: ['stehe'], w: 'trennbar.' },
    { typ: 'luecke', s: 'Er hat mich zum Essen ___. (einladen)', a: ['eingeladen'], w: 'trennbar.' },
    { typ: 'luecke', s: 'Sie hat ihm die Regel ___. (erklären)', a: ['erklärt'], w: 'untrennbar.' },
    { typ: 'luecke', s: 'Es ist wichtig, pünktlich ___. (ankommen, zu)', a: ['anzukommen'], w: 'an-zu-kommen.' },
    { typ: 'luecke', s: 'Mach bitte das Licht ___!', a: ['aus', 'an'], w: 'ausmachen / anmachen.' },
    { typ: 'luecke', s: 'Ich habe deine Nachricht ___. (bekommen)', a: ['bekommen'], w: 'be- ← ohne ge.' },
    { typ: 'luecke', s: 'Wir sind gestern nach Hause ___. (zurückkommen)', a: ['zurückgekommen'], w: 'trennbar.' },
    { typ: 'luecke', s: 'Er versucht, mehr Geld ___. (verdienen, zu)', a: ['zu verdienen'], w: 'zu verdienen.' }
  ]
};
