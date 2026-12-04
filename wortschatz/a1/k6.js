/* Wortschatztrainer – Netzwerk neu A1, Kapitel 6 „Zeit mit Freunden“
   Quellen: Übungsbuch Lernwortschatz S. 80–81 + Kursbuch „kurz und klar“ S. 73.
   Zusätzlich aus dem Kapitel: Ordinalzahlen (Datum), Personalpronomen im Akkusativ, für, war/hatte, Redemittel Einladung, Restaurant, Ereignis.
   t: n = Nomen, v = Verb, x = Wort, z = Zahl, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe (nie Ablenker füreinander) */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['a1-6'] = {
  kurs: 'a1', k: 6, titel: 'Zeit mit Freunden', quelle: 'Lernwortschatz (ÜB S. 80–81) · kurz und klar (KB S. 73)',
  gruppen: [
    { de: 'Freizeitaktivitäten', ar: 'أنشطة وقت الفراغ' },
    { de: 'Feste, Partys und Einladungen', ar: 'الاحتفالات والحفلات والدعوات' },
    { de: 'Speisen und Getränke: bestellen und bezahlen', ar: 'الأطعمة والمشروبات: الطلب والدفع' },
    { de: 'auf dem Tisch', ar: 'على المائدة' },
    { de: 'Lokale', ar: 'المطاعم والمقاهي' },
    { de: 'Veranstaltungen', ar: 'الفعاليات' },
    { de: 'Datum: Ordinalzahlen', ar: 'التاريخ: الأعداد الترتيبية' },
    { de: 'Redemittel: einladen, bestellen, erzählen', ar: 'تعبيرات: الدعوة والطلب والحكي' },
    { de: 'andere wichtige Wörter und Wendungen', ar: 'كلمات وعبارات مهمة أخرى' }
  ],
  w: [
    // 0 Freizeitaktivitäten
    { g: 0, t: 'w', de: 'ins Fitness-Studio gehen', ar: 'يذهب إلى النادي الرياضيّ', s: 'Ich {gehe} oft ins Fitness-Studio.', sa: 'أذهب كثيرًا إلى النادي الرياضيّ.' },
    { g: 0, t: 'v', de: 'klettern', ar: 'يتسلّق', s: 'Wir {klettern} am Wochenende.', sa: 'نتسلّق في عطلة نهاية الأسبوع.', konj: { ich: 'klettere', du: 'kletterst', er: 'klettert', Sie: 'klettern' } },
    { g: 0, t: 'w', de: 'Ski fahren', ar: 'يتزلّج على الثلج', s: 'Im Winter {fahre} ich Ski.', sa: 'في الشتاء أتزلّج على الثلج.' },
    { g: 0, t: 'v', de: 'wandern', ar: 'يتنزّه سيرًا على الأقدام', s: 'Am Sonntag {wandern} wir.', sa: 'يوم الأحد نتنزّه سيرًا على الأقدام.', konj: { ich: 'wandere', du: 'wanderst', er: 'wandert', Sie: 'wandern' } },
    { g: 0, t: 'n', de: 'der Ausflug', pl: 'die Ausflüge', ar: 'الرحلة القصيرة (النزهة)', s: 'Der {Ausflug} war super.', sa: 'الرحلة القصيرة كانت رائعة جدًّا.' },
    { g: 0, t: 'w', de: 'einen Ausflug machen', ar: 'يقوم برحلة قصيرة', s: 'Wir {machen} am Samstag einen Ausflug.', sa: 'نقوم برحلة قصيرة يوم السبت.' },
    { g: 0, t: 'n', de: 'die Fahrradtour', pl: 'die Fahrradtouren', ar: 'الجولة بالدرّاجة', s: 'Die {Fahrradtour} ist 30 Kilometer lang.', sa: 'الجولة بالدرّاجة طولها 30 كيلومترًا.' },
    { g: 0, t: 'n', de: 'das Picknick', pl: 'die Picknicks', ar: 'النزهة مع الطعام (البيكنيك)', s: 'Wir machen ein {Picknick} im Park.', sa: 'نقوم بنزهة مع الطعام في الحديقة.' },

    // 1 Feste, Partys und Einladungen
    { g: 1, t: 'n', de: 'das Fest', pl: 'die Feste', ar: 'الاحتفال / العيد', s: 'Das {Fest} ist am Samstag.', sa: 'الاحتفال يوم السبت.' },
    { g: 1, t: 'v', de: 'feiern', ar: 'يحتفل', s: 'Wir {feiern} meinen Geburtstag.', sa: 'نحتفل بعيد ميلادي.', konj: { ich: 'feiere', du: 'feierst', er: 'feiert', Sie: 'feiern' } },
    { g: 1, t: 'n', de: 'der Geburtstag', pl: 'die Geburtstage', ar: 'عيد الميلاد', s: 'Heute ist mein {Geburtstag}.', sa: 'اليوم عيد ميلادي.' },
    { g: 1, t: 'v', de: 'werden', f: 'er wird', ar: 'يصبح', s: 'Sie {wird} 30 Jahre alt.', sa: 'ستصبح في الثلاثين من عمرها.', konj: { ich: 'werde', du: 'wirst', er: 'wird', Sie: 'werden' } },
    { g: 1, t: 'v', de: 'schenken', ar: 'يُهدي', s: 'Ich {schenke} ihr ein Buch.', sa: 'أُهديها كتابًا.', konj: { ich: 'schenke', du: 'schenkst', er: 'schenkt', Sie: 'schenken' } },
    { g: 1, t: 'n', de: 'das Geschenk', pl: 'die Geschenke', ar: 'الهديّة', s: 'Das {Geschenk} ist für dich.', sa: 'الهديّة لك.' },
    { g: 1, t: 'v', de: 'einladen', f: 'ein|laden, er lädt ein', ar: 'يدعو', s: 'Ich {lade} dich {ein}.', sa: 'أدعوك.' },
    { g: 1, t: 'n', de: 'das Datum', f: 'Plural: die Daten', ar: 'التاريخ (اليوم والشهر)', s: 'Welches {Datum} ist heute?', sa: 'ما تاريخ اليوم؟' },
    { g: 1, t: 'n', de: 'die Überraschung', pl: 'die Überraschungen', ar: 'المفاجأة', s: 'Die Party ist eine {Überraschung}.', sa: 'الحفلة مفاجأة.' },
    { g: 1, t: 'w', de: 'Achtung!', ar: 'انتبه!' },
    { g: 1, t: 'v', de: 'wissen', f: 'er weiß', ar: 'يعرف (معلومة)', s: 'Achtung, sie {weiß} nichts.', sa: 'انتبه، هي لا تعرف شيئًا.', konj: { ich: 'weiß', du: 'weißt', er: 'weiß', Sie: 'wissen' } },
    { g: 1, t: 'v', de: 'mitbringen', f: 'mit|bringen', ar: 'يُحضِر معه', s: 'Ich {bringe} einen Kuchen {mit}.', sa: 'سأُحضِر معي كعكة.' },
    { g: 1, t: 'w', de: 'Spaß haben', ar: 'يستمتع', s: 'Wir {haben} viel Spaß.', sa: 'نستمتع كثيرًا.' },
    { g: 1, t: 'x', de: 'hoffentlich', ar: 'على أمل أن / نرجو أن', s: '{Hoffentlich} kommt ihr.', sa: 'نرجو أن تأتوا.' },
    { g: 1, t: 'w', de: 'eine Mail schreiben', ar: 'يكتب رسالة إلكترونية', s: 'Ich {schreibe} eine Mail.', sa: 'أكتب رسالة إلكترونية.' },
    { g: 1, t: 'n', de: 'die Mail', pl: 'die Mails', ar: 'الرسالة الإلكترونية', s: 'Die {Mail} ist von Lina.', sa: 'الرسالة الإلكترونية من لينا.' },
    { g: 1, t: 'v', de: 'schicken', ar: 'يرسل', s: 'Ich {schicke} dir die Adresse.', sa: 'أرسل لك العنوان.', konj: { ich: 'schicke', du: 'schickst', er: 'schickt', Sie: 'schicken' } },
    { g: 1, t: 'n', de: 'der Betreff', pl: 'die Betreffe', ar: 'الموضوع (في الرسالة)', s: 'Der {Betreff} ist: Einladung.', sa: 'الموضوع: دعوة.' },
    { g: 1, t: 'n', de: 'die Anrede', pl: 'die Anreden', ar: 'عبارة المخاطبة (في أول الرسالة)', s: 'Die {Anrede} ist: Liebe Sara.', sa: 'عبارة المخاطبة: عزيزتي سارة.' },
    { g: 1, t: 'w', de: 'herzliche Grüße', ar: 'مع خالص التحيّات' },

    // 2 Speisen und Getränke: bestellen und bezahlen
    { g: 2, t: 'n', de: 'die Schorle', pl: 'die Schorlen', ar: 'الشورله (عصير ممزوج بماء فوّار)', s: 'Eine {Schorle}, bitte.', sa: 'شورله واحدة من فضلك.' },
    { g: 2, t: 'n', de: 'das Eis', ar: 'المثلّجات (الآيس كريم)', s: 'Die Kinder essen gern {Eis}.', sa: 'الأطفال يحبّون أكل المثلّجات.' },
    { g: 2, t: 'n', de: 'die Salami', pl: 'die Salamis', ar: 'السلامي', s: 'Die Pizza ist mit {Salami}.', sa: 'البيتزا بالسلامي.' },
    { g: 2, t: 'n', de: 'das Schnitzel', pl: 'die Schnitzel', ar: 'الشنيتزل (شريحة لحم مقليّة)', s: 'Ich nehme ein {Schnitzel}.', sa: 'آخذ شنيتزل.' },
    { g: 2, t: 'n', de: 'die Tomatensuppe', pl: 'die Tomatensuppen', ar: 'حساء الطماطم', s: 'Die {Tomatensuppe} ist heiß.', sa: 'حساء الطماطم ساخن.' },
    { g: 2, t: 'x', de: 'der/das Sandwich', f: 'Plural: die Sandwichs', ar: 'الشطيرة (الساندويتش)', s: 'Ich esse ein {Sandwich}.', sa: 'آكل شطيرة.' },
    { g: 2, t: 'n', de: 'der Durst', ar: 'العطش', s: 'Ich habe {Durst}.', sa: 'أنا عطشان.' },
    { g: 2, t: 'n', de: 'der Hunger', ar: 'الجوع', s: 'Ich habe {Hunger}.', sa: 'أنا جائع.' },
    { g: 2, t: 'n', de: 'die Speisekarte', pl: 'die Speisekarten', ar: 'قائمة الطعام', s: 'Die {Speisekarte}, bitte.', sa: 'قائمة الطعام من فضلك.' },
    { g: 2, t: 'n', de: 'die Bestellung', pl: 'die Bestellungen', ar: 'الطلب (في المطعم)', s: 'Die {Bestellung} kommt gleich.', sa: 'الطلب سيأتي حالًا.' },
    { g: 2, t: 'v', de: 'bestellen', ar: 'يطلب (طعامًا أو شيئًا)', s: 'Was {bestellst} du?', sa: 'ماذا تطلب؟', konj: { ich: 'bestelle', du: 'bestellst', er: 'bestellt', Sie: 'bestellen' } },
    { g: 2, t: 'v', de: 'bringen', ar: 'يُحضِر', s: 'Der Kellner {bringt} das Essen.', sa: 'النادل يُحضِر الطعام.', konj: { ich: 'bringe', du: 'bringst', er: 'bringt', Sie: 'bringen' } },
    { g: 2, t: 'w', de: 'Für wen ist …?', ar: 'لمن …؟' },
    { g: 2, t: 'v', de: 'bezahlen', sg: 'zahlen', ar: 'يدفع', s: 'Ich {bezahle} das Essen.', sa: 'أدفع ثمن الطعام.', konj: { ich: 'bezahle', du: 'bezahlst', er: 'bezahlt', Sie: 'bezahlen' } },
    { g: 2, t: 'v', de: 'zahlen', sg: 'zahlen', ar: 'يدفع (الحساب)', s: 'Wir möchten bitte {zahlen}.', sa: 'نريد أن ندفع الحساب من فضلك.', konj: { ich: 'zahle', du: 'zahlst', er: 'zahlt', Sie: 'zahlen' } },
    { g: 2, t: 'w', de: 'Zahlen, bitte.', ar: 'الحساب من فضلك.' },
    { g: 2, t: 'n', de: 'die Rechnung', pl: 'die Rechnungen', ar: 'الفاتورة (الحساب)', s: 'Die {Rechnung}, bitte.', sa: 'الفاتورة من فضلك.' },
    { g: 2, t: 'w', de: 'Zusammen oder getrennt?', ar: 'معًا أم كلٌّ على حدة؟' },
    { g: 2, t: 'n', de: 'das Trinkgeld', ar: 'البقشيش', s: 'Ich gebe zwei Euro {Trinkgeld}.', sa: 'أعطي يوروين بقشيشًا.' },
    { g: 2, t: 'v', de: 'geben', f: 'er gibt', ar: 'يعطي', s: 'Er {gibt} ein Trinkgeld.', sa: 'هو يعطي بقشيشًا.', konj: { ich: 'gebe', du: 'gibst', er: 'gibt', Sie: 'geben' } },
    { g: 2, t: 'w', de: 'Stimmt so.', ar: 'احتفظ بالباقي.' },

    // 3 auf dem Tisch
    { g: 3, t: 'n', de: 'die Gabel', pl: 'die Gabeln', ar: 'الشوكة', s: 'Die {Gabel} ist links.', sa: 'الشوكة على اليسار.' },
    { g: 3, t: 'n', de: 'das Messer', pl: 'die Messer', ar: 'السكّين', s: 'Das {Messer} ist rechts.', sa: 'السكّين على اليمين.' },
    { g: 3, t: 'n', de: 'der Löffel', pl: 'die Löffel', ar: 'الملعقة', s: 'Ich brauche einen {Löffel} für die Suppe.', sa: 'أحتاج ملعقة للحساء.' },
    { g: 3, t: 'n', de: 'das Glas', pl: 'die Gläser', ar: 'الكوب الزجاجيّ', s: 'Ein {Glas} Wasser, bitte.', sa: 'كوب ماء من فضلك.' },
    { g: 3, t: 'n', de: 'die Tasse', pl: 'die Tassen', ar: 'الفنجان', s: 'Eine {Tasse} Kaffee, bitte.', sa: 'فنجان قهوة من فضلك.' },
    { g: 3, t: 'n', de: 'der Teller', pl: 'die Teller', ar: 'الطبق (الصحن)', s: 'Der {Teller} ist leer.', sa: 'الطبق فارغ.' },
    { g: 3, t: 'n', de: 'die Serviette', pl: 'die Servietten', ar: 'المنديل', s: 'Die {Serviette} ist auf dem Teller.', sa: 'المنديل على الطبق.' },

    // 4 Lokale
    { g: 4, t: 'n', de: 'die Kneipe', pl: 'die Kneipen', ar: 'الحانة الشعبية', s: 'Die {Kneipe} ist alt.', sa: 'الحانة الشعبية قديمة.' },
    { g: 4, t: 'n', de: 'das Kaffeehaus', pl: 'die Kaffeehäuser', ar: 'المقهى (على الطريقة النمساوية)', s: 'Das {Kaffeehaus} ist in Wien.', sa: 'المقهى في فيينا.' },
    { g: 4, t: 'n', de: 'das Lokal', pl: 'die Lokale', ar: 'المطعم أو المقهى (مكان عام)', s: 'Das {Lokal} ist sehr gut.', sa: 'المطعم جيد جدًّا.' },
    { g: 4, t: 'n', de: 'der Biergarten', pl: 'die Biergärten', ar: 'حديقة البيرة (مطعم في الهواء الطلق)', s: 'Im {Biergarten} sitzt man draußen.', sa: 'في حديقة البيرة يجلس الناس في الخارج.' },
    { g: 4, t: 'n', de: 'die Bank', pl: 'die Bänke', ar: 'المقعد الطويل (الدكّة)', s: 'Wir sitzen auf der {Bank}.', sa: 'نجلس على المقعد الطويل.' },
    { g: 4, t: 'n', de: 'die Selbstbedienung', ar: 'الخدمة الذاتيّة', s: 'Hier ist {Selbstbedienung}.', sa: 'هنا خدمة ذاتيّة.' },
    { g: 4, t: 'x', de: 'geöffnet', ar: 'مفتوح', s: 'Das Café ist bis 22 Uhr {geöffnet}.', sa: 'المقهى مفتوح حتى الساعة 22.' },
    { g: 4, t: 'x', de: 'draußen', ar: 'في الخارج', s: 'Man kann {draußen} sitzen.', sa: 'يمكن الجلوس في الخارج.' },

    // 5 Veranstaltungen
    { g: 5, t: 'n', de: 'das Programm', pl: 'die Programme', ar: 'البرنامج', s: 'Das {Programm} ist interessant.', sa: 'البرنامج مثير للاهتمام.' },
    { g: 5, t: 'w', de: 'los sein', sg: 'passieren', ar: 'يجري (ماذا يجري؟ Was ist los?)', s: 'Was {ist} heute {los}?', sa: 'ماذا يجري اليوم؟' },
    { g: 5, t: 'w', de: '(keine) Lust haben', ar: 'لديه (ليس لديه) رغبة', s: 'Ich {habe} keine Lust.', sa: 'ليست لديّ رغبة.' },
    { g: 5, t: 'v', de: 'mitkommen', f: 'mit|kommen', ar: 'يأتي معه / يرافقه', s: '{Kommst} du {mit}?', sa: 'هل تأتي معنا؟' },
    { g: 5, t: 'n', de: 'der Treffpunkt', pl: 'die Treffpunkte', ar: 'مكان اللقاء', s: 'Der {Treffpunkt} ist am Bahnhof.', sa: 'مكان اللقاء عند محطة القطار.' },
    { g: 5, t: 'n', de: 'der Eintritt', pl: 'die Eintritte', ar: 'رسم الدخول', s: 'Der {Eintritt} kostet fünf Euro.', sa: 'رسم الدخول خمسة يورو.' },
    { g: 5, t: 'n', de: 'die Anmeldung', pl: 'die Anmeldungen', ar: 'التسجيل', s: 'Die {Anmeldung} ist bis Freitag.', sa: 'التسجيل حتى يوم الجمعة.' },
    { g: 5, t: 'v', de: 'beginnen', sg: 'anfangen', ar: 'يبدأ', s: 'Das Konzert {beginnt} um acht Uhr.', sa: 'الحفل يبدأ في الساعة الثامنة.', konj: { ich: 'beginne', du: 'beginnst', er: 'beginnt', Sie: 'beginnen' } },
    { g: 5, t: 'v', de: 'enden', sg: 'aufhoeren', ar: 'ينتهي', s: 'Die Party {endet} um zwölf Uhr.', sa: 'الحفلة تنتهي في الساعة الثانية عشرة.', konj: { ich: 'ende', du: 'endest', er: 'endet', Sie: 'enden' } },
    { g: 5, t: 'n', de: 'die Karte', pl: 'die Karten', ar: 'البطاقة / التذكرة', s: 'Hast du eine {Karte} für das Konzert?', sa: 'هل عندك تذكرة للحفل؟' },

    // 6 Datum: Ordinalzahlen
    { g: 6, t: 'z', de: 'am ersten', alt: ['am 1.', '1.'], ar: 'في اليوم الأول (1.)' },
    { g: 6, t: 'z', de: 'am zweiten', alt: ['am 2.', '2.'], ar: 'في اليوم الثاني (2.)' },
    { g: 6, t: 'z', de: 'am dritten', alt: ['am 3.', '3.'], ar: 'في اليوم الثالث (3.)' },
    { g: 6, t: 'z', de: 'am vierten', alt: ['am 4.', '4.'], ar: 'في اليوم الرابع (4.)' },
    { g: 6, t: 'z', de: 'am siebten', alt: ['am 7.', '7.'], ar: 'في اليوم السابع (7.)' },
    { g: 6, t: 'z', de: 'am achten', alt: ['am 8.', '8.'], ar: 'في اليوم الثامن (8.)' },
    { g: 6, t: 'z', de: 'am zehnten', alt: ['am 10.', '10.'], ar: 'في اليوم العاشر (10.)' },
    { g: 6, t: 'z', de: 'am zwölften', alt: ['am 12.', '12.'], ar: 'في اليوم الثاني عشر (12.)' },
    { g: 6, t: 'z', de: 'am zwanzigsten', alt: ['am 20.', '20.'], ar: 'في اليوم العشرين (20.)' },
    { g: 6, t: 'z', de: 'am einundzwanzigsten', alt: ['am 21.', '21.'], ar: 'في اليوم الحادي والعشرين (21.)' },
    { g: 6, t: 'z', de: 'am dreißigsten', alt: ['am 30.', '30.'], ar: 'في اليوم الثلاثين (30.)' },
    { g: 6, t: 'z', de: 'am einunddreißigsten', alt: ['am 31.', '31.'], ar: 'في اليوم الحادي والثلاثين (31.)' },

    // 7 Redemittel (KB „kurz und klar“)
    { g: 7, t: 'w', de: 'Wir laden dich herzlich ein.', ar: 'ندعوك بكل سرور.' },
    { g: 7, t: 'w', de: 'Hoffentlich hast du Zeit!', ar: 'نرجو أن يكون عندك وقت!' },
    { g: 7, t: 'w', de: 'Was möchten Sie trinken?', ar: 'ماذا تريد أن تشرب؟ (رسمي)' },
    { g: 7, t: 'w', de: 'Für mich bitte ein Wasser.', ar: 'لي ماء من فضلك.' },
    { g: 7, t: 'w', de: 'Zusammen, bitte!', ar: 'معًا من فضلك!' },
    { g: 7, t: 'w', de: 'Wie war die Party?', ar: 'كيف كانت الحفلة؟' },
    { g: 7, t: 'w', de: 'Es war super.', ar: 'كان الأمر رائعًا جدًّا.' },
    { g: 7, t: 'w', de: 'Wir hatten viel Spaß.', ar: 'استمتعنا كثيرًا.' },
    { g: 7, t: 'x', de: 'war', ar: 'كان (ماضي sein)', s: 'Die Party {war} super.', sa: 'الحفلة كانت رائعة جدًّا.' },
    { g: 7, t: 'x', de: 'hatte', ar: 'كان عنده (ماضي haben)', s: 'Ich {hatte} keine Zeit.', sa: 'لم يكن عندي وقت.' },

    // 8 andere wichtige Wörter und Wendungen
    { g: 8, t: 'v', de: 'abholen', f: 'ab|holen', ar: 'يأخذ شخصًا (من مكان) / يستلم', s: 'Ich {hole} dich um sieben Uhr {ab}.', sa: 'سآخذك في الساعة السابعة.' },
    { g: 8, t: 'v', de: 'anfangen', f: 'an|fangen, er fängt an', sg: 'anfangen', ar: 'يبدأ (فعل منفصل)', s: 'Die Party {fängt} um acht Uhr {an}.', sa: 'الحفلة تبدأ في الساعة الثامنة.' },
    { g: 8, t: 'v', de: 'anrufen', f: 'an|rufen', ar: 'يتّصل هاتفيًّا', s: 'Ich {rufe} dich morgen {an}.', sa: 'سأتّصل بك غدًا.' },
    { g: 8, t: 'v', de: 'aufhören', f: 'auf|hören', sg: 'aufhoeren', ar: 'يتوقّف', s: 'Wann {hört} der Kurs {auf}?', sa: 'متى تنتهي الدورة؟' },
    { g: 8, t: 'v', de: 'mitmachen', f: 'mit|machen', ar: 'يشارك', s: '{Machst} du {mit}?', sa: 'هل تشارك؟' },
    { g: 8, t: 'v', de: 'glauben', ar: 'يعتقد / يظنّ', s: 'Ich {glaube}, sie kommt.', sa: 'أظنّ أنها ستأتي.', konj: { ich: 'glaube', du: 'glaubst', er: 'glaubt', Sie: 'glauben' } },
    { g: 8, t: 'v', de: 'laufen', f: 'er läuft', ar: 'يجري / يمشي', s: 'Er {läuft} jeden Morgen.', sa: 'هو يجري كل صباح.', konj: { ich: 'laufe', du: 'läufst', er: 'läuft', Sie: 'laufen' } },
    { g: 8, t: 'v', de: 'genießen', ar: 'يستمتع بـ', s: 'Wir {genießen} den Sommer.', sa: 'نستمتع بالصيف.', konj: { ich: 'genieße', du: 'genießt', er: 'genießt', Sie: 'genießen' } },
    { g: 8, t: 'v', de: 'passieren', f: 'es passiert', sg: 'passieren', ar: 'يحدث / يقع', s: 'Was {passiert} hier?', sa: 'ماذا يحدث هنا؟' },
    { g: 8, t: 'w', de: 'zu Hause', ar: 'في البيت', s: 'Die Party ist bei mir {zu Hause}.', sa: 'الحفلة عندي في البيت.' },
    { g: 8, t: 'x', de: 'kalt', ar: 'بارد', s: 'Das Wasser ist {kalt}.', sa: 'الماء بارد.' },
    { g: 8, t: 'x', de: 'warm', ar: 'دافئ', s: 'Heute ist es {warm}.', sa: 'الجوّ دافئ اليوم.' },
    { g: 8, t: 'x', de: 'wieder', ar: 'مرّة أخرى / من جديد', s: 'Wir kommen {wieder}.', sa: 'سنأتي مرّة أخرى.' },
    { g: 8, t: 'x', de: 'typisch', ar: 'نموذجيّ / معتاد', s: 'Das Schnitzel ist {typisch} für Wien.', sa: 'الشنيتزل طبق معروف في فيينا.' },
    { g: 8, t: 'x', de: 'verboten', ar: 'ممنوع', s: 'Grillen ist hier {verboten}.', sa: 'الشواء ممنوع هنا.' },
    { g: 8, t: 'x', de: 'überall', ar: 'في كل مكان', s: '{Überall} sind Leute.', sa: 'في كل مكان يوجد ناس.' },
    { g: 8, t: 'x', de: 'besonders', ar: 'بشكل خاص / مميّز', s: 'Was ist {besonders}?', sa: 'ما المميّز؟' },
    { g: 8, t: 'n', de: 'der Spielplatz', pl: 'die Spielplätze', ar: 'ملعب الأطفال', s: 'Die Kinder sind auf dem {Spielplatz}.', sa: 'الأطفال في ملعب الأطفال.' },
    { g: 8, t: 'x', de: 'früh', ar: 'مبكّرًا', s: 'Wir fahren {früh} los.', sa: 'ننطلق مبكّرًا.' },
    { g: 8, t: 'w', de: 'Warum nicht?', sg: 'okay', ar: 'لمَ لا؟' },
    { g: 8, t: 'w', de: 'Alles klar?', ar: 'هل كل شيء على ما يرام؟' },
    { g: 8, t: 'w', de: 'Wann denn?', ar: 'متى إذن؟' },
    { g: 8, t: 'w', de: 'Klingt gut.', sg: 'okay', ar: 'يبدو هذا جيدًا.' },
    { g: 8, t: 'x', de: 'für', ar: 'لـ / من أجل', s: 'Das Geschenk ist {für} dich.', sa: 'الهديّة لك.' },
    { g: 8, t: 'x', de: 'mich', ar: 'ـني / إيّاي (مفعول به)', s: 'Holst du {mich} ab?', sa: 'هل ستأخذني؟' },
    { g: 8, t: 'x', de: 'dich', ar: 'ـكَ / إيّاك (مفعول به)', s: 'Ich lade {dich} ein.', sa: 'أدعوك.' },
    { g: 8, t: 'x', de: 'ihn', ar: 'ـهُ / إيّاه (مفعول به)', s: 'Das Wasser ist für {ihn}.', sa: 'الماء له.' },
    { g: 8, t: 'x', de: 'uns', ar: 'ـنا / إيّانا (مفعول به)', s: 'Besuchst du {uns}?', sa: 'هل تزورنا؟' },
    { g: 8, t: 'x', de: 'euch', ar: 'ـكم / إيّاكم (مفعول به)', s: 'Wir laden {euch} herzlich ein.', sa: 'ندعوكم بكل سرور.' }
  ],

  /* Redemittel „kurz und klar“ (KB S. 73): Frage → passende Reaktion. k = Thema (Reaktionen mit anderem k sind falsch) */
  dialog: [
    { k: 'restaurant', q: 'Was möchten Sie trinken?', qa: 'ماذا تريد أن تشرب؟ (رسمي)', r: 'Für mich bitte ein Wasser.', ra: 'لي ماء من فضلك.' },
    { k: 'restaurant', q: 'Und für Sie?', qa: 'وأنت؟ (رسمي)', r: 'Ich hätte gern einen Apfelsaft.', ra: 'أودّ عصير تفّاح.' },
    { k: 'restaurant', q: 'Möchten Sie auch etwas essen?', qa: 'هل تريد أن تأكل شيئًا أيضًا؟ (رسمي)', r: 'Ja. Ich nehme einen Salat, bitte.', ra: 'نعم. آخذ سلطة من فضلك.' },
    { k: 'restaurant', q: 'Für wen ist die Suppe?', qa: 'لمن الحساء؟', r: 'Für mich, bitte.', ra: 'لي، من فضلك.' },
    { k: 'restaurant', q: 'Entschuldigung, können wir bitte zahlen?', qa: 'عذرًا، هل يمكننا أن ندفع الحساب من فضلك؟', r: 'Einen Moment, bitte. Ich bringe die Rechnung.', ra: 'لحظة من فضلك. سأُحضِر الفاتورة.' },
    { k: 'restaurant', q: 'Zusammen oder getrennt?', qa: 'معًا أم كلٌّ على حدة؟', r: 'Zusammen, bitte!', ra: 'معًا من فضلك!' },
    { k: 'restaurant', q: 'Das macht zusammen 23,50 Euro.', qa: 'المبلغ كلّه 23,50 يورو.', r: '25 Euro. Stimmt so.', ra: '25 يورو. احتفظ بالباقي.' },
    { k: 'ereignis', q: 'Wie war die Party?', qa: 'كيف كانت الحفلة؟', r: 'Es war super!', ra: 'كانت رائعة جدًّا!' },
    { k: 'ereignis', q: 'Ist das Restaurant gut?', qa: 'هل المطعم جيد؟', r: 'Ja, das Essen war lecker.', ra: 'نعم، الطعام كان لذيذًا.' },
    { k: 'ereignis', q: 'Hattet ihr Spaß?', qa: 'هل استمتعتم؟', r: 'Ja, wir hatten viel Spaß.', ra: 'نعم، استمتعنا كثيرًا.' },
    { k: 'einladung', q: 'Kommst du am Samstag zu meiner Party?', qa: 'هل تأتي يوم السبت إلى حفلتي؟', r: 'Ja, gern! Ich bringe einen Salat mit.', ra: 'نعم، بكل سرور! سأُحضِر معي سلطة.' },
    { k: 'einladung', q: 'Kommst du mit ins Kino?', qa: 'هل تأتي معي إلى السينما؟', r: 'Nein, ich habe keine Lust.', ra: 'لا، ليست لديّ رغبة.' },
    { k: 'einladung', q: 'Wann fängt die Party an?', qa: 'متى تبدأ الحفلة؟', r: 'Um acht Uhr.', ra: 'في الساعة الثامنة.' },
    { k: 'einladung', q: 'Holst du mich ab?', qa: 'هل ستأخذني (بالسيارة)؟', r: 'Ja, ich hole dich um sieben Uhr ab.', ra: 'نعم، سآخذك في الساعة السابعة.' },
    { k: 'einladung', q: 'Wann ist dein Geburtstag?', qa: 'متى عيد ميلادك؟', r: 'Am zwölften Mai.', ra: 'في الثاني عشر من مايو.' }
  ],
  dialogThemen: {
    restaurant: ['Essen und Getränke bestellen und bezahlen', 'طلب الطعام والمشروبات والدفع'],
    ereignis: ['über ein Ereignis sprechen', 'الحديث عن حدث'],
    einladung: ['einladen und sich verabreden', 'الدعوة والاتفاق على موعد']
  },

  /* Situationen für die Kapitelprüfung: a = richtige Wendung (= Eintrag in w), d = 3 Ablenker, die in der Situation NICHT passen */
  sit: [
    { a: 'Zahlen, bitte.', d: ['Zusammen oder getrennt?', 'Klingt gut.', 'Warum nicht?'], s: 'Sie sind im Restaurant. Sie sind fertig und möchten jetzt bezahlen.', sa: 'أنت في المطعم، انتهيت من الأكل وتريد أن تدفع الآن.' },
    { a: 'Zusammen oder getrennt?', d: ['Zahlen, bitte.', 'Stimmt so.', 'Wann denn?'], s: 'Sie sind Kellner. Zwei Gäste möchten bezahlen. Sie fragen.', sa: 'أنت نادل، وضيفان يريدان الدفع. ماذا تسأل؟' },
    { a: 'Stimmt so.', d: ['Zusammen, bitte!', 'Zahlen, bitte.', 'Warum nicht?'], s: 'Die Rechnung ist 18,50 Euro. Sie geben 20 Euro. Der Rest ist Trinkgeld.', sa: 'الفاتورة 18,50 يورو، وتعطي 20 يورو، والباقي بقشيش.' },
    { a: 'Zusammen, bitte!', d: ['Stimmt so.', 'Klingt gut.', 'Wann denn?'], s: 'Der Kellner fragt: „Zusammen oder getrennt?“ Sie bezahlen für Ihre Freundin und für sich.', sa: 'النادل يسأل: معًا أم كلٌّ على حدة؟ وأنت تدفع عنك وعن صديقتك.' },
    { a: 'Was möchten Sie trinken?', d: ['Zahlen, bitte.', 'Stimmt so.', 'Wann denn?'], s: 'Sie sind Kellnerin. Zwei Gäste sitzen am Tisch. Sie fragen zuerst nach den Getränken.', sa: 'أنتِ نادلة، وضيفان يجلسان إلى الطاولة. تسألين أولًا عن المشروبات.' },
    { a: 'Für mich bitte ein Wasser.', d: ['Zahlen, bitte.', 'Stimmt so.', 'Zusammen, bitte!'], s: 'Der Kellner fragt: „Was möchten Sie trinken?“ Sie haben Durst und möchten Wasser.', sa: 'النادل يسأل: ماذا تريد أن تشرب؟ وأنت عطشان وتريد ماءً.' },
    { a: 'Klingt gut.', d: ['Stimmt so.', 'Zahlen, bitte.', 'Achtung!'], s: 'Ihre Freundin sagt: „Wir machen am Sonntag ein Picknick im Park.“ Sie finden das gut.', sa: 'صديقتك تقول: نقوم يوم الأحد بنزهة في الحديقة. وأنت تجد ذلك جيدًا.' },
    { a: 'Wann denn?', d: ['Stimmt so.', 'Zusammen, bitte!', 'Achtung!'], s: 'Ihr Freund sagt: „Wir machen eine Party!“ Sie möchten wissen: An welchem Tag?', sa: 'صديقك يقول: سنقيم حفلة! وتريد أن تعرف في أي يوم.' },
    { a: 'Achtung!', d: ['Stimmt so.', 'Zahlen, bitte.', 'Wann denn?'], s: 'Die Party ist eine Überraschung für Lina. Jetzt kommt Lina! Sie warnen die Gäste.', sa: 'الحفلة مفاجأة للينا، والآن تأتي لينا! تنبّه الضيوف.' },
    { a: 'herzliche Grüße', d: ['Zahlen, bitte.', 'Alles klar?', 'Stimmt so.'], s: 'Sie schreiben eine Einladung. Was schreiben Sie am Ende?', sa: 'تكتب دعوة. ماذا تكتب في النهاية؟' },
    { a: 'Wir laden dich herzlich ein.', d: ['Wie war die Party?', 'Zahlen, bitte.', 'Stimmt so.'], s: 'Sie machen eine Party. Sie schreiben eine Einladung an Ihren Freund.', sa: 'تقيم حفلة وتكتب دعوة إلى صديقك.' },
    { a: 'Wie war die Party?', d: ['Wann denn?', 'Zahlen, bitte.', 'Wir laden dich herzlich ein.'], s: 'Ihre Freundin war gestern auf einer Party. Sie möchten es wissen.', sa: 'صديقتك كانت أمس في حفلة، وتريد أن تعرف كيف كانت.' },
    { a: 'Wir hatten viel Spaß.', d: ['Zusammen, bitte!', 'Stimmt so.', 'Wann denn?'], s: 'Ihr Kollege fragt: „Wie war der Ausflug?“ Der Ausflug war toll.', sa: 'زميلك يسأل: كيف كانت الرحلة؟ والرحلة كانت رائعة.' }
  ],

  /* Lückentexte für die Kapitelprüfung: (n:Lösung) im Text, bank = Auswahl für alle Lücken (jedes Wort passt nur an EINE Stelle) */
  texte: [
    {
      titel: 'Eine Einladung', titelAr: 'دعوة',
      text: 'Liebe Sara,\nam Samstag werde ich 30 Jahre alt! Das möchte ich (1:feiern). Ich (2:lade) dich herzlich zu meiner Party ein.\nDie Party ist am (3:zwölften) Mai bei mir zu Hause. Wir fangen um 19 Uhr (4:an).\nKannst du einen Salat (5:mitbringen)? (6:Hoffentlich) hast du Zeit!\n(7:Liebe) Grüße\nMona',
      bank: ['an', 'bezahlen', 'Durst', 'feiern', 'Hoffentlich', 'lade', 'Liebe', 'mitbringen', 'zwölften']
    },
    {
      titel: 'Im Restaurant', titelAr: 'في المطعم',
      text: 'Kellner: Guten Abend! Was möchten Sie (1:trinken)?\nGast: Für mich bitte eine Apfelschorle.\nKellner: Möchten Sie auch etwas (2:essen)?\nGast: Ja, ich (3:nehme) ein Schnitzel mit Salat.\nGast: Entschuldigung, ich möchte bitte (4:zahlen).\nKellner: Das macht 18,40 Euro.\nGast: 20 Euro. (5:Stimmt) so.\nKellner: Vielen Dank! Hier ist Ihre (6:Rechnung).',
      bank: ['essen', 'Gabel', 'getrennt', 'nehme', 'Rechnung', 'Stimmt', 'trinken', 'zahlen']
    }
  ]
};
