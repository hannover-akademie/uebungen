/* DTZ – Schreiben (Aufgabe A oder B) und Sprechen Teil 1–3 (Modell 1). Eigene Aufgaben im Prüfungsformat. */
(window.HA_PRUEFUNG.teile).push(
  // ================================================================== SCHREIBEN
  {
    id: 's1', modul: 'Schreiben', label: 'Aufgabe A / B', nr: 1, ic: '✍️', farbe: 's',
    name: 'Kurzer Brief mit vier Punkten', name_ar: 'رسالة قصيرة بأربع نقاط',
    dauer: '30 Minuten', umfang: 'circa 80–100 Wörter', punkte: '20 Punkte (B1 ab 15)',
    was: 'على ورقة الامتحان مهمتان: A و B. تختار واحدة فقط. في كل مهمة موقف قصير (مثلًا: ابنتك مريضة، أو وصلك شيء مكسور) وأربع نقاط مكتوبة بكلمات قليلة. تكتب رسالة أو بريدًا إلكترونيًّا عن النقاط الأربع كلها، مع تحية في البداية وختام في النهاية. لا يوجد عدد كلمات رسمي، لكن 80 إلى 100 كلمة تكفي عادة.',
    bewertung: [
      ['Aufgabenerfüllung', 'تنفيذ المهمة', 'هل كتبت عن النقاط الأربع كلها بالقدر الكافي؟ كل نقطة ناقصة تخفض الدرجة.', 5],
      ['Kommunikative Gestaltung', 'الصياغة التواصلية', 'تحية مناسبة، ترتيب منطقي، أدوات ربط، ختام، والأسلوب المناسب (رسمي مع Sie، أو ودّي مع du).', 5],
      ['Wortschatz', 'المفردات', 'كلمات صحيحة ومناسبة للموقف، دون تكرار كثير.', 5],
      ['Korrektheit', 'الصحة اللغوية', 'ترتيب الفعل، النهايات، الأزمنة، الإملاء والحروف الكبيرة.', 5]
    ],
    summe_ar: 'نقطة من 20 في الكتابة (B1 من 15، و A2 من 7)',
    bewertung_hinweis: 'في DTZ أربعة معايير، لكل معيار 5 نقاط، والمجموع 20. تحصل على B1 من 15 نقطة (75 %)، وعلى A2 من 7 نقاط (35 %). هنا يصحّح المصحّح الآلي بالدرجات A–E: A = 5، B = 3,75، C = 2,5، D = 1,25، E = 0.',
    schritte: [
      ['اقرأ المهمتين واختر واحدة بسرعة', 'اختر المهمة التي تعرف كلماتها أكثر. لا تغيّر رأيك بعد ذلك.'],
      ['لمن تكتب؟', 'المعلمة، الشركة، المؤسسة ← Sie و «Sehr geehrte …». صديق ← du و «Liebe … / Lieber …».'],
      ['اكتب لكل نقطة جملتين', 'النقطة «Grund für Ihr Schreiben» ← لماذا تكتب؟ «Hausaufgaben» ← سؤال أو طلب عن الواجبات.'],
      ['اربط الجمل', 'weil, deshalb, aber, wenn, dass, außerdem ← رسالة مترابطة تأخذ درجة أعلى.'],
      ['راجع (5 دقائق)', 'هل كتبت النقاط الأربع؟ التحية والختام؟ Sie أو du بشكل ثابت؟ الفعل في المكان الصحيح؟']
    ],
    zeitplan: [['3 Min.', 'الاختيار والخطة'], ['20 Min.', 'الكتابة'], ['7 Min.', 'المراجعة']],
    fallen: [
      'الكتابة عن المهمتين: يُصحَّح نص واحد فقط.',
      'نسيان نقطة من النقاط الأربع.',
      'نسيان التحية أو الختام: هذا يخفض «الصياغة التواصلية».',
      'الخلط بين Sie و du في الرسالة نفسها.',
      'بعد «Sehr geehrte Frau Peters,» يبدأ السطر التالي بحرف صغير: «leider …».'
    ],
    redemittel: [
      { t: 'Anfang · البداية', r: [['Sehr geehrte Frau Peters,', 'السيدة بيترز المحترمة،'], ['Sehr geehrte Damen und Herren,', 'السادة المحترمون،'], ['Liebe Sara, / Lieber Ali,', 'عزيزتي سارة / عزيزي علي'], ['Leider muss ich Ihnen mitteilen, dass …', 'يؤسفني أن أبلغكم أن …'], ['Ich schreibe Ihnen, weil …', 'أكتب إليكم لأن …']] },
      { t: 'Bitten und fragen · الطلب والسؤال', r: [['Könnten Sie mir bitte … schicken?', 'هل يمكنكم من فضلكم أن ترسلوا لي …؟'], ['Ich möchte Sie bitten, … zu …', 'أرجو منكم أن …'], ['Hätten Sie Zeit für ein kurzes Gespräch?', 'هل لديكم وقت لحديث قصير؟'], ['Bitte rufen Sie mich unter … an.', 'من فضلكم اتصلوا بي على …']] },
      { t: 'Schluss · الختام', r: [['Vielen Dank für Ihr Verständnis.', 'شكرًا على تفهّمكم.'], ['Ich freue mich auf Ihre Antwort.', 'أنتظر ردّكم.'], ['Mit freundlichen Grüßen', 'مع أطيب التحيات'], ['Viele Grüße / Liebe Grüße', 'تحياتي (لصديق)']] }
    ],
    aufgabe: {
      minuten: 30, woerter: 80,
      anweisung: 'Wählen Sie Aufgabe A oder Aufgabe B.',
      placeholder: 'Sehr geehrte …,\n\n…',
      pruefliste: ['Anrede (Sehr geehrte … / Liebe …)', 'Punkt 1', 'Punkt 2', 'Punkt 3', 'Punkt 4', 'Gruß + Name', 'immer Sie (oder immer du)', 'Verb an der richtigen Stelle'],
      wahl: [
        {
          buchstabe: 'A', key: 'dtz-s1-1a',
          situation: 'Ihre Tochter Lina geht in die Klasse 4c. Sie ist krank und kann diese Woche nicht in die Schule gehen. Deshalb schreiben Sie an die Klassenlehrerin, Frau Peters.\nSchreiben Sie auch eine Anrede und einen Gruß.',
          auftrag: 'Schreiben Sie etwas über folgende Punkte:',
          punkte: ['Grund für Ihr Schreiben', 'Dauer der Krankheit', 'Hausaufgaben', 'Bitte um ein Gespräch'],
          situation_ar: 'ابنتك لينا في الصف 4c، وهي مريضة ولا تستطيع الذهاب إلى المدرسة هذا الأسبوع. اكتب إلى معلمة الفصل، السيدة بيترز، عن: سبب الرسالة، ومدة المرض، والواجبات المنزلية، وطلب موعد للحديث.',
          placeholder: 'Sehr geehrte Frau Peters,\n\nleider …',
          muster: {
            text: 'Sehr geehrte Frau Peters,\n\nleider muss ich Ihnen mitteilen, dass meine Tochter Lina krank ist. Sie hat seit gestern hohes Fieber und Halsschmerzen. Deshalb kann sie diese Woche nicht in die Schule kommen.\n\nDer Kinderarzt meint, dass sie bis Freitag im Bett bleiben soll. Am Montag kommt sie wahrscheinlich wieder. Die Bescheinigung vom Arzt bringt sie dann mit.\n\nKönnten Sie mir bitte die Hausaufgaben per E-Mail schicken? Dann kann Lina zu Hause ein bisschen lernen, wenn es ihr besser geht.\n\nAußerdem würde ich gern mit Ihnen über Linas Noten in Deutsch sprechen. Hätten Sie nächste Woche Zeit für ein kurzes Gespräch?\n\nMit freundlichen Grüßen\nRania Hassan',
            teile: [
              ['Anrede', 'Sehr geehrte Frau Peters,', 'رسالة إلى معلمة ← أسلوب رسمي (Sie). بعد الفاصلة يبدأ السطر بحرف صغير.'],
              ['Grund', 'Leider muss ich Ihnen mitteilen, dass …', 'عبارة رسمية ثابتة، ثم السبب مع deshalb.'],
              ['Dauer', 'Der Kinderarzt meint, dass … · Am Montag kommt sie …', 'جملة dass، والفعل في آخرها.'],
              ['Hausaufgaben', 'Könnten Sie mir bitte … schicken?', 'طلب مهذب بـ Konjunktiv II.'],
              ['Gespräch', 'Außerdem würde ich gern … · Hätten Sie … Zeit …?', 'نقطة جديدة بـ außerdem، وسؤال مهذب.'],
              ['Schluss', 'Mit freundlichen Grüßen · Rania Hassan', 'الختام الرسمي والاسم.']
            ]
          }
        },
        {
          buchstabe: 'B', key: 'dtz-s1-1b',
          situation: 'Sie haben im Möbelhaus „Wohnwelt“ einen Kleiderschrank gekauft. Heute wurde der Schrank geliefert, aber eine Tür ist kaputt. Deshalb schreiben Sie an das Möbelhaus.\nSchreiben Sie auch eine Anrede und einen Gruß.',
          auftrag: 'Schreiben Sie etwas über folgende Punkte:',
          punkte: ['Grund für Ihr Schreiben', 'Was ist kaputt?', 'Was soll das Möbelhaus tun?', 'Wann sind Sie zu Hause?'],
          situation_ar: 'اشتريت خزانة ملابس من محل الأثاث «Wohnwelt»، ووصلت اليوم، لكن أحد أبوابها مكسور. اكتب إلى المحل عن: سبب الرسالة، وما المكسور بالضبط، وماذا تريد من المحل أن يفعل، ومتى تكون في البيت.',
          placeholder: 'Sehr geehrte Damen und Herren,\n\nam …',
          muster: {
            text: 'Sehr geehrte Damen und Herren,\n\nam Montag habe ich in Ihrem Möbelhaus einen Kleiderschrank gekauft. Heute wurde der Schrank geliefert, aber leider ist eine Tür kaputt.\n\nDie linke Tür hat einen langen Kratzer und lässt sich nicht richtig schließen. Ich habe ein Foto gemacht und schicke es Ihnen mit dieser E-Mail.\n\nIch möchte Sie bitten, mir so schnell wie möglich eine neue Tür zu schicken. Wenn das nicht möglich ist, möchte ich den Schrank zurückgeben und mein Geld zurückbekommen.\n\nIch bin von Montag bis Freitag ab 16 Uhr und am Samstag den ganzen Tag zu Hause. Bitte rufen Sie mich vorher unter 0157 3328 9014 an.\n\nMit freundlichen Grüßen\nKarim Mostafa',
            teile: [
              ['Anrede', 'Sehr geehrte Damen und Herren,', 'لا تعرف اسم الموظف ← هذه التحية الرسمية.'],
              ['Grund', '…, aber leider ist eine Tür kaputt.', 'ماذا حدث؟ ثم المشكلة مع aber و leider.'],
              ['Was ist kaputt?', 'Die linke Tür hat … und lässt sich nicht richtig schließen.', 'وصف دقيق، ودليل (صورة).'],
              ['Was soll das Möbelhaus tun?', 'Ich möchte Sie bitten, … zu schicken. Wenn das nicht möglich ist, …', 'طلب واضح وبديل مع wenn.'],
              ['Wann zu Hause?', 'von Montag bis Freitag ab 16 Uhr', 'أوقات محددة ورقم الهاتف.'],
              ['Schluss', 'Mit freundlichen Grüßen · Karim Mostafa', 'الختام الرسمي والاسم.']
            ]
          }
        }
      ]
    }
  },

  // ================================================================== SPRECHEN TEIL 1
  {
    id: 'sp1', modul: 'Sprechen', typ: 'fragen', nr: 1, ic: '🗣️', farbe: 'sp',
    name: 'Sich vorstellen', name_ar: 'تقديم النفس',
    dauer: 'circa 3 Minuten pro Person', umfang: 'Vorstellung + Fragen', punkte: '10 Punkte (Teil A 5 + Teil B 5)',
    was: 'تقدّم نفسك نحو دقيقة واحدة. على الورقة كلمات تساعدك: الاسم، مكان الميلاد، مكان السكن، العمل أو المهنة، العائلة، اللغات. ليس من الضروري أن تتكلم عن كل الكلمات. بعد ذلك يسألك الممتحن سؤالًا أو سؤالين عمّا قلته (مثلًا عن أسرتك أو عملك)، وتجيب بجمل كاملة. ثم يأتي دور شريكك.',
    bewertung: [
      ['Aufgabe 1 A: sich vorstellen', 'الجزء A: تقديم النفس', 'هل تقدّم نفسك بجمل مترابطة وبمعلومات تفصيلية؟', 5],
      ['Aufgabe 1 B: auf Fragen antworten', 'الجزء B: الإجابة عن الأسئلة', 'هل تجيب مباشرة وبشكل مفصّل، لا بكلمة واحدة؟', 5]
    ],
    bewertung_hinweis: 'اللغة (النطق، الطلاقة، الصحة، المفردات) تُقيَّم مرة واحدة للأجزاء الثلاثة معًا: 50 نقطة.',
    schritte: [
      ['ابدأ بالتحية والاسم', 'Guten Tag, mein Name ist … Ich komme aus Ägypten.'],
      ['تكلّم عن الكلمات بالترتيب', 'Geboren bin ich in … · Seit … wohne ich in … · Von Beruf bin ich …'],
      ['أضف تفصيلًا لكل نقطة', 'لا تقل «Ich habe zwei Kinder.» فقط، بل: «… Mein Sohn ist acht und geht in die Grundschule.»'],
      ['أجب عن أسئلة الممتحن بجملتين أو ثلاث', 'جواب + سبب أو مثال: «…, weil …» · «Zum Beispiel …»'],
      ['إذا لم تفهم السؤال، اسأل', 'Entschuldigung, können Sie die Frage bitte wiederholen?']
    ],
    zeitplan: [['1 Min.', 'تقديم نفسك'], ['1–2 Min.', 'أسئلة الممتحن']],
    fallen: [
      'الإجابة بكلمة واحدة: «Ja.» «Zwei.» «Lager.»',
      'نص محفوظ طويل جدًّا دون توقف: الممتحن يريد حديثًا طبيعيًّا.',
      'الخلط بين الأزمنة: في مصر «habe … gearbeitet» (الماضي)، والآن «arbeite» (الحاضر).',
      'السكوت عند سؤال لم تفهمه.'
    ],
    redemittel: [
      { t: 'Sich vorstellen · تقديم النفس', r: [['Mein Name ist … / Ich heiße …', 'اسمي …'], ['Ich bin in … geboren.', 'وُلدت في …'], ['Seit drei Jahren wohne ich in …', 'أسكن في … منذ ثلاث سنوات.'], ['In Ägypten habe ich als … gearbeitet.', 'في مصر عملت … (مهنة).'], ['Ich bin verheiratet und habe zwei Kinder.', 'أنا متزوج ولديّ طفلان.'], ['Ich spreche Arabisch, Englisch und Deutsch.', 'أتكلم العربية والإنجليزية والألمانية.']] },
      { t: 'Antworten und nachfragen · الإجابة والاستفسار', r: [['Das ist eine gute Frage.', 'هذا سؤال جيد.'], ['Zum Beispiel …', 'مثلًا …'], ['Entschuldigung, können Sie das bitte wiederholen?', 'عفوًا، هل يمكنك أن تكرر ذلك؟'], ['Meinen Sie …?', 'هل تقصد …؟']] }
    ],
    aufgabe: {
      situation: 'Teil 1: Sich vorstellen',
      anweisung: 'Stellen Sie sich bitte vor. Die Wörter helfen Ihnen dabei.',
      kasten: 'Stellen Sie sich vor:',
      punkte: ['Name', 'Geburtsort', 'Wohnort', 'Arbeit / Beruf', 'Familie', 'Sprachen'],
      situation_ar: 'قدّم نفسك. الكلمات على الورقة تساعدك: الاسم، مكان الميلاد، مكان السكن، العمل أو المهنة، العائلة، اللغات. بعد ذلك تسألك الممتحنة أسئلة.',
      vorstellung: 'Guten Tag, mein Name ist Ahmed Fathy. Ich bin in Mansura geboren, das ist eine Stadt im Nildelta in Ägypten. Seit drei Jahren wohne ich in Hannover, im Stadtteil Linden. In Ägypten habe ich als Buchhalter gearbeitet. Hier arbeite ich im Moment in einem Lager, aber später möchte ich wieder in einem Büro arbeiten. Ich bin verheiratet und habe zwei Kinder: Mein Sohn ist acht und geht in die Grundschule, und meine Tochter ist vier und geht in den Kindergarten. Ich spreche Arabisch, ein bisschen Englisch und jetzt auch Deutsch.',
      fragen_titel_ar: '٢) أجب عن أسئلة الممتحنين',
      fragen_ar: 'تقرأ الممتحنة أو الممتحن السؤال بصوت مسموع. أجب بصوت عالٍ بجملتين أو ثلاث (جواب + سبب أو مثال)، ثم قارن بالإجابة النموذجية.',
      fragen: [
        { wer: 'Prüferin', s: 'w', t: 'Vielen Dank. Erzählen Sie doch bitte noch etwas mehr über Ihre Kinder. Wie geht es ihnen in der Schule und im Kindergarten?', a: 'Meinen Kindern geht es sehr gut. Mein Sohn hat in der Schule viele Freunde, und er spricht schon besser Deutsch als ich. Meine Tochter geht gern in den Kindergarten, weil sie dort jeden Tag draußen spielen kann. Am Anfang hat sie oft geweint, aber jetzt freut sie sich jeden Morgen.' },
        { wer: 'Prüfer', s: 'm', t: 'Sie haben gesagt, dass Sie wieder in einem Büro arbeiten möchten. Warum?', a: 'Weil ich Buchhalter gelernt habe und diese Arbeit sehr mag. Im Lager ist die Arbeit körperlich schwer, und ich arbeite oft nachts. Deshalb möchte ich nach dem Deutschkurs eine Weiterbildung machen, damit ich in Deutschland wieder als Buchhalter arbeiten kann.' },
        { wer: 'Prüferin', s: 'w', t: 'Und wie gefällt es Ihnen in Linden?', a: 'Linden gefällt mir sehr gut. Es gibt viele Geschäfte, einen schönen Park und Menschen aus vielen Ländern. Nur die Mieten sind leider ziemlich hoch.' }
      ],
      aufnahme_ar: 'سجّل تقديمك وإجاباتك، ثم استمع: هل تكلّمت بجمل كاملة؟ هل أضفت تفصيلًا لكل نقطة؟'
    }
  },

  // ================================================================== SPRECHEN TEIL 2
  {
    id: 'sp2', modul: 'Sprechen', typ: 'thema', nr: 2, ic: '🗣️', farbe: 'sp',
    name: 'Über ein Foto und über Erfahrungen sprechen', name_ar: 'وصف صورة والحديث عن تجاربك',
    dauer: 'circa 3 Minuten pro Person', umfang: 'Foto + Fragen', punkte: '20 Punkte (Teil A 10 + Teil B 10)',
    was: 'تحصل على صورة، وشريكك يحصل على صورة أخرى عن الموضوع نفسه. تنظر إلى صورتك قليلًا، ثم تصف ما تراه دقيقة أو دقيقتين (الجزء A). بعد ذلك يسألك الممتحن عن تجاربك مع هذا الموضوع وعن بلدك (الجزء B). ثم يصف شريكك صورته ويجيب عن أسئلته.',
    bewertung: [
      ['Aufgabe 2 A: Foto beschreiben', 'الجزء A: وصف الصورة', 'هل تذكر ما هو المهم في الصورة، وأيضًا بعض التفاصيل؟', 10],
      ['Aufgabe 2 B: über Erfahrungen berichten', 'الجزء B: الحديث عن التجارب', 'هل تحكي عن تجاربك بالتفصيل وتقارن ببلدك؟', 10]
    ],
    bewertung_hinweis: 'هذا الجزء 20 من 50 نقطة للمهام. صف أولًا، ثم احكِ عن نفسك: الممتحن يريد أن يسمع الماضي (Perfekt) والمقارنة.',
    schritte: [
      ['ابدأ بالموضوع العام', 'Auf dem Foto sehe ich einen Marktstand. / Das Foto zeigt …'],
      ['صف من الأهم إلى التفاصيل', 'In der Mitte … · Links / Rechts … · Vorne / Hinten …'],
      ['خمّن وقل رأيك', 'Ich glaube, dass … · Vielleicht … · Das sieht … aus.'],
      ['احكِ عن تجربتك', 'Ich kaufe am liebsten … · Letzte Woche habe ich …'],
      ['قارن ببلدك', 'In meinem Heimatland Ägypten ist das anders: …']
    ],
    zeitplan: [['1–2 Min.', 'وصف الصورة'], ['1–2 Min.', 'أسئلة عن تجاربك']],
    fallen: [
      'قائمة كلمات بلا جمل: «Kürbis, Tomaten, Gurken …». قل جملًا: «Vorne liegen …».',
      'وصف قصير جدًّا ثم السكوت: أضف رأيًا وتخمينًا.',
      'الحديث عن بلدك قبل وصف الصورة: الوصف أولًا.',
      'إجابة سؤال التجربة بـ «Ja.» فقط.'
    ],
    redemittel: [
      { t: 'Ein Foto beschreiben · وصف الصورة', r: [['Auf dem Foto sehe ich …', 'أرى في الصورة …'], ['In der Mitte / Links / Rechts …', 'في الوسط / على اليسار / على اليمين …'], ['Vorne / Hinten / Im Hintergrund …', 'في الأمام / في الخلف / في الخلفية …'], ['Ich glaube, dass …', 'أعتقد أن …'], ['Das Foto wurde vielleicht … gemacht.', 'ربما التُقطت الصورة …']] },
      { t: 'Über Erfahrungen sprechen · الحديث عن التجارب', r: [['Ich habe die Erfahrung gemacht, dass …', 'جرّبت أن …'], ['Am liebsten … ich …', 'أكثر ما أحبه أن …'], ['In meinem Heimatland Ägypten ist das ähnlich / anders: …', 'في بلدي مصر الأمر مشابه / مختلف: …'], ['Am Anfang war das für mich …', 'في البداية كان هذا بالنسبة لي …']] }
    ],
    aufgabe: {
      situation: 'Teil 2: Über ein Foto sprechen – Teilnehmende/r A',
      anweisung: 'Sie bekommen ein Foto. Sehen Sie sich das Bild bitte in Ruhe an. Sagen Sie dann, was Sie sehen. Erzählen Sie danach: Welche Erfahrungen haben Sie mit dem Thema? Wie ist das in Ihrem Heimatland?',
      bild: { datei: 'pruefung/bilder/dtz-sp2-m1.jpg', alt: 'Marktstand mit Obst und Gemüse', autor: 'Dietmar Rabich (Wikimedia Commons)', lizenz: 'CC BY-SA 4.0' },
      situation_ar: 'انظر إلى الصورة، ثم صف ما تراه. بعد ذلك احكِ عن تجاربك مع التسوّق للفاكهة والخضار، وكيف يكون ذلك في مصر.',
      notiz_ar: 'في الامتحان لا تكتب شيئًا. هنا يمكنك أن تكتب كلمات مفتاحية للتدريب فقط',
      notiz_vorlage: 'Was? …\nIn der Mitte / links / rechts: …\nIch glaube: …\nMeine Erfahrung: …\nÄgypten: …',
      muster_ar: '١) صف الصورة (الجزء A)',
      muster_titel: 'Muster: Foto beschreiben',
      muster_hinweis_ar: 'تكلّم بصوت عالٍ دقيقة أو دقيقتين، ثم قارن بالنموذج.',
      muster: 'Auf dem Foto sehe ich einen Marktstand, wahrscheinlich auf einem Wochenmarkt. Dort gibt es sehr viel Obst und Gemüse in grünen Kisten.\nIn der Mitte liegen große orange Kürbisse und Ingwer, und davor sehe ich Frühlingszwiebeln. Links gibt es Tomaten, Gurken und Zucchini, und vorne liegen Kohl, Blumenkohl und Radieschen. Hinten sehe ich Bananen, Trauben, Nüsse und Eier.\nAuf kleinen gelben Schildern stehen die Preise. Menschen sieht man auf dem Foto nicht, aber ich glaube, dass es Vormittag ist und gleich viele Kunden kommen. Das Obst und Gemüse sieht sehr frisch aus. Vielleicht kommt alles von einem Bauernhof in der Nähe.',
      partner_ar: '٢) استمع إلى شريكك: ماذا يرى في صورته؟',
      partner: { titel: 'Partner B: Foto „Einkaufen im Supermarkt“',
        text: 'Auf meinem Foto sieht man einen großen Supermarkt. Vorne steht eine Frau mit einem Einkaufswagen.\nSie nimmt gerade eine Packung Milch aus dem Kühlregal. Im Einkaufswagen liegen schon Brot, Nudeln und Äpfel.\nIch glaube, dass sie für die ganze Familie einkauft, weil der Wagen sehr voll ist.' },
      fragen_titel_ar: '٣) الجزء B: أجب عن أسئلة الممتحنة',
      fragen_ar: 'أجب بجملتين أو ثلاث عن تجربتك، واذكر مصر عند المقارنة.',
      fragen: [
        { wer: 'Prüferin', s: 'w', t: 'Wo kaufen Sie Obst und Gemüse am liebsten ein?', a: 'Am liebsten kaufe ich auf dem Wochenmarkt ein, weil das Gemüse dort frischer ist und besser schmeckt. Bei uns in Linden ist der Markt jeden Samstag. Im Supermarkt kaufe ich nur dann ein, wenn ich nach der Arbeit wenig Zeit habe.' },
        { wer: 'Prüferin', s: 'w', t: 'Wie ist das in Ihrem Heimatland? Gibt es dort auch solche Märkte?', a: 'In meinem Heimatland Ägypten gibt es sehr viele Märkte, fast in jedem Stadtteil. Sie sind oft jeden Tag geöffnet, und man kann über den Preis sprechen. Das gibt es in Deutschland nicht so oft. Außerdem ist es auf unseren Märkten viel lauter, weil die Händler ihre Waren laut anbieten.' },
        { wer: 'Prüfer', s: 'm', t: 'Was war beim Einkaufen in Deutschland am Anfang neu für Sie?', a: 'Am Anfang war es für mich sehr komisch, dass die Geschäfte am Sonntag geschlossen sind. In Ägypten kann man fast immer einkaufen. Jetzt plane ich besser und kaufe am Samstag für das ganze Wochenende ein.' }
      ],
      aufnahme_ar: 'سجّل وصفك للصورة وإجاباتك (نحو 3 دقائق)، ثم استمع: هل ذكرت الأهم ثم التفاصيل؟ هل حكيت عن تجربتك وعن مصر؟'
    }
  },

  // ================================================================== SPRECHEN TEIL 3
  {
    id: 'sp3', modul: 'Sprechen', nr: 3, ic: '🗣️', farbe: 'sp', arbeitszeit: 'Dauer: circa sechs Minuten', minuten: 6,
    name: 'Gemeinsam etwas planen', name_ar: 'التخطيط لشيء معًا',
    dauer: 'circa 6 Minuten', umfang: 'Gespräch zu zweit', punkte: '20 Punkte',
    was: 'تخطّط مع شريكك لشيء ما (حفلة، رحلة، مساعدة صديق …). على الورقة أسئلة صغيرة تساعدكما. أنتما تديران الحوار وحدكما، والممتحن لا يتدخل إلا إذا توقف الحوار. تقدّم اقتراحات، وتردّ على اقتراحات شريكك (موافقة، أو رفض مع سبب واقتراح بديل)، وتتفقان في النهاية.',
    bewertung: [['Aufgabe 3: gemeinsam planen', 'الجزء 3: التخطيط المشترك', 'هل تبدأ الحوار وتحافظ عليه؟ هل تقترح، وتردّ، وتقول رأيك، وتصلان إلى اتفاق؟', 20]],
    bewertung_hinweis: 'هذا أهم جزء في المحادثة: 20 من 50 نقطة للمهام. في DTZ لا يوجد وقت تحضير، فتبدآن بعد قراءة الورقة مباشرة.',
    schritte: [
      ['ابدأ بالموقف', 'Wir sollen also ein Abschlussfest planen. Was meinst du: Wann sollen wir feiern?'],
      ['تكلّم عن كل سؤال على الورقة', 'Ich schlage vor, dass … · Wir könnten …'],
      ['ردّ على كل اقتراح', 'Gute Idee! · Das finde ich nicht so gut, weil … Wie wäre es mit …?'],
      ['وزّع المهام', 'Ich kümmere mich um … · Kannst du … übernehmen?'],
      ['لخّص في النهاية', 'Also: Wir feiern am …, ich …, und du …']
    ],
    zeitplan: [['30 Sek.', 'البداية'], ['4–5 Min.', 'النقاط'], ['30 Sek.', 'التلخيص']],
    fallen: [
      'الموافقة على كل شيء دون نقاش: الممتحن يريد أن يسمع رفضًا مع سبب واقتراحًا بديلًا مرة واحدة على الأقل.',
      'الكلام وحدك وعدم سؤال شريكك عن رأيه.',
      'نسيان نقطة من الورقة.',
      'نسيان التلخيص في النهاية.'
    ],
    redemittel: [
      { t: 'Vorschläge machen · الاقتراح', r: [['Ich schlage vor, dass wir …', 'أقترح أن …'], ['Wir könnten …', 'يمكننا أن …'], ['Wie wäre es mit …?', 'ما رأيك في …؟'], ['Was hältst du davon, wenn …?', 'ما رأيك لو …؟']] },
      { t: 'Zustimmen · الموافقة', r: [['Gute Idee, das machen wir!', 'فكرة جيدة، سنفعل ذلك!'], ['Einverstanden.', 'موافق.'], ['Da hast du recht.', 'معك حق.']] },
      { t: 'Ablehnen + Alternative · الرفض والبديل', r: [['Das finde ich nicht so gut, weil …', 'لا أجد هذا جيدًا لأن …'], ['Ich bin nicht sicher, ob …', 'لست متأكدًا إن كان …'], ['Lieber …', 'من الأفضل …']] },
      { t: 'Aufgaben verteilen + Zusammenfassen · توزيع المهام والتلخيص', r: [['Ich kümmere mich um …', 'سأهتم بـ …'], ['Kannst du … übernehmen?', 'هل يمكنك أن تتولّى …؟'], ['Also, wir machen Folgendes: …', 'إذن، سنفعل ما يلي: …']] }
    ],
    aufgabe: {
      situation: 'Ihr Deutschkurs ist bald zu Ende. Sie möchten zusammen mit den anderen Teilnehmerinnen und Teilnehmern und mit Ihrer Lehrerin ein Abschlussfest feiern. Sie und Ihre Partnerin / Ihr Partner organisieren das Fest.',
      anweisung: 'Planen Sie zusammen, was Sie machen möchten. Hier sind einige Notizen:',
      kasten: 'Abschlussfest im Deutschkurs',
      punkte: ['Wann und wo?', 'Essen und Getränke?', 'Wer bezahlt?', 'Musik / Programm?', 'Wer macht was?'],
      situation_ar: 'دورة الألمانية ستنتهي قريبًا، وتريدون أن تحتفلوا مع كل المشاركين ومع المعلمة. أنت وشريكك تنظّمان الحفلة: متى وأين؟ الأكل والمشروبات؟ مَن يدفع؟ الموسيقى والبرنامج؟ مَن يفعل ماذا؟',
      vorbereitung_ar: 'في DTZ لا يوجد وقت تحضير لهذا الجزء: تقرآن الورقة وتبدآن مباشرة. هنا يمكنك أن تكتب كلمات مفتاحية للتدريب.',
      dialog: [
        { s: 'A', f: 'Einstieg', t: 'Wir sollen also unser Abschlussfest planen. Wann wollen wir feiern? Ich schlage den letzten Kurstag vor, also Freitag in zwei Wochen.' },
        { s: 'B', f: 'Zustimmung + Frage', t: 'Gute Idee, dann sind bestimmt alle da. Aber wo feiern wir? Unser Kursraum ist ziemlich klein.' },
        { s: 'A', f: 'Vorschlag', t: 'Wir könnten in den Park neben der Schule gehen und dort grillen.' },
        { s: 'B', f: 'Ablehnung + Alternative', t: 'Das finde ich nicht so gut, weil es vielleicht regnet. Wie wäre es mit dem großen Raum im Erdgeschoss? Dort gibt es auch eine kleine Küche.' },
        { s: 'A', f: 'Zustimmung + Aufgabe', t: 'Da hast du recht, das ist sicherer. Ich frage morgen im Büro, ob der Raum an diesem Tag frei ist.' },
        { s: 'B', f: 'Frage', t: 'Super. Und was machen wir mit dem Essen?' },
        { s: 'A', f: 'Vorschlag', t: 'Was hältst du davon, wenn jeder etwas aus seinem Land mitbringt? Dann haben wir ein internationales Buffet.' },
        { s: 'B', f: 'Zustimmung + Ergänzung', t: 'Das ist eine tolle Idee! Ich mache Börek. Und du bringst vielleicht etwas Ägyptisches mit?' },
        { s: 'A', f: 'Zustimmung', t: 'Klar, ich mache Koshari. Und wer bezahlt die Getränke?' },
        { s: 'B', f: 'Vorschlag', t: 'Ich schlage vor, dass jeder drei Euro in eine Kasse gibt. Davon kaufen wir Getränke, Teller und Becher.' },
        { s: 'A', f: 'Zustimmung + Frage', t: 'Einverstanden. Und brauchen wir auch Musik?' },
        { s: 'B', f: 'Vorschlag + Aufgabe', t: 'Ja, unbedingt! Ich habe eine kleine Musikbox. Jeder kann ein Lied aus seiner Heimat aussuchen, und ich kümmere mich um die Musik.' },
        { s: 'A', f: 'Vorschlag', t: 'Schön. Wir könnten unserer Lehrerin auch eine Karte schenken, auf der alle etwas schreiben. Kannst du das übernehmen?' },
        { s: 'B', f: 'Zustimmung', t: 'Ja, das mache ich gern. Ich kaufe die Karte und bringe sie nächste Woche mit.' },
        { s: 'A', f: 'Zusammenfassung', t: 'Also: Wir feiern am letzten Kurstag im Raum im Erdgeschoss. Jeder bringt etwas zu essen mit und gibt drei Euro für die Getränke. Ich frage nach dem Raum und kaufe die Getränke, und du kümmerst dich um die Musik und die Karte.' },
        { s: 'B', f: 'Abschluss', t: 'Genau. Das wird bestimmt ein schönes Fest!' }
      ]
    }
  }
);
