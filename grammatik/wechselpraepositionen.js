/* Grammatiktrainer – Modul Wechselpräpositionen mit Dativ und Akkusativ (A2, Einheit 34)
   Wo? + Dativ / Wohin? + Akkusativ, Verbpaare stellen/stehen …, ins/ans/aufs, Orte, feste Verben + Akkusativ */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['wechselpraepositionen'] = {
  id: 'wechselpraepositionen', titel: 'Wechselpräpositionen mit Dativ und Akkusativ', ar: 'حروف الجرّ المتغيّرة مع Dativ و Akkusativ', niveau: 'A2–B1',
  intro: 'الحروف التسعة in، an، auf، über، unter، vor، hinter، neben، zwischen تأخذ Dativ مع السؤال «أين؟»، وتأخذ Akkusativ مع السؤال «إلى أين؟» عندما يتحرّك شيء إلى مكان جديد. ستتعلّم هنا الفرق، وأزواج الأفعال مثل legen و liegen، والأفعال الثابتة مع Akkusativ.',
  tabVerben: ['🧳', 'الأفعال'],
  tabPraep: ['📍', 'الحروف التسعة'],
  verbenTitel: 'Verben für „Wohin?“ und feste Verben mit Akkusativ',
  verbenAr: 'أفعال الحركة إلى مكان، وأفعال ثابتة مع حرف متغيّر + Akkusativ',
  verbenText: 'في العمود الثالث صيغة Perfekt.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Die neun Wechselpräpositionen: Wo? und Wohin?',
  praepAr: 'الحروف التسعة مع السؤالين',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. حروف الجرّ المتغيّرة بخط عريض. انتبه: هل السؤال «أين؟» أم «إلى أين؟». ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Wo? oder Wohin?', ar: 'أين؟ أم إلى أين؟', svg: 'wo-wohin',
      text: 'في الصورة اليسرى الكتاب موجود في مكانه ولا يتحرّك، فنسأل «أين؟» ونستخدم Dativ. وفي الصورة اليمنى يتحرّك الكتاب إلى مكان جديد، فنسأل «إلى أين؟» ونستخدم Akkusativ.',
      bsp: [['Wo ist der Schlüssel? – **Auf** [m:dem] Tisch.', 'أين المفتاح؟ – على الطاولة.'],
            ['Wohin legst du den Schlüssel? – **Auf** [m:den] Tisch.', 'أين تضع المفتاح؟ – على الطاولة.'],
            ['Ich bin **in** [f:der] Stadt. – Ich gehe **in** [f:die] Stadt.', 'أنا في المدينة. – أذهب إلى المدينة.']] },
    { titel: 'Wohin? → Akkusativ', ar: 'الأدوات مع «إلى أين؟»', svg: '',
      text: 'مع Akkusativ يتغيّر المذكر فقط: den، einen، meinen. أما المؤنث والمحايد والجمع فتبقى كما في Nominativ: die، das، die.',
      bsp: [['Ich hänge das Bild **an** [f:die] Wand.', 'أعلّق الصورة على الحائط.'],
            ['Er stellt die Lampe **neben** [n:das] Sofa.', 'يضع المصباح بجانب الكنبة.'],
            ['Wir setzen uns **zwischen** [p:die] Kinder.', 'نجلس بين الأطفال.']] },
    { titel: 'Verbpaare', ar: 'أزواج الأفعال: حركة ووضع', svg: 'verbpaare',
      text: 'أفعال الحركة stellen، legen، setzen تأخذ Akkusativ (Wohin?)، وهي منتظمة. وأفعال الوضع stehen، liegen، sitzen تأخذ Dativ، وهي غير منتظمة. والفعلان hängen و stecken لهما نفس الشكل في المعنيين.',
      bsp: [['Ich **stelle** die Vase **auf** [m:den] Tisch. → Sie **steht** **auf** [m:dem] Tisch.', 'أضع المزهرية على الطاولة. ← هي على الطاولة.'],
            ['Ich **lege** das Handy **in** [f:die] Tasche. → Es **liegt** **in** [f:der] Tasche.', 'أضع الهاتف في الحقيبة. ← هو في الحقيبة.'],
            ['Ich **hänge** die Jacke **an** [m:den] Haken. → Sie **hängt** **am** Haken.', 'أعلّق الجاكيت على الشمّاعة. ← هو معلّق على الشمّاعة.']] },
    { titel: 'Bewegung im Ort oder zum Ort', ar: 'حركة داخل المكان أم إليه؟', svg: '',
      text: 'ليست كل حركة تعني Akkusativ. إذا كانت الحركة داخل المكان نفسه (نجري في الحديقة) نستخدم Dativ. وإذا انتقلنا من الخارج إلى المكان نستخدم Akkusativ.',
      bsp: [['Ich laufe **im** Park. (Wo?)', 'أجري في الحديقة.'],
            ['Ich laufe **in** [m:den] Park. (Wohin?)', 'أجري إلى الحديقة.'],
            ['Die Kinder schwimmen **im** Meer. – Sie springen **ins** Meer.', 'الأطفال يسبحون في البحر. – يقفزون في البحر.']] },
    { titel: 'ins, ans, aufs', ar: 'الاختصارات مع Akkusativ', svg: '',
      text: 'مع المحايد نختصر: in das ← ins، an das ← ans، auf das ← aufs. وفي الكلام نسمع أيضًا übers، unters، vors، hinters.',
      bsp: [['Wir gehen heute **ins** Kino.', 'نذهب اليوم إلى السينما.'],
            ['Im Sommer fahren wir **ans** Meer.', 'في الصيف نسافر إلى البحر.'],
            ['Leg das Buch bitte **aufs** Regal.', 'ضع الكتاب على الرفّ من فضلك.']] },
    { titel: 'Wohin? Orte und Länder', ar: 'إلى أين؟ الأماكن والبلاد', svg: '',
      text: 'إلى مبنى أو مكان مغلق: in + Akkusativ. إلى الماء أو الحافة: an + Akkusativ. إلى مكان مفتوح أو مؤسسة: auf + Akkusativ. ومع البلاد والمدن بدون أداة نستخدم nach، ومع الأشخاص zu. وهذان ليسا من الحروف المتغيّرة.',
      bsp: [['Ich gehe **in** [f:die] Apotheke / **auf** [m:den] Markt.', 'أذهب إلى الصيدلية / إلى السوق.'],
            ['Wir fliegen **nach** Ägypten, aber **in** [f:die] Türkei.', 'نسافر إلى مصر، لكن إلى تركيا مع die.'],
            ['Ich gehe **zum** Arzt. (nicht: in den Arzt)', 'أذهب إلى الطبيب.']] },
    { titel: 'Feste Verben mit Akkusativ', ar: 'أفعال ثابتة مع Akkusativ (A2–B1)', svg: '',
      text: 'بعض الأفعال تأتي دائمًا مع حرف متغيّر و Akkusativ، حتى بدون حركة. يجب حفظها مع حرف الجرّ، مثل: denken an، warten auf، sich freuen auf، sprechen über.',
      bsp: [['Ich denke oft **an** [f:meine] Familie.', 'أفكّر كثيرًا في عائلتي.'],
            ['Wir warten **auf** [m:den] Bus.', 'ننتظر الباص.'],
            ['Sie spricht **über** [n:das] Wetter.', 'هي تتكلّم عن الطقس.']] },
    { titel: 'Besondere Fälle (B1)', ar: 'حالات خاصة', svg: '',
      text: 'بعض أفعال الحركة تأخذ Dativ لأنها تصف النتيجة في المكان: ankommen، landen، parken. والزمن مع هذه الحروف يأخذ دائمًا Dativ. ومع einsteigen نستخدم in + Akkusativ.',
      bsp: [['Wir sind **in** [m:dem] Hotel angekommen.', 'وصلنا إلى الفندق.'],
            ['Ich parke **vor** [n:dem] Haus.', 'أركن أمام البيت.'],
            ['Steig schnell **in** [m:den] Zug ein!', 'اركب القطار بسرعة!']] }
  ],

  tabellen: [
    { titel: 'Dativ oder Akkusativ?', ar: 'الأدوات مع السؤالين',
      kopf: ['', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Wo? (Dativ)', 'auf [m:dem / einem] Tisch', 'in [f:der / einer] Küche', 'in [n:dem] Zimmer = im', 'auf [p:den] Stühlen'], ['Wohin? (Akkusativ)', 'auf [m:den / einen] Tisch', 'in [f:die / eine] Küche', 'in [n:das] Zimmer = ins', 'auf [p:die] Stühle']],
      hinweis: 'الاختلاف الواضح في كل الأجناس، والأسهل للتذكّر: dem ↔ den، der ↔ die، im ↔ ins، am ↔ ans.' },
    { titel: 'Verbpaare', ar: 'أزواج الأفعال',
      kopf: ['Wohin? + Akk.', 'Perfekt', 'Wo? + Dat.', 'Perfekt'],
      zeilen: [['stellen', 'hat gestellt', 'stehen', 'hat gestanden'], ['legen', 'hat gelegt', 'liegen', 'hat gelegen'], ['setzen / sich setzen', 'hat (sich) gesetzt', 'sitzen', 'hat gesessen'], ['hängen', 'hat gehängt', 'hängen', 'hat gehangen'], ['stecken', 'hat gesteckt', 'stecken', 'hat gesteckt'], ['sich legen', 'hat sich gelegt', 'liegen', 'hat gelegen']] },
    { titel: 'Wohin? – Orte', ar: 'إلى أين؟ – الأماكن',
      kopf: ['Präposition', 'Orte', 'Beispiele'],
      zeilen: [['in + Akk.', 'Gebäude, Räume, Länder mit Artikel, Natur mit Grenzen', 'ins Kino, in die Küche, in die Schweiz, in den Wald'], ['an + Akk.', 'Wasser, Ränder, Grenzen', 'ans Meer, an den Nil, an den Strand, an die Grenze'], ['auf + Akk.', 'offene Plätze, Flächen, Ämter, Feste', 'auf den Markt, aufs Land, auf die Post, auf eine Party'], ['nach', 'Städte, Länder ohne Artikel, Richtungen', 'nach Kairo, nach Ägypten, nach Hause, nach links'], ['zu', 'Personen, Geschäfte, Institutionen', 'zu Oma, zum Arzt, zur Bank, zum Bahnhof']] },
    { titel: 'Typische Fehler', ar: 'أخطاء شائعة',
      kopf: ['falsch', 'richtig'],
      zeilen: [['Ich lege das Buch auf dem Tisch.', 'Ich lege das Buch auf den Tisch.'], ['Das Buch legt auf dem Tisch.', 'Das Buch liegt auf dem Tisch.'], ['Ich gehe in den Arzt.', 'Ich gehe zum Arzt.'], ['Ich fliege in Ägypten.', 'Ich fliege nach Ägypten.'], ['Ich bin ins Kino.', 'Ich bin im Kino.'], ['Ich warte auf dem Bus.', 'Ich warte auf den Bus.']] }
  ],

  // [Verb, Arabisch, Perfekt, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['gehen', 'يذهب', 'ist gegangen', 'Ich **gehe** in die Schule.', 'أذهب إلى المدرسة.'],
      ['fahren', 'يسافر / يذهب بوسيلة', 'ist gefahren', 'Wir **fahren** an den Strand.', 'نذهب إلى الشاطئ.'],
      ['legen', 'يضع (أفقيًا)', 'hat gelegt', 'Ich **lege** das Brot in den Korb.', 'أضع الخبز في السلة.'],
      ['stellen', 'يضع (واقفًا)', 'hat gestellt', '**Stell** die Milch in den Kühlschrank!', 'ضع الحليب في الثلاجة!'],
      ['sich setzen', 'يجلس', 'hat sich gesetzt', 'Er **setzt sich** auf das Sofa.', 'يجلس على الكنبة.'],
      ['hängen', 'يعلّق', 'hat gehängt', 'Sie **hängt** den Mantel an die Tür.', 'تعلّق المعطف على الباب.'],
      ['kommen', 'يأتي', 'ist gekommen', '**Komm** bitte in die Küche!', 'تعالَ إلى المطبخ من فضلك!'],
      ['bringen', 'يُحضر / يوصل', 'hat gebracht', 'Ich **bringe** die Kinder in den Kindergarten.', 'أوصل الأطفال إلى الروضة.'],
      ['laufen', 'يجري / يمشي', 'ist gelaufen', 'Der Hund **läuft** in den Garten.', 'الكلب يجري إلى الحديقة.'],
      ['tun', 'يضع (عامّية)', 'hat getan', '**Tu** das Handy in die Tasche.', 'ضع الهاتف في الحقيبة.']
    ],
    a2: [
      ['stecken', 'يُدخل / يضع داخل', 'hat gesteckt', 'Ich **stecke** den Schlüssel in das Schloss.', 'أُدخل المفتاح في القفل.'],
      ['werfen', 'يرمي', 'hat geworfen', 'Wirf das Papier in den Müll!', 'ارمِ الورق في القمامة!'],
      ['packen', 'يحزم / يضع', 'hat gepackt', 'Ich **packe** die Kleidung in den Koffer.', 'أضع الملابس في الحقيبة.'],
      ['räumen', 'يرتّب / ينقل', 'hat geräumt', 'Wir **räumen** das Geschirr in den Schrank.', 'نضع الأطباق في الدولاب.'],
      ['schreiben', 'يكتب', 'hat geschrieben', 'Die Lehrerin **schreibt** das Wort an die Tafel.', 'المدرّسة تكتب الكلمة على السبّورة.'],
      ['kleben', 'يلصق', 'hat geklebt', 'Er **klebt** das Foto in das Heft.', 'يلصق الصورة في الكرّاسة.'],
      ['ziehen', 'ينتقل', 'ist gezogen', 'Wir **ziehen** in eine größere Wohnung.', 'ننتقل إلى شقة أكبر.'],
      ['fliegen', 'يسافر جوًّا', 'ist geflogen', 'Sie **fliegt** in die USA.', 'تسافر إلى أمريكا.'],
      ['steigen', 'يصعد', 'ist gestiegen', 'Wir **steigen** auf den Berg.', 'نصعد الجبل.'],
      ['einsteigen', 'يركب', 'ist eingestiegen', 'Ich **steige** in den Bus **ein**.', 'أركب الباص.'],
      ['sich legen', 'يستلقي', 'hat sich gelegt', 'Ich **lege mich** aufs Sofa.', 'أستلقي على الكنبة.'],
      ['sich stellen', 'يقف (في مكان)', 'hat sich gestellt', 'Bitte **stellen Sie sich** an die Kasse.', 'من فضلك قف عند الصندوق.'],
      ['schauen', 'ينظر', 'hat geschaut', 'Sie **schaut** in den Spiegel.', 'تنظر في المرآة.'],
      ['gießen', 'يصبّ', 'hat gegossen', 'Ich **gieße** Tee in die Tasse.', 'أصبّ الشاي في الفنجان.']
    ],
    b1: [
      ['denken an + Akk.', 'يفكّر في', 'hat gedacht', 'Ich **denke an** dich.', 'أفكّر فيك.'],
      ['warten auf + Akk.', 'ينتظر', 'hat gewartet', 'Wir **warten auf** den Zug.', 'ننتظر القطار.'],
      ['sich freuen auf + Akk.', 'ينتظر بفرح', 'hat sich gefreut', 'Ich **freue mich auf** den Urlaub.', 'أنتظر الإجازة بفرح.'],
      ['sich freuen über + Akk.', 'يفرح بـ', 'hat sich gefreut', 'Sie **freut sich über** die Blumen.', 'تفرح بالورود.'],
      ['sich erinnern an + Akk.', 'يتذكّر', 'hat sich erinnert', 'Ich **erinnere mich an** den Tag.', 'أتذكّر ذلك اليوم.'],
      ['sich verlieben in + Akk.', 'يقع في حب', 'hat sich verliebt', 'Er hat **sich in** sie **verliebt**.', 'وقع في حبها.'],
      ['sich ärgern über + Akk.', 'يغضب من', 'hat sich geärgert', 'Ich **ärgere mich über** den Lärm.', 'أغضب من الضوضاء.'],
      ['sprechen über + Akk.', 'يتكلّم عن', 'hat gesprochen', 'Wir **sprechen über** die Prüfung.', 'نتكلّم عن الامتحان.'],
      ['nachdenken über + Akk.', 'يفكّر مليًّا في', 'hat nachgedacht', 'Ich **denke über** dein Angebot **nach**.', 'أفكّر في عرضك.'],
      ['achten auf + Akk.', 'ينتبه إلى', 'hat geachtet', '**Achten** Sie **auf** die Stufe!', 'انتبه إلى الدرجة!'],
      ['aufpassen auf + Akk.', 'يعتني بـ / يراقب', 'hat aufgepasst', 'Kannst du **auf** das Baby **aufpassen**?', 'هل تستطيع أن تعتني بالرضيع؟'],
      ['sich gewöhnen an + Akk.', 'يعتاد على', 'hat sich gewöhnt', 'Ich **gewöhne mich an** das Wetter.', 'أعتاد على الطقس.'],
      ['glauben an + Akk.', 'يؤمن بـ', 'hat geglaubt', 'Ich **glaube an** dich.', 'أؤمن بك.'],
      ['antworten auf + Akk.', 'يردّ على', 'hat geantwortet', 'Bitte **antworten** Sie **auf** meine E-Mail.', 'من فضلك ردّ على رسالتي.'],
      ['sich verlassen auf + Akk.', 'يعتمد على', 'hat sich verlassen', 'Du kannst **dich auf** mich **verlassen**.', 'يمكنك أن تعتمد عليّ.'],
      ['sich konzentrieren auf + Akk.', 'يركّز على', 'hat sich konzentriert', '**Konzentrier dich auf** die Aufgabe.', 'ركّز على المهمّة.'],
      ['sich beschweren über + Akk.', 'يشتكي من', 'hat sich beschwert', 'Er **beschwert sich über** den Service.', 'يشتكي من الخدمة.'],
      ['schreiben an + Akk.', 'يكتب إلى', 'hat geschrieben', 'Ich **schreibe an** die Firma.', 'أكتب إلى الشركة.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['in', 'في / إلى داخل', 'Wo? **im** Kino – Wohin? **ins** Kino', 'في السينما – إلى السينما', '', 'in dem = im، in das = ins'],
    ['an', 'على (جانب) / إلى (الماء)', 'Wo? **am** Meer – Wohin? **ans** Meer', 'على البحر – إلى البحر', '', 'an dem = am، an das = ans'],
    ['auf', 'على (سطح)', 'Wo? **auf dem** Tisch – Wohin? **auf den** Tisch', 'على الطاولة – إلى الطاولة', '', 'auf das = aufs'],
    ['über', 'فوق', 'Wo? **über dem** Bett – Wohin? **über das** Bett', 'فوق السرير – إلى فوق السرير', '', 'über + Akk. أيضًا: عبر (über die Straße)'],
    ['unter', 'تحت', 'Wo? **unter dem** Sofa – Wohin? **unter das** Sofa', 'تحت الكنبة – إلى تحت الكنبة', '', ''],
    ['vor', 'أمام', 'Wo? **vor der** Tür – Wohin? **vor die** Tür', 'أمام الباب – إلى أمام الباب', '', 'مع الزمن: دائمًا Dativ'],
    ['hinter', 'خلف', 'Wo? **hinter dem** Haus – Wohin? **hinter das** Haus', 'خلف البيت – إلى خلف البيت', '', ''],
    ['neben', 'بجانب', 'Wo? **neben dem** Fenster – Wohin? **neben das** Fenster', 'بجانب النافذة – إلى جانب النافذة', '', ''],
    ['zwischen', 'بين', 'Wo? **zwischen den** Büchern – Wohin? **zwischen die** Bücher', 'بين الكتب – إلى بين الكتب', '', '']
  ],
  praepHinweis: 'اسأل نفسك: هل يتحرّك الشيء إلى مكان جديد؟ نعم ← Akkusativ. لا ← Dativ.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Dativ oder Akkusativ?', ar: 'اختر الأداة الصحيحة', niveau: 'A2', items: [
      { s: 'Ich lege das Handy auf ___ Tisch.', o: ['den', 'dem'], a: 0, w: 'Wohin? ← den.' },
      { s: 'Das Handy liegt auf ___ Tisch.', o: ['dem', 'den'], a: 0, w: 'Wo? ← dem.' },
      { s: 'Wir gehen heute in ___ Stadt.', o: ['die', 'der'], a: 0, w: 'Wohin? ← die.' },
      { s: 'Wir wohnen in ___ Stadt.', o: ['der', 'die'], a: 0, w: 'Wo? ← der.' },
      { s: 'Sie hängt das Bild an ___ Wand.', o: ['die', 'der'], a: 0, w: 'Wohin? ← die.' },
      { s: 'Die Katze schläft unter ___ Bett.', o: ['dem', 'das'], a: 0, w: 'Wo? ← dem.' },
      { s: 'Die Katze läuft unter ___ Bett.', o: ['das', 'dem'], a: 0, w: 'Wohin? ← das.' },
      { s: 'Stell die Stühle zwischen ___ Tische.', o: ['die', 'den'], a: 0, w: 'Wohin? ← die (Plural).' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'im oder ins? am oder ans?', ar: 'اكتب الاختصار الصحيح', niveau: 'A2', items: [
      { s: 'Wir gehen heute Abend ___ Kino.', a: ['ins'], w: 'Wohin? ← ins.' },
      { s: 'Ich war gestern ___ Kino.', a: ['im'], w: 'Wo? ← im.' },
      { s: 'Im Sommer fahren wir ___ Meer.', a: ['ans'], w: 'Wohin? ← ans.' },
      { s: 'Wir machen Urlaub ___ Meer.', a: ['am'], w: 'Wo? ← am.' },
      { s: 'Das Kind geht ___ Bett.', a: ['ins'], w: 'Wohin? ← ins.' },
      { s: 'Das Kind liegt schon ___ Bett.', a: ['im'], w: 'Wo? ← im.' },
      { s: 'Das Foto hängt ___ Fenster.', a: ['am'], w: 'Wo? ← am.' },
      { s: 'Ich klebe einen Zettel ___ Fenster.', a: ['ans'], w: 'Wohin? ← ans.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'stellen oder stehen? legen oder liegen?', ar: 'اختر الفعل المناسب', niveau: 'A2', items: [
      { s: 'Ich ___ die Flasche auf den Tisch.', o: ['stelle', 'stehe'], a: 0, w: 'Akkusativ ← stellen.' },
      { s: 'Die Flasche ___ auf dem Tisch.', o: ['steht', 'stellt'], a: 0, w: 'Dativ ← stehen.' },
      { s: 'Wo ___ meine Brille?', o: ['liegt', 'legt'], a: 0, w: 'Wo? ← liegen.' },
      { s: 'Ich ___ die Brille auf den Nachttisch.', o: ['lege', 'liege'], a: 0, w: 'Wohin? ← legen.' },
      { s: 'Oma ___ im Sessel.', o: ['sitzt', 'setzt'], a: 0, w: 'Wo? ← sitzen.' },
      { s: 'Oma ___ sich in den Sessel.', o: ['setzt', 'sitzt'], a: 0, w: 'Wohin? ← sich setzen.' },
      { s: 'Ich habe den Mantel an die Garderobe ___.', o: ['gehängt', 'gehangen'], a: 0, w: 'Wohin? ← hat gehängt.' },
      { s: 'Der Mantel hat an der Garderobe ___.', o: ['gehangen', 'gehängt'], a: 0, w: 'Wo? ← hat gehangen.' }
    ] },
    { id: 'u4', typ: 'sortieren', titel: 'Wo? oder Wohin?', ar: 'صنّف الجملة: أين أم إلى أين؟', niveau: 'A2',
      gruppen: ['Wo? + Dativ', 'Wohin? + Akkusativ'], items: [
      { s: 'Ich sitze *im Garten*.', a: 0, w: 'لا حركة.' },
      { s: 'Ich gehe *in den Garten*.', a: 1, w: 'حركة إلى المكان.' },
      { s: 'Das Bild hängt *über dem Sofa*.', a: 0, w: 'لا حركة.' },
      { s: 'Wir fahren *an die Ostsee*.', a: 1, w: 'حركة إلى المكان.' },
      { s: 'Der Bus hält *vor der Schule*.', a: 0, w: 'لا حركة إلى مكان جديد.' },
      { s: 'Er legt die Zeitung *auf den Stuhl*.', a: 1, w: 'legen ← Akkusativ.' },
      { s: 'Die Kinder schwimmen *im See*.', a: 0, w: 'حركة داخل المكان.' },
      { s: 'Sie springt *in den See*.', a: 1, w: 'حركة إلى المكان.' },
      { s: 'Ich warte *an der Haltestelle*.', a: 0, w: 'لا حركة.' },
      { s: 'Stell das Fahrrad *hinter das Haus*!', a: 1, w: 'stellen ← Akkusativ.' }
    ] },
    { id: 'u5', typ: 'luecke', titel: 'Artikel im Akkusativ', ar: 'اكتب الأداة بعد «إلى أين؟»', niveau: 'A2', items: [
      { s: 'Ich lege die Handtücher in ___ Schrank. (der)', a: ['den'], w: 'maskulin ← den.' },
      { s: 'Wir fahren in ___ Schweiz. (die)', a: ['die'], w: 'feminin ← die.' },
      { s: 'Er stellt das Auto in ___ Garage. (die)', a: ['die'], w: 'feminin ← die.' },
      { s: 'Sie setzt sich neben ___ Mann. (ein)', a: ['einen'], w: 'maskulin ← einen.' },
      { s: 'Leg die Tasche auf ___ Stuhl! (dein)', a: ['deinen'], w: 'maskulin ← deinen.' },
      { s: 'Ich hänge die Lampe über ___ Tisch. (der)', a: ['den'], w: 'maskulin ← den.' },
      { s: 'Der Hund läuft hinter ___ Haus. (das)', a: ['das'], w: 'neutral ← das.' },
      { s: 'Wir gehen auf ___ Markt. (der)', a: ['den'], w: 'maskulin ← den.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A2', items: [
      { s: 'Ich lege das Buch auf dem Tisch.', f: 5, k: 'den', w: 'legen ← Akkusativ.' },
      { s: 'Wir fahren morgen an dem Strand und schwimmen.', f: 4, k: 'den', w: 'Wohin? ← an den Strand.' },
      { s: 'Die Kinder spielen auf den Spielplatz.', f: 4, k: 'dem', w: 'Wo? ← auf dem Spielplatz.' },
      { s: 'Ich stelle die Flasche in dem Kühlschrank.', f: 5, k: 'den', w: 'stellen ← Akkusativ.' },
      { s: 'Das Bild hängt jetzt an die Wand im Wohnzimmer.', f: 5, k: 'der', w: 'Wo? ← an der Wand.' },
      { s: 'Ich habe den Schlüssel auf den Tisch gelegt, aber jetzt liegt er nicht mehr auf den Tisch.', f: 15, k: 'dem', w: 'liegen ← Dativ.' },
      { s: 'Setz dich bitte auf dem Stuhl neben mir.', f: 4, k: 'den', w: 'sich setzen ← Akkusativ.' },
      { s: 'Ich denke oft an meiner Familie in Ägypten.', f: 4, k: 'meine', w: 'denken an + Akkusativ.' }
    ] },
    { id: 'u7', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'A2', items: [
      { w: ['Ich', 'stelle', 'die', 'Vase', 'auf', 'den', 'Tisch'], p: '.', alt: [], ar: 'أضع المزهرية على الطاولة.', g: 'stellen + Akkusativ.' },
      { w: ['Die', 'Vase', 'steht', 'auf', 'dem', 'Tisch'], p: '.', alt: [['Auf', 'dem', 'Tisch', 'steht', 'die', 'Vase']], ar: 'المزهرية على الطاولة.', g: 'stehen + Dativ.' },
      { w: ['Wir', 'fahren', 'am', 'Wochenende', 'ans', 'Meer'], p: '.', alt: [['Am', 'Wochenende', 'fahren', 'wir', 'ans', 'Meer']], ar: 'في عطلة نهاية الأسبوع نذهب إلى البحر.', g: 'Wohin? ← ans.' },
      { w: ['Wohin', 'hast', 'du', 'den', 'Schlüssel', 'gelegt'], p: '?', alt: [], ar: 'أين وضعت المفتاح؟', g: 'Wohin + legen.' },
      { w: ['Ich', 'warte', 'auf', 'den', 'Bus'], p: '.', alt: [], ar: 'أنتظر الباص.', g: 'warten auf + Akkusativ.' },
      { w: ['Die', 'Kinder', 'gehen', 'in', 'den', 'Kindergarten'], p: '.', alt: [], ar: 'الأطفال يذهبون إلى الروضة.', g: 'Wohin? ← den.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Feste Verben und Sonderfälle (B1)', ar: 'أفعال ثابتة وحالات خاصة', niveau: 'B1', items: [
      { s: 'Ich freue mich auf ___ Wochenende.', o: ['das', 'dem'], a: 0, w: 'sich freuen auf + Akkusativ.' },
      { s: 'Wir haben lange über ___ Problem gesprochen.', o: ['das', 'dem'], a: 0, w: 'sprechen über + Akkusativ.' },
      { s: 'Pass bitte auf ___ kleinen Bruder auf!', o: ['deinen', 'deinem'], a: 0, w: 'aufpassen auf + Akkusativ.' },
      { s: 'Ich habe mich an ___ kalte Wetter gewöhnt.', o: ['das', 'dem'], a: 0, w: 'sich gewöhnen an + Akkusativ.' },
      { s: 'Wir sind spät in ___ Hotel angekommen.', o: ['dem', 'das'], a: 0, w: 'ankommen in + Dativ.' },
      { s: 'Das Flugzeug landet auf ___ Flughafen Hannover.', o: ['dem', 'den'], a: 0, w: 'landen ← Dativ.' },
      { s: 'Ich parke immer hinter ___ Supermarkt.', o: ['dem', 'den'], a: 0, w: 'parken ← Dativ.' },
      { s: '___ der Arbeit trinke ich einen Kaffee.', o: ['Vor', 'Für', 'Bis'], a: 0, w: 'الزمن ← vor + Dativ.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Der Umzug: Wohin mit den Möbeln?', ar: 'الانتقال: أين نضع الأثاث؟', niveau: 'A2', stimme: 'w',
      saetze: [
        'Heute bekommen wir unsere neuen Möbel, und ich sage den Männern, wohin alles kommt.',
        'Das Sofa stellen wir **an die** Wand **neben das** Fenster.',
        'Den Teppich legen wir **vor das** Sofa.',
        'Die Lampe hängen wir **über den** Esstisch.',
        'Am Abend ist alles fertig: Das Sofa steht **an der** Wand, der Teppich liegt **vor dem** Sofa.',
        'Die Lampe hängt **über dem** Tisch, und die Bücher stehen **im** Regal.',
        'Nur meine Katze sitzt nicht **auf dem** Sofa, sie liegt **unter dem** Bett.',
        'Ich setze mich **auf das** neue Sofa und trinke endlich einen Tee.'
      ],
      fragen: [
        { s: 'Wohin stellen sie das Sofa?', o: ['an die Wand neben das Fenster', 'vor das Bett', 'in die Küche'], a: 0, w: 'an die Wand neben das Fenster.' },
        { s: 'Wo liegt der Teppich am Abend?', o: ['vor dem Sofa', 'unter dem Bett', 'im Flur'], a: 0, w: 'der Teppich liegt vor dem Sofa.' },
        { s: 'Wo ist die Katze?', o: ['unter dem Bett', 'auf dem Sofa', 'im Regal'], a: 0, w: 'sie liegt unter dem Bett.' },
        { s: 'Was macht die Frau am Ende?', o: ['Sie trinkt einen Tee.', 'Sie kauft eine Lampe.', 'Sie geht ins Bett.'], a: 0, w: 'trinke endlich einen Tee.' }
      ] },
    { id: 'h2', titel: 'Ein Ausflug an die Nordsee', ar: 'رحلة إلى بحر الشمال', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        'Am Samstag sind wir mit dem Zug **an die** Nordsee gefahren.',
        'Ich hatte mich schon lange **auf den** Ausflug gefreut.',
        'Zuerst sind wir **in ein** Café **am** Hafen gegangen und haben Fischbrötchen gegessen.',
        'Dann haben wir unsere Handtücher **auf den** Sand gelegt.',
        'Die Kinder sind sofort **ins** Wasser gesprungen, aber das Wasser war sehr kalt!',
        'Ich bin lieber **am** Strand geblieben und habe **in der** Sonne gelegen.',
        'Am Abend sind wir müde **in den** Zug gestiegen.',
        'Ich denke noch oft **an diesen** schönen Tag.'
      ],
      fragen: [
        { s: 'Wohin ist die Familie gefahren?', o: ['an die Nordsee', 'an die Ostsee', 'in die Berge'], a: 0, w: 'an die Nordsee gefahren.' },
        { s: 'Was haben sie im Café gegessen?', o: ['Fischbrötchen', 'Kuchen', 'Pizza'], a: 0, w: 'haben Fischbrötchen gegessen.' },
        { s: 'Wie war das Wasser?', o: ['sehr kalt', 'warm', 'schmutzig'], a: 0, w: 'das Wasser war sehr kalt.' },
        { s: 'Wo ist der Mann geblieben?', o: ['am Strand', 'im Café', 'im Zug'], a: 0, w: 'Ich bin lieber am Strand geblieben.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich gehe in ___ Küche.', o: ['die', 'der', 'den'], a: 0, w: 'Wohin? ← die.' },
    { typ: 'mc', s: 'Mama ist in ___ Küche.', o: ['der', 'die', 'den'], a: 0, w: 'Wo? ← der.' },
    { typ: 'mc', s: 'Er legt den Brief auf ___ Schreibtisch.', o: ['den', 'dem', 'der'], a: 0, w: 'Wohin? ← den.' },
    { typ: 'mc', s: 'Der Brief liegt auf ___ Schreibtisch.', o: ['dem', 'den', 'das'], a: 0, w: 'Wo? ← dem.' },
    { typ: 'mc', s: 'Wir fahren morgen ___ Meer.', o: ['ans', 'am', 'im'], a: 0, w: 'Wohin? ← ans.' },
    { typ: 'mc', s: 'Die Gläser ___ im Schrank.', o: ['stehen', 'stellen', 'gestellt'], a: 0, w: 'Wo? ← stehen.' },
    { typ: 'mc', s: 'Ich ___ die Gläser in den Schrank.', o: ['stelle', 'stehe', 'liege'], a: 0, w: 'Wohin? ← stellen.' },
    { typ: 'mc', s: 'Setzen Sie sich bitte auf ___ Stuhl.', o: ['diesen', 'diesem', 'dieser'], a: 0, w: 'sich setzen ← Akkusativ.' },
    { typ: 'mc', s: 'Ich fliege im Juli ___ Ägypten.', o: ['nach', 'in', 'an'], a: 0, w: 'بلد بدون أداة ← nach.' },
    { typ: 'mc', s: 'Wir warten auf ___ Taxi.', o: ['das', 'dem', 'den'], a: 0, w: 'warten auf + Akkusativ.' },
    { typ: 'mc', s: 'Das Bild ___ schon an der Wand.', o: ['hängt', 'hängen', 'gehängt'], a: 0, w: 'Wo? ← hängt.' },
    { typ: 'mc', s: 'Die Kinder schwimmen ___ See.', o: ['im', 'in den', 'ins'], a: 0, w: 'حركة داخل المكان ← im.' },
    { typ: 'luecke', s: 'Ich gehe heute ___ Kino. (in + das)', a: ['ins'], w: 'Wohin? ← ins.' },
    { typ: 'luecke', s: 'Ich bin gerade ___ Kino. (in + dem)', a: ['im'], w: 'Wo? ← im.' },
    { typ: 'luecke', s: 'Stell die Schuhe vor ___ Tür! (die)', a: ['die'], w: 'Wohin? ← die.' },
    { typ: 'luecke', s: 'Die Schuhe stehen vor ___ Tür. (die)', a: ['der'], w: 'Wo? ← der.' },
    { typ: 'luecke', s: 'Er hängt die Jacke an ___ Haken. (der)', a: ['den'], w: 'Wohin? ← den.' },
    { typ: 'luecke', s: 'Die Katze liegt unter ___ Tisch. (der)', a: ['dem'], w: 'Wo? ← dem.' },
    { typ: 'luecke', s: 'Ich denke an ___ Mutter. (meine)', a: ['meine'], w: 'denken an + Akkusativ.' },
    { typ: 'luecke', s: 'Leg das Handy auf ___ Tisch! (der)', a: ['den'], w: 'Wohin? ← den.' }
  ]
};
