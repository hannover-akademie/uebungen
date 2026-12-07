/* Prüfungstraining B1 – Schreiben Aufgabe 2 und 3 (eigene Aufgaben, Format ÖSD/Goethe ZB1) */
(window.HA_PRUEFUNG.teile).push(
  // ------------------------------------------------------------------ SCHREIBEN AUFGABE 2
  {
    id: 's2', modul: 'Schreiben', nr: 2, ic: '💬', farbe: 's',
    name: 'Meinung im Online-Forum', name_ar: 'التعبير عن الرأي في منتدى',
    dauer: '25 Minuten', umfang: 'circa 80 Wörter', punkte: '40 von 100 Punkten',
    was: 'شاهدتَ برنامجًا أو قرأت مقالًا عن موضوع عام (العمل، التعليم، الإنترنت، الأسرة …)، ثم تقرأ تعليق شخص في «دفتر الزوار» أو المنتدى. تكتب رأيك أنت في الموضوع في نحو 80 كلمة. لا تكتب رسالة: لا يلزم Anrede ولا Gruß، وأسلوبك محايد (لا عامّي ولا رسمي جدًّا). ليس مطلوبًا أن تردّ على كل جملة في التعليق، المهم أن يكون رأيك واضحًا ومعلَّلًا.',
    bewertung: [
      ['Erfüllung', 'تنفيذ المهمة', 'هل رأيك واضح؟ هل كتبت عن الموضوع نفسه؟ هل الأسلوب محايد ومناسب لمنتدى عام؟', 10],
      ['Kohärenz', 'ترابط النص', 'رأي ← أسباب وأمثلة ← خلاصة، مع أدوات ربط وبدايات جمل متنوعة.', 10],
      ['Wortschatz', 'المفردات', 'مفردات الموضوع ومفردات إبداء الرأي، دون نسخ جمل التعليق.', 10],
      ['Strukturen', 'القواعد', 'جمل فرعية (dass, weil, wenn, obwohl)، ترتيب الفعل، الحالات الإعرابية، الإملاء.', 10]
    ],
    bewertung_hinweis: 'كل معيار: ‏A = 10 · B = 7.5 · C = 5 · D = 2.5 · E = 0. أقل من نصف عدد الكلمات أو موضوع آخر ← الجزء كله صفر.',
    schritte: [
      ['اقرأ الموقف والتعليق', 'ما الموضوع بالضبط؟ وهل صاحب التعليق مع الفكرة أم ضدها؟'],
      ['قرّر رأيك في جملة واحدة', 'موافق / غير موافق / موافق جزئيًّا. الرأي «الجزئي» سهل ومفيد: يعطيك سببًا مع وسببًا ضد.'],
      ['اجمع سببين أو ثلاثة ومثالًا', 'مثال من حياتك أو من مصر يجعل النص حيًّا ويرفع الدرجة: „In Ägypten …“ / „Bei mir …“.'],
      ['اكتب بهذا الترتيب', 'رأيك (جملة أو جملتان) ← سبب 1 + مثال ← سبب 2 (أو الرأي المقابل بـ Trotzdem / Aber) ← خلاصة.'],
      ['راجع', 'هل يظهر الرأي في الجملة الأولى؟ هل استخدمت 4 أدوات ربط مختلفة على الأقل؟ هل نسخت جملًا من التعليق؟']
    ],
    zeitplan: [['5 Min.', 'الأفكار'], ['15 Min.', 'الكتابة'], ['5 Min.', 'المراجعة']],
    fallen: [
      'أن تكتب رسالة («Liebe Tanja, …»). المطلوب رأي في منتدى، فلا تحية ولا توقيع.',
      'نسخ جمل التعليق. يمكنك استخدام كلمات منه، لكن لا تنقل جملًا كاملة.',
      'ذكر مزايا وعيوب دون رأي واضح. يجب أن يعرف القارئ رأيك أنت.',
      'الكلام العام جدًّا („Das ist gut.“) دون سبب أو مثال.',
      'أن تبدأ كل جملة بـ Ich. نوِّع: Meiner Meinung nach … / Außerdem … / Trotzdem …'
    ],
    redemittel: [
      { t: 'Meinung äußern · إبداء الرأي', r: [['Meiner Meinung nach …', 'في رأيي …'], ['Ich bin der Meinung, dass …', 'أرى أنّ …'], ['Ich finde es gut / nicht gut, dass …', 'أجد أنه من الجيد / غير الجيد أنّ …'], ['Ich glaube / denke, dass …', 'أعتقد أنّ …']] },
      { t: 'Zustimmen / widersprechen · الموافقة والاعتراض', r: [['Ich stimme Markus zu, denn …', 'أتفق مع ماركوس، لأن …'], ['Ich kann Markus nur teilweise zustimmen.', 'أتفق مع ماركوس جزئيًّا فقط.'], ['Ich sehe das anders: …', 'أرى الأمر بشكل مختلف: …'], ['Es stimmt, dass … Trotzdem …', 'صحيح أنّ … ومع ذلك …']] },
      { t: 'Argumente · الحجج', r: [['Ein großer Vorteil ist, dass …', 'من الميزات الكبيرة أنّ …'], ['Ein Nachteil ist aber, dass …', 'لكن من العيوب أنّ …'], ['Einerseits … andererseits …', 'من ناحية … ومن ناحية أخرى …'], ['Außerdem … / Dazu kommt, dass …', 'بالإضافة إلى ذلك … / ويُضاف إلى ذلك أنّ …'], ['Zum Beispiel … / In Ägypten …', 'مثلًا … / في مصر …']] },
      { t: 'Schluss · الخلاصة', r: [['Deshalb finde ich, dass …', 'لذلك أرى أنّ …'], ['Zusammenfassend kann man sagen, dass …', 'خلاصة القول أنّ …'], ['Am besten ist eine Mischung aus …', 'الأفضل هو مزيج من …']] }
    ],
    aufgabe: {
      key: 'b1-s2-1', minuten: 25, woerter: 80,
      situation: 'Sie haben im Fernsehen eine Diskussionssendung zum Thema „Homeoffice – Arbeiten von zu Hause“ gesehen.\nIm Online-Gästebuch der Sendung finden Sie folgende Meinung:',
      forum: { seite: 'www.thema-am-abend.de', titel: 'Gästebuch', datum: '14.03. 20:41 Uhr', name: 'Markus', naechstes: '14.03. 20:58 Uhr',
        text: 'Ich arbeite seit einem Jahr zwei Tage pro Woche von zu Hause aus und finde das super. Ich spare jeden Tag fast zwei Stunden Fahrzeit und kann mich viel besser konzentrieren als im Großraumbüro. Ich verstehe wirklich nicht, warum nicht alle Firmen das erlauben!' },
      hinweis: 'Schreiben Sie nun Ihre Meinung (circa 80 Wörter).',
      situation_ar: 'شاهدتَ برنامج نقاش عن «العمل من المنزل». كتب ماركوس في دفتر الزوار أنه يعمل يومين في الأسبوع من البيت، ويوفّر ساعتين يوميًّا من وقت الطريق، ويركّز أفضل، ولا يفهم لماذا لا تسمح كل الشركات بذلك. اكتب رأيك أنت في نحو 80 كلمة.',
      placeholder: 'Ich kann Markus teilweise zustimmen. …',
      pruefliste: ['Keine Anrede, kein Gruß (Forumsbeitrag)', 'Meinung gleich am Anfang', 'Grund 1 + Beispiel (z. B. aus Ägypten)', 'Grund 2 oder Gegenargument (Trotzdem / Aber …)', 'Schluss: Deshalb … / Am besten …', 'mindestens 4 verschiedene Konnektoren', 'keine ganzen Sätze aus Markus’ Text']
    },
    muster: {
      text: 'Ich kann Markus nur teilweise zustimmen. Es stimmt, dass man im Homeoffice viel Zeit spart, weil man nicht zur Arbeit fahren muss. Besonders in großen Städten wie Kairo ist das ein wichtiger Vorteil, denn dort steht man oft stundenlang im Stau.\n\nTrotzdem bin ich der Meinung, dass Homeoffice nicht für alle gut ist. Viele Menschen fühlen sich zu Hause allein und vermissen ihre Kollegen. Außerdem ist es nicht leicht, Arbeit und Freizeit zu trennen, wenn man keinen ruhigen Arbeitsplatz hat.\n\nMeiner Meinung nach ist deshalb eine Mischung am besten: zwei oder drei Tage im Büro und die anderen Tage zu Hause.',
      teile: [
        ['Meinung', 'Ich kann Markus nur teilweise zustimmen.', 'الرأي واضح من الجملة الأولى، و«جزئيًّا» تسمح بذكر الجانبين.'],
        ['Argument dafür + Beispiel', 'Es stimmt, dass … weil … Besonders in Kairo …, denn …', 'سبب مع مثال من مصر، وثلاث أدوات ربط: dass / weil / denn.'],
        ['Gegenargument', 'Trotzdem bin ich der Meinung, dass … Außerdem …, wenn …', 'Trotzdem تنقلنا إلى الرأي المقابل، ثم Außerdem لسبب إضافي.'],
        ['Schluss', 'Meiner Meinung nach ist deshalb eine Mischung am besten: …', 'خلاصة تعود إلى الرأي، مع اقتراح عملي.']
      ]
    }
  },

  // ------------------------------------------------------------------ SCHREIBEN AUFGABE 3
  {
    id: 's3', modul: 'Schreiben', nr: 3, ic: '📨', farbe: 's',
    name: 'Kurze formelle E-Mail', name_ar: 'رسالة رسمية قصيرة (اعتذار)',
    dauer: '15 Minuten', umfang: 'circa 40 Wörter', punkte: '20 von 100 Punkten',
    was: 'تكتب رسالة قصيرة ورسمية (بصيغة Sie) لشخص لا تعرفه جيدًا: معلّمة، مدير، طبيبة، مؤجّر … في الموقف لا تستطيع الحضور إلى موعد أو لا تستطيع فعل شيء. المطلوب: أن تعتذر بأدب، وتذكر السبب، وغالبًا تقترح موعدًا آخر. النص قصير (نحو 40 كلمة)، لكن الأدب والصيغة الرسمية مهمّان جدًّا هنا.',
    bewertung: [
      ['Erfüllung', 'تنفيذ المهمة', 'اعتذار + سبب (+ ما يطلبه السؤال)، بأسلوب رسمي مهذّب، وشكل رسالة: Anrede و Gruß.', 4],
      ['Kohärenz', 'ترابط النص', 'تسلسل منطقي، وجمل مترابطة.', 4],
      ['Wortschatz', 'المفردات', 'عبارات الاعتذار والطلب المهذّب.', 6],
      ['Strukturen', 'القواعد', 'Konjunktiv II (Könnten Sie …? / Ich würde …)، ترتيب الفعل، الإملاء.', 6]
    ],
    bewertung_hinweis: 'الدرجات: Erfüllung و Kohärenz ‏(A = 4 · B = 3 · C = 2 · D = 1 · E = 0)، Wortschatz و Strukturen ‏(A = 6 · B = 4.5 · C = 3 · D = 1.5 · E = 0). المجموع 20.',
    schritte: [
      ['حدّد المخاطَب', 'Herr / Frau + اسم العائلة ← „Sehr geehrter Herr Schulz,“ / „Sehr geehrte Frau Wagner,“. اسم غير معروف: „Sehr geehrte Damen und Herren,“.'],
      ['اعتذر في الجملة الأولى', '„leider kann ich … nicht …“ + „Das tut mir sehr leid.“ (بعد الفاصلة يبدأ السطر بحرف صغير).'],
      ['اذكر سببًا واحدًا واضحًا', 'weil / denn … سبب مقنع وبسيط: موعد عند الطبيب، امتحان، طفل مريض …'],
      ['اقترح أو اطلب بأدب', 'Konjunktiv II: „Könnten wir einen neuen Termin vereinbaren?“ / „Wäre es möglich, …?“'],
      ['اختم رسميًّا', '„Vielen Dank für Ihr Verständnis.“ ← „Mit freundlichen Grüßen“ ← الاسم الكامل.']
    ],
    zeitplan: [['2 Min.', 'الخطة'], ['9 Min.', 'الكتابة'], ['4 Min.', 'المراجعة']],
    fallen: [
      'du بدل Sie، أو „Hallo Herr Schulz“ أو „Liebe Grüße“: كلها غير مناسبة لرسالة رسمية.',
      'نسيان الاعتذار نفسه („Entschuldigung / Das tut mir leid“).',
      'رسالة طويلة جدًّا. 40 إلى 60 كلمة تكفي، والوقت الباقي للمراجعة.',
      'الأمر بدل الطلب: „Kommen Sie am Donnerstag!“ ← الأفضل „Könnten Sie am Donnerstag kommen?“',
      'Ihr / Ihnen / Sie بحرف كبير دائمًا عند مخاطبة الشخص.'
    ],
    redemittel: [
      { t: 'Anrede · التحية الرسمية', r: [['Sehr geehrter Herr Schulz,', 'السيد شولتس المحترم،'], ['Sehr geehrte Frau Wagner,', 'السيدة فاغنر المحترمة،'], ['Sehr geehrte Damen und Herren,', 'السادة المحترمون،']] },
      { t: 'Sich entschuldigen · الاعتذار', r: [['leider kann ich morgen nicht kommen, weil …', 'للأسف لا أستطيع المجيء غدًا لأن …'], ['Es tut mir sehr leid, aber …', 'أنا آسف جدًّا، لكن …'], ['Bitte entschuldigen Sie, dass …', 'أرجو المعذرة لأنّ …']] },
      { t: 'Höflich bitten / vorschlagen · الطلب والاقتراح بأدب', r: [['Könnten Sie vielleicht am … kommen?', 'هل يمكنكم ربما المجيء يوم …؟'], ['Wäre es möglich, einen neuen Termin zu vereinbaren?', 'هل من الممكن تحديد موعد جديد؟'], ['Ich hätte am Donnerstag ab 16 Uhr Zeit.', 'سيكون لديّ وقت يوم الخميس بعد الساعة 16.']] },
      { t: 'Schluss · الخاتمة', r: [['Vielen Dank für Ihr Verständnis.', 'شكرًا جزيلًا على تفهّمكم.'], ['Mit freundlichen Grüßen', 'مع أطيب التحيات'], ['Ahmed Hassan', 'الاسم الكامل']] }
    ],
    aufgabe: {
      key: 'b1-s3-1', minuten: 15, woerter: 40,
      situation: 'Ihr Vermieter, Herr Schulz, möchte morgen Nachmittag in Ihre Wohnung kommen, um die Heizung zu kontrollieren.\nSie haben zu dieser Zeit aber einen wichtigen Termin.',
      auftrag: 'Schreiben Sie an Herrn Schulz. Entschuldigen Sie sich höflich, nennen Sie den Grund und schlagen Sie einen neuen Termin vor.',
      hinweis: 'Schreiben Sie eine E-Mail (circa 40 Wörter).\nVergessen Sie nicht die Anrede und den Gruß am Schluss.',
      situation_ar: 'يريد مؤجّر شقتك، السيد شولتس، أن يأتي غدًا بعد الظهر لفحص التدفئة، لكن لديك في هذا الوقت موعد مهم. اكتب له: اعتذر بأدب، واذكر السبب، واقترح موعدًا جديدًا.',
      placeholder: 'Sehr geehrter Herr Schulz,\n\nleider …',
      pruefliste: ['Sehr geehrter Herr Schulz,', 'Entschuldigung (leider / Es tut mir leid)', 'Grund mit weil / denn', 'neuer Termin mit Könnten Sie …? / Wäre es möglich …?', 'Vielen Dank für Ihr Verständnis.', 'Mit freundlichen Grüßen + Vor- und Nachname', 'immer Sie / Ihnen / Ihr (groß)']
    },
    muster: {
      text: 'Sehr geehrter Herr Schulz,\n\nleider kann ich morgen Nachmittag nicht zu Hause sein, weil ich im Deutschkurs eine wichtige Prüfung schreibe. Das tut mir sehr leid. Könnten Sie vielleicht am Donnerstag nach 16 Uhr kommen?\n\nVielen Dank für Ihr Verständnis.\n\nMit freundlichen Grüßen\nAhmed Hassan',
      teile: [
        ['Anrede', 'Sehr geehrter Herr Schulz,', 'تحية رسمية مع اسم العائلة، وبعدها سطر يبدأ بحرف صغير.'],
        ['Entschuldigung + Grund', 'leider kann ich … nicht …, weil … Das tut mir sehr leid.', 'اعتذار واضح وسبب واحد مقنع.'],
        ['neuer Termin', 'Könnten Sie vielleicht am Donnerstag nach 16 Uhr kommen?', 'اقتراح مهذّب بصيغة Konjunktiv II مع vielleicht.'],
        ['Schluss', 'Vielen Dank für Ihr Verständnis. Mit freundlichen Grüßen', 'خاتمة رسمية ثم الاسم الكامل.']
      ]
    }
  }
);
