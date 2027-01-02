/* Grammatiktrainer – Modul Links- und Rechtsattribute (C1)
   Linksattribute: Artikel, Adjektiv, Partizip I/II als Attribut (erweitertes Partizipialattribut), vorangestellter Genitiv (Annas Buch);
   Rechtsattribute: Genitivattribut, Präpositionalattribut, Apposition, Relativsatz, Infinitivsatz, Adverb (das Haus dort);
   Umformung Relativsatz ↔ Partizipialattribut, Stellung im Nominalstil */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['c1-attribute'] = {
  id: 'c1-attribute', titel: 'Links- und Rechtsattribute', ar: 'الصفات قبل الاسم وبعده', niveau: 'C1',
  intro: 'الاسم في الألمانية يمكن أن يُوصف بمعلومات قبله (Linksattribute) أو بعده (Rechtsattribute). قبل الاسم: الأداة والصفة والتصريف كصفة (der seit Jahren leer stehende Laden). بعد الاسم: المضاف إليه (das Haus meines Vaters)، حرف جرّ (die Frau mit dem Hut)، جملة الصلة (der Mann, der dort wohnt). في النصوص العلمية نجد مجموعات اسمية طويلة جدًّا، وفهمها مهارة أساسية في C1.',
  tabVerben: ['🧱', 'الأنواع'],
  tabPraep: ['↔️', 'قبل / بعد'],
  verbenTitel: 'Arten von Attributen',
  verbenAr: 'أنواع الصفات',
  verbenText: 'العمود الثالث: الموضع.',
  verbenSuche: 'Attribut suchen … · ابحث',
  praepTitel: 'Links oder rechts vom Nomen?',
  praepAr: 'قبل الاسم أم بعده؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى المجموعات الاسمية الطويلة: ما الاسم الأساسي؟ ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Linksattribute', ar: 'الصفات قبل الاسم', svg: '',
      text: 'قبل الاسم تأتي: الأداة، والصفة، والتصريف الأوّل أو الثالث كصفة، والمضاف إليه لأسماء الأعلام (Annas Auto). كلّها تُصرّف مثل الصفة (ما عدا Annas).',
      bsp: [['ein **spannendes** Buch', 'كتاب مشوّق'],
            ['das **schlafende** Kind', 'الطفل النائم'],
            ['**Saras** neue Wohnung', 'شقّة سارة الجديدة']] },
    { titel: 'Erweitertes Partizipialattribut', ar: 'التصريف الموسَّع كصفة', svg: '',
      text: 'في اللغة المكتوبة نضع معلومات كثيرة بين الأداة والاسم: der seit Jahren leer stehende Laden. اقرأه هكذا: الأداة (der) … ابحث عن الاسم (Laden) … ثم اقرأ ما بينهما: seit Jahren leer stehend. Partizip I = يحدث الآن (فاعل)، Partizip II = حدث (مفعول).',
      bsp: [['die **im Jahr 2020 eröffnete** Bibliothek', 'المكتبة التي افتُتحت عام 2020'],
            ['die **ständig steigenden** Mieten', 'الإيجارات التي ترتفع باستمرار'],
            ['ein **von allen geschätzter** Kollege', 'زميل يقدّره الجميع']] },
    { titel: 'Rechtsattribute', ar: 'الصفات بعد الاسم', svg: '',
      text: 'بعد الاسم تأتي: المضاف إليه (das Auto meines Bruders)، حرف جرّ + اسم (das Haus am See)، الظرف (das Haus dort)، البدل (Herr Ali, mein Nachbar)، جملة الصلة، وجملة المصدر (die Möglichkeit, im Ausland zu studieren).',
      bsp: [['die Meinung **der Experten**', 'رأي الخبراء'],
            ['das Haus **am Nil**', 'البيت على النيل'],
            ['der Wunsch, **Ärztin zu werden**', 'الرغبة في أن تصبح طبيبة']] },
    { titel: 'Relativsatz ↔ Partizipialattribut', ar: 'جملة الصلة ↔ التصريف كصفة', svg: '',
      text: 'جملة صلة مبنية للمعلوم في الحاضر → Partizip I: das Kind, das schläft → das schlafende Kind. جملة مبنية للمجهول أو حدث انتهى → Partizip II: das Auto, das repariert wurde → das reparierte Auto. ومع sein + zu → zu + Partizip I: die Aufgabe, die zu lösen ist → die zu lösende Aufgabe.',
      bsp: [['der Preis, **der ständig steigt** → der **ständig steigende** Preis', 'السعر الذي يرتفع باستمرار'],
            ['die Stadt, **die 1250 gegründet wurde** → die **1250 gegründete** Stadt', 'المدينة التي تأسّست عام 1250']] },
    { titel: 'Mehrere Attribute zusammen', ar: 'صفات كثيرة معًا', svg: '',
      text: 'في الأسلوب الاسمي تجتمع صفات قبل الاسم وبعده: die von der Regierung geplante Erhöhung der Steuern für Großunternehmen. اقرأ من الاسم الأساسي (Erhöhung) ثم أضف المعلومات خطوة خطوة.',
      bsp: [['die **gestern veröffentlichte** Studie **der Universität Kairo**', 'الدراسة التي نشرتها جامعة القاهرة أمس'],
            ['ein **neues** Gesetz **zum Schutz der Umwelt**', 'قانون جديد لحماية البيئة']] }
  ],

  tabellen: [
    { titel: 'Attribute im Überblick', ar: 'الصفات باختصار',
      kopf: ['Attribut', 'Position', 'Beispiel'],
      zeilen: [['Adjektiv', 'links', 'das alte Haus'], ['Partizip I', 'links', 'das weinende Kind'], ['Partizip II', 'links', 'das gestohlene Auto'], ['sächsischer Genitiv', 'links', 'Omars Fahrrad'], ['Genitivattribut', 'rechts', 'das Fahrrad meines Sohnes'], ['Präpositionalattribut', 'rechts', 'die Frau mit der Brille'], ['Adverb', 'rechts', 'das Café gegenüber'], ['Apposition', 'rechts', 'Kairo, die Hauptstadt'], ['Relativsatz', 'rechts', 'der Film, den ich sah'], ['Infinitivsatz', 'rechts', 'die Angst, zu versagen']] },
    { titel: 'Umformung', ar: 'التحويل',
      kopf: ['Relativsatz', 'Partizipialattribut'],
      zeilen: [['die Kosten, die stark steigen', 'die stark steigenden Kosten'], ['der Brief, der gestern geschickt wurde', 'der gestern geschickte Brief'], ['die Gäste, die aus Alexandria gekommen sind', 'die aus Alexandria gekommenen Gäste'], ['ein Problem, das gelöst werden muss', 'ein zu lösendes Problem'], ['der Zug, der um 8 Uhr abfährt', 'der um 8 Uhr abfahrende Zug']] }
  ],

  // [Beispiel, Arabisch, Art / Position, Beispielsatz, Beispielsatz AR]
  verben: {
    b1: [
      ['das neue Auto', 'السيارة الجديدة', 'Adjektiv · links', 'Das **neue** Auto ist rot.', 'السيارة الجديدة حمراء.'],
      ['Annas Bruder', 'أخو آنا', 'Genitiv · links', '**Annas** Bruder studiert Medizin.', 'أخو آنا يدرس الطبّ.'],
      ['das Buch meines Vaters', 'كتاب أبي', 'Genitiv · rechts', 'Das ist das Buch **meines Vaters**.', 'هذا كتاب أبي.'],
      ['die Frau mit dem Hut', 'المرأة ذات القبّعة', 'Präposition · rechts', 'Die Frau **mit dem Hut** ist meine Tante.', 'المرأة ذات القبّعة هي عمّتي.'],
      ['der Mann, der dort steht', 'الرجل الذي يقف هناك', 'Relativsatz · rechts', 'Der Mann, **der dort steht**, ist Lehrer.', 'الرجل الذي يقف هناك معلّم.'],
      ['das Haus dort', 'البيت هناك', 'Adverb · rechts', 'Das Haus **dort** gehört meinem Onkel.', 'البيت الذي هناك ملك لعمّي.']
    ],
    b2: [
      ['das lachende Kind', 'الطفل الضاحك', 'Partizip I · links', 'Das **lachende** Kind spielt im Garten.', 'الطفل الضاحك يلعب في الحديقة.'],
      ['die reparierte Uhr', 'الساعة المُصلَحة', 'Partizip II · links', 'Die **reparierte** Uhr geht wieder.', 'الساعة المصلَحة تعمل مرّة أخرى.'],
      ['der seit Jahren leer stehende Laden', 'المحلّ الفارغ منذ سنوات', 'erweitertes Partizip', 'Der **seit Jahren leer stehende** Laden wird renoviert.', 'المحلّ الفارغ منذ سنوات يُجدَّد.'],
      ['die zu lösende Aufgabe', 'المهمّة التي يجب حلّها', 'zu + Partizip I', 'Die **zu lösende** Aufgabe ist schwer.', 'المهمّة التي يجب حلّها صعبة.'],
      ['Kairo, die Hauptstadt Ägyptens', 'القاهرة عاصمة مصر', 'Apposition', 'Kairo, **die Hauptstadt Ägyptens**, hat über 20 Millionen Einwohner.', 'القاهرة، عاصمة مصر، يسكنها أكثر من 20 مليون نسمة.'],
      ['die Hoffnung auf Frieden', 'الأمل في السلام', 'Präpositionalattribut', 'Die Hoffnung **auf Frieden** ist groß.', 'الأمل في السلام كبير.'],
      ['die Chance, im Ausland zu arbeiten', 'فرصة العمل في الخارج', 'Infinitivsatz', 'Sie nutzt die Chance, **im Ausland zu arbeiten**.', 'تنتهز فرصة العمل في الخارج.'],
      ['die Angst vor der Prüfung', 'الخوف من الامتحان', 'Präpositionalattribut', 'Die Angst **vor der Prüfung** ist normal.', 'الخوف من الامتحان أمر طبيعي.']
    ]
  },

  // [Attribut, Arabisch, Beispiel, Beispiel AR, Symbol, Position]
  praep: [
    ['Adjektiv / Partizip', 'صفة / تصريف', 'die schnell wachsende Stadt', 'المدينة التي تنمو بسرعة', '⬅️', 'links'],
    ['Name + s', 'اسم علم + s', 'Ahmeds Vater', 'والد أحمد', '⬅️', 'links'],
    ['Genitiv', 'مضاف إليه', 'der Vater des Kindes', 'والد الطفل', '➡️', 'rechts'],
    ['Präposition + Nomen', 'حرف جرّ + اسم', 'ein Zimmer mit Balkon', 'غرفة بشرفة', '➡️', 'rechts'],
    ['Relativsatz', 'جملة صلة', 'das Buch, das ich lese', 'الكتاب الذي أقرؤه', '➡️', 'rechts'],
    ['Infinitivsatz', 'جملة مصدر', 'der Plan, auszuwandern', 'خطّة الهجرة', '➡️', 'rechts']
  ],
  praepHinweis: 'لقراءة مجموعة طويلة مثل «die von vielen Studierenden seit Langem geforderte Verlängerung der Öffnungszeiten»: (1) جد الأداة (die). (2) جد الاسم الذي يناسبها (Verlängerung). (3) اقرأ ما بينهما كجملة صلة: die Verlängerung, die von vielen Studierenden seit Langem gefordert wird. (4) ثم ما بعد الاسم: der Öffnungszeiten.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welches Partizip passt?', ar: 'أيّ تصريف مناسب؟', niveau: 'C1', items: [
      { s: 'das Kind, das weint → das ___ Kind', o: ['weinende', 'geweinte', 'zu weinende'], a: 0, w: 'aktiv, gleichzeitig: Partizip I.' },
      { s: 'der Brief, der geschrieben wurde → der ___ Brief', o: ['geschriebene', 'schreibende', 'zu schreibende'], a: 0, w: 'passiv: Partizip II.' },
      { s: 'die Preise, die steigen → die ___ Preise', o: ['steigenden', 'gestiegenen', 'steigende'], a: 0, w: 'die … -en.' },
      { s: 'die Arbeit, die erledigt werden muss → die ___ Arbeit', o: ['zu erledigende', 'erledigte', 'erledigende'], a: 0, w: 'zu + Partizip I.' },
      { s: 'die Gäste, die angekommen sind → die ___ Gäste', o: ['angekommenen', 'ankommenden', 'angekommene'], a: 0, w: 'abgeschlossen: Partizip II.' },
      { s: 'ein Kollege, den alle schätzen → ein von allen ___ Kollege', o: ['geschätzter', 'schätzender', 'geschätzten'], a: 0, w: 'ein + -er.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Was ist das Bezugsnomen?', ar: 'ما الاسم الأساسي؟', niveau: 'C1', items: [
      { s: 'die seit Monaten geplante Reise nach Luxor', o: ['Reise', 'Monaten', 'Luxor'], a: 0, w: 'die … Reise.' },
      { s: 'der von vielen Lesern gelobte Roman des jungen Autors', o: ['Roman', 'Lesern', 'Autors'], a: 0, w: 'der … Roman.' },
      { s: 'die ständig wachsende Zahl der Touristen', o: ['Zahl', 'Touristen', 'wachsende'], a: 0, w: 'die … Zahl.' },
      { s: 'ein im letzten Jahr eröffnetes Museum', o: ['Museum', 'Jahr', 'eröffnetes'], a: 0, w: 'ein … Museum.' },
      { s: 'die Angst vieler Eltern vor dem Internet', o: ['Angst', 'Eltern', 'Internet'], a: 0, w: 'die Angst.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze das Partizip', ar: 'أكمل التصريف', niveau: 'C1', items: [
      { s: 'der Zug, der gerade abfährt → der gerade ___ Zug', a: ['abfahrende'], w: 'abfahrende.' },
      { s: 'das Haus, das 1900 gebaut wurde → das 1900 ___ Haus', a: ['gebaute'], w: 'gebaute.' },
      { s: 'die Frau, die lacht → die ___ Frau', a: ['lachende'], w: 'lachende.' },
      { s: 'das Problem, das gelöst werden muss → das zu ___ Problem', a: ['lösende'], w: 'lösende.' },
      { s: 'die Kinder, die spielen → die ___ Kinder', a: ['spielenden'], w: 'spielenden.' },
      { s: 'ein Auto, das gestohlen wurde → ein ___ Auto', a: ['gestohlenes'], w: 'gestohlenes.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde die Nominalgruppe im Satz', ar: 'رتّب الجملة', niveau: 'C1', items: [
      { w: ['Die', 'stark', 'steigenden', 'Mieten', 'sind', 'ein', 'Problem'], p: '.', alt: [], ar: 'الإيجارات المرتفعة بشدّة مشكلة.', g: 'Partizip I links.' },
      { w: ['Das', 'gestern', 'gestohlene', 'Auto', 'wurde', 'gefunden'], p: '.', alt: [], ar: 'وُجدت السيارة التي سُرقت أمس.', g: 'Partizip II links.' },
      { w: ['Das', 'ist', 'die', 'Wohnung', 'meiner', 'Schwester'], p: '.', alt: [], ar: 'هذه شقّة أختي.', g: 'Genitiv rechts.' },
      { w: ['Ich', 'suche', 'ein', 'Zimmer', 'mit', 'Balkon'], p: '.', alt: [], ar: 'أبحث عن غرفة بشرفة.', g: 'Präposition rechts.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'أين الخطأ؟', niveau: 'C1', items: [
      { s: 'Das weinte Kind sucht seine Mutter.', f: 1, k: 'weinende', w: 'aktiv: Partizip I weinende.' },
      { s: 'Die gestern schreibende E-Mail ist angekommen.', f: 2, k: 'geschriebene', w: 'passiv: Partizip II.' },
      { s: 'Das ist das Auto meine Schwester.', f: 4, k: 'meiner', w: 'Genitivattribut: das Auto meiner Schwester.' },
      { s: 'Die steigende Preise machen Sorgen.', f: 1, k: 'steigenden', w: 'die … -en.' },
      { s: 'Das ist die zu lösenden Aufgabe.', f: 4, k: 'lösende', w: 'die … -e (Nominativ Singular).' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Eine neue Bibliothek', ar: 'مكتبة جديدة', niveau: 'C1', stimme: 'w',
      saetze: [
        'Die im letzten Herbst eröffnete Stadtbibliothek ist schon jetzt sehr beliebt.',
        'Besonders die bis Mitternacht geöffneten Lesesäle ziehen viele Studierende an.',
        'Das Gebäude, ein ehemaliges Kaufhaus aus den Sechzigerjahren, wurde komplett umgebaut.',
        'Die von Architekten aus Wien geplante Dachterrasse bietet einen Blick über die ganze Stadt.',
        'Der Wunsch vieler Besucher, auch sonntags zu öffnen, wird zurzeit geprüft.'
      ],
      fragen: [
        { s: 'Wann wurde die Bibliothek eröffnet?', o: ['im letzten Herbst', 'in den Sechzigerjahren', 'vor zehn Jahren'], a: 0, w: 'die im letzten Herbst eröffnete.' },
        { s: 'Was mögen Studierende besonders?', o: ['die langen Öffnungszeiten der Lesesäle', 'das Café', 'die Parkplätze'], a: 0, w: 'bis Mitternacht geöffnet.' },
        { s: 'Was war das Gebäude früher?', o: ['ein Kaufhaus', 'eine Schule', 'ein Bahnhof'], a: 0, w: 'Apposition.' },
        { s: 'Was wünschen sich viele Besucher?', o: ['Öffnung auch am Sonntag', 'mehr Bücher', 'ein Kino'], a: 0, w: 'Infinitivsatz.' }
      ] },
    { id: 'h2', titel: 'Aus einer Studie', ar: 'من دراسة', niveau: 'C1', stimme: 'm',
      saetze: [
        'Die gestern veröffentlichte Studie der Universität Hamburg untersucht das Leseverhalten von Jugendlichen.',
        'Die Zahl der regelmäßig lesenden Jugendlichen ist in zehn Jahren deutlich gesunken.',
        'Die meisten befragten Schüler lesen lieber kurze Texte auf dem Handy.',
        'Die von den Forschern empfohlenen Maßnahmen betreffen vor allem die Schulen.',
        'Die Idee, in jeder Klasse eine Leseecke einzurichten, findet viel Zustimmung.'
      ],
      fragen: [
        { s: 'Wer hat die Studie gemacht?', o: ['die Universität Hamburg', 'eine Schule', 'ein Verlag'], a: 0, w: 'Genitivattribut.' },
        { s: 'Was ist gesunken?', o: ['die Zahl der Jugendlichen, die regelmäßig lesen', 'die Zahl der Schulen', 'die Zahl der Handys'], a: 0, w: 'Partizip I.' },
        { s: 'Was lesen die meisten Schüler lieber?', o: ['kurze Texte auf dem Handy', 'Romane', 'Zeitungen'], a: 0, w: 'kurze Texte.' },
        { s: 'Welche Idee findet Zustimmung?', o: ['eine Leseecke in jeder Klasse', 'weniger Handys', 'mehr Prüfungen'], a: 0, w: 'Infinitivsatz.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'das Kind, das schläft → das ___ Kind', o: ['schlafende', 'geschlafene', 'schlafte'], a: 0, w: 'Partizip I.' },
    { typ: 'mc', s: 'die Tür, die geöffnet wurde → die ___ Tür', o: ['geöffnete', 'öffnende', 'öffnete'], a: 0, w: 'Partizip II.' },
    { typ: 'mc', s: 'das Bezugsnomen in „der vor Kurzem renovierte Bahnhof“:', o: ['Bahnhof', 'Kurzem', 'renovierte'], a: 0, w: 'Bahnhof.' },
    { typ: 'mc', s: 'Welches Attribut steht links?', o: ['Karims', 'des Lehrers', 'mit Garten'], a: 0, w: 'sächsischer Genitiv.' },
    { typ: 'mc', s: 'Welches Attribut steht rechts?', o: ['aus Holz', 'alte', 'lachende'], a: 0, w: 'Präpositionalattribut.' },
    { typ: 'mc', s: 'die Frage, die zu beantworten ist → die ___ Frage', o: ['zu beantwortende', 'beantwortete', 'beantwortende'], a: 0, w: 'zu + Partizip I.' },
    { typ: 'mc', s: 'ein Gesetz, das neu eingeführt wurde → ein neu ___ Gesetz', o: ['eingeführtes', 'eingeführte', 'einführendes'], a: 0, w: 'ein + -es.' },
    { typ: 'mc', s: 'mit den ___ Kosten (die Kosten, die steigen)', o: ['steigenden', 'steigende', 'gestiegen'], a: 0, w: 'Dativ Plural -en.' },
    { typ: 'mc', s: 'die Möglichkeit, ___ (Infinitivsatz)', o: ['online zu lernen', 'online lernt', 'zu online lernen'], a: 0, w: 'zu + Infinitiv am Ende.' },
    { typ: 'mc', s: 'der ___ Nachbar (der Nachbar, den ich seit Jahren kenne)', o: ['mir seit Jahren bekannte', 'seit Jahren kennende', 'seit Jahren gekannt'], a: 0, w: 'bekannt = Partizip II.' },
    { typ: 'mc', s: 'Die Hoffnung ___ eine bessere Zukunft', o: ['auf', 'für', 'an'], a: 0, w: 'Hoffnung auf.' },
    { typ: 'mc', s: 'die Angst ___ dem Fliegen', o: ['vor', 'für', 'von'], a: 0, w: 'Angst vor.' },
    { typ: 'luecke', s: 'die Frau, die singt → die ___ Frau', a: ['singende'], w: 'singende.' },
    { typ: 'luecke', s: 'der Kuchen, der gebacken wurde → der ___ Kuchen', a: ['gebackene'], w: 'gebackene.' },
    { typ: 'luecke', s: 'die Kinder, die lernen → die ___ Kinder', a: ['lernenden'], w: 'lernenden.' },
    { typ: 'luecke', s: 'die Rechnung, die bezahlt werden muss → die zu ___ Rechnung', a: ['bezahlende'], w: 'bezahlende.' },
    { typ: 'luecke', s: 'das Fahrrad ___ Bruders (mein)', a: ['meines'], w: 'meines.' },
    { typ: 'luecke', s: '___ Handy (das Handy von Laila)', a: ['Lailas'], w: 'Lailas.' },
    { typ: 'luecke', s: 'ein Zimmer ___ Bad (Präposition)', a: ['mit'], w: 'mit.' },
    { typ: 'luecke', s: 'der Wunsch, Arzt zu ___ (werden)', a: ['werden'], w: 'werden.' }
  ]
};
