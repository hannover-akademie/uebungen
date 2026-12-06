/* Grammatiktrainer – Modul Modalverben: Gebrauch (A1–B1, Einheit 6)
   Bedeutungen von können, dürfen, müssen, sollen, wollen, möchten, mögen; Kontraste; brauchen … zu; Vermutung (B1) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['modalverben-gebrauch'] = {
  id: 'modalverben-gebrauch', titel: 'Modalverben: Gebrauch', ar: 'الأفعال الناقصة: المعاني والاستخدام', niveau: 'A1–B1',
  intro: 'لكل فعل ناقص معنى خاص، وبعضها له أكثر من معنى. ستتعلّم هنا كل المعاني المهمة، والفروق التي يخطئ فيها المتعلّمون كثيرًا، مثل الفرق بين النفي مع müssen والنفي مع dürfen. والتصريف والموقع في الجملة في الدرس 5.',
  tabVerben: ['🗺️', 'المواقف'],
  tabPraep: ['⚖️', 'الفروق المهمة'],
  verbenTitel: 'Modalverben in Alltagssituationen',
  verbenAr: 'الأفعال الناقصة في مواقف الحياة اليومية',
  verbenText: 'في العمود الثالث الموقف والفعل الناقص. والجمل مرتّبة حسب المستوى.',
  verbenSuche: 'Situation suchen … · ابحث عن موقف',
  praepTitel: 'Wichtige Unterschiede',
  praepAr: 'أفعال تشبه بعضها',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. الأفعال الناقصة بخط عريض. ثم أجب عن الأسئلة. يمكنك إخفاء النص لتتدرّب على الفهم بالسمع فقط.',

  erklaerung: [
    { titel: 'Sieben Modalverben', ar: 'سبعة أفعال وسبعة معانٍ', svg: 'modal-bedeutung',
      text: 'في الرسم ترى كل فعل ناقص مع معناه الأساسي. ونشرح كل فعل بالتفصيل في البطاقات التالية، مع المعاني الأخرى.',
      bsp: [['Ich **kann** Arabisch und Deutsch.', 'أعرف العربية والألمانية.'],
            ['Hier **darf** man parken.', 'مسموح الركن هنا.'],
            ['Ich **muss** jeden Tag arbeiten.', 'يجب أن أعمل كل يوم.']] },
    { titel: 'können', ar: 'القدرة والإمكانية والطلب', svg: '',
      text: 'نستخدم können للقدرة، أي «أعرف كيف أفعل». ونستخدمه للإمكانية، أي «الشيء ممكن». ونستخدمه أيضًا للطلب المهذّب، وفي الحديث اليومي للإذن.',
      bsp: [['Meine Tochter **kann** schon Fahrrad fahren.', 'ابنتي تستطيع ركوب الدراجة بالفعل. (قدرة)'],
            ['Im Sommer **kann** man im See schwimmen.', 'في الصيف يمكن السباحة في البحيرة. (إمكانية)'],
            ['**Können** Sie mir bitte helfen?', 'هل يمكنك مساعدتي من فضلك؟ (طلب)']] },
    { titel: 'dürfen', ar: 'الإذن والمنع', svg: '',
      text: 'نستخدم dürfen للإذن، أي «مسموح». ومع nicht أو kein يعني «ممنوع». ونستخدمه في السؤال المهذّب جدًا، مثل «Darf ich …?».',
      bsp: [['Die Kinder **dürfen** heute länger aufbleiben.', 'مسموح للأطفال اليوم أن يسهروا أطول.'],
            ['Im Bus **darf** man nicht essen.', 'ممنوع الأكل في الباص.'],
            ['**Darf** ich Sie etwas fragen?', 'هل تسمح لي أن أسألك شيئًا؟']] },
    { titel: 'müssen', ar: 'الواجب والضرورة', svg: '',
      text: 'نستخدم müssen للواجب، أي قاعدة أو قانون. ونستخدمه للضرورة، أي «لا يوجد حل آخر». ومع nicht يعني «ليس ضروريًا»، ولا يعني المنع أبدًا.',
      bsp: [['Man **muss** im Auto den Gurt anlegen.', 'يجب ربط حزام الأمان في السيارة.'],
            ['Ich habe Zahnschmerzen, ich **muss** zum Zahnarzt.', 'عندي ألم في الأسنان، يجب أن أذهب إلى طبيب الأسنان.'],
            ['Morgen ist Sonntag, ich **muss** nicht arbeiten.', 'غدًا الأحد، ليس ضروريًا أن أعمل.']] },
    { titel: 'sollen', ar: 'طلب من شخص آخر', svg: '',
      text: 'نستخدم sollen عندما يطلب شخص آخر منّا شيئًا، مثل الطبيب أو المدير. ونستخدمه في السؤال لعرض المساعدة. وصيغة solltest تعني النصيحة، وهي في المستوى A2.',
      bsp: [['Der Arzt sagt, ich **soll** weniger Zucker essen.', 'الطبيب يقول إنه عليّ أن آكل سكرًا أقل.'],
            ['**Soll** ich dir beim Tragen helfen?', 'هل تريد أن أساعدك في الحمل؟'],
            ['Du **solltest** früher schlafen gehen.', 'من الأفضل أن تنام مبكرًا.']] },
    { titel: 'wollen und möchten', ar: 'الإرادة والرغبة', svg: '',
      text: 'كلا الفعلين للرغبة. ولكن wollen أقوى، ويعبّر عن خطة أو قرار. أما möchte فهو أكثر تهذيبًا، ونستخدمه مع الغرباء وفي المحلات. لذلك لا نقول للنادل «Ich will …».',
      bsp: [['Nächstes Jahr **will** ich den B1-Test machen.', 'السنة القادمة أريد أن أجتاز امتحان B1. (خطة)'],
            ['Ich **möchte** bitte zwei Brötchen.', 'أودّ خبزتين من فضلك. (طلب مهذّب)'],
            ['Das Kind **will** nicht schlafen.', 'الطفل لا يريد أن ينام. (إرادة قوية)']] },
    { titel: 'mögen', ar: 'الحبّ والإعجاب', svg: '',
      text: 'نستخدم mögen غالبًا مع اسم، بمعنى «يحبّ» أو «يعجبه». ومع الأنشطة نستخدم في العادة gern مع الفعل.',
      bsp: [['Ich **mag** meine Nachbarn.', 'أحب جيراني.'],
            ['**Magst** du scharfes Essen?', 'هل تحب الأكل الحار؟'],
            ['Ich koche **gern**. (besser als: Ich mag kochen.)', 'أحب الطبخ.']] },
    { titel: 'Vermutung und brauchen … zu', ar: 'التخمين، و brauchen (B1)', svg: '',
      text: 'في المستوى B1 نستخدم بعض الأفعال الناقصة للتخمين: muss تعني «متأكد تقريبًا»، و kann تعني «ممكن». وبدلًا من «nicht müssen» نستطيع أن نقول «nicht brauchen … zu».',
      bsp: [['Das Licht ist an, er **muss** zu Hause sein.', 'النور مضاء، لا بد أنه في البيت.'],
            ['Sie ist nicht da, sie **kann** krank sein.', 'هي ليست هنا، ربما تكون مريضة.'],
            ['Du **brauchst** nicht **zu** kommen.', 'ليس ضروريًا أن تأتي.']] }
  ],

  tabellen: [
    { titel: 'Alle Bedeutungen', ar: 'كل المعاني',
      kopf: ['Modalverb', 'Bedeutung', 'Beispiel', 'Niveau'],
      zeilen: [['können', 'Fähigkeit', 'Ich kann schwimmen.', 'A1'], ['können', 'Möglichkeit', 'Hier kann man gut essen.', 'A1'], ['können', 'Bitte', 'Können Sie das wiederholen?', 'A1'], ['können', 'Vermutung', 'Das kann stimmen.', 'B1'],
               ['dürfen', 'Erlaubnis', 'Du darfst fernsehen.', 'A1'], ['dürfen', 'Verbot (mit nicht)', 'Man darf hier nicht rauchen.', 'A1'],
               ['müssen', 'Pflicht, Notwendigkeit', 'Ich muss arbeiten.', 'A1'], ['müssen', 'keine Pflicht (mit nicht)', 'Du musst nicht kommen.', 'A1'], ['müssen', 'starke Vermutung', 'Er muss krank sein.', 'B1'],
               ['sollen', 'Auftrag, Rat von anderen', 'Ich soll Tabletten nehmen.', 'A1'], ['sollen', 'Angebot (Frage)', 'Soll ich dir helfen?', 'A2'], ['sollen', 'Ratschlag (sollte)', 'Du solltest zum Arzt gehen.', 'A2'],
               ['wollen', 'Plan, starker Wunsch', 'Wir wollen umziehen.', 'A1'], ['möchten', 'höflicher Wunsch', 'Ich möchte ein Ticket.', 'A1'], ['mögen', 'gern haben', 'Ich mag Tee.', 'A1']] },
    { titel: 'Verbote, Pflichten, Erlaubnisse', ar: 'المنع والواجب والإذن',
      kopf: ['Bedeutung', 'Modalverb', 'Beispiel', 'بالعربية'],
      zeilen: [['Pflicht', 'müssen', 'Man muss eine Fahrkarte haben.', 'يجب'], ['keine Pflicht', 'nicht müssen / nicht brauchen zu', 'Man muss nicht reservieren.', 'ليس ضروريًا'],
               ['Erlaubnis', 'dürfen / können', 'Man darf hier grillen.', 'مسموح'], ['Verbot', 'nicht dürfen', 'Man darf hier nicht grillen.', 'ممنوع']],
      hinweis: 'أشهر خطأ: Du musst nicht rauchen معناها «ليس ضروريًا أن تدخّن»، وليست «ممنوع التدخين». والصحيح للمنع: Du darfst nicht rauchen.' },
    { titel: 'Höflichkeit', ar: 'من العادي إلى المهذّب جدًا',
      kopf: ['direkt', 'höflich', 'sehr höflich (A2–B1)'],
      zeilen: [['Ich will einen Kaffee.', 'Ich möchte einen Kaffee.', 'Ich hätte gern einen Kaffee.'], ['Helfen Sie mir!', 'Können Sie mir helfen?', 'Könnten Sie mir bitte helfen?'], ['Ich gehe jetzt.', 'Kann ich jetzt gehen?', 'Dürfte ich jetzt gehen?'], ['Mach das Fenster zu!', 'Kannst du das Fenster zumachen?', 'Würdest du bitte das Fenster zumachen?']],
      hinweis: 'في المكتب والطبيب والمحلات نستخدم دائمًا العمود الثاني أو الثالث.' },
    { titel: 'Modalverben ohne Infinitiv', ar: 'بدون مصدر (A2)',
      kopf: ['Satz', 'gemeint ist', 'بالعربية'],
      zeilen: [['Ich kann Deutsch.', 'Ich kann Deutsch sprechen.', 'أعرف الألمانية.'], ['Ich muss nach Hause.', 'Ich muss nach Hause gehen.', 'يجب أن أذهب إلى البيت.'], ['Ich will nicht.', 'Ich will das nicht machen.', 'لا أريد.'], ['Darf ich?', 'Darf ich das machen?', 'هل تسمح لي؟'], ['Ich möchte ein Eis.', 'Ich möchte ein Eis haben.', 'أودّ آيس كريم.']] }
  ],

  // [Satz, Arabisch, Situation – Modalverb, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['Beim Arzt', 'عند الطبيب', 'sollen – Auftrag', 'Sie **sollen** dreimal am Tag eine Tablette nehmen.', 'عليك أن تأخذ قرصًا ثلاث مرات في اليوم.'],
      ['Im Restaurant', 'في المطعم', 'möchten – Bestellung', 'Wir **möchten** bitte bestellen.', 'نودّ أن نطلب من فضلك.'],
      ['Im Kurs', 'في الدورة', 'dürfen – Erlaubnis', '**Darf** ich kurz rausgehen?', 'هل تسمح لي أن أخرج لحظة؟'],
      ['Am Telefon', 'على الهاتف', 'können – Bitte', '**Können** Sie das bitte buchstabieren?', 'هل يمكنك أن تتهجّى ذلك من فضلك؟'],
      ['Im Park', 'في الحديقة العامة', 'dürfen – Verbot', 'Hunde **dürfen** hier nicht frei laufen.', 'ممنوع أن تجري الكلاب هنا بحرية.'],
      ['Am Bahnhof', 'في المحطة', 'müssen – Notwendigkeit', 'Wir **müssen** in Hannover umsteigen.', 'يجب أن نغيّر القطار في هانوفر.'],
      ['In der Freizeit', 'في وقت الفراغ', 'wollen – Plan', 'Am Samstag **wollen** wir grillen.', 'يوم السبت نريد أن نشوي.'],
      ['Über sich sprechen', 'الحديث عن النفس', 'können – Fähigkeit', 'Ich **kann** gut kochen, aber nicht gut singen.', 'أستطيع الطبخ جيدًا، ولكن لا أستطيع الغناء جيدًا.'],
      ['Essen und Trinken', 'الأكل والشرب', 'mögen – gern haben', 'Ich **mag** Koshari sehr.', 'أحب الكشري كثيرًا.']
    ],
    a2: [
      ['Beim Vermieter', 'عند المؤجّر', 'dürfen – Regel', '**Dürfen** wir in der Wohnung eine Katze haben?', 'هل مسموح لنا أن نربّي قطة في الشقة؟'],
      ['In der Arbeit', 'في العمل', 'sollen – Auftrag', 'Die Chefin sagt, ich **soll** den Bericht heute schicken.', 'المديرة تقول إنه عليّ أن أرسل التقرير اليوم.'],
      ['Hilfe anbieten', 'عرض المساعدة', 'sollen – Angebot', '**Soll** ich dich vom Bahnhof abholen?', 'هل تريد أن آخذك من المحطة؟'],
      ['Beim Amt', 'في المكتب الحكومي', 'müssen – Pflicht', 'Sie **müssen** das Formular unterschreiben.', 'يجب أن توقّع الاستمارة.'],
      ['Termin absagen', 'إلغاء موعد', 'können – Absage', 'Leider **kann** ich morgen nicht kommen.', 'للأسف لا أستطيع أن آتي غدًا.'],
      ['Ratschlag geben', 'تقديم نصيحة', 'sollen – sollte', 'Du **solltest** mehr Obst essen.', 'من الأفضل أن تأكل فاكهة أكثر.'],
      ['Keine Pflicht', 'ليس ضروريًا', 'müssen – nicht müssen', 'Sie **müssen** keinen Termin machen.', 'ليس ضروريًا أن تأخذ موعدًا.'],
      ['In der Schule', 'في المدرسة', 'dürfen – Verbot', 'In der Schule **dürfen** die Kinder kein Handy benutzen.', 'في المدرسة ممنوع على الأطفال استخدام الهاتف.']
    ],
    b1: [
      ['Vermutung', 'تخمين', 'müssen – sicher', 'Er antwortet nicht, er **muss** noch schlafen.', 'لا يردّ، لا بد أنه ما زال نائمًا.'],
      ['Möglichkeit', 'احتمال', 'können – vielleicht', 'Der Brief **kann** morgen ankommen.', 'ربما يصل الخطاب غدًا.'],
      ['Höfliche Bitte', 'طلب مهذّب جدًا', 'können – könnte', '**Könnten** Sie mir bitte die Rechnung schicken?', 'هل يمكنك أن ترسل لي الفاتورة من فضلك؟'],
      ['Beschwerde', 'شكوى', 'müssen – Forderung', 'Die Heizung **muss** sofort repariert werden.', 'يجب إصلاح التدفئة فورًا.'],
      ['Ohne Pflicht', 'بدون إلزام', 'brauchen … zu', 'Sie **brauchen** die Unterlagen nicht mit**zu**bringen.', 'ليس ضروريًا أن تحضر الأوراق معك.'],
      ['Vorschlag', 'اقتراح', 'können – Vorschlag', 'Wir **könnten** am Wochenende ins Museum gehen.', 'يمكننا أن نذهب إلى المتحف في نهاية الأسبوع.'],
      ['Wiedergabe', 'نقل كلام شخص', 'sollen – indirekt', 'Meine Mutter fragt, ob ich am Freitag kommen **soll**.', 'أمي تسأل إن كان عليّ أن آتي يوم الجمعة.'],
      ['Wunsch im Brief', 'رغبة في رسالة', 'möchten – formell', 'Ich **möchte** mich für den Kurs anmelden.', 'أودّ أن أسجّل في الدورة.']
    ]
  },

  // [Paar, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['nicht müssen ↔ nicht dürfen', 'ليس ضروريًا ↔ ممنوع', 'Du **musst** nicht warten. – Du **darfst** nicht warten.', 'ليس ضروريًا أن تنتظر. – ممنوع أن تنتظر.', '', 'أهم فرق على الإطلاق.'],
    ['müssen ↔ sollen', 'يجب (ضرورة) ↔ مطلوب (من شخص آخر)', 'Ich **muss** zum Arzt. – Der Arzt sagt, ich **soll** im Bett bleiben.', 'يجب أن أذهب إلى الطبيب. – الطبيب يقول إنه عليّ أن أبقى في السرير.', '', 'مع sollen يوجد دائمًا شخص آخر يطلب.'],
    ['wollen ↔ möchten', 'يريد ↔ يودّ', 'Ich **will** ein Auto kaufen. – Ich **möchte** einen Tee, bitte.', 'أريد أن أشتري سيارة. – أودّ شايًا من فضلك.', '', 'مع الغرباء نستخدم möchte.'],
    ['können ↔ dürfen', 'يستطيع ↔ مسموح', 'Ich **kann** schwimmen, aber hier **darf** man nicht schwimmen.', 'أستطيع السباحة، لكن السباحة هنا ممنوعة.', '', 'القدرة شيء، والإذن شيء آخر.'],
    ['können ↔ wissen ↔ kennen', 'يستطيع / يعرف', 'Ich **kann** Deutsch. Ich **weiß** die Antwort. Ich **kenne** den Weg.', 'أعرف الألمانية. أعرف الإجابة. أعرف الطريق.', '', 'كلها بمعنى «يعرف» بالعربية. انظر الدرس 3.'],
    ['mögen ↔ möchten', 'يحبّ ↔ يودّ', 'Ich **mag** Kaffee. – Ich **möchte** jetzt einen Kaffee.', 'أحب القهوة. – أودّ الآن قهوة.', '', 'mögen للشيء بشكل عام، و möchte للطلب الآن.'],
    ['mögen ↔ gern', 'يحبّ مع اسم ↔ مع فعل', 'Ich **mag** Fußball. – Ich spiele **gern** Fußball.', 'أحب كرة القدم. – أحب أن ألعب كرة القدم.', '', ''],
    ['sollen ↔ sollte', 'مطلوب ↔ من الأفضل', 'Ich **soll** um 8 Uhr da sein. – Du **solltest** früher kommen.', 'عليّ أن أكون هناك الساعة الثامنة. – من الأفضل أن تأتي مبكرًا.', '', 'sollte = نصيحة. (A2)'],
    ['nicht müssen = nicht brauchen zu', 'ليس ضروريًا', 'Du **musst** nicht kommen. = Du **brauchst** nicht **zu** kommen.', 'ليس ضروريًا أن تأتي.', '', 'مع brauchen نستخدم دائمًا zu. (B1)']
  ],
  praepHinweis: 'إذا كنت لا تعرف أي فعل تستخدم، فاسأل نفسك: هل هي قدرة، أم إذن، أم واجب، أم طلب من شخص آخر، أم رغبة؟ ثم انظر إلى الرسم في البطاقة الأولى.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welches Modalverb passt?', ar: 'اختر الفعل المناسب للمعنى', niveau: 'A1', items: [
      { s: 'Ich ___ gut tanzen. (Fähigkeit)', o: ['kann', 'darf', 'soll'], a: 0, w: 'قدرة ← können.' },
      { s: 'Hier ___ man nicht parken. (Verbot)', o: ['darf', 'muss', 'will'], a: 0, w: 'منع ← nicht dürfen.' },
      { s: 'Ich habe Fieber. Ich ___ zum Arzt.', o: ['muss', 'darf', 'mag'], a: 0, w: 'ضرورة ← müssen.' },
      { s: 'Der Arzt sagt, ich ___ viel trinken.', o: ['soll', 'will', 'mag'], a: 0, w: 'طلب من شخص آخر ← sollen.' },
      { s: 'Guten Tag, ich ___ bitte ein Kilo Tomaten.', o: ['möchte', 'will', 'muss'], a: 0, w: 'طلب مهذّب ← möchte.' },
      { s: 'Nächstes Jahr ___ wir ein Haus kaufen. (Plan)', o: ['wollen', 'dürfen', 'sollen'], a: 0, w: 'خطة ← wollen.' },
      { s: 'Ich ___ keine Tomaten. Sie schmecken mir nicht.', o: ['mag', 'möchte', 'darf'], a: 0, w: 'لا يحب ← mögen.' },
      { s: '___ ich das Fenster öffnen? (Erlaubnis)', o: ['Darf', 'Muss', 'Will'], a: 0, w: 'إذن ← dürfen.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'nicht müssen oder nicht dürfen?', ar: 'ليس ضروريًا أم ممنوع؟', niveau: 'A1–A2', items: [
      { s: 'Im Krankenhaus ___ man nicht rauchen.', o: ['darf', 'muss'], a: 0, w: 'ممنوع ← nicht dürfen.' },
      { s: 'Heute ist Sonntag. Du ___ nicht früh aufstehen.', o: ['musst', 'darfst'], a: 0, w: 'ليس ضروريًا ← nicht müssen.' },
      { s: 'Der Eintritt ist frei. Sie ___ nichts bezahlen.', o: ['müssen', 'dürfen'], a: 0, w: 'ليس ضروريًا ← nicht müssen.' },
      { s: 'Bei Rot ___ man nicht über die Straße gehen.', o: ['darf', 'muss'], a: 0, w: 'ممنوع ← nicht dürfen.' },
      { s: 'Ich habe schon gekocht. Du ___ nicht kochen.', o: ['musst', 'darfst'], a: 0, w: 'ليس ضروريًا ← nicht müssen.' },
      { s: 'Kinder unter 12 Jahren ___ diesen Film nicht sehen.', o: ['dürfen', 'müssen'], a: 0, w: 'ممنوع ← nicht dürfen.' },
      { s: 'Wir haben noch Brot. Wir ___ keins kaufen.', o: ['müssen', 'dürfen'], a: 0, w: 'ليس ضروريًا ← nicht müssen.' },
      { s: 'In der Prüfung ___ man kein Wörterbuch benutzen.', o: ['darf', 'muss'], a: 0, w: 'ممنوع ← nicht dürfen.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'Welche Bedeutung?', ar: 'صنّف الجمل حسب المعنى', niveau: 'A1–A2',
      gruppen: ['Fähigkeit / Möglichkeit', 'Erlaubnis / Verbot', 'Pflicht / Auftrag', 'Wunsch / Plan'], items: [
      { s: 'Ich *kann* Gitarre spielen.', a: 0, w: 'قدرة.' },
      { s: 'Du *darfst* heute länger bleiben.', a: 1, w: 'إذن.' },
      { s: 'Ich *muss* die Miete bezahlen.', a: 2, w: 'واجب.' },
      { s: 'Wir *wollen* heiraten.', a: 3, w: 'خطة.' },
      { s: 'Hier *kann* man gut einkaufen.', a: 0, w: 'إمكانية.' },
      { s: 'Man *darf* hier nicht laut sein.', a: 1, w: 'منع.' },
      { s: 'Ich *soll* den Chef anrufen.', a: 2, w: 'طلب من شخص آخر.' },
      { s: 'Ich *möchte* ein Zimmer reservieren.', a: 3, w: 'رغبة مهذّبة.' },
      { s: 'Er *kann* sehr gut zeichnen.', a: 0, w: 'قدرة.' },
      { s: 'Sie *müssen* hier unterschreiben.', a: 2, w: 'واجب.' },
      { s: '*Darf* ich mich setzen?', a: 1, w: 'طلب إذن.' },
      { s: 'Mein Sohn *will* Pilot werden.', a: 3, w: 'رغبة قوية.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'Was bedeutet das?', ar: 'ما معنى الجملة؟', niveau: 'A2', items: [
      { s: 'Du musst nicht kommen.', o: ['Es ist nicht nötig.', 'Es ist verboten.', 'Du kannst nicht.'], a: 0, w: 'nicht müssen = ليس ضروريًا.' },
      { s: 'Du darfst nicht kommen.', o: ['Es ist verboten.', 'Es ist nicht nötig.', 'Du willst nicht.'], a: 0, w: 'nicht dürfen = ممنوع.' },
      { s: 'Soll ich das Fenster zumachen?', o: ['Ich biete Hilfe an.', 'Ich muss es zumachen.', 'Ich will es nicht.'], a: 0, w: 'Soll ich …? = عرض مساعدة.' },
      { s: 'Du solltest weniger rauchen.', o: ['Das ist ein Rat.', 'Das ist ein Verbot.', 'Das ist eine Frage.'], a: 0, w: 'sollte = نصيحة.' },
      { s: 'Ich kann heute nicht.', o: ['Ich habe keine Zeit oder keine Möglichkeit.', 'Es ist verboten.', 'Ich mag das nicht.'], a: 0, w: 'können = إمكانية.' },
      { s: 'Ich möchte einen Termin.', o: ['Das ist ein höflicher Wunsch.', 'Das ist ein Befehl.', 'Das ist eine Pflicht.'], a: 0, w: 'möchte = رغبة مهذّبة.' },
      { s: 'Der Chef sagt, ich soll länger bleiben.', o: ['Der Chef will das.', 'Ich will das.', 'Es ist verboten.'], a: 0, w: 'sollen = رغبة شخص آخر.' },
      { s: 'Hier kann man parken.', o: ['Es ist möglich und erlaubt.', 'Es ist Pflicht.', 'Es ist verboten.'], a: 0, w: 'können = ممكن.' }
    ] },
    { id: 'u5', typ: 'luecke', titel: 'Schilder und Regeln', ar: 'اللافتات والقواعد: اكتب الفعل الناقص', niveau: 'A1–A2', items: [
      { s: 'Rauchen verboten! → Hier ___ man nicht rauchen.', a: ['darf'], w: 'منع ← nicht dürfen.' },
      { s: 'Bitte Schuhe ausziehen! → Man ___ die Schuhe ausziehen.', a: ['muss'], w: 'واجب ← müssen.' },
      { s: 'Parken erlaubt. → Hier ___ man parken.', a: ['darf', 'kann'], w: 'إذن ← dürfen / können.' },
      { s: 'Eintritt frei! → Man ___ nichts bezahlen.', a: ['muss'], w: 'ليس ضروريًا ← nicht müssen.' },
      { s: 'Fotografieren verboten! → Man ___ nicht fotografieren.', a: ['darf'], w: 'منع ← nicht dürfen.' },
      { s: 'Bitte leise sein! → Man ___ leise sein.', a: ['muss', 'soll'], w: 'واجب أو طلب ← müssen / sollen.' },
      { s: 'Hunde willkommen! → Hunde ___ mitkommen.', a: ['dürfen', 'können'], w: 'إذن ← dürfen / können.' },
      { s: 'Ticket entwerten! → Man ___ das Ticket entwerten.', a: ['muss'], w: 'واجب ← müssen.' }
    ] },
    { id: 'u6', typ: 'satzbau', titel: 'Sätze bauen', ar: 'رتّب الكلمات لتكوّن جملة صحيحة', niveau: 'A1–B1', items: [
      { w: ['Soll', 'ich', 'dir', 'helfen'], p: '?', alt: [], ar: 'هل تريد أن أساعدك؟', g: 'عرض المساعدة: Soll ich …?' },
      { w: ['Du', 'solltest', 'mehr', 'schlafen'], p: '.', alt: [['Mehr', 'schlafen', 'solltest', 'du']], ar: 'من الأفضل أن تنام أكثر.', g: 'نصيحة: solltest.' },
      { w: ['Hier', 'darf', 'man', 'nicht', 'grillen'], p: '.', alt: [['Man', 'darf', 'hier', 'nicht', 'grillen']], ar: 'ممنوع الشواء هنا.', g: 'منع: nicht dürfen.' },
      { w: ['Sie', 'müssen', 'keinen', 'Termin', 'machen'], p: '.', alt: [], ar: 'ليس ضروريًا أن تأخذ موعدًا.', g: 'ليس ضروريًا: kein + müssen.' },
      { w: ['Könnten', 'Sie', 'mir', 'bitte', 'helfen'], p: '?', alt: [], ar: 'هل يمكنك مساعدتي من فضلك؟', g: 'طلب مهذّب جدًا: Könnten Sie …?' },
      { w: ['Du', 'brauchst', 'nicht', 'zu', 'warten'], p: '.', alt: [], ar: 'ليس ضروريًا أن تنتظر.', g: 'brauchen + nicht + zu.' }
    ] },
    { id: 'u7', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ في المعنى أو الصيغة', niveau: 'A2–B1', items: [
      { s: 'Im Kino musst du nicht rauchen, das ist verboten.', f: 2, k: 'darfst', w: 'المنع ← nicht dürfen.' },
      { s: 'Entschuldigung, ich will einen Tee, bitte.', f: 2, k: 'möchte', w: 'مع النادل نستخدم möchte.' },
      { s: 'Sie müssen hier nicht parken, das ist verboten.', f: 1, k: 'dürfen', w: 'المنع ← nicht dürfen.' },
      { s: 'Ich mag gern ein Stück Kuchen, bitte.', f: 1, k: 'möchte', w: 'طلب الآن ← möchte.' },
      { s: 'Ich darf leider nicht kommen, ich habe keine Zeit.', f: 1, k: 'kann', w: 'لا وقت = لا إمكانية ← können.' },
      { s: 'Der Arzt sagt, ich will mehr Sport machen.', f: 4, k: 'soll', w: 'طلب الطبيب ← sollen.' },
      { s: 'Wir dürfen heute nicht kochen, wir gehen ins Restaurant.', f: 1, k: 'müssen', w: 'ليس ضروريًا ← nicht müssen.' },
      { s: 'Musst ich Ihnen helfen?', f: 0, k: 'Soll', w: 'عرض المساعدة ← Soll ich …?' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Vermutung und Höflichkeit', ar: 'التخمين والتهذيب', niveau: 'B1', items: [
      { s: 'Sein Auto steht vor der Tür. Er ___ zu Hause sein.', o: ['muss', 'soll', 'darf'], a: 0, w: 'متأكد تقريبًا ← muss.' },
      { s: 'Ich weiß nicht, wo sie ist. Sie ___ beim Arzt sein.', o: ['kann', 'muss', 'will'], a: 0, w: 'ربما ← kann.' },
      { s: '___ Sie mir bitte sagen, wie spät es ist?', o: ['Könnten', 'Müssten', 'Sollten'], a: 0, w: 'طلب مهذّب جدًا ← Könnten.' },
      { s: 'Wir ___ am Wochenende einen Ausflug machen. Was meinst du?', o: ['könnten', 'müssten', 'dürften'], a: 0, w: 'اقتراح ← könnten.' },
      { s: 'Du ___ den Ausweis nicht mitzubringen.', o: ['brauchst', 'musst', 'darfst'], a: 0, w: 'مع zu ← brauchen.' },
      { s: 'Es ist schon zehn Uhr. Der Laden ___ jetzt offen sein.', o: ['müsste', 'möchte', 'dürfte nicht'], a: 0, w: 'تخمين قوي ← müsste.' },
      { s: 'Ihre Tochter hat Fieber? Sie ___ mit ihr zum Arzt gehen.', o: ['sollten', 'möchten', 'mögen'], a: 0, w: 'نصيحة ← sollten.' },
      { s: '___ ich Sie kurz stören?', o: ['Dürfte', 'Müsste', 'Wollte'], a: 0, w: 'مهذّب جدًا ← Dürfte.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Beim Arzt', ar: 'عند الطبيب', niveau: 'A1–A2', stimme: 'w',
      saetze: [
        'Herr Mansour hat seit zwei Tagen Rückenschmerzen.',
        'Er **kann** nicht gut sitzen und nicht gut schlafen.',
        'Die Ärztin sagt: Sie **müssen** eine Woche zu Hause bleiben.',
        'Sie **sollen** jeden Morgen eine Tablette nehmen.',
        'Sie **dürfen** nichts Schweres tragen.',
        'Aber Sie **müssen** nicht im Bett liegen, Sie **können** auch spazieren gehen.',
        'Herr Mansour fragt: **Darf** ich Fußball spielen?',
        'Nein, das **sollten** Sie erst in drei Wochen wieder machen.'
      ],
      fragen: [
        { s: 'Wie lange muss Herr Mansour zu Hause bleiben?', o: ['eine Woche', 'zwei Tage', 'drei Wochen'], a: 0, w: 'Sie müssen eine Woche zu Hause bleiben.' },
        { s: 'Was darf er nicht?', o: ['etwas Schweres tragen', 'spazieren gehen', 'Tabletten nehmen'], a: 0, w: 'Sie dürfen nichts Schweres tragen.' },
        { s: 'Muss er im Bett liegen?', o: ['Nein, das ist nicht nötig.', 'Ja, den ganzen Tag.', 'Ja, nur am Morgen.'], a: 0, w: 'Sie müssen nicht im Bett liegen.' },
        { s: 'Wann kann er wieder Fußball spielen?', o: ['in drei Wochen', 'morgen', 'in einer Woche'], a: 0, w: 'erst in drei Wochen.' }
      ] },
    { id: 'h2', titel: 'Hausordnung', ar: 'نظام البيت', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        'Liebe Mieterinnen und Mieter, hier sind die wichtigsten Regeln unseres Hauses.',
        'Von 22 bis 6 Uhr ist Nachtruhe, dann **darf** man keine laute Musik hören.',
        'Den Müll **muss** man trennen: Papier, Plastik und Restmüll.',
        'Fahrräder **dürfen** nicht im Treppenhaus stehen, sie **können** im Keller parken.',
        'Im Winter **muss** jede Familie einmal pro Monat Schnee räumen.',
        'Grillen auf dem Balkon ist erlaubt, aber Sie **sollten** Ihre Nachbarn vorher informieren.',
        'Wenn Sie Fragen haben, **können** Sie den Hausmeister jederzeit anrufen.',
        'Sie **brauchen** keinen Termin zu machen.'
      ],
      fragen: [
        { s: 'Wann ist Nachtruhe?', o: ['von 22 bis 6 Uhr', 'von 20 bis 8 Uhr', 'von 23 bis 7 Uhr'], a: 0, w: 'Von 22 bis 6 Uhr ist Nachtruhe.' },
        { s: 'Wo kann man Fahrräder parken?', o: ['im Keller', 'im Treppenhaus', 'auf dem Balkon'], a: 0, w: 'sie können im Keller parken.' },
        { s: 'Was sollte man vor dem Grillen machen?', o: ['die Nachbarn informieren', 'den Hausmeister fragen', 'einen Termin machen'], a: 0, w: 'Sie sollten Ihre Nachbarn vorher informieren.' },
        { s: 'Braucht man einen Termin beim Hausmeister?', o: ['Nein.', 'Ja, immer.', 'Nur im Winter.'], a: 0, w: 'Sie brauchen keinen Termin zu machen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Mein Opa ___ nicht mehr gut sehen.', o: ['kann', 'darf', 'soll'], a: 0, w: 'قدرة ← können.' },
    { typ: 'mc', s: 'Im Flugzeug ___ man nicht rauchen.', o: ['darf', 'muss', 'möchte'], a: 0, w: 'منع ← nicht dürfen.' },
    { typ: 'mc', s: 'Morgen ist Feiertag, wir ___ nicht arbeiten.', o: ['müssen', 'dürfen', 'mögen'], a: 0, w: 'ليس ضروريًا ← nicht müssen.' },
    { typ: 'mc', s: 'Die Lehrerin sagt, wir ___ den Text lesen.', o: ['sollen', 'wollen', 'mögen'], a: 0, w: 'طلب من شخص آخر ← sollen.' },
    { typ: 'mc', s: 'Guten Tag, ich ___ ein Paket abholen.', o: ['möchte', 'mag', 'darf nicht'], a: 0, w: 'طلب مهذّب ← möchte.' },
    { typ: 'mc', s: 'Mein Sohn ___ unbedingt einen Hund haben.', o: ['will', 'soll', 'darf nicht'], a: 0, w: 'رغبة قوية ← wollen.' },
    { typ: 'mc', s: '___ ich Ihnen die Tasche tragen?', o: ['Soll', 'Muss', 'Mag'], a: 0, w: 'عرض المساعدة ← Soll ich …?' },
    { typ: 'mc', s: 'Du bist so müde. Du ___ früher ins Bett gehen.', o: ['solltest', 'darfst', 'magst'], a: 0, w: 'نصيحة ← solltest.' },
    { typ: 'mc', s: '„Du musst nicht kommen“ bedeutet:', o: ['Es ist nicht nötig.', 'Es ist verboten.', 'Du kannst nicht.'], a: 0, w: 'nicht müssen = ليس ضروريًا.' },
    { typ: 'mc', s: 'Ich ___ keinen Kaffee, ich trinke lieber Tee.', o: ['mag', 'möchte nicht gern', 'darf'], a: 0, w: 'لا يحب ← mögen.' },
    { typ: 'mc', s: 'Er geht nicht ans Telefon. Er ___ noch im Kurs sein.', o: ['kann', 'soll', 'will'], a: 0, w: 'ربما ← kann.' },
    { typ: 'mc', s: 'Sie ___ das Formular nicht auszudrucken.', o: ['brauchen', 'müssen', 'dürfen'], a: 0, w: 'مع zu ← brauchen.' },
    { typ: 'luecke', s: '___ ich hier sitzen? (Erlaubnis)', a: ['Darf', 'Kann'], w: 'إذن ← Darf / Kann.' },
    { typ: 'luecke', s: 'Ich ___ gut Englisch. (Fähigkeit)', a: ['kann'], w: 'قدرة ← kann.' },
    { typ: 'luecke', s: 'Man ___ an der Kasse bezahlen. (Pflicht)', a: ['muss'], w: 'واجب ← muss.' },
    { typ: 'luecke', s: 'Im Sommer ___ wir nach Hurghada fahren. (Plan, wir)', a: ['wollen'], w: 'خطة ← wollen.' },
    { typ: 'luecke', s: 'Der Chef sagt, du ___ ihn anrufen. (Auftrag)', a: ['sollst'], w: 'طلب من شخص آخر ← sollst.' },
    { typ: 'luecke', s: '___ du Äpfel? – Ja, sehr gern. (mögen)', a: ['Magst'], w: 'يحب ← magst.' },
    { typ: 'luecke', s: 'Ich ___ bitte zahlen. (höflicher Wunsch)', a: ['möchte'], w: 'رغبة مهذّبة ← möchte.' },
    { typ: 'luecke', s: '___ Sie mir bitte helfen? (sehr höflich: können)', a: ['Könnten'], w: 'Konjunktiv II ← Könnten.' }
  ]
};
