/* Grammatiktrainer – Modul Zusammengesetzte Verben (A1–B1, Einheit 47)
   Nomen + Verb (Rad fahren), Verb + Verb (spazieren gehen, kennenlernen), Adjektiv + Verb (sauber machen), Schreibung und Satzstellung */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['zusammengesetzte-verben'] = {
  id: 'zusammengesetzte-verben', titel: 'Zusammengesetzte Verben', ar: 'الأفعال المركّبة', niveau: 'A1–B1',
  intro: 'بعض الأفعال تتكوّن من جزأين: اسم مع فعل مثل Rad fahren، أو فعل مع فعل مثل spazieren gehen، أو صفة مع فعل مثل sauber machen. في الجملة يُصرَّف الجزء الثاني فقط ويقف في المكان الثاني، ويذهب الجزء الأول إلى آخر الجملة. ستتعلّم هنا أيضًا متى نكتب الجزأين منفصلين ومتى نكتبهما كلمة واحدة.',
  tabPraep: ['✍️', 'الكتابة'],
  verbenTitel: 'Zusammengesetzte Verben',
  verbenAr: 'أفعال مركّبة حسب المستوى',
  verbenText: 'كل فعل مع معناه وصيغة الـ Perfekt ومثال.',
  praepTitel: 'Getrennt oder zusammen schreiben?',
  praepAr: 'نكتبها منفصلة أم متّصلة؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. الأفعال المركّبة بخط عريض. ثم أجب عن الأسئلة. يمكنك إخفاء النص لتتدرّب على الفهم بالسمع فقط.',

  erklaerung: [
    { titel: 'Zwei Teile im Satz', ar: 'جزءان في الجملة', svg: 'zv-stellung',
      text: 'الجزء الثاني هو الفعل الذي نصرّفه، ويأتي في المكان الثاني. أما الجزء الأول فلا يتغيّر، ويأتي في آخر الجملة، تمامًا مثل البادئة في الأفعال المنفصلة.',
      bsp: [['Ich **fahre** jeden Tag **Rad**.', 'أركب الدرّاجة كل يوم.'],
            ['Wir **gehen** am Abend **spazieren**.', 'نتمشّى في المساء.'],
            ['Ich **mache** die Küche **sauber**.', 'أنظّف المطبخ.']] },
    { titel: 'Nomen + Verb', ar: 'اسم + فعل (A1)', svg: '',
      text: 'في أفعال مثل Rad fahren و Auto fahren يبقى الاسم منفصلًا ويُكتب بحرف كبير. وهو يأتي دائمًا بدون أداة.',
      bsp: [['Kannst du **Auto fahren**?', 'هل تستطيع قيادة السيارة؟'],
            ['Meine Tochter **spielt** gern **Klavier**.', 'ابنتي تحب العزف على البيانو.'],
            ['Im Winter **fahren** wir **Ski**.', 'في الشتاء نتزلّج.']] },
    { titel: 'Verb + Verb', ar: 'فعل + فعل (A1–A2)', svg: '',
      text: 'مع أفعال الحركة مثل gehen يأتي فعل آخر في صيغة المصدر ليقول ماذا نفعل هناك. ويُكتب الفعلان منفصلين، والفعل الأول يذهب إلى آخر الجملة.',
      bsp: [['Am Samstag **gehen** wir **einkaufen**.', 'يوم السبت نذهب للتسوّق.'],
            ['**Gehst** du heute **schwimmen**?', 'هل تذهب للسباحة اليوم؟'],
            ['Wir **gehen** heute Abend **essen**.', 'نذهب الليلة لتناول الطعام في الخارج.']] },
    { titel: 'kennenlernen', ar: 'يتعرّف على (A1–A2)', svg: '',
      text: 'الفعل kennenlernen يُكتب في المصدر كلمة واحدة، ويجوز أيضًا كتابته كلمتين. وفي الجملة ينفصل: الجزء kennen يذهب إلى آخر الجملة.',
      bsp: [['Ich möchte dich besser **kennenlernen**.', 'أريد أن أتعرّف عليك أكثر.'],
            ['Im Kurs **lerne** ich viele Leute **kennen**.', 'في الدورة أتعرّف على أشخاص كثيرين.'],
            ['Wo **habt** ihr euch **kennengelernt**?', 'أين تعرّفتم على بعضكم؟']] },
    { titel: 'Adjektiv + Verb', ar: 'صفة + فعل (A2)', svg: '',
      text: 'مع صفات مثل sauber، kaputt، fertig، leer نصنع أفعالًا تصف نتيجة الفعل. وتُكتب الصفة منفصلة غالبًا، وتأتي في آخر الجملة.',
      bsp: [['Bitte **mach** deinen Teller **leer**.', 'من فضلك أكمل طبقك.'],
            ['Das Handy ist **kaputt gegangen**.', 'تعطّل الهاتف.'],
            ['Ich **mache** zuerst meine Hausaufgaben **fertig**.', 'أنهي واجباتي أولًا.']] },
    { titel: 'bleiben und lassen + Verb', ar: 'bleiben و lassen مع فعل (A2–B1)', svg: '',
      text: 'مع bleiben و lassen يأتي فعل آخر في صيغة المصدر، مثل stehen bleiben أي «يتوقّف». وفي الـ Perfekt يأتي الفعل الأول قبل الـ Partizip II.',
      bsp: [['Der Bus **bleibt** an der Ampel **stehen**.', 'يتوقّف الأتوبيس عند الإشارة.'],
            ['Bitte **bleiben** Sie **sitzen**.', 'ابقَ جالسًا من فضلك. (رسمي)'],
            ['Ich **habe** meinen Schirm im Bus **liegen lassen**.', 'نسيت مظلّتي في الأتوبيس.']] },
    { titel: 'Perfekt, Modalverb, Nebensatz', ar: 'في الأزمنة والجمل المختلفة (A2–B1)', svg: '',
      text: 'في الـ Perfekt يأتي الجزء الأول قبل الـ Partizip II مباشرة. ومع فعل الكيفية يأتي الفعلان معًا في المصدر في الآخر. وفي الجملة الفرعية يذهب كل شيء إلى الآخر.',
      bsp: [['Gestern **bin** ich **Rad gefahren**.', 'أمس ركبت الدرّاجة.'],
            ['Wir **sind** am Nil **spazieren gegangen**.', 'تمشّينا على النيل.'],
            ['Ich **möchte** heute **schwimmen gehen**.', 'أريد أن أذهب للسباحة اليوم.'],
            ['Ich bin müde, weil ich zwei Stunden **Fußball gespielt habe**.', 'أنا متعب لأنني لعبت كرة القدم ساعتين.']] },
    { titel: 'Zusammen geschrieben: teilnehmen, stattfinden', ar: 'أفعال تُكتب متّصلة (B1)', svg: '',
      text: 'بعض الأفعال المركّبة من اسم وفعل أصبحت كلمة واحدة، وتُكتب بحرف صغير. وهي تعمل مثل الأفعال المنفصلة، وتأخذ ge أو zu في الوسط.',
      bsp: [['Ich **nehme** am Kurs **teil**.', 'أشارك في الدورة.'],
            ['Das Fest **findet** im Park **statt**.', 'يُقام الحفل في الحديقة.'],
            ['Es ist wichtig, regelmäßig **teilzunehmen**.', 'من المهم المشاركة بانتظام.'],
            ['Die Prüfung **hat** gestern **stattgefunden**.', 'أُقيم الامتحان أمس.']] }
  ],

  tabellen: [
    { titel: 'Drei Typen', ar: 'ثلاثة أنواع',
      kopf: ['Typ', 'Infinitiv', 'Präsens', 'Perfekt'],
      zeilen: [['Nomen + Verb', 'Rad fahren', 'ich **fahre** … **Rad**', 'ich bin Rad **gefahren**'],
               ['Nomen + Verb', 'Fußball spielen', 'ich **spiele** … **Fußball**', 'ich habe Fußball **gespielt**'],
               ['Verb + Verb', 'spazieren gehen', 'ich **gehe** … **spazieren**', 'ich bin spazieren **gegangen**'],
               ['Verb + Verb', 'kennenlernen', 'ich **lerne** … **kennen**', 'ich habe … **kennengelernt**'],
               ['Adjektiv + Verb', 'sauber machen', 'ich **mache** … **sauber**', 'ich habe … sauber **gemacht**'],
               ['Adjektiv + Verb', 'kaputt gehen', 'es **geht** … **kaputt**', 'es ist kaputt **gegangen**']],
      hinweis: 'الفعل الأخير يحدّد هل نستخدم haben أو sein في الـ Perfekt: fahren و gehen مع sein.' },
    { titel: 'Satzstellung', ar: 'ترتيب الجملة',
      kopf: ['Satzart', 'Position 2', 'Mitte', 'Ende'],
      zeilen: [['Präsens', 'Ich **gehe**', 'heute', '**einkaufen**.'],
               ['Frage', '**Fährst** du', 'gern', '**Rad**?'],
               ['Modalverb', 'Ich **kann**', 'nicht', '**Auto fahren**.'],
               ['Perfekt', 'Wir **sind**', 'gestern', '**schwimmen gegangen**.'],
               ['Nebensatz', '…, weil ich', 'heute', '**Klavier spiele**.'],
               ['zu-Infinitiv (B1)', 'Ich habe Lust,', 'mit dir', '**spazieren zu gehen**.']],
      hinweis: 'مع zu: نكتب zu بين الجزأين إذا كانا منفصلين، ونكتبها داخل الكلمة إذا كانا متّصلين: kennenzulernen، teilzunehmen.' },
    { titel: 'Häufige Verben', ar: 'أفعال شائعة',
      kopf: ['Nomen + Verb', 'Verb + Verb', 'Adjektiv + Verb'],
      zeilen: [['Rad fahren', 'spazieren gehen', 'sauber machen'], ['Auto fahren', 'einkaufen gehen', 'kaputt machen / gehen'], ['Ski fahren', 'schwimmen gehen', 'fertig machen'],
               ['Fußball spielen', 'essen gehen', 'leer machen'], ['Klavier spielen', 'tanzen gehen', 'warm machen'], ['Schlange stehen', 'kennenlernen', 'offen lassen'],
               ['Bescheid sagen', 'stehen bleiben', 'frei haben'], ['Eis laufen', 'liegen lassen', 'leicht machen'], ['Platz nehmen', 'sitzen bleiben', 'warm halten']] },
    { titel: 'Getrennt oder zusammen?', ar: 'قواعد الكتابة',
      kopf: ['Regel', 'Beispiel'],
      zeilen: [['Nomen + Verb: meistens getrennt, Nomen groß', 'Rad fahren, Klavier spielen, Angst haben'],
               ['Nomen hat seine Bedeutung verloren: zusammen, klein', 'teilnehmen, stattfinden, heimgehen, eislaufen / Eis laufen'],
               ['Verb + Verb: getrennt', 'spazieren gehen, stehen bleiben, liegen lassen'],
               ['kennenlernen: beides möglich', 'kennenlernen / kennen lernen'],
               ['Adjektiv + Verb wörtlich: meistens getrennt', 'sauber machen, kaputt gehen'],
               ['Adjektiv + Verb mit neuer Bedeutung: zusammen', 'freisprechen (يبرّئ)، festhalten (يمسك)، schwarzfahren (يركب بدون تذكرة)']],
      hinweis: 'إذا لم تكن متأكدًا فاكتب منفصلًا مع اسم أو فعل، فهذا صحيح في أغلب الحالات.' }
  ],

  // [Verb, Arabisch, Perfekt, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['Rad fahren', 'يركب الدرّاجة', 'ist Rad gefahren', 'Am Wochenende **fahre** ich **Rad**.', 'في عطلة نهاية الأسبوع أركب الدرّاجة.'],
      ['Auto fahren', 'يقود السيارة', 'ist Auto gefahren', 'Mein Vater **fährt** gut **Auto**.', 'أبي يقود السيارة جيدًا.'],
      ['Fußball spielen', 'يلعب كرة القدم', 'hat Fußball gespielt', 'Die Jungen **spielen** im Park **Fußball**.', 'يلعب الأولاد كرة القدم في الحديقة.'],
      ['Klavier spielen', 'يعزف على البيانو', 'hat Klavier gespielt', '**Spielst** du **Klavier**?', 'هل تعزف على البيانو؟'],
      ['spazieren gehen', 'يتمشّى', 'ist spazieren gegangen', 'Wir **gehen** am Nil **spazieren**.', 'نتمشّى على النيل.'],
      ['einkaufen gehen', 'يذهب للتسوّق', 'ist einkaufen gegangen', 'Ich **gehe** nach der Arbeit **einkaufen**.', 'أذهب للتسوّق بعد العمل.'],
      ['schwimmen gehen', 'يذهب للسباحة', 'ist schwimmen gegangen', 'Im Sommer **gehen** wir oft **schwimmen**.', 'في الصيف نذهب كثيرًا للسباحة.'],
      ['essen gehen', 'يأكل في مطعم', 'ist essen gegangen', 'Heute **gehen** wir **essen**.', 'اليوم نأكل في مطعم.'],
      ['kennenlernen', 'يتعرّف على', 'hat kennengelernt', 'Ich **lerne** im Kurs neue Leute **kennen**.', 'أتعرّف في الدورة على أشخاص جدد.'],
      ['Ski fahren', 'يتزلّج', 'ist Ski gefahren', 'Wir **fahren** im Winter in den Alpen **Ski**.', 'نتزلّج في الشتاء في جبال الألب.'],
      ['tanzen gehen', 'يذهب للرقص', 'ist tanzen gegangen', 'Am Freitag **gehen** sie **tanzen**.', 'يوم الجمعة يذهبون للرقص.']
    ],
    a2: [
      ['sauber machen', 'ينظّف', 'hat sauber gemacht', 'Am Samstag **machen** wir die Wohnung **sauber**.', 'يوم السبت ننظّف الشقة.'],
      ['kaputt gehen', 'يتعطّل', 'ist kaputt gegangen', 'Meine Brille ist **kaputt gegangen**.', 'تكسّرت نظارتي.'],
      ['kaputt machen', 'يكسر', 'hat kaputt gemacht', 'Wer **hat** das Glas **kaputt gemacht**?', 'مَن كسر الكوب؟'],
      ['fertig machen', 'ينهي', 'hat fertig gemacht', 'Ich **mache** das Essen **fertig**.', 'أنهي إعداد الطعام.'],
      ['stehen bleiben', 'يتوقّف', 'ist stehen geblieben', 'Die Uhr **ist stehen geblieben**.', 'توقّفت الساعة.'],
      ['sitzen bleiben', 'يبقى جالسًا / يرسب', 'ist sitzen geblieben', 'Bitte **bleiben** Sie **sitzen**.', 'ابقَ جالسًا من فضلك. (رسمي)'],
      ['liegen lassen', 'ينسى شيئًا في مكان', 'hat liegen lassen', 'Ich **habe** mein Handy im Taxi **liegen lassen**.', 'نسيت هاتفي في التاكسي.'],
      ['Schlange stehen', 'يقف في الطابور', 'hat Schlange gestanden', 'Beim Amt **stehen** viele Leute **Schlange**.', 'في المصلحة يقف كثيرون في الطابور.'],
      ['Bescheid sagen', 'يخبر', 'hat Bescheid gesagt', '**Sag** mir bitte **Bescheid**!', 'أخبرني من فضلك!'],
      ['Platz nehmen', 'يجلس (رسمي)', 'hat Platz genommen', 'Bitte **nehmen** Sie **Platz**.', 'تفضّل بالجلوس. (رسمي)'],
      ['frei haben', 'يكون في إجازة', 'hat frei gehabt', 'Am Freitag **habe** ich **frei**.', 'يوم الجمعة أنا في إجازة.']
    ],
    b1: [
      ['teilnehmen', 'يشارك', 'hat teilgenommen', 'Ich **nehme** an einem Integrationskurs **teil**.', 'أشارك في دورة اندماج.'],
      ['stattfinden', 'يُقام', 'hat stattgefunden', 'Die Hochzeit **findet** in Kairo **statt**.', 'يُقام الزفاف في القاهرة.'],
      ['Angst haben', 'يخاف', 'hat Angst gehabt', 'Er **hat Angst** vor der Prüfung.', 'يخاف من الامتحان.'],
      ['Eis laufen / eislaufen', 'يتزلّج على الجليد', 'ist Eis gelaufen', 'Die Kinder **laufen** im Winter **Eis**.', 'يتزلّج الأطفال على الجليد في الشتاء.'],
      ['heimgehen', 'يعود إلى البيت', 'ist heimgegangen', 'Nach der Party **sind** wir **heimgegangen**.', 'بعد الحفلة عدنا إلى البيت.'],
      ['offen lassen', 'يترك مفتوحًا', 'hat offen gelassen', 'Wer **hat** die Tür **offen gelassen**?', 'مَن ترك الباب مفتوحًا؟'],
      ['schwerfallen', 'يصعب على', 'ist schwergefallen', 'Die Grammatik **fällt** mir **schwer**.', 'القواعد صعبة عليّ.'],
      ['leichtfallen', 'يسهل على', 'ist leichtgefallen', 'Das Sprechen **fällt** ihr **leicht**.', 'الكلام سهل عليها.'],
      ['festhalten', 'يمسك بقوة', 'hat festgehalten', 'Bitte **halten** Sie sich **fest**!', 'تمسّك جيدًا من فضلك! (رسمي)'],
      ['schwarzfahren', 'يركب بدون تذكرة', 'ist schwarzgefahren', 'Wer **schwarzfährt**, muss 60 Euro zahlen.', 'مَن يركب بدون تذكرة يدفع ستين يورو.'],
      ['Rücksicht nehmen', 'يراعي', 'hat Rücksicht genommen', 'Bitte **nehmen** Sie **Rücksicht** auf ältere Menschen.', 'راعِ كبار السن من فضلك. (رسمي)'],
      ['spazieren fahren', 'يقوم بجولة بالسيارة', 'ist spazieren gefahren', 'Am Sonntag **fahren** wir am Meer **spazieren**.', 'يوم الأحد نتجوّل بالسيارة على البحر.']
    ]
  },

  // [Form, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Nomen + Verb', 'منفصل، والاسم بحرف كبير', 'Ich **fahre** gern **Rad**.', 'أحب ركوب الدرّاجة.', '', 'Rad fahren، Auto fahren، Fußball spielen، Klavier spielen.'],
    ['Verb + Verb', 'منفصل', 'Wir **gehen** heute **spazieren**.', 'نتمشّى اليوم.', '', 'spazieren gehen، stehen bleiben، liegen lassen.'],
    ['kennenlernen', 'الصيغتان صحيحتان', 'Ich will ihn **kennenlernen**.', 'أريد أن أتعرّف عليه.', '', 'kennenlernen أو kennen lernen.'],
    ['Adjektiv + Verb', 'منفصل غالبًا', 'Ich **mache** das Bad **sauber**.', 'أنظّف الحمّام.', '', 'sauber machen، kaputt gehen، fertig machen.'],
    ['Adjektiv + Verb mit neuer Bedeutung', 'متّصل (B1)', 'Er **ist schwarzgefahren**.', 'ركب بدون تذكرة.', '', 'schwarzfahren، festhalten، freisprechen.'],
    ['Nomen ohne eigene Bedeutung', 'متّصل وبحرف صغير (B1)', 'Viele Menschen **nehmen** an der Demo **teil**.', 'يشارك كثيرون في المظاهرة.', '', 'teilnehmen، stattfinden، heimgehen.'],
    ['beides möglich', 'منفصل أو متّصل (B1)', 'Wir **laufen** gern **Eis**.', 'نحب التزلّج على الجليد.', '', 'Eis laufen / eislaufen، kennenlernen / kennen lernen.'],
    ['mit zu', 'مع zu (B1)', 'Ich habe keine Lust, **einkaufen zu gehen**.', 'ليست عندي رغبة في الذهاب للتسوّق.', '', 'منفصل: Rad zu fahren. متّصل: teilzunehmen، kennenzulernen.']
  ],
  praepHinweis: 'تذكّر: الجزء الذي نصرّفه يأتي في المكان الثاني، والجزء الآخر يذهب إلى آخر الجملة. وفي الـ Perfekt يأتي الجزء الأول قبل الـ Partizip II مباشرة.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Die richtige Form', ar: 'اختر الصيغة الصحيحة', niveau: 'A1', items: [
      { s: 'Ich ___ jeden Morgen Rad.', o: ['fahre', 'fährt', 'fahren'], a: 0, w: 'ich ← fahre، و Rad في الآخر.' },
      { s: 'Wir gehen am Sonntag ___.', o: ['spazieren', 'spaziert', 'spazierst'], a: 0, w: 'الفعل الأول يبقى مصدرًا في الآخر.' },
      { s: '___ du gern Fußball?', o: ['Spielst', 'Spielt', 'Spielen'], a: 0, w: 'du ← spielst.' },
      { s: 'Ich ___ heute schwimmen.', o: ['gehe', 'geht', 'gehen'], a: 0, w: 'ich ← gehe.' },
      { s: 'Sie lernt im Kurs viele Leute ___.', o: ['kennen', 'kennenlernen', 'kennt'], a: 0, w: 'lernen في المكان الثاني، و kennen في الآخر.' },
      { s: 'Mein Bruder ___ sehr gut Auto.', o: ['fährt', 'fahrt', 'fahre'], a: 0, w: 'er ← fährt.' },
      { s: 'Wir ___ heute Abend essen.', o: ['gehen', 'geht', 'gehst'], a: 0, w: 'wir ← gehen.' },
      { s: 'Ich mache die Küche ___.', o: ['sauber', 'sauberer', 'saubere'], a: 0, w: 'الصفة بدون نهاية في الآخر.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Das fehlende Wort', ar: 'اكتب الجزء الناقص', niveau: 'A1–A2', items: [
      { s: 'Am Samstag gehen wir ___. (يتسوّق)', a: ['einkaufen'], w: 'einkaufen gehen.' },
      { s: 'Meine Tochter spielt gern ___. (بيانو)', a: ['Klavier'], w: 'Klavier spielen.' },
      { s: 'Wo habt ihr euch kennen___? (Perfekt)', a: ['gelernt'], w: 'kennengelernt.' },
      { s: 'Der Bus bleibt an der Ampel ___. (يتوقّف)', a: ['stehen'], w: 'stehen bleiben.' },
      { s: 'Bitte sag mir ___! (يخبر)', a: ['Bescheid'], w: 'Bescheid sagen.' },
      { s: 'Mein Handy ist kaputt ___. (Perfekt von gehen)', a: ['gegangen'], w: 'kaputt gehen ← ist kaputt gegangen.' },
      { s: 'Gestern bin ich mit Freunden ___ gefahren. (درّاجة)', a: ['Rad'], w: 'Rad fahren ← Rad gefahren.' },
      { s: 'Bitte nehmen Sie ___! (يجلس)', a: ['Platz'], w: 'Platz nehmen.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'Welcher Typ?', ar: 'صنّف الفعل المظلّل', niveau: 'A1–A2',
      gruppen: ['Nomen + Verb', 'Verb + Verb', 'Adjektiv + Verb'], items: [
      { s: '*Rad fahren*', a: 0, w: 'Rad اسم.' },
      { s: '*spazieren gehen*', a: 1, w: 'spazieren فعل.' },
      { s: '*sauber machen*', a: 2, w: 'sauber صفة.' },
      { s: '*Fußball spielen*', a: 0, w: 'Fußball اسم.' },
      { s: '*kennenlernen*', a: 1, w: 'kennen فعل.' },
      { s: '*kaputt gehen*', a: 2, w: 'kaputt صفة.' },
      { s: '*Schlange stehen*', a: 0, w: 'Schlange اسم.' },
      { s: '*stehen bleiben*', a: 1, w: 'stehen فعل.' },
      { s: '*fertig machen*', a: 2, w: 'fertig صفة.' },
      { s: '*Ski fahren*', a: 0, w: 'Ski اسم.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'Perfekt', ar: 'اختر صيغة الـ Perfekt', niveau: 'A2', items: [
      { s: 'Gestern ___ ich Rad gefahren.', o: ['bin', 'habe', 'hat'], a: 0, w: 'fahren ← sein.' },
      { s: 'Wir sind am Nil spazieren ___.', o: ['gegangen', 'gegeht', 'gehen'], a: 0, w: 'gehen ← gegangen.' },
      { s: 'Ich habe meinen Mann in Kairo ___.', o: ['kennengelernt', 'gekennenlernt', 'kennenlernt'], a: 0, w: 'kennen + gelernt.' },
      { s: 'Die Kinder ___ Fußball gespielt.', o: ['haben', 'sind', 'hat'], a: 0, w: 'spielen ← haben.' },
      { s: 'Ich habe das Bad sauber ___.', o: ['gemacht', 'gesaubert', 'machen'], a: 0, w: 'sauber gemacht.' },
      { s: 'Die Uhr ___ stehen geblieben.', o: ['ist', 'hat', 'wird'], a: 0, w: 'bleiben ← sein.' },
      { s: 'Ich habe den Schirm im Bus liegen ___.', o: ['lassen', 'gelasst', 'lässt'], a: 0, w: 'Perfekt: habe … liegen lassen (وتُقبل أيضًا liegen gelassen).' },
      { s: 'Am Abend ___ wir essen gegangen.', o: ['sind', 'haben', 'hat'], a: 0, w: 'gehen ← sein.' }
    ] },
    { id: 'u5', typ: 'mc', titel: 'Getrennt oder zusammen?', ar: 'اختر الكتابة الصحيحة', niveau: 'A2–B1', items: [
      { s: 'Ich möchte ___.', o: ['Rad fahren', 'radfahren', 'Radfahren'], a: 0, w: 'اسم + فعل: منفصل، والاسم بحرف كبير.' },
      { s: 'Wir wollen heute ___.', o: ['spazieren gehen', 'spazierengehen', 'Spazieren gehen'], a: 0, w: 'فعل + فعل: منفصل.' },
      { s: 'Ich nehme am Kurs ___.', o: ['teil', 'Teil', 'teilen'], a: 0, w: 'teilnehmen ← teil بحرف صغير.' },
      { s: 'Das Konzert findet im Park ___.', o: ['statt', 'Statt', 'stadt'], a: 0, w: 'stattfinden ← statt.' },
      { s: 'Es ist schön, dich ___.', o: ['kennenzulernen', 'zu kennenlernen', 'kennen zulernen'], a: 0, w: 'zu داخل الكلمة: kennenzulernen.' },
      { s: 'Ich habe keine Lust, ___.', o: ['Rad zu fahren', 'zu Rad fahren', 'Radzufahren'], a: 0, w: 'zu بين الجزأين المنفصلين.' },
      { s: 'Mathe ist schwer. Mathe ___ mir schwer.', o: ['fällt', 'macht', 'geht'], a: 0, w: 'schwerfallen = يصعب على.' },
      { s: 'Er ist ohne Ticket gefahren. Er ist ___.', o: ['schwarzgefahren', 'schwarz gefahren', 'Schwarz gefahren'], a: 0, w: 'معنى جديد ← متّصل.' }
    ] },
    { id: 'u6', typ: 'satzbau', titel: 'Sätze bauen', ar: 'رتّب الكلمات لتكوّن جملة صحيحة', niveau: 'A1–B1', items: [
      { w: ['Ich', 'fahre', 'jeden', 'Tag', 'Rad'], p: '.', alt: ['Jeden Tag fahre ich Rad'], ar: 'أركب الدرّاجة كل يوم.', g: 'Rad في الآخر.' },
      { w: ['Gehst', 'du', 'mit', 'mir', 'einkaufen'], p: '?', alt: [], ar: 'هل تذهب معي للتسوّق؟', g: 'einkaufen في الآخر.' },
      { w: ['Wir', 'haben', 'uns', 'im', 'Kurs', 'kennengelernt'], p: '.', alt: ['Im Kurs haben wir uns kennengelernt'], ar: 'تعرّفنا على بعضنا في الدورة.', g: 'kennengelernt في الآخر.' },
      { w: ['Ich', 'kann', 'nicht', 'Auto', 'fahren'], p: '.', alt: [], ar: 'لا أستطيع قيادة السيارة.', g: 'مع فعل الكيفية: Auto fahren في الآخر.' },
      { w: ['Gestern', 'sind', 'wir', 'spazieren', 'gegangen'], p: '.', alt: ['Wir sind gestern spazieren gegangen'], ar: 'أمس تمشّينا.', g: 'spazieren قبل gegangen.' },
      { w: ['Ich', 'nehme', 'an', 'dem', 'Ausflug', 'teil'], p: '.', alt: ['An dem Ausflug nehme ich teil'], ar: 'أشارك في الرحلة.', g: 'teil في الآخر.' }
    ] },
    { id: 'u7', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A1–B1', items: [
      { s: 'Ich fahren jeden Tag Rad.', f: 1, k: 'fahre', w: 'ich ← fahre.' },
      { s: 'Wir geht am Abend spazieren.', f: 1, k: 'gehen', w: 'wir ← gehen.' },
      { s: 'Ich habe ihn gestern gekennenlernt.', f: 4, k: 'kennengelernt', w: 'ge في الوسط: kennengelernt.' },
      { s: 'Ich habe gestern Rad gefahren.', f: 1, k: 'bin', w: 'fahren ← sein.' },
      { s: 'Er spielt gern klavier.', f: 3, k: 'Klavier', w: 'الاسم بحرف كبير.' },
      { s: 'Das Fest findet morgen Statt.', f: 4, k: 'statt', w: 'stattfinden ← statt بحرف صغير.' },
      { s: 'Ich mache die Wohnung saubere.', f: 4, k: 'sauber', w: 'الصفة بدون نهاية.' },
      { s: 'Die Uhr hat stehen geblieben.', f: 2, k: 'ist', w: 'bleiben ← sein.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Was passt?', ar: 'اختر الفعل المناسب', niveau: 'A2–B1', items: [
      { s: 'Ich habe mein Handy im Café ___.', o: ['liegen lassen', 'stehen bleiben', 'Platz genommen'], a: 0, w: 'نسيت شيئًا ← liegen lassen.' },
      { s: 'Beim Amt muss man oft ___.', o: ['Schlange stehen', 'Rad fahren', 'Klavier spielen'], a: 0, w: 'الطابور ← Schlange stehen.' },
      { s: 'Wenn du Zeit hast, ___ mir bitte ___.', o: ['sag … Bescheid', 'mach … sauber', 'geh … spazieren'], a: 0, w: 'Bescheid sagen = يخبر.' },
      { s: 'Herr Ali, bitte ___ Sie ___.', o: ['nehmen … Platz', 'fahren … Rad', 'gehen … essen'], a: 0, w: 'Platz nehmen = تفضّل بالجلوس.' },
      { s: 'Die Waschmaschine ist alt. Sie ist ___.', o: ['kaputt gegangen', 'sauber gemacht', 'stehen gelassen'], a: 0, w: 'kaputt gehen = يتعطّل.' },
      { s: 'Deutsch sprechen ___ mir jetzt leicht.', o: ['fällt', 'geht', 'macht'], a: 0, w: 'leichtfallen = يسهل على.' },
      { s: 'Das Spiel ___ am Sonntag ___.', o: ['findet … statt', 'nimmt … teil', 'geht … spazieren'], a: 0, w: 'stattfinden = يُقام.' },
      { s: 'Bitte ___ Sie die Fenster nicht ___.', o: ['lassen … offen', 'gehen … kaputt', 'fahren … Ski'], a: 0, w: 'offen lassen = يترك مفتوحًا.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Mein Sonntag', ar: 'يوم الأحد', niveau: 'A1', stimme: 'm',
      saetze: [
        'Am Sonntag habe ich frei.',
        'Am Morgen **fahre** ich eine Stunde **Rad**.',
        'Dann **gehe** ich mit meiner Frau am Fluss **spazieren**.',
        'Unsere Kinder **spielen** im Park **Fußball**.',
        'Mittags **gehen** wir in ein ägyptisches Restaurant **essen**.',
        'Am Nachmittag **machen** wir die Wohnung **sauber**.',
        'Abends **spielt** meine Tochter noch ein bisschen **Klavier**.',
        'Der Sonntag ist für uns ein Familientag.'
      ],
      fragen: [
        { s: 'Was macht der Sprecher am Morgen?', o: ['Er fährt Rad.', 'Er geht schwimmen.', 'Er spielt Fußball.'], a: 0, w: 'Am Morgen fahre ich eine Stunde Rad.' },
        { s: 'Wo geht er mit seiner Frau spazieren?', o: ['am Fluss', 'im Wald', 'in der Stadt'], a: 0, w: 'Dann gehe ich mit meiner Frau am Fluss spazieren.' },
        { s: 'Was machen sie am Nachmittag?', o: ['Sie machen die Wohnung sauber.', 'Sie gehen einkaufen.', 'Sie fahren Ski.'], a: 0, w: 'Am Nachmittag machen wir die Wohnung sauber.' },
        { s: 'Wer spielt Klavier?', o: ['seine Tochter', 'sein Sohn', 'seine Frau'], a: 0, w: 'Abends spielt meine Tochter noch ein bisschen Klavier.' }
      ] },
    { id: 'h2', titel: 'Wie wir uns kennengelernt haben', ar: 'كيف تعرّفنا على بعضنا', niveau: 'A2–B1', stimme: 'w',
      saetze: [
        'Meinen Mann **habe** ich vor fünf Jahren in einem Deutschkurs **kennengelernt**.',
        'Wir **haben** beide an einem Abendkurs in Leipzig **teilgenommen**.',
        'Am ersten Tag **ist** der Bus vor der Schule plötzlich **stehen geblieben**.',
        'Alle Leute mussten aussteigen, und ich **habe** meine Tasche im Bus **liegen lassen**.',
        'Ein junger Mann hat sie mir gebracht und gesagt: „Die haben Sie vergessen.“',
        'Nach dem Kurs **sind** wir zusammen **spazieren gegangen** und haben viel geredet.',
        'Die Grammatik **ist** ihm immer **leichtgefallen**, mir eher **schwergefallen**.',
        'Ein Jahr später **hat** unsere Hochzeit in Alexandria **stattgefunden**.'
      ],
      fragen: [
        { s: 'Wo hat die Sprecherin ihren Mann kennengelernt?', o: ['in einem Deutschkurs', 'im Bus', 'in Alexandria'], a: 0, w: 'in einem Deutschkurs.' },
        { s: 'Was ist mit dem Bus passiert?', o: ['Er ist stehen geblieben.', 'Er ist zu spät gekommen.', 'Er ist schnell gefahren.'], a: 0, w: 'Der Bus ist plötzlich stehen geblieben.' },
        { s: 'Was hat sie im Bus liegen lassen?', o: ['ihre Tasche', 'ihr Handy', 'ihren Schirm'], a: 0, w: 'ich habe meine Tasche im Bus liegen lassen.' },
        { s: 'Wo hat die Hochzeit stattgefunden?', o: ['in Alexandria', 'in Leipzig', 'in Kairo'], a: 0, w: 'unsere Hochzeit hat in Alexandria stattgefunden.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich ___ gern Rad.', o: ['fahre', 'radfahre', 'fahren'], a: 0, w: 'Ich fahre gern Rad.' },
    { typ: 'mc', s: 'Wir gehen heute ___.', o: ['schwimmen', 'geschwommen', 'schwimmt'], a: 0, w: 'schwimmen gehen.' },
    { typ: 'mc', s: 'Wo hast du ihn ___?', o: ['kennengelernt', 'gekennenlernt', 'kennenlernt'], a: 0, w: 'kennengelernt.' },
    { typ: 'mc', s: 'Gestern ___ ich spazieren gegangen.', o: ['bin', 'habe', 'hat'], a: 0, w: 'gehen ← sein.' },
    { typ: 'mc', s: 'Ich kann nicht ___.', o: ['Auto fahren', 'autofahren', 'Auto fährt'], a: 0, w: 'منفصل، والاسم بحرف كبير.' },
    { typ: 'mc', s: 'Die Kinder ___ im Garten Fußball.', o: ['spielen', 'spielt', 'gespielt'], a: 0, w: 'die Kinder ← spielen.' },
    { typ: 'mc', s: 'Ich habe das Zimmer sauber ___.', o: ['gemacht', 'gemachen', 'machen'], a: 0, w: 'sauber gemacht.' },
    { typ: 'mc', s: 'Der Kurs findet im Rathaus ___.', o: ['statt', 'Statt', 'teil'], a: 0, w: 'stattfinden.' },
    { typ: 'mc', s: 'Ich nehme an der Prüfung ___.', o: ['teil', 'statt', 'Teil'], a: 0, w: 'teilnehmen.' },
    { typ: 'mc', s: 'Mein Fernseher ist kaputt ___.', o: ['gegangen', 'gemacht', 'geworden'], a: 0, w: 'kaputt gehen ← ist kaputt gegangen.' },
    { typ: 'mc', s: 'Es war schön, Sie ___.', o: ['kennenzulernen', 'zu kennenlernen', 'kennenlernen'], a: 0, w: 'zu داخل الكلمة.' },
    { typ: 'mc', s: 'Ich habe meinen Schlüssel ___.', o: ['liegen lassen', 'liegen gelassen haben', 'gelegen lassen'], a: 0, w: 'Perfekt: habe … liegen lassen.' },
    { typ: 'luecke', s: 'Am Samstag gehen wir ___. (يتسوّق)', a: ['einkaufen'], w: 'einkaufen gehen.' },
    { typ: 'luecke', s: 'Er spielt sehr gut ___. (بيانو)', a: ['Klavier'], w: 'Klavier spielen.' },
    { typ: 'luecke', s: 'Bitte sagen Sie mir ___. (يخبر)', a: ['Bescheid'], w: 'Bescheid sagen.' },
    { typ: 'luecke', s: 'Die Uhr ist stehen ___. (Perfekt von bleiben)', a: ['geblieben'], w: 'stehen geblieben.' },
    { typ: 'luecke', s: 'Wir sind am Wochenende Ski ___. (Perfekt von fahren)', a: ['gefahren'], w: 'Ski gefahren.' },
    { typ: 'luecke', s: 'Bitte nehmen Sie ___. (يجلس)', a: ['Platz'], w: 'Platz nehmen.' },
    { typ: 'luecke', s: 'Ich lerne im Kurs neue Freunde ___.', a: ['kennen'], w: 'kennenlernen ← kennen في الآخر.' },
    { typ: 'luecke', s: 'Hast du am Kurs ___? (Perfekt von teilnehmen)', a: ['teilgenommen'], w: 'teil + ge + nommen.' }
  ]
};
