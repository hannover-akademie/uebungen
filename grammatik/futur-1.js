/* Grammatiktrainer – Modul Futur I (B1, Einheit 59)
   werden + Infinitiv: Zukunft, Vorsatz/Versprechen, Vermutung; Präsens mit Zeitangabe; Futur II (B2) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['futur-1'] = {
  id: 'futur-1', titel: 'Futur I', ar: 'المستقبل Futur I', niveau: 'B1',
  intro: 'نكوّن Futur I بـ werden في المكان الثاني والمصدر في آخر الجملة. نستخدمه للمستقبل، خاصّة للخطط والوعود والتوقّعات، ونستخدمه أيضًا للتخمين في الحاضر. وفي الكلام نستخدم Präsens مع كلمة زمن كثيرًا للمستقبل.',
  tabVerben: ['🔤', 'أفعال وتعبيرات'],
  tabPraep: ['⏰', 'كلمات الزمن'],
  verbenTitel: 'Typische Verben und Ausdrücke im Futur',
  verbenAr: 'أفعال وتعبيرات مع Futur I',
  verbenText: 'في العمود الثالث الصيغة مع ich. Futur I يتكوّن من werden مع المصدر.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Zeitangaben für die Zukunft',
  praepAr: 'كلمات تدلّ على المستقبل',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى جمل Futur I المكتوبة بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'werden + Infinitiv', ar: 'werden مع المصدر', svg: 'futur',
      text: 'الفعل werden يتصرّف ويأتي في المكان الثاني، والمصدر يأتي في آخر الجملة.',
      bsp: [['Ich **werde** nächstes Jahr eine Ausbildung **machen**.', 'سأبدأ تدريبًا مهنيًّا في السنة القادمة.'],
            ['Es **wird** morgen **regnen**.', 'ستمطر غدًا.'],
            ['**Wirst** du mich in Kairo **besuchen**?', 'هل ستزورني في القاهرة؟']] },
    { titel: 'Pläne und Vorsätze', ar: 'الخطط والقرارات', svg: '',
      text: 'نستخدم Futur I عندما نتكلّم عن قرار أو خطّة مهمّة، مثلًا في بداية السنة الجديدة.',
      bsp: [['Ab Januar **werde** ich mehr Sport **machen**.', 'ابتداءً من يناير سأمارس الرياضة أكثر.'],
            ['Wir **werden** im Sommer **heiraten**.', 'سنتزوّج في الصيف.'],
            ['Ich **werde** nie wieder **rauchen**.', 'لن أدخّن أبدًا مرّة أخرى.']] },
    { titel: 'Versprechen', ar: 'الوعود', svg: '',
      text: 'مع Futur I يصبح الوعد أقوى وأوضح.',
      bsp: [['Keine Sorge, ich **werde** pünktlich **sein**.', 'لا تقلق، سأكون في الموعد.'],
            ['Ich **werde** dir morgen das Geld **zurückgeben**.', 'سأعيد لك المال غدًا.'],
            ['Wir **werden** dich nie **vergessen**.', 'لن ننساك أبدًا.']] },
    { titel: 'Prognosen', ar: 'التوقّعات', svg: '',
      text: 'نستخدم Futur I للتوقّعات، مثل نشرة الطقس أو الأخبار.',
      bsp: [['Morgen **wird** es in Assuan sehr heiß **sein**.', 'غدًا سيكون الجوّ حارًّا جدًّا في أسوان.'],
            ['Die Preise **werden** weiter **steigen**.', 'الأسعار ستستمرّ في الارتفاع.'],
            ['In zehn Jahren **werden** viele Menschen Elektroautos **fahren**.', 'بعد عشر سنوات سيقود كثير من الناس سيّارات كهربائيّة.']] },
    { titel: 'Vermutungen in der Gegenwart', ar: 'التخمين في الحاضر', svg: '',
      text: 'مع wohl أو sicher أو bestimmt أو vielleicht يعبّر Futur I عن تخمين في الحاضر، وليس عن المستقبل.',
      bsp: [['Ali ist nicht da. Er **wird** wohl krank **sein**.', 'علي ليس هنا. لعلّه مريض.'],
            ['Das Telefon klingelt. Das **wird** bestimmt meine Mutter **sein**.', 'الهاتف يرنّ. أكيد هذه أمّي.'],
            ['Sie **wird** jetzt sicher schon zu Hause **sein**.', 'هي غالبًا في البيت الآن.']] },
    { titel: 'Präsens für die Zukunft', ar: 'المضارع للمستقبل', svg: '',
      text: 'إذا كانت في الجملة كلمة زمن مثل morgen أو nächste Woche، نستخدم Präsens غالبًا. هذا طبيعي جدًّا في الكلام.',
      bsp: [['Morgen **fahre** ich nach Berlin.', 'غدًا سأسافر إلى برلين.'],
            ['Nächste Woche **habe** ich Prüfung.', 'الأسبوع القادم عندي امتحان.'],
            ['Wir **treffen** uns am Samstag.', 'سنلتقي يوم السبت.']] },
    { titel: 'Futur I im Nebensatz', ar: 'Futur I في الجملة الفرعيّة', svg: '',
      text: 'في الجملة الفرعيّة يأتي werden في الآخر بعد المصدر.',
      bsp: [['Ich glaube, dass es morgen **regnen wird**.', 'أظنّ أنّها ستمطر غدًا.'],
            ['Er sagt, dass er bald **kommen wird**.', 'يقول إنّه سيأتي قريبًا.'],
            ['Weißt du, ob sie die Prüfung **bestehen wird**?', 'هل تعرف إن كانت ستنجح في الامتحان؟']] },
    { titel: 'Futur II (B2)', ar: 'المستقبل التام', svg: '',
      text: 'Futur II يتكوّن من werden والتصريف الثالث و haben أو sein. نستخدمه لشيء سيكون قد انتهى في المستقبل، أو للتخمين عن الماضي. مستواه B2.',
      bsp: [['Bis Juni **werde** ich die Prüfung **bestanden haben**.', 'بحلول يونيو سأكون قد نجحت في الامتحان.'],
            ['Er **wird** den Bus **verpasst haben**.', 'لعلّه فاته الباص.']] }
  ],

  tabellen: [
    { titel: 'Konjugation von werden', ar: 'تصريف werden',
      kopf: ['Person', 'werden', 'Beispiel'],
      zeilen: [['ich', '**werde**', 'Ich werde lernen.'], ['du', '**wirst**', 'Du wirst lernen.'], ['er / sie / es', '**wird**', 'Er wird lernen.'], ['wir', '**werden**', 'Wir werden lernen.'], ['ihr', '**werdet**', 'Ihr werdet lernen.'], ['sie / Sie', '**werden**', 'Sie werden lernen.']] },
    { titel: 'Die drei Bedeutungen von werden', ar: 'ثلاثة استخدامات لـ werden',
      kopf: ['Form', 'Bedeutung', 'Beispiel'],
      zeilen: [['werden + Nomen / Adjektiv', 'Veränderung', 'Er **wird** Arzt. Es **wird** kalt.'], ['werden + Infinitiv', 'Futur', 'Er **wird** morgen **kommen**.'], ['werden + Partizip II', 'Passiv', 'Das Auto **wird repariert**.']] },
    { titel: 'Satzbau', ar: 'ترتيب الجملة',
      kopf: ['Position 1', 'Position 2', 'Mittelfeld', 'Ende'],
      zeilen: [['Ich', '**werde**', 'nächstes Jahr nach Ägypten', '**fliegen**.'], ['Nächstes Jahr', '**werde**', 'ich nach Ägypten', '**fliegen**.'], ['…, dass', 'ich', 'nächstes Jahr nach Ägypten', '**fliegen werde**.']] }
  ],

  // [Ausdruck, Arabisch, Form mit ich, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['kommen', 'يأتي', 'ich werde kommen', 'Ich **werde** um acht **kommen**.', 'سآتي في الثامنة.'],
      ['sein', 'يكون', 'ich werde sein', 'Ich **werde** zu Hause **sein**.', 'سأكون في البيت.'],
      ['machen', 'يعمل', 'ich werde machen', 'Was **wirst** du **machen**?', 'ماذا ستفعل؟'],
      ['regnen', 'تمطر', 'es wird regnen', 'Morgen **wird** es **regnen**.', 'ستمطر غدًا.'],
      ['anrufen', 'يتّصل', 'ich werde anrufen', 'Ich **werde** dich **anrufen**.', 'سأتّصل بك.']
    ],
    a2: [
      ['besuchen', 'يزور', 'ich werde besuchen', 'Wir **werden** Oma **besuchen**.', 'سنزور الجدّة.'],
      ['heiraten', 'يتزوّج', 'ich werde heiraten', 'Sie **werden** im Mai **heiraten**.', 'سيتزوّجان في مايو.'],
      ['umziehen', 'ينتقل', 'ich werde umziehen', 'Ich **werde** bald **umziehen**.', 'سأنتقل قريبًا.'],
      ['helfen', 'يساعد', 'ich werde helfen', 'Ich **werde** dir **helfen**.', 'سأساعدك.'],
      ['lernen', 'يتعلّم', 'ich werde lernen', 'Ich **werde** jeden Tag **lernen**.', 'سأتعلّم كل يوم.'],
      ['schaffen', 'ينجح في', 'ich werde schaffen', 'Du **wirst** es **schaffen**!', 'ستنجح في ذلك!']
    ],
    b1: [
      ['bestehen', 'ينجح (في امتحان)', 'ich werde bestehen', 'Ich **werde** die Prüfung **bestehen**.', 'سأنجح في الامتحان.'],
      ['sich bewerben', 'يتقدّم لوظيفة', 'ich werde mich bewerben', 'Ich **werde** mich als Krankenpfleger **bewerben**.', 'سأتقدّم لوظيفة ممرّض.'],
      ['steigen', 'يرتفع', 'es wird steigen', 'Die Mieten **werden steigen**.', 'الإيجارات سترتفع.'],
      ['sinken', 'ينخفض', 'es wird sinken', 'Die Temperaturen **werden sinken**.', 'درجات الحرارة ستنخفض.'],
      ['sich ändern', 'يتغيّر', 'es wird sich ändern', 'Vieles **wird** sich **ändern**.', 'أشياء كثيرة ستتغيّر.'],
      ['zurückgeben', 'يعيد', 'ich werde zurückgeben', 'Ich **werde** dir das Buch **zurückgeben**.', 'سأعيد لك الكتاب.'],
      ['versuchen', 'يحاول', 'ich werde versuchen', 'Ich **werde** es **versuchen**.', 'سأحاول.'],
      ['aufhören', 'يتوقّف', 'ich werde aufhören', 'Ich **werde** mit dem Rauchen **aufhören**.', 'سأتوقّف عن التدخين.'],
      ['sich melden', 'يتواصل', 'ich werde mich melden', 'Ich **werde** mich morgen **melden**.', 'سأتواصل معك غدًا.'],
      ['wohl sein', 'لعلّه يكون', 'er wird wohl sein', 'Er **wird** wohl müde **sein**.', 'لعلّه متعب.'],
      ['bestimmt sein', 'أكيد يكون', 'das wird bestimmt sein', 'Das **wird** bestimmt Karim **sein**.', 'أكيد هذا كريم.'],
      ['passieren', 'يحدث', 'es wird passieren', 'Was **wird** wohl **passieren**?', 'ماذا سيحدث يا ترى؟'],
      ['bestanden haben', 'يكون قد نجح', 'ich werde bestanden haben', 'Bis Juni **werde** ich alles **bestanden haben**. (B2)', 'بحلول يونيو سأكون قد نجحت في كل شيء.']
    ]
  },

  // [Zeitangabe, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['morgen', 'غدًا', 'Morgen **werde** ich früh **aufstehen**.', 'غدًا سأستيقظ مبكّرًا.', '📅', ''],
    ['übermorgen', 'بعد غد', 'Übermorgen **wird** es **schneien**.', 'بعد غد ستثلج.', '📅', ''],
    ['bald', 'قريبًا', 'Wir **werden** uns bald **sehen**.', 'سنرى بعضنا قريبًا.', '⏳', ''],
    ['nächste Woche', 'الأسبوع القادم', 'Nächste Woche **werde** ich umziehen.', 'الأسبوع القادم سأنتقل.', '🗓️', 'Akkusativ'],
    ['nächsten Monat', 'الشهر القادم', 'Nächsten Monat **werden** wir **heiraten**.', 'الشهر القادم سنتزوّج.', '🗓️', 'Akkusativ'],
    ['nächstes Jahr', 'السنة القادمة', 'Nächstes Jahr **werde** ich **studieren**.', 'السنة القادمة سأدرس في الجامعة.', '🗓️', 'Akkusativ'],
    ['in zwei Jahren', 'بعد سنتين', 'In zwei Jahren **werde** ich fertig **sein**.', 'بعد سنتين سأكون قد انتهيت.', '⏩', 'in + Dativ'],
    ['in Zukunft', 'في المستقبل', 'In Zukunft **werde** ich gesünder **essen**.', 'في المستقبل سآكل طعامًا صحيًّا أكثر.', '🔮', ''],
    ['später', 'لاحقًا', 'Später **werde** ich Lehrer **sein**.', 'لاحقًا سأكون معلّمًا.', '⏭️', ''],
    ['ab Januar', 'ابتداءً من يناير', 'Ab Januar **werde** ich Vollzeit **arbeiten**.', 'ابتداءً من يناير سأعمل بدوام كامل.', '▶️', 'ab + Dativ'],
    ['bis Ende Mai', 'حتى نهاية مايو', 'Bis Ende Mai **werde** ich das Buch **lesen**.', 'حتى نهاية مايو سأقرأ الكتاب.', '🏁', ''],
    ['eines Tages', 'يومًا ما', 'Eines Tages **werde** ich ein Haus **bauen**.', 'يومًا ما سأبني بيتًا.', '✨', 'Genitiv']
  ],
  praepHinweis: 'إذا بدأت الجملة بكلمة زمن، يأتي werden في المكان الثاني ثم الفاعل.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Wähle die Form von werden', ar: 'اختر صيغة werden', niveau: 'B1', items: [
      { s: 'Ich ___ morgen früh aufstehen.', o: ['werde', 'wird', 'wirst'], a: 0, w: 'ich ← werde.' },
      { s: 'Du ___ die Prüfung bestimmt bestehen.', o: ['wirst', 'wird', 'werdest'], a: 0, w: 'du ← wirst.' },
      { s: 'Es ___ heute Abend regnen.', o: ['wird', 'werden', 'wirst'], a: 0, w: 'es ← wird.' },
      { s: 'Wir ___ im Sommer nach Ägypten fliegen.', o: ['werden', 'werdet', 'wird'], a: 0, w: 'wir ← werden.' },
      { s: '___ ihr zu unserer Hochzeit kommen?', o: ['Werdet', 'Werden', 'Wird'], a: 0, w: 'ihr ← werdet.' },
      { s: 'Meine Eltern ___ uns im Dezember besuchen.', o: ['werden', 'wird', 'werdet'], a: 0, w: 'Plural ← werden.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze werden', ar: 'أكمل بصيغة werden', niveau: 'B1', items: [
      { s: 'Ich ___ dir morgen helfen.', a: ['werde'], w: 'ich ← werde.' },
      { s: 'Er ___ nächstes Jahr studieren.', a: ['wird'], w: 'er ← wird.' },
      { s: '___ du heute Abend zu Hause sein?', a: ['Wirst'], w: 'du ← wirst.' },
      { s: 'Ihr ___ es bestimmt schaffen.', a: ['werdet'], w: 'ihr ← werdet.' },
      { s: 'Die Preise ___ weiter steigen.', a: ['werden'], w: 'Plural ← werden.' },
      { s: 'Wann ___ Sie wieder im Büro sein?', a: ['werden'], w: 'Sie ← werden.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'Zukunft oder Vermutung?', ar: 'مستقبل أم تخمين؟', niveau: 'B1',
      gruppen: ['Zukunft', 'Vermutung (jetzt)'], items: [
      { s: 'Nächstes Jahr *werde* ich heiraten.', a: 0, w: 'nächstes Jahr = Zukunft.' },
      { s: 'Er *wird* wohl krank sein.', a: 1, w: 'wohl = Vermutung.' },
      { s: 'Morgen *wird* es schneien.', a: 0, w: 'morgen = Zukunft.' },
      { s: 'Das *wird* bestimmt der Postbote sein.', a: 1, w: 'bestimmt = Vermutung.' },
      { s: 'Ich *werde* dich nie vergessen.', a: 0, w: 'Versprechen.' },
      { s: 'Sie *wird* jetzt sicher im Büro sein.', a: 1, w: 'jetzt + sicher = Vermutung.' },
      { s: 'In zehn Jahren *werden* wir alt sein.', a: 0, w: 'Zukunft.' },
      { s: 'Der Bus *wird* wohl Verspätung haben.', a: 1, w: 'wohl = Vermutung.' }
    ] },
    { id: 'u4', typ: 'sortieren', titel: 'Welche Bedeutung hat werden?', ar: 'ما معنى werden هنا؟', niveau: 'B1',
      gruppen: ['Veränderung', 'Futur', 'Passiv'], items: [
      { s: 'Mein Sohn *wird* Ingenieur.', a: 0, w: 'werden + Nomen.' },
      { s: 'Ich *werde* morgen *anrufen*.', a: 1, w: 'werden + Infinitiv.' },
      { s: 'Die Tür *wird geöffnet*.', a: 2, w: 'werden + Partizip II.' },
      { s: 'Es *wird* dunkel.', a: 0, w: 'werden + Adjektiv.' },
      { s: 'Wir *werden* umziehen.', a: 1, w: 'werden + Infinitiv.' },
      { s: 'Das Haus *wird gebaut*.', a: 2, w: 'werden + Partizip II.' },
      { s: 'Sie *ist* Mutter *geworden*.', a: 0, w: 'Perfekt von werden = Veränderung.' },
      { s: 'Du *wirst* es *schaffen*.', a: 1, w: 'Futur.' }
    ] },
    { id: 'u5', typ: 'satzbau', titel: 'Bilde Sätze im Futur', ar: 'رتّب الكلمات', niveau: 'B1', items: [
      { w: ['Ich', 'werde', 'nächstes', 'Jahr', 'eine', 'Ausbildung', 'machen'], p: '.', alt: [['Nächstes', 'Jahr', 'werde', 'ich', 'eine', 'Ausbildung', 'machen']], ar: 'سأبدأ تدريبًا مهنيًّا في السنة القادمة.', g: 'werde … Infinitiv am Ende.' },
      { w: ['Morgen', 'wird', 'es', 'sehr', 'heiß', 'sein'], p: '.', alt: [['Es', 'wird', 'morgen', 'sehr', 'heiß', 'sein']], ar: 'غدًا سيكون الجوّ حارًّا جدًّا.', g: 'Zeitangabe zuerst ← wird es.' },
      { w: ['Wirst', 'du', 'mich', 'besuchen'], p: '?', alt: [], ar: 'هل ستزورني؟', g: 'Ja/Nein-Frage.' },
      { w: ['Er', 'wird', 'wohl', 'im', 'Stau', 'stehen'], p: '.', alt: [], ar: 'لعلّه عالق في الزحام.', g: 'Vermutung.' },
      { w: ['Ich', 'glaube', 'dass', 'er', 'bald', 'kommen', 'wird'], p: '.', alt: [], ar: 'أظنّ أنّه سيأتي قريبًا.', g: 'Nebensatz: wird am Ende.' },
      { w: ['Wir', 'werden', 'dich', 'nie', 'vergessen'], p: '.', alt: [], ar: 'لن ننساك أبدًا.', g: 'Versprechen.' }
    ] },
    { id: 'u6', typ: 'luecke', titel: 'Präsens → Futur I', ar: 'حوّل إلى Futur I', niveau: 'B1', items: [
      { s: 'Ich lerne Deutsch. → Ich werde Deutsch ___.', a: ['lernen'], w: 'Infinitiv am Ende.' },
      { s: 'Er kommt später. → Er ___ später kommen.', a: ['wird'], w: 'er ← wird.' },
      { s: 'Wir ziehen um. → Wir werden ___.', a: ['umziehen'], w: 'trennbar: Infinitiv zusammen.' },
      { s: 'Du rufst mich an. → Du wirst mich ___.', a: ['anrufen'], w: 'anrufen zusammen.' },
      { s: 'Sie bewirbt sich. → Sie wird sich ___.', a: ['bewerben'], w: 'Infinitiv.' },
      { s: 'Ihr schafft das. → Ihr ___ das schaffen.', a: ['werdet'], w: 'ihr ← werdet.' }
    ] },
    { id: 'u7', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Ich wird morgen meine Oma besuchen.', f: 1, k: 'werde', w: 'ich ← werde.' },
      { s: 'Wir werden nächstes Jahr nach Kairo fliegt und Oma besuchen.', f: 6, k: 'fliegen', w: 'Futur ← Infinitiv.' },
      { s: 'Du werdest das bestimmt schaffen.', f: 1, k: 'wirst', w: 'du ← wirst.' },
      { s: 'Ich glaube, dass er morgen kommen werdet, weil er Zeit hat.', f: 6, k: 'wird,', w: 'er ← wird.' },
      { s: 'Morgen werden ich früh aufstehen.', f: 1, k: 'werde', w: 'ich ← werde.' },
      { s: 'Er wird wohl krank sind, denn er ist nicht gekommen.', f: 4, k: 'sein,', w: 'Infinitiv ← sein.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Futur oder Präsens?', ar: 'Futur أم المضارع؟', niveau: 'B1', items: [
      { s: 'Was passt am besten zu einem Versprechen?', o: ['Ich werde dir immer helfen.', 'Ich helfe dir gestern.', 'Ich half dir.'], a: 0, w: 'Versprechen ← Futur I.' },
      { s: 'Welcher Satz ist eine Vermutung?', o: ['Sie wird wohl schlafen.', 'Sie schläft morgen lange.', 'Sie wird Lehrerin.'], a: 0, w: 'wohl + Futur I.' },
      { s: 'Welcher Satz ist auch richtig für die Zukunft?', o: ['Morgen fahre ich nach Hause.', 'Morgen fuhr ich nach Hause.', 'Morgen bin ich nach Hause gefahren.'], a: 0, w: 'Präsens + Zeitangabe.' },
      { s: 'Wetterbericht: „Am Wochenende ___ es sonnig.“', o: ['wird', 'wurde', 'war'], a: 0, w: 'Prognose ← wird.' },
      { s: 'Ich weiß nicht, ob ich Zeit haben ___.', o: ['werde', 'wird', 'würde werden'], a: 0, w: 'Nebensatz: werde am Ende.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Meine Pläne für das neue Jahr', ar: 'خططي للسنة الجديدة', niveau: 'B1', stimme: 'w',
      saetze: [
        'Das neue Jahr beginnt, und ich habe viele Pläne.',
        'Zuerst **werde** ich die B1-Prüfung **machen**, denn ich brauche sie für meine Ausbildung.',
        'Im Frühling **werde** ich mich als Erzieherin **bewerben**.',
        'Außerdem **werde** ich mehr Sport **treiben**, zum Beispiel zweimal pro Woche schwimmen.',
        'Mein Mann und ich **werden** im Sommer nach Alexandria **fliegen**, weil meine Schwester dort heiratet.',
        'Die Kinder **werden** sich sicher **freuen**, denn sie lieben das Meer.',
        'Ich hoffe, dass alles gut **klappen wird**.',
        'Und ich verspreche: Ich **werde** weniger Süßigkeiten **essen**!'
      ],
      fragen: [
        { s: 'Warum macht sie die B1-Prüfung?', o: ['für ihre Ausbildung', 'für die Einbürgerung', 'für den Führerschein'], a: 0, w: 'für meine Ausbildung.' },
        { s: 'Als was wird sie sich bewerben?', o: ['als Erzieherin', 'als Krankenschwester', 'als Verkäuferin'], a: 0, w: 'als Erzieherin.' },
        { s: 'Warum fliegt die Familie nach Alexandria?', o: ['Ihre Schwester heiratet.', 'Sie machen Urlaub am Meer.', 'Ihre Mutter ist krank.'], a: 0, w: 'weil meine Schwester dort heiratet.' },
        { s: 'Was verspricht sie?', o: ['weniger Süßigkeiten zu essen', 'mehr zu schlafen', 'jeden Tag zu laufen'], a: 0, w: 'weniger Süßigkeiten.' }
      ] },
    { id: 'h2', titel: 'Der Wetterbericht', ar: 'نشرة الطقس', niveau: 'B1', stimme: 'm',
      saetze: [
        'Und jetzt das Wetter für Niedersachsen.',
        'In der Nacht **wird** es kalt **werden**, die Temperaturen **werden** auf minus zwei Grad **sinken**.',
        'Am Vormittag **wird** es zuerst neblig **sein**.',
        'Am Nachmittag **wird** die Sonne **scheinen**, aber es **wird** nicht wärmer als fünf Grad.',
        'Am Wochenende **wird** es an der Küste stark **regnen**.',
        'Im Süden **wird** es vielleicht sogar **schneien**.',
        'Autofahrer **werden** gebeten, vorsichtig zu fahren.',
        'Ab Montag **wird** es dann wieder etwas wärmer.'
      ],
      fragen: [
        { s: 'Wie kalt wird es in der Nacht?', o: ['minus zwei Grad', 'null Grad', 'fünf Grad'], a: 0, w: 'auf minus zwei Grad.' },
        { s: 'Wie ist das Wetter am Vormittag?', o: ['neblig', 'sonnig', 'stürmisch'], a: 0, w: 'neblig.' },
        { s: 'Wo regnet es am Wochenende stark?', o: ['an der Küste', 'im Süden', 'in den Bergen'], a: 0, w: 'an der Küste.' },
        { s: 'Wann wird es wieder wärmer?', o: ['ab Montag', 'am Wochenende', 'am Nachmittag'], a: 0, w: 'Ab Montag.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich ___ dich morgen anrufen.', o: ['werde', 'wird', 'wurde'], a: 0, w: 'ich ← werde.' },
    { typ: 'mc', s: 'Du ___ das schaffen!', o: ['wirst', 'wird', 'werdest'], a: 0, w: 'du ← wirst.' },
    { typ: 'mc', s: 'Morgen wird es ___.', o: ['regnen', 'regnet', 'geregnet'], a: 0, w: 'Infinitiv.' },
    { typ: 'mc', s: 'Er ist nicht da. Er wird wohl krank ___.', o: ['sein', 'ist', 'gewesen'], a: 0, w: 'Vermutung ← sein.' },
    { typ: 'mc', s: 'Nächstes Jahr ___ wir umziehen.', o: ['werden', 'werdet', 'wird'], a: 0, w: 'wir ← werden.' },
    { typ: 'mc', s: 'Ich hoffe, dass du bald ___.', o: ['kommen wirst', 'wirst kommen', 'kommst werden'], a: 0, w: 'Nebensatz.' },
    { typ: 'mc', s: 'Welcher Satz ist Futur I?', o: ['Wir werden essen.', 'Wir werden satt.', 'Das Essen wird gekocht.'], a: 0, w: 'werden + Infinitiv.' },
    { typ: 'mc', s: 'Welcher Satz ist eine Vermutung?', o: ['Das wird wohl Ali sein.', 'Ali wird Arzt.', 'Ali wird morgen 30.'], a: 0, w: 'wohl.' },
    { typ: 'mc', s: '___ ihr am Samstag kommen?', o: ['Werdet', 'Werden', 'Wirst'], a: 0, w: 'ihr ← werdet.' },
    { typ: 'mc', s: 'In Zukunft ___ ich gesünder essen.', o: ['werde', 'wurde', 'würde'], a: 0, w: 'Futur ← werde.' },
    { typ: 'mc', s: 'Was ist auch richtig? „Ich werde morgen arbeiten.“ =', o: ['Ich arbeite morgen.', 'Ich arbeitete morgen.', 'Ich habe morgen gearbeitet.'], a: 0, w: 'Präsens + Zeitangabe.' },
    { typ: 'mc', s: 'Bis Juni werde ich die Prüfung bestanden ___. (B2)', o: ['haben', 'sein', 'werden'], a: 0, w: 'Futur II mit haben.' },
    { typ: 'luecke', s: 'Ich ___ nächstes Jahr studieren.', a: ['werde'], w: 'ich ← werde.' },
    { typ: 'luecke', s: 'Sie ___ morgen 30 Jahre alt. (sie = Singular)', a: ['wird'], w: 'sie (Sg.) ← wird.' },
    { typ: 'luecke', s: 'Wir werden dich im Sommer ___. (besuchen)', a: ['besuchen'], w: 'Infinitiv.' },
    { typ: 'luecke', s: '___ du mir helfen?', a: ['Wirst'], w: 'du ← wirst.' },
    { typ: 'luecke', s: 'Ich werde mit dem Rauchen ___. (aufhören)', a: ['aufhören'], w: 'Infinitiv zusammen.' },
    { typ: 'luecke', s: 'Er sagt, dass er pünktlich sein ___.', a: ['wird'], w: 'Nebensatz: wird am Ende.' },
    { typ: 'luecke', s: 'Ihr ___ die Prüfung bestimmt bestehen.', a: ['werdet'], w: 'ihr ← werdet.' },
    { typ: 'luecke', s: 'Das Handy klingelt. Das ___ bestimmt mein Bruder sein.', a: ['wird'], w: 'Vermutung ← wird.' }
  ]
};
