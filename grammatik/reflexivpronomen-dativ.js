/* Grammatiktrainer – Modul Reflexivpronomen im Dativ (B1, Einheit 51)
   mich/mir, dich/dir; Körperpflege, sich etwas vorstellen/wünschen/ansehen, Position im Satz */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['reflexivpronomen-dativ'] = {
  id: 'reflexivpronomen-dativ', titel: 'Reflexivpronomen im Dativ', ar: 'الضمائر الانعكاسية في Dativ', niveau: 'B1',
  intro: 'الضمير الانعكاسي يرجع إلى الفاعل نفسه. إذا لم يكن في الجملة مفعول آخر في Akkusativ، نستخدم Akkusativ، مثل ich wasche mich. وإذا كان في الجملة مفعول في Akkusativ، يصبح الضمير في Dativ، مثل ich wasche mir die Hände. الفرق يظهر فقط مع ich و du.',
  tabVerben: ['🧼', 'الأفعال'],
  tabPraep: ['🧩', 'Akkusativ أو Dativ؟'],
  verbenTitel: 'Verben mit Reflexivpronomen im Dativ',
  verbenAr: 'أفعال مع ضمير انعكاسي في Dativ حسب المستوى',
  verbenText: 'في العمود الثالث مثال قصير مع ich، حتى ترى mir.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Akkusativ oder Dativ?',
  praepAr: 'نفس الفعل بضميرين مختلفين',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. الضمائر الانعكاسية بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'mich oder mir?', ar: 'متى نستخدم Dativ؟', svg: 'refl-dat',
      text: 'إذا كان الفعل وحده مع الضمير، يكون الضمير في Akkusativ. وإذا جاء بعده مفعول آخر في Akkusativ، مثل die Hände، ينتقل الضمير إلى Dativ.',
      bsp: [['Ich wasche **mich**.', 'أغتسل.'],
            ['Ich wasche **mir** die Hände.', 'أغسل يديّ.'],
            ['Du kämmst **dir** die Haare.', 'تمشّط شعرك.']] },
    { titel: 'Die Formen', ar: 'الأشكال', svg: '',
      text: 'في Dativ نقول mir و dir، وفي الباقي نفس شكل Akkusativ، مثل sich، uns، euch. لذلك ننتبه جيدًا مع ich و du فقط.',
      bsp: [['Er putzt **sich** die Zähne.', 'ينظّف أسنانه.'],
            ['Wir ziehen **uns** die Jacken an.', 'نلبس الجواكت.'],
            ['Ihr wascht **euch** die Hände.', 'تغسلون أيديكم.']] },
    { titel: 'Körperpflege und Kleidung', ar: 'العناية بالجسم والملابس', svg: '',
      text: 'نستخدم Dativ كثيرًا مع أجزاء الجسم والملابس. في الألمانية لا نقول meine Hände، بل نقول mir die Hände.',
      bsp: [['Ich putze **mir** die Zähne.', 'أنظّف أسناني.'],
            ['Zieh **dir** die Schuhe aus!', 'اخلع حذاءك!'],
            ['Ich habe **mir** den Arm gebrochen.', 'كُسرت ذراعي.']] },
    { titel: 'Verben, die immer Dativ haben', ar: 'أفعال دائمًا مع Dativ', svg: '',
      text: 'بعض الأفعال يأتي بعدها دائمًا شيء في Akkusativ، لذلك يكون الضمير في Dativ، مثل sich etwas vorstellen، sich etwas wünschen، sich etwas leisten، sich etwas merken.',
      bsp: [['Ich wünsche **mir** ein neues Fahrrad.', 'أتمنّى دراجة جديدة.'],
            ['Kannst du **dir** das vorstellen?', 'هل تستطيع أن تتخيّل ذلك؟'],
            ['Ich kann **mir** kein Auto leisten.', 'لا أستطيع تحمّل تكلفة سيارة.']] },
    { titel: 'sich etwas ansehen, sich etwas überlegen', ar: 'أفعال مفيدة للامتحان', svg: '',
      text: 'هذه الأفعال تأتي كثيرًا في الحياة اليومية والامتحان. الشيء الذي نراه أو نفكّر فيه يكون في Akkusativ، والضمير في Dativ.',
      bsp: [['Ich sehe **mir** die Wohnung morgen an.', 'سأعاين الشقة غدًا.'],
            ['Ich muss **mir** das noch überlegen.', 'لازم أفكّر في ذلك أكثر.'],
            ['Hast du **dir** die Adresse gemerkt?', 'هل حفظت العنوان؟']] },
    { titel: 'Akkusativ ist ein Nebensatz', ar: 'المفعول جملة فرعية', svg: '',
      text: 'المفعول في Akkusativ يمكن أن يكون جملة فرعية مع dass أو كلمة سؤال. الضمير يبقى في Dativ.',
      bsp: [['Ich kann **mir** nicht vorstellen, dass er lügt.', 'لا أستطيع أن أتخيّل أنه يكذب.'],
            ['Ich wünsche **mir**, dass du kommst.', 'أتمنّى أن تأتي.'],
            ['Merk **dir**, wo das Auto steht!', 'احفظ أين تقف السيارة!']] },
    { titel: 'Position im Satz', ar: 'مكان الضمير في الجملة', svg: '',
      text: 'الضمير الانعكاسي يأتي مباشرة بعد الفعل المصرَّف. وإذا كان الفاعل اسمًا وجاء بعد الفعل، يأتي الضمير غالبًا قبل الفاعل. وفي الجملة الفرعية يأتي الضمير بعد الفاعل.',
      bsp: [['Morgen kaufe ich **mir** ein Handy.', 'غدًا سأشتري لنفسي هاتفًا.'],
            ['Gestern hat **sich** mein Bruder den Fuß verletzt.', 'أمس أصاب أخي قدمه.'],
            ['…, weil ich **mir** die Haare schneiden lasse.', '… لأنني سأقصّ شعري.']] },
    { titel: 'Das Pronomen statt Nomen (B2)', ar: 'ضمير بدل الاسم', svg: '',
      text: 'إذا أصبح المفعول في Akkusativ ضميرًا، يأتي قبل الضمير الانعكاسي، مثل ich wasche sie mir. هذا مستوى B2، لكنه شائع في الكلام.',
      bsp: [['Die Hände? Ich wasche **sie mir** gleich.', 'اليدان؟ سأغسلهما حالًا.'],
            ['Das Buch? Ich kaufe **es mir** morgen.', 'الكتاب؟ سأشتريه لنفسي غدًا.'],
            ['Den Film? Ich sehe **ihn mir** heute an.', 'الفيلم؟ سأشاهده اليوم.']] }
  ],

  tabellen: [
    { titel: 'Reflexivpronomen', ar: 'الضمائر الانعكاسية',
      kopf: ['Person', 'Akkusativ', 'Dativ'],
      zeilen: [['ich', 'mich', '**mir**'], ['du', 'dich', '**dir**'], ['er / sie / es', 'sich', 'sich'], ['wir', 'uns', 'uns'], ['ihr', 'euch', 'euch'], ['sie / Sie', 'sich', 'sich']],
      hinweis: 'الفرق فقط مع ich و du.' },
    { titel: 'Akkusativ oder Dativ?', ar: 'القاعدة',
      kopf: ['Satz', 'Akkusativ-Objekt?', 'Pronomen'],
      zeilen: [['Ich wasche **mich**.', 'nein', 'Akkusativ'], ['Ich wasche **mir** die Hände.', 'ja: die Hände', 'Dativ'], ['Ich ziehe **mich** an.', 'nein', 'Akkusativ'], ['Ich ziehe **mir** die Jacke an.', 'ja: die Jacke', 'Dativ'], ['Ich freue **mich**.', 'nein', 'Akkusativ'], ['Ich wünsche **mir** Ruhe.', 'ja: Ruhe', 'Dativ']] },
    { titel: 'Wortstellung', ar: 'ترتيب الكلمات',
      kopf: ['Satzart', 'Beispiel'],
      zeilen: [['Hauptsatz', 'Ich putze **mir** jetzt die Zähne.'], ['Inversion', 'Jetzt putze ich **mir** die Zähne.'], ['Nomen als Subjekt', 'Jetzt putzt **sich** das Kind die Zähne.'], ['Nebensatz', '…, dass ich **mir** die Zähne putze.'], ['Pronomen (B2)', 'Ich putze **sie mir** jetzt.']] }
  ],

  // [Verb, Arabisch, Beispiel kurz, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['sich die Hände waschen', 'يغسل يديه', 'ich wasche mir …', 'Ich wasche **mir** vor dem Essen die Hände.', 'أغسل يديّ قبل الأكل.'],
      ['sich die Zähne putzen', 'ينظّف أسنانه', 'ich putze mir …', 'Ich putze **mir** zweimal am Tag die Zähne.', 'أنظّف أسناني مرّتين في اليوم.'],
      ['sich die Haare kämmen', 'يمشّط شعره', 'ich kämme mir …', 'Sie kämmt **sich** die Haare.', 'تمشّط شعرها.'],
      ['sich etwas kaufen', 'يشتري لنفسه', 'ich kaufe mir …', 'Ich kaufe **mir** ein Eis.', 'أشتري لنفسي آيس كريم.'],
      ['sich etwas nehmen', 'يأخذ لنفسه', 'ich nehme mir …', 'Nimm **dir** ein Stück Kuchen!', 'خذ قطعة كعك!'],
      ['sich etwas machen', 'يعمل لنفسه', 'ich mache mir …', 'Ich mache **mir** einen Tee.', 'أعمل لنفسي شايًا.'],
      ['sich die Jacke anziehen', 'يلبس الجاكيت', 'ich ziehe mir … an', 'Zieh **dir** die Jacke an, es ist kalt!', 'البس الجاكيت، الجو بارد!'],
      ['sich die Schuhe ausziehen', 'يخلع الحذاء', 'ich ziehe mir … aus', 'Bitte zieh **dir** die Schuhe aus.', 'من فضلك اخلع حذاءك.']
    ],
    a2: [
      ['sich etwas wünschen', 'يتمنّى', 'ich wünsche mir …', 'Ich wünsche **mir** Gesundheit.', 'أتمنّى الصحة.'],
      ['sich etwas ansehen', 'يشاهد / يعاين', 'ich sehe mir … an', 'Ich sehe **mir** das Spiel an.', 'سأشاهد المباراة.'],
      ['sich etwas anhören', 'يستمع إلى', 'ich höre mir … an', 'Hör **dir** das Lied an!', 'استمع إلى الأغنية!'],
      ['sich etwas merken', 'يحفظ في ذهنه', 'ich merke mir …', 'Ich merke **mir** die Telefonnummer.', 'أحفظ رقم التليفون.'],
      ['sich etwas vorstellen', 'يتخيّل', 'ich stelle mir … vor', 'Ich stelle **mir** das schwierig vor.', 'أتخيّل أن هذا صعب.'],
      ['sich etwas brechen', 'تنكسر له …', 'ich breche mir …', 'Er hat **sich** das Bein gebrochen.', 'كُسرت رجله.'],
      ['sich etwas verletzen', 'يصيب …', 'ich verletze mir …', 'Ich habe **mir** die Hand verletzt.', 'أصبت يدي.'],
      ['sich etwas leihen', 'يستعير', 'ich leihe mir …', 'Ich leihe **mir** ein Buch.', 'أستعير كتابًا.'],
      ['sich etwas aussuchen', 'يختار', 'ich suche mir … aus', 'Such **dir** einen Platz aus!', 'اختر لك مكانًا!'],
      ['sich etwas holen', 'يُحضر لنفسه', 'ich hole mir …', 'Ich hole **mir** ein Glas Wasser.', 'أُحضر لنفسي كوب ماء.'],
      ['sich die Haare schneiden lassen', 'يقصّ شعره (عند الحلاق)', 'ich lasse mir …', 'Ich lasse **mir** die Haare schneiden.', 'سأقصّ شعري عند الحلاق.'],
      ['sich Zeit nehmen', 'يأخذ وقته', 'ich nehme mir Zeit', 'Nimm **dir** Zeit für die Prüfung!', 'خذ وقتك في الامتحان!']
    ],
    b1: [
      ['sich etwas leisten', 'يقدر على تكلفة', 'ich leiste mir …', 'Ich kann **mir** keine teure Wohnung leisten.', 'لا أستطيع تحمّل تكلفة شقة غالية.'],
      ['sich etwas überlegen', 'يفكّر في', 'ich überlege mir …', 'Ich überlege **mir** das noch.', 'سأفكّر في ذلك أكثر.'],
      ['sich etwas vornehmen', 'ينوي', 'ich nehme mir … vor', 'Ich habe **mir** vorgenommen, mehr Sport zu machen.', 'نويت أن أمارس رياضة أكثر.'],
      ['sich etwas ausdenken', 'يخترع / يؤلّف', 'ich denke mir … aus', 'Er hat **sich** eine Geschichte ausgedacht.', 'ألّف قصة.'],
      ['sich etwas erlauben', 'يسمح لنفسه', 'ich erlaube mir …', 'Ich erlaube **mir**, Sie zu korrigieren.', 'أسمح لنفسي أن أصحّحك.'],
      ['sich etwas abgewöhnen', 'يتخلّص من عادة', 'ich gewöhne mir … ab', 'Ich gewöhne **mir** das Rauchen ab.', 'أترك التدخين.'],
      ['sich etwas angewöhnen', 'يعتاد على', 'ich gewöhne mir … an', 'Ich habe **mir** angewöhnt, früh aufzustehen.', 'تعوّدت أن أستيقظ مبكرًا.'],
      ['sich etwas aneignen', 'يكتسب', 'ich eigne mir … an', 'Sie hat **sich** viel Wissen angeeignet.', 'اكتسبت معرفة كثيرة.'],
      ['sich Sorgen machen', 'يقلق', 'ich mache mir Sorgen', 'Ich mache **mir** Sorgen um meine Mutter.', 'أنا قلق على أمي.'],
      ['sich Mühe geben', 'يبذل جهدًا', 'ich gebe mir Mühe', 'Ich gebe **mir** viel Mühe.', 'أبذل جهدًا كبيرًا.'],
      ['sich etwas einbilden', 'يتوهّم', 'ich bilde mir … ein', 'Das bildest du **dir** nur ein.', 'أنت تتوهّم ذلك فقط.'],
      ['sich etwas gönnen', 'يدلّل نفسه بـ', 'ich gönne mir …', 'Heute gönne ich **mir** ein gutes Essen.', 'اليوم أدلّل نفسي بأكلة حلوة.'],
      ['sich etwas notieren', 'يدوّن', 'ich notiere mir …', 'Ich notiere **mir** den Termin.', 'أدوّن الموعد.'],
      ['sich etwas zutrauen', 'يثق في قدرته على', 'ich traue mir … zu', 'Ich traue **mir** die Prüfung zu.', 'أثق أنني أقدر على الامتحان.'],
      ['sich etwas verbitten (C1)', 'يرفض بشدّة', 'ich verbitte mir …', 'Ich verbitte **mir** diesen Ton!', 'لا أقبل هذه النبرة!']
    ]
  },

  // [Verb, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['sich waschen', 'يغتسل', 'Ich wasche **mich**. / Ich wasche **mir** das Gesicht.', 'أغتسل. / أغسل وجهي.', '', 'Akk. / Dat.'],
    ['sich anziehen', 'يلبس', 'Ich ziehe **mich** an. / Ich ziehe **mir** den Mantel an.', 'ألبس. / ألبس المعطف.', '', 'Akk. / Dat.'],
    ['sich ausziehen', 'يخلع', 'Du ziehst **dich** aus. / Du ziehst **dir** die Schuhe aus.', 'تخلع ملابسك. / تخلع حذاءك.', '', 'Akk. / Dat.'],
    ['sich kämmen', 'يمشّط', 'Ich kämme **mich**. / Ich kämme **mir** die Haare.', 'أمشّط. / أمشّط شعري.', '', 'Akk. / Dat.'],
    ['sich abtrocknen', 'ينشّف', 'Ich trockne **mich** ab. / Ich trockne **mir** die Hände ab.', 'أنشّف جسمي. / أنشّف يديّ.', '', 'Akk. / Dat.'],
    ['sich verletzen', 'يُصاب', 'Ich habe **mich** verletzt. / Ich habe **mir** das Knie verletzt.', 'أُصبت. / أصبت ركبتي.', '', 'Akk. / Dat.'],
    ['sich rasieren', 'يحلق', 'Er rasiert **sich**. / Ich rasiere **mir** den Bart.', 'يحلق. / أحلق ذقني.', '', 'Akk. / Dat.'],
    ['sich schminken', 'تضع مكياج', 'Ich schminke **mich**. / Ich schminke **mir** die Augen.', 'أضع مكياج. / أضع مكياج للعينين.', '', 'Akk. / Dat.'],
    ['sich vorstellen', 'يقدّم نفسه / يتخيّل', 'Ich stelle **mich** vor. / Ich stelle **mir** das vor.', 'أقدّم نفسي. / أتخيّل ذلك.', '', 'معنيان مختلفان'],
    ['sich überlegen', 'يفكّر', 'Ich überlege **mir** eine Lösung.', 'أفكّر في حل.', '', 'immer Dat.'],
    ['sich freuen', 'يفرح', 'Ich freue **mich** auf den Urlaub.', 'أنا متشوّق للإجازة.', '', 'immer Akk.'],
    ['sich beeilen', 'يستعجل', 'Ich muss **mich** beeilen.', 'لازم أستعجل.', '', 'immer Akk.']
  ],
  praepHinweis: 'sich vorstellen له معنيان، فمع mich يعني أقدّم نفسي، ومع mir يعني أتخيّل.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'mich oder mir?', ar: 'اختر الضمير', niveau: 'B1', items: [
      { s: 'Ich wasche ___.', o: ['mich', 'mir'], a: 0, w: 'kein Akkusativ-Objekt.' },
      { s: 'Ich wasche ___ die Hände.', o: ['mir', 'mich'], a: 0, w: 'die Hände = Akkusativ.' },
      { s: 'Ich ziehe ___ den Pullover an.', o: ['mir', 'mich'], a: 0, w: 'den Pullover = Akkusativ.' },
      { s: 'Ich ziehe ___ schnell an.', o: ['mich', 'mir'], a: 0, w: 'kein Objekt.' },
      { s: 'Ich freue ___ auf den Urlaub.', o: ['mich', 'mir'], a: 0, w: 'auf + Akkusativ ist kein Objekt.' },
      { s: 'Ich wünsche ___ ein neues Handy.', o: ['mir', 'mich'], a: 0, w: 'ein neues Handy = Akkusativ.' },
      { s: 'Ich stelle ___ vor: Ich heiße Omar.', o: ['mich', 'mir'], a: 0, w: 'sich vorstellen = يقدّم نفسه.' },
      { s: 'Ich kann ___ das nicht vorstellen.', o: ['mir', 'mich'], a: 0, w: 'sich etwas vorstellen = يتخيّل.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'dich oder dir?', ar: 'اختر الضمير', niveau: 'B1', items: [
      { s: 'Putz ___ die Zähne!', o: ['dir', 'dich'], a: 0, w: 'die Zähne = Akkusativ.' },
      { s: 'Beeil ___!', o: ['dich', 'dir'], a: 0, w: 'kein Objekt.' },
      { s: 'Hast du ___ wehgetan?', o: ['dir', 'dich'], a: 0, w: 'wehtun + Dativ.' },
      { s: 'Merk ___ die Nummer!', o: ['dir', 'dich'], a: 0, w: 'die Nummer = Akkusativ.' },
      { s: 'Hast du ___ erkältet?', o: ['dich', 'dir'], a: 0, w: 'sich erkälten ← Akkusativ.' },
      { s: 'Nimm ___ noch ein Stück!', o: ['dir', 'dich'], a: 0, w: 'ein Stück = Akkusativ.' },
      { s: 'Hast du ___ schon entschieden?', o: ['dich', 'dir'], a: 0, w: 'kein Objekt.' },
      { s: 'Sieh ___ den Film an!', o: ['dir', 'dich'], a: 0, w: 'den Film = Akkusativ.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze das Reflexivpronomen', ar: 'اكتب الضمير المناسب', niveau: 'B1', items: [
      { s: 'Wir putzen ___ die Zähne.', a: ['uns'], w: 'wir ← uns.' },
      { s: 'Er kauft ___ ein neues Auto.', a: ['sich'], w: 'er ← sich.' },
      { s: 'Ich mache ___ einen Kaffee.', a: ['mir'], w: 'ich + Objekt ← mir.' },
      { s: 'Ihr wascht ___ die Hände.', a: ['euch'], w: 'ihr ← euch.' },
      { s: 'Du solltest ___ das gut überlegen.', a: ['dir'], w: 'du + Objekt ← dir.' },
      { s: 'Die Kinder ziehen ___ die Schuhe aus.', a: ['sich'], w: 'sie ← sich.' },
      { s: 'Ich habe ___ den Fuß verletzt.', a: ['mir'], w: 'den Fuß = Akkusativ.' },
      { s: 'Kannst du ___ das merken?', a: ['dir'], w: 'das = Akkusativ.' }
    ] },
    { id: 'u4', typ: 'sortieren', titel: 'Akkusativ oder Dativ?', ar: 'صنّف الجمل', niveau: 'B1',
      gruppen: ['Akkusativ (mich)', 'Dativ (mir)'], items: [
      { s: 'Ich dusche *…*.', a: 0, w: 'mich.' },
      { s: 'Ich putze *…* die Zähne.', a: 1, w: 'mir.' },
      { s: 'Ich ärgere *…* über den Lärm.', a: 0, w: 'mich.' },
      { s: 'Ich leiste *…* einen Urlaub.', a: 1, w: 'mir.' },
      { s: 'Ich setze *…* auf den Stuhl.', a: 0, w: 'mich.' },
      { s: 'Ich sehe *…* die Fotos an.', a: 1, w: 'mir.' },
      { s: 'Ich interessiere *…* für Musik.', a: 0, w: 'mich.' },
      { s: 'Ich notiere *…* die Adresse.', a: 1, w: 'mir.' },
      { s: 'Ich erhole *…* am Meer.', a: 0, w: 'mich.' },
      { s: 'Ich mache *…* Sorgen.', a: 1, w: 'mir.' }
    ] },
    { id: 'u5', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'B1', items: [
      { w: ['Ich', 'wasche', 'mir', 'die', 'Hände'], p: '.', alt: [], ar: 'أغسل يديّ.', g: 'Verb + mir + Objekt.' },
      { w: ['Morgen', 'sehe', 'ich', 'mir', 'die', 'Wohnung', 'an'], p: '.', alt: [['Ich', 'sehe', 'mir', 'morgen', 'die', 'Wohnung', 'an']], ar: 'غدًا سأعاين الشقة.', g: 'sich etwas ansehen.' },
      { w: ['Ich', 'kann', 'mir', 'kein', 'Auto', 'leisten'], p: '.', alt: [], ar: 'لا أستطيع تحمّل تكلفة سيارة.', g: 'Modalverb … leisten.' },
      { w: ['Was', 'wünschst', 'du', 'dir', 'zum', 'Geburtstag'], p: '?', alt: [], ar: 'ماذا تتمنّى في عيد ميلادك؟', g: 'W-Frage.' },
      { w: ['Ich', 'mache', 'mir', 'Sorgen', 'um', 'dich'], p: '.', alt: [], ar: 'أنا قلق عليك.', g: 'sich Sorgen machen um.' },
      { w: ['Gestern', 'hat', 'sich', 'mein', 'Sohn', 'das', 'Bein', 'gebrochen'], p: '.', alt: [['Gestern', 'hat', 'mein', 'Sohn', 'sich', 'das', 'Bein', 'gebrochen'], ['Mein', 'Sohn', 'hat', 'sich', 'gestern', 'das', 'Bein', 'gebrochen']], ar: 'أمس كُسرت رجل ابني.', g: 'sich vor dem Nomen-Subjekt.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الضمير الخطأ', niveau: 'B1', items: [
      { s: 'Ich putze mich jeden Morgen die Zähne.', f: 2, k: 'mir', w: 'die Zähne ← mir.' },
      { s: 'Ich freue mir sehr auf die Ferien.', f: 2, k: 'mich', w: 'kein Objekt ← mich.' },
      { s: 'Kannst du dich das vorstellen?', f: 2, k: 'dir', w: 'das ← dir.' },
      { s: 'Ich wünsche mich ein Fahrrad.', f: 2, k: 'mir', w: 'ein Fahrrad ← mir.' },
      { s: 'Du musst dir beeilen, der Bus kommt.', f: 2, k: 'dich', w: 'sich beeilen ← dich.' },
      { s: 'Ich habe mich die Hand verletzt.', f: 2, k: 'mir', w: 'die Hand ← mir.' },
      { s: 'Wir wünschen sich einen langen Urlaub.', f: 2, k: 'uns', w: 'wir ← uns.' },
      { s: 'Ihr müsst sich jetzt beeilen.', f: 2, k: 'euch', w: 'ihr ← euch.' }
    ] },
    { id: 'u7', typ: 'mc', titel: 'Pronomen-Kombination (B2)', ar: 'ضمير + ضمير', niveau: 'B2', items: [
      { s: 'Die Haare? Ich kämme ___ gleich.', o: ['sie mir', 'mir sie', 'mich sie'], a: 0, w: 'Akkusativ-Pronomen zuerst.' },
      { s: 'Das Buch? Ich kaufe ___ morgen.', o: ['es mir', 'mir es', 'es mich'], a: 0, w: 'es mir.' },
      { s: 'Den Film? Ich sehe ___ heute an.', o: ['ihn mir', 'mir ihn', 'mich ihn'], a: 0, w: 'ihn mir.' },
      { s: 'Die Nummer? Merk ___ gut!', o: ['sie dir', 'dir sie', 'dich sie'], a: 0, w: 'sie dir.' },
      { s: 'Die Schuhe? Zieh ___ aus!', o: ['sie dir', 'dir sie', 'sie dich'], a: 0, w: 'sie dir.' },
      { s: 'Das Auto? Er kann ___ nicht leisten.', o: ['es sich', 'sich es', 'es ihm'], a: 0, w: 'es sich.' }
    ] },
    { id: 'u8', typ: 'luecke', titel: 'Im Alltag', ar: 'جمل من الحياة اليومية', niveau: 'B1', items: [
      { s: 'Vor dem Essen wasche ich ___ die Hände.', a: ['mir'], w: 'die Hände ← mir.' },
      { s: 'Nach dem Duschen trockne ich ___ ab.', a: ['mich'], w: 'kein Objekt ← mich.' },
      { s: 'Es ist kalt. Zieh ___ eine Jacke an!', a: ['dir'], w: 'eine Jacke ← dir.' },
      { s: 'Im Ramadan nehme ich ___ viel Zeit für die Familie.', a: ['mir'], w: 'Zeit ← mir.' },
      { s: 'Ich kann ___ kein Leben ohne meine Familie vorstellen.', a: ['mir'], w: 'kein Leben ← mir.' },
      { s: 'Wann hast du ___ das letzte Mal die Haare schneiden lassen?', a: ['dir'], w: 'die Haare ← dir.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Ein Morgen in Kairo', ar: 'صباح في القاهرة', niveau: 'B1', stimme: 'm',
      saetze: [
        'Jeden Morgen stehe ich um sechs Uhr auf und dusche **mich**.',
        'Danach putze ich **mir** die Zähne und rasiere **mir** den Bart.',
        'Meine kleine Tochter wäscht **sich** auch schon allein die Hände und das Gesicht.',
        'Dann ziehen wir **uns** an, und ich mache **mir** einen starken Kaffee.',
        'Meine Frau sagt immer: „Nimm **dir** Zeit zum Frühstücken!“',
        'Aber ich muss **mich** beeilen, denn der Verkehr in Kairo ist morgens schrecklich.',
        'Im Auto höre ich **mir** die Nachrichten im Radio an.',
        'Am Wochenende gönne ich **mir** dann ein langes Frühstück mit Ful und Taamiya.'
      ],
      fragen: [
        { s: 'Was macht er nach dem Duschen?', o: ['Er putzt sich die Zähne.', 'Er macht Sport.', 'Er liest die Zeitung.'], a: 0, w: 'Danach putze ich mir die Zähne.' },
        { s: 'Was macht die Tochter allein?', o: ['Sie wäscht sich die Hände und das Gesicht.', 'Sie macht Frühstück.', 'Sie fährt zur Schule.'], a: 0, w: 'wäscht sich … die Hände und das Gesicht.' },
        { s: 'Warum muss er sich beeilen?', o: ['wegen des Verkehrs', 'wegen des Wetters', 'wegen der Kinder'], a: 0, w: 'der Verkehr in Kairo ist morgens schrecklich.' },
        { s: 'Was hört er sich im Auto an?', o: ['die Nachrichten', 'Musik', 'einen Podcast'], a: 0, w: 'höre ich mir die Nachrichten … an.' }
      ] },
    { id: 'h2', titel: 'Die neue Wohnung', ar: 'الشقة الجديدة', niveau: 'B1', stimme: 'w',
      saetze: [
        'Mein Mann und ich suchen eine neue Wohnung in Hannover.',
        'Gestern haben wir **uns** eine Wohnung in der Südstadt angesehen.',
        'Sie war schön, aber wir können **uns** die Miete leider nicht leisten.',
        'Ich wünsche **mir** eine Wohnung mit Balkon, denn ich liebe Pflanzen.',
        'Mein Mann stellt **sich** eine große Küche vor, weil er gern kocht.',
        'Heute sehen wir **uns** noch zwei Wohnungen an.',
        'Ich habe **mir** alle Adressen und Termine notiert.',
        'Wir müssen **uns** das alles gut überlegen, bevor wir einen Vertrag unterschreiben.'
      ],
      fragen: [
        { s: 'Warum nehmen sie die Wohnung in der Südstadt nicht?', o: ['Die Miete ist zu hoch.', 'Sie ist zu klein.', 'Sie hat keinen Balkon.'], a: 0, w: 'wir können uns die Miete leider nicht leisten.' },
        { s: 'Was wünscht sich die Frau?', o: ['eine Wohnung mit Balkon', 'einen großen Garten', 'eine große Küche'], a: 0, w: 'Ich wünsche mir eine Wohnung mit Balkon.' },
        { s: 'Warum möchte der Mann eine große Küche?', o: ['Er kocht gern.', 'Er hat viele Gäste.', 'Er arbeitet zu Hause.'], a: 0, w: 'weil er gern kocht.' },
        { s: 'Was hat die Frau notiert?', o: ['die Adressen und Termine', 'die Preise', 'die Telefonnummern'], a: 0, w: 'alle Adressen und Termine notiert.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich kämme ___ die Haare.', o: ['mir', 'mich', 'sich'], a: 0, w: 'die Haare ← mir.' },
    { typ: 'mc', s: 'Ich dusche ___ jeden Morgen.', o: ['mich', 'mir', 'sich'], a: 0, w: 'kein Objekt ← mich.' },
    { typ: 'mc', s: 'Du musst ___ die Hände waschen.', o: ['dir', 'dich', 'sich'], a: 0, w: 'die Hände ← dir.' },
    { typ: 'mc', s: 'Er kauft ___ eine Uhr.', o: ['sich', 'ihm', 'mir'], a: 0, w: 'er ← sich.' },
    { typ: 'mc', s: 'Ich kann ___ das nicht leisten.', o: ['mir', 'mich', 'mein'], a: 0, w: 'das ← mir.' },
    { typ: 'mc', s: 'Wir sehen ___ die Pyramiden an.', o: ['uns', 'sich', 'unser'], a: 0, w: 'wir ← uns.' },
    { typ: 'mc', s: 'Freust du ___ auf das Fest?', o: ['dich', 'dir', 'sich'], a: 0, w: 'kein Objekt ← dich.' },
    { typ: 'mc', s: 'Ich habe ___ den Arm gebrochen.', o: ['mir', 'mich', 'meinen'], a: 0, w: 'den Arm ← mir.' },
    { typ: 'mc', s: 'Stell ___ vor: Ich habe gewonnen!', o: ['dir', 'dich', 'sich'], a: 0, w: 'sich etwas vorstellen ← dir.' },
    { typ: 'mc', s: 'Ihr zieht ___ die Mäntel an.', o: ['euch', 'sich', 'uns'], a: 0, w: 'ihr ← euch.' },
    { typ: 'mc', s: 'Ich erkälte ___ oft im Winter.', o: ['mich', 'mir', 'sich'], a: 0, w: 'kein Objekt ← mich.' },
    { typ: 'mc', s: 'Die Nummer? Ich merke ___.', o: ['sie mir', 'mir sie', 'mich sie'], a: 0, w: 'Pronomen-Akkusativ zuerst (B2).' },
    { typ: 'luecke', s: 'Ich wünsche ___ einen ruhigen Urlaub.', a: ['mir'], w: 'einen Urlaub ← mir.' },
    { typ: 'luecke', s: 'Zieh ___ bitte die Schuhe aus!', a: ['dir'], w: 'die Schuhe ← dir.' },
    { typ: 'luecke', s: 'Ich ziehe ___ schnell um.', a: ['mich'], w: 'sich umziehen ohne Objekt ← mich.' },
    { typ: 'luecke', s: 'Hast du ___ den Termin notiert?', a: ['dir'], w: 'den Termin ← dir.' },
    { typ: 'luecke', s: 'Ich mache ___ Sorgen um meinen Sohn.', a: ['mir'], w: 'Sorgen ← mir.' },
    { typ: 'luecke', s: 'Wir putzen ___ die Zähne.', a: ['uns'], w: 'wir ← uns.' },
    { typ: 'luecke', s: 'Ich muss ___ beeilen.', a: ['mich'], w: 'kein Objekt ← mich.' },
    { typ: 'luecke', s: 'Ich gebe ___ große Mühe.', a: ['mir'], w: 'Mühe ← mir.' }
  ]
};
