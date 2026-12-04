/* Wortschatztrainer – Netzwerk neu A2, Kapitel 2 „Nach der Schulzeit“
   Quellen: Übungsbuch Lernwortschatz S. 28–29 + Kursbuch „kurz und klar“ S. 27.
   Schwerpunkt Sprechen: 5 Rollenspiele (gespraeche), 15 Sprechkarten (fragen), Dialoge.
   Buch: der Hotelkaufmann, Plural „die Hotelkaufmänner“ (üblich auch: die Hotelkaufleute).
   Zusätzlich: das Lieblingsfach (Buch: „Lieblings-“), Redemittel „über die Schulzeit sprechen“, „Kommentare“, „zustimmen / ablehnen“.
   t: n = Nomen, v = Verb, x = Wort, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe (nie Ablenker füreinander) */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['a2-2'] = {
  kurs: 'a2', k: 2, titel: 'Nach der Schulzeit', quelle: 'Lernwortschatz (ÜB S. 28–29) · kurz und klar (KB S. 27)',
  gruppen: [
    { de: 'Schule', ar: 'المدرسة' },
    { de: 'Schulfächer', ar: 'المواد الدراسية' },
    { de: 'Schultypen', ar: 'أنواع المدارس' },
    { de: 'Berufe', ar: 'المهن' },
    { de: 'Arbeit und Beruf', ar: 'العمل والمهنة' },
    { de: 'Universität', ar: 'الجامعة' },
    { de: 'die Meinung sagen', ar: 'التعبير عن الرأي' },
    { de: 'Redemittel: über die Schulzeit sprechen, kommentieren, zustimmen und ablehnen', ar: 'تعبيرات: الحديث عن أيام المدرسة والتعليق والموافقة والرفض' },
    { de: 'andere wichtige Wörter und Wendungen', ar: 'كلمات وعبارات مهمة أخرى' }
  ],
  w: [
    // 0 Schule
    { g: 0, t: 'n', de: 'der Abschluss', pl: 'die Abschlüsse', sg: 'abschluss', ar: 'المؤهِّل الدراسيّ', s: 'Nach drei Jahren an der Uni hat sie ihren {Abschluss} gemacht.', sa: 'بعد ثلاث سنوات في الجامعة حصلت على مؤهّلها الدراسيّ.' },
    { g: 0, t: 'n', de: 'der Schulabschluss', pl: 'die Schulabschlüsse', sg: 'abschluss', ar: 'شهادة إتمام المدرسة', s: 'Ohne {Schulabschluss} findet man nur schwer eine Ausbildung.', sa: 'بدون شهادة إتمام المدرسة يصعب إيجاد تدريب مهنيّ.' },
    { g: 0, t: 'n', de: 'das Abitur', f: 'nur Singular', sg: 'abschluss', ar: 'الثانوية العامة (الأبيتور)', s: 'Mit dem {Abitur} kann man an einer Universität studieren.', sa: 'بشهادة الأبيتور يمكن الدراسة في الجامعة.' },
    { g: 0, t: 'n', de: 'das Zeugnis', pl: 'die Zeugnisse', ar: 'الشهادة (كشف الدرجات)', s: 'Am Ende vom Schuljahr bekommen alle Schüler ein {Zeugnis} mit ihren Noten.', sa: 'في نهاية العام الدراسيّ يحصل كل التلاميذ على شهادة بدرجاتهم.' },
    { g: 0, t: 'n', de: 'der Direktor', pl: 'die Direktoren', sg: 'direktor', ar: 'المدير (مدير المدرسة)', s: 'Herr Braun ist der {Direktor} von unserem Gymnasium.', sa: 'السيد براون هو مدير مدرستنا الثانوية.' },
    { g: 0, t: 'n', de: 'die Direktorin', pl: 'die Direktorinnen', sg: 'direktor', ar: 'المديرة (مديرة المدرسة)', s: 'Frau Lang leitet die Schule. Sie ist die {Direktorin}.', sa: 'السيدة لانغ تدير المدرسة. هي المديرة.' },
    { g: 0, t: 'n', de: 'der Schüler', pl: 'die Schüler', sg: 'schueler', ar: 'التلميذ', s: 'In meiner Klasse sind 25 {Schüler}.', sa: 'في فصلي 25 تلميذًا.' },
    { g: 0, t: 'n', de: 'die Schülerin', pl: 'die Schülerinnen', sg: 'schueler', ar: 'التلميذة', s: 'Meine Tochter ist {Schülerin} in der fünften Klasse.', sa: 'ابنتي تلميذة في الصف الخامس.' },
    { g: 0, t: 'n', de: 'die Klasse', pl: 'die Klassen', ar: 'الفصل (الصف)', s: 'Die Lehrerin steht vor der {Klasse}.', sa: 'المعلّمة تقف أمام الفصل.' },
    { g: 0, t: 'n', de: 'das Klassenzimmer', pl: 'die Klassenzimmer', ar: 'غرفة الفصل', s: 'Im {Klassenzimmer} stehen 30 Tische und eine Tafel.', sa: 'في غرفة الفصل 30 طاولة وسبّورة.' },
    { g: 0, t: 'n', de: 'die Dauer', f: 'nur Singular', ar: 'المدّة', s: 'Die {Dauer} der Ausbildung ist drei Jahre.', sa: 'مدّة التدريب المهنيّ ثلاث سنوات.' },
    { g: 0, t: 'n', de: 'die Unterrichtszeit', pl: 'die Unterrichtszeiten', ar: 'وقت الحصص', s: 'Die {Unterrichtszeit} ist von acht bis ein Uhr.', sa: 'وقت الحصص من الثامنة حتى الواحدة.' },
    { g: 0, t: 'n', de: 'der Stundenplan', pl: 'die Stundenpläne', ar: 'جدول الحصص', s: 'Auf dem {Stundenplan} steht: Montag, erste Stunde Mathe.', sa: 'في جدول الحصص مكتوب: الاثنين، الحصّة الأولى رياضيات.' },
    { g: 0, t: 'n', de: 'die Fremdsprache', pl: 'die Fremdsprachen', ar: 'اللغة الأجنبية', s: 'Englisch war meine erste {Fremdsprache}.', sa: 'الإنجليزية كانت أول لغة أجنبية لي.' },
    { g: 0, t: 'n', de: 'die Cafeteria', pl: 'die Cafeterien', ar: 'الكافيتريا', s: 'In der Pause essen wir in der {Cafeteria}.', sa: 'في الاستراحة نأكل في الكافيتريا.' },
    { g: 0, t: 'n', de: 'der Schulweg', pl: 'die Schulwege', ar: 'الطريق إلى المدرسة', s: 'Mein {Schulweg} war lang: Ich bin jeden Morgen 30 Minuten zu Fuß gegangen.', sa: 'طريقي إلى المدرسة كان طويلًا: كنت أمشي 30 دقيقة كل صباح.' },
    { g: 0, t: 'n', de: 'die Klassenfahrt', pl: 'die Klassenfahrten', ar: 'رحلة الفصل المدرسية', s: 'In der zehnten Klasse haben wir eine {Klassenfahrt} nach Luxor gemacht.', sa: 'في الصف العاشر قمنا برحلة مدرسية إلى الأقصر.' },
    { g: 0, t: 'n', de: 'die Ferien', f: 'nur Plural', ar: 'العطلة المدرسية', s: 'In den {Ferien} haben die Kinder keine Schule.', sa: 'في العطلة لا يذهب الأطفال إلى المدرسة.' },
    { g: 0, t: 'n', de: 'die Schuluniform', pl: 'die Schuluniformen', ar: 'الزيّ المدرسيّ', s: 'In Ägypten tragen viele Schüler eine {Schuluniform}.', sa: 'في مصر يرتدي كثير من التلاميذ زيًّا مدرسيًّا.' },
    { g: 0, t: 'x', de: 'streng', ar: 'صارم', s: 'Unser Lehrer war sehr {streng}: Im Unterricht durften wir nie sprechen.', sa: 'كان معلّمنا صارمًا جدًّا: لم يكن مسموحًا لنا أبدًا أن نتكلّم في الحصّة.' },
    { g: 0, t: 'n', de: 'die Vorbereitung', pl: 'die Vorbereitungen', ar: 'التحضير', s: 'Die {Vorbereitung} auf die Prüfung hat zwei Monate gedauert.', sa: 'التحضير للامتحان استغرق شهرين.' },
    { g: 0, t: 'v', de: 'üben', f: 'hat geübt', ar: 'يتمرّن', s: 'Ich {übe} jeden Tag die neuen Wörter.', sa: 'أتمرّن كل يوم على الكلمات الجديدة.', konj: { ich: 'übe', du: 'übst', er: 'übt', Sie: 'üben' } },
    { g: 0, t: 'n', de: 'der Vokabeltest', pl: 'die Vokabeltests', ar: 'اختبار المفردات', s: 'Morgen schreiben wir einen {Vokabeltest}. Ich muss die Wörter lernen.', sa: 'غدًا نكتب اختبار مفردات. يجب أن أحفظ الكلمات.' },

    // 1 Schulfächer
    { g: 1, t: 'n', de: 'das Fach', pl: 'die Fächer', ar: 'المادّة الدراسية', s: 'Welches {Fach} hattest du in der Schule am liebsten?', sa: 'أيّ مادّة كنت تحبّها أكثر في المدرسة؟' },
    { g: 1, t: 'n', de: 'das Lieblingsfach', pl: 'die Lieblingsfächer', f: 'Lieblings- + Nomen: das Lieblingsessen, die Lieblingsfarbe …', ar: 'المادّة المفضّلة', s: 'Mein {Lieblingsfach} war Mathe, weil ich gern rechne.', sa: 'مادّتي المفضّلة كانت الرياضيات، لأنّي أحبّ الحساب.' },
    { g: 1, t: 'x', de: 'Chemie', sg: 'fach', ar: 'الكيمياء', s: 'H₂O ist Wasser – das lernt man in {Chemie}.', sa: 'H₂O هو الماء – هذا نتعلّمه في الكيمياء.' },
    { g: 1, t: 'x', de: 'Geografie', sg: 'fach', ar: 'الجغرافيا', s: 'In {Geografie} lernen wir Länder, Flüsse und Berge kennen.', sa: 'في الجغرافيا نتعرّف على البلدان والأنهار والجبال.' },
    { g: 1, t: 'x', de: 'Geschichte', sg: 'fach', ar: 'التاريخ', s: 'In {Geschichte} lernen wir viel über die Pharaonen.', sa: 'في التاريخ نتعلّم الكثير عن الفراعنة.' },
    { g: 1, t: 'x', de: 'Informatik', sg: 'fach', ar: 'علوم الحاسوب', s: 'In {Informatik} lernen wir programmieren.', sa: 'في علوم الحاسوب نتعلّم البرمجة.' },
    { g: 1, t: 'x', de: 'Latein', sg: 'fach', ar: 'اللاتينية', s: '{Latein} ist eine sehr alte Sprache aus Rom.', sa: 'اللاتينية لغة قديمة جدًّا من روما.' },
    { g: 1, t: 'x', de: 'Kunst', f: 'auch: Kunsterziehung', sg: 'fach', ar: 'التربية الفنية (الرسم)', s: 'In {Kunst} malen und zeichnen wir.', sa: 'في التربية الفنية نرسم ونلوّن.' },
    { g: 1, t: 'x', de: 'Mathe', f: 'kurz für: Mathematik', sg: 'fach', ar: 'الرياضيات (اختصارًا)', s: 'In {Mathe} rechnen wir mit Zahlen.', sa: 'في الرياضيات نحسب بالأرقام.' },
    { g: 1, t: 'x', de: 'Physik', sg: 'fach', ar: 'الفيزياء', s: 'In {Physik} lernt man, warum ein Flugzeug fliegen kann.', sa: 'في الفيزياء نتعلّم لماذا تستطيع الطائرة أن تطير.' },
    { g: 1, t: 'x', de: 'Sozialkunde', sg: 'fach', ar: 'التربية الوطنية', s: 'In {Sozialkunde} sprechen wir über Politik und Gesellschaft.', sa: 'في التربية الوطنية نتحدّث عن السياسة والمجتمع.' },
    { g: 1, t: 'x', de: 'Wirtschaft', sg: 'fach', ar: 'الاقتصاد', s: 'In {Wirtschaft} lernt man, wie Firmen und Banken funktionieren.', sa: 'في الاقتصاد نتعلّم كيف تعمل الشركات والبنوك.' },
    { g: 1, t: 'n', de: 'die AG', pl: 'die AGs', f: 'kurz für: Arbeitsgemeinschaft', ar: 'النشاط المدرسيّ (مجموعة العمل)', s: 'Nach dem Unterricht spiele ich in einer {AG} Theater.', sa: 'بعد الحصص أمثّل المسرح في نشاط مدرسيّ.' },

    // 2 Schultypen
    { g: 2, t: 'n', de: 'die Grundschule', pl: 'die Grundschulen', sg: 'schule', ar: 'المدرسة الابتدائية', s: 'Mit sechs Jahren kommen die Kinder in die {Grundschule}.', sa: 'في سنّ السادسة يدخل الأطفال المدرسة الابتدائية.' },
    { g: 2, t: 'n', de: 'die Hauptschule', pl: 'die Hauptschulen', sg: 'schule', ar: 'المدرسة العامّة (Hauptschule)', s: 'Die {Hauptschule} geht meistens bis zur neunten Klasse.', sa: 'الـ Hauptschule تستمرّ غالبًا حتى الصف التاسع.' },
    { g: 2, t: 'n', de: 'die Realschule', pl: 'die Realschulen', sg: 'schule', ar: 'المدرسة المتوسّطة (Realschule)', s: 'Die {Realschule} endet nach der zehnten Klasse.', sa: 'الـ Realschule تنتهي بعد الصف العاشر.' },
    { g: 2, t: 'n', de: 'das Gymnasium', pl: 'die Gymnasien', sg: 'schule', ar: 'المدرسة الثانوية (Gymnasium)', s: 'Am {Gymnasium} macht man das Abitur.', sa: 'في الـ Gymnasium يحصل المرء على الأبيتور.' },
    { g: 2, t: 'n', de: 'die Gesamtschule', pl: 'die Gesamtschulen', sg: 'schule', ar: 'المدرسة الشاملة', s: 'In der {Gesamtschule} lernen alle Schüler zusammen.', sa: 'في المدرسة الشاملة يتعلّم كل التلاميذ معًا.' },
    { g: 2, t: 'n', de: 'die Berufsschule', pl: 'die Berufsschulen', sg: 'schule', ar: 'المدرسة المهنية', s: 'Azubis gehen ein- oder zweimal pro Woche in die {Berufsschule}.', sa: 'المتدرّبون يذهبون مرة أو مرتين في الأسبوع إلى المدرسة المهنية.' },
    { g: 2, t: 'n', de: 'das Schulsystem', pl: 'die Schulsysteme', ar: 'النظام المدرسيّ', s: 'Das deutsche {Schulsystem} ist für viele Eltern kompliziert.', sa: 'النظام المدرسيّ الألمانيّ معقّد لكثير من الآباء.' },
    { g: 2, t: 'n', de: 'das Bundesland', pl: 'die Bundesländer', ar: 'الولاية (في ألمانيا)', s: 'Deutschland hat 16 {Bundesländer}.', sa: 'ألمانيا فيها 16 ولاية.' },

    // 3 Berufe
    { g: 3, t: 'n', de: 'der Altenpfleger', pl: 'die Altenpfleger', ar: 'ممرّض رعاية المسنّين', s: 'Der {Altenpfleger} hilft alten Menschen im Seniorenheim.', sa: 'ممرّض رعاية المسنّين يساعد كبار السنّ في دار المسنّين.' },
    { g: 3, t: 'n', de: 'die Arzthelferin', pl: 'die Arzthelferinnen', ar: 'مساعدة الطبيب', s: 'Die {Arzthelferin} gibt den Patienten in der Praxis einen Termin.', sa: 'مساعدة الطبيب تعطي المرضى موعدًا في العيادة.' },
    { g: 3, t: 'n', de: 'das Au-pair', pl: 'die Au-pairs', ar: 'الأو بير (شابّ يعيش مع عائلة ويرعى أطفالها)', s: 'Als {Au-pair} lebt man ein Jahr bei einer Familie und passt auf die Kinder auf.', sa: 'كـ«أو بير» يعيش المرء سنة عند عائلة ويرعى الأطفال.' },
    { g: 3, t: 'n', de: 'der Englischlehrer', pl: 'die Englischlehrer', ar: 'مدرّس اللغة الإنجليزية', s: 'Unser {Englischlehrer} kommt aus London.', sa: 'مدرّس الإنجليزية عندنا من لندن.' },
    { g: 3, t: 'n', de: 'die Gärtnerin', pl: 'die Gärtnerinnen', ar: 'البستانية', s: 'Die {Gärtnerin} pflegt die Blumen und Bäume im Park.', sa: 'البستانية تعتني بالزهور والأشجار في الحديقة العامة.' },
    { g: 3, t: 'n', de: 'der Grafiker', pl: 'die Grafiker', ar: 'مصمّم الجرافيك', s: 'Der {Grafiker} gestaltet Plakate am Computer.', sa: 'مصمّم الجرافيك يصمّم الملصقات على الكمبيوتر.' },
    { g: 3, t: 'n', de: 'der Hotelkaufmann', pl: 'die Hotelkaufmänner', f: 'Plural: die Hotelkaufmänner / die Hotelkaufleute', sg: 'hotel', ar: 'موظّف الإدارة الفندقية', s: 'Der {Hotelkaufmann} arbeitet an der Rezeption und begrüßt die Gäste.', sa: 'موظّف الإدارة الفندقية يعمل في الاستقبال ويرحّب بالضيوف.' },
    { g: 3, t: 'n', de: 'die Hotelkauffrau', pl: 'die Hotelkauffrauen', sg: 'hotel', ar: 'موظّفة الإدارة الفندقية', s: 'Die {Hotelkauffrau} plant im Hotel Feiern und Konferenzen.', sa: 'موظّفة الإدارة الفندقية تخطّط الحفلات والمؤتمرات في الفندق.' },
    { g: 3, t: 'n', de: 'die Krankenschwester', pl: 'die Krankenschwestern', sg: 'pflege', ar: 'الممرّضة', s: 'Die {Krankenschwester} misst im Krankenhaus das Fieber.', sa: 'الممرّضة تقيس الحرارة في المستشفى.' },
    { g: 3, t: 'n', de: 'der Krankenpfleger', pl: 'die Krankenpfleger', sg: 'pflege', ar: 'الممرّض', s: 'Der {Krankenpfleger} arbeitet im Krankenhaus oft in der Nacht.', sa: 'الممرّض يعمل في المستشفى ليلًا في كثير من الأحيان.' },

    // 4 Arbeit und Beruf
    { g: 4, t: 'n', de: 'die Arbeitswelt', f: 'nur Singular', ar: 'عالم العمل', s: 'Durch Computer ändert sich die {Arbeitswelt} sehr schnell.', sa: 'بسبب الكمبيوتر يتغيّر عالم العمل بسرعة كبيرة.' },
    { g: 4, t: 'n', de: 'der Auszubildende', pl: 'die Auszubildenden', f: 'die Auszubildende · ein Auszubildender', sg: 'azubi', ar: 'المتدرّب المهنيّ', s: 'Der {Auszubildende} lernt drei Jahre in der Firma und in der Berufsschule.', sa: 'المتدرّب المهنيّ يتعلّم ثلاث سنوات في الشركة وفي المدرسة المهنية.' },
    { g: 4, t: 'n', de: 'der Azubi', pl: 'die Azubis', f: 'kurz für: der/die Auszubildende', sg: 'azubi', ar: 'المتدرّب (اختصارًا)', s: 'Unser neuer {Azubi} ist erst 17 Jahre alt.', sa: 'متدرّبنا الجديد عمره 17 سنة فقط.' },
    { g: 4, t: 'n', de: 'die Lehre', pl: 'die Lehren', ar: 'التلمذة المهنية', s: 'Mein Bruder macht eine {Lehre} als Bäcker.', sa: 'أخي يتعلّم مهنة الخبّاز (تلمذة مهنية).' },
    { g: 4, t: 'n', de: 'die Berufserfahrung', f: 'nur Singular', ar: 'الخبرة المهنية', s: 'Für diese Stelle braucht man drei Jahre {Berufserfahrung}.', sa: 'لهذه الوظيفة يحتاج المرء خبرة مهنية ثلاث سنوات.' },
    { g: 4, t: 'n', de: 'die Erfahrung', pl: 'die Erfahrungen', ar: 'التجربة', s: 'Im Ausland habe ich viele gute {Erfahrungen} gemacht.', sa: 'في الخارج مررت بتجارب جيدة كثيرة.' },
    { g: 4, t: 'n', de: 'das Berufsleben', f: 'nur Singular', ar: 'الحياة المهنية', s: 'Nach dem Studium beginnt das {Berufsleben}.', sa: 'بعد الدراسة تبدأ الحياة المهنية.' },
    { g: 4, t: 'n', de: 'das Handwerk', f: 'nur Singular', ar: 'الحِرَف اليدوية', s: 'Bäcker, Maler und Tischler arbeiten im {Handwerk}.', sa: 'الخبّاز والدهّان والنجّار يعملون في الحِرَف اليدوية.' },
    { g: 4, t: 'v', de: 'jobben', f: 'hat gejobbt', ar: 'يعمل عملًا مؤقّتًا', s: 'In den Ferien {jobbe} ich in einem Café.', sa: 'في العطلة أعمل عملًا مؤقّتًا في مقهى.', konj: { ich: 'jobbe', du: 'jobbst', er: 'jobbt', Sie: 'jobben' } },
    { g: 4, t: 'n', de: 'die Messe', pl: 'die Messen', ar: 'المعرض التجاريّ', s: 'Auf der {Messe} in Hannover zeigen Firmen ihre neuen Produkte.', sa: 'في المعرض التجاريّ في هانوفر تعرض الشركات منتجاتها الجديدة.' },
    { g: 4, t: 'n', de: 'die Arztpraxis', pl: 'die Arztpraxen', ar: 'عيادة الطبيب', s: 'Meine Schwester arbeitet als Arzthelferin in einer {Arztpraxis}.', sa: 'أختي تعمل مساعدة طبيب في عيادة.' },
    { g: 4, t: 'n', de: 'das Reisebüro', pl: 'die Reisebüros', ar: 'وكالة السفر', s: 'Im {Reisebüro} buchen wir eine Reise nach Assuan.', sa: 'في وكالة السفر نحجز رحلة إلى أسوان.' },
    { g: 4, t: 'n', de: 'die Werbeagentur', pl: 'die Werbeagenturen', ar: 'وكالة الإعلانات', s: 'Der Grafiker arbeitet in einer {Werbeagentur} und macht Werbung für Firmen.', sa: 'مصمّم الجرافيك يعمل في وكالة إعلانات ويصمّم إعلانات للشركات.' },

    // 5 Universität
    { g: 5, t: 'x', de: 'Jura', sg: 'studium', ar: 'الحقوق (القانون)', s: 'Sie hat {Jura} studiert und ist jetzt Anwältin.', sa: 'درست الحقوق وهي الآن محامية.' },
    { g: 5, t: 'x', de: 'Medizin', sg: 'studium', ar: 'الطبّ', s: 'Wer Arzt werden will, muss {Medizin} studieren.', sa: 'من يريد أن يصبح طبيبًا يجب أن يدرس الطبّ.' },
    { g: 5, t: 'n', de: 'die Vorlesung', pl: 'die Vorlesungen', ar: 'المحاضرة', s: 'Die {Vorlesung} beginnt um zehn Uhr im großen Saal.', sa: 'المحاضرة تبدأ الساعة العاشرة في القاعة الكبيرة.' },
    { g: 5, t: 'w', de: 'eine Vorlesung besuchen', ar: 'يحضر محاضرة', s: 'Heute {besuche} ich eine Vorlesung über Geschichte.', sa: 'اليوم أحضر محاضرة عن التاريخ.' },

    // 6 die Meinung sagen
    { g: 6, t: 'w', de: 'seine Meinung sagen', ar: 'يقول رأيه', s: 'In der Diskussion {sagt} jeder seine Meinung.', sa: 'في النقاش يقول كل واحد رأيه.' },
    { g: 6, t: 'n', de: 'die Meinung', pl: 'die Meinungen', ar: 'الرأي', s: 'Was ist deine {Meinung}? Findest du Schuluniformen gut?', sa: 'ما رأيك؟ هل تجد الزيّ المدرسيّ جيدًا؟' },
    { g: 6, t: 'v', de: 'ablehnen', f: 'ab|lehnen, hat abgelehnt', ar: 'يرفض', s: 'Ich {lehne} den Vorschlag {ab}, weil er zu teuer ist.', sa: 'أرفض الاقتراح، لأنّه مكلف جدًّا.' },
    { g: 6, t: 'v', de: 'zustimmen', f: 'zu|stimmen (+ D.), hat zugestimmt', ar: 'يوافق (على رأي)', s: 'Du hast recht. Ich {stimme} dir {zu}.', sa: 'معك حقّ. أوافقك الرأي.' },
    { g: 6, t: 'x', de: 'nützlich', ar: 'مفيد', s: 'Ein Wörterbuch ist beim Deutschlernen sehr {nützlich}.', sa: 'القاموس مفيد جدًّا في تعلّم الألمانية.' },
    { g: 6, t: 'x', de: 'witzig', ar: 'ظريف (مضحك)', s: 'Der Lehrer hat viele Witze erzählt. Er war sehr {witzig}.', sa: 'المعلّم حكى نكتًا كثيرة. كان ظريفًا جدًّا.' },
    { g: 6, t: 'x', de: 'furchtbar', ar: 'فظيع', s: 'Das Essen in der Cafeteria war {furchtbar}. Niemand wollte es essen.', sa: 'الأكل في الكافيتريا كان فظيعًا. لم يُرد أحد أن يأكله.' },
    { g: 6, t: 'x', de: 'schlecht', ar: 'سيّئ', s: 'Ich finde die Idee nicht {schlecht}. Wir können es probieren.', sa: 'لا أجد الفكرة سيئة. يمكننا أن نجرّب.' },
    { g: 6, t: 'x', de: 'wütend', ar: 'غاضب', s: 'Ich habe sein Handy verloren. Jetzt ist er sehr {wütend}.', sa: 'أضعت هاتفه. الآن هو غاضب جدًّا.' },
    { g: 6, t: 'n', de: 'die Hauptsache', pl: 'die Hauptsachen', ar: 'الأهمّ (الشيء الأساسيّ)', s: 'Die Arbeit ist schwer, aber egal: {Hauptsache}, sie macht Spaß!', sa: 'العمل صعب، لكن لا يهمّ: الأهمّ أنّه ممتع!' },
    { g: 6, t: 'v', de: 'überraschen', f: 'hat überrascht', ar: 'يفاجئ', s: 'Meine Freunde {überraschen} mich zum Geburtstag mit einer Party.', sa: 'أصدقائي يفاجئونني في عيد ميلادي بحفلة.', konj: { ich: 'überrasche', du: 'überraschst', er: 'überrascht', Sie: 'überraschen' } },
    { g: 6, t: 'w', de: 'überrascht sein', ar: 'يكون متفاجئًا', s: 'Ich habe eine Eins in Physik bekommen. Ich bin total {überrascht}!', sa: 'حصلت على درجة ممتاز في الفيزياء. أنا متفاجئ تمامًا!' },
    { g: 6, t: 'n', de: 'die Gemeinsamkeit', pl: 'die Gemeinsamkeiten', ar: 'الشيء المشترك', s: 'Wir haben eine {Gemeinsamkeit}: Wir lieben beide Fußball.', sa: 'بيننا شيء مشترك: كلانا يحبّ كرة القدم.' },
    { g: 6, t: 'n', de: 'der Unterschied', pl: 'die Unterschiede', ar: 'الفرق', s: 'Was ist der {Unterschied} zwischen einer Realschule und einem Gymnasium?', sa: 'ما الفرق بين الـ Realschule والـ Gymnasium؟' },
    { g: 6, t: 'x', de: 'wahrscheinlich', ar: 'على الأرجح', s: 'Es ist schon elf Uhr. Er kommt {wahrscheinlich} nicht mehr.', sa: 'الساعة الآن الحادية عشرة. على الأرجح لن يأتي.' },
    { g: 6, t: 'x', de: 'wenigstens', ar: 'على الأقلّ', s: 'Ich habe die Prüfung nicht bestanden, aber {wenigstens} habe ich viel gelernt.', sa: 'لم أنجح في الامتحان، لكنّي على الأقلّ تعلّمت الكثير.' },
    { g: 6, t: 'x', de: 'ziemlich', ar: 'إلى حدٍّ كبير', s: 'Die Prüfung war {ziemlich} schwer, aber ich habe sie bestanden.', sa: 'الامتحان كان صعبًا إلى حدٍّ كبير، لكنّي نجحت فيه.' },
    { g: 6, t: 'w', de: 'zum Beispiel', f: 'kurz: z. B.', ar: 'على سبيل المثال', s: 'Ich mag viele Fächer, {zum} {Beispiel} Chemie und Physik.', sa: 'أحبّ مواد كثيرة، على سبيل المثال الكيمياء والفيزياء.' },

    // 7 Redemittel (KB „kurz und klar“)
    { g: 7, t: 'w', de: 'Musstest du eine Schuluniform tragen?', ar: 'هل كان عليك أن ترتدي زيًّا مدرسيًّا؟' },
    { g: 7, t: 'w', de: 'Konntest du am Wochenende Sport machen?', ar: 'هل كنت تستطيع ممارسة الرياضة في نهاية الأسبوع؟' },
    { g: 7, t: 'w', de: 'Durftest du am Abend Freunde treffen?', ar: 'هل كان مسموحًا لك أن تقابل أصدقاءك في المساء؟' },
    { g: 7, t: 'w', de: 'Das kenne ich gut.', ar: 'أعرف هذا جيدًا.' },
    { g: 7, t: 'w', de: 'Das überrascht mich.', ar: 'هذا يفاجئني.' },
    { g: 7, t: 'w', de: 'Das kann ich gut verstehen.', ar: 'أستطيع أن أفهم ذلك جيدًا.' },
    { g: 7, t: 'w', de: 'Das war bei mir auch so.', ar: 'كان الأمر كذلك عندي أيضًا.' },
    { g: 7, t: 'w', de: 'Das ist ja lustig!', ar: 'هذا مضحك فعلًا!' },
    { g: 7, t: 'w', de: 'Das ist meine Meinung.', ar: 'هذا رأيي.' },
    { g: 7, t: 'w', de: 'Das stimmt.', ar: 'هذا صحيح.' },
    { g: 7, t: 'w', de: 'Genau.', ar: 'بالضبط.' },
    { g: 7, t: 'w', de: 'Das stimmt nicht.', ar: 'هذا غير صحيح.' },
    { g: 7, t: 'w', de: 'So einfach ist das nicht.', ar: 'الأمر ليس بهذه البساطة.' },
    { g: 7, t: 'w', de: 'Das sehe ich anders.', ar: 'أنا أرى الأمر بشكل مختلف.' },

    // 8 andere wichtige Wörter und Wendungen
    { g: 8, t: 'v', de: 'ausschlafen', f: 'aus|schlafen, er schläft aus, hat ausgeschlafen', ar: 'ينام حتى يشبع نومًا', s: 'Am Sonntag muss ich nicht arbeiten. Da {schlafe} ich lange {aus}.', sa: 'يوم الأحد لا أعمل. فأنام طويلًا حتى أشبع نومًا.' },
    { g: 8, t: 'n', de: 'die Behinderung', pl: 'die Behinderungen', ar: 'الإعاقة', s: 'Sie hat eine {Behinderung}: Sie kann nicht sehen.', sa: 'عندها إعاقة: لا تستطيع أن ترى.' },
    { g: 8, t: 'n', de: 'der Rollstuhl', pl: 'die Rollstühle', ar: 'الكرسيّ المتحرّك', s: 'Er kann nicht laufen. Er fährt mit dem {Rollstuhl}.', sa: 'لا يستطيع المشي. يتنقّل بالكرسيّ المتحرّك.' },
    { g: 8, t: 'x', de: 'ehrlich', ar: 'حقًّا؟ (بصراحة)', s: 'Ich musste nie Hausaufgaben machen. – {Ehrlich}? Das glaube ich nicht!', sa: 'لم يكن عليّ أبدًا أن أعمل واجبات. – حقًّا؟ لا أصدّق ذلك!' },
    { g: 8, t: 'n', de: 'die Erholung', f: 'nur Singular', ar: 'الاستجمام (الراحة)', s: 'Nach den Prüfungen brauche ich ein bisschen {Erholung}.', sa: 'بعد الامتحانات أحتاج إلى قليل من الراحة.' },
    { g: 8, t: 'n', de: 'die Erinnerung', pl: 'die Erinnerungen', ar: 'الذكرى', s: 'Ich habe schöne {Erinnerungen} an meine Schulzeit.', sa: 'عندي ذكريات جميلة عن أيام المدرسة.' },
    { g: 8, t: 'n', de: 'die Weltreise', pl: 'die Weltreisen', ar: 'الرحلة حول العالم', s: 'Nach dem Abitur hat er eine {Weltreise} gemacht.', sa: 'بعد الأبيتور قام برحلة حول العالم.' },
    { g: 8, t: 'x', de: 'erwachsen', ar: 'بالغ (راشد)', s: 'Mit 18 Jahren ist man in Deutschland {erwachsen}.', sa: 'في سنّ الثامنة عشرة يكون المرء راشدًا في ألمانيا.' },
    { g: 8, t: 'x', de: 'unabhängig', ar: 'مستقلّ', s: 'Ich verdiene mein eigenes Geld. Ich bin {unabhängig} von meinen Eltern.', sa: 'أكسب مالي بنفسي. أنا مستقلّ عن والديّ.' },
    { g: 8, t: 'x', de: 'freiwillig', ar: 'تطوّعًا (بإرادته)', s: 'Niemand muss mitmachen. Die Arbeit im Verein ist {freiwillig}.', sa: 'لا أحد مُلزَم بالمشاركة. العمل في الجمعية تطوّعيّ.' },
    { g: 8, t: 'x', de: 'sozial', ar: 'اجتماعيّ', s: 'Er hilft gern anderen Menschen. Er ist sehr {sozial}.', sa: 'يحبّ مساعدة الآخرين. هو اجتماعيّ جدًّا.' },
    { g: 8, t: 'n', de: 'die Grafik', pl: 'die Grafiken', ar: 'الرسم البيانيّ', s: 'Sehen Sie die {Grafik} an: Wie viele Schüler machen Abitur?', sa: 'انظر إلى الرسم البيانيّ: كم تلميذًا يحصل على الأبيتور؟' },
    { g: 8, t: 'x', de: 'heute', f: 'heute noch = bis jetzt', ar: 'حتى اليوم', s: 'Mit vielen Schulfreunden habe ich {heute} noch Kontakt.', sa: 'ما زلت حتى اليوم على تواصل مع كثير من أصدقاء المدرسة.' },
    { g: 8, t: 'w', de: 'erst mal', ar: 'في البداية (أوّلًا)', s: 'Nach dem Abitur mache ich {erst} {mal} Urlaub.', sa: 'بعد الأبيتور سأقضي أوّلًا إجازة.' },
    { g: 8, t: 'x', de: 'paar', f: 'alle paar Wochen / ein paar', ar: 'بضعة', s: 'Alle {paar} Wochen habe ich ein Wochenende frei.', sa: 'كل بضعة أسابيع تكون عندي عطلة نهاية أسبوع.' },
    { g: 8, t: 'n', de: 'der Kontakt', pl: 'die Kontakte', ar: 'التواصل', s: 'Meine Freunde und ich haben viel {Kontakt} über WhatsApp.', sa: 'أنا وأصدقائي على تواصل كثير عبر واتساب.' },
    { g: 8, t: 'v', de: 'verlieren', f: 'er verliert, hat verloren', ar: 'يفقد (يُضيع)', s: 'Nach der Schulzeit {verliert} man oft den Kontakt zu alten Freunden.', sa: 'بعد أيام المدرسة يفقد المرء غالبًا التواصل مع الأصدقاء القدامى.', konj: { ich: 'verliere', du: 'verlierst', er: 'verliert', Sie: 'verlieren' } },
    { g: 8, t: 'x', de: 'je', ar: 'لكلٍّ', s: 'Notieren Sie {je} zwei Wörter zu jedem Fach.', sa: 'اكتب كلمتين لكل مادّة.' }
  ],

  /* Redemittel „kurz und klar“ (KB S. 27): Frage/Aussage → passende Reaktion. k = Thema (Reaktionen mit anderem k sind falsch) */
  dialog: [
    { k: 'schulzeit', q: 'Wie lange musstest du jeden Tag Hausaufgaben machen?', qa: 'كم من الوقت كان عليك أن تعمل الواجبات كل يوم؟', r: 'Zwei Stunden am Tag.', ra: 'ساعتين في اليوم.' },
    { k: 'schulzeit', q: 'Konntest du am Wochenende Sport machen?', qa: 'هل كنت تستطيع ممارسة الرياضة في نهاية الأسبوع؟', r: 'Ja, am Wochenende hatte ich Zeit.', ra: 'نعم، في نهاية الأسبوع كان عندي وقت.' },
    { k: 'schulzeit', q: 'Durftest du am Abend Freunde treffen?', qa: 'هل كان مسموحًا لك أن تقابل أصدقاءك في المساء؟', r: 'Nein, nur am Wochenende.', ra: 'لا، فقط في نهاية الأسبوع.' },
    { k: 'schulzeit', q: 'Musstest du eine Schuluniform tragen?', qa: 'هل كان عليك أن ترتدي زيًّا مدرسيًّا؟', r: 'Nein, ich konnte meine Kleidung selbst wählen.', ra: 'لا، كنت أستطيع اختيار ملابسي بنفسي.' },
    { k: 'schulzeit', q: 'Was war dein Lieblingsfach?', qa: 'ما كانت مادّتك المفضّلة؟', r: 'Geografie. Ich wollte immer die Welt kennenlernen.', ra: 'الجغرافيا. كنت أريد دائمًا أن أتعرّف على العالم.' },
    { k: 'schulzeit', q: 'Wie war dein Schulweg?', qa: 'كيف كان طريقك إلى المدرسة؟', r: 'Ziemlich lang. Ich musste eine Stunde mit dem Bus fahren.', ra: 'طويل إلى حدٍّ كبير. كان عليّ أن أركب الحافلة ساعة.' },
    { k: 'schulzeit', q: 'Welche Fremdsprache hast du in der Schule gelernt?', qa: 'أيّ لغة أجنبية تعلّمت في المدرسة؟', r: 'Englisch und ein bisschen Französisch.', ra: 'الإنجليزية وقليلًا من الفرنسية.' },
    { k: 'reagieren', q: 'Ich musste jeden Tag eine Schuluniform tragen.', qa: 'كان عليّ أن أرتدي زيًّا مدرسيًّا كل يوم.', r: 'Das war bei mir auch so.', ra: 'كان الأمر كذلك عندي أيضًا.' },
    { k: 'reagieren', q: 'Ich hatte nie Hausaufgaben.', qa: 'لم يكن عندي واجبات أبدًا.', r: 'Ehrlich? Das überrascht mich.', ra: 'حقًّا؟ هذا يفاجئني.' },
    { k: 'reagieren', q: 'Mein Lehrer war sehr streng. Ich hatte oft Angst.', qa: 'كان معلّمي صارمًا جدًّا. كنت خائفًا كثيرًا.', r: 'Das kann ich gut verstehen.', ra: 'أستطيع أن أفهم ذلك جيدًا.' },
    { k: 'reagieren', q: 'Unser Lehrer hat im Unterricht immer gesungen.', qa: 'معلّمنا كان يغنّي دائمًا في الحصّة.', r: 'Das ist ja lustig!', ra: 'هذا مضحك فعلًا!' },
    { k: 'reagieren', q: 'Ich finde, Fremdsprachen sind sehr nützlich.', qa: 'أرى أنّ اللغات الأجنبية مفيدة جدًّا.', r: 'Das stimmt. Mit Englisch findet man leichter Arbeit.', ra: 'هذا صحيح. بالإنجليزية يجد المرء عملًا بسهولة أكبر.' },
    { k: 'reagieren', q: 'Schuluniformen sind furchtbar.', qa: 'الزيّ المدرسيّ فظيع.', r: 'Das sehe ich anders. Alle Schüler sind dann gleich.', ra: 'أنا أرى الأمر بشكل مختلف. فكل التلاميذ يكونون متساوين.' },
    { k: 'reagieren', q: 'Jeder kann ohne Abitur Arzt werden.', qa: 'كل واحد يمكن أن يصبح طبيبًا بدون أبيتور.', r: 'Das stimmt nicht. Für Medizin braucht man das Abitur.', ra: 'هذا غير صحيح. لدراسة الطبّ يحتاج المرء الأبيتور.' },
    { k: 'reagieren', q: 'Man lernt eine Sprache ganz schnell, man muss nur wollen.', qa: 'يتعلّم المرء اللغة بسرعة كبيرة، يكفي أن يريد ذلك.', r: 'So einfach ist das nicht. Man muss jeden Tag üben.', ra: 'الأمر ليس بهذه البساطة. يجب أن يتمرّن المرء كل يوم.' },
    { k: 'ausbildung', q: 'Wie lange dauert die Ausbildung zur Arzthelferin?', qa: 'كم يستغرق التدريب المهنيّ لتصبحي مساعدة طبيب؟', r: 'Sie dauert drei Jahre.', ra: 'يستغرق ثلاث سنوات.' },
    { k: 'ausbildung', q: 'Wo macht man die Ausbildung zum Grafiker?', qa: 'أين يقوم المرء بالتدريب المهنيّ ليصبح مصمّم جرافيك؟', r: 'In einer Werbeagentur und in der Berufsschule.', ra: 'في وكالة إعلانات وفي المدرسة المهنية.' },
    { k: 'ausbildung', q: 'Was lernt man in der Ausbildung zur Hotelkauffrau?', qa: 'ماذا يتعلّم المرء في التدريب المهنيّ لتصبح موظّفة فندق؟', r: 'Man lernt, wie man Gäste empfängt und Feiern plant.', ra: 'يتعلّم المرء كيف يستقبل الضيوف ويخطّط الحفلات.' },
    { k: 'ausbildung', q: 'Hast du schon Berufserfahrung?', qa: 'هل عندك خبرة مهنية بالفعل؟', r: 'Ja, ich habe zwei Jahre in einem Reisebüro gearbeitet.', ra: 'نعم، عملت سنتين في وكالة سفر.' },
    { k: 'uni', q: 'Was hast du nach dem Abitur gemacht?', qa: 'ماذا فعلت بعد الأبيتور؟', r: 'Ich war ein Jahr als Au-pair in England.', ra: 'كنت سنة «أو بير» في إنجلترا.' },
    { k: 'uni', q: 'Was hast du studiert?', qa: 'ماذا درست؟', r: 'Ich habe in Kairo Jura studiert.', ra: 'درست الحقوق في القاهرة.' },
    { k: 'uni', q: 'Seit wann gibt es die Universität?', qa: 'منذ متى توجد الجامعة؟', r: 'Die Universität gibt es seit über hundert Jahren.', ra: 'الجامعة موجودة منذ أكثر من مئة عام.' },
    { k: 'uni', q: 'Wofür ist die Universität bekannt?', qa: 'بماذا تشتهر الجامعة؟', r: 'Sie ist bekannt für Medizin.', ra: 'إنّها مشهورة بالطبّ.' },
    { k: 'uni', q: 'Wie viele Studenten hat die Universität?', qa: 'كم طالبًا في الجامعة؟', r: 'Sie hat ungefähr 30 000 Studenten.', ra: 'فيها حوالي 30 000 طالب.' }
  ],
  dialogThemen: {
    schulzeit: ['über die Schulzeit sprechen (Modalverben im Präteritum)', 'الحديث عن أيام المدرسة (الأفعال المساعدة في الماضي)'],
    reagieren: ['kommentieren, zustimmen und ablehnen', 'التعليق والموافقة والرفض'],
    ausbildung: ['eine Ausbildung vorstellen', 'تقديم تدريب مهنيّ'],
    uni: ['eine Universität präsentieren', 'تقديم جامعة']
  },

  /* Rollenspiele: Sie spielen B. d = zwei Sätze, die an dieser Stelle NICHT passen */
  gespraeche: [
    {
      titel: 'Wie war deine Schulzeit?', titelAr: 'كيف كانت أيام مدرستك؟', a: 'Sophie', b: 'Sie',
      sit: 'In der Pause im Deutschkurs spricht Ihre Kollegin Sophie mit Ihnen über die Schulzeit.', sitAr: 'في الاستراحة في دورة الألمانية تتحدّث زميلتك صوفي معك عن أيام المدرسة.',
      zeilen: [
        { p: 'a', de: 'Sag mal, wo bist du zur Schule gegangen?', ar: 'قل لي، أين ذهبت إلى المدرسة؟' },
        { p: 'b', de: 'In Ägypten, in Mansura. Ich war zwölf Jahre in der Schule.', ar: 'في مصر، في المنصورة. كنت في المدرسة اثنتي عشرة سنة.', d: ['Ich mache eine Ausbildung zum Koch.', 'Die Vorlesung beginnt um zehn Uhr.'] },
        { p: 'a', de: 'Musstest du eine Schuluniform tragen?', ar: 'هل كان عليك أن ترتدي زيًّا مدرسيًّا؟' },
        { p: 'b', de: 'Ja, jeden Tag. Ich musste immer ein weißes Hemd und eine blaue Hose tragen.', ar: 'نعم، كل يوم. كان عليّ دائمًا أن أرتدي قميصًا أبيض وبنطالًا أزرق.', d: ['Ja, ich trage gern Sportschuhe.', 'Nein, ich habe kein Abitur.'] },
        { p: 'a', de: 'Das ist interessant! Bei uns gab es keine Uniform. Was war dein Lieblingsfach?', ar: 'هذا مثير للاهتمام! عندنا لم يكن هناك زيّ موحّد. ما كانت مادّتك المفضّلة؟' },
        { p: 'b', de: 'Geschichte. Ich wollte alles über die Pharaonen wissen.', ar: 'التاريخ. كنت أريد أن أعرف كل شيء عن الفراعنة.', d: ['Mein Schulweg war sehr lang.', 'Ich habe zwei Geschwister.'] },
        { p: 'a', de: 'Und durftest du am Abend Freunde treffen?', ar: 'وهل كان مسموحًا لك أن تقابل أصدقاءك في المساء؟' },
        { p: 'b', de: 'Nein, nur am Wochenende. In der Woche musste ich viel lernen.', ar: 'لا، فقط في نهاية الأسبوع. في أيام الأسبوع كان عليّ أن أذاكر كثيرًا.', d: ['Ja, die Prüfung war ziemlich leicht.', 'Nein, ich habe Chemie nicht gemocht.'] },
        { p: 'a', de: 'Das war bei mir auch so. Meine Eltern waren ziemlich streng.', ar: 'كان الأمر كذلك عندي أيضًا. والداي كانا صارمين إلى حدٍّ كبير.' },
        { p: 'b', de: 'Das kann ich gut verstehen. Meine Eltern waren auch so.', ar: 'أستطيع أن أفهم ذلك جيدًا. والداي كانا كذلك أيضًا.', d: ['Das stimmt nicht. Ich hatte nie Hausaufgaben.', 'Herzlichen Glückwunsch!'] }
      ]
    },
    {
      titel: 'Schuluniform: ja oder nein?', titelAr: 'الزيّ المدرسيّ: نعم أم لا؟', a: 'Max', b: 'Sie',
      sit: 'Ihr Kollege Max findet Schuluniformen nicht gut. Sie sind anderer Meinung. Sagen Sie Ihre Meinung.', sitAr: 'زميلك ماكس لا يحبّ الزيّ المدرسيّ. أنت رأيك مختلف. قل رأيك.',
      zeilen: [
        { p: 'a', de: 'In der Zeitung steht: Alle Schulen sollen eine Schuluniform haben. Das finde ich furchtbar!', ar: 'في الجريدة مكتوب: كل المدارس يجب أن يكون لها زيّ مدرسيّ. أجد هذا فظيعًا!' },
        { p: 'b', de: 'Das sehe ich anders. Ich finde Schuluniformen gut.', ar: 'أنا أرى الأمر بشكل مختلف. أجد الزيّ المدرسيّ جيدًا.', d: ['Das ist ja lustig! Ich trage gern Uniform.', 'Ich habe die Zeitung nicht gekauft.'] },
        { p: 'a', de: 'Warum denn? Die Kinder können dann nicht zeigen, wer sie sind.', ar: 'لماذا؟ الأطفال لا يستطيعون حينها أن يُظهروا شخصيّاتهم.' },
        { p: 'b', de: 'Mit Uniform sind alle Schüler gleich. Teure Kleidung ist dann nicht so wichtig.', ar: 'بالزيّ الموحّد يكون كل التلاميذ متساوين. فالملابس الغالية لا تكون مهمّة جدًّا.', d: ['Weil ich am Wochenende ausschlafe.', 'Mein Lieblingsfach war Kunst.'] },
        { p: 'a', de: 'Hm, aber Uniformen kosten auch viel Geld.', ar: 'همم، لكنّ الزيّ الموحّد يكلّف مالًا كثيرًا أيضًا.' },
        { p: 'b', de: 'Das stimmt. Aber man braucht dann nicht so viele andere Sachen.', ar: 'هذا صحيح. لكن المرء لا يحتاج حينها أشياء أخرى كثيرة.', d: ['Das stimmt. Ich brauche eine neue Jacke.', 'Genau, die Ferien sind zu kurz.'] },
        { p: 'a', de: 'Vielleicht hast du recht. Aber Kinder sollen selbst wählen.', ar: 'ربما معك حقّ. لكن الأطفال يجب أن يختاروا بأنفسهم.' },
        { p: 'b', de: 'So einfach ist das nicht. Viele Kinder wollen dann immer neue Markenkleidung.', ar: 'الأمر ليس بهذه البساطة. كثير من الأطفال يريدون حينها ملابس ماركات جديدة دائمًا.', d: ['Das ist eine gute Note.', 'Ich wähle das Menü aus.'] },
        { p: 'a', de: 'Okay, wir haben verschiedene Meinungen. Das ist auch in Ordnung!', ar: 'حسنًا، لنا آراء مختلفة. وهذا لا بأس به أيضًا!' },
        { p: 'b', de: 'Genau. Hauptsache, die Kinder lernen gern.', ar: 'بالضبط. الأهمّ أنّ الأطفال يحبّون التعلّم.', d: ['Genau. Ich habe keine Kinder.', 'Das überrascht mich, weil ich Lehrer bin.'] }
      ]
    },
    {
      titel: 'In der Berufsberatung', titelAr: 'في الإرشاد المهنيّ', a: 'Herr Krüger', b: 'Sie',
      sit: 'Sie möchten in Deutschland eine Ausbildung machen. Herr Krüger arbeitet bei der Berufsberatung und hilft Ihnen.', sitAr: 'تريد أن تقوم بتدريب مهنيّ في ألمانيا. السيد كروغر يعمل في الإرشاد المهنيّ ويساعدك.',
      zeilen: [
        { p: 'a', de: 'Guten Tag! Was kann ich für Sie tun?', ar: 'نهارك سعيد! ماذا يمكنني أن أفعل لك؟' },
        { p: 'b', de: 'Guten Tag! Ich möchte eine Ausbildung machen und brauche Informationen.', ar: 'نهارك سعيد! أريد أن أقوم بتدريب مهنيّ وأحتاج معلومات.', d: ['Guten Tag! Ich möchte eine Reise nach Assuan buchen.', 'Guten Tag! Ich habe Fieber.'] },
        { p: 'a', de: 'Gern. Welchen Schulabschluss haben Sie?', ar: 'بكل سرور. ما شهادتك المدرسية؟' },
        { p: 'b', de: 'Ich habe in Ägypten das Abitur gemacht. Mein Zeugnis ist schon übersetzt.', ar: 'حصلت في مصر على الثانوية العامة. شهادتي مترجمة بالفعل.', d: ['Ich habe in den Ferien ausgeschlafen.', 'Ich spiele gern Fußball im Verein.'] },
        { p: 'a', de: 'Sehr gut. Und was interessiert Sie?', ar: 'جيد جدًّا. وما الذي يثير اهتمامك؟' },
        { p: 'b', de: 'Ich arbeite gern mit Menschen. Vielleicht Arzthelferin?', ar: 'أحبّ العمل مع الناس. ربما مساعدة طبيب؟', d: ['Ich finde Chemie furchtbar.', 'Ich wohne seit einem Jahr hier.'] },
        { p: 'a', de: 'Das ist eine gute Idee. Man macht die Ausbildung in einer Arztpraxis und in der Berufsschule.', ar: 'هذه فكرة جيدة. يقوم المرء بالتدريب في عيادة طبيب وفي المدرسة المهنية.' },
        { p: 'b', de: 'Wie lange dauert die Ausbildung?', ar: 'كم يستغرق التدريب؟', d: ['Wie viel kostet das Ticket?', 'Wann beginnt die Party?'] },
        { p: 'a', de: 'Drei Jahre. Aber Sie brauchen gute Deutschkenntnisse, mindestens B2.', ar: 'ثلاث سنوات. لكنّك تحتاج إلى معرفة جيدة بالألمانية، على الأقلّ B2.' },
        { p: 'b', de: 'Kein Problem. Ich lerne jeden Tag und mache im Sommer die B2-Prüfung.', ar: 'لا مشكلة. أذاكر كل يوم وسأقدّم امتحان B2 في الصيف.', d: ['Kein Problem. Ich nehme die Suppe.', 'Das war bei mir auch so.'] },
        { p: 'a', de: 'Prima! Hier sind Adressen von Arztpraxen. Viel Erfolg!', ar: 'ممتاز! هذه عناوين عيادات. بالتوفيق!' },
        { p: 'b', de: 'Vielen Dank für Ihre Hilfe! Auf Wiedersehen.', ar: 'شكرًا جزيلًا على مساعدتك! إلى اللقاء.', d: ['Gute Besserung!', 'Guten Appetit!'] }
      ]
    },
    {
      titel: 'Ein Ferienjob im Hotel', titelAr: 'عمل مؤقّت في الفندق خلال العطلة', a: 'Frau Wolf', b: 'Sie',
      sit: 'Sie möchten in den Ferien im Hotel „Am See“ jobben. Frau Wolf ist Hotelkauffrau und fragt Sie ein paar Sachen.', sitAr: 'تريد أن تعمل عملًا مؤقّتًا في العطلة في فندق «عند البحيرة». السيدة فولف موظّفة فندق وتسألك بعض الأسئلة.',
      zeilen: [
        { p: 'a', de: 'Guten Tag! Sie möchten in den Sommerferien bei uns arbeiten?', ar: 'نهارك سعيد! تريد أن تعمل عندنا في العطلة الصيفية؟' },
        { p: 'b', de: 'Ja, genau. Ich habe im Juli und August Zeit.', ar: 'نعم، بالضبط. عندي وقت في يوليو وأغسطس.', d: ['Ja, ich habe ein Zimmer reserviert.', 'Nein, ich bin Rentner.'] },
        { p: 'a', de: 'Haben Sie schon Berufserfahrung?', ar: 'هل عندك خبرة مهنية بالفعل؟' },
        { p: 'b', de: 'Ja, ich habe in Hurghada ein Jahr in einem Hotel gearbeitet.', ar: 'نعم، عملت سنة في فندق في الغردقة.', d: ['Ja, ich habe eine Grippe.', 'Nein, ich mag keine Hotels.'] },
        { p: 'a', de: 'Super! Welche Sprachen sprechen Sie?', ar: 'رائع! ما اللغات التي تتكلّمها؟' },
        { p: 'b', de: 'Arabisch, Englisch und ein bisschen Deutsch.', ar: 'العربية والإنجليزية وقليلًا من الألمانية.', d: ['Mathe, Physik und Chemie.', 'Mit dem Bus und mit dem Zug.'] },
        { p: 'a', de: 'Gut. Sie arbeiten dann an der Rezeption, von sieben bis fünfzehn Uhr.', ar: 'جيد. ستعمل حينها في الاستقبال، من السابعة حتى الخامسة عصرًا.' },
        { p: 'b', de: 'Das passt gut. Muss ich am Wochenende auch arbeiten?', ar: 'هذا يناسبني. هل يجب أن أعمل في نهاية الأسبوع أيضًا؟', d: ['Das passt gut. Wo ist das WC?', 'Das stimmt nicht. Ich bin 25.'] },
        { p: 'a', de: 'Ja, alle paar Wochen. Dafür haben Sie dann in der Woche frei.', ar: 'نعم، كل بضعة أسابيع. وفي المقابل تكون إجازتك في أيام الأسبوع.' },
        { p: 'b', de: 'Einverstanden. Wann kann ich anfangen?', ar: 'موافق. متى يمكنني أن أبدأ؟', d: ['Einverstanden. Ich nehme den Fisch.', 'Schade, ich habe kein Zeugnis.'] },
        { p: 'a', de: 'Am ersten Juli. Herzlich willkommen im Team!', ar: 'في الأول من يوليو. أهلًا بك في الفريق!' }
      ]
    },
    {
      titel: 'Anmeldung in der Grundschule', titelAr: 'التسجيل في المدرسة الابتدائية', a: 'Direktorin', b: 'Sie',
      sit: 'Ihr Sohn Adam ist sechs Jahre alt. Sie melden ihn in der Grundschule an. Sie sprechen mit der Direktorin.', sitAr: 'ابنك آدم عمره ست سنوات. تسجّله في المدرسة الابتدائية وتتحدّث مع المديرة.',
      zeilen: [
        { p: 'a', de: 'Guten Morgen! Sie möchten Ihr Kind anmelden?', ar: 'صباح الخير! تريد تسجيل طفلك؟' },
        { p: 'b', de: 'Ja, meinen Sohn Adam. Er ist sechs Jahre alt.', ar: 'نعم، ابني آدم. عمره ست سنوات.', d: ['Ja, ich möchte eine Vorlesung besuchen.', 'Nein, ich habe keinen Termin beim Arzt.'] },
        { p: 'a', de: 'Schön. Spricht Adam schon Deutsch?', ar: 'جميل. هل يتكلّم آدم الألمانية بالفعل؟' },
        { p: 'b', de: 'Ja, er war zwei Jahre im Kindergarten. Zu Hause sprechen wir Arabisch.', ar: 'نعم، كان سنتين في الروضة. في البيت نتكلّم العربية.', d: ['Ja, er hat Jura studiert.', 'Nein, er war nie auf einer Klassenfahrt.'] },
        { p: 'a', de: 'Sehr gut. Der Unterricht beginnt um acht Uhr und endet um halb eins.', ar: 'جيد جدًّا. الحصص تبدأ الساعة الثامنة وتنتهي الساعة الثانية عشرة والنصف.' },
        { p: 'b', de: 'Gibt es auch eine Betreuung am Nachmittag? Ich arbeite bis vier Uhr.', ar: 'هل توجد رعاية بعد الظهر أيضًا؟ أنا أعمل حتى الساعة الرابعة.', d: ['Gibt es hier eine Messe? Ich suche einen Job.', 'Ist das Gymnasium weit weg?'] },
        { p: 'a', de: 'Ja, bis 16 Uhr. Die Kinder essen in der Cafeteria und machen Hausaufgaben.', ar: 'نعم، حتى الساعة الرابعة عصرًا. الأطفال يأكلون في الكافيتريا ويعملون الواجبات.' },
        { p: 'b', de: 'Prima! Und muss Adam eine Schuluniform tragen?', ar: 'ممتاز! وهل يجب أن يرتدي آدم زيًّا مدرسيًّا؟', d: ['Prima! Und wo ist das Reisebüro?', 'Prima! Ich nehme ein Mineralwasser.'] },
        { p: 'a', de: 'Nein, in Deutschland gibt es meistens keine Schuluniform.', ar: 'لا، في ألمانيا لا يوجد زيّ مدرسيّ في أغلب الأحيان.' },
        { p: 'b', de: 'Das überrascht mich. In Ägypten tragen alle Kinder eine Uniform.', ar: 'هذا يفاجئني. في مصر كل الأطفال يرتدون زيًّا موحّدًا.', d: ['Das überrascht mich. Mein Lieblingsessen ist Pizza.', 'Ehrlich? Ich habe kein Auto.'] },
        { p: 'a', de: 'Hier ist das Formular. Bitte bringen Sie es bis Freitag zurück.', ar: 'هذه هي الاستمارة. من فضلك أعدها حتى يوم الجمعة.' },
        { p: 'b', de: 'Gern. Vielen Dank und auf Wiedersehen!', ar: 'بكل سرور. شكرًا جزيلًا وإلى اللقاء!', d: ['Gute Reise!', 'Gute Besserung!'] }
      ]
    }
  ],

  /* Sprechkarten (wie Goethe A2 Sprechen Teil 1): Stichwort → Frage → Musterantwort */
  fragen: [
    { stich: 'Schule?', q: 'Wo bist du zur Schule gegangen?', qa: 'أين ذهبت إلى المدرسة؟', a: 'Ich bin in Ägypten zur Schule gegangen, in Assiut.', aa: 'ذهبت إلى المدرسة في مصر، في أسيوط.' },
    { stich: 'Lieblingsfach?', q: 'Was war dein Lieblingsfach?', qa: 'ما كانت مادّتك المفضّلة؟', a: 'Mein Lieblingsfach war Chemie, weil wir viele Experimente gemacht haben.', aa: 'مادّتي المفضّلة كانت الكيمياء، لأنّنا قمنا بتجارب كثيرة.' },
    { stich: 'Schuluniform?', q: 'Musstest du eine Schuluniform tragen?', qa: 'هل كان عليك أن ترتدي زيًّا مدرسيًّا؟', a: 'Ja, ich musste jeden Tag eine Uniform tragen. Das fand ich nicht schlecht.', aa: 'نعم، كان عليّ أن أرتدي زيًّا موحّدًا كل يوم. لم أجد ذلك سيّئًا.' },
    { stich: 'Schulweg?', q: 'Wie bist du zur Schule gekommen?', qa: 'كيف كنت تصل إلى المدرسة؟', a: 'Ich bin mit dem Bus gefahren. Der Schulweg war ziemlich lang.', aa: 'كنت أركب الحافلة. الطريق إلى المدرسة كان طويلًا إلى حدٍّ كبير.' },
    { stich: 'Lehrer?', q: 'Wie waren deine Lehrer?', qa: 'كيف كان معلّموك؟', a: 'Die meisten waren nett, aber mein Mathelehrer war sehr streng.', aa: 'أغلبهم كانوا لطفاء، لكنّ معلّم الرياضيات كان صارمًا جدًّا.' },
    { stich: 'Hausaufgaben?', q: 'Wie viele Hausaufgaben musstest du machen?', qa: 'كم من الواجبات كان عليك أن تعمل؟', a: 'Ziemlich viele. Ich musste jeden Tag zwei Stunden lernen.', aa: 'كثيرة إلى حدٍّ كبير. كان عليّ أن أذاكر ساعتين كل يوم.' },
    { stich: 'Abschluss?', q: 'Welchen Schulabschluss hast du?', qa: 'ما شهادتك المدرسية؟', a: 'Ich habe das Abitur gemacht, in Ägypten heißt das Thanaweya Amma.', aa: 'حصلت على الأبيتور، وفي مصر يسمّى الثانوية العامة.' },
    { stich: 'Fremdsprachen?', q: 'Welche Fremdsprachen hast du in der Schule gelernt?', qa: 'ما اللغات الأجنبية التي تعلّمتها في المدرسة؟', a: 'Englisch und Französisch. Deutsch lerne ich erst seit einem Jahr.', aa: 'الإنجليزية والفرنسية. الألمانية أتعلّمها منذ سنة فقط.' },
    { stich: 'Klassenfahrt?', q: 'Hast du eine Klassenfahrt gemacht?', qa: 'هل قمت برحلة مدرسية؟', a: 'Ja, wir sind nach Alexandria gefahren. Das war eine schöne Erinnerung.', aa: 'نعم، سافرنا إلى الإسكندرية. كانت ذكرى جميلة.' },
    { stich: 'Studium?', q: 'Hast du studiert?', qa: 'هل درست في الجامعة؟', a: 'Ja, ich habe vier Jahre Wirtschaft an der Universität Kairo studiert.', aa: 'نعم، درست الاقتصاد أربع سنوات في جامعة القاهرة.' },
    { stich: 'Ausbildung?', q: 'Möchtest du in Deutschland eine Ausbildung machen?', qa: 'هل تريد أن تقوم بتدريب مهنيّ في ألمانيا؟', a: 'Ja, ich möchte eine Ausbildung zum Altenpfleger machen, weil ich gern Menschen helfe.', aa: 'نعم، أريد أن أقوم بتدريب لأصبح ممرّض رعاية مسنّين، لأنّي أحبّ مساعدة الناس.' },
    { stich: 'Berufserfahrung?', q: 'Hast du schon Berufserfahrung?', qa: 'هل عندك خبرة مهنية بالفعل؟', a: 'Ja, ich habe drei Jahre in einem Reisebüro gearbeitet.', aa: 'نعم، عملت ثلاث سنوات في وكالة سفر.' },
    { stich: 'Ferienjob?', q: 'Hast du in den Ferien gejobbt?', qa: 'هل عملت عملًا مؤقّتًا في العطلة؟', a: 'Ja, ich habe im Sommer in einem Café gejobbt.', aa: 'نعم، عملت عملًا مؤقّتًا في مقهى في الصيف.' },
    { stich: 'Schulfreunde?', q: 'Hast du noch Kontakt zu deinen Schulfreunden?', qa: 'هل ما زلت على تواصل مع أصدقاء المدرسة؟', a: 'Ja, mit zwei Freunden habe ich heute noch Kontakt über WhatsApp.', aa: 'نعم، ما زلت حتى اليوم على تواصل مع صديقين عبر واتساب.' },
    { stich: 'Traumberuf?', q: 'Was war als Kind dein Traumberuf?', qa: 'ما كانت مهنة أحلامك وأنت طفل؟', a: 'Ich wollte Arzt werden, aber Medizin war mir zu schwer.', aa: 'كنت أريد أن أصبح طبيبًا، لكنّ الطبّ كان صعبًا جدًّا بالنسبة لي.' }
  ],

  /* Situationen für die Kapitelprüfung: a = richtige Wendung (= Eintrag in w), d = 3 Ablenker, die in der Situation NICHT passen */
  sit: [
    { a: 'Musstest du eine Schuluniform tragen?', d: ['Das stimmt.', 'Das ist ja lustig!', 'Das sehe ich anders.'], s: 'Sie möchten von einer Freundin wissen: Hatte sie in der Schule spezielle Kleidung?', sa: 'تريد أن تعرف من صديقة: هل كان لها في المدرسة ملابس خاصّة؟' },
    { a: 'Konntest du am Wochenende Sport machen?', d: ['Das kann ich gut verstehen.', 'Genau.', 'Das ist meine Meinung.'], s: 'Sie fragen einen Kollegen nach seiner Schulzeit: Hatte er am Samstag und Sonntag Zeit für Fußball?', sa: 'تسأل زميلًا عن أيام مدرسته: هل كان عنده وقت لكرة القدم يومي السبت والأحد؟' },
    { a: 'Durftest du am Abend Freunde treffen?', d: ['Das überrascht mich.', 'Das stimmt nicht.', 'Das war bei mir auch so.'], s: 'Sie möchten wissen: Haben die Eltern Ihrer Freundin erlaubt, dass sie abends ausgeht?', sa: 'تريد أن تعرف: هل سمح والدا صديقتك لها بالخروج في المساء؟' },
    { a: 'Das kenne ich gut.', d: ['Das stimmt nicht.', 'Musstest du eine Schuluniform tragen?', 'So einfach ist das nicht.'], s: 'Ihr Kollege erzählt: „Vor Prüfungen konnte ich nie schlafen.“ Das war bei Ihnen genauso.', sa: 'زميلك يحكي: لم أكن أستطيع النوم قبل الامتحانات أبدًا. وأنت كنت مثله تمامًا.' },
    { a: 'Das überrascht mich.', d: ['Genau.', 'Das kenne ich gut.', 'Das war bei mir auch so.'], s: 'Eine Freundin sagt: „In meiner Schule gab es keine Noten.“ Das haben Sie nicht erwartet.', sa: 'صديقة تقول: في مدرستي لم تكن هناك درجات. وأنت لم تتوقّع ذلك.' },
    { a: 'Das kann ich gut verstehen.', d: ['Das ist ja lustig!', 'Das stimmt nicht.', 'Durftest du am Abend Freunde treffen?'], s: 'Ihr Freund sagt: „Ich war sehr traurig, weil ich die Prüfung nicht bestanden habe.“ Sie zeigen Verständnis.', sa: 'صديقك يقول: كنت حزينًا جدًّا لأنّي لم أنجح في الامتحان. وأنت تُظهر تفهّمك.' },
    { a: 'Das war bei mir auch so.', d: ['Das überrascht mich.', 'Das stimmt nicht.', 'Konntest du am Wochenende Sport machen?'], s: 'Ihre Kollegin erzählt: „Ich musste jeden Tag zwei Stunden Hausaufgaben machen.“ Bei Ihnen war es gleich.', sa: 'زميلتك تحكي: كان عليّ أن أعمل الواجبات ساعتين كل يوم. وعندك كان الأمر نفسه.' },
    { a: 'Das ist ja lustig!', d: ['Das kann ich gut verstehen.', 'Das stimmt nicht.', 'Das ist meine Meinung.'], s: 'Ein Freund erzählt: „Unser Lehrer hat im Unterricht immer Lieder gesungen.“ Sie lachen.', sa: 'صديق يحكي: معلّمنا كان دائمًا يغنّي أغاني في الحصّة. وأنت تضحك.' },
    { a: 'Das ist meine Meinung.', d: ['Musstest du eine Schuluniform tragen?', 'Das ist ja lustig!', 'Das kenne ich gut.'], s: 'Sie haben in der Diskussion lange erklärt, warum Fremdsprachen wichtig sind. Am Ende sagen Sie:', sa: 'شرحت في النقاش طويلًا لماذا اللغات الأجنبية مهمّة. وفي النهاية تقول:' },
    { a: 'Das stimmt.', d: ['Das sehe ich anders.', 'Das stimmt nicht.', 'Das ist ja lustig!'], s: 'Jemand sagt: „Kairo ist die Hauptstadt von Ägypten.“ Das ist richtig.', sa: 'شخص يقول: القاهرة عاصمة مصر. وهذا صحيح.' },
    { a: 'Genau.', d: ['Das stimmt nicht.', 'So einfach ist das nicht.', 'Das überrascht mich.'], s: 'Ihr Kollege sagt: „Ohne Übung lernt man keine Sprache.“ Sie denken das auch. Sie antworten kurz:', sa: 'زميلك يقول: بدون تمرين لا يتعلّم المرء لغة. وأنت تفكّر كذلك أيضًا. تجيب باختصار:' },
    { a: 'Das stimmt nicht.', d: ['Genau.', 'Das kenne ich gut.', 'Das stimmt.'], s: 'Jemand sagt: „Deutschland hat zehn Bundesländer.“ Sie wissen: Es sind 16.', sa: 'شخص يقول: ألمانيا فيها عشر ولايات. وأنت تعرف أنّها 16.' },
    { a: 'So einfach ist das nicht.', d: ['Genau.', 'Das ist ja lustig!', 'Das war bei mir auch so.'], s: 'Ein Freund sagt: „Eine Ausbildung findet man in Deutschland in einer Woche.“ Sie wissen: Das ist schwer und dauert lange.', sa: 'صديق يقول: يجد المرء تدريبًا مهنيًّا في ألمانيا خلال أسبوع. وأنت تعرف أنّ ذلك صعب ويستغرق وقتًا طويلًا.' },
    { a: 'Das sehe ich anders.', d: ['Genau.', 'Das stimmt.', 'Das kenne ich gut.'], s: 'Ihre Kollegin sagt: „Hausaufgaben sind nicht nützlich.“ Sie haben eine andere Meinung.', sa: 'زميلتك تقول: الواجبات ليست مفيدة. ورأيك مختلف.' }
  ],

  /* Lückentexte für die Kapitelprüfung: (n:Lösung) im Text, bank = Auswahl für alle Lücken (jedes Wort passt nur an EINE Stelle) */
  texte: [
    {
      titel: 'Meine Schulzeit', titelAr: 'أيام مدرستي',
      text: 'Ich bin in Ägypten zur Schule gegangen. Wir mussten jeden Tag eine (1:Schuluniform) tragen. Mein (2:Lieblingsfach) war Geschichte.\nUnser Mathelehrer war sehr (3:streng), aber er hat gut erklärt.\nIn der zehnten Klasse haben wir eine (4:Klassenfahrt) nach Luxor gemacht. Nach zwölf Jahren habe ich das (5:Abitur) gemacht.\nMit vielen Schulfreunden habe ich heute noch (6:Kontakt).',
      bank: ['Abitur', 'Klassenfahrt', 'Kontakt', 'Lieblingsfach', 'Rollstuhl', 'Schuluniform', 'streng', 'Vorlesung']
    },
    {
      titel: 'Mein Weg in den Beruf', titelAr: 'طريقي إلى المهنة',
      text: 'Nach der Schule habe ich (1:erst) mal ein Jahr als Au-pair in Deutschland gelebt. Das war eine tolle (2:Erfahrung).\nJetzt bin ich (3:Azubi) in einem Hotel. Die Ausbildung zur Hotelkauffrau hat eine (4:Dauer) von drei Jahren.\nZweimal pro Woche gehe ich in die (5:Berufsschule). In den Ferien (6:jobbe) ich manchmal auf einer Messe.',
      bank: ['Azubi', 'Berufsschule', 'Dauer', 'Erfahrung', 'erst', 'jobbe', 'Physik', 'witzig']
    }
  ]
};
