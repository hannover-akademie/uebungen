/* Grammatiktrainer – Modul Wörter im Satz 1 (A1–B1, Einheit 11)
   Verb auf Position 2, Inversion, Satzklammer (alle Typen), Position 0, Satzarten im Überblick, Nebensatz (Ausblick) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['satzstellung-1'] = {
  id: 'satzstellung-1', titel: 'Wörter im Satz 1: Das Verb', ar: 'ترتيب الكلمات 1: موقع الفعل', niveau: 'A1–B1',
  intro: 'أهم قاعدة في الجملة الألمانية: الفعل المصرّف يقف في المكان الثاني. وفي المكان الأول يمكن أن يأتي الفاعل أو الزمن أو المكان أو المفعول به. وإذا كان للفعل جزء ثانٍ، فإنه يذهب إلى آخر الجملة. ستتعلّم هنا موقع الفعل في كل أنواع الجمل.',
  tabVerben: ['🧱', 'أنواع القوس'],
  tabPraep: ['🔗', 'المكان صفر'],
  verbenTitel: 'Die Satzklammer',
  verbenAr: 'كل أنواع القوس في الجملة',
  verbenText: 'في العمود الثالث: الجزء الأول في المكان الثاني، والجزء الثاني في الآخر.',
  verbenSuche: 'Beispiel suchen … · ابحث عن مثال',
  praepTitel: 'Konnektoren auf Position 0',
  praepAr: 'أدوات ربط لا تغيّر الترتيب',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. الأفعال المصرّفة والأجزاء الثانية بخط عريض. ثم أجب عن الأسئلة. يمكنك إخفاء النص لتتدرّب على الفهم بالسمع فقط.',

  erklaerung: [
    { titel: 'Das Verb auf Position 2', ar: 'الفعل في المكان الثاني', svg: 'satz-felder',
      text: 'في الجملة الخبرية يقف الفعل المصرّف دائمًا في المكان الثاني. وإذا كان للفعل جزء ثانٍ، مثل المصدر أو التصريف الثالث أو السابقة، فإنه يذهب إلى آخر الجملة كما في الرسم.',
      bsp: [['Ich **wohne** seit zwei Jahren in Hannover.', 'أسكن في هانوفر منذ سنتين.'],
            ['Meine Schwester **arbeitet** in einem Krankenhaus.', 'أختي تعمل في مستشفى.'],
            ['Wir **haben** gestern lange **gearbeitet**.', 'عملنا أمس طويلًا.']] },
    { titel: 'Position 1 ist frei', ar: 'المكان الأول حرّ', svg: '',
      text: 'في المكان الأول يمكن أن يأتي الفاعل أو الزمن أو المكان أو المفعول به، أو أي جزء نريد أن نبرزه. والمكان الأول قد يكون كلمة واحدة أو مجموعة كلمات.',
      bsp: [['**Am Wochenende** besuche ich meine Eltern.', 'في نهاية الأسبوع أزور والديّ.'],
            ['**In unserer Straße** gibt es eine Bäckerei.', 'في شارعنا يوجد مخبز.'],
            ['**Den Film** kenne ich schon.', 'هذا الفيلم أعرفه بالفعل.']] },
    { titel: 'Subjekt nach dem Verb', ar: 'الفاعل بعد الفعل', svg: '',
      text: 'إذا لم يكن الفاعل في المكان الأول، فإنه يأتي مباشرة بعد الفعل في المكان الثالث غالبًا. والفعل يبقى في المكان الثاني دائمًا. وهذا خطأ شائع جدًا: لا نقول «Heute ich gehe».',
      bsp: [['Heute **gehe ich** zum Arzt. (nicht: Heute ich gehe)', 'اليوم أذهب إلى الطبيب.'],
            ['Morgen **hat mein Sohn** Geburtstag.', 'غدًا عيد ميلاد ابني.'],
            ['Um acht Uhr **beginnt der Kurs**.', 'الساعة الثامنة تبدأ الدورة.']] },
    { titel: 'Die Satzklammer', ar: 'القوس', svg: '',
      text: 'الفعل المصرّف والجزء الثاني يكوّنان معًا قوسًا حول بقية الجملة. وهذا يحدث مع الأفعال الناقصة والأفعال المنفصلة والـ Perfekt والمستقبل والمبني للمجهول. والقائمة الكاملة في قسم «أنواع القوس».',
      bsp: [['Ich **kann** heute leider nicht **kommen**.', 'لا أستطيع للأسف أن آتي اليوم.'],
            ['Der Zug **kommt** um 10 Uhr in Köln **an**.', 'القطار يصل إلى كولونيا الساعة العاشرة.'],
            ['Wir **sind** am Sonntag nach Hamburg **gefahren**.', 'سافرنا يوم الأحد إلى هامبورغ.']] },
    { titel: 'Fragen und Imperativ', ar: 'السؤال والأمر', svg: '',
      text: 'في سؤال أداة الاستفهام يبقى الفعل في المكان الثاني. أما في سؤال نعم / لا وفي صيغة الأمر فيقف الفعل في المكان الأول. والقوس يبقى في كل الحالات.',
      bsp: [['Wann **fährst** du nach Hause?', 'متى تسافر إلى البيت؟'],
            ['**Hast** du die Hausaufgaben **gemacht**?', 'هل عملت الواجبات؟'],
            ['**Ruf** mich bitte morgen **an**!', 'اتصل بي غدًا من فضلك!']] },
    { titel: 'Position 0: und, aber, oder …', ar: 'أدوات ربط في المكان صفر (A1–A2)', svg: '',
      text: 'بعض أدوات الربط لا تأخذ مكانًا في الجملة، أي تقف في المكان صفر. بعدها تبدأ جملة عادية: المكان الأول ثم الفعل. والقائمة الكاملة في قسم «المكان صفر».',
      bsp: [['Ich bin müde, **aber** ich **muss** noch lernen.', 'أنا متعب، لكن يجب أن أذاكر بعد.'],
            ['Wir bleiben zu Hause, **denn** es **regnet**.', 'نبقى في البيت لأنها تمطر.'],
            ['Er trinkt Tee **und** sie **trinkt** Kaffee.', 'هو يشرب الشاي وهي تشرب القهوة.']] },
    { titel: 'Position 1: deshalb, trotzdem …', ar: 'ظروف في المكان الأول (A2)', svg: '',
      text: 'أما بعض الكلمات مثل deshalb و dann فتأخذ المكان الأول بنفسها، فيأتي الفعل بعدها مباشرة، ثم الفاعل. والتفاصيل في الدرس 41.',
      bsp: [['Es regnet, **deshalb bleiben** wir zu Hause.', 'إنها تمطر، لذلك نبقى في البيت.'],
            ['Ich frühstücke, **dann fahre** ich zur Arbeit.', 'أتناول الفطور، ثم أذهب إلى العمل.'],
            ['Er ist krank, **trotzdem geht** er zur Arbeit.', 'هو مريض، ومع ذلك يذهب إلى العمل.']] },
    { titel: 'Im Nebensatz: Verb am Ende', ar: 'في الجملة الفرعية: الفعل في الآخر (A2–B1)', svg: '',
      text: 'في الجملة الفرعية، بعد أدوات مثل weil، يذهب الفعل المصرّف إلى آخر الجملة. وإذا جاءت الجملة الفرعية أولًا، فإنها تأخذ المكان الأول، ويأتي بعدها فعل الجملة الرئيسية مباشرة. والتفاصيل في الدرس 42.',
      bsp: [['Ich lerne Deutsch, weil ich hier **arbeiten möchte**.', 'أتعلّم الألمانية لأنني أريد أن أعمل هنا.'],
            ['Ich glaube, dass er heute **kommt**.', 'أظن أنه سيأتي اليوم.'],
            ['Wenn ich Zeit habe, **komme** ich.', 'إذا كان عندي وقت، سآتي.']] }
  ],

  tabellen: [
    { titel: 'Der Hauptsatz', ar: 'الجملة الرئيسية',
      kopf: ['Position 1', 'Position 2', 'Mitte', 'Ende'],
      zeilen: [['Ich', 'koche', 'heute Reis.', ''], ['Heute', 'koche', 'ich Reis.', ''], ['Reis', 'koche', 'ich heute.', ''], ['Ich', 'möchte', 'heute Reis', 'kochen.'], ['Heute', 'habe', 'ich Reis', 'gekocht.'], ['Ich', 'kaufe', 'heute im Supermarkt', 'ein.']],
      hinweis: 'الجملة الثالثة صحيحة، لكننا نستخدمها فقط عندما نريد إبراز المفعول به.' },
    { titel: 'Satzarten im Überblick', ar: 'موقع الفعل في كل نوع',
      kopf: ['Satzart', 'Verb', 'Beispiel', 'Niveau'],
      zeilen: [['Aussagesatz', 'Position 2', 'Ich komme morgen.', 'A1'], ['W-Frage', 'Position 2', 'Wann kommst du?', 'A1'], ['Ja/Nein-Frage', 'Position 1', 'Kommst du morgen?', 'A1'], ['Imperativ', 'Position 1', 'Komm morgen!', 'A1'],
               ['nach und, aber, oder, denn', 'Position 2', '…, aber ich komme morgen.', 'A1–A2'], ['nach deshalb, trotzdem', 'Position 2 (direkt danach)', '…, deshalb komme ich morgen.', 'A2'], ['Nebensatz', 'Ende', '…, weil ich morgen komme.', 'A2'], ['Hauptsatz nach Nebensatz', 'Position 1', 'Wenn ich Zeit habe, komme ich.', 'A2–B1']] },
    { titel: 'Typische Fehler', ar: 'أخطاء شائعة عند المتعلّمين العرب',
      kopf: ['falsch', 'richtig', 'Regel'],
      zeilen: [['Heute ich gehe zum Arzt.', 'Heute gehe ich zum Arzt.', 'الفعل في المكان الثاني'], ['Ich kann sprechen Deutsch.', 'Ich kann Deutsch sprechen.', 'المصدر في الآخر'], ['Ich habe gekauft ein Auto.', 'Ich habe ein Auto gekauft.', 'التصريف الثالث في الآخر'],
               ['Ich aufstehe um 7.', 'Ich stehe um 7 auf.', 'السابقة في الآخر'], ['Deshalb ich bleibe zu Hause.', 'Deshalb bleibe ich zu Hause.', 'الفعل بعد deshalb'], ['…, weil ich bin krank.', '…, weil ich krank bin.', 'الفعل في آخر الجملة الفرعية']] },
    { titel: 'Ein Satz – viele Anfänge', ar: 'جملة واحدة وبدايات مختلفة',
      kopf: ['Position 1', 'Satz'],
      zeilen: [['Subjekt', 'Mein Bruder fliegt im Sommer mit seiner Familie nach Kairo.'], ['Zeit', 'Im Sommer fliegt mein Bruder mit seiner Familie nach Kairo.'], ['Ort (Ziel)', 'Nach Kairo fliegt mein Bruder im Sommer mit seiner Familie.'], ['Begleitung', 'Mit seiner Familie fliegt mein Bruder im Sommer nach Kairo.']],
      hinweis: 'الأكثر استخدامًا: الفاعل أو الزمن في المكان الأول.' }
  ],

  // [Typ, Arabisch, Position 2 … Ende, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['Modalverb + Infinitiv', 'الفعل الناقص + المصدر', 'kann … kommen', 'Ich **kann** heute nicht **kommen**.', 'لا أستطيع أن آتي اليوم.'],
      ['möchte + Infinitiv', 'يودّ + المصدر', 'möchte … bestellen', 'Wir **möchten** bitte **bestellen**.', 'نودّ أن نطلب من فضلك.'],
      ['trennbares Verb', 'فعل منفصل', 'rufe … an', 'Ich **rufe** dich morgen **an**.', 'سأتصل بك غدًا.'],
      ['Perfekt mit haben', 'Perfekt مع haben', 'habe … gekauft', 'Ich **habe** ein neues Handy **gekauft**.', 'اشتريت هاتفًا جديدًا.'],
      ['Perfekt mit sein', 'Perfekt مع sein', 'bin … gefahren', 'Wir **sind** mit dem Zug **gefahren**.', 'سافرنا بالقطار.'],
      ['Perfekt + trennbar', 'Perfekt مع فعل منفصل', 'habe … eingekauft', 'Ich **habe** schon **eingekauft**.', 'تسوّقت بالفعل.'],
      ['Modalverb + trennbar', 'فعل ناقص مع فعل منفصل', 'muss … aufstehen', 'Ich **muss** um sechs **aufstehen**.', 'يجب أن أستيقظ الساعة السادسة.'],
      ['Imperativ + trennbar', 'أمر مع فعل منفصل', 'Mach … zu', '**Mach** bitte die Tür **zu**!', 'أغلق الباب من فضلك!']
    ],
    a2: [
      ['werden + Infinitiv (Futur)', 'المستقبل', 'werde … besuchen', 'Ich **werde** dich bald **besuchen**.', 'سأزورك قريبًا.'],
      ['würde + Infinitiv', 'Konjunktiv II', 'würde … reisen', 'Ich **würde** gern um die Welt **reisen**.', 'أودّ أن أسافر حول العالم.'],
      ['Präteritum + trennbar', 'الماضي البسيط مع فعل منفصل', 'kam … an', 'Der Zug **kam** pünktlich **an**.', 'وصل القطار في الموعد.'],
      ['Verb + Infinitiv (gehen, lernen)', 'فعل + مصدر', 'gehe … einkaufen', 'Ich **gehe** am Samstag **einkaufen**.', 'أذهب للتسوّق يوم السبت.'],
      ['Reflexives Verb + Perfekt', 'فعل انعكاسي في Perfekt', 'habe … gefreut', 'Ich **habe** mich sehr **gefreut**.', 'فرحت كثيرًا.'],
      ['Verb + Präposition + Perfekt', 'فعل مع حرف جرّ في Perfekt', 'hat … gewartet', 'Er **hat** lange auf den Bus **gewartet**.', 'انتظر الباص طويلًا.']
    ],
    b1: [
      ['Passiv Präsens', 'المبني للمجهول', 'wird … repariert', 'Das Auto **wird** morgen **repariert**.', 'السيارة ستُصلَّح غدًا.'],
      ['Passiv Perfekt', 'المبني للمجهول في Perfekt', 'ist … gebaut worden', 'Die Brücke **ist** 2010 **gebaut worden**.', 'الجسر بُني عام 2010.'],
      ['Passiv mit Modalverb', 'المجهول مع فعل ناقص', 'muss … ausgefüllt werden', 'Das Formular **muss** bis Freitag **ausgefüllt werden**.', 'يجب ملء الاستمارة حتى الجمعة.'],
      ['Konjunktiv II Vergangenheit', 'Konjunktiv II في الماضي', 'hätte … gekauft', 'Ich **hätte** das Auto fast **gekauft**.', 'كنت سأشتري السيارة تقريبًا.'],
      ['Plusquamperfekt', 'الماضي الأسبق', 'hatte … gegessen', 'Wir **hatten** schon **gegessen**.', 'كنا قد أكلنا بالفعل.'],
      ['lassen + Infinitiv', 'lassen + مصدر', 'lasse … reparieren', 'Ich **lasse** mein Fahrrad **reparieren**.', 'أجعلهم يصلحون دراجتي.'],
      ['Futur + Modalverb', 'المستقبل مع فعل ناقص', 'werde … arbeiten müssen', 'Ich **werde** am Samstag **arbeiten müssen**.', 'سأضطر للعمل يوم السبت.']
    ]
  },

  // [Konnektor, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['und', 'و', 'Ich koche **und** mein Mann deckt den Tisch.', 'أنا أطبخ وزوجي يجهّز المائدة.', '', 'بدون فاصلة غالبًا.'],
    ['aber', 'لكن', 'Das Kleid ist schön, **aber** es ist teuer.', 'الفستان جميل، لكنه غالٍ.', '', 'مع فاصلة.'],
    ['oder', 'أو', 'Wir fahren mit dem Bus **oder** wir gehen zu Fuß.', 'نذهب بالباص أو نمشي.', '', 'بدون فاصلة غالبًا.'],
    ['denn', 'لأنّ', 'Ich gehe zum Arzt, **denn** ich habe Fieber.', 'أذهب إلى الطبيب لأن عندي حمّى.', '', 'مع فاصلة. الفعل في المكان الثاني، بخلاف weil.'],
    ['sondern', 'بل', 'Er kommt nicht heute, **sondern** er kommt morgen.', 'هو لا يأتي اليوم، بل غدًا.', '', 'بعد النفي فقط. (A2)'],
    ['doch (Konnektor)', 'لكن (أدبي)', 'Ich wollte anrufen, **doch** ich hatte keine Zeit.', 'أردت أن أتصل، لكن لم يكن عندي وقت.', '', 'B1'],
    ['ja, nein, doch', 'نعم، لا، بلى', '**Ja**, ich komme morgen.', 'نعم، سآتي غدًا.', '', 'كلمات الإجابة أيضًا في المكان صفر.'],
    ['also (Einleitung)', 'إذن', '**Also**, ich komme morgen um acht.', 'إذن، سآتي غدًا الساعة الثامنة.', '', 'مع فاصلة بعدها، في الكلام فقط.']
  ],
  praepHinweis: 'وسيلة للحفظ: «ADUSO» = aber, denn, und, sondern, oder. هذه الكلمات في المكان صفر، وبعدها الترتيب العادي.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Wo steht das Verb?', ar: 'اختر الجملة الصحيحة', niveau: 'A1', items: [
      { s: 'Welcher Satz ist richtig?', o: ['Heute gehe ich ins Kino.', 'Heute ich gehe ins Kino.', 'Heute ins Kino ich gehe.'], a: 0, w: 'الفعل في المكان الثاني.' },
      { s: 'Welcher Satz ist richtig?', o: ['Am Montag arbeitet mein Mann nicht.', 'Am Montag mein Mann arbeitet nicht.', 'Am Montag mein Mann nicht arbeitet.'], a: 0, w: 'الفعل في المكان الثاني، ثم الفاعل.' },
      { s: 'Welcher Satz ist richtig?', o: ['In Kairo wohnt meine Tante.', 'In Kairo meine Tante wohnt.', 'Wohnt in Kairo meine Tante.'], a: 0, w: 'المكان الأول: In Kairo.' },
      { s: 'Welcher Satz ist richtig?', o: ['Um 7 Uhr frühstücken wir.', 'Um 7 Uhr wir frühstücken.', 'Wir um 7 Uhr frühstücken.'], a: 0, w: 'الفعل في المكان الثاني.' },
      { s: 'Welcher Satz ist richtig?', o: ['Jeden Tag lerne ich Wörter.', 'Jeden Tag ich lerne Wörter.', 'Ich jeden Tag lerne Wörter.'], a: 0, w: 'الفعل في المكان الثاني.' },
      { s: 'Welcher Satz ist richtig?', o: ['Leider habe ich keine Zeit.', 'Leider ich habe keine Zeit.', 'Ich leider habe keine Zeit.'], a: 0, w: 'Leider في المكان الأول.' },
      { s: 'Welcher Satz ist richtig?', o: ['Den Kuchen hat meine Mutter gebacken.', 'Den Kuchen meine Mutter hat gebacken.', 'Den Kuchen hat gebacken meine Mutter.'], a: 0, w: 'الفعل ثانيًا، والتصريف الثالث آخرًا.' },
      { s: 'Welcher Satz ist richtig?', o: ['Im Sommer fliegen wir nach Ägypten.', 'Im Sommer wir fliegen nach Ägypten.', 'Wir fliegen nach Ägypten im Sommer fliegen.'], a: 0, w: 'الفعل في المكان الثاني.' }
    ] },
    { id: 'u2', typ: 'satzbau', titel: 'Mit anderem Anfang', ar: 'رتّب الجملة: الكلمة الأولى معطاة', niveau: 'A1', items: [
      { w: ['Morgen', 'besuche', 'ich', 'meine', 'Oma'], p: '.', alt: [], ar: 'غدًا أزور جدتي.', g: 'Morgen + الفعل + الفاعل.' },
      { w: ['Am', 'Abend', 'sieht', 'er', 'fern'], p: '.', alt: [], ar: 'في المساء يشاهد التلفزيون.', g: 'fern في الآخر.' },
      { w: ['Heute', 'muss', 'ich', 'lange', 'arbeiten'], p: '.', alt: [], ar: 'اليوم يجب أن أعمل طويلًا.', g: 'المصدر في الآخر.' },
      { w: ['Gestern', 'haben', 'wir', 'Fußball', 'gespielt'], p: '.', alt: [], ar: 'أمس لعبنا كرة القدم.', g: 'التصريف الثالث في الآخر.' },
      { w: ['In', 'Hannover', 'gibt', 'es', 'viele', 'Parks'], p: '.', alt: [], ar: 'في هانوفر توجد حدائق كثيرة.', g: 'gibt ثانيًا، ثم es.' },
      { w: ['Nach', 'dem', 'Kurs', 'gehen', 'wir', 'einkaufen'], p: '.', alt: [], ar: 'بعد الدورة نذهب للتسوّق.', g: 'Nach dem Kurs = المكان الأول.' }
    ] },
    { id: 'u3', typ: 'satzbau', titel: 'Korrigiere die Sätze', ar: 'هذه الجمل خاطئة الترتيب: رتّبها بشكل صحيح', niveau: 'A1', items: [
      { w: ['Heute', 'habe', 'ich', 'keine', 'Zeit'], p: '.', alt: [['Ich', 'habe', 'heute', 'keine', 'Zeit']], ar: 'خطأ: Heute ich habe keine Zeit.', g: 'الفعل في المكان الثاني.' },
      { w: ['Am', 'Sonntag', 'fahren', 'wir', 'zu', 'meiner', 'Tante'], p: '.', alt: [['Wir', 'fahren', 'am', 'Sonntag', 'zu', 'meiner', 'Tante']], ar: 'خطأ: Am Sonntag wir fahren zu meiner Tante.', g: 'الفعل في المكان الثاني.' },
      { w: ['Leider', 'kann', 'er', 'nicht', 'kommen'], p: '.', alt: [['Er', 'kann', 'leider', 'nicht', 'kommen']], ar: 'خطأ: Leider er kann nicht kommen.', g: 'الفعل الناقص ثانيًا، والمصدر آخرًا.' },
      { w: ['Morgen', 'beginnt', 'die', 'Schule', 'um', 'acht'], p: '.', alt: [['Die', 'Schule', 'beginnt', 'morgen', 'um', 'acht']], ar: 'خطأ: Morgen die Schule beginnt um acht.', g: 'الفعل ثانيًا ثم الفاعل.' },
      { w: ['Dann', 'gehe', 'ich', 'nach', 'Hause'], p: '.', alt: [], ar: 'خطأ: Dann ich gehe nach Hause.', g: 'Dann + الفعل + الفاعل.' },
      { w: ['Um', 'sechs', 'Uhr', 'klingelt', 'mein', 'Wecker'], p: '.', alt: [['Mein', 'Wecker', 'klingelt', 'um', 'sechs', 'Uhr']], ar: 'خطأ: Um sechs Uhr mein Wecker klingelt.', g: 'Um sechs Uhr = المكان الأول.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'Wohin mit dem zweiten Verbteil?', ar: 'الجزء الثاني من الفعل', niveau: 'A1', items: [
      { s: 'Welcher Satz ist richtig?', o: ['Ich kann sehr gut Deutsch sprechen.', 'Ich kann sprechen sehr gut Deutsch.', 'Ich sprechen kann sehr gut Deutsch.'], a: 0, w: 'المصدر في الآخر.' },
      { s: 'Welcher Satz ist richtig?', o: ['Wir haben gestern einen Film gesehen.', 'Wir haben gesehen gestern einen Film.', 'Wir gesehen haben gestern einen Film.'], a: 0, w: 'التصريف الثالث في الآخر.' },
      { s: 'Welcher Satz ist richtig?', o: ['Der Kurs fängt um neun Uhr an.', 'Der Kurs anfängt um neun Uhr.', 'Der Kurs fängt an um neun Uhr.'], a: 0, w: 'السابقة في الآخر.' },
      { s: 'Welcher Satz ist richtig?', o: ['Ich möchte im Sommer nach Luxor fahren.', 'Ich möchte fahren im Sommer nach Luxor.', 'Ich möchte im Sommer fahren nach Luxor.'], a: 0, w: 'المصدر في الآخر.' },
      { s: 'Welcher Satz ist richtig?', o: ['Sie ist mit dem Bus zur Arbeit gefahren.', 'Sie ist gefahren mit dem Bus zur Arbeit.', 'Sie ist mit dem Bus gefahren zur Arbeit.'], a: 0, w: 'التصريف الثالث في الآخر.' },
      { s: 'Welcher Satz ist richtig?', o: ['Er muss morgen früh aufstehen.', 'Er muss aufstehen morgen früh.', 'Er muss morgen früh stehen auf.'], a: 0, w: 'المصدر كاملًا في الآخر.' },
      { s: 'Welcher Satz ist richtig?', o: ['Ich werde dir eine E-Mail schreiben.', 'Ich werde schreiben dir eine E-Mail.', 'Ich schreiben werde dir eine E-Mail.'], a: 0, w: 'Futur: المصدر في الآخر.' },
      { s: 'Welcher Satz ist richtig?', o: ['Wir haben am Samstag die Wohnung aufgeräumt.', 'Wir haben aufgeräumt am Samstag die Wohnung.', 'Wir haben am Samstag aufgeräumt die Wohnung.'], a: 0, w: 'التصريف الثالث في الآخر.' }
    ] },
    { id: 'u5', typ: 'sortieren', titel: 'Position 2 oder am Ende?', ar: 'صنّف حسب موقع الفعل المصرّف', niveau: 'A1–A2',
      gruppen: ['Position 1', 'Position 2', 'Ende'], items: [
      { s: '*Kommst* du mit?', a: 0, w: 'سؤال نعم / لا.' },
      { s: 'Wann *kommst* du?', a: 1, w: 'W-Frage.' },
      { s: '…, weil ich krank *bin*.', a: 2, w: 'جملة فرعية.' },
      { s: '*Komm* bitte schnell!', a: 0, w: 'أمر.' },
      { s: 'Morgen *komme* ich.', a: 1, w: 'جملة خبرية.' },
      { s: '…, dass er morgen *kommt*.', a: 2, w: 'جملة فرعية.' },
      { s: 'Ich bin müde, aber ich *komme*.', a: 1, w: 'بعد aber: المكان الثاني.' },
      { s: '*Hast* du Zeit?', a: 0, w: 'سؤال نعم / لا.' },
      { s: '…, wenn ich Zeit *habe*.', a: 2, w: 'جملة فرعية.' },
      { s: 'Deshalb *komme* ich nicht.', a: 1, w: 'بعد deshalb: المكان الثاني.' }
    ] },
    { id: 'u6', typ: 'mc', titel: 'Position 0 oder Position 1?', ar: 'بعد أداة الربط', niveau: 'A2', items: [
      { s: 'Ich habe Hunger, aber ___', o: ['ich habe kein Geld.', 'habe ich kein Geld.', 'ich kein Geld habe.'], a: 0, w: 'aber = المكان صفر.' },
      { s: 'Ich habe Hunger, deshalb ___', o: ['esse ich ein Brot.', 'ich esse ein Brot.', 'ich ein Brot esse.'], a: 0, w: 'deshalb = المكان الأول.' },
      { s: 'Wir gehen nicht raus, denn ___', o: ['es regnet.', 'regnet es.', 'es regnen.'], a: 0, w: 'denn = المكان صفر.' },
      { s: 'Es regnet, trotzdem ___', o: ['gehen wir spazieren.', 'wir gehen spazieren.', 'wir spazieren gehen.'], a: 0, w: 'trotzdem = المكان الأول.' },
      { s: 'Ich trinke Tee und ___', o: ['meine Frau trinkt Kaffee.', 'trinkt meine Frau Kaffee.', 'meine Frau Kaffee trinkt.'], a: 0, w: 'und = المكان صفر.' },
      { s: 'Zuerst lese ich den Text, dann ___', o: ['beantworte ich die Fragen.', 'ich beantworte die Fragen.', 'ich die Fragen beantworte.'], a: 0, w: 'dann = المكان الأول.' },
      { s: 'Er fährt nicht mit dem Auto, sondern ___', o: ['er nimmt den Bus.', 'nimmt er den Bus.', 'er den Bus nimmt.'], a: 0, w: 'sondern = المكان صفر.' },
      { s: 'Ich bleibe zu Hause, weil ___', o: ['ich krank bin.', 'ich bin krank.', 'bin ich krank.'], a: 0, w: 'weil: الفعل في الآخر.' }
    ] },
    { id: 'u7', typ: 'satzbau', titel: 'Sätze bauen', ar: 'رتّب الكلمات لتكوّن جملة صحيحة', niveau: 'A2–B1', items: [
      { w: ['Ich', 'bin', 'müde,', 'deshalb', 'gehe', 'ich', 'früh', 'ins', 'Bett'], p: '.', alt: [], ar: 'أنا متعب، لذلك أنام مبكرًا.', g: 'deshalb + الفعل + الفاعل.' },
      { w: ['Er', 'lernt', 'viel,', 'denn', 'er', 'hat', 'bald', 'eine', 'Prüfung'], p: '.', alt: [], ar: 'هو يذاكر كثيرًا، لأن عنده امتحان قريبًا.', g: 'denn + الترتيب العادي.' },
      { w: ['Wenn', 'ich', 'Zeit', 'habe,', 'rufe', 'ich', 'dich', 'an'], p: '.', alt: [], ar: 'إذا كان عندي وقت، سأتصل بك.', g: 'بعد الجملة الفرعية يأتي الفعل مباشرة.' },
      { w: ['Ich', 'weiß,', 'dass', 'du', 'recht', 'hast'], p: '.', alt: [], ar: 'أعرف أنك على حق.', g: 'dass: الفعل في الآخر.' },
      { w: ['Morgen', 'werde', 'ich', 'meine', 'Eltern', 'anrufen'], p: '.', alt: [['Ich', 'werde', 'morgen', 'meine', 'Eltern', 'anrufen']], ar: 'غدًا سأتصل بوالديّ.', g: 'Futur: المصدر في الآخر.' },
      { w: ['Das', 'Formular', 'muss', 'heute', 'abgegeben', 'werden'], p: '.', alt: [['Heute', 'muss', 'das', 'Formular', 'abgegeben', 'werden']], ar: 'يجب تسليم الاستمارة اليوم.', g: 'Passiv مع فعل ناقص: abgegeben werden في الآخر.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Hauptsatz und Nebensatz', ar: 'اختر الجملة الصحيحة', niveau: 'A2–B1', items: [
      { s: 'Welcher Satz ist richtig?', o: ['Ich bleibe zu Hause, weil ich krank bin.', 'Ich bleibe zu Hause, weil ich bin krank.', 'Ich bleibe zu Hause, weil bin ich krank.'], a: 0, w: 'weil: الفعل في الآخر.' },
      { s: 'Welcher Satz ist richtig?', o: ['Wenn ich Zeit habe, komme ich gern.', 'Wenn ich habe Zeit, ich komme gern.', 'Wenn ich Zeit habe, ich komme gern.'], a: 0, w: 'بعد الجملة الفرعية: الفعل مباشرة.' },
      { s: 'Welcher Satz ist richtig?', o: ['Ich glaube, dass er heute nicht kommt.', 'Ich glaube, dass er kommt heute nicht.', 'Ich glaube, dass kommt er heute nicht.'], a: 0, w: 'dass: الفعل في الآخر.' },
      { s: 'Welcher Satz ist richtig?', o: ['Deshalb muss ich morgen früh aufstehen.', 'Deshalb ich muss morgen früh aufstehen.', 'Deshalb muss ich aufstehen morgen früh.'], a: 0, w: 'deshalb + الفعل + الفاعل.' },
      { s: 'Welcher Satz ist richtig?', o: ['Trotzdem geht er jeden Tag zur Arbeit.', 'Trotzdem er geht jeden Tag zur Arbeit.', 'Trotzdem er jeden Tag zur Arbeit geht.'], a: 0, w: 'trotzdem + الفعل + الفاعل.' },
      { s: 'Welcher Satz ist richtig?', o: ['Er sagt, dass er morgen anruft.', 'Er sagt, dass er ruft morgen an.', 'Er sagt, dass er morgen ruft an.'], a: 0, w: 'في الجملة الفرعية: الفعل المنفصل كلمة واحدة في الآخر.' },
      { s: 'Welcher Satz ist richtig?', o: ['Ich weiß nicht, ob ich kommen kann.', 'Ich weiß nicht, ob ich kann kommen.', 'Ich weiß nicht, ob kann ich kommen.'], a: 0, w: 'الفعل الناقص المصرّف في الآخر.' },
      { s: 'Welcher Satz ist richtig?', o: ['Weil es regnet, nehmen wir den Bus.', 'Weil es regnet, wir nehmen den Bus.', 'Weil regnet es, nehmen wir den Bus.'], a: 0, w: 'الجملة الفرعية في المكان الأول، ثم الفعل.' }
    ] }
  ],
  hoeren: [
    { id: 'h1', titel: 'Mein Wochenende', ar: 'نهاية الأسبوع', niveau: 'A1', stimme: 'w',
      saetze: [
        'Am Samstag **stehe** ich nicht so früh **auf**.',
        'Zuerst **frühstücke** ich mit meiner Familie.',
        'Dann **gehen** wir zusammen auf den Markt.',
        'Dort **kaufen** wir Obst und Gemüse.',
        'Am Nachmittag **besuchen** uns oft Freunde.',
        'Am Sonntag **muss** ich leider für den Kurs **lernen**.',
        'Letzten Sonntag **haben** wir aber einen Ausflug an den See **gemacht**.',
        'Am Abend **sind** wir müde, aber glücklich nach Hause **gekommen**.'
      ],
      fragen: [
        { s: 'Was macht die Frau am Samstag zuerst?', o: ['Sie frühstückt.', 'Sie geht auf den Markt.', 'Sie lernt.'], a: 0, w: 'Zuerst frühstücke ich mit meiner Familie.' },
        { s: 'Was kauft die Familie auf dem Markt?', o: ['Obst und Gemüse', 'Brot und Käse', 'Fleisch'], a: 0, w: 'Dort kaufen wir Obst und Gemüse.' },
        { s: 'Was muss sie am Sonntag machen?', o: ['lernen', 'arbeiten', 'kochen'], a: 0, w: 'Am Sonntag muss ich leider für den Kurs lernen.' },
        { s: 'Wohin hat die Familie letzten Sonntag einen Ausflug gemacht?', o: ['an den See', 'in die Berge', 'ans Meer'], a: 0, w: 'einen Ausflug an den See.' }
      ] },
    { id: 'h2', titel: 'Ein neuer Job', ar: 'وظيفة جديدة', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        'Seit einem Monat **arbeite** ich in einer Bäckerei in der Innenstadt.',
        'Jeden Morgen **muss** ich schon um vier Uhr **aufstehen**.',
        'Das ist hart, aber die Arbeit **macht** mir Spaß.',
        'Mein Chef ist sehr nett, deshalb **fühle** ich mich dort wohl.',
        'Gestern **habe** ich zum ersten Mal allein Brot **gebacken**.',
        'Weil es so gut war, **hat** der Chef mich **gelobt**.',
        'Nächstes Jahr **werde** ich vielleicht eine Ausbildung zum Bäcker **machen**.',
        'Ich glaube, dass das eine gute Entscheidung **ist**.'
      ],
      fragen: [
        { s: 'Seit wann arbeitet der Mann in der Bäckerei?', o: ['seit einem Monat', 'seit einem Jahr', 'seit einer Woche'], a: 0, w: 'Seit einem Monat arbeite ich in einer Bäckerei.' },
        { s: 'Wann muss er aufstehen?', o: ['um vier Uhr', 'um sechs Uhr', 'um fünf Uhr'], a: 0, w: 'schon um vier Uhr aufstehen.' },
        { s: 'Warum fühlt er sich wohl?', o: ['Der Chef ist nett.', 'Die Arbeit ist leicht.', 'Er verdient viel.'], a: 0, w: 'Mein Chef ist sehr nett, deshalb fühle ich mich dort wohl.' },
        { s: 'Was möchte er nächstes Jahr vielleicht machen?', o: ['eine Ausbildung zum Bäcker', 'ein Studium', 'eine eigene Bäckerei'], a: 0, w: 'eine Ausbildung zum Bäcker machen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Morgen fahre ich nach Bremen.', 'Morgen ich fahre nach Bremen.', 'Morgen nach Bremen ich fahre.'], a: 0, w: 'الفعل ثانيًا.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Jetzt wohnt sie in Linden.', 'Jetzt sie wohnt in Linden.', 'Sie jetzt wohnt in Linden.'], a: 0, w: 'الفعل ثانيًا.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Ich möchte einen Kaffee trinken.', 'Ich möchte trinken einen Kaffee.', 'Ich trinken möchte einen Kaffee.'], a: 0, w: 'المصدر في الآخر.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Er hat das Auto gewaschen.', 'Er hat gewaschen das Auto.', 'Er gewaschen hat das Auto.'], a: 0, w: 'التصريف الثالث في الآخر.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Wir kaufen am Samstag ein.', 'Wir einkaufen am Samstag.', 'Wir kaufen ein am Samstag.'], a: 0, w: 'السابقة في الآخر.' },
    { typ: 'mc', s: 'Am Abend ___', o: ['lese ich ein Buch.', 'ich lese ein Buch.', 'ich ein Buch lese.'], a: 0, w: 'الفعل ثانيًا.' },
    { typ: 'mc', s: 'Ich bin krank, deshalb ___', o: ['bleibe ich im Bett.', 'ich bleibe im Bett.', 'ich im Bett bleibe.'], a: 0, w: 'deshalb = المكان الأول.' },
    { typ: 'mc', s: 'Ich bin krank, aber ___', o: ['ich gehe zur Arbeit.', 'gehe ich zur Arbeit.', 'ich zur Arbeit gehe.'], a: 0, w: 'aber = المكان صفر.' },
    { typ: 'mc', s: 'Ich bleibe im Bett, weil ___', o: ['ich krank bin.', 'ich bin krank.', 'bin ich krank.'], a: 0, w: 'weil: الفعل في الآخر.' },
    { typ: 'mc', s: 'Wenn es regnet, ___', o: ['nehme ich den Bus.', 'ich nehme den Bus.', 'ich den Bus nehme.'], a: 0, w: 'بعد الجملة الفرعية: الفعل أولًا.' },
    { typ: 'mc', s: 'Wo steht das Verb im Imperativ?', o: ['auf Position 1', 'auf Position 2', 'am Ende'], a: 0, w: 'Komm!' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Nächste Woche werde ich umziehen.', 'Nächste Woche ich werde umziehen.', 'Nächste Woche werde ich ziehen um.'], a: 0, w: 'Futur: المصدر كاملًا في الآخر.' },
    { typ: 'luecke', s: 'Heute ___ ich keine Zeit. (haben)', a: ['habe'], w: 'Heute habe ich …' },
    { typ: 'luecke', s: 'Am Montag ___ der Kurs um neun Uhr. (beginnen)', a: ['beginnt'], w: 'الفعل ثانيًا.' },
    { typ: 'luecke', s: 'Ich kann dich morgen ___. (abholen)', a: ['abholen'], w: 'المصدر في الآخر.' },
    { typ: 'luecke', s: 'Wir haben einen Kuchen ___. (backen)', a: ['gebacken'], w: 'التصريف الثالث في الآخر.' },
    { typ: 'luecke', s: 'Der Film fängt um acht Uhr ___. (anfangen)', a: ['an'], w: 'السابقة في الآخر.' },
    { typ: 'luecke', s: 'Leider ___ er nicht kommen. (können)', a: ['kann'], w: 'Leider kann er …' },
    { typ: 'luecke', s: 'Gestern ___ wir im Park spazieren gegangen. (sein)', a: ['sind'], w: 'Gestern sind wir …' },
    { typ: 'luecke', s: 'Ich lerne Deutsch, weil ich in Deutschland arbeiten ___. (möchten)', a: ['möchte'], w: 'weil: الفعل في الآخر.' }
  ]
};
