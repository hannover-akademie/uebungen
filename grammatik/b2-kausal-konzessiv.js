/* Grammatiktrainer – Modul Kausale und konzessive Sätze (B2)
   kausal: weil, da, denn, nämlich, deshalb/deswegen/daher; wegen/aufgrund + Gen.; konzessiv: obwohl, obgleich, trotzdem, dennoch, zwar … aber; trotz + Gen. */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-kausal-konzessiv'] = {
  id: 'b2-kausal-konzessiv', titel: 'Kausale und konzessive Sätze', ar: 'جمل السبب وجمل التناقض', niveau: 'B2',
  intro: 'جمل السبب تجيب عن: لماذا؟ (weil، da، denn، deshalb، wegen). جمل التناقض (konzessiv) تقول: شيء متوقّع لم يحدث (obwohl، trotzdem، trotz، zwar … aber). المهمّ هو مكان الفعل: بعد weil/da/obwohl في آخر الجملة، بعد deshalb/trotzdem في المكان الثاني، بعد denn جملة عادية.',
  tabVerben: ['🔗', 'الروابط'],
  tabPraep: ['🔁', 'بحرف جرّ'],
  verbenTitel: 'Kausale und konzessive Konnektoren',
  verbenAr: 'روابط السبب والتناقض',
  verbenText: 'العمود الثالث: نوع الرابط ومكان الفعل.',
  verbenSuche: 'Konnektor suchen … · ابحث عن رابط',
  praepTitel: 'Satz ↔ Präposition',
  praepAr: 'جملة ↔ حرف جرّ',
  praepSvg: 'praep-gen',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى روابط السبب والتناقض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'weil und da', ar: 'weil وda', svg: 'nebensatz',
      text: 'weil وda يبدآن جملة فرعية، والفعل في آخرها. نستخدم da غالبًا إذا كان السبب معروفًا، وتكون الجملة في البداية غالبًا.',
      bsp: [['Ich bleibe zu Hause, **weil** ich krank bin.', 'أبقى في البيت لأنّني مريض.'],
            ['**Da** der Zug Verspätung hatte, kam ich zu spät.', 'بما أنّ القطار تأخّر، وصلت متأخّرًا.']] },
    { titel: 'denn und nämlich', ar: 'denn وnämlich', svg: '',
      text: 'denn يربط جملتين رئيسيّتين (مكانه صفر، والفعل في المكان الثاني). nämlich يأتي بعد الفعل في الجملة الثانية.',
      bsp: [['Ich bleibe zu Hause, **denn** ich bin krank.', 'أبقى في البيت، لأنّني مريض.'],
            ['Ich bleibe zu Hause. Ich bin **nämlich** krank.', 'أبقى في البيت، فأنا مريض.']] },
    { titel: 'deshalb, deswegen, daher', ar: 'deshalb وdeswegen وdaher', svg: '',
      text: 'هذه الكلمات تعبّر عن النتيجة وتأتي في المكان الأوّل، والفعل بعدها مباشرة.',
      bsp: [['Ich bin krank, **deshalb** bleibe ich zu Hause.', 'أنا مريض، لذلك أبقى في البيت.'],
            ['Es regnet. **Daher** fällt das Spiel aus.', 'إنّها تمطر، ولذلك تُلغى المباراة.']] },
    { titel: 'obwohl und trotzdem', ar: 'obwohl وtrotzdem', svg: '',
      text: 'obwohl يبدأ جملة فرعية (الفعل في آخرها). trotzdem وdennoch في المكان الأوّل أو بعد الفعل.',
      bsp: [['**Obwohl** es regnet, gehen wir spazieren.', 'رغم أنّها تمطر، نتمشّى.'],
            ['Es regnet. **Trotzdem** gehen wir spazieren.', 'إنّها تمطر، ومع ذلك نتمشّى.'],
            ['Die Wohnung ist **zwar** klein, **aber** sehr schön.', 'الشقّة صغيرة صحيح، لكنّها جميلة جدًّا.']] },
    { titel: 'wegen und trotz', ar: 'wegen وtrotz', svg: 'praep-gen',
      text: 'في الأسلوب الاسمي: wegen / aufgrund + Genitiv (سبب)، trotz + Genitiv (تناقض).',
      bsp: [['**Wegen des** Regens fällt das Spiel aus.', 'بسبب المطر تُلغى المباراة.'],
            ['**Trotz des** Regens gehen wir spazieren.', 'رغم المطر نتمشّى.'],
            ['**Aufgrund der** hohen Kosten wurde das Projekt gestoppt.', 'بسبب التكاليف المرتفعة أُوقف المشروع.']] }
  ],

  tabellen: [
    { titel: 'Verbposition', ar: 'مكان الفعل',
      kopf: ['Typ', 'kausal', 'konzessiv', 'Verb'],
      zeilen: [['Nebensatz', 'weil, da', 'obwohl, obgleich', 'am Ende'], ['Konjunktion (Position 0)', 'denn', 'aber (zwar … aber)', 'Position 2'], ['Adverb (Position 1)', 'deshalb, deswegen, daher', 'trotzdem, dennoch', 'direkt danach'], ['Präposition + Gen.', 'wegen, aufgrund', 'trotz', 'kein Verb']] },
    { titel: 'Ein Inhalt, vier Formen', ar: 'معنى واحد وأربعة أشكال',
      kopf: ['Form', 'Satz'],
      zeilen: [['weil', 'Weil es kalt ist, trage ich eine Jacke.'], ['deshalb', 'Es ist kalt, deshalb trage ich eine Jacke.'], ['wegen', 'Wegen der Kälte trage ich eine Jacke.'], ['obwohl', 'Obwohl es kalt ist, trage ich keine Jacke.'], ['trotzdem', 'Es ist kalt. Trotzdem trage ich keine Jacke.'], ['trotz', 'Trotz der Kälte trage ich keine Jacke.']] }
  ],

  // [Konnektor, Arabisch, Typ, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['weil', 'لأنّ', 'Nebensatz, Verb am Ende', 'Ich lerne Deutsch, **weil** ich in Deutschland arbeiten möchte.', 'أتعلّم الألمانية لأنّني أريد العمل في ألمانيا.'],
      ['denn', 'لأنّ', 'Position 0', 'Ich lerne Deutsch, **denn** ich möchte in Deutschland arbeiten.', 'أتعلّم الألمانية، لأنّني أريد العمل في ألمانيا.'],
      ['deshalb', 'لذلك', 'Position 1', 'Ich möchte in Deutschland arbeiten, **deshalb** lerne ich Deutsch.', 'أريد العمل في ألمانيا، لذلك أتعلّم الألمانية.'],
      ['obwohl', 'رغم أنّ', 'Nebensatz, Verb am Ende', '**Obwohl** ich müde bin, gehe ich zum Kurs.', 'رغم أنّني متعب، أذهب إلى الدورة.'],
      ['trotzdem', 'ومع ذلك', 'Position 1', 'Ich bin müde. **Trotzdem** gehe ich zum Kurs.', 'أنا متعب، ومع ذلك أذهب إلى الدورة.'],
      ['wegen', 'بسبب', 'Präposition + Gen.', '**Wegen** der Hitze bleiben wir drinnen.', 'بسبب الحرّ نبقى في الداخل.']
    ],
    b2: [
      ['da', 'بما أنّ', 'Nebensatz, oft am Anfang', '**Da** ich kein Auto habe, fahre ich mit dem Bus.', 'بما أنّه ليس عندي سيّارة، أركب الحافلة.'],
      ['nämlich', 'فـ / إذ', 'nach dem Verb', 'Ich komme nicht. Ich habe **nämlich** Fieber.', 'لن آتي، فعندي حمّى.'],
      ['daher / darum', 'لذلك', 'Position 1', 'Die Straße ist gesperrt, **daher** nehmen wir einen Umweg.', 'الشارع مغلق، لذلك نسلك طريقًا آخر.'],
      ['aufgrund', 'بسبب', 'Präposition + Gen.', '**Aufgrund** des Streiks fahren keine Busse.', 'بسبب الإضراب لا تسير الحافلات.'],
      ['obgleich', 'رغم أنّ', 'wie obwohl (formell)', '**Obgleich** er reich ist, lebt er sehr einfach.', 'رغم أنّه غنيّ، يعيش ببساطة شديدة.'],
      ['dennoch', 'ومع ذلك', 'wie trotzdem (formell)', 'Die Aufgabe war schwer, **dennoch** hat sie es geschafft.', 'كانت المهمّة صعبة، ومع ذلك نجحت.'],
      ['zwar … aber', 'صحيح … لكن', 'Doppelkonnektor', 'Das Hotel ist **zwar** teuer, **aber** sehr bequem.', 'الفندق غالٍ صحيح، لكنّه مريح جدًّا.'],
      ['trotz', 'رغم', 'Präposition + Gen.', '**Trotz** der Probleme ist das Projekt fertig geworden.', 'رغم المشكلات انتهى المشروع.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['wegen + Gen.', 'بسبب', 'wegen des Staus', 'بسبب الزحام', '🚗', '= weil es Stau gibt'],
    ['aufgrund + Gen.', 'بسبب (رسمي)', 'aufgrund der Krankheit', 'بسبب المرض', '🏥', '= weil er krank ist'],
    ['aus + Dat.', 'بدافع', 'aus Angst', 'خوفًا', '😨', 'Gefühle: aus Liebe, aus Neugier'],
    ['vor + Dat.', 'من شدّة', 'vor Freude weinen', 'يبكي من الفرح', '😂', 'ungewollte Reaktion'],
    ['trotz + Gen.', 'رغم', 'trotz des Regens', 'رغم المطر', '☔', '= obwohl es regnet'],
    ['ungeachtet + Gen.', 'بغضّ النظر عن', 'ungeachtet der Kritik', 'بغضّ النظر عن النقد', '📰', 'sehr formell']
  ],
  praepHinweis: 'في الكلام اليومي نسمع wegen dem Regen (Dativ)، لكنّ الصحيح في الكتابة والامتحان: wegen des Regens (Genitiv).',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Grund oder Gegengrund?', ar: 'سبب أم تناقض؟', niveau: 'B2', items: [
      { s: 'Ich gehe zum Arzt, ___ ich Schmerzen habe.', o: ['weil', 'obwohl', 'trotzdem'], a: 0, w: 'Grund ← weil.' },
      { s: '___ ich Schmerzen habe, gehe ich nicht zum Arzt.', o: ['Obwohl', 'Weil', 'Deshalb'], a: 0, w: 'Gegengrund ← obwohl.' },
      { s: 'Ich habe Hunger, ___ esse ich ein Brot.', o: ['deshalb', 'trotzdem', 'obwohl'], a: 0, w: 'Folge ← deshalb.' },
      { s: 'Ich habe keinen Hunger. ___ esse ich ein Brot.', o: ['Trotzdem', 'Deshalb', 'Weil'], a: 0, w: 'Gegengrund ← trotzdem.' },
      { s: '___ des Regens fahren wir ans Meer.', o: ['Trotz', 'Wegen', 'Obwohl'], a: 0, w: 'Gegengrund ← trotz.' },
      { s: '___ des Regens bleiben wir zu Hause.', o: ['Wegen', 'Trotz', 'Denn'], a: 0, w: 'Grund ← wegen.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Wo steht das Verb?', ar: 'أين الفعل؟', niveau: 'B2', items: [
      { s: 'Ich komme nicht, denn ich ___', o: ['habe keine Zeit.', 'keine Zeit habe.', 'keine Zeit.'], a: 0, w: 'denn ← Position 2.' },
      { s: 'Ich komme nicht, weil ich ___', o: ['keine Zeit habe.', 'habe keine Zeit.', 'habe Zeit keine.'], a: 0, w: 'weil ← Ende.' },
      { s: 'Ich habe keine Zeit, deshalb ___', o: ['komme ich nicht.', 'ich komme nicht.', 'ich nicht komme.'], a: 0, w: 'deshalb ← Verb direkt danach.' },
      { s: 'Obwohl es spät ist, ___', o: ['arbeitet er noch.', 'er arbeitet noch.', 'er noch arbeitet.'], a: 0, w: 'Hauptsatz beginnt mit dem Verb.' },
      { s: 'Ich rufe dich morgen an. Ich habe ___ heute keine Zeit.', o: ['nämlich', 'denn', 'weil'], a: 0, w: 'nämlich nach dem Verb.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze den Konnektor', ar: 'أكمل الرابط', niveau: 'B2', items: [
      { s: 'Das Handy ist ___ alt, aber es funktioniert noch gut.', a: ['zwar'], w: 'zwar … aber.' },
      { s: '___ der Zug Verspätung hatte, verpasste ich den Anschluss. (Grund, bekannt)', a: ['Da', 'Weil'], w: 'Da / Weil.' },
      { s: 'Sie hat viel gelernt. ___ hat sie die Prüfung nicht bestanden. (Gegengrund)', a: ['Trotzdem', 'Dennoch'], w: 'Trotzdem / Dennoch.' },
      { s: '___ des schlechten Wetters fiel das Konzert aus. (Grund)', a: ['Wegen', 'Aufgrund'], w: 'Wegen / Aufgrund.' },
      { s: '___ seiner Krankheit ging er zur Arbeit. (Gegengrund)', a: ['Trotz'], w: 'Trotz.' },
      { s: 'Die Straße ist nass, ___ es geregnet hat. (Nebensatz, Grund)', a: ['weil', 'da'], w: 'weil / da.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Obwohl', 'er', 'müde', 'ist,', 'arbeitet', 'er', 'weiter'], p: '.', alt: [], ar: 'رغم أنّه متعب، يواصل العمل.', g: 'obwohl … ist, arbeitet …' },
      { w: ['Wegen', 'des', 'Streiks', 'fahren', 'keine', 'Züge'], p: '.', alt: [], ar: 'بسبب الإضراب لا تسير القطارات.', g: 'wegen + Genitiv.' },
      { w: ['Es', 'ist', 'spät,', 'deshalb', 'gehen', 'wir', 'nach', 'Hause'], p: '.', alt: [], ar: 'الوقت متأخّر، لذلك نعود إلى البيت.', g: 'deshalb + Verb.' },
      { w: ['Trotz', 'der', 'Hitze', 'spielen', 'die', 'Kinder', 'draußen'], p: '.', alt: [], ar: 'رغم الحرّ يلعب الأطفال في الخارج.', g: 'trotz + Genitiv.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Ich bleibe zu Hause, weil ich bin krank.', f: 6, k: 'krank bin', w: 'weil ← Verb am Ende: weil ich krank bin.' },
      { s: 'Ich habe Hunger, trotzdem esse ich ein Brot.', f: 3, k: 'deshalb', w: 'Folge, kein Gegengrund ← deshalb.' },
      { s: 'Obwohl es kalt ist, trage ich deshalb keine Jacke.', f: 6, k: 'trotzdem', w: 'Gegengrund: kein deshalb.' },
      { s: 'Wegen dem Stau kam ich zu spät.', f: 1, k: 'des', w: 'wegen + Genitiv: wegen des Staus.' },
      { s: 'Trotzdem des Regens gehen wir spazieren.', f: 0, k: 'Trotz', w: 'Präposition: trotz + Genitiv.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Der verpasste Termin', ar: 'الموعد الفائت', niveau: 'B2', stimme: 'w',
      saetze: [
        'Gestern habe ich meinen Termin beim Arzt verpasst, **weil** mein Bus nicht kam.',
        '**Wegen** eines Streiks fuhren in der ganzen Stadt keine Busse.',
        'Ich habe **zwar** ein Taxi gesucht, **aber** es war keins frei.',
        '**Obwohl** ich sofort in der Praxis angerufen habe, war die Sprechstundenhilfe unfreundlich.',
        '**Trotzdem** habe ich einen neuen Termin für Freitag bekommen.'
      ],
      fragen: [
        { s: 'Warum hat die Frau den Termin verpasst?', o: ['Ihr Bus kam nicht.', 'Sie hat verschlafen.', 'Sie war krank.'], a: 0, w: 'Bus kam nicht.' },
        { s: 'Warum fuhren keine Busse?', o: ['wegen eines Streiks', 'wegen Schnee', 'wegen eines Unfalls'], a: 0, w: 'Streik.' },
        { s: 'Hat sie ein Taxi gefunden?', o: ['Nein, keins war frei.', 'Ja, sofort.', 'Ja, nach einer Stunde.'], a: 0, w: 'nein.' },
        { s: 'Wann ist der neue Termin?', o: ['am Freitag', 'am Montag', 'morgen'], a: 0, w: 'Freitag.' }
      ] },
    { id: 'h2', titel: 'Eine schwierige Entscheidung', ar: 'قرار صعب', niveau: 'B2', stimme: 'm',
      saetze: [
        'Ich habe mich entschieden, nach Deutschland zu gehen, **da** ich dort als Ingenieur arbeiten kann.',
        'Meine Familie war **zwar** traurig, **aber** sie hat mich unterstützt.',
        '**Trotz** der vielen Probleme am Anfang bin ich geblieben.',
        'Ich habe **nämlich** schnell nette Kollegen gefunden.',
        'Die Sprache war schwer, **deshalb** habe ich jeden Abend gelernt.'
      ],
      fragen: [
        { s: 'Warum ist der Mann nach Deutschland gegangen?', o: ['Er kann dort als Ingenieur arbeiten.', 'Er wollte studieren.', 'Seine Frau lebt dort.'], a: 0, w: 'Ingenieur.' },
        { s: 'Wie hat die Familie reagiert?', o: ['traurig, aber unterstützend', 'wütend', 'glücklich'], a: 0, w: 'traurig, aber unterstützt.' },
        { s: 'Warum ist er trotz der Probleme geblieben?', o: ['Er hat nette Kollegen gefunden.', 'Er hatte viel Geld.', 'Er wollte nicht zurückfliegen.'], a: 0, w: 'nette Kollegen.' },
        { s: 'Was hat er jeden Abend gemacht?', o: ['Deutsch gelernt', 'Sport gemacht', 'gekocht'], a: 0, w: 'gelernt.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich kann nicht kommen, ___ ich arbeiten muss.', o: ['weil', 'denn', 'deshalb'], a: 0, w: 'Verb am Ende ← weil.' },
    { typ: 'mc', s: 'Ich kann nicht kommen, ___ ich muss arbeiten.', o: ['denn', 'weil', 'obwohl'], a: 0, w: 'Position 2 ← denn.' },
    { typ: 'mc', s: 'Ich muss arbeiten, ___ kann ich nicht kommen.', o: ['deshalb', 'denn', 'weil'], a: 0, w: 'deshalb.' },
    { typ: 'mc', s: '___ sie wenig Geld hat, reist sie viel.', o: ['Obwohl', 'Weil', 'Da'], a: 0, w: 'obwohl.' },
    { typ: 'mc', s: 'Sie hat wenig Geld. ___ reist sie viel.', o: ['Trotzdem', 'Deshalb', 'Obwohl'], a: 0, w: 'trotzdem.' },
    { typ: 'mc', s: '___ der Kälte tragen wir Mützen.', o: ['Wegen', 'Trotz', 'Obwohl'], a: 0, w: 'wegen.' },
    { typ: 'mc', s: '___ der Kälte tragen die Kinder T-Shirts.', o: ['Trotz', 'Wegen', 'Weil'], a: 0, w: 'trotz.' },
    { typ: 'mc', s: 'Die Wohnung ist ___ groß, aber sehr teuer.', o: ['zwar', 'trotzdem', 'weil'], a: 0, w: 'zwar … aber.' },
    { typ: 'mc', s: 'Ich gehe früh ins Bett. Ich bin ___ sehr müde.', o: ['nämlich', 'denn', 'deshalb'], a: 0, w: 'nämlich.' },
    { typ: 'mc', s: '___ des Streiks wurden alle Flüge gestrichen.', o: ['Aufgrund', 'Trotz', 'Obwohl'], a: 0, w: 'aufgrund.' },
    { typ: 'mc', s: 'Er weinte ___ Freude.', o: ['vor', 'aus', 'wegen'], a: 0, w: 'vor Freude.' },
    { typ: 'mc', s: 'Er hat ihr ___ Liebe geholfen.', o: ['aus', 'vor', 'trotz'], a: 0, w: 'aus Liebe.' },
    { typ: 'luecke', s: '___ es regnet, gehen wir joggen. (Gegengrund)', a: ['Obwohl'], w: 'Obwohl.' },
    { typ: 'luecke', s: 'Ich bin krank, ___ gehe ich nicht zur Arbeit. (Folge)', a: ['deshalb', 'deswegen', 'daher', 'darum'], w: 'deshalb.' },
    { typ: 'luecke', s: '___ des Regens spielen sie Fußball. (Gegengrund)', a: ['Trotz'], w: 'Trotz.' },
    { typ: 'luecke', s: 'Wegen ___ Unfalls war die Straße gesperrt. (der Unfall)', a: ['des'], w: 'Genitiv: des.' },
    { typ: 'luecke', s: 'Er ist ___ klein, aber sehr stark.', a: ['zwar'], w: 'zwar.' },
    { typ: 'luecke', s: 'Sie lernt viel, ___ sie die Prüfung bestehen will. (Nebensatz)', a: ['weil', 'da'], w: 'weil.' },
    { typ: 'luecke', s: 'Er war krank. ___ ist er zur Arbeit gegangen. (Gegengrund)', a: ['Trotzdem', 'Dennoch'], w: 'Trotzdem.' },
    { typ: 'luecke', s: 'Ich trinke keinen Kaffee, ___ ich kann sonst nicht schlafen. (Position 0)', a: ['denn'], w: 'denn.' }
  ]
};
