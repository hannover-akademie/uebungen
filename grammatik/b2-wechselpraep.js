/* Grammatiktrainer – Modul Wechselpräpositionen (B2)
   Wiederholung Wo?/Wohin?, temporal immer Dativ, übertragene Bedeutung (feste Kasus bei Verben/Nomen), feste Wendungen */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-wechselpraep'] = {
  id: 'b2-wechselpraep', titel: 'Wechselpräpositionen', ar: 'حروف الجرّ المتغيّرة', niveau: 'B2',
  intro: 'نعرف من A2 القاعدة: أين؟ ← Dativ، إلى أين؟ ← Akkusativ. في B2 نتعلّم الحالات الأخرى: حروف الجرّ المتغيّرة مع الزمن (دائمًا Dativ)، ومع الأفعال والأسماء الثابتة (لا نسأل أين؟)، وفي التعبيرات الثابتة.',
  tabVerben: ['🔗', 'أفعال وتعبيرات'],
  tabPraep: ['📍', 'الحروف التسعة'],
  verbenTitel: 'Feste Verbindungen mit Wechselpräpositionen',
  verbenAr: 'أفعال وأسماء ثابتة مع حرف جرّ متغيّر',
  verbenText: 'العمود الثالث يبيّن الحالة: A = Akkusativ، D = Dativ. هذه الحالة ثابتة، لا نسأل أين؟',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Die neun Wechselpräpositionen',
  praepAr: 'الحروف التسعة ومعانيها',
  praepSvg: 'wo-wohin',
  hoerenInfo: 'استمع إلى النص، وانتبه: هل حرف الجرّ للمكان، أم للزمن، أم جزء من تعبير ثابت؟ ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Wiederholung: Wo? und Wohin?', ar: 'مراجعة: أين؟ وإلى أين؟', svg: 'wo-wohin',
      text: 'في المكان: أين؟ ← Dativ. إلى أين؟ (حركة إلى مكان جديد) ← Akkusativ.',
      bsp: [['Das Bild hängt **an der** Wand.', 'الصورة معلّقة على الحائط.'],
            ['Ich hänge das Bild **an die** Wand.', 'أعلّق الصورة على الحائط.']] },
    { titel: 'Zeit: immer Dativ', ar: 'الزمن: دائمًا Dativ', svg: 'temp-um-am-im',
      text: 'عندما تدلّ in و an و vor و zwischen على الزمن، نستخدم دائمًا Dativ.',
      bsp: [['**Vor dem** Essen wasche ich mir die Hände.', 'قبل الأكل أغسل يديّ.'],
            ['**In der** Nacht hat es geschneit.', 'في الليل نزل الثلج.'],
            ['**Zwischen den** Feiertagen ist das Büro geschlossen.', 'بين أيّام العطل المكتب مغلق.']] },
    { titel: 'Verben mit fester Präposition', ar: 'أفعال مع حرف جرّ ثابت', svg: 'verb-praep',
      text: 'مع الأفعال الثابتة لا نسأل أين؟ أو إلى أين؟. الحالة ثابتة ونحفظها مع الفعل. مع auf و über غالبًا Akkusativ.',
      bsp: [['Ich denke oft **an meine** Familie. (an + A)', 'أفكّر كثيرًا في عائلتي.'],
            ['Sie nimmt **an dem** Kurs teil. (an + D)', 'تشارك في الدورة.'],
            ['Wir warten **auf den** Bus. (auf + A)', 'ننتظر الحافلة.'],
            ['Er hat Angst **vor dem** Hund. (vor + D)', 'يخاف من الكلب.']] },
    { titel: 'Nomen und Adjektive mit fester Präposition', ar: 'أسماء وصفات مع حرف جرّ ثابت', svg: '',
      text: 'كثير من الأسماء والصفات لها حرف جرّ ثابت مع حالة ثابتة.',
      bsp: [['das Interesse **an der** Kunst (an + D)', 'الاهتمام بالفنّ'],
            ['stolz **auf den** Sohn (auf + A)', 'فخور بالابن'],
            ['die Diskussion **über das** Thema (über + A)', 'النقاش حول الموضوع']] },
    { titel: 'Feste Wendungen', ar: 'تعبيرات ثابتة', svg: '',
      text: 'في اللغة الرسمية وفي امتحان B2 نجد تعبيرات ثابتة كثيرة مع الحروف المتغيّرة.',
      bsp: [['Das kommt nicht **in Frage**.', 'هذا غير وارد.'],
            ['Er steht **unter Druck**.', 'هو تحت الضغط.'],
            ['Wir müssen das **in Kauf nehmen**.', 'يجب أن نتقبّل ذلك.'],
            ['Das Thema steht **zur Diskussion**.', 'الموضوع مطروح للنقاش.']] }
  ],

  tabellen: [
    { titel: 'Drei Gebrauchsweisen', ar: 'ثلاثة استعمالات',
      kopf: ['Gebrauch', 'Kasus', 'Beispiel'],
      zeilen: [['Ort: Wo?', 'Dativ', 'Er sitzt auf dem Stuhl.'], ['Richtung: Wohin?', 'Akkusativ', 'Er setzt sich auf den Stuhl.'], ['Zeit', 'Dativ', 'vor dem Kurs, in der Pause, am Abend'], ['feste Verbindung', 'fest (lernen!)', 'warten auf + A, teilnehmen an + D']] },
    { titel: 'auf und über: meistens Akkusativ', ar: 'auf و über: غالبًا Akkusativ',
      kopf: ['Präposition', 'Kasus', 'Beispiele'],
      zeilen: [['auf', 'meist A', 'warten auf, sich freuen auf, achten auf, stolz auf'], ['über', 'immer A', 'sprechen über, sich ärgern über, sich freuen über'], ['an', 'A oder D', 'denken an + A, teilnehmen an + D'], ['vor', 'immer D', 'Angst vor, warnen vor, schützen vor'], ['in', 'A oder D', 'sich verlieben in + A, sich irren in + D'], ['unter', 'meist D', 'leiden unter, verstehen unter']] }
  ],

  // [Verb/Nomen, Arabisch, Präposition + Kasus, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['denken an', 'يفكّر في', 'an + A', 'Ich **denke** oft **an** meine Kindheit.', 'أفكّر كثيرًا في طفولتي.'],
      ['warten auf', 'ينتظر', 'auf + A', 'Wir **warten auf** den Zug.', 'ننتظر القطار.'],
      ['sich freuen auf', 'يتطلّع إلى', 'auf + A', 'Ich **freue mich auf** den Urlaub.', 'أتطلّع إلى الإجازة.'],
      ['sprechen über', 'يتكلّم عن', 'über + A', 'Wir **sprechen über** das Wetter.', 'نتكلّم عن الطقس.'],
      ['Angst haben vor', 'يخاف من', 'vor + D', 'Sie **hat Angst vor** der Prüfung.', 'تخاف من الامتحان.'],
      ['teilnehmen an', 'يشارك في', 'an + D', 'Er **nimmt an** dem Kurs **teil**.', 'يشارك في الدورة.']
    ],
    b2: [
      ['sich verlieben in', 'يقع في حبّ', 'in + A', 'Er hat **sich in** seine Kollegin **verliebt**.', 'وقع في حبّ زميلته.'],
      ['sich irren in', 'يخطئ في', 'in + D', 'Du **irrst dich in** der Adresse.', 'أنت مخطئ في العنوان.'],
      ['leiden unter', 'يعاني من', 'unter + D', 'Viele Menschen **leiden unter** Stress.', 'كثير من الناس يعانون من التوتّر.'],
      ['verstehen unter', 'يقصد بـ', 'unter + D', 'Was **verstehst** du **unter** Glück?', 'ماذا تقصد بالسعادة؟'],
      ['warnen vor', 'يحذّر من', 'vor + D', 'Die Polizei **warnt vor** Betrügern.', 'الشرطة تحذّر من المحتالين.'],
      ['achten auf', 'ينتبه إلى', 'auf + A', 'Bitte **achten** Sie **auf** Ihr Gepäck.', 'من فضلك انتبه إلى أمتعتك.'],
      ['sich ärgern über', 'يغضب من', 'über + A', 'Ich **ärgere mich über** den Lärm.', 'أنا غاضب من الضجيج.'],
      ['zweifeln an', 'يشكّ في', 'an + D', 'Ich **zweifle an** seiner Ehrlichkeit.', 'أشكّ في صدقه.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['in', 'في / داخل', 'Wir sind **im** Kino. – Wir gehen **ins** Kino.', 'نحن في السينما. – نذهب إلى السينما.', '📦', 'Zeit: in der Nacht, im Mai'],
    ['an', 'على (جانبيًّا) / عند', 'Das Bild hängt **an der** Wand.', 'الصورة على الحائط.', '🖼️', 'Zeit: am Montag, am Abend'],
    ['auf', 'على (فوق ملامس)', 'Das Buch liegt **auf dem** Tisch.', 'الكتاب على الطاولة.', '📚', 'fest: meist + A'],
    ['über', 'فوق (غير ملامس)', 'Die Lampe hängt **über dem** Tisch.', 'المصباح فوق الطاولة.', '💡', 'fest: immer + A'],
    ['unter', 'تحت', 'Die Katze liegt **unter dem** Bett.', 'القطّة تحت السرير.', '🐈', 'fest: meist + D'],
    ['vor', 'أمام / قبل', 'Das Auto steht **vor dem** Haus.', 'السيارة أمام البيت.', '🚗', 'Zeit: vor dem Essen'],
    ['hinter', 'خلف', 'Der Garten liegt **hinter dem** Haus.', 'الحديقة خلف البيت.', '🌳', 'nur Ort'],
    ['neben', 'بجانب', 'Er sitzt **neben** mir.', 'يجلس بجانبي.', '👥', 'nur Ort'],
    ['zwischen', 'بين', 'Die Bank liegt **zwischen der** Post und dem Café.', 'البنك بين البريد والمقهى.', '↔️', 'Zeit: zwischen 8 und 9 Uhr']
  ],
  praepHinweis: 'المكان: أين؟ ← Dativ، إلى أين؟ ← Akkusativ. الزمن: دائمًا Dativ. الأفعال الثابتة: نحفظ الحالة مع الفعل.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Ort, Richtung oder Zeit?', ar: 'مكان أم اتّجاه أم زمن؟', niveau: 'B2', items: [
      { s: 'Ich lege das Buch auf ___ Tisch.', o: ['den', 'dem'], a: 0, w: 'Wohin? ← Akkusativ.' },
      { s: 'Das Buch liegt auf ___ Tisch.', o: ['dem', 'den'], a: 0, w: 'Wo? ← Dativ.' },
      { s: 'Vor ___ Unterricht trinke ich einen Kaffee.', o: ['dem', 'den'], a: 0, w: 'Zeit ← Dativ.' },
      { s: 'In ___ Woche habe ich viel zu tun.', o: ['dieser', 'diese'], a: 0, w: 'Zeit ← Dativ.' },
      { s: 'Wir fahren an ___ Meer.', o: ['das', 'dem'], a: 0, w: 'Wohin? ← Akkusativ.' },
      { s: 'Zwischen ___ Terminen habe ich eine Pause.', o: ['den', 'die'], a: 0, w: 'Zeit ← Dativ Plural.' },
      { s: 'Die Kinder laufen in ___ Garten. (sie kommen aus dem Haus)', o: ['den', 'dem'], a: 0, w: 'Richtung ← Akkusativ.' },
      { s: 'Die Kinder spielen in ___ Garten.', o: ['dem', 'den'], a: 0, w: 'Wo? ← Dativ.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Feste Verbindungen: A oder D?', ar: 'التعبيرات الثابتة: A أم D؟', niveau: 'B2', items: [
      { s: 'Ich denke oft an ___ Großmutter.', o: ['meine', 'meiner'], a: 0, w: 'denken an + A.' },
      { s: 'Sie nimmt an ___ Konferenz teil.', o: ['der', 'die'], a: 0, w: 'teilnehmen an + D.' },
      { s: 'Wir freuen uns auf ___ Wochenende.', o: ['das', 'dem'], a: 0, w: 'sich freuen auf + A.' },
      { s: 'Er hat Angst vor ___ Zahnarzt.', o: ['dem', 'den'], a: 0, w: 'Angst vor + D.' },
      { s: 'Viele leiden unter ___ Hitze.', o: ['der', 'die'], a: 0, w: 'leiden unter + D.' },
      { s: 'Ich ärgere mich über ___ Verspätung.', o: ['die', 'der'], a: 0, w: 'sich ärgern über + A.' },
      { s: 'Er hat sich in ___ Nachbarin verliebt.', o: ['die', 'der'], a: 0, w: 'sich verlieben in + A.' },
      { s: 'Ich zweifle an ___ Erfolg des Projekts.', o: ['dem', 'den'], a: 0, w: 'zweifeln an + D.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze den Artikel', ar: 'أكمل أداة التعريف', niveau: 'B2', items: [
      { s: 'Die Polizei warnt vor ___ Glatteis. (das)', a: ['dem'], w: 'warnen vor + D.' },
      { s: 'Bitte achten Sie auf ___ Stufe! (die)', a: ['die'], w: 'achten auf + A.' },
      { s: 'Was verstehst du unter ___ Begriff „Freiheit“? (der)', a: ['dem'], w: 'verstehen unter + D.' },
      { s: 'Wir sprechen über ___ Problem. (das)', a: ['das'], w: 'sprechen über + A.' },
      { s: 'In ___ Nacht konnte ich nicht schlafen. (die)', a: ['der'], w: 'Zeit ← Dativ.' },
      { s: 'Ich bin stolz auf ___ Tochter. (meine)', a: ['meine'], w: 'stolz auf + A.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'Feste Wendungen', ar: 'التعبيرات الثابتة', niveau: 'B2', items: [
      { s: 'Ein Umzug kommt für uns nicht in ___.', o: ['Frage', 'Kauf', 'Kraft'], a: 0, w: 'in Frage kommen = möglich sein.' },
      { s: 'Das neue Gesetz tritt im Januar in ___.', o: ['Kraft', 'Frage', 'Kauf'], a: 0, w: 'in Kraft treten = gültig werden.' },
      { s: 'Vor der Prüfung stehe ich unter ___.', o: ['Druck', 'Frage', 'Kauf'], a: 0, w: 'unter Druck stehen.' },
      { s: 'Für die schöne Wohnung nehmen wir den langen Weg in ___.', o: ['Kauf', 'Kraft', 'Druck'], a: 0, w: 'in Kauf nehmen = akzeptieren.' },
      { s: 'Der Vorschlag steht morgen zur ___.', o: ['Diskussion', 'Frage', 'Kraft'], a: 0, w: 'zur Diskussion stehen.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Ich warte schon seit einer Stunde auf dem Bus.', f: 7, k: 'den', w: 'warten auf + A.' },
      { s: 'Vor die Prüfung war ich sehr nervös.', f: 1, k: 'der', w: 'Zeit ← Dativ.' },
      { s: 'Er nimmt jede Woche an den Deutschkurs teil.', f: 5, k: 'dem', w: 'teilnehmen an + D.' },
      { s: 'Ich denke oft an meinem Bruder in Kairo.', f: 4, k: 'meinen', w: 'denken an + A.' },
      { s: 'Wir haben lange über dem Thema diskutiert.', f: 4, k: 'das', w: 'diskutieren über + A.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Ein stressiger Tag', ar: 'يوم مليء بالتوتّر', niveau: 'B2', stimme: 'w',
      saetze: [
        '**Am** Montag hatte ich einen sehr stressigen Tag.',
        '**Vor dem** Frühstück musste ich schon **auf den** Handwerker **warten**.',
        '**In der** Mittagspause habe ich **an einer** Besprechung **teilgenommen**.',
        'Dort haben wir lange **über das** neue Projekt **diskutiert**.',
        '**Am** Abend war ich so müde, dass ich sofort **ins** Bett gegangen bin.'
      ],
      fragen: [
        { s: 'Auf wen musste die Frau vor dem Frühstück warten?', o: ['auf den Handwerker', 'auf den Bus', 'auf ihren Mann'], a: 0, w: 'auf den Handwerker.' },
        { s: 'Was hat sie in der Mittagspause gemacht?', o: ['an einer Besprechung teilgenommen', 'gegessen', 'telefoniert'], a: 0, w: 'an einer Besprechung teilgenommen.' },
        { s: 'Worüber wurde diskutiert?', o: ['über das neue Projekt', 'über das Wetter', 'über den Urlaub'], a: 0, w: 'über das neue Projekt.' },
        { s: 'Warum steht „in der Mittagspause“ im Dativ?', o: ['weil es eine Zeitangabe ist', 'weil es eine Richtung ist', 'weil in immer Dativ hat'], a: 0, w: 'Zeit ← Dativ.' }
      ] },
    { id: 'h2', titel: 'Leben in der Großstadt', ar: 'الحياة في المدينة الكبيرة', niveau: 'B2', stimme: 'm',
      saetze: [
        'Viele Menschen in Kairo **leiden unter** dem Verkehr und dem Lärm.',
        'Trotzdem kommt ein Leben auf dem Land für viele nicht **in Frage**.',
        'Sie nehmen den Stress **in Kauf**, weil es in der Stadt mehr Arbeit gibt.',
        'Die Stadt **warnt** die Autofahrer regelmäßig **vor** Staus **in der** Innenstadt.',
        'Viele **freuen sich auf** die neue Metrolinie, die nächstes Jahr eröffnet wird.'
      ],
      fragen: [
        { s: 'Worunter leiden viele Menschen in Kairo?', o: ['unter dem Verkehr und dem Lärm', 'unter der Kälte', 'unter dem Regen'], a: 0, w: 'unter dem Verkehr und dem Lärm.' },
        { s: 'Was bedeutet „kommt nicht in Frage“?', o: ['ist keine Möglichkeit', 'ist eine Frage', 'ist sehr gut'], a: 0, w: 'nicht in Frage kommen = nicht möglich.' },
        { s: 'Warum nehmen sie den Stress in Kauf?', o: ['weil es in der Stadt mehr Arbeit gibt', 'weil es billig ist', 'weil die Luft gut ist'], a: 0, w: 'mehr Arbeit.' },
        { s: 'Worauf freuen sich viele?', o: ['auf die neue Metrolinie', 'auf den Urlaub', 'auf das Land'], a: 0, w: 'auf die neue Metrolinie.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich stelle die Vase auf ___ Tisch.', o: ['den', 'dem', 'der'], a: 0, w: 'Wohin? ← A.' },
    { typ: 'mc', s: 'Die Vase steht auf ___ Tisch.', o: ['dem', 'den', 'der'], a: 0, w: 'Wo? ← D.' },
    { typ: 'mc', s: 'Vor ___ Reise muss ich noch packen.', o: ['der', 'die', 'den'], a: 0, w: 'Zeit ← D.' },
    { typ: 'mc', s: 'Ich warte auf ___ Antwort.', o: ['deine', 'deiner', 'deinem'], a: 0, w: 'warten auf + A.' },
    { typ: 'mc', s: 'Sie hat Angst vor ___ Dunkelheit.', o: ['der', 'die', 'den'], a: 0, w: 'Angst vor + D.' },
    { typ: 'mc', s: 'Wir nehmen an ___ Wettbewerb teil.', o: ['dem', 'den', 'der'], a: 0, w: 'teilnehmen an + D.' },
    { typ: 'mc', s: 'Er denkt immer an ___ Arbeit.', o: ['die', 'der', 'den'], a: 0, w: 'denken an + A.' },
    { typ: 'mc', s: 'Ich ärgere mich über ___ Nachbarn.', o: ['den', 'dem', 'der'], a: 0, w: 'sich ärgern über + A.' },
    { typ: 'mc', s: 'Das Gesetz tritt nächstes Jahr in ___.', o: ['Kraft', 'Frage', 'Kauf'], a: 0, w: 'in Kraft treten.' },
    { typ: 'mc', s: 'Was verstehen Sie unter ___ Begriff?', o: ['diesem', 'diesen', 'dieser'], a: 0, w: 'verstehen unter + D.' },
    { typ: 'mc', s: 'In ___ letzten Jahren hat sich viel verändert.', o: ['den', 'die', 'der'], a: 0, w: 'Zeit ← Dativ Plural.' },
    { typ: 'mc', s: 'Achten Sie bitte auf ___ Kinder!', o: ['die', 'den', 'der'], a: 0, w: 'achten auf + A.' },
    { typ: 'luecke', s: 'Die Polizei warnt vor ___ Taschendieben. (die, Plural)', a: ['den'], w: 'vor + D Plural.' },
    { typ: 'luecke', s: 'Ich freue mich auf ___ Ferien. (die, Plural)', a: ['die'], w: 'auf + A.' },
    { typ: 'luecke', s: 'Er leidet unter ___ Kopfschmerzen. (die, Plural)', a: ['den'], w: 'unter + D.' },
    { typ: 'luecke', s: 'Wir sprechen über ___ Film. (der)', a: ['den'], w: 'über + A.' },
    { typ: 'luecke', s: 'Ich zweifle an ___ Plan. (der)', a: ['dem'], w: 'an + D.' },
    { typ: 'luecke', s: 'Er hat sich in ___ Stadt verliebt. (die)', a: ['die'], w: 'sich verlieben in + A.' },
    { typ: 'luecke', s: 'Vor ___ Essen wasche ich mir die Hände. (das)', a: ['dem'], w: 'Zeit ← D.' },
    { typ: 'luecke', s: 'Er steht im Moment unter großem ___.', a: ['Druck'], w: 'unter Druck stehen.' }
  ]
};
