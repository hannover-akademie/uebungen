/* Grammatiktrainer – Modul Possessivartikel (A1–A2, Netzwerk neu)
   Markierung in Texten: [m:…] maskulin (blau) · [f:…] feminin (rot) · [n:…] neutral (grün) · [p:…] Plural (orange)
   **…** = hervorheben · *…* = markiertes Wort (Übung „Akkusativ oder Dativ?“) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA.possessivartikel = {
  id: 'possessivartikel', titel: 'Possessivartikel', ar: 'أدوات الملكية', niveau: 'A1–A2',
  intro: 'أدوات الملكية تجيب عن السؤال: لمن هذا الشيء؟ في العربية نستخدم ضميرًا متّصلًا (كتابي، كتابك)، أما في الألمانية فتأتي كلمة مستقلّة قبل الاسم، وتتغيّر نهايتها حسب جنس الاسم وحالته في الجملة.',
  verbenTitel: 'Verben im Alltag mit Possessivartikel',
  verbenAr: 'أفعال يومية مع أدوات الملكية',
  verbenText: 'كل فعل مع التصريف الثالث (Perfekt) ومثال فيه أداة ملكية، ملوّنة حسب جنس الاسم.',
  praepTitel: 'Präpositionen + Possessivartikel',
  praepAr: 'أدوات الملكية بعد حروف الجر',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. أدوات الملكية ملوّنة حسب جنس الاسم. ثم أجب عن الأسئلة. يمكنك إخفاء النص لتتدرّب على الفهم بالسمع فقط.',

  erklaerung: [
    { titel: 'mein, dein, sein …', ar: 'لكل ضمير أداة ملكية', svg: 'poss-personen',
      text: 'لكل ضمير شخصي أداة ملكية خاصة به، كما ترى في الرسم. وهي تقابل الضمير المتّصل في العربية: فمثلًا mein Buch تعني «كتابي»، و dein Buch تعني «كتابك».',
      bsp: [['Das ist [n:mein Buch].', 'هذا كتابي.'],
            ['Ist das [m:dein Schlüssel]?', 'هل هذا مفتاحك؟'],
            ['Wir besuchen [f:unsere Oma].', 'نزور جدّتنا.']] },
    { titel: 'mein oder meine?', ar: 'النهاية تتبع الاسم', svg: 'poss-endungen',
      text: 'نهاية أداة الملكية تتبع الاسم الذي يأتي بعدها، لا الشخص المالك. مع المذكر والمحايد نقول mein بدون نهاية، ومع المؤنث والجمع نقول meine. والقاعدة مثل ein و kein تمامًا.',
      bsp: [['[m:Mein Vater] ist Arzt.', 'أبي طبيب.'],
            ['[f:Meine Mutter] kommt aus Alexandria.', 'أمي من الإسكندرية.'],
            ['[p:Meine Eltern] wohnen in Kairo.', 'والداي يسكنان في القاهرة.']] },
    { titel: 'sein oder ihr?', ar: 'المالك يحدّد الكلمة', svg: 'poss-sein-ihr',
      text: 'هنا يخطئ كثير من المتعلّمين: نختار sein أو ihr حسب المالك. إذا كان المالك مذكرًا أو محايدًا (er, es) نستخدم sein، وإذا كان مؤنثًا (sie) نستخدم ihr. ثم نضيف النهاية حسب الشيء المملوك.',
      bsp: [['Ali sucht [f:seine Brille].', 'علي يبحث عن نظارته.'],
            ['Sara sucht [f:ihre Brille].', 'سارة تبحث عن نظارتها.'],
            ['Das Kind spielt mit [m:seinem Ball].', 'الطفل يلعب بكرته.']] },
    { titel: 'ihr, ihr oder Ihr?', ar: 'ثلاثة معانٍ', svg: '',
      text: 'للكلمة ihr ثلاثة معانٍ في الملكية: ihr بمعنى «لها»، و ihr بمعنى «لهم»، و Ihr بحرف كبير بمعنى «لحضرتك» للمخاطَب الرسمي. السياق يوضّح المعنى.',
      bsp: [['Frau Ahmed, ist das [m:Ihr Koffer]?', 'سيدة أحمد، هل هذه حقيبة سفر حضرتك؟'],
            ['Die Kinder spielen mit [m:ihrem Hund].', 'الأطفال يلعبون مع كلبهم.'],
            ['Mona telefoniert mit [f:ihrer Schwester].', 'منى تتحدّث في الهاتف مع أختها.']] },
    { titel: 'euer → eure', ar: 'حرف e يسقط', svg: '',
      text: 'عندما تأخذ euer نهاية، يسقط حرف e الثاني منها، فنقول eure و euren و eurem. أما unser فلا يسقط منها شيء: unsere و unseren.',
      bsp: [['Ist das [f:eure Wohnung]?', 'هل هذه شقتكم؟'],
            ['Wir besuchen [m:euren Opa].', 'نزور جدّكم.'],
            ['Ich kenne [p:unsere Nachbarn].', 'أعرف جيراننا.']] },
    { titel: 'Akkusativ: meinen', ar: 'أدوات الملكية في Akkusativ', svg: '',
      text: 'في الـ Akkusativ يتغيّر المذكر فقط: نقول meinen بدلًا من mein. أما المؤنث والمحايد والجمع فتبقى كما هي في الـ Nominativ.',
      bsp: [['Ich rufe [m:meinen Bruder] an.', 'أتّصل بأخي.'],
            ['Hast du [n:dein Handy] dabei?', 'هل معك هاتفك؟'],
            ['Er liebt [f:seine Frau].', 'يحبّ زوجته.']] },
    { titel: 'Dativ: meinem, meiner', ar: 'أدوات الملكية في Dativ', svg: '',
      text: 'في الـ Dativ تأخذ أداة الملكية النهاية ‎-em مع المذكر والمحايد، و ‎-er مع المؤنث، و ‎-en مع الجمع. والاسم في الجمع يأخذ ‎-n إذا لم ينتهِ بـ ‎-n أو ‎-s.',
      bsp: [['Ich wohne bei [m:meinem Onkel].', 'أسكن عند عمّي.'],
            ['Sie hilft [f:ihrer Mutter].', 'تساعد أمها.'],
            ['Wir spielen mit [p:unseren Kindern].', 'نلعب مع أطفالنا.']] },
    { titel: 'Das ist meiner! – Possessivpronomen', ar: 'ضمير الملكية بدون اسم (A2)', svg: '',
      text: 'إذا لم نذكر الاسم نستخدم ضمير الملكية. وهو يأخذ نهاية أداة التعريف، مثل meiner للمذكر و meins للمحايد. الصيغ كلها في قسم «الجداول».',
      bsp: [['Wem gehört der Schlüssel? – Das ist [m:meiner].', 'لمن المفتاح؟ – إنه مفتاحي.'],
            ['Ist das deine Tasche? – Ja, das ist [f:meine].', 'هل هذه حقيبتك؟ – نعم، إنها حقيبتي.'],
            ['Wessen Handy ist das? – [n:Meins].', 'هاتف مَن هذا؟ – هاتفي.']] }
  ],

  tabellen: [
    { titel: 'Personalpronomen und Possessivartikel', ar: 'الضمير وأداة الملكية',
      kopf: ['Personalpronomen', 'Possessivartikel', 'بالعربية'],
      zeilen: [['ich', '**mein**', 'ـي (كتابي)'], ['du', '**dein**', 'ـكَ / ـكِ'], ['er', '**sein**', 'ـه'], ['sie', '**ihr**', 'ـها'], ['es', '**sein**', 'ـه (محايد)'],
               ['wir', '**unser**', 'ـنا'], ['ihr', '**euer**', 'ـكم'], ['sie', '**ihr**', 'ـهم'], ['Sie', '**Ihr**', 'حضرتك (رسمي)']] },
    { titel: 'Endungen von mein', ar: 'نهايات mein في الحالات الثلاث',
      kopf: ['', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nominativ', 'mein Vater', 'mein**e** Mutter', 'mein Kind', 'mein**e** Eltern'],
               ['Akkusativ', 'mein**en** Vater', 'mein**e** Mutter', 'mein Kind', 'mein**e** Eltern'],
               ['Dativ', 'mein**em** Vater', 'mein**er** Mutter', 'mein**em** Kind', 'mein**en** Eltern']],
      hinweis: 'لأدوات الملكية dein و sein و ihr و unser و euer و Ihr النهايات نفسها.' },
    { titel: 'Endungen von euer', ar: 'نهايات euer',
      kopf: ['', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nominativ', 'euer Vater', '**eure** Mutter', 'euer Kind', '**eure** Eltern'],
               ['Akkusativ', '**euren** Vater', '**eure** Mutter', 'euer Kind', '**eure** Eltern'],
               ['Dativ', '**eurem** Vater', '**eurer** Mutter', '**eurem** Kind', '**euren** Eltern']],
      hinweis: 'إذا أخذت euer نهاية يسقط حرف e الثاني.' },
    { titel: 'Possessivpronomen (A2)', ar: 'ضمير الملكية بدون اسم',
      kopf: ['', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nominativ', 'mein**er**', 'mein**e**', 'mein**s**', 'mein**e**'],
               ['Akkusativ', 'mein**en**', 'mein**e**', 'mein**s**', 'mein**e**'],
               ['Dativ', 'mein**em**', 'mein**er**', 'mein**em**', 'mein**en**']],
      hinweis: 'مثال: Das ist nicht mein Stift, das ist deiner.' },
    { titel: 'Besitz ausdrücken', ar: 'طرق التعبير عن الملكية',
      kopf: ['Form', 'Beispiel', 'بالعربية'],
      zeilen: [['Possessivartikel', 'Das ist **ihr** Auto.', 'هذه سيارتها.'],
               ['Name + s', 'Das ist Sara**s** Auto.', 'هذه سيارة سارة.'],
               ['von + Dativ', 'Das ist das Auto **von** Sara.', 'هذه سيارة سارة.'],
               ['gehören + Dativ', 'Das Auto **gehört** Sara.', 'السيارة ملك سارة.']],
      hinweis: 'لا نكتب علامة قبل s في الألمانية: Saras Auto.' }
  ],

  // [Infinitiv, Arabisch, Perfekt, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['heißen', 'يُسمّى', 'hat geheißen', 'Wie heißt [f:deine Schwester]?', 'ما اسم أختك؟'],
      ['wohnen', 'يسكن', 'hat gewohnt', '[p:Meine Eltern] wohnen in Gizeh.', 'والداي يسكنان في الجيزة.'],
      ['suchen', 'يبحث عن', 'hat gesucht', 'Ich suche [m:meinen Schlüssel].', 'أبحث عن مفتاحي.'],
      ['finden', 'يجد', 'hat gefunden', 'Er findet [f:seine Brille] nicht.', 'لا يجد نظارته.'],
      ['besuchen', 'يزور', 'hat besucht', 'Am Freitag besuchen wir [p:unsere Großeltern].', 'يوم الجمعة نزور أجدادنا.'],
      ['anrufen', 'يتّصل بـ', 'hat angerufen', 'Ruf bitte [f:deine Mutter] an!', 'اتّصل بأمك من فضلك!'],
      ['brauchen', 'يحتاج إلى', 'hat gebraucht', 'Ich brauche [m:meinen Pass].', 'أحتاج إلى جواز سفري.'],
      ['vergessen', 'ينسى', 'hat vergessen', 'Ich habe [n:mein Heft] vergessen.', 'نسيت كرّاستي.'],
      ['mitbringen', 'يُحضر معه', 'hat mitgebracht', 'Bring bitte [n:dein Wörterbuch] mit!', 'أحضر قاموسك معك من فضلك!'],
      ['spielen', 'يلعب', 'hat gespielt', 'Die Kinder spielen mit [m:ihrem Ball].', 'الأطفال يلعبون بكرتهم.'],
      ['lieben', 'يحبّ', 'hat geliebt', 'Ich liebe [f:meine Familie].', 'أحبّ عائلتي.'],
      ['vorstellen', 'يقدّم / يعرّف بـ', 'hat vorgestellt', 'Ich stelle Ihnen [f:meine Frau] vor.', 'أقدّم لحضرتك زوجتي.']
    ],
    a2: [
      ['verlieren', 'يفقد', 'hat verloren', 'Sie hat [n:ihr Portemonnaie] verloren.', 'فقدت محفظتها.'],
      ['leihen', 'يُعير', 'hat geliehen', 'Kannst du mir [n:dein Fahrrad] leihen?', 'هل يمكنك أن تُعيرني درّاجتك؟'],
      ['aufräumen', 'يرتّب', 'hat aufgeräumt', 'Räumt bitte [n:euer Zimmer] auf!', 'رتّبوا غرفتكم من فضلكم!'],
      ['abholen', 'يصطحب', 'hat abgeholt', 'Ich hole [p:meine Kinder] vom Kindergarten ab.', 'أصطحب أطفالي من الروضة.'],
      ['sich kümmern um', 'يعتني بـ', 'hat sich gekümmert', 'Er kümmert sich um [m:seinen Vater].', 'يعتني بأبيه.'],
      ['erzählen', 'يحكي', 'hat erzählt', 'Sie erzählt von [m:ihrem Urlaub] in Hurghada.', 'تحكي عن إجازتها في الغردقة.'],
      ['zeigen', 'يُري', 'hat gezeigt', 'Zeig mir [p:deine Fotos]!', 'أرني صورك!'],
      ['packen', 'يحزم', 'hat gepackt', 'Hast du [m:deinen Koffer] schon gepackt?', 'هل حزمت حقيبتك؟'],
      ['vermissen', 'يفتقد', 'hat vermisst', 'Ich vermisse [p:meine Freunde] in Ägypten.', 'أفتقد أصدقائي في مصر.'],
      ['waschen', 'يغسل', 'hat gewaschen', 'Er wäscht [n:sein Auto].', 'يغسل سيارته.'],
      ['teilen', 'يتقاسم', 'hat geteilt', 'Ich teile [n:mein Zimmer] mit [m:meinem Bruder].', 'أتقاسم غرفتي مع أخي.']
    ],
    b1: [
      ['kündigen', 'يُنهي (عقدًا)', 'hat gekündigt', 'Sie hat [m:ihren Handyvertrag] gekündigt.', 'أنهت عقد هاتفها.'],
      ['verlängern', 'يمدّد', 'hat verlängert', 'Ich muss [m:meinen Aufenthaltstitel] verlängern.', 'يجب أن أمدّد تصريح إقامتي.'],
      ['anerkennen', 'يعادل (شهادة)', 'hat anerkannt', 'Man hat [n:sein Diplom] anerkannt.', 'تمّت معادلة شهادته.'],
      ['erfüllen', 'يحقّق', 'hat erfüllt', 'Er hat sich [m:seinen Traum] erfüllt.', 'حقّق حلمه.'],
      ['verbessern', 'يحسّن', 'hat verbessert', 'Ich möchte [f:meine Aussprache] verbessern.', 'أريد أن أحسّن نطقي.'],
      ['vertreten', 'ينوب عن', 'hat vertreten', 'Herr Klein vertritt [f:seine Kollegin].', 'السيد كلاين ينوب عن زميلته.'],
      ['unterstützen', 'يدعم', 'hat unterstützt', 'Wir unterstützen [p:unsere Kinder] beim Lernen.', 'ندعم أطفالنا في المذاكرة.'],
      ['erziehen', 'يربّي', 'hat erzogen', 'Sie erzieht [p:ihre Kinder] zweisprachig.', 'تربّي أطفالها على لغتين.'],
      ['präsentieren', 'يعرض', 'hat präsentiert', 'Die Studentin präsentiert [n:ihr Projekt].', 'الطالبة تعرض مشروعها.'],
      ['pflegen', 'يرعى', 'hat gepflegt', 'Er pflegt [f:seine kranke Mutter].', 'يرعى أمه المريضة.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['mit', 'مع', 'Ich fahre mit [m:meinem Vater] nach Alexandria.', 'أسافر مع أبي إلى الإسكندرية.', 'mit', 'mit + Dativ: meinem, meiner, meinen.'],
    ['bei', 'عند', 'Ich wohne bei [f:meiner Tante].', 'أسكن عند خالتي.', 'bei', ''],
    ['zu', 'إلى', 'Wir gehen zu [p:unseren Freunden].', 'نذهب إلى أصدقائنا.', 'zu', ''],
    ['von', 'من', 'Das ist ein Brief von [m:meinem Bruder].', 'هذه رسالة من أخي.', 'von', ''],
    ['aus', 'من (داخل)', 'Er kommt aus [n:seinem Zimmer].', 'يخرج من غرفته.', 'aus', ''],
    ['für', 'لـ / من أجل', 'Das Geschenk ist für [m:deinen Sohn].', 'الهدية لابنك.', 'fuer', 'für + Akkusativ: meinen, meine, mein.'],
    ['ohne', 'بدون', 'Sie geht nie ohne [n:ihr Handy] aus dem Haus.', 'لا تخرج من البيت أبدًا بدون هاتفها.', 'ohne', ''],
    ['durch', 'عبر', 'Wir gehen durch [m:unseren Garten].', 'نمشي عبر حديقتنا.', 'durch', '']
  ],
  praepHinweis: 'بعد حروف الجر نختار نهاية أداة الملكية حسب الحالة التي يحتاج إليها حرف الجر: مع mit و bei و zu و von و aus نستخدم الـ Dativ، ومع für و ohne و durch نستخدم الـ Akkusativ.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'mein, dein, sein …', ar: 'اختر أداة الملكية الصحيحة', niveau: 'A1', items: [
      { s: '___ Bruder heißt Ahmed.', o: ['Mein', 'Meine', 'Meinen'], a: 0, w: 'Bruder مذكر، وهو الفاعل ← mein بدون نهاية.' },
      { s: '___ Schwester ist Lehrerin.', o: ['Mein', 'Meine', 'Meiner'], a: 1, w: 'Schwester مؤنث ← meine.' },
      { s: 'Das ist ___ Haus. (wir)', o: ['unser', 'unsere', 'unseren'], a: 0, w: 'Haus محايد ← unser بدون نهاية.' },
      { s: 'Wo sind ___ Schuhe? (du)', o: ['dein', 'deine', 'deinen'], a: 1, w: 'Schuhe جمع ← deine.' },
      { s: 'Herr Becker, ist das ___ Auto?', o: ['ihr', 'Ihr', 'Ihre'], a: 1, w: 'للمخاطَب الرسمي، و Auto محايد ← Ihr بحرف كبير.' },
      { s: 'Kinder, wo ist ___ Lehrerin?', o: ['euer', 'eure', 'euere'], a: 1, w: 'المالك ihr (أنتم) ← euer، ومع المؤنث يسقط e: eure.' },
      { s: 'Ali, ist das ___ Jacke?', o: ['dein', 'deine', 'deinen'], a: 1, w: 'Jacke مؤنث ← deine.' },
      { s: 'Das ist Frau Schmidt und ___ Mann.', o: ['ihr', 'sein', 'ihre'], a: 0, w: 'المالكة مؤنث ← ihr، و Mann مذكر ← بدون نهاية.' },
      { s: 'Das ist Herr Schmidt und ___ Frau.', o: ['seine', 'ihre', 'sein'], a: 0, w: 'المالك مذكر ← sein، و Frau مؤنث ← seine.' },
      { s: 'Die Kinder suchen ___ Hund.', o: ['ihren', 'seinen', 'ihr'], a: 0, w: 'المالك جمع (sie) ← ihr، و Hund مذكر في الـ Akkusativ ← ihren.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'sein oder ihr?', ar: 'اكتب sein أو ihr بالنهاية الصحيحة', niveau: 'A1', items: [
      { s: 'Omar und ___ Frau wohnen in Köln. (sein/ihr)', a: ['seine'], w: 'المالك عمر (مذكر) ← sein، و Frau مؤنث ← seine.' },
      { s: 'Lina und ___ Mann trinken Tee. (sein/ihr)', a: ['ihr'], w: 'المالكة لينا (مؤنث) ← ihr، و Mann مذكر ← بدون نهاية.' },
      { s: 'Das Kind spielt mit ___ Katze. (sein/ihr)', a: ['seiner'], w: 'das Kind محايد ← sein، و mit + Dativ مع المؤنث ← seiner.' },
      { s: 'Mona ruft ___ Vater an. (sein/ihr)', a: ['ihren'], w: 'المالكة منى ← ihr، و Vater مذكر في الـ Akkusativ ← ihren.' },
      { s: 'Karim besucht ___ Eltern. (sein/ihr)', a: ['seine'], w: 'المالك كريم ← sein، و Eltern جمع ← seine.' },
      { s: 'Die Lehrerin korrigiert ___ Tests. (sein/ihr)', a: ['ihre'], w: 'المالكة المعلّمة ← ihr، و Tests جمع ← ihre.' },
      { s: 'Herr Ali, wie heißt ___ Tochter? (Ihr)', a: ['Ihre'], w: 'للمخاطَب الرسمي ← Ihr، و Tochter مؤنث ← Ihre.' },
      { s: 'Die Nachbarn verkaufen ___ Auto. (sein/ihr)', a: ['ihr'], w: 'المالك جمع ← ihr، و Auto محايد ← بدون نهاية.' },
      { s: 'Sara fährt mit ___ Fahrrad. (sein/ihr)', a: ['ihrem'], w: 'المالكة سارة ← ihr، و mit + Dativ مع المحايد ← ihrem.' },
      { s: 'Mein Bruder hat ___ Schlüssel verloren. (sein/ihr)', a: ['seinen'], w: 'المالك أخي ← sein، و Schlüssel مذكر في الـ Akkusativ ← seinen.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'Akkusativ oder Dativ?', ar: 'صنّف الكلمات المظلّلة', niveau: 'A1–A2',
      gruppen: ['Akkusativ', 'Dativ'], items: [
      { s: 'Ich besuche *meine Oma*.', a: 0, w: 'besuchen + Akkusativ ← meine Oma.' },
      { s: 'Ich helfe *meiner Oma*.', a: 1, w: 'helfen + Dativ ← meiner Oma.' },
      { s: 'Er fährt mit *seinem Auto*.', a: 1, w: 'mit + Dativ ← seinem Auto.' },
      { s: 'Er wäscht *sein Auto*.', a: 0, w: 'waschen + Akkusativ ← sein Auto.' },
      { s: 'Das ist ein Geschenk für *deinen Vater*.', a: 0, w: 'für + Akkusativ ← deinen Vater.' },
      { s: 'Ich wohne bei *meinen Eltern*.', a: 1, w: 'bei + Dativ ← meinen Eltern.' },
      { s: 'Wir danken *unserem Lehrer*.', a: 1, w: 'danken + Dativ ← unserem Lehrer.' },
      { s: 'Kennst du *unseren Lehrer*?', a: 0, w: 'kennen + Akkusativ ← unseren Lehrer.' },
      { s: 'Sie spricht mit *ihrer Chefin*.', a: 1, w: 'mit + Dativ ← ihrer Chefin.' },
      { s: 'Sie ruft *ihre Chefin* an.', a: 0, w: 'anrufen + Akkusativ ← ihre Chefin.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'meinen oder meinem?', ar: 'أدوات الملكية في Akkusativ و Dativ', niveau: 'A1–A2', items: [
      { s: 'Ich rufe ___ Bruder an.', o: ['mein', 'meinen', 'meinem'], a: 1, w: 'anrufen + Akkusativ، و Bruder مذكر ← meinen.' },
      { s: 'Ich gebe ___ Bruder das Buch.', o: ['mein', 'meinen', 'meinem'], a: 2, w: 'لمن أعطي؟ Wem? ← Dativ مذكر: meinem.' },
      { s: 'Sie wohnt bei ___ Tante.', o: ['ihre', 'ihrer', 'ihren'], a: 1, w: 'bei + Dativ، و Tante مؤنث ← ihrer.' },
      { s: 'Wir besuchen ___ Großeltern.', o: ['unsere', 'unseren', 'unserer'], a: 0, w: 'besuchen + Akkusativ، و Großeltern جمع ← unsere.' },
      { s: 'Er spielt mit ___ Kindern.', o: ['seine', 'seinen', 'seiner'], a: 1, w: 'mit + Dativ، جمع ← seinen Kindern.' },
      { s: 'Hast du ___ Ausweis dabei?', o: ['dein', 'deinen', 'deinem'], a: 1, w: 'Ausweis مذكر في الـ Akkusativ ← deinen.' },
      { s: 'Wir danken ___ Lehrerin.', o: ['unsere', 'unserer', 'unserem'], a: 1, w: 'danken + Dativ، و Lehrerin مؤنث ← unserer.' },
      { s: 'Kinder, habt ihr ___ Hausaufgaben gemacht?', o: ['eure', 'euren', 'euer'], a: 0, w: 'Hausaufgaben جمع في الـ Akkusativ ← eure.' }
    ] },
    { id: 'u5', typ: 'mc', titel: 'meiner, meine, meins', ar: 'ضمير الملكية بدون اسم', niveau: 'A2', items: [
      { s: 'Ist das dein Kuli? – Ja, das ist ___.', o: ['meiner', 'meine', 'meins'], a: 0, w: 'der Kuli مذكر ← meiner.' },
      { s: 'Ist das deine Tasche? – Nein, das ist nicht ___.', o: ['meiner', 'meine', 'meins'], a: 1, w: 'die Tasche مؤنث ← meine.' },
      { s: 'Ist das dein Handy? – Ja, das ist ___.', o: ['meiner', 'meine', 'meins'], a: 2, w: 'das Handy محايد ← meins.' },
      { s: 'Sind das eure Koffer? – Ja, das sind ___.', o: ['unsere', 'unserer', 'unseres'], a: 0, w: 'جمع ← unsere.' },
      { s: 'Mein Auto ist kaputt. Kannst du mir ___ leihen?', o: ['deiner', 'deins', 'deine'], a: 1, w: 'das Auto محايد في الـ Akkusativ ← deins.' },
      { s: 'Ich habe keinen Stift. Kann ich ___ nehmen? (du)', o: ['deinen', 'deiner', 'deins'], a: 0, w: 'der Stift مذكر في الـ Akkusativ ← deinen.' },
      { s: 'Wessen Schlüssel ist das? – Das ist ___. (er)', o: ['seiner', 'seine', 'seins'], a: 0, w: 'der Schlüssel مذكر، والمالك er ← seiner.' },
      { s: 'Das ist nicht Saras Jacke. ___ ist rot.', o: ['Ihre', 'Ihrer', 'Ihres'], a: 0, w: 'المالكة سارة ← ihr، و die Jacke مؤنث ← ihre، وبحرف كبير في أول الجملة.' }
    ] },
    { id: 'u6', typ: 'satzbau', titel: 'Sätze bauen', ar: 'رتّب الكلمات لتكوّن جملة صحيحة', niveau: 'A1–A2', items: [
      { w: ['Das', 'ist', 'meine', 'Schwester', 'Laila'], p: '.', alt: [], ar: 'هذه أختي ليلى.', g: 'meine لأن Schwester مؤنث.' },
      { w: ['Ich', 'rufe', 'meinen', 'Vater', 'jeden', 'Tag', 'an'], p: '.', alt: ['Jeden Tag rufe ich meinen Vater an', 'Meinen Vater rufe ich jeden Tag an'], ar: 'أتّصل بأبي كل يوم.', g: 'anrufen + Akkusativ ← meinen Vater، و an في آخر الجملة.' },
      { w: ['Wohnst', 'du', 'noch', 'bei', 'deinen', 'Eltern'], p: '?', alt: [], ar: 'هل ما زلت تسكن عند والديك؟', g: 'bei + Dativ، والجمع ← deinen Eltern.' },
      { w: ['Herr', 'Ali', 'fährt', 'mit', 'seiner', 'Frau', 'nach', 'Luxor'], p: '.', alt: ['Mit seiner Frau fährt Herr Ali nach Luxor', 'Nach Luxor fährt Herr Ali mit seiner Frau'], ar: 'السيد علي يسافر مع زوجته إلى الأقصر.', g: 'المالك مذكر ← sein، و mit + Dativ مع المؤنث ← seiner.' },
      { w: ['Ist', 'das', 'Ihr', 'Koffer'], p: '?', alt: [], ar: 'هل هذه حقيبة سفر حضرتك؟', g: 'Ihr بحرف كبير للمخاطَب الرسمي.' },
      { w: ['Die', 'Kinder', 'räumen', 'ihr', 'Zimmer', 'auf'], p: '.', alt: [], ar: 'الأطفال يرتّبون غرفتهم.', g: 'المالك جمع ← ihr، و Zimmer محايد ← بدون نهاية.' }
    ] },
    { id: 'u7', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A1–A2', items: [
      { s: 'Das ist meine Bruder.', f: 2, k: 'mein', w: 'Bruder مذكر ← mein بدون نهاية.' },
      { s: 'Ali sucht ihre Brille.', f: 2, k: 'seine', w: 'المالك علي (مذكر) ← seine.' },
      { s: 'Sara und sein Mann wohnen in Bonn.', f: 2, k: 'ihr', w: 'المالكة سارة (مؤنث) ← ihr.' },
      { s: 'Ich rufe mein Vater an.', f: 2, k: 'meinen', w: 'anrufen + Akkusativ، و Vater مذكر ← meinen.' },
      { s: 'Wir wohnen bei unsere Eltern.', f: 3, k: 'unseren', w: 'bei + Dativ، جمع ← unseren.' },
      { s: 'Kinder, wo ist euere Lehrerin?', f: 3, k: 'eure', w: 'مع النهاية يسقط حرف e ← eure.' },
      { s: 'Frau Klein, ist das ihr Handy?', f: 4, k: 'Ihr', w: 'للمخاطَب الرسمي ← Ihr بحرف كبير.' },
      { s: 'Er spielt mit seine Tochter.', f: 3, k: 'seiner', w: 'mit + Dativ، و Tochter مؤنث ← seiner.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Familie und Alltag', ar: 'اختر الكلمة المناسبة', niveau: 'A1–A2', items: [
      { s: 'Meine Schwester und ___ Kinder wohnen in Assuan.', o: ['ihre', 'seine', 'ihren'], a: 0, w: 'المالكة أختي ← ihr، و Kinder جمع ← ihre.' },
      { s: 'Mein Onkel hat ___ Auto verkauft.', o: ['sein', 'ihr', 'seinen'], a: 0, w: 'المالك عمّي ← sein، و Auto محايد ← بدون نهاية.' },
      { s: 'Wir gratulieren ___ Oma zum Geburtstag.', o: ['unsere', 'unserer', 'unserem'], a: 1, w: 'gratulieren + Dativ، و Oma مؤنث ← unserer.' },
      { s: 'Kommst du mit ___ Freundin?', o: ['deiner', 'deine', 'deinem'], a: 0, w: 'mit + Dativ، و Freundin مؤنث ← deiner.' },
      { s: 'Habt ihr ___ Tickets?', o: ['eure', 'euren', 'euer'], a: 0, w: 'Tickets جمع في الـ Akkusativ ← eure.' },
      { s: 'Herr und Frau Weber, wo ist ___ Wohnung?', o: ['ihre', 'Ihre', 'eure'], a: 1, w: 'للمخاطَب الرسمي (فرد أو أكثر) ← Ihre بحرف كبير.' },
      { s: 'Das Baby schläft in ___ Bett.', o: ['seinem', 'ihrem', 'seinen'], a: 0, w: 'das Baby محايد ← sein، و in + Dativ (Wo?) ← seinem.' },
      { s: 'Die Firma hat ___ Büro in Hannover.', o: ['ihr', 'sein', 'ihren'], a: 0, w: 'die Firma مؤنث ← ihr، و Büro محايد ← بدون نهاية.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Meine Familie', ar: 'عائلتي', niveau: 'A1', stimme: 'w',
      saetze: [
        'Ich heiße Nour und komme aus Ägypten.',
        '[f:Meine Familie] wohnt in Mansura.',
        '[m:Mein Vater] ist Ingenieur, und [f:meine Mutter] ist Lehrerin.',
        'Ich habe einen Bruder. [m:Sein Name] ist Youssef.',
        'Youssef wohnt mit [f:seiner Frau] in Kairo.',
        '[f:Ihre Tochter] heißt Salma. Sie ist zwei Jahre alt.',
        'Ich telefoniere jeden Sonntag mit [p:meinen Eltern].',
        'Ich vermisse [f:meine Familie] sehr.'
      ],
      fragen: [
        { s: 'Was ist Nours Mutter von Beruf?', o: ['Lehrerin', 'Ingenieurin', 'Ärztin'], a: 0, w: 'Mein Vater ist Ingenieur, und meine Mutter ist Lehrerin.' },
        { s: 'Wie heißt der Bruder von Nour?', o: ['Youssef', 'Salma', 'Omar'], a: 0, w: 'Ich habe einen Bruder. Sein Name ist Youssef.' },
        { s: 'Welche Form hast du gehört? „Youssef wohnt mit ___ Frau in Kairo.“', o: ['seiner', 'seine', 'ihrer'], a: 0, w: 'المالك يوسف ← sein، و mit + Dativ مع المؤنث ← seiner.' },
        { s: 'Wer ist Salma?', o: ['die Tochter von Youssef', 'die Schwester von Nour', 'die Mutter von Nour'], a: 0, w: 'Ihre Tochter heißt Salma: ابنة يوسف وزوجته.' }
      ] },
    { id: 'h2', titel: 'Das Familienfest', ar: 'حفل العائلة', niveau: 'A2', stimme: 'm',
      saetze: [
        'Letzten Sommer hat [f:meine Schwester] geheiratet.',
        'Das Fest war bei [p:unseren Großeltern] auf dem Land.',
        '[p:Meine Eltern] haben [p:alle ihre Verwandten] eingeladen.',
        '[m:Mein Onkel] ist mit [f:seiner ganzen Familie] aus Dubai gekommen.',
        '[f:Meine Cousine] hat [n:ihr Baby] mitgebracht.',
        'Leider hat [m:mein kleiner Bruder] [m:seinen Anzug] vergessen.',
        'Deshalb hat er [m:meinen] getragen – er war viel zu groß!',
        'Am Ende haben wir mit [p:unseren Gästen] bis Mitternacht getanzt.'
      ],
      fragen: [
        { s: 'Wo war das Fest?', o: ['bei den Großeltern', 'im Restaurant', 'in Dubai'], a: 0, w: 'Das Fest war bei unseren Großeltern auf dem Land.' },
        { s: 'Woher ist der Onkel gekommen?', o: ['aus Dubai', 'aus Kairo', 'aus Berlin'], a: 0, w: 'Mein Onkel ist mit seiner ganzen Familie aus Dubai gekommen.' },
        { s: 'Was hat der kleine Bruder vergessen?', o: ['seinen Anzug', 'sein Handy', 'seine Schuhe'], a: 0, w: 'Leider hat mein kleiner Bruder seinen Anzug vergessen.' },
        { s: 'Welche Form hast du gehört? „Deshalb hat er ___ getragen.“', o: ['meinen', 'meiner', 'meins'], a: 0, w: 'der Anzug مذكر في الـ Akkusativ، بدون اسم ← meinen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: '___ Vater arbeitet in einer Bank.', o: ['Mein', 'Meine', 'Meinen'], a: 0, w: 'Vater مذكر، وهو الفاعل ← mein.' },
    { typ: 'mc', s: 'Wie heißt ___ Mutter? (du)', o: ['dein', 'deine', 'deinen'], a: 1, w: 'Mutter مؤنث ← deine.' },
    { typ: 'mc', s: 'Ahmed und ___ Frau kommen aus Tanta.', o: ['seine', 'ihre', 'sein'], a: 0, w: 'المالك أحمد ← sein، و Frau مؤنث ← seine.' },
    { typ: 'mc', s: 'Mona und ___ Mann wohnen in Hamburg.', o: ['ihr', 'ihre', 'sein'], a: 0, w: 'المالكة منى ← ihr، و Mann مذكر ← بدون نهاية.' },
    { typ: 'mc', s: 'Frau Lang, ist das ___ Schirm?', o: ['ihr', 'Ihr', 'Ihre'], a: 1, w: 'للمخاطَب الرسمي، و Schirm مذكر ← Ihr.' },
    { typ: 'mc', s: 'Kinder, wo sind ___ Jacken?', o: ['eure', 'euere', 'euer'], a: 0, w: 'جمع ← eure (يسقط حرف e).' },
    { typ: 'mc', s: 'Ich besuche morgen ___ Onkel.', o: ['mein', 'meinen', 'meinem'], a: 1, w: 'besuchen + Akkusativ، مذكر ← meinen.' },
    { typ: 'mc', s: 'Er wohnt bei ___ Tante.', o: ['seine', 'seiner', 'seinem'], a: 1, w: 'bei + Dativ، مؤنث ← seiner.' },
    { typ: 'mc', s: 'Wir telefonieren oft mit ___ Kindern.', o: ['unsere', 'unseren', 'unserem'], a: 1, w: 'mit + Dativ، جمع ← unseren.' },
    { typ: 'mc', s: 'Das ist nicht mein Handy. ___ ist neu.', o: ['Meiner', 'Meine', 'Meins'], a: 2, w: 'das Handy محايد، بدون اسم ← meins.' },
    { typ: 'mc', s: 'Die Studenten zeigen ___ Projekt.', o: ['ihr', 'sein', 'ihre'], a: 0, w: 'المالك جمع ← ihr، و Projekt محايد ← بدون نهاية.' },
    { typ: 'mc', s: 'Ist das dein Schlüssel? – Ja, das ist ___.', o: ['meiner', 'meins', 'meine'], a: 0, w: 'der Schlüssel مذكر ← meiner.' },
    { typ: 'luecke', s: 'Das ist ___ Schwester Dina. (mein)', a: ['meine'], w: 'Schwester مؤنث ← meine.' },
    { typ: 'luecke', s: 'Karim sucht ___ Handy. (sein)', a: ['sein'], w: 'Handy محايد في الـ Akkusativ ← sein بدون نهاية.' },
    { typ: 'luecke', s: 'Ich schenke ___ Mutter Blumen. (mein)', a: ['meiner'], w: 'لمن أهدي؟ ← Dativ مؤنث: meiner.' },
    { typ: 'luecke', s: 'Lina ruft ___ Bruder an. (ihr)', a: ['ihren'], w: 'anrufen + Akkusativ، مذكر ← ihren.' },
    { typ: 'luecke', s: 'Wir fahren mit ___ Auto. (unser)', a: ['unserem'], w: 'mit + Dativ، محايد ← unserem.' },
    { typ: 'luecke', s: 'Habt ihr ___ Pässe dabei? (euer)', a: ['eure'], w: 'Pässe جمع ← eure.' },
    { typ: 'luecke', s: 'Herr Ali, ich habe ___ E-Mail bekommen. (Ihr)', a: ['Ihre'], w: 'E-Mail مؤنث ← Ihre.' },
    { typ: 'luecke', s: 'Das Kind spielt mit ___ Freunden. (sein)', a: ['seinen'], w: 'mit + Dativ، جمع ← seinen.' }
  ]
};
