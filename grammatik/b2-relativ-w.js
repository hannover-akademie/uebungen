/* Grammatiktrainer – Modul Relativpronomen mit w- und „als“ (B2–C1)
   was nach alles/nichts/etwas/vieles/das/Superlativ und nach ganzem Satz; wo(r)+Präposition (worüber, woran); wer … (der); wo/wohin/woher nach Orten; als/wo temporal nach Zeitangaben */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-relativ-w'] = {
  id: 'b2-relativ-w', titel: 'Relativpronomen mit w- und „als“', ar: 'ضمائر الصلة المبدوءة بـ w', niveau: 'B2–C1',
  intro: 'بعض جمل الصلة تبدأ بكلمة w: was بعد alles وnichts وetwas وبعد جملة كاملة، وwo(r) + حرف جرّ (worüber، woran)، وwer بمعنى: من يفعل. وبعد الأماكن wo / wohin / woher، وبعد الزمن als أو wo.',
  tabVerben: ['🔤', 'أمثلة'],
  tabPraep: ['📌', 'wo(r) + حرف جرّ'],
  verbenTitel: 'Relativsätze mit w-Wörtern',
  verbenAr: 'جمل صلة بكلمات w',
  verbenText: 'العمود الثالث: متى نستخدم الكلمة.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن تعبير',
  praepTitel: 'wo(r) + Präposition',
  praepAr: 'wo(r) + حرف جرّ',
  praepSvg: 'wo-wohin',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى was وwo وwer. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'was nach Pronomen', ar: 'was بعد ضمائر غير محدّدة', svg: '',
      text: 'بعد alles، nichts، etwas، vieles، manches، einiges، das نستخدم was (وليس das).',
      bsp: [['Das ist **alles, was** ich weiß.', 'هذا كلّ ما أعرفه.'],
            ['Es gibt **nichts, was** mich mehr freut.', 'لا يوجد شيء يسعدني أكثر.'],
            ['**Das, was** du sagst, stimmt.', 'ما تقوله صحيح.']] },
    { titel: 'was nach Superlativ und Satz', ar: 'was بعد التفضيل والجملة الكاملة', svg: 'komparativ',
      text: 'بعد صفة تفضيل محايدة كاسم (das Beste، das Schönste) نستخدم was. وإذا كانت جملة الصلة تشرح الجملة كلّها، نستخدم was أيضًا.',
      bsp: [['Das ist **das Beste, was** mir passiert ist.', 'هذا أفضل ما حدث لي.'],
            ['Er hat die Prüfung bestanden, **was** mich sehr freut.', 'نجح في الامتحان، وهذا يسعدني كثيرًا.']] },
    { titel: 'wo(r) + Präposition', ar: 'wo(r) + حرف جرّ', svg: '',
      text: 'إذا احتاج الفعل إلى حرف جرّ بعد was أو جملة كاملة: wo + حرف جرّ (wor قبل حرف متحرّك): wofür، womit، worüber، woran، worauf.',
      bsp: [['Das ist etwas, **worüber** ich oft nachdenke.', 'هذا شيء أفكّر فيه كثيرًا.'],
            ['Sie hat mir geholfen, **wofür** ich ihr sehr dankbar bin.', 'ساعدتني، وأنا ممتنّ لها على ذلك.']] },
    { titel: 'wer … (der)', ar: 'wer = من', svg: '',
      text: 'wer يعني: أيّ شخص يفعل ذلك. الجملة الرئيسية تبدأ غالبًا بـ der / dem / den حسب الحالة.',
      bsp: [['**Wer** viel liest, (**der**) weiß viel.', 'من يقرأ كثيرًا يعرف كثيرًا.'],
            ['**Wer** zu spät kommt, **den** bestraft das Leben.', 'من يتأخّر تعاقبه الحياة.']] },
    { titel: 'Ort und Zeit', ar: 'المكان والزمان', svg: 'wo-wohin',
      text: 'بعد الأماكن: wo، wohin، woher (بدل in dem …). بعد الزمن: als (في الماضي) أو wo.',
      bsp: [['Die Stadt, **wo** ich geboren bin, liegt am Nil.', 'المدينة التي وُلدت فيها تقع على النيل.'],
            ['Das Land, **woher** meine Frau kommt, ist Syrien.', 'البلد الذي جاءت منه زوجتي سوريا.'],
            ['An dem Tag, **als** ich ankam, regnete es.', 'في اليوم الذي وصلت فيه، كانت تمطر.']] }
  ],

  tabellen: [
    { titel: 'was oder das?', ar: 'was أم das؟',
      kopf: ['Bezugswort', 'Relativpronomen', 'Beispiel'],
      zeilen: [['Nomen (das Buch)', 'das', 'das Buch, das ich lese'], ['alles / nichts / etwas', 'was', 'alles, was ich habe'], ['das (Demonstrativ)', 'was', 'das, was du meinst'], ['Superlativ (das Beste)', 'was', 'das Schönste, was ich kenne'], ['ganzer Satz', 'was', '…, was mich ärgert']] },
    { titel: 'w-Wörter nach Ort und Zeit', ar: 'كلمات w بعد المكان والزمان',
      kopf: ['Bedeutung', 'mit Präposition', 'mit w-Wort'],
      zeilen: [['Ort (wo?)', 'die Stadt, in der ich wohne', 'die Stadt, wo ich wohne'], ['Richtung (wohin?)', 'das Land, in das ich reise', 'das Land, wohin ich reise'], ['Herkunft (woher?)', 'die Stadt, aus der er kommt', 'die Stadt, woher er kommt'], ['Zeit (Vergangenheit)', 'der Tag, an dem …', 'der Tag, als …'], ['Zeit (allgemein)', 'in dem Moment, in dem …', 'in dem Moment, wo …']] }
  ],

  // [Ausdruck, Arabisch, Regel, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['alles, was', 'كلّ ما', 'nach alles', 'Du bekommst **alles, was** du brauchst.', 'ستحصل على كلّ ما تحتاجه.'],
      ['nichts, was', 'لا شيء', 'nach nichts', 'Es gibt **nichts, was** ich nicht essen kann.', 'لا يوجد شيء لا أستطيع أكله.'],
      ['etwas, was', 'شيء', 'nach etwas', 'Ich möchte dir **etwas** zeigen, **was** dir gefällt.', 'أريد أن أريك شيئًا سيعجبك.'],
      ['wo', 'حيث', 'nach Orten', 'Das ist das Café, **wo** wir uns kennengelernt haben.', 'هذا هو المقهى الذي تعارفنا فيه.'],
      ['wer', 'من', 'allgemein', '**Wer** Fragen hat, kann mich anrufen.', 'من لديه أسئلة يمكنه الاتّصال بي.'],
      ['das, was', 'ما', 'nach das', '**Das, was** er erzählt, ist nicht wahr.', 'ما يحكيه ليس صحيحًا.']
    ],
    b2: [
      ['das Beste, was', 'أفضل ما', 'nach Superlativ', 'Das ist **das Beste, was** ich je gegessen habe.', 'هذا أفضل ما أكلته في حياتي.'],
      ['…, was', 'وهذا', 'nach ganzem Satz', 'Er hat mich nicht angerufen, **was** mich ärgert.', 'لم يتّصل بي، وهذا يزعجني.'],
      ['worüber', 'عمّا', 'sich freuen über', 'Das ist etwas, **worüber** ich mich sehr freue.', 'هذا شيء أفرح به كثيرًا.'],
      ['woran', 'بما', 'denken an', 'Es gibt vieles, **woran** ich mich erinnere.', 'هناك أشياء كثيرة أتذكّرها.'],
      ['wofür', 'على ما', 'danken für', 'Er hat mir geholfen, **wofür** ich ihm danke.', 'ساعدني، وأشكره على ذلك.'],
      ['woher', 'من حيث', 'Herkunft', 'Das Dorf, **woher** mein Vater stammt, ist klein.', 'القرية التي ينحدر منها أبي صغيرة.'],
      ['als', 'عندما', 'nach Zeitangabe (Vergangenheit)', 'Ich erinnere mich an den Tag, **als** mein Sohn geboren wurde.', 'أتذكّر اليوم الذي وُلد فيه ابني.'],
      ['wer …, dem', 'من … فـ', 'wer + Dativ', '**Wer** ehrlich ist, **dem** glaubt man.', 'من كان صادقًا يصدّقه الناس.']
    ]
  },

  // [w-Wort, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['worüber', 'عمّا / بما', 'alles, worüber wir gesprochen haben', 'كلّ ما تحدّثنا عنه', '💬', 'sprechen über'],
    ['woran', 'بما / في ما', 'etwas, woran ich denke', 'شيء أفكّر فيه', '💭', 'denken an'],
    ['worauf', 'ما … عليه / إليه', 'das, worauf ich warte', 'ما أنتظره', '⏳', 'warten auf'],
    ['wofür', 'على ما / لما', 'nichts, wofür ich Geld ausgebe', 'لا شيء أصرف عليه المال', '💰', 'ausgeben für'],
    ['womit', 'بما', 'das, womit er arbeitet', 'ما يعمل به', '🔧', 'arbeiten mit'],
    ['wovon', 'عمّا', 'vieles, wovon sie träumt', 'أشياء كثيرة تحلم بها', '🌙', 'träumen von']
  ],
  praepHinweis: 'wor قبل حرف الجرّ الذي يبدأ بحرف متحرّك (an، auf، über، um، in): woran، worauf، worüber. وwo قبل الحرف الساكن: wofür، womit، wovon.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'was oder das?', ar: 'was أم das؟', niveau: 'B2', items: [
      { s: 'Das ist alles, ___ ich dir sagen kann.', o: ['was', 'das', 'wer'], a: 0, w: 'nach alles ← was.' },
      { s: 'Das ist das Buch, ___ ich dir empfohlen habe.', o: ['das', 'was', 'wo'], a: 0, w: 'Nomen ← das.' },
      { s: 'Es gibt nichts, ___ er nicht weiß.', o: ['was', 'das', 'den'], a: 0, w: 'nach nichts ← was.' },
      { s: 'Das Schönste, ___ ich gesehen habe, sind die Pyramiden.', o: ['was', 'das', 'wo'], a: 0, w: 'Superlativ ← was.' },
      { s: 'Sie hat die Stelle bekommen, ___ uns alle freut.', o: ['was', 'das', 'die'], a: 0, w: 'ganzer Satz ← was.' },
      { s: 'Das Haus, ___ wir gekauft haben, ist alt.', o: ['das', 'was', 'wo'], a: 0, w: 'Nomen ← das.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'wo(r) + Präposition', ar: 'wo(r) + حرف جرّ', niveau: 'B2', items: [
      { s: 'Das ist etwas, ___ ich mich sehr freue. (sich freuen über)', o: ['worüber', 'wofür', 'woran'], a: 0, w: 'über ← worüber.' },
      { s: 'Es gibt vieles, ___ ich gern denke. (denken an)', o: ['woran', 'worauf', 'wovon'], a: 0, w: 'an ← woran.' },
      { s: 'Er hat mir geholfen, ___ ich ihm danke. (danken für)', o: ['wofür', 'womit', 'worüber'], a: 0, w: 'für ← wofür.' },
      { s: 'Das ist alles, ___ ich warte. (warten auf)', o: ['worauf', 'wofür', 'woran'], a: 0, w: 'auf ← worauf.' },
      { s: 'Es ist nichts, ___ man Angst haben muss. (Angst haben vor)', o: ['wovor', 'wovon', 'wofür'], a: 0, w: 'vor ← wovor.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze', ar: 'أكمل', niveau: 'B2', items: [
      { s: '___ Hunger hat, soll etwas essen. (من)', a: ['Wer'], w: 'Wer.' },
      { s: 'Die Stadt, ___ ich geboren bin, heißt Mansura. (Ort)', a: ['wo'], w: 'wo.' },
      { s: 'Das ist das Einzige, ___ ich mir wünsche.', a: ['was'], w: 'was.' },
      { s: 'Der Tag, ___ ich in Deutschland ankam, war kalt. (Zeit, Vergangenheit)', a: ['als', 'an dem'], w: 'als.' },
      { s: 'Das Land, ___ er kommt, ist sehr schön. (Herkunft)', a: ['woher', 'aus dem'], w: 'woher.' },
      { s: 'Ich habe etwas gefunden, ___ ich lange gesucht habe. (suchen nach)', a: ['wonach'], w: 'nach ← wonach.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Das', 'ist', 'alles,', 'was', 'ich', 'weiß'], p: '.', alt: [], ar: 'هذا كلّ ما أعرفه.', g: 'alles, was.' },
      { w: ['Wer', 'viel', 'übt,', 'spricht', 'besser'], p: '.', alt: [], ar: 'من يتدرّب كثيرًا يتكلّم أفضل.', g: 'wer … Verb.' },
      { w: ['Er', 'kam', 'zu', 'spät,', 'was', 'mich', 'ärgerte'], p: '.', alt: [], ar: 'جاء متأخّرًا، وهذا أزعجني.', g: 'was nach Satz.' },
      { w: ['Das', 'ist', 'etwas,', 'worüber', 'wir', 'sprechen', 'müssen'], p: '.', alt: [], ar: 'هذا شيء يجب أن نتحدّث عنه.', g: 'worüber.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Das ist alles, das ich habe.', f: 3, k: 'was', w: 'nach alles ← was.' },
      { s: 'Er hat mich angerufen, das mich gefreut hat.', f: 4, k: 'was', w: 'ganzer Satz ← was.' },
      { s: 'Das ist etwas, über was ich oft nachdenke.', f: 3, k: 'worüber', w: 'Standard: worüber.' },
      { s: 'Wer zu spät kommt, den muss warten.', f: 4, k: 'der', w: 'warten: Subjekt ← der (Nominativ).' },
      { s: 'Das ist das Beste, das ich je gegessen habe.', f: 4, k: 'was', w: 'Superlativ ← was.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Ein besonderer Tag', ar: 'يوم مميّز', niveau: 'B2', stimme: 'w',
      saetze: [
        'Ich erinnere mich genau an den Tag, **als** ich meinen Mann kennengelernt habe.',
        'Es war in einem kleinen Café in Alexandria, **wo** ich oft mit Freundinnen saß.',
        'Er hat mir von seiner Reise erzählt, **was** mich sehr interessiert hat.',
        'Das war **das Schönste, was** mir in diesem Jahr passiert ist.',
        'Es gibt **nichts, was** ich an diesem Tag ändern würde.'
      ],
      fragen: [
        { s: 'Woran erinnert sich die Frau?', o: ['an den Tag, als sie ihren Mann kennenlernte', 'an ihre Hochzeit', 'an ihren ersten Arbeitstag'], a: 0, w: 'Kennenlernen.' },
        { s: 'Wo war das?', o: ['in einem Café in Alexandria', 'in einem Restaurant in Kairo', 'am Strand'], a: 0, w: 'Café Alexandria.' },
        { s: 'Was hat ihr Mann erzählt?', o: ['von seiner Reise', 'von seiner Arbeit', 'von seiner Familie'], a: 0, w: 'Reise.' },
        { s: 'Würde sie etwas ändern?', o: ['Nein, nichts.', 'Ja, das Wetter.', 'Ja, den Ort.'], a: 0, w: 'nichts.' }
      ] },
    { id: 'h2', titel: 'Regeln im Sprachkurs', ar: 'قواعد الدورة', niveau: 'B2', stimme: 'm',
      saetze: [
        '**Wer** zu spät kommt, klopft bitte leise an.',
        '**Alles, was** wir im Unterricht lernen, finden Sie auch online.',
        'Es gibt **einiges, worauf** Sie in der Prüfung achten müssen.',
        'Bringen Sie **das, was** Sie zu Hause geschrieben haben, zur Korrektur mit.',
        '**Wer** Fragen hat, **dem** helfe ich gern nach dem Unterricht.'
      ],
      fragen: [
        { s: 'Was sollen Teilnehmer tun, die zu spät kommen?', o: ['leise anklopfen', 'draußen warten', 'nach Hause gehen'], a: 0, w: 'anklopfen.' },
        { s: 'Wo findet man den Unterrichtsstoff?', o: ['online', 'in der Bibliothek', 'nirgends'], a: 0, w: 'online.' },
        { s: 'Was soll man zur Korrektur mitbringen?', o: ['die Texte von zu Hause', 'das Wörterbuch', 'den Ausweis'], a: 0, w: 'Texte.' },
        { s: 'Wann hilft der Lehrer bei Fragen?', o: ['nach dem Unterricht', 'vor dem Unterricht', 'am Wochenende'], a: 0, w: 'danach.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Das ist nicht alles, ___ ich sagen wollte.', o: ['was', 'das', 'wer'], a: 0, w: 'was.' },
    { typ: 'mc', s: '___ rastet, der rostet.', o: ['Wer', 'Was', 'Der'], a: 0, w: 'Sprichwort: Wer …' },
    { typ: 'mc', s: 'Sie hat gekündigt, ___ niemand verstanden hat.', o: ['was', 'das', 'die'], a: 0, w: 'was.' },
    { typ: 'mc', s: 'Das ist etwas, ___ ich mich interessiere. (sich interessieren für)', o: ['wofür', 'worüber', 'woran'], a: 0, w: 'wofür.' },
    { typ: 'mc', s: 'Die Stadt, ___ wir im Sommer fahren, liegt am Meer.', o: ['wohin', 'wo', 'woher'], a: 0, w: 'Richtung ← wohin.' },
    { typ: 'mc', s: 'Das Dorf, ___ mein Opa kommt, ist klein.', o: ['woher', 'wohin', 'wo'], a: 0, w: 'Herkunft ← woher.' },
    { typ: 'mc', s: 'Das Einzige, ___ mir fehlt, ist Zeit.', o: ['was', 'das', 'den'], a: 0, w: 'das Einzige ← was.' },
    { typ: 'mc', s: 'Ich denke oft an die Zeit, ___ ich Student war.', o: ['als', 'wenn', 'was'], a: 0, w: 'als.' },
    { typ: 'mc', s: 'Es gibt vieles, ___ ich träume. (träumen von)', o: ['wovon', 'woran', 'worauf'], a: 0, w: 'wovon.' },
    { typ: 'mc', s: 'Das ist der Film, ___ alle sprechen.', o: ['über den', 'worüber', 'was'], a: 0, w: 'Nomen ← Präposition + den.' },
    { typ: 'mc', s: 'Wer lügt, ___ glaubt man nicht.', o: ['dem', 'der', 'den'], a: 0, w: 'glauben + Dativ.' },
    { typ: 'mc', s: 'Das Café, ___ wir uns immer treffen, ist heute zu.', o: ['wo', 'wohin', 'was'], a: 0, w: 'wo.' },
    { typ: 'luecke', s: 'Das ist alles, ___ ich habe.', a: ['was'], w: 'was.' },
    { typ: 'luecke', s: '___ nicht arbeitet, soll auch nicht essen.', a: ['Wer'], w: 'Wer.' },
    { typ: 'luecke', s: 'Er hat die Prüfung bestanden, ___ seine Eltern stolz macht.', a: ['was'], w: 'was.' },
    { typ: 'luecke', s: 'Das ist etwas, ___ ich lange gewartet habe. (warten auf)', a: ['worauf'], w: 'worauf.' },
    { typ: 'luecke', s: 'Das Land, ___ ich gern reisen möchte, ist Japan. (Richtung)', a: ['wohin', 'in das'], w: 'wohin.' },
    { typ: 'luecke', s: 'Es gibt nichts, ___ ich mehr liebe.', a: ['was'], w: 'was.' },
    { typ: 'luecke', s: 'Das Beste, ___ du tun kannst, ist schlafen.', a: ['was'], w: 'was.' },
    { typ: 'luecke', s: 'Sie hat mir viel geholfen, ___ ich ihr danke. (danken für)', a: ['wofür'], w: 'wofür.' }
  ]
};
