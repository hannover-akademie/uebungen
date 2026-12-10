/* Grammatiktrainer – Modul Perfekt mit sein (A2, Einheit 25)
   Bewegung, Veränderung, sein/bleiben/werden/passieren; haben oder sein; Satzstellung */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['perfekt-sein'] = {
  id: 'perfekt-sein', titel: 'Perfekt mit sein', ar: 'الماضي التام مع sein', niveau: 'A2–B1',
  intro: 'أغلب الأفعال تكوّن Perfekt مع haben. لكن مجموعة مهمة من الأفعال تكوّنه مع sein: أفعال الحركة من مكان إلى مكان، وأفعال التغيّر من حالة إلى حالة، والأفعال sein، bleiben، werden. ستتعلّم هنا كيف تعرف هذه الأفعال، وكيف تختار بين haben و sein.',
  tabVerben: ['🚶', 'الأفعال'],
  tabPraep: ['⚖️', 'haben / sein'],
  verbenTitel: 'Verben mit Perfekt auf sein',
  verbenAr: 'أفعال تكوّن Perfekt مع sein حسب المستوى',
  verbenText: 'في العمود الثالث صيغة Perfekt.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'haben oder sein?',
  praepAr: 'مقارنة: haben أم sein؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. الفعل المساعد والتصريف الثالث بخط عريض. ثم أجب عن الأسئلة. يمكنك إخفاء النص لتتدرّب على الفهم بالسمع فقط.',

  erklaerung: [
    { titel: 'Wann sein?', ar: 'متى نستخدم sein؟', svg: 'perf-sein',
      text: 'نستخدم sein في Perfekt في ثلاث حالات: حركة من مكان إلى مكان (A → B)، أو تغيّر من حالة إلى حالة، أو الأفعال sein، bleiben، werden.',
      bsp: [['Ich **bin** nach Kairo **geflogen**.', 'سافرت بالطائرة إلى القاهرة.'],
            ['Das Baby **ist** um sechs Uhr **aufgewacht**.', 'استيقظ الرضيع الساعة السادسة.'],
            ['Wir **sind** zu Hause **geblieben**.', 'بقينا في البيت.']] },
    { titel: 'Bewegung: von A nach B', ar: 'الحركة من مكان إلى مكان', svg: '',
      text: 'أفعال مثل gehen، kommen، fahren، fliegen، laufen، reisen، umziehen تعني أن الشخص غيّر مكانه، لذلك نستخدم sein.',
      bsp: [['Er **ist** mit dem Bus zur Arbeit **gefahren**.', 'ذهب إلى العمل بالباص.'],
            ['Wann **seid** ihr nach Deutschland **gekommen**?', 'متى جئتم إلى ألمانيا؟'],
            ['Letztes Jahr **sind** wir nach Hannover **umgezogen**.', 'في السنة الماضية انتقلنا إلى هانوفر.']] },
    { titel: 'Veränderung', ar: 'التغيّر من حالة إلى حالة', svg: '',
      text: 'إذا تغيّرت حالة الشخص أو الشيء نستخدم sein، مثل: aufwachen، einschlafen، aufstehen، wachsen، sterben.',
      bsp: [['Ich **bin** vor dem Fernseher **eingeschlafen**.', 'نمت أمام التلفزيون.'],
            ['Die Kinder **sind** schnell **gewachsen**.', 'كبر الأطفال بسرعة.'],
            ['Mein Opa **ist** letztes Jahr **gestorben**.', 'توفّي جدّي في السنة الماضية.']] },
    { titel: 'sein, bleiben, werden, passieren', ar: 'أفعال خاصة', svg: '',
      text: 'هذه الأفعال لا تعني حركة، لكنها تكوّن Perfekt مع sein دائمًا. احفظها: sein → ist gewesen، bleiben → ist geblieben، werden → ist geworden، passieren → ist passiert.',
      bsp: [['Ich **bin** noch nie in Berlin **gewesen**.', 'لم أكن في برلين أبدًا.'],
            ['Sie **ist** Ärztin **geworden**.', 'أصبحت طبيبة.'],
            ['Was **ist** **passiert**?', 'ماذا حدث؟']] },
    { titel: 'Die Formen von sein', ar: 'تصريف sein + التصريف الثالث', svg: 'perf-klammer',
      text: 'نصرّف sein حسب الفاعل، والتصريف الثالث لا يتغيّر ويأتي في آخر الجملة، كما في الرسم.',
      bsp: [['ich **bin** – du **bist** – er/sie/es **ist** gegangen', 'أنا ذهبت – أنت ذهبت – هو/هي ذهب'],
            ['wir **sind** – ihr **seid** – sie/Sie **sind** gegangen', 'نحن ذهبنا – أنتم ذهبتم – هم ذهبوا'],
            ['**Bist** du gestern ins Kino **gegangen**?', 'هل ذهبت أمس إلى السينما؟']] },
    { titel: 'Achtung: haben!', ar: 'انتبه: هنا نستخدم haben', svg: '',
      text: 'إذا كان للفعل مفعول به في Akkusativ نستخدم haben، حتى مع fahren. والأفعال الانعكاسية تأخذ haben دائمًا. وأفعال مثل schlafen، sitzen، stehen تأخذ haben، لأنها لا تعني حركة ولا تغيّرًا.',
      bsp: [['Ich **habe** meine Mutter zum Arzt **gefahren**.', 'أوصلت أمي بالسيارة إلى الطبيب.'],
            ['Wir **haben** uns **beeilt**.', 'استعجلنا.'],
            ['Ich **habe** zehn Stunden **geschlafen**.', 'نمت عشر ساعات.']] },
    { titel: 'Perfekt im Satz', ar: 'موقع الفعل في الجملة', svg: '',
      text: 'في الجملة الرئيسية: sein في الموقع الثاني، والتصريف الثالث في الآخر. وفي الجملة الفرعية: التصريف الثالث ثم sein في الآخر.',
      bsp: [['Gestern **bin** ich spät nach Hause **gekommen**.', 'أمس رجعت إلى البيت متأخّرًا.'],
            ['Ich bin müde, weil ich früh **aufgestanden bin**.', 'أنا متعب لأنني استيقظت مبكرًا.'],
            ['Weißt du, wann der Zug **abgefahren ist**?', 'هل تعرف متى غادر القطار؟']] },
    { titel: 'Mehr Verben (B1)', ar: 'أفعال أكثر في B1', svg: '',
      text: 'في B1 تتعلّم أفعالًا أخرى مع sein، مثل: verschwinden، entstehen، aufwachsen، auswandern، steigen، gelingen. وفي جنوب ألمانيا والنمسا يقول الناس أيضًا: Ich bin gesessen، لكن في الامتحان استخدم habe gesessen.',
      bsp: [['Ich **bin** in Alexandria **aufgewachsen**.', 'نشأت في الإسكندرية.'],
            ['Die Preise **sind** stark **gestiegen**.', 'ارتفعت الأسعار كثيرًا.'],
            ['Mein Schlüssel **ist** **verschwunden**.', 'اختفى مفتاحي.']] }
  ],

  tabellen: [
    { titel: 'sein im Perfekt', ar: 'تصريف sein + التصريف الثالث',
      kopf: ['Person', 'sein', 'Partizip II'],
      zeilen: [['ich', 'bin', 'gefahren'], ['du', 'bist', 'gefahren'], ['er / sie / es', 'ist', 'gefahren'], ['wir', 'sind', 'gefahren'], ['ihr', 'seid', 'gefahren'], ['sie / Sie', 'sind', 'gefahren']] },
    { titel: 'Drei Gruppen', ar: 'ثلاث مجموعات',
      kopf: ['Gruppe', 'Verben', 'Beispiel'],
      zeilen: [['Bewegung A → B', 'gehen, kommen, fahren, fliegen, laufen, reisen, umziehen, ankommen', 'Ich bin nach Hause gegangen.'], ['Veränderung', 'aufstehen, aufwachen, einschlafen, wachsen, sterben, aufwachsen', 'Er ist früh aufgewacht.'], ['besondere Verben', 'sein, bleiben, werden, passieren, gelingen, geschehen', 'Was ist passiert?']] },
    { titel: 'Partizip II: regelmäßig und unregelmäßig', ar: 'التصريف الثالث المنتظم وغير المنتظم',
      kopf: ['Infinitiv', 'Perfekt', 'Typ'],
      zeilen: [['reisen', 'ist gereist', 'ge-…-t'], ['wandern', 'ist gewandert', 'ge-…-t'], ['passieren', 'ist passiert', '-ieren: بدون ge'], ['gehen', 'ist gegangen', 'ge-…-en'], ['fahren', 'ist gefahren', 'ge-…-en'], ['ankommen', 'ist angekommen', 'an-ge-…-en'], ['einschlafen', 'ist eingeschlafen', 'ein-ge-…-en'], ['verschwinden', 'ist verschwunden', 'بدون ge']] },
    { titel: 'Typische Fehler', ar: 'أخطاء شائعة',
      kopf: ['falsch', 'richtig'],
      zeilen: [['Ich habe nach Berlin gefahren.', 'Ich bin nach Berlin gefahren.'], ['Was hat passiert?', 'Was ist passiert?'], ['Ich bin gut geschlafen.', 'Ich habe gut geschlafen.'], ['Er hat zu Hause geblieben.', 'Er ist zu Hause geblieben.'], ['Ich bin mich beeilt.', 'Ich habe mich beeilt.'], ['Sie hat krank geworden.', 'Sie ist krank geworden.']] }
  ],

  // [Verb, Arabisch, Perfekt, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['gehen', 'يذهب ماشيًا', 'ist gegangen', 'Ich **bin** zum Arzt **gegangen**.', 'ذهبت إلى الطبيب.'],
      ['kommen', 'يأتي', 'ist gekommen', 'Sie **ist** zu spät **gekommen**.', 'جاءت متأخّرة.'],
      ['fahren', 'يسافر / يركب', 'ist gefahren', 'Wir **sind** mit dem Zug **gefahren**.', 'سافرنا بالقطار.'],
      ['fliegen', 'يطير / يسافر جوًّا', 'ist geflogen', '**Bist** du nach Kairo **geflogen**?', 'هل سافرت بالطائرة إلى القاهرة؟'],
      ['laufen', 'يجري / يمشي', 'ist gelaufen', 'Ich **bin** zum Bus **gelaufen**.', 'جريت إلى الباص.'],
      ['aufstehen', 'يستيقظ وينهض', 'ist aufgestanden', 'Er **ist** um sechs **aufgestanden**.', 'نهض الساعة السادسة.'],
      ['bleiben', 'يبقى', 'ist geblieben', 'Sie **ist** im Bett **geblieben**.', 'بقيت في السرير.'],
      ['sein', 'يكون', 'ist gewesen', 'Wo **bist** du **gewesen**?', 'أين كنت؟'],
      ['ankommen', 'يصل', 'ist angekommen', 'Der Zug **ist** pünktlich **angekommen**.', 'وصل القطار في موعده.'],
      ['einsteigen', 'يركب', 'ist eingestiegen', 'Ich **bin** in den Bus **eingestiegen**.', 'ركبت الباص.'],
      ['aussteigen', 'ينزل', 'ist ausgestiegen', 'Wir **sind** am Bahnhof **ausgestiegen**.', 'نزلنا عند المحطة.'],
      ['umsteigen', 'يغيّر وسيلة المواصلات', 'ist umgestiegen', 'Ich **bin** in Köln **umgestiegen**.', 'غيّرت القطار في كولونيا.'],
      ['schwimmen', 'يسبح', 'ist geschwommen', 'Wir **sind** im Meer **geschwommen**.', 'سبحنا في البحر.'],
      ['reisen', 'يسافر', 'ist gereist', 'Sie **ist** nach Luxor **gereist**.', 'سافرت إلى الأقصر.']
    ],
    a2: [
      ['umziehen', 'ينتقل إلى سكن آخر', 'ist umgezogen', 'Wir **sind** nach Linden **umgezogen**.', 'انتقلنا إلى ليندن.'],
      ['einschlafen', 'يغفو', 'ist eingeschlafen', 'Das Kind **ist** schnell **eingeschlafen**.', 'نام الطفل بسرعة.'],
      ['aufwachen', 'يستيقظ', 'ist aufgewacht', 'Ich **bin** nachts **aufgewacht**.', 'استيقظت في الليل.'],
      ['werden', 'يصبح', 'ist geworden', 'Es **ist** kalt **geworden**.', 'أصبح الجو باردًا.'],
      ['passieren', 'يحدث', 'ist passiert', 'Was **ist** dir **passiert**?', 'ماذا حدث لك؟'],
      ['sterben', 'يموت', 'ist gestorben', 'Ihre Katze **ist** **gestorben**.', 'ماتت قطتها.'],
      ['wachsen', 'ينمو / يكبر', 'ist gewachsen', 'Die Blumen **sind** schnell **gewachsen**.', 'نمت الورود بسرعة.'],
      ['fallen', 'يسقط', 'ist gefallen', 'Das Glas **ist** auf den Boden **gefallen**.', 'سقط الكوب على الأرض.'],
      ['abfahren', 'يغادر', 'ist abgefahren', 'Der Bus **ist** schon **abgefahren**.', 'غادر الباص بالفعل.'],
      ['zurückkommen', 'يعود', 'ist zurückgekommen', 'Wann **bist** du **zurückgekommen**?', 'متى عدت؟'],
      ['spazieren gehen', 'يتنزّه', 'ist spazieren gegangen', 'Wir **sind** am Maschsee **spazieren gegangen**.', 'تنزّهنا عند بحيرة ماش.'],
      ['Rad fahren', 'يركب الدراجة', 'ist Rad gefahren', 'Er **ist** zur Schule **Rad gefahren**.', 'ذهب إلى المدرسة بالدراجة.'],
      ['wandern', 'يتجوّل مشيًا', 'ist gewandert', 'Wir **sind** im Harz **gewandert**.', 'تجوّلنا مشيًا في جبال هارتس.'],
      ['folgen', 'يتبع', 'ist gefolgt', 'Der Hund **ist** mir **gefolgt**.', 'تبعني الكلب.'],
      ['begegnen', 'يقابل صدفة', 'ist begegnet', 'Ich **bin** ihr im Park **begegnet**.', 'قابلتها صدفة في الحديقة.']
    ],
    b1: [
      ['aufwachsen', 'ينشأ', 'ist aufgewachsen', 'Ich **bin** in Assiut **aufgewachsen**.', 'نشأت في أسيوط.'],
      ['auswandern', 'يهاجر (من بلده)', 'ist ausgewandert', 'Seine Familie **ist** nach Kanada **ausgewandert**.', 'هاجرت عائلته إلى كندا.'],
      ['einwandern', 'يهاجر (إلى بلد)', 'ist eingewandert', 'Viele Menschen **sind** nach Deutschland **eingewandert**.', 'هاجر كثير من الناس إلى ألمانيا.'],
      ['verschwinden', 'يختفي', 'ist verschwunden', 'Meine Brille **ist** **verschwunden**.', 'اختفت نظارتي.'],
      ['entstehen', 'ينشأ / يتكوّن', 'ist entstanden', 'So **ist** die Idee **entstanden**.', 'هكذا نشأت الفكرة.'],
      ['gelingen', 'ينجح', 'ist gelungen', 'Der Kuchen **ist** mir **gelungen**.', 'نجحت الكعكة معي.'],
      ['geschehen', 'يحدث', 'ist geschehen', 'Der Unfall **ist** nachts **geschehen**.', 'وقع الحادث ليلًا.'],
      ['steigen', 'يرتفع / يصعد', 'ist gestiegen', 'Die Mieten **sind** **gestiegen**.', 'ارتفعت الإيجارات.'],
      ['sinken', 'ينخفض', 'ist gesunken', 'Die Temperatur **ist** **gesunken**.', 'انخفضت درجة الحرارة.'],
      ['scheitern', 'يفشل', 'ist gescheitert', 'Das Projekt **ist** **gescheitert**.', 'فشل المشروع.'],
      ['erschrecken', 'يفزع', 'ist erschrocken', 'Ich **bin** sehr **erschrocken**.', 'فزعت جدًا.'],
      ['zerbrechen', 'ينكسر', 'ist zerbrochen', 'Der Teller **ist** **zerbrochen**.', 'انكسر الطبق.'],
      ['vorkommen', 'يحدث / يوجد', 'ist vorgekommen', 'So etwas **ist** noch nie **vorgekommen**.', 'لم يحدث شيء كهذا من قبل.'],
      ['explodieren', 'ينفجر', 'ist explodiert', 'Eine Gasflasche **ist** **explodiert**.', 'انفجرت أسطوانة غاز.']
    ]
  },

  // [Paar, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['fahren: sein / haben', 'بدون مفعول / مع مفعول', 'Ich **bin** nach Bremen **gefahren**. – Ich **habe** das Auto **gefahren**.', 'سافرت إلى بريمن. – قدت السيارة.', '', 'مع مفعول في Akkusativ ← haben.'],
    ['schlafen ↔ einschlafen', 'ينام ↔ يغفو', 'Ich **habe** gut **geschlafen**. – Ich **bin** sofort **eingeschlafen**.', 'نمت جيدًا. – غفوت فورًا.', '', 'einschlafen = تغيّر.'],
    ['wecken ↔ aufwachen', 'يوقظ ↔ يستيقظ', 'Mama **hat** mich **geweckt**. – Ich **bin** **aufgewacht**.', 'ماما أيقظتني. – استيقظت.', '', ''],
    ['wohnen ↔ umziehen', 'يسكن ↔ ينتقل', 'Ich **habe** in Kairo **gewohnt**. – Ich **bin** nach Hannover **umgezogen**.', 'سكنت في القاهرة. – انتقلت إلى هانوفر.', '', ''],
    ['besuchen ↔ reisen', 'يزور ↔ يسافر', 'Ich **habe** meine Tante **besucht**. – Ich **bin** nach Assuan **gereist**.', 'زرت خالتي. – سافرت إلى أسوان.', '', 'besuchen + Akkusativ.'],
    ['machen ↔ passieren', 'يعمل ↔ يحدث', 'Was **hast** du **gemacht**? – Was **ist** **passiert**?', 'ماذا فعلت؟ – ماذا حدث؟', '', ''],
    ['haben ↔ werden', 'يملك ↔ يصبح', 'Sie **hat** Fieber **gehabt**. – Sie **ist** krank **geworden**.', 'كانت عندها حمّى. – مرضت.', '', ''],
    ['wohnen ↔ bleiben', 'يسكن ↔ يبقى', 'Er **hat** bei uns **gewohnt**. – Er **ist** bei uns **geblieben**.', 'سكن عندنا. – بقي عندنا.', '', ''],
    ['aufhören ↔ aufstehen', 'يتوقّف ↔ ينهض', 'Es **hat** **aufgehört** zu regnen. – Ich **bin** **aufgestanden**.', 'توقّف المطر. – نهضت.', '', ''],
    ['sich beeilen', 'يستعجل', 'Wir **haben** uns **beeilt**.', 'استعجلنا.', '', 'الأفعال الانعكاسية ← haben.'],
    ['sitzen / stehen / liegen', 'يجلس / يقف / يرقد', 'Ich **habe** im Wartezimmer **gesessen**.', 'جلست في غرفة الانتظار.', '', 'في الجنوب: bin gesessen.'],
    ['anfangen / beginnen', 'يبدأ', 'Der Kurs **hat** um neun **angefangen**.', 'بدأ الكورس الساعة التاسعة.', '', 'ليس تغيّرًا في المكان ← haben.']
  ],
  praepHinweis: 'اسأل نفسك: هل يوجد مفعول به في Akkusativ؟ ← haben. هل غيّر الشخص مكانه أو حالته؟ ← sein.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'haben oder sein?', ar: 'اختر الفعل المساعد', niveau: 'A2', items: [
      { s: 'Ich ___ gestern ins Kino gegangen.', o: ['bin', 'habe'], a: 0, w: 'gehen ← sein.' },
      { s: 'Wir ___ einen Film gesehen.', o: ['haben', 'sind'], a: 0, w: 'sehen + Akkusativ ← haben.' },
      { s: 'Wann ___ du aufgestanden?', o: ['bist', 'hast'], a: 0, w: 'aufstehen ← sein.' },
      { s: 'Sie ___ lange im Büro geblieben.', o: ['ist', 'hat'], a: 0, w: 'bleiben ← sein.' },
      { s: 'Ihr ___ sehr gut gekocht!', o: ['habt', 'seid'], a: 0, w: 'kochen ← haben.' },
      { s: 'Der Zug ___ um 8 Uhr abgefahren.', o: ['ist', 'hat'], a: 0, w: 'abfahren ← sein.' },
      { s: 'Was ___ passiert?', o: ['ist', 'hat'], a: 0, w: 'passieren ← sein.' },
      { s: 'Ich ___ heute Nacht schlecht geschlafen.', o: ['habe', 'bin'], a: 0, w: 'schlafen ← haben.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Die Form von sein', ar: 'اكتب صيغة sein الصحيحة', niveau: 'A2', items: [
      { s: 'Ich ___ nach Hause gefahren.', a: ['bin'], w: 'ich ← bin.' },
      { s: '___ du schon mal in Hamburg gewesen?', a: ['Bist'], w: 'du ← bist.' },
      { s: 'Mein Bruder ___ Ingenieur geworden.', a: ['ist'], w: 'er ← ist.' },
      { s: 'Wir ___ am Wochenende gewandert.', a: ['sind'], w: 'wir ← sind.' },
      { s: '___ ihr gut angekommen?', a: ['Seid'], w: 'ihr ← seid.' },
      { s: 'Die Kinder ___ früh eingeschlafen.', a: ['sind'], w: 'sie (Plural) ← sind.' },
      { s: 'Frau Klein, wann ___ Sie nach Deutschland gekommen?', a: ['sind'], w: 'Sie ← sind.' },
      { s: 'Das Handy ___ ins Wasser gefallen.', a: ['ist'], w: 'es ← ist.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Partizip II', ar: 'اكتب التصريف الثالث', niveau: 'A2', items: [
      { s: 'Ich bin mit dem Flugzeug ___. (fliegen)', a: ['geflogen'], w: 'fliegen ← geflogen.' },
      { s: 'Wir sind in Köln ___. (umsteigen)', a: ['umgestiegen'], w: 'umsteigen ← umgestiegen.' },
      { s: 'Er ist im Sommer nach Ägypten ___. (reisen)', a: ['gereist'], w: 'reisen ← gereist.' },
      { s: 'Sie ist um 7 Uhr ___. (aufwachen)', a: ['aufgewacht'], w: 'aufwachen ← aufgewacht.' },
      { s: 'Wo bist du gestern ___? (sein)', a: ['gewesen'], w: 'sein ← gewesen.' },
      { s: 'Das Wetter ist schlecht ___. (werden)', a: ['geworden'], w: 'werden ← geworden.' },
      { s: 'Der Bus ist pünktlich ___. (ankommen)', a: ['angekommen'], w: 'ankommen ← angekommen.' },
      { s: 'Wir sind zwei Wochen in Alexandria ___. (bleiben)', a: ['geblieben'], w: 'bleiben ← geblieben.' }
    ] },
    { id: 'u4', typ: 'sortieren', titel: 'Sortiere die Verben', ar: 'صنّف الفعل المظلّل: Perfekt مع haben أم sein؟', niveau: 'A2',
      gruppen: ['haben', 'sein'], items: [
      { s: '*arbeiten*', a: 0, w: 'لا حركة ولا تغيّر.' },
      { s: '*fahren* (nach Berlin)', a: 1, w: 'حركة A → B.' },
      { s: '*schlafen*', a: 0, w: 'لا تغيّر.' },
      { s: '*einschlafen*', a: 1, w: 'تغيّر.' },
      { s: '*bleiben*', a: 1, w: 'فعل خاص.' },
      { s: '*besuchen*', a: 0, w: '+ Akkusativ.' },
      { s: '*werden*', a: 1, w: 'فعل خاص.' },
      { s: '*sich beeilen*', a: 0, w: 'انعكاسي.' },
      { s: '*ankommen*', a: 1, w: 'حركة.' },
      { s: '*essen*', a: 0, w: '+ Akkusativ.' }
    ] },
    { id: 'u5', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'A2', items: [
      { w: ['Ich', 'bin', 'gestern', 'nach', 'Berlin', 'gefahren'], p: '.', alt: [['Gestern', 'bin', 'ich', 'nach', 'Berlin', 'gefahren']], ar: 'سافرت أمس إلى برلين.', g: 'sein في الموقع الثاني، والتصريف الثالث في الآخر.' },
      { w: ['Wann', 'bist', 'du', 'aufgestanden'], p: '?', alt: [], ar: 'متى استيقظت؟', g: 'سؤال بأداة استفهام.' },
      { w: ['Seid', 'ihr', 'gut', 'angekommen'], p: '?', alt: [], ar: 'هل وصلتم بخير؟', g: 'سؤال نعم / لا.' },
      { w: ['Sie', 'ist', 'zu', 'Hause', 'geblieben'], p: '.', alt: [], ar: 'بقيت في البيت.', g: 'التصريف الثالث في الآخر.' },
      { w: ['Wir', 'sind', 'mit', 'dem', 'Zug', 'gefahren'], p: '.', alt: [['Mit', 'dem', 'Zug', 'sind', 'wir', 'gefahren']], ar: 'سافرنا بالقطار.', g: 'sein في الموقع الثاني.' },
      { w: ['Was', 'ist', 'gestern', 'passiert'], p: '?', alt: [], ar: 'ماذا حدث أمس؟', g: 'passieren ← sein.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A2', items: [
      { s: 'Ich habe gestern nach Kairo geflogen.', f: 1, k: 'bin', w: 'fliegen ← sein.' },
      { s: 'Wir sind lange im Park geblieben und haben nach Hause gegangen.', f: 7, k: 'sind', w: 'gehen ← sein.' },
      { s: 'Er ist heute um sechs Uhr aufgestanden und hat sofort zur Arbeit gefahren.', f: 8, k: 'ist', w: 'fahren بدون مفعول ← sein.' },
      { s: 'Was hat dir passiert?', f: 1, k: 'ist', w: 'passieren ← sein.' },
      { s: 'Ich bin gestern Abend früh geschlafen.', f: 1, k: 'habe', w: 'schlafen ← haben.' },
      { s: 'Bist du gestern deine Oma besucht?', f: 0, k: 'Hast', w: 'besuchen ← haben.' },
      { s: 'Wir sind in eine neue Wohnung umgezieht und sind sehr glücklich.', f: 6, k: 'umgezogen', w: 'umziehen ← umgezogen.' },
      { s: 'Ich habe mich beeilt, aber ich habe den Bus verpasst, deshalb habe ich zu Fuß gegangen.', f: 11, k: 'bin', w: 'gehen ← sein.' }
    ] },
    { id: 'u7', typ: 'mc', titel: 'Erzähl im Perfekt', ar: 'اختر الجملة الصحيحة', niveau: 'A2', items: [
      { s: 'Präsens: Ich fahre nach Hause. → Perfekt:', o: ['Ich bin nach Hause gefahren.', 'Ich habe nach Hause gefahren.', 'Ich bin nach Hause gefahrt.'], a: 0, w: 'sein + gefahren.' },
      { s: 'Präsens: Er wird Lehrer. → Perfekt:', o: ['Er ist Lehrer geworden.', 'Er hat Lehrer geworden.', 'Er ist Lehrer gewordet.'], a: 0, w: 'sein + geworden.' },
      { s: 'Präsens: Wir steigen in Hannover aus. → Perfekt:', o: ['Wir sind in Hannover ausgestiegen.', 'Wir haben in Hannover ausgestiegen.', 'Wir sind in Hannover geaussteigt.'], a: 0, w: 'sein + ausgestiegen.' },
      { s: 'Präsens: Sie schläft schnell ein. → Perfekt:', o: ['Sie ist schnell eingeschlafen.', 'Sie hat schnell eingeschlafen.', 'Sie ist schnell eingeschläft.'], a: 0, w: 'sein + eingeschlafen.' },
      { s: 'Präsens: Ich bin krank. → Perfekt:', o: ['Ich bin krank gewesen.', 'Ich habe krank gewesen.', 'Ich bin krank geseint.'], a: 0, w: 'sein + gewesen.' },
      { s: 'Präsens: Du bleibst zu Hause. → Perfekt:', o: ['Du bist zu Hause geblieben.', 'Du hast zu Hause geblieben.', 'Du bist zu Hause gebleibt.'], a: 0, w: 'sein + geblieben.' },
      { s: 'Präsens: Wir laufen zum Bahnhof. → Perfekt:', o: ['Wir sind zum Bahnhof gelaufen.', 'Wir haben zum Bahnhof gelaufen.', 'Wir sind zum Bahnhof gelauft.'], a: 0, w: 'sein + gelaufen.' },
      { s: 'Präsens: Ihr kommt spät. → Perfekt:', o: ['Ihr seid spät gekommen.', 'Ihr habt spät gekommen.', 'Ihr seid spät gekommt.'], a: 0, w: 'sein + gekommen.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Gemischt (B1)', ar: 'تمرين شامل', niveau: 'A2–B1', items: [
      { s: 'Ich ___ meinen Sohn zur Schule gefahren.', o: ['habe', 'bin'], a: 0, w: 'fahren + Akkusativ ← haben.' },
      { s: 'Ich ___ in Mansura aufgewachsen.', o: ['bin', 'habe'], a: 0, w: 'aufwachsen ← sein.' },
      { s: 'Die Preise ___ im letzten Jahr gestiegen.', o: ['sind', 'haben'], a: 0, w: 'steigen ← sein.' },
      { s: 'Wir ___ uns sehr über das Geschenk gefreut.', o: ['haben', 'sind'], a: 0, w: 'انعكاسي ← haben.' },
      { s: 'Der Kurs ___ um neun Uhr angefangen.', o: ['hat', 'ist'], a: 0, w: 'anfangen ← haben.' },
      { s: 'Meine Geldbörse ___ verschwunden.', o: ['ist', 'hat'], a: 0, w: 'verschwinden ← sein.' },
      { s: 'Ich weiß nicht, wann der Unfall ___.', o: ['passiert ist', 'ist passiert', 'passiert hat'], a: 0, w: 'في الجملة الفرعية: ist في الآخر.' },
      { s: 'Es ___ endlich aufgehört zu regnen.', o: ['hat', 'ist'], a: 0, w: 'aufhören ← haben.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Urlaub in Ägypten', ar: 'إجازة في مصر', niveau: 'A2', stimme: 'w',
      saetze: [
        'Im Sommer **bin** ich mit meiner Familie nach Ägypten **geflogen**.',
        'Wir **sind** in Kairo **angekommen** und **sind** zuerst zu meinen Eltern **gefahren**.',
        'Dort **sind** wir eine Woche **geblieben**.',
        'Dann **sind** wir mit dem Zug nach Luxor **gereist**.',
        'Jeden Morgen **bin** ich sehr früh **aufgestanden**, weil es mittags zu heiß war.',
        'Einmal **ist** etwas Lustiges **passiert**: Mein Sohn **ist** im Zug **eingeschlafen**.',
        'Wir **sind** in Luxor **ausgestiegen**, aber er hat immer noch geschlafen!',
        'Nach drei Wochen **sind** wir müde, aber glücklich nach Hannover **zurückgekommen**.'
      ],
      fragen: [
        { s: 'Wie ist die Familie nach Ägypten gereist?', o: ['mit dem Flugzeug', 'mit dem Zug', 'mit dem Auto'], a: 0, w: 'bin ich … nach Ägypten geflogen.' },
        { s: 'Wie lange ist die Familie bei den Eltern geblieben?', o: ['eine Woche', 'drei Wochen', 'zwei Tage'], a: 0, w: 'Dort sind wir eine Woche geblieben.' },
        { s: 'Warum ist die Frau früh aufgestanden?', o: ['Es war mittags zu heiß.', 'Der Zug ist früh abgefahren.', 'Ihr Sohn ist früh aufgewacht.'], a: 0, w: 'weil es mittags zu heiß war.' },
        { s: 'Was ist im Zug passiert?', o: ['Der Sohn ist eingeschlafen.', 'Der Sohn ist ausgestiegen.', 'Der Zug ist stehen geblieben.'], a: 0, w: 'Mein Sohn ist im Zug eingeschlafen.' }
      ] },
    { id: 'h2', titel: 'Ein verrückter Morgen', ar: 'صباح غريب', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        'Heute **bin** ich zu spät **aufgewacht**, weil mein Handy leer war.',
        'Ich **habe** mich sehr **beeilt** und **habe** nicht **gefrühstückt**.',
        'Dann **bin** ich zur Haltestelle **gelaufen**, aber der Bus **ist** gerade **abgefahren**.',
        'Also **bin** ich mit dem Fahrrad **gefahren**.',
        'Unterwegs **ist** es plötzlich kalt **geworden**, und es **hat** **geregnet**.',
        'Im Büro **bin** ich nass und müde **angekommen**.',
        'Mein Chef hat gelacht und gesagt: Heute **ist** die Besprechung ausgefallen.',
        'Ich bin also ganz umsonst so schnell gefahren!'
      ],
      fragen: [
        { s: 'Warum ist der Mann zu spät aufgewacht?', o: ['Sein Handy war leer.', 'Er war krank.', 'Er hat lange gearbeitet.'], a: 0, w: 'weil mein Handy leer war.' },
        { s: 'Warum hat er den Bus nicht genommen?', o: ['Der Bus ist gerade abgefahren.', 'Der Bus war voll.', 'Er hatte kein Ticket.'], a: 0, w: 'der Bus ist gerade abgefahren.' },
        { s: 'Wie ist er ins Büro gekommen?', o: ['mit dem Fahrrad', 'mit dem Bus', 'zu Fuß'], a: 0, w: 'bin ich mit dem Fahrrad gefahren.' },
        { s: 'Was hat der Chef gesagt?', o: ['Die Besprechung ist ausgefallen.', 'Er ist zu spät.', 'Er soll nach Hause gehen.'], a: 0, w: 'Heute ist die Besprechung ausgefallen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Wir ___ nach Hamburg gefahren.', o: ['sind', 'haben', 'seid'], a: 0, w: 'wir + sein.' },
    { typ: 'mc', s: 'Ich ___ einen Brief geschrieben.', o: ['habe', 'bin', 'hat'], a: 0, w: 'schreiben ← haben.' },
    { typ: 'mc', s: 'Wann ___ ihr angekommen?', o: ['seid', 'habt', 'sind'], a: 0, w: 'ihr ← seid.' },
    { typ: 'mc', s: 'Er ist um sieben Uhr ___.', o: ['aufgestanden', 'aufgesteht', 'geaufstanden'], a: 0, w: 'aufstehen ← aufgestanden.' },
    { typ: 'mc', s: 'Was ___ passiert?', o: ['ist', 'hat', 'bist'], a: 0, w: 'passieren ← sein.' },
    { typ: 'mc', s: 'Sie ___ gut geschlafen.', o: ['hat', 'ist', 'sind'], a: 0, w: 'schlafen ← haben.' },
    { typ: 'mc', s: 'Mein Sohn ist groß ___.', o: ['geworden', 'gewordet', 'gewesen'], a: 0, w: 'werden ← geworden.' },
    { typ: 'mc', s: 'Ich ___ noch nie in Österreich gewesen.', o: ['bin', 'habe', 'war'], a: 0, w: 'sein ← ist gewesen.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Ich bin zu Hause geblieben.', 'Ich habe zu Hause geblieben.', 'Ich bin geblieben zu Hause.'], a: 0, w: 'bleiben ← sein، والتصريف الثالث في الآخر.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Ich habe meine Tante besucht.', 'Ich bin meine Tante besucht.', 'Ich habe meine Tante besuchen.'], a: 0, w: 'besuchen ← haben.' },
    { typ: 'mc', s: 'Ich bin froh, dass du gut ___.', o: ['angekommen bist', 'bist angekommen', 'angekommen hast'], a: 0, w: 'في الجملة الفرعية: bist في الآخر.' },
    { typ: 'mc', s: 'Ich ___ mein Auto in die Werkstatt gefahren.', o: ['habe', 'bin', 'ist'], a: 0, w: 'fahren + Akkusativ ← haben.' },
    { typ: 'luecke', s: 'Ich ___ gestern spazieren gegangen.', a: ['bin'], w: 'gehen ← sein.' },
    { typ: 'luecke', s: '___ du gut nach Hause gekommen?', a: ['Bist'], w: 'du ← bist.' },
    { typ: 'luecke', s: 'Wir sind nach Assuan ___. (reisen)', a: ['gereist'], w: 'reisen ← gereist.' },
    { typ: 'luecke', s: 'Das Baby ist endlich ___. (einschlafen)', a: ['eingeschlafen'], w: 'einschlafen ← eingeschlafen.' },
    { typ: 'luecke', s: 'Sie ist letztes Jahr nach Berlin ___. (umziehen)', a: ['umgezogen'], w: 'umziehen ← umgezogen.' },
    { typ: 'luecke', s: 'Er ist mit dem Flugzeug ___. (fliegen)', a: ['geflogen'], w: 'fliegen ← geflogen.' },
    { typ: 'luecke', s: 'Die Kinder ___ im Meer geschwommen.', a: ['sind'], w: 'sie (Plural) ← sind.' },
    { typ: 'luecke', s: 'Wo ___ ihr gestern gewesen?', a: ['seid'], w: 'ihr ← seid.' }
  ]
};
