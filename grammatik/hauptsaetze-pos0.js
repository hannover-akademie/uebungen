/* Grammatiktrainer – Modul Hauptsätze verbinden: Position 0 (A2, Einheit 40)
   und, oder, aber, denn, sondern (ADUSO), Komma, Subjekt weglassen, doch / beziehungsweise (B1) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['hauptsaetze-pos0'] = {
  id: 'hauptsaetze-pos0', titel: 'Hauptsätze verbinden (Position 0)', ar: 'ربط الجمل الرئيسية: und, aber, oder, denn', niveau: 'A2–B1',
  intro: 'الكلمات und، aber، oder، denn، sondern تربط بين جملتين رئيسيتين. هي تقف في المكان صفر (Position 0)، أي أنها لا تُحسب. بعدها تأتي الجملة الثانية بترتيبها العادي: الفاعل ثم الفعل. لحفظها تذكّر الكلمة ADUSO.',
  tabVerben: ['🔗', 'أدوات الربط'],
  tabPraep: ['🧭', 'مقارنة الأدوات'],
  verbenTitel: 'Konnektoren und feste Kombinationen',
  verbenAr: 'أدوات الربط وتراكيبها حسب المستوى',
  verbenText: 'في العمود الثالث مكان الأداة وهل نضع فاصلة.',
  verbenSuche: 'Konnektor suchen … · ابحث عن أداة',
  praepTitel: 'Position 0, Position 1 oder Nebensatz?',
  praepAr: 'نفس المعنى بثلاث طرق مختلفة',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. أدوات الربط بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Position 0: ADUSO', ar: 'المكان صفر', svg: 'pos0',
      text: 'aber، denn، und، sondern، oder تقف بين الجملتين ولا تغيّر الترتيب. بعدها: الفاعل في المكان 1 والفعل في المكان 2، تمامًا كجملة عادية. ويمكن أيضًا أن يأتي شيء آخر في المكان 1، ثم الفعل، ثم الفاعل.',
      bsp: [['Ich lerne Deutsch, **denn** ich möchte in Deutschland arbeiten.', 'أتعلّم الألمانية لأنني أريد أن أعمل في ألمانيا.'],
            ['Ich habe heute keine Zeit, **aber** morgen habe ich frei.', 'ليس عندي وقت اليوم، لكن غدًا عندي عطلة.'],
            ['Wir essen zuerst, **und** dann gehen wir spazieren.', 'نأكل أولًا، ثم نتمشّى.']] },
    { titel: 'und', ar: 'و', svg: '',
      text: 'und تجمع بين معلومتين. لا نحتاج فاصلة قبلها عادةً. وإذا كان الفاعل نفسه في الجملتين، يمكن حذفه في الجملة الثانية.',
      bsp: [['Ich koche **und** mein Mann deckt den Tisch.', 'أنا أطبخ وزوجي يجهّز المائدة.'],
            ['Ich stehe auf **und** dusche.', 'أستيقظ وأستحم.'],
            ['Mein Vater ist Arzt **und** meine Mutter ist Lehrerin.', 'أبي طبيب وأمي مدرّسة.']] },
    { titel: 'oder', ar: 'أو', svg: '',
      text: 'oder تعطي اختيارًا بين شيئين. لا نحتاج فاصلة قبلها عادةً. وتأتي كثيرًا في الأسئلة.',
      bsp: [['Möchten Sie Tee **oder** Kaffee?', 'هل تريد شايًا أم قهوة؟'],
            ['Gehen wir ins Kino **oder** bleiben wir zu Hause?', 'هل نذهب إلى السينما أم نبقى في البيت؟'],
            ['Ich rufe dich an **oder** ich schreibe dir.', 'سأتصل بك أو أكتب لك.']] },
    { titel: 'aber', ar: 'لكن', svg: '',
      text: 'aber تعبّر عن تناقض أو شيء غير متوقّع. نضع قبلها فاصلة دائمًا.',
      bsp: [['Die Wohnung ist schön, **aber** sie ist zu teuer.', 'الشقة جميلة، لكنها غالية جدًا.'],
            ['Ich bin müde, **aber** ich muss noch arbeiten.', 'أنا متعب، لكن يجب أن أعمل بعد.'],
            ['Das Essen ist teuer, **aber** sehr lecker.', 'الأكل غالٍ، لكنه لذيذ جدًا.']] },
    { titel: 'denn', ar: 'لأن (السبب)', svg: '',
      text: 'denn تذكر السبب. نضع قبلها فاصلة. الفعل بعد denn في المكان 2، أما بعد weil فالفعل في آخر الجملة. لا نبدأ الجملة بـ denn.',
      bsp: [['Ich bleibe zu Hause, **denn** ich bin krank.', 'أبقى في البيت لأنني مريض.'],
            ['Wir nehmen ein Taxi, **denn** es regnet.', 'نأخذ تاكسي لأنها تمطر.'],
            ['Ich bleibe zu Hause, **weil** ich krank *bin*.', 'نفس المعنى مع weil: الفعل في الآخر.']] },
    { titel: 'sondern', ar: 'بل (تصحيح بعد النفي)', svg: '',
      text: 'sondern تأتي فقط بعد نفي بـ nicht أو kein، وتصحّح المعلومة: ليس هذا، بل ذاك. نضع قبلها فاصلة. وإذا لم يوجد نفي نستخدم aber.',
      bsp: [['Ich komme nicht aus Syrien, **sondern** aus Ägypten.', 'لست من سوريا، بل من مصر.'],
            ['Das ist kein Tee, **sondern** Kaffee.', 'هذا ليس شايًا، بل قهوة.'],
            ['Wir fahren nicht mit dem Auto, **sondern** wir nehmen den Zug.', 'لن نسافر بالسيارة، بل نأخذ القطار.']] },
    { titel: 'Komma und Subjekt', ar: 'الفاصلة وحذف الفاعل', svg: '',
      text: 'قبل aber، denn، sondern توجد فاصلة دائمًا. قبل und و oder لا نحتاج فاصلة. ومع und و oder يمكن حذف الفاعل إذا كان نفسه. أما بعد denn فلا نحذف الفاعل أبدًا.',
      bsp: [['Er kommt nach Hause **und** isst sofort.', 'يأتي إلى البيت ويأكل فورًا.'],
            ['Wir gehen ins Kino **oder** bleiben zu Hause.', 'نذهب إلى السينما أو نبقى في البيت.'],
            ['Er isst nichts, **denn** er hat keinen Hunger.', 'لا يأكل شيئًا لأنه ليس جائعًا.']] },
    { titel: 'doch und beziehungsweise (B1)', ar: 'أدوات في المستوى B1', svg: '',
      text: 'doch بين جملتين تعني تقريبًا aber، وتأتي كثيرًا في اللغة المكتوبة. و beziehungsweise (bzw.) تعني «أو بالأحرى» أو «على الترتيب». ويوجد أيضًا أدوات ربط مزدوجة مثل nicht nur … sondern auch، وستتعلّمها في درس B1.',
      bsp: [['Er wollte pünktlich sein, **doch** der Zug hatte Verspätung.', 'أراد أن يكون في الموعد، لكن القطار تأخّر.'],
            ['Die Kurse A2 und B1 kosten 200 **bzw.** 250 Euro.', 'دورتا A2 و B1 تكلّفان 200 و250 يورو على الترتيب.'],
            ['Er spricht **nicht nur** Arabisch, **sondern auch** Deutsch.', 'هو لا يتكلّم العربية فقط، بل الألمانية أيضًا.']] }
  ],

  tabellen: [
    { titel: 'Die fünf Konnektoren', ar: 'أدوات الربط الخمس',
      kopf: ['Konnektor', 'Bedeutung', 'Komma', 'Beispiel'],
      zeilen: [['**und**', 'و', 'nein', 'Ich koche und du spülst.'], ['**oder**', 'أو', 'nein', 'Kommst du heute oder morgen?'], ['**aber**', 'لكن', 'ja', 'Ich bin müde, aber ich kann nicht schlafen.'], ['**denn**', 'لأن', 'ja', 'Ich esse nichts, denn ich habe keinen Hunger.'], ['**sondern**', 'بل', 'ja', 'Ich wohne nicht in Berlin, sondern in Hannover.']] },
    { titel: 'Die Wortstellung', ar: 'ترتيب الكلمات بعد الأداة',
      kopf: ['Satz 1', 'Position 0', 'Position 1', 'Position 2', 'Rest'],
      zeilen: [['Ich esse nichts,', '**denn**', 'ich', '*habe*', 'keinen Hunger.'], ['Heute arbeite ich,', '**aber**', 'morgen', '*habe*', 'ich frei.'], ['Wir essen zuerst,', '**und**', 'dann', '*gehen*', 'wir spazieren.'], ['Ich fahre nicht weg,', '**sondern**', 'ich', '*bleibe*', 'zu Hause.'], ['Kommst du mit', '**oder**', '–', '*bleibst*', 'du hier?']],
      hinweis: 'في السؤال بعد oder يأتي الفعل مباشرة، لأن سؤال نعم ولا يبدأ بالفعل.' },
    { titel: 'Ein Grund – drei Möglichkeiten', ar: 'السبب والنتيجة بثلاث طرق',
      kopf: ['Typ', 'Beispiel', 'Verb'],
      zeilen: [['Position 0', 'Ich bleibe zu Hause, **denn** ich *bin* krank.', 'Position 2'], ['Position 1', 'Ich bin krank, **deshalb** *bleibe* ich zu Hause.', 'Position 2, Subjekt danach'], ['Nebensatz', 'Ich bleibe zu Hause, **weil** ich krank *bin*.', 'am Ende']],
      hinweis: 'deshalb في الدرس التالي، و weil في درس الجمل الفرعية.' }
  ],

  // [Konnektor, Arabisch, Position / Komma, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['und', 'و', 'Position 0 · ohne Komma', 'Ich heiße Ali **und** komme aus Ägypten.', 'اسمي علي وأنا من مصر.'],
      ['oder', 'أو', 'Position 0 · ohne Komma', 'Möchtest du Wasser **oder** Saft?', 'هل تريد ماءً أم عصيرًا؟'],
      ['aber', 'لكن', 'Position 0 · mit Komma', 'Das Kleid ist schön, **aber** teuer.', 'الفستان جميل، لكنه غالٍ.'],
      ['und dann', 'ثم', 'und (0) + dann (1)', 'Ich frühstücke, **und dann** gehe ich zur Arbeit.', 'أفطر، ثم أذهب إلى العمل.'],
      ['oder lieber', 'أم تفضّل', 'Position 0', 'Möchtest du Tee **oder lieber** Kaffee?', 'هل تريد شايًا أم تفضّل القهوة؟'],
      ['aber auch', 'لكن أيضًا', 'Position 0 · mit Komma', 'Die Arbeit ist schwer, **aber auch** interessant.', 'العمل صعب، لكنه مثير للاهتمام أيضًا.']
    ],
    a2: [
      ['denn', 'لأن', 'Position 0 · mit Komma', 'Ich lerne Deutsch, **denn** ich möchte hier arbeiten.', 'أتعلّم الألمانية لأنني أريد أن أعمل هنا.'],
      ['sondern', 'بل', 'nach nicht / kein · mit Komma', 'Ich trinke keinen Kaffee, **sondern** Tee.', 'لا أشرب القهوة، بل الشاي.'],
      ['nicht …, sondern', 'ليس … بل', 'Korrektur', 'Er ist **nicht** Lehrer, **sondern** Arzt.', 'هو ليس مدرّسًا، بل طبيب.'],
      ['und deshalb', 'ولذلك', 'und (0) + deshalb (1)', 'Ich war krank, **und deshalb** konnte ich nicht kommen.', 'كنت مريضًا، ولذلك لم أستطع الحضور.'],
      ['aber trotzdem', 'لكن رغم ذلك', 'aber (0) + trotzdem (1)', 'Es regnet, **aber trotzdem** gehen wir spazieren.', 'إنها تمطر، لكن رغم ذلك نتمشّى.'],
      ['oder auch', 'أو أيضًا', 'Position 0', 'Sie können bar bezahlen **oder auch** mit Karte.', 'يمكنك الدفع نقدًا أو بالبطاقة أيضًا.']
    ],
    b1: [
      ['doch', 'لكن (كتابي)', 'Position 0 · mit Komma', 'Wir wollten grillen, **doch** dann hat es geregnet.', 'أردنا أن نشوي، لكنها أمطرت.'],
      ['beziehungsweise (bzw.)', 'أو بالأحرى / على الترتيب', 'Position 0', 'Ich komme am Montag **bzw.** am Dienstag.', 'سآتي يوم الاثنين أو بالأحرى الثلاثاء.'],
      ['nicht nur …, sondern auch', 'ليس فقط … بل أيضًا', 'Doppelkonnektor', 'Sie ist **nicht nur** nett, **sondern auch** klug.', 'هي ليست لطيفة فقط، بل ذكية أيضًا.'],
      ['entweder … oder', 'إمّا … أو', 'Doppelkonnektor', '**Entweder** du hilfst mir, **oder** ich mache es allein.', 'إمّا أن تساعدني، أو أفعلها وحدي.'],
      ['sowohl … als auch', 'كلٌّ من … و', 'Doppelkonnektor', 'Ich spreche **sowohl** Arabisch **als auch** Deutsch.', 'أتكلّم العربية والألمانية كلتيهما.'],
      ['zwar …, aber', 'صحيح أنّ … لكن', 'Doppelkonnektor', 'Die Wohnung ist **zwar** klein, **aber** sie ist billig.', 'صحيح أن الشقة صغيرة، لكنها رخيصة.'],
      ['weder … noch', 'لا … ولا', 'Doppelkonnektor', 'Ich trinke **weder** Kaffee **noch** Tee.', 'لا أشرب القهوة ولا الشاي.']
    ]
  },

  // [Wort, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['denn', 'لأن', 'Ich gehe nach Hause, **denn** ich bin müde.', 'أذهب إلى البيت لأنني متعب.', '', 'Position 0'],
    ['deshalb / deswegen / darum', 'لذلك', 'Ich bin müde, **deshalb** gehe ich nach Hause.', 'أنا متعب، لذلك أذهب إلى البيت.', '', 'Position 1'],
    ['weil / da', 'لأن', 'Ich gehe nach Hause, **weil** ich müde bin.', 'أذهب إلى البيت لأنني متعب.', '', 'Nebensatz'],
    ['aber', 'لكن', 'Ich bin müde, **aber** ich arbeite weiter.', 'أنا متعب، لكنني أواصل العمل.', '', 'Position 0'],
    ['trotzdem', 'ومع ذلك', 'Ich bin müde, **trotzdem** arbeite ich weiter.', 'أنا متعب، ومع ذلك أواصل العمل.', '', 'Position 1'],
    ['obwohl', 'رغم أنّ', 'Ich arbeite weiter, **obwohl** ich müde bin.', 'أواصل العمل رغم أنني متعب.', '', 'Nebensatz'],
    ['und', 'و', 'Ich esse **und** dann schlafe ich.', 'آكل ثم أنام.', '', 'Position 0'],
    ['dann / danach', 'ثم / بعد ذلك', 'Ich esse, **dann** schlafe ich.', 'آكل، ثم أنام.', '', 'Position 1'],
    ['nachdem (B1)', 'بعد أن', '**Nachdem** ich gegessen habe, schlafe ich.', 'بعد أن آكل أنام.', '', 'Nebensatz'],
    ['oder', 'أو', 'Beeil dich, **oder** wir verpassen den Bus!', 'أسرع، أو سيفوتنا الباص!', '', 'Position 0'],
    ['sonst', 'وإلّا', 'Beeil dich, **sonst** verpassen wir den Bus!', 'أسرع، وإلّا سيفوتنا الباص!', '', 'Position 1']
  ],
  praepHinweis: 'Position 0: الفعل بعد الفاعل. Position 1: الفعل مباشرة بعد الأداة. Nebensatz: الفعل في الآخر.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welcher Konnektor?', ar: 'اختر أداة الربط المناسبة', niveau: 'A2', items: [
      { s: 'Ich trinke gern Tee, ___ ich trinke keinen Kaffee.', o: ['aber', 'denn', 'oder'], a: 0, w: 'Gegensatz ← aber.' },
      { s: 'Ich bleibe zu Hause, ___ ich bin krank.', o: ['denn', 'aber', 'oder'], a: 0, w: 'Grund ← denn.' },
      { s: 'Möchtest du Tee ___ Kaffee?', o: ['oder', 'denn', 'sondern'], a: 0, w: 'Auswahl ← oder.' },
      { s: 'Das ist kein Tee, ___ Kaffee.', o: ['sondern', 'aber', 'denn'], a: 0, w: 'nach kein ← sondern.' },
      { s: 'Ich koche ___ mein Mann deckt den Tisch.', o: ['und', 'denn', 'sondern'], a: 0, w: 'beides ← und.' },
      { s: 'Die Wohnung ist schön, ___ sie ist zu teuer.', o: ['aber', 'denn', 'sondern'], a: 0, w: 'Gegensatz ← aber.' },
      { s: 'Wir fahren nicht nach Berlin, ___ nach Hamburg.', o: ['sondern', 'aber', 'oder'], a: 0, w: 'nach nicht ← sondern.' },
      { s: 'Ich lerne Deutsch, ___ ich möchte in Deutschland studieren.', o: ['denn', 'oder', 'sondern'], a: 0, w: 'Grund ← denn.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Das Verb auf Position 2', ar: 'اكتب الفعل في الجملة الثانية', niveau: 'A2', items: [
      { s: 'Ich gehe heute nicht zur Arbeit, denn ich ___ Fieber. (haben)', a: ['habe'], w: 'denn + Subjekt + Verb.' },
      { s: 'Wir möchten ans Meer fahren, aber das Wetter ___ schlecht. (sein)', a: ['ist'], w: 'aber + Subjekt + Verb.' },
      { s: 'Mein Sohn spielt Fußball und meine Tochter ___ Klavier. (spielen)', a: ['spielt'], w: 'und + Subjekt + Verb.' },
      { s: 'Kommst du heute oder ___ du morgen? (kommen)', a: ['kommst'], w: 'Frage ← Verb zuerst.' },
      { s: 'Sie arbeitet nicht, sondern sie ___ an der Uni. (studieren)', a: ['studiert'], w: 'sondern + Subjekt + Verb.' },
      { s: 'Ich rufe dich an, denn ich ___ eine Frage. (haben)', a: ['habe'], w: 'denn + Subjekt + Verb.' },
      { s: 'Er ist müde, aber er ___ noch arbeiten. (müssen)', a: ['muss'], w: 'Modalverb auf Position 2.' },
      { s: 'Wir essen zuerst, und dann ___ wir spazieren. (gehen)', a: ['gehen'], w: 'dann auf Position 1 ← Verb danach.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'Komma oder kein Komma?', ar: 'هل نحتاج فاصلة قبل الأداة؟', niveau: 'A2',
      gruppen: ['mit Komma', 'ohne Komma'], items: [
      { s: 'Ich bin müde *aber* ich kann nicht schlafen.', a: 0, w: 'vor aber immer Komma.' },
      { s: 'Ich koche *und* du spülst.', a: 1, w: 'vor und meistens kein Komma.' },
      { s: 'Er kommt nicht *denn* er ist krank.', a: 0, w: 'vor denn immer Komma.' },
      { s: 'Trinkst du Tee *oder* Kaffee?', a: 1, w: 'vor oder meistens kein Komma.' },
      { s: 'Das ist nicht rot *sondern* orange.', a: 0, w: 'vor sondern immer Komma.' },
      { s: 'Wir kaufen Brot *und* Käse.', a: 1, w: 'kein Komma.' },
      { s: 'Ich esse gern Fisch *aber* kein Fleisch.', a: 0, w: 'vor aber Komma.' },
      { s: 'Bleiben wir hier *oder* gehen wir?', a: 1, w: 'kein Komma.' },
      { s: 'Ich lerne viel *denn* die Prüfung ist schwer.', a: 0, w: 'vor denn Komma.' },
      { s: 'Sie singt *und* er spielt Gitarre.', a: 1, w: 'kein Komma.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'aber oder sondern?', ar: 'aber أم sondern؟', niveau: 'A2', items: [
      { s: 'Ich komme nicht aus Syrien, ___ aus Ägypten.', o: ['sondern', 'aber'], a: 0, w: 'Korrektur nach nicht ← sondern.' },
      { s: 'Ich komme aus Ägypten, ___ ich wohne in Deutschland.', o: ['aber', 'sondern'], a: 0, w: 'kein nicht/kein ← aber.' },
      { s: 'Das Auto ist nicht neu, ___ es fährt gut.', o: ['aber', 'sondern'], a: 0, w: 'Gegensatz, keine Korrektur ← aber.' },
      { s: 'Das Auto ist nicht neu, ___ alt.', o: ['sondern', 'aber'], a: 0, w: 'Korrektur ← sondern.' },
      { s: 'Er hat kein Auto, ___ ein Fahrrad.', o: ['sondern', 'aber'], a: 0, w: 'Korrektur nach kein ← sondern.' },
      { s: 'Ich spreche kein Englisch, ___ ich verstehe ein bisschen.', o: ['aber', 'sondern'], a: 0, w: 'Gegensatz ← aber.' },
      { s: 'Wir gehen heute nicht ins Kino, ___ ins Theater.', o: ['sondern', 'aber'], a: 0, w: 'Korrektur ← sondern.' },
      { s: 'Das Essen ist teuer, ___ sehr lecker.', o: ['aber', 'sondern'], a: 0, w: 'keine Negation ← aber.' }
    ] },
    { id: 'u5', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'A2', items: [
      { w: ['Ich', 'koche', 'und', 'mein', 'Mann', 'deckt', 'den', 'Tisch'], p: '.', alt: [['Mein', 'Mann', 'deckt', 'den', 'Tisch', 'und', 'ich', 'koche']], ar: 'أنا أطبخ وزوجي يجهّز المائدة.', g: 'und: Position 0.' },
      { w: ['Möchtest', 'du', 'Tee', 'oder', 'Kaffee'], p: '?', alt: [['Möchtest', 'du', 'Kaffee', 'oder', 'Tee']], ar: 'هل تريد شايًا أم قهوة؟', g: 'oder: Auswahl.' },
      { w: ['Wir', 'essen', 'zuerst', 'und', 'dann', 'gehen', 'wir', 'spazieren'], p: '.', alt: [['Zuerst', 'essen', 'wir', 'und', 'dann', 'gehen', 'wir', 'spazieren']], ar: 'نأكل أولًا ثم نتمشّى.', g: 'und (0) + dann (1) + Verb (2).' },
      { w: ['Ich', 'stehe', 'auf', 'und', 'dusche'], p: '.', alt: [], ar: 'أستيقظ وأستحم.', g: 'gleiches Subjekt ← weglassen.' },
      { w: ['Gehen', 'wir', 'ins', 'Kino', 'oder', 'bleiben', 'wir', 'zu', 'Hause'], p: '?', alt: [['Bleiben', 'wir', 'zu', 'Hause', 'oder', 'gehen', 'wir', 'ins', 'Kino']], ar: 'هل نذهب إلى السينما أم نبقى في البيت؟', g: 'Ja/Nein-Frage ← Verb zuerst.' },
      { w: ['Er', 'trinkt', 'Tee', 'und', 'sie', 'trinkt', 'Kaffee'], p: '.', alt: [['Sie', 'trinkt', 'Kaffee', 'und', 'er', 'trinkt', 'Tee']], ar: 'هو يشرب الشاي وهي تشرب القهوة.', g: 'und: Position 0.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الأداة الخطأ', niveau: 'A2', items: [
      { s: 'Ich komme nicht aus Syrien, aber aus Ägypten.', f: 5, k: 'sondern', w: 'nach nicht + Korrektur ← sondern.' },
      { s: 'Möchtest du Tee aber Kaffee trinken?', f: 3, k: 'oder', w: 'Auswahl ← oder.' },
      { s: 'Ich gehe heute nicht spazieren, sondern es regnet.', f: 5, k: 'denn', w: 'Grund ← denn.' },
      { s: 'Das Wetter ist schön, denn es ist kalt.', f: 4, k: 'aber', w: 'Gegensatz ← aber.' },
      { s: 'Sie ist nicht Lehrerin, aber Ärztin.', f: 4, k: 'sondern', w: 'Korrektur ← sondern.' },
      { s: 'Mein Bruder wohnt in Kairo, oder meine Schwester wohnt in Alexandria.', f: 5, k: 'und', w: 'beides ist wahr ← und.' },
      { s: 'Ich spiele nicht Fußball, oder Basketball.', f: 4, k: 'sondern', w: 'Korrektur ← sondern.' },
      { s: 'Wir haben Hunger, denn wir essen jetzt.', f: 3, k: 'und', w: 'denn nennt den Grund, das passt hier nicht ← und.' }
    ] },
    { id: 'u7', typ: 'mc', titel: 'Wie geht der Satz weiter?', ar: 'اختر الترتيب الصحيح بعد الأداة', niveau: 'A2', items: [
      { s: 'Ich esse kein Fleisch, denn ___', o: ['ich bin Vegetarier.', 'bin ich Vegetarier.', 'ich Vegetarier bin.'], a: 0, w: 'denn + Subjekt + Verb.' },
      { s: 'Ich habe Zeit, aber ___', o: ['heute bin ich müde.', 'heute ich bin müde.', 'ich heute müde bin.'], a: 0, w: 'heute (1) + Verb (2) + Subjekt.' },
      { s: 'Wir bleiben zu Hause, denn ___', o: ['es regnet.', 'regnet es.', 'es regnen.'], a: 0, w: 'denn + Subjekt + Verb.' },
      { s: 'Er wohnt in Hannover, und ___', o: ['seine Familie lebt in Kairo.', 'lebt seine Familie in Kairo.', 'seine Familie in Kairo lebt.'], a: 0, w: 'und + Subjekt + Verb.' },
      { s: 'Ich arbeite heute, aber ___', o: ['morgen habe ich frei.', 'morgen ich habe frei.', 'ich morgen frei habe.'], a: 0, w: 'morgen (1) + Verb (2).' },
      { s: 'Ich kann nicht kommen, denn ___', o: ['ich muss arbeiten.', 'muss ich arbeiten.', 'ich arbeiten muss.'], a: 0, w: 'denn: Verb auf Position 2.' },
      { s: 'Das ist nicht mein Handy, sondern ___', o: ['das gehört meinem Bruder.', 'gehört das meinem Bruder.', 'das meinem Bruder gehört.'], a: 0, w: 'sondern + Subjekt + Verb.' },
      { s: 'Ich lerne viel, und ___', o: ['deshalb spreche ich gut.', 'deshalb ich spreche gut.', 'ich deshalb spreche gut.'], a: 0, w: 'deshalb (1) + Verb (2).' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Mehr Konnektoren (B1)', ar: 'أدوات ربط متقدّمة', niveau: 'B1', items: [
      { s: 'Er wollte pünktlich sein, ___ der Zug hatte Verspätung.', o: ['doch', 'denn', 'oder'], a: 0, w: 'doch = aber.' },
      { s: 'Bitte rufen Sie mich an ___ schreiben Sie mir eine E-Mail.', o: ['oder', 'denn', 'sondern'], a: 0, w: 'Auswahl ← oder.' },
      { s: 'Das Kind ist nicht müde, ___ hungrig.', o: ['sondern', 'aber', 'denn'], a: 0, w: 'Korrektur ← sondern.' },
      { s: 'Die Kurse A2 und B1 kosten 200 ___ 250 Euro.', o: ['bzw.', 'denn', 'sondern'], a: 0, w: 'beziehungsweise = على الترتيب.' },
      { s: 'Ich mache den Test nicht heute, ___ morgen.', o: ['sondern', 'aber', 'denn'], a: 0, w: 'Korrektur ← sondern.' },
      { s: 'Sie ist zwar müde, ___ sie geht noch einkaufen.', o: ['aber', 'sondern', 'denn'], a: 0, w: 'zwar … aber.' },
      { s: 'Entweder du hilfst mir, ___ ich mache es allein.', o: ['oder', 'und', 'aber'], a: 0, w: 'entweder … oder.' },
      { s: 'Er spricht nicht nur Arabisch, ___ auch Deutsch.', o: ['sondern', 'aber', 'und'], a: 0, w: 'nicht nur … sondern auch.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Monas Tag', ar: 'يوم منى', niveau: 'A2', stimme: 'w',
      saetze: [
        'Ich heiße Mona **und** komme aus Alexandria.',
        'Ich wohne jetzt in Hannover, **denn** mein Mann arbeitet hier.',
        'Morgens bringe ich die Kinder zur Schule, **und** dann gehe ich zum Deutschkurs.',
        'Der Kurs ist nicht leicht, **aber** die Lehrerin erklärt alles sehr gut.',
        'Mittags koche ich zu Hause, **oder** wir essen bei meiner Schwester.',
        'Am Nachmittag arbeite ich nicht, **sondern** ich mache Hausaufgaben mit den Kindern.',
        'Abends bin ich oft müde, **aber** ich lese noch ein bisschen auf Deutsch.',
        'Ich lerne fleißig, **denn** ich möchte im Sommer die B1-Prüfung machen.'
      ],
      fragen: [
        { s: 'Woher kommt Mona?', o: ['aus Alexandria', 'aus Kairo', 'aus Assuan'], a: 0, w: 'Ich komme aus Alexandria.' },
        { s: 'Warum wohnt sie in Hannover?', o: ['Ihr Mann arbeitet hier.', 'Sie studiert hier.', 'Ihre Schwester wohnt hier.'], a: 0, w: 'denn mein Mann arbeitet hier.' },
        { s: 'Was macht sie am Nachmittag?', o: ['Hausaufgaben mit den Kindern', 'Sie arbeitet.', 'Sie kocht.'], a: 0, w: 'sondern ich mache Hausaufgaben mit den Kindern.' },
        { s: 'Warum lernt sie fleißig?', o: ['Sie möchte die B1-Prüfung machen.', 'Sie möchte studieren.', 'Sie braucht eine neue Arbeit.'], a: 0, w: 'denn ich möchte die B1-Prüfung machen.' }
      ] },
    { id: 'h2', titel: 'Fußball oder Kino?', ar: 'كرة القدم أم السينما؟', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        'Hallo Karim, hast du heute Abend Zeit, **oder** musst du arbeiten?',
        'Ich habe Zeit, **aber** ich muss zuerst noch einkaufen.',
        'Wollen wir ins Kino gehen, **oder** spielen wir lieber Fußball?',
        'Ich möchte nicht ins Kino, **sondern** lieber Fußball spielen.',
        'Gut, **denn** das Wetter ist heute wirklich schön.',
        'Ich bringe den Ball mit, **und** du rufst Ahmed an.',
        'Ahmed kann leider nicht kommen, **denn** er ist krank.',
        'Schade, **aber** wir können ja auch zu zweit spielen.'
      ],
      fragen: [
        { s: 'Was muss Karim zuerst machen?', o: ['einkaufen', 'arbeiten', 'Ahmed anrufen'], a: 0, w: 'ich muss zuerst noch einkaufen.' },
        { s: 'Was möchte Karim machen?', o: ['Fußball spielen', 'ins Kino gehen', 'zu Hause bleiben'], a: 0, w: 'sondern lieber Fußball spielen.' },
        { s: 'Warum kommt Ahmed nicht?', o: ['Er ist krank.', 'Er muss arbeiten.', 'Er hat keine Lust.'], a: 0, w: 'denn er ist krank.' },
        { s: 'Wie ist das Wetter?', o: ['schön', 'kalt', 'regnerisch'], a: 0, w: 'das Wetter ist heute wirklich schön.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich trinke Kaffee ___ esse ein Brötchen.', o: ['und', 'denn', 'sondern'], a: 0, w: 'und.' },
    { typ: 'mc', s: 'Er kommt heute nicht, ___ er ist krank.', o: ['denn', 'oder', 'sondern'], a: 0, w: 'Grund ← denn.' },
    { typ: 'mc', s: 'Möchten Sie bar ___ mit Karte bezahlen?', o: ['oder', 'aber', 'denn'], a: 0, w: 'Auswahl ← oder.' },
    { typ: 'mc', s: 'Das ist nicht mein Buch, ___ dein Buch.', o: ['sondern', 'aber', 'oder'], a: 0, w: 'Korrektur ← sondern.' },
    { typ: 'mc', s: 'Die Jacke ist schön, ___ zu teuer.', o: ['aber', 'sondern', 'denn'], a: 0, w: 'Gegensatz ← aber.' },
    { typ: 'mc', s: 'Ich lerne Deutsch, denn ___', o: ['ich möchte hier arbeiten.', 'möchte ich hier arbeiten.', 'ich hier arbeiten möchte.'], a: 0, w: 'denn + Subjekt + Verb.' },
    { typ: 'mc', s: 'Wir gehen nicht spazieren, ___ es regnet.', o: ['denn', 'aber', 'oder'], a: 0, w: 'Grund ← denn.' },
    { typ: 'mc', s: 'Sie spricht Arabisch ___ Deutsch.', o: ['und', 'denn', 'sondern'], a: 0, w: 'und.' },
    { typ: 'mc', s: 'Ich habe kein Auto, ___ ein Fahrrad.', o: ['sondern', 'aber', 'denn'], a: 0, w: 'nach kein ← sondern.' },
    { typ: 'mc', s: 'Er ist müde, aber ___', o: ['er muss noch arbeiten.', 'muss er noch arbeiten.', 'er noch arbeiten muss.'], a: 0, w: 'aber + Subjekt + Verb.' },
    { typ: 'mc', s: 'Nach dem Kurs gehe ich nach Hause, und dann ___', o: ['koche ich.', 'ich koche.', 'ich kochen.'], a: 0, w: 'dann (1) + Verb (2).' },
    { typ: 'mc', s: 'Er wollte kommen, ___ er hatte keine Zeit.', o: ['doch', 'denn', 'oder'], a: 0, w: 'doch = aber (B1).' },
    { typ: 'luecke', s: 'Ich esse kein Fleisch, ___ ich bin Vegetarier.', a: ['denn'], w: 'Grund.' },
    { typ: 'luecke', s: 'Möchtest du Wasser ___ Saft?', a: ['oder'], w: 'Auswahl.' },
    { typ: 'luecke', s: 'Das Zimmer ist klein, ___ sehr gemütlich.', a: ['aber'], w: 'Gegensatz.' },
    { typ: 'luecke', s: 'Ich wohne nicht in Berlin, ___ in Hannover.', a: ['sondern'], w: 'Korrektur.' },
    { typ: 'luecke', s: 'Mein Vater ist Arzt ___ meine Mutter ist Lehrerin.', a: ['und'], w: 'beides.' },
    { typ: 'luecke', s: 'Ich gehe früh schlafen, ___ ich muss früh aufstehen.', a: ['denn'], w: 'Grund.' },
    { typ: 'luecke', s: 'Er hat Hunger, ___ der Kühlschrank ist leer.', a: ['aber'], w: 'Gegensatz.' },
    { typ: 'luecke', s: 'Wir fahren nicht mit dem Auto, ___ mit dem Zug.', a: ['sondern'], w: 'Korrektur.' }
  ]
};
