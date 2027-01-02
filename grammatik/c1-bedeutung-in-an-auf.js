/* Grammatiktrainer – Modul Bedeutungen von in, an, auf, über, unter, vor (C1)
   Wechselpräpositionen jenseits des Ortes: temporal (in drei Tagen, am Montag, vor einer Woche), modal (auf Deutsch, in Eile, unter Druck), kausal (vor Angst),
   Mengen (über 100, unter 18, an die 50 = etwa), abstrakt (auf Anfrage, an sich, in Bezug auf, über Nacht, unter vier Augen, vor allem) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['c1-bedeutung-in-an-auf'] = {
  id: 'c1-bedeutung-in-an-auf', titel: 'Bedeutungen von in, an, auf, über, unter, vor', ar: 'معاني in وan وauf وüber وunter وvor', niveau: 'C1',
  intro: 'حروف الجرّ in وan وauf وüber وunter وvor لا تدلّ على المكان فقط. لها معانٍ زمنية (in drei Tagen = بعد ثلاثة أيام)، ومعانٍ للكيفية (auf Deutsch، unter Druck)، ومعانٍ سببية (vor Freude = من شدّة الفرح)، وتدلّ على الكمّية (über 100 = أكثر من 100). في مستوى C1 يجب أن تعرف هذه المعاني وأن تفهم التعبيرات الثابتة.',
  tabVerben: ['🧠', 'التعبيرات'],
  tabPraep: ['🗂️', 'المعاني'],
  verbenTitel: 'Feste Ausdrücke',
  verbenAr: 'تعبيرات ثابتة',
  verbenText: 'العمود الثالث: نوع المعنى.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن تعبير',
  praepTitel: 'Nicht nur Ort',
  praepAr: 'ليس المكان فقط',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى معنى in وan وauf وüber وunter وvor في كل جملة. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Zeit', ar: 'الزمن', svg: '',
      text: 'in + Dativ: بعد مدّة في المستقبل (in zwei Wochen) أو خلال فترة (im Sommer). an + Dativ: الأيام وأجزاء اليوم (am Montag، am Abend). vor + Dativ: قبل (vor einem Jahr). über: طوال (über Nacht، über das Wochenende). auf: مدّة مخطّطة (auf zwei Jahre).',
      bsp: [['Der Kurs beginnt **in** drei Wochen.', 'تبدأ الدورة بعد ثلاثة أسابيع.'],
            ['**Vor** zwei Jahren bin ich nach Deutschland gekommen.', 'قبل سنتين جئت إلى ألمانيا.'],
            ['Er ist **auf** ein Jahr nach Japan gegangen.', 'ذهب إلى اليابان لمدّة سنة.']] },
    { titel: 'Art und Weise', ar: 'الكيفية', svg: '',
      text: 'auf + Akkusativ: اللغة والطريقة (auf Deutsch، auf diese Weise). in + Dativ: الحالة (in Eile = مستعجل، in Ruhe). unter + Dativ: الظروف (unter Druck، unter einer Bedingung).',
      bsp: [['Können Sie das **auf** Arabisch sagen?', 'هل يمكنك أن تقول ذلك بالعربية؟'],
            ['Ich bin gerade **in** Eile.', 'أنا مستعجل الآن.'],
            ['Sie arbeitet **unter** großem Druck.', 'تعمل تحت ضغط كبير.']] },
    { titel: 'Grund: vor + Gefühl', ar: 'السبب: vor + شعور', svg: '',
      text: 'vor + اسم شعور أو حالة بدون أداة = من شدّة … (سبب غير إرادي): vor Angst zittern، vor Freude weinen، vor Kälte frieren. أمّا السبب الإرادي فيكون مع aus: aus Liebe، aus Neugier.',
      bsp: [['Das Kind zitterte **vor** Angst.', 'كان الطفل يرتجف من الخوف.'],
            ['Sie weinte **vor** Freude.', 'بكت من شدّة الفرح.'],
            ['Er hat es **aus** Liebe getan.', 'فعل ذلك بدافع الحبّ.']] },
    { titel: 'Mengen und Grenzen', ar: 'الكمّيات والحدود', svg: '',
      text: 'über = أكثر من (über 100 Leute)، unter = أقلّ من (unter 18 Jahren)، an die = حوالي (an die 50 Personen). وأيضًا: bis zu (حتى).',
      bsp: [['Es kamen **über** 500 Gäste.', 'جاء أكثر من 500 ضيف.'],
            ['Kinder **unter** 6 Jahren zahlen nichts.', 'الأطفال دون 6 سنوات لا يدفعون.'],
            ['Das kostet **an die** 1000 Euro.', 'هذا يكلّف حوالي 1000 يورو.']] },
    { titel: 'Feste Ausdrücke', ar: 'تعبيرات ثابتة', svg: '',
      text: 'تعبيرات كثيرة يجب حفظها كوحدة: auf Anfrage (عند الطلب)، auf jeden Fall (في كل الأحوال)، an sich (في حدّ ذاته)، in der Regel (عادةً)، im Voraus (مقدّمًا)، über Nacht (بين ليلة وضحاها)، unter vier Augen (على انفراد)، unter Umständen (ربّما)، vor allem (خصوصًا)، vor Ort (في المكان نفسه).',
      bsp: [['Preise **auf** Anfrage.', 'الأسعار عند الطلب.'],
            ['Können wir **unter** vier Augen sprechen?', 'هل يمكننا أن نتحدّث على انفراد؟'],
            ['**In der** Regel antworten wir innerhalb eines Tages.', 'عادةً نردّ خلال يوم.']] }
  ],

  tabellen: [
    { titel: 'Eine Präposition – viele Bedeutungen', ar: 'حرف جرّ واحد – معانٍ كثيرة',
      kopf: ['Präposition', 'Bedeutung', 'Beispiel'],
      zeilen: [['in', 'Zeit (Zukunft)', 'in einer Stunde'], ['in', 'Zustand', 'in Gefahr, in Eile'], ['an', 'Tag / Datum', 'am 3. Mai'], ['an', 'Menge (ca.)', 'an die 20 Leute'], ['auf', 'Sprache / Weise', 'auf Englisch, auf diese Art'], ['auf', 'Dauer (geplant)', 'auf unbestimmte Zeit'], ['über', 'mehr als', 'über 30 Grad'], ['über', 'Dauer', 'über Ostern'], ['unter', 'weniger als', 'unter 100 Euro'], ['unter', 'Bedingung', 'unter der Voraussetzung, dass …'], ['vor', 'Zeit (vergangen)', 'vor drei Tagen'], ['vor', 'Grund (Gefühl)', 'vor Müdigkeit']] },
    { titel: 'Feste Ausdrücke', ar: 'تعبيرات ثابتة',
      kopf: ['Ausdruck', 'Bedeutung'],
      zeilen: [['auf jeden Fall', 'في كل الأحوال'], ['auf keinen Fall', 'لا يمكن أبدًا'], ['an sich', 'في حدّ ذاته'], ['an Ort und Stelle', 'في المكان نفسه'], ['im Voraus', 'مقدّمًا'], ['in der Regel', 'عادةً'], ['über Nacht', 'بين ليلة وضحاها'], ['unter Umständen', 'ربّما / في بعض الظروف'], ['unter vier Augen', 'على انفراد'], ['vor allem', 'خصوصًا'], ['vor Kurzem', 'منذ وقت قصير'], ['vor Ort', 'في المكان']] }
  ],

  // [Ausdruck, Arabisch, Bedeutungstyp, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['in + Zeit', 'بعد (مدّة)', 'temporal', 'Ich rufe dich **in** fünf Minuten an.', 'سأتّصل بك بعد خمس دقائق.'],
      ['vor + Zeit', 'قبل', 'temporal', 'Sie ist **vor** einer Woche umgezogen.', 'انتقلت قبل أسبوع.'],
      ['am + Tag', 'في (يوم)', 'temporal', 'Wir sehen uns **am** Freitag.', 'نلتقي يوم الجمعة.'],
      ['auf Deutsch', 'بالألمانية', 'modal', 'Schreib mir bitte **auf** Deutsch.', 'اكتب لي بالألمانية من فضلك.'],
      ['über + Zahl', 'أكثر من', 'Menge', 'Es ist **über** 40 Grad heiß.', 'الحرارة أكثر من 40 درجة.'],
      ['unter + Zahl', 'أقلّ من', 'Menge', 'Das kostet **unter** zehn Euro.', 'هذا يكلّف أقلّ من عشرة يورو.']
    ],
    b2: [
      ['vor + Gefühl', 'من شدّة', 'kausal', 'Er konnte **vor** Aufregung nicht schlafen.', 'لم يستطع النوم من شدّة التوتّر.'],
      ['unter Druck', 'تحت ضغط', 'modal', 'Viele Studenten stehen **unter** Druck.', 'كثير من الطلّاب تحت ضغط.'],
      ['in Eile', 'مستعجل', 'Zustand', 'Entschuldigung, ich bin **in** Eile.', 'آسف، أنا مستعجل.'],
      ['auf Anfrage', 'عند الطلب', 'fester Ausdruck', 'Weitere Fotos schicken wir **auf** Anfrage.', 'نرسل صورًا أخرى عند الطلب.'],
      ['an die + Zahl', 'حوالي', 'Menge', 'Zur Feier kamen **an die** hundert Leute.', 'جاء إلى الحفل حوالي مئة شخص.'],
      ['über Nacht', 'بين ليلة وضحاها', 'temporal', 'Er wurde **über** Nacht berühmt.', 'اشتهر بين ليلة وضحاها.'],
      ['unter Umständen', 'ربّما', 'fester Ausdruck', '**Unter** Umständen dauert es länger.', 'ربّما يستغرق الأمر وقتًا أطول.'],
      ['im Voraus', 'مقدّمًا', 'fester Ausdruck', 'Die Miete ist **im** Voraus zu zahlen.', 'يجب دفع الإيجار مقدّمًا.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Bedeutung]
  praep: [
    ['in', 'بعد / في حالة', 'in zwei Tagen / in Gefahr', 'بعد يومين / في خطر', '⏩', 'Zeit, Zustand'],
    ['an', 'في / حوالي', 'am Abend / an die 50', 'في المساء / حوالي 50', '📅', 'Tag, ca.'],
    ['auf', 'بـ / لمدّة', 'auf Deutsch / auf ein Jahr', 'بالألمانية / لمدّة سنة', '🗣️', 'Weise, Dauer'],
    ['über', 'أكثر من / طوال', 'über 100 / über Ostern', 'أكثر من 100 / طوال عيد الفصح', '⬆️', 'Menge, Dauer'],
    ['unter', 'أقلّ من / تحت ظرف', 'unter 18 / unter Druck', 'دون 18 / تحت ضغط', '⬇️', 'Menge, Umstand'],
    ['vor', 'قبل / من شدّة', 'vor einem Jahr / vor Freude', 'قبل سنة / من شدّة الفرح', '⏪', 'Zeit, Grund']
  ],
  praepHinweis: 'انتبه إلى الفرق: in einer Woche = بعد أسبوع (في المستقبل)، vor einer Woche = قبل أسبوع (في الماضي)، seit einer Woche = منذ أسبوع (وما زال مستمرًّا).',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Präposition passt?', ar: 'أيّ حرف جرّ مناسب؟', niveau: 'C1', items: [
      { s: 'Die Kinder zitterten ___ Kälte.', o: ['vor', 'aus', 'unter'], a: 0, w: 'vor + Gefühl/Zustand.' },
      { s: 'Der Zug fährt ___ zehn Minuten ab.', o: ['in', 'vor', 'an'], a: 0, w: 'Zukunft: in.' },
      { s: 'Das Formular gibt es auch ___ Englisch.', o: ['auf', 'in', 'an'], a: 0, w: 'Sprache: auf.' },
      { s: 'Jugendliche ___ 16 Jahren dürfen nicht rein.', o: ['unter', 'über', 'vor'], a: 0, w: 'weniger als: unter.' },
      { s: 'Ich habe ihn ___ drei Tagen getroffen.', o: ['vor', 'in', 'auf'], a: 0, w: 'Vergangenheit: vor.' },
      { s: 'Er hat ___ Neugier den Brief geöffnet.', o: ['aus', 'vor', 'unter'], a: 0, w: 'bewusster Grund: aus.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Was bedeutet der Ausdruck?', ar: 'ماذا يعني التعبير؟', niveau: 'C1', items: [
      { s: 'unter vier Augen', o: ['ohne andere Personen', 'mit vier Leuten', 'schnell'], a: 0, w: 'على انفراد.' },
      { s: 'über Nacht', o: ['sehr plötzlich', 'jede Nacht', 'nachts nicht'], a: 0, w: 'plötzlich.' },
      { s: 'an die 30 Personen', o: ['ungefähr 30', 'genau 30', 'mehr als 30'], a: 0, w: 'ca.' },
      { s: 'auf Anfrage', o: ['wenn man fragt', 'immer', 'nie'], a: 0, w: 'عند الطلب.' },
      { s: 'unter Umständen', o: ['vielleicht / möglicherweise', 'sicher', 'nie'], a: 0, w: 'ربّما.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze die Präposition', ar: 'أكمل حرف الجرّ', niveau: 'C1', items: [
      { s: 'Sie weinte ___ Freude. (Grund, Gefühl)', a: ['vor'], w: 'vor Freude.' },
      { s: 'Wir fliegen ___ zwei Wochen in den Urlaub. (Zukunft)', a: ['in'], w: 'in.' },
      { s: 'Er arbeitet ___ großem Zeitdruck.', a: ['unter'], w: 'unter Druck.' },
      { s: 'Sprechen Sie bitte ___ Arabisch.', a: ['auf'], w: 'auf Arabisch.' },
      { s: 'Es nahmen ___ 1000 Menschen teil. (mehr als)', a: ['über'], w: 'über.' },
      { s: 'Sie ging ___ ein Jahr ins Ausland. (geplante Dauer)', a: ['auf', 'für'], w: 'auf ein Jahr.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'C1', items: [
      { w: ['Er', 'konnte', 'vor', 'Angst', 'nicht', 'sprechen'], p: '.', alt: [], ar: 'لم يستطع الكلام من الخوف.', g: 'vor Angst.' },
      { w: ['Der', 'Film', 'beginnt', 'in', 'zehn', 'Minuten'], p: '.', alt: [], ar: 'يبدأ الفيلم بعد عشر دقائق.', g: 'in + Zeit.' },
      { w: ['Kinder', 'unter', 'sechs', 'Jahren', 'zahlen', 'nichts'], p: '.', alt: [], ar: 'الأطفال دون ست سنوات لا يدفعون.', g: 'unter + Zahl.' },
      { w: ['Können', 'wir', 'unter', 'vier', 'Augen', 'sprechen'], p: '?', alt: [], ar: 'هل يمكننا أن نتحدّث على انفراد؟', g: 'fester Ausdruck.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'أين الخطأ؟', niveau: 'C1', items: [
      { s: 'Ich bin in zwei Jahren nach Deutschland gekommen.', f: 2, k: 'vor', w: 'Vergangenheit: vor zwei Jahren.' },
      { s: 'Das Kind weinte aus Schmerzen.', f: 3, k: 'vor', w: 'unwillkürlich: vor Schmerzen.' },
      { s: 'Kannst du das in Deutsch sagen?', f: 3, k: 'auf', w: 'auf Deutsch.' },
      { s: 'Es kamen unter 500 Gäste, also sehr viele.', f: 2, k: 'über', w: 'sehr viele: über 500.' },
      { s: 'Die Miete ist im Vorraus zu zahlen.', f: 4, k: 'Voraus', w: 'Rechtschreibung: im Voraus.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Ein Vorstellungsgespräch', ar: 'مقابلة عمل', niveau: 'C1', stimme: 'w',
      saetze: [
        'Vor drei Jahren habe ich mein Studium in Kairo abgeschlossen.',
        'Seitdem arbeite ich in einer Firma mit über 200 Mitarbeitern.',
        'Ich bin es gewohnt, unter Zeitdruck zu arbeiten, und behalte auch in stressigen Situationen die Ruhe.',
        'Meine Berichte schreibe ich auf Deutsch und auf Englisch.',
        'Ich könnte in einem Monat bei Ihnen anfangen, unter Umständen auch früher.'
      ],
      fragen: [
        { s: 'Wann hat die Frau ihr Studium beendet?', o: ['vor drei Jahren', 'in drei Jahren', 'seit drei Jahren'], a: 0, w: 'vor.' },
        { s: 'Wie groß ist ihre Firma?', o: ['mehr als 200 Mitarbeiter', 'weniger als 200', 'genau 20'], a: 0, w: 'über 200.' },
        { s: 'Wie arbeitet sie?', o: ['auch unter Zeitdruck', 'nur langsam', 'nur allein'], a: 0, w: 'unter Zeitdruck.' },
        { s: 'Wann kann sie anfangen?', o: ['in einem Monat oder vielleicht früher', 'sofort', 'in einem Jahr'], a: 0, w: 'in einem Monat, unter Umständen früher.' }
      ] },
    { id: 'h2', titel: 'Ein berühmter Bäcker', ar: 'خبّاز مشهور', niveau: 'C1', stimme: 'm',
      saetze: [
        'Der junge Bäcker Tarek wurde fast über Nacht bekannt.',
        'Ein Video von ihm wurde an die zwei Millionen Mal angesehen.',
        'Vor lauter Begeisterung stehen die Kunden jetzt morgens vor seiner Bäckerei Schlange.',
        'Torten backt er nur auf Bestellung, und man muss im Voraus bezahlen.',
        'In der Regel ist das Brot schon vor zehn Uhr ausverkauft.'
      ],
      fragen: [
        { s: 'Wie wurde Tarek bekannt?', o: ['sehr plötzlich', 'langsam über viele Jahre', 'durch die Zeitung'], a: 0, w: 'über Nacht.' },
        { s: 'Wie oft wurde das Video angesehen?', o: ['ungefähr zwei Millionen Mal', 'genau zwei Millionen Mal', 'nur zweimal'], a: 0, w: 'an die.' },
        { s: 'Wie bekommt man eine Torte?', o: ['nur auf Bestellung mit Vorauszahlung', 'jederzeit im Laden', 'gar nicht'], a: 0, w: 'auf Bestellung, im Voraus.' },
        { s: 'Was passiert normalerweise vor zehn Uhr?', o: ['Das Brot ist ausverkauft.', 'Die Bäckerei öffnet.', 'Tarek macht Pause.'], a: 0, w: 'in der Regel.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Sie hat ___ Kurzem geheiratet.', o: ['vor', 'in', 'an'], a: 0, w: 'vor Kurzem.' },
    { typ: 'mc', s: 'Er wurde ___ Nacht reich.', o: ['über', 'unter', 'vor'], a: 0, w: 'über Nacht.' },
    { typ: 'mc', s: 'Ich bin ___ Eile, lass uns später reden.', o: ['in', 'auf', 'an'], a: 0, w: 'in Eile.' },
    { typ: 'mc', s: 'Das mache ich ___ keinen Fall!', o: ['auf', 'in', 'unter'], a: 0, w: 'auf keinen Fall.' },
    { typ: 'mc', s: 'Die Idee ___ sich ist gut.', o: ['an', 'auf', 'in'], a: 0, w: 'an sich.' },
    { typ: 'mc', s: '___ allem Kinder lieben diesen Park.', o: ['Vor', 'Über', 'Unter'], a: 0, w: 'vor allem.' },
    { typ: 'mc', s: 'Der Laden ist ___ Ostern geschlossen. (während der Feiertage)', o: ['über', 'unter', 'an die'], a: 0, w: 'über Ostern.' },
    { typ: 'mc', s: 'Sie war blass ___ Müdigkeit.', o: ['vor', 'aus', 'in'], a: 0, w: 'vor.' },
    { typ: 'mc', s: 'Er hat ___ Dankbarkeit geholfen. (bewusst)', o: ['aus', 'vor', 'unter'], a: 0, w: 'aus.' },
    { typ: 'mc', s: 'Die Polizei war schnell ___ Ort.', o: ['vor', 'an', 'in'], a: 0, w: 'vor Ort.' },
    { typ: 'mc', s: '___ der Regel dauert die Lieferung drei Tage.', o: ['In', 'An', 'Auf'], a: 0, w: 'in der Regel.' },
    { typ: 'mc', s: 'Die Wohnung kostet ___ die 1500 Euro. (ungefähr)', o: ['an', 'in', 'vor'], a: 0, w: 'an die.' },
    { typ: 'luecke', s: 'Ich komme ___ einer Stunde zurück. (Zukunft)', a: ['in'], w: 'in.' },
    { typ: 'luecke', s: 'Er schrie ___ Schmerzen.', a: ['vor'], w: 'vor.' },
    { typ: 'luecke', s: 'Bitte antworten Sie ___ Deutsch.', a: ['auf'], w: 'auf.' },
    { typ: 'luecke', s: 'Temperaturen ___ null Grad (weniger als)', a: ['unter'], w: 'unter.' },
    { typ: 'luecke', s: 'Die Miete ist im ___ zu zahlen. (vorher)', a: ['Voraus'], w: 'im Voraus.' },
    { typ: 'luecke', s: 'Können wir ___ vier Augen reden?', a: ['unter'], w: 'unter.' },
    { typ: 'luecke', s: 'Die Preise gibt es auf ___. (wenn man fragt)', a: ['Anfrage'], w: 'auf Anfrage.' },
    { typ: 'luecke', s: 'Sie ist ___ einem Jahr gestorben. (Vergangenheit)', a: ['vor'], w: 'vor.' }
  ]
};
