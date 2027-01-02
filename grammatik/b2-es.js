/* Grammatiktrainer – Modul „Es“ (B2)
   es als Pronomen; obligatorisches es (Wetter, Zeit, es gibt, es geht, feste Ausdrücke); Platzhalter-es (Vorfeld, entfällt bei Umstellung); Korrelat-es (für dass-/zu-Satz); es im Passiv ohne Subjekt */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-es'] = {
  id: 'b2-es', titel: '„Es“', ar: 'استخدامات es', niveau: 'B2',
  intro: 'الكلمة es لها استخدامات كثيرة: ضمير (das Buch → es)، وفاعل ثابت لا يمكن حذفه (es regnet، es gibt)، وكلمة تملأ المكان الأوّل فقط (Es kamen viele Gäste)، وكلمة تشير إلى جملة لاحقة (Es freut mich, dass …). المهمّ أن تعرف متى يبقى es ومتى يختفي.',
  tabVerben: ['🔤', 'التعبيرات'],
  tabPraep: ['🧩', 'أنواع es'],
  verbenTitel: 'Feste Ausdrücke mit es',
  verbenAr: 'تعبيرات ثابتة مع es',
  verbenText: 'العمود الثالث: هل يبقى es دائمًا؟',
  verbenSuche: 'Ausdruck suchen … · ابحث عن تعبير',
  praepTitel: 'Welches es?',
  praepAr: 'أيّ es؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى es. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'es als Pronomen', ar: 'es كضمير', svg: 'genus-endungen',
      text: 'es يعود على اسم محايد (das). في Akkusativ يبقى es أيضًا.',
      bsp: [['Wo ist das Buch? – **Es** liegt auf dem Tisch.', 'أين الكتاب؟ – هو على الطاولة.'],
            ['Das Kind weint. Ich tröste **es**.', 'الطفل يبكي. أنا أواسيه.']] },
    { titel: 'Festes es', ar: 'es الثابت', svg: '',
      text: 'مع الطقس والوقت وبعض التعبيرات يكون es فاعلًا ثابتًا، ولا يختفي أبدًا، حتّى إذا تغيّر مكانه.',
      bsp: [['**Es** regnet. / Heute regnet **es**.', 'إنّها تمطر / اليوم تمطر.'],
            ['**Es** ist schon 10 Uhr.', 'الساعة العاشرة بالفعل.'],
            ['In Kairo gibt **es** viele Museen.', 'في القاهرة يوجد متاحف كثيرة.']] },
    { titel: 'Platzhalter im Vorfeld', ar: 'es يملأ المكان الأوّل', svg: '',
      text: 'أحيانًا نضع es في المكان الأوّل فقط لنؤخّر الفاعل الحقيقيّ. الفعل يتّفق مع الفاعل الحقيقيّ. إذا بدأنا بكلمة أخرى، يختفي es.',
      bsp: [['**Es** kamen viele Gäste. → Viele Gäste kamen.', 'جاء ضيوف كثيرون.'],
            ['**Es** war einmal ein König. → Einmal war ein König …', 'كان يا ما كان ملك …']] },
    { titel: 'es als Korrelat', ar: 'es يشير إلى جملة', svg: 'nebensatz',
      text: 'es في الجملة الرئيسية يشير إلى جملة dass أو zu بعدها. إذا جاءت جملة dass أوّلًا، يختفي es غالبًا.',
      bsp: [['**Es** freut mich, **dass** du kommst. → Dass du kommst, freut mich.', 'يسعدني أنّك ستأتي.'],
            ['Ich finde **es** wichtig, pünktlich **zu** sein.', 'أرى أنّه من المهمّ أن تكون في الموعد.']] },
    { titel: 'es im Passiv', ar: 'es في المبني للمجهول', svg: '',
      text: 'في المجهول بدون فاعل يأتي es في المكان الأوّل فقط. إذا بدأنا بكلمة أخرى، يختفي.',
      bsp: [['**Es** wird viel gelacht. → Hier wird viel gelacht.', 'يضحك الناس كثيرًا / هنا يضحكون كثيرًا.'],
            ['**Es** wird gebeten, nicht zu rauchen.', 'يُرجى عدم التدخين.']] }
  ],

  tabellen: [
    { titel: 'Bleibt es oder nicht?', ar: 'هل يبقى es؟',
      kopf: ['Typ', 'Beispiel', 'Umstellung'],
      zeilen: [['Pronomen', 'Es (das Buch) ist neu.', 'Neu ist es. (bleibt)'], ['Wetter / Zeit', 'Es schneit.', 'Heute schneit es. (bleibt)'], ['es gibt / es geht', 'Es gibt ein Problem.', 'Jetzt gibt es ein Problem. (bleibt)'], ['Platzhalter', 'Es warten viele Leute.', 'Viele Leute warten. (weg)'], ['Korrelat', 'Es ist schön, dass du da bist.', 'Dass du da bist, ist schön. (weg)'], ['Passiv', 'Es wird getanzt.', 'Heute wird getanzt. (weg)']] },
    { titel: 'Feste Ausdrücke', ar: 'تعبيرات ثابتة',
      kopf: ['Ausdruck', 'Arabisch'],
      zeilen: [['Es gibt …', 'يوجد'], ['Wie geht es dir?', 'كيف حالك؟'], ['Es geht um …', 'الموضوع يدور حول'], ['Es handelt sich um …', 'الأمر يتعلّق بـ'], ['Es kommt darauf an.', 'هذا يعتمد.'], ['Es tut mir leid.', 'أنا آسف.'], ['Es eilt.', 'الأمر عاجل.'], ['Es klingelt.', 'الجرس يرنّ.']] }
  ],

  // [Ausdruck, Arabisch, Info, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['es regnet / es schneit', 'تمطر / تثلج', 'bleibt immer', 'Morgen schneit **es** in den Bergen.', 'غدًا ستثلج في الجبال.'],
      ['es gibt + Akk.', 'يوجد', 'bleibt immer', 'Hier gibt **es** einen guten Bäcker.', 'هنا يوجد خبّاز جيّد.'],
      ['Wie geht es …?', 'كيف حال …؟', 'bleibt immer', 'Wie geht **es** deiner Mutter?', 'كيف حال والدتك؟'],
      ['es ist … Uhr', 'الساعة …', 'bleibt immer', 'Jetzt ist **es** schon halb acht.', 'الآن الساعة السابعة والنصف بالفعل.'],
      ['es tut mir leid', 'أنا آسف', 'bleibt immer', '**Es** tut mir leid, dass ich zu spät bin.', 'آسف لأنّني تأخّرت.'],
      ['es klingelt', 'الجرس يرنّ', 'bleibt immer', 'Hör mal, **es** klingelt an der Tür!', 'اسمع، الجرس يرنّ على الباب!']
    ],
    b2: [
      ['es geht um + Akk.', 'الموضوع حول', 'bleibt immer', 'In dem Film geht **es** um eine Familie in Kairo.', 'الفيلم يدور حول عائلة في القاهرة.'],
      ['es handelt sich um', 'الأمر يتعلّق بـ', 'bleibt immer', 'Bei dem Problem handelt **es** sich um einen Fehler im System.', 'المشكلة تتعلّق بخطأ في النظام.'],
      ['es kommt auf … an', 'يعتمد على', 'bleibt immer', '**Es** kommt auf das Wetter an.', 'هذا يعتمد على الطقس.'],
      ['es fällt mir leicht / schwer', 'يسهل / يصعب عليّ', 'Korrelat (bleibt meist)', '**Es** fällt mir schwer, früh aufzustehen.', 'يصعب عليّ الاستيقاظ مبكّرًا.'],
      ['es lohnt sich', 'يستحقّ', 'bleibt meist', '**Es** lohnt sich, das Museum zu besuchen.', 'يستحقّ المتحف الزيارة.'],
      ['es freut mich, dass', 'يسعدني أنّ', 'Korrelat (weg bei Umstellung)', '**Es** freut mich, dass Sie gekommen sind.', 'يسعدني أنّكم حضرتم.'],
      ['es wird … (Passiv)', 'يُـ… (بلا فاعل)', 'Platzhalter (weg)', '**Es** wird gebeten, die Handys auszuschalten.', 'يُرجى إطفاء الهواتف.'],
      ['es ist mir egal', 'لا يهمّني', 'bleibt meist', '**Es** ist mir egal, wer gewinnt.', 'لا يهمّني من يفوز.']
    ]
  },

  // [Typ, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Pronomen', 'ضمير', 'Das Auto ist neu. Es fährt gut.', 'السيّارة جديدة. هي تسير جيّدًا.', '🚗', 'ersetzt ein neutrales Nomen'],
    ['Wetter / Zeit', 'الطقس والوقت', 'Heute ist es sehr heiß.', 'اليوم الجوّ حارّ جدًّا.', '☀️', 'bleibt immer'],
    ['feste Ausdrücke', 'تعبيرات ثابتة', 'Worum geht es?', 'حول ماذا يدور الموضوع؟', '📌', 'bleibt immer'],
    ['Platzhalter', 'يملأ المكان', 'Es kamen 50 Leute zum Fest.', 'جاء 50 شخصًا إلى الحفل.', '🪑', 'nur auf Position 1, Verb nach Subjekt'],
    ['Korrelat', 'يشير إلى جملة', 'Es ist gut, dass du hilfst.', 'من الجيّد أنّك تساعد.', '👉', 'weg, wenn dass-Satz vorn steht'],
    ['Passiv ohne Subjekt', 'مجهول بلا فاعل', 'Es wird hier nicht geraucht.', 'لا يُدخَّن هنا.', '🚭', 'weg bei Umstellung']
  ],
  praepHinweis: 'اختبار سريع: غيّر بداية الجملة. إذا بقي es ← es ثابت (Heute regnet es). إذا اختفى ← es مكان فقط (Heute kamen viele Gäste).',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Mit oder ohne es?', ar: 'مع es أم بدونه؟', niveau: 'B2', items: [
      { s: 'Heute regnet ___.', o: ['es', '—'], a: 0, w: 'Wetter ← es bleibt.' },
      { s: 'Heute kamen ___ viele Gäste.', o: ['—', 'es'], a: 0, w: 'Platzhalter ← fällt weg.' },
      { s: 'In Hannover gibt ___ viele Parks.', o: ['es', '—'], a: 0, w: 'es gibt ← bleibt.' },
      { s: 'Dass du kommst, freut ___ mich.', o: ['—', 'es'], a: 0, w: 'Korrelat ← weg, wenn dass-Satz vorn.' },
      { s: 'Hier wird ___ nicht geparkt.', o: ['—', 'es'], a: 0, w: 'Passiv ← weg bei Umstellung.' },
      { s: 'Wie geht ___ Ihnen?', o: ['es', '—'], a: 0, w: 'fester Ausdruck.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Welches es ist das?', ar: 'أيّ نوع من es؟', niveau: 'B2', items: [
      { s: 'Das Handy ist kaputt. Es funktioniert nicht.', o: ['Pronomen', 'Platzhalter', 'Wetter'], a: 0, w: 'es = das Handy.' },
      { s: 'Es schneit seit gestern.', o: ['Wetter', 'Pronomen', 'Korrelat'], a: 0, w: 'Wetter.' },
      { s: 'Es warten drei Patienten.', o: ['Platzhalter', 'Pronomen', 'Wetter'], a: 0, w: 'Subjekt = drei Patienten.' },
      { s: 'Es ist wichtig, dass alle kommen.', o: ['Korrelat', 'Wetter', 'Pronomen'], a: 0, w: 'verweist auf den dass-Satz.' },
      { s: 'In dem Buch geht es um die Liebe.', o: ['fester Ausdruck', 'Pronomen', 'Platzhalter'], a: 0, w: 'es geht um.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze es', ar: 'أكمل بـ es', niveau: 'B2', items: [
      { s: 'Morgen wird ___ wärmer. (Wetter)', a: ['es'], w: 'es bleibt.' },
      { s: '___ tut mir leid.', a: ['Es'], w: 'Es.' },
      { s: 'In unserer Straße gibt ___ einen Supermarkt.', a: ['es'], w: 'es.' },
      { s: 'Bei dem Termin geht ___ um Ihren Vertrag.', a: ['es'], w: 'es.' },
      { s: 'Ich finde ___ toll, dass du Deutsch lernst.', a: ['es'], w: 'Korrelat nach finden.' },
      { s: '___ kommt darauf an, wie viel Zeit wir haben.', a: ['Es'], w: 'Es kommt darauf an.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Heute', 'gibt', 'es', 'Fisch', 'zum', 'Mittagessen'], p: '.', alt: [], ar: 'اليوم يوجد سمك على الغداء.', g: 'es gibt bleibt.' },
      { w: ['Es', 'freut', 'mich,', 'dass', 'du', 'da', 'bist'], p: '.', alt: [], ar: 'يسعدني أنّك هنا.', g: 'Korrelat.' },
      { w: ['Worum', 'geht', 'es', 'in', 'dem', 'Film'], p: '?', alt: [], ar: 'حول ماذا يدور الفيلم؟', g: 'es geht um.' },
      { w: ['Im', 'Sommer', 'ist', 'es', 'sehr', 'heiß'], p: '.', alt: [], ar: 'في الصيف الجوّ حارّ جدًّا.', g: 'Wetter.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Heute regnet sehr stark.', f: 1, k: 'regnet es', w: 'Wetter-es bleibt: Heute regnet es sehr stark.' },
      { s: 'Gestern kamen es viele Gäste.', f: 2, k: '(weg)', w: 'Platzhalter fällt weg.' },
      { s: 'Es kam viele Leute zur Party.', f: 1, k: 'kamen', w: 'Verb nach dem echten Subjekt (viele Leute) ← kamen.' },
      { s: 'In Kairo gibt viele alte Moscheen.', f: 2, k: 'gibt es', w: 'es gibt bleibt.' },
      { s: 'Dass du kommst, freut es mich sehr.', f: 4, k: '(weg)', w: 'Korrelat fällt weg, wenn der dass-Satz vorn steht.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Das Wetter', ar: 'الطقس', niveau: 'B2', stimme: 'w',
      saetze: [
        'Heute Morgen ist **es** noch kühl, nur 8 Grad.',
        'Am Nachmittag regnet **es** im ganzen Norden.',
        'Morgen gibt **es** viel Sonne, aber auch starken Wind.',
        '**Es** lohnt sich also, einen Schirm mitzunehmen.',
        'Am Wochenende wird **es** endlich wärmer.'
      ],
      fragen: [
        { s: 'Wie warm ist es heute Morgen?', o: ['8 Grad', '18 Grad', '0 Grad'], a: 0, w: '8 Grad.' },
        { s: 'Was passiert am Nachmittag?', o: ['Es regnet.', 'Es schneit.', 'Die Sonne scheint.'], a: 0, w: 'Regen.' },
        { s: 'Wie wird das Wetter morgen?', o: ['viel Sonne und Wind', 'Regen und Nebel', 'Schnee'], a: 0, w: 'Sonne + Wind.' },
        { s: 'Was passiert am Wochenende?', o: ['Es wird wärmer.', 'Es wird kälter.', 'Es regnet.'], a: 0, w: 'wärmer.' }
      ] },
    { id: 'h2', titel: 'Das Elterngespräch', ar: 'لقاء أولياء الأمور', niveau: 'B2', stimme: 'm',
      saetze: [
        '**Es** freut mich, dass Sie heute gekommen sind.',
        'Heute geht **es** um die Noten Ihres Sohnes.',
        '**Es** handelt sich nicht um ein großes Problem.',
        'Mathematik fällt ihm leicht, aber **es** fällt ihm schwer, Texte zu schreiben.',
        '**Es** kommt jetzt darauf an, dass er zu Hause mehr liest.'
      ],
      fragen: [
        { s: 'Worum geht es im Gespräch?', o: ['um die Noten des Sohnes', 'um einen Ausflug', 'um die Schulkosten'], a: 0, w: 'Noten.' },
        { s: 'Ist das Problem groß?', o: ['Nein.', 'Ja, sehr.', 'Das weiß man nicht.'], a: 0, w: 'nein.' },
        { s: 'Was fällt dem Sohn schwer?', o: ['Texte zu schreiben', 'Mathematik', 'Sport'], a: 0, w: 'Texte.' },
        { s: 'Was soll der Sohn tun?', o: ['zu Hause mehr lesen', 'mehr Sport machen', 'früher schlafen'], a: 0, w: 'lesen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Im Winter schneit ___ oft in Berlin.', o: ['es', 'er', '—'], a: 0, w: 'es.' },
    { typ: 'mc', s: 'Gestern ___ viele Leute ins Museum.', o: ['kamen', 'kam es', 'kamen es'], a: 0, w: 'ohne es.' },
    { typ: 'mc', s: 'Es ___ drei Kinder im Garten.', o: ['spielen', 'spielt', 'spielst'], a: 0, w: 'Verb nach drei Kinder.' },
    { typ: 'mc', s: 'In diesem Artikel geht ___ um Umweltschutz.', o: ['es', 'er', '—'], a: 0, w: 'es geht um.' },
    { typ: 'mc', s: 'Wie spät ist ___?', o: ['es', 'er', 'sie'], a: 0, w: 'Zeit.' },
    { typ: 'mc', s: 'Dass er krank ist, ___ mir leid.', o: ['tut', 'tut es', 'es tut'], a: 0, w: 'Korrelat weg.' },
    { typ: 'mc', s: '___ wird gebeten, leise zu sein.', o: ['Es', 'Er', '—'], a: 0, w: 'Passiv, Position 1.' },
    { typ: 'mc', s: 'Hier wird ___ nicht geraucht.', o: ['—', 'es', 'er'], a: 0, w: 'Passiv: weg.' },
    { typ: 'mc', s: 'Das Baby schläft. Weck ___ nicht!', o: ['es', 'ihn', 'sie'], a: 0, w: 'Pronomen neutr.' },
    { typ: 'mc', s: 'Ich finde ___ schade, dass du gehst.', o: ['es', '—', 'er'], a: 0, w: 'Korrelat.' },
    { typ: 'mc', s: 'Bei dem Brief handelt ___ sich um eine Mahnung.', o: ['es', 'er', '—'], a: 0, w: 'es handelt sich um.' },
    { typ: 'mc', s: 'Kommst du mit? – ___ kommt darauf an.', o: ['Es', 'Das es', 'Er'], a: 0, w: 'Es kommt darauf an.' },
    { typ: 'luecke', s: 'Morgen regnet ___. (Wetter)', a: ['es'], w: 'es.' },
    { typ: 'luecke', s: 'Hier gibt ___ keinen Parkplatz.', a: ['es'], w: 'es.' },
    { typ: 'luecke', s: 'Wie geht ___ dir?', a: ['es'], w: 'es.' },
    { typ: 'luecke', s: '___ tut mir leid, ich habe keine Zeit.', a: ['Es'], w: 'Es.' },
    { typ: 'luecke', s: '___ lohnt sich, früh zu buchen.', a: ['Es'], w: 'Es.' },
    { typ: 'luecke', s: 'Worum geht ___ in der Besprechung?', a: ['es'], w: 'es.' },
    { typ: 'luecke', s: '___ war einmal eine Prinzessin. (Märchen)', a: ['Es'], w: 'Es.' },
    { typ: 'luecke', s: 'Jetzt ist ___ schon Mitternacht.', a: ['es'], w: 'es.' }
  ]
};
