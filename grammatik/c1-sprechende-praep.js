/* Grammatiktrainer – Modul „Sprechende“ Präpositionen (C1)
   Präpositionen, deren Bedeutung man am Nomen/Verb erkennt (meist + Genitiv): anlässlich, angesichts, aufgrund, anhand, anstelle, infolge, zugunsten, zwecks,
   mangels, mittels, seitens, kraft, dank, laut, zuzüglich, abzüglich, einschließlich, ungeachtet; Genitiv vs. von + Dativ im Plural ohne Artikel */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['c1-sprechende-praep'] = {
  id: 'c1-sprechende-praep', titel: '„Sprechende“ Präpositionen', ar: 'حروف جرّ «ناطقة» بمعناها', niveau: 'C1',
  intro: 'في اللغة الرسمية توجد حروف جرّ كثيرة تشكّلت من أسماء أو أفعال، ولذلك «تنطق» بمعناها: anlässlich (من Anlass = مناسبة)، angesichts (من Anblick = بالنظر إلى)، mangels (من Mangel = نقص)، zwecks (من Zweck = غرض). أغلبها يأخذ Genitiv. إذا عرفت الاسم الأصلي فهمت حرف الجرّ. هذه الكلمات كثيرة جدًّا في الصحف والرسائل الرسمية.',
  tabVerben: ['🗝️', 'حروف الجرّ'],
  tabPraep: ['🧬', 'الأصل'],
  verbenTitel: 'Sprechende Präpositionen',
  verbenAr: 'حروف الجرّ الناطقة',
  verbenText: 'العمود الثالث: الأصل والحالة.',
  verbenSuche: 'Präposition suchen … · ابحث عن حرف جرّ',
  praepTitel: 'Woher kommt die Präposition?',
  praepAr: 'من أين جاء حرف الجرّ؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى حروف الجرّ الرسمية ومعناها. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Grund und Folge', ar: 'السبب والنتيجة', svg: '',
      text: 'aufgrund (بسبب، من Grund)، infolge (نتيجة لـ، من Folge)، angesichts (بالنظر إلى، أمام)، dank (بفضل، من Dank، إيجابي): كلّها + Genitiv. dank يأتي أحيانًا مع Dativ.',
      bsp: [['**Aufgrund** des Streiks fallen viele Züge aus.', 'بسبب الإضراب تُلغى قطارات كثيرة.'],
            ['**Infolge** des Unfalls war die Straße gesperrt.', 'نتيجة للحادث كان الطريق مغلقًا.'],
            ['**Dank** seiner Hilfe habe ich es geschafft.', 'بفضل مساعدته نجحت.']] },
    { titel: 'Anlass und Zweck', ar: 'المناسبة والغرض', svg: '',
      text: 'anlässlich (بمناسبة، من Anlass)، zwecks (بغرض، من Zweck، غالبًا بدون أداة)، zugunsten (لصالح، من Gunst). كلّها + Genitiv.',
      bsp: [['**Anlässlich** seines Geburtstags gab es ein Fest.', 'بمناسبة عيد ميلاده أُقيم حفل.'],
            ['Sie kam **zwecks** Anmeldung ins Büro.', 'جاءت إلى المكتب بغرض التسجيل.'],
            ['Das Konzert findet **zugunsten** der Opfer statt.', 'تُقام الحفلة لصالح الضحايا.']] },
    { titel: 'Mittel, Mangel, Ersatz', ar: 'الوسيلة والنقص والبديل', svg: '',
      text: 'mittels (بواسطة، من Mittel)، anhand (اعتمادًا على، من Hand)، mangels (لعدم وجود، من Mangel)، anstelle / statt (بدلًا من، من Stelle). كلّها + Genitiv.',
      bsp: [['Die Tür wird **mittels** einer Karte geöffnet.', 'الباب يُفتح بواسطة بطاقة.'],
            ['**Anhand** der Fotos wurde der Täter erkannt.', 'بناءً على الصور تمّ التعرّف على الجاني.'],
            ['**Mangels** Beweisen wurde er freigesprochen.', 'لعدم وجود أدلّة تمّت تبرئته.']] },
    { titel: 'Seite, Kraft, Rechnung', ar: 'الجهة والقوّة والحساب', svg: '',
      text: 'seitens (من جانب، من Seite)، kraft (بحكم / بموجب، من Kraft)، zuzüglich (بالإضافة إلى، في الأسعار)، abzüglich (بعد خصم)، einschließlich (شاملًا)، ausschließlich (باستثناء / فقط).',
      bsp: [['**Seitens** der Firma gibt es keine Einwände.', 'لا اعتراض من جانب الشركة.'],
            ['Der Preis beträgt 100 Euro **zuzüglich** Mehrwertsteuer.', 'السعر 100 يورو بالإضافة إلى ضريبة القيمة المضافة.'],
            ['Die Miete **einschließlich** Nebenkosten beträgt 800 Euro.', 'الإيجار شاملًا التكاليف الإضافية 800 يورو.']] },
    { titel: 'Genitiv oder von + Dativ?', ar: 'Genitiv أم von + Dativ؟', svg: '',
      text: 'إذا كان الاسم في الجمع بدون أداة ولا صفة، لا يظهر Genitiv، فنستخدم Dativ أو von: mangels Beweisen (Dativ)، aufgrund von Problemen. مع المفرد أو مع أداة يبقى Genitiv: aufgrund des Problems.',
      bsp: [['**Aufgrund von** Bauarbeiten ist die Straße gesperrt.', 'بسبب أعمال بناء الطريق مغلق.'],
            ['**Aufgrund** der Bauarbeiten ist die Straße gesperrt.', 'بسبب أعمال البناء الطريق مغلق.']] }
  ],

  tabellen: [
    { titel: 'Präposition und Herkunft', ar: 'حرف الجرّ وأصله',
      kopf: ['Präposition', 'Herkunft', 'Bedeutung'],
      zeilen: [['anlässlich', 'der Anlass', 'بمناسبة'], ['angesichts', 'das Angesicht', 'بالنظر إلى'], ['aufgrund', 'der Grund', 'بسبب'], ['infolge', 'die Folge', 'نتيجة لـ'], ['mangels', 'der Mangel', 'لعدم وجود'], ['mittels', 'das Mittel', 'بواسطة'], ['zwecks', 'der Zweck', 'بغرض'], ['seitens', 'die Seite', 'من جانب'], ['anstelle', 'die Stelle', 'بدلًا من'], ['zugunsten', 'die Gunst', 'لصالح']] },
    { titel: 'Umformung: Präposition ↔ Nebensatz', ar: 'التحويل: حرف جرّ ↔ جملة فرعية',
      kopf: ['Präposition', 'Nebensatz'],
      zeilen: [['aufgrund des Regens', 'weil es regnet'], ['infolge des Unfalls', 'weil ein Unfall passiert ist'], ['angesichts der hohen Preise', 'da die Preise so hoch sind'], ['anlässlich des Jubiläums', 'weil das Jubiläum gefeiert wird'], ['zwecks Prüfung', 'damit … geprüft wird'], ['mangels Geld', 'weil man kein Geld hat'], ['mittels eines Schlüssels', 'indem man einen Schlüssel benutzt']] }
  ],

  // [Präposition, Arabisch, Herkunft / Kasus, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['wegen', 'بسبب', 'G (D umgangssprachlich)', '**Wegen** des Regens bleiben wir zu Hause.', 'بسبب المطر نبقى في البيت.'],
      ['trotz', 'رغم', 'G', '**Trotz** der Kälte gehen wir spazieren.', 'رغم البرد نتمشّى.'],
      ['statt', 'بدلًا من', 'G', '**Statt** eines Autos kauft er ein Fahrrad.', 'بدلًا من سيارة يشتري درّاجة.'],
      ['während', 'أثناء', 'G', '**Während** des Films hat er geschlafen.', 'أثناء الفيلم نام.'],
      ['mit', 'بـ / مع', 'D', 'Ich fahre **mit** dem Bus.', 'أسافر بالأتوبيس.'],
      ['für', 'لـ / من أجل', 'A', 'Das Geschenk ist **für** meine Mutter.', 'الهديّة لأمّي.']
    ],
    b2: [
      ['aufgrund', 'بسبب', 'der Grund · G', '**Aufgrund** der hohen Kosten wurde das Projekt gestoppt.', 'بسبب التكاليف العالية أُوقف المشروع.'],
      ['infolge', 'نتيجة لـ', 'die Folge · G', '**Infolge** des Sturms fiel der Strom aus.', 'نتيجة للعاصفة انقطعت الكهرباء.'],
      ['angesichts', 'بالنظر إلى', 'das Angesicht · G', '**Angesichts** der Lage bleibt die Schule geschlossen.', 'بالنظر إلى الوضع تبقى المدرسة مغلقة.'],
      ['anlässlich', 'بمناسبة', 'der Anlass · G', '**Anlässlich** des Jubiläums gibt es Rabatte.', 'بمناسبة الذكرى السنوية هناك تخفيضات.'],
      ['mangels', 'لعدم وجود', 'der Mangel · G', '**Mangels** Interesses fiel der Kurs aus.', 'لعدم وجود اهتمام أُلغيت الدورة.'],
      ['mittels', 'بواسطة', 'das Mittel · G', 'Man misst die Temperatur **mittels** eines Sensors.', 'تُقاس الحرارة بواسطة مستشعر.'],
      ['zwecks', 'بغرض', 'der Zweck · G', 'Er kommt **zwecks** Besprechung vorbei.', 'سيمرّ بغرض الاجتماع.'],
      ['seitens', 'من جانب', 'die Seite · G', '**Seitens** der Eltern gab es Kritik.', 'كان هناك انتقاد من جانب أولياء الأمور.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Bereich]
  praep: [
    ['aufgrund / infolge', 'بسبب / نتيجة لـ', 'infolge des Regens', 'نتيجة للمطر', '⚡', 'Grund / Folge'],
    ['anlässlich', 'بمناسبة', 'anlässlich der Hochzeit', 'بمناسبة الزفاف', '🎉', 'Anlass'],
    ['zwecks', 'بغرض', 'zwecks Reparatur', 'بغرض الإصلاح', '🎯', 'Zweck'],
    ['mittels / anhand', 'بواسطة / بناءً على', 'anhand eines Beispiels', 'بناءً على مثال', '🛠️', 'Mittel'],
    ['mangels', 'لعدم وجود', 'mangels Zeit', 'لعدم وجود وقت', '🕳️', 'Fehlen'],
    ['zuzüglich / abzüglich', 'بالإضافة / بعد الخصم', 'zuzüglich Versand', 'بالإضافة إلى الشحن', '💶', 'Geld']
  ],
  praepHinweis: 'في الكلام اليومي نستخدم غالبًا جملة فرعية بدلًا منها: بدل «Aufgrund des Regens …» نقول «Weil es regnet, …». لكن في الكتابة الرسمية (رسالة، تقرير) تُظهر هذه الحروف مستوى C1.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Präposition passt?', ar: 'أيّ حرف جرّ مناسب؟', niveau: 'C1', items: [
      { s: '___ des 50. Geburtstags gab es eine große Feier.', o: ['Anlässlich', 'Mangels', 'Mittels'], a: 0, w: 'Anlass.' },
      { s: '___ Beweisen wurde der Angeklagte freigesprochen.', o: ['Mangels', 'Dank', 'Zwecks'], a: 0, w: 'Fehlen von Beweisen.' },
      { s: 'Die Tür öffnet sich ___ eines Codes.', o: ['mittels', 'zugunsten', 'anlässlich'], a: 0, w: 'Mittel.' },
      { s: '___ der hohen Inflation steigen die Löhne.', o: ['Angesichts', 'Zwecks', 'Seitens'], a: 0, w: 'Angesichts = wegen der Lage.' },
      { s: 'Das Konzert findet ___ eines Kinderkrankenhauses statt.', o: ['zugunsten', 'mangels', 'infolge'], a: 0, w: 'für / zum Vorteil.' },
      { s: 'Der Preis beträgt 50 Euro ___ Versandkosten.', o: ['zuzüglich', 'angesichts', 'seitens'], a: 0, w: 'plus.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Genitiv oder von + Dativ?', ar: 'Genitiv أم von + Dativ؟', niveau: 'C1', items: [
      { s: 'Aufgrund ___ ist die Straße gesperrt.', o: ['von Bauarbeiten', 'Bauarbeiten', 'der Bauarbeiten von'], a: 0, w: 'Plural ohne Artikel: von + Dativ.' },
      { s: 'Aufgrund ___ ist die Straße gesperrt.', o: ['der Bauarbeiten', 'den Bauarbeiten', 'die Bauarbeiten'], a: 0, w: 'mit Artikel: Genitiv.' },
      { s: 'Infolge ___ fiel der Strom aus.', o: ['des Gewitters', 'dem Gewitter', 'das Gewitter'], a: 0, w: 'Genitiv.' },
      { s: 'Anhand ___ erklärte sie die Regel.', o: ['einiger Beispiele', 'einigen Beispielen von', 'einige Beispiele'], a: 0, w: 'Genitiv Plural mit Artikelwort.' },
      { s: 'Seitens ___ gibt es keine Probleme.', o: ['der Behörden', 'die Behörden', 'den Behörden'], a: 0, w: 'Genitiv Plural.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze die Präposition', ar: 'أكمل حرف الجرّ', niveau: 'C1', items: [
      { s: '___ des Streiks kamen viele zu spät. (Grund)', a: ['Aufgrund', 'Wegen', 'Infolge'], w: 'Aufgrund.' },
      { s: 'Er ging ___ Anmeldung zum Amt. (Zweck)', a: ['zwecks'], w: 'zwecks.' },
      { s: '___ deiner Hilfe habe ich bestanden. (positiver Grund)', a: ['Dank'], w: 'Dank.' },
      { s: 'Die Miete beträgt 700 Euro ___ Nebenkosten. (inklusive)', a: ['einschließlich'], w: 'einschließlich.' },
      { s: '___ der Firma wurde der Vertrag gekündigt. (von der Seite)', a: ['Seitens'], w: 'Seitens.' },
      { s: '___ des Chefs leitete sie die Sitzung. (an seiner Stelle)', a: ['Anstelle', 'Statt'], w: 'Anstelle.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'C1', items: [
      { w: ['Aufgrund', 'des', 'Nebels', 'landete', 'das', 'Flugzeug', 'später'], p: '.', alt: [], ar: 'بسبب الضباب هبطت الطائرة متأخّرة.', g: 'aufgrund + Genitiv.' },
      { w: ['Anlässlich', 'des', 'Festes', 'schmückten', 'wir', 'die', 'Straße'], p: '.', alt: [], ar: 'بمناسبة العيد زيّنّا الشارع.', g: 'anlässlich.' },
      { w: ['Mangels', 'Zeit', 'konnte', 'ich', 'nicht', 'kommen'], p: '.', alt: [], ar: 'لعدم وجود وقت لم أستطع الحضور.', g: 'mangels ohne Artikel.' },
      { w: ['Dank', 'seiner', 'Hilfe', 'haben', 'wir', 'es', 'geschafft'], p: '.', alt: [], ar: 'بفضل مساعدته نجحنا.', g: 'dank + Genitiv.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'أين الخطأ؟', niveau: 'C1', items: [
      { s: 'Aufgrund die Krankheit fehlte er.', f: 1, k: 'der', w: 'aufgrund + Genitiv: der Krankheit.' },
      { s: 'Zwecks des Regens blieb er zu Hause.', f: 0, k: 'Wegen', w: 'Grund, nicht Zweck: Wegen / Aufgrund des Regens.' },
      { s: 'Infolge den Unfalls war die Straße gesperrt.', f: 1, k: 'des', w: 'infolge + Genitiv: des Unfalls.' },
      { s: 'Dank seines Fehlers haben wir verloren.', f: 0, k: 'Wegen', w: 'dank nur bei positiven Gründen.' },
      { s: 'Anlässlich die Eröffnung gab es Musik.', f: 1, k: 'der', w: 'anlässlich + Genitiv: der Eröffnung.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Durchsage am Bahnhof', ar: 'إعلان في المحطّة', niveau: 'C1', stimme: 'm',
      saetze: [
        'Sehr geehrte Fahrgäste, aufgrund eines Polizeieinsatzes verzögert sich die Abfahrt des ICE nach Hamburg.',
        'Infolge der Verspätung erreichen Sie Ihre Anschlusszüge möglicherweise nicht.',
        'Zwecks Auskunft wenden Sie sich bitte an unser Personal am Gleis.',
        'Anstelle des Speisewagens steht heute nur ein Bistro zur Verfügung.',
        'Dank Ihrer Geduld können wir die Situation schnell lösen.'
      ],
      fragen: [
        { s: 'Warum verspätet sich der Zug?', o: ['wegen eines Polizeieinsatzes', 'wegen eines Sturms', 'wegen eines Streiks'], a: 0, w: 'aufgrund.' },
        { s: 'Was kann passieren?', o: ['Man erreicht die Anschlusszüge nicht.', 'Der Zug fällt aus.', 'Der Zug fährt früher.'], a: 0, w: 'infolge.' },
        { s: 'Wo bekommt man Auskunft?', o: ['beim Personal am Gleis', 'im Internet', 'im Bistro'], a: 0, w: 'zwecks Auskunft.' },
        { s: 'Was gibt es heute statt des Speisewagens?', o: ['ein Bistro', 'nichts', 'ein Restaurant'], a: 0, w: 'anstelle.' }
      ] },
    { id: 'h2', titel: 'Eine Spendenaktion', ar: 'حملة تبرّعات', niveau: 'C1', stimme: 'w',
      saetze: [
        'Anlässlich ihres zehnjährigen Bestehens veranstaltet die Sprachschule ein Sommerfest.',
        'Der Erlös geht zugunsten einer Schule in Oberägypten.',
        'Angesichts der vielen Anmeldungen wurde das Fest in den Stadtpark verlegt.',
        'Die Eintrittskarten kosten zehn Euro einschließlich eines Getränks.',
        'Mangels freiwilliger Helfer sucht die Schule noch Unterstützung beim Aufbau.'
      ],
      fragen: [
        { s: 'Warum gibt es das Fest?', o: ['Die Schule besteht seit zehn Jahren.', 'Es ist Ferienbeginn.', 'Ein Lehrer geht in Rente.'], a: 0, w: 'anlässlich.' },
        { s: 'Wer bekommt das Geld?', o: ['eine Schule in Oberägypten', 'die Sprachschule', 'die Stadt'], a: 0, w: 'zugunsten.' },
        { s: 'Warum findet das Fest im Park statt?', o: ['weil es viele Anmeldungen gibt', 'wegen des Wetters', 'weil die Schule renoviert wird'], a: 0, w: 'angesichts.' },
        { s: 'Was fehlt noch?', o: ['Helfer beim Aufbau', 'Getränke', 'Eintrittskarten'], a: 0, w: 'mangels.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: '___ des Feiertags ist die Bank geschlossen.', o: ['Aufgrund', 'Mittels', 'Zwecks'], a: 0, w: 'Grund.' },
    { typ: 'mc', s: 'Die Firma wurde ___ eines Fehlers bekannt. (Folge)', o: ['infolge', 'anlässlich', 'zugunsten'], a: 0, w: 'infolge.' },
    { typ: 'mc', s: '„mangels“ kommt von:', o: ['der Mangel', 'die Menge', 'das Mal'], a: 0, w: 'Mangel.' },
    { typ: 'mc', s: '„zwecks“ bedeutet:', o: ['mit dem Ziel', 'trotz', 'ohne'], a: 0, w: 'Zweck = Ziel.' },
    { typ: 'mc', s: '___ der vielen Probleme gab er auf.', o: ['Angesichts', 'Zuzüglich', 'Dank'], a: 0, w: 'angesichts.' },
    { typ: 'mc', s: 'Der Preis ___ Rabatt beträgt 80 Euro.', o: ['abzüglich', 'zuzüglich', 'anlässlich'], a: 0, w: 'minus Rabatt.' },
    { typ: 'mc', s: 'Aufgrund ___ Krankheit fehlte sie.', o: ['einer', 'eine', 'einem'], a: 0, w: 'Genitiv.' },
    { typ: 'mc', s: 'Aufgrund ___ ist der Flug ausgefallen. (Probleme, ohne Artikel)', o: ['von Problemen', 'Probleme', 'der Probleme von'], a: 0, w: 'von + Dativ.' },
    { typ: 'mc', s: 'Die Polizei erkannte ihn ___ eines Fotos.', o: ['anhand', 'anlässlich', 'mangels'], a: 0, w: 'anhand.' },
    { typ: 'mc', s: '___ meiner Freunde habe ich eine Wohnung gefunden. (positiv)', o: ['Dank', 'Infolge', 'Mangels'], a: 0, w: 'dank.' },
    { typ: 'mc', s: '___ des Ministeriums gab es keine Stellungnahme.', o: ['Seitens', 'Zwecks', 'Mittels'], a: 0, w: 'von der Seite.' },
    { typ: 'mc', s: 'Die Spende geht ___ krebskranker Kinder.', o: ['zugunsten', 'angesichts', 'infolge'], a: 0, w: 'zugunsten.' },
    { typ: 'luecke', s: '___ des Regens wurde das Konzert abgesagt. (Grund, formell)', a: ['Aufgrund', 'Infolge', 'Wegen'], w: 'Aufgrund.' },
    { typ: 'luecke', s: 'Sie kam ___ Besprechung ins Büro. (Zweck)', a: ['zwecks'], w: 'zwecks.' },
    { typ: 'luecke', s: '___ Interesses wurde der Kurs abgesagt. (Fehlen)', a: ['Mangels'], w: 'Mangels.' },
    { typ: 'luecke', s: 'Das Hotel kostet 90 Euro ___ Frühstück. (inklusive)', a: ['einschließlich', 'inklusive'], w: 'einschließlich.' },
    { typ: 'luecke', s: '___ der Hochzeit kam die ganze Familie. (Anlass)', a: ['Anlässlich'], w: 'Anlässlich.' },
    { typ: 'luecke', s: 'Die Daten werden ___ einer App gesammelt. (Mittel)', a: ['mittels'], w: 'mittels.' },
    { typ: 'luecke', s: 'Aufgrund ___ Staus kamen wir zu spät. (der Stau)', a: ['des'], w: 'des Staus.' },
    { typ: 'luecke', s: '___ der Schwierigkeiten gaben sie nicht auf. (trotz, formell: ungeachtet)', a: ['Ungeachtet', 'Trotz'], w: 'Ungeachtet.' }
  ]
};
