/* Grammatiktrainer – Modul Weitere lokale Präpositionen (B2)
   + Genitiv: außerhalb, innerhalb, oberhalb, unterhalb, diesseits, jenseits, abseits, unweit, inmitten, entlang (vorgestellt + G); von … aus, ab, über (via), bis */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-lokale-praep-2'] = {
  id: 'b2-lokale-praep-2', titel: 'Weitere lokale Präpositionen', ar: 'حروف جرّ مكان أخرى', niveau: 'B2',
  intro: 'في النصوص المكتوبة نجد حروف جرّ مكان أخرى، أكثرها مع Genitiv: außerhalb (خارج)، innerhalb (داخل)، oberhalb (فوق)، unterhalb (تحت)، jenseits (على الجانب الآخر)… ونتعلّم أيضًا von … aus و ab و über بمعنى «عن طريق».',
  tabVerben: ['🏞️', 'أمثلة'],
  tabPraep: ['🧭', 'الحروف'],
  verbenTitel: 'Präpositionen mit Genitiv in Beispielen',
  verbenAr: 'حروف جرّ مع Genitiv في أمثلة',
  verbenText: 'العمود الثالث فيه الحرف مع الحالة.',
  verbenSuche: 'Präposition suchen … · ابحث عن حرف',
  praepTitel: 'Weitere lokale Präpositionen',
  praepAr: 'حروف جرّ مكان أخرى',
  praepSvg: 'praep-gen',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى حروف جرّ المكان مع Genitiv. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'außerhalb und innerhalb', ar: 'خارج وداخل', svg: 'praep-gen',
      text: 'außerhalb = خارج، innerhalb = داخل. مع Genitiv. مع أسماء المدن نستخدم غالبًا von.',
      bsp: [['Wir wohnen **außerhalb der** Stadt.', 'نسكن خارج المدينة.'],
            ['**Innerhalb des** Gebäudes ist Rauchen verboten.', 'التدخين ممنوع داخل المبنى.'],
            ['Das Dorf liegt **außerhalb von** Hannover.', 'القرية تقع خارج هانوفر.']] },
    { titel: 'oberhalb und unterhalb', ar: 'أعلى وأسفل', svg: '',
      text: 'oberhalb = في مكان أعلى من، unterhalb = في مكان أسفل من. مع Genitiv.',
      bsp: [['Das Hotel liegt **oberhalb des** Sees.', 'الفندق يقع أعلى البحيرة.'],
            ['**Unterhalb der** Burg gibt es ein kleines Café.', 'أسفل القلعة يوجد مقهى صغير.']] },
    { titel: 'diesseits, jenseits, abseits', ar: 'على هذا الجانب، على الجانب الآخر، بعيدًا عن', svg: '',
      text: 'diesseits = على هذا الجانب، jenseits = على الجانب الآخر، abseits = بعيدًا عن. مع Genitiv. هذه الحروف للّغة المكتوبة.',
      bsp: [['**Jenseits des** Flusses beginnt der Wald.', 'على الجانب الآخر من النهر تبدأ الغابة.'],
            ['Das Haus liegt ruhig **abseits der** Hauptstraße.', 'البيت يقع في مكان هادئ بعيدًا عن الشارع الرئيسي.']] },
    { titel: 'unweit, inmitten, entlang', ar: 'قريبًا من، في وسط، على طول', svg: '',
      text: 'unweit = قريبًا من، inmitten = في وسط. مع Genitiv. entlang قبل الاسم ← Genitiv (أو Dativ)، وبعد الاسم ← Akkusativ.',
      bsp: [['**Unweit des** Bahnhofs gibt es ein gutes Restaurant.', 'قريبًا من المحطّة يوجد مطعم جيّد.'],
            ['Das Haus steht **inmitten eines** großen Gartens.', 'البيت في وسط حديقة كبيرة.'],
            ['**Entlang des** Flusses gibt es einen Radweg. = Den Fluss **entlang** …', 'على طول النهر يوجد طريق للدرّاجات.']] },
    { titel: 'von … aus, ab, über', ar: 'von … aus و ab و über', svg: '',
      text: 'von … aus = من (نقطة البداية)، ab + D = بدءًا من (للمواصلات)، über + A = عن طريق / مرورًا بـ.',
      bsp: [['**Vom** Balkon **aus** sieht man das Meer.', 'من الشرفة نرى البحر.'],
            ['Der Zug fährt **ab** Hauptbahnhof.', 'القطار ينطلق من المحطّة الرئيسية.'],
            ['Wir fliegen **über** Frankfurt nach Kairo.', 'نسافر إلى القاهرة مرورًا بفرانكفورت.']] }
  ],

  tabellen: [
    { titel: 'Lokale Präpositionen mit Genitiv', ar: 'حروف مكان مع Genitiv',
      kopf: ['Präposition', 'Bedeutung', 'Beispiel'],
      zeilen: [['außerhalb', 'خارج', 'außerhalb der Stadt'], ['innerhalb', 'داخل', 'innerhalb des Hauses'], ['oberhalb', 'أعلى', 'oberhalb des Dorfes'], ['unterhalb', 'أسفل', 'unterhalb der Brücke'], ['diesseits', 'على هذا الجانب', 'diesseits der Grenze'], ['jenseits', 'على الجانب الآخر', 'jenseits des Flusses'], ['abseits', 'بعيدًا عن', 'abseits der Straße'], ['unweit', 'قريبًا من', 'unweit des Zentrums'], ['inmitten', 'في وسط', 'inmitten der Altstadt']] },
    { titel: 'Genitiv oder von + Dativ?', ar: 'Genitiv أم von + Dativ؟',
      kopf: ['mit Artikel: Genitiv', 'ohne Artikel: von + Dativ'],
      zeilen: [['außerhalb der Stadt', 'außerhalb von Berlin'], ['innerhalb des Landes', 'innerhalb von Deutschland'], ['unweit des Flughafens', 'unweit von Kairo']] }
  ],

  // [Präposition, Arabisch, Kasus, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['außerhalb', 'خارج', '+ G', 'Der Supermarkt liegt **außerhalb des** Zentrums.', 'السوبرماركت يقع خارج المركز.'],
      ['innerhalb', 'داخل', '+ G', '**Innerhalb der** Altstadt fahren keine Autos.', 'داخل المدينة القديمة لا تسير سيارات.'],
      ['von … aus', 'من (نقطة)', 'von + D … aus', '**Von** hier **aus** kann man den Turm sehen.', 'من هنا يمكن رؤية البرج.'],
      ['ab', 'بدءًا من', '+ D', 'Der Bus fährt **ab** Rathaus.', 'الحافلة تنطلق من مبنى البلدية.'],
      ['über', 'عن طريق', '+ A', 'Wir fahren **über** Hamburg nach Kiel.', 'نسافر إلى كيل مرورًا بهامبورغ.'],
      ['bis', 'حتى', 'ohne Artikel', 'Der Zug fährt nur **bis** Köln.', 'القطار يذهب فقط حتى كولونيا.']
    ],
    b2: [
      ['oberhalb', 'أعلى', '+ G', 'Die Hütte liegt **oberhalb des** Dorfes.', 'الكوخ يقع أعلى القرية.'],
      ['unterhalb', 'أسفل', '+ G', '**Unterhalb der** Brücke ist ein Parkplatz.', 'أسفل الجسر يوجد موقف سيارات.'],
      ['jenseits', 'على الجانب الآخر', '+ G', '**Jenseits der** Grenze spricht man Französisch.', 'على الجانب الآخر من الحدود يتكلّمون الفرنسية.'],
      ['diesseits', 'على هذا الجانب', '+ G', '**Diesseits des** Flusses liegt die Altstadt.', 'على هذا الجانب من النهر تقع المدينة القديمة.'],
      ['abseits', 'بعيدًا عن', '+ G', 'Wir haben ein Hotel **abseits der** Touristenzentren gefunden.', 'وجدنا فندقًا بعيدًا عن مراكز السيّاح.'],
      ['unweit', 'قريبًا من', '+ G', '**Unweit des** Hotels gibt es einen Strand.', 'قريبًا من الفندق يوجد شاطئ.'],
      ['inmitten', 'في وسط', '+ G', 'Die Moschee steht **inmitten der** Altstadt.', 'المسجد يقع في وسط المدينة القديمة.'],
      ['entlang', 'على طول', '+ G (vorn) / + A (hinten)', '**Entlang der** Küste gibt es viele Hotels.', 'على طول الساحل توجد فنادق كثيرة.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['außerhalb + G', 'خارج', 'außerhalb der Stadt', 'خارج المدينة', '🏡', 'ohne Artikel: außerhalb von'],
    ['innerhalb + G', 'داخل', 'innerhalb des Gebäudes', 'داخل المبنى', '🏢', 'auch temporal: innerhalb einer Woche'],
    ['oberhalb + G', 'أعلى', 'oberhalb des Sees', 'أعلى البحيرة', '⛰️', 'höher gelegen'],
    ['unterhalb + G', 'أسفل', 'unterhalb der Burg', 'أسفل القلعة', '🏰', 'tiefer gelegen'],
    ['jenseits + G', 'على الجانب الآخر', 'jenseits der Grenze', 'وراء الحدود', '🌉', 'gehoben'],
    ['abseits + G', 'بعيدًا عن', 'abseits der Straße', 'بعيدًا عن الشارع', '🌲', 'ruhig, entfernt'],
    ['unweit + G', 'قريبًا من', 'unweit des Bahnhofs', 'قريبًا من المحطّة', '📍', '= in der Nähe von'],
    ['inmitten + G', 'في وسط', 'inmitten der Stadt', 'في وسط المدينة', '🎯', '= mitten in'],
    ['von … aus', 'من (نقطة)', 'vom Fenster aus', 'من النافذة', '👀', 'Ausgangspunkt']
  ],
  praepHinweis: 'كل هذه الحروف مع Genitiv. إذا لم توجد أداة تعريف (أسماء المدن والبلاد) نستخدم von + Dativ: außerhalb von Kairo.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Präposition passt?', ar: 'أيّ حرف يناسب؟', niveau: 'B2', items: [
      { s: 'Wir wohnen nicht im Zentrum, sondern ___ der Stadt.', o: ['außerhalb', 'innerhalb', 'inmitten'], a: 0, w: 'nicht im Zentrum ← außerhalb.' },
      { s: '___ des Gebäudes darf nicht geraucht werden.', o: ['Innerhalb', 'Jenseits', 'Abseits'], a: 0, w: 'im Gebäude ← innerhalb.' },
      { s: 'Die Hütte liegt hoch auf dem Berg, ___ des Dorfes.', o: ['oberhalb', 'unterhalb', 'unweit'], a: 0, w: 'höher ← oberhalb.' },
      { s: '___ des Flusses, auf der anderen Seite, liegt der Wald.', o: ['Jenseits', 'Diesseits', 'Innerhalb'], a: 0, w: 'andere Seite ← jenseits.' },
      { s: 'Das Hotel liegt ganz ruhig ___ der Hauptstraße.', o: ['abseits', 'inmitten', 'entlang'], a: 0, w: 'entfernt ← abseits.' },
      { s: 'Das Restaurant ist ganz nah, ___ des Bahnhofs.', o: ['unweit', 'jenseits', 'außerhalb'], a: 0, w: 'nah ← unweit.' },
      { s: 'Der Platz liegt ___ der Altstadt, genau in der Mitte.', o: ['inmitten', 'abseits', 'unterhalb'], a: 0, w: 'in der Mitte ← inmitten.' },
      { s: '___ dem Fenster aus sieht man die Pyramiden.', o: ['Von', 'Ab', 'Über'], a: 0, w: 'von … aus.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze den Genitiv', ar: 'أكمل بـ Genitiv', niveau: 'B2', items: [
      { s: 'außerhalb ___ Stadt (die)', a: ['der'], w: 'die ← der.' },
      { s: 'innerhalb ___ Hauses (das)', a: ['des'], w: 'das ← des.' },
      { s: 'oberhalb ___ Sees (der)', a: ['des'], w: 'der ← des.' },
      { s: 'jenseits ___ Berge (die, Plural)', a: ['der'], w: 'Plural ← der.' },
      { s: 'unweit ___ Flughafens (der)', a: ['des'], w: 'der ← des.' },
      { s: 'inmitten ___ großen Parks (ein)', a: ['eines'], w: 'ein ← eines.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'Genitiv oder von?', ar: 'Genitiv أم von؟', niveau: 'B2', items: [
      { s: 'Das Dorf liegt außerhalb ___ München.', o: ['von', 'des', 'der'], a: 0, w: 'Stadt ohne Artikel ← von.' },
      { s: 'Das Dorf liegt außerhalb ___ Stadt.', o: ['der', 'von', 'die'], a: 0, w: 'mit Artikel ← Genitiv.' },
      { s: 'Innerhalb ___ Deutschland reist man gut mit dem Zug.', o: ['von', 'des', 'der'], a: 0, w: 'Land ohne Artikel ← von.' },
      { s: 'Unweit ___ Kairo liegen die Pyramiden von Gizeh.', o: ['von', 'des', 'der'], a: 0, w: 'Stadt ← von.' },
      { s: 'Innerhalb ___ Schweiz gibt es vier Sprachen.', o: ['der', 'von', 'die'], a: 0, w: 'die Schweiz ← der.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الجمل', niveau: 'B2', items: [
      { w: ['Wir', 'wohnen', 'außerhalb', 'der', 'Stadt'], p: '.', alt: [['Außerhalb', 'der', 'Stadt', 'wohnen', 'wir']], ar: 'نسكن خارج المدينة.', g: 'außerhalb + G.' },
      { w: ['Jenseits', 'des', 'Flusses', 'beginnt', 'der', 'Wald'], p: '.', alt: [['Der', 'Wald', 'beginnt', 'jenseits', 'des', 'Flusses']], ar: 'على الجانب الآخر من النهر تبدأ الغابة.', g: 'jenseits + G.' },
      { w: ['Vom', 'Balkon', 'aus', 'sieht', 'man', 'das', 'Meer'], p: '.', alt: [['Man', 'sieht', 'das', 'Meer', 'vom', 'Balkon', 'aus']], ar: 'من الشرفة نرى البحر.', g: 'von … aus.' },
      { w: ['Wir', 'fliegen', 'über', 'Istanbul', 'nach', 'Kairo'], p: '.', alt: [], ar: 'نسافر إلى القاهرة مرورًا بإسطنبول.', g: 'über = via.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Wir wohnen außerhalb die Stadt in einem kleinen Dorf.', f: 3, k: 'der', w: 'außerhalb + G.' },
      { s: 'Innerhalb dem Gebäude ist das Rauchen verboten.', f: 1, k: 'des', w: 'innerhalb + G.' },
      { s: 'Das Hotel liegt unweit des Strand, nur zwei Minuten zu Fuß.', f: 5, k: 'Strandes,', w: 'Genitiv: des Strandes.' },
      { s: 'Wir fliegen durch Istanbul nach Kairo, weil es billiger ist.', f: 2, k: 'über', w: 'via ← über.' },
      { s: 'Das Dorf liegt außerhalb der Kairo.', f: 4, k: 'von', w: 'Stadt ohne Artikel ← von.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Ein Wochenende in den Bergen', ar: 'عطلة أسبوع في الجبال', niveau: 'B2', stimme: 'w',
      saetze: [
        'Letztes Wochenende waren wir in einem kleinen Hotel **außerhalb der** Stadt.',
        'Das Hotel liegt ruhig **abseits der** Hauptstraße, **oberhalb eines** kleinen Sees.',
        '**Von** unserem Zimmer **aus** konnten wir die Berge sehen.',
        '**Jenseits des** Sees gibt es einen schönen Wanderweg **entlang des** Waldes.',
        '**Unweit des** Hotels haben wir ein Restaurant mit sehr gutem Essen gefunden.'
      ],
      fragen: [
        { s: 'Wo lag das Hotel?', o: ['außerhalb der Stadt', 'im Stadtzentrum', 'am Bahnhof'], a: 0, w: 'außerhalb der Stadt.' },
        { s: 'Was konnte man vom Zimmer aus sehen?', o: ['die Berge', 'das Meer', 'die Stadt'], a: 0, w: 'die Berge.' },
        { s: 'Wo ist der Wanderweg?', o: ['auf der anderen Seite des Sees', 'im Hotel', 'an der Hauptstraße'], a: 0, w: 'Jenseits des Sees.' },
        { s: 'Wo war das Restaurant?', o: ['in der Nähe des Hotels', 'weit weg vom Hotel', 'im Hotel'], a: 0, w: 'unweit = in der Nähe.' }
      ] },
    { id: 'h2', titel: 'Die Fahrt zum Flughafen', ar: 'الطريق إلى المطار', niveau: 'B2', stimme: 'm',
      saetze: [
        'Mein Flug nach Kairo geht nicht direkt, sondern **über** Istanbul.',
        'Der Flughafen liegt etwa zwanzig Kilometer **außerhalb von** Hannover.',
        'Der Zug zum Flughafen fährt **ab** Hauptbahnhof alle dreißig Minuten.',
        '**Innerhalb des** Flughafens gibt es viele Geschäfte und Restaurants.'
      ],
      fragen: [
        { s: 'Wie fliegt der Mann nach Kairo?', o: ['über Istanbul', 'direkt', 'über Frankfurt'], a: 0, w: 'über Istanbul.' },
        { s: 'Wo liegt der Flughafen?', o: ['außerhalb von Hannover', 'im Zentrum', 'in Istanbul'], a: 0, w: 'außerhalb von Hannover.' },
        { s: 'Von wo fährt der Zug?', o: ['ab Hauptbahnhof', 'ab Flughafen', 'ab Rathaus'], a: 0, w: 'ab Hauptbahnhof.' },
        { s: 'Wie oft fährt der Zug?', o: ['alle dreißig Minuten', 'jede Stunde', 'alle zehn Minuten'], a: 0, w: 'alle dreißig Minuten.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Wir wohnen außerhalb ___ Stadt.', o: ['der', 'die', 'dem'], a: 0, w: 'Genitiv.' },
    { typ: 'mc', s: 'Innerhalb ___ Gebäudes ist Rauchen verboten.', o: ['des', 'dem', 'das'], a: 0, w: 'Genitiv.' },
    { typ: 'mc', s: 'Das Dorf liegt außerhalb ___ Berlin.', o: ['von', 'des', 'der'], a: 0, w: 'Stadt ohne Artikel ← von.' },
    { typ: 'mc', s: '___ des Sees, auf der anderen Seite, ist ein Wald.', o: ['Jenseits', 'Diesseits', 'Innerhalb'], a: 0, w: 'jenseits.' },
    { typ: 'mc', s: 'Die Hütte liegt ___ des Dorfes, auf dem Berg.', o: ['oberhalb', 'unterhalb', 'abseits'], a: 0, w: 'oberhalb.' },
    { typ: 'mc', s: '„unweit des Bahnhofs“ bedeutet:', o: ['in der Nähe des Bahnhofs', 'weit weg vom Bahnhof', 'im Bahnhof'], a: 0, w: 'unweit = nah.' },
    { typ: 'mc', s: 'Vom Turm ___ sieht man die ganze Stadt.', o: ['aus', 'ab', 'an'], a: 0, w: 'von … aus.' },
    { typ: 'mc', s: 'Der Bus fährt ___ Marktplatz.', o: ['ab', 'aus', 'von aus'], a: 0, w: 'ab + Haltestelle.' },
    { typ: 'mc', s: 'Wir fahren ___ Köln nach Bonn.', o: ['über', 'durch', 'ab'], a: 0, w: 'über = via.' },
    { typ: 'mc', s: 'Das Café liegt ___ der Altstadt, mitten drin.', o: ['inmitten', 'abseits', 'außerhalb'], a: 0, w: 'inmitten.' },
    { typ: 'mc', s: '___ der Küste gibt es viele Hotels.', o: ['Entlang', 'Jenseits', 'Unterhalb'], a: 0, w: 'entlang + G.' },
    { typ: 'mc', s: 'Das Haus liegt ruhig ___ der Straße.', o: ['abseits', 'inmitten', 'innerhalb'], a: 0, w: 'abseits.' },
    { typ: 'luecke', s: 'außerhalb ___ Zentrums (das)', a: ['des'], w: 'des.' },
    { typ: 'luecke', s: 'unterhalb ___ Brücke (die)', a: ['der'], w: 'der.' },
    { typ: 'luecke', s: 'inmitten ___ Altstadt (die)', a: ['der'], w: 'der.' },
    { typ: 'luecke', s: 'unweit ___ Hotels (das)', a: ['des'], w: 'des.' },
    { typ: 'luecke', s: 'Das liegt außerhalb ___ Deutschland.', a: ['von'], w: 'ohne Artikel ← von.' },
    { typ: 'luecke', s: 'Vom Balkon ___ sieht man den Nil.', a: ['aus'], w: 'von … aus.' },
    { typ: 'luecke', s: 'Der Zug fährt ___ Gleis 5. (Abfahrtsort)', a: ['ab', 'von'], w: 'ab Gleis 5.' },
    { typ: 'luecke', s: '___ des Flusses beginnt ein anderes Land. (auf der anderen Seite)', a: ['Jenseits', 'jenseits'], w: 'jenseits.' }
  ]
};
