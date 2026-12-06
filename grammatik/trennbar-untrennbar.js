/* Grammatiktrainer – Modul Trennbare und untrennbare Verben (B1, Einheit 52)
   trennbare Präfixe, untrennbare Präfixe, Wechselpräfixe (durch, über, um, unter, wieder), Satzbau, Partizip II, zu-Infinitiv */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['trennbar-untrennbar'] = {
  id: 'trennbar-untrennbar', titel: 'Trennbare und untrennbare Verben', ar: 'الأفعال المنفصلة وغير المنفصلة', niveau: 'B1',
  intro: 'كثير من الأفعال الألمانية لها بادئة. بعض البادئات تنفصل عن الفعل وتذهب إلى آخر الجملة، مثل anrufen، فنقول ich rufe dich an. وبعضها لا ينفصل أبدًا، مثل verstehen، فنقول ich verstehe dich. وبعض البادئات تكون منفصلة أو غير منفصلة حسب المعنى، مثل umfahren.',
  tabVerben: ['✂️', 'الأفعال'],
  tabPraep: ['🔤', 'البادئات'],
  verbenTitel: 'Verben mit Präfix',
  verbenAr: 'أفعال منفصلة وغير منفصلة حسب المستوى',
  verbenText: 'في العمود الثالث النوع والتصريف الثالث.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Die Präfixe und ihre Bedeutung',
  praepAr: 'البادئات ومعناها التقريبي',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. الأفعال ذات البادئة بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Zwei Arten von Präfixen', ar: 'نوعان من البادئات', svg: 'trennbar',
      text: 'البادئة المنفصلة تنفصل في Präsens و Präteritum وتذهب إلى آخر الجملة. والبادئة غير المنفصلة تبقى دائمًا مع الفعل. في الكلام نسمع الفرق، لأن البادئة المنفصلة عليها النبرة.',
      bsp: [['Ich **rufe** dich morgen **an**.', 'سأتصل بك غدًا.'],
            ['Ich **verstehe** dich gut.', 'أفهمك جيدًا.'],
            ['Der Kurs **fängt** um neun Uhr **an**.', 'الدورة تبدأ الساعة التاسعة.']] },
    { titel: 'Trennbare Präfixe', ar: 'البادئات المنفصلة', svg: '',
      text: 'أشهر البادئات المنفصلة هي ab، an، auf، aus، bei، ein، mit، nach، vor، weg، zu، zurück. وأيضًا كلمات أطول، مثل fern، los، statt، teil، fest.',
      bsp: [['Wir **kaufen** im Supermarkt **ein**.', 'نتسوّق في السوبرماركت.'],
            ['Er **sieht** abends **fern**.', 'يشاهد التلفزيون مساءً.'],
            ['Das Fest **findet** im Garten **statt**.', 'الحفلة تُقام في الحديقة.']] },
    { titel: 'Untrennbare Präfixe', ar: 'البادئات غير المنفصلة', svg: '',
      text: 'هذه البادئات لا تنفصل أبدًا: be، emp، ent، er، ge، miss، ver، zer. النبرة لا تكون عليها، بل على جذع الفعل.',
      bsp: [['Ich **besuche** meine Oma.', 'أزور جدّتي.'],
            ['Der Arzt **empfiehlt** mir Tee.', 'الطبيب ينصحني بالشاي.'],
            ['Wir **erklären** die Regel.', 'نشرح القاعدة.']] },
    { titel: 'Satzbau', ar: 'مكان البادئة في الجملة', svg: '',
      text: 'في الجملة الرئيسية تأتي البادئة المنفصلة في آخر الجملة. ومع فعل مساعد أو في الجملة الفرعية يبقى الفعل كلمة واحدة في الآخر.',
      bsp: [['Ich **stehe** jeden Tag um sechs **auf**.', 'أستيقظ كل يوم الساعة السادسة.'],
            ['Ich muss morgen früh **aufstehen**.', 'لازم أستيقظ بكرة بدري.'],
            ['…, weil ich früh **aufstehe**.', '… لأنني أستيقظ مبكرًا.']] },
    { titel: 'Partizip II', ar: 'التصريف الثالث', svg: '',
      text: 'مع الفعل المنفصل تأتي ge بين البادئة والفعل، مثل angerufen و eingekauft. ومع الفعل غير المنفصل لا نضيف ge أبدًا، مثل besucht، verstanden، erklärt.',
      bsp: [['Ich habe dich **angerufen**.', 'اتصلت بك.'],
            ['Wir haben schon **eingekauft**.', 'تسوّقنا بالفعل.'],
            ['Hast du die Aufgabe **verstanden**?', 'هل فهمت التمرين؟']] },
    { titel: 'Infinitiv mit zu', ar: 'المصدر مع zu', svg: '',
      text: 'مع الفعل المنفصل تأتي zu بين البادئة والفعل، مثل anzurufen. ومع الفعل غير المنفصل تأتي zu قبل الفعل منفصلة، مثل zu verstehen.',
      bsp: [['Ich habe vergessen, dich **anzurufen**.', 'نسيت أن أتصل بك.'],
            ['Es ist schwer, das **zu verstehen**.', 'من الصعب فهم ذلك.'],
            ['Vergiss nicht, **einzukaufen**!', 'لا تنسَ أن تتسوّق!']] },
    { titel: 'Wechselpräfixe (B1/B2)', ar: 'بادئات تتغيّر', svg: '',
      text: 'البادئات durch، über، um، unter، wieder يمكن أن تكون منفصلة أو غير منفصلة. المنفصل غالبًا له المعنى الحرفي، وغير المنفصل له معنى مجازي.',
      bsp: [['Er **fährt** den Baum **um**.', 'يصدم الشجرة فيوقعها.'],
            ['Er **umfährt** den Baum.', 'يلفّ بالسيارة حول الشجرة.'],
            ['Ich **wiederhole** die Wörter.', 'أراجع الكلمات.']] },
    { titel: 'Bedeutung ändert sich', ar: 'البادئة تغيّر المعنى', svg: '',
      text: 'البادئة تغيّر معنى الفعل كثيرًا. لذلك نتعلّم كل فعل مع بادئته كفعل جديد، مثل kommen، ankommen، bekommen.',
      bsp: [['Der Zug **kommt** um acht **an**.', 'القطار يصل الساعة الثامنة.'],
            ['Ich **bekomme** einen Brief.', 'أستلم رسالة.'],
            ['Er **kommt** heute nicht **mit**.', 'لن يأتي معنا اليوم.']] }
  ],

  tabellen: [
    { titel: 'Trennbar oder untrennbar?', ar: 'مقارنة',
      kopf: ['', 'trennbar: anrufen', 'untrennbar: verstehen'],
      zeilen: [['Präsens', 'Ich **rufe** dich **an**.', 'Ich **verstehe** dich.'], ['Präteritum', 'Ich **rief** dich **an**.', 'Ich **verstand** dich.'], ['Perfekt', 'Ich habe dich an**ge**rufen.', 'Ich habe dich verstanden.'], ['Modalverb', 'Ich will dich **anrufen**.', 'Ich will dich **verstehen**.'], ['Nebensatz', '…, weil ich dich **anrufe**.', '…, weil ich dich **verstehe**.'], ['zu-Infinitiv', 'an**zu**rufen', '**zu** verstehen'], ['Imperativ', '**Ruf** mich **an**!', '**Versteh** mich!'], ['Betonung', '**AN**rufen', 'ver**STE**hen']] },
    { titel: 'Präfixe', ar: 'قائمة البادئات',
      kopf: ['trennbar', 'untrennbar', 'beides (B1/B2)'],
      zeilen: [['ab, an, auf, aus', 'be-', 'durch-'], ['bei, ein, fest, fort', 'emp-', 'über-'], ['her, hin, los, mit', 'ent-', 'um-'], ['nach, vor, weg, zu', 'er-', 'unter-'], ['zurück, zusammen', 'ge-, miss-', 'wieder-'], ['fern, statt, teil, kennen', 'ver-, zer-', 'voll- (C1)']] },
    { titel: 'Wechselpräfixe', ar: 'نفس البادئة بمعنيين',
      kopf: ['trennbar', 'untrennbar'],
      zeilen: [['Er **setzt** mich über den Fluss **über**. (يعبر بي النهر)', 'Er **übersetzt** den Text. (يترجم)'], ['Ich **ziehe** mich **um**. (أغيّر ملابسي)', 'Die Polizei **umzingelt** das Haus. (تحاصر)'], ['Ich **hole** das Buch **wieder**. (أستعيد)', 'Ich **wiederhole** die Regel. (أكرّر)'], ['Er **geht** im Meer **unter**. (يغرق)', 'Wir **unterhalten** uns. (نتحادث)'], ['Er **bricht** den Ast **durch**. (يكسر نصفين)', 'Ich **durchsuche** die Tasche. (أفتّش)']] }
  ],

  // [Verb, Arabisch, Typ · Partizip II, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['anrufen', 'يتصل', 'trennbar · angerufen', 'Ich **rufe** dich später **an**.', 'سأتصل بك لاحقًا.'],
      ['aufstehen', 'يستيقظ', 'trennbar · aufgestanden', 'Ich **stehe** um sechs **auf**.', 'أستيقظ الساعة السادسة.'],
      ['einkaufen', 'يتسوّق', 'trennbar · eingekauft', 'Wir **kaufen** am Samstag **ein**.', 'نتسوّق يوم السبت.'],
      ['anfangen', 'يبدأ', 'trennbar · angefangen', 'Der Film **fängt** gleich **an**.', 'الفيلم سيبدأ حالًا.'],
      ['aufräumen', 'يرتّب', 'trennbar · aufgeräumt', 'Ich **räume** mein Zimmer **auf**.', 'أرتّب غرفتي.'],
      ['mitkommen', 'يأتي مع', 'trennbar · mitgekommen', '**Kommst** du **mit**?', 'هل ستأتي معنا؟'],
      ['fernsehen', 'يشاهد التلفزيون', 'trennbar · ferngesehen', 'Die Kinder **sehen** **fern**.', 'الأطفال يشاهدون التلفزيون.'],
      ['ankommen', 'يصل', 'trennbar · angekommen', 'Der Bus **kommt** um acht **an**.', 'الباص يصل الساعة الثامنة.'],
      ['abholen', 'يأخذ من مكان', 'trennbar · abgeholt', 'Ich **hole** dich vom Bahnhof **ab**.', 'سآخذك من المحطة.'],
      ['einladen', 'يدعو', 'trennbar · eingeladen', 'Wir **laden** euch zum Essen **ein**.', 'ندعوكم إلى الأكل.'],
      ['besuchen', 'يزور', 'untrennbar · besucht', 'Ich **besuche** meine Eltern.', 'أزور والديّ.'],
      ['bezahlen', 'يدفع', 'untrennbar · bezahlt', 'Ich **bezahle** mit Karte.', 'أدفع بالبطاقة.'],
      ['verstehen', 'يفهم', 'untrennbar · verstanden', 'Ich **verstehe** das nicht.', 'لا أفهم ذلك.'],
      ['bekommen', 'يستلم', 'untrennbar · bekommen', 'Ich **bekomme** ein Paket.', 'أستلم طردًا.'],
      ['vergessen', 'ينسى', 'untrennbar · vergessen', '**Vergiss** den Schlüssel nicht!', 'لا تنسَ المفتاح!'],
      ['erzählen', 'يحكي', 'untrennbar · erzählt', 'Opa **erzählt** eine Geschichte.', 'الجدّ يحكي قصة.']
    ],
    a2: [
      ['ausziehen', 'يخلع / يخرج من السكن', 'trennbar · ausgezogen', 'Wir **ziehen** im Mai **aus**.', 'سنخرج من الشقة في مايو.'],
      ['umziehen', 'ينتقل', 'trennbar · umgezogen', 'Sie **zieht** nach Berlin **um**.', 'تنتقل إلى برلين.'],
      ['vorbereiten', 'يحضّر', 'trennbar · vorbereitet', 'Ich **bereite** die Prüfung **vor**.', 'أحضّر للامتحان.'],
      ['zumachen', 'يغلق', 'trennbar · zugemacht', '**Mach** bitte das Fenster **zu**!', 'أغلق النافذة من فضلك!'],
      ['zurückgeben', 'يرجع شيئًا', 'trennbar · zurückgegeben', 'Ich **gebe** dir das Buch **zurück**.', 'سأعيد لك الكتاب.'],
      ['stattfinden', 'يُقام', 'trennbar · stattgefunden', 'Das Konzert **findet** im Park **statt**.', 'الحفلة تُقام في الحديقة.'],
      ['teilnehmen', 'يشارك', 'trennbar · teilgenommen', 'Ich **nehme** am Kurs **teil**.', 'أشارك في الدورة.'],
      ['kennenlernen', 'يتعرّف على', 'trennbar · kennengelernt', 'Ich **lerne** neue Leute **kennen**.', 'أتعرّف على ناس جدد.'],
      ['wegwerfen', 'يرمي', 'trennbar · weggeworfen', '**Wirf** das Papier nicht **weg**!', 'لا ترمِ الورق!'],
      ['aussehen', 'يبدو', 'trennbar · ausgesehen', 'Du **siehst** müde **aus**.', 'تبدو متعبًا.'],
      ['erklären', 'يشرح', 'untrennbar · erklärt', 'Die Lehrerin **erklärt** die Grammatik.', 'المعلّمة تشرح القواعد.'],
      ['empfehlen', 'ينصح بـ', 'untrennbar · empfohlen', 'Ich **empfehle** dir das Restaurant.', 'أنصحك بهذا المطعم.'],
      ['entschuldigen', 'يعتذر', 'untrennbar · entschuldigt', '**Entschuldigen** Sie bitte!', 'لو سمحت!'],
      ['gehören', 'يخصّ', 'untrennbar · gehört', 'Das Handy **gehört** mir.', 'الهاتف ملكي.'],
      ['verdienen', 'يكسب', 'untrennbar · verdient', 'Er **verdient** gut.', 'يكسب جيدًا.'],
      ['zerbrechen', 'ينكسر', 'untrennbar · zerbrochen', 'Das Glas **zerbricht**.', 'الكوب ينكسر.'],
      ['beginnen', 'يبدأ', 'untrennbar · begonnen', 'Der Unterricht **beginnt** um neun.', 'الدرس يبدأ الساعة التاسعة.'],
      ['gefallen', 'يعجب', 'untrennbar · gefallen', 'Die Stadt **gefällt** mir.', 'المدينة تعجبني.']
    ],
    b1: [
      ['übersetzen', 'يترجم', 'untrennbar · übersetzt', 'Ich **übersetze** den Brief ins Arabische.', 'أترجم الرسالة إلى العربية.'],
      ['wiederholen', 'يكرّر / يراجع', 'untrennbar · wiederholt', '**Wiederholen** Sie bitte!', 'كرّر من فضلك!'],
      ['unterschreiben', 'يوقّع', 'untrennbar · unterschrieben', 'Bitte **unterschreiben** Sie hier.', 'وقّع هنا من فضلك.'],
      ['sich unterhalten', 'يتحادث', 'untrennbar · unterhalten', 'Wir **unterhalten** uns über Fußball.', 'نتحدّث عن كرة القدم.'],
      ['überweisen', 'يحوّل مالًا', 'untrennbar · überwiesen', 'Ich **überweise** die Miete.', 'أحوّل الإيجار.'],
      ['überlegen', 'يفكّر', 'untrennbar · überlegt', 'Ich **überlege** noch.', 'ما زلت أفكّر.'],
      ['umarmen', 'يعانق', 'untrennbar · umarmt', 'Sie **umarmt** ihre Mutter.', 'تعانق أمها.'],
      ['durchsuchen', 'يفتّش', 'untrennbar · durchsucht', 'Die Polizei **durchsucht** das Auto.', 'الشرطة تفتّش السيارة.'],
      ['umsteigen', 'يغيّر المواصلة', 'trennbar · umgestiegen', 'Wir **steigen** in Köln **um**.', 'نغيّر القطار في كولونيا.'],
      ['umtauschen', 'يستبدل', 'trennbar · umgetauscht', 'Ich **tausche** die Hose **um**.', 'أستبدل البنطلون.'],
      ['untergehen', 'يغرق / تغرب', 'trennbar · untergegangen', 'Die Sonne **geht** **unter**.', 'الشمس تغرب.'],
      ['wiedersehen', 'يرى مرة أخرى', 'trennbar · wiedergesehen', 'Wir **sehen** uns bald **wieder**.', 'سنرى بعضنا قريبًا.'],
      ['durchfallen', 'يرسب', 'trennbar · durchgefallen', 'Er **fällt** in der Prüfung **durch**.', 'يرسب في الامتحان.'],
      ['entwickeln', 'يطوّر', 'untrennbar · entwickelt', 'Die Firma **entwickelt** eine App.', 'الشركة تطوّر تطبيقًا.'],
      ['missverstehen', 'يسيء الفهم', 'untrennbar · missverstanden', 'Du **missverstehst** mich.', 'أنت تسيء فهمي.'],
      ['zerstören', 'يدمّر', 'untrennbar · zerstört', 'Der Sturm **zerstört** das Dach.', 'العاصفة تدمّر السقف.'],
      ['festhalten', 'يمسك بقوة', 'trennbar · festgehalten', '**Halt** dich gut **fest**!', 'امسك جيدًا!'],
      ['zusammenfassen', 'يلخّص', 'trennbar · zusammengefasst', 'Ich **fasse** den Text **zusammen**.', 'ألخّص النص.'],
      ['übernachten', 'يبيت', 'untrennbar · übernachtet', 'Wir **übernachten** im Hotel.', 'نبيت في الفندق.'],
      ['umfahren (B2)', 'يلفّ حول / يصدم', 'beides · umfahren / umgefahren', 'Er **umfährt** den Stau.', 'يتجنّب الزحام بطريق آخر.']
    ]
  },

  // [Präfix, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['ab-', 'بعيدًا / انفصال', '**ab**fahren, **ab**holen', 'يغادر، يأخذ من مكان', '', 'trennbar'],
    ['an-', 'بداية / اتصال', '**an**fangen, **an**rufen', 'يبدأ، يتصل', '', 'trennbar'],
    ['auf-', 'إلى أعلى / فتح', '**auf**stehen, **auf**machen', 'يستيقظ، يفتح', '', 'trennbar'],
    ['aus-', 'إلى الخارج / نهاية', '**aus**gehen, **aus**schalten', 'يخرج، يطفئ', '', 'trennbar'],
    ['ein-', 'إلى الداخل', '**ein**steigen, **ein**kaufen', 'يركب، يتسوّق', '', 'trennbar'],
    ['mit-', 'مع', '**mit**kommen, **mit**bringen', 'يأتي مع، يُحضر معه', '', 'trennbar'],
    ['zu-', 'إغلاق / نحو', '**zu**machen, **zu**hören', 'يغلق، يستمع', '', 'trennbar'],
    ['zurück-', 'رجوع', '**zurück**kommen, **zurück**geben', 'يعود، يُرجع', '', 'trennbar'],
    ['be-', 'يجعل الفعل يأخذ مفعولًا', '**be**suchen, **be**antworten', 'يزور، يجيب على', '', 'untrennbar'],
    ['ent-', 'إزالة / بداية', '**ent**decken, **ent**stehen', 'يكتشف، ينشأ', '', 'untrennbar'],
    ['er-', 'نتيجة / وصول', '**er**reichen, **er**klären', 'يصل إلى، يشرح', '', 'untrennbar'],
    ['ver-', 'تغيير / خطأ', '**ver**kaufen, **ver**schlafen', 'يبيع، يتأخّر في النوم', '', 'untrennbar'],
    ['zer-', 'تكسير', '**zer**brechen, **zer**stören', 'ينكسر، يدمّر', '', 'untrennbar'],
    ['miss-', 'خطأ / سوء', '**miss**verstehen, **miss**lingen', 'يسيء الفهم، يفشل', '', 'untrennbar'],
    ['emp- / ge-', 'بدون معنى ثابت', '**emp**fehlen, **ge**hören', 'ينصح، يخصّ', '', 'untrennbar'],
    ['über- / um- / unter-', 'حسب المعنى', '**über**setzen, **um**steigen', 'يترجم، يغيّر المواصلة', '', 'beides']
  ],
  praepHinweis: 'المعاني تقريبية فقط. الأفضل أن تتعلّم كل فعل مع مثال.',

  uebungen: [
    { id: 'u1', typ: 'sortieren', titel: 'Trennbar oder untrennbar?', ar: 'صنّف الأفعال', niveau: 'B1',
      gruppen: ['trennbar', 'untrennbar'], items: [
      { s: '*anrufen*', a: 0, w: 'an- ← trennbar.' },
      { s: '*besuchen*', a: 1, w: 'be- ← untrennbar.' },
      { s: '*einkaufen*', a: 0, w: 'ein- ← trennbar.' },
      { s: '*verstehen*', a: 1, w: 'ver- ← untrennbar.' },
      { s: '*mitbringen*', a: 0, w: 'mit- ← trennbar.' },
      { s: '*erklären*', a: 1, w: 'er- ← untrennbar.' },
      { s: '*zurückgeben*', a: 0, w: 'zurück- ← trennbar.' },
      { s: '*empfehlen*', a: 1, w: 'emp- ← untrennbar.' },
      { s: '*teilnehmen*', a: 0, w: 'teil- ← trennbar.' },
      { s: '*gehören*', a: 1, w: 'ge- ← untrennbar.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Präsens', ar: 'اختر الجملة الصحيحة', niveau: 'B1', items: [
      { s: 'anrufen: Ich ___ dich heute Abend.', o: ['rufe … an', 'anrufe', 'rufe an …'], a: 0, w: 'Präfix ans Ende.' },
      { s: 'verstehen: Ich ___ die Frage nicht.', o: ['verstehe', 'stehe … ver', 'ver … stehe'], a: 0, w: 'untrennbar.' },
      { s: 'aufstehen: Wann ___ du ___?', o: ['stehst … auf', 'aufstehst … –', 'stehst … –'], a: 0, w: 'stehst … auf.' },
      { s: 'bezahlen: Wer ___ das Essen?', o: ['bezahlt', 'zahlt … be', 'bezahlen'], a: 0, w: 'untrennbar.' },
      { s: 'einladen: Wir ___ euch ___.', o: ['laden … ein', 'einladen … –', 'laden … –'], a: 0, w: 'laden … ein.' },
      { s: 'übersetzen: Sie ___ den Text.', o: ['übersetzt', 'setzt … über', 'übersetzen'], a: 0, w: 'übersetzen (يترجم) ← untrennbar.' },
      { s: 'umsteigen: In Frankfurt ___ wir ___.', o: ['steigen … um', 'umsteigen … –', 'umsteigt … –'], a: 0, w: 'umsteigen ← trennbar.' },
      { s: 'wiederholen: Bitte ___ Sie den Satz.', o: ['wiederholen', 'holen … wieder', 'wieder … holen'], a: 0, w: 'wiederholen (يكرّر) ← untrennbar.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Partizip II', ar: 'اكتب التصريف الثالث', niveau: 'B1', items: [
      { s: 'Ich habe dich gestern ___. (anrufen)', a: ['angerufen'], w: 'an-ge-rufen.' },
      { s: 'Hast du die Lehrerin ___? (verstehen)', a: ['verstanden'], w: 'ohne ge-.' },
      { s: 'Wir haben schon ___. (einkaufen)', a: ['eingekauft'], w: 'ein-ge-kauft.' },
      { s: 'Sie hat ihre Oma ___. (besuchen)', a: ['besucht'], w: 'ohne ge-.' },
      { s: 'Der Zug ist pünktlich ___. (ankommen)', a: ['angekommen'], w: 'an-ge-kommen.' },
      { s: 'Er hat mir alles ___. (erklären)', a: ['erklärt'], w: 'ohne ge-.' },
      { s: 'Ich habe den Text ___. (übersetzen)', a: ['übersetzt'], w: 'untrennbar ← ohne ge-.' },
      { s: 'Wir sind in Köln ___. (umsteigen)', a: ['umgestiegen'], w: 'um-ge-stiegen.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'B1', items: [
      { w: ['Ich', 'rufe', 'dich', 'morgen', 'an'], p: '.', alt: [['Morgen', 'rufe', 'ich', 'dich', 'an']], ar: 'سأتصل بك غدًا.', g: 'an ans Ende.' },
      { w: ['Der', 'Kurs', 'fängt', 'um', 'neun', 'Uhr', 'an'], p: '.', alt: [['Um', 'neun', 'Uhr', 'fängt', 'der', 'Kurs', 'an']], ar: 'الدورة تبدأ الساعة التاسعة.', g: 'fängt … an.' },
      { w: ['Ich', 'muss', 'früh', 'aufstehen'], p: '.', alt: [], ar: 'لازم أستيقظ مبكرًا.', g: 'Modalverb ← Infinitiv zusammen.' },
      { w: ['Er', 'besucht', 'seine', 'Eltern', 'in', 'Kairo'], p: '.', alt: [], ar: 'يزور والديه في القاهرة.', g: 'untrennbar.' },
      { w: ['Kommst', 'du', 'heute', 'mit'], p: '?', alt: [], ar: 'هل ستأتي معنا اليوم؟', g: 'Ja/Nein-Frage.' },
      { w: ['Ich', 'habe', 'vergessen', 'dich', 'anzurufen'], p: '.', alt: [], ar: 'نسيت أن أتصل بك.', g: 'an-zu-rufen.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Ich anrufe meine Mutter jeden Tag.', f: 1, k: 'rufe', w: 'Ich rufe … an.' },
      { s: 'Ich habe die Frage nicht geverstanden und frage noch einmal.', f: 5, k: 'verstanden', w: 'untrennbar ← ohne ge-.' },
      { s: 'Wir haben gestern geeinkauft und gekocht.', f: 3, k: 'eingekauft', w: 'ein-ge-kauft.' },
      { s: 'Sie hat gestern ihre Freundin gebesucht und mit ihr gegessen.', f: 5, k: 'besucht', w: 'be- ← ohne ge-.' },
      { s: 'Wir sind in Köln umgestiegt und weitergefahren.', f: 3, k: 'umgestiegen', w: 'um-ge-stiegen.' },
      { s: 'Der Zug ist pünktlich angekommt und wir steigen aus.', f: 4, k: 'angekommen', w: 'Partizip II.' },
      { s: 'Er abholt seine Tochter von der Schule.', f: 1, k: 'holt', w: 'Er holt seine Tochter … ab.' },
      { s: 'Er hat den Text übergesetzt und mir geschickt.', f: 4, k: 'übersetzt', w: 'übersetzen (يترجم) ← ohne ge-.' }
    ] },
    { id: 'u6', typ: 'mc', titel: 'zu-Infinitiv', ar: 'أين تأتي zu؟', niveau: 'B1', items: [
      { s: 'Vergiss nicht, ___! (einkaufen)', o: ['einzukaufen', 'zu einkaufen', 'einkaufen zu'], a: 0, w: 'ein-zu-kaufen.' },
      { s: 'Es ist schwer, das ___. (verstehen)', o: ['zu verstehen', 'verzustehen', 'verstehen zu'], a: 0, w: 'untrennbar ← zu davor.' },
      { s: 'Ich habe keine Zeit, ___. (aufräumen)', o: ['aufzuräumen', 'zu aufräumen', 'aufräumen zu'], a: 0, w: 'auf-zu-räumen.' },
      { s: 'Er versucht, die Regel ___. (erklären)', o: ['zu erklären', 'erzuklären', 'erklären zu'], a: 0, w: 'untrennbar.' },
      { s: 'Ich freue mich, dich ___. (kennenlernen)', o: ['kennenzulernen', 'zu kennenlernen', 'kennen zulernen'], a: 0, w: 'kennen-zu-lernen.' },
      { s: 'Wir planen, im Sommer ___. (umziehen)', o: ['umzuziehen', 'zu umziehen', 'umziehen zu'], a: 0, w: 'um-zu-ziehen.' }
    ] },
    { id: 'u7', typ: 'mc', titel: 'Welches Verb passt?', ar: 'اختر الفعل المناسب للمعنى', niveau: 'B1', items: [
      { s: 'Ich ___ einen Brief von meiner Schwester. (أستلم)', o: ['bekomme', 'komme an', 'komme mit'], a: 0, w: 'bekommen = يستلم.' },
      { s: 'Der Zug ___ um 10 Uhr ___. (يصل)', o: ['kommt … an', 'bekommt … –', 'kommt … mit'], a: 0, w: 'ankommen = يصل.' },
      { s: 'Ich ___ mein altes Auto. (أبيع)', o: ['verkaufe', 'kaufe … ein', 'kaufe'], a: 0, w: 'verkaufen = يبيع.' },
      { s: 'Wir ___ am Samstag ___. (نتسوّق)', o: ['kaufen … ein', 'verkaufen … –', 'bekaufen … –'], a: 0, w: 'einkaufen = يتسوّق.' },
      { s: 'Ich habe heute ___. (تأخّرت في النوم)', o: ['verschlafen', 'ausgeschlafen', 'eingeschlafen'], a: 0, w: 'verschlafen.' },
      { s: 'Am Wochenende ___ ich lange ___. (أنام حتى أشبع)', o: ['schlafe … aus', 'verschlafe … –', 'schlafe … ein'], a: 0, w: 'ausschlafen.' },
      { s: 'Er ___ seiner Mutter ___. (يشبه)', o: ['sieht … ähnlich', 'sieht … aus', 'versieht … –'], a: 0, w: 'ähnlich sehen = يشبه.' },
      { s: 'Wie ___ das neue Café ___? (يبدو)', o: ['sieht … aus', 'sieht … fern', 'besieht … –'], a: 0, w: 'aussehen = يبدو.' }
    ] },
    { id: 'u8', typ: 'luecke', titel: 'Im Nebensatz', ar: 'اكتب الفعل في آخر الجملة الفرعية', niveau: 'B1', items: [
      { s: 'Ich weiß nicht, wann der Film ___. (anfangen)', a: ['anfängt'], w: 'Nebensatz ← zusammen.' },
      { s: 'Sie ist müde, weil sie früh ___. (aufstehen)', a: ['aufsteht'], w: 'zusammen am Ende.' },
      { s: 'Ich freue mich, wenn du ___. (mitkommen)', a: ['mitkommst'], w: 'du ← mitkommst.' },
      { s: 'Er sagt, dass er die Aufgabe nicht ___. (verstehen)', a: ['versteht'], w: 'untrennbar.' },
      { s: 'Ruf mich an, bevor du ___! (losfahren)', a: ['losfährst'], w: 'du ← losfährst.' },
      { s: 'Ich frage, ob das Fest im Garten ___. (stattfinden)', a: ['stattfindet'], w: 'stattfindet.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Ein Samstag in Alexandria', ar: 'يوم سبت في الإسكندرية', niveau: 'B1', stimme: 'w',
      saetze: [
        'Am Samstag **stehe** ich nicht so früh **auf**, denn ich **schlafe** gern **aus**.',
        'Um zehn **ruft** meine Freundin Mona **an** und **lädt** mich zum Frühstück **ein**.',
        'Ich **ziehe** mich schnell **an** und **nehme** ein paar Süßigkeiten **mit**.',
        'Nach dem Frühstück **kaufen** wir auf dem Markt **ein**.',
        'Mona **empfiehlt** mir einen guten Fischladen am Hafen.',
        'Am Nachmittag **besuchen** wir ihre Großeltern, die direkt am Meer wohnen.',
        'Am Abend **sehen** wir zusammen den Sonnenuntergang und **unterhalten** uns lange.',
        'Erst um Mitternacht **komme** ich wieder zu Hause **an**.'
      ],
      fragen: [
        { s: 'Warum steht sie am Samstag nicht früh auf?', o: ['Sie schläft gern aus.', 'Sie ist krank.', 'Sie arbeitet nachts.'], a: 0, w: 'denn ich schlafe gern aus.' },
        { s: 'Wer ruft um zehn an?', o: ['ihre Freundin Mona', 'ihre Mutter', 'ihr Chef'], a: 0, w: 'ruft meine Freundin Mona an.' },
        { s: 'Was empfiehlt Mona?', o: ['einen Fischladen am Hafen', 'ein Café', 'einen Bäcker'], a: 0, w: 'einen guten Fischladen am Hafen.' },
        { s: 'Wann kommt sie zu Hause an?', o: ['um Mitternacht', 'um zehn', 'am Nachmittag'], a: 0, w: 'Erst um Mitternacht.' }
      ] },
    { id: 'h2', titel: 'Der Umzug', ar: 'الانتقال إلى شقة جديدة', niveau: 'B1', stimme: 'm',
      saetze: [
        'Nächsten Monat **ziehe** ich nach Hannover **um**.',
        'Ich habe schon einen Mietvertrag **unterschrieben**.',
        'Mein Bruder **hilft** mir und **bringt** einen großen Transporter **mit**.',
        'Ich muss noch viele Kisten **einpacken** und alte Sachen **wegwerfen**.',
        'Meine alte Wohnung **übergebe** ich am 30. an den Vermieter.',
        'Dann **bekomme** ich hoffentlich meine Kaution **zurück**.',
        'Ich habe vergessen, die neue Adresse bei der Post **anzugeben**.',
        'Das **erledige** ich morgen, bevor ich es wieder **vergesse**.'
      ],
      fragen: [
        { s: 'Wohin zieht er um?', o: ['nach Hannover', 'nach Berlin', 'nach Kairo'], a: 0, w: 'nach Hannover.' },
        { s: 'Was bringt sein Bruder mit?', o: ['einen Transporter', 'Kisten', 'Essen'], a: 0, w: 'einen großen Transporter.' },
        { s: 'Was hofft er zurückzubekommen?', o: ['die Kaution', 'den Schlüssel', 'den Vertrag'], a: 0, w: 'meine Kaution zurück.' },
        { s: 'Was hat er vergessen?', o: ['die neue Adresse bei der Post anzugeben', 'den Vertrag zu unterschreiben', 'den Vermieter anzurufen'], a: 0, w: 'die neue Adresse … anzugeben.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich ___ dich später ___. (anrufen)', o: ['rufe … an', 'anrufe … –', 'rufe … –'], a: 0, w: 'trennbar.' },
    { typ: 'mc', s: 'Wir ___ unsere Tante. (besuchen)', o: ['besuchen', 'suchen … be', 'besucht'], a: 0, w: 'untrennbar.' },
    { typ: 'mc', s: 'Partizip II von „einkaufen“:', o: ['eingekauft', 'geeinkauft', 'einkaufen'], a: 0, w: 'ein-ge-kauft.' },
    { typ: 'mc', s: 'Partizip II von „verstehen“:', o: ['verstanden', 'geverstanden', 'verstehen'], a: 0, w: 'ohne ge-.' },
    { typ: 'mc', s: 'zu-Infinitiv von „aufräumen“:', o: ['aufzuräumen', 'zu aufräumen', 'aufräumenzu'], a: 0, w: 'auf-zu-räumen.' },
    { typ: 'mc', s: 'Welches Präfix ist untrennbar?', o: ['ver-', 'an-', 'mit-'], a: 0, w: 'ver-.' },
    { typ: 'mc', s: 'Welches Präfix ist trennbar?', o: ['zurück-', 'be-', 'ent-'], a: 0, w: 'zurück-.' },
    { typ: 'mc', s: '…, weil der Kurs um neun ___.', o: ['anfängt', 'fängt an', 'an fängt'], a: 0, w: 'Nebensatz ← zusammen.' },
    { typ: 'mc', s: 'Bitte ___ Sie hier. (unterschreiben)', o: ['unterschreiben', 'schreiben … unter', 'unterschreibt'], a: 0, w: 'untrennbar.' },
    { typ: 'mc', s: 'In Kassel ___ wir ___. (umsteigen)', o: ['steigen … um', 'umsteigen … –', 'umsteigt … –'], a: 0, w: 'trennbar.' },
    { typ: 'mc', s: 'Ich habe den Satz ___. (wiederholen)', o: ['wiederholt', 'wiedergeholt', 'gewiederholt'], a: 0, w: 'untrennbar.' },
    { typ: 'mc', s: '___ mich bitte morgen ___! (abholen)', o: ['Hol … ab', 'Abhol … –', 'Holab … –'], a: 0, w: 'Imperativ: Hol mich ab!' },
    { typ: 'luecke', s: 'Der Bus ist schon ___. (abfahren)', a: ['abgefahren'], w: 'ab-ge-fahren.' },
    { typ: 'luecke', s: 'Ich habe das Geld ___. (bekommen)', a: ['bekommen'], w: 'ohne ge-.' },
    { typ: 'luecke', s: 'Wir sehen abends ___.', a: ['fern'], w: 'fernsehen.' },
    { typ: 'luecke', s: 'Er hat die Regel gut ___. (erklären)', a: ['erklärt'], w: 'ohne ge-.' },
    { typ: 'luecke', s: 'Ich hoffe, dich bald ___. (wiedersehen)', a: ['wiederzusehen'], w: 'wieder-zu-sehen.' },
    { typ: 'luecke', s: 'Das Fest findet im Garten ___.', a: ['statt'], w: 'stattfinden.' },
    { typ: 'luecke', s: 'Ich habe meinen Schlüssel ___. (vergessen)', a: ['vergessen'], w: 'ohne ge-.' },
    { typ: 'luecke', s: 'Wir haben am Kurs ___. (teilnehmen)', a: ['teilgenommen'], w: 'teil-ge-nommen.' }
  ]
};
