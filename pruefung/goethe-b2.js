/* Hannover Sprachakademie – Prüfungstraining Goethe-Zertifikat B2, 13.12.2026
   Eigene Aufgaben im Prüfungsformat (nachempfunden, nicht kopiert; Format geprüft am offiziellen Modellsatz).
   Engine: assets/pruefung.js · Teil-Dateien: goethe-b2.js (Lesen), goethe-b2-hoeren.js, goethe-b2-schreiben-sprechen.js, goethe-b2-modell2/3/4.js */
window.HA_PRUEFUNG = {
  id: 'goethe-b2',
  titel: 'Goethe-Zertifikat B2',
  band: 'Prüfungstraining Goethe-Zertifikat B2',
  zurueck: 'pruefungen.html#b2',
  hinweis_ar: 'كل المهام هنا من تأليف الأكاديمية على نمط امتحان Goethe-Zertifikat B2، وليست أسئلة امتحان رسمية. النموذج الرسمي (Modellsatz) متاح مجانًا على موقع معهد جوته.',
  voll_ar: 'جرّب كل وحدة كاملة كما في الامتحان: بوقت محدد ودون شرح أثناء الحل. لكل وحدة 100 نقطة، وتنجح فيها إذا حصلت على 60 نقطة على الأقل. يمكنك أن تؤدي الوحدات معًا أو كلًّا منها وحدها.',
  vorbereitung_ar: 'في امتحان جوته B2 لديك 15 دقيقة تحضير للجزأين معًا، وتحضّر وحدك. يجوز أن تكتب ملاحظات، لكن في الامتحان تتكلم بحرية. القاموس غير مسموح.',
  aussprache: 16,
  ueberblick: {
    ar: 'امتحان Goethe-Zertifikat B2 من معهد جوته يتكوّن من أربع وحدات (Module): القراءة والاستماع والكتابة والمحادثة. يمكنك أن تؤديها معًا في يوم واحد أو كلًّا منها وحدها. لكل وحدة 100 نقطة، وتنجح فيها إذا حصلت على 60 نقطة على الأقل، وتحصل على شهادة لكل وحدة تنجح فيها. القواميس والهواتف غير مسموحة في الامتحان كله.',
    module: [
      { de: 'Lesen', ar: 'القراءة', zeit: '65 Min.', teile: '5 Teile · 30 Aufgaben' },
      { de: 'Hören', ar: 'الاستماع', zeit: 'ca. 40 Min.', teile: '4 Teile · 30 Aufgaben' },
      { de: 'Schreiben', ar: 'الكتابة', zeit: '75 Min.', teile: '2 Teile · Forumsbeitrag + Nachricht' },
      { de: 'Sprechen', ar: 'المحادثة', zeit: '15 Min. Vorbereitung + ca. 15 Min.', teile: '2 Teile · Vortrag + Diskussion (zu zweit)' }
    ],
    skala: [['100–90', 'sehr gut'], ['89–80', 'gut'], ['79–70', 'befriedigend'], ['69–60', 'ausreichend'], ['59–0', 'nicht bestanden']]
  },
  module: [
    { m: 'Lesen', ar: 'القراءة', ic: '📖', teile: [['l1', 'Teil 1', 'Personen zuordnen'], ['l2', 'Teil 2', 'Sätze in Lücken'], ['l3', 'Teil 3', 'Zeitungsartikel · a/b/c'], ['l4', 'Teil 4', 'Meinungen zuordnen'], ['l5', 'Teil 5', 'Paragrafen · Überschriften']] },
    { m: 'Hören', ar: 'الاستماع', ic: '🎧', teile: [['h1', 'Teil 1', 'Alltagsgespräche · 1×'], ['h2', 'Teil 2', 'Radiointerview · 2×'], ['h3', 'Teil 3', 'Diskussion · wer sagt was? · 1×'], ['h4', 'Teil 4', 'Vortrag · 2×']] },
    { m: 'Schreiben', ar: 'الكتابة', ic: '✍️', teile: [['s1', 'Teil 1', 'Forumsbeitrag · 150 Wörter'], ['s2', 'Teil 2', 'Formelle Nachricht · 100 Wörter']] },
    { m: 'Sprechen', ar: 'المحادثة', ic: '🗣️', teile: [['sp1', 'Teil 1', 'Vortrag halten'], ['sp2', 'Teil 2', 'Diskussion']] }
  ],
  voll: {
    lesen: { m: 'Lesen', ar: 'القراءة', ic: '📖', min: 65, ids: ['l1', 'l2', 'l3', 'l4', 'l5'] },
    hoeren: { m: 'Hören', ar: 'الاستماع', ic: '🎧', min: 40, ids: ['h1', 'h2', 'h3', 'h4'] },
    schreiben: { m: 'Schreiben', ar: 'الكتابة', ic: '✍️', min: 75, ids: ['s1', 's2'] },
    sprechen: { m: 'Sprechen', ar: 'المحادثة', ic: '🗣️', min: 15, vorb: 15, ids: ['sp1', 'sp2'] }
  },
  vollOrdnung: ['lesen', 'hoeren', 'schreiben', 'sprechen'],
  regeln: {
    lesen: ['لديك 65 دقيقة للأجزاء الخمسة (30 سؤالًا). يمكنك أن تبدأ بأي جزء.', 'لكل سؤال الوزن نفسه، وتُحوَّل إجاباتك الصحيحة إلى درجة من 100.', 'لا يوجد شرح أثناء الامتحان. عندما ينتهي الوقت تُصحَّح إجاباتك تلقائيًّا.', 'تنجح إذا حصلت على 60 من 100 (18 إجابة صحيحة من 30).'],
    hoeren: ['أربعة أجزاء و30 سؤالًا، نحو 40 دقيقة.', 'الجزآن 1 و3: تسمع كل نص مرة واحدة فقط. الجزآن 2 و4: تسمع النص مرتين.', 'اقرأ الأسئلة قبل أن تضغط على زر التشغيل، كما في الامتحان (90 ثانية في الأجزاء 2 و3 و4).', 'تنجح إذا حصلت على 60 من 100 (18 إجابة صحيحة من 30).'],
    schreiben: ['مهمتان في 75 دقيقة: مساهمة في منتدى (نحو 50 دقيقة، 150 كلمة على الأقل)، ثم رسالة رسمية (نحو 25 دقيقة، 100 كلمة على الأقل).', 'الجزء 1 = 60 نقطة، والجزء 2 = 40 نقطة.', 'عند التسليم يصحّح الذكاء الاصطناعي النصين بمعايير جوته الأربعة (للمسجَّلين)، وتحصل على درجتك من 100.', 'بعد التصحيح تظهر النصوص النموذجية.'],
    sprechen: ['15 دقيقة تحضير للجزأين: اختر موضوع العرض، واكتب كلمات مفتاحية، واقرأ سؤال النقاش.', 'ثم نحو 15 دقيقة كلام مع شريك: الجزء 1 عرضك (نحو 4 دقائق) وأسئلة قصيرة، الجزء 2 نقاش (نحو 5 دقائق).', 'في النهاية تقيّم نفسك بمعايير الامتحان، فتحصل على درجة تقريبية من 100.']
  },
  teile: [],
  modelle: {}
};

(window.HA_PRUEFUNG.teile).push(
  // ================================================================== LESEN TEIL 1
  {
    id: 'l1', modul: 'Lesen', typ: 'personen', nr: 1, ic: '📖', farbe: 'l', minuten: 18,
    name: 'Einstellungen und Haltungen verstehen', name_ar: 'فهم المواقف والآراء: من قال ماذا؟',
    dauer: 'circa 18 Minuten', umfang: '4 Texte · 9 Aussagen', punkte: '9 von 30 Aufgaben',
    was: 'تقرأ أربعة نصوص قصيرة من منتدى على الإنترنت، كتبها أربعة أشخاص (a–d) عن موضوع واحد، مثل التعلّم أو السفر أو العمل. ثم تقرأ تسع عبارات (1–9)، وتقرّر لكل عبارة: على أي شخص تنطبق؟ يمكن أن تختار الشخص نفسه عدة مرات، وفي البداية مثال محلول. المطلوب أن تفهم موقف كل شخص وتجربته، لا كلمات منفردة.',
    bewertung: [['Aufgaben 1–9', 'الأسئلة 1–9', 'كل إجابة صحيحة = نقطة واحدة من 30 (أي نحو 3,3 من 100).', 9]],
    bewertung_hinweis: 'أسئلة القراءة الثلاثون لها الوزن نفسه. هذا الجزء فيه أكبر عدد من الأسئلة (9)، فلا تتركه للنهاية.',
    schritte: [
      ['اقرأ العبارات التسع أولًا', 'ضع خطًّا تحت الكلمة المهمة في كل عبارة: Geld؟ Arbeitgeber؟ Familie؟ Prüfung؟ هذا ما تبحث عنه في النصوص.'],
      ['اقرأ النص الأول كاملًا', 'بعد القراءة ارجع إلى العبارات: أيها تنطبق على هذا الشخص؟ اكتب الحرف بالقلم الرصاص في ذهنك أو على المسودة.'],
      ['كرّر ذلك مع النصوص الأخرى', 'عبارة واحدة قد تبدو مناسبة لشخصين. اقرأ الموضعين بدقة: من يقول ذلك صراحةً؟'],
      ['انتبه إلى النفي والتفاصيل', '«Mein Arbeitgeber unterstützt mich nicht» ليس «يدعمني صاحب العمل». الفرق كلمة واحدة.'],
      ['راجع', 'هل اخترت لكل عبارة شخصًا واحدًا؟ ولا تنسَ أن بعض الأشخاص يُختارون أكثر من مرة.']
    ],
    zeitplan: [['3 Min.', 'العبارات'], ['12 Min.', 'النصوص الأربعة'], ['3 Min.', 'المراجعة']],
    fallen: [
      'الكلمة نفسها في نصين: مثلًا «Geld» عند شخصين، لكن واحدًا فقط يدفع بنفسه.',
      'العبارة تذكر شيئًا يحدث عند شخص ما، لكن بمعنى آخر (مجموعة دراسة ≠ أصدقاء في وقت الفراغ).',
      'الاعتقاد أن كل شخص يُختار مرتين بالضبط: هذا غير صحيح.',
      'الإجابة من المعلومات العامة لا من النص.'
    ],
    redemittel: [
      { t: 'Haltungen erkennen · التعرّف على المواقف', r: [['Das kommt für mich nicht infrage.', 'هذا غير وارد بالنسبة لي.'], ['Davon halte ich nicht viel.', 'لا أقدّر ذلك كثيرًا.'], ['Das ist mir sehr wichtig.', 'هذا مهم جدًّا بالنسبة لي.'], ['Ehrlich gesagt …', 'بصراحة …']] },
      { t: 'Wörter, die oft umschrieben werden · كلمات تُعاد صياغتها', r: [['aus eigener Tasche bezahlen = selbst finanzieren', 'يدفع من جيبه = يموّل بنفسه'], ['die Hälfte übernehmen = einen Teil erstatten', 'يتحمّل النصف = يعوّض جزءًا'], ['erschöpft sein = am Ende seiner Kräfte sein', 'منهك = استنفد قواه'], ['sich selbstständig machen = eine Firma gründen', 'يعمل لحسابه = يؤسّس شركة']] }
    ],
    aufgabe: {
      anweisung: 'Sie lesen in einem Forum, wie Erwachsene neben dem Beruf lernen. Auf welche der vier Personen treffen die einzelnen Aussagen zu?\nDie Personen können mehrmals gewählt werden.',
      personen: [
        { b: 'a', name: 'Monika', text: 'Seit zwei Jahren studiere ich neben meiner Vollzeitstelle als Buchhalterin Psychologie an einer Fernuniversität. Das war schon immer mein Traum, aber nach der Schule fehlte mir das Geld dafür. Später möchte ich in einer Familienberatungsstelle arbeiten. Mein Arbeitgeber hält von meinem Studium allerdings nicht viel, weil es mit meiner jetzigen Arbeit nichts zu tun hat. Die Studiengebühren von rund 400 Euro pro Semester zahle ich deshalb komplett aus eigener Tasche. Wenn ich abends nach acht Stunden im Büro noch zwei Stunden am Schreibtisch sitze, bin ich manchmal so erschöpft, dass ich kaum noch einen Satz verstehe. Zum Glück übernehmen mein Mann und meine Tochter dann den Haushalt. Aufgeben kommt für mich trotzdem nicht infrage.' },
        { b: 'b', name: 'Karim', text: 'Ich arbeite als Elektroniker in einem mittelgroßen Betrieb und bereite mich gerade auf die Meisterprüfung vor. Der Kurs findet jeden Freitagabend und Samstag statt und dauert insgesamt zwei Jahre. Billig ist das nicht, aber mein Chef übernimmt die Hälfte der Kosten, weil er mich danach als Abteilungsleiter einsetzen möchte. Ehrlich gesagt habe ich andere Pläne: Mit dem Meistertitel will ich mich mit einer kleinen eigenen Firma selbstständig machen. Das habe ich ihm natürlich noch nicht verraten. Am meisten hilft mir unsere Lerngruppe: Drei andere Teilnehmer aus meinem Kurs und ich treffen uns jeden Mittwoch, gehen den Stoff durch und stellen uns gegenseitig Prüfungsfragen. Allein würde ich das nicht schaffen.' },
        { b: 'c', name: 'Julia', text: 'Als Grafikdesignerin wollte ich unbedingt lernen, wie man Webseiten programmiert. Zuerst habe ich mir Kurse mit Zertifikat angesehen, aber die kosten oft über tausend Euro. Für meine Kunden zählt am Ende sowieso nur, ob die Webseite funktioniert, und nicht, welches Papier bei mir an der Wand hängt. Deshalb lerne ich mit kostenlosen Videos und Übungen im Internet. Das Schöne daran ist, dass ich selbst entscheide, wann und wie schnell ich vorankomme: Manchmal schaffe ich drei Lektionen an einem Abend, manchmal mache ich eine Woche Pause. Wenn ich nicht weiterkomme, stelle ich meine Frage in einem Online-Forum, und meistens antwortet innerhalb einer Stunde jemand.' },
        { b: 'd', name: 'Herbert', text: 'Als Lehrer musste ich jahrzehntelang an Fortbildungen teilnehmen, die oft wenig mit meinem Unterricht zu tun hatten. Jetzt, ein Jahr vor dem Ruhestand, gönne ich mir etwas, das ich wirklich will: einen Italienischkurs an der Volkshochschule. Der Kurs kostet kaum etwas, und ich lerne einfach, weil es mir Spaß macht. Ehrlich gesagt geht es mir aber nicht nur um die Sprache. Seit dem Tod meiner Frau bin ich viel allein, und im Kurs habe ich sehr nette Menschen kennengelernt. Nach dem Unterricht gehen wir oft noch zusammen essen, und am Wochenende treffen wir uns manchmal zum Wandern. Im Sommer fahren wir sogar gemeinsam in die Toskana, und dann will ich endlich selbst im Restaurant bestellen können.' }
      ],
      beispiel: { nr: 0, t: 'Wer lernt etwas, ohne damit ein berufliches Ziel zu verfolgen?', l: 'd' },
      items: [
        { nr: 1, t: 'Wer bekommt einen Teil der Kosten vom Arbeitgeber bezahlt?', l: 'b', beleg: 'mein Chef übernimmt die Hälfte der Kosten …', ar: 'كريم: المدير يدفع نصف التكاليف. مونيكا تدفع كل شيء بنفسها، فصاحب عملها لا يدعمها.' },
        { nr: 2, t: 'Wer hält ein offizielles Zertifikat für unnötig?', l: 'c', beleg: 'Für meine Kunden zählt am Ende sowieso nur, ob die Webseite funktioniert, und nicht, welches Papier bei mir an der Wand hängt.', ar: 'يوليا: «Papier an der Wand» = الشهادة. عملاؤها يهتمون فقط بأن يعمل الموقع.' },
        { nr: 3, t: 'Wer finanziert eine teure Ausbildung ganz allein?', l: 'a', beleg: 'Die Studiengebühren von rund 400 Euro pro Semester zahle ich deshalb komplett aus eigener Tasche.', ar: 'مونيكا: «aus eigener Tasche» = من جيبها. كريم يحصل على نصف التكاليف، وكورس هربرت رخيص.' },
        { nr: 4, t: 'Wer bereitet sich zusammen mit anderen Teilnehmenden auf eine Prüfung vor?', l: 'b', beleg: 'Drei andere Teilnehmer aus meinem Kurs und ich treffen uns jeden Mittwoch … und stellen uns gegenseitig Prüfungsfragen.', ar: 'كريم ومجموعة الدراسة. هربرت يلتقي زملاءه أيضًا، لكن للأكل والمشي، لا للامتحان (ولا يوجد امتحان في كورسه).' },
        { nr: 5, t: 'Wer hat durch das Lernen neue Freunde gefunden?', l: 'd', beleg: 'im Kurs habe ich sehr nette Menschen kennengelernt. Nach dem Unterricht gehen wir oft noch zusammen essen …', ar: 'هربرت: يلتقي زملاء الكورس في وقت الفراغ ويسافر معهم. مجموعة كريم للدراسة فقط.' },
        { nr: 6, t: 'Wer ist durch die doppelte Belastung manchmal am Ende der Kräfte?', l: 'a', beleg: '… bin ich manchmal so erschöpft, dass ich kaum noch einen Satz verstehe.', ar: 'مونيكا: «erschöpft» = منهكة بعد العمل والدراسة. «Allein würde ich das nicht schaffen» عند كريم ليس عن التعب.' },
        { nr: 7, t: 'Wer bestimmt das eigene Lerntempo selbst?', l: 'c', beleg: '… dass ich selbst entscheide, wann und wie schnell ich vorankomme', ar: 'يوليا: «wie schnell ich vorankomme» = سرعة التعلّم. كورس كريم له مواعيد ثابتة.' },
        { nr: 8, t: 'Wer hat berufliche Pläne, von denen der Vorgesetzte nichts weiß?', l: 'b', beleg: 'Mit dem Meistertitel will ich mich … selbstständig machen. Das habe ich ihm natürlich noch nicht verraten.', ar: 'كريم: يريد أن يؤسّس شركته، ولم يخبر مديره («noch nicht verraten»).' },
        { nr: 9, t: 'Wer möchte das Gelernte bald auf einer Reise anwenden?', l: 'd', beleg: 'Im Sommer fahren wir sogar gemeinsam in die Toskana, und dann will ich endlich selbst im Restaurant bestellen können.', ar: 'هربرت: يسافر إلى توسكانا ويريد أن يطلب الطعام بالإيطالية.' }
      ]
    }
  },

  // ================================================================== LESEN TEIL 2
  {
    id: 'l2', modul: 'Lesen', typ: 'luecke', nr: 2, ic: '📖', farbe: 'l', minuten: 12,
    name: 'Informationen verstehen: Sätze in Lücken', name_ar: 'فهم المعلومات: إكمال المقال بالجمل',
    dauer: 'circa 12 Minuten', umfang: '1 Artikel · 6 Lücken · 8 Sätze', punkte: '6 von 30 Aufgaben',
    was: 'تقرأ مقالًا من مجلة، حُذفت منه ست جمل (10–15). أمامك ثماني جمل (a–h)، وتضع في كل فجوة الجملة المناسبة. جملتان لا تناسبان أي فجوة. الفجوة 0 مثال محلول. المطلوب أن تفهم الترابط بين الجمل: ماذا قبل الفجوة؟ وماذا بعدها؟',
    bewertung: [['Aufgaben 10–15', 'الأسئلة 10–15', 'كل إجابة صحيحة = نقطة واحدة من 30.', 6]],
    bewertung_hinweis: 'كل جملة تُستخدم مرة واحدة فقط. إذا وضعت جملة في المكان الخطأ، فغالبًا تخسر نقطتين: هنا وفي الفجوة التي كانت لها.',
    schritte: [
      ['اقرأ المقال كاملًا بسرعة', 'دون الجمل الثماني. افهم الموضوع وترتيب الأفكار.'],
      ['انظر إلى ما قبل الفجوة وما بعدها', 'الجملة الناقصة تكمل الفكرة السابقة وتمهّد للجملة التالية.'],
      ['ابحث عن الكلمات الرابطة', 'deshalb / dabei / so / sie / dieses … في الجملة المقترحة تشير إلى شيء قبلها. «Sie befürchten» تحتاج قبلها أشخاصًا بصيغة الجمع.'],
      ['ضع الجملة واقرأ المقطع من جديد', 'الكلمة التي تختارها تظهر في النص فورًا. هل يبدو المقطع منطقيًّا وسلسًا؟'],
      ['استبعد الجملتين الزائدتين', 'غالبًا تقولان شيئًا يناقض المقال أو مبالغًا فيه (alle, gesetzlich, nur noch).']
    ],
    zeitplan: [['3 Min.', 'قراءة المقال'], ['7 Min.', 'الفجوات'], ['2 Min.', 'المراجعة']],
    fallen: [
      'اختيار جملة لأنها تحتوي على كلمة من الفقرة، مع أن المعنى لا يتصل.',
      'نسيان الضمائر: «sie» في الجملة الجديدة يجب أن تعود إلى اسم مناسب قبلها.',
      'الجملة الزائدة تبدو مناسبة للموضوع، لكنها تناقض معلومة في المقال.',
      'استخدام الجملة نفسها مرتين.'
    ],
    redemittel: [
      { t: 'Verweiswörter · كلمات الإحالة', r: [['dabei / dafür / damit', 'في ذلك / لذلك / بذلك'], ['dieses Modell / diese Idee', 'هذا النموذج / هذه الفكرة'], ['So hat zum Beispiel …', 'فمثلًا …'], ['Nur so lässt sich …', 'بهذه الطريقة فقط يمكن …']] },
      { t: 'Gegensatz und Folge · التضاد والنتيجة', r: [['Doch nicht alle sind begeistert.', 'لكن ليس الجميع متحمسين.'], ['Noch deutlicher …', 'وأوضح من ذلك …'], ['Deshalb / Daher …', 'لذلك …'], ['Allerdings …', 'غير أنّ …']] }
    ],
    aufgabe: {
      anweisung: 'Sie lesen in einer Zeitschrift einen Artikel über die Vier-Tage-Woche. Welche Sätze a–h passen in die Lücken 10–15?\nZwei Sätze passen nicht. Die Lösung zur Lücke 0 ist das Beispiel.',
      titel: 'Weniger arbeiten, mehr schaffen?',
      text: 'Vier Tage arbeiten, drei Tage frei – und das bei vollem Gehalt. Was vor wenigen Jahren noch wie ein Traum klang, wird in immer mehr Unternehmen ausprobiert. {{0}} In Großbritannien, Spanien und Deutschland haben bereits Hunderte von Firmen an solchen Versuchen teilgenommen.\nDas Prinzip ist einfach: Die Beschäftigten arbeiten statt fünf nur noch vier Tage pro Woche, ihr Lohn bleibt aber gleich. {{10}} Die Unternehmen hoffen, dass ausgeruhte Mitarbeitende in weniger Zeit genauso viel leisten wie vorher.\nDie ersten Ergebnisse scheinen ihnen recht zu geben. In einer britischen Studie gaben die meisten Betriebe an, dass Umsatz und Produktivität stabil geblieben oder sogar gestiegen seien. {{11}} Viele Beschäftigte berichteten, dass sie weniger gestresst seien und besser schliefen. Außerdem meldeten sie sich seltener krank.\nEin Grund dafür liegt in der Organisation der Arbeit. Wer weiß, dass er nur vier Tage Zeit hat, plant genauer und lässt sich weniger ablenken. {{12}} So hat eine Berliner Softwarefirma die Zahl ihrer internen Besprechungen halbiert und für Meetings eine Höchstdauer von 30 Minuten festgelegt.\nDoch nicht alle sind begeistert. {{13}} In Krankenhäusern, Pflegeheimen oder Restaurants muss schließlich jeden Tag jemand da sein. Ohne zusätzliches Personal lässt sich die Vier-Tage-Woche dort kaum umsetzen – und genau dieses Personal fehlt in vielen Branchen schon heute.\nAuch manche Beschäftigte sehen das Modell kritisch. {{14}} Wer an vier Tagen das Pensum von fünf schaffen muss, steht unter großem Zeitdruck. Ob am Ende mehr Erholung oder mehr Stress herauskommt, hängt deshalb stark vom einzelnen Betrieb ab.\nFachleute empfehlen, die Vier-Tage-Woche zunächst für einige Monate zu testen und die Mitarbeitenden von Anfang an einzubeziehen. {{15}} Denn eines zeigen alle bisherigen Versuche: Eine Lösung, die für jede Firma passt, gibt es nicht.',
      beispiel: { l: 0, o: ['Dabei handelt es sich längst nicht mehr um Einzelfälle.'] },
      woerter: [
        'Überflüssige Termine und lange Sitzungen werden deshalb oft gestrichen.',
        'Deshalb wurde die Vier-Tage-Woche in Deutschland gesetzlich vorgeschrieben.',
        'Sie befürchten, dass die Arbeit an den verbleibenden Tagen einfach dichter wird.',
        'Die tägliche Arbeitszeit wird dabei in den meisten Fällen nicht verlängert.',
        'Noch deutlicher waren die Ergebnisse bei der Gesundheit der Mitarbeitenden.',
        'Nur so lässt sich herausfinden, ob das Modell zum eigenen Unternehmen passt.',
        'Vor allem Arbeitgeber in Branchen mit Schichtbetrieb halten das Modell für unrealistisch.',
        'Die meisten Beschäftigten arbeiten daher inzwischen nur noch an drei Tagen pro Woche.'
      ],
      hinweis_ar: '💡 ثماني جمل لست فجوات: جملتان تبقيان. الجملة التي تختارها تظهر في النص مباشرة، فاقرأ المقطع كاملًا مرة أخرى.',
      items: [
        { nr: 10, l: 'd', ar: 'قبلها: الأجر يبقى كما هو. وبعدها: «in weniger Zeit». الجملة d تشرح أن ساعات اليوم لا تزيد، أي أن وقت العمل يقلّ فعلًا.' },
        { nr: 11, l: 'e', ar: 'قبلها نتائج اقتصادية (Umsatz)، وبعدها نتائج صحية (weniger gestresst, seltener krank). الجملة e تنقلنا إلى الصحة: «Noch deutlicher … Gesundheit».' },
        { nr: 12, l: 'a', ar: 'قبلها: التخطيط أدق. وبعدها مثال: تقليل الاجتماعات إلى النصف. «So hat …» مثال على الجملة a (إلغاء المواعيد الزائدة).' },
        { nr: 13, l: 'g', ar: 'قبلها: «ليس الجميع متحمسين». وبعدها: المستشفيات والمطاعم تحتاج إلى أحد كل يوم = نظام الورديات (Schichtbetrieb).' },
        { nr: 14, l: 'c', ar: '«Auch manche Beschäftigte sehen das Modell kritisch. Sie befürchten …»: الضمير Sie يعود إلى Beschäftigte، وبعدها «Zeitdruck» يشرح المعنى.' },
        { nr: 15, l: 'f', ar: 'قبلها: التجربة لعدة أشهر. «Nur so» = بهذه الطريقة فقط (أي بالتجربة) يُعرف هل يناسب النموذج الشركة.' }
      ]
    }
  },

  // ================================================================== LESEN TEIL 3
  {
    id: 'l3', modul: 'Lesen', typ: 'presse', nr: 3, ic: '📖', farbe: 'l', minuten: 15,
    name: 'Informationen verstehen: Zeitungsartikel', name_ar: 'فهم المعلومات: مقال صحفي',
    dauer: 'circa 15 Minuten', umfang: '1 Artikel · 6 Aufgaben a/b/c', punkte: '6 von 30 Aufgaben',
    was: 'تقرأ مقالًا صحفيًّا طويلًا (نحو 450 كلمة) عن موضوع من الحياة اليومية أو المجتمع، ثم تجيب عن ستة أسئلة. لكل سؤال ثلاثة خيارات (a أو b أو c)، وواحد فقط صحيح. الأسئلة بترتيب النص، وفي البداية مثال محلول.',
    bewertung: [['Aufgaben 16–21', 'الأسئلة 16–21', 'كل إجابة صحيحة = نقطة واحدة من 30.', 6]],
    bewertung_hinweis: 'الخيارات الخاطئة تستعمل غالبًا كلمات من النص. ابحث دائمًا عن الجملة التي تثبت إجابتك.',
    schritte: [
      ['اقرأ العنوان والأسئلة الستة', 'الأسئلة بترتيب النص. كل سؤال يخبرك عمّا تبحث عنه في الفقرة التالية.'],
      ['اقرأ النص فقرة بعد فقرة', 'بعد كل فقرة: هل يوجد سؤال عنها؟ قارن الخيارات الثلاثة بالفقرة.'],
      ['استبعد الخيارات', 'الخيار الخاطئ يقول شيئًا غير مذكور، أو عكس النص، أو يبالغ (ausschließlich, alles, ohne Probleme).'],
      ['راجع', 'لكل إجابة جملة في النص تثبتها؟']
    ],
    zeitplan: [['2 Min.', 'العنوان والأسئلة'], ['11 Min.', 'القراءة والحل'], ['2 Min.', 'المراجعة']],
    fallen: [
      'الخيار صحيح في الواقع، لكنه غير مذكور في النص.',
      'الكلمات المطلقة: ausschließlich, alles, nie, immer تجعل الخيار خاطئًا غالبًا.',
      'الخلط بين السبب والنتيجة: «بعد أن» لا تعني «لأن».',
      'الإجابة من فقرة أخرى غير الفقرة التي يسأل عنها السؤال.'
    ],
    redemittel: [
      { t: 'Typisch in Zeitungsartikeln · عبارات المقالات', r: [['… hat das Projekt ins Leben gerufen.', '… أطلق المشروع.'], ['Erst … brachte die Wende.', 'لم يحدث التحوّل إلا بـ …'], ['… schreibt schwarze Zahlen.', '… يحقّق أرباحًا.'], ['… machte einen Verlust von …', '… تكبّد خسارة قدرها …']] },
      { t: 'Wichtige Unterschiede · فروق مهمة', r: [['ausschließlich ↔ unter anderem', 'حصريًّا ↔ من بين أمور أخرى'], ['nicht nur …, sondern auch …', 'ليس فقط … بل أيضًا …'], ['mindestens genauso wichtig', 'مهم بالقدر نفسه على الأقل'], ['Seitdem …', 'منذ ذلك الحين …']] }
    ],
    aufgabe: {
      anweisung: 'Sie lesen in einer Zeitung einen Artikel über einen Dorfladen. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.',
      texte: [{
        quelle: 'aus einer Regionalzeitung (für das Training geschrieben)',
        titel: 'Ein Dorf rettet seinen Laden',
        text: 'Hohenfelde. Als vor drei Jahren der letzte Lebensmittelladen in Hohenfelde schloss, war die Sorge groß. Für Milch, Brot oder Medikamente mussten die rund 1.200 Einwohnerinnen und Einwohner plötzlich zwölf Kilometer in die nächste Kleinstadt fahren. Wer kein Auto hatte, war auf Nachbarn oder den Bus angewiesen, der nur dreimal am Tag fährt.\nHeute brennt im ehemaligen Laden am Marktplatz wieder Licht. Betrieben wird er allerdings nicht von einer Supermarktkette, sondern von den Dorfbewohnern selbst. Über 300 von ihnen haben eine Genossenschaft gegründet und dafür jeweils mindestens 250 Euro eingezahlt. „Ohne dieses Startkapital hätte uns keine Bank einen Kredit gegeben“, erzählt Ingrid Pohl, die das Projekt ins Leben gerufen hat.\nIm Laden arbeiten zwei Verkäuferinnen in Teilzeit, unterstützt von rund 40 Ehrenamtlichen, die stundenweise an der Kasse sitzen oder Regale einräumen. Das Sortiment ist kleiner als im Supermarkt, dafür stammt vieles aus der Region: Eier vom Hof nebenan, Honig von einem Imker aus dem Nachbardorf, Brot von einer Bäckerei, die zweimal am Tag liefert. Die Preise liegen etwas über denen der großen Ketten. „Das wissen die Leute und akzeptieren es“, sagt Pohl. „Sie sparen ja die Fahrt in die Stadt.“\nMindestens genauso wichtig wie der Einkauf ist für viele etwas anderes. In einer Ecke des Ladens stehen drei Tische und eine Kaffeemaschine. Vor allem ältere Menschen kommen morgens nicht nur zum Einkaufen, sondern auch, um sich zu unterhalten. „Früher habe ich manchmal tagelang mit niemandem gesprochen“, erzählt der 82-jährige Walter Brandt. „Jetzt weiß ich wieder, was im Dorf los ist.“\nGanz ohne Probleme läuft es aber nicht. Im ersten Jahr machte der Laden einen Verlust von fast 15.000 Euro, weil viele Bewohner ihren Wocheneinkauf weiterhin im Supermarkt erledigten und im Dorfladen nur Kleinigkeiten kauften. Erst eine Umfrage brachte die Wende: Die Genossenschaft verlängerte die Öffnungszeiten am Abend, sodass auch Berufstätige nach der Arbeit einkaufen können, und nahm Produkte ins Sortiment, die sich viele gewünscht hatten. Seitdem schreibt der Laden schwarze Zahlen.\nInzwischen kommen regelmäßig Besucher aus anderen Gemeinden, die das Modell übernehmen wollen. Pohl gibt ihre Erfahrungen gern weiter, warnt aber auch: „Ein Dorfladen funktioniert nur, wenn die Menschen ihn als ihren eigenen betrachten. Wer glaubt, dass er nach der Eröffnung von selbst läuft, wird enttäuscht.“',
        beispiel: { nr: 0, t: 'Nach der Schließung des letzten Ladens …', o: ['gab es in Hohenfelde keinen Bus mehr.', 'mussten die Bewohner weite Wege zum Einkaufen machen.', 'zogen viele Bewohner in die Kleinstadt.'], l: 1 },
        items: [
          { nr: 16, t: 'Die Genossenschaft …', o: ['wurde von einer Supermarktkette unterstützt.', 'bekam ohne Probleme einen Bankkredit.', 'wurde durch das Geld vieler Dorfbewohner möglich.'], l: 2,
            beleg: 'Über 300 von ihnen haben eine Genossenschaft gegründet und dafür jeweils mindestens 250 Euro eingezahlt. „Ohne dieses Startkapital hätte uns keine Bank einen Kredit gegeben“ …',
            ar: 'أكثر من 300 ساكن دفعوا المال. الخيار b خاطئ: البنك أعطى القرض فقط بسبب هذا المال، لا «دون مشاكل». والخيار a عكس النص.' },
          { nr: 17, t: 'Im Dorfladen …', o: ['arbeiten ausschließlich Freiwillige.', 'gibt es viele Produkte aus der Umgebung.', 'ist alles billiger als im Supermarkt.'], l: 1,
            beleg: 'dafür stammt vieles aus der Region: Eier vom Hof nebenan, Honig von einem Imker aus dem Nachbardorf …',
            ar: '«aus der Region» = من المنطقة. الخيار a خاطئ: هناك بائعتان بأجر أيضًا، والخيار c عكس النص: الأسعار أعلى قليلًا.' },
          { nr: 18, t: 'Für viele ältere Menschen ist der Laden …', o: ['zu teuer.', 'nur zum Einkaufen wichtig.', 'auch ein Ort, an dem sie mit anderen ins Gespräch kommen.'], l: 2,
            beleg: 'Vor allem ältere Menschen kommen morgens nicht nur zum Einkaufen, sondern auch, um sich zu unterhalten.',
            ar: '«nicht nur …, sondern auch, um sich zu unterhalten» = ليس للشراء فقط، بل للحديث أيضًا.' },
          { nr: 19, t: 'Im ersten Jahr …', o: ['kauften viele Bewohner im Dorfladen nur wenige Dinge.', 'waren die Verkäuferinnen unzufrieden.', 'kamen zu wenig Kunden aus anderen Dörfern.'], l: 0,
            beleg: 'weil viele Bewohner ihren Wocheneinkauf weiterhin im Supermarkt erledigten und im Dorfladen nur Kleinigkeiten kauften.',
            ar: '«nur Kleinigkeiten» = أشياء صغيرة فقط، لأن المشتريات الأسبوعية ظلّت في السوبرماركت. الخياران b و c غير مذكورين.' },
          { nr: 20, t: 'Die Situation verbesserte sich, nachdem …', o: ['die Preise gesenkt worden waren.', 'die Wünsche der Bewohner berücksichtigt worden waren.', 'mehr Ehrenamtliche mitgearbeitet hatten.'], l: 1,
            beleg: 'Erst eine Umfrage brachte die Wende: Die Genossenschaft verlängerte die Öffnungszeiten … und nahm Produkte ins Sortiment, die sich viele gewünscht hatten.',
            ar: 'استطلاع رأي ← ساعات أطول ومنتجات طلبها الناس = تحقيق رغبات السكان. لم يُذكر تخفيض الأسعار.' },
          { nr: 21, t: 'Ingrid Pohl meint, dass ein Dorfladen …', o: ['in jedem Dorf erfolgreich sein kann.', 'dauerhaft das Engagement der Bewohner braucht.', 'nach der Eröffnung keine Unterstützung mehr braucht.'], l: 1,
            beleg: '„Ein Dorfladen funktioniert nur, wenn die Menschen ihn als ihren eigenen betrachten. Wer glaubt, dass er nach der Eröffnung von selbst läuft, wird enttäuscht.“',
            ar: 'المتجر يحتاج دائمًا إلى مشاركة الناس. الخيار c عكس كلامها تمامًا، والخيار a غير مذكور (هي تحذّر).' }
        ]
      }]
    }
  },

  // ================================================================== LESEN TEIL 4
  {
    id: 'l4', modul: 'Lesen', typ: 'anzeigen', nr: 4, ic: '📖', farbe: 'l', minuten: 12,
    name: 'Standpunkte verstehen: Meinungen zuordnen', name_ar: 'فهم وجهات النظر: الآراء والعناوين',
    dauer: 'circa 12 Minuten', umfang: '8 Meinungen · 6 Überschriften', punkte: '6 von 30 Aufgaben',
    was: 'تقرأ في مجلة ثمانية آراء قصيرة (a–h) لقرّاء عن موضوع واحد، وأمامك ستة عناوين (22–27). تختار لكل عنوان الرأي الذي يلخّصه. الرأي a هو المثال، ولا يُستخدم مرة أخرى، ورأي واحد لا يناسب أي عنوان. المطلوب أن تفهم الفكرة الرئيسية لكل رأي.',
    bewertung: [['Aufgaben 22–27', 'الأسئلة 22–27', 'كل إجابة صحيحة = نقطة واحدة من 30.', 6]],
    bewertung_hinweis: 'كل رأي يُستخدم مرة واحدة فقط. الحرف المستخدم يظهر باهتًا ليساعدك.',
    schritte: [
      ['اقرأ العناوين الستة', 'ما الفكرة في كل عنوان؟ مع أم ضد؟ سبب؟ اقتراح؟'],
      ['اقرأ كل رأي وابحث عن فكرته الرئيسية', 'غالبًا في الجملة الأولى أو الأخيرة. اكتب كلمتين بجانب كل رأي.'],
      ['اربط العنوان بالرأي', 'العنوان يلخّص الرأي كله، لا تفصيلًا صغيرًا فيه.'],
      ['ابحث عن الرأي الزائد', 'رأي واحد يبقى بلا عنوان. لا تحاول أن تجد له مكانًا بالقوة.']
    ],
    zeitplan: [['2 Min.', 'العناوين'], ['8 Min.', 'الآراء'], ['2 Min.', 'المراجعة']],
    fallen: [
      'اختيار رأي لأنه يحتوي على كلمة من العنوان، مع أن فكرته الرئيسية مختلفة.',
      'استخدام المثال a مرة أخرى.',
      'الخلط بين رأيين متشابهين: اقرأ الفرق بدقة (وقت ↔ مال، مدير ↔ موظف).'
    ],
    redemittel: [
      { t: 'Meinungen erkennen · التعرّف على الآراء', r: [['Ich kann über … nur lachen.', 'لا أستطيع إلا أن أضحك من …'], ['Das Gegenteil ist der Fall.', 'العكس هو الصحيح.'], ['Die beste Lösung liegt in der Mitte.', 'أفضل حل هو الوسط.'], ['Darüber spricht kaum jemand.', 'لا يكاد أحد يتكلم عن ذلك.']] },
      { t: 'Meinungswechsel · تغيّر الرأي', r: [['Anfangs war ich skeptisch, aber …', 'في البداية كنت متشككًا، لكن …'], ['Inzwischen sehe ich das anders.', 'الآن أرى ذلك بشكل مختلف.'], ['Ich musste lernen, …', 'كان عليّ أن أتعلّم …'], ['umdenken', 'يغيّر طريقة تفكيره']] }
    ],
    aufgabe: {
      anweisung: 'Sie lesen in einer Zeitschrift Meinungsäußerungen zum Thema Homeoffice. Welche Äußerung passt zu welcher Überschrift?\nEine Äußerung passt nicht. Die Äußerung a ist das Beispiel und kann nicht noch einmal verwendet werden.',
      buchstaben: 'abcdefgh', ohneKeine: true,
      beispiel: { nr: 0, t: 'Zu Hause fehlt der Austausch mit den Kollegen', l: 'a' },
      hinweis_ar: '💡 ثمانية آراء لستة عناوين: المثال a لا يُستخدم مرة أخرى، ورأي واحد يبقى. الحرف المستخدم يظهر باهتًا.',
      items: [
        { nr: 22, t: 'Nicht alle Berufe kommen dafür infrage', l: 'c', ar: 'بيترا بائعة: العمل من البيت امتياز لأصحاب المكاتب فقط، لا للمستشفى أو السوبرماركت.' },
        { nr: 23, t: 'Die Mischung macht’s', l: 'h', ar: 'يِنس: يومان في المكتب وثلاثة في البيت = مزيج من الاثنين.' },
        { nr: 24, t: 'Wer zu Hause arbeitet, gewinnt Zeit', l: 'b', ar: 'ماركوس يوفّر ست ساعات في الأسبوع من الطريق. آنا تتكلم عن السكن الرخيص، لا عن الوقت.' },
        { nr: 25, t: 'Ein Vorgesetzter hat umgedacht', l: 'f', ar: 'غونتر مدير قسم: كان متشككًا، ثم رأى العكس («Das Gegenteil ist der Fall»).' },
        { nr: 26, t: 'Der Feierabend muss geschützt werden', l: 'e', ar: 'ليلى: يصعب عليها أن تتوقف عن العمل مساءً، فوضعت قاعدة: الساعة 18 تغلق الحاسوب.' },
        { nr: 27, t: 'Die Firma soll für einen guten Arbeitsplatz zahlen', l: 'd', ar: 'توبياس: لا مكتب عنده، وظهره يؤلمه، فيجب على الشركات أن تموّل مكان عمل مناسبًا.' }
      ],
      anzeigen: [
        { b: 'a', titel: 'Sabine, Hannover', text: 'Ich habe zwei Jahre fast nur von zu Hause gearbeitet. Am Anfang fand ich das herrlich, aber irgendwann fehlten mir die kurzen Gespräche in der Kaffeeküche. Dort erfährt man oft nebenbei Dinge, die in keiner E-Mail stehen, und man bekommt schnell einen Rat, wenn man nicht weiterkommt.' },
        { b: 'b', titel: 'Markus, Leipzig', text: 'Mein Weg zur Arbeit dauerte hin und zurück fast zwei Stunden. Seit ich dreimal pro Woche zu Hause arbeite, gewinne ich jede Woche sechs Stunden. Die nutze ich für Sport und für meine Kinder. Nebenbei spare ich auch noch Geld für Benzin.' },
        { b: 'c', titel: 'Petra, Kassel', text: 'Als Verkäuferin kann ich über die ganze Diskussion nur lachen. Homeoffice ist ein Privileg für Menschen, die im Büro arbeiten. Wer im Krankenhaus, im Supermarkt oder auf dem Bau beschäftigt ist, hat diese Möglichkeit nicht. Darüber spricht leider kaum jemand.' },
        { b: 'd', titel: 'Tobias, München', text: 'In meiner kleinen Zweizimmerwohnung habe ich keinen Platz für einen richtigen Schreibtisch. Ich sitze am Küchentisch, und nach einem Tag am Laptop tut mir der Rücken weh. Wenn Firmen Homeoffice wollen, sollten sie ihren Mitarbeitenden auch einen ordentlichen Arbeitsplatz finanzieren.' },
        { b: 'e', titel: 'Leyla, Köln', text: 'Für mich ist es am schwierigsten, abends abzuschalten. Der Laptop steht ja immer im Wohnzimmer, und so lese ich noch um zehn Uhr dienstliche Nachrichten. Inzwischen habe ich mir eine feste Regel gemacht: Um 18 Uhr klappe ich den Rechner zu und lege ihn in einen Schrank.' },
        { b: 'f', titel: 'Günter, Dresden', text: 'Als Leiter einer Abteilung mit 15 Leuten war ich anfangs skeptisch. Ich dachte, zu Hause würde weniger gearbeitet. Das Gegenteil ist der Fall: Die Ergebnisse sind genauso gut, und die Leute sind zufriedener. Ich musste nur lernen, meinen Mitarbeitenden zu vertrauen.' },
        { b: 'g', titel: 'Anna, Bremen', text: 'Ich bin vor einem Jahr aus der teuren Großstadt aufs Land gezogen. Möglich war das nur, weil ich fast vollständig von zu Hause arbeiten kann. Jetzt wohne ich in einem Haus mit Garten und zahle dafür die Hälfte meiner alten Miete.' },
        { b: 'h', titel: 'Jens, Stuttgart', text: 'Ich finde, die beste Lösung liegt in der Mitte: zwei Tage im Büro für Besprechungen und Teamarbeit, drei Tage zu Hause für Aufgaben, bei denen man Ruhe braucht. So bekommt man die Vorteile von beiden Welten.' }
      ]
    }
  },

  // ================================================================== LESEN TEIL 5
  {
    id: 'l5', modul: 'Lesen', typ: 'ueberschriften', nr: 5, ic: '📖', farbe: 'l', minuten: 8,
    name: 'Regeln und Instruktionen verstehen', name_ar: 'فهم القواعد واللوائح: عناوين الفقرات',
    dauer: 'circa 8 Minuten', umfang: '3 Paragrafen · 8 Überschriften', punkte: '3 von 30 Aufgaben',
    was: 'تقرأ نصًّا رسميًّا فيه قواعد، مثل نظام داخلي أو شروط استخدام أو لائحة عمل. أمامك فهرس فيه ثمانية عناوين (a–h)، وتختار لكل فقرة (Paragraf) من الفقرات الثلاث العنوان المناسب. هناك فقرة مثال محلولة، وأربعة عناوين لا تُستخدم.',
    bewertung: [['Aufgaben 28–30', 'الأسئلة 28–30', 'كل إجابة صحيحة = نقطة واحدة من 30.', 3]],
    bewertung_hinweis: 'هذا أقصر جزء. لا تقضِ فيه أكثر من 8 دقائق، لكن لا تتركه، فهو 3 نقاط سهلة نسبيًّا.',
    schritte: [
      ['اقرأ الفهرس', 'ثمانية عناوين قصيرة. ما الموضوع الذي يغطيه كل عنوان؟'],
      ['اقرأ الفقرة كلها', 'لا تحكم من الجملة الأولى فقط. ما موضوع الفقرة بأكملها؟'],
      ['انتبه إلى الكلمات المضلِّلة', 'فقرة عن إنهاء العضوية قد تذكر «الرسوم» أو «الأحواض»، لكن موضوعها الإنهاء.'],
      ['استبعد المثال', 'العنوان المستخدم في المثال لا يُستخدم مرة أخرى.']
    ],
    zeitplan: [['1 Min.', 'الفهرس'], ['6 Min.', 'الفقرات'], ['1 Min.', 'المراجعة']],
    fallen: [
      'اختيار عنوان بسبب كلمة واحدة في الفقرة.',
      'لغة القوانين: «ist … zu reinigen» = يجب تنظيفه، و«darf erst … benutzt werden» = لا يُستخدم إلا …',
      'استخدام عنوان المثال مرة أخرى.'
    ],
    redemittel: [
      { t: 'Sprache von Regeln · لغة اللوائح', r: [['… ist zu reinigen / zu überweisen.', 'يجب تنظيفه / تحويله.'], ['… darf erst dann … werden, wenn …', 'لا يجوز … إلا عندما …'], ['… nach Absprache mit …', 'بعد الاتفاق مع …'], ['… werden nicht zurückerstattet.', 'لا تُردّ.']] },
      { t: 'Typische Überschriften · عناوين شائعة', r: [['Mitgliedschaft und Beiträge', 'العضوية والاشتراكات'], ['Beendigung / Kündigung', 'الإنهاء / الإلغاء'], ['Haftung', 'المسؤولية'], ['Nutzung der Räume / Geräte', 'استخدام القاعات / الأدوات']] }
    ],
    aufgabe: {
      anweisung: 'Sie lesen die Gartenordnung eines Gemeinschaftsgartens. Welche Überschriften aus dem Inhaltsverzeichnis passen zu den Paragrafen?\nVier Überschriften werden nicht gebraucht.',
      frage: 'Welche Überschrift passt zu diesem Paragrafen?',
      ueberschriften: ['Mitgliedschaft und Beiträge', 'Nutzung der Beete', 'Gemeinsame Arbeitseinsätze', 'Wasser und Werkzeug', 'Ruhezeiten', 'Haustiere', 'Feste und Gäste', 'Ende der Mitgliedschaft'],
      beispiel: { titel: 'Paragraf 1', text: '(1) Mitglied im Gemeinschaftsgarten „Grüne Mitte“ kann jede volljährige Person werden, die in der Stadt wohnt. (2) Der Jahresbeitrag beträgt 40 Euro und ist bis zum 31. März eines Jahres zu überweisen. (3) Für Menschen mit geringem Einkommen kann der Vorstand den Beitrag auf Antrag ermäßigen.', l: 'a' },
      hinweis_ar: '💡 ثمانية عناوين لثلاث فقرات والمثال: أربعة عناوين لا تُستخدم. العنوان المستخدم يظهر باهتًا.',
      items: [
        { nr: 28, titel: 'Paragraf 4', l: 'd', text: '(1) Gießwasser wird aus den beiden Regentonnen entnommen. Erst wenn diese leer sind, darf der Wasserhahn am Gartenhaus benutzt werden. (2) Schaufeln, Rechen und Schubkarren stehen allen Mitgliedern zur Verfügung. Sie sind nach der Benutzung zu reinigen und in den Geräteschuppen zurückzubringen. (3) Der Verlust oder die Beschädigung eines Geräts ist dem Vorstand umgehend zu melden.', ar: 'الفقرة عن ماء الري (Regentonnen, Wasserhahn) والأدوات (Schaufeln, Rechen) = Wasser und Werkzeug.' },
        { nr: 29, titel: 'Paragraf 6', l: 'c', text: '(1) Viermal im Jahr findet ein gemeinsamer Arbeitstag statt, an dem Wege gepflegt, Hecken geschnitten und der Kompost umgesetzt werden. (2) Jedes Mitglied nimmt an mindestens zwei dieser Termine teil. (3) Wer verhindert ist, kann die Arbeit nach Absprache mit dem Vorstand an einem anderen Tag nachholen.', ar: '«gemeinsamer Arbeitstag» ومشاركة كل عضو مرتين على الأقل = Gemeinsame Arbeitseinsätze.' },
        { nr: 30, titel: 'Paragraf 8', l: 'h', text: '(1) Die Mitgliedschaft kann jeweils zum Ende des Gartenjahres am 31. Oktober schriftlich gekündigt werden. (2) Bis zu diesem Termin ist das Beet abzuernten und in einem ordentlichen Zustand zu übergeben. (3) Bereits gezahlte Beiträge werden nicht zurückerstattet.', ar: 'الموضوع إلغاء العضوية (kündigen). كلمتا «Beet» و«Beiträge» فخّان: الفقرة لا تتكلم عن استخدام الأحواض ولا عن قيمة الاشتراك.' }
      ]
    }
  }
);
