/* Grammatiktrainer – Modul Positions- und Direktionaladverbien (A2, Einheit 43)
   Wo? hier/dort/oben …, Wohin? nach oben/hierher …, Woher? von oben …, hin/her, herein/hinaus, rein/raus (B1) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['positionsadverbien'] = {
  id: 'positionsadverbien', titel: 'Positionsadverbien und Direktionaladverbien', ar: 'ظروف المكان والاتجاه', niveau: 'A2–B1',
  intro: 'ظروف المكان تجيب عن السؤال Wo، مثل hier، oben، draußen. وظروف الاتجاه تجيب عن Wohin، مثل nach oben و hierher. ومع Woher نستخدم von قبل الظرف، مثل von oben. هذه الكلمات لا تتغيّر أبدًا، ولا تحتاج أداة. وتعلّم أيضًا الفرق بين hin (بعيدًا عني) و her (إليّ).',
  tabVerben: ['📍', 'الظروف'],
  tabPraep: ['🚶', 'أفعال مع hin و her'],
  verbenTitel: 'Adverbien für Ort und Richtung',
  verbenAr: 'ظروف المكان والاتجاه حسب المستوى',
  verbenText: 'في العمود الثالث السؤال: Wo أو Wohin أو Woher.',
  verbenSuche: 'Adverb suchen … · ابحث عن ظرف',
  praepTitel: 'Verben mit hin- und her-',
  praepAr: 'أفعال تبيّن الاتجاه',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. ظروف المكان والاتجاه بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Wo? – Wohin? – Woher?', ar: 'المكان والاتجاه', svg: 'pos-adv',
      text: 'في الرسم: oben، unten، drinnen، draußen تجيب عن Wo. ومع Wohin نضيف nach قبل الظرف، مثل nach oben. ومع Woher نضيف von، مثل von oben. والسهمان يبيّنان hin (بعيدًا عن المتكلّم) و her (نحو المتكلّم).',
      bsp: [['Das Bad ist **oben**.', 'الحمّام في الأعلى.'],
            ['Ich gehe **nach oben**.', 'أصعد إلى الأعلى.'],
            ['Der Lärm kommt **von oben**.', 'الضجيج يأتي من الأعلى.']] },
    { titel: 'hier, da, dort', ar: 'هنا، هناك', svg: '',
      text: 'hier تعني المكان القريب من المتكلّم. dort تعني المكان البعيد. و da يمكن أن تعني هنا أو هناك، وهي كثيرة في الكلام اليومي. ونقول كثيرًا: da vorne، dort drüben، hier oben.',
      bsp: [['Ich wohne **hier**, in diesem Haus.', 'أسكن هنا، في هذا البيت.'],
            ['Siehst du das Café **dort drüben**?', 'هل ترى المقهى هناك في الجهة المقابلة؟'],
            ['Ist Herr Saleh **da**? – Nein, er ist nicht **da**.', 'هل السيد صالح موجود؟ – لا، ليس موجودًا.']] },
    { titel: 'oben, unten, vorne, hinten, links, rechts', ar: 'الجهات', svg: '',
      text: 'هذه الكلمات تصف المكان بالنسبة للمتكلّم أو لشيء آخر. ويمكن أن نجمعها: oben links، hinten rechts. وفي وصف الصور في الامتحان هي مهمة جدًا.',
      bsp: [['**Oben links** im Bild sieht man ein Fenster.', 'في الصورة أعلى اليسار نرى نافذة.'],
            ['Wir sitzen im Bus ganz **hinten**.', 'نجلس في الباص في الخلف تمامًا.'],
            ['Die Apotheke ist **rechts** neben der Bank.', 'الصيدلية على اليمين بجانب البنك.']] },
    { titel: 'drinnen, draußen, überall, irgendwo', ar: 'داخل، خارج، في كل مكان', svg: '',
      text: 'drinnen يعني داخل البيت أو المبنى، و draußen يعني خارجه. überall يعني في كل مكان. irgendwo يعني في مكان ما، و nirgends أو nirgendwo تعني لا في أي مكان.',
      bsp: [['Bei Regen spielen die Kinder **drinnen**.', 'في المطر يلعب الأطفال في الداخل.'],
            ['Ich habe meinen Schlüssel **überall** gesucht.', 'بحثت عن مفتاحي في كل مكان.'],
            ['Mein Handy ist **irgendwo** hier, aber ich finde es **nirgends**.', 'هاتفي في مكان ما هنا، لكنني لا أجده في أي مكان.']] },
    { titel: 'Wohin? nach + Adverb', ar: 'الاتجاه: nach', svg: '',
      text: 'للاتجاه نستخدم nach مع الظرف: nach oben، nach unten، nach links، nach rechts، nach vorne، nach hinten، nach draußen. ومع hier و dort نضيف her أو hin: hierher، dorthin.',
      bsp: [['Gehen Sie an der Ampel **nach links**.', 'عند الإشارة اذهب إلى اليسار.'],
            ['Die Kinder laufen **nach draußen**.', 'الأطفال يجرون إلى الخارج.'],
            ['Stellen Sie die Koffer bitte **hierher**.', 'ضع الحقائب هنا من فضلك.']] },
    { titel: 'Woher? von + Adverb', ar: 'من أين: von', svg: '',
      text: 'للسؤال Woher نستخدم von مع الظرف: von oben، von hinten، von draußen، von hier، von dort. هذا مفيد عند وصف الأصوات أو الطريق.',
      bsp: [['Die Musik kommt **von oben**.', 'الموسيقى تأتي من الأعلى.'],
            ['**Von hier** sind es nur fünf Minuten zum Bahnhof.', 'من هنا خمس دقائق فقط إلى المحطة.'],
            ['Die Kälte kommt **von draußen** rein.', 'البرد يدخل من الخارج.']] },
    { titel: 'hin oder her?', ar: 'بعيدًا عني أم نحوي؟', svg: '',
      text: 'her تعني الاتجاه نحو المتكلّم، و hin تعني الاتجاه بعيدًا عنه. في الكلام اليومي نقسم wohin و woher: Wo gehst du hin? و Wo kommst du her?',
      bsp: [['Komm **her**! Ich zeige dir etwas.', 'تعال هنا! سأريك شيئًا.'],
            ['Das Fest ist um acht. Gehst du auch **hin**?', 'الحفلة في الثامنة. هل ستذهب أنت أيضًا؟'],
            ['Wo kommst du **her**? – Aus Ägypten.', 'من أين أنت؟ – من مصر.']] },
    { titel: 'herein, hinaus, rein, raus (B1)', ar: 'الاتجاه مع hin و her', svg: '',
      text: 'نجمع her و hin مع ein، aus، auf، unter: herein (إلى الداخل نحوي)، hinaus (إلى الخارج بعيدًا عني)، herauf، hinunter. وفي الكلام اليومي نختصرها: rein، raus، rauf، runter.',
      bsp: [['Es klopft. – **Herein**!', 'يطرق أحد الباب. – تفضّل بالدخول!'],
            ['Kannst du bitte den Müll **rausbringen**?', 'هل يمكنك أن تُخرج القمامة؟'],
            ['Er geht die Treppe **hinunter** in den Keller.', 'ينزل الدرج إلى القبو.']] }
  ],

  tabellen: [
    { titel: 'Wo? – Wohin? – Woher?', ar: 'الجدول الكامل',
      kopf: ['Wo?', 'Wohin?', 'Woher?'],
      zeilen: [['hier', 'hierher / hierhin', 'von hier'], ['da / dort', 'dahin / dorthin', 'von da / von dort'], ['oben', 'nach oben', 'von oben'], ['unten', 'nach unten', 'von unten'], ['vorne', 'nach vorne', 'von vorne'], ['hinten', 'nach hinten', 'von hinten'], ['links', 'nach links', 'von links'], ['rechts', 'nach rechts', 'von rechts'], ['drinnen', 'nach drinnen / rein', 'von drinnen'], ['draußen', 'nach draußen / raus', 'von draußen'], ['zu Hause', 'nach Hause', 'von zu Hause'], ['überall', 'überallhin', 'von überall'], ['irgendwo', 'irgendwohin', 'irgendwoher'], ['nirgends / nirgendwo', 'nirgendwohin', 'nirgendwoher']] },
    { titel: 'hin und her mit Richtung', ar: 'hin و her مع الاتجاه',
      kopf: ['Richtung', 'zu mir (her)', 'weg von mir (hin)', 'gesprochen'],
      zeilen: [['in etwas', '**her**ein', '**hin**ein', 'rein'], ['aus etwas', '**her**aus', '**hin**aus', 'raus'], ['nach oben', '**her**auf', '**hin**auf', 'rauf / hoch'], ['nach unten', '**her**unter', '**hin**unter', 'runter'], ['auf die andere Seite', '**her**über', '**hin**über', 'rüber']],
      hinweis: 'في الكلام اليومي لا يفرّق الألمان كثيرًا: rein و raus تكفي في أغلب المواقف.' },
    { titel: 'Adverb oder Präposition?', ar: 'الظرف وحرف الجر',
      kopf: ['Adverb (ohne Nomen)', 'Präposition + Nomen'],
      zeilen: [['Das Buch liegt **oben**.', 'Das Buch liegt **auf** dem Schrank.'], ['Die Kinder spielen **draußen**.', 'Die Kinder spielen **im** Garten.'], ['Ich gehe **nach oben**.', 'Ich gehe **in** den ersten Stock.'], ['Der Hund ist **hinten**.', 'Der Hund ist **hinter** dem Haus.']],
      hinweis: 'الظرف لا يحتاج اسمًا، أما حرف الجر فيحتاج اسمًا وحالة (Dativ أو Akkusativ).' }
  ],

  // [Adverb, Arabisch, Frage, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['hier', 'هنا', 'Wo?', 'Ich wohne **hier**.', 'أسكن هنا.'],
      ['da', 'هنا / هناك', 'Wo?', 'Ist Ali **da**?', 'هل علي موجود؟'],
      ['dort', 'هناك', 'Wo?', 'Der Bahnhof ist **dort**.', 'المحطة هناك.'],
      ['links', 'على اليسار', 'Wo?', 'Das Bad ist **links**.', 'الحمّام على اليسار.'],
      ['rechts', 'على اليمين', 'Wo?', 'Die Küche ist **rechts**.', 'المطبخ على اليمين.'],
      ['geradeaus', 'إلى الأمام مباشرة', 'Wohin?', 'Gehen Sie **geradeaus**.', 'اذهب إلى الأمام مباشرة.'],
      ['oben', 'في الأعلى', 'Wo?', 'Das Schlafzimmer ist **oben**.', 'غرفة النوم في الأعلى.'],
      ['unten', 'في الأسفل', 'Wo?', 'Die Garage ist **unten**.', 'الجراج في الأسفل.'],
      ['zu Hause', 'في البيت', 'Wo?', 'Ich bin heute **zu Hause**.', 'أنا اليوم في البيت.'],
      ['nach Hause', 'إلى البيت', 'Wohin?', 'Ich gehe jetzt **nach Hause**.', 'أذهب الآن إلى البيت.']
    ],
    a2: [
      ['vorne', 'في الأمام', 'Wo?', 'Wir sitzen **vorne**.', 'نجلس في الأمام.'],
      ['hinten', 'في الخلف', 'Wo?', 'Der Garten ist **hinten**.', 'الحديقة في الخلف.'],
      ['drinnen', 'في الداخل', 'Wo?', 'Es ist kalt, wir bleiben **drinnen**.', 'الجو بارد، نبقى في الداخل.'],
      ['draußen', 'في الخارج', 'Wo?', 'Die Kinder spielen **draußen**.', 'الأطفال يلعبون في الخارج.'],
      ['überall', 'في كل مكان', 'Wo?', 'Hier gibt es **überall** Fahrräder.', 'هنا توجد دراجات في كل مكان.'],
      ['nach oben / nach unten', 'إلى الأعلى / إلى الأسفل', 'Wohin?', 'Der Aufzug fährt **nach oben**.', 'المصعد يصعد إلى الأعلى.'],
      ['nach links / nach rechts', 'إلى اليسار / إلى اليمين', 'Wohin?', 'Biegen Sie **nach rechts** ab.', 'انعطف إلى اليمين.'],
      ['nach vorne / nach hinten', 'إلى الأمام / إلى الخلف', 'Wohin?', 'Bitte gehen Sie **nach hinten** durch.', 'من فضلك تقدّم إلى الخلف.'],
      ['von hier / von dort', 'من هنا / من هناك', 'Woher?', '**Von hier** sind es zehn Minuten.', 'من هنا عشر دقائق.'],
      ['hierher / dorthin', 'إلى هنا / إلى هناك', 'Wohin?', 'Ich ziehe bald **hierher**.', 'سأنتقل قريبًا إلى هنا.'],
      ['her / hin', 'إليّ / بعيدًا عني', 'Wohin?', 'Komm mal **her**!', 'تعال هنا!'],
      ['gegenüber', 'في الجهة المقابلة', 'Wo?', 'Die Bäckerei ist **gegenüber**.', 'المخبز في الجهة المقابلة.'],
      ['nebenan', 'في المكان المجاور', 'Wo?', 'Die Nachbarn **nebenan** sind laut.', 'الجيران المجاورون مزعجون.']
    ],
    b1: [
      ['irgendwo', 'في مكان ما', 'Wo?', 'Mein Schlüssel muss **irgendwo** hier sein.', 'مفتاحي لا بد أنه في مكان ما هنا.'],
      ['nirgends / nirgendwo', 'لا في أي مكان', 'Wo?', 'Ich finde meine Brille **nirgends**.', 'لا أجد نظّارتي في أي مكان.'],
      ['irgendwohin', 'إلى مكان ما', 'Wohin?', 'Ich möchte im Urlaub **irgendwohin**, wo es warm ist.', 'أريد في الإجازة أن أذهب إلى مكان دافئ.'],
      ['irgendwoher', 'من مكان ما', 'Woher?', 'Ich kenne ihn **irgendwoher**.', 'أعرفه من مكان ما.'],
      ['drüben', 'في الجهة الأخرى', 'Wo?', 'Da **drüben** ist die Haltestelle.', 'هناك في الجهة الأخرى المحطة.'],
      ['mitten', 'في وسط', 'Wo?', 'Das Hotel liegt **mitten** in der Stadt.', 'الفندق يقع في وسط المدينة.'],
      ['innen / außen', 'من الداخل / من الخارج', 'Wo?', 'Das Haus ist **außen** alt, aber **innen** modern.', 'البيت قديم من الخارج، لكنه حديث من الداخل.'],
      ['herein / hinein', 'إلى الداخل', 'Wohin?', 'Kommen Sie bitte **herein**!', 'تفضّل بالدخول!'],
      ['heraus / hinaus', 'إلى الخارج', 'Wohin?', 'Er geht **hinaus** in den Garten.', 'يخرج إلى الحديقة.'],
      ['herauf / hinunter', 'إلى أعلى / إلى أسفل', 'Wohin?', 'Komm doch **herauf** zu uns!', 'اصعد إلينا!'],
      ['rein / raus / rauf / runter', 'دخول / خروج / صعود / نزول (عامية)', 'Wohin?', 'Komm **rein**, es ist kalt!', 'ادخل، الجو بارد!'],
      ['überallhin', 'إلى كل مكان', 'Wohin?', 'Mein Hund folgt mir **überallhin**.', 'كلبي يتبعني إلى كل مكان.']
    ]
  },

  // [Verb, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['herkommen', 'يأتي إلى هنا', 'Kannst du mal **herkommen**?', 'هل يمكنك أن تأتي إلى هنا؟', '', 'zu mir'],
    ['hingehen', 'يذهب إلى هناك', 'Gehst du morgen zum Fest? – Ja, ich **gehe hin**.', 'هل ستذهب إلى الحفلة غدًا؟ – نعم، سأذهب.', '', 'weg von mir'],
    ['hinfahren', 'يسافر إلى هناك', 'Berlin ist schön. Wir **fahren** im Sommer **hin**.', 'برلين جميلة. سنسافر إليها في الصيف.', '', 'weg von mir'],
    ['zurückkommen', 'يرجع', 'Wann **kommst** du **zurück**?', 'متى سترجع؟', '', 'Richtung'],
    ['reinkommen', 'يدخل', '**Komm** doch **rein**!', 'ادخل!', '', 'ugs. hereinkommen'],
    ['rausgehen', 'يخرج', 'Ich **gehe** kurz **raus**.', 'سأخرج قليلًا.', '', 'ugs. hinausgehen'],
    ['raufgehen', 'يصعد', '**Geh** schon mal **rauf**, ich komme gleich.', 'اصعد أنت، سآتي حالًا.', '', 'ugs. hinaufgehen'],
    ['runterkommen', 'ينزل', '**Kommst** du bitte **runter**? Das Essen ist fertig.', 'هل تنزل من فضلك؟ الأكل جاهز.', '', 'ugs. herunterkommen'],
    ['rausbringen', 'يُخرج', 'Kannst du den Müll **rausbringen**?', 'هل يمكنك أن تُخرج القمامة؟', '', 'ugs. hinausbringen'],
    ['hereinkommen (B1)', 'يدخل (رسمي)', 'Bitte **kommen** Sie **herein**.', 'تفضّل بالدخول.', '', 'zu mir'],
    ['hinaufsteigen (B1)', 'يصعد', 'Wir **steigen** auf den Berg **hinauf**.', 'نصعد الجبل.', '', 'weg von mir'],
    ['herüberkommen (B1)', 'يأتي إلى هذه الجهة', '**Komm** doch mal **herüber**!', 'تعال إلى هنا!', '', 'zu mir']
  ],
  praepHinweis: 'هذه الأفعال منفصلة: hin، her، rein، raus تذهب إلى آخر الجملة في الحاضر.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Wo? oder Wohin?', ar: 'اختر الظرف المناسب', niveau: 'A2', items: [
      { s: 'Das Schlafzimmer ist ___. Du musst die Treppe hochgehen.', o: ['oben', 'nach oben', 'von oben'], a: 0, w: 'Wo? ← oben.' },
      { s: 'Geh bitte ___ und hol meine Brille.', o: ['nach oben', 'oben', 'von oben'], a: 0, w: 'Wohin? ← nach oben.' },
      { s: 'Die Kinder spielen ___ im Garten.', o: ['draußen', 'nach draußen', 'von draußen'], a: 0, w: 'Wo? ← draußen.' },
      { s: 'Das Wetter ist so schön! Lass uns ___ gehen.', o: ['nach draußen', 'draußen', 'von draußen'], a: 0, w: 'Wohin? ← nach draußen.' },
      { s: 'Im Kino sitze ich gern ganz ___ in der ersten Reihe.', o: ['vorne', 'nach vorne', 'von vorne'], a: 0, w: 'Wo? ← vorne.' },
      { s: 'Ich habe meinen Schlüssel ___ gesucht.', o: ['überall', 'überallhin', 'von überall'], a: 0, w: 'Wo? ← überall.' },
      { s: 'Der Lärm kommt ___. Die Nachbarn im zweiten Stock feiern.', o: ['von oben', 'oben', 'nach oben'], a: 0, w: 'Woher? ← von oben.' },
      { s: 'Gehen Sie an der Ampel ___.', o: ['nach links', 'links von', 'von links'], a: 0, w: 'Wohin? ← nach links.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze das Adverb', ar: 'اكتب الظرف المناسب', niveau: 'A2', items: [
      { s: 'Wohnst du ___? – Ja, hier in diesem Haus.', a: ['hier'], w: 'hier.' },
      { s: 'Siehst du das Café ___ drüben?', a: ['dort', 'da'], w: 'dort drüben.' },
      { s: 'Komm ___! Ich möchte dir etwas zeigen.', a: ['her'], w: 'zu mir ← her.' },
      { s: 'Die Waschmaschine ist ___, im Keller.', a: ['unten'], w: 'unten.' },
      { s: 'Im Winter bleiben die Kinder lieber ___.', a: ['drinnen'], w: 'drinnen.' },
      { s: 'Mein Handy ist weg. Ich finde es ___.', a: ['nirgends', 'nirgendwo'], w: 'nirgends.' },
      { s: 'Gehen Sie hier ___, dann sehen Sie den Bahnhof.', a: ['geradeaus'], w: 'geradeaus.' },
      { s: 'Wo kommst du denn ___?', a: ['her'], w: 'woher ← wo … her.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'Wo? Wohin? Woher?', ar: 'صنّف الظروف', niveau: 'A2',
      gruppen: ['Wo?', 'Wohin?', 'Woher?'], items: [
      { s: '*oben*', a: 0, w: 'Ort.' },
      { s: '*nach oben*', a: 1, w: 'Richtung.' },
      { s: '*von oben*', a: 2, w: 'Herkunft.' },
      { s: '*hierher*', a: 1, w: 'Richtung.' },
      { s: '*drinnen*', a: 0, w: 'Ort.' },
      { s: '*von draußen*', a: 2, w: 'Herkunft.' },
      { s: '*nach links*', a: 1, w: 'Richtung.' },
      { s: '*überall*', a: 0, w: 'Ort.' },
      { s: '*irgendwoher*', a: 2, w: 'Herkunft.' },
      { s: '*dorthin*', a: 1, w: 'Richtung.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'hin oder her?', ar: 'بعيدًا عني أم نحوي؟', niveau: 'A2', items: [
      { s: 'Komm bitte ___!', o: ['her', 'hin'], a: 0, w: 'zu mir ← her.' },
      { s: 'Das Konzert ist toll. Gehst du auch ___?', o: ['hin', 'her'], a: 0, w: 'weg von mir ← hin.' },
      { s: 'Woher kommst du? = Wo kommst du ___?', o: ['her', 'hin'], a: 0, w: 'woher ← her.' },
      { s: 'Wohin fährst du? = Wo fährst du ___?', o: ['hin', 'her'], a: 0, w: 'wohin ← hin.' },
      { s: 'Es klopft. Ich rufe: „___!“', o: ['Herein', 'Hinein'], a: 0, w: 'zu mir ins Zimmer ← herein.' },
      { s: 'Ich bin im Haus. Der Hund will raus. Ich lasse ihn ___.', o: ['hinaus', 'heraus'], a: 0, w: 'weg von mir ← hinaus.' },
      { s: 'Ich bin unten im Hof. Mama ruft vom Balkon: „Komm ___!“', o: ['herauf', 'hinauf'], a: 0, w: 'zu Mama nach oben ← herauf.' },
      { s: 'Ich bin im Keller und rufe: „Bring mir bitte die Lampe ___!“', o: ['herunter', 'hinunter'], a: 0, w: 'zu mir nach unten ← herunter.' }
    ] },
    { id: 'u5', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'A2', items: [
      { w: ['Die', 'Kinder', 'spielen', 'draußen', 'im', 'Garten'], p: '.', alt: [['Draußen', 'im', 'Garten', 'spielen', 'die', 'Kinder']], ar: 'الأطفال يلعبون في الخارج في الحديقة.', g: 'Wo? ← draußen.' },
      { w: ['Komm', 'bitte', 'her'], p: '!', alt: [], ar: 'تعال هنا من فضلك!', g: 'zu mir ← her.' },
      { w: ['Das', 'Badezimmer', 'ist', 'oben', 'links'], p: '.', alt: [['Oben', 'links', 'ist', 'das', 'Badezimmer']], ar: 'الحمّام في الأعلى على اليسار.', g: 'oben links.' },
      { w: ['Wo', 'kommst', 'du', 'her'], p: '?', alt: [], ar: 'من أين أنت؟', g: 'woher ← wo … her.' },
      { w: ['Gehen', 'Sie', 'geradeaus', 'und', 'dann', 'nach', 'rechts'], p: '.', alt: [], ar: 'اذهب إلى الأمام ثم إلى اليمين.', g: 'Wohin? ← nach rechts.' },
      { w: ['Ich', 'habe', 'meine', 'Brille', 'überall', 'gesucht'], p: '.', alt: [['Überall', 'habe', 'ich', 'meine', 'Brille', 'gesucht'], ['Ich', 'habe', 'überall', 'meine', 'Brille', 'gesucht']], ar: 'بحثت عن نظّارتي في كل مكان.', g: 'überall.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A2', items: [
      { s: 'Komm bitte schnell hin und hilf mir!', f: 3, k: 'her', w: 'zu mir ← her.' },
      { s: 'Die Kinder spielen heute drinnen im Garten.', f: 4, k: 'draußen', w: 'Garten ← draußen.' },
      { s: 'Ich habe meinen Schlüssel überallhin gesucht.', f: 4, k: 'überall', w: 'Wo? ← überall.' },
      { s: 'Das Wohnzimmer ist oben im Erdgeschoss.', f: 3, k: 'unten', w: 'Erdgeschoss ← unten.' },
      { s: 'Ja, kommen Sie hinein und setzen Sie sich.', f: 3, k: 'herein', w: 'zu mir ← herein.' },
      { s: 'Meine Brille ist weg, ich kann sie irgendwo finden.', f: 7, k: 'nirgends', w: 'nicht finden ← nirgends.' },
      { s: 'Im Sommer fahren wir dort und besuchen die Familie.', f: 4, k: 'dorthin', w: 'Wohin? ← dorthin.' },
      { s: 'Die Toiletten sind unten im zweiten Stock.', f: 3, k: 'oben', w: 'zweiter Stock ← oben.' }
    ] },
    { id: 'u7', typ: 'mc', titel: 'Im Alltag', ar: 'في الحياة اليومية', niveau: 'A2', items: [
      { s: 'Entschuldigung, wo ist hier die Toilette? – ___, die erste Tür links.', o: ['Da hinten', 'Dahin', 'Daher'], a: 0, w: 'Wo? ← da hinten.' },
      { s: 'Wohin soll ich den Tisch stellen? – ___, bitte.', o: ['Dorthin', 'Dort', 'Von dort'], a: 0, w: 'Wohin? ← dorthin.' },
      { s: 'Woher kommt das Geräusch? – ___.', o: ['Von draußen', 'Draußen', 'Nach draußen'], a: 0, w: 'Woher? ← von draußen.' },
      { s: 'Wo wartest du? – ___ an der Ampel.', o: ['Da vorne', 'Nach vorne', 'Von vorne'], a: 0, w: 'Wo? ← da vorne.' },
      { s: 'Wohin laufen die Kinder? – ___ in den Garten.', o: ['Nach draußen', 'Draußen', 'Von draußen'], a: 0, w: 'Wohin? ← nach draußen.' },
      { s: 'Wo sind die Teller? – ___ im Schrank.', o: ['Oben', 'Nach oben', 'Von oben'], a: 0, w: 'Wo? ← oben.' },
      { s: 'Wohin fährt der Aufzug? – ___.', o: ['Nach unten', 'Unten', 'Von unten'], a: 0, w: 'Wohin? ← nach unten.' },
      { s: 'Wo liegt dein Handy? – Keine Ahnung, ___.', o: ['irgendwo', 'irgendwohin', 'irgendwoher'], a: 0, w: 'Wo? ← irgendwo.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'rein, raus, drüben … (B1)', ar: 'ظروف متقدّمة', niveau: 'B1', items: [
      { s: 'Komm doch ___! Draußen ist es kalt.', o: ['rein', 'raus', 'runter'], a: 0, w: 'ins Haus ← rein.' },
      { s: 'Er geht die Treppe ___ in den Keller.', o: ['hinunter', 'herauf', 'hinauf'], a: 0, w: 'nach unten, weg von mir ← hinunter.' },
      { s: 'Das Kind wirft mir den Ball ___.', o: ['herüber', 'hinüber', 'hinaus'], a: 0, w: 'zu mir ← herüber.' },
      { s: 'Kannst du bitte den Müll ___ bringen?', o: ['raus', 'rein', 'rauf'], a: 0, w: 'aus dem Haus ← raus.' },
      { s: 'Wir wohnen ___, im Haus gegenüber.', o: ['drüben', 'drinnen', 'hinten'], a: 0, w: 'auf der anderen Seite ← drüben.' },
      { s: 'Der Unfall ist ___ auf der Kreuzung passiert.', o: ['mitten', 'innen', 'nebenan'], a: 0, w: 'in der Mitte ← mitten.' },
      { s: 'Unsere Nachbarn ___ sind sehr nett.', o: ['nebenan', 'neben', 'nebenher'], a: 0, w: 'in der Wohnung neben uns ← nebenan.' },
      { s: 'Ich möchte im Urlaub ___, wo es warm ist.', o: ['irgendwohin', 'irgendwo', 'irgendwoher'], a: 0, w: 'Wohin? ← irgendwohin.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Unser neues Haus', ar: 'بيتنا الجديد', niveau: 'A2', stimme: 'w',
      saetze: [
        'Herzlich willkommen! Kommt doch **herein**!',
        'Hier **unten** sind die Küche und das Wohnzimmer.',
        'Die Küche ist **links**, und das Wohnzimmer ist **rechts**.',
        'Das Bad und die Schlafzimmer sind **oben**.',
        'Kommt, wir gehen **nach oben**!',
        'Das Kinderzimmer ist **hinten**, und **vorne** ist unser Schlafzimmer.',
        'Von **hier oben** sieht man den Park.',
        'Und **draußen** hinter dem Haus haben wir einen kleinen Garten.'
      ],
      fragen: [
        { s: 'Wo ist die Küche?', o: ['unten links', 'unten rechts', 'oben'], a: 0, w: 'Hier unten … Die Küche ist links.' },
        { s: 'Wo sind die Schlafzimmer?', o: ['oben', 'unten', 'im Keller'], a: 0, w: 'die Schlafzimmer sind oben.' },
        { s: 'Wo ist das Kinderzimmer?', o: ['hinten', 'vorne', 'unten'], a: 0, w: 'Das Kinderzimmer ist hinten.' },
        { s: 'Was sieht man von oben?', o: ['den Park', 'den Fluss', 'den Bahnhof'], a: 0, w: 'Von hier oben sieht man den Park.' }
      ] },
    { id: 'h2', titel: 'Im Bahnhof', ar: 'في محطة القطار', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        'Entschuldigung, wo sind hier die Schließfächer?',
        'Die Schließfächer sind **unten**, im Untergeschoss.',
        'Gehen Sie hier **geradeaus** und dann die Treppe **hinunter**.',
        'Unten gehen Sie **nach rechts**.',
        'Die Schließfächer sind ganz **hinten**, neben den Toiletten.',
        'Und wo kann ich Fahrkarten kaufen?',
        'Die Automaten stehen **da vorne**, aber das Reisezentrum ist **oben**.',
        'Vielen Dank! Ich komme gleich wieder **hierher** zurück.'
      ],
      fragen: [
        { s: 'Wo sind die Schließfächer?', o: ['unten', 'oben', 'draußen'], a: 0, w: 'Die Schließfächer sind unten.' },
        { s: 'Wohin soll der Mann unten gehen?', o: ['nach rechts', 'nach links', 'geradeaus'], a: 0, w: 'Unten gehen Sie nach rechts.' },
        { s: 'Was ist neben den Schließfächern?', o: ['die Toiletten', 'die Automaten', 'das Reisezentrum'], a: 0, w: 'neben den Toiletten.' },
        { s: 'Wo ist das Reisezentrum?', o: ['oben', 'unten', 'da vorne'], a: 0, w: 'das Reisezentrum ist oben.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Wo ist die Toilette? – ___ links.', o: ['Hier', 'Hierher', 'Von hier'], a: 0, w: 'Wo? ← hier.' },
    { typ: 'mc', s: 'Ich gehe jetzt ___ ins Bett.', o: ['nach oben', 'oben', 'von oben'], a: 0, w: 'Wohin? ← nach oben.' },
    { typ: 'mc', s: 'Die Kinder spielen ___.', o: ['draußen', 'nach draußen', 'von draußen'], a: 0, w: 'Wo? ← draußen.' },
    { typ: 'mc', s: 'Komm ___!', o: ['her', 'hin', 'dort'], a: 0, w: 'zu mir ← her.' },
    { typ: 'mc', s: 'Woher kommt der Rauch? – ___.', o: ['Von unten', 'Unten', 'Nach unten'], a: 0, w: 'Woher? ← von unten.' },
    { typ: 'mc', s: 'Bitte kommen Sie ___ zur Tafel.', o: ['nach vorne', 'vorne', 'von vorne'], a: 0, w: 'Wohin? ← nach vorne.' },
    { typ: 'mc', s: 'Ich habe dich ___ gesucht!', o: ['überall', 'überallhin', 'irgendwoher'], a: 0, w: 'Wo? ← überall.' },
    { typ: 'mc', s: 'Wo gehst du ___?', o: ['hin', 'her', 'dort'], a: 0, w: 'wohin ← wo … hin.' },
    { typ: 'mc', s: 'Wo ist das Restaurant? – ___ an der Ecke.', o: ['Dort', 'Dorthin', 'Von dort'], a: 0, w: 'Wo? ← dort.' },
    { typ: 'mc', s: 'Biegen Sie an der Kreuzung nach ___ ab.', o: ['rechts', 'rechten', 'recht'], a: 0, w: 'nach rechts.' },
    { typ: 'mc', s: 'Es klopft. – „___!“', o: ['Herein', 'Hinein', 'Drinnen'], a: 0, w: 'zu mir ← herein.' },
    { typ: 'mc', s: 'Ich fahre im Urlaub ___ ans Meer.', o: ['irgendwohin', 'irgendwo', 'irgendwoher'], a: 0, w: 'Wohin? ← irgendwohin (B1).' },
    { typ: 'luecke', s: 'Das Bad ist ___, im ersten Stock.', a: ['oben'], w: 'oben.' },
    { typ: 'luecke', s: 'Der Keller ist ___.', a: ['unten'], w: 'unten.' },
    { typ: 'luecke', s: 'Im Sommer essen wir oft ___ auf dem Balkon.', a: ['draußen'], w: 'draußen.' },
    { typ: 'luecke', s: 'Komm bitte ___ und hilf mir!', a: ['her'], w: 'zu mir ← her.' },
    { typ: 'luecke', s: 'Ich kann meinen Schlüssel ___ finden.', a: ['nirgends', 'nirgendwo'], w: 'nirgends.' },
    { typ: 'luecke', s: 'Gehen Sie immer ___, dann kommen Sie zum Bahnhof.', a: ['geradeaus'], w: 'geradeaus.' },
    { typ: 'luecke', s: 'Wo kommst du ___? – Aus Ägypten.', a: ['her'], w: 'woher ← wo … her.' },
    { typ: 'luecke', s: 'Wir fahren morgen nach Berlin. Fährst du auch ___?', a: ['hin', 'dahin', 'dorthin', 'mit'], w: 'weg von mir ← hin.' }
  ]
};
