/* Wortschatztrainer – Netzwerk neu B1, Kapitel 6 „Blick nach vorn“
   Quellen: Übungsbuch Lernwortschatz S. 76–77 + Kursbuch „kurz und klar“ S. 73.
   B1-Schwerpunkt: Vermutungen äußern, Veränderungen beschreiben, Wünsche ausdrücken, etwas bewerten
   (positiv / neutral / negativ); Futur I, n-Deklination, Relativsätze.
   t: n = Nomen, v = Verb, x = Wort, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['b1-6'] = {
  kurs: 'b1', k: 6, titel: 'Blick nach vorn', quelle: 'Lernwortschatz (ÜB S. 76–77) · kurz und klar (KB S. 73)',
  gruppen: [
    { de: 'Zukunftsprognosen', ar: 'توقّعات المستقبل' },
    { de: 'Orte in der Stadt und Wohnen', ar: 'أماكن في المدينة والسكن' },
    { de: 'Leben in der Stadt', ar: 'الحياة في المدينة' },
    { de: 'Berufe und gute Vorsätze', ar: 'المهن والنوايا الحسنة' },
    { de: 'Musik und Instrumente', ar: 'الموسيقى والآلات' },
    { de: 'Redemittel: Vermutungen, Veränderungen, Wünsche', ar: 'تعبيرات: التوقّعات والتغييرات والأمنيات' },
    { de: 'Redemittel: etwas bewerten', ar: 'تعبيرات: تقييم شيء' },
    { de: 'andere wichtige Wörter und Wendungen', ar: 'كلمات وعبارات مهمة أخرى' }
  ],
  w: [
    // 0 Zukunftsprognosen
    { g: 0, t: 'v', de: 'werden', f: 'er wird, wurde, ist geworden · Futur: Was wird sich ändern?', ar: 'سوف (لصيغة المستقبل) / يصبح', s: 'In zwanzig Jahren {werden} viele Autos ohne Fahrer fahren.', sa: 'بعد عشرين سنة ستسير سيارات كثيرة بدون سائق.', konj: { ich: 'werde', du: 'wirst', er: 'wird', Sie: 'werden' } },
    { g: 0, t: 'v', de: 'ausgehen', f: 'aus|gehen von + D., ging aus, ist ausgegangen', ar: 'يفترض (ينطلق من)', s: 'Experten {gehen} davon {aus}, dass die Städte weiter wachsen.', sa: 'الخبراء يفترضون أنّ المدن ستستمرّ في النموّ.' },
    { g: 0, t: 'n', de: 'die Prognose', pl: 'die Prognosen', ar: 'التوقّع (التنبّؤ)', s: 'Die {Prognose} für das Wetter morgen ist gut.', sa: 'توقّعات الطقس لغد جيدة.' },
    { g: 0, t: 'v', de: 'lauten', f: 'lautete, hat gelautet · Die Prognose lautet: …', ar: 'ينصّ على (يكون نصّه)', s: 'Die Frage {lautet}: Wie werden wir 2050 leben?', sa: 'السؤال هو: كيف سنعيش في 2050؟', konj: { ich: 'laute', du: 'lautest', er: 'lautet', Sie: 'lauten' } },
    { g: 0, t: 'x', de: 'irgendwann', ar: 'يومًا ما', s: '{Irgendwann} möchte ich ein eigenes Haus haben.', sa: 'يومًا ما أريد أن يكون عندي بيت خاصّ.' },
    { g: 0, t: 'x', de: 'voraussichtlich', ar: 'من المتوقّع', s: 'Der Zug kommt {voraussichtlich} zehn Minuten später.', sa: 'من المتوقّع أن يصل القطار بعد عشر دقائق من موعده.' },
    { g: 0, t: 'x', de: 'eventuell', sg: 'vielleicht', ar: 'ربّما (احتمالًا)', s: 'Ich komme {eventuell} etwas später, weil ich noch arbeiten muss.', sa: 'ربّما آتي متأخّرًا قليلًا، لأنّه يجب أن أعمل بعد.' },
    { g: 0, t: 'x', de: 'möglicherweise', sg: 'vielleicht', ar: 'من الممكن', s: '{Möglicherweise} gibt es in Zukunft kein Bargeld mehr.', sa: 'من الممكن ألّا يوجد نقد ورقيّ في المستقبل.' },
    { g: 0, t: 'x', de: 'längst', ar: 'منذ زمن (منذ وقت طويل)', s: 'Das weiß ich doch {längst}!', sa: 'أنا أعرف هذا منذ زمن!' },
    { g: 0, t: 'n', de: 'das Labor', pl: 'die Labore', ar: 'المختبر', s: 'Im {Labor} entwickeln die Forscher neue Medikamente.', sa: 'في المختبر يطوّر الباحثون أدوية جديدة.' },
    { g: 0, t: 'n', de: 'der Planet', pl: 'die Planeten', f: 'n-Deklination: den Planeten', ar: 'الكوكب', s: 'Werden Menschen irgendwann auf einem anderen {Planeten} leben?', sa: 'هل سيعيش البشر يومًا ما على كوكب آخر؟' },
    { g: 0, t: 'n', de: 'die Passagierin', pl: 'die Passagierinnen', f: 'der Passagier', ar: 'الراكبة', s: 'Die {Passagierin} hat ihren Koffer im Flugzeug vergessen.', sa: 'الراكبة نسيت حقيبتها في الطائرة.' },
    { g: 0, t: 'n', de: 'der Chip', pl: 'die Chips', ar: 'الشريحة الإلكترونية', s: 'In der neuen Kreditkarte ist ein {Chip}.', sa: 'في بطاقة الائتمان الجديدة توجد شريحة إلكترونية.' },
    { g: 0, t: 'n', de: 'die Haut', pl: 'die Häute', ar: 'الجلد (البشرة)', s: 'Im Sommer muss man die {Haut} vor der Sonne schützen.', sa: 'في الصيف يجب حماية البشرة من الشمس.' },
    { g: 0, t: 'n', de: 'der Anteil', pl: 'die Anteile', ar: 'النسبة (الحصّة)', s: 'Der {Anteil} der älteren Menschen wird größer.', sa: 'نسبة كبار السنّ ستصبح أكبر.' },
    { g: 0, t: 'n', de: 'das Fünftel', pl: 'die Fünftel', ar: 'الخُمس', s: 'Ein {Fünftel} der Bevölkerung ist älter als 65 Jahre.', sa: 'خُمس السكّان أكبر من 65 سنة.' },
    { g: 0, t: 'v', de: 'wachsen', f: 'er wächst, wuchs, ist gewachsen', ar: 'ينمو', s: 'Kairo {wächst} jedes Jahr weiter.', sa: 'القاهرة تنمو كل سنة أكثر.', konj: { ich: 'wachse', du: 'wächst', er: 'wächst', Sie: 'wachsen' } },

    // 1 Orte in der Stadt und Wohnen
    { g: 1, t: 'n', de: 'die Akademie', pl: 'die Akademien', ar: 'الأكاديمية', s: 'Er studiert Musik an der {Akademie}.', sa: 'يدرس الموسيقى في الأكاديمية.' },
    { g: 1, t: 'n', de: 'das Altenheim', pl: 'die Altenheime', ar: 'دار المسنّين', s: 'Meine Nachbarin wohnt jetzt in einem {Altenheim}.', sa: 'جارتي تسكن الآن في دار للمسنّين.' },
    { g: 1, t: 'n', de: 'das Fundbüro', pl: 'die Fundbüros', ar: 'مكتب المفقودات', s: 'Meinen Regenschirm habe ich im {Fundbüro} wiedergefunden.', sa: 'وجدت مظلّتي مرّة أخرى في مكتب المفقودات.' },
    { g: 1, t: 'n', de: 'die Fußgängerzone', pl: 'die Fußgängerzonen', ar: 'منطقة المشاة', s: 'In der {Fußgängerzone} dürfen keine Autos fahren.', sa: 'في منطقة المشاة لا يُسمح للسيارات بالسير.' },
    { g: 1, t: 'n', de: 'das Hallenbad', pl: 'die Hallenbäder', ar: 'المسبح المغطّى', s: 'Im Winter gehen wir ins {Hallenbad}.', sa: 'في الشتاء نذهب إلى المسبح المغطّى.' },
    { g: 1, t: 'n', de: 'die Kindertagesstätte', pl: 'die Kindertagesstätten', f: 'kurz: die Kita', ar: 'الحضانة', s: 'Unser Sohn geht seit Januar in die {Kindertagesstätte}.', sa: 'ابننا يذهب إلى الحضانة منذ يناير.' },
    { g: 1, t: 'n', de: 'der Kiosk', pl: 'die Kioske', ar: 'الكشك', s: 'Am {Kiosk} kaufe ich eine Zeitung und ein Wasser.', sa: 'من الكشك أشتري جريدة وماءً.' },
    { g: 1, t: 'n', de: 'die Klinik', pl: 'die Kliniken', ar: 'المستشفى (العيادة المتخصّصة)', s: 'Nach der Operation bleibt sie drei Tage in der {Klinik}.', sa: 'بعد العملية تبقى ثلاثة أيام في المستشفى.' },
    { g: 1, t: 'n', de: 'der Tierpark', pl: 'die Tierparks', ar: 'حديقة الحيوان', s: 'Am Sonntag gehen wir mit den Kindern in den {Tierpark}.', sa: 'يوم الأحد نذهب مع الأطفال إلى حديقة الحيوان.' },
    { g: 1, t: 'n', de: 'die Volkshochschule', pl: 'die Volkshochschulen', f: 'kurz: die VHS', ar: 'الجامعة الشعبية (مركز تعليم الكبار)', s: 'Meinen Deutschkurs mache ich an der {Volkshochschule}.', sa: 'أدرس دورة الألمانية في الجامعة الشعبية.' },
    { g: 1, t: 'n', de: 'der Zirkus', pl: 'die Zirkusse', ar: 'السيرك', s: 'Im {Zirkus} haben die Kinder viel gelacht.', sa: 'في السيرك ضحك الأطفال كثيرًا.' },
    { g: 1, t: 'n', de: 'das Stadtviertel', pl: 'die Stadtviertel', ar: 'الحيّ', s: 'Zamalek ist ein ruhiges {Stadtviertel} in Kairo.', sa: 'الزمالك حيّ هادئ في القاهرة.' },
    { g: 1, t: 'n', de: 'die Wohnanlage', pl: 'die Wohnanlagen', ar: 'المجمّع السكنيّ', s: 'In unserer {Wohnanlage} gibt es einen Spielplatz und einen Garten.', sa: 'في مجمّعنا السكنيّ يوجد ملعب للأطفال وحديقة.' },
    { g: 1, t: 'n', de: 'der Wohnraum', pl: 'die Wohnräume', ar: 'المساحة السكنية (المساكن)', s: 'In großen Städten gibt es zu wenig günstigen {Wohnraum}.', sa: 'في المدن الكبيرة توجد مساكن رخيصة قليلة جدًّا.' },
    { g: 1, t: 'n', de: 'die Solarzelle', pl: 'die Solarzellen', ar: 'الخليّة الشمسية', s: 'Der Strom kommt von den {Solarzellen} auf dem Dach.', sa: 'الكهرباء تأتي من الخلايا الشمسية على السطح.' },

    // 2 Leben in der Stadt
    { g: 2, t: 'x', de: 'anonym', ar: 'مجهول (لا يعرف الناس بعضهم)', s: 'In der Großstadt ist das Leben oft {anonym}: Man kennt seine Nachbarn nicht.', sa: 'في المدينة الكبيرة تكون الحياة غالبًا بلا تعارف: لا يعرف المرء جيرانه.' },
    { g: 2, t: 'x', de: 'lebenswert', ar: 'تستحقّ العيش فيها', s: 'Wien ist eine sehr {lebenswerte} Stadt.', sa: 'فيينا مدينة تستحقّ العيش فيها جدًّا.' },
    { g: 2, t: 'x', de: 'miteinander', ar: 'مع بعضهم', s: 'In unserem Haus sprechen die Nachbarn viel {miteinander}.', sa: 'في بيتنا يتحدّث الجيران مع بعضهم كثيرًا.' },
    { g: 2, t: 'v', de: 'sich befinden', f: 'befand sich, hat sich befunden', ar: 'يقع (يوجد)', s: 'Die Apotheke {befindet} sich direkt neben dem Kiosk.', sa: 'الصيدلية تقع بجانب الكشك مباشرة.', konj: { ich: 'befinde', du: 'befindest', er: 'befindet', Sie: 'befinden' } },
    { g: 2, t: 'v', de: 'begegnen', f: 'begegnen + D., begegnete, ist begegnet', ar: 'يصادف (يلتقي)', s: 'Ich bin heute im Bus meiner alten Lehrerin {begegnet}.', sa: 'صادفت اليوم في الحافلة معلّمتي القديمة.', konj: { ich: 'begegne', du: 'begegnest', er: 'begegnet', Sie: 'begegnen' } },
    { g: 2, t: 'n', de: 'die Bildung', f: 'nur Singular', ar: 'التعليم (الثقافة)', s: 'Eine gute {Bildung} ist wichtig für die Zukunft der Kinder.', sa: 'التعليم الجيد مهمّ لمستقبل الأطفال.' },
    { g: 2, t: 'n', de: 'der Dienstleistungsbereich', pl: 'die Dienstleistungsbereiche', ar: 'قطاع الخدمات', s: 'Im {Dienstleistungsbereich} arbeiten heute die meisten Menschen.', sa: 'في قطاع الخدمات يعمل معظم الناس اليوم.' },
    { g: 2, t: 'x', de: 'heutig', f: 'die heutigen Fahrzeuge', ar: 'الحاليّ (الحاضر)', s: 'Die {heutigen} Handys können viel mehr als früher.', sa: 'الهواتف الحالية تستطيع أكثر بكثير من الماضي.' },
    { g: 2, t: 'n', de: 'das Homeoffice', f: 'nur Singular · im Homeoffice arbeiten', ar: 'العمل من المنزل', s: 'Zweimal pro Woche arbeite ich im {Homeoffice}.', sa: 'مرّتين في الأسبوع أعمل من المنزل.' },
    { g: 2, t: 'w', de: 'von zu Hause aus', ar: 'من البيت', s: 'Viele Menschen arbeiten heute von zu {Hause} aus.', sa: 'كثير من الناس يعملون اليوم من البيت.' },
    { g: 2, t: 'n', de: 'die Lebensqualität', f: 'nur Singular', ar: 'جودة الحياة', s: 'Parks und saubere Luft erhöhen die {Lebensqualität}.', sa: 'الحدائق والهواء النظيف ترفع جودة الحياة.' },
    { g: 2, t: 'n', de: 'die Mobilität', f: 'nur Singular', ar: 'التنقّل', s: 'Elektroroller sind die {Mobilität} der Zukunft.', sa: 'السكوترات الكهربائية هي وسيلة التنقّل في المستقبل.' },
    { g: 2, t: 'n', de: 'die Verkehrssituation', pl: 'die Verkehrssituationen', ar: 'حالة المرور', s: 'Die {Verkehrssituation} in Kairo ist jeden Morgen schwierig.', sa: 'حالة المرور في القاهرة صعبة كل صباح.' },

    // 3 Berufe und gute Vorsätze
    { g: 3, t: 'n', de: 'der Bürgermeister', pl: 'die Bürgermeister', f: 'die Bürgermeisterin', ar: 'العمدة (رئيس البلدية)', s: 'Der {Bürgermeister} hat die neue Schule eröffnet.', sa: 'رئيس البلدية افتتح المدرسة الجديدة.' },
    { g: 3, t: 'n', de: 'die Pädagogin', pl: 'die Pädagoginnen', f: 'der Pädagoge (n-Deklination)', ar: 'التربوية', s: 'In der Kita arbeitet eine erfahrene {Pädagogin}.', sa: 'في الحضانة تعمل تربوية ذات خبرة.' },
    { g: 3, t: 'n', de: 'der Praktikant', pl: 'die Praktikanten', f: 'die Praktikantin · n-Deklination: den Praktikanten', ar: 'المتدرّب', s: 'Unser neuer {Praktikant} kommt aus Alexandria.', sa: 'متدرّبنا الجديد من الإسكندرية.' },
    { g: 3, t: 'n', de: 'die Doktorandin', pl: 'die Doktorandinnen', f: 'der Doktorand', ar: 'طالبة الدكتوراه', s: 'Die {Doktorandin} schreibt ihre Arbeit über die Städte der Zukunft.', sa: 'طالبة الدكتوراه تكتب رسالتها عن مدن المستقبل.' },
    { g: 3, t: 'n', de: 'der Vorsatz', pl: 'die Vorsätze', ar: 'العزم (النيّة)', s: 'Mein {Vorsatz} für das neue Jahr: mehr Sport machen.', sa: 'عزمي للسنة الجديدة: ممارسة رياضة أكثر.' },
    { g: 3, t: 'w', de: 'einen Vorsatz fassen', ar: 'يعقد العزم', s: 'An Silvester habe ich einen guten Vorsatz {gefasst}.', sa: 'في ليلة رأس السنة عقدت عزمًا جيدًا.' },
    { g: 3, t: 'v', de: 'sich vornehmen', f: 'vor|nehmen, er nimmt sich vor, nahm sich vor, hat sich vorgenommen', ar: 'ينوي (يعزم على)', s: 'Ich {nehme} mir {vor}, jeden Tag Deutsch zu lernen.', sa: 'أنوي أن أتعلّم الألمانية كل يوم.' },
    { g: 3, t: 'v', de: 'realisieren', f: 'realisierte, hat realisiert', ar: 'يحقّق (ينفّذ)', s: 'Hast du deine Pläne {realisiert}?', sa: 'هل حقّقت خططك؟', konj: { ich: 'realisiere', du: 'realisierst', er: 'realisiert', Sie: 'realisieren' } },
    { g: 3, t: 'v', de: 'gelingen', f: 'es gelingt, gelang, ist gelungen', ar: 'ينجح (يتمكّن من)', s: 'Es ist mir {gelungen}, mit dem Rauchen aufzuhören.', sa: 'نجحت في الإقلاع عن التدخين.', konj: { ich: 'gelinge', du: 'gelingst', er: 'gelingt', Sie: 'gelingen' } },
    { g: 3, t: 'n', de: 'der Anlass', pl: 'die Anlässe', ar: 'المناسبة', s: 'Zu welchem {Anlass} gibt es diese Torte?', sa: 'بمناسبة ماذا هذه التورتة؟' },
    { g: 3, t: 'w', de: 'an Silvester', ar: 'في ليلة رأس السنة', s: 'An {Silvester} gibt es in Deutschland ein großes Feuerwerk.', sa: 'في ليلة رأس السنة توجد في ألمانيا ألعاب نارية كبيرة.' },
    { g: 3, t: 'n', de: 'die Ausrede', pl: 'die Ausreden', ar: 'الحجّة (العذر)', s: 'Keine {Ausreden} mehr: Ab heute gehe ich joggen!', sa: 'لا مزيد من الحجج: ابتداءً من اليوم سأذهب للركض!' },
    { g: 3, t: 'n', de: 'die Wahrheit', pl: 'die Wahrheiten', ar: 'الحقيقة', s: 'Sag mir bitte die {Wahrheit}!', sa: 'قل لي الحقيقة من فضلك!' },

    // 4 Musik und Instrumente
    { g: 4, t: 'n', de: 'der Song', pl: 'die Songs', ar: 'الأغنية', s: 'Dieser {Song} läuft gerade überall im Radio.', sa: 'هذه الأغنية تُذاع الآن في كل مكان على الراديو.' },
    { g: 4, t: 'n', de: 'die Melodie', pl: 'die Melodien', ar: 'اللحن', s: 'Die {Melodie} ist so schön, dass ich sie den ganzen Tag singe.', sa: 'اللحن جميل جدًّا لدرجة أنّي أغنّيه طوال اليوم.' },
    { g: 4, t: 'n', de: 'der Rhythmus', pl: 'die Rhythmen', ar: 'الإيقاع', s: 'Der {Rhythmus} ist schnell, man kann gut dazu tanzen.', sa: 'الإيقاع سريع، يمكن الرقص عليه جيدًا.' },
    { g: 4, t: 'n', de: 'das Musikinstrument', pl: 'die Musikinstrumente', ar: 'الآلة الموسيقية', s: 'Spielst du ein {Musikinstrument}?', sa: 'هل تعزف على آلة موسيقية؟' },
    { g: 4, t: 'n', de: 'der Bass', pl: 'die Bässe', ar: 'الباص (آلة الجهير)', s: 'In der Band spielt mein Bruder den {Bass}.', sa: 'في الفرقة يعزف أخي على الباص.' },
    { g: 4, t: 'n', de: 'die Flöte', pl: 'die Flöten', ar: 'الناي (الفلوت)', s: 'Die {Flöte} ist ein altes Instrument in der arabischen Musik.', sa: 'الناي آلة قديمة في الموسيقى العربية.' },
    { g: 4, t: 'n', de: 'das Piano', pl: 'die Pianos', ar: 'البيانو', s: 'Sie spielt seit ihrer Kindheit {Piano}.', sa: 'تعزف البيانو منذ طفولتها.' },
    { g: 4, t: 'n', de: 'das Schlagzeug', pl: 'die Schlagzeuge', ar: 'الطبول (الدرامز)', s: 'Das {Schlagzeug} ist sehr laut, deshalb übt er im Keller.', sa: 'الطبول صاخبة جدًّا، لذلك يتدرّب في القبو.' },
    { g: 4, t: 'n', de: 'die Violine', pl: 'die Violinen', f: '= die Geige', ar: 'الكمان', s: 'Die {Violine} klingt bei diesem Lied besonders schön.', sa: 'الكمان يبدو جميلًا بشكل خاصّ في هذه الأغنية.' },
    { g: 4, t: 'n', de: 'die Auszeichnung', pl: 'die Auszeichnungen', ar: 'التكريم (الوسام)', s: 'Die Sängerin hat eine wichtige {Auszeichnung} bekommen.', sa: 'المغنّية حصلت على تكريم مهمّ.' },
    { g: 4, t: 'n', de: 'der Preis', pl: 'die Preise', ar: 'الجائزة / السعر', s: 'Die Band hat den ersten {Preis} gewonnen.', sa: 'الفرقة فازت بالجائزة الأولى.' },
    { g: 4, t: 'v', de: 'bewerten', f: 'bewertete, hat bewertet', ar: 'يقيّم', s: 'Die Jury {bewertet} jeden Song mit Punkten.', sa: 'لجنة التحكيم تقيّم كل أغنية بنقاط.', konj: { ich: 'bewerte', du: 'bewertest', er: 'bewertet', Sie: 'bewerten' } },
    { g: 4, t: 'n', de: 'die Jury', pl: 'die Jurys', ar: 'لجنة التحكيم', s: 'Die {Jury} hat lange diskutiert.', sa: 'لجنة التحكيم تناقشت طويلًا.' },
    { g: 4, t: 'n', de: 'die Charts', pl: 'die Charts', f: 'nur Plural', ar: 'قائمة الأغاني الأكثر رواجًا', s: 'Das Lied ist auf Platz 1 in den {Charts}.', sa: 'الأغنية في المركز الأول في قائمة الأغاني الأكثر رواجًا.' },

    // 5 Redemittel: Vermutungen, Veränderungen, Wünsche (KB S. 73)
    { g: 5, t: 'w', de: 'Es wird wahrscheinlich mehr Elektroautos geben.', sg: 'verm', ar: 'على الأرجح ستكون هناك سيارات كهربائية أكثر.' },
    { g: 5, t: 'w', de: 'Ich kann mir vorstellen, dass wir mehr von zu Hause aus arbeiten.', sg: 'verm', ar: 'أستطيع أن أتخيّل أنّنا سنعمل أكثر من البيت.' },
    { g: 5, t: 'w', de: 'Möglicherweise fahren die Busse ohne Fahrer.', sg: 'verm', ar: 'من الممكن أن تسير الحافلات بدون سائق.' },
    { g: 5, t: 'w', de: 'Im Gegensatz zu heute wird man weniger Bargeld benutzen.', sg: 'ver', ar: 'على عكس اليوم سيستخدم الناس نقودًا ورقية أقلّ.' },
    { g: 5, t: 'w', de: 'Im Vergleich zu heute werden die Städte größer sein.', sg: 'ver', ar: 'مقارنة باليوم ستكون المدن أكبر.' },
    { g: 5, t: 'w', de: 'Anders als jetzt wird man online einkaufen.', sg: 'ver', ar: 'بخلاف الآن سيتسوّق الناس عبر الإنترنت.' },
    { g: 5, t: 'w', de: 'Es wäre toll, wenn es mehr Parks gäbe.', sg: 'wunsch', ar: 'سيكون رائعًا لو كانت هناك حدائق أكثر.' },
    { g: 5, t: 'w', de: 'Ich würde mir wünschen, dass die Menschen mehr miteinander sprechen.', sg: 'wunsch', ar: 'أتمنّى أن يتحدّث الناس مع بعضهم أكثر.' },
    { g: 5, t: 'w', de: 'Es soll mehr Fahrradwege geben.', sg: 'wunsch', ar: 'يجب أن تكون هناك مسارات أكثر للدرّاجات.' },

    // 6 Redemittel: etwas bewerten
    { g: 6, t: 'w', de: 'Ich finde das Lied toll.', sg: 'pos', ar: 'أجد الأغنية رائعة.' },
    { g: 6, t: 'w', de: 'Der Text ist gut verständlich.', sg: 'pos', ar: 'النصّ مفهوم جيدًا.' },
    { g: 6, t: 'w', de: 'Mir gefällt das Lied insgesamt sehr gut, besonders der Refrain.', sg: 'pos', ar: 'تعجبني الأغنية جدًّا بشكل عامّ، خاصّة اللازمة.' },
    { g: 6, t: 'w', de: 'Ich finde das Lied ganz okay.', sg: 'neu', ar: 'أجد الأغنية مقبولة.' },
    { g: 6, t: 'w', de: 'Der Text ist in Ordnung.', sg: 'neu', ar: 'النصّ لا بأس به.' },
    { g: 6, t: 'w', de: 'Das Lied ist nichts Besonderes.', sg: 'neu', ar: 'الأغنية ليست شيئًا مميّزًا.' },
    { g: 6, t: 'w', de: 'Ich finde den Text langweilig.', sg: 'neg', ar: 'أجد النصّ مملًّا.' },
    { g: 6, t: 'w', de: 'Der Text ist schwer verständlich.', sg: 'neg', ar: 'النصّ صعب الفهم.' },
    { g: 6, t: 'w', de: 'Ich mag das Lied überhaupt nicht.', sg: 'neg', ar: 'لا أحبّ الأغنية إطلاقًا.' },
    { g: 6, t: 'x', de: 'kitschig', ar: 'مبتذل (عاطفيّ بشكل مبالغ فيه)', s: 'Der Film war mir zu {kitschig}: nur Liebe und Tränen.', sa: 'الفيلم كان مبتذلًا جدًّا بالنسبة لي: حبّ ودموع فقط.' },
    { g: 6, t: 'x', de: 'nervig', ar: 'مزعج', s: 'Das Lied ist so {nervig}, ich kann es nicht mehr hören!', sa: 'الأغنية مزعجة جدًّا، لم أعد أستطيع سماعها!' },

    // 7 andere wichtige Wörter und Wendungen
    { g: 7, t: 'n', de: 'der Affe', pl: 'die Affen', f: 'n-Deklination: den Affen', ar: 'القرد', s: 'Die Kinder lachen über den {Affen} im Tierpark.', sa: 'الأطفال يضحكون على القرد في حديقة الحيوان.' },
    { g: 7, t: 'n', de: 'der Elefant', pl: 'die Elefanten', f: 'n-Deklination: den Elefanten', ar: 'الفيل', s: 'Siehst du den {Elefanten} dort? Er ist riesig!', sa: 'هل ترى الفيل هناك؟ إنّه ضخم!' },
    { g: 7, t: 'n', de: 'der Löwe', pl: 'die Löwen', f: 'n-Deklination: den Löwen', ar: 'الأسد', s: 'Der {Löwe} schläft fast den ganzen Tag.', sa: 'الأسد ينام تقريبًا طوال اليوم.' },
    { g: 7, t: 'v', de: 'sich aufhalten', f: 'auf|halten, er hält sich auf, hielt sich auf, hat sich aufgehalten', ar: 'يمكث (يقضي وقته في مكان)', s: 'Sie {hält} sich viel in der Küche der WG {auf}.', sa: 'هي تقضي وقتًا كثيرًا في مطبخ السكن المشترك.' },
    { g: 7, t: 'x', de: 'dahin', ar: 'إلى هناك', s: 'Das Konzert ist am Samstag. Gehst du auch {dahin}?', sa: 'الحفل يوم السبت. هل تذهب إلى هناك أيضًا؟' }
  ],

  /* Redemittel „kurz und klar“ (KB S. 73): Frage → passende Antwort. k = Thema */
  dialog: [
    { k: 'verm', q: 'Wie werden wir 2050 leben?', qa: 'كيف سنعيش في 2050؟', r: 'Ich kann mir vorstellen, dass die meisten Menschen in Städten leben.', ra: 'أستطيع أن أتخيّل أنّ معظم الناس سيعيشون في المدن.' },
    { k: 'verm', q: 'Wird es in Zukunft noch Autos mit Benzin geben?', qa: 'هل ستكون هناك في المستقبل سيارات بالبنزين؟', r: 'Es wird wahrscheinlich nur noch Elektroautos geben.', ra: 'على الأرجح ستكون هناك سيارات كهربائية فقط.' },
    { k: 'verm', q: 'Werden die Kinder noch in die Schule gehen?', qa: 'هل سيذهب الأطفال إلى المدرسة؟', r: 'Möglicherweise lernen sie mehr am Computer, aber die Schule bleibt wichtig.', ra: 'من الممكن أن يتعلّموا أكثر على الكمبيوتر، لكنّ المدرسة ستبقى مهمّة.' },
    { k: 'veraend', q: 'Was wird anders sein als heute?', qa: 'ما الذي سيكون مختلفًا عن اليوم؟', r: 'Im Gegensatz zu heute wird man fast nur noch mit dem Handy bezahlen.', ra: 'على عكس اليوم سيدفع الناس تقريبًا بالهاتف فقط.' },
    { k: 'veraend', q: 'Wie wird die Arbeit in Zukunft sein?', qa: 'كيف سيكون العمل في المستقبل؟', r: 'Anders als jetzt werden viele Menschen im Homeoffice arbeiten.', ra: 'بخلاف الآن سيعمل كثير من الناس من المنزل.' },
    { k: 'veraend', q: 'Werden die Städte wachsen?', qa: 'هل ستنمو المدن؟', r: 'Ja, im Vergleich zu heute werden sie viel größer sein.', ra: 'نعم، مقارنة باليوم ستكون أكبر بكثير.' },
    { k: 'wunsch', q: 'Was wünschst du dir für deine Stadt?', qa: 'ماذا تتمنّى لمدينتك؟', r: 'Es wäre toll, wenn es mehr Grünflächen gäbe.', ra: 'سيكون رائعًا لو كانت هناك مساحات خضراء أكثر.' },
    { k: 'wunsch', q: 'Und was wünschst du dir für deine Nachbarschaft?', qa: 'وماذا تتمنّى لحيّك؟', r: 'Ich würde mir wünschen, dass die Nachbarn mehr miteinander machen.', ra: 'أتمنّى أن يفعل الجيران أشياء أكثر معًا.' },
    { k: 'wunsch', q: 'Was soll es in der Stadt der Zukunft geben?', qa: 'ماذا يجب أن يوجد في مدينة المستقبل؟', r: 'Es soll viele Parks und gute Busse geben.', ra: 'يجب أن تكون هناك حدائق كثيرة وحافلات جيدة.' },
    { k: 'bew', q: 'Wie findest du das Lied?', qa: 'ما رأيك في الأغنية؟', r: 'Ich finde es toll! Besonders die Melodie gefällt mir.', ra: 'أجدها رائعة! خاصّة اللحن يعجبني.' },
    { k: 'bew', q: 'Und der Text? Verstehst du ihn?', qa: 'والنصّ؟ هل تفهمه؟', r: 'Ja, der Text ist gut verständlich.', ra: 'نعم، النصّ مفهوم جيدًا.' },
    { k: 'bew', q: 'Gefällt dir das neue Lied von Amr Diab?', qa: 'هل تعجبك أغنية عمرو دياب الجديدة؟', r: 'Es geht so. Ich finde es ganz okay, aber nichts Besonderes.', ra: 'لا بأس. أجدها مقبولة، لكنّها ليست شيئًا مميّزًا.' },
    { k: 'bew', q: 'Möchtest du das Lied noch einmal hören?', qa: 'هل تريد أن تسمع الأغنية مرّة أخرى؟', r: 'Nein, danke. Ich mag das Lied überhaupt nicht. Es ist total kitschig.', ra: 'لا، شكرًا. لا أحبّ الأغنية إطلاقًا. إنّها مبتذلة تمامًا.' },
    { k: 'futur', q: 'Was wirst du nach dem Kurs machen?', qa: 'ماذا ستفعل بعد الدورة؟', r: 'Ich werde eine Ausbildung als Pflegerin machen.', ra: 'سأقوم بتدريب مهنيّ كممرّضة.' },
    { k: 'futur', q: 'Was hast du am Wochenende vor?', qa: 'ماذا تنوي أن تفعل في نهاية الأسبوع؟', r: 'Ich habe vor, mit meiner Familie in den Tierpark zu gehen.', ra: 'أنوي أن أذهب مع عائلتي إلى حديقة الحيوان.' },
    { k: 'futur', q: 'Was ist dein Vorsatz für das neue Jahr?', qa: 'ما عزمك للسنة الجديدة؟', r: 'Ich will nicht mehr alles im letzten Moment machen.', ra: 'لا أريد أن أفعل كل شيء في اللحظة الأخيرة بعد الآن.' },
    { k: 'relativ', q: 'Wer ist der Mann dort?', qa: 'من الرجل هناك؟', r: 'Das ist der Nachbar, dem ich jeden Morgen im Bus begegne.', ra: 'هذا هو الجار الذي أصادفه كل صباح في الحافلة.' },
    { k: 'relativ', q: 'Was ist eine lebenswerte Stadt für dich?', qa: 'ما المدينة التي تستحقّ العيش فيها بالنسبة لك؟', r: 'Eine Stadt, in der man sich sicher fühlt und die viele Parks hat.', ra: 'مدينة يشعر فيها المرء بالأمان وفيها حدائق كثيرة.' },
    { k: 'relativ', q: 'Welche Leute triffst du in der Wohnanlage?', qa: 'أيّ ناس تقابل في المجمّع السكنيّ؟', r: 'Ich treffe Nachbarn, mit denen ich mich gern unterhalte.', ra: 'أقابل جيرانًا أحبّ أن أتحدّث معهم.' }
  ],
  dialogThemen: {
    verm: ['Vermutungen äußern', 'التعبير عن التوقّعات'],
    veraend: ['Veränderungen beschreiben', 'وصف التغييرات'],
    wunsch: ['Wünsche ausdrücken', 'التعبير عن الأمنيات'],
    bew: ['etwas bewerten (Lied, Text)', 'تقييم شيء (أغنية، نصّ)'],
    futur: ['über die Zukunft sprechen (Futur I, vorhaben)', 'الحديث عن المستقبل'],
    relativ: ['Relativsätze', 'الجمل الموصولة']
  },

  /* Rollenspiele: Sie spielen B. d = zwei Sätze, die an dieser Stelle NICHT passen */
  gespraeche: [
    {
      titel: 'Die Stadt im Jahr 2050', titelAr: 'المدينة في عام 2050', a: 'Kollegin Anna', b: 'Sie',
      sit: 'Sie lesen mit Ihrer Kollegin Anna einen Artikel über die Stadt der Zukunft. Sie sprechen über Ihre Vermutungen und Wünsche.', sitAr: 'تقرأ مع زميلتك آنا مقالًا عن مدينة المستقبل. تتحدّثان عن توقّعاتكما وأمنياتكما.',
      zeilen: [
        { p: 'a', de: 'Hier steht, dass 2050 zwei Drittel der Menschen in Städten leben werden. Was meinst du?', ar: 'مكتوب هنا أنّ ثلثي الناس سيعيشون في المدن في 2050. ما رأيك؟' },
        { p: 'b', de: 'Das glaube ich auch. Ich kann mir vorstellen, dass Kairo dann noch viel größer ist.', ar: 'أعتقد ذلك أيضًا. أستطيع أن أتخيّل أنّ القاهرة ستكون حينها أكبر بكثير.', d: ['Das glaube ich auch. Ich mag das Lied überhaupt nicht.', 'Das glaube ich auch. Der Löwe schläft.'] },
        { p: 'a', de: 'Und wie werden sich die Menschen fortbewegen?', ar: 'وكيف سيتنقّل الناس؟' },
        { p: 'b', de: 'Es wird wahrscheinlich mehr Elektroautos und Busse ohne Fahrer geben. Im Gegensatz zu heute wird es weniger Abgase geben.', ar: 'على الأرجح ستكون هناك سيارات كهربائية أكثر وحافلات بدون سائق. على عكس اليوم ستكون هناك عوادم أقلّ.', d: ['Der Text ist gut verständlich.', 'An Silvester gibt es ein Feuerwerk.'] },
        { p: 'a', de: 'Und die Arbeit? Werden wir noch ins Büro fahren?', ar: 'والعمل؟ هل سنذهب إلى المكتب؟' },
        { p: 'b', de: 'Möglicherweise nicht jeden Tag. Anders als jetzt werden viele Leute von zu Hause aus arbeiten.', ar: 'ربّما ليس كل يوم. بخلاف الآن سيعمل كثير من الناس من البيت.', d: ['Möglicherweise spielt er Schlagzeug.', 'Möglicherweise ist das Fundbüro geschlossen.'] },
        { p: 'a', de: 'Was würdest du dir für die Stadt der Zukunft wünschen?', ar: 'ماذا كنت ستتمنّى لمدينة المستقبل؟' },
        { p: 'b', de: 'Es wäre toll, wenn es mehr Parks gäbe. Außerdem würde ich mir wünschen, dass das Leben nicht so anonym ist.', ar: 'سيكون رائعًا لو كانت هناك حدائق أكثر. بالإضافة إلى ذلك أتمنّى ألّا تكون الحياة بلا تعارف إلى هذا الحدّ.', d: ['Es wäre toll, wenn der Elefant schläft.', 'Ich finde den Text langweilig.'] },
        { p: 'a', de: 'Da hast du recht. In großen Städten kennt man seine Nachbarn oft nicht.', ar: 'معك حقّ. في المدن الكبيرة لا يعرف المرء جيرانه غالبًا.' },
        { p: 'b', de: 'Genau. Deshalb sollte es Treffpunkte geben, an denen sich die Nachbarn begegnen können.', ar: 'بالضبط. لذلك يجب أن تكون هناك أماكن لقاء يمكن للجيران أن يلتقوا فيها.', d: ['Genau. Die Jury hat den Song bewertet.', 'Genau. Der Affe ist im Tierpark.'] }
      ]
    },
    {
      titel: 'Ein Lied bewerten', titelAr: 'تقييم أغنية', a: 'Freund Omar', b: 'Sie',
      sit: 'Ihr Freund Omar spielt Ihnen ein neues Lied vor. Er möchte wissen, wie Sie es finden. Ihnen gefällt die Melodie, aber der Text ist Ihnen zu kitschig.', sitAr: 'صديقك عمر يُسمعك أغنية جديدة. يريد أن يعرف رأيك فيها. اللحن يعجبك، لكنّ النصّ مبتذل جدًّا بالنسبة لك.',
      zeilen: [
        { p: 'a', de: 'Hör mal, das ist der neue Song von meiner Lieblingsband. Wie findest du ihn?', ar: 'اسمع، هذه الأغنية الجديدة لفرقتي المفضّلة. ما رأيك فيها؟' },
        { p: 'b', de: 'Die Melodie finde ich toll. Der Rhythmus ist schnell, man kann gut dazu tanzen.', ar: 'أجد اللحن رائعًا. الإيقاع سريع، يمكن الرقص عليه جيدًا.', d: ['Ich kann mir vorstellen, dass Kairo größer wird.', 'Es soll mehr Fahrradwege geben.'] },
        { p: 'a', de: 'Und der Text? Der ist doch super, oder?', ar: 'والنصّ؟ إنّه رائع، أليس كذلك؟' },
        { p: 'b', de: 'Hm, der Text ist in Ordnung. Aber ehrlich gesagt finde ich ihn ein bisschen kitschig.', ar: 'همم، النصّ لا بأس به. لكن بصراحة أجده مبتذلًا قليلًا.', d: ['Hm, der Planet ist sehr groß.', 'Hm, ich habe einen Vorsatz gefasst.'] },
        { p: 'a', de: 'Kitschig? Warum?', ar: 'مبتذل؟ لماذا؟' },
        { p: 'b', de: 'Weil es immer nur um Liebe und Herzschmerz geht. Das ist für mich nichts Besonderes.', ar: 'لأنّ الموضوع دائمًا عن الحبّ وألم القلب فقط. هذا ليس شيئًا مميّزًا بالنسبة لي.', d: ['Weil die Kita um acht Uhr öffnet.', 'Weil es wahrscheinlich mehr Elektroautos geben wird.'] },
        { p: 'a', de: 'Okay, das verstehe ich. Aber die Band hat letzte Woche einen Preis gewonnen!', ar: 'حسنًا، أفهم ذلك. لكنّ الفرقة فازت بجائزة الأسبوع الماضي!' },
        { p: 'b', de: 'Wirklich? Das wusste ich nicht. Die Jury hat bestimmt die Musik bewertet, und die ist wirklich gut.', ar: 'حقًّا؟ لم أكن أعرف ذلك. لجنة التحكيم قيّمت بالتأكيد الموسيقى، وهي جيدة فعلًا.', d: ['Wirklich? Ich arbeite im Homeoffice.', 'Wirklich? Die Solarzellen sind auf dem Dach.'] },
        { p: 'a', de: 'Siehst du! Kommst du mit zum Konzert am Samstag?', ar: 'أرأيت! هل تأتي معي إلى الحفل يوم السبت؟' },
        { p: 'b', de: 'Ja, gern. Insgesamt gefällt mir das Lied ja sehr gut, besonders der Refrain.', ar: 'نعم، بكل سرور. بشكل عامّ تعجبني الأغنية جدًّا، خاصّة اللازمة.', d: ['Ja, gern. Ich mag das Lied überhaupt nicht.', 'Ja, gern. Das Fünftel ist klein.'] }
      ]
    },
    {
      titel: 'Gute Vorsätze für das neue Jahr', titelAr: 'نوايا حسنة للسنة الجديدة', a: 'Schwester Mona', b: 'Sie',
      sit: 'Es ist Silvester. Ihre Schwester Mona fragt nach Ihren guten Vorsätzen für das neue Jahr. Sie erzählen, was Sie sich vorgenommen haben.', sitAr: 'إنّها ليلة رأس السنة. أختك منى تسألك عن نواياك الحسنة للسنة الجديدة. تحكي ما الذي عزمت عليه.',
      zeilen: [
        { p: 'a', de: 'Und, hast du schon gute Vorsätze für das neue Jahr gefasst?', ar: 'وماذا، هل عقدت عزمًا جيدًا للسنة الجديدة؟' },
        { p: 'b', de: 'Ja, ich habe mir vorgenommen, mehr Sport zu machen. Ich werde dreimal pro Woche schwimmen gehen.', ar: 'نعم، نويت أن أمارس رياضة أكثر. سأذهب للسباحة ثلاث مرّات في الأسبوع.', d: ['Ja, der Text ist schwer verständlich.', 'Ja, der Kiosk ist geschlossen.'] },
        { p: 'a', de: 'Das hast du letztes Jahr auch gesagt!', ar: 'قلت ذلك أيضًا السنة الماضية!' },
        { p: 'b', de: 'Ich weiß. Aber dieses Jahr wird es mir gelingen, weil es jetzt ein Hallenbad direkt in meinem Stadtviertel gibt.', ar: 'أعرف. لكن هذه السنة سأنجح، لأنّه يوجد الآن مسبح مغطّى في حيّي مباشرة.', d: ['Ich weiß. Ich finde das Lied ganz okay.', 'Ich weiß. Der Bürgermeister hat die Schule eröffnet.'] },
        { p: 'a', de: 'Gute Idee! Keine Ausreden mehr. Und sonst?', ar: 'فكرة جيدة! لا مزيد من الحجج. وماذا أيضًا؟' },
        { p: 'b', de: 'Außerdem will ich nicht mehr alles im letzten Moment machen. Deshalb plane ich jeden Sonntag meine Woche.', ar: 'بالإضافة إلى ذلك لا أريد أن أفعل كل شيء في اللحظة الأخيرة بعد الآن. لذلك سأخطّط لأسبوعي كل يوم أحد.', d: ['Außerdem ist der Elefant riesig.', 'Außerdem spielt er Bass in der Band.'] },
        { p: 'a', de: 'Das ist vernünftig. Und was ist mit Deutsch?', ar: 'هذا معقول. وماذا عن الألمانية؟' },
        { p: 'b', de: 'Ich habe vor, im Sommer die B1-Prüfung an der Volkshochschule zu machen. Es wäre toll, wenn ich sie bestehe.', ar: 'أنوي أن أخوض امتحان B1 في الجامعة الشعبية في الصيف. سيكون رائعًا لو نجحت فيه.', d: ['Ich habe vor, das Lied kitschig zu finden.', 'Ich habe vor, im Zirkus zu wohnen.'] },
        { p: 'a', de: 'Das schaffst du bestimmt! Und welchen Vorsatz hast du für mich?', ar: 'ستنجح بالتأكيد! وأيّ عزم عندك لي؟' },
        { p: 'b', de: 'Ich würde mir wünschen, dass wir uns öfter sehen. Vielleicht können wir einmal im Monat zusammen essen.', ar: 'أتمنّى أن نرى بعضنا أكثر. ربّما يمكننا أن نأكل معًا مرّة في الشهر.', d: ['Ich würde mir wünschen, dass die Haut trocken ist.', 'Der Text ist in Ordnung.'] }
      ]
    },
    {
      titel: 'Im Fundbüro', titelAr: 'في مكتب المفقودات', a: 'Mitarbeiter im Fundbüro', b: 'Sie',
      sit: 'Sie haben gestern im Bus Ihre Tasche vergessen. Sie gehen zum Fundbüro und fragen nach.', sitAr: 'نسيت أمس حقيبتك في الحافلة. تذهب إلى مكتب المفقودات وتسأل.',
      zeilen: [
        { p: 'a', de: 'Guten Tag, wie kann ich Ihnen helfen?', ar: 'نهارك سعيد، كيف يمكنني مساعدتك؟' },
        { p: 'b', de: 'Guten Tag. Ich habe gestern im Bus Linie 12 meine Tasche vergessen. Ich hoffe, dass sie hier ist.', ar: 'نهارك سعيد. نسيت أمس حقيبتي في الحافلة رقم 12. آمل أن تكون هنا.', d: ['Guten Tag. Ich finde das Lied toll.', 'Guten Tag. Es wird wahrscheinlich mehr Parks geben.'] },
        { p: 'a', de: 'Wie sieht die Tasche denn aus?', ar: 'كيف تبدو الحقيبة؟' },
        { p: 'b', de: 'Es ist eine schwarze Tasche, in der ein Laptop und ein blaues Heft sind.', ar: 'إنّها حقيبة سوداء، فيها حاسوب محمول ودفتر أزرق.', d: ['Es ist ein Lied, das sehr kitschig ist.', 'Es ist ein Löwe, der den ganzen Tag schläft.'] },
        { p: 'a', de: 'Einen Moment, bitte … Ist das Ihre Tasche?', ar: 'لحظة من فضلك … هل هذه حقيبتك؟' },
        { p: 'b', de: 'Ja, das ist sie! Da bin ich aber froh. Ohne den Laptop kann ich nicht arbeiten.', ar: 'نعم، هذه هي! أنا سعيد جدًّا. بدون الحاسوب لا أستطيع أن أعمل.', d: ['Ja, das ist der Bürgermeister.', 'Ja, ich habe mir vorgenommen, mehr Sport zu machen.'] },
        { p: 'a', de: 'Dann brauche ich bitte Ihren Ausweis. Sie müssen hier noch unterschreiben.', ar: 'إذن أحتاج إلى بطاقة هويّتك من فضلك. يجب أن توقّع هنا.' },
        { p: 'b', de: 'Natürlich, hier ist mein Ausweis. Wem kann ich danken? Ich würde dem Finder gern etwas schenken.', ar: 'طبعًا، هذه بطاقة هويّتي. من يمكنني أن أشكر؟ أودّ أن أهدي من وجدها شيئًا.', d: ['Natürlich. Der Rhythmus ist schnell.', 'Natürlich. Die Jury hat lange diskutiert.'] },
        { p: 'a', de: 'Das war der Busfahrer. Er hat sie gestern Abend hier abgegeben.', ar: 'كان سائق الحافلة. سلّمها هنا أمس مساءً.' }
      ]
    },
    {
      titel: 'Wohnen in einer Wohnanlage', titelAr: 'السكن في مجمّع سكنيّ', a: 'Nachbar Herr Wagner', b: 'Sie',
      sit: 'Sie sind in eine neue Wohnanlage mit Solarzellen und Gemeinschaftsgarten gezogen. Ihr Nachbar Herr Wagner fragt, wie es Ihnen gefällt.', sitAr: 'انتقلت إلى مجمّع سكنيّ جديد فيه خلايا شمسية وحديقة مشتركة. جارك السيد فاغنر يسأل كيف يعجبك.',
      zeilen: [
        { p: 'a', de: 'Hallo! Sie sind neu hier, oder? Wie gefällt Ihnen die Wohnanlage?', ar: 'مرحبًا! أنت جديد هنا، أليس كذلك؟ كيف يعجبك المجمّع السكنيّ؟' },
        { p: 'b', de: 'Sehr gut! Besonders der Garten, in dem die Kinder spielen können, gefällt mir.', ar: 'جيد جدًّا! خاصّة الحديقة التي يمكن للأطفال أن يلعبوا فيها تعجبني.', d: ['Sehr gut! Ich mag das Lied überhaupt nicht.', 'Sehr gut! Der Affe ist lustig.'] },
        { p: 'a', de: 'Ja, und der Strom kommt von den Solarzellen auf dem Dach. Das ist günstig.', ar: 'نعم، والكهرباء تأتي من الخلايا الشمسية على السطح. هذا رخيص.' },
        { p: 'b', de: 'Das finde ich toll. Im Gegensatz zu meiner alten Wohnung zahle ich hier viel weniger für Strom.', ar: 'أجد هذا رائعًا. على عكس شقّتي القديمة أدفع هنا أقلّ بكثير للكهرباء.', d: ['Das finde ich toll. Der Song ist in den Charts.', 'Das finde ich toll. Die Violine klingt schön.'] },
        { p: 'a', de: 'Und kennen Sie schon die anderen Nachbarn?', ar: 'وهل تعرف الجيران الآخرين بالفعل؟' },
        { p: 'b', de: 'Noch nicht alle. In meiner alten Wohnung war das Leben sehr anonym. Ich würde mir wünschen, dass es hier anders ist.', ar: 'ليس كلّهم بعد. في شقّتي القديمة كانت الحياة بلا تعارف. أتمنّى أن يكون الأمر مختلفًا هنا.', d: ['Noch nicht alle. Der Text ist gut verständlich.', 'Noch nicht alle. Ich habe vor, Piano zu spielen.'] },
        { p: 'a', de: 'Keine Sorge. Am Samstag gibt es ein Gartenfest. Kommen Sie doch auch!', ar: 'لا تقلق. يوم السبت توجد حفلة في الحديقة. تعالَ أنت أيضًا!' },
        { p: 'b', de: 'Sehr gern! Ich bringe ägyptisches Essen mit, damit die Nachbarn etwas Neues probieren können.', ar: 'بكل سرور! سأُحضر طعامًا مصريًّا، لكي يجرّب الجيران شيئًا جديدًا.', d: ['Sehr gern! Möglicherweise fahren die Busse ohne Fahrer.', 'Sehr gern! Die Prognose lautet: Regen.'] }
      ]
    }
  ],

  /* Sprechkarten (DTZ / Goethe B1): Frage → Musterantwort auf B1-Niveau */
  fragen: [
    { stich: 'Zukunft?', q: 'Wie werden die Menschen in 30 Jahren leben?', qa: 'كيف سيعيش الناس بعد 30 سنة؟', a: 'Ich kann mir vorstellen, dass viele Menschen von zu Hause aus arbeiten, weil das Internet immer schneller wird.', aa: 'أستطيع أن أتخيّل أنّ كثيرًا من الناس سيعملون من البيت، لأنّ الإنترنت يصبح أسرع باستمرار.' },
    { stich: 'Pläne?', q: 'Was werden Sie in fünf Jahren machen?', qa: 'ماذا ستفعل بعد خمس سنوات؟', a: 'In fünf Jahren werde ich hoffentlich als Krankenpfleger arbeiten und eine eigene Wohnung haben.', aa: 'بعد خمس سنوات سأعمل إن شاء الله كممرّض وسيكون عندي شقّة خاصّة.' },
    { stich: 'Vorsätze?', q: 'Welche guten Vorsätze haben Sie für das neue Jahr?', qa: 'ما نواياك الحسنة للسنة الجديدة؟', a: 'Ich habe mir vorgenommen, mehr Deutsch zu sprechen, damit ich die B1-Prüfung bestehe.', aa: 'نويت أن أتحدّث الألمانية أكثر، لكي أنجح في امتحان B1.' },
    { stich: 'Vorsatz geschafft?', q: 'Ist Ihnen schon einmal ein Vorsatz gelungen?', qa: 'هل نجحت مرّة في تحقيق عزم؟', a: 'Ja, es ist mir gelungen, mit dem Rauchen aufzuhören, obwohl es sehr schwer war.', aa: 'نعم، نجحت في الإقلاع عن التدخين، مع أنّ ذلك كان صعبًا جدًّا.' },
    { stich: 'Stadt oder Land?', q: 'Wo möchten Sie lieber leben: in der Stadt oder auf dem Land?', qa: 'أين تفضّل أن تعيش: في المدينة أم في الريف؟', a: 'Einerseits ist die Stadt praktisch, andererseits ist die Luft auf dem Land frischer. Ich lebe lieber in einem Vorort.', aa: 'من ناحية المدينة عملية، ومن ناحية أخرى الهواء في الريف أنقى. أفضّل العيش في ضاحية.' },
    { stich: 'Lebenswerte Stadt?', q: 'Was macht eine Stadt lebenswert?', qa: 'ما الذي يجعل المدينة تستحقّ العيش فيها؟', a: 'Eine Stadt ist lebenswert, wenn es Parks gibt, in denen man sich erholen kann, und gute Busse.', aa: 'المدينة تستحقّ العيش فيها إذا كانت فيها حدائق يمكن الاستراحة فيها، وحافلات جيدة.' },
    { stich: 'Kairo 2050?', q: 'Wie wird Kairo im Jahr 2050 aussehen?', qa: 'كيف ستبدو القاهرة في عام 2050؟', a: 'Es wird wahrscheinlich noch mehr Hochhäuser geben. Es wäre toll, wenn es auch mehr Grünflächen gäbe.', aa: 'على الأرجح ستكون هناك أبراج أكثر. سيكون رائعًا لو كانت هناك أيضًا مساحات خضراء أكثر.' },
    { stich: 'Wünsche?', q: 'Was wünschen Sie sich für Ihre Stadt?', qa: 'ماذا تتمنّى لمدينتك؟', a: 'Ich würde mir wünschen, dass es mehr Fahrradwege gibt, damit weniger Leute mit dem Auto fahren.', aa: 'أتمنّى أن تكون هناك مسارات أكثر للدرّاجات، لكي يقود عدد أقلّ من الناس السيارة.' },
    { stich: 'Homeoffice?', q: 'Möchten Sie im Homeoffice arbeiten?', qa: 'هل تريد العمل من المنزل؟', a: 'Manchmal schon, weil ich dann Zeit spare. Trotzdem treffe ich gern meine Kollegen im Büro.', aa: 'أحيانًا نعم، لأنّي أوفّر الوقت حينها. ومع ذلك أحبّ أن أقابل زملائي في المكتب.' },
    { stich: 'Nachbarn?', q: 'Kennen Sie Ihre Nachbarn?', qa: 'هل تعرف جيرانك؟', a: 'Ja, ich kenne die Nachbarin, der ich jeden Morgen im Treppenhaus begegne. Wir sprechen oft miteinander.', aa: 'نعم، أعرف الجارة التي أصادفها كل صباح على السلّم. نتحدّث مع بعضنا كثيرًا.' },
    { stich: 'Musik?', q: 'Welche Musik hören Sie gern?', qa: 'أيّ موسيقى تحبّ سماعها؟', a: 'Ich höre gern arabische Musik, weil mich die Melodien an meine Heimat erinnern.', aa: 'أحبّ سماع الموسيقى العربية، لأنّ الألحان تذكّرني بوطني.' },
    { stich: 'Instrument?', q: 'Spielen Sie ein Musikinstrument?', qa: 'هل تعزف على آلة موسيقية؟', a: 'Nein, leider nicht. Aber wenn ich mehr Zeit hätte, würde ich gern Oud lernen.', aa: 'لا، للأسف. لكن لو كان عندي وقت أكثر، لتعلّمت العود بكل سرور.' },
    { stich: 'Lied bewerten?', q: 'Wie finden Sie dieses Lied?', qa: 'ما رأيك في هذه الأغنية؟', a: 'Mir gefällt das Lied insgesamt sehr gut, besonders der Refrain. Der Text ist allerdings etwas kitschig.', aa: 'تعجبني الأغنية جدًّا بشكل عامّ، خاصّة اللازمة. غير أنّ النصّ مبتذل قليلًا.' },
    { stich: 'Freizeit in der Stadt?', q: 'Welche Orte in Ihrer Stadt besuchen Sie gern?', qa: 'أيّ أماكن في مدينتك تحبّ زيارتها؟', a: 'Ich gehe gern in den Tierpark, weil meine Kinder die Affen und Elefanten lieben.', aa: 'أحبّ الذهاب إلى حديقة الحيوان، لأنّ أطفالي يحبّون القرود والفيلة.' },
    { stich: 'Veränderungen?', q: 'Was wird sich in Zukunft in Ägypten ändern?', qa: 'ما الذي سيتغيّر في مصر في المستقبل؟', a: 'Im Vergleich zu heute werden mehr Menschen mit Solarstrom leben, da die Sonne in Ägypten fast immer scheint.', aa: 'مقارنة باليوم سيعيش ناس أكثر بالكهرباء الشمسية، لأنّ الشمس في مصر تشرق تقريبًا دائمًا.' }
  ],

  /* Situationen für die Kapitelprüfung */
  sit: [
    { a: 'Es wird wahrscheinlich mehr Elektroautos geben.', d: ['Ich finde das Lied toll.', 'Es wäre toll, wenn es mehr Parks gäbe.', 'Der Text ist schwer verständlich.'], s: 'Jemand fragt nach dem Verkehr in 20 Jahren. Sie vermuten: Benzinautos werden selten sein.', sa: 'أحد يسأل عن المرور بعد 20 سنة. تتوقّع: سيارات البنزين ستكون نادرة.' },
    { a: 'Ich kann mir vorstellen, dass wir mehr von zu Hause aus arbeiten.', d: ['Ich mag das Lied überhaupt nicht.', 'Ich würde mir wünschen, dass die Menschen mehr miteinander sprechen.', 'Der Text ist in Ordnung.'], s: 'Ihre Kollegin fragt: „Wie werden wir in Zukunft arbeiten?“ Sie äußern eine Vermutung.', sa: 'زميلتك تسأل: «كيف سنعمل في المستقبل؟» تعبّر عن توقّع.' },
    { a: 'Im Gegensatz zu heute wird man weniger Bargeld benutzen.', d: ['Ich finde den Text langweilig.', 'Es soll mehr Fahrradwege geben.', 'Ich finde das Lied ganz okay.'], s: 'Sie beschreiben, wie sich das Bezahlen verändern wird: Später zahlt man fast nur noch mit Karte oder Handy.', sa: 'تصف كيف سيتغيّر الدفع: لاحقًا سيدفع الناس تقريبًا بالبطاقة أو الهاتف فقط.' },
    { a: 'Anders als jetzt wird man online einkaufen.', d: ['Mir gefällt das Lied insgesamt sehr gut, besonders der Refrain.', 'Es wäre toll, wenn es mehr Parks gäbe.', 'Das Lied ist nichts Besonderes.'], s: 'Heute gehen viele Leute noch in den Supermarkt. Sie sagen, dass das in Zukunft nicht mehr so ist.', sa: 'اليوم ما زال كثير من الناس يذهبون إلى السوبرماركت. تقول إنّ هذا لن يكون كذلك في المستقبل.' },
    { a: 'Es wäre toll, wenn es mehr Parks gäbe.', d: ['Es wird wahrscheinlich mehr Elektroautos geben.', 'Ich finde das Lied toll.', 'Der Text ist gut verständlich.'], s: 'In Ihrer Stadt gibt es kaum Grünflächen. Sie äußern einen Wunsch.', sa: 'في مدينتك لا توجد مساحات خضراء تقريبًا. تعبّر عن أمنية.' },
    { a: 'Ich würde mir wünschen, dass die Menschen mehr miteinander sprechen.', d: ['Möglicherweise fahren die Busse ohne Fahrer.', 'Ich finde den Text langweilig.', 'Der Text ist in Ordnung.'], s: 'In Ihrem Haus grüßen sich die Nachbarn kaum. Sie sagen, was Sie sich wünschen.', sa: 'في بيتك لا يكاد الجيران يحيّون بعضهم. تقول ما تتمنّاه.' },
    { a: 'Ich finde das Lied toll.', d: ['Ich mag das Lied überhaupt nicht.', 'Das Lied ist nichts Besonderes.', 'Es wird wahrscheinlich mehr Elektroautos geben.'], s: 'Ein Freund spielt Ihnen ein Lied vor. Es gefällt Ihnen sehr gut.', sa: 'صديق يُسمعك أغنية. تعجبك جدًّا.' },
    { a: 'Der Text ist gut verständlich.', d: ['Der Text ist schwer verständlich.', 'Der Text ist in Ordnung.', 'Ich kann mir vorstellen, dass wir mehr von zu Hause aus arbeiten.'], s: 'Die Lehrerin fragt, ob Sie den Liedtext verstanden haben. Sie haben alles ohne Probleme verstanden.', sa: 'المعلّمة تسأل إن كنت فهمت نصّ الأغنية. فهمت كل شيء بدون مشاكل.' },
    { a: 'Ich finde das Lied ganz okay.', d: ['Ich finde das Lied toll.', 'Ich mag das Lied überhaupt nicht.', 'Es wäre toll, wenn es mehr Parks gäbe.'], s: 'Das Lied ist nicht schlecht, aber auch nicht super. Sie bewerten es neutral.', sa: 'الأغنية ليست سيّئة، لكنّها ليست رائعة أيضًا. تقيّمها بشكل محايد.' },
    { a: 'Das Lied ist nichts Besonderes.', d: ['Mir gefällt das Lied insgesamt sehr gut, besonders der Refrain.', 'Ich finde das Lied toll.', 'Möglicherweise fahren die Busse ohne Fahrer.'], s: 'Ihre Freundin ist begeistert von einem Lied. Sie finden es ganz normal, wie viele andere Lieder.', sa: 'صديقتك متحمّسة لأغنية. أنت تجدها عادية تمامًا، مثل أغانٍ كثيرة أخرى.' },
    { a: 'Ich finde den Text langweilig.', d: ['Der Text ist gut verständlich.', 'Ich finde das Lied toll.', 'Es soll mehr Fahrradwege geben.'], s: 'Im Kurs lesen Sie einen Text. Er ist nicht interessant für Sie.', sa: 'في الدورة تقرأ نصًّا. ليس مثيرًا للاهتمام بالنسبة لك.' },
    { a: 'Der Text ist schwer verständlich.', d: ['Der Text ist gut verständlich.', 'Ich finde das Lied ganz okay.', 'Im Vergleich zu heute werden die Städte größer sein.'], s: 'Sie haben den Liedtext dreimal gehört und verstehen ihn immer noch kaum.', sa: 'سمعت نصّ الأغنية ثلاث مرّات وما زلت لا تكاد تفهمه.' },
    { a: 'Ich mag das Lied überhaupt nicht.', d: ['Ich finde das Lied toll.', 'Das Lied ist nichts Besonderes.', 'Ich würde mir wünschen, dass die Menschen mehr miteinander sprechen.'], s: 'Im Radio läuft ein Lied, das Sie schrecklich finden. Ihr Freund möchte es lauter machen.', sa: 'في الراديو تُذاع أغنية تجدها فظيعة. صديقك يريد رفع الصوت.' },
    { a: 'Es soll mehr Fahrradwege geben.', d: ['Ich finde das Lied ganz okay.', 'Der Text ist schwer verständlich.', 'Anders als jetzt wird man online einkaufen.'], s: 'Bei einer Bürgerversammlung sagen Sie, was es in der Stadt der Zukunft geben soll. Sie fahren gern Rad.', sa: 'في اجتماع للمواطنين تقول ما يجب أن يوجد في مدينة المستقبل. أنت تحبّ ركوب الدرّاجة.' }
  ],

  /* Lückentexte für die Kapitelprüfung */
  texte: [
    {
      titel: 'Die Stadt der Zukunft', titelAr: 'مدينة المستقبل',
      text: 'Experten gehen davon aus, dass im Jahr 2050 zwei Drittel der Menschen in Städten leben (1:werden).\nDie Prognose (2:lautet): Es wird mehr Elektroautos und weniger Abgase geben.\nViele Menschen werden im (3:Homeoffice) arbeiten.\nDer Strom für die Häuser kommt von (4:Solarzellen) auf dem Dach.\nDamit das Leben nicht so (5:anonym) ist, soll es Treffpunkte geben, an denen sich die Nachbarn (6:begegnen).',
      bank: ['anonym', 'begegnen', 'Flöte', 'Homeoffice', 'lautet', 'Löwe', 'Solarzellen', 'werden']
    },
    {
      titel: 'Mein Vorsatz', titelAr: 'عزمي',
      text: 'An (1:Silvester) habe ich einen guten Vorsatz gefasst: Ich möchte mehr Sport machen.\nIch habe mir (2:vorgenommen), zweimal pro Woche ins (3:Hallenbad) zu gehen.\nLetztes Jahr ist es mir nicht (4:gelungen), weil ich immer eine (5:Ausrede) hatte.\nAber dieses Jahr wird alles anders!',
      bank: ['Ausrede', 'Elefant', 'gelungen', 'Hallenbad', 'Silvester', 'vorgenommen']
    }
  ]
};
