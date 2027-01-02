/* Grammatiktrainer – Modul Wörter mit da- (B2)
   da(r)+Präposition als Pronomen für Sachen (darauf, damit, dafür …) vs. Präposition + Pronomen für Personen (auf ihn); Fragewort wo(r)+; da(r)- als Korrelat für dass-/zu-Satz (Ich freue mich darauf, dass …); Adverbien dabei, dadurch, danach, dafür (aber), dagegen, daher */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-woerter-da'] = {
  id: 'b2-woerter-da', titel: 'Wörter mit da-', ar: 'كلمات تبدأ بـ da', niveau: 'B2',
  intro: 'da(r) + حرف جرّ (damit، darauf، dafür، darüber) يحلّ محلّ حرف جرّ + شيء: Ich warte auf den Bus. → Ich warte darauf. مع الأشخاص لا نستخدمه: Ich warte auf ihn. وفي السؤال: worauf؟ auf wen؟ وكثيرًا ما يشير da- إلى جملة dass أو zu بعده: Ich freue mich darauf, dass du kommst.',
  tabVerben: ['🔗', 'الأفعال'],
  tabPraep: ['📋', 'da + حرف جرّ'],
  verbenTitel: 'Verben mit Präposition und da-Wort',
  verbenAr: 'أفعال مع حرف جرّ وكلمة da',
  verbenText: 'العمود الثالث: كلمة da وكلمة السؤال.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'da(r) + Präposition',
  praepAr: 'da(r) + حرف جرّ',
  praepSvg: 'praep',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى كلمات da. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Bildung', ar: 'التكوين', svg: 'praep',
      text: 'da + حرف الجرّ: damit، dafür، davon. إذا بدأ حرف الجرّ بحرف متحرّك نضيف r: daran، darauf، darüber، darum، darin.',
      bsp: [['Ich denke oft **an** meine Kindheit. → Ich denke oft **daran**.', 'أفكّر كثيرًا في طفولتي ← أفكّر فيها كثيرًا.'],
            ['Er spielt **mit** dem Ball. → Er spielt **damit**.', 'يلعب بالكرة ← يلعب بها.']] },
    { titel: 'Sachen oder Personen?', ar: 'أشياء أم أشخاص؟', svg: '',
      text: 'للأشياء والأفكار: da-Wort. للأشخاص: حرف الجرّ + ضمير (ihn، sie، ihm …).',
      bsp: [['Ich warte auf den Bus. → Ich warte **darauf**.', 'أنتظر الحافلة ← أنتظرها.'],
            ['Ich warte auf meinen Bruder. → Ich warte **auf ihn**.', 'أنتظر أخي ← أنتظره.']] },
    { titel: 'Fragen: wo(r)- oder Präposition + wen/wem', ar: 'السؤال', svg: '',
      text: 'للأشياء: wo(r) + حرف جرّ (worauf، womit). للأشخاص: حرف الجرّ + wen / wem.',
      bsp: [['**Worauf** wartest du? – Auf den Bus.', 'ماذا تنتظر؟ – الحافلة.'],
            ['**Auf wen** wartest du? – Auf meinen Bruder.', 'من تنتظر؟ – أخي.']] },
    { titel: 'da-Wort als Korrelat', ar: 'كلمة da تشير إلى جملة', svg: 'nebensatz',
      text: 'إذا جاءت بعد الفعل جملة dass أو zu، نضع كلمة da في الجملة الرئيسية لتشير إليها.',
      bsp: [['Ich freue mich **darauf**, dass du kommst.', 'أتطلّع إلى مجيئك.'],
            ['Er hat **davon** geträumt, Pilot **zu** werden.', 'حلم بأن يصبح طيّارًا.'],
            ['Es hängt **davon** ab, **ob** es regnet.', 'الأمر يعتمد على ما إذا أمطرت.']] },
    { titel: 'da-Wörter als Adverbien', ar: 'كلمات da كظروف', svg: '',
      text: 'بعض كلمات da لها معنى مستقلّ: dabei (في الوقت نفسه / مع ذلك)، danach (بعد ذلك)، dadurch (بذلك)، dafür (في المقابل)، dagegen (بالمقابل)، daher (لذلك).',
      bsp: [['Er isst und sieht **dabei** fern.', 'يأكل ويشاهد التلفاز في الوقت نفسه.'],
            ['Erst essen wir, **danach** gehen wir spazieren.', 'أوّلًا نأكل، بعد ذلك نتمشّى.'],
            ['Die Wohnung ist klein, **dafür** ist sie billig.', 'الشقّة صغيرة، لكنّها في المقابل رخيصة.']] }
  ],

  tabellen: [
    { titel: 'da(r)- und wo(r)-', ar: 'da(r)- وwo(r)-',
      kopf: ['Präposition', 'da-Wort', 'Fragewort'],
      zeilen: [['mit', 'damit', 'womit'], ['für', 'dafür', 'wofür'], ['von', 'davon', 'wovon'], ['zu', 'dazu', 'wozu'], ['nach', 'danach', 'wonach'], ['bei', 'dabei', 'wobei'], ['an', 'daran', 'woran'], ['auf', 'darauf', 'worauf'], ['über', 'darüber', 'worüber'], ['um', 'darum', 'worum'], ['in', 'darin', 'worin'], ['gegen', 'dagegen', 'wogegen']] },
    { titel: 'Sache ↔ Person', ar: 'شيء ↔ شخص',
      kopf: ['', 'Sache', 'Person'],
      zeilen: [['Aussage', 'Ich denke daran.', 'Ich denke an sie.'], ['Frage', 'Woran denkst du?', 'An wen denkst du?'], ['Aussage', 'Ich spreche darüber.', 'Ich spreche über ihn.'], ['Frage', 'Worüber sprichst du?', 'Über wen sprichst du?'], ['Aussage', 'Ich helfe dabei.', 'Ich helfe ihm.']] }
  ],

  // [Verb + Präposition, Arabisch, da-Wort / Frage, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['warten auf + Akk.', 'ينتظر', 'darauf / worauf?', 'Ich warte seit Wochen **darauf**.', 'أنتظر ذلك منذ أسابيع.'],
      ['denken an + Akk.', 'يفكّر في', 'daran / woran?', 'Denk bitte **daran**, Brot zu kaufen!', 'تذكّر من فضلك أن تشتري الخبز!'],
      ['sich freuen auf + Akk.', 'يتطلّع إلى', 'darauf / worauf?', 'Ich freue mich schon **darauf**.', 'أتطلّع إلى ذلك.'],
      ['sich interessieren für', 'يهتمّ بـ', 'dafür / wofür?', 'Interessierst du dich **dafür**?', 'هل تهتمّ بذلك؟'],
      ['sprechen über + Akk.', 'يتحدّث عن', 'darüber / worüber?', 'Wir haben lange **darüber** gesprochen.', 'تحدّثنا عن ذلك طويلًا.'],
      ['träumen von', 'يحلم بـ', 'davon / wovon?', 'Er träumt **davon**, nach Kanada zu reisen.', 'يحلم بالسفر إلى كندا.']
    ],
    b2: [
      ['abhängen von', 'يعتمد على', 'davon / wovon?', 'Das hängt **davon** ab, wie viel es kostet.', 'هذا يعتمد على تكلفته.'],
      ['sich kümmern um', 'يهتمّ بـ / يعتني بـ', 'darum / worum?', 'Kannst du dich **darum** kümmern?', 'هل يمكنك أن تتولّى ذلك؟'],
      ['sich beschweren über', 'يشتكي من', 'darüber / worüber?', 'Die Nachbarn haben sich **darüber** beschwert, dass wir laut sind.', 'اشتكى الجيران من أنّنا صاخبون.'],
      ['bestehen auf + Dat.', 'يصرّ على', 'darauf / worauf?', 'Der Chef besteht **darauf**, dass wir pünktlich sind.', 'المدير يصرّ على أن نكون في الموعد.'],
      ['sich gewöhnen an + Akk.', 'يعتاد على', 'daran / woran?', 'Ich habe mich **daran** gewöhnt, früh aufzustehen.', 'اعتدت على الاستيقاظ مبكّرًا.'],
      ['achten auf + Akk.', 'ينتبه إلى', 'darauf / worauf?', 'Achten Sie bitte **darauf**, die Tür zu schließen.', 'انتبه من فضلك إلى إغلاق الباب.'],
      ['dabei (Adverb)', 'في الوقت نفسه / مع أنّ', '—', 'Er hat zu spät bezahlt, **dabei** hatte er genug Geld.', 'دفع متأخّرًا، مع أنّه كان يملك مالًا كافيًا.'],
      ['dafür (Adverb)', 'في المقابل', '—', 'Der Job ist anstrengend, **dafür** verdient man gut.', 'الوظيفة متعبة، لكن في المقابل الدخل جيّد.']
    ]
  },

  // [da-Wort, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['damit', 'بذلك / به', 'Hier ist ein Stift. Du kannst damit schreiben.', 'هذا قلم. يمكنك أن تكتب به.', '✏️', 'mit'],
    ['dafür', 'لذلك / من أجله', 'Ich habe kein Geld dafür.', 'ليس عندي مال لذلك.', '💰', 'für'],
    ['darauf', 'عليه / إليه', 'Ich warte schon lange darauf.', 'أنتظره منذ مدّة طويلة.', '⏳', 'auf + r'],
    ['darüber', 'عنه', 'Wir sprechen morgen darüber.', 'سنتحدّث عن ذلك غدًا.', '💬', 'über + r'],
    ['daran', 'فيه / به', 'Ich glaube nicht daran.', 'لا أؤمن بذلك.', '💭', 'an + r'],
    ['davon', 'عنه / منه', 'Hast du davon gehört?', 'هل سمعت عن ذلك؟', '👂', 'von'],
    ['dazu', 'لذلك / إليه', 'Was sagst du dazu?', 'ماذا تقول في ذلك؟', '❔', 'zu']
  ],
  praepHinweis: 'لا تقل: Ich warte auf es. الصحيح: Ich warte darauf. ولا تقل: Ich denke daran (عن شخص). الصحيح: Ich denke an ihn / an sie.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'da-Wort oder Pronomen?', ar: 'كلمة da أم ضمير؟', niveau: 'B2', items: [
      { s: 'Wartest du auf den Zug? – Ja, ich warte ___.', o: ['darauf', 'auf ihn', 'worauf'], a: 0, w: 'Sache ← darauf.' },
      { s: 'Wartest du auf Ahmed? – Ja, ich warte ___.', o: ['auf ihn', 'darauf', 'auf es'], a: 0, w: 'Person ← auf ihn.' },
      { s: 'Denkst du an den Termin? – Ja, ich denke ___.', o: ['daran', 'an ihn', 'woran'], a: 0, w: 'Sache.' },
      { s: 'Denkst du an deine Mutter? – Ja, ich denke oft ___.', o: ['an sie', 'daran', 'an es'], a: 0, w: 'Person.' },
      { s: 'Sprecht ihr über das Problem? – Ja, wir sprechen ___.', o: ['darüber', 'über es', 'über ihn'], a: 0, w: 'Sache.' },
      { s: 'Interessierst du dich für Politik? – Nein, ich interessiere mich nicht ___.', o: ['dafür', 'für sie', 'wofür'], a: 0, w: 'Sache.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Frage: wo(r)- oder Präposition + wen?', ar: 'السؤال', niveau: 'B2', items: [
      { s: '___ wartest du? – Auf das Paket.', o: ['Worauf', 'Auf wen', 'Wofür'], a: 0, w: 'Sache.' },
      { s: '___ wartest du? – Auf meine Freundin.', o: ['Auf wen', 'Worauf', 'Wen'], a: 0, w: 'Person.' },
      { s: '___ sprecht ihr? – Über den Film.', o: ['Worüber', 'Über wen', 'Wovon'], a: 0, w: 'Sache.' },
      { s: '___ hast du geträumt? – Von einem Haus am Meer.', o: ['Wovon', 'Von wem', 'Woran'], a: 0, w: 'Sache.' },
      { s: '___ hast du dich geärgert? – Über meinen Chef.', o: ['Über wen', 'Worüber', 'Wogegen'], a: 0, w: 'Person.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze das da-Wort', ar: 'أكمل كلمة da', niveau: 'B2', items: [
      { s: 'Ich freue mich ___, dich zu sehen. (sich freuen auf)', a: ['darauf'], w: 'darauf.' },
      { s: 'Sie hat sich ___ beschwert, dass es so laut ist. (über)', a: ['darüber'], w: 'darüber.' },
      { s: 'Es hängt ___ ab, ob wir Zeit haben. (von)', a: ['davon'], w: 'davon.' },
      { s: 'Kümmerst du dich ___, dass alles fertig ist? (um)', a: ['darum'], w: 'darum.' },
      { s: 'Ich habe mich ___ gewöhnt, Deutsch zu sprechen. (an)', a: ['daran'], w: 'daran.' },
      { s: 'Hier ist ein Messer. Du kannst das Brot ___ schneiden. (mit)', a: ['damit'], w: 'damit.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Ich', 'warte', 'schon', 'lange', 'darauf'], p: '.', alt: [], ar: 'أنتظر ذلك منذ مدّة طويلة.', g: 'darauf.' },
      { w: ['Worüber', 'habt', 'ihr', 'gesprochen'], p: '?', alt: [], ar: 'عمّ تحدّثتم؟', g: 'worüber.' },
      { w: ['Ich', 'freue', 'mich', 'darauf,', 'dass', 'du', 'kommst'], p: '.', alt: [], ar: 'أتطلّع إلى مجيئك.', g: 'Korrelat.' },
      { w: ['Er', 'träumt', 'davon,', 'Arzt', 'zu', 'werden'], p: '.', alt: [], ar: 'يحلم بأن يصبح طبيبًا.', g: 'davon … zu.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Das ist mein neues Handy. Ich telefoniere gern mit es.', f: 9, k: 'damit', w: 'Sache ← damit.' },
      { s: 'Ich warte auf meinen Sohn. Ich warte schon lange darauf.', f: 9, k: 'auf ihn', w: 'Person ← auf ihn.' },
      { s: 'Woran wartest du?', f: 0, k: 'Worauf', w: 'warten auf ← worauf.' },
      { s: 'Ich freue mich dafür, dass du kommst.', f: 3, k: 'darauf', w: 'sich freuen auf (Zukunft) ← darauf.' },
      { s: 'Es hängt davon an, ob es regnet.', f: 3, k: 'ab', w: 'abhängen von: davon ab.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Vor der Reise', ar: 'قبل الرحلة', niveau: 'B2', stimme: 'w',
      saetze: [
        'Nächste Woche fliegen wir nach Luxor. Ich freue mich sehr **darauf**!',
        'Mein Mann kümmert sich **darum**, dass wir die Tickets bekommen.',
        'Ich muss **daran** denken, die Pässe einzupacken.',
        'Die Kinder haben lange **davon** geträumt, die Tempel zu sehen.',
        'Ob wir auch nach Assuan fahren, hängt **davon** ab, wie viel Zeit wir haben.'
      ],
      fragen: [
        { s: 'Wohin fliegt die Familie?', o: ['nach Luxor', 'nach Kairo', 'nach Hurghada'], a: 0, w: 'Luxor.' },
        { s: 'Wer kümmert sich um die Tickets?', o: ['der Mann', 'die Frau', 'die Kinder'], a: 0, w: 'Mann.' },
        { s: 'Woran muss die Frau denken?', o: ['die Pässe einzupacken', 'das Hotel zu buchen', 'Geld zu wechseln'], a: 0, w: 'Pässe.' },
        { s: 'Wovon hängt die Fahrt nach Assuan ab?', o: ['von der Zeit', 'vom Wetter', 'vom Geld'], a: 0, w: 'Zeit.' }
      ] },
    { id: 'h2', titel: 'Der neue Job', ar: 'الوظيفة الجديدة', niveau: 'B2', stimme: 'm',
      saetze: [
        'An meinem neuen Arbeitsplatz muss ich oft Überstunden machen. **Dafür** verdiene ich mehr.',
        'Am Anfang war es schwer, aber jetzt habe ich mich **daran** gewöhnt.',
        'Mein Chef besteht **darauf**, dass alle um 8 Uhr da sind.',
        'Manche Kollegen beschweren sich **darüber**.',
        'Ich arbeite gern mit meinen Kollegen. **Dabei** lerne ich viel.'
      ],
      fragen: [
        { s: 'Was ist positiv an dem Job?', o: ['Er verdient mehr.', 'Er hat mehr Urlaub.', 'Er arbeitet weniger.'], a: 0, w: 'mehr Geld.' },
        { s: 'Wie findet er die Überstunden jetzt?', o: ['Er hat sich daran gewöhnt.', 'Er hasst sie.', 'Er macht keine mehr.'], a: 0, w: 'gewöhnt.' },
        { s: 'Worauf besteht der Chef?', o: ['dass alle um 8 Uhr da sind', 'dass alle Anzüge tragen', 'dass niemand Pause macht'], a: 0, w: '8 Uhr.' },
        { s: 'Was passiert, wenn er mit Kollegen arbeitet?', o: ['Er lernt viel.', 'Er streitet.', 'Er ist müde.'], a: 0, w: 'lernt viel.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich interessiere mich für Musik. Interessierst du dich auch ___?', o: ['dafür', 'für sie', 'wofür'], a: 0, w: 'dafür.' },
    { typ: 'mc', s: 'Ich habe mich über meinen Nachbarn geärgert. Ich habe mich ___ geärgert.', o: ['über ihn', 'darüber', 'worüber'], a: 0, w: 'Person.' },
    { typ: 'mc', s: '___ denkst du gerade? – An meinen Urlaub.', o: ['Woran', 'An wen', 'Worauf'], a: 0, w: 'Sache.' },
    { typ: 'mc', s: '___ denkst du gerade? – An meine Tochter.', o: ['An wen', 'Woran', 'Wen'], a: 0, w: 'Person.' },
    { typ: 'mc', s: 'Ich freue mich ___, dass du mich besuchst.', o: ['darüber', 'dafür', 'dagegen'], a: 0, w: 'sich freuen über (Gegenwart).' },
    { typ: 'mc', s: 'Das hängt ___ ab, wann du kommst.', o: ['davon', 'daran', 'darauf'], a: 0, w: 'abhängen von.' },
    { typ: 'mc', s: 'Kannst du dich ___ kümmern?', o: ['darum', 'damit', 'darüber'], a: 0, w: 'sich kümmern um.' },
    { typ: 'mc', s: 'Ich habe einen neuen Laptop. Ich arbeite gern ___.', o: ['damit', 'mit ihm', 'womit'], a: 0, w: 'damit.' },
    { typ: 'mc', s: '___ hast du Angst? – Vor der Prüfung.', o: ['Wovor', 'Vor wem', 'Worauf'], a: 0, w: 'Sache ← wovor.' },
    { typ: 'mc', s: 'Die Wohnung ist teuer, ___ liegt sie sehr zentral.', o: ['dafür', 'daher', 'davon'], a: 0, w: 'dafür = في المقابل.' },
    { typ: 'mc', s: 'Er kocht und hört ___ Musik.', o: ['dabei', 'dafür', 'davon'], a: 0, w: 'dabei = gleichzeitig.' },
    { typ: 'mc', s: 'Erst arbeiten wir, ___ machen wir Pause.', o: ['danach', 'dabei', 'daran'], a: 0, w: 'danach.' },
    { typ: 'luecke', s: 'Ich warte auf das Ergebnis. Ich warte ___.', a: ['darauf'], w: 'darauf.' },
    { typ: 'luecke', s: 'Wir sprechen über den Plan. Wir sprechen ___.', a: ['darüber'], w: 'darüber.' },
    { typ: 'luecke', s: '___ hast du gesprochen? – Über meine Arbeit.', a: ['Worüber'], w: 'Worüber.' },
    { typ: 'luecke', s: 'Er träumt ___, reich zu werden.', a: ['davon'], w: 'davon.' },
    { typ: 'luecke', s: 'Ich habe mich ___ gewöhnt, allein zu wohnen.', a: ['daran'], w: 'daran.' },
    { typ: 'luecke', s: 'Achten Sie bitte ___, das Licht auszumachen.', a: ['darauf'], w: 'darauf.' },
    { typ: 'luecke', s: 'Ich denke oft an meinen Opa. Ich denke oft an ___.', a: ['ihn'], w: 'ihn.' },
    { typ: 'luecke', s: 'Was sagst du ___? (zu)', a: ['dazu'], w: 'dazu.' }
  ]
};
