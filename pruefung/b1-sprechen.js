/* Prüfungstraining B1 – Sprechen Teil 2 (Präsentation) und Teil 3 (Rückmeldung + Fragen)
   Eigene Themen, Format Goethe-/ÖSD-Zertifikat B1 (5 Folien, ca. 3 Min.; Teil 3 ca. 2 Min.) */
(function () {
  var ANW = [
    'Stellen Sie Ihr Thema vor. Erklären Sie den Inhalt und die Struktur Ihrer Präsentation.',
    'Berichten Sie von Ihrer Situation oder einem Erlebnis im Zusammenhang mit dem Thema.',
    'Berichten Sie von der Situation in Ihrem Heimatland und geben Sie Beispiele.',
    'Nennen Sie die Vor- und Nachteile und sagen Sie dazu Ihre Meinung. Geben Sie auch Beispiele.',
    'Beenden Sie Ihre Präsentation und bedanken Sie sich bei den Zuhörerinnen und Zuhörern.'
  ];
  var ANW_AR = [
    'قدّم موضوعك، واشرح محتوى العرض وأجزاءه.',
    'احكِ عن وضعك أنت أو عن تجربة مررت بها لها علاقة بالموضوع.',
    'احكِ عن الوضع في بلدك (مصر)، واذكر أمثلة.',
    'اذكر المزايا والعيوب، وقل رأيك، واذكر أمثلة.',
    'اختم العرض، واشكر المستمعين.'
  ];
  var THEMEN = [
    { nr: 1, frage: 'Online einkaufen – praktisch oder gefährlich?', zitat: '„Das Paket ist da – aber die Jacke ist zu klein!“', frage_ar: 'التسوّق عبر الإنترنت: عملي أم خطير؟',
      folien: ['Meine persönlichen Erfahrungen', 'Online-Shopping in meinem Heimatland', 'Vor- und Nachteile & Meine Meinung', 'Abschluss & Dank'],
      muster: [
        'Liebe Zuhörerinnen und Zuhörer, ich möchte Ihnen heute ein Thema vorstellen, das fast jeden von uns betrifft: „Online einkaufen – praktisch oder gefährlich?“ Zuerst erzähle ich von meinen eigenen Erfahrungen. Danach berichte ich, wie die Situation in meinem Heimatland Ägypten ist. Anschließend spreche ich über die Vor- und Nachteile und sage meine Meinung. Zum Schluss fasse ich alles kurz zusammen.',
        'Ich selbst kaufe sehr oft online ein, vor allem Kleidung und Bücher. Letztes Jahr habe ich aber eine schlechte Erfahrung gemacht: Ich habe im Internet eine Jacke bestellt, aber sie war viel zu klein, und die Farbe war ganz anders als auf dem Foto. Die Rücksendung hat fast drei Wochen gedauert. Seitdem lese ich immer zuerst die Bewertungen anderer Kunden.',
        'In meinem Heimatland Ägypten wird Online-Shopping immer beliebter, besonders bei jungen Leuten in großen Städten wie Kairo und Alexandria. Viele bestellen zum Beispiel Essen oder Elektrogeräte über Apps. Die meisten Menschen bezahlen aber lieber bar, wenn die Ware kommt, weil sie Angst haben, ihre Kartendaten im Internet anzugeben. Auf dem Land kaufen die Leute dagegen meistens noch auf dem Markt ein.',
        'Online einkaufen hat viele Vorteile: Man spart Zeit, kann Preise leicht vergleichen und rund um die Uhr bestellen. Für ältere oder kranke Menschen ist das außerdem sehr praktisch. Auf der anderen Seite gibt es auch Nachteile. Man kann die Ware nicht anfassen oder anprobieren, und manchmal gibt es Betrug mit falschen Shops. Außerdem haben kleine Geschäfte in der Stadt immer weniger Kunden. Meiner Meinung nach ist Online-Shopping praktisch, wenn man vorsichtig ist und nur bei bekannten Shops bestellt.',
        'Damit komme ich zum Schluss. Zusammenfassend kann man sagen, dass Online-Shopping unser Leben leichter macht, aber man muss gut aufpassen. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?'
      ] },
    { nr: 2, frage: 'Sollen Kinder im Haushalt helfen?', zitat: '„Mama, warum muss ich schon wieder den Tisch decken?“', frage_ar: 'هل يجب أن يساعد الأطفال في أعمال البيت؟',
      folien: ['Meine persönlichen Erfahrungen', 'Die Situation in meinem Heimatland', 'Vor- und Nachteile & Meine Meinung', 'Abschluss & Dank'],
      muster: [
        'Liebe Zuhörerinnen und Zuhörer, mein Thema heute lautet: „Sollen Kinder im Haushalt helfen?“ Meine Präsentation hat vier Teile: Zuerst erzähle ich von meinen persönlichen Erfahrungen, dann von der Situation in Ägypten. Danach nenne ich Vor- und Nachteile und meine Meinung, und am Ende komme ich zu einem kurzen Fazit.',
        'Als ich ein Kind war, musste ich jeden Tag den Tisch decken und am Wochenende mein Zimmer aufräumen. Damals fand ich das ziemlich langweilig. Heute habe ich selbst zwei Kinder, und ich merke, wie wichtig diese kleinen Aufgaben waren. Mein Sohn ist acht Jahre alt und bringt jeden Abend den Müll nach unten.',
        'In Ägypten war es früher so, dass vor allem die Mädchen der Mutter im Haushalt geholfen haben, zum Beispiel beim Kochen. Die Jungen mussten oft für die Familie einkaufen gehen. In vielen Familien hat sich das aber in den letzten Jahren geändert, und heute helfen Jungen und Mädchen oft gleich viel.',
        'Ein großer Vorteil ist, dass Kinder selbstständig werden und Verantwortung lernen. Außerdem verstehen sie, wie viel Arbeit ein Haushalt macht. Ein Nachteil kann sein, dass Kinder weniger Zeit für Hausaufgaben und zum Spielen haben, wenn sie zu viel helfen müssen. Ich bin der Meinung, dass Kinder kleine Aufgaben übernehmen sollten, die zu ihrem Alter passen. Die Schule und das Spielen sind aber wichtiger.',
        'Ich komme jetzt zum Schluss. Für mich ist klar: Ein bisschen Hilfe im Haushalt schadet keinem Kind, im Gegenteil. Ich danke Ihnen für Ihre Aufmerksamkeit und beantworte gern Ihre Fragen.'
      ] }
  ];
  var FOLIE_TIPP = [
    'العنوان + خطة العرض: Zuerst … Danach … Anschließend … Zum Schluss …',
    'قصة قصيرة بالماضي (Perfekt): ماذا حدث؟ متى؟ كيف شعرت؟ ماذا تعلمت؟',
    'مصر: ما المعتاد؟ ما الذي تغيّر؟ مثال أو اثنان. قارن بألمانيا إن أردت.',
    'ميزتان + عيبان + رأيك مع سبب. هذا أطول جزء (نحو دقيقة).',
    'جملة خلاصة + شكر + „Haben Sie Fragen?“'
  ];
  var RM2 = [
    { t: 'Folie 1 · Einleitung · المقدمة', r: [['Ich möchte Ihnen heute das Thema … vorstellen.', 'أودّ أن أقدّم لكم اليوم موضوع …'], ['Meine Präsentation besteht aus vier Teilen.', 'يتكوّن عرضي من أربعة أجزاء.'], ['Zuerst … Danach … Anschließend … Zum Schluss …', 'أولًا … بعد ذلك … ثم … وفي النهاية …']] },
    { t: 'Folie 2 · Erfahrungen · التجربة الشخصية', r: [['Ich habe selbst erlebt, dass …', 'لقد عشت بنفسي تجربة أنّ …'], ['Ich erinnere mich noch gut an …', 'ما زلت أتذكّر جيدًا …'], ['Seitdem … / Damals …', 'منذ ذلك الحين … / في ذلك الوقت …']] },
    { t: 'Folie 3 · Heimatland · البلد الأصلي', r: [['In meinem Heimatland Ägypten …', 'في بلدي مصر …'], ['Bei uns ist es üblich, dass …', 'من المعتاد عندنا أنّ …'], ['Im Vergleich zu Deutschland …', 'مقارنةً بألمانيا …'], ['Früher … Heute …', 'في الماضي … أمّا اليوم …']] },
    { t: 'Folie 4 · Vor- und Nachteile · المزايا والعيوب', r: [['Ein großer Vorteil ist, dass …', 'من الميزات الكبيرة أنّ …'], ['Auf der anderen Seite …', 'من ناحية أخرى …'], ['Ein Nachteil kann sein, dass …', 'قد يكون من العيوب أنّ …'], ['Meiner Meinung nach … / Ich bin der Meinung, dass …', 'في رأيي … / أرى أنّ …']] },
    { t: 'Folie 5 · Schluss · الخاتمة', r: [['Damit komme ich zum Schluss.', 'وبهذا أصل إلى الختام.'], ['Zusammenfassend kann man sagen, dass …', 'خلاصة القول أنّ …'], ['Vielen Dank für Ihre Aufmerksamkeit!', 'شكرًا جزيلًا على حسن استماعكم!'], ['Haben Sie noch Fragen?', 'هل لديكم أسئلة؟']] },
    { t: 'Übergänge · الانتقال بين الشرائح', r: [['Damit komme ich zum nächsten Punkt.', 'وبهذا أنتقل إلى النقطة التالية.'], ['Jetzt möchte ich über … sprechen.', 'الآن أريد أن أتحدث عن …'], ['Wie sieht es in meinem Heimatland aus?', 'كيف يبدو الوضع في بلدي؟']] }
  ];

  window.HA_PRUEFUNG.teile.push(
    // ------------------------------------------------------------------ SPRECHEN TEIL 2
    {
      id: 'sp2', modul: 'Sprechen', nr: 2, ic: '📊', farbe: 'sp', typ: 'praesentation',
      name: 'Ein Thema präsentieren', name_ar: 'عرض تقديمي لموضوع',
      dauer: 'circa 3 Minuten', umfang: '5 Folien · Thema 1 oder 2', punkte: '40 von 100 Punkten (+ Aussprache)',
      was: 'تختار موضوعًا من اثنين، وتقدّمه وحدك أمام شريكك والممتحن في نحو 3 دقائق. على الورقة خمس «شرائح» (Folien) ثابتة في كل الامتحانات: 1) تقديم الموضوع وخطة العرض، 2) تجربتك الشخصية، 3) الوضع في بلدك، 4) المزايا والعيوب ورأيك، 5) الخاتمة والشكر. أنت تحضّر ملاحظاتك في وقت التحضير (15 دقيقة للأجزاء الثلاثة)، ثم تتكلم بحرية. لا تقرأ نصًّا مكتوبًا.',
      bewertung: [
        ['Erfüllung', 'تنفيذ المهمة', 'هل تكلمت عن الشرائح الخمس كلها بمحتوى كافٍ؟ A = الخمس كلها، B = 3–4، C = اثنتان أو الكل باختصار شديد.', 12],
        ['Kohärenz', 'الترابط', 'عرض منظّم: مقدمة ← نقاط ← خاتمة، مع أدوات ربط وانتقالات وجمل فرعية.', 4],
        ['Wortschatz', 'المفردات', 'مفردات الموضوع متنوعة، وأسلوب مناسب لعرض (ليس عاميًّا).', 12],
        ['Strukturen', 'القواعد', 'أزمنة مختلفة (Perfekt في الشريحة 2)، جمل فرعية، صفات. الأخطاء التي لا تمنع الفهم لا تمنع درجة B.', 12]
      ],
      bewertung_hinweis: 'إذا حصلت على E في «تنفيذ المهمة» (لا يمكن تقييم العرض) فدرجة الجزء كله صفر. النطق يُقيَّم مرة للأجزاء الثلاثة معًا (16 نقطة).',
      schritte: [
        ['اختر الموضوع بسرعة (دقيقة واحدة)', 'اختر الموضوع الذي لديك فيه تجربة شخصية ومثال من مصر، لا الأسهل لغويًّا.'],
        ['اكتب لكل شريحة 2–3 كلمات مفتاحية', 'لا تكتب جملًا كاملة. الممتحن يريد كلامًا حرًّا، والقراءة تُخصم.'],
        ['احفظ جمل البداية والانتقال والنهاية', 'هذه الجمل ثابتة لكل المواضيع: „Ich möchte Ihnen heute … vorstellen.“ / „Damit komme ich zum nächsten Punkt.“ / „Vielen Dank für Ihre Aufmerksamkeit.“'],
        ['وزّع الوقت', 'الشريحة 1 و 5: نحو 20 ثانية لكل منهما. الشرائح 2 و 3: نحو 40 ثانية. الشريحة 4: نحو دقيقة.'],
        ['تكلّم وانظر إلى المستمعين', 'تكلم ببطء ووضوح. إذا نسيت كلمة، فقل الفكرة بطريقة أخرى ولا تتوقف.']
      ],
      zeitplan: [['20 Sek.', 'Folie 1'], ['40 Sek.', 'Folie 2'], ['40 Sek.', 'Folie 3'], ['60 Sek.', 'Folie 4'], ['20 Sek.', 'Folie 5']],
      fallen: [
        'نسيان شريحة كاملة، غالبًا «بلدي» أو «الخاتمة»: هذا ينزل بالتنفيذ من A إلى B.',
        'قراءة نص محفوظ أو مكتوب: الممتحن يقاطعك أو يخصم من الترابط والتنفيذ.',
        'الكلام عن الموضوع بشكل عام دون تجربة شخصية في الشريحة 2.',
        'المزايا والعيوب دون رأيك أنت في النهاية.',
        'عرض قصير جدًّا (دقيقة واحدة): كل شريحة «مختصرة جدًّا» = C.',
        'تغيير رأيك في الجزء الثالث دون تفسير. إن غيّرته، فقل لماذا.'
      ],
      redemittel: RM2,
      aufgabe: { anweisungen: ANW, anweisungen_ar: ANW_AR, tipps: FOLIE_TIPP, themen: THEMEN }
    },

    // ------------------------------------------------------------------ SPRECHEN TEIL 3
    {
      id: 'sp3', modul: 'Sprechen', nr: 3, ic: '❓', farbe: 'sp', typ: 'rueckmeldung',
      name: 'Über ein Thema sprechen', name_ar: 'التعليق على العرض والأسئلة',
      dauer: 'circa 2 Minuten', umfang: 'Rückmeldung · Frage · Antworten', punkte: '16 von 100 Punkten (+ Aussprache)',
      was: 'يأتي مباشرة بعد العروض التقديمية. بعد عرض شريكك: تعطيه «تعليقًا» قصيرًا (ما الذي أعجبك؟ ما الجديد أو المثير للاهتمام؟) وتطرح عليه سؤالًا واحدًا على الأقل. وبعد عرضك أنت: تجيب عن أسئلة شريكك والممتحن عن موضوعك.',
      bewertung: [
        ['Erfüllung', 'تنفيذ المهمة', 'تعليق مناسب + سؤال + إجابات واضحة عن الأسئلة. إذا نسيت التعليق لكن طرحت عدة أسئلة جيدة، فقد تحصل على الدرجة الكاملة.', 16]
      ],
      bewertung_hinweis: 'يُخصم إذا قلت في إجاباتك رأيًا مختلفًا عن رأيك في العرض دون أن تفسّر سبب التغيير.',
      schritte: [
        ['استمع إلى عرض شريكك بتركيز', 'اكتب كلمة أو كلمتين: شيء أعجبك، وشيء جديد عليك، وسؤال.'],
        ['ابدأ بالشكر ثم التعليق', '„Vielen Dank für Ihre Präsentation. Besonders interessant fand ich, dass …“'],
        ['اسأل سؤالًا حقيقيًّا', 'سؤال مفتوح عن تفصيل في العرض: „Mich würde interessieren, … / Ab welchem Alter …?“ لا تسأل عن شيء قاله شريكك بوضوح.'],
        ['عند الإجابة: أجب ثم علّل', 'جملة جواب + سبب أو مثال: „Ja, …, weil … Zum Beispiel …“'],
        ['إذا لم تعرف الإجابة', 'اكسب الوقت بأدب: „Das ist eine gute Frage. Darüber habe ich noch nicht nachgedacht, aber ich glaube …“']
      ],
      zeitplan: [['30 Sek.', 'تعليق + سؤال'], ['30–60 Sek.', 'الإجابة عن الأسئلة']],
      fallen: [
        'التعليق العام جدًّا („Das war gut.“) دون ذكر شيء محدد من العرض.',
        'سؤال نعم/لا فقط، أو سؤال أجاب عنه الشريك في العرض.',
        'إجابة بكلمة واحدة („Ja.“) دون سبب.',
        'رأي جديد يناقض العرض دون تفسير.',
        'نسيان أن تستمع إلى عرض الشريك لأنك تفكر في عرضك أنت.'
      ],
      redemittel: [
        { t: 'Rückmeldung geben · التعليق على العرض', r: [['Vielen Dank für Ihre interessante Präsentation.', 'شكرًا على عرضكم الممتع.'], ['Besonders gut hat mir gefallen, dass …', 'أعجبني بشكل خاص أنّ …'], ['Neu war für mich, dass …', 'كان جديدًا بالنسبة لي أنّ …'], ['Ich finde es interessant, dass in Ägypten …', 'أجد من المثير للاهتمام أنّ في مصر …']] },
        { t: 'Fragen stellen · طرح الأسئلة', r: [['Ich habe noch eine Frage: …', 'لديّ سؤال آخر: …'], ['Mich würde interessieren, ob / wie …', 'يهمّني أن أعرف هل / كيف …'], ['Können Sie noch genauer erklären, warum …?', 'هل يمكنكم أن تشرحوا بدقة أكبر لماذا …؟'], ['Was würden Sie machen, wenn …?', 'ماذا كنتم ستفعلون لو …؟']] },
        { t: 'Auf Fragen reagieren · الرد على الأسئلة', r: [['Das ist eine gute Frage.', 'هذا سؤال جيد.'], ['Wie ich schon gesagt habe, …', 'كما قلت من قبل …'], ['Darüber habe ich noch nicht nachgedacht, aber …', 'لم أفكر في ذلك من قبل، لكن …'], ['Ich bin nicht ganz sicher, aber ich glaube, …', 'لست متأكدًا تمامًا، لكنني أعتقد …']] }
      ],
      aufgabe: {
        nach_ihrer: 'Nach Ihrer Präsentation:\nReagieren Sie auf die Rückmeldung und auf Fragen der Gesprächspartnerin / des Gesprächspartners und der / des Prüfenden.',
        nach_partner: 'Nach der Präsentation Ihrer Partnerin / Ihres Partners:\na) Geben Sie eine Rückmeldung zur Präsentation Ihrer Partnerin / Ihres Partners (z. B. wie Ihnen die Präsentation gefallen hat, was für Sie neu oder besonders interessant war usw.).\nb) Stellen Sie auch eine Frage zur Präsentation Ihrer Partnerin / Ihres Partners.',
        partner_thema: 2,
        rueckmeldung: 'Vielen Dank für Ihre Präsentation, das war sehr interessant. Besonders gut hat mir gefallen, dass Sie von Ihren eigenen Kindern erzählt haben. Neu war für mich, dass sich die Aufgaben von Jungen und Mädchen in ägyptischen Familien geändert haben. Ich habe noch eine Frage: Ab welchem Alter sollten Kinder Ihrer Meinung nach im Haushalt helfen?',
        rueckmeldung_teile: [['Dank', 'Vielen Dank für Ihre Präsentation …'], ['Was hat gefallen?', 'Besonders gut hat mir gefallen, dass …'], ['Was war neu?', 'Neu war für mich, dass …'], ['Frage', 'Ich habe noch eine Frage: Ab welchem Alter …?']],
        fragen: [
          { wer: 'Prüferin', s: 'w', t: 'Sie haben gesagt, dass Sie immer zuerst die Bewertungen lesen. Kann man allen Bewertungen im Internet vertrauen?', a: 'Nein, ich glaube nicht. Manche Bewertungen sind bestimmt nicht echt. Deshalb lese ich immer mehrere Bewertungen und achte besonders auf die negativen, weil sie oft ehrlicher sind.' },
          { wer: 'Partner', s: 'm', t: 'Kaufen Sie auch Lebensmittel online?', a: 'Nein, eigentlich nicht. Obst und Gemüse möchte ich lieber selbst sehen und aussuchen. Außerdem ist der Supermarkt nur fünf Minuten von meiner Wohnung entfernt, deshalb brauche ich das nicht.' },
          { wer: 'Prüferin', s: 'w', t: 'Was können kleine Geschäfte tun, damit sie nicht alle Kunden an das Internet verlieren?', a: 'Das ist eine gute Frage. Ich glaube, die persönliche Beratung ist ihr größter Vorteil, denn im Internet bekommt man keine Beratung. Außerdem könnten kleine Geschäfte ihre Waren auch nach Hause liefern oder selbst einen kleinen Online-Shop anbieten.' }
        ]
      }
    }
  );
  window.HA_PRUEFUNG._themen = THEMEN;
})();
