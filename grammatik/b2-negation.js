/* Grammatiktrainer – Modul Negationswörter (B2)
   nicht/kein, nie/niemals, nichts, niemand, nirgends/nirgendwo, keiner/keine/keins, noch nicht / nicht mehr / kein … mehr, gar nicht / überhaupt nicht; Stellung von nicht (Satz- vs. Teilnegation); Antonyme mit un-/-los */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-negation'] = {
  id: 'b2-negation', titel: 'Negationswörter', ar: 'كلمات النفي', niveau: 'B2',
  intro: 'في الألمانية كلمات نفي كثيرة: nicht، kein، nie، nichts، niemand، nirgends، keiner. كلّ كلمة لها معنى. المهمّ: في الجملة الألمانية نفي واحد فقط (ليس مثل العربية العامّية). ومكان nicht يغيّر المعنى: نفي الجملة كلّها أو كلمة واحدة.',
  tabVerben: ['🚫', 'الكلمات'],
  tabPraep: ['↔️', 'إيجاب ← نفي'],
  verbenTitel: 'Negationswörter',
  verbenAr: 'كلمات النفي',
  verbenText: 'العمود الثالث: الكلمة المقابلة في الإيجاب.',
  verbenSuche: 'Wort suchen … · ابحث عن كلمة',
  praepTitel: 'Positiv ↔ negativ',
  praepAr: 'إيجاب ↔ نفي',
  praepSvg: 'negation',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى كلمات النفي. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'nicht oder kein?', ar: 'nicht أم kein؟', svg: 'negation',
      text: 'kein قبل اسم بدون أداة أو مع ein. nicht مع الأفعال والصفات والأسماء المعرّفة.',
      bsp: [['Ich habe **kein** Auto. / Ich habe **keine** Zeit.', 'ليس عندي سيّارة / وقت.'],
            ['Ich fahre **nicht** mit dem Auto.', 'لا أسافر بالسيّارة.'],
            ['Das ist **nicht** mein Handy.', 'هذا ليس هاتفي.']] },
    { titel: 'nie, nichts, niemand, nirgends', ar: 'nie وnichts وniemand وnirgends', svg: '',
      text: 'nie = أبدًا (زمن)، nichts = لا شيء، niemand = لا أحد، nirgends / nirgendwo = في أيّ مكان (نفي). لا نضيف nicht معها.',
      bsp: [['Ich war **nie** in Paris.', 'لم أكن في باريس أبدًا.'],
            ['**Niemand** hat angerufen.', 'لم يتّصل أحد.'],
            ['Ich finde meinen Schlüssel **nirgends**.', 'لا أجد مفتاحي في أيّ مكان.']] },
    { titel: 'keiner, keine, keins', ar: 'keiner وkeine وkeins كضمير', svg: 'poss-endungen',
      text: 'kein بدون اسم يصبح ضميرًا ويأخذ نهاية der/die/das: keiner (مذكّر)، keine (مؤنّث وجمع)، keins (محايد).',
      bsp: [['Hast du einen Stift? – Nein, ich habe **keinen**.', 'هل معك قلم؟ – لا، ليس معي.'],
            ['**Keiner** von uns war da.', 'لم يكن أحد منّا هناك.'],
            ['Ich brauche ein Taxi, aber es ist **keins** frei.', 'أحتاج تاكسي، لكن لا يوجد واحد فارغ.']] },
    { titel: 'noch nicht / nicht mehr', ar: 'noch nicht وnicht mehr', svg: 'zeiten',
      text: 'noch nicht = لم … بعد (سيحدث لاحقًا). nicht mehr / kein … mehr = لم يعد. الإيجاب: schon / noch.',
      bsp: [['Hast du schon gegessen? – Nein, **noch nicht**.', 'هل أكلت بالفعل؟ – لا، ليس بعد.'],
            ['Ich rauche **nicht mehr**.', 'لم أعد أدخّن.'],
            ['Wir haben **keine** Milch **mehr**.', 'لم يعد عندنا حليب.']] },
    { titel: 'Stellung von nicht', ar: 'مكان nicht', svg: '',
      text: 'نفي الجملة: nicht في الآخر أو قبل الجزء الثاني من الفعل (Partizip، بادئة، مصدر) أو قبل الصفة وحرف الجرّ. نفي جزء: nicht قبل الكلمة المنفيّة، وغالبًا مع sondern.',
      bsp: [['Ich komme heute **nicht**. / Ich habe ihn **nicht** gesehen.', 'لن آتي اليوم / لم أره.'],
            ['**Nicht ich** habe das gemacht, **sondern** mein Bruder.', 'لست أنا من فعل ذلك، بل أخي.'],
            ['Ich fahre **nicht heute**, sondern morgen.', 'لن أسافر اليوم، بل غدًا.']] }
  ],

  tabellen: [
    { titel: 'Positiv ↔ negativ', ar: 'إيجاب ↔ نفي',
      kopf: ['positiv', 'negativ', 'Arabisch'],
      zeilen: [['immer / oft / manchmal', 'nie / niemals', 'أبدًا'], ['etwas / alles', 'nichts', 'لا شيء'], ['jemand / alle', 'niemand / keiner', 'لا أحد'], ['irgendwo / überall', 'nirgends / nirgendwo', 'في أيّ مكان (نفي)'], ['schon', 'noch nicht', 'ليس بعد'], ['noch', 'nicht mehr / kein … mehr', 'لم يعد'], ['ein / einer', 'kein / keiner', 'لا … واحد'], ['sehr', 'gar nicht / überhaupt nicht', 'إطلاقًا']] },
    { titel: 'keiner als Pronomen', ar: 'keiner كضمير',
      kopf: ['Kasus', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nominativ', 'keiner', 'keine', 'keins', 'keine'], ['Akkusativ', 'keinen', 'keine', 'keins', 'keine'], ['Dativ', 'keinem', 'keiner', 'keinem', 'keinen']] }
  ],

  // [Wort, Arabisch, Gegenteil, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['nicht', 'لا / ليس', '—', 'Ich verstehe das **nicht**.', 'لا أفهم ذلك.'],
      ['kein', 'لا … (مع الاسم)', 'ein', 'Wir haben **keine** Kinder.', 'ليس عندنا أطفال.'],
      ['nie', 'أبدًا', 'immer', 'Er kommt **nie** pünktlich.', 'لا يأتي في الموعد أبدًا.'],
      ['nichts', 'لا شيء', 'etwas', 'Ich habe heute **nichts** gegessen.', 'لم آكل شيئًا اليوم.'],
      ['niemand', 'لا أحد', 'jemand', 'Ich kenne hier **niemand(en)**.', 'لا أعرف أحدًا هنا.'],
      ['noch nicht', 'ليس بعد', 'schon', 'Der Bus ist **noch nicht** da.', 'الحافلة لم تصل بعد.']
    ],
    b2: [
      ['nirgends / nirgendwo', 'في أيّ مكان (نفي)', 'irgendwo / überall', 'Ich finde meine Brille **nirgendwo**.', 'لا أجد نظّارتي في أيّ مكان.'],
      ['niemals', 'أبدًا (تأكيد)', 'immer', 'Das werde ich **niemals** vergessen.', 'لن أنسى ذلك أبدًا.'],
      ['keiner / keine / keins', 'لا أحد / لا واحد', 'einer / eine / eins', 'Ich wollte einen Kaffee, aber es gab **keinen** mehr.', 'أردت قهوة، لكن لم يتبقّ شيء.'],
      ['nicht mehr', 'لم يعد', 'noch', 'Sie wohnt **nicht mehr** in Kairo.', 'لم تعد تسكن في القاهرة.'],
      ['gar nicht / überhaupt nicht', 'إطلاقًا', 'sehr', 'Das gefällt mir **überhaupt nicht**.', 'هذا لا يعجبني إطلاقًا.'],
      ['nirgendwohin', 'إلى أيّ مكان (نفي)', 'irgendwohin', 'Am Wochenende fahren wir **nirgendwohin**.', 'في نهاية الأسبوع لن نذهب إلى أيّ مكان.'],
      ['keineswegs', 'بأيّ حال من الأحوال', 'auf jeden Fall', 'Das ist **keineswegs** einfach.', 'هذا ليس سهلًا بأيّ حال.'],
      ['weder … noch', 'لا … ولا', 'sowohl … als auch', 'Er hat **weder** angerufen **noch** geschrieben.', 'لم يتّصل ولم يكتب.']
    ]
  },

  // [positiv, Arabisch, Beispiel positiv, Beispiel negativ, Symbol, Hinweis]
  praep: [
    ['jemand → niemand', 'أحد ← لا أحد', 'Ist jemand da? – Nein, niemand ist da.', 'هل يوجد أحد؟ – لا، لا أحد هنا.', '👤', 'Akk./Dat.: niemand(en/em)'],
    ['etwas → nichts', 'شيء ← لا شيء', 'Möchtest du etwas? – Nein, ich möchte nichts.', 'هل تريد شيئًا؟ – لا، لا أريد شيئًا.', '📦', 'keine Endung'],
    ['immer → nie', 'دائمًا ← أبدًا', 'Du kommst immer zu spät. – Ich komme nie zu spät!', 'أنت تتأخّر دائمًا. – أنا لا أتأخّر أبدًا!', '⏰', 'auch: niemals'],
    ['irgendwo → nirgends', 'في مكان ما ← في أيّ مكان', 'Liegt der Schlüssel irgendwo? – Nein, nirgends.', 'هل المفتاح في مكان ما؟ – لا، ليس في أيّ مكان.', '📍', 'auch: nirgendwo'],
    ['schon → noch nicht', 'بالفعل ← ليس بعد', 'Bist du schon fertig? – Nein, noch nicht.', 'هل انتهيت؟ – لا، ليس بعد.', '⏳', 'später vielleicht'],
    ['noch → nicht mehr', 'لا يزال ← لم يعد', 'Arbeitest du noch dort? – Nein, nicht mehr.', 'هل ما زلت تعمل هناك؟ – لا، لم أعد.', '🔚', 'mit Nomen: kein … mehr']
  ],
  praepHinweis: 'نفي واحد فقط: Ich habe nichts gesehen (وليس: Ich habe nicht nichts gesehen). وNiemand hat etwas gesagt (وليس: niemand hat nichts gesagt).',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welches Wort?', ar: 'أيّ كلمة؟', niveau: 'B2', items: [
      { s: 'Ist jemand zu Hause? – Nein, ___ ist zu Hause.', o: ['niemand', 'nichts', 'nie'], a: 0, w: 'Person ← niemand.' },
      { s: 'Hast du etwas gekauft? – Nein, ich habe ___ gekauft.', o: ['nichts', 'niemand', 'nirgends'], a: 0, w: 'Sache ← nichts.' },
      { s: 'Warst du schon mal in Japan? – Nein, ___.', o: ['noch nie', 'nicht mehr', 'nichts'], a: 0, w: 'noch nie.' },
      { s: 'Wo ist mein Handy? Ich finde es ___.', o: ['nirgends', 'niemand', 'nie'], a: 0, w: 'Ort ← nirgends.' },
      { s: 'Rauchst du noch? – Nein, ich rauche ___.', o: ['nicht mehr', 'noch nicht', 'nie mehr nicht'], a: 0, w: 'nicht mehr.' },
      { s: 'Ist der Brief schon da? – Nein, ___.', o: ['noch nicht', 'nicht mehr', 'nirgends'], a: 0, w: 'noch nicht.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'keiner, keine, keins', ar: 'keiner وkeine وkeins', niveau: 'B2', items: [
      { s: 'Hast du einen Regenschirm? – Nein, ich habe ___.', o: ['keinen', 'keiner', 'kein'], a: 0, w: 'Akk. mask.' },
      { s: 'Gibt es hier eine Apotheke? – Nein, hier gibt es ___.', o: ['keine', 'keinen', 'keins'], a: 0, w: 'fem.' },
      { s: 'Brauchst du ein Taxi? – Nein, ich brauche ___.', o: ['keins', 'keinen', 'keiner'], a: 0, w: 'neutr.' },
      { s: '___ von meinen Freunden hat Zeit.', o: ['Keiner', 'Keinen', 'Kein'], a: 0, w: 'Nom. ← Keiner.' },
      { s: 'Ich habe mit ___ darüber gesprochen.', o: ['keinem', 'keinen', 'keiner'], a: 0, w: 'mit + Dat. ← keinem.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Negiere', ar: 'انفِ', niveau: 'B2', items: [
      { s: 'Ich habe ein Fahrrad. → Ich habe ___ Fahrrad.', a: ['kein'], w: 'kein.' },
      { s: 'Er kommt immer pünktlich. → Er kommt ___ pünktlich.', a: ['nie', 'niemals'], w: 'nie.' },
      { s: 'Ich sehe jemanden. → Ich sehe ___.', a: ['niemanden', 'niemand'], w: 'niemanden.' },
      { s: 'Wir haben noch Brot. → Wir haben ___ Brot mehr.', a: ['kein'], w: 'kein … mehr.' },
      { s: 'Ich war schon in Rom. → Ich war ___ nie in Rom.', a: ['noch'], w: 'noch nie.' },
      { s: 'Der Film gefällt mir sehr. → Der Film gefällt mir ___ nicht.', a: ['gar', 'überhaupt'], w: 'gar nicht.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Ich', 'habe', 'ihn', 'gestern', 'nicht', 'gesehen'], p: '.', alt: [], ar: 'لم أره أمس.', g: 'nicht vor Partizip.' },
      { w: ['Niemand', 'hat', 'mich', 'angerufen'], p: '.', alt: [], ar: 'لم يتّصل بي أحد.', g: 'niemand als Subjekt.' },
      { w: ['Wir', 'haben', 'keine', 'Milch', 'mehr'], p: '.', alt: [], ar: 'لم يعد عندنا حليب.', g: 'kein … mehr.' },
      { w: ['Nicht', 'ich', 'habe', 'das', 'gesagt,', 'sondern', 'er'], p: '.', alt: [], ar: 'لست أنا من قال ذلك، بل هو.', g: 'Teilnegation + sondern.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Ich habe nicht Zeit.', f: 2, k: 'keine', w: 'Nomen ohne Artikel ← keine.' },
      { s: 'Ich habe nicht nichts gesehen.', f: 2, k: '(weg)', w: 'nur eine Negation: Ich habe nichts gesehen.' },
      { s: 'Niemand hat nicht angerufen.', f: 2, k: '(weg)', w: 'niemand ist schon negativ.' },
      { s: 'Hast du einen Stift? – Nein, ich habe kein.', f: 8, k: 'keinen', w: 'Pronomen Akk. mask. ← keinen.' },
      { s: 'Ich rauche noch nicht. Ich habe vor zwei Jahren aufgehört.', f: 2, k: 'nicht mehr', w: 'früher ja, jetzt nein ← nicht mehr.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Ein schlechter Tag', ar: 'يوم سيّئ', niveau: 'B2', stimme: 'm',
      saetze: [
        'Heute Morgen habe ich meinen Schlüssel **nirgends** gefunden.',
        'Im Kühlschrank war **keine** Milch **mehr**, also gab es **keinen** Kaffee.',
        'Der Bus ist **nicht** gekommen, und ein Taxi war auch **keins** frei.',
        'Im Büro hat mir **niemand** geholfen.',
        'Ich habe heute **noch nichts** gegessen, und es ist schon 15 Uhr!'
      ],
      fragen: [
        { s: 'Was hat der Mann nicht gefunden?', o: ['seinen Schlüssel', 'sein Handy', 'seine Brille'], a: 0, w: 'Schlüssel.' },
        { s: 'Warum gab es keinen Kaffee?', o: ['Es war keine Milch mehr da.', 'Die Maschine war kaputt.', 'Er hatte keine Zeit.'], a: 0, w: 'Milch.' },
        { s: 'Wer hat ihm im Büro geholfen?', o: ['niemand', 'sein Chef', 'eine Kollegin'], a: 0, w: 'niemand.' },
        { s: 'Was hat er bis 15 Uhr gegessen?', o: ['nichts', 'ein Brot', 'Obst'], a: 0, w: 'nichts.' }
      ] },
    { id: 'h2', titel: 'Das Leben meiner Oma', ar: 'حياة جدّتي', niveau: 'B2', stimme: 'w',
      saetze: [
        'Meine Oma ist 85 Jahre alt und war **noch nie** im Ausland.',
        'Sie hat **kein** Handy und braucht auch **keins**.',
        'Sie fährt **nicht mehr** Auto, weil sie schlecht sieht.',
        'Aber sie ist **nie** allein, denn die ganze Familie besucht sie oft.',
        'Langweilig ist ihr Leben **überhaupt nicht**.'
      ],
      fragen: [
        { s: 'Wie alt ist die Oma?', o: ['85', '75', '95'], a: 0, w: '85.' },
        { s: 'War sie schon im Ausland?', o: ['Nein, noch nie.', 'Ja, einmal.', 'Ja, oft.'], a: 0, w: 'noch nie.' },
        { s: 'Warum fährt sie nicht mehr Auto?', o: ['Sie sieht schlecht.', 'Sie hat kein Auto.', 'Sie hat Angst.'], a: 0, w: 'sieht schlecht.' },
        { s: 'Ist ihr Leben langweilig?', o: ['Nein, überhaupt nicht.', 'Ja, sehr.', 'Manchmal.'], a: 0, w: 'überhaupt nicht.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich habe ___ Lust auf Kino.', o: ['keine', 'nicht', 'nichts'], a: 0, w: 'keine.' },
    { typ: 'mc', s: 'Er isst ___ Fleisch.', o: ['kein', 'nicht', 'nie kein'], a: 0, w: 'kein.' },
    { typ: 'mc', s: 'Ich habe ___ gehört. Es war ganz still.', o: ['nichts', 'niemand', 'nie'], a: 0, w: 'nichts.' },
    { typ: 'mc', s: '___ weiß die Antwort.', o: ['Niemand', 'Nichts', 'Nie'], a: 0, w: 'Niemand.' },
    { typ: 'mc', s: 'Ich war ___ in Australien.', o: ['noch nie', 'nicht mehr', 'noch nicht mehr'], a: 0, w: 'noch nie.' },
    { typ: 'mc', s: 'Er arbeitet ___ hier. Er ist in Rente.', o: ['nicht mehr', 'noch nicht', 'nie'], a: 0, w: 'nicht mehr.' },
    { typ: 'mc', s: 'Kannst du mir einen Euro leihen? – Tut mir leid, ich habe ___.', o: ['keinen', 'kein', 'keiner'], a: 0, w: 'keinen.' },
    { typ: 'mc', s: 'Wir fahren dieses Jahr ___. Wir bleiben zu Hause.', o: ['nirgendwohin', 'nirgends', 'niemand'], a: 0, w: 'Richtung ← nirgendwohin.' },
    { typ: 'mc', s: 'Das stimmt ___! Das ist völlig falsch.', o: ['überhaupt nicht', 'noch nicht', 'nie mehr'], a: 0, w: 'überhaupt nicht.' },
    { typ: 'mc', s: 'Ich fahre nicht heute, ___ morgen.', o: ['sondern', 'aber', 'oder'], a: 0, w: 'sondern.' },
    { typ: 'mc', s: 'Ist der Chef schon da? – Nein, ___.', o: ['noch nicht', 'nicht mehr', 'nie'], a: 0, w: 'noch nicht.' },
    { typ: 'mc', s: '___ von den Schülern hat die Hausaufgaben gemacht.', o: ['Keiner', 'Kein', 'Keinen'], a: 0, w: 'Keiner.' },
    { typ: 'luecke', s: 'Ich habe ___ Geld. (kein)', a: ['kein'], w: 'kein.' },
    { typ: 'luecke', s: 'Er sagt ___. Er schweigt. (لا شيء)', a: ['nichts'], w: 'nichts.' },
    { typ: 'luecke', s: 'Hier wohnt ___. Das Haus ist leer. (لا أحد)', a: ['niemand'], w: 'niemand.' },
    { typ: 'luecke', s: 'Ich trinke ___ Alkohol. Nie! (أبدًا)', a: ['nie', 'niemals'], w: 'nie.' },
    { typ: 'luecke', s: 'Meine Tasche ist weg. Ich finde sie ___. (في أيّ مكان)', a: ['nirgends', 'nirgendwo'], w: 'nirgends.' },
    { typ: 'luecke', s: 'Wir haben keine Eier ___. (لم يعد)', a: ['mehr'], w: 'mehr.' },
    { typ: 'luecke', s: 'Brauchst du ein Handtuch? – Nein, ich brauche ___.', a: ['keins', 'keines'], w: 'keins.' },
    { typ: 'luecke', s: 'Ich habe ihn ___ gesehen. (nicht)', a: ['nicht'], w: 'nicht.' }
  ]
};
