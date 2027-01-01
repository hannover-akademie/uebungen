/* Grammatiktrainer – Modul Genitiv (B2–C1)
   Formen (-s / -es), Eigennamen (Annas, Herrn Müllers), Genitivattribut (Nominalstil), von + Dativ als Ersatz, Genitiv mit Adjektiv, Präpositionen mit Genitiv, Genitiv Plural ohne Artikel */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-genitiv'] = {
  id: 'b2-genitiv', titel: 'Genitiv', ar: 'حالة الإضافة Genitiv', niveau: 'B2–C1',
  intro: 'في B2 يظهر Genitiv كثيرًا في النصوص المكتوبة: die Meinung des Experten، die Zahl der Arbeitslosen، wegen des Streiks. في هذا الدرس نتعلّم النهايات -s و-es، وأسماء الأشخاص، ومتى نستخدم von + Dativ بدلًا من Genitiv، وGenitiv مع الصفات.',
  tabVerben: ['🔗', 'أمثلة'],
  tabPraep: ['📎', 'حروف Genitiv'],
  verbenTitel: 'Typische Genitivverbindungen',
  verbenAr: 'تراكيب إضافة شائعة',
  verbenText: 'العمود الثالث يبيّن الشكل.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن تعبير',
  praepTitel: 'Präpositionen mit Genitiv',
  praepAr: 'حروف جرّ مع Genitiv',
  praepSvg: 'praep-gen',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى Genitiv. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Formen', ar: 'الأشكال', svg: '',
      text: 'مذكّر ومحايد: des / eines + اسم مع -s أو -es. مؤنّث وجمع: der / einer + اسم بدون نهاية. -es غالبًا مع الأسماء القصيرة ذات المقطع الواحد وبعد -s, -ß, -x, -z: des Hauses، des Fußes.',
      bsp: [['das Auto **des** Nachbar**n** / **des** Lehrer**s**', 'سيّارة الجار / المعلّم'],
            ['die Farbe **des** Haus**es**', 'لون البيت'],
            ['die Tasche **der** Frau / **der** Kinder', 'حقيبة المرأة / الأطفال']] },
    { titel: 'Namen', ar: 'أسماء الأشخاص', svg: '',
      text: 'مع أسماء الأشخاص: -s بدون فاصلة علوية، والاسم يأتي قبل الشيء: Annas Fahrrad. إذا انتهى الاسم بـ -s أو -z: فاصلة علوية: Hans’ Auto. في الكلام نقول كثيرًا: das Fahrrad von Anna.',
      bsp: [['**Annas** Bruder studiert in Berlin.', 'أخو آنا يدرس في برلين.'],
            ['Das ist **Herrn Müllers** Büro.', 'هذا مكتب السيّد مولر.'],
            ['**Ägyptens** Geschichte ist sehr alt.', 'تاريخ مصر قديم جدًّا.']] },
    { titel: 'Genitiv oder von + Dativ?', ar: 'Genitiv أم von + Dativ؟', svg: '',
      text: 'في الكلام اليومي نستبدل Genitiv غالبًا بـ von + Dativ. ويجب استخدام von إذا لم تكن هناك أداة أو صفة تُظهر Genitiv، خاصّة في الجمع: die Preise von Lebensmitteln (وليس: die Preise Lebensmittel).',
      bsp: [['das Auto **meines** Vaters = das Auto **von meinem** Vater', 'سيّارة أبي'],
            ['die Meinung **von** Experten', 'رأي الخبراء (جمع بدون أداة)'],
            ['die Meinung **vieler** Experten', 'رأي كثير من الخبراء (مع كلمة تُظهر Genitiv)']] },
    { titel: 'Genitiv mit Adjektiv', ar: 'Genitiv مع الصفة', svg: 'adj-dat',
      text: 'بعد des/der تنتهي الصفة بـ -en دائمًا. بدون أداة: في المذكّر والمحايد -en، وفي المؤنّث والجمع -er.',
      bsp: [['die Wohnung **des** jung**en** Paares', 'شقّة الزوجين الشابّين'],
            ['trotz **des** schlecht**en** Wetters', 'رغم الطقس السيّئ'],
            ['die Zahl arbeitslos**er** Jugendlicher', 'عدد الشباب العاطلين عن العمل']] },
    { titel: 'Nominalstil', ar: 'أسلوب الأسماء', svg: '',
      text: 'في النصوص الرسمية نحوّل الجملة إلى اسم + Genitiv: Die Preise steigen → der Anstieg der Preise. Man baut eine Schule → der Bau einer Schule.',
      bsp: [['Die Stadt plant den Bau **eines** neuen Krankenhauses.', 'المدينة تخطّط لبناء مستشفى جديد.'],
            ['**Der** Anstieg **der** Mieten ist ein großes Problem.', 'ارتفاع الإيجارات مشكلة كبيرة.']] }
  ],

  tabellen: [
    { titel: 'Genitiv: Artikel und Endungen', ar: 'Genitiv: الأدوات والنهايات',
      kopf: ['', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['bestimmt', 'des Mannes', 'der Frau', 'des Kindes', 'der Kinder'], ['unbestimmt', 'eines Mannes', 'einer Frau', 'eines Kindes', '—'], ['Possessiv', 'meines Mannes', 'meiner Frau', 'meines Kindes', 'meiner Kinder'], ['mit Adjektiv', 'des alten Mannes', 'der alten Frau', 'des kleinen Kindes', 'der kleinen Kinder'], ['ohne Artikel', 'guten Weines', 'guter Qualität', 'frischen Brotes', 'guter Freunde']] },
    { titel: '-s oder -es?', ar: '-s أم -es؟',
      kopf: ['Regel', 'Beispiele'],
      zeilen: [['-es: Nomen auf -s, -ß, -x, -z, -sch', 'des Hauses, des Fußes, des Komplexes, des Schmerzes, des Tisches'], ['-es (oft): kurze Nomen', 'des Mannes, des Kindes, des Tages'], ['-s: mehrsilbige Nomen', 'des Lehrers, des Vaters, des Computers'], ['-(e)n: n-Deklination', 'des Kollegen, des Studenten, des Herrn'], ['keine Endung: feminin und Plural', 'der Stadt, der Leute']] }
  ],

  // [Ausdruck, Arabisch, Form, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['das Auto meines Vaters', 'سيّارة أبي', 'Possessiv + -s', 'Das Auto **meines** Vaters ist schon alt.', 'سيّارة أبي قديمة.'],
      ['die Tochter der Nachbarin', 'ابنة الجارة', 'feminin', 'Die Tochter **der** Nachbarin studiert Medizin.', 'ابنة الجارة تدرس الطبّ.'],
      ['das Ende des Films', 'نهاية الفيلم', 'maskulin + -s', 'Das Ende **des** Films war traurig.', 'كانت نهاية الفيلم حزينة.'],
      ['Annas Handy', 'هاتف آنا', 'Name + -s', '**Annas** Handy ist kaputt.', 'هاتف آنا معطّل.'],
      ['wegen des Regens', 'بسبب المطر', 'Präposition + G', '**Wegen des** Regens bleiben wir drinnen.', 'بسبب المطر نبقى في الداخل.'],
      ['die Farbe des Hauses', 'لون البيت', '-es', 'Die Farbe **des** Hauses gefällt mir.', 'لون البيت يعجبني.']
    ],
    b2: [
      ['der Anstieg der Preise', 'ارتفاع الأسعار', 'Nominalstil', 'Der Anstieg **der** Preise belastet viele Familien.', 'ارتفاع الأسعار يثقل كاهل عائلات كثيرة.'],
      ['die Meinung vieler Experten', 'رأي كثير من الخبراء', 'Plural ohne Artikel + Adjektiv', 'Nach Meinung **vieler** Experten ist das gefährlich.', 'حسب رأي كثير من الخبراء هذا خطير.'],
      ['die Rechte der Mieter', 'حقوق المستأجرين', 'Plural', 'Das Gesetz schützt die Rechte **der** Mieter.', 'القانون يحمي حقوق المستأجرين.'],
      ['Ägyptens Hauptstadt', 'عاصمة مصر', 'Ländername + -s', '**Ägyptens** Hauptstadt hat über 20 Millionen Einwohner.', 'عاصمة مصر فيها أكثر من 20 مليون نسمة.'],
      ['während des Studiums', 'أثناء الدراسة', 'Präposition + G', '**Während des** Studiums habe ich gejobbt.', 'أثناء الدراسة عملت بدوام جزئي.'],
      ['die Lösung des Problems', 'حلّ المشكلة', 'neutral + -s', 'Wir suchen eine Lösung **des** Problems.', 'نبحث عن حلّ للمشكلة.'],
      ['der Bau eines Krankenhauses', 'بناء مستشفى', 'Nominalstil', 'Der Bau **eines** Krankenhauses dauert Jahre.', 'بناء مستشفى يستغرق سنوات.'],
      ['die Zahl der Arbeitslosen', 'عدد العاطلين', 'Plural (Adjektiv als Nomen)', 'Die Zahl **der** Arbeitslosen ist gesunken.', 'انخفض عدد العاطلين عن العمل.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['wegen', 'بسبب', 'wegen des Staus', 'بسبب الازدحام', '❓', 'ugs. auch + D'],
    ['trotz', 'رغم', 'trotz des Regens', 'رغم المطر', '💪', 'ugs. auch + D'],
    ['während', 'أثناء', 'während der Pause', 'أثناء الاستراحة', '⏱️', 'Zeit'],
    ['statt / anstatt', 'بدلًا من', 'statt eines Briefes', 'بدلًا من رسالة', '🔄', ''],
    ['innerhalb / außerhalb', 'داخل / خارج', 'innerhalb einer Woche', 'خلال أسبوع', '📦', 'Ort und Zeit'],
    ['aufgrund', 'بسبب (رسمي)', 'aufgrund der Kosten', 'بسبب التكاليف', '📄', 'formell'],
    ['mithilfe', 'بمساعدة', 'mithilfe eines Wörterbuchs', 'بمساعدة قاموس', '🤝', 'formell'],
    ['laut', 'حسب', 'laut des Berichts / laut Bericht', 'حسب التقرير', '📰', 'oft ohne Artikel + D']
  ],
  praepHinweis: 'في الجمع بدون أداة لا يظهر Genitiv، فنستخدم von: die Preise von Wohnungen. لكن مع صفة: die Preise neuer Wohnungen.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Form ist richtig?', ar: 'أيّ شكل صحيح؟', niveau: 'B2', items: [
      { s: 'Das ist das Büro ___.', o: ['des Chefs', 'dem Chef', 'der Chef'], a: 0, w: 'maskulin + -s.' },
      { s: 'Die Farbe ___ gefällt mir nicht.', o: ['des Hauses', 'des Haus', 'dem Haus'], a: 0, w: '-es nach -s.' },
      { s: 'Der Name ___ ist schön.', o: ['der Stadt', 'des Stadt', 'der Stadts'], a: 0, w: 'feminin ohne Endung.' },
      { s: 'Das Spielzeug ___ liegt überall.', o: ['der Kinder', 'den Kindern', 'des Kinder'], a: 0, w: 'Plural ← der.' },
      { s: 'Das ist ___ Fahrrad.', o: ['Saras', 'Sara\'s', 'der Sara'], a: 0, w: 'Name + s, ohne Apostroph.' },
      { s: 'Das Büro ___ ist im zweiten Stock.', o: ['des Kollegen', 'des Kolleges', 'dem Kollegen'], a: 0, w: 'n-Deklination.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze die Endung', ar: 'أكمل النهاية', niveau: 'B2', items: [
      { s: 'das Auto mein___ Bruders', a: ['es'], w: 'meines.' },
      { s: 'die Tasche mein___ Mutter', a: ['er'], w: 'meiner.' },
      { s: 'trotz des schlecht___ Wetters', a: ['en'], w: 'nach des ← -en.' },
      { s: 'die Hälfte des Tag___', a: ['es'], w: 'des Tages.' },
      { s: 'die Zahl neu___ Wohnungen', a: ['er'], w: 'Plural ohne Artikel ← -er.' },
      { s: 'die Meinung des Lehrer___', a: ['s'], w: 'des Lehrers.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'Genitiv oder von?', ar: 'Genitiv أم von؟', niveau: 'B2', items: [
      { s: 'die Preise ___ Lebensmitteln', o: ['von', 'der', 'des'], a: 0, w: 'Plural ohne Artikel ← von.' },
      { s: 'die Preise ___ Lebensmittel', o: ['der', 'von', 'den'], a: 0, w: 'mit Artikel ← Genitiv.' },
      { s: 'die Meinung ___ Experten', o: ['vieler', 'viele', 'vielen'], a: 0, w: 'Genitiv Plural: vieler.' },
      { s: 'der Geruch ___ frischem Brot', o: ['von', 'des', 'der'], a: 0, w: 'Dativ nach von.' },
      { s: 'die Erfahrung ___ älterer Kollegen', o: ['—', 'von', 'den'], a: 0, w: 'Adjektiv zeigt Genitiv: älterer Kollegen.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Der', 'Anstieg', 'der', 'Mieten', 'ist', 'ein', 'Problem'], p: '.', alt: [], ar: 'ارتفاع الإيجارات مشكلة.', g: 'Nominalstil.' },
      { w: ['Das', 'ist', 'das', 'Zimmer', 'meines', 'Sohnes'], p: '.', alt: [], ar: 'هذه غرفة ابني.', g: 'meines Sohnes.' },
      { w: ['Während', 'der', 'Prüfung', 'darf', 'man', 'nicht', 'sprechen'], p: '.', alt: [], ar: 'أثناء الامتحان ممنوع الكلام.', g: 'während + G.' },
      { w: ['Kairo', 'ist', 'Ägyptens', 'größte', 'Stadt'], p: '.', alt: [], ar: 'القاهرة أكبر مدن مصر.', g: 'Ägyptens.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Das ist das Auto von meines Vaters.', f: 5, k: 'meinem', w: 'von + Dativ: von meinem Vater.' },
      { s: 'Die Farbe des Autos und des Haus ist gleich.', f: 6, k: 'Hauses', w: 'des Hauses.' },
      { s: 'Wir sprechen über die Probleme der Stadts.', f: 6, k: 'Stadt.', w: 'feminin ohne -s.' },
      { s: 'Trotz des schlechte Wetters gehen wir spazieren.', f: 2, k: 'schlechten', w: 'nach des ← -en.' },
      { s: 'Das ist Sara\'s Wohnung.', f: 2, k: 'Saras', w: 'ohne Apostroph.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Nachrichten', ar: 'أخبار', niveau: 'B2', stimme: 'm',
      saetze: [
        '**Trotz des** schlechten Wetters kamen tausende Besucher zum Stadtfest.',
        'Nach Angaben **der** Polizei verlief das Fest ohne Probleme.',
        '**Während des** Konzerts am Abend musste eine Straße gesperrt werden.',
        'Der Bürgermeister dankte allen Helfern für die Organisation **des** Festes.',
        'Der Erfolg **des** Festes soll im nächsten Jahr wiederholt werden.'
      ],
      fragen: [
        { s: 'Wie war das Wetter?', o: ['schlecht', 'sehr gut', 'heiß'], a: 0, w: 'trotz des schlechten Wetters.' },
        { s: 'Was sagt die Polizei?', o: ['Es gab keine Probleme.', 'Es gab viele Unfälle.', 'Das Fest wurde abgesagt.'], a: 0, w: 'ohne Probleme.' },
        { s: 'Wann wurde eine Straße gesperrt?', o: ['während des Konzerts', 'am Morgen', 'nach dem Fest'], a: 0, w: 'während des Konzerts.' },
        { s: 'Wem dankte der Bürgermeister?', o: ['den Helfern', 'der Polizei', 'den Musikern'], a: 0, w: 'allen Helfern.' }
      ] },
    { id: 'h2', titel: 'Die Familie meines Mannes', ar: 'عائلة زوجي', niveau: 'B2', stimme: 'w',
      saetze: [
        'Die Familie **meines** Mannes wohnt in Mansoura.',
        'Das Haus **seiner** Eltern liegt direkt am Nil.',
        'Die Schwester **meines** Mannes ist Ärztin in einem großen Krankenhaus.',
        'Die Firma **ihres** Mannes ist in der Stadt sehr bekannt.',
        'Am Ende **des** Sommers besuchen wir sie jedes Jahr.'
      ],
      fragen: [
        { s: 'Wo wohnt die Familie des Mannes?', o: ['in Mansoura', 'in Kairo', 'in Alexandria'], a: 0, w: 'in Mansoura.' },
        { s: 'Wo liegt das Haus der Eltern?', o: ['am Nil', 'am Meer', 'in den Bergen'], a: 0, w: 'direkt am Nil.' },
        { s: 'Was ist die Schwester von Beruf?', o: ['Ärztin', 'Lehrerin', 'Ingenieurin'], a: 0, w: 'Ärztin.' },
        { s: 'Wann besucht die Frau die Familie?', o: ['am Ende des Sommers', 'im Winter', 'zu Ramadan'], a: 0, w: 'am Ende des Sommers.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Das ist das Haus ___ Großeltern.', o: ['meiner', 'meinen', 'meine'], a: 0, w: 'Plural Genitiv.' },
    { typ: 'mc', s: 'Die Tür ___ Zimmers ist kaputt.', o: ['des', 'der', 'dem'], a: 0, w: 'neutral.' },
    { typ: 'mc', s: 'Der Titel ___ Buches ist lang.', o: ['des', 'dem', 'der'], a: 0, w: 'neutral.' },
    { typ: 'mc', s: 'Das ist ___ Laptop.', o: ['Omars', 'Omar\'s', 'der Omar'], a: 0, w: 'Name + s.' },
    { typ: 'mc', s: 'Die Wohnung ___ Studenten ist klein.', o: ['des', 'dem', 'der'], a: 0, w: 'n-Deklination.' },
    { typ: 'mc', s: 'trotz ___ Verspätung', o: ['der', 'die', 'den'], a: 0, w: 'feminin.' },
    { typ: 'mc', s: 'die Preise ___ Medikamenten', o: ['von', 'der', 'des'], a: 0, w: 'ohne Artikel ← von.' },
    { typ: 'mc', s: 'die Zahl ___ Touristen', o: ['ausländischer', 'ausländische', 'ausländischen'], a: 0, w: 'Plural ohne Artikel ← -er.' },
    { typ: 'mc', s: 'das Ende ___ Tages', o: ['des', 'der', 'dem'], a: 0, w: 'maskulin.' },
    { typ: 'mc', s: 'wegen ___ starken Regens', o: ['des', 'dem', 'den'], a: 0, w: 'Genitiv.' },
    { typ: 'mc', s: 'die Kinder ___ neuen Nachbarn', o: ['des', 'dem', 'den'], a: 0, w: 'n-Deklination.' },
    { typ: 'mc', s: '___ Hauptstadt ist Kairo.', o: ['Ägyptens', 'Ägypten\'s', 'Von Ägypten die'], a: 0, w: 'Ländername + s.' },
    { typ: 'luecke', s: 'die Meinung d___ Experten (Singular, maskulin)', a: ['es'], w: 'des Experten.' },
    { typ: 'luecke', s: 'die Farbe des Auto___', a: ['s'], w: 'des Autos.' },
    { typ: 'luecke', s: 'die Lösung des Problem___', a: ['s'], w: 'des Problems.' },
    { typ: 'luecke', s: 'die Nachbarin mein___ Tante', a: ['er'], w: 'meiner.' },
    { typ: 'luecke', s: 'die Länge des Fluss___', a: ['es'], w: 'des Flusses.' },
    { typ: 'luecke', s: 'während d___ Ferien', a: ['er'], w: 'Plural.' },
    { typ: 'luecke', s: 'die Qualität frisch___ Obstes', a: ['en'], w: 'neutral ohne Artikel ← -en.' },
    { typ: 'luecke', s: 'trotz des gut___ Angebots', a: ['en'], w: 'nach des ← -en.' }
  ]
};
