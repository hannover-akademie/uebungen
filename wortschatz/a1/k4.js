/* Wortschatztrainer – Netzwerk neu A1, Kapitel 4 „Guten Appetit!“
   Quellen: Übungsbuch Lernwortschatz S. 56–57 + Kursbuch „kurz und klar“ S. 53.
   Zusätzlich aus dem Kapitel: das Lebensmittel, der Einkaufszettel, das Grillfest, der Vormittag/vormittags, oft, satt, Redemittel beim Einkaufen und Essen.
   t: n = Nomen, v = Verb, x = Wort, z = Zahl, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe (nie Ablenker füreinander) */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['a1-4'] = {
  kurs: 'a1', k: 4, titel: 'Guten Appetit!', quelle: 'Lernwortschatz (ÜB S. 56–57) · kurz und klar (KB S. 53)',
  gruppen: [
    { de: 'Obst und Gemüse', ar: 'الفاكهة والخضروات' },
    { de: 'Backwaren, Fleisch, Milchprodukte', ar: 'المخبوزات واللحوم ومنتجات الألبان' },
    { de: 'andere Lebensmittel', ar: 'مواد غذائية أخرى' },
    { de: 'Getränke', ar: 'المشروبات' },
    { de: 'Geschäfte, Packungen und Maße', ar: 'المحلات والعبوات والمقادير' },
    { de: 'beim Einkaufen', ar: 'عند التسوّق' },
    { de: 'beim Essen: Mahlzeiten und Gerichte', ar: 'عند الأكل: الوجبات والأطباق' },
    { de: 'Tageszeiten', ar: 'أوقات اليوم' },
    { de: 'Redemittel: einkaufen und essen', ar: 'تعبيرات: التسوّق والأكل' },
    { de: 'andere wichtige Wörter und Wendungen', ar: 'كلمات وعبارات مهمة أخرى' }
  ],
  w: [
    // 0 Obst und Gemüse
    { g: 0, t: 'n', de: 'das Lebensmittel', pl: 'die Lebensmittel', ar: 'المادّة الغذائية', s: 'Wir kaufen {Lebensmittel} im Supermarkt.', sa: 'نشتري المواد الغذائية من السوبرماركت.' },
    { g: 0, t: 'n', de: 'das Obst', ar: 'الفاكهة', s: 'Das {Obst} ist frisch.', sa: 'الفاكهة طازجة.' },
    { g: 0, t: 'n', de: 'der Apfel', pl: 'die Äpfel', ar: 'التفّاحة', s: 'Der {Apfel} ist süß.', sa: 'التفّاحة حلوة.' },
    { g: 0, t: 'n', de: 'die Banane', pl: 'die Bananen', ar: 'الموزة', s: 'Ich esse eine {Banane}.', sa: 'آكل موزة.' },
    { g: 0, t: 'n', de: 'die Birne', pl: 'die Birnen', ar: 'الكمّثرى', s: 'Die {Birne} ist lecker.', sa: 'الكمّثرى لذيذة.' },
    { g: 0, t: 'n', de: 'das Gemüse', ar: 'الخضروات', s: 'Ich esse viel {Gemüse}.', sa: 'آكل كثيرًا من الخضروات.' },
    { g: 0, t: 'n', de: 'die Gurke', pl: 'die Gurken', ar: 'الخيارة', s: 'Wir brauchen eine {Gurke}.', sa: 'نحتاج خيارة.' },
    { g: 0, t: 'n', de: 'die Kartoffel', pl: 'die Kartoffeln', ar: 'البطاطس', s: 'Die {Kartoffeln} sind billig.', sa: 'البطاطس رخيصة.' },
    { g: 0, t: 'n', de: 'der Salat', pl: 'die Salate', ar: 'السلطة', s: 'Der {Salat} ist frisch.', sa: 'السلطة طازجة.' },
    { g: 0, t: 'n', de: 'die Tomate', pl: 'die Tomaten', ar: 'الطماطم', s: 'Ich kaufe ein Kilo {Tomaten}.', sa: 'أشتري كيلو طماطم.' },
    { g: 0, t: 'n', de: 'die Olive', pl: 'die Oliven', ar: 'الزيتونة', s: 'Ich mag {Oliven} sehr gern.', sa: 'أحبّ الزيتون كثيرًا.' },
    { g: 0, t: 'n', de: 'die Zwiebel', pl: 'die Zwiebeln', ar: 'البصلة', s: 'Ich schneide die {Zwiebel}.', sa: 'أقطّع البصلة.' },

    // 1 Backwaren, Fleisch, Milchprodukte
    { g: 1, t: 'n', de: 'das Brot', pl: 'die Brote', sg: 'brot', ar: 'الخبز', s: 'Das {Brot} ist frisch.', sa: 'الخبز طازج.' },
    { g: 1, t: 'n', de: 'das Brötchen', pl: 'die Brötchen', sg: 'brot', ar: 'الخبز الصغير (رغيف صغير)', s: 'Ich kaufe fünf {Brötchen}.', sa: 'أشتري خمسة أرغفة صغيرة.' },
    { g: 1, t: 'n', de: 'der Keks', pl: 'die Kekse', ar: 'البسكويت', s: 'Der {Keks} ist süß.', sa: 'البسكويت حلو.' },
    { g: 1, t: 'n', de: 'der Kuchen', pl: 'die Kuchen', ar: 'الكعكة', s: 'Der {Kuchen} schmeckt sehr gut.', sa: 'الكعكة طعمها جيد جدًّا.' },
    { g: 1, t: 'n', de: 'das Fleisch', ar: 'اللحم', s: 'Ich esse kein {Fleisch}.', sa: 'لا آكل اللحم.' },
    { g: 1, t: 'n', de: 'das Hähnchen', pl: 'die Hähnchen', ar: 'الدجاج', s: 'Das {Hähnchen} ist lecker.', sa: 'الدجاج لذيذ.' },
    { g: 1, t: 'n', de: 'der Schinken', pl: 'die Schinken', ar: 'لحم مقدَّد (غالبًا من الخنزير)', s: 'Ich esse keinen {Schinken}.', sa: 'لا آكل اللحم المقدَّد.' },
    { g: 1, t: 'n', de: 'die Wurst', pl: 'die Würste', sg: 'wurst', ar: 'السجق / النقانق', s: 'Die {Wurst} ist vom Rind.', sa: 'السجق من لحم البقر.' },
    { g: 1, t: 'n', de: 'das Würstchen', pl: 'die Würstchen', sg: 'wurst', ar: 'النقانق الصغيرة', s: 'Wir grillen {Würstchen}.', sa: 'نشوي نقانق صغيرة.' },
    { g: 1, t: 'n', de: 'die Butter', ar: 'الزبدة', s: 'Ich brauche noch {Butter}.', sa: 'ما زلت أحتاج زبدة.' },
    { g: 1, t: 'x', de: 'der/das Joghurt', f: 'Plural: die Joghurts', ar: 'الزبادي', s: 'Ich esse morgens {Joghurt}.', sa: 'آكل الزبادي صباحًا.' },
    { g: 1, t: 'n', de: 'der Käse', ar: 'الجبن', s: 'Der {Käse} kommt aus Holland.', sa: 'الجبن من هولندا.' },
    { g: 1, t: 'n', de: 'die Milch', ar: 'الحليب', s: 'Ich trinke Kaffee mit {Milch}.', sa: 'أشرب القهوة بالحليب.' },
    { g: 1, t: 'n', de: 'die Sahne', ar: 'القشدة', s: 'Möchten Sie Kuchen mit {Sahne}?', sa: 'هل تريد الكعكة بالقشدة؟' },

    // 2 andere Lebensmittel
    { g: 2, t: 'n', de: 'der Pfeffer', ar: 'الفلفل الأسود', s: 'Der Salat braucht {Pfeffer}.', sa: 'السلطة تحتاج فلفلًا أسود.' },
    { g: 2, t: 'n', de: 'das Salz', pl: 'die Salze', ar: 'الملح', s: 'Das {Salz} ist da.', sa: 'الملح هناك.' },
    { g: 2, t: 'n', de: 'der Zucker', ar: 'السكّر', s: 'Ich trinke Tee mit {Zucker}.', sa: 'أشرب الشاي بالسكّر.' },
    { g: 2, t: 'n', de: 'der Essig', pl: 'die Essige', ar: 'الخلّ', s: 'Der Salat braucht {Essig} und Öl.', sa: 'السلطة تحتاج خلًّا وزيتًا.' },
    { g: 2, t: 'n', de: 'das Öl', pl: 'die Öle', ar: 'الزيت', s: 'Das {Öl} ist teuer.', sa: 'الزيت غالٍ.' },
    { g: 2, t: 'n', de: 'die Nudel', pl: 'die Nudeln', ar: 'المعكرونة', s: 'Die Kinder essen gern {Nudeln}.', sa: 'الأطفال يحبّون أكل المعكرونة.' },
    { g: 2, t: 'n', de: 'der Reis', ar: 'الأرز', s: 'Wir essen {Reis} mit Gemüse.', sa: 'نأكل الأرز بالخضروات.' },
    { g: 2, t: 'n', de: 'das Ei', pl: 'die Eier', ar: 'البيضة', s: 'Ich esse ein {Ei} zum Frühstück.', sa: 'آكل بيضة في الفطور.' },
    { g: 2, t: 'n', de: 'der Fisch', pl: 'die Fische', ar: 'السمك', s: 'Der {Fisch} ist frisch.', sa: 'السمك طازج.' },
    { g: 2, t: 'n', de: 'die Schokolade', pl: 'die Schokoladen', ar: 'الشوكولاتة', s: 'Die {Schokolade} ist süß.', sa: 'الشوكولاتة حلوة.' },
    { g: 2, t: 'n', de: 'die Marmelade', pl: 'die Marmeladen', ar: 'المربّى', s: 'Ich esse Brot mit {Marmelade}.', sa: 'آكل الخبز بالمربّى.' },
    { g: 2, t: 'n', de: 'das Müsli', pl: 'die Müslis', ar: 'الموسلي (حبوب الإفطار)', s: 'Morgens esse ich {Müsli}.', sa: 'صباحًا آكل الموسلي.' },

    // 3 Getränke
    { g: 3, t: 'n', de: 'das Getränk', pl: 'die Getränke', ar: 'المشروب', s: 'Wir brauchen noch {Getränke}.', sa: 'ما زلنا نحتاج مشروبات.' },
    { g: 3, t: 'n', de: 'das Wasser', ar: 'الماء', s: 'Ich trinke viel {Wasser}.', sa: 'أشرب كثيرًا من الماء.' },
    { g: 3, t: 'n', de: 'der Saft', pl: 'die Säfte', ar: 'العصير', s: 'Der {Saft} ist süß.', sa: 'العصير حلو.' },
    { g: 3, t: 'n', de: 'die Limonade', pl: 'die Limonaden', ar: 'الليموناضة (مشروب غازيّ حلو)', s: 'Die Kinder trinken {Limonade}.', sa: 'الأطفال يشربون الليموناضة.' },
    { g: 3, t: 'n', de: 'die Cola', pl: 'die Colas', ar: 'الكولا', s: 'Eine {Cola}, bitte.', sa: 'كولا واحدة من فضلك.' },
    { g: 3, t: 'n', de: 'der Kaffee', pl: 'die Kaffees', ar: 'القهوة', s: 'Ich trinke morgens {Kaffee}.', sa: 'أشرب القهوة صباحًا.' },
    { g: 3, t: 'n', de: 'der Tee', pl: 'die Tees', ar: 'الشاي', s: 'Der {Tee} ist heiß.', sa: 'الشاي ساخن.' },

    // 4 Geschäfte, Packungen und Maße
    { g: 4, t: 'n', de: 'die Bäckerei', pl: 'die Bäckereien', ar: 'المخبز', s: 'Ich kaufe Brötchen in der {Bäckerei}.', sa: 'أشتري الأرغفة الصغيرة من المخبز.' },
    { g: 4, t: 'n', de: 'der Markt', pl: 'die Märkte', ar: 'السوق', s: 'Das Obst vom {Markt} ist frisch.', sa: 'الفاكهة من السوق طازجة.' },
    { g: 4, t: 'n', de: 'die Metzgerei', pl: 'die Metzgereien', ar: 'محلّ الجزارة', s: 'Ich kaufe Fleisch in der {Metzgerei}.', sa: 'أشتري اللحم من محلّ الجزارة.' },
    { g: 4, t: 'n', de: 'der Supermarkt', pl: 'die Supermärkte', ar: 'السوبرماركت', s: 'Der {Supermarkt} ist groß.', sa: 'السوبرماركت كبير.' },
    { g: 4, t: 'n', de: 'die Packung', pl: 'die Packungen', ar: 'العبوة', s: 'Ich brauche eine {Packung} Reis.', sa: 'أحتاج عبوة أرز.' },
    { g: 4, t: 'n', de: 'der Becher', pl: 'die Becher', ar: 'الكوب / العلبة الصغيرة (للزبادي)', s: 'Ich kaufe einen {Becher} Joghurt.', sa: 'أشتري علبة زبادي.' },
    { g: 4, t: 'n', de: 'die Dose', pl: 'die Dosen', ar: 'العلبة المعدنية', s: 'Ich kaufe eine {Dose} Tomaten.', sa: 'أشتري علبة طماطم معدنية.' },
    { g: 4, t: 'n', de: 'das Stück', pl: 'die Stücke', ar: 'القطعة', s: 'Ich möchte ein {Stück} Kuchen.', sa: 'أريد قطعة كعك.' },
    { g: 4, t: 'n', de: 'die Tüte', pl: 'die Tüten', ar: 'الكيس', s: 'Eine {Tüte}, bitte.', sa: 'كيسًا واحدًا من فضلك.' },
    { g: 4, t: 'n', de: 'das Gramm', f: 'Abkürzung: g', ar: 'الغرام', s: 'Ich möchte 200 {Gramm} Käse.', sa: 'أريد 200 غرام جبن.' },
    { g: 4, t: 'n', de: 'das Kilo', f: 'auch: das Kilogramm (kg)', ar: 'الكيلوغرام', s: 'Ein {Kilo} Tomaten, bitte.', sa: 'كيلو طماطم من فضلك.' },
    { g: 4, t: 'n', de: 'der Liter', f: 'Abkürzung: l', ar: 'اللتر', s: 'Ich kaufe einen {Liter} Milch.', sa: 'أشتري لترًا من الحليب.' },

    // 5 beim Einkaufen
    { g: 5, t: 'v', de: 'kaufen', sg: 'kaufen', ar: 'يشتري', s: 'Ich {kaufe} Brot.', sa: 'أشتري خبزًا.', konj: { ich: 'kaufe', du: 'kaufst', er: 'kauft', Sie: 'kaufen' } },
    { g: 5, t: 'v', de: 'einkaufen', f: 'ein|kaufen', sg: 'kaufen', ar: 'يتسوّق', s: 'Wir {kaufen} am Samstag {ein}.', sa: 'نتسوّق يوم السبت.' },
    { g: 5, t: 'n', de: 'der Einkaufswagen', pl: 'die Einkaufswagen', ar: 'عربة التسوّق', s: 'Der {Einkaufswagen} ist voll.', sa: 'عربة التسوّق ممتلئة.' },
    { g: 5, t: 'n', de: 'der Einkaufszettel', pl: 'die Einkaufszettel', ar: 'قائمة المشتريات', s: 'Hier ist der {Einkaufszettel}.', sa: 'هنا قائمة المشتريات.' },
    { g: 5, t: 'v', de: 'brauchen', ar: 'يحتاج', s: 'Wir {brauchen} Milch.', sa: 'نحتاج حليبًا.', konj: { ich: 'brauche', du: 'brauchst', er: 'braucht', Sie: 'brauchen' } },
    { g: 5, t: 'v', de: 'möchten', f: 'er möchte', ar: 'يودّ / يرغب في', s: 'Ich {möchte} ein Kilo Äpfel.', sa: 'أودّ كيلو تفّاح.', konj: { ich: 'möchte', du: 'möchtest', er: 'möchte', Sie: 'möchten' } },
    { g: 5, t: 'v', de: 'finden', ar: 'يجد', s: 'Wo {finde} ich Reis?', sa: 'أين أجد الأرز؟', konj: { ich: 'finde', du: 'findest', er: 'findet', Sie: 'finden' } },
    { g: 5, t: 'w', de: 'Entschuldigung, wo finde ich …?', sg: 'wo', ar: 'عذرًا، أين أجد …؟' },
    { g: 5, t: 'w', de: 'Wo gibt es …?', sg: 'wo', ar: 'أين يوجد …؟' },
    { g: 5, t: 'v', de: 'kosten', ar: 'يكلّف (ثمنه)', s: 'Was {kostet} der Käse?', sa: 'كم ثمن الجبن؟', konj: { ich: 'koste', du: 'kostest', er: 'kostet', Sie: 'kosten' } },
    { g: 5, t: 'n', de: 'der Preis', pl: 'die Preise', ar: 'السعر', s: 'Der {Preis} ist gut.', sa: 'السعر جيد.' },
    { g: 5, t: 'w', de: '… Euro, bitte.', ar: '… يورو من فضلك.' },
    { g: 5, t: 'w', de: 'Das macht …', ar: 'المبلغ المطلوب … / الحساب …' },
    { g: 5, t: 'n', de: 'der Kassenzettel', pl: 'die Kassenzettel', ar: 'إيصال الشراء', s: 'Hier ist Ihr {Kassenzettel}.', sa: 'هذا إيصال الشراء الخاص بك.' },
    { g: 5, t: 'x', de: 'teuer', ar: 'غالٍ', s: 'Der Käse ist {teuer}.', sa: 'الجبن غالٍ.' },
    { g: 5, t: 'v', de: 'wechseln', ar: 'يصرف (النقود)', s: 'Können Sie {wechseln}, bitte?', sa: 'هل يمكنك أن تصرف لي النقود، من فضلك؟', konj: { ich: 'wechsle', du: 'wechselst', er: 'wechselt', Sie: 'wechseln' } },
    { g: 5, t: 'w', de: 'Können Sie wechseln, bitte?', ar: 'هل يمكنك صرف النقود، من فضلك؟' },

    // 6 beim Essen: Mahlzeiten und Gerichte
    { g: 6, t: 'w', de: 'Guten Appetit!', ar: 'بالهناء والشفاء!' },
    { g: 6, t: 'w', de: 'Danke, gleichfalls.', ar: 'شكرًا، ولك مثل ذلك.' },
    { g: 6, t: 'n', de: 'das Essen', pl: 'die Essen', ar: 'الطعام / الوجبة', s: 'Das {Essen} ist gleich fertig.', sa: 'الطعام سيكون جاهزًا حالًا.' },
    { g: 6, t: 'v', de: 'essen', f: 'er isst', ar: 'يأكل', s: 'Lina {isst} morgens Müsli.', sa: 'لينا تأكل الموسلي صباحًا.', konj: { ich: 'esse', du: 'isst', er: 'isst', Sie: 'essen' } },
    { g: 6, t: 'v', de: 'trinken', ar: 'يشرب', s: 'Was {trinkst} du gern?', sa: 'ماذا تحبّ أن تشرب؟', konj: { ich: 'trinke', du: 'trinkst', er: 'trinkt', Sie: 'trinken' } },
    { g: 6, t: 'x', de: 'fertig', ar: 'جاهز', s: 'Das Essen ist gleich {fertig}.', sa: 'الطعام سيكون جاهزًا حالًا.' },
    { g: 6, t: 'v', de: 'mögen', f: 'er mag', ar: 'يحبّ', s: 'Ich {mag} Fisch sehr gern.', sa: 'أحبّ السمك كثيرًا.', konj: { ich: 'mag', du: 'magst', er: 'mag', Sie: 'mögen' } },
    { g: 6, t: 'v', de: 'nehmen', f: 'er nimmt', ar: 'يأخذ', s: 'Ich {nehme} noch Salat.', sa: 'آخذ مزيدًا من السلطة.', konj: { ich: 'nehme', du: 'nimmst', er: 'nimmt', Sie: 'nehmen' } },
    { g: 6, t: 'v', de: 'schmecken', ar: 'يكون طعمه (جيدًا)', s: 'Die Suppe {schmeckt} sehr gut.', sa: 'الحساء طعمه جيد جدًّا.', konj: { ich: 'schmecke', du: 'schmeckst', er: 'schmeckt', Sie: 'schmecken' } },
    { g: 6, t: 'w', de: 'Schmeckt\'s?', ar: 'هل الطعام لذيذ؟' },
    { g: 6, t: 'x', de: 'lecker', ar: 'لذيذ', s: 'Der Kuchen ist sehr {lecker}.', sa: 'الكعكة لذيذة جدًّا.' },
    { g: 6, t: 'x', de: 'süß', ar: 'حلو المذاق', s: 'Die Banane ist {süß}.', sa: 'الموزة حلوة.' },
    { g: 6, t: 'x', de: 'frisch', ar: 'طازج', s: 'Das Brot ist {frisch}.', sa: 'الخبز طازج.' },
    { g: 6, t: 'n', de: 'das Frühstück', pl: 'die Frühstücke', ar: 'الفطور', s: 'Zum {Frühstück} trinke ich Tee.', sa: 'في الفطور أشرب الشاي.' },
    { g: 6, t: 'v', de: 'frühstücken', ar: 'يتناول الفطور', s: 'Wir {frühstücken} um sieben Uhr.', sa: 'نتناول الفطور في الساعة السابعة.', konj: { ich: 'frühstücke', du: 'frühstückst', er: 'frühstückt', Sie: 'frühstücken' } },
    { g: 6, t: 'n', de: 'das Mittagessen', pl: 'die Mittagessen', ar: 'الغداء', s: 'Das {Mittagessen} ist fertig.', sa: 'الغداء جاهز.' },
    { g: 6, t: 'n', de: 'das Abendessen', pl: 'die Abendessen', ar: 'العشاء', s: 'Zum {Abendessen} gibt es Suppe.', sa: 'في العشاء يوجد حساء.' },
    { g: 6, t: 'n', de: 'das Gericht', pl: 'die Gerichte', ar: 'الطبق (الأكلة)', s: 'Koshari ist ein {Gericht} aus Ägypten.', sa: 'الكشري طبق من مصر.' },
    { g: 6, t: 'n', de: 'die Suppe', pl: 'die Suppen', ar: 'الحساء (الشوربة)', s: 'Die {Suppe} ist heiß.', sa: 'الحساء ساخن.' },
    { g: 6, t: 'n', de: 'die Pizza', f: 'Plural: die Pizzas / die Pizzen', ar: 'البيتزا', s: 'Die {Pizza} ist lecker.', sa: 'البيتزا لذيذة.' },
    { g: 6, t: 'n', de: 'die Pommes frites', f: 'nur Plural', ar: 'البطاطس المقليّة', s: 'Die Kinder essen gern {Pommes frites}.', sa: 'الأطفال يحبّون أكل البطاطس المقليّة.' },

    // 7 Tageszeiten
    { g: 7, t: 'n', de: 'der Morgen', pl: 'die Morgen', ar: 'الصباح', s: 'Am {Morgen} trinke ich Kaffee.', sa: 'في الصباح أشرب القهوة.' },
    { g: 7, t: 'x', de: 'morgens', ar: 'صباحًا (كل صباح)', s: 'Lina isst {morgens} Müsli.', sa: 'لينا تأكل الموسلي صباحًا.' },
    { g: 7, t: 'n', de: 'der Vormittag', pl: 'die Vormittage', ar: 'الضحى (قبل الظهر)', s: 'Am {Vormittag} arbeite ich.', sa: 'قبل الظهر أعمل.' },
    { g: 7, t: 'x', de: 'vormittags', ar: 'قبل الظهر (كل يوم)', s: '{Vormittags} trinke ich Tee.', sa: 'قبل الظهر أشرب الشاي.' },
    { g: 7, t: 'n', de: 'der Mittag', pl: 'die Mittage', ar: 'الظهر', s: 'Am {Mittag} esse ich in der Kantine.', sa: 'في الظهر آكل في مطعم الشركة.' },
    { g: 7, t: 'x', de: 'mittags', ar: 'ظهرًا (كل يوم)', s: '{Mittags} esse ich Reis.', sa: 'ظهرًا آكل الأرز.' },
    { g: 7, t: 'n', de: 'der Nachmittag', pl: 'die Nachmittage', ar: 'فترة بعد الظهر', s: 'Am {Nachmittag} trinken wir Tee.', sa: 'بعد الظهر نشرب الشاي.' },
    { g: 7, t: 'x', de: 'nachmittags', ar: 'بعد الظهر (كل يوم)', s: '{Nachmittags} esse ich Kuchen.', sa: 'بعد الظهر آكل الكعك.' },
    { g: 7, t: 'n', de: 'der Abend', pl: 'die Abende', ar: 'المساء', s: 'Am {Abend} kochen wir.', sa: 'في المساء نطبخ.' },
    { g: 7, t: 'x', de: 'abends', ar: 'مساءً (كل مساء)', s: '{Abends} esse ich wenig.', sa: 'مساءً آكل قليلًا.' },
    { g: 7, t: 'n', de: 'die Nacht', pl: 'die Nächte', ar: 'الليل', s: 'Die {Nacht} ist lang.', sa: 'الليل طويل.' },
    { g: 7, t: 'x', de: 'nachts', ar: 'ليلًا (كل ليلة)', s: 'Er arbeitet {nachts}.', sa: 'هو يعمل ليلًا.' },

    // 8 Redemittel (KB „kurz und klar“)
    { g: 8, t: 'w', de: 'Bitte? Was möchten Sie?', ar: 'تفضّل، ماذا تريد؟' },
    { g: 8, t: 'w', de: 'Ich möchte …', ar: 'أودّ … / أريد …' },
    { g: 8, t: 'w', de: 'Sonst noch etwas?', sg: 'nochwas', ar: 'هل تريد شيئًا آخر؟' },
    { g: 8, t: 'w', de: 'Ist das alles?', sg: 'nochwas', ar: 'هل هذا كل شيء؟' },
    { g: 8, t: 'w', de: 'Wie viel kostet …?', ar: 'كم ثمن …؟' },
    { g: 8, t: 'w', de: 'Möchtest du noch …?', ar: 'هل تريد المزيد من …؟' },
    { g: 8, t: 'w', de: 'Nein, danke. Ich bin satt.', ar: 'لا، شكرًا. لقد شبعت.' },
    { g: 8, t: 'x', de: 'satt', ar: 'شبعان', s: 'Danke, ich bin {satt}.', sa: 'شكرًا، أنا شبعان.' },
    { g: 8, t: 'x', de: 'oft', ar: 'كثيرًا / مرارًا', s: 'Ich trinke {oft} Tee.', sa: 'أشرب الشاي كثيرًا.' },

    // 9 andere wichtige Wörter und Wendungen
    { g: 9, t: 'n', de: 'die Einladung', pl: 'die Einladungen', ar: 'الدعوة', s: 'Danke für die {Einladung}!', sa: 'شكرًا على الدعوة!' },
    { g: 9, t: 'n', de: 'das Grillfest', pl: 'die Grillfeste', ar: 'حفلة الشواء', s: 'Das {Grillfest} ist am Samstag.', sa: 'حفلة الشواء يوم السبت.' },
    { g: 9, t: 'x', de: 'nett', ar: 'لطيف', s: 'Die Verkäuferin ist {nett}.', sa: 'البائعة لطيفة.' },
    { g: 9, t: 'x', de: 'gesund', ar: 'صحّيّ', s: 'Obst ist {gesund}.', sa: 'الفاكهة صحّيّة.' },
    { g: 9, t: 'v', de: 'waschen', f: 'er wäscht', ar: 'يغسل', s: 'Er {wäscht} das Obst.', sa: 'هو يغسل الفاكهة.', konj: { ich: 'wasche', du: 'wäschst', er: 'wäscht', Sie: 'waschen' } },
    { g: 9, t: 'v', de: 'schneiden', ar: 'يقطّع', s: 'Ich {schneide} die Tomaten.', sa: 'أقطّع الطماطم.', konj: { ich: 'schneide', du: 'schneidest', er: 'schneidet', Sie: 'schneiden' } },
    { g: 9, t: 'v', de: 'grillen', ar: 'يشوي', s: 'Wir {grillen} am Wochenende.', sa: 'نشوي في عطلة نهاية الأسبوع.', konj: { ich: 'grille', du: 'grillst', er: 'grillt', Sie: 'grillen' } },
    { g: 9, t: 'v', de: 'probieren', ar: 'يتذوّق / يجرّب', s: '{Probieren} Sie den Kuchen!', sa: 'تذوّق الكعكة!', konj: { ich: 'probiere', du: 'probierst', er: 'probiert', Sie: 'probieren' } },
    { g: 9, t: 'n', de: 'die Kantine', pl: 'die Kantinen', ar: 'مطعم الشركة (المقصف)', s: 'Mittags esse ich in der {Kantine}.', sa: 'ظهرًا آكل في مطعم الشركة.' },
    { g: 9, t: 'x', de: 'wenig', ar: 'قليل / قليلًا', s: 'Ich trinke {wenig} Kaffee.', sa: 'أشرب قليلًا من القهوة.' },
    { g: 9, t: 'x', de: 'vielleicht', ar: 'ربّما', s: '{Vielleicht} grillen wir am Sonntag.', sa: 'ربّما نشوي يوم الأحد.' },
    { g: 9, t: 'x', de: 'wichtig', ar: 'مهمّ', s: 'Das Frühstück ist {wichtig}.', sa: 'الفطور مهمّ.' }
  ],

  /* Redemittel „kurz und klar“ (KB S. 53): Frage → passende Reaktion. k = Thema (Reaktionen mit anderem k sind falsch) */
  dialog: [
    { k: 'einkauf', q: 'Bitte? Was möchten Sie?', qa: 'تفضّل، ماذا تريد؟', r: 'Ich möchte ein Kilo Tomaten, bitte.', ra: 'أريد كيلو طماطم من فضلك.' },
    { k: 'einkauf', q: 'Sonst noch etwas?', qa: 'هل تريد شيئًا آخر؟', r: 'Ja, ich brauche noch Butter.', ra: 'نعم، ما زلت أحتاج زبدة.' },
    { k: 'einkauf', q: 'Ist das alles?', qa: 'هل هذا كل شيء؟', r: 'Ja, das ist alles.', ra: 'نعم، هذا كل شيء.' },
    { k: 'einkauf', q: 'Haben Sie Oliven?', qa: 'هل عندكم زيتون؟', r: 'Ja, natürlich. Wie viel möchten Sie?', ra: 'نعم، بالطبع. كم تريد؟' },
    { k: 'wo', q: 'Entschuldigung, wo finde ich Reis?', qa: 'عذرًا، أين أجد الأرز؟', r: 'Dort links.', ra: 'هناك على اليسار.' },
    { k: 'wo', q: 'Wo gibt es Milch?', qa: 'أين يوجد الحليب؟', r: 'Dort rechts.', ra: 'هناك على اليمين.' },
    { k: 'preis', q: 'Was kostet der Käse?', qa: 'كم ثمن الجبن؟', r: 'Das kostet 2,50 Euro.', ra: 'ثمنه 2,50 يورو.' },
    { k: 'preis', q: 'Wie viel kosten die Äpfel?', qa: 'كم ثمن التفّاح؟', r: 'Sie kosten 3 Euro.', ra: 'ثمنه 3 يورو.' },
    { k: 'wechseln', q: 'Können Sie wechseln?', qa: 'هل يمكنك صرف النقود؟', r: 'Ja, Moment.', ra: 'نعم، لحظة.' },
    { k: 'essen', q: 'Guten Appetit!', qa: 'بالهناء والشفاء!', r: 'Danke, gleichfalls!', ra: 'شكرًا، ولك مثل ذلك!' },
    { k: 'essen', q: 'Möchtest du noch Salat?', qa: 'هل تريد المزيد من السلطة؟', r: 'Nein, danke. Ich bin satt.', ra: 'لا، شكرًا. لقد شبعت.' },
    { k: 'essen', q: 'Möchten Sie noch Suppe?', qa: 'هل تريد المزيد من الحساء؟ (رسمي)', r: 'Ja, bitte. Die Suppe schmeckt sehr gut.', ra: 'نعم، من فضلك. الحساء طعمه جيد جدًّا.' },
    { k: 'essen', q: 'Schmeckt\'s?', qa: 'هل الطعام لذيذ؟', r: 'Ja, das ist sehr lecker.', ra: 'نعم، إنه لذيذ جدًّا.' },
    { k: 'essen', q: 'Isst du gern Fisch?', qa: 'هل تحبّ أكل السمك؟', r: 'Ja, sehr gern.', ra: 'نعم، كثيرًا جدًّا.' },
    { k: 'essen', q: 'Trinken Sie gern Kaffee?', qa: 'هل تحبّ شرب القهوة؟ (رسمي)', r: 'Nein, nicht so gern.', ra: 'لا، ليس كثيرًا.' },
    { k: 'essen', q: 'Was isst du nicht gern?', qa: 'ما الذي لا تحبّ أكله؟', r: 'Ich mag keinen Fisch.', ra: 'لا أحبّ السمك.' },
    { k: 'essen', q: 'Was isst du zum Frühstück?', qa: 'ماذا تأكل في الفطور؟', r: 'Zum Frühstück esse ich Brot und Käse.', ra: 'في الفطور آكل الخبز والجبن.' }
  ],
  dialogThemen: {
    einkauf: ['Gespräche beim Einkauf', 'محادثات عند التسوّق'],
    wo: ['im Geschäft etwas suchen', 'البحث عن شيء في المحلّ'],
    preis: ['nach dem Preis fragen', 'السؤال عن السعر'],
    wechseln: ['an der Kasse', 'عند الدفع'],
    essen: ['beim Essen und über Vorlieben sprechen', 'عند الأكل والحديث عمّا نحبّ']
  },

  /* Situationen für die Kapitelprüfung: a = richtige Wendung (= Eintrag in w), d = 3 Ablenker, die in der Situation NICHT passen */
  sit: [
    { a: 'Guten Appetit!', d: ['Danke, gleichfalls.', 'Ist das alles?', 'Können Sie wechseln, bitte?'], s: 'Das Essen ist fertig. Sie sind mit Freunden am Tisch. Sie beginnen zu essen.', sa: 'الطعام جاهز، وأنت مع أصدقائك على المائدة وتبدؤون الأكل.' },
    { a: 'Danke, gleichfalls.', d: ['Schmeckt\'s?', 'Sonst noch etwas?', 'Können Sie wechseln, bitte?'], s: 'Ihr Kollege in der Kantine sagt: „Guten Appetit!“', sa: 'زميلك في مطعم الشركة يقول: بالهناء والشفاء!' },
    { a: 'Schmeckt\'s?', d: ['Ist das alles?', 'Können Sie wechseln, bitte?', 'Wo gibt es …?'], s: 'Sie kochen für Ihren Gast. Er isst. Sie möchten wissen: Ist das Essen lecker?', sa: 'تطبخ لضيفك وهو يأكل، وتريد أن تعرف: هل الطعام لذيذ؟' },
    { a: 'Können Sie wechseln, bitte?', d: ['Guten Appetit!', 'Danke, gleichfalls.', 'Schmeckt\'s?'], s: 'Die Brötchen kosten 2 Euro. Sie haben nur einen 50-Euro-Schein.', sa: 'الأرغفة الصغيرة ثمنها 2 يورو، ومعك ورقة 50 يورو فقط.' },
    { a: 'Entschuldigung, wo finde ich …?', d: ['Können Sie wechseln, bitte?', 'Guten Appetit!', 'Ist das alles?'], s: 'Sie sind im Supermarkt und suchen Reis. Sie fragen einen Verkäufer.', sa: 'أنت في السوبرماركت وتبحث عن الأرز، فتسأل بائعًا.' },
    { a: 'Sonst noch etwas?', d: ['Guten Appetit!', 'Danke, gleichfalls.', 'Schmeckt\'s?'], s: 'Sie arbeiten in der Bäckerei. Eine Frau kauft Brötchen. Sie fragen: Möchte sie noch etwas?', sa: 'تعمل في المخبز، وامرأة تشتري أرغفة صغيرة. تسألها: هل تريد شيئًا آخر؟' },
    { a: 'Das macht …', d: ['Guten Appetit!', 'Danke, gleichfalls.', 'Wo gibt es …?'], s: 'Sie arbeiten im Supermarkt an der Kasse. Ein Mann kauft Milch und Brot. Sie sagen den Preis.', sa: 'تعمل على صندوق الدفع في السوبرماركت، ورجل يشتري حليبًا وخبزًا. تقول له المبلغ.' },
    { a: 'Nein, danke. Ich bin satt.', d: ['Ja, bitte. Der Kuchen ist sehr lecker.', 'Guten Appetit!', 'Können Sie wechseln, bitte?'], s: 'Ihre Freundin fragt: „Möchtest du noch Kuchen?“ Sie möchten nichts mehr essen.', sa: 'صديقتك تسأل: هل تريد المزيد من الكعك؟ وأنت لا تريد أن تأكل أكثر.' },
    { a: 'Bitte? Was möchten Sie?', d: ['Guten Appetit!', 'Danke, gleichfalls.', 'Nein, danke. Ich bin satt.'], s: 'Sie arbeiten auf dem Markt. Eine Frau kommt. Sie fragen sie.', sa: 'تعمل في السوق، وتأتي امرأة. ماذا تسألها؟' },
    { a: 'Ich möchte …', d: ['Sonst noch etwas?', 'Guten Appetit!', 'Danke, gleichfalls.'], s: 'Sie sind in der Bäckerei. Die Verkäuferin fragt: „Bitte? Was möchten Sie?“', sa: 'أنت في المخبز، والبائعة تسأل: تفضّل، ماذا تريد؟' },
    { a: 'Wie viel kostet …?', d: ['Guten Appetit!', 'Danke, gleichfalls.', 'Nein, danke. Ich bin satt.'], s: 'Sie sind auf dem Markt. Sie möchten den Preis vom Käse wissen.', sa: 'أنت في السوق وتريد أن تعرف سعر الجبن.' },
    { a: 'Möchtest du noch …?', d: ['Wie viel kostet …?', 'Wo gibt es …?', 'Können Sie wechseln, bitte?'], s: 'Ihr Freund isst bei Ihnen. Sein Teller ist leer. Sie fragen ihn.', sa: 'صديقك يأكل عندك، وطبقه فارغ. ماذا تسأله؟' }
  ],

  /* Lückentexte für die Kapitelprüfung: (n:Lösung) im Text, bank = Auswahl für alle Lücken (jedes Wort passt nur an EINE Stelle) */
  texte: [
    {
      titel: 'Auf dem Markt', titelAr: 'في السوق',
      text: 'Verkäufer: Guten Tag! Bitte? Was (1:möchten) Sie?\nKundin: Ich möchte ein (2:Kilo) Tomaten und zwei Gurken, bitte.\nVerkäufer: Sonst noch (3:etwas)?\nKundin: Ja, ich (4:brauche) noch Zwiebeln. Was (5:kosten) die Zwiebeln?\nVerkäufer: Ein Kilo kostet 1,80 Euro. Ist das (6:alles)?\nKundin: Ja, danke.\nVerkäufer: Das (7:macht) 6,40 Euro, bitte.',
      bank: ['alles', 'brauche', 'etwas', 'Kilo', 'kosten', 'Liter', 'macht', 'möchten', 'schmeckt']
    },
    {
      titel: 'Mein Essen', titelAr: 'طعامي',
      text: 'Morgens (1:frühstücke) ich um sieben Uhr. Ich esse Brot mit Butter und (2:Marmelade). Ich trinke Kaffee mit (3:Milch).\nMittags esse ich in der (4:Kantine). Das Essen dort ist nicht (5:teuer).\n(6:Abends) koche ich für meine Familie. Wir essen Reis, Gemüse und Hähnchen. Schinken esse ich nicht.',
      bank: ['Abends', 'frühstücke', 'Kantine', 'Liter', 'Marmelade', 'Milch', 'schneiden', 'teuer']
    }
  ]
};
