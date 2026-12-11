/* Grammatiktrainer – Modul Alternativen zum Passiv (B2)
   man, sein + zu + Inf., sich lassen + Inf., -bar / -lich, bekommen-Passiv, Funktionsverbgefüge (zur Diskussion stehen …) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-passiv-alternativen'] = {
  id: 'b2-passiv-alternativen', titel: 'Alternativen zum Passiv', ar: 'بدائل المبني للمجهول', niveau: 'B2',
  intro: 'في الألمانية طرق أخرى غير werden لنعبّر عن معنى Passiv: man، و sein + zu، و sich lassen، والصفات بـ -bar، و bekommen. هذه الصيغ مهمّة جدًّا في النصوص المكتوبة وفي امتحان B2.',
  tabVerben: ['🔁', 'أمثلة'],
  tabPraep: ['🧩', 'البدائل'],
  verbenTitel: 'Passiv und Alternativen',
  verbenAr: 'Passiv وبدائله',
  verbenText: 'العمود الثالث فيه نفس المعنى بـ Passiv مع Modalverb.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن عبارة',
  praepTitel: 'Fünf Alternativen',
  praepAr: 'خمسة بدائل',
  praepSvg: 'passiv',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى بدائل Passiv: man، sein + zu، sich lassen، -bar. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'man', ar: 'man', svg: '',
      text: 'man فاعل عامّ، والفعل في Aktiv. هذه أسهل بديل.',
      bsp: [['Hier **wird** Deutsch **gesprochen**. = Hier **spricht man** Deutsch.', 'هنا يُتكلَّم بالألمانية.'],
            ['Das Wort **wird** groß **geschrieben**. = **Man schreibt** das Wort groß.', 'تُكتب الكلمة بحرف كبير.']] },
    { titel: 'sein + zu + Infinitiv', ar: 'sein + zu + المصدر', svg: 'modal-klammer',
      text: 'المعنى: يجب أو يمكن (Passiv). نعرف المعنى من السياق.',
      bsp: [['Die Rechnung **ist** bis Freitag **zu bezahlen**.', 'يجب دفع الفاتورة حتى الجمعة (= muss bezahlt werden).'],
            ['Das Problem **ist** leicht **zu lösen**.', 'يمكن حلّ المشكلة بسهولة (= kann gelöst werden).'],
            ['Der Lärm **war** nicht mehr **auszuhalten**.', 'لم يعد ممكنًا تحمّل الضجيج.']] },
    { titel: 'sich lassen + Infinitiv', ar: 'sich lassen + المصدر', svg: '',
      text: 'المعنى: يمكن (Passiv). lassen مصرّف، و sich بعده، والمصدر في الآخر.',
      bsp: [['Das Fenster **lässt sich** nicht **öffnen**.', 'النافذة لا يمكن فتحها (= kann nicht geöffnet werden).'],
            ['Die Frage **lässt sich** leicht **beantworten**.', 'يمكن الإجابة عن السؤال بسهولة.']] },
    { titel: 'Adjektive auf -bar und -lich', ar: 'صفات تنتهي بـ -bar و -lich', svg: '',
      text: 'الصفة بـ -bar معناها: يمكن أن يُفعل. ومعها sein.',
      bsp: [['Das Wasser **ist** nicht **trinkbar**.', 'الماء غير صالح للشرب (= kann nicht getrunken werden).'],
            ['Seine Schrift **ist** kaum **lesbar**.', 'خطّه بالكاد يُقرأ.'],
            ['Der Fehler **ist** nicht **verzeihlich**.', 'الخطأ لا يُغتفر.']] },
    { titel: 'bekommen + Partizip II', ar: 'bekommen + اسم المفعول', svg: '',
      text: 'مع أفعال مثل schenken و schicken و erklären: المتلقّي (Dativ) يصبح فاعلًا.',
      bsp: [['Man schenkt **ihm** ein Buch. → **Er bekommt** ein Buch **geschenkt**.', 'أُهدي إليه كتاب.'],
            ['**Ich habe** die Regel **erklärt bekommen**.', 'شُرحت لي القاعدة.']] }
  ],

  tabellen: [
    { titel: 'Ein Satz, viele Formen', ar: 'جملة واحدة وصيغ كثيرة',
      kopf: ['Form', 'Beispiel'],
      zeilen: [['Passiv + können', 'Das Problem kann gelöst werden.'], ['man', 'Man kann das Problem lösen.'], ['sein + zu', 'Das Problem ist zu lösen.'], ['sich lassen', 'Das Problem lässt sich lösen.'], ['-bar', 'Das Problem ist lösbar.']] },
    { titel: 'sein + zu: zwei Bedeutungen', ar: 'sein + zu: معنيان',
      kopf: ['Bedeutung', 'Beispiel', 'Passiv'],
      zeilen: [['müssen', 'Der Antrag ist sofort abzugeben.', 'muss abgegeben werden'], ['können', 'Der Text ist gut zu verstehen.', 'kann verstanden werden'], ['nicht können', 'Das ist nicht zu ändern.', 'kann nicht geändert werden']] }
  ],

  // [Alternative, Arabisch, Passiv, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['man spricht', 'يُتكلَّم', 'wird gesprochen', 'In Österreich **spricht man** Deutsch.', 'في النمسا يُتكلَّم بالألمانية.'],
      ['man kann … kaufen', 'يمكن الشراء', 'kann gekauft werden', '**Man kann** die Fahrkarte am Automaten **kaufen**.', 'يمكن شراء التذكرة من الآلة.'],
      ['man darf nicht', 'لا يُسمح', 'darf nicht … werden', 'Hier **darf man** nicht **rauchen**.', 'لا يُسمح بالتدخين هنا.'],
      ['ist zu bezahlen', 'يجب دفعه', 'muss bezahlt werden', 'Die Miete **ist** am Monatsanfang **zu bezahlen**.', 'يجب دفع الإيجار في بداية الشهر.'],
      ['lässt sich öffnen', 'يمكن فتحه', 'kann geöffnet werden', 'Die Tür **lässt sich** nicht **öffnen**.', 'الباب لا يمكن فتحه.'],
      ['ist essbar', 'صالح للأكل', 'kann gegessen werden', 'Dieser Pilz **ist** nicht **essbar**.', 'هذا الفطر غير صالح للأكل.']
    ],
    b2: [
      ['ist zu erreichen', 'يمكن الوصول إليه', 'kann erreicht werden', 'Das Büro **ist** telefonisch **zu erreichen**.', 'يمكن الوصول إلى المكتب بالهاتف.'],
      ['ist auszufüllen', 'يجب ملؤه', 'muss ausgefüllt werden', 'Das Formular **ist** vollständig **auszufüllen**.', 'يجب ملء الاستمارة كاملة.'],
      ['lässt sich erklären', 'يمكن تفسيره', 'kann erklärt werden', 'Das Phänomen **lässt sich** leicht **erklären**.', 'يمكن تفسير الظاهرة بسهولة.'],
      ['lässt sich vermeiden', 'يمكن تجنّبه', 'kann vermieden werden', 'Der Fehler **ließ sich** nicht **vermeiden**.', 'لم يكن ممكنًا تجنّب الخطأ.'],
      ['ist machbar', 'ممكن التنفيذ', 'kann gemacht werden', 'Das Projekt **ist** in drei Monaten **machbar**.', 'المشروع ممكن تنفيذه في ثلاثة أشهر.'],
      ['ist erreichbar', 'يمكن الوصول إليه', 'kann erreicht werden', 'Der Ort **ist** nur mit dem Boot **erreichbar**.', 'لا يمكن الوصول إلى المكان إلّا بالقارب.'],
      ['bekommt geschenkt', 'يُهدى إليه', 'wird ihm geschenkt', 'Sie **bekommt** zum Geburtstag ein Fahrrad **geschenkt**.', 'تُهدى إليها درّاجة في عيد ميلادها.'],
      ['ist nicht auszuhalten', 'لا يُطاق', 'kann nicht ausgehalten werden', 'Die Hitze **ist** kaum **auszuhalten**.', 'الحرارة بالكاد تُطاق.']
    ]
  },

  // [Alternative, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['man', 'فاعل عامّ', '**Man** repariert das Auto.', 'تُصلح السيارة.', '👥', 'Aktiv, 3. Person Singular'],
    ['sein + zu + Inf.', 'يجب / يمكن', 'Das **ist** leicht **zu** verstehen.', 'يمكن فهمه بسهولة.', '📌', 'müssen oder können'],
    ['sich lassen + Inf.', 'يمكن', 'Das **lässt sich** ändern.', 'يمكن تغييره.', '🔓', 'können'],
    ['-bar / -lich', 'صفة: يمكن', 'Das ist **machbar**.', 'هذا ممكن.', '🏷️', 'können'],
    ['bekommen + Part. II', 'يتلقّى', 'Er **bekommt** es **erklärt**.', 'يُشرح له.', '🎁', 'Dativ wird Subjekt'],
    ['gehören + Part. II', 'يجب (عامّية)', 'Das **gehört verboten**.', 'هذا يجب أن يُمنع.', '🗣️', 'umgangssprachlich: muss']
  ],
  praepHinweis: 'sein + zu قد تعني «يجب» أو «يمكن». sich lassen و -bar معناهما دائمًا «يمكن».',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Was bedeutet das?', ar: 'ماذا تعني الجملة؟', niveau: 'B2', items: [
      { s: 'Der Antrag ist bis Montag abzugeben.', o: ['muss abgegeben werden', 'kann abgegeben werden', 'wurde abgegeben'], a: 0, w: 'Frist ← müssen.' },
      { s: 'Der Text ist leicht zu verstehen.', o: ['kann verstanden werden', 'muss verstanden werden', 'wird verstanden'], a: 0, w: 'leicht ← können.' },
      { s: 'Die Tür lässt sich nicht schließen.', o: ['kann nicht geschlossen werden', 'darf nicht geschlossen werden', 'soll nicht geschlossen werden'], a: 0, w: 'sich lassen = können.' },
      { s: 'Das Handy ist nicht reparierbar.', o: ['kann nicht repariert werden', 'muss repariert werden', 'wird repariert'], a: 0, w: '-bar = können.' },
      { s: 'Die Hitze ist nicht auszuhalten.', o: ['kann nicht ausgehalten werden', 'muss ausgehalten werden', 'wird ausgehalten'], a: 0, w: 'nicht zu … = kann nicht.' },
      { s: 'Er bekommt das Paket geliefert.', o: ['Das Paket wird ihm geliefert.', 'Er liefert das Paket.', 'Das Paket muss geliefert werden.'], a: 0, w: 'bekommen-Passiv.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Bilde Adjektive auf -bar', ar: 'كوّن صفة بـ -bar', niveau: 'B2', items: [
      { s: 'Das Wasser kann man trinken. → Das Wasser ist ___.', a: ['trinkbar'], w: 'trinken ← trinkbar.' },
      { s: 'Den Brief kann man nicht lesen. → Der Brief ist nicht ___.', a: ['lesbar'], w: 'lesen ← lesbar.' },
      { s: 'Das Problem kann man lösen. → Das Problem ist ___.', a: ['lösbar'], w: 'lösen ← lösbar.' },
      { s: 'Den Plan kann man machen. → Der Plan ist ___.', a: ['machbar'], w: 'machen ← machbar.' },
      { s: 'Die Flasche kann man wieder verwenden. → Die Flasche ist ___.', a: ['wiederverwendbar'], w: 'wiederverwenden ← wiederverwendbar.' },
      { s: 'Den Pilz kann man essen. → Der Pilz ist ___.', a: ['essbar'], w: 'essen ← essbar.' }
    ] },
    { id: 'u3', typ: 'satzbau', titel: 'Bilde Sätze mit sich lassen und sein + zu', ar: 'رتّب الجمل مع sich lassen و sein + zu', niveau: 'B2', items: [
      { w: ['Das', 'Fenster', 'lässt', 'sich', 'nicht', 'öffnen'], p: '.', alt: [], ar: 'النافذة لا يمكن فتحها.', g: 'lässt sich … öffnen.' },
      { w: ['Die', 'Rechnung', 'ist', 'sofort', 'zu', 'bezahlen'], p: '.', alt: [['Sofort', 'ist', 'die', 'Rechnung', 'zu', 'bezahlen']], ar: 'يجب دفع الفاتورة فورًا.', g: 'ist … zu bezahlen.' },
      { w: ['Diese', 'Frage', 'lässt', 'sich', 'leicht', 'beantworten'], p: '.', alt: [['Leicht', 'lässt', 'sich', 'diese', 'Frage', 'beantworten']], ar: 'يمكن الإجابة عن هذا السؤال بسهولة.', g: 'lässt sich … beantworten.' },
      { w: ['Das', 'Formular', 'ist', 'online', 'auszufüllen'], p: '.', alt: [['Online', 'ist', 'das', 'Formular', 'auszufüllen']], ar: 'يجب ملء الاستمارة على الإنترنت.', g: 'trennbar: aus-zu-füllen.' },
      { w: ['Ich', 'habe', 'ein', 'Buch', 'geschenkt', 'bekommen'], p: '.', alt: [['Ein', 'Buch', 'habe', 'ich', 'geschenkt', 'bekommen']], ar: 'أُهدي إليّ كتاب.', g: 'bekommen-Passiv im Perfekt.' }
    ] },
    { id: 'u4', typ: 'luecke', titel: 'Forme um mit sein + zu', ar: 'حوّل إلى sein + zu', niveau: 'B2', items: [
      { s: 'Die Tür muss geschlossen werden. → Die Tür ist ___.', a: ['zu schließen'], w: 'zu + Infinitiv.' },
      { s: 'Das Problem kann gelöst werden. → Das Problem ist ___.', a: ['zu lösen'], w: 'zu lösen.' },
      { s: 'Das Formular muss ausgefüllt werden. → Das Formular ist ___.', a: ['auszufüllen'], w: 'trennbar: auszufüllen.' },
      { s: 'Der Termin muss eingehalten werden. → Der Termin ist ___.', a: ['einzuhalten'], w: 'einzuhalten.' },
      { s: 'Der Lärm kann nicht ertragen werden. → Der Lärm ist nicht ___.', a: ['zu ertragen'], w: 'untrennbar: zu ertragen.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Das Problem lässt sich leicht gelöst, wenn man ruhig bleibt.', f: 5, k: 'lösen,', w: 'sich lassen + Infinitiv.' },
      { s: 'Die Rechnung ist bis Freitag bezahlen, sonst kommt eine Mahnung.', f: 5, k: 'zu bezahlen,', w: 'sein + zu + Infinitiv.' },
      { s: 'Das Formular ist zu ausfüllen, bevor man den Termin bekommt.', f: 3, k: 'auszufüllen', w: 'trennbar: aus-zu-füllen.' },
      { s: 'Die Tür lässt nicht sich öffnen, sie ist kaputt.', f: 3, k: 'sich', w: 'lässt sich nicht öffnen.' },
      { s: 'Er ist zum Geburtstag ein Handy geschenkt bekommen.', f: 1, k: 'hat', w: 'bekommen ← Perfekt mit haben.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Hinweise für neue Studierende', ar: 'إرشادات للطلاب الجدد', niveau: 'B2', stimme: 'w',
      saetze: [
        'Herzlich willkommen an unserer Universität!',
        'Der Antrag auf einen Studierendenausweis **ist** bis Ende Oktober **abzugeben**.',
        'Das Formular **lässt sich** ganz einfach online **ausfüllen**.',
        'Das Sekretariat **ist** montags bis freitags von neun bis zwölf Uhr telefonisch **erreichbar**.',
        'Bei Fragen **kann man** sich auch per E-Mail an uns wenden.'
      ],
      fragen: [
        { s: 'Bis wann ist der Antrag abzugeben?', o: ['bis Ende Oktober', 'bis Ende September', 'bis Montag'], a: 0, w: 'bis Ende Oktober.' },
        { s: 'Was bedeutet „ist abzugeben“ hier?', o: ['muss abgegeben werden', 'kann abgegeben werden', 'wurde abgegeben'], a: 0, w: 'Frist ← müssen.' },
        { s: 'Wie kann man das Formular ausfüllen?', o: ['online', 'nur im Büro', 'per Post'], a: 0, w: 'online.' },
        { s: 'Wann ist das Sekretariat erreichbar?', o: ['Montag bis Freitag, 9 bis 12 Uhr', 'jeden Tag bis 18 Uhr', 'nur am Wochenende'], a: 0, w: 'montags bis freitags von neun bis zwölf.' }
      ] },
    { id: 'h2', titel: 'Ärger mit der Wohnung', ar: 'مشاكل في الشقة', niveau: 'B2', stimme: 'm',
      saetze: [
        'In meiner neuen Wohnung gibt es viele Probleme.',
        'Das Fenster im Bad **lässt sich** nicht richtig **schließen**.',
        'Der Lärm von der Straße **ist** in der Nacht kaum **auszuhalten**.',
        'Der Vermieter sagt, die Reparatur **ist** erst nächsten Monat **machbar**.',
        'Ich **habe** aber gestern einen neuen Termin **zugesagt bekommen**.'
      ],
      fragen: [
        { s: 'Welches Problem gibt es im Bad?', o: ['Das Fenster lässt sich nicht schließen.', 'Die Dusche ist kaputt.', 'Das Licht geht nicht.'], a: 0, w: 'lässt sich nicht schließen.' },
        { s: 'Was ist in der Nacht kaum auszuhalten?', o: ['der Lärm', 'die Hitze', 'die Kälte'], a: 0, w: 'Der Lärm.' },
        { s: 'Wann ist die Reparatur laut Vermieter machbar?', o: ['erst nächsten Monat', 'morgen', 'nächste Woche'], a: 0, w: 'erst nächsten Monat.' },
        { s: 'Was ist gestern passiert?', o: ['Er hat einen neuen Termin bekommen.', 'Das Fenster wurde repariert.', 'Er ist umgezogen.'], a: 0, w: 'zugesagt bekommen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Hier ___ man nicht parken.', o: ['darf', 'wird', 'ist'], a: 0, w: 'man + Modalverb.' },
    { typ: 'mc', s: 'Die Miete ist am Monatsanfang ___.', o: ['zu bezahlen', 'bezahlen', 'bezahlt zu'], a: 0, w: 'sein + zu.' },
    { typ: 'mc', s: 'Das Problem lässt sich leicht ___.', o: ['lösen', 'gelöst', 'zu lösen'], a: 0, w: 'sich lassen + Infinitiv.' },
    { typ: 'mc', s: 'Das Wasser kann man trinken. = Das Wasser ist ___.', o: ['trinkbar', 'trinklich', 'getrunken'], a: 0, w: 'trinkbar.' },
    { typ: 'mc', s: 'Das Formular ist bis morgen ___.', o: ['auszufüllen', 'zu ausfüllen', 'ausfüllen zu'], a: 0, w: 'trennbar: auszufüllen.' },
    { typ: 'mc', s: '„Der Text ist gut zu verstehen.“ bedeutet:', o: ['Er kann gut verstanden werden.', 'Er muss verstanden werden.', 'Er wird nie verstanden.'], a: 0, w: 'können.' },
    { typ: 'mc', s: '„Der Antrag ist sofort abzugeben.“ bedeutet:', o: ['Er muss sofort abgegeben werden.', 'Er kann abgegeben werden.', 'Er wurde abgegeben.'], a: 0, w: 'müssen.' },
    { typ: 'mc', s: 'Die Tür ___ sich nicht öffnen.', o: ['lässt', 'ist', 'wird'], a: 0, w: 'lässt sich.' },
    { typ: 'mc', s: 'Sie ___ ein Fahrrad geschenkt.', o: ['bekommt', 'wird', 'ist'], a: 0, w: 'bekommen-Passiv.' },
    { typ: 'mc', s: 'Welcher Satz hat dieselbe Bedeutung wie „Das kann nicht geändert werden“?', o: ['Das lässt sich nicht ändern.', 'Das ist zu ändern.', 'Das wird geändert.'], a: 0, w: 'sich lassen = können.' },
    { typ: 'mc', s: 'Die Schrift ist kaum ___.', o: ['lesbar', 'lesen', 'gelesen'], a: 0, w: 'lesbar.' },
    { typ: 'mc', s: 'In Ägypten ___ man Arabisch.', o: ['spricht', 'wird gesprochen', 'ist zu sprechen'], a: 0, w: 'man + Aktiv.' },
    { typ: 'luecke', s: 'Der Termin ist unbedingt ___. (einhalten)', a: ['einzuhalten'], w: 'einzuhalten.' },
    { typ: 'luecke', s: 'Das Fenster lässt sich nicht ___. (öffnen)', a: ['öffnen'], w: 'Infinitiv.' },
    { typ: 'luecke', s: 'Der Fehler ___ sich nicht vermeiden. (lassen, Präteritum)', a: ['ließ'], w: 'lassen ← ließ.' },
    { typ: 'luecke', s: 'Das Projekt ist ___. (machen + bar)', a: ['machbar'], w: 'machbar.' },
    { typ: 'luecke', s: 'Die Hitze ist kaum ___. (ertragen)', a: ['zu ertragen'], w: 'zu ertragen.' },
    { typ: 'luecke', s: 'Ich habe die Regel gut erklärt ___. (bekommen)', a: ['bekommen'], w: 'Perfekt: bekommen.' },
    { typ: 'luecke', s: 'Das Büro ist telefonisch ___. (erreichen)', a: ['zu erreichen'], w: 'zu erreichen.' },
    { typ: 'luecke', s: 'Diesen Pilz kann man nicht essen. Er ist nicht ___.', a: ['essbar'], w: 'essbar.' }
  ]
};
