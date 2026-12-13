/* ÖSD Zertifikat B2 – Schreiben und Sprechen (Modell 1). Eigene Aufgaben im Prüfungsformat. */
(function () {
  var KRIT_S = [
    ['Erfüllung der Aufgabenstellung', 'تنفيذ المهمة', 'هل تناولت كل النقاط بكلماتك أنت، لا بنسخ الجمل؟ هل نوع النص والأسلوب (رسمي / محايد) مناسبان؟', 6],
    ['Kohärenz und Flüssigkeit', 'الترابط والتسلسل', 'هل النص منظم (مقدمة، فقرات، خاتمة)؟ هل تربط الجمل بأدوات ربط متنوعة؟', 3],
    ['Wortschatz', 'المفردات', 'هل مفرداتك متنوعة ودقيقة ومناسبة لمستوى B2؟', 3],
    ['Strukturen', 'التراكيب', 'هل الجمل الفرعية والحالات الإعرابية والأزمنة والمبني للمجهول صحيحة غالبًا؟', 3]
  ];
  var SCHRITTE_RM = [
    { t: 'Beschwerde · الشكوى', r: [['Leider muss ich Ihnen mitteilen, dass …', 'يؤسفني أن أبلغكم أن …'], ['… entsprach überhaupt nicht meinen Erwartungen.', '… لم يكن على الإطلاق كما توقعت.'], ['Im Inserat stand, dass … In Wirklichkeit …', 'في الإعلان كان مكتوبًا أن … لكن في الواقع …'], ['Besonders geärgert hat mich, dass …', 'أكثر ما أزعجني أن …']] },
    { t: 'Forderung und Schluss · المطلب والختام', r: [['Ich bitte Sie daher, mir … zurückzuerstatten.', 'لذلك أرجو أن تعيدوا إليّ …'], ['Ich erwarte Ihre Antwort bis …', 'أنتظر ردكم حتى …'], ['Sollte ich bis dahin nichts von Ihnen hören, …', 'إذا لم أسمع منكم حتى ذلك الحين …'], ['Mit freundlichen Grüßen', 'مع أطيب التحيات']] }
  ];
  var RM_MEINUNG = [
    { t: 'Meinung äußern · التعبير عن الرأي', r: [['Meiner Meinung nach …', 'في رأيي …'], ['Ich halte … für übertrieben / sinnvoll.', 'أرى أن … مبالغ فيه / معقول.'], ['Ich stimme der Aussage zu, dass …', 'أوافق على القول بأن …'], ['Davon bin ich nicht überzeugt, denn …', 'لست مقتنعًا بذلك، لأن …']] },
    { t: 'Argumentieren · الحِجاج', r: [['Einerseits …, andererseits …', 'من ناحية … ومن ناحية أخرى …'], ['Dafür spricht, dass …', 'ما يؤيد ذلك أن …'], ['Ein wichtiges Argument dagegen ist …', 'حجة مهمة ضد ذلك هي …'], ['Zwar …, aber …', 'صحيح أن … لكن …']] },
    { t: 'Erfahrungen und Heimatland · الخبرات والوطن', r: [['Ich habe selbst erlebt, dass …', 'جرّبت بنفسي أن …'], ['Ein Freund von mir hat …', 'صديق لي …'], ['In Ägypten ist es üblich, dass …', 'في مصر من المعتاد أن …'], ['Im Gegensatz zu Österreich …', 'على عكس النمسا …']] }
  ];

  window.HA_PRUEFUNG.teile.push(
    // ================================================================== SCHREIBEN AUFGABE 1
    {
      id: 's1', modul: 'Schreiben', label: 'Aufgabe 1', nr: 1, ic: '✍️', farbe: 's', arbeitszeit: 'insgesamt 90 Minuten (Aufgabe 1 und 2)',
      name: 'Beschwerde-E-Mail zu einem Inserat', name_ar: 'رسالة شكوى بناءً على إعلان وملاحظات',
      dauer: 'circa 45 Minuten', umfang: 'circa 120 Wörter', punkte: '15 Punkte (von 30 im Schreiben)',
      was: 'أمامك إعلان (عن دورة، أو تدريب عملي، أو رحلة …) شاركت فيه، وكتبت عليه بخط اليد ملاحظات عمّا لم يكن كما في الإعلان. تكتب رسالة شكوى رسمية إلى الجهة المسؤولة، وتتناول فيها كل الملاحظات. لا تنسخ الملاحظات حرفيًّا، بل اكتبها بجمل كاملة من عندك، ثم اطلب شيئًا (تعويضًا، أو استرداد جزء من المال …). نحو 120 كلمة، مع التحية الرسمية والختام.',
      bewertung: KRIT_S,
      summe_ar: 'نقطة من 15 في هذه المهمة (والكتابة كلها 30 نقطة)',
      bewertung_hinweis: 'المعايير الأربعة هي المعايير التي يستخدمها ÖSD، والتوزيع هنا (6 + 3 + 3 + 3 = 15) تقريبي للتدريب. أهم شيء: كل ملاحظة من الملاحظات يجب أن تظهر في رسالتك.',
      schritte: [
        ['اقرأ الإعلان والملاحظات', 'لكل ملاحظة: ماذا وعد الإعلان؟ وماذا حدث في الواقع؟ اكتب ذلك في كلمتين.'],
        ['خطّط للفقرات', 'المقدمة (مَن أنت ومتى شاركت) ← ملاحظة بعد ملاحظة ← المطلب ← الختام.'],
        ['اكتب البداية الرسمية', 'Betreff: … · Sehr geehrter Herr … / Sehr geehrte Damen und Herren, ثم السطر التالي بحرف صغير.'],
        ['اربط الملاحظات', 'Erstens … Zweitens … Außerdem … Besonders geärgert hat mich, dass …'],
        ['اختم بمطلب واضح', 'Ich bitte Sie daher, … · Ich erwarte Ihre Antwort bis … · Mit freundlichen Grüßen'],
        ['راجع', 'هل كل الملاحظات موجودة؟ Sie / Ihnen بحرف كبير؟ الفعل في آخر الجملة بعد dass و weil؟']
      ],
      zeitplan: [['5 Min.', 'الخطة'], ['30 Min.', 'الكتابة'], ['10 Min.', 'المراجعة']],
      fallen: [
        'نسيان ملاحظة واحدة: هذا يخفض «تنفيذ المهمة» مباشرة.',
        'نسخ الملاحظات كما هي («15 Leute in der Klasse!»): اكتب جملة كاملة من عندك.',
        'أسلوب غير رسمي: du أو «Hallo» في رسالة شكوى.',
        'شكوى دون مطلب: ماذا تريد من الجهة؟',
        'الغضب الزائد: كن حازمًا ومهذبًا معًا.'
      ],
      redemittel: SCHRITTE_RM,
      aufgabe: {
        key: 'oesd-b2-s1-1', minuten: 45, woerter: 120,
        situation: 'Sie haben im Sommer einen dreiwöchigen Deutschkurs in Innsbruck besucht (siehe Inserat). Der Kurs hat überhaupt nicht Ihren Erwartungen entsprochen. Sie haben sich bereits Notizen dazu gemacht.',
        inserat: {
          zeilen: [
            ['SOMMERKURS DEUTSCH IN INNSBRUCK'],
            ['Deutsch lernen, wo andere Urlaub machen!'],
            ['✔ kleine Gruppen: maximal 8 Personen', '15 Leute in der Klasse!'],
            ['✔ erfahrene Lehrkräfte mit Diplom', 'jede Woche ein anderer Lehrer'],
            ['✔ Unterkunft bei netten Gastfamilien im Zentrum', '40 Min. mit dem Bus!'],
            ['✔ Freizeitprogramm mit Ausflügen in die Berge – im Preis inbegriffen', 'jeder Ausflug 35 € extra!'],
            ['3 Wochen inklusive Unterkunft und Frühstück: 1.290 €']
          ],
          fuss: 'Information und Anmeldung: Sprachschule ALPENWORT, z. H. Herrn Steiner'
        },
        auftrag: 'Schreiben Sie eine Beschwerde-E-Mail an die Sprachschule und gehen Sie dabei auf alle Ihre Notizen ein. Übernehmen Sie die Notizen nicht wörtlich, sondern verwenden Sie eigene, passende Formulierungen. Schreiben Sie circa 120 Wörter und achten Sie auch auf die Form (Anrede, Grußformel).',
        situation_ar: 'شاركت في الصيف في دورة ألمانية مدتها ثلاثة أسابيع في إنسبروك، لكنها لم تكن كما في الإعلان: كان في الفصل 15 شخصًا بدل 8 على الأكثر، وتغيّر المعلم كل أسبوع، وكانت الأسرة المضيفة بعيدة (40 دقيقة بالحافلة) لا في المركز، وكل رحلة كلّفت 35 يورو إضافية رغم أن الإعلان قال إنها مشمولة في السعر. اكتب رسالة شكوى رسمية إلى مدرسة اللغات (السيد شتاينر) عن كل ذلك، واطلب شيئًا.',
        placeholder: 'Betreff: Beschwerde über …\n\nSehr geehrter Herr Steiner,\n\nim Juli habe ich …',
        pruefliste: ['Betreff', 'Anrede: Sehr geehrter Herr Steiner,', 'Einleitung: Wer? Welcher Kurs? Wann?', 'Notiz 1: Gruppengröße', 'Notiz 2: Lehrkräfte', 'Notiz 3: Unterkunft / Weg', 'Notiz 4: Ausflüge extra bezahlt', 'Forderung (z. B. Geld zurück)', 'Mit freundlichen Grüßen + Name', 'immer Sie / Ihnen / Ihr']
      },
      muster: {
        text: 'Betreff: Beschwerde über den Sommerkurs im Juli\n\nSehr geehrter Herr Steiner,\n\nim Juli habe ich an Ihrem dreiwöchigen Sommerkurs in Innsbruck teilgenommen. Leider muss ich Ihnen mitteilen, dass der Kurs in mehreren Punkten nicht dem entsprach, was in Ihrem Inserat versprochen wurde.\n\nErstens war die Gruppe mit 15 Teilnehmenden fast doppelt so groß wie angekündigt, sodass kaum Zeit für Fragen blieb. Zweitens hatten wir jede Woche eine andere Lehrkraft, weshalb sich viele Themen ständig wiederholten. Außerdem wohnte meine Gastfamilie nicht im Zentrum, sondern so weit außerhalb, dass ich täglich 40 Minuten mit dem Bus fahren musste. Besonders geärgert hat mich, dass ich für jeden Ausflug 35 Euro extra bezahlen musste, obwohl das Freizeitprogramm laut Inserat im Preis inbegriffen war.\n\nIch bitte Sie daher, mir einen angemessenen Teil der Kursgebühr zurückzuerstatten, und erwarte Ihre Antwort bis Ende des Monats.\n\nMit freundlichen Grüßen\nKarim Mansour',
        teile: [
          ['Betreff + Anrede', 'Betreff: Beschwerde über … · Sehr geehrter Herr Steiner,', 'الشكل الرسمي الكامل، وبعد الفاصلة يبدأ السطر التالي بحرف صغير.'],
          ['Einleitung', 'Leider muss ich Ihnen mitteilen, dass …', 'جملة افتتاحية مهذبة تذكر سبب الرسالة دون غضب.'],
          ['Notiz 1 + 2', 'Erstens … sodass … · Zweitens … weshalb …', 'كل ملاحظة مع نتيجتها، بأدوات ربط B2 (sodass, weshalb).'],
          ['Notiz 3', 'nicht im Zentrum, sondern so weit außerhalb, dass …', 'مقارنة بين الوعد والواقع: nicht …, sondern … و so …, dass …'],
          ['Notiz 4', 'Besonders geärgert hat mich, dass … obwohl …', 'أقوى نقطة في النهاية، مع obwohl لإظهار التناقض مع الإعلان.'],
          ['Forderung + Schluss', 'Ich bitte Sie daher, … zurückzuerstatten · Mit freundlichen Grüßen', 'مطلب واضح وموعد للرد، ثم التحية الرسمية والاسم.']
        ]
      }
    },

    // ================================================================== SCHREIBEN AUFGABE 2
    {
      id: 's2', modul: 'Schreiben', label: 'Aufgabe 2', nr: 2, ic: '✍️', farbe: 's', arbeitszeit: 'insgesamt 90 Minuten (Aufgabe 1 und 2)',
      name: 'Meinung äußern (Variante A oder B)', name_ar: 'التعبير عن الرأي (الصيغة A أو B)',
      dauer: 'circa 45 Minuten', umfang: 'circa 120 Wörter', punkte: '15 Punkte (von 30 im Schreiben)',
      was: 'أمامك صيغتان: A (آراء قيلت في درس الألمانية) و B (عناوين من الصحف). تختار واحدة فقط وتكتب رأيك في نحو 120 كلمة. يجب أن تتناول أربع نقاط: رأيك في الأقوال أو العناوين، وأسباب رأيك، وتجاربك (أو تجارب أصدقائك)، والوضع في بلدك. النص محايد: لا تحتاج إلى تحية أو ختام.',
      bewertung: KRIT_S,
      summe_ar: 'نقطة من 15 في هذه المهمة (والكتابة كلها 30 نقطة)',
      bewertung_hinweis: 'النقاط الأربع كلها ضرورية. أكثر خطأ شائع: نسيان «الوضع في بلدك» أو «التجارب الشخصية».',
      schritte: [
        ['اختر الصيغة بسرعة', 'أي موضوع تعرف كلماته أكثر؟ أي موضوع عندك فيه تجربة؟ لا تقضِ أكثر من دقيقتين في الاختيار.'],
        ['اكتب خطة من أربعة أسطر', '1) رأيي في الأقوال 2) لماذا 3) تجربتي 4) مصر. هذه هي فقراتك الأربع.'],
        ['ابدأ بجملة تقدّم الموضوع', 'Im Kurs haben wir darüber diskutiert, ob … · Die Frage, ob …, wird zurzeit viel diskutiert.'],
        ['علّق على قولين على الأقل', 'لا تكرّر الأقوال: Ich stimme der ersten Aussage zu, weil … Die zweite halte ich für übertrieben.'],
        ['اختم بجملة واضحة', 'Insgesamt bin ich der Meinung, dass …']
      ],
      zeitplan: [['5 Min.', 'الاختيار والخطة'], ['30 Min.', 'الكتابة'], ['10 Min.', 'المراجعة']],
      fallen: [
        'نسخ الأقوال أو العناوين بدل التعليق عليها.',
        'نسيان نقطة من النقاط الأربع.',
        'كتابة رسالة (Liebe …, / Viele Grüße): المطلوب نص رأي.',
        'رأي غير واضح: القارئ يجب أن يعرف موقفك بعد الجملة الأولى أو الثانية.',
        'نص طويل جدًّا بلا مراجعة: 120 إلى 150 كلمة تكفي.'
      ],
      redemittel: RM_MEINUNG,
      aufgabe: {
        minuten: 45, woerter: 120, wahlWort: 'Variante',
        anweisung: 'Wählen Sie eine der folgenden Aufgaben (Variante A oder B). Schreiben Sie circa 120 Wörter.',
        wahl_ar: 'في ÖSD تختار صيغة واحدة فقط (Variante A أو B) وتكتب عنها نحو 120 كلمة. اقرأ الصيغتين، ثم اختر الموضوع الذي عندك فيه أفكار وكلمات أكثر.',
        placeholder: 'Im Kurs haben wir darüber diskutiert, ob …',
        pruefliste: ['Einleitung zum Thema', 'Punkt 1: Meinung zu den Äußerungen', 'Punkt 2: Begründung', 'Punkt 3: eigene Erfahrungen', 'Punkt 4: Situation in Ägypten', 'Schlusssatz', 'Konnektoren: einerseits / andererseits, zwar … aber, deshalb'],
        wahl: [
          { buchstabe: 'A', key: 'oesd-b2-s2-1a',
            situation: 'Sie haben im Deutschkurs über das Thema „Wohnen in der Stadt oder auf dem Land?“ diskutiert. Dabei wurden folgende Meinungen geäußert:',
            zitate: [
              { t: 'In der Stadt hat man einfach mehr Möglichkeiten: Arbeit, Kultur, Ärzte – alles ist in der Nähe.' },
              { t: 'Auf dem Land kennen sich die Nachbarn noch und helfen einander. In der Stadt ist man anonym.' },
              { t: 'Seit es Homeoffice gibt, kann man auch im Dorf wohnen und trotzdem einen guten Job haben.' }
            ],
            auftrag: 'Schreiben Sie nun Ihre Meinung dazu und gehen Sie dabei auf die folgenden vier Punkte ein:',
            punkte: ['Was halten Sie von diesen Äußerungen?', 'Begründen Sie Ihre persönliche Meinung.', 'Berichten Sie von eigenen Erfahrungen (oder Erfahrungen von Freunden) zum Thema.', 'Wie ist die Situation in Ihrem Heimatland?'],
            situation_ar: 'ناقشتم في درس الألمانية موضوع «السكن في المدينة أم في الريف؟». قيلت هذه الآراء: في المدينة فرص أكثر (عمل، ثقافة، أطباء) / في الريف يعرف الجيران بعضهم ويتساعدون، وفي المدينة لا يعرف أحد أحدًا / منذ العمل من المنزل يمكن السكن في القرية مع وظيفة جيدة. اكتب رأيك في الأقوال، وأسبابه، وتجاربك، والوضع في مصر.',
            muster: {
              text: 'Im Kurs haben wir lebhaft darüber diskutiert, ob man besser in der Stadt oder auf dem Land wohnt. Meiner Meinung nach haben alle drei Äußerungen einen wahren Kern.\n\nNatürlich bietet eine Stadt mehr Arbeitsplätze, Kinos und Fachärzte. Andererseits ist das Leben dort oft teuer, laut und anonym. Deshalb wäre für mich eine Kleinstadt mit guter Bahnverbindung ideal.\n\nMeine eigene Erfahrung bestätigt das. Ich bin in einem Dorf im Nildelta aufgewachsen, wo jeder jeden kannte. Als ich zum Studieren nach Kairo gezogen bin, hatte ich zwar viel mehr Möglichkeiten, aber meine Nachbarn habe ich kaum gekannt.\n\nIn Ägypten ziehen immer noch viele junge Menschen in die großen Städte, weil es auf dem Land zu wenig Arbeit gibt. Homeoffice könnte das in Zukunft ändern, allerdings fehlt in vielen Dörfern noch schnelles Internet.\n\nInsgesamt finde ich, dass man dort wohnen sollte, wo man sich wirklich wohlfühlt.',
              teile: [
                ['Einleitung + Punkt 1', 'Meiner Meinung nach haben alle drei Äußerungen einen wahren Kern.', 'تقديم الموضوع ورأي واضح في الأقوال من البداية.'],
                ['Punkt 2: Begründung', 'Natürlich … Andererseits … Deshalb wäre für mich … ideal.', 'حجج للطرفين ثم نتيجة شخصية بـ Konjunktiv II.'],
                ['Punkt 3: Erfahrung', 'Ich bin in einem Dorf im Nildelta aufgewachsen, wo …', 'تجربة حقيقية بالماضي، مع zwar … aber.'],
                ['Punkt 4: Heimatland', 'In Ägypten ziehen immer noch viele junge Menschen …', 'الوضع في مصر مع سبب (weil) وربط بقول Homeoffice.'],
                ['Schluss', 'Insgesamt finde ich, dass …', 'جملة ختامية تلخّص الرأي.']
              ]
            }
          },
          { buchstabe: 'B', key: 'oesd-b2-s2-1b',
            situation: 'Sie haben in verschiedenen Zeitungen folgende Schlagzeilen zum Thema „Smartphones an Schulen – verbieten oder nutzen?“ gelesen:',
            zitate: [
              { titel: 'Handyverbot an Schulen: Endlich wieder Ruhe im Klassenzimmer', t: 'Lehrkräfte berichten, dass sich die Kinder ohne Smartphone besser konzentrieren.' },
              { titel: 'Digitale Bildung beginnt in der Volksschule', t: 'Fachleute fordern, dass Kinder früh lernen, verantwortungsvoll mit dem Internet umzugehen.' },
              { titel: 'Eltern sind geteilter Meinung', t: 'Viele möchten ihr Kind auf dem Schulweg jederzeit erreichen können.' }
            ],
            auftrag: 'Schreiben Sie nun Ihre Meinung dazu und gehen Sie dabei auf die folgenden vier Punkte ein:',
            punkte: ['Was halten Sie von diesen Schlagzeilen?', 'Begründen Sie Ihre persönliche Meinung.', 'Berichten Sie von eigenen Erfahrungen (oder Erfahrungen von Freunden) zum Thema.', 'Wie ist die Situation in Ihrem Heimatland?'],
            situation_ar: 'قرأت في الصحف عناوين عن موضوع «الهواتف الذكية في المدارس: منعها أم استخدامها؟»: منع الهاتف يجلب الهدوء إلى الفصل / التعليم الرقمي يبدأ في المدرسة الابتدائية / الآباء منقسمون، وكثيرون يريدون الوصول إلى أطفالهم في الطريق. اكتب رأيك في العناوين، وأسبابه، وتجاربك، والوضع في مصر.',
            muster: {
              text: 'Die Frage, ob Smartphones in der Schule verboten werden sollten, wird zurzeit überall diskutiert. Ich halte ein generelles Verbot für übertrieben, verstehe aber die Sorgen der Lehrkräfte.\n\nEinerseits lenken Handys tatsächlich ab, besonders wenn ständig neue Nachrichten ankommen. Andererseits gehört das Internet heute zum Alltag, und Kinder sollten in der Schule lernen, vernünftig damit umzugehen. Deshalb fände ich klare Regeln sinnvoller: Im Unterricht bleibt das Handy in der Tasche, außer die Lehrerin erlaubt es für eine bestimmte Aufgabe.\n\nMein Neffe besucht eine Schule in Alexandria, an der genau so eine Regel gilt. Er erzählt, dass die Schüler in den Pausen wieder mehr miteinander reden.\n\nIn Ägypten sind Handys im Unterricht an vielen Schulen offiziell verboten, trotzdem bringen fast alle Jugendlichen eines mit. Viele Eltern sind darüber froh, weil sie ihre Kinder auf dem oft langen Schulweg erreichen möchten.\n\nKurz gesagt: Nicht das Smartphone ist das Problem, sondern der Umgang damit.',
              teile: [
                ['Einleitung + Punkt 1', 'Ich halte ein generelles Verbot für übertrieben, verstehe aber …', 'رأي متوازن وواضح في العناوين من البداية.'],
                ['Punkt 2: Begründung', 'Einerseits … Andererseits … Deshalb fände ich … sinnvoller', 'حجج للطرفين ثم اقتراح بـ Konjunktiv II.'],
                ['Punkt 3: Erfahrung', 'Mein Neffe besucht eine Schule in Alexandria, an der …', 'تجربة من الأقارب مع جملة وصل بحرف جر.'],
                ['Punkt 4: Heimatland', 'In Ägypten sind Handys … offiziell verboten, trotzdem …', 'الوضع في مصر مع trotzdem و weil.'],
                ['Schluss', 'Nicht das Smartphone ist das Problem, sondern der Umgang damit.', 'خاتمة قوية بـ nicht …, sondern …']
              ]
            }
          }
        ]
      }
    },

    // ================================================================== SPRECHEN AUFGABE 1
    {
      id: 'sp1', modul: 'Sprechen', label: 'Aufgabe 1', nr: 1, ic: '🗣️', farbe: 'sp', minuten: 5,
      name: 'Jemanden kennenlernen und beraten', name_ar: 'التعارف وتبادل النصائح',
      dauer: 'circa 5 Minuten', umfang: 'Gespräch mit der Prüferin / dem Partner', punkte: 'Teil von 30 Punkten',
      was: 'تتعرّف في موقف يومي (قطار، دورة، حفلة …) على شخص لا تعرفه. تقدّم نفسك وتذكر سبب وجودك هناك، ثم تتحدثان عن موضوع معيّن: تتبادلان الخبرات والآراء، ويعطي كل منكما الآخر نصائح. في الامتحان الفردي يكون الممتحِن هو شريكك. المهم: الحوار متبادل، لا خطبة.',
      bewertung: [['Aufgabenerfüllung', 'تنفيذ المهمة', 'تقديم النفس والسبب، تبادل الخبرات، أسئلة للشريك، نصيحة واحدة على الأقل، ورد فعل على نصائحه.', 4]],
      bewertung_hinweis: 'اللغة (الطلاقة، المفردات، التراكيب، النطق) تُقيَّم مرة واحدة للمهام الثلاث معًا، والتوزيع هنا تقريبي للتدريب.',
      schritte: [
        ['ابدأ بشكل طبيعي', 'Entschuldigung, ist hier noch frei? · Ich heiße … und komme aus Ägypten.'],
        ['اذكر سبب وجودك', 'Ich besuche den Kurs, weil … · Ich fahre nach …, um … zu …'],
        ['انتقل إلى الموضوع بسؤال', 'Und wie ist das bei dir / Ihnen? · Kochst du eigentlich oft selbst?'],
        ['احكِ تجربة قصيرة', 'Als ich nach Wien gekommen bin, habe ich … (Perfekt + als).'],
        ['أعطِ نصيحة وتقبّل نصيحة', 'Ich würde dir empfehlen, … · An deiner Stelle würde ich … · Danke, das probiere ich aus!'],
        ['أنهِ الحوار بلطف', 'Lass uns nachher weiterreden! · Es war nett, Sie kennenzulernen.']
      ],
      zeitplan: [['30 Sek.', 'التعارف'], ['4 Min.', 'الخبرات والنصائح'], ['30 Sek.', 'الختام']],
      fallen: [
        'الكلام وحدك دقيقتين دون سؤال الشريك.',
        'نسيان النصائح: المهمة اسمها «kennenlernen und beraten».',
        'الخلط بين du و Sie في الحوار نفسه: اختر واحدًا (أو اقترح Wollen wir uns duzen?).',
        'نصائح بصيغة الأمر الجافة فقط: استخدم Konjunktiv II (Du könntest … / Ich würde …).'
      ],
      redemittel: [
        { t: 'Kennenlernen · التعارف', r: [['Entschuldigung, ist der Platz noch frei?', 'عفوًا، هل هذا المكان شاغر؟'], ['Wollen wir uns duzen?', 'هل نتخاطب بـ du؟'], ['Was hat dich denn hierher geführt?', 'ما الذي أتى بك إلى هنا؟'], ['Ehrlich gesagt …', 'بصراحة …']] },
        { t: 'Erfahrungen austauschen · تبادل الخبرات', r: [['Das kenne ich gut.', 'أعرف ذلك جيدًا.'], ['Bei mir war das ganz ähnlich / ganz anders.', 'عندي كان الأمر مشابهًا جدًّا / مختلفًا تمامًا.'], ['Am Anfang habe ich …, inzwischen …', 'في البداية … والآن …']] },
        { t: 'Ratschläge geben und annehmen · إعطاء النصائح وتقبّلها', r: [['Ich würde dir empfehlen, … zu …', 'أنصحك بأن …'], ['An deiner Stelle würde ich …', 'لو كنت مكانك لـ …'], ['Hast du schon mal versucht, … zu …?', 'هل جرّبت أن …؟'], ['Das ist ein guter Tipp, danke!', 'نصيحة جيدة، شكرًا!']] }
      ],
      aufgabe: {
        situation: 'Sie besuchen in Wien einen Kochkurs und lernen in der Pause eine andere Teilnehmerin / einen anderen Teilnehmer kennen.',
        anweisung: 'Bereiten Sie sich auf das Gespräch vor, indem Sie sich zu folgenden Punkten Notizen machen:',
        kasten: 'Jemanden kennenlernen und beraten',
        punkte: ['Stellen Sie sich vor und erzählen Sie, warum Sie den Kochkurs besuchen.', 'Unterhalten Sie sich dann über das Thema „Ernährung“: Wie ernähren Sie sich? Kochen Sie oft selbst? Was ist für Sie gesundes Essen?', 'Tauschen Sie Ihre Erfahrungen und Ansichten aus und geben Sie sich gegenseitig Tipps.'],
        situation_ar: 'تحضر دورة طبخ في فيينا، وفي الاستراحة تتعرّف على مشارك آخر. قدّم نفسك واذكر سبب حضورك الدورة، ثم تحدثا عن التغذية: كيف تأكل؟ هل تطبخ كثيرًا بنفسك؟ ما الأكل الصحي في رأيك؟ تبادلا الخبرات وأعطيا بعضكما نصائح.',
        rollen: ['Ich bin A (Karim, beginnt) · أنا أبدأ', 'Ich bin B (Sabine) · أنا الطرف الثاني'],
        muster_ar: 'لاحظ: التعارف قصير، ثم تبادل الخبرات بالماضي، وكل شخص يعطي نصيحة واحدة على الأقل ويسأل الآخر ويتفاعل مع كلامه. الكلمات بين القوسين تبيّن وظيفة كل جملة.',
        dialog: [
          { s: 'A', f: 'Kontakt aufnehmen', t: 'Entschuldigung, ist der Platz hier noch frei? Ich bin übrigens Karim. Ich komme aus Ägypten und lebe seit einem Jahr in Wien.' },
          { s: 'B', f: 'sich vorstellen + Frage', t: 'Ja, setz dich ruhig! Ich bin Sabine, freut mich. Wollen wir uns duzen? Was hat dich denn in den Kochkurs geführt?' },
          { s: 'A', f: 'Grund nennen', t: 'Gern! Ehrlich gesagt koche ich bisher fast nur ägyptische Gerichte. Ich möchte endlich lernen, wie man österreichische Klassiker wie Knödel oder Gulasch zubereitet. Und du?' },
          { s: 'B', f: 'Grund nennen', t: 'Bei mir geht es eher um die Gesundheit. Mein Arzt hat gesagt, dass ich weniger Fertiggerichte essen soll. Deshalb will ich lernen, schnell und trotzdem gesund zu kochen.' },
          { s: 'A', f: 'Erfahrung erzählen', t: 'Das kenne ich gut. Als ich nach Wien gekommen bin, habe ich anfangs auch oft Tiefkühlpizza gegessen, weil ich nach der Arbeit keine Lust zum Kochen hatte. Nach ein paar Monaten habe ich gemerkt, dass ich ständig müde war.' },
          { s: 'B', f: 'nachfragen', t: 'Und was hast du dann geändert?' },
          { s: 'A', f: 'Tipp geben', t: 'Ich koche jetzt am Sonntag für drei, vier Tage vor, zum Beispiel einen großen Topf Linsensuppe. Das ist bei uns in Ägypten ein typisches Wintergericht, und man kann es gut einfrieren. Das würde ich dir auch empfehlen.' },
          { s: 'B', f: 'reagieren + Problem', t: 'Das ist eine gute Idee! Ich habe allerdings das Problem, dass ich allein lebe. Für eine Person zu kochen, lohnt sich oft nicht, finde ich.' },
          { s: 'A', f: 'Tipp geben', t: 'Dann koch doch einfach mit einer Freundin oder einem Nachbarn zusammen. Das macht mehr Spaß, und man probiert neue Rezepte aus.' },
          { s: 'B', f: 'zustimmen + Tipp geben', t: 'Stimmt eigentlich. Und ich hätte auch einen Tipp für dich: Wenn du österreichisch kochen lernen willst, geh mal am Samstag auf den Naschmarkt. Dort gibt es frische Zutaten, und die Verkäufer erklären dir gern, wie man was zubereitet.' },
          { s: 'A', f: 'danken + nachfragen', t: 'Danke, das klingt super! Isst du eigentlich Fleisch?' },
          { s: 'B', f: 'Ansicht äußern', t: 'Nur noch selten, ein- oder zweimal pro Woche. Ich finde, man muss nicht ganz darauf verzichten, aber weniger ist besser, für die Gesundheit und für die Umwelt.' },
          { s: 'A', f: 'zustimmen + Beispiel', t: 'Da hast du recht. In Ägypten essen viele Familien unter der Woche ohnehin wenig Fleisch, sondern eher Bohnen, Gemüse und Reis. Ful zum Frühstück zum Beispiel, das sind Saubohnen: sehr gesund und billig.' },
          { s: 'B', f: 'Gespräch beenden', t: 'Das muss ich unbedingt einmal probieren! Oh, die Pause ist vorbei. Lass uns nachher weiterreden!' },
          { s: 'A', f: 'verabschieden', t: 'Gern, bis später!' }
        ]
      }
    },

    // ================================================================== SPRECHEN AUFGABE 2
    {
      id: 'sp2', modul: 'Sprechen', label: 'Aufgabe 2', typ: 'bildwahl', nr: 2, ic: '🗣️', farbe: 'sp', minuten: 5,
      name: 'Ein Bild beschreiben und interpretieren', name_ar: 'وصف صورة وتفسيرها',
      dauer: 'circa 5 Minuten', umfang: '3 Bilder · 1 auswählen', punkte: 'Teil von 30 Punkten',
      was: 'تحصل على ثلاث صور وتختار واحدة منها. تشرح لماذا اخترتها، ثم تصفها (ماذا ترى؟ أين؟ في المقدمة وفي الخلفية)، ثم تتحدث عن موضوعها: ماذا تقول الصورة؟ ما رأيك؟ وتخمّن (ماذا حدث قبل ذلك؟ لماذا يفعل الأشخاص ذلك؟). بعد ذلك يسألك الممتحِن سؤالًا أو سؤالين عن الموضوع.',
      bewertung: [['Aufgabenerfüllung', 'تنفيذ المهمة', 'سبب الاختيار، وصف منظم، موضوع الصورة، رأي، تخمينات، وإجابة عن أسئلة الممتحِن.', 4]],
      bewertung_hinweis: 'الوصف وحده لا يكفي لمستوى B2: الجزء الأهم هو التفسير والرأي والتخمين.',
      schritte: [
        ['اختر الصورة التي تعرف كلماتها', 'لا تختر الصورة الأجمل، بل التي تستطيع أن تتكلم عن موضوعها 3 دقائق.'],
        ['ابدأ بسبب الاختيار', 'Ich habe mich für das zweite Bild entschieden, weil …'],
        ['صِف بترتيب', 'Im Vordergrund … · Im Hintergrund … · Links / rechts … · In der Mitte …'],
        ['خمّن', 'Vermutlich … · Ich nehme an, dass … · Es könnte sein, dass … · Wahrscheinlich …'],
        ['فسّر وأعطِ رأيك', 'Das Bild zeigt für mich … · Meiner Meinung nach … · Einerseits …, andererseits …'],
        ['اربط بحياتك وبمصر', 'Ich selbst … · In Ägypten …']
      ],
      zeitplan: [['20 Sek.', 'سبب الاختيار'], ['1 Min.', 'الوصف'], ['1,5 Min.', 'الموضوع والرأي'], ['1,5 Min.', 'أسئلة الممتحِن']],
      fallen: [
        'وصف كل التفاصيل الصغيرة وعدم الوصول إلى الموضوع.',
        'نسيان سبب اختيار الصورة.',
        'جمل بسيطة فقط (Da ist … Da ist …): استخدم جملًا فرعية وجمل وصل.',
        'التخمين بصيغة اليقين: قل vermutlich أو ich nehme an.'
      ],
      redemittel: [
        { t: 'Bildbeschreibung · وصف الصورة', r: [['Auf dem Foto sieht man …', 'في الصورة نرى …'], ['Im Vordergrund / Im Hintergrund …', 'في المقدمة / في الخلفية …'], ['Das Foto wurde von unten aufgenommen.', 'التُقطت الصورة من الأسفل.'], ['Die Person trägt … und hält … in der Hand.', 'يرتدي الشخص … ويمسك … بيده.']] },
        { t: 'Vermutungen · التخمين', r: [['Vermutlich / Wahrscheinlich …', 'على الأرجح …'], ['Ich nehme an, dass …', 'أفترض أن …'], ['Es könnte sein, dass …', 'قد يكون أن …'], ['Es sieht so aus, als ob …', 'يبدو كأن …']] },
        { t: 'Interpretation · التفسير', r: [['Das Bild zeigt für mich, dass …', 'الصورة تُظهر لي أن …'], ['Das Thema des Bildes ist …', 'موضوع الصورة هو …'], ['Damit will der Fotograf vielleicht sagen, dass …', 'ربما يريد المصوّر أن يقول …'], ['Das erinnert mich an …', 'هذا يذكّرني بـ …']] }
      ],
      aufgabe: {
        situation: 'Sie bekommen drei Bilder. Wählen Sie eines davon aus und',
        punkte: ['begründen Sie, warum Sie sich für dieses Bild entschieden haben,', 'beschreiben Sie das Bild,', 'sprechen Sie über das Thema des Bildes: Was sagt das Bild aus? Äußern Sie Ihre Meinung und stellen Sie Vermutungen an.'],
        situation_ar: 'أمامك ثلاث صور. اختر واحدة، واشرح سبب اختيارك، وصِفها، ثم تحدّث عن موضوعها: ماذا تقول الصورة؟ ما رأيك؟ وخمّن.',
        bilder: [
          { datei: 'pruefung/bilder/oesd-b2-sp2-m1-1.jpg', titel: 'Pause im Homeoffice', alt: 'Eine Frau sitzt in ihrer Küche am Laptop und streckt die Arme über den Kopf.', autor: 'Shixart1985', lizenz: 'CC BY 2.0',
            muster: 'Ich habe mich für das erste Bild entschieden, weil das Thema Homeoffice heute fast alle Berufstätigen betrifft und ich selbst zwei Tage pro Woche von zu Hause aus arbeite.\nAuf dem Bild sieht man eine Frau mittleren Alters mit grauen, lockigen Haaren. Sie trägt eine hellblaue Bluse und sitzt in einer modernen Küche an einem weißen Tisch. Vor ihr steht ein aufgeklappter Laptop, daneben liegt eine Brille. Links im Vordergrund steht eine Vase mit weißen Tulpen. Im Hintergrund erkennt man einen Kühlschrank und Küchenschränke, und an der Wand hängen eine große Uhr und einige Bilder. Die Frau streckt die Arme über den Kopf und atmet tief aus. Vermutlich hat sie schon lange am Computer gesessen und macht jetzt eine kurze Pause.\nDas Bild zeigt meiner Meinung nach sowohl die Vorteile als auch die Nachteile des Homeoffice. Einerseits kann man sich die Zeit frei einteilen und spart sich den Weg ins Büro. Andererseits fehlt oft ein richtiger Arbeitsplatz, sodass viele Leute am Küchentisch arbeiten, was auf Dauer schlecht für den Rücken ist. Außerdem fällt es vielen schwer, Arbeit und Freizeit zu trennen.\nIch finde, dass regelmäßige Pausen und Bewegung im Homeoffice besonders wichtig sind. In Ägypten ist Homeoffice noch nicht so verbreitet wie in Österreich, aber seit der Pandemie arbeiten auch dort immer mehr Menschen zumindest teilweise von zu Hause aus.',
            fragen: [
              { wer: 'Prüferin', s: 'w', t: 'Würden Sie gern ausschließlich von zu Hause aus arbeiten? Warum oder warum nicht?', a: 'Nein, ganz bestimmt nicht. Zwei Tage pro Woche finde ich ideal, aber mir würden die Kolleginnen und Kollegen fehlen. Im Büro kann man Probleme oft schneller lösen, weil man einfach kurz nachfragen kann.' },
              { wer: 'Prüferin', s: 'w', t: 'Was könnten Firmen tun, damit ihre Mitarbeiter auch im Homeoffice gesund bleiben?', a: 'Sie könnten zum Beispiel einen Zuschuss für einen guten Bürostuhl und einen großen Bildschirm zahlen. Außerdem fände ich es sinnvoll, wenn es in der Mittagspause kurze Online-Gymnastikkurse gäbe.' }
            ] },
          { datei: 'pruefung/bilder/oesd-b2-sp2-m1-2.jpg', titel: 'Gemeinsam helfen', alt: 'Freiwillige laden Kartons mit Lebensmitteln von einem Lastwagen ab.', autor: 'Chief Petty Officer Sarah Foster', lizenz: 'gemeinfrei',
            muster: 'Ich habe das zweite Bild gewählt, weil mich das Thema Hilfsbereitschaft interessiert und ich selbst schon bei einer Spendenaktion mitgeholfen habe.\nDas Foto wurde von unten aufgenommen. Im Vordergrund tragen zwei Frauen gemeinsam einen großen Karton, auf dem „Beans 22“ steht, also Bohnen. Die Frau links trägt eine Kappe und einen grauen Pullover, die Frau rechts hat dunkle, lockige Haare und eine hellgrüne Jacke. Im Hintergrund stehen zwei Männer auf einem Lastwagen und reichen weitere Kartons nach unten. Einer von ihnen trägt eine dunkelblaue Uniform, der andere ein grünes T-Shirt. Der Himmel ist blau, es ist also ein sonniger Tag.\nIch nehme an, dass es sich um eine Lebensmittelspende handelt, zum Beispiel für eine Organisation, die Essen an bedürftige Menschen verteilt. Das Bild zeigt für mich, dass man gemeinsam viel erreichen kann: Jeder trägt einen kleinen Teil, und die Arbeit geht schnell voran.\nMeiner Meinung nach ist so ein Engagement sehr wertvoll, denn auch in reichen Ländern gibt es Menschen, die sich nicht genug Lebensmittel leisten können. In Ägypten ist es zum Beispiel im Ramadan üblich, Lebensmittelpakete an arme Familien zu verteilen. Ich finde aber, dass man nicht nur zu bestimmten Zeiten helfen sollte, sondern das ganze Jahr über.',
            fragen: [
              { wer: 'Prüferin', s: 'w', t: 'Haben Sie selbst schon einmal ehrenamtlich geholfen?', a: 'Ja, während meines Studiums habe ich in Kairo bei einer Organisation mitgearbeitet, die Nachhilfe für Kinder aus armen Familien angeboten hat. Das war eine sehr schöne Erfahrung, weil man sofort sieht, dass man etwas bewirkt.' },
              { wer: 'Prüferin', s: 'w', t: 'Sollte nicht eigentlich der Staat solche Aufgaben übernehmen?', a: 'Der Staat muss natürlich die Grundversorgung sichern, zum Beispiel durch Sozialhilfe. Trotzdem können Freiwillige vieles leisten, was der Staat allein nicht schafft, vor allem schnelle und persönliche Hilfe.' }
            ] },
          { datei: 'pruefung/bilder/oesd-b2-sp2-m1-3.jpg', titel: 'Unterwegs mit dem Smartphone', alt: 'Viele Fahrgäste stehen in einer vollen U-Bahn und schauen auf ihre Smartphones.', autor: 'Franck Michel', lizenz: 'CC BY 2.0',
            muster: 'Ich habe mich für das dritte Bild entschieden, weil es eine Situation zeigt, die ich fast jeden Tag in der U-Bahn erlebe.\nAuf dem Foto sieht man das Innere eines vollen U-Bahn-Wagens. Viele Fahrgäste stehen dicht nebeneinander und halten sich an Haltegriffen fest. Fast alle schauen auf ihr Smartphone. Im Vordergrund steht eine junge Frau mit grünem Kopftuch und Brille, die etwas auf ihrem Handy liest. Rechts hält jemand ein Smartphone, auf dem gerade ein Video läuft. In der Mitte steht ein junger Mann mit Brille und dunklem T-Shirt, der sich mit einer Hand festhält und mit der anderen sein Handy bedient. Ich nehme an, dass das Bild in einer asiatischen Großstadt zur Hauptverkehrszeit aufgenommen wurde, denn die Schilder sind nicht auf Deutsch. Wahrscheinlich fahren die Leute gerade zur Arbeit oder zur Uni.\nDas Bild sagt für mich aus, dass wir zwar ständig vernetzt sind, aber kaum noch miteinander sprechen. Niemand schaut aus dem Fenster oder unterhält sich. Andererseits verstehe ich die Fahrgäste: Auf langen Fahrten kann man Nachrichten lesen, Sprachen lernen oder E-Mails beantworten.\nIn Kairo ist die Metro morgens genauso voll, und auch dort hat fast jeder das Handy in der Hand. Ich selbst versuche, wenigstens auf dem Heimweg das Handy wegzulegen.',
            fragen: [
              { wer: 'Prüferin', s: 'w', t: 'Wie viel Zeit verbringen Sie selbst täglich mit dem Smartphone?', a: 'Ehrlich gesagt bestimmt drei bis vier Stunden, auch wegen der Arbeit. Seit ich eine App benutze, die meine Bildschirmzeit misst, versuche ich, abends bewusst weniger am Handy zu sein.' },
              { wer: 'Prüferin', s: 'w', t: 'Sollte es in öffentlichen Verkehrsmitteln Regeln für die Handynutzung geben?', a: 'Regeln für das Lesen fände ich übertrieben. Aber laute Telefonate oder Videos ohne Kopfhörer stören andere Fahrgäste. Dafür sollte es klare Regeln geben, wie zum Beispiel die Ruhebereiche in vielen Zügen.' }
            ] }
        ]
      }
    },

    // ================================================================== SPRECHEN AUFGABE 3
    {
      id: 'sp3', modul: 'Sprechen', label: 'Aufgabe 3', nr: 3, ic: '🗣️', farbe: 'sp', minuten: 5,
      name: 'Meinungsaustausch', name_ar: 'تبادل الآراء (نقاش)',
      dauer: 'circa 5 Minuten', umfang: '2 Stellungnahmen · Sie vertreten eine davon', punkte: 'Teil von 30 Punkten',
      was: 'تقرأ رأيين مختلفين لشخصين عن موضوع واحد (Person 1 و Person 2). يُطلب منك أن تتقمّص دور أحدهما وتدافع عن رأيه في نقاش مع الممتحِن أو الشريك، حتى لو لم يكن رأيك الحقيقي. لا تكرّر النص فقط: أضف حججًا وأمثلة جديدة، وردّ على حجج الطرف الآخر.',
      bewertung: [['Aufgabenerfüllung', 'تنفيذ المهمة', 'الدفاع عن رأي الشخص، حجج وأمثلة جديدة، رد على حجج الآخر، تفاعل حقيقي.', 4]],
      bewertung_hinweis: 'المطلوب نقاش حقيقي: موافقة جزئية، اعتراض مهذب، أسئلة، وإضافة جوانب لم تُذكر في النص.',
      schritte: [
        ['اقرأ رأي شخصك ورأي الآخر', 'اكتب حجتين من النص وحجة جديدة واحدة على الأقل من عندك.'],
        ['ابدأ بموقف واضح', 'Also, ich bin der Meinung, dass … · Ich muss sagen: …'],
        ['ردّ على الحجج', 'Das sehe ich ganz anders. · Da hast du nicht ganz unrecht, aber …'],
        ['أضف جوانب جديدة', 'Ein weiterer Punkt ist … · Und was ist mit …?'],
        ['اقترب من نتيجة', 'Dann sind wir uns zumindest in einem Punkt einig: …']
      ],
      zeitplan: [['30 Sek.', 'الموقف'], ['4 Min.', 'الحجج والرد'], ['30 Sek.', 'النتيجة']],
      fallen: [
        'قراءة نص الشخص بصوت عالٍ بدل النقاش.',
        'الموافقة السريعة على كل شيء: يجب أن تدافع عن رأي شخصك.',
        'عدم الرد على حجة الطرف الآخر.',
        'تكرار الحجة نفسها دون أمثلة جديدة.'
      ],
      redemittel: [
        { t: 'Standpunkt vertreten · الدفاع عن الرأي', r: [['Ich bin fest davon überzeugt, dass …', 'أنا مقتنع تمامًا بأن …'], ['Für mich ist entscheidend, dass …', 'الحاسم بالنسبة لي أن …'], ['Ein weiterer wichtiger Punkt ist …', 'نقطة مهمة أخرى هي …']] },
        { t: 'Widersprechen · الاعتراض', r: [['Das sehe ich ganz anders.', 'أرى ذلك بشكل مختلف تمامًا.'], ['Da muss ich dir widersprechen.', 'هنا يجب أن أعترض عليك.'], ['Das mag sein, aber …', 'قد يكون ذلك، لكن …']] },
        { t: 'Teilweise zustimmen + Kompromiss · موافقة جزئية وحل وسط', r: [['Da hast du nicht ganz unrecht, aber …', 'لست مخطئًا تمامًا، لكن …'], ['Das ist ein wichtiger Punkt.', 'هذه نقطة مهمة.'], ['Dann sind wir uns zumindest einig, dass …', 'إذن نتفق على الأقل على أن …']] }
      ],
      aufgabe: {
        situation: 'Sie und Ihre Gesprächspartnerin / Ihr Gesprächspartner haben die folgenden Stellungnahmen zum Thema „Bargeld oder Karte?“ gelesen und sollen nun darüber diskutieren.',
        anweisung: 'Versetzen Sie sich in die Rolle von Person 1 oder Person 2 und vertreten Sie deren Standpunkt. Bringen Sie weitere Aspekte und Argumente in das Gespräch ein.',
        kasten: 'Ihre Aufgabe',
        punkte: ['Vertreten Sie den Standpunkt Ihrer Person.', 'Reagieren Sie auf die Argumente Ihrer Gesprächspartnerin / Ihres Gesprächspartners.', 'Bringen Sie eigene Beispiele und Erfahrungen ein.'],
        stellungnahmen: [
          { t: '„Ich zahle fast alles bar. Mit Scheinen und Münzen im Geldbörsel sehe ich genau, wie viel ich noch habe, und gebe deshalb weniger aus. Außerdem weiß niemand, wo und was ich einkaufe – meine Daten gehen nur mich etwas an. Und wenn einmal das Internet ausfällt, kann ich trotzdem bezahlen. Ich finde es auch nicht richtig, dass immer mehr Geschäfte und Lokale kein Bargeld mehr annehmen. Was ist denn mit älteren Menschen, die kein Smartphone haben?“', wer: 'Gerhard, 61' },
          { t: '„Ich habe seit Jahren kein Bargeld mehr dabei. Ich bezahle alles mit dem Handy oder mit der Karte – das geht schneller, und ich muss nie nach Kleingeld suchen. In meiner Banking-App sehe ich sofort jede Ausgabe und kann sogar ein Monatsbudget festlegen. Auf Reisen muss ich außerdem kein Geld wechseln. Und wenn mir die Karte gestohlen wird, sperre ich sie einfach. Wird mir dagegen die Geldbörse gestohlen, ist das Geld für immer weg.“', wer: 'Lena, 27' }
        ],
        situation_ar: 'قرأت أنت وشريكك رأيين عن موضوع «النقود أم البطاقة؟». الشخص 1 (غيرهارد، 61 سنة) يدفع نقدًا: يرى بالضبط ما بقي معه فينفق أقل، وبياناته تبقى سرية، ويستطيع الدفع إذا انقطع الإنترنت، ويدافع عن كبار السن بلا هواتف ذكية. الشخص 2 (لينا، 27 سنة) تدفع بالهاتف أو البطاقة فقط: أسرع، والتطبيق يُظهر كل مصروف، ولا تحتاج إلى صرف عملة في السفر، والبطاقة المسروقة يمكن إيقافها. اختر دور أحدهما ودافع عن رأيه. (Geldbörsel كلمة نمساوية = محفظة النقود.)',
        vorbereitung_ar: 'في الامتحان يحدد لك الممتحِن الشخص الذي تمثّله. حضّر حجج الشخصين، فهذا يساعدك على الرد على الطرف الآخر.',
        rollen: ['Ich bin Person 1 (Gerhard: bar zahlen) · أنا الشخص الأول', 'Ich bin Person 2 (Lena: Karte und Handy) · أنا الشخص الثاني'],
        muster_ar: 'لاحظ: كل طرف يدافع عن رأي شخصه بحجج وأمثلة، ويردّ على حجج الآخر (Das sehe ich ganz anders · Da hast du nicht ganz unrecht, aber …)، ويضيف جوانب لم تُذكر في النص (انقطاع النظام في السوبرماركت، الأم المسنّة، مصر). وفي النهاية يتفقان على نقطة واحدة دون أن يتخلى أحدهما عن رأيه.',
        dialog: [
          { s: 'A', f: 'Standpunkt', t: 'Also, ich muss sagen: Ich bin ein überzeugter Barzahler. Wenn ich das Geld in der Hand habe, sehe ich genau, wie viel ich ausgebe. Mit der Karte verliert man schnell den Überblick.' },
          { s: 'B', f: 'widersprechen + Argument', t: 'Das sehe ich ganz anders. Gerade mit der Karte habe ich den besseren Überblick, denn meine App zeigt mir jede einzelne Ausgabe. Bei Bargeld weiß ich am Monatsende oft gar nicht mehr, wofür ich es ausgegeben habe.' },
          { s: 'A', f: 'neues Argument', t: 'Das mag sein, aber mir ist auch der Datenschutz wichtig. Bei jeder Kartenzahlung wird gespeichert, wo ich war und was ich gekauft habe. Das geht niemanden etwas an.' },
          { s: 'B', f: 'teilweise zustimmen + Gegenargument', t: 'Da hast du nicht ganz unrecht, mit den eigenen Daten muss man vorsichtig sein. Trotzdem finde ich die Vorteile größer. An der Kassa geht es viel schneller, und ich muss nicht ewig nach Münzen suchen.' },
          { s: 'A', f: 'Beispiel', t: 'Schneller vielleicht, aber was passiert, wenn das System ausfällt? Letzten Sommer konnte bei uns im Supermarkt eine Stunde lang niemand mit Karte zahlen. Ich war einer der wenigen, die trotzdem einkaufen konnten.' },
          { s: 'B', f: 'relativieren + Frage', t: 'Okay, das kommt vor, aber doch sehr selten. Und was machst du, wenn dir die Geldbörse gestohlen wird? Dann ist das Geld weg. Meine Karte kann ich in einer Minute sperren.' },
          { s: 'A', f: 'zugeben + neuer Aspekt', t: 'Das stimmt schon. Mir geht es aber vor allem um die älteren Menschen. Meine Mutter ist 85 und hat kein Smartphone. Wenn man bald nur noch digital bezahlen kann, ist sie ausgeschlossen.' },
          { s: 'B', f: 'zustimmen', t: 'Das ist ein wichtiger Punkt. Da gebe ich dir recht: Geschäfte sollten Bargeld weiterhin annehmen, damit niemand benachteiligt wird.' },
          { s: 'A', f: 'Beispiel aus dem Ausland', t: 'Eben. Und in vielen Ländern, zum Beispiel in Ägypten, ist Bargeld immer noch das Wichtigste, vor allem auf Märkten und in kleinen Läden. Wer dort nur eine Karte dabeihat, hat ein Problem.' },
          { s: 'B', f: 'Kompromiss vorschlagen', t: 'Dann sind wir uns zumindest in einem Punkt einig: Jeder sollte selbst entscheiden können, wie er bezahlt.' },
          { s: 'A', f: 'abschließen', t: 'Genau. Ich bleibe beim Bargeld und du beim Handy. Hauptsache, beides bleibt möglich.' }
        ]
      }
    }
  );
})();
