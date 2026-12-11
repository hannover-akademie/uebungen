/* Grammatiktrainer – Modul Oft gebrauchte lokale Präpositionen (B2)
   Woher/Wo/Wohin-System: Gebäude, Personen, Städte/Länder (mit Artikel), Inseln, Veranstaltungen, Institutionen, offene Flächen; durch, entlang, gegenüber, um … herum, bis */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-lokale-praep'] = {
  id: 'b2-lokale-praep', titel: 'Oft gebrauchte lokale Präpositionen', ar: 'حروف جرّ المكان الشائعة', niveau: 'B2',
  intro: 'لكل نوع من الأماكن ثلاثة حروف: من أين؟ أين؟ إلى أين؟. في B2 نراجع النظام كله، ونتعلّم الحالات الصعبة: البلاد مع أداة تعريف، والجزر، والحفلات والمؤسّسات، والأماكن المفتوحة.',
  tabVerben: ['🧭', 'أمثلة'],
  tabPraep: ['🗺️', 'النظام كله'],
  verbenTitel: 'Orte und ihre Präpositionen',
  verbenAr: 'الأماكن وحروفها',
  verbenText: 'العمود الثالث: من أين؟ / أين؟ / إلى أين؟',
  verbenSuche: 'Ort suchen … · ابحث عن مكان',
  praepTitel: 'Woher? – Wo? – Wohin?',
  praepAr: 'من أين؟ – أين؟ – إلى أين؟',
  praepSvg: 'wo-woher',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى حروف جرّ المكان: من أين؟ أين؟ إلى أين؟ ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Gebäude und Räume', ar: 'المباني والغرف', svg: 'wo-woher',
      text: 'مع المباني والغرف المغلقة: aus ← in + D ← in + A.',
      bsp: [['Ich komme **aus dem** Kino. – Ich bin **im** Kino. – Ich gehe **ins** Kino.', 'أخرج من السينما. – أنا في السينما. – أذهب إلى السينما.']] },
    { titel: 'Personen', ar: 'الأشخاص', svg: '',
      text: 'مع الأشخاص: von ← bei ← zu. وكلّها مع Dativ.',
      bsp: [['Ich komme **vom** Arzt. – Ich bin **beim** Arzt. – Ich gehe **zum** Arzt.', 'أعود من الطبيب. – أنا عند الطبيب. – أذهب إلى الطبيب.']] },
    { titel: 'Städte und Länder', ar: 'المدن والبلاد', svg: '',
      text: 'بدون أداة تعريف: aus ← in ← nach. مع أداة تعريف (die Schweiz، die Türkei، der Iran، die USA): aus ← in + D ← in + A.',
      bsp: [['Ich fliege **nach** Ägypten. – Ich lebe **in** Ägypten.', 'أسافر إلى مصر. – أعيش في مصر.'],
            ['Ich fliege **in die** Türkei. – Ich lebe **in der** Türkei.', 'أسافر إلى تركيا. – أعيش في تركيا.'],
            ['Er kommt **aus den** USA.', 'هو من الولايات المتّحدة.']] },
    { titel: 'Inseln, Veranstaltungen, Institutionen', ar: 'الجزر والحفلات والمؤسّسات', svg: '',
      text: 'مع الجزر والحفلات وبعض المؤسّسات (Post، Bank، Amt) نستخدم: von ← auf + D ← auf + A. ويمكن أيضًا zu: zur Post.',
      bsp: [['Wir fahren **auf** Rügen. – Wir sind **auf** Rügen.', 'نسافر إلى جزيرة روغن. – نحن في روغن.'],
            ['Ich gehe **auf eine** Hochzeit. – Ich bin **auf einer** Hochzeit.', 'أذهب إلى حفل زفاف. – أنا في حفل زفاف.'],
            ['Sie geht **auf die** Bank. = Sie geht **zur** Bank.', 'تذهب إلى البنك.']] },
    { titel: 'Offene Flächen und Wasser', ar: 'الأماكن المفتوحة والماء', svg: '',
      text: 'مع الأماكن المفتوحة (Markt، Platz، Feld): von ← auf + D ← auf + A. ومع الماء والحدود (Meer، Fluss، Grenze): von ← an + D ← an + A.',
      bsp: [['Ich gehe **auf den** Markt. – Ich bin **auf dem** Markt. – Ich komme **vom** Markt.', 'أذهب إلى السوق. – أنا في السوق. – أعود من السوق.'],
            ['Wir fahren **ans** Meer. – Wir sind **am** Meer. – Wir kommen **vom** Meer.', 'نسافر إلى البحر. – نحن على البحر. – نعود من البحر.']] },
    { titel: 'Wege beschreiben', ar: 'وصف الطريق', svg: '',
      text: 'durch + A (عبر)، entlang (بعد الاسم + A)، gegenüber + D (مقابل)، um … herum + A (حول)، bis zu + D (حتى).',
      bsp: [['Gehen Sie **durch den** Park und dann die Straße **entlang**.', 'امشِ عبر الحديقة ثم على طول الشارع.'],
            ['Die Apotheke liegt **gegenüber der** Post.', 'الصيدلية مقابل البريد.'],
            ['Wir sind **um den** See **herum** gelaufen.', 'مشينا حول البحيرة.']] }
  ],

  tabellen: [
    { titel: 'Das System', ar: 'النظام',
      kopf: ['Ort', 'Woher?', 'Wo?', 'Wohin?'],
      zeilen: [['Gebäude, Raum', 'aus dem Kino', 'im Kino', 'ins Kino'], ['Person', 'vom Arzt', 'beim Arzt', 'zum Arzt'], ['Stadt, Land ohne Artikel', 'aus Kairo', 'in Kairo', 'nach Kairo'], ['Land mit Artikel', 'aus der Schweiz', 'in der Schweiz', 'in die Schweiz'], ['Insel, Feier', 'von der Party', 'auf der Party', 'auf die Party'], ['Wasser, Grenze', 'vom Meer', 'am Meer', 'ans Meer'], ['offene Fläche', 'vom Markt', 'auf dem Markt', 'auf den Markt'], ['zu Hause', 'von zu Hause', 'zu Hause', 'nach Hause']] },
    { titel: 'Länder mit Artikel', ar: 'بلاد مع أداة تعريف',
      kopf: ['Artikel', 'Beispiele', 'Wohin?'],
      zeilen: [['die', 'die Schweiz, die Türkei, die Ukraine', 'in die Schweiz'], ['der', 'der Iran, der Irak, der Sudan, der Libanon', 'in den Iran'], ['die (Plural)', 'die USA, die Niederlande', 'in die USA']] }
  ],

  // [Ort, Arabisch, Woher/Wo/Wohin, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['das Kino', 'السينما', 'aus dem / im / ins', 'Wir gehen heute Abend **ins** Kino.', 'نذهب الليلة إلى السينما.'],
      ['der Arzt', 'الطبيب', 'vom / beim / zum', 'Ich muss morgen **zum** Arzt.', 'يجب أن أذهب غدًا إلى الطبيب.'],
      ['Ägypten', 'مصر', 'aus / in / nach', 'Im Sommer fliegen wir **nach** Ägypten.', 'في الصيف نسافر إلى مصر.'],
      ['das Meer', 'البحر', 'vom / am / ans', 'Am Wochenende fahren wir **ans** Meer.', 'في عطلة الأسبوع نسافر إلى البحر.'],
      ['zu Hause', 'في البيت', 'von zu Hause / zu Hause / nach Hause', 'Ich arbeite heute **von zu Hause** aus.', 'أعمل اليوم من البيت.'],
      ['der Markt', 'السوق', 'vom / auf dem / auf den', 'Samstags gehe ich **auf den** Markt.', 'كل سبت أذهب إلى السوق.']
    ],
    b2: [
      ['die Schweiz', 'سويسرا', 'aus der / in der / in die', 'Mein Bruder zieht **in die** Schweiz.', 'أخي ينتقل إلى سويسرا.'],
      ['der Sudan', 'السودان', 'aus dem / im / in den', 'Meine Nachbarin kommt **aus dem** Sudan.', 'جارتي من السودان.'],
      ['die USA', 'الولايات المتّحدة', 'aus den / in den / in die', 'Er hat lange **in den** USA gelebt.', 'عاش مدّة طويلة في الولايات المتّحدة.'],
      ['die Insel', 'الجزيرة', 'von der / auf der / auf die', 'Im Urlaub waren wir **auf** Kreta.', 'في الإجازة كنّا في كريت.'],
      ['die Hochzeit', 'حفل الزفاف', 'von der / auf der / auf die', 'Am Samstag sind wir **auf einer** Hochzeit.', 'يوم السبت نحن في حفل زفاف.'],
      ['die Grenze', 'الحدود', 'von der / an der / an die', 'Wir standen zwei Stunden **an der** Grenze.', 'وقفنا ساعتين على الحدود.'],
      ['das Amt', 'المصلحة الحكومية', 'vom / auf dem / aufs', 'Ich muss noch **aufs** Amt.', 'ما زال يجب أن أذهب إلى المصلحة.'],
      ['gegenüber', 'مقابل', '+ Dativ', 'Das Café liegt **gegenüber dem** Bahnhof.', 'المقهى مقابل المحطّة.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['aus / in / in', 'مباني', 'aus dem Haus – im Haus – ins Haus', 'من البيت – في البيت – إلى البيت', '🏢', 'Gebäude, Räume, Länder mit Artikel'],
    ['von / bei / zu', 'أشخاص', 'vom Friseur – beim Friseur – zum Friseur', 'من الحلّاق – عند الحلّاق – إلى الحلّاق', '👤', 'Personen, immer Dativ'],
    ['aus / in / nach', 'مدن وبلاد', 'aus Berlin – in Berlin – nach Berlin', 'من برلين – في برلين – إلى برلين', '🏙️', 'ohne Artikel'],
    ['von / auf / auf', 'جزر وحفلات', 'von der Party – auf der Party – auf die Party', 'من الحفلة – في الحفلة – إلى الحفلة', '🎉', 'Inseln, Feiern, offene Flächen'],
    ['von / an / an', 'ماء وحدود', 'vom See – am See – an den See', 'من البحيرة – على البحيرة – إلى البحيرة', '🌊', 'Meer, Fluss, Grenze'],
    ['durch + A', 'عبر', 'durch den Tunnel', 'عبر النفق', '🚇', 'von einer Seite zur anderen'],
    ['entlang', 'على طول', 'den Fluss entlang', 'على طول النهر', '➡️', 'nachgestellt + A'],
    ['gegenüber + D', 'مقابل', 'gegenüber dem Rathaus', 'مقابل مبنى البلدية', '↔️', 'vor- oder nachgestellt'],
    ['um … herum + A', 'حول', 'um die Stadt herum', 'حول المدينة', '🔄', 'Kreis']
  ],
  praepHinweis: 'احفظ النظام كجدول: لكل نوع من الأماكن ثلاثة حروف. انتبه للبلاد مع أداة تعريف: in die Türkei وليس nach Türkei.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Wohin?', ar: 'إلى أين؟', niveau: 'B2', items: [
      { s: 'Wir fliegen im Sommer ___ Türkei.', o: ['in die', 'nach', 'zur'], a: 0, w: 'Land mit Artikel ← in die.' },
      { s: 'Ich fahre morgen ___ Hamburg.', o: ['nach', 'in die', 'zu'], a: 0, w: 'Stadt ← nach.' },
      { s: 'Am Samstag gehen wir ___ Hochzeit.', o: ['auf eine', 'in eine', 'nach einer'], a: 0, w: 'Feier ← auf.' },
      { s: 'Ich muss heute noch ___ Zahnarzt.', o: ['zum', 'beim', 'nach'], a: 0, w: 'Person ← zu.' },
      { s: 'Im Urlaub fahren wir ___ Meer.', o: ['ans', 'ins', 'aufs'], a: 0, w: 'Wasser ← an.' },
      { s: 'Mein Kollege zieht ___ USA.', o: ['in die', 'nach', 'zu den'], a: 0, w: 'Plural-Land ← in die.' },
      { s: 'Ich gehe jetzt ___ Hause.', o: ['nach', 'zu', 'in'], a: 0, w: 'nach Hause.' },
      { s: 'Wir fahren im Sommer ___ Sylt.', o: ['auf', 'nach', 'in'], a: 0, w: 'Insel ← auf.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Wo?', ar: 'أين؟', niveau: 'B2', items: [
      { s: 'Ich habe zehn Jahre ___ Schweiz gearbeitet.', o: ['in der', 'in die', 'nach der'], a: 0, w: 'Wo? ← in + D.' },
      { s: 'Sie ist heute ___ Friseur.', o: ['beim', 'zum', 'im'], a: 0, w: 'Person ← bei.' },
      { s: 'Wir waren gestern ___ Geburtstagsparty.', o: ['auf einer', 'in einer', 'bei einer'], a: 0, w: 'Feier ← auf.' },
      { s: 'Die Kinder spielen ___ Strand.', o: ['am', 'im', 'beim'], a: 0, w: 'Strand ← an.' },
      { s: 'Heute arbeite ich ___ Hause.', o: ['zu', 'nach', 'bei'], a: 0, w: 'zu Hause.' },
      { s: 'Er wohnt ___ Iran.', o: ['im', 'in', 'nach'], a: 0, w: 'der Iran ← im.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Woher kommst du?', ar: 'من أين تأتي؟', niveau: 'B2', items: [
      { s: 'Ich komme gerade ___ Arzt. (der Arzt)', a: ['vom', 'von dem'], w: 'Person ← von.' },
      { s: 'Meine Frau kommt ___ Türkei.', a: ['aus der'], w: 'Land mit Artikel ← aus der.' },
      { s: 'Wir kommen gerade ___ Strand. (der Strand)', a: ['vom', 'von dem'], w: 'Wasser/Strand ← von.' },
      { s: 'Er kommt spät ___ Party zurück. (die Party)', a: ['von der'], w: 'Feier ← von.' },
      { s: 'Sie kommt ___ Kairo.', a: ['aus'], w: 'Stadt ← aus.' },
      { s: 'Wann kommst du ___ Büro? (das Büro)', a: ['aus dem'], w: 'Gebäude ← aus.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'Den Weg beschreiben', ar: 'وصف الطريق', niveau: 'B2', items: [
      { s: 'Gehen Sie ___ Park, dann sehen Sie die Kirche.', o: ['durch den', 'durch dem', 'entlang den'], a: 0, w: 'durch + A.' },
      { s: 'Fahren Sie die Hauptstraße ___.', o: ['entlang', 'durch', 'gegenüber'], a: 0, w: 'entlang nach dem Nomen.' },
      { s: 'Die Bank liegt ___ Rathaus.', o: ['gegenüber dem', 'gegenüber das', 'um das'], a: 0, w: 'gegenüber + D.' },
      { s: 'Wir sind ___ See herumgelaufen.', o: ['um den', 'durch den', 'am'], a: 0, w: 'um … herum + A.' },
      { s: 'Der Bus fährt nur ___ Bahnhof.', o: ['bis zum', 'bis den', 'bis im'], a: 0, w: 'bis zu + D.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Nächsten Sommer fliegen wir nach Türkei, um Freunde zu besuchen.', f: 4, k: 'in die', w: 'die Türkei ← in die.' },
      { s: 'Ich war gestern bei meinem Freund und dann im Arzt.', f: 8, k: 'beim', w: 'Person ← bei.' },
      { s: 'Wir gehen am Wochenende in eine Hochzeit in Alexandria.', f: 4, k: 'auf', w: 'Feier ← auf.' },
      { s: 'Ich gehe jetzt zu Hause, weil ich müde bin.', f: 3, k: 'nach', w: 'nach Hause.' },
      { s: 'Wir fahren jedes Jahr in das Meer nach Hurghada.', f: 4, k: 'ans (statt in das)', w: 'Meer ← ans.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Eine Reise nach Europa', ar: 'رحلة إلى أوروبا', niveau: 'B2', stimme: 'm',
      saetze: [
        'Im Sommer fliege ich zuerst **nach** Deutschland **zu** meinem Bruder.',
        'Er wohnt seit fünf Jahren **in** Hannover und arbeitet **bei** einer großen Firma.',
        'Danach fahren wir zusammen **in die** Schweiz, weil wir **in die** Berge wollen.',
        'Am Ende machen wir noch eine Woche Urlaub **auf** einer Insel **in den** Niederlanden.',
        'Ende August komme ich dann wieder **nach Hause**, **nach** Kairo.'
      ],
      fragen: [
        { s: 'Zu wem fliegt der Mann zuerst?', o: ['zu seinem Bruder', 'zu seinem Freund', 'zu seiner Schwester'], a: 0, w: 'zu meinem Bruder.' },
        { s: 'Wo wohnt der Bruder?', o: ['in Hannover', 'in der Schweiz', 'in Kairo'], a: 0, w: 'in Hannover.' },
        { s: 'Warum fahren sie in die Schweiz?', o: ['Sie wollen in die Berge.', 'Sie wollen ans Meer.', 'Sie haben dort Freunde.'], a: 0, w: 'in die Berge.' },
        { s: 'Wo machen sie am Ende Urlaub?', o: ['auf einer Insel in den Niederlanden', 'am Meer in Italien', 'in Kairo'], a: 0, w: 'auf einer Insel in den Niederlanden.' }
      ] },
    { id: 'h2', titel: 'Wie komme ich zur Post?', ar: 'كيف أصل إلى البريد؟', niveau: 'B2', stimme: 'w',
      saetze: [
        'Entschuldigung, wie komme ich **zur** Post?',
        'Gehen Sie hier **durch den** Park und dann immer die Straße **entlang**.',
        'An der Ampel biegen Sie links ab.',
        'Die Post liegt direkt **gegenüber dem** Rathaus, neben einer Apotheke.',
        'Wenn Sie nicht laufen möchten, fährt der Bus Nummer drei **bis zum** Rathaus.'
      ],
      fragen: [
        { s: 'Wohin möchte die Person?', o: ['zur Post', 'zum Rathaus', 'zur Apotheke'], a: 0, w: 'zur Post.' },
        { s: 'Wodurch soll sie zuerst gehen?', o: ['durch den Park', 'durch den Tunnel', 'durch das Kaufhaus'], a: 0, w: 'durch den Park.' },
        { s: 'Wo liegt die Post?', o: ['gegenüber dem Rathaus', 'hinter dem Bahnhof', 'im Park'], a: 0, w: 'gegenüber dem Rathaus.' },
        { s: 'Bis wohin fährt der Bus Nummer drei?', o: ['bis zum Rathaus', 'bis zur Post', 'bis zum Park'], a: 0, w: 'bis zum Rathaus.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Wir fahren ___ Schweiz.', o: ['in die', 'nach', 'zur'], a: 0, w: 'in die Schweiz.' },
    { typ: 'mc', s: 'Er wohnt ___ Schweiz.', o: ['in der', 'in die', 'nach der'], a: 0, w: 'in der Schweiz.' },
    { typ: 'mc', s: 'Ich gehe ___ Bäcker.', o: ['zum', 'beim', 'in den'], a: 0, w: 'Person ← zum.' },
    { typ: 'mc', s: 'Ich bin ___ Bäcker.', o: ['beim', 'zum', 'im'], a: 0, w: 'Person ← beim.' },
    { typ: 'mc', s: 'Wir fliegen ___ Spanien.', o: ['nach', 'in die', 'zu'], a: 0, w: 'Land ohne Artikel ← nach.' },
    { typ: 'mc', s: 'Sie geht heute Abend ___ Party.', o: ['auf eine', 'in eine', 'nach einer'], a: 0, w: 'Feier ← auf.' },
    { typ: 'mc', s: 'Wir verbringen den Tag ___ See.', o: ['am', 'im', 'auf dem'], a: 0, w: 'Wasser ← an.' },
    { typ: 'mc', s: 'Er kommt ___ Irak.', o: ['aus dem', 'aus', 'von'], a: 0, w: 'der Irak ← aus dem.' },
    { typ: 'mc', s: 'Gehen Sie ___ Tunnel.', o: ['durch den', 'durch dem', 'durch'], a: 0, w: 'durch + A.' },
    { typ: 'mc', s: 'Das Hotel liegt ___ Bahnhof.', o: ['gegenüber dem', 'gegenüber den', 'gegenüber des'], a: 0, w: 'gegenüber + D.' },
    { typ: 'mc', s: 'Wir sind den Nil ___ gefahren.', o: ['entlang', 'durch', 'um'], a: 0, w: 'entlang.' },
    { typ: 'mc', s: 'Ich komme gerade ___ Hause.', o: ['von zu', 'aus', 'nach'], a: 0, w: 'von zu Hause.' },
    { typ: 'luecke', s: 'Wir fliegen ___ USA. (Wohin?)', a: ['in die'], w: 'in die USA.' },
    { typ: 'luecke', s: 'Sie lebt seit Jahren ___ Niederlanden. (Wo?)', a: ['in den'], w: 'in den Niederlanden.' },
    { typ: 'luecke', s: 'Ich muss noch ___ Post. (zu + die)', a: ['zur'], w: 'zur Post.' },
    { typ: 'luecke', s: 'Wir waren im Urlaub ___ Kreta. (Insel)', a: ['auf'], w: 'Insel ← auf.' },
    { typ: 'luecke', s: 'Ich gehe jetzt ___ Hause.', a: ['nach'], w: 'nach Hause.' },
    { typ: 'luecke', s: 'Am Wochenende fahren wir ___ Meer. (an + das)', a: ['ans'], w: 'ans Meer.' },
    { typ: 'luecke', s: 'Sie kommt ___ Ägypten.', a: ['aus'], w: 'aus Ägypten.' },
    { typ: 'luecke', s: 'Er ist heute ___ Zahnarzt. (bei + der)', a: ['beim'], w: 'beim Zahnarzt.' }
  ]
};
