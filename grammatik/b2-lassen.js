/* Grammatiktrainer – Modul Das Verb „lassen“ (B2)
   lassen als Vollverb (zurücklassen, aufhören), veranlassen (etwas machen lassen), erlauben (jemanden etwas machen lassen), sich lassen = Passiversatz (Das lässt sich ändern), liegen/stehen lassen */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-lassen'] = {
  id: 'b2-lassen', titel: 'Das Verb „lassen“', ar: 'الفعل lassen', niveau: 'B2',
  intro: 'الفعل lassen له معانٍ كثيرة: يترك، يتوقّف عن، يجعل شخصًا آخر يعمل شيئًا، يسمح. ومع sich يعني «يمكن»: Das lässt sich reparieren = يمكن إصلاحه. في هذا الدرس نتعلّم كلّ المعاني مع التصريف والأمثلة.',
  tabVerben: ['🔑', 'المعاني'],
  tabPraep: ['🧭', 'نظرة عامّة'],
  verbenTitel: 'lassen in Ausdrücken',
  verbenAr: 'lassen في تعبيرات شائعة',
  verbenText: 'العمود الثالث يبيّن المعنى.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن تعبير',
  praepTitel: 'Die Bedeutungen von lassen',
  praepAr: 'معاني lassen',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى معنى lassen في كلّ جملة. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'lassen = nicht mitnehmen / aufhören', ar: 'lassen = يترك / يتوقّف', svg: '',
      text: 'كفعل أساسي: lassen = يترك شيئًا في مكان أو لا يفعل شيئًا. Lass das! = توقّف عن ذلك!',
      bsp: [['Ich **lasse** das Auto heute zu Hause.', 'أترك السيّارة اليوم في البيت.'],
            ['**Lass** das bitte, das stört mich!', 'توقّف عن ذلك من فضلك، هذا يزعجني!'],
            ['Er kann das Rauchen einfach nicht **lassen**.', 'لا يستطيع ببساطة ترك التدخين.']] },
    { titel: 'etwas machen lassen', ar: 'يجعل شخصًا آخر يعمل شيئًا', svg: '',
      text: 'lassen + مصدر = لا أعمل الشيء بنفسي، بل شخص آخر يعمله لي (غالبًا بأجر).',
      bsp: [['Ich **lasse** mein Auto **reparieren**.', 'أصلح سيّارتي عند الميكانيكي.'],
            ['Sie **lässt** sich die Haare **schneiden**.', 'تقصّ شعرها عند الحلّاق.'],
            ['Wir **haben** die Wohnung **streichen lassen**.', 'دهنّا الشقّة عن طريق عامل.']] },
    { titel: 'jemanden etwas machen lassen', ar: 'يسمح لشخص بعمل شيء', svg: '',
      text: 'lassen + شخص (Akkusativ) + مصدر = يسمح له. Lass mich bitte ausreden! = دعني أكمل كلامي!',
      bsp: [['Meine Eltern **lassen** mich am Wochenende lange **schlafen**.', 'والداي يتركانني أنام طويلًا في نهاية الأسبوع.'],
            ['**Lass** mich dir **helfen**!', 'دعني أساعدك!'],
            ['Der Lehrer **lässt** die Schüler früher **gehen**.', 'المعلّم يسمح للتلاميذ بالذهاب مبكّرًا.']] },
    { titel: 'sich lassen = man kann', ar: 'sich lassen = يمكن', svg: '',
      text: 'sich lassen + مصدر = يمكن أن + مبني للمجهول. Das Fenster lässt sich nicht öffnen = لا يمكن فتح النافذة.',
      bsp: [['Das Problem **lässt sich** leicht **lösen**.', 'يمكن حلّ المشكلة بسهولة.'],
            ['Die Tür **lässt sich** nicht **schließen**.', 'لا يمكن إغلاق الباب.'],
            ['Darüber **lässt sich** streiten.', 'هذا أمر قابل للنقاش.']] },
    { titel: 'Formen und Perfekt', ar: 'التصريف وPerfekt', svg: '',
      text: 'Präsens: ich lasse، du lässt، er lässt. Präteritum: ließ. Perfekt وحده: hat gelassen. مع مصدر: hat … machen lassen (مصدران).',
      bsp: [['Ich **habe** meinen Schirm im Bus **gelassen**.', 'تركت مظلّتي في الحافلة.'],
            ['Ich **habe** meinen Schirm im Bus **liegen lassen**.', 'نسيت مظلّتي في الحافلة.'],
            ['Er **ließ** den Arzt **kommen**.', 'طلب حضور الطبيب.']] }
  ],

  tabellen: [
    { titel: 'lassen: Konjugation', ar: 'تصريف lassen',
      kopf: ['Person', 'Präsens', 'Präteritum', 'Perfekt'],
      zeilen: [['ich', 'lasse', 'ließ', 'habe gelassen'], ['du', 'lässt', 'ließt', 'hast gelassen'], ['er/sie/es', 'lässt', 'ließ', 'hat gelassen'], ['wir', 'lassen', 'ließen', 'haben gelassen'], ['ihr', 'lasst', 'ließt', 'habt gelassen'], ['sie/Sie', 'lassen', 'ließen', 'haben gelassen']] },
    { titel: 'Bedeutungen im Überblick', ar: 'المعاني: نظرة عامّة',
      kopf: ['Muster', 'Bedeutung', 'Beispiel'],
      zeilen: [['etwas lassen', 'يترك / يتوقّف', 'Lass das!'], ['etwas + Infinitiv + lassen', 'غيري يعمله لي', 'Ich lasse das Auto waschen.'], ['jemanden + Infinitiv + lassen', 'يسمح', 'Sie lässt ihn fernsehen.'], ['sich + Infinitiv + lassen', 'يمكن (مجهول)', 'Das lässt sich ändern.'], ['liegen / stehen lassen', 'ينسى / يترك', 'Ich habe die Tasche stehen lassen.']] }
  ],

  // [Ausdruck, Arabisch, Bedeutung, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['etwas reparieren lassen', 'يصلح عند مختصّ', 'veranlassen', 'Ich **lasse** meine Brille **reparieren**.', 'أصلح نظّارتي عند المختصّ.'],
      ['sich die Haare schneiden lassen', 'يقصّ شعره عند الحلّاق', 'veranlassen', 'Er **lässt** sich jeden Monat die Haare **schneiden**.', 'يقصّ شعره كلّ شهر عند الحلّاق.'],
      ['jemanden schlafen lassen', 'يترك شخصًا ينام', 'erlauben', '**Lass** das Baby **schlafen**!', 'اترك الطفل ينام!'],
      ['Lass das!', 'توقّف عن ذلك!', 'aufhören', '**Lass** das, du machst es kaputt!', 'توقّف، ستكسره!'],
      ['etwas zu Hause lassen', 'يترك شيئًا في البيت', 'nicht mitnehmen', 'Ich **lasse** meinen Laptop heute zu Hause.', 'أترك حاسوبي اليوم في البيت.'],
      ['Lass uns …!', 'هيّا بنا …!', 'Vorschlag', '**Lass** uns ins Kino gehen!', 'هيّا بنا نذهب إلى السينما!']
    ],
    b2: [
      ['sich lösen lassen', 'يمكن حلّه', 'Passiversatz', 'Das Problem **lässt sich** schnell **lösen**.', 'يمكن حلّ المشكلة بسرعة.'],
      ['etwas liegen lassen', 'ينسى شيئًا', 'vergessen', 'Ich **habe** mein Handy im Café **liegen lassen**.', 'نسيت هاتفي في المقهى.'],
      ['jemanden warten lassen', 'يجعل شخصًا ينتظر', 'erlauben / veranlassen', 'Entschuldigung, dass ich Sie **warten lasse**.', 'آسف لأنّي جعلتك تنتظر.'],
      ['sich Zeit lassen', 'لا يستعجل', 'Ausdruck', '**Lassen** Sie sich ruhig Zeit.', 'خذ وقتك بهدوء.'],
      ['jemanden in Ruhe lassen', 'يترك شخصًا في حاله', 'Ausdruck', '**Lass** mich bitte in Ruhe!', 'اتركني في حالي من فضلك!'],
      ['sich nicht ändern lassen', 'لا يمكن تغييره', 'Passiversatz', 'Das **lässt sich** leider nicht **ändern**.', 'للأسف لا يمكن تغيير ذلك.'],
      ['jemanden kommen lassen', 'يستدعي شخصًا', 'veranlassen', 'Wir **ließen** sofort einen Arzt **kommen**.', 'استدعينا طبيبًا فورًا.'],
      ['etwas sein lassen', 'يمتنع عن', 'aufhören', 'Du solltest das Rauchen besser **sein lassen**.', 'من الأفضل أن تمتنع عن التدخين.']
    ]
  },

  // [Bedeutung, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['zurücklassen', 'يترك', 'Ich lasse den Hund bei meiner Schwester.', 'أترك الكلب عند أختي.', '🏠', 'Vollverb'],
    ['aufhören', 'يتوقّف', 'Lass das!', 'توقّف عن ذلك!', '✋', 'Vollverb'],
    ['veranlassen', 'غيري يعمله لي', 'Ich lasse den Pass verlängern.', 'أجدّد الجواز عند الجهة المختصّة.', '🛠️', '+ Infinitiv'],
    ['erlauben', 'يسمح', 'Er lässt mich sein Auto fahren.', 'يسمح لي بقيادة سيّارته.', '✅', 'Person (A) + Infinitiv'],
    ['sich lassen', 'يمكن', 'Das lässt sich machen.', 'يمكن عمل ذلك.', '🔓', '= man kann es machen'],
    ['Vorschlag', 'هيّا', 'Lass uns gehen!', 'هيّا بنا نذهب!', '🚶', 'Lass / Lasst uns …']
  ],
  praepHinweis: 'Perfekt: وحده hat gelassen، ومع مصدر hat … machen lassen. في الجملة الفرعية: …, dass ich das Auto habe reparieren lassen.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Was bedeutet lassen?', ar: 'ماذا يعني lassen؟', niveau: 'B2', items: [
      { s: 'Ich lasse mein Fahrrad reparieren.', o: ['Jemand anderes repariert es.', 'Ich repariere es selbst.', 'Ich repariere es nicht.'], a: 0, w: 'veranlassen.' },
      { s: 'Die Mutter lässt die Kinder draußen spielen.', o: ['Sie erlaubt es.', 'Sie verbietet es.', 'Sie spielt selbst.'], a: 0, w: 'erlauben.' },
      { s: 'Das Fenster lässt sich nicht öffnen.', o: ['Man kann es nicht öffnen.', 'Niemand will es öffnen.', 'Es ist offen.'], a: 0, w: 'sich lassen = man kann.' },
      { s: 'Lass das, bitte!', o: ['Hör auf damit!', 'Mach weiter!', 'Komm mit!'], a: 0, w: 'aufhören.' },
      { s: 'Ich habe meine Jacke im Bus liegen lassen.', o: ['Ich habe sie vergessen.', 'Ich habe sie verkauft.', 'Ich habe sie gewaschen.'], a: 0, w: 'liegen lassen = vergessen.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze lassen', ar: 'أكمل بـ lassen', niveau: 'B2', items: [
      { s: 'Er ___ sich einen Anzug nähen. (lassen, er)', a: ['lässt'], w: 'er lässt.' },
      { s: 'Du ___ dein Auto waschen. (lassen, du)', a: ['lässt'], w: 'du lässt.' },
      { s: '___ uns eine Pause machen! (Vorschlag, du)', a: ['Lass', 'lass'], w: 'Lass uns …' },
      { s: 'Gestern ___ ich den Elektriker kommen. (Präteritum)', a: ['ließ'], w: 'ließ.' },
      { s: 'Ihr ___ die Kinder zu lange fernsehen. (lassen, ihr)', a: ['lasst'], w: 'ihr lasst.' },
      { s: 'Wir haben das Dach reparieren ___.', a: ['lassen'], w: 'Perfekt mit Infinitiv.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'sich lassen', ar: 'sich lassen', niveau: 'B2', items: [
      { s: 'Man kann das Problem lösen. = Das Problem ___ lösen.', o: ['lässt sich', 'lässt', 'wird sich'], a: 0, w: 'lässt sich.' },
      { s: 'Man kann die Tür nicht schließen. = Die Tür ___.', o: ['lässt sich nicht schließen', 'lässt nicht schließen', 'schließt sich nicht lassen'], a: 0, w: 'sich nicht lassen.' },
      { s: 'Man kann das Datum ändern. = Das Datum ___ ändern.', o: ['lässt sich', 'lassen sich', 'lässt es'], a: 0, w: 'Singular ← lässt sich.' },
      { s: 'Man kann die Fenster leicht putzen. = Die Fenster ___ leicht putzen.', o: ['lassen sich', 'lässt sich', 'lassen es'], a: 0, w: 'Plural ← lassen sich.' },
      { s: 'Man kann das nicht erklären. = Das ___ nicht erklären.', o: ['lässt sich', 'lässt', 'wird'], a: 0, w: 'lässt sich.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Ich', 'lasse', 'meinen', 'Pass', 'verlängern'], p: '.', alt: [], ar: 'أجدّد جواز سفري.', g: 'veranlassen.' },
      { w: ['Das', 'lässt', 'sich', 'leider', 'nicht', 'ändern'], p: '.', alt: [], ar: 'للأسف لا يمكن تغيير ذلك.', g: 'sich lassen.' },
      { w: ['Lassen', 'Sie', 'sich', 'ruhig', 'Zeit'], p: '.', alt: [], ar: 'خذ وقتك بهدوء.', g: 'sich Zeit lassen.' },
      { w: ['Sie', 'hat', 'ihre', 'Tasche', 'im', 'Zug', 'stehen', 'lassen'], p: '.', alt: [], ar: 'نسيت حقيبتها في القطار.', g: 'stehen lassen.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Er lasst sich die Haare schneiden.', f: 1, k: 'lässt', w: 'er lässt.' },
      { s: 'Ich habe mein Auto reparieren gelassen.', f: 5, k: 'lassen', w: 'mit Infinitiv ← lassen.' },
      { s: 'Das Problem lässt sich leicht löst.', f: 5, k: 'lösen', w: 'sich lassen + Infinitiv.' },
      { s: 'Lass mir bitte ausreden!', f: 1, k: 'mich', w: 'lassen + Akkusativ.' },
      { s: 'Die Fenster lässt sich nicht öffnen.', f: 2, k: 'lassen', w: 'Plural ← lassen sich.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Vor dem Umzug', ar: 'قبل النقل', niveau: 'B2', stimme: 'm',
      saetze: [
        'Nächste Woche ziehen wir um, und es gibt noch viel zu tun.',
        'Die alte Wohnung **lassen** wir von einer Firma **streichen**.',
        'Die Möbel transportieren wir selbst, aber die Küche **lassen** wir **aufbauen**.',
        'Unsere Kinder **lassen** wir während des Umzugs bei ihrer Oma.',
        'Nicht alles **lässt sich** perfekt **planen**, aber wir sind optimistisch.'
      ],
      fragen: [
        { s: 'Wer streicht die alte Wohnung?', o: ['eine Firma', 'die Familie selbst', 'die Kinder'], a: 0, w: 'von einer Firma.' },
        { s: 'Was macht die Familie selbst?', o: ['die Möbel transportieren', 'die Küche aufbauen', 'die Wohnung streichen'], a: 0, w: 'Möbel selbst transportieren.' },
        { s: 'Wo sind die Kinder beim Umzug?', o: ['bei ihrer Oma', 'in der Schule', 'bei Freunden'], a: 0, w: 'bei ihrer Oma.' },
        { s: 'Was bedeutet „Nicht alles lässt sich planen“?', o: ['Man kann nicht alles planen.', 'Man will nichts planen.', 'Alles ist geplant.'], a: 0, w: 'sich lassen = man kann.' }
      ] },
    { id: 'h2', titel: 'Beim Friseur', ar: 'عند الحلّاقة', niveau: 'B2', stimme: 'w',
      saetze: [
        'Einmal im Monat **lasse** ich mir beim Friseur die Haare **schneiden**.',
        'Meine Friseurin **lässt** mich immer zuerst in Ruhe einen Tee trinken.',
        'Letztes Mal **habe** ich mir die Haare auch **färben lassen**.',
        'Leider **habe** ich danach meinen Schal dort **liegen lassen**.',
        'Zum Glück **ließ** sie mich am nächsten Tag anrufen.'
      ],
      fragen: [
        { s: 'Wie oft geht die Frau zum Friseur?', o: ['einmal im Monat', 'jede Woche', 'zweimal im Jahr'], a: 0, w: 'einmal im Monat.' },
        { s: 'Was erlaubt die Friseurin zuerst?', o: ['einen Tee trinken', 'telefonieren', 'fernsehen'], a: 0, w: 'in Ruhe Tee trinken.' },
        { s: 'Was hat sie letztes Mal zusätzlich machen lassen?', o: ['Haare färben', 'Nägel lackieren', 'Make-up'], a: 0, w: 'färben lassen.' },
        { s: 'Was hat sie vergessen?', o: ['ihren Schal', 'ihr Handy', 'ihre Tasche'], a: 0, w: 'Schal liegen lassen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Er ___ sein Auto in der Werkstatt reparieren.', o: ['lässt', 'lasst', 'lassen'], a: 0, w: 'er lässt.' },
    { typ: 'mc', s: 'Das ___ sich leicht erklären.', o: ['lässt', 'lassen', 'ließen'], a: 0, w: 'lässt sich.' },
    { typ: 'mc', s: '___ mich in Ruhe!', o: ['Lass', 'Lässt', 'Lasse'], a: 0, w: 'Imperativ: Lass!' },
    { typ: 'mc', s: 'Ich habe meine Brille zu Hause ___.', o: ['gelassen', 'lassen', 'gelasst'], a: 0, w: 'allein ← gelassen.' },
    { typ: 'mc', s: 'Ich habe meine Brille reparieren ___.', o: ['lassen', 'gelassen', 'gelasst'], a: 0, w: 'mit Infinitiv ← lassen.' },
    { typ: 'mc', s: 'Die Eltern lassen ___ allein in den Urlaub fahren.', o: ['ihn', 'ihm', 'er'], a: 0, w: 'Akkusativ.' },
    { typ: 'mc', s: '___ uns morgen früh anfangen!', o: ['Lass', 'Lässt', 'Ließ'], a: 0, w: 'Vorschlag.' },
    { typ: 'mc', s: '„Ich lasse die Wohnung putzen.“ bedeutet:', o: ['Jemand anderes putzt.', 'Ich putze selbst.', 'Niemand putzt.'], a: 0, w: 'veranlassen.' },
    { typ: 'mc', s: 'Die Tür ___ sich nicht öffnen.', o: ['lässt', 'lassen', 'lasst'], a: 0, w: 'Singular.' },
    { typ: 'mc', s: 'Gestern ___ wir einen Techniker kommen.', o: ['ließen', 'lassten', 'lassen haben'], a: 0, w: 'Präteritum.' },
    { typ: 'mc', s: 'Er hat seinen Regenschirm im Café ___ lassen.', o: ['stehen', 'gestanden', 'steht'], a: 0, w: 'stehen lassen.' },
    { typ: 'mc', s: '„Das lässt sich machen.“ bedeutet:', o: ['Das ist möglich.', 'Das ist verboten.', 'Das ist schon gemacht.'], a: 0, w: 'sich lassen = man kann.' },
    { typ: 'luecke', s: 'Du ___ deinen Hund nie allein. (lassen)', a: ['lässt'], w: 'du lässt.' },
    { typ: 'luecke', s: 'Wir ___ uns ein neues Bad einbauen. (lassen, wir)', a: ['lassen'], w: 'wir lassen.' },
    { typ: 'luecke', s: 'Das Problem ___ sich nicht lösen.', a: ['lässt'], w: 'lässt sich.' },
    { typ: 'luecke', s: 'Sie hat sich die Haare schneiden ___.', a: ['lassen'], w: 'Infinitiv.' },
    { typ: 'luecke', s: '___ Sie sich ruhig Zeit! (Imperativ, Sie)', a: ['Lassen', 'lassen'], w: 'Lassen Sie …' },
    { typ: 'luecke', s: 'Er ___ mich gestern sein Auto fahren. (Präteritum)', a: ['ließ'], w: 'ließ.' },
    { typ: 'luecke', s: 'Ich habe mein Handy im Taxi liegen ___.', a: ['lassen'], w: 'liegen lassen.' },
    { typ: 'luecke', s: 'Ihr ___ die Kinder zu spät ins Bett gehen. (lassen)', a: ['lasst'], w: 'ihr lasst.' }
  ]
};
