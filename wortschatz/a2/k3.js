/* Wortschatztrainer – Netzwerk neu A2, Kapitel 3 „Immer online?“
   Quellen: Übungsbuch Lernwortschatz S. 40–41 + Kursbuch „kurz und klar“ S. 37.
   Schwerpunkt Sprechen: 5 Rollenspiele (gespraeche), 15 Sprechkarten (fragen), Dialoge.
   Buch: „das Start-Up“ – heute üblich: das Start-up (Duden).
   t: n = Nomen, v = Verb, x = Wort, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe (nie Ablenker füreinander) */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['a2-3'] = {
  kurs: 'a2', k: 3, titel: 'Immer online?', quelle: 'Lernwortschatz (ÜB S. 40–41) · kurz und klar (KB S. 37)',
  gruppen: [
    { de: 'Medien und Geräte', ar: 'الوسائط والأجهزة' },
    { de: 'Aktivitäten mit Medien', ar: 'أنشطة بالوسائط' },
    { de: 'Dinge vergleichen', ar: 'مقارنة الأشياء' },
    { de: 'über Arbeit sprechen', ar: 'الحديث عن العمل' },
    { de: 'Meinung äußern', ar: 'التعبير عن الرأي' },
    { de: 'Kino und Filme', ar: 'السينما والأفلام' },
    { de: 'Redemittel: die eigene Meinung ausdrücken, über Filme sprechen', ar: 'تعبيرات: التعبير عن الرأي والحديث عن الأفلام' },
    { de: 'andere wichtige Wörter und Wendungen', ar: 'كلمات وعبارات مهمة أخرى' }
  ],
  w: [
    // 0 Medien und Geräte
    { g: 0, t: 'n', de: 'das E-Book', pl: 'die E-Books', ar: 'الكتاب الإلكترونيّ', s: 'Ein {E-Book} ist ein Buch, aber nicht aus Papier.', sa: 'الكتاب الإلكترونيّ كتاب، لكنّه ليس من ورق.' },
    { g: 0, t: 'n', de: 'der E-Book-Reader', pl: 'die E-Book-Reader', sg: 'geraet', ar: 'قارئ الكتب الإلكترونية', s: 'Auf meinem {E-Book-Reader} habe ich 200 Bücher.', sa: 'على قارئ الكتب الإلكترونية عندي 200 كتاب.' },
    { g: 0, t: 'n', de: 'der Laptop', pl: 'die Laptops', sg: 'geraet', ar: 'الحاسوب المحمول (اللابتوب)', s: 'Ich schreibe meine Hausarbeit auf dem {Laptop}.', sa: 'أكتب بحثي على اللابتوب.' },
    { g: 0, t: 'n', de: 'das Radio', pl: 'die Radios', ar: 'الراديو', s: 'Im Auto höre ich die Nachrichten im {Radio}.', sa: 'في السيارة أسمع الأخبار في الراديو.' },
    { g: 0, t: 'n', de: 'das Smartphone', pl: 'die Smartphones', sg: 'geraet', ar: 'الهاتف الذكيّ', s: 'Mit meinem {Smartphone} kann ich telefonieren und fotografieren.', sa: 'بهاتفي الذكيّ أستطيع أن أتّصل وأصوّر.' },
    { g: 0, t: 'n', de: 'die Spielekonsole', pl: 'die Spielekonsolen', ar: 'جهاز ألعاب الفيديو', s: 'Die Kinder spielen am Wochenende mit der {Spielekonsole}.', sa: 'الأطفال يلعبون في نهاية الأسبوع بجهاز ألعاب الفيديو.' },
    { g: 0, t: 'n', de: 'das Tablet', pl: 'die Tablets', sg: 'geraet', ar: 'الجهاز اللوحيّ (التابلت)', s: 'Das {Tablet} hat keine Tastatur, man tippt auf den Bildschirm.', sa: 'التابلت ليس له لوحة مفاتيح، بل يكتب المرء على الشاشة.' },
    { g: 0, t: 'n', de: 'der Bildschirm', pl: 'die Bildschirme', ar: 'الشاشة', s: 'Der {Bildschirm} ist zu dunkel. Ich sehe nichts.', sa: 'الشاشة مظلمة جدًّا. لا أرى شيئًا.' },
    { g: 0, t: 'n', de: 'die Tastatur', pl: 'die Tastaturen', ar: 'لوحة المفاتيح', s: 'Auf meiner arabischen {Tastatur} gibt es kein „ß“.', sa: 'على لوحة مفاتيحي العربية لا يوجد حرف «ß».' },
    { g: 0, t: 'n', de: 'die Maus', pl: 'die Mäuse', ar: 'الفأرة (الماوس)', s: 'Mit der {Maus} klicke ich auf den Link.', sa: 'بالماوس أنقر على الرابط.' },
    { g: 0, t: 'n', de: 'das Kabel', pl: 'die Kabel', ar: 'الكابل (السلك)', s: 'Mein Handy ist leer. Hast du ein {Kabel} für mich?', sa: 'بطارية هاتفي فارغة. هل عندك كابل لي؟' },
    { g: 0, t: 'n', de: 'der Lautsprecher', pl: 'die Lautsprecher', ar: 'مكبّر الصوت (السمّاعة)', s: 'Die Musik kommt aus dem {Lautsprecher}.', sa: 'الموسيقى تخرج من مكبّر الصوت.' },
    { g: 0, t: 'n', de: 'die Webseite', pl: 'die Webseiten', ar: 'الموقع الإلكترونيّ', s: 'Auf der {Webseite} der Schule stehen alle Termine.', sa: 'على الموقع الإلكترونيّ للمدرسة توجد كل المواعيد.' },
    { g: 0, t: 'n', de: 'der Link', pl: 'die Links', ar: 'الرابط', s: 'Ich schicke dir den {Link} zum Video.', sa: 'أرسل لك رابط الفيديو.' },
    { g: 0, t: 'n', de: 'der Kontakt', pl: 'die Kontakte', ar: 'جهة الاتصال', s: 'In meinem Handy habe ich 300 {Kontakte}.', sa: 'في هاتفي عندي 300 جهة اتصال.' },
    { g: 0, t: 'w', de: 'in Kontakt bleiben', ar: 'يبقى على تواصل', s: 'Über WhatsApp {bleibe} ich mit meiner Familie in Kontakt.', sa: 'عبر واتساب أبقى على تواصل مع عائلتي.' },

    // 1 Aktivitäten mit Medien
    { g: 1, t: 'w', de: 'an sein', ar: 'يكون مُشغَّلًا', s: 'Mein Handy ist immer {an}, auch in der Nacht.', sa: 'هاتفي مُشغَّل دائمًا، حتى في الليل.' },
    { g: 1, t: 'v', de: 'anklicken', f: 'an|klicken, hat angeklickt', ar: 'ينقر على', s: 'Bitte {klicken} Sie den Link {an}.', sa: 'من فضلك انقر على الرابط.' },
    { g: 1, t: 'v', de: 'tippen', f: 'hat getippt', ar: 'يكتب على لوحة المفاتيح', s: 'Auf dem Smartphone {tippe} ich sehr schnell.', sa: 'على الهاتف الذكيّ أكتب بسرعة كبيرة.', konj: { ich: 'tippe', du: 'tippst', er: 'tippt', Sie: 'tippen' } },
    { g: 1, t: 'v', de: 'checken', f: 'hat gecheckt', ar: 'يتفقّد', s: 'Jeden Morgen {checke} ich zuerst meine Mails.', sa: 'كل صباح أتفقّد بريدي أوّلًا.', konj: { ich: 'checke', du: 'checkst', er: 'checkt', Sie: 'checken' } },
    { g: 1, t: 'v', de: 'downloaden', f: 'hat downgeloadet', sg: 'laden', ar: 'يحمّل من الإنترنت', s: 'Die App ist kostenlos. Ich {downloade} sie sofort.', sa: 'التطبيق مجّانيّ. سأحمّله فورًا.', konj: { ich: 'downloade', du: 'downloadest', er: 'downloadet', Sie: 'downloaden' } },
    { g: 1, t: 'v', de: 'herunterladen', f: 'herunter|laden, er lädt herunter, hat heruntergeladen', sg: 'laden', ar: 'يُنزِّل (ملفًّا)', s: 'Ich {lade} das Formular von der Webseite {herunter}.', sa: 'أُنزِّل الاستمارة من الموقع.' },
    { g: 1, t: 'v', de: 'hochladen', f: 'hoch|laden, er lädt hoch, hat hochgeladen', ar: 'يرفع (ملفًّا)', s: 'Ich {lade} mein Video auf YouTube {hoch}.', sa: 'أرفع الفيديو الخاصّ بي على يوتيوب.' },
    { g: 1, t: 'v', de: 'kopieren', f: 'hat kopiert', ar: 'ينسخ', s: 'Ich {kopiere} den Text und schicke ihn dir.', sa: 'أنسخ النصّ وأرسله لك.', konj: { ich: 'kopiere', du: 'kopierst', er: 'kopiert', Sie: 'kopieren' } },
    { g: 1, t: 'v', de: 'löschen', f: 'hat gelöscht', ar: 'يحذف', s: 'Das Foto ist nicht schön. Ich {lösche} es.', sa: 'الصورة ليست جميلة. سأحذفها.', konj: { ich: 'lösche', du: 'löschst', er: 'löscht', Sie: 'löschen' } },
    { g: 1, t: 'v', de: 'mailen', f: 'hat gemailt', sg: 'senden', ar: 'يرسل بالبريد الإلكترونيّ', s: 'Ich {maile} dir die Dokumente heute Abend.', sa: 'سأرسل لك المستندات بالبريد الإلكترونيّ الليلة.', konj: { ich: 'maile', du: 'mailst', er: 'mailt', Sie: 'mailen' } },
    { g: 1, t: 'v', de: 'senden', f: 'hat gesendet', sg: 'senden', ar: 'يرسل', s: 'Schreib die Nachricht fertig und {sende} sie dann!', sa: 'أكمل كتابة الرسالة ثمّ أرسلها!', konj: { ich: 'sende', du: 'sendest', er: 'sendet', Sie: 'senden' } },
    { g: 1, t: 'v', de: 'weiterleiten', f: 'weiter|leiten, hat weitergeleitet', sg: 'senden', ar: 'يعيد توجيه (رسالة)', s: 'Ich {leite} die Mail an meinen Chef {weiter}.', sa: 'أعيد توجيه الرسالة إلى مديري.' },
    { g: 1, t: 'v', de: 'bloggen', f: 'hat gebloggt', ar: 'يكتب في مدوّنة', s: 'Meine Schwester {bloggt} über Reisen und Essen.', sa: 'أختي تكتب في مدوّنة عن السفر والأكل.', konj: { ich: 'blogge', du: 'bloggst', er: 'bloggt', Sie: 'bloggen' } },
    { g: 1, t: 'n', de: 'der Blogbeitrag', pl: 'die Blogbeiträge', ar: 'منشور المدوّنة', s: 'Ihr neuer {Blogbeitrag} hat schon 500 Kommentare.', sa: 'منشورها الجديد في المدوّنة عليه 500 تعليق بالفعل.' },
    { g: 1, t: 'v', de: 'chatten', f: 'hat gechattet', ar: 'يدردش كتابةً', s: 'Abends {chatte} ich mit meinen Freunden in Ägypten.', sa: 'في المساء أدردش مع أصدقائي في مصر.', konj: { ich: 'chatte', du: 'chattest', er: 'chattet', Sie: 'chatten' } },
    { g: 1, t: 'v', de: 'posten', f: 'hat gepostet', ar: 'ينشر (على الإنترنت)', s: 'Er {postet} jeden Tag ein Foto auf Instagram.', sa: 'ينشر كل يوم صورة على إنستغرام.', konj: { ich: 'poste', du: 'postest', er: 'postet', Sie: 'posten' } },
    { g: 1, t: 'w', de: 'Fotos teilen', ar: 'يشارك الصور', s: 'Ich {teile} meine Fotos nur mit meiner Familie.', sa: 'أشارك صوري مع عائلتي فقط.' },

    // 2 Dinge vergleichen
    { g: 2, t: 'n', de: 'der Vergleich', pl: 'die Vergleiche', ar: 'المقارنة', s: 'Im {Vergleich} zum Laptop ist das Tablet sehr leicht.', sa: 'مقارنةً باللابتوب، التابلت خفيف جدًّا.' },
    { g: 2, t: 'x', de: 'leicht', f: 'leichter, am leichtesten', ar: 'خفيف', s: 'Das Tablet wiegt nur 400 Gramm. Es ist sehr {leicht}.', sa: 'التابلت يزن 400 غرام فقط. إنّه خفيف جدًّا.' },
    { g: 2, t: 'x', de: 'als', f: 'Komparativ + als', ar: 'من (في المقارنة: أكبر من …)', s: 'Das Tablet ist leichter {als} der Laptop.', sa: 'التابلت أخفّ من اللابتوب.' },
    { g: 2, t: 'x', de: 'wie', f: '(genau)so / nicht so + Adjektiv + wie', ar: 'مثل (في المقارنة)', s: 'Der Laptop ist nicht so leicht {wie} das Tablet.', sa: 'اللابتوب ليس خفيفًا مثل التابلت.' },
    { g: 2, t: 'x', de: 'genauso', ar: 'بالقدر نفسه', s: 'Der Laptop ist {genauso} praktisch wie das Tablet.', sa: 'اللابتوب عمليّ بالقدر نفسه مثل التابلت.' },

    // 3 über Arbeit sprechen
    { g: 3, t: 'n', de: 'das Start-up', pl: 'die Start-ups', ar: 'الشركة الناشئة', s: 'Mein Freund arbeitet in einem kleinen {Start-up} in Berlin.', sa: 'صديقي يعمل في شركة ناشئة صغيرة في برلين.' },
    { g: 3, t: 'v', de: 'gründen', f: 'hat gegründet', ar: 'يؤسّس', s: 'Zwei Studenten {gründen} zusammen eine Firma.', sa: 'طالبان يؤسّسان شركة معًا.', konj: { ich: 'gründe', du: 'gründest', er: 'gründet', Sie: 'gründen' } },
    { g: 3, t: 'w', de: 'ein Start-up gründen', ar: 'يؤسّس شركة ناشئة' },
    { g: 3, t: 'n', de: 'der Studierende', pl: 'die Studierenden', f: 'die Studierende · ein Studierender', ar: 'الدارس الجامعيّ', s: 'Viele {Studierende} jobben neben dem Studium.', sa: 'كثير من الطلاب الجامعيين يعملون بجانب الدراسة.' },
    { g: 3, t: 'v', de: 'entwickeln', f: 'hat entwickelt', ar: 'يطوّر', s: 'Die Firma {entwickelt} eine App für Deutschlerner.', sa: 'الشركة تطوّر تطبيقًا لمتعلّمي الألمانية.', konj: { ich: 'entwickle', du: 'entwickelst', er: 'entwickelt', Sie: 'entwickeln' } },
    { g: 3, t: 'v', de: 'programmieren', f: 'hat programmiert', ar: 'يبرمج', s: 'Für eine App muss man gut {programmieren} können.', sa: 'لصنع تطبيق يجب أن يجيد المرء البرمجة.', konj: { ich: 'programmiere', du: 'programmierst', er: 'programmiert', Sie: 'programmieren' } },

    // 4 Meinung äußern
    { g: 4, t: 'n', de: 'die Umfrage', pl: 'die Umfragen', ar: 'الاستطلاع', s: 'In einer {Umfrage} haben wir 100 Leute nach ihrem Handy gefragt.', sa: 'في استطلاع سألنا 100 شخص عن هواتفهم.' },
    { g: 4, t: 'v', de: 'kommentieren', f: 'hat kommentiert', ar: 'يعلّق (على)', s: 'Viele Leute {kommentieren} meine Fotos.', sa: 'كثير من الناس يعلّقون على صوري.', konj: { ich: 'kommentiere', du: 'kommentierst', er: 'kommentiert', Sie: 'kommentieren' } },
    { g: 4, t: 'v', de: 'meinen', f: 'hat gemeint', ar: 'يرى (يعتقد)', s: 'Ich {meine}, dass Kinder kein Smartphone brauchen.', sa: 'أرى أنّ الأطفال لا يحتاجون إلى هاتف ذكيّ.', konj: { ich: 'meine', du: 'meinst', er: 'meint', Sie: 'meinen' } },
    { g: 4, t: 'v', de: 'mitteilen', f: 'mit|teilen, hat mitgeteilt', ar: 'يُبلغ', s: 'Bitte {teilen} Sie uns Ihre neue Adresse {mit}.', sa: 'من فضلك أبلغنا بعنوانك الجديد.' },
    { g: 4, t: 'x', de: 'kritisch', ar: 'ناقد (بعين ناقدة)', s: 'Sie ist sehr {kritisch} und glaubt nicht alles im Internet.', sa: 'هي ناقدة جدًّا ولا تصدّق كل ما في الإنترنت.' },
    { g: 4, t: 'x', de: 'blöd', ar: 'سخيف', s: 'Ich habe meinen Schlüssel vergessen. Wie {blöd}!', sa: 'نسيت مفتاحي. يا للسخافة!' },
    { g: 4, t: 'x', de: 'peinlich', ar: 'محرج', s: 'Ich habe meine Lehrerin „Mama“ genannt. Das war so {peinlich}!', sa: 'ناديت معلّمتي «ماما». كان ذلك محرجًا جدًّا!' },
    { g: 4, t: 'x', de: 'privat', ar: 'خاصّ (شخصيّ)', s: 'Das ist meine Sache. Das ist {privat}.', sa: 'هذا شأني. هذا أمر خاصّ.' },
    { g: 4, t: 'x', de: 'dass', f: 'Nebensatz: Verb am Ende', ar: 'أنّ', s: 'Ich finde, {dass} das Internet sehr nützlich ist.', sa: 'أرى أنّ الإنترنت مفيد جدًّا.' },

    // 5 Kino und Filme
    { g: 5, t: 'n', de: 'der Actionfilm', pl: 'die Actionfilme', sg: 'film', ar: 'فيلم الحركة (الأكشن)', s: 'In einem {Actionfilm} gibt es viele schnelle Autos und Kämpfe.', sa: 'في فيلم الأكشن توجد سيارات سريعة ومعارك كثيرة.' },
    { g: 5, t: 'n', de: 'der Fantasy-Film', pl: 'die Fantasy-Filme', sg: 'film', ar: 'فيلم الخيال', s: 'In einem {Fantasy-Film} gibt es Drachen und Zauberer.', sa: 'في فيلم الخيال توجد تنانين وسحرة.' },
    { g: 5, t: 'n', de: 'die Komödie', pl: 'die Komödien', sg: 'film', ar: 'الكوميديا', s: 'Bei einer {Komödie} lachen die Leute viel.', sa: 'في الكوميديا يضحك الناس كثيرًا.' },
    { g: 5, t: 'n', de: 'der Krimi', pl: 'die Krimis', sg: 'film', ar: 'الفيلم البوليسيّ', s: 'Im {Krimi} sucht die Polizei einen Dieb.', sa: 'في الفيلم البوليسيّ تبحث الشرطة عن لصّ.' },
    { g: 5, t: 'n', de: 'der Liebesfilm', pl: 'die Liebesfilme', sg: 'film', ar: 'الفيلم الرومانسيّ', s: 'In einem {Liebesfilm} finden zwei Menschen ihre große Liebe.', sa: 'في الفيلم الرومانسيّ يجد شخصان حبّهما الكبير.' },
    { g: 5, t: 'n', de: 'der Thriller', pl: 'die Thriller', sg: 'film', ar: 'فيلم الإثارة', s: 'Der {Thriller} war so spannend, dass ich danach nicht schlafen konnte.', sa: 'فيلم الإثارة كان مشوّقًا جدًّا لدرجة أنّي لم أستطع النوم بعده.' },
    { g: 5, t: 'n', de: 'die Filmmusik', f: 'nur Singular', ar: 'موسيقى الفيلم', s: 'Die {Filmmusik} war wunderschön. Ich höre sie jeden Tag.', sa: 'موسيقى الفيلم كانت رائعة الجمال. أسمعها كل يوم.' },
    { g: 5, t: 'n', de: 'die Handlung', pl: 'die Handlungen', ar: 'الأحداث (حبكة القصّة)', s: 'Die {Handlung} vom Film war spannend, aber kompliziert.', sa: 'أحداث الفيلم كانت مشوّقة، لكنّها معقّدة.' },
    { g: 5, t: 'n', de: 'der Trailer', pl: 'die Trailer', ar: 'الإعلان الترويجيّ للفيلم', s: 'Im Internet habe ich den {Trailer} gesehen. Jetzt will ich den Film sehen.', sa: 'شاهدت الإعلان الترويجيّ على الإنترنت. الآن أريد أن أشاهد الفيلم.' },
    { g: 5, t: 'n', de: 'die Hauptperson', pl: 'die Hauptpersonen', ar: 'الشخصية الرئيسية', s: 'Die {Hauptperson} im Film ist ein junger Arzt.', sa: 'الشخصية الرئيسية في الفيلم طبيب شابّ.' },
    { g: 5, t: 'n', de: 'das Talent', pl: 'die Talente', ar: 'الموهبة', s: 'Sie singt wunderbar. Sie hat viel {Talent}.', sa: 'هي تغنّي بشكل رائع. عندها موهبة كبيرة.' },
    { g: 5, t: 'n', de: 'der Humor', f: 'nur Singular', ar: 'روح الدعابة', s: 'Mein Vater lacht gern und macht viele Witze. Er hat viel {Humor}.', sa: 'أبي يحبّ الضحك ويقول نكتًا كثيرة. عنده روح دعابة كبيرة.' },
    { g: 5, t: 'n', de: 'der Witz', pl: 'die Witze', ar: 'النكتة', s: 'Erzähl mir einen {Witz}! Ich möchte lachen.', sa: 'احكِ لي نكتة! أريد أن أضحك.' },
    { g: 5, t: 'v', de: 'spielen', f: 'der Film spielt in …, hat gespielt', ar: 'تدور أحداثه (في مكان)', s: 'Der Film {spielt} in Berlin.', sa: 'تدور أحداث الفيلم في برلين.' },
    { g: 5, t: 'x', de: 'einfach', f: 'Der Film war einfach toll.', ar: 'ببساطة (حقًّا)', s: 'Ich habe zwei Stunden gelacht. Der Film war {einfach} toll!', sa: 'ضحكت ساعتين. الفيلم كان ببساطة رائعًا!' },
    { g: 5, t: 'x', de: 'logisch', ar: 'منطقيّ', s: 'Warum macht die Hauptperson das? Das ist nicht {logisch}.', sa: 'لماذا تفعل الشخصية الرئيسية ذلك؟ هذا غير منطقيّ.' },
    { g: 5, t: 'x', de: 'real', ar: 'واقعيّ (حقيقيّ)', s: 'Die Geschichte ist nicht erfunden, sie ist {real}.', sa: 'القصّة ليست مُختلَقة، إنّها حقيقية.' },

    // 6 Redemittel (KB „kurz und klar“)
    { g: 6, t: 'w', de: 'Ich finde es wichtig, dass man Kontakt mit Freunden hat.', ar: 'أجد من المهمّ أن يكون المرء على تواصل مع أصدقائه.' },
    { g: 6, t: 'w', de: 'Ich bin froh, dass ich jeden Tag mit meiner Familie sprechen kann.', ar: 'أنا سعيد لأنّي أستطيع التحدّث مع عائلتي كل يوم.' },
    { g: 6, t: 'w', de: 'Ich mag es nicht, dass man immer online sein muss.', ar: 'لا أحبّ أن يكون على المرء أن يكون متّصلًا بالإنترنت دائمًا.' },
    { g: 6, t: 'w', de: 'Worum geht es im Film?', ar: 'عمّ يدور الفيلم؟' },
    { g: 6, t: 'w', de: 'Der Film erzählt die Geschichte von zwei Freunden.', ar: 'الفيلم يحكي قصّة صديقين.' },
    { g: 6, t: 'w', de: 'Die Geschichte spielt in Kairo.', ar: 'تدور القصّة في القاهرة.' },
    { g: 6, t: 'w', de: 'Der Film hat mir sehr gut gefallen.', ar: 'أعجبني الفيلم جدًّا.' },
    { g: 6, t: 'w', de: 'Die Filmmusik war sehr gut.', ar: 'موسيقى الفيلم كانت جيدة جدًّا.' },
    { g: 6, t: 'w', de: 'Der Film hat mir überhaupt nicht gefallen.', ar: 'لم يعجبني الفيلم إطلاقًا.' },
    { g: 6, t: 'w', de: 'Die Handlung ist nicht logisch.', ar: 'الأحداث غير منطقية.' },
    { g: 6, t: 'w', de: 'Der Film ist ein bisschen langweilig.', ar: 'الفيلم مملّ قليلًا.' },
    { g: 6, t: 'w', de: 'Die Schauspieler haben nicht gut gespielt.', ar: 'الممثّلون لم يمثّلوا جيدًا.' },
    { g: 6, t: 'w', de: 'Das Ende hat mir nicht so gut gefallen.', ar: 'النهاية لم تعجبني كثيرًا.' },

    // 7 andere wichtige Wörter und Wendungen
    { g: 7, t: 'v', de: 'ausprobieren', f: 'aus|probieren, hat ausprobiert', ar: 'يجرّب', s: 'Ich {probiere} die neue App heute {aus}.', sa: 'سأجرّب التطبيق الجديد اليوم.' },
    { g: 7, t: 'v', de: 'gewinnen', f: 'er gewinnt, hat gewonnen', ar: 'يفوز', s: 'Wer {gewinnt} heute das Spiel?', sa: 'من يفوز بالمباراة اليوم؟', konj: { ich: 'gewinne', du: 'gewinnst', er: 'gewinnt', Sie: 'gewinnen' } },
    { g: 7, t: 'v', de: 'lachen', f: 'hat gelacht', ar: 'يضحك', s: 'Die Komödie ist so lustig. Alle {lachen}.', sa: 'الكوميديا مضحكة جدًّا. الكلّ يضحك.', konj: { ich: 'lache', du: 'lachst', er: 'lacht', Sie: 'lachen' } },
    { g: 7, t: 'v', de: 'weinen', f: 'hat geweint', ar: 'يبكي', s: 'Das Ende war so traurig. Ich habe {geweint}.', sa: 'النهاية كانت حزينة جدًّا. لقد بكيت.', konj: { ich: 'weine', du: 'weinst', er: 'weint', Sie: 'weinen' } },
    { g: 7, t: 'v', de: 'flüstern', f: 'hat geflüstert', ar: 'يهمس', s: 'Im Kino sprechen wir nicht laut. Wir {flüstern}.', sa: 'في السينما لا نتكلّم بصوت عالٍ. نحن نهمس.', konj: { ich: 'flüstere', du: 'flüsterst', er: 'flüstert', Sie: 'flüstern' } },
    { g: 7, t: 'x', de: 'dumm', f: 'dümmer, am dümmsten', ar: 'غبيّ', s: 'Es gibt keine {dummen} Fragen.', sa: 'لا توجد أسئلة غبية.' },
    { g: 7, t: 'x', de: 'fröhlich', ar: 'مَرِح', s: 'Das Kind lacht und singt den ganzen Tag. Es ist sehr {fröhlich}.', sa: 'الطفل يضحك ويغنّي طوال اليوم. إنّه مرح جدًّا.' },
    { g: 7, t: 'x', de: 'nah', f: 'näher, am nächsten', ar: 'قريب', s: 'Der Supermarkt ist ganz {nah}. Wir können zu Fuß gehen.', sa: 'السوبرماركت قريب جدًّا. يمكننا أن نمشي.' },
    { g: 7, t: 'x', de: 'schwierig', ar: 'صعب', s: 'Die Aufgabe ist sehr {schwierig}. Ich verstehe sie nicht.', sa: 'المهمّة صعبة جدًّا. لا أفهمها.' },
    { g: 7, t: 'x', de: 'still', ar: 'هادئ (صامت)', s: 'Seid bitte {still}, das Baby schläft.', sa: 'اهدأوا من فضلكم، الطفل نائم.' },
    { g: 7, t: 'x', de: 'vorsichtig', ar: 'حذِر', s: 'Sei {vorsichtig} im Internet und gib keine Passwörter weiter!', sa: 'كن حذرًا على الإنترنت ولا تعطِ كلمات المرور لأحد!' },
    { g: 7, t: 'n', de: 'der Enkel', pl: 'die Enkel', sg: 'enkel', ar: 'الحفيد', s: 'Opa spielt mit seinem {Enkel} im Park.', sa: 'الجدّ يلعب مع حفيده في الحديقة.' },
    { g: 7, t: 'n', de: 'die Enkelin', pl: 'die Enkelinnen', sg: 'enkel', ar: 'الحفيدة', s: 'Oma ruft jeden Sonntag ihre {Enkelin} an.', sa: 'الجدّة تتّصل بحفيدتها كل أحد.' },
    { g: 7, t: 'n', de: 'die Freundschaft', pl: 'die Freundschaften', ar: 'الصداقة', s: 'Unsere {Freundschaft} hat in der ersten Klasse begonnen.', sa: 'صداقتنا بدأت في الصف الأول.' },
    { g: 7, t: 'n', de: 'die Kindheit', f: 'nur Singular', ar: 'الطفولة', s: 'In meiner {Kindheit} habe ich auf dem Land gelebt.', sa: 'في طفولتي عشت في الريف.' },
    { g: 7, t: 'n', de: 'das Schicksal', pl: 'die Schicksale', ar: 'القدر (المصير)', s: 'Der Film erzählt das schwere {Schicksal} einer armen Familie.', sa: 'الفيلم يحكي المصير الصعب لعائلة فقيرة.' },
    { g: 7, t: 'n', de: 'die Sorge', pl: 'die Sorgen', f: 'Sorgen haben / sich Sorgen machen', ar: 'القلق (الهمّ)', s: 'Meine Mutter macht sich immer {Sorgen} um mich.', sa: 'أمّي تقلق عليّ دائمًا.' },
    { g: 7, t: 'v', de: 'sterben', f: 'er stirbt, ist gestorben', ar: 'يموت', s: 'Am Ende vom Film {stirbt} die Hauptperson.', sa: 'في نهاية الفيلم تموت الشخصية الرئيسية.', konj: { ich: 'sterbe', du: 'stirbst', er: 'stirbt', Sie: 'sterben' } },
    { g: 7, t: 'x', de: 'tot', ar: 'ميّت', s: 'Die Blume ist {tot}. Sie hatte kein Wasser.', sa: 'الزهرة ميّتة. لم يكن عندها ماء.' },
    { g: 7, t: 'n', de: 'das Tier', pl: 'die Tiere', ar: 'الحيوان', s: 'Im Zoo gibt es viele {Tiere}.', sa: 'في حديقة الحيوان توجد حيوانات كثيرة.' },
    { g: 7, t: 'x', de: 'manche', f: 'mancher, manches', ar: 'بعض', s: '{Manche} Filme sind zu lang.', sa: 'بعض الأفلام طويلة جدًّا.' },
    { g: 7, t: 'x', de: 'mehrmals', ar: 'عدّة مرّات', s: 'Der Film ist so gut, ich habe ihn {mehrmals} gesehen.', sa: 'الفيلم جيد جدًّا، شاهدته عدّة مرّات.' },
    { g: 7, t: 'x', de: 'plötzlich', ar: 'فجأة', s: 'Mitten im Film ging {plötzlich} das Licht aus.', sa: 'في منتصف الفيلم انطفأ النور فجأة.' },
    { g: 7, t: 'x', de: 'überhaupt', f: 'überhaupt nicht', ar: 'إطلاقًا', s: 'Der Film war langweilig. Er hat mir {überhaupt} nicht gefallen.', sa: 'الفيلم كان مملًّا. لم يعجبني إطلاقًا.' },
    { g: 7, t: 'x', de: 'unbedingt', ar: 'حتمًا (بالتأكيد)', s: 'Der Film ist super! Du musst ihn {unbedingt} sehen.', sa: 'الفيلم رائع! يجب أن تشاهده حتمًا.' },
    { g: 7, t: 'x', de: 'zuletzt', ar: 'آخر مرّة', s: 'Wann warst du {zuletzt} im Kino?', sa: 'متى ذهبت إلى السينما آخر مرّة؟' }
  ],

  /* Redemittel „kurz und klar“ (KB S. 37): Frage → passende Reaktion. k = Thema (Reaktionen mit anderem k sind falsch) */
  dialog: [
    { k: 'medien', q: 'Wie oft checkst du deine Mails?', qa: 'كم مرّة تتفقّد بريدك الإلكترونيّ؟', r: 'Zweimal am Tag, morgens und abends.', ra: 'مرّتين في اليوم، صباحًا ومساءً.' },
    { k: 'medien', q: 'Ist dein Handy in der Nacht an?', qa: 'هل هاتفك مُشغَّل في الليل؟', r: 'Nein, in der Nacht mache ich es aus.', ra: 'لا، في الليل أُطفئه.' },
    { k: 'medien', q: 'Postest du oft Fotos?', qa: 'هل تنشر صورًا كثيرًا؟', r: 'Nein, ich teile meine Fotos nur mit meiner Familie.', ra: 'لا، أشارك صوري مع عائلتي فقط.' },
    { k: 'medien', q: 'Kannst du mir den Link schicken?', qa: 'هل يمكنك أن ترسل لي الرابط؟', r: 'Klar, ich schicke ihn dir gleich per WhatsApp.', ra: 'طبعًا، سأرسله لك حالًا عبر واتساب.' },
    { k: 'medien', q: 'Wie bleibst du mit deiner Familie in Kontakt?', qa: 'كيف تبقى على تواصل مع عائلتك؟', r: 'Wir chatten jeden Tag und telefonieren am Wochenende per Video.', ra: 'ندردش كل يوم ونتّصل بالفيديو في نهاية الأسبوع.' },
    { k: 'meinung', q: 'Wie findest du soziale Medien?', qa: 'ما رأيك في وسائل التواصل الاجتماعيّ؟', r: 'Ich finde es gut, dass ich mit meiner Familie in Kontakt bleiben kann.', ra: 'أجد من الجيد أنّي أستطيع البقاء على تواصل مع عائلتي.' },
    { k: 'meinung', q: 'Sollen Kinder schon ein Smartphone haben?', qa: 'هل يجب أن يكون للأطفال هاتف ذكيّ؟', r: 'Ich glaube nicht, dass Kinder ein Smartphone brauchen.', ra: 'لا أعتقد أنّ الأطفال يحتاجون إلى هاتف ذكيّ.' },
    { k: 'meinung', q: 'Was stört dich am Internet?', qa: 'ما الذي يزعجك في الإنترنت؟', r: 'Ich mag es nicht, dass man immer online sein muss.', ra: 'لا أحبّ أن يكون على المرء أن يكون متّصلًا دائمًا.' },
    { k: 'meinung', q: 'Bist du gern online?', qa: 'هل تحبّ أن تكون على الإنترنت؟', r: 'Ja, ich bin froh, dass ich alles schnell finden kann.', ra: 'نعم، أنا سعيد لأنّي أستطيع أن أجد كل شيء بسرعة.' },
    { k: 'medien', q: 'Darf man im Internet alles posten?', qa: 'هل يجوز للمرء أن ينشر كل شيء على الإنترنت؟', r: 'Nein, ich finde, dass man vorsichtig sein muss.', ra: 'لا، أرى أنّه يجب على المرء أن يكون حذرًا.' },
    { k: 'vergleich', q: 'Was ist leichter, ein Tablet oder ein Laptop?', qa: 'أيّهما أخفّ، التابلت أم اللابتوب؟', r: 'Das Tablet ist leichter als der Laptop.', ra: 'التابلت أخفّ من اللابتوب.' },
    { k: 'vergleich', q: 'Ist das neue Handy teurer als das alte?', qa: 'هل الهاتف الجديد أغلى من القديم؟', r: 'Nein, es ist genauso teuer wie das alte.', ra: 'لا، هو بنفس سعر القديم.' },
    { k: 'vergleich', q: 'Welches Smartphone ist am billigsten?', qa: 'أيّ هاتف ذكيّ هو الأرخص؟', r: 'Das kleine hier. Es kostet nur 99 Euro.', ra: 'الصغير هنا. ثمنه 99 يورو فقط.' },
    { k: 'vergleich', q: 'Liest du lieber E-Books oder Bücher aus Papier?', qa: 'هل تفضّل قراءة الكتب الإلكترونية أم الكتب الورقية؟', r: 'Ich lese lieber Bücher aus Papier.', ra: 'أفضّل قراءة الكتب الورقية.' },
    { k: 'vergleich', q: 'Wer ist größer, du oder dein Bruder?', qa: 'من أطول، أنت أم أخوك؟', r: 'Mein Bruder ist ein bisschen größer als ich.', ra: 'أخي أطول منّي قليلًا.' },
    { k: 'film', q: 'Worum geht es im Film?', qa: 'عمّ يدور الفيلم؟', r: 'Es geht um eine Familie in Kairo.', ra: 'يدور حول عائلة في القاهرة.' },
    { k: 'film', q: 'Wo spielt die Geschichte?', qa: 'أين تدور القصّة؟', r: 'Die Geschichte spielt in Berlin.', ra: 'تدور القصّة في برلين.' },
    { k: 'film', q: 'Wer ist die Hauptperson?', qa: 'من الشخصية الرئيسية؟', r: 'Die Hauptperson ist ein junger Arzt.', ra: 'الشخصية الرئيسية طبيب شابّ.' },
    { k: 'film', q: 'Wie hat dir der Film gefallen?', qa: 'كيف أعجبك الفيلم؟', r: 'Er hat mir sehr gut gefallen. Die Schauspieler waren super.', ra: 'أعجبني جدًّا. الممثّلون كانوا رائعين.' },
    { k: 'film', q: 'Was für Filme siehst du gern?', qa: 'أيّ نوع من الأفلام تحبّ أن تشاهد؟', r: 'Am liebsten Komödien, weil ich gern lache.', ra: 'أكثر شيء الكوميديا، لأنّي أحبّ الضحك.' },
    { k: 'film', q: 'Warum hat dir der Film nicht gefallen?', qa: 'لماذا لم يعجبك الفيلم؟', r: 'Die Handlung war nicht logisch und das Ende war langweilig.', ra: 'الأحداث لم تكن منطقية والنهاية كانت مملّة.' }
  ],
  dialogThemen: {
    medien: ['über Medien sprechen', 'الحديث عن الوسائط'],
    meinung: ['die eigene Meinung ausdrücken (dass-Sätze)', 'التعبير عن الرأي (جمل dass)'],
    vergleich: ['vergleichen: Komparativ und Superlativ', 'المقارنة: صيغة التفضيل'],
    film: ['über Filme sprechen', 'الحديث عن الأفلام']
  },

  /* Rollenspiele: Sie spielen B. d = zwei Sätze, die an dieser Stelle NICHT passen */
  gespraeche: [
    {
      titel: 'Im Elektronikgeschäft: Tablet oder Laptop?', titelAr: 'في محلّ الإلكترونيات: تابلت أم لابتوب؟', a: 'Verkäufer', b: 'Sie',
      sit: 'Sie brauchen ein neues Gerät für den Deutschkurs. Sie sind im Elektronikgeschäft und sprechen mit dem Verkäufer.', sitAr: 'تحتاج إلى جهاز جديد لدورة الألمانية. أنت في محلّ إلكترونيات وتتحدّث مع البائع.',
      zeilen: [
        { p: 'a', de: 'Guten Tag! Kann ich Ihnen helfen?', ar: 'نهارك سعيد! هل يمكنني مساعدتك؟' },
        { p: 'b', de: 'Ja, gern. Ich suche ein Gerät für meinen Deutschkurs.', ar: 'نعم، من فضلك. أبحث عن جهاز لدورة الألمانية.', d: ['Ja, ich möchte einen Liebesfilm sehen.', 'Nein, ich habe meinen Schlüssel vergessen.'] },
        { p: 'a', de: 'Möchten Sie lieber ein Tablet oder einen Laptop?', ar: 'هل تفضّل تابلت أم لابتوب؟' },
        { p: 'b', de: 'Ich weiß es nicht. Was ist praktischer?', ar: 'لا أعرف. أيّهما أكثر عمليّة؟', d: ['Ich finde den Krimi spannender.', 'Am liebsten esse ich Fisch.'] },
        { p: 'a', de: 'Das Tablet ist leichter als der Laptop. Aber mit dem Laptop können Sie besser schreiben, er hat eine Tastatur.', ar: 'التابلت أخفّ من اللابتوب. لكن باللابتوب تستطيع أن تكتب بشكل أفضل، فله لوحة مفاتيح.' },
        { p: 'b', de: 'Ich muss viele Texte schreiben. Dann nehme ich lieber einen Laptop.', ar: 'يجب أن أكتب نصوصًا كثيرة. إذن أفضّل أن آخذ لابتوب.', d: ['Ich muss viel lachen. Dann sehe ich eine Komödie.', 'Ich bin froh, dass meine Oma kommt.'] },
        { p: 'a', de: 'Dieser hier kostet 499 Euro, der da 650 Euro.', ar: 'هذا هنا ثمنه 499 يورو، وذاك ثمنه 650 يورو.' },
        { p: 'b', de: 'Ist der billige genauso gut wie der teure?', ar: 'هل الرخيص جيد مثل الغالي؟', d: ['Ist der Film genauso lang wie der Trailer?', 'Ist das Kabel im Kino?'] },
        { p: 'a', de: 'Für den Kurs ist er genauso gut. Der teure ist nur ein bisschen schneller.', ar: 'للدورة هو جيد بالقدر نفسه. الغالي فقط أسرع قليلًا.' },
        { p: 'b', de: 'Gut, dann nehme ich den billigen. Ist ein Kabel dabei?', ar: 'جيد، إذن آخذ الرخيص. هل الكابل معه؟', d: ['Gut, dann lösche ich das Foto.', 'Gut, dann gewinnt mein Team.'] },
        { p: 'a', de: 'Ja, natürlich. Sie können an der Kasse zahlen.', ar: 'نعم، طبعًا. يمكنك الدفع عند الصندوق.' }
      ]
    },
    {
      titel: 'Gehen wir ins Kino?', titelAr: 'هل نذهب إلى السينما؟', a: 'Nora', b: 'Sie',
      sit: 'Ihre Freundin Nora möchte am Freitag mit Ihnen ins Kino gehen. Sie suchen zusammen einen Film aus.', sitAr: 'صديقتك نورا تريد أن تذهب معك إلى السينما يوم الجمعة. تختاران فيلمًا معًا.',
      zeilen: [
        { p: 'a', de: 'Hast du Lust, am Freitag ins Kino zu gehen?', ar: 'هل عندك رغبة أن نذهب إلى السينما يوم الجمعة؟' },
        { p: 'b', de: 'Ja, gern! Was läuft denn gerade?', ar: 'نعم، بكل سرور! ما الذي يُعرض الآن؟', d: ['Ja, ich checke jeden Morgen meine Mails.', 'Nein, das Tablet ist zu teuer.'] },
        { p: 'a', de: 'Es gibt einen neuen Thriller und eine Komödie. Was siehst du lieber?', ar: 'يوجد فيلم إثارة جديد وكوميديا. أيّهما تفضّل؟' },
        { p: 'b', de: 'Lieber die Komödie. Thriller finde ich zu spannend.', ar: 'أفضّل الكوميديا. أفلام الإثارة أجدها مشوّقة أكثر من اللازم.', d: ['Lieber den Laptop. Er hat eine Tastatur.', 'Lieber am Montag. Da habe ich Zeit.'] },
        { p: 'a', de: 'Okay. Worum geht es in der Komödie, weißt du das?', ar: 'حسنًا. هل تعرف عمّ تدور الكوميديا؟' },
        { p: 'b', de: 'Ja, ich habe den Trailer gesehen. Es geht um eine verrückte Hochzeit.', ar: 'نعم، شاهدت الإعلان الترويجيّ. تدور حول فرح مجنون.', d: ['Ja, ich habe das Video hochgeladen.', 'Es geht mir gut, danke.'] },
        { p: 'a', de: 'Klingt lustig! Der Film beginnt um 20 Uhr. Treffen wir uns um halb acht vor dem Kino?', ar: 'يبدو مضحكًا! الفيلم يبدأ الساعة الثامنة مساءً. هل نلتقي الساعة السابعة والنصف أمام السينما؟' },
        { p: 'b', de: 'Einverstanden. Kaufst du die Tickets online?', ar: 'موافق. هل تشترين التذاكر عبر الإنترنت؟', d: ['Einverstanden. Ich lösche die App.', 'Das stimmt nicht. Ich bin 30.'] },
        { p: 'a', de: 'Ja, mache ich. Ich schicke dir dann den Link.', ar: 'نعم، سأفعل. سأرسل لك الرابط بعد ذلك.' },
        { p: 'b', de: 'Super, danke! Bis Freitag!', ar: 'رائع، شكرًا! إلى اللقاء يوم الجمعة!', d: ['Gute Besserung!', 'Herzlich willkommen!'] }
      ]
    },
    {
      titel: 'Wie war der Film?', titelAr: 'كيف كان الفيلم؟', a: 'Tim', b: 'Sie',
      sit: 'Sie waren am Wochenende im Kino. Ihr Kollege Tim fragt Sie am Montag nach dem Film.', sitAr: 'كنت في السينما في نهاية الأسبوع. زميلك تيم يسألك يوم الاثنين عن الفيلم.',
      zeilen: [
        { p: 'a', de: 'Du warst doch am Samstag im Kino. Welchen Film hast du gesehen?', ar: 'كنت في السينما يوم السبت، أليس كذلك؟ أيّ فيلم شاهدت؟' },
        { p: 'b', de: 'Einen ägyptischen Film. Er heißt „Der Weg nach Hause“.', ar: 'فيلمًا مصريًّا. اسمه «الطريق إلى البيت».', d: ['Einen Laptop mit Tastatur.', 'Ich war am Samstag beim Arzt.'] },
        { p: 'a', de: 'Ach, interessant! Worum geht es?', ar: 'آه، مثير للاهتمام! عمّ يدور؟' },
        { p: 'b', de: 'Der Film erzählt die Geschichte von zwei Freunden. Sie fahren von Kairo nach Assuan.', ar: 'الفيلم يحكي قصّة صديقين. يسافران من القاهرة إلى أسوان.', d: ['Mein Handy ist immer an.', 'Ich finde das Tablet leichter.'] },
        { p: 'a', de: 'Und? Hat er dir gefallen?', ar: 'وماذا؟ هل أعجبك؟' },
        { p: 'b', de: 'Ja, sehr! Die Schauspieler haben toll gespielt, und die Filmmusik war wunderschön.', ar: 'نعم، جدًّا! الممثّلون مثّلوا بشكل رائع، وموسيقى الفيلم كانت جميلة جدًّا.', d: ['Ja, ich habe den Link weitergeleitet.', 'Nein, die Mail ist privat.'] },
        { p: 'a', de: 'Gab es auch etwas, was dir nicht gefallen hat?', ar: 'هل كان هناك شيء لم يعجبك أيضًا؟' },
        { p: 'b', de: 'Das Ende hat mir nicht so gut gefallen. Es war ein bisschen traurig.', ar: 'النهاية لم تعجبني كثيرًا. كانت حزينة قليلًا.', d: ['Das Kabel war zu kurz.', 'Die Maus ist kaputt.'] },
        { p: 'a', de: 'Soll ich den Film auch sehen?', ar: 'هل يجب أن أشاهد الفيلم أنا أيضًا؟' },
        { p: 'b', de: 'Ja, unbedingt! Ich glaube, dass er dir gefällt.', ar: 'نعم، حتمًا! أعتقد أنّه سيعجبك.', d: ['Nein, ich habe kein Smartphone.', 'Ja, ich bin Rentner.'] }
      ]
    },
    {
      titel: 'Kinder und Handys', titelAr: 'الأطفال والهواتف', a: 'Frau Schulz', b: 'Sie',
      sit: 'Ihre Nachbarin Frau Schulz fragt Sie: Soll ihr Sohn (9 Jahre) ein Smartphone bekommen? Sagen Sie Ihre Meinung.', sitAr: 'جارتك السيدة شولتس تسألك: هل يجب أن يحصل ابنها (9 سنوات) على هاتف ذكيّ؟ قل رأيك.',
      zeilen: [
        { p: 'a', de: 'Mein Sohn möchte unbedingt ein Smartphone. Alle in seiner Klasse haben eins. Was meinen Sie?', ar: 'ابني يريد هاتفًا ذكيًّا بأيّ ثمن. كل من في فصله عندهم واحد. ما رأيك؟' },
        { p: 'b', de: 'Ich glaube nicht, dass ein Kind mit neun Jahren ein Smartphone braucht.', ar: 'لا أعتقد أنّ طفلًا في التاسعة يحتاج إلى هاتف ذكيّ.', d: ['Ich glaube, dass der Film in Berlin spielt.', 'Ich finde, dass die Komödie lustig ist.'] },
        { p: 'a', de: 'Warum nicht? Dann kann er mich immer anrufen.', ar: 'لماذا لا؟ عندها يستطيع أن يتّصل بي دائمًا.' },
        { p: 'b', de: 'Das stimmt. Aber ich finde es nicht gut, dass Kinder so viel online sind.', ar: 'هذا صحيح. لكنّي لا أجد من الجيد أن يكون الأطفال على الإنترنت كثيرًا.', d: ['Das stimmt. Mein Laptop ist schneller.', 'Das stimmt. Ich habe zwei Enkel.'] },
        { p: 'a', de: 'Hm. Was machen Sie mit Ihrer Tochter?', ar: 'همم. ماذا تفعل مع ابنتك؟' },
        { p: 'b', de: 'Sie hat ein einfaches Handy. Damit kann sie nur telefonieren und Nachrichten schreiben.', ar: 'عندها هاتف بسيط. تستطيع به فقط أن تتّصل وتكتب رسائل.', d: ['Sie bloggt über Reisen und Essen.', 'Sie hat das Video gelöscht.'] },
        { p: 'a', de: 'Das ist eine gute Idee! Und später?', ar: 'هذه فكرة جيدة! وفيما بعد؟' },
        { p: 'b', de: 'Mit zwölf bekommt sie vielleicht ein Smartphone. Aber man muss vorsichtig sein.', ar: 'في سنّ الثانية عشرة ربما تحصل على هاتف ذكيّ. لكن يجب أن يكون المرء حذرًا.', d: ['Mit zwölf hat sie Abitur gemacht.', 'Mit zwölf ist sie gestorben.'] },
        { p: 'a', de: 'Danke für Ihre Meinung. Das hilft mir sehr.', ar: 'شكرًا على رأيك. هذا يساعدني كثيرًا.' },
        { p: 'b', de: 'Gern geschehen. Ich bin froh, dass ich helfen konnte.', ar: 'عفوًا. أنا سعيد لأنّي استطعت المساعدة.', d: ['Gern geschehen. Der Thriller war spannend.', 'Gute Reise!'] }
      ]
    },
    {
      titel: 'Hilfe mit dem Smartphone', titelAr: 'مساعدة في الهاتف الذكيّ', a: 'Herr Weber', b: 'Sie',
      sit: 'Ihr Nachbar Herr Weber ist Rentner. Er hat ein neues Smartphone und möchte Fotos an seine Enkelin schicken. Sie helfen ihm.', sitAr: 'جارك السيد فيبر متقاعد. عنده هاتف ذكيّ جديد ويريد أن يرسل صورًا إلى حفيدته. أنت تساعده.',
      zeilen: [
        { p: 'a', de: 'Entschuldigung, können Sie mir kurz helfen? Ich verstehe mein neues Handy nicht.', ar: 'عفوًا، هل يمكنك أن تساعدني قليلًا؟ لا أفهم هاتفي الجديد.' },
        { p: 'b', de: 'Ja, natürlich. Was möchten Sie machen?', ar: 'نعم، طبعًا. ماذا تريد أن تفعل؟', d: ['Ja, natürlich. Der Film war toll.', 'Nein, ich bin nicht verheiratet.'] },
        { p: 'a', de: 'Ich möchte meiner Enkelin Fotos schicken. Sie wohnt in Hamburg.', ar: 'أريد أن أرسل صورًا لحفيدتي. هي تسكن في هامبورغ.' },
        { p: 'b', de: 'Haben Sie WhatsApp? Dann geht das ganz einfach.', ar: 'هل عندك واتساب؟ عندها يكون الأمر بسيطًا جدًّا.', d: ['Haben Sie Humor? Dann lachen Sie viel.', 'Haben Sie Abitur? Dann können Sie studieren.'] },
        { p: 'a', de: 'Nein, ich glaube nicht.', ar: 'لا، لا أعتقد.' },
        { p: 'b', de: 'Kein Problem. Wir laden die App zusammen herunter.', ar: 'لا مشكلة. سنُنزّل التطبيق معًا.', d: ['Kein Problem. Wir gehen zusammen ins Kino.', 'Kein Problem. Ich bin Studierender.'] },
        { p: 'a', de: 'So, jetzt ist die App da. Und wie schicke ich die Fotos?', ar: 'هكذا، الآن التطبيق موجود. وكيف أرسل الصور؟' },
        { p: 'b', de: 'Sie klicken hier unten das Foto an und tippen dann auf „Senden“.', ar: 'تنقر هنا في الأسفل على الصورة ثمّ تضغط على «إرسال».', d: ['Sie lachen und weinen im Kino.', 'Sie flüstern in der Bibliothek.'] },
        { p: 'a', de: 'Ah, das ist ja ganz leicht! Vielen Dank, Sie sind sehr nett.', ar: 'آه، هذا سهل جدًّا! شكرًا جزيلًا، أنت لطيف جدًّا.' },
        { p: 'b', de: 'Gern geschehen! Jetzt können Sie mit Ihrer Enkelin in Kontakt bleiben.', ar: 'عفوًا! الآن يمكنك أن تبقى على تواصل مع حفيدتك.', d: ['Gern geschehen! Der Krimi beginnt um acht.', 'Gern geschehen! Die Suppe ist zu salzig.'] }
      ]
    }
  ],

  /* Sprechkarten (wie Goethe A2 Sprechen Teil 1): Stichwort → Frage → Musterantwort */
  fragen: [
    { stich: 'Handy?', q: 'Wie lange bist du jeden Tag am Handy?', qa: 'كم من الوقت تقضي على الهاتف كل يوم؟', a: 'Ungefähr drei Stunden. Ich chatte viel mit meiner Familie.', aa: 'حوالي ثلاث ساعات. أدردش كثيرًا مع عائلتي.' },
    { stich: 'Internet?', q: 'Wofür benutzt du das Internet?', qa: 'لماذا تستخدم الإنترنت؟', a: 'Ich lese Nachrichten, lerne Deutsch und sehe Videos.', aa: 'أقرأ الأخبار وأتعلّم الألمانية وأشاهد الفيديوهات.' },
    { stich: 'Soziale Medien?', q: 'Welche sozialen Medien benutzt du?', qa: 'أيّ وسائل تواصل اجتماعيّ تستخدم؟', a: 'Ich benutze WhatsApp und Facebook, aber kein TikTok.', aa: 'أستخدم واتساب وفيسبوك، لكن ليس تيك توك.' },
    { stich: 'Fotos?', q: 'Postest du oft Fotos?', qa: 'هل تنشر صورًا كثيرًا؟', a: 'Nein, ich finde, dass Fotos privat sind. Ich teile sie nur mit Freunden.', aa: 'لا، أرى أنّ الصور شيء خاصّ. أشاركها مع الأصدقاء فقط.' },
    { stich: 'Mails?', q: 'Wie oft checkst du deine Mails?', qa: 'كم مرّة تتفقّد بريدك الإلكترونيّ؟', a: 'Jeden Morgen, bevor ich zur Arbeit gehe.', aa: 'كل صباح، قبل أن أذهب إلى العمل.' },
    { stich: 'Computer?', q: 'Hast du einen Computer oder einen Laptop?', qa: 'هل عندك كمبيوتر أم لابتوب؟', a: 'Ich habe einen Laptop, weil er leichter ist.', aa: 'عندي لابتوب، لأنّه أخفّ.' },
    { stich: 'Apps?', q: 'Welche App benutzt du am meisten?', qa: 'أيّ تطبيق تستخدمه أكثر شيء؟', a: 'Am meisten benutze ich eine App zum Deutschlernen.', aa: 'أكثر شيء أستخدم تطبيقًا لتعلّم الألمانية.' },
    { stich: 'Kontakt Familie?', q: 'Wie bleibst du mit deiner Familie in Kontakt?', qa: 'كيف تبقى على تواصل مع عائلتك؟', a: 'Wir telefonieren jeden Freitag per Video.', aa: 'نتّصل بالفيديو كل يوم جمعة.' },
    { stich: 'Ohne Handy?', q: 'Kannst du einen Tag ohne Handy leben?', qa: 'هل تستطيع أن تعيش يومًا بدون هاتف؟', a: 'Ehrlich gesagt nein. Ich brauche es für die Arbeit.', aa: 'بصراحة لا. أحتاجه للعمل.' },
    { stich: 'Kino?', q: 'Wann warst du zuletzt im Kino?', qa: 'متى كنت في السينما آخر مرّة؟', a: 'Vor zwei Wochen. Ich habe eine Komödie gesehen.', aa: 'منذ أسبوعين. شاهدت كوميديا.' },
    { stich: 'Lieblingsfilm?', q: 'Was ist dein Lieblingsfilm?', qa: 'ما فيلمك المفضّل؟', a: 'Mein Lieblingsfilm ist ein ägyptischer Film. Die Geschichte spielt in Alexandria.', aa: 'فيلمي المفضّل فيلم مصريّ. تدور القصّة في الإسكندرية.' },
    { stich: 'Filme?', q: 'Was für Filme siehst du gern?', qa: 'أيّ نوع من الأفلام تحبّ أن تشاهد؟', a: 'Ich sehe gern Krimis, aber keine Thriller. Die sind mir zu spannend.', aa: 'أحبّ مشاهدة الأفلام البوليسية، لكن ليس أفلام الإثارة. إنّها مشوّقة أكثر من اللازم بالنسبة لي.' },
    { stich: 'Fernsehen?', q: 'Siehst du viel fern?', qa: 'هل تشاهد التلفزيون كثيرًا؟', a: 'Nein, ich sehe lieber Filme auf dem Tablet.', aa: 'لا، أفضّل مشاهدة الأفلام على التابلت.' },
    { stich: 'Bücher?', q: 'Liest du lieber E-Books oder Bücher?', qa: 'هل تفضّل قراءة الكتب الإلكترونية أم الكتب الورقية؟', a: 'Ich lese lieber Bücher aus Papier. Das ist besser für die Augen.', aa: 'أفضّل قراءة الكتب الورقية. هذا أفضل للعينين.' },
    { stich: 'Spiele?', q: 'Spielst du Computerspiele?', qa: 'هل تلعب ألعاب الكمبيوتر؟', a: 'Manchmal spiele ich mit meinem Sohn an der Spielekonsole.', aa: 'أحيانًا ألعب مع ابني على جهاز ألعاب الفيديو.' }
  ],

  /* Situationen für die Kapitelprüfung: a = richtige Wendung (= Eintrag in w), d = 3 Ablenker, die in der Situation NICHT passen */
  sit: [
    { a: 'Ich finde es wichtig, dass man Kontakt mit Freunden hat.', d: ['Die Handlung ist nicht logisch.', 'Worum geht es im Film?', 'Die Geschichte spielt in Kairo.'], s: 'In einer Umfrage fragt man Sie: „Warum benutzen Sie soziale Medien?“ Freundschaften sind Ihnen sehr wichtig.', sa: 'في استطلاع يسألونك: لماذا تستخدم وسائل التواصل؟ والصداقات مهمّة جدًّا بالنسبة لك.' },
    { a: 'Ich bin froh, dass ich jeden Tag mit meiner Familie sprechen kann.', d: ['Der Film ist ein bisschen langweilig.', 'Die Filmmusik war sehr gut.', 'Worum geht es im Film?'], s: 'Ihre Familie lebt in Ägypten. Dank Videoanrufen sehen Sie sie jeden Tag. Sie sind glücklich darüber.', sa: 'عائلتك تعيش في مصر. بفضل مكالمات الفيديو تراها كل يوم، وأنت سعيد بذلك.' },
    { a: 'Ich mag es nicht, dass man immer online sein muss.', d: ['Der Film hat mir sehr gut gefallen.', 'Die Geschichte spielt in Kairo.', 'Ich bin froh, dass ich jeden Tag mit meiner Familie sprechen kann.'], s: 'Ihr Chef schreibt Ihnen auch am Sonntag Nachrichten. Das stört Sie.', sa: 'مديرك يكتب لك رسائل حتى يوم الأحد، وهذا يزعجك.' },
    { a: 'Worum geht es im Film?', d: ['Der Film hat mir überhaupt nicht gefallen.', 'Die Filmmusik war sehr gut.', 'Das Ende hat mir nicht so gut gefallen.'], s: 'Ihre Freundin möchte einen Film sehen. Sie möchten wissen, was die Geschichte ist.', sa: 'صديقتك تريد مشاهدة فيلم. وأنت تريد أن تعرف ما قصّته.' },
    { a: 'Der Film erzählt die Geschichte von zwei Freunden.', d: ['Worum geht es im Film?', 'Ich mag es nicht, dass man immer online sein muss.', 'Die Schauspieler haben nicht gut gespielt.'], s: 'Ihr Kollege fragt: „Worum geht es im Film?“ Im Film reisen Karim und Ali zusammen.', sa: 'زميلك يسأل: عمّ يدور الفيلم؟ وفي الفيلم يسافر كريم وعلي معًا.' },
    { a: 'Die Geschichte spielt in Kairo.', d: ['Die Filmmusik war sehr gut.', 'Der Film ist ein bisschen langweilig.', 'Worum geht es im Film?'], s: 'Jemand fragt: „Wo spielt der Film?“ Der Film zeigt die Stadt am Nil mit den Pyramiden.', sa: 'شخص يسأل: أين تدور أحداث الفيلم؟ والفيلم يُظهر المدينة على النيل مع الأهرامات.' },
    { a: 'Der Film hat mir sehr gut gefallen.', d: ['Der Film hat mir überhaupt nicht gefallen.', 'Der Film ist ein bisschen langweilig.', 'Die Handlung ist nicht logisch.'], s: 'Sie waren im Kino. Alles war super. Ihre Freundin fragt: „Und, wie war es?“', sa: 'كنت في السينما وكان كل شيء رائعًا. صديقتك تسأل: وكيف كان؟' },
    { a: 'Die Filmmusik war sehr gut.', d: ['Die Schauspieler haben nicht gut gespielt.', 'Die Handlung ist nicht logisch.', 'Worum geht es im Film?'], s: 'Nach dem Film singen Sie immer noch die Lieder aus dem Film. Was sagen Sie?', sa: 'بعد الفيلم ما زلت تغنّي أغاني الفيلم. ماذا تقول؟' },
    { a: 'Der Film hat mir überhaupt nicht gefallen.', d: ['Der Film hat mir sehr gut gefallen.', 'Die Filmmusik war sehr gut.', 'Ich bin froh, dass ich jeden Tag mit meiner Familie sprechen kann.'], s: 'Der Film war schlecht. Sie wollten nach 20 Minuten nach Hause gehen.', sa: 'الفيلم كان سيئًا. أردت أن تعود إلى البيت بعد 20 دقيقة.' },
    { a: 'Die Handlung ist nicht logisch.', d: ['Die Filmmusik war sehr gut.', 'Der Film hat mir sehr gut gefallen.', 'Die Geschichte spielt in Kairo.'], s: 'Im Film passieren Dinge ohne Grund. Sie verstehen die Geschichte nicht.', sa: 'في الفيلم تحدث أشياء بدون سبب. لا تفهم القصّة.' },
    { a: 'Der Film ist ein bisschen langweilig.', d: ['Der Film hat mir sehr gut gefallen.', 'Die Filmmusik war sehr gut.', 'Worum geht es im Film?'], s: 'Im Film passiert nicht viel. Sie sind fast eingeschlafen.', sa: 'في الفيلم لا يحدث الكثير. كدت أن تنام.' },
    { a: 'Die Schauspieler haben nicht gut gespielt.', d: ['Die Filmmusik war sehr gut.', 'Der Film hat mir sehr gut gefallen.', 'Die Geschichte spielt in Kairo.'], s: 'Die Geschichte war gut, aber die Personen im Film waren nicht natürlich. Was sagen Sie über die Schauspieler?', sa: 'القصّة كانت جيدة، لكن الشخصيات في الفيلم لم تكن طبيعية. ماذا تقول عن الممثّلين؟' },
    { a: 'Das Ende hat mir nicht so gut gefallen.', d: ['Der Film hat mir überhaupt nicht gefallen.', 'Worum geht es im Film?', 'Die Filmmusik war sehr gut.'], s: 'Der Film war gut, aber am Schluss stirbt die Hauptperson. Das finden Sie schade.', sa: 'الفيلم كان جيدًا، لكن في الختام تموت الشخصية الرئيسية. وأنت تجد ذلك مؤسفًا.' }
  ],

  /* Lückentexte für die Kapitelprüfung: (n:Lösung) im Text, bank = Auswahl für alle Lücken (jedes Wort passt nur an EINE Stelle) */
  texte: [
    {
      titel: 'Mein Tag online', titelAr: 'يومي على الإنترنت',
      text: 'Morgens (1:checke) ich zuerst meine Mails. Mein Handy ist immer an.\nIn der Pause (2:chatte) ich mit meiner Schwester in Kairo. Sie schickt mir oft einen (3:Link) zu einem lustigen Video.\nAbends sehe ich Filme auf dem Tablet. Es ist (4:leichter) als mein Laptop.\nIch (5:poste) nicht viele Fotos, weil ich finde, (6:dass) Fotos privat sind.',
      bank: ['chatte', 'checke', 'dass', 'Humor', 'leichter', 'Link', 'poste', 'tot']
    },
    {
      titel: 'Ein toller Film', titelAr: 'فيلم رائع',
      text: 'Gestern war ich im Kino. Der Film war eine (1:Komödie). Die (2:Hauptperson) ist eine junge Ärztin in Kairo.\nDie Geschichte war lustig und (3:logisch). Wir haben viel (4:gelacht).\nAuch die (5:Filmmusik) war sehr gut. Du musst den Film (6:unbedingt) sehen!',
      bank: ['Filmmusik', 'gelacht', 'Hauptperson', 'Kabel', 'Komödie', 'logisch', 'tippen', 'unbedingt']
    }
  ]
};
