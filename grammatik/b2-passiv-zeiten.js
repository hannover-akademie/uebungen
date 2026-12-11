/* Grammatiktrainer – Modul Passiv in allen Zeiten (B2–C1)
   Präsens, Präteritum, Perfekt (ist … worden), Plusquamperfekt (war … worden), Futur I; Zustandspassiv; von/durch; unpersönliches Passiv */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-passiv-zeiten'] = {
  id: 'b2-passiv-zeiten', titel: 'Passiv in allen Zeiten', ar: 'المبني للمجهول في كل الأزمنة', niveau: 'B2–C1',
  intro: 'في المبني للمجهول (Passiv) نركّز على الفعل نفسه، لا على من يقوم به. نستخدم werden مع اسم المفعول. في هذا الدرس نتعلّم Passiv في كل الأزمنة، والفرق بين Vorgangspassiv و Zustandspassiv.',
  tabVerben: ['🏗️', 'أفعال في Passiv'],
  tabPraep: ['👤', 'von أم durch؟'],
  verbenTitel: 'Verben im Passiv',
  verbenAr: 'أفعال شائعة في المبني للمجهول',
  verbenText: 'العمود الثالث فيه Passiv Perfekt.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'von, durch und mit',
  praepAr: 'كيف نذكر الفاعل أو السبب؟',
  praepSvg: 'passiv',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى أزمنة Passiv. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Aktiv und Passiv', ar: 'المبني للمعلوم والمبني للمجهول', svg: 'passiv',
      text: 'المفعول به في Akkusativ يصبح فاعلًا في Passiv. الفاعل في Aktiv يمكن أن نحذفه أو نذكره مع von.',
      bsp: [['Aktiv: Der Mechaniker **repariert** das Auto.', 'الميكانيكي يصلح السيارة.'],
            ['Passiv: Das Auto **wird** (vom Mechaniker) **repariert**.', 'السيارة تُصلَح (من الميكانيكي).']] },
    { titel: 'Präsens und Präteritum', ar: 'المضارع والماضي البسيط', svg: '',
      text: 'Präsens: werden + اسم المفعول. Präteritum: wurde + اسم المفعول.',
      bsp: [['Die Briefe **werden** morgens **verteilt**.', 'تُوزَّع الرسائل صباحًا.'],
            ['Das Rathaus **wurde** 1913 **gebaut**.', 'بُني مبنى البلدية سنة 1913.']] },
    { titel: 'Perfekt und Plusquamperfekt', ar: 'الماضي التام والماضي الأسبق', svg: 'perf-klammer',
      text: 'Perfekt: ist + اسم المفعول + worden. Plusquamperfekt: war + اسم المفعول + worden. انتبه: worden وليس geworden.',
      bsp: [['Der Dieb **ist** gestern **verhaftet worden**.', 'قُبض على اللصّ أمس.'],
            ['Als wir ankamen, **war** das Essen schon **serviert worden**.', 'عندما وصلنا كان الطعام قد قُدِّم.']] },
    { titel: 'Futur I', ar: 'المستقبل', svg: '',
      text: 'Futur I: wird + اسم المفعول + werden. في الكلام اليومي نستخدم غالبًا Präsens مع ظرف زمان.',
      bsp: [['Die neue Brücke **wird** nächstes Jahr **eröffnet werden**.', 'سيُفتتح الجسر الجديد السنة القادمة.'],
            ['Die neue Brücke **wird** nächstes Jahr **eröffnet**.', 'يُفتتح الجسر الجديد السنة القادمة.']] },
    { titel: 'Zustandspassiv', ar: 'Passiv الحالة', svg: '',
      text: 'Vorgangspassiv (werden) يصف العملية. Zustandspassiv (sein + اسم المفعول) يصف النتيجة أو الحالة بعد العملية.',
      bsp: [['Die Tür **wird** um 20 Uhr **geschlossen**.', 'يُغلق الباب الساعة الثامنة (العملية).'],
            ['Die Tür **ist** jetzt **geschlossen**.', 'الباب مغلق الآن (الحالة).'],
            ['Das Geschäft **war** gestern **geschlossen**.', 'كان المحلّ مغلقًا أمس.']] },
    { titel: 'Unpersönliches Passiv', ar: 'Passiv بدون فاعل', svg: 'pos1',
      text: 'مع الأفعال التي ليس لها Akkusativ نستخدم Passiv بدون فاعل. إذا لم يكن في الجملة شيء آخر في البداية نضع es.',
      bsp: [['**Es wird** hier nicht **geraucht**.', 'لا يُدخَّن هنا.'],
            ['Hier **wird** nicht **geraucht**.', 'هنا لا يُدخَّن.'],
            ['Am Sonntag **wird** nicht **gearbeitet**.', 'لا يُعمل يوم الأحد.']] }
  ],

  tabellen: [
    { titel: 'Passiv in allen Zeiten', ar: 'Passiv في كل الأزمنة',
      kopf: ['Zeit', 'Form', 'Beispiel'],
      zeilen: [['Präsens', 'wird + Partizip II', 'Das Haus wird gebaut.'], ['Präteritum', 'wurde + Partizip II', 'Das Haus wurde gebaut.'], ['Perfekt', 'ist + Partizip II + worden', 'Das Haus ist gebaut worden.'], ['Plusquamperfekt', 'war + Partizip II + worden', 'Das Haus war gebaut worden.'], ['Futur I', 'wird + Partizip II + werden', 'Das Haus wird gebaut werden.']] },
    { titel: 'Vorgang oder Zustand?', ar: 'عملية أم حالة؟',
      kopf: ['', 'Vorgangspassiv', 'Zustandspassiv'],
      zeilen: [['Präsens', 'Das Fenster wird geöffnet.', 'Das Fenster ist geöffnet.'], ['Präteritum', 'Das Fenster wurde geöffnet.', 'Das Fenster war geöffnet.'], ['Bedeutung', 'jemand macht es', 'das Ergebnis']] }
  ],

  // [Verb, Arabisch, Passiv Perfekt, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['bauen', 'يبني', 'ist gebaut worden', 'Die Schule **wurde** 1990 **gebaut**.', 'بُنيت المدرسة سنة 1990.'],
      ['reparieren', 'يصلح', 'ist repariert worden', 'Die Heizung **ist** endlich **repariert worden**.', 'أُصلحت التدفئة أخيرًا.'],
      ['öffnen', 'يفتح', 'ist geöffnet worden', 'Das Museum **wird** um 10 Uhr **geöffnet**.', 'يُفتح المتحف الساعة العاشرة.'],
      ['verkaufen', 'يبيع', 'ist verkauft worden', 'Das Haus **ist** letzte Woche **verkauft worden**.', 'بيع البيت الأسبوع الماضي.'],
      ['einladen', 'يدعو', 'ist eingeladen worden', 'Wir **wurden** zur Hochzeit **eingeladen**.', 'دُعينا إلى الزفاف.'],
      ['putzen', 'ينظّف', 'ist geputzt worden', 'Die Fenster **werden** jeden Monat **geputzt**.', 'تُنظَّف النوافذ كل شهر.']
    ],
    b2: [
      ['erfinden', 'يخترع', 'ist erfunden worden', 'Das Telefon **wurde** im 19. Jahrhundert **erfunden**.', 'اختُرع الهاتف في القرن التاسع عشر.'],
      ['verhaften', 'يعتقل', 'ist verhaftet worden', 'Der Täter **ist** gestern **verhaftet worden**.', 'اعتُقل الجاني أمس.'],
      ['veröffentlichen', 'ينشر', 'ist veröffentlicht worden', 'Die Studie **war** schon **veröffentlicht worden**.', 'كانت الدراسة قد نُشرت.'],
      ['beschädigen', 'يُتلف', 'ist beschädigt worden', 'Mehrere Autos **wurden** durch den Sturm **beschädigt**.', 'تضرّرت عدّة سيارات بسبب العاصفة.'],
      ['eröffnen', 'يفتتح', 'ist eröffnet worden', 'Der Flughafen **wird** im Mai **eröffnet werden**.', 'سيُفتتح المطار في مايو.'],
      ['renovieren', 'يجدّد', 'ist renoviert worden', 'Die Wohnung **ist** frisch **renoviert**.', 'الشقة مجدّدة حديثًا.'],
      ['entlassen', 'يفصل / يُخرج', 'ist entlassen worden', 'Der Patient **ist** heute **entlassen worden**.', 'خرج المريض اليوم من المستشفى.'],
      ['zerstören', 'يدمّر', 'ist zerstört worden', 'Die Altstadt **war** im Krieg **zerstört worden**.', 'كانت المدينة القديمة قد دُمّرت في الحرب.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['von + Dativ', 'من (شخص)', 'Der Brief wurde **vom** Chef unterschrieben.', 'وقّع المدير الرسالة.', '👤', 'Person, Täter'],
    ['von + Dativ', 'من (سبب طبيعي)', 'Die Stadt wurde **von** einem Erdbeben zerstört.', 'دُمّرت المدينة بزلزال.', '🌋', 'Ursache'],
    ['durch + Akkusativ', 'عن طريق', 'Die Nachricht wurde **durch** einen Boten überbracht.', 'وصلت الرسالة عن طريق رسول.', '📨', 'Vermittler, Mittel'],
    ['durch + Akkusativ', 'بسبب', 'Viele Häuser wurden **durch** den Sturm beschädigt.', 'تضرّرت بيوت كثيرة بسبب العاصفة.', '🌪️', 'Ursache'],
    ['mit + Dativ', 'بـ (أداة)', 'Das Brot wurde **mit** einem Messer geschnitten.', 'قُطع الخبز بسكّين.', '🔪', 'Werkzeug'],
    ['ohne Agens', 'بدون فاعل', 'Hier wird ein Hotel gebaut.', 'يُبنى هنا فندق.', '❔', 'Täter unwichtig']
  ],
  praepHinweis: 'غالبًا لا نذكر الفاعل في Passiv. إذا ذكرناه: von للشخص، durch للوسيلة أو السبب، mit للأداة.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Zeit?', ar: 'أيّ زمن؟', niveau: 'B2', items: [
      { s: 'Das Haus ist renoviert worden.', o: ['Perfekt', 'Präteritum', 'Präsens'], a: 0, w: 'ist … worden = Perfekt.' },
      { s: 'Das Haus wurde renoviert.', o: ['Präteritum', 'Perfekt', 'Futur'], a: 0, w: 'wurde = Präteritum.' },
      { s: 'Das Haus war renoviert worden.', o: ['Plusquamperfekt', 'Perfekt', 'Präteritum'], a: 0, w: 'war … worden = Plusquamperfekt.' },
      { s: 'Das Haus wird renoviert werden.', o: ['Futur I', 'Präsens', 'Perfekt'], a: 0, w: 'wird … werden = Futur I.' },
      { s: 'Das Haus wird renoviert.', o: ['Präsens', 'Futur I', 'Präteritum'], a: 0, w: 'wird = Präsens.' },
      { s: 'Das Haus ist renoviert.', o: ['Zustandspassiv', 'Vorgangspassiv Perfekt', 'Aktiv'], a: 0, w: 'sein + Partizip = Zustand.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze werden oder worden', ar: 'أكمل بالشكل الصحيح', niveau: 'B2', items: [
      { s: 'Der Brief ist gestern geschickt ___.', a: ['worden'], w: 'Perfekt: worden.' },
      { s: 'Die Straße ___ letztes Jahr gebaut. (Präteritum)', a: ['wurde'], w: 'wurde.' },
      { s: 'Das Problem wird bald gelöst ___. (Futur)', a: ['werden'], w: 'Futur: werden.' },
      { s: 'Als die Polizei kam, ___ der Dieb schon gefasst worden.', a: ['war'], w: 'Plusquamperfekt: war.' },
      { s: 'Die Kinder ___ jeden Tag von der Schule abgeholt. (Präsens)', a: ['werden'], w: 'Plural: werden.' },
      { s: 'Ich bin zum Vorstellungsgespräch eingeladen ___.', a: ['worden'], w: 'Perfekt: worden.' }
    ] },
    { id: 'u3', typ: 'satzbau', titel: 'Bilde Passivsätze', ar: 'رتّب جمل المبني للمجهول', niveau: 'B2', items: [
      { w: ['Das', 'Auto', 'ist', 'gestern', 'repariert', 'worden'], p: '.', alt: [['Gestern', 'ist', 'das', 'Auto', 'repariert', 'worden']], ar: 'أُصلحت السيارة أمس.', g: 'ist … repariert worden.' },
      { w: ['Die', 'Stadt', 'wurde', 'im', 'Krieg', 'zerstört'], p: '.', alt: [['Im', 'Krieg', 'wurde', 'die', 'Stadt', 'zerstört']], ar: 'دُمّرت المدينة في الحرب.', g: 'wurde + Partizip II.' },
      { w: ['Hier', 'wird', 'ein', 'neues', 'Krankenhaus', 'gebaut'], p: '.', alt: [['Ein', 'neues', 'Krankenhaus', 'wird', 'hier', 'gebaut']], ar: 'يُبنى هنا مستشفى جديد.', g: 'wird + Partizip II.' },
      { w: ['Der', 'Vertrag', 'war', 'schon', 'unterschrieben', 'worden'], p: '.', alt: [['Schon', 'war', 'der', 'Vertrag', 'unterschrieben', 'worden']], ar: 'كان العقد قد وُقّع.', g: 'war … worden.' },
      { w: ['weil', 'das', 'Paket', 'nicht', 'geliefert', 'worden', 'ist'], p: '.', alt: [], ar: '… لأنّ الطرد لم يُسلَّم.', g: 'Nebensatz: geliefert worden ist.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'Vorgang oder Zustand?', ar: 'عملية أم حالة؟', niveau: 'B2', items: [
      { s: 'Pst! Das Baby ___ gerade gebadet.', o: ['wird', 'ist'], a: 0, w: 'Vorgang jetzt ← wird.' },
      { s: 'Wir können nicht rein, die Tür ___ abgeschlossen.', o: ['ist', 'wird'], a: 0, w: 'Zustand ← ist.' },
      { s: 'Der Tisch ___ schon gedeckt, wir können essen.', o: ['ist', 'wird'], a: 0, w: 'Ergebnis ← ist.' },
      { s: 'Jeden Abend ___ die Läden um 20 Uhr geschlossen.', o: ['werden', 'sind'], a: 0, w: 'Vorgang, regelmäßig ← werden.' },
      { s: 'Gestern ___ das Museum den ganzen Tag geschlossen.', o: ['war', 'wurde'], a: 0, w: 'Zustand den ganzen Tag ← war.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Das Fahrrad ist gestern gestohlen geworden, leider.', f: 5, k: 'worden', w: 'Passiv Perfekt: worden, nicht geworden.' },
      { s: 'Die Häuser wird im Sommer gestrichen, sagt der Vermieter.', f: 2, k: 'werden', w: 'Plural ← werden.' },
      { s: 'Der Brief hat gestern abgeschickt worden.', f: 2, k: 'ist', w: 'Passiv Perfekt mit sein.' },
      { s: 'Das Essen ist schon gekocht wurden, wir können essen.', f: 5, k: 'worden', w: 'Passiv Perfekt: worden.' },
      { s: 'Die Brücke wurde 1950 bauen und 2020 renoviert.', f: 4, k: 'gebaut', w: 'Partizip II: gebaut.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Eine Stadt verändert sich', ar: 'مدينة تتغيّر', niveau: 'B2', stimme: 'm',
      saetze: [
        'Unsere Stadt **wurde** im Mittelalter **gegründet**.',
        'Im Krieg **ist** ein großer Teil der Altstadt **zerstört worden**.',
        'Nach dem Krieg **wurden** viele Häuser schnell wieder **aufgebaut**.',
        'In den letzten Jahren **ist** der Bahnhof modernisiert **worden**.',
        'Nächstes Jahr **wird** ein neues Kulturzentrum **eröffnet werden**.'
      ],
      fragen: [
        { s: 'Wann wurde die Stadt gegründet?', o: ['im Mittelalter', 'nach dem Krieg', 'letztes Jahr'], a: 0, w: 'im Mittelalter.' },
        { s: 'Was passierte im Krieg?', o: ['Die Altstadt wurde zum Teil zerstört.', 'Der Bahnhof wurde gebaut.', 'Ein Kulturzentrum wurde eröffnet.'], a: 0, w: 'ein großer Teil zerstört.' },
        { s: 'Was wurde in den letzten Jahren modernisiert?', o: ['der Bahnhof', 'das Rathaus', 'die Altstadt'], a: 0, w: 'der Bahnhof.' },
        { s: 'Was wird nächstes Jahr eröffnet?', o: ['ein Kulturzentrum', 'ein Bahnhof', 'ein Krankenhaus'], a: 0, w: 'ein neues Kulturzentrum.' }
      ] },
    { id: 'h2', titel: 'Ein Einbruch', ar: 'سرقة منزل', niveau: 'B2', stimme: 'w',
      saetze: [
        'Als wir aus dem Urlaub zurückkamen, **war** in unsere Wohnung **eingebrochen worden**.',
        'Die Tür **war** nicht mehr **abgeschlossen**, und das Fenster **war** kaputt.',
        'Der Laptop und etwas Schmuck **waren gestohlen worden**.',
        'Die Polizei **wurde** sofort **gerufen**, und alles **wurde** genau **fotografiert**.',
        'Zwei Wochen später **ist** der Täter **gefasst worden**.'
      ],
      fragen: [
        { s: 'Wann bemerkten sie den Einbruch?', o: ['nach dem Urlaub', 'in der Nacht', 'am Morgen vor der Arbeit'], a: 0, w: 'Als wir aus dem Urlaub zurückkamen.' },
        { s: 'Was wurde gestohlen?', o: ['ein Laptop und Schmuck', 'ein Fernseher', 'Geld und ein Auto'], a: 0, w: 'Der Laptop und etwas Schmuck.' },
        { s: 'Welche Form ist Plusquamperfekt Passiv?', o: ['war eingebrochen worden', 'wurde gerufen', 'ist gefasst worden'], a: 0, w: 'war … worden.' },
        { s: 'Was passierte zwei Wochen später?', o: ['Der Täter wurde gefasst.', 'Sie zogen um.', 'Die Polizei kam.'], a: 0, w: 'ist gefasst worden.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Das Haus ___ 1980 gebaut.', o: ['wurde', 'wird worden', 'hat'], a: 0, w: 'Präteritum.' },
    { typ: 'mc', s: 'Der Dieb ist gefasst ___.', o: ['worden', 'geworden', 'werden'], a: 0, w: 'Perfekt: worden.' },
    { typ: 'mc', s: 'Das Problem ___ bald gelöst werden.', o: ['wird', 'wurde', 'ist'], a: 0, w: 'Futur I.' },
    { typ: 'mc', s: 'Die Briefe ___ schon verschickt worden.', o: ['waren', 'wurden', 'hatten'], a: 0, w: 'Plusquamperfekt.' },
    { typ: 'mc', s: 'Die Tür ___ jetzt offen. Sie ___ geöffnet.', o: ['ist … ist', 'wird … wird', 'ist … wird'], a: 0, w: 'Zustand ← ist.' },
    { typ: 'mc', s: 'Hier ___ nicht geraucht.', o: ['wird', 'ist', 'werden'], a: 0, w: 'unpersönliches Passiv.' },
    { typ: 'mc', s: 'Der Brief wurde ___ Direktor unterschrieben.', o: ['vom', 'durch den', 'mit dem'], a: 0, w: 'Person ← von.' },
    { typ: 'mc', s: 'Das Dach wurde ___ den Sturm beschädigt.', o: ['durch', 'von', 'mit'], a: 0, w: 'Ursache ← durch.' },
    { typ: 'mc', s: 'Aktiv: Man hat das Auto repariert. → Passiv:', o: ['Das Auto ist repariert worden.', 'Das Auto hat repariert worden.', 'Das Auto ist repariert geworden.'], a: 0, w: 'ist … worden.' },
    { typ: 'mc', s: '…, weil die Straße gesperrt ___.', o: ['worden ist', 'ist worden', 'geworden ist'], a: 0, w: 'Nebensatz: worden ist.' },
    { typ: 'mc', s: 'Die Kinder ___ von ihren Eltern abgeholt.', o: ['werden', 'wird', 'sind worden'], a: 0, w: 'Plural Präsens.' },
    { typ: 'mc', s: 'Am Wochenende ___ in der Fabrik nicht gearbeitet.', o: ['wird', 'werden', 'ist'], a: 0, w: 'unpersönlich ← wird.' },
    { typ: 'luecke', s: 'Das Fenster ist kaputt gemacht ___. (Perfekt)', a: ['worden'], w: 'worden.' },
    { typ: 'luecke', s: 'Die Brücke ___ 1950 gebaut. (Präteritum)', a: ['wurde'], w: 'wurde.' },
    { typ: 'luecke', s: 'Als ich kam, ___ das Essen schon gekocht worden.', a: ['war'], w: 'Plusquamperfekt.' },
    { typ: 'luecke', s: 'Der Patient wird morgen entlassen ___. (Futur)', a: ['werden'], w: 'Futur: werden.' },
    { typ: 'luecke', s: 'Das Geschäft ___ heute geschlossen. (Zustand, Präsens)', a: ['ist'], w: 'Zustand ← ist.' },
    { typ: 'luecke', s: 'Das Telefon wurde von Bell ___. (erfinden)', a: ['erfunden'], w: 'erfunden.' },
    { typ: 'luecke', s: 'Die Fenster ___ jede Woche geputzt. (Präsens)', a: ['werden'], w: 'Plural ← werden.' },
    { typ: 'luecke', s: 'Ich bin zur Party eingeladen ___. (Perfekt)', a: ['worden'], w: 'worden.' }
  ]
};
