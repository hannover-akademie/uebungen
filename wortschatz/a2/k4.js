/* Wortschatztrainer – Netzwerk neu A2, Kapitel 4 „Große und kleine Gefühle“
   Quellen: Übungsbuch Lernwortschatz S. 56–57 + Kursbuch „kurz und klar“ S. 53.
   Schwerpunkt Sprechen: 5 Rollenspiele (gespraeche), 15 Sprechkarten (fragen), Dialoge.
   Buch „tausend Dank“ steht hier als Redemittel „Tausend Dank für die Einladung!“; „Das darf doch nicht wahr sein!“ (KB) ohne „Entschuldige,“.
   t: n = Nomen, v = Verb, x = Wort, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe (nie Ablenker füreinander) */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['a2-4'] = {
  kurs: 'a2', k: 4, titel: 'Große und kleine Gefühle', quelle: 'Lernwortschatz (ÜB S. 56–57) · kurz und klar (KB S. 53)',
  gruppen: [
    { de: 'besondere Ereignisse', ar: 'مناسبات خاصّة' },
    { de: 'Glückwünsche ausdrücken und sich bedanken', ar: 'التهنئة والشكر' },
    { de: 'Gefühle', ar: 'المشاعر' },
    { de: 'Wie fühlen Sie sich?', ar: 'كيف تشعر؟' },
    { de: 'Redemittel: Glückwünsche, Freude, Bedauern, beruhigen', ar: 'تعبيرات: التهنئة والفرح والأسف والتهدئة' },
    { de: 'wichtige Verben', ar: 'أفعال مهمة' },
    { de: 'andere wichtige Wörter und Wendungen', ar: 'كلمات وعبارات مهمة أخرى' }
  ],
  w: [
    // 0 besondere Ereignisse
    { g: 0, t: 'n', de: 'die Geburt', pl: 'die Geburten', ar: 'الولادة', s: 'Herzlichen Glückwunsch zur {Geburt} von eurem Sohn!', sa: 'مبروك على ولادة ابنكما!' },
    { g: 0, t: 'v', de: 'schmücken', f: 'hat geschmückt', ar: 'يزيّن', s: 'Für die Party {schmücken} wir das Wohnzimmer mit Luftballons.', sa: 'للحفلة نزيّن غرفة المعيشة بالبالونات.', konj: { ich: 'schmücke', du: 'schmückst', er: 'schmückt', Sie: 'schmücken' } },
    { g: 0, t: 'n', de: 'die Geburtstagsparty', pl: 'die Geburtstagspartys', ar: 'حفلة عيد الميلاد', s: 'Zu meiner {Geburtstagsparty} kommen zwanzig Gäste.', sa: 'إلى حفلة عيد ميلادي يأتي عشرون ضيفًا.' },
    { g: 0, t: 'n', de: 'der Schultag', pl: 'die Schultage', ar: 'اليوم الدراسيّ', s: 'Der erste {Schultag} ist für Kinder sehr aufregend.', sa: 'اليوم الدراسيّ الأول مثير جدًّا للأطفال.' },
    { g: 0, t: 'n', de: 'der Führerschein', pl: 'die Führerscheine', ar: 'رخصة القيادة', s: 'Ohne {Führerschein} darf man nicht Auto fahren.', sa: 'بدون رخصة قيادة لا يجوز للمرء أن يقود سيارة.' },
    { g: 0, t: 'n', de: 'die Führerscheinprüfung', pl: 'die Führerscheinprüfungen', ar: 'امتحان رخصة القيادة', s: 'Morgen habe ich die {Führerscheinprüfung}. Hoffentlich fahre ich gut!', sa: 'غدًا عندي امتحان رخصة القيادة. أتمنّى أن أقود جيدًا!' },
    { g: 0, t: 'v', de: 'bestehen', f: 'er besteht, hat bestanden', ar: 'ينجح (في امتحان)', s: 'Ich habe die Prüfung {bestanden}! Jetzt habe ich den Führerschein.', sa: 'نجحت في الامتحان! الآن عندي رخصة القيادة.', konj: { ich: 'bestehe', du: 'bestehst', er: 'besteht', Sie: 'bestehen' } },
    { g: 0, t: 'n', de: 'der Club', pl: 'die Clubs', ar: 'النادي الليليّ (للرقص والموسيقى)', s: 'Am Samstag tanzen wir bis drei Uhr im {Club}.', sa: 'يوم السبت نرقص حتى الثالثة في النادي.' },
    { g: 0, t: 'n', de: 'das Brautpaar', pl: 'die Brautpaare', ar: 'العروسان', s: 'Das {Brautpaar} tanzt zusammen den ersten Tanz.', sa: 'العروسان يرقصان معًا الرقصة الأولى.' },
    { g: 0, t: 'n', de: 'der Ring', pl: 'die Ringe', ar: 'الخاتم', s: 'Zur Hochzeit schenkt er ihr einen {Ring} aus Gold.', sa: 'في الفرح يهديها خاتمًا من ذهب.' },
    { g: 0, t: 'n', de: 'der Platz', pl: 'die Plätze', f: 'Erster Platz! = Ich habe gewonnen.', ar: 'المركز (في مسابقة)', s: 'Erster {Platz}! Ich habe gewonnen!', sa: 'المركز الأول! لقد فزت!' },
    { g: 0, t: 'n', de: 'der Sieg', pl: 'die Siege', ar: 'الفوز', s: 'Nach dem {Sieg} feiert die Mannschaft die ganze Nacht.', sa: 'بعد الفوز يحتفل الفريق طوال الليل.' },
    { g: 0, t: 'n', de: 'die Medaille', pl: 'die Medaillen', ar: 'الميدالية', s: 'Sie hat beim Schwimmen eine {Medaille} aus Gold gewonnen.', sa: 'فازت في السباحة بميدالية ذهبية.' },
    { g: 0, t: 'n', de: 'das Feuerwerk', pl: 'die Feuerwerke', ar: 'الألعاب النارية', s: 'An Silvester gibt es um Mitternacht ein großes {Feuerwerk}.', sa: 'في ليلة رأس السنة توجد عند منتصف الليل ألعاب نارية كبيرة.' },
    { g: 0, t: 'w', de: 'dabei sein', ar: 'يكون حاضرًا (مشاركًا)', s: 'Am Samstag feiern wir. Bist du auch {dabei}?', sa: 'يوم السبت نحتفل. هل ستكون معنا أيضًا؟' },

    // 1 Glückwünsche ausdrücken und sich bedanken
    { g: 1, t: 'n', de: 'die Glückwunschkarte', pl: 'die Glückwunschkarten', sg: 'karte', ar: 'بطاقة التهنئة', s: 'Ich schreibe meiner Kollegin eine {Glückwunschkarte} zur Hochzeit.', sa: 'أكتب لزميلتي بطاقة تهنئة بمناسبة زواجها.' },
    { g: 1, t: 'n', de: 'die Karte', pl: 'die Karten', sg: 'karte', ar: 'البطاقة', s: 'Was steht auf der {Karte}? Lies mal vor!', sa: 'ماذا مكتوب على البطاقة؟ اقرأها بصوت عالٍ!' },
    { g: 1, t: 'v', de: 'gratulieren', f: 'gratulieren (+ D.) zu …, hat gratuliert', ar: 'يهنّئ', s: 'Wir {gratulieren} euch herzlich zur Hochzeit.', sa: 'نهنّئكما من القلب بمناسبة الزواج.', konj: { ich: 'gratuliere', du: 'gratulierst', er: 'gratuliert', Sie: 'gratulieren' } },
    { g: 1, t: 'x', de: 'wie', f: 'Ausruf: Wie schön!', ar: 'ما أـ…! (للتعجّب)', s: '{Wie} schön, ihr heiratet!', sa: 'ما أجمل ذلك، ستتزوّجان!' },
    { g: 1, t: 'v', de: 'sich bedanken', f: 'sich bedanken für …, hat sich bedankt', ar: 'يشكر', s: 'Wir möchten uns für die schönen Geschenke {bedanken}.', sa: 'نودّ أن نشكركم على الهدايا الجميلة.', konj: { ich: 'bedanke', du: 'bedankst', er: 'bedankt', Sie: 'bedanken' } },
    { g: 1, t: 'n', de: 'die Absage', pl: 'die Absagen', ar: 'الاعتذار عن الحضور', s: 'Wir haben 50 Zusagen und nur drei {Absagen} bekommen.', sa: 'تلقّينا 50 موافقة على الحضور وثلاثة اعتذارات فقط.' },
    { g: 1, t: 'v', de: 'stehen', f: 'er steht, hat gestanden · Was steht auf der Karte?', ar: 'يكون مكتوبًا', s: 'Auf der Einladung {steht}: Die Feier beginnt um 18 Uhr.', sa: 'مكتوب في الدعوة: الحفل يبدأ الساعة السادسة مساءً.' },

    // 2 Gefühle
    { g: 2, t: 'n', de: 'das Gefühl', pl: 'die Gefühle', ar: 'الشعور', s: 'Ich habe ein gutes {Gefühl}: Die Prüfung war nicht schwer.', sa: 'عندي شعور جيد: الامتحان لم يكن صعبًا.' },
    { g: 2, t: 'n', de: 'die Emotion', pl: 'die Emotionen', ar: 'العاطفة (الانفعال)', s: 'Freude, Angst und Liebe sind starke {Emotionen}.', sa: 'الفرح والخوف والحبّ عواطف قويّة.' },
    { g: 2, t: 'w', de: 'Angst haben', f: 'Angst haben vor + D.', ar: 'يخاف', s: 'Mein Sohn {hat} Angst vor Hunden.', sa: 'ابني يخاف من الكلاب.' },
    { g: 2, t: 'w', de: 'keine Ahnung haben', ar: 'لا يعرف إطلاقًا', s: 'Wo ist mein Schlüssel? Ich habe keine {Ahnung}.', sa: 'أين مفتاحي؟ ليست عندي أيّ فكرة.' },
    { g: 2, t: 'n', de: 'die Laune', pl: 'die Launen', ar: 'المزاج', s: 'Ich habe heute schlechte {Laune}, weil ich nicht geschlafen habe.', sa: 'مزاجي سيّئ اليوم لأنّي لم أنم.' },
    { g: 2, t: 'n', de: 'die Liebe', f: 'nur Singular', ar: 'الحبّ', s: 'Sie haben sich im Urlaub kennengelernt. Es war {Liebe} auf den ersten Blick.', sa: 'تعارفا في الإجازة. كان حبًّا من النظرة الأولى.' },
    { g: 2, t: 'v', de: 'sich wohlfühlen', f: 'sich wohl|fühlen, hat sich wohlgefühlt', ar: 'يشعر بالارتياح', s: 'In meiner neuen Wohnung {fühle} ich mich sehr {wohl}.', sa: 'أشعر بارتياح كبير في شقّتي الجديدة.' },
    { g: 2, t: 'n', de: 'die Freude', pl: 'die Freuden', ar: 'الفرح', s: 'Sie hat die Prüfung bestanden und vor {Freude} geweint.', sa: 'نجحت في الامتحان وبكت من الفرح.' },
    { g: 2, t: 'v', de: 'sich ärgern', f: 'sich ärgern über + A., hat sich geärgert', ar: 'ينزعج (يغتاظ)', s: 'Ich {ärgere} mich über meinen Bruder. Er hat mein Handy genommen.', sa: 'أنا منزعج من أخي. لقد أخذ هاتفي.', konj: { ich: 'ärgere', du: 'ärgerst', er: 'ärgert', Sie: 'ärgern' } },
    { g: 2, t: 'v', de: 'sich streiten', f: 'er streitet sich, hat sich gestritten', ar: 'يتشاجر', s: 'Die Kinder {streiten} sich um das Spielzeug.', sa: 'الأطفال يتشاجرون على اللعبة.', konj: { ich: 'streite', du: 'streitest', er: 'streitet', Sie: 'streiten' } },
    { g: 2, t: 'n', de: 'das Bedauern', f: 'nur Singular', ar: 'الأسف', s: 'Mit großem {Bedauern} müssen wir das Fest absagen.', sa: 'بأسف كبير يجب أن نلغي الاحتفال.' },
    { g: 2, t: 'v', de: 'beruhigen', f: 'hat beruhigt', ar: 'يهدّئ', s: 'Das Baby weint. Die Mutter {beruhigt} es.', sa: 'الطفل يبكي. الأمّ تهدّئه.', konj: { ich: 'beruhige', du: 'beruhigst', er: 'beruhigt', Sie: 'beruhigen' } },
    { g: 2, t: 'v', de: 'hoffen', f: 'hat gehofft', ar: 'يأمل', s: 'Ich {hoffe}, dass ich die Prüfung bestehe.', sa: 'آمل أن أنجح في الامتحان.', konj: { ich: 'hoffe', du: 'hoffst', er: 'hofft', Sie: 'hoffen' } },
    { g: 2, t: 'v', de: 'sich langweilen', f: 'hat sich gelangweilt', ar: 'يشعر بالملل', s: 'Der Film ist so lang. Ich {langweile} mich.', sa: 'الفيلم طويل جدًّا. أشعر بالملل.', konj: { ich: 'langweile', du: 'langweilst', er: 'langweilt', Sie: 'langweilen' } },

    // 3 Wie fühlen Sie sich?
    { g: 3, t: 'x', de: 'aufregend', ar: 'مثير', s: 'Mein erster Flug war sehr {aufregend}.', sa: 'رحلتي الأولى بالطائرة كانت مثيرة جدًّا.' },
    { g: 3, t: 'w', de: 'aufgeregt sein', sg: 'stress', ar: 'يكون متوتّرًا (متحمّسًا)', s: 'Morgen ist die Hochzeit. Die Braut ist sehr {aufgeregt}.', sa: 'غدًا الفرح. العروس متحمّسة ومتوتّرة جدًّا.' },
    { g: 3, t: 'x', de: 'ärgerlich', sg: 'negativ', ar: 'مُغيظ', s: 'Der Bus kommt schon wieder nicht. Das ist wirklich {ärgerlich}!', sa: 'الحافلة لا تأتي مرّة أخرى. هذا مُغيظ فعلًا!' },
    { g: 3, t: 'x', de: 'genervt', sg: 'wut', ar: 'متضايق', s: 'Mein Nachbar macht jeden Abend laute Musik. Ich bin total {genervt}.', sa: 'جاري يشغّل موسيقى عالية كل مساء. أنا متضايق تمامًا.' },
    { g: 3, t: 'x', de: 'gestresst', sg: 'stress', ar: 'مضغوط (تحت ضغط)', s: 'Ich habe zu viel Arbeit und keine Zeit. Ich bin sehr {gestresst}.', sa: 'عندي عمل كثير ولا وقت لديّ. أنا تحت ضغط كبير.' },
    { g: 3, t: 'x', de: 'nervös', sg: 'stress', ar: 'قلِق (عصبيّ)', s: 'Vor jeder Prüfung bin ich {nervös}.', sa: 'قبل كل امتحان أكون قلقًا.' },
    { g: 3, t: 'x', de: 'sauer', f: 'Ich bin sauer. = Ich bin wütend.', sg: 'wut', ar: 'زعلان (غاضب)', s: 'Er kommt schon wieder zu spät. Ich bin richtig {sauer}!', sa: 'إنّه يتأخّر مرّة أخرى. أنا زعلان فعلًا!' },
    { g: 3, t: 'x', de: 'schlimm', ar: 'سيّئ (خطير)', s: 'Der Unfall war nicht so {schlimm}. Niemand ist verletzt.', sa: 'الحادث لم يكن خطيرًا. لم يُصَب أحد.' },
    { g: 3, t: 'x', de: 'stolz', f: 'stolz sein auf + A.', ar: 'فخور', s: 'Mein Sohn hat das Abitur bestanden. Ich bin so {stolz} auf ihn!', sa: 'ابني نجح في الأبيتور. أنا فخور به جدًّا!' },
    { g: 3, t: 'x', de: 'traurig', sg: 'trauer', ar: 'حزين', s: 'Meine beste Freundin zieht nach Kanada. Ich bin sehr {traurig}.', sa: 'صديقتي المقرّبة ستنتقل إلى كندا. أنا حزين جدًّا.' },
    { g: 3, t: 'x', de: 'unangenehm', sg: 'negativ', ar: 'غير مريح (محرج)', s: 'Ich habe den Namen von meinem Chef vergessen. Das war mir sehr {unangenehm}.', sa: 'نسيت اسم مديري. كان ذلك محرجًا جدًّا بالنسبة لي.' },
    { g: 3, t: 'x', de: 'unglücklich', sg: 'trauer', ar: 'تعيس', s: 'Er mag seine Arbeit nicht und hat keine Freunde. Er ist sehr {unglücklich}.', sa: 'لا يحبّ عمله وليس له أصدقاء. هو تعيس جدًّا.' },

    // 4 Redemittel (KB „kurz und klar“)
    { g: 4, t: 'w', de: 'Alles Gute!', ar: 'كل التمنّيات الطيبة!' },
    { g: 4, t: 'w', de: 'Viel Glück!', ar: 'حظًّا سعيدًا!' },
    { g: 4, t: 'w', de: 'Herzlichen Glückwunsch zur Hochzeit!', ar: 'مبروك على الزواج!' },
    { g: 4, t: 'w', de: 'Danke schön für das Geschenk!', ar: 'شكرًا جزيلًا على الهدية!' },
    { g: 4, t: 'w', de: 'Tausend Dank für die Einladung!', ar: 'ألف شكر على الدعوة!' },
    { g: 4, t: 'w', de: 'Das gibt’s doch nicht!', ar: 'لا أصدّق!' },
    { g: 4, t: 'w', de: 'Das ist ja toll!', ar: 'هذا رائع فعلًا!' },
    { g: 4, t: 'w', de: 'Ich freue mich riesig.', ar: 'أنا فرحان جدًّا.' },
    { g: 4, t: 'w', de: 'So ein Glück!', ar: 'يا له من حظّ!' },
    { g: 4, t: 'w', de: 'Schade!', ar: 'خسارة!' },
    { g: 4, t: 'w', de: 'Das tut mir wirklich leid.', ar: 'أنا آسف حقًّا.' },
    { g: 4, t: 'w', de: 'So ein Pech!', ar: 'يا له من سوء حظّ!' },
    { g: 4, t: 'w', de: 'Das darf doch nicht wahr sein!', ar: 'لا يمكن أن يكون هذا صحيحًا!' },
    { g: 4, t: 'w', de: 'Das macht doch nichts.', ar: 'لا يهمّ (لا بأس).' },
    { g: 4, t: 'w', de: 'Keine Sorge. Es geht schon wieder.', ar: 'لا تقلق. أنا بخير الآن.' },
    { g: 4, t: 'w', de: 'Es ist alles okay.', ar: 'كل شيء على ما يرام.' },

    // 5 wichtige Verben
    { g: 5, t: 'v', de: 'sich erinnern', f: 'sich erinnern an + A., hat sich erinnert', ar: 'يتذكّر', s: '{Erinnerst} du dich an Tims Party?', sa: 'هل تتذكّر حفلة تيم؟', konj: { ich: 'erinnere', du: 'erinnerst', er: 'erinnert', Sie: 'erinnern' } },
    { g: 5, t: 'v', de: 'sich gewöhnen', f: 'sich gewöhnen an + A., hat sich gewöhnt', ar: 'يتعوّد', s: 'Ich {gewöhne} mich langsam an das kalte Wetter in Deutschland.', sa: 'أتعوّد ببطء على الطقس البارد في ألمانيا.', konj: { ich: 'gewöhne', du: 'gewöhnst', er: 'gewöhnt', Sie: 'gewöhnen' } },
    { g: 5, t: 'v', de: 'sich austauschen', f: 'sich aus|tauschen, hat sich ausgetauscht', ar: 'يتبادل (الآراء والخبرات)', s: 'Wir {tauschen} uns über unsere Erfahrungen in Deutschland {aus}.', sa: 'نتبادل خبراتنا في ألمانيا.' },
    { g: 5, t: 'v', de: 'fallen', f: 'er fällt, ist gefallen', ar: 'يسقط', s: 'Oh nein! Das Glas ist auf den Boden {gefallen}.', sa: 'أوه لا! الكوب سقط على الأرض.', konj: { ich: 'falle', du: 'fällst', er: 'fällt', Sie: 'fallen' } },
    { g: 5, t: 'v', de: 'sich unterhalten', f: 'er unterhält sich, hat sich unterhalten', ar: 'يتحادث', s: 'Auf der Party habe ich mich lange mit Tim {unterhalten}.', sa: 'في الحفلة تحادثت طويلًا مع تيم.', konj: { ich: 'unterhalte', du: 'unterhältst', er: 'unterhält', Sie: 'unterhalten' } },
    { g: 5, t: 'v', de: 'anbieten', f: 'an|bieten, er bietet an, hat angeboten', ar: 'يعرض (يقدّم)', s: 'Der Gastgeber {bietet} den Gästen Tee und Kuchen {an}.', sa: 'المضيف يقدّم للضيوف الشاي والكعك.' },
    { g: 5, t: 'v', de: 'sich ausruhen', f: 'sich aus|ruhen, hat sich ausgeruht', ar: 'يرتاح', s: 'Nach der Arbeit {ruhe} ich mich auf dem Sofa {aus}.', sa: 'بعد العمل أرتاح على الكنبة.' },
    { g: 5, t: 'v', de: 'aussprechen', f: 'aus|sprechen, er spricht aus, hat ausgesprochen', ar: 'ينطق (يعبّر عن)', s: 'Wie {spricht} man dieses Wort {aus}?', sa: 'كيف تُنطق هذه الكلمة؟' },
    { g: 5, t: 'v', de: 'bewundern', f: 'hat bewundert', ar: 'يُعجَب بـ', s: 'Ich {bewundere} meine Mutter. Sie hat fünf Kinder großgezogen.', sa: 'أنا معجب بأمّي. لقد ربّت خمسة أطفال.', konj: { ich: 'bewundere', du: 'bewunderst', er: 'bewundert', Sie: 'bewundern' } },
    { g: 5, t: 'v', de: 'sich entscheiden', f: 'er entscheidet sich, hat sich entschieden', ar: 'يقرّر (يحسم أمره)', s: 'Pizza oder Pasta? Ich kann mich nicht {entscheiden}.', sa: 'بيتزا أم مكرونة؟ لا أستطيع أن أقرّر.', konj: { ich: 'entscheide', du: 'entscheidest', er: 'entscheidet', Sie: 'entscheiden' } },
    { g: 5, t: 'v', de: 'unterrichten', f: 'hat unterrichtet', ar: 'يُدرِّس', s: 'Frau Lang {unterrichtet} Deutsch an der Volkshochschule.', sa: 'السيدة لانغ تُدرِّس الألمانية في المدرسة الشعبية لتعليم الكبار.', konj: { ich: 'unterrichte', du: 'unterrichtest', er: 'unterrichtet', Sie: 'unterrichten' } },
    { g: 5, t: 'v', de: 'wegfahren', f: 'weg|fahren, er fährt weg, ist weggefahren', ar: 'يسافر (يغادر)', s: 'Im Sommer {fahren} wir für drei Wochen {weg}.', sa: 'في الصيف نسافر لثلاثة أسابيع.' },

    // 6 andere wichtige Wörter und Wendungen
    { g: 6, t: 'x', de: 'außerdem', ar: 'بالإضافة إلى ذلك', s: 'Ich lerne Deutsch. {Außerdem} mache ich einen Computerkurs.', sa: 'أتعلّم الألمانية. بالإضافة إلى ذلك أحضر دورة كمبيوتر.' },
    { g: 6, t: 'x', de: 'inzwischen', ar: 'الآن (بعد مرور وقت)', s: 'Am Anfang war alles neu. {Inzwischen} fühle ich mich hier wohl.', sa: 'في البداية كان كل شيء جديدًا. الآن أشعر بالارتياح هنا.' },
    { g: 6, t: 'n', de: 'das Frühjahr', pl: 'die Frühjahre', ar: 'الربيع', s: 'Im {Frühjahr} blühen im Park viele Blumen.', sa: 'في الربيع تتفتّح زهور كثيرة في الحديقة.' },
    { g: 6, t: 'n', de: 'die Zukunft', f: 'nur Singular', ar: 'المستقبل', s: 'In der {Zukunft} möchte ich als Krankenpfleger arbeiten.', sa: 'في المستقبل أريد أن أعمل ممرّضًا.' },
    { g: 6, t: 'n', de: 'das Gegenteil', pl: 'die Gegenteile', ar: 'العكس', s: 'Das {Gegenteil} von „glücklich“ ist „unglücklich“.', sa: 'عكس «سعيد» هو «تعيس».' },
    { g: 6, t: 'n', de: 'das Wohnheim', pl: 'die Wohnheime', ar: 'السكن الجامعيّ', s: 'Im ersten Semester habe ich im {Wohnheim} gewohnt.', sa: 'في الفصل الدراسيّ الأول سكنت في السكن الجامعيّ.' },
    { g: 6, t: 'n', de: 'der Verkehr', f: 'nur Singular', ar: 'حركة المرور', s: 'Um acht Uhr morgens ist in Kairo sehr viel {Verkehr}.', sa: 'في الثامنة صباحًا تكون حركة المرور في القاهرة كثيفة جدًّا.' },
    { g: 6, t: 'x', de: 'verspätet', ar: 'متأخّر (عن الموعد)', s: 'Wegen Schnee kommt der Zug {verspätet} an.', sa: 'بسبب الثلج يصل القطار متأخّرًا.' },
    { g: 6, t: 'n', de: 'die Währung', pl: 'die Währungen', ar: 'العملة', s: 'Die {Währung} in Ägypten ist das ägyptische Pfund.', sa: 'العملة في مصر هي الجنيه المصريّ.' },
    { g: 6, t: 'x', de: 'kostenlos', ar: 'مجّانيّ', s: 'Das Konzert im Park ist {kostenlos}. Man braucht kein Ticket.', sa: 'الحفل في الحديقة مجّانيّ. لا يحتاج المرء تذكرة.' },
    { g: 6, t: 'x', de: 'niemand', ar: 'لا أحد', s: 'Ich habe geklingelt, aber {niemand} hat die Tür aufgemacht.', sa: 'رننت الجرس، لكن لم يفتح أحد الباب.' },
    { g: 6, t: 'x', de: 'nirgends', ar: 'في أيّ مكان (مع النفي)', s: 'Ich suche meine Brille, aber ich finde sie {nirgends}.', sa: 'أبحث عن نظّارتي، لكنّي لا أجدها في أيّ مكان.' },
    { g: 6, t: 'x', de: 'fremd', ar: 'غريب', s: 'Am Anfang war in Deutschland alles {fremd} für mich.', sa: 'في البداية كان كل شيء في ألمانيا غريبًا بالنسبة لي.' },
    { g: 6, t: 'x', de: 'hilfsbereit', ar: 'مستعدّ للمساعدة', s: 'Meine Nachbarin ist sehr {hilfsbereit}. Sie hilft mir immer.', sa: 'جارتي مستعدّة دائمًا للمساعدة. إنّها تساعدني دائمًا.' },
    { g: 6, t: 'x', de: 'ordentlich', ar: 'مرتَّب', s: 'Sein Zimmer ist immer sehr {ordentlich}. Alles ist an seinem Platz.', sa: 'غرفته مرتّبة جدًّا دائمًا. كل شيء في مكانه.' },
    { g: 6, t: 'x', de: 'wahr', ar: 'صحيح (حقيقيّ)', s: 'Ist das {wahr}? Du heiratest im Mai?', sa: 'هل هذا صحيح؟ ستتزوّج في مايو؟' },
    { g: 6, t: 'x', de: 'weltweit', ar: 'في جميع أنحاء العالم', s: 'Fußball ist {weltweit} sehr beliebt.', sa: 'كرة القدم محبوبة جدًّا في جميع أنحاء العالم.' },
    { g: 6, t: 'x', de: 'wenn', f: 'Wenn …, (dann) … · Nebensatz: Verb am Ende', ar: 'عندما (إذا)', s: '{Wenn} ich eine Prüfung habe, bin ich nervös.', sa: 'عندما يكون عندي امتحان، أكون قلقًا.' }
  ],

  /* Redemittel „kurz und klar“ (KB S. 53): Aussage/Frage → passende Reaktion. k = Thema (Reaktionen mit anderem k sind falsch) */
  dialog: [
    { k: 'gefuehle', q: 'Wann bist du nervös?', qa: 'متى تكون قلقًا؟', r: 'Wenn ich eine Prüfung habe, bin ich nervös.', ra: 'عندما يكون عندي امتحان أكون قلقًا.' },
    { k: 'gefuehle', q: 'Wann freust du dich?', qa: 'متى تفرح؟', r: 'Ich freue mich, wenn meine Familie mich besucht.', ra: 'أفرح عندما تزورني عائلتي.' },
    { k: 'gefuehle', q: 'Wann hast du Angst?', qa: 'متى تخاف؟', r: 'Wenn ich einen Horrorfilm sehe, habe ich Angst.', ra: 'عندما أشاهد فيلم رعب أخاف.' },
    { k: 'gefuehle', q: 'Worüber ärgerst du dich?', qa: 'ما الذي يزعجك؟', r: 'Ich ärgere mich, wenn der Bus zu spät kommt.', ra: 'أنزعج عندما تتأخّر الحافلة.' },
    { k: 'gefuehle', q: 'Wann bist du glücklich?', qa: 'متى تكون سعيدًا؟', r: 'Ich bin glücklich, wenn ich mit Freunden feiern kann.', ra: 'أكون سعيدًا عندما أستطيع الاحتفال مع الأصدقاء.' },
    { k: 'freude', q: 'Ich habe den Führerschein bestanden!', qa: 'نجحت في امتحان رخصة القيادة!', r: 'Herzlichen Glückwunsch! Das ist ja toll!', ra: 'مبروك! هذا رائع فعلًا!' },
    { k: 'freude', q: 'Wir heiraten im Juni!', qa: 'سنتزوّج في يونيو!', r: 'Das gibt’s doch nicht! Wie schön!', ra: 'لا أصدّق! ما أجمل ذلك!' },
    { k: 'freude', q: 'Ich habe eine Reise nach Berlin gewonnen!', qa: 'فزت برحلة إلى برلين!', r: 'So ein Glück! Ich freue mich für dich.', ra: 'يا له من حظّ! أنا فرحان من أجلك.' },
    { k: 'freude', q: 'Morgen habe ich meine Führerscheinprüfung.', qa: 'غدًا عندي امتحان رخصة القيادة.', r: 'Viel Glück! Du schaffst das.', ra: 'حظًّا سعيدًا! ستنجح.' },
    { k: 'freude', q: 'Hier ist ein kleines Geschenk für dich.', qa: 'هذه هدية صغيرة لك.', r: 'Oh, danke schön! Das ist aber nett.', ra: 'أوه، شكرًا جزيلًا! هذا لطف منك.' },
    { k: 'pech', q: 'Ich bin leider durch die Prüfung gefallen.', qa: 'للأسف رسبت في الامتحان.', r: 'Das tut mir wirklich leid.', ra: 'أنا آسف حقًّا.' },
    { k: 'pech', q: 'Mein Fahrrad ist weg. Jemand hat es gestohlen.', qa: 'دراجتي اختفت. شخص ما سرقها.', r: 'So ein Pech! Hast du die Polizei angerufen?', ra: 'يا له من سوء حظّ! هل اتّصلت بالشرطة؟' },
    { k: 'pech', q: 'Ich kann leider nicht zu deiner Party kommen.', qa: 'للأسف لا أستطيع أن آتي إلى حفلتك.', r: 'Schade! Vielleicht nächstes Mal.', ra: 'خسارة! ربما في المرّة القادمة.' },
    { k: 'pech', q: 'Der Zug fällt aus. Wir kommen zu spät zur Hochzeit.', qa: 'القطار أُلغي. سنصل متأخّرين إلى الفرح.', r: 'Das darf doch nicht wahr sein!', ra: 'لا يمكن أن يكون هذا صحيحًا!' },
    { k: 'beruhigen', q: 'Oh nein, ich habe dein Glas kaputt gemacht! Entschuldigung!', qa: 'أوه لا، كسرت كوبك! آسف!', r: 'Das macht doch nichts. Ich habe noch viele Gläser.', ra: 'لا يهمّ. عندي أكواب كثيرة أخرى.' },
    { k: 'beruhigen', q: 'Geht es dir gut? Du bist ja hingefallen!', qa: 'هل أنت بخير؟ لقد وقعت!', r: 'Keine Sorge. Es geht schon wieder.', ra: 'لا تقلق. أنا بخير الآن.' },
    { k: 'beruhigen', q: 'Tut mir leid, dass ich zu spät komme!', qa: 'آسف لأنّي تأخّرت!', r: 'Es ist alles okay. Hauptsache, du bist jetzt da.', ra: 'كل شيء على ما يرام. الأهمّ أنّك هنا الآن.' },
    { k: 'fest', q: 'Wann findet das Fest statt?', qa: 'متى يُقام الاحتفال؟', r: 'Es findet immer im Juni statt.', ra: 'يُقام دائمًا في يونيو.' },
    { k: 'fest', q: 'Was kann man dort machen?', qa: 'ماذا يمكن أن يفعل المرء هناك؟', r: 'Man kann Musik hören, tanzen und Spezialitäten essen.', ra: 'يمكن الاستماع إلى الموسيقى والرقص وأكل الأطباق المميّزة.' },
    { k: 'fest', q: 'Was kostet ein Ticket?', qa: 'كم ثمن التذكرة؟', r: 'Das Fest ist kostenlos.', ra: 'الاحتفال مجّانيّ.' },
    { k: 'fest', q: 'Wie endet das Fest?', qa: 'كيف ينتهي الاحتفال؟', r: 'Es endet mit einem großen Feuerwerk.', ra: 'ينتهي بألعاب نارية كبيرة.' }
  ],
  dialogThemen: {
    gefuehle: ['über Gefühle sprechen (wenn-Sätze)', 'الحديث عن المشاعر (جمل wenn)'],
    freude: ['gratulieren, Freude ausdrücken, sich bedanken', 'التهنئة والتعبير عن الفرح والشكر'],
    pech: ['Bedauern ausdrücken', 'التعبير عن الأسف'],
    beruhigen: ['jemanden beruhigen', 'تهدئة شخص'],
    fest: ['über ein Fest sprechen', 'الحديث عن احتفال']
  },

  /* Rollenspiele: Sie spielen B. d = zwei Sätze, die an dieser Stelle NICHT passen */
  gespraeche: [
    {
      titel: 'Eine tolle Nachricht', titelAr: 'خبر رائع', a: 'Lea', b: 'Sie',
      sit: 'Ihre Freundin Lea ruft an. Sie hat heute die Führerscheinprüfung gemacht.', sitAr: 'صديقتك ليا تتّصل بك. لقد قدّمت اليوم امتحان رخصة القيادة.',
      zeilen: [
        { p: 'a', de: 'Hallo! Rate mal, was passiert ist!', ar: 'مرحبًا! خمّن ماذا حدث!' },
        { p: 'b', de: 'Keine Ahnung! Erzähl!', ar: 'ليست عندي أيّ فكرة! احكي!', d: ['Das macht doch nichts.', 'Tausend Dank für die Einladung!'] },
        { p: 'a', de: 'Ich habe die Führerscheinprüfung bestanden!', ar: 'نجحت في امتحان رخصة القيادة!' },
        { p: 'b', de: 'Das gibt’s doch nicht! Herzlichen Glückwunsch!', ar: 'لا أصدّق! مبروك!', d: ['So ein Pech! Das tut mir leid.', 'Keine Sorge. Es geht schon wieder.'] },
        { p: 'a', de: 'Danke! Ich war so nervös, aber dann ist alles gut gegangen.', ar: 'شكرًا! كنت قلقة جدًّا، لكن بعد ذلك سار كل شيء على ما يرام.' },
        { p: 'b', de: 'Ich bin so stolz auf dich! Wie fühlst du dich jetzt?', ar: 'أنا فخور بك جدًّا! كيف تشعرين الآن؟', d: ['Ich ärgere mich über den Bus.', 'Ich bin sauer auf dich!'] },
        { p: 'a', de: 'Ich freue mich riesig! Am Samstag feiere ich. Bist du dabei?', ar: 'أنا فرحانة جدًّا! يوم السبت سأحتفل. هل ستكون معنا؟' },
        { p: 'b', de: 'Na klar! Das ist ja toll. Soll ich etwas mitbringen?', ar: 'طبعًا! هذا رائع فعلًا. هل أُحضِر شيئًا؟', d: ['Schade! Ich langweile mich.', 'Nein, ich habe keinen Führerschein.'] },
        { p: 'a', de: 'Vielleicht einen Kuchen? Das wäre super.', ar: 'ربما كعكة؟ سيكون ذلك رائعًا.' },
        { p: 'b', de: 'Gern. Dann bis Samstag!', ar: 'بكل سرور. إذن إلى اللقاء يوم السبت!', d: ['Gute Besserung!', 'Das darf doch nicht wahr sein!'] }
      ]
    },
    {
      titel: 'Eine Einladung zur Hochzeit', titelAr: 'دعوة إلى الفرح', a: 'Sami', b: 'Sie',
      sit: 'Ihr Kollege Sami gibt Ihnen eine Karte. Er heiratet im Mai und lädt Sie ein.', sitAr: 'زميلك سامي يعطيك بطاقة. سيتزوّج في مايو ويدعوك.',
      zeilen: [
        { p: 'a', de: 'Hier, das ist für dich. Mach mal auf!', ar: 'خذ، هذه لك. افتحها!' },
        { p: 'b', de: 'Eine Karte? Was steht denn drauf?', ar: 'بطاقة؟ ماذا مكتوب عليها؟', d: ['Ein Ring? Ich bin schon verheiratet.', 'Danke, ich habe keinen Hunger.'] },
        { p: 'a', de: 'Lies selbst! Nadia und ich heiraten am 20. Mai.', ar: 'اقرأ بنفسك! أنا ونادية سنتزوّج في 20 مايو.' },
        { p: 'b', de: 'Wie schön! Herzlichen Glückwunsch! Ich freue mich so für euch.', ar: 'ما أجمل ذلك! مبروك! أنا فرحان جدًّا من أجلكما.', d: ['So ein Pech! Das tut mir leid.', 'Das macht doch nichts.'] },
        { p: 'a', de: 'Danke! Kommst du zu unserer Hochzeit?', ar: 'شكرًا! هل ستأتي إلى فرحنا؟' },
        { p: 'b', de: 'Natürlich! Tausend Dank für die Einladung. Wo feiert ihr?', ar: 'طبعًا! ألف شكر على الدعوة. أين ستحتفلان؟', d: ['Nein, ich bin gestresst.', 'Natürlich! Ich habe den Führerschein bestanden.'] },
        { p: 'a', de: 'In einem Restaurant am See. Um Mitternacht gibt es ein Feuerwerk.', ar: 'في مطعم على البحيرة. عند منتصف الليل توجد ألعاب نارية.' },
        { p: 'b', de: 'Das klingt romantisch! Was wünscht ihr euch als Geschenk?', ar: 'يبدو ذلك رومانسيًّا! ماذا تتمنّيان كهدية؟', d: ['Das klingt langweilig! Ich komme nicht.', 'Wann beginnt der Deutschkurs?'] },
        { p: 'a', de: 'Wir möchten eine Reise machen. Ein bisschen Geld für die Reise wäre toll.', ar: 'نريد أن نقوم برحلة. قليل من المال للرحلة سيكون رائعًا.' },
        { p: 'b', de: 'Gute Idee. Ich bin auf jeden Fall dabei!', ar: 'فكرة جيدة. سأكون حاضرًا بالتأكيد!', d: ['Schade, ich kann nicht.', 'Das darf doch nicht wahr sein!'] }
      ]
    },
    {
      titel: 'Leider keine Zeit', titelAr: 'للأسف لا وقت', a: 'Mona', b: 'Sie',
      sit: 'Ihre Freundin Mona feiert am Samstag ihren Geburtstag. Aber am Samstag besuchen Sie Ihre Eltern in Ägypten. Sie sagen ab.', sitAr: 'صديقتك منى تحتفل بعيد ميلادها يوم السبت. لكنّك يوم السبت ستزور والديك في مصر. تعتذر عن الحضور.',
      zeilen: [
        { p: 'a', de: 'Hallo! Hast du meine Einladung bekommen? Am Samstag ist meine Geburtstagsparty.', ar: 'مرحبًا! هل وصلتك دعوتي؟ يوم السبت حفلة عيد ميلادي.' },
        { p: 'b', de: 'Ja, danke! Aber es tut mir wirklich leid: Ich kann nicht kommen.', ar: 'نعم، شكرًا! لكنّي آسف حقًّا: لا أستطيع أن آتي.', d: ['Ja, danke! Ich habe die Prüfung bestanden.', 'Ja, ich freue mich riesig auf den Kurs.'] },
        { p: 'a', de: 'Oh, schade! Warum denn nicht?', ar: 'أوه، خسارة! لماذا لا؟' },
        { p: 'b', de: 'Ich fliege am Freitag nach Ägypten. Ich besuche meine Eltern.', ar: 'سأسافر يوم الجمعة إلى مصر. سأزور والديّ.', d: ['Ich habe meinen Schlüssel nirgends gefunden.', 'Ich gratuliere dir zur Geburt.'] },
        { p: 'a', de: 'Ach so! Dann wünsche ich dir eine gute Reise. Deine Eltern freuen sich sicher.', ar: 'آه هكذا! إذن أتمنّى لك رحلة سعيدة. والداك سيفرحان بالتأكيد.' },
        { p: 'b', de: 'Ja, ich habe sie zwei Jahre nicht gesehen. Ich bin schon ganz aufgeregt.', ar: 'نعم، لم أرهما منذ سنتين. أنا متحمّس جدًّا بالفعل.', d: ['Ja, ich bin sauer auf meine Eltern.', 'Ja, der Film war langweilig.'] },
        { p: 'a', de: 'Das kann ich verstehen. Wir feiern dann ohne dich.', ar: 'أستطيع أن أفهم ذلك. سنحتفل إذن بدونك.' },
        { p: 'b', de: 'Ich wünsche dir schon jetzt alles Gute zum Geburtstag! Wir feiern nachher zusammen, okay?', ar: 'أتمنّى لك من الآن كل الخير بمناسبة عيد ميلادك! سنحتفل معًا لاحقًا، اتّفقنا؟', d: ['Das tut mir leid. Gute Besserung!', 'Herzlichen Glückwunsch zur Hochzeit!'] },
        { p: 'a', de: 'Gute Idee! Bring mir etwas aus Ägypten mit!', ar: 'فكرة جيدة! أحضِر لي شيئًا من مصر!' },
        { p: 'b', de: 'Mache ich! Bis bald!', ar: 'سأفعل! إلى اللقاء قريبًا!', d: ['So ein Pech!', 'Herzliches Beileid.'] }
      ]
    },
    {
      titel: 'Ein kleines Missgeschick', titelAr: 'حادث بسيط', a: 'Julia', b: 'Sie',
      sit: 'Ihre Kollegin Julia besucht Sie zum Abendessen. Plötzlich fällt ein Glas mit Saft auf Ihren Teppich.', sitAr: 'زميلتك يوليا تزورك على العشاء. فجأة يسقط كوب عصير على سجّادتك.',
      zeilen: [
        { p: 'a', de: 'Oh nein! Das Glas ist auf den Teppich gefallen! Entschuldige!', ar: 'أوه لا! الكوب سقط على السجّادة! آسفة!' },
        { p: 'b', de: 'Das macht doch nichts. Das passiert jedem.', ar: 'لا يهمّ. هذا يحدث لأيّ شخص.', d: ['Herzlichen Glückwunsch!', 'So ein Glück!'] },
        { p: 'a', de: 'Aber dein schöner Teppich! Das ist mir so unangenehm.', ar: 'لكنّ سجّادتك الجميلة! هذا محرج جدًّا بالنسبة لي.' },
        { p: 'b', de: 'Keine Sorge. Ich hole schnell Wasser, dann ist er wieder sauber.', ar: 'لا تقلقي. سأُحضِر ماءً بسرعة، فتصبح نظيفة من جديد.', d: ['Keine Sorge. Ich habe den Führerschein.', 'Das ist ja toll! Noch ein Glas, bitte!'] },
        { p: 'a', de: 'Soll ich dir helfen?', ar: 'هل أساعدك؟' },
        { p: 'b', de: 'Nein danke, ruh dich aus. Es ist alles okay.', ar: 'لا شكرًا، ارتاحي. كل شيء على ما يرام.', d: ['Nein danke, ich bin verheiratet.', 'Ja, ich gratuliere dir.'] },
        { p: 'a', de: 'Du bist wirklich lieb. Das nächste Mal bin ich vorsichtiger!', ar: 'أنت لطيف حقًّا. في المرّة القادمة سأكون أكثر حذرًا!' },
        { p: 'b', de: 'Hauptsache, du bist nicht verletzt. Möchtest du noch etwas trinken?', ar: 'الأهمّ أنّك لم تُصابي. هل تريدين أن تشربي شيئًا آخر؟', d: ['Hauptsache, wir haben gewonnen.', 'Das darf doch nicht wahr sein! Raus!'] },
        { p: 'a', de: 'Ja, gern. Aber diesmal halte ich das Glas gut fest!', ar: 'نعم، بكل سرور. لكن هذه المرّة سأمسك الكوب جيدًا!' }
      ]
    },
    {
      titel: 'Neu in Deutschland: Wie fühlen Sie sich?', titelAr: 'جديد في ألمانيا: كيف تشعر؟', a: 'Herr Becker', b: 'Sie',
      sit: 'Sie wohnen seit einem Jahr in Deutschland. Ihr Nachbar Herr Becker fragt Sie, wie es Ihnen hier geht.', sitAr: 'تسكن في ألمانيا منذ سنة. جارك السيد بيكر يسألك كيف حالك هنا.',
      zeilen: [
        { p: 'a', de: 'Sie wohnen jetzt schon ein Jahr hier, oder? Wie geht es Ihnen?', ar: 'أنت تسكن هنا منذ سنة الآن، أليس كذلك؟ كيف حالك؟' },
        { p: 'b', de: 'Danke, gut. Inzwischen fühle ich mich hier sehr wohl.', ar: 'شكرًا، بخير. الآن أشعر بارتياح كبير هنا.', d: ['Danke für das Geschenk!', 'Ich bin durch die Prüfung gefallen.'] },
        { p: 'a', de: 'Und am Anfang? War das schwer?', ar: 'وفي البداية؟ هل كان ذلك صعبًا؟' },
        { p: 'b', de: 'Ja, am Anfang war alles fremd. Ich war oft traurig, weil meine Familie in Ägypten ist.', ar: 'نعم، في البداية كان كل شيء غريبًا. كنت حزينًا كثيرًا لأنّ عائلتي في مصر.', d: ['Ja, am Anfang war die Party sehr lustig.', 'Ja, ich habe eine Medaille gewonnen.'] },
        { p: 'a', de: 'Das kann ich gut verstehen. Haben Sie sich an das Wetter gewöhnt?', ar: 'أستطيع أن أفهم ذلك جيدًا. هل تعوّدت على الطقس؟' },
        { p: 'b', de: 'Noch nicht ganz. Wenn es im Winter dunkel und kalt ist, habe ich schlechte Laune.', ar: 'ليس تمامًا بعد. عندما يكون الشتاء مظلمًا وباردًا يكون مزاجي سيئًا.', d: ['Noch nicht ganz. Ich habe den Ring verloren.', 'Ja, die Währung ist das Pfund.'] },
        { p: 'a', de: 'Ha, das geht vielen Deutschen auch so! Und was gefällt Ihnen hier?', ar: 'ها، كثير من الألمان يشعرون كذلك أيضًا! وما الذي يعجبك هنا؟' },
        { p: 'b', de: 'Die Menschen sind sehr hilfsbereit. Außerdem ist alles so ordentlich.', ar: 'الناس مستعدّون جدًّا للمساعدة. بالإضافة إلى ذلك كل شيء منظّم جدًّا.', d: ['Die Menschen sind sehr unglücklich.', 'Das Feuerwerk ist um Mitternacht.'] },
        { p: 'a', de: 'Das freut mich! Wenn Sie Hilfe brauchen, klingeln Sie einfach.', ar: 'هذا يسعدني! إذا احتجت مساعدة، فقط اقرع الجرس.' },
        { p: 'b', de: 'Vielen Dank, Herr Becker. Das ist sehr nett von Ihnen.', ar: 'شكرًا جزيلًا يا سيد بيكر. هذا لطف كبير منك.', d: ['Das tut mir wirklich leid.', 'Viel Glück bei der Prüfung!'] }
      ]
    }
  ],

  /* Sprechkarten (wie Goethe A2 Sprechen Teil 1): Stichwort → Frage → Musterantwort */
  fragen: [
    { stich: 'Geburtstag feiern?', q: 'Wie feierst du deinen Geburtstag?', qa: 'كيف تحتفل بعيد ميلادك؟', a: 'Ich lade Freunde zum Essen ein. Meine Frau backt immer einen Kuchen.', aa: 'أدعو أصدقائي على الأكل. زوجتي تخبز دائمًا كعكة.' },
    { stich: 'Hochzeit?', q: 'Wie feiert man in Ägypten eine Hochzeit?', qa: 'كيف يحتفلون بالزواج في مصر؟', a: 'Man feiert mit vielen Gästen, mit Musik und Tanz, oft bis spät in die Nacht.', aa: 'يحتفلون مع ضيوف كثيرين، بالموسيقى والرقص، غالبًا حتى وقت متأخّر من الليل.' },
    { stich: 'Glücklich?', q: 'Wann bist du glücklich?', qa: 'متى تكون سعيدًا؟', a: 'Ich bin glücklich, wenn ich mit meiner Familie zusammen bin.', aa: 'أكون سعيدًا عندما أكون مع عائلتي.' },
    { stich: 'Nervös?', q: 'Wann bist du nervös?', qa: 'متى تكون قلقًا؟', a: 'Wenn ich eine Prüfung habe, bin ich immer nervös.', aa: 'عندما يكون عندي امتحان أكون دائمًا قلقًا.' },
    { stich: 'Ärgern?', q: 'Worüber ärgerst du dich?', qa: 'ما الذي يزعجك؟', a: 'Ich ärgere mich, wenn der Bus zu spät kommt.', aa: 'أنزعج عندما تتأخّر الحافلة.' },
    { stich: 'Angst?', q: 'Wovor hast du Angst?', qa: 'ممّ تخاف؟', a: 'Ich habe Angst vor großen Hunden.', aa: 'أخاف من الكلاب الكبيرة.' },
    { stich: 'Stolz?', q: 'Worauf bist du stolz?', qa: 'بماذا تفخر؟', a: 'Ich bin stolz, dass ich jetzt Deutsch spreche.', aa: 'أنا فخور بأنّي أتكلّم الألمانية الآن.' },
    { stich: 'Feste?', q: 'Welches Fest feierst du am liebsten?', qa: 'أيّ عيد تحبّ أن تحتفل به أكثر؟', a: 'Am liebsten feiere ich das Zuckerfest mit meiner Familie.', aa: 'أكثر ما أحبّ الاحتفال به هو عيد الفطر مع عائلتي.' },
    { stich: 'Geschenke?', q: 'Was schenkst du deinen Freunden zum Geburtstag?', qa: 'ماذا تهدي أصدقاءك في عيد ميلادهم؟', a: 'Meistens schenke ich ein Buch oder Blumen.', aa: 'غالبًا أهدي كتابًا أو زهورًا.' },
    { stich: 'Führerschein?', q: 'Hast du einen Führerschein?', qa: 'هل عندك رخصة قيادة؟', a: 'Ja, aber nur einen ägyptischen. Ich mache bald die Prüfung in Deutschland.', aa: 'نعم، لكن مصرية فقط. سأقدّم قريبًا الامتحان في ألمانيا.' },
    { stich: 'Ausruhen?', q: 'Wie ruhst du dich am Wochenende aus?', qa: 'كيف ترتاح في نهاية الأسبوع؟', a: 'Ich schlafe lange und gehe dann im Park spazieren.', aa: 'أنام طويلًا ثمّ أتمشّى في الحديقة.' },
    { stich: 'Erinnerung?', q: 'An welchen Tag erinnerst du dich gern?', qa: 'أيّ يوم تتذكّره بسرور؟', a: 'Ich erinnere mich gern an meinen ersten Schultag.', aa: 'أتذكّر بسرور يومي الدراسيّ الأول.' },
    { stich: 'Langweilen?', q: 'Wann langweilst du dich?', qa: 'متى تشعر بالملل؟', a: 'Wenn ich lange auf den Arzt warten muss, langweile ich mich.', aa: 'عندما يجب أن أنتظر الطبيب طويلًا أشعر بالملل.' },
    { stich: 'Deutschland?', q: 'Hast du dich an das Leben in Deutschland gewöhnt?', qa: 'هل تعوّدت على الحياة في ألمانيا؟', a: 'Ja, inzwischen schon. Nur an das Wetter gewöhne ich mich schwer.', aa: 'نعم، الآن نعم. فقط على الطقس أتعوّد بصعوبة.' },
    { stich: 'Zukunft?', q: 'Was hoffst du für die Zukunft?', qa: 'ماذا تأمل للمستقبل؟', a: 'Ich hoffe, dass ich bald eine gute Arbeit finde.', aa: 'آمل أن أجد قريبًا عملًا جيدًا.' }
  ],

  /* Situationen für die Kapitelprüfung: a = richtige Wendung (= Eintrag in w), d = 3 Ablenker, die in der Situation NICHT passen */
  sit: [
    { a: 'Alles Gute!', d: ['So ein Pech!', 'Das macht doch nichts.', 'Das tut mir wirklich leid.'], s: 'Ihr Kollege hat heute Geburtstag. Sie geben ihm die Hand und sagen:', sa: 'زميلك عيد ميلاده اليوم. تصافحه وتقول:' },
    { a: 'Viel Glück!', d: ['Danke schön für das Geschenk!', 'Das tut mir wirklich leid.', 'Das macht doch nichts.'], s: 'Ihre Freundin hat morgen ein Vorstellungsgespräch. Was wünschen Sie ihr?', sa: 'صديقتك عندها غدًا مقابلة عمل. ماذا تتمنّى لها؟' },
    { a: 'Herzlichen Glückwunsch zur Hochzeit!', d: ['Das tut mir wirklich leid.', 'So ein Pech!', 'Keine Sorge. Es geht schon wieder.'], s: 'Ihre Nachbarn haben gestern geheiratet. Sie schreiben eine Karte.', sa: 'جيرانك تزوّجوا أمس. تكتب لهم بطاقة.' },
    { a: 'Danke schön für das Geschenk!', d: ['Viel Glück!', 'So ein Pech!', 'Herzlichen Glückwunsch zur Hochzeit!'], s: 'Ihre Tante hat Ihnen zum Geburtstag einen schönen Schal geschenkt. Sie sagen:', sa: 'خالتك أهدتك في عيد ميلادك وشاحًا جميلًا. تقول:' },
    { a: 'Tausend Dank für die Einladung!', d: ['Das tut mir wirklich leid.', 'Das macht doch nichts.', 'So ein Pech!'], s: 'Ihre Kollegin lädt Sie zu ihrer Party ein. Sie freuen sich sehr und bedanken sich.', sa: 'زميلتك تدعوك إلى حفلتها. أنت فرحان جدًّا وتشكرها.' },
    { a: 'Das gibt’s doch nicht!', d: ['Das macht doch nichts.', 'Es ist alles okay.', 'Danke schön für das Geschenk!'], s: 'Ihr Freund erzählt: „Ich habe im Lotto eine Million Euro gewonnen!“ Sie können es nicht glauben.', sa: 'صديقك يحكي: ربحت مليون يورو في اليانصيب! وأنت لا تستطيع أن تصدّق.' },
    { a: 'Das ist ja toll!', d: ['So ein Pech!', 'Das tut mir wirklich leid.', 'Schade!'], s: 'Ihre Schwester sagt: „Ich habe eine neue Arbeit gefunden!“ Sie freuen sich.', sa: 'أختك تقول: وجدت عملًا جديدًا! وأنت تفرح.' },
    { a: 'Ich freue mich riesig.', d: ['Das tut mir wirklich leid.', 'Schade!', 'Das macht doch nichts.'], s: 'Ihr bester Freund aus Ägypten besucht Sie nächste Woche. Wie geht es Ihnen?', sa: 'صديقك المقرّب من مصر سيزورك الأسبوع القادم. كيف تشعر؟' },
    { a: 'So ein Glück!', d: ['So ein Pech!', 'Das tut mir wirklich leid.', 'Danke schön für das Geschenk!'], s: 'Sie kommen zum Bahnhof. Der Zug hat Verspätung, so bekommen Sie ihn noch. Was sagen Sie?', sa: 'تصل إلى المحطّة. القطار متأخّر، فتلحق به. ماذا تقول؟' },
    { a: 'Schade!', d: ['Das ist ja toll!', 'Herzlichen Glückwunsch zur Hochzeit!', 'Ich freue mich riesig.'], s: 'Ihr Freund sagt: „Ich kann am Samstag leider nicht mit ins Kino kommen.“', sa: 'صديقك يقول: للأسف لا أستطيع أن آتي معك إلى السينما يوم السبت.' },
    { a: 'Das tut mir wirklich leid.', d: ['Das ist ja toll!', 'So ein Glück!', 'Viel Glück!'], s: 'Ihre Kollegin erzählt: „Meine Oma ist sehr krank und liegt im Krankenhaus.“', sa: 'زميلتك تحكي: جدّتي مريضة جدًّا وهي في المستشفى.' },
    { a: 'So ein Pech!', d: ['So ein Glück!', 'Ich freue mich riesig.', 'Tausend Dank für die Einladung!'], s: 'Ihr Freund hat sich am ersten Urlaubstag das Bein gebrochen.', sa: 'صديقك كسر ساقه في أول يوم من الإجازة.' },
    { a: 'Das darf doch nicht wahr sein!', d: ['Das ist ja toll!', 'Danke schön für das Geschenk!', 'Alles Gute!'], s: 'Sie kommen nach Hause und sehen: Ihr Fahrrad ist schon wieder kaputt. Sie sind wütend.', sa: 'تصل إلى البيت وترى: دراجتك معطّلة مرّة أخرى. أنت غاضب.' },
    { a: 'Das macht doch nichts.', d: ['Das ist ja toll!', 'Herzlichen Glückwunsch zur Hochzeit!', 'So ein Glück!'], s: 'Ihr Gast hat Kaffee auf den Tisch geschüttet und entschuldigt sich. Sie beruhigen ihn.', sa: 'ضيفك سكب القهوة على الطاولة ويعتذر. أنت تهدّئه.' },
    { a: 'Keine Sorge. Es geht schon wieder.', d: ['Herzlichen Glückwunsch zur Hochzeit!', 'Tausend Dank für die Einladung!', 'So ein Glück!'], s: 'Sie sind auf der Straße hingefallen. Eine Frau fragt: „Ist alles in Ordnung?“ Es geht Ihnen schon besser.', sa: 'وقعت في الشارع. امرأة تسأل: هل كل شيء على ما يرام؟ وأنت أصبحت أفضل.' },
    { a: 'Es ist alles okay.', d: ['Das tut mir wirklich leid.', 'So ein Pech!', 'Viel Glück!'], s: 'Ihr Freund kommt fünf Minuten zu spät und entschuldigt sich. Das ist für Sie kein Problem.', sa: 'صديقك يتأخّر خمس دقائق ويعتذر. هذا ليس مشكلة بالنسبة لك.' }
  ],

  /* Lückentexte für die Kapitelprüfung: (n:Lösung) im Text, bank = Auswahl für alle Lücken (jedes Wort passt nur an EINE Stelle) */
  texte: [
    {
      titel: 'Eine Karte vom Brautpaar', titelAr: 'بطاقة من العروسين',
      text: 'Liebe Familie Hassan,\nwir möchten uns ganz herzlich für die schönen Geschenke zu unserer Hochzeit (1:bedanken).\nIhr wart (2:dabei), als wir den ersten Tanz getanzt haben, und um Mitternacht haben wir zusammen das (3:Feuerwerk) gesehen.\nWir waren so (4:aufgeregt), aber es war der schönste Tag in unserem Leben. Wir haben uns (5:riesig) gefreut.\nLiebe Grüße\nNadia und Sami',
      bank: ['aufgeregt', 'bedanken', 'dabei', 'Feuerwerk', 'riesig', 'tot', 'Währung']
    },
    {
      titel: 'Mein erstes Jahr in Deutschland', titelAr: 'سنتي الأولى في ألمانيا',
      text: 'Am Anfang war alles (1:fremd) für mich. Ich hatte oft schlechte (2:Laune), weil ich meine Familie vermisst habe.\n(3:Wenn) es im Winter kalt war, wollte ich nach Hause fliegen.\nAber meine Nachbarn sind sehr (4:hilfsbereit). (5:Inzwischen) habe ich mich an das Leben hier gewöhnt und fühle mich (6:wohl).',
      bank: ['fremd', 'hilfsbereit', 'Inzwischen', 'Laune', 'Medaille', 'Sieg', 'Wenn', 'wohl']
    }
  ]
};
