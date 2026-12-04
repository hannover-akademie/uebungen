/* Wortschatztrainer – Netzwerk neu A1, Kapitel 3 „In Hamburg“
   Quellen: Übungsbuch Lernwortschatz S. 40–41 + Kursbuch „kurz und klar“ S. 37.
   Zusätzlich aus dem Kapitel: das Verkehrsmittel, benutzen, zuerst, dann, einfach, kein/keine, Entschuldigung.
   t: n = Nomen, v = Verb, x = Wort, z = Zahl, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe (nie Ablenker füreinander) */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['a1-3'] = {
  kurs: 'a1', k: 3, titel: 'In Hamburg', quelle: 'Lernwortschatz (ÜB S. 40–41) · kurz und klar (KB S. 37)',
  gruppen: [
    { de: 'eine Stadttour', ar: 'جولة في المدينة' },
    { de: 'Maße angeben', ar: 'ذكر المقاييس' },
    { de: 'Verkehrsmittel', ar: 'وسائل المواصلات' },
    { de: 'einen Weg beschreiben', ar: 'وصف الطريق' },
    { de: 'Events', ar: 'الفعاليات' },
    { de: 'Jahreszeiten und Monate', ar: 'فصول السنة والشهور' },
    { de: 'Redemittel: nach Orten und Dingen fragen', ar: 'تعبيرات: السؤال عن الأماكن والأشياء' },
    { de: 'andere wichtige Wörter und Wendungen', ar: 'كلمات وعبارات مهمة أخرى' }
  ],
  w: [
    // 0 eine Stadttour
    { g: 0, t: 'n', de: 'der Mensch', pl: 'die Menschen', ar: 'الإنسان', s: 'Hier wohnen viele {Menschen}.', sa: 'يسكن هنا أناس كثيرون.' },
    { g: 0, t: 'n', de: 'das Haus', pl: 'die Häuser', ar: 'البيت / المبنى', s: 'Das {Haus} ist schön.', sa: 'البيت جميل.' },
    { g: 0, t: 'n', de: 'das Rathaus', pl: 'die Rathäuser', ar: 'مبنى البلدية', s: 'Das {Rathaus} ist sehr alt.', sa: 'مبنى البلدية قديم جدًّا.' },
    { g: 0, t: 'n', de: 'das Konzerthaus', pl: 'die Konzerthäuser', ar: 'قاعة الحفلات الموسيقية', s: 'Das {Konzerthaus} ist neu.', sa: 'قاعة الحفلات الموسيقية جديدة.' },
    { g: 0, t: 'n', de: 'die Kirche', pl: 'die Kirchen', ar: 'الكنيسة', s: 'Ist das eine {Kirche}?', sa: 'هل هذه كنيسة؟' },
    { g: 0, t: 'n', de: 'der Turm', pl: 'die Türme', ar: 'البرج', s: 'Der {Turm} ist sehr hoch.', sa: 'البرج عالٍ جدًّا.' },
    { g: 0, t: 'n', de: 'das Hotel', pl: 'die Hotels', ar: 'الفندق', s: 'Da ist das {Hotel}.', sa: 'هناك الفندق.' },
    { g: 0, t: 'n', de: 'die Brücke', pl: 'die Brücken', ar: 'الجسر', s: 'Die {Brücke} ist lang.', sa: 'الجسر طويل.' },
    { g: 0, t: 'n', de: 'der Park', pl: 'die Parks', ar: 'الحديقة العامة', s: 'Der {Park} ist schön.', sa: 'الحديقة العامة جميلة.' },
    { g: 0, t: 'n', de: 'der Markt', pl: 'die Märkte', ar: 'السوق', s: 'Der {Markt} ist am Samstag.', sa: 'السوق يوم السبت.' },
    { g: 0, t: 'n', de: 'der Bahnhof', pl: 'die Bahnhöfe', ar: 'محطة القطار', s: 'Wo ist bitte der {Bahnhof}?', sa: 'أين محطة القطار من فضلك؟' },
    { g: 0, t: 'n', de: 'der Hafen', pl: 'die Häfen', ar: 'الميناء', s: 'Der {Hafen} von Hamburg ist groß.', sa: 'ميناء هامبورغ كبير.' },
    { g: 0, t: 'n', de: 'der See', pl: 'die Seen', ar: 'البحيرة', s: 'Der {See} ist sehr schön.', sa: 'البحيرة جميلة جدًّا.' },
    { g: 0, t: 'n', de: 'der Fluss', pl: 'die Flüsse', ar: 'النهر', s: 'Der Nil ist ein {Fluss}.', sa: 'النيل نهر.' },
    { g: 0, t: 'n', de: 'das Meer', pl: 'die Meere', ar: 'البحر', s: 'Alexandria liegt am {Meer}.', sa: 'الإسكندرية تقع على البحر.' },
    { g: 0, t: 'v', de: 'sehen', f: 'er sieht', ar: 'يرى', s: 'Da {sieht} man den Hafen.', sa: 'من هناك يرى المرء الميناء.', konj: { ich: 'sehe', du: 'siehst', er: 'sieht', Sie: 'sehen' } },
    { g: 0, t: 'x', de: 'da', ar: 'هناك', s: '{Da} ist das Hotel.', sa: 'هناك الفندق.' },
    { g: 0, t: 'w', de: 'Das ist …', ar: 'هذا … / هذه …', s: '{Das} ist der Hafen.', sa: 'هذا هو الميناء.' },
    { g: 0, t: 'x', de: 'interessant', ar: 'مثير للاهتمام', s: 'Das Museum ist {interessant}.', sa: 'المتحف مثير للاهتمام.' },
    { g: 0, t: 'x', de: 'schön', ar: 'جميل', s: 'Die Stadt ist {schön}.', sa: 'المدينة جميلة.' },
    { g: 0, t: 'n', de: 'die Station', pl: 'die Stationen', ar: 'المحطة (مكان التوقّف)', s: 'Die nächste {Station} ist der Hafen.', sa: 'المحطة القادمة هي الميناء.' },
    { g: 0, t: 'n', de: 'der Ort', pl: 'die Orte', ar: 'المكان', s: 'Der {Ort} ist sehr schön.', sa: 'المكان جميل جدًّا.' },

    // 1 Maße angeben
    { g: 1, t: 'n', de: 'der Meter', pl: 'die Meter', ar: 'المتر', s: 'Der Turm ist 132 {Meter} hoch.', sa: 'البرج ارتفاعه 132 مترًا.' },
    { g: 1, t: 'n', de: 'der Kilometer', pl: 'die Kilometer', ar: 'الكيلومتر', s: 'Die Brücke ist 12 {Kilometer} lang.', sa: 'الجسر طوله 12 كيلومترًا.' },
    { g: 1, t: 'x', de: 'lang', ar: 'طويل', s: 'Die Brücke ist sehr {lang}.', sa: 'الجسر طويل جدًّا.' },
    { g: 1, t: 'x', de: 'breit', ar: 'عريض', s: 'Das Rathaus ist 111 Meter {breit}.', sa: 'مبنى البلدية عرضه 111 مترًا.' },
    { g: 1, t: 'x', de: 'hoch', ar: 'عالٍ / مرتفع', s: 'Der Turm ist 132 Meter {hoch}.', sa: 'البرج ارتفاعه 132 مترًا.' },
    { g: 1, t: 'x', de: 'über', ar: 'أكثر من', s: 'Das Haus ist {über} 100 Jahre alt.', sa: 'عمر البيت أكثر من 100 سنة.' },
    { g: 1, t: 'n', de: 'die Kosten', f: 'nur Plural', ar: 'التكاليف', s: 'Die {Kosten} sind 20 Euro.', sa: 'التكاليف 20 يورو.' },
    { g: 1, t: 'n', de: 'der Euro', pl: 'die Euros', ar: 'اليورو', s: 'Das Ticket kostet zehn {Euro}.', sa: 'التذكرة ثمنها عشرة يورو.' },

    // 2 Verkehrsmittel
    { g: 2, t: 'n', de: 'das Verkehrsmittel', pl: 'die Verkehrsmittel', ar: 'وسيلة المواصلات', s: 'Welche {Verkehrsmittel} benutzen Sie?', sa: 'ما وسائل المواصلات التي تستخدمها؟' },
    { g: 2, t: 'v', de: 'benutzen', ar: 'يستخدم', s: 'Ich {benutze} meistens den Bus.', sa: 'في أغلب الأحيان أستخدم الحافلة.', konj: { ich: 'benutze', du: 'benutzt', er: 'benutzt', Sie: 'benutzen' } },
    { g: 2, t: 'w', de: 'zu Fuß gehen', ar: 'يمشي على قدميه', s: 'Ich {gehe} zu Fuß.', sa: 'أذهب ماشيًا.' },
    { g: 2, t: 'n', de: 'das Fahrrad', pl: 'die Fahrräder', ar: 'الدرّاجة الهوائية', s: 'Ich fahre {Fahrrad}.', sa: 'أركب الدرّاجة الهوائية.' },
    { g: 2, t: 'n', de: 'der Bus', pl: 'die Busse', ar: 'الحافلة', s: 'Der {Bus} ist schnell.', sa: 'الحافلة سريعة.' },
    { g: 2, t: 'n', de: 'die Straßenbahn', pl: 'die Straßenbahnen', ar: 'الترام', s: 'Die {Straßenbahn} fährt zum Bahnhof.', sa: 'الترام يذهب إلى محطة القطار.' },
    { g: 2, t: 'n', de: 'der Zug', pl: 'die Züge', ar: 'القطار', s: 'Der {Zug} fährt nach Berlin.', sa: 'القطار يذهب إلى برلين.' },
    { g: 2, t: 'n', de: 'die U-Bahn', pl: 'die U-Bahnen', ar: 'مترو الأنفاق', s: 'Die {U-Bahn} ist sehr schnell.', sa: 'مترو الأنفاق سريع جدًّا.' },
    { g: 2, t: 'n', de: 'die S-Bahn', pl: 'die S-Bahnen', ar: 'قطار الضواحي (إس-بان)', s: 'Ich fahre mit der {S-Bahn}.', sa: 'أركب قطار الضواحي.' },
    { g: 2, t: 'n', de: 'das Schiff', pl: 'die Schiffe', ar: 'السفينة', s: 'Die {Schiffe} sind im Hafen.', sa: 'السفن في الميناء.' },
    { g: 2, t: 'n', de: 'das Flugzeug', pl: 'die Flugzeuge', ar: 'الطائرة', s: 'Das {Flugzeug} fliegt nach Kairo.', sa: 'الطائرة تطير إلى القاهرة.' },
    { g: 2, t: 'n', de: 'die Fahrkarte', pl: 'die Fahrkarten', ar: 'تذكرة الركوب (للمواصلات)', s: 'Die {Fahrkarte} kostet drei Euro.', sa: 'تذكرة الركوب ثمنها ثلاثة يورو.' },
    { g: 2, t: 'x', de: 'schnell', ar: 'سريع / بسرعة', s: 'Der Zug ist {schnell}.', sa: 'القطار سريع.' },
    { g: 2, t: 'x', de: 'nach', ar: 'إلى (مدينة أو بلد)', s: 'Der Zug fährt {nach} Berlin.', sa: 'القطار يذهب إلى برلين.' },

    // 3 einen Weg beschreiben
    { g: 3, t: 'n', de: 'der Weg', pl: 'die Wege', ar: 'الطريق', s: 'Der {Weg} ist ganz einfach.', sa: 'الطريق سهل جدًّا.' },
    { g: 3, t: 'w', de: 'Wo ist bitte …?', ar: 'أين … من فضلك؟' },
    { g: 3, t: 'w', de: 'Das ist ganz einfach.', ar: 'هذا سهل جدًّا.' },
    { g: 3, t: 'x', de: 'rechts', ar: 'يمينًا', s: 'Gehen Sie hier {rechts}.', sa: 'اتّجه هنا يمينًا.' },
    { g: 3, t: 'x', de: 'links', ar: 'يسارًا', s: 'Das Hotel ist {links}.', sa: 'الفندق على اليسار.' },
    { g: 3, t: 'x', de: 'geradeaus', ar: 'إلى الأمام مباشرةً', s: 'Gehen Sie {geradeaus}.', sa: 'امشِ إلى الأمام مباشرةً.' },
    { g: 3, t: 'x', de: 'zuerst', ar: 'أولًا', s: 'Gehen Sie {zuerst} links.', sa: 'اتّجه أولًا يسارًا.' },
    { g: 3, t: 'x', de: 'dann', ar: 'ثمّ / بعد ذلك', s: 'Gehen Sie {dann} rechts.', sa: 'ثمّ اتّجه يمينًا.' },
    { g: 3, t: 'w', de: 'Gehen Sie zuerst rechts und dann geradeaus.', ar: 'اتّجه أولًا يمينًا، ثمّ امشِ إلى الأمام مباشرةً.' },
    { g: 3, t: 'x', de: 'richtig', ar: 'صحيح', s: 'Ist das {richtig}?', sa: 'هل هذا صحيح؟' },
    { g: 3, t: 'x', de: 'genau', ar: 'بالضبط', s: 'Ja, {genau}!', sa: 'نعم، بالضبط!' },
    { g: 3, t: 'n', de: 'die Mitte', ar: 'الوسط / المنتصف', s: 'Das Hotel ist genau in der {Mitte}.', sa: 'الفندق في الوسط تمامًا.' },
    { g: 3, t: 'x', de: 'also', ar: 'إذن', s: '{Also}, zuerst links.', sa: 'إذن، أولًا يسارًا.' },
    { g: 3, t: 'v', de: 'zeigen', ar: 'يُري / يدلّ', s: 'Ich {zeige} Ihnen den Weg.', sa: 'أدلّك على الطريق.', konj: { ich: 'zeige', du: 'zeigst', er: 'zeigt', Sie: 'zeigen' } },
    { g: 3, t: 'n', de: 'der Plan', pl: 'die Pläne', ar: 'الخريطة / المخطّط', s: 'Hier ist der {Plan} von Hamburg.', sa: 'هنا خريطة هامبورغ.' },
    { g: 3, t: 'v', de: 'zeichnen', ar: 'يرسم', s: 'Er {zeichnet} einen Plan.', sa: 'هو يرسم مخطّطًا.', konj: { ich: 'zeichne', du: 'zeichnest', er: 'zeichnet', Sie: 'zeichnen' } },
    { g: 3, t: 'n', de: 'der Start', ar: 'نقطة البداية', s: 'Der {Start} ist am Bahnhof.', sa: 'نقطة البداية عند محطة القطار.' },
    { g: 3, t: 'n', de: 'das Ziel', pl: 'die Ziele', ar: 'الهدف / نقطة الوصول', s: 'Das {Ziel} ist der Hafen.', sa: 'نقطة الوصول هي الميناء.' },
    { g: 3, t: 'x', de: 'schon', ar: 'ها هو / بالفعل', s: 'Da ist {schon} das Hotel.', sa: 'ها هو الفندق هناك.' },

    // 4 Events
    { g: 4, t: 'n', de: 'das Event', pl: 'die Events', ar: 'الفعالية', s: 'Das {Event} ist am Hafen.', sa: 'الفعالية عند الميناء.' },
    { g: 4, t: 'n', de: 'das Festival', pl: 'die Festivals', ar: 'المهرجان', s: 'Das {Festival} ist im Juli.', sa: 'المهرجان في يوليو.' },
    { g: 4, t: 'n', de: 'das Ticket', pl: 'die Tickets', sg: 'karte', ar: 'التذكرة (للدخول)', s: 'Das {Ticket} kostet 25 Euro.', sa: 'التذكرة ثمنها 25 يورو.' },
    { g: 4, t: 'n', de: 'das Publikum', ar: 'الجمهور', s: 'Das {Publikum} singt.', sa: 'الجمهور يغنّي.' },
    { g: 4, t: 'n', de: 'der Besucher', pl: 'die Besucher', ar: 'الزائر', s: 'Der {Besucher} kommt aus Italien.', sa: 'الزائر من إيطاليا.' },
    { g: 4, t: 'n', de: 'die Besucherin', pl: 'die Besucherinnen', ar: 'الزائرة', s: 'Die {Besucherin} fotografiert den Turm.', sa: 'الزائرة تصوّر البرج.' },
    { g: 4, t: 'n', de: 'der Gast', pl: 'die Gäste', ar: 'الضيف', s: 'Die {Gäste} sind im Hotel.', sa: 'الضيوف في الفندق.' },
    { g: 4, t: 'n', de: 'das Konzert', pl: 'die Konzerte', ar: 'الحفل الموسيقيّ', s: 'Das {Konzert} ist super.', sa: 'الحفل الموسيقيّ رائع جدًّا.' },
    { g: 4, t: 'n', de: 'das Orchester', pl: 'die Orchester', ar: 'الأوركسترا (الفرقة الموسيقية)', s: 'Das {Orchester} spielt sehr gut.', sa: 'الأوركسترا تعزف جيدًا جدًّا.' },
    { g: 4, t: 'n', de: 'der Chor', pl: 'die Chöre', ar: 'الجوقة (فرقة الغناء)', s: 'Der {Chor} singt sehr schön.', sa: 'الجوقة تغنّي بشكل جميل جدًّا.' },
    { g: 4, t: 'n', de: 'die Konzertkarte', pl: 'die Konzertkarten', sg: 'karte', ar: 'تذكرة الحفل الموسيقيّ', s: 'Die {Konzertkarte} ist teuer.', sa: 'تذكرة الحفل الموسيقيّ غالية.' },
    { g: 4, t: 'n', de: 'der Film', pl: 'die Filme', ar: 'الفيلم', s: 'Der {Film} ist interessant.', sa: 'الفيلم مثير للاهتمام.' },
    { g: 4, t: 'n', de: 'der Schauspieler', pl: 'die Schauspieler', ar: 'الممثّل', s: 'Der {Schauspieler} ist ein Star.', sa: 'الممثّل نجم.' },
    { g: 4, t: 'n', de: 'die Schauspielerin', pl: 'die Schauspielerinnen', ar: 'الممثّلة', s: 'Die {Schauspielerin} kommt aus Ägypten.', sa: 'الممثّلة من مصر.' },
    { g: 4, t: 'n', de: 'der Star', pl: 'die Stars', ar: 'النجم (الشخص المشهور)', s: 'Der {Star} singt heute.', sa: 'النجم يغنّي اليوم.' },
    { g: 4, t: 'n', de: 'der Regisseur', pl: 'die Regisseure', ar: 'المخرج', s: 'Der {Regisseur} macht einen Film.', sa: 'المخرج يصنع فيلمًا.' },
    { g: 4, t: 'n', de: 'die Regisseurin', pl: 'die Regisseurinnen', ar: 'المخرجة', s: 'Die {Regisseurin} kommt aus Berlin.', sa: 'المخرجة من برلين.' },
    { g: 4, t: 'n', de: 'die Ausstellung', pl: 'die Ausstellungen', ar: 'المعرض', s: 'Die {Ausstellung} ist im Museum.', sa: 'المعرض في المتحف.' },
    { g: 4, t: 'v', de: 'finden', ar: 'يجد / يرى أنّ', s: 'Ich {finde} das Konzert gut.', sa: 'أرى أنّ الحفل جيد.', konj: { ich: 'finde', du: 'findest', er: 'findet', Sie: 'finden' } },
    { g: 4, t: 'w', de: 'Findest du das Konzert gut?', ar: 'هل يعجبك الحفل الموسيقيّ؟' },

    // 5 Jahreszeiten und Monate
    { g: 5, t: 'n', de: 'die Jahreszeit', pl: 'die Jahreszeiten', ar: 'فصل السنة', s: 'Das Jahr hat vier {Jahreszeiten}.', sa: 'السنة فيها أربعة فصول.' },
    { g: 5, t: 'n', de: 'der Frühling', f: 'im Frühling', ar: 'الربيع', s: 'Im {Frühling} ist der Park schön.', sa: 'في الربيع تكون الحديقة جميلة.' },
    { g: 5, t: 'n', de: 'der Sommer', f: 'im Sommer', ar: 'الصيف', s: 'Im {Sommer} schwimmen wir im Meer.', sa: 'في الصيف نسبح في البحر.' },
    { g: 5, t: 'n', de: 'der Herbst', f: 'im Herbst', ar: 'الخريف', s: 'Im {Herbst} fahre ich nach Berlin.', sa: 'في الخريف أسافر إلى برلين.' },
    { g: 5, t: 'n', de: 'der Winter', f: 'im Winter', ar: 'الشتاء', s: 'Im {Winter} ist es kalt.', sa: 'في الشتاء يكون الجو باردًا.' },
    { g: 5, t: 'n', de: 'der Monat', pl: 'die Monate', ar: 'الشهر', s: 'Das Jahr hat zwölf {Monate}.', sa: 'السنة فيها اثنا عشر شهرًا.' },
    { g: 5, t: 'n', de: 'der Januar', f: 'im Januar', ar: 'يناير', s: 'Im {Januar} ist Winter.', sa: 'في يناير يكون الشتاء.' },
    { g: 5, t: 'n', de: 'der Februar', f: 'im Februar', ar: 'فبراير', s: 'Der {Februar} ist kurz.', sa: 'شهر فبراير قصير.' },
    { g: 5, t: 'n', de: 'der März', f: 'im März', ar: 'مارس', s: 'Im {März} ist Frühling.', sa: 'في مارس يكون الربيع.' },
    { g: 5, t: 'n', de: 'der April', f: 'im April', ar: 'أبريل', s: 'Im {April} habe ich frei.', sa: 'في أبريل أكون في إجازة.' },
    { g: 5, t: 'n', de: 'der Mai', f: 'im Mai', ar: 'مايو', s: 'Der Kurs ist im {Mai}.', sa: 'الدورة في مايو.' },
    { g: 5, t: 'n', de: 'der Juni', f: 'im Juni', ar: 'يونيو', s: 'Im {Juni} reisen wir.', sa: 'في يونيو نسافر.' },
    { g: 5, t: 'n', de: 'der Juli', f: 'im Juli', ar: 'يوليو', s: 'Das Festival ist im {Juli}.', sa: 'المهرجان في يوليو.' },
    { g: 5, t: 'n', de: 'der August', f: 'im August', ar: 'أغسطس', s: 'Im {August} ist es heiß.', sa: 'في أغسطس يكون الجو حارًّا.' },
    { g: 5, t: 'n', de: 'der September', f: 'im September', ar: 'سبتمبر', s: 'Im {September} ist Herbst.', sa: 'في سبتمبر يكون الخريف.' },
    { g: 5, t: 'n', de: 'der Oktober', f: 'im Oktober', ar: 'أكتوبر', s: 'Das Konzert ist im {Oktober}.', sa: 'الحفل الموسيقيّ في أكتوبر.' },
    { g: 5, t: 'n', de: 'der November', f: 'im November', ar: 'نوفمبر', s: 'Im {November} ist das Wetter schlecht.', sa: 'في نوفمبر يكون الطقس سيئًا.' },
    { g: 5, t: 'n', de: 'der Dezember', f: 'im Dezember', ar: 'ديسمبر', s: 'Im {Dezember} ist Winter.', sa: 'في ديسمبر يكون الشتاء.' },

    // 6 Redemittel (KB „kurz und klar“)
    { g: 6, t: 'w', de: 'Was ist das?', ar: 'ما هذا؟' },
    { g: 6, t: 'w', de: 'Ist das ein Hotel?', ar: 'هل هذا فندق؟' },
    { g: 6, t: 'w', de: 'Nein, das ist kein Bahnhof.', ar: 'لا، هذه ليست محطة قطار.' },
    { g: 6, t: 'x', de: 'kein', ar: 'ليس / لا (نفي الاسم المذكّر والمحايد)', s: 'Das ist {kein} Bahnhof.', sa: 'هذه ليست محطة قطار.' },
    { g: 6, t: 'x', de: 'keine', ar: 'ليست / لا (نفي الاسم المؤنّث والجمع)', s: 'Das ist {keine} Kirche.', sa: 'هذه ليست كنيسة.' },
    { g: 6, t: 'w', de: 'Entschuldigung.', ar: 'عذرًا. / المعذرة.' },
    { g: 6, t: 'w', de: 'Ja, genau.', ar: 'نعم، بالضبط.' },
    { g: 6, t: 'w', de: 'Bitte, gern.', ar: 'على الرحب والسعة.' },
    { g: 6, t: 'w', de: 'Vielen Dank!', ar: 'شكرًا جزيلًا!' },

    // 7 andere wichtige Wörter und Wendungen
    { g: 7, t: 'n', de: 'die Gruppe', pl: 'die Gruppen', ar: 'المجموعة', s: 'Wir arbeiten in der {Gruppe}.', sa: 'نعمل في المجموعة.' },
    { g: 7, t: 'n', de: 'das Bild', pl: 'die Bilder', ar: 'الصورة / اللوحة', s: 'Das {Bild} ist schön.', sa: 'الصورة جميلة.' },
    { g: 7, t: 'n', de: 'das Plakat', pl: 'die Plakate', ar: 'الملصق (البوستر)', s: 'Das {Plakat} ist groß.', sa: 'الملصق كبير.' },
    { g: 7, t: 'n', de: 'das Glück', ar: 'الحظّ', s: 'Viel {Glück}!', sa: 'حظًّا سعيدًا!' },
    { g: 7, t: 'w', de: 'So ein Glück!', ar: 'يا له من حظّ!' },
    { g: 7, t: 'n', de: 'der Test', pl: 'die Tests', ar: 'الاختبار', s: 'Heute ist kein {Test}!', sa: 'اليوم لا يوجد اختبار!' },
    { g: 7, t: 'x', de: 'heute', ar: 'اليوم (في هذا اليوم)', s: '{Heute} ist kein Test!', sa: 'اليوم لا يوجد اختبار!' },
    { g: 7, t: 'x', de: 'jetzt', ar: 'الآن', s: '{Jetzt} aber schnell!', sa: 'الآن بسرعة!' },
    { g: 7, t: 'x', de: 'okay', ar: 'حسنًا / موافق', s: '{Okay}, wir gehen ins Kino.', sa: 'حسنًا، نذهب إلى السينما.' },
    { g: 7, t: 'x', de: 'einfach', ar: 'سهل / بسيط', s: 'Der Weg ist {einfach}.', sa: 'الطريق سهل.' },
    { g: 7, t: 'n', de: 'die Welt', pl: 'die Welten', ar: 'العالم', s: 'Die {Welt} ist groß.', sa: 'العالم كبير.' },
    { g: 7, t: 'n', de: 'die Lösung', pl: 'die Lösungen', ar: 'الحلّ', s: 'Die {Lösung} ist richtig.', sa: 'الحلّ صحيح.' },
    { g: 7, t: 'w', de: 'ein Mal, zwei Mal, …', ar: 'مرة واحدة، مرّتين، …' },
    { g: 7, t: 'w', de: 'das erste Mal', ar: 'المرة الأولى', s: 'Ich bin {das erste Mal} in Hamburg.', sa: 'أنا في هامبورغ للمرة الأولى.' }
  ],

  /* Redemittel „kurz und klar“ (KB S. 37): Frage → passende Reaktion. k = Thema (Reaktionen mit anderem k sind falsch) */
  dialog: [
    { k: 'ort', q: 'Was ist das?', qa: 'ما هذا؟', r: 'Das ist der Hafen.', ra: 'هذا هو الميناء.' },
    { k: 'ort', q: 'Ist das eine Kirche?', qa: 'هل هذه كنيسة؟', r: 'Ja, das ist die Michaeliskirche.', ra: 'نعم، هذه كنيسة ميخائيل.' },
    { k: 'ort', q: 'Ist das ein Hotel?', qa: 'هل هذا فندق؟', r: 'Nein, das ist das Rathaus.', ra: 'لا، هذا مبنى البلدية.' },
    { k: 'ort', q: 'Ist das ein Bus?', qa: 'هل هذه حافلة؟', r: 'Nein, das ist kein Bus. Das ist eine Straßenbahn.', ra: 'لا، هذه ليست حافلة. هذا ترام.' },
    { k: 'weg', q: 'Entschuldigung, wo ist bitte der Bahnhof?', qa: 'عذرًا، أين محطة القطار من فضلك؟', r: 'Das ist ganz einfach. Gehen Sie hier links und dann geradeaus.', ra: 'هذا سهل جدًّا. اتّجه هنا يسارًا، ثمّ امشِ إلى الأمام مباشرةً.' },
    { k: 'weg', q: 'Wo ist das Hotel?', qa: 'أين الفندق؟', r: 'Genau in der Mitte.', ra: 'في الوسط تمامًا.' },
    { k: 'dank', q: 'Vielen Dank!', qa: 'شكرًا جزيلًا!', r: 'Bitte, gern.', ra: 'على الرحب والسعة.' },
    { k: 'dank', q: 'Danke!', qa: 'شكرًا!', r: 'Bitte.', ra: 'عفوًا.' },
    { k: 'meinung', q: 'Findest du das Konzert gut?', qa: 'هل يعجبك الحفل الموسيقيّ؟', r: 'Ja, das Konzert ist toll!', ra: 'نعم، الحفل رائع!' },
    { k: 'meinung', q: 'Wie findest du den Film?', qa: 'ما رأيك في الفيلم؟', r: 'Ich finde den Film interessant.', ra: 'أرى أنّ الفيلم مثير للاهتمام.' },
    { k: 'zeit', q: 'Wann ist das Festival?', qa: 'متى المهرجان؟', r: 'Im Juli.', ra: 'في يوليو.' },
    { k: 'zeit', q: 'Wann ist das Konzert?', qa: 'متى الحفل الموسيقيّ؟', r: 'Am Samstag.', ra: 'يوم السبت.' },
    { k: 'verkehr', q: 'Wie fährst du nach Hamburg?', qa: 'كيف تسافر إلى هامبورغ؟', r: 'Mit dem Zug.', ra: 'بالقطار.' },
    { k: 'verkehr', q: 'Wie kommst du zum Kurs?', qa: 'كيف تأتي إلى الدورة؟', r: 'Zu Fuß.', ra: 'ماشيًا.' },
    { k: 'mass', q: 'Wie hoch ist der Turm?', qa: 'ما ارتفاع البرج؟', r: 'Der Turm ist 132 Meter hoch.', ra: 'البرج ارتفاعه 132 مترًا.' },
    { k: 'mass', q: 'Wie lang ist die Brücke?', qa: 'ما طول الجسر؟', r: 'Die Brücke ist 12 Kilometer lang.', ra: 'الجسر طوله 12 كيلومترًا.' }
  ],
  dialogThemen: {
    ort: ['Fragen zu Orten und Dingen', 'أسئلة عن الأماكن والأشياء'],
    weg: ['nach dem Weg fragen und einen Weg beschreiben', 'السؤال عن الطريق ووصفه'],
    dank: ['sich bedanken und reagieren', 'الشكر والرد عليه'],
    meinung: ['Events bewerten', 'إبداء الرأي في الفعاليات'],
    zeit: ['nach der Zeit fragen', 'السؤال عن الوقت'],
    verkehr: ['über Verkehrsmittel sprechen', 'الحديث عن وسائل المواصلات'],
    mass: ['Maße angeben', 'ذكر المقاييس']
  },

  /* Situationen für die Kapitelprüfung: a = richtige Wendung (= Eintrag in w), d = 3 Ablenker, die in der Situation NICHT passen */
  sit: [
    { a: 'Wo ist bitte …?', d: ['Was ist das?', 'Vielen Dank!', 'Das ist ganz einfach.'], s: 'Sie sind in Hamburg und suchen den Bahnhof. Sie fragen einen Mann.', sa: 'أنت في هامبورغ وتبحث عن محطة القطار، فتسأل رجلًا.' },
    { a: 'Das ist ganz einfach.', d: ['So ein Glück!', 'Vielen Dank!', 'Was ist das?'], s: 'Eine Frau fragt: „Wo ist bitte das Rathaus?“ Sie kennen den Weg. Er ist kurz.', sa: 'امرأة تسأل: أين مبنى البلدية؟ وأنت تعرف الطريق، وهو قصير.' },
    { a: 'Gehen Sie zuerst rechts und dann geradeaus.', d: ['Gehen Sie zuerst links und dann rechts.', 'Gehen Sie zuerst geradeaus und dann links.', 'Vielen Dank!'], s: 'Ein Tourist fragt nach dem Weg. Der Weg ist: 1. ➡ rechts, 2. ⬆ geradeaus.', sa: 'سائح يسأل عن الطريق. الطريق: 1. يمينًا، 2. إلى الأمام مباشرةً.' },
    { a: 'Was ist das?', d: ['Wo ist bitte der Bahnhof?', 'Findest du das Konzert gut?', 'So ein Glück!'], s: 'Sie sehen ein großes Haus. Sie kennen es nicht.', sa: 'ترى مبنى كبيرًا لا تعرفه، وتريد أن تسأل عنه.' },
    { a: 'Ist das ein Hotel?', d: ['Wo ist das Hotel?', 'Vielen Dank!', 'Das ist ganz einfach.'], s: 'Sie sehen ein Haus. Vielleicht ist es ein Hotel. Sie möchten es wissen.', sa: 'ترى مبنى، ربما يكون فندقًا، وتريد أن تتأكّد.' },
    { a: 'Vielen Dank!', d: ['Bitte, gern.', 'Wo ist bitte der Bahnhof?', 'Das ist ganz einfach.'], s: 'Ein Mann zeigt Ihnen den Weg zum Bahnhof.', sa: 'رجل يدلّك على الطريق إلى محطة القطار.' },
    { a: 'Bitte, gern.', d: ['Vielen Dank!', 'Entschuldigung.', 'So ein Glück!'], s: 'Sie zeigen einer Frau den Weg. Sie sagt: „Vielen Dank!“', sa: 'تدلّ امرأة على الطريق، فتقول لك: شكرًا جزيلًا!' },
    { a: 'So ein Glück!', d: ['Das ist ganz einfach.', 'Bitte, gern.', 'Was ist das?'], s: 'Die Lehrerin sagt: „Heute ist kein Test!“ Sie finden das super. 😀😀', sa: 'المعلّمة تقول: اليوم لا يوجد اختبار! وأنت سعيد جدًّا.' },
    { a: 'Ja, genau.', d: ['Nein, das ist kein Bahnhof.', 'Vielen Dank!', 'Was ist das?'], s: 'Ihr Freund fragt: „Also, zuerst links und dann geradeaus?“ Das ist richtig.', sa: 'صديقك يسأل: إذن أولًا يسارًا ثمّ إلى الأمام؟ وهذا صحيح.' },
    { a: 'Nein, das ist kein Bahnhof.', d: ['Ja, genau.', 'Bitte, gern.', 'So ein Glück!'], s: 'Ihr Freund fragt: „Ist das ein Bahnhof?“ Aber das ist das Rathaus.', sa: 'صديقك يسأل: هل هذه محطة قطار؟ لكنه مبنى البلدية.' },
    { a: 'Findest du das Konzert gut?', d: ['Wo ist das Konzerthaus?', 'Was ist das?', 'Vielen Dank!'], s: 'Sie möchten wissen: Wie findet Ihre Freundin das Konzert?', sa: 'تريد أن تعرف رأي صديقتك في الحفل الموسيقيّ.' },
    { a: 'Entschuldigung.', d: ['Vielen Dank!', 'So ein Glück!', 'Ja, genau.'], s: 'Sie möchten einen Mann auf der Straße etwas fragen. Was sagen Sie zuerst?', sa: 'تريد أن تسأل رجلًا في الشارع عن شيء. ماذا تقول أولًا؟' }
  ],

  /* Lückentexte für die Kapitelprüfung: (n:Lösung) im Text, bank = Auswahl für alle Lücken (jedes Wort passt nur an EINE Stelle) */
  texte: [
    {
      titel: 'Wo ist bitte der Bahnhof?', titelAr: 'أين محطة القطار من فضلك؟',
      text: 'Tourist: (1:Entschuldigung), wo ist bitte der Bahnhof?\nFrau: Das ist ganz (2:einfach). Gehen Sie hier rechts und (3:dann) geradeaus.\nTourist: (4:Also), zuerst rechts und dann geradeaus?\nFrau: Ja, (5:genau). Da (6:sehen) Sie schon den Bahnhof.\nTourist: (7:Vielen) Dank!\nFrau: Bitte, gern.',
      bank: ['Also', 'dann', 'einfach', 'Entschuldigung', 'Fahrkarte', 'genau', 'Mitte', 'sehen', 'Vielen']
    },
    {
      titel: 'Hamburg', titelAr: 'هامبورغ',
      text: 'Hamburg ist sehr (1:schön). Die Stadt hat einen Hafen und viele (2:Brücken).\nDie Köhlbrandbrücke ist fast vier (3:Kilometer) lang.\nIm Sommer fahre ich mit dem (4:Fahrrad) oder ich gehe zu (5:Fuß).\nIm (6:Juli) ist das Festival am Hafen. Ein Ticket kostet 25 (7:Euro).',
      bank: ['Brücken', 'Euro', 'Fahrrad', 'Fuß', 'Juli', 'Kilometer', 'Kirche', 'schön', 'zeigen']
    }
  ]
};
