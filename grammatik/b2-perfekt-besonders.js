/* Grammatiktrainer – Modul Besondere Perfektformen: Modalverben, sehen, hören, lassen (B2–C1)
   Ersatzinfinitiv (doppelter Infinitiv) im Hauptsatz und im Nebensatz; Modalverb als Vollverb (hat gekonnt) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-perfekt-besonders'] = {
  id: 'b2-perfekt-besonders', titel: 'Besondere Perfektformen: Modalverben, sehen, hören, lassen', ar: 'صيغ خاصّة للـ Perfekt: أفعال الكيفية وsehen وhören وlassen', niveau: 'B2–C1',
  intro: 'إذا جاء فعل كيفية (können، müssen …) أو sehen أو hören أو lassen مع فعل آخر في Perfekt، لا نستخدم Partizip II، بل المصدر مرّتين: Ich habe arbeiten müssen. وفي الجملة الفرعية يأتي haben قبل المصدرين. في الكلام نفضّل غالبًا Präteritum: Ich musste arbeiten.',
  tabVerben: ['🔧', 'الأفعال'],
  tabPraep: ['🧩', 'الترتيب'],
  verbenTitel: 'Verben mit doppeltem Infinitiv',
  verbenAr: 'أفعال تأخذ المصدر مرّتين في Perfekt',
  verbenText: 'العمود الثالث: Perfekt مع فعل آخر.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Wortstellung',
  praepAr: 'ترتيب الكلمات في الجملة الرئيسية والفرعية',
  praepSvg: 'modal-klammer',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى Perfekt مع أفعال الكيفية. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Modalverb + Verb im Perfekt', ar: 'فعل كيفية + فعل آخر في Perfekt', svg: 'modal-klammer',
      text: 'haben + مصدر الفعل الأساسي + مصدر فعل الكيفية في آخر الجملة. لا نقول gemusst هنا.',
      bsp: [['Ich **habe** gestern lange **arbeiten müssen**.', 'اضطررت أمس إلى العمل طويلًا.'],
            ['Wir **haben** den Termin leider nicht **einhalten können**.', 'للأسف لم نستطع الالتزام بالموعد.'],
            ['Er **hat** nicht **kommen wollen**.', 'لم يرد أن يأتي.']] },
    { titel: 'Modalverb allein', ar: 'فعل الكيفية وحده', svg: '',
      text: 'إذا كان فعل الكيفية وحده بدون فعل آخر، نستخدم Partizip II العادي: gekonnt، gemusst، gewollt، gedurft، gemocht.',
      bsp: [['Die Aufgabe war schwer, aber ich **habe** es **gekonnt**.', 'كانت المهمّة صعبة، لكنّي استطعت.'],
            ['Das **habe** ich nicht **gewollt**.', 'لم أكن أريد ذلك.']] },
    { titel: 'sehen, hören, lassen', ar: 'sehen وhören وlassen', svg: '',
      text: 'مع فعل آخر تعمل مثل أفعال الكيفية: Ich habe ihn kommen sehen. مع sehen وhören يُسمح أيضًا بـ Partizip II: Ich habe ihn kommen gesehen. مع lassen نستخدم المصدر دائمًا.',
      bsp: [['Ich **habe** das Kind weinen **hören**.', 'سمعت الطفل يبكي.'],
            ['Wir **haben** das Auto reparieren **lassen**.', 'جعلنا أحدًا يصلح السيّارة.'],
            ['Sie **hat** ihre Haare schneiden **lassen**.', 'قصّت شعرها عند الحلّاق.']] },
    { titel: 'Im Nebensatz', ar: 'في الجملة الفرعية', svg: 'nebensatz',
      text: 'في الجملة الفرعية لا يذهب haben إلى النهاية، بل يأتي قبل المصدرين: …, dass ich habe arbeiten müssen.',
      bsp: [['Es tut mir leid, dass ich nicht **habe kommen können**.', 'آسف لأنّي لم أستطع المجيء.'],
            ['Ich weiß, dass er das Auto **hat reparieren lassen**.', 'أعرف أنّه جعل أحدًا يصلح السيّارة.']] },
    { titel: 'Präteritum oder Perfekt?', ar: 'Präteritum أم Perfekt؟', svg: '',
      text: 'مع أفعال الكيفية نستخدم في الكلام والكتابة غالبًا Präteritum لأنّه أسهل: Ich musste arbeiten. Perfekt مع المصدرين يأتي أكثر في النصوص الرسمية وفي امتحان B2/C1.',
      bsp: [['Ich **konnte** gestern nicht kommen. = Ich **habe** gestern nicht **kommen können**.', 'لم أستطع المجيء أمس.'],
            ['Er **musste** zum Arzt gehen. = Er **hat** zum Arzt **gehen müssen**.', 'اضطرّ إلى الذهاب إلى الطبيب.']] }
  ],

  tabellen: [
    { titel: 'Drei Satzarten', ar: 'ثلاثة أنواع من الجمل',
      kopf: ['Satzart', 'Beispiel'],
      zeilen: [['Präteritum', 'Ich musste gestern arbeiten.'], ['Perfekt, Hauptsatz', 'Ich habe gestern arbeiten müssen.'], ['Perfekt, Nebensatz', '…, weil ich gestern habe arbeiten müssen.'], ['Modalverb allein', 'Ich habe es nicht gekonnt.'], ['Futur, Nebensatz', '…, dass ich morgen werde arbeiten müssen.']] },
    { titel: 'Partizip II oder Infinitiv?', ar: 'Partizip II أم المصدر؟',
      kopf: ['Verb', 'allein', 'mit Verb'],
      zeilen: [['können', 'hat gekonnt', 'hat schwimmen können'], ['müssen', 'hat gemusst', 'hat gehen müssen'], ['wollen', 'hat gewollt', 'hat helfen wollen'], ['dürfen', 'hat gedurft', 'hat bleiben dürfen'], ['lassen', 'hat gelassen', 'hat reparieren lassen'], ['sehen', 'hat gesehen', 'hat kommen sehen / gesehen'], ['hören', 'hat gehört', 'hat singen hören / gehört']] }
  ],

  // [Verb, Arabisch, Perfekt mit Verb, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['können', 'يستطيع', 'hat … können', 'Ich **habe** leider nicht früher **kommen können**.', 'للأسف لم أستطع المجيء مبكّرًا.'],
      ['müssen', 'يجب', 'hat … müssen', 'Wir **haben** lange **warten müssen**.', 'اضطررنا إلى الانتظار طويلًا.'],
      ['wollen', 'يريد', 'hat … wollen', 'Sie **hat** schon immer Ärztin **werden wollen**.', 'كانت تريد دائمًا أن تصبح طبيبة.'],
      ['dürfen', 'يُسمح له', 'hat … dürfen', 'Als Kind **habe** ich nicht lange **fernsehen dürfen**.', 'في طفولتي لم يُسمح لي بمشاهدة التلفاز طويلًا.'],
      ['lassen', 'يجعل / يترك', 'hat … lassen', 'Ich **habe** meinen Pass verlängern **lassen**.', 'جدّدت جواز سفري (عن طريق الجهة المختصّة).'],
      ['sollen', 'يُطلب منه', 'hat … sollen', 'Er **hat** das Formular ausfüllen **sollen**.', 'كان مطلوبًا منه ملء الاستمارة.']
    ],
    b2: [
      ['sehen', 'يرى', 'hat … sehen', 'Ich **habe** ihn aus dem Haus gehen **sehen**.', 'رأيته يخرج من البيت.'],
      ['hören', 'يسمع', 'hat … hören', 'Wir **haben** die Nachbarn streiten **hören**.', 'سمعنا الجيران يتشاجرون.'],
      ['lassen (erlauben)', 'يسمح', 'hat … lassen', 'Die Eltern **haben** sie allein reisen **lassen**.', 'سمح لها والداها بالسفر وحدها.'],
      ['lassen (liegen)', 'ينسى / يترك', 'hat … liegen lassen', 'Ich **habe** meinen Schirm im Bus liegen **lassen**.', 'نسيت مظلّتي في الحافلة.'],
      ['können (Nebensatz)', 'يستطيع', 'dass … hat … können', 'Schade, dass du nicht **hast mitkommen können**.', 'خسارة أنّك لم تستطع المجيء معنا.'],
      ['müssen (Nebensatz)', 'يجب', 'weil … hat … müssen', 'Er ist müde, weil er nachts **hat arbeiten müssen**.', 'هو متعب لأنّه اضطرّ إلى العمل ليلًا.'],
      ['brauchen … zu', 'يحتاج', 'hat … zu … brauchen', 'Du **hast** nicht zu warten **brauchen**.', 'لم تكن بحاجة إلى الانتظار.']
    ]
  },

  // [Muster, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Hauptsatz', 'haben … + مصدر + مصدر', 'Ich habe gehen müssen.', 'اضطررت إلى الذهاب.', '1️⃣', 'Modalverb ganz am Ende'],
    ['Nebensatz', 'haben + مصدر + مصدر', '…, dass ich habe gehen müssen.', '… أنّي اضطررت إلى الذهاب.', '2️⃣', 'haben vor den Infinitiven'],
    ['allein', 'Partizip II', 'Ich habe es gemusst.', 'كان يجب عليّ ذلك.', '3️⃣', 'ohne zweites Verb'],
    ['lassen', 'دائمًا مصدر', 'Ich habe es machen lassen.', 'جعلت أحدًا يفعله.', '✂️', 'nie gelassen mit Verb'],
    ['sehen / hören', 'مصدر أو Partizip', 'Ich habe ihn kommen sehen / gesehen.', 'رأيته قادمًا.', '👀', 'beides korrekt']
  ],
  praepHinweis: 'في الجملة الفرعية: haben يأتي قبل المصدرين، وليس في النهاية. …, weil ich habe arbeiten müssen.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Form ist richtig?', ar: 'أيّ شكل صحيح؟', niveau: 'B2', items: [
      { s: 'Ich habe gestern nicht schlafen ___.', o: ['können', 'gekonnt', 'kann'], a: 0, w: 'mit Verb ← Infinitiv.' },
      { s: 'Das habe ich nicht ___.', o: ['gewollt', 'wollen', 'will'], a: 0, w: 'allein ← Partizip II.' },
      { s: 'Wir haben die Heizung reparieren ___.', o: ['lassen', 'gelassen', 'lässt'], a: 0, w: 'lassen mit Verb ← Infinitiv.' },
      { s: 'Sie hat das Auto nicht fahren ___.', o: ['dürfen', 'gedurft', 'darf'], a: 0, w: 'mit Verb ← Infinitiv.' },
      { s: 'Ich habe Deutsch lernen ___, weil ich in Köln arbeite.', o: ['müssen', 'gemusst', 'musste'], a: 0, w: 'mit Verb ← Infinitiv.' },
      { s: 'Er wollte mitkommen, aber er hat nicht ___.', o: ['gedurft', 'dürfen', 'durfte'], a: 0, w: 'allein ← Partizip II.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Wortstellung im Nebensatz', ar: 'الترتيب في الجملة الفرعية', niveau: 'B2', items: [
      { s: 'Es tut mir leid, dass ich nicht ___.', o: ['habe kommen können', 'kommen können habe', 'kommen habe können'], a: 0, w: 'haben vor den Infinitiven.' },
      { s: 'Sie ist traurig, weil sie nicht ___.', o: ['hat mitfahren dürfen', 'mitfahren dürfen hat', 'hat mitfahren gedurft'], a: 0, w: 'hat + Infinitiv + Infinitiv.' },
      { s: 'Ich weiß nicht, ob er den Pass ___.', o: ['hat verlängern lassen', 'verlängern lassen hat', 'verlängern hat lassen'], a: 0, w: 'hat vor den Infinitiven.' },
      { s: 'Er ist müde, weil er lange ___.', o: ['hat arbeiten müssen', 'arbeiten müssen hat', 'arbeiten hat gemusst'], a: 0, w: 'hat + arbeiten müssen.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Präteritum → Perfekt', ar: 'من Präteritum إلى Perfekt', niveau: 'B2', items: [
      { s: 'Ich musste lange warten. = Ich habe lange warten ___.', a: ['müssen'], w: 'Infinitiv.' },
      { s: 'Er konnte nicht kommen. = Er ___ nicht kommen können.', a: ['hat'], w: 'haben.' },
      { s: 'Wir ließen das Dach reparieren. = Wir haben das Dach reparieren ___.', a: ['lassen'], w: 'Infinitiv.' },
      { s: 'Sie wollte helfen. = Sie hat helfen ___.', a: ['wollen'], w: 'Infinitiv.' },
      { s: 'Ich hörte ihn singen. = Ich habe ihn singen ___.', a: ['hören', 'gehört'], w: 'hören oder gehört.' },
      { s: 'Du durftest nicht bleiben. = Du ___ nicht bleiben dürfen.', a: ['hast'], w: 'du hast.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Ich', 'habe', 'meinen', 'Schlüssel', 'zu', 'Hause', 'liegen', 'lassen'], p: '.', alt: [], ar: 'نسيت مفتاحي في البيت.', g: 'liegen lassen.' },
      { w: ['Wir', 'haben', 'das', 'Spiel', 'nicht', 'sehen', 'können'], p: '.', alt: [], ar: 'لم نستطع مشاهدة المباراة.', g: 'Modalverb am Ende.' },
      { w: ['Schade,', 'dass', 'du', 'nicht', 'hast', 'kommen', 'können'], p: '.', alt: [], ar: 'خسارة أنّك لم تستطع المجيء.', g: 'Nebensatz: hast vor den Infinitiven.' },
      { w: ['Sie', 'hat', 'sich', 'die', 'Haare', 'schneiden', 'lassen'], p: '.', alt: [], ar: 'قصّت شعرها عند الحلّاق.', g: 'lassen + Infinitiv.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Ich habe gestern arbeiten gemusst.', f: 4, k: 'müssen', w: 'mit Verb ← Infinitiv.' },
      { s: 'Wir haben das Auto waschen gelassen.', f: 5, k: 'lassen', w: 'lassen + Verb ← Infinitiv.' },
      { s: 'Er hat das nicht können.', f: 4, k: 'gekonnt', w: 'allein ← Partizip II.' },
      { s: 'Sie hat gestern nicht kommen gedurft.', f: 5, k: 'dürfen', w: 'mit Verb ← Infinitiv.' },
      { s: 'Ich habe dich nicht anrufen gewollt.', f: 5, k: 'wollen', w: 'mit Verb ← Infinitiv.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Eine Entschuldigung', ar: 'اعتذار', niveau: 'B2', stimme: 'w',
      saetze: [
        'Liebe Sara, es tut mir sehr leid, dass ich gestern nicht zu deiner Feier **habe kommen können**.',
        'Mein Sohn war krank, und ich **habe** mit ihm zum Arzt **gehen müssen**.',
        'Danach **habe** ich ihn nicht allein zu Hause **lassen wollen**.',
        'Ich **habe** dich auch nicht **anrufen können**, weil mein Handy kaputt war.',
        'Ich **habe** es schon reparieren **lassen** und melde mich bald.'
      ],
      fragen: [
        { s: 'Warum konnte die Frau nicht zur Feier kommen?', o: ['Ihr Sohn war krank.', 'Sie musste arbeiten.', 'Sie war im Urlaub.'], a: 0, w: 'Ihr Sohn war krank.' },
        { s: 'Wohin musste sie gehen?', o: ['zum Arzt', 'zur Arbeit', 'zur Schule'], a: 0, w: 'zum Arzt.' },
        { s: 'Warum hat sie nicht angerufen?', o: ['Ihr Handy war kaputt.', 'Sie hatte keine Zeit.', 'Sie hatte die Nummer nicht.'], a: 0, w: 'Das Handy war kaputt.' },
        { s: 'Was hat sie mit dem Handy gemacht?', o: ['Sie hat es reparieren lassen.', 'Sie hat ein neues gekauft.', 'Sie hat es verloren.'], a: 0, w: 'reparieren lassen.' }
      ] },
    { id: 'h2', titel: 'Kindheit in Assiut', ar: 'طفولة في أسيوط', niveau: 'B2', stimme: 'm',
      saetze: [
        'Als Kind in Assiut **habe** ich nicht viel **fernsehen dürfen**.',
        'Mein Vater **hat** mich jeden Tag Hausaufgaben machen **lassen**.',
        'Am Abend **habe** ich oft meine Mutter in der Küche singen **hören**.',
        'Ich **habe** immer Ingenieur **werden wollen**.',
        'Heute bin ich froh, dass ich so viel **habe lernen müssen**.'
      ],
      fragen: [
        { s: 'Was durfte der Mann als Kind nicht oft?', o: ['fernsehen', 'draußen spielen', 'lesen'], a: 0, w: 'nicht viel fernsehen.' },
        { s: 'Was hat der Vater jeden Tag verlangt?', o: ['Hausaufgaben', 'Sport', 'Hilfe im Garten'], a: 0, w: 'Hausaufgaben machen lassen.' },
        { s: 'Wen hat er am Abend singen hören?', o: ['seine Mutter', 'seine Schwester', 'seinen Vater'], a: 0, w: 'seine Mutter.' },
        { s: 'Was wollte er werden?', o: ['Ingenieur', 'Arzt', 'Lehrer'], a: 0, w: 'Ingenieur.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich habe gestern nicht kommen ___.', o: ['können', 'gekonnt', 'konnte'], a: 0, w: 'Infinitiv.' },
    { typ: 'mc', s: 'Das haben wir nicht ___.', o: ['gewusst', 'wissen', 'wusste'], a: 0, w: 'wissen ist kein Modalverb.' },
    { typ: 'mc', s: 'Er hat das Fenster reparieren ___.', o: ['lassen', 'gelassen', 'ließ'], a: 0, w: 'lassen + Verb.' },
    { typ: 'mc', s: 'Ich habe es einfach nicht ___.', o: ['gekonnt', 'können', 'kann'], a: 0, w: 'allein ← Partizip II.' },
    { typ: 'mc', s: '…, weil wir lange ___.', o: ['haben warten müssen', 'warten müssen haben', 'warten haben gemusst'], a: 0, w: 'Nebensatz.' },
    { typ: 'mc', s: 'Sie hat mich nicht gehen ___.', o: ['lassen', 'gelassen', 'lässt'], a: 0, w: 'lassen + Verb.' },
    { typ: 'mc', s: 'Ich habe ihn im Park laufen ___.', o: ['sehen', 'gesieht', 'sah'], a: 0, w: 'sehen + Verb ← Infinitiv.' },
    { typ: 'mc', s: 'Wir ___ den Vertrag unterschreiben müssen.', o: ['haben', 'sind', 'hatten müssen'], a: 0, w: 'haben.' },
    { typ: 'mc', s: 'Es tut mir leid, dass ich dir nicht ___.', o: ['habe helfen können', 'helfen können habe', 'helfen gekonnt habe'], a: 0, w: 'Nebensatz.' },
    { typ: 'mc', s: 'Er hat seine Tasche im Zug liegen ___.', o: ['lassen', 'gelassen', 'gelegen'], a: 0, w: 'liegen lassen.' },
    { typ: 'mc', s: 'Ich ___ als Kind nicht allein ausgehen dürfen.', o: ['habe', 'bin', 'hatte gedurft'], a: 0, w: 'Modalverben ← haben.' },
    { typ: 'mc', s: 'Präteritum von „Ich habe gehen müssen.“', o: ['Ich musste gehen.', 'Ich muss gehen.', 'Ich müsste gehen.'], a: 0, w: 'musste.' },
    { typ: 'luecke', s: 'Wir haben die Wohnung streichen ___. (lassen)', a: ['lassen'], w: 'Infinitiv.' },
    { typ: 'luecke', s: 'Sie hat nicht mitkommen ___. (wollen)', a: ['wollen'], w: 'Infinitiv.' },
    { typ: 'luecke', s: 'Das habe ich nicht ___. (wollen, allein)', a: ['gewollt'], w: 'Partizip II.' },
    { typ: 'luecke', s: 'Ich habe die Kinder lachen ___. (hören)', a: ['hören', 'gehört'], w: 'hören oder gehört.' },
    { typ: 'luecke', s: 'Er ___ zum Zahnarzt gehen müssen. (haben)', a: ['hat'], w: 'hat.' },
    { typ: 'luecke', s: '…, weil sie früh ___ aufstehen müssen. (haben)', a: ['hat'], w: 'Nebensatz: hat vor den Infinitiven.' },
    { typ: 'luecke', s: 'Du hast nicht bleiben ___. (dürfen)', a: ['dürfen'], w: 'Infinitiv.' },
    { typ: 'luecke', s: 'Ich habe den Arzt nicht erreichen ___. (können)', a: ['können'], w: 'Infinitiv.' }
  ]
};
