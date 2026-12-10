/* Grammatiktrainer – Modul Doppelkonnektoren (B1, Einheit 75)
   sowohl … als auch, nicht nur … sondern auch, entweder … oder, weder … noch, zwar … aber, einerseits … andererseits; Verbposition */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['doppelkonnektoren'] = {
  id: 'doppelkonnektoren', titel: 'Doppelkonnektoren', ar: 'أدوات الربط المزدوجة', niveau: 'B1',
  intro: 'أدوات الربط المزدوجة تتكوّن من جزأين، مثل sowohl … als auch (كلٌّ من … و …) و entweder … oder (إمّا … أو). نستخدمها لنربط بين كلمتين أو جملتين بشكل أنيق. هي مهمّة جدًّا في امتحان الكتابة والكلام على مستوى B1.',
  tabVerben: ['🔤', 'الأدوات حسب المستوى'],
  tabPraep: ['📍', 'مكان الفعل'],
  verbenTitel: 'Doppelkonnektoren nach Niveau',
  verbenAr: 'أدوات الربط المزدوجة',
  verbenText: 'في العمود الثالث المعنى. انتبه إلى مكان الفعل في كل أداة.',
  verbenSuche: 'Konnektor suchen … · ابحث عن أداة',
  praepTitel: 'Wo steht das Verb?',
  praepAr: 'أين يأتي الفعل؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى أدوات الربط المزدوجة المكتوبة بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'sowohl … als auch', ar: 'كلٌّ من … و …', svg: 'doppel',
      text: 'sowohl … als auch معناها الاثنان معًا، مثل und لكن أقوى.',
      bsp: [['Ich spreche **sowohl** Arabisch **als auch** Deutsch.', 'أتكلّم العربيّة والألمانيّة معًا.'],
            ['**Sowohl** mein Mann **als auch** ich arbeiten.', 'أنا وزوجي نعمل كلانا.'],
            ['Der Kurs ist **sowohl** am Vormittag **als auch** am Abend.', 'الدورة صباحًا ومساءً.']] },
    { titel: 'nicht nur … sondern auch', ar: 'ليس فقط … بل أيضًا', svg: '',
      text: 'nicht nur … sondern auch تعطي معلومة إضافيّة مهمّة. ويأتي قبل sondern فاصلة.',
      bsp: [['Er ist **nicht nur** nett, **sondern auch** hilfsbereit.', 'هو ليس لطيفًا فقط، بل أيضًا يحبّ المساعدة.'],
            ['Ich lerne **nicht nur** im Kurs, **sondern auch** zu Hause.', 'أتعلّم ليس في الدورة فقط، بل في البيت أيضًا.']] },
    { titel: 'entweder … oder', ar: 'إمّا … أو', svg: '',
      text: 'entweder … oder معناها شيء واحد من اثنين فقط. إذا جاءت entweder في البداية، فالفعل يأتي بعدها مباشرة أو بعد الفاعل.',
      bsp: [['Wir fahren **entweder** mit dem Bus **oder** mit der Bahn.', 'سنذهب إمّا بالباص أو بالقطار.'],
            ['**Entweder** du kommst mit, **oder** du bleibst zu Hause.', 'إمّا أن تأتي معنا أو تبقى في البيت.'],
            ['**Entweder** komme ich heute **oder** morgen.', 'سآتي إمّا اليوم أو غدًا.']] },
    { titel: 'weder … noch', ar: 'لا … ولا', svg: '',
      text: 'weder … noch معناها لا هذا ولا ذاك. هي نفي، فلا نستخدم معها nicht أو kein.',
      bsp: [['Ich trinke **weder** Kaffee **noch** Tee.', 'لا أشرب القهوة ولا الشاي.'],
            ['Er hat **weder** Zeit **noch** Geld.', 'ليس عنده وقت ولا مال.'],
            ['**Weder** meine Frau **noch** ich können Auto fahren.', 'لا زوجتي ولا أنا نستطيع قيادة السيارة.']] },
    { titel: 'zwar … aber', ar: 'صحيح أنّ … لكن', svg: '',
      text: 'zwar … aber نعترف فيها بشيء، ثم نذكر عكسه. zwar في الجملة الأولى، و aber في الثانية.',
      bsp: [['Die Wohnung ist **zwar** klein, **aber** sie ist billig.', 'صحيح أنّ الشقّة صغيرة، لكنّها رخيصة.'],
            ['Ich habe **zwar** wenig Zeit, **aber** ich helfe dir.', 'صحيح أنّ وقتي قليل، لكنّي سأساعدك.']] },
    { titel: 'einerseits … andererseits', ar: 'من جهة … ومن جهة أخرى', svg: '',
      text: 'نستخدمها لعرض جانبين لموضوع، وهي ممتازة للتعبير عن الرأي في الامتحان. بعدها يأتي الفعل مباشرة.',
      bsp: [['**Einerseits** ist das Leben in der Stadt teuer, **andererseits** gibt es viele Möglichkeiten.', 'من جهة الحياة في المدينة غالية، ومن جهة أخرى فيها فرص كثيرة.'],
            ['**Einerseits** möchte ich studieren, **andererseits** brauche ich Geld.', 'من جهة أريد أن أدرس، ومن جهة أخرى أحتاج إلى مال.']] },
    { titel: 'Verb im Plural', ar: 'الفعل في الجمع', svg: '',
      text: 'مع sowohl … als auch يكون الفعل في الجمع. ومع entweder … oder و weder … noch يتّفق الفعل غالبًا مع الاسم الأقرب إليه.',
      bsp: [['**Sowohl** Ali **als auch** Mona **sprechen** Deutsch.', 'علي ومنى كلاهما يتكلّمان الألمانيّة.'],
            ['**Entweder** du **oder** dein Bruder **muss** helfen.', 'إمّا أنت أو أخوك يجب أن يساعد.']] }
  ],

  tabellen: [
    { titel: 'Die Doppelkonnektoren', ar: 'الأدوات المزدوجة',
      kopf: ['Konnektor', 'Bedeutung', 'Beispiel'],
      zeilen: [['**sowohl … als auch**', 'beides (+)', 'Ich mag **sowohl** Fisch **als auch** Fleisch.'], ['**nicht nur … sondern auch**', 'beides (+), Betonung', 'Er spricht **nicht nur** Englisch, **sondern auch** Französisch.'], ['**entweder … oder**', 'eins von zwei', '**Entweder** Tee **oder** Kaffee.'], ['**weder … noch**', 'keins (–)', 'Ich habe **weder** Hunger **noch** Durst.'], ['**zwar … aber**', 'Einschränkung', 'Es ist **zwar** spät, **aber** ich bin wach.'], ['**einerseits … andererseits**', 'zwei Seiten', '**Einerseits** … , **andererseits** …']] },
    { titel: 'Verbposition', ar: 'مكان الفعل',
      kopf: ['Konnektor am Satzanfang', 'Beispiel'],
      zeilen: [['Entweder (Position 0 oder 1)', '**Entweder** du kommst … / **Entweder** komme ich …'], ['Weder (Position 1)', '**Weder** habe ich Zeit, **noch** habe ich Lust.'], ['Zwar (Position 1)', '**Zwar** ist es kalt, **aber** die Sonne scheint.'], ['Einerseits (Position 1)', '**Einerseits** verdiene ich gut, **andererseits** …'], ['Nicht nur (Position 1)', '**Nicht nur** ist er klug, **sondern** er ist **auch** fleißig.']] }
  ],

  // [Konnektor, Arabisch, Bedeutung, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['und', 'و', 'beides', 'Ich trinke Tee **und** Kaffee.', 'أشرب الشاي والقهوة.'],
      ['oder', 'أو', 'eins von zwei', 'Tee **oder** Kaffee?', 'شاي أم قهوة؟']
    ],
    a2: [
      ['entweder … oder', 'إمّا … أو', 'eins von zwei', 'Wir essen **entweder** Pizza **oder** Nudeln.', 'سنأكل إمّا بيتزا أو مكرونة.'],
      ['sowohl … als auch', 'كلٌّ من … و', 'beides', 'Sie spielt **sowohl** Gitarre **als auch** Klavier.', 'تعزف الغيتار والبيانو معًا.'],
      ['nicht nur … sondern auch', 'ليس فقط … بل أيضًا', 'beides, betont', 'Das Hotel ist **nicht nur** schön, **sondern auch** günstig.', 'الفندق ليس جميلًا فقط، بل رخيص أيضًا.']
    ],
    b1: [
      ['weder … noch', 'لا … ولا', 'keins', 'Ich habe **weder** einen Bruder **noch** eine Schwester.', 'ليس لي أخ ولا أخت.'],
      ['zwar … aber', 'صحيح … لكن', 'Einschränkung', 'Das Auto ist **zwar** alt, **aber** es fährt gut.', 'صحيح أنّ السيارة قديمة، لكنّها تسير جيّدًا.'],
      ['einerseits … andererseits', 'من جهة … ومن جهة أخرى', 'Vor- und Nachteile', '**Einerseits** ist Homeoffice bequem, **andererseits** fehlen die Kollegen.', 'من جهة العمل من البيت مريح، ومن جهة أخرى أفتقد الزملاء.'],
      ['je … desto', 'كلّما … كلّما', 'Vergleich', '**Je** mehr ich übe, **desto** besser spreche ich.', 'كلّما تمرّنت أكثر تكلّمت أفضل.'],
      ['bald … bald (B2)', 'تارة … وتارة', 'Wechsel', '**Bald** regnet es, **bald** scheint die Sonne.', 'تارة تمطر وتارة تشرق الشمس.'],
      ['teils … teils', 'جزئيًّا … جزئيًّا', 'gemischt', 'Das Wetter war **teils** sonnig, **teils** bewölkt.', 'الطقس كان مشمسًا أحيانًا وغائمًا أحيانًا.'],
      ['nicht … sondern', 'ليس … بل', 'Korrektur', 'Ich komme **nicht** aus Syrien, **sondern** aus Ägypten.', 'لست من سوريا، بل من مصر.']
    ]
  },

  // [Konnektor, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['sowohl … als auch', 'لا يغيّر الترتيب', 'Ich lerne **sowohl** Deutsch **als auch** Englisch.', 'أتعلّم الألمانيّة والإنجليزيّة.', '➕➕', 'meist zwischen Wörtern'],
    ['nicht nur …, sondern auch', 'sondern في المكان 0', 'Er kocht **nicht nur** gut, **sondern** er backt **auch** gern.', 'هو لا يطبخ جيّدًا فقط، بل يحبّ الخَبز أيضًا.', '➕!', 'Komma vor sondern'],
    ['entweder …, oder', 'oder في المكان 0', '**Entweder** wir gehen jetzt, **oder** wir bleiben hier.', 'إمّا نذهب الآن أو نبقى هنا.', '1️⃣/2️⃣', 'entweder: 0 oder 1'],
    ['weder …, noch', 'noch في المكان 1', '**Weder** rauche ich, **noch** trinke ich Alkohol.', 'لا أدخّن ولا أشرب الكحول.', '❌❌', 'Verb nach noch'],
    ['zwar …, aber', 'aber في المكان 0', '**Zwar** ist es teuer, **aber** es ist gut.', 'صحيح أنّه غالٍ، لكنّه جيّد.', '⚖️', 'zwar: Position 1'],
    ['einerseits …, andererseits', 'كلاهما في المكان 1', '**Einerseits** ist es laut, **andererseits** ist es zentral.', 'من جهة هو صاخب، ومن جهة أخرى مركزي.', '↔️', 'Verb direkt danach']
  ],
  praepHinweis: 'في امتحان الكتابة استخدم على الأقل أداتين من هذه الأدوات، فهي ترفع مستوى نصّك.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Wähle den Doppelkonnektor', ar: 'اختر الأداة المناسبة', niveau: 'B1', items: [
      { s: 'Ich spreche ___ Arabisch als auch Deutsch.', o: ['sowohl', 'weder', 'entweder'], a: 0, w: 'sowohl … als auch.' },
      { s: 'Wir fahren entweder mit dem Zug ___ mit dem Auto.', o: ['oder', 'noch', 'aber'], a: 0, w: 'entweder … oder.' },
      { s: 'Er isst weder Fleisch ___ Fisch.', o: ['noch', 'oder', 'als auch'], a: 0, w: 'weder … noch.' },
      { s: 'Die Wohnung ist zwar klein, ___ sie ist gemütlich.', o: ['aber', 'oder', 'noch'], a: 0, w: 'zwar … aber.' },
      { s: 'Sie ist nicht nur Ärztin, ___ auch Mutter von drei Kindern.', o: ['sondern', 'aber', 'oder'], a: 0, w: 'nicht nur … sondern auch.' },
      { s: 'Einerseits ist die Arbeit hart, ___ verdiene ich gut.', o: ['andererseits', 'aber auch', 'noch'], a: 0, w: 'einerseits … andererseits.' },
      { s: '___ du lernst jetzt, oder du darfst nicht spielen.', o: ['Entweder', 'Weder', 'Sowohl'], a: 0, w: 'entweder … oder.' },
      { s: 'Ich habe ___ Zeit noch Lust.', o: ['weder', 'nicht', 'kein'], a: 0, w: 'weder … noch.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze den zweiten Teil', ar: 'أكمل الجزء الثاني', niveau: 'B1', items: [
      { s: 'Sowohl meine Mutter ___ mein Vater kommen aus Assuan.', a: ['als auch'], w: 'sowohl … als auch.' },
      { s: 'Ich trinke weder Cola ___ Saft.', a: ['noch'], w: 'weder … noch.' },
      { s: 'Wir gehen entweder ins Kino ___ ins Theater.', a: ['oder'], w: 'entweder … oder.' },
      { s: 'Das Handy ist zwar teuer, ___ es ist sehr gut.', a: ['aber'], w: 'zwar … aber.' },
      { s: 'Er spricht nicht nur Deutsch, ___ auch Türkisch.', a: ['sondern'], w: 'nicht nur … sondern auch.' },
      { s: 'Einerseits möchte ich umziehen, ___ mag ich meine Nachbarn.', a: ['andererseits'], w: 'einerseits … andererseits.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'Was bedeutet der Satz?', ar: 'ماذا تعني الجملة؟', niveau: 'B1', items: [
      { s: 'Ich trinke weder Tee noch Kaffee.', o: ['Ich trinke keins von beiden.', 'Ich trinke beides.', 'Ich trinke eins von beiden.'], a: 0, w: 'weder … noch = keins.' },
      { s: 'Ich trinke sowohl Tee als auch Kaffee.', o: ['Ich trinke beides.', 'Ich trinke keins.', 'Ich trinke nur Tee.'], a: 0, w: 'sowohl … als auch = beides.' },
      { s: 'Ich trinke entweder Tee oder Kaffee.', o: ['Ich trinke eins von beiden.', 'Ich trinke beides.', 'Ich trinke keins.'], a: 0, w: 'entweder … oder = eins.' },
      { s: 'Das Hotel ist zwar teuer, aber schön.', o: ['Es ist teuer, trotzdem gut.', 'Es ist billig und schön.', 'Es ist teuer und hässlich.'], a: 0, w: 'zwar … aber = Einschränkung.' },
      { s: 'Er hat nicht nur ein Auto, sondern auch ein Motorrad.', o: ['Er hat beides.', 'Er hat nur ein Auto.', 'Er hat keins.'], a: 0, w: 'beides.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'B1', items: [
      { w: ['Ich', 'spreche', 'sowohl', 'Arabisch', 'als', 'auch', 'Englisch'], p: '.', alt: [], ar: 'أتكلّم العربيّة والإنجليزيّة.', g: 'sowohl … als auch.' },
      { w: ['Er', 'hat', 'weder', 'Zeit', 'noch', 'Geld'], p: '.', alt: [], ar: 'ليس عنده وقت ولا مال.', g: 'weder … noch.' },
      { w: ['Die', 'Wohnung', 'ist', 'zwar', 'klein', 'aber', 'billig'], p: '.', alt: [], ar: 'صحيح أنّ الشقّة صغيرة لكنّها رخيصة.', g: 'zwar … aber.' },
      { w: ['Wir', 'fahren', 'entweder', 'heute', 'oder', 'morgen'], p: '.', alt: [], ar: 'سنسافر إمّا اليوم أو غدًا.', g: 'entweder … oder.' },
      { w: ['Einerseits', 'ist', 'die', 'Stadt', 'laut', 'andererseits', 'ist', 'sie', 'interessant'], p: '.', alt: [], ar: 'من جهة المدينة صاخبة، ومن جهة أخرى مثيرة.', g: 'Verb direkt nach einerseits/andererseits.' },
      { w: ['Sie', 'kocht', 'nicht', 'nur', 'gut', 'sondern', 'auch', 'gern'], p: '.', alt: [], ar: 'هي لا تطبخ جيّدًا فقط، بل تحبّ الطبخ أيضًا.', g: 'nicht nur … sondern auch.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Ich trinke weder Kaffee oder Tee am Abend.', f: 4, k: 'noch', w: 'weder … noch.' },
      { s: 'Sowohl Ali als auch Mona spricht Deutsch und Arabisch.', f: 5, k: 'sprechen', w: 'sowohl … als auch ← Plural.' },
      { s: 'Ich habe weder keine Zeit noch Geld.', f: 3, k: '(weg)', w: 'weder … noch ohne kein.' },
      { s: 'Er ist nicht nur nett, aber auch klug.', f: 5, k: 'sondern', w: 'nicht nur … sondern auch.' },
      { s: 'Einerseits ich verdiene gut, andererseits habe ich wenig Zeit.', f: 1, k: 'verdiene ich', w: 'Verb direkt nach einerseits.' },
      { s: 'Wir gehen entweder ins Kino noch ins Café.', f: 5, k: 'oder', w: 'entweder … oder.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Stadt oder Land?', ar: 'المدينة أم الريف؟', niveau: 'B1', stimme: 'w',
      saetze: [
        'Mein Mann und ich überlegen, ob wir in die Stadt oder aufs Land ziehen.',
        '**Einerseits** ist das Leben in der Stadt praktisch, **andererseits** ist es sehr teuer.',
        'In der Stadt gibt es **sowohl** gute Schulen **als auch** viele Ärzte.',
        'Auf dem Land haben wir **zwar** weniger Geschäfte, **aber** die Mieten sind niedriger.',
        'Die Kinder hätten dort **nicht nur** einen Garten, **sondern auch** mehr Ruhe.',
        'Leider haben wir **weder** ein Auto **noch** einen Führerschein.',
        'Deshalb müssen wir **entweder** in der Stadt bleiben **oder** zuerst den Führerschein machen.',
        'Ich glaube, wir bleiben vorerst in Hannover.'
      ],
      fragen: [
        { s: 'Was ist ein Nachteil der Stadt?', o: ['Sie ist teuer.', 'Es gibt keine Schulen.', 'Es gibt keine Ärzte.'], a: 0, w: 'sehr teuer.' },
        { s: 'Was ist auf dem Land günstiger?', o: ['die Mieten', 'die Lebensmittel', 'die Schulen'], a: 0, w: 'die Mieten sind niedriger.' },
        { s: 'Was hat die Familie nicht?', o: ['weder Auto noch Führerschein', 'keine Kinder', 'keine Arbeit'], a: 0, w: 'weder ein Auto noch einen Führerschein.' },
        { s: 'Was ist die Entscheidung?', o: ['Sie bleiben vorerst in Hannover.', 'Sie ziehen aufs Land.', 'Sie kaufen ein Auto.'], a: 0, w: 'wir bleiben vorerst in Hannover.' }
      ] },
    { id: 'h2', titel: 'Mein neuer Job', ar: 'عملي الجديد', niveau: 'B1', stimme: 'm',
      saetze: [
        'Seit einem Monat arbeite ich in einem Hotel an der Rezeption.',
        'Die Arbeit ist **zwar** anstrengend, **aber** sie macht mir Spaß.',
        'Ich brauche **sowohl** Deutsch **als auch** Englisch, weil viele Gäste aus dem Ausland kommen.',
        'Manchmal sprechen die Gäste sogar Arabisch, und dann helfe ich **nicht nur** an der Rezeption, **sondern auch** bei Ausflügen.',
        'Ich arbeite **entweder** in der Frühschicht **oder** in der Spätschicht.',
        '**Einerseits** ist die Spätschicht gut, weil ich morgens Zeit habe, **andererseits** sehe ich meine Kinder dann wenig.',
        'Meine Kollegen sind **weder** arrogant **noch** unfreundlich.',
        'Im Großen und Ganzen bin ich sehr zufrieden.'
      ],
      fragen: [
        { s: 'Wo arbeitet er?', o: ['in einem Hotel', 'in einem Restaurant', 'in einer Bank'], a: 0, w: 'in einem Hotel.' },
        { s: 'Welche Sprachen braucht er?', o: ['Deutsch und Englisch', 'nur Deutsch', 'Deutsch und Französisch'], a: 0, w: 'sowohl Deutsch als auch Englisch.' },
        { s: 'Was ist der Nachteil der Spätschicht?', o: ['Er sieht seine Kinder wenig.', 'Er verdient weniger.', 'Er muss früh aufstehen.'], a: 0, w: 'sehe ich meine Kinder dann wenig.' },
        { s: 'Wie sind die Kollegen?', o: ['freundlich', 'arrogant', 'unfreundlich'], a: 0, w: 'weder arrogant noch unfreundlich.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich mag ___ Fußball als auch Basketball.', o: ['sowohl', 'weder', 'zwar'], a: 0, w: 'sowohl … als auch.' },
    { typ: 'mc', s: 'Er raucht weder ___ trinkt er Alkohol.', o: ['noch', 'oder', 'aber'], a: 0, w: 'weder … noch.' },
    { typ: 'mc', s: 'Wir fliegen entweder im Juli ___ im August.', o: ['oder', 'noch', 'als auch'], a: 0, w: 'entweder … oder.' },
    { typ: 'mc', s: 'Es ist zwar kalt, ___ die Sonne scheint.', o: ['aber', 'sondern', 'noch'], a: 0, w: 'zwar … aber.' },
    { typ: 'mc', s: 'Sie ist nicht nur schön, ___ auch klug.', o: ['sondern', 'aber', 'oder'], a: 0, w: 'nicht nur … sondern auch.' },
    { typ: 'mc', s: 'Einerseits ___ ich gern reisen, andererseits fliege ich nicht gern.', o: ['möchte', 'ich möchte', 'möchten'], a: 0, w: 'Verb direkt danach.' },
    { typ: 'mc', s: '„Ich habe weder Hunger noch Durst.“ bedeutet:', o: ['Ich habe keinen Hunger und keinen Durst.', 'Ich habe Hunger und Durst.', 'Ich habe nur Hunger.'], a: 0, w: 'keins.' },
    { typ: 'mc', s: 'Sowohl mein Bruder als auch ich ___ Ingenieure.', o: ['sind', 'ist', 'bin'], a: 0, w: 'Plural.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Ich habe weder Zeit noch Lust.', 'Ich habe weder keine Zeit noch Lust.', 'Ich habe weder Zeit oder Lust.'], a: 0, w: 'weder … noch.' },
    { typ: 'mc', s: '___ kommst du mit, oder du bleibst hier.', o: ['Entweder', 'Weder', 'Zwar'], a: 0, w: 'entweder … oder.' },
    { typ: 'mc', s: 'Zwar ___ das Essen teuer, aber es schmeckt gut.', o: ['ist', 'es ist', 'sind'], a: 0, w: 'zwar auf Position 1 ← Verb danach.' },
    { typ: 'mc', s: 'Welcher Konnektor zeigt Vor- und Nachteile?', o: ['einerseits … andererseits', 'sowohl … als auch', 'weder … noch'], a: 0, w: 'einerseits … andererseits.' },
    { typ: 'luecke', s: 'Ich spreche sowohl Deutsch ___ Arabisch.', a: ['als auch'], w: 'sowohl … als auch.' },
    { typ: 'luecke', s: 'Er hat weder ein Fahrrad ___ ein Auto.', a: ['noch'], w: 'weder … noch.' },
    { typ: 'luecke', s: 'Wir essen ___ Reis oder Kartoffeln.', a: ['entweder'], w: 'entweder … oder.' },
    { typ: 'luecke', s: 'Der Kurs ist ___ schwer, aber interessant.', a: ['zwar'], w: 'zwar … aber.' },
    { typ: 'luecke', s: 'Sie arbeitet nicht nur, ___ sie studiert auch.', a: ['sondern'], w: 'nicht nur … sondern auch.' },
    { typ: 'luecke', s: '___ ist das Wetter schlecht, andererseits ist die Stadt schön.', a: ['Einerseits'], w: 'einerseits.' },
    { typ: 'luecke', s: '___ ich noch meine Frau können schwimmen.', a: ['Weder'], w: 'weder … noch.' },
    { typ: 'luecke', s: 'Sowohl Kinder ___ Erwachsene lieben dieses Spiel.', a: ['als auch'], w: 'sowohl … als auch.' }
  ]
};
