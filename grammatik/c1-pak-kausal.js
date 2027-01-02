/* Grammatiktrainer – Modul Präposition – Adverb – Konnektor 2: kausal, konsekutiv, konzessiv, final (C1)
   Grund: wegen / aufgrund (G) – deshalb / daher – weil / da; Folge: infolge (G) – folglich / somit – sodass / so … dass;
   Gegengrund: trotz (G) – trotzdem / dennoch – obwohl / obgleich; Ziel: zu / für / zwecks (G) – dazu / dafür – damit / um … zu */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['c1-pak-kausal'] = {
  id: 'c1-pak-kausal', titel: 'Präposition – Adverb – Konnektor 2: Grund, Folge, Gegengrund, Ziel', ar: 'حرف جرّ – ظرف – أداة ربط 2: السبب والنتيجة والتعارض والهدف', niveau: 'C1',
  intro: 'مثل الزمن، يمكن التعبير عن السبب والنتيجة والتعارض والهدف بثلاث طرق: Wegen des Regens … / Es regnete. Deshalb … / Weil es regnete, … في مستوى C1 تحتاج إلى حروف الجرّ الرسمية مع المضاف إليه (aufgrund، infolge، trotz، zwecks) وإلى ظروف مثل folglich وdennoch، وتحتاج إلى التحويل بين الأشكال الثلاثة دون تغيير المعنى.',
  tabVerben: ['🔗', 'الكلمات'],
  tabPraep: ['🔀', 'التحويل'],
  verbenTitel: 'Kausale, konzessive und finale Wörter',
  verbenAr: 'كلمات السبب والتعارض والهدف',
  verbenText: 'العمود الثالث: نوع الكلمة.',
  verbenSuche: 'Wort suchen … · ابحث عن كلمة',
  praepTitel: 'Präposition – Adverb – Konnektor',
  praepAr: 'حرف جرّ – ظرف – أداة ربط',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه: ما السبب؟ ما النتيجة؟ ما الذي حدث رغم شيء ما؟ ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Grund (kausal)', ar: 'السبب', svg: '',
      text: 'حرف جرّ: wegen / aufgrund + Genitiv، aus (aus Angst)، vor (vor Freude). ظرف: deshalb، deswegen، daher، darum. أداة ربط: weil، da (غالبًا في بداية الجملة لسبب معروف).',
      bsp: [['**Aufgrund des Streiks** fiel der Zug aus.', 'بسبب الإضراب أُلغي القطار.'],
            ['Es wurde gestreikt. **Deshalb** fiel der Zug aus.', 'كان هناك إضراب. لذلك أُلغي القطار.'],
            ['**Weil** gestreikt wurde, fiel der Zug aus.', 'لأنّه كان هناك إضراب أُلغي القطار.']] },
    { titel: 'Folge (konsekutiv)', ar: 'النتيجة', svg: '',
      text: 'حرف جرّ: infolge + Genitiv. ظرف: folglich، somit، also. أداة ربط: sodass، so + صفة + dass (لدرجة أنّ).',
      bsp: [['**Infolge des Unfalls** gab es einen Stau.', 'نتيجة للحادث حدث زحام.'],
            ['Es gab einen Unfall, **folglich** entstand ein Stau.', 'وقع حادث، وبالتالي حدث زحام.'],
            ['Es gab einen Unfall, **sodass** ein Stau entstand.', 'وقع حادث، ممّا أدّى إلى زحام.']] },
    { titel: 'Gegengrund (konzessiv)', ar: 'التعارض (رغم)', svg: '',
      text: 'حرف جرّ: trotz + Genitiv. ظرف: trotzdem، dennoch (رسمي)، allerdings. أداة ربط: obwohl، obgleich (رسمي)، auch wenn.',
      bsp: [['**Trotz des Regens** gingen wir spazieren.', 'رغم المطر ذهبنا للتمشية.'],
            ['Es regnete. **Trotzdem** gingen wir spazieren.', 'كانت تمطر. ومع ذلك ذهبنا للتمشية.'],
            ['**Obwohl** es regnete, gingen wir spazieren.', 'رغم أنّها كانت تمطر ذهبنا للتمشية.']] },
    { titel: 'Ziel (final)', ar: 'الهدف', svg: '',
      text: 'حرف جرّ: zu + Dativ (zur Erholung)، für + Akkusativ، zwecks + Genitiv (رسمي). ظرف: dazu، dafür، zu diesem Zweck. أداة ربط: damit (فاعلان مختلفان أو نفس الفاعل)، um … zu (نفس الفاعل فقط).',
      bsp: [['**Zur Verbesserung** seines Deutschs besucht er einen Kurs.', 'لتحسين ألمانيته يحضر دورة.'],
            ['Er will sein Deutsch verbessern. **Dafür** besucht er einen Kurs.', 'يريد أن يحسّن ألمانيته. لذلك يحضر دورة.'],
            ['Er besucht einen Kurs, **um** sein Deutsch **zu** verbessern.', 'يحضر دورة ليحسّن ألمانيته.']] },
    { titel: 'Nominalisierung beim Umformen', ar: 'التحويل إلى اسم', svg: '',
      text: 'عند التحويل من أداة ربط إلى حرف جرّ نحوّل الفعل إلى اسم: weil er krank war → wegen seiner Krankheit، obwohl es kalt war → trotz der Kälte، damit die Kosten sinken → zur Senkung der Kosten. الفاعل يصبح ضميرًا ملكيًّا أو مضافًا إليه.',
      bsp: [['Weil die Preise **steigen** … → Wegen **des Anstiegs** der Preise …', 'بسبب ارتفاع الأسعار …'],
            ['Obwohl er sich **bemühte** … → Trotz **seiner Bemühungen** …', 'رغم جهوده …']] }
  ],

  tabellen: [
    { titel: 'Drei Formen', ar: 'ثلاث صيغ',
      kopf: ['Präposition', 'Adverb', 'Konnektor'],
      zeilen: [['wegen / aufgrund (+ G)', 'deshalb, daher, deswegen', 'weil, da'], ['infolge (+ G)', 'folglich, somit, also', 'sodass, so … dass'], ['trotz (+ G)', 'trotzdem, dennoch', 'obwohl, obgleich'], ['zu (+ D), für (+ A), zwecks (+ G)', 'dazu, dafür', 'damit, um … zu'], ['bei (+ D)', 'dann', 'wenn, falls'], ['ohne (+ A)', 'sonst, andernfalls', 'wenn … nicht']] },
    { titel: 'Umformung mit Nominalisierung', ar: 'التحويل مع التحويل إلى اسم',
      kopf: ['Nebensatz', 'Präpositionalgruppe'],
      zeilen: [['weil es stark regnete', 'wegen des starken Regens'], ['da er krank war', 'aufgrund seiner Krankheit'], ['obwohl sie müde war', 'trotz ihrer Müdigkeit'], ['sodass viele Bäume umfielen', 'infolge des Sturms fielen viele Bäume um'], ['damit die Umwelt geschützt wird', 'zum Schutz der Umwelt'], ['um Kosten zu sparen', 'zur Einsparung von Kosten']] }
  ],

  // [Wort, Arabisch, Wortart, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['wegen', 'بسبب', 'Präposition + G', '**Wegen** des Regens bleiben wir zu Hause.', 'بسبب المطر نبقى في البيت.'],
      ['deshalb', 'لذلك', 'Adverb', 'Ich bin krank, **deshalb** komme ich nicht.', 'أنا مريض، لذلك لن آتي.'],
      ['weil', 'لأنّ', 'Konnektor', 'Ich komme nicht, **weil** ich krank bin.', 'لن آتي لأنّني مريض.'],
      ['trotzdem', 'ومع ذلك', 'Adverb', 'Es ist kalt. **Trotzdem** gehe ich schwimmen.', 'الجوّ بارد. ومع ذلك أذهب للسباحة.'],
      ['obwohl', 'رغم أنّ', 'Konnektor', '**Obwohl** es kalt ist, gehe ich schwimmen.', 'رغم أنّ الجوّ بارد أذهب للسباحة.'],
      ['damit', 'لكي', 'Konnektor', 'Ich spreche laut, **damit** alle mich hören.', 'أتكلّم بصوت عالٍ لكي يسمعني الجميع.']
    ],
    b2: [
      ['aufgrund', 'بسبب / نظرًا لـ', 'Präposition + G', '**Aufgrund** der hohen Nachfrage sind die Karten ausverkauft.', 'نظرًا للطلب الكبير نفدت التذاكر.'],
      ['infolge', 'نتيجةً لـ', 'Präposition + G', '**Infolge** des Sturms fiel der Strom aus.', 'نتيجةً للعاصفة انقطعت الكهرباء.'],
      ['folglich', 'وبالتالي', 'Adverb', 'Er hat nicht gelernt, **folglich** hat er die Prüfung nicht bestanden.', 'لم يذاكر، وبالتالي لم ينجح في الامتحان.'],
      ['sodass', 'ممّا أدّى إلى / بحيث', 'Konnektor', 'Es schneite stark, **sodass** die Schulen schlossen.', 'تساقط الثلج بغزارة، ممّا أدّى إلى إغلاق المدارس.'],
      ['trotz', 'رغم', 'Präposition + G', '**Trotz** seiner Erfahrung machte er einen Fehler.', 'رغم خبرته ارتكب خطأً.'],
      ['dennoch', 'ومع ذلك', 'Adverb', 'Die Lage ist schwierig, **dennoch** bleiben wir optimistisch.', 'الوضع صعب، ومع ذلك نبقى متفائلين.'],
      ['obgleich', 'رغم أنّ', 'Konnektor (formell)', '**Obgleich** er müde war, arbeitete er weiter.', 'رغم أنّه كان متعبًا واصل العمل.'],
      ['zwecks', 'بغرض', 'Präposition + G (formell)', '**Zwecks** Überprüfung bitten wir um Ihren Ausweis.', 'بغرض التحقّق نطلب بطاقتك الشخصية.']
    ]
  },

  // [Präposition, Arabisch, Adverb, Konnektor, Symbol, Bedeutung]
  praep: [
    ['wegen / aufgrund', 'بسبب', 'deshalb / daher', 'weil / da', '❓', 'Grund'],
    ['infolge', 'نتيجةً لـ', 'folglich / somit', 'sodass', '➡️', 'Folge'],
    ['trotz', 'رغم', 'trotzdem / dennoch', 'obwohl / obgleich', '↩️', 'Gegengrund'],
    ['zu / für / zwecks', 'لـ / بغرض', 'dazu / dafür', 'damit / um … zu', '🎯', 'Ziel'],
    ['bei', 'في حالة', 'dann', 'wenn / falls', '🔀', 'Bedingung'],
    ['ohne', 'بدون', 'sonst', 'wenn … nicht', '🚫', 'negative Bedingung']
  ],
  praepHinweis: 'بعد الظرف (deshalb، trotzdem، folglich) يأتي الفعل مباشرة: Deshalb bleibe ich … أمّا بعد أداة الربط (weil، obwohl، sodass) فالفعل في آخر الجملة. وفي اللغة المكتوبة تأتي wegen وtrotz مع Genitiv.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Präposition, Adverb oder Konnektor?', ar: 'حرف جرّ أم ظرف أم أداة ربط؟', niveau: 'C1', items: [
      { s: '___ des hohen Fiebers blieb das Kind zu Hause.', o: ['Wegen', 'Weil', 'Deshalb'], a: 0, w: 'vor Nomen: Präposition.' },
      { s: 'Das Kind hatte hohes Fieber. ___ blieb es zu Hause.', o: ['Deshalb', 'Weil', 'Wegen'], a: 0, w: 'Adverb + Verb.' },
      { s: '___ er sich sehr bemüht hat, hat er die Stelle nicht bekommen.', o: ['Obwohl', 'Trotz', 'Trotzdem'], a: 0, w: 'Konnektor.' },
      { s: '___ aller Bemühungen bekam er die Stelle nicht.', o: ['Trotz', 'Obwohl', 'Dennoch'], a: 0, w: 'Präposition + G.' },
      { s: 'Der Sturm war sehr stark, ___ viele Bäume umfielen.', o: ['sodass', 'folglich', 'infolge'], a: 0, w: 'Konnektor: Verb am Ende.' },
      { s: 'Er spart Geld, ___ sich ein Auto zu kaufen.', o: ['um', 'damit', 'dafür'], a: 0, w: 'um … zu.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Welcher Satz bedeutet dasselbe?', ar: 'أيّ جملة لها نفس المعنى؟', niveau: 'C1', items: [
      { s: 'Aufgrund der hohen Mieten ziehen viele aufs Land.', o: ['Weil die Mieten hoch sind, ziehen viele aufs Land.', 'Obwohl die Mieten hoch sind, ziehen viele aufs Land.', 'Damit die Mieten hoch sind, ziehen viele aufs Land.'], a: 0, w: 'aufgrund = weil.' },
      { s: 'Trotz ihrer Müdigkeit fuhr sie weiter.', o: ['Obwohl sie müde war, fuhr sie weiter.', 'Weil sie müde war, fuhr sie weiter.', 'Sie war müde, deshalb fuhr sie weiter.'], a: 0, w: 'trotz = obwohl.' },
      { s: 'Zum Schutz der Umwelt trennen wir den Müll.', o: ['Wir trennen den Müll, damit die Umwelt geschützt wird.', 'Wir trennen den Müll, weil die Umwelt geschützt ist.', 'Obwohl die Umwelt geschützt wird, trennen wir den Müll.'], a: 0, w: 'zu = damit.' },
      { s: 'Infolge des Streiks fielen viele Flüge aus.', o: ['Es wurde gestreikt, sodass viele Flüge ausfielen.', 'Obwohl gestreikt wurde, fielen viele Flüge aus.', 'Damit gestreikt wird, fielen Flüge aus.'], a: 0, w: 'infolge = sodass.' },
      { s: 'Er war krank. Dennoch ging er zur Arbeit.', o: ['Obwohl er krank war, ging er zur Arbeit.', 'Weil er krank war, ging er zur Arbeit.', 'Er war krank, sodass er zur Arbeit ging.'], a: 0, w: 'dennoch = trotzdem.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze das Nomen', ar: 'أكمل الاسم', niveau: 'C1', items: [
      { s: 'weil er krank war → wegen seiner ___', a: ['Krankheit'], w: 'krank → die Krankheit.' },
      { s: 'obwohl es kalt war → trotz der ___', a: ['Kälte'], w: 'kalt → die Kälte.' },
      { s: 'damit die Kosten gesenkt werden → zur ___ der Kosten', a: ['Senkung'], w: 'senken → die Senkung.' },
      { s: 'weil die Preise steigen → wegen des ___ der Preise', a: ['Anstiegs', 'Anstieges'], w: 'steigen → der Anstieg (G: des Anstiegs).' },
      { s: 'obwohl sie sich bemühte → trotz ihrer ___', a: ['Bemühungen'], w: 'sich bemühen → die Bemühungen.' },
      { s: 'um sich zu erholen → zur ___', a: ['Erholung'], w: 'sich erholen → die Erholung.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'C1', items: [
      { w: ['Trotz', 'des', 'Regens', 'fand', 'das', 'Konzert', 'statt'], p: '.', alt: [], ar: 'رغم المطر أُقيمت الحفلة.', g: 'trotz + Genitiv.' },
      { w: ['Es', 'regnete,', 'dennoch', 'fand', 'das', 'Konzert', 'statt'], p: '.', alt: [], ar: 'كانت تمطر، ومع ذلك أُقيمت الحفلة.', g: 'dennoch + Verb.' },
      { w: ['Aufgrund', 'der', 'Baustelle', 'ist', 'die', 'Straße', 'gesperrt'], p: '.', alt: [], ar: 'بسبب أعمال البناء الطريق مغلق.', g: 'aufgrund + Genitiv.' },
      { w: ['Er', 'lernt', 'viel,', 'um', 'die', 'Prüfung', 'zu', 'bestehen'], p: '.', alt: [], ar: 'يذاكر كثيرًا لكي ينجح في الامتحان.', g: 'um … zu.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'أين الخطأ؟', niveau: 'C1', items: [
      { s: 'Trotzdem des Regens gingen wir spazieren.', f: 0, k: 'Trotz', w: 'vor Nomen: Präposition trotz.' },
      { s: 'Es regnete. Obwohl gingen wir spazieren.', f: 2, k: 'Trotzdem', w: 'Hauptsatz: Adverb trotzdem.' },
      { s: 'Die Kinder spielen draußen, weil des schönen Wetters.', f: 4, k: 'wegen', w: 'vor Nomen: Präposition wegen + Genitiv.' },
      { s: 'Sie spart, damit eine Reise zu machen.', f: 2, k: 'um', w: 'gleiches Subjekt + zu: um … zu.' },
      { s: 'Aufgrund des schlechten Wetter wurde das Spiel abgesagt.', f: 3, k: 'Wetters', w: 'Genitiv: des schlechten Wetters.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Ein schwieriger Umzug', ar: 'انتقال صعب', niveau: 'C1', stimme: 'w',
      saetze: [
        'Aufgrund der hohen Mieten in München sind wir letztes Jahr nach Augsburg gezogen.',
        'Trotz der längeren Fahrzeit bereue ich den Umzug nicht.',
        'Wir haben jetzt eine größere Wohnung, sodass jedes Kind ein eigenes Zimmer hat.',
        'Mein Mann pendelt zwar jeden Tag, dennoch ist er zufriedener als früher.',
        'Um Fahrtkosten zu sparen, haben wir ein Monatsticket gekauft.'
      ],
      fragen: [
        { s: 'Warum ist die Familie umgezogen?', o: ['wegen der hohen Mieten', 'wegen der Arbeit', 'wegen der Schule'], a: 0, w: 'aufgrund.' },
        { s: 'Bereut die Frau den Umzug?', o: ['Nein, trotz der längeren Fahrzeit nicht.', 'Ja, wegen der Fahrzeit.', 'Ja, sehr.'], a: 0, w: 'trotz.' },
        { s: 'Was ist die Folge der größeren Wohnung?', o: ['Jedes Kind hat ein eigenes Zimmer.', 'Die Miete ist höher.', 'Der Mann pendelt.'], a: 0, w: 'sodass.' },
        { s: 'Wozu haben sie ein Monatsticket gekauft?', o: ['um Fahrtkosten zu sparen', 'um schneller zu fahren', 'weil es Pflicht ist'], a: 0, w: 'um … zu.' }
      ] },
    { id: 'h2', titel: 'Nachrichten: Hitzewelle', ar: 'أخبار: موجة حرّ', niveau: 'C1', stimme: 'm',
      saetze: [
        'Infolge der anhaltenden Hitze ist der Wasserstand im Rhein stark gesunken.',
        'Folglich können viele Schiffe nur noch halb beladen fahren.',
        'Da die Temperaturen weiter steigen sollen, warnen die Behörden vor Waldbränden.',
        'Obwohl es verboten ist, grillen manche Menschen weiterhin im Wald.',
        'Zum Schutz der Bevölkerung wurden in mehreren Städten Trinkwasserstellen eingerichtet.'
      ],
      fragen: [
        { s: 'Was ist die Folge der Hitze?', o: ['Der Wasserstand im Rhein ist gesunken.', 'Es regnet mehr.', 'Die Schiffe fahren schneller.'], a: 0, w: 'infolge.' },
        { s: 'Warum warnen die Behörden?', o: ['Die Temperaturen sollen weiter steigen.', 'Es gibt zu viele Schiffe.', 'Es ist kalt.'], a: 0, w: 'da.' },
        { s: 'Was tun manche Menschen trotz des Verbots?', o: ['Sie grillen im Wald.', 'Sie schwimmen im Rhein.', 'Sie fahren Schiff.'], a: 0, w: 'obwohl.' },
        { s: 'Wozu gibt es Trinkwasserstellen?', o: ['zum Schutz der Bevölkerung', 'zum Verkauf', 'für die Schiffe'], a: 0, w: 'zum Schutz.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: '___ des Nebels wurde der Flughafen geschlossen.', o: ['Wegen', 'Weil', 'Deshalb'], a: 0, w: 'Präposition.' },
    { typ: 'mc', s: 'Es war neblig. ___ wurde der Flughafen geschlossen.', o: ['Daher', 'Da', 'Wegen'], a: 0, w: 'Adverb.' },
    { typ: 'mc', s: '___ es neblig war, wurde der Flughafen geschlossen.', o: ['Da', 'Daher', 'Aufgrund'], a: 0, w: 'Konnektor.' },
    { typ: 'mc', s: '___ seiner guten Noten bekam er kein Stipendium.', o: ['Trotz', 'Obwohl', 'Dennoch'], a: 0, w: 'Präposition + G.' },
    { typ: 'mc', s: 'Seine Noten waren gut, ___ bekam er kein Stipendium.', o: ['dennoch', 'obwohl', 'trotz'], a: 0, w: 'Adverb.' },
    { typ: 'mc', s: 'Er hat verschlafen, ___ er den Zug verpasste.', o: ['sodass', 'folglich', 'infolge'], a: 0, w: 'Konnektor.' },
    { typ: 'mc', s: 'Er hat verschlafen, ___ hat er den Zug verpasst.', o: ['folglich', 'sodass', 'infolge'], a: 0, w: 'Adverb + Verb.' },
    { typ: 'mc', s: 'Ich erkläre es noch einmal, ___ alle es verstehen.', o: ['damit', 'um', 'dafür'], a: 0, w: 'anderes Subjekt: damit.' },
    { typ: 'mc', s: '___ Überprüfung Ihrer Daten benötigen wir eine Kopie des Passes.', o: ['Zwecks', 'Damit', 'Um'], a: 0, w: 'zwecks + G (formell).' },
    { typ: 'mc', s: 'Die Straße war so glatt, ___ mehrere Unfälle passierten.', o: ['dass', 'sodass', 'weil'], a: 0, w: 'so … dass.' },
    { typ: 'mc', s: '___ des Erdbebens wurden viele Häuser zerstört.', o: ['Infolge', 'Sodass', 'Folglich'], a: 0, w: 'infolge + G.' },
    { typ: 'mc', s: 'Er ging ___ Angst nicht in den Keller.', o: ['aus', 'wegen', 'weil'], a: 0, w: 'aus Angst (ohne Artikel).' },
    { typ: 'luecke', s: '___ des Staus kam ich zu spät. (Präposition, Grund)', a: ['Wegen', 'Aufgrund'], w: 'Wegen.' },
    { typ: 'luecke', s: '___ der Kälte gingen wir schwimmen. (Präposition, Gegengrund)', a: ['Trotz'], w: 'Trotz.' },
    { typ: 'luecke', s: 'Es war kalt, ___ gingen wir schwimmen. (Adverb)', a: ['trotzdem', 'dennoch'], w: 'trotzdem.' },
    { typ: 'luecke', s: '___ es kalt war, gingen wir schwimmen. (Konnektor)', a: ['Obwohl', 'Obgleich', 'Obschon'], w: 'Obwohl.' },
    { typ: 'luecke', s: 'Sie lernt Deutsch, ___ in Deutschland zu studieren.', a: ['um'], w: 'um … zu.' },
    { typ: 'luecke', s: 'Zur ___ der Umwelt fahren wir Rad. (schonen)', a: ['Schonung'], w: 'die Schonung.' },
    { typ: 'luecke', s: 'Es hat stark geregnet, ___ der Keller unter Wasser stand.', a: ['sodass', 'so dass'], w: 'sodass.' },
    { typ: 'luecke', s: 'Der Zug hatte Verspätung. ___ verpasste ich den Anschluss. (Adverb, Grund)', a: ['Deshalb', 'Deswegen', 'Daher', 'Darum', 'Folglich'], w: 'Deshalb.' }
  ]
};
