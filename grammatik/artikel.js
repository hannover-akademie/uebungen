/* Grammatiktrainer – Modul Artikel: definit, indefinit, kein Artikel (A1–B1, Einheit 14)
   Gebrauch, Deklination, Nullartikel, Länder mit Artikel, Verschmelzung mit Präpositionen */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['artikel'] = {
  id: 'artikel', titel: 'Artikel: definit, indefinit, kein Artikel', ar: 'أداة التعريف والنكرة وبدون أداة', niveau: 'A1–B1',
  intro: 'قبل الاسم الألماني تأتي غالبًا أداة. أداة التعريف للشيء المعروف، وأداة النكرة للشيء الجديد أو غير المحدّد. وأحيانًا لا نستخدم أي أداة. ستتعلّم هنا متى نستخدم كل نوع، وكيف تتغيّر الأداة حسب الحالة، وأسماء الدول التي تأخذ أداة، ودمج الأداة مع حروف الجرّ.',
  tabVerben: ['🌍', 'الدول والأماكن'],
  tabPraep: ['🔗', 'الدمج مع حروف الجرّ'],
  verbenTitel: 'Länder, Städte und Orte',
  verbenAr: 'متى نستخدم الأداة مع أسماء الأماكن؟',
  verbenText: 'في العمود الثالث: هل يأخذ الاسم أداة أم لا. والمثال يوضّح الاستخدام مع in و nach.',
  verbenSuche: 'Land oder Ort suchen … · ابحث عن بلد أو مكان',
  praepTitel: 'Präposition + Artikel',
  praepAr: 'دمج حرف الجرّ مع الأداة',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. الأدوات بخط عريض. ثم أجب عن الأسئلة. يمكنك إخفاء النص لتتدرّب على الفهم بالسمع فقط.',

  erklaerung: [
    { titel: 'Neu oder bekannt?', ar: 'جديد أم معروف؟', svg: 'artikel-wahl',
      text: 'عندما نذكر شيئًا لأول مرة نستخدم أداة النكرة. وعندما يصبح الشيء معروفًا للسامع نستخدم أداة التعريف. وفي الرسم الأنواع الثلاثة مع أهم استخداماتها.',
      bsp: [['Ich habe [m:einen Bruder]. [m:Der Bruder] wohnt in Kairo.', 'عندي أخ. الأخ يسكن في القاهرة.'],
            ['Da ist [f:eine Bäckerei]. [f:Die Bäckerei] ist sehr gut.', 'هناك مخبز. المخبز جيد جدًا.'],
            ['Ich kaufe [n:ein Kleid]. [n:Das Kleid] ist rot.', 'أشتري فستانًا. الفستان أحمر.']] },
    { titel: 'Der bestimmte Artikel', ar: 'أداة التعريف', svg: '',
      text: 'نستخدم أداة التعريف مع الشيء المعروف أو الموجود مرة واحدة فقط، مثل الشمس. ونستخدمها أيضًا مع الأشياء المحدّدة بوضوح، ومع صيغة التفضيل العليا والأعداد الترتيبية.',
      bsp: [['[f:Die Sonne] scheint.', 'الشمس مشرقة.'],
            ['Wo ist [m:der Schlüssel] von meinem Auto?', 'أين مفتاح سيارتي؟'],
            ['Das ist [m:der höchste] Berg. Ich wohne im [m:dritten] Stock.', 'هذا أعلى جبل. أسكن في الطابق الثالث.']] },
    { titel: 'Der unbestimmte Artikel', ar: 'أداة النكرة', svg: '',
      text: 'نستخدم أداة النكرة مع الشيء الجديد، أو مع شيء واحد من أشياء كثيرة. ونجدها كثيرًا بعد أفعال مثل haben، وبعد es gibt. وفي الجمع لا توجد أداة نكرة.',
      bsp: [['Es gibt hier [m:einen] Supermarkt.', 'يوجد هنا سوبرماركت.'],
            ['Ich brauche [m:einen] Kugelschreiber.', 'أحتاج قلمًا.'],
            ['Ich kaufe [p:Äpfel]. (Plural ohne Artikel)', 'أشتري تفاحًا.']] },
    { titel: 'Negation: kein', ar: 'النفي بـ kein', svg: '',
      text: 'نفي أداة النكرة هو kein، وله نفس نهايات ein. وفي الجمع نستخدم keine. ومع الأسماء بدون أداة نستخدم kein أيضًا.',
      bsp: [['Ich habe [n:kein] Auto.', 'ليس عندي سيارة.'],
            ['Wir haben [p:keine] Kinder.', 'ليس عندنا أطفال.'],
            ['Ich trinke [m:keinen] Kaffee.', 'لا أشرب القهوة.']] },
    { titel: 'Ohne Artikel', ar: 'بدون أداة', svg: '',
      text: 'لا نستخدم أداة مع المهنة والجنسية بعد sein و werden، ومع المواد والكميات غير المعدودة، ومع أسماء الأشخاص وأغلب المدن والدول. والقائمة الكاملة في قسم «الجداول».',
      bsp: [['Ich bin **Krankenschwester**. Er ist **Ägypter**.', 'أنا ممرضة. هو مصري.'],
            ['Ich trinke **Tee** mit **Zucker**.', 'أشرب الشاي بالسكر.'],
            ['**Kairo** ist groß. **Deutschland** ist schön.', 'القاهرة كبيرة. ألمانيا جميلة.']] },
    { titel: 'Länder mit Artikel', ar: 'دول تأخذ أداة', svg: '',
      text: 'أغلب الدول بدون أداة. لكن بعضها يأخذ أداة دائمًا، ومنها دول عربية مهمة. ومعها نقول in بدلًا من nach. والقائمة الكاملة في قسم «الدول والأماكن».',
      bsp: [['Ich fahre **in die** Türkei. (nicht: nach)', 'أسافر إلى تركيا.'],
            ['Mein Onkel wohnt **im** Irak.', 'عمّي يسكن في العراق.'],
            ['Sie kommt **aus dem** Sudan.', 'هي من السودان.']] },
    { titel: 'Artikel und Kasus', ar: 'الأداة تتغيّر حسب الحالة (A1–A2)', svg: '',
      text: 'الأداة تتغيّر حسب حالة الاسم في الجملة. وأهم تغيير في المذكّر: der يصبح den في الـ Akkusativ، و dem في الـ Dativ. والجدول الكامل في قسم «الجداول».',
      bsp: [['[m:Der Mann] ist nett. Ich kenne [m:den Mann].', 'الرجل لطيف. أعرف الرجل.'],
            ['Ich gebe [m:dem Mann] [n:ein Buch].', 'أعطي الرجل كتابًا.'],
            ['Das ist das Auto [m:des Mannes]. (B1)', 'هذه سيارة الرجل.']] },
    { titel: 'Allgemeine Aussagen', ar: 'الجمل العامة (A2–B1)', svg: '',
      text: 'في الجمل العامة عن نوع كامل، نستطيع أن نستخدم أداة التعريف أو أداة النكرة أو الجمع بدون أداة، والمعنى واحد تقريبًا.',
      bsp: [['[m:Der Hund] ist ein Haustier.', 'الكلب حيوان أليف.'],
            ['[m:Ein Hund] braucht viel Bewegung.', 'الكلب يحتاج إلى حركة كثيرة.'],
            ['[p:Hunde] sind treu.', 'الكلاب وفيّة.']] }
  ],

  tabellen: [
    { titel: 'Bestimmter Artikel', ar: 'تصريف أداة التعريف',
      kopf: ['Kasus', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nominativ', '[m:der]', '[f:die]', '[n:das]', '[p:die]'], ['Akkusativ', '[m:den]', '[f:die]', '[n:das]', '[p:die]'], ['Dativ', '[m:dem]', '[f:der]', '[n:dem]', '[p:den] + n'], ['Genitiv (B1)', '[m:des] + (e)s', '[f:der]', '[n:des] + (e)s', '[p:der]']] },
    { titel: 'Unbestimmter Artikel und kein', ar: 'تصريف أداة النكرة و kein',
      kopf: ['Kasus', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nominativ', '[m:ein / kein]', '[f:eine / keine]', '[n:ein / kein]', '[p:– / keine]'], ['Akkusativ', '[m:einen / keinen]', '[f:eine / keine]', '[n:ein / kein]', '[p:– / keine]'], ['Dativ', '[m:einem / keinem]', '[f:einer / keiner]', '[n:einem / keinem]', '[p:– / keinen] + n'], ['Genitiv (B1)', '[m:eines / keines]', '[f:einer / keiner]', '[n:eines / keines]', '[p:– / keiner]']],
      hinweis: 'أدوات الملكية مثل mein تأخذ نفس نهايات kein.' },
    { titel: 'Wann ohne Artikel?', ar: 'كل حالات الاسم بدون أداة',
      kopf: ['Fall', 'Beispiel', 'Niveau'],
      zeilen: [['Beruf, Nationalität (mit sein, werden)', 'Sie ist Ärztin. Er wird Lehrer.', 'A1'], ['Stoffe, Mengen, Essen und Trinken', 'Ich trinke Wasser. Wir kaufen Reis.', 'A1'], ['Plural unbestimmt', 'Ich habe Kinder.', 'A1'],
               ['Personennamen', 'Das ist Karim.', 'A1'], ['Städte, die meisten Länder', 'Ich wohne in Hamburg. Er kommt aus Marokko.', 'A1'], ['Sprachen', 'Ich spreche Arabisch.', 'A1'], ['Gefühle, Zustände mit haben', 'Ich habe Hunger / Zeit / Angst.', 'A1'],
               ['Mahlzeiten, Fächer, Sportarten', 'Nach Mathe gibt es Mittagessen. Er spielt Fußball.', 'A2'], ['Feste Ausdrücke', 'Rad fahren, zu Fuß gehen, Auto fahren', 'A2'], ['Abstrakte Begriffe (allgemein)', 'Gesundheit ist wichtig.', 'B1'], ['Mengenangaben', 'eine Tasse Kaffee, ein Kilo Mehl', 'A1']],
      hinweis: 'إذا جاءت صفة مع المهنة نستخدم أداة: Er ist ein guter Arzt.' },
    { titel: 'Artikelwörter wie der und wie ein', ar: 'كلمات تُصرَّف مثل الأداة',
      kopf: ['wie der (definit)', 'wie ein (indefinit)', 'Niveau'],
      zeilen: [['dieser, diese, dieses', 'kein, keine', 'A1'], ['welcher, welche, welches', 'mein, dein, sein, ihr …', 'A1'], ['jeder, jede, jedes', 'irgendein (B1)', 'A2'], ['mancher, solcher (B1)', '–', 'B1']] }
  ],

  // [Land / Ort, Arabisch, mit / ohne Artikel, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['Ägypten', 'مصر', 'ohne Artikel', 'Ich komme aus **Ägypten** und fahre im Sommer nach **Ägypten**.', 'أنا من مصر وأسافر في الصيف إلى مصر.'],
      ['Deutschland', 'ألمانيا', 'ohne Artikel', 'Ich lebe seit zwei Jahren in **Deutschland**.', 'أعيش في ألمانيا منذ سنتين.'],
      ['Syrien', 'سوريا', 'ohne Artikel', 'Meine Nachbarn kommen aus **Syrien**.', 'جيراني من سوريا.'],
      ['Marokko', 'المغرب', 'ohne Artikel', 'Wir fliegen nach **Marokko**.', 'نسافر إلى المغرب.'],
      ['Tunesien', 'تونس', 'ohne Artikel', 'Er hat in **Tunesien** studiert.', 'هو درس في تونس.'],
      ['Saudi-Arabien', 'السعودية', 'ohne Artikel', 'Mein Bruder arbeitet in **Saudi-Arabien**.', 'أخي يعمل في السعودية.'],
      ['Kairo, Berlin, Hannover', 'المدن', 'ohne Artikel', 'Ich fahre morgen nach **Berlin**.', 'أسافر غدًا إلى برلين.'],
      ['die Türkei', 'تركيا', 'mit Artikel (f)', 'Wir fahren in **die Türkei**.', 'نسافر إلى تركيا.'],
      ['die Schweiz', 'سويسرا', 'mit Artikel (f)', 'Sie wohnt in **der Schweiz**.', 'هي تسكن في سويسرا.'],
      ['die USA (Plural)', 'الولايات المتحدة', 'mit Artikel (Pl.)', 'Er fliegt in **die USA**.', 'هو يسافر إلى أمريكا.']
    ],
    a2: [
      ['der Irak', 'العراق', 'mit Artikel (m)', 'Meine Freundin kommt aus **dem Irak**.', 'صديقتي من العراق.'],
      ['der Sudan', 'السودان', 'mit Artikel (m)', 'Er hat lange **im Sudan** gelebt.', 'هو عاش طويلًا في السودان.'],
      ['der Libanon', 'لبنان', 'mit Artikel (m)', 'Wir machen Urlaub **im Libanon**.', 'نقضي الإجازة في لبنان.'],
      ['der Jemen', 'اليمن', 'mit Artikel (m)', 'Ihre Familie lebt **im Jemen**.', 'عائلتها تعيش في اليمن.'],
      ['der Iran', 'إيران', 'mit Artikel (m)', 'Er kommt aus **dem Iran**.', 'هو من إيران.'],
      ['die Niederlande (Plural)', 'هولندا', 'mit Artikel (Pl.)', 'Wir fahren in **die Niederlande**.', 'نسافر إلى هولندا.'],
      ['die Vereinigten Arabischen Emirate', 'الإمارات', 'mit Artikel (Pl.)', 'Er arbeitet in **den Vereinigten Arabischen Emiraten**.', 'هو يعمل في الإمارات.'],
      ['die Slowakei', 'سلوفاكيا', 'mit Artikel (f)', 'Sie studiert in **der Slowakei**.', 'هي تدرس في سلوفاكيا.'],
      ['der Bahnhof, die Post, das Rathaus', 'أماكن في المدينة', 'mit Artikel', 'Ich gehe **zur Post** und dann **zum Bahnhof**.', 'أذهب إلى البريد ثم إلى المحطة.']
    ],
    b1: [
      ['der Nil, der Rhein', 'الأنهار', 'mit Artikel', '**Der Nil** ist der längste Fluss Afrikas.', 'النيل أطول نهر في أفريقيا.'],
      ['das Mittelmeer, das Rote Meer', 'البحار', 'mit Artikel (n)', 'Wir tauchen **im Roten Meer**.', 'نغوص في البحر الأحمر.'],
      ['der Bodensee', 'البحيرات', 'mit Artikel (m)', 'Am Wochenende fahren wir an **den Bodensee**.', 'في نهاية الأسبوع نذهب إلى بحيرة كونستانس.'],
      ['die Alpen, der Harz', 'الجبال', 'mit Artikel', 'Im Winter fahren viele in **die Alpen**.', 'في الشتاء يذهب كثيرون إلى جبال الألب.'],
      ['die Sahara', 'الصحراء الكبرى', 'mit Artikel (f)', 'Eine Reise durch **die Sahara** ist ein Abenteuer.', 'رحلة عبر الصحراء الكبرى مغامرة.'],
      ['die Goethestraße', 'الشوارع', 'mit Artikel (f)', 'Ich wohne in **der Goethestraße**.', 'أسكن في شارع غوته.'],
      ['das schöne Kairo', 'مدينة مع صفة', 'mit Artikel (n)', '**Das alte Kairo** ist faszinierend.', 'القاهرة القديمة ساحرة.'],
      ['die Europäische Union', 'الاتحاد الأوروبي', 'mit Artikel (f)', 'Deutschland ist Mitglied **der Europäischen Union**.', 'ألمانيا عضو في الاتحاد الأوروبي.']
    ]
  },

  // [Form, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['in + dem = im', 'في', 'Ich bin **im** Kino.', 'أنا في السينما.', '', ''],
    ['in + das = ins', 'إلى (داخل)', 'Ich gehe **ins** Kino.', 'أذهب إلى السينما.', '', ''],
    ['an + dem = am', 'عند / على / في (زمن)', 'Wir treffen uns **am** Bahnhof **am** Montag.', 'نلتقي عند المحطة يوم الاثنين.', '', ''],
    ['an + das = ans', 'إلى (جانب)', 'Wir fahren **ans** Meer.', 'نذهب إلى البحر.', '', ''],
    ['zu + dem = zum', 'إلى (مذكّر / محايد)', 'Ich gehe **zum** Arzt.', 'أذهب إلى الطبيب.', '', ''],
    ['zu + der = zur', 'إلى (مؤنث)', 'Sie fährt **zur** Arbeit.', 'هي تذهب إلى العمل.', '', ''],
    ['bei + dem = beim', 'عند', 'Er ist **beim** Friseur.', 'هو عند الحلّاق.', '', ''],
    ['von + dem = vom', 'من', 'Ich komme **vom** Markt.', 'أنا قادم من السوق.', '', ''],
    ['auf + das = aufs', 'إلى / على (عامية)', 'Wir gehen **aufs** Land.', 'نذهب إلى الريف.', '', 'A2'],
    ['für + das = fürs, um + das = ums', 'لـ / حول (عامية)', 'Danke **fürs** Kommen!', 'شكرًا على حضورك!', '', 'B1'],
    ['ohne Verschmelzung', 'بدون دمج', 'Ich gehe in **das** Kino, **das** neu ist.', 'أذهب إلى السينما الجديدة.', '', 'عند التأكيد أو مع جملة صلة لا ندمج.']
  ],
  praepHinweis: 'الدمج إجباري تقريبًا في الأشكال الثمانية الأولى في القائمة. أما الأشكال التي بعدها فهي غالبًا في الكلام.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Bestimmt oder unbestimmt?', ar: 'اختر الأداة المناسبة', niveau: 'A1', items: [
      { s: 'Ich habe ___ Katze. Die Katze heißt Mimi.', o: ['eine', 'die', 'der'], a: 0, w: 'أول مرة ← eine.' },
      { s: 'Ich habe eine Katze. ___ Katze heißt Mimi.', o: ['Die', 'Eine', 'Der'], a: 0, w: 'معروفة ← die.' },
      { s: '___ Sonne scheint heute.', o: ['Die', 'Eine', 'Der'], a: 0, w: 'شيء واحد فقط ← die.' },
      { s: 'Es gibt hier ___ Apotheke.', o: ['eine', 'die', 'der'], a: 0, w: 'es gibt ← eine.' },
      { s: 'Wo ist ___ Toilette, bitte?', o: ['die', 'eine', 'der'], a: 0, w: 'المكان المعروف في المبنى ← die.' },
      { s: 'Ich brauche ___ Stift. Hast du einen?', o: ['einen', 'den', 'der'], a: 0, w: 'أي قلم ← einen.' },
      { s: 'Gib mir bitte ___ Stift da auf dem Tisch!', o: ['den', 'einen', 'ein'], a: 0, w: 'قلم محدّد ← den.' },
      { s: 'Berlin ist ___ Hauptstadt von Deutschland.', o: ['die', 'eine', 'der'], a: 0, w: 'واحدة فقط ← die.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Mit oder ohne Artikel?', ar: 'هل نحتاج أداة؟', niveau: 'A1', items: [
      { s: 'Mein Mann ist ___ Mechaniker.', o: ['–', 'ein', 'der'], a: 0, w: 'مهنة ← بدون أداة.' },
      { s: 'Ich trinke morgens ___ Kaffee.', o: ['–', 'ein', 'der'], a: 0, w: 'مادة ← بدون أداة.' },
      { s: 'Sie kommt aus ___ Türkei.', o: ['der', '–', 'die'], a: 0, w: 'die Türkei ← aus der.' },
      { s: 'Wir wohnen in ___ Hannover.', o: ['–', 'der', 'dem'], a: 0, w: 'مدينة ← بدون أداة.' },
      { s: 'Er ist ___ sehr guter Koch.', o: ['ein', '–', 'der'], a: 0, w: 'مهنة مع صفة ← ein.' },
      { s: 'Ich habe ___ Hunger.', o: ['–', 'einen', 'den'], a: 0, w: 'Hunger haben ← بدون أداة.' },
      { s: 'Sie spricht ___ Arabisch und Französisch.', o: ['–', 'das', 'ein'], a: 0, w: 'لغة ← بدون أداة.' },
      { s: 'Mein Freund kommt aus ___ Irak.', o: ['dem', '–', 'der'], a: 0, w: 'der Irak ← aus dem.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Artikel im Akkusativ und Dativ', ar: 'اكتب الأداة الصحيحة', niveau: 'A1–A2', items: [
      { s: 'Ich sehe ___ Mann. (der)', a: ['den'], w: 'Akkusativ ← den.' },
      { s: 'Ich helfe ___ Frau. (die)', a: ['der'], w: 'Dativ ← der.' },
      { s: 'Wir kaufen ___ Auto. (ein)', a: ['ein'], w: 'Akkusativ neutral ← ein.' },
      { s: 'Er schenkt ___ Kind ein Buch. (das)', a: ['dem'], w: 'Dativ ← dem.' },
      { s: 'Ich habe ___ Bruder. (ein)', a: ['einen'], w: 'Akkusativ maskulin ← einen.' },
      { s: 'Wir sprechen mit ___ Lehrerin. (die)', a: ['der'], w: 'mit + Dativ ← der.' },
      { s: 'Ich habe ___ Zeit. (kein)', a: ['keine'], w: 'die Zeit ← keine.' },
      { s: 'Sie gibt ___ Kindern Schokolade. (die, Plural)', a: ['den'], w: 'Dativ Plural ← den.' }
    ] },
    { id: 'u4', typ: 'sortieren', titel: 'nach oder in?', ar: 'صنّف: nach (بدون أداة) أم in (مع أداة)', niveau: 'A1–A2',
      gruppen: ['nach …', 'in die / in den …'], items: [
      { s: '*Ägypten*', a: 0, w: 'nach Ägypten.' },
      { s: '*Türkei*', a: 1, w: 'in die Türkei.' },
      { s: '*Berlin*', a: 0, w: 'nach Berlin.' },
      { s: '*Schweiz*', a: 1, w: 'in die Schweiz.' },
      { s: '*Marokko*', a: 0, w: 'nach Marokko.' },
      { s: '*Irak*', a: 1, w: 'in den Irak.' },
      { s: '*Spanien*', a: 0, w: 'nach Spanien.' },
      { s: '*USA*', a: 1, w: 'in die USA.' },
      { s: '*Libanon*', a: 1, w: 'in den Libanon.' },
      { s: '*Jordanien*', a: 0, w: 'nach Jordanien.' }
    ] },
    { id: 'u5', typ: 'luecke', titel: 'im, am, zum, zur …', ar: 'اكتب حرف الجرّ مدموجًا مع الأداة', niveau: 'A1–A2', items: [
      { s: 'Ich gehe heute ___ Arzt. (zu + der Arzt)', a: ['zum'], w: 'zu + dem = zum.' },
      { s: 'Sie fährt ___ Arbeit. (zu + die Arbeit)', a: ['zur'], w: 'zu + der = zur.' },
      { s: 'Wir sind ___ Kino. (in + das Kino, wo?)', a: ['im'], w: 'in + dem = im.' },
      { s: 'Kommst du mit ___ Kino? (in + das Kino, wohin?)', a: ['ins'], w: 'in + das = ins.' },
      { s: 'Wir treffen uns ___ Bahnhof. (an + der Bahnhof)', a: ['am'], w: 'an + dem = am.' },
      { s: 'Er ist ___ Bäcker. (bei + der Bäcker)', a: ['beim'], w: 'bei + dem = beim.' },
      { s: 'Ich komme gerade ___ Zahnarzt. (von + der Zahnarzt)', a: ['vom'], w: 'von + dem = vom.' },
      { s: 'Im Sommer fahren wir ___ Meer. (an + das Meer)', a: ['ans'], w: 'an + das = ans.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A1–A2', items: [
      { s: 'Wir haben ein Tochter und zwei Söhne.', f: 2, k: 'eine', w: 'die Tochter ← eine.' },
      { s: 'Sie wohnt in die Schweiz und arbeitet dort.', f: 3, k: 'der', w: 'Wo? + Dativ ← in der Schweiz.' },
      { s: 'Ich habe nicht Auto, ich fahre Fahrrad.', f: 2, k: 'kein', w: 'نفي النكرة ← kein.' },
      { s: 'Es gibt hier der Supermarkt in der Nähe.', f: 3, k: 'einen', w: 'es gibt + Akkusativ نكرة ← einen.' },
      { s: 'Er kommt aus der Irak und wohnt in Hannover.', f: 3, k: 'dem', w: 'der Irak ← aus dem Irak.' },
      { s: 'Ich gehe zu der Arzt, weil ich krank bin.', f: 3, k: 'dem', w: 'zu + Dativ ← zum / zu dem.' },
      { s: 'Ich trinke ein Wasser mit Zitrone.', f: 2, k: 'gern', w: 'مادة ← بدون أداة. (Ich trinke gern Wasser …)' },
      { s: 'Die Kinder spielen mit einen Ball im Garten.', f: 4, k: 'einem', w: 'mit + Dativ ← einem.' }
    ] },
    { id: 'u7', typ: 'satzbau', titel: 'Sätze bauen', ar: 'رتّب الكلمات لتكوّن جملة صحيحة', niveau: 'A1–A2', items: [
      { w: ['Mein', 'Vater', 'ist', 'Ingenieur'], p: '.', alt: [], ar: 'أبي مهندس.', g: 'المهنة بدون أداة.' },
      { w: ['Wir', 'haben', 'einen', 'Garten'], p: '.', alt: [], ar: 'عندنا حديقة.', g: 'نكرة: einen.' },
      { w: ['Der', 'Garten', 'ist', 'sehr', 'groß'], p: '.', alt: [], ar: 'الحديقة كبيرة جدًا.', g: 'معروفة: der.' },
      { w: ['Sie', 'fährt', 'im', 'Sommer', 'in', 'die', 'Schweiz'], p: '.', alt: [['Im', 'Sommer', 'fährt', 'sie', 'in', 'die', 'Schweiz']], ar: 'هي تسافر في الصيف إلى سويسرا.', g: 'die Schweiz ← in die.' },
      { w: ['Ich', 'gehe', 'jetzt', 'zur', 'Post'], p: '.', alt: [['Jetzt', 'gehe', 'ich', 'zur', 'Post']], ar: 'أذهب الآن إلى البريد.', g: 'zu + der = zur.' },
      { w: ['Er', 'trinkt', 'keinen', 'Kaffee'], p: '.', alt: [], ar: 'هو لا يشرب القهوة.', g: 'نفي ← keinen.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Gemischt', ar: 'تمرين شامل', niveau: 'A2–B1', items: [
      { s: '___ Nil ist sehr lang.', o: ['Der', 'Die', '–'], a: 0, w: 'الأنهار مع أداة: der Nil.' },
      { s: 'Er ist ___ bekannter Schauspieler.', o: ['ein', '–', 'der'], a: 0, w: 'مهنة مع صفة ← ein.' },
      { s: '___ Gesundheit ist das Wichtigste.', o: ['Die', 'Eine', 'Der'], a: 0, w: 'مفهوم عام: die Gesundheit (أو بدون أداة).' },
      { s: 'Ich wohne in ___ Goethestraße.', o: ['der', '–', 'die'], a: 0, w: 'الشوارع مع أداة: in der.' },
      { s: 'Das ist die Tasche ___ Lehrerin.', o: ['der', 'die', 'dem'], a: 0, w: 'Genitiv feminin ← der.' },
      { s: 'Wir tauchen gern im ___ Meer.', o: ['Roten', 'Rote', 'Rotes'], a: 0, w: 'im Roten Meer.' },
      { s: '___ alte Kairo ist wunderschön.', o: ['Das', '–', 'Der'], a: 0, w: 'مدينة مع صفة ← das.' },
      { s: 'Er arbeitet in ___ Vereinigten Arabischen Emiraten.', o: ['den', 'die', '–'], a: 0, w: 'جمع Dativ ← den.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Meine Familie', ar: 'عائلتي', niveau: 'A1', stimme: 'w',
      saetze: [
        'Ich heiße Hoda und komme aus Ägypten.',
        'Ich habe **einen** Mann und **zwei** Kinder.',
        '**Der** Mann heißt Tarek, er ist Busfahrer.',
        'Wir haben auch **eine** Katze. **Die** Katze ist schon alt.',
        'Wir wohnen in **einer** Wohnung in Hannover.',
        '**Die** Wohnung hat drei Zimmer und **einen** Balkon.',
        'Auf **dem** Balkon trinken wir am Abend Tee.',
        'Meine Eltern wohnen noch in Ägypten, in **einem** Dorf am Nil.'
      ],
      fragen: [
        { s: 'Was ist Tarek von Beruf?', o: ['Busfahrer', 'Lehrer', 'Koch'], a: 0, w: 'er ist Busfahrer.' },
        { s: 'Welches Tier hat die Familie?', o: ['eine Katze', 'einen Hund', 'keins'], a: 0, w: 'Wir haben auch eine Katze.' },
        { s: 'Wie viele Zimmer hat die Wohnung?', o: ['drei', 'zwei', 'vier'], a: 0, w: 'Die Wohnung hat drei Zimmer.' },
        { s: 'Wo wohnen Hodas Eltern?', o: ['in einem Dorf am Nil', 'in Kairo', 'in Hannover'], a: 0, w: 'in einem Dorf am Nil.' }
      ] },
    { id: 'h2', titel: 'Urlaubspläne', ar: 'خطط الإجازة', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        'Dieses Jahr möchten wir im Sommer nicht nach Ägypten fliegen.',
        'Meine Frau möchte gern in **die** Türkei, an **die** Küste bei Antalya.',
        'Ich möchte lieber in **die** Schweiz, weil ich **die** Berge liebe.',
        'Unsere Tochter möchte **ans** Meer, egal wohin.',
        'Mein Kollege war letztes Jahr **im** Libanon und war begeistert.',
        'Er hat mir **ein** Hotel in Beirut empfohlen, **das** Hotel war günstig.',
        'Vielleicht fliegen wir im Herbst noch **in den** Libanon.',
        'Zuerst müssen wir aber **beim** Reisebüro **die** Preise vergleichen.'
      ],
      fragen: [
        { s: 'Wohin möchte die Frau?', o: ['in die Türkei', 'in die Schweiz', 'in den Libanon'], a: 0, w: 'Meine Frau möchte gern in die Türkei.' },
        { s: 'Warum möchte der Mann in die Schweiz?', o: ['Er liebt die Berge.', 'Er liebt das Meer.', 'Es ist billig.'], a: 0, w: 'weil ich die Berge liebe.' },
        { s: 'Wo war der Kollege letztes Jahr?', o: ['im Libanon', 'in der Türkei', 'in Ägypten'], a: 0, w: 'Mein Kollege war letztes Jahr im Libanon.' },
        { s: 'Was müssen sie zuerst machen?', o: ['die Preise vergleichen', 'Tickets kaufen', 'ein Hotel buchen'], a: 0, w: 'beim Reisebüro die Preise vergleichen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Da ist ___ Café. Das Café ist neu.', o: ['ein', 'das', 'der'], a: 0, w: 'أول مرة ← ein.' },
    { typ: 'mc', s: 'Da ist ein Café. ___ Café ist neu.', o: ['Das', 'Ein', 'Der'], a: 0, w: 'معروف ← das.' },
    { typ: 'mc', s: 'Sie ist ___ Studentin.', o: ['–', 'eine', 'die'], a: 0, w: 'مهنة ← بدون أداة.' },
    { typ: 'mc', s: 'Ich trinke ___ Milch.', o: ['–', 'eine', 'die'], a: 0, w: 'مادة ← بدون أداة.' },
    { typ: 'mc', s: 'Wir fahren ___ Türkei.', o: ['in die', 'nach', 'nach die'], a: 0, w: 'die Türkei ← in die.' },
    { typ: 'mc', s: 'Er kommt aus ___ Sudan.', o: ['dem', 'der', '–'], a: 0, w: 'der Sudan ← aus dem.' },
    { typ: 'mc', s: 'Ich habe ___ Bruder und zwei Schwestern.', o: ['einen', 'ein', 'einem'], a: 0, w: 'Akkusativ ← einen.' },
    { typ: 'mc', s: 'Ich habe ___ Geschwister.', o: ['keine', 'kein', 'keinen'], a: 0, w: 'جمع ← keine.' },
    { typ: 'mc', s: 'Ich gehe ___ Supermarkt.', o: ['zum', 'zur', 'zu'], a: 0, w: 'der Supermarkt ← zum.' },
    { typ: 'mc', s: 'Wir wohnen ___ Erdgeschoss.', o: ['im', 'ins', 'in'], a: 0, w: 'Wo? ← im.' },
    { typ: 'mc', s: 'Ich helfe ___ Nachbarin.', o: ['der', 'die', 'dem'], a: 0, w: 'helfen + Dativ ← der.' },
    { typ: 'mc', s: 'Er ist ___ guter Vater.', o: ['ein', '–', 'einen'], a: 0, w: 'مع صفة ← ein.' },
    { typ: 'luecke', s: 'Ich kaufe ___ Fahrrad. (ein)', a: ['ein'], w: 'Akkusativ neutral ← ein.' },
    { typ: 'luecke', s: '___ Fahrrad ist blau. (das)', a: ['Das'], w: 'Das.' },
    { typ: 'luecke', s: 'Ich sehe ___ Bus. (der)', a: ['den'], w: 'Akkusativ ← den.' },
    { typ: 'luecke', s: 'Ich fahre mit ___ Bus. (der)', a: ['dem'], w: 'mit + Dativ ← dem.' },
    { typ: 'luecke', s: 'Sie geht ___ Schule. (zu + die)', a: ['zur'], w: 'zur.' },
    { typ: 'luecke', s: 'Wir gehen ___ Theater. (in + das, wohin?)', a: ['ins'], w: 'ins.' },
    { typ: 'luecke', s: 'Ich habe ___ Hund. (kein)', a: ['keinen'], w: 'Akkusativ ← keinen.' },
    { typ: 'luecke', s: 'Er wohnt ___ Irak. (in + der Irak, wo?)', a: ['im'], w: 'im Irak.' }
  ]
};
