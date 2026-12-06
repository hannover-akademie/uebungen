/* Grammatiktrainer – Modul sein, haben und besondere Verben (A1–B1, Einheit 3)
   sein, haben, werden, wissen; Gebrauch; feste Ausdrücke; wissen oder kennen */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['sein-haben'] = {
  id: 'sein-haben', titel: 'sein, haben, werden, wissen', ar: 'أهم الأفعال الأساسية', niveau: 'A1–B1',
  intro: 'أهم الأفعال في الألمانية غير منتظمة في التصريف، ويجب حفظها: sein بمعنى «يكون»، و haben بمعنى «يملك»، و werden بمعنى «يصبح»، و wissen بمعنى «يعرف معلومة». ستتعلّم هنا تصريفها واستخدامها، والتعبيرات الثابتة معها، والفرق بين wissen و kennen.',
  tabVerben: ['💬', 'التعبيرات'],
  tabPraep: ['🤔', 'wissen / kennen'],
  verbenTitel: 'Ausdrücke mit sein, haben und werden',
  verbenAr: 'تعبيرات ثابتة',
  verbenText: 'كل تعبير مع معناه وصيغة الـ Perfekt ومثال.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن تعبير',
  praepTitel: 'wissen oder kennen?',
  praepAr: 'الفرق بين wissen و kennen',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. الأفعال الأربعة بخط عريض. ثم أجب عن الأسئلة. يمكنك إخفاء النص لتتدرّب على الفهم بالسمع فقط.',

  erklaerung: [
    { titel: 'sein und haben: wofür?', ar: 'متى نستخدم sein ومتى haben؟', svg: 'sein-haben',
      text: 'نستخدم sein مع الاسم والأصل والمهنة والصفات والمكان. ونستخدم haben مع الملكية والعائلة والوقت، ومع بعض المشاعر والأمراض. وفي العربية لا نقول «أكون» غالبًا، أما في الألمانية فالفعل ضروري في كل جملة.',
      bsp: [['Ich **bin** Lehrerin. Ich **bin** aus Ägypten.', 'أنا معلّمة. أنا من مصر.'],
            ['Wir **haben** eine Tochter.', 'عندنا ابنة.'],
            ['**Hast** du Hunger? – Nein, ich **bin** satt.', 'هل أنت جائع؟ – لا، أنا شبعان.']] },
    { titel: 'sein: Konjugation', ar: 'تصريف sein', svg: '',
      text: 'الفعل sein غير منتظم تمامًا، فكل صيغه مختلفة. احفظها جيدًا، لأنها في كل مكان. والجدول الكامل في قسم «الجداول».',
      bsp: [['Ich **bin** müde. **Bist** du auch müde?', 'أنا متعب. هل أنت متعب أيضًا؟'],
            ['Er **ist** Arzt. Wir **sind** Kollegen.', 'هو طبيب. نحن زملاء.'],
            ['**Seid** ihr fertig? – Ja, wir **sind** fertig.', 'هل انتهيتم؟ – نعم، انتهينا.']] },
    { titel: 'haben: Konjugation', ar: 'تصريف haben', svg: '',
      text: 'الفعل haben شبه منتظم: مع du و er يسقط حرف b، فنقول hast و hat. أما بقية الصيغ فمنتظمة.',
      bsp: [['Ich **habe** einen Bruder.', 'عندي أخ.'],
            ['**Hast** du Zeit? – Ja, ich **habe** Zeit.', 'هل عندك وقت؟ – نعم، عندي وقت.'],
            ['Sie **hat** Kopfschmerzen.', 'عندها صداع.']] },
    { titel: 'Nomen ohne Artikel', ar: 'اسم بدون أداة', svg: '',
      text: 'مع sein والمهنة أو الجنسية لا نستخدم أداة. ومع haben وكلمات مثل Hunger لا نستخدم أداة أيضًا. وبعد haben يأتي الـ Akkusativ.',
      bsp: [['Er ist **Ingenieur**. (nicht: ein Ingenieur)', 'هو مهندس.'],
            ['Ich bin **Ägypterin**.', 'أنا مصرية.'],
            ['Ich habe [m:einen] Sohn und [f:eine] Tochter.', 'عندي ابن وابنة.']] },
    { titel: 'werden', ar: 'يصبح (A1–A2)', svg: '',
      text: 'الفعل werden معناه «يصبح». وصيغه مع du و er غير منتظمة: wirst و wird. ونستخدمه أيضًا للمستقبل وللمبني للمجهول في المستوى B1.',
      bsp: [['Mein Sohn **wird** morgen zehn Jahre alt.', 'ابني يبلغ العاشرة غدًا.'],
            ['Was **wirst** du? – Ich **werde** Mechaniker.', 'ماذا ستصبح؟ – سأصبح ميكانيكيًا.'],
            ['Es **wird** kalt.', 'الجو يصبح باردًا.']] },
    { titel: 'wissen', ar: 'يعرف معلومة', svg: '',
      text: 'الفعل wissen غير منتظم في المفرد: ich weiß، du weißt، er weiß. لاحظ أن ich و er بدون نهاية. وبعده يأتي غالبًا جملة فرعية أو كلمة مثل das و es.',
      bsp: [['Ich **weiß** es nicht.', 'لا أعرف.'],
            ['**Weißt** du, wo der Bahnhof ist?', 'هل تعرف أين المحطة؟'],
            ['Er **weiß** viel über Ägypten.', 'يعرف الكثير عن مصر.']] },
    { titel: 'wissen oder kennen?', ar: 'الفرق (A1–A2)', svg: '',
      text: 'نستخدم kennen مع الأشخاص والأماكن والأشياء، أي مع اسم. ونستخدم wissen مع المعلومات والحقائق، غالبًا مع جملة فرعية أو مع das و es. والأمثلة الكاملة في قسم «wissen / kennen».',
      bsp: [['Ich **kenne** Herrn Müller.', 'أعرف السيد مولر.'],
            ['Ich **weiß**, wo er wohnt.', 'أعرف أين يسكن.'],
            ['**Kennst** du Luxor? – Ja, aber ich **weiß** nicht mehr, wie das Hotel heißt.', 'هل تعرف الأقصر؟ – نعم، لكنني لم أعد أعرف اسم الفندق.']] },
    { titel: 'Präteritum und Perfekt', ar: 'في الماضي (A2)', svg: '',
      text: 'مع sein و haben نستخدم في الماضي غالبًا الـ Präteritum، أي war و hatte. وكذلك مع الفعلين الآخرين، كما في الجدول الثاني. والتفاصيل في الدرس 23.',
      bsp: [['Gestern **war** ich krank und **hatte** Fieber.', 'أمس كنت مريضًا وكانت عندي حمّى.'],
            ['Er **wurde** Arzt.', 'أصبح طبيبًا.'],
            ['Das **wusste** ich nicht.', 'لم أكن أعرف ذلك.']] }
  ],

  tabellen: [
    { titel: 'sein, haben, werden, wissen im Präsens', ar: 'التصريف في المضارع',
      kopf: ['Person', 'sein', 'haben', 'werden', 'wissen'],
      zeilen: [['ich', '**bin**', 'habe', 'werde', '**weiß**'], ['du', '**bist**', '**hast**', '**wirst**', '**weißt**'], ['er / sie / es', '**ist**', '**hat**', '**wird**', '**weiß**'],
               ['wir', '**sind**', 'haben', 'werden', 'wissen'], ['ihr', '**seid**', 'habt', 'werdet', 'wisst'], ['sie / Sie', '**sind**', 'haben', 'werden', 'wissen']],
      hinweis: 'الصيغ بالخط العريض غير منتظمة.' },
    { titel: 'Präteritum und Perfekt', ar: 'الماضي',
      kopf: ['Infinitiv', 'Präteritum (ich / er)', 'Perfekt'],
      zeilen: [['sein', 'war', 'ist gewesen'], ['haben', 'hatte', 'hat gehabt'], ['werden', 'wurde', 'ist geworden'], ['wissen', 'wusste', 'hat gewusst'], ['kennen', 'kannte', 'hat gekannt']] },
    { titel: 'sein oder haben?', ar: 'مقارنة مهمة',
      kopf: ['mit sein', 'mit haben', 'بالعربية'],
      zeilen: [['Ich bin hungrig.', 'Ich habe Hunger.', 'أنا جائع.'], ['Ich bin durstig.', 'Ich habe Durst.', 'أنا عطشان.'], ['Ich bin krank.', 'Ich habe Fieber.', 'أنا مريض / عندي حمّى.'],
               ['Ich bin 30 Jahre alt.', '– (nicht: Ich habe 30 Jahre)', 'عمري 30 سنة.'], ['Mir ist kalt.', '– (nicht: Ich habe kalt)', 'أشعر بالبرد.'], ['Ich bin verheiratet.', 'Ich habe eine Frau.', 'أنا متزوّج.']],
      hinweis: 'انتبه: العمر مع sein، والبرد والحرّ مع mir ist. هذه أخطاء شائعة عند المتعلّمين العرب.' },
    { titel: 'werden: Bedeutungen', ar: 'معاني werden',
      kopf: ['Gebrauch', 'Beispiel', 'Niveau'],
      zeilen: [['werden + Nomen / Adjektiv = يصبح', 'Sie wird Ärztin. Es wird dunkel.', 'A1'], ['werden + Alter', 'Ich werde morgen 25.', 'A1'],
               ['Futur: werden + Infinitiv', 'Ich werde dich anrufen.', 'A2'], ['Passiv: werden + Partizip II', 'Das Haus wird gebaut.', 'B1'], ['Vermutung', 'Er wird wohl krank sein.', 'B1'], ['Konjunktiv II: würde', 'Ich würde gern kommen.', 'A2']] }
  ],

  // [Ausdruck, Arabisch, Perfekt, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['… Jahre alt sein', 'عمره …', 'ist … alt gewesen', 'Ich **bin** 32 Jahre alt.', 'عمري 32 سنة.'],
      ['verheiratet / ledig sein', 'متزوّج / أعزب', 'ist verheiratet gewesen', '**Bist** du verheiratet?', 'هل أنت متزوّج؟'],
      ['müde / krank sein', 'متعب / مريض', 'ist müde gewesen', 'Heute **bin** ich sehr müde.', 'اليوم أنا متعب جدًا.'],
      ['zu Hause sein', 'في البيت', 'ist zu Hause gewesen', 'Mama **ist** nicht zu Hause.', 'ماما ليست في البيت.'],
      ['Hunger / Durst haben', 'جائع / عطشان', 'hat Hunger gehabt', '**Hast** du Durst?', 'هل أنت عطشان؟'],
      ['Zeit haben', 'عنده وقت', 'hat Zeit gehabt', 'Am Montag **habe** ich keine Zeit.', 'يوم الاثنين ليس عندي وقت.'],
      ['Kinder haben', 'عنده أطفال', 'hat Kinder gehabt', 'Wir **haben** drei Kinder.', 'عندنا ثلاثة أطفال.'],
      ['Geburtstag haben', 'عيد ميلاده', 'hat Geburtstag gehabt', 'Wann **hast** du Geburtstag?', 'متى عيد ميلادك؟'],
      ['Kopfschmerzen haben', 'عنده صداع', 'hat Kopfschmerzen gehabt', 'Er **hat** Kopfschmerzen.', 'عنده صداع.'],
      ['frei haben', 'في إجازة', 'hat frei gehabt', 'Am Freitag **haben** wir frei.', 'يوم الجمعة نحن في إجازة.'],
      ['… werden', 'يصبح', 'ist geworden', 'Meine Tochter **wird** Lehrerin.', 'ابنتي ستصبح معلّمة.'],
      ['etwas wissen', 'يعرف', 'hat gewusst', 'Ich **weiß** die Antwort.', 'أعرف الإجابة.']
    ],
    a2: [
      ['recht haben', 'على حقّ', 'hat recht gehabt', 'Du **hast** recht.', 'أنت على حقّ.'],
      ['Glück / Pech haben', 'محظوظ / سيّئ الحظ', 'hat Glück gehabt', 'Wir **haben** Glück mit dem Wetter.', 'نحن محظوظون بالطقس.'],
      ['Angst haben', 'يخاف', 'hat Angst gehabt', 'Das Kind **hat** Angst vor dem Hund.', 'الطفل يخاف من الكلب.'],
      ['Lust haben', 'عنده رغبة', 'hat Lust gehabt', '**Hast** du Lust auf Kino?', 'هل عندك رغبة في السينما؟'],
      ['fertig sein', 'انتهى', 'ist fertig gewesen', 'Das Essen **ist** fertig!', 'الطعام جاهز!'],
      ['dran sein', 'جاء دوره', 'ist dran gewesen', 'Wer **ist** jetzt dran?', 'دور مَن الآن؟'],
      ['schuld sein', 'مذنب', 'ist schuld gewesen', 'Ich **bin** nicht schuld!', 'أنا لست المذنب!'],
      ['wütend werden', 'يغضب', 'ist wütend geworden', 'Mein Vater **wird** schnell wütend.', 'أبي يغضب بسرعة.'],
      ['krank werden', 'يمرض', 'ist krank geworden', 'Im Winter **werde** ich oft krank.', 'في الشتاء أمرض كثيرًا.'],
      ['Bescheid wissen', 'على علم', 'hat Bescheid gewusst', '**Weißt** du Bescheid?', 'هل أنت على علم؟'],
      ['es eilig haben', 'مستعجل', 'hat es eilig gehabt', 'Entschuldigung, ich **habe** es eilig.', 'عفوًا، أنا مستعجل.'],
      ['Besuch haben', 'عنده ضيوف', 'hat Besuch gehabt', 'Heute **haben** wir Besuch.', 'اليوم عندنا ضيوف.']
    ],
    b1: [
      ['der Meinung sein', 'يرى أن', 'ist der Meinung gewesen', 'Ich **bin** der Meinung, dass das falsch ist.', 'أرى أن هذا خطأ.'],
      ['einverstanden sein', 'موافق', 'ist einverstanden gewesen', '**Sind** Sie damit einverstanden?', 'هل حضرتك موافق على ذلك؟'],
      ['in der Lage sein', 'قادر على', 'ist in der Lage gewesen', 'Er **ist** nicht in der Lage zu arbeiten.', 'هو غير قادر على العمل.'],
      ['Erfahrung haben', 'عنده خبرة', 'hat Erfahrung gehabt', 'Sie **hat** viel Erfahrung im Verkauf.', 'عندها خبرة كبيرة في المبيعات.'],
      ['zur Verfügung haben', 'متاح له', 'hat zur Verfügung gehabt', 'Wir **haben** nur wenig Zeit zur Verfügung.', 'لا يتاح لنا إلا وقت قليل.'],
      ['wichtig sein', 'مهم بالنسبة لـ', 'ist wichtig gewesen', 'Pünktlichkeit **ist** mir sehr wichtig.', 'الالتزام بالمواعيد مهم جدًا بالنسبة لي.'],
      ['klar werden', 'يتّضح', 'ist klar geworden', 'Jetzt **wird** mir alles klar.', 'الآن يتّضح لي كل شيء.'],
      ['Wirklichkeit werden', 'يتحقّق', 'ist Wirklichkeit geworden', 'Mein Traum **ist** Wirklichkeit geworden.', 'تحقّق حلمي.'],
      ['zu tun haben mit', 'له علاقة بـ', 'hat zu tun gehabt', 'Das **hat** nichts mit dir zu tun.', 'هذا لا علاقة له بك.'],
      ['Bedenken haben', 'عنده تحفّظات', 'hat Bedenken gehabt', 'Ich **habe** Bedenken bei diesem Vertrag.', 'عندي تحفّظات على هذا العقد.'],
      ['Bescheid wissen über', 'يعرف جيدًا', 'hat Bescheid gewusst', 'Sie **weiß** gut über Steuern Bescheid.', 'هي تعرف موضوع الضرائب جيدًا.'],
      ['an der Reihe sein', 'جاء دوره', 'ist an der Reihe gewesen', 'Sie **sind** jetzt an der Reihe.', 'جاء دورك الآن. (رسمي)']
    ]
  },

  // [Fall, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['kennen + Person', 'يعرف شخصًا', 'Ich **kenne** deine Schwester.', 'أعرف أختك.', '', ''],
    ['kennen + Ort', 'يعرف مكانًا', '**Kennst** du Alexandria?', 'هل تعرف الإسكندرية؟', '', 'أي: هل زرتها؟'],
    ['kennen + Sache', 'يعرف شيئًا', 'Ich **kenne** das Buch.', 'أعرف هذا الكتاب.', '', ''],
    ['wissen + Nebensatz', 'يعرف معلومة', 'Ich **weiß**, dass er krank ist.', 'أعرف أنه مريض.', '', 'مع أدوات الربط وكلمات السؤال.'],
    ['wissen + W-Frage', 'يعرف الإجابة', '**Weißt** du, wann der Kurs beginnt?', 'هل تعرف متى تبدأ الدورة؟', '', ''],
    ['wissen + es / das / alles / nichts', 'يعرف ذلك', 'Das **weiß** ich nicht.', 'لا أعرف ذلك.', '', ''],
    ['wissen + bestimmte Nomen', 'يعرف (إجابة، طريق، رقم)', 'Ich **weiß** die Antwort / den Weg / die Nummer.', 'أعرف الإجابة / الطريق / الرقم.', '', 'مع أسماء تعني معلومة.'],
    ['kennen + Name', 'يعرف الاسم', 'Ich **kenne** seinen Namen nicht.', 'لا أعرف اسمه.', '', 'وأيضًا: Ich weiß seinen Namen nicht. والصيغتان صحيحتان.'],
    ['sich auskennen (B1)', 'يعرف المكان جيدًا', 'Ich **kenne** mich in Hannover gut **aus**.', 'أعرف هانوفر جيدًا.', '', ''],
    ['kennenlernen', 'يتعرّف على', 'Ich möchte deine Eltern **kennenlernen**.', 'أريد أن أتعرّف على والديك.', '', 'للمرة الأولى.']
  ],
  praepHinweis: 'قاعدة سهلة: إذا جاء بعد الفعل اسم شخص أو مكان فاستخدم kennen. وإذا جاءت جملة، مثل «أين» أو «متى» أو «أنّ»، فاستخدم wissen.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Formen von sein', ar: 'اختر صيغة sein', niveau: 'A1', items: [
      { s: 'Ich ___ Mariam.', o: ['bin', 'ist', 'bist'], a: 0, w: 'ich ← bin.' },
      { s: '___ du aus Syrien?', o: ['Bist', 'Ist', 'Seid'], a: 0, w: 'du ← bist.' },
      { s: 'Er ___ Taxifahrer.', o: ['ist', 'bin', 'sind'], a: 0, w: 'er ← ist.' },
      { s: 'Wir ___ Nachbarn.', o: ['sind', 'seid', 'ist'], a: 0, w: 'wir ← sind.' },
      { s: '___ ihr müde?', o: ['Seid', 'Sind', 'Bist'], a: 0, w: 'ihr ← seid.' },
      { s: 'Die Kinder ___ in der Schule.', o: ['sind', 'ist', 'seid'], a: 0, w: 'جمع ← sind.' },
      { s: 'Wie alt ___ Sie?', o: ['sind', 'ist', 'seid'], a: 0, w: 'Sie ← sind.' },
      { s: 'Das Essen ___ lecker.', o: ['ist', 'sind', 'bin'], a: 0, w: 'das Essen = es ← ist.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Formen von haben', ar: 'اكتب صيغة haben', niveau: 'A1', items: [
      { s: 'Ich ___ zwei Brüder.', a: ['habe'], w: 'ich ← habe.' },
      { s: '___ du ein Auto?', a: ['hast'], w: 'du ← hast.' },
      { s: 'Sie ___ Fieber. (Singular)', a: ['hat'], w: 'sie ← hat.' },
      { s: 'Wir ___ heute keine Zeit.', a: ['haben'], w: 'wir ← haben.' },
      { s: '___ ihr Hunger?', a: ['habt'], w: 'ihr ← habt.' },
      { s: 'Meine Eltern ___ einen Garten.', a: ['haben'], w: 'جمع ← haben.' },
      { s: 'Herr Ali, ___ Sie einen Termin?', a: ['haben'], w: 'Sie ← haben.' },
      { s: 'Das Hotel ___ einen Pool.', a: ['hat'], w: 'das Hotel = es ← hat.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'sein oder haben?', ar: 'صنّف حسب الفعل المناسب', niveau: 'A1',
      gruppen: ['sein', 'haben'], items: [
      { s: 'Ich ___ *Hunger*.', a: 1, w: 'Hunger haben.' },
      { s: 'Ich ___ *müde*.', a: 0, w: 'müde sein.' },
      { s: 'Ich ___ *Lehrer*.', a: 0, w: 'Beruf ← sein.' },
      { s: 'Ich ___ *ein Fahrrad*.', a: 1, w: 'Besitz ← haben.' },
      { s: 'Ich ___ *25 Jahre alt*.', a: 0, w: 'Alter ← sein.' },
      { s: 'Ich ___ *Zeit*.', a: 1, w: 'Zeit haben.' },
      { s: 'Ich ___ *aus Tunesien*.', a: 0, w: 'Herkunft ← sein.' },
      { s: 'Ich ___ *Kopfschmerzen*.', a: 1, w: 'Schmerzen haben.' },
      { s: 'Ich ___ *verheiratet*.', a: 0, w: 'verheiratet sein.' },
      { s: 'Ich ___ *Glück*.', a: 1, w: 'Glück haben.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'werden', ar: 'اختر صيغة werden', niveau: 'A1–A2', items: [
      { s: 'Ich ___ morgen 30.', o: ['werde', 'wird', 'wirst'], a: 0, w: 'ich ← werde.' },
      { s: 'Was ___ du später?', o: ['wirst', 'wird', 'werdest'], a: 0, w: 'du ← wirst.' },
      { s: 'Es ___ dunkel.', o: ['wird', 'werdet', 'wirst'], a: 0, w: 'es ← wird.' },
      { s: 'Wir ___ bald Eltern.', o: ['werden', 'werdet', 'wird'], a: 0, w: 'wir ← werden.' },
      { s: '___ ihr nervös?', o: ['Werdet', 'Werden', 'Wird'], a: 0, w: 'ihr ← werdet.' },
      { s: 'Mein Bruder ___ Polizist.', o: ['wird', 'werde', 'wirst'], a: 0, w: 'er ← wird.' },
      { s: 'Die Tage ___ im Sommer länger.', o: ['werden', 'wird', 'werdet'], a: 0, w: 'جمع ← werden.' },
      { s: 'Sie ___ schnell rot. (Singular)', o: ['wird', 'werden', 'wirst'], a: 0, w: 'sie ← wird.' }
    ] },
    { id: 'u5', typ: 'mc', titel: 'wissen oder kennen?', ar: 'اختر الفعل المناسب', niveau: 'A1–A2', items: [
      { s: 'Ich ___ deinen Bruder.', o: ['kenne', 'weiß', 'wisse'], a: 0, w: 'شخص ← kennen.' },
      { s: '___ du, wo die Post ist?', o: ['Weißt', 'Kennst', 'Wisst'], a: 0, w: 'جملة فرعية ← wissen.' },
      { s: 'Wir ___ Hamburg gut.', o: ['kennen', 'wissen', 'weiß'], a: 0, w: 'مكان ← kennen.' },
      { s: 'Das ___ ich nicht.', o: ['weiß', 'kenne', 'wisse'], a: 0, w: 'das ← wissen.' },
      { s: '___ Sie Frau Hassan?', o: ['Kennen', 'Wissen', 'Weiß'], a: 0, w: 'شخص ← kennen.' },
      { s: 'Er ___, wann der Zug kommt.', o: ['weiß', 'kennt', 'wisst'], a: 0, w: 'wann ← wissen.' },
      { s: '___ ihr das Restaurant am Nil?', o: ['Kennt', 'Wisst', 'Wissen'], a: 0, w: 'مكان ← kennen.' },
      { s: 'Ich ___ nicht, ob sie kommt.', o: ['weiß', 'kenne', 'wissen'], a: 0, w: 'ob ← wissen.' }
    ] },
    { id: 'u6', typ: 'satzbau', titel: 'Sätze bauen', ar: 'رتّب الكلمات لتكوّن جملة صحيحة', niveau: 'A1–A2', items: [
      { w: ['Ich', 'bin', '28', 'Jahre', 'alt'], p: '.', alt: [], ar: 'عمري 28 سنة.', g: 'العمر مع sein.' },
      { w: ['Hast', 'du', 'heute', 'Zeit'], p: '?', alt: [], ar: 'هل عندك وقت اليوم؟', g: 'سؤال: الفعل أولًا.' },
      { w: ['Mein', 'Sohn', 'wird', 'Arzt'], p: '.', alt: [], ar: 'ابني سيصبح طبيبًا.', g: 'werden + مهنة بدون أداة.' },
      { w: ['Weißt', 'du', 'die', 'Antwort'], p: '?', alt: [], ar: 'هل تعرف الإجابة؟', g: 'wissen + Antwort.' },
      { w: ['Wir', 'haben', 'zwei', 'Kinder'], p: '.', alt: [], ar: 'عندنا طفلان.', g: 'haben + Akkusativ.' },
      { w: ['Ich', 'weiß', 'nicht,', 'wo', 'er', 'wohnt'], p: '.', alt: [], ar: 'لا أعرف أين يسكن.', g: 'wissen + جملة فرعية، وقبل wo فاصلة.' }
    ] },
    { id: 'u7', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A1–A2', items: [
      { s: 'Ich habe 30 Jahre alt.', f: 1, k: 'bin', w: 'العمر مع sein.' },
      { s: 'Er ist Hunger.', f: 1, k: 'hat', w: 'Hunger haben.' },
      { s: 'Du bin sehr nett.', f: 1, k: 'bist', w: 'du ← bist.' },
      { s: 'Wir seid aus Kairo.', f: 1, k: 'sind', w: 'wir ← sind.' },
      { s: 'Ich weiße das nicht.', f: 1, k: 'weiß', w: 'ich ← weiß (بدون نهاية).' },
      { s: 'Ich weiß deine Schwester.', f: 1, k: 'kenne', w: 'شخص ← kennen.' },
      { s: 'Er werdet Lehrer.', f: 1, k: 'wird', w: 'er ← wird.' },
      { s: 'Sie habt zwei Katzen.', f: 1, k: 'hat', w: 'sie (مفرد) ← hat.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Ausdrücke', ar: 'تعبيرات ثابتة', niveau: 'A2–B1', items: [
      { s: 'Du ___ recht, das ist eine gute Idee.', o: ['hast', 'bist', 'wirst'], a: 0, w: 'recht haben.' },
      { s: 'Entschuldigung, ich ___ es eilig.', o: ['habe', 'bin', 'werde'], a: 0, w: 'es eilig haben.' },
      { s: 'Wer ___ jetzt dran?', o: ['ist', 'hat', 'wird'], a: 0, w: 'dran sein.' },
      { s: 'Mir ___ kalt.', o: ['ist', 'habe', 'bin'], a: 0, w: 'Mir ist kalt.' },
      { s: 'Ich ___ der Meinung, dass du recht hast.', o: ['bin', 'habe', 'werde'], a: 0, w: 'der Meinung sein.' },
      { s: '___ Sie damit einverstanden?', o: ['Sind', 'Haben', 'Werden'], a: 0, w: 'einverstanden sein.' },
      { s: 'Das ___ nichts mit dem Problem zu tun.', o: ['hat', 'ist', 'wird'], a: 0, w: 'zu tun haben mit.' },
      { s: 'Im Winter ___ ich oft krank.', o: ['werde', 'habe', 'weiß'], a: 0, w: 'krank werden.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Das bin ich', ar: 'هذا أنا', niveau: 'A1', stimme: 'w',
      saetze: [
        'Hallo, ich **bin** Rania, ich **bin** 34 Jahre alt.',
        'Ich **bin** aus Ägypten, aus Port Said.',
        'Ich **bin** verheiratet und **habe** zwei Kinder.',
        'Mein Sohn **ist** acht, und meine Tochter **wird** nächste Woche fünf.',
        'Mein Mann **ist** Elektriker, er **hat** viel Arbeit.',
        'Ich **habe** jetzt einen Deutschkurs am Vormittag.',
        'Am Nachmittag **bin** ich zu Hause und **habe** Zeit für die Kinder.',
        'Ich **weiß** noch nicht, was ich später arbeiten möchte.'
      ],
      fragen: [
        { s: 'Wie alt ist Rania?', o: ['34', '43', '24'], a: 0, w: 'ich bin 34 Jahre alt.' },
        { s: 'Woher kommt sie?', o: ['aus Port Said', 'aus Kairo', 'aus Assuan'], a: 0, w: 'Ich bin aus Ägypten, aus Port Said.' },
        { s: 'Was ist ihr Mann von Beruf?', o: ['Elektriker', 'Lehrer', 'Arzt'], a: 0, w: 'Mein Mann ist Elektriker.' },
        { s: 'Wann wird die Tochter fünf?', o: ['nächste Woche', 'heute', 'nächstes Jahr'], a: 0, w: 'meine Tochter wird nächste Woche fünf.' }
      ] },
    { id: 'h2', titel: 'Beim Arzt', ar: 'عند الطبيب', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        'Guten Tag, Herr Fawzy, was **haben** Sie denn?',
        'Ich **habe** seit drei Tagen Halsschmerzen und **bin** sehr müde.',
        '**Haben** Sie auch Fieber? – Ja, gestern Abend **hatte** ich 38,5.',
        '**Wissen** Sie, ob Sie gegen Grippe geimpft **sind**?',
        'Nein, das **weiß** ich leider nicht mehr.',
        'Sie **haben** eine Erkältung, aber es **ist** nichts Schlimmes.',
        'Sie **werden** in ein paar Tagen wieder gesund.',
        'Trinken Sie viel Tee und bleiben Sie zu Hause, bis Sie kein Fieber mehr **haben**.'
      ],
      fragen: [
        { s: 'Seit wann hat Herr Fawzy Halsschmerzen?', o: ['seit drei Tagen', 'seit gestern', 'seit einer Woche'], a: 0, w: 'Ich habe seit drei Tagen Halsschmerzen.' },
        { s: 'Wie hoch war das Fieber?', o: ['38,5 Grad', '37 Grad', '39,5 Grad'], a: 0, w: 'gestern Abend hatte ich 38,5.' },
        { s: 'Was weiß Herr Fawzy nicht?', o: ['ob er gegen Grippe geimpft ist', 'wo die Apotheke ist', 'wie der Arzt heißt'], a: 0, w: 'das weiß ich leider nicht mehr.' },
        { s: 'Was hat er?', o: ['eine Erkältung', 'eine Grippe', 'nichts'], a: 0, w: 'Sie haben eine Erkältung.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich ___ Studentin.', o: ['bin', 'habe', 'ist'], a: 0, w: 'Beruf ← sein.' },
    { typ: 'mc', s: '___ du Geschwister?', o: ['Hast', 'Bist', 'Hat'], a: 0, w: 'haben.' },
    { typ: 'mc', s: 'Wir ___ aus Ägypten.', o: ['sind', 'seid', 'haben'], a: 0, w: 'wir ← sind.' },
    { typ: 'mc', s: 'Er ___ 40 Jahre alt.', o: ['ist', 'hat', 'bist'], a: 0, w: 'Alter ← sein.' },
    { typ: 'mc', s: '___ ihr Durst?', o: ['Habt', 'Seid', 'Haben'], a: 0, w: 'ihr ← habt.' },
    { typ: 'mc', s: 'Meine Schwester ___ Ärztin.', o: ['wird', 'werdet', 'wirst'], a: 0, w: 'sie ← wird.' },
    { typ: 'mc', s: 'Ich ___ nicht, wo er wohnt.', o: ['weiß', 'kenne', 'wisse'], a: 0, w: 'wissen + جملة.' },
    { typ: 'mc', s: '___ du meinen Freund Karim?', o: ['Kennst', 'Weißt', 'Wisst'], a: 0, w: 'شخص ← kennen.' },
    { typ: 'mc', s: 'Mir ___ heiß.', o: ['ist', 'habe', 'bin'], a: 0, w: 'Mir ist heiß.' },
    { typ: 'mc', s: 'Gestern ___ ich keine Zeit.', o: ['hatte', 'war', 'habe'], a: 0, w: 'الماضي من haben ← hatte.' },
    { typ: 'mc', s: 'Du ___ recht.', o: ['hast', 'bist', 'weißt'], a: 0, w: 'recht haben.' },
    { typ: 'mc', s: '___ Sie das schon?', o: ['Wissen', 'Weißt', 'Weiß'], a: 0, w: 'Sie ← wissen.' },
    { typ: 'luecke', s: 'Ich ___ müde. (sein)', a: ['bin'], w: 'ich ← bin.' },
    { typ: 'luecke', s: 'Er ___ ein neues Handy. (haben)', a: ['hat'], w: 'er ← hat.' },
    { typ: 'luecke', s: 'Ihr ___ sehr nett. (sein)', a: ['seid'], w: 'ihr ← seid.' },
    { typ: 'luecke', s: 'Du ___ morgen 18. (werden)', a: ['wirst'], w: 'du ← wirst.' },
    { typ: 'luecke', s: 'Er ___ die Adresse nicht. (wissen)', a: ['weiß'], w: 'er ← weiß.' },
    { typ: 'luecke', s: 'Wir ___ keinen Hunger. (haben)', a: ['haben'], w: 'wir ← haben.' },
    { typ: 'luecke', s: 'Die Kinder ___ im Park. (sein)', a: ['sind'], w: 'جمع ← sind.' },
    { typ: 'luecke', s: 'Du ___ das nicht? (wissen)', a: ['weißt'], w: 'du ← weißt.' }
  ]
};
