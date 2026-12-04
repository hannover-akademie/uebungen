/* Wortschatztrainer – Netzwerk neu A1, Kapitel 5 „Alltag und Familie“
   Quellen: Übungsbuch Lernwortschatz S. 68–69 + Kursbuch „kurz und klar“ S. 63.
   Zusätzlich aus dem Kapitel: Possessivartikel (dein, sein, ihr, unser, euer), Redemittel Termin, Verspätung und Reaktionen.
   t: n = Nomen, v = Verb, x = Wort, z = Zahl, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe (nie Ablenker füreinander) */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['a1-5'] = {
  kurs: 'a1', k: 5, titel: 'Alltag und Familie', quelle: 'Lernwortschatz (ÜB S. 68–69) · kurz und klar (KB S. 63)',
  gruppen: [
    { de: 'Alltag', ar: 'الحياة اليومية' },
    { de: 'Uhrzeit', ar: 'الساعة والوقت' },
    { de: 'Familie', ar: 'العائلة' },
    { de: 'Termine und Verabredungen', ar: 'المواعيد واللقاءات' },
    { de: 'Redemittel: Termin, Verspätung, Entschuldigung', ar: 'تعبيرات: الموعد والتأخّر والاعتذار' },
    { de: 'andere wichtige Wörter und Wendungen', ar: 'كلمات وعبارات مهمة أخرى' }
  ],
  w: [
    // 0 Alltag
    { g: 0, t: 'v', de: 'schlafen', f: 'er schläft', ar: 'ينام', s: 'Das Baby {schläft}.', sa: 'الطفل الرضيع نائم.', konj: { ich: 'schlafe', du: 'schläfst', er: 'schläft', Sie: 'schlafen' } },
    { g: 0, t: 'v', de: 'duschen', ar: 'يستحمّ (بالدُّش)', s: 'Ich {dusche} morgens.', sa: 'أستحمّ صباحًا.', konj: { ich: 'dusche', du: 'duschst', er: 'duscht', Sie: 'duschen' } },
    { g: 0, t: 'v', de: 'besuchen', ar: 'يزور', s: 'Wir {besuchen} Oma und Opa.', sa: 'نزور الجدّة والجدّ.', konj: { ich: 'besuche', du: 'besuchst', er: 'besucht', Sie: 'besuchen' } },
    { g: 0, t: 'v', de: 'treffen', f: 'er trifft', ar: 'يقابل / يلتقي بـ', s: 'Er {trifft} seine Freunde.', sa: 'هو يقابل أصدقاءه.', konj: { ich: 'treffe', du: 'triffst', er: 'trifft', Sie: 'treffen' } },
    { g: 0, t: 'n', de: 'die Nachricht', pl: 'die Nachrichten', ar: 'الرسالة / الخبر', s: 'Ich schreibe eine {Nachricht}.', sa: 'أكتب رسالة.' },
    { g: 0, t: 'n', de: 'die Uni', pl: 'die Unis', ar: 'الجامعة (اختصار)', s: 'Die {Uni} ist groß.', sa: 'الجامعة كبيرة.' },
    { g: 0, t: 'w', de: 'in die Uni/Schule fahren', ar: 'يذهب إلى الجامعة / المدرسة', s: 'Ich {fahre} um acht Uhr in die Uni.', sa: 'أذهب إلى الجامعة في الساعة الثامنة.' },
    { g: 0, t: 'n', de: 'die Mensa', pl: 'die Mensen', ar: 'مطعم الجامعة', s: 'Mittags esse ich in der {Mensa}.', sa: 'ظهرًا آكل في مطعم الجامعة.' },
    { g: 0, t: 'n', de: 'die Bibliothek', pl: 'die Bibliotheken', ar: 'المكتبة (العامة)', s: 'Ich lerne in der {Bibliothek}.', sa: 'أذاكر في المكتبة.' },
    { g: 0, t: 'n', de: 'die Musikschule', pl: 'die Musikschulen', ar: 'مدرسة الموسيقى', s: 'Mein Sohn geht in die {Musikschule}.', sa: 'ابني يذهب إلى مدرسة الموسيقى.' },
    { g: 0, t: 'n', de: 'die Hausaufgabe', pl: 'die Hausaufgaben', ar: 'الواجب المنزليّ', s: 'Ich mache meine {Hausaufgaben}.', sa: 'أحلّ واجباتي المنزلية.' },
    { g: 0, t: 'n', de: 'die Zeitung', pl: 'die Zeitungen', ar: 'الجريدة', s: 'Mein Vater liest die {Zeitung}.', sa: 'أبي يقرأ الجريدة.' },
    { g: 0, t: 'w', de: 'am Computer arbeiten', ar: 'يعمل على الحاسوب', s: 'Ich {arbeite} am Computer.', sa: 'أعمل على الحاسوب.' },
    { g: 0, t: 'n', de: 'die Homepage', pl: 'die Homepages', ar: 'الصفحة الرئيسية (لموقع إلكتروني)', s: 'Die {Homepage} ist neu.', sa: 'الموقع الإلكتروني جديد.' },
    { g: 0, t: 'n', de: 'der Stress', ar: 'الضغط / التوتّر', s: 'Ich habe viel {Stress}.', sa: 'عندي ضغط كبير.' },

    // 1 Uhrzeit
    { g: 1, t: 'n', de: 'die Uhr', pl: 'die Uhren', ar: 'الساعة (الجهاز)', s: 'Die {Uhr} ist neu.', sa: 'الساعة جديدة.' },
    { g: 1, t: 'w', de: 'Wie viel Uhr ist es?', sg: 'uhr', ar: 'كم الساعة؟' },
    { g: 1, t: 'w', de: 'Wie spät ist es?', sg: 'uhr', ar: 'كم الساعة الآن؟' },
    { g: 1, t: 'w', de: 'Es ist vier Uhr.', ar: 'الساعة الرابعة.' },
    { g: 1, t: 'w', de: 'Es ist Viertel vor vier.', ar: 'الساعة الرابعة إلا ربعًا.' },
    { g: 1, t: 'w', de: 'Es ist Viertel nach vier.', ar: 'الساعة الرابعة والربع.' },
    { g: 1, t: 'w', de: 'Es ist halb fünf.', ar: 'الساعة الرابعة والنصف.' },
    { g: 1, t: 'w', de: 'Es ist kurz vor vier.', ar: 'الساعة تقترب من الرابعة.' },
    { g: 1, t: 'w', de: 'Es ist zehn nach vier.', ar: 'الساعة الرابعة وعشر دقائق.' },
    { g: 1, t: 'x', de: 'um', ar: 'في الساعة … (مع الوقت)', s: 'Der Kurs beginnt {um} drei Uhr.', sa: 'الدورة تبدأ في الساعة الثالثة.' },
    { g: 1, t: 'n', de: 'die Sekunde', pl: 'die Sekunden', ar: 'الثانية (من الوقت)', s: 'Eine Minute hat 60 {Sekunden}.', sa: 'الدقيقة فيها 60 ثانية.' },
    { g: 1, t: 'n', de: 'die Minute', pl: 'die Minuten', ar: 'الدقيقة', s: 'Ich komme in fünf {Minuten}.', sa: 'آتي بعد خمس دقائق.' },
    { g: 1, t: 'n', de: 'die Stunde', pl: 'die Stunden', ar: 'الساعة (مدّة ستين دقيقة)', s: 'Eine {Stunde} hat 60 Minuten.', sa: 'الساعة فيها 60 دقيقة.' },
    { g: 1, t: 'w', de: 'eine halbe Stunde', ar: 'نصف ساعة', s: 'Ich warte {eine halbe Stunde}.', sa: 'أنتظر نصف ساعة.' },
    { g: 1, t: 'n', de: 'die Verspätung', pl: 'die Verspätungen', ar: 'التأخّر', s: 'Der Zug hat {Verspätung}.', sa: 'القطار متأخّر.' },
    { g: 1, t: 'x', de: 'pünktlich', ar: 'في الموعد تمامًا / دقيق في المواعيد', s: 'Der Bus ist {pünktlich}.', sa: 'الحافلة في موعدها تمامًا.' },
    { g: 1, t: 'w', de: 'zu spät kommen', ar: 'يأتي متأخّرًا', s: 'Ich {komme} zu spät.', sa: 'سآتي متأخّرًا.' },

    // 2 Familie
    { g: 2, t: 'n', de: 'die Familie', pl: 'die Familien', ar: 'العائلة', s: 'Meine {Familie} wohnt in Kairo.', sa: 'عائلتي تسكن في القاهرة.' },
    { g: 2, t: 'x', de: 'der/die Verwandte', f: 'Plural: die Verwandten', ar: 'القريب / القريبة (من العائلة)', s: 'Am Wochenende besuche ich meine {Verwandten}.', sa: 'في عطلة نهاية الأسبوع أزور أقاربي.' },
    { g: 2, t: 'n', de: 'das Baby', pl: 'die Babys', ar: 'الطفل الرضيع', s: 'Das {Baby} schläft.', sa: 'الطفل الرضيع نائم.' },
    { g: 2, t: 'n', de: 'das Kind', pl: 'die Kinder', ar: 'الطفل', s: 'Wir haben zwei {Kinder}.', sa: 'عندنا طفلان.' },
    { g: 2, t: 'n', de: 'der Junge', pl: 'die Jungen', ar: 'الولد', s: 'Der {Junge} spielt Fußball.', sa: 'الولد يلعب كرة القدم.' },
    { g: 2, t: 'n', de: 'das Mädchen', pl: 'die Mädchen', ar: 'البنت', s: 'Das {Mädchen} spielt Geige.', sa: 'البنت تعزف على الكمان.' },
    { g: 2, t: 'n', de: 'der Sohn', pl: 'die Söhne', ar: 'الابن', s: 'Mein {Sohn} ist sechs Jahre alt.', sa: 'ابني عمره ست سنوات.' },
    { g: 2, t: 'n', de: 'die Tochter', pl: 'die Töchter', ar: 'الابنة', s: 'Meine {Tochter} heißt Mona.', sa: 'ابنتي اسمها منى.' },
    { g: 2, t: 'n', de: 'die Mutter', pl: 'die Mütter', sg: 'mutter', ar: 'الأمّ', s: 'Meine {Mutter} ist 47 Jahre alt.', sa: 'أمّي عمرها 47 سنة.' },
    { g: 2, t: 'n', de: 'der Vater', pl: 'die Väter', ar: 'الأب', s: 'Mein {Vater} ist Arzt.', sa: 'أبي طبيب.' },
    { g: 2, t: 'n', de: 'die Eltern', f: 'nur Plural', ar: 'الوالدان', s: 'Meine {Eltern} sind noch jung.', sa: 'والداي ما زالا شابّين.' },
    { g: 2, t: 'n', de: 'der Bruder', pl: 'die Brüder', ar: 'الأخ', s: 'Mein {Bruder} studiert in Berlin.', sa: 'أخي يدرس في جامعة ببرلين.' },
    { g: 2, t: 'n', de: 'die Schwester', pl: 'die Schwestern', ar: 'الأخت', s: 'Meine {Schwester} ist Lehrerin.', sa: 'أختي معلّمة.' },
    { g: 2, t: 'n', de: 'die Geschwister', f: 'nur Plural', ar: 'الإخوة والأخوات', s: 'Ich habe drei {Geschwister}.', sa: 'عندي ثلاثة إخوة وأخوات.' },
    { g: 2, t: 'n', de: 'die Großmutter', pl: 'die Großmütter', sg: 'oma', ar: 'الجدّة', s: 'Meine {Großmutter} kocht sehr gut.', sa: 'جدّتي تطبخ جيدًا جدًّا.' },
    { g: 2, t: 'n', de: 'die Oma', pl: 'die Omas', sg: 'oma', ar: 'الجدّة (كلمة عامّية)', s: 'Die {Oma} spielt mit dem Baby.', sa: 'الجدّة تلعب مع الطفل الرضيع.' },
    { g: 2, t: 'n', de: 'der Großvater', pl: 'die Großväter', sg: 'opa', ar: 'الجدّ', s: 'Mein {Großvater} ist 80 Jahre alt.', sa: 'جدّي عمره 80 سنة.' },
    { g: 2, t: 'n', de: 'der Opa', pl: 'die Opas', sg: 'opa', ar: 'الجدّ (كلمة عامّية)', s: 'Der {Opa} liest die Zeitung.', sa: 'الجدّ يقرأ الجريدة.' },
    { g: 2, t: 'n', de: 'die Großeltern', f: 'nur Plural', ar: 'الأجداد (الجدّ والجدّة)', s: 'Meine {Großeltern} wohnen in Assuan.', sa: 'جدّي وجدّتي يسكنان في أسوان.' },
    { g: 2, t: 'n', de: 'der Mann', pl: 'die Männer', ar: 'الرجل / الزوج', s: 'Mein {Mann} heißt Karim.', sa: 'زوجي اسمه كريم.' },
    { g: 2, t: 'n', de: 'die Frau', pl: 'die Frauen', ar: 'المرأة / الزوجة', s: 'Meine {Frau} ist Ärztin.', sa: 'زوجتي طبيبة.' },
    { g: 2, t: 'x', de: 'ledig', ar: 'أعزب / عزباء', s: 'Ich bin {ledig}.', sa: 'أنا أعزب.' },
    { g: 2, t: 'x', de: 'verheiratet', ar: 'متزوّج / متزوّجة', s: 'Ich bin {verheiratet}.', sa: 'أنا متزوّج.' },
    { g: 2, t: 'x', de: 'dein', ar: 'ـكَ (للمخاطَب، غير رسمي)', s: 'Wie heißt {dein} Bruder?', sa: 'ما اسم أخيك؟' },
    { g: 2, t: 'x', de: 'sein', ar: 'ـهُ (للملكية: أخوه)', s: 'Er besucht {seine} Eltern.', sa: 'هو يزور والديه.' },
    { g: 2, t: 'x', de: 'ihr', ar: 'ـها / ـهم (للملكية)', s: 'Sie besucht {ihre} Oma.', sa: 'هي تزور جدّتها.' },
    { g: 2, t: 'x', de: 'unser', ar: 'ـنا (للملكية)', s: '{Unser} Sohn ist sechs.', sa: 'ابننا عمره ست سنوات.' },
    { g: 2, t: 'x', de: 'euer', ar: 'ـكم (للجمع، غير رسمي)', s: '{Euer} Hund ist so süß.', sa: 'كلبكم لطيف جدًّا.' },

    // 3 Termine und Verabredungen
    { g: 3, t: 'n', de: 'die Zeit', pl: 'die Zeiten', ar: 'الوقت', s: 'Ich habe keine {Zeit}.', sa: 'ليس عندي وقت.' },
    { g: 3, t: 'w', de: 'Hast du morgen Zeit?', ar: 'هل عندك وقت غدًا؟' },
    { g: 3, t: 'v', de: 'telefonieren', ar: 'يتحدّث بالهاتف', s: 'Ich {telefoniere} mit meiner Mutter.', sa: 'أتحدّث بالهاتف مع أمّي.', konj: { ich: 'telefoniere', du: 'telefonierst', er: 'telefoniert', Sie: 'telefonieren' } },
    { g: 3, t: 'w', de: 'Auf Wiederhören.', ar: 'إلى اللقاء. (في الهاتف)' },
    { g: 3, t: 'x', de: 'am', ar: 'في (مع أيام الأسبوع)', s: 'Ich komme {am} Montag.', sa: 'آتي يوم الاثنين.' },
    { g: 3, t: 'w', de: 'von … bis', ar: 'من … إلى', s: 'Ich arbeite {von} Montag {bis} Freitag.', sa: 'أعمل من الاثنين إلى الجمعة.' },
    { g: 3, t: 'v', de: 'können', f: 'er kann', ar: 'يستطيع', s: 'Ich {kann} am Montag nicht.', sa: 'لا أستطيع يوم الاثنين.', konj: { ich: 'kann', du: 'kannst', er: 'kann', Sie: 'können' } },
    { g: 3, t: 'v', de: 'müssen', f: 'er muss', ar: 'يجب عليه', s: 'Ich {muss} arbeiten.', sa: 'يجب أن أعمل.', konj: { ich: 'muss', du: 'musst', er: 'muss', Sie: 'müssen' } },
    { g: 3, t: 'v', de: 'wollen', f: 'er will', ar: 'يريد', s: '{Wollen} wir ins Kino gehen?', sa: 'هل نريد أن نذهب إلى السينما؟', konj: { ich: 'will', du: 'willst', er: 'will', Sie: 'wollen' } },
    { g: 3, t: 'n', de: 'die Party', pl: 'die Partys', ar: 'الحفلة', s: 'Die {Party} ist am Samstag.', sa: 'الحفلة يوم السبت.' },
    { g: 3, t: 'w', de: 'eine Party machen', ar: 'يقيم حفلة', s: 'Wir {machen} am Freitag eine Party.', sa: 'نقيم حفلة يوم الجمعة.' },
    { g: 3, t: 'n', de: 'die Bar', pl: 'die Bars', ar: 'الحانة / البار', s: 'Die {Bar} ist neu.', sa: 'البار جديد.' },
    { g: 3, t: 'v', de: 'sitzen', ar: 'يجلس', s: 'Wir {sitzen} im Café.', sa: 'نجلس في المقهى.', konj: { ich: 'sitze', du: 'sitzt', er: 'sitzt', Sie: 'sitzen' } },
    { g: 3, t: 'n', de: 'der Kalender', pl: 'die Kalender', ar: 'التقويم (الأجندة)', s: 'Der Termin steht im {Kalender}.', sa: 'الموعد مكتوب في التقويم.' },
    { g: 3, t: 'n', de: 'die Besprechung', pl: 'die Besprechungen', ar: 'الاجتماع (في العمل)', s: 'Ich habe um zehn Uhr eine {Besprechung}.', sa: 'عندي اجتماع في الساعة العاشرة.' },
    { g: 3, t: 'w', de: 'Was kann ich für Sie tun?', ar: 'ماذا أستطيع أن أفعل لك؟ (رسمي)' },

    // 4 Redemittel (KB „kurz und klar“)
    { g: 4, t: 'w', de: 'Ich hätte gern einen Termin.', ar: 'أودّ أن أحجز موعدًا.' },
    { g: 4, t: 'w', de: 'Haben Sie am … einen Termin frei?', ar: 'هل عندكم موعد متاح يوم …؟' },
    { g: 4, t: 'w', de: 'Geht es am … um …?', ar: 'هل يناسب يوم … في الساعة …؟' },
    { g: 4, t: 'w', de: 'Ja, das geht.', ar: 'نعم، هذا ممكن.' },
    { g: 4, t: 'w', de: 'Nein, da kann ich leider nicht.', ar: 'لا، للأسف لا أستطيع في هذا الوقت.' },
    { g: 4, t: 'w', de: 'Es tut mir leid, ich bin zu spät.', ar: 'أنا آسف، لقد تأخّرت.' },
    { g: 4, t: 'w', de: 'Tut mir leid.', sg: 'sorry', ar: 'آسف.' },
    { g: 4, t: 'w', de: 'Bitte entschuldigen Sie.', sg: 'sorry', ar: 'أرجو المعذرة. (رسمي)' },
    { g: 4, t: 'w', de: 'Ich bitte um Entschuldigung.', sg: 'sorry', ar: 'أطلب منك المعذرة.' },
    { g: 4, t: 'w', de: 'Macht nichts.', sg: 'okay', ar: 'لا بأس. / لا يهمّ.' },
    { g: 4, t: 'w', de: 'Schon gut.', sg: 'okay', ar: 'حسنًا، لا مشكلة.' },
    { g: 4, t: 'w', de: 'Kein Problem.', sg: 'okay', ar: 'لا توجد مشكلة.' },
    { g: 4, t: 'w', de: 'Das nächste Mal bitte pünktlich!', ar: 'في المرّة القادمة كن في الموعد من فضلك!' },

    // 5 andere wichtige Wörter und Wendungen
    { g: 5, t: 'x', de: 'krank', ar: 'مريض', s: 'Mein Sohn ist {krank}.', sa: 'ابني مريض.' },
    { g: 5, t: 'n', de: 'der Sport', ar: 'الرياضة', s: 'Ich mache gern {Sport}.', sa: 'أحبّ ممارسة الرياضة.' },
    { g: 5, t: 'n', de: 'der Ball', pl: 'die Bälle', ar: 'الكرة', s: 'Der {Ball} ist neu.', sa: 'الكرة جديدة.' },
    { g: 5, t: 'n', de: 'das Motorrad', pl: 'die Motorräder', ar: 'الدرّاجة النارية', s: 'Mein Bruder fährt {Motorrad}.', sa: 'أخي يقود درّاجة نارية.' },
    { g: 5, t: 'n', de: 'die Geige', pl: 'die Geigen', ar: 'الكمان', s: 'Die {Geige} ist alt.', sa: 'الكمان قديم.' },
    { g: 5, t: 'w', de: 'Geige spielen', ar: 'يعزف على الكمان', s: 'Meine Tochter {spielt} Geige.', sa: 'ابنتي تعزف على الكمان.' },
    { g: 5, t: 'n', de: 'das Saxofon', pl: 'die Saxofone', ar: 'الساكسفون', s: 'Er spielt {Saxofon}.', sa: 'هو يعزف على الساكسفون.' },
    { g: 5, t: 'n', de: 'die Trompete', pl: 'die Trompeten', ar: 'البوق (الترومبيت)', s: 'Die {Trompete} ist laut.', sa: 'البوق صوته عالٍ.' },
    { g: 5, t: 'n', de: 'der Hund', pl: 'die Hunde', ar: 'الكلب', s: 'Der {Hund} ist so süß.', sa: 'الكلب لطيف جدًّا.' },
    { g: 5, t: 'x', de: 'süß', ar: 'لطيف / ظريف (مثل: كلب لطيف)', s: 'Euer Hund ist so {süß}.', sa: 'كلبكم لطيف جدًّا.' },
    { g: 5, t: 'n', de: 'die Idee', pl: 'die Ideen', ar: 'الفكرة', s: 'Die {Idee} ist super.', sa: 'الفكرة رائعة جدًّا.' },
    { g: 5, t: 'w', de: 'Gute Idee!', ar: 'فكرة جيدة!' },
    { g: 5, t: 'w', de: 'liebe Grüße', ar: 'مع أطيب التحيّات (في آخر الرسالة)' },
    { g: 5, t: 'x', de: 'willkommen', ar: 'مرحبًا بك / أهلًا وسهلًا', s: 'Herzlich {willkommen}!', sa: 'أهلًا وسهلًا!' },
    { g: 5, t: 'x', de: 'cool', ar: 'رائع (كلمة عامّية)', s: 'Die Party ist {cool}.', sa: 'الحفلة رائعة.' },
    { g: 5, t: 'x', de: 'falsch', ar: 'خطأ / غير صحيح', s: 'Die Antwort ist {falsch}.', sa: 'الإجابة خطأ.' },
    { g: 5, t: 'n', de: 'das Problem', pl: 'die Probleme', ar: 'المشكلة', s: 'Das ist kein {Problem}.', sa: 'هذه ليست مشكلة.' },
    { g: 5, t: 'n', de: 'die Praxis', pl: 'die Praxen', ar: 'العيادة', s: 'Die {Praxis} ist am Freitag zu.', sa: 'العيادة مغلقة يوم الجمعة.' },
    { g: 5, t: 'x', de: 'schade', ar: 'للأسف / يا للخسارة', s: 'Du kannst nicht kommen? {Schade}!', sa: 'لا تستطيع أن تأتي؟ يا للخسارة!' }
  ],

  /* Redemittel „kurz und klar“ (KB S. 63): Frage → passende Reaktion. k = Thema (Reaktionen mit anderem k sind falsch) */
  dialog: [
    { k: 'uhr', q: 'Wie spät ist es?', qa: 'كم الساعة الآن؟', r: 'Es ist Viertel vor drei.', ra: 'الساعة الثالثة إلا ربعًا.' },
    { k: 'uhr', q: 'Wie viel Uhr ist es?', qa: 'كم الساعة؟', r: 'Es ist halb zwei.', ra: 'الساعة الواحدة والنصف.' },
    { k: 'termin', q: 'Wann kommst du?', qa: 'متى تأتي؟', r: 'Um zehn nach neun.', ra: 'في الساعة التاسعة وعشر دقائق.' },
    { k: 'termin', q: 'Von wann bis wann arbeitest du?', qa: 'من متى إلى متى تعمل؟', r: 'Von neun bis halb zwei.', ra: 'من التاسعة إلى الواحدة والنصف.' },
    { k: 'termin', q: 'Hast du morgen Zeit?', qa: 'هل عندك وقت غدًا؟', r: 'Ja, am Nachmittag.', ra: 'نعم، بعد الظهر.' },
    { k: 'termin', q: 'Haben Sie am Freitag einen Termin frei?', qa: 'هل عندكم موعد متاح يوم الجمعة؟', r: 'Ja. Da geht es um 14:15 Uhr.', ra: 'نعم. يناسب في الساعة 14:15.' },
    { k: 'termin', q: 'Geht es am Montag um neun Uhr?', qa: 'هل يناسب يوم الاثنين في الساعة التاسعة؟', r: 'Ja, das geht.', ra: 'نعم، هذا ممكن.' },
    { k: 'termin', q: 'Können Sie am Dienstag um elf Uhr kommen?', qa: 'هل تستطيع أن تأتي يوم الثلاثاء في الساعة الحادية عشرة؟', r: 'Nein, da kann ich leider nicht.', ra: 'لا، للأسف لا أستطيع في هذا الوقت.' },
    { k: 'termin', q: 'Entschuldigung, ich bin zu spät.', qa: 'عذرًا، لقد تأخّرت.', r: 'Kein Problem.', ra: 'لا توجد مشكلة.' },
    { k: 'termin', q: 'Es tut mir leid, ich bin zu spät.', qa: 'أنا آسف، لقد تأخّرت.', r: 'Macht nichts.', ra: 'لا بأس.' },
    { k: 'termin', q: 'Ich bitte um Entschuldigung.', qa: 'أطلب منك المعذرة.', r: 'Das nächste Mal bitte pünktlich!', ra: 'في المرّة القادمة كن في الموعد من فضلك!' },
    { k: 'familie', q: 'Hast du Geschwister?', qa: 'هل عندك إخوة وأخوات؟', r: 'Ja, einen Bruder und zwei Schwestern.', ra: 'نعم، أخ وأختان.' },
    { k: 'familie', q: 'Bist du verheiratet?', qa: 'هل أنت متزوّج؟', r: 'Nein, ich bin ledig.', ra: 'لا، أنا أعزب.' },
    { k: 'familie', q: 'Wie alt ist dein Sohn?', qa: 'كم عمر ابنك؟', r: 'Er ist sechs.', ra: 'عمره ست سنوات.' },
    { k: 'telefon', q: 'Praxis Dr. Weber, guten Tag. Was kann ich für Sie tun?', qa: 'عيادة الدكتور فيبر، طاب يومك. ماذا أستطيع أن أفعل لك؟', r: 'Ich hätte gern einen Termin.', ra: 'أودّ أن أحجز موعدًا.' },
    { k: 'telefon', q: 'Auf Wiederhören!', qa: 'إلى اللقاء! (في الهاتف)', r: 'Auf Wiederhören!', ra: 'إلى اللقاء!' }
  ],
  dialogThemen: {
    uhr: ['die Uhrzeit nennen', 'ذكر الساعة'],
    termin: ['Termine vereinbaren und sich entschuldigen', 'تحديد المواعيد والاعتذار عن التأخّر'],
    familie: ['über die Familie sprechen', 'الحديث عن العائلة'],
    telefon: ['am Telefon', 'في الهاتف']
  },

  /* Situationen für die Kapitelprüfung: a = richtige Wendung (= Eintrag in w), d = 3 Ablenker, die in der Situation NICHT passen */
  sit: [
    { a: 'Es ist Viertel vor vier.', d: ['Es ist Viertel nach vier.', 'Es ist halb vier.', 'Es ist vier Uhr.'], s: '🕒 Es ist 15:45 Uhr. Ihr Freund fragt: „Wie spät ist es?“', sa: 'الساعة 15:45، وصديقك يسأل: كم الساعة الآن؟' },
    { a: 'Es ist Viertel nach vier.', d: ['Es ist Viertel vor vier.', 'Es ist halb vier.', 'Es ist zehn nach vier.'], s: '🕓 Es ist 16:15 Uhr. Eine Frau fragt: „Wie viel Uhr ist es?“', sa: 'الساعة 16:15، وامرأة تسأل: كم الساعة؟' },
    { a: 'Es ist halb fünf.', d: ['Es ist halb vier.', 'Es ist Viertel nach vier.', 'Es ist kurz vor vier.'], s: '🕟 Es ist 16:30 Uhr. Ihre Kollegin fragt: „Wie spät ist es?“', sa: 'الساعة 16:30، وزميلتك تسأل: كم الساعة الآن؟' },
    { a: 'Es ist kurz vor vier.', d: ['Es ist zehn nach vier.', 'Es ist halb fünf.', 'Es ist Viertel nach vier.'], s: '🕒 Es ist 15:58 Uhr. Ihr Sohn fragt: „Wie spät ist es?“', sa: 'الساعة 15:58، وابنك يسأل: كم الساعة الآن؟' },
    { a: 'Es ist zehn nach vier.', d: ['Es ist zehn vor vier.', 'Es ist Viertel nach vier.', 'Es ist halb fünf.'], s: '🕓 Es ist 16:10 Uhr. Ein Mann fragt: „Wie viel Uhr ist es?“', sa: 'الساعة 16:10، ورجل يسأل: كم الساعة؟' },
    { a: 'Es ist vier Uhr.', d: ['Es ist halb vier.', 'Es ist Viertel vor vier.', 'Es ist zehn nach vier.'], s: '🕓 Es ist 16:00 Uhr. Ihre Tochter fragt: „Wie spät ist es?“', sa: 'الساعة 16:00، وابنتك تسأل: كم الساعة الآن؟' },
    { a: 'Wie spät ist es?', d: ['Hast du morgen Zeit?', 'Was kann ich für Sie tun?', 'Gute Idee!'], s: 'Sie haben keine Uhr. Sie möchten die Uhrzeit wissen.', sa: 'ليس معك ساعة، وتريد أن تعرف الوقت.' },
    { a: 'Ich hätte gern einen Termin.', d: ['Auf Wiederhören.', 'Macht nichts.', 'Gute Idee!'], s: 'Sie sind krank und rufen beim Arzt an. Die Praxis fragt: „Was kann ich für Sie tun?“', sa: 'أنت مريض وتتصل بالطبيب. العيادة تسأل: ماذا أستطيع أن أفعل لك؟' },
    { a: 'Auf Wiederhören.', d: ['Guten Appetit!', 'Gute Idee!', 'Macht nichts.'], s: 'Sie telefonieren mit der Praxis. Das Gespräch ist zu Ende.', sa: 'تتحدّث بالهاتف مع العيادة، وانتهت المكالمة.' },
    { a: 'Was kann ich für Sie tun?', d: ['Tut mir leid.', 'Auf Wiederhören.', 'Kein Problem.'], s: 'Sie arbeiten in einer Praxis. Das Telefon klingelt. Sie sagen: „Praxis Dr. Weber, guten Tag.“ Und dann?', sa: 'تعمل في عيادة، والهاتف يرنّ. تقول: عيادة الدكتور فيبر، طاب يومك. ثم ماذا تقول؟' },
    { a: 'Es tut mir leid, ich bin zu spät.', d: ['Macht nichts.', 'Kein Problem.', 'Das nächste Mal bitte pünktlich!'], s: 'Der Kurs beginnt um 9 Uhr. Sie kommen um 9:20 Uhr.', sa: 'الدورة تبدأ في الساعة 9، وأنت تصل في الساعة 9:20.' },
    { a: 'Macht nichts.', d: ['Tut mir leid.', 'Auf Wiederhören.', 'Gute Idee!'], s: 'Ihre Freundin kommt fünf Minuten zu spät und sagt: „Tut mir leid!“ Das ist kein Problem für Sie.', sa: 'صديقتك تأتي متأخّرة خمس دقائق وتقول: آسفة! وهذا لا يزعجك.' },
    { a: 'Das nächste Mal bitte pünktlich!', d: ['Gute Idee!', 'Auf Wiederhören.', 'Hast du morgen Zeit?'], s: 'Sie sind Lehrer. Ein Teilnehmer kommt schon das dritte Mal zu spät. Sie finden das nicht gut.', sa: 'أنت معلّم، وأحد المشاركين يتأخّر للمرّة الثالثة، وهذا لا يعجبك.' },
    { a: 'Gute Idee!', d: ['Tut mir leid.', 'Macht nichts.', 'Auf Wiederhören.'], s: 'Ihr Freund fragt: „Wollen wir am Samstag eine Party machen?“ Sie finden das super.', sa: 'صديقك يسأل: هل نقيم حفلة يوم السبت؟ وأنت تجد الفكرة رائعة.' },
    { a: 'Hast du morgen Zeit?', d: ['Wie spät ist es?', 'Was kann ich für Sie tun?', 'Auf Wiederhören.'], s: 'Sie möchten Ihre Freundin morgen treffen. Was fragen Sie?', sa: 'تريد أن تقابل صديقتك غدًا. ماذا تسألها؟' },
    { a: 'liebe Grüße', d: ['Auf Wiederhören.', 'Was kann ich für Sie tun?', 'Tut mir leid.'], s: 'Sie schreiben eine Nachricht an Ihre Freundin. Was schreiben Sie am Ende?', sa: 'تكتب رسالة إلى صديقتك. ماذا تكتب في النهاية؟' }
  ],

  /* Lückentexte für die Kapitelprüfung: (n:Lösung) im Text, bank = Auswahl für alle Lücken (jedes Wort passt nur an EINE Stelle) */
  texte: [
    {
      titel: 'Ein Termin beim Arzt', titelAr: 'موعد عند الطبيب',
      text: 'Praxis: Praxis Dr. Weber, guten Tag. Was kann ich für Sie (1:tun)?\nHerr Ali: Guten Tag. Ich (2:hätte) gern einen Termin.\nPraxis: Geht es (3:am) Donnerstag (4:um) halb zehn?\nHerr Ali: Nein, da (5:kann) ich leider nicht. Da muss ich (6:arbeiten).\nPraxis: Und am Freitag um Viertel (7:nach) vier?\nHerr Ali: Ja, das geht. Vielen Dank! Auf (8:Wiederhören)!',
      bank: ['am', 'arbeiten', 'Familie', 'hätte', 'kann', 'nach', 'spät', 'tun', 'um', 'Wiederhören']
    },
    {
      titel: 'Meine Familie', titelAr: 'عائلتي',
      text: 'Ich heiße Mona. Ich bin 30 Jahre alt und (1:verheiratet). Mein (2:Mann) heißt Karim.\nWir haben zwei (3:Kinder): einen Sohn und eine (4:Tochter).\nMeine (5:Eltern) wohnen in Kairo. Ich habe einen Bruder und zwei Schwestern, also drei (6:Geschwister).\nAm Wochenende (7:besuchen) wir Oma und Opa.',
      bank: ['besuchen', 'Eltern', 'Geschwister', 'Kalender', 'Kinder', 'Mann', 'pünktlich', 'Tochter', 'verheiratet']
    }
  ]
};
