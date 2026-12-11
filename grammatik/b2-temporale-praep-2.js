/* Grammatiktrainer – Modul Weitere temporale Präpositionen (B2)
   innerhalb, außerhalb, binnen, anlässlich, zeit (+G); bei, zwischen, nach, zu (+D); gegen, um … herum, über (+A); von … bis, von … an; Adverbien: -lang */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-temporale-praep-2'] = {
  id: 'b2-temporale-praep-2', titel: 'Weitere temporale Präpositionen', ar: 'حروف جرّ زمن أخرى', niveau: 'B2',
  intro: 'في الرسائل الرسمية والنصوص نجد حروف زمن أخرى: innerhalb (خلال)، außerhalb (خارج أوقات …)، binnen (في غضون)، anlässlich (بمناسبة)، bei (عند)، zwischen (بين). ونتعلّم أيضًا كلمات مثل jahrelang و stundenlang.',
  tabVerben: ['📆', 'أمثلة'],
  tabPraep: ['⏱️', 'الحروف والحالة'],
  verbenTitel: 'Weitere temporale Präpositionen in Beispielen',
  verbenAr: 'حروف زمن أخرى في أمثلة',
  verbenText: 'العمود الثالث فيه الحالة.',
  verbenSuche: 'Präposition suchen … · ابحث عن حرف',
  praepTitel: 'Präpositionen und Kasus',
  praepAr: 'الحروف والحالة',
  praepSvg: 'praep-gen',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى حروف الزمن. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'innerhalb und binnen', ar: 'innerhalb و binnen = خلال', svg: 'praep-gen',
      text: 'innerhalb + G = خلال (قبل نهاية مدّة). بدون أداة: innerhalb von + D. binnen رسمية جدًّا، مع Dativ أو Genitiv.',
      bsp: [['Bitte zahlen Sie **innerhalb einer** Woche.', 'من فضلك ادفع خلال أسبوع.'],
            ['Die Antwort kam **innerhalb von** zwei Tagen.', 'جاء الردّ خلال يومين.'],
            ['Der Antrag ist **binnen** drei Monaten zu stellen.', 'يجب تقديم الطلب في غضون ثلاثة أشهر.']] },
    { titel: 'außerhalb', ar: 'außerhalb = خارج (وقت)', svg: '',
      text: 'außerhalb + G = خارج وقت معيّن.',
      bsp: [['**Außerhalb der** Öffnungszeiten erreichen Sie uns per E-Mail.', 'خارج أوقات العمل يمكنك التواصل معنا بالبريد الإلكتروني.'],
            ['**Außerhalb der** Saison ist das Hotel billiger.', 'خارج الموسم يكون الفندق أرخص.']] },
    { titel: 'anlässlich und zeit', ar: 'anlässlich و zeit', svg: '',
      text: 'anlässlich + G = بمناسبة. zeit + G = طوال (في تعبير ثابت: zeit seines Lebens).',
      bsp: [['**Anlässlich des** Jubiläums gibt es eine große Feier.', 'بمناسبة الذكرى السنوية يوجد احتفال كبير.'],
            ['Er hat **zeit seines** Lebens hart gearbeitet.', 'عمل بجدّ طوال حياته.']] },
    { titel: 'bei, zwischen, nach', ar: 'bei و zwischen و nach', svg: '',
      text: 'bei + D = عند / أثناء (مع حدث). zwischen + D = بين وقتين. nach + D = بعد.',
      bsp: [['**Beim** Essen spricht man nicht mit vollem Mund.', 'أثناء الأكل لا نتكلّم والفم ممتلئ.'],
            ['Ich rufe dich **zwischen** 12 und 13 Uhr an.', 'أتّصل بك بين الثانية عشرة والواحدة.'],
            ['**Bei** Regen fällt das Fest aus.', 'عند المطر يُلغى الحفل.']] },
    { titel: 'von … bis, von … an, um … herum', ar: 'von … bis و von … an و um … herum', svg: 'temp-strahl',
      text: 'von … bis = من … إلى. von … an = من … فصاعدًا. um … herum + A = حوالي (تاريخ أو وقت).',
      bsp: [['Das Geschäft ist **von** Montag **bis** Samstag geöffnet.', 'المحلّ مفتوح من الاثنين إلى السبت.'],
            ['**Vom** ersten Tag **an** hat es mir gefallen.', 'من أوّل يوم أعجبني.'],
            ['**Um** Weihnachten **herum** sind die Flüge teuer.', 'حول عيد الميلاد تكون الرحلات غالية.']] },
    { titel: 'Adverbien auf -lang', ar: 'ظروف تنتهي بـ -lang', svg: '',
      text: 'مع -lang نصف مدّة طويلة: stundenlang، tagelang، wochenlang، monatelang، jahrelang.',
      bsp: [['Wir haben **stundenlang** gewartet.', 'انتظرنا ساعات طويلة.'],
            ['Er hat **jahrelang** in Dubai gearbeitet.', 'عمل سنوات طويلة في دبي.']] }
  ],

  tabellen: [
    { titel: 'Kasus der temporalen Präpositionen', ar: 'حالة حروف الزمن',
      kopf: ['Kasus', 'Präpositionen'],
      zeilen: [['Genitiv', 'während, innerhalb, außerhalb, anlässlich, zeit, binnen (auch D)'], ['Dativ', 'an, in, vor, nach, seit, ab, bei, zwischen, zu, von … an, von … bis'], ['Akkusativ', 'für, über, gegen, um, um … herum, bis (ohne Artikel)']] },
    { titel: 'Formell und alltäglich', ar: 'رسمي ويومي',
      kopf: ['formell', 'alltäglich'],
      zeilen: [['binnen einer Woche', 'innerhalb einer Woche / in einer Woche'], ['anlässlich des Geburtstags', 'zum Geburtstag'], ['außerhalb der Öffnungszeiten', 'wenn geschlossen ist'], ['während des Essens', 'beim Essen']] }
  ],

  // [Präposition, Arabisch, Kasus, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['bei', 'عند / أثناء', '+ D', '**Beim** Kochen höre ich gern Musik.', 'أثناء الطبخ أحبّ أن أسمع الموسيقى.'],
      ['zwischen', 'بين', '+ D', '**Zwischen** den Kursen haben wir eine Pause.', 'بين الدروس عندنا استراحة.'],
      ['von … bis', 'من … إلى', '+ D', 'Ich arbeite **von** 8 **bis** 16 Uhr.', 'أعمل من الثامنة إلى الرابعة.'],
      ['stundenlang', 'ساعات طويلة', 'Adverb', 'Sie hat **stundenlang** telefoniert.', 'تكلّمت في الهاتف ساعات طويلة.'],
      ['tagelang', 'أيّامًا طويلة', 'Adverb', 'Es hat **tagelang** geregnet.', 'أمطرت أيّامًا طويلة.'],
      ['innerhalb', 'خلال', '+ G', 'Ich antworte **innerhalb einer** Stunde.', 'أردّ خلال ساعة.']
    ],
    b2: [
      ['außerhalb', 'خارج (وقت)', '+ G', '**Außerhalb der** Sprechzeiten ist die Praxis geschlossen.', 'خارج أوقات الاستقبال تكون العيادة مغلقة.'],
      ['binnen', 'في غضون', '+ D / G', 'Die Ware wird **binnen** 24 Stunden geliefert.', 'تُسلَّم البضاعة في غضون 24 ساعة.'],
      ['anlässlich', 'بمناسبة', '+ G', '**Anlässlich seines** Geburtstags gab es eine Party.', 'بمناسبة عيد ميلاده كانت هناك حفلة.'],
      ['zeit', 'طوال', '+ G', 'Sie hat **zeit ihres** Lebens in Kairo gewohnt.', 'سكنت طوال حياتها في القاهرة.'],
      ['von … an', 'من … فصاعدًا', '+ D', '**Von** morgen **an** gelten neue Regeln.', 'من الغد فصاعدًا تسري قواعد جديدة.'],
      ['um … herum', 'حوالي', '+ A', '**Um** den 20. Mai **herum** beginnt die Prüfung.', 'حوالي العشرين من مايو يبدأ الامتحان.'],
      ['monatelang', 'شهورًا طويلة', 'Adverb', 'Wir haben **monatelang** eine Wohnung gesucht.', 'بحثنا عن شقّة شهورًا طويلة.'],
      ['jahrelang', 'سنوات طويلة', 'Adverb', 'Er hat **jahrelang** gespart.', 'ادّخر سنوات طويلة.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['innerhalb + G', 'خلال', 'innerhalb eines Monats', 'خلال شهر', '⏳', 'ohne Artikel: innerhalb von'],
    ['außerhalb + G', 'خارج', 'außerhalb der Arbeitszeit', 'خارج وقت العمل', '🌙', 'nicht in dieser Zeit'],
    ['binnen + D/G', 'في غضون', 'binnen einer Woche', 'في غضون أسبوع', '📜', 'sehr formell'],
    ['anlässlich + G', 'بمناسبة', 'anlässlich des Festes', 'بمناسبة العيد', '🎊', 'formell'],
    ['bei + D', 'عند / أثناء', 'beim Frühstück', 'أثناء الفطور', '☕', 'gleichzeitig mit'],
    ['zwischen + D', 'بين', 'zwischen den Feiertagen', 'بين أيّام العطل', '↔️', 'zwei Zeitpunkte'],
    ['von … an + D', 'من … فصاعدًا', 'von Anfang an', 'من البداية', '▶️', 'Beginn'],
    ['um … herum + A', 'حوالي', 'um Ostern herum', 'حول عيد الفصح', '🔄', 'ungefähr'],
    ['-lang', 'لمدّة طويلة', 'wochenlang', 'أسابيع طويلة', '🐌', 'Adverb']
  ],
  praepHinweis: 'حروف اللغة الرسمية (innerhalb، außerhalb، anlässlich، zeit) مع Genitiv. bei و zwischen و von … an مع Dativ.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Präposition passt?', ar: 'أيّ حرف يناسب؟', niveau: 'B2', items: [
      { s: 'Bitte bezahlen Sie die Rechnung ___ von 14 Tagen.', o: ['innerhalb', 'außerhalb', 'anlässlich'], a: 0, w: 'Frist ← innerhalb.' },
      { s: '___ der Öffnungszeiten können Sie eine Nachricht hinterlassen.', o: ['Außerhalb', 'Innerhalb', 'Anlässlich'], a: 0, w: 'wenn geschlossen ← außerhalb.' },
      { s: '___ des 50. Geburtstags gab es ein großes Fest.', o: ['Anlässlich', 'Außerhalb', 'Binnen'], a: 0, w: 'Grund für die Feier ← anlässlich.' },
      { s: '___ Autofahren darf man nicht telefonieren.', o: ['Beim', 'Zwischen', 'Seit'], a: 0, w: 'gleichzeitig ← bei.' },
      { s: 'Die Praxis ist ___ Weihnachten und Neujahr geschlossen.', o: ['zwischen', 'bei', 'innerhalb'], a: 0, w: 'zwei Zeitpunkte ← zwischen.' },
      { s: 'Wir haben ___ auf den Arzt gewartet. (sehr lange, Stunden)', o: ['stundenlang', 'stündlich', 'stundenweise'], a: 0, w: 'lange Dauer ← stundenlang.' },
      { s: '___ Anfang an war mir klar, dass das schwierig wird.', o: ['Von', 'Ab', 'Seit'], a: 0, w: 'von … an.' },
      { s: '___ den 10. Juni herum bekommen wir die Ergebnisse.', o: ['Um', 'Gegen', 'Bei'], a: 0, w: 'um … herum.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze den Artikel', ar: 'أكمل الأداة', niveau: 'B2', items: [
      { s: 'innerhalb ___ Monats (ein)', a: ['eines'], w: 'Genitiv.' },
      { s: 'außerhalb ___ Saison (die)', a: ['der'], w: 'Genitiv.' },
      { s: 'anlässlich ___ Hochzeit (die)', a: ['der'], w: 'Genitiv.' },
      { s: 'bei ___ Arbeit (die)', a: ['der'], w: 'Dativ.' },
      { s: 'zwischen ___ Terminen (die, Plural)', a: ['den'], w: 'Dativ Plural.' },
      { s: 'um ___ 1. Mai herum (der)', a: ['den'], w: 'Akkusativ.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'Formell ausdrücken', ar: 'عبّر بشكل رسمي', niveau: 'B2', items: [
      { s: 'zum Jubiläum = ___ des Jubiläums', o: ['anlässlich', 'außerhalb', 'innerhalb'], a: 0, w: 'anlässlich.' },
      { s: 'in einer Woche (Frist) = ___ einer Woche', o: ['binnen', 'außerhalb', 'anlässlich'], a: 0, w: 'binnen.' },
      { s: 'beim Essen = ___ des Essens', o: ['während', 'anlässlich', 'außerhalb'], a: 0, w: 'während.' },
      { s: 'sein ganzes Leben lang = ___ seines Lebens', o: ['zeit', 'binnen', 'innerhalb'], a: 0, w: 'zeit seines Lebens.' },
      { s: 'nicht in der Arbeitszeit = ___ der Arbeitszeit', o: ['außerhalb', 'innerhalb', 'anlässlich'], a: 0, w: 'außerhalb.' }
    ] },
    { id: 'u4', typ: 'luecke', titel: 'Bilde Adverbien auf -lang', ar: 'كوّن ظرفًا بـ -lang', niveau: 'B2', items: [
      { s: 'Es hat viele Tage geregnet. → Es hat ___ geregnet.', a: ['tagelang'], w: 'tagelang.' },
      { s: 'Er hat viele Jahre in Kuwait gearbeitet. → Er hat ___ in Kuwait gearbeitet.', a: ['jahrelang'], w: 'jahrelang.' },
      { s: 'Wir haben viele Stunden gewartet. → Wir haben ___ gewartet.', a: ['stundenlang'], w: 'stundenlang.' },
      { s: 'Sie war viele Wochen krank. → Sie war ___ krank.', a: ['wochenlang'], w: 'wochenlang.' },
      { s: 'Wir haben viele Monate gesucht. → Wir haben ___ gesucht.', a: ['monatelang'], w: 'monatelang.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Bitte antworten Sie innerhalb eine Woche auf diese E-Mail.', f: 4, k: 'einer', w: 'innerhalb + G.' },
      { s: 'Anlässlich dem Jubiläum lädt die Firma alle Mitarbeiter ein.', f: 1, k: 'des', w: 'anlässlich + G.' },
      { s: 'Außerhalb die Sprechzeiten ist die Praxis geschlossen.', f: 1, k: 'der', w: 'außerhalb + G.' },
      { s: 'Zwischen die Kurse haben wir zwanzig Minuten Pause.', f: 1, k: 'den Kursen', w: 'zwischen + D (Zeit).' },
      { s: 'Wir haben stundelang im Stau gestanden.', f: 2, k: 'stundenlang', w: 'stunden + lang.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Eine Nachricht vom Amt', ar: 'رسالة من المصلحة', niveau: 'B2', stimme: 'm',
      saetze: [
        'Sehr geehrte Frau Hassan, Ihr Antrag ist bei uns eingegangen.',
        'Bitte schicken Sie uns **innerhalb von** zwei Wochen eine Kopie Ihres Passes.',
        '**Außerhalb der** Sprechzeiten erreichen Sie uns per E-Mail.',
        'Die Sprechzeiten sind **von** Montag **bis** Donnerstag **zwischen** neun und zwölf Uhr.',
        'Eine Entscheidung bekommen Sie voraussichtlich **gegen** Ende März.'
      ],
      fragen: [
        { s: 'Was soll Frau Hassan schicken?', o: ['eine Kopie ihres Passes', 'ein Foto', 'ihren Arbeitsvertrag'], a: 0, w: 'eine Kopie Ihres Passes.' },
        { s: 'Bis wann soll sie die Kopie schicken?', o: ['innerhalb von zwei Wochen', 'bis Ende März', 'sofort'], a: 0, w: 'innerhalb von zwei Wochen.' },
        { s: 'Wie erreicht man das Amt außerhalb der Sprechzeiten?', o: ['per E-Mail', 'per Telefon', 'gar nicht'], a: 0, w: 'per E-Mail.' },
        { s: 'Wann kommt die Entscheidung ungefähr?', o: ['gegen Ende März', 'in zwei Wochen', 'am Montag'], a: 0, w: 'gegen Ende März.' }
      ] },
    { id: 'h2', titel: 'Ein Firmenjubiläum', ar: 'ذكرى تأسيس شركة', niveau: 'B2', stimme: 'w',
      saetze: [
        '**Anlässlich des** dreißigsten Jubiläums unserer Firma machen wir ein großes Fest.',
        'Unser Gründer hat **zeit seines** Lebens für diese Firma gearbeitet.',
        '**Jahrelang** war die Firma klein, aber **seit** zehn Jahren wächst sie schnell.',
        '**Beim** Fest gibt es Musik, Essen und eine kleine Ausstellung.',
        'Das Fest findet **zwischen** 15 und 22 Uhr statt.'
      ],
      fragen: [
        { s: 'Warum gibt es ein Fest?', o: ['wegen des 30. Jubiläums', 'wegen eines Geburtstags', 'wegen einer Hochzeit'], a: 0, w: 'Anlässlich des Jubiläums.' },
        { s: 'Wie lange hat der Gründer für die Firma gearbeitet?', o: ['sein ganzes Leben', 'zehn Jahre', 'drei Jahre'], a: 0, w: 'zeit seines Lebens.' },
        { s: 'Seit wann wächst die Firma schnell?', o: ['seit zehn Jahren', 'seit dreißig Jahren', 'seit einem Jahr'], a: 0, w: 'seit zehn Jahren.' },
        { s: 'Wann findet das Fest statt?', o: ['zwischen 15 und 22 Uhr', 'am Vormittag', 'den ganzen Tag'], a: 0, w: 'zwischen 15 und 22 Uhr.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Bitte zahlen Sie ___ einer Woche.', o: ['innerhalb', 'außerhalb', 'anlässlich'], a: 0, w: 'Frist.' },
    { typ: 'mc', s: 'Innerhalb ___ Monats muss die Arbeit fertig sein.', o: ['eines', 'einem', 'einen'], a: 0, w: 'Genitiv.' },
    { typ: 'mc', s: 'Die Antwort kam innerhalb ___ drei Tagen.', o: ['von', 'des', 'der'], a: 0, w: 'ohne Artikel ← von.' },
    { typ: 'mc', s: '___ der Saison sind die Hotels billig.', o: ['Außerhalb', 'Anlässlich', 'Binnen'], a: 0, w: 'außerhalb.' },
    { typ: 'mc', s: '___ des Festes gibt es ein Feuerwerk.', o: ['Anlässlich', 'Zwischen', 'Bei dem'], a: 0, w: 'anlässlich + G.' },
    { typ: 'mc', s: '___ Essen sieht er fern.', o: ['Beim', 'Bei', 'Zwischen'], a: 0, w: 'bei + dem ← beim.' },
    { typ: 'mc', s: '___ 13 und 14 Uhr ist Mittagspause.', o: ['Zwischen', 'Von', 'Um'], a: 0, w: 'zwischen.' },
    { typ: 'mc', s: 'Von Anfang ___ war alles gut organisiert.', o: ['an', 'ab', 'bis'], a: 0, w: 'von … an.' },
    { typ: 'mc', s: 'Es hat ___ geschneit. (viele Tage)', o: ['tagelang', 'täglich', 'tagsüber'], a: 0, w: 'tagelang.' },
    { typ: 'mc', s: 'Er hat zeit ___ Lebens in Assuan gewohnt.', o: ['seines', 'seinem', 'sein'], a: 0, w: 'zeit + G.' },
    { typ: 'mc', s: 'Die Lieferung erfolgt ___ 48 Stunden.', o: ['binnen', 'anlässlich', 'außerhalb'], a: 0, w: 'binnen (formell).' },
    { typ: 'mc', s: 'Um Ostern ___ ist es oft schon warm.', o: ['herum', 'an', 'bis'], a: 0, w: 'um … herum.' },
    { typ: 'luecke', s: 'außerhalb ___ Arbeitszeit (die)', a: ['der'], w: 'Genitiv.' },
    { typ: 'luecke', s: 'anlässlich ___ Geburtstags (sein)', a: ['seines'], w: 'Genitiv.' },
    { typ: 'luecke', s: 'zwischen ___ Feiertagen (die, Plural)', a: ['den'], w: 'Dativ Plural.' },
    { typ: 'luecke', s: '___ Kochen höre ich Radio. (bei + dem)', a: ['Beim', 'beim'], w: 'beim.' },
    { typ: 'luecke', s: 'Wir haben ___ gewartet. (viele Stunden)', a: ['stundenlang'], w: 'stundenlang.' },
    { typ: 'luecke', s: 'Innerhalb ___ zwei Tagen kam die Antwort.', a: ['von'], w: 'innerhalb von.' },
    { typ: 'luecke', s: 'Vom ersten Tag ___ habe ich mich hier wohlgefühlt.', a: ['an'], w: 'von … an.' },
    { typ: 'luecke', s: 'Er hat ___ in Deutschland gelebt. (viele Jahre)', a: ['jahrelang'], w: 'jahrelang.' }
  ]
};
