/* Grammatiktrainer – Modul Konjugation im Präsens (A1–B1, Einheit 2)
   regelmäßige Verben, Stamm auf -t/-d/-chn/-gn, auf -s/-ß/-z, Verben auf -eln/-ern, Gebrauch des Präsens */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['konjugation-praesens'] = {
  id: 'konjugation-praesens', titel: 'Konjugation im Präsens', ar: 'تصريف الفعل في المضارع', niveau: 'A1–B1',
  intro: 'الفعل في الألمانية يتغيّر حسب الضمير: ich wohne، du wohnst، er wohnt. نأخذ جذع الفعل ونضيف إليه نهاية لكل ضمير. ستتعلّم هنا النهايات كلها، والحالات الخاصة في النطق والكتابة، ومتى نستخدم المضارع، وهو يُستخدم في الألمانية أيضًا للمستقبل.',
  tabPraep: ['⏱️', 'الاستخدام'],
  verbenTitel: 'Regelmäßige Verben im Präsens',
  verbenAr: 'أفعال منتظمة مهمة',
  verbenText: 'كل فعل مع معناه وصيغة الـ Perfekt ومثال في المضارع.',
  praepTitel: 'Wann benutzen wir das Präsens?',
  praepAr: 'متى نستخدم المضارع؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. الأفعال المصرّفة بخط عريض. ثم أجب عن الأسئلة. يمكنك إخفاء النص لتتدرّب على الفهم بالسمع فقط.',

  erklaerung: [
    { titel: 'Stamm + Endung', ar: 'الجذع + النهاية', svg: 'konj-endungen',
      text: 'المصدر في الألمانية ينتهي غالبًا بـ en، مثل wohnen. نحذف en فيبقى الجذع wohn، ثم نضيف النهاية المناسبة لكل ضمير كما في الرسم. هذه النهايات واحدة لكل الأفعال المنتظمة.',
      bsp: [['Ich **wohne** in Hannover.', 'أسكن في هانوفر.'],
            ['**Wohnst** du auch hier?', 'هل تسكن هنا أيضًا؟'],
            ['Wir **wohnen** seit zwei Jahren in Deutschland.', 'نسكن في ألمانيا منذ سنتين.']] },
    { titel: 'Gleiche Formen', ar: 'صيغ متشابهة', svg: '',
      text: 'لاحظ: الضمائر er، sie، es لها الصيغة نفسها. وكذلك wir، sie، Sie، وصيغتها مثل المصدر. وصيغة ihr مثل صيغة er.',
      bsp: [['er **lernt**, sie **lernt**, es **lernt**', 'هو يتعلّم، هي تتعلّم'],
            ['wir **lernen**, sie **lernen**, Sie **lernen**', 'نتعلّم، يتعلّمون، حضرتك تتعلّم'],
            ['er **lernt** – ihr **lernt**', 'نفس الصيغة']] },
    { titel: 'Stamm auf -t, -d: e einfügen', ar: 'جذع ينتهي بـ t أو d', svg: '',
      text: 'إذا انتهى الجذع بحرف t أو d نضيف e قبل النهايات st و t، حتى نستطيع نطقها. وكذلك بعد بعض المجموعات مثل chn، ffn، gn.',
      bsp: [['arbeiten: du **arbeitest**, er **arbeitet**, ihr **arbeitet**', 'يعمل'],
            ['finden: du **findest**, er **findet**', 'يجد'],
            ['rechnen: er **rechnet**; öffnen: sie **öffnet**', 'يحسب؛ يفتح']] },
    { titel: 'Stamm auf -s, -ß, -z: nur t bei du', ar: 'جذع ينتهي بـ s أو ß أو z', svg: '',
      text: 'إذا انتهى الجذع بحرف s أو ß أو z أو x فإن du تأخذ t فقط، وليس st. لذلك تكون صيغة du مثل صيغة er.',
      bsp: [['heißen: du **heißt**, er **heißt**', 'يُسمّى'],
            ['tanzen: du **tanzt**; reisen: du **reist**', 'يرقص؛ يسافر'],
            ['Wie **heißt** du? – Ich **heiße** Mariam.', 'ما اسمك؟ – اسمي مريم.']] },
    { titel: 'Verben auf -eln und -ern', ar: 'أفعال تنتهي بـ eln و ern (A2)', svg: '',
      text: 'بعض الأفعال تنتهي بـ n فقط، مثل wandern و sammeln. في صيغ wir، sie، Sie تأخذ n فقط. ومع ich يسقط e في أفعال eln غالبًا، ويجوز حذفه في أفعال ern.',
      bsp: [['sammeln: ich **sammle**, wir **sammeln**', 'يجمع'],
            ['wandern: ich **wandere**, wir **wandern**', 'يتنزّه سيرًا'],
            ['ändern: ich **ändere**, du **änderst**, er **ändert**', 'يغيّر']] },
    { titel: 'Das Verb steht auf Position 2', ar: 'الفعل في المكان الثاني', svg: '',
      text: 'في الجملة الخبرية يأتي الفعل المصرَّف دائمًا في المكان الثاني، حتى لو بدأت الجملة بالزمن أو بالمكان. وفي سؤال نعم أو لا يأتي في البداية.',
      bsp: [['Ich **spiele** heute Fußball.', 'ألعب كرة القدم اليوم.'],
            ['Heute **spiele** ich Fußball.', 'اليوم ألعب كرة القدم.'],
            ['**Spielst** du heute Fußball?', 'هل تلعب كرة القدم اليوم؟']] },
    { titel: 'Präsens für jetzt, immer und morgen', ar: 'المضارع للحاضر والعادة والمستقبل', svg: '',
      text: 'نستخدم المضارع لما يحدث الآن، ولما يحدث دائمًا أو بانتظام. ونستخدمه أيضًا للمستقبل إذا كان في الجملة تعبير زمن مثل morgen.',
      bsp: [['Ich **koche** gerade.', 'أطبخ الآن.'],
            ['Ich **trinke** jeden Morgen Tee.', 'أشرب الشاي كل صباح.'],
            ['Morgen **fliege** ich nach Kairo.', 'غدًا أسافر إلى القاهرة.']] },
    { titel: 'Präsens mit seit', ar: 'المضارع مع seit (A2–B1)', svg: '',
      text: 'إذا بدأ شيء في الماضي وما زال مستمرًّا، نستخدم في الألمانية المضارع مع seit أو schon. وفي العربية نقول أيضًا «أسكن هنا منذ سنتين».',
      bsp: [['Ich **lerne** seit einem Jahr Deutsch.', 'أتعلّم الألمانية منذ سنة.'],
            ['Wir **wohnen** schon lange hier.', 'نسكن هنا منذ وقت طويل.'],
            ['Wie lange **wartest** du schon?', 'منذ متى وأنت تنتظر؟']] }
  ],

  tabellen: [
    { titel: 'Regelmäßige Verben', ar: 'الأفعال المنتظمة',
      kopf: ['Person', 'wohnen', 'lernen', 'machen', 'Endung'],
      zeilen: [['ich', 'wohn**e**', 'lern**e**', 'mach**e**', '-e'], ['du', 'wohn**st**', 'lern**st**', 'mach**st**', '-st'], ['er / sie / es', 'wohn**t**', 'lern**t**', 'mach**t**', '-t'],
               ['wir', 'wohn**en**', 'lern**en**', 'mach**en**', '-en'], ['ihr', 'wohn**t**', 'lern**t**', 'mach**t**', '-t'], ['sie / Sie', 'wohn**en**', 'lern**en**', 'mach**en**', '-en']] },
    { titel: 'Besondere Stämme', ar: 'جذور خاصة',
      kopf: ['Person', 'arbeiten (-t)', 'öffnen (-ffn)', 'heißen (-ß)', 'tanzen (-z)'],
      zeilen: [['ich', 'arbeite', 'öffne', 'heiße', 'tanze'], ['du', 'arbeit**est**', 'öffn**est**', 'heiß**t**', 'tanz**t**'], ['er / sie / es', 'arbeit**et**', 'öffn**et**', 'heißt', 'tanzt'],
               ['wir', 'arbeiten', 'öffnen', 'heißen', 'tanzen'], ['ihr', 'arbeit**et**', 'öffn**et**', 'heißt', 'tanzt'], ['sie / Sie', 'arbeiten', 'öffnen', 'heißen', 'tanzen']],
      hinweis: 'وكذلك: warten، antworten، kosten، baden، finden، rechnen، regnen؛ و reisen، sitzen، putzen، mixen.' },
    { titel: 'Verben auf -eln und -ern', ar: 'أفعال eln و ern',
      kopf: ['Person', 'sammeln', 'lächeln', 'wandern', 'ändern'],
      zeilen: [['ich', 'samm**le**', 'läch**le**', 'wand**(e)re**', 'änd**(e)re**'], ['du', 'sammelst', 'lächelst', 'wanderst', 'änderst'], ['er / sie / es', 'sammelt', 'lächelt', 'wandert', 'ändert'],
               ['wir', 'sammel**n**', 'lächel**n**', 'wander**n**', 'änder**n**'], ['ihr', 'sammelt', 'lächelt', 'wandert', 'ändert'], ['sie / Sie', 'sammel**n**', 'lächel**n**', 'wander**n**', 'änder**n**']],
      hinweis: 'وكذلك: klingeln، bügeln، wechseln، feiern، erinnern، verbessern، liefern، zittern.' },
    { titel: 'Unregelmäßige Verben: Überblick', ar: 'أفعال غير منتظمة (الدروس التالية)',
      kopf: ['Gruppe', 'Beispiel', 'Einheit'],
      zeilen: [['sein, haben, werden, wissen', 'du bist, er hat, er wird, ich weiß', '3'], ['Vokalwechsel e → i / ie', 'du sprichst, er liest', '4'],
               ['Vokalwechsel a → ä, au → äu', 'du fährst, er läuft', '4'], ['Modalverben', 'ich kann, er muss', '5'], ['trennbare Verben', 'ich stehe … auf', '7']] }
  ],

  // [Infinitiv, Arabisch, Perfekt, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['wohnen', 'يسكن', 'hat gewohnt', 'Wo **wohnst** du?', 'أين تسكن؟'],
      ['lernen', 'يتعلّم', 'hat gelernt', 'Wir **lernen** Deutsch.', 'نتعلّم الألمانية.'],
      ['machen', 'يفعل', 'hat gemacht', 'Was **macht** ihr heute?', 'ماذا تفعلون اليوم؟'],
      ['kommen', 'يأتي', 'ist gekommen', 'Woher **kommen** Sie?', 'من أين حضرتك؟'],
      ['heißen', 'يُسمّى', 'hat geheißen', 'Wie **heißt** du?', 'ما اسمك؟'],
      ['arbeiten', 'يعمل', 'hat gearbeitet', 'Mein Vater **arbeitet** in einer Bank.', 'يعمل أبي في بنك.'],
      ['spielen', 'يلعب', 'hat gespielt', 'Die Kinder **spielen** im Garten.', 'يلعب الأطفال في الحديقة.'],
      ['kochen', 'يطبخ', 'hat gekocht', 'Meine Mutter **kocht** Fattah.', 'أمي تطبخ فتّة.'],
      ['trinken', 'يشرب', 'hat getrunken', '**Trinkst** du Tee oder Kaffee?', 'هل تشرب شايًا أم قهوة؟'],
      ['hören', 'يسمع', 'hat gehört', 'Ich **höre** gern Musik.', 'أحب سماع الموسيقى.'],
      ['kaufen', 'يشتري', 'hat gekauft', 'Er **kauft** Obst auf dem Markt.', 'يشتري فاكهة من السوق.'],
      ['warten', 'ينتظر', 'hat gewartet', '**Wartest** du auf den Bus?', 'هل تنتظر الأتوبيس؟'],
      ['fragen', 'يسأل', 'hat gefragt', 'Die Lehrerin **fragt** und wir **antworten**.', 'المعلّمة تسأل ونحن نجيب.'],
      ['gehen', 'يذهب', 'ist gegangen', 'Wir **gehen** ins Kino.', 'نذهب إلى السينما.']
    ],
    a2: [
      ['reisen', 'يسافر', 'ist gereist', '**Reist** du gern?', 'هل تحب السفر؟'],
      ['tanzen', 'يرقص', 'hat getanzt', 'Sie **tanzt** sehr gut.', 'هي ترقص جيدًا جدًا.'],
      ['öffnen', 'يفتح', 'hat geöffnet', 'Die Apotheke **öffnet** um acht.', 'تفتح الصيدلية الساعة الثامنة.'],
      ['antworten', 'يجيب', 'hat geantwortet', 'Warum **antwortest** du nicht?', 'لماذا لا تجيب؟'],
      ['kosten', 'يكلّف', 'hat gekostet', 'Was **kostet** das Ticket?', 'كم ثمن التذكرة؟'],
      ['wandern', 'يتنزّه سيرًا', 'ist gewandert', 'Am Sonntag **wandern** wir im Harz.', 'يوم الأحد نتنزّه في جبال هارتس.'],
      ['sammeln', 'يجمع', 'hat gesammelt', 'Ich **sammle** Briefmarken.', 'أجمع الطوابع.'],
      ['feiern', 'يحتفل', 'hat gefeiert', 'Wir **feiern** das Zuckerfest.', 'نحتفل بعيد الفطر.'],
      ['putzen', 'ينظّف', 'hat geputzt', 'Du **putzt** die Fenster.', 'أنت تنظّف النوافذ.'],
      ['klingeln', 'يرنّ', 'hat geklingelt', 'Das Telefon **klingelt**.', 'الهاتف يرنّ.'],
      ['regnen', 'تمطر', 'hat geregnet', 'Es **regnet** schon wieder.', 'إنها تمطر مرة أخرى.'],
      ['bezahlen', 'يدفع', 'hat bezahlt', 'Ich **bezahle** mit Karte.', 'أدفع بالبطاقة.']
    ],
    b1: [
      ['ändern', 'يغيّر', 'hat geändert', 'Ich **ändere** meine Meinung nicht.', 'لا أغيّر رأيي.'],
      ['verbessern', 'يحسّن', 'hat verbessert', 'Er **verbessert** jeden Tag sein Deutsch.', 'يحسّن لغته الألمانية كل يوم.'],
      ['sich erinnern', 'يتذكّر', 'hat sich erinnert', '**Erinnerst** du dich an mich?', 'هل تتذكّرني؟'],
      ['wechseln', 'يغيّر / يبدّل', 'hat gewechselt', 'Ich **wechsle** Geld in der Bank.', 'أصرف النقود في البنك.'],
      ['behandeln', 'يعالج / يعامل', 'hat behandelt', 'Der Arzt **behandelt** viele Patienten.', 'يعالج الطبيب مرضى كثيرين.'],
      ['handeln', 'يتصرّف / يتاجر', 'hat gehandelt', 'Auf dem Basar **handeln** die Leute.', 'في البازار يساوم الناس.'],
      ['liefern', 'يوصّل', 'hat geliefert', 'Die Firma **liefert** die Möbel am Montag.', 'توصّل الشركة الأثاث يوم الاثنين.'],
      ['bilden', 'يكوّن', 'hat gebildet', 'Wir **bilden** Gruppen.', 'نكوّن مجموعات.'],
      ['benutzen', 'يستخدم', 'hat benutzt', '**Benutzt** du oft das Wörterbuch?', 'هل تستخدم القاموس كثيرًا؟'],
      ['beantworten', 'يجيب عن', 'hat beantwortet', 'Sie **beantwortet** alle E-Mails.', 'تجيب عن كل الرسائل.'],
      ['übersetzen', 'يترجم', 'hat übersetzt', 'Er **übersetzt** Dokumente.', 'يترجم وثائق.'],
      ['zweifeln', 'يشكّ', 'hat gezweifelt', 'Ich **zweifle** daran.', 'أشكّ في ذلك.']
    ]
  },

  // [Gebrauch, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['jetzt', 'الآن', 'Ich **lese** gerade ein Buch.', 'أقرأ كتابًا الآن.', '', 'gerade = الآن. لا يوجد في الألمانية زمن خاص للمستمر.'],
    ['regelmäßig', 'عادة متكرّرة', 'Wir **frühstücken** jeden Tag um sieben.', 'نتناول الفطور كل يوم الساعة السابعة.', '', 'immer، oft، manchmal، jeden Tag.'],
    ['Fakten', 'حقائق', 'Der Nil **fließt** durch Ägypten.', 'يجري النيل عبر مصر.', '', ''],
    ['Zukunft', 'المستقبل', 'Nächste Woche **besuche** ich meine Oma.', 'الأسبوع القادم أزور جدّتي.', '', 'مع تعبير زمن: morgen، nächste Woche، bald.'],
    ['seit + Präsens', 'شيء بدأ ومستمر', 'Ich **arbeite** seit 2023 hier.', 'أعمل هنا منذ 2023.', '', 'لا نستخدم الـ Perfekt هنا.'],
    ['Pläne, Termine', 'مواعيد مخطّطة', 'Der Zug **fährt** um 9:15 Uhr.', 'يغادر القطار الساعة 9:15.', '', ''],
    ['Bitten und Fragen', 'طلبات وأسئلة', '**Hilfst** du mir bitte?', 'هل تساعدني من فضلك؟', '', ''],
    ['Erzählen (B1)', 'السرد الحيّ', 'Gestern **gehe** ich in den Supermarkt, und plötzlich **sehe** ich …', 'أمس أذهب إلى السوبرماركت وفجأة أرى …', '', 'في الحكايات الشفهية أحيانًا، لجعلها أكثر حيوية.']
  ],
  praepHinweis: 'الألمانية ليس فيها صيغة خاصة لـ «يفعل الآن». نقول ich koche للحاضر وللعادة معًا، ونضيف gerade إذا أردنا «الآن».',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Die richtige Endung', ar: 'اختر الصيغة الصحيحة', niveau: 'A1', items: [
      { s: 'Ich ___ in Berlin.', o: ['wohne', 'wohnst', 'wohnt'], a: 0, w: 'ich ← -e.' },
      { s: 'Du ___ Deutsch.', o: ['lernst', 'lernt', 'lerne'], a: 0, w: 'du ← -st.' },
      { s: 'Er ___ Fußball.', o: ['spielt', 'spielst', 'spielen'], a: 0, w: 'er ← -t.' },
      { s: 'Wir ___ Tee.', o: ['trinken', 'trinkt', 'trinke'], a: 0, w: 'wir ← -en.' },
      { s: 'Ihr ___ zusammen.', o: ['kocht', 'kochen', 'kochst'], a: 0, w: 'ihr ← -t.' },
      { s: 'Die Kinder ___ Musik.', o: ['hören', 'hört', 'hörst'], a: 0, w: 'sie (جمع) ← -en.' },
      { s: 'Frau Saleh, was ___ Sie?', o: ['machen', 'macht', 'machst'], a: 0, w: 'Sie ← -en.' },
      { s: 'Meine Schwester ___ in Assuan.', o: ['wohnt', 'wohnen', 'wohnst'], a: 0, w: 'meine Schwester = sie ← -t.' },
      { s: 'Ahmed und ich ___ Kollegen.', o: ['sind', 'ist', 'seid'], a: 0, w: 'wir ← sind (sein غير منتظم).' },
      { s: 'Was ___ das Brot?', o: ['kostet', 'kostest', 'kosten'], a: 0, w: 'das Brot = es، والجذع ينتهي بـ t ← kostet.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Konjugieren', ar: 'اكتب الفعل مصرّفًا', niveau: 'A1', items: [
      { s: 'Wo ___ du? (wohnen)', a: ['wohnst'], w: 'du ← wohnst.' },
      { s: 'Er ___ bei Siemens. (arbeiten)', a: ['arbeitet'], w: 'جذع ينتهي بـ t ← arbeitet.' },
      { s: 'Wie ___ du? (heißen)', a: ['heißt'], w: 'جذع ينتهي بـ ß ← heißt.' },
      { s: 'Wir ___ gern. (kochen)', a: ['kochen'], w: 'wir ← kochen.' },
      { s: 'Ihr ___ auf den Bus. (warten)', a: ['wartet'], w: 'ihr + جذع ينتهي بـ t ← wartet.' },
      { s: 'Ich ___ jeden Tag Deutsch. (lernen)', a: ['lerne'], w: 'ich ← lerne.' },
      { s: 'Du ___ sehr gut. (tanzen)', a: ['tanzt'], w: 'جذع ينتهي بـ z ← tanzt.' },
      { s: 'Sie ___ das Fenster. (öffnen, Singular)', a: ['öffnet'], w: 'جذع ينتهي بـ ffn ← öffnet.' },
      { s: 'Ich ___ Briefmarken. (sammeln)', a: ['sammle'], w: 'ich + eln ← sammle.' },
      { s: 'Was ___ du? (finden)', a: ['findest'], w: 'جذع ينتهي بـ d ← findest.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'Welche Person?', ar: 'صنّف الصيغة حسب الضمير', niveau: 'A1',
      gruppen: ['ich', 'du', 'wir / sie / Sie'], items: [
      { s: '*lerne*', a: 0, w: '-e ← ich.' },
      { s: '*spielst*', a: 1, w: '-st ← du.' },
      { s: '*machen*', a: 2, w: '-en ← wir / sie / Sie.' },
      { s: '*arbeitest*', a: 1, w: '-est ← du.' },
      { s: '*koche*', a: 0, w: '-e ← ich.' },
      { s: '*wohnen*', a: 2, w: '-en.' },
      { s: '*wartest*', a: 1, w: '-est ← du.' },
      { s: '*wandere*', a: 0, w: 'ich wandere.' },
      { s: '*sammeln*', a: 2, w: 'wir sammeln.' },
      { s: '*trinkst*', a: 1, w: '-st ← du.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'Besondere Formen', ar: 'صيغ خاصة', niveau: 'A1–A2', items: [
      { s: 'Du ___ zu viel. (arbeiten)', o: ['arbeitest', 'arbeitst', 'arbeitet'], a: 0, w: 'نضيف e: arbeitest.' },
      { s: 'Es ___ heute. (regnen)', o: ['regnet', 'regnt', 'regnen'], a: 0, w: 'gn ← regnet.' },
      { s: 'Du ___ Ali, oder? (heißen)', o: ['heißt', 'heißst', 'heißest'], a: 0, w: 'ß ← heißt.' },
      { s: 'Wir ___ gern. (wandern)', o: ['wandern', 'wanderen', 'wandert'], a: 0, w: 'ern ← wandern.' },
      { s: 'Ich ___ meine Hose. (bügeln)', o: ['bügle', 'bügele', 'bügeln'], a: 0, w: 'eln ← bügle (bügele نادرة).' },
      { s: 'Ihr ___ morgen. (antworten)', o: ['antwortet', 'antwortt', 'antworten'], a: 0, w: 'نضيف e: antwortet.' },
      { s: 'Du ___ oft. (reisen)', o: ['reist', 'reisst', 'reisest'], a: 0, w: 's ← reist.' },
      { s: 'Er ___ das Problem. (finden)', o: ['findet', 'findt', 'finden'], a: 0, w: 'd ← findet.' }
    ] },
    { id: 'u5', typ: 'mc', titel: 'Präsens: Gebrauch', ar: 'متى نستخدم المضارع؟', niveau: 'A2–B1', items: [
      { s: 'Ich ___ seit drei Jahren in Leipzig.', o: ['wohne', 'habe gewohnt', 'wohnte'], a: 0, w: 'seit + مستمر ← المضارع.' },
      { s: 'Morgen ___ wir nach Luxor.', o: ['fahren', 'sind gefahren', 'fuhren'], a: 0, w: 'المستقبل مع morgen ← المضارع.' },
      { s: 'Was machst du? – Ich ___ gerade.', o: ['koche', 'kochen', 'gekocht'], a: 0, w: 'الآن ← المضارع.' },
      { s: 'Der Kurs ___ jeden Montag um 9 Uhr.', o: ['beginnt', 'begann', 'hat begonnen'], a: 0, w: 'عادة ← المضارع.' },
      { s: 'Wie lange ___ du schon Deutsch?', o: ['lernst', 'hast gelernt', 'lerntest'], a: 0, w: 'schon + مستمر ← المضارع.' },
      { s: 'Nächstes Jahr ___ ich die Prüfung.', o: ['mache', 'machte', 'habe gemacht'], a: 0, w: 'المستقبل ← المضارع.' },
      { s: 'Wasser ___ bei 100 Grad.', o: ['kocht', 'kochte', 'kochen'], a: 0, w: 'حقيقة عامة ← المضارع.' },
      { s: 'Der Zug ___ um 8:20 Uhr ab.', o: ['fährt', 'fuhr', 'fahrt'], a: 0, w: 'موعد ← المضارع.' }
    ] },
    { id: 'u6', typ: 'satzbau', titel: 'Sätze bauen', ar: 'رتّب الكلمات لتكوّن جملة صحيحة', niveau: 'A1', items: [
      { w: ['Ich', 'lerne', 'jeden', 'Tag', 'Deutsch'], p: '.', alt: ['Jeden Tag lerne ich Deutsch'], ar: 'أتعلّم الألمانية كل يوم.', g: 'الفعل في المكان الثاني.' },
      { w: ['Wo', 'wohnt', 'deine', 'Familie'], p: '?', alt: [], ar: 'أين تسكن عائلتك؟', g: 'أداة الاستفهام ثم الفعل.' },
      { w: ['Heute', 'kocht', 'mein', 'Vater'], p: '.', alt: ['Mein Vater kocht heute'], ar: 'اليوم يطبخ أبي.', g: 'Heute في البداية ← الفعل ثانيًا.' },
      { w: ['Arbeitest', 'du', 'am', 'Samstag'], p: '?', alt: [], ar: 'هل تعمل يوم السبت؟', g: 'سؤال نعم / لا: الفعل أولًا.' },
      { w: ['Morgen', 'besuchen', 'wir', 'unsere', 'Tante'], p: '.', alt: ['Wir besuchen morgen unsere Tante', 'Wir besuchen unsere Tante morgen'], ar: 'غدًا نزور خالتنا.', g: 'المضارع للمستقبل.' },
      { w: ['Ich', 'warte', 'seit', 'zehn', 'Minuten'], p: '.', alt: ['Seit zehn Minuten warte ich'], ar: 'أنتظر منذ عشر دقائق.', g: 'seit + المضارع.' }
    ] },
    { id: 'u7', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A1–A2', items: [
      { s: 'Ich wohnst in Kairo.', f: 1, k: 'wohne', w: 'ich ← wohne.' },
      { s: 'Du arbeitst viel.', f: 1, k: 'arbeitest', w: 'نضيف e: arbeitest.' },
      { s: 'Wie heißst du?', f: 1, k: 'heißt', w: 'ß ← heißt.' },
      { s: 'Wir trinkt Kaffee.', f: 1, k: 'trinken', w: 'wir ← trinken.' },
      { s: 'Er lernen Englisch.', f: 1, k: 'lernt', w: 'er ← lernt.' },
      { s: 'Ihr spielen gut Fußball.', f: 1, k: 'spielt', w: 'ihr ← spielt.' },
      { s: 'Die Kinder spielt im Park.', f: 2, k: 'spielen', w: 'die Kinder (جمع) ← spielen.' },
      { s: 'Es regnt heute.', f: 1, k: 'regnet', w: 'gn ← regnet.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Was passt?', ar: 'اختر الكلمة المناسبة', niveau: 'A1', items: [
      { s: '___ kochst gut.', o: ['Du', 'Ich', 'Er'], a: 0, w: '-st ← du.' },
      { s: '___ macht Pause.', o: ['Der Lehrer', 'Die Lehrer', 'Ich'], a: 0, w: '-t ← مفرد.' },
      { s: '___ spielen Karten.', o: ['Die Männer', 'Der Mann', 'Du'], a: 0, w: '-en ← جمع.' },
      { s: '___ wohne in Bremen.', o: ['Ich', 'Wir', 'Du'], a: 0, w: '-e ← ich.' },
      { s: '___ lernt ihr?', o: ['Was', 'Wer', 'Wer ist'], a: 0, w: 'Was lernt ihr?' },
      { s: '___ kommt ihr?', o: ['Woher', 'Wer', 'Was'], a: 0, w: 'Woher kommt ihr?' },
      { s: '___ arbeitest du?', o: ['Wo', 'Wer', 'Woher'], a: 0, w: 'Wo arbeitest du?' },
      { s: '___ heißen Sie?', o: ['Wie', 'Wo', 'Wer'], a: 0, w: 'Wie heißen Sie?' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Wir stellen uns vor', ar: 'نقدّم أنفسنا', niveau: 'A1', stimme: 'm',
      saetze: [
        'Hallo, ich **heiße** Youssef und **komme** aus Ägypten.',
        'Ich **wohne** jetzt in Hamburg und **lerne** Deutsch.',
        'Meine Frau **heißt** Nadia, sie **arbeitet** in einer Apotheke.',
        'Unser Sohn **spielt** gern Fußball, er **trainiert** zweimal pro Woche.',
        'Am Wochenende **kochen** wir zusammen und **hören** arabische Musik.',
        'Meine Eltern **wohnen** in Kairo, wir **telefonieren** jeden Tag.',
        'Und ihr? Was **macht** ihr gern?',
        '**Schreibt** mir bitte!'
      ],
      fragen: [
        { s: 'Wo wohnt Youssef jetzt?', o: ['in Hamburg', 'in Kairo', 'in Berlin'], a: 0, w: 'Ich wohne jetzt in Hamburg.' },
        { s: 'Wo arbeitet Nadia?', o: ['in einer Apotheke', 'in einer Schule', 'in einem Café'], a: 0, w: 'sie arbeitet in einer Apotheke.' },
        { s: 'Wie oft trainiert der Sohn?', o: ['zweimal pro Woche', 'jeden Tag', 'am Wochenende'], a: 0, w: 'er trainiert zweimal pro Woche.' },
        { s: 'Welche Form hast du gehört? „Wir ___ jeden Tag.“', o: ['telefonieren', 'telefoniert', 'telefonierst'], a: 0, w: 'wir ← telefonieren.' }
      ] },
    { id: 'h2', titel: 'Ein ganz normaler Tag', ar: 'يوم عادي', niveau: 'A2–B1', stimme: 'w',
      saetze: [
        'Ich **arbeite** seit zwei Jahren als Krankenschwester in Dresden.',
        'Mein Tag **beginnt** früh: Ich **stehe** um fünf Uhr auf.',
        'Im Krankenhaus **wechsle** ich zuerst meine Kleidung.',
        'Dann **öffne** ich die Fenster und **frage** die Patienten, wie es ihnen geht.',
        'Viele Patienten **warten** schon auf das Frühstück.',
        'Mittags **rechne** ich mit meiner Kollegin die Medikamente aus.',
        'Nach der Arbeit **wandere** ich manchmal an der Elbe.',
        'Nächsten Monat **feiern** wir meinen Geburtstag, und meine Familie **reist** aus Ägypten an.'
      ],
      fragen: [
        { s: 'Seit wann arbeitet die Frau in Dresden?', o: ['seit zwei Jahren', 'seit einem Jahr', 'seit fünf Jahren'], a: 0, w: 'Ich arbeite seit zwei Jahren als Krankenschwester in Dresden.' },
        { s: 'Was macht sie zuerst im Krankenhaus?', o: ['Sie wechselt die Kleidung.', 'Sie frühstückt.', 'Sie rechnet.'], a: 0, w: 'Im Krankenhaus wechsle ich zuerst meine Kleidung.' },
        { s: 'Was macht sie manchmal nach der Arbeit?', o: ['Sie wandert an der Elbe.', 'Sie geht ins Kino.', 'Sie kocht.'], a: 0, w: 'Nach der Arbeit wandere ich manchmal an der Elbe.' },
        { s: 'Welche Zeit meint der letzte Satz?', o: ['Zukunft', 'Vergangenheit', 'jetzt'], a: 0, w: 'Nächsten Monat ← المضارع للمستقبل.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich ___ aus Ägypten.', o: ['komme', 'kommst', 'kommt'], a: 0, w: 'ich ← komme.' },
    { typ: 'mc', s: 'Du ___ sehr gut Deutsch.', o: ['sprichst', 'sprechst', 'spricht'], a: 0, w: 'sprechen غير منتظم ← du sprichst (الدرس 4).' },
    { typ: 'mc', s: 'Er ___ in einer Bäckerei.', o: ['arbeitet', 'arbeitt', 'arbeiten'], a: 0, w: 'arbeitet.' },
    { typ: 'mc', s: 'Wir ___ jeden Tag Tee.', o: ['trinken', 'trinkt', 'trinke'], a: 0, w: 'wir ← trinken.' },
    { typ: 'mc', s: 'Ihr ___ zu laut.', o: ['singt', 'singen', 'singst'], a: 0, w: 'ihr ← singt.' },
    { typ: 'mc', s: 'Wie ___ deine Schwester?', o: ['heißt', 'heißen', 'heißst'], a: 0, w: 'heißt.' },
    { typ: 'mc', s: 'Was ___ der Kaffee?', o: ['kostet', 'kostt', 'kosten'], a: 0, w: 'kostet.' },
    { typ: 'mc', s: 'Ich ___ gern. (wandern)', o: ['wandere', 'wanderen', 'wanderst'], a: 0, w: 'ich wandere.' },
    { typ: 'mc', s: 'Sie (Plural) ___ in Mainz.', o: ['wohnen', 'wohnt', 'wohnst'], a: 0, w: 'sie (جمع) ← wohnen.' },
    { typ: 'mc', s: 'Ich lerne ___ zwei Jahren Deutsch.', o: ['seit', 'vor', 'in'], a: 0, w: 'seit + المضارع.' },
    { typ: 'mc', s: 'Morgen ___ ich nach Berlin.', o: ['fahre', 'fuhr', 'bin gefahren'], a: 0, w: 'المضارع للمستقبل.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Heute koche ich.', 'Heute ich koche.', 'Ich heute koche.'], a: 0, w: 'الفعل في المكان الثاني.' },
    { typ: 'luecke', s: 'Wo ___ ihr? (wohnen)', a: ['wohnt'], w: 'ihr ← wohnt.' },
    { typ: 'luecke', s: 'Du ___ zu viel. (arbeiten)', a: ['arbeitest'], w: 'arbeitest.' },
    { typ: 'luecke', s: 'Ich ___ Musik. (hören)', a: ['höre'], w: 'ich ← höre.' },
    { typ: 'luecke', s: 'Er ___ das Fenster. (öffnen)', a: ['öffnet'], w: 'öffnet.' },
    { typ: 'luecke', s: 'Wir ___ Geburtstag. (feiern)', a: ['feiern'], w: 'wir ← feiern.' },
    { typ: 'luecke', s: 'Du ___ gut. (tanzen)', a: ['tanzt'], w: 'tanzt.' },
    { typ: 'luecke', s: 'Ich ___ Geld. (wechseln)', a: ['wechsle'], w: 'ich wechsle.' },
    { typ: 'luecke', s: 'Ihr ___ auf mich. (warten)', a: ['wartet'], w: 'wartet.' }
  ]
};
