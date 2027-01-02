/* Grammatiktrainer – Modul Infinitiv mit und ohne „zu“ (B2–C1)
   ohne zu: Modalverben, werden, lassen, sehen/hören/fühlen, gehen/fahren/bleiben, lernen/helfen (kurz); mit zu: Verben (versuchen, vergessen, anfangen …), Nomen (Lust, Zeit, Angst), Adjektive (es ist wichtig/schwer); trennbar: anzurufen; Infinitiv Perfekt (gesehen zu haben), Passiv (eingeladen zu werden); sein/haben + zu */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-infinitiv-zu'] = {
  id: 'b2-infinitiv-zu', titel: 'Infinitiv mit und ohne „zu“', ar: 'المصدر مع zu وبدونها', niveau: 'B2–C1',
  intro: 'بعض الأفعال تأتي مع مصدر بدون zu (أفعال الصيغة، werden، lassen، أفعال الحواسّ، gehen، bleiben). وأغلب الأفعال الأخرى، وكثير من الأسماء والصفات، تحتاج zu + مصدر. في الأفعال المنفصلة تأتي zu في الوسط: anzurufen. وفي B2 نتعلّم أيضًا: Infinitiv Perfekt (gesehen zu haben) وsein/haben + zu.',
  tabVerben: ['📋', 'الأفعال'],
  tabPraep: ['🔀', 'مع zu أم بدون؟'],
  verbenTitel: 'Verben mit Infinitiv',
  verbenAr: 'أفعال تأتي مع مصدر',
  verbenText: 'العمود الثالث: مع zu أم بدونها.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'zu oder nicht?',
  praepAr: 'zu أم لا؟',
  praepSvg: 'modal-klammer',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى المصدر مع zu وبدونها. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Ohne zu', ar: 'بدون zu', svg: 'modal-klammer',
      text: 'بعد أفعال الصيغة (können، müssen …)، وwerden، وlassen، وأفعال الحواسّ (sehen، hören، fühlen)، وgehen / fahren / kommen / bleiben، لا نستخدم zu.',
      bsp: [['Ich **kann** gut **schwimmen**.', 'أستطيع السباحة جيّدًا.'],
            ['Wir **gehen** heute Abend **essen**.', 'سنخرج للأكل الليلة.'],
            ['Ich **höre** die Kinder **lachen**.', 'أسمع الأطفال يضحكون.']] },
    { titel: 'Mit zu nach Verben', ar: 'مع zu بعد أفعال', svg: '',
      text: 'كثير من الأفعال تحتاج zu: versuchen، vergessen، anfangen، aufhören، beschließen، planen، vorhaben، hoffen، sich freuen، bitten، empfehlen. غالبًا نضع فاصلة.',
      bsp: [['Ich **versuche**, jeden Tag Deutsch **zu** sprechen.', 'أحاول أن أتكلّم الألمانية كلّ يوم.'],
            ['Hast du **vergessen**, die Tür ab**zu**schließen?', 'هل نسيت أن تقفل الباب؟']] },
    { titel: 'Mit zu nach Nomen und Adjektiven', ar: 'مع zu بعد أسماء وصفات', svg: '',
      text: 'بعد أسماء مثل Lust، Zeit، Angst، die Möglichkeit، das Ziel، وبعد es ist + صفة (wichtig، schwer، leicht، verboten) نستخدم zu + مصدر.',
      bsp: [['Ich habe keine **Lust**, heute **zu** kochen.', 'ليس عندي رغبة في الطبخ اليوم.'],
            ['**Es ist wichtig**, pünktlich **zu** sein.', 'من المهمّ أن تكون في الموعد.']] },
    { titel: 'Infinitiv Perfekt und Passiv', ar: 'المصدر في الماضي والمجهول', svg: 'perf-partizip',
      text: 'إذا كان الحدث قبل الفعل الرئيسي: Partizip II + zu haben / zu sein. للمجهول: Partizip II + zu werden.',
      bsp: [['Ich freue mich, Sie kennen**gelernt zu haben**.', 'سعيد بأنّني تعرّفت عليك.'],
            ['Er behauptet, nichts **gesehen zu haben**.', 'يدّعي أنّه لم يرَ شيئًا.'],
            ['Sie hofft, zur Party **eingeladen zu werden**.', 'تأمل أن تُدعى إلى الحفلة.']] },
    { titel: 'haben / sein + zu', ar: 'haben / sein + zu', svg: '',
      text: 'haben + zu = müssen (نشط): Ich habe viel zu tun. sein + zu = müssen أو können (مجهول): Die Rechnung ist sofort zu bezahlen.',
      bsp: [['Ich **habe** heute noch viel **zu** tun.', 'عندي اليوم عمل كثير لا بدّ منه.'],
            ['Die Formulare **sind** bis Freitag ab**zu**geben.', 'يجب تسليم الاستمارات حتّى الجمعة.'],
            ['Das Problem **ist** leicht **zu** lösen.', 'يمكن حلّ المشكلة بسهولة.']] }
  ],

  tabellen: [
    { titel: 'Ohne zu oder mit zu?', ar: 'بدون zu أم معها؟',
      kopf: ['ohne zu', 'mit zu'],
      zeilen: [['Modalverben: Ich muss arbeiten.', 'Verben: Ich versuche zu arbeiten.'], ['werden: Ich werde kommen.', 'Nomen: Ich habe Zeit zu kommen.'], ['lassen: Ich lasse das Auto reparieren.', 'Adjektive: Es ist schwer, das zu reparieren.'], ['sehen/hören: Ich sehe ihn kommen.', 'anfangen/aufhören: Es fängt an zu regnen.'], ['gehen/bleiben: Wir gehen schwimmen.', 'brauchen (+ nicht/nur): Du brauchst nicht zu kommen.']] },
    { titel: 'Formen des Infinitivs mit zu', ar: 'أشكال المصدر مع zu',
      kopf: ['Form', 'Beispiel'],
      zeilen: [['Präsens aktiv', 'zu machen'], ['trennbar', 'anzurufen, einzukaufen'], ['Perfekt (haben)', 'gemacht zu haben'], ['Perfekt (sein)', 'gefahren zu sein'], ['Passiv', 'gemacht zu werden'], ['mit Modalverb', 'machen zu können']] }
  ],

  // [Verb, Arabisch, mit/ohne zu, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['können', 'يستطيع', 'ohne zu', 'Ich **kann** heute nicht **kommen**.', 'لا أستطيع المجيء اليوم.'],
      ['lassen', 'يجعل / يترك', 'ohne zu', 'Ich **lasse** meine Haare **schneiden**.', 'أقصّ شعري (عند الحلّاق).'],
      ['versuchen', 'يحاول', 'mit zu', 'Er **versucht**, das Rauchen auf**zu**hören.', 'يحاول الإقلاع عن التدخين.'],
      ['vergessen', 'ينسى', 'mit zu', 'Ich habe **vergessen**, Brot **zu** kaufen.', 'نسيت شراء الخبز.'],
      ['anfangen', 'يبدأ', 'mit zu', 'Es **fängt** an **zu** regnen.', 'بدأت تمطر.'],
      ['Lust haben', 'يرغب', 'mit zu', 'Hast du **Lust**, ins Kino **zu** gehen?', 'هل ترغب في الذهاب إلى السينما؟']
    ],
    b2: [
      ['brauchen (nicht/nur)', 'لا يلزم / يكفي', 'mit zu', 'Sie **brauchen** nur hier **zu** unterschreiben.', 'يكفي أن توقّع هنا.'],
      ['behaupten', 'يدّعي', 'mit zu (oft Perfekt)', 'Er **behauptet**, das Geld nicht **genommen zu haben**.', 'يدّعي أنّه لم يأخذ المال.'],
      ['sich weigern', 'يرفض', 'mit zu', 'Sie **weigert sich**, die Rechnung **zu** bezahlen.', 'ترفض دفع الفاتورة.'],
      ['drohen', 'يهدّد', 'mit zu', 'Der Vermieter **droht**, uns **zu** kündigen.', 'المؤجّر يهدّد بإنهاء عقدنا.'],
      ['scheinen', 'يبدو', 'mit zu', 'Er **scheint** krank **zu** sein.', 'يبدو أنّه مريض.'],
      ['haben + zu', 'عليه أن', '= müssen (aktiv)', 'Ich **habe** noch einen Bericht **zu** schreiben.', 'عليّ أن أكتب تقريرًا بعد.'],
      ['sein + zu', 'يجب / يمكن (مجهول)', '= muss/kann werden', 'Die Miete **ist** am Monatsanfang **zu** zahlen.', 'يجب دفع الإيجار في أوّل الشهر.'],
      ['sehen / hören', 'يرى / يسمع', 'ohne zu', 'Ich **sehe** den Bus **kommen**.', 'أرى الحافلة قادمة.']
    ]
  },

  // [Gruppe, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Modalverben', 'أفعال الصيغة', 'Ich muss gehen.', 'يجب أن أذهب.', '🚫', 'ohne zu'],
    ['Wahrnehmung', 'أفعال الحواسّ', 'Ich höre ihn singen.', 'أسمعه يغنّي.', '👂', 'ohne zu'],
    ['Bewegung', 'الحركة', 'Wir gehen einkaufen.', 'نذهب للتسوّق.', '🚶', 'ohne zu'],
    ['die meisten Verben', 'أغلب الأفعال', 'Ich plane zu reisen.', 'أخطّط للسفر.', '✅', 'mit zu'],
    ['Nomen + haben', 'اسم + haben', 'Ich habe Angst zu fliegen.', 'أخاف من الطيران.', '✅', 'mit zu'],
    ['es ist + Adjektiv', 'من الـ… أن', 'Es ist leicht, das zu lernen.', 'من السهل تعلّم ذلك.', '✅', 'mit zu']
  ],
  praepHinweis: 'في الأفعال المنفصلة تدخل zu بين البادئة والفعل: anrufen → anzurufen، einkaufen → einzukaufen. أمّا الأفعال غير المنفصلة فلا: zu besuchen، zu verstehen.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Mit oder ohne zu?', ar: 'مع zu أم بدونها؟', niveau: 'B2', items: [
      { s: 'Ich muss heute länger ___.', o: ['arbeiten', 'zu arbeiten', 'gearbeitet'], a: 0, w: 'Modalverb ← ohne zu.' },
      { s: 'Ich versuche, mehr ___.', o: ['zu schlafen', 'schlafen', 'geschlafen'], a: 0, w: 'versuchen ← zu.' },
      { s: 'Wir gehen morgen ___.', o: ['schwimmen', 'zu schwimmen', 'geschwommen'], a: 0, w: 'gehen ← ohne zu.' },
      { s: 'Es ist verboten, hier ___.', o: ['zu rauchen', 'rauchen', 'geraucht'], a: 0, w: 'es ist + Adj. ← zu.' },
      { s: 'Ich lasse mein Auto ___.', o: ['reparieren', 'zu reparieren', 'repariert'], a: 0, w: 'lassen ← ohne zu.' },
      { s: 'Hast du Zeit, mir ___?', o: ['zu helfen', 'helfen', 'geholfen'], a: 0, w: 'Nomen ← zu.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Trennbar: wo steht zu?', ar: 'الأفعال المنفصلة: أين zu؟', niveau: 'B2', items: [
      { s: 'Vergiss nicht, mich ___! (anrufen)', a: ['anzurufen'], w: 'an-zu-rufen.' },
      { s: 'Ich habe keine Lust, heute ___. (einkaufen)', a: ['einzukaufen'], w: 'ein-zu-kaufen.' },
      { s: 'Es ist schwer, früh ___. (aufstehen)', a: ['aufzustehen'], w: 'auf-zu-stehen.' },
      { s: 'Er hat vor, seine Oma ___. (besuchen)', a: ['zu besuchen'], w: 'nicht trennbar: zu besuchen.' },
      { s: 'Ich hoffe, die Prüfung ___. (bestehen)', a: ['zu bestehen'], w: 'nicht trennbar.' },
      { s: 'Sie beschließt, nach Berlin ___. (umziehen)', a: ['umzuziehen'], w: 'um-zu-ziehen.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'Perfekt, Passiv, haben/sein + zu', ar: 'الماضي والمجهول وhaben/sein + zu', niveau: 'B2', items: [
      { s: 'Ich freue mich, dich gestern ___. (Vergangenheit)', o: ['gesehen zu haben', 'zu sehen', 'gesehen zu sein'], a: 0, w: 'Infinitiv Perfekt.' },
      { s: 'Er behauptet, pünktlich ___. (Vergangenheit, kommen)', o: ['gekommen zu sein', 'gekommen zu haben', 'zu kommen gewesen'], a: 0, w: 'kommen ← sein.' },
      { s: 'Sie möchte nicht ständig kritisiert ___.', o: ['werden', 'zu werden', 'worden'], a: 0, w: 'möchte ← ohne zu.' },
      { s: 'Ich hoffe, zum Vorstellungsgespräch eingeladen ___.', o: ['zu werden', 'werden', 'zu sein worden'], a: 0, w: 'Passiv mit zu.' },
      { s: 'Der Antrag ___ bis Montag abzugeben. (= muss abgegeben werden)', o: ['ist', 'hat', 'wird'], a: 0, w: 'sein + zu.' },
      { s: 'Ich ___ noch viel zu lernen. (= muss)', o: ['habe', 'bin', 'werde'], a: 0, w: 'haben + zu.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Ich', 'habe', 'vergessen,', 'die', 'Fenster', 'zu', 'schließen'], p: '.', alt: [], ar: 'نسيت أن أغلق النوافذ.', g: 'zu + Infinitiv am Ende.' },
      { w: ['Es', 'ist', 'wichtig,', 'regelmäßig', 'Sport', 'zu', 'machen'], p: '.', alt: [], ar: 'من المهمّ ممارسة الرياضة بانتظام.', g: 'es ist + Adj.' },
      { w: ['Er', 'scheint', 'müde', 'zu', 'sein'], p: '.', alt: [], ar: 'يبدو أنّه متعب.', g: 'scheinen + zu.' },
      { w: ['Die', 'Rechnung', 'ist', 'sofort', 'zu', 'bezahlen'], p: '.', alt: [], ar: 'يجب دفع الفاتورة فورًا.', g: 'sein + zu.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Ich kann dich morgen zu besuchen.', f: 4, k: '(weg)', w: 'Modalverb ← ohne zu: Ich kann dich morgen besuchen.' },
      { s: 'Hast du Lust, mit uns Fußball spielen?', f: 6, k: 'zu spielen', w: 'Lust haben ← zu.' },
      { s: 'Vergiss nicht, mich zu anrufen!', f: 4, k: 'anzurufen', w: 'trennbar: anzurufen.' },
      { s: 'Wir gehen heute Abend zu tanzen.', f: 4, k: '(weg)', w: 'gehen ← ohne zu: Wir gehen tanzen.' },
      { s: 'Es fängt an regnen.', f: 3, k: 'zu regnen', w: 'anfangen ← zu.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Pläne für das neue Jahr', ar: 'خطط للعام الجديد', niveau: 'B2', stimme: 'w',
      saetze: [
        'Im neuen Jahr habe ich vor, mehr Sport **zu** machen.',
        'Ich **will** außerdem weniger Süßigkeiten **essen**.',
        'Es ist mir wichtig, meine Familie öfter an**zu**rufen.',
        'Ich hoffe, im Sommer nach Ägypten fliegen **zu** können.',
        'Und ich habe beschlossen, endlich Schwimmen **zu** lernen.'
      ],
      fragen: [
        { s: 'Was hat die Frau vor?', o: ['mehr Sport machen', 'mehr arbeiten', 'umziehen'], a: 0, w: 'Sport.' },
        { s: 'Was will sie weniger essen?', o: ['Süßigkeiten', 'Fleisch', 'Brot'], a: 0, w: 'Süßigkeiten.' },
        { s: 'Wohin möchte sie im Sommer fliegen?', o: ['nach Ägypten', 'nach Spanien', 'nach Italien'], a: 0, w: 'Ägypten.' },
        { s: 'Was will sie endlich lernen?', o: ['Schwimmen', 'Autofahren', 'Kochen'], a: 0, w: 'Schwimmen.' }
      ] },
    { id: 'h2', titel: 'Regeln im Wohnheim', ar: 'قواعد السكن الطلّابي', niveau: 'B2', stimme: 'm',
      saetze: [
        'Die Miete **ist** bis zum dritten Tag des Monats **zu** zahlen.',
        'Es ist nicht erlaubt, in den Zimmern **zu** rauchen.',
        'Gäste **dürfen** bis 22 Uhr **bleiben**.',
        'Die Küche **ist** nach dem Kochen sauber **zu** machen.',
        'Bei Problemen **brauchen** Sie nur den Hausmeister an**zu**rufen.'
      ],
      fragen: [
        { s: 'Bis wann muss man die Miete zahlen?', o: ['bis zum dritten Tag des Monats', 'bis zum Monatsende', 'bis zum zehnten Tag'], a: 0, w: 'dritter Tag.' },
        { s: 'Was ist in den Zimmern verboten?', o: ['rauchen', 'kochen', 'Musik hören'], a: 0, w: 'rauchen.' },
        { s: 'Bis wann dürfen Gäste bleiben?', o: ['bis 22 Uhr', 'bis Mitternacht', 'bis 20 Uhr'], a: 0, w: '22 Uhr.' },
        { s: 'Wen soll man bei Problemen anrufen?', o: ['den Hausmeister', 'die Polizei', 'den Vermieter'], a: 0, w: 'Hausmeister.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich möchte ein Zimmer ___.', o: ['reservieren', 'zu reservieren', 'reserviert'], a: 0, w: 'Modalverb.' },
    { typ: 'mc', s: 'Ich plane, nächstes Jahr ___.', o: ['zu heiraten', 'heiraten', 'geheiratet'], a: 0, w: 'planen + zu.' },
    { typ: 'mc', s: 'Wir bleiben heute zu Hause ___.', o: ['sitzen', 'zu sitzen', 'gesessen'], a: 0, w: 'bleiben ← ohne zu.' },
    { typ: 'mc', s: 'Ich sehe die Kinder im Garten ___.', o: ['spielen', 'zu spielen', 'gespielt'], a: 0, w: 'sehen ← ohne zu.' },
    { typ: 'mc', s: 'Es ist gesund, viel Wasser ___.', o: ['zu trinken', 'trinken', 'getrunken'], a: 0, w: 'zu.' },
    { typ: 'mc', s: 'Er hat aufgehört, ___.', o: ['zu rauchen', 'rauchen', 'geraucht zu'], a: 0, w: 'aufhören + zu.' },
    { typ: 'mc', s: 'Vergiss nicht, den Müll ___!', o: ['rauszubringen', 'zu rausbringen', 'rausbringen'], a: 0, w: 'trennbar.' },
    { typ: 'mc', s: 'Du brauchst nicht ___.', o: ['zu kommen', 'kommen', 'gekommen'], a: 0, w: 'brauchen nicht + zu.' },
    { typ: 'mc', s: 'Er bestreitet, das Auto ___. (Vergangenheit)', o: ['beschädigt zu haben', 'zu beschädigen', 'beschädigt zu sein'], a: 0, w: 'Infinitiv Perfekt.' },
    { typ: 'mc', s: 'Die Hausaufgaben ___ bis morgen zu machen.', o: ['sind', 'haben', 'werden'], a: 0, w: 'sein + zu.' },
    { typ: 'mc', s: 'Er scheint das nicht ___.', o: ['zu wissen', 'wissen', 'gewusst'], a: 0, w: 'scheinen + zu.' },
    { typ: 'mc', s: 'Ich lasse mir die Haare ___.', o: ['schneiden', 'zu schneiden', 'geschnitten'], a: 0, w: 'lassen.' },
    { typ: 'luecke', s: 'Ich habe keine Lust, Hausaufgaben ___ machen.', a: ['zu'], w: 'zu.' },
    { typ: 'luecke', s: 'Vergiss nicht, das Licht ___! (ausmachen)', a: ['auszumachen'], w: 'auszumachen.' },
    { typ: 'luecke', s: 'Es ist nicht leicht, eine Wohnung ___ finden.', a: ['zu'], w: 'zu.' },
    { typ: 'luecke', s: 'Er freut sich, die Prüfung bestanden zu ___.', a: ['haben'], w: 'Perfekt: zu haben.' },
    { typ: 'luecke', s: 'Sie hofft, vom Chef gelobt zu ___. (Passiv)', a: ['werden'], w: 'zu werden.' },
    { typ: 'luecke', s: 'Ich ___ noch zwei Briefe zu schreiben. (= muss)', a: ['habe'], w: 'habe.' },
    { typ: 'luecke', s: 'Das Problem ist leicht zu ___. (lösen)', a: ['lösen'], w: 'lösen.' },
    { typ: 'luecke', s: 'Er versucht, früher ___. (aufstehen)', a: ['aufzustehen'], w: 'aufzustehen.' }
  ]
};
