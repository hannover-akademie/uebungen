/* Grammatiktrainer – Modul Partizip I als Adjektiv (B1, Einheit 80)
   Partizip I (das weinende Kind) · Partizip II als Adjektiv (das gekochte Ei) · Unterschied aktiv/passiv (B1/B2) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['partizip-1'] = {
  id: 'partizip-1', titel: 'Partizip 1 als Adjektiv', ar: 'اسم الفاعل كصفة', niveau: 'B1',
  intro: 'نكوّن من الفعل صفة. Partizip I يشبه اسم الفاعل: das weinende Kind (الطفل الباكي). Partizip II يشبه اسم المفعول: das gekochte Ei (البيضة المسلوقة). الصفتان تأخذان نهايات الصفات العاديّة.',
  tabVerben: ['🔤', 'صفات من أفعال'],
  tabPraep: ['🧩', 'Partizip I أم II؟'],
  verbenTitel: 'Häufige Partizipien als Adjektiv',
  verbenAr: 'صفات شائعة مأخوذة من أفعال',
  verbenText: 'في العمود الثالث الفعل الأصلي.',
  verbenSuche: 'Partizip suchen … · ابحث عن صفة',
  praepTitel: 'Partizip I oder II?',
  praepAr: 'الفاعل أم المفعول؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى الصفات المأخوذة من أفعال والمكتوبة بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Partizip I: Infinitiv + d', ar: 'اسم الفاعل: المصدر + d', svg: 'partizip-1',
      text: 'نأخذ المصدر ونضيف d، ثم نهاية الصفة. المعنى: شيء يحدث الآن، والاسم هو الذي يقوم بالفعل.',
      bsp: [['weinen ← **weinend** ← das wein**ende** Kind', 'الطفل الباكي'],
            ['kochen ← **kochend** ← koch**endes** Wasser', 'ماء يغلي'],
            ['steigen ← **steigend** ← die steig**enden** Preise', 'الأسعار المرتفعة']] },
    { titel: 'Partizip I = Relativsatz (aktiv)', ar: 'تساوي جملة موصولة في المبني للمعلوم', svg: '',
      text: 'كل صفة من Partizip I يمكن أن نقولها بجملة موصولة في Präsens.',
      bsp: [['das **schlafende** Baby = das Baby, das **schläft**', 'الرضيع النائم = الرضيع الذي ينام'],
            ['die **wartenden** Patienten = die Patienten, die **warten**', 'المرضى المنتظرون = المرضى الذين ينتظرون']] },
    { titel: 'Partizip II als Adjektiv', ar: 'اسم المفعول كصفة', svg: '',
      text: 'Partizip II كصفة معناه: شيء انتهى، أو شيء فُعل به الفعل (مبني للمجهول).',
      bsp: [['das **gekochte** Ei = das Ei, das gekocht wurde', 'البيضة المسلوقة'],
            ['die **geschlossene** Tür = die Tür, die geschlossen ist', 'الباب المغلق'],
            ['ein **reparierter** Computer', 'حاسوب تمّ إصلاحه']] },
    { titel: 'Aktiv oder passiv?', ar: 'فاعل أم مفعول به؟', svg: '',
      text: 'Partizip I: الاسم يفعل الشيء الآن. Partizip II: الاسم وقع عليه الفعل، أو الفعل انتهى.',
      bsp: [['die **lesende** Frau', 'المرأة التي تقرأ'],
            ['das **gelesene** Buch', 'الكتاب المقروء'],
            ['der **kochende** Mann / das **gekochte** Essen', 'الرجل الذي يطبخ / الطعام المطبوخ']] },
    { titel: 'Partizip als Adverb', ar: 'المشتقّ كحال', svg: '',
      text: 'يمكن استخدام Partizip I بدون نهاية ليصف كيف يحدث شيء.',
      bsp: [['Das Kind kam **weinend** nach Hause.', 'عاد الطفل إلى البيت باكيًا.'],
            ['Er hat **lächelnd** geantwortet.', 'أجاب مبتسمًا.']] }
  ],

  tabellen: [
    { titel: 'Partizip I und Partizip II', ar: 'اسم الفاعل واسم المفعول',
      kopf: ['Infinitiv', 'Partizip I (aktiv, jetzt)', 'Partizip II (passiv, fertig)'],
      zeilen: [['kochen', 'das koch**ende** Wasser', 'das gekoch**te** Ei'], ['schließen', 'die schließ**ende** Tür', 'die geschloss**ene** Tür'], ['lesen', 'der les**ende** Junge', 'das geles**ene** Buch'], ['waschen', 'die wasch**ende** Mutter', 'die gewasch**ene** Wäsche'], ['reparieren', 'der reparier**ende** Mechaniker', 'das reparier**te** Auto']] },
    { titel: 'Endungen wie beim Adjektiv', ar: 'النهايات مثل الصفات',
      kopf: ['Artikel', 'Partizip I', 'Partizip II'],
      zeilen: [['der', 'der spiel**ende** Junge', 'der verletz**te** Spieler'], ['ein', 'ein spiel**ender** Junge', 'ein verletz**ter** Spieler'], ['mit dem', 'mit dem spiel**enden** Jungen', 'mit dem verletz**ten** Spieler'], ['ohne Artikel (Plural)', 'spiel**ende** Kinder', 'verletz**te** Spieler']] }
  ],

  // [Partizip, Arabisch, Verb, Beispiel, Beispiel AR]
  verben: {
    a1: [],
    a2: [
      ['geöffnet', 'مفتوح', 'öffnen', 'Das Geschäft ist **geöffnet**.', 'المحل مفتوح.'],
      ['geschlossen', 'مغلق', 'schließen', 'Die Praxis ist heute **geschlossen**.', 'العيادة مغلقة اليوم.'],
      ['verheiratet', 'متزوّج', 'heiraten', 'Mein Bruder ist **verheiratet**.', 'أخي متزوّج.']
    ],
    b1: [
      ['folgend', 'التالي', 'folgen', 'Beantworten Sie die **folgenden** Fragen.', 'أجب عن الأسئلة التالية.'],
      ['passend', 'مناسب', 'passen', 'Wählen Sie die **passende** Antwort.', 'اختر الإجابة المناسبة.'],
      ['steigend', 'متزايد', 'steigen', 'Die **steigenden** Mieten sind ein Problem.', 'الإيجارات المتزايدة مشكلة.'],
      ['spannend', 'مشوّق', 'spannen', 'Das war ein **spannender** Film.', 'كان فيلمًا مشوّقًا.'],
      ['dringend', 'عاجل', 'dringen', 'Ich brauche **dringend** einen Termin.', 'أحتاج موعدًا بشكل عاجل.'],
      ['fehlend', 'ناقص', 'fehlen', 'Bitte schicken Sie die **fehlenden** Unterlagen.', 'من فضلك أرسل الأوراق الناقصة.'],
      ['ausgefüllt', 'معبّأ', 'ausfüllen', 'Bringen Sie das **ausgefüllte** Formular mit.', 'أحضر الاستمارة المعبّأة.'],
      ['gebraucht', 'مستعمل', 'gebrauchen', 'Ich kaufe ein **gebrauchtes** Fahrrad.', 'أشتري درّاجة مستعملة.'],
      ['angemeldet', 'مسجّل', 'anmelden', 'Alle **angemeldeten** Teilnehmer bekommen eine E-Mail.', 'كل المشاركين المسجّلين يحصلون على بريد إلكتروني.'],
      ['gekocht', 'مطبوخ / مسلوق', 'kochen', 'Zum Frühstück esse ich ein **gekochtes** Ei.', 'في الفطور آكل بيضة مسلوقة.']
    ]
  },

  // [Wort, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Partizip I', 'اسم الفاعل', 'das **schlafende** Kind', 'الطفل النائم', '▶️', 'aktiv, gleichzeitig'],
    ['Partizip II', 'اسم المفعول', 'das **verkaufte** Auto', 'السيّارة المبيعة', '✅', 'passiv oder fertig'],
    ['= Relativsatz aktiv', 'جملة موصولة', 'das Kind, das schläft', 'الطفل الذي ينام', '🔁', 'Präsens'],
    ['= Relativsatz passiv', 'جملة موصولة', 'das Auto, das verkauft wurde', 'السيّارة التي بيعت', '🔁', 'Passiv'],
    ['ohne Endung', 'بلا نهاية', 'Er kam **lachend** herein.', 'دخل ضاحكًا.', '🏃', 'als Adverb'],
    ['im Prüfungstext', 'في نص الامتحان', 'die **folgenden** Aufgaben', 'المهام التالية', '📝', 'sehr häufig']
  ],
  praepHinweis: 'سؤال سريع: هل الاسم يقوم بالفعل الآن؟ ← Partizip I. هل وقع الفعل عليه؟ ← Partizip II.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Partizip I oder II?', ar: 'اختر اسم الفاعل أو اسم المفعول', niveau: 'B1', items: [
      { s: 'Das ___ Baby darf man nicht wecken.', o: ['schlafende', 'geschlafene'], a: 0, w: 'Das Baby schläft ← Partizip I.' },
      { s: 'Ich esse gern ___ Eier.', o: ['gekochte', 'kochende'], a: 0, w: 'Die Eier wurden gekocht ← Partizip II.' },
      { s: 'Vorsicht, ___ Wasser!', o: ['kochendes', 'gekochtes'], a: 0, w: 'Das Wasser kocht jetzt ← Partizip I.' },
      { s: 'Bringen Sie bitte das ___ Formular mit.', o: ['ausgefüllte', 'ausfüllende'], a: 0, w: 'Das Formular wurde ausgefüllt ← Partizip II.' },
      { s: 'Die ___ Preise machen vielen Familien Sorgen.', o: ['steigenden', 'gestiegenen'], a: 0, w: 'Die Preise steigen ← Partizip I.' },
      { s: 'Ich habe ein ___ Auto gekauft.', o: ['gebrauchtes', 'brauchendes'], a: 0, w: 'Das Auto wurde schon benutzt ← Partizip II.' },
      { s: 'Die ___ Kinder sind sehr laut.', o: ['spielenden', 'gespielten'], a: 0, w: 'Die Kinder spielen ← Partizip I.' },
      { s: 'Die Polizei hat das ___ Fahrrad gefunden.', o: ['gestohlene', 'stehlende'], a: 0, w: 'Das Fahrrad wurde gestohlen ← Partizip II.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Bilde das Partizip I', ar: 'كوّن اسم الفاعل مع النهاية', niveau: 'B1', items: [
      { s: 'Das ___ Kind sucht seine Mutter. (weinen)', a: ['weinende'], w: 'weinen + d + e.' },
      { s: 'Beantworten Sie die ___ Fragen. (folgen)', a: ['folgenden'], w: 'folgen + d + en.' },
      { s: 'Wir haben einen ___ Film gesehen. (spannen)', a: ['spannenden'], w: 'einen + Akk. ← -en.' },
      { s: 'Die ___ Patienten sitzen im Wartezimmer. (warten)', a: ['wartenden'], w: 'warten + d + en.' },
      { s: 'Sie hat ___ geantwortet. (lächeln)', a: ['lächelnd'], w: 'als Adverb ohne Endung.' },
      { s: 'Wählen Sie die ___ Antwort. (passen)', a: ['passende'], w: 'die + Akk. ← -e.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'Aktiv oder passiv?', ar: 'صنّف: فاعل أم مفعول به؟', niveau: 'B1',
      gruppen: ['Partizip I (aktiv)', 'Partizip II (passiv / fertig)'], items: [
      { s: 'der *lachende* Mann', a: 0, w: 'Der Mann lacht.' },
      { s: 'die *singenden* Kinder', a: 0, w: 'Die Kinder singen.' },
      { s: 'das *fahrende* Auto', a: 0, w: 'Das Auto fährt.' },
      { s: 'der *wartende* Kunde', a: 0, w: 'Der Kunde wartet.' },
      { s: 'die *gewaschene* Wäsche', a: 1, w: 'Die Wäsche wurde gewaschen.' },
      { s: 'das *reparierte* Handy', a: 1, w: 'Das Handy wurde repariert.' },
      { s: 'die *geöffnete* Tür', a: 1, w: 'Die Tür wurde geöffnet.' },
      { s: 'der *verletzte* Spieler', a: 1, w: 'Der Spieler wurde verletzt.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'Was bedeutet das?', ar: 'اختر الجملة الموصولة المناسبة', niveau: 'B1', items: [
      { s: 'die wartenden Gäste', o: ['die Gäste, die warten', 'die Gäste, die gewartet wurden', 'die Gäste, auf die man wartet'], a: 0, w: 'Partizip I = aktiv, Präsens.' },
      { s: 'das reparierte Auto', o: ['das Auto, das repariert wurde', 'das Auto, das repariert', 'das Auto, das man reparieren muss'], a: 0, w: 'Partizip II = passiv.' },
      { s: 'die steigenden Mieten', o: ['die Mieten, die steigen', 'die Mieten, die gestiegen sind', 'die Mieten, die man steigert'], a: 0, w: 'Partizip I = jetzt.' },
      { s: 'die geschlossene Tür', o: ['die Tür, die geschlossen ist', 'die Tür, die schließt', 'die Tür, die man nicht schließen kann'], a: 0, w: 'Partizip II = fertig.' },
      { s: 'das schlafende Baby', o: ['das Baby, das schläft', 'das Baby, das geschlafen hat', 'das Baby, das müde ist'], a: 0, w: 'Partizip I = gleichzeitig.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Das weinend Kind sucht seine Mutter im Park.', f: 1, k: 'weinende', w: 'vor dem Nomen ← mit Endung.' },
      { s: 'Ich esse zum Frühstück ein kochendes Ei mit Brot.', f: 5, k: 'gekochtes', w: 'Das Ei wurde gekocht ← Partizip II.' },
      { s: 'Bitte bringen Sie das ausgefüllt Formular mit.', f: 4, k: 'ausgefüllte', w: 'das + Akk. ← -e.' },
      { s: 'Die steigende Preise machen mir Sorgen.', f: 1, k: 'steigenden', w: 'die + Plural ← -en.' },
      { s: 'Beantworten Sie die folgende Fragen schriftlich.', f: 3, k: 'folgenden', w: 'die + Plural ← -en.' },
      { s: 'Wir haben ein gebrauchte Auto gekauft.', f: 3, k: 'gebrauchtes', w: 'ein + neutral ← -es.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Im Wartezimmer', ar: 'في غرفة الانتظار', niveau: 'B1', stimme: 'w',
      saetze: [
        'Im Wartezimmer sitzen viele **wartende** Patienten.',
        'Ein **weinendes** Kind sitzt auf dem Schoß seiner Mutter.',
        'Ein älterer Mann liest eine **gestern gekaufte** Zeitung.',
        'Die Arzthelferin sagt: Bitte geben Sie mir das **ausgefüllte** Formular.',
        'Neue Patienten müssen außerdem die **fehlenden** Unterlagen mitbringen.',
        'Nach einer Stunde kommt der Arzt **lächelnd** herein und ruft den nächsten Namen.'
      ],
      fragen: [
        { s: 'Wer sitzt im Wartezimmer?', o: ['viele wartende Patienten', 'nur ein Kind', 'niemand'], a: 0, w: 'viele wartende Patienten.' },
        { s: 'Was macht das Kind?', o: ['Es weint.', 'Es schläft.', 'Es spielt.'], a: 0, w: 'ein weinendes Kind.' },
        { s: 'Was möchte die Arzthelferin haben?', o: ['das ausgefüllte Formular', 'die Zeitung', 'Geld'], a: 0, w: 'das ausgefüllte Formular.' },
        { s: 'Wie kommt der Arzt herein?', o: ['lächelnd', 'weinend', 'laufend'], a: 0, w: 'lächelnd.' }
      ] },
    { id: 'h2', titel: 'Eine Anzeige im Internet', ar: 'إعلان على الإنترنت', niveau: 'B1', stimme: 'm',
      saetze: [
        'Verkaufe ein **gebrauchtes**, aber gut **erhaltenes** Kinderfahrrad.',
        'Das Fahrrad wurde letzten Monat repariert, die **reparierten** Bremsen funktionieren perfekt.',
        'Dazu gibt es einen **passenden** Helm.',
        'Wegen der **steigenden** Preise für neue Fahrräder ist das ein gutes Angebot.',
        'Bei **bestehendem** Interesse schreiben Sie mir bitte eine Nachricht.',
        'Abholung nur am **kommenden** Samstag möglich.'
      ],
      fragen: [
        { s: 'Was verkauft der Mann?', o: ['ein gebrauchtes Kinderfahrrad', 'ein neues Auto', 'einen Helm allein'], a: 0, w: 'ein gebrauchtes Kinderfahrrad.' },
        { s: 'Was wurde repariert?', o: ['die Bremsen', 'der Helm', 'das Licht'], a: 0, w: 'die reparierten Bremsen.' },
        { s: 'Was gibt es dazu?', o: ['einen passenden Helm', 'eine Klingel', 'nichts'], a: 0, w: 'einen passenden Helm.' },
        { s: 'Wann kann man das Fahrrad abholen?', o: ['am kommenden Samstag', 'jeden Tag', 'am Sonntag'], a: 0, w: 'am kommenden Samstag.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Das ___ Baby ist ganz ruhig.', o: ['schlafende', 'geschlafene', 'schlafend'], a: 0, w: 'Partizip I + Endung.' },
    { typ: 'mc', s: 'Ich kaufe ein ___ Handy.', o: ['gebrauchtes', 'brauchendes', 'gebraucht'], a: 0, w: 'Partizip II + -es.' },
    { typ: 'mc', s: 'Beantworten Sie die ___ Fragen.', o: ['folgenden', 'gefolgten', 'folgende'], a: 0, w: 'die + Plural ← -en.' },
    { typ: 'mc', s: 'Vorsicht, ___ Wasser!', o: ['kochendes', 'gekochtes', 'kochend'], a: 0, w: 'Das Wasser kocht jetzt.' },
    { typ: 'mc', s: 'Die Tür ist zu. Das ist eine ___ Tür.', o: ['geschlossene', 'schließende', 'geschlossen'], a: 0, w: 'fertig ← Partizip II.' },
    { typ: 'mc', s: 'Er kam ___ nach Hause.', o: ['lachend', 'lachende', 'gelachte'], a: 0, w: 'Adverb ohne Endung.' },
    { typ: 'mc', s: 'die lachenden Kinder = die Kinder, ___', o: ['die lachen', 'die gelacht wurden', 'über die man lacht'], a: 0, w: 'aktiv, Präsens.' },
    { typ: 'mc', s: 'das verkaufte Haus = das Haus, ___', o: ['das verkauft wurde', 'das verkauft', 'das man kauft'], a: 0, w: 'passiv.' },
    { typ: 'mc', s: 'Die ___ Mieten sind ein großes Problem.', o: ['steigenden', 'gestiegen', 'steigend'], a: 0, w: 'die + Plural ← -en.' },
    { typ: 'mc', s: 'Bringen Sie das ___ Formular mit.', o: ['ausgefüllte', 'ausfüllende', 'ausgefüllt'], a: 0, w: 'Partizip II + -e.' },
    { typ: 'mc', s: 'Welche Form ist Partizip I?', o: ['singend', 'gesungen', 'sang'], a: 0, w: 'Infinitiv + d.' },
    { typ: 'mc', s: 'Die Polizei sucht den ___ Wagen.', o: ['gestohlenen', 'stehlenden', 'gestohlene'], a: 0, w: 'den + Akk. ← -en.' },
    { typ: 'luecke', s: 'Das ___ Kind ruft nach der Mama. (weinen)', a: ['weinende'], w: 'weinend + e.' },
    { typ: 'luecke', s: 'Ich esse gern ein ___ Ei. (kochen, fertig)', a: ['gekochtes'], w: 'Partizip II + -es.' },
    { typ: 'luecke', s: 'Wählen Sie die ___ Antwort. (passen)', a: ['passende'], w: 'passend + e.' },
    { typ: 'luecke', s: 'Die ___ Gäste werden langsam ungeduldig. (warten)', a: ['wartenden'], w: 'wartend + en.' },
    { typ: 'luecke', s: 'Das war ein ___ Fußballspiel. (spannen)', a: ['spannendes'], w: 'ein + neutral ← -es.' },
    { typ: 'luecke', s: 'Bitte schicken Sie die ___ Dokumente. (fehlen)', a: ['fehlenden'], w: 'die + Plural ← -en.' },
    { typ: 'luecke', s: 'Er hat ___ geantwortet. (lächeln)', a: ['lächelnd'], w: 'Adverb ohne Endung.' },
    { typ: 'luecke', s: 'Ich habe die ___ Wäsche aufgehängt. (waschen, fertig)', a: ['gewaschene'], w: 'Partizip II + -e.' }
  ]
};
