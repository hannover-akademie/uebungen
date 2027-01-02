/* Grammatiktrainer – Modul Trennbare und untrennbare Verben 2 (C1)
   Wechselpräfixe durch-, über-, um-, unter-, wieder-, hinter-, voll-: trennbar (betont, konkret) vs. untrennbar (unbetont, übertragen);
   Partizip II (umgefahren / umfahren), zu-Infinitiv (umzufahren / zu umfahren); Bedeutungspaare */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['c1-trennbar-2'] = {
  id: 'c1-trennbar-2', titel: 'Trennbare und untrennbare Verben 2', ar: 'الأفعال المنفصلة وغير المنفصلة 2', niveau: 'C1',
  intro: 'بعض البادئات قد تكون منفصلة أو غير منفصلة: durch-، über-، um-، unter-، wieder-، hinter-، voll-. المعنى يتغيّر! إذا كانت البادئة منفصلة فهي مُشدَّدة في النطق والمعنى غالبًا حرفي (مكاني): den Baum umfahren = يصدم الشجرة فيوقعها. وإذا كانت غير منفصلة فالنبر على الفعل والمعنى غالبًا مجازي: die Stadt umfahren = يلتفّ حول المدينة.',
  tabVerben: ['🔀', 'الأفعال'],
  tabPraep: ['🎯', 'البادئات'],
  verbenTitel: 'Verbpaare: trennbar – untrennbar',
  verbenAr: 'أزواج أفعال: منفصل – غير منفصل',
  verbenText: 'العمود الثالث: Partizip II.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Die Wechselpräfixe',
  praepAr: 'البادئات المتغيّرة',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه: هل البادئة منفصلة أم لا؟ ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Betonung und Bedeutung', ar: 'النبر والمعنى', svg: '',
      text: 'منفصل: النبر على البادئة (ÜBERsetzen = يعبر بالقارب إلى الضفّة الأخرى). غير منفصل: النبر على جذر الفعل (überSETZen = يترجم). المنفصل غالبًا معنى مكاني حرفي، وغير المنفصل غالبًا معنى مجازي.',
      bsp: [['Der Fährmann **setzt** die Leute ans andere Ufer **über**.', 'المراكبي ينقل الناس إلى الضفّة الأخرى.'],
            ['Sie **übersetzt** den Text ins Arabische.', 'تترجم النص إلى العربية.']] },
    { titel: 'Partizip II', ar: 'التصريف الثالث', svg: '',
      text: 'منفصل: ge بين البادئة والفعل (umgefahren، durchgelesen). غير منفصل: بدون ge (umfahren، durchsucht).',
      bsp: [['Er hat das Verkehrsschild **umgefahren**.', 'صدم إشارة المرور فأوقعها.'],
            ['Wir haben den Stau **umfahren**.', 'تجنّبنا الزحام بطريق آخر.']] },
    { titel: 'Infinitiv mit zu', ar: 'المصدر مع zu', svg: '',
      text: 'منفصل: zu بين البادئة والفعل (umzufahren، wiederzuholen). غير منفصل: zu قبل الفعل (zu umfahren، zu wiederholen).',
      bsp: [['Es ist verboten, die Absperrung **umzufahren**.', 'ممنوع صدم الحاجز.'],
            ['Versuch, das Zentrum **zu umfahren**.', 'حاول أن تلتفّ حول وسط المدينة.']] },
    { titel: 'Wichtige Paare mit über- und unter-', ar: 'أزواج مهمّة مع über- وunter-', svg: '',
      text: 'übersetzen (يترجم) / übersetzen (يعبر). überziehen (يتجاوز رصيد الحساب) / überziehen (يلبس فوق). unterhalten (يسلّي / يتحادث) / unterhalten (يضع تحت). unterstellen (يتّهم ضمنًا) / sich unterstellen (يحتمي تحت سقف).',
      bsp: [['Er hat sein Konto **überzogen**.', 'سحب أكثر من رصيد حسابه.'],
            ['Zieh dir eine Jacke **über**!', 'البس جاكيت فوق ملابسك!'],
            ['Wir **stellen** uns unter der Brücke **unter**.', 'نحتمي تحت الجسر.']] },
    { titel: 'Paare mit durch-, um-, wieder-', ar: 'أزواج مع durch- وum- وwieder-', svg: '',
      text: 'durchbrechen (يكسر إلى نصفين) / durchbrechen (يخترق). umgehen mit (يتعامل مع) / umgehen (يتحايل على). wiederholen (يُحضر مرّة أخرى) / wiederholen (يكرّر). durchschauen (ينظر من خلال) / durchschauen (يكشف نوايا شخص).',
      bsp: [['Sie kann gut mit Kindern **umgehen**.', 'هي تُحسن التعامل مع الأطفال.'],
            ['Er hat das Gesetz **umgangen**.', 'تحايل على القانون.'],
            ['Ich habe seinen Plan **durchschaut**.', 'كشفت خطّته.']] }
  ],

  tabellen: [
    { titel: 'Verbpaare', ar: 'أزواج الأفعال',
      kopf: ['trennbar (konkret)', 'untrennbar (übertragen)', 'Arabisch'],
      zeilen: [['übersetzen (ans Ufer)', 'übersetzen (Text)', 'يعبر / يترجم'], ['umfahren (Baum)', 'umfahren (Stadt)', 'يصدم فيُسقط / يلتفّ حول'], ['umgehen (mit jdm.)', 'umgehen (Gesetz)', 'يتعامل / يتحايل'], ['unterhalten (Schüssel)', 'unterhalten (Gäste)', 'يضع تحت / يسلّي'], ['wiederholen (Buch)', 'wiederholen (Satz)', 'يُحضر مرّة أخرى / يكرّر'], ['durchschauen (Fenster)', 'durchschauen (Person)', 'ينظر من خلال / يكشف'], ['überziehen (Jacke)', 'überziehen (Konto)', 'يلبس فوق / يتجاوز الرصيد'], ['durchbrechen (Stock)', 'durchbrechen (Mauer)', 'يكسر / يخترق']] },
    { titel: 'Formen im Vergleich', ar: 'مقارنة الصيغ',
      kopf: ['Form', 'trennbar', 'untrennbar'],
      zeilen: [['Präsens', 'Er fährt den Baum um.', 'Er umfährt die Stadt.'], ['Präteritum', 'Er fuhr den Baum um.', 'Er umfuhr die Stadt.'], ['Perfekt', 'Er hat den Baum umgefahren.', 'Er hat die Stadt umfahren.'], ['zu-Infinitiv', 'den Baum umzufahren', 'die Stadt zu umfahren'], ['Betonung', 'UMfahren', 'umFAHren']] }
  ],

  // [Verb, Arabisch, Partizip II, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['wiederholen', 'يكرّر / يراجع', 'hat wiederholt', 'Bitte **wiederholen** Sie den Satz.', 'من فضلك كرّر الجملة.'],
      ['übersetzen', 'يترجم', 'hat übersetzt', 'Kannst du mir den Brief **übersetzen**?', 'هل تستطيع أن تترجم لي الرسالة؟'],
      ['unterschreiben', 'يوقّع', 'hat unterschrieben', 'Sie müssen hier **unterschreiben**.', 'يجب أن توقّع هنا.'],
      ['umziehen', 'ينتقل إلى سكن آخر', 'ist umgezogen', 'Wir **sind** nach Kairo **umgezogen**.', 'انتقلنا إلى القاهرة.'],
      ['überweisen', 'يحوّل (مالًا)', 'hat überwiesen', 'Ich **habe** die Miete **überwiesen**.', 'حوّلت الإيجار.'],
      ['sich unterhalten', 'يتحادث', 'hat sich unterhalten', 'Wir **haben uns** lange **unterhalten**.', 'تحدّثنا طويلًا.']
    ],
    b2: [
      ['umfahren (trennbar)', 'يصدم فيُسقط', 'hat umgefahren', 'Der Lkw **hat** eine Laterne **umgefahren**.', 'الشاحنة صدمت عمود إنارة فأسقطته.'],
      ['umfahren (untrennbar)', 'يلتفّ حول', 'hat umfahren', 'Wir **umfahren** die Baustelle.', 'نلتفّ حول موقع البناء.'],
      ['umgehen (trennbar)', 'يتعامل مع', 'ist umgegangen', 'Er **geht** sehr respektvoll mit Kunden **um**.', 'يتعامل مع الزبائن باحترام كبير.'],
      ['umgehen (untrennbar)', 'يتحايل / يتجنّب', 'hat umgangen', 'Die Firma **hat** die Vorschriften **umgangen**.', 'تحايلت الشركة على اللوائح.'],
      ['übersetzen (trennbar)', 'يعبر إلى الضفّة الأخرى', 'hat / ist übergesetzt', 'Die Fähre **setzt** uns ans andere Ufer **über**.', 'العبّارة تنقلنا إلى الضفّة الأخرى.'],
      ['durchschauen (untrennbar)', 'يكشف نوايا', 'hat durchschaut', 'Die Lehrerin **hat** die Ausrede sofort **durchschaut**.', 'كشفت المعلّمة الحجّة الكاذبة فورًا.'],
      ['überziehen (untrennbar)', 'يتجاوز الرصيد / الوقت', 'hat überzogen', 'Der Redner **hat** seine Zeit **überzogen**.', 'تجاوز المتحدّث وقته.'],
      ['unterstellen (untrennbar)', 'يتّهم ضمنًا', 'hat unterstellt', 'Man **unterstellt** ihm böse Absichten.', 'يتّهمونه ضمنًا بسوء النيّة.']
    ]
  },

  // [Präfix, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['durch-', 'عبر / من خلال', 'Er liest den Text durch. / Die Polizei durchsucht das Haus.', 'يقرأ النص حتى آخره. / الشرطة تفتّش البيت.', '↔️', 'beides möglich'],
    ['über-', 'فوق / عبر', 'Er zieht die Jacke über. / Er überzieht das Konto.', 'يلبس الجاكيت فوق ملابسه. / يتجاوز رصيد الحساب.', '⬆️', 'meist untrennbar'],
    ['um-', 'حول / قلب', 'Sie zieht um. / Die Polizei umstellt das Haus.', 'تنتقل إلى سكن آخر. / الشرطة تحاصر البيت.', '🔄', 'beides häufig'],
    ['unter-', 'تحت', 'Er geht unter. / Sie unterschreibt.', 'يغرق. / توقّع.', '⬇️', 'meist untrennbar'],
    ['wieder-', 'مرّة أخرى', 'Er kommt wieder. / Sie wiederholt das Wort.', 'سيعود. / تكرّر الكلمة.', '🔁', 'nur wiederholen untrennbar'],
    ['voll-', 'ملء / إتمام', 'Er tankt voll. / Sie vollendet das Werk.', 'يملأ خزّان الوقود. / تُتمّ العمل.', '✅', 'vollenden, vollziehen untrennbar']
  ],
  praepHinweis: 'قاعدة مساعدة: إذا كان المعنى مكانيًّا واضحًا (حول، فوق، تحت، عبر) فالفعل غالبًا منفصل. إذا كان المعنى مجازيًّا فهو غالبًا غير منفصل. لكن هناك استثناءات، فتعلّم الأزواج المهمّة.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Partizip II: mit oder ohne ge?', ar: 'التصريف الثالث: مع ge أم بدونها؟', niveau: 'C1', items: [
      { s: 'Der Fahrer hat das Schild ___. (umfahren = umwerfen)', o: ['umgefahren', 'umfahren', 'geumfahren'], a: 0, w: 'trennbar: umgefahren.' },
      { s: 'Wir haben das Stadtzentrum ___. (umfahren = um … herum)', o: ['umfahren', 'umgefahren', 'geumfahren'], a: 0, w: 'untrennbar: umfahren.' },
      { s: 'Sie hat den Roman ins Deutsche ___.', o: ['übersetzt', 'übergesetzt', 'geübersetzt'], a: 0, w: 'Text: untrennbar.' },
      { s: 'Die Fähre hat die Touristen ___.', o: ['übergesetzt', 'übersetzt', 'geübersetzt'], a: 0, w: 'ans Ufer: trennbar.' },
      { s: 'Er hat die Regel ___. (umgehen = vermeiden)', o: ['umgangen', 'umgegangen', 'geumgangen'], a: 0, w: 'untrennbar: umgangen.' },
      { s: 'Ich habe seine Lüge sofort ___.', o: ['durchschaut', 'durchgeschaut', 'gedurchschaut'], a: 0, w: 'übertragen: untrennbar.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Welche Bedeutung?', ar: 'أيّ معنى؟', niveau: 'C1', items: [
      { s: 'Er geht gut mit Stress um.', o: ['Er kann mit Stress umgehen (handhaben).', 'Er vermeidet Stress.', 'Er läuft um den Stress herum.'], a: 0, w: 'umgehen mit = handhaben.' },
      { s: 'Sie überzieht ihr Konto.', o: ['Sie gibt mehr Geld aus, als sie hat.', 'Sie zieht eine Jacke an.', 'Sie schließt das Konto.'], a: 0, w: 'untrennbar: übertragen.' },
      { s: 'Die Polizei umstellt das Gebäude.', o: ['Sie umringt das Gebäude.', 'Sie stellt Möbel um.', 'Sie verkauft das Gebäude.'], a: 0, w: 'umstellen (untrennbar) = umringen.' },
      { s: 'Wir stellen die Möbel um.', o: ['Wir stellen sie an einen anderen Platz.', 'Wir umringen die Möbel.', 'Wir verkaufen die Möbel.'], a: 0, w: 'umstellen (trennbar) = anders stellen.' },
      { s: 'Das Schiff geht unter.', o: ['Es sinkt.', 'Es fährt unter einer Brücke.', 'Es wird unterschrieben.'], a: 0, w: 'untergehen = sinken.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Infinitiv mit zu', ar: 'المصدر مع zu', niveau: 'C1', items: [
      { s: 'Es ist schwer, diese Regel ___. (umgehen, untrennbar)', a: ['zu umgehen'], w: 'untrennbar: zu umgehen.' },
      { s: 'Er hat vergessen, das Auto ___. (volltanken)', a: ['vollzutanken'], w: 'trennbar: vollzutanken.' },
      { s: 'Bitte versuche, den Text bis morgen ___. (übersetzen, Text)', a: ['zu übersetzen'], w: 'untrennbar: zu übersetzen.' },
      { s: 'Sie hat vor, nächsten Monat ___. (umziehen)', a: ['umzuziehen'], w: 'trennbar: umzuziehen.' },
      { s: 'Es ist wichtig, die Vokabeln oft ___. (wiederholen)', a: ['zu wiederholen'], w: 'untrennbar: zu wiederholen.' },
      { s: 'Er schafft es nicht, den Stock ___. (durchbrechen, in zwei Teile)', a: ['durchzubrechen'], w: 'trennbar: durchzubrechen.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'C1', items: [
      { w: ['Der', 'Lkw', 'fuhr', 'die', 'Ampel', 'um'], p: '.', alt: [], ar: 'الشاحنة صدمت إشارة المرور فأسقطتها.', g: 'trennbar: Präfix am Ende.' },
      { w: ['Wir', 'umfuhren', 'die', 'Innenstadt'], p: '.', alt: [], ar: 'التففنا حول وسط المدينة.', g: 'untrennbar.' },
      { w: ['Sie', 'geht', 'geduldig', 'mit', 'den', 'Patienten', 'um'], p: '.', alt: [], ar: 'تتعامل بصبر مع المرضى.', g: 'umgehen mit: trennbar.' },
      { w: ['Er', 'hat', 'das', 'Gesetz', 'umgangen'], p: '.', alt: [], ar: 'تحايل على القانون.', g: 'untrennbar: umgangen.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'أين الخطأ؟', niveau: 'C1', items: [
      { s: 'Sie hat den Brief ins Englische übergesetzt.', f: 6, k: 'übersetzt.', w: 'Text: untrennbar → übersetzt.' },
      { s: 'Er hat die Laterne umfahren und beschädigt.', f: 4, k: 'umgefahren', w: 'umwerfen: trennbar → umgefahren.' },
      { s: 'Wir haben die Baustelle umgefahren, um Zeit zu sparen.', f: 4, k: 'umfahren,', w: 'herum: untrennbar → umfahren.' },
      { s: 'Die Firma hat das Verbot umgegangen.', f: 5, k: 'umgangen.', w: 'vermeiden: untrennbar → umgangen.' },
      { s: 'Die Lehrerin hat ihn sofort durchgeschaut.', f: 5, k: 'durchschaut.', w: 'erkennen: untrennbar → durchschaut.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Unfall auf der Landstraße', ar: 'حادث على الطريق', niveau: 'C1', stimme: 'm',
      saetze: [
        'Gestern Abend hat ein junger Autofahrer auf der Landstraße ein Verkehrsschild umgefahren.',
        'Er wollte eigentlich eine Baustelle umfahren, hat dabei aber die Kontrolle verloren.',
        'Die Polizei hat seine Ausrede, ein Tier sei auf die Straße gelaufen, schnell durchschaut.',
        'Er war nämlich zu schnell gefahren und hatte die Warnschilder übersehen.',
        'Verletzt wurde niemand, aber der Fahrer muss den Schaden bezahlen.'
      ],
      fragen: [
        { s: 'Was hat der Fahrer beschädigt?', o: ['ein Verkehrsschild', 'eine Brücke', 'ein Haus'], a: 0, w: 'umgefahren.' },
        { s: 'Was wollte er eigentlich?', o: ['um eine Baustelle herumfahren', 'eine Baustelle besuchen', 'anhalten'], a: 0, w: 'umfahren (untrennbar).' },
        { s: 'Was hat die Polizei erkannt?', o: ['Seine Ausrede war falsch.', 'Ein Tier war schuld.', 'Die Straße war kaputt.'], a: 0, w: 'durchschaut.' },
        { s: 'Was hatte er nicht gesehen?', o: ['die Warnschilder', 'die Polizei', 'das Tier'], a: 0, w: 'übersehen.' }
      ] },
    { id: 'h2', titel: 'Eine Übersetzerin erzählt', ar: 'مترجمة تحكي', niveau: 'C1', stimme: 'w',
      saetze: [
        'Ich übersetze seit fünfzehn Jahren Romane aus dem Arabischen ins Deutsche.',
        'Am Anfang war es schwer, mit dem Zeitdruck umzugehen.',
        'Heute wiederhole ich schwierige Stellen laut, damit der Text natürlich klingt.',
        'Manchmal überziehe ich die Abgabefrist, aber die Verlage haben dafür Verständnis.',
        'Besonders gern unterhalte ich mich mit den Autoren über ihre Figuren.'
      ],
      fragen: [
        { s: 'Was macht die Frau beruflich?', o: ['Sie übersetzt Romane.', 'Sie fährt eine Fähre.', 'Sie schreibt Gesetze.'], a: 0, w: 'übersetzen (untrennbar).' },
        { s: 'Was war am Anfang schwer?', o: ['mit dem Zeitdruck umzugehen', 'Arabisch zu lernen', 'einen Verlag zu finden'], a: 0, w: 'umgehen mit.' },
        { s: 'Warum liest sie Stellen laut?', o: ['damit der Text natürlich klingt', 'weil sie schlecht sieht', 'für ihre Kinder'], a: 0, w: 'natürlich klingen.' },
        { s: 'Was passiert manchmal mit der Frist?', o: ['Sie wird überschritten.', 'Sie wird verkürzt.', 'Sie wird vergessen.'], a: 0, w: 'überziehen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Er ___ den Text sorgfältig durch.', o: ['liest', 'durchliest', 'gelesen'], a: 0, w: 'durchlesen: trennbar.' },
    { typ: 'mc', s: 'Die Polizei ___ die Wohnung.', o: ['durchsucht', 'sucht … durch', 'durchgesucht'], a: 0, w: 'durchsuchen: untrennbar.' },
    { typ: 'mc', s: 'Partizip II von „umgehen“ (vermeiden):', o: ['umgangen', 'umgegangen', 'geumgangen'], a: 0, w: 'untrennbar.' },
    { typ: 'mc', s: 'Partizip II von „umziehen“ (Wohnung):', o: ['umgezogen', 'umzogen', 'geumzogen'], a: 0, w: 'trennbar.' },
    { typ: 'mc', s: 'Er hat vergessen, das Wort ___.', o: ['zu wiederholen', 'wiederzuholen', 'wieder holen zu'], a: 0, w: 'wiederholen (sagen): untrennbar.' },
    { typ: 'mc', s: 'Kannst du mir das Buch aus der Bibliothek ___?', o: ['wiederholen', 'zu wiederholen', 'wiedergeholt'], a: 0, w: 'Infinitiv nach können.' },
    { typ: 'mc', s: 'Sie ___ sich gern mit ihren Nachbarn.', o: ['unterhält', 'hält … unter', 'unterhaltet'], a: 0, w: 'sich unterhalten: untrennbar.' },
    { typ: 'mc', s: 'Der Redner ___ seine Redezeit.', o: ['überzog', 'zog … über', 'überziehte'], a: 0, w: 'überziehen (Zeit): untrennbar.' },
    { typ: 'mc', s: 'Es regnet. Wir ___ uns unter der Brücke unter.', o: ['stellen', 'unterstellen', 'gestellt'], a: 0, w: 'sich unterstellen (Schutz): trennbar.' },
    { typ: 'mc', s: 'Betonung von „übersetzen“ (Text):', o: ['überSETZen', 'ÜBERsetzen', 'übersetZEN'], a: 0, w: 'untrennbar: Stamm betont.' },
    { typ: 'mc', s: 'Die Sonne ___ um 18 Uhr unter.', o: ['geht', 'untergeht', 'unterging'], a: 0, w: 'untergehen: trennbar.' },
    { typ: 'mc', s: 'Wer hat den Vertrag ___?', o: ['unterschrieben', 'untergeschrieben', 'geunterschrieben'], a: 0, w: 'untrennbar.' },
    { typ: 'luecke', s: 'Er hat den Baum mit dem Auto ___. (umfahren, umwerfen)', a: ['umgefahren'], w: 'umgefahren.' },
    { typ: 'luecke', s: 'Wir haben den Stau ___. (umfahren, herum)', a: ['umfahren'], w: 'umfahren.' },
    { typ: 'luecke', s: 'Sie hat den Vertrag ins Arabische ___. (übersetzen)', a: ['übersetzt'], w: 'übersetzt.' },
    { typ: 'luecke', s: 'Er ___ sehr höflich mit Gästen um. (Präsens)', a: ['geht'], w: 'geht … um.' },
    { typ: 'luecke', s: 'Bitte vergiss nicht, das Auto ___. (volltanken)', a: ['vollzutanken'], w: 'vollzutanken.' },
    { typ: 'luecke', s: 'Wir sind letztes Jahr ___. (umziehen)', a: ['umgezogen'], w: 'umgezogen.' },
    { typ: 'luecke', s: 'Die Lehrerin hat die Ausrede ___. (durchschauen, erkennen)', a: ['durchschaut'], w: 'durchschaut.' },
    { typ: 'luecke', s: 'Es ist nicht erlaubt, Vorschriften ___. (umgehen, vermeiden)', a: ['zu umgehen'], w: 'zu umgehen.' }
  ]
};
