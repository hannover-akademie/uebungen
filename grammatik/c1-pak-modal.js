/* Grammatiktrainer – Modul Präposition – Adverb – Konnektor 3: modal, konditional, adversativ (C1)
   Art und Weise / Mittel: durch (A), mit (D) – dadurch / damit / so – indem / dadurch, dass; Bedingung: bei (D), im Falle (G) – dann / in diesem Fall – wenn / falls / sofern;
   negative Bedingung: ohne (A) – sonst / andernfalls – wenn … nicht; Gegensatz: im Gegensatz zu (D), statt (G) – dagegen / hingegen – während / anstatt dass / (an)statt … zu;
   fehlender Begleitumstand: ohne (A) – ohne dass / ohne … zu */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['c1-pak-modal'] = {
  id: 'c1-pak-modal', titel: 'Präposition – Adverb – Konnektor 3: Mittel, Bedingung, Gegensatz', ar: 'حرف جرّ – ظرف – أداة ربط 3: الوسيلة والشرط والتقابل', niveau: 'C1',
  intro: 'الجزء الثالث: كيف نفعل شيئًا (الوسيلة)؟ تحت أيّ شرط؟ وما المقابل أو البديل؟ مثال: Durch regelmäßiges Üben … / Man übt regelmäßig. Dadurch … / Indem man regelmäßig übt, … هذه التحويلات مهمّة جدًّا في جزء القواعد في امتحانات C1 وفي كتابة النصوص الرسمية.',
  tabVerben: ['🛠️', 'الكلمات'],
  tabPraep: ['🔀', 'التحويل'],
  verbenTitel: 'Modale, konditionale und adversative Wörter',
  verbenAr: 'كلمات الوسيلة والشرط والتقابل',
  verbenText: 'العمود الثالث: نوع الكلمة.',
  verbenSuche: 'Wort suchen … · ابحث عن كلمة',
  praepTitel: 'Präposition – Adverb – Konnektor',
  praepAr: 'حرف جرّ – ظرف – أداة ربط',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه: بأيّ وسيلة؟ تحت أيّ شرط؟ ما الفرق بين الشخصين؟ ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Mittel und Art und Weise (modal)', ar: 'الوسيلة والطريقة', svg: '',
      text: 'حرف جرّ: durch + Akkusativ، mit + Dativ، mittels / mithilfe + Genitiv (رسمي). ظرف: dadurch، damit، so، auf diese Weise. أداة ربط: indem، dadurch, dass (عن طريق أن).',
      bsp: [['**Durch tägliches Lesen** verbessert man seinen Wortschatz.', 'بالقراءة اليومية يحسّن المرء حصيلته اللغوية.'],
            ['Man liest täglich. **Dadurch** verbessert man seinen Wortschatz.', 'يقرأ المرء يوميًّا. وبذلك يحسّن حصيلته.'],
            ['**Indem** man täglich liest, verbessert man seinen Wortschatz.', 'عن طريق القراءة اليومية يحسّن المرء حصيلته.']] },
    { titel: 'Bedingung (konditional)', ar: 'الشرط', svg: '',
      text: 'حرف جرّ: bei + Dativ، im Falle / im Fall + Genitiv، unter der Bedingung. ظرف: dann، in diesem Fall. أداة ربط: wenn، falls (إذا حدث)، sofern (بشرط أن)، vorausgesetzt, dass.',
      bsp: [['**Bei Regen** fällt das Fest aus.', 'في حالة المطر يُلغى الاحتفال.'],
            ['Vielleicht regnet es. **In diesem Fall** fällt das Fest aus.', 'ربما تمطر. في هذه الحالة يُلغى الاحتفال.'],
            ['**Falls** es regnet, fällt das Fest aus.', 'إذا أمطرت يُلغى الاحتفال.']] },
    { titel: 'Negative Bedingung', ar: 'الشرط المنفيّ', svg: '',
      text: 'حرف جرّ: ohne + Akkusativ. ظرف: sonst، andernfalls (وإلّا). أداة ربط: wenn … nicht، falls … nicht.',
      bsp: [['**Ohne Visum** darf man nicht einreisen.', 'بدون تأشيرة لا يجوز الدخول.'],
            ['Man braucht ein Visum, **sonst** darf man nicht einreisen.', 'يحتاج المرء إلى تأشيرة، وإلّا لا يجوز له الدخول.'],
            ['**Wenn** man **kein** Visum hat, darf man nicht einreisen.', 'إذا لم تكن معه تأشيرة لا يجوز له الدخول.']] },
    { titel: 'Gegensatz und Alternative (adversativ)', ar: 'التقابل والبديل', svg: '',
      text: 'حرف جرّ: im Gegensatz zu + Dativ، statt / anstatt + Genitiv. ظرف: dagegen، hingegen، stattdessen. أداة ربط: während (بمعنى بينما للتقابل)، (an)statt dass، (an)statt … zu.',
      bsp: [['**Im Gegensatz zu** seinem Bruder ist er sehr ruhig.', 'على عكس أخيه هو هادئ جدًّا.'],
            ['Sein Bruder ist laut. Er **hingegen** ist sehr ruhig.', 'أخوه صاخب. أمّا هو فهادئ جدًّا.'],
            ['**Während** sein Bruder laut ist, ist er sehr ruhig.', 'بينما أخوه صاخب، هو هادئ جدًّا.']] },
    { titel: 'Fehlender Begleitumstand: ohne', ar: 'غياب ظرف مصاحب: ohne', svg: '',
      text: 'حرف جرّ: ohne + Akkusativ. أداة ربط: ohne dass (فاعلان مختلفان أو نفس الفاعل)، ohne … zu (نفس الفاعل). وبدلًا من فعل شيء: statt … zu.',
      bsp: [['Er ging **ohne ein Wort**.', 'ذهب دون كلمة.'],
            ['Er ging, **ohne** ein Wort **zu** sagen.', 'ذهب دون أن يقول كلمة.'],
            ['**Statt** zu lernen, spielt er am Handy.', 'بدلًا من أن يذاكر، يلعب بالموبايل.']] }
  ],

  tabellen: [
    { titel: 'Drei Formen', ar: 'ثلاث صيغ',
      kopf: ['Präposition', 'Adverb', 'Konnektor'],
      zeilen: [['durch (+ A), mit (+ D), mithilfe (+ G)', 'dadurch, damit, so', 'indem, dadurch, dass'], ['bei (+ D), im Falle (+ G)', 'dann, in diesem Fall', 'wenn, falls, sofern'], ['ohne (+ A)', 'sonst, andernfalls', 'wenn … nicht'], ['im Gegensatz zu (+ D)', 'dagegen, hingegen', 'während'], ['statt (+ G)', 'stattdessen', '(an)statt dass, (an)statt … zu'], ['ohne (+ A)', '—', 'ohne dass, ohne … zu']] },
    { titel: 'Ein Inhalt – drei Sätze', ar: 'معنى واحد – ثلاث جمل',
      kopf: ['Form', 'Beispiel'],
      zeilen: [['Präposition', 'Durch Sparen kann man sich ein Auto leisten.'], ['Adverb', 'Man spart. Dadurch kann man sich ein Auto leisten.'], ['Konnektor', 'Indem man spart, kann man sich ein Auto leisten.'], ['Präposition', 'Bei Fragen rufen Sie uns an.'], ['Adverb', 'Sie haben Fragen? Dann rufen Sie uns an.'], ['Konnektor', 'Falls Sie Fragen haben, rufen Sie uns an.']] }
  ],

  // [Wort, Arabisch, Wortart, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['mit', 'بـ / مع', 'Präposition + D', 'Ich fahre **mit** dem Bus.', 'أركب الأتوبيس.'],
      ['ohne', 'بدون', 'Präposition + A', 'Ich trinke Kaffee **ohne** Zucker.', 'أشرب القهوة بدون سكّر.'],
      ['wenn', 'إذا', 'Konnektor', '**Wenn** du Zeit hast, komm vorbei.', 'إذا كان عندك وقت تعال.'],
      ['dann', 'إذن / عندئذ', 'Adverb', 'Du hast Hunger? **Dann** iss etwas.', 'أنت جائع؟ إذن كل شيئًا.'],
      ['sonst', 'وإلّا', 'Adverb', 'Beeil dich, **sonst** verpasst du den Bus.', 'أسرع، وإلّا سيفوتك الأتوبيس.'],
      ['statt', 'بدلًا من', 'Präposition + G', '**Statt** eines Autos kaufte er ein Fahrrad.', 'بدلًا من سيّارة اشترى درّاجة.']
    ],
    b2: [
      ['durch', 'عن طريق / بواسطة', 'Präposition + A', '**Durch** Sport bleibt man fit.', 'بالرياضة يبقى المرء لائقًا.'],
      ['indem', 'عن طريق أن', 'Konnektor', 'Man bleibt fit, **indem** man Sport treibt.', 'يبقى المرء لائقًا بممارسة الرياضة.'],
      ['dadurch', 'بذلك', 'Adverb', 'Er treibt Sport. **Dadurch** bleibt er fit.', 'يمارس الرياضة. وبذلك يبقى لائقًا.'],
      ['falls', 'في حال', 'Konnektor', '**Falls** der Zug Verspätung hat, rufe ich an.', 'في حال تأخّر القطار سأتّصل.'],
      ['im Falle', 'في حالة', 'Präposition + G', '**Im Falle** eines Brandes benutzen Sie die Treppe.', 'في حالة الحريق استخدم السلّم.'],
      ['andernfalls', 'وإلّا', 'Adverb (formell)', 'Zahlen Sie bis Freitag, **andernfalls** erhalten Sie eine Mahnung.', 'ادفع حتى الجمعة، وإلّا ستتلقّى إنذارًا.'],
      ['hingegen', 'في المقابل / أمّا', 'Adverb', 'Er liebt Kaffee, sie **hingegen** trinkt nur Tee.', 'هو يحبّ القهوة، أمّا هي فتشرب الشاي فقط.'],
      ['im Gegensatz zu', 'على عكس', 'Präposition + D', '**Im Gegensatz zu** Kairo ist Assuan ruhig.', 'على عكس القاهرة، أسوان هادئة.']
    ]
  },

  // [Präposition, Arabisch, Adverb, Konnektor, Symbol, Bedeutung]
  praep: [
    ['durch / mit', 'بواسطة', 'dadurch / damit', 'indem', '🛠️', 'Mittel'],
    ['bei / im Falle', 'في حالة', 'dann / in diesem Fall', 'wenn / falls', '🔀', 'Bedingung'],
    ['ohne', 'بدون', 'sonst / andernfalls', 'wenn … nicht', '🚫', 'negative Bedingung'],
    ['im Gegensatz zu', 'على عكس', 'dagegen / hingegen', 'während', '⚖️', 'Gegensatz'],
    ['statt', 'بدلًا من', 'stattdessen', 'statt dass / statt … zu', '🔁', 'Alternative'],
    ['ohne', 'بدون', '—', 'ohne dass / ohne … zu', '➖', 'fehlender Umstand']
  ],
  praepHinweis: 'انتبه: damit لها معنيان. كظرف (Adverb) في الجملة الرئيسية = بذلك / بهذا (Er hat gelernt. Damit hat er gute Chancen.)، وكأداة ربط في الجملة الفرعية = لكي. وwährend أيضًا لها معنيان: زمنيّ (في أثناء) وتقابليّ (بينما).',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Präposition, Adverb oder Konnektor?', ar: 'حرف جرّ أم ظرف أم أداة ربط؟', niveau: 'C1', items: [
      { s: '___ regelmäßiges Training wurde er immer schneller.', o: ['Durch', 'Indem', 'Dadurch'], a: 0, w: 'vor Nomen: Präposition.' },
      { s: 'Er trainierte regelmäßig. ___ wurde er immer schneller.', o: ['Dadurch', 'Durch', 'Indem'], a: 0, w: 'Adverb + Verb.' },
      { s: '___ er regelmäßig trainierte, wurde er immer schneller.', o: ['Indem', 'Durch', 'Dadurch'], a: 0, w: 'Konnektor.' },
      { s: '___ Fragen wenden Sie sich an das Sekretariat.', o: ['Bei', 'Falls', 'Dann'], a: 0, w: 'Präposition.' },
      { s: 'Nimm einen Schirm mit, ___ wirst du nass.', o: ['sonst', 'ohne', 'falls'], a: 0, w: 'Adverb: sonst.' },
      { s: '___ zu lernen, sah er fern.', o: ['Statt', 'Stattdessen', 'Im Gegensatz'], a: 0, w: 'statt … zu.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Welcher Satz bedeutet dasselbe?', ar: 'أيّ جملة لها نفس المعنى؟', niveau: 'C1', items: [
      { s: 'Bei schlechtem Wetter findet der Kurs drinnen statt.', o: ['Wenn das Wetter schlecht ist, findet der Kurs drinnen statt.', 'Obwohl das Wetter schlecht ist, findet der Kurs drinnen statt.', 'Weil das Wetter schlecht war, fand der Kurs statt.'], a: 0, w: 'bei = wenn.' },
      { s: 'Ohne Ihre Hilfe hätten wir es nicht geschafft.', o: ['Wenn Sie uns nicht geholfen hätten, hätten wir es nicht geschafft.', 'Weil Sie uns geholfen haben, haben wir es nicht geschafft.', 'Obwohl Sie geholfen haben, haben wir es geschafft.'], a: 0, w: 'ohne = wenn … nicht.' },
      { s: 'Durch Sparen konnten sie ein Haus kaufen.', o: ['Indem sie sparten, konnten sie ein Haus kaufen.', 'Obwohl sie sparten, kauften sie ein Haus.', 'Statt zu sparen, kauften sie ein Haus.'], a: 0, w: 'durch = indem.' },
      { s: 'Im Gegensatz zu mir ist meine Schwester sportlich.', o: ['Während ich nicht sportlich bin, ist meine Schwester sportlich.', 'Weil ich sportlich bin, ist meine Schwester es auch.', 'Meine Schwester und ich sind sportlich.'], a: 0, w: 'Gegensatz.' },
      { s: 'Er verließ das Haus, ohne sich zu verabschieden.', o: ['Er verabschiedete sich nicht, als er das Haus verließ.', 'Er verabschiedete sich und ging.', 'Er blieb im Haus.'], a: 0, w: 'ohne … zu.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze', ar: 'أكمل', niveau: 'C1', items: [
      { s: 'Man lernt eine Sprache am besten, ___ man viel spricht. (Mittel, Konnektor)', a: ['indem'], w: 'indem.' },
      { s: '___ eines Unfalls rufen Sie die 112. (formelle Präposition)', a: ['Im Falle', 'Im Fall'], w: 'Im Falle + G.' },
      { s: 'Bitte antworten Sie bis Montag, ___ verfällt Ihr Platz. (formelles Adverb)', a: ['andernfalls', 'sonst'], w: 'andernfalls.' },
      { s: 'Im Norden regnet es viel, im Süden ___ scheint meist die Sonne. (Adverb, Gegensatz)', a: ['hingegen', 'dagegen'], w: 'hingegen.' },
      { s: 'Er kam herein, ___ dass jemand ihn bemerkte.', a: ['ohne'], w: 'ohne dass.' },
      { s: 'Sie fuhr nicht mit dem Auto. ___ nahm sie das Fahrrad.', a: ['Stattdessen'], w: 'Stattdessen.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'C1', items: [
      { w: ['Bei', 'Regen', 'fällt', 'das', 'Fest', 'aus'], p: '.', alt: [], ar: 'في حالة المطر يُلغى الاحتفال.', g: 'bei + Dativ.' },
      { w: ['Falls', 'es', 'regnet,', 'fällt', 'das', 'Fest', 'aus'], p: '.', alt: [], ar: 'إذا أمطرت يُلغى الاحتفال.', g: 'falls.' },
      { w: ['Durch', 'Sport', 'bleibt', 'man', 'gesund'], p: '.', alt: [], ar: 'بالرياضة يبقى المرء بصحّة جيّدة.', g: 'durch + Akkusativ.' },
      { w: ['Er', 'ging,', 'ohne', 'ein', 'Wort', 'zu', 'sagen'], p: '.', alt: [], ar: 'ذهب دون أن يقول كلمة.', g: 'ohne … zu.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'أين الخطأ؟', niveau: 'C1', items: [
      { s: 'Indem regelmäßiges Üben wird man besser.', f: 0, k: 'Durch', w: 'vor Nomen: Präposition durch.' },
      { s: 'Er übt regelmäßig. Indem wird er besser.', f: 3, k: 'Dadurch', w: 'Hauptsatz: Adverb dadurch.' },
      { s: 'Beeil dich, ohne kommst du zu spät.', f: 2, k: 'sonst', w: 'Adverb: sonst.' },
      { s: 'Im Gegensatz zu seinen Bruder ist er ruhig.', f: 3, k: 'seinem', w: 'im Gegensatz zu + Dativ.' },
      { s: 'Statt des Bus nahm ich ein Taxi.', f: 2, k: 'Busses', w: 'statt + Genitiv: des Busses.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Tipps zum Deutschlernen', ar: 'نصائح لتعلّم الألمانية', niveau: 'C1', stimme: 'w',
      saetze: [
        'Durch tägliches Hören gewöhnt man sich schnell an die Sprache.',
        'Man kann seinen Wortschatz erweitern, indem man jeden Tag zehn neue Wörter lernt.',
        'Falls man keinen Tandempartner findet, kann man auch mit sich selbst sprechen.',
        'Statt nur Grammatikregeln auswendig zu lernen, sollte man viele Beispielsätze bilden.',
        'Ohne regelmäßiges Wiederholen vergisst man die Wörter jedoch schnell.'
      ],
      fragen: [
        { s: 'Wie gewöhnt man sich an die Sprache?', o: ['durch tägliches Hören', 'durch Schreiben', 'durch Reisen'], a: 0, w: 'durch.' },
        { s: 'Wie erweitert man den Wortschatz?', o: ['indem man täglich zehn neue Wörter lernt', 'indem man fernsieht', 'indem man Grammatik lernt'], a: 0, w: 'indem.' },
        { s: 'Was kann man tun, falls man keinen Tandempartner hat?', o: ['mit sich selbst sprechen', 'einen Kurs bezahlen', 'aufhören'], a: 0, w: 'falls.' },
        { s: 'Was passiert ohne Wiederholen?', o: ['Man vergisst die Wörter.', 'Man lernt schneller.', 'Nichts.'], a: 0, w: 'ohne.' }
      ] },
    { id: 'h2', titel: 'Zwei Schwestern', ar: 'أختان', niveau: 'C1', stimme: 'm',
      saetze: [
        'Im Gegensatz zu ihrer Schwester Mona ist Salma sehr ordentlich.',
        'Während Mona alles spontan entscheidet, plant Salma jede Woche genau.',
        'Mona geht gern auf Partys, Salma hingegen bleibt lieber zu Hause und liest.',
        'Statt mit dem Auto zu fahren, nimmt Salma immer das Fahrrad.',
        'Trotz aller Unterschiede verstehen sich die beiden sehr gut.'
      ],
      fragen: [
        { s: 'Wer ist ordentlich?', o: ['Salma', 'Mona', 'beide'], a: 0, w: 'im Gegensatz zu.' },
        { s: 'Wie entscheidet Mona?', o: ['spontan', 'nach Plan', 'gar nicht'], a: 0, w: 'während.' },
        { s: 'Was macht Salma lieber?', o: ['zu Hause bleiben und lesen', 'auf Partys gehen', 'Auto fahren'], a: 0, w: 'hingegen.' },
        { s: 'Wie verstehen sich die Schwestern?', o: ['sehr gut', 'schlecht', 'gar nicht'], a: 0, w: 'trotz.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: '___ eine bessere Organisation könnte man Zeit sparen.', o: ['Durch', 'Indem', 'Dadurch'], a: 0, w: 'durch + A.' },
    { typ: 'mc', s: 'Man könnte Zeit sparen, ___ man besser organisiert.', o: ['indem', 'durch', 'dadurch'], a: 0, w: 'indem.' },
    { typ: 'mc', s: '___ Nebel fahren Sie bitte langsam.', o: ['Bei', 'Wenn', 'Falls'], a: 0, w: 'bei + D.' },
    { typ: 'mc', s: '___ Sie Fragen haben, melden Sie sich.', o: ['Falls', 'Bei', 'Dann'], a: 0, w: 'falls.' },
    { typ: 'mc', s: 'Zieh dich warm an, ___ erkältest du dich.', o: ['sonst', 'ohne', 'wenn'], a: 0, w: 'sonst.' },
    { typ: 'mc', s: '___ Schlüssel kommen wir nicht rein.', o: ['Ohne', 'Sonst', 'Wenn'], a: 0, w: 'ohne + A.' },
    { typ: 'mc', s: 'Ich trinke Tee, mein Mann ___ trinkt Kaffee.', o: ['hingegen', 'während', 'im Gegensatz'], a: 0, w: 'Adverb.' },
    { typ: 'mc', s: '___ ich Tee trinke, trinkt mein Mann Kaffee.', o: ['Während', 'Hingegen', 'Dagegen'], a: 0, w: 'Konnektor, Gegensatz.' },
    { typ: 'mc', s: '___ des geplanten Ausflugs gab es einen Filmabend.', o: ['Statt', 'Stattdessen', 'Ohne'], a: 0, w: 'statt + G.' },
    { typ: 'mc', s: 'Er nahm das Geld, ___ zu fragen.', o: ['ohne', 'statt', 'indem'], a: 0, w: 'ohne … zu.' },
    { typ: 'mc', s: 'Er übersetzte den Text ___ eines Wörterbuchs.', o: ['mithilfe', 'indem', 'dadurch'], a: 0, w: 'mithilfe + G.' },
    { typ: 'mc', s: 'Wir helfen Ihnen gern, ___ Sie rechtzeitig Bescheid geben.', o: ['sofern', 'sonst', 'ohne'], a: 0, w: 'sofern = vorausgesetzt, dass.' },
    { typ: 'luecke', s: '___ Krankheit melden Sie sich bitte beim Arzt. (Präposition, Bedingung)', a: ['Bei'], w: 'Bei.' },
    { typ: 'luecke', s: 'Er verbesserte sein Deutsch, ___ er jeden Tag las. (Mittel)', a: ['indem'], w: 'indem.' },
    { typ: 'luecke', s: 'Er las jeden Tag. ___ verbesserte er sein Deutsch. (Adverb, Mittel)', a: ['Dadurch', 'So'], w: 'Dadurch.' },
    { typ: 'luecke', s: 'Bitte zahlen Sie rechtzeitig, ___ müssen wir Mahngebühren berechnen.', a: ['andernfalls', 'sonst'], w: 'andernfalls.' },
    { typ: 'luecke', s: '___ Gegensatz zu dir mag ich Horrorfilme.', a: ['Im'], w: 'Im Gegensatz zu.' },
    { typ: 'luecke', s: 'Sie verließ das Büro, ___ dass es jemand merkte.', a: ['ohne'], w: 'ohne dass.' },
    { typ: 'luecke', s: '___ zu schlafen, arbeitete er die ganze Nacht.', a: ['Statt', 'Anstatt'], w: 'Statt … zu.' },
    { typ: 'luecke', s: 'Ich wollte anrufen. ___ habe ich eine E-Mail geschrieben. (an Stelle davon)', a: ['Stattdessen'], w: 'Stattdessen.' }
  ]
};
