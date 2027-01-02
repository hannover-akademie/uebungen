/* Grammatiktrainer – Modul Merkmale gesprochener Sprache (C1)
   Verkürzungen (hab, ’ne, gibt’s, haste), Ellipsen (Kommst du mit? – Klar.), Herausstellung links/rechts (Der Chef, der ist nett.),
   weil / obwohl mit Verbzweitstellung, Modalpartikeln (ja, doch, mal, halt, eben, eigentlich, denn, wohl), Gesprächspartikeln (na ja, also, genau, ne?),
   Umgangssprache ↔ Standard: wegen + Dativ, würde-Form, tun + Infinitiv; Register erkennen */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['c1-muendliche-sprache'] = {
  id: 'c1-muendliche-sprache', titel: 'Merkmale gesprochener Sprache', ar: 'خصائص اللغة المنطوقة', niveau: 'C1',
  intro: 'في الحوار اليومي يتكلّم الألمان بشكل مختلف عن الكتابة: يختصرون الكلمات (hab، ’ne)، ويحذفون أجزاء من الجملة (Klar!)، ويضعون الفعل في الموضع الثاني بعد weil، ويستخدمون كلمات صغيرة مثل ja وdoch وmal وhalt. في مستوى C1 يجب أن تفهم هذه الخصائص في الاستماع، وأن تعرف متى تستخدمها ومتى لا تستخدمها، لأنّها غير مناسبة في الكتابة الرسمية.',
  tabVerben: ['💬', 'الكلمات'],
  tabPraep: ['🎚️', 'منطوق ↔ مكتوب'],
  verbenTitel: 'Modal- und Gesprächspartikeln',
  verbenAr: 'أدوات الحديث',
  verbenText: 'العمود الثالث: الوظيفة.',
  verbenSuche: 'Partikel suchen … · ابحث عن أداة',
  praepTitel: 'Gesprochen ↔ geschrieben',
  praepAr: 'منطوق ↔ مكتوب',
  praepSvg: '',
  hoerenInfo: 'استمع إلى الحوار، وانتبه إلى الاختصارات والأدوات الصغيرة (ja، doch، halt). ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Verkürzungen', ar: 'الاختصارات', svg: '',
      text: 'في الكلام يُحذف حرف e في آخر الفعل (ich hab، ich geh)، وتُختصر أداة التنكير (’ne = eine، ’nen = einen)، وتندمج الكلمات (gibt’s = gibt es، haste = hast du، isses = ist es). في الكتابة الرسمية نكتب الصيغة الكاملة.',
      bsp: [['**Hab** ich dir doch gesagt!', 'قلت لك ذلك!'],
            ['**Gibt’s** hier ’**ne** Apotheke?', 'هل توجد صيدلية هنا؟'],
            ['**Haste** mal ’n Moment Zeit?', 'هل عندك لحظة؟']] },
    { titel: 'Ellipsen: Satzteile weglassen', ar: 'الحذف', svg: '',
      text: 'في الحوار نحذف ما يفهمه السامع من السياق: الفاعل (Weiß ich nicht.)، أو الفعل (Und du?)، أو الجملة كلّها (Klar. / Genau. / Keine Ahnung.).',
      bsp: [['Kommst du mit? – **Klar!**', 'هل تأتي معنا؟ – طبعًا!'],
            ['**Weiß** ich nicht.', 'لا أعرف.'],
            ['Kaffee? – **Gern, mit Milch.**', 'قهوة؟ – بكل سرور، مع حليب.']] },
    { titel: 'Herausstellung', ar: 'إبراز عنصر في بداية الجملة أو آخرها', svg: '',
      text: 'يُذكر الاسم أوّلًا ثم يُكرّر بضمير (der، die، das): Der neue Kollege, der ist echt nett. أو يأتي بعد الجملة للتوضيح: Die ist echt nett, die neue Kollegin. في الكتابة نكتب: Der neue Kollege ist echt nett.',
      bsp: [['**Mein Bruder, der** arbeitet in Dubai.', 'أخي، هو يعمل في دبي.'],
            ['**Das** war super, **das Konzert**.', 'كانت رائعة، الحفلة.']] },
    { titel: 'weil und obwohl mit Verb auf Position 2', ar: 'weil وobwohl مع الفعل في الموضع الثاني', svg: '',
      text: 'في الكلام اليومي يقول الكثيرون: Ich komme nicht, weil – ich bin krank. (مع وقفة قصيرة). هذا شائع في الكلام لكنّه خطأ في الكتابة وفي الامتحان الكتابي. الصحيح كتابيًّا: weil ich krank bin.',
      bsp: [['gesprochen: … **weil** ich **hab** keine Zeit.', 'في الكلام: … لأنّه ليس عندي وقت.'],
            ['geschrieben: … **weil** ich keine Zeit **habe**.', 'في الكتابة: … لأنّه ليس عندي وقت.']] },
    { titel: 'Modalpartikeln', ar: 'أدوات الحال (ja، doch، mal …)', svg: '',
      text: 'كلمات صغيرة لا تغيّر المعلومة، لكنّها تعبّر عن موقف المتكلّم: ja (معروف / دهشة)، doch (تذكير / إقناع / اعتراض)، mal (طلب ألطف)، halt / eben (أمر لا يمكن تغييره)، denn (سؤال باهتمام)، eigentlich (سؤال مهذّب / في الحقيقة)، wohl (احتمال).',
      bsp: [['Das ist **ja** toll!', 'هذا رائع فعلًا!'],
            ['Komm **doch mal** vorbei!', 'تعال زُرنا!'],
            ['Das ist **halt** so.', 'هكذا هو الأمر.'],
            ['Wie heißt du **denn**?', 'ما اسمك إذن؟']] }
  ],

  tabellen: [
    { titel: 'Gesprochen ↔ geschrieben', ar: 'منطوق ↔ مكتوب',
      kopf: ['gesprochen', 'geschrieben (Standard)'],
      zeilen: [['Ich hab keine Zeit.', 'Ich habe keine Zeit.'], ['Gibt’s ’ne Lösung?', 'Gibt es eine Lösung?'], ['Haste Hunger?', 'Hast du Hunger?'], ['Der Film, der war gut.', 'Der Film war gut.'], ['…, weil ich bin müde.', '…, weil ich müde bin.'], ['wegen dem Wetter', 'wegen des Wetters'], ['Ich tu gerade kochen.', 'Ich koche gerade.'], ['Weiß ich nicht.', 'Das weiß ich nicht.']] },
    { titel: 'Modalpartikeln und ihre Funktion', ar: 'أدوات الحال ووظيفتها',
      kopf: ['Partikel', 'Funktion', 'Beispiel'],
      zeilen: [['ja', 'Bekanntes / Erstaunen', 'Du bist ja schon da!'], ['doch', 'Erinnerung / Widerspruch / Aufforderung', 'Das weißt du doch!'], ['mal', 'freundliche Bitte', 'Kannst du mal kommen?'], ['halt / eben', 'nicht zu ändern', 'Dann fahren wir halt morgen.'], ['denn', 'interessierte Frage', 'Was machst du denn hier?'], ['eigentlich', 'höfliche Frage / Themawechsel', 'Wie alt bist du eigentlich?'], ['wohl', 'Vermutung', 'Er ist wohl krank.'], ['bloß / nur', 'Warnung / Wunsch', 'Mach das bloß nicht!']] }
  ],

  // [Partikel, Arabisch, Funktion, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['also', 'إذن / طيّب', 'Gesprächsbeginn / Schluss', '**Also**, wir treffen uns um acht.', 'طيّب، نلتقي في الثامنة.'],
      ['genau', 'بالضبط', 'Zustimmung', 'Du meinst den Bahnhof? – **Genau**.', 'تقصد المحطّة؟ – بالضبط.'],
      ['na ja', 'طيّب / يعني', 'Zögern', '**Na ja**, das Essen war okay.', 'يعني، الأكل كان مقبولًا.'],
      ['mal', 'لطيف في الطلب', 'freundliche Bitte', 'Warte **mal**!', 'انتظر لحظة!'],
      ['ja', 'فعلًا', 'Erstaunen', 'Das ist **ja** interessant!', 'هذا مثير للاهتمام فعلًا!'],
      ['ne?', 'صح؟', 'Bestätigung', 'Du kommst morgen, **ne**?', 'ستأتي غدًا، صح؟']
    ],
    b2: [
      ['doch', 'تذكير / اعتراض', 'Erinnerung', 'Du warst **doch** gestern da!', 'لقد كنت هنا أمس!'],
      ['halt', 'هكذا الأمر', 'Resignation', 'Der Zug ist weg, dann warten wir **halt**.', 'القطار ذهب، إذن ننتظر وخلاص.'],
      ['eben', 'بالضبط / لا مفرّ', 'Bestätigung / Resignation', 'So ist das **eben**.', 'هكذا هي الحال.'],
      ['denn', 'إذن (في السؤال)', 'interessierte Frage', 'Was ist **denn** los?', 'ماذا حدث؟'],
      ['eigentlich', 'بالمناسبة / في الحقيقة', 'Themawechsel', 'Wo wohnst du **eigentlich**?', 'بالمناسبة، أين تسكن؟'],
      ['wohl', 'على الأرجح', 'Vermutung', 'Sie hat den Termin **wohl** vergessen.', 'على الأرجح نسيت الموعد.'],
      ['bloß', 'إيّاك', 'Warnung', 'Sag das **bloß** nicht dem Chef!', 'إيّاك أن تقول ذلك للمدير!'],
      ['schon', 'بالتأكيد / سيحدث', 'Beruhigung', 'Das wird **schon** klappen.', 'سينجح الأمر بالتأكيد.']
    ]
  },

  // [gesprochen, Arabisch, geschrieben, Hinweis AR, Symbol, Register]
  praep: [
    ['hab / geh', 'أملك / أذهب', 'habe / gehe', 'حذف e', '✂️', 'Verkürzung'],
    ['’ne / ’nen', 'واحدة / واحدًا', 'eine / einen', 'اختصار الأداة', '✂️', 'Verkürzung'],
    ['gibt’s / haste', 'يوجد / عندك', 'gibt es / hast du', 'دمج', '🔗', 'Verschmelzung'],
    ['Klar. / Weiß nicht.', 'طبعًا / لا أعرف', 'Das ist klar. / Das weiß ich nicht.', 'حذف', '🫥', 'Ellipse'],
    ['Der Chef, der …', 'المدير، هو …', 'Der Chef …', 'إبراز', '👉', 'Herausstellung'],
    ['weil ich bin müde', 'لأنّني متعب', 'weil ich müde bin', 'الفعل في الآخر', '🔚', 'Wortstellung']
  ],
  praepHinweis: 'في امتحان الكتابة (رسالة رسمية، مقال) لا تستخدم خصائص اللغة المنطوقة. أمّا في امتحان الكلام، فاستخدام بعض أدوات الحال مثل doch وmal وja وeigentlich يجعل كلامك طبيعيًّا أكثر، لكن لا تستخدم weil مع الفعل في الموضع الثاني.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Was ist die Standardform?', ar: 'ما الصيغة الفصيحة؟', niveau: 'C1', items: [
      { s: 'Haste morgen Zeit?', o: ['Hast du morgen Zeit?', 'Habt ihr morgen Zeit?', 'Hat sie morgen Zeit?'], a: 0, w: 'haste = hast du.' },
      { s: 'Gibt’s hier ’ne Bank?', o: ['Gibt es hier eine Bank?', 'Gibt er hier eine Bank?', 'Gab es hier eine Bank?'], a: 0, w: 'gibt’s = gibt es.' },
      { s: 'Der Arzt, der war sehr freundlich.', o: ['Der Arzt war sehr freundlich.', 'Der Arzt, den war sehr freundlich.', 'Den Arzt war sehr freundlich.'], a: 0, w: 'Herausstellung auflösen.' },
      { s: 'Ich bleib zu Hause, weil ich bin erkältet.', o: ['Ich bleibe zu Hause, weil ich erkältet bin.', 'Ich bleibe zu Hause, weil bin ich erkältet.', 'Ich bleibe zu Hause, weil erkältet ich bin.'], a: 0, w: 'Verb ans Ende.' },
      { s: 'Wir sind wegen dem Regen nass geworden.', o: ['Wir sind wegen des Regens nass geworden.', 'Wir sind wegen den Regen nass geworden.', 'Wir sind wegen der Regen nass geworden.'], a: 0, w: 'schriftlich: wegen + Genitiv.' },
      { s: 'Weiß ich nicht.', o: ['Das weiß ich nicht.', 'Ich nicht weiß.', 'Weiß nicht ich.'], a: 0, w: 'Ellipse ergänzen.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Welche Partikel passt?', ar: 'أيّ أداة مناسبة؟', niveau: 'C1', items: [
      { s: 'Kannst du ___ das Fenster zumachen? (freundliche Bitte)', o: ['mal', 'halt', 'wohl'], a: 0, w: 'mal.' },
      { s: 'Der Bus ist weg. Dann gehen wir ___ zu Fuß. (nicht zu ändern)', o: ['halt', 'denn', 'ja'], a: 0, w: 'halt.' },
      { s: 'Was machst du ___ hier? (Erstaunen in der Frage)', o: ['denn', 'halt', 'mal'], a: 0, w: 'denn.' },
      { s: 'Du weißt ___, dass ich keinen Fisch esse! (Erinnerung)', o: ['doch', 'mal', 'denn'], a: 0, w: 'doch.' },
      { s: 'Er ist nicht gekommen. Er ist ___ krank. (Vermutung)', o: ['wohl', 'mal', 'halt'], a: 0, w: 'wohl.' },
      { s: 'Mach dir keine Sorgen, das klappt ___. (Beruhigung)', o: ['schon', 'denn', 'bloß'], a: 0, w: 'schon.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Schreib die Standardform', ar: 'اكتب الصيغة الفصيحة', niveau: 'C1', items: [
      { s: 'Ich hab Hunger. → Ich ___ Hunger.', a: ['habe'], w: 'habe.' },
      { s: 'Ich brauch ’nen Stift. → Ich brauche ___ Stift.', a: ['einen'], w: 'einen.' },
      { s: 'Isses weit? → ___ es weit?', a: ['Ist'], w: 'Ist es.' },
      { s: 'Kommste mit? → Kommst ___ mit?', a: ['du'], w: 'Kommst du.' },
      { s: '…, weil ich hab keine Zeit. → …, weil ich keine Zeit ___.', a: ['habe'], w: 'Verb am Ende.' },
      { s: 'Wie geht’s? → Wie geht ___?', a: ['es'], w: 'geht es.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz (Standard)', ar: 'رتّب الجملة (فصيح)', niveau: 'C1', items: [
      { w: ['Ich', 'komme', 'nicht,', 'weil', 'ich', 'krank', 'bin'], p: '.', alt: [], ar: 'لن آتي لأنّني مريض.', g: 'weil: Verb am Ende.' },
      { w: ['Gibt', 'es', 'hier', 'eine', 'Apotheke'], p: '?', alt: ['Gibt es eine Apotheke hier'], ar: 'هل توجد صيدلية هنا؟', g: 'gibt es.' },
      { w: ['Komm', 'doch', 'mal', 'vorbei'], p: '!', alt: [], ar: 'تعال زُرنا!', g: 'doch mal.' },
      { w: ['Das', 'weiß', 'ich', 'nicht'], p: '.', alt: ['Ich weiß das nicht'], ar: 'لا أعرف ذلك.', g: 'vollständiger Satz.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde die Umgangssprache (formeller Brief)', ar: 'أين اللغة العامّية؟ (رسالة رسمية)', niveau: 'C1', items: [
      { s: 'Ich hab Ihre Anzeige gelesen.', f: 1, k: 'habe', w: 'Standard: habe.' },
      { s: 'Ich würd mich über eine Antwort freuen.', f: 1, k: 'würde', w: 'Standard: würde.' },
      { s: 'Ich suche ’ne Wohnung in Hannover.', f: 2, k: 'eine', w: 'Standard: eine.' },
      { s: 'Gibt’s noch freie Plätze im Kurs?', f: 0, k: 'Gibt', w: 'Standard: Gibt es noch freie Plätze?' },
      { s: 'Ich schick Ihnen die Unterlagen morgen.', f: 1, k: 'schicke', w: 'Standard: schicke.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Im Treppenhaus', ar: 'على السلّم', niveau: 'C1', stimme: 'w',
      saetze: [
        'Na, Herr Kaya, haste schon gehört? Die Müllers ziehen aus.',
        'Die Wohnung, die ist ja eigentlich ganz schön, aber halt zu klein für drei Kinder.',
        'Wann denn? – Weiß ich nicht genau, ich glaub Ende März.',
        'Schade, das sind doch so nette Leute.',
        'Na ja, so ist das eben. Komm doch mal auf ’nen Kaffee vorbei!'
      ],
      fragen: [
        { s: 'Was ist die Neuigkeit?', o: ['Die Müllers ziehen aus.', 'Herr Kaya zieht ein.', 'Die Wohnung wird renoviert.'], a: 0, w: 'ziehen aus.' },
        { s: 'Warum ziehen sie aus?', o: ['Die Wohnung ist zu klein.', 'Die Miete ist zu hoch.', 'Sie haben Streit.'], a: 0, w: 'halt zu klein.' },
        { s: 'Wann ziehen sie aus?', o: ['wahrscheinlich Ende März', 'morgen', 'im Sommer'], a: 0, w: 'ich glaub Ende März.' },
        { s: 'Was bedeutet „Komm doch mal vorbei!“?', o: ['eine freundliche Einladung', 'ein Befehl', 'eine Warnung'], a: 0, w: 'doch mal.' }
      ] },
    { id: 'h2', titel: 'Am Telefon mit einer Freundin', ar: 'في الهاتف مع صديقة', niveau: 'C1', stimme: 'w',
      saetze: [
        'Hi Nour, sag mal, kommst du morgen mit ins Kino?',
        'Morgen? Geht leider nicht, weil ich muss noch für die Prüfung lernen.',
        'Ach, die Prüfung, die ist ja schon am Montag, ne?',
        'Genau. Aber am Wochenende danach hab ich Zeit.',
        'Super, dann machen wir das halt nächste Woche. Das klappt schon!'
      ],
      fragen: [
        { s: 'Wohin möchte die Anruferin gehen?', o: ['ins Kino', 'ins Theater', 'in die Uni'], a: 0, w: 'ins Kino.' },
        { s: 'Warum kann Nour nicht?', o: ['Sie muss lernen.', 'Sie ist krank.', 'Sie arbeitet.'], a: 0, w: 'weil ich muss lernen.' },
        { s: 'Wie lautet der Satz „weil ich muss noch lernen“ in der Standardsprache?', o: ['weil ich noch lernen muss', 'weil muss ich noch lernen', 'weil ich lernen noch muss'], a: 0, w: 'Verb am Ende.' },
        { s: 'Wann gehen sie ins Kino?', o: ['nächste Woche', 'morgen', 'am Montag'], a: 0, w: 'halt nächste Woche.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: '„Haste“ bedeutet:', o: ['hast du', 'hat sie', 'habt ihr'], a: 0, w: 'haste.' },
    { typ: 'mc', s: '„’nen Kaffee“ bedeutet:', o: ['einen Kaffee', 'keinen Kaffee', 'den Kaffee'], a: 0, w: '’nen = einen.' },
    { typ: 'mc', s: 'Welcher Satz passt in einen formellen Brief?', o: ['Ich habe Ihre Nachricht erhalten.', 'Hab Ihre Nachricht gekriegt.', 'Ihre Nachricht, die hab ich.'], a: 0, w: 'Standard.' },
    { typ: 'mc', s: 'Welcher Satz ist schriftlich korrekt?', o: ['Ich komme später, weil der Bus Verspätung hat.', 'Ich komme später, weil der Bus hat Verspätung.', 'Ich komme später, weil hat der Bus Verspätung.'], a: 0, w: 'Verb am Ende.' },
    { typ: 'mc', s: '„Das ist halt so.“ drückt aus:', o: ['Man kann es nicht ändern.', 'Man ist erstaunt.', 'Man fragt höflich.'], a: 0, w: 'halt.' },
    { typ: 'mc', s: '„Was ist denn los?“ – „denn“ drückt aus:', o: ['Interesse / Überraschung', 'Vermutung', 'Warnung'], a: 0, w: 'denn.' },
    { typ: 'mc', s: '„Sag das bloß nicht!“ – „bloß“ drückt aus:', o: ['Warnung', 'Erinnerung', 'Vermutung'], a: 0, w: 'bloß.' },
    { typ: 'mc', s: '„Der Lehrer, der ist super.“ ist ein Beispiel für:', o: ['Herausstellung', 'Ellipse', 'Verkürzung'], a: 0, w: 'Herausstellung.' },
    { typ: 'mc', s: '„Kommst du mit? – Klar.“ – „Klar.“ ist ein Beispiel für:', o: ['Ellipse', 'Herausstellung', 'Passiv'], a: 0, w: 'Ellipse.' },
    { typ: 'mc', s: '„Er ist wohl im Urlaub.“ bedeutet:', o: ['Er ist wahrscheinlich im Urlaub.', 'Er ist sicher im Urlaub.', 'Er war im Urlaub.'], a: 0, w: 'wohl = Vermutung.' },
    { typ: 'mc', s: '„Wie alt bist du eigentlich?“ – „eigentlich“ macht die Frage:', o: ['beiläufig / höflicher', 'unhöflich', 'zur Vermutung'], a: 0, w: 'eigentlich.' },
    { typ: 'mc', s: 'Welche Form ist Standard?', o: ['wegen des Wetters', 'wegen dem Wetter', 'wegen das Wetter'], a: 0, w: 'Genitiv.' },
    { typ: 'luecke', s: 'Ich geh jetzt. → Ich ___ jetzt.', a: ['gehe'], w: 'gehe.' },
    { typ: 'luecke', s: 'Gibt’s Probleme? → Gibt ___ Probleme?', a: ['es'], w: 'es.' },
    { typ: 'luecke', s: 'Ich hab ’ne Frage. → Ich habe ___ Frage.', a: ['eine'], w: 'eine.' },
    { typ: 'luecke', s: 'Kannst du ___ helfen? (freundliche Bitte: Partikel)', a: ['mal'], w: 'mal.' },
    { typ: 'luecke', s: 'Das weißt du ___! (Erinnerung: Partikel)', a: ['doch'], w: 'doch.' },
    { typ: 'luecke', s: 'Dann fahren wir ___ morgen. (nicht zu ändern: Partikel)', a: ['halt', 'eben'], w: 'halt.' },
    { typ: 'luecke', s: '…, weil ich bin müde. → …, weil ich müde ___.', a: ['bin'], w: 'bin.' },
    { typ: 'luecke', s: 'Haste Zeit? → Hast ___ Zeit?', a: ['du'], w: 'du.' }
  ]
};
