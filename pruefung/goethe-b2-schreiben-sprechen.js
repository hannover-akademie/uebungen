/* Goethe-Zertifikat B2 – Schreiben und Sprechen (Modell 1). Eigene Aufgaben im Prüfungsformat. */
(function () {
  function krit(max) {
    return [
      ['Erfüllung', 'تنفيذ المهمة', 'هل تناولت النقاط الأربع كلها بالتفصيل؟ هل نوع النص (مساهمة في منتدى / رسالة) والأسلوب مناسبان؟', max],
      ['Kohärenz', 'الترابط', 'هل النص منظّم في فقرات؟ هل تربط الجمل والفقرات بأدوات ربط متنوعة (deshalb, trotzdem, zumal …)؟', max],
      ['Wortschatz', 'المفردات', 'هل مفرداتك متنوعة ودقيقة ومناسبة لمستوى B2، دون تكرار الكلمات نفسها؟', max],
      ['Strukturen', 'التراكيب', 'هل الجمل الفرعية وصيغة المبني للمجهول و Konjunktiv II والأزمنة صحيحة غالبًا؟', max]
    ];
  }
  function kritSp(max, erf) {
    return [
      ['Erfüllung', 'تنفيذ المهمة', erf, max],
      ['Kohärenz', 'الترابط', 'هل كلامك منظّم ومترابط (أولًا، بعد ذلك، في النهاية)؟ هل تتكلم بطلاقة دون توقف طويل؟', max],
      ['Wortschatz', 'المفردات', 'هل مفرداتك متنوعة ومناسبة للموضوع؟ هل تستطيع أن تعيد الصياغة إذا لم تعرف كلمة؟', max],
      ['Strukturen', 'التراكيب', 'هل الجمل الفرعية وترتيب الكلمات والأزمنة صحيحة غالبًا؟', max]
    ];
  }

  window.HA_PRUEFUNG.teile.push(
    // ================================================================== SCHREIBEN TEIL 1
    {
      id: 's1', modul: 'Schreiben', nr: 1, ic: '✍️', farbe: 's', arbeitszeit: 'insgesamt 75 Minuten (Teil 1 und 2)',
      name: 'Forumsbeitrag: Meinung äußern', name_ar: 'مساهمة في منتدى: التعبير عن الرأي',
      dauer: 'circa 50 Minuten', umfang: 'mindestens 150 Wörter', punkte: '60 von 100 Punkten',
      was: 'تكتب مساهمة في منتدى على الإنترنت عن موضوع عام (الموضة، والتغذية، والعمل، والمدينة …). في ورقة الامتحان أربع نقاط: تعبّر عن رأيك، وتعلّله، وتقترح بدائل أو حلولًا، وتذكر مزاياها أو عيوبها. يجب أن تتناول النقاط الأربع كلها بالتفصيل، وأن تكتب مقدمة وخاتمة. لا تحتاج إلى تحية رسمية. الحد الأدنى 150 كلمة، ونحو 180 إلى 220 كلمة جيد جدًّا.',
      bewertung: krit(15),
      summe_ar: 'نقطة من 60 في هذا الجزء (والكتابة كلها 100 نقطة)',
      bewertung_hinweis: 'يصحّح معهد جوته النص بأربعة معايير. التوزيع هنا (4 × 15 = 60) تقريبي للتدريب. أهم شيء: كل نقطة من النقاط الأربع تحتاج إلى فقرة خاصة بها، فيها سبب أو مثال.',
      schritte: [
        ['اقرأ النقاط الأربع وضع خطًّا تحت الأفعال', 'Äußern Sie Ihre Meinung · Nennen Sie Gründe · Schlagen Sie … vor · Nennen Sie Vorteile: كل فعل = فقرة.'],
        ['اكتب خطة قصيرة', 'سطر لكل نقطة: كلمتان أو ثلاث فقط، ومثال واحد. هذا يكفي.'],
        ['ابدأ بمقدمة', 'Fast jeder kennt das: … · Das Thema … wird zurzeit viel diskutiert. ثم جملة تقول ما ستكتبه.'],
        ['اكتب النقاط بالترتيب', 'فقرة لكل نقطة، وفي أول كل فقرة كلمة ربط: Meiner Ansicht nach … · Trotzdem … · Dabei gibt es … · Diese Möglichkeiten haben …'],
        ['اختم', 'Zusammenfassend lässt sich sagen, dass … · Für mich steht fest: …'],
        ['راجع', 'عدد الكلمات (150 على الأقل)، وموضع الفعل بعد weil و dass، والأسماء بحرف كبير، والـ Artikel.']
      ],
      zeitplan: [['8 Min.', 'الخطة'], ['35 Min.', 'الكتابة'], ['7 Min.', 'المراجعة']],
      fallen: [
        'نسيان نقطة من النقاط الأربع، أو كتابة جملة واحدة فقط عنها.',
        'كتابة رسالة (Liebe …, / Viele Grüße): المطلوب مساهمة في منتدى.',
        'نص بلا فقرات أو بلا مقدمة وخاتمة.',
        'أقل من 150 كلمة: هذا يخفض الدرجة كثيرًا.',
        'تكرار الكلمات نفسها (gut, schlecht, viele): استخدم مرادفات.'
      ],
      redemittel: [
        { t: 'Einleitung · المقدمة', r: [['Fast jeder kennt das: …', 'كلنا نعرف ذلك: …'], ['Das Thema … wird zurzeit viel diskutiert.', 'موضوع … يُناقش كثيرًا هذه الأيام.'], ['Ich möchte hier meine Meinung dazu sagen.', 'أود هنا أن أقول رأيي في ذلك.']] },
        { t: 'Meinung und Gründe · الرأي والأسباب', r: [['Meiner Ansicht nach …', 'في رأيي …'], ['Das liegt vor allem daran, dass …', 'يرجع ذلك أساسًا إلى أن …'], ['Ein wichtiger Grund dafür ist …', 'سبب مهم لذلك هو …'], ['Hinzu kommt, dass …', 'يُضاف إلى ذلك أن …']] },
        { t: 'Vorschläge und Vorteile · الاقتراحات والمزايا', r: [['Dabei gibt es gute Alternativen: …', 'مع أن هناك بدائل جيدة: …'], ['Man könnte zum Beispiel …', 'يمكن مثلًا أن …'], ['Der größte Vorteil ist, dass …', 'أكبر ميزة هي أن …'], ['Zusammenfassend lässt sich sagen, dass …', 'خلاصة القول أن …']] }
      ],
      aufgabe: {
        key: 'goethe-b2-s1-1', minuten: 50, woerter: 150,
        situation: 'Sie schreiben einen Forumsbeitrag zum Thema „Billige Mode“: Viele Menschen kaufen ständig neue, sehr günstige Kleidung und tragen sie nur kurze Zeit.',
        punkte: [
          'Äußern Sie Ihre Meinung zu billiger Mode.',
          'Nennen Sie Gründe, warum viele Menschen trotzdem billige Kleidung kaufen.',
          'Schlagen Sie andere Möglichkeiten vor, wie man sich modisch kleiden kann.',
          'Nennen Sie Vorteile dieser Möglichkeiten.'
        ],
        hinweis: 'Denken Sie an eine Einleitung und einen Schluss.\nBei der Bewertung wird darauf geachtet, wie genau die Inhaltspunkte bearbeitet sind, wie korrekt der Text ist und wie gut die Sätze und Abschnitte sprachlich miteinander verknüpft sind.\nSchreiben Sie mindestens 150 Wörter.',
        situation_ar: 'تكتب مساهمة في منتدى عن «الموضة الرخيصة»: كثير من الناس يشترون دائمًا ملابس جديدة رخيصة جدًّا ويلبسونها مدة قصيرة فقط. عبّر عن رأيك في الموضة الرخيصة، واذكر أسباب شراء الناس لها رغم ذلك، واقترح طرقًا أخرى لارتداء ملابس عصرية، واذكر مزايا هذه الطرق. لا تنسَ المقدمة والخاتمة. 150 كلمة على الأقل.',
        placeholder: 'Billige Mode – Schnäppchen oder Problem?\n\nFast jeder kennt das: …',
        pruefliste: ['Einleitung', 'Punkt 1: Meinung zu billiger Mode', 'Punkt 2: Gründe, warum Menschen sie kaufen', 'Punkt 3: andere Möglichkeiten', 'Punkt 4: Vorteile dieser Möglichkeiten', 'Schluss', 'mindestens 150 Wörter', 'Absätze + Konnektoren (trotzdem, deshalb, außerdem, sodass)']
      },
      muster: {
        text: 'Billige Mode – Schnäppchen oder Problem?\n\nFast jeder kennt das: Ein T-Shirt kostet nur fünf Euro, und nach zwei Wäschen sieht es schon alt aus. Ich möchte hier meine Meinung zu diesem Thema sagen.\n\nMeiner Ansicht nach ist billige Mode ein großes Problem. Für die Herstellung werden riesige Mengen Wasser und Chemikalien verbraucht, und die Näherinnen in den Fabriken verdienen oft so wenig, dass sie kaum davon leben können. Außerdem landen jedes Jahr Millionen Kleidungsstücke im Müll.\n\nTrotzdem kaufen viele Menschen solche Kleidung. Das liegt vor allem daran, dass sie wenig Geld haben oder ständig etwas Neues tragen möchten, weil in den sozialen Medien jede Woche andere Trends gezeigt werden.\n\nDabei gibt es gute Alternativen. Man kann gebrauchte Kleidung auf Flohmärkten oder in Secondhandläden kaufen, mit Freunden Kleidung tauschen oder lieber wenige, aber hochwertige Stücke kaufen.\n\nDiese Möglichkeiten haben viele Vorteile: Gebrauchte Kleidung ist oft genauso günstig wie neue Billigware, schont aber die Umwelt. Hochwertige Kleidung hält jahrelang, sodass man am Ende sogar Geld spart. Und beim Tauschen bekommt man neue Sachen, ohne einen Cent auszugeben. In Ägypten lassen übrigens viele Leute ihre Kleidung beim Schneider ändern oder reparieren, statt sie wegzuwerfen. Das finde ich vorbildlich.\n\nZusammenfassend lässt sich sagen: Mode muss nicht teuer sein, aber sie sollte nicht auf Kosten von Mensch und Umwelt gehen.',
        teile: [
          ['Einleitung', 'Fast jeder kennt das: … Ich möchte hier meine Meinung … sagen.', 'مثال من الحياة اليومية يجذب القارئ، ثم جملة تقول ما سيأتي.'],
          ['Punkt 1: Meinung', 'Meiner Ansicht nach … so wenig, dass … Außerdem …', 'رأي واضح مع سببين (البيئة والعاملات)، وجملة so …, dass.'],
          ['Punkt 2: Gründe', 'Trotzdem … Das liegt vor allem daran, dass …', 'trotzdem تربط الفقرة بما قبلها، ثم سببان مع weil.'],
          ['Punkt 3: Vorschläge', 'Dabei gibt es gute Alternativen. Man kann …', 'ثلاثة اقتراحات في جملة واحدة مرتبة.'],
          ['Punkt 4: Vorteile', '… sodass man am Ende sogar Geld spart … ohne einen Cent auszugeben', 'لكل اقتراح ميزة، مع sodass و ohne … zu، ومثال من مصر.'],
          ['Schluss', 'Zusammenfassend lässt sich sagen: …', 'خاتمة قصيرة تلخّص الرأي بعبارة قوية.']
        ]
      }
    },

    // ================================================================== SCHREIBEN TEIL 2
    {
      id: 's2', modul: 'Schreiben', nr: 2, ic: '✍️', farbe: 's', arbeitszeit: 'insgesamt 75 Minuten (Teil 1 und 2)',
      name: 'Formelle Nachricht', name_ar: 'رسالة رسمية (إلى المدير أو الجهة المسؤولة)',
      dauer: 'circa 25 Minuten', umfang: 'mindestens 100 Wörter', punkte: '40 von 100 Punkten',
      was: 'تكتب رسالة رسمية قصيرة (E-Mail) في موقف من العمل أو الدراسة أو الدورة: تعتذر، أو تطلب شيئًا، أو تشرح مشكلة، أو تقترح حلًّا. في ورقة الامتحان أربع نقاط محتوى، وأنت تختار ترتيبها المناسب. لا تنسَ التحية الرسمية والختام. الحد الأدنى 100 كلمة.',
      bewertung: krit(10),
      summe_ar: 'نقطة من 40 في هذا الجزء (والكتابة كلها 100 نقطة)',
      bewertung_hinweis: 'المعايير الأربعة نفسها كما في الجزء 1، والتوزيع هنا (4 × 10 = 40) تقريبي للتدريب. انتبه: الأسلوب الرسمي (Sie، والتحية الرسمية، و Konjunktiv II للطلب المهذب) جزء من «تنفيذ المهمة».',
      schritte: [
        ['رتّب النقاط', 'النقاط في ورقة الامتحان ليست بالترتيب المنطقي دائمًا. الاعتذار والسبب في البداية عادةً، والاقتراح والعرض في النهاية.'],
        ['ابدأ بالتحية الرسمية', 'Sehr geehrte Frau Krüger, · Sehr geehrter Herr …, ثم السطر الأول بحرف صغير.'],
        ['اكتب لكل نقطة جملتين أو ثلاثًا', 'النقطة + سبب أو تفصيل. لا تكتب جملة واحدة قصيرة فقط.'],
        ['كن مهذبًا', 'Ich würde … · Könnten Sie …? · Es wäre schön, wenn … · Ich hoffe auf Ihr Verständnis.'],
        ['اختم', 'Mit freundlichen Grüßen + الاسم. ثم راجع: 100 كلمة على الأقل؟ Sie / Ihnen بحرف كبير؟']
      ],
      zeitplan: [['3 Min.', 'ترتيب النقاط'], ['17 Min.', 'الكتابة'], ['5 Min.', 'المراجعة']],
      fallen: [
        'أسلوب غير رسمي (Hallo, du) في رسالة إلى المدير.',
        'نسيان نقطة، أو تناولها بكلمتين فقط.',
        'نسخ النقاط من ورقة الامتحان حرفيًّا.',
        'رسالة بلا ترتيب: الاقتراح قبل الاعتذار مثلًا.',
        'كتابة صيغة الأمر (Geben Sie mir …) بدل الطلب المهذب.'
      ],
      redemittel: [
        { t: 'Sich entschuldigen · الاعتذار', r: [['Leider muss ich Ihnen mitteilen, dass …', 'يؤسفني أن أبلغكم أن …'], ['Das tut mir sehr leid, zumal …', 'يؤسفني ذلك جدًّا، خاصة أن …'], ['Ich bitte Sie, mein Fehlen zu entschuldigen.', 'أرجو أن تعذروا غيابي.']] },
        { t: 'Gründe und Vorschläge · الأسباب والاقتراحات', r: [['Der Grund dafür ist …', 'السبب في ذلك هو …'], ['Ich würde vorschlagen, dass …', 'أقترح أن …'], ['Herr … hat sich bereit erklärt, …', 'أبدى السيد … استعداده لـ …'], ['Gern könnte ich …', 'يسعدني أن …']] },
        { t: 'Schluss · الختام', r: [['Ich hoffe auf Ihr Verständnis.', 'أرجو تفهّمكم.'], ['Für Rückfragen stehe ich Ihnen gern zur Verfügung.', 'أنا مستعد للرد على أي استفسار.'], ['Mit freundlichen Grüßen', 'مع أطيب التحيات']] }
      ],
      aufgabe: {
        key: 'goethe-b2-s2-1', minuten: 25, woerter: 100,
        situation: 'Ihre Firma veranstaltet am Freitag einen Tag der offenen Tür. Sie sollen dort neue Kundinnen und Kunden begrüßen und das Unternehmen vorstellen. Sie können an diesem Tag aber nicht kommen. Schreiben Sie eine Nachricht an Ihre Vorgesetzte, Frau Krüger.',
        punkte: [
          'Entschuldigen Sie sich.',
          'Erklären Sie, warum Sie nicht kommen können.',
          'Machen Sie einen Vorschlag, wer Sie vertreten kann.',
          'Bieten Sie Ihre Hilfe bei der Vorbereitung an.'
        ],
        hinweis: 'Überlegen Sie sich eine passende Reihenfolge für die Inhaltspunkte.\nBei der Bewertung wird darauf geachtet, wie genau die Inhaltspunkte bearbeitet sind, wie korrekt der Text ist und wie gut die Sätze und Abschnitte sprachlich miteinander verknüpft sind.\nVergessen Sie nicht Anrede und Gruß. Schreiben Sie mindestens 100 Wörter.',
        situation_ar: 'تنظّم شركتك يوم الجمعة يومًا مفتوحًا، وكان من المفترض أن تستقبل فيه العملاء الجدد وتعرّفهم بالشركة، لكنك لا تستطيع الحضور. اكتب رسالة إلى مديرتك السيدة كروغر: اعتذر، واشرح سبب غيابك، واقترح من يمكن أن ينوب عنك، واعرض مساعدتك في التحضير. رتّب النقاط بنفسك، ولا تنسَ التحية والختام. 100 كلمة على الأقل.',
        placeholder: 'Sehr geehrte Frau Krüger,\n\nleider muss ich Ihnen mitteilen, dass …',
        pruefliste: ['Anrede: Sehr geehrte Frau Krüger,', 'Entschuldigung', 'Grund', 'Vorschlag: Vertretung', 'Hilfe bei der Vorbereitung', 'Schlusssatz', 'Mit freundlichen Grüßen + Name', 'mindestens 100 Wörter', 'immer Sie / Ihnen / Ihr']
      },
      muster: {
        text: 'Sehr geehrte Frau Krüger,\n\nleider muss ich Ihnen mitteilen, dass ich am kommenden Freitag nicht am Tag der offenen Tür teilnehmen kann. Das tut mir sehr leid, zumal ich mich schon auf die Gespräche mit den Kunden gefreut hatte.\n\nDer Grund ist ein Termin bei der Ausländerbehörde, wo ich meine Aufenthaltserlaubnis verlängern lassen muss. Ich habe drei Monate auf diesen Termin gewartet und kann ihn deshalb nicht verschieben.\n\nMein Kollege Herr Bauer hat sich bereit erklärt, mich am Freitag zu vertreten. Er kennt unsere Produkte sehr gut, und ich würde ihm vorher alle Unterlagen geben und die Präsentation mit ihm durchgehen.\n\nAußerdem könnte ich am Donnerstag länger bleiben, um beim Aufbau der Stände und beim Drucken der Prospekte zu helfen.\n\nIch hoffe auf Ihr Verständnis.\n\nMit freundlichen Grüßen\nAmr Hassan',
        teile: [
          ['Anrede + Entschuldigung', 'leider muss ich Ihnen mitteilen, dass … Das tut mir sehr leid, zumal …', 'الاعتذار أولًا، مع zumal (خاصة أن) لإظهار الأسف الحقيقي.'],
          ['Grund', 'Der Grund ist ein Termin …, wo ich … verlängern lassen muss.', 'سبب مقنع مع تفصيل، و deshalb تشرح لماذا لا يمكن تأجيله.'],
          ['Vorschlag', 'Herr Bauer hat sich bereit erklärt, mich … zu vertreten.', 'اقتراح محدد باسم، مع سبب (يعرف المنتجات).'],
          ['Hilfe anbieten', 'Außerdem könnte ich … länger bleiben, um … zu helfen.', 'عرض مهذب بـ Konjunktiv II و um … zu.'],
          ['Schluss', 'Ich hoffe auf Ihr Verständnis. · Mit freundlichen Grüßen', 'ختام رسمي قصير ثم الاسم.']
        ]
      }
    },

    // ================================================================== SPRECHEN TEIL 1
    {
      id: 'sp1', modul: 'Sprechen', typ: 'vortrag', nr: 1, ic: '🗣️', farbe: 'sp', minuten: 4,
      name: 'Einen Vortrag halten', name_ar: 'تقديم عرض قصير والإجابة عن الأسئلة',
      dauer: 'circa 4 Minuten pro Person', umfang: 'Thema 1 oder 2 wählen · Vortrag + Fragen', punkte: '48 von 100 Punkten (mit Aussprache)',
      was: 'تختار موضوعًا من موضوعين (Thema 1 أو 2)، وتقدّم عنه عرضًا قصيرًا (نحو 3 دقائق) أمام شريكك والممتحِنَين. تحت كل موضوع ثلاث نقاط، مثل: صِف عدة إمكانيات، ثم صِف واحدة منها بالتفصيل، ثم اذكر المزايا والعيوب وقيّمها. بعد عرضك يسألك شريكك سؤالًا، وقد يسألك الممتحِن أيضًا. وبعد عرض شريكك تسأله أنت سؤالًا. التحضير 15 دقيقة للجزأين معًا، وتحضّر وحدك.',
      bewertung: kritSp(12, 'هل تناولت النقاط الثلاث بالترتيب، مع مقدمة وخاتمة؟ هل أجبت عن الأسئلة وسألت شريكك سؤالًا مناسبًا؟'),
      bewertung_hinweis: 'يقيّم الممتحِنان الجزأين بالمعايير نفسها، إضافة إلى النطق مرة واحدة. التوزيع هنا (4 × 12 + 4 × 9 + النطق 16 = 100) تقريبي للتدريب.',
      schritte: [
        ['اختر الموضوع بسرعة', 'أي موضوع عندك فيه تجربة شخصية ومفردات أكثر؟ لا تقضِ أكثر من دقيقة في الاختيار.'],
        ['اكتب كلمات مفتاحية لا جملًا', 'لكل نقطة ثلاث أو أربع كلمات. في الامتحان تتكلم بحرية ولا تقرأ.'],
        ['ابدأ بمقدمة تذكر خطة العرض', 'Ich möchte heute über … sprechen. Zuerst …, dann …, und zum Schluss …'],
        ['اتبع ترتيب النقاط في الورقة', 'جملة انتقال قبل كل نقطة: Ich möchte jetzt genauer auf … eingehen. · Kommen wir zu den Vor- und Nachteilen.'],
        ['قيّم، لا تعدّد فقط', 'Insgesamt halte ich … für sinnvoller, weil … · Meiner Meinung nach überwiegen die Vorteile.'],
        ['اختم واشكر', 'Zusammenfassend kann man sagen … Vielen Dank fürs Zuhören.']
      ],
      zeitplan: [['20 Sek.', 'المقدمة'], ['2,5 Min.', 'النقاط الثلاث'], ['20 Sek.', 'الخاتمة'], ['1 Min.', 'الأسئلة']],
      fallen: [
        'قراءة النص من الورقة: الممتحِن يريد كلامًا حرًّا.',
        'نسيان نقطة أو تغيير ترتيبها.',
        'تعداد المزايا والعيوب دون تقييم (bewerten = قل رأيك أيها أهم).',
        'عرض بلا مقدمة أو خاتمة.',
        'نسيان سؤال الشريك بعد عرضه، أو سؤال عام جدًّا لا علاقة له بعرضه.'
      ],
      redemittel: [
        { t: 'Einleitung und Gliederung · المقدمة والتقسيم', r: [['Ich möchte heute über das Thema … sprechen.', 'أود اليوم أن أتحدث عن موضوع …'], ['Zuerst stelle ich … vor, dann …, und zum Schluss …', 'أولًا أعرض …، ثم …، وفي النهاية …'], ['Ich möchte jetzt genauer auf … eingehen.', 'أود الآن أن أتناول … بالتفصيل.']] },
        { t: 'Vor- und Nachteile bewerten · تقييم المزايا والعيوب', r: [['Ein großer Vorteil ist, dass …', 'ميزة كبيرة هي أن …'], ['Ein Nachteil ist allerdings, dass …', 'لكن من العيوب أن …'], ['Insgesamt überwiegen für mich die Vorteile, weil …', 'في المجمل ترجح المزايا عندي، لأن …'], ['Ich halte … für die beste Lösung.', 'أرى أن … هو أفضل حل.']] },
        { t: 'Schluss und Fragen · الخاتمة والأسئلة', r: [['Zusammenfassend kann man sagen, dass …', 'خلاصة القول أن …'], ['Vielen Dank fürs Zuhören.', 'شكرًا على الاستماع.'], ['Du hast gesagt, dass … Wie …?', 'قلت إن … كيف …؟'], ['Das ist eine gute Frage. Ich denke, …', 'هذا سؤال جيد. أظن أن …']] }
      ],
      aufgabe: {
        anweisung: 'Sie sollen ein Thema präsentieren. Wählen Sie ein Thema (Thema 1 oder Thema 2) aus.\nIhre Partnerin / Ihr Partner hört zu und stellt Ihnen anschließend Fragen. Danach hören Sie den Vortrag Ihrer Partnerin / Ihres Partners und stellen selbst eine Frage.',
        situation_ar: 'اختر موضوعًا واحدًا: الموضوع 1 «تعلّم اللغات» (صِف عدة إمكانيات، مثلًا على الإنترنت / صِف إمكانية واحدة بالتفصيل / اذكر المزايا والعيوب وقيّمها) أو الموضوع 2 «الطريق إلى العمل» (صِف بدائل مختلفة / اذكر المزايا والعيوب وقيّمها / صِف إمكانية واحدة بالتفصيل). قدّم عرضًا نحو 3 دقائق، ثم أجب عن الأسئلة.',
        themen: [
          { nr: 1, titel: 'Sprachen lernen',
            punkte: ['Beschreiben Sie mehrere Möglichkeiten (z. B. im Internet).', 'Beschreiben Sie eine Möglichkeit genauer.', 'Nennen Sie Vor- und Nachteile und bewerten Sie diese.'],
            muster: 'Ich möchte heute über das Thema „Sprachen lernen“ sprechen. Zuerst stelle ich verschiedene Möglichkeiten vor, dann beschreibe ich eine davon genauer, und zum Schluss nenne ich Vor- und Nachteile.\nEs gibt heute sehr viele Wege, eine Sprache zu lernen. Die klassische Möglichkeit ist ein Kurs an einer Sprachschule oder an der Volkshochschule. Daneben gibt es inzwischen unzählige Apps und Online-Kurse, mit denen man jederzeit lernen kann. Manche Menschen suchen sich einen Tandempartner, also jemanden, der die eigene Muttersprache lernen möchte, sodass man sich gegenseitig hilft. Und natürlich kann man auch ins Ausland gehen und die Sprache direkt vor Ort lernen.\nIch möchte jetzt genauer auf das Lernen im Tandem eingehen, weil ich damit selbst gute Erfahrungen gemacht habe. Als ich nach Deutschland kam, habe ich über eine Internetseite der Universität Jonas kennengelernt, der Arabisch lernen wollte. Wir haben uns einmal pro Woche in einem Café getroffen: Eine Stunde haben wir Deutsch gesprochen, eine Stunde Arabisch. Dabei haben wir nicht nur Grammatik geübt, sondern auch viel über das Leben in Deutschland und in Ägypten erzählt.\nEin großer Vorteil dieser Methode ist, dass sie nichts kostet und man echte Alltagssprache lernt. Außerdem lernt man neue Leute kennen. Ein Nachteil ist allerdings, dass ein Tandempartner kein Lehrer ist. Er kann Fehler zwar korrigieren, aber oft nicht erklären, warum etwas falsch ist. Deshalb finde ich, dass ein Tandem einen Kurs nicht ersetzen, aber sehr gut ergänzen kann.\nZusammenfassend kann man sagen: Die eine beste Methode gibt es nicht. Am meisten lernt man meiner Meinung nach, wenn man verschiedene Möglichkeiten kombiniert. Vielen Dank fürs Zuhören.',
            fragen: [
              { wer: 'Partnerin', s: 'w', t: 'Hast du auch schon mit Apps gelernt? Wie fandest du das?', a: 'Ja, am Anfang habe ich jeden Tag zehn Minuten mit einer App gelernt. Für neue Wörter ist das super, weil man sie oft wiederholt. Aber sprechen lernt man damit kaum, deshalb habe ich später zusätzlich einen Kurs besucht.' },
              { wer: 'Prüfer', s: 'm', t: 'Glauben Sie, dass man eine Sprache ganz ohne Kurs lernen kann?', a: 'Das ist möglich, wenn man sehr diszipliniert ist und viel Kontakt zu Muttersprachlern hat. Für die meisten Menschen ist ein Kurs aber hilfreich, weil man eine klare Struktur hat und regelmäßig lernt.' }
            ] },
          { nr: 2, titel: 'Wege zur Arbeit',
            punkte: ['Beschreiben Sie verschiedene Alternativen.', 'Nennen Sie Vor- und Nachteile und bewerten Sie diese.', 'Beschreiben Sie eine Möglichkeit genauer.'],
            muster: 'In meinem Vortrag geht es um die Frage, wie man am besten zur Arbeit kommt. Ich stelle zuerst verschiedene Alternativen vor, danach spreche ich über ihre Vor- und Nachteile, und am Ende beschreibe ich eine Möglichkeit genauer.\nDie meisten Menschen fahren mit dem eigenen Auto zur Arbeit. Viele benutzen aber auch öffentliche Verkehrsmittel wie Bus, Straßenbahn oder Zug. Wer nicht weit entfernt wohnt, kann mit dem Fahrrad fahren oder zu Fuß gehen. Und in manchen Firmen bilden Kollegen Fahrgemeinschaften, das heißt, sie fahren zusammen in einem Auto.\nJede dieser Möglichkeiten hat Vor- und Nachteile. Mit dem Auto ist man flexibel, aber man steht oft im Stau, und Benzin und Parkplätze sind teuer. Bus und Bahn sind günstiger und besser für die Umwelt, allerdings sind sie manchmal unpünktlich oder überfüllt. Das Fahrrad ist gesund und kostet fast nichts, aber bei Regen oder im Winter ist es nicht besonders angenehm. Insgesamt halte ich die öffentlichen Verkehrsmittel in der Stadt für die beste Lösung. Auf dem Land ist man dagegen oft auf das Auto angewiesen.\nIch möchte jetzt noch genauer über Fahrgemeinschaften sprechen. In meiner Firma hängt dafür eine Liste am Schwarzen Brett. Ich fahre jeden Tag mit zwei Kolleginnen, die in meiner Nähe wohnen. Wir wechseln uns ab: Jede Woche fährt eine andere Person mit ihrem Auto. So teilen wir die Kosten, und die Fahrt ist viel unterhaltsamer als allein. Man muss sich natürlich an feste Zeiten halten, was nicht immer einfach ist. In Kairo, wo ich herkomme, ist der Verkehr übrigens noch viel schlimmer: Viele Menschen brauchen dort jeden Tag zwei Stunden für den Weg zur Arbeit.\nZum Schluss möchte ich sagen: Jeder sollte überlegen, ob es für seinen Weg nicht eine bessere Alternative zum eigenen Auto gibt. Vielen Dank für Ihre Aufmerksamkeit.',
            fragen: [
              { wer: 'Partner', s: 'm', t: 'Und was macht ihr, wenn eine von euch krank ist?', a: 'Dann fahren die anderen beiden eben zu zweit. Schwierig wird es nur, wenn jemand länger arbeiten muss. In solchen Fällen nehme ich einfach den Bus.' },
              { wer: 'Prüferin', s: 'w', t: 'Sollte der Staat Fahrgemeinschaften stärker fördern?', a: 'Ja, das fände ich sinnvoll. Man könnte zum Beispiel auf Autobahnen eigene Fahrspuren für Autos mit mehreren Personen einrichten, wie es in einigen Ländern schon üblich ist.' }
            ] }
        ],
        partner_frage: 'Zu Thema 1: Welche App würdest du jemandem empfehlen, der gerade erst anfängt?\nZu Thema 2: Du hast gesagt, dass Bus und Bahn oft überfüllt sind. Was würdest du an deiner Strecke verbessern?',
        partner_frage_ar: 'استمع إلى عرض شريكك جيدًا، ثم اسأله سؤالًا واحدًا عن تفصيل ذكره هو. ابدأ مثلًا بـ «Du hast gesagt, dass …».'
      }
    },

    // ================================================================== SPRECHEN TEIL 2
    {
      id: 'sp2', modul: 'Sprechen', nr: 2, ic: '🗣️', farbe: 'sp', minuten: 5,
      name: 'Diskussion', name_ar: 'نقاش: تبادل الحجج',
      dauer: 'circa 5 Minuten (zu zweit)', umfang: 'eine kontroverse Frage · Argumente austauschen', punkte: '36 von 100 Punkten (mit Aussprache)',
      was: 'تناقش مع شريكك سؤالًا فيه خلاف، مثل: هل يجب أن تفتح المحلات يوم الأحد؟ في ورقة الامتحان السؤال وبعض الجوانب الممكنة للمساعدة. تعبّر عن رأيك وتعلّله، وتردّ على حجج شريكك، وتوافق أو تعترض بأدب، وتضيف أمثلة. ليس المهم أن تتفقا، بل أن يكون النقاش حقيقيًّا ومتبادلًا.',
      bewertung: kritSp(9, 'هل عبّرت عن رأيك وعلّلته؟ هل رددت على حجج شريكك بموافقة أو اعتراض مع سبب؟ هل أضفت أمثلة، وهل كان الحوار متبادلًا؟'),
      bewertung_hinweis: 'المطلوب حوار حقيقي: لا خطبتان متتاليتان. اسأل شريكك عن رأيه، واقتبس حجته قبل أن تردّ عليها.',
      schritte: [
        ['اقرأ السؤال والجوانب', 'اختر موقفك: نعم، لا، أو نعم بشروط. واكتب حجتين وحجة مضادة واحدة.'],
        ['ابدأ بموقف واضح', 'Ich bin der Meinung, dass … · Ich persönlich finde …, weil …'],
        ['ردّ على شريكك', 'Da stimme ich dir zu. · Das sehe ich anders, denn … · Da hast du recht, aber …'],
        ['أضف مثالًا أو تجربة', 'Ich habe selbst erlebt, dass … · In Ägypten ist es zum Beispiel so, dass …'],
        ['اسأل', 'Wie siehst du das? · Was meinst du dazu? · Glaubst du nicht, dass …?'],
        ['اختم', 'Wir sind uns also einig, dass … · Ich bleibe zwar bei meiner Meinung, aber …']
      ],
      zeitplan: [['1 Min.', 'المواقف'], ['3,5 Min.', 'الحجج والردود'], ['30 Sek.', 'الخلاصة']],
      fallen: [
        'الكلام وحدك طويلًا دون إشراك الشريك.',
        'الموافقة على كل شيء فورًا: لا يحدث نقاش.',
        'الاعتراض بلا سبب: «Nein, das stimmt nicht.» وحدها لا تكفي.',
        'تكرار الحجة نفسها بكلمات أخرى.',
        'المقاطعة غير المهذبة: استخدم «Darf ich kurz etwas dazu sagen?».'
      ],
      redemittel: [
        { t: 'Meinung äußern · التعبير عن الرأي', r: [['Ich bin der Meinung, dass …', 'رأيي أن …'], ['Für mich ist entscheidend, dass …', 'الحاسم بالنسبة لي أن …'], ['Ich bin davon überzeugt, dass …', 'أنا مقتنع بأن …']] },
        { t: 'Zustimmen und widersprechen · الموافقة والاعتراض', r: [['Da stimme ich dir völlig zu.', 'أوافقك تمامًا.'], ['Da hast du recht, aber …', 'معك حق، لكن …'], ['Das sehe ich ganz anders, denn …', 'أرى ذلك بشكل مختلف تمامًا، لأن …'], ['Das überzeugt mich nicht, weil …', 'هذا لا يقنعني، لأن …']] },
        { t: 'Nachfragen und abschließen · السؤال والختام', r: [['Wie siehst du das?', 'كيف ترى ذلك؟'], ['Darf ich kurz etwas dazu sagen?', 'هل يمكنني أن أضيف شيئًا؟'], ['Wir sind uns also einig, dass …', 'إذن نحن متفقان على أن …'], ['Ich bleibe zwar bei meiner Meinung, aber …', 'صحيح أنني ما زلت على رأيي، لكن …']] }
      ],
      aufgabe: {
        situation: 'Diskutieren Sie mit Ihrer Partnerin / Ihrem Partner die Frage: „Sollen Geschäfte auch am Sonntag öffnen dürfen?“',
        anweisung: 'Tauschen Sie Ihre Argumente aus. Reagieren Sie auf die Argumente Ihrer Partnerin / Ihres Partners und begründen Sie Ihre Meinung.',
        kasten: 'Mögliche Aspekte',
        punkte: ['Arbeitszeiten der Verkäuferinnen und Verkäufer', 'Familie und Freizeit', 'Konkurrenz durch den Online-Handel', 'Leben in den Innenstädten', 'Sonntag als Ruhetag'],
        situation_ar: 'ناقش مع شريكك السؤال: «هل يُسمح للمحلات أن تفتح يوم الأحد أيضًا؟». جوانب ممكنة: ساعات عمل البائعين، والأسرة ووقت الفراغ، ومنافسة التسوق عبر الإنترنت، والحياة في مراكز المدن، والأحد يوم راحة. تبادلا الحجج، وردّ على حجج شريكك، وعلّل رأيك.',
        vorbereitung_ar: 'في الامتحان لديك 15 دقيقة تحضير للجزأين معًا. لهذا الجزء اكتب موقفك وحجتين ومثالًا واحدًا، وفكّر: ماذا سيقول شريكك؟ وبماذا ستردّ؟',
        rollen: ['Ich bin A (dafür, beginnt) · أنا مع فتح المحلات', 'Ich bin B (dagegen) · أنا ضد فتح المحلات'],
        muster_ar: 'لاحظ: كل طرف يعلّل رأيه، ويردّ على الحجة الأخيرة لشريكه قبل أن يضيف حجة جديدة، ويسأله عن رأيه. وفي النهاية يتفقان على حل وسط (بعض أيام الأحد في السنة) دون أن يتخلى أحدهما عن رأيه تمامًا. الكلمات بين القوسين تبيّن وظيفة كل جملة.',
        dialog: [
          { s: 'A', f: 'Standpunkt', t: 'Also, ich bin der Meinung, dass Geschäfte auch am Sonntag öffnen sollten. Viele Leute arbeiten unter der Woche bis spät abends und haben am Samstag kaum Zeit für Einkäufe.' },
          { s: 'B', f: 'widersprechen + Argument', t: 'Das sehe ich ganz anders. Für mich ist der Sonntag ein Ruhetag, und das sollte er auch bleiben. Wer im Einzelhandel arbeitet, hätte sonst gar kein freies Wochenende mehr.' },
          { s: 'A', f: 'teilweise zustimmen + Vorschlag', t: 'Da hast du recht, die Verkäuferinnen und Verkäufer muss man schützen. Aber man könnte ja festlegen, dass niemand öfter als zweimal im Monat sonntags arbeiten muss, und dafür einen höheren Lohn zahlen.' },
          { s: 'B', f: 'Gegenargument', t: 'Das klingt auf dem Papier gut, aber in der Praxis wird Druck gemacht. Wer Nein sagt, hat schnell Probleme mit dem Chef. Und was ist mit den Familien? Wenn ein Elternteil sonntags arbeitet, fehlt der einzige gemeinsame Tag.' },
          { s: 'A', f: 'neues Argument', t: 'Darf ich kurz etwas dazu sagen? Die Familien kaufen am Sonntag doch längst ein, nur eben online. Die kleinen Geschäfte in der Innenstadt verlieren dadurch immer mehr Kunden. Wenn sie sonntags öffnen dürften, hätten sie wenigstens eine Chance.' },
          { s: 'B', f: 'nachfragen', t: 'Glaubst du wirklich, dass die kleinen Läden davon profitieren? Ich fürchte eher, dass nur die großen Ketten genug Personal haben, um sonntags zu öffnen.' },
          { s: 'A', f: 'Beispiel', t: 'Das ist ein wichtiger Punkt. Aber schau mal nach Ägypten: Dort sind viele Geschäfte fast jeden Tag bis spät in die Nacht geöffnet, und gerade die kleinen Familienläden leben davon, dass die Leute abends und am Wochenende einkaufen.' },
          { s: 'B', f: 'relativieren', t: 'Das mag in Ägypten funktionieren, weil dort andere Traditionen gelten. In Deutschland ist der Sonntag aber gesetzlich geschützt, und viele Menschen wollen das so. Außerdem ist ein ruhiger Tag pro Woche auch für die Kunden gesund.' },
          { s: 'A', f: 'nachfragen', t: 'Und wie siehst du die verkaufsoffenen Sonntage, die es ja schon gibt? In unserer Stadt sind die Straßen an solchen Tagen immer voll.' },
          { s: 'B', f: 'zustimmen', t: 'Da stimme ich dir zu, die finde ich sogar schön. Wenn es ein Fest gibt und die Geschäfte ein paarmal im Jahr öffnen, ist das etwas Besonderes. Nur jeden Sonntag möchte ich das nicht.' },
          { s: 'A', f: 'Kompromiss vorschlagen', t: 'Vielleicht wäre das ein Kompromiss: Man könnte die Zahl der verkaufsoffenen Sonntage etwas erhöhen, zum Beispiel auf einen pro Monat.' },
          { s: 'B', f: 'abwägen', t: 'Darüber könnte man reden, wenn die Beschäftigten dafür einen freien Tag unter der Woche bekommen.' },
          { s: 'A', f: 'zusammenfassen', t: 'Wir sind uns also einig, dass ein paar offene Sonntage sinnvoll sind, solange die Beschäftigten geschützt werden.' },
          { s: 'B', f: 'abschließen', t: 'Genau. Ich bleibe zwar dabei, dass der Sonntag grundsätzlich ein Ruhetag sein sollte, aber mit dieser Lösung könnte ich leben.' }
        ]
      }
    }
  );
})();
