/* Grammatiktrainer – Modul Präteritum: sein und haben (A1–A2, Einheit 23)
   war, hatte, es gab, wurde, Zeitangaben der Vergangenheit · **…** = Verbform hervorheben */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['praeteritum-sein-haben'] = {
  id: 'praeteritum-sein-haben', titel: 'war und hatte', ar: 'الماضي البسيط من sein و haben', niveau: 'A1–A2',
  intro: 'عندما نتحدّث عن الماضي نستخدم مع الفعلين sein و haben صيغة الـ Präteritum غالبًا، أي war و hatte، لا صيغة الـ Perfekt. ستتعلّم هنا تصريفهما، ومتى نستخدمهما، وما تعبيرات الزمن التي تأتي معهما، ومعهما es gab و wurde.',
  verbenTitel: 'Ausdrücke mit sein und haben',
  verbenAr: 'تعبيرات مع sein و haben',
  verbenText: 'كل تعبير مع صيغة الـ Perfekt ومثال في الـ Präteritum.',
  praepTitel: 'Zeitangaben für die Vergangenheit',
  praepAr: 'تعبيرات الزمن الماضي',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. صيغ الـ Präteritum بخط عريض. ثم أجب عن الأسئلة. يمكنك إخفاء النص لتتدرّب على الفهم بالسمع فقط.',

  erklaerung: [
    { titel: 'war und hatte', ar: 'الماضي من sein و haben', svg: 'praet-zeit',
      text: 'الفعل sein في الماضي هو war، والفعل haben في الماضي هو hatte. ومعهما نستخدم الـ Präteritum في الكلام وفي الكتابة أكثر من الـ Perfekt، لأنه أقصر وأسهل.',
      bsp: [['Gestern **war** ich krank.', 'أمس كنت مريضًا.'],
            ['Letzte Woche **hatte** ich keine Zeit.', 'الأسبوع الماضي لم يكن عندي وقت.'],
            ['Wo **warst** du? – Ich **war** beim Arzt.', 'أين كنت؟ – كنت عند الطبيب.']] },
    { titel: 'Konjugation: sein', ar: 'تصريف war', svg: '',
      text: 'لاحظ: الضميران ich و er/sie/es لهما الصيغة نفسها war بدون نهاية. أما بقية الضمائر فتأخذ نهايات، والجدول الكامل في قسم «الجداول».',
      bsp: [['Ich **war** im Kino.', 'كنت في السينما.'],
            ['**Warst** du schon in Assuan?', 'هل زرت أسوان من قبل؟'],
            ['Wir **waren** zu Hause.', 'كنّا في البيت.'],
            ['Ihr **wart** sehr nett.', 'كنتم لطفاء جدًا.']] },
    { titel: 'Konjugation: haben', ar: 'تصريف hatte', svg: '',
      text: 'وكذلك hatte: الضميران ich و er/sie/es بدون نهاية، وبقية الضمائر تأخذ النهايات نفسها التي تأخذها مع war.',
      bsp: [['Ich **hatte** Kopfschmerzen.', 'كان عندي صداع.'],
            ['**Hattest** du Glück?', 'هل كنت محظوظًا؟'],
            ['Sie **hatten** ein schönes Haus.', 'كان عندهم بيت جميل.']] },
    { titel: 'Zeitangaben', ar: 'تعبيرات الزمن الماضي', svg: '',
      text: 'مع الماضي نستخدم تعبيرات مثل gestern، vorgestern، letzte Woche، vor zwei Jahren، früher، damals. وإذا بدأت الجملة بتعبير الزمن يأتي الفعل بعده مباشرة في المكان الثاني.',
      bsp: [['Vor zwei Jahren **war** ich in Berlin.', 'قبل سنتين كنت في برلين.'],
            ['Früher **hatten** wir einen Hund.', 'في الماضي كان عندنا كلب.'],
            ['Letztes Jahr **war** das Wetter sehr heiß.', 'العام الماضي كان الطقس حارًّا جدًا.']] },
    { titel: 'es gab', ar: 'كان يوجد (A2)', svg: '',
      text: 'الماضي من es gibt هو es gab. وبعده يأتي الـ Akkusativ كما في المضارع.',
      bsp: [['Früher **gab** es hier [m:einen Park].', 'في الماضي كانت هنا حديقة.'],
            ['**Gab** es Probleme?', 'هل كانت هناك مشكلات؟']] },
    { titel: 'Fragen und Verneinung', ar: 'السؤال والنفي', svg: '',
      text: 'في السؤال بنعم أو لا يأتي war أو hatte في أول الجملة. وللنفي نستخدم nicht أو kein كما في المضارع.',
      bsp: [['**Warst** du gestern im Kurs? – Nein, ich **war** nicht da.', 'هل كنت في الدورة أمس؟ – لا، لم أكن هناك.'],
            ['**Hattet** ihr Hunger? – Nein, wir **hatten** keinen Hunger.', 'هل كنتم جائعين؟ – لا، لم نكن جائعين.']] },
    { titel: 'Präteritum oder Perfekt?', ar: 'أيّ الصيغتين نستخدم؟', svg: '',
      text: 'مع sein و haben نستخدم الـ Präteritum في الكلام اليومي. أما مع أغلب الأفعال الأخرى فنستخدم الـ Perfekt في الكلام. صيغتا Perfekt من sein و haben موجودتان، لكنهما أقل استخدامًا.',
      bsp: [['Ich **war** krank.', 'كنت مريضًا. (الصيغة الشائعة)'],
            ['Ich bin krank gewesen.', 'كنت مريضًا. (أقل شيوعًا)'],
            ['Ich **war** müde und habe früh geschlafen.', 'كنت متعبًا ونمت مبكرًا.']] },
    { titel: 'wurde: Präteritum von werden', ar: 'الماضي من werden (A2)', svg: '',
      text: 'للفعل werden أيضًا صيغة Präteritum شائعة هي wurde، ومعناها «أصبح». وتصريفها مثل war و hatte.',
      bsp: [['Es **wurde** kalt.', 'أصبح الجو باردًا.'],
            ['Mein Bruder **wurde** Ingenieur.', 'أصبح أخي مهندسًا.']] }
  ],

  tabellen: [
    { titel: 'sein: Präsens und Präteritum', ar: 'تصريف sein',
      kopf: ['Person', 'Präsens', 'Präteritum'],
      zeilen: [['ich', 'bin', '**war**'], ['du', 'bist', '**warst**'], ['er / sie / es', 'ist', '**war**'],
               ['wir', 'sind', '**waren**'], ['ihr', 'seid', '**wart**'], ['sie / Sie', 'sind', '**waren**']] },
    { titel: 'haben: Präsens und Präteritum', ar: 'تصريف haben',
      kopf: ['Person', 'Präsens', 'Präteritum'],
      zeilen: [['ich', 'habe', '**hatte**'], ['du', 'hast', '**hattest**'], ['er / sie / es', 'hat', '**hatte**'],
               ['wir', 'haben', '**hatten**'], ['ihr', 'habt', '**hattet**'], ['sie / Sie', 'haben', '**hatten**']] },
    { titel: 'werden: Präsens und Präteritum (A2)', ar: 'تصريف werden',
      kopf: ['Person', 'Präsens', 'Präteritum'],
      zeilen: [['ich', 'werde', '**wurde**'], ['du', 'wirst', '**wurdest**'], ['er / sie / es', 'wird', '**wurde**'],
               ['wir', 'werden', '**wurden**'], ['ihr', 'werdet', '**wurdet**'], ['sie / Sie', 'werden', '**wurden**']] },
    { titel: 'Zeitangaben der Vergangenheit', ar: 'تعبيرات الزمن',
      kopf: ['Zeitangabe', 'بالعربية'],
      zeilen: [['gestern', 'أمس'], ['vorgestern', 'أول أمس'], ['letzte Woche', 'الأسبوع الماضي'], ['letzten Monat', 'الشهر الماضي'], ['letztes Jahr', 'العام الماضي'],
               ['vor einer Stunde', 'قبل ساعة'], ['vor drei Tagen', 'قبل ثلاثة أيام'], ['früher', 'في الماضي'], ['damals', 'آنذاك'], ['als Kind', 'عندما كنت طفلًا']],
      hinweis: 'letzte، letzten، letztes تأخذ نهايات الـ Akkusativ، و vor يأخذ الـ Dativ.' }
  ],

  // [Ausdruck, Arabisch, Perfekt, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['krank sein', 'يكون مريضًا', 'ist krank gewesen', 'Letzte Woche **war** ich krank.', 'الأسبوع الماضي كنت مريضًا.'],
      ['müde sein', 'يكون متعبًا', 'ist müde gewesen', 'Nach der Arbeit **war** er sehr müde.', 'بعد العمل كان متعبًا جدًا.'],
      ['zu Hause sein', 'يكون في البيت', 'ist zu Hause gewesen', 'Am Sonntag **waren** wir zu Hause.', 'يوم الأحد كنّا في البيت.'],
      ['im Urlaub sein', 'يكون في إجازة', 'ist im Urlaub gewesen', 'Im August **war** ich im Urlaub in Dahab.', 'في أغسطس كنت في إجازة في دهب.'],
      ['Zeit haben', 'يكون عنده وقت', 'hat Zeit gehabt', '**Hattest** du gestern Zeit?', 'هل كان عندك وقت أمس؟'],
      ['Hunger haben', 'يكون جائعًا', 'hat Hunger gehabt', 'Die Kinder **hatten** großen Hunger.', 'كان الأطفال جائعين جدًا.'],
      ['Durst haben', 'يكون عطشانًا', 'hat Durst gehabt', 'Nach dem Sport **hatte** ich Durst.', 'بعد الرياضة كنت عطشانًا.'],
      ['Kopfschmerzen haben', 'يكون عنده صداع', 'hat Kopfschmerzen gehabt', 'Gestern **hatte** sie Kopfschmerzen.', 'أمس كان عندها صداع.'],
      ['Fieber haben', 'يكون عنده حمّى', 'hat Fieber gehabt', 'Mein Sohn **hatte** hohes Fieber.', 'كان عند ابني حمّى شديدة.'],
      ['Geburtstag haben', 'يكون عيد ميلاده', 'hat Geburtstag gehabt', 'Am Montag **hatte** meine Mutter Geburtstag.', 'يوم الاثنين كان عيد ميلاد أمي.'],
      ['frei haben', 'يكون في إجازة من العمل', 'hat frei gehabt', 'Am Freitag **hatten** wir frei.', 'يوم الجمعة لم يكن عندنا عمل.'],
      ['da sein', 'يكون حاضرًا', 'ist da gewesen', 'Der Lehrer **war** nicht da.', 'لم يكن المعلّم موجودًا.']
    ],
    a2: [
      ['Glück haben', 'يكون محظوظًا', 'hat Glück gehabt', 'Wir **hatten** Glück mit dem Wetter.', 'كنّا محظوظين بالطقس.'],
      ['Pech haben', 'يكون سيّئ الحظ', 'hat Pech gehabt', 'Leider **hatte** er Pech in der Prüfung.', 'للأسف لم يحالفه الحظ في الامتحان.'],
      ['Angst haben', 'يخاف', 'hat Angst gehabt', 'Als Kind **hatte** ich Angst vor Hunden.', 'عندما كنت طفلًا كنت أخاف من الكلاب.'],
      ['recht haben', 'يكون على حقّ', 'hat recht gehabt', 'Du **hattest** recht.', 'كنت على حقّ.'],
      ['Besuch haben', 'يكون عنده ضيوف', 'hat Besuch gehabt', 'Am Wochenende **hatten** wir Besuch aus Kairo.', 'في عطلة نهاية الأسبوع كان عندنا ضيوف من القاهرة.'],
      ['Lust haben', 'يكون عنده رغبة', 'hat Lust gehabt', 'Ich **hatte** keine Lust auf Sport.', 'لم تكن عندي رغبة في الرياضة.'],
      ['Stress haben', 'يكون تحت ضغط', 'hat Stress gehabt', 'Im Dezember **hatte** ich viel Stress.', 'في ديسمبر كنت تحت ضغط كبير.'],
      ['traurig sein', 'يكون حزينًا', 'ist traurig gewesen', 'Sie **war** sehr traurig.', 'كانت حزينة جدًا.'],
      ['verheiratet sein', 'يكون متزوّجًا', 'ist verheiratet gewesen', 'Meine Großeltern **waren** 50 Jahre verheiratet.', 'كان جدّاي متزوّجين خمسين عامًا.'],
      ['pünktlich sein', 'يكون في الموعد', 'ist pünktlich gewesen', 'Der Zug **war** nicht pünktlich.', 'لم يصل القطار في موعده.'],
      ['schuld sein', 'يكون مذنبًا', 'ist schuld gewesen', 'Wer **war** schuld an dem Unfall?', 'مَن كان المسؤول عن الحادث؟'],
      ['es gibt', 'يوجد', 'hat gegeben', 'Früher **gab** es hier ein Kino.', 'في الماضي كانت هنا سينما.']
    ],
    b1: [
      ['Erfolg haben', 'ينجح', 'hat Erfolg gehabt', 'Mit seinem Restaurant **hatte** er großen Erfolg.', 'نجح نجاحًا كبيرًا بمطعمه.'],
      ['Schwierigkeiten haben', 'يواجه صعوبات', 'hat Schwierigkeiten gehabt', 'Am Anfang **hatte** ich Schwierigkeiten mit der Sprache.', 'في البداية واجهت صعوبات في اللغة.'],
      ['Erfahrung haben', 'يكون عنده خبرة', 'hat Erfahrung gehabt', 'Sie **hatte** schon Erfahrung in der Pflege.', 'كانت عندها خبرة في التمريض من قبل.'],
      ['keine Ahnung haben', 'لا يعرف شيئًا', 'hat keine Ahnung gehabt', 'Ich **hatte** keine Ahnung von dem Problem.', 'لم أكن أعرف شيئًا عن المشكلة.'],
      ['Verständnis haben', 'يتفهّم', 'hat Verständnis gehabt', 'Mein Chef **hatte** viel Verständnis für mich.', 'كان مديري متفهّمًا جدًا لي.'],
      ['der Meinung sein', 'يكون رأيه', 'ist der Meinung gewesen', 'Er **war** der Meinung, dass das richtig ist.', 'كان رأيه أن هذا صحيح.'],
      ['gespannt sein', 'يكون متشوّقًا', 'ist gespannt gewesen', 'Wir **waren** sehr gespannt auf das Ergebnis.', 'كنّا متشوّقين جدًا للنتيجة.'],
      ['zufrieden sein', 'يكون راضيًا', 'ist zufrieden gewesen', 'Die Kunden **waren** mit dem Service zufrieden.', 'كان العملاء راضين عن الخدمة.'],
      ['einverstanden sein', 'يكون موافقًا', 'ist einverstanden gewesen', 'Alle **waren** mit dem Plan einverstanden.', 'كان الجميع موافقين على الخطة.'],
      ['verantwortlich sein', 'يكون مسؤولًا', 'ist verantwortlich gewesen', 'Wer **war** für das Projekt verantwortlich?', 'مَن كان مسؤولًا عن المشروع؟'],
      ['überzeugt sein', 'يكون مقتنعًا', 'ist überzeugt gewesen', 'Ich **war** davon überzeugt.', 'كنت مقتنعًا بذلك.'],
      ['werden', 'يصبح', 'ist geworden', 'Nach dem Studium **wurde** sie Lehrerin.', 'بعد الدراسة أصبحت معلّمة.']
    ]
  },

  // [Zeitangabe, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['vor + Dativ', 'قبل (مدّة)', 'Vor einem Jahr **war** ich in Kairo.', 'قبل سنة كنت في القاهرة.', '', 'vor einer Woche، vor zwei Tagen، vor fünf Minuten.'],
    ['gestern', 'أمس', 'Gestern **hatte** ich frei.', 'أمس كنت في إجازة.', '', 'vorgestern = أول أمس.'],
    ['letzte / letzten / letztes', 'الماضي / الماضية', 'Letzten Sommer **waren** wir am Meer.', 'الصيف الماضي كنّا على البحر.', '', 'بدون حرف جر، مع نهايات الـ Akkusativ.'],
    ['früher', 'في الماضي', 'Früher **hatten** wir kein Auto.', 'في الماضي لم تكن عندنا سيارة.', '', ''],
    ['damals', 'آنذاك', 'Damals **war** alles anders.', 'آنذاك كان كل شيء مختلفًا.', '', 'نستخدمها لزمن معروف في الماضي.'],
    ['als Kind', 'عندما كنت طفلًا', 'Als Kind **war** ich oft krank.', 'عندما كنت طفلًا كنت كثيرًا ما أمرض.', '', ''],
    ['in + Dativ', 'في (شهر / سنة / فصل)', 'Im Winter 2023 **war** es sehr kalt.', 'في شتاء 2023 كان الجو باردًا جدًا.', '', 'im Januar، im Sommer، im Jahr 2020.'],
    ['am + Tag', 'في (يوم)', 'Am Montag **hatte** ich einen Termin.', 'يوم الاثنين كان عندي موعد.', '', 'am Wochenende، am Abend.'],
    ['bis', 'حتى', 'Bis 2022 **hatte** ich kein Handy.', 'حتى سنة 2022 لم يكن عندي هاتف محمول.', '', ''],
    ['seit + Dativ', 'منذ', 'Seit einem Jahr wohne ich in Hannover.', 'منذ سنة أسكن في هانوفر.', '', 'انتبه: مع seit نستخدم المضارع إذا كان الشيء مستمرًّا حتى الآن.']
  ],
  praepHinweis: 'vor تعني «قبل مدّة» وتشير إلى حدث انتهى، أما seit فتعني «منذ» لشيء ما زال مستمرًّا. لذلك نقول: Vor einem Jahr war ich in Kairo. و Seit einem Jahr wohne ich in Hannover.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'war, warst, waren …', ar: 'اختر صيغة war الصحيحة', niveau: 'A1', items: [
      { s: 'Ich ___ gestern krank.', o: ['war', 'warst', 'waren'], a: 0, w: 'ich ← war بدون نهاية.' },
      { s: '___ du schon in Luxor?', o: ['Warst', 'War', 'Wart'], a: 0, w: 'du ← warst.' },
      { s: 'Wir ___ im Urlaub in Dahab.', o: ['waren', 'war', 'wart'], a: 0, w: 'wir ← waren.' },
      { s: 'Ihr ___ sehr laut!', o: ['wart', 'waren', 'warst'], a: 0, w: 'ihr ← wart.' },
      { s: 'Meine Eltern ___ letzte Woche bei uns.', o: ['waren', 'war', 'wart'], a: 0, w: 'meine Eltern = sie (جمع) ← waren.' },
      { s: 'Das Wetter ___ schön.', o: ['war', 'waren', 'warst'], a: 0, w: 'das Wetter = es ← war.' },
      { s: 'Frau Hassan, wo ___ Sie gestern?', o: ['waren', 'war', 'wart'], a: 0, w: 'Sie (رسمي) ← waren.' },
      { s: 'Mein Bruder ___ nicht zu Hause.', o: ['war', 'waren', 'warst'], a: 0, w: 'mein Bruder = er ← war.' },
      { s: 'Wie ___ der Film?', o: ['war', 'waren', 'wart'], a: 0, w: 'der Film = er ← war.' },
      { s: 'Die Prüfung ___ schwer.', o: ['war', 'waren', 'warst'], a: 0, w: 'die Prüfung = sie (مفرد) ← war.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'hatte, hattest, hatten …', ar: 'اكتب صيغة hatte الصحيحة', niveau: 'A1', items: [
      { s: 'Ich ___ keine Zeit. (haben)', a: ['hatte'], w: 'ich ← hatte.' },
      { s: 'Wann ___ du Geburtstag? (haben)', a: ['hattest'], w: 'du ← hattest.' },
      { s: 'Wir ___ einen Hund. (haben)', a: ['hatten'], w: 'wir ← hatten.' },
      { s: 'Er ___ Fieber. (haben)', a: ['hatte'], w: 'er ← hatte.' },
      { s: 'Ihr ___ Glück! (haben)', a: ['hattet'], w: 'ihr ← hattet.' },
      { s: 'Die Kinder ___ viel Spaß. (haben)', a: ['hatten'], w: 'die Kinder = sie (جمع) ← hatten.' },
      { s: 'Sie ___ Kopfschmerzen. (haben, Singular)', a: ['hatte'], w: 'sie (هي) ← hatte.' },
      { s: 'Gestern ___ ich frei. (haben)', a: ['hatte'], w: 'ich ← hatte، والفعل في المكان الثاني.' },
      { s: 'Herr Ali, ___ Sie eine gute Reise? (haben)', a: ['hatten'], w: 'Sie (رسمي) ← hatten.' },
      { s: 'Leider ___ wir kein Geld. (haben)', a: ['hatten'], w: 'wir ← hatten.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'Präsens oder Präteritum?', ar: 'صنّف الفعل المظلّل', niveau: 'A1–A2',
      gruppen: ['Präsens', 'Präteritum'], items: [
      { s: 'Ich *bin* müde.', a: 0, w: 'bin = مضارع sein.' },
      { s: 'Ich *war* müde.', a: 1, w: 'war = ماضي sein.' },
      { s: 'Wir *hatten* Glück.', a: 1, w: 'hatten = ماضي haben.' },
      { s: '*Hast* du Zeit?', a: 0, w: 'hast = مضارع haben.' },
      { s: 'Er *wurde* Arzt.', a: 1, w: 'wurde = ماضي werden.' },
      { s: 'Es *gibt* ein Problem.', a: 0, w: 'gibt = مضارع.' },
      { s: 'Es *gab* ein Problem.', a: 1, w: 'gab = ماضي es gibt.' },
      { s: 'Ihr *wart* pünktlich.', a: 1, w: 'wart = ماضي sein مع ihr.' },
      { s: 'Ihr *seid* pünktlich.', a: 0, w: 'seid = مضارع sein مع ihr.' },
      { s: 'Sie *hatte* Angst.', a: 1, w: 'hatte = ماضي haben.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'war oder hatte?', ar: 'sein أم haben؟', niveau: 'A1', items: [
      { s: 'Ich ___ Durst.', o: ['hatte', 'war', 'hattet'], a: 0, w: 'Durst haben ← hatte.' },
      { s: 'Ich ___ müde.', o: ['war', 'hatte', 'wart'], a: 0, w: 'müde sein ← war.' },
      { s: 'Wir ___ im Kino.', o: ['waren', 'hatten', 'wart'], a: 0, w: 'im Kino sein ← waren.' },
      { s: 'Er ___ einen Unfall.', o: ['hatte', 'war', 'hattest'], a: 0, w: 'einen Unfall haben ← hatte.' },
      { s: 'Ihr ___ krank.', o: ['wart', 'hattet', 'waren'], a: 0, w: 'krank sein، و ihr ← wart.' },
      { s: 'Sie ___ keine Lust. (Singular)', o: ['hatte', 'war', 'hatten'], a: 0, w: 'Lust haben ← hatte.' },
      { s: 'Das Essen ___ lecker.', o: ['war', 'hatte', 'waren'], a: 0, w: 'lecker sein ← war.' },
      { s: 'Die Kinder ___ Angst.', o: ['hatten', 'waren', 'hattet'], a: 0, w: 'Angst haben، جمع ← hatten.' }
    ] },
    { id: 'u5', typ: 'mc', titel: 'es gab, wurde, Zeitangaben', ar: 'اختر الكلمة المناسبة', niveau: 'A2', items: [
      { s: 'Früher ___ es hier keine Schule.', o: ['gab', 'hatte', 'wurde'], a: 0, w: 'الماضي من es gibt ← es gab.' },
      { s: '___ es gestern Probleme?', o: ['Gab', 'Gibt', 'Hatte'], a: 0, w: 'gestern ← ماضٍ: Gab es …?' },
      { s: 'Mein Sohn ___ letztes Jahr zehn Jahre alt.', o: ['wurde', 'gab', 'hatte'], a: 0, w: 'بلغ عشر سنوات = أصبح ← wurde.' },
      { s: 'Ich war ___ zwei Jahren in Berlin.', o: ['vor', 'seit', 'in'], a: 0, w: 'حدث انتهى في الماضي ← vor.' },
      { s: '___ Woche hatte ich Urlaub.', o: ['Letzte', 'Letzten', 'Letztes'], a: 0, w: 'die Woche مؤنث ← letzte.' },
      { s: '___ Jahr waren wir in der Türkei.', o: ['Letztes', 'Letzte', 'Letzten'], a: 0, w: 'das Jahr محايد ← letztes.' },
      { s: 'Wo warst du ___?', o: ['gestern', 'morgen', 'nächste Woche'], a: 0, w: 'warst ← ماضٍ، إذن gestern.' },
      { s: '___ Kind hatte ich Angst vor Hunden.', o: ['Als', 'Wenn', 'Wann'], a: 0, w: 'als Kind = عندما كنت طفلًا.' }
    ] },
    { id: 'u6', typ: 'satzbau', titel: 'Sätze bauen', ar: 'رتّب الكلمات لتكوّن جملة صحيحة', niveau: 'A1–A2', items: [
      { w: ['Gestern', 'war', 'ich', 'beim', 'Arzt'], p: '.', alt: ['Ich war gestern beim Arzt'], ar: 'أمس كنت عند الطبيب.', g: 'الفعل war في المكان الثاني دائمًا.' },
      { w: ['Hattest', 'du', 'letzte', 'Woche', 'Urlaub'], p: '?', alt: [], ar: 'هل كانت عندك إجازة الأسبوع الماضي؟', g: 'سؤال بنعم أو لا: الفعل في البداية.' },
      { w: ['Wir', 'waren', 'vor', 'drei', 'Jahren', 'in', 'Kairo'], p: '.', alt: ['Vor drei Jahren waren wir in Kairo'], ar: 'قبل ثلاث سنوات كنّا في القاهرة.', g: 'vor + Dativ ← vor drei Jahren.' },
      { w: ['Früher', 'gab', 'es', 'hier', 'einen', 'Markt'], p: '.', alt: ['Hier gab es früher einen Markt', 'Es gab hier früher einen Markt', 'Es gab früher hier einen Markt'], ar: 'في الماضي كان هنا سوق.', g: 'es gab + Akkusativ ← einen Markt.' },
      { w: ['Wo', 'wart', 'ihr', 'am', 'Wochenende'], p: '?', alt: [], ar: 'أين كنتم في عطلة نهاية الأسبوع؟', g: 'أداة الاستفهام ثم الفعل، و ihr ← wart.' },
      { w: ['Leider', 'hatten', 'wir', 'keine', 'Zeit'], p: '.', alt: ['Wir hatten leider keine Zeit'], ar: 'للأسف لم يكن عندنا وقت.', g: 'leider في البداية ← الفعل بعدها مباشرة.' }
    ] },
    { id: 'u7', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A1–A2', items: [
      { s: 'Ich warst gestern krank.', f: 1, k: 'war', w: 'ich ← war.' },
      { s: 'Wir hatte keine Zeit.', f: 1, k: 'hatten', w: 'wir ← hatten.' },
      { s: 'Du war nicht da.', f: 1, k: 'warst', w: 'du ← warst.' },
      { s: 'Ihr waren sehr nett.', f: 1, k: 'wart', w: 'ihr ← wart.' },
      { s: 'Er hattet Fieber.', f: 1, k: 'hatte', w: 'er ← hatte.' },
      { s: 'Früher gibt es hier einen Park.', f: 1, k: 'gab', w: 'früher ← ماضٍ: gab.' },
      { s: 'Ich war seit zwei Jahren in Berlin.', f: 2, k: 'vor', w: 'حدث انتهى ← vor zwei Jahren.' },
      { s: 'Letzten Woche hatte ich Urlaub.', f: 0, k: 'Letzte', w: 'die Woche مؤنث ← Letzte.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Präsens → Präteritum', ar: 'حوّل الجملة إلى الماضي', niveau: 'A1–A2', items: [
      { s: 'Ich bin müde. → Gestern ___ ich müde.', o: ['war', 'bin', 'warst'], a: 0, w: 'bin ← war.' },
      { s: 'Hast du Zeit? → ___ du gestern Zeit?', o: ['Hattest', 'Hattet', 'Hast'], a: 0, w: 'hast ← hattest.' },
      { s: 'Wir sind zu Hause. → Wir ___ zu Hause.', o: ['waren', 'wart', 'sind'], a: 0, w: 'sind ← waren.' },
      { s: 'Es gibt Kuchen. → Es ___ Kuchen.', o: ['gab', 'gibt', 'war'], a: 0, w: 'gibt ← gab.' },
      { s: 'Sie hat Glück. → Sie ___ Glück.', o: ['hatte', 'hatten', 'hat'], a: 0, w: 'hat ← hatte.' },
      { s: 'Ihr habt recht. → Ihr ___ recht.', o: ['hattet', 'hatten', 'habt'], a: 0, w: 'habt ← hattet.' },
      { s: 'Er wird Lehrer. → Er ___ Lehrer.', o: ['wurde', 'wird', 'würde'], a: 0, w: 'wird ← wurde.' },
      { s: 'Seid ihr da? → ___ ihr da?', o: ['Wart', 'Waren', 'Seid'], a: 0, w: 'seid ← wart.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Mein Wochenende', ar: 'عطلة نهاية الأسبوع', niveau: 'A1', stimme: 'w',
      saetze: [
        'Am Samstag **war** ich mit meiner Familie am Meer.',
        'Das Wetter **war** wunderbar, und wir **hatten** viel Spaß.',
        'Meine Kinder **waren** den ganzen Tag im Wasser.',
        'Am Abend **hatten** alle großen Hunger.',
        'Wir **waren** in einem kleinen Fischrestaurant.',
        'Das Essen **war** sehr lecker, aber auch teuer.',
        'Am Sonntag **hatte** ich leider Kopfschmerzen.',
        'Ich **war** den ganzen Tag zu Hause und **hatte** keine Lust auf Besuch.'
      ],
      fragen: [
        { s: 'Wo war die Sprecherin am Samstag?', o: ['am Meer', 'im Kino', 'zu Hause'], a: 0, w: 'Am Samstag war ich mit meiner Familie am Meer.' },
        { s: 'Wie war das Essen?', o: ['lecker, aber teuer', 'billig und gut', 'nicht so gut'], a: 0, w: 'Das Essen war sehr lecker, aber auch teuer.' },
        { s: 'Welche Form hast du gehört? „Am Abend ___ alle großen Hunger.“', o: ['hatten', 'waren', 'hatte'], a: 0, w: 'Hunger haben، و alle جمع ← hatten.' },
        { s: 'Was hatte sie am Sonntag?', o: ['Kopfschmerzen', 'Besuch', 'Fieber'], a: 0, w: 'Am Sonntag hatte ich leider Kopfschmerzen.' }
      ] },
    { id: 'h2', titel: 'Früher und heute', ar: 'الماضي والحاضر', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        'Als Kind **war** ich oft bei meinen Großeltern in einem Dorf am Nil.',
        'Damals **gab** es dort keinen Supermarkt und kein Internet.',
        'Meine Großeltern **hatten** Kühe, Hühner und einen großen Garten.',
        'Das Leben **war** einfach, aber wir **waren** glücklich.',
        'Mein Opa **hatte** immer Zeit für mich und erzählte mir Geschichten.',
        'Später **wurde** das Dorf größer, und es **gab** eine neue Straße.',
        'Heute wohne ich in Deutschland und habe wenig Zeit.',
        'Aber ich denke oft an diese schöne Zeit.'
      ],
      fragen: [
        { s: 'Wo haben die Großeltern gewohnt?', o: ['in einem Dorf am Nil', 'in Kairo', 'in Deutschland'], a: 0, w: 'Als Kind war ich oft bei meinen Großeltern in einem Dorf am Nil.' },
        { s: 'Was gab es damals im Dorf nicht?', o: ['einen Supermarkt', 'einen Garten', 'Tiere'], a: 0, w: 'Damals gab es dort keinen Supermarkt und kein Internet.' },
        { s: 'Welche Form hast du gehört? „Später ___ das Dorf größer.“', o: ['wurde', 'war', 'hatte'], a: 0, w: 'أصبح أكبر ← wurde.' },
        { s: 'Wie war das Leben damals?', o: ['einfach, aber glücklich', 'stressig', 'langweilig'], a: 0, w: 'Das Leben war einfach, aber wir waren glücklich.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich ___ gestern im Kino.', o: ['war', 'hatte', 'warst'], a: 0, w: 'im Kino sein، و ich ← war.' },
    { typ: 'mc', s: '___ du Zeit?', o: ['Hattest', 'Warst', 'Hatte'], a: 0, w: 'Zeit haben، و du ← hattest.' },
    { typ: 'mc', s: 'Wir ___ keinen Hunger.', o: ['hatten', 'waren', 'hattet'], a: 0, w: 'Hunger haben، و wir ← hatten.' },
    { typ: 'mc', s: 'Wo ___ ihr letzte Woche?', o: ['wart', 'waren', 'hattet'], a: 0, w: 'ihr ← wart.' },
    { typ: 'mc', s: 'Meine Eltern ___ ein Auto.', o: ['hatten', 'waren', 'hattet'], a: 0, w: 'ein Auto haben، جمع ← hatten.' },
    { typ: 'mc', s: 'Das Konzert ___ toll.', o: ['war', 'hatte', 'waren'], a: 0, w: 'toll sein ← war.' },
    { typ: 'mc', s: 'Früher ___ es hier viele Bäume.', o: ['gab', 'hatte', 'war'], a: 0, w: 'الماضي من es gibt ← gab.' },
    { typ: 'mc', s: 'Sie ___ 2020 Mutter.', o: ['wurde', 'gab', 'hatte'], a: 0, w: 'أصبحت أمًّا ← wurde.' },
    { typ: 'mc', s: 'Ich war ___ einem Monat in Assuan.', o: ['vor', 'seit', 'nach'], a: 0, w: 'حدث انتهى ← vor.' },
    { typ: 'mc', s: '___ Jahr hatten wir Urlaub in Hurghada.', o: ['Letztes', 'Letzte', 'Letzten'], a: 0, w: 'das Jahr محايد ← letztes.' },
    { typ: 'mc', s: 'Herr Ali, ___ Sie gestern im Büro?', o: ['waren', 'wart', 'war'], a: 0, w: 'Sie (رسمي) ← waren.' },
    { typ: 'mc', s: 'Ihr ___ recht.', o: ['hattet', 'hattest', 'hatten'], a: 0, w: 'ihr ← hattet.' },
    { typ: 'luecke', s: 'Ich ___ müde. (sein)', a: ['war'], w: 'ich ← war.' },
    { typ: 'luecke', s: 'Du ___ Glück. (haben)', a: ['hattest'], w: 'du ← hattest.' },
    { typ: 'luecke', s: 'Wir ___ in Berlin. (sein)', a: ['waren'], w: 'wir ← waren.' },
    { typ: 'luecke', s: 'Er ___ Fieber. (haben)', a: ['hatte'], w: 'er ← hatte.' },
    { typ: 'luecke', s: 'Ihr ___ pünktlich. (sein)', a: ['wart'], w: 'ihr ← wart.' },
    { typ: 'luecke', s: 'Sie ___ einen Garten. (haben, Plural)', a: ['hatten'], w: 'sie (جمع) ← hatten.' },
    { typ: 'luecke', s: 'Früher ___ es hier einen Kiosk. (es gibt)', a: ['gab'], w: 'gibt ← gab.' },
    { typ: 'luecke', s: 'Wo ___ du gestern? (sein)', a: ['warst'], w: 'du ← warst.' }
  ]
};
