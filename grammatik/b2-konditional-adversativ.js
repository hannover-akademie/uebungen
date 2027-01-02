/* Grammatiktrainer – Modul Konditionale und adversative Nebensätze (B2–C1)
   konditional: wenn, falls, sofern, im Fall, dass; Verb-Erst-Satz (Hast du Zeit, …); sonst/andernfalls; bei + Dat., ohne + Akk.; adversativ: während, wohingegen, (an)statt dass; dagegen, jedoch */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-konditional-adversativ'] = {
  id: 'b2-konditional-adversativ', titel: 'Konditionale und adversative Nebensätze', ar: 'جمل الشرط والمقابلة', niveau: 'B2–C1',
  intro: 'جمل الشرط تقول: بأيّ شرط يحدث شيء؟ (wenn، falls، sofern). ويمكن أن تبدأ جملة الشرط بالفعل دون wenn: Hast du Zeit, (dann) komm vorbei. جمل المقابلة (adversativ) تقارن بين شيئين مختلفين: während، wohingegen، dagegen.',
  tabVerben: ['🔀', 'الروابط'],
  tabPraep: ['🔁', 'بحرف جرّ'],
  verbenTitel: 'Konditionale und adversative Konnektoren',
  verbenAr: 'روابط الشرط والمقابلة',
  verbenText: 'العمود الثالث: نوع الرابط.',
  verbenSuche: 'Konnektor suchen … · ابحث عن رابط',
  praepTitel: 'Bedingung mit Präposition',
  praepAr: 'الشرط بحرف جرّ',
  praepSvg: 'praep',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى روابط الشرط والمقابلة. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'wenn, falls, sofern', ar: 'wenn وfalls وsofern', svg: 'nebensatz',
      text: 'wenn: شرط عامّ. falls: إذا حدث ذلك (احتمال أقلّ). sofern: بشرط أن (رسمي). الفعل في آخر الجملة.',
      bsp: [['**Wenn** ich Zeit habe, helfe ich dir.', 'إذا كان عندي وقت، أساعدك.'],
            ['**Falls** es regnet, nehmen wir den Schirm mit.', 'في حال أمطرت، نأخذ المظلّة.'],
            ['**Sofern** nichts dazwischenkommt, beginnen wir um 9 Uhr.', 'ما لم يطرأ شيء، نبدأ في التاسعة.']] },
    { titel: 'Bedingung ohne wenn', ar: 'الشرط دون wenn', svg: '',
      text: 'يمكن أن نحذف wenn ونبدأ الجملة بالفعل. الجملة الرئيسية تبدأ غالبًا بـ dann أو so.',
      bsp: [['**Hast** du Fragen, (dann) ruf mich an.', 'إن كانت عندك أسئلة، فاتّصل بي.'],
            ['**Sollten** Sie Probleme haben, melden Sie sich bitte.', 'إذا واجهتك مشكلات، تواصل معنا من فضلك.']] },
    { titel: 'sonst und andernfalls', ar: 'sonst وandernfalls', svg: '',
      text: 'sonst / andernfalls = وإلّا. يأتيان في المكان الأوّل، والفعل بعدهما مباشرة.',
      bsp: [['Beeil dich, **sonst** verpassen wir den Zug.', 'أسرع، وإلّا فاتنا القطار.'],
            ['Bitte zahlen Sie bis Freitag, **andernfalls** bekommen Sie eine Mahnung.', 'من فضلك ادفع حتّى الجمعة، وإلّا تلقّيت إنذارًا.']] },
    { titel: 'während und wohingegen', ar: 'während وwohingegen للمقابلة', svg: '',
      text: 'während لها معنيان: الزمن (بينما في الوقت نفسه) والمقابلة (في حين أنّ). wohingegen للمقابلة فقط (رسمي).',
      bsp: [['Mein Bruder liebt Fußball, **während** ich lieber lese.', 'أخي يحبّ كرة القدم، في حين أنّني أفضّل القراءة.'],
            ['In Kairo ist es heiß, **wohingegen** es in Hamburg oft regnet.', 'في القاهرة الجوّ حارّ، في حين أنّها تمطر كثيرًا في هامبورغ.']] },
    { titel: 'dagegen, jedoch, (an)statt dass', ar: 'dagegen وjedoch و(an)statt dass', svg: '',
      text: 'dagegen / hingegen / jedoch: ظروف للمقابلة (المكان الأوّل أو بعد الفعل). statt dass / anstatt dass: بدلًا من أن (جملة فرعية).',
      bsp: [['Er ist sehr ruhig. Seine Schwester **dagegen** redet viel.', 'هو هادئ جدًّا، أمّا أخته فتتكلّم كثيرًا.'],
            ['**Statt dass** er hilft, sieht er fern.', 'بدلًا من أن يساعد، يشاهد التلفاز.']] }
  ],

  tabellen: [
    { titel: 'Konditional', ar: 'الشرط',
      kopf: ['Form', 'Beispiel'],
      zeilen: [['wenn / falls / sofern', 'Falls du kommst, koche ich.'], ['Verb am Anfang', 'Kommst du, (dann) koche ich.'], ['sollte + Infinitiv', 'Sollte es regnen, bleiben wir hier.'], ['sonst / andernfalls', 'Komm pünktlich, sonst fangen wir ohne dich an.'], ['bei + Dat.', 'Bei Regen bleiben wir hier.'], ['ohne + Akk.', 'Ohne deine Hilfe schaffe ich das nicht.']] },
    { titel: 'Adversativ', ar: 'المقابلة',
      kopf: ['Form', 'Typ', 'Beispiel'],
      zeilen: [['während', 'Nebensatz', 'Er arbeitet, während sie studiert.'], ['wohingegen', 'Nebensatz', 'Er ist groß, wohingegen sie klein ist.'], ['(an)statt dass', 'Nebensatz', 'Statt dass er lernt, spielt er.'], ['dagegen / hingegen', 'Adverb', 'Sie dagegen ist klein.'], ['jedoch', 'Adverb', 'Er ist groß, sie jedoch ist klein.'], ['aber', 'Konjunktion', 'Er ist groß, aber sie ist klein.']] }
  ],

  // [Konnektor, Arabisch, Typ, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['wenn', 'إذا', 'Nebensatz', '**Wenn** du Hunger hast, iss etwas.', 'إذا كنت جائعًا، كُل شيئًا.'],
      ['falls', 'في حال', 'Nebensatz', '**Falls** ich später komme, fangt schon an.', 'في حال تأخّرت، ابدؤوا.'],
      ['sonst', 'وإلّا', 'Position 1', 'Zieh eine Jacke an, **sonst** erkältest du dich.', 'البس سترة، وإلّا أصبت بالبرد.'],
      ['während', 'في حين أنّ', 'Nebensatz', 'Ich trinke Tee, **während** meine Frau Kaffee trinkt.', 'أشرب الشاي، في حين تشرب زوجتي القهوة.'],
      ['aber', 'لكن', 'Position 0', 'Ich mag Fisch, **aber** mein Sohn mag ihn nicht.', 'أحبّ السمك، لكنّ ابني لا يحبّه.'],
      ['bei + Dat.', 'في حالة', 'Präposition', '**Bei** Fieber müssen Sie zu Hause bleiben.', 'في حالة الحمّى يجب أن تبقى في البيت.']
    ],
    b2: [
      ['sofern', 'بشرط أن / ما دام', 'Nebensatz (formell)', 'Wir kommen gern, **sofern** wir einen Babysitter finden.', 'نأتي بكلّ سرور، بشرط أن نجد جليسة أطفال.'],
      ['im Fall, dass', 'في حالة أنّ', 'Nebensatz', '**Im Fall, dass** der Flug ausfällt, bekommen Sie Ihr Geld zurück.', 'في حالة إلغاء الرحلة، تستردّ مالك.'],
      ['sollte …', 'إذا حدث أن', 'Verb am Anfang', '**Sollten** Sie Fragen haben, stehe ich gern zur Verfügung.', 'إذا كانت لديك أسئلة، فأنا في الخدمة.'],
      ['andernfalls', 'وإلّا', 'Position 1 (formell)', 'Bringen Sie alle Dokumente mit, **andernfalls** können wir Ihren Antrag nicht bearbeiten.', 'أحضر كلّ الوثائق، وإلّا لا نستطيع معالجة طلبك.'],
      ['wohingegen', 'في حين أنّ', 'Nebensatz (formell)', 'Die Stadt ist teuer, **wohingegen** das Land günstiger ist.', 'المدينة غالية، في حين أنّ الريف أرخص.'],
      ['dagegen / hingegen', 'أمّا … فـ', 'Adverb', 'Ich stehe früh auf. Mein Mann **dagegen** schläft lange.', 'أنا أستيقظ مبكّرًا، أمّا زوجي فينام طويلًا.'],
      ['jedoch', 'غير أنّ', 'Adverb', 'Das Angebot ist gut, **jedoch** zu teuer für uns.', 'العرض جيّد، غير أنّه غالٍ علينا.'],
      ['anstatt dass', 'بدلًا من أن', 'Nebensatz', '**Anstatt dass** wir streiten, sollten wir reden.', 'بدلًا من أن نتشاجر، علينا أن نتحدّث.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['bei + Dat.', 'في حالة', 'bei schlechtem Wetter', 'في حالة الطقس السيّئ', '🌧️', '= wenn das Wetter schlecht ist'],
    ['im Falle + Gen.', 'في حالة', 'im Falle eines Brandes', 'في حالة حريق', '🔥', '= falls es brennt'],
    ['ohne + Akk.', 'بدون', 'ohne Ticket', 'بدون تذكرة', '🎫', '= wenn man kein Ticket hat'],
    ['mit + Dat.', 'مع', 'mit etwas Glück', 'مع قليل من الحظّ', '🍀', '= wenn man Glück hat'],
    ['unter der Bedingung, dass', 'بشرط أنّ', 'unter der Bedingung, dass du hilfst', 'بشرط أن تساعد', '📝', 'formell']
  ],
  praepHinweis: 'لا تخلط: während الزمنية (Während ich koche, …) وwährend المقابلة (Ich koche, während er putzt = أمّا هو فينظّف). السياق يحدّد المعنى.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welcher Konnektor?', ar: 'أيّ رابط؟', niveau: 'B2', items: [
      { s: '___ es morgen regnet, fällt das Picknick aus.', o: ['Falls', 'Während', 'Obwohl'], a: 0, w: 'Bedingung.' },
      { s: 'Nimm den Schlüssel mit, ___ kommst du nicht rein.', o: ['sonst', 'falls', 'während'], a: 0, w: 'sonst = وإلّا.' },
      { s: 'Ich arbeite gern früh, ___ mein Kollege lieber abends arbeitet.', o: ['während', 'falls', 'sonst'], a: 0, w: 'Gegensatz.' },
      { s: 'Wir helfen gern, ___ wir Zeit haben.', o: ['sofern', 'wohingegen', 'sonst'], a: 0, w: 'Bedingung (formell).' },
      { s: 'Mein Vater ist streng. Meine Mutter ___ ist sehr locker.', o: ['dagegen', 'falls', 'sofern'], a: 0, w: 'Adverb, Gegensatz.' },
      { s: '___ er lernt, spielt er den ganzen Tag.', o: ['Anstatt dass', 'Falls', 'Sofern'], a: 0, w: 'anstatt dass.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Bedingung ohne wenn', ar: 'الشرط دون wenn', niveau: 'B2', items: [
      { s: 'Wenn du Hilfe brauchst, sag Bescheid. =', o: ['Brauchst du Hilfe, sag Bescheid.', 'Du brauchst Hilfe, sag Bescheid.', 'Hilfe brauchst du, sag Bescheid.'], a: 0, w: 'Verb am Anfang.' },
      { s: 'Falls Sie Fragen haben, rufen Sie an. =', o: ['Sollten Sie Fragen haben, rufen Sie an.', 'Sie sollten Fragen haben, rufen Sie an.', 'Haben Fragen Sie, rufen Sie an.'], a: 0, w: 'Sollten + Infinitiv.' },
      { s: 'Wenn das Wetter schön ist, grillen wir. =', o: ['Ist das Wetter schön, grillen wir.', 'Das Wetter ist schön, wir grillen.', 'Schön ist das Wetter, grillen wir.'], a: 0, w: 'Verb am Anfang.' },
      { s: 'Wenn es regnet, … =', o: ['Bei Regen …', 'Mit Regen …', 'Ohne Regen …'], a: 0, w: 'bei + Dat.' },
      { s: 'Wenn du mir nicht hilfst, schaffe ich es nicht. =', o: ['Ohne deine Hilfe schaffe ich es nicht.', 'Mit deiner Hilfe schaffe ich es nicht.', 'Bei deiner Hilfe schaffe ich es nicht.'], a: 0, w: 'ohne + Akk.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze', ar: 'أكمل', niveau: 'B2', items: [
      { s: '___ Sie verhindert sein sollten, sagen Sie bitte ab. (falls)', a: ['Falls'], w: 'Falls.' },
      { s: 'Sei pünktlich, ___ warten wir nicht. (وإلّا)', a: ['sonst', 'andernfalls'], w: 'sonst.' },
      { s: 'Er isst Fleisch, ___ seine Frau Vegetarierin ist. (Gegensatz, formell)', a: ['wohingegen', 'während'], w: 'wohingegen.' },
      { s: '___ Nebel fahren Sie bitte langsam. (Präposition)', a: ['Bei'], w: 'Bei.' },
      { s: '___ Sie Hilfe brauchen, melden Sie sich. (Verb am Anfang: sollen)', a: ['Sollten'], w: 'Sollten.' },
      { s: 'Das Hotel ist schön, ___ etwas laut. (غير أنّ)', a: ['jedoch', 'aber'], w: 'jedoch.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Falls', 'du', 'Zeit', 'hast,', 'komm', 'vorbei'], p: '!', alt: [], ar: 'إذا كان عندك وقت، تعالَ.', g: 'falls … hast.' },
      { w: ['Hast', 'du', 'Hunger,', 'dann', 'iss', 'etwas'], p: '!', alt: [], ar: 'إن كنت جائعًا، فكُل شيئًا.', g: 'Verb am Anfang.' },
      { w: ['Beeil', 'dich,', 'sonst', 'kommen', 'wir', 'zu', 'spät'], p: '!', alt: [], ar: 'أسرع، وإلّا تأخّرنا.', g: 'sonst + Verb.' },
      { w: ['Ich', 'koche,', 'während', 'mein', 'Mann', 'den', 'Tisch', 'deckt'], p: '.', alt: [], ar: 'أنا أطبخ، بينما يجهّز زوجي المائدة.', g: 'während + Verb am Ende.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Falls du kommst nicht, rufe ich dich an.', f: 2, k: 'nicht kommst', w: 'Verb am Ende: falls du nicht kommst.' },
      { s: 'Beeil dich, falls verpassen wir den Bus.', f: 2, k: 'sonst', w: 'وإلّا ← sonst + Verb.' },
      { s: 'Bei schlechtes Wetter bleiben wir zu Hause.', f: 1, k: 'schlechtem', w: 'bei + Dativ: bei schlechtem Wetter.' },
      { s: 'Ich trinke Tee, sonst mein Bruder Kaffee trinkt.', f: 3, k: 'während', w: 'Gegensatz ← während.' },
      { s: 'Sollten Sie Fragen hätten, rufen Sie an.', f: 3, k: 'haben', w: 'sollten + Infinitiv: haben.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Informationen zum Kurs', ar: 'معلومات عن الدورة', niveau: 'B2', stimme: 'w',
      saetze: [
        'Der Kurs beginnt am Montag um 9 Uhr, **sofern** sich genug Teilnehmer anmelden.',
        '**Falls** Sie krank sind, informieren Sie uns bitte vor Kursbeginn.',
        '**Sollten** Sie mehr als dreimal fehlen, bekommen Sie kein Zertifikat.',
        'Bitte zahlen Sie die Gebühr bis Freitag, **andernfalls** verlieren Sie Ihren Platz.',
        '**Bei** Fragen erreichen Sie uns täglich von 8 bis 16 Uhr.'
      ],
      fragen: [
        { s: 'Wann beginnt der Kurs?', o: ['am Montag um 9 Uhr', 'am Freitag um 8 Uhr', 'am Dienstag um 16 Uhr'], a: 0, w: 'Montag 9 Uhr.' },
        { s: 'Was sollen kranke Teilnehmer tun?', o: ['vor Kursbeginn informieren', 'einen Arzt schicken', 'nichts'], a: 0, w: 'informieren.' },
        { s: 'Wann bekommt man kein Zertifikat?', o: ['wenn man mehr als dreimal fehlt', 'wenn man zu spät zahlt', 'wenn man krank ist'], a: 0, w: 'mehr als dreimal fehlen.' },
        { s: 'Bis wann muss man zahlen?', o: ['bis Freitag', 'bis Montag', 'bis Ende des Monats'], a: 0, w: 'Freitag.' }
      ] },
    { id: 'h2', titel: 'Zwei Schwestern', ar: 'أختان', niveau: 'B2', stimme: 'm',
      saetze: [
        'Meine Schwestern Mona und Nora sind sehr verschieden.',
        'Mona steht jeden Tag um 5 Uhr auf, **während** Nora bis 10 Uhr schläft.',
        'Mona liebt die Berge, **wohingegen** Nora lieber ans Meer fährt.',
        'Mona kocht gern. Nora **dagegen** bestellt fast immer Essen.',
        '**Anstatt dass** sie streiten, lachen sie aber zusammen über ihre Unterschiede.'
      ],
      fragen: [
        { s: 'Wann steht Mona auf?', o: ['um 5 Uhr', 'um 10 Uhr', 'um 7 Uhr'], a: 0, w: '5 Uhr.' },
        { s: 'Wohin fährt Nora lieber?', o: ['ans Meer', 'in die Berge', 'in die Stadt'], a: 0, w: 'Meer.' },
        { s: 'Was macht Nora beim Essen?', o: ['Sie bestellt Essen.', 'Sie kocht.', 'Sie isst bei Mona.'], a: 0, w: 'bestellt.' },
        { s: 'Wie gehen die Schwestern mit ihren Unterschieden um?', o: ['Sie lachen darüber.', 'Sie streiten oft.', 'Sie sprechen nicht miteinander.'], a: 0, w: 'lachen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: '___ ich im Lotto gewinne, kaufe ich ein Haus.', o: ['Falls', 'Während', 'Sonst'], a: 0, w: 'falls.' },
    { typ: 'mc', s: 'Lern mehr, ___ bestehst du die Prüfung nicht.', o: ['sonst', 'falls', 'wohingegen'], a: 0, w: 'sonst.' },
    { typ: 'mc', s: '___ Sie Interesse haben, schreiben Sie uns.', o: ['Sollten', 'Sollen', 'Solltet'], a: 0, w: 'Sollten Sie.' },
    { typ: 'mc', s: 'Er mag Kaffee, ___ sie Tee bevorzugt.', o: ['während', 'sofern', 'sonst'], a: 0, w: 'Gegensatz.' },
    { typ: 'mc', s: '___ Glatteis ist das Autofahren gefährlich.', o: ['Bei', 'Ohne', 'Mit'], a: 0, w: 'bei.' },
    { typ: 'mc', s: '___ Ticket dürfen Sie nicht einsteigen.', o: ['Ohne', 'Bei', 'Mit'], a: 0, w: 'ohne.' },
    { typ: 'mc', s: 'Wir kommen, ___ das Wetter mitspielt.', o: ['sofern', 'wohingegen', 'dagegen'], a: 0, w: 'sofern.' },
    { typ: 'mc', s: 'Die Kinder spielen draußen. Die Eltern ___ sitzen im Café.', o: ['dagegen', 'falls', 'sofern'], a: 0, w: 'dagegen.' },
    { typ: 'mc', s: 'Hast du Lust, ___ komm mit.', o: ['dann', 'sonst', 'wohingegen'], a: 0, w: 'dann.' },
    { typ: 'mc', s: 'In Ägypten ist der Sommer heiß, ___ er in Norwegen kühl ist.', o: ['wohingegen', 'sofern', 'sonst'], a: 0, w: 'wohingegen.' },
    { typ: 'mc', s: '___ er hilft, sitzt er nur herum.', o: ['Statt dass', 'Sofern', 'Falls'], a: 0, w: 'statt dass.' },
    { typ: 'mc', s: 'Im Falle ___ Feuers benutzen Sie die Treppe.', o: ['eines', 'einem', 'ein'], a: 0, w: 'Genitiv.' },
    { typ: 'luecke', s: '___ es regnet, bleiben wir drinnen. (Bedingung, f…)', a: ['Falls'], w: 'Falls.' },
    { typ: 'luecke', s: 'Nimm einen Schirm mit, ___ wirst du nass.', a: ['sonst'], w: 'sonst.' },
    { typ: 'luecke', s: '___ Regen fällt das Fest aus. (Präposition)', a: ['Bei'], w: 'Bei.' },
    { typ: 'luecke', s: '___ du Zeit, dann ruf mich an. (haben, Verb am Anfang)', a: ['Hast'], w: 'Hast.' },
    { typ: 'luecke', s: 'Ich lese gern, ___ mein Mann lieber Filme sieht. (Gegensatz)', a: ['während', 'wohingegen'], w: 'während.' },
    { typ: 'luecke', s: 'Er ist laut. Sie ___ ist sehr leise. (أمّا)', a: ['dagegen', 'hingegen'], w: 'dagegen.' },
    { typ: 'luecke', s: '___ deine Hilfe hätte ich es nicht geschafft. (Präposition)', a: ['Ohne'], w: 'Ohne.' },
    { typ: 'luecke', s: 'Wir fahren ans Meer, ___ das Auto repariert ist. (formell: بشرط)', a: ['sofern'], w: 'sofern.' }
  ]
};
