/* Grammatiktrainer – Modul Ja/Nein-Fragen (A1–B1, Einheit 10)
   Verb auf Position 1, Satzklammer, ja / nein / doch, negative Fragen, Kurzantworten, Rückfragen, indirekte ob-Frage (Ausblick) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['ja-nein-fragen'] = {
  id: 'ja-nein-fragen', titel: 'Ja/Nein-Fragen', ar: 'أسئلة نعم / لا', niveau: 'A1–B1',
  intro: 'سؤال نعم / لا (Ja/Nein-Frage) ليس له أداة استفهام. يبدأ بالفعل المصرّف مباشرة، والإجابة تبدأ بإحدى ثلاث كلمات، كما في الرسم. ستتعلّم هنا ترتيب الكلمات، ومتى نجيب بكلمة doch، وكيف نردّ بإجابات قصيرة وطبيعية، وكيف نسأل بطريقة مهذّبة.',
  tabVerben: ['💬', 'إجابات قصيرة'],
  tabPraep: ['✅', 'ja / nein / doch'],
  verbenTitel: 'Kurze Antworten und Reaktionen',
  verbenAr: 'ردود قصيرة وطبيعية حسب المستوى',
  verbenText: 'في العمود الثالث معنى الرد: موافقة أو رفض أو شك.',
  verbenSuche: 'Antwort suchen … · ابحث عن رد',
  praepTitel: 'ja, nein oder doch?',
  praepAr: 'كيف نجيب؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. الأفعال في أول السؤال وكلمات الإجابة بخط عريض. ثم أجب عن الأسئلة. يمكنك إخفاء النص لتتدرّب على الفهم بالسمع فقط.',

  erklaerung: [
    { titel: 'Das Verb steht vorne', ar: 'الفعل في البداية', svg: 'ja-nein',
      text: 'في سؤال نعم / لا يقف الفعل المصرّف في المكان الأول، ثم الفاعل، ثم بقية الجملة. وعند الكلام يرتفع الصوت في آخر السؤال. والإجابات الثلاث في الرسم.',
      bsp: [['**Kommst** du heute? – **Ja**, ich komme.', 'هل تأتي اليوم؟ – نعم، سآتي.'],
            ['**Sprechen** Sie Englisch? – **Nein**, leider nicht.', 'هل تتحدّث الإنجليزية؟ – لا، للأسف.'],
            ['**Ist** das Ihr Platz? – **Ja**, das ist mein Platz.', 'هل هذا مكانك؟ – نعم، هذا مكاني.']] },
    { titel: 'Die Satzklammer bleibt', ar: 'القوس يبقى', svg: '',
      text: 'مع الأفعال الناقصة والأفعال المنفصلة والـ Perfekt يأتي الفعل المصرّف أولًا، والجزء الثاني في آخر السؤال.',
      bsp: [['**Kannst** du mir **helfen**?', 'هل تستطيع أن تساعدني؟'],
            ['**Rufst** du mich heute Abend **an**?', 'هل تتصل بي الليلة؟'],
            ['**Hast** du schon **gegessen**?', 'هل أكلت بالفعل؟']] },
    { titel: 'Antwort mit Nein', ar: 'الإجابة بـ nein', svg: '',
      text: 'بعد nein نستخدم nicht أو kein في الجملة. ونستخدم kein مع الاسم النكرة، و nicht مع بقية الكلمات. والتفاصيل في الدرس 15.',
      bsp: [['Hast du ein Auto? – **Nein**, ich habe **kein** Auto.', 'هل عندك سيارة؟ – لا، ليس عندي سيارة.'],
            ['Bist du müde? – **Nein**, ich bin **nicht** müde.', 'هل أنت متعب؟ – لا، لست متعبًا.'],
            ['Wohnen Sie in Berlin? – **Nein**, in Hannover.', 'هل تسكن في برلين؟ – لا، في هانوفر.']] },
    { titel: 'Negative Frage – Antwort mit doch', ar: 'سؤال منفي والإجابة بـ doch', svg: '',
      text: 'إذا كان السؤال منفيًا، أي فيه nicht أو kein، وكانت الإجابة إيجابية، فنقول doch بدلًا من ja. وإذا كانت الإجابة سلبية نقول nein كالعادة.',
      bsp: [['Kommst du **nicht**? – **Doch**, ich komme!', 'ألا تأتي؟ – بلى، سآتي!'],
            ['Hast du **keinen** Hunger? – **Doch**, großen Hunger!', 'أليس عندك جوع؟ – بلى، جوع شديد!'],
            ['Hast du **keine** Zeit? – **Nein**, leider nicht.', 'أليس عندك وقت؟ – لا، للأسف.']] },
    { titel: 'Kurze Antworten', ar: 'إجابات قصيرة', svg: '',
      text: 'في الكلام اليومي لا نكرّر الجملة كلها غالبًا. نستخدم إجابات قصيرة مثل: Ja, gern. أو Nein, danke. أو Natürlich. والقائمة الكاملة في قسم «إجابات قصيرة».',
      bsp: [['Möchten Sie Tee? – **Ja, gern.**', 'هل تودّ شايًا؟ – نعم، بكل سرور.'],
            ['Noch etwas Kaffee? – **Nein, danke.**', 'قهوة أخرى؟ – لا، شكرًا.'],
            ['Kann ich hier sitzen? – **Natürlich!**', 'هل أستطيع الجلوس هنا؟ – طبعًا!']] },
    { titel: 'Fragen mit Fragezeichen am Ende', ar: 'سؤال بترتيب الجملة الخبرية', svg: '',
      text: 'في الكلام نستطيع أن نسأل بترتيب الجملة الخبرية مع رفع الصوت، عندما نتعجّب أو نتأكّد. وكذلك بإضافة oder في آخر الجملة، أو nicht wahr.',
      bsp: [['Du kommst aus Ägypten? – Ja, aus Kairo.', 'أنت من مصر؟ – نعم، من القاهرة.'],
            ['Wir sehen uns morgen, **oder**?', 'سنلتقي غدًا، أليس كذلك؟'],
            ['Das Wetter ist schön, **nicht wahr**?', 'الطقس جميل، أليس كذلك؟']] },
    { titel: 'Höflich fragen', ar: 'السؤال بتهذيب (A2)', svg: '',
      text: 'لتكون مهذّبًا أكثر نستخدم صيغة Konjunktiv II، مثل: Könnten Sie …? أو Hätten Sie …? أو Würden Sie …?. وكلها أسئلة نعم / لا.',
      bsp: [['**Könnten** Sie mir bitte helfen?', 'هل يمكنك أن تساعدني من فضلك؟'],
            ['**Hätten** Sie kurz Zeit?', 'هل عندك وقت قليل؟'],
            ['**Würden** Sie das Fenster schließen?', 'هل تتفضّل بإغلاق النافذة؟']] },
    { titel: 'Indirekte Ja/Nein-Frage mit ob', ar: 'السؤال غير المباشر مع ob (A2–B1)', svg: '',
      text: 'إذا وضعنا سؤال نعم / لا داخل جملة أخرى، نستخدم ob، والفعل يذهب إلى الآخر. وهذا أكثر تهذيبًا. والتفاصيل في الدرس 67.',
      bsp: [['Kommst du? → Ich weiß nicht, **ob** du **kommst**.', 'لا أعرف إن كنت ستأتي.'],
            ['Können Sie mir sagen, **ob** der Zug pünktlich **ist**?', 'هل يمكنك أن تقول لي إن كان القطار في موعده؟'],
            ['Er fragt, **ob** wir Zeit **haben**.', 'هو يسأل إن كان عندنا وقت.']] }
  ],

  tabellen: [
    { titel: 'Aussage → Ja/Nein-Frage', ar: 'من الجملة الخبرية إلى السؤال',
      kopf: ['Aussagesatz', 'Ja/Nein-Frage', 'Niveau'],
      zeilen: [['Du wohnst hier.', 'Wohnst du hier?', 'A1'], ['Sie ist Lehrerin.', 'Ist sie Lehrerin?', 'A1'], ['Ihr habt Zeit.', 'Habt ihr Zeit?', 'A1'], ['Sie sprechen Arabisch.', 'Sprechen Sie Arabisch?', 'A1'],
               ['Du kannst schwimmen.', 'Kannst du schwimmen?', 'A1'], ['Der Film fängt an.', 'Fängt der Film an?', 'A1'], ['Er hat angerufen.', 'Hat er angerufen?', 'A1'], ['Es gibt hier ein Café.', 'Gibt es hier ein Café?', 'A1']] },
    { titel: 'ja, nein, doch', ar: 'جدول الإجابات',
      kopf: ['Frage', 'Antwort positiv', 'Antwort negativ'],
      zeilen: [['Hast du Zeit?', '**Ja**, ich habe Zeit.', '**Nein**, ich habe keine Zeit.'], ['Hast du keine Zeit?', '**Doch**, ich habe Zeit.', '**Nein**, ich habe keine Zeit.'],
               ['Bist du müde?', '**Ja**, ich bin müde.', '**Nein**, ich bin nicht müde.'], ['Bist du nicht müde?', '**Doch**, ich bin müde.', '**Nein**, ich bin nicht müde.']],
      hinweis: 'في العربية نقول «بلى» في نفس الحالة، لذلك doch = بلى.' },
    { titel: 'Kurzantworten', ar: 'من الأقوى إلى الأضعف',
      kopf: ['positiv', 'unsicher', 'negativ'],
      zeilen: [['Ja, natürlich! / Klar!', 'Vielleicht.', 'Nein, auf keinen Fall!'], ['Ja, gern.', 'Ich weiß nicht.', 'Nein, danke.'], ['Ja, sicher.', 'Mal sehen.', 'Nein, leider nicht.'], ['Genau! / Richtig!', 'Ich glaube schon.', 'Ich glaube nicht.'], ['Ja, das stimmt.', 'Kann sein.', 'Nein, das stimmt nicht.']] },
    { titel: 'Fragezeichen am Ende', ar: 'أدوات التأكيد في آخر الجملة',
      kopf: ['Form', 'Beispiel', 'Stil'],
      zeilen: [['…, oder?', 'Du kommst mit, oder?', 'gesprochen'], ['…, nicht?', 'Schön hier, nicht?', 'gesprochen'], ['…, nicht wahr?', 'Sie sind Frau Saad, nicht wahr?', 'neutral'], ['…, ja?', 'Wir treffen uns um acht, ja?', 'gesprochen'], ['…, gell? / …, ne?', 'Das ist teuer, gell?', 'regional']] }
  ],

  // [Antwort, Arabisch, Funktion, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['Ja, gern.', 'نعم، بكل سرور.', 'Zustimmung, Angebot annehmen', 'Möchtest du Kaffee? – **Ja, gern.**', 'هل تريد قهوة؟ – نعم، بكل سرور.'],
      ['Nein, danke.', 'لا، شكرًا.', 'Angebot ablehnen', 'Noch Suppe? – **Nein, danke.**', 'شوربة أخرى؟ – لا، شكرًا.'],
      ['Ja, natürlich.', 'نعم، طبعًا.', 'starke Zustimmung', 'Darf ich das Fenster öffnen? – **Ja, natürlich.**', 'هل تسمح لي أن أفتح النافذة؟ – نعم، طبعًا.'],
      ['Nein, leider nicht.', 'لا، للأسف.', 'Absage', 'Hast du morgen Zeit? – **Nein, leider nicht.**', 'هل عندك وقت غدًا؟ – لا، للأسف.'],
      ['Doch!', 'بلى!', 'Widerspruch zu negativer Frage', 'Bist du nicht müde? – **Doch!**', 'ألست متعبًا؟ – بلى!'],
      ['Ich weiß nicht.', 'لا أعرف.', 'Unsicherheit', 'Kommt der Bus bald? – **Ich weiß nicht.**', 'هل يأتي الباص قريبًا؟ – لا أعرف.'],
      ['Vielleicht.', 'ربما.', 'Unsicherheit', 'Gehst du am Samstag ins Kino? – **Vielleicht.**', 'هل تذهب يوم السبت إلى السينما؟ – ربما.'],
      ['Klar!', 'طبعًا!', 'Zustimmung (informell)', 'Hilfst du mir? – **Klar!**', 'هل تساعدني؟ – طبعًا!'],
      ['Genau.', 'بالضبط.', 'Bestätigung', 'Sie sind Herr Nasser? – **Genau.**', 'أنت السيد ناصر؟ – بالضبط.'],
      ['Richtig.', 'صحيح.', 'Bestätigung', 'Ist das Zimmer 12? – **Richtig.**', 'هل هذه الغرفة 12؟ – صحيح.']
    ],
    a2: [
      ['Ich glaube schon.', 'أظن ذلك.', 'vorsichtige Zustimmung', 'Ist die Apotheke noch offen? – **Ich glaube schon.**', 'هل الصيدلية ما زالت مفتوحة؟ – أظن ذلك.'],
      ['Ich glaube nicht.', 'لا أظن.', 'vorsichtige Ablehnung', 'Regnet es heute? – **Ich glaube nicht.**', 'هل ستمطر اليوم؟ – لا أظن.'],
      ['Mal sehen.', 'سنرى.', 'Entscheidung offen', 'Kommst du zur Party? – **Mal sehen.**', 'هل تأتي إلى الحفلة؟ – سنرى.'],
      ['Kann sein.', 'ممكن.', 'Möglichkeit', 'Ist Herr Weber krank? – **Kann sein.**', 'هل السيد فيبر مريض؟ – ممكن.'],
      ['Gute Idee!', 'فكرة جيدة!', 'Vorschlag annehmen', 'Gehen wir spazieren? – **Gute Idee!**', 'هل نتمشّى؟ – فكرة جيدة!'],
      ['Leider nicht.', 'للأسف لا.', 'höfliche Absage', 'Haben Sie das in Größe 40? – **Leider nicht.**', 'هل عندك هذا بمقاس 40؟ – للأسف لا.'],
      ['Ja, das stimmt.', 'نعم، هذا صحيح.', 'Bestätigung', 'Sie wohnen in der Südstadt? – **Ja, das stimmt.**', 'أنت تسكن في الجنوب؟ – نعم، هذا صحيح.'],
      ['Nein, das stimmt nicht.', 'لا، هذا غير صحيح.', 'Korrektur', 'Du hast gestern angerufen, oder? – **Nein, das stimmt nicht.**', 'اتصلت أمس، أليس كذلك؟ – لا، هذا غير صحيح.']
    ],
    b1: [
      ['Auf jeden Fall!', 'بالتأكيد!', 'starke Zustimmung', 'Kommst du zur Hochzeit? – **Auf jeden Fall!**', 'هل تأتي إلى الفرح؟ – بالتأكيد!'],
      ['Auf keinen Fall!', 'مستحيل!', 'starke Ablehnung', 'Leihst du ihm dein Auto? – **Auf keinen Fall!**', 'هل تُعيره سيارتك؟ – مستحيل!'],
      ['Das kommt darauf an.', 'هذا يعتمد على …', 'Bedingung', 'Fährst du mit dem Rad? – **Das kommt darauf an**, wie das Wetter ist.', 'هل تذهب بالدراجة؟ – هذا يعتمد على الطقس.'],
      ['Eigentlich schon, aber …', 'في الأصل نعم، لكن …', 'eingeschränkte Zustimmung', 'Hast du Lust? – **Eigentlich schon, aber** ich bin müde.', 'هل عندك رغبة؟ – في الأصل نعم، لكني متعب.'],
      ['Nicht unbedingt.', 'ليس بالضرورة.', 'eingeschränkte Ablehnung', 'Muss man reservieren? – **Nicht unbedingt.**', 'هل يجب الحجز؟ – ليس بالضرورة.'],
      ['Da bin ich mir nicht sicher.', 'لست متأكدًا من ذلك.', 'Zweifel', 'Ist das die richtige Adresse? – **Da bin ich mir nicht sicher.**', 'هل هذا هو العنوان الصحيح؟ – لست متأكدًا.'],
      ['Ja, durchaus.', 'نعم، تمامًا.', 'Zustimmung (formell)', 'Sind Sie mit dem Angebot zufrieden? – **Ja, durchaus.**', 'هل أنت راضٍ عن العرض؟ – نعم، تمامًا.'],
      ['Ganz im Gegenteil.', 'على العكس تمامًا.', 'starker Widerspruch', 'War der Film langweilig? – **Ganz im Gegenteil**, er war spannend!', 'هل كان الفيلم مملًّا؟ – على العكس تمامًا، كان مشوّقًا!']
    ]
  },

  // [Fall, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['positive Frage → ja', 'سؤال مثبت، إجابة مثبتة', 'Hast du Hunger? – **Ja**.', 'هل أنت جائع؟ – نعم.', '', ''],
    ['positive Frage → nein', 'سؤال مثبت، إجابة منفية', 'Hast du Hunger? – **Nein**, ich habe keinen Hunger.', 'هل أنت جائع؟ – لا.', '', ''],
    ['negative Frage → doch', 'سؤال منفي، إجابة مثبتة', 'Hast du keinen Hunger? – **Doch**, ich habe Hunger.', 'ألست جائعًا؟ – بلى، أنا جائع.', '', 'doch = بلى.'],
    ['negative Frage → nein', 'سؤال منفي، إجابة منفية', 'Hast du keinen Hunger? – **Nein**, ich habe keinen Hunger.', 'ألست جائعًا؟ – لا، لست جائعًا.', '', ''],
    ['Aussage mit nicht → doch', 'رد على جملة منفية', 'Das ist nicht richtig. – **Doch**, das ist richtig!', 'هذا غير صحيح. – بل هو صحيح!', '', 'doch للاعتراض أيضًا.'],
    ['ja, aber …', 'نعم، ولكن …', 'Kommst du? – **Ja, aber** erst um acht.', 'هل تأتي؟ – نعم، لكن الساعة الثامنة.', '', ''],
    ['nein, sondern …', 'لا، بل …', 'Bist du aus Syrien? – **Nein**, ich bin **nicht** aus Syrien, **sondern** aus Ägypten.', 'هل أنت من سوريا؟ – لا، لست من سوريا، بل من مصر.', '', 'sondern بعد nicht أو kein. (A2)'],
    ['Antwort auf oder-Frage', 'سؤال اختيار', 'Möchtest du Tee oder Kaffee? – Tee, bitte.', 'هل تريد شايًا أم قهوة؟ – شايًا من فضلك.', '', 'هنا لا نجيب بنعم أو لا.']
  ],
  praepHinweis: 'تذكّر: doch تأتي فقط بعد سؤال منفي أو جملة منفية، وتعني «بلى». بعد سؤال مثبت لا نستخدم doch في الإجابة.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Frage ist richtig?', ar: 'اختر السؤال الصحيح', niveau: 'A1', items: [
      { s: '(du – Kaffee – trinken)', o: ['Trinkst du Kaffee?', 'Du trinkst Kaffee trinken?', 'Kaffee du trinkst?'], a: 0, w: 'الفعل أولًا.' },
      { s: '(Sie – aus Marokko – kommen)', o: ['Kommen Sie aus Marokko?', 'Sie kommen aus Marokko kommen?', 'Aus Marokko Sie kommen?'], a: 0, w: 'الفعل أولًا.' },
      { s: '(er – Arzt – sein)', o: ['Ist er Arzt?', 'Er ist Arzt ist?', 'Arzt er ist?'], a: 0, w: 'الفعل أولًا.' },
      { s: '(ihr – Kinder – haben)', o: ['Habt ihr Kinder?', 'Ihr habt Kinder haben?', 'Kinder habt ihr haben?'], a: 0, w: 'الفعل أولًا.' },
      { s: '(du – gut kochen – können)', o: ['Kannst du gut kochen?', 'Kannst du kochen gut?', 'Du kannst gut kochen können?'], a: 0, w: 'الفعل الناقص أولًا، والمصدر آخرًا.' },
      { s: '(der Kurs – um 9 Uhr – anfangen)', o: ['Fängt der Kurs um 9 Uhr an?', 'Anfängt der Kurs um 9 Uhr?', 'Fängt an der Kurs um 9 Uhr?'], a: 0, w: 'السابقة في الآخر.' },
      { s: '(du – gestern – arbeiten, Perfekt)', o: ['Hast du gestern gearbeitet?', 'Gearbeitet hast du gestern?', 'Hast gearbeitet du gestern?'], a: 0, w: 'haben أولًا، والتصريف الثالث آخرًا.' },
      { s: '(es – hier – einen Supermarkt – geben)', o: ['Gibt es hier einen Supermarkt?', 'Es gibt hier einen Supermarkt geben?', 'Gibt hier es einen Supermarkt?'], a: 0, w: 'Gibt es …?' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'ja, nein oder doch?', ar: 'اختر الإجابة المناسبة', niveau: 'A1', items: [
      { s: 'Wohnst du in Hannover? – ___, in der Nordstadt.', o: ['Ja', 'Doch', 'Nein'], a: 0, w: 'سؤال مثبت، إجابة مثبتة.' },
      { s: 'Kommst du nicht mit? – ___, ich komme gern mit!', o: ['Doch', 'Ja', 'Nein'], a: 0, w: 'سؤال منفي، إجابة مثبتة.' },
      { s: 'Hast du keine Kinder? – ___, ich habe keine Kinder.', o: ['Nein', 'Doch', 'Ja'], a: 0, w: 'سؤال منفي، إجابة منفية.' },
      { s: 'Ist das dein Auto? – ___, das ist das Auto von meinem Bruder.', o: ['Nein', 'Doch', 'Ja'], a: 0, w: 'سؤال مثبت، إجابة منفية.' },
      { s: 'Sprichst du kein Deutsch? – ___, ein bisschen!', o: ['Doch', 'Ja', 'Nein'], a: 0, w: 'سؤال منفي، إجابة مثبتة.' },
      { s: 'Bist du nicht müde? – ___, ich bin sehr müde.', o: ['Doch', 'Ja', 'Nein'], a: 0, w: 'سؤال منفي، إجابة مثبتة.' },
      { s: 'Möchten Sie noch Tee? – ___, danke, ich bin satt.', o: ['Nein', 'Doch', 'Ja'], a: 0, w: 'رفض مهذّب.' },
      { s: 'Gehst du heute nicht zur Arbeit? – ___, ich habe heute frei.', o: ['Nein', 'Doch', 'Ja'], a: 0, w: 'سؤال منفي، إجابة منفية.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'W-Frage oder Ja/Nein-Frage?', ar: 'صنّف الأسئلة', niveau: 'A1',
      gruppen: ['W-Frage', 'Ja/Nein-Frage'], items: [
      { s: '*Wo* wohnst du?', a: 0, w: 'أداة استفهام.' },
      { s: '*Wohnst* du hier?', a: 1, w: 'الفعل أولًا.' },
      { s: '*Wann* kommst du?', a: 0, w: 'أداة استفهام.' },
      { s: '*Kommst* du morgen?', a: 1, w: 'الفعل أولًا.' },
      { s: '*Hast* du Zeit?', a: 1, w: 'الفعل أولًا.' },
      { s: '*Was* machst du?', a: 0, w: 'أداة استفهام.' },
      { s: '*Kannst* du schwimmen?', a: 1, w: 'الفعل أولًا.' },
      { s: '*Wie* geht es dir?', a: 0, w: 'أداة استفهام.' },
      { s: '*Ist* das richtig?', a: 1, w: 'الفعل أولًا.' },
      { s: '*Warum* lachst du?', a: 0, w: 'أداة استفهام.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Fragen bauen', ar: 'رتّب الكلمات لتكوّن سؤالًا', niveau: 'A1–A2', items: [
      { w: ['Sprechen', 'Sie', 'Deutsch'], p: '?', alt: [], ar: 'هل تتحدّث الألمانية؟', g: 'الفعل أولًا.' },
      { w: ['Hast', 'du', 'heute', 'Zeit'], p: '?', alt: [], ar: 'هل عندك وقت اليوم؟', g: 'الفعل أولًا.' },
      { w: ['Kommst', 'du', 'morgen', 'mit'], p: '?', alt: [], ar: 'هل تأتي معنا غدًا؟', g: 'mit في الآخر.' },
      { w: ['Darf', 'ich', 'hier', 'rauchen'], p: '?', alt: [], ar: 'هل مسموح لي أن أدخّن هنا؟', g: 'الفعل الناقص أولًا.' },
      { w: ['Hat', 'der', 'Arzt', 'angerufen'], p: '?', alt: [], ar: 'هل اتصل الطبيب؟', g: 'Perfekt: haben أولًا.' },
      { w: ['Könnten', 'Sie', 'mir', 'bitte', 'helfen'], p: '?', alt: [], ar: 'هل يمكنك مساعدتي من فضلك؟', g: 'Konjunktiv II أولًا.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A1–A2', items: [
      { s: 'Kommst du nicht? – Ja, ich komme gleich!', f: 4, k: 'Doch,', w: 'بعد سؤال منفي: doch.' },
      { s: 'Hat du heute Zeit? – Ja.', f: 0, k: 'Hast', w: 'du ← Hast.' },
      { s: 'Hast du kein Auto? – Doch, ich habe kein Auto.', f: 5, k: 'Nein,', w: 'إجابة منفية ← nein.' },
      { s: 'Isst du Fleisch? – Doch, sehr gern.', f: 4, k: 'Ja,', w: 'بعد سؤال مثبت: ja.' },
      { s: 'Bist du müde? – Nein, ich bin kein müde.', f: 7, k: 'nicht', w: 'مع الصفة ← nicht.' },
      { s: 'Hast du Geschwister? – Nein, ich habe nicht Geschwister.', f: 7, k: 'keine', w: 'مع الاسم ← kein.' },
      { s: 'Kann du mir helfen? – Ja, gern.', f: 0, k: 'Kannst', w: 'du ← kannst.' },
      { s: 'Gebt es hier eine Bank? – Ja, dort.', f: 0, k: 'Gibt', w: 'es gibt ← Gibt es …?' }
    ] },
    { id: 'u6', typ: 'mc', titel: 'Passende Kurzantwort', ar: 'اختر الرد المناسب', niveau: 'A2', items: [
      { s: 'Möchten Sie noch ein Stück Kuchen? (Sie sind satt.)', o: ['Nein, danke.', 'Doch!', 'Klar!'], a: 0, w: 'رفض مهذّب.' },
      { s: 'Kannst du mir kurz helfen? (Sie helfen gern.)', o: ['Klar!', 'Nein, danke.', 'Leider nicht.'], a: 0, w: 'موافقة.' },
      { s: 'Regnet es morgen? (Sie sind nicht sicher.)', o: ['Ich glaube nicht.', 'Auf jeden Fall!', 'Doch!'], a: 0, w: 'عدم يقين.' },
      { s: 'Kommst du am Wochenende? (Sie wissen es noch nicht.)', o: ['Mal sehen.', 'Genau.', 'Nein, danke.'], a: 0, w: 'قرار مفتوح.' },
      { s: 'Sie sind Frau Hamdy, nicht wahr? (Das stimmt.)', o: ['Ja, genau.', 'Doch.', 'Vielleicht.'], a: 0, w: 'تأكيد.' },
      { s: 'Gehen wir heute Abend essen? (Sie finden das gut.)', o: ['Gute Idee!', 'Ich weiß nicht.', 'Nein, das stimmt nicht.'], a: 0, w: 'قبول اقتراح.' },
      { s: 'Haben Sie diese Schuhe in Größe 42? (Die Verkäuferin hat sie nicht.)', o: ['Leider nicht.', 'Doch.', 'Klar!'], a: 0, w: 'رفض مهذّب.' },
      { s: 'Ist das nicht dein Schlüssel? (Es ist Ihr Schlüssel.)', o: ['Doch, danke!', 'Ja, danke!', 'Nein, danke!'], a: 0, w: 'سؤال منفي ← doch.' }
    ] },
    { id: 'u7', typ: 'luecke', titel: 'Frage zur Antwort', ar: 'اكتب الفعل في أول السؤال', niveau: 'A1–A2', items: [
      { s: '___ du Kinder? – Ja, zwei Söhne. (haben)', a: ['Hast'], w: 'Hast du …?' },
      { s: '___ ihr aus dem Irak? – Nein, aus Ägypten. (kommen)', a: ['Kommt'], w: 'ihr ← Kommt.' },
      { s: '___ Sie verheiratet? – Ja. (sein)', a: ['Sind'], w: 'Sie ← Sind.' },
      { s: '___ du Auto fahren? – Ja, ich habe einen Führerschein. (können)', a: ['Kannst'], w: 'du ← Kannst.' },
      { s: '___ es hier in der Nähe eine Apotheke? – Ja, am Markt. (geben)', a: ['Gibt'], w: 'Gibt es …?' },
      { s: '___ der Film schon angefangen? – Nein, noch nicht. (haben)', a: ['Hat'], w: 'Perfekt ← Hat.' },
      { s: '___ du nicht nach Hause? – Doch, gleich. (gehen)', a: ['Gehst'], w: 'du ← Gehst.' },
      { s: '___ Sie mir bitte die Rechnung schicken? (höflich: können)', a: ['Könnten'], w: 'Konjunktiv II ← Könnten.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Gemischt', ar: 'تمرين شامل', niveau: 'A2–B1', items: [
      { s: 'Ich weiß nicht, ___ er heute kommt.', o: ['ob', 'wenn', 'dass'], a: 0, w: 'سؤال نعم / لا غير مباشر ← ob.' },
      { s: 'Können Sie mir sagen, ob der Bus hier ___?', o: ['hält', 'halten', 'hält er'], a: 0, w: 'في الجملة الفرعية الفعل في الآخر.' },
      { s: 'Du kommst doch mit, ___?', o: ['oder', 'aber', 'und'], a: 0, w: '…, oder? للتأكد.' },
      { s: 'Das war nicht so schlimm. – ___, es war sehr schlimm!', o: ['Doch', 'Ja', 'Nein'], a: 0, w: 'اعتراض على جملة منفية ← doch.' },
      { s: 'Bist du aus Tunesien? – Nein, nicht aus Tunesien, ___ aus Ägypten.', o: ['sondern', 'aber', 'oder'], a: 0, w: 'بعد nicht ← sondern.' },
      { s: 'Kommst du zur Feier? – ___ Ich freue mich schon!', o: ['Auf jeden Fall!', 'Auf keinen Fall!', 'Nicht unbedingt.'], a: 0, w: 'موافقة قوية.' },
      { s: 'Muss man die Schuhe ausziehen? – ___ Aber es ist besser.', o: ['Nicht unbedingt.', 'Auf jeden Fall!', 'Genau.'], a: 0, w: 'ليس بالضرورة.' },
      { s: '___ Sie vielleicht einen Stift für mich?', o: ['Hätten', 'Würden', 'Wären'], a: 0, w: 'Hätten Sie …? = طلب مهذّب.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Auf der Party', ar: 'في الحفلة', niveau: 'A1', stimme: 'w',
      saetze: [
        'Hallo, **bist** du die Schwester von Hassan? – **Ja**, ich bin Leila.',
        '**Wohnst** du auch in Hannover? – **Nein**, ich wohne in Hildesheim.',
        '**Arbeitest** du dort? – **Ja**, in einem Krankenhaus.',
        '**Möchtest** du etwas trinken? – **Ja, gern**, einen Orangensaft.',
        '**Isst** du kein Fleisch? – **Doch**, aber heute nur Salat.',
        '**Kennst** du hier viele Leute? – **Nein**, nur Hassan und seine Frau.',
        '**Tanzt** du nicht gern? – **Doch**, sehr gern!',
        'Super, dann **tanzen** wir? – **Klar!**'
      ],
      fragen: [
        { s: 'Wo wohnt Leila?', o: ['in Hildesheim', 'in Hannover', 'in Hamburg'], a: 0, w: 'ich wohne in Hildesheim.' },
        { s: 'Wo arbeitet sie?', o: ['in einem Krankenhaus', 'in einer Schule', 'in einem Büro'], a: 0, w: 'in einem Krankenhaus.' },
        { s: 'Isst Leila Fleisch?', o: ['Ja, aber heute nicht.', 'Nein, nie.', 'Ja, heute viel.'], a: 0, w: 'Doch, aber heute nur Salat.' },
        { s: 'Tanzt Leila gern?', o: ['Ja, sehr gern.', 'Nein.', 'Nur mit Hassan.'], a: 0, w: 'Doch, sehr gern!' }
      ] },
    { id: 'h2', titel: 'An der Rezeption', ar: 'في الاستقبال', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        'Guten Abend. **Haben** Sie eine Reservierung? – **Ja**, auf den Namen Fathy.',
        '**Ist** das ein Doppelzimmer? – **Nein**, Sie haben zwei Einzelzimmer gebucht.',
        '**Ist** das Frühstück inklusive? – **Ja**, es gibt Frühstück von sechs bis zehn Uhr.',
        '**Gibt** es kein WLAN im Zimmer? – **Doch**, das Passwort steht auf der Karte.',
        '**Könnten** Sie mir sagen, ob es hier einen Parkplatz gibt?',
        '**Ja**, hinter dem Hotel, er kostet aber zehn Euro pro Nacht.',
        '**Muss** ich jetzt schon bezahlen? – **Nicht unbedingt**, Sie können auch bei der Abreise bezahlen.',
        '**Brauchen** Sie sonst noch etwas? – **Nein, danke**, das ist alles.'
      ],
      fragen: [
        { s: 'Was hat Herr Fathy gebucht?', o: ['zwei Einzelzimmer', 'ein Doppelzimmer', 'ein Familienzimmer'], a: 0, w: 'Sie haben zwei Einzelzimmer gebucht.' },
        { s: 'Bis wann gibt es Frühstück?', o: ['bis zehn Uhr', 'bis neun Uhr', 'bis elf Uhr'], a: 0, w: 'von sechs bis zehn Uhr.' },
        { s: 'Gibt es WLAN im Zimmer?', o: ['Ja.', 'Nein.', 'Nur in der Lobby.'], a: 0, w: 'Doch, das Passwort steht auf der Karte.' },
        { s: 'Wann muss er bezahlen?', o: ['jetzt oder bei der Abreise', 'nur jetzt', 'nur morgen früh'], a: 0, w: 'Sie können auch bei der Abreise bezahlen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Welche Frage ist richtig?', o: ['Wohnen Sie hier?', 'Sie wohnen hier wohnen?', 'Hier Sie wohnen?'], a: 0, w: 'الفعل أولًا.' },
    { typ: 'mc', s: 'Welche Frage ist richtig?', o: ['Kannst du mich abholen?', 'Kannst du abholen mich?', 'Du kannst mich abholen kannst?'], a: 0, w: 'المصدر في الآخر.' },
    { typ: 'mc', s: 'Hast du Hunger? – ___, ich habe keinen Hunger.', o: ['Nein', 'Doch', 'Ja'], a: 0, w: 'إجابة منفية ← nein.' },
    { typ: 'mc', s: 'Hast du keinen Hunger? – ___, ich habe großen Hunger!', o: ['Doch', 'Ja', 'Nein'], a: 0, w: 'سؤال منفي، إجابة مثبتة ← doch.' },
    { typ: 'mc', s: 'Ist das deine Tasche? – ___, danke!', o: ['Ja', 'Doch', 'Kein'], a: 0, w: 'سؤال مثبت ← ja.' },
    { typ: 'mc', s: 'Kommst du nicht zum Kurs? – ___, ich bin krank.', o: ['Nein', 'Doch', 'Ja'], a: 0, w: 'لن يأتي ← nein.' },
    { typ: 'mc', s: 'Möchtest du noch Tee? (Sie möchten nicht.)', o: ['Nein, danke.', 'Doch, danke.', 'Ja, nein.'], a: 0, w: 'رفض مهذّب.' },
    { typ: 'mc', s: 'Bist du müde? – Nein, ich bin ___ müde.', o: ['nicht', 'kein', 'keine'], a: 0, w: 'مع الصفة ← nicht.' },
    { typ: 'mc', s: 'Hast du ein Fahrrad? – Nein, ich habe ___ Fahrrad.', o: ['kein', 'nicht', 'keinen'], a: 0, w: 'das Fahrrad ← kein.' },
    { typ: 'mc', s: 'Wir sehen uns morgen, ___?', o: ['oder', 'doch', 'denn'], a: 0, w: '…, oder?' },
    { typ: 'mc', s: 'Weißt du, ___ die Post heute offen ist?', o: ['ob', 'wann ob', 'dass ob'], a: 0, w: 'سؤال نعم / لا غير مباشر ← ob.' },
    { typ: 'mc', s: 'Was ist am höflichsten?', o: ['Hätten Sie kurz Zeit?', 'Haben Sie Zeit?', 'Zeit?'], a: 0, w: 'Konjunktiv II.' },
    { typ: 'luecke', s: '___ du Arabisch? – Ja, das ist meine Muttersprache. (sprechen)', a: ['Sprichst'], w: 'Sprichst du …?' },
    { typ: 'luecke', s: '___ ihr Hunger? – Ja, sehr! (haben)', a: ['Habt'], w: 'ihr ← Habt.' },
    { typ: 'luecke', s: '___ Sie Frau Mahmoud? – Ja. (sein)', a: ['Sind'], w: 'Sie ← Sind.' },
    { typ: 'luecke', s: '___ du heute Abend fern? – Nein. (fernsehen)', a: ['Siehst'], w: 'Siehst du … fern?' },
    { typ: 'luecke', s: '___ ich hier parken? – Ja, das ist erlaubt. (dürfen)', a: ['Darf'], w: 'ich ← Darf.' },
    { typ: 'luecke', s: 'Gehst du nicht zum Arzt? – ___, morgen früh.', a: ['Doch'], w: 'سؤال منفي ← Doch.' },
    { typ: 'luecke', s: '___ du schon gefrühstückt? – Ja. (haben)', a: ['Hast'], w: 'Perfekt ← Hast.' },
    { typ: 'luecke', s: 'Ist die Wohnung teuer? – Nein, sie ist ___ teuer.', a: ['nicht'], w: 'مع الصفة ← nicht.' }
  ]
};
