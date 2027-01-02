/* Grammatiktrainer – Modul Formen mit Passivbedeutung (C1)
   sein + zu + Infinitiv (Notwendigkeit/Möglichkeit), sich lassen + Infinitiv, Adjektive auf -bar / -lich / -abel, bekommen / erhalten / kriegen + Partizip II,
   gehören + Partizip II (umgangssprachlich), es gibt … zu, Funktionsverbgefüge mit Passivsinn (zur Anwendung kommen, Zustimmung finden, in Kritik geraten), Partizip mit zu (die zu lösende Aufgabe) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['c1-passivbedeutung'] = {
  id: 'c1-passivbedeutung', titel: 'Formen mit Passivbedeutung', ar: 'صيغ بمعنى المبني للمجهول', niveau: 'C1',
  intro: 'في النصوص الرسمية والعلمية كثيرًا ما نجد صيغًا ليست «Passiv» من حيث الشكل، لكنّ معناها مجهول: Der Antrag ist bis Montag abzugeben (= يجب أن يُقدَّم)، Das lässt sich ändern (= يمكن أن يُغيَّر)، Das Wasser ist trinkbar (= يمكن أن يُشرب). معرفة هذه الصيغ ضرورية لفهم نصوص C1 ولكتابة أسلوب متنوّع.',
  tabVerben: ['🧩', 'الصيغ'],
  tabPraep: ['🔁', 'التحويل'],
  verbenTitel: 'Wichtige Ausdrücke mit Passivbedeutung',
  verbenAr: 'تعبيرات مهمّة بمعنى المجهول',
  verbenText: 'العمود الثالث: المعنى بالمجهول.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن تعبير',
  praepTitel: 'Umformung ins Passiv',
  praepAr: 'التحويل إلى المجهول',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى الصيغ التي معناها مبني للمجهول. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'sein + zu + Infinitiv', ar: 'sein + zu + مصدر', svg: '',
      text: 'معناه: يجب أن يُفعل (muss … werden) أو يمكن أن يُفعل (kann … werden). السياق يحدّد المعنى. مع nicht غالبًا بمعنى «لا يمكن».',
      bsp: [['Der Ausweis **ist** immer **mitzubringen**.', 'يجب إحضار الهويّة دائمًا.'],
            ['Der Lärm **ist** kaum **zu ertragen**.', 'الضوضاء لا تكاد تُحتمل.']] },
    { titel: 'sich lassen + Infinitiv', ar: 'sich lassen + مصدر', svg: '',
      text: 'معناه: يمكن أن يُفعل (kann … werden). الفاعل هو الشيء، وsich في Akkusativ.',
      bsp: [['Das Fenster **lässt sich** nicht **öffnen**.', 'النافذة لا يمكن فتحها.'],
            ['Der Text **ließ sich** gut **übersetzen**.', 'كان من السهل ترجمة النص.']] },
    { titel: 'Adjektive auf -bar, -lich, -abel', ar: 'صفات تنتهي بـ -bar و-lich و-abel', svg: '',
      text: 'هذه الصفات معناها: يمكن أن يُفعل. machbar = يمكن فعله، lesbar = مقروء، unverständlich = لا يمكن فهمه، akzeptabel = مقبول.',
      bsp: [['Der Plan ist **machbar**.', 'الخطّة قابلة للتنفيذ.'],
            ['Seine Schrift ist kaum **lesbar**.', 'خطّه بالكاد يُقرأ.'],
            ['Das Angebot ist **akzeptabel**.', 'العرض مقبول.']] },
    { titel: 'bekommen / erhalten + Partizip II', ar: 'bekommen وerhalten + التصريف الثالث', svg: '',
      text: 'مجهول Dativ: الشخص الذي يتلقّى الشيء يصبح فاعلًا. Man schenkt ihr Blumen → Sie bekommt Blumen geschenkt. erhalten أرسمى، وkriegen عامّي.',
      bsp: [['Er **bekommt** das Essen **gebracht**.', 'يُحضَر له الطعام.'],
            ['Die Mitarbeiter **erhalten** die Kosten **erstattet**.', 'تُعاد للموظّفين التكاليف.']] },
    { titel: 'Funktionsverbgefüge mit Passivsinn', ar: 'تراكيب فعلية بمعنى المجهول', svg: '',
      text: 'في اللغة الرسمية: zur Anwendung kommen (= angewendet werden)، Zustimmung finden (= zugestimmt werden)، in Kritik geraten (= kritisiert werden)، zur Diskussion stehen (= diskutiert werden)، Beachtung finden (= beachtet werden).',
      bsp: [['Die neue Methode **kommt** ab Mai **zur Anwendung**.', 'الطريقة الجديدة تُطبَّق من مايو.'],
            ['Der Vorschlag **fand** breite **Zustimmung**.', 'لقي الاقتراح موافقة واسعة.'],
            ['Der Minister **geriet in Kritik**.', 'تعرّض الوزير للانتقاد.']] }
  ],

  tabellen: [
    { titel: 'Vom Passiv zur Alternative', ar: 'من المجهول إلى البديل',
      kopf: ['Passiv mit Modalverb', 'Alternative', 'Bedeutung'],
      zeilen: [['Das muss erledigt werden.', 'Das ist zu erledigen.', 'Notwendigkeit'], ['Das kann erledigt werden.', 'Das lässt sich erledigen.', 'Möglichkeit'], ['Das kann erledigt werden.', 'Das ist erledigbar.', 'Möglichkeit'], ['Das kann nicht verstanden werden.', 'Das ist unverständlich.', 'Unmöglichkeit'], ['Ihm wird das Paket geschickt.', 'Er bekommt das Paket geschickt.', 'Dativ-Passiv'], ['Die Regel wird angewendet.', 'Die Regel kommt zur Anwendung.', 'gehoben']] },
    { titel: 'Partizip mit zu (Attribut)', ar: 'التصريف مع zu كصفة',
      kopf: ['Relativsatz', 'Partizipialattribut'],
      zeilen: [['die Aufgabe, die gelöst werden muss', 'die zu lösende Aufgabe'], ['ein Problem, das nicht unterschätzt werden darf', 'ein nicht zu unterschätzendes Problem'], ['die Kosten, die bezahlt werden müssen', 'die zu bezahlenden Kosten'], ['ein Ziel, das erreicht werden kann', 'ein zu erreichendes Ziel']] }
  ],

  // [Ausdruck, Arabisch, Passiv-Bedeutung, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['man + Verb', 'يُفعل (عام)', 'wird … gemacht', '**Man** spricht hier Deutsch.', 'هنا يُتحدَّث بالألمانية.'],
      ['können + Passiv', 'يمكن أن يُفعل', 'kann … werden', 'Das Auto **kann** repariert **werden**.', 'السيارة يمكن إصلاحها.'],
      ['müssen + Passiv', 'يجب أن يُفعل', 'muss … werden', 'Die Rechnung **muss** bezahlt **werden**.', 'يجب دفع الفاتورة.'],
      ['möglich', 'ممكن', '—', 'Eine Reparatur ist **möglich**.', 'الإصلاح ممكن.'],
      ['verständlich', 'مفهوم', 'kann verstanden werden', 'Die Erklärung ist **verständlich**.', 'الشرح مفهوم.'],
      ['essbar', 'صالح للأكل', 'kann gegessen werden', 'Diese Pilze sind nicht **essbar**.', 'هذا الفطر غير صالح للأكل.']
    ],
    b2: [
      ['ist zu + Infinitiv', 'يجب / يمكن أن يُفعل', 'muss / kann … werden', 'Die Gebühr **ist** im Voraus **zu bezahlen**.', 'يجب دفع الرسوم مقدّمًا.'],
      ['lässt sich + Infinitiv', 'يمكن أن يُفعل', 'kann … werden', 'Der Termin **lässt sich** verschieben.', 'يمكن تأجيل الموعد.'],
      ['bekommen + Partizip II', 'يُفعل له', 'ihm wird … gemacht', 'Sie **bekam** einen Preis **verliehen**.', 'مُنحت جائزة.'],
      ['zur Anwendung kommen', 'يُطبَّق', 'wird angewendet', 'Das Gesetz **kommt** ab Januar **zur Anwendung**.', 'القانون يُطبَّق من يناير.'],
      ['Zustimmung finden', 'يلقى موافقة', 'wird zugestimmt', 'Der Plan **fand** keine **Zustimmung**.', 'لم تلقَ الخطّة موافقة.'],
      ['in Kritik geraten', 'يتعرّض للانتقاد', 'wird kritisiert', 'Die Firma **geriet** wegen der Preise **in Kritik**.', 'تعرّضت الشركة للانتقاد بسبب الأسعار.'],
      ['zur Diskussion stehen', 'يكون محلّ نقاش', 'wird diskutiert', 'Zwei Vorschläge **stehen zur Diskussion**.', 'اقتراحان محلّ نقاش.'],
      ['Beachtung finden', 'يلقى اهتمامًا', 'wird beachtet', 'Die Studie **fand** große **Beachtung**.', 'لقيت الدراسة اهتمامًا كبيرًا.']
    ]
  },

  // [Form, Arabisch, Beispiel, Beispiel AR, Symbol, Bedeutung]
  praep: [
    ['sein + zu', 'sein + zu', 'Die Tür ist abzuschließen.', 'يجب إغلاق الباب بالمفتاح.', '📋', 'muss / kann … werden'],
    ['sich lassen', 'sich lassen', 'Das lässt sich reparieren.', 'يمكن إصلاح ذلك.', '🔧', 'kann … werden'],
    ['-bar', '-bar', 'Das ist waschbar.', 'هذا قابل للغسل.', '🧺', 'kann … werden'],
    ['un-…-lich', 'un-…-lich', 'Das ist unbegreiflich.', 'هذا لا يُصدَّق / لا يُفهم.', '❓', 'kann nicht … werden'],
    ['bekommen + Partizip', 'bekommen + تصريف ثالث', 'Er bekommt es erklärt.', 'يُشرح له ذلك.', '🎁', 'Dativ-Passiv'],
    ['Funktionsverbgefüge', 'تركيب فعلي', 'Das steht zur Debatte.', 'هذا محلّ نقاش.', '🏛️', 'gehobenes Passiv']
  ],
  praepHinweis: 'انتبه: Das ist zu machen قد تعني «يجب» أو «يمكن». Die Hausaufgaben sind bis morgen zu machen = يجب. Das ist leicht zu machen = يمكن بسهولة. كلمات مثل leicht / kaum / nicht تدلّ غالبًا على معنى الإمكان.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Was bedeutet der Satz?', ar: 'ماذا تعني الجملة؟', niveau: 'C1', items: [
      { s: 'Der Antrag ist bis Freitag einzureichen.', o: ['Er muss bis Freitag eingereicht werden.', 'Er kann eingereicht werden.', 'Er wurde eingereicht.'], a: 0, w: 'Frist: Notwendigkeit.' },
      { s: 'Der Fehler lässt sich leicht beheben.', o: ['Er kann leicht behoben werden.', 'Er muss behoben werden.', 'Er wurde behoben.'], a: 0, w: 'sich lassen: Möglichkeit.' },
      { s: 'Die Schrift ist unleserlich.', o: ['Sie kann nicht gelesen werden.', 'Sie muss gelesen werden.', 'Sie ist sehr schön.'], a: 0, w: 'un-…-lich.' },
      { s: 'Sie bekam die Kosten erstattet.', o: ['Man erstattete ihr die Kosten.', 'Sie erstattete die Kosten.', 'Sie musste die Kosten bezahlen.'], a: 0, w: 'Dativ-Passiv.' },
      { s: 'Das Thema steht zur Diskussion.', o: ['Das Thema wird diskutiert.', 'Das Thema ist beendet.', 'Das Thema ist verboten.'], a: 0, w: 'zur Diskussion stehen.' },
      { s: 'Der Lärm ist kaum zu ertragen.', o: ['Er kann kaum ertragen werden.', 'Er muss ertragen werden.', 'Er ist angenehm.'], a: 0, w: 'kaum: Möglichkeit.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Welche Form passt?', ar: 'أيّ صيغة مناسبة؟', niveau: 'C1', items: [
      { s: 'Der Vertrag kann gekündigt werden. = Der Vertrag ist ___.', o: ['kündbar', 'gekündigt', 'kündigend'], a: 0, w: '-bar.' },
      { s: 'Man kann das nicht beschreiben. = Das ist ___.', o: ['unbeschreiblich', 'beschreibbar', 'beschrieben'], a: 0, w: 'un-…-lich.' },
      { s: 'Die Methode wird angewendet. = Die Methode kommt zur ___.', o: ['Anwendung', 'Verwendung', 'Wendung'], a: 0, w: 'zur Anwendung kommen.' },
      { s: 'Man kritisiert den Politiker. = Der Politiker gerät in ___.', o: ['Kritik', 'Kritiker', 'Kritisierung'], a: 0, w: 'in Kritik geraten.' },
      { s: 'die Aufgabe, die gelöst werden muss = die ___ Aufgabe', o: ['zu lösende', 'gelöste', 'lösende'], a: 0, w: 'Partizip I mit zu.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Forme um', ar: 'حوّل', niveau: 'C1', items: [
      { s: 'Der Müll muss getrennt werden. → Der Müll ist zu ___.', a: ['trennen'], w: 'zu trennen.' },
      { s: 'Das Problem kann gelöst werden. → Das Problem lässt sich ___.', a: ['lösen'], w: 'lösen.' },
      { s: 'Das Material kann recycelt werden. → Das Material ist recycel___.', a: ['bar'], w: 'recycelbar.' },
      { s: 'Man schickt ihm die Unterlagen. → Er ___ die Unterlagen geschickt.', a: ['bekommt'], w: 'bekommt.' },
      { s: 'Der Vorschlag wurde beachtet. → Der Vorschlag fand ___.', a: ['Beachtung'], w: 'Beachtung finden.' },
      { s: 'die Kosten, die bezahlt werden müssen → die zu ___ Kosten', a: ['bezahlenden'], w: 'zu bezahlenden.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'C1', items: [
      { w: ['Die', 'Gebühr', 'ist', 'sofort', 'zu', 'bezahlen'], p: '.', alt: [], ar: 'يجب دفع الرسوم فورًا.', g: 'sein + zu.' },
      { w: ['Der', 'Termin', 'lässt', 'sich', 'nicht', 'verschieben'], p: '.', alt: [], ar: 'الموعد لا يمكن تأجيله.', g: 'sich lassen.' },
      { w: ['Sie', 'bekam', 'einen', 'Preis', 'verliehen'], p: '.', alt: [], ar: 'مُنحت جائزة.', g: 'bekommen-Passiv.' },
      { w: ['Das', 'neue', 'Gesetz', 'kommt', 'bald', 'zur', 'Anwendung'], p: '.', alt: [], ar: 'القانون الجديد سيُطبَّق قريبًا.', g: 'Funktionsverbgefüge.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'أين الخطأ؟', niveau: 'C1', items: [
      { s: 'Das Formular ist bis Montag auszufüllt.', f: 5, k: 'auszufüllen.', w: 'sein + zu + Infinitiv.' },
      { s: 'Der Fehler lässt sich leicht korrigiert.', f: 5, k: 'korrigieren.', w: 'sich lassen + Infinitiv.' },
      { s: 'Er wurde die Kosten erstattet.', f: 1, k: 'bekam', w: 'bekommen + Partizip II.' },
      { s: 'Der Plan fand keine Zustimmen.', f: 4, k: 'Zustimmung.', w: 'Zustimmung finden.' },
      { s: 'Das ist eine zu lösenden Aufgabe.', f: 4, k: 'lösende', w: 'eine zu lösende Aufgabe.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Hinweise zur Anmeldung', ar: 'إرشادات التسجيل', niveau: 'C1', stimme: 'w',
      saetze: [
        'Die Anmeldung zum Sprachkurs ist bis zum 15. März online vorzunehmen.',
        'Der Kursbeitrag ist vor Kursbeginn zu überweisen.',
        'Ein Rücktritt lässt sich bis eine Woche vor Kursbeginn kostenlos durchführen.',
        'Teilnehmende, die krank werden, bekommen den Beitrag teilweise erstattet.',
        'Ab diesem Semester kommt außerdem eine neue Lernplattform zur Anwendung.'
      ],
      fragen: [
        { s: 'Wie muss man sich anmelden?', o: ['online', 'persönlich', 'telefonisch'], a: 0, w: 'online vorzunehmen.' },
        { s: 'Wann muss der Beitrag bezahlt werden?', o: ['vor Kursbeginn', 'nach dem Kurs', 'am 15. März'], a: 0, w: 'vor Kursbeginn.' },
        { s: 'Bis wann kann man kostenlos zurücktreten?', o: ['bis eine Woche vor Kursbeginn', 'bis zum letzten Tag', 'gar nicht'], a: 0, w: 'lässt sich … durchführen.' },
        { s: 'Was ist neu in diesem Semester?', o: ['eine Lernplattform', 'ein neuer Lehrer', 'ein höherer Beitrag'], a: 0, w: 'zur Anwendung.' }
      ] },
    { id: 'h2', titel: 'Kritik an einer Reform', ar: 'انتقاد لإصلاح', niveau: 'C1', stimme: 'm',
      saetze: [
        'Die geplante Schulreform ist in die Kritik geraten.',
        'Viele Eltern halten die neuen Stundenpläne für kaum umsetzbar.',
        'Der Vorschlag der Lehrergewerkschaft hat dagegen breite Zustimmung gefunden.',
        'Ob die Reform sich noch ändern lässt, ist unklar.',
        'Im nächsten Monat steht das Thema erneut zur Diskussion.'
      ],
      fragen: [
        { s: 'Was ist mit der Schulreform passiert?', o: ['Sie wird kritisiert.', 'Sie wurde gelobt.', 'Sie ist beendet.'], a: 0, w: 'in die Kritik geraten.' },
        { s: 'Was denken viele Eltern über die Stundenpläne?', o: ['Sie sind kaum umsetzbar.', 'Sie sind sehr gut.', 'Sie sind zu kurz.'], a: 0, w: 'kaum umsetzbar.' },
        { s: 'Welcher Vorschlag wurde unterstützt?', o: ['der Vorschlag der Lehrergewerkschaft', 'der Vorschlag der Regierung', 'kein Vorschlag'], a: 0, w: 'Zustimmung gefunden.' },
        { s: 'Was passiert im nächsten Monat?', o: ['Das Thema wird wieder diskutiert.', 'Die Reform beginnt.', 'Die Schulen schließen.'], a: 0, w: 'zur Diskussion.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Die Tür ist nachts ___.', o: ['abzuschließen', 'abschließen', 'abgeschlossen zu'], a: 0, w: 'sein + zu.' },
    { typ: 'mc', s: 'Das Problem lässt sich nicht ___.', o: ['lösen', 'gelöst', 'zu lösen'], a: 0, w: 'Infinitiv ohne zu.' },
    { typ: 'mc', s: 'Dieses Wasser ist nicht ___.', o: ['trinkbar', 'getrunken', 'trinklich'], a: 0, w: '-bar.' },
    { typ: 'mc', s: 'Das Ergebnis ist ___. (kann nicht erklärt werden)', o: ['unerklärlich', 'erklärbar', 'erklärt'], a: 0, w: 'un-…-lich.' },
    { typ: 'mc', s: 'Er ___ die Haare geschnitten.', o: ['bekommt', 'wird', 'ist'], a: 0, w: 'bekommen + Partizip.' },
    { typ: 'mc', s: '„wird angewendet“ = ___', o: ['kommt zur Anwendung', 'findet Anwendung zu', 'steht zur Anwendung'], a: 0, w: 'zur Anwendung kommen.' },
    { typ: 'mc', s: '„wird kritisiert“ = ___', o: ['gerät in Kritik', 'findet Kritik', 'kommt zur Kritik'], a: 0, w: 'in Kritik geraten.' },
    { typ: 'mc', s: '„wird diskutiert“ = ___', o: ['steht zur Diskussion', 'gerät in Diskussion', 'bekommt Diskussion'], a: 0, w: 'zur Diskussion stehen.' },
    { typ: 'mc', s: 'das Problem, das nicht unterschätzt werden darf = das nicht ___ Problem', o: ['zu unterschätzende', 'unterschätzte', 'unterschätzbar'], a: 0, w: 'zu + Partizip I.' },
    { typ: 'mc', s: 'Der Plan ist ___. (kann gemacht werden)', o: ['machbar', 'gemacht', 'machlich'], a: 0, w: 'machbar.' },
    { typ: 'mc', s: 'Die Preise sind ___. (können akzeptiert werden)', o: ['akzeptabel', 'akzeptierbar', 'akzeptiert'], a: 0, w: '-abel.' },
    { typ: 'mc', s: 'Die Hausaufgaben sind bis morgen zu machen. Bedeutung:', o: ['müssen gemacht werden', 'können gemacht werden', 'wurden gemacht'], a: 0, w: 'Frist.' },
    { typ: 'luecke', s: 'Die Rechnung ist sofort zu ___. (bezahlen)', a: ['bezahlen'], w: 'zu bezahlen.' },
    { typ: 'luecke', s: 'Das Fenster ___ sich nicht schließen.', a: ['lässt'], w: 'lässt.' },
    { typ: 'luecke', s: 'Das Gerät ist leicht bedien___.', a: ['bar'], w: 'bedienbar.' },
    { typ: 'luecke', s: 'Sie ___ das Paket nach Hause gebracht. (Präteritum, bekommen)', a: ['bekam'], w: 'bekam.' },
    { typ: 'luecke', s: 'Das Projekt hat große ___ gefunden. (= wurde beachtet)', a: ['Beachtung'], w: 'Beachtung.' },
    { typ: 'luecke', s: 'Die Regel kommt ab Mai zur ___.', a: ['Anwendung'], w: 'Anwendung.' },
    { typ: 'luecke', s: 'Der Vorschlag hat ___ gefunden. (= man hat zugestimmt)', a: ['Zustimmung'], w: 'Zustimmung.' },
    { typ: 'luecke', s: 'die Fragen, die beantwortet werden müssen → die zu ___ Fragen', a: ['beantwortenden'], w: 'zu beantwortenden.' }
  ]
};
