/* Grammatiktrainer – Modul Passiv 1 (B1, Einheit 57)
   Vorgangspassiv Präsens und Präteritum, von + Dativ, durch (B2), man-Sätze */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['passiv-1'] = {
  id: 'passiv-1', titel: 'Passiv 1: Präsens und Präteritum', ar: 'المبني للمجهول 1', niveau: 'B1',
  intro: 'في المبني للمجهول (Passiv) نركّز على الفعل أو على ما يحدث، وليس على الشخص الذي يقوم به. نكوّنه بـ werden في المكان الثاني والتصريف الثالث (Partizip II) في آخر الجملة. في هذه الوحدة تتعلّم Präsens و Präteritum.',
  tabVerben: ['🔤', 'التصريف الثالث'],
  tabPraep: ['🔗', 'von و durch'],
  verbenTitel: 'Wichtige Verben im Passiv',
  verbenAr: 'أفعال نستخدمها كثيرًا في المبني للمجهول',
  verbenText: 'في العمود الثالث التصريف الثالث (Partizip II). فقط الأفعال التي تأخذ مفعولًا به في Akkusativ تكوّن Passiv بسهولة.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Wer macht es? von und durch',
  praepAr: 'كيف نذكر الفاعل؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى جمل المبني للمجهول المكتوبة بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Aktiv und Passiv', ar: 'المبني للمعلوم والمبني للمجهول', svg: 'passiv',
      text: 'في Aktiv نقول من يفعل الشيء. في Passiv يصبح المفعول به (Akkusativ) فاعلًا (Nominativ)، والفعل werden يتصرّف معه.',
      bsp: [['Aktiv: Der Mechaniker **repariert** das Auto.', 'الميكانيكي يصلح السيارة.'],
            ['Passiv: Das Auto **wird repariert**.', 'السيارة تُصلَح.'],
            ['Passiv: Das Auto **wird** vom Mechaniker **repariert**.', 'السيارة تُصلَح من قِبل الميكانيكي.']] },
    { titel: 'Passiv Präsens', ar: 'المبني للمجهول في المضارع', svg: '',
      text: 'نستخدم werden في Präsens في المكان الثاني، والتصريف الثالث في آخر الجملة.',
      bsp: [['Hier **wird** Deutsch **gesprochen**.', 'هنا يُتكلَّم بالألمانية.'],
            ['Die Briefe **werden** morgens **verteilt**.', 'الرسائل تُوزَّع صباحًا.'],
            ['In Ägypten **wird** viel Tee **getrunken**.', 'في مصر يُشرب الشاي كثيرًا.']] },
    { titel: 'Passiv Präteritum', ar: 'المبني للمجهول في الماضي', svg: '',
      text: 'في Präteritum نستخدم wurde بدلًا من wird. نستخدمه كثيرًا في الأخبار والتقارير والتاريخ.',
      bsp: [['Die Pyramiden **wurden** vor über 4000 Jahren **gebaut**.', 'الأهرامات بُنيت قبل أكثر من 4000 سنة.'],
            ['Das Paket **wurde** gestern **geliefert**.', 'الطرد سُلِّم أمس.'],
            ['Wir **wurden** zum Essen **eingeladen**.', 'دُعينا إلى الطعام.']] },
    { titel: 'von + Dativ', ar: 'من قِبل', svg: '',
      text: 'إذا أردنا أن نذكر الشخص الذي يقوم بالفعل نستخدم von مع Dativ. وغالبًا لا نذكره لأنه غير مهم أو غير معروف.',
      bsp: [['Der Patient **wird** **vom** Arzt **untersucht**.', 'المريض يُفحَص من قِبل الطبيب.'],
            ['Das Essen **wurde** **von** meiner Mutter **gekocht**.', 'الطعام طبخته أمّي.'],
            ['Die Kinder **werden** **von** der Lehrerin **abgeholt**.', 'الأطفال تأخذهم المعلّمة.']] },
    { titel: 'Passiv ohne Subjekt', ar: 'المبني للمجهول بدون فاعل', svg: '',
      text: 'أحيانًا لا يوجد فاعل، فنبدأ الجملة بـ es أو بكلمة أخرى. إذا جاءت كلمة أخرى في البداية تختفي es.',
      bsp: [['**Es wird** viel **gelacht**.', 'هناك ضحك كثير.'],
            ['Am Sonntag **wird** nicht **gearbeitet**.', 'يوم الأحد لا يُعمَل.'],
            ['Bei uns **wird** abends lange **gefeiert**.', 'عندنا يحتفلون مساءً لوقت طويل.']] },
    { titel: 'man oder Passiv?', ar: 'man أم المبني للمجهول؟', svg: '',
      text: 'الجملة مع man معناها قريب جدًّا من Passiv. في الكلام نستخدم man كثيرًا، وفي الكتابة الرسميّة نستخدم Passiv.',
      bsp: [['**Man** repariert die Straße.', 'يصلحون الشارع.'],
            ['Die Straße **wird repariert**.', 'الشارع يُصلَح.'],
            ['**Man** schrieb früher Briefe. = Früher **wurden** Briefe **geschrieben**.', 'في الماضي كانوا يكتبون رسائل.']] },
    { titel: 'durch (B2)', ar: 'بواسطة', svg: '',
      text: 'إذا كان السبب شيئًا أو حدثًا، وليس شخصًا يقوم بالفعل، نستخدم أحيانًا durch مع Akkusativ. هذا الاستخدام مستواه B2.',
      bsp: [['Das Haus **wurde** **durch** ein Feuer **zerstört**.', 'البيت دُمِّر بسبب حريق.'],
            ['Die Stadt **wird** **durch** den Fluss **geteilt**.', 'المدينة يقسمها النهر.']] }
  ],

  tabellen: [
    { titel: 'werden + Partizip II', ar: 'تصريف werden',
      kopf: ['Person', 'Präsens', 'Präteritum'],
      zeilen: [['ich', '**werde** gefragt', '**wurde** gefragt'], ['du', '**wirst** gefragt', '**wurdest** gefragt'], ['er / sie / es', '**wird** gefragt', '**wurde** gefragt'], ['wir', '**werden** gefragt', '**wurden** gefragt'], ['ihr', '**werdet** gefragt', '**wurdet** gefragt'], ['sie / Sie', '**werden** gefragt', '**wurden** gefragt']] },
    { titel: 'Vom Aktiv zum Passiv', ar: 'من المبني للمعلوم إلى المبني للمجهول',
      kopf: ['', 'Aktiv', 'Passiv'],
      zeilen: [['Präsens', 'Die Firma **baut** ein Haus.', 'Ein Haus **wird gebaut**.'], ['Präteritum', 'Die Firma **baute** ein Haus.', 'Ein Haus **wurde gebaut**.'], ['Akkusativ → Nominativ', 'Er fragt **den** Lehrer.', '**Der** Lehrer wird gefragt.'], ['Subjekt → von + Dativ', '**Der Arzt** untersucht ihn.', 'Er wird **vom Arzt** untersucht.']] },
    { titel: 'Satzbau', ar: 'ترتيب الجملة',
      kopf: ['Position 1', 'Position 2', 'Mittelfeld', 'Ende'],
      zeilen: [['Das Auto', '**wird**', 'heute', '**repariert**.'], ['Heute', '**wird**', 'das Auto', '**repariert**.'], ['Die Pyramiden', '**wurden**', 'vor langer Zeit', '**gebaut**.']] }
  ],

  // [Infinitiv, Arabisch, Partizip II, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['machen', 'يعمل', 'gemacht', 'Das Frühstück **wird** um acht **gemacht**.', 'الفطور يُحضَّر في الثامنة.'],
      ['kaufen', 'يشتري', 'gekauft', 'Brot **wird** jeden Tag **gekauft**.', 'الخبز يُشترى كل يوم.'],
      ['sprechen', 'يتكلّم', 'gesprochen', 'Hier **wird** Arabisch **gesprochen**.', 'هنا يُتكلَّم بالعربية.'],
      ['trinken', 'يشرب', 'getrunken', 'Viel Tee **wird getrunken**.', 'يُشرب شاي كثير.'],
      ['essen', 'يأكل', 'gegessen', 'Um eins **wird gegessen**.', 'في الواحدة نأكل.'],
      ['öffnen', 'يفتح', 'geöffnet', 'Die Tür **wird** um neun **geöffnet**.', 'الباب يُفتح في التاسعة.'],
      ['schließen', 'يغلق', 'geschlossen', 'Das Geschäft **wird** um acht **geschlossen**.', 'المحل يُغلق في الثامنة.'],
      ['fragen', 'يسأل', 'gefragt', 'Ich **werde** oft **gefragt**.', 'أُسأل كثيرًا.']
    ],
    a2: [
      ['bauen', 'يبني', 'gebaut', 'Eine neue Schule **wird gebaut**.', 'مدرسة جديدة تُبنى.'],
      ['reparieren', 'يصلح', 'repariert', 'Mein Handy **wird repariert**.', 'هاتفي يُصلَح.'],
      ['putzen', 'ينظّف', 'geputzt', 'Die Fenster **werden geputzt**.', 'النوافذ تُنظَّف.'],
      ['kochen', 'يطبخ', 'gekocht', 'Der Reis **wird gekocht**.', 'الأرز يُطبخ.'],
      ['schreiben', 'يكتب', 'geschrieben', 'Der Brief **wurde** gestern **geschrieben**.', 'الرسالة كُتبت أمس.'],
      ['einladen', 'يدعو', 'eingeladen', 'Wir **wurden** zur Hochzeit **eingeladen**.', 'دُعينا إلى العرس.'],
      ['abholen', 'يأخذ / يستلم', 'abgeholt', 'Die Kinder **werden abgeholt**.', 'الأطفال يُؤخذون من المدرسة.'],
      ['waschen', 'يغسل', 'gewaschen', 'Die Wäsche **wird gewaschen**.', 'الغسيل يُغسَل.'],
      ['bezahlen', 'يدفع', 'bezahlt', 'Die Rechnung **wurde bezahlt**.', 'الفاتورة دُفعت.'],
      ['verkaufen', 'يبيع', 'verkauft', 'Das Auto **wurde verkauft**.', 'السيارة بِيعت.'],
      ['backen', 'يخبز', 'gebacken', 'Das Brot **wird** frisch **gebacken**.', 'الخبز يُخبز طازجًا.']
    ],
    b1: [
      ['untersuchen', 'يفحص', 'untersucht', 'Der Patient **wird untersucht**.', 'المريض يُفحَص.'],
      ['operieren', 'يجري عملية', 'operiert', 'Mein Vater **wurde operiert**.', 'أبي أُجريت له عملية.'],
      ['liefern', 'يسلّم / يوصّل', 'geliefert', 'Die Möbel **werden** morgen **geliefert**.', 'الأثاث سيُوصَّل غدًا.'],
      ['verteilen', 'يوزّع', 'verteilt', 'Die Post **wird verteilt**.', 'البريد يُوزَّع.'],
      ['erfinden', 'يخترع', 'erfunden', 'Das Telefon **wurde** 1876 **erfunden**.', 'الهاتف اختُرع عام 1876.'],
      ['entdecken', 'يكتشف', 'entdeckt', 'Das Grab **wurde** 1922 **entdeckt**.', 'المقبرة اكتُشفت عام 1922.'],
      ['gründen', 'يؤسّس', 'gegründet', 'Die Firma **wurde** 1990 **gegründet**.', 'الشركة تأسّست عام 1990.'],
      ['herstellen', 'يصنع / ينتج', 'hergestellt', 'Hier **werden** Autos **hergestellt**.', 'هنا تُصنع السيارات.'],
      ['produzieren', 'ينتج', 'produziert', 'Baumwolle **wird** in Ägypten **produziert**.', 'القطن يُنتَج في مصر.'],
      ['renovieren', 'يجدّد', 'renoviert', 'Die Wohnung **wird renoviert**.', 'الشقة تُجدَّد.'],
      ['bearbeiten', 'يعالج (طلبًا)', 'bearbeitet', 'Ihr Antrag **wird bearbeitet**.', 'طلبك قيد المعالجة.'],
      ['ausfüllen', 'يملأ', 'ausgefüllt', 'Das Formular **wird ausgefüllt**.', 'الاستمارة تُملأ.'],
      ['kontrollieren', 'يراقب / يفحص', 'kontrolliert', 'Die Fahrkarten **werden kontrolliert**.', 'التذاكر تُفحص.'],
      ['zerstören', 'يدمّر', 'zerstört', 'Die Brücke **wurde zerstört**.', 'الجسر دُمِّر.'],
      ['retten', 'ينقذ', 'gerettet', 'Der Mann **wurde gerettet**.', 'الرجل أُنقذ.'],
      ['wählen', 'ينتخب / يختار', 'gewählt', 'Der Bürgermeister **wurde** neu **gewählt**.', 'العمدة انتُخب من جديد.'],
      ['verletzen', 'يجرح', 'verletzt', 'Zwei Personen **wurden verletzt**.', 'شخصان أُصيبا.'],
      ['übersetzen', 'يترجم', 'übersetzt', 'Das Buch **wurde** ins Arabische **übersetzt**.', 'الكتاب تُرجم إلى العربية.'],
      ['benutzen', 'يستخدم', 'benutzt', 'Der Raum **wird** selten **benutzt**.', 'الغرفة نادرًا ما تُستخدم.'],
      ['bestellen', 'يطلب', 'bestellt', 'Das Essen **wurde** online **bestellt**.', 'الطعام طُلب عبر الإنترنت.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['von + Dativ', 'من قِبل (شخص)', 'Das Bild **wurde** **von** einem Kind **gemalt**.', 'الصورة رسمها طفل.', '👤', 'Person / Täter'],
    ['vom (= von dem)', 'من قِبل', 'Er **wird** **vom** Arzt **untersucht**.', 'يفحصه الطبيب.', '👤', 'maskulin / neutral'],
    ['von der', 'من قِبل', 'Wir **wurden** **von der** Lehrerin **gelobt**.', 'مدحتنا المعلّمة.', '👤', 'feminin'],
    ['von den', 'من قِبل', 'Das Fest **wird** **von den** Eltern **organisiert**.', 'الحفل ينظّمه الأهل.', '👥', 'Plural'],
    ['durch + Akkusativ', 'بسبب / بواسطة', 'Das Dorf **wurde** **durch** ein Erdbeben **zerstört**.', 'القرية دُمِّرت بسبب زلزال.', '⚡', 'Ursache (B2)']
  ],
  praepHinweis: 'غالبًا لا نذكر الفاعل في Passiv. نذكره فقط إذا كان مهمًّا.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Wähle die richtige Form von werden', ar: 'اختر صيغة werden', niveau: 'B1', items: [
      { s: 'Das Zimmer ___ jeden Tag geputzt.', o: ['wird', 'werden', 'wirst'], a: 0, w: 'das Zimmer ← wird.' },
      { s: 'Die Fenster ___ jeden Monat geputzt.', o: ['werden', 'wird', 'werdet'], a: 0, w: 'Plural ← werden.' },
      { s: 'Ich ___ oft nach meinem Heimatland gefragt.', o: ['werde', 'wird', 'wurde'], a: 0, w: 'ich ← werde (Präsens).' },
      { s: 'Du ___ am Telefon verlangt.', o: ['wirst', 'wird', 'werdest'], a: 0, w: 'du ← wirst.' },
      { s: 'Gestern ___ das Paket geliefert.', o: ['wurde', 'wird', 'wurden'], a: 0, w: 'gestern ← Präteritum wurde.' },
      { s: 'Die Pyramiden ___ vor langer Zeit gebaut.', o: ['wurden', 'wurde', 'werden'], a: 0, w: 'Plural Präteritum ← wurden.' },
      { s: 'Wir ___ letzte Woche zur Hochzeit eingeladen.', o: ['wurden', 'werden', 'wurde'], a: 0, w: 'wir ← wurden.' },
      { s: 'Ihr ___ morgen abgeholt.', o: ['werdet', 'werden', 'wird'], a: 0, w: 'ihr ← werdet.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze das Partizip II', ar: 'اكتب التصريف الثالث', niveau: 'B1', items: [
      { s: 'Das Auto wird ___. (reparieren)', a: ['repariert'], w: 'reparieren ← repariert.' },
      { s: 'Hier wird Deutsch ___. (sprechen)', a: ['gesprochen'], w: 'sprechen ← gesprochen.' },
      { s: 'Der Brief wurde gestern ___. (schreiben)', a: ['geschrieben'], w: 'schreiben ← geschrieben.' },
      { s: 'Die Kinder werden um vier ___. (abholen)', a: ['abgeholt'], w: 'abholen ← abgeholt.' },
      { s: 'Der Patient wird ___. (untersuchen)', a: ['untersucht'], w: 'untersuchen ← untersucht.' },
      { s: 'Wir wurden zum Essen ___. (einladen)', a: ['eingeladen'], w: 'einladen ← eingeladen.' },
      { s: 'Das Telefon wurde 1876 ___. (erfinden)', a: ['erfunden'], w: 'erfinden ← erfunden.' },
      { s: 'Die Möbel werden morgen ___. (liefern)', a: ['geliefert'], w: 'liefern ← geliefert.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'Aktiv oder Passiv?', ar: 'مبني للمعلوم أم للمجهول؟', niveau: 'B1',
      gruppen: ['Aktiv', 'Passiv'], items: [
      { s: 'Der Koch *macht* die Suppe.', a: 0, w: 'Aktiv.' },
      { s: 'Die Suppe *wird gemacht*.', a: 1, w: 'werden + Partizip II.' },
      { s: 'Er *wird* Arzt.', a: 0, w: 'werden + Nomen = Aktiv (B1: werden als Vollverb).' },
      { s: 'Er *wird operiert*.', a: 1, w: 'Passiv.' },
      { s: 'Wir *bauten* ein Haus.', a: 0, w: 'Aktiv Präteritum.' },
      { s: 'Ein Haus *wurde gebaut*.', a: 1, w: 'Passiv Präteritum.' },
      { s: 'Es *wird* kalt.', a: 0, w: 'werden + Adjektiv = Aktiv.' },
      { s: 'Es *wird gefeiert*.', a: 1, w: 'Passiv ohne Subjekt.' }
    ] },
    { id: 'u4', typ: 'luecke', titel: 'Bilde das Passiv Präsens', ar: 'حوّل إلى Passiv في المضارع', niveau: 'B1', items: [
      { s: 'Man kocht den Reis. → Der Reis ___.', a: ['wird gekocht'], w: 'wird + gekocht.' },
      { s: 'Man öffnet die Tür. → Die Tür ___.', a: ['wird geöffnet'], w: 'wird + geöffnet.' },
      { s: 'Man verkauft die Häuser. → Die Häuser ___.', a: ['werden verkauft'], w: 'Plural ← werden.' },
      { s: 'Man fragt mich. → Ich ___.', a: ['werde gefragt'], w: 'ich ← werde.' },
      { s: 'Man ruft dich an. → Du ___.', a: ['wirst angerufen'], w: 'du ← wirst angerufen.' },
      { s: 'Man trinkt viel Tee. → Viel Tee ___.', a: ['wird getrunken'], w: 'wird + getrunken.' }
    ] },
    { id: 'u5', typ: 'luecke', titel: 'Bilde das Passiv Präteritum', ar: 'حوّل إلى Passiv في الماضي', niveau: 'B1', items: [
      { s: 'Man baute die Brücke 1960. → Die Brücke ___ 1960 gebaut.', a: ['wurde'], w: 'Präteritum ← wurde.' },
      { s: 'Man reparierte die Autos. → Die Autos ___.', a: ['wurden repariert'], w: 'Plural ← wurden.' },
      { s: 'Man lud uns ein. → Wir ___.', a: ['wurden eingeladen'], w: 'wir ← wurden eingeladen.' },
      { s: 'Man gründete die Firma 2001. → Die Firma wurde 2001 ___.', a: ['gegründet'], w: 'gründen ← gegründet.' },
      { s: 'Man rettete den Hund. → Der Hund ___.', a: ['wurde gerettet'], w: 'wurde gerettet.' },
      { s: 'Man übersetzte das Buch. → Das Buch ___.', a: ['wurde übersetzt'], w: 'wurde übersetzt.' }
    ] },
    { id: 'u6', typ: 'satzbau', titel: 'Bilde Passivsätze', ar: 'رتّب الكلمات', niveau: 'B1', items: [
      { w: ['Das', 'Essen', 'wird', 'von', 'meiner', 'Mutter', 'gekocht'], p: '.', alt: [], ar: 'الطعام تطبخه أمّي.', g: 'werden … Partizip II am Ende.' },
      { w: ['In', 'Ägypten', 'wird', 'viel', 'Tee', 'getrunken'], p: '.', alt: [['Viel', 'Tee', 'wird', 'in', 'Ägypten', 'getrunken']], ar: 'في مصر يُشرب شاي كثير.', g: 'wird auf Position 2.' },
      { w: ['Die', 'Pyramiden', 'wurden', 'vor', '4500', 'Jahren', 'gebaut'], p: '.', alt: [], ar: 'الأهرامات بُنيت قبل 4500 سنة.', g: 'Präteritum.' },
      { w: ['Der', 'Patient', 'wird', 'vom', 'Arzt', 'untersucht'], p: '.', alt: [], ar: 'المريض يفحصه الطبيب.', g: 'vom = von dem.' },
      { w: ['Am', 'Sonntag', 'wird', 'nicht', 'gearbeitet'], p: '.', alt: [], ar: 'يوم الأحد لا يُعمَل.', g: 'ohne Subjekt.' },
      { w: ['Wann', 'wird', 'das', 'Paket', 'geliefert'], p: '?', alt: [], ar: 'متى يُسلَّم الطرد؟', g: 'W-Frage.' }
    ] },
    { id: 'u7', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Die Briefe wird morgens verteilt.', f: 2, k: 'werden', w: 'Plural ← werden.' },
      { s: 'Das Auto wird von der Mechaniker repariert.', f: 4, k: 'dem', w: 'der Mechaniker ← von dem (vom).' },
      { s: 'Das Haus wurde 1950 gebaut von meinem Opa.', f: 4, k: 'von', w: 'Partizip II ans Ende: Das Haus wurde 1950 von meinem Opa gebaut.' },
      { s: 'Gestern wird das Paket geliefert.', f: 1, k: 'wurde', w: 'gestern ← Präteritum.' },
      { s: 'Der Mann wurde schnell geretten.', f: 4, k: 'gerettet.', w: 'retten ← gerettet.' },
      { s: 'Ich wurdest zum Fest eingeladen.', f: 1, k: 'wurde', w: 'ich ← wurde.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'von oder durch?', ar: 'von أم durch؟', niveau: 'B1', items: [
      { s: 'Das Bild wurde ___ einem bekannten Maler gemalt.', o: ['von', 'durch', 'mit'], a: 0, w: 'Person ← von.' },
      { s: 'Der Brief wurde ___ der Sekretärin geschrieben.', o: ['von', 'durch', 'bei'], a: 0, w: 'Person ← von.' },
      { s: 'Die Stadt wurde ___ ein Erdbeben zerstört. (B2)', o: ['durch', 'von', 'mit'], a: 0, w: 'Ursache ← durch + Akk.' },
      { s: 'Der Kuchen wird ___ Oma gebacken.', o: ['von', 'durch', 'zu'], a: 0, w: 'Person ← von.' },
      { s: 'Die Kinder werden ___ Lehrer abgeholt.', o: ['vom', 'von', 'von den'], a: 0, w: 'der Lehrer ← vom.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Wie wird Brot gemacht?', ar: 'كيف يُصنع الخبز؟', niveau: 'B1', stimme: 'm',
      saetze: [
        'In unserer Bäckerei **wird** schon um drei Uhr nachts **gearbeitet**.',
        'Zuerst **wird** das Mehl mit Wasser, Salz und Hefe **gemischt**.',
        'Dann **wird** der Teig eine Stunde in Ruhe **gelassen**.',
        'Danach **werden** kleine Brote **geformt**.',
        'Die Brote **werden** etwa dreißig Minuten im Ofen **gebacken**.',
        'Um sechs Uhr **wird** das Geschäft **geöffnet**.',
        'Früher **wurde** das ganze Brot mit der Hand **gemacht**.',
        'Heute **werden** wir von Maschinen **unterstützt**.'
      ],
      fragen: [
        { s: 'Wann beginnt die Arbeit in der Bäckerei?', o: ['um drei Uhr nachts', 'um sechs Uhr', 'um Mitternacht'], a: 0, w: 'um drei Uhr nachts.' },
        { s: 'Was wird mit dem Mehl gemischt?', o: ['Wasser, Salz und Hefe', 'Milch und Zucker', 'Eier und Butter'], a: 0, w: 'Wasser, Salz und Hefe.' },
        { s: 'Wie lange werden die Brote gebacken?', o: ['etwa dreißig Minuten', 'eine Stunde', 'zehn Minuten'], a: 0, w: 'etwa dreißig Minuten.' },
        { s: 'Wie wurde das Brot früher gemacht?', o: ['mit der Hand', 'mit Maschinen', 'in der Fabrik'], a: 0, w: 'mit der Hand.' }
      ] },
    { id: 'h2', titel: 'Nachrichten aus der Stadt', ar: 'أخبار المدينة', niveau: 'B1', stimme: 'w',
      saetze: [
        'Und nun die Nachrichten aus Hannover.',
        'Gestern Abend **wurde** in der Innenstadt ein neues Kulturzentrum **eröffnet**.',
        'Das Gebäude **wurde** in nur zwei Jahren **gebaut**.',
        'Es **wurde** von einer jungen Architektin **geplant**.',
        'Im Zentrum **werden** Sprachkurse und Konzerte **angeboten**.',
        'Außerdem **wird** jeden Freitag ein internationaler Kochabend **organisiert**.',
        'Auf der Hauptstraße **wurden** am Morgen zwei Radfahrer leicht **verletzt**.',
        'Sie **wurden** sofort ins Krankenhaus **gebracht**.'
      ],
      fragen: [
        { s: 'Was wurde gestern eröffnet?', o: ['ein Kulturzentrum', 'ein Krankenhaus', 'eine Schule'], a: 0, w: 'ein neues Kulturzentrum.' },
        { s: 'Wer hat das Gebäude geplant?', o: ['eine junge Architektin', 'die Stadt', 'ein Lehrer'], a: 0, w: 'von einer jungen Architektin.' },
        { s: 'Was wird jeden Freitag organisiert?', o: ['ein Kochabend', 'ein Konzert', 'ein Sprachkurs'], a: 0, w: 'ein internationaler Kochabend.' },
        { s: 'Was passierte mit den Radfahrern?', o: ['Sie wurden leicht verletzt.', 'Sie wurden festgenommen.', 'Sie wurden schwer verletzt.'], a: 0, w: 'leicht verletzt.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Das Auto ___ repariert.', o: ['wird', 'werden', 'wirst'], a: 0, w: 'Singular ← wird.' },
    { typ: 'mc', s: 'Die Häuser ___ 1990 gebaut.', o: ['wurden', 'wurde', 'werden'], a: 0, w: '1990 + Plural ← wurden.' },
    { typ: 'mc', s: 'Hier wird Deutsch ___.', o: ['gesprochen', 'sprechen', 'gesprecht'], a: 0, w: 'Partizip II.' },
    { typ: 'mc', s: 'Der Patient wird ___ Ärztin untersucht.', o: ['von der', 'vom', 'durch die'], a: 0, w: 'die Ärztin ← von der.' },
    { typ: 'mc', s: 'Ich ___ gestern zum Essen eingeladen.', o: ['wurde', 'werde', 'wurdest'], a: 0, w: 'gestern + ich ← wurde.' },
    { typ: 'mc', s: 'Welcher Satz ist Passiv?', o: ['Das Fenster wird geöffnet.', 'Er wird Lehrer.', 'Es wird dunkel.'], a: 0, w: 'werden + Partizip II.' },
    { typ: 'mc', s: 'Man kauft Brot. = Brot ___ gekauft.', o: ['wird', 'werden', 'wurde'], a: 0, w: 'Präsens ← wird.' },
    { typ: 'mc', s: 'Am Sonntag ___ nicht gearbeitet.', o: ['wird', 'werden', 'ist'], a: 0, w: 'ohne Subjekt ← wird.' },
    { typ: 'mc', s: 'Das Grab wurde 1922 ___.', o: ['entdeckt', 'entdecken', 'geentdeckt'], a: 0, w: 'entdecken ← entdeckt.' },
    { typ: 'mc', s: 'Du ___ am Bahnhof abgeholt.', o: ['wirst', 'wird', 'werdest'], a: 0, w: 'du ← wirst.' },
    { typ: 'mc', s: 'Das Dorf wurde ___ ein Feuer zerstört. (B2)', o: ['durch', 'von', 'mit'], a: 0, w: 'Ursache ← durch.' },
    { typ: 'mc', s: 'Wir ___ morgen abgeholt.', o: ['werden', 'wurden', 'wird'], a: 0, w: 'morgen + wir ← werden.' },
    { typ: 'luecke', s: 'Der Brief ___ gestern geschrieben.', a: ['wurde'], w: 'gestern ← wurde.' },
    { typ: 'luecke', s: 'Die Kinder ___ jeden Tag abgeholt.', a: ['werden'], w: 'Plural ← werden.' },
    { typ: 'luecke', s: 'Das Formular wird ___. (ausfüllen)', a: ['ausgefüllt'], w: 'ausfüllen ← ausgefüllt.' },
    { typ: 'luecke', s: 'Die Firma wurde 2005 ___. (gründen)', a: ['gegründet'], w: 'gründen ← gegründet.' },
    { typ: 'luecke', s: 'Das Bild wurde ___ meinem Sohn gemalt.', a: ['von'], w: 'Person ← von.' },
    { typ: 'luecke', s: 'Ihr ___ heute abgeholt.', a: ['werdet'], w: 'ihr ← werdet.' },
    { typ: 'luecke', s: 'Die Fenster werden ___. (putzen)', a: ['geputzt'], w: 'putzen ← geputzt.' },
    { typ: 'luecke', s: 'Mein Vater ___ letzte Woche operiert.', a: ['wurde'], w: 'letzte Woche ← wurde.' }
  ]
};
