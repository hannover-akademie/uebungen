/* Hannover Sprachakademie – Prüfungstraining DTZ (Deutsch-Test für Zuwanderer, A2–B1), 10.12.2026
   Format nach dem offiziellen Prüfungshandbuch (Goethe-Institut / telc): Hören 4 Teile (20), Lesen 5 Teile (25), Schreiben A oder B, Sprechen 3 Teile.
   Eigene Aufgaben im Prüfungsformat (nachempfunden, nicht kopiert). Engine: assets/pruefung.js
   Teil-Dateien: dtz-b1.js (Einstellungen, Lesen), dtz-b1-hoeren.js, dtz-b1-schreiben-sprechen.js, Modelle 2–3. */
(function () {
  // Grenzwerte: Hören/Lesen B1 ab 33 von 45 (73 %), A2 ab 20 von 45 (44 %); Schreiben B1 ab 15 von 20 (75 %), A2 ab 7 (35 %); Sprechen B1 ab 75, A2 ab 35 von 100
  function stufe(p, k) {
    var b1 = k === 'lesen' || k === 'hoeren' ? 73 : 75, a2 = k === 'lesen' || k === 'hoeren' ? 44 : 35;
    return p >= b1 ? 'B1' : p >= a2 ? 'A2' : 'unter A2';
  }
  window.HA_PRUEFUNG = {
    id: 'dtz-b1',
    titel: 'DTZ · Deutsch-Test für Zuwanderer (A2–B1)',
    band: 'Prüfungstraining Deutsch-Test für Zuwanderer',
    zurueck: 'pruefungen.html#b1',
    hinweis_ar: 'كل المهام هنا من تأليف الأكاديمية على نمط اختبار DTZ (حسب دليل الامتحان الرسمي)، وليست أسئلة امتحان رسمية. النموذج الرسمي (Modellsatz) متاح على موقعي telc ومعهد جوته.',
    voll_ar: 'جرّب كل جزء كاملًا كما في الامتحان: بوقت محدد ودون شرح أثناء الحل. نتيجة DTZ ليست «ناجح أو راسب»، بل مستوى: B1 أو A2 أو أقل من A2. الاستماع والقراءة يُحسبان معًا (45 سؤالًا)، والكتابة وحدها، والمحادثة وحدها.',
    vorbereitung_ar: 'في امتحان DTZ لا يوجد وقت تحضير للمحادثة: تقرأ الورقة وتبدأ الكلام مباشرة. لذلك تدرّب هنا على أن تبدأ بسرعة.',
    ueberblick: {
      ar: 'اختبار الألمانية للمهاجرين (DTZ) هو الامتحان النهائي لدورة الاندماج في ألمانيا. هو امتحان واحد لمستويين: تحصل في النهاية على A2 أو B1. فيه جزء كتابي (الاستماع 25 دقيقة، ثم القراءة والكتابة معًا 75 دقيقة) وجزء شفهي مع شريك (نحو 16 دقيقة). الاستماع والقراءة يُحسبان معًا: 33 من 45 = B1، و 20 من 45 = A2. الكتابة من 20 نقطة: 15 = B1، و 7 = A2. المحادثة من 100 نقطة: 75 = B1، و 35 = A2. شهادة B1 تحتاج إلى B1 في المحادثة، و B1 في جزء آخر على الأقل (الاستماع والقراءة، أو الكتابة).',
      module: [
        { de: 'Hören', ar: 'الاستماع', zeit: 'ca. 25 Min.', teile: '4 Teile · 20 Aufgaben · 1× hören' },
        { de: 'Lesen', ar: 'القراءة', zeit: '45 Min.', teile: '5 Teile · 25 Aufgaben' },
        { de: 'Schreiben', ar: 'الكتابة', zeit: '30 Min.', teile: 'Aufgabe A oder B · 20 P.' },
        { de: 'Sprechen', ar: 'المحادثة', zeit: 'ca. 16 Min. (zu zweit)', teile: '3 Teile · 100 P.' }
      ],
      skala: [['B1', 'Hören/Lesen 33–45 · Schreiben 15–20 · Sprechen 75–100'], ['A2', 'Hören/Lesen 20–32 · Schreiben 7–14 · Sprechen 35–74'], ['unter A2', 'darunter']]
    },
    module: [
      { m: 'Hören', ar: 'الاستماع', ic: '🎧', teile: [['h1', 'Teil 1', 'Ansagen am Telefon · a/b/c'], ['h2', 'Teil 2', 'Radio · a/b/c'], ['h3', 'Teil 3', 'Gespräche · R/F + a/b/c'], ['h4', 'Teil 4', 'Meinungen zuordnen']] },
      { m: 'Lesen', ar: 'القراءة', ic: '📖', teile: [['l1', 'Teil 1', 'Wegweiser · a/b/c'], ['l2', 'Teil 2', 'Anzeigen zuordnen'], ['l3', 'Teil 3', 'Meldungen · R/F + a/b/c'], ['l4', 'Teil 4', 'Infotext · R/F'], ['l5', 'Teil 5', 'Brief · Lücken']] },
      { m: 'Schreiben', ar: 'الكتابة', ic: '✍️', teile: [['s1', 'Aufgabe A / B', 'Kurzer Brief · 4 Punkte']] },
      { m: 'Sprechen', ar: 'المحادثة', ic: '🗣️', teile: [['sp1', 'Teil 1', 'Sich vorstellen'], ['sp2', 'Teil 2', 'Foto + Erfahrungen'], ['sp3', 'Teil 3', 'Gemeinsam planen']] }
    ],
    voll: {
      hoeren: { m: 'Hören', ar: 'الاستماع', ic: '🎧', min: 25, ids: ['h1', 'h2', 'h3', 'h4'] },
      lesen: { m: 'Lesen', ar: 'القراءة', ic: '📖', min: 45, ids: ['l1', 'l2', 'l3', 'l4', 'l5'] },
      schreiben: { m: 'Schreiben', ar: 'الكتابة', ic: '✍️', min: 30, ids: ['s1'] },
      sprechen: { m: 'Sprechen', ar: 'المحادثة', ic: '🗣️', min: 16, vorb: 0, ids: ['sp1', 'sp2', 'sp3'] }
    },
    vollOrdnung: ['hoeren', 'lesen', 'schreiben', 'sprechen'],
    regeln: {
      hoeren: ['أربعة أجزاء و 20 سؤالًا، نحو 25 دقيقة.', 'تسمع كل نص مرة واحدة فقط، كما في امتحان DTZ. اقرأ السؤال قبل أن تضغط على زر التشغيل.', 'في الأجزاء 1 و 3 و 4 يوجد مثال محلول في البداية.', 'الاستماع والقراءة يُحسبان معًا: بعد النموذجين تعرف مجموعك من 45.'],
      lesen: ['خمسة أجزاء و 25 سؤالًا في 45 دقيقة.', 'في الامتحان الحقيقي تأتي الكتابة بعد القراءة مباشرة (75 دقيقة للجزأين)، فلا تقضِ وقتًا طويلًا في سؤال واحد.', 'لا يوجد شرح أثناء الامتحان. عندما ينتهي الوقت تُصحَّح إجاباتك تلقائيًّا.', 'B1 في الاستماع والقراءة معًا يبدأ من 33 من 45 إجابة صحيحة.'],
      schreiben: ['على الورقة مهمتان: A و B. اختر واحدة فقط واكتب عنها.', 'اكتب عن النقاط الأربع كلها، ولا تنسَ التحية في البداية والختام في النهاية.', 'عند التسليم يصحّح الذكاء الاصطناعي رسالتك بمعايير DTZ الأربعة (للمسجَّلين)، وتحصل على درجتك من 20 ومن 100.', 'بعد التصحيح تظهر الرسالة النموذجية.'],
      sprechen: ['لا يوجد وقت تحضير: اقرأ الورقة وابدأ مباشرة.', 'الجزء 1: قدّم نفسك ثم أجب عن الأسئلة. الجزء 2: صف الصورة ثم احكِ عن تجاربك. الجزء 3: خطّط مع شريكك (نحو 6 دقائق).', 'في النهاية تقيّم نفسك بمعايير DTZ (المهمة 50 نقطة + اللغة 50 نقطة)، فتحصل على درجة تقريبية من 100.']
    },
    praedikat: function (p, k) {
      var s = stufe(p, k);
      return s === 'B1' ? ['B1', 'المستوى B1 ✓'] : s === 'A2' ? ['A2', 'المستوى A2'] : ['unter A2', 'أقل من A2'];
    },
    bestanden: function (p, k) { return stufe(p, k) === 'B1'; },
    ergebnisText: function (p, k) {
      var s = stufe(p, k);
      if (s === 'B1') return 'ممتاز! هذه النتيجة تعني المستوى B1 في هذا الجزء. راجع الأسئلة الخاطئة، ثم جرّب نموذجًا آخر.';
      if (s === 'A2') return 'هذه النتيجة تعني المستوى A2 في هذا الجزء. تحتاج إلى قليل من التدريب للوصول إلى B1: اقرأ الشرح تحت الأخطاء، وتدرّب على الأجزاء الأضعف جزءًا جزءًا.';
      return 'هذه النتيجة أقل من A2. لا تيأس: تدرّب على كل جزء وحده مع الشرح، ثم أعد الامتحان.';
    },
    // Hören (20) und Lesen (25) zählen zusammen
    vollZusatz: function (k, n, p, stand) {
      if (k !== 'hoeren' && k !== 'lesen') return null;
      var anderer = k === 'hoeren' ? 'lesen' : 'hoeren', s = stand('voll-' + anderer + '-' + n);
      var hier = Math.round(p * (k === 'hoeren' ? 20 : 25) / 100);
      if (!s || s.best == null) return 'في DTZ يُحسب الاستماع والقراءة معًا. حلّ ' + (k === 'hoeren' ? 'القراءة' : 'الاستماع') + ' في النموذج ' + n + ' أيضًا لترى مجموعك من 45.';
      var dort = Math.round(s.best * (k === 'hoeren' ? 25 : 20) / 100), sum = hier + dort;
      return 'الاستماع والقراءة معًا في النموذج ' + n + ': ' + sum + ' من 45 ← ' + (sum >= 33 ? 'المستوى B1 ✓' : sum >= 20 ? 'المستوى A2 (تحتاج إلى ' + (33 - sum) + ' إجابات أخرى للوصول إلى B1)' : 'أقل من A2') + '.';
    },
    // Sprechen: Aufgaben 50 Punkte (1A 5, 1B 5, 2A 10, 2B 10, 3 20) + Sprache 50 Punkte
    sprachKriterien_titel: 'Sprache · für alle drei Teile',
    sprachKriterien: [
      ['Aussprache / Intonation', 'النطق والتنغيم', 'هل كلامك مفهوم بسهولة، حتى مع لهجة أجنبية؟', 10],
      ['Flüssigkeit', 'الطلاقة', 'هل تتكلم دون توقف طويل؟ التوقف القصير للتفكير لا بأس به.', 10],
      ['Korrektheit', 'الصحة اللغوية', 'هل القواعد صحيحة بالقدر الذي يجعل المعنى واضحًا؟', 15],
      ['Wortschatz', 'المفردات', 'هل عندك كلمات كافية لموضوعات الحياة اليومية؟', 15]
    ],
    teile: [],
    modelle: {}
  };
})();

(window.HA_PRUEFUNG.teile).push(
  // ================================================================== LESEN TEIL 1
  {
    id: 'l1', modul: 'Lesen', typ: 'wegweiser', nr: 1, ic: '📖', farbe: 'l', minuten: 8,
    name: 'Wegweiser: Wo finden Sie das?', name_ar: 'لوحة الإرشاد: أين تجد ما تبحث عنه؟',
    dauer: 'circa 8 Minuten', umfang: '1 Liste · 5 Aufgaben', punkte: '5 Punkte (1 je Aufgabe)',
    was: 'تقرأ لوحة إرشاد (مثلًا في مركز تسوّق أو في مبنى إدارة) أو فهرسًا في موقع إنترنت. لكل موقف تختار: في أي طابق أو أي صفحة تجد ما تحتاجه؟ في كل سؤال خياران من اللوحة، والخيار الثالث دائمًا «anderes Stockwerk» (طابق آخر) أو «andere Seite». هذا الخيار يكون صحيحًا إذا لم يكن الشيء في الخيارين الأولين.',
    bewertung: [['Aufgaben 1–5', 'الأسئلة 1–5', 'كل إجابة صحيحة = نقطة واحدة.', 5]],
    bewertung_hinweis: 'كل سؤال في الاستماع والقراءة يساوي نقطة واحدة. المجموع 45 نقطة.',
    schritte: [
      ['اقرأ الموقف وحدّد الكلمة المهمة', 'Sie möchten Ihre Hose kürzen lassen ← الكلمة المهمة: kürzen = تقصير ← خيّاط (Änderungsschneiderei).'],
      ['فكّر: تحت أي فئة يكون هذا الشيء؟', 'ساعة يد ← Uhren. حقيبة مدرسية ← Schulbedarf. شكوى ← Kundenservice.'],
      ['ابحث في الخيارين a و b فقط', 'اقرأ ما في هذين الطابقين بدقة.'],
      ['إذا لم تجده، اختر c', '«anderes Stockwerk» صحيح إذا لم يكن الشيء في a ولا b، حتى لو كان في طابق آخر من اللوحة.']
    ],
    zeitplan: [['1 Min.', 'اللوحة'], ['6 Min.', 'الأسئلة'], ['1 Min.', 'المراجعة']],
    fallen: [
      'كلمة متشابهة: «Handys» في الطابق الرابع، لكن الشكوى من هاتف مكسور تذهب إلى «Kundenservice».',
      'نسيان الخيار c: أحيانًا لا يوجد الشيء في المبنى أصلًا (مثلًا الزهور).',
      'قراءة اللوحة كلها كلمة كلمة: ابحث فقط عن الكلمة التي تحتاجها.'
    ],
    redemittel: [
      { t: 'Wörter auf Wegweisern · كلمات لوحات الإرشاد', r: [['das Untergeschoss (UG) / das Erdgeschoss (EG)', 'الطابق السفلي / الطابق الأرضي'], ['der 1. Stock / die 1. Etage', 'الطابق الأول'], ['die Änderungsschneiderei', 'خيّاط التعديلات'], ['der Kundenservice', 'خدمة العملاء'], ['die Haushaltswaren', 'الأدوات المنزلية'], ['der Schulbedarf', 'مستلزمات المدرسة']] }
    ],
    aufgabe: {
      anweisung: 'Lesen Sie die Aufgaben 1 bis 5 und den Wegweiser. In welches Stockwerk gehen Sie?\nMarkieren Sie die richtige Antwort a, b oder c.',
      kontext: 'Sie sind im Kaufhaus Lindner.',
      beispiel: { nr: 0, t: 'Sie möchten einen Kaffee trinken.', o: ['Erdgeschoss', '5. Stock', 'anderes Stockwerk'], l: 1 },
      items: [
        { nr: 1, t: 'Ihre neue Hose ist zu lang. Sie möchten sie kürzen lassen.', o: ['1. Stock', '2. Stock', 'anderes Stockwerk'], l: 1, ar: 'خيّاط التعديلات (Änderungsschneiderei) في الطابق الثاني.' },
        { nr: 2, t: 'Ihre Tochter kommt bald in die Schule. Sie braucht einen Schulranzen.', o: ['3. Stock', 'Untergeschoss', 'anderes Stockwerk'], l: 0, ar: 'Schulbedarf (مستلزمات المدرسة) في الطابق الثالث.' },
        { nr: 3, t: 'Sie möchten Ihrer Mutter eine Armbanduhr schenken.', o: ['Erdgeschoss', '4. Stock', 'anderes Stockwerk'], l: 0, ar: 'الساعات (Uhren) في الطابق الأرضي.' },
        { nr: 4, t: 'Sie möchten einen Blumenstrauß für eine Geburtstagsfeier kaufen.', o: ['Untergeschoss', '5. Stock', 'anderes Stockwerk'], l: 2, ar: 'لا توجد زهور في أي طابق من اللوحة، لذلك c.' },
        { nr: 5, t: 'Ihr neues Handy funktioniert nicht. Sie möchten sich beschweren.', o: ['4. Stock', '5. Stock', 'anderes Stockwerk'], l: 1, ar: 'الشكوى تذهب إلى خدمة العملاء (Kundenservice) في الطابق الخامس. الطابق الرابع يبيع الهواتف فقط.' }
      ],
      tafel: { titel: 'Kaufhaus Lindner · Wegweiser', zeilen: [
        ['5. Stock', 'Restaurant · Kundentoiletten · Kundenservice · Geschenkverpackung · Reisebüro'],
        ['4. Stock', 'Haushaltswaren · Bettwäsche · Handtücher · Lampen · Elektrogeräte · Computer · Handys'],
        ['3. Stock', 'Kindermode · Spielwaren · Babyausstattung · Kinderwagen · Schulbedarf'],
        ['2. Stock', 'Herrenmode · Anzüge · Hemden · Krawatten · Änderungsschneiderei'],
        ['1. Stock', 'Damenmode · Wäsche · Sportbekleidung · Bademode'],
        ['Erdgeschoss', 'Schuhe · Taschen · Schmuck · Uhren · Kosmetik · Information'],
        ['Untergeschoss', 'Lebensmittel · Getränke · Feinkost · Drogerie']
      ] }
    }
  },

  // ================================================================== LESEN TEIL 2
  {
    id: 'l2', modul: 'Lesen', typ: 'anzeigen', nr: 2, ic: '📖', farbe: 'l', minuten: 10,
    name: 'Anzeigen: Was passt zu welcher Situation?', name_ar: 'الإعلانات: أي إعلان يناسب أي موقف؟',
    dauer: 'circa 10 Minuten', umfang: '5 Situationen · 8 Anzeigen', punkte: '5 Punkte (1 je Aufgabe)',
    was: 'أمامك خمسة مواقف (6–10) وثمانية إعلانات قصيرة (a–h). تختار لكل موقف الإعلان المناسب. إعلان واحد مستخدم في المثال، وكل إعلان يُستخدم مرة واحدة فقط. في موقف واحد لا يناسب أي إعلان، فتختار x.',
    bewertung: [['Aufgaben 6–10', 'الأسئلة 6–10', 'كل إجابة صحيحة = نقطة واحدة.', 5]],
    bewertung_hinweis: 'في كل موقف معلومتان أو ثلاث (مَن؟ ماذا؟ متى؟). الإعلان الصحيح يحقق كل هذه المعلومات.',
    schritte: [
      ['اقرأ المواقف أولًا وضع خطًّا تحت الشروط', 'Ihr Sohn … Mathe ← مَن؟ ابنك. ماذا؟ مساعدة في الرياضيات.'],
      ['مرّ على الإعلانات بسرعة', 'اكتب بجانب كل إعلان كلمة واحدة: «مطعم»، «شقة»، «سباحة» …'],
      ['تحقق من كل الشروط', 'شقة بغرفتين لا تناسب أسرة تبحث عن ثلاث غرف. شرط واحد خاطئ = إعلان خاطئ.'],
      ['استعمل x مرة واحدة', 'في هذا الجزء موقف واحد فقط بلا إعلان مناسب.']
    ],
    zeitplan: [['2 Min.', 'المواقف'], ['7 Min.', 'الإعلانات والحل'], ['1 Min.', 'المراجعة']],
    fallen: [
      'إعلان يناسب الموضوع، لكن ليس التفاصيل: عدد الغرف، الوقت (مساءً)، الفئة (للنساء فقط، للأطفال).',
      'الكلمة نفسها في الموقف والإعلان ليست دليلًا: الإعلان الصحيح يستعمل غالبًا كلمات أخرى (Möbel transportieren ← Umzüge).',
      'استخدام إعلان المثال مرة أخرى.'
    ],
    redemittel: [
      { t: 'Wörter in Anzeigen · كلمات الإعلانات', r: [['in Teilzeit / in Vollzeit', 'بدوام جزئي / بدوام كامل'], ['für Berufstätige', 'للعاملين'], ['ohne Vorkenntnisse', 'دون معرفة سابقة'], ['warm / kalt (Miete)', 'الإيجار شامل التدفئة / بدونها'], ['ab sofort', 'ابتداءً من الآن'], ['Termin nach Vereinbarung', 'الموعد بالاتفاق']] }
    ],
    aufgabe: {
      anweisung: 'Lesen Sie die Situationen 6 bis 10 und die Anzeigen a bis h. Welche Anzeige passt zu welcher Situation?\nSie können jede Anzeige nur einmal verwenden. Die Anzeige aus dem Beispiel können Sie nicht mehr verwenden.\nFür eine Situation gibt es keine passende Anzeige. Markieren Sie in diesem Fall x.',
      buchstaben: 'abcdefgh', keine: 'x',
      beispiel: { nr: 0, t: 'Sie sind Koch und möchten am Abend arbeiten.', l: 'a' },
      items: [
        { nr: 6, t: 'Ihr Sohn ist in der 7. Klasse und hat Probleme in Mathematik.', l: 'd', ar: 'd: دروس تقوية في الرياضيات للصفوف 5 إلى 10.' },
        { nr: 7, t: 'Sie arbeiten tagsüber und möchten am Abend Ihr Deutsch verbessern.', l: 'c', ar: 'c: دورة ألمانية B1 في المساء للعاملين.' },
        { nr: 8, t: 'Sie suchen für Ihre Familie eine Wohnung mit drei Zimmern.', l: 'x', ar: 'لا يوجد إعلان مناسب: الشقة في f فيها غرفتان فقط. لذلك x.' },
        { nr: 9, t: 'Ihre Freundin hat nie schwimmen gelernt. Sie möchte es jetzt lernen.', l: 'h', ar: 'h: دورة سباحة للنساء المبتدئات.' },
        { nr: 10, t: 'Sie ziehen um und brauchen Hilfe beim Transport Ihrer Möbel.', l: 'e', ar: 'e: شركة نقل أثاث، ويمكن استئجار سيارة نقل مع سائق.' }
      ],
      anzeigen: [
        { b: 'a', titel: 'Restaurant „Zur Linde“', text: 'Wir suchen ab sofort einen Koch oder eine Köchin in Teilzeit. Arbeitszeit: Dienstag bis Samstag, 17 bis 23 Uhr. Bewerbung bitte per E-Mail an info@zur-linde.de.' },
        { b: 'b', titel: 'Kita Pusteblume', text: 'Unser Team braucht Verstärkung! Wir suchen eine Erzieherin oder einen Erzieher in Vollzeit für unsere Krippengruppe (Kinder von 1 bis 3 Jahren).' },
        { b: 'c', titel: 'Volkshochschule: Deutsch B1 am Abend', text: 'Der Kurs für Berufstätige: Grammatik, Wortschatz und viel Sprechen. Montag und Mittwoch, 18 bis 21 Uhr. Anmeldung im Internet oder im Büro.' },
        { b: 'd', titel: 'Nachhilfe Mathematik', text: 'Studentin (Lehramt) gibt Nachhilfe für Schülerinnen und Schüler der Klassen 5 bis 10. Ich komme gern zu Ihnen nach Hause. Erste Stunde kostenlos!' },
        { b: 'e', titel: 'Umzüge Krause', text: 'Wir helfen Ihnen beim Umzug: schnell, sicher und günstig. Sie können bei uns auch einen Transporter mit Fahrer mieten. Rufen Sie an: 0511 74 62 19.' },
        { b: 'f', titel: 'Schöne 2-Zimmer-Wohnung', text: '55 m², Balkon, 2. Stock, in der Nähe vom Hauptbahnhof. Miete: 650 Euro warm. Frei ab 1. März. Kontakt: Herr Böhm, 0176 22 18 40.' },
        { b: 'g', titel: 'Fahrradwerkstatt Speiche', text: 'Wir reparieren alle Fahrräder, meistens noch am selben Tag. Außerdem verkaufen wir gebrauchte Fahrräder mit Garantie.' },
        { b: 'h', titel: 'Schwimmen für Frauen', text: 'Schwimmkurs für Anfängerinnen jeden Samstag von 9 bis 10 Uhr im Hallenbad Mitte. Nur für Frauen, auch die Trainerin ist eine Frau. Keine Angst vor dem Wasser!' }
      ]
    }
  },

  // ================================================================== LESEN TEIL 3
  {
    id: 'l3', modul: 'Lesen', typ: 'presse', nr: 3, ic: '📖', farbe: 'l', minuten: 12,
    name: 'Meldungen und Mitteilungen', name_ar: 'أخبار ورسائل قصيرة',
    dauer: 'circa 12 Minuten', umfang: '3 Texte · 6 Aufgaben', punkte: '6 Punkte (1 je Aufgabe)',
    was: 'تقرأ ثلاثة نصوص قصيرة: خبر من جريدة أو رسالة من إدارة البيت أو المدرسة أو جهة رسمية. لكل نص سؤالان: الأول «صحيح أم خطأ؟» عن الفكرة العامة، والثاني اختيار من a أو b أو c عن تفصيل في النص.',
    bewertung: [['Aufgaben 11–16', 'الأسئلة 11–16', 'كل إجابة صحيحة = نقطة واحدة.', 6]],
    schritte: [
      ['اقرأ السؤالين قبل النص', 'تعرف هكذا عمّ تبحث: الموضوع العام والتفصيل.'],
      ['اقرأ النص مرة واحدة كاملًا', 'مَن كتب؟ لمن؟ ما الخبر أو الطلب الأساسي؟ ← سؤال Richtig/Falsch.'],
      ['ابحث عن التفصيل', 'تاريخ، وقت، مبلغ، ماذا يجب أن تفعل؟ قارن الخيارات الثلاثة بالنص بدقة.'],
      ['انتبه إلى الكلمات الصغيرة', 'nur, nicht, kein, bis, ab, vorher تغيّر المعنى كليًّا.']
    ],
    zeitplan: [['4 Min.', 'النص 1'], ['4 Min.', 'النص 2'], ['4 Min.', 'النص 3']],
    fallen: [
      'الإجابة بحسب ما يحدث عادة في الحياة، لا بحسب ما في النص.',
      'الخلط بين «صباحًا» و«بعد الظهر»، أو بين «حتى الاثنين» و«من الاثنين».',
      'جملة Richtig/Falsch صحيحة في جزء منها فقط: يجب أن تكون صحيحة كلها.'
    ],
    redemittel: [
      { t: 'Typisch in Mitteilungen · كلمات الرسائل الرسمية', r: [['Bitte beachten Sie, dass …', 'يُرجى الانتباه إلى أن …'], ['Wir bitten um Ihr Verständnis.', 'نرجو تفهّمكم.'], ['Melden Sie sich bitte bis … bei uns.', 'تواصلوا معنا من فضلكم حتى …'], ['Die Teilnahme ist kostenlos.', 'المشاركة مجانية.'], ['eine Anmeldung ist (nicht) nötig', 'التسجيل (غير) ضروري']] }
    ],
    aufgabe: {
      anweisung: 'Lesen Sie die Texte und die Aufgaben 11 bis 16.\nSind die Aussagen richtig oder falsch? Welche Antwort (a, b oder c) passt?',
      texte: [
        { quelle: 'Aushang im Treppenhaus', titel: 'Liebe Mieterinnen und Mieter,',
          text: 'am Dienstag, dem 12. Mai, werden im ganzen Haus neue Wasserleitungen eingebaut. Deshalb gibt es an diesem Tag von 8 bis 16 Uhr kein Wasser. Bitte füllen Sie sich vorher Wasser in Flaschen ab.\nDie Handwerker müssen auch in jede Wohnung kommen. Wenn Sie an diesem Tag nicht zu Hause sind, melden Sie sich bitte bis Freitag bei uns. Wir holen dann Ihren Schlüssel ab.\nVielen Dank für Ihr Verständnis!\nIhre Hausverwaltung Meyer & Co.',
          items: [
            { nr: 11, typ: 'rf', t: 'Am 12. Mai gibt es im Haus einige Stunden kein Wasser.', l: 'R', ar: '„von 8 bis 16 Uhr kein Wasser“ = بضع ساعات بلا ماء.' },
            { nr: 12, t: 'Was sollen Mieter tun, die am 12. Mai nicht zu Hause sind?', o: ['Den Handwerkern die Tür öffnen.', 'Sich bis Freitag bei der Hausverwaltung melden.', 'Wasser in Flaschen kaufen.'], l: 1, ar: '„melden Sie sich bitte bis Freitag bei uns“. الماء في الزجاجات للجميع، لا لمن هو غائب فقط.' }
          ] },
        { quelle: 'Stadtanzeiger', titel: 'Neues Sprachcafé in der Stadtbibliothek',
          text: 'Wer Deutsch lernt und mehr sprechen möchte, hat jetzt eine neue Möglichkeit: Ab Oktober bietet die Stadtbibliothek jeden Mittwoch von 17 bis 19 Uhr ein Sprachcafé an. Dort treffen sich Menschen aus vielen Ländern und unterhalten sich in kleinen Gruppen über Themen aus dem Alltag. Ehrenamtliche Helferinnen und Helfer sind dabei und helfen, wenn jemand ein Wort nicht kennt. Die Teilnahme ist kostenlos, und man muss sich nicht anmelden. Nur für Kaffee und Kuchen bezahlt man einen kleinen Betrag.',
          items: [
            { nr: 13, typ: 'rf', t: 'In der Stadtbibliothek kann man jetzt das Sprechen auf Deutsch üben.', l: 'R', ar: 'النص كله عن مقهى لغوي للتحدث بالألمانية.' },
            { nr: 14, t: 'Für das Sprachcafé …', o: ['muss man sich vorher anmelden.', 'bezahlt man keine Teilnahmegebühr.', 'braucht man schon sehr gute Deutschkenntnisse.'], l: 1, ar: '„Die Teilnahme ist kostenlos“. التسجيل غير ضروري: „man muss sich nicht anmelden“.' }
          ] },
        { quelle: 'Elternbrief der Grundschule am Park', titel: 'Liebe Eltern der Klasse 3b,',
          text: 'am Donnerstag, dem 4. Juni, machen wir einen Ausflug in den Tierpark. Wir fahren um 8:30 Uhr mit dem Bus an der Schule ab und sind gegen 14 Uhr wieder zurück. Bitte geben Sie Ihrem Kind ein Frühstück, etwas zu trinken und eine Regenjacke mit.\nDer Eintritt kostet 4 Euro. Bitte geben Sie Ihrem Kind das Geld bis Montag mit, ich sammle es im Unterricht ein. Kinder, die nicht mitfahren, haben an diesem Tag Unterricht in der Klasse 3a.\nViele Grüße\nSabine Krämer, Klassenlehrerin',
          items: [
            { nr: 15, typ: 'rf', t: 'Die Kinder fahren am Nachmittag in den Tierpark.', l: 'F', ar: 'يسافرون صباحًا (8:30) ويعودون نحو الساعة 14.' },
            { nr: 16, t: 'Bis Montag sollen die Kinder …', o: ['eine Regenjacke kaufen.', '4 Euro mitbringen.', 'in der Klasse 3a sein.'], l: 1, ar: '„Bitte geben Sie Ihrem Kind das Geld bis Montag mit“ = أربعة يوروهات.' }
          ] }
      ]
    }
  },

  // ================================================================== LESEN TEIL 4
  {
    id: 'l4', modul: 'Lesen', typ: 'presse', nr: 4, ic: '📖', farbe: 'l', minuten: 7,
    name: 'Informationstext: Richtig oder falsch?', name_ar: 'نص معلومات: صحيح أم خطأ؟',
    dauer: 'circa 7 Minuten', umfang: '1 längerer Text · 3 Aufgaben', punkte: '3 Punkte (1 je Aufgabe)',
    was: 'تقرأ نصًّا أطول من الحياة اليومية: شروط عقد، أو معلومات عن دواء، أو إرشادات استخدام. أمامك ثلاث جمل، وتقرّر لكل جملة: صحيحة أم خاطئة؟ لا تحتاج إلى فهم كل كلمة؛ ابحث فقط عن المكان الذي يتحدث عن الجملة.',
    bewertung: [['Aufgaben 17–19', 'الأسئلة 17–19', 'كل إجابة صحيحة = نقطة واحدة.', 3]],
    schritte: [
      ['اقرأ الجمل الثلاث أولًا', 'ضع خطًّا تحت الكلمة المهمة: telefonisch؟ krank؟ Kurse؟'],
      ['ابحث بالعناوين', 'النص مقسّم إلى فقرات بعناوين (Kündigung, Beitrag, Pause …). اذهب مباشرة إلى الفقرة المناسبة.'],
      ['اقرأ هذه الفقرة بدقة', 'المعنى مهم، لا الكلمة نفسها: «schriftlich» يعني «nicht am Telefon».'],
      ['قرّر', 'إذا قال النص شيئًا آخر أو العكس ← Falsch.']
    ],
    zeitplan: [['1 Min.', 'الجمل'], ['5 Min.', 'البحث والقراءة'], ['1 Min.', 'المراجعة']],
    fallen: [
      'قراءة النص الطويل كله ببطء: ستضيع وقتك. ابحث بالعناوين.',
      'الكلمات الرسمية: «schriftlich» (كتابيًّا)، «enthalten» (مشمول)، «Bescheinigung» (شهادة).',
      'القواعد بالنفي: «ist nicht möglich»، «zahlen Sie keinen Beitrag».'
    ],
    redemittel: [
      { t: 'Wörter in Verträgen · كلمات العقود', r: [['die Kündigung / kündigen', 'إلغاء العقد / يلغي'], ['schriftlich', 'كتابيًّا'], ['die Frist', 'المهلة'], ['im Beitrag enthalten', 'مشمول في الاشتراك'], ['die Bescheinigung / das Attest', 'شهادة / تقرير طبي'], ['abbuchen', 'يخصم من الحساب']] }
    ],
    aufgabe: {
      anweisung: 'Lesen Sie zuerst die Aufgaben 17 bis 19 und suchen Sie dann die Informationen im Text.\nSind die Aussagen richtig oder falsch?',
      texte: [
        { quelle: 'FitPlus · Mitgliedschaft', titel: 'Wichtige Informationen zu Ihrer Mitgliedschaft',
          text: '1. Vertragsdauer: Die Mitgliedschaft beginnt am Tag der Anmeldung und läuft zwölf Monate. Danach verlängert sie sich automatisch jeweils um einen Monat, wenn Sie nicht kündigen.\n2. Kündigung: Nach den ersten zwölf Monaten können Sie jederzeit mit einer Frist von einem Monat kündigen. Die Kündigung muss schriftlich sein, per Brief oder per E-Mail. Eine Kündigung am Telefon ist leider nicht möglich.\n3. Beitrag: Der Monatsbeitrag beträgt 29,90 Euro. Er wird am Anfang jedes Monats von Ihrem Konto abgebucht. Bei der Anmeldung zahlen Sie einmal 19 Euro für Ihre Mitgliedskarte.\n4. Pause: Bei Krankheit oder Schwangerschaft können Sie Ihre Mitgliedschaft bis zu drei Monate unterbrechen. Dafür brauchen wir eine Bescheinigung vom Arzt. In dieser Zeit zahlen Sie keinen Beitrag.\n5. Öffnungszeiten: Montag bis Freitag von 6 bis 23 Uhr, Samstag und Sonntag von 8 bis 20 Uhr. An Feiertagen ist das Studio geschlossen.\n6. Kurse: Alle Kurse sind im Beitrag enthalten. Für einige Kurse müssen Sie sich aber vorher an der Theke anmelden, weil es nur wenige Plätze gibt.',
          items: [
            { nr: 17, typ: 'rf', t: 'Man kann den Vertrag auch telefonisch kündigen.', l: 'F', ar: 'الفقرة 2: „Eine Kündigung am Telefon ist leider nicht möglich.“' },
            { nr: 18, typ: 'rf', t: 'Wenn man krank ist, kann man mit einer Bescheinigung vom Arzt eine Pause machen.', l: 'R', ar: 'الفقرة 4: عند المرض يمكن التوقف حتى ثلاثة أشهر مع شهادة من الطبيب.' },
            { nr: 19, typ: 'rf', t: 'Für die Kurse muss man extra bezahlen.', l: 'F', ar: 'الفقرة 6: „Alle Kurse sind im Beitrag enthalten.“ التسجيل فقط ضروري لبعض الدورات.' }
          ] }
      ]
    }
  },

  // ================================================================== LESEN TEIL 5
  {
    id: 'l5', modul: 'Lesen', typ: 'luecke', nr: 5, ic: '📖', farbe: 'l', minuten: 8,
    name: 'Brief: Welches Wort passt?', name_ar: 'رسالة: أي كلمة تناسب الفراغ؟',
    dauer: 'circa 8 Minuten', umfang: '1 Brief · 6 Lücken', punkte: '6 Punkte (1 je Lücke)',
    was: 'تقرأ رسالة رسمية قصيرة (إلى إدارة البيت، أو شركة، أو مكتب) فيها ستة فراغات. لكل فراغ تختار الكلمة الصحيحة من a أو b أو c. هنا يُختبر أسلوب الرسائل الرسمية (التحية، الطلب المهذب، الختام) والقواعد: أدوات الربط، حروف الجر، النهايات.',
    bewertung: [['Aufgaben 20–25', 'الأسئلة 20–25', 'كل إجابة صحيحة = نقطة واحدة.', 6]],
    schritte: [
      ['اقرأ الرسالة كلها أولًا', 'مَن يكتب؟ لمن؟ لماذا؟ هذا يساعدك على اختيار الأسلوب الرسمي.'],
      ['انظر إلى ما قبل الفراغ وما بعده', 'هل يأتي بعده فعل في آخر الجملة؟ ← أداة ربط فرعية. هل يأتي اسم؟ ← حرف جر أو أداة.'],
      ['جرّب الخيارات الثلاثة في الجملة', 'اقرأ الجملة بصوت منخفض مع كل خيار. أيّها يبدو صحيحًا وطبيعيًّا؟'],
      ['تذكّر العبارات الثابتة', 'Sehr geehrte Damen und Herren · so schnell wie möglich · Mit freundlichen Grüßen.']
    ],
    zeitplan: [['2 Min.', 'قراءة الرسالة'], ['5 Min.', 'الفراغات'], ['1 Min.', 'المراجعة']],
    fallen: [
      'العبارات الثابتة: «so schnell wie möglich» (ليس als)، «Mit freundlichen Grüßen» (نهاية -en).',
      'الطلب المهذب في الرسائل الرسمية: «Könnten Sie …?» أفضل من «Sollen Sie …?».',
      'aber / denn / oder: aber للتناقض، denn للسبب، oder للاختيار.'
    ],
    redemittel: [
      { t: 'Formelle Briefe · الرسائل الرسمية', r: [['Sehr geehrte Damen und Herren,', 'السادة المحترمون،'], ['Leider muss ich Ihnen mitteilen, dass …', 'يؤسفني أن أبلغكم أن …'], ['Ich bitte Sie, … zu …', 'أرجو منكم أن …'], ['Könnten Sie mir bitte …?', 'هل يمكنكم من فضلكم …؟'], ['Vielen Dank im Voraus.', 'شكرًا مقدمًا.'], ['Mit freundlichen Grüßen', 'مع أطيب التحيات']] }
    ],
    aufgabe: {
      anweisung: 'Lesen Sie den Brief. Welches Wort passt in die Lücke?\nMarkieren Sie a, b oder c. Es gibt nur eine richtige Lösung.',
      brief: true,
      beispiel: { o: ['Sehr geehrte', 'Liebe', 'Hallo'], l: 0 },
      text: 'Mahmoud Saber · Lindenstraße 14 · 30449 Hannover\nHausverwaltung Schneider · Marktstraße 3 · 30159 Hannover\nHannover, 12. März 2026\nReparatur der Heizung\n{{0}} Damen und Herren,\nich wohne seit zwei Jahren in der Lindenstraße 14, Wohnung 7. Leider {{20}} die Heizung in meinem Wohnzimmer seit einer Woche nicht mehr. Ich habe schon zweimal bei Ihnen angerufen, {{21}} niemand ist gekommen. Weil es draußen sehr kalt ist, sind meine Kinder jetzt erkältet.\nIch bitte Sie deshalb, die Heizung so schnell {{22}} möglich reparieren zu lassen. {{23}} Sie mir bitte vorher sagen, wann der Techniker kommt? Ich bin von Montag bis Freitag ab 15 Uhr zu Hause. Sie erreichen mich {{24}} der Nummer 0176 4489 2310.\nVielen Dank im Voraus.\nMit {{25}} Grüßen\nMahmoud Saber',
      items: [
        { nr: 20, o: ['bezahlt', 'funktioniert', 'benutzt'], l: 1, ar: '„Die Heizung funktioniert nicht mehr“ = التدفئة لا تعمل.' },
        { nr: 21, o: ['denn', 'oder', 'aber'], l: 2, ar: 'aber للتناقض: اتصل مرتين، لكن لم يأتِ أحد.' },
        { nr: 22, o: ['wie', 'als', 'wenn'], l: 0, ar: 'عبارة ثابتة: „so schnell wie möglich“ = بأسرع ما يمكن.' },
        { nr: 23, o: ['Müssten', 'Könnten', 'Sollen'], l: 1, ar: 'الطلب المهذب: „Könnten Sie mir bitte …?“' },
        { nr: 24, o: ['unter', 'über', 'auf'], l: 0, ar: '„Sie erreichen mich unter der Nummer …“ = تجدونني على الرقم …' },
        { nr: 25, o: ['freundlichen', 'freundliche', 'freundlicher'], l: 0, ar: 'الختام الرسمي: „Mit freundlichen Grüßen“ (بعد mit: Dativ جمع ← -en).' }
      ]
    }
  }
);
