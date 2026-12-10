/* telc Deutsch B1 – Schriftlicher Ausdruck und Mündliche Prüfung (Modell 1). Eigene Aufgaben im Prüfungsformat. */
(window.HA_PRUEFUNG.teile).push(
  // ================================================================== SCHRIFTLICHER AUSDRUCK
  {
    id: 's1', modul: 'Schreiben', label: 'Schriftlicher Ausdruck', nr: 1, ic: '✍️', farbe: 's', arbeitszeit: 'Arbeitszeit: 30 Minuten',
    name: 'Brief / E-Mail mit vier Leitpunkten', name_ar: 'رسالة أو بريد إلكتروني بأربع نقاط',
    dauer: '30 Minuten', umfang: 'empfohlen: 120–150 Wörter', punkte: '45 Punkte (von 225 im schriftlichen Teil)',
    was: 'تقرأ رسالة أو بريدًا إلكترونيًّا وصلك (من صديق أو من مؤسسة)، ثم تكتب ردًّا. في المهمة أربع نقاط (Leitpunkte)، ويجب أن تكتب عن النقاط الأربع كلها. أنت تختار ترتيب النقاط بنفسك. لا تنسَ المكان والتاريخ والتحية والمقدمة والختام والتحية الأخيرة. لا يوجد عدد كلمات رسمي، لكن 120 إلى 150 كلمة تكفي عادة لكتابة جيدة عن النقاط الأربع.',
    bewertung: [
      ['Leitpunkte', 'المعيار I: تنفيذ النقاط', 'هل كتبت عن النقاط الأربع كلها، بجملتين أو ثلاث لكل نقطة؟ نقطة ناقصة تخفض الدرجة كثيرًا.', 15],
      ['Kommunikative Gestaltung', 'المعيار II: الصياغة التواصلية', 'شكل الرسالة: مكان وتاريخ، تحية، مقدمة، ترتيب منطقي، أدوات ربط، ختام وتحية، والنبرة المناسبة (du مع صديق، Sie مع مؤسسة).', 15],
      ['Wortschatz', 'المعيار III: الصحة اللغوية (المفردات)', 'مفردات صحيحة ومتنوعة ومناسبة لمستوى B1، دون نسخ جمل كاملة من المهمة.', 7.5],
      ['Strukturen', 'المعيار III: الصحة اللغوية (القواعد)', 'ترتيب الفعل، الجمل الفرعية، الحالات، الأزمنة، الإملاء والحروف الكبيرة.', 7.5]
    ],
    summe_ar: 'نقطة من 45 في الكتابة (والجزء الكتابي كله 225 نقطة)',
    bewertung_hinweis: 'في telc ثلاثة معايير، لكل معيار درجة A أو B أو C أو D، ثم تُضرب في 3: المجموع 45 نقطة. هنا نقسم المعيار الثالث (الصحة اللغوية) إلى مفردات وقواعد لكي ترى أين أخطاؤك. A = الدرجة كاملة، B = 75 %، C = 50 %، D = 25 % تقريبًا.',
    schritte: [
      ['اقرأ الرسالة التي وصلتك', 'مَن كتب؟ صديق ← du / dir / dich. مؤسسة ← Sie / Ihnen. ماذا يريد منك؟'],
      ['رتّب النقاط الأربع', 'اختر ترتيبًا منطقيًّا، ليس بالضرورة ترتيب الورقة. اكتب لكل نقطة كلمتين أو ثلاثًا.'],
      ['اكتب الإطار', 'Hannover, 10.12.2026 ← Lieber Markus, ← جملة شكر أو رد على رسالته ← النقاط ← Ich freue mich auf … ← Viele Grüße ← الاسم.'],
      ['اكتب جملتين أو ثلاثًا لكل نقطة', 'استخدم أدوات ربط مختلفة: weil, dass, wenn, deshalb, außerdem, aber, zum Beispiel.'],
      ['راجع (5 دقائق)', 'هل كتبت النقاط الأربع؟ الفعل في المكان الصحيح؟ الحروف الكبيرة؟ du أو Sie بشكل ثابت؟']
    ],
    zeitplan: [['5 Min.', 'القراءة والخطة'], ['20 Min.', 'الكتابة'], ['5 Min.', 'المراجعة']],
    fallen: [
      'نسيان نقطة من النقاط الأربع: هذا يخفض المعيار I مباشرة.',
      'نسيان المكان والتاريخ أو التحية أو الختام: يخفض المعيار II.',
      'الخلط بين du و Sie في الرسالة نفسها.',
      'نسخ جمل من الرسالة الأصلية أو من المهمة.',
      'نص محفوظ لا يناسب الموضوع.',
      'بعد Lieber Markus, يبدأ السطر التالي بحرف صغير: vielen Dank für …'
    ],
    redemittel: [
      { t: 'Anfang · البداية', r: [['Hannover, 10.12.2026', 'المكان والتاريخ'], ['Lieber Markus, / Liebe Sara,', 'عزيزي ماركوس / عزيزتي سارة'], ['vielen Dank für deine E-Mail!', 'شكرًا جزيلًا على رسالتك!'], ['Ich habe mich sehr über deine Nachricht gefreut.', 'فرحت كثيرًا برسالتك.']] },
        { t: 'Informieren und Tipps geben · المعلومات والنصائح', r: [['Ich wohne in …, und ich finde den Stadtteil …', 'أسكن في … وأجد الحي …'], ['Am besten suchst du …', 'من الأفضل أن تبحث …'], ['Ich empfehle dir, … zu …', 'أنصحك بأن …'], ['Du solltest unbedingt …', 'يجب عليك حتمًا أن …']] },
        { t: 'Hilfe anbieten und vorschlagen · عرض المساعدة والاقتراح', r: [['Wenn du willst, helfe ich dir gern bei …', 'إذا أردت، أساعدك بسرور في …'], ['Ich kann gern …', 'يمكنني بسرور أن …'], ['Wir könnten zum Beispiel …', 'يمكننا مثلًا أن …'], ['Was hältst du davon, wenn …?', 'ما رأيك لو …؟']] },
        { t: 'Schluss · الختام', r: [['Ich freue mich schon auf dich!', 'أنتظرك بشوق!'], ['Schreib mir bald zurück!', 'اكتب لي قريبًا!'], ['Viele Grüße / Liebe Grüße', 'مع أطيب التحيات']] }
    ],
    aufgabe: {
      key: 'telc-s1-1', minuten: 30, woerter: 120,
      situation: 'Sie haben von Ihrem Freund Markus folgende E-Mail bekommen:',
      forum: { seite: 'Posteingang · E-Mail', titel: 'Betreff: Neuer Job in deiner Stadt!', name: 'Markus', datum: 'Montag, 18:42',
        text: 'Hallo, stell dir vor: Ich habe einen neuen Job – und zwar in deiner Stadt! Ab dem 1. Juni arbeite ich bei einer Firma im Zentrum. Jetzt suche ich eine Wohnung, aber ich kenne die Stadt ja gar nicht. Wie ist eigentlich dein Stadtteil? Kann man dort gut wohnen? Ich freue mich so, dass wir uns dann endlich öfter sehen können! Liebe Grüße, Markus' },
      auftrag: 'Antworten Sie Markus. Schreiben Sie etwas zu folgenden Punkten:',
      punkte: ['Ihr Stadtteil: Wie wohnt man dort?', 'Tipps für die Wohnungssuche', 'Hilfe beim Umzug', 'Pläne für die erste Zeit'],
      hinweis: 'Überlegen Sie sich eine passende Reihenfolge der Punkte, eine passende Einleitung und einen passenden Schluss.\nVergessen Sie nicht Ort und Datum, die Anrede und den Gruß.',
      situation_ar: 'وصلتك رسالة من صديقك ماركوس: وجد عملًا جديدًا في مدينتك ويبحث عن شقة. اكتب له ردًّا عن: الحي الذي تسكن فيه وكيف الحياة فيه، ونصائح للبحث عن شقة، ومساعدتك في الانتقال، وخططكما في الأيام الأولى. لا تنسَ المكان والتاريخ والتحية والختام.',
      placeholder: 'Hannover, 10.12.2026\n\nLieber Markus,\n\nvielen Dank für …',
      pruefliste: ['Ort und Datum', 'Anrede: Lieber Markus,', 'Einleitung (Dank / Glückwunsch)', 'Punkt: Stadtteil', 'Punkt: Tipps Wohnungssuche', 'Punkt: Hilfe beim Umzug', 'Punkt: Pläne für die erste Zeit', 'Schluss + Gruß + Name', 'immer du / dir / dich']
    },
    muster: {
      text: 'Hannover, 10.12.2026\n\nLieber Markus,\n\nvielen Dank für deine E-Mail! Ich gratuliere dir herzlich zu deinem neuen Job. Ich freue mich riesig, dass du bald in Hannover wohnst.\n\nIch wohne in der List, und ich finde den Stadtteil wirklich schön. Es gibt viele kleine Geschäfte, Cafés und einen großen Park. Außerdem ist man mit der U-Bahn in zehn Minuten im Zentrum.\n\nBei der Wohnungssuche musst du schnell sein, weil die Wohnungen hier sehr beliebt sind. Am besten suchst du im Internet und schaust auch in die Zeitung. Ich kann gern meine Vermieterin fragen, ob in unserem Haus bald etwas frei wird.\n\nWenn du umziehst, helfe ich dir natürlich. Mein Bruder hat ein großes Auto, deshalb können wir deine Möbel zusammen transportieren.\n\nIn der ersten Woche zeige ich dir dann die Stadt. Wir könnten zum Beispiel am Maschsee spazieren gehen und danach zusammen ägyptisch essen.\n\nIch freue mich schon auf dich!\nViele Grüße\nAhmed',
      teile: [
        ['Ort, Datum, Anrede', 'Hannover, 10.12.2026 · Lieber Markus,', 'الشكل الكامل للرسالة يرفع درجة المعيار II.'],
        ['Einleitung', 'vielen Dank … Ich gratuliere dir herzlich …', 'رد على رسالته قبل النقاط: هذا طبيعي ومهذب.'],
        ['Punkt 1: Stadtteil', 'Es gibt viele … Außerdem ist man …', 'وصف مع außerdem، والفعل بعده مباشرة.'],
        ['Punkt 2: Wohnungssuche', '…, weil die Wohnungen … beliebt sind.', 'نصيحة مع سبب (weil + الفعل في الآخر) و ob.'],
        ['Punkt 3: Umzug', 'Wenn du umziehst, helfe ich dir …', 'جملة شرط تبدأ بها الجملة، ثم الفعل helfe مباشرة.'],
        ['Punkt 4: erste Zeit', 'Wir könnten zum Beispiel …', 'اقتراح مهذب بـ Konjunktiv II.'],
        ['Schluss', 'Ich freue mich schon auf dich! · Viele Grüße', 'ختام وتحية واسم: لا تنسَ أي واحد منها.']
      ]
    }
  },

  // ================================================================== MÜNDLICH TEIL 1
  {
    id: 'sp1', modul: 'Sprechen', typ: 'fragen', nr: 1, ic: '🗣️', farbe: 'sp',
    name: 'Kontaktaufnahme', name_ar: 'التعارف',
    dauer: 'circa 3 Minuten', umfang: 'Gespräch zu zweit', punkte: '15 von 75 Punkten',
    was: 'الجزء الأول تعارف قصير بينك وبين شريكك في الامتحان (عادة لا تعرفان بعضكما). تقدّم نفسك، وتسأل شريكك أسئلة، وتجيب عن أسئلته. المواضيع: الاسم، البلد، السكن، العائلة، العمل أو الدراسة، اللغات، الهوايات. الممتحن قد يسأل سؤالًا إضافيًّا. هذا الجزء لا يُحضَّر على ورقة، لكن يمكنك أن تتدرّب عليه جيدًا مسبقًا.',
    bewertung: [
      ['Ausdrucksfähigkeit', 'القدرة على التعبير', 'هل تتكلم بجمل كاملة ومفهومة ومتنوعة؟', 5],
      ['Aufgabenbewältigung', 'تنفيذ المهمة', 'هل تقدّم نفسك، وتسأل، وتجيب، وتتفاعل مع شريكك؟', 5],
      ['Formale Richtigkeit', 'الصحة اللغوية', 'هل القواعد صحيحة بالقدر الذي لا يمنع الفهم؟', 5]
    ],
    bewertung_hinweis: 'النطق (Aussprache und Intonation) يُقيَّم مرة واحدة للأجزاء الثلاثة معًا: 15 نقطة.',
    schritte: [
      ['ابدأ بتحية وتقديم قصير', 'Hallo, ich heiße … Ich komme aus Ägypten, aus Alexandria.'],
      ['اسأل شريكك ولا تتكلم وحدك', 'Und du? Woher kommst du? · Was machst du beruflich? · Wie lange lebst du schon hier?'],
      ['أجب بجملتين لا بكلمة', 'Ich wohne in Linden, weil es dort ruhig ist und die Mieten nicht so hoch sind.'],
      ['أظهر اهتمامك', 'Ach, wirklich? Das ist ja interessant! · Und gefällt es dir dort?'],
      ['استعد لسؤال الممتحن', 'غالبًا سؤال عن الخطط أو عن الوطن: Was möchten Sie in Zukunft machen?']
    ],
    zeitplan: [['1 Min.', 'تقديم نفسك'], ['2 Min.', 'أسئلة وأجوبة']],
    fallen: [
      'الإجابة بكلمة واحدة: «Ja.» «Ägypten.» «Ingenieur.»',
      'الكلام الطويل المحفوظ دون أن تسأل شريكك أي سؤال.',
      'الخلط بين du و Sie: مع الشريك du، ومع الممتحن Sie.',
      'السكوت إذا لم تفهم: قل «Entschuldigung, kannst du das bitte wiederholen?».'
    ],
    redemittel: [
      { t: 'Sich vorstellen · التعريف بالنفس', r: [['Ich heiße … und komme aus Ägypten.', 'اسمي … وأنا من مصر.'], ['Ich lebe seit zwei Jahren in Deutschland.', 'أعيش في ألمانيا منذ سنتين.'], ['Ich bin verheiratet und habe zwei Kinder.', 'أنا متزوج ولديّ طفلان.'], ['Von Beruf bin ich …', 'مهنتي …']] },
      { t: 'Fragen stellen · طرح الأسئلة', r: [['Und du? Woher kommst du?', 'وأنت؟ من أين أنت؟'], ['Was machst du beruflich?', 'ما عملك؟'], ['Welche Sprachen sprichst du?', 'أي لغات تتكلم؟'], ['Was machst du gern in deiner Freizeit?', 'ماذا تحب أن تفعل في وقت فراغك؟']] },
      { t: 'Reagieren · التفاعل', r: [['Das ist ja interessant!', 'هذا مثير للاهتمام!'], ['Ach, das wusste ich nicht.', 'آه، لم أكن أعرف ذلك.'], ['Bei mir ist das ähnlich.', 'الأمر عندي مشابه.'], ['Kannst du das bitte wiederholen?', 'هل يمكنك أن تكرر ذلك من فضلك؟']] }
    ],
    aufgabe: {
      situation: 'Teil 1: Kontaktaufnahme',
      anweisung: 'Sprechen Sie mit Ihrer Partnerin / Ihrem Partner. Stellen Sie sich vor und erzählen Sie etwas über sich. Stellen Sie auch Fragen an Ihre Partnerin / Ihren Partner.',
      kasten: 'Mögliche Themen:',
      punkte: ['Name', 'Herkunft', 'Wohnort', 'Familie', 'Beruf / Ausbildung', 'Sprachen', 'Freizeit / Hobbys'],
      situation_ar: 'تكلّم مع شريكك: قدّم نفسك وتحدّث عن نفسك، واسأله أيضًا أسئلة عن نفسه. المواضيع الممكنة: الاسم، الأصل، السكن، العائلة، المهنة أو الدراسة، اللغات، الهوايات.',
      vorstellung: 'Hallo, ich heiße Ahmed Fathy. Ich komme aus Ägypten, genauer gesagt aus Alexandria am Mittelmeer. Seit zwei Jahren lebe ich mit meiner Frau und unseren zwei Kindern in Hannover. In Ägypten habe ich als Elektriker gearbeitet, und im Moment mache ich hier eine Anpassungsqualifizierung, damit mein Abschluss anerkannt wird. Ich spreche Arabisch, Englisch und natürlich Deutsch. In meiner Freizeit spiele ich gern Fußball, und am Wochenende fahren wir oft mit den Kindern an einen See. Und du? Erzähl doch mal etwas über dich!',
      fragen_ar: 'شريكك (صوت رجل) يسألك. أجب بجملتين أو ثلاث، وفي الامتحان الحقيقي لا تنسَ أن تسأله أنت أيضًا: «Und du?».',
      fragen: [
        { wer: 'Partner (Jonas)', s: 'm', t: 'Und wie gefällt dir Hannover? Ist das ganz anders als Alexandria?', a: 'Hannover gefällt mir gut, weil die Stadt grün und ruhig ist. Aber natürlich ist sie ganz anders als Alexandria: Bei uns gibt es das Meer, und die Stadt ist viel lauter und voller. Und du? Wohnst du schon lange hier?' },
        { wer: 'Partner (Jonas)', s: 'm', t: 'Warum hast du Deutsch gelernt? Für die Arbeit?', a: 'Ja, vor allem für die Arbeit. Ich möchte wieder als Elektriker arbeiten, und dafür brauche ich mindestens B1. Außerdem will ich mich mit den Lehrern meiner Kinder gut unterhalten können.' },
        { wer: 'Partner (Jonas)', s: 'm', t: 'Was machst du denn gern am Wochenende, wenn das Wetter schlecht ist?', a: 'Wenn es regnet, bleiben wir meistens zu Hause. Dann kochen wir zusammen oder schauen einen Film. Manchmal besuchen wir auch Freunde aus Ägypten, die hier in der Nähe wohnen.' },
        { wer: 'Prüferin', s: 'w', t: 'Herr Fathy, was möchten Sie in fünf Jahren beruflich machen?', a: 'In fünf Jahren möchte ich gern wieder als Elektriker arbeiten, am liebsten in einer kleinen Firma. Vielleicht mache ich später sogar meinen Meister, aber zuerst muss mein Deutsch noch besser werden.' }
      ],
      aufnahme_ar: 'سجّل تقديمك وإجاباتك، ثم استمع: هل تكلّمت بجمل كاملة؟ هل سألت شريكك؟'
    }
  },

  // ================================================================== MÜNDLICH TEIL 2
  {
    id: 'sp2', modul: 'Sprechen', typ: 'thema', nr: 2, ic: '🗣️', farbe: 'sp',
    name: 'Gespräch über ein Thema', name_ar: 'نقاش حول موضوع',
    dauer: 'circa 6 Minuten', umfang: 'Gespräch zu zweit', punkte: '30 von 75 Punkten',
    was: 'تقرأ أنت وشريكك نصّين قصيرين مختلفين (من جريدة أو منتدى) عن الموضوع نفسه. أولًا تخبر شريكك بإيجاز بما في نصّك، ثم تتحدث عن تجاربك ورأيك. بعد ذلك يحكي شريكك عن نصّه، وتتناقشان معًا وتسألان بعضكما. هذا أهم جزء في الامتحان الشفهي: 30 نقطة.',
    bewertung: [
      ['Ausdrucksfähigkeit', 'القدرة على التعبير', 'هل تلخّص النص بكلماتك أنت؟ هل تعبّر عن رأيك وتجاربك بوضوح وبمفردات متنوعة؟', 10],
      ['Aufgabenbewältigung', 'تنفيذ المهمة', 'تلخيص النص، تجربتك، رأيك مع سبب، أسئلة لشريكك وردود على كلامه.', 10],
      ['Formale Richtigkeit', 'الصحة اللغوية', 'جمل فرعية، أزمنة، حالات صحيحة بالقدر الكافي.', 10]
    ],
    bewertung_hinweis: 'لا تقرأ النص بصوت عالٍ! الممتحن يريد أن تقول المحتوى بكلماتك أنت.',
    schritte: [
      ['في التحضير: اقرأ النص واكتب 3–4 كلمات مفتاحية', 'ما الموضوع؟ ما الرأي في النص؟ ما المثال أو الرقم المهم؟'],
      ['قدّم النص بجملتين أو ثلاث', 'In meinem Text geht es um … · Der Autor meint, dass … · Ein Beispiel ist …'],
      ['أضف تجربتك ورأيك', 'Bei uns in Ägypten … · Ich persönlich finde, dass …, weil …'],
      ['استمع إلى شريكك واسأله', 'Und was steht in deinem Text? · Was denkst du darüber? · Hast du selbst Kinder?'],
      ['ناقش: وافق أو اعترض بأدب', 'Da hast du recht, aber … · Ich sehe das ein bisschen anders, weil …']
    ],
    zeitplan: [['1 Min.', 'نصّك'], ['1 Min.', 'تجربتك ورأيك'], ['1 Min.', 'نص الشريك'], ['3 Min.', 'النقاش']],
    fallen: [
      'قراءة النص حرفيًّا بدل تلخيصه.',
      'عرض الرأي دون سبب أو مثال.',
      'الكلام وحدك وعدم الرد على شريكك.',
      'قول «Ich weiß nicht.» فقط: قل بدلًا من ذلك «Darüber habe ich noch nicht nachgedacht, aber ich glaube …».'
    ],
    redemittel: [
      { t: 'Über den Text berichten · تلخيص النص', r: [['In meinem Text geht es um …', 'نصّي يتحدث عن …'], ['Der Artikel sagt, dass …', 'المقال يقول إن …'], ['Laut einer Umfrage …', 'وفقًا لاستطلاع …'], ['Eine Mutter erzählt, dass …', 'أمّ تحكي أن …']] },
      { t: 'Erfahrungen und Meinung · التجربة والرأي', r: [['Ich habe die Erfahrung gemacht, dass …', 'جرّبت أن …'], ['Bei uns in Ägypten ist es so, dass …', 'عندنا في مصر الأمر كذلك …'], ['Meiner Meinung nach …', 'في رأيي …'], ['Ich bin dafür / dagegen, weil …', 'أنا مع / ضد … لأن …']] },
      { t: 'Diskutieren · النقاش', r: [['Da hast du recht.', 'معك حق.'], ['Ich sehe das ein bisschen anders.', 'أرى الأمر بشكل مختلف قليلًا.'], ['Was denkst du darüber?', 'ما رأيك في ذلك؟'], ['Das stimmt, aber auf der anderen Seite …', 'هذا صحيح، لكن من ناحية أخرى …']] }
    ],
    aufgabe: {
      situation: 'Teil 2: Gespräch über ein Thema – Teilnehmende/r A',
      anweisung: 'Sie haben einen kurzen Text gelesen. Ihre Partnerin / Ihr Partner hat einen anderen Text zum selben Thema gelesen. Berichten Sie kurz, was in Ihrem Text steht. Erzählen Sie dann von Ihren Erfahrungen und sagen Sie Ihre Meinung. Sprechen Sie danach gemeinsam über das Thema.',
      text: { quelle: 'Aus einer Elternzeitschrift', titel: 'Ein Handy für das Kind – schon in der Grundschule?',
        text: 'Laut einer aktuellen Studie besitzt in Deutschland die große Mehrheit der Zwölfjährigen ein eigenes Smartphone. Viele Eltern kaufen es aber schon viel früher. „Mein Sohn ist neun und fährt allein mit dem Bus zur Schule“, erzählt Katrin M. aus Köln. „Mit dem Handy kann er mich anrufen, wenn der Bus nicht kommt. Das beruhigt mich.“ Damit das Kind nicht den ganzen Tag spielt, hat sie eine App installiert: Nach einer Stunde ist Schluss.' },
      situation_ar: 'قرأت نصًّا قصيرًا، وقرأ شريكك نصًّا آخر عن الموضوع نفسه: الهاتف الذكي للأطفال. لخّص نصّك، ثم احكِ عن تجربتك وقل رأيك، ثم ناقش الموضوع مع شريكك.',
      notiz_vorlage: 'Thema: …\nText: …\nBeispiel: …\nMeine Erfahrung: …\nMeine Meinung: …, weil …',
      muster_ar: '١) تكلّم أنت: لخّص نصّك، ثم تجربتك ورأيك',
      muster_titel: 'Muster: Bericht + Meinung',
      muster: 'In meinem Text geht es um die Frage, ob schon Kinder in der Grundschule ein Handy brauchen. Der Artikel sagt, dass in Deutschland die meisten Zwölfjährigen ein Smartphone haben, aber viele Kinder bekommen es schon früher. Eine Mutter aus Köln erzählt, dass ihr Sohn neun ist und allein mit dem Bus fährt. Mit dem Handy kann er sie anrufen, und eine App kontrolliert die Spielzeit.\nBei uns in Ägypten ist das ähnlich: Viele Kinder haben schon mit zehn Jahren ein Handy. Meine Tochter ist acht und hat noch keins, aber wenn sie mit Freunden unterwegs ist, gebe ich ihr mein altes Handy mit.\nMeiner Meinung nach ist ein einfaches Handy für die Sicherheit sinnvoll. Ein Smartphone mit Internet finde ich für Grundschulkinder aber zu früh, weil sie sonst zu viel Zeit mit Spielen und Videos verbringen.',
      partner_ar: '٢) استمع إلى شريكك: ماذا في نصّه؟',
      partner: { titel: 'Partner B: „Handyverbot an unserer Schule“',
        text: 'In meinem Text geht es um eine Schule in Bremen. Dort dürfen die Schüler seit einem Jahr in den Pausen kein Handy mehr benutzen. Die Handys bleiben den ganzen Vormittag in der Tasche.\nDie Lehrerinnen und Lehrer sagen, dass die Kinder jetzt in den Pausen wieder mehr zusammen spielen und miteinander sprechen. Auch im Unterricht können sie sich besser konzentrieren. Am Anfang waren viele Eltern dagegen, aber inzwischen finden die meisten das Verbot gut.\nIch persönlich finde das Verbot richtig, weil die Kinder auch ohne Handy Spaß haben können.' },
      fragen_titel_ar: '٣) النقاش: أجب عن أسئلة شريكك والممتحنة',
      fragen_ar: 'أجب بجملتين أو ثلاث: رأيك + سبب أو مثال. وفي الامتحان اسأل شريكك أيضًا: «Und was denkst du?».',
      fragen: [
        { wer: 'Partner B', s: 'm', t: 'Findest du ein Handyverbot in der Schule gut?', a: 'Ja, in den Pausen finde ich das gut, weil die Kinder dann wieder miteinander spielen. Aber nach der Schule sollten sie das Handy haben dürfen, damit sie ihre Eltern anrufen können. Was denkst du: Wann ist das richtige Alter für ein Smartphone?' },
        { wer: 'Partner B', s: 'm', t: 'Wie viel Zeit am Handy ist für Kinder deiner Meinung nach in Ordnung?', a: 'Ich finde, eine Stunde am Tag ist genug. Bei uns gibt es eine klare Regel: Erst die Hausaufgaben, dann das Handy. Und beim Essen liegt kein Handy auf dem Tisch, auch nicht bei uns Eltern.' },
        { wer: 'Prüferin', s: 'w', t: 'Haben Sie als Kind ein Handy gehabt?', a: 'Nein, als ich ein Kind war, gab es in Ägypten noch keine Smartphones. Wir haben nach der Schule auf der Straße Fußball gespielt. Mein erstes Handy habe ich erst mit sechzehn bekommen.' },
        { wer: 'Prüferin', s: 'w', t: 'Gibt es auch Vorteile, wenn Kinder früh ein Smartphone haben?', a: 'Ja, natürlich. Kinder können mit Apps lernen, zum Beispiel Sprachen oder Mathe. Außerdem lernen sie früh, mit der Technik umzugehen. Wichtig ist nur, dass die Eltern aufpassen und mit den Kindern über die Gefahren sprechen.' }
      ],
      aufnahme_ar: 'سجّل تلخيصك ورأيك (نحو دقيقتين)، ثم استمع: هل لخّصت بكلماتك؟ هل ذكرت تجربتك وسببًا لرأيك؟'
    }
  },

  // ================================================================== MÜNDLICH TEIL 3
  {
    id: 'sp3', modul: 'Sprechen', nr: 3, ic: '🗣️', farbe: 'sp',
    name: 'Gemeinsam etwas planen', name_ar: 'التخطيط لشيء معًا',
    dauer: 'circa 6 Minuten', umfang: 'Gespräch zu zweit', punkte: '15 von 75 Punkten',
    was: 'تخطّط مع شريكك لشيء ما (حفلة، رحلة، زيارة …). على الورقة نقاط تساعدكما. تقدّم اقتراحات، وتردّ على اقتراحات شريكك (موافقة أو رفض مع اقتراح بديل)، وتتفقان في النهاية على خطة. في telc تحضّر هذا الجزء مع شريكك في وقت التحضير، لكن لا تكتبا حوارًا كاملًا.',
    bewertung: [
      ['Ausdrucksfähigkeit', 'القدرة على التعبير', 'عبارات متنوعة للاقتراح والموافقة والرفض.', 5],
      ['Aufgabenbewältigung', 'تنفيذ المهمة', 'تقترح، وتردّ، وتسأل شريكك، وتصلان إلى اتفاق.', 5],
      ['Formale Richtigkeit', 'الصحة اللغوية', 'Konjunktiv II (könnten, würde)، جمل فرعية، ترتيب الفعل.', 5]
    ],
    schritte: [
      ['ابدأ بالموقف', 'Wir sollen also … planen. Was meinst du, wann …?'],
      ['اقترح نقطة بعد نقطة', 'Ich schlage vor, dass … · Wir könnten …'],
      ['ردّ على كل اقتراح', 'Gute Idee! · Das finde ich nicht so gut, weil … Wie wäre es mit …?'],
      ['وزّع المهام', 'Ich kümmere mich um … · Kannst du … übernehmen?'],
      ['لخّص في النهاية', 'Also: Wir feiern am …, ich bringe …, und du …']
    ],
    zeitplan: [['30 Sek.', 'البداية'], ['4 Min.', 'النقاط'], ['1 Min.', 'التلخيص']],
    fallen: [
      'الموافقة على كل شيء دون نقاش: الممتحن يريد أن يسمع رفضًا مع سبب واقتراحًا بديلًا مرة واحدة على الأقل.',
      'قراءة النقاط كأسئلة فقط دون اقتراحات.',
      'نسيان التلخيص في النهاية.',
      'الكلام وحدك وعدم سؤال شريكك عن رأيه.'
    ],
    redemittel: [
      { t: 'Vorschläge machen · الاقتراح', r: [['Ich schlage vor, dass wir …', 'أقترح أن …'], ['Wir könnten …', 'يمكننا أن …'], ['Wie wäre es mit …?', 'ما رأيك في …؟'], ['Was hältst du davon, wenn …?', 'ما رأيك لو …؟']] },
      { t: 'Zustimmen · الموافقة', r: [['Gute Idee, das machen wir!', 'فكرة جيدة، سنفعل ذلك!'], ['Einverstanden.', 'موافق.'], ['Da hast du recht.', 'معك حق.']] },
      { t: 'Ablehnen + Alternative · الرفض والبديل', r: [['Das finde ich nicht so gut, weil …', 'لا أجد هذا جيدًا لأن …'], ['Ich bin nicht sicher, ob …', 'لست متأكدًا إن كان …'], ['Lieber …', 'من الأفضل …']] },
      { t: 'Aufgaben verteilen + Zusammenfassen · توزيع المهام والتلخيص', r: [['Ich kümmere mich um …', 'سأهتم بـ …'], ['Kannst du … übernehmen?', 'هل يمكنك أن تتولّى …؟'], ['Also, wir machen Folgendes: …', 'إذن، سنفعل ما يلي: …']] }
    ],
    aufgabe: {
      situation: 'Ihre Deutschlehrerin, Frau Krüger, geht nach dem Kurs in Rente. Ihr Kurs möchte sich bei ihr mit einer kleinen Abschiedsfeier bedanken. Sie und Ihre Partnerin / Ihr Partner sollen die Feier organisieren.',
      anweisung: 'Überlegen Sie, was Sie machen möchten und wer welche Aufgaben übernimmt. Machen Sie Vorschläge und reagieren Sie auf die Vorschläge Ihrer Partnerin / Ihres Partners.',
      kasten: 'Abschiedsfeier für Frau Krüger',
      punkte: ['Wann und wo?', 'Essen und Getränke?', 'Geschenk?', 'Programm (Rede, Musik …)?', 'Wer macht was?', '…'],
      situation_ar: 'معلمة الألمانية، السيدة كروغر، ستتقاعد بعد الدورة، ويريد الفصل أن يشكرها بحفلة وداع صغيرة. أنت وشريكك تنظّمان الحفلة: متى وأين؟ الأكل والمشروبات؟ الهدية؟ البرنامج؟ مَن يفعل ماذا؟',
      vorbereitung_ar: 'في امتحان telc تحضّر هذا الجزء مع شريكك ضمن العشرين دقيقة. اكتبا كلمات مفتاحية فقط.',
      dialog: [
        { s: 'A', f: 'Einstieg', t: 'Wir sollen also die Abschiedsfeier für Frau Krüger planen. Wann wollen wir feiern? Ich schlage den letzten Kurstag vor, also Freitag in zwei Wochen.' },
        { s: 'B', f: 'Zustimmung + Frage', t: 'Gute Idee, dann sind alle da. Aber wo feiern wir? Im Kursraum ist es ein bisschen eng, oder?' },
        { s: 'A', f: 'Vorschlag', t: 'Wir könnten den Gemeinschaftsraum im Erdgeschoss nehmen. Der ist groß, und es gibt eine kleine Küche.' },
        { s: 'B', f: 'Zustimmung + Aufgabe', t: 'Ja, der ist perfekt. Ich frage morgen im Sekretariat, ob er an diesem Tag frei ist.' },
        { s: 'A', f: 'Vorschlag', t: 'Super. Und was machen wir mit dem Essen? Wie wäre es, wenn jeder etwas aus seinem Land mitbringt?' },
        { s: 'B', f: 'Zustimmung + Ergänzung', t: 'Das finde ich toll! Dann gibt es ein internationales Buffet. Ich mache Börek, und du bringst vielleicht etwas Ägyptisches mit?' },
        { s: 'A', f: 'Zustimmung', t: 'Klar, meine Frau macht Basbousa, das ist ein süßer Kuchen. Getränke können wir zusammen im Supermarkt kaufen.' },
        { s: 'B', f: 'Vorschlag', t: 'Und als Geschenk? Ich dachte an einen großen Blumenstrauß.' },
        { s: 'A', f: 'Ablehnung + Alternative', t: 'Hm, Blumen sind schön, aber nach ein paar Tagen sind sie weg. Was hältst du davon, wenn wir ein Fotobuch machen? Jeder schreibt eine Seite mit einem Foto und ein paar Worten.' },
        { s: 'B', f: 'Zustimmung', t: 'Das ist eine viel bessere Idee! So erinnert sie sich lange an uns. Ich sammle die Fotos von allen ein.' },
        { s: 'A', f: 'Frage', t: 'Gut. Und sollten wir auch eine kleine Rede halten?' },
        { s: 'B', f: 'Vorschlag', t: 'Ja, aber nur kurz. Kannst du das übernehmen? Du sprichst doch so gern vor der Gruppe.' },
        { s: 'A', f: 'Zustimmung', t: 'Okay, das mache ich. Dann kümmere ich mich um die Rede und um die Getränke.' },
        { s: 'B', f: 'Zusammenfassung', t: 'Also: Wir feiern am letzten Kurstag im Gemeinschaftsraum, jeder bringt etwas zu essen mit, ich frage nach dem Raum und mache das Fotobuch, und du hältst die Rede und kaufst die Getränke.' },
        { s: 'A', f: 'Abschluss', t: 'Genau. Frau Krüger wird sich bestimmt freuen!' }
      ]
    }
  }
);
