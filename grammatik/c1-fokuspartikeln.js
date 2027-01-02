/* Grammatiktrainer – Modul Position von „auch“ und Fokuspartikeln (C1)
   Fokuspartikeln auch, nur, sogar, selbst, erst, schon, noch, gerade, ausgerechnet, lediglich, allein, besonders, vor allem, nicht einmal;
   Stellung direkt vor dem fokussierten Teil (Bedeutungsänderung); auch/nur/sogar mit dem Verb; Vorfeld; Betonung; auch nach dem Bezugswort (ich auch) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['c1-fokuspartikeln'] = {
  id: 'c1-fokuspartikeln', titel: 'Position von „auch“ und Fokuspartikeln', ar: 'موضع auch وأدوات التركيز', niveau: 'C1',
  intro: 'كلمات مثل auch وnur وsogar وerst وselbst تسمّى أدوات التركيز (Fokuspartikeln). هي تقف عادةً مباشرة قبل الجزء الذي نريد التركيز عليه، وموضعها يغيّر معنى الجملة: Nur ich habe Maria gesehen (أنا فقط) ≠ Ich habe nur Maria gesehen (ماريا فقط). في مستوى C1 يجب أن تضعها في المكان الصحيح وأن تفهم الفرق في النصوص.',
  tabVerben: ['🎯', 'الأدوات'],
  tabPraep: ['📍', 'الموضع'],
  verbenTitel: 'Die wichtigsten Fokuspartikeln',
  verbenAr: 'أهمّ أدوات التركيز',
  verbenText: 'العمود الثالث: المعنى.',
  verbenSuche: 'Partikel suchen … · ابحث عن أداة',
  praepTitel: 'Die Position ändert die Bedeutung',
  praepAr: 'الموضع يغيّر المعنى',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى موضع auch وnur وsogar وerst. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Direkt vor dem Fokus', ar: 'مباشرة قبل الجزء المقصود', svg: '',
      text: 'أداة التركيز تقف مباشرة قبل الكلمة أو الجزء الذي تخصّه، ويُنطق هذا الجزء بنبرة أقوى. يمكن أن تكون مع الجزء في الموضع الأوّل قبل الفعل.',
      bsp: [['**Nur** Ahmed hat die Prüfung bestanden.', 'أحمد وحده نجح في الامتحان.'],
            ['Ahmed hat **nur** die mündliche Prüfung bestanden.', 'أحمد نجح في الامتحان الشفهي فقط.'],
            ['Ahmed hat die Prüfung **nur** knapp bestanden.', 'نجح أحمد في الامتحان بصعوبة.']] },
    { titel: 'auch: drei Positionen', ar: 'auch: ثلاثة مواضع', svg: '',
      text: 'auch قبل الاسم: Auch Sara kommt (سارة أيضًا، بالإضافة إلى آخرين). auch بعد الاسم في الكلام القصير: Ich auch! وauch في وسط الجملة قبل الجزء الجديد: Sara kommt auch morgen (غدًا أيضًا، بالإضافة إلى اليوم).',
      bsp: [['**Auch** mein Bruder spricht Deutsch.', 'أخي أيضًا يتكلّم الألمانية.'],
            ['Mein Bruder spricht **auch** Französisch.', 'أخي يتكلّم الفرنسية أيضًا.'],
            ['– Ich bin müde. – Ich **auch**.', '– أنا متعب. – وأنا أيضًا.']] },
    { titel: 'sogar, selbst, nicht einmal', ar: 'sogar وselbst وnicht einmal', svg: '',
      text: 'sogar وselbst (بمعنى «حتّى») تعبّران عن شيء غير متوقّع. النفي: nicht einmal (ولا حتّى). انتبه: selbst بعد الاسم أو الضمير معناها «بنفسه»: Er hat es selbst gemacht.',
      bsp: [['**Sogar** der Chef hat gelacht.', 'حتّى المدير ضحك.'],
            ['**Selbst** im Winter schwimmt er im Meer.', 'حتّى في الشتاء يسبح في البحر.'],
            ['Er hat **nicht einmal** Danke gesagt.', 'لم يقل حتّى شكرًا.']] },
    { titel: 'erst, schon, noch', ar: 'erst وschon وnoch', svg: '',
      text: 'erst = أقلّ أو أبكر أو أبطأ من المتوقّع (erst um 10 Uhr = في العاشرة فقط، أي متأخّر). schon = قبل المتوقّع أو أكثر (schon um 6 Uhr = مبكّرًا). noch = ما زال، أو إضافة. انتبه إلى الفرق بين nur (عدد / كمّية) وerst (زمن أو توقّع أنّ المزيد سيأتي).',
      bsp: [['Er ist **erst** 18 Jahre alt.', 'عمره 18 سنة فقط (ما زال صغيرًا).'],
            ['Sie war **schon** um sechs Uhr im Büro.', 'كانت في المكتب منذ السادسة.'],
            ['Ich habe **nur** 10 Euro. / Ich habe **erst** 10 Euro gespart.', 'معي عشرة يورو فقط. / ادّخرت حتى الآن عشرة يورو فقط.']] },
    { titel: 'gerade, ausgerechnet, lediglich, vor allem', ar: 'gerade وausgerechnet وlediglich وvor allem', svg: '',
      text: 'ausgerechnet = من بين كل الأشياء (مع استياء): ausgerechnet heute. gerade = بالضبط. lediglich = فقط (رسمي). vor allem / besonders = خصوصًا.',
      bsp: [['**Ausgerechnet** heute regnet es!', 'من بين كل الأيام تمطر اليوم بالذات!'],
            ['Es nahmen **lediglich** zehn Personen teil.', 'شارك عشرة أشخاص فقط.'],
            ['**Vor allem** junge Leute nutzen die App.', 'الشباب خصوصًا يستخدمون التطبيق.']] }
  ],

  tabellen: [
    { titel: 'Ein Satz – vier Bedeutungen', ar: 'جملة واحدة – أربعة معانٍ',
      kopf: ['Satz', 'Bedeutung'],
      zeilen: [['Nur Lena trinkt morgens Kaffee.', 'Lena – niemand sonst'], ['Lena trinkt nur morgens Kaffee.', 'morgens – nicht am Abend'], ['Lena trinkt morgens nur Kaffee.', 'Kaffee – keinen Tee'], ['Lena trinkt morgens Kaffee nur mit Milch.', 'mit Milch – nicht schwarz'], ['Auch Lena trinkt morgens Kaffee.', 'Lena wie die anderen'], ['Lena trinkt auch abends Kaffee.', 'nicht nur morgens']] },
    { titel: 'nur – erst – schon', ar: 'nur وerst وschon',
      kopf: ['Partikel', 'Bedeutung', 'Beispiel'],
      zeilen: [['nur', 'nicht mehr als', 'Ich habe nur zwei Kinder.'], ['erst', 'bis jetzt wenig / spät', 'Es ist erst acht Uhr.'], ['schon', 'früher / mehr als erwartet', 'Es ist schon acht Uhr!'], ['noch', 'weiterhin / zusätzlich', 'Er schläft noch. / Noch ein Tee?'], ['nicht mehr', 'Ende', 'Er arbeitet nicht mehr.'], ['noch nicht', 'bis jetzt nicht', 'Sie ist noch nicht da.']] }
  ],

  // [Partikel, Arabisch, Bedeutung, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['auch', 'أيضًا', 'Zusatz', '**Auch** meine Eltern kommen zur Feier.', 'والداي أيضًا يأتيان إلى الحفل.'],
      ['nur', 'فقط', 'Einschränkung', 'Ich habe **nur** eine Frage.', 'عندي سؤال واحد فقط.'],
      ['schon', 'بالفعل / مبكّرًا', 'früher als erwartet', 'Der Zug ist **schon** da.', 'القطار وصل بالفعل.'],
      ['noch', 'ما زال', 'Fortdauer', 'Sie wohnt **noch** bei ihren Eltern.', 'ما زالت تسكن عند والديها.'],
      ['erst', 'فقط / لم … إلّا', 'später / weniger als erwartet', 'Der Film beginnt **erst** um neun.', 'الفيلم لا يبدأ إلّا في التاسعة.'],
      ['besonders', 'خصوصًا', 'Hervorhebung', 'Mir gefällt **besonders** die Altstadt.', 'تعجبني المدينة القديمة خصوصًا.']
    ],
    b2: [
      ['sogar', 'حتّى', 'Überraschung', '**Sogar** meine Oma hat ein Smartphone.', 'حتّى جدّتي عندها هاتف ذكي.'],
      ['selbst (vorne)', 'حتّى', 'Überraschung', '**Selbst** Experten waren überrascht.', 'حتّى الخبراء فوجئوا.'],
      ['nicht einmal', 'ولا حتّى', 'negative Überraschung', 'Er kennt **nicht einmal** seine Nachbarn.', 'لا يعرف حتّى جيرانه.'],
      ['ausgerechnet', 'بالذات (مع استياء)', 'Ärger', '**Ausgerechnet** am Wochenende muss ich arbeiten.', 'بالذات في نهاية الأسبوع يجب أن أعمل.'],
      ['lediglich', 'فقط (رسمي)', 'Einschränkung', 'Das Problem betrifft **lediglich** alte Geräte.', 'المشكلة تخصّ الأجهزة القديمة فقط.'],
      ['allein', 'وحده / فقط', 'Einschränkung', '**Allein** die Miete kostet 900 Euro.', 'الإيجار وحده يكلّف 900 يورو.'],
      ['gerade', 'بالضبط / بالذات', 'Genauigkeit', '**Gerade** deshalb ist es wichtig.', 'لهذا السبب بالذات الأمر مهمّ.'],
      ['vor allem', 'خصوصًا / قبل كل شيء', 'Hervorhebung', 'Das gilt **vor allem** für Kinder.', 'هذا ينطبق خصوصًا على الأطفال.']
    ]
  },

  // [Satz, Arabisch, Fokus, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Nur ich habe ihn gesehen.', 'أنا فقط رأيته.', 'ich', 'لا أحد غيري', '👤', 'Fokus auf Subjekt'],
    ['Ich habe nur ihn gesehen.', 'رأيته هو فقط.', 'ihn', 'لم أرَ غيره', '👁️', 'Fokus auf Objekt'],
    ['Ich habe ihn nur gesehen.', 'رأيته فقط (لم أكلّمه).', 'gesehen', 'لا أكثر من الرؤية', '🔇', 'Fokus auf Verb'],
    ['Auch ich war dort.', 'أنا أيضًا كنت هناك.', 'ich', 'مثل الآخرين', '➕', 'auch vor Subjekt'],
    ['Ich war auch dort.', 'كنت هناك أيضًا.', 'dort', 'بالإضافة إلى أماكن أخرى', '➕', 'auch vor Ort'],
    ['Sogar er war dort.', 'حتّى هو كان هناك.', 'er', 'غير متوقّع', '😮', 'sogar vor Fokus']
  ],
  praepHinweis: 'في الموضع الأوّل قبل الفعل: أداة التركيز + الجزء معًا يملآن الموضع الأوّل، ثم يأتي الفعل: Nur meine Schwester hat angerufen. (خطأ: Nur hat meine Schwester angerufen.)',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Was bedeutet der Satz?', ar: 'ماذا تعني الجملة؟', niveau: 'C1', items: [
      { s: 'Nur Karim hat angerufen.', o: ['Niemand außer Karim hat angerufen.', 'Karim hat nur angerufen, nicht geschrieben.', 'Karim hat nur einmal angerufen.'], a: 0, w: 'Fokus: Karim.' },
      { s: 'Karim hat nur angerufen.', o: ['Er hat angerufen, aber nichts anderes gemacht.', 'Niemand außer Karim hat angerufen.', 'Karim hat oft angerufen.'], a: 0, w: 'Fokus: Verb.' },
      { s: 'Er spricht auch Spanisch.', o: ['Er spricht noch eine andere Sprache und Spanisch.', 'Auch andere Personen sprechen Spanisch.', 'Er spricht nur Spanisch.'], a: 0, w: 'Fokus: Spanisch.' },
      { s: 'Es ist erst neun Uhr.', o: ['Es ist früher, als man denkt.', 'Es ist später, als man denkt.', 'Es ist genau neun Uhr, was normal ist.'], a: 0, w: 'erst = noch früh.' },
      { s: 'Sogar der Lehrer wusste die Antwort nicht.', o: ['Das ist überraschend.', 'Das ist normal.', 'Nur der Lehrer wusste sie.'], a: 0, w: 'sogar = überraschend.' },
      { s: 'Ausgerechnet heute ist der Bus ausgefallen.', o: ['Das ärgert den Sprecher besonders.', 'Der Bus fällt jeden Tag aus.', 'Der Bus ist heute pünktlich.'], a: 0, w: 'ausgerechnet = Ärger.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Welche Partikel passt?', ar: 'أيّ أداة مناسبة؟', niveau: 'C1', items: [
      { s: 'Sie ist ___ 20 und schon Ärztin? Unglaublich!', o: ['erst', 'schon', 'noch'], a: 0, w: 'erst 20 = sehr jung.' },
      { s: 'Er hat ___ einmal „Danke“ gesagt.', o: ['nicht', 'nur', 'sogar'], a: 0, w: 'nicht einmal.' },
      { s: '___ die Fahrt kostet 200 Euro – ohne Hotel.', o: ['Allein', 'Auch', 'Erst'], a: 0, w: 'allein = nur schon das.' },
      { s: 'Es kamen ___ fünf Leute zur Versammlung.', o: ['lediglich', 'sogar', 'schon'], a: 0, w: 'lediglich = nur (wenige).' },
      { s: '– Ich komme aus Kairo. – Ich ___!', o: ['auch', 'nur', 'sogar'], a: 0, w: 'Ich auch.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze die Partikel', ar: 'أكمل الأداة', niveau: 'C1', items: [
      { s: 'Ich habe ___ 5 Euro dabei, nicht mehr. (Einschränkung)', a: ['nur'], w: 'nur.' },
      { s: 'Der Kurs beginnt ___ nächste Woche, nicht heute. (später als erwartet)', a: ['erst'], w: 'erst.' },
      { s: '___ im Sommer trägt er einen Mantel. (überraschend)', a: ['Sogar', 'Selbst'], w: 'Sogar / Selbst.' },
      { s: 'Er hat nicht ___ angerufen. (nicht einmal)', a: ['einmal'], w: 'nicht einmal.' },
      { s: 'Das Angebot gilt ___ für Studenten. (formell: nur)', a: ['lediglich'], w: 'lediglich.' },
      { s: 'Sie ist ___ um fünf Uhr aufgestanden. (früher als erwartet)', a: ['schon'], w: 'schon.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'C1', items: [
      { w: ['Nur', 'meine', 'Schwester', 'hat', 'angerufen'], p: '.', alt: [], ar: 'أختي فقط اتّصلت.', g: 'Partikel + Fokus im Vorfeld.' },
      { w: ['Auch', 'mein', 'Vater', 'spricht', 'Deutsch'], p: '.', alt: [], ar: 'أبي أيضًا يتكلّم الألمانية.', g: 'auch vor Subjekt.' },
      { w: ['Sogar', 'im', 'Winter', 'ist', 'es', 'hier', 'warm'], p: '.', alt: [], ar: 'حتّى في الشتاء الجوّ دافئ هنا.', g: 'sogar + Zeitangabe.' },
      { w: ['Er', 'hat', 'nicht', 'einmal', 'gegrüßt'], p: '.', alt: [], ar: 'لم يُلقِ حتّى التحيّة.', g: 'nicht einmal.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'أين الخطأ؟', niveau: 'C1', items: [
      { s: 'Das Angebot gilt sogar für Studenten, für niemanden sonst.', f: 3, k: 'nur', w: 'für niemanden sonst: nur.' },
      { s: 'Es ist nur acht Uhr, wir haben noch Zeit.', f: 2, k: 'erst', w: 'Zeit: erst acht Uhr.' },
      { s: 'Sie hat mir nicht sogar geantwortet.', f: 4, k: 'einmal', w: 'nicht einmal.' },
      { s: 'Es ist erst zehn! Wir kommen zu spät.', f: 2, k: 'schon', w: 'später als gedacht: schon.' },
      { s: 'Ich habe erst zwei Geschwister.', f: 2, k: 'nur', w: 'Anzahl ohne Zeitbezug: nur.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Ein Tag voller Überraschungen', ar: 'يوم مليء بالمفاجآت', niveau: 'C1', stimme: 'w',
      saetze: [
        'Ausgerechnet am Tag meiner Prüfung hat mein Wecker nicht geklingelt.',
        'Ich bin erst um halb acht aufgewacht, obwohl die Prüfung um acht begann.',
        'Zum Glück war sogar der Prüfer zu spät, weil die Straßenbahn ausgefallen war.',
        'Nur zwei Kandidaten waren pünktlich im Raum.',
        'Am Ende habe ich nicht nur bestanden, sondern auch die beste Note bekommen.'
      ],
      fragen: [
        { s: 'Warum ärgert sich die Frau über den Wecker?', o: ['Er klingelte gerade am Prüfungstag nicht.', 'Er ist jeden Tag laut.', 'Er ist neu.'], a: 0, w: 'ausgerechnet.' },
        { s: 'Wann ist sie aufgewacht?', o: ['spät, um halb acht', 'früh, um sechs', 'um acht'], a: 0, w: 'erst um halb acht.' },
        { s: 'Was war überraschend?', o: ['Auch der Prüfer kam zu spät.', 'Die Prüfung fiel aus.', 'Alle waren pünktlich.'], a: 0, w: 'sogar der Prüfer.' },
        { s: 'Wie viele Kandidaten waren pünktlich?', o: ['nur zwei', 'alle', 'keiner'], a: 0, w: 'nur zwei.' }
      ] },
    { id: 'h2', titel: 'Eine Umfrage', ar: 'استطلاع رأي', niveau: 'C1', stimme: 'm',
      saetze: [
        'An der Umfrage haben lediglich 300 Studierende teilgenommen.',
        'Vor allem Erstsemester klagen über hohe Mieten.',
        'Allein die Miete kostet viele von ihnen mehr als die Hälfte ihres Budgets.',
        'Selbst Studierende mit Nebenjob haben oft am Monatsende kein Geld mehr.',
        'Manche können sich nicht einmal ein Semesterticket leisten.'
      ],
      fragen: [
        { s: 'Wie viele Studierende haben teilgenommen?', o: ['nur 300', 'mehr als 3000', 'alle'], a: 0, w: 'lediglich 300.' },
        { s: 'Wer klagt besonders über die Mieten?', o: ['Erstsemester', 'Professoren', 'Eltern'], a: 0, w: 'vor allem.' },
        { s: 'Was ist überraschend?', o: ['Auch Studierende mit Job haben Geldprobleme.', 'Die Mieten sinken.', 'Alle haben genug Geld.'], a: 0, w: 'selbst.' },
        { s: 'Was können manche nicht bezahlen?', o: ['ein Semesterticket', 'ein Auto', 'eine Reise'], a: 0, w: 'nicht einmal.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Nur ich ___ die Aufgabe gelöst.', o: ['habe', 'hat', 'haben'], a: 0, w: 'Verb nach Partikel + Subjekt.' },
    { typ: 'mc', s: '„Niemand außer Sara kam.“ =', o: ['Nur Sara kam.', 'Sara kam nur.', 'Sara nur kam.'], a: 0, w: 'Nur + Fokus.' },
    { typ: 'mc', s: '„Er isst Fleisch und auch Fisch.“ =', o: ['Er isst auch Fisch.', 'Auch er isst Fisch.', 'Er auch isst Fisch.'], a: 0, w: 'auch vor Fisch.' },
    { typ: 'mc', s: 'Es ist ___ zehn, du kannst noch schlafen.', o: ['erst', 'schon', 'nur schon'], a: 0, w: 'erst.' },
    { typ: 'mc', s: 'Es ist ___ zehn! Wir kommen zu spät.', o: ['schon', 'erst', 'noch'], a: 0, w: 'schon.' },
    { typ: 'mc', s: 'Er hat ___ einmal zurückgerufen.', o: ['nicht', 'kein', 'nie'], a: 0, w: 'nicht einmal.' },
    { typ: 'mc', s: '___ Kinder wissen das. (überraschend: sogar Kinder)', o: ['Selbst', 'Lediglich', 'Erst'], a: 0, w: 'selbst = sogar.' },
    { typ: 'mc', s: 'Er hat das Auto ___ repariert. (ohne Hilfe)', o: ['selbst', 'sogar', 'erst'], a: 0, w: 'selbst nach dem Verb = ohne Hilfe.' },
    { typ: 'mc', s: 'Formell für „nur“:', o: ['lediglich', 'ausgerechnet', 'sogar'], a: 0, w: 'lediglich.' },
    { typ: 'mc', s: '___ jetzt, wo ich keine Zeit habe, ruft er an!', o: ['Ausgerechnet', 'Lediglich', 'Sogar nicht'], a: 0, w: 'ausgerechnet.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Sogar mein Bruder hat geholfen.', 'Sogar hat mein Bruder geholfen.', 'Mein Bruder sogar hat geholfen.'], a: 0, w: 'Partikel + Fokus vorne.' },
    { typ: 'mc', s: 'Ich habe ___ drei Kapitel gelesen, der Rest kommt morgen.', o: ['erst', 'nur noch', 'schon nicht'], a: 0, w: 'erst = bis jetzt, mehr kommt.' },
    { typ: 'luecke', s: '– Ich mag Tee. – Ich ___.', a: ['auch'], w: 'Ich auch.' },
    { typ: 'luecke', s: 'Wir haben ___ ein Zimmer frei, nicht zwei.', a: ['nur'], w: 'nur.' },
    { typ: 'luecke', s: 'Sie ist ___ 17 und studiert schon Medizin.', a: ['erst'], w: 'erst.' },
    { typ: 'luecke', s: 'Er kommt ___ um Mitternacht nach Hause. (später als erwartet)', a: ['erst'], w: 'erst.' },
    { typ: 'luecke', s: '___ meine Oma benutzt WhatsApp. (überraschend)', a: ['Sogar', 'Selbst'], w: 'Sogar / Selbst.' },
    { typ: 'luecke', s: 'Er weiß nicht ___ meinen Namen.', a: ['einmal'], w: 'nicht einmal.' },
    { typ: 'luecke', s: 'Das gilt vor ___ für ältere Menschen.', a: ['allem'], w: 'vor allem.' },
    { typ: 'luecke', s: '___ die Bücher kosten schon 100 Euro. (nur schon die Bücher)', a: ['Allein'], w: 'Allein.' }
  ]
};
