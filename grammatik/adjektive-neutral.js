/* Grammatiktrainer – Modul Nominalisierte Adjektive (neutral) (B1, Einheit 66)
   etwas Neues, nichts Besonderes, viel Gutes, alles Gute, das Beste, das Wichtigste; Dativ mit etwas Neuem; etwas anderes */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['adjektive-neutral'] = {
  id: 'adjektive-neutral', titel: 'Adjektive als Nomen: etwas Neues', ar: 'الصفات كأسماء: etwas Neues', niveau: 'B1',
  intro: 'بعد etwas و nichts و viel و wenig نصنع من الصفة اسمًا محايدًا بالنهاية es، ونكتبه بحرف كبير، مثل etwas Neues (شيء جديد) و nichts Besonderes (لا شيء مميّز). وبعد alles و das تكون النهاية e، مثل alles Gute و das Beste.',
  tabVerben: ['🔤', 'تعبيرات شائعة'],
  tabPraep: ['🧩', 'الكلمات قبلها'],
  verbenTitel: 'Häufige Ausdrücke',
  verbenAr: 'تعبيرات نستخدمها كثيرًا',
  verbenText: 'في العمود الثالث النوع: بعد etwas و nichts النهاية es، وبعد alles و das النهاية e.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن تعبير',
  praepTitel: 'Welches Wort steht davor?',
  praepAr: 'الكلمة التي تأتي قبل الصفة',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى التعبيرات المكتوبة بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'etwas / nichts + Adjektiv', ar: 'شيء / لا شيء + صفة', svg: 'etwas-neues',
      text: 'بعد etwas و nichts و viel و wenig تأخذ الصفة النهاية es وتُكتب بحرف كبير.',
      bsp: [['Gibt es **etwas Neues**?', 'هل هناك جديد؟'],
            ['Im Fernsehen kommt **nichts Interessantes**.', 'لا يوجد شيء مثير في التلفاز.'],
            ['Ich wünsche dir **viel Gutes**.', 'أتمنّى لك كل الخير.']] },
    { titel: 'Im Dativ: -em', ar: 'في Dativ: النهاية em', svg: '',
      text: 'بعد حرف جرّ مع Dativ، مثل mit و von و zu، تصبح النهاية em.',
      bsp: [['Ich träume **von etwas Schönem**.', 'أحلم بشيء جميل.'],
            ['Wir beginnen **mit etwas Einfachem**.', 'نبدأ بشيء سهل.'],
            ['Das hat **mit nichts Gutem** zu tun.', 'هذا لا علاقة له بشيء جيّد.']] },
    { titel: 'alles + Adjektiv', ar: 'كل + صفة', svg: '',
      text: 'بعد alles تأخذ الصفة النهاية e، مثل الصفة بعد das. ونستخدمها كثيرًا في التهاني.',
      bsp: [['**Alles Gute** zum Geburtstag!', 'كل عام وأنت بخير!'],
            ['Ich wünsche dir **alles Liebe**.', 'أتمنّى لك كل الحبّ.'],
            ['Er hat **alles Wichtige** aufgeschrieben.', 'كتب كل شيء مهم.']] },
    { titel: 'das + Adjektiv', ar: 'أداة التعريف + صفة', svg: '',
      text: 'مع das نصنع اسمًا محايدًا، مثل das Gute (الشيء الجيّد) و das Neue (الجديد). في Nominativ و Akkusativ النهاية e، وفي Dativ النهاية en.',
      bsp: [['**Das Gute** an der Arbeit ist das Team.', 'الشيء الجيّد في العمل هو الفريق.'],
            ['**Das Schöne** an Hannover sind die Parks.', 'الجميل في هانوفر هي الحدائق.'],
            ['Ich denke oft **an das Alte** in Kairo.', 'أفكّر كثيرًا في الأشياء القديمة في القاهرة.']] },
    { titel: 'Superlativ: das Beste, das Wichtigste', ar: 'التفضيل: الأفضل، الأهمّ', svg: '',
      text: 'من صيغة التفضيل نصنع أيضًا أسماء، مثل das Beste و das Wichtigste و das Schönste. نستخدمها كثيرًا في الكلام والكتابة.',
      bsp: [['**Das Wichtigste** ist die Gesundheit.', 'الأهمّ هو الصحّة.'],
            ['Ich wünsche dir **das Beste**.', 'أتمنّى لك الأفضل.'],
            ['**Das Schönste** im Urlaub war das Meer.', 'أجمل شيء في الإجازة كان البحر.']] },
    { titel: 'Achtung: etwas anderes', ar: 'انتبه: etwas anderes', svg: '',
      text: 'الكلمة anderes نكتبها عادةً بحرف صغير، مثل etwas anderes و nichts anderes. ونقول أيضًا etwas mehr بدون نهاية.',
      bsp: [['Möchtest du **etwas anderes** trinken?', 'هل تريد أن تشرب شيئًا آخر؟'],
            ['Ich habe **nichts anderes** gehört.', 'لم أسمع شيئًا آخر.']] }
  ],

  tabellen: [
    { titel: 'Die Endungen', ar: 'النهايات',
      kopf: ['Kasus', 'etwas / nichts / viel / wenig', 'alles / das'],
      zeilen: [['Nominativ', 'etwas Neu**es**', 'das Neu**e** · alles Neu**e**'], ['Akkusativ', 'etwas Neu**es**', 'das Neu**e** · alles Neu**e**'], ['Dativ', 'mit etwas Neu**em**', 'mit dem Neu**en** · mit allem Neu**en**']] },
    { titel: 'Beispiele', ar: 'أمثلة',
      kopf: ['Adjektiv', 'etwas …', 'nichts …', 'alles …', 'das …'],
      zeilen: [['neu', 'etwas Neues', 'nichts Neues', 'alles Neue', 'das Neue'], ['gut', 'etwas Gutes', 'nichts Gutes', 'alles Gute', 'das Gute'], ['schön', 'etwas Schönes', 'nichts Schönes', 'alles Schöne', 'das Schöne'], ['wichtig', 'etwas Wichtiges', 'nichts Wichtiges', 'alles Wichtige', 'das Wichtige']] }
  ],

  // [Ausdruck, Arabisch, Typ, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['Alles Gute!', 'كل التمنيات الطيّبة!', 'alles + -e', '**Alles Gute** zum Geburtstag!', 'كل عام وأنت بخير!'],
      ['etwas Neues', 'شيء جديد', 'etwas + -es', 'Was gibt es **Neues**?', 'ما الجديد؟'],
      ['nichts Neues', 'لا جديد', 'nichts + -es', 'Es gibt **nichts Neues**.', 'لا يوجد جديد.'],
      ['etwas Kaltes', 'شيء بارد', 'etwas + -es', 'Ich möchte **etwas Kaltes** trinken.', 'أريد أن أشرب شيئًا باردًا.'],
      ['etwas Süßes', 'شيء حلو', 'etwas + -es', 'Nach dem Essen esse ich gern **etwas Süßes**.', 'بعد الأكل أحبّ أن آكل شيئًا حلوًا.']
    ],
    a2: [
      ['etwas Schönes', 'شيء جميل', 'etwas + -es', 'Wir machen am Wochenende **etwas Schönes**.', 'سنفعل شيئًا جميلًا في نهاية الأسبوع.'],
      ['nichts Besonderes', 'لا شيء مميّز', 'nichts + -es', 'Am Wochenende habe ich **nichts Besonderes** gemacht.', 'لم أفعل شيئًا مميّزًا في نهاية الأسبوع.'],
      ['viel Gutes', 'خير كثير', 'viel + -es', 'Er hat **viel Gutes** getan.', 'فعل خيرًا كثيرًا.'],
      ['etwas Warmes', 'شيء دافئ', 'etwas + -es', 'Zieh **etwas Warmes** an!', 'البس شيئًا دافئًا!'],
      ['Alles Liebe!', 'مع حبّي', 'alles + -e', '**Alles Liebe**, deine Mona', 'مع حبّي، منى'],
      ['das Beste', 'الأفضل', 'das + -e', 'Ich wünsche dir **das Beste**.', 'أتمنّى لك الأفضل.'],
      ['etwas anderes', 'شيء آخر', 'klein!', 'Ich möchte **etwas anderes**.', 'أريد شيئًا آخر.']
    ],
    b1: [
      ['das Wichtigste', 'الأهمّ', 'das + -e', '**Das Wichtigste** ist, dass du gesund bist.', 'الأهمّ أن تكون بصحّة جيّدة.'],
      ['das Gute an …', 'الجيّد في …', 'das + -e', '**Das Gute an** der Wohnung ist der Balkon.', 'الجيّد في الشقّة هي الشرفة.'],
      ['das Schöne an …', 'الجميل في …', 'das + -e', '**Das Schöne an** meinem Beruf ist der Kontakt mit Menschen.', 'الجميل في مهنتي هو التواصل مع الناس.'],
      ['das Schwierige', 'الصعب', 'das + -e', '**Das Schwierige** ist die Grammatik.', 'الصعب هو القواعد.'],
      ['etwas Interessantes', 'شيء مثير', 'etwas + -es', 'Ich habe **etwas Interessantes** gelesen.', 'قرأت شيئًا مثيرًا.'],
      ['nichts Schlimmes', 'لا شيء خطير', 'nichts + -es', 'Keine Sorge, es ist **nichts Schlimmes**.', 'لا تقلق، ليس شيئًا خطيرًا.'],
      ['wenig Neues', 'القليل من الجديد', 'wenig + -es', 'Die Zeitung bringt **wenig Neues**.', 'الجريدة لا تقدّم جديدًا يُذكر.'],
      ['alles Wichtige', 'كل ما هو مهم', 'alles + -e', 'Ich erkläre Ihnen **alles Wichtige**.', 'سأشرح لك كل ما هو مهم.'],
      ['mit etwas Neuem', 'بشيء جديد', 'Dativ: -em', 'Ich beginne **mit etwas Neuem**.', 'أبدأ بشيء جديد.'],
      ['das Neueste', 'آخر الأخبار', 'das + -e', 'Hast du schon **das Neueste** gehört?', 'هل سمعت آخر الأخبار؟'],
      ['im Allgemeinen', 'بشكل عام', 'Dativ: -en', '**Im Allgemeinen** bin ich zufrieden.', 'بشكل عام أنا راضٍ.'],
      ['im Großen und Ganzen', 'في المجمل', 'Dativ: -en', '**Im Großen und Ganzen** war der Kurs gut.', 'في المجمل كانت الدورة جيّدة.'],
      ['das Gleiche / dasselbe', 'نفس الشيء', 'das + -e', 'Ich nehme **das Gleiche**.', 'سآخذ نفس الشيء.'],
      ['Gutes tun', 'يفعل الخير', 'ohne Artikel', 'Im Ramadan wollen viele Menschen **Gutes** tun.', 'في رمضان يريد كثير من الناس فعل الخير.']
    ]
  },

  // [Wort davor, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['etwas', 'شيء', 'Ich habe **etwas Tolles** erlebt.', 'عشت شيئًا رائعًا.', '✨', '-es'],
    ['nichts', 'لا شيء', 'Er hat **nichts Falsches** gesagt.', 'لم يقل شيئًا خاطئًا.', '🚫', '-es'],
    ['viel', 'كثير', 'Wir haben **viel Neues** gelernt.', 'تعلّمنا الكثير من الجديد.', '➕', '-es'],
    ['wenig', 'قليل', 'Es gibt **wenig Positives** zu berichten.', 'هناك القليل من الإيجابي لنقوله.', '➖', '-es'],
    ['alles', 'كل', 'Ich wünsche dir **alles Gute**.', 'أتمنّى لك كل الخير.', '🎉', '-e'],
    ['das', 'أداة التعريف', '**Das Beste** kommt zum Schluss.', 'الأفضل يأتي في النهاية.', '🏆', '-e (Dat. -en)']
  ],
  praepHinweis: 'etwas و nichts و viel و wenig ← es. أمّا alles و das ← e.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Wähle die richtige Form', ar: 'اختر الشكل الصحيح', niveau: 'B1', items: [
      { s: 'Gibt es etwas ___?', o: ['Neues', 'Neue', 'neues'], a: 0, w: 'etwas + -es, groß.' },
      { s: '___ Gute zum Geburtstag!', o: ['Alles', 'Etwas', 'Viel'], a: 0, w: 'Alles Gute!' },
      { s: 'Heute ist nichts ___ passiert.', o: ['Besonderes', 'Besondere', 'besonderes'], a: 0, w: 'nichts + -es.' },
      { s: 'Das ___ ist die Gesundheit.', o: ['Wichtigste', 'Wichtigstes', 'wichtigste'], a: 0, w: 'das + -e.' },
      { s: 'Ich wünsche dir alles ___.', o: ['Liebe', 'Liebes', 'liebe'], a: 0, w: 'alles + -e.' },
      { s: 'Wir haben viel ___ gelernt.', o: ['Neues', 'Neue', 'Neuen'], a: 0, w: 'viel + -es.' },
      { s: 'Möchtest du etwas ___ trinken?', o: ['anderes', 'Anderen', 'andere'], a: 0, w: 'etwas anderes (klein).' },
      { s: 'Ich träume von etwas ___.', o: ['Schönem', 'Schönes', 'Schöne'], a: 0, w: 'von + Dativ ← -em.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze die Endung', ar: 'أكمل النهاية', niveau: 'B1', items: [
      { s: 'Ich habe etwas Interessant___ gelesen.', a: ['es'], w: 'etwas ← -es.' },
      { s: 'Alles Gut___ für die Prüfung!', a: ['e'], w: 'alles ← -e.' },
      { s: 'Das Schön___ am Sommer ist das Meer.', a: ['e'], w: 'das ← -e.' },
      { s: 'Es gibt nichts Neu___.', a: ['es'], w: 'nichts ← -es.' },
      { s: 'Ich koche heute etwas Ägyptisch___.', a: ['es'], w: 'etwas ← -es.' },
      { s: 'Wir beginnen mit etwas Leicht___.', a: ['em'], w: 'mit + Dativ ← -em.' },
      { s: 'Ich wünsche dir das Best___.', a: ['e'], w: 'das ← -e.' },
      { s: 'Er hat wenig Gut___ erzählt.', a: ['es'], w: 'wenig ← -es.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: '-es oder -e?', ar: 'النهاية es أم e؟', niveau: 'B1',
      gruppen: ['-es', '-e'], items: [
      { s: 'etwas *Gut_*', a: 0, w: 'etwas Gutes.' },
      { s: 'alles *Gut_*', a: 1, w: 'alles Gute.' },
      { s: 'nichts *Schlimm_*', a: 0, w: 'nichts Schlimmes.' },
      { s: 'das *Neu_*', a: 1, w: 'das Neue.' },
      { s: 'viel *Schön_*', a: 0, w: 'viel Schönes.' },
      { s: 'das *Wichtigst_*', a: 1, w: 'das Wichtigste.' },
      { s: 'wenig *Neu_*', a: 0, w: 'wenig Neues.' },
      { s: 'alles *Lieb_*', a: 1, w: 'alles Liebe.' }
    ] },
    { id: 'u4', typ: 'luecke', titel: 'Bilde das Nomen', ar: 'كوّن الاسم من الصفة', niveau: 'B1', items: [
      { s: 'Ich möchte etwas ___ essen. (süß)', a: ['Süßes'], w: 'etwas Süßes.' },
      { s: 'Zum Geburtstag: Alles ___! (gut)', a: ['Gute'], w: 'Alles Gute.' },
      { s: 'Es ist nichts ___. (schlimm)', a: ['Schlimmes'], w: 'nichts Schlimmes.' },
      { s: 'Das ___ an der Stadt sind die Menschen. (schön)', a: ['Schöne'], w: 'das Schöne.' },
      { s: 'Hast du etwas ___ gehört? (neu)', a: ['Neues'], w: 'etwas Neues.' },
      { s: 'Das ___ ist, pünktlich zu sein. (wichtig, Superlativ)', a: ['Wichtigste'], w: 'das Wichtigste.' }
    ] },
    { id: 'u5', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'B1', items: [
      { w: ['Gibt', 'es', 'etwas', 'Neues'], p: '?', alt: [], ar: 'هل هناك جديد؟', g: 'etwas Neues.' },
      { w: ['Ich', 'wünsche', 'dir', 'alles', 'Gute'], p: '!', alt: [], ar: 'أتمنّى لك كل الخير!', g: 'alles Gute.' },
      { w: ['Das', 'Wichtigste', 'ist', 'die', 'Familie'], p: '.', alt: [['Die', 'Familie', 'ist', 'das', 'Wichtigste']], ar: 'الأهمّ هو العائلة.', g: 'das Wichtigste.' },
      { w: ['Heute', 'ist', 'nichts', 'Besonderes', 'passiert'], p: '.', alt: [['Nichts', 'Besonderes', 'ist', 'heute', 'passiert']], ar: 'لم يحدث شيء مميّز اليوم.', g: 'nichts Besonderes.' },
      { w: ['Ich', 'möchte', 'etwas', 'Kaltes', 'trinken'], p: '.', alt: [], ar: 'أريد أن أشرب شيئًا باردًا.', g: 'etwas Kaltes.' },
      { w: ['Das', 'Gute', 'an', 'der', 'Wohnung', 'ist', 'die', 'Lage'], p: '.', alt: [], ar: 'الجيّد في الشقّة هو موقعها.', g: 'das Gute an …' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Gibt es etwas neues in der Firma?', f: 3, k: 'Neues', w: 'groß schreiben.' },
      { s: 'Alles Gutes zum Geburtstag, lieber Ali!', f: 1, k: 'Gute', w: 'alles ← -e.' },
      { s: 'Es ist nichts Schlimme passiert.', f: 3, k: 'Schlimmes', w: 'nichts ← -es.' },
      { s: 'Das Wichtigstes ist die Gesundheit.', f: 1, k: 'Wichtigste', w: 'das ← -e.' },
      { s: 'Ich habe viel Neue gelernt.', f: 3, k: 'Neues', w: 'viel ← -es.' },
      { s: 'Wir fangen mit etwas Einfaches an.', f: 4, k: 'Einfachem', w: 'mit + Dativ ← -em.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Eine Sprachnachricht', ar: 'رسالة صوتيّة', niveau: 'B1', stimme: 'w',
      saetze: [
        'Hallo Dina, hier ist Samar. Gibt es bei dir **etwas Neues**?',
        'Bei mir ist **nichts Besonderes** passiert, aber ich habe **etwas Schönes** für dich.',
        'Ich habe ein Rezept für **etwas Süßes** aus Ägypten gefunden: Basbousa!',
        '**Das Gute** daran ist, dass man nur wenige Zutaten braucht.',
        '**Das Wichtigste** ist, dass der Grieß gut mit Joghurt gemischt wird.',
        'Am Samstag möchte ich sie backen, und ich lade dich ein.',
        'Wir können auch **etwas anderes** kochen, wenn du möchtest.',
        'Ach ja, und **alles Gute** für deine Prüfung morgen!'
      ],
      fragen: [
        { s: 'Was hat Samar gefunden?', o: ['ein Rezept für Basbousa', 'eine neue Wohnung', 'einen Job'], a: 0, w: 'ein Rezept … Basbousa.' },
        { s: 'Was ist das Gute an dem Rezept?', o: ['Man braucht wenige Zutaten.', 'Es ist sehr schnell.', 'Es ist billig.'], a: 0, w: 'nur wenige Zutaten.' },
        { s: 'Was ist das Wichtigste?', o: ['Grieß gut mit Joghurt mischen', 'viel Zucker nehmen', 'lange backen'], a: 0, w: 'Grieß … Joghurt.' },
        { s: 'Was hat Dina morgen?', o: ['eine Prüfung', 'Geburtstag', 'einen Arzttermin'], a: 0, w: 'deine Prüfung morgen.' }
      ] },
    { id: 'h2', titel: 'Interview: Leben in Deutschland', ar: 'مقابلة: الحياة في ألمانيا', niveau: 'B1', stimme: 'm',
      saetze: [
        'Herr Saleh, was ist **das Schönste** an Ihrem Leben in Deutschland?',
        '**Das Schönste** ist für mich die Sicherheit für meine Kinder.',
        'Und was war am Anfang **das Schwierigste**?',
        '**Das Schwierigste** war die Sprache, ich habe am Anfang **nichts Wichtiges** verstanden.',
        'Aber ich habe jeden Tag **etwas Neues** gelernt.',
        'Heute arbeite ich als Busfahrer, und **das Gute** daran ist der Kontakt mit Menschen.',
        'Was vermissen Sie? – Ich vermisse **das Ägyptische**: die Familie, das Essen, die Sonne.',
        '**Im Großen und Ganzen** bin ich aber sehr zufrieden.'
      ],
      fragen: [
        { s: 'Was ist für Herrn Saleh das Schönste?', o: ['die Sicherheit für seine Kinder', 'das Wetter', 'das Essen'], a: 0, w: 'die Sicherheit für meine Kinder.' },
        { s: 'Was war am Anfang am schwierigsten?', o: ['die Sprache', 'die Arbeit', 'die Wohnung'], a: 0, w: 'die Sprache.' },
        { s: 'Als was arbeitet er heute?', o: ['als Busfahrer', 'als Koch', 'als Lehrer'], a: 0, w: 'als Busfahrer.' },
        { s: 'Was vermisst er?', o: ['Familie, Essen und Sonne', 'seine Arbeit', 'seine Freunde in Hannover'], a: 0, w: 'die Familie, das Essen, die Sonne.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Gibt es etwas ___?', o: ['Neues', 'Neue', 'Neuen'], a: 0, w: 'etwas + -es.' },
    { typ: 'mc', s: 'Alles ___!', o: ['Gute', 'Gutes', 'Guten'], a: 0, w: 'alles + -e.' },
    { typ: 'mc', s: 'Es ist nichts ___.', o: ['Schlimmes', 'Schlimme', 'schlimmes'], a: 0, w: 'nichts + -es.' },
    { typ: 'mc', s: 'Das ___ ist die Familie.', o: ['Wichtigste', 'Wichtigstes', 'Wichtigsten'], a: 0, w: 'das + -e.' },
    { typ: 'mc', s: 'Ich möchte etwas ___ essen.', o: ['Leichtes', 'Leichte', 'leichtes'], a: 0, w: 'etwas + -es.' },
    { typ: 'mc', s: 'Ich beginne mit etwas ___.', o: ['Neuem', 'Neues', 'Neuen'], a: 0, w: 'Dativ ← -em.' },
    { typ: 'mc', s: 'Wir haben viel ___ erlebt.', o: ['Schönes', 'Schöne', 'Schönen'], a: 0, w: 'viel + -es.' },
    { typ: 'mc', s: 'Ich wünsche dir das ___.', o: ['Beste', 'Bestes', 'Besten'], a: 0, w: 'das Beste.' },
    { typ: 'mc', s: 'Welche Schreibung ist richtig?', o: ['etwas Gutes', 'etwas gutes', 'Etwas gutes'], a: 0, w: 'Nomen groß.' },
    { typ: 'mc', s: 'Möchten Sie etwas ___?', o: ['anderes', 'Anderen', 'andere'], a: 0, w: 'etwas anderes.' },
    { typ: 'mc', s: 'Das ___ an der Arbeit ist das Team.', o: ['Gute', 'Gutes', 'Guten'], a: 0, w: 'das + -e.' },
    { typ: 'mc', s: '___ Großen und Ganzen war es gut.', o: ['Im', 'In', 'Am'], a: 0, w: 'im Großen und Ganzen.' },
    { typ: 'luecke', s: 'Ich habe etwas Toll___ gekauft.', a: ['es'], w: 'etwas ← -es.' },
    { typ: 'luecke', s: 'Alles Lieb___ zum Hochzeitstag!', a: ['e'], w: 'alles ← -e.' },
    { typ: 'luecke', s: 'Er hat nichts Falsch___ gemacht.', a: ['es'], w: 'nichts ← -es.' },
    { typ: 'luecke', s: 'Das Schön___ an Luxor sind die Tempel.', a: ['e'], w: 'das ← -e.' },
    { typ: 'luecke', s: 'Ich habe von etwas Gut___ geträumt.', a: ['em'], w: 'von + Dativ ← -em.' },
    { typ: 'luecke', s: 'Im Kurs lernen wir viel Neu___.', a: ['es'], w: 'viel ← -es.' },
    { typ: 'luecke', s: 'Ich möchte etwas ___ trinken. (warm)', a: ['Warmes'], w: 'etwas Warmes.' },
    { typ: 'luecke', s: 'Das ___ ist geschafft! (schwer, Superlativ)', a: ['Schwerste'], w: 'das Schwerste.' }
  ]
};
