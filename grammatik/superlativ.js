/* Grammatiktrainer – Modul Superlativ (B1, Einheit 39)
   am + -(e)sten, der/die/das + -(e)ste, Umlaut, unregelmäßig, Endungen, einer der …, spätestens/höchstens, Elativ (B2) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['superlativ'] = {
  id: 'superlativ', titel: 'Superlativ', ar: 'صيغة التفضيل العليا', niveau: 'B1',
  intro: 'Superlativ هو الدرجة الأعلى: الأسرع، الأكبر، الأفضل. له شكلان: am schnellsten (بعد الفعل) و der schnellste Läufer (قبل الاسم). نضيف sten أو esten إلى الصفة، والصفات التي تأخذ Umlaut في Komparativ تأخذه هنا أيضًا.',
  tabVerben: ['🏆', 'الصفات'],
  tabPraep: ['💬', 'تعبيرات يومية'],
  verbenTitel: 'Adjektive mit Superlativ',
  verbenAr: 'صفات مهمة وصيغة Superlativ منها',
  verbenText: 'في العمود الثالث صيغة Superlativ مع am.',
  verbenSuche: 'Adjektiv suchen … · ابحث عن صفة',
  praepTitel: 'Superlativ im Alltag',
  praepAr: 'تعبيرات شائعة جدًا في الكلام اليومي',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. صيغ Superlativ بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Die drei Stufen', ar: 'الدرجات الثلاث', svg: 'superlativ',
      text: 'على المنصّة: schnell هي الصفة العادية، و schneller للمقارنة بين اثنين، و am schnellsten للأعلى بين الجميع. لا نقول أبدًا am meisten schnell.',
      bsp: [['Ali ist **schnell**.', 'علي سريع.'],
            ['Omar ist **schneller** als Ali.', 'عمر أسرع من علي.'],
            ['Karim ist **am schnellsten**.', 'كريم هو الأسرع.']] },
    { titel: 'am + -sten', ar: 'الشكل مع am', svg: '',
      text: 'بعد الفعل sein أو مع أفعال أخرى نستخدم am والصفة مع النهاية sten. هذا الشكل لا يتغيّر أبدًا.',
      bsp: [['Im Juli ist es **am schönsten**.', 'في يوليو يكون الجو أجمل ما يكون.'],
            ['Wer singt **am lautesten**?', 'من يغنّي بأعلى صوت؟'],
            ['Mit dem Zug fahre ich **am billigsten**.', 'بالقطار أسافر بأرخص سعر.']] },
    { titel: '-esten', ar: 'متى نضيف e؟', svg: '',
      text: 'إذا انتهت الصفة بـ d أو t أو s أو ß أو sch أو x أو z نضيف esten، حتى يسهل النطق. استثناء: groß ← am größten.',
      bsp: [['alt ← am **ältesten**', 'الأكبر سنًّا'],
            ['heiß ← am **heißesten**', 'الأشد حرارة'],
            ['kurz ← am **kürzesten**', 'الأقصر']] },
    { titel: 'Umlaut und unregelmäßige Formen', ar: 'Umlaut والصيغ الشاذة', svg: '',
      text: 'الصفات التي تأخذ Umlaut في Komparativ تأخذه هنا أيضًا: jung ← am jüngsten. والصيغ الشاذة يجب حفظها: gut ← am besten، viel ← am meisten، gern ← am liebsten، hoch ← am höchsten، nah ← am nächsten.',
      bsp: [['Welches Handy ist **am besten**?', 'أيّ هاتف هو الأفضل؟'],
            ['Ich esse **am liebsten** Koshari.', 'أكثر أكلة أحبها هي الكشري.'],
            ['Wer hat **am meisten** gelernt?', 'من ذاكر أكثر من الجميع؟']] },
    { titel: 'Vor dem Nomen: der, die, das + -ste', ar: 'قبل الاسم', svg: '',
      text: 'قبل الاسم نستخدم الأداة المعرّفة، والصفة تأخذ نهاية ste ثم نهاية الصفة العادية: der schnellste Zug، mit dem schnellsten Zug، die schnellsten Züge.',
      bsp: [['Der Nil ist [m:der längste] Fluss in Afrika.', 'النيل هو أطول نهر في أفريقيا.'],
            ['Wir nehmen [m:den schnellsten] Weg.', 'نأخذ أسرع طريق.'],
            ['Sie wohnt in [n:dem höchsten] Haus der Stadt.', 'هي تسكن في أعلى بيت في المدينة.']] },
    { titel: 'mein bester Freund, die Beste', ar: 'مع أدوات الملكية وبدون اسم', svg: '',
      text: 'مع mein و dein … تأخذ الصفة نهاية الصفة بعد ein: mein bester Freund، meine beste Freundin. وإذا كان الاسم معروفًا يمكن أن نحذفه: Sie ist die Beste.',
      bsp: [['Das ist [m:mein bester] Freund.', 'هذا أعز أصدقائي.'],
            ['Von allen Kuchen ist dieser **der beste**.', 'من بين كل الكعكات هذه هي الأفضل.'],
            ['Das **Wichtigste** ist die Gesundheit.', 'أهم شيء هو الصحة.']] },
    { titel: 'einer der …', ar: 'واحد من أكثر …', svg: '',
      text: 'لنقول «واحد من أجمل …» نستخدم einer أو eine أو eines ثم der ثم Superlativ ثم الاسم في الجمع. والصفة هنا تأخذ en.',
      bsp: [['Assuan ist **eine der heißesten** Städte Ägyptens.', 'أسوان واحدة من أشد مدن مصر حرارة.'],
            ['Er ist **einer der besten** Ärzte hier.', 'هو واحد من أفضل الأطباء هنا.'],
            ['Die Pyramiden gehören **zu den berühmtesten** Bauwerken der Welt.', 'الأهرامات من أشهر المباني في العالم.']] },
    { titel: 'spätestens, höchstens … und sehr stark (B2)', ar: 'تعبيرات خاصة', svg: '',
      text: 'من Superlativ نصنع ظروفًا مهمة: spätestens، frühestens، höchstens، mindestens، meistens. وللتعبير عن درجة عالية جدًا بدون مقارنة نستخدم في المستوى B2: äußerst أو höchst أو aufs Herzlichste.',
      bsp: [['Bitte zahlen Sie **spätestens** am Freitag.', 'من فضلك ادفع يوم الجمعة على أقصى تقدير.'],
            ['Ich arbeite **mindestens** acht Stunden am Tag.', 'أعمل ثماني ساعات يوميًا على الأقل.'],
            ['Das ist ein **äußerst** interessantes Buch.', 'هذا كتاب مثير للاهتمام للغاية.']] }
  ],

  tabellen: [
    { titel: 'Regelmäßig', ar: 'الصيغ المنتظمة',
      kopf: ['Positiv', 'Komparativ', 'Superlativ (am)', 'Superlativ (vor dem Nomen)'],
      zeilen: [['schnell', 'schneller', 'am schnell**sten**', 'der schnell**ste** Zug'], ['billig', 'billiger', 'am billig**sten**', 'das billig**ste** Hotel'], ['schön', 'schöner', 'am schön**sten**', 'die schön**ste** Stadt'], ['klein', 'kleiner', 'am klein**sten**', 'das klein**ste** Zimmer'], ['langsam', 'langsamer', 'am langsam**sten**', 'der langsam**ste** Bus'], ['teuer', 'teurer', 'am teuer**sten**', 'das teuer**ste** Auto'], ['dunkel', 'dunkler', 'am dunkel**sten**', 'die dunkel**ste** Nacht']] },
    { titel: 'Mit -esten', ar: 'مع e إضافية',
      kopf: ['Positiv', 'Superlativ (am)', 'vor dem Nomen'],
      zeilen: [['alt', 'am ält**esten**', 'der ält**este** Sohn'], ['heiß', 'am heiß**esten**', 'der heiß**este** Tag'], ['kurz', 'am kürz**esten**', 'der kürz**este** Weg'], ['laut', 'am laut**esten**', 'die laut**este** Straße'], ['interessant', 'am interessant**esten**', 'das interessant**este** Buch'], ['hübsch', 'am hübsch**esten**', 'das hübsch**este** Kleid'], ['süß', 'am süß**esten**', 'die süß**este** Mango'], ['gesund', 'am gesünd**esten**', 'das gesünd**este** Essen'], ['groß (Ausnahme!)', 'am größ**ten**', 'die größ**te** Stadt']] },
    { titel: 'Unregelmäßig', ar: 'صيغ يجب حفظها',
      kopf: ['Positiv', 'Komparativ', 'Superlativ'],
      zeilen: [['gut', 'besser', 'am **besten** / der **beste**'], ['viel', 'mehr', 'am **meisten** / die **meisten**'], ['gern', 'lieber', 'am **liebsten** / der **liebste**'], ['hoch', 'höher', 'am **höchsten** / der **höchste**'], ['nah', 'näher', 'am **nächsten** / der **nächste**'], ['wenig', 'weniger', 'am **wenigsten** / die **wenigsten**']] },
    { titel: 'Endungen vor dem Nomen', ar: 'نهايات الصفة',
      kopf: ['', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nominativ', '[m:der] best**e** Freund', '[f:die] best**e** Freundin', '[n:das] best**e** Kind', '[p:die] best**en** Freunde'], ['Akkusativ', '[m:den] best**en** Freund', '[f:die] best**e** Freundin', '[n:das] best**e** Kind', '[p:die] best**en** Freunde'], ['Dativ', '[m:dem] best**en** Freund', '[f:der] best**en** Freundin', '[n:dem] best**en** Kind', '[p:den] best**en** Freunden'], ['mit mein', '[m:mein] best**er** Freund', '[f:meine] best**e** Freundin', '[n:mein] best**es** Kind', '[p:meine] best**en** Freunde']] }
  ],

  // [Adjektiv, Arabisch, Superlativ, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['groß', 'كبير', 'am größten', 'Die Cheops-Pyramide ist **am größten**.', 'هرم خوفو هو الأكبر.'],
      ['klein', 'صغير', 'am kleinsten', 'Das Baby ist **am kleinsten**.', 'الرضيع هو الأصغر.'],
      ['alt', 'كبير السن / قديم', 'am ältesten', 'Mein Opa ist **am ältesten**.', 'جدّي هو الأكبر سنًّا.'],
      ['jung', 'صغير السن', 'am jüngsten', 'Meine Schwester ist **am jüngsten**.', 'أختي هي الأصغر.'],
      ['gut', 'جيد', 'am besten', 'Mama kocht **am besten**.', 'أمي تطبخ أفضل من الجميع.'],
      ['viel', 'كثير', 'am meisten', 'Wer arbeitet **am meisten**?', 'من يعمل أكثر من الجميع؟'],
      ['gern', 'بحب', 'am liebsten', 'Ich trinke **am liebsten** Tee.', 'أكثر شيء أحب شربه الشاي.'],
      ['teuer', 'غالٍ', 'am teuersten', 'Das Taxi ist **am teuersten**.', 'التاكسي هو الأغلى.'],
      ['billig', 'رخيص', 'am billigsten', 'Der Bus ist **am billigsten**.', 'الباص هو الأرخص.'],
      ['schnell', 'سريع', 'am schnellsten', 'Das Flugzeug ist **am schnellsten**.', 'الطائرة هي الأسرع.'],
      ['lang', 'طويل', 'am längsten', 'Im Juni sind die Tage **am längsten**.', 'في يونيو تكون الأيام الأطول.'],
      ['kurz', 'قصير', 'am kürzesten', 'Dieser Weg ist **am kürzesten**.', 'هذا الطريق هو الأقصر.'],
      ['warm', 'دافئ', 'am wärmsten', 'Im Juli ist es **am wärmsten**.', 'في يوليو يكون الجو الأدفأ.'],
      ['kalt', 'بارد', 'am kältesten', 'Im Januar ist es **am kältesten**.', 'في يناير يكون الجو الأبرد.'],
      ['schön', 'جميل', 'am schönsten', 'Am Meer ist es **am schönsten**.', 'عند البحر يكون أجمل.'],
      ['nah', 'قريب', 'am nächsten', 'Die Apotheke ist **am nächsten**.', 'الصيدلية هي الأقرب.']
    ],
    a2: [
      ['hoch', 'عالٍ', 'am höchsten', 'Der Fernsehturm ist **am höchsten**.', 'برج التلفزيون هو الأعلى.'],
      ['heiß', 'حارّ', 'am heißesten', 'In Assuan ist es **am heißesten**.', 'في أسوان يكون الجو الأشد حرارة.'],
      ['interessant', 'مثير للاهتمام', 'am interessantesten', 'Die Geschichte war **am interessantesten**.', 'القصة كانت الأمتع.'],
      ['wichtig', 'مهم', 'am wichtigsten', 'Die Familie ist **am wichtigsten**.', 'العائلة هي الأهم.'],
      ['gesund', 'صحي', 'am gesündesten', 'Gemüse ist **am gesündesten**.', 'الخضار هي الأصح.'],
      ['stark', 'قوي', 'am stärksten', 'Wer ist **am stärksten**?', 'من الأقوى؟'],
      ['leicht', 'سهل / خفيف', 'am leichtesten', 'Die erste Aufgabe ist **am leichtesten**.', 'المهمة الأولى هي الأسهل.'],
      ['schwer', 'صعب / ثقيل', 'am schwersten', 'Grammatik finde ich **am schwersten**.', 'أجد القواعد هي الأصعب.'],
      ['bequem', 'مريح', 'am bequemsten', 'Dieses Sofa ist **am bequemsten**.', 'هذه الكنبة هي الأكثر راحة.'],
      ['laut', 'عالٍ / مزعج', 'am lautesten', 'Kairo ist **am lautesten**.', 'القاهرة هي الأكثر ضجيجًا.'],
      ['ruhig', 'هادئ', 'am ruhigsten', 'Nachts ist es **am ruhigsten**.', 'في الليل يكون الجو الأهدأ.'],
      ['sauber', 'نظيف', 'am saubersten', 'Diese Küche ist **am saubersten**.', 'هذا المطبخ هو الأنظف.'],
      ['frisch', 'طازج', 'am frischesten', 'Auf dem Markt ist das Obst **am frischesten**.', 'في السوق تكون الفاكهة الأطزج.'],
      ['spät', 'متأخر', 'am spätesten', 'Wer ist **am spätesten** gekommen?', 'من جاء متأخرًا أكثر من الجميع؟'],
      ['wenig', 'قليل', 'am wenigsten', 'Ich habe **am wenigsten** geschlafen.', 'أنا نمت أقل من الجميع.'],
      ['oft', 'كثيرًا', 'am häufigsten', 'Diesen Fehler macht man **am häufigsten**.', 'هذا الخطأ هو الأكثر تكرارًا.']
    ],
    b1: [
      ['beliebt', 'محبوب', 'am beliebtesten', 'Fußball ist in Ägypten **am beliebtesten**.', 'كرة القدم هي الأكثر شعبية في مصر.'],
      ['bekannt', 'معروف', 'am bekanntesten', 'Die Pyramiden sind **am bekanntesten**.', 'الأهرامات هي الأشهر.'],
      ['berühmt', 'مشهور', 'am berühmtesten', 'Wer ist der **berühmteste** Sänger Ägyptens?', 'من أشهر مطرب في مصر؟'],
      ['erfolgreich', 'ناجح', 'am erfolgreichsten', 'Sie war **am erfolgreichsten** im Kurs.', 'كانت الأنجح في الدورة.'],
      ['modern', 'حديث', 'am modernsten', 'Das neue Krankenhaus ist **am modernsten**.', 'المستشفى الجديد هو الأحدث.'],
      ['gefährlich', 'خطير', 'am gefährlichsten', 'Nachts ist die Straße **am gefährlichsten**.', 'الشارع يكون الأخطر في الليل.'],
      ['praktisch', 'عملي', 'am praktischsten', 'Ein Rucksack ist **am praktischsten**.', 'حقيبة الظهر هي الأكثر عملية.'],
      ['preiswert', 'مناسب السعر', 'am preiswertesten', 'Online ist es oft **am preiswertesten**.', 'غالبًا يكون الشراء عبر الإنترنت الأنسب سعرًا.'],
      ['sicher', 'آمن', 'am sichersten', 'Das Flugzeug ist **am sichersten**.', 'الطائرة هي الأكثر أمانًا.'],
      ['wertvoll', 'ثمين', 'am wertvollsten', 'Zeit ist **am wertvollsten**.', 'الوقت هو الأثمن.'],
      ['effektiv', 'فعّال', 'am effektivsten', 'Jeden Tag ein bisschen lernen ist **am effektivsten**.', 'المذاكرة كل يوم قليلًا هي الأكثر فاعلية.'],
      ['nett', 'لطيف', 'am nettesten', 'Unsere Nachbarin ist **am nettesten**.', 'جارتنا هي الألطف.'],
      ['anstrengend', 'مُرهِق', 'am anstrengendsten', 'Die Nachtschicht ist **am anstrengendsten**.', 'النوبة الليلية هي الأكثر إرهاقًا.'],
      ['dringend', 'عاجل', 'am dringendsten', 'Was ist **am dringendsten**?', 'ما الأكثر إلحاحًا؟']
    ]
  },

  // [Ausdruck, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['am besten', 'الأفضل أن (نصيحة)', '**Am besten** fragst du die Lehrerin.', 'الأفضل أن تسأل المدرّسة.', '', 'Ratschlag'],
    ['am liebsten', 'أكثر ما أحب', 'Was machst du **am liebsten**?', 'ما أكثر شيء تحب أن تفعله؟', '', 'Vorliebe'],
    ['am meisten / am wenigsten', 'أكثر / أقل شيء', 'Was hat dir **am meisten** gefallen?', 'ما الذي أعجبك أكثر شيء؟', '', 'Menge'],
    ['das Wichtigste ist …', 'أهم شيء هو', '**Das Wichtigste** ist die Gesundheit.', 'أهم شيء هو الصحة.', '', 'Meinung'],
    ['das Beste ist …', 'أفضل شيء هو', '**Das Beste** am Urlaub war das Meer.', 'أفضل شيء في الإجازة كان البحر.', '', 'Bewertung'],
    ['mein bester Freund / meine beste Freundin', 'أعز صديق / صديقة', 'Sie ist **meine beste Freundin**.', 'هي أعز صديقاتي.', '', 'Person'],
    ['meistens', 'غالبًا', 'Ich fahre **meistens** mit dem Bus.', 'غالبًا أذهب بالباص.', '', 'Häufigkeit'],
    ['spätestens', 'على أقصى تقدير', 'Ich bin **spätestens** um 8 Uhr da.', 'سأكون هناك في الثامنة على أقصى تقدير.', '', 'Zeit'],
    ['frühestens', 'ليس قبل', 'Der Techniker kommt **frühestens** morgen.', 'الفنّي سيأتي غدًا على أقرب تقدير.', '', 'Zeit'],
    ['mindestens', 'على الأقل', 'Das dauert **mindestens** eine Stunde.', 'هذا يستغرق ساعة على الأقل.', '', 'Menge'],
    ['höchstens', 'على الأكثر', 'Ich habe **höchstens** zehn Minuten Zeit.', 'عندي عشر دقائق على الأكثر.', '', 'Menge'],
    ['so … wie möglich', 'بأكبر قدر ممكن', 'Komm bitte **so schnell wie möglich**!', 'تعال بأسرع ما يمكن من فضلك!', '', 'Wunsch'],
    ['einer / eine / eines der …', 'واحد من أكثر', 'Das ist **eines der schönsten** Länder.', 'هذا واحد من أجمل البلدان.', '', 'B1'],
    ['äußerst / höchst (B2)', 'للغاية', 'Das ist **äußerst** wichtig.', 'هذا مهم للغاية.', '', 'Elativ']
  ],
  praepHinweis: 'am besten في أول الجملة تعني نصيحة: Am besten nimmst du ein Taxi.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'am …sten', ar: 'اختر صيغة Superlativ', niveau: 'B1', items: [
      { s: 'Wer läuft am ___? (schnell)', o: ['schnellsten', 'schnellesten', 'schneller'], a: 0, w: 'schnell ← am schnellsten.' },
      { s: 'Im Juli ist es am ___. (heiß)', o: ['heißesten', 'heißsten', 'heißten'], a: 0, w: 'nach ß ← -esten.' },
      { s: 'Mein Opa ist am ___. (alt)', o: ['ältesten', 'altesten', 'ältsten'], a: 0, w: 'Umlaut + -esten.' },
      { s: 'Ich esse am ___ Koshari. (gern)', o: ['liebsten', 'gernsten', 'meisten'], a: 0, w: 'gern ← am liebsten.' },
      { s: 'Welches Handy ist am ___? (gut)', o: ['besten', 'gutesten', 'bessersten'], a: 0, w: 'gut ← am besten.' },
      { s: 'Der Fernsehturm ist am ___. (hoch)', o: ['höchsten', 'hochsten', 'hohesten'], a: 0, w: 'hoch ← am höchsten.' },
      { s: 'Wer hat am ___ gearbeitet? (viel)', o: ['meisten', 'vielsten', 'mehrsten'], a: 0, w: 'viel ← am meisten.' },
      { s: 'Der Weg durch den Park ist am ___. (kurz)', o: ['kürzesten', 'kurzesten', 'kürzsten'], a: 0, w: 'Umlaut + -esten.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Superlativ vor dem Nomen', ar: 'اكتب الصفة مع النهاية', niveau: 'B1', items: [
      { s: 'Der Nil ist der ___ Fluss in Afrika. (lang)', a: ['längste'], w: 'der + -ste.' },
      { s: 'Kairo ist die ___ Stadt Ägyptens. (groß)', a: ['größte'], w: 'die + -te.' },
      { s: 'Das ist mein ___ Freund. (gut)', a: ['bester'], w: 'mein + -er.' },
      { s: 'Wir nehmen den ___ Zug. (schnell)', a: ['schnellsten'], w: 'Akkusativ maskulin ← -en.' },
      { s: 'Sie hat das ___ Zimmer. (klein)', a: ['kleinste'], w: 'das + -e.' },
      { s: 'Der Frühling ist die ___ Jahreszeit. (schön)', a: ['schönste'], w: 'die + -e.' },
      { s: 'Er wohnt im ___ Haus der Straße. (alt)', a: ['ältesten'], w: 'Dativ ← -en.' },
      { s: 'Das ist das ___ Restaurant in der Stadt. (teuer)', a: ['teuerste'], w: 'das + -e.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: '-sten oder -esten?', ar: 'صنّف حسب النهاية', niveau: 'B1',
      gruppen: ['am …sten', 'am …esten'], items: [
      { s: '*klein*', a: 0, w: 'am kleinsten.' },
      { s: '*alt*', a: 1, w: 'am ältesten.' },
      { s: '*schön*', a: 0, w: 'am schönsten.' },
      { s: '*heiß*', a: 1, w: 'am heißesten.' },
      { s: '*billig*', a: 0, w: 'am billigsten.' },
      { s: '*kurz*', a: 1, w: 'am kürzesten.' },
      { s: '*schnell*', a: 0, w: 'am schnellsten.' },
      { s: '*laut*', a: 1, w: 'am lautesten.' },
      { s: '*jung*', a: 0, w: 'am jüngsten.' },
      { s: '*interessant*', a: 1, w: 'am interessantesten.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'Komparativ oder Superlativ?', ar: 'المقارنة أم التفضيل الأعلى؟', niveau: 'B1', items: [
      { s: 'Ali ist groß, Omar ist ___, aber Karim ist am größten.', o: ['größer', 'am größten', 'groß'], a: 0, w: 'zwei Personen ← Komparativ.' },
      { s: 'Von allen Schülern spricht Sara ___ Deutsch.', o: ['am besten', 'besser', 'gut'], a: 0, w: 'von allen ← Superlativ.' },
      { s: 'Mein Bruder ist ___ als ich.', o: ['älter', 'am ältesten', 'alt'], a: 0, w: 'als ← Komparativ.' },
      { s: 'Das ist ___ Film, den ich kenne.', o: ['der beste', 'besser', 'am besten'], a: 0, w: 'vor dem Nomen ← der beste.' },
      { s: 'Im Winter ist es ___ als im Sommer.', o: ['kälter', 'am kältesten', 'kalt'], a: 0, w: 'als ← Komparativ.' },
      { s: 'Im Januar ist es in Deutschland ___.', o: ['am kältesten', 'kälter', 'kälteste'], a: 0, w: 'von allen Monaten ← Superlativ.' },
      { s: 'Welche Farbe magst du ___?', o: ['am liebsten', 'lieber', 'gern'], a: 0, w: 'von allen Farben ← am liebsten.' },
      { s: 'Tee trinke ich ___ als Kaffee.', o: ['lieber', 'am liebsten', 'gern'], a: 0, w: 'als ← Komparativ.' }
    ] },
    { id: 'u5', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'B1', items: [
      { w: ['Der', 'Nil', 'ist', 'der', 'längste', 'Fluss', 'in', 'Afrika'], p: '.', alt: [], ar: 'النيل هو أطول نهر في أفريقيا.', g: 'der + -ste + Nomen.' },
      { w: ['Was', 'machst', 'du', 'am', 'liebsten'], p: '?', alt: [], ar: 'ما أكثر شيء تحب أن تفعله؟', g: 'am liebsten.' },
      { w: ['Am', 'besten', 'fragst', 'du', 'die', 'Lehrerin'], p: '.', alt: [['Du', 'fragst', 'am', 'besten', 'die', 'Lehrerin']], ar: 'الأفضل أن تسأل المدرّسة.', g: 'am besten = Ratschlag.' },
      { w: ['Das', 'ist', 'mein', 'bester', 'Freund'], p: '.', alt: [], ar: 'هذا أعز أصدقائي.', g: 'mein + -er.' },
      { w: ['Im', 'Juli', 'ist', 'es', 'am', 'heißesten'], p: '.', alt: [['Es', 'ist', 'im', 'Juli', 'am', 'heißesten']], ar: 'في يوليو يكون الجو الأشد حرارة.', g: 'am + -esten.' },
      { w: ['Er', 'hat', 'die', 'meisten', 'Punkte'], p: '.', alt: [['Die', 'meisten', 'Punkte', 'hat', 'er']], ar: 'هو حصل على أكبر عدد من النقاط.', g: 'die meisten + Plural.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Mein Vater ist am ältsten in der Familie.', f: 4, k: 'ältesten', w: 'nach t ← -esten.' },
      { s: 'Er ist der schnellster Läufer im Team.', f: 3, k: 'schnellste', w: 'der + -ste.' },
      { s: 'Am gutesten gefällt mir Alexandria.', f: 1, k: 'besten', w: 'gut ← am besten.' },
      { s: 'Kairo ist am größte Stadt Ägyptens.', f: 2, k: 'die', w: 'vor dem Nomen ← die größte.' },
      { s: 'Sie singt am schönste von allen.', f: 3, k: 'schönsten', w: 'am + -sten.' },
      { s: 'Ich esse am gernsten Fisch mit Reis.', f: 3, k: 'liebsten', w: 'gern ← am liebsten.' },
      { s: 'Er hat die meiste Punkte bekommen.', f: 3, k: 'meisten', w: 'die meisten + Plural.' },
      { s: 'Das ist das höhste Gebäude in der Stadt.', f: 3, k: 'höchste', w: 'hoch ← höchste.' }
    ] },
    { id: 'u7', typ: 'mc', titel: 'Im Alltag', ar: 'تعبيرات يومية', niveau: 'B1', items: [
      { s: 'Du hast Zahnschmerzen? ___ gehst du sofort zum Zahnarzt.', o: ['Am besten', 'Besser', 'Am gut'], a: 0, w: 'Ratschlag ← am besten.' },
      { s: 'Was ist dein ___ Essen?', o: ['liebstes', 'lieberes', 'gernstes'], a: 0, w: 'dein + -es.' },
      { s: 'Ich arbeite ___ acht Stunden am Tag.', o: ['mindestens', 'am wenigsten', 'am mindesten'], a: 0, w: 'mindestens = على الأقل.' },
      { s: 'Bitte bezahlen Sie die Rechnung ___ bis Freitag.', o: ['spätestens', 'am spätesten', 'späteste'], a: 0, w: 'spätestens = على أقصى تقدير.' },
      { s: 'Das ___ ist, dass alle gesund sind.', o: ['Wichtigste', 'Wichtigsten', 'am wichtigsten'], a: 0, w: 'das Wichtigste.' },
      { s: 'Ich fahre ___ mit dem Bus, manchmal mit dem Rad.', o: ['meistens', 'am meisten', 'meisten'], a: 0, w: 'meistens = غالبًا.' },
      { s: 'Der Kurs kostet ___ 300 Euro, nicht mehr.', o: ['höchstens', 'am höchsten', 'höchste'], a: 0, w: 'höchstens = على الأكثر.' },
      { s: 'Wir treffen uns ___ um 7 Uhr, vorher habe ich keine Zeit.', o: ['frühestens', 'am frühesten', 'früheste'], a: 0, w: 'frühestens = ليس قبل.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'einer der … und mehr', ar: 'تراكيب متقدّمة', niveau: 'B1', items: [
      { s: 'Assuan ist eine der ___ Städte Ägyptens.', o: ['heißesten', 'heißeste', 'heißer'], a: 0, w: 'eine der + -en + Plural.' },
      { s: 'Er ist einer der ___ Fußballspieler der Welt.', o: ['bekanntesten', 'bekannteste', 'bekannter'], a: 0, w: 'einer der + -en.' },
      { s: 'Das ist ___ Idee von allen.', o: ['die beste', 'am besten', 'besser'], a: 0, w: 'vor dem Nomen ← die beste.' },
      { s: 'Von allen Geschwistern ist sie ___.', o: ['die jüngste', 'am jüngste', 'jüngeste'], a: 0, w: 'die jüngste (oder: am jüngsten).' },
      { s: 'Wir haben mit den ___ Lehrern gesprochen.', o: ['nettesten', 'nettsten', 'netteste'], a: 0, w: 'Dativ Plural ← -en.' },
      { s: 'Das ist ein ___ interessantes Buch.', o: ['äußerst', 'am meisten', 'meist'], a: 0, w: 'Elativ (B2) ← äußerst.' },
      { s: 'Die Pyramiden gehören zu den ___ Sehenswürdigkeiten der Welt.', o: ['berühmtesten', 'berühmteste', 'berühmter'], a: 0, w: 'zu den + -en.' },
      { s: 'Am ___ habe ich mich über deinen Brief gefreut.', o: ['meisten', 'mehr', 'meiste'], a: 0, w: 'am meisten.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Ägypten – mein Land', ar: 'مصر – بلدي', niveau: 'B1', stimme: 'w',
      saetze: [
        'Ägypten ist für mich das **schönste** Land der Welt.',
        'Der Nil ist der **längste** Fluss in Afrika.',
        'Die Cheops-Pyramide ist die **größte** Pyramide in Gizeh.',
        'Kairo ist die **größte** Stadt des Landes, und dort ist es auch **am lautesten**.',
        'In Assuan ist es im Sommer **am heißesten**.',
        '**Am liebsten** bin ich in Alexandria, denn dort ist das Meer **am schönsten**.',
        'Das **beste** Essen kocht natürlich meine Mutter.',
        '**Am meisten** vermisse ich meine Familie.'
      ],
      fragen: [
        { s: 'Welcher Fluss ist der längste in Afrika?', o: ['der Nil', 'der Kongo', 'der Niger'], a: 0, w: 'Der Nil ist der längste Fluss in Afrika.' },
        { s: 'Wo ist es im Sommer am heißesten?', o: ['in Assuan', 'in Alexandria', 'in Kairo'], a: 0, w: 'In Assuan ist es im Sommer am heißesten.' },
        { s: 'Wo ist die Frau am liebsten?', o: ['in Alexandria', 'in Kairo', 'in Assuan'], a: 0, w: 'Am liebsten bin ich in Alexandria.' },
        { s: 'Was vermisst sie am meisten?', o: ['ihre Familie', 'das Essen', 'das Meer'], a: 0, w: 'Am meisten vermisse ich meine Familie.' }
      ] },
    { id: 'h2', titel: 'Welches Handy?', ar: 'أيّ هاتف؟', niveau: 'B1', stimme: 'm',
      saetze: [
        'Ich brauche ein neues Handy, aber welches ist **am besten**?',
        'Das Modell A ist **am billigsten**, es kostet nur 150 Euro.',
        'Das Modell B hat die **beste** Kamera und den **größten** Bildschirm.',
        'Aber es ist auch **am teuersten**.',
        'Das Modell C ist **am leichtesten**, und der Akku hält **am längsten**.',
        '**Am wichtigsten** ist für mich der Akku, denn ich telefoniere viel mit meiner Familie in Ägypten.',
        'Die Kamera ist mir nicht so wichtig.',
        'Also nehme ich das Modell C – das ist für mich die **beste** Wahl.'
      ],
      fragen: [
        { s: 'Welches Modell ist am billigsten?', o: ['Modell A', 'Modell B', 'Modell C'], a: 0, w: 'Das Modell A ist am billigsten.' },
        { s: 'Welches Modell hat die beste Kamera?', o: ['Modell B', 'Modell A', 'Modell C'], a: 0, w: 'Das Modell B hat die beste Kamera.' },
        { s: 'Was ist für ihn am wichtigsten?', o: ['der Akku', 'die Kamera', 'der Preis'], a: 0, w: 'Am wichtigsten ist für mich der Akku.' },
        { s: 'Welches Modell nimmt er?', o: ['Modell C', 'Modell A', 'Modell B'], a: 0, w: 'Also nehme ich das Modell C.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Wer ist am ___? (jung)', o: ['jüngsten', 'jungsten', 'jüngesten'], a: 0, w: 'am jüngsten.' },
    { typ: 'mc', s: 'Das ist das ___ Auto. (schnell)', o: ['schnellste', 'schnellsten', 'am schnellsten'], a: 0, w: 'das + -ste.' },
    { typ: 'mc', s: 'Ich trinke am ___ Tee. (gern)', o: ['liebsten', 'gernsten', 'besten'], a: 0, w: 'am liebsten.' },
    { typ: 'mc', s: 'Im August ist es am ___. (heiß)', o: ['heißesten', 'heißsten', 'heißen'], a: 0, w: 'am heißesten.' },
    { typ: 'mc', s: 'Sie ist meine ___ Freundin. (gut)', o: ['beste', 'besten', 'bester'], a: 0, w: 'meine beste.' },
    { typ: 'mc', s: 'Wer hat die ___ Fehler gemacht? (wenig)', o: ['wenigsten', 'wenigste', 'mindesten'], a: 0, w: 'die wenigsten + Plural.' },
    { typ: 'mc', s: 'Der Mount Everest ist der ___ Berg der Welt. (hoch)', o: ['höchste', 'hochste', 'höhere'], a: 0, w: 'der höchste.' },
    { typ: 'mc', s: 'Ali ist ___ als Omar, aber Karim ist am größten.', o: ['größer', 'am größten', 'groß'], a: 0, w: 'Komparativ + als.' },
    { typ: 'mc', s: 'Von allen Fächern mag ich Mathe ___.', o: ['am liebsten', 'lieber', 'liebste'], a: 0, w: 'am liebsten.' },
    { typ: 'mc', s: 'Wir fahren mit dem ___ Zug. (spät)', o: ['spätesten', 'späteste', 'spätsten'], a: 0, w: 'Dativ ← -esten.' },
    { typ: 'mc', s: 'Assuan ist eine der ___ Städte Ägyptens.', o: ['heißesten', 'heißeste', 'heißer'], a: 0, w: 'eine der + -en.' },
    { typ: 'mc', s: 'Bitte kommen Sie ___ um 9 Uhr.', o: ['spätestens', 'am spätesten', 'spätesten'], a: 0, w: 'spätestens.' },
    { typ: 'luecke', s: 'Der Nil ist der ___ Fluss in Afrika. (lang)', a: ['längste'], w: 'der längste.' },
    { typ: 'luecke', s: 'Wer läuft am ___? (schnell)', a: ['schnellsten'], w: 'am schnellsten.' },
    { typ: 'luecke', s: 'Mein Opa ist am ___. (alt)', a: ['ältesten'], w: 'am ältesten.' },
    { typ: 'luecke', s: 'Das ist der ___ Kaffee in der Stadt. (gut)', a: ['beste'], w: 'der beste.' },
    { typ: 'luecke', s: 'Was isst du am ___? (gern)', a: ['liebsten'], w: 'am liebsten.' },
    { typ: 'luecke', s: 'Wer hat am ___ gearbeitet? (viel)', a: ['meisten'], w: 'am meisten.' },
    { typ: 'luecke', s: 'Das ist das ___ Hotel. (teuer)', a: ['teuerste'], w: 'das teuerste.' },
    { typ: 'luecke', s: 'Im Winter sind die Tage am ___. (kurz)', a: ['kürzesten'], w: 'am kürzesten.' }
  ]
};
