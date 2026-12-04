/* Wortschatztrainer – Netzwerk neu A1, Kapitel 11 „Die Jacke gefällt mir!“
   Quellen: Übungsbuch Lernwortschatz S. 148–149 + Kursbuch „kurz und klar“ S. 135.
   Zusätzlich aus dem Kapitel: bezahlen, dieser, die Größe (Kleidung), Redemittel „Gespräche beim Kleiderkauf“ und „sich im Kaufhaus orientieren“.
   t: n = Nomen, v = Verb, x = Wort, z = Zahl, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe (nie Ablenker füreinander) */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['a1-11'] = {
  kurs: 'a1', k: 11, titel: 'Die Jacke gefällt mir!', quelle: 'Lernwortschatz (ÜB S. 148–149) · kurz und klar (KB S. 135)',
  gruppen: [
    { de: 'Kleidung', ar: 'الملابس' },
    { de: 'Geschäfte', ar: 'المحلّات' },
    { de: 'über Kleidung sprechen', ar: 'التحدّث عن الملابس' },
    { de: 'Kleidung online kaufen', ar: 'شراء الملابس عبر الإنترنت' },
    { de: 'im Kaufhaus', ar: 'في المتجر الكبير' },
    { de: 'Öffnungszeiten', ar: 'مواعيد العمل' },
    { de: 'Trendstadt Berlin', ar: 'برلين مدينة الموضة' },
    { de: 'Redemittel: beim Kleiderkauf', ar: 'تعبيرات: عند شراء الملابس' },
    { de: 'andere wichtige Wörter und Wendungen', ar: 'كلمات وعبارات مهمة أخرى' }
  ],
  w: [
    // 0 Kleidung
    { g: 0, t: 'n', de: 'die Kleidung', sg: 'kleidung', ar: 'الملابس', s: 'Im Kaufhaus gibt es {Kleidung} für Frauen, Männer und Kinder.', sa: 'في المتجر الكبير توجد ملابس للنساء والرجال والأطفال.' },
    { g: 0, t: 'n', de: 'die Klamotten', f: 'nur Plural', sg: 'kleidung', ar: 'الهدوم (عاميّة)', s: 'Ich brauche neue {Klamotten}.', sa: 'أحتاج هدومًا جديدة.' },
    { g: 0, t: 'n', de: 'die Hose', pl: 'die Hosen', sg: 'unten', ar: 'البنطلون', s: 'Die {Hose} ist zu lang für meine Beine.', sa: 'البنطلون طويل جدًّا على ساقيّ.' },
    { g: 0, t: 'n', de: 'die Jeans', pl: 'die Jeans', sg: 'unten', ar: 'الجينز', s: 'Ich trage gern blaue {Jeans}.', sa: 'أحبّ ارتداء الجينز الأزرق.' },
    { g: 0, t: 'n', de: 'der Rock', pl: 'die Röcke', sg: 'unten', ar: 'التنّورة (الجيبة)', s: 'Ein {Rock} ist wie ein Kleid, aber nur für unten.', sa: 'الجيبة مثل الفستان، لكن للجزء السفليّ فقط.' },
    { g: 0, t: 'n', de: 'das T-Shirt', pl: 'die T-Shirts', sg: 'oben', ar: 'التيشيرت', s: 'Ich trage ein {T-Shirt} unter dem Pullover.', sa: 'أرتدي تيشيرت تحت البلوفر.' },
    { g: 0, t: 'n', de: 'das Hemd', pl: 'die Hemden', sg: 'oben', ar: 'القميص', s: 'Zum Anzug trägt er ein weißes {Hemd}.', sa: 'مع البدلة يرتدي قميصًا أبيض.' },
    { g: 0, t: 'n', de: 'der Pullover', pl: 'die Pullover', sg: 'oben', ar: 'البلوفر (الكنزة)', s: 'Unter der Jacke trage ich einen {Pullover}.', sa: 'تحت الجاكيت أرتدي بلوفر.' },
    { g: 0, t: 'n', de: 'der Pulli', pl: 'die Pullis', sg: 'oben', ar: 'البلوفر (كلمة قصيرة)', s: 'Ein Pullover heißt auch {Pulli}.', sa: 'البلوفر يُسمّى أيضًا «بولي».' },
    { g: 0, t: 'n', de: 'das Sweatshirt', pl: 'die Sweatshirts', sg: 'oben', ar: 'السويت شيرت', s: 'Beim Sport trage ich ein bequemes {Sweatshirt}.', sa: 'في الرياضة أرتدي سويت شيرت مريحًا.' },
    { g: 0, t: 'n', de: 'die Bluse', pl: 'die Blusen', sg: 'oben', ar: 'البلوزة', s: 'Eine {Bluse} ist wie ein Hemd für Frauen.', sa: 'البلوزة مثل القميص للنساء.' },
    { g: 0, t: 'n', de: 'das Kleid', pl: 'die Kleider', ar: 'الفستان', s: 'Auf der Hochzeit trägt sie ein langes {Kleid}.', sa: 'في الفرح ترتدي فستانًا طويلًا.' },
    { g: 0, t: 'n', de: 'der Anzug', pl: 'die Anzüge', ar: 'البدلة', s: 'Im Büro trägt er einen {Anzug} und eine Krawatte.', sa: 'في المكتب يرتدي بدلة وربطة عنق.' },
    { g: 0, t: 'n', de: 'die Krawatte', pl: 'die Krawatten', ar: 'ربطة العنق (الكرافتة)', s: 'Die {Krawatte} trägt man zum Hemd um den Hals.', sa: 'ربطة العنق تُلبس مع القميص حول الرقبة.' },
    { g: 0, t: 'n', de: 'der Mantel', pl: 'die Mäntel', sg: 'warm', ar: 'المعطف (البالطو)', s: 'Im Winter trage ich einen langen {Mantel}.', sa: 'في الشتاء أرتدي معطفًا طويلًا.' },
    { g: 0, t: 'n', de: 'die Jacke', pl: 'die Jacken', sg: 'warm', ar: 'الجاكيت (السترة)', s: 'Es ist kühl. Nimm eine {Jacke} mit!', sa: 'الجوّ بارد قليلًا. خذ معك جاكيت!' },
    { g: 0, t: 'n', de: 'der Schuh', pl: 'die Schuhe', sg: 'schuh', ar: 'الحذاء', s: 'Die {Schuhe} sind zu klein für meine Füße.', sa: 'الحذاء صغير جدًّا على قدميّ.' },
    { g: 0, t: 'n', de: 'der Stiefel', pl: 'die Stiefel', sg: 'schuh', ar: 'الحذاء الطويل (البوت)', s: 'Im Winter trage ich warme {Stiefel}.', sa: 'في الشتاء أرتدي بوتًا دافئًا.' },
    { g: 0, t: 'n', de: 'die Mütze', pl: 'die Mützen', sg: 'warm', ar: 'القبّعة الصوفية (الطاقية)', s: 'Im Winter trage ich eine {Mütze} auf dem Kopf.', sa: 'في الشتاء أرتدي طاقية على رأسي.' },
    { g: 0, t: 'n', de: 'der Hut', pl: 'die Hüte', ar: 'القبّعة (البرنيطة)', s: 'Im Sommer trägt Opa einen {Hut} gegen die Sonne.', sa: 'في الصيف يرتدي الجدّ قبّعة ضدّ الشمس.' },
    { g: 0, t: 'n', de: 'der Schal', pl: 'die Schals', sg: 'warm', ar: 'الوشاح (الكوفية)', s: 'Ich trage einen {Schal} um den Hals.', sa: 'أرتدي كوفية حول رقبتي.' },
    { g: 0, t: 'n', de: 'das Tuch', pl: 'die Tücher', ar: 'المنديل (الإيشارب)', s: 'Sie trägt ein {Tuch} um den Kopf.', sa: 'هي ترتدي إيشاربًا حول رأسها.' },
    { g: 0, t: 'n', de: 'die Tasche', pl: 'die Taschen', ar: 'الحقيبة (الشنطة)', s: 'Ich trage meine Bücher in einer {Tasche}.', sa: 'أحمل كتبي في شنطة.' },
    { g: 0, t: 'n', de: 'die Uhr', pl: 'die Uhren', ar: 'الساعة', s: 'Wie spät ist es? Ich habe keine {Uhr}.', sa: 'كم الساعة؟ ليس معي ساعة.' },
    { g: 0, t: 'n', de: 'der Schmuck', ar: 'المجوهرات (الحُليّ)', s: 'Sie trägt gern {Schmuck} aus Gold.', sa: 'هي تحبّ ارتداء الحُليّ الذهبية.' },
    { g: 0, t: 'n', de: 'die Größe', pl: 'die Größen', ar: 'المقاس', s: 'Welche {Größe} brauchen Sie? M oder L?', sa: 'أيّ مقاس تحتاج؟ M أم L؟' },

    // 1 Geschäfte
    { g: 1, t: 'n', de: 'das Kleidergeschäft', pl: 'die Kleidergeschäfte', sg: 'laden', ar: 'محلّ الملابس', s: 'Im {Kleidergeschäft} kaufe ich eine Hose.', sa: 'في محلّ الملابس أشتري بنطلونًا.' },
    { g: 1, t: 'n', de: 'das Kaufhaus', pl: 'die Kaufhäuser', sg: 'laden', ar: 'المتجر الكبير (المول)', s: 'Im {Kaufhaus} gibt es alles: Kleidung, Bücher und Kosmetik.', sa: 'في المتجر الكبير يوجد كل شيء: ملابس وكتب ومستحضرات تجميل.' },
    { g: 1, t: 'n', de: 'der Laden', pl: 'die Läden', sg: 'laden', ar: 'المحلّ (الدكّان)', s: 'Der {Laden} an der Ecke ist klein.', sa: 'الدكّان على الناصية صغير.' },
    { g: 1, t: 'n', de: 'der Buchladen', pl: 'die Buchläden', ar: 'محلّ الكتب (المكتبة)', s: 'Bücher kauft man im {Buchladen}.', sa: 'الكتب تُشترى من المكتبة.' },
    { g: 1, t: 'n', de: 'der Secondhand-Laden', pl: 'die Secondhand-Läden', ar: 'محلّ الملابس المستعملة', s: 'Im {Secondhand-Laden} sind die Sachen alt und billig.', sa: 'في محلّ المستعمل الأشياء قديمة ورخيصة.' },
    { g: 1, t: 'n', de: 'der Shop', pl: 'die Shops', sg: 'laden', ar: 'المتجر (الشوب)', s: 'Ich kaufe Kleidung in einem {Shop} im Internet.', sa: 'أشتري الملابس من متجر على الإنترنت.' },
    { g: 1, t: 'v', de: 'shoppen', f: 'hat geshoppt', ar: 'يتسوّق (للمتعة)', s: 'Am Samstag gehe ich {shoppen}.', sa: 'يوم السبت أذهب للتسوّق.', konj: { ich: 'shoppe', du: 'shoppst', er: 'shoppt', Sie: 'shoppen' } },
    { g: 1, t: 'n', de: 'die Kasse', pl: 'die Kassen', ar: 'الخزينة (الكاشير)', s: 'Bitte zahlen Sie an der {Kasse}.', sa: 'من فضلك ادفع عند الكاشير.' },
    { g: 1, t: 'v', de: 'bezahlen', f: 'hat bezahlt', ar: 'يدفع', s: 'Ich {bezahle} mit Karte.', sa: 'أدفع بالبطاقة.', konj: { ich: 'bezahle', du: 'bezahlst', er: 'bezahlt', Sie: 'bezahlen' } },

    // 2 über Kleidung sprechen
    { g: 2, t: 'n', de: 'die Mode', pl: 'die Moden', ar: 'الموضة', s: 'Sie liest gern Zeitschriften über {Mode}.', sa: 'هي تحبّ قراءة المجلّات عن الموضة.' },
    { g: 2, t: 'x', de: 'bequem', ar: 'مريح', s: 'In den Schuhen kann ich gut laufen. Sie sind {bequem}.', sa: 'أستطيع أن أمشي جيدًا بهذا الحذاء. إنّه مريح.' },
    { g: 2, t: 'x', de: 'eng', ar: 'ضيّق', s: 'Die Jeans ist zu {eng}. Ich brauche eine weite Jeans.', sa: 'الجينز ضيّق جدًّا. أحتاج جينزًا واسعًا.' },
    { g: 2, t: 'x', de: 'weit', ar: 'واسع', s: 'Die Hose ist viel zu {weit}. Ich brauche eine enge Hose.', sa: 'البنطلون واسع جدًّا. أحتاج بنطلونًا ضيّقًا.' },
    { g: 2, t: 'x', de: 'kurz', ar: 'قصير', s: 'Der Rock ist {kurz}, nicht lang.', sa: 'الجيبة قصيرة، ليست طويلة.' },
    { g: 2, t: 'x', de: 'lang', ar: 'طويل', s: 'Das Kleid ist {lang}, nicht kurz.', sa: 'الفستان طويل، ليس قصيرًا.' },
    { g: 2, t: 'x', de: 'viel zu', ar: 'زيادة عن اللزوم (جدًّا)', s: 'Die Hose ist {viel zu} weit.', sa: 'البنطلون واسع زيادة عن اللزوم.' },
    { g: 2, t: 'x', de: 'besser', ar: 'أفضل', s: 'Die rote Jacke ist gut, aber die blaue ist noch {besser}.', sa: 'الجاكيت الأحمر جيد، لكنّ الأزرق أفضل.' },
    { g: 2, t: 'x', de: 'kaputt', ar: 'معطّل / مكسور', s: 'Die Uhr geht nicht. Sie ist {kaputt}.', sa: 'الساعة لا تعمل. إنّها معطّلة.' },
    { g: 2, t: 'x', de: 'doof', ar: 'سخيف (عاميّة)', s: 'Das Wetter ist {doof}, es regnet immer.', sa: 'الطقس سخيف، إنّها تمطر دائمًا.' },
    { g: 2, t: 'x', de: 'also', ar: 'إذن / يعني', s: 'Es regnet, {also} nehme ich einen Schirm mit.', sa: 'إنّها تمطر، إذن سآخذ معي مظلّة.' },
    { g: 2, t: 'v', de: 'tragen', f: 'er trägt, hat getragen', ar: 'يرتدي / يحمل', s: 'Sie {trägt} gern Jeans und T-Shirts.', sa: 'هي تحبّ ارتداء الجينز والتيشيرتات.', konj: { ich: 'trage', du: 'trägst', er: 'trägt', Sie: 'tragen' } },
    { g: 2, t: 'v', de: 'stehen', f: 'er steht, hat gestanden', sg: 'dativ', ar: 'يليق بـ', s: 'Der Pulli {steht} ihr gut.', sa: 'البلوفر يليق بها.', konj: { ich: 'stehe', du: 'stehst', er: 'steht', Sie: 'stehen' } },
    { g: 2, t: 'v', de: 'gefallen', f: 'er gefällt, hat gefallen', sg: 'dativ', ar: 'يعجب', s: 'Die Jacke {gefällt} ihm nicht.', sa: 'الجاكيت لا يعجبه.', konj: { ich: 'gefalle', du: 'gefällst', er: 'gefällt', Sie: 'gefallen' } },
    { g: 2, t: 'v', de: 'passen', f: 'hat gepasst', sg: 'dativ', ar: 'يناسب (المقاس)', s: 'Die Hose {passt} mir nicht.', sa: 'البنطلون ليس على مقاسي.', konj: { ich: 'passe', du: 'passt', er: 'passt', Sie: 'passen' } },
    { g: 2, t: 'v', de: 'meinen', f: 'hat gemeint', ar: 'يقصد / يرى', s: 'Welche Jacke {meinst} du?', sa: 'أيّ جاكيت تقصد؟', konj: { ich: 'meine', du: 'meinst', er: 'meint', Sie: 'meinen' } },
    { g: 2, t: 'w', de: 'Was meinst du?', ar: 'ما رأيك؟' },
    { g: 2, t: 'v', de: 'anziehen', f: 'an|ziehen, hat angezogen', sg: 'anziehen', ar: 'يلبس', s: 'Es ist kalt. Ich {ziehe} den Mantel {an}.', sa: 'الجوّ بارد. ألبس المعطف.' },
    { g: 2, t: 'v', de: 'ausziehen', f: 'aus|ziehen, hat ausgezogen', ar: 'يخلع', s: 'Zu Hause {ziehe} ich die Schuhe {aus}.', sa: 'في البيت أخلع الحذاء.' },
    { g: 2, t: 'v', de: 'anprobieren', f: 'an|probieren, hat anprobiert', sg: 'anziehen', ar: 'يقيس (الملابس)', s: 'Im Geschäft {probiere} ich die Hose {an}.', sa: 'في المحلّ أقيس البنطلون.' },
    { g: 2, t: 'v', de: 'empfehlen', f: 'er empfiehlt, hat empfohlen', ar: 'ينصح بـ / يوصي', s: 'Was {empfehlen} Sie mir?', sa: 'بماذا تنصحني؟', konj: { ich: 'empfehle', du: 'empfiehlst', er: 'empfiehlt', Sie: 'empfehlen' } },
    { g: 2, t: 'x', de: 'dieser', f: 'dieses, diese', ar: 'هذا', s: 'Ich nehme {diesen} Mantel.', sa: 'سآخذ هذا المعطف.' },

    // 3 Kleidung online kaufen
    { g: 3, t: 'x', de: 'online', ar: 'عبر الإنترنت (أونلاين)', s: 'Ich kaufe meine Kleidung {online}.', sa: 'أشتري ملابسي أونلاين.' },
    { g: 3, t: 'v', de: 'entdecken', f: 'hat entdeckt', ar: 'يكتشف (يعثر على)', s: 'Wo hast du die Jacke {entdeckt}?', sa: 'أين وجدت هذا الجاكيت؟', konj: { ich: 'entdecke', du: 'entdeckst', er: 'entdeckt', Sie: 'entdecken' } },
    { g: 3, t: 'w', de: 'im Internet bestellen', ar: 'يطلب عبر الإنترنت', s: 'Ich {bestelle} die Schuhe im Internet.', sa: 'أطلب الحذاء عبر الإنترنت.' },
    { g: 3, t: 'v', de: 'kriegen', f: 'hat gekriegt', ar: 'يحصل على (عاميّة)', s: 'Das Paket {kriege} ich morgen.', sa: 'سأستلم الطرد غدًا.', konj: { ich: 'kriege', du: 'kriegst', er: 'kriegt', Sie: 'kriegen' } },
    { g: 3, t: 'v', de: 'ankommen', f: 'an|kommen, ist angekommen', ar: 'يصل', s: 'Das Paket {kommt} morgen {an}.', sa: 'الطرد يصل غدًا.' },
    { g: 3, t: 'v', de: 'umtauschen', f: 'um|tauschen, hat umgetauscht', sg: 'zurueck', ar: 'يستبدل', s: 'Die Hose ist zu klein. Ich {tausche} sie {um}.', sa: 'البنطلون صغير جدًّا. سأستبدله.' },
    { g: 3, t: 'v', de: 'zurückschicken', f: 'zurück|schicken, hat zurückgeschickt', sg: 'zurueck', ar: 'يُعيد (يرسل مرّة أخرى)', s: 'Die Schuhe passen nicht. Ich {schicke} sie {zurück}.', sa: 'الحذاء ليس على مقاسي. سأعيده.' },
    { g: 3, t: 'v', de: 'nerven', f: 'hat genervt', ar: 'يزعج (يضايق)', s: 'Das {nervt}!', sa: 'هذا مزعج!', konj: { ich: 'nerve', du: 'nervst', er: 'nervt', Sie: 'nerven' } },

    // 4 im Kaufhaus
    { g: 4, t: 'n', de: 'das Produkt', pl: 'die Produkte', ar: 'المُنتَج', s: 'Dieses {Produkt} ist neu im Shop.', sa: 'هذا المُنتَج جديد في المتجر.' },
    { g: 4, t: 'n', de: 'das Papier', pl: 'die Papiere', ar: 'الورق', s: 'Ich schreibe auf {Papier}.', sa: 'أكتب على الورق.' },
    { g: 4, t: 'n', de: 'der Kugelschreiber', pl: 'die Kugelschreiber', sg: 'stift', ar: 'القلم الجافّ', s: 'Ich unterschreibe mit dem {Kugelschreiber}.', sa: 'أوقّع بالقلم الجافّ.' },
    { g: 4, t: 'n', de: 'der Bleistift', pl: 'die Bleistifte', sg: 'stift', ar: 'القلم الرصاص', s: 'Mit dem {Bleistift} male ich ein Bild.', sa: 'أرسم صورة بالقلم الرصاص.' },
    { g: 4, t: 'n', de: 'die Zeitschrift', pl: 'die Zeitschriften', ar: 'المجلّة', s: 'Ich lese eine {Zeitschrift} über Autos.', sa: 'أقرأ مجلّة عن السيارات.' },
    { g: 4, t: 'n', de: 'die Kosmetik', ar: 'مستحضرات التجميل', s: 'Die {Kosmetik} finden Sie im Erdgeschoss.', sa: 'مستحضرات التجميل تجدها في الطابق الأرضيّ.' },
    { g: 4, t: 'n', de: 'das Parfüm', pl: 'die Parfüms', ar: 'العطر (البرفان)', s: 'Das {Parfüm} riecht gut.', sa: 'العطر رائحته جميلة.' },
    { g: 4, t: 'n', de: 'das Duschgel', pl: 'die Duschgels', ar: 'جل الاستحمام (الشاور جل)', s: 'Unter der Dusche brauche ich {Duschgel}.', sa: 'تحت الدُّش أحتاج شاور جل.' },
    { g: 4, t: 'n', de: 'die Kamera', pl: 'die Kameras', ar: 'الكاميرا', s: 'Mit der {Kamera} mache ich Fotos.', sa: 'ألتقط الصور بالكاميرا.' },
    { g: 4, t: 'n', de: 'der USB-Stick', pl: 'die USB-Sticks', ar: 'الفلاشة', s: 'Die Fotos sind auf dem {USB-Stick}.', sa: 'الصور على الفلاشة.' },
    { g: 4, t: 'n', de: 'der Haushalt', pl: 'die Haushalte', ar: 'الأدوات المنزلية / شؤون البيت', s: 'Töpfe und Teller finden Sie in der Abteilung {Haushalt}.', sa: 'الحلل والأطباق تجدها في قسم الأدوات المنزلية.' },
    { g: 4, t: 'x', de: 'praktisch', ar: 'عمليّ', s: 'Die Tasche hat viel Platz. Sie ist sehr {praktisch}.', sa: 'الشنطة فيها مكان كبير. إنّها عملية جدًّا.' },
    { g: 4, t: 'n', de: 'das Untergeschoss', pl: 'die Untergeschosse', ar: 'الطابق السفليّ (البدروم)', s: 'Lebensmittel finden Sie im {Untergeschoss}.', sa: 'المواد الغذائية تجدها في الطابق السفليّ.' },

    // 5 Öffnungszeiten
    { g: 5, t: 'n', de: 'die Öffnungszeiten', f: 'nur Plural', ar: 'مواعيد العمل (الفتح)', s: 'Die {Öffnungszeiten} stehen an der Tür.', sa: 'مواعيد العمل مكتوبة على الباب.' },
    { g: 5, t: 'v', de: 'öffnen', f: 'hat geöffnet', ar: 'يفتح', s: 'Das Geschäft {öffnet} morgens um 9 Uhr.', sa: 'المحلّ يفتح صباحًا الساعة 9.', konj: { ich: 'öffne', du: 'öffnest', er: 'öffnet', Sie: 'öffnen' } },
    { g: 5, t: 'v', de: 'schließen', f: 'er schließt, hat geschlossen', ar: 'يُغلق', s: 'Das Geschäft {schließt} abends um 20 Uhr.', sa: 'المحلّ يُغلق مساءً الساعة 20.', konj: { ich: 'schließe', du: 'schließt', er: 'schließt', Sie: 'schließen' } },
    { g: 5, t: 'w', de: 'täglich geöffnet von 9 bis 18 Uhr', ar: 'مفتوح يوميًّا من 9 إلى 18' },
    { g: 5, t: 'w', de: 'Von 14 bis 15 Uhr ist das Café geschlossen.', ar: 'من 14 إلى 15 المقهى مُغلق.' },
    { g: 5, t: 'w', de: 'auf sein', ar: 'مفتوح', s: 'Es ist 10 Uhr. Das Geschäft ist {auf}.', sa: 'الساعة 10. المحلّ مفتوح.' },
    { g: 5, t: 'w', de: 'zu sein', ar: 'مُغلق', s: 'Es ist Sonntag. Der Laden ist {zu}.', sa: 'اليوم الأحد. المحلّ مُغلق.' },
    { g: 5, t: 'v', de: 'zuhaben', f: 'zu|haben, er hat zu, hat zugehabt', ar: 'يكون مُغلقًا', s: 'Am Sonntag {hat} der Laden {zu}.', sa: 'يوم الأحد يكون المحلّ مُغلقًا.' },
    { g: 5, t: 'n', de: 'das Schild', pl: 'die Schilder', ar: 'اللافتة', s: 'Auf dem {Schild} steht: Heute geschlossen.', sa: 'على اللافتة مكتوب: مُغلق اليوم.' },

    // 6 Trendstadt Berlin
    { g: 6, t: 'n', de: 'die Hauptstadt', pl: 'die Hauptstädte', ar: 'العاصمة', s: 'Berlin ist die {Hauptstadt} von Deutschland.', sa: 'برلين عاصمة ألمانيا.' },
    { g: 6, t: 'n', de: 'das Design', pl: 'die Designs', ar: 'التصميم', s: 'Das {Design} von der Lampe ist modern.', sa: 'تصميم المصباح عصريّ.' },
    { g: 6, t: 'x', de: 'aktuell', alt: ['topaktuell'], sg: 'kreativ', ar: 'حديث (رائج حاليًّا)', s: 'Diese Mode ist gerade sehr {aktuell}.', sa: 'هذه الموضة رائجة جدًّا حاليًّا.' },
    { g: 6, t: 'x', de: 'kreativ', sg: 'kreativ', ar: 'مبدع', s: 'Die Künstlerin hat viele Ideen. Sie ist sehr {kreativ}.', sa: 'الفنّانة عندها أفكار كثيرة. إنّها مبدعة جدًّا.' },
    { g: 6, t: 'x', de: 'originell', sg: 'kreativ', ar: 'مبتكر (غير مألوف)', s: 'Die Idee ist neu und {originell}.', sa: 'الفكرة جديدة ومبتكرة.' },
    { g: 6, t: 'x', de: 'attraktiv', sg: 'kreativ', ar: 'جذّاب', s: 'Berlin ist für junge Leute sehr {attraktiv}.', sa: 'برلين جذّابة جدًّا للشباب.' },
    { g: 6, t: 'n', de: 'die Architektur', ar: 'فنّ العمارة', s: 'Die {Architektur} in Berlin ist alt und modern.', sa: 'العمارة في برلين قديمة وحديثة.' },
    { g: 6, t: 'n', de: 'das Souvenir', pl: 'die Souvenirs', ar: 'التذكار', s: 'Ich kaufe ein {Souvenir} für meine Mutter.', sa: 'أشتري تذكارًا لأمّي.' },
    { g: 6, t: 'n', de: 'die Erfindung', pl: 'die Erfindungen', ar: 'الاختراع', s: 'Das Auto ist eine deutsche {Erfindung}.', sa: 'السيارة اختراع ألمانيّ.' },

    // 7 Redemittel: beim Kleiderkauf (KB „kurz und klar“)
    { g: 7, t: 'w', de: 'Kann ich Ihnen helfen?', ar: 'هل يمكنني مساعدتك؟' },
    { g: 7, t: 'w', de: 'Welche Größe brauchen Sie?', ar: 'أيّ مقاس تحتاج؟' },
    { g: 7, t: 'w', de: 'Haben Sie ihn auch in L?', ar: 'هل عندكم منه مقاس L أيضًا؟' },
    { g: 7, t: 'w', de: 'Tut mir leid, das haben wir nicht.', ar: 'آسف، هذا ليس عندنا.' },
    { g: 7, t: 'w', de: 'Entschuldigung, wo finde ich Schuhe?', ar: 'عفوًا، أين أجد الأحذية؟' },
    { g: 7, t: 'w', de: 'Ich danke Ihnen.', ar: 'أشكرك.' },

    // 8 andere wichtige Wörter und Wendungen
    { g: 8, t: 'n', de: 'die Sache', pl: 'die Sachen', ar: 'الشيء (الغرض)', s: 'Ich packe meine {Sachen} in den Koffer.', sa: 'أضع أغراضي في الحقيبة.' },
    { g: 8, t: 'n', de: 'der Hof', pl: 'die Höfe', ar: 'الفناء (الحوش)', s: 'Die Kinder spielen im {Hof}.', sa: 'الأطفال يلعبون في الفناء.' },
    { g: 8, t: 'x', de: 'der/die Jugendliche', f: 'Plural: die Jugendlichen', ar: 'الشابّ / الشابّة (المراهق)', s: 'Viele {Jugendliche} gehen am Wochenende aus.', sa: 'كثير من الشباب يخرجون للسهر في نهاية الأسبوع.' },
    { g: 8, t: 'v', de: 'ausgehen', f: 'aus|gehen, ist ausgegangen', ar: 'يخرج (للسهر)', s: 'Am Samstagabend {gehen} wir {aus}.', sa: 'مساء السبت نخرج للسهر.' },
    { g: 8, t: 'v', de: 'fernsehen', f: 'fern|sehen, er sieht fern, hat ferngesehen', ar: 'يشاهد التلفاز', s: 'Am Abend {sehe} ich {fern}.', sa: 'في المساء أشاهد التلفاز.' },
    { g: 8, t: 'x', de: 'einfach', ar: 'ببساطة / فقط', s: 'Mir gefällt {einfach} alles.', sa: 'ببساطة يعجبني كل شيء.' },
    { g: 8, t: 'w', de: 'auf jeden Fall', ar: 'على كلّ حال / بالتأكيد', s: 'Ich komme {auf jeden Fall}.', sa: 'سآتي بالتأكيد.' },
    { g: 8, t: 'w', de: 'Quatsch!', ar: 'كلام فارغ!' },
    { g: 8, t: 'x', de: 'böse', ar: 'غاضب / شرّير', s: 'Bist du {böse} auf mich?', sa: 'هل أنت غاضب منّي؟' },
    { g: 8, t: 'x', de: 'gleich', ar: 'متطابق (نفس الشيء)', s: 'Die zwei Jacken sind {gleich}.', sa: 'الجاكيتان متطابقان.' },
    { g: 8, t: 'x', de: 'vorgestern', ar: 'أوّل أمس', s: 'Ich habe die Jacke {vorgestern} gekauft, nicht gestern.', sa: 'اشتريت الجاكيت أوّل أمس، لا أمس.' },
    { g: 8, t: 'x', de: 'ohne', ar: 'بدون', s: 'Er gefällt mir {ohne} Hut besser.', sa: 'يعجبني أكثر بدون قبّعة.' }
  ],

  /* Redemittel „kurz und klar“ (KB S. 135): Frage → passende Reaktion. k = Thema (Reaktionen mit anderem k sind falsch) */
  dialog: [
    { k: 'kauf', q: 'Kann ich Ihnen helfen?', qa: 'هل يمكنني مساعدتك؟', r: 'Ja, ich suche einen Pullover.', ra: 'نعم، أبحث عن بلوفر.' },
    { k: 'kauf', q: 'Welche Größe brauchen Sie?', qa: 'أيّ مقاس تحتاج؟', r: 'Ich glaube, L oder XL.', ra: 'أظنّ L أو XL.' },
    { k: 'kauf', q: 'Passt Ihnen der Pullover?', qa: 'هل البلوفر على مقاسك؟', r: 'Nein, er ist zu klein.', ra: 'لا، إنّه صغير جدًّا.' },
    { k: 'kauf', q: 'Wie gefällt Ihnen dieser Pullover?', qa: 'كيف يعجبك هذا البلوفر؟', r: 'Nicht so gut. Grün gefällt mir nicht.', ra: 'ليس كثيرًا. اللون الأخضر لا يعجبني.' },
    { k: 'kauf', q: 'Haben Sie den Pullover auch in L?', qa: 'هل عندكم البلوفر مقاس L أيضًا؟', r: 'Tut mir leid, das haben wir nicht.', ra: 'آسف، هذا ليس عندنا.' },
    { k: 'orient', q: 'Entschuldigung, wo finde ich Schuhe?', qa: 'عفوًا، أين أجد الأحذية؟', r: 'Schuhe finden Sie im dritten Stock.', ra: 'الأحذية تجدها في الطابق الثالث.' },
    { k: 'orient', q: 'Wo gibt es Lebensmittel?', qa: 'أين توجد المواد الغذائية؟', r: 'Im Untergeschoss.', ra: 'في الطابق السفليّ.' },
    { k: 'orient', q: 'Danke für Ihre Hilfe!', qa: 'شكرًا على مساعدتك!', r: 'Gern geschehen.', ra: 'عفوًا.' },
    { k: 'meinung', q: 'Sieh mal, der Mantel ist doch toll, oder?', qa: 'انظر، المعطف رائع، أليس كذلك؟', r: 'Welcher denn?', ra: 'أيّ واحد؟' },
    { k: 'meinung', q: 'Welche Jacke meinst du?', qa: 'أيّ جاكيت تقصد؟', r: 'Na, diese hier.', ra: 'هذا هنا.' },
    { k: 'meinung', q: 'Ich finde die Jacke toll.', qa: 'أجد الجاكيت رائعًا.', r: 'Findest du? Ich finde diese Jacke viel besser.', ra: 'هل تظنّ ذلك؟ أنا أجد هذا الجاكيت أفضل بكثير.' }
  ],
  dialogThemen: {
    kauf: ['Gespräche beim Kleiderkauf', 'محادثات عند شراء الملابس'],
    orient: ['sich im Kaufhaus orientieren', 'إيجاد الطريق في المتجر الكبير'],
    meinung: ['über Kleidung sprechen', 'التحدّث عن الملابس']
  },

  /* Situationen für die Kapitelprüfung: a = richtige Wendung (= Eintrag in w), d = 3 Ablenker, die in der Situation NICHT passen */
  sit: [
    { a: 'Kann ich Ihnen helfen?', d: ['Ich danke Ihnen.', 'Quatsch!', 'Haben Sie ihn auch in L?'], s: 'Sie sind Verkäufer. Eine Kundin kommt ins Geschäft und sucht etwas.', sa: 'أنت بائع، وزبونة تدخل المحلّ وتبحث عن شيء.' },
    { a: 'Welche Größe brauchen Sie?', d: ['Ich danke Ihnen.', 'Quatsch!', 'Entschuldigung, wo finde ich Schuhe?'], s: 'Sie sind Verkäuferin. Der Kunde möchte eine Hose. Sie möchten wissen: S, M oder L?', sa: 'أنتِ بائعة، والزبون يريد بنطلونًا. تريدين أن تعرفي: S أم M أم L؟' },
    { a: 'Haben Sie ihn auch in L?', d: ['Kann ich Ihnen helfen?', 'Quatsch!', 'Ich danke Ihnen.'], s: 'Der Pullover ist zu klein. Sie brauchen den Pullover eine Größe größer.', sa: 'البلوفر صغير جدًّا، وتحتاجه بمقاس أكبر.' },
    { a: 'Tut mir leid, das haben wir nicht.', d: ['Kann ich Ihnen helfen?', 'Was meinst du?', 'Entschuldigung, wo finde ich Schuhe?'], s: 'Sie sind Verkäufer. Ein Kunde möchte eine Kamera, aber Ihr Geschäft verkauft keine Kameras.', sa: 'أنت بائع، وزبون يريد كاميرا، لكنّ محلّك لا يبيع كاميرات.' },
    { a: 'Entschuldigung, wo finde ich Schuhe?', d: ['Tut mir leid, das haben wir nicht.', 'Quatsch!', 'Ich danke Ihnen.'], s: 'Sie sind im Kaufhaus und brauchen neue Schuhe. Sie fragen eine Verkäuferin.', sa: 'أنت في المتجر الكبير وتحتاج حذاءً جديدًا، فتسأل بائعة.' },
    { a: 'Ich danke Ihnen.', d: ['Quatsch!', 'Kann ich Ihnen helfen?', 'Haben Sie ihn auch in L?'], s: 'Die Verkäuferin hat Ihnen sehr geholfen. Sie gehen jetzt.', sa: 'البائعة ساعدتك كثيرًا، وأنت ذاهب الآن.' },
    { a: 'Was meinst du?', d: ['Ich danke Ihnen.', 'Tut mir leid, das haben wir nicht.', 'Kann ich Ihnen helfen?'], s: 'Sie probieren eine Jacke an. Sie möchten die Meinung von Ihrer Freundin hören.', sa: 'تقيس جاكيت وتريد أن تسمع رأي صديقتك.' },
    { a: 'Quatsch!', d: ['Ich danke Ihnen.', 'Kann ich Ihnen helfen?', 'Welche Größe brauchen Sie?'], s: 'Ihr Freund sagt: „Im Winter braucht man keine Jacke.“ Sie finden das total falsch.', sa: 'صديقك يقول: في الشتاء لا نحتاج جاكيت. وأنت تجد هذا خطأ تمامًا.' }
  ],

  /* Lückentexte für die Kapitelprüfung: (n:Lösung) im Text, bank = Auswahl für alle Lücken (jedes Wort passt nur an EINE Stelle) */
  texte: [
    {
      titel: 'Im Kleidergeschäft', titelAr: 'في محلّ الملابس',
      text: 'Verkäuferin: Kann ich Ihnen (1:helfen)?\nKunde: Ja, ich (2:suche) einen Pullover.\nVerkäuferin: Welche (3:Größe) brauchen Sie?\nKunde: L, glaube ich. … Hm, der Pullover ist zu (4:eng). Haben Sie ihn auch in XL?\nVerkäuferin: Ja, hier bitte. Der Pullover (5:steht) Ihnen sehr gut!\nKunde: Danke, ich nehme ihn. Wo ist die (6:Kasse)?',
      bank: ['eng', 'Größe', 'helfen', 'Hut', 'Kasse', 'öffnet', 'steht', 'suche']
    },
    {
      titel: 'Online einkaufen', titelAr: 'التسوّق عبر الإنترنت',
      text: 'Ich kaufe gern (1:online). Letzte Woche habe ich eine Jacke im Internet (2:bestellt).\nGestern ist das Paket (3:angekommen). Aber die Jacke ist viel zu (4:weit).\nJetzt muss ich sie (5:zurückschicken). Das (6:nervt)!',
      bank: ['angekommen', 'bestellt', 'Hauptstadt', 'nervt', 'online', 'Schmuck', 'weit', 'zurückschicken']
    }
  ]
};
