/* Grammatiktrainer – Modul Negation (A1–B1, Einheit 15)
   nicht / kein, Position von nicht, doch, nichts, niemand, nie, nirgends, noch nicht / nicht mehr, sondern, weder … noch, un-/-los */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['negation'] = {
  id: 'negation', titel: 'Negation', ar: 'النفي', niveau: 'A1–B1',
  intro: 'في الألمانية طريقتان أساسيتان للنفي: kein مع الأسماء النكرة، و nicht مع كل شيء آخر. وتوجد كلمات نفي أخرى، مثل: nie، nichts، niemand. ستتعلّم هنا متى نستخدم كل كلمة، وأين نضعها في الجملة، وكيف نصحّح المعلومة بكلمة sondern.',
  tabVerben: ['🔄', 'كلمات النفي'],
  tabPraep: ['📍', 'موقع nicht'],
  verbenTitel: 'Negationswörter und ihr Gegenteil',
  verbenAr: 'كلمات النفي وعكسها حسب المستوى',
  verbenText: 'في العمود الثالث الكلمة الإيجابية المقابلة.',
  verbenSuche: 'Wort suchen … · ابحث عن كلمة',
  praepTitel: 'Wo steht nicht?',
  praepAr: 'موقع nicht في الجملة',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. كلمات النفي بخط عريض. ثم أجب عن الأسئلة. يمكنك إخفاء النص لتتدرّب على الفهم بالسمع فقط.',

  erklaerung: [
    { titel: 'kein oder nicht?', ar: 'السؤال الأهم', svg: 'negation',
      text: 'اسأل نفسك كما في الرسم: هل يوجد اسم مع أداة نكرة، أو اسم بدون أداة؟ إذا كانت الإجابة نعم، نستخدم kein. وفي كل الحالات الأخرى نستخدم nicht.',
      bsp: [['Ich habe [n:kein] Auto.', 'ليس عندي سيارة.'],
            ['Ich habe [f:keine] Zeit.', 'ليس عندي وقت.'],
            ['Ich fahre **nicht** gern Auto.', 'لا أحب قيادة السيارة.']] },
    { titel: 'kein wie ein', ar: 'kein يُصرَّف مثل ein', svg: '',
      text: 'الكلمة kein تأخذ نفس نهايات ein حسب الجنس والحالة. وفي الجمع نستخدم keine، مع أن ein ليس له جمع.',
      bsp: [['Das ist [m:kein] Problem.', 'هذه ليست مشكلة.'],
            ['Ich brauche [m:keinen] Termin.', 'لا أحتاج موعدًا.'],
            ['Wir haben [p:keine] Fragen.', 'ليس عندنا أسئلة.']] },
    { titel: 'nicht mit Verb, Adjektiv, Ort', ar: 'nicht مع الفعل والصفة والمكان', svg: '',
      text: 'نستخدم nicht مع الأفعال والصفات والظروف وأسماء الأماكن، ومع الاسم الذي له أداة تعريف أو أداة ملكية.',
      bsp: [['Ich verstehe das **nicht**.', 'لا أفهم ذلك.'],
            ['Die Wohnung ist **nicht** teuer.', 'الشقة ليست غالية.'],
            ['Das ist **nicht** der Bus nach Linden.', 'هذا ليس الباص المتّجه إلى ليندن.']] },
    { titel: 'Die Position von nicht', ar: 'موقع nicht', svg: '',
      text: 'إذا نفينا الجملة كلها، تأتي nicht في الآخر، أو قبل الجزء الثاني من الفعل، أو قبل الصفة والمكان. وإذا نفينا كلمة واحدة، تأتي nicht قبلها مباشرة. والقائمة الكاملة في قسم «موقع nicht».',
      bsp: [['Er kommt heute **nicht**.', 'هو لا يأتي اليوم.'],
            ['Ich habe ihn **nicht** angerufen.', 'لم أتصل به.'],
            ['Wir wohnen **nicht** in der Stadt.', 'لا نسكن في المدينة.']] },
    { titel: 'nichts, niemand, nie, nirgends', ar: 'لا شيء، لا أحد، أبدًا، لا مكان', svg: '',
      text: 'هذه الكلمات تنفي بنفسها، فلا نستخدم معها nicht. ولا نستخدم في الألمانية نفيين في جملة واحدة.',
      bsp: [['Ich habe **nichts** gegessen. (nicht: nicht nichts)', 'لم آكل شيئًا.'],
            ['**Niemand** ist zu Hause.', 'لا أحد في البيت.'],
            ['Er kommt **nie** pünktlich.', 'هو لا يأتي في الموعد أبدًا.']] },
    { titel: 'noch nicht – nicht mehr', ar: 'ليس بعد – لم يعد', svg: '',
      text: 'الكلمة noch nicht تعني «ليس بعد»، وعكسها schon. والكلمة nicht mehr تعني «لم يعد»، وعكسها noch. ومع الاسم نقول noch kein و kein … mehr.',
      bsp: [['Bist du schon fertig? – Nein, **noch nicht**.', 'هل انتهيت؟ – لا، ليس بعد.'],
            ['Wohnst du noch in Berlin? – Nein, **nicht mehr**.', 'هل ما زلت تسكن في برلين؟ – لا، لم أعد.'],
            ['Ich habe **keine** Zeit **mehr**.', 'لم يعد عندي وقت.']] },
    { titel: 'nicht …, sondern …', ar: 'ليس …، بل … (A2)', svg: '',
      text: 'إذا نفينا شيئًا وصحّحناه بمعلومة أخرى، نستخدم sondern بعد nicht أو kein. وأما aber فتأتي بدون تصحيح.',
      bsp: [['Ich komme **nicht** aus Syrien, **sondern** aus Ägypten.', 'أنا لست من سوريا، بل من مصر.'],
            ['Das ist **kein** Tee, **sondern** Kaffee.', 'هذا ليس شايًا، بل قهوة.'],
            ['Das Hotel ist nicht neu, **aber** sehr sauber.', 'الفندق ليس جديدًا، لكنه نظيف جدًا.']] },
    { titel: 'weder … noch, un-, -los', ar: 'لا … ولا، وكلمات نفي أخرى (B1)', svg: '',
      text: 'نستخدم weder … noch لننفي شيئين معًا. وبعض الصفات تأخذ معنى النفي بالسابقة un أو بالنهاية los.',
      bsp: [['Ich trinke **weder** Kaffee **noch** Tee.', 'لا أشرب القهوة ولا الشاي.'],
            ['Der Verkäufer war sehr **un**freundlich.', 'البائع كان غير لطيف جدًا.'],
            ['Seit einem Monat ist er arbeits**los**.', 'منذ شهر وهو عاطل عن العمل.']] }
  ],

  tabellen: [
    { titel: 'kein – Deklination', ar: 'تصريف kein',
      kopf: ['Kasus', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nominativ', '[m:kein]', '[f:keine]', '[n:kein]', '[p:keine]'], ['Akkusativ', '[m:keinen]', '[f:keine]', '[n:kein]', '[p:keine]'], ['Dativ', '[m:keinem]', '[f:keiner]', '[n:keinem]', '[p:keinen]'], ['Genitiv (B1)', '[m:keines]', '[f:keiner]', '[n:keines]', '[p:keiner]']] },
    { titel: 'kein oder nicht?', ar: 'مقارنة سريعة',
      kopf: ['positiv', 'negativ', 'Regel'],
      zeilen: [['Ich habe ein Auto.', 'Ich habe kein Auto.', 'ein ← kein'], ['Ich habe Zeit.', 'Ich habe keine Zeit.', 'بدون أداة ← kein'], ['Ich habe Kinder.', 'Ich habe keine Kinder.', 'جمع بدون أداة ← keine'], ['Das ist mein Auto.', 'Das ist nicht mein Auto.', 'أداة ملكية ← nicht'],
               ['Ich kenne den Mann.', 'Ich kenne den Mann nicht.', 'أداة تعريف ← nicht'], ['Er ist Lehrer.', 'Er ist kein Lehrer.', 'مهنة بدون أداة ← kein'], ['Ich schwimme gern.', 'Ich schwimme nicht gern.', 'فعل ← nicht'], ['Ich wohne in Köln.', 'Ich wohne nicht in Köln.', 'مكان ← nicht']] },
    { titel: 'Positiv und negativ', ar: 'الكلمة وعكسها',
      kopf: ['positiv', 'negativ', 'بالعربية'],
      zeilen: [['etwas, alles', 'nichts', 'لا شيء'], ['jemand, alle', 'niemand', 'لا أحد'], ['immer, oft, manchmal', 'nie, niemals', 'أبدًا'], ['irgendwo, überall', 'nirgends, nirgendwo', 'في لا مكان'], ['schon', 'noch nicht', 'ليس بعد'], ['noch', 'nicht mehr', 'لم يعد'], ['ja', 'nein', 'لا'], ['sowohl … als auch', 'weder … noch', 'لا … ولا']] },
    { titel: 'Verstärkung', ar: 'تقوية النفي',
      kopf: ['Form', 'Beispiel', 'Niveau'],
      zeilen: [['gar nicht', 'Das ist gar nicht schwer.', 'A2'], ['überhaupt nicht', 'Ich habe überhaupt nicht geschlafen.', 'A2'], ['gar kein / überhaupt kein', 'Ich habe gar keine Lust.', 'A2'], ['auf keinen Fall', 'Das mache ich auf keinen Fall.', 'B1'], ['nicht einmal', 'Er hat nicht einmal Danke gesagt.', 'B1'], ['keineswegs', 'Das ist keineswegs sicher.', 'B1']] }
  ],

  // [Wort, Arabisch, Gegenteil, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['nicht', 'لا / ليس', '(positiver Satz)', 'Ich bin **nicht** müde.', 'لست متعبًا.'],
      ['kein / keine', 'لا (مع الاسم)', 'ein / eine', 'Ich habe **keinen** Hunger.', 'لست جائعًا.'],
      ['nein', 'لا', 'ja', '**Nein**, danke.', 'لا، شكرًا.'],
      ['nichts', 'لا شيء', 'etwas, alles', 'Ich verstehe **nichts**.', 'لا أفهم شيئًا.'],
      ['niemand', 'لا أحد', 'jemand, alle', '**Niemand** hat angerufen.', 'لم يتصل أحد.'],
      ['nie', 'أبدًا', 'immer, oft', 'Ich esse **nie** Fleisch.', 'لا آكل اللحم أبدًا.'],
      ['noch nicht', 'ليس بعد', 'schon', 'Der Bus ist **noch nicht** da.', 'الباص لم يصل بعد.'],
      ['nicht mehr', 'لم يعد', 'noch', 'Ich rauche **nicht mehr**.', 'لم أعد أدخّن.'],
      ['nicht gern', 'لا يحب', 'gern', 'Ich koche **nicht gern**.', 'لا أحب الطبخ.'],
      ['doch', 'بلى', '(Antwort auf negative Frage)', 'Kommst du nicht? – **Doch**!', 'ألا تأتي؟ – بلى!']
    ],
    a2: [
      ['nirgends / nirgendwo', 'في لا مكان', 'überall, irgendwo', 'Ich finde meine Brille **nirgends**.', 'لا أجد نظارتي في أي مكان.'],
      ['niemals', 'أبدًا (أقوى)', 'immer', 'Das vergesse ich **niemals**.', 'لن أنسى هذا أبدًا.'],
      ['noch kein', 'لا … بعد (مع اسم)', 'schon ein', 'Ich habe **noch keine** Wohnung.', 'ليس عندي شقة بعد.'],
      ['kein … mehr', 'لم يعد … (مع اسم)', 'noch ein', 'Wir haben **kein** Brot **mehr**.', 'لم يعد عندنا خبز.'],
      ['gar nicht', 'إطلاقًا', 'sehr', 'Das Wetter ist **gar nicht** schlecht.', 'الطقس ليس سيئًا إطلاقًا.'],
      ['überhaupt nicht', 'على الإطلاق', 'total', 'Ich habe **überhaupt nicht** geschlafen.', 'لم أنم على الإطلاق.'],
      ['nicht …, sondern', 'ليس …، بل', '–', 'Wir fahren **nicht** heute, **sondern** morgen.', 'لا نسافر اليوم، بل غدًا.'],
      ['keiner / keine / keins', 'لا أحد / لا واحد (ضمير)', 'einer / eine / eins', 'Hast du einen Stift? – Nein, ich habe **keinen**.', 'هل عندك قلم؟ – لا، ليس عندي.']
    ],
    b1: [
      ['weder … noch', 'لا … ولا', 'sowohl … als auch', 'Er spricht **weder** Englisch **noch** Französisch.', 'هو لا يتكلّم الإنجليزية ولا الفرنسية.'],
      ['un- (Adjektiv)', 'غير …', '(ohne un-)', 'Das ist **un**möglich.', 'هذا مستحيل.'],
      ['-los (Adjektiv)', 'بلا / عديم', '-voll, mit', 'Das Gespräch war sinn**los**.', 'المحادثة كانت بلا معنى.'],
      ['miss- (Verb / Nomen)', 'سوء …', '–', 'Das war ein **Miss**verständnis.', 'كان ذلك سوء فهم.'],
      ['auf keinen Fall', 'بأي حال من الأحوال', 'auf jeden Fall', 'Das machen wir **auf keinen Fall**.', 'لن نفعل هذا بأي حال.'],
      ['keineswegs', 'إطلاقًا (رسمي)', 'durchaus', 'Das ist **keineswegs** einfach.', 'هذا ليس سهلًا إطلاقًا.'],
      ['nicht einmal', 'ولا حتى', 'sogar', 'Er hat sich **nicht einmal** entschuldigt.', 'هو لم يعتذر حتى.'],
      ['ohne … zu', 'دون أن', 'mit', 'Er ging, **ohne** Tschüss **zu** sagen.', 'ذهب دون أن يقول إلى اللقاء.'],
      ['nicht nur …, sondern auch', 'ليس فقط …، بل أيضًا', '–', 'Sie spricht **nicht nur** Arabisch, **sondern auch** Deutsch.', 'هي لا تتكلّم العربية فقط، بل الألمانية أيضًا.']
    ]
  },

  // [Fall, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['ganzer Satz: am Ende', 'نفي الجملة: في الآخر', 'Ich verstehe dich **nicht**.', 'لا أفهمك.', '', 'بعد المفعول به والزمن.'],
    ['vor dem zweiten Verbteil', 'قبل الجزء الثاني من الفعل', 'Ich kann heute **nicht** kommen.', 'لا أستطيع أن آتي اليوم.', '', 'وكذلك قبل التصريف الثالث والسابقة.'],
    ['vor Adjektiv / Adverb', 'قبل الصفة أو الظرف', 'Das ist **nicht** teuer. Er fährt **nicht** schnell.', 'هذا ليس غاليًا. هو لا يقود بسرعة.', '', ''],
    ['vor Ort / Richtung', 'قبل المكان أو الاتجاه', 'Ich gehe heute **nicht** ins Büro.', 'لا أذهب اليوم إلى المكتب.', '', ''],
    ['vor Präposition des Verbs', 'قبل حرف الجرّ الخاص بالفعل', 'Ich denke **nicht** an die Arbeit.', 'لا أفكّر في العمل.', '', ''],
    ['nach Zeit und Objekt', 'بعد الزمن والمفعول', 'Ich habe meine Freundin gestern **nicht** gesehen.', 'لم أرَ صديقتي أمس.', '', ''],
    ['Teilnegation: vor dem Wort', 'نفي كلمة واحدة', 'Ich habe **nicht** meine Freundin gesehen, sondern ihre Schwester.', 'لم أرَ صديقتي، بل أختها.', '', 'غالبًا مع sondern.'],
    ['im Nebensatz: vor dem Verb', 'في الجملة الفرعية', '…, weil ich **nicht** kommen kann.', 'لأنني لا أستطيع أن آتي.', '', ''],
    ['nicht + gern / oft / immer', 'مع ظروف التكرار', 'Ich gehe **nicht oft** ins Kino.', 'لا أذهب كثيرًا إلى السينما.', '', 'nicht immer = ليس دائمًا.']
  ],
  praepHinweis: 'الترتيب العملي: ضع nicht في الآخر، ثم قدّمها قبل الجزء الثاني من الفعل، أو قبل الصفة أو المكان أو حرف الجرّ إن وُجد.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'kein oder nicht?', ar: 'اختر kein أو nicht', niveau: 'A1', items: [
      { s: 'Ich habe ___ Auto.', o: ['kein', 'nicht', 'keinen'], a: 0, w: 'ein Auto ← kein Auto.' },
      { s: 'Ich fahre ___ gern Auto.', o: ['nicht', 'kein', 'keine'], a: 0, w: 'gern ← nicht.' },
      { s: 'Das ist ___ mein Handy.', o: ['nicht', 'kein', 'keine'], a: 0, w: 'أداة ملكية ← nicht.' },
      { s: 'Sie trinkt ___ Kaffee.', o: ['keinen', 'nicht', 'kein'], a: 0, w: 'بدون أداة ← keinen (der Kaffee).' },
      { s: 'Wir sind ___ müde.', o: ['nicht', 'keine', 'kein'], a: 0, w: 'صفة ← nicht.' },
      { s: 'Er hat ___ Geschwister.', o: ['keine', 'nicht', 'kein'], a: 0, w: 'جمع ← keine.' },
      { s: 'Ich kenne die Frau ___.', o: ['nicht', 'keine', 'kein'], a: 0, w: 'أداة تعريف ← nicht.' },
      { s: 'Sie ist ___ Ärztin, sie ist Krankenschwester.', o: ['keine', 'nicht', 'kein'], a: 0, w: 'مهنة بدون أداة ← keine.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'kein in allen Formen', ar: 'اكتب الصيغة الصحيحة من kein', niveau: 'A1–A2', items: [
      { s: 'Ich habe ___ Hund. (der Hund, Akkusativ)', a: ['keinen'], w: 'Akkusativ maskulin ← keinen.' },
      { s: 'Das ist ___ Problem. (das Problem)', a: ['kein'], w: 'neutral ← kein.' },
      { s: 'Wir haben ___ Zeit. (die Zeit)', a: ['keine'], w: 'feminin ← keine.' },
      { s: 'Es gibt hier ___ Parkplätze. (Plural)', a: ['keine'], w: 'Plural ← keine.' },
      { s: 'Er hat ___ Bruder. (der Bruder)', a: ['keinen'], w: 'Akkusativ ← keinen.' },
      { s: 'Das ist ___ Lösung. (die Lösung)', a: ['keine'], w: 'feminin ← keine.' },
      { s: 'Ich spreche mit ___ Menschen darüber. (Dativ Plural)', a: ['keinen'], w: 'Dativ Plural ← keinen.' },
      { s: 'Er ist mit ___ Kollegin befreundet. (Dativ)', a: ['keiner'], w: 'Dativ feminin ← keiner.' }
    ] },
    { id: 'u3', typ: 'satzbau', titel: 'Wo steht nicht?', ar: 'رتّب الكلمات مع nicht في مكانها الصحيح', niveau: 'A1–A2', items: [
      { w: ['Ich', 'verstehe', 'die', 'Frage', 'nicht'], p: '.', alt: [], ar: 'لا أفهم السؤال.', g: 'نفي الجملة: في الآخر.' },
      { w: ['Ich', 'kann', 'heute', 'nicht', 'kommen'], p: '.', alt: [['Heute', 'kann', 'ich', 'nicht', 'kommen']], ar: 'لا أستطيع أن آتي اليوم.', g: 'قبل المصدر.' },
      { w: ['Das', 'Essen', 'ist', 'nicht', 'scharf'], p: '.', alt: [], ar: 'الطعام ليس حارًّا.', g: 'قبل الصفة.' },
      { w: ['Er', 'wohnt', 'nicht', 'in', 'Hannover'], p: '.', alt: [], ar: 'هو لا يسكن في هانوفر.', g: 'قبل المكان.' },
      { w: ['Ich', 'habe', 'ihn', 'gestern', 'nicht', 'gesehen'], p: '.', alt: [['Gestern', 'habe', 'ich', 'ihn', 'nicht', 'gesehen']], ar: 'لم أره أمس.', g: 'بعد الزمن، قبل التصريف الثالث.' },
      { w: ['Wir', 'rufen', 'dich', 'morgen', 'nicht', 'an'], p: '.', alt: [['Morgen', 'rufen', 'wir', 'dich', 'nicht', 'an']], ar: 'لن نتصل بك غدًا.', g: 'قبل السابقة.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'nichts, niemand, nie, nirgends', ar: 'اختر كلمة النفي المناسبة', niveau: 'A1–A2', items: [
      { s: 'Hast du etwas gekauft? – Nein, ich habe ___ gekauft.', o: ['nichts', 'niemand', 'nie'], a: 0, w: 'etwas ← nichts.' },
      { s: 'Ist jemand im Büro? – Nein, ___ ist im Büro.', o: ['niemand', 'nichts', 'nirgends'], a: 0, w: 'jemand ← niemand.' },
      { s: 'Gehst du oft ins Theater? – Nein, ___.', o: ['nie', 'nichts', 'niemand'], a: 0, w: 'oft ← nie.' },
      { s: 'Wo ist mein Schlüssel? Ich finde ihn ___.', o: ['nirgends', 'nie', 'nichts'], a: 0, w: 'مكان ← nirgends.' },
      { s: 'Bist du schon fertig? – Nein, ___.', o: ['noch nicht', 'nicht mehr', 'nie'], a: 0, w: 'schon ← noch nicht.' },
      { s: 'Arbeitest du noch bei Siemens? – Nein, ___.', o: ['nicht mehr', 'noch nicht', 'nichts'], a: 0, w: 'noch ← nicht mehr.' },
      { s: 'Hast du noch Geld? – Nein, ich habe ___ Geld mehr.', o: ['kein', 'nicht', 'nichts'], a: 0, w: 'kein … mehr.' },
      { s: 'Hat jemand angerufen? – Nein, ___.', o: ['niemand', 'nie', 'nirgends'], a: 0, w: 'jemand ← niemand.' }
    ] },
    { id: 'u5', typ: 'sortieren', titel: 'Sortiere die Negation', ar: 'صنّف: هل نستخدم kein أم nicht؟', niveau: 'A1',
      gruppen: ['kein', 'nicht'], items: [
      { s: 'Ich habe ___ *Zeit*.', a: 0, w: 'بدون أداة ← keine.' },
      { s: 'Ich bin ___ *krank*.', a: 1, w: 'صفة ← nicht.' },
      { s: 'Das ist ___ *ein Problem*.', a: 0, w: 'ein ← kein.' },
      { s: 'Ich arbeite ___ *am Samstag*.', a: 1, w: 'زمن ← nicht.' },
      { s: 'Wir haben ___ *Kinder*.', a: 0, w: 'جمع ← keine.' },
      { s: 'Er wohnt ___ *in Kairo*.', a: 1, w: 'مكان ← nicht.' },
      { s: 'Das ist ___ *meine Tasche*.', a: 1, w: 'أداة ملكية ← nicht.' },
      { s: 'Ich trinke ___ *Alkohol*.', a: 0, w: 'بدون أداة ← keinen.' },
      { s: 'Ich spiele ___ *gern Fußball*.', a: 1, w: 'gern ← nicht.' },
      { s: 'Sie ist ___ *Lehrerin*.', a: 0, w: 'مهنة ← keine.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A1–A2', items: [
      { s: 'Ich habe nicht Geld für ein neues Handy.', f: 2, k: 'kein', w: 'بدون أداة ← kein.' },
      { s: 'Wir haben kein Zeit für einen Ausflug.', f: 2, k: 'keine', w: 'die Zeit ← keine.' },
      { s: 'Das ist kein meine Jacke, sie ist zu groß.', f: 2, k: 'nicht', w: 'أداة ملكية ← nicht.' },
      { s: 'Ich habe nicht nichts gesagt, ehrlich!', f: 2, k: 'wirklich', w: 'لا نفيين معًا: Ich habe wirklich nichts gesagt.' },
      { s: 'Er hat eine Schwester, aber er hat kein Kinder.', f: 7, k: 'keine', w: 'جمع ← keine.' },
      { s: 'Ich komme nicht aus Syrien, aber aus Ägypten.', f: 5, k: 'sondern', w: 'تصحيح بعد nicht ← sondern.' },
      { s: 'Niemand hat mir nicht geholfen.', f: 3, k: 'gestern', w: 'لا نفيين معًا: Niemand hat mir gestern geholfen.' },
      { s: 'Er spricht weder Englisch oder Französisch.', f: 4, k: 'noch', w: 'weder … noch.' }
    ] },
    { id: 'u7', typ: 'mc', titel: 'sondern oder aber?', ar: 'اختر sondern أو aber', niveau: 'A2', items: [
      { s: 'Das Zimmer ist nicht groß, ___ es ist hell.', o: ['aber', 'sondern'], a: 0, w: 'بدون تصحيح ← aber.' },
      { s: 'Das Zimmer ist nicht groß, ___ klein.', o: ['sondern', 'aber'], a: 0, w: 'تصحيح ← sondern.' },
      { s: 'Ich trinke keinen Tee, ___ Kaffee.', o: ['sondern', 'aber'], a: 0, w: 'تصحيح ← sondern.' },
      { s: 'Ich trinke keinen Tee, ___ ich esse gern Kuchen.', o: ['aber', 'sondern'], a: 0, w: 'بدون تصحيح ← aber.' },
      { s: 'Wir fahren nicht mit dem Zug, ___ mit dem Bus.', o: ['sondern', 'aber'], a: 0, w: 'تصحيح ← sondern.' },
      { s: 'Er ist nicht reich, ___ sehr glücklich.', o: ['aber', 'sondern'], a: 0, w: 'بدون تصحيح ← aber.' },
      { s: 'Sie kommt nicht heute, ___ morgen.', o: ['sondern', 'aber'], a: 0, w: 'تصحيح ← sondern.' },
      { s: 'Das ist nicht mein Auto, ___ das Auto von meinem Chef.', o: ['sondern', 'aber'], a: 0, w: 'تصحيح ← sondern.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Gemischt', ar: 'تمرين شامل', niveau: 'A2–B1', items: [
      { s: 'Ich habe ___ Lust, heute zu kochen.', o: ['gar keine', 'gar nicht', 'nicht keine'], a: 0, w: 'gar kein + اسم.' },
      { s: 'Das ist ___ schwer, das schaffst du!', o: ['gar nicht', 'gar keine', 'kein'], a: 0, w: 'gar nicht + صفة.' },
      { s: 'Ich esse ___ Fleisch ___ Fisch, ich bin Vegetarier.', o: ['weder … noch', 'nicht … sondern', 'kein … aber'], a: 0, w: 'weder … noch.' },
      { s: 'Der Kellner war sehr ___.', o: ['unfreundlich', 'nichtfreundlich', 'keinfreundlich'], a: 0, w: 'un + Adjektiv.' },
      { s: 'Seit März ist mein Nachbar ___.', o: ['arbeitslos', 'unarbeit', 'nichtarbeit'], a: 0, w: '-los.' },
      { s: 'Er ist gegangen, ___ sich zu verabschieden.', o: ['ohne', 'nicht', 'kein'], a: 0, w: 'ohne … zu.' },
      { s: 'Das mache ich ___! Das ist zu gefährlich.', o: ['auf keinen Fall', 'auf jeden Fall', 'keinmal'], a: 0, w: 'auf keinen Fall.' },
      { s: 'Er hat ___ Danke gesagt.', o: ['nicht einmal', 'kein einmal', 'nichts einmal'], a: 0, w: 'nicht einmal = ولا حتى.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Ein schlechter Tag', ar: 'يوم سيئ', niveau: 'A1–A2', stimme: 'w',
      saetze: [
        'Heute ist **kein** guter Tag für mich.',
        'Der Wecker hat **nicht** geklingelt, deshalb bin ich zu spät aufgestanden.',
        'Im Kühlschrank war **keine** Milch mehr, also habe ich **nichts** gefrühstückt.',
        'Der Bus ist **nicht** gekommen, und ich hatte **kein** Geld für ein Taxi.',
        'Im Büro war noch **niemand** da, ich hatte **keinen** Schlüssel.',
        'Meinen Regenschirm habe ich **nirgends** gefunden.',
        'Mein Kollege hat gesagt: So einen Tag hatte ich **noch nie**!',
        'Aber am Abend hat meine Freundin für mich gekocht, und alles war **nicht** mehr so schlimm.'
      ],
      fragen: [
        { s: 'Warum ist die Frau zu spät aufgestanden?', o: ['Der Wecker hat nicht geklingelt.', 'Sie war krank.', 'Sie hatte frei.'], a: 0, w: 'Der Wecker hat nicht geklingelt.' },
        { s: 'Was hat sie gefrühstückt?', o: ['nichts', 'Milch', 'Brot'], a: 0, w: 'also habe ich nichts gefrühstückt.' },
        { s: 'Warum hat sie kein Taxi genommen?', o: ['Sie hatte kein Geld.', 'Es gab kein Taxi.', 'Sie wollte laufen.'], a: 0, w: 'ich hatte kein Geld für ein Taxi.' },
        { s: 'Wer hat am Abend gekocht?', o: ['ihre Freundin', 'ihr Kollege', 'sie selbst'], a: 0, w: 'am Abend hat meine Freundin für mich gekocht.' }
      ] },
    { id: 'h2', titel: 'Die Wohnungsbesichtigung', ar: 'معاينة الشقة', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        'Gestern habe ich eine Wohnung besichtigt, aber sie war **nicht** so schön wie auf den Fotos.',
        'Die Küche war **nicht** neu, **sondern** sehr alt.',
        'Es gab **weder** einen Balkon **noch** einen Aufzug.',
        'Der Vermieter war **gar nicht** freundlich und hat **keine** Fragen beantwortet.',
        'Haustiere sind in der Wohnung **nicht** erlaubt.',
        'Außerdem ist die Wohnung **nicht** in der Nähe von einer Bushaltestelle.',
        'Ich habe **noch keine** Entscheidung getroffen, aber ich glaube, ich nehme sie **nicht**.',
        'Ich suche weiter, ich gebe **auf keinen Fall** auf.'
      ],
      fragen: [
        { s: 'Wie war die Küche?', o: ['sehr alt', 'ganz neu', 'groß und modern'], a: 0, w: 'Die Küche war nicht neu, sondern sehr alt.' },
        { s: 'Was gab es in der Wohnung nicht?', o: ['einen Balkon und einen Aufzug', 'eine Küche', 'ein Bad'], a: 0, w: 'weder einen Balkon noch einen Aufzug.' },
        { s: 'Wie war der Vermieter?', o: ['gar nicht freundlich', 'sehr nett', 'ruhig'], a: 0, w: 'Der Vermieter war gar nicht freundlich.' },
        { s: 'Hat der Mann die Wohnung genommen?', o: ['Er hat sich noch nicht entschieden.', 'Ja, er hat sie sofort genommen.', 'Nein, sie war schon vermietet.'], a: 0, w: 'Ich habe noch keine Entscheidung getroffen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich habe ___ Fahrrad.', o: ['kein', 'nicht', 'keinen'], a: 0, w: 'das Fahrrad ← kein.' },
    { typ: 'mc', s: 'Ich habe ___ Hunger.', o: ['keinen', 'nicht', 'kein'], a: 0, w: 'der Hunger ← keinen.' },
    { typ: 'mc', s: 'Er kommt heute ___.', o: ['nicht', 'kein', 'keine'], a: 0, w: 'فعل ← nicht.' },
    { typ: 'mc', s: 'Das ist ___ richtig.', o: ['nicht', 'kein', 'keine'], a: 0, w: 'صفة ← nicht.' },
    { typ: 'mc', s: 'Sie hat ___ Kinder.', o: ['keine', 'kein', 'nicht'], a: 0, w: 'جمع ← keine.' },
    { typ: 'mc', s: 'Ich war im Urlaub ___, ich bin zu Hause geblieben.', o: ['nirgends', 'niemand', 'nichts'], a: 0, w: 'مكان ← nirgends.' },
    { typ: 'mc', s: '___ hat mich angerufen.', o: ['Niemand', 'Nichts', 'Nie'], a: 0, w: 'لا أحد ← Niemand.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Ich habe ihn nicht gesehen.', 'Ich habe nicht ihn gesehen gestern.', 'Ich nicht habe ihn gesehen.'], a: 0, w: 'nicht قبل التصريف الثالث.' },
    { typ: 'mc', s: 'Wohnst du noch hier? – Nein, ___.', o: ['nicht mehr', 'noch nicht', 'nie'], a: 0, w: 'noch ← nicht mehr.' },
    { typ: 'mc', s: 'Ich spreche nicht Spanisch, ___ Portugiesisch.', o: ['sondern', 'aber', 'oder'], a: 0, w: 'تصحيح ← sondern.' },
    { typ: 'mc', s: 'Er trinkt ___ Tee ___ Kaffee.', o: ['weder … noch', 'kein … nicht', 'nicht … kein'], a: 0, w: 'weder … noch.' },
    { typ: 'mc', s: 'Das ist ___ meine Schuld!', o: ['nicht', 'kein', 'keine'], a: 0, w: 'أداة ملكية ← nicht.' },
    { typ: 'luecke', s: 'Ich habe ___ Zeit. (kein)', a: ['keine'], w: 'die Zeit ← keine.' },
    { typ: 'luecke', s: 'Er hat ___ Auto. (kein)', a: ['kein'], w: 'das Auto ← kein.' },
    { typ: 'luecke', s: 'Ich brauche ___ Termin. (kein)', a: ['keinen'], w: 'der Termin ← keinen.' },
    { typ: 'luecke', s: 'Hast du etwas gehört? – Nein, ___.', a: ['nichts'], w: 'etwas ← nichts.' },
    { typ: 'luecke', s: 'Er raucht ___. (immer → das Gegenteil)', a: ['nie', 'niemals'], w: 'immer ← nie.' },
    { typ: 'luecke', s: 'Bist du schon fertig? – Nein, noch ___.', a: ['nicht'], w: 'noch nicht.' },
    { typ: 'luecke', s: 'Kommst du nicht? – ___, ich komme!', a: ['Doch'], w: 'بلى ← Doch.' },
    { typ: 'luecke', s: 'Ich kann ___ kommen, ich bin krank.', a: ['nicht'], w: 'nicht قبل المصدر.' }
  ]
};
