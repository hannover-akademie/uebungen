/* Grammatiktrainer – Modul Lokale Präpositionen (A2, Einheit 35)
   Woher? Wo? Wohin? – in/aus, bei/zu/von, in/nach/aus, an/von, auf/von, zu Hause/nach Hause; durch, entlang, gegenüber, um … herum, bis zu */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['lokale-praep'] = {
  id: 'lokale-praep', titel: 'Lokale Präpositionen', ar: 'حروف جرّ المكان', niveau: 'A2–B1',
  intro: 'للمكان ثلاثة أسئلة: Woher? (من أين؟) و Wo? (أين؟) و Wohin? (إلى أين؟). ولكل نوع من الأماكن حروف ثابتة: مع المباني in و aus، ومع الأشخاص bei، zu، von، ومع المدن والبلاد in، nach، aus. ستتعلّم هنا كل هذه الحروف، وكذلك durch، entlang، gegenüber لوصف الطريق.',
  tabVerben: ['🚶', 'الأفعال'],
  tabPraep: ['🗺️', 'كل الحروف'],
  verbenTitel: 'Verben mit Ortsangaben',
  verbenAr: 'أفعال تأتي مع حروف جرّ المكان',
  verbenText: 'في العمود الثالث صيغة Perfekt.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Alle lokalen Präpositionen',
  praepAr: 'كل حروف جرّ المكان مع الحالة',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. حروف جرّ المكان بخط عريض. ثم أجب عن الأسئلة. يمكنك إخفاء النص لتتدرّب على الفهم بالسمع فقط.',

  erklaerung: [
    { titel: 'Woher? Wo? Wohin?', ar: 'من أين؟ أين؟ إلى أين؟', svg: 'wo-woher',
      text: 'اقرأ الرسم من اليسار إلى اليمين: الشخص يأتي من مكان (Woher?)، ويكون في مكان (Wo?)، ويذهب إلى مكان (Wohin?). ولكل نوع من الأماكن ثلاثة حروف ثابتة.',
      bsp: [['Ich komme **aus** [f:der] Schule.', 'أرجع من المدرسة.'],
            ['Ich bin **in** [f:der] Schule.', 'أنا في المدرسة.'],
            ['Ich gehe **in** [f:die] Schule.', 'أذهب إلى المدرسة.']] },
    { titel: 'Gebäude und Räume: in – aus', ar: 'المباني والغرف', svg: '',
      text: 'مع المباني والغرف نستخدم in: مع Wo? في Dativ، ومع Wohin? في Akkusativ. ومع Woher? نستخدم aus مع Dativ.',
      bsp: [['Wo? – **im** Supermarkt / **in** [f:der] Küche', 'في السوبرماركت / في المطبخ'],
            ['Wohin? – **in** [m:den] Supermarkt / **in** [f:die] Küche', 'إلى السوبرماركت / إلى المطبخ'],
            ['Woher? – **aus** [m:dem] Supermarkt / **aus** [f:der] Küche', 'من السوبرماركت / من المطبخ']] },
    { titel: 'Personen: bei – zu – von', ar: 'الأشخاص', svg: '',
      text: 'مع الأشخاص، ومع الأماكن التي نسمّيها باسم الشخص (Arzt، Friseur)، نستخدم bei، zu، von، وكلها مع Dativ. وهي غالبًا مختصرة: beim، zum، zur، vom.',
      bsp: [['Wo? – **beim** Arzt / **bei** meiner Oma', 'عند الطبيب / عند جدّتي'],
            ['Wohin? – **zum** Arzt / **zu** meiner Oma', 'إلى الطبيب / إلى جدّتي'],
            ['Woher? – **vom** Arzt / **von** meiner Oma', 'من عند الطبيب / من عند جدّتي']] },
    { titel: 'Städte und Länder', ar: 'المدن والبلاد', svg: '',
      text: 'مع المدن والبلاد بدون أداة (أغلب البلاد): in للمكان، و nach للاتجاه، و aus للمصدر. ومع البلاد التي لها أداة (die Türkei، die Schweiz، die USA) نستخدم in مع Akkusativ للاتجاه.',
      bsp: [['Ich wohne **in** Hannover. – Ich fahre **nach** Berlin. – Ich komme **aus** Kairo.', 'أسكن في هانوفر. – أسافر إلى برلين. – أنا من القاهرة.'],
            ['Wir fliegen **nach** Ägypten.', 'نسافر إلى مصر.'],
            ['Er fliegt **in** [f:die] Türkei. – Er kommt **aus** [f:der] Türkei.', 'يسافر إلى تركيا. – هو من تركيا.']] },
    { titel: 'Wasser und Ränder: an – von', ar: 'الماء والحواف', svg: '',
      text: 'مع البحر والنهر والبحيرة والشاطئ والحدود نستخدم an: مع Dativ للمكان، ومع Akkusativ للاتجاه. وللمصدر نستخدم von.',
      bsp: [['Wo? – **am** Meer / **am** Nil', 'على البحر / على النيل'],
            ['Wohin? – **ans** Meer / **an** [m:den] Strand', 'إلى البحر / إلى الشاطئ'],
            ['Woher? – **vom** Meer / **vom** Strand', 'من البحر / من الشاطئ']] },
    { titel: 'Plätze und Ämter: auf – von', ar: 'الأماكن المفتوحة والمؤسسات', svg: '',
      text: 'مع السوق والملعب والحفلة والمكاتب مثل البريد والبلدية نستخدم auf، وللمصدر von. وفي الكلام نقول أيضًا: in die Bank، zur Post.',
      bsp: [['Wo? – **auf** [m:dem] Markt / **auf** [f:der] Party', 'في السوق / في الحفلة'],
            ['Wohin? – **auf** [m:den] Markt / **auf** [f:eine] Party', 'إلى السوق / إلى حفلة'],
            ['Woher? – **vom** Markt / **von** [f:der] Party', 'من السوق / من الحفلة']] },
    { titel: 'zu Hause – nach Hause', ar: 'في البيت – إلى البيت', svg: '',
      text: 'كلمة Haus بمعنى «بيتي» لها تعبيرات ثابتة بدون أداة: zu Hause = في البيت، و nach Hause = إلى البيت، و von zu Hause = من البيت.',
      bsp: [['Ich bin **zu Hause**.', 'أنا في البيت.'],
            ['Ich gehe jetzt **nach Hause**.', 'أذهب الآن إلى البيت.'],
            ['Ich arbeite heute **von zu Hause**.', 'أعمل اليوم من البيت.']] },
    { titel: 'Den Weg beschreiben', ar: 'وصف الطريق (A2–B1)', svg: '',
      text: 'لوصف الطريق نحتاج حروفًا أخرى: durch و um … herum مع Akkusativ، و entlang بعد الاسم مع Akkusativ، و gegenüber مع Dativ، و bis zu حتى مكان معيّن، و über بمعنى «عبر».',
      bsp: [['Gehen Sie **durch** [m:den] Park und dann die Straße **entlang**.', 'امشِ عبر الحديقة، ثم على طول الشارع.'],
            ['Die Apotheke ist **gegenüber** [m:dem] Bahnhof.', 'الصيدلية مقابل المحطة.'],
            ['Fahren Sie **bis zur** Ampel und dann **über** die Brücke.', 'اذهب حتى الإشارة، ثم فوق الجسر.']] }
  ],

  tabellen: [
    { titel: 'Woher? – Wo? – Wohin?', ar: 'الجدول الكامل',
      kopf: ['Ort', 'Woher? (+ Dat.)', 'Wo? (+ Dat.)', 'Wohin?'],
      zeilen: [['Gebäude, Räume', 'aus dem Kino', 'im Kino', 'ins Kino (+ Akk.)'], ['Personen, Arzt', 'vom Arzt', 'beim Arzt', 'zum Arzt (+ Dat.)'], ['Städte, Länder ohne Artikel', 'aus Kairo', 'in Kairo', 'nach Kairo'], ['Länder mit Artikel', 'aus der Türkei', 'in der Türkei', 'in die Türkei (+ Akk.)'],
               ['Wasser, Ränder', 'vom Strand', 'am Strand', 'an den Strand (+ Akk.)'], ['Plätze, Ämter, Feste', 'vom Markt', 'auf dem Markt', 'auf den Markt (+ Akk.)'], ['Zuhause', 'von zu Hause', 'zu Hause', 'nach Hause'], ['Firmen, Geschäfte (Name)', 'von Siemens', 'bei Siemens', 'zu Siemens']] },
    { titel: 'Länder mit Artikel', ar: 'بلاد لها أداة',
      kopf: ['Artikel', 'Länder', 'Wohin? / Wo?'],
      zeilen: [['die (f)', 'die Türkei, die Schweiz, die Ukraine, die Slowakei', 'in die Türkei / in der Türkei'], ['der (m)', 'der Irak, der Iran, der Libanon, der Sudan, der Jemen', 'in den Irak / im Irak'], ['die (Pl.)', 'die USA, die Niederlande, die Vereinigten Arabischen Emirate', 'in die USA / in den USA'], ['ohne Artikel', 'Ägypten, Deutschland, Syrien, Marokko, Tunesien …', 'nach Ägypten / in Ägypten']] },
    { titel: 'Kurzformen', ar: 'الاختصارات',
      kopf: ['lang', 'kurz', 'Beispiel'],
      zeilen: [['in dem', 'im', 'im Büro'], ['in das', 'ins', 'ins Büro'], ['an dem', 'am', 'am See'], ['an das', 'ans', 'ans Fenster'], ['bei dem', 'beim', 'beim Bäcker'], ['zu dem', 'zum', 'zum Bahnhof'], ['zu der', 'zur', 'zur Post'], ['von dem', 'vom', 'vom Bahnhof']] }
  ],

  // [Verb, Arabisch, Perfekt, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['kommen aus', 'يأتي من', 'ist gekommen', 'Ich **komme aus** Ägypten.', 'أنا من مصر.'],
      ['wohnen in / bei', 'يسكن في / عند', 'hat gewohnt', 'Ich **wohne bei** meinem Bruder.', 'أسكن عند أخي.'],
      ['gehen zu / in', 'يذهب إلى', 'ist gegangen', 'Ich **gehe zum** Bäcker.', 'أذهب إلى المخبز.'],
      ['fahren nach / in', 'يسافر إلى', 'ist gefahren', 'Wir **fahren nach** Hamburg.', 'نسافر إلى هامبورغ.'],
      ['fliegen nach', 'يسافر جوًّا إلى', 'ist geflogen', 'Sie **fliegt nach** Kairo.', 'تسافر بالطائرة إلى القاهرة.'],
      ['arbeiten bei / in', 'يعمل عند / في', 'hat gearbeitet', 'Er **arbeitet bei** VW.', 'يعمل عند شركة فولكس فاجن.'],
      ['sein in / bei / auf', 'يكون في', 'ist gewesen', 'Ich **bin beim** Friseur.', 'أنا عند الحلّاق.'],
      ['zurückkommen aus / von', 'يرجع من', 'ist zurückgekommen', 'Er **kommt** gerade **vom** Sport **zurück**.', 'يرجع الآن من الرياضة.'],
      ['bleiben in / bei', 'يبقى في', 'ist geblieben', 'Heute **bleibe** ich **zu Hause**.', 'اليوم أبقى في البيت.'],
      ['abholen von', 'يأخذ من', 'hat abgeholt', 'Ich **hole** dich **vom** Bahnhof **ab**.', 'آخذك من المحطة.']
    ],
    a2: [
      ['ankommen in', 'يصل إلى', 'ist angekommen', 'Der Zug **kommt** um 9 Uhr **in** Köln **an**.', 'يصل القطار إلى كولونيا الساعة التاسعة.'],
      ['abfahren von', 'يغادر من', 'ist abgefahren', 'Der Bus **fährt vom** Bahnhof **ab**.', 'يغادر الباص من المحطة.'],
      ['einsteigen in', 'يركب', 'ist eingestiegen', 'Ich **steige in** die U-Bahn **ein**.', 'أركب المترو.'],
      ['aussteigen aus', 'ينزل من', 'ist ausgestiegen', 'Wir **steigen aus** dem Bus **aus**.', 'ننزل من الباص.'],
      ['umsteigen in', 'يغيّر إلى', 'ist umgestiegen', 'In Hannover **steigen** Sie **in** den ICE **um**.', 'في هانوفر غيّر إلى قطار ICE.'],
      ['einziehen in', 'يسكن في (ينتقل إلى)', 'ist eingezogen', 'Wir **ziehen in** eine neue Wohnung **ein**.', 'ننتقل إلى شقة جديدة.'],
      ['ausziehen aus', 'يخرج من السكن', 'ist ausgezogen', 'Sie **zieht aus** der WG **aus**.', 'تترك السكن المشترك.'],
      ['übernachten bei / in', 'يبيت عند / في', 'hat übernachtet', 'Wir **übernachten bei** Freunden.', 'نبيت عند أصدقاء.'],
      ['abbiegen in', 'ينعطف إلى', 'ist abgebogen', '**Biegen** Sie **in** die Goethestraße **ab**.', 'انعطف إلى شارع غوته.'],
      ['spazieren gehen durch / an', 'يتنزّه', 'ist spazieren gegangen', 'Wir **gehen durch** den Park **spazieren**.', 'نتنزّه في الحديقة.'],
      ['gehen über', 'يعبر', 'ist gegangen', '**Geh** nicht bei Rot **über** die Straße!', 'لا تعبر الشارع والإشارة حمراء!'],
      ['laufen entlang', 'يمشي على طول', 'ist gelaufen', 'Wir **laufen** den Fluss **entlang**.', 'نمشي على طول النهر.']
    ],
    b1: [
      ['stammen aus', 'ينحدر من', 'stammte (Präteritum)', 'Meine Familie **stammt aus** Assiut.', 'عائلتي تنحدر من أسيوط.'],
      ['auswandern aus / nach', 'يهاجر من / إلى', 'ist ausgewandert', 'Er ist **nach** Kanada **ausgewandert**.', 'هاجر إلى كندا.'],
      ['zurückkehren nach / in', 'يعود إلى', 'ist zurückgekehrt', 'Sie **kehrt nach** Ägypten **zurück**.', 'تعود إلى مصر.'],
      ['flüchten aus / nach', 'يفرّ من / إلى', 'ist geflüchtet', 'Viele **flüchteten aus** dem Krieg.', 'فرّ كثيرون من الحرب.'],
      ['sich befinden in / auf', 'يقع في', 'hat sich befunden', 'Das Büro **befindet sich im** 3. Stock.', 'يقع المكتب في الطابق الثالث.'],
      ['sich verirren in', 'يضلّ الطريق في', 'hat sich verirrt', 'Wir haben **uns im** Wald **verirrt**.', 'ضللنا الطريق في الغابة.'],
      ['sich entfernen von', 'يبتعد عن', 'hat sich entfernt', 'Bitte **entfernen** Sie **sich** nicht **vom** Gepäck.', 'من فضلك لا تبتعد عن الأمتعة.'],
      ['vorbeigehen an', 'يمرّ بـ', 'ist vorbeigegangen', 'Ich **gehe** jeden Tag **an** der Moschee **vorbei**.', 'أمرّ بالمسجد كل يوم.'],
      ['vorbeikommen bei', 'يمرّ على (يزور)', 'ist vorbeigekommen', '**Komm** doch mal **bei** uns **vorbei**!', 'مُرّ علينا مرة!'],
      ['fahren über', 'يسافر عن طريق', 'ist gefahren', 'Wir **fahren über** Frankfurt nach München.', 'نسافر إلى ميونخ عن طريق فرانكفورت.'],
      ['herumgehen um', 'يمشي حول', 'ist herumgegangen', 'Wir **gehen um** den See **herum**.', 'نمشي حول البحيرة.'],
      ['überqueren', 'يعبر', 'hat überquert', 'Er **überquert** die Straße.', 'يعبر الشارع.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['in + Dat. / Akk.', 'في / إلى داخل', 'Ich bin **im** Büro. – Ich gehe **ins** Büro.', 'أنا في المكتب. – أذهب إلى المكتب.', '', 'Wo? Dat. / Wohin? Akk.'],
    ['an + Dat. / Akk.', 'على (الماء، الحافة)', 'Wir sind **am** See. – Wir fahren **an den** See.', 'نحن على البحيرة. – نذهب إلى البحيرة.', '', 'Wo? Dat. / Wohin? Akk.'],
    ['auf + Dat. / Akk.', 'على / في (مكان مفتوح)', 'Ich bin **auf dem** Markt. – Ich gehe **auf den** Markt.', 'أنا في السوق. – أذهب إلى السوق.', '', 'Wo? Dat. / Wohin? Akk.'],
    ['bei + Dat.', 'عند', 'Ich bin **beim** Zahnarzt.', 'أنا عند طبيب الأسنان.', '', 'Wo?'],
    ['zu + Dat.', 'إلى (شخص / مؤسسة)', 'Ich gehe **zur** Polizei.', 'أذهب إلى الشرطة.', '', 'Wohin?'],
    ['nach', 'إلى (مدينة / بلد / اتجاه)', 'Wir fahren **nach** Bremen. **Nach** links!', 'نسافر إلى بريمن. إلى اليسار!', '', 'Wohin?'],
    ['aus + Dat.', 'من (داخل / بلد)', 'Sie kommt **aus dem** Haus / **aus** Syrien.', 'تخرج من البيت / هي من سوريا.', '', 'Woher?'],
    ['von + Dat.', 'من (شخص / مكان)', 'Ich komme **vom** Arzt / **von** meiner Tante.', 'أرجع من الطبيب / من عند خالتي.', '', 'Woher?'],
    ['durch + Akk.', 'عبر / من خلال', 'Wir gehen **durch den** Wald.', 'نمشي عبر الغابة.', '', ''],
    ['entlang + Akk. (nachgestellt)', 'على طول', 'Gehen Sie die Straße **entlang**.', 'امشِ على طول الشارع.', '', 'يأتي بعد الاسم.'],
    ['gegenüber + Dat.', 'مقابل', 'Das Café ist **gegenüber dem** Rathaus.', 'المقهى مقابل البلدية.', '', 'أيضًا: gegenüber vom Rathaus.'],
    ['um … herum + Akk.', 'حول', 'Wir laufen **um den** Platz **herum**.', 'نجري حول الميدان.', '', ''],
    ['bis zu + Dat.', 'حتى', 'Gehen Sie **bis zur** Kreuzung.', 'امشِ حتى التقاطع.', '', 'مع المدن: bis Berlin.'],
    ['ab + Dat.', 'ابتداءً من', 'Der Zug fährt **ab** Hauptbahnhof.', 'يبدأ القطار من المحطة الرئيسية.', '', ''],
    ['über + Akk.', 'فوق / عبر / عن طريق', 'Wir fahren **über die** Brücke / **über** Hamburg.', 'نعبر الجسر / نسافر عن طريق هامبورغ.', '', ''],
    ['innerhalb / außerhalb + Gen.', 'داخل / خارج', '**Außerhalb der** Stadt ist es ruhig.', 'خارج المدينة الجو هادئ.', '', 'B1'],
    ['oberhalb / unterhalb + Gen.', 'أعلى / أسفل', 'Das Dorf liegt **oberhalb des** Sees.', 'تقع القرية أعلى البحيرة.', '', 'B1'],
    ['in der Nähe + Gen. / von', 'بالقرب من', 'Ich wohne **in der Nähe vom** Bahnhof.', 'أسكن بالقرب من المحطة.', '', '']
  ],
  praepHinweis: 'احفظ الأماكن في مجموعات: Kino ← in، Arzt ← zu / bei، Kairo ← nach / in، Meer ← an، Markt ← auf.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Woher? Wo? Wohin?', ar: 'اختر حرف الجرّ المناسب', niveau: 'A2', items: [
      { s: 'Ich bin heute ___ Arzt.', o: ['beim', 'zum', 'vom'], a: 0, w: 'Wo? ← beim.' },
      { s: 'Morgen gehe ich ___ Arzt.', o: ['zum', 'beim', 'nach'], a: 0, w: 'Wohin? ← zum.' },
      { s: 'Ich komme gerade ___ Arzt.', o: ['vom', 'aus dem', 'beim'], a: 0, w: 'Woher? (شخص) ← vom.' },
      { s: 'Wir fahren im Sommer ___ Italien.', o: ['nach', 'in', 'zu'], a: 0, w: 'بلد بدون أداة ← nach.' },
      { s: 'Mein Kollege kommt ___ Syrien.', o: ['aus', 'von', 'nach'], a: 0, w: 'بلد ← aus.' },
      { s: 'Ich gehe jetzt ___ Hause.', o: ['nach', 'zu', 'in'], a: 0, w: 'nach Hause.' },
      { s: 'Ich bin den ganzen Tag ___ Hause.', o: ['zu', 'nach', 'bei'], a: 0, w: 'zu Hause.' },
      { s: 'Sie kommt ___ der Schweiz.', o: ['aus', 'von', 'nach'], a: 0, w: 'بلد ← aus der.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'zum, zur, beim, vom', ar: 'اكتب الاختصار الصحيح', niveau: 'A2', items: [
      { s: 'Ich gehe ___ Post. (zu + die)', a: ['zur'], w: 'zu der ← zur.' },
      { s: 'Wir fahren ___ Bahnhof. (zu + der)', a: ['zum'], w: 'zu dem ← zum.' },
      { s: 'Er ist ___ Friseur. (bei + der)', a: ['beim'], w: 'bei dem ← beim.' },
      { s: 'Sie kommt ___ Sport. (von + der)', a: ['vom'], w: 'von dem ← vom.' },
      { s: 'Ich bringe das Kind ___ Schule. (zu + die)', a: ['zur'], w: 'zu der ← zur.' },
      { s: 'Ich hole dich ___ Flughafen ab. (von + der)', a: ['vom'], w: 'von dem ← vom.' },
      { s: 'Wir essen heute ___ Italiener. (bei + der)', a: ['beim'], w: 'bei dem ← beim.' },
      { s: 'Gehen Sie bis ___ Ampel. (zu + die)', a: ['zur'], w: 'bis zur.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'nach oder in die / in den?', ar: 'صنّف البلاد: هل نقول nach أم in + أداة؟', niveau: 'A2',
      gruppen: ['nach …', 'in die / in den …'], items: [
      { s: '*Ägypten*', a: 0, w: 'nach Ägypten.' },
      { s: '*Türkei*', a: 1, w: 'in die Türkei.' },
      { s: '*Deutschland*', a: 0, w: 'nach Deutschland.' },
      { s: '*Schweiz*', a: 1, w: 'in die Schweiz.' },
      { s: '*Marokko*', a: 0, w: 'nach Marokko.' },
      { s: '*USA*', a: 1, w: 'in die USA.' },
      { s: '*Irak*', a: 1, w: 'in den Irak.' },
      { s: '*Syrien*', a: 0, w: 'nach Syrien.' },
      { s: '*Libanon*', a: 1, w: 'in den Libanon.' },
      { s: '*Tunesien*', a: 0, w: 'nach Tunesien.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'in, an oder auf?', ar: 'اختر الحرف المناسب للمكان', niveau: 'A2', items: [
      { s: 'Wir machen Urlaub ___ Meer.', o: ['am', 'im', 'auf dem'], a: 0, w: 'الماء ← an.' },
      { s: 'Ich kaufe Obst ___ Markt.', o: ['auf dem', 'im', 'am'], a: 0, w: 'مكان مفتوح ← auf.' },
      { s: 'Die Kinder spielen ___ Garten.', o: ['im', 'am', 'auf dem'], a: 0, w: 'مكان له حدود ← in.' },
      { s: 'Wir waren gestern ___ einer Hochzeit.', o: ['auf', 'in', 'an'], a: 0, w: 'حفلة ← auf.' },
      { s: 'Wir fahren am Wochenende ___ Land.', o: ['aufs', 'ins', 'ans'], a: 0, w: 'aufs Land.' },
      { s: 'Ich warte ___ Haltestelle.', o: ['an der', 'auf der', 'in der'], a: 0, w: 'Haltestelle ← an.' },
      { s: 'Er arbeitet ___ Krankenhaus.', o: ['im', 'am', 'beim'], a: 0, w: 'مبنى ← in.' },
      { s: 'Ich muss ___ Ausländerbehörde.', o: ['zur', 'nach der', 'in der'], a: 0, w: 'مؤسسة + Wohin? ← zur.' }
    ] },
    { id: 'u5', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'A2', items: [
      { w: ['Ich', 'fahre', 'morgen', 'nach', 'Berlin'], p: '.', alt: [['Morgen', 'fahre', 'ich', 'nach', 'Berlin']], ar: 'غدًا أسافر إلى برلين.', g: 'nach + مدينة.' },
      { w: ['Wir', 'gehen', 'heute', 'zu', 'meiner', 'Tante'], p: '.', alt: [['Heute', 'gehen', 'wir', 'zu', 'meiner', 'Tante']], ar: 'اليوم نذهب إلى خالتي.', g: 'zu + شخص.' },
      { w: ['Woher', 'kommen', 'Sie'], p: '?', alt: [], ar: 'من أين أنت؟', g: 'Woher?' },
      { w: ['Er', 'kommt', 'gerade', 'aus', 'dem', 'Büro'], p: '.', alt: [], ar: 'يخرج الآن من المكتب.', g: 'aus + Dativ.' },
      { w: ['Gehen', 'Sie', 'die', 'Straße', 'entlang'], p: '!', alt: [], ar: 'امشِ على طول الشارع!', g: 'entlang بعد الاسم.' },
      { w: ['Die', 'Bank', 'ist', 'gegenüber', 'dem', 'Bahnhof'], p: '.', alt: [], ar: 'البنك مقابل المحطة.', g: 'gegenüber + Dativ.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A2', items: [
      { s: 'Ich gehe heute zu Hause, weil ich müde bin.', f: 3, k: 'nach', w: 'Wohin? ← nach Hause.' },
      { s: 'Morgen fliegen wir in Ägypten.', f: 3, k: 'nach', w: 'بلد بدون أداة ← nach.' },
      { s: 'Mein Bruder wohnt noch bei Kairo, aber ich wohne in Hannover.', f: 4, k: 'in', w: 'مدينة ← in.' },
      { s: 'Er kommt erst um 18 Uhr aus der Arbeit nach Hause.', f: 6, k: 'von', w: 'von der Arbeit.' },
      { s: 'Ich wohne bei meinen Eltern, aber morgen ziehe ich nach eine eigene Wohnung.', f: 9, k: 'in', w: 'مبنى ← in + Akkusativ.' },
      { s: 'Sie kommt von der Türkei und lebt seit zehn Jahren hier.', f: 2, k: 'aus', w: 'بلد ← aus.' },
      { s: 'Gehen Sie durch dem Park und dann rechts.', f: 3, k: 'den', w: 'durch + Akkusativ.' },
      { s: 'Die Apotheke ist gegenüber die Post.', f: 4, k: 'der', w: 'gegenüber + Dativ.' }
    ] },
    { id: 'u7', typ: 'luecke', titel: 'Woher kommst du?', ar: 'اكتب aus أو von', niveau: 'A2', items: [
      { s: 'Ich komme ___ dem Kino.', a: ['aus'], w: 'مبنى ← aus.' },
      { s: 'Ich komme ___ meiner Freundin.', a: ['von'], w: 'شخص ← von.' },
      { s: 'Sie kommt ___ Marokko.', a: ['aus'], w: 'بلد ← aus.' },
      { s: 'Wir kommen gerade ___ Strand.', a: ['vom'], w: 'الماء / الحافة ← vom.' },
      { s: 'Er kommt ___ der Küche.', a: ['aus'], w: 'غرفة ← aus.' },
      { s: 'Ich komme ___ der Arbeit.', a: ['von'], w: 'von der Arbeit.' },
      { s: 'Das Paket kommt ___ Amazon.', a: ['von'], w: 'شركة ← von.' },
      { s: 'Ich komme ___ Markt.', a: ['vom'], w: 'مكان مفتوح ← vom.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Den Weg beschreiben', ar: 'وصف الطريق', niveau: 'A2–B1', items: [
      { s: 'Gehen Sie ___ den Park, das ist kürzer.', o: ['durch', 'entlang', 'gegenüber'], a: 0, w: 'عبر ← durch.' },
      { s: 'Gehen Sie die Hauptstraße ___.', o: ['entlang', 'durch', 'um'], a: 0, w: 'على طول ← entlang.' },
      { s: 'Das Hotel ist ___ dem Bahnhof.', o: ['gegenüber', 'durch', 'entlang'], a: 0, w: 'مقابل ← gegenüber.' },
      { s: 'Fahren Sie ___ zur nächsten Kreuzung.', o: ['bis', 'ab', 'durch'], a: 0, w: 'حتى ← bis zur.' },
      { s: 'Wir laufen einmal ___ den See herum.', o: ['um', 'durch', 'über'], a: 0, w: 'حول ← um … herum.' },
      { s: 'Gehen Sie ___ die Brücke und dann links.', o: ['über', 'unter', 'gegenüber'], a: 0, w: 'فوق / عبر ← über.' },
      { s: 'Der Bus fährt ___ Hauptbahnhof um 8:10 Uhr.', o: ['ab', 'bis', 'um'], a: 0, w: 'ابتداءً من ← ab.' },
      { s: '___ der Stadt gibt es viele Felder.', o: ['Außerhalb', 'Entlang', 'Gegenüber'], a: 0, w: 'خارج ← außerhalb + Genitiv.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Ein Tag voller Wege', ar: 'يوم مليء بالمشاوير', niveau: 'A2', stimme: 'w',
      saetze: [
        'Morgens bringe ich meine Tochter **in den** Kindergarten.',
        'Dann fahre ich **zur** Arbeit, ich arbeite **bei** einer Reinigungsfirma.',
        'In der Mittagspause gehe ich schnell **zur** Apotheke **gegenüber** der Firma.',
        'Um 15 Uhr hole ich meine Tochter **vom** Kindergarten ab.',
        'Zusammen gehen wir **auf den** Spielplatz **im** Park.',
        'Danach kaufen wir **beim** Bäcker Brot und gehen **nach** Hause.',
        'Abends telefoniere ich mit meiner Mutter, sie wohnt noch **in** Alexandria.',
        'Im Sommer fliegen wir **nach** Ägypten und bleiben vier Wochen **bei** ihr.'
      ],
      fragen: [
        { s: 'Wo arbeitet die Frau?', o: ['bei einer Reinigungsfirma', 'im Kindergarten', 'in einer Apotheke'], a: 0, w: 'ich arbeite bei einer Reinigungsfirma.' },
        { s: 'Wo ist die Apotheke?', o: ['gegenüber der Firma', 'im Park', 'neben dem Kindergarten'], a: 0, w: 'zur Apotheke gegenüber der Firma.' },
        { s: 'Wohin gehen Mutter und Tochter am Nachmittag?', o: ['auf den Spielplatz', 'zum Arzt', 'ins Kino'], a: 0, w: 'gehen wir auf den Spielplatz im Park.' },
        { s: 'Wo wohnt die Mutter der Frau?', o: ['in Alexandria', 'in Kairo', 'in Hannover'], a: 0, w: 'sie wohnt noch in Alexandria.' }
      ] },
    { id: 'h2', titel: 'Entschuldigung, wie komme ich zum Rathaus?', ar: 'من فضلك، كيف أصل إلى البلدية؟', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        'Entschuldigung, ich suche das Rathaus. Ich komme gerade **aus** dem Hotel und kenne mich hier nicht aus.',
        'Das ist nicht weit. Gehen Sie zuerst die Bahnhofstraße **entlang**.',
        'Dann gehen Sie **durch** den kleinen Park.',
        'Am Ende des Parks gehen Sie **über** die Brücke.',
        'Danach gehen Sie **bis zur** Ampel und biegen links ab.',
        'Das Rathaus ist dann direkt **gegenüber** der Kirche.',
        'Sie können auch **um** den Park **herum** gehen, aber das dauert länger.',
        'Vielen Dank! Und gibt es **in der** Nähe ein Café? – Ja, **neben** dem Rathaus.'
      ],
      fragen: [
        { s: 'Woher kommt der Mann?', o: ['aus dem Hotel', 'aus dem Park', 'vom Bahnhof'], a: 0, w: 'Ich komme gerade aus dem Hotel.' },
        { s: 'Was muss er nach dem Park machen?', o: ['über die Brücke gehen', 'rechts abbiegen', 'den Bus nehmen'], a: 0, w: 'gehen Sie über die Brücke.' },
        { s: 'Wo ist das Rathaus?', o: ['gegenüber der Kirche', 'neben dem Bahnhof', 'im Park'], a: 0, w: 'direkt gegenüber der Kirche.' },
        { s: 'Wo ist ein Café?', o: ['neben dem Rathaus', 'im Hotel', 'an der Ampel'], a: 0, w: 'Ja, neben dem Rathaus.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich gehe heute Abend ___ Kino.', o: ['ins', 'im', 'zum'], a: 0, w: 'Wohin? ← ins.' },
    { typ: 'mc', s: 'Sie ist ___ Zahnarzt.', o: ['beim', 'zum', 'im'], a: 0, w: 'Wo? ← beim.' },
    { typ: 'mc', s: 'Wir fahren ___ Frankfurt.', o: ['nach', 'in', 'zu'], a: 0, w: 'مدينة ← nach.' },
    { typ: 'mc', s: 'Er kommt ___ dem Libanon.', o: ['aus', 'von', 'vom'], a: 0, w: 'بلد ← aus.' },
    { typ: 'mc', s: 'Ich fliege ___ die USA.', o: ['in', 'nach', 'zu'], a: 0, w: 'بلد مع أداة ← in die.' },
    { typ: 'mc', s: 'Kommst du heute Abend ___ mir?', o: ['zu', 'nach', 'bei'], a: 0, w: 'شخص + Wohin? ← zu.' },
    { typ: 'mc', s: 'Ich habe am Wochenende ___ meinen Eltern übernachtet.', o: ['bei', 'zu', 'von'], a: 0, w: 'Wo? شخص ← bei.' },
    { typ: 'mc', s: 'Wir verbringen den Tag ___ Strand.', o: ['am', 'auf dem', 'im'], a: 0, w: 'الحافة ← am.' },
    { typ: 'mc', s: 'Ich komme gerade ___ meiner Tante.', o: ['von', 'aus', 'zu'], a: 0, w: 'شخص + Woher? ← von.' },
    { typ: 'mc', s: 'Gehen Sie den Fluss ___.', o: ['entlang', 'durch', 'gegenüber'], a: 0, w: 'entlang.' },
    { typ: 'mc', s: 'Die Schule ist ___ der Moschee.', o: ['gegenüber', 'durch', 'entlang'], a: 0, w: 'gegenüber + Dativ.' },
    { typ: 'mc', s: 'Ich bin müde, ich gehe ___.', o: ['nach Hause', 'zu Hause', 'im Haus'], a: 0, w: 'nach Hause.' },
    { typ: 'luecke', s: 'Ich gehe ___ Bäcker. (zu + der)', a: ['zum'], w: 'zum.' },
    { typ: 'luecke', s: 'Wir wohnen ___ Hamburg.', a: ['in'], w: 'Wo? مدينة ← in.' },
    { typ: 'luecke', s: 'Sie fährt ___ Hause.', a: ['nach'], w: 'nach Hause.' },
    { typ: 'luecke', s: 'Er kommt ___ Ägypten.', a: ['aus'], w: 'aus.' },
    { typ: 'luecke', s: 'Ich bin heute ___ Hause.', a: ['zu'], w: 'zu Hause.' },
    { typ: 'luecke', s: 'Der Ball fliegt ___ das Fenster. (عبر)', a: ['durch'], w: 'durch + Akkusativ.' },
    { typ: 'luecke', s: 'Ich hole dich ___ Bahnhof ab. (von + der)', a: ['vom'], w: 'vom.' },
    { typ: 'luecke', s: 'Wir gehen auf ___ Markt. (der)', a: ['den'], w: 'Wohin? ← auf den Markt.' }
  ]
};
