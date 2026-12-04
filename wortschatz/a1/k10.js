/* Wortschatztrainer – Netzwerk neu A1, Kapitel 10 „Studium und Beruf“
   Quellen: Übungsbuch Lernwortschatz S. 136–137 + Kursbuch „kurz und klar“ S. 125.
   Zusätzlich aus dem Kapitel: der Erzieher / die Erzieherin, buchstabieren, recherchieren, passieren, Perfektformen bei den Verben, Redemittel „über Berufe sprechen“ und „telefonieren“.
   t: n = Nomen, v = Verb, x = Wort, z = Zahl, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe (nie Ablenker füreinander) */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['a1-10'] = {
  kurs: 'a1', k: 10, titel: 'Studium und Beruf', quelle: 'Lernwortschatz (ÜB S. 136–137) · kurz und klar (KB S. 125)',
  gruppen: [
    { de: 'Arbeit', ar: 'العمل' },
    { de: 'Berufe', ar: 'المهن' },
    { de: 'Arbeitsorte', ar: 'أماكن العمل' },
    { de: 'Studium', ar: 'الدراسة الجامعية' },
    { de: 'am Telefon', ar: 'على الهاتف' },
    { de: 'Veranstaltungen', ar: 'الفعاليات' },
    { de: 'andere wichtige Wörter und Wendungen', ar: 'كلمات وعبارات مهمة أخرى' }
  ],
  w: [
    // 0 Arbeit
    { g: 0, t: 'x', de: 'arbeitslos', ar: 'عاطل عن العمل', s: 'Er hat keine Arbeit. Er ist {arbeitslos}.', sa: 'ليس عنده عمل. هو عاطل عن العمل.' },
    { g: 0, t: 'n', de: 'der Arbeitsplatz', pl: 'die Arbeitsplätze', sg: 'job', ar: 'مكان العمل', s: 'Mein {Arbeitsplatz} ist im Büro.', sa: 'مكان عملي في المكتب.' },
    { g: 0, t: 'n', de: 'die Stelle', pl: 'die Stellen', sg: 'job', ar: 'الوظيفة (الشاغرة)', s: 'Ich suche eine neue {Stelle}.', sa: 'أبحث عن وظيفة جديدة.' },
    { g: 0, t: 'n', de: 'der Job', pl: 'die Jobs', sg: 'job', ar: 'الشغل (الوظيفة)', s: 'Mein {Job} macht viel Spaß.', sa: 'شغلي ممتع جدًّا.' },
    { g: 0, t: 'n', de: 'der Saison-Job', pl: 'die Saison-Jobs', sg: 'job', ar: 'العمل الموسميّ', s: 'Im Sommer arbeitet er als Kellner. Das ist ein {Saison-Job}.', sa: 'في الصيف يعمل نادلًا. هذا عمل موسميّ.' },
    { g: 0, t: 'n', de: 'die Karriere', pl: 'die Karrieren', ar: 'المسيرة المهنية', s: 'Sie möchte {Karriere} machen.', sa: 'هي تريد أن تتقدّم في مسيرتها المهنية.' },
    { g: 0, t: 'v', de: 'verdienen', f: 'hat verdient', ar: 'يكسب (مالًا)', s: 'Als Professorin {verdient} sie gut.', sa: 'بصفتها أستاذة جامعية تكسب جيدًا.', konj: { ich: 'verdiene', du: 'verdienst', er: 'verdient', Sie: 'verdienen' } },
    { g: 0, t: 'n', de: 'das Projekt', pl: 'die Projekte', ar: 'المشروع', s: 'Wir arbeiten an einem neuen {Projekt}.', sa: 'نعمل على مشروع جديد.' },
    { g: 0, t: 'n', de: 'die Aufgabe', pl: 'die Aufgaben', ar: 'المهمّة', s: 'Das ist eine schwere {Aufgabe}.', sa: 'هذه مهمّة صعبة.' },
    { g: 0, t: 'n', de: 'die Bewerbung', pl: 'die Bewerbungen', ar: 'طلب التوظيف', s: 'Ich schreibe eine {Bewerbung} für die Stelle.', sa: 'أكتب طلب توظيف للوظيفة.' },
    { g: 0, t: 'n', de: 'das Profil', pl: 'die Profile', ar: 'الملفّ الشخصيّ (على الإنترنت)', s: 'Mein {Profil} ist im Job-Portal.', sa: 'ملفّي الشخصيّ موجود في بوابة الوظائف.' },
    { g: 0, t: 'n', de: 'das Internet', ar: 'الإنترنت', s: 'Ich suche eine Stelle im {Internet}.', sa: 'أبحث عن وظيفة على الإنترنت.' },
    { g: 0, t: 'x', de: 'durch', ar: 'عن طريق / من خلال', s: 'Die Stelle habe ich {durch} ein Job-Portal gefunden.', sa: 'وجدت الوظيفة عن طريق بوابة وظائف.' },
    { g: 0, t: 'n', de: 'der Feierabend', pl: 'die Feierabende', ar: 'نهاية يوم العمل', s: 'Um 17 Uhr habe ich {Feierabend}.', sa: 'في الساعة 17 ينتهي يوم عملي.' },
    { g: 0, t: 'w', de: 'Urlaub nehmen', ar: 'يأخذ إجازة', s: 'Im August {nehme} ich Urlaub.', sa: 'في أغسطس آخذ إجازة.' },

    // 1 Berufe
    { g: 1, t: 'n', de: 'der Händler', pl: 'die Händler', ar: 'التاجر', s: 'Der {Händler} hat einen Stand auf dem Markt.', sa: 'التاجر عنده كشك في السوق.' },
    { g: 1, t: 'n', de: 'die Händlerin', pl: 'die Händlerinnen', ar: 'التاجرة', s: 'Die {Händlerin} verkauft Gemüse.', sa: 'التاجرة تبيع خضروات.' },
    { g: 1, t: 'v', de: 'verkaufen', f: 'hat verkauft', ar: 'يبيع', s: 'Er {verkauft} Obst und Gemüse.', sa: 'هو يبيع فاكهة وخضروات.', konj: { ich: 'verkaufe', du: 'verkaufst', er: 'verkauft', Sie: 'verkaufen' } },
    { g: 1, t: 'n', de: 'die Ware', pl: 'die Waren', ar: 'البضاعة', s: 'Die neue {Ware} kommt heute.', sa: 'البضاعة الجديدة تصل اليوم.' },
    { g: 1, t: 'n', de: 'der Künstler', pl: 'die Künstler', ar: 'الفنّان', s: 'Der {Künstler} malt Bilder.', sa: 'الفنّان يرسم لوحات.' },
    { g: 1, t: 'n', de: 'die Künstlerin', pl: 'die Künstlerinnen', ar: 'الفنّانة', s: 'Die {Künstlerin} malt ein Bild.', sa: 'الفنّانة ترسم لوحة.' },
    { g: 1, t: 'v', de: 'malen', f: 'hat gemalt', ar: 'يرسم (بالألوان)', s: 'Ich {male} gern Bilder.', sa: 'أحبّ رسم اللوحات.', konj: { ich: 'male', du: 'malst', er: 'malt', Sie: 'malen' } },
    { g: 1, t: 'n', de: 'der Professor', pl: 'die Professoren', ar: 'الأستاذ الجامعيّ', s: 'Der {Professor} arbeitet an der Uni.', sa: 'الأستاذ الجامعيّ يعمل في الجامعة.' },
    { g: 1, t: 'n', de: 'die Professorin', pl: 'die Professorinnen', ar: 'الأستاذة الجامعية', s: 'Die {Professorin} unterrichtet Statistik.', sa: 'الأستاذة الجامعية تُدرّس الإحصاء.' },
    { g: 1, t: 'n', de: 'der Segellehrer', pl: 'die Segellehrer', ar: 'مدرّب الإبحار الشراعيّ', s: 'Der {Segellehrer} arbeitet am See.', sa: 'مدرّب الإبحار يعمل عند البحيرة.' },
    { g: 1, t: 'n', de: 'die Segellehrerin', pl: 'die Segellehrerinnen', ar: 'مدرّبة الإبحار الشراعيّ', s: 'Die {Segellehrerin} zeigt mir das Boot.', sa: 'مدرّبة الإبحار تريني القارب.' },
    { g: 1, t: 'v', de: 'segeln', f: 'ist gesegelt', ar: 'يُبحر بقارب شراعيّ', s: 'Im Sommer {segeln} wir auf dem See.', sa: 'في الصيف نُبحر بالقارب الشراعيّ في البحيرة.', konj: { ich: 'segle', du: 'segelst', er: 'segelt', Sie: 'segeln' } },
    { g: 1, t: 'n', de: 'der Sekretär', pl: 'die Sekretäre', ar: 'السكرتير', s: 'Der {Sekretär} schreibt E-Mails und telefoniert.', sa: 'السكرتير يكتب رسائل إلكترونية ويتّصل بالهاتف.' },
    { g: 1, t: 'n', de: 'die Sekretärin', pl: 'die Sekretärinnen', ar: 'السكرتيرة', s: 'Die {Sekretärin} verbindet mich mit dem Chef.', sa: 'السكرتيرة توصلني بالمدير.' },
    { g: 1, t: 'v', de: 'betreuen', f: 'hat betreut', ar: 'يعتني بـ / يرعى', s: 'Sie {betreut} die Gäste im Hotel.', sa: 'هي تعتني بالضيوف في الفندق.', konj: { ich: 'betreue', du: 'betreust', er: 'betreut', Sie: 'betreuen' } },
    { g: 1, t: 'n', de: 'der Hotelchef', pl: 'die Hotelchefs', ar: 'مدير الفندق', s: 'Der {Hotelchef} leitet das Hotel.', sa: 'مدير الفندق يدير الفندق.' },
    { g: 1, t: 'n', de: 'die Hotelchefin', pl: 'die Hotelchefinnen', ar: 'مديرة الفندق', s: 'Die {Hotelchefin} hat 30 Mitarbeiter.', sa: 'مديرة الفندق عندها 30 موظّفًا.' },
    { g: 1, t: 'n', de: 'der Erzieher', pl: 'die Erzieher', ar: 'المربّي (في الروضة)', s: 'Der {Erzieher} arbeitet im Kindergarten.', sa: 'المربّي يعمل في الروضة.' },
    { g: 1, t: 'n', de: 'die Erzieherin', pl: 'die Erzieherinnen', ar: 'المربّية (في الروضة)', s: 'Die {Erzieherin} spielt mit den Kindern.', sa: 'المربّية تلعب مع الأطفال.' },

    // 2 Arbeitsorte
    { g: 2, t: 'n', de: 'die Baustelle', pl: 'die Baustellen', ar: 'موقع البناء', s: 'Mein Bruder arbeitet auf einer {Baustelle}.', sa: 'أخي يعمل في موقع بناء.' },
    { g: 2, t: 'n', de: 'die Computerfirma', pl: 'die Computerfirmen', ar: 'شركة الكمبيوتر', s: 'Sie programmiert in einer {Computerfirma}.', sa: 'هي تبرمج في شركة كمبيوتر.' },
    { g: 2, t: 'n', de: 'das Kaufhaus', pl: 'die Kaufhäuser', ar: 'المتجر الكبير (المول)', s: 'Im {Kaufhaus} kann man Kleidung kaufen.', sa: 'في المتجر الكبير يمكن شراء الملابس.' },
    { g: 2, t: 'n', de: 'die Werkstatt', pl: 'die Werkstätten', ar: 'الورشة', s: 'Der Mechaniker repariert das Auto in der {Werkstatt}.', sa: 'الميكانيكيّ يصلح السيارة في الورشة.' },

    // 3 Studium
    { g: 3, t: 'n', de: 'das Studium', pl: 'die Studien', ar: 'الدراسة الجامعية', s: 'Mein {Studium} dauert vier Jahre.', sa: 'دراستي الجامعية تستغرق أربع سنوات.' },
    { g: 3, t: 'n', de: 'das Semester', pl: 'die Semester', ar: 'الفصل الدراسيّ', s: 'Ich bin im dritten {Semester}.', sa: 'أنا في الفصل الدراسيّ الثالث.' },
    { g: 3, t: 'n', de: 'der Unterricht', ar: 'الحصّة (الدرس)', s: 'Der {Unterricht} beginnt um acht Uhr.', sa: 'الحصّة تبدأ في الساعة الثامنة.' },
    { g: 3, t: 'n', de: 'die Prüfung', pl: 'die Prüfungen', ar: 'الامتحان', s: 'Morgen schreibe ich eine {Prüfung}.', sa: 'غدًا أكتب امتحانًا.' },
    { g: 3, t: 'n', de: 'die Statistik', pl: 'die Statistiken', ar: 'الإحصاء', s: 'An der Uni lerne ich {Statistik}.', sa: 'في الجامعة أدرس الإحصاء.' },
    { g: 3, t: 'n', de: 'die Liste', pl: 'die Listen', ar: 'القائمة', s: 'Ich schreibe eine {Liste} für den Supermarkt.', sa: 'أكتب قائمة للسوبرماركت.' },
    { g: 3, t: 'x', de: 'fleißig', ar: 'مجتهد', s: 'Sie lernt jeden Tag. Sie ist sehr {fleißig}.', sa: 'هي تذاكر كل يوم. إنّها مجتهدة جدًّا.' },
    { g: 3, t: 'w', de: 'vorbei sein', ar: 'ينتهي (يكون قد انتهى)', s: 'Das Seminar ist um zwölf Uhr {vorbei}.', sa: 'الندوة تنتهي في الساعة الثانية عشرة.' },
    { g: 3, t: 'v', de: 'recherchieren', f: 'hat recherchiert', ar: 'يبحث (عن معلومات)', s: 'Ich {recherchiere} für das Seminar im Internet.', sa: 'أبحث عن معلومات للندوة على الإنترنت.', konj: { ich: 'recherchiere', du: 'recherchierst', er: 'recherchiert', Sie: 'recherchieren' } },

    // 4 am Telefon
    { g: 4, t: 'n', de: 'der Anruf', pl: 'die Anrufe', ar: 'المكالمة', s: 'Vielen Dank für Ihren {Anruf}.', sa: 'شكرًا جزيلًا على مكالمتك.' },
    { g: 4, t: 'n', de: 'der Anschluss', pl: 'die Anschlüsse', ar: 'الخطّ (رقم الهاتف)', s: 'Kein {Anschluss} unter dieser Nummer.', sa: 'لا يوجد خطّ بهذا الرقم.' },
    { g: 4, t: 'x', de: 'besetzt', ar: 'مشغول (الخطّ)', s: 'Ich rufe an, aber es ist {besetzt}.', sa: 'أتّصل، لكنّ الخطّ مشغول.' },
    { g: 4, t: 'v', de: 'melden', f: 'sich melden, hat sich gemeldet', ar: 'يردّ (على الهاتف) / يتواصل', s: 'Frau Weber {meldet} sich nicht.', sa: 'السيدة فيبر لا تردّ.', konj: { ich: 'melde', du: 'meldest', er: 'meldet', Sie: 'melden' } },
    { g: 4, t: 'v', de: 'nachfragen', f: 'nach|fragen', ar: 'يستفسر (يسأل مرّة أخرى)', s: 'Ich {frage} noch einmal {nach}.', sa: 'سأستفسر مرّة أخرى.' },
    { g: 4, t: 'v', de: 'verbinden', f: 'er verbindet, hat verbunden', ar: 'يوصِل (بالهاتف)', s: 'Einen Moment, ich {verbinde} Sie.', sa: 'لحظة، سأوصلك.', konj: { ich: 'verbinde', du: 'verbindest', er: 'verbindet', Sie: 'verbinden' } },
    { g: 4, t: 'n', de: 'die Durchwahl', pl: 'die Durchwahlen', ar: 'الرقم الداخليّ (التحويلة)', s: 'Die {Durchwahl} von Frau Selmicz ist 235.', sa: 'الرقم الداخليّ للسيدة زِلميتش هو 235.' },
    { g: 4, t: 'v', de: 'buchstabieren', f: 'hat buchstabiert', ar: 'يتهجّى', s: 'Können Sie Ihren Namen bitte {buchstabieren}?', sa: 'هل يمكنك أن تتهجّى اسمك من فضلك؟', konj: { ich: 'buchstabiere', du: 'buchstabierst', er: 'buchstabiert', Sie: 'buchstabieren' } },
    { g: 4, t: 'w', de: 'Können Sie mich mit Frau Selmicz verbinden?', ar: 'هل يمكنك أن توصلني بالسيدة زِلميتش؟' },
    { g: 4, t: 'w', de: 'Können Sie mir die Durchwahl von Frau Selmicz geben?', ar: 'هل يمكنك أن تعطيني الرقم الداخليّ للسيدة زِلميتش؟' },
    { g: 4, t: 'w', de: 'Ist Frau Weber da?', ar: 'هل السيدة فيبر موجودة؟' },
    { g: 4, t: 'w', de: 'Kann ich Sie etwas fragen?', ar: 'هل يمكنني أن أسألك شيئًا؟' },
    { g: 4, t: 'w', de: 'Wie bitte?', ar: 'عفوًا؟ (لم أسمع)' },
    { g: 4, t: 'w', de: 'Können Sie das bitte wiederholen?', ar: 'هل يمكنك أن تكرّر ذلك من فضلك؟' },
    { g: 4, t: 'w', de: 'Entschuldigung, das habe ich nicht verstanden.', ar: 'عفوًا، لم أفهم ذلك.' },
    { g: 4, t: 'w', de: 'Auf Wiederhören.', ar: 'مع السلامة (على الهاتف).' },

    // 5 Veranstaltungen
    { g: 5, t: 'n', de: 'die Veranstaltung', pl: 'die Veranstaltungen', ar: 'الفعالية (الحدث)', s: 'Die {Veranstaltung} beginnt um 19 Uhr.', sa: 'الفعالية تبدأ في الساعة 19.' },
    { g: 5, t: 'n', de: 'das Karussell', pl: 'die Karussells', ar: 'الدوّامة (لعبة دوّارة)', s: 'Die Kinder fahren {Karussell}.', sa: 'الأطفال يركبون الدوّامة.' },
    { g: 5, t: 'n', de: 'der Weihnachtsmarkt', pl: 'die Weihnachtsmärkte', ar: 'سوق عيد الميلاد', s: 'Im Dezember gehen wir auf den {Weihnachtsmarkt}.', sa: 'في ديسمبر نذهب إلى سوق عيد الميلاد.' },
    { g: 5, t: 'n', de: 'die Attraktion', pl: 'die Attraktionen', ar: 'المَعلَم الجذّاب', s: 'Der Zoo ist eine {Attraktion} in Berlin.', sa: 'حديقة الحيوان مَعلَم جذّاب في برلين.' },
    { g: 5, t: 'n', de: 'die Bühne', pl: 'die Bühnen', ar: 'المسرح (الخشبة)', s: 'Die Sängerin steht auf der {Bühne}.', sa: 'المغنّية تقف على خشبة المسرح.' },
    { g: 5, t: 'n', de: 'der Statist', pl: 'die Statisten', ar: 'الكومبارس (رجل)', s: 'Der {Statist} spielt in der Oper eine kleine Rolle.', sa: 'الكومبارس يؤدّي دورًا صغيرًا في الأوبرا.' },
    { g: 5, t: 'n', de: 'die Statistin', pl: 'die Statistinnen', ar: 'الكومبارس (امرأة)', s: 'Die {Statistin} steht auf der Bühne, aber sie singt nicht.', sa: 'الكومبارس تقف على المسرح، لكنّها لا تغنّي.' },
    { g: 5, t: 'n', de: 'der Zuschauer', pl: 'die Zuschauer', ar: 'المتفرّج', s: 'Die {Zuschauer} sitzen im Theater.', sa: 'المتفرّجون يجلسون في المسرح.' },
    { g: 5, t: 'n', de: 'die Zuschauerin', pl: 'die Zuschauerinnen', ar: 'المتفرّجة', s: 'Die {Zuschauerin} sitzt in der ersten Reihe.', sa: 'المتفرّجة تجلس في الصفّ الأول.' },
    { g: 5, t: 'n', de: 'die Oper', pl: 'die Opern', ar: 'الأوبرا', s: 'Heute Abend gehen wir in die {Oper}.', sa: 'الليلة نذهب إلى الأوبرا.' },
    { g: 5, t: 'v', de: 'stattfinden', f: 'statt|finden, hat stattgefunden', ar: 'يُقام (يحدث)', s: 'Das Konzert {findet} im Park {statt}.', sa: 'الحفل الموسيقيّ يُقام في الحديقة.' },

    // 6 andere wichtige Wörter und Wendungen
    { g: 6, t: 'n', de: 'der Anfang', pl: 'die Anfänge', ar: 'البداية', s: 'Am {Anfang} vom Kurs war alles neu für mich.', sa: 'في بداية الدورة كان كل شيء جديدًا عليّ.' },
    { g: 6, t: 'n', de: 'das Ende', pl: 'die Enden', ar: 'النهاية', s: 'Das {Ende} vom Film ist traurig.', sa: 'نهاية الفيلم حزينة.' },
    { g: 6, t: 'n', de: 'die Heimat', ar: 'الوطن', s: 'Meine {Heimat} ist Ägypten.', sa: 'وطني مصر.' },
    { g: 6, t: 'n', de: 'das Ausland', ar: 'الخارج (خارج البلد)', s: 'Er arbeitet im {Ausland}, nicht in Deutschland.', sa: 'هو يعمل في الخارج، لا في ألمانيا.' },
    { g: 6, t: 'n', de: 'die Ehefrau', pl: 'die Ehefrauen', ar: 'الزوجة', s: 'Das ist meine {Ehefrau} Sara.', sa: 'هذه زوجتي سارة.' },
    { g: 6, t: 'n', de: 'der Ehemann', pl: 'die Ehemänner', ar: 'الزوج', s: 'Das ist mein {Ehemann} Ali.', sa: 'هذا زوجي علي.' },
    { g: 6, t: 'x', de: 'beide', ar: 'كلاهما', s: 'Ich habe zwei Brüder. Sie wohnen {beide} in Berlin.', sa: 'عندي أخَوان. كلاهما يسكن في برلين.' },
    { g: 6, t: 'x', de: 'berühmt', ar: 'مشهور', s: 'Der Schauspieler ist sehr {berühmt}.', sa: 'الممثّل مشهور جدًّا.' },
    { g: 6, t: 'x', de: 'eilig', ar: 'مستعجل', s: 'Ich habe es {eilig}.', sa: 'أنا مستعجل.' },
    { g: 6, t: 'x', de: 'freundlich', ar: 'ودود / لطيف', s: 'Die Kollegen sind nett und {freundlich}.', sa: 'الزملاء لطفاء وودودون.' },
    { g: 6, t: 'x', de: 'leer', ar: 'فارغ', s: 'Der Kühlschrank ist {leer}. Wir müssen einkaufen.', sa: 'الثلّاجة فارغة. يجب أن نتسوّق.' },
    { g: 6, t: 'x', de: 'normal', ar: 'عاديّ', s: 'Für mich ist das ganz {normal}.', sa: 'بالنسبة لي هذا عاديّ تمامًا.' },
    { g: 6, t: 'v', de: 'fliegen', f: 'er fliegt, ist geflogen', ar: 'يطير / يسافر بالطائرة', s: 'Wir {fliegen} im Sommer nach Kairo.', sa: 'نسافر بالطائرة في الصيف إلى القاهرة.', konj: { ich: 'fliege', du: 'fliegst', er: 'fliegt', Sie: 'fliegen' } },
    { g: 6, t: 'x', de: 'früher', ar: 'في الماضي (سابقًا)', s: 'Ich habe {früher} in Kairo gewohnt.', sa: 'كنت أسكن سابقًا في القاهرة.' },
    { g: 6, t: 'x', de: 'insgesamt', ar: 'إجمالًا (المجموع)', s: 'Das kostet {insgesamt} 50 Euro.', sa: 'المجموع 50 يورو.' },
    { g: 6, t: 'x', de: 'kaum', ar: 'بالكاد', s: 'Ich habe {kaum} Zeit.', sa: 'بالكاد عندي وقت.' },
    { g: 6, t: 'v', de: 'laufen', f: 'es läuft, ist gelaufen', ar: 'يسير (الأمر) / يجري', s: 'Heute {läuft} es gut. Der Chef ist zufrieden.', sa: 'اليوم الأمور تسير جيدًا. المدير راضٍ.', konj: { ich: 'laufe', du: 'läufst', er: 'läuft', Sie: 'laufen' } },
    { g: 6, t: 'x', de: 'letzte', f: 'letzter, letztes', ar: 'الأخير', s: 'Die {letzte} Prüfung war leicht.', sa: 'الامتحان الأخير كان سهلًا.' },
    { g: 6, t: 'x', de: 'wirklich', ar: 'حقًّا', s: 'Der Job ist {wirklich} toll.', sa: 'الشغل رائع حقًّا.' },
    { g: 6, t: 'x', de: 'mal', ar: 'إذن / هيّا (لتليين الكلام)', s: 'Okay, planen wir {mal} die Präsentation.', sa: 'حسنًا، هيّا نخطّط للعرض.' },
    { g: 6, t: 'n', de: 'die Nachrichten', f: 'nur Plural', ar: 'الأخبار', s: 'Ich höre die {Nachrichten} im Radio.', sa: 'أسمع الأخبار في الراديو.' },
    { g: 6, t: 'n', de: 'die Radiosendung', pl: 'die Radiosendungen', ar: 'البرنامج الإذاعيّ', s: 'Jeden Morgen höre ich eine {Radiosendung}.', sa: 'كل صباح أسمع برنامجًا إذاعيًّا.' },
    { g: 6, t: 'w', de: 'rund ums Jahr', ar: 'طوال السنة', s: 'Der Markt ist {rund ums Jahr} offen.', sa: 'السوق مفتوح طوال السنة.' },
    { g: 6, t: 'n', de: 'der Spaziergang', pl: 'die Spaziergänge', ar: 'النزهة (على الأقدام)', s: 'Nach dem Essen machen wir einen {Spaziergang}.', sa: 'بعد الأكل نتمشّى.' },
    { g: 6, t: 'n', de: 'der Tennisplatz', pl: 'die Tennisplätze', ar: 'ملعب التنس', s: 'Wir spielen auf dem {Tennisplatz}.', sa: 'نلعب في ملعب التنس.' },
    { g: 6, t: 'v', de: 'trainieren', f: 'hat trainiert', ar: 'يتدرّب', s: 'Ich {trainiere} im Fitness-Studio.', sa: 'أتدرّب في النادي الرياضيّ.', konj: { ich: 'trainiere', du: 'trainierst', er: 'trainiert', Sie: 'trainieren' } },
    { g: 6, t: 'v', de: 'passieren', f: 'ist passiert', ar: 'يحدث', s: 'Was ist {passiert}?', sa: 'ماذا حدث؟', konj: { ich: 'passiere', du: 'passierst', er: 'passiert', Sie: 'passieren' } },
    { g: 6, t: 'w', de: 'Die Arbeit macht viel Spaß.', ar: 'العمل ممتع جدًّا.' },
    { g: 6, t: 'w', de: 'Ich verdiene nicht so viel.', ar: 'لا أكسب كثيرًا.' }
  ],

  /* Redemittel „kurz und klar“ (KB S. 125): Frage → passende Reaktion. k = Thema (Reaktionen mit anderem k sind falsch) */
  dialog: [
    { k: 'beruf', q: 'Wie ist deine Arbeit?', qa: 'كيف عملك؟', r: 'Die Arbeit macht viel Spaß.', ra: 'العمل ممتع جدًّا.' },
    { k: 'beruf', q: 'Wie sind die Kollegen?', qa: 'كيف الزملاء؟', r: 'Die Kollegen sind nett und freundlich.', ra: 'الزملاء لطفاء وودودون.' },
    { k: 'beruf', q: 'Verdienst du gut?', qa: 'هل تكسب جيدًا؟', r: 'Nein, ich verdiene nicht so viel.', ra: 'لا، لا أكسب كثيرًا.' },
    { k: 'beruf', q: 'Was gefällt dir an deinem Job?', qa: 'ماذا يعجبك في شغلك؟', r: 'Ich kann viel reisen.', ra: 'أستطيع أن أسافر كثيرًا.' },
    { k: 'telefon', q: 'Firma Schneider, guten Tag.', qa: 'شركة شنايدر، نهارك سعيد.', r: 'Guten Tag, hier ist Ali Hassan. Kann ich bitte mit Frau Weber sprechen?', ra: 'نهارك سعيد، معك علي حسن. هل يمكنني أن أتحدّث مع السيدة فيبر؟' },
    { k: 'telefon', q: 'Frau Weber ist leider nicht da.', qa: 'السيدة فيبر للأسف غير موجودة.', r: 'Können Sie mir bitte ihre Durchwahl geben?', ra: 'هل يمكنك أن تعطيني رقمها الداخليّ؟' },
    { k: 'telefon', q: 'Einen Moment, ich verbinde Sie.', qa: 'لحظة، سأوصلك.', r: 'Vielen Dank.', ra: 'شكرًا جزيلًا.' },
    { k: 'telefon', q: 'Kann ich Ihnen noch helfen?', qa: 'هل يمكنني أن أساعدك في شيء آخر؟', r: 'Nein, danke. Auf Wiederhören.', ra: 'لا، شكرًا. مع السلامة.' },
    { k: 'perfekt', q: 'Was hast du heute gemacht?', qa: 'ماذا فعلت اليوم؟', r: 'Ich habe sechs Stunden gelernt.', ra: 'ذاكرت ست ساعات.' },
    { k: 'perfekt', q: 'Wie bist du zur Arbeit gekommen?', qa: 'كيف ذهبت إلى العمل؟', r: 'Ich bin mit dem Bus gefahren.', ra: 'ذهبت بالحافلة.' },
    { k: 'perfekt', q: 'Wo hast du die Stelle gefunden?', qa: 'أين وجدت الوظيفة؟', r: 'Durch ein Job-Portal im Internet.', ra: 'عن طريق بوابة وظائف على الإنترنت.' },
    { k: 'perfekt', q: 'Wie lange hast du studiert?', qa: 'كم سنة درست في الجامعة؟', r: 'Ich habe vier Jahre studiert.', ra: 'درست أربع سنوات.' }
  ],
  dialogThemen: {
    beruf: ['über Berufe und Jobs sprechen', 'التحدّث عن المهن والوظائف'],
    telefon: ['telefonieren', 'التحدّث على الهاتف'],
    perfekt: ['über Vergangenes sprechen (Perfekt)', 'التحدّث عن الماضي (Perfekt)']
  },

  /* Situationen für die Kapitelprüfung: a = richtige Wendung (= Eintrag in w), d = 3 Ablenker, die in der Situation NICHT passen */
  sit: [
    { a: 'Wie bitte?', d: ['Auf Wiederhören.', 'Die Arbeit macht viel Spaß.', 'Ist Frau Weber da?'], s: 'Sie telefonieren. Die Verbindung ist schlecht. Sie haben den Namen nicht gehört.', sa: 'تتحدّث على الهاتف والاتّصال سيّئ، ولم تسمع الاسم.' },
    { a: 'Auf Wiederhören.', d: ['Wie bitte?', 'Kann ich Sie etwas fragen?', 'Ist Frau Weber da?'], s: 'Das Telefongespräch ist zu Ende. Wie verabschieden Sie sich?', sa: 'المكالمة انتهت. كيف تودّع؟' },
    { a: 'Können Sie mich mit Frau Selmicz verbinden?', d: ['Auf Wiederhören.', 'Die Arbeit macht viel Spaß.', 'Ich verdiene nicht so viel.'], s: 'Sie rufen in einer Firma an. Die Sekretärin ist am Telefon. Sie möchten mit Frau Selmicz sprechen.', sa: 'تتّصل بشركة والسكرتيرة على الهاتف، وتريد أن تتحدّث مع السيدة زِلميتش.' },
    { a: 'Können Sie mir die Durchwahl von Frau Selmicz geben?', d: ['Auf Wiederhören.', 'Die Arbeit macht viel Spaß.', 'Wie bitte?'], s: 'Sie möchten Frau Selmicz später direkt anrufen. Sie brauchen ihre Nummer.', sa: 'تريد أن تتّصل بالسيدة زِلميتش مباشرةً لاحقًا، وتحتاج رقمها.' },
    { a: 'Können Sie das bitte wiederholen?', d: ['Auf Wiederhören.', 'Ich verdiene nicht so viel.', 'Ist Frau Weber da?'], s: 'Die Sekretärin sagt eine Telefonnummer. Sie sagt sie sehr schnell. Sie möchten die Nummer noch einmal hören.', sa: 'السكرتيرة تقول رقم هاتف بسرعة كبيرة، وتريد أن تسمع الرقم مرّة أخرى.' },
    { a: 'Entschuldigung, das habe ich nicht verstanden.', d: ['Auf Wiederhören.', 'Die Arbeit macht viel Spaß.', 'Kann ich Sie etwas fragen?'], s: 'Ihr Kollege erklärt Ihnen ein Problem. Sie verstehen ihn nicht.', sa: 'زميلك يشرح لك مشكلة، وأنت لا تفهمه.' },
    { a: 'Ist Frau Weber da?', d: ['Auf Wiederhören.', 'Ich verdiene nicht so viel.', 'Die Arbeit macht viel Spaß.'], s: 'Sie rufen im Büro an. Sie möchten wissen: Ist Frau Weber heute im Büro?', sa: 'تتّصل بالمكتب وتريد أن تعرف هل السيدة فيبر في المكتب اليوم.' },
    { a: 'Kann ich Sie etwas fragen?', d: ['Auf Wiederhören.', 'Die Arbeit macht viel Spaß.', 'Wie bitte?'], s: 'Sie haben eine Frage an Ihren Lehrer. Wie beginnen Sie höflich?', sa: 'عندك سؤال لمعلّمك. كيف تبدأ بأدب؟' },
    { a: 'Die Arbeit macht viel Spaß.', d: ['Ich verdiene nicht so viel.', 'Auf Wiederhören.', 'Wie bitte?'], s: 'Ein Freund fragt: „Wie ist dein neuer Job?“ Sie arbeiten sehr gern dort.', sa: 'صديق يسأل: كيف شغلك الجديد؟ وأنت تحبّ العمل هناك جدًّا.' },
    { a: 'Ich verdiene nicht so viel.', d: ['Die Arbeit macht viel Spaß.', 'Auf Wiederhören.', 'Ist Frau Weber da?'], s: 'Eine Freundin fragt: „Ist dein Gehalt gut?“ Sie bekommen wenig Geld.', sa: 'صديقة تسأل: هل راتبك جيد؟ وأنت تحصل على مال قليل.' }
  ],

  /* Lückentexte für die Kapitelprüfung: (n:Lösung) im Text, bank = Auswahl für alle Lücken (jedes Wort passt nur an EINE Stelle) */
  texte: [
    {
      titel: 'Mein Job', titelAr: 'شغلي',
      text: 'Ich heiße Nadia und bin (1:Sekretärin) in einer Computerfirma.\nIch (2:verdiene) nicht so viel, aber die Arbeit macht viel (3:Spaß). Die Kollegen sind sehr (4:freundlich).\nDie Stelle habe ich (5:durch) ein Job-Portal gefunden. Um 17 Uhr habe ich (6:Feierabend).\nIm August (7:nehme) ich zwei Wochen Urlaub.',
      bank: ['durch', 'Feierabend', 'freundlich', 'nehme', 'Oper', 'segeln', 'Sekretärin', 'Spaß', 'verdiene']
    },
    {
      titel: 'Ein Tag von Ali', titelAr: 'يوم من أيام علي',
      text: 'Gestern hat Ali bei der Firma Schneider (1:angerufen). Er (2:hat) mit der Sekretärin gesprochen.\nFrau Weber war nicht da. Die Sekretärin hat ihm die (3:Durchwahl) gegeben.\nDanach ist Ali in die Stadt (4:gefahren). Am Abend (5:ist) er zu Hause geblieben.',
      bank: ['angerufen', 'Bühne', 'Durchwahl', 'gefahren', 'gemalt', 'hat', 'ist']
    }
  ]
};
