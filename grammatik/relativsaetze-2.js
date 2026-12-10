/* Grammatiktrainer – Modul Relativsätze 2 (B1, Einheit 71)
   Relativsätze mit Präposition, wo/wohin/woher, was (nach alles/etwas/nichts/das), dessen/deren (Genitiv), wer … der (B2) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['relativsaetze-2'] = {
  id: 'relativsaetze-2', titel: 'Relativsätze 2: Präposition, wo, was', ar: 'جمل الصلة 2', niveau: 'B1',
  intro: 'في هذه الوحدة تتعلّم جمل الصلة مع حرف جرّ (der Freund, mit dem ich lerne)، ومع wo للمكان (die Stadt, wo ich wohne)، ومع was بعد alles و etwas و nichts (alles, was ich weiß). وتتعرّف أيضًا على dessen و deren للملكيّة.',
  tabVerben: ['🔤', 'أفعال مع حرف جرّ'],
  tabPraep: ['🧩', 'wo و was و dessen'],
  verbenTitel: 'Verben mit Präposition im Relativsatz',
  verbenAr: 'أفعال مع حروف جرّ في جمل الصلة',
  verbenText: 'في العمود الثالث حرف الجرّ والحالة. حرف الجرّ يأتي قبل ضمير الصلة مباشرة.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Besondere Relativwörter',
  praepAr: 'كلمات صلة خاصّة',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى جمل الصلة المكتوبة بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Präposition + Relativpronomen', ar: 'حرف جرّ + ضمير الصلة', svg: 'relativ-2',
      text: 'إذا كان الفعل يحتاج حرف جرّ، فإنّ حرف الجرّ يأتي في بداية جملة الصلة، قبل الضمير. وحرف الجرّ يحدّد الحالة.',
      bsp: [['Das ist der Freund, **mit dem** ich Deutsch **lerne**.', 'هذا الصديق الذي أتعلّم معه الألمانيّة.'],
            ['Die Stadt, **in der** ich **wohne**, ist klein.', 'المدينة التي أسكن فيها صغيرة.'],
            ['Das Thema, **über das** wir **sprechen**, ist wichtig.', 'الموضوع الذي نتكلّم عنه مهمّ.']] },
    { titel: 'Verben mit Präposition', ar: 'أفعال مع حروف جرّ', svg: '',
      text: 'مع الأفعال ذات حرف الجرّ الثابت، مثل warten auf و sich freuen über، يبقى حرف الجرّ في جملة الصلة.',
      bsp: [['Der Bus, **auf den** ich **warte**, kommt nicht.', 'الباص الذي أنتظره لا يأتي.'],
            ['Das Geschenk, **über das** ich mich **gefreut habe**, war ein Buch.', 'الهديّة التي فرحت بها كانت كتابًا.'],
            ['Die Leute, **an die** ich oft **denke**, wohnen in Ägypten.', 'الناس الذين أفكّر فيهم كثيرًا يسكنون في مصر.']] },
    { titel: 'wo für Orte', ar: 'wo للمكان', svg: '',
      text: 'للمكان يمكن أن نستخدم wo بدلًا من in dem أو in der. ومع أسماء المدن والبلاد نستخدم wo دائمًا.',
      bsp: [['Das ist das Haus, **wo** (= in dem) ich geboren bin.', 'هذا البيت الذي وُلدت فيه.'],
            ['Ich fahre nach Luxor, **wo** meine Eltern wohnen.', 'أسافر إلى الأقصر حيث يسكن والداي.'],
            ['Kairo, **woher** meine Frau kommt, ist sehr groß.', 'القاهرة، التي جاءت منها زوجتي، كبيرة جدًّا.']] },
    { titel: 'was nach alles, etwas, nichts, das', ar: 'was بعد alles و etwas و nichts', svg: '',
      text: 'بعد alles و etwas و nichts و vieles و das، وبعد صيغة التفضيل المحايدة (das Beste)، نستخدم was وليس das.',
      bsp: [['Das ist **alles, was** ich weiß.', 'هذا كل ما أعرفه.'],
            ['Es gibt **nichts, was** mir Angst macht.', 'لا يوجد شيء يخيفني.'],
            ['Das ist **das Beste, was** mir passiert ist.', 'هذا أفضل ما حدث لي.']] },
    { titel: 'was für einen ganzen Satz', ar: 'was تعود على جملة كاملة', svg: '',
      text: 'إذا كانت جملة الصلة تصف الجملة السابقة كلّها، نستخدم was.',
      bsp: [['Er hat die Prüfung bestanden, **was** mich sehr freut.', 'نجح في الامتحان، وهذا يسعدني كثيرًا.'],
            ['Der Bus kam zu spät, **was** oft passiert.', 'جاء الباص متأخّرًا، وهذا يحدث كثيرًا.']] },
    { titel: 'dessen und deren (Genitiv)', ar: 'dessen و deren (الملكيّة)', svg: '',
      text: 'للملكيّة نستخدم dessen للمذكّر والمحايد، و deren للمؤنّث والجمع. الاسم بعدها بدون أداة.',
      bsp: [['Der Mann, **dessen** Auto kaputt ist, wartet auf den Bus.', 'الرجل الذي سيارته معطّلة ينتظر الباص.'],
            ['Die Frau, **deren** Sohn hier lernt, ist Ärztin.', 'المرأة التي يتعلّم ابنها هنا طبيبة.'],
            ['Die Eltern, **deren** Kinder krank sind, bleiben zu Hause.', 'الآباء الذين أطفالهم مرضى يبقون في البيت.']] },
    { titel: 'wer …, (der) … (B2)', ar: 'مَن … (B2)', svg: '',
      text: 'wer بمعنى كلّ من، وهي جملة عامّة ليس لها اسم قبلها. هذا الشكل مستواه B2.',
      bsp: [['**Wer** Hilfe braucht, **(der)** kann mich anrufen.', 'من يحتاج مساعدة يمكنه أن يتّصل بي.'],
            ['**Wer** zu spät kommt, muss draußen warten.', 'من يتأخّر عليه أن ينتظر في الخارج.']] }
  ],

  tabellen: [
    { titel: 'Präposition + Relativpronomen', ar: 'حرف جرّ + ضمير الصلة',
      kopf: ['Präposition', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['mit (Dativ)', 'mit **dem**', 'mit **der**', 'mit **dem**', 'mit **denen**'], ['für (Akkusativ)', 'für **den**', 'für **die**', 'für **das**', 'für **die**'], ['in (wo? Dativ)', 'in **dem**', 'in **der**', 'in **dem**', 'in **denen**'], ['auf (warten auf + Akk.)', 'auf **den**', 'auf **die**', 'auf **das**', 'auf **die**']] },
    { titel: 'Genitiv: dessen / deren', ar: 'dessen و deren',
      kopf: ['Bezugswort', 'Relativpronomen', 'Beispiel'],
      zeilen: [['maskulin', '**dessen**', 'der Nachbar, **dessen** Hund bellt'], ['neutral', '**dessen**', 'das Kind, **dessen** Mutter Ärztin ist'], ['feminin', '**deren**', 'die Kollegin, **deren** Mann Koch ist'], ['Plural', '**deren**', 'die Schüler, **deren** Eltern kommen']] },
    { titel: 'Relativwörter im Überblick', ar: 'كلمات الصلة',
      kopf: ['Wort', 'Wann?', 'Beispiel'],
      zeilen: [['der / die / das', 'nach Nomen', 'der Film, **den** ich mag'], ['Präp. + der / die / das', 'Verb mit Präposition', 'der Film, **über den** wir sprechen'], ['wo / wohin / woher', 'Ort, Städte, Länder', 'Hannover, **wo** ich wohne'], ['was', 'nach alles, etwas, nichts, das', 'alles, **was** ich habe'], ['dessen / deren', 'Besitz', 'die Frau, **deren** Auto rot ist']] }
  ],

  // [Verb, Arabisch, Präposition + Kasus, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['wohnen in', 'يسكن في', 'in + Dativ', 'Die Wohnung, **in der** ich wohne, ist klein.', 'الشقّة التي أسكن فيها صغيرة.'],
      ['spielen mit', 'يلعب مع', 'mit + Dativ', 'Das Kind, **mit dem** mein Sohn spielt, ist nett.', 'الطفل الذي يلعب معه ابني لطيف.'],
      ['arbeiten bei', 'يعمل عند', 'bei + Dativ', 'Die Firma, **bei der** ich arbeite, ist groß.', 'الشركة التي أعمل فيها كبيرة.']
    ],
    a2: [
      ['warten auf', 'ينتظر', 'auf + Akkusativ', 'Der Brief, **auf den** ich warte, kommt nicht.', 'الرسالة التي أنتظرها لا تأتي.'],
      ['sprechen über', 'يتكلّم عن', 'über + Akkusativ', 'Das Problem, **über das** wir sprechen, ist groß.', 'المشكلة التي نتكلّم عنها كبيرة.'],
      ['sich freuen auf', 'يتطلّع إلى', 'auf + Akkusativ', 'Der Urlaub, **auf den** ich mich freue, beginnt bald.', 'الإجازة التي أتطلّع إليها تبدأ قريبًا.'],
      ['denken an', 'يفكّر في', 'an + Akkusativ', 'Die Freundin, **an die** ich denke, wohnt in Assuan.', 'الصديقة التي أفكّر فيها تسكن في أسوان.'],
      ['fahren mit', 'يسافر بـ', 'mit + Dativ', 'Der Bus, **mit dem** ich fahre, ist alt.', 'الباص الذي أركبه قديم.'],
      ['sich treffen mit', 'يلتقي بـ', 'mit + Dativ', 'Die Leute, **mit denen** ich mich treffe, sind lustig.', 'الناس الذين ألتقي بهم مرحون.']
    ],
    b1: [
      ['sich interessieren für', 'يهتمّ بـ', 'für + Akkusativ', 'Der Beruf, **für den** ich mich interessiere, ist Krankenpfleger.', 'المهنة التي أهتمّ بها هي التمريض.'],
      ['sich kümmern um', 'يعتني بـ', 'um + Akkusativ', 'Die Oma, **um die** ich mich kümmere, ist 85.', 'الجدّة التي أعتني بها عمرها 85.'],
      ['sich ärgern über', 'ينزعج من', 'über + Akkusativ', 'Der Lärm, **über den** ich mich ärgere, kommt von oben.', 'الضجيج الذي يزعجني يأتي من الأعلى.'],
      ['Angst haben vor', 'يخاف من', 'vor + Dativ', 'Die Prüfung, **vor der** ich Angst habe, ist morgen.', 'الامتحان الذي أخاف منه غدًا.'],
      ['träumen von', 'يحلم بـ', 'von + Dativ', 'Das Haus, **von dem** ich träume, hat einen Garten.', 'البيت الذي أحلم به فيه حديقة.'],
      ['sich bewerben um', 'يتقدّم لـ', 'um + Akkusativ', 'Die Stelle, **um die** ich mich bewerbe, ist in Bremen.', 'الوظيفة التي أتقدّم لها في بريمن.'],
      ['teilnehmen an', 'يشارك في', 'an + Dativ', 'Der Kurs, **an dem** ich teilnehme, ist kostenlos.', 'الدورة التي أشارك فيها مجّانيّة.'],
      ['sich verlassen auf', 'يعتمد على', 'auf + Akkusativ', 'Er ist ein Mensch, **auf den** man sich verlassen kann.', 'هو إنسان يمكن الاعتماد عليه.'],
      ['sich beschweren über', 'يشتكي من', 'über + Akkusativ', 'Die Heizung, **über die** ich mich beschwert habe, ist repariert.', 'التدفئة التي اشتكيت منها أُصلحت.'],
      ['erzählen von', 'يحكي عن', 'von + Dativ', 'Der Film, **von dem** du erzählt hast, läuft heute.', 'الفيلم الذي حكيت عنه يُعرض اليوم.'],
      ['sich erinnern an', 'يتذكّر', 'an + Akkusativ', 'Die Reise, **an die** ich mich gern erinnere, war nach Siwa.', 'الرحلة التي أتذكّرها بسرور كانت إلى سيوة.'],
      ['gehören zu', 'ينتمي إلى', 'zu + Dativ', 'Das Team, **zu dem** ich gehöre, hat gewonnen.', 'الفريق الذي أنتمي إليه فاز.']
    ]
  },

  // [Wort, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['wo', 'حيث / الذي فيه', 'Hannover ist die Stadt, **wo** ich arbeite.', 'هانوفر هي المدينة التي أعمل فيها.', '📍', 'Ort'],
    ['wohin', 'إلى حيث', 'Ägypten, **wohin** wir im Sommer fliegen, ist warm.', 'مصر، التي نسافر إليها في الصيف، دافئة.', '➡️', 'Richtung'],
    ['woher', 'من حيث', 'Das Dorf, **woher** mein Vater kommt, ist klein.', 'القرية التي جاء منها أبي صغيرة.', '⬅️', 'Herkunft'],
    ['was', 'ما', 'Das ist alles, **was** ich habe.', 'هذا كل ما عندي.', '📦', 'nach alles, etwas, nichts, das'],
    ['dessen', 'الذي … له / ـه', 'der Freund, **dessen** Vater Arzt ist', 'الصديق الذي أبوه طبيب', '🔵', 'mask. / neutr.'],
    ['deren', 'التي … لها / ـهم', 'die Freundin, **deren** Bruder hier wohnt', 'الصديقة التي أخوها يسكن هنا', '🔴', 'fem. / Plural'],
    ['wer', 'مَن', '**Wer** fragt, lernt.', 'مَن يسأل يتعلّم.', '👤', 'allgemein (B2)']
  ],
  praepHinweis: 'لا تنسَ: حرف الجرّ يأتي قبل ضمير الصلة، وليس في آخر الجملة كما في الإنجليزيّة.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Präposition + Relativpronomen', ar: 'اختر الشكل الصحيح', niveau: 'B1', items: [
      { s: 'Das ist der Kollege, mit ___ ich arbeite.', o: ['dem', 'den', 'der'], a: 0, w: 'mit + Dat. mask. ← dem.' },
      { s: 'Die Stadt, in ___ ich lebe, ist schön.', o: ['der', 'die', 'dem'], a: 0, w: 'in + Dat. fem. ← der.' },
      { s: 'Der Zug, auf ___ wir warten, hat Verspätung.', o: ['den', 'dem', 'der'], a: 0, w: 'warten auf + Akk. ← den.' },
      { s: 'Die Freunde, mit ___ ich Fußball spiele, sind nett.', o: ['denen', 'die', 'den'], a: 0, w: 'mit + Dat. Plural ← denen.' },
      { s: 'Das Thema, für ___ ich mich interessiere, ist Medizin.', o: ['das', 'dem', 'den'], a: 0, w: 'für + Akk. neutr. ← das.' },
      { s: 'Die Kollegin, an ___ ich denke, ist im Urlaub.', o: ['die', 'der', 'den'], a: 0, w: 'denken an + Akk. ← die.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze Präposition und Pronomen', ar: 'أكمل حرف الجرّ والضمير', niveau: 'B1', items: [
      { s: 'Das ist die Firma, ___ ich arbeite. (bei)', a: ['bei der'], w: 'bei + Dat. fem.' },
      { s: 'Der Kurs, ___ ich teilnehme, ist am Abend. (an)', a: ['an dem'], w: 'teilnehmen an + Dat.' },
      { s: 'Das Haus, ___ ich träume, hat einen Pool. (von)', a: ['von dem'], w: 'träumen von + Dat.' },
      { s: 'Die Prüfung, ___ ich Angst habe, ist schwer. (vor)', a: ['vor der'], w: 'Angst vor + Dat.' },
      { s: 'Die Kinder, ___ ich mich kümmere, sind süß. (um)', a: ['um die'], w: 'sich kümmern um + Akk.' },
      { s: 'Der Lehrer, ___ ich mich verlassen kann, hilft mir. (auf)', a: ['auf den'], w: 'sich verlassen auf + Akk.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'wo, was oder das?', ar: 'wo أم was أم das؟', niveau: 'B1', items: [
      { s: 'Das ist alles, ___ ich weiß.', o: ['was', 'das', 'wo'], a: 0, w: 'nach alles ← was.' },
      { s: 'Ich fahre nach Dahab, ___ man gut tauchen kann.', o: ['wo', 'was', 'das'], a: 0, w: 'Ort ← wo.' },
      { s: 'Das Buch, ___ ich lese, ist spannend.', o: ['das', 'was', 'wo'], a: 0, w: 'nach Nomen ← das.' },
      { s: 'Es gibt nichts, ___ ich lieber esse als Koschari.', o: ['was', 'das', 'wo'], a: 0, w: 'nach nichts ← was.' },
      { s: 'Er hat mir geholfen, ___ sehr nett war.', o: ['was', 'das', 'der'], a: 0, w: 'ganzer Satz ← was.' },
      { s: 'Das ist das Schönste, ___ ich je gesehen habe.', o: ['was', 'das', 'wo'], a: 0, w: 'nach Superlativ (neutral) ← was.' },
      { s: 'Das Café, ___ wir uns immer treffen, ist zu.', o: ['wo', 'was', 'das'], a: 0, w: 'Ort ← wo (= in dem).' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'dessen oder deren?', ar: 'dessen أم deren؟', niveau: 'B1', items: [
      { s: 'Der Nachbar, ___ Hund immer bellt, ist nett.', o: ['dessen', 'deren', 'dem'], a: 0, w: 'maskulin ← dessen.' },
      { s: 'Die Lehrerin, ___ Kurs ich besuche, ist streng.', o: ['deren', 'dessen', 'der'], a: 0, w: 'feminin ← deren.' },
      { s: 'Das Kind, ___ Eltern arbeiten, ist bei der Oma.', o: ['dessen', 'deren', 'das'], a: 0, w: 'neutral ← dessen.' },
      { s: 'Die Schüler, ___ Noten gut sind, bekommen ein Geschenk.', o: ['deren', 'dessen', 'denen'], a: 0, w: 'Plural ← deren.' },
      { s: 'Mein Freund, ___ Frau aus Spanien kommt, spricht drei Sprachen.', o: ['dessen', 'deren', 'der'], a: 0, w: 'der Freund ← dessen.' }
    ] },
    { id: 'u5', typ: 'satzbau', titel: 'Bilde Relativsätze', ar: 'رتّب جملة الصلة', niveau: 'B1', items: [
      { w: ['Das', 'ist', 'der', 'Freund', 'mit', 'dem', 'ich', 'lerne'], p: '.', alt: [], ar: 'هذا الصديق الذي أتعلّم معه.', g: 'Präposition vor dem Pronomen.' },
      { w: ['Die', 'Stadt', 'in', 'der', 'ich', 'wohne', 'ist', 'ruhig'], p: '.', alt: [], ar: 'المدينة التي أسكن فيها هادئة.', g: 'in der … wohne.' },
      { w: ['Das', 'ist', 'alles', 'was', 'ich', 'habe'], p: '.', alt: [], ar: 'هذا كل ما عندي.', g: 'alles, was.' },
      { w: ['Ich', 'fliege', 'nach', 'Kairo', 'wo', 'meine', 'Familie', 'wohnt'], p: '.', alt: [], ar: 'أسافر إلى القاهرة حيث تسكن عائلتي.', g: 'Stadt ← wo.' },
      { w: ['Der', 'Mann', 'dessen', 'Auto', 'kaputt', 'ist', 'nimmt', 'den', 'Bus'], p: '.', alt: [], ar: 'الرجل الذي سيارته معطّلة يأخذ الباص.', g: 'dessen + Nomen ohne Artikel.' },
      { w: ['Der', 'Bus', 'auf', 'den', 'ich', 'warte', 'kommt', 'nicht'], p: '.', alt: [], ar: 'الباص الذي أنتظره لا يأتي.', g: 'warten auf + Akk.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Das ist der Kollege, mit den ich arbeite.', f: 5, k: 'dem', w: 'mit + Dativ ← dem.' },
      { s: 'Das ist alles, das ich weiß.', f: 3, k: 'was', w: 'nach alles ← was.' },
      { s: 'Die Firma, bei die ich arbeite, ist groß.', f: 3, k: 'der', w: 'bei + Dativ feminin ← der.' },
      { s: 'Die Frau, dessen Sohn hier lernt, ist Ärztin.', f: 2, k: 'deren', w: 'feminin ← deren.' },
      { s: 'Der Bus, auf dem ich warte, kommt nicht.', f: 3, k: 'den', w: 'warten auf + Akkusativ ← den.' },
      { s: 'Ich wohne in Gizeh, was die Pyramiden stehen.', f: 4, k: 'wo', w: 'Ort ← wo.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Meine Heimatstadt', ar: 'مدينتي الأمّ', niveau: 'B1', stimme: 'w',
      saetze: [
        'Ich komme aus Alexandria, **wo** ich die ersten zwanzig Jahre meines Lebens verbracht habe.',
        'Das Haus, **in dem** ich aufgewachsen bin, liegt direkt am Meer.',
        'Die Schule, **auf die** ich gegangen bin, war nur fünf Minuten entfernt.',
        'Meine beste Freundin, **mit der** ich jeden Tag telefoniere, wohnt noch dort.',
        'Sie hat einen Mann, **dessen** Familie ein kleines Restaurant hat.',
        'Das Essen, **von dem** ich hier in Deutschland oft träume, ist der Fisch aus diesem Restaurant.',
        'Es gibt nichts, **was** ich mehr vermisse als den Geruch vom Meer.',
        'Im Sommer fliege ich wieder hin, **worauf** ich mich schon sehr freue.'
      ],
      fragen: [
        { s: 'Wo liegt ihr Elternhaus?', o: ['direkt am Meer', 'im Zentrum', 'auf dem Land'], a: 0, w: 'direkt am Meer.' },
        { s: 'Wie weit war die Schule entfernt?', o: ['fünf Minuten', 'eine Stunde', 'zehn Kilometer'], a: 0, w: 'nur fünf Minuten entfernt.' },
        { s: 'Was hat die Familie des Mannes ihrer Freundin?', o: ['ein Restaurant', 'ein Hotel', 'ein Geschäft'], a: 0, w: 'ein kleines Restaurant.' },
        { s: 'Was vermisst sie am meisten?', o: ['den Geruch vom Meer', 'die Schule', 'das Wetter'], a: 0, w: 'den Geruch vom Meer.' }
      ] },
    { id: 'h2', titel: 'Ein neuer Job', ar: 'وظيفة جديدة', niveau: 'B1', stimme: 'm',
      saetze: [
        'Endlich habe ich die Stelle bekommen, **um die** ich mich beworben habe.',
        'Die Firma, **bei der** ich jetzt arbeite, baut Solaranlagen.',
        'Mein Chef ist ein Mann, **auf den** man sich verlassen kann.',
        'Die Kollegen, **mit denen** ich im Team arbeite, kommen aus fünf Ländern.',
        'Eine Kollegin, **deren** Mann auch Ägypter ist, hat mir am ersten Tag alles gezeigt.',
        'Alles, **was** ich nicht verstanden habe, hat sie mir geduldig erklärt.',
        'Das Einzige, **was** mir nicht gefällt, ist der lange Weg zur Arbeit.',
        'Aber ich ziehe bald nach Langenhagen, **wo** die Firma ist.'
      ],
      fragen: [
        { s: 'Was baut die Firma?', o: ['Solaranlagen', 'Autos', 'Häuser'], a: 0, w: 'Solaranlagen.' },
        { s: 'Woher kommen die Kollegen?', o: ['aus fünf Ländern', 'alle aus Deutschland', 'aus Ägypten'], a: 0, w: 'aus fünf Ländern.' },
        { s: 'Wer hat ihm am ersten Tag alles gezeigt?', o: ['eine Kollegin', 'sein Chef', 'ein Freund'], a: 0, w: 'Eine Kollegin, deren Mann …' },
        { s: 'Was gefällt ihm nicht?', o: ['der lange Weg zur Arbeit', 'das Gehalt', 'die Kollegen'], a: 0, w: 'der lange Weg.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Das ist die Frau, mit ___ ich spreche.', o: ['der', 'die', 'dem'], a: 0, w: 'mit + Dat. fem.' },
    { typ: 'mc', s: 'Der Film, über ___ wir reden, ist neu.', o: ['den', 'dem', 'der'], a: 0, w: 'über + Akk. mask.' },
    { typ: 'mc', s: 'Die Freunde, mit ___ ich reise, sind lustig.', o: ['denen', 'den', 'die'], a: 0, w: 'mit + Dat. Plural.' },
    { typ: 'mc', s: 'Das ist alles, ___ ich brauche.', o: ['was', 'das', 'wo'], a: 0, w: 'nach alles ← was.' },
    { typ: 'mc', s: 'Ich lebe in Hannover, ___ es viele Parks gibt.', o: ['wo', 'was', 'die'], a: 0, w: 'Stadt ← wo.' },
    { typ: 'mc', s: 'Der Junge, ___ Fahrrad gestohlen wurde, weint.', o: ['dessen', 'deren', 'dem'], a: 0, w: 'mask. ← dessen.' },
    { typ: 'mc', s: 'Die Nachbarin, ___ Kinder laut sind, ist nett.', o: ['deren', 'dessen', 'der'], a: 0, w: 'fem. ← deren.' },
    { typ: 'mc', s: 'Es gibt nichts, ___ ihn interessiert.', o: ['was', 'das', 'der'], a: 0, w: 'nach nichts ← was.' },
    { typ: 'mc', s: 'Der Termin, auf ___ ich warte, ist im Mai.', o: ['den', 'dem', 'der'], a: 0, w: 'warten auf + Akk.' },
    { typ: 'mc', s: 'Er ist pünktlich gekommen, ___ mich überrascht hat.', o: ['was', 'das', 'der'], a: 0, w: 'ganzer Satz ← was.' },
    { typ: 'mc', s: 'Die Firma, in ___ ich arbeite, ist international.', o: ['der', 'die', 'dem'], a: 0, w: 'in + Dat. fem.' },
    { typ: 'mc', s: '___ Hunger hat, kann in die Küche gehen. (B2)', o: ['Wer', 'Der', 'Was'], a: 0, w: 'allgemein ← wer.' },
    { typ: 'luecke', s: 'Das ist der Freund, ___ ich telefoniere. (mit)', a: ['mit dem'], w: 'mit dem.' },
    { typ: 'luecke', s: 'Die Kollegin, ___ ich mich verlasse, ist krank. (auf)', a: ['auf die'], w: 'auf + Akk. fem.' },
    { typ: 'luecke', s: 'Das ist das Beste, ___ ich gegessen habe.', a: ['was'], w: 'Superlativ ← was.' },
    { typ: 'luecke', s: 'Ich besuche Assuan, ___ meine Oma lebt.', a: ['wo'], w: 'Stadt ← wo.' },
    { typ: 'luecke', s: 'Die Eltern, ___ Kinder hier spielen, sitzen im Café.', a: ['deren'], w: 'Plural ← deren.' },
    { typ: 'luecke', s: 'Der Kurs, ___ ich teilnehme, ist toll. (an)', a: ['an dem'], w: 'an + Dat. mask.' },
    { typ: 'luecke', s: 'Ich habe etwas gefunden, ___ dir gefallen wird.', a: ['was'], w: 'nach etwas ← was.' },
    { typ: 'luecke', s: 'Mein Kollege, ___ Frau Lehrerin ist, kommt heute.', a: ['dessen'], w: 'mask. ← dessen.' }
  ]
};
