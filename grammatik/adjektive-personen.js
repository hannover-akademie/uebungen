/* Grammatiktrainer – Modul Nominalisierte Adjektive und Partizipien für Personen (B1, Einheit 65)
   der Deutsche / ein Deutscher, die Bekannte, die Erwachsenen; Deklination wie Adjektive; Partizipien (Angestellte, Reisende) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['adjektive-personen'] = {
  id: 'adjektive-personen', titel: 'Adjektive als Nomen: Personen', ar: 'الصفات كأسماء للأشخاص', niveau: 'B1',
  intro: 'من بعض الصفات والتصريفات الثالثة (Partizip) نصنع أسماء لأشخاص، مثل deutsch ← der Deutsche و bekannt ← die Bekannte. نكتبها بحرف كبير، لكنّها تتصرّف مثل الصفة تمامًا: der Deutsche ولكن ein Deutscher.',
  tabVerben: ['🔤', 'قائمة الأسماء'],
  tabPraep: ['🧩', 'النهايات'],
  verbenTitel: 'Wichtige Personenbezeichnungen',
  verbenAr: 'أسماء أشخاص من صفات',
  verbenText: 'في العمود الثالث الشكل مع ein و eine. انتبه: الأداة تغيّر النهاية.',
  verbenSuche: 'Wort suchen … · ابحث عن كلمة',
  praepTitel: 'Die Endungen auf einen Blick',
  praepAr: 'النهايات بسرعة',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى الأسماء المكتوبة بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Aus Adjektiv wird Nomen', ar: 'من صفة إلى اسم', svg: 'adj-nomen',
      text: 'بدلًا من أن نقول der deutsche Mann نقول der Deutsche. الصفة تصبح اسمًا ونكتبها بحرف كبير.',
      bsp: [['der deutsche Mann → **der Deutsche**', 'الرجل الألماني ← الألماني'],
            ['die kranke Frau → **die Kranke**', 'المرأة المريضة ← المريضة'],
            ['die erwachsenen Menschen → **die Erwachsenen**', 'الناس البالغون ← البالغون']] },
    { titel: 'Mit bestimmtem Artikel', ar: 'مع أداة التعريف', svg: '',
      text: 'بعد der و die و das تكون النهاية e في Nominativ المفرد، و en في الحالات الأخرى وفي الجمع، مثل الصفة تمامًا.',
      bsp: [['**Der** Verwandt**e** kommt aus Kairo.', 'القريب يأتي من القاهرة.'],
            ['Ich besuche **den** Verwandt**en**.', 'أزور القريب.'],
            ['**Die** Verwandt**en** kommen morgen.', 'الأقارب يأتون غدًا.']] },
    { titel: 'Mit unbestimmtem Artikel', ar: 'مع أداة التنكير', svg: '',
      text: 'بعد ein تأخذ الكلمة نهاية تدلّ على الجنس: ein Deutscher (مذكّر) و eine Deutsche (مؤنّث).',
      bsp: [['Mein Mann ist **ein** Deutsch**er**.', 'زوجي ألماني.'],
            ['Meine Chefin ist **eine** Deutsch**e**.', 'مديرتي ألمانيّة.'],
            ['Ich habe **einen** Bekannt**en** in Berlin.', 'لي معارف في برلين. (رجل)']] },
    { titel: 'Plural ohne Artikel', ar: 'الجمع بدون أداة', svg: '',
      text: 'في الجمع بدون أداة تكون النهاية e. ومع die أو meine تكون en.',
      bsp: [['Hier wohnen viele **Deutsche**.', 'هنا يسكن كثير من الألمان.'],
            ['**Jugendliche** unter 16 dürfen nicht rauchen.', 'الشباب تحت 16 لا يُسمح لهم بالتدخين.'],
            ['**Die** Jugendlich**en** treffen sich im Park.', 'الشباب يلتقون في الحديقة.']] },
    { titel: 'Partizipien als Nomen', ar: 'التصريف الثالث والأوّل كأسماء', svg: '',
      text: 'من Partizip II نصنع أسماء مثل der Angestellte (الموظّف) و der Verletzte (المصاب). ومن Partizip I (مصدر + d) نصنع أسماء مثل der Reisende (المسافر) و der Auszubildende (المتدرّب المهني).',
      bsp: [['angestellt → **der Angestellte**, ein Angestellt**er**', 'الموظّف'],
            ['reisen → reisend → **die Reisenden**', 'المسافرون'],
            ['auszubilden → **der Auszubildende** (Azubi)', 'المتدرّب المهني']] },
    { titel: 'Achtung: der Beamte', ar: 'انتبه: der Beamte', svg: '',
      text: 'der Beamte يتصرّف مثل الصفة (ein Beamter)، لكن المؤنّث هو die Beamtin وليس die Beamte. وكلمة der Deutsche مذكّر، والمؤنّث die Deutsche.',
      bsp: [['Er ist **Beamter**.', 'هو موظّف حكومي.'],
            ['Sie ist **Beamtin**.', 'هي موظّفة حكوميّة.']] }
  ],

  tabellen: [
    { titel: 'der / die Deutsche', ar: 'الألماني والألمانيّة',
      kopf: ['Kasus', 'maskulin', 'feminin', 'Plural'],
      zeilen: [['Nominativ', 'der Deutsch**e** · ein Deutsch**er**', 'die Deutsch**e** · eine Deutsch**e**', 'die Deutsch**en** · Deutsch**e**'], ['Akkusativ', 'den Deutsch**en** · einen Deutsch**en**', 'die Deutsch**e** · eine Deutsch**e**', 'die Deutsch**en** · Deutsch**e**'], ['Dativ', 'dem Deutsch**en** · einem Deutsch**en**', 'der Deutsch**en** · einer Deutsch**en**', 'den Deutsch**en** · Deutsch**en**'], ['Genitiv', 'des Deutsch**en** · eines Deutsch**en**', 'der Deutsch**en** · einer Deutsch**en**', 'der Deutsch**en** · Deutsch**er**']] },
    { titel: 'Häufige Wörter', ar: 'كلمات شائعة',
      kopf: ['Adjektiv / Partizip', 'Nomen', 'mit ein'],
      zeilen: [['bekannt', 'der / die Bekannt**e**', 'ein Bekannt**er** / eine Bekannt**e**'], ['verwandt', 'der / die Verwandt**e**', 'ein Verwandt**er** / eine Verwandt**e**'], ['erwachsen', 'der / die Erwachsen**e**', 'ein Erwachsen**er** / eine Erwachsen**e**'], ['angestellt', 'der / die Angestellt**e**', 'ein Angestellt**er** / eine Angestellt**e**'], ['arbeitslos', 'der / die Arbeitslos**e**', 'ein Arbeitslos**er** / eine Arbeitslos**e**']] }
  ],

  // [Nomen, Arabisch, mit ein, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['der / die Deutsche', 'الألماني / الألمانيّة', 'ein Deutscher / eine Deutsche', 'Mein Nachbar ist **ein Deutscher**.', 'جاري ألماني.'],
      ['der / die Kleine', 'الصغير / الصغيرة', 'ein Kleiner / eine Kleine', '**Die Kleine** schläft schon.', 'الصغيرة نائمة بالفعل.'],
      ['der / die Erwachsene', 'البالغ', 'ein Erwachsener / eine Erwachsene', 'Der Eintritt für **Erwachsene** kostet 10 Euro.', 'الدخول للكبار بـ 10 يورو.']
    ],
    a2: [
      ['der / die Bekannte', 'أحد المعارف', 'ein Bekannter / eine Bekannte', 'Ich treffe **eine Bekannte**.', 'ألتقي إحدى معارفي.'],
      ['der / die Verwandte', 'القريب', 'ein Verwandter / eine Verwandte', 'Wir besuchen **unsere Verwandten**.', 'نزور أقاربنا.'],
      ['der / die Jugendliche', 'الشاب / المراهق', 'ein Jugendlicher / eine Jugendliche', 'Der Kurs ist für **Jugendliche**.', 'الدورة للشباب.'],
      ['der / die Kranke', 'المريض', 'ein Kranker / eine Kranke', 'Die Ärztin hilft **den Kranken**.', 'الطبيبة تساعد المرضى.'],
      ['der / die Angestellte', 'الموظّف', 'ein Angestellter / eine Angestellte', 'Sie ist **Angestellte** bei der Post.', 'هي موظّفة في البريد.'],
      ['der / die Alte', 'المسنّ', 'ein Alter / eine Alte', 'Wir helfen **den Alten** im Heim.', 'نساعد المسنّين في الدار.'],
      ['der / die Fremde', 'الغريب', 'ein Fremder / eine Fremde', 'Öffne **keinem Fremden** die Tür!', 'لا تفتح الباب لغريب!']
    ],
    b1: [
      ['der / die Arbeitslose', 'العاطل عن العمل', 'ein Arbeitsloser / eine Arbeitslose', 'Das Jobcenter hilft **Arbeitslosen**.', 'مركز العمل يساعد العاطلين.'],
      ['der / die Auszubildende', 'المتدرّب المهني', 'ein Auszubildender / eine Auszubildende', 'Die Firma sucht **Auszubildende**.', 'الشركة تبحث عن متدرّبين.'],
      ['der / die Reisende', 'المسافر', 'ein Reisender / eine Reisende', 'Alle **Reisenden** müssen aussteigen.', 'على كل المسافرين النزول.'],
      ['der / die Verletzte', 'المصاب', 'ein Verletzter / eine Verletzte', 'Es gab zwei **Verletzte**.', 'كان هناك مصابان.'],
      ['der / die Tote', 'الميّت', 'ein Toter / eine Tote', 'Zum Glück gab es keine **Toten**.', 'لحسن الحظّ لم يكن هناك قتلى.'],
      ['der / die Selbstständige', 'صاحب العمل الحرّ', 'ein Selbstständiger / eine Selbstständige', 'Als **Selbstständiger** zahlt man selbst die Versicherung.', 'صاحب العمل الحرّ يدفع التأمين بنفسه.'],
      ['der / die Vorsitzende', 'الرئيس (لجمعيّة)', 'ein Vorsitzender / eine Vorsitzende', 'Sie ist **die Vorsitzende** des Vereins.', 'هي رئيسة الجمعيّة.'],
      ['der / die Verlobte', 'الخطيب / الخطيبة', 'ein Verlobter / eine Verlobte', 'Das ist **mein Verlobter**.', 'هذا خطيبي.'],
      ['der / die Obdachlose', 'المشرّد', 'ein Obdachloser / eine Obdachlose', 'Im Winter brauchen **Obdachlose** Hilfe.', 'في الشتاء يحتاج المشرّدون إلى مساعدة.'],
      ['der / die Ehrenamtliche', 'المتطوّع', 'ein Ehrenamtlicher / eine Ehrenamtliche', '**Ehrenamtliche** helfen bei den Hausaufgaben.', 'متطوّعون يساعدون في الواجبات.'],
      ['der / die Studierende', 'الدارس (الطالب)', 'ein Studierender / eine Studierende', 'Die Mensa ist für **Studierende** billiger.', 'المطعم الجامعي أرخص للطلاب.'],
      ['der / die Geflüchtete', 'اللاجئ', 'ein Geflüchteter / eine Geflüchtete', 'Der Verein unterstützt **Geflüchtete**.', 'الجمعيّة تدعم اللاجئين.'],
      ['der / die Vorgesetzte', 'المسؤول المباشر', 'ein Vorgesetzter / eine Vorgesetzte', 'Ich spreche mit **meiner Vorgesetzten**.', 'أتكلّم مع مسؤولتي.'],
      ['der Beamte / die Beamtin', 'الموظّف الحكومي', 'ein Beamter / eine Beamtin', 'Mein Onkel ist **Beamter**.', 'عمّي موظّف حكومي.'],
      ['der / die Abgeordnete', 'النائب', 'ein Abgeordneter / eine Abgeordnete', '**Die Abgeordneten** stimmen ab. (B2)', 'النوّاب يصوّتون.']
    ]
  },

  // [Form, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['der … -e', 'Nominativ مذكّر مع der', '**Der** Angestellt**e** ist freundlich.', 'الموظّف لطيف.', '👨', 'wie Adjektiv'],
    ['ein … -er', 'Nominativ مذكّر مع ein', 'Er ist **ein** Angestellt**er**.', 'هو موظّف.', '👨', 'wie Adjektiv'],
    ['die / eine … -e', 'Nominativ مؤنّث', 'Sie ist **eine** Angestellt**e**.', 'هي موظّفة.', '👩', 'wie Adjektiv'],
    ['den / dem / des … -en', 'الحالات الأخرى (مذكّر)', 'Ich frage **den** Angestellt**en**.', 'أسأل الموظّف.', '🔁', 'fast immer -en'],
    ['die … -en (Plural)', 'الجمع مع أداة', '**Die** Angestellt**en** streiken.', 'الموظّفون يُضربون.', '👥', 'Plural'],
    ['… -e (Plural ohne Artikel)', 'الجمع بدون أداة', 'Viele Angestellt**e** arbeiten von zu Hause.', 'كثير من الموظّفين يعملون من البيت.', '👥', 'viele, einige, zwei …']
  ],
  praepHinweis: 'تذكّر: هذه الأسماء تتصرّف مثل الصفة تمامًا. فكّر في الكلمة المحذوفة، مثل der deutsche (Mann).',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Wähle die richtige Endung', ar: 'اختر النهاية الصحيحة', niveau: 'B1', items: [
      { s: 'Mein Mann ist ein Deutsch___.', o: ['er', 'e', 'en'], a: 0, w: 'ein + maskulin ← -er.' },
      { s: 'Der Deutsch___ hilft mir oft.', o: ['e', 'er', 'en'], a: 0, w: 'der ← -e.' },
      { s: 'Ich habe eine Bekannt___ in München.', o: ['e', 'er', 'en'], a: 0, w: 'eine ← -e.' },
      { s: 'Wir besuchen unsere Verwandt___.', o: ['en', 'e', 'er'], a: 0, w: 'Plural mit Artikel ← -en.' },
      { s: 'Hier gibt es viele Jugendlich___.', o: ['e', 'en', 'er'], a: 0, w: 'Plural ohne Artikel ← -e.' },
      { s: 'Ich spreche mit dem Angestellt___.', o: ['en', 'e', 'er'], a: 0, w: 'Dativ ← -en.' },
      { s: 'Er ist Beamt___.', o: ['er', 'e', 'in'], a: 0, w: 'Er ist Beamter.' },
      { s: 'Sie ist Beamt___.', o: ['in', 'e', 'er'], a: 0, w: 'feminin ← Beamtin.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Bilde das Nomen', ar: 'كوّن الاسم', niveau: 'B1', items: [
      { s: 'Eine Person, die krank ist: der ___', a: ['Kranke'], w: 'der Kranke.' },
      { s: 'Eine Person, die arbeitslos ist: ein ___', a: ['Arbeitsloser'], w: 'ein Arbeitsloser.' },
      { s: 'Eine Frau aus Deutschland: eine ___', a: ['Deutsche'], w: 'eine Deutsche.' },
      { s: 'Menschen, die reisen: die ___', a: ['Reisenden'], w: 'die Reisenden.' },
      { s: 'Ein Mann, der verletzt ist: ein ___', a: ['Verletzter'], w: 'ein Verletzter.' },
      { s: 'Personen, die erwachsen sind: die ___', a: ['Erwachsenen'], w: 'die Erwachsenen.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze die Endung', ar: 'أكمل النهاية', niveau: 'B1', items: [
      { s: 'Ein Bekannt___ von mir arbeitet bei Bosch. (maskulin)', a: ['er'], w: 'ein ← -er.' },
      { s: 'Ich habe gestern einen Verwandt___ getroffen.', a: ['en'], w: 'Akk. ← -en.' },
      { s: 'Der Arzt spricht mit der Krank___.', a: ['en'], w: 'Dat. ← -en.' },
      { s: 'Die Angestellt___ (Plural) bekommen mehr Geld.', a: ['en'], w: 'die + Plural ← -en.' },
      { s: 'Zwei Jugendlich___ warten vor der Tür.', a: ['e'], w: 'Plural ohne Artikel ← -e.' },
      { s: 'Der Erwachsen___ bezahlt den vollen Preis.', a: ['e'], w: 'der ← -e.' }
    ] },
    { id: 'u4', typ: 'sortieren', titel: 'Mit oder ohne Artikel?', ar: 'مع أداة أم بدونها؟', niveau: 'B1',
      gruppen: ['Endung -e', 'Endung -er', 'Endung -en'], items: [
      { s: 'der *Deutsch_*', a: 0, w: 'der Deutsche.' },
      { s: 'ein *Deutsch_*', a: 1, w: 'ein Deutscher.' },
      { s: 'die *Deutsch_* (Plural)', a: 2, w: 'die Deutschen.' },
      { s: 'viele *Deutsch_*', a: 0, w: 'viele Deutsche.' },
      { s: 'mit einem *Deutsch_*', a: 2, w: 'einem Deutschen.' },
      { s: 'eine *Deutsch_*', a: 0, w: 'eine Deutsche.' },
      { s: 'kein *Deutsch_*', a: 1, w: 'kein Deutscher.' },
      { s: 'den *Deutsch_*', a: 2, w: 'den Deutschen.' }
    ] },
    { id: 'u5', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'B1', items: [
      { w: ['Mein', 'Kollege', 'ist', 'ein', 'Deutscher'], p: '.', alt: [], ar: 'زميلي ألماني.', g: 'ein Deutscher.' },
      { w: ['Wir', 'besuchen', 'am', 'Wochenende', 'unsere', 'Verwandten'], p: '.', alt: [['Am', 'Wochenende', 'besuchen', 'wir', 'unsere', 'Verwandten']], ar: 'نزور أقاربنا في نهاية الأسبوع.', g: 'unsere Verwandten.' },
      { w: ['Der', 'Eintritt', 'für', 'Erwachsene', 'kostet', 'fünf', 'Euro'], p: '.', alt: [], ar: 'الدخول للكبار بخمسة يورو.', g: 'Plural ohne Artikel.' },
      { w: ['Die', 'Firma', 'sucht', 'zwei', 'Auszubildende'], p: '.', alt: [], ar: 'الشركة تبحث عن متدرّبَين.', g: 'Plural ohne Artikel.' },
      { w: ['Ich', 'habe', 'einen', 'Bekannten', 'gefragt'], p: '.', alt: [], ar: 'سألت أحد معارفي.', g: 'Akk. ← -en.' },
      { w: ['Alle', 'Reisenden', 'müssen', 'aussteigen'], p: '.', alt: [], ar: 'على كل المسافرين النزول.', g: 'alle + -en.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Mein Freund ist ein Deutsche und wohnt in Hamburg.', f: 4, k: 'Deutscher', w: 'ein + maskulin ← -er.' },
      { s: 'Ich habe einen deutschen in der Bahn getroffen.', f: 3, k: 'Deutschen', w: 'Nomen ← großschreiben.' },
      { s: 'Die Verwandte aus Kairo kommen morgen.', f: 1, k: 'Verwandten', w: 'Plural mit Artikel ← -en.' },
      { s: 'Der Arzt hilft dem Kranke sofort.', f: 4, k: 'Kranken', w: 'Dat. ← -en.' },
      { s: 'Sie arbeitet als Beamte beim Finanzamt.', f: 3, k: 'Beamtin', w: 'feminin ← Beamtin.' },
      { s: 'Viele Jugendlichen gehen gern ins Kino.', f: 1, k: 'Jugendliche', w: 'ohne Artikel ← -e.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Unser Verein', ar: 'جمعيّتنا', niveau: 'B1', stimme: 'w',
      saetze: [
        'Ich arbeite als **Ehrenamtliche** in einem Verein in Hannover.',
        'Unsere **Vorsitzende** ist eine **Deutsche**, die viele Jahre in Ägypten gelebt hat.',
        'Wir helfen **Geflüchteten** und **Arbeitslosen** bei Briefen vom Amt.',
        'Jeden Dienstag kommen auch **Jugendliche** zur Hausaufgabenhilfe.',
        'Ein **Bekannter** von mir gibt dort Mathe-Unterricht.',
        'Für **Erwachsene** haben wir einen Deutschkurs am Abend.',
        'Viele **Angestellte** aus einer Firma in der Nähe spenden Geld.',
        'Die Arbeit macht mir Spaß, weil ich viele nette Menschen kennenlerne.'
      ],
      fragen: [
        { s: 'Wie arbeitet die Frau im Verein?', o: ['ehrenamtlich', 'als Angestellte', 'als Chefin'], a: 0, w: 'als Ehrenamtliche.' },
        { s: 'Wo hat die Vorsitzende viele Jahre gelebt?', o: ['in Ägypten', 'in der Türkei', 'in Syrien'], a: 0, w: 'in Ägypten.' },
        { s: 'Wer kommt dienstags?', o: ['Jugendliche', 'Erwachsene', 'Reisende'], a: 0, w: 'Jugendliche.' },
        { s: 'Was gibt ein Bekannter von ihr?', o: ['Mathe-Unterricht', 'Geld', 'Deutschkurse'], a: 0, w: 'Mathe-Unterricht.' }
      ] },
    { id: 'h2', titel: 'Durchsage am Bahnhof', ar: 'إعلان في المحطّة', niveau: 'B1', stimme: 'm',
      saetze: [
        'Achtung, eine Information für alle **Reisenden** nach Hamburg.',
        'Wegen eines Unfalls fällt der Zug um 14:10 Uhr aus.',
        'Bei dem Unfall gab es zum Glück nur zwei leicht **Verletzte**.',
        'Für die **Reisenden** gibt es Ersatzbusse vor dem Bahnhof.',
        '**Erwachsene** mit Kindern und **Kranke** können zuerst einsteigen.',
        'Bitte wenden Sie sich bei Fragen an **die Angestellten** am Info-Schalter.',
        'Ein **Angestellter** der Bahn hilft Ihnen gern.',
        'Wir bitten um Entschuldigung.'
      ],
      fragen: [
        { s: 'Warum fällt der Zug aus?', o: ['wegen eines Unfalls', 'wegen eines Streiks', 'wegen des Wetters'], a: 0, w: 'Wegen eines Unfalls.' },
        { s: 'Wie viele Verletzte gab es?', o: ['zwei', 'keine', 'zehn'], a: 0, w: 'zwei leicht Verletzte.' },
        { s: 'Wer darf zuerst einsteigen?', o: ['Erwachsene mit Kindern und Kranke', 'Jugendliche', 'alle Angestellten'], a: 0, w: 'Erwachsene mit Kindern und Kranke.' },
        { s: 'Wo bekommt man Hilfe?', o: ['am Info-Schalter', 'im Zug', 'in der Polizeistation'], a: 0, w: 'am Info-Schalter.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Mein Nachbar ist ein Deutsch___.', o: ['er', 'e', 'en'], a: 0, w: 'ein ← -er.' },
    { typ: 'mc', s: 'Die Deutsch___ (Plural) feiern Weihnachten.', o: ['en', 'e', 'er'], a: 0, w: 'die + Plural ← -en.' },
    { typ: 'mc', s: 'Viele Deutsch___ fahren im Sommer ans Meer.', o: ['e', 'en', 'er'], a: 0, w: 'ohne Artikel ← -e.' },
    { typ: 'mc', s: 'Ich habe einen Bekannt___ getroffen.', o: ['en', 'er', 'e'], a: 0, w: 'Akk. ← -en.' },
    { typ: 'mc', s: 'Sie ist eine Verwandt___ von mir.', o: ['e', 'er', 'en'], a: 0, w: 'eine ← -e.' },
    { typ: 'mc', s: 'Der Kurs ist nur für ___.', o: ['Erwachsene', 'Erwachsener', 'Erwachsenen'], a: 0, w: 'Plural ohne Artikel ← -e.' },
    { typ: 'mc', s: 'Meine Schwester ist ___ bei der Stadt.', o: ['Beamtin', 'Beamte', 'Beamter'], a: 0, w: 'feminin ← Beamtin.' },
    { typ: 'mc', s: 'Der Arzt kümmert sich um die ___.', o: ['Verletzten', 'Verletzte', 'Verletzter'], a: 0, w: 'die + Plural ← -en.' },
    { typ: 'mc', s: 'Das Jobcenter hilft dem ___.', o: ['Arbeitslosen', 'Arbeitslose', 'Arbeitsloser'], a: 0, w: 'Dat. ← -en.' },
    { typ: 'mc', s: 'Welches Wort ist richtig geschrieben?', o: ['die Angestellten', 'die angestellten', 'die Angestellen'], a: 0, w: 'groß + -en.' },
    { typ: 'mc', s: 'Mein Vater ist ___.', o: ['Angestellter', 'Angestellte', 'Angestellten'], a: 0, w: 'ohne Artikel, maskulin ← -er.' },
    { typ: 'mc', s: 'Alle ___ müssen aussteigen.', o: ['Reisenden', 'Reisende', 'Reisender'], a: 0, w: 'alle + -en.' },
    { typ: 'luecke', s: 'Der Deutsch___ hat mir den Weg gezeigt.', a: ['e'], w: 'der ← -e.' },
    { typ: 'luecke', s: 'Ein Jugendlich___ hat das Handy gefunden. (maskulin)', a: ['er'], w: 'ein ← -er.' },
    { typ: 'luecke', s: 'Ich wohne bei einer Verwandt___.', a: ['en'], w: 'Dat. ← -en.' },
    { typ: 'luecke', s: 'Die Firma hat drei Angestellt___.', a: ['e'], w: 'ohne Artikel ← -e.' },
    { typ: 'luecke', s: 'Wir helfen den Krank___.', a: ['en'], w: 'Dat. Plural ← -en.' },
    { typ: 'luecke', s: 'Das ist mein Verlobt___.', a: ['er'], w: 'mein + maskulin ← -er.' },
    { typ: 'luecke', s: 'Die Erwachsen___ trinken Kaffee.', a: ['en'], w: 'die + Plural ← -en.' },
    { typ: 'luecke', s: 'Eine Bekannt___ hat mich angerufen.', a: ['e'], w: 'eine ← -e.' }
  ]
};
