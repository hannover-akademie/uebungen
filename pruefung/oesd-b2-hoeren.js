/* ÖSD Zertifikat B2 – Hören Aufgabe 1–2 (Modell 1). Eigene Texte im Prüfungsformat. */
(window.HA_PRUEFUNG.teile).push(
  // ================================================================== HÖREN AUFGABE 1
  {
    id: 'h1', modul: 'Hören', label: 'Aufgabe 1', nr: 1, ic: '🎧', farbe: 'h', punkteMax: 10,
    name: 'Eine Radiosendung verstehen', name_ar: 'فهم برنامج إذاعي',
    dauer: 'circa 12 Minuten', umfang: '1 Radiosendung · 10 Aussagen · 2× hören', punkte: '10 Punkte (1 je Aussage)',
    was: 'تسمع برنامجًا إذاعيًّا (مقابلة مع خبير أو خبيرة) مرتين. أمامك عشر جمل بترتيب البرنامج، وتقرّر لكل جملة: صحيحة (Richtig) أم خاطئة (Falsch)؟ قبل الاستماع لديك 90 ثانية لقراءة الجمل. قد يتكلم أحد المتحدثين بلهجة نمساوية.',
    bewertung: [['Aussagen 1–10', 'الجمل 1–10', 'كل إجابة صحيحة = نقطة واحدة.', 10]],
    bewertung_hinweis: 'في ÖSD: إذا وضعت كل العلامات على Richtig أو كلها على Falsch، تحصل على صفر في المهمة كلها. فكّر في كل جملة وحدها.',
    schritte: [
      ['اقرأ الجمل العشر في 90 ثانية', 'ضع خطًّا تحت الكلمات المهمة: vor allem, weniger, auf dem Land, gleichzeitig …'],
      ['الاستماع الأول: أجب عمّا تستطيع', 'الجمل بترتيب البرنامج. إذا فاتتك جملة فانتقل إلى التالية.'],
      ['الاستماع الثاني: تحقق', 'ركّز على الجمل الفارغة وعلى التي لست متأكدًا منها.'],
      ['قرّر لكل جملة', 'لا تترك جملة دون إجابة، ولا تضع علامتين في سطر واحد.']
    ],
    zeitplan: [['1,5 Min.', 'قراءة الجمل'], ['≈ 4 Min.', 'الاستماع الأول'], ['≈ 4 Min.', 'الاستماع الثاني'], ['1 Min.', 'المراجعة']],
    fallen: [
      'جملة فيها كلمة من النص لكنها تغيّر التفصيل: «in Städten» بدل «auf dem Land».',
      'الخلط بين رأي المذيعة ورأي الخبير.',
      'كلمات مثل «nur», «vor allem», «gleichzeitig» تجعل الجملة خاطئة إذا لم يقلها المتحدث.',
      'اللهجة النمساوية: «Grüß Gott» = مرحبًا، «Pension» = التقاعد. لا تقلق، الأفكار واضحة.'
    ],
    redemittel: [
      { t: 'In Radiointerviews · في المقابلات الإذاعية', r: [['Bei mir im Studio ist …', 'معي في الاستوديو …'], ['Das spielt kaum eine Rolle.', 'هذا لا يلعب دورًا تقريبًا.'], ['Das bedeutet aber nicht, dass …', 'لكن هذا لا يعني أن …'], ['Auf jeden Fall.', 'بالتأكيد.']] },
      { t: 'Österreichisch · كلمات نمساوية', r: [['Grüß Gott!', 'مرحبًا (تحية)'], ['die Pension / in Pension gehen', 'التقاعد / يتقاعد'], ['der Krankenstand', 'الإجازة المرضية'], ['heuer', 'هذا العام']] }
    ],
    aufgabe: {
      anweisung: 'Sie hören eine Radiosendung. Lesen Sie zuerst die Aussagen 1–10 (Sie haben 90 Sekunden Zeit).\nEntscheiden Sie beim Hören, ob die Aussagen richtig oder falsch sind. Sie hören den Text zweimal.',
      kontext: 'Thema der Sendung „Gesellschaft heute“: Freiwilliges Engagement',
      texte: [
        { titel: 'Radiosendung: Gesellschaft heute', max: 2, lines: [
          { s: 'w', n: 'Moderatorin', t: 'Guten Abend, liebe Hörerinnen und Hörer, und willkommen bei „Gesellschaft heute“. Fast die Hälfte der Menschen in Österreich arbeitet in ihrer Freizeit freiwillig und ohne Bezahlung: bei der Feuerwehr, im Sportverein, in der Nachbarschaftshilfe oder beim Roten Kreuz. Bei mir im Studio ist der Soziologe Thomas Leitner, der seit Jahren zum Thema Ehrenamt forscht. Herr Leitner, warum engagieren sich so viele Menschen, obwohl sie kein Geld dafür bekommen?' },
          { s: 'm', n: 'Thomas Leitner', a: 'at', t: 'Grüß Gott. Das Geld spielt tatsächlich kaum eine Rolle. In unseren Befragungen nennen die meisten Freiwilligen zwei Gründe: Sie möchten anderen Menschen helfen, und es macht ihnen einfach Spaß. Viele erzählen auch, dass sie durch ihr Engagement neue Freundschaften geschlossen haben. Für ältere Menschen ist das besonders wichtig, weil sie nach der Pensionierung oft weniger Kontakte haben.' },
          { s: 'w', n: 'Moderatorin', t: 'Gibt es Unterschiede zwischen jüngeren und älteren Freiwilligen?' },
          { s: 'm', n: 'Thomas Leitner', a: 'at', t: 'Ja, durchaus. Die Älteren bleiben einer Organisation oft jahrzehntelang treu. Die Jüngeren dagegen wollen sich nicht mehr so lange festlegen. Sie helfen lieber bei einzelnen Projekten mit, zum Beispiel bei einem Musikfestival oder bei einer Sammelaktion für Menschen in Not, und suchen sich danach wieder etwas Neues. Das bedeutet aber nicht, dass sie weniger engagiert sind. Sie wollen nur flexibler sein.' },
          { s: 'w', n: 'Moderatorin', t: 'Für die Vereine ist das sicher nicht einfach.' },
          { s: 'm', n: 'Thomas Leitner', a: 'at', t: 'Das stimmt. Vor allem kleine Vereine auf dem Land haben Probleme, Nachwuchs zu finden. Die freiwillige Feuerwehr zum Beispiel braucht Leute, die regelmäßig zu den Übungen kommen und auch nachts erreichbar sind. Manche Feuerwehren haben deshalb begonnen, gezielt Frauen und Zugewanderte anzusprechen, und damit sehr gute Erfahrungen gemacht.' },
          { s: 'w', n: 'Moderatorin', t: 'Sie haben die Zugewanderten erwähnt. Welche Rolle spielt das Ehrenamt für die Integration?' },
          { s: 'm', n: 'Thomas Leitner', a: 'at', t: 'Eine sehr große. Wer in einem Verein mitarbeitet, lernt die Sprache viel schneller als nur in einem Kurs, weil er sie jeden Tag braucht. Außerdem lernt man die Menschen im Ort kennen und wird ein Teil der Gemeinschaft. Ich kenne zum Beispiel einen jungen Mann aus Syrien, der heute in seinem Dorf die Jugendmannschaft im Fußball trainiert. Dort kennt ihn inzwischen jeder.' },
          { s: 'w', n: 'Moderatorin', t: 'Kann man das Ehrenamt eigentlich auch im Beruf nutzen?' },
          { s: 'm', n: 'Thomas Leitner', a: 'at', t: 'Auf jeden Fall. Bei Bewerbungen achten viele Firmen darauf, ob jemand ehrenamtlich tätig ist. Das zeigt, dass man Verantwortung übernehmen und im Team arbeiten kann. Viele Organisationen stellen ihren Freiwilligen außerdem eine Bestätigung aus, in der ihre Tätigkeiten und Fähigkeiten beschrieben sind. Dafür muss man keine Prüfung ablegen, man bekommt sie einfach auf Anfrage.' },
          { s: 'w', n: 'Moderatorin', t: 'Zum Schluss: Was würden Sie jemandem raten, der sich engagieren möchte, aber nicht weiß, wo?' },
          { s: 'm', n: 'Thomas Leitner', a: 'at', t: 'Am besten überlegt man zuerst, wie viel Zeit man wirklich hat und was einem Freude macht. Dann kann man sich an eine Freiwilligenbörse wenden. Die gibt es in fast jeder größeren Stadt, und dort wird man kostenlos beraten. Und ganz wichtig: Man sollte sich am Anfang nicht zu viel vornehmen. Lieber mit einer einzigen Aufgabe klein anfangen und dafür dabeibleiben.' },
          { s: 'w', n: 'Moderatorin', t: 'Herr Leitner, vielen Dank für das Gespräch.' },
          { s: 'm', n: 'Thomas Leitner', a: 'at', t: 'Sehr gerne.' }
        ],
          items: [
            { nr: 1, typ: 'rf', t: 'Für die meisten Freiwilligen ist Geld ein wichtiger Grund für ihr Engagement.', l: 'F', ar: '«Das Geld spielt tatsächlich kaum eine Rolle» = المال لا يلعب دورًا تقريبًا.' },
            { nr: 2, typ: 'rf', t: 'Durch ihr Engagement lernen viele Freiwillige neue Freunde kennen.', l: 'R', ar: '«dass sie durch ihr Engagement neue Freundschaften geschlossen haben».' },
            { nr: 3, typ: 'rf', t: 'Junge Menschen helfen lieber bei einzelnen Projekten als jahrelang in einer Organisation.', l: 'R', ar: '«Die Jüngeren … helfen lieber bei einzelnen Projekten mit».' },
            { nr: 4, typ: 'rf', t: 'Laut Herrn Leitner sind junge Freiwillige weniger engagiert als ältere.', l: 'F', ar: '«Das bedeutet aber nicht, dass sie weniger engagiert sind» = هذا لا يعني أنهم أقل التزامًا.' },
            { nr: 5, typ: 'rf', t: 'Besonders Vereine in großen Städten finden zu wenige neue Mitglieder.', l: 'F', ar: 'المشكلة عند الجمعيات الصغيرة في الريف: «kleine Vereine auf dem Land».' },
            { nr: 6, typ: 'rf', t: 'Einige Feuerwehren versuchen, neue Gruppen für die Mitarbeit zu gewinnen.', l: 'R', ar: '«gezielt Frauen und Zugewanderte anzusprechen» = مخاطبة النساء والمهاجرين بشكل مقصود.' },
            { nr: 7, typ: 'rf', t: 'Herr Leitner meint, dass man eine Sprache im Verein schneller lernt als nur im Kurs.', l: 'R', ar: '«lernt die Sprache viel schneller als nur in einem Kurs».' },
            { nr: 8, typ: 'rf', t: 'Viele Firmen interessieren sich bei Bewerbungen für ehrenamtliche Tätigkeiten.', l: 'R', ar: '«Bei Bewerbungen achten viele Firmen darauf, ob jemand ehrenamtlich tätig ist».' },
            { nr: 9, typ: 'rf', t: 'Für eine Bestätigung ihrer Tätigkeit müssen Freiwillige eine Prüfung machen.', l: 'F', ar: '«Dafür muss man keine Prüfung ablegen» = لا يحتاج إلى امتحان.' },
            { nr: 10, typ: 'rf', t: 'Herr Leitner empfiehlt, sich am Anfang in mehreren Organisationen gleichzeitig zu engagieren.', l: 'F', ar: 'ينصح بالعكس: «Lieber mit einer einzigen Aufgabe klein anfangen».' }
          ] }
      ]
    }
  },

  // ================================================================== HÖREN AUFGABE 2
  {
    id: 'h2', modul: 'Hören', label: 'Aufgabe 2', typ: 'tabelle', nr: 2, ic: '🎧', farbe: 'h', punkteMax: 10,
    name: 'Informationen notieren', name_ar: 'تدوين المعلومات في جدول',
    dauer: 'circa 10 Minuten', umfang: '1 Gespräch · Tabelle mit 20 Feldern · 1× hören', punkte: '10 Punkte (Messpunkte → Punkte)',
    was: 'تسمع حوارًا بين شخصين يتبادلان معلومات (مثلًا عن دورات أو مكتبات أو شقق) مرة واحدة فقط. أمامك جدول يقارن بين ثلاثة أماكن. تكتب في بعض الخانات أرقامًا أو كلمات قصيرة، وفي خانات أخرى تضع علامة في المربع الصحيح. في الخانة التي فيها مربعات قد يكون الصحيح مربعًا واحدًا أو أكثر.',
    bewertung: [
      ['Felder zum Schreiben', 'خانات الكتابة', 'كل إجابة صحيحة = نقطة قياس واحدة (Messpunkt). الأخطاء الإملائية لا تُحسب.', 8],
      ['Felder zum Ankreuzen', 'خانات المربعات', 'كل المربعات صحيحة = نقطتان، نصفها على الأقل صحيح = نقطة.', 24]
    ],
    bewertung_hinweis: 'تُجمع نقاط القياس (هنا 32) ثم تُحوَّل إلى 10 نقاط. في الخانة التي فيها مربعات: المربع الفارغ الذي كان يجب أن تضع عليه علامة يُحسب خطأً أيضًا.',
    schritte: [
      ['اقرأ الجدول في 90 ثانية', 'ما الأماكن الثلاثة (الأعمدة)؟ وما المعلومات المطلوبة (الصفوف)؟ هل أكتب رقمًا أم أضع علامة؟'],
      ['تابع الحوار عمودًا بعد عمود', 'غالبًا يتحدث الشخصان عن مكان أولًا ثم ينتقلان إلى المكان التالي.'],
      ['اكتب الأرقام فورًا', 'لا تكتب كلمات كاملة إذا كان الرقم يكفي: 480 بدل vierhundertachtzig.'],
      ['انتبه إلى النفي', '«Ausflüge machen die aber keine» = لا رحلات ← لا تضع علامة.'],
      ['راجع بعد الاستماع', 'هل في كل خانة إجابة؟ خمّن إذا لم تكن متأكدًا.']
    ],
    zeitplan: [['1,5 Min.', 'قراءة الجدول'], ['≈ 5 Min.', 'الاستماع'], ['1 Min.', 'المراجعة']],
    fallen: [
      'وضع علامة على كل المربعات «احتياطًا»: هذا يعطيك صفرًا في هذه الخانة.',
      'الخلط بين الأعمدة: المعلومة عن المكان الثاني في عمود المكان الأول.',
      'الأرقام المتشابهة: zwölf / zwanzig، vierzehn / vierzig.',
      'تغيير المعلومة في الحوار: «zuerst … aber dann doch …» ← الصحيح هو الأخير.'
    ],
    redemittel: [
      { t: 'Informationen austauschen · تبادل المعلومات', r: [['Hast du was zum Schreiben?', 'هل معك شيء تكتب به؟'], ['Fangen wir mit … an.', 'لنبدأ بـ …'], ['Und wie ist das bei …?', 'وكيف الأمر عند …؟'], ['Das gibt es dort nicht.', 'هذا غير موجود هناك.']] },
      { t: 'Zahlen und Bedingungen · الأرقام والشروط', r: [['zwanzig Prozent Ermäßigung', 'خصم عشرين في المئة'], ['Der Kurs dauert zwölf Wochen.', 'الدورة تستمر اثني عشر أسبوعًا.'], ['nur vor Ort / nur online', 'حضوريًّا فقط / عبر الإنترنت فقط'], ['zur Anmeldung braucht man …', 'للتسجيل تحتاج إلى …']] }
    ],
    aufgabe: {
      anweisung: 'Sie hören ein Gespräch zwischen zwei Personen, die Informationen austauschen. Lesen Sie zuerst die Tabelle (Sie haben 90 Sekunden Zeit).\nErgänzen Sie beim Hören die fehlenden Informationen oder kreuzen Sie die passenden Kästchen an. In einem Feld können ein oder mehrere Kästchen richtig sein. Sie hören den Text einmal.',
      kontext: 'Thema: Deutschkurse in Salzburg',
      texte: [
        { titel: 'Gespräch: Deutschkurse in Salzburg', max: 1, lines: [
          { s: 'w', n: 'Laila', t: 'Hallo Florian! Danke, dass du dir Zeit nimmst. Du hast doch gesagt, dass du dich über Deutschkurse in Salzburg informiert hast. Meine Cousine Nour kommt im Herbst und sucht einen Kurs.' },
          { s: 'm', n: 'Florian', a: 'at', t: 'Ja, genau. Ich habe mir drei Angebote angeschaut: die Volkshochschule, das Sprachinstitut Lingua und das Sprachenzentrum der Uni. Hast du was zum Schreiben?' },
          { s: 'w', n: 'Laila', t: 'Ja, leg los. Fangen wir mit der Volkshochschule an.' },
          { s: 'm', n: 'Florian', a: 'at', t: 'Also, die Volkshochschule bietet Abendkurse an, zweimal pro Woche von sechs bis halb neun. Intensivkurse gibt es dort nicht. Ein Kurs kostet 290 Euro und dauert zwölf Wochen.' },
          { s: 'w', n: 'Laila', t: 'Gibt es eine Ermäßigung? Nour hat ja noch keine Arbeit.' },
          { s: 'm', n: 'Florian', a: 'at', t: 'Ja, wer arbeitsuchend gemeldet ist, bekommt zwanzig Prozent Ermäßigung. Der Unterricht findet nur vor Ort statt, also im Haus der Volkshochschule. Online gibt es dort nichts.' },
          { s: 'w', n: 'Laila', t: 'Und muss man vorher einen Test machen?' },
          { s: 'm', n: 'Florian', a: 'at', t: 'Nein, einen Einstufungstest gibt es nicht. Man liest eine Beschreibung der Niveaus und wählt selbst. Aber zur Anmeldung muss man einen Lichtbildausweis mitbringen, also zum Beispiel einen Reisepass.' },
          { s: 'w', n: 'Laila', t: 'Okay. Gibt es noch etwas Besonderes?' },
          { s: 'm', n: 'Florian', a: 'at', t: 'Ja, zwei Sachen: Es gibt einen eigenen Kurs zur Prüfungsvorbereitung, und jeden Freitag findet ein Lerncafé statt, wo man mit anderen üben kann. Ausflüge machen die aber keine.' },
          { s: 'w', n: 'Laila', t: 'Gut. Und das Sprachinstitut Lingua?' },
          { s: 'm', n: 'Florian', a: 'at', t: 'Das ist eine private Schule. Dort gibt es nur Intensivkurse, jeden Vormittag von Montag bis Freitag. Ein Kurs dauert vier Wochen und kostet 480 Euro.' },
          { s: 'w', n: 'Laila', t: 'Puh, das ist nicht gerade billig.' },
          { s: 'm', n: 'Florian', a: 'at', t: 'Stimmt. Ermäßigung gibt es nur zehn Prozent, und zwar wenn man zwei Kurse hintereinander bucht. Der Unterricht ist auch dort nur vor Ort. Am ersten Tag muss man allerdings einen Einstufungstest schreiben. Einen Ausweis wollten die nicht sehen.' },
          { s: 'w', n: 'Laila', t: 'Und Extras?' },
          { s: 'm', n: 'Florian', a: 'at', t: 'Jeden Samstag organisieren sie einen Ausflug, zum Beispiel nach Hallstatt oder an den Wolfgangsee. Eine Prüfungsvorbereitung oder ein Lerncafé gibt es aber nicht.' },
          { s: 'w', n: 'Laila', t: 'Ausflüge klingen schön. Und die Uni?' },
          { s: 'm', n: 'Florian', a: 'at', t: 'Das Sprachenzentrum der Uni hat auch nur Intensivkurse, die dauern acht Wochen. Seit letztem Jahr laufen die Kurse aber ausschließlich online.' },
          { s: 'w', n: 'Laila', t: 'Online? Hm, das wäre für Nour vielleicht gar nicht so schlecht. Was kostet das?' },
          { s: 'm', n: 'Florian', a: 'at', t: '650 Euro. Aber Studierende bekommen fünfzig Prozent Ermäßigung, und Nour will ja an der Uni studieren, oder?' },
          { s: 'w', n: 'Laila', t: 'Ja, ab dem Sommersemester.' },
          { s: 'm', n: 'Florian', a: 'at', t: 'Dann soll sie sich bald anmelden. Für die Anmeldung braucht man übrigens auch einen Einstufungstest, den macht man online. Einen Ausweis braucht man dort nicht. Dafür gibt es einen Kurs zur Prüfungsvorbereitung, und einmal im Monat organisieren sie einen Ausflug für alle, die in Salzburg wohnen. Ein Lerncafé haben sie aber nicht.' },
          { s: 'w', n: 'Laila', t: 'Super, vielen Dank, Florian! Dann rede ich heute Abend mit Nour.' },
          { s: 'm', n: 'Florian', a: 'at', t: 'Gern geschehen. Sag ihr liebe Grüße!' }
        ] }
      ],
      tabelle: {
        kopf: ['Deutschkurse', 'Volkshochschule', 'Sprachinstitut Lingua', 'Uni-Sprachenzentrum'],
        zeilen: [
          { t: 'Kursart', zellen: [
            { nr: 1, k: ['Abendkurs', 'Intensivkurs'], l: [0], ar: 'الجامعة الشعبية: دورات مسائية فقط («Intensivkurse gibt es dort nicht»).' },
            { nr: 2, k: ['Abendkurs', 'Intensivkurs'], l: [1], ar: 'Lingua: «nur Intensivkurse».' },
            { nr: 3, k: ['Abendkurs', 'Intensivkurs'], l: [1], ar: 'الجامعة: «auch nur Intensivkurse».' }] },
          { t: 'Kosten pro Kurs', zellen: [
            { bsp: '290 Euro' },
            { nr: 4, l: ['480', 'vierhundertachtzig'], nach: 'Euro', ar: 'Lingua: 480 Euro.' },
            { nr: 5, l: ['650', 'sechshundertfünfzig'], nach: 'Euro', ar: 'الجامعة: 650 Euro.' }] },
          { t: 'Ermäßigung', zellen: [
            { nr: 6, l: ['20', 'zwanzig'], nach: '%', ar: 'للمسجلين كباحثين عن عمل: 20 %.' },
            { nr: 7, l: ['10', 'zehn'], nach: '%', ar: 'عند حجز دورتين متتاليتين: 10 %.' },
            { nr: 8, l: ['50', 'fünfzig'], nach: '%', ar: 'للطلاب: 50 %.' }] },
          { t: 'Dauer', zellen: [
            { nr: 9, l: ['12', 'zwölf'], nach: 'Wochen', ar: 'zwölf Wochen = 12.' },
            { nr: 10, l: ['4', 'vier'], nach: 'Wochen', ar: 'vier Wochen = 4.' },
            { nr: 11, l: ['8', 'acht'], nach: 'Wochen', ar: 'acht Wochen = 8.' }] },
          { t: 'Unterricht', zellen: [
            { nr: 12, k: ['vor Ort', 'online'], l: [0], ar: '«nur vor Ort … Online gibt es dort nichts».' },
            { nr: 13, k: ['vor Ort', 'online'], l: [0], ar: '«Der Unterricht ist auch dort nur vor Ort».' },
            { nr: 14, k: ['vor Ort', 'online'], l: [1], ar: '«ausschließlich online» = عبر الإنترنت فقط.' }] },
          { t: 'Bei der Anmeldung nötig', zellen: [
            { nr: 15, k: ['Einstufungstest', 'Lichtbildausweis'], l: [1], ar: 'لا اختبار تحديد مستوى، لكن بطاقة بصورة: «einen Lichtbildausweis mitbringen».' },
            { nr: 16, k: ['Einstufungstest', 'Lichtbildausweis'], l: [0], ar: 'اختبار في اليوم الأول، و«Einen Ausweis wollten die nicht sehen».' },
            { nr: 17, k: ['Einstufungstest', 'Lichtbildausweis'], l: [0], ar: 'اختبار عبر الإنترنت، و«Einen Ausweis braucht man dort nicht».' }] },
          { t: 'Zusatzangebote', zellen: [
            { nr: 18, k: ['Ausflüge', 'Prüfungsvorbereitung', 'Lerncafé'], l: [1, 2], ar: 'تحضير للامتحان ومقهى تعلّم، لكن «Ausflüge machen die aber keine».' },
            { nr: 19, k: ['Ausflüge', 'Prüfungsvorbereitung', 'Lerncafé'], l: [0], ar: 'رحلات كل سبت فقط، ولا تحضير للامتحان ولا مقهى تعلّم.' },
            { nr: 20, k: ['Ausflüge', 'Prüfungsvorbereitung', 'Lerncafé'], l: [0, 1], ar: 'تحضير للامتحان ورحلة شهرية، لكن «Ein Lerncafé haben sie aber nicht».' }] }
        ]
      }
    }
  }
);
