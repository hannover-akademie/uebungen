/* Grammatiktrainer – Modul Passiv mit Modalverben in allen Zeiten (B2–C1)
   muss gemacht werden / musste gemacht werden / hat gemacht werden müssen / hatte … müssen / Konj. II: hätte gemacht werden müssen; Nebensatz */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-passiv-modalverben'] = {
  id: 'b2-passiv-modalverben', titel: 'Passiv mit Modalverben in allen Zeiten', ar: 'المبني للمجهول مع الأفعال الناقصة', niveau: 'B2–C1',
  intro: 'نقول كثيرًا: «يجب أن يُصلَح …» أو «لا يمكن أن يُفتح …». هنا نجمع الفعل الناقص مع Passiv: الفعل الناقص في المكان الثاني، وفي الآخر: اسم المفعول + werden.',
  tabVerben: ['🛠️', 'أمثلة'],
  tabPraep: ['🔧', 'الأفعال الناقصة'],
  verbenTitel: 'Typische Sätze mit Modalverb im Passiv',
  verbenAr: 'جمل شائعة مع الأفعال الناقصة في Passiv',
  verbenText: 'العمود الثالث فيه الصيغة نفسها في زمن آخر.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Die Modalverben im Passiv',
  praepAr: 'معاني الأفعال الناقصة في Passiv',
  praepSvg: 'modal-klammer',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى الأفعال الناقصة مع Passiv. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Präsens und Präteritum', ar: 'المضارع والماضي البسيط', svg: 'modal-klammer',
      text: 'الفعل الناقص مصرّف في المكان الثاني، وفي الآخر: اسم المفعول + werden.',
      bsp: [['Die Heizung **muss** **repariert werden**.', 'يجب أن تُصلَح التدفئة.'],
            ['Das Formular **kann** online **ausgefüllt werden**.', 'يمكن ملء الاستمارة على الإنترنت.'],
            ['Der Termin **musste** **verschoben werden**.', 'كان يجب تأجيل الموعد.']] },
    { titel: 'Perfekt', ar: 'الماضي التام', svg: 'perf-klammer',
      text: 'Perfekt: hat + اسم المفعول + werden + الفعل الناقص (مصدر). في الكلام نفضّل Präteritum لأنّه أسهل.',
      bsp: [['Der Termin **hat verschoben werden müssen**.', 'كان لا بدّ من تأجيل الموعد.'],
            ['= Der Termin **musste verschoben werden**.', 'نفس المعنى، وهو الأكثر استعمالًا.']] },
    { titel: 'Im Nebensatz', ar: 'في الجملة الفرعية', svg: 'nebensatz',
      text: 'في الجملة الفرعية يذهب الفعل الناقص المصرّف إلى الآخر. في Perfekt يقف hat قبل الأفعال الثلاثة.',
      bsp: [['…, weil die Heizung **repariert werden muss**.', '… لأنّ التدفئة يجب أن تُصلَح.'],
            ['…, weil der Termin **verschoben werden musste**.', '… لأنّ الموعد كان يجب أن يُؤجَّل.'],
            ['…, weil der Termin **hat verschoben werden müssen**.', '… لأنّه كان لا بدّ من تأجيل الموعد.']] },
    { titel: 'Konjunktiv II', ar: 'Konjunktiv II', svg: 'konj2',
      text: 'في الحاضر: müsste / könnte / sollte + اسم المفعول + werden. في الماضي: hätte + اسم المفعول + werden + الفعل الناقص.',
      bsp: [['Das **müsste** dringend **geändert werden**.', 'يجب تغيير هذا بشكل عاجل.'],
            ['Das **hätte** früher **erledigt werden müssen**.', 'كان يجب إنجاز هذا أبكر.'],
            ['Der Unfall **hätte verhindert werden können**.', 'كان يمكن منع الحادث.']] },
    { titel: 'Futur', ar: 'المستقبل', svg: '',
      text: 'في Futur: wird + اسم المفعول + werden + الفعل الناقص. هذه صيغة نادرة. نستخدم بدلها Präsens مع ظرف زمان.',
      bsp: [['Das Projekt **wird** bald **abgeschlossen werden können**.', 'سيمكن إنهاء المشروع قريبًا.'],
            ['= Das Projekt **kann** bald **abgeschlossen werden**.', 'نفس المعنى، أسهل.']] }
  ],

  tabellen: [
    { titel: 'Passiv mit müssen in allen Zeiten', ar: 'Passiv مع müssen في كل الأزمنة',
      kopf: ['Zeit', 'Hauptsatz', 'Nebensatz (…, weil …)'],
      zeilen: [['Präsens', 'Es muss gemacht werden.', 'es gemacht werden muss'], ['Präteritum', 'Es musste gemacht werden.', 'es gemacht werden musste'], ['Perfekt', 'Es hat gemacht werden müssen.', 'es hat gemacht werden müssen'], ['Plusquamperfekt', 'Es hatte gemacht werden müssen.', 'es hatte gemacht werden müssen'], ['Konj. II Gegenwart', 'Es müsste gemacht werden.', 'es gemacht werden müsste'], ['Konj. II Vergangenheit', 'Es hätte gemacht werden müssen.', 'es hätte gemacht werden müssen']] },
    { titel: 'Aktiv mit man → Passiv', ar: 'من man إلى Passiv',
      kopf: ['Aktiv', 'Passiv'],
      zeilen: [['Man muss den Müll trennen.', 'Der Müll muss getrennt werden.'], ['Man kann die Tickets online kaufen.', 'Die Tickets können online gekauft werden.'], ['Man darf hier nicht parken.', 'Hier darf nicht geparkt werden.'], ['Man sollte das Fenster öffnen.', 'Das Fenster sollte geöffnet werden.']] }
  ],

  // [Satz, Arabisch, Präteritum, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['muss repariert werden', 'يجب أن يُصلَح', 'musste repariert werden', 'Das Auto **muss repariert werden**.', 'يجب إصلاح السيارة.'],
      ['kann bezahlt werden', 'يمكن أن يُدفع', 'konnte bezahlt werden', 'Die Rechnung **kann** auch bar **bezahlt werden**.', 'يمكن دفع الفاتورة نقدًا أيضًا.'],
      ['darf nicht geraucht werden', 'لا يُسمح بالتدخين', 'durfte nicht geraucht werden', 'Hier **darf** nicht **geraucht werden**.', 'لا يُسمح بالتدخين هنا.'],
      ['soll gebaut werden', 'من المقرّر أن يُبنى', 'sollte gebaut werden', 'Hier **soll** eine Schule **gebaut werden**.', 'من المقرّر بناء مدرسة هنا.'],
      ['muss gewaschen werden', 'يجب أن يُغسل', 'musste gewaschen werden', 'Die Wäsche **muss** noch **gewaschen werden**.', 'ما زال يجب غسل الغسيل.'],
      ['kann gekauft werden', 'يمكن أن يُشترى', 'konnte gekauft werden', 'Die Tickets **können** online **gekauft werden**.', 'يمكن شراء التذاكر على الإنترنت.']
    ],
    b2: [
      ['muss verschoben werden', 'يجب أن يُؤجَّل', 'hat verschoben werden müssen', 'Das Treffen **hat verschoben werden müssen**.', 'كان لا بدّ من تأجيل اللقاء.'],
      ['kann nicht gelöst werden', 'لا يمكن أن يُحلّ', 'konnte nicht gelöst werden', 'Das Problem **konnte** nicht sofort **gelöst werden**.', 'لم يمكن حلّ المشكلة فورًا.'],
      ['müsste geändert werden', 'ينبغي أن يُغيَّر', 'hätte geändert werden müssen', 'Das Gesetz **müsste geändert werden**.', 'ينبغي تغيير القانون.'],
      ['hätte verhindert werden können', 'كان يمكن منعه', 'hätte verhindert werden können', 'Der Unfall **hätte verhindert werden können**.', 'كان يمكن منع الحادث.'],
      ['sollte überprüft werden', 'ينبغي أن يُفحص', 'hätte überprüft werden sollen', 'Der Vertrag **sollte** genau **überprüft werden**.', 'ينبغي فحص العقد بدقّة.'],
      ['darf nicht veröffentlicht werden', 'لا يجوز نشره', 'durfte nicht veröffentlicht werden', 'Die Daten **dürfen** nicht **veröffentlicht werden**.', 'لا يجوز نشر البيانات.'],
      ['muss eingehalten werden', 'يجب الالتزام به', 'musste eingehalten werden', 'Die Frist **muss eingehalten werden**.', 'يجب الالتزام بالمهلة.'],
      ['kann ersetzt werden', 'يمكن استبداله', 'konnte ersetzt werden', 'Das kaputte Teil **kann** leicht **ersetzt werden**.', 'يمكن استبدال القطعة المكسورة بسهولة.']
    ]
  },

  // [Modalverb, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['müssen', 'يجب', 'Der Müll **muss** getrennt werden.', 'يجب فرز القمامة.', '❗', 'Notwendigkeit'],
    ['können', 'يمكن', 'Das **kann** online erledigt werden.', 'يمكن إنجاز ذلك على الإنترنت.', '✅', 'Möglichkeit'],
    ['dürfen (nicht)', 'يُسمح / لا يُسمح', 'Hier **darf** nicht geparkt werden.', 'لا يُسمح بالوقوف هنا.', '🚫', 'Erlaubnis / Verbot'],
    ['sollen', 'من المقرّر / يُطلب', 'Das Paket **soll** morgen geliefert werden.', 'من المقرّر تسليم الطرد غدًا.', '📋', 'Plan, Auftrag'],
    ['sollte', 'ينبغي', 'Das **sollte** geprüft werden.', 'ينبغي فحص ذلك.', '💡', 'Rat'],
    ['hätte … müssen', 'كان يجب', 'Das **hätte** gemacht werden **müssen**.', 'كان يجب فعل ذلك.', '😠', 'Vorwurf']
  ],
  praepHinweis: 'لا نستخدم wollen و möchten في Passiv. الترتيب في الآخر دائمًا: اسم المفعول ← werden ← (الفعل الناقص).',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Wähle die richtige Form', ar: 'اختر الصيغة الصحيحة', niveau: 'B2', items: [
      { s: 'Die Fenster müssen geputzt ___.', o: ['werden', 'worden', 'wird'], a: 0, w: 'Modalverb + Partizip II + werden.' },
      { s: 'Das Problem ___ nicht gelöst werden.', o: ['konnte', 'wurde', 'ist'], a: 0, w: 'Modalverb ← konnte.' },
      { s: 'Der Termin hat verschoben werden ___.', o: ['müssen', 'gemusst', 'muss'], a: 0, w: 'Perfekt: Infinitiv müssen.' },
      { s: 'Hier darf nicht ___ werden.', o: ['geraucht', 'rauchen', 'raucht'], a: 0, w: 'Partizip II.' },
      { s: 'Der Unfall hätte verhindert werden ___.', o: ['können', 'gekonnt', 'könnte'], a: 0, w: 'Konjunktiv II Vergangenheit.' },
      { s: '…, weil das Auto repariert werden ___.', o: ['muss', 'werden muss', 'muss werden'], a: 0, w: 'Nebensatz: Modalverb am Ende.' },
      { s: 'Das Gesetz ___ geändert werden. (Rat)', o: ['müsste', 'musste', 'hat müssen'], a: 0, w: 'Konjunktiv II ← müsste.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Forme ins Passiv um', ar: 'حوّل إلى Passiv', niveau: 'B2', items: [
      { s: 'Man muss den Müll trennen. → Der Müll muss ___ werden.', a: ['getrennt'], w: 'trennen ← getrennt.' },
      { s: 'Man kann die Tickets online kaufen. → Die Tickets ___ online gekauft werden.', a: ['können'], w: 'Plural ← können.' },
      { s: 'Man durfte das Foto nicht veröffentlichen. → Das Foto ___ nicht veröffentlicht werden.', a: ['durfte'], w: 'Präteritum ← durfte.' },
      { s: 'Man sollte die Daten schützen. → Die Daten ___ geschützt werden.', a: ['sollten'], w: 'Plural ← sollten.' },
      { s: 'Man musste das Konzert absagen. → Das Konzert musste ___ werden.', a: ['abgesagt'], w: 'absagen ← abgesagt.' },
      { s: 'Man hätte das früher machen müssen. → Das hätte früher gemacht ___ müssen.', a: ['werden'], w: 'hätte … gemacht werden müssen.' }
    ] },
    { id: 'u3', typ: 'satzbau', titel: 'Ordne die Verben richtig', ar: 'رتّب الأفعال في الآخر', niveau: 'B2', items: [
      { w: ['Die', 'Heizung', 'muss', 'sofort', 'repariert', 'werden'], p: '.', alt: [['Sofort', 'muss', 'die', 'Heizung', 'repariert', 'werden']], ar: 'يجب إصلاح التدفئة فورًا.', g: 'muss … repariert werden.' },
      { w: ['Das', 'Treffen', 'hat', 'verschoben', 'werden', 'müssen'], p: '.', alt: [], ar: 'كان لا بدّ من تأجيل اللقاء.', g: 'hat … verschoben werden müssen.' },
      { w: ['weil', 'der', 'Vertrag', 'unterschrieben', 'werden', 'muss'], p: '.', alt: [], ar: '… لأنّ العقد يجب أن يُوقَّع.', g: 'Nebensatz: muss am Ende.' },
      { w: ['Das', 'hätte', 'verhindert', 'werden', 'können'], p: '.', alt: [], ar: 'كان يمكن منع ذلك.', g: 'hätte … verhindert werden können.' },
      { w: ['Hier', 'darf', 'nicht', 'geparkt', 'werden'], p: '.', alt: [], ar: 'لا يُسمح بالوقوف هنا.', g: 'darf … geparkt werden.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'Welche Zeit ist das?', ar: 'أيّ زمن هذا؟', niveau: 'B2', items: [
      { s: 'Die Rechnung musste bezahlt werden.', o: ['Präteritum', 'Präsens', 'Perfekt'], a: 0, w: 'musste = Präteritum.' },
      { s: 'Die Rechnung hat bezahlt werden müssen.', o: ['Perfekt', 'Präteritum', 'Konjunktiv II'], a: 0, w: 'hat … müssen = Perfekt.' },
      { s: 'Die Rechnung hätte bezahlt werden müssen.', o: ['Konjunktiv II Vergangenheit', 'Perfekt', 'Plusquamperfekt'], a: 0, w: 'hätte = Konjunktiv II.' },
      { s: 'Die Rechnung muss bezahlt werden.', o: ['Präsens', 'Präteritum', 'Futur'], a: 0, w: 'muss = Präsens.' },
      { s: 'Die Rechnung hatte bezahlt werden müssen.', o: ['Plusquamperfekt', 'Perfekt', 'Präteritum'], a: 0, w: 'hatte = Plusquamperfekt.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Das Formular muss bis Freitag ausgefüllt worden, sonst gibt es Probleme.', f: 6, k: 'werden', w: 'Modalverb + werden.' },
      { s: 'Der Termin hat verschoben werden gemusst, weil der Arzt krank war.', f: 5, k: 'müssen', w: 'Perfekt: Infinitiv müssen.' },
      { s: 'Die Briefe muss heute noch verschickt werden.', f: 2, k: 'müssen', w: 'Plural ← müssen.' },
      { s: 'Ich weiß, dass das Auto muss repariert werden.', f: 5, k: '(ans Ende: repariert werden muss)', w: 'Nebensatz: Modalverb am Ende.' },
      { s: 'Der Fehler hätte vermieden werden könnte, wenn alle aufgepasst hätten.', f: 5, k: 'können', w: 'hätte … werden können.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Die Hausverwaltung informiert', ar: 'إعلان من إدارة العمارة', niveau: 'B2', stimme: 'w',
      saetze: [
        'Liebe Mieterinnen und Mieter, im Haus **müssen** einige Dinge **erledigt werden**.',
        'Die Heizung **muss** vor dem Winter **überprüft werden**.',
        'Deshalb **kann** am Montag zwischen neun und zwölf Uhr kein warmes Wasser **benutzt werden**.',
        'Im Treppenhaus **darf** ab sofort nichts mehr **abgestellt werden**.',
        'Der Müll **sollte** bitte genau **getrennt werden**, sonst wird er nicht abgeholt.'
      ],
      fragen: [
        { s: 'Was muss vor dem Winter überprüft werden?', o: ['die Heizung', 'der Aufzug', 'die Fenster'], a: 0, w: 'Die Heizung.' },
        { s: 'Wann gibt es kein warmes Wasser?', o: ['am Montag von 9 bis 12 Uhr', 'am Freitag', 'den ganzen Winter'], a: 0, w: 'am Montag zwischen neun und zwölf.' },
        { s: 'Was ist im Treppenhaus verboten?', o: ['Dinge abstellen', 'rauchen', 'laut sein'], a: 0, w: 'darf nichts abgestellt werden.' },
        { s: 'Was passiert, wenn der Müll nicht getrennt wird?', o: ['Er wird nicht abgeholt.', 'Man muss Strafe zahlen.', 'Nichts.'], a: 0, w: 'sonst wird er nicht abgeholt.' }
      ] },
    { id: 'h2', titel: 'Ein Problem im Betrieb', ar: 'مشكلة في الشركة', niveau: 'C1', stimme: 'm',
      saetze: [
        'Letzte Woche **musste** die Produktion für zwei Tage **gestoppt werden**.',
        'Eine Maschine war kaputt und **konnte** nicht schnell **repariert werden**.',
        'Ein Ersatzteil **hat** aus Japan **bestellt werden müssen**.',
        'Ehrlich gesagt **hätte** die Maschine schon längst **gewartet werden müssen**.',
        'In Zukunft **soll** jede Maschine einmal im Monat **kontrolliert werden**.'
      ],
      fragen: [
        { s: 'Wie lange wurde die Produktion gestoppt?', o: ['zwei Tage', 'eine Woche', 'einen Monat'], a: 0, w: 'für zwei Tage.' },
        { s: 'Woher kam das Ersatzteil?', o: ['aus Japan', 'aus China', 'aus Deutschland'], a: 0, w: 'aus Japan.' },
        { s: 'Was hätte man früher tun müssen?', o: ['die Maschine warten', 'eine neue Maschine kaufen', 'mehr Personal einstellen'], a: 0, w: 'hätte gewartet werden müssen.' },
        { s: 'Wie oft sollen die Maschinen in Zukunft kontrolliert werden?', o: ['einmal im Monat', 'einmal im Jahr', 'jede Woche'], a: 0, w: 'einmal im Monat.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Der Müll muss getrennt ___.', o: ['werden', 'worden', 'wurde'], a: 0, w: 'Modalverb + werden.' },
    { typ: 'mc', s: 'Die Tickets ___ online gekauft werden.', o: ['können', 'kann', 'werden'], a: 0, w: 'Plural ← können.' },
    { typ: 'mc', s: 'Hier darf nicht ___ werden.', o: ['geparkt', 'parken', 'parkt'], a: 0, w: 'Partizip II.' },
    { typ: 'mc', s: 'Das Konzert ___ abgesagt werden.', o: ['musste', 'wurde', 'hatte'], a: 0, w: 'Präteritum ← musste.' },
    { typ: 'mc', s: 'Das Konzert hat abgesagt werden ___.', o: ['müssen', 'gemusst', 'musste'], a: 0, w: 'Perfekt: müssen.' },
    { typ: 'mc', s: '…, weil der Brief noch geschrieben ___.', o: ['werden muss', 'muss werden', 'worden muss'], a: 0, w: 'Nebensatz.' },
    { typ: 'mc', s: 'Das hätte früher erledigt werden ___.', o: ['müssen', 'gemusst', 'müsste'], a: 0, w: 'hätte … müssen.' },
    { typ: 'mc', s: 'Welches Modalverb benutzt man nicht im Passiv?', o: ['wollen', 'müssen', 'können'], a: 0, w: 'wollen nicht im Passiv.' },
    { typ: 'mc', s: 'Man kann das Problem lösen. → Das Problem ___', o: ['kann gelöst werden.', 'wird gelöst können.', 'kann gelöst worden.'], a: 0, w: 'kann + Partizip II + werden.' },
    { typ: 'mc', s: 'Das Gesetz ___ dringend geändert werden. (Rat)', o: ['müsste', 'musste', 'muss worden'], a: 0, w: 'müsste.' },
    { typ: 'mc', s: 'Der Unfall ___ verhindert werden können.', o: ['hätte', 'wäre', 'würde'], a: 0, w: 'hätte … können.' },
    { typ: 'mc', s: '…, weil der Flug hat gestrichen ___ müssen.', o: ['werden', 'worden', 'wurde'], a: 0, w: 'hat … werden müssen.' },
    { typ: 'luecke', s: 'Die Heizung muss repariert ___.', a: ['werden'], w: 'werden.' },
    { typ: 'luecke', s: 'Der Vertrag ___ genau geprüft werden. (sollen, Rat)', a: ['sollte'], w: 'sollte.' },
    { typ: 'luecke', s: 'Das Paket konnte nicht ___ werden. (liefern)', a: ['geliefert'], w: 'geliefert.' },
    { typ: 'luecke', s: 'In der Bibliothek darf nicht laut ___ werden. (sprechen)', a: ['gesprochen'], w: 'gesprochen.' },
    { typ: 'luecke', s: 'Der Termin hat verschoben werden ___. (müssen)', a: ['müssen'], w: 'Perfekt: müssen.' },
    { typ: 'luecke', s: 'Das hätte vermieden werden ___. (können)', a: ['können'], w: 'hätte … können.' },
    { typ: 'luecke', s: 'Die Fenster ___ jeden Monat geputzt werden. (müssen, Präsens)', a: ['müssen'], w: 'Plural ← müssen.' },
    { typ: 'luecke', s: 'Ich weiß, dass das Formular unterschrieben werden ___. (müssen, Präsens)', a: ['muss'], w: 'Nebensatz: muss am Ende.' }
  ]
};
