/* Grammatiktrainer – Modul Imperativ (A1–B1, Einheit 8)
   du / ihr / Sie, -e bei -t/-d, Vokalwechsel, trennbare Verben, sein/haben, Höflichkeit, Negation, wir-Form, Infinitiv */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['imperativ'] = {
  id: 'imperativ', titel: 'Imperativ', ar: 'صيغة الأمر', niveau: 'A1–B1',
  intro: 'نستخدم صيغة الأمر (Imperativ) لنطلب شيئًا أو نعطي تعليمات أو نصيحة. ولها ثلاث صيغ: لشخص واحد نقول له du، ولمجموعة نقول لها ihr، وبشكل رسمي مع Sie. ستتعلّم هنا كيف نكوّن كل صيغة، والحالات الخاصة، وكيف نجعل الأمر مهذّبًا.',
  tabVerben: ['📋', 'قائمة الأفعال'],
  tabPraep: ['🙏', 'التهذيب'],
  verbenTitel: 'Verben im Imperativ',
  verbenAr: 'أهم الأفعال في صيغة الأمر',
  verbenText: 'في العمود الثالث صيغ الأمر الثلاث: du ثم ihr ثم Sie.',
  praepTitel: 'Höflich bitten',
  praepAr: 'كيف يكون الأمر مهذّبًا؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. أفعال الأمر بخط عريض. ثم أجب عن الأسئلة. يمكنك إخفاء النص لتتدرّب على الفهم بالسمع فقط.',

  erklaerung: [
    { titel: 'Drei Formen', ar: 'ثلاث صيغ', svg: 'imperativ',
      text: 'نأخذ الصيغة من المضارع كما في الرسم. مع du نحذف الضمير ونهاية st. ومع ihr نحذف الضمير فقط. ومع Sie نضع الفعل أولًا ثم Sie. وفي الكتابة نضع غالبًا علامة التعجّب.',
      bsp: [['**Komm** bitte her!', 'تعالَ إلى هنا من فضلك!'],
            ['Kinder, **kommt** zum Essen!', 'يا أولاد، تعالوا إلى الطعام!'],
            ['**Kommen Sie** bitte herein!', 'تفضّل بالدخول!']] },
    { titel: 'du-Form mit -e', ar: 'صيغة du مع e', svg: '',
      text: 'إذا انتهى الجذع بحرف t أو d، أو بمجموعة حروف صعبة النطق كما في الأمثلة، فنضيف e في صيغة du. وفي بقية الأفعال تكون e اختيارية، وهي أكثر رسمية.',
      bsp: [['**Warte** einen Moment!', 'انتظر لحظة!'],
            ['**Öffne** bitte das Fenster!', 'افتح النافذة من فضلك!'],
            ['**Entschuldige** bitte!', 'عفوًا! / سامحني!']] },
    { titel: 'Vokalwechsel e → i / ie', ar: 'تغيير حرف العلّة', svg: '',
      text: 'الأفعال التي يتغيّر فيها e إلى i أو ie تحتفظ بالتغيير في صيغة du، ولا نضيف e. أما مع ihr و Sie فلا يوجد تغيير.',
      bsp: [['**Nimm** den Regenschirm mit!', 'خذ المظلة معك!'],
            ['**Lies** den Text laut!', 'اقرأ النص بصوت عالٍ!'],
            ['**Iss** nicht so schnell!', 'لا تأكل بهذه السرعة!']] },
    { titel: 'Kein Umlaut bei a → ä', ar: 'بدون Umlaut', svg: '',
      text: 'الأفعال التي يتغيّر فيها a إلى ä أو au إلى äu لا تأخذ هذا التغيير في صيغة الأمر. نستخدم الجذع الأصلي.',
      bsp: [['**Fahr** vorsichtig! (nicht: Fähr)', 'قُد بحذر!'],
            ['**Schlaf** gut!', 'نم جيدًا!'],
            ['**Lauf** nicht so schnell!', 'لا تجرِ بهذه السرعة!']] },
    { titel: 'Trennbare Verben', ar: 'الأفعال المنفصلة', svg: '',
      text: 'مع الأفعال المنفصلة يأتي الفعل أولًا، والسابقة في آخر الجملة، كما في الجملة الخبرية.',
      bsp: [['**Steh** endlich **auf**!', 'انهض أخيرًا!'],
            ['**Ruft** mich morgen **an**!', 'اتصلوا بي غدًا!'],
            ['**Füllen Sie** bitte das Formular **aus**!', 'املأ الاستمارة من فضلك!']] },
    { titel: 'sein, haben, werden', ar: 'صيغ خاصة', svg: '',
      text: 'الفعل sein له صيغ خاصة تمامًا في الأمر، وكذلك haben و werden بدرجة أقل. والجدول الكامل في قسم «الجداول».',
      bsp: [['**Sei** ruhig! **Seid** leise!', 'اهدأ! اخفضوا أصواتكم!'],
            ['**Seien Sie** bitte pünktlich!', 'كن في الموعد من فضلك!'],
            ['**Hab** keine Angst! **Werd** schnell gesund!', 'لا تخف! أتمنى لك الشفاء العاجل!']] },
    { titel: 'Höflich und negativ', ar: 'التهذيب والنفي', svg: '',
      text: 'الكلمة bitte تجعل الأمر مهذّبًا. والكلمات mal و doch تجعله أخفّ وأكثر ودًّا. وفي النفي نستخدم nicht أو kein كالعادة.',
      bsp: [['**Komm** doch mal vorbei!', 'تعالَ زرنا!'],
            ['**Sprechen Sie** bitte langsamer!', 'تكلّم ببطء أكثر من فضلك!'],
            ['**Trink** nicht so viel Kaffee! **Macht** keinen Lärm!', 'لا تشرب قهوة كثيرة! لا تحدثوا ضوضاء!']] },
    { titel: 'wir-Form und Infinitiv', ar: 'صيغة wir والمصدر (A2–B1)', svg: '',
      text: 'لنقترح شيئًا على مجموعة نحن منها نستخدم صيغة wir: الفعل أولًا ثم wir. وفي اللافتات والوصفات والتعليمات نستخدم غالبًا المصدر في آخر الجملة.',
      bsp: [['**Gehen wir** ins Kino!', 'هيا نذهب إلى السينما!'],
            ['Bitte nicht **rauchen**!', 'ممنوع التدخين من فضلك!'],
            ['Die Zwiebeln klein **schneiden**.', 'تُقطَّع البصلات قطعًا صغيرة.']] }
  ],

  tabellen: [
    { titel: 'Die Formen', ar: 'الصيغ الثلاث',
      kopf: ['Infinitiv', 'du', 'ihr', 'Sie'],
      zeilen: [['kommen', 'Komm(e)!', 'Kommt!', 'Kommen Sie!'], ['machen', 'Mach(e)!', 'Macht!', 'Machen Sie!'], ['warten', 'Warte!', 'Wartet!', 'Warten Sie!'], ['öffnen', 'Öffne!', 'Öffnet!', 'Öffnen Sie!'],
               ['nehmen', 'Nimm!', 'Nehmt!', 'Nehmen Sie!'], ['lesen', 'Lies!', 'Lest!', 'Lesen Sie!'], ['geben', 'Gib!', 'Gebt!', 'Geben Sie!'], ['essen', 'Iss!', 'Esst!', 'Essen Sie!'],
               ['fahren', 'Fahr(e)!', 'Fahrt!', 'Fahren Sie!'], ['schlafen', 'Schlaf(e)!', 'Schlaft!', 'Schlafen Sie!'], ['aufstehen', 'Steh auf!', 'Steht auf!', 'Stehen Sie auf!']] },
    { titel: 'sein, haben, werden', ar: 'أفعال لها صيغ خاصة',
      kopf: ['Infinitiv', 'du', 'ihr', 'Sie', 'wir'],
      zeilen: [['sein', '**Sei**!', '**Seid**!', '**Seien** Sie!', '**Seien** wir!'], ['haben', 'Hab(e)!', 'Habt!', 'Haben Sie!', 'Haben wir!'], ['werden', 'Werd(e)!', 'Werdet!', 'Werden Sie!', 'Werden wir!'], ['wissen', 'Wisse!', 'Wisst!', 'Wissen Sie!', '–']],
      hinweis: 'صيغة wissen في الأمر نادرة جدًا.' },
    { titel: 'Regeln für die du-Form', ar: 'قواعد صيغة du',
      kopf: ['Regel', 'Beispiel', 'Niveau'],
      zeilen: [['Präsens ohne du und ohne -st', 'du kommst → Komm!', 'A1'], ['-e möglich (formeller)', 'Mach! / Mache!', 'A1'], ['-e nötig bei -t, -d, -chn, -ffn, -ig, -m, -n', 'Arbeite! Rede! Rechne! Öffne! Entschuldige! Atme!', 'A1–A2'],
               ['e → i / ie bleibt, ohne -e', 'Gib! Hilf! Sprich! Sieh!', 'A1'], ['a → ä, au → äu: kein Umlaut', 'Fahr! Lauf! Wasch!', 'A1'], ['Verben auf -eln / -ern', 'Lächle! Ändere!', 'B1']] },
    { titel: 'Imperativ in der Praxis', ar: 'أين نستخدم صيغة الأمر؟',
      kopf: ['Situation', 'Beispiel', 'Form'],
      zeilen: [['Bitte', 'Hilf mir bitte!', 'du'], ['Aufforderung', 'Seid bitte ruhig!', 'ihr'], ['Anweisung im Kurs', 'Hören Sie und ergänzen Sie!', 'Sie'], ['Ratschlag', 'Trink viel Wasser!', 'du'], ['Wegbeschreibung', 'Gehen Sie geradeaus und dann links!', 'Sie'], ['Einladung', 'Kommt doch am Samstag zu uns!', 'ihr'], ['Rezept, Schild', 'Bitte nicht stören!', 'Infinitiv'], ['Vorschlag', 'Fangen wir an!', 'wir']] }
  ],

  // [Verb, Arabisch, du · ihr · Sie, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['kommen', 'يأتي', 'Komm! · Kommt! · Kommen Sie!', '**Komm** schnell!', 'تعالَ بسرعة!'],
      ['gehen', 'يذهب', 'Geh! · Geht! · Gehen Sie!', '**Gehen Sie** geradeaus!', 'امشِ إلى الأمام مباشرة!'],
      ['machen', 'يفعل', 'Mach! · Macht! · Machen Sie!', '**Macht** eure Hausaufgaben!', 'اعملوا واجباتكم!'],
      ['hören', 'يسمع', 'Hör! · Hört! · Hören Sie!', '**Hören Sie** den Dialog!', 'استمع إلى الحوار!'],
      ['schreiben', 'يكتب', 'Schreib! · Schreibt! · Schreiben Sie!', '**Schreib** mir eine Nachricht!', 'اكتب لي رسالة!'],
      ['warten', 'ينتظر', 'Warte! · Wartet! · Warten Sie!', '**Warte** auf mich!', 'انتظرني!'],
      ['nehmen', 'يأخذ', 'Nimm! · Nehmt! · Nehmen Sie!', '**Nehmen Sie** Platz!', 'تفضّل بالجلوس!'],
      ['lesen', 'يقرأ', 'Lies! · Lest! · Lesen Sie!', '**Lest** den Text auf Seite 12!', 'اقرؤوا النص في صفحة 12!'],
      ['sprechen', 'يتحدّث', 'Sprich! · Sprecht! · Sprechen Sie!', '**Sprich** bitte lauter!', 'تكلّم بصوت أعلى من فضلك!'],
      ['geben', 'يعطي', 'Gib! · Gebt! · Geben Sie!', '**Gib** mir bitte das Salz!', 'أعطني الملح من فضلك!'],
      ['helfen', 'يساعد', 'Hilf! · Helft! · Helfen Sie!', '**Helfen Sie** mir bitte!', 'ساعدني من فضلك!'],
      ['essen', 'يأكل', 'Iss! · Esst! · Essen Sie!', '**Esst** mehr Gemüse!', 'كلوا خضروات أكثر!'],
      ['fahren', 'يقود / يسافر', 'Fahr! · Fahrt! · Fahren Sie!', '**Fahr** nicht so schnell!', 'لا تقُد بهذه السرعة!'],
      ['sein', 'يكون', 'Sei! · Seid! · Seien Sie!', '**Sei** nicht traurig!', 'لا تحزن!'],
      ['aufstehen', 'ينهض', 'Steh auf! · Steht auf! · Stehen Sie auf!', '**Steht** bitte **auf**!', 'انهضوا من فضلكم!'],
      ['anrufen', 'يتصل', 'Ruf an! · Ruft an! · Rufen Sie an!', '**Ruf** mich später **an**!', 'اتصل بي لاحقًا!'],
      ['zumachen', 'يغلق', 'Mach zu! · Macht zu! · Machen Sie zu!', '**Mach** die Tür **zu**!', 'أغلق الباب!'],
      ['entschuldigen', 'يعتذر / يسامح', 'Entschuldige! · Entschuldigt! · Entschuldigen Sie!', '**Entschuldigen Sie**, wo ist die Post?', 'عفوًا، أين البريد؟']
    ],
    a2: [
      ['vergessen', 'ينسى', 'Vergiss! · Vergesst! · Vergessen Sie!', '**Vergiss** deinen Schlüssel nicht!', 'لا تنسَ مفتاحك!'],
      ['sehen', 'يرى / ينظر', 'Sieh! · Seht! · Sehen Sie!', '**Sieh** mal, da ist Omar!', 'انظر، هذا عمر!'],
      ['haben', 'يملك', 'Hab! · Habt! · Haben Sie!', '**Habt** Geduld!', 'اصبروا!'],
      ['mitbringen', 'يُحضر معه', 'Bring mit! · Bringt mit! · Bringen Sie mit!', '**Bringen Sie** Ihren Ausweis **mit**!', 'أحضر بطاقتك الشخصية معك!'],
      ['ausfüllen', 'يملأ', 'Füll aus! · Füllt aus! · Füllen Sie aus!', '**Füllen Sie** das Formular **aus**!', 'املأ الاستمارة!'],
      ['anziehen', 'يلبس', 'Zieh an! · Zieht an! · Ziehen Sie an!', '**Zieh** dich warm **an**!', 'البس ملابس دافئة!'],
      ['aufpassen', 'ينتبه', 'Pass auf! · Passt auf! · Passen Sie auf!', '**Pass** gut **auf**!', 'انتبه جيدًا!'],
      ['vorbeikommen', 'يمرّ / يزور', 'Komm vorbei! · Kommt vorbei! · Kommen Sie vorbei!', '**Kommt** doch mal **vorbei**!', 'تعالوا زورونا!'],
      ['sich beeilen', 'يستعجل', 'Beeil dich! · Beeilt euch! · Beeilen Sie sich!', '**Beeil dich**, der Bus kommt!', 'أسرع، الباص قادم!'],
      ['sich setzen', 'يجلس', 'Setz dich! · Setzt euch! · Setzen Sie sich!', '**Setzen Sie sich** bitte!', 'اجلس من فضلك!'],
      ['öffnen', 'يفتح', 'Öffne! · Öffnet! · Öffnen Sie!', '**Öffnen Sie** bitte den Mund!', 'افتح فمك من فضلك!'],
      ['arbeiten', 'يعمل', 'Arbeite! · Arbeitet! · Arbeiten Sie!', '**Arbeite** nicht so viel!', 'لا تعمل كثيرًا!']
    ],
    b1: [
      ['sich keine Sorgen machen', 'لا يقلق', 'Mach dir keine Sorgen! · Macht euch … · Machen Sie sich …', '**Mach dir** keine Sorgen, alles wird gut!', 'لا تقلق، كل شيء سيكون بخير!'],
      ['sich melden', 'يتواصل', 'Melde dich! · Meldet euch! · Melden Sie sich!', '**Melden Sie sich** bitte bis Freitag!', 'تواصل معنا من فضلك حتى يوم الجمعة!'],
      ['sich wenden an', 'يتوجّه إلى', 'Wende dich! · Wendet euch! · Wenden Sie sich!', '**Wenden Sie sich** bitte an die Information!', 'توجّه من فضلك إلى مكتب الاستعلامات!'],
      ['berücksichtigen', 'يراعي', 'Berücksichtige! · Berücksichtigt! · Berücksichtigen Sie!', '**Berücksichtigen Sie** bitte die Frist!', 'راعِ الموعد النهائي من فضلك!'],
      ['lächeln', 'يبتسم', 'Lächle! · Lächelt! · Lächeln Sie!', '**Lächle** doch mal!', 'ابتسم!'],
      ['ändern', 'يغيّر', 'Ändere! · Ändert! · Ändern Sie!', '**Ändere** bitte dein Passwort!', 'غيّر كلمة المرور من فضلك!'],
      ['sich trauen', 'يجرؤ', 'Trau dich! · Traut euch! · Trauen Sie sich!', '**Trau dich**, sprich Deutsch!', 'تشجّع وتكلّم الألمانية!'],
      ['Bescheid sagen', 'يُخبر', 'Sag Bescheid! · Sagt Bescheid! · Sagen Sie Bescheid!', '**Sag** mir bitte **Bescheid**, wenn du ankommst!', 'أخبرني من فضلك عندما تصل!'],
      ['empfehlen', 'ينصح بـ', 'Empfiehl! · Empfehlt! · Empfehlen Sie!', '**Empfehlen Sie** uns ein gutes Restaurant!', 'انصحنا بمطعم جيد!'],
      ['wiederholen', 'يكرّر', 'Wiederhol(e)! · Wiederholt! · Wiederholen Sie!', '**Wiederholen Sie** bitte Ihren Namen!', 'كرّر اسمك من فضلك!']
    ]
  },

  // [Mittel, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['bitte', 'من فضلك', '**Bitte** setzen Sie sich! / Setzen Sie sich **bitte**!', 'اجلس من فضلك!', '', 'في البداية أو بعد الفعل أو في الآخر.'],
    ['mal', 'لحظة / فقط (تخفيف)', 'Komm **mal** her!', 'تعالَ هنا لحظة!', '', 'يجعل الطلب سهلًا وغير رسمي.'],
    ['doch', 'هيا (تشجيع)', 'Bleib **doch** noch ein bisschen!', 'ابقَ قليلًا بعد!', '', 'للتشجيع والدعوة.'],
    ['doch mal', 'هيا (دعوة ودّية)', 'Ruf **doch mal** an!', 'اتصل بنا!', '', ''],
    ['bitte mal', 'من فضلك (طلب سريع)', 'Gib mir **bitte mal** den Zucker!', 'أعطني السكر من فضلك!', '', ''],
    ['endlich', 'أخيرًا (نفاد الصبر)', 'Hör **endlich** auf!', 'توقّف أخيرًا!', '', 'غير مهذّب. انتبه!'],
    ['Können Sie …?', 'سؤال بدل الأمر', '**Können Sie** bitte das Fenster schließen?', 'هل يمكنك أن تغلق النافذة من فضلك؟', '', 'أكثر تهذيبًا من الأمر. (A1)'],
    ['Könnten Sie …? / Würden Sie …?', 'مهذّب جدًا', '**Würden Sie** mir bitte helfen?', 'هل تتفضّل بمساعدتي؟', '', 'Konjunktiv II. (A2–B1)'],
    ['Ich hätte gern … / Ich möchte …', 'طلب في المحل', '**Ich hätte gern** ein Kilo Äpfel.', 'أودّ كيلو تفاح.', '', 'لا نستخدم الأمر مع البائع.'],
    ['Sie-Form statt du-Form', 'مع الغرباء', 'Warten Sie bitte hier! (nicht: Warte hier!)', 'انتظر هنا من فضلك!', '', 'مع الموظفين والأطباء والغرباء دائمًا Sie.']
  ],
  praepHinweis: 'الأمر المباشر بدون bitte قد يبدو قاسيًا في الألمانية. في المكاتب والمحلات استخدم دائمًا bitte أو سؤالًا مثل «Können Sie …?».',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'du, ihr oder Sie?', ar: 'اختر صيغة الأمر الصحيحة', niveau: 'A1', items: [
      { s: 'Omar, ___ bitte das Fenster! (öffnen)', o: ['öffne', 'öffnest', 'öffnen Sie'], a: 0, w: 'du ← Öffne!' },
      { s: 'Kinder, ___ leise! (sein)', o: ['seid', 'sei', 'sind'], a: 0, w: 'ihr ← Seid!' },
      { s: 'Herr Kaya, ___ bitte Platz! (nehmen)', o: ['nehmen Sie', 'nimm', 'nehmt'], a: 0, w: 'Sie ← Nehmen Sie!' },
      { s: 'Lisa, ___ mir bitte! (helfen)', o: ['hilf', 'helf', 'hilfst'], a: 0, w: 'du ← Hilf! (e → i)' },
      { s: 'Frau Ali, ___ bitte hier! (unterschreiben)', o: ['unterschreiben Sie', 'unterschreib', 'unterschreibt'], a: 0, w: 'Sie ← Unterschreiben Sie!' },
      { s: 'Leute, ___ mal zu! (zuhören)', o: ['hört', 'hör', 'hören'], a: 0, w: 'ihr ← Hört zu!' },
      { s: 'Papa, ___ nicht so schnell! (fahren)', o: ['fahr', 'fähr', 'fährst'], a: 0, w: 'du ← Fahr! (بدون ä)' },
      { s: 'Ahmed, ___ das Buch! (lesen)', o: ['lies', 'les', 'liest'], a: 0, w: 'du ← Lies!' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'du-Form', ar: 'اكتب صيغة الأمر مع du', niveau: 'A1', items: [
      { s: '___ mir bitte das Wasser! (geben)', a: ['Gib'], w: 'du gibst ← Gib!' },
      { s: '___ einen Moment! (warten)', a: ['Warte'], w: 'جذع ينتهي بـ t ← Warte!' },
      { s: '___ nicht so laut! (sprechen)', a: ['Sprich'], w: 'du sprichst ← Sprich!' },
      { s: '___ gut! (schlafen)', a: ['Schlaf', 'Schlafe'], w: 'بدون ä ← Schlaf!' },
      { s: '___ deinen Teller leer! (essen)', a: ['Iss'], w: 'du isst ← Iss!' },
      { s: '___ nicht traurig! (sein)', a: ['Sei'], w: 'sein ← Sei!' },
      { s: '___ mal, da ist ein Vogel! (sehen)', a: ['Sieh'], w: 'du siehst ← Sieh!' },
      { s: '___ bitte! Ich habe das nicht so gemeint. (entschuldigen)', a: ['Entschuldige'], w: 'جذع ينتهي بـ ig ← Entschuldige!' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'Welche Form ist das?', ar: 'صنّف صيغ الأمر حسب الضمير', niveau: 'A1',
      gruppen: ['du', 'ihr', 'Sie'], items: [
      { s: '*Komm*!', a: 0, w: 'du.' },
      { s: '*Kommt*!', a: 1, w: 'ihr.' },
      { s: '*Kommen Sie*!', a: 2, w: 'Sie.' },
      { s: '*Nimm*!', a: 0, w: 'du.' },
      { s: '*Nehmt*!', a: 1, w: 'ihr.' },
      { s: '*Seien Sie*!', a: 2, w: 'Sie.' },
      { s: '*Seid*!', a: 1, w: 'ihr.' },
      { s: '*Sei*!', a: 0, w: 'du.' },
      { s: '*Lest*!', a: 1, w: 'ihr.' },
      { s: '*Warten Sie*!', a: 2, w: 'Sie.' },
      { s: '*Warte*!', a: 0, w: 'du.' },
      { s: '*Wartet*!', a: 1, w: 'ihr.' }
    ] },
    { id: 'u4', typ: 'luecke', titel: 'Sie-Form', ar: 'اكتب صيغة الأمر مع Sie', niveau: 'A1', items: [
      { s: '___ bitte langsam! (sprechen)', a: ['Sprechen Sie'], w: 'الفعل + Sie.' },
      { s: '___ bitte morgen wieder! (kommen)', a: ['Kommen Sie'], w: 'الفعل + Sie.' },
      { s: '___ bitte pünktlich! (sein)', a: ['Seien Sie'], w: 'sein ← Seien Sie!' },
      { s: '___ die Tabletten dreimal täglich! (nehmen)', a: ['Nehmen Sie'], w: 'بدون تغيير حرف العلّة.' },
      { s: '___ bitte Ihren Namen! (buchstabieren)', a: ['Buchstabieren Sie'], w: 'الفعل + Sie.' },
      { s: '___ keine Angst! (haben)', a: ['Haben Sie'], w: 'الفعل + Sie.' },
      { s: '___ an der nächsten Ampel links ab! (abbiegen)', a: ['Biegen Sie'], w: 'منفصل: Biegen Sie … ab!' },
      { s: '___ mir bitte Ihre Telefonnummer! (geben)', a: ['Geben Sie'], w: 'الفعل + Sie.' }
    ] },
    { id: 'u5', typ: 'satzbau', titel: 'Sätze bauen', ar: 'رتّب الكلمات لتكوّن جملة صحيحة', niveau: 'A1–A2', items: [
      { w: ['Steh', 'bitte', 'auf'], p: '!', alt: [['Bitte', 'steh', 'auf']], ar: 'انهض من فضلك!', g: 'السابقة في الآخر.' },
      { w: ['Rufen', 'Sie', 'mich', 'morgen', 'an'], p: '!', alt: [], ar: 'اتصل بي غدًا!', g: 'الفعل + Sie … an.' },
      { w: ['Macht', 'bitte', 'das', 'Licht', 'aus'], p: '!', alt: [['Macht', 'das', 'Licht', 'bitte', 'aus']], ar: 'أطفئوا النور من فضلكم!', g: 'ihr: Macht … aus!' },
      { w: ['Vergiss', 'deinen', 'Ausweis', 'nicht'], p: '!', alt: [], ar: 'لا تنسَ بطاقتك الشخصية!', g: 'nicht في الآخر.' },
      { w: ['Komm', 'doch', 'mal', 'vorbei'], p: '!', alt: [], ar: 'تعالَ زرنا!', g: 'doch mal للدعوة.' },
      { w: ['Setzen', 'Sie', 'sich', 'bitte'], p: '!', alt: [['Bitte', 'setzen', 'Sie', 'sich']], ar: 'اجلس من فضلك!', g: 'sich بعد Sie.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A1–A2', items: [
      { s: 'Fähr bitte langsam, die Straße ist glatt.', f: 0, k: 'Fahr', w: 'بدون ä في الأمر.' },
      { s: 'Nehm den Regenschirm mit, es regnet.', f: 0, k: 'Nimm', w: 'nehmen ← Nimm!' },
      { s: 'Seien bitte ruhig, Kinder, das Baby schläft.', f: 0, k: 'Seid', w: 'ihr ← Seid!' },
      { s: 'Kommen bitte herein, Frau Müller!', f: 0, k: 'Kommen Sie', w: 'Sie ← Kommen Sie!' },
      { s: 'Liest den Text und beantworte die Fragen!', f: 0, k: 'Lies', w: 'du ← Lies!' },
      { s: 'Isst nicht so viel Schokolade, Lina!', f: 0, k: 'Iss', w: 'du ← Iss!' },
      { s: 'Arbeit nicht so lange, du bist müde!', f: 0, k: 'Arbeite', w: 'جذع ينتهي بـ t ← Arbeite!' },
      { s: 'Gebt du mir bitte den Schlüssel?', f: 0, k: 'Gibst', w: 'سؤال مع du ← Gibst du …?' }
    ] },
    { id: 'u7', typ: 'mc', titel: 'Höflich oder unhöflich?', ar: 'اختر الأكثر تهذيبًا', niveau: 'A2', items: [
      { s: 'Beim Arzt: Sie möchten, dass die Ärztin langsamer spricht.', o: ['Könnten Sie bitte langsamer sprechen?', 'Sprich langsamer!', 'Sprechen Sie endlich langsamer!'], a: 0, w: 'مع الطبيبة: سؤال مهذّب.' },
      { s: 'Beim Bäcker:', o: ['Ich hätte gern zwei Brötchen.', 'Gib mir zwei Brötchen!', 'Geben Sie endlich zwei Brötchen!'], a: 0, w: 'في المحل: Ich hätte gern …' },
      { s: 'Ein Freund soll Sie besuchen.', o: ['Komm doch mal vorbei!', 'Kommen Sie endlich!', 'Komm endlich!'], a: 0, w: 'doch mal = دعوة ودّية.' },
      { s: 'Im Bus: Sie möchten vorbei.', o: ['Entschuldigung, darf ich mal vorbei?', 'Geh weg!', 'Weg da!'], a: 0, w: 'Entschuldigung + darf ich …?' },
      { s: 'Im Amt: Sie brauchen ein Formular.', o: ['Können Sie mir bitte ein Formular geben?', 'Gib mir ein Formular!', 'Formular, bitte!'], a: 0, w: 'سؤال مهذّب مع Sie.' },
      { s: 'Ihr Kind soll die Schuhe anziehen.', o: ['Zieh bitte deine Schuhe an!', 'Ziehen Sie Ihre Schuhe an!', 'Würden Sie die Schuhe anziehen?'], a: 0, w: 'مع الطفل: du + bitte.' },
      { s: 'Im Kurs: Die Lehrerin bittet alle Teilnehmer.', o: ['Öffnen Sie bitte das Buch auf Seite 20!', 'Öffne das Buch!', 'Buch auf!'], a: 0, w: 'للمجموعة رسميًا: Sie.' },
      { s: 'Am Telefon: Sie verstehen den Namen nicht.', o: ['Können Sie das bitte buchstabieren?', 'Buchstabier!', 'Sag das noch mal!'], a: 0, w: 'سؤال مهذّب.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Gemischt', ar: 'تمرين شامل', niveau: 'A2–B1', items: [
      { s: 'Es ist schon spät. ___ wir nach Hause!', o: ['Gehen', 'Geht', 'Geh'], a: 0, w: 'صيغة wir: Gehen wir!' },
      { s: 'Schild im Zug: „Bitte nicht ___!“', o: ['rauchen', 'raucht', 'rauch'], a: 0, w: 'لافتة ← المصدر.' },
      { s: 'Rezept: „Die Kartoffeln 20 Minuten ___.“', o: ['kochen', 'koch', 'kocht'], a: 0, w: 'وصفة ← المصدر.' },
      { s: '___ dich, der Zug fährt gleich ab!', o: ['Beeil', 'Beeilt', 'Beeilen'], a: 0, w: 'du ← Beeil dich!' },
      { s: 'Kinder, ___ euch bitte!', o: ['setzt', 'setz', 'setzen'], a: 0, w: 'ihr ← Setzt euch!' },
      { s: '___ Sie sich bitte an die Information!', o: ['Wenden', 'Wendet', 'Wende'], a: 0, w: 'Sie ← Wenden Sie sich!' },
      { s: '___ doch mal! Du siehst so ernst aus.', o: ['Lächle', 'Lächel', 'Lächelst'], a: 0, w: '-eln ← Lächle!' },
      { s: '___ dir keine Sorgen!', o: ['Mach', 'Machst', 'Macht dir'], a: 0, w: 'du ← Mach dir keine Sorgen!' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Im Deutschkurs', ar: 'في دورة الألمانية', niveau: 'A1', stimme: 'w',
      saetze: [
        'Guten Morgen! **Öffnen Sie** bitte Ihre Bücher auf Seite 30.',
        '**Lesen Sie** zuerst den Text und **unterstreichen Sie** die Verben.',
        'Karim, **lies** bitte den ersten Satz laut!',
        'Danke! Jetzt **arbeiten Sie** zu zweit.',
        '**Fragt** euch gegenseitig und **schreibt** die Antworten ins Heft.',
        'Mona und Ali, **sprecht** bitte ein bisschen leiser!',
        'So, die Zeit ist um. **Hören Sie** jetzt den Dialog.',
        'Und **vergessen Sie** die Hausaufgaben für morgen nicht!'
      ],
      fragen: [
        { s: 'Auf welcher Seite sollen die Teilnehmer das Buch öffnen?', o: ['Seite 30', 'Seite 13', 'Seite 3'], a: 0, w: 'Öffnen Sie bitte Ihre Bücher auf Seite 30.' },
        { s: 'Was soll Karim machen?', o: ['den ersten Satz laut lesen', 'die Verben unterstreichen', 'leiser sprechen'], a: 0, w: 'Karim, lies bitte den ersten Satz laut!' },
        { s: 'Wie sollen die Teilnehmer arbeiten?', o: ['zu zweit', 'allein', 'in Gruppen zu viert'], a: 0, w: 'Jetzt arbeiten Sie zu zweit.' },
        { s: 'Wer soll leiser sprechen?', o: ['Mona und Ali', 'Karim', 'alle'], a: 0, w: 'Mona und Ali, sprecht bitte ein bisschen leiser!' }
      ] },
    { id: 'h2', titel: 'Tipps für die Prüfung', ar: 'نصائح للامتحان', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        'Morgen ist die Prüfung? Dann **hör** gut zu, ich habe ein paar Tipps für dich.',
        '**Geh** heute früh ins Bett und **schlaf** mindestens acht Stunden.',
        '**Iss** morgen ein gutes Frühstück und **trink** genug Wasser.',
        '**Nimm** deinen Ausweis und zwei Kugelschreiber **mit**.',
        '**Sei** pünktlich, am besten eine halbe Stunde vor Beginn.',
        'In der Prüfung: **Lies** jede Aufgabe genau, bevor du antwortest.',
        '**Mach dir** keine Sorgen, wenn du ein Wort nicht verstehst.',
        'Und **ruf** mich nach der Prüfung sofort **an**!'
      ],
      fragen: [
        { s: 'Wie viele Stunden soll er schlafen?', o: ['mindestens acht', 'sechs', 'zehn'], a: 0, w: 'schlaf mindestens acht Stunden.' },
        { s: 'Was soll er mitnehmen?', o: ['den Ausweis und zwei Kugelschreiber', 'ein Wörterbuch', 'sein Handy'], a: 0, w: 'Nimm deinen Ausweis und zwei Kugelschreiber mit.' },
        { s: 'Wann soll er da sein?', o: ['eine halbe Stunde vor Beginn', 'genau zum Beginn', 'eine Stunde vorher'], a: 0, w: 'am besten eine halbe Stunde vor Beginn.' },
        { s: 'Was soll er nach der Prüfung machen?', o: ['sofort anrufen', 'nach Hause gehen', 'feiern'], a: 0, w: 'ruf mich nach der Prüfung sofort an!' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ali, ___ bitte die Tür zu!', o: ['mach', 'machst', 'machen Sie'], a: 0, w: 'du ← Mach!' },
    { typ: 'mc', s: 'Kinder, ___ eure Jacken an!', o: ['zieht', 'zieh', 'ziehen'], a: 0, w: 'ihr ← Zieht!' },
    { typ: 'mc', s: 'Frau Becker, ___ bitte hier!', o: ['warten Sie', 'warte', 'wartet'], a: 0, w: 'Sie ← Warten Sie!' },
    { typ: 'mc', s: '___ mir bitte das Buch! (du, geben)', o: ['Gib', 'Geb', 'Gibst'], a: 0, w: 'Gib!' },
    { typ: 'mc', s: '___ vorsichtig! (du, fahren)', o: ['Fahr', 'Fähr', 'Fährst'], a: 0, w: 'بدون ä.' },
    { typ: 'mc', s: '___ ruhig, Kinder! (sein)', o: ['Seid', 'Sei', 'Sind'], a: 0, w: 'ihr ← Seid!' },
    { typ: 'mc', s: '___ Sie bitte geduldig! (sein)', o: ['Seien', 'Sind', 'Seid'], a: 0, w: 'Sie ← Seien Sie!' },
    { typ: 'mc', s: 'Welche Form ist richtig?', o: ['Steh auf!', 'Aufsteh!', 'Auf steh!'], a: 0, w: 'السابقة في الآخر.' },
    { typ: 'mc', s: '___ einen Moment! (du, warten)', o: ['Warte', 'Wart', 'Wartest'], a: 0, w: 'جذع ينتهي بـ t ← Warte!' },
    { typ: 'mc', s: 'Was ist am höflichsten?', o: ['Könnten Sie mir bitte helfen?', 'Helfen Sie mir!', 'Hilf mir!'], a: 0, w: 'Konjunktiv II + bitte.' },
    { typ: 'mc', s: 'Es ist spät. ___ wir!', o: ['Gehen', 'Geht', 'Geh'], a: 0, w: 'صيغة wir.' },
    { typ: 'mc', s: 'Schild: „Bitte nicht ___!“', o: ['stören', 'stört', 'stör'], a: 0, w: 'لافتة ← المصدر.' },
    { typ: 'luecke', s: '___ den Satz! (du, lesen)', a: ['Lies'], w: 'Lies!' },
    { typ: 'luecke', s: '___ nicht so viel Süßes! (du, essen)', a: ['Iss'], w: 'Iss!' },
    { typ: 'luecke', s: '___ bitte lauter! (ihr, sprechen)', a: ['Sprecht'], w: 'ihr ← Sprecht!' },
    { typ: 'luecke', s: '___ Sie bitte Platz! (nehmen)', a: ['Nehmen'], w: 'Nehmen Sie!' },
    { typ: 'luecke', s: '___ mir bitte! (du, helfen)', a: ['Hilf'], w: 'Hilf!' },
    { typ: 'luecke', s: '___ keine Angst! (du, haben)', a: ['Hab', 'Habe'], w: 'Hab!' },
    { typ: 'luecke', s: '___ deinen Schlüssel nicht! (du, vergessen)', a: ['Vergiss'], w: 'Vergiss!' },
    { typ: 'luecke', s: '___ mich morgen an! (du, rufen)', a: ['Ruf', 'Rufe'], w: 'Ruf … an!' }
  ]
};
