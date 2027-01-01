/* Grammatiktrainer – Modul Verben, Nomen und Adjektive mit Präpositionen (B2)
   Präpositionalergänzung; Verb → Nomen → Adjektiv mit derselben Präposition; Fragen mit wo(r)-/Präp. + wen/wem; Pronomen da(r)-/Präp. + Person; Vorverweis da(r)- + dass/Infinitiv */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-praep-ergaenzungen'] = {
  id: 'b2-praep-ergaenzungen', titel: 'Verben, Nomen und Adjektive mit Präpositionen', ar: 'أفعال وأسماء وصفات مع حروف جرّ ثابتة', niveau: 'B2',
  intro: 'كثير من الأفعال تحتاج حرف جرّ ثابتًا: sich interessieren für. والاسم والصفة من نفس العائلة يأخذان غالبًا نفس الحرف: das Interesse an، interessiert an. في هذا الدرس نتعلّم النظام كلّه: السؤال بـ worauf، والإشارة بـ darauf، وجملة dass بعد darauf.',
  tabVerben: ['🔗', 'التعبيرات'],
  tabPraep: ['❔', 'wo(r)- / da(r)-'],
  verbenTitel: 'Verb – Nomen – Adjektiv',
  verbenAr: 'نفس الحرف في الفعل والاسم والصفة',
  verbenText: 'العمود الثالث يبيّن الحرف والإعراب.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن تعبير',
  praepTitel: 'Fragen und Pronomen',
  praepAr: 'السؤال والإشارة مع حروف الجرّ',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى الأفعال والأسماء مع حروف الجرّ. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Feste Präpositionen', ar: 'حرف جرّ ثابت مع الفعل', svg: '',
      text: 'الحرف هنا لا يعني مكانًا أو زمانًا، بل هو جزء من الفعل. يجب أن نحفظ الفعل مع الحرف والإعراب معًا.',
      bsp: [['Ich warte **auf den** Bus.', 'أنتظر الحافلة.'],
            ['Sie denkt oft **an ihre** Familie in Ägypten.', 'تفكّر كثيرًا في عائلتها في مصر.'],
            ['Wir haben **über das** Problem gesprochen.', 'تحدّثنا عن المشكلة.']] },
    { titel: 'Verb – Nomen – Adjektiv', ar: 'من الفعل إلى الاسم والصفة', svg: '',
      text: 'غالبًا يبقى الحرف نفسه: sich freuen auf → die Vorfreude auf. لكن انتبه: sich interessieren für، ولكن das Interesse an و interessiert an.',
      bsp: [['Ich **bereite mich auf** die Prüfung **vor**. → die Vorbereitung **auf** die Prüfung', 'أستعدّ للامتحان ← الاستعداد للامتحان'],
            ['Er **hat Angst vor** Hunden. → ängstlich', 'يخاف من الكلاب.'],
            ['Sie ist **stolz auf** ihren Sohn.', 'هي فخورة بابنها.']] },
    { titel: 'Fragen: worauf? – auf wen?', ar: 'السؤال عن شيء أو عن شخص', svg: '',
      text: 'عن شيء: wo + حرف (وإذا بدأ الحرف بحرف متحرّك: wor-): Worauf wartest du? عن شخص: حرف + wen / wem: Auf wen wartest du?',
      bsp: [['**Worauf** wartest du? – **Auf den** Bus.', 'ماذا تنتظر؟ – الحافلة.'],
            ['**Auf wen** wartest du? – **Auf meinen** Bruder.', 'من تنتظر؟ – أخي.'],
            ['**Wovon** träumst du? – **Von einer** Reise nach Berlin.', 'بماذا تحلم؟ – برحلة إلى برلين.']] },
    { titel: 'Pronomen: darauf – auf ihn', ar: 'الإشارة إلى شيء أو إلى شخص', svg: '',
      text: 'لشيء: da + حرف (dar- قبل حرف متحرّك): Ich warte darauf. لشخص: حرف + ضمير: Ich warte auf ihn.',
      bsp: [['Freust du dich auf den Urlaub? – Ja, ich freue mich sehr **darauf**.', 'هل تفرح بالإجازة؟ – نعم، أفرح بها جدًّا.'],
            ['Denkst du an deine Oma? – Ja, ich denke oft **an sie**.', 'هل تفكّر في جدّتك؟ – نعم، أفكّر فيها كثيرًا.']] },
    { titel: 'da(r)- + Nebensatz', ar: 'da(r)- مع جملة dass أو zu', svg: 'nebensatz',
      text: 'إذا جاء بعد الفعل جملة كاملة بدل الاسم، نستخدم da(r)- في الجملة الرئيسية كإشارة مسبقة، ثم dass أو مصدر مع zu.',
      bsp: [['Ich freue mich **darauf, dass** du kommst.', 'أفرح بأنّك ستأتي.'],
            ['Er hat sich **daran** gewöhnt, früh **aufzustehen**.', 'تعوّد على الاستيقاظ مبكّرًا.'],
            ['Es hängt **davon** ab, **ob** ich Zeit habe.', 'هذا يتوقّف على ما إذا كان عندي وقت.']] }
  ],

  tabellen: [
    { titel: 'wo(r)- und da(r)-', ar: 'wo(r)- وda(r)-',
      kopf: ['Präposition', 'Frage (Sache)', 'Pronomen (Sache)', 'Person'],
      zeilen: [['auf', 'worauf?', 'darauf', 'auf wen? – auf ihn'], ['an', 'woran?', 'daran', 'an wen? – an sie'], ['über', 'worüber?', 'darüber', 'über wen? – über ihn'], ['für', 'wofür?', 'dafür', 'für wen? – für dich'], ['mit', 'womit?', 'damit', 'mit wem? – mit ihr'], ['von', 'wovon?', 'davon', 'von wem? – von ihm'], ['nach', 'wonach?', 'danach', 'nach wem? – nach ihm'], ['vor', 'wovor?', 'davor', 'vor wem? – vor ihm']] },
    { titel: 'Eine Familie – eine Präposition', ar: 'عائلة واحدة – حرف واحد',
      kopf: ['Verb', 'Nomen', 'Adjektiv'],
      zeilen: [['sich freuen auf', 'die Vorfreude auf', '—'], ['sich interessieren für', 'das Interesse an', 'interessiert an'], ['sich ärgern über', 'der Ärger über', 'ärgerlich über'], ['sich fürchten vor', 'die Angst vor', 'ängstlich'], ['sich beschäftigen mit', 'die Beschäftigung mit', 'beschäftigt mit'], ['abhängen von', 'die Abhängigkeit von', 'abhängig von'], ['sich bewerben um', 'die Bewerbung um', '—'], ['teilnehmen an', 'die Teilnahme an', '—']] }
  ],

  // [Ausdruck, Arabisch, Präposition + Kasus, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['warten auf', 'ينتظر', 'auf + A', 'Wir warten schon lange **auf den** Bus.', 'ننتظر الحافلة منذ وقت طويل.'],
      ['sich freuen auf', 'يتطلّع إلى', 'auf + A', 'Ich freue mich **auf das** Wochenende.', 'أتطلّع إلى نهاية الأسبوع.'],
      ['denken an', 'يفكّر في', 'an + A', 'Ich denke oft **an meine** Kindheit.', 'أفكّر كثيرًا في طفولتي.'],
      ['sprechen über', 'يتحدّث عن', 'über + A', 'Wir sprechen **über den** Film.', 'نتحدّث عن الفيلم.'],
      ['Angst haben vor', 'يخاف من', 'vor + D', 'Mein Sohn hat Angst **vor dem** Zahnarzt.', 'ابني يخاف من طبيب الأسنان.'],
      ['stolz sein auf', 'فخور بـ', 'auf + A', 'Die Eltern sind stolz **auf ihre** Tochter.', 'الوالدان فخوران بابنتهما.']
    ],
    b2: [
      ['das Interesse an', 'الاهتمام بـ', 'an + D', 'Er hat großes Interesse **an der** Geschichte Ägyptens.', 'عنده اهتمام كبير بتاريخ مصر.'],
      ['abhängig sein von', 'معتمد على', 'von + D', 'Der Preis ist abhängig **von der** Saison.', 'السعر يعتمد على الموسم.'],
      ['die Teilnahme an', 'المشاركة في', 'an + D', 'Die Teilnahme **am** Kurs ist kostenlos.', 'المشاركة في الدورة مجّانية.'],
      ['sich gewöhnen an', 'يتعوّد على', 'an + A', 'Ich habe mich **an das** kalte Wetter gewöhnt.', 'تعوّدت على الطقس البارد.'],
      ['zufrieden sein mit', 'راضٍ عن', 'mit + D', 'Der Chef ist sehr zufrieden **mit deiner** Arbeit.', 'المدير راضٍ جدًّا عن عملك.'],
      ['die Bewerbung um', 'التقدّم لـ', 'um + A', 'Vielen Dank für Ihre Bewerbung **um die** Stelle.', 'شكرًا جزيلًا على تقدّمك للوظيفة.'],
      ['verantwortlich sein für', 'مسؤول عن', 'für + A', 'Wer ist verantwortlich **für die** Planung?', 'من المسؤول عن التخطيط؟'],
      ['die Kritik an', 'الانتقاد لـ', 'an + D', 'Es gab viel Kritik **an dem** neuen Gesetz.', 'كان هناك انتقاد كثير للقانون الجديد.']
    ]
  },

  // [Form, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['wo + Präp.', 'سؤال عن شيء', 'Wofür interessierst du dich?', 'بماذا تهتمّ؟', '❔', 'vor Konsonant: wo-'],
    ['wor + Präp.', 'سؤال عن شيء', 'Worüber sprecht ihr?', 'عن ماذا تتحدّثون؟', '❓', 'vor Vokal: wor-'],
    ['Präp. + wen/wem', 'سؤال عن شخص', 'Mit wem sprichst du?', 'مع من تتحدّث؟', '👤', 'Kasus der Präposition'],
    ['da(r) + Präp.', 'إشارة إلى شيء', 'Ich denke daran.', 'أفكّر في ذلك.', '👉', 'vor Vokal: dar-'],
    ['Präp. + Pronomen', 'إشارة إلى شخص', 'Ich denke an dich.', 'أفكّر فيك.', '🫵', 'für Personen'],
    ['da(r)-, dass …', 'إشارة إلى جملة', 'Ich achte darauf, dass …', 'أنتبه إلى أنّ …', '➡️', 'auch mit zu + Infinitiv']
  ],
  praepHinweis: 'للأشياء: worauf / darauf. للأشخاص: auf wen / auf ihn. هذا الفرق مهمّ جدًّا في الكتابة والكلام.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Präposition?', ar: 'أيّ حرف؟', niveau: 'B2', items: [
      { s: 'Ich interessiere mich sehr ___ Politik.', o: ['für', 'an', 'über'], a: 0, w: 'sich interessieren für.' },
      { s: 'Sie hat großes Interesse ___ Fotografie.', o: ['an', 'für', 'auf'], a: 0, w: 'das Interesse an.' },
      { s: 'Wir müssen uns ___ die Prüfung vorbereiten.', o: ['auf', 'für', 'an'], a: 0, w: 'sich vorbereiten auf.' },
      { s: 'Das hängt ___ dem Wetter ab.', o: ['von', 'an', 'mit'], a: 0, w: 'abhängen von.' },
      { s: 'Ich habe mich ___ die laute Musik geärgert.', o: ['über', 'auf', 'an'], a: 0, w: 'sich ärgern über.' },
      { s: 'Er hat sich ___ einen Studienplatz beworben.', o: ['um', 'für', 'auf'], a: 0, w: 'sich bewerben um.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Sache oder Person?', ar: 'شيء أم شخص؟', niveau: 'B2', items: [
      { s: '___ wartest du? – Auf meine Schwester.', o: ['Auf wen', 'Worauf', 'Wovon'], a: 0, w: 'Person ← auf wen.' },
      { s: '___ denkst du? – An die Prüfung.', o: ['Woran', 'An wen', 'Wofür'], a: 0, w: 'Sache ← woran.' },
      { s: 'Freust du dich auf die Ferien? – Ja, ich freue mich ___.', o: ['darauf', 'auf sie', 'worauf'], a: 0, w: 'Sache ← darauf.' },
      { s: 'Sprichst du oft über deinen Chef? – Nein, ich spreche selten ___.', o: ['über ihn', 'darüber', 'worüber'], a: 0, w: 'Person ← über ihn.' },
      { s: '___ hast du Angst? – Vor Spinnen.', o: ['Wovor', 'Vor wem', 'Davor'], a: 0, w: 'Sache ← wovor.' },
      { s: '___ hast du telefoniert? – Mit meinem Vater.', o: ['Mit wem', 'Womit', 'Damit'], a: 0, w: 'Person ← mit wem.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze wo(r)- oder da(r)-', ar: 'أكمل بـ wo(r)- أو da(r)-', niveau: 'B2', items: [
      { s: '___über habt ihr gestern gesprochen? (Frage)', a: ['Wor', 'wor'], w: 'vor Vokal: wor-.' },
      { s: 'Ich habe keine Lust ___auf. (Pronomen)', a: ['dar'], w: 'vor Vokal: dar-.' },
      { s: '___mit schreibst du? – Mit einem Bleistift. (Frage)', a: ['Wo', 'wo'], w: 'vor Konsonant: wo-.' },
      { s: 'Ich erinnere mich gern ___an. (Pronomen)', a: ['dar'], w: 'dar- vor an.' },
      { s: 'Ich achte ___rauf, dass die Kinder pünktlich sind.', a: ['da'], w: 'darauf, dass …' },
      { s: '___für interessierst du dich? (Frage)', a: ['Wo', 'wo'], w: 'wofür.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Ich', 'freue', 'mich', 'darauf,', 'dass', 'du', 'kommst'], p: '.', alt: [], ar: 'أفرح بأنّك ستأتي.', g: 'darauf, dass …' },
      { w: ['Sie', 'hat', 'sich', 'daran', 'gewöhnt,', 'früh', 'aufzustehen'], p: '.', alt: [], ar: 'تعوّدت على الاستيقاظ مبكّرًا.', g: 'daran + zu-Infinitiv.' },
      { w: ['Er', 'ist', 'sehr', 'zufrieden', 'mit', 'seiner', 'neuen', 'Wohnung'], p: '.', alt: [], ar: 'هو راضٍ جدًّا عن شقّته الجديدة.', g: 'zufrieden mit + D.' },
      { w: ['Wofür', 'interessierst', 'du', 'dich', 'am', 'meisten'], p: '?', alt: [], ar: 'بماذا تهتمّ أكثر شيء؟', g: 'Frage mit wo-.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Ich warte seit einer Stunde für den Bus.', f: 5, k: 'auf', w: 'warten auf.' },
      { s: 'Sie hat großes Interesse für moderne Kunst.', f: 4, k: 'an', w: 'das Interesse an.' },
      { s: 'Wovon hast du geträumt? – Von meiner Oma. Ich träume oft davon.', f: 11, k: 'von ihr', w: 'Person ← von ihr.' },
      { s: 'Wir sind sehr zufrieden über das Ergebnis.', f: 4, k: 'mit', w: 'zufrieden mit.' },
      { s: 'Ich freue mich schon sehr darüber, dass du nächste Woche kommst.', f: 5, k: 'darauf,', w: 'Zukunft ← sich freuen auf.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Die Prüfung', ar: 'الامتحان', niveau: 'B2', stimme: 'w',
      saetze: [
        'Im Moment **bereite** ich mich **auf** die B2-Prüfung **vor**.',
        'Ich **interessiere** mich sehr **für** die deutsche Sprache, aber die Grammatik ist schwer.',
        'Besonders **Angst** habe ich **vor** der mündlichen Prüfung.',
        'Meine Lehrerin sagt, dass es **davon abhängt**, wie viel ich spreche.',
        'Deshalb **achte** ich **darauf**, jeden Tag mit meinen Kollegen Deutsch zu sprechen.'
      ],
      fragen: [
        { s: 'Worauf bereitet sich die Frau vor?', o: ['auf die B2-Prüfung', 'auf eine Reise', 'auf ein Interview'], a: 0, w: 'auf die B2-Prüfung.' },
        { s: 'Wovor hat sie Angst?', o: ['vor der mündlichen Prüfung', 'vor der Grammatik', 'vor ihrer Lehrerin'], a: 0, w: 'vor der mündlichen Prüfung.' },
        { s: 'Wovon hängt der Erfolg ab?', o: ['davon, wie viel sie spricht', 'vom Wetter', 'vom Lehrbuch'], a: 0, w: 'davon, wie viel sie spricht.' },
        { s: 'Was macht sie jeden Tag?', o: ['Sie spricht Deutsch mit Kollegen.', 'Sie liest Zeitung.', 'Sie schreibt Briefe.'], a: 0, w: 'mit ihren Kollegen Deutsch sprechen.' }
      ] },
    { id: 'h2', titel: 'Ein Leben in Deutschland', ar: 'حياة في ألمانيا', niveau: 'B2', stimme: 'm',
      saetze: [
        'Als ich nach Deutschland kam, musste ich mich **an** vieles **gewöhnen**.',
        'Am Anfang habe ich oft **an** meine Familie in Alexandria **gedacht**.',
        'Heute bin ich sehr **zufrieden mit** meinem Leben hier.',
        'Ich **nehme** regelmäßig **an** einem Fußballtraining **teil**.',
        'Und ich **freue** mich schon **darauf**, dass meine Eltern mich im Sommer besuchen.'
      ],
      fragen: [
        { s: 'Woran musste sich der Mann gewöhnen?', o: ['an vieles', 'an nichts', 'nur an das Essen'], a: 0, w: 'an vieles.' },
        { s: 'An wen hat er oft gedacht?', o: ['an seine Familie', 'an seinen Chef', 'an seine Lehrerin'], a: 0, w: 'an seine Familie in Alexandria.' },
        { s: 'Woran nimmt er teil?', o: ['an einem Fußballtraining', 'an einem Sprachkurs', 'an einem Kochkurs'], a: 0, w: 'an einem Fußballtraining.' },
        { s: 'Worauf freut er sich?', o: ['auf den Besuch seiner Eltern', 'auf den Urlaub', 'auf das Training'], a: 0, w: 'Die Eltern kommen im Sommer.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich warte ___ deine Antwort.', o: ['auf', 'für', 'an'], a: 0, w: 'warten auf.' },
    { typ: 'mc', s: 'Sie hat kein Interesse ___ Fußball.', o: ['an', 'für', 'über'], a: 0, w: 'das Interesse an.' },
    { typ: 'mc', s: '___ sprecht ihr? – Über das Wetter.', o: ['Worüber', 'Über wen', 'Darüber'], a: 0, w: 'Sache ← worüber.' },
    { typ: 'mc', s: '___ denkst du? – An meinen Bruder.', o: ['An wen', 'Woran', 'Daran'], a: 0, w: 'Person ← an wen.' },
    { typ: 'mc', s: 'Hast du Lust auf Kino? – Ja, ich habe große Lust ___.', o: ['darauf', 'auf es', 'worauf'], a: 0, w: 'Sache ← darauf.' },
    { typ: 'mc', s: 'Die Kinder haben Angst ___ dem Gewitter.', o: ['vor', 'von', 'für'], a: 0, w: 'Angst vor + D.' },
    { typ: 'mc', s: 'Er ist verantwortlich ___ die Finanzen.', o: ['für', 'über', 'an'], a: 0, w: 'verantwortlich für.' },
    { typ: 'mc', s: 'Ich habe mich ___ gewöhnt, im Büro zu essen.', o: ['daran', 'darauf', 'dafür'], a: 0, w: 'sich gewöhnen an ← daran.' },
    { typ: 'mc', s: 'Das hängt ___ ab, wie viel es kostet.', o: ['davon', 'daran', 'darauf'], a: 0, w: 'abhängen von ← davon.' },
    { typ: 'mc', s: 'Sie ist stolz ___ ihre Kinder.', o: ['auf', 'über', 'für'], a: 0, w: 'stolz auf + A.' },
    { typ: 'mc', s: '___ hast du dich beworben? – Um eine Stelle als Pfleger.', o: ['Worum', 'Um wen', 'Wofür'], a: 0, w: 'sich bewerben um ← worum.' },
    { typ: 'mc', s: 'Vielen Dank ___ Ihre Hilfe.', o: ['für', 'an', 'über'], a: 0, w: 'danken für / der Dank für.' },
    { typ: 'luecke', s: 'Ich freue mich ___ die Ferien. (Zukunft)', a: ['auf'], w: 'sich freuen auf.' },
    { typ: 'luecke', s: 'Wir haben lange ___ das Problem diskutiert.', a: ['über'], w: 'diskutieren über.' },
    { typ: 'luecke', s: '___ interessierst du dich? (Frage, Sache, für)', a: ['Wofür', 'wofür'], w: 'wofür.' },
    { typ: 'luecke', s: 'Ich erinnere mich gut ___. (Pronomen, Sache, an)', a: ['daran'], w: 'daran.' },
    { typ: 'luecke', s: 'Er nimmt ___ einem Deutschkurs teil.', a: ['an'], w: 'teilnehmen an.' },
    { typ: 'luecke', s: 'Sie ist sehr zufrieden ___ ihrem neuen Job.', a: ['mit'], w: 'zufrieden mit.' },
    { typ: 'luecke', s: 'Denkst du an deine Mutter? – Ja, ich denke oft an ___.', a: ['sie'], w: 'Person ← an sie.' },
    { typ: 'luecke', s: 'Ich achte ___, dass alles sauber ist. (auf)', a: ['darauf'], w: 'darauf, dass …' }
  ]
};
