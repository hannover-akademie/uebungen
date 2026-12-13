/* Hannover Sprachakademie – Prüfungstraining ÖSD Zertifikat B2, 13.12.2026
   Eigene Aufgaben im Prüfungsformat (nachempfunden, nicht kopiert). Engine: assets/pruefung.js
   Teil-Dateien: oesd-b2.js (Lesen), oesd-b2-hoeren.js, oesd-b2-schreiben-sprechen.js, oesd-b2-modell2.js. */
(function () {
  // Schriftliche Prüfung: Lesen 20 + Hören 20 + Schreiben 30 = 70 Punkte · Mündliche Prüfung 30 Punkte
  var MAX = { lesen: 20, hoeren: 20, schreiben: 30, sprechen: 30 };
  function punkte(p, k) { return Math.round(p * (MAX[k] || 100) / 100); }
  function note(p, k) {
    if (k === 'sprechen') { var s = punkte(p, k); return s >= 27 ? 0 : s >= 23 ? 1 : s >= 18 ? 2 : 3; }
    return p >= 88 ? 0 : p >= 75 ? 1 : p >= 60 ? 2 : 3;
  }
  var NOTEN = [['sehr gut', 'ممتاز'], ['gut', 'جيد جدًّا'], ['bestanden', 'ناجح'], ['nicht bestanden', 'لم تنجح بعد']];
  var NAME = { lesen: 'القراءة', hoeren: 'الاستماع', schreiben: 'الكتابة', sprechen: 'المحادثة' };

  window.HA_PRUEFUNG = {
    id: 'oesd-b2',
    titel: 'ÖSD Zertifikat B2',
    band: 'Prüfungstraining ÖSD Zertifikat B2',
    zurueck: 'pruefungen.html#b2',
    abcGross: true,
    hinweis_ar: 'كل المهام هنا من تأليف الأكاديمية على نمط امتحان ÖSD Zertifikat B2، وليست أسئلة امتحان رسمية. النموذج الرسمي (Modellsatz) متاح مجانًا على موقع ÖSD.',
    voll_ar: 'جرّب كل قسم كاملًا كما في الامتحان: بوقت محدد ودون شرح أثناء الحل. تُحوَّل الإجابات الصحيحة إلى نقاط بجداول التحويل نفسها التي يستخدمها ÖSD، ثم إلى درجة من 100. في الجزء الكتابي تحتاج إلى 42 من 70 نقطة، وفي الشفهي إلى 18 من 30.',
    vorbereitung_ar: 'في امتحان ÖSD لديك 15 دقيقة تحضير للمهام الثلاث معًا، ويجوز لك استخدام القاموس. اكتب كلمات مفتاحية فقط.',
    summe_ar: 'نقطة من 15 في هذه المهمة (والكتابة كلها 30 نقطة)',
    ueberblick: {
      ar: 'امتحان ÖSD Zertifikat B2 شهادة نمساوية معترف بها في النمسا وألمانيا وسويسرا. له وحدتان يمكن أداؤهما معًا أو كلٌّ على حدة: الجزء الكتابي (القراءة 20 نقطة، والاستماع 20 نقطة، والكتابة 30 نقطة = 70 نقطة) والجزء الشفهي (30 نقطة). تنجح في الجزء الكتابي إذا حصلت على 42 نقطة على الأقل، بشرط ألا تقل القراءة عن 10 والاستماع عن 10. وتنجح في الشفهي بـ 18 نقطة. يُسمح باستخدام القاموس في الامتحان كله. ستسمع في الاستماع أحيانًا لهجة نمساوية.',
      module: [
        { de: 'Lesen', ar: 'القراءة', zeit: '90 Min.', teile: '4 Aufgaben · 40 Items · 20 P.' },
        { de: 'Hören', ar: 'الاستماع', zeit: 'ca. 30 Min.', teile: '2 Aufgaben · 20 P.' },
        { de: 'Schreiben', ar: 'الكتابة', zeit: '90 Min.', teile: '2 Aufgaben · je 15 P. = 30 P.' },
        { de: 'Sprechen', ar: 'المحادثة', zeit: '15 Min. Vorbereitung + ca. 15 Min.', teile: '3 Aufgaben · 30 P.' }
      ],
      skala: [['70–62', 'sehr gut'], ['61–53', 'gut'], ['52–42', 'bestanden'], ['41–0', 'nicht bestanden']]
    },
    module: [
      { m: 'Lesen', ar: 'القراءة', ic: '📖', teile: [['l1', 'Aufgabe 1', 'Langer Text · A/B/C'], ['l2', 'Aufgabe 2', 'Überschriften zuordnen'], ['l3', 'Aufgabe 3', 'Rechten Rand ergänzen'], ['l4', 'Aufgabe 4', 'Werbebrief · ein Wort je Lücke']] },
      { m: 'Hören', ar: 'الاستماع', ic: '🎧', teile: [['h1', 'Aufgabe 1', 'Radiosendung · R/F · 2×'], ['h2', 'Aufgabe 2', 'Informationen notieren · 1×']] },
      { m: 'Schreiben', ar: 'الكتابة', ic: '✍️', teile: [['s1', 'Aufgabe 1', 'Beschwerde-E-Mail'], ['s2', 'Aufgabe 2', 'Meinung · Variante A oder B']] },
      { m: 'Sprechen', ar: 'المحادثة', ic: '🗣️', teile: [['sp1', 'Aufgabe 1', 'Kennenlernen und beraten'], ['sp2', 'Aufgabe 2', 'Bild beschreiben und interpretieren'], ['sp3', 'Aufgabe 3', 'Meinungsaustausch']] }
    ],
    voll: {
      lesen: { m: 'Lesen', ar: 'القراءة', ic: '📖', min: 90, ids: ['l1', 'l2', 'l3', 'l4'] },
      hoeren: { m: 'Hören', ar: 'الاستماع', ic: '🎧', min: 30, ids: ['h1', 'h2'] },
      schreiben: { m: 'Schreiben', ar: 'الكتابة', ic: '✍️', min: 90, ids: ['s1', 's2'] },
      sprechen: { m: 'Sprechen', ar: 'المحادثة', ic: '🗣️', min: 15, vorb: 15, ids: ['sp1', 'sp2', 'sp3'] }
    },
    vollOrdnung: ['lesen', 'hoeren', 'schreiben', 'sprechen'],
    regeln: {
      lesen: ['لديك 90 دقيقة للمهام الأربع (40 سؤالًا). ابدأ بالمهمة التي تحبها، لكن لا تنسَ أي مهمة.', 'النقاط كما في ÖSD: المهمة 1 و 2 خمس نقاط لكل منهما (نقطة لكل سؤال)، والمهمتان 3 و 4 تُحوَّل إجاباتهما الصحيحة إلى 5 نقاط بجدول. المجموع 20 نقطة.', 'تحتاج إلى 10 نقاط على الأقل في القراءة.', 'عندما ينتهي الوقت تُصحَّح إجاباتك تلقائيًّا.'],
      hoeren: ['مهمتان في نحو 30 دقيقة.', 'المهمة 1: تسمع البرنامج الإذاعي مرتين. المهمة 2: تسمع الحوار مرة واحدة فقط.', 'اقرأ المهمة قبل أن تضغط على زر التشغيل (في الامتحان 90 ثانية لكل مهمة).', 'المهمة 1 عشر نقاط، والمهمة 2 عشر نقاط. تحتاج إلى 10 من 20.'],
      schreiben: ['مهمتان في 90 دقيقة: رسالة شكوى، ثم نص رأي (تختار A أو B).', 'نحو 120 كلمة لكل نص. لا تنسَ التحية والختام في الرسالة.', 'عند التسليم يصحّح الذكاء الاصطناعي النصين بمعايير ÖSD الأربعة (للمسجَّلين)، وتحصل على درجتك من 30 ومن 100.', 'بعد التصحيح تظهر النصوص النموذجية.'],
      sprechen: ['15 دقيقة تحضير: اقرأ المهام الثلاث، واختر صورة للمهمة 2، واكتب كلمات مفتاحية.', 'ثم نحو 15 دقيقة كلام: المهمة 1 تعارف ونصائح، المهمة 2 الصورة، المهمة 3 نقاش تدافع فيه عن رأي شخص.', 'في النهاية تقيّم نفسك بمعايير الامتحان، فتحصل على درجة تقريبية من 30 ومن 100.']
    },
    praedikat: function (p, k) { return NOTEN[note(p, k)]; },
    bestanden: function (p, k) { return k === 'lesen' || k === 'hoeren' ? p >= 50 : note(p, k) < 3; },
    ergebnisText: function (p, k) {
      var pk = punkte(p, k), mx = MAX[k];
      if (k === 'lesen' || k === 'hoeren') {
        return 'نتيجتك في ' + NAME[k] + ': نحو ' + pk + ' من ' + mx + ' نقطة. ' + (pk >= 10 ? 'هذا يكفي لحدّ النجاح في هذا القسم (10 نقاط). ' : 'تحتاج إلى 10 نقاط على الأقل في هذا القسم، وإلا لا تنجح في الجزء الكتابي كله. ') + 'راجع الشرح تحت الأخطاء، ثم جرّب النموذج الآخر.';
      }
      if (k === 'sprechen') return 'درجتك التقريبية في المحادثة: نحو ' + pk + ' من 30 نقطة. ' + (pk >= 18 ? 'هذا يكفي للنجاح (18 نقطة).' : 'تحتاج إلى 18 نقطة للنجاح. تدرّب على كل مهمة وحدها مع النموذج، ثم أعد المحاولة.');
      return 'نتيجتك في الكتابة: نحو ' + pk + ' من 30 نقطة. قارن نصيك بالنصين النموذجيين، وانتبه إلى معيار تنفيذ المهمة: هل تناولت كل النقاط؟';
    },
    // Schriftliche Prüfung: Lesen + Hören + Schreiben zusammen (… / 70)
    vollZusatz: function (k, n, p, stand) {
      if (k === 'sprechen') return null;
      var teile = ['lesen', 'hoeren', 'schreiben'], summe = 0, fehlt = [], lesen = 0, hoeren = 0;
      teile.forEach(function (t) {
        var s = t === k ? { best: p } : stand('voll-' + t + '-' + n);
        if (!s || s.best == null) { fehlt.push(NAME[t]); return; }
        var x = punkte(s.best, t); summe += x;
        if (t === 'lesen') lesen = x; if (t === 'hoeren') hoeren = x;
      });
      if (fehlt.length) return 'في ÖSD تُجمع القراءة والاستماع والكتابة في جزء كتابي واحد (70 نقطة). حلّ أيضًا ' + fehlt.join(' و') + ' في النموذج ' + n + ' لترى مجموعك.';
      var ok = summe >= 42 && lesen >= 10 && hoeren >= 10;
      return 'الجزء الكتابي في النموذج ' + n + ' (آخر أفضل نتائجك): نحو ' + summe + ' من 70 ← ' + (ok ? NOTEN[summe >= 62 ? 0 : summe >= 53 ? 1 : 2][0] + ' ✓' : 'nicht bestanden' + (summe >= 42 ? ' (القراءة أو الاستماع أقل من 10)' : ' (تحتاج إلى 42)')) + '.';
    },
    // Sprechen: Aufgabenerfüllung je Aufgabe + Sprache für alle drei Aufgaben = 30 (Gewichtung für das Training)
    sprachKriterien_titel: 'Sprache · für alle drei Aufgaben',
    sprachKriterien: [
      ['Kohärenz und Flüssigkeit', 'الترابط والطلاقة', 'هل تتكلم بطلاقة ودون توقف طويل؟ هل تربط أفكارك بأدوات ربط (deshalb, trotzdem, außerdem …)؟', 5],
      ['Wortschatz', 'المفردات', 'هل مفرداتك متنوعة ودقيقة ومناسبة لمستوى B2؟', 5],
      ['Strukturen', 'التراكيب', 'هل تستخدم جملًا فرعية ومبني للمجهول و Konjunktiv II بشكل صحيح غالبًا؟', 5],
      ['Aussprache und Intonation', 'النطق والتنغيم', 'هل كلامك واضح ومفهوم بسهولة؟', 3]
    ],
    teile: [],
    modelle: {}
  };
})();

(window.HA_PRUEFUNG.teile).push(
  // ================================================================== LESEN AUFGABE 1
  {
    id: 'l1', modul: 'Lesen', label: 'Aufgabe 1', typ: 'presse', nr: 1, ic: '📖', farbe: 'l', punkteMax: 5, minuten: 25,
    name: 'Einen langen Text verstehen', name_ar: 'فهم نص طويل من الصحافة',
    dauer: 'circa 25 Minuten', umfang: '1 Text · 5 Aufgaben A/B/C', punkte: '5 Punkte (1 je Aufgabe)',
    was: 'تقرأ مقالًا طويلًا من جريدة أو مجلة نمساوية (نحو صفحة كاملة)، ثم تكمل خمس جمل. لكل جملة ثلاث نهايات (A أو B أو C)، وواحدة فقط تطابق النص. الأسئلة تسير بترتيب النص، وفي البداية مثال محلول. المطلوب الفهم الدقيق: يجب أن تجد في النص الموضع الذي يثبت إجابتك.',
    bewertung: [['Aufgaben 1–5', 'الأسئلة 1–5', 'كل إجابة صحيحة = نقطة واحدة.', 5]],
    bewertung_hinweis: 'المهمة 1 تمثّل 5 من 20 نقطة في القراءة. النص طويل، لكن لا تقضِ فيه أكثر من 25 دقيقة، لأن المهمة 3 تحتاج إلى وقت أيضًا.',
    schritte: [
      ['اقرأ العنوان والعنوان الفرعي', 'ما الموضوع؟ ما الذي تتوقع أن تقرأه؟ هذا يسهّل فهم النص.'],
      ['اقرأ بدايات الجمل الخمس فقط', 'كل بداية تخبرك عمّا تبحث عنه: شخص؟ سبب؟ رقم؟ وهي بترتيب النص.'],
      ['اقرأ النص فقرة بعد فقرة', 'بعد كل فقرة انظر: هل هناك سؤال عنها؟ ضع خطًّا تحت الجملة المهمة.'],
      ['قارن الخيارات الثلاثة بالنص بدقة', 'الخيار الخاطئ يستعمل غالبًا كلمات من النص، لكنه يغيّر شيئًا صغيرًا: شخصًا آخر، أو «كل» بدل «بعض»، أو سببًا آخر.'],
      ['راجع', 'هل لكل إجابة جملة في النص تثبتها؟ لا تجب من معلوماتك العامة.']
    ],
    zeitplan: [['3 Min.', 'العنوان وبدايات الجمل'], ['18 Min.', 'القراءة والحل'], ['4 Min.', 'المراجعة']],
    fallen: [
      'اختيار جملة صحيحة في الواقع لكنها غير مذكورة في النص.',
      'الكلمات المطلقة في الخيارات: nur, immer, alle, nie، فغالبًا تجعل الخيار خاطئًا.',
      'الخلط بين آراء الأشخاص المختلفين في النص: مَن قال ماذا؟',
      'قراءة النص كله كلمة كلمة: لا وقت لذلك، ابحث عن المواضع المهمة.',
      'القاموس مسموح، لكن لا تبحث عن كل كلمة: ابحث فقط عن الكلمة التي تحتاجها للإجابة.'
    ],
    redemittel: [
      { t: 'Typisch in Zeitungstexten · عبارات المقالات', r: [['Laut einer Umfrage …', 'وفقًا لاستطلاع …'], ['Zu diesem Ergebnis kommt …', 'إلى هذه النتيجة توصّل …'], ['Das liegt nicht an …, sondern an …', 'السبب ليس … بل …'], ['…, kritisiert Frau Berger.', '… تنتقد السيدة بيرغر.']] },
      { t: 'Wörter, die die Bedeutung ändern · كلمات تغيّر المعنى', r: [['nicht immer / kaum', 'ليس دائمًا / بالكاد'], ['ursprünglich', 'في الأصل'], ['höchstens / mindestens', 'على الأكثر / على الأقل'], ['zwar …, aber …', 'صحيح أن … لكن …']] }
    ],
    aufgabe: {
      anweisung: 'Lesen Sie zuerst den folgenden Text und lösen Sie dann die fünf Aufgaben.\nMarkieren Sie die richtige Antwort (A, B oder C). Für jede Aufgabe gibt es nur eine richtige Lösung (siehe Beispiel).',
      texte: [{
        quelle: 'aus einer österreichischen Wochenzeitung (für das Training geschrieben)',
        titel: 'Reparieren statt wegwerfen',
        unter: 'Warum immer mehr Menschen ihre kaputten Geräte nicht mehr in den Müll werfen',
        text: 'Ein Toaster, der nicht mehr heiß wird, eine Hose mit einem Loch, ein Fahrrad mit quietschenden Bremsen: Früher wären solche Dinge bei vielen Menschen im Müll gelandet. Heute bringen immer mehr Österreicherinnen und Österreicher sie in ein Repair-Café. Dort reparieren sie ihre Sachen gemeinsam mit ehrenamtlichen Helferinnen und Helfern, die sich mit Elektrik, Nähmaschinen oder Fahrrädern auskennen. Allein in Wien gibt es inzwischen mehr als dreißig solcher Treffpunkte.\nDie Idee stammt ursprünglich aus den Niederlanden. 2009 organisierte eine Journalistin in Amsterdam das erste Repair-Café, weil sie sich darüber ärgerte, wie viele noch brauchbare Gegenstände weggeworfen werden. Das Konzept ist einfach: Einmal im Monat treffen sich Menschen in einem Gemeindesaal, einer Bibliothek oder einem Café. Wer etwas Kaputtes mitbringt, bezahlt nichts, die Organisatoren freuen sich aber über eine kleine Spende für Werkzeug und Ersatzteile.\n„Viele kommen zuerst nur, weil sie Geld sparen wollen“, erzählt Michaela Berger, die seit vier Jahren ein Repair-Café in Graz leitet. „Aber nach dem zweiten oder dritten Besuch merken sie, dass es um mehr geht.“ Die Besucherinnen und Besucher sollen nämlich nicht einfach warten, bis ihr Gerät wieder funktioniert. Sie schrauben selbst mit, stellen Fragen und lernen dabei, wie ein Wasserkocher oder ein Staubsauger aufgebaut ist. „Unser Ziel ist, dass die Leute beim nächsten Mal kleinere Reparaturen selbst schaffen“, sagt Berger.\nNicht immer gelingt das. Ungefähr ein Drittel der Gegenstände kann auch im Repair-Café nicht mehr gerettet werden. Oft liegt das nicht an fehlendem Wissen, sondern an der Bauweise: Manche Hersteller kleben Akkus fest oder verwenden spezielle Schrauben, damit man die Geräte nicht öffnen kann. Ersatzteile sind häufig teuer oder gar nicht erhältlich. „Manchmal kostet ein neuer Akku fast so viel wie ein neues Handy“, kritisiert Berger.\nHier will die Politik nun gegensteuern. Seit 2022 fördert der Staat Reparaturen mit dem sogenannten Reparaturbonus: Wer ein Elektrogerät in einem Fachbetrieb reparieren lässt, bekommt die Hälfte der Kosten zurück, höchstens jedoch 200 Euro. Außerdem hat die Europäische Union beschlossen, dass Hersteller Ersatzteile für bestimmte Geräte länger anbieten müssen.\nFür die Ehrenamtlichen ist die Arbeit trotzdem vor allem eines: eine Freude. Der pensionierte Elektriker Josef Huber kommt jeden Monat ins Grazer Repair-Café. „Wenn eine ältere Dame strahlt, weil das Radio ihres verstorbenen Mannes wieder spielt, dann weiß ich, warum ich hier bin“, sagt er. Und wenn etwas nicht mehr zu reparieren ist? „Dann haben wir wenigstens gemeinsam einen Kaffee getrunken.“',
        beispiel: { nr: 0, t: 'In Repair-Cafés …', o: ['werden kaputte Geräte gegen neue getauscht.', 'reparieren Menschen ihre Sachen zusammen mit Helfern.', 'arbeiten ausgebildete Techniker gegen Bezahlung.'], l: 1 },
        items: [
          { nr: 1, t: 'Das erste Repair-Café …', o: ['wurde von einer Gruppe von Technikern gegründet.', 'entstand, weil eine Frau sich über die vielen weggeworfenen Dinge ärgerte.', 'fand in einem Wiener Gemeindesaal statt.'], l: 1,
            beleg: '2009 organisierte eine Journalistin in Amsterdam das erste Repair-Café, weil sie sich darüber ärgerte, wie viele noch brauchbare Gegenstände weggeworfen werden.',
            ar: 'أسّسته صحفية (لا مجموعة فنيين) في أمستردام (لا في فيينا)، لأنها انزعجت من كثرة الأشياء الصالحة التي تُرمى.' },
          { nr: 2, t: 'Wer etwas in einem Repair-Café reparieren lässt, …', o: ['muss eine feste Gebühr bezahlen.', 'kann freiwillig etwas Geld geben.', 'muss die Ersatzteile selbst mitbringen.'], l: 1,
            beleg: 'Wer etwas Kaputtes mitbringt, bezahlt nichts, die Organisatoren freuen sich aber über eine kleine Spende …',
            ar: '«bezahlt nichts» = لا يدفع شيئًا، و«Spende» = تبرّع اختياري. لا توجد رسوم ثابتة.' },
          { nr: 3, t: 'Laut Michaela Berger sollen die Besucherinnen und Besucher …', o: ['lernen, kleinere Reparaturen selbst durchzuführen.', 'in Ruhe warten, bis die Helfer fertig sind.', 'möglichst oft wiederkommen, um Geld zu sparen.'], l: 0,
            beleg: '„Unser Ziel ist, dass die Leute beim nächsten Mal kleinere Reparaturen selbst schaffen“',
            ar: 'الهدف أن يتعلّم الزوار إصلاح الأشياء الصغيرة بأنفسهم. الخيار B عكس النص: «sollen nicht einfach warten».' },
          { nr: 4, t: 'Viele Geräte können nicht repariert werden, weil …', o: ['die Helferinnen und Helfer zu wenig Erfahrung haben.', 'die Hersteller sie so bauen, dass man sie kaum öffnen kann.', 'die Besucher sie zu spät ins Repair-Café bringen.'], l: 1,
            beleg: 'Oft liegt das nicht an fehlendem Wissen, sondern an der Bauweise: Manche Hersteller kleben Akkus fest …',
            ar: 'السبب طريقة التصنيع (بطاريات ملصقة، مسامير خاصة)، و«nicht an fehlendem Wissen» تنفي الخيار A صراحة.' },
          { nr: 5, t: 'Der Reparaturbonus …', o: ['ersetzt die gesamten Kosten einer Reparatur.', 'gilt nur für Reparaturen in Repair-Cafés.', 'übernimmt die Hälfte der Kosten, wenn ein Fachbetrieb repariert.'], l: 2,
            beleg: 'Wer ein Elektrogerät in einem Fachbetrieb reparieren lässt, bekommt die Hälfte der Kosten zurück, höchstens jedoch 200 Euro.',
            ar: '«die Hälfte der Kosten» = نصف التكاليف، وفقط في ورشة متخصصة (Fachbetrieb)، لا في مقهى الإصلاح.' }
        ]
      }]
    }
  },

  // ================================================================== LESEN AUFGABE 2
  {
    id: 'l2', modul: 'Lesen', label: 'Aufgabe 2', typ: 'ueberschriften', nr: 2, ic: '📖', farbe: 'l', punkteMax: 5, minuten: 15,
    name: 'Überschriften zuordnen', name_ar: 'اختيار العنوان المناسب لكل نص',
    dauer: 'circa 15 Minuten', umfang: '5 kurze Texte · 10 Überschriften', punkte: '5 Punkte (1 je Text)',
    was: 'تقرأ خمسة نصوص قصيرة من الصحف (أخبار وتقارير قصيرة من النمسا وألمانيا وسويسرا) وعشرة عناوين. تختار لكل نص العنوان الذي يلخّص فكرته كلها. خمسة عناوين لا تناسب أي نص. العناوين الخاطئة تتحدث غالبًا عن الموضوع نفسه، لكنها تقول شيئًا آخر.',
    bewertung: [['Aufgaben 1–5', 'الأسئلة 1–5', 'كل عنوان صحيح = نقطة واحدة.', 5]],
    bewertung_hinweis: 'في ÖSD يُقيَّم كل نص وحده، حتى لو استخدمت حرفًا مرتين. لكن في الواقع كل عنوان يناسب نصًّا واحدًا فقط.',
    schritte: [
      ['اقرأ العناوين العشرة وجمّعها', 'ستلاحظ أزواجًا من العناوين عن موضوع واحد (مثلًا: أسبوع العمل من أربعة أيام). عنوان واحد من كل زوج صحيح غالبًا.'],
      ['اقرأ النص الأول كاملًا', 'اسأل نفسك: ما الخبر الأساسي؟ ماذا حدث؟ ما النتيجة؟'],
      ['قارن العنوانين المتشابهين', 'أيهما يقول ما يقوله النص بالضبط؟ انتبه إلى النتيجة: هل التجربة نجحت أم فشلت؟ للصغار أم للكبار؟'],
      ['اكتب الحرف وانتقل', 'إذا لم تكن متأكدًا، عد إلى النص بعد حل النصوص الأخرى.']
    ],
    zeitplan: [['3 Min.', 'العناوين'], ['10 Min.', 'النصوص'], ['2 Min.', 'المراجعة']],
    fallen: [
      'اختيار عنوان لأن فيه كلمة من النص.',
      'عنوان يناسب جملة واحدة فقط من النص، لا الفكرة كلها.',
      'عدم الانتباه إلى الفئة: Jugendliche أم Erwachsene؟ Kinder أم Eltern؟',
      'عدم الانتباه إلى النتيجة: «kommt» أم «kommt nicht»؟'
    ],
    redemittel: [
      { t: 'Nachrichtensprache · لغة الأخبار', r: [['ein Pilotprojekt / eine Testphase', 'مشروع تجريبي / مرحلة تجربة'], ['Zu diesem Ergebnis kommt eine Studie.', 'إلى هذه النتيجة توصّلت دراسة.'], ['Die Stadt reagiert nun: …', 'تتحرك المدينة الآن: …'], ['Das Modell soll beibehalten werden.', 'سيُحتفظ بالنموذج.']] }
    ],
    aufgabe: {
      anweisung: 'Lesen Sie die zehn Überschriften und die fünf Texte. Suchen Sie dann zu jedem Text (1–5) die passende Überschrift (a–j).\nPro Text gibt es nur eine richtige Lösung. Fünf Überschriften passen nicht.',
      ueberschriften: [
        'Weniger Stress dank Vier-Tage-Woche',
        'Homeoffice: Firmen müssen Büromöbel bezahlen',
        'Studie: Jugendliche schlafen zu wenig',
        'Wiener Bäder haben im Sommer länger geöffnet',
        'Handwerk sucht Nachwuchs: Lehre mit Zukunft',
        'Immer mehr junge Menschen wollen studieren',
        'Das Smartphone gehört nicht ins Schlafzimmer',
        'Testphase beendet: Vier-Tage-Woche kommt nicht',
        'Mehr Bäume und Brunnen gegen die Hitze',
        'Schwimmen lernen während der Schulzeit'
      ],
      items: [
        { nr: 1, l: 'a', text: 'Weniger Stunden, gleiches Gehalt: In einem Pilotprojekt haben mehrere Firmen in der Steiermark ein halbes Jahr lang die Vier-Tage-Woche getestet. Die Beschäftigten arbeiteten 32 statt 38,5 Stunden pro Woche. Das Ergebnis überrascht: Die Zahl der Krankenstände ging deutlich zurück, und die meisten Mitarbeiterinnen und Mitarbeiter gaben an, sich erholter und weniger gestresst zu fühlen. Fast alle Betriebe wollen das Modell nun beibehalten.',
          ar: 'النتيجة إيجابية: ضغط أقل، والشركات تريد الاحتفاظ بالنموذج (a). العنوان h عكس النص: النص يقول إن النموذج سيستمر.' },
        { nr: 2, l: 'g', text: 'Wer abends noch lange auf das Handy schaut, schläft schlechter. Zu diesem Ergebnis kommt eine Untersuchung mit 1.200 Erwachsenen. Das blaue Licht des Bildschirms bremst die Produktion des Schlafhormons Melatonin, außerdem halten Nachrichten und Videos das Gehirn wach. Die Forscherinnen empfehlen deshalb, das Smartphone eine Stunde vor dem Schlafengehen wegzulegen und es nachts gar nicht erst ins Schlafzimmer mitzunehmen.',
          ar: 'النصيحة الأساسية: لا تأخذ الهاتف إلى غرفة النوم (g). العنوان c خاطئ: الدراسة عن البالغين (Erwachsene) لا عن المراهقين.' },
        { nr: 3, l: 'e', text: 'Tischlerinnen, Installateure, Elektrikerinnen: In vielen Handwerksberufen fehlen in Österreich Fachkräfte. Die Wirtschaftskammer startet deshalb eine Informationskampagne an Schulen. Sie will Jugendlichen zeigen, dass eine Lehre nicht nur ein gutes Einkommen, sondern auch sehr gute Chancen auf einen sicheren Arbeitsplatz bietet. Wer nach der Lehre die Meisterprüfung macht, kann später sogar einen eigenen Betrieb gründen.',
          ar: 'الحِرف تبحث عن شباب، والتدريب المهني (Lehre) له مستقبل (e). العنوان f خاطئ: النص لا يتحدث عن الدراسة الجامعية.' },
        { nr: 4, l: 'i', text: 'Im vergangenen Sommer wurden in Wien an mehr als 30 Tagen über 30 Grad gemessen. Damit die Stadt auch in Zukunft lebenswert bleibt, will die Stadtverwaltung in den nächsten Jahren Tausende neue Bäume pflanzen. Zusätzlich sollen in allen Bezirken Trinkbrunnen und sogenannte Sprühnebel-Duschen entstehen, an denen sich die Menschen an heißen Tagen abkühlen können.',
          ar: 'أشجار ونوافير ضد الحر (i). العنوان d خاطئ: النص لا يذكر حمّامات السباحة ومواعيدها.' },
        { nr: 5, l: 'j', text: 'Immer weniger Kinder können sicher schwimmen. Eine Gemeinde in Oberösterreich reagiert nun: Ab Herbst können alle Kinder der dritten und vierten Volksschulklasse kostenlos einen zehnwöchigen Schwimmkurs besuchen. Die Kurse finden während der Unterrichtszeit statt, die Eltern müssen sich also um nichts kümmern.',
          ar: 'دورات سباحة مجانية أثناء وقت المدرسة (j). Volksschule في النمسا = المدرسة الابتدائية.' }
      ]
    }
  },

  // ================================================================== LESEN AUFGABE 3
  {
    id: 'l3', modul: 'Lesen', label: 'Aufgabe 3', typ: 'rand', nr: 3, ic: '📖', farbe: 'l', minuten: 25,
    umrechnung: [[18, 5], [15, 4], [11, 3], [7, 2], [4, 1]],
    name: 'Text mit abgeschnittenem Rand rekonstruieren', name_ar: 'إكمال نص قُطع هامشه الأيمن',
    dauer: 'circa 25 Minuten', umfang: '1 Zeitungsartikel · 20 Lücken', punkte: '5 Punkte (20 Lösungen → Tabelle)',
    was: 'أمامك نسخة من مقال صحفي، لكن الهامش الأيمن مقطوع: في آخر كل سطر ينقص جزء من كلمة أو كلمة قصيرة كاملة. تكتب الحروف الناقصة على الهامش. لكل فجوة حل واحد من 3 حروف على الأكثر. هذه المهمة تختبر القواعد والمفردات معًا: نهايات الكلمات، الأفعال، أدوات الربط وأدوات التعريف.',
    bewertung: [['20 Lücken', '20 فجوة', 'تُحوَّل الإجابات الصحيحة إلى نقاط: 18–20 = 5، 15–17 = 4، 11–14 = 3، 7–10 = 2، 4–6 = 1.', 5]],
    bewertung_hinweis: 'الأخطاء الإملائية الصغيرة (مثل ss بدل ß أو الحرف الكبير والصغير) لا تُحسب خطأ في ÖSD إذا لم يتغير المعنى. التصحيح هنا يقبل ss و ß.',
    schritte: [
      ['اقرأ النص كله أولًا بسرعة', 'ما الموضوع؟ هذا يساعدك على تخمين الكلمات.'],
      ['اقرأ كل سطر مع بداية السطر التالي', 'الكلمة الناقصة تكمّل الجملة، وأحيانًا تبدأ الجملة الجديدة في السطر التالي.'],
      ['اسأل: ما نوع الكلمة؟', 'فعل ← ما الفاعل؟ (nutzt / nutzen). اسم ← مفرد أم جمع؟ أداة ← أي حالة إعرابية؟ (in den Städten).'],
      ['اكتب الحروف الناقصة فقط', 'لا تكتب الكلمة كلها: «fah» ← «ren». 3 حروف على الأكثر.'],
      ['راجع الجملة كاملة', 'اقرأ الجملة مع إجابتك: هل هي صحيحة نحويًّا ومنطقية؟']
    ],
    zeitplan: [['3 Min.', 'قراءة النص'], ['18 Min.', 'الفجوات'], ['4 Min.', 'المراجعة']],
    fallen: [
      'كتابة الكلمة كاملة بدل الحروف الناقصة فقط.',
      'نسيان نهاية الحالة الإعرابية: in d|en Städten (Dativ Plural).',
      'نسيان تصريف الفعل مع الفاعل: eine Person nu|tzt، لا nutzen.',
      'ترك فجوة فارغة: خمّن دائمًا، فلا خصم على الخطأ.'
    ],
    redemittel: [
      { t: 'Häufige kurze Lösungen · حلول قصيرة شائعة', r: [['-en / -er / -em / -es', 'نهايات الصفات والأدوات'], ['und / oder / aber / dass', 'أدوات الربط'], ['den / dem / der / die', 'أدوات التعريف'], ['auch / noch / nur / mit', 'كلمات قصيرة متكررة']] },
      { t: 'Typische Wortenden · نهايات كلمات نموذجية', r: [['-ung / -heit / -keit', 'نهايات أسماء مؤنثة'], ['-lich / -ig / -isch', 'نهايات صفات'], ['-ten / -te (Präteritum)', 'نهايات الماضي البسيط']] }
    ],
    aufgabe: {
      anweisung: 'Sie haben die Kopie eines Zeitungsartikels bekommen. Leider ist der rechte Rand abgeschnitten.\nRekonstruieren Sie den Text: Schreiben Sie die fehlenden Wörter oder Wortteile an den rechten Rand (siehe Beispiele a und b). Für jede Lücke gibt es eine Lösung mit höchstens drei Buchstaben.',
      titel: 'Mit dem Rad ins Büro',
      zeilen: [
        { t: 'Wien. Immer mehr Menschen in Österreich fah', bsp: 'a', l: 'ren' },
        { t: 'mit dem Fahrrad zur Arbeit. Laut ei', bsp: 'b', l: 'ner' },
        { t: 'neuen Umfrage des Verkehrsclubs Österreich nu', nr: 1 },
        { t: 'bereits jede fünfte Person in d', nr: 2 },
        { t: 'Städten regelmäßig das Rad für den Weg ins Bü', nr: 3 },
        { t: 'Vor zehn Jahren war es nur jede zeh', nr: 4 },
        { t: 'Als wichtigste Gründe nennen die Befragten d', nr: 5 },
        { t: 'Gesundheit und die Umwelt, aber au', nr: 6 },
        { t: 'die hohen Kosten für Benzin und Parkplä', nr: 7 },
        { t: 'Besonders beliebt sind Elektrofahrräder, m', nr: 8 },
        { t: 'denen man auch längere Strecken ohne gro', nr: 9 },
        { t: 'Anstrengung schafft. Viele Unternehmen unterstüt', nr: 10 },
        { t: 'ihre Mitarbeiterinnen und Mitarbeiter inzwisch', nr: 11 },
        { t: 'indem sie Duschen und sichere Abstellplätze anbie', nr: 12 },
        { t: 'Manche Firmen zahlen sogar einen Zusch', nr: 13 },
        { t: 'wenn Beschäftigte ein Dienstrad kaufen. Kri', nr: 14 },
        { t: 'gibt es dagegen an den Radwegen, die in vie', nr: 15 },
        { t: 'Gemeinden zu schmal oder gar nicht vorhan', nr: 16 },
        { t: 'sind. Der Verkehrsclub fordert deshalb, d', nr: 17 },
        { t: 'die Gemeinden mehr Geld für sichere Radwege ausge', nr: 18 },
        { t: 'Nur so könne man noch mehr Menschen dazu brin', nr: 19 },
        { t: 'das Auto öfter in der Garage stehen zu las', nr: 20 }
      ],
      items: [
        { nr: 1, l: ['tzt'], ar: 'nutzt: الفاعل «jede fünfte Person» مفرد ← nutzt.' },
        { nr: 2, l: ['en'], ar: 'in den Städten: Dativ Plural ← den.' },
        { nr: 3, l: ['ro'], ar: 'ins Büro = المكتب.' },
        { nr: 4, l: ['nte'], ar: 'jede zehnte (Person): عدد ترتيبي.' },
        { nr: 5, l: ['ie'], ar: 'die Gesundheit: مؤنث ← die.' },
        { nr: 6, l: ['ch'], ar: 'aber auch = بل وأيضًا.' },
        { nr: 7, l: ['tze'], ar: 'Parkplätze: جمع Parkplatz.' },
        { nr: 8, l: ['it'], ar: 'mit denen = التي (بها): حرف جر + ضمير وصل.' },
        { nr: 9, l: ['ße', 'sse'], ar: 'ohne große Anstrengung = دون جهد كبير.' },
        { nr: 10, l: ['zen'], ar: 'Viele Unternehmen unterstützen: الفاعل جمع.' },
        { nr: 11, l: ['en'], ar: 'inzwischen = في هذه الأثناء / الآن.' },
        { nr: 12, l: ['ten'], ar: 'indem sie … anbieten: الفعل في آخر الجملة الفرعية.' },
        { nr: 13, l: ['uss', 'uß'], ar: 'einen Zuschuss = دعمًا ماليًّا.' },
        { nr: 14, l: ['tik'], ar: 'Kritik gibt es … = هناك انتقاد …' },
        { nr: 15, l: ['len'], ar: 'in vielen Gemeinden: Dativ Plural ← vielen.' },
        { nr: 16, l: ['den'], ar: 'vorhanden sind = موجودة.' },
        { nr: 17, l: ['ass', 'aß'], ar: 'fordert, dass … = يطالب بأن …' },
        { nr: 18, l: ['ben'], ar: 'Geld ausgeben = ينفق مالًا: الفعل في آخر الجملة بعد dass.' },
        { nr: 19, l: ['gen'], ar: 'jemanden dazu bringen, etwas zu tun = يدفع شخصًا إلى فعل شيء.' },
        { nr: 20, l: ['sen'], ar: 'stehen zu lassen = أن يترك (السيارة) واقفة.' }
      ]
    }
  },

  // ================================================================== LESEN AUFGABE 4
  {
    id: 'l4', modul: 'Lesen', label: 'Aufgabe 4', typ: 'offen', nr: 4, ic: '📖', farbe: 'l', minuten: 20,
    umrechnung: [[9, 5], [7, 4], [5, 3], [3, 2], [1, 1]],
    name: 'Werbebrief: fehlende Wörter ergänzen', name_ar: 'رسالة إعلانية: أكمل الكلمات الناقصة',
    dauer: 'circa 20 Minuten', umfang: '1 Werbebrief · 10 Lücken', punkte: '5 Punkte (10 Lösungen → Tabelle)',
    was: 'تقرأ رسالة إعلانية (فندق، معرض، مدرسة لغات …) فيها عشر فجوات. تكتب في كل فجوة كلمة واحدة فقط، دون اختيارات. الكلمة يجب أن تناسب المعنى وتكون صحيحة نحويًّا. غالبًا تكون الحلول كلمات صغيرة: حروف جر، أدوات ربط، ضمائر، أفعال مساعدة، zu.',
    bewertung: [['10 Lücken', '10 فجوات', 'تُحوَّل الإجابات الصحيحة إلى نقاط: 9–10 = 5، 7–8 = 4، 5–6 = 3، 3–4 = 2، 1–2 = 1.', 5]],
    bewertung_hinweis: 'في ÖSD تُقبل كل كلمة تناسب المعنى والقواعد، حتى لو لم تكن في قائمة الحلول. هنا يقبل التصحيح الآلي الحلول الشائعة فقط، فإذا كتبت كلمة أخرى صحيحة فاحكم بنفسك.',
    schritte: [
      ['اقرأ الرسالة كلها أولًا', 'مَن يكتب؟ ماذا يعرض؟ هذا يساعدك على فهم كل جملة.'],
      ['انظر إلى ما قبل الفجوة وما بعدها', 'هل بعد الفجوة اسم؟ ← ربما حرف جر أو أداة. هل الفعل في آخر الجملة؟ ← ربما أداة ربط فرعية (dass, damit, wenn).'],
      ['فكّر في التعبيرات الثابتة', 'genug von etwas haben · von … aus · sich freuen, Sie begrüßen zu dürfen.'],
      ['اكتب كلمة واحدة فقط', 'لا تكتب كلمتين في فجوة واحدة، ولا تترك أي فجوة فارغة.']
    ],
    zeitplan: [['3 Min.', 'قراءة الرسالة'], ['14 Min.', 'الفجوات'], ['3 Min.', 'المراجعة']],
    fallen: [
      'كتابة كلمتين في فجوة واحدة: الحل دائمًا كلمة واحدة.',
      'نسيان «zu» قبل المصدر: … begrüßen zu dürfen.',
      'أداة ربط خاطئة: weil بدل damit (الغرض ← damit).',
      'نسيان أن «wo» يمكن أن يأتي بعد اسم مكان: in Tirol, wo …'
    ],
    redemittel: [
      { t: 'Werbebriefe · عبارات الرسائل الإعلانية', r: [['Gönnen Sie sich …!', 'دلّل نفسك بـ …!'], ['Als besonderes Angebot erhalten Sie …', 'كعرض خاص تحصل على …'], ['Wir freuen uns darauf, Sie begrüßen zu dürfen.', 'يسعدنا أن نستقبلك.'], ['Haben Sie noch Fragen? Rufen Sie uns an.', 'هل لديك أسئلة؟ اتصل بنا.']] },
      { t: 'Kleine Wörter, große Wirkung · كلمات صغيرة مهمة', r: [['damit / sodass', 'لكي / بحيث'], ['von … aus', 'من … (نقطة البداية)'], ['bis (zum) 30. April', 'حتى 30 أبريل'], ['die / das / der (Relativpronomen)', 'ضمائر الوصل']] }
    ],
    aufgabe: {
      anweisung: 'Im folgenden Werbebrief fehlen einige Wörter. Lesen Sie den Text und ergänzen Sie die fehlenden Wörter (1–10).\nDie Lösungen müssen inhaltlich passen und grammatisch korrekt sein. Für jede Lücke gibt es eine Lösung mit einem Wort. Lassen Sie keine Lücke leer.',
      brief: true,
      beispiel: 'geehrte',
      text: 'Sehr {{0}} Damen und Herren,\nhaben Sie genug {{1}} Stress und Lärm? Dann gönnen Sie sich doch eine Woche Ruhe im Hotel „Alpenblick“ in Tirol, {{2}} Sie ganz nah an der Natur sind.\nUnser Haus liegt auf 1.200 Metern Höhe, direkt am Rand eines kleinen Bergdorfes. Von Ihrem Zimmer {{3}} haben Sie einen wunderbaren Blick auf die Gipfel der Zillertaler Alpen.\nBei uns können Sie wandern, Rad fahren {{4}} einfach auf der Terrasse in der Sonne sitzen. Für Familien bieten wir ein eigenes Kinderprogramm an, {{5}} sich auch die Eltern einmal erholen können.\nIm Herbst verwöhnen wir Sie mit Spezialitäten aus der Region. Unser Koch verwendet nur Produkte von Bauernhöfen, {{6}} in der Umgebung liegen.\nAls besonderes Angebot erhalten Sie bei einer Buchung {{7}} 30. April zehn Prozent Rabatt auf den Zimmerpreis. Wenn Sie mindestens sieben Nächte bleiben, {{8}} Sie außerdem eine kostenlose Massage.\nHaben Sie noch Fragen? Rufen Sie uns einfach an {{9}} schreiben Sie uns eine E-Mail. Wir freuen uns darauf, Sie bald bei uns begrüßen {{10}} dürfen!\nMit freundlichen Grüßen\nMaria Kofler\nHotel „Alpenblick“, Rezeption',
      items: [
        { nr: 1, l: ['von'], ar: 'genug von etwas haben = سئم من شيء.' },
        { nr: 2, l: ['wo'], ar: 'in Tirol, wo … = في تيرول، حيث …: wo بعد اسم مكان.' },
        { nr: 3, l: ['aus'], ar: 'von Ihrem Zimmer aus = من غرفتك (نقطة الرؤية).' },
        { nr: 4, l: ['oder', 'und'], ar: 'wandern, Rad fahren oder … sitzen: أداة ربط بين الأنشطة.' },
        { nr: 5, l: ['damit', 'sodass'], ar: 'damit sich auch die Eltern erholen können = لكي يرتاح الوالدان أيضًا (الغرض).' },
        { nr: 6, l: ['die'], ar: 'Bauernhöfen, die …: ضمير وصل للجمع في حالة الرفع.' },
        { nr: 7, l: ['bis'], ar: 'bis 30. April = حتى 30 أبريل.' },
        { nr: 8, l: ['bekommen', 'erhalten'], ar: 'Wenn …, bekommen Sie …: بعد الجملة الشرطية يأتي الفعل أولًا.' },
        { nr: 9, l: ['oder', 'und'], ar: 'Rufen Sie an oder schreiben Sie …' },
        { nr: 10, l: ['zu'], ar: 'Wir freuen uns darauf, Sie begrüßen zu dürfen: zu قبل المصدر الأخير.' }
      ]
    }
  }
);
