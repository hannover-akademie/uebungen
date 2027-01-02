/* Grammatiktrainer – Modul Funktionsverbgefüge 1 (B2)
   Nomen + Funktionsverb statt einfachem Verb: eine Entscheidung treffen (= entscheiden), Kritik üben, in Frage kommen, zur Verfügung stellen, Bescheid geben, Rücksicht nehmen, eine Rolle spielen …; Bedeutung, Artikelgebrauch, Negation mit kein/nicht */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-funktionsverbgefuege-1'] = {
  id: 'b2-funktionsverbgefuege-1', titel: 'Funktionsverbgefüge 1', ar: 'تراكيب الاسم والفعل 1', niveau: 'B2',
  intro: 'التركيب (Funktionsverbgefüge) هو اسم + فعل، والمعنى في الاسم: eine Entscheidung treffen = entscheiden (يقرّر). الفعل نفسه (treffen، stellen، nehmen، kommen) يفقد معناه الأصليّ. هذه التراكيب كثيرة جدًّا في الرسائل الرسمية والأخبار وامتحان B2، ويجب حفظها كوحدة واحدة.',
  tabVerben: ['🧱', 'التراكيب'],
  tabPraep: ['🔧', 'الأفعال الوظيفية'],
  verbenTitel: 'Wichtige Funktionsverbgefüge',
  verbenAr: 'تراكيب مهمّة',
  verbenText: 'العمود الثالث: الفعل البسيط المقابل.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن تعبير',
  praepTitel: 'Die Funktionsverben',
  praepAr: 'الأفعال الوظيفية',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى التراكيب. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Was ist ein Funktionsverbgefüge?', ar: 'ما هو التركيب؟', svg: '',
      text: 'اسم (غالبًا من فعل) + فعل وظيفيّ. المعنى يأتي من الاسم. مثل: eine Frage stellen = fragen، Hilfe leisten = helfen.',
      bsp: [['Darf ich Ihnen eine **Frage stellen**? (= fragen)', 'هل يمكنني أن أسألك سؤالًا؟'],
            ['Wir müssen eine **Entscheidung treffen**. (= entscheiden)', 'يجب أن نتّخذ قرارًا.']] },
    { titel: 'Warum benutzt man sie?', ar: 'لماذا نستخدمها؟', svg: '',
      text: 'في اللغة الرسمية تبدو أكثر مهنيّة. بعضها له معنى خاصّ لا يوجد في الفعل البسيط، مثل: in Kraft treten (يدخل حيّز التنفيذ).',
      bsp: [['Das neue Gesetz **tritt** im Januar **in Kraft**.', 'يدخل القانون الجديد حيّز التنفيذ في يناير.'],
            ['Bitte **nehmen Sie** **Rücksicht** auf die Nachbarn.', 'من فضلك راعِ الجيران.']] },
    { titel: 'Mit Präposition', ar: 'مع حرف جرّ', svg: 'praep',
      text: 'كثير من التراكيب فيها حرف جرّ وأداة مدمجة: zur Verfügung stellen، in Frage kommen، zum Ausdruck bringen، in Kontakt treten.',
      bsp: [['Die Firma **stellt** uns einen Raum **zur Verfügung**.', 'الشركة توفّر لنا غرفة.'],
            ['Dieser Termin **kommt** für mich nicht **in Frage**.', 'هذا الموعد غير وارد بالنسبة لي.']] },
    { titel: 'Verneinung', ar: 'النفي', svg: 'negation',
      text: 'إذا كان الاسم بدون أداة أو مع ein نستخدم kein. إذا كان التركيب مع حرف جرّ نستخدم nicht.',
      bsp: [['Er nimmt **keine** Rücksicht auf andere.', 'لا يراعي الآخرين.'],
            ['Das kommt **nicht** in Frage!', 'هذا غير وارد!']] },
    { titel: 'Passivische Bedeutung', ar: 'معنى المجهول', svg: '',
      text: 'بعض التراكيب معناها مجهول: zur Diskussion stehen (يُناقش)، Kritik erfahren / bekommen، in Vergessenheit geraten (يُنسى).',
      bsp: [['Das Thema **steht** heute **zur Diskussion**. (= wird diskutiert)', 'الموضوع مطروح للنقاش اليوم.'],
            ['Der Plan **fand** große **Zustimmung**. (= wurde akzeptiert)', 'لقيت الخطّة موافقة كبيرة.']] }
  ],

  tabellen: [
    { titel: 'Funktionsverbgefüge ↔ Verb', ar: 'التركيب ↔ الفعل',
      kopf: ['Funktionsverbgefüge', 'einfaches Verb', 'Arabisch'],
      zeilen: [['eine Entscheidung treffen', 'entscheiden', 'يتّخذ قرارًا'], ['eine Frage stellen', 'fragen', 'يطرح سؤالًا'], ['einen Antrag stellen', 'beantragen', 'يقدّم طلبًا'], ['Kritik üben an', 'kritisieren', 'ينتقد'], ['Hilfe leisten', 'helfen', 'يقدّم المساعدة'], ['Bescheid geben / sagen', 'informieren', 'يُبلغ'], ['in Kontakt treten mit', 'kontaktieren', 'يتواصل مع'], ['zur Verfügung stellen', 'geben, bereitstellen', 'يوفّر / يضع تحت التصرّف'], ['Abschied nehmen', 'sich verabschieden', 'يودّع'], ['eine Rolle spielen', 'wichtig sein', 'يلعب دورًا']] },
    { titel: 'Nach Funktionsverb', ar: 'حسب الفعل الوظيفي',
      kopf: ['Verb', 'Beispiele'],
      zeilen: [['stellen', 'eine Frage / einen Antrag / eine Forderung stellen, zur Verfügung stellen'], ['treffen', 'eine Entscheidung / eine Vereinbarung / Vorbereitungen treffen'], ['nehmen', 'Rücksicht / Abschied / Stellung / Kontakt nehmen, in Anspruch nehmen'], ['bringen', 'zum Ausdruck / in Ordnung / zur Sprache bringen'], ['kommen', 'in Frage / zum Einsatz / zur Sprache / ums Leben kommen'], ['stehen', 'zur Verfügung / zur Diskussion / unter Druck stehen'], ['finden', 'Anerkennung / Zustimmung / Beachtung finden']] }
  ],

  // [Funktionsverbgefüge, Arabisch, einfaches Verb, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['eine Frage stellen', 'يطرح سؤالًا', 'fragen', 'Darf ich Ihnen eine **Frage stellen**?', 'هل يمكنني أن أطرح عليك سؤالًا؟'],
      ['eine Entscheidung treffen', 'يتّخذ قرارًا', 'entscheiden', 'Ich muss bald eine **Entscheidung treffen**.', 'يجب أن أتّخذ قرارًا قريبًا.'],
      ['Bescheid sagen / geben', 'يُبلغ', 'informieren', 'Bitte **sag** mir **Bescheid**, wenn du ankommst.', 'من فضلك أبلغني عندما تصل.'],
      ['eine Rolle spielen', 'يلعب دورًا', 'wichtig sein', 'Geld **spielt** für ihn keine große **Rolle**.', 'المال لا يلعب دورًا كبيرًا بالنسبة له.'],
      ['Angst haben vor', 'يخاف من', 'sich fürchten', 'Viele **haben Angst vor** der Prüfung.', 'كثيرون يخافون من الامتحان.'],
      ['Sport treiben', 'يمارس الرياضة', '—', 'Ich **treibe** dreimal pro Woche **Sport**.', 'أمارس الرياضة ثلاث مرّات أسبوعيًّا.']
    ],
    b2: [
      ['einen Antrag stellen', 'يقدّم طلبًا', 'beantragen', 'Sie müssen einen **Antrag** beim Amt **stellen**.', 'يجب أن تقدّم طلبًا في المصلحة.'],
      ['zur Verfügung stellen', 'يوفّر', 'bereitstellen', 'Die Schule **stellt** allen Schülern Tablets **zur Verfügung**.', 'المدرسة توفّر أجهزة لوحيّة لكلّ التلاميذ.'],
      ['in Frage kommen', 'يكون واردًا', 'möglich sein', 'Für die Stelle **kommen** nur drei Bewerber **in Frage**.', 'ثلاثة متقدّمين فقط واردون للوظيفة.'],
      ['Rücksicht nehmen auf', 'يراعي', 'berücksichtigen', 'Bitte **nehmen Sie Rücksicht auf** ältere Menschen.', 'من فضلك راعِ كبار السنّ.'],
      ['Kritik üben an', 'ينتقد', 'kritisieren', 'Die Opposition **übt** scharfe **Kritik an** der Regierung.', 'المعارضة تنتقد الحكومة بشدّة.'],
      ['zum Ausdruck bringen', 'يعبّر عن', 'ausdrücken', 'Er **brachte** seine Dankbarkeit **zum Ausdruck**.', 'عبّر عن امتنانه.'],
      ['in Kraft treten', 'يدخل حيّز التنفيذ', '—', 'Die neue Regel **tritt** ab Montag **in Kraft**.', 'القاعدة الجديدة تدخل حيّز التنفيذ من الاثنين.'],
      ['Anerkennung finden', 'يلقى تقديرًا', 'anerkannt werden', 'Ihre Arbeit **fand** große **Anerkennung**.', 'لقي عملها تقديرًا كبيرًا.']
    ]
  },

  // [Funktionsverb, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['stellen', 'يضع / يقدّم', 'einen Antrag stellen', 'يقدّم طلبًا', '📝', 'eine Frage, eine Forderung, zur Verfügung'],
    ['treffen', 'يتّخذ', 'eine Entscheidung treffen', 'يتّخذ قرارًا', '✅', 'eine Vereinbarung, Maßnahmen'],
    ['nehmen', 'يأخذ', 'Rücksicht nehmen', 'يراعي', '🤝', 'Abschied, Stellung, in Anspruch'],
    ['bringen', 'يجلب', 'zum Ausdruck bringen', 'يعبّر', '💬', 'in Ordnung, zur Sprache'],
    ['kommen', 'يأتي', 'in Frage kommen', 'يكون واردًا', '❓', 'zum Einsatz, zur Sprache'],
    ['stehen', 'يقف', 'zur Verfügung stehen', 'يكون متاحًا', '🟢', 'zur Diskussion, unter Druck'],
    ['finden', 'يجد', 'Zustimmung finden', 'يلقى موافقة', '👍', 'Anerkennung, Beachtung']
  ],
  praepHinweis: 'انتبه: zur Verfügung stellen (يوفّر، نشط) ≠ zur Verfügung stehen (متاح، حالة). Ich stelle Ihnen mein Büro zur Verfügung. / Mein Büro steht Ihnen zur Verfügung.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welches Verb passt?', ar: 'أيّ فعل يناسب؟', niveau: 'B2', items: [
      { s: 'Wir müssen heute eine Entscheidung ___.', o: ['treffen', 'machen', 'stellen'], a: 0, w: 'eine Entscheidung treffen.' },
      { s: 'Darf ich eine Frage ___?', o: ['stellen', 'machen', 'nehmen'], a: 0, w: 'eine Frage stellen.' },
      { s: 'Bitte ___ Sie Rücksicht auf die Kinder.', o: ['nehmen', 'geben', 'treffen'], a: 0, w: 'Rücksicht nehmen.' },
      { s: 'Ich muss einen Antrag auf Wohngeld ___.', o: ['stellen', 'treffen', 'bringen'], a: 0, w: 'einen Antrag stellen.' },
      { s: 'Dieses Angebot ___ für uns nicht in Frage.', o: ['kommt', 'steht', 'bringt'], a: 0, w: 'in Frage kommen.' },
      { s: 'Er hat seine Meinung klar zum Ausdruck ___.', o: ['gebracht', 'gestellt', 'genommen'], a: 0, w: 'zum Ausdruck bringen.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Was bedeutet das?', ar: 'ماذا يعني؟', niveau: 'B2', items: [
      { s: 'Kritik üben =', o: ['kritisieren', 'lernen', 'trainieren'], a: 0, w: 'kritisieren.' },
      { s: 'Bescheid geben =', o: ['informieren', 'schenken', 'erlauben'], a: 0, w: 'informieren.' },
      { s: 'zur Verfügung stehen =', o: ['verfügbar sein', 'aufstehen', 'warten'], a: 0, w: 'verfügbar sein.' },
      { s: 'in Kraft treten =', o: ['gültig werden', 'stark werden', 'Sport machen'], a: 0, w: 'gültig werden.' },
      { s: 'Abschied nehmen =', o: ['sich verabschieden', 'etwas kaufen', 'einen Kurs beginnen'], a: 0, w: 'sich verabschieden.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze', ar: 'أكمل', niveau: 'B2', items: [
      { s: 'Die Firma stellt uns einen Laptop zur ___.', a: ['Verfügung'], w: 'zur Verfügung.' },
      { s: 'Geld spielt für mich keine große ___.', a: ['Rolle'], w: 'eine Rolle spielen.' },
      { s: 'Sag mir bitte ___, wenn du Zeit hast.', a: ['Bescheid'], w: 'Bescheid sagen.' },
      { s: 'Das neue Gesetz tritt im Mai in ___.', a: ['Kraft'], w: 'in Kraft treten.' },
      { s: 'Sein Vorschlag fand große ___. (موافقة)', a: ['Zustimmung'], w: 'Zustimmung finden.' },
      { s: 'Wir müssen noch einige Vorbereitungen ___.', a: ['treffen'], w: 'Vorbereitungen treffen.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Wir', 'haben', 'eine', 'Entscheidung', 'getroffen'], p: '.', alt: [], ar: 'اتّخذنا قرارًا.', g: 'Nomen vor Partizip.' },
      { w: ['Das', 'kommt', 'nicht', 'in', 'Frage'], p: '!', alt: [], ar: 'هذا غير وارد!', g: 'nicht vor in Frage.' },
      { w: ['Er', 'nimmt', 'keine', 'Rücksicht', 'auf', 'andere'], p: '.', alt: [], ar: 'هو لا يراعي الآخرين.', g: 'kein + Nomen.' },
      { w: ['Ich', 'stehe', 'Ihnen', 'gern', 'zur', 'Verfügung'], p: '.', alt: [], ar: 'أنا في خدمتك بكلّ سرور.', g: 'zur Verfügung stehen.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Wir müssen eine Entscheidung machen.', f: 4, k: 'treffen', w: 'eine Entscheidung treffen.' },
      { s: 'Darf ich Ihnen eine Frage fragen?', f: 5, k: 'stellen', w: 'eine Frage stellen.' },
      { s: 'Er nimmt nicht Rücksicht auf seine Kollegen.', f: 2, k: 'keine', w: 'Nomen ohne Artikel ← keine.' },
      { s: 'Die Firma stellt uns ein Auto zu Verfügung.', f: 6, k: 'zur', w: 'zur Verfügung.' },
      { s: 'Das Gesetz kommt im Januar in Kraft.', f: 2, k: 'tritt', w: 'in Kraft treten.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Beim Amt', ar: 'في المصلحة الحكومية', niveau: 'B2', stimme: 'w',
      saetze: [
        'Guten Tag, ich möchte einen **Antrag** auf Kindergeld **stellen**.',
        'Dafür **stehen** Ihnen unsere Formulare online **zur Verfügung**.',
        'Darf ich noch eine **Frage stellen**? Wie lange dauert die Bearbeitung?',
        'Wir **treffen** die **Entscheidung** normalerweise innerhalb von vier Wochen.',
        'Wir **geben** Ihnen per Post **Bescheid**.'
      ],
      fragen: [
        { s: 'Was möchte die Frau beantragen?', o: ['Kindergeld', 'Wohngeld', 'einen Pass'], a: 0, w: 'Kindergeld.' },
        { s: 'Wo findet man die Formulare?', o: ['online', 'nur im Amt', 'bei der Bank'], a: 0, w: 'online.' },
        { s: 'Wie lange dauert die Entscheidung?', o: ['etwa vier Wochen', 'zwei Tage', 'ein Jahr'], a: 0, w: 'vier Wochen.' },
        { s: 'Wie bekommt die Frau Bescheid?', o: ['per Post', 'per Telefon', 'per SMS'], a: 0, w: 'Post.' }
      ] },
    { id: 'h2', titel: 'Die Betriebsversammlung', ar: 'اجتماع العاملين', niveau: 'B2', stimme: 'm',
      saetze: [
        'Heute **steht** die neue Arbeitszeitregelung **zur Diskussion**.',
        'Viele Mitarbeiter haben **Kritik an** dem Plan **geübt**.',
        'Eine Vier-Tage-Woche **kommt** für die Firma im Moment nicht **in Frage**.',
        'Aber die Chefin **brachte** ihr Verständnis **zum Ausdruck**.',
        'Die neue Regelung soll im Herbst **in Kraft treten**.'
      ],
      fragen: [
        { s: 'Was wird heute diskutiert?', o: ['die neue Arbeitszeitregelung', 'die Gehälter', 'der Urlaub'], a: 0, w: 'Arbeitszeit.' },
        { s: 'Wie haben viele Mitarbeiter reagiert?', o: ['mit Kritik', 'mit Freude', 'gar nicht'], a: 0, w: 'Kritik.' },
        { s: 'Was kommt nicht in Frage?', o: ['eine Vier-Tage-Woche', 'mehr Urlaub', 'Homeoffice'], a: 0, w: 'Vier-Tage-Woche.' },
        { s: 'Wann soll die Regelung gelten?', o: ['im Herbst', 'im Frühling', 'sofort'], a: 0, w: 'Herbst.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich muss eine wichtige Entscheidung ___.', o: ['treffen', 'machen', 'geben'], a: 0, w: 'treffen.' },
    { typ: 'mc', s: 'Die Studenten ___ viele Fragen.', o: ['stellen', 'machen', 'treffen'], a: 0, w: 'stellen.' },
    { typ: 'mc', s: 'Bitte geben Sie mir ___, ob Sie kommen.', o: ['Bescheid', 'Antwort', 'Frage'], a: 0, w: 'Bescheid geben.' },
    { typ: 'mc', s: 'Das Hotel stellt den Gästen Fahrräder zur ___.', o: ['Verfügung', 'Frage', 'Kraft'], a: 0, w: 'Verfügung.' },
    { typ: 'mc', s: 'Der Arzt leistete sofort Erste ___.', o: ['Hilfe', 'Rolle', 'Frage'], a: 0, w: 'Erste Hilfe leisten.' },
    { typ: 'mc', s: 'Ein Umzug nach Berlin kommt für uns nicht in ___.', o: ['Frage', 'Kraft', 'Ordnung'], a: 0, w: 'in Frage.' },
    { typ: 'mc', s: 'Die Zeitung übt ___ an der Politik.', o: ['Kritik', 'Sport', 'Rücksicht'], a: 0, w: 'Kritik üben.' },
    { typ: 'mc', s: 'Er nimmt ___ Rücksicht auf andere.', o: ['keine', 'nicht', 'kein'], a: 0, w: 'keine.' },
    { typ: 'mc', s: 'Die neue Regel ___ morgen in Kraft.', o: ['tritt', 'kommt', 'stellt'], a: 0, w: 'in Kraft treten.' },
    { typ: 'mc', s: 'Ihr Buch hat große Anerkennung ___.', o: ['gefunden', 'gestellt', 'getroffen'], a: 0, w: 'Anerkennung finden.' },
    { typ: 'mc', s: 'Das Thema steht heute zur ___.', o: ['Diskussion', 'Verfügung', 'Frage'], a: 0, w: 'zur Diskussion stehen (= wird diskutiert).' },
    { typ: 'mc', s: 'Sie möchte mit der Firma in Kontakt ___.', o: ['treten', 'stellen', 'bringen'], a: 0, w: 'in Kontakt treten.' },
    { typ: 'luecke', s: 'Ich möchte einen Antrag ___. (stellen)', a: ['stellen'], w: 'stellen.' },
    { typ: 'luecke', s: 'Wir haben eine Entscheidung ___. (treffen, Partizip II)', a: ['getroffen'], w: 'getroffen.' },
    { typ: 'luecke', s: 'Sag mir ___, wenn du fertig bist.', a: ['Bescheid'], w: 'Bescheid.' },
    { typ: 'luecke', s: 'Gesundheit spielt eine große ___.', a: ['Rolle'], w: 'Rolle.' },
    { typ: 'luecke', s: 'Bitte nehmen Sie ___ auf die Nachbarn. (Rücksicht)', a: ['Rücksicht'], w: 'Rücksicht.' },
    { typ: 'luecke', s: 'Ich stehe Ihnen für Fragen gern zur ___.', a: ['Verfügung'], w: 'Verfügung.' },
    { typ: 'luecke', s: 'Er hat seine Freude zum ___ gebracht.', a: ['Ausdruck'], w: 'Ausdruck.' },
    { typ: 'luecke', s: 'Das kommt nicht in ___!', a: ['Frage'], w: 'Frage.' }
  ]
};
