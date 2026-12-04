/* Wortschatztrainer – Netzwerk neu A1, Kapitel 9 „Meine Wohnung“
   Quellen: Übungsbuch Lernwortschatz S. 120–121 + Kursbuch „kurz und klar“ S. 109.
   Zusätzlich aus dem Kapitel: stehen, liegen, hängen, mitbringen, mitkommen, die Einladung, die Verabredung, hoffentlich, echt, wirklich, laut, teuer, langweilig, Redemittel Einladung / Gefallen.
   t: n = Nomen, v = Verb, x = Wort, z = Zahl, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe (nie Ablenker füreinander) */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['a1-9'] = {
  kurs: 'a1', k: 9, titel: 'Meine Wohnung', quelle: 'Lernwortschatz (ÜB S. 120–121) · kurz und klar (KB S. 109)',
  gruppen: [
    { de: 'Wohnformen', ar: 'أنواع السكن' },
    { de: 'Zimmer', ar: 'الغرف' },
    { de: 'eine Wohnung beschreiben', ar: 'وصف شقّة' },
    { de: 'Möbel und Geräte', ar: 'الأثاث والأجهزة' },
    { de: 'Umzug', ar: 'الانتقال إلى سكن جديد' },
    { de: 'Ortsangaben', ar: 'حروف المكان' },
    { de: 'Farben', ar: 'الألوان' },
    { de: 'Redemittel: Einladung und Gefallen', ar: 'تعبيرات: الدعوة والإعجاب' },
    { de: 'andere wichtige Wörter und Wendungen', ar: 'كلمات وعبارات مهمة أخرى' }
  ],
  w: [
    // 0 Wohnformen
    { g: 0, t: 'n', de: 'die Wohnung', pl: 'die Wohnungen', ar: 'الشقّة', s: 'Die {Wohnung} hat drei Zimmer.', sa: 'الشقّة فيها ثلاث غرف.' },
    { g: 0, t: 'n', de: 'das Hochhaus', pl: 'die Hochhäuser', ar: 'البرج السكنيّ (العمارة العالية)', s: 'Ich wohne im 15. Stock in einem {Hochhaus}.', sa: 'أسكن في الطابق الخامس عشر في برج سكنيّ.' },
    { g: 0, t: 'n', de: 'die WG', pl: 'die WGs', f: 'die Wohngemeinschaft', ar: 'السكن المشترك', s: 'In der {WG} wohnen drei Studenten zusammen.', sa: 'في السكن المشترك يسكن ثلاثة طلاب معًا.' },
    { g: 0, t: 'n', de: 'das Apartment', pl: 'die Apartments', ar: 'الشقّة الصغيرة (الأستوديو)', s: 'Das {Apartment} hat nur ein Zimmer.', sa: 'الأستوديو فيه غرفة واحدة فقط.' },
    { g: 0, t: 'n', de: 'das Reihenhaus', pl: 'die Reihenhäuser', ar: 'البيت المتلاصق (في صفّ بيوت)', s: 'Wir wohnen in einem {Reihenhaus} mit Garten.', sa: 'نسكن في بيت متلاصق مع حديقة.' },

    // 1 Zimmer
    { g: 1, t: 'n', de: 'der Raum', pl: 'die Räume', ar: 'الحجرة / المكان', s: 'Die Wohnung hat vier {Räume}.', sa: 'الشقّة فيها أربع حجرات.' },
    { g: 1, t: 'n', de: 'das Bad', pl: 'die Bäder', ar: 'الحمّام', s: 'Im {Bad} gibt es eine Dusche.', sa: 'في الحمّام يوجد دُش.' },
    { g: 1, t: 'n', de: 'die Dusche', pl: 'die Duschen', ar: 'الدُّش', s: 'Ich gehe unter die {Dusche}.', sa: 'أذهب تحت الدُّش.' },
    { g: 1, t: 'n', de: 'der Flur', pl: 'die Flure', ar: 'الممرّ (الطُّرقة)', s: 'Die Schuhe stehen im {Flur}.', sa: 'الأحذية في الممرّ.' },
    { g: 1, t: 'n', de: 'die Küche', pl: 'die Küchen', ar: 'المطبخ', s: 'Wir kochen in der {Küche}.', sa: 'نطبخ في المطبخ.' },
    { g: 1, t: 'n', de: 'das Schlafzimmer', pl: 'die Schlafzimmer', ar: 'غرفة النوم', s: 'Das Bett steht im {Schlafzimmer}.', sa: 'السرير في غرفة النوم.' },
    { g: 1, t: 'n', de: 'das Wohnzimmer', pl: 'die Wohnzimmer', ar: 'غرفة المعيشة', s: 'Das Sofa steht im {Wohnzimmer}.', sa: 'الأريكة في غرفة المعيشة.' },
    { g: 1, t: 'n', de: 'das Kinderzimmer', pl: 'die Kinderzimmer', ar: 'غرفة الأطفال', s: 'Die Kinder spielen im {Kinderzimmer}.', sa: 'الأطفال يلعبون في غرفة الأطفال.' },
    { g: 1, t: 'n', de: 'der Balkon', pl: 'die Balkone', ar: 'الشرفة (البلكونة)', s: 'Ich trinke Kaffee auf dem {Balkon}.', sa: 'أشرب القهوة في البلكونة.' },
    { g: 1, t: 'n', de: 'die Terrasse', pl: 'die Terrassen', ar: 'التراس', s: 'Im Sommer essen wir auf der {Terrasse}.', sa: 'في الصيف نأكل في التراس.' },
    { g: 1, t: 'n', de: 'der Garten', pl: 'die Gärten', ar: 'الحديقة', s: 'Die Kinder spielen im {Garten}, nicht im Haus.', sa: 'الأطفال يلعبون في الحديقة، لا في البيت.' },
    { g: 1, t: 'n', de: 'die Treppe', pl: 'die Treppen', ar: 'السُّلَّم (الدَّرَج)', s: 'Ich gehe die {Treppe} nach oben.', sa: 'أصعد السُّلَّم إلى أعلى.' },
    { g: 1, t: 'n', de: 'die Tür', pl: 'die Türen', ar: 'الباب', s: 'Es klingelt an der {Tür}.', sa: 'جرس الباب يرنّ.' },
    { g: 1, t: 'n', de: 'die Decke', pl: 'die Decken', ar: 'السقف', s: 'Die Lampe hängt an der {Decke}.', sa: 'المصباح معلّق في السقف.' },

    // 2 eine Wohnung beschreiben
    { g: 2, t: 'n', de: 'das Erdgeschoss', pl: 'die Erdgeschosse', ar: 'الطابق الأرضيّ', s: 'Ich wohne im {Erdgeschoss}, nicht im ersten Stock.', sa: 'أسكن في الطابق الأرضيّ، لا في الطابق الأول.' },
    { g: 2, t: 'n', de: 'der Stock', pl: 'die Stöcke', ar: 'الطابق', s: 'Die Wohnung ist im zweiten {Stock}.', sa: 'الشقّة في الطابق الثاني.' },
    { g: 2, t: 'n', de: 'die Lage', ar: 'الموقع', s: 'Die {Lage} der Wohnung ist super.', sa: 'موقع الشقّة رائع.' },
    { g: 2, t: 'n', de: 'die Nähe', ar: 'القُرب', s: 'Der Bahnhof ist in der {Nähe}.', sa: 'المحطّة قريبة.' },
    { g: 2, t: 'n', de: 'das Zentrum', pl: 'die Zentren', ar: 'وسط المدينة (المركز)', s: 'Die Wohnung liegt im {Zentrum}.', sa: 'الشقّة تقع في وسط المدينة.' },
    { g: 2, t: 'x', de: 'zentral', ar: 'مركزيّ (في مكان مركزيّ)', s: 'Die Lage ist {zentral}.', sa: 'الموقع مركزيّ.' },
    { g: 2, t: 'x', de: 'direkt', ar: 'مباشرةً', s: 'Die Wohnung ist {direkt} am Bahnhof.', sa: 'الشقّة بجانب المحطّة مباشرةً.' },
    { g: 2, t: 'x', de: 'weit', ar: 'بعيد', s: 'Es ist nicht {weit} zur Uni.', sa: 'الجامعة ليست بعيدة.' },
    { g: 2, t: 'x', de: 'billig', sg: 'billig', ar: 'رخيص', s: 'Die Miete ist sehr {billig}.', sa: 'الإيجار رخيص جدًّا.' },
    { g: 2, t: 'x', de: 'günstig', sg: 'billig', ar: 'مناسب السعر', s: 'Das Sofa ist {günstig}, nur 50 Euro.', sa: 'الأريكة سعرها مناسب، 50 يورو فقط.' },
    { g: 2, t: 'x', de: 'teuer', ar: 'غالٍ', s: 'Die Wohnung kostet 2000 Euro. Sie ist zu {teuer}.', sa: 'الشقّة تكلّف 2000 يورو. إنّها غالية جدًّا.' },
    { g: 2, t: 'x', de: 'laut', ar: 'صاخب (عالي الصوت)', s: 'Die Wohnung ist an der Straße. Sie ist {laut}.', sa: 'الشقّة على الشارع. إنّها صاخبة.' },
    { g: 2, t: 'x', de: 'dunkel', ar: 'مظلم', s: 'Das Zimmer hat kein Fenster. Es ist {dunkel}.', sa: 'الغرفة ليس فيها نافذة. إنّها مظلمة.' },
    { g: 2, t: 'x', de: 'hell', ar: 'مضيء', s: 'Das Zimmer hat große Fenster. Es ist sehr {hell}.', sa: 'الغرفة فيها نوافذ كبيرة. إنّها مضيئة جدًّا.' },
    { g: 2, t: 'x', de: 'gemütlich', sg: 'urteil', ar: 'مريح (دافئ ولطيف)', s: 'Ich finde die Wohnung echt {gemütlich}.', sa: 'أجد الشقّة مريحة حقًّا.' },
    { g: 2, t: 'x', de: 'elegant', sg: 'urteil', ar: 'أنيق', s: 'Die Möbel sind sehr {elegant}.', sa: 'الأثاث أنيق جدًّا.' },
    { g: 2, t: 'n', de: 'der Blick', pl: 'die Blicke', ar: 'المنظر (الإطلالة)', s: 'Der {Blick} aus dem Fenster ist toll.', sa: 'المنظر من النافذة رائع.' },
    { g: 2, t: 'v', de: 'aussehen', f: 'aus|sehen, er sieht aus', ar: 'يبدو (شكله)', s: 'Die Wohnung {sieht} schön {aus}.', sa: 'الشقّة تبدو جميلة.' },

    // 3 Möbel und Geräte
    { g: 3, t: 'n', de: 'die Möbel', f: 'nur Plural', ar: 'الأثاث', s: 'Wir kaufen neue {Möbel} für die Wohnung.', sa: 'نشتري أثاثًا جديدًا للشقّة.' },
    { g: 3, t: 'n', de: 'das Gerät', pl: 'die Geräte', ar: 'الجهاز', s: 'Der Herd ist ein {Gerät} in der Küche.', sa: 'الموقد جهاز في المطبخ.' },
    { g: 3, t: 'n', de: 'die Lampe', pl: 'die Lampen', ar: 'المصباح (اللمبة)', s: 'Die {Lampe} auf dem Schreibtisch ist neu.', sa: 'المصباح على المكتب جديد.' },
    { g: 3, t: 'n', de: 'das Licht', pl: 'die Lichter', ar: 'الضوء', s: 'Es ist dunkel. Ich brauche {Licht}.', sa: 'الجوّ مظلم. أحتاج ضوءًا.' },
    { g: 3, t: 'n', de: 'die Pflanze', pl: 'die Pflanzen', sg: 'pflanze', ar: 'النبات', s: 'Die {Pflanze} braucht Wasser.', sa: 'النبات يحتاج ماءً.' },
    { g: 3, t: 'n', de: 'das Regal', pl: 'die Regale', ar: 'الرفّ', s: 'Die Bücher stehen im {Regal}.', sa: 'الكتب على الرفّ.' },
    { g: 3, t: 'n', de: 'der Schrank', pl: 'die Schränke', ar: 'الخزانة (الدولاب)', s: 'Die Kleider sind im {Schrank}.', sa: 'الملابس في الدولاب.' },
    { g: 3, t: 'n', de: 'der Schreibtisch', pl: 'die Schreibtische', ar: 'المكتب (طاولة الكتابة)', s: 'Ich arbeite am {Schreibtisch}.', sa: 'أعمل على المكتب.' },
    { g: 3, t: 'n', de: 'der Sessel', pl: 'die Sessel', ar: 'الكرسيّ المريح (الفوتيه)', s: 'Opa sitzt im {Sessel}.', sa: 'الجدّ يجلس في الفوتيه.' },
    { g: 3, t: 'n', de: 'das Sofa', pl: 'die Sofas', ar: 'الأريكة (الكنبة)', s: 'Wir sitzen auf dem {Sofa} im Wohnzimmer.', sa: 'نجلس على الكنبة في غرفة المعيشة.' },
    { g: 3, t: 'n', de: 'der Stuhl', pl: 'die Stühle', ar: 'الكرسيّ', s: 'Am Tisch stehen vier {Stühle}.', sa: 'حول الطاولة أربعة كراسٍ.' },
    { g: 3, t: 'n', de: 'der Tisch', pl: 'die Tische', ar: 'الطاولة', s: 'Das Essen steht auf dem {Tisch}.', sa: 'الطعام على الطاولة.' },
    { g: 3, t: 'n', de: 'der Teppich', pl: 'die Teppiche', ar: 'السجّادة', s: 'Der {Teppich} liegt auf dem Boden.', sa: 'السجّادة على الأرض.' },
    { g: 3, t: 'n', de: 'das Bett', pl: 'die Betten', ar: 'السرير', s: 'Ich schlafe im {Bett}.', sa: 'أنام في السرير.' },
    { g: 3, t: 'n', de: 'der Fernseher', pl: 'die Fernseher', ar: 'التلفاز (الجهاز)', s: 'Der {Fernseher} ist kaputt. Ich kann keinen Film sehen.', sa: 'التلفاز معطّل. لا أستطيع أن أشاهد فيلمًا.' },
    { g: 3, t: 'n', de: 'der Herd', pl: 'die Herde', ar: 'الموقد (البوتاجاز)', s: 'Ich koche auf dem {Herd}.', sa: 'أطبخ على البوتاجاز.' },
    { g: 3, t: 'n', de: 'die Kaffeemaschine', pl: 'die Kaffeemaschinen', ar: 'ماكينة القهوة', s: 'Die {Kaffeemaschine} macht Kaffee.', sa: 'ماكينة القهوة تعمل قهوة.' },
    { g: 3, t: 'n', de: 'der Kühlschrank', pl: 'die Kühlschränke', ar: 'الثلّاجة', s: 'Die Milch ist im {Kühlschrank}.', sa: 'الحليب في الثلّاجة.' },
    { g: 3, t: 'n', de: 'die Spülmaschine', pl: 'die Spülmaschinen', ar: 'غسّالة الأطباق', s: 'Die Teller sind in der {Spülmaschine}.', sa: 'الأطباق في غسّالة الأطباق.' },
    { g: 3, t: 'n', de: 'die Waschmaschine', pl: 'die Waschmaschinen', ar: 'غسّالة الملابس', s: 'Die Kleidung ist in der {Waschmaschine}.', sa: 'الملابس في الغسّالة.' },
    { g: 3, t: 'v', de: 'stehen', ar: 'يقف / موضوع (واقفًا)', s: 'Der Schrank {steht} im Flur.', sa: 'الدولاب موجود في الممرّ.', konj: { ich: 'stehe', du: 'stehst', er: 'steht', Sie: 'stehen' } },
    { g: 3, t: 'v', de: 'liegen', ar: 'يرقد / موضوع (مُمَدَّدًا)', s: 'Das Buch {liegt} auf dem Tisch.', sa: 'الكتاب موضوع على الطاولة.', konj: { ich: 'liege', du: 'liegst', er: 'liegt', Sie: 'liegen' } },
    { g: 3, t: 'v', de: 'hängen', ar: 'معلَّق / يُعلِّق', s: 'Das Bild {hängt} an der Wand.', sa: 'الصورة معلّقة على الحائط.', konj: { ich: 'hänge', du: 'hängst', er: 'hängt', Sie: 'hängen' } },

    // 4 Umzug
    { g: 4, t: 'n', de: 'die Anzeige', pl: 'die Anzeigen', ar: 'الإعلان', s: 'Ich lese eine {Anzeige} in der Zeitung.', sa: 'أقرأ إعلانًا في الجريدة.' },
    { g: 4, t: 'v', de: 'besichtigen', ar: 'يعاين (يزور ويشاهد)', s: 'Wir {besichtigen} heute eine Wohnung.', sa: 'نعاين اليوم شقّة.', konj: { ich: 'besichtige', du: 'besichtigst', er: 'besichtigt', Sie: 'besichtigen' } },
    { g: 4, t: 'v', de: 'unterschreiben', ar: 'يوقّع', s: 'Ich {unterschreibe} den Vertrag.', sa: 'أوقّع العقد.', konj: { ich: 'unterschreibe', du: 'unterschreibst', er: 'unterschreibt', Sie: 'unterschreiben' } },
    { g: 4, t: 'n', de: 'der Vertrag', pl: 'die Verträge', ar: 'العقد', s: 'Der {Vertrag} ist für zwei Jahre.', sa: 'العقد لمدّة سنتين.' },
    { g: 4, t: 'v', de: 'vermieten', ar: 'يؤجِّر (لغيره)', s: 'Herr Kurz {vermietet} seine Wohnung an Studenten.', sa: 'السيد كورتس يؤجّر شقّته للطلاب.', konj: { ich: 'vermiete', du: 'vermietest', er: 'vermietet', Sie: 'vermieten' } },
    { g: 4, t: 'v', de: 'mieten', ar: 'يستأجر', s: 'Ich {miete} die Wohnung von Herrn Kurz.', sa: 'أستأجر الشقّة من السيد كورتس.', konj: { ich: 'miete', du: 'mietest', er: 'mietet', Sie: 'mieten' } },
    { g: 4, t: 'n', de: 'die Miete', pl: 'die Mieten', ar: 'الإيجار', s: 'Die {Miete} ist 600 Euro im Monat.', sa: 'الإيجار 600 يورو في الشهر.' },
    { g: 4, t: 'n', de: 'der Vermieter', pl: 'die Vermieter', ar: 'المؤجِّر (صاحب الشقّة)', s: 'Der {Vermieter} heißt Herr Kurz.', sa: 'المؤجّر اسمه السيد كورتس.' },
    { g: 4, t: 'v', de: 'packen', ar: 'يحزم (يعبّئ)', s: 'Wir {packen} für den Umzug.', sa: 'نحزم الأغراض من أجل النقل.', konj: { ich: 'packe', du: 'packst', er: 'packt', Sie: 'packen' } },
    { g: 4, t: 'v', de: 'ziehen', sg: 'umziehen', ar: 'ينتقل (إلى مكان)', s: 'Wir {ziehen} in eine neue Wohnung.', sa: 'ننتقل إلى شقّة جديدة.', konj: { ich: 'ziehe', du: 'ziehst', er: 'zieht', Sie: 'ziehen' } },
    { g: 4, t: 'v', de: 'umziehen', f: 'um|ziehen', sg: 'umziehen', ar: 'ينقل سكنه', s: 'Wir {ziehen} nächste Woche {um}.', sa: 'سننقل سكننا الأسبوع القادم.' },
    { g: 4, t: 'n', de: 'der Umzug', pl: 'die Umzüge', ar: 'النقل (تغيير السكن)', s: 'Der {Umzug} ist am Samstag.', sa: 'النقل يوم السبت.' },
    { g: 4, t: 'v', de: 'stellen', ar: 'يضع (واقفًا)', s: 'Ich {stelle} den Schrank ins Bad.', sa: 'أضع الدولاب في الحمّام.', konj: { ich: 'stelle', du: 'stellst', er: 'stellt', Sie: 'stellen' } },
    { g: 4, t: 'n', de: 'die Feier', pl: 'die Feiern', ar: 'الحفلة', s: 'Nach dem Umzug machen wir eine {Feier}.', sa: 'بعد النقل نقيم حفلة.' },

    // 5 Ortsangaben
    { g: 5, t: 'x', de: 'hinter', ar: 'خلف', s: 'Der Garten ist {hinter} dem Haus, nicht vor dem Haus.', sa: 'الحديقة خلف البيت، لا أمامه.' },
    { g: 5, t: 'x', de: 'neben', ar: 'بجانب', s: 'Ich wohne {neben} meiner Schwester. Sie ist meine Nachbarin.', sa: 'أسكن بجانب أختي. إنّها جارتي.' },
    { g: 5, t: 'x', de: 'über', ar: 'فوق', s: 'Das Bild hängt {über} dem Sofa.', sa: 'الصورة معلّقة فوق الكنبة.' },
    { g: 5, t: 'x', de: 'unter', ar: 'تحت', s: 'Der Hund schläft {unter} dem Tisch.', sa: 'الكلب ينام تحت الطاولة.' },
    { g: 5, t: 'x', de: 'zwischen', ar: 'بين', s: 'Das Sofa steht {zwischen} dem Tisch und dem Schrank.', sa: 'الكنبة بين الطاولة والدولاب.' },

    // 6 Farben
    { g: 6, t: 'x', de: 'blau', ar: 'أزرق', s: 'Der Himmel ist {blau}.', sa: 'السماء زرقاء.' },
    { g: 6, t: 'x', de: 'braun', ar: 'بنّيّ', s: 'Schokolade ist {braun}.', sa: 'الشوكولاتة بنّية.' },
    { g: 6, t: 'x', de: 'gelb', ar: 'أصفر', s: 'Die Banane ist {gelb}.', sa: 'الموزة صفراء.' },
    { g: 6, t: 'x', de: 'grau', ar: 'رماديّ', s: 'Elefanten sind {grau}.', sa: 'الفيلة رمادية.' },
    { g: 6, t: 'x', de: 'grün', ar: 'أخضر', s: 'Die Blätter am Baum sind {grün}.', sa: 'أوراق الشجرة خضراء.' },
    { g: 6, t: 'x', de: 'lila', ar: 'بنفسجيّ', s: 'Rot und Blau zusammen ist {lila}.', sa: 'الأحمر والأزرق معًا يصبحان بنفسجيًّا.' },
    { g: 6, t: 'x', de: 'orange', ar: 'برتقاليّ (لون)', s: 'Die Orange ist {orange}.', sa: 'البرتقالة لونها برتقاليّ.' },
    { g: 6, t: 'x', de: 'rot', ar: 'أحمر', s: 'Die Tomate ist {rot}.', sa: 'الطماطم حمراء.' },
    { g: 6, t: 'x', de: 'schwarz', ar: 'أسود', s: 'In der Nacht ist der Himmel {schwarz}.', sa: 'في الليل تكون السماء سوداء.' },
    { g: 6, t: 'x', de: 'weiß', ar: 'أبيض', s: 'Schnee ist {weiß}.', sa: 'الثلج أبيض.' },

    // 7 Redemittel: Einladung und Gefallen (KB „kurz und klar“)
    { g: 7, t: 'n', de: 'die Einladung', pl: 'die Einladungen', ar: 'الدعوة', s: 'Vielen Dank für die {Einladung}!', sa: 'شكرًا جزيلًا على الدعوة!' },
    { g: 7, t: 'v', de: 'mitbringen', f: 'mit|bringen', ar: 'يُحضِر معه', s: 'Ich {bringe} einen Salat {mit}.', sa: 'سأُحضِر معي سلطة.' },
    { g: 7, t: 'v', de: 'mitkommen', f: 'mit|kommen', ar: 'يأتي معه', s: 'Mein Freund {kommt} auch {mit}.', sa: 'صديقي سيأتي معي أيضًا.' },
    { g: 7, t: 'n', de: 'die Verabredung', pl: 'die Verabredungen', ar: 'الموعد (مع شخص)', s: 'Am Samstag habe ich eine {Verabredung}.', sa: 'يوم السبت عندي موعد.' },
    { g: 7, t: 'x', de: 'hoffentlich', ar: 'إن شاء الله / أتمنّى أن', s: 'Wir sehen uns {hoffentlich} bald.', sa: 'أتمنّى أن نلتقي قريبًا.' },
    { g: 7, t: 'w', de: 'Ich freue mich auf die Feier.', ar: 'أنا متشوّق للحفلة.' },
    { g: 7, t: 'w', de: 'Kann ich etwas mitbringen?', ar: 'هل يمكنني أن أُحضِر شيئًا؟' },
    { g: 7, t: 'w', de: 'Kann mein Freund mitkommen?', ar: 'هل يمكن لصديقي أن يأتي معي؟' },
    { g: 7, t: 'w', de: 'Es tut mir leid, aber ich kann nicht kommen.', ar: 'آسف، لكنّي لا أستطيع الحضور.' },
    { g: 7, t: 'w', de: 'Ich habe leider keine Zeit.', ar: 'للأسف ليس عندي وقت.' },
    { g: 7, t: 'w', de: 'Hoffentlich sehen wir uns bald.', ar: 'أتمنّى أن نلتقي قريبًا (في رسالة).' },
    { g: 7, t: 'w', de: 'Viel Spaß!', ar: 'استمتع! (وقتًا ممتعًا)' },
    { g: 7, t: 'w', de: 'Herzlichen Glückwunsch!', ar: 'تهانينا القلبية!' },
    { g: 7, t: 'x', de: 'echt', sg: 'sehr', ar: 'فعلًا (في الكلام العاميّ)', s: 'Die Terrasse ist {echt} toll.', sa: 'التراس رائع فعلًا.' },
    { g: 7, t: 'x', de: 'wirklich', sg: 'sehr', ar: 'حقًّا', s: 'Das Wohnzimmer ist {wirklich} super.', sa: 'غرفة المعيشة رائعة حقًّا.' },
    { g: 7, t: 'x', de: 'langweilig', ar: 'مملّ', s: 'Die Lampe ist toll, sie ist nicht {langweilig}.', sa: 'المصباح رائع، ليس مملًّا.' },
    { g: 7, t: 'w', de: 'Das ist total schön.', ar: 'هذا جميل جدًّا.' },
    { g: 7, t: 'w', de: 'Ich finde die Lampe hässlich.', ar: 'أجد المصباح قبيحًا.' },
    { g: 7, t: 'w', de: 'Wohin stellen wir den Stuhl?', ar: 'إلى أين نضع الكرسيّ؟' },
    { g: 7, t: 'w', de: 'Wo steht der Schrank?', ar: 'أين الدولاب؟' },

    // 8 andere wichtige Wörter und Wendungen
    { g: 8, t: 'v', de: 'schließen', ar: 'يُغلِق', s: 'Ich {schließe} das Fenster, es ist kalt.', sa: 'أغلق النافذة، الجوّ بارد.', konj: { ich: 'schließe', du: 'schließt', er: 'schließt', Sie: 'schließen' } },
    { g: 8, t: 'x', de: 'bald', ar: 'قريبًا', s: 'Ich habe {bald} Geburtstag.', sa: 'عيد ميلادي قريبًا.' },
    { g: 8, t: 'x', de: 'nie', ar: 'أبدًا (لا … أبدًا)', s: 'Ich rauche {nie}.', sa: 'لا أدخّن أبدًا.' },
    { g: 8, t: 'x', de: 'ein paar', ar: 'بعض / عدد قليل', s: 'Ich wohne seit {ein paar} Jahren hier.', sa: 'أسكن هنا منذ بضع سنوات.' },
    { g: 8, t: 'x', de: 'genau', ar: 'بالضبط', s: 'Das ist {genau} richtig.', sa: 'هذا صحيح بالضبط.' },
    { g: 8, t: 'x', de: 'hässlich', sg: 'urteil', ar: 'قبيح', s: 'Die alte Lampe ist {hässlich}.', sa: 'المصباح القديم قبيح.' },
    { g: 8, t: 'x', de: 'jung', ar: 'شابّ (صغير السنّ)', s: 'Mein Opa ist alt, aber mein Bruder ist {jung}.', sa: 'جدّي كبير في السنّ، لكنّ أخي صغير.' },
    { g: 8, t: 'x', de: 'zufrieden', ar: 'راضٍ', s: 'Ich bin mit der Wohnung sehr {zufrieden}.', sa: 'أنا راضٍ جدًّا عن الشقّة.' },
    { g: 8, t: 'x', de: 'besonders', ar: 'بشكل خاصّ', s: 'Ich mag die Lampe nicht {besonders}.', sa: 'لا أحبّ المصباح بشكل خاصّ.' },
    { g: 8, t: 'x', de: 'positiv', ar: 'إيجابيّ', s: 'Das ist {positiv}: Die Wohnung ist billig.', sa: 'هذا إيجابيّ: الشقّة رخيصة.' },
    { g: 8, t: 'x', de: 'negativ', ar: 'سلبيّ', s: 'Das ist {negativ}: Die Wohnung ist laut.', sa: 'هذا سلبيّ: الشقّة صاخبة.' },
    { g: 8, t: 'x', de: 'oben', ar: 'فوق (في الأعلى)', s: 'Das Schlafzimmer ist {oben}, die Küche ist unten.', sa: 'غرفة النوم فوق، والمطبخ تحت.' },
    { g: 8, t: 'n', de: 'die Blume', pl: 'die Blumen', sg: 'pflanze', ar: 'الزهرة', s: 'Ich schenke meiner Mutter {Blumen}.', sa: 'أهدي أمّي زهورًا.' },
    { g: 8, t: 'n', de: 'der Baum', pl: 'die Bäume', ar: 'الشجرة', s: 'Im Garten steht ein großer {Baum}.', sa: 'في الحديقة شجرة كبيرة.' },
    { g: 8, t: 'n', de: 'das Holz', pl: 'die Hölzer', ar: 'الخشب', s: 'Die Treppen sind aus {Holz}.', sa: 'السلالم من الخشب.' },
    { g: 8, t: 'n', de: 'das Heft', pl: 'die Hefte', ar: 'الكرّاسة', s: 'Ich schreibe die Wörter in mein {Heft}.', sa: 'أكتب الكلمات في كرّاستي.' },
    { g: 8, t: 'n', de: 'der Wunsch', pl: 'die Wünsche', ar: 'الأمنية / الطلب', s: 'Haben Sie noch einen {Wunsch}?', sa: 'هل لديك طلب آخر؟' },
    { g: 8, t: 'n', de: 'der Glückwunsch', pl: 'die Glückwünsche', ar: 'التهنئة', s: 'Herzlichen {Glückwunsch} zum Geburtstag!', sa: 'تهانينا القلبية بعيد ميلادك!' },
    { g: 8, t: 'x', de: 'nicht mehr', ar: 'لم يعد', s: 'Der Tisch ist {nicht mehr} schön.', sa: 'الطاولة لم تعد جميلة.' },
    { g: 8, t: 'x', de: 'zurzeit', ar: 'حاليًّا', s: 'Ich wohne {zurzeit} in einer WG.', sa: 'أسكن حاليًّا في سكن مشترك.' }
  ],

  /* Redemittel „kurz und klar“ (KB S. 109): Frage → passende Reaktion. k = Thema (Reaktionen mit anderem k sind falsch) */
  dialog: [
    { k: 'wohnung', q: 'Wo liegt die Wohnung?', qa: 'أين تقع الشقّة؟', r: 'Im Zentrum, direkt am Bahnhof.', ra: 'في وسط المدينة، بجانب المحطّة مباشرةً.' },
    { k: 'wohnung', q: 'In welchem Stock ist die Wohnung?', qa: 'في أيّ طابق الشقّة؟', r: 'Im zweiten Stock.', ra: 'في الطابق الثاني.' },
    { k: 'wohnung', q: 'Wie hoch ist die Miete?', qa: 'كم الإيجار؟', r: '600 Euro im Monat.', ra: '600 يورو في الشهر.' },
    { k: 'wohnung', q: 'Wo steht der Schrank?', qa: 'أين الدولاب؟', r: 'Im Schlafzimmer.', ra: 'في غرفة النوم.' },
    { k: 'wohnung', q: 'Wo sind die Bücher?', qa: 'أين الكتب؟', r: 'In den Regalen.', ra: 'على الرفوف.' },
    { k: 'wohin', q: 'Wohin stellen wir den Stuhl?', qa: 'إلى أين نضع الكرسيّ؟', r: 'In den Flur.', ra: 'في الممرّ.' },
    { k: 'wohin', q: 'Wohin stellen wir die Bücher?', qa: 'إلى أين نضع الكتب؟', r: 'In die Regale.', ra: 'على الرفوف.' },
    { k: 'wohin', q: 'Wohin stellen wir das Sofa?', qa: 'إلى أين نضع الكنبة؟', r: 'Ins Wohnzimmer.', ra: 'في غرفة المعيشة.' },
    { k: 'gefallen', q: 'Wie ist die Wohnung?', qa: 'كيف الشقّة؟', r: 'Sie ist sehr hell und ruhig.', ra: 'إنّها مضيئة وهادئة جدًّا.' },
    { k: 'gefallen', q: 'Wie findest du das Wohnzimmer?', qa: 'ما رأيك في غرفة المعيشة؟', r: 'Das Wohnzimmer ist ja super!', ra: 'غرفة المعيشة رائعة!' },
    { k: 'gefallen', q: 'Wie findest du die Lampe?', qa: 'ما رأيك في المصباح؟', r: 'Ich finde die Lampe hässlich.', ra: 'أجد المصباح قبيحًا.' },
    { k: 'gefallen', q: 'Gefällt dir der alte Tisch?', qa: 'هل تعجبك الطاولة القديمة؟', r: 'Nein, der Tisch ist nicht mehr schön.', ra: 'لا، الطاولة لم تعد جميلة.' },
    { k: 'einladung', q: 'Kommst du am Samstag zu meiner Feier?', qa: 'هل ستأتي إلى حفلتي يوم السبت؟', r: 'Danke für die Einladung! Ich komme sehr gern.', ra: 'شكرًا على الدعوة! سآتي بكلّ سرور.' },
    { k: 'einladung', q: 'Kann ich etwas mitbringen?', qa: 'هل يمكنني أن أُحضِر شيئًا؟', r: 'Ja, gern einen Salat.', ra: 'نعم، سلطة من فضلك.' },
    { k: 'einladung', q: 'Kann meine Freundin mitkommen?', qa: 'هل يمكن لصديقتي أن تأتي معي؟', r: 'Ja, natürlich, bring sie mit!', ra: 'نعم، طبعًا، أَحضِرها معك!' },
    { k: 'einladung', q: 'Warum kannst du nicht kommen?', qa: 'لماذا لا تستطيع الحضور؟', r: 'Ich muss am Samstag arbeiten.', ra: 'يجب أن أعمل يوم السبت.' }
  ],
  dialogThemen: {
    wohnung: ['Wo? – eine Wohnung beschreiben', 'أين؟ – وصف شقّة'],
    wohin: ['Wohin? – Möbel stellen', 'إلى أين؟ – وضع الأثاث'],
    gefallen: ['Gefallen und Missfallen ausdrücken', 'التعبير عن الإعجاب وعدم الإعجاب'],
    einladung: ['eine Einladung beantworten', 'الردّ على دعوة']
  },

  /* Situationen für die Kapitelprüfung: a = richtige Wendung (= Eintrag in w), d = 3 Ablenker, die in der Situation NICHT passen */
  sit: [
    { a: 'Herzlichen Glückwunsch!', d: ['Ich habe leider keine Zeit.', 'Wo steht der Schrank?', 'Ich finde die Lampe hässlich.'], s: 'Ihre Freundin hat heute Geburtstag. Was sagen Sie?', sa: 'اليوم عيد ميلاد صديقتك. ماذا تقول؟' },
    { a: 'Viel Spaß!', d: ['Herzlichen Glückwunsch!', 'Ich finde die Lampe hässlich.', 'Wo steht der Schrank?'], s: 'Ihr Freund geht heute Abend zu einer Party. Was wünschen Sie ihm?', sa: 'صديقك ذاهب الليلة إلى حفلة. بماذا تتمنّى له؟' },
    { a: 'Kann ich etwas mitbringen?', d: ['Wohin stellen wir den Stuhl?', 'Ich finde die Lampe hässlich.', 'Herzlichen Glückwunsch!'], s: 'Sie sind zu einer Feier eingeladen. Sie möchten etwas zum Essen mitbringen. Was fragen Sie?', sa: 'أنت مدعوّ إلى حفلة وتريد أن تُحضِر شيئًا للأكل. ماذا تسأل؟' },
    { a: 'Kann mein Freund mitkommen?', d: ['Wo steht der Schrank?', 'Ich finde die Lampe hässlich.', 'Viel Spaß!'], s: 'Sie sind zu einer Feier eingeladen. Ihr Freund möchte auch kommen. Was fragen Sie?', sa: 'أنت مدعوّ إلى حفلة، وصديقك يريد أن يأتي أيضًا. ماذا تسأل؟' },
    { a: 'Es tut mir leid, aber ich kann nicht kommen.', d: ['Ich freue mich auf die Feier.', 'Herzlichen Glückwunsch!', 'Wohin stellen wir den Stuhl?'], s: 'Ihre Kollegin lädt Sie zur Feier ein. Aber Sie müssen am Samstag arbeiten.', sa: 'زميلتك تدعوك إلى الحفلة، لكن يجب أن تعمل يوم السبت.' },
    { a: 'Ich freue mich auf die Feier.', d: ['Es tut mir leid, aber ich kann nicht kommen.', 'Ich habe leider keine Zeit.', 'Wo steht der Schrank?'], s: 'Ihr Nachbar lädt Sie zur Feier ein. Sie kommen sehr gern.', sa: 'جارك يدعوك إلى الحفلة، وأنت ستأتي بكلّ سرور.' },
    { a: 'Ich habe leider keine Zeit.', d: ['Ich freue mich auf die Feier.', 'Herzlichen Glückwunsch!', 'Das ist total schön.'], s: 'Ein Freund fragt: „Hilfst du mir am Samstag beim Umzug?“ Sie können nicht.', sa: 'صديق يسأل: هل تساعدني يوم السبت في النقل؟ وأنت لا تستطيع.' },
    { a: 'Hoffentlich sehen wir uns bald.', d: ['Herzlichen Glückwunsch!', 'Wohin stellen wir den Stuhl?', 'Ich finde die Lampe hässlich.'], s: 'Sie schreiben einer Freundin eine Absage. Sie möchten sie bald wieder treffen. Was schreiben Sie am Ende?', sa: 'تكتب لصديقة رسالة اعتذار، وتريد أن تقابلها قريبًا. ماذا تكتب في النهاية؟' },
    { a: 'Das ist total schön.', d: ['Ich finde die Lampe hässlich.', 'Ich habe leider keine Zeit.', 'Wo steht der Schrank?'], s: 'Ihre Freundin zeigt Ihnen ihre neue Wohnung. Sie finden sie sehr schön.', sa: 'صديقتك تريك شقّتها الجديدة، وأنت تجدها جميلة جدًّا.' },
    { a: 'Ich finde die Lampe hässlich.', d: ['Das ist total schön.', 'Herzlichen Glückwunsch!', 'Viel Spaß!'], s: 'Ihr Mann kauft eine Lampe. Die Lampe gefällt Ihnen gar nicht.', sa: 'زوجك يشتري مصباحًا، والمصباح لا يعجبك أبدًا.' },
    { a: 'Wohin stellen wir den Stuhl?', d: ['Wo steht der Schrank?', 'Viel Spaß!', 'Herzlichen Glückwunsch!'], s: 'Sie helfen beim Umzug. Sie tragen einen Stuhl und möchten wissen: In welches Zimmer?', sa: 'تساعد في النقل وتحمل كرسيًّا وتريد أن تعرف: إلى أيّ غرفة؟' },
    { a: 'Wo steht der Schrank?', d: ['Wohin stellen wir den Stuhl?', 'Viel Spaß!', 'Ich habe leider keine Zeit.'], s: 'Sie suchen Ihre Jacke im Schrank, aber Sie finden den Schrank nicht.', sa: 'تبحث عن سترتك في الدولاب، لكنّك لا تجد الدولاب.' }
  ],

  /* Lückentexte für die Kapitelprüfung: (n:Lösung) im Text, bank = Auswahl für alle Lücken (jedes Wort passt nur an EINE Stelle) */
  texte: [
    {
      titel: 'Meine neue Wohnung', titelAr: 'شقّتي الجديدة',
      text: 'Hallo Tom,\nich habe eine neue (1:Wohnung)! Sie liegt im (2:Zentrum), direkt am Bahnhof.\nDie Wohnung ist im dritten (3:Stock) und hat einen (4:Balkon). Die (5:Miete) ist nicht teuer: nur 550 Euro.\nAm Samstag (6:ziehe) ich um. Kannst du mir helfen? Danach machen wir eine (7:Feier).\nViele Grüße\nLena',
      bank: ['Balkon', 'Blume', 'Feier', 'Miete', 'Stock', 'Treppe', 'Wohnung', 'Zentrum', 'ziehe']
    },
    {
      titel: 'Eine Einladung beantworten', titelAr: 'الردّ على دعوة',
      text: 'Liebe Sara,\nvielen (1:Dank) für die Einladung. Ich komme sehr (2:gern).\nKann ich etwas (3:mitbringen)? Ich mache einen Kuchen. Kann mein Freund (4:mitkommen)?\nIch (5:freue) mich schon auf Samstag.\nLiebe (6:Grüße)\nMona',
      bank: ['Dank', 'freue', 'gern', 'Grüße', 'Heft', 'mitbringen', 'mitkommen', 'stelle']
    }
  ]
};
