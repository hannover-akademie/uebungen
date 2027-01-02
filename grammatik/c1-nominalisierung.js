/* Grammatiktrainer – Modul Nominalisierung (C1)
   Nominalstil vs. Verbalstil: Nebensatz → Präpositionalgruppe (weil → wegen, wenn → bei, als → bei/nach, obwohl → trotz, damit → zur/zum, indem → durch),
   Nominalisierungsformen (-ung, -heit/-keit, Infinitiv als Nomen, Stammnomen), Subjekt → Genitiv/von, Objekt → Genitiv, Adverb → Adjektiv */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['c1-nominalisierung'] = {
  id: 'c1-nominalisierung', titel: 'Nominalisierung', ar: 'التحويل إلى الاسم (الأسلوب الاسمي)', niveau: 'C1',
  intro: 'في اللغة العلمية والرسمية يفضّل الألمان «الأسلوب الاسمي» (Nominalstil): بدلًا من جملة فرعية (Weil die Preise steigen, …) نستخدم حرف جرّ + اسم (Wegen des Anstiegs der Preise …). هذا يجعل النص أقصر وأكثر رسمية. في امتحان C1 يجب أن تفهم الأسلوب الاسمي وأن تحوّل بينه وبين الأسلوب الفعلي في الاتجاهين.',
  tabVerben: ['🔄', 'الأفعال والأسماء'],
  tabPraep: ['🏗️', 'التحويل'],
  verbenTitel: 'Verb → Nomen',
  verbenAr: 'الفعل ← الاسم',
  verbenText: 'العمود الثالث: الاسم مع الأداة.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Konnektor → Präposition',
  praepAr: 'أداة الربط ← حرف الجرّ',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص المكتوب بالأسلوب الاسمي، وحاول أن تفهم الأفعال المخفيّة فيه. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Verbalstil und Nominalstil', ar: 'الأسلوب الفعلي والأسلوب الاسمي', svg: '',
      text: 'الأسلوب الفعلي: جمل بأفعال وأدوات ربط (weil، wenn، nachdem). الأسلوب الاسمي: حرف جرّ + اسم مشتقّ من الفعل. المعنى واحد، لكنّ الأسلوب الاسمي أقصر وأكثر رسمية، والأسلوب الفعلي أسهل للفهم.',
      bsp: [['Weil es stark **regnete**, fiel das Spiel aus.', 'لأنّ المطر كان غزيرًا أُلغيت المباراة.'],
            ['**Wegen des starken Regens** fiel das Spiel aus.', 'بسبب المطر الغزير أُلغيت المباراة.']] },
    { titel: 'Wie bildet man das Nomen?', ar: 'كيف نكوّن الاسم؟', svg: '',
      text: '(1) -ung: entwickeln → die Entwicklung. (2) جذر الفعل: beginnen → der Beginn، steigen → der Anstieg. (3) المصدر كاسم (محايد): das Lesen، das Rauchen. (4) من صفة: -heit / -keit: krank → die Krankheit، möglich → die Möglichkeit.',
      bsp: [['Die Preise **erhöhen** sich. → die **Erhöhung** der Preise', 'الأسعار ترتفع ← ارتفاع الأسعار'],
            ['Man **raucht**. → das **Rauchen**', 'التدخين'],
            ['Er ist **pünktlich**. → seine **Pünktlichkeit**', 'دقّته في المواعيد']] },
    { titel: 'Subjekt und Objekt im Nominalstil', ar: 'الفاعل والمفعول في الأسلوب الاسمي', svg: '',
      text: 'الفاعل والمفعول يصبحان مضافًا إليه (Genitiv) أو von + Dativ: Die Regierung plant … → die Planung der Regierung. الضمير يصبح ضمير ملكية: Er kommt an → seine Ankunft. الظرف يصبح صفة: Er kam plötzlich → seine plötzliche Ankunft.',
      bsp: [['Die Firma **wurde gegründet**. → die **Gründung der Firma**', 'تأسيس الشركة'],
            ['Sie **kommt** pünktlich **an**. → **ihre pünktliche Ankunft**', 'وصولها في الموعد']] },
    { titel: 'Konnektor → Präposition', ar: 'أداة الربط ← حرف الجرّ', svg: '',
      text: 'weil / da → wegen / aufgrund + Genitiv. wenn / falls → bei / im Falle + G. obwohl → trotz + G. als / während → bei / während + G. nachdem → nach + D. bevor → vor + D. damit / um … zu → zur / zum / für. indem → durch + A. ohne dass → ohne + A.',
      bsp: [['**Nachdem** er angekommen war, … → **Nach seiner Ankunft** …', 'بعد وصوله …'],
            ['**Indem** man regelmäßig übt, … → **Durch regelmäßiges Üben** …', 'بالتدريب المنتظم …'],
            ['**Damit** die Umwelt geschützt wird, … → **Zum Schutz der Umwelt** …', 'لحماية البيئة …']] },
    { titel: 'Vom Nomen zurück zum Verb', ar: 'من الاسم إلى الفعل مرّة أخرى', svg: '',
      text: 'في القراءة ابحث عن الفعل المخفيّ في الاسم: die Einführung des Euro = als man den Euro einführte. حرف الجرّ يدلّ على أداة الربط. هذا يساعدك على فهم الجمل الطويلة في النصوص العلمية.',
      bsp: [['**Bei Nichtbezahlung** der Rechnung … → **Wenn** die Rechnung nicht **bezahlt wird**, …', 'إذا لم تُدفع الفاتورة …'],
            ['**Trotz intensiver Suche** … → **Obwohl** man intensiv **gesucht hat**, …', 'رغم البحث المكثّف …']] }
  ],

  tabellen: [
    { titel: 'Konnektor – Präposition', ar: 'أداة الربط – حرف الجرّ',
      kopf: ['Nebensatz', 'Präposition', 'Beispiel'],
      zeilen: [['weil / da', 'wegen, aufgrund (+ G)', 'wegen der Verspätung'], ['wenn / falls', 'bei (+ D), im Falle (+ G)', 'bei Regen'], ['obwohl', 'trotz (+ G)', 'trotz der Kälte'], ['als / während', 'bei (+ D), während (+ G)', 'bei seiner Ankunft'], ['nachdem', 'nach (+ D)', 'nach dem Essen'], ['bevor', 'vor (+ D)', 'vor der Prüfung'], ['seit', 'seit (+ D)', 'seit seinem Umzug'], ['bis', 'bis zu (+ D)', 'bis zur Abfahrt'], ['damit / um … zu', 'zu (+ D), für (+ A)', 'zur Verbesserung'], ['indem', 'durch (+ A)', 'durch Sparen'], ['ohne dass', 'ohne (+ A)', 'ohne Erlaubnis']] },
    { titel: 'Typische Nominalisierungen', ar: 'تحويلات شائعة',
      kopf: ['Verb / Adjektiv', 'Nomen'],
      zeilen: [['ankommen', 'die Ankunft'], ['abfahren', 'die Abfahrt'], ['steigen', 'der Anstieg'], ['sinken', 'der Rückgang'], ['entscheiden', 'die Entscheidung'], ['verlieren', 'der Verlust'], ['schützen', 'der Schutz'], ['beginnen', 'der Beginn'], ['teilnehmen', 'die Teilnahme'], ['möglich', 'die Möglichkeit'], ['schwierig', 'die Schwierigkeit'], ['sicher', 'die Sicherheit']] }
  ],

  // [Verb, Arabisch, Nomen, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['ankommen', 'يصل', 'die Ankunft', 'Nach der **Ankunft** rufe ich dich an.', 'بعد الوصول سأتّصل بك.'],
      ['abfahren', 'يغادر', 'die Abfahrt', 'Die **Abfahrt** ist um 8 Uhr.', 'المغادرة في الثامنة.'],
      ['anmelden', 'يسجّل', 'die Anmeldung', 'Die **Anmeldung** ist online möglich.', 'التسجيل ممكن عبر الإنترنت.'],
      ['besuchen', 'يزور', 'der Besuch', 'Danke für deinen **Besuch**.', 'شكرًا على زيارتك.'],
      ['essen', 'يأكل', 'das Essen', 'Nach dem **Essen** trinken wir Tee.', 'بعد الأكل نشرب الشاي.'],
      ['reisen', 'يسافر', 'die Reise', 'Vor der **Reise** packe ich den Koffer.', 'قبل السفر أحضّر الحقيبة.']
    ],
    b2: [
      ['entwickeln', 'يطوّر', 'die Entwicklung', 'Die **Entwicklung** der Stadt war rasant.', 'كان تطوّر المدينة سريعًا جدًّا.'],
      ['steigen', 'يرتفع', 'der Anstieg', 'Der **Anstieg** der Mieten beunruhigt viele.', 'ارتفاع الإيجارات يقلق كثيرين.'],
      ['zurückgehen', 'يتراجع', 'der Rückgang', 'Man beobachtet einen **Rückgang** der Geburten.', 'يُلاحظ تراجع في المواليد.'],
      ['teilnehmen', 'يشارك', 'die Teilnahme', 'Die **Teilnahme** ist kostenlos.', 'المشاركة مجّانية.'],
      ['verlieren', 'يخسر', 'der Verlust', 'Der **Verlust** des Arbeitsplatzes ist hart.', 'فقدان العمل أمر صعب.'],
      ['schützen', 'يحمي', 'der Schutz', 'Zum **Schutz** der Kinder gibt es neue Regeln.', 'لحماية الأطفال هناك قواعد جديدة.'],
      ['einführen', 'يُدخل / يطبّق', 'die Einführung', 'Seit der **Einführung** des Gesetzes …', 'منذ تطبيق القانون …'],
      ['entscheiden', 'يقرّر', 'die Entscheidung', 'Nach langer Diskussion fiel die **Entscheidung**.', 'بعد نقاش طويل اتُّخذ القرار.']
    ]
  },

  // [Konnektor, Arabisch, Verbalstil, Nominalstil, Symbol, Präposition]
  praep: [
    ['weil', 'لأنّ', 'Weil er krank war, …', 'Wegen seiner Krankheit …', '💊', 'wegen + G'],
    ['wenn', 'إذا', 'Wenn es Probleme gibt, …', 'Bei Problemen …', '⚠️', 'bei + D'],
    ['obwohl', 'رغم أنّ', 'Obwohl es kalt war, …', 'Trotz der Kälte …', '❄️', 'trotz + G'],
    ['nachdem', 'بعد أن', 'Nachdem er angekommen war, …', 'Nach seiner Ankunft …', '🛬', 'nach + D'],
    ['damit', 'لكي', 'Damit die Luft sauberer wird, …', 'Zur Verbesserung der Luft …', '🌿', 'zu + D'],
    ['indem', 'عن طريق', 'Indem man spart, …', 'Durch Sparen …', '💰', 'durch + A']
  ],
  praepHinweis: 'لا تبالغ في الأسلوب الاسمي في كتابتك: جملة فيها ثلاثة أو أربعة أسماء بـ -ung متتالية صعبة القراءة. استخدم الأسلوب الاسمي في العناوين والجمل التمهيدية، والأسلوب الفعلي للشرح.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Präposition passt?', ar: 'أيّ حرف جرّ مناسب؟', niveau: 'C1', items: [
      { s: 'Weil es viel Schnee gab, … → ___ des vielen Schnees …', o: ['Wegen', 'Trotz', 'Bei'], a: 0, w: 'weil → wegen.' },
      { s: 'Obwohl er sich bemüht hat, … → ___ seiner Bemühungen …', o: ['Trotz', 'Wegen', 'Durch'], a: 0, w: 'obwohl → trotz.' },
      { s: 'Nachdem sie die Prüfung bestanden hatte, … → ___ der bestandenen Prüfung …', o: ['Nach', 'Vor', 'Bei'], a: 0, w: 'nachdem → nach.' },
      { s: 'Indem man viel liest, … → ___ viel Lesen …', o: ['Durch', 'Mit', 'Zu'], a: 0, w: 'indem → durch.' },
      { s: 'Wenn Feuer ausbricht, … → ___ Feuer …', o: ['Bei', 'Nach', 'Trotz'], a: 0, w: 'wenn → bei.' },
      { s: 'Damit die Qualität verbessert wird, … → ___ Verbesserung der Qualität …', o: ['Zur', 'Bei der', 'Durch die'], a: 0, w: 'damit → zu.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Welches Nomen passt?', ar: 'أيّ اسم مناسب؟', niveau: 'C1', items: [
      { s: 'Die Zahl steigt. → der ___ der Zahl', o: ['Anstieg', 'Steigung', 'Steigen'], a: 0, w: 'der Anstieg.' },
      { s: 'Er kommt an. → seine ___', o: ['Ankunft', 'Ankommung', 'Ankommen'], a: 0, w: 'die Ankunft.' },
      { s: 'Sie nimmt am Kurs teil. → ihre ___ am Kurs', o: ['Teilnahme', 'Teilnehmung', 'Teilung'], a: 0, w: 'die Teilnahme.' },
      { s: 'Die Preise sinken. → der ___ der Preise', o: ['Rückgang', 'Sinkung', 'Sinken von'], a: 0, w: 'der Rückgang.' },
      { s: 'Das ist schwierig. → die ___', o: ['Schwierigkeit', 'Schwierigheit', 'Schwierigung'], a: 0, w: '-keit.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Forme in den Nominalstil um', ar: 'حوّل إلى الأسلوب الاسمي', niveau: 'C1', items: [
      { s: 'Weil er verspätet war → wegen seiner ___', a: ['Verspätung'], w: 'Verspätung.' },
      { s: 'Bevor wir abfahren → vor unserer ___', a: ['Abfahrt'], w: 'Abfahrt.' },
      { s: 'Seit die Firma gegründet wurde → seit der ___ der Firma', a: ['Gründung'], w: 'Gründung.' },
      { s: 'Obwohl es regnete → ___ des Regens', a: ['trotz'], w: 'trotz.' },
      { s: 'Wenn man das Gerät benutzt → bei der ___ des Geräts', a: ['Benutzung', 'Nutzung'], w: 'Benutzung.' },
      { s: 'Damit die Umwelt geschützt wird → zum ___ der Umwelt', a: ['Schutz'], w: 'Schutz.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'C1', items: [
      { w: ['Wegen', 'des', 'Streiks', 'fielen', 'viele', 'Züge', 'aus'], p: '.', alt: [], ar: 'بسبب الإضراب أُلغيت قطارات كثيرة.', g: 'wegen + Genitiv.' },
      { w: ['Nach', 'seiner', 'Ankunft', 'rief', 'er', 'an'], p: '.', alt: [], ar: 'بعد وصوله اتّصل.', g: 'nach + Dativ.' },
      { w: ['Durch', 'regelmäßiges', 'Üben', 'wird', 'man', 'besser'], p: '.', alt: [], ar: 'بالتدريب المنتظم يتحسّن الإنسان.', g: 'durch + Akkusativ.' },
      { w: ['Trotz', 'der', 'hohen', 'Kosten', 'wurde', 'gebaut'], p: '.', alt: [], ar: 'رغم التكاليف العالية تمّ البناء.', g: 'trotz + Genitiv.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'أين الخطأ؟', niveau: 'C1', items: [
      { s: 'Wegen die Verspätung kam er zu spät.', f: 1, k: 'der', w: 'wegen + Genitiv: der Verspätung.' },
      { s: 'Obwohl des Regens gingen wir raus.', f: 0, k: 'Trotz', w: 'vor einem Nomen: Präposition trotz (+ Genitiv).' },
      { s: 'Nach die Prüfung feierten wir.', f: 1, k: 'der', w: 'nach + Dativ: der Prüfung.' },
      { s: 'Durch regelmäßigem Sport bleibt man gesund.', f: 1, k: 'regelmäßigen', w: 'durch + Akkusativ: regelmäßigen Sport.' },
      { s: 'Bei die Ankunft gab es Tee.', f: 1, k: 'der', w: 'bei + Dativ: bei der Ankunft.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Aus einem Jahresbericht', ar: 'من تقرير سنوي', niveau: 'C1', stimme: 'm',
      saetze: [
        'Nach der Gründung des Unternehmens im Jahr 2015 kam es zu einem raschen Anstieg der Mitarbeiterzahl.',
        'Wegen der steigenden Nachfrage erfolgte 2020 die Eröffnung eines zweiten Standorts.',
        'Trotz der schwierigen Marktlage gelang eine Steigerung des Umsatzes um zwölf Prozent.',
        'Durch die Einführung neuer Software wurde die Produktion deutlich schneller.',
        'Zur Sicherung der Arbeitsplätze plant die Geschäftsführung weitere Investitionen.'
      ],
      fragen: [
        { s: 'Was passierte nach der Gründung?', o: ['Die Zahl der Mitarbeiter stieg schnell.', 'Die Firma schloss.', 'Viele Mitarbeiter gingen.'], a: 0, w: 'Anstieg der Mitarbeiterzahl.' },
        { s: 'Warum wurde ein zweiter Standort eröffnet?', o: ['weil die Nachfrage stieg', 'weil die Miete billig war', 'weil der Chef umzog'], a: 0, w: 'wegen der steigenden Nachfrage.' },
        { s: 'Was geschah trotz der schwierigen Lage?', o: ['Der Umsatz stieg.', 'Der Umsatz sank.', 'Die Firma wurde verkauft.'], a: 0, w: 'Steigerung des Umsatzes.' },
        { s: 'Wozu sind weitere Investitionen geplant?', o: ['damit die Arbeitsplätze sicher sind', 'damit die Firma umzieht', 'damit die Preise steigen'], a: 0, w: 'zur Sicherung der Arbeitsplätze.' }
      ] },
    { id: 'h2', titel: 'Hinweise zur Prüfung', ar: 'إرشادات للامتحان', niveau: 'C1', stimme: 'w',
      saetze: [
        'Vor Beginn der Prüfung werden die Ausweise kontrolliert.',
        'Bei Verspätung ist eine Teilnahme leider nicht mehr möglich.',
        'Während der Prüfung ist die Benutzung von Handys verboten.',
        'Nach Abgabe der Unterlagen dürfen Sie den Raum verlassen.',
        'Die Bekanntgabe der Ergebnisse erfolgt etwa vier Wochen nach der Prüfung.'
      ],
      fragen: [
        { s: 'Was passiert, bevor die Prüfung beginnt?', o: ['Die Ausweise werden kontrolliert.', 'Man bekommt die Ergebnisse.', 'Man darf telefonieren.'], a: 0, w: 'vor Beginn.' },
        { s: 'Was ist, wenn man zu spät kommt?', o: ['Man darf nicht teilnehmen.', 'Man bekommt mehr Zeit.', 'Man zahlt mehr.'], a: 0, w: 'bei Verspätung.' },
        { s: 'Was ist während der Prüfung verboten?', o: ['Handys zu benutzen', 'zu schreiben', 'Wasser zu trinken'], a: 0, w: 'Benutzung von Handys.' },
        { s: 'Wann bekommt man die Ergebnisse?', o: ['nach etwa vier Wochen', 'sofort', 'nach einem Jahr'], a: 0, w: 'Bekanntgabe.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Weil er krank war → ___ seiner Krankheit', o: ['wegen', 'trotz', 'durch'], a: 0, w: 'wegen.' },
    { typ: 'mc', s: 'Als sie ankam → ___ ihrer Ankunft', o: ['bei', 'vor', 'seit'], a: 0, w: 'bei.' },
    { typ: 'mc', s: 'Bevor der Kurs beginnt → vor ___ des Kurses', o: ['Beginn', 'Beginnung', 'Begonnen'], a: 0, w: 'der Beginn.' },
    { typ: 'mc', s: 'Seit er umgezogen ist → seit seinem ___', o: ['Umzug', 'Umziehung', 'Umzogen'], a: 0, w: 'der Umzug.' },
    { typ: 'mc', s: 'Ohne dass er es erlaubt hat → ohne seine ___', o: ['Erlaubnis', 'Erlaubung', 'Erlaubheit'], a: 0, w: 'die Erlaubnis.' },
    { typ: 'mc', s: 'Obwohl sie sich bemühte → trotz ___ Bemühungen', o: ['ihrer', 'ihre', 'ihren'], a: 0, w: 'Genitiv Plural.' },
    { typ: 'mc', s: 'Damit die Sicherheit erhöht wird → ___ Erhöhung der Sicherheit', o: ['zur', 'zum', 'bei der'], a: 0, w: 'die Erhöhung → zur.' },
    { typ: 'mc', s: 'Indem man Energie spart → durch ___ von Energie', o: ['das Sparen', 'die Sparung', 'den Spar'], a: 0, w: 'Infinitiv als Nomen.' },
    { typ: 'mc', s: 'Verbalstil von „bei schlechtem Wetter“:', o: ['wenn das Wetter schlecht ist', 'weil das Wetter schlecht war', 'obwohl das Wetter schlecht ist'], a: 0, w: 'bei → wenn.' },
    { typ: 'mc', s: 'Verbalstil von „trotz der Warnung“:', o: ['obwohl gewarnt wurde', 'weil gewarnt wurde', 'wenn gewarnt wird'], a: 0, w: 'trotz → obwohl.' },
    { typ: 'mc', s: 'Nomen zu „sicher“:', o: ['die Sicherheit', 'die Sicherkeit', 'die Sicherung'], a: 0, w: '-heit.' },
    { typ: 'mc', s: 'Nomen zu „verlieren“:', o: ['der Verlust', 'die Verlierung', 'das Verloren'], a: 0, w: 'der Verlust.' },
    { typ: 'luecke', s: 'Weil die Preise steigen → wegen des ___ der Preise', a: ['Anstiegs'], w: 'des Anstiegs.' },
    { typ: 'luecke', s: 'Nachdem er gegessen hatte → nach dem ___', a: ['Essen'], w: 'Essen.' },
    { typ: 'luecke', s: 'Wenn es Fragen gibt → ___ Fragen', a: ['bei'], w: 'bei.' },
    { typ: 'luecke', s: 'Obwohl es kalt war → trotz der ___', a: ['Kälte'], w: 'Kälte.' },
    { typ: 'luecke', s: 'Bevor wir abreisen → vor unserer ___', a: ['Abreise'], w: 'Abreise.' },
    { typ: 'luecke', s: 'Indem man trainiert → ___ Training', a: ['durch'], w: 'durch.' },
    { typ: 'luecke', s: 'Seit das Gesetz eingeführt wurde → seit der ___ des Gesetzes', a: ['Einführung'], w: 'Einführung.' },
    { typ: 'luecke', s: 'Damit die Kinder geschützt werden → zum ___ der Kinder', a: ['Schutz'], w: 'Schutz.' }
  ]
};
