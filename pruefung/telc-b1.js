/* Hannover Sprachakademie – Prüfungstraining telc Deutsch B1 (Zertifikat Deutsch), 10.12.2026
   Eigene Aufgaben im Prüfungsformat (nachempfunden, nicht kopiert). Engine: assets/pruefung.js
   Teil-Dateien: telc-b1.js (Lesen, Sprachbausteine), telc-b1-hoeren.js, telc-b1-schreiben-sprechen.js, Modelle 2–3. */
window.HA_PRUEFUNG = {
  id: 'telc-b1',
  titel: 'telc Deutsch B1 · Zertifikat Deutsch',
  band: 'Prüfungstraining telc Deutsch B1',
  zurueck: 'pruefungen.html#b1',
  hinweis_ar: 'كل المهام هنا من تأليف الأكاديمية على نمط امتحان telc Deutsch B1، وليست أسئلة امتحان رسمية. نماذج telc الرسمية (Übungstests) متاحة على موقع telc.',
  voll_ar: 'جرّب كل وحدة كاملة كما في الامتحان: بوقت محدد ودون شرح أثناء الحل. تُحسب النقاط كما في ورقة الإجابة الرسمية (لكل سؤال وزنه)، ثم تُحوَّل إلى درجة من 100. تنجح في الامتحان إذا حصلت على 60 % في الجزء الكتابي و 60 % في الجزء الشفهي.',
  vorbereitung_ar: 'في امتحان telc لديك 20 دقيقة تحضير للأجزاء الثلاثة معًا، وتحضّر مع شريكك الجزء الثالث.',
  aussprache: 15,
  ueberblick: {
    ar: 'امتحان telc Deutsch B1 (ويُسمّى أيضًا Zertifikat Deutsch) له جزءان: جزء كتابي (Schriftliche Prüfung) وجزء شفهي (Mündliche Prüfung). الجزء الكتابي فيه 225 نقطة: القراءة 75، والعناصر اللغوية (Sprachbausteine) 30، والاستماع 75، والكتابة 45. والجزء الشفهي 75 نقطة، ويكون عادة مع شريك. تنجح إذا حصلت على 60 % على الأقل في كل جزء منهما وحده: 135 نقطة في الكتابي و 45 نقطة في الشفهي. لا تُعوَّض نقاط جزء بنقاط الجزء الآخر.',
    module: [
      { de: 'Leseverstehen', ar: 'القراءة', zeit: '90 Min. (mit Sprachbausteinen)', teile: '3 Teile · 20 Aufgaben · 75 P.' },
      { de: 'Sprachbausteine', ar: 'العناصر اللغوية', zeit: '(in den 90 Min.)', teile: '2 Teile · 20 Lücken · 30 P.' },
      { de: 'Hörverstehen', ar: 'الاستماع', zeit: 'ca. 30 Min.', teile: '3 Teile · 20 Aufgaben · 75 P.' },
      { de: 'Schriftlicher Ausdruck', ar: 'الكتابة', zeit: '30 Min.', teile: '1 Brief / E-Mail · 45 P.' },
      { de: 'Mündliche Prüfung', ar: 'المحادثة', zeit: '20 Min. Vorbereitung + ca. 15 Min.', teile: '3 Teile · 75 P. (zu zweit)' }
    ],
    skala: [['270–300', 'sehr gut'], ['240–269,5', 'gut'], ['210–239,5', 'befriedigend'], ['180–209,5', 'ausreichend'], ['0–179,5', 'nicht bestanden']]
  },
  // Startseite: Module und Teile
  module: [
    { m: 'Leseverstehen', ar: 'القراءة', ic: '📖', teile: [['l1', 'Teil 1', 'Überschriften zuordnen'], ['l2', 'Teil 2', 'Zeitungstext · a/b/c'], ['l3', 'Teil 3', 'Anzeigen zuordnen']] },
    { m: 'Sprachbausteine', ar: 'العناصر اللغوية', ic: '🧩', teile: [['sb1', 'Teil 1', 'Brief · a/b/c'], ['sb2', 'Teil 2', 'Text · Wörter a–o']] },
    { m: 'Hörverstehen', ar: 'الاستماع', ic: '🎧', teile: [['h1', 'Teil 1', 'Nachrichten · 1×'], ['h2', 'Teil 2', 'Interview · 2×'], ['h3', 'Teil 3', 'Ansagen · 2×']] },
    { m: 'Schriftlicher Ausdruck', ar: 'الكتابة', ic: '✍️', teile: [['s1', 'Brief', 'Antwort mit 4 Leitpunkten']] },
    { m: 'Mündliche Prüfung', ar: 'المحادثة', ic: '🗣️', teile: [['sp1', 'Teil 1', 'Kontaktaufnahme'], ['sp2', 'Teil 2', 'Gespräch über ein Thema'], ['sp3', 'Teil 3', 'Gemeinsam etwas planen']] }
  ],
  voll: {
    lesen: { m: 'Lesen + Sprachbausteine', ar: 'القراءة والعناصر اللغوية', ic: '📖', min: 90, ids: ['l1', 'l2', 'l3', 'sb1', 'sb2'] },
    hoeren: { m: 'Hörverstehen', ar: 'الاستماع', ic: '🎧', min: 30, ids: ['h1', 'h2', 'h3'] },
    schreiben: { m: 'Schriftlicher Ausdruck', ar: 'الكتابة', ic: '✍️', min: 30, ids: ['s1'] },
    sprechen: { m: 'Mündliche Prüfung', ar: 'المحادثة', ic: '🗣️', min: 15, vorb: 20, ids: ['sp1', 'sp2', 'sp3'] }
  },
  vollOrdnung: ['lesen', 'hoeren', 'schreiben', 'sprechen'],
  regeln: {
    lesen: ['لديك 90 دقيقة للقراءة (3 أجزاء) والعناصر اللغوية (جزءان) معًا، أي 40 سؤالًا.', 'النقاط كما في الامتحان: القراءة 1 و 2 خمس نقاط لكل سؤال، القراءة 3 نقطتان ونصف، والعناصر اللغوية نقطة ونصف لكل فجوة. المجموع 105 نقطة.', 'لا يوجد شرح أثناء الامتحان. ابدأ بالجزء الذي تحبه، لكن لا تنسَ أي جزء.', 'عندما ينتهي الوقت تُصحَّح إجاباتك تلقائيًّا.'],
    hoeren: ['ثلاثة أجزاء و 20 سؤالًا، نحو 30 دقيقة.', 'الجزء 1: تسمع كل نص مرة واحدة فقط. الجزآن 2 و 3: تسمع النص مرتين.', 'اقرأ الجمل قبل أن تضغط على زر التشغيل، كما في الامتحان.', 'النقاط: الجزآن 1 و 3 خمس نقاط لكل سؤال، والجزء 2 نقطتان ونصف. المجموع 75 نقطة.'],
    schreiben: ['رسالة واحدة في 30 دقيقة، فيها النقاط الأربع كلها.', 'لا تنسَ المكان والتاريخ والتحية والختام.', 'عند التسليم يصحّح الذكاء الاصطناعي رسالتك بمعايير telc الثلاثة (للمسجَّلين)، وتحصل على درجتك من 45 ومن 100.', 'بعد التصحيح تظهر الرسالة النموذجية.'],
    sprechen: ['20 دقيقة تحضير: اقرأ المهام الثلاث واكتب كلمات مفتاحية (في الامتحان تحضّر مع شريكك).', 'ثم نحو 15 دقيقة كلام: الجزء 1 تعارف، الجزء 2 نقاش عن موضوع، الجزء 3 تخطيط مع الشريك.', 'في النهاية تقيّم نفسك بمعايير telc، فتحصل على درجة تقريبية من 100.']
  },

  teile: [
    // ================================================================== LESEVERSTEHEN TEIL 1
    {
      id: 'l1', modul: 'Leseverstehen', typ: 'ueberschriften', nr: 1, ic: '📖', farbe: 'l', punkteJe: 5,
      name: 'Globalverstehen: Überschriften zuordnen', name_ar: 'الفهم العام: اختيار العنوان المناسب',
      dauer: 'circa 15 Minuten', umfang: '5 Texte · 10 Überschriften', punkte: '25 Punkte (5 je Aufgabe)',
      was: 'تقرأ خمسة نصوص قصيرة من الجريدة (أخبار محلية)، وأمامك عشرة عناوين (a–j). تختار لكل نص العنوان الذي يلخّص فكرته الأساسية. خمسة عناوين لا تناسب أي نص، وكل عنوان يُستخدم مرة واحدة فقط. المطلوب هنا الفهم العام: عمّ يتحدث النص كله؟ لا تحتاج إلى فهم كل كلمة.',
      bewertung: [
        ['Aufgaben 1–5', 'الأسئلة 1–5', 'كل إجابة صحيحة = 5 نقاط.', 25]
      ],
      bewertung_hinweis: 'هذا الجزء يمثّل 25 من 75 نقطة في القراءة، أي ثلث درجة القراءة. خطأ واحد هنا يكلّفك 5 نقاط، فلا تتسرّع.',
      schritte: [
        ['اقرأ العناوين العشرة أولًا', 'ضع خطًّا تحت الكلمة الأهم في كل عنوان: Bibliothek؟ Fahrrad؟ Supermarkt؟ ولاحظ أن هناك عنوانين تقريبًا لكل موضوع.'],
        ['اقرأ النص الأول كاملًا وبسرعة', 'اسأل نفسك: ما الخبر الجديد هنا؟ مَن؟ ماذا؟ غالبًا تكون الفكرة في الجملة الأولى أو الثانية.'],
        ['قارن بين العنوانين المتشابهين', 'العنوان الخاطئ يستعمل غالبًا كلمات من النص، لكنه يقول شيئًا آخر (مثلًا: «تُغلق» بدل «تُفتح»).'],
        ['اكتب الحرف، ثم انتقل', 'إذا لم تكن متأكدًا، اكتب حرفًا مؤقتًا وعد إليه بعد النصوص الأخرى. العناوين المستخدمة تساعدك على الاستبعاد.'],
        ['راجع', 'هل استخدمت كل حرف مرة واحدة فقط؟ هل يلخّص العنوان النص كله، لا جملة واحدة منه؟']
      ],
      zeitplan: [['2 Min.', 'العناوين'], ['10 Min.', 'النصوص'], ['3 Min.', 'المراجعة']],
      fallen: [
        'اختيار عنوان لأنه يحتوي على كلمة من النص: هذا هو الفخ الأشهر في هذا الجزء.',
        'اختيار عنوان يناسب تفصيلًا صغيرًا فقط، لا الفكرة الأساسية.',
        'استخدام العنوان نفسه لنصّين.',
        'قضاء وقت طويل في كلمة صعبة: الفهم العام يكفي هنا.',
        'نسيان أن الوقت (90 دقيقة) مشترك مع القراءة 2 و 3 والعناصر اللغوية.'
      ],
      redemittel: [
        { t: 'Signalwörter für Neues · كلمات تدل على الخبر', r: [['ab sofort / ab dem 1. März', 'ابتداءً من الآن / من أول مارس'], ['jetzt ist es so weit', 'أخيرًا حان الوقت'], ['das soll sich nun ändern', 'هذا سيتغير الآن'], ['gehört der Vergangenheit an', 'أصبح من الماضي']] },
        { t: 'Gegensätze in Überschriften · أضداد في العناوين', r: [['öffnen ↔ schließen', 'يفتح ↔ يغلق'], ['mehr ↔ weniger', 'أكثر ↔ أقل'], ['früher ↔ später', 'أبكر ↔ لاحقًا'], ['kostenlos ↔ teurer', 'مجاني ↔ أغلى']] }
      ],
      aufgabe: {
        anweisung: 'Lesen Sie zuerst die zehn Überschriften. Lesen Sie dann die fünf Texte und entscheiden Sie, welche Überschrift (a–j) am besten zu welchem Text (1–5) passt.\nSie können jede Überschrift nur einmal verwenden. Fünf Überschriften passen nicht.',
        ueberschriften: [
          'Freibäder öffnen in diesem Jahr früher',
          'Einkaufen ohne Schlange an der Kasse',
          'Stadt sucht dringend Erzieherinnen und Erzieher',
          'Mehr Platz für Radfahrer in der Innenstadt',
          'Bibliothek bleibt wegen Umbau drei Monate geschlossen',
          'Heiße Tage: So schützen sich ältere Menschen',
          'Autofahrer müssen mehr für das Parken bezahlen',
          'Am Sonntag in die Bibliothek',
          'Supermärkte bleiben abends länger geöffnet',
          'Deutsch lernen, während die Kinder spielen'
        ],
        items: [
          { nr: 1, l: 'h', text: 'Viele Leserinnen und Leser haben es sich lange gewünscht, jetzt ist es so weit: Ab dem 1. März öffnet die Stadtbibliothek auch am Sonntag, und zwar von 11 bis 17 Uhr. Möglich wird das durch eine neue Regelung des Landes. Ausleihen kann man an diesem Tag nur an den Automaten, denn es arbeiten nur wenige Angestellte. Dafür gibt es ein besonderes Programm: Vorlesestunden für Kinder, Spielenachmittage und ein kleines Café im Lesesaal.',
            ar: 'الفكرة: المكتبة تفتح الآن يوم الأحد أيضًا (h). العنوان e خاطئ: النص لا يتحدث عن إغلاق أو تجديد.' },
          { nr: 2, l: 'd', text: 'Wer in der Innenstadt mit dem Fahrrad unterwegs ist, braucht bisher gute Nerven. Das soll sich nun ändern: Bis zum Herbst baut die Stadt in der Bahnhofstraße und am Marktplatz breite Radwege, die durch kleine Mauern von den Autos getrennt sind. Dafür fällt in der Bahnhofstraße eine Autospur weg. Außerdem entstehen vor dem Bahnhof 300 neue Fahrradparkplätze. Die Stadt hofft, dass dann mehr Menschen das Auto stehen lassen.',
            ar: 'الفكرة: طرق أوسع ومواقف جديدة للدراجات (d). العنوان g خاطئ: النص يذكر السيارات، لكنه لا يتحدث عن رسوم موقف أغلى.' },
          { nr: 3, l: 'j', text: 'Viele Mütter und Väter möchten gern Deutsch lernen, finden aber keine Zeit oder niemanden, der auf ihre Kinder aufpasst. Die Kita „Sonnenschein“ in der Weststadt hat dafür eine Lösung gefunden: Jeden Dienstag- und Donnerstagvormittag findet in einem Raum der Kita ein Deutschkurs für Eltern statt. Die Kinder bleiben in dieser Zeit in ihrer Gruppe. Der Kurs ist kostenlos, eine Anmeldung bei der Kitaleitung ist aber nötig.',
            ar: 'الفكرة: الآباء يتعلمون الألمانية في الحضانة والأطفال في مجموعتهم (j). العنوان c خاطئ: لا أحد يبحث عن مربّين.' },
          { nr: 4, l: 'f', text: 'Der Deutsche Wetterdienst erwartet für die nächsten Tage Temperaturen von über 35 Grad. Besonders für ältere Menschen kann die Hitze gefährlich werden, weil sie oft zu wenig trinken. Ärztinnen und Ärzte empfehlen, mindestens zwei Liter Wasser oder Tee am Tag zu trinken, mittags in der Wohnung zu bleiben und die Fenster erst am Abend zu öffnen. Wer allein lebt, sollte täglich mit Nachbarn oder der Familie telefonieren.',
            ar: 'الفكرة: نصائح لكبار السن في الحر (f). العنوان a خاطئ: النص لا يذكر حمّامات السباحة.' },
          { nr: 5, l: 'b', text: 'Lange Schlangen an der Kasse gehören in einem Supermarkt in der Nordstadt jetzt der Vergangenheit an. Dort können Kundinnen und Kunden ihre Waren seit Montag selbst mit dem Handy scannen und am Ausgang mit Karte bezahlen. Wer keine App hat, kann an vier neuen Selbstbedienungskassen bezahlen. Eine normale Kasse mit Personal bleibt trotzdem geöffnet, vor allem für ältere Kundinnen und Kunden.',
            ar: 'الفكرة: الدفع دون انتظار في طابور (b). العنوان i خاطئ: النص لا يتحدث عن مواعيد الفتح في المساء.' }
        ]
      }
    },

    // ================================================================== LESEVERSTEHEN TEIL 2
    {
      id: 'l2', modul: 'Leseverstehen', typ: 'presse', nr: 2, ic: '📖', farbe: 'l', punkteJe: 5,
      name: 'Detailverstehen: Zeitungstext', name_ar: 'الفهم التفصيلي: نص من جريدة',
      dauer: 'circa 20 Minuten', umfang: '1 Text · 5 Aufgaben', punkte: '25 Punkte (5 je Aufgabe)',
      was: 'تقرأ نصًّا أطول من جريدة أو مجلة (تقرير أو مقابلة)، ثم تجيب عن خمسة أسئلة بالاختيار a أو b أو c. الأسئلة تسير غالبًا بترتيب النص. المطلوب هنا الفهم الدقيق: يجب أن تجد في النص الجملة التي تثبت إجابتك.',
      bewertung: [['Aufgaben 6–10', 'الأسئلة 6–10', 'كل إجابة صحيحة = 5 نقاط.', 25]],
      bewertung_hinweis: 'هذا الجزء أيضًا 25 نقطة. خصّص له الوقت الأطول في القراءة.',
      schritte: [
        ['اقرأ العنوان والأسئلة أولًا', 'العنوان يخبرك بالموضوع، والأسئلة تخبرك بما يجب أن تبحث عنه.'],
        ['اقرأ النص فقرة بعد فقرة', 'بعد كل فقرة انظر: هل يوجد سؤال عنها؟ ضع علامة على الجملة المهمة.'],
        ['قارن الخيارات الثلاثة بالنص بدقة', 'الخيارات الخاطئة تستعمل كلمات من النص، لكن مع تفصيل خاطئ: «zuerst» بدل «später»، أو شخص آخر.'],
        ['انتبه للنفي والكلمات الصغيرة', 'nicht, kein, nur, erst, noch, schon, fast تغيّر المعنى كليًّا.'],
        ['راجع', 'هل لكل إجابة جملة في النص تثبتها؟']
      ],
      zeitplan: [['3 Min.', 'العنوان والأسئلة'], ['14 Min.', 'القراءة والحل'], ['3 Min.', 'المراجعة']],
      fallen: [
        'الإجابة من معلوماتك العامة لا من النص.',
        'الخيار الذي يكرّر كلمات النص حرفيًّا ليس دائمًا الصحيح.',
        'الخلط بين ما كان في الماضي وما هو الآن أو ما هو مخطط للمستقبل.',
        'إهمال كلمات مثل erst (لم … إلا) و nur (فقط) و fast (تقريبًا).'
      ],
      redemittel: [
        { t: 'Zeit und Reihenfolge · الزمن والترتيب', r: [['zuerst … später …', 'في البداية … لاحقًا …'], ['erst nach drei Jahren', 'لم … إلا بعد ثلاث سنوات'], ['inzwischen', 'في هذه الأثناء / الآن'], ['in Zukunft / demnächst', 'في المستقبل / قريبًا']] },
        { t: 'Gründe und Folgen · الأسباب والنتائج', r: [['weil / da / denn', 'لأن'], ['deshalb / deswegen', 'لذلك'], ['trotzdem', 'رغم ذلك'], ['damit / um … zu', 'لكي']] }
      ],
      aufgabe: {
        anweisung: 'Lesen Sie den Text und die Aufgaben 6–10. Welche Lösung (a, b oder c) ist jeweils richtig?',
        texte: [{
          quelle: 'Leipziger Stadtanzeiger · Menschen in unserer Stadt',
          titel: 'Vom Nil an die Pleiße',
          unter: 'Samira Hassan aus Alexandria serviert in der Südvorstadt ägyptisches Frühstück – und hat schon viele Stammgäste.',
          text: 'Wer an einem Samstagmorgen am Café „Nilblau“ vorbeigeht, riecht es sofort: frisch gebackenes Brot, Bohnen mit Kreuzkümmel und starker Kaffee. Hinter der Theke steht Samira Hassan, 34 Jahre alt, und lacht: „Viele Gäste fragen mich, was das für ein Geruch ist. Dann gebe ich ihnen erst einmal etwas zum Probieren.“\n' +
            'Nach Leipzig kam Samira vor zehn Jahren, um an der Universität Wirtschaft zu studieren. Neben dem Studium arbeitete sie in einem Hotel an der Rezeption. „Dort habe ich gelernt, wie wichtig es ist, dass sich Gäste willkommen fühlen“, erzählt sie. Ein eigenes Café war damals aber noch kein Plan.\n' +
            'Die Idee kam erst später, als Samira für ihre Freunde zum Geburtstag ein ägyptisches Frühstück kochte. „Alle waren begeistert und sagten: Das musst du verkaufen!“ Der Weg dahin war allerdings nicht leicht. Einen passenden Raum fand sie schnell, doch die Bank wollte ihr zuerst keinen Kredit geben. „Ich musste meinen Plan dreimal neu schreiben“, sagt sie. Erst mit der Hilfe einer Beratungsstelle für Gründerinnen klappte es schließlich.\n' +
            'Seit zwei Jahren gibt es das „Nilblau“ nun. Auf der Karte stehen Ful, also gekochte Bohnen, Taamia – die ägyptische Variante der Falafel – und Fladenbrot. Wer es lieber deutsch mag, bekommt aber auch Brötchen mit Käse und Marmelade. Am Wochenende hilft Samiras Bruder Karim in der Küche, unter der Woche arbeitet sie mit zwei Studentinnen zusammen.\n' +
            'Besonders beliebt ist das Frühstücksbuffet am Sonntag. Es beginnt um 9 Uhr, und weil das Café nur 30 Plätze hat, sollte man vorher einen Tisch reservieren. „Ohne Reservierung hat man am Sonntag leider kaum eine Chance“, sagt Samira.\n' +
            'Ein zweites Café möchte sie nicht eröffnen. „Ich will lieber hier jeden Gast kennen“, sagt sie. Aber sie hat einen neuen Plan: Ab dem Frühjahr will sie einmal im Monat Kochkurse anbieten. „Dann können die Leute auch zu Hause ägyptisch kochen – und kommen trotzdem wieder zu mir.“',
          items: [
            { nr: 6, t: 'Samira kam nach Leipzig, um …', o: ['in einem Hotel zu arbeiten.', 'an der Universität zu studieren.', 'ein Café zu eröffnen.'], l: 1, ar: '„kam … vor zehn Jahren, um an der Universität Wirtschaft zu studieren“. العمل في الفندق كان بجانب الدراسة، والمقهى جاء لاحقًا.' },
            { nr: 7, t: 'Am Anfang war es schwierig, weil …', o: ['die Bank ihr zuerst kein Geld leihen wollte.', 'sie keinen passenden Raum gefunden hat.', 'ihre Freunde die Idee nicht gut fanden.'], l: 0, ar: '„die Bank wollte ihr zuerst keinen Kredit geben“. الغرفة وجدتها بسرعة، والأصدقاء كانوا متحمسين.' },
            { nr: 8, t: 'Im Café „Nilblau“ …', o: ['gibt es nur ägyptische Speisen.', 'kann man ägyptisch und deutsch frühstücken.', 'kocht Samira jeden Tag allein.'], l: 1, ar: '„Wer es lieber deutsch mag, bekommt aber auch Brötchen …“. وهي لا تعمل وحدها: أخوها وطالبتان يساعدونها.' },
            { nr: 9, t: 'Wer am Sonntag frühstücken möchte, …', o: ['sollte vorher einen Tisch reservieren.', 'muss vor 9 Uhr kommen.', 'bekommt einen günstigeren Preis.'], l: 0, ar: '„sollte man vorher einen Tisch reservieren“. البوفيه يبدأ في التاسعة، لا قبلها.' },
            { nr: 10, t: 'In Zukunft möchte Samira …', o: ['ein zweites Café eröffnen.', 'nach Alexandria zurückgehen.', 'Kochkurse anbieten.'], l: 2, ar: '„Ab dem Frühjahr will sie einmal im Monat Kochkurse anbieten“. ومقهى ثانٍ لا تريده: „möchte sie nicht eröffnen“.' }
          ]
        }]
      }
    },

    // ================================================================== LESEVERSTEHEN TEIL 3
    {
      id: 'l3', modul: 'Leseverstehen', typ: 'anzeigen', nr: 3, ic: '📖', farbe: 'l', punkteJe: 2.5,
      name: 'Selektives Verstehen: Anzeigen', name_ar: 'الفهم الانتقائي: الإعلانات',
      dauer: 'circa 20 Minuten', umfang: '10 Situationen · 12 Anzeigen', punkte: '25 Punkte (2,5 je Aufgabe)',
      was: 'أمامك عشرة مواقف (11–20): أشخاص يبحثون عن شيء محدد، واثنا عشر إعلانًا (a–l). تختار لكل موقف الإعلان المناسب. كل إعلان يُستخدم مرة واحدة فقط. وقد لا يناسب موقفًا ما أي إعلان، فتكتب x. المطلوب هنا البحث السريع عن معلومة محددة، لا قراءة كل كلمة.',
      bewertung: [['Aufgaben 11–20', 'الأسئلة 11–20', 'كل إجابة صحيحة = 2,5 نقطة.', 25]],
      bewertung_hinweis: 'في الامتحان الحقيقي قد يكون x صحيحًا لأكثر من موقف. في هذا النموذج x صحيح لموقف واحد.',
      schritte: [
        ['اقرأ المواقف العشرة وضع خطًّا تحت الشروط', 'مَن؟ ماذا يريد بالضبط؟ متى؟ (مساءً، في نهاية الأسبوع) لمن؟ (للأطفال، لكبار السن)'],
        ['مرّ على الإعلانات بسرعة', 'اكتب بجانب كل إعلان كلمة واحدة: «سباحة»، «حاسوب»، «عمل» …'],
        ['اربط الموقف بالإعلان وتحقق من كل الشروط', 'إعلان عن السباحة للرضّع لا يناسب طفلة عمرها ثماني سنوات. شرط واحد خاطئ = إعلان خاطئ.'],
        ['استعمل x بحذر', 'اكتب x فقط إذا لم يحقق أي إعلان كل الشروط.'],
        ['راجع', 'هل استخدمت كل حرف مرة واحدة فقط؟']
      ],
      zeitplan: [['5 Min.', 'المواقف'], ['12 Min.', 'الإعلانات والحل'], ['3 Min.', 'المراجعة']],
      fallen: [
        'إعلان يناسب الموضوع لكن لا يناسب الوقت (صباحًا بدل مساءً) أو الفئة (للأطفال بدل الكبار).',
        'كتابة x بسرعة لأنك لم تجد الإعلان فورًا.',
        'استخدام الإعلان نفسه مرتين.',
        'قراءة كل إعلان كلمة كلمة: هذا يضيّع وقتك.'
      ],
      redemittel: [
        { t: 'Wörter in Anzeigen · كلمات الإعلانات', r: [['für Anfänger / Einsteiger', 'للمبتدئين'], ['für Berufstätige', 'للعاملين'], ['ab 5 Jahren', 'من سن خمس سنوات'], ['Aushilfe gesucht', 'مطلوب عامل مساعد'], ['gebraucht / neuwertig', 'مستعمل / شبه جديد'], ['Abholung kostenlos', 'الاستلام مجانًا']] }
      ],
      aufgabe: {
        anweisung: 'Lesen Sie die Situationen 11–20 und die Anzeigen a–l. Finden Sie für jede Situation die passende Anzeige. Sie können jede Anzeige nur einmal verwenden.\nEs ist möglich, dass es für eine Situation keine passende Anzeige gibt. Markieren Sie in diesem Fall x.',
        buchstaben: 'abcdefghijkl', keine: 'x',
        items: [
          { nr: 11, t: 'Ihre Nachbarin sucht für ihre achtjährige Tochter einen Schwimmkurs am Wochenende.', l: 'd', ar: 'd: دورات للأطفال من 5 سنوات، السبت والأحد. h خاطئ: للرضّع حتى سنة واحدة.' },
          { nr: 12, t: 'Ein Freund möchte nach der Arbeit einen Computerkurs für Anfänger machen.', l: 'f', ar: 'f: „für Einsteiger“ يوم الثلاثاء من 18 إلى 20، أي بعد العمل.' },
          { nr: 13, t: 'Sie suchen ein günstiges gebrauchtes Fahrrad für Ihren Sohn.', l: 'j', ar: 'j: سوق الدراجات المستعملة، وفيه دراجات للأطفال.' },
          { nr: 14, t: 'Ihr Kollege möchte sein Englisch für den Beruf verbessern.', l: 'l', ar: 'l: الإنجليزية للعمل للعاملين في المساء. a خاطئ: هو للأطفال.' },
          { nr: 15, t: 'Sie möchten am Samstagabend mit Freunden tanzen gehen.', l: 'i', ar: 'i: حفلة سالسا يوم السبت من الساعة 21.' },
          { nr: 16, t: 'Ihre Schwester sucht eine Wohnung mit Balkon in der Nähe der Universität.', l: 'x', ar: 'لا يوجد إعلان مناسب: e غرفة في سكن مشترك، بلا شرفة، وفي وسط المدينة. لذلك x.' },
          { nr: 17, t: 'Sie möchten Ihr altes Sofa loswerden, haben aber kein Auto.', l: 'k', ar: 'k: هيئة النظافة تأخذ الأثاث القديم من البيت مجانًا.' },
          { nr: 18, t: 'Ein Bekannter studiert und sucht einen Job für Samstag und Sonntag.', l: 'g', ar: 'g: المخبز يبحث عن مساعد للسبت والأحد (Minijob).' },
          { nr: 19, t: 'Ihr Auto muss in die Werkstatt, aber unter der Woche haben Sie keine Zeit.', l: 'c', ar: 'c: الورشة مفتوحة أيضًا يوم السبت من 8 إلى 14.' },
          { nr: 20, t: 'Ihre Mutter ist 68 und möchte in einer Gruppe Sport machen.', l: 'b', ar: 'b: رياضة خفيفة لكبار السن في مجموعة، كل اثنين.' }
        ],
        anzeigen: [
          { b: 'a', titel: 'Englisch mit Spaß!', text: 'Spielerisch Englisch lernen für Kinder von 6 bis 10 Jahren. Lieder, Spiele, kleine Theaterstücke. Mittwochs 15–16 Uhr im Familienzentrum.' },
          { b: 'b', titel: 'TSV Grünwald – Fit ab 60', text: 'Sanfte Gymnastik in der Gruppe für Seniorinnen und Senioren. Jeden Montag 10–11 Uhr, Turnhalle Lindenstraße. Kommen Sie einfach vorbei!' },
          { b: 'c', titel: 'Autowerkstatt Kraus', text: 'Reparatur aller Marken, Ölwechsel, Reifenservice. Mo–Fr 7–18 Uhr, jetzt auch samstags 8–14 Uhr. Termin unter 0341 22 87 10.' },
          { b: 'd', titel: 'Schwimmschule Delfin', text: 'Schwimmkurse für Kinder ab 5 Jahren. Kleine Gruppen, erfahrene Trainer. Kurse samstags und sonntags vormittags. Jetzt anmelden!' },
          { b: 'e', titel: 'WG-Zimmer frei', text: 'Helles Zimmer (14 m²) in netter Dreier-WG im Stadtzentrum, ab sofort, 380 € warm. Kein Balkon, aber Dachterrasse fürs ganze Haus.' },
          { b: 'f', titel: 'Volkshochschule: Computer für Einsteiger', text: 'E-Mails schreiben, im Internet suchen, Fotos speichern. Ohne Vorkenntnisse. 8 Abende, dienstags 18–20 Uhr. Anmeldung online.' },
          { b: 'g', titel: 'Bäckerei Sonnenkorn sucht Aushilfe', text: 'Für den Verkauf am Samstag und Sonntag (6–12 Uhr) suchen wir freundliche Aushilfen auf Minijob-Basis. Gern auch Studierende.' },
          { b: 'h', titel: 'Babyschwimmen', text: 'Wassergewöhnung für Babys von 3 bis 12 Monaten mit Mama oder Papa. Freitags 9.30 Uhr im Hallenbad Süd.' },
          { b: 'i', titel: 'Salsa-Nacht im Kulturzentrum', text: 'Samstag ab 21 Uhr: Latin-Musik mit DJ Carlos, um 20 Uhr kostenloser Schnupperkurs für alle. Eintritt 8 €.' },
          { b: 'j', titel: 'Fahrradbörse im Gemeindezentrum', text: 'Gebrauchte Fahrräder für Kinder und Erwachsene günstig kaufen und verkaufen. Samstag 10–14 Uhr. Mit kostenlosem Sicherheitscheck.' },
          { b: 'k', titel: 'Stadtreinigung: Sperrmüll', text: 'Alte Möbel? Wir holen sie kostenlos vor Ihrem Haus ab. Termin einfach online oder telefonisch vereinbaren.' },
          { b: 'l', titel: 'Business English am Abend', text: 'Englisch für Berufstätige: Telefonieren, E-Mails, Präsentationen. Donnerstags 18.30–20 Uhr, Sprachschule Lingua.' }
        ]
      }
    },

    // ================================================================== SPRACHBAUSTEINE TEIL 1
    {
      id: 'sb1', modul: 'Sprachbausteine', typ: 'luecke', nr: 1, ic: '🧩', farbe: 'l', punkteJe: 1.5,
      name: 'Grammatik im Brief: a, b oder c', name_ar: 'القواعد في رسالة: اختر a أو b أو c',
      dauer: 'circa 15 Minuten', umfang: '1 Brief · 10 Lücken', punkte: '15 Punkte (1,5 je Lücke)',
      was: 'تقرأ رسالة أو بريدًا إلكترونيًّا فيه عشر فجوات (21–30). لكل فجوة ثلاثة اختيارات (a, b, c)، وواحد فقط صحيح. هذا الجزء يختبر القواعد: أدوات الربط، الضمائر، أدوات التعريف، حروف الجر، تصريف الأفعال، ترتيب الجملة. Sprachbausteine موجودة في telc فقط، لا في امتحان جوته.',
      bewertung: [['Lücken 21–30', 'الفجوات 21–30', 'كل إجابة صحيحة = 1,5 نقطة.', 15]],
      bewertung_hinweis: 'الجزآن معًا 30 نقطة. هذه نقاط سهلة نسبيًّا إذا عرفت القواعد الأساسية، فلا تتركها.',
      schritte: [
        ['اقرأ الرسالة كلها مرة واحدة', 'لمن تُكتب؟ ما الموضوع؟ هذا يساعدك على فهم السياق.'],
        ['اقرأ الجملة كاملة حول الفجوة', 'لا تكتفِ بالكلمة التي قبل الفجوة. انظر أين الفعل: في آخر الجملة؟ إذن تحتاج أداة جملة فرعية (weil, dass, wenn).'],
        ['اسأل السؤال المناسب', 'أداة ربط؟ ← هل الفعل في المكان الثاني أم الأخير؟ أداة تعريف؟ ← مذكر أم مؤنث؟ Akkusativ أم Dativ؟ حرف جر؟ ← أي فعل أو اسم قبله؟'],
        ['جرّب الخيار في الجملة', 'اقرأ الجملة مع الخيار بصوت منخفض في رأسك. أي خيار يبدو طبيعيًّا؟'],
        ['راجع', 'هل اخترت لكل فجوة؟ لا يوجد خصم على الخطأ، فلا تترك فجوة فارغة.']
      ],
      zeitplan: [['2 Min.', 'قراءة الرسالة'], ['11 Min.', 'الفجوات'], ['2 Min.', 'المراجعة']],
      fallen: [
        'اختيار weil بدل deshalb أو العكس دون النظر إلى مكان الفعل.',
        'نسيان أن sich freuen + auf = لشيء سيحدث، و über = لشيء حدث أو موجود.',
        'أدوات الجملة الموصولة: der / den / dem تتغير حسب دور الكلمة داخل الجملة الموصولة، لا حسب الجملة الرئيسية.',
        'ترك فجوة فارغة.'
      ],
      redemittel: [
        { t: 'Verb am Ende · الفعل في الآخر', r: [['…, weil ich arbeiten muss.', '… لأنني يجب أن أعمل.'], ['…, dass Sie mich einladen.', '… أنكم تدعونني.'], ['Wenn Sie Hilfe brauchen, …', 'إذا احتجتم إلى مساعدة، …']] },
        { t: 'Verb auf Position 2 · الفعل في المكان الثاني', r: [['…, deshalb komme ich später.', '… لذلك سآتي متأخرًا.'], ['…, aber er versteht schon viel.', '… لكنه يفهم الكثير.'], ['…, trotzdem komme ich.', '… ومع ذلك سآتي.']] },
        { t: 'Verben mit Präposition · أفعال مع حروف جر', r: [['sich freuen auf + Akk.', 'يتطلع إلى'], ['sich freuen über + Akk.', 'يفرح بـ'], ['denken an + Akk.', 'يفكر في'], ['teilnehmen an + Dat.', 'يشارك في']] }
      ],
      aufgabe: {
        anweisung: 'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort (a, b oder c) in die Lücken 21–30 passt.',
        brief: true,
        text: 'Liebe Frau Bauer,\nvielen Dank für Ihre E-Mail. Ich freue mich sehr, {{21}} Sie mich zu Ihrem Sommerfest einladen. Leider kann ich erst gegen 18 Uhr kommen, {{22}} ich am Samstag bis 17 Uhr arbeiten muss. Ich hoffe, das ist kein Problem.\nGern bringe ich etwas zu essen mit. Meine Frau macht einen ägyptischen Reispudding, {{23}} bei uns zu Hause alle lieben. Soll ich auch Getränke mitbringen? Oder {{24}} Sie schon genug?\nAußerdem möchte ich Sie etwas fragen: Darf ich meinen Bruder mitbringen? Er besucht {{25}} gerade für zwei Wochen und kennt hier noch niemanden. Er spricht noch nicht so gut Deutsch, {{26}} er versteht schon viel.\nIch habe auch noch eine Frage zum Weg: Fährt am Samstagabend ein Bus in die Nähe {{27}} Hauses? Sonst nehmen wir ein Taxi.\n{{28}} Sie Hilfe beim Aufbauen brauchen, sagen Sie mir bitte Bescheid. Ich komme dann gern {{29}}.\nIch freue mich schon {{30}} das Fest!\nViele Grüße\nAhmed Fathy',
        items: [
          { nr: 21, o: ['ob', 'dass', 'wenn'], l: 1, ar: '„Ich freue mich, dass …“: أفرح أنكم تدعونني. ob = هل (للسؤال غير المباشر).' },
          { nr: 22, o: ['deshalb', 'trotzdem', 'weil'], l: 2, ar: 'الفعل muss في آخر الجملة ← نحتاج أداة جملة فرعية: weil. deshalb و trotzdem يأتي بعدهما الفعل مباشرة.' },
          { nr: 23, o: ['den', 'der', 'dem'], l: 0, ar: 'der Reispudding (مذكر). داخل الجملة الموصولة: alle lieben ihn ← Akkusativ ← den.' },
          { nr: 24, o: ['hat', 'haben', 'habt'], l: 1, ar: 'Sie (حضرتك) ← haben.' },
          { nr: 25, o: ['unser', 'unserem', 'uns'], l: 2, ar: 'besuchen + Akkusativ: Er besucht uns. unser و unserem أدوات ملكية تحتاج اسمًا بعدها.' },
          { nr: 26, o: ['denn', 'aber', 'oder'], l: 1, ar: 'تضاد: لا يتكلم جيدًا، لكنه يفهم كثيرًا ← aber.' },
          { nr: 27, o: ['Ihres', 'Ihrem', 'Ihren'], l: 0, ar: 'in der Nähe + Genitiv: in die Nähe Ihres Hauses (das Haus ← des Hauses ← Ihres Hauses).' },
          { nr: 28, o: ['Ob', 'Als', 'Wenn'], l: 2, ar: 'شرط في المستقبل: Wenn = إذا. Als للماضي مرة واحدة فقط.' },
          { nr: 29, o: ['frühere', 'früher', 'früheren'], l: 1, ar: 'بعد الفعل komme نحتاج ظرفًا بلا نهاية: früher = أبكر. frühere/früheren صفات قبل اسم.' },
          { nr: 30, o: ['über', 'für', 'auf'], l: 2, ar: 'الحفلة في المستقبل ← sich freuen auf. sich freuen über لشيء حدث أو موجود الآن.' }
        ]
      }
    },

    // ================================================================== SPRACHBAUSTEINE TEIL 2
    {
      id: 'sb2', modul: 'Sprachbausteine', typ: 'luecke', nr: 2, ic: '🧩', farbe: 'l', punkteJe: 1.5,
      name: 'Wortschatz im Text: Wörter a–o', name_ar: 'المفردات في نص: كلمات من القائمة a–o',
      dauer: 'circa 15 Minuten', umfang: '1 Text · 10 Lücken · 15 Wörter', punkte: '15 Punkte (1,5 je Lücke)',
      was: 'تقرأ نصًّا فيه عشر فجوات (31–40)، وأمامك قائمة فيها 15 كلمة (a–o). تختار لكل فجوة كلمة واحدة. كل كلمة تُستخدم مرة واحدة فقط، وتبقى خمس كلمات لا تُستخدم. هنا تحتاج إلى المفردات وإلى القواعد معًا: هل تحتاج الفجوة فعلًا؟ اسمًا؟ أداة ربط؟ حرف جر؟',
      bewertung: [['Lücken 31–40', 'الفجوات 31–40', 'كل إجابة صحيحة = 1,5 نقطة.', 15]],
      bewertung_hinweis: 'ابدأ بالفجوات السهلة. كل كلمة تستخدمها تقلّل الاختيارات للفجوات الصعبة.',
      schritte: [
        ['اقرأ النص كله أولًا', 'افهم الموضوع قبل أن تملأ أي فجوة.'],
        ['صنّف الكلمات الخمس عشرة', 'اكتب بجانب كل كلمة: فعل؟ أداة ربط؟ حرف جر؟ ضمير؟ هذا يسرّع الحل كثيرًا.'],
        ['لكل فجوة: ما نوع الكلمة المطلوبة؟', 'إذا كان الفعل في آخر الجملة ← أداة جملة فرعية. إذا لم يكن في الجملة فعل ← تحتاج فعلًا.'],
        ['ابدأ بالأسهل', 'اكتب الكلمات التي أنت متأكد منها، ثم عد إلى الباقي.'],
        ['اقرأ النص كاملًا مع إجاباتك', 'هل يبدو كل شيء طبيعيًّا؟ هل استخدمت كل كلمة مرة واحدة فقط؟']
      ],
      zeitplan: [['2 Min.', 'قراءة النص'], ['3 Min.', 'تصنيف الكلمات'], ['8 Min.', 'الفجوات'], ['2 Min.', 'المراجعة']],
      fallen: [
        'وضع كلمة صحيحة المعنى لكن خاطئة القواعد (مثلًا: weil بدل obwohl، أو kann بدل muss).',
        'استخدام الكلمة نفسها مرتين.',
        'نسيان الكلمات الصغيرة الثابتة: jeden ersten Samstag im Monat، sowohl … als auch.',
        'عدم قراءة الجملة التي بعد الفجوة.'
      ],
      redemittel: [
        { t: 'Feste Verbindungen · تعبيرات ثابتة', r: [['sowohl … als auch …', 'كلٌّ من … و …'], ['jeden ersten Samstag im Monat', 'أول سبت من كل شهر'], ['jemandem dabei helfen, etwas zu tun', 'يساعد شخصًا في فعل شيء'], ['Geld in eine Kasse werfen', 'يضع نقودًا في صندوق']] }
      ],
      aufgabe: {
        anweisung: 'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort (a–o) in die Lücken 31–40 passt.\nSie können jedes Wort im Kasten nur einmal verwenden. Nicht alle Wörter passen in den Text.',
        woerter: ['als', 'dabei', 'deshalb', 'die', 'gibt', 'hat', 'im', 'muss', 'nehmen', 'obwohl', 'sein', 'seit', 'weil', 'werfen', 'wie'],
        text: 'Kaputt? Nicht wegwerfen!\nKaputte Toaster, Lampen oder Fahrräder landen oft im Müll, {{31}} man sie mit wenig Aufwand reparieren könnte. Im Repair-Café im Stadtteilzentrum ist das anders. Hier treffen sich jeden ersten Samstag {{32}} Monat Menschen, die gern etwas reparieren. Sie helfen Besucherinnen und Besuchern {{33}}, ihre Geräte wieder in Ordnung zu bringen. Werkzeug und Ersatzteile {{34}} es vor Ort. Die Hilfe ist kostenlos, man kann aber gern etwas Geld in eine Kasse {{35}}. Davon kauft das Team neues Werkzeug.\n„Viele Leute wissen gar nicht, {{36}} einfach manche Reparaturen sind“, sagt Organisator Jens Möller. „Oft ist nur ein Kabel locker.“ Wer {{37}} eigenes Gerät mitbringt, sollte aber Geduld haben: An manchen Tagen {{38}} man eine Stunde warten. Das Café ist sowohl bei Studierenden {{39}} auch bei älteren Menschen beliebt. Und während man wartet, gibt es Kaffee und Kuchen, {{40}} natürlich auch nichts kosten.',
        items: [
          { nr: 31, l: 'j', ar: 'obwohl = رغم أن: تُرمى الأشياء رغم أنه يمكن إصلاحها. weil لا يناسب المعنى.' },
          { nr: 32, l: 'g', ar: 'تعبير ثابت: jeden ersten Samstag im Monat = أول سبت من كل شهر.' },
          { nr: 33, l: 'b', ar: 'jemandem dabei helfen, etwas zu tun: dabei تشير إلى الجملة التي بعدها (zu bringen).' },
          { nr: 34, l: 'e', ar: 'es gibt + Akkusativ: Werkzeug und Ersatzteile gibt es vor Ort.' },
          { nr: 35, l: 'n', ar: 'Geld in eine Kasse werfen = يضع نقودًا في الصندوق. يجب أن يأتي مصدر بعد kann.' },
          { nr: 36, l: 'o', ar: 'wissen, wie einfach … = يعرفون كم هي سهلة. wie + صفة.' },
          { nr: 37, l: 'k', ar: 'Wer sein eigenes Gerät mitbringt: أداة ملكية لـ wer (مذكر) ← sein.' },
          { nr: 38, l: 'h', ar: 'muss man … warten = يجب أن ينتظر المرء. hat لا يصح مع مصدر هنا.' },
          { nr: 39, l: 'a', ar: 'sowohl … als auch = كلٌّ من … و …' },
          { nr: 40, l: 'd', ar: 'جملة موصولة: Kaffee und Kuchen (جمع) ← die … nichts kosten.' }
        ]
      }
    }
  ],
  modelle: {}
};
