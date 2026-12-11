/* Grammatiktrainer – Modul Position von „nicht“ (B2, Kapitel B·6)
   Satznegation (nicht am Ende / vor dem zweiten Verbteil / vor verbnahen Teilen) · Teilnegation (nicht vor dem Satzteil, oft mit sondern) · nicht vs. kein */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-nicht'] = {
  id: 'b2-nicht', titel: 'Position von „nicht“', ar: 'موقع أداة النفي nicht', niveau: 'B2',
  intro: 'نستخدم nicht لننفي الجملة كلّها أو جزءًا منها فقط. إذا نفينا الجملة كلّها، تذهب nicht إلى الخلف: قبل الجزء الأخير من الفعل وقبل الأجزاء المرتبطة بالفعل. وإذا نفينا جزءًا واحدًا، تقف nicht قبله مباشرةً، وغالبًا تأتي بعده sondern.',
  tabVerben: ['🚫', 'nicht قبل …'],
  tabPraep: ['⚖️', 'nicht أم kein؟'],
  verbenTitel: 'Wo steht „nicht“?',
  verbenAr: 'أمثلة لموقع nicht حسب الحالة',
  verbenText: 'العمود الثالث يبيّن القاعدة.',
  verbenSuche: 'Beispiel suchen … · ابحث عن مثال',
  praepTitel: 'nicht oder kein?',
  praepAr: 'متى نستخدم nicht ومتى kein؟',
  praepSvg: 'negation',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى موقع nicht وإلى kein. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Satznegation: nicht möglichst weit hinten', ar: 'نفي الجملة كلّها: nicht في الخلف', svg: 'negation',
      text: 'إذا كان الفعل كلمة واحدة، تقف nicht غالبًا في آخر الجملة، بعد المفعول المعرَّف وبعد ظروف الزمان.',
      bsp: [['Ich verstehe dich **nicht**.', 'لا أفهمك.'],
            ['Er kennt den Weg heute **nicht**.', 'هو لا يعرف الطريق اليوم.'],
            ['Wir besuchen unsere Tante morgen **nicht**.', 'لن نزور خالتنا غدًا.']] },
    { titel: 'nicht vor dem zweiten Verbteil', ar: 'nicht قبل الجزء الأخير من الفعل', svg: '',
      text: 'إذا كان في آخر الجملة جزء من الفعل (Partizip، مصدر، بادئة)، تقف nicht قبله.',
      bsp: [['Ich habe den Film **nicht** gesehen.', 'لم أشاهد الفيلم.'],
            ['Wir können heute **nicht** kommen.', 'لا نستطيع المجيء اليوم.'],
            ['Der Bus fährt heute **nicht** ab.', 'الحافلة لا تنطلق اليوم.']] },
    { titel: 'nicht vor verbnahen Teilen', ar: 'nicht قبل الأجزاء المرتبطة بالفعل', svg: '',
      text: 'تقف nicht قبل الخبر (krank، Arzt) وقبل الاتجاه والمكان المطلوبين، وقبل المفعول مع حرف جرّ ثابت، وقبل التراكيب الثابتة. وتقف أيضًا قبل ظروف الطريقة.',
      bsp: [['Sie ist **nicht** krank.', 'هي ليست مريضة.'],
            ['Ich fahre morgen **nicht** nach Berlin.', 'لن أسافر غدًا إلى برلين.'],
            ['Er wartet **nicht** auf den Bus.', 'هو لا ينتظر الحافلة.'],
            ['Sie spricht **nicht** laut.', 'هي لا تتكلّم بصوت عالٍ.']] },
    { titel: 'Teilnegation: nicht vor einem Satzteil', ar: 'نفي جزء واحد: nicht قبله مباشرةً', svg: '',
      text: 'إذا أردنا نفي جزء معيّن فقط، نضع nicht قبله مباشرةً، وغالبًا نذكر الصحيح بعده مع sondern.',
      bsp: [['Ich fahre **nicht morgen**, sondern übermorgen nach Berlin.', 'لن أسافر غدًا، بل بعد غد إلى برلين.'],
            ['**Nicht ich** habe das gesagt, sondern mein Bruder.', 'لست أنا من قال ذلك، بل أخي.'],
            ['Er hat **nicht den Brief**, sondern die E-Mail gelesen.', 'لم يقرأ الرسالة، بل البريد الإلكتروني.']] },
    { titel: 'nicht oder kein?', ar: 'nicht أم kein؟', svg: '',
      text: 'kein نفي للاسم النكرة (ein) والاسم بدون أداة. أمّا nicht فننفي بها الفعل والصفة والاسم المعرَّف وأسماء العلم.',
      bsp: [['Ich habe **kein** Auto. (ein Auto)', 'ليس عندي سيّارة.'],
            ['Ich brauche **keine** Hilfe. (Hilfe)', 'لا أحتاج إلى مساعدة.'],
            ['Das ist **nicht** mein Auto. / Ich kenne **nicht** Herrn Ali, sondern seinen Bruder.', 'هذه ليست سيّارتي. / لا أعرف السيّد علي، بل أخاه.']] }
  ],

  tabellen: [
    { titel: 'Satznegation: Wo steht nicht?', ar: 'نفي الجملة: أين تقف nicht؟',
      kopf: ['Satz', 'Position von nicht', 'Regel'],
      zeilen: [['Ich kaufe das Kleid **nicht**.', 'am Ende', 'ein Verb, bestimmtes Objekt'], ['Ich habe das Kleid **nicht** gekauft.', 'vor dem Partizip', 'zweiter Verbteil'], ['Das Kleid ist **nicht** teuer.', 'vor dem Adjektiv', 'Prädikativ'], ['Ich gehe **nicht** ins Kino.', 'vor der Richtung', 'verbnah'], ['Ich denke **nicht** an die Arbeit.', 'vor der Präposition', 'Präpositionalergänzung'], ['Er fährt **nicht** gern Auto.', 'vor gern / Auto fahren', 'modal + feste Verbindung']] },
    { titel: 'nicht und kein', ar: 'nicht و kein',
      kopf: ['positiv', 'negativ', 'warum?'],
      zeilen: [['Ich habe **ein** Fahrrad.', 'Ich habe **kein** Fahrrad.', 'unbestimmter Artikel'], ['Ich trinke Kaffee.', 'Ich trinke **keinen** Kaffee.', 'ohne Artikel'], ['Ich kenne **den** Mann.', 'Ich kenne den Mann **nicht**.', 'bestimmter Artikel'], ['Sie ist müde.', 'Sie ist **nicht** müde.', 'Adjektiv'], ['Er arbeitet.', 'Er arbeitet **nicht**.', 'Verb']] }
  ],

  // [Beispiel kurz, Arabisch, Regel, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['nicht + Partizip', 'قبل اسم المفعول', 'zweiter Verbteil', 'Ich habe meine Hausaufgaben **nicht** gemacht.', 'لم أحلّ واجباتي.'],
      ['nicht + Infinitiv', 'قبل المصدر', 'zweiter Verbteil', 'Ich kann heute **nicht** schwimmen gehen.', 'لا أستطيع اليوم الذهاب للسباحة.'],
      ['nicht + Adjektiv', 'قبل الصفة', 'Prädikativ', 'Das Essen ist **nicht** scharf.', 'الطعام ليس حارًّا.'],
      ['nicht + Richtung', 'قبل الاتجاه', 'verbnah', 'Wir fahren dieses Jahr **nicht** ans Meer.', 'لن نسافر هذا العام إلى البحر.'],
      ['nicht am Ende', 'في آخر الجملة', 'ein Verb', 'Ich finde meinen Schlüssel **nicht**.', 'لا أجد مفتاحي.']
    ],
    b2: [
      ['nicht + Präpositionalergänzung', 'قبل حرف الجرّ الثابت', 'verbnah', 'Sie interessiert sich **nicht** für Politik.', 'هي لا تهتمّ بالسياسة.'],
      ['nicht + Funktionsverbgefüge', 'قبل التركيب', 'verbnah', 'Das kommt **nicht** in Frage.', 'هذا غير وارد.'],
      ['nicht + modale Angabe', 'قبل ظرف الطريقة', 'modal', 'Er fährt **nicht** vorsichtig.', 'هو لا يقود بحذر.'],
      ['Zeitangabe + nicht', 'بعد ظرف الزمان', 'Satznegation', 'Ich arbeite morgen **nicht**.', 'لن أعمل غدًا.'],
      ['nicht …, sondern …', 'ليس … بل …', 'Teilnegation', 'Sie kommt **nicht heute**, sondern morgen.', 'لن تأتي اليوم بل غدًا.'],
      ['nicht nur …, sondern auch', 'ليس فقط … بل أيضًا', 'Doppelkonnektor', 'Er spricht **nicht nur** Arabisch, **sondern auch** Deutsch.', 'لا يتكلّم العربية فقط، بل الألمانية أيضًا.'],
      ['gar nicht / überhaupt nicht', 'إطلاقًا', 'Verstärkung', 'Das gefällt mir **überhaupt nicht**.', 'هذا لا يعجبني إطلاقًا.']
    ]
  },

  // [Fall, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['ein / eine ← kein', 'النكرة', 'Ich habe **keine** Zeit.', 'ليس عندي وقت.', '0️⃣', 'unbestimmt'],
    ['ohne Artikel ← kein', 'بدون أداة', 'Er trinkt **keinen** Tee.', 'لا يشرب الشاي.', '🫖', 'Nomen ohne Artikel'],
    ['der / die / das ← nicht', 'المعرّف', 'Ich kenne den Film **nicht**.', 'لا أعرف الفيلم.', '🎬', 'bestimmt'],
    ['Possessivartikel ← nicht', 'أداة الملكية', 'Das ist **nicht** mein Handy.', 'هذا ليس هاتفي.', '📱', 'mein, dein …'],
    ['Verb / Adjektiv ← nicht', 'الفعل والصفة', 'Ich bin **nicht** müde.', 'لست متعبًا.', '😴', 'immer nicht'],
    ['kein …, sondern', 'ليس … بل', 'Das ist **kein** Tee, sondern Kaffee.', 'هذا ليس شايًا بل قهوة.', '🔄', 'Korrektur']
  ],
  praepHinweis: 'سؤال سريع: هل يمكن أن أقول «ein» أو لا شيء قبل الاسم؟ ← kein. وفي كل الحالات الأخرى ← nicht.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Wohin gehört nicht?', ar: 'اختر الجملة الصحيحة', niveau: 'B2', items: [
      { s: 'Satznegation:', o: ['Ich habe den Brief nicht geschrieben.', 'Ich habe nicht den Brief geschrieben.', 'Ich nicht habe den Brief geschrieben.'], a: 0, w: 'nicht vor dem Partizip.' },
      { s: 'Satznegation:', o: ['Sie ist heute nicht zu Hause.', 'Sie ist nicht heute zu Hause.', 'Sie ist heute zu Hause nicht.'], a: 0, w: 'nicht vor dem Ort, nach der Zeit.' },
      { s: 'Satznegation:', o: ['Ich kenne deinen Bruder nicht.', 'Ich kenne nicht deinen Bruder.', 'Ich nicht kenne deinen Bruder.'], a: 0, w: 'ein Verb ← nicht am Ende.' },
      { s: 'Satznegation:', o: ['Wir warten nicht auf dich.', 'Wir warten auf dich nicht.', 'Nicht wir warten auf dich.'], a: 0, w: 'nicht vor der Präpositionalergänzung.' },
      { s: 'Teilnegation (nicht morgen):', o: ['Ich komme nicht morgen, sondern am Freitag.', 'Ich komme morgen nicht, sondern am Freitag.', 'Ich nicht komme morgen, sondern am Freitag.'], a: 0, w: 'nicht direkt vor dem negierten Teil.' },
      { s: 'Satznegation:', o: ['Er kann nicht gut tanzen.', 'Er kann gut nicht tanzen.', 'Er kann gut tanzen nicht.'], a: 0, w: 'nicht vor der modalen Angabe.' },
      { s: 'Satznegation:', o: ['Der Zug fährt heute nicht ab.', 'Der Zug fährt nicht heute ab.', 'Der Zug fährt heute ab nicht.'], a: 0, w: 'nicht vor dem Präfix.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'nicht oder kein?', ar: 'اختر nicht أو kein بالشكل الصحيح', niveau: 'B2', items: [
      { s: 'Ich habe heute ___ Zeit.', o: ['keine', 'nicht', 'kein'], a: 0, w: 'Zeit ohne Artikel ← keine.' },
      { s: 'Das ist ___ mein Koffer.', o: ['nicht', 'kein', 'keiner'], a: 0, w: 'Possessivartikel ← nicht.' },
      { s: 'Wir haben ___ Auto.', o: ['kein', 'nicht', 'keinen'], a: 0, w: 'ein Auto ← kein Auto.' },
      { s: 'Der Film war ___ spannend.', o: ['nicht', 'kein', 'keine'], a: 0, w: 'Adjektiv ← nicht.' },
      { s: 'Ich trinke ___ Kaffee mehr.', o: ['keinen', 'nicht', 'kein'], a: 0, w: 'Kaffee (m, Akk.) ← keinen.' },
      { s: 'Ich verstehe die Frage ___.', o: ['nicht', 'keine', 'kein'], a: 0, w: 'bestimmter Artikel ← nicht.' },
      { s: 'Das ist ___ Problem für mich.', o: ['kein', 'nicht', 'keine'], a: 0, w: 'ein Problem ← kein Problem.' }
    ] },
    { id: 'u3', typ: 'satzbau', titel: 'Verneine den Satz', ar: 'رتّب الجملة المنفية', niveau: 'B2', items: [
      { w: ['Ich', 'habe', 'das', 'Buch', 'nicht', 'gelesen'], p: '.', alt: [['Das', 'Buch', 'habe', 'ich', 'nicht', 'gelesen']], ar: 'لم أقرأ الكتاب.', g: 'nicht vor dem Partizip.' },
      { w: ['Sie', 'fährt', 'morgen', 'nicht', 'nach', 'Hause'], p: '.', alt: [['Morgen', 'fährt', 'sie', 'nicht', 'nach', 'Hause']], ar: 'لن تسافر غدًا إلى البيت.', g: 'nicht vor der Richtung.' },
      { w: ['Er', 'ist', 'heute', 'nicht', 'müde'], p: '.', alt: [['Heute', 'ist', 'er', 'nicht', 'müde']], ar: 'هو ليس متعبًا اليوم.', g: 'nicht vor dem Adjektiv.' },
      { w: ['Wir', 'können', 'leider', 'nicht', 'kommen'], p: '.', alt: [['Leider', 'können', 'wir', 'nicht', 'kommen']], ar: 'للأسف لا نستطيع المجيء.', g: 'nicht vor dem Infinitiv.' },
      { w: ['Ich', 'interessiere', 'mich', 'nicht', 'für', 'Fußball'], p: '.', alt: [['Für', 'Fußball', 'interessiere', 'ich', 'mich', 'nicht']], ar: 'لا أهتمّ بكرة القدم.', g: 'nicht vor für.' }
    ] },
    { id: 'u4', typ: 'sortieren', titel: 'Satz- oder Teilnegation?', ar: 'صنّف: نفي الجملة كلّها أم نفي جزء؟', niveau: 'B2',
      gruppen: ['Satznegation', 'Teilnegation'], items: [
      { s: 'Ich habe ihn *nicht* gesehen.', a: 0, w: 'Die ganze Aussage ist negiert.' },
      { s: 'Sie kommt heute *nicht*.', a: 0, w: 'nicht am Ende.' },
      { s: 'Er ist *nicht* krank.', a: 0, w: 'vor dem Prädikativ.' },
      { s: 'Wir fahren *nicht* nach Kairo.', a: 0, w: 'vor der Richtung.' },
      { s: '*Nicht* ich, sondern Ali hat angerufen.', a: 1, w: 'nur das Subjekt ist negiert.' },
      { s: 'Ich komme *nicht* heute, sondern morgen.', a: 1, w: 'nur die Zeit ist negiert.' },
      { s: 'Er hat *nicht* den Tee, sondern den Kaffee bestellt.', a: 1, w: 'nur das Objekt ist negiert.' },
      { s: 'Sie wohnt *nicht* in Kairo, sondern in Giseh.', a: 1, w: 'Korrektur mit sondern.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ أو الموجودة في المكان الخطأ', niveau: 'B2', items: [
      { s: 'Ich habe nicht das Geld gestern bekommen.', f: 2, k: 'das Geld gestern nicht bekommen', w: 'Satznegation ← nicht vor dem Partizip.' },
      { s: 'Wir haben nicht Zeit für einen Ausflug.', f: 2, k: 'keine', w: 'Zeit ohne Artikel ← keine.' },
      { s: 'Er kann tanzen nicht, weil er krank ist.', f: 3, k: 'nicht tanzen', w: 'nicht vor dem Infinitiv.' },
      { s: 'Das ist kein mein Problem, sondern deins.', f: 2, k: 'nicht', w: 'Possessivartikel ← nicht.' },
      { s: 'Sie geht ins Kino nicht, weil sie müde ist.', f: 4, k: 'nicht ins Kino', w: 'nicht vor der Richtung.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Ein schlechter Tag', ar: 'يوم سيّئ', niveau: 'B2', stimme: 'm',
      saetze: [
        'Heute Morgen hat mein Wecker **nicht** geklingelt.',
        'Ich hatte **keine** Zeit mehr für ein Frühstück.',
        'Der Bus ist **nicht** gekommen, deshalb musste ich zu Fuß gehen.',
        'Im Büro war mein Chef **nicht** freundlich, weil ich zu spät war.',
        'Zum Glück war die Besprechung **nicht** heute, **sondern** erst morgen.'
      ],
      fragen: [
        { s: 'Was ist am Morgen passiert?', o: ['Der Wecker hat nicht geklingelt.', 'Er hat lange gefrühstückt.', 'Er ist früh aufgewacht.'], a: 0, w: 'mein Wecker hat nicht geklingelt.' },
        { s: 'Warum hat er nicht gefrühstückt?', o: ['Er hatte keine Zeit.', 'Er hatte keinen Hunger.', 'Es gab kein Brot.'], a: 0, w: 'keine Zeit mehr.' },
        { s: 'Wie ist er ins Büro gekommen?', o: ['zu Fuß', 'mit dem Bus', 'mit dem Taxi'], a: 0, w: 'musste ich zu Fuß gehen.' },
        { s: 'Wann ist die Besprechung?', o: ['morgen', 'heute', 'nächste Woche'], a: 0, w: 'nicht heute, sondern erst morgen.' }
      ] },
    { id: 'h2', titel: 'Wohnungssuche', ar: 'البحث عن شقّة', niveau: 'B2', stimme: 'w',
      saetze: [
        'Die erste Wohnung war schön, aber sie hatte **keinen** Balkon.',
        'Die zweite Wohnung lag **nicht** im Zentrum, **sondern** weit draußen.',
        'Die Vermieterin hat uns die dritte Wohnung leider **nicht** gezeigt, weil sie krank war.',
        'Die vierte Wohnung war **gar nicht** teuer, und die Nachbarn waren sehr nett.',
        'Wir haben **nicht** lange überlegt und den Vertrag sofort unterschrieben.'
      ],
      fragen: [
        { s: 'Was hatte die erste Wohnung nicht?', o: ['einen Balkon', 'eine Küche', 'ein Bad'], a: 0, w: 'keinen Balkon.' },
        { s: 'Wo lag die zweite Wohnung?', o: ['weit draußen', 'im Zentrum', 'neben der Uni'], a: 0, w: 'nicht im Zentrum, sondern weit draußen.' },
        { s: 'Warum haben sie die dritte Wohnung nicht gesehen?', o: ['Die Vermieterin war krank.', 'Sie war schon vermietet.', 'Sie war zu teuer.'], a: 0, w: 'weil sie krank war.' },
        { s: 'Welche Wohnung haben sie genommen?', o: ['die vierte', 'die erste', 'die zweite'], a: 0, w: 'die vierte Wohnung … sofort unterschrieben.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich habe den Film ___.', o: ['nicht gesehen', 'gesehen nicht', 'kein gesehen'], a: 0, w: 'nicht vor dem Partizip.' },
    { typ: 'mc', s: 'Sie ist ___.', o: ['nicht verheiratet', 'verheiratet nicht', 'kein verheiratet'], a: 0, w: 'nicht vor dem Adjektiv.' },
    { typ: 'mc', s: 'Ich habe ___ Geschwister.', o: ['keine', 'nicht', 'kein'], a: 0, w: 'Plural ohne Artikel ← keine.' },
    { typ: 'mc', s: 'Er wohnt ___ in Kairo, sondern in Assiut.', o: ['nicht', 'kein', 'keine'], a: 0, w: 'Teilnegation ← nicht.' },
    { typ: 'mc', s: 'Wir fahren ___ ans Meer.', o: ['dieses Jahr nicht', 'nicht dieses Jahr nicht', 'dieses Jahr kein'], a: 0, w: 'Zeit, dann nicht vor der Richtung.' },
    { typ: 'mc', s: 'Das ist ___ Problem.', o: ['kein', 'nicht', 'keine'], a: 0, w: 'ein Problem ← kein.' },
    { typ: 'mc', s: 'Ich kenne die Antwort ___.', o: ['nicht', 'keine', 'kein'], a: 0, w: 'bestimmter Artikel ← nicht am Ende.' },
    { typ: 'mc', s: 'Er hat ___ angerufen.', o: ['mich nicht', 'nicht mich', 'kein mich'], a: 0, w: 'Pronomen vor nicht.' },
    { typ: 'mc', s: '___ ich habe das Fenster geöffnet, sondern meine Schwester.', o: ['Nicht', 'Kein', 'Keine'], a: 0, w: 'Teilnegation des Subjekts.' },
    { typ: 'mc', s: 'Der Kurs fängt morgen ___.', o: ['nicht an', 'an nicht', 'kein an'], a: 0, w: 'nicht vor dem Präfix.' },
    { typ: 'mc', s: 'Er denkt ___ an seine Prüfung.', o: ['nicht', 'kein', 'keine'], a: 0, w: 'nicht vor der Präposition.' },
    { typ: 'mc', s: 'Das gefällt mir ___.', o: ['überhaupt nicht', 'überhaupt kein', 'nicht überhaupt'], a: 0, w: 'Verstärkung: überhaupt nicht.' },
    { typ: 'luecke', s: 'Ich habe heute ___ Hunger. (kein-)', a: ['keinen'], w: 'Hunger (m, Akk.) ← keinen.' },
    { typ: 'luecke', s: 'Er ist leider ___ gekommen.', a: ['nicht'], w: 'nicht vor dem Partizip.' },
    { typ: 'luecke', s: 'Das ist ___ meine Tasche, sondern deine.', a: ['nicht'], w: 'Possessivartikel ← nicht.' },
    { typ: 'luecke', s: 'Wir haben ___ Kinder. (kein-)', a: ['keine'], w: 'Plural ← keine.' },
    { typ: 'luecke', s: 'Sie spricht ___ nur Englisch, sondern auch Französisch.', a: ['nicht'], w: 'nicht nur …, sondern auch.' },
    { typ: 'luecke', s: 'Ich brauche ___ Hilfe, danke. (kein-)', a: ['keine'], w: 'Hilfe ohne Artikel ← keine.' },
    { typ: 'luecke', s: 'Der Zug ist heute ___ pünktlich.', a: ['nicht'], w: 'Adjektiv ← nicht.' },
    { typ: 'luecke', s: 'Ich gehe heute ___ zur Arbeit, weil ich krank bin.', a: ['nicht'], w: 'nicht vor der Richtung.' }
  ]
};
