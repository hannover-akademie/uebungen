/* Grammatiktrainer – Modul Irgend… (B2)
   irgendwer/irgendjemand, irgendetwas/irgendwas, irgendwo/irgendwohin/irgendwoher, irgendwann, irgendwie, irgendein-/irgendwelche, irgendeiner (Pronomen), irgendwas; Bedeutung: egal wer/was/wo; Gegenteil: niemand/nichts/nirgends/nie */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-irgend'] = {
  id: 'b2-irgend', titel: 'Irgend…', ar: 'كلمات irgend', niveau: 'B2',
  intro: 'irgend- تعني: لا نعرف بالضبط، أو لا يهمّ: irgendwer (شخص ما)، irgendwas (شيء ما)، irgendwo (في مكان ما)، irgendwann (في وقت ما)، irgendwie (بطريقة ما)، irgendein (أيّ واحد). وعكسها كلمات النفي: niemand، nichts، nirgends، nie.',
  tabVerben: ['❓', 'الكلمات'],
  tabPraep: ['↔️', 'irgend ↔ نفي'],
  verbenTitel: 'Wörter mit irgend-',
  verbenAr: 'كلمات مع irgend-',
  verbenText: 'العمود الثالث: السؤال الذي تجيب عنه.',
  verbenSuche: 'Wort suchen … · ابحث عن كلمة',
  praepTitel: 'irgend… und das Gegenteil',
  praepAr: 'irgend… وعكسها',
  praepSvg: 'negation',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى كلمات irgend. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Personen und Sachen', ar: 'أشخاص وأشياء', svg: '',
      text: 'irgendwer / irgendjemand = شخص ما (لا نعرف من). irgendetwas / irgendwas = شيء ما. في الكلام اليومي نقول أيضًا: wer وwas (Ist da wer?).',
      bsp: [['**Irgendjemand** hat meinen Stift genommen.', 'أخذ أحدٌ ما قلمي.'],
            ['Ich möchte **irgendwas** Süßes essen.', 'أريد أن آكل شيئًا حلوًا ما.']] },
    { titel: 'Ort, Zeit, Art', ar: 'المكان والزمان والطريقة', svg: 'wo-wohin',
      text: 'irgendwo = في مكان ما، irgendwohin = إلى مكان ما، irgendwoher = من مكان ما، irgendwann = في وقت ما، irgendwie = بطريقة ما.',
      bsp: [['Meine Brille liegt **irgendwo** im Wohnzimmer.', 'نظّارتي موجودة في مكان ما في الصالة.'],
            ['**Irgendwann** möchte ich nach Japan reisen.', 'في وقت ما أريد السفر إلى اليابان.'],
            ['Wir schaffen das **irgendwie**.', 'سننجز ذلك بطريقة ما.']] },
    { titel: 'irgendein / irgendwelche', ar: 'irgendein وirgendwelche', svg: 'artikel-wahl',
      text: 'irgendein + اسم مفرد (أيّ واحد، لا يهمّ). يتصرّف مثل ein. في الجمع: irgendwelche.',
      bsp: [['Gib mir **irgendein** Buch, ich will nur lesen.', 'أعطني أيّ كتاب، أريد أن أقرأ فقط.'],
            ['Hast du **irgendwelche** Fragen?', 'هل عندك أيّ أسئلة؟']] },
    { titel: 'irgendeiner als Pronomen', ar: 'irgendeiner كضمير', svg: 'poss-endungen',
      text: 'بدون اسم: irgendeiner (مذكّر)، irgendeine (مؤنّث)، irgendeins (محايد). مثل einer / eine / eins.',
      bsp: [['Welchen Stift willst du? – **Irgendeinen**.', 'أيّ قلم تريد؟ – أيّ واحد.'],
            ['**Irgendeiner** wird uns schon helfen.', 'سيساعدنا أحد ما بالتأكيد.']] },
    { titel: 'Gegenteil', ar: 'العكس', svg: 'negation',
      text: 'في السؤال نستخدم irgend-، وفي الجواب السلبيّ كلمة النفي.',
      bsp: [['Hast du **irgendwo** meinen Schlüssel gesehen? – Nein, **nirgends**.', 'هل رأيت مفتاحي في أيّ مكان؟ – لا، لم أره في أيّ مكان.'],
            ['Hat **irgendwer** angerufen? – Nein, **niemand**.', 'هل اتّصل أحد؟ – لا، لا أحد.']] }
  ],

  tabellen: [
    { titel: 'irgend… im Überblick', ar: 'كلمات irgend',
      kopf: ['Frage', 'irgend…', 'Arabisch', 'Gegenteil'],
      zeilen: [['wer?', 'irgendwer / irgendjemand', 'شخص ما', 'niemand'], ['was?', 'irgendetwas / irgendwas', 'شيء ما', 'nichts'], ['wo?', 'irgendwo', 'في مكان ما', 'nirgends'], ['wohin?', 'irgendwohin', 'إلى مكان ما', 'nirgendwohin'], ['wann?', 'irgendwann', 'في وقت ما', 'nie'], ['wie?', 'irgendwie', 'بطريقة ما', 'auf keinen Fall'], ['welcher?', 'irgendein / irgendwelche', 'أيّ واحد', 'kein']] },
    { titel: 'irgendein dekliniert', ar: 'تصريف irgendein',
      kopf: ['Kasus', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nominativ', 'irgendein', 'irgendeine', 'irgendein', 'irgendwelche'], ['Akkusativ', 'irgendeinen', 'irgendeine', 'irgendein', 'irgendwelche'], ['Dativ', 'irgendeinem', 'irgendeiner', 'irgendeinem', 'irgendwelchen']] }
  ],

  // [Wort, Arabisch, Frage, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['irgendwo', 'في مكان ما', 'wo?', 'Ich habe ihn **irgendwo** schon mal gesehen.', 'رأيته في مكان ما من قبل.'],
      ['irgendwann', 'في وقت ما', 'wann?', 'Ruf mich **irgendwann** an!', 'اتّصل بي في أيّ وقت!'],
      ['irgendwie', 'بطريقة ما', 'wie?', '**Irgendwie** finde ich ihn komisch.', 'بطريقة ما أراه غريبًا.'],
      ['irgendwas', 'شيء ما', 'was?', 'Möchtest du **irgendwas** trinken?', 'هل تريد أن تشرب شيئًا؟'],
      ['irgendjemand', 'أحد ما', 'wer?', 'Kann mir **irgendjemand** helfen?', 'هل يستطيع أحد مساعدتي؟'],
      ['irgendein', 'أيّ', 'welcher?', 'Nimm **irgendeinen** Stuhl.', 'خذ أيّ كرسيّ.']
    ],
    b2: [
      ['irgendwohin', 'إلى مكان ما', 'wohin?', 'Lass uns am Wochenende **irgendwohin** fahren.', 'هيّا نسافر إلى مكان ما في نهاية الأسبوع.'],
      ['irgendwoher', 'من مكان ما', 'woher?', 'Ich kenne diese Frau **irgendwoher**.', 'أعرف هذه المرأة من مكان ما.'],
      ['irgendwelche', 'أيّ (جمع)', 'welche? (Pl.)', 'Gibt es **irgendwelche** Probleme?', 'هل توجد أيّ مشكلات؟'],
      ['irgendeiner', 'أحد ما', 'Pronomen', '**Irgendeiner** hat das Licht angelassen.', 'أحدهم ترك النور مضاءً.'],
      ['irgendetwas', 'شيء ما', 'was? (formell)', 'Wenn Sie **irgendetwas** brauchen, rufen Sie mich an.', 'إذا احتجت أيّ شيء، اتّصل بي.'],
      ['irgendwer', 'شخص ما', 'wer? (Alltag)', 'Hat **irgendwer** mein Handy gesehen?', 'هل رأى أحد هاتفي؟'],
      ['irgendwann mal', 'في يوم من الأيّام', 'wann?', 'Ich möchte **irgendwann mal** ein Haus am Meer haben.', 'أريد في يوم من الأيّام بيتًا على البحر.'],
      ['nicht irgendein', 'ليس أيّ واحد', 'Betonung', 'Er ist **nicht irgendein** Arzt, er ist der beste!', 'هو ليس أيّ طبيب، إنّه الأفضل!']
    ]
  },

  // [Paar, Arabisch, Frage, Antwort AR, Symbol, Hinweis]
  praep: [
    ['irgendwer → niemand', 'أحد ← لا أحد', 'Hat irgendwer angerufen? – Nein, niemand.', 'هل اتّصل أحد؟ – لا، لا أحد.', '👤', 'Person'],
    ['irgendwas → nichts', 'شيء ← لا شيء', 'Brauchst du irgendwas? – Nein, nichts.', 'هل تحتاج شيئًا؟ – لا، لا شيء.', '📦', 'Sache'],
    ['irgendwo → nirgends', 'مكان ← لا مكان', 'Ist hier irgendwo ein Café? – Nein, nirgends.', 'هل يوجد مقهى هنا؟ – لا، لا يوجد.', '📍', 'Ort'],
    ['irgendwann → nie', 'وقت ما ← أبدًا', 'Fährst du irgendwann nach Rom? – Nein, nie.', 'هل ستسافر إلى روما يومًا؟ – لا، أبدًا.', '⏰', 'Zeit'],
    ['irgendein → kein', 'أيّ ← لا أيّ', 'Hast du irgendeine Idee? – Nein, keine.', 'هل عندك أيّ فكرة؟ – لا، لا شيء.', '💡', 'mit Nomen']
  ],
  praepHinweis: 'irgend- تُكتب متّصلة بالكلمة: irgendwo، irgendwann. استثناء: irgend so ein (في الكلام اليومي): Irgend so ein Mann hat angerufen.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welches irgend-Wort?', ar: 'أيّ كلمة irgend؟', niveau: 'B2', items: [
      { s: 'Ich habe meine Tasche ___ vergessen, aber ich weiß nicht wo.', o: ['irgendwo', 'irgendwann', 'irgendwer'], a: 0, w: 'Ort ← irgendwo.' },
      { s: '___ hat an die Tür geklopft. Ich weiß nicht, wer.', o: ['Irgendwer', 'Irgendwas', 'Irgendwo'], a: 0, w: 'Person.' },
      { s: 'Wir sehen uns ___ wieder.', o: ['irgendwann', 'irgendwo', 'irgendwer'], a: 0, w: 'Zeit.' },
      { s: 'Ich möchte ___ Neues lernen.', o: ['irgendwas', 'irgendwer', 'irgendwann'], a: 0, w: 'Sache.' },
      { s: 'Das Problem lösen wir ___.', o: ['irgendwie', 'irgendwo', 'irgendwer'], a: 0, w: 'Art ← irgendwie.' },
      { s: 'Lass uns ___ fahren, wo es ruhig ist.', o: ['irgendwohin', 'irgendwo', 'irgendwoher'], a: 0, w: 'Richtung.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'irgendein, irgendwelche, irgendeiner', ar: 'irgendein وirgendwelche وirgendeiner', niveau: 'B2', items: [
      { s: 'Gib mir ___ Stift, egal welchen.', o: ['irgendeinen', 'irgendein', 'irgendeiner'], a: 0, w: 'Akk. mask.' },
      { s: 'Hast du ___ Idee?', o: ['irgendeine', 'irgendein', 'irgendeinen'], a: 0, w: 'fem.' },
      { s: 'Gibt es ___ Fragen?', o: ['irgendwelche', 'irgendeine', 'irgendein'], a: 0, w: 'Plural.' },
      { s: 'Welche Zeitschrift möchtest du? – ___.', o: ['Irgendeine', 'Irgendein', 'Irgendeinen'], a: 0, w: 'Pronomen fem.' },
      { s: 'Ich habe mit ___ Kollegen gesprochen, ich weiß den Namen nicht mehr.', o: ['irgendeinem', 'irgendeinen', 'irgendein'], a: 0, w: 'mit + Dat.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Antworte mit dem Gegenteil', ar: 'أجب بالعكس', niveau: 'B2', items: [
      { s: 'Hast du irgendwas gehört? – Nein, ___.', a: ['nichts'], w: 'nichts.' },
      { s: 'Ist irgendjemand da? – Nein, ___.', a: ['niemand'], w: 'niemand.' },
      { s: 'Hast du meinen Pass irgendwo gesehen? – Nein, ___.', a: ['nirgends', 'nirgendwo'], w: 'nirgends.' },
      { s: 'Warst du irgendwann in Paris? – Nein, ___.', a: ['nie', 'noch nie'], w: 'nie.' },
      { s: 'Hast du irgendeine Frage? – Nein, ___.', a: ['keine'], w: 'keine.' },
      { s: 'Fährst du in den Ferien irgendwohin? – Nein, ___.', a: ['nirgendwohin'], w: 'nirgendwohin.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Irgendwann', 'möchte', 'ich', 'nach', 'Kanada', 'reisen'], p: '.', alt: [], ar: 'في يوم ما أريد السفر إلى كندا.', g: 'irgendwann Pos. 1.' },
      { w: ['Hat', 'irgendjemand', 'meinen', 'Schlüssel', 'gesehen'], p: '?', alt: [], ar: 'هل رأى أحد مفتاحي؟', g: 'irgendjemand.' },
      { w: ['Ich', 'kenne', 'ihn', 'irgendwoher'], p: '.', alt: [], ar: 'أعرفه من مكان ما.', g: 'irgendwoher.' },
      { w: ['Gibt', 'es', 'irgendwelche', 'Probleme'], p: '?', alt: [], ar: 'هل توجد أيّ مشكلات؟', g: 'irgendwelche.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Ich habe irgendwann meine Brille vergessen, aber wo?', f: 2, k: 'irgendwo', w: 'Ort ← irgendwo.' },
      { s: 'Hast du irgendein Fragen?', f: 2, k: 'irgendwelche', w: 'Plural ← irgendwelche.' },
      { s: 'Gib mir irgendein Tasche.', f: 2, k: 'irgendeine', w: 'fem. ← irgendeine.' },
      { s: 'Nein, ich habe irgendwas gehört.', f: 3, k: 'nichts', w: 'Negation ← nichts.' },
      { s: 'Wir fahren irgendwo, wo es warm ist.', f: 2, k: 'irgendwohin', w: 'Richtung (fahren) ← irgendwohin.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Wo ist mein Handy?', ar: 'أين هاتفي؟', niveau: 'B2', stimme: 'w',
      saetze: [
        'Ich habe mein Handy **irgendwo** in der Wohnung verloren.',
        '**Irgendwann** gestern Abend hatte ich es noch.',
        'Hat **irgendjemand** von euch mein Handy gesehen?',
        'Ich habe schon überall gesucht, aber ich finde es **nirgends**.',
        '**Irgendwie** muss ich es wiederfinden, denn alle meine Fotos sind darauf.'
      ],
      fragen: [
        { s: 'Was hat die Frau verloren?', o: ['ihr Handy', 'ihren Schlüssel', 'ihre Tasche'], a: 0, w: 'Handy.' },
        { s: 'Wann hatte sie es noch?', o: ['gestern Abend', 'heute Morgen', 'letzte Woche'], a: 0, w: 'gestern Abend.' },
        { s: 'Hat sie es gefunden?', o: ['Nein, nirgends.', 'Ja, im Bad.', 'Ja, in der Küche.'], a: 0, w: 'nirgends.' },
        { s: 'Warum ist das Handy so wichtig?', o: ['Alle Fotos sind darauf.', 'Es war teuer.', 'Es ist neu.'], a: 0, w: 'Fotos.' }
      ] },
    { id: 'h2', titel: 'Urlaubspläne', ar: 'خطط الإجازة', niveau: 'B2', stimme: 'm',
      saetze: [
        'Dieses Jahr möchten wir **irgendwohin** fahren, wo es ruhig ist.',
        'Vielleicht mieten wir **irgendein** kleines Haus am Meer.',
        'Wir haben noch **keine** Idee, wann genau wir fahren.',
        '**Irgendwann** im Juli wäre gut, weil die Kinder dann Ferien haben.',
        'Wenn **irgendwer** einen guten Tipp hat, freuen wir uns!'
      ],
      fragen: [
        { s: 'Wohin möchte die Familie fahren?', o: ['an einen ruhigen Ort', 'in eine große Stadt', 'in die Berge'], a: 0, w: 'ruhig.' },
        { s: 'Was möchten sie vielleicht mieten?', o: ['ein kleines Haus am Meer', 'ein Hotelzimmer', 'ein Wohnmobil'], a: 0, w: 'Haus am Meer.' },
        { s: 'Wann möchten sie fahren?', o: ['im Juli', 'im Dezember', 'im Mai'], a: 0, w: 'Juli.' },
        { s: 'Warum im Juli?', o: ['Die Kinder haben Ferien.', 'Es ist billiger.', 'Das Wetter ist gut.'], a: 0, w: 'Ferien.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: '___ hat mein Fahrrad gestohlen.', o: ['Irgendjemand', 'Irgendwas', 'Irgendwo'], a: 0, w: 'Person.' },
    { typ: 'mc', s: 'Ich habe ___ gehört. Was war das?', o: ['irgendwas', 'irgendwer', 'irgendwann'], a: 0, w: 'Sache.' },
    { typ: 'mc', s: 'Ich möchte ___ in einem anderen Land leben.', o: ['irgendwann', 'irgendwer', 'irgendwas'], a: 0, w: 'Zeit.' },
    { typ: 'mc', s: 'Der Schlüssel muss ___ hier sein.', o: ['irgendwo', 'irgendwohin', 'irgendwann'], a: 0, w: 'Ort.' },
    { typ: 'mc', s: 'Kauf einfach ___ Brot, egal welches.', o: ['irgendein', 'irgendeinen', 'irgendeine'], a: 0, w: 'Akk. neutr.' },
    { typ: 'mc', s: 'Haben Sie ___ Wünsche?', o: ['irgendwelche', 'irgendein', 'irgendeine'], a: 0, w: 'Plural.' },
    { typ: 'mc', s: 'Das klappt schon ___.', o: ['irgendwie', 'irgendwer', 'irgendwo'], a: 0, w: 'Art.' },
    { typ: 'mc', s: 'Ich kenne das Lied ___.', o: ['irgendwoher', 'irgendwohin', 'irgendwer'], a: 0, w: 'Herkunft.' },
    { typ: 'mc', s: 'Hat irgendwer angerufen? – Nein, ___.', o: ['niemand', 'nichts', 'nie'], a: 0, w: 'niemand.' },
    { typ: 'mc', s: 'Welches Kleid soll ich nehmen? – ___, alle sind schön.', o: ['Irgendeins', 'Irgendein', 'Irgendeinen'], a: 0, w: 'Pronomen neutr.' },
    { typ: 'mc', s: 'Ist hier ___ eine Toilette?', o: ['irgendwo', 'irgendwohin', 'irgendwann'], a: 0, w: 'Ort.' },
    { typ: 'mc', s: 'Er ist nicht ___ Lehrer, er ist mein Lieblingslehrer!', o: ['irgendein', 'irgendeinen', 'irgendwer'], a: 0, w: 'Nom. mask.' },
    { typ: 'luecke', s: 'Ich habe meine Brille ___ hingelegt, aber ich weiß nicht mehr wo.', a: ['irgendwo'], w: 'irgendwo.' },
    { typ: 'luecke', s: 'Möchtest du ___ essen? (شيئًا ما)', a: ['irgendwas', 'irgendetwas'], w: 'irgendwas.' },
    { typ: 'luecke', s: 'Wir treffen uns ___ nächste Woche. (في وقت ما)', a: ['irgendwann'], w: 'irgendwann.' },
    { typ: 'luecke', s: 'Gibt es ___ Probleme? (Plural)', a: ['irgendwelche'], w: 'irgendwelche.' },
    { typ: 'luecke', s: 'Hast du irgendwo meine Tasche gesehen? – Nein, ___.', a: ['nirgends', 'nirgendwo'], w: 'nirgends.' },
    { typ: 'luecke', s: 'Nimm ___ Stuhl, egal welchen. (mask. Akk.)', a: ['irgendeinen'], w: 'irgendeinen.' },
    { typ: 'luecke', s: 'Lass uns ___ fahren! (إلى مكان ما)', a: ['irgendwohin'], w: 'irgendwohin.' },
    { typ: 'luecke', s: '___ schaffen wir das schon. (بطريقة ما)', a: ['Irgendwie'], w: 'Irgendwie.' }
  ]
};
