/* Wortschatztrainer – Netzwerk neu A2, Kapitel 12 „Gute Unterhaltung!“
   Quellen: Übungsbuch Lernwortschatz S. 160–161 + Kursbuch „kurz und klar“ S. 145.
   Schwerpunkt Sprechen: 5 Rollenspiele (gespraeche), 15 Sprechkarten (fragen), Dialoge.
   „die Sendung“ steht schon in Kapitel 9 und wird hier wiederholt. Wortteile wie „hell-, dunkel-, Mobil-“ als ganze Wörter (hellgrün, dunkelblau, die Mobilnummer).
   t: n = Nomen, v = Verb, x = Wort, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe (nie Ablenker füreinander) */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['a2-12'] = {
  kurs: 'a2', k: 12, titel: 'Gute Unterhaltung!', quelle: 'Lernwortschatz (ÜB S. 160–161) · kurz und klar (KB S. 145)',
  gruppen: [
    { de: 'Kultur und Unterhaltung', ar: 'الثقافة والترفيه' },
    { de: 'Festivalbesuch und Musik', ar: 'حضور مهرجان والموسيقى' },
    { de: 'ein Ticket online kaufen', ar: 'شراء تذكرة عبر الإنترنت' },
    { de: 'Meldungen', ar: 'الأخبار القصيرة' },
    { de: 'Malerei', ar: 'الرسم' },
    { de: 'Redemittel: eine Band vorstellen, über ein Bild sprechen', ar: 'تعبيرات: تقديم فرقة والحديث عن لوحة' },
    { de: 'andere wichtige Wörter und Wendungen', ar: 'كلمات وعبارات مهمة أخرى' }
  ],
  w: [
    // 0 Kultur und Unterhaltung
    { g: 0, t: 'n', de: 'die Unterhaltung', f: 'nur Singular · Gute Unterhaltung!', ar: 'الترفيه (التسلية)', s: 'Wir wünschen Ihnen gute {Unterhaltung} mit unserem Film!', sa: 'نتمنّى لكم تسلية ممتعة مع فيلمنا!' },
    { g: 0, t: 'n', de: 'die Gesellschaft', pl: 'die Gesellschaften', ar: 'المجتمع', s: 'Der Film zeigt die {Gesellschaft} in Kairo vor 100 Jahren.', sa: 'الفيلم يُظهر المجتمع في القاهرة قبل 100 سنة.' },
    { g: 0, t: 'n', de: 'das Werk', pl: 'die Werke', ar: 'العمل (الفنّيّ أو الأدبيّ)', s: 'Im Museum sieht man {Werke} von vielen berühmten Malern.', sa: 'في المتحف يرى المرء أعمالًا لرسّامين مشهورين كثيرين.' },
    { g: 0, t: 'n', de: 'das Schloss', pl: 'die Schlösser', ar: 'القصر', s: 'Der König hat in einem großen {Schloss} gewohnt.', sa: 'الملك سكن في قصر كبير.' },
    { g: 0, t: 'n', de: 'der König', pl: 'die Könige', f: 'die Königin, die Königinnen', ar: 'الملك', s: 'Tutanchamun war ein junger {König} in Ägypten.', sa: 'توت عنخ آمون كان ملكًا شابًّا في مصر.' },
    { g: 0, t: 'n', de: 'die Führung', pl: 'die Führungen', ar: 'الجولة المصحوبة بمرشد', s: 'Wir haben im Museum eine {Führung} mitgemacht. Der Führer hat viel erklärt.', sa: 'شاركنا في جولة مع مرشد في المتحف. المرشد شرح الكثير.' },
    { g: 0, t: 'n', de: 'der Roman', pl: 'die Romane', ar: 'الرواية', s: 'Nagib Machfus hat viele {Romane} über Kairo geschrieben.', sa: 'نجيب محفوظ كتب روايات كثيرة عن القاهرة.' },
    { g: 0, t: 'n', de: 'der Bestseller', pl: 'die Bestseller', ar: 'الكتاب الأكثر مبيعًا', s: 'Das Buch ist ein {Bestseller}. Eine Million Menschen haben es gekauft.', sa: 'الكتاب من الأكثر مبيعًا. مليون شخص اشتروه.' },
    { g: 0, t: 'x', de: 'jährlich', ar: 'سنويًّا', s: 'Das Festival findet {jährlich} im August statt.', sa: 'المهرجان يُقام سنويًّا في أغسطس.' },
    { g: 0, t: 'n', de: 'die Verfilmung', pl: 'die Verfilmungen', ar: 'التحويل إلى فيلم', s: 'Den Roman kenne ich nicht, aber die {Verfilmung} habe ich im Kino gesehen.', sa: 'لا أعرف الرواية، لكنّي شاهدت الفيلم المأخوذ عنها في السينما.' },

    // 1 Festivalbesuch und Musik
    { g: 1, t: 'n', de: 'das Festival', pl: 'die Festivals', ar: 'المهرجان', s: 'Auf dem {Festival} spielen an drei Tagen 50 Bands.', sa: 'في المهرجان تعزف 50 فرقة على مدى ثلاثة أيام.' },
    { g: 1, t: 'x', de: 'live', ar: 'مباشرةً (حيًّا)', s: 'Ich höre die Band lieber {live} als im Radio.', sa: 'أفضّل أن أسمع الفرقة مباشرةً على المسرح عن الراديو.' },
    { g: 1, t: 'n', de: 'der Hit', pl: 'die Hits', ar: 'الأغنية الناجحة', s: 'Das Lied war ein großer {Hit}. Alle haben es gesungen.', sa: 'الأغنية كانت ناجحة جدًّا. الجميع غنّوها.' },
    { g: 1, t: 'n', de: 'der Musikstil', pl: 'die Musikstile', ar: 'نوع الموسيقى', s: 'Pop, Rock, Rap – welchen {Musikstil} hörst du am liebsten?', sa: 'بوب، روك، راب – أيّ نوع موسيقى تحبّ أن تسمع أكثر؟' },
    { g: 1, t: 'n', de: 'der Pop', f: 'nur Singular', sg: 'stil', ar: 'موسيقى البوب', s: 'Amr Diab singt arabischen {Pop}.', sa: 'عمرو دياب يغنّي البوب العربيّ.' },
    { g: 1, t: 'n', de: 'der Rap', pl: 'die Raps', sg: 'stil', ar: 'موسيقى الراب', s: 'Beim {Rap} singt man nicht, man spricht schnell zur Musik.', sa: 'في الراب لا يغنّي المرء، بل يتكلّم بسرعة مع الموسيقى.' },
    { g: 1, t: 'n', de: 'der Rock', f: 'nur Singular (Musik)', sg: 'stil', ar: 'موسيقى الروك', s: 'Die Band spielt laut mit E-Gitarren. Das ist {Rock}.', sa: 'الفرقة تعزف بصوت عالٍ بالجيتار الكهربائيّ. هذا روك.' },
    { g: 1, t: 'x', de: 'rockig', ar: 'بأسلوب الروك', s: 'Die Musik ist laut und {rockig}.', sa: 'الموسيقى عالية وبأسلوب الروك.' },
    { g: 1, t: 'x', de: 'melodisch', ar: 'لحنيّ (ذو لحن جميل)', s: 'Die Lieder von Fairuz sind ruhig und {melodisch}.', sa: 'أغاني فيروز هادئة وذات ألحان جميلة.' },
    { g: 1, t: 'n', de: 'die Stimmung', pl: 'die Stimmungen', ar: 'الأجواء (المزاج)', s: 'Alle tanzen und lachen – die {Stimmung} auf der Party ist toll.', sa: 'الجميع يرقصون ويضحكون – الأجواء في الحفلة رائعة.' },
    { g: 1, t: 'n', de: 'der Campingplatz', pl: 'die Campingplätze', ar: 'موقع التخييم', s: 'Wir schlafen im Zelt auf dem {Campingplatz} neben dem Festival.', sa: 'ننام في خيمة في موقع التخييم بجانب المهرجان.' },
    { g: 1, t: 'n', de: 'die Übernachtung', pl: 'die Übernachtungen', ar: 'المبيت (الليلة)', s: 'Eine {Übernachtung} im Hotel kostet 80 Euro.', sa: 'ليلة في الفندق تكلّف 80 يورو.' },
    { g: 1, t: 'n', de: 'die Verpflegung', pl: 'die Verpflegungen', ar: 'الإعاشة (الطعام والشراب)', s: 'Der Preis ist mit {Verpflegung}: Frühstück, Mittagessen und Abendessen.', sa: 'السعر يشمل الإعاشة: الإفطار والغداء والعشاء.' },
    { g: 1, t: 'n', de: 'der Rucksack', pl: 'die Rucksäcke', ar: 'حقيبة الظهر', s: 'Ich packe Wasser und Brot in meinen {Rucksack}.', sa: 'أضع ماءً وخبزًا في حقيبة ظهري.' },

    // 2 ein Ticket online kaufen
    { g: 2, t: 'w', de: 'ein Ticket online kaufen', ar: 'يشتري تذكرة عبر الإنترنت', s: 'Ich {kaufe} das Ticket online.', sa: 'أشتري التذكرة عبر الإنترنت.' },
    { g: 2, t: 'n', de: 'der Kauf', pl: 'die Käufe', ar: 'الشراء', s: 'Vielen Dank für Ihren {Kauf}! Die Tickets kommen per Mail.', sa: 'شكرًا جزيلًا على شرائك! التذاكر تصل عبر البريد الإلكترونيّ.' },
    { g: 2, t: 'n', de: 'der Stehplatz', pl: 'die Stehplätze', sg: 'platz', ar: 'مكان الوقوف', s: 'Ein {Stehplatz} ist billiger, aber man muss drei Stunden stehen.', sa: 'مكان الوقوف أرخص، لكن يجب أن يقف المرء ثلاث ساعات.' },
    { g: 2, t: 'n', de: 'der Sitzplatz', pl: 'die Sitzplätze', sg: 'platz', ar: 'المقعد', s: 'Meine Oma braucht einen {Sitzplatz}. Sie kann nicht lange stehen.', sa: 'جدّتي تحتاج إلى مقعد. لا تستطيع الوقوف طويلًا.' },
    { g: 2, t: 'n', de: 'die Reihe', pl: 'die Reihen', ar: 'الصفّ', s: 'Wir sitzen im Kino in der ersten {Reihe}, ganz vorne.', sa: 'نجلس في السينما في الصفّ الأوّل، في الأمام تمامًا.' },
    { g: 2, t: 'n', de: 'der Warenkorb', pl: 'die Warenkörbe', ar: 'سلّة المشتريات (على الإنترنت)', s: 'Klicken Sie hier, dann liegt das Ticket im {Warenkorb}.', sa: 'اضغط هنا، فتكون التذكرة في سلّة المشتريات.' },
    { g: 2, t: 'x', de: 'netto', ar: 'صافي (بدون ضريبة)', s: 'Das Ticket kostet 50 Euro {netto}, mit Steuer 59,50 Euro.', sa: 'التذكرة تكلّف 50 يورو صافيًا، مع الضريبة 59,50 يورو.' },
    { g: 2, t: 'n', de: 'die Mehrwertsteuer', f: 'nur Singular · MwSt.', ar: 'ضريبة القيمة المضافة', s: 'In Deutschland ist die {Mehrwertsteuer} 19 Prozent.', sa: 'في ألمانيا ضريبة القيمة المضافة 19 بالمئة.' },
    { g: 2, t: 'x', de: 'zuzüglich', f: 'zzgl. = plus', sg: 'plus', ar: 'بالإضافة إلى (غير شامل)', s: 'Der Preis ist 30 Euro {zuzüglich} Versandkosten.', sa: 'السعر 30 يورو بالإضافة إلى تكاليف الشحن.' },
    { g: 2, t: 'x', de: 'inklusive', f: 'inkl. = mit', sg: 'plus', ar: 'شامل', s: 'Das Ticket kostet 45 Euro {inklusive} Mehrwertsteuer.', sa: 'التذكرة تكلّف 45 يورو شاملة ضريبة القيمة المضافة.' },
    { g: 2, t: 'n', de: 'die Vorwahl', pl: 'die Vorwahlen', ar: 'مفتاح الاتّصال', s: 'Die {Vorwahl} von Ägypten ist 0020.', sa: 'مفتاح الاتّصال لمصر هو 0020.' },
    { g: 2, t: 'n', de: 'die Mobilnummer', pl: 'die Mobilnummern', ar: 'رقم الهاتف المحمول', s: 'Bitte geben Sie Ihre {Mobilnummer} an. Wir schicken Ihnen eine SMS.', sa: 'من فضلك أدخل رقم هاتفك المحمول. سنرسل لك رسالة قصيرة.' },
    { g: 2, t: 'n', de: 'der Versand', f: 'nur Singular', ar: 'الشحن (الإرسال)', s: 'Der {Versand} dauert zwei bis drei Werktage.', sa: 'الشحن يستغرق يومين إلى ثلاثة أيام عمل.' },
    { g: 2, t: 'n', de: 'die Versandkosten', pl: 'die Versandkosten', f: 'nur Plural', ar: 'تكاليف الشحن', s: 'Die {Versandkosten} sind 4,90 Euro. Ab 50 Euro ist der Versand kostenlos.', sa: 'تكاليف الشحن 4,90 يورو. من 50 يورو فما فوق يكون الشحن مجّانيًّا.' },
    { g: 2, t: 'n', de: 'die Gebühr', pl: 'die Gebühren', ar: 'الرسوم', s: 'Für die Kreditkarte zahlen Sie eine {Gebühr} von 2 Euro.', sa: 'لبطاقة الائتمان تدفع رسومًا قدرها 2 يورو.' },
    { g: 2, t: 'n', de: 'die Zahlungsart', pl: 'die Zahlungsarten', ar: 'طريقة الدفع', s: 'Welche {Zahlungsart} möchten Sie: Kreditkarte oder Überweisung?', sa: 'أيّ طريقة دفع تريد: بطاقة ائتمان أم تحويل بنكيّ؟' },
    { g: 2, t: 'n', de: 'die Überweisung', pl: 'die Überweisungen', ar: 'التحويل البنكيّ', s: 'Ich bezahle die Miete jeden Monat per {Überweisung}.', sa: 'أدفع الإيجار كل شهر بتحويل بنكيّ.' },

    // 3 Meldungen
    { g: 3, t: 'n', de: 'die Meldung', pl: 'die Meldungen', ar: 'الخبر (البلاغ)', s: 'Im Radio kam eine kurze {Meldung} über einen Unfall auf der Autobahn.', sa: 'في الراديو جاء خبر قصير عن حادث على الطريق السريع.' },
    { g: 3, t: 'n', de: 'der Prominente', pl: 'die Prominenten', f: 'die Prominente · ein Prominenter', ar: 'الشخص المشهور', s: 'Auf der Party waren viele {Prominente}: Sänger, Schauspieler und Fußballer.', sa: 'في الحفلة كان هناك مشاهير كثيرون: مغنّون وممثّلون ولاعبو كرة قدم.' },
    { g: 3, t: 'n', de: 'der Nachrichtensprecher', pl: 'die Nachrichtensprecher', f: 'die Nachrichtensprecherin, die Nachrichtensprecherinnen', ar: 'مذيع الأخبار', s: 'Der {Nachrichtensprecher} liest jeden Abend um 20 Uhr die Nachrichten.', sa: 'مذيع الأخبار يقرأ الأخبار كل مساء الساعة الثامنة.' },
    { g: 3, t: 'n', de: 'der Hörer', pl: 'die Hörer', f: 'die Hörerin, die Hörerinnen', ar: 'المستمع', s: 'Liebe {Hörer}, jetzt kommt das Wetter.', sa: 'مستمعينا الأعزّاء، والآن مع الطقس.' },
    { g: 3, t: 'n', de: 'die Sendung', pl: 'die Sendungen', ar: 'البرنامج (الإذاعيّ أو التلفزيونيّ)', s: 'Der Moderator ist in seiner {Sendung} eingeschlafen.', sa: 'المذيع نام أثناء برنامجه.' },
    { g: 3, t: 'n', de: 'der Einsatz', pl: 'die Einsätze', ar: 'المهمّة (التدخّل)', s: 'Die Feuerwehr hatte gestern zehn {Einsätze}.', sa: 'المطافئ كان عندها أمس عشر مهمّات.' },
    { g: 3, t: 'n', de: 'die Stimme', pl: 'die Stimmen', ar: 'الصوت (صوت الإنسان)', s: 'Umm Kulthum hatte eine wunderbare {Stimme}.', sa: 'أمّ كلثوم كان لها صوت رائع.' },
    { g: 3, t: 'n', de: 'die Stille', f: 'nur Singular', ar: 'الصمت (الهدوء التامّ)', s: 'Plötzlich gab es im Radio nur {Stille}. Niemand hat gesprochen.', sa: 'فجأة لم يكن في الراديو إلّا الصمت. لم يتكلّم أحد.' },
    { g: 3, t: 'v', de: 'verschlafen', f: 'er verschläft, hat verschlafen', ar: 'يتأخّر في النوم', s: 'Ich habe {verschlafen} und bin zu spät zur Arbeit gekommen.', sa: 'تأخّرت في النوم ووصلت إلى العمل متأخّرًا.', konj: { ich: 'verschlafe', du: 'verschläfst', er: 'verschläft', Sie: 'verschlafen' } },
    { g: 3, t: 'n', de: 'der Sammler', pl: 'die Sammler', f: 'die Sammlerin, die Sammlerinnen', ar: 'جامع التحف', s: 'Der {Sammler} hat 500 alte Briefmarken.', sa: 'جامع التحف عنده 500 طابع بريد قديم.' },
    { g: 3, t: 'n', de: 'das Schnäppchen', pl: 'die Schnäppchen', ar: 'الصفقة الرابحة', s: 'Nur 5 Euro für die Lampe? Das ist ein {Schnäppchen}!', sa: '5 يورو فقط للمصباح؟ هذه صفقة رابحة!' },
    { g: 3, t: 'n', de: 'der Wert', pl: 'die Werte', ar: 'القيمة', s: 'Das alte Bild hat einen {Wert} von 10 000 Euro.', sa: 'اللوحة القديمة قيمتها 10 000 يورو.' },
    { g: 3, t: 'x', de: 'wertvoll', ar: 'قيّم (ثمين)', s: 'Das Bild ist sehr {wertvoll}. Es kostet eine Million.', sa: 'اللوحة ثمينة جدًّا. ثمنها مليون.' },
    { g: 3, t: 'x', de: 'befreundet', f: 'befreundet sein mit + D.', ar: 'صديق لـ (بينهما صداقة)', s: 'Er ist mit einer Kunstexpertin {befreundet}.', sa: 'إنّه صديق لخبيرة فنون.' },
    { g: 3, t: 'v', de: 'bestätigen', f: 'hat bestätigt', ar: 'يؤكّد', s: 'Die Expertin hat {bestätigt}: Das Bild ist echt.', sa: 'الخبيرة أكّدت: اللوحة أصلية.', konj: { ich: 'bestätige', du: 'bestätigst', er: 'bestätigt', Sie: 'bestätigen' } },
    { g: 3, t: 'n', de: 'das Quiz', pl: 'die Quizze', ar: 'المسابقة (بالأسئلة)', s: 'Im {Quiz} habe ich 8 von 10 Fragen richtig beantwortet.', sa: 'في المسابقة أجبت 8 من 10 أسئلة إجابة صحيحة.' },

    // 4 Malerei
    { g: 4, t: 'n', de: 'die Malerei', f: 'nur Singular', ar: 'فنّ الرسم', s: 'Ich interessiere mich für {Malerei} und gehe oft ins Museum.', sa: 'أهتمّ بفنّ الرسم وأذهب كثيرًا إلى المتحف.' },
    { g: 4, t: 'n', de: 'der Titel', pl: 'die Titel', ar: 'العنوان', s: 'Auf dem Bild mit dem {Titel} „Abend“ sieht man einen Fluss.', sa: 'في اللوحة التي عنوانها «المساء» يرى المرء نهرًا.' },
    { g: 4, t: 'n', de: 'die Bedeutung', pl: 'die Bedeutungen', ar: 'المعنى', s: 'Was ist die {Bedeutung} von diesem Wort?', sa: 'ما معنى هذه الكلمة؟' },
    { g: 4, t: 'n', de: 'der Ausblick', pl: 'die Ausblicke', ar: 'الإطلالة (المنظر)', s: 'Von hier hat man einen tollen {Ausblick} auf das Meer.', sa: 'من هنا يرى المرء إطلالة رائعة على البحر.' },
    { g: 4, t: 'n', de: 'das Blatt', pl: 'die Blätter', ar: 'الورقة (ورقة الشجر أو الورق)', s: 'Im Herbst fallen die {Blätter} von den Bäumen.', sa: 'في الخريف تسقط الأوراق من الأشجار.' },
    { g: 4, t: 'x', de: 'hübsch', ar: 'جميل (لطيف المظهر)', s: 'Das Kleid ist sehr {hübsch}. Es steht dir gut.', sa: 'الفستان جميل جدًّا. يليق بك.' },
    { g: 4, t: 'x', de: 'verrückt', ar: 'مجنون (غريب)', s: 'Ich finde die Farben auf dem Bild ein bisschen {verrückt}: ein grüner Himmel und eine blaue Sonne!', sa: 'أجد الألوان في اللوحة غريبة قليلًا: سماء خضراء وشمس زرقاء!' },
    { g: 4, t: 'x', de: 'uninteressant', ar: 'غير مثير للاهتمام', s: 'Das Bild zeigt nur eine weiße Wand. Ich finde es {uninteressant}.', sa: 'اللوحة تُظهر فقط حائطًا أبيض. أجدها غير مثيرة للاهتمام.' },
    { g: 4, t: 'x', de: 'abstrakt', ar: 'تجريديّ', s: 'Auf dem Bild sieht man keine Menschen, nur Farben und Formen. Es ist {abstrakt}.', sa: 'في اللوحة لا يرى المرء أناسًا، فقط ألوانًا وأشكالًا. إنّها تجريدية.' },
    { g: 4, t: 'n', de: 'der Vordergrund', pl: 'die Vordergründe', ar: 'المقدّمة (الجزء الأماميّ من الصورة)', s: 'Im {Vordergrund} sitzt eine Frau, hinten sieht man Berge.', sa: 'في مقدّمة الصورة تجلس امرأة، وفي الخلف يرى المرء جبالًا.' },
    { g: 4, t: 'n', de: 'der Hintergrund', pl: 'die Hintergründe', ar: 'الخلفية', s: 'Vorne steht ein Haus, im {Hintergrund} sieht man die Pyramiden.', sa: 'في الأمام بيت، وفي الخلفية يرى المرء الأهرامات.' },
    { g: 4, t: 'x', de: 'davor', sg: 'dav', ar: 'أمامه', s: 'In der Mitte steht ein Baum. {Davor} spielen zwei Kinder.', sa: 'في الوسط شجرة. أمامها يلعب طفلان.' },
    { g: 4, t: 'x', de: 'dahinter', sg: 'dav', ar: 'خلفه', s: 'Vorne ist ein Haus. {Dahinter} liegt ein großer Garten.', sa: 'في الأمام بيت. خلفه تقع حديقة كبيرة.' },
    { g: 4, t: 'n', de: 'die Stelle', pl: 'die Stellen', ar: 'الموضع (المكان)', s: 'Das alte Bild zeigt die {Stelle}, wo heute der Supermarkt ist.', sa: 'اللوحة القديمة تُظهر المكان الذي يوجد فيه السوبرماركت اليوم.' },
    { g: 4, t: 'x', de: 'hellgrün', ar: 'أخضر فاتح', s: 'Im Frühling sind die Blätter {hellgrün}.', sa: 'في الربيع تكون الأوراق خضراء فاتحة.' },
    { g: 4, t: 'x', de: 'dunkelblau', ar: 'أزرق غامق', s: 'In der Nacht ist der Himmel {dunkelblau}.', sa: 'في الليل تكون السماء زرقاء غامقة.' },
    { g: 4, t: 'v', de: 'abmalen', f: 'ab|malen, hat abgemalt', ar: 'ينسخ (برسم مطابق)', s: 'Der Schüler {malt} das berühmte Bild {ab}.', sa: 'التلميذ يرسم نسخة من اللوحة المشهورة.' },

    // 5 Redemittel (KB „kurz und klar“)
    { g: 5, t: 'w', de: 'Die Band gibt es seit 2010.', ar: 'الفرقة موجودة منذ 2010.' },
    { g: 5, t: 'w', de: 'In den Liedern geht es oft um die Liebe.', ar: 'في الأغاني يدور الحديث غالبًا عن الحبّ.' },
    { g: 5, t: 'w', de: 'Am liebsten höre ich sie, wenn ich Auto fahre.', ar: 'أحبّ أن أسمعها أكثر شيء عندما أقود السيارة.' },
    { g: 5, t: 'w', de: 'Am besten gefällt mir das Lied, weil es so melodisch ist.', ar: 'أكثر ما يعجبني هذه الأغنية، لأنّ لحنها جميل جدًّا.' },
    { g: 5, t: 'w', de: 'Auf dem Bild sieht man einen Hafen.', ar: 'في اللوحة يرى المرء ميناءً.' },
    { g: 5, t: 'w', de: 'Im Vordergrund steht ein Mann.', sg: 'ort', ar: 'في مقدّمة الصورة يقف رجل.' },
    { g: 5, t: 'w', de: 'Rechts in der Ecke ist eine Katze.', sg: 'ort', ar: 'على اليمين في الزاوية قطّة.' },
    { g: 5, t: 'w', de: 'Das Bild hat hübsche Farben.', sg: 'pos', ar: 'اللوحة ألوانها جميلة.' },
    { g: 5, t: 'w', de: 'Ich finde das Bild langweilig.', ar: 'أجد اللوحة مملّة.' },
    { g: 5, t: 'w', de: 'Das ist eine witzige Idee.', sg: 'pos', ar: 'هذه فكرة طريفة.' },

    // 6 andere wichtige Wörter und Wendungen
    { g: 6, t: 'n', de: 'die Kriminalität', f: 'nur Singular', ar: 'الجريمة (الإجرام)', s: 'In der Stadt gibt es wenig {Kriminalität}. Man kann nachts sicher spazieren gehen.', sa: 'في المدينة القليل من الجريمة. يمكن للمرء أن يتمشّى ليلًا بأمان.' },
    { g: 6, t: 'n', de: 'die Gewalt', f: 'nur Singular', ar: 'العنف', s: 'In diesem Film gibt es zu viel {Gewalt}. Er ist nicht für Kinder.', sa: 'في هذا الفيلم يوجد عنف كثير جدًّا. ليس للأطفال.' },
    { g: 6, t: 'x', de: 'wild', ar: 'جامح (برّيّ)', s: 'Als Student hatte ich eine {wilde} Zeit mit vielen Partys.', sa: 'كطالب عشت فترة جامحة مع حفلات كثيرة.' },
    { g: 6, t: 'w', de: 'gut gelaunt sein', ar: 'يكون في مزاج جيد', s: 'Heute scheint die Sonne und alle sind gut {gelaunt}.', sa: 'اليوم تشرق الشمس والجميع في مزاج جيد.' },
    { g: 6, t: 'x', de: 'zweijährig', ar: 'ذو سنتين (عمره سنتان)', s: 'Er hat eine {zweijährige} Tochter.', sa: 'عنده ابنة عمرها سنتان.' },
    { g: 6, t: 'x', de: 'knapp', ar: 'بالكاد (تقريبًا)', s: 'Der Film dauert {knapp} zwei Stunden, genau 1 Stunde 55 Minuten.', sa: 'الفيلم يستغرق ساعتين تقريبًا، بالضبط ساعة و55 دقيقة.' },
    { g: 6, t: 'x', de: 'unendlich', ar: 'لا نهائيّ', s: 'Die Wüste ist so groß, sie sieht {unendlich} aus.', sa: 'الصحراء كبيرة جدًّا، تبدو بلا نهاية.' },
    { g: 6, t: 'x', de: 'abschließend', ar: 'ختامًا', s: '{Abschließend} möchte ich sagen: Das Buch ist sehr gut.', sa: 'ختامًا أودّ أن أقول: الكتاب جيد جدًّا.' },
    { g: 6, t: 'x', de: 'insbesondere', ar: 'خاصّةً', s: 'Ich mag Musik, {insbesondere} arabischen Pop.', sa: 'أحبّ الموسيقى، خاصّةً البوب العربيّ.' },
    { g: 6, t: 'v', de: 'auffallen', f: 'auf|fallen, er fällt auf, ist aufgefallen', ar: 'يلفت النظر', s: 'Was {fällt} dir an dem Bild {auf}?', sa: 'ما الذي يلفت نظرك في اللوحة؟' },
    { g: 6, t: 'v', de: 'erhalten', f: 'er erhält, hat erhalten', ar: 'يتلقّى (يحصل على)', s: 'Ich habe Ihre E-Mail gestern {erhalten}.', sa: 'تلقّيت رسالتك الإلكترونية أمس.', konj: { ich: 'erhalte', du: 'erhältst', er: 'erhält', Sie: 'erhalten' } },
    { g: 6, t: 'n', de: 'die Hauptrolle', pl: 'die Hauptrollen', ar: 'الدور الرئيسيّ', s: 'Adel Imam spielt die {Hauptrolle} in meinem Lieblingsfilm.', sa: 'عادل إمام يلعب الدور الرئيسيّ في فيلمي المفضّل.' },
    { g: 6, t: 'n', de: 'der Wanderer', pl: 'die Wanderer', f: 'die Wanderin, die Wanderinnen', ar: 'المتجوّل سيرًا (المتنزّه)', s: 'Auf dem Bild sieht man einen {Wanderer} auf einem Berg.', sa: 'في اللوحة يرى المرء متجوّلًا على جبل.' },
    { g: 6, t: 'n', de: 'die Realität', f: 'nur Singular', ar: 'الواقع', s: 'Im Film ist alles schön, aber die {Realität} ist anders.', sa: 'في الفيلم كل شيء جميل، لكنّ الواقع مختلف.' },
    { g: 6, t: 'n', de: 'die Rückfrage', pl: 'die Rückfragen', ar: 'الاستفسار', s: 'Bei {Rückfragen} rufen Sie mich bitte an.', sa: 'في حال وجود استفسارات اتّصل بي من فضلك.' },
    { g: 6, t: 'w', de: 'unter anderem', f: 'u. a.', ar: 'من بين أمور أخرى', s: 'Auf dem Festival spielen unter {anderem} Wegz und Cairokee.', sa: 'في المهرجان يعزف من بين آخرين ويجز وكايروكي.' },
    { g: 6, t: 'w', de: 'wie immer', ar: 'كالعادة', s: 'Er ist wie {immer} zu spät gekommen.', sa: 'جاء متأخّرًا كالعادة.' },
    { g: 6, t: 'x', de: 'jemand', f: 'jemand / jemanden', sg: 'jem', ar: 'أحد (شخص ما)', s: 'Hat {jemand} meinen Schlüssel gesehen?', sa: 'هل رأى أحد مفتاحي؟' },
    { g: 6, t: 'x', de: 'niemand', f: 'niemand / niemanden', sg: 'jem', ar: 'لا أحد', s: 'Ich habe geklingelt, aber {niemand} hat aufgemacht.', sa: 'رننت الجرس، لكن لم يفتح أحد.' }
  ],

  /* Redemittel „kurz und klar“ (KB S. 145): Frage → passende Antwort. k = Thema (Antworten mit anderem k sind falsch) */
  dialog: [
    { k: 'band', q: 'Wie heißt deine Lieblingsband?', qa: 'ما اسم فرقتك المفضّلة؟', r: 'Sie heißen Cairokee.', ra: 'اسمهم كايروكي.' },
    { k: 'band', q: 'Seit wann gibt es die Band?', qa: 'منذ متى توجد الفرقة؟', r: 'Die Band gibt es seit 2003.', ra: 'الفرقة موجودة منذ 2003.' },
    { k: 'band', q: 'Wie viele Mitglieder hat die Band?', qa: 'كم عضوًا في الفرقة؟', r: 'Die Band hat fünf Mitglieder.', ra: 'الفرقة فيها خمسة أعضاء.' },
    { k: 'band', q: 'Was für Musik machen sie?', qa: 'أيّ نوع من الموسيقى يقدّمون؟', r: 'Sie spielen Rock. Die Musik ist rockig, aber auch melodisch.', ra: 'يعزفون الروك. الموسيقى بأسلوب الروك لكنّها لحنية أيضًا.' },
    { k: 'band', q: 'Worum geht es in den Liedern?', qa: 'عن ماذا تتحدّث الأغاني؟', r: 'In den Liedern geht es oft um das Leben in Ägypten.', ra: 'في الأغاني يدور الحديث غالبًا عن الحياة في مصر.' },
    { k: 'band', q: 'Wann hörst du die Musik am liebsten?', qa: 'متى تحبّ أن تسمع الموسيقى أكثر شيء؟', r: 'Am liebsten höre ich sie, wenn ich Auto fahre.', ra: 'أحبّ أن أسمعها أكثر شيء عندما أقود السيارة.' },
    { k: 'bild', q: 'Was sieht man auf dem Bild?', qa: 'ماذا يرى المرء في اللوحة؟', r: 'Auf dem Bild sieht man einen Hafen mit vielen Schiffen.', ra: 'في اللوحة يرى المرء ميناءً بسفن كثيرة.' },
    { k: 'bild', q: 'Was ist im Vordergrund?', qa: 'ماذا يوجد في مقدّمة اللوحة؟', r: 'Im Vordergrund steht ein Mann mit einem Hut.', ra: 'في مقدّمة اللوحة يقف رجل بقبّعة.' },
    { k: 'bild', q: 'Und was sieht man im Hintergrund?', qa: 'وماذا يرى المرء في الخلفية؟', r: 'Im Hintergrund sind Berge und ein dunkelblauer Himmel.', ra: 'في الخلفية جبال وسماء زرقاء غامقة.' },
    { k: 'bild', q: 'Wie findest du das Bild?', qa: 'كيف تجد اللوحة؟', r: 'Ich finde es kreativ. Es hat hübsche Farben.', ra: 'أجدها مبدعة. ألوانها جميلة.' },
    { k: 'bild', q: 'Was fällt dir an dem Bild auf?', qa: 'ما الذي يلفت نظرك في اللوحة؟', r: 'Die Farben sind ein bisschen verrückt: Der Himmel ist grün!', ra: 'الألوان غريبة قليلًا: السماء خضراء!' },
    { k: 'ticket', q: 'Was kostet das Ticket?', qa: 'كم ثمن التذكرة؟', r: '49 Euro inklusive Mehrwertsteuer.', ra: '49 يورو شاملة ضريبة القيمة المضافة.' },
    { k: 'ticket', q: 'Möchten Sie einen Sitzplatz oder einen Stehplatz?', qa: 'هل تريد مقعدًا أم مكان وقوف؟', r: 'Einen Sitzplatz, bitte, in der zweiten Reihe.', ra: 'مقعدًا من فضلك، في الصفّ الثاني.' },
    { k: 'ticket', q: 'Wie möchten Sie bezahlen?', qa: 'كيف تريد أن تدفع؟', r: 'Per Überweisung, bitte.', ra: 'بالتحويل البنكيّ من فضلك.' },
    { k: 'ticket', q: 'Gibt es Versandkosten?', qa: 'هل توجد تكاليف شحن؟', r: 'Nein, das Ticket kommt kostenlos per Mail.', ra: 'لا، التذكرة تصل مجّانًا عبر البريد الإلكترونيّ.' },
    { k: 'pron', q: 'Hast du jemanden auf dem Festival getroffen?', qa: 'هل قابلت أحدًا في المهرجان؟', r: 'Nein, ich habe niemanden getroffen.', ra: 'لا، لم أقابل أحدًا.' },
    { k: 'pron', q: 'Hast du alles für den Ausflug?', qa: 'هل معك كل شيء للرحلة؟', r: 'Ja, alles ist im Rucksack.', ra: 'نعم، كل شيء في حقيبة الظهر.' },
    { k: 'pron', q: 'Wer ist der Mann auf dem Foto?', qa: 'من الرجل الذي في الصورة؟', r: 'Das ist der Mann, der das Bild gekauft hat.', ra: 'هذا هو الرجل الذي اشترى اللوحة.' },
    { k: 'pron', q: 'Welche Sängerin meinst du?', qa: 'أيّ مغنّية تقصد؟', r: 'Die Sängerin, die wir im Konzert gesehen haben.', ra: 'المغنّية التي رأيناها في الحفل.' }
  ],
  dialogThemen: {
    band: ['eine Band vorstellen', 'تقديم فرقة موسيقية'],
    bild: ['über ein Bild sprechen', 'الحديث عن لوحة'],
    ticket: ['ein Ticket kaufen', 'شراء تذكرة'],
    pron: ['Indefinitpronomen und Relativsätze', 'الضمائر غير المحدّدة وجمل الصلة']
  },

  /* Rollenspiele: Sie spielen B. d = zwei Sätze, die an dieser Stelle NICHT passen */
  gespraeche: [
    {
      titel: 'Zusammen aufs Festival', titelAr: 'معًا إلى المهرجان', a: 'Youssef', b: 'Sie',
      sit: 'Ihr Freund Youssef möchte mit Ihnen im Sommer auf ein Musikfestival gehen. Sie planen zusammen.', sitAr: 'صديقك يوسف يريد أن يذهب معك في الصيف إلى مهرجان موسيقيّ. تخطّطان معًا.',
      zeilen: [
        { p: 'a', de: 'Hast du Lust, im August mit mir auf das Festival zu gehen?', ar: 'هل عندك رغبة أن تذهب معي في أغسطس إلى المهرجان؟' },
        { p: 'b', de: 'Ja, klar! Wer spielt denn dieses Jahr?', ar: 'نعم، طبعًا! من يعزف هذا العام؟', d: ['Ja, klar! Die Mehrwertsteuer ist 19 Prozent.', 'Ich habe verschlafen.'] },
        { p: 'a', de: 'Unter anderem Cairokee und viele Bands aus Deutschland. Rock, Pop und Rap.', ar: 'من بين آخرين كايروكي وفرق كثيرة من ألمانيا. روك وبوب وراب.' },
        { p: 'b', de: 'Super! Cairokee möchte ich schon lange live hören. Wie viel kosten die Tickets?', ar: 'رائع! أريد منذ مدّة طويلة أن أسمع كايروكي مباشرةً. كم ثمن التذاكر؟', d: ['Super! Im Vordergrund steht ein Mann.', 'Super! Der König wohnt im Schloss.'] },
        { p: 'a', de: '120 Euro für drei Tage, inklusive Campingplatz.', ar: '120 يورو لثلاثة أيام، شاملة موقع التخييم.' },
        { p: 'b', de: 'Das ist okay. Und die Verpflegung? Ist das Essen auch dabei?', ar: 'هذا مقبول. والإعاشة؟ هل الأكل مشمول أيضًا؟', d: ['Das ist okay. Die Band gibt es seit 2010.', 'Das Bild ist abstrakt.'] },
        { p: 'a', de: 'Nein, aber wir können Essen in den Rucksack packen. Und es gibt dort viele Stände.', ar: 'لا، لكن يمكننا أن نضع أكلًا في حقيبة الظهر. وهناك أكشاك كثيرة.' },
        { p: 'b', de: 'Gut. Ich kaufe die Tickets heute Abend online. Hast du ein Zelt?', ar: 'جيد. سأشتري التذاكر هذا المساء عبر الإنترنت. هل عندك خيمة؟', d: ['Gut. Abschließend möchte ich sagen: Das Buch ist gut.', 'Gut. Das ist ein Schnäppchen!'] },
        { p: 'a', de: 'Ja, ein Zelt für zwei Personen. Ich freue mich schon!', ar: 'نعم، خيمة لشخصين. أنا متحمّس بالفعل!' },
        { p: 'b', de: 'Ich auch! Die Stimmung auf Festivals ist immer super.', ar: 'وأنا أيضًا! الأجواء في المهرجانات دائمًا رائعة.', d: ['Ich auch! Die Überweisung kostet eine Gebühr.', 'Ich auch! Niemand hat aufgemacht.'] }
      ]
    },
    {
      titel: 'Meine Lieblingsband', titelAr: 'فرقتي المفضّلة', a: 'Mitschülerin Anna', b: 'Sie',
      sit: 'Im Deutschkurs stellen alle ihren Lieblingsmusiker oder ihre Lieblingsband vor. Ihre Mitschülerin Anna fragt Sie.', sitAr: 'في دورة الألمانية يقدّم الجميع موسيقيّهم أو فرقتهم المفضّلة. زميلتك آنا تسألك.',
      zeilen: [
        { p: 'a', de: 'Welche Musik hörst du gern?', ar: 'أيّ موسيقى تحبّ أن تسمع؟' },
        { p: 'b', de: 'Ich höre gern arabischen Rock. Meine Lieblingsband heißt Cairokee.', ar: 'أحبّ أن أسمع الروك العربيّ. فرقتي المفضّلة اسمها كايروكي.', d: ['Ich zahle per Überweisung.', 'Im Hintergrund sind Berge.'] },
        { p: 'a', de: 'Die kenne ich nicht. Woher kommen sie?', ar: 'لا أعرفهم. من أين هم؟' },
        { p: 'b', de: 'Sie kommen aus Kairo. Die Band gibt es seit 2003 und sie hat fünf Mitglieder.', ar: 'هم من القاهرة. الفرقة موجودة منذ 2003 وفيها خمسة أعضاء.', d: ['Sie kommen per Mail, ohne Versandkosten.', 'Sie sind auf dem Bild rechts in der Ecke.'] },
        { p: 'a', de: 'Und worum geht es in den Liedern?', ar: 'وعن ماذا تتحدّث الأغاني؟' },
        { p: 'b', de: 'In den Liedern geht es oft um junge Leute und das Leben in Ägypten.', ar: 'في الأغاني يدور الحديث غالبًا عن الشباب والحياة في مصر.', d: ['In den Liedern ist ein Stehplatz billiger.', 'In den Liedern sitzt eine Katze im Vordergrund.'] },
        { p: 'a', de: 'Interessant! Hatten sie viele Hits?', ar: 'مثير للاهتمام! هل كانت لهم أغانٍ ناجحة كثيرة؟' },
        { p: 'b', de: 'Ja, viele. Am besten gefällt mir das Lied „Ya El Midan“, weil es so melodisch ist.', ar: 'نعم، كثيرة. أكثر ما يعجبني أغنية «يا الميدان»، لأنّ لحنها جميل جدًّا.', d: ['Ja. Ich habe verschlafen.', 'Ja. Die Vorwahl von Ägypten ist 0020.'] },
        { p: 'a', de: 'Wann hörst du sie am liebsten?', ar: 'متى تحبّ أن تسمعهم أكثر شيء؟' },
        { p: 'b', de: 'Am liebsten höre ich sie, wenn ich Auto fahre. Dann singe ich laut mit!', ar: 'أحبّ أن أسمعهم أكثر شيء عندما أقود السيارة. وحينها أغنّي معهم بصوت عالٍ!', d: ['Am liebsten im Warenkorb.', 'Am liebsten in der Realität mit Gewalt.'] }
      ]
    },
    {
      titel: 'Im Museum', titelAr: 'في المتحف', a: 'Freundin Laura', b: 'Sie',
      sit: 'Sie sind mit Ihrer Freundin Laura im Kunstmuseum. Sie stehen vor einem Bild und sprechen darüber.', sitAr: 'أنت مع صديقتك لورا في متحف الفنون. تقفان أمام لوحة وتتحدّثان عنها.',
      zeilen: [
        { p: 'a', de: 'Schau mal, das Bild hier! Was sieht man darauf?', ar: 'انظر، هذه اللوحة! ماذا يُرى فيها؟' },
        { p: 'b', de: 'Auf dem Bild mit dem Titel „Der Hafen“ sieht man viele Schiffe.', ar: 'في اللوحة التي عنوانها «الميناء» يرى المرء سفنًا كثيرة.', d: ['Die Band hat fünf Mitglieder.', 'Das Ticket kostet 49 Euro.'] },
        { p: 'a', de: 'Und wer ist der Mann vorne?', ar: 'ومن الرجل في الأمام؟' },
        { p: 'b', de: 'Im Vordergrund steht ein Fischer. Davor liegen Netze und Fische.', ar: 'في مقدّمة اللوحة يقف صيّاد. أمامه شِباك وأسماك.', d: ['Im Vordergrund ist ein Campingplatz für das Festival.', 'Das ist der Nachrichtensprecher, der eingeschlafen ist.'] },
        { p: 'a', de: 'Und im Hintergrund?', ar: 'وفي الخلفية؟' },
        { p: 'b', de: 'Im Hintergrund sieht man eine Stadt und einen dunkelblauen Himmel. Ich glaube, es ist Abend.', ar: 'في الخلفية يرى المرء مدينة وسماء زرقاء غامقة. أظنّ أنّه المساء.', d: ['Im Hintergrund zahle ich per Überweisung.', 'Im Hintergrund höre ich Cairokee im Auto.'] },
        { p: 'a', de: 'Wie findest du das Bild?', ar: 'كيف تجد اللوحة؟' },
        { p: 'b', de: 'Ich finde es sehr schön. Das Bild hat hübsche Farben und sieht realistisch aus.', ar: 'أجدها جميلة جدًّا. ألوان اللوحة جميلة وتبدو واقعية.', d: ['Ich finde es schön. Die Versandkosten sind 4,90 Euro.', 'Ich habe niemanden getroffen.'] },
        { p: 'a', de: 'Ich auch. Wollen wir noch eine Führung mitmachen? Sie beginnt um drei.', ar: 'وأنا أيضًا. هل نشارك أيضًا في جولة مع مرشد؟ تبدأ الساعة الثالثة.' },
        { p: 'b', de: 'Gute Idee! Dann erfahren wir mehr über die Bedeutung der Bilder.', ar: 'فكرة جيدة! فنعرف أكثر عن معنى اللوحات.', d: ['Gute Idee! Ich kaufe einen Stehplatz.', 'Gute Idee! Ich habe verschlafen.'] }
      ]
    },
    {
      titel: 'Rückfrage beim Ticketservice', titelAr: 'استفسار لدى خدمة التذاكر', a: 'Ticketservice', b: 'Sie',
      sit: 'Sie haben online zwei Konzerttickets gekauft, aber noch keine Bestätigung bekommen. Sie rufen beim Ticketservice an.', sitAr: 'اشتريت عبر الإنترنت تذكرتين لحفل، لكنّك لم تحصل بعد على تأكيد. تتّصل بخدمة التذاكر.',
      zeilen: [
        { p: 'a', de: 'Ticketservice, guten Tag! Was kann ich für Sie tun?', ar: 'خدمة التذاكر، نهارك سعيد! ماذا يمكنني أن أفعل لك؟' },
        { p: 'b', de: 'Guten Tag! Ich habe eine Rückfrage. Ich habe gestern zwei Tickets gekauft, aber keine Mail erhalten.', ar: 'نهارك سعيد! عندي استفسار. اشتريت أمس تذكرتين، لكنّي لم أتلقَّ أيّ رسالة.', d: ['Guten Tag! Im Vordergrund steht ein Fischer.', 'Guten Tag! Die Band gibt es seit 2003.'] },
        { p: 'a', de: 'Das tut mir leid. Wie war Ihre Zahlungsart?', ar: 'أنا آسف لذلك. ما كانت طريقة الدفع؟' },
        { p: 'b', de: 'Ich habe per Überweisung bezahlt.', ar: 'دفعت بالتحويل البنكيّ.', d: ['Ich habe einen Rucksack.', 'Ich finde das Bild langweilig.'] },
        { p: 'a', de: 'Ah, dann dauert es zwei Werktage. Wir schicken die Tickets erst nach der Zahlung.', ar: 'آه، إذن يستغرق الأمر يومي عمل. نرسل التذاكر فقط بعد الدفع.' },
        { p: 'b', de: 'Verstehe. Muss ich noch Versandkosten oder eine Gebühr bezahlen?', ar: 'فهمت. هل يجب أن أدفع أيضًا تكاليف شحن أو رسومًا؟', d: ['Verstehe. Wer ist der Mann vorne?', 'Verstehe. In den Liedern geht es um die Liebe.'] },
        { p: 'a', de: 'Nein, der Preis ist inklusive Mehrwertsteuer und Versand per Mail. Darf ich Ihre Mobilnummer haben?', ar: 'لا، السعر شامل ضريبة القيمة المضافة والإرسال عبر البريد الإلكترونيّ. هل يمكنني أن آخذ رقم هاتفك المحمول؟' },
        { p: 'b', de: 'Ja, meine Nummer ist 0176 5544 321.', ar: 'نعم، رقمي هو 0176 5544 321.', d: ['Ja, das ist ein Schnäppchen.', 'Ja, die Farben sind verrückt.'] },
        { p: 'a', de: 'Danke. Wenn das Geld da ist, bekommen Sie eine SMS und die Tickets.', ar: 'شكرًا. عندما يصل المال ستحصل على رسالة قصيرة والتذاكر.' },
        { p: 'b', de: 'Perfekt. Vielen Dank für Ihre Hilfe!', ar: 'ممتاز. شكرًا جزيلًا على مساعدتك!', d: ['Perfekt. Im Hintergrund sind Berge.', 'Perfekt. Ich habe niemanden gesehen.'] }
      ]
    },
    {
      titel: 'Ein Schnäppchen auf dem Flohmarkt', titelAr: 'صفقة رابحة في سوق المستعمل', a: 'Verkäufer', b: 'Sie',
      sit: 'Sie sind auf dem Flohmarkt und sehen ein altes Bild. Sie sprechen mit dem Verkäufer.', sitAr: 'أنت في سوق المستعمل وترى لوحة قديمة. تتحدّث مع البائع.',
      zeilen: [
        { p: 'a', de: 'Guten Morgen! Gefällt Ihnen das Bild?', ar: 'صباح الخير! هل تعجبك اللوحة؟' },
        { p: 'b', de: 'Ja, sehr. Was sieht man darauf? Ist das ein Fluss?', ar: 'نعم، جدًّا. ماذا يُرى فيها؟ هل هذا نهر؟', d: ['Ja. Ich habe die Tickets online gekauft.', 'Ja. Die Band hat fünf Mitglieder.'] },
        { p: 'a', de: 'Ja, das ist der Rhein. Das Bild zeigt die Stelle, wo heute die Brücke ist.', ar: 'نعم، هذا نهر الراين. اللوحة تُظهر المكان الذي يوجد فيه الجسر اليوم.' },
        { p: 'b', de: 'Interessant! Und wer ist der Mann im Vordergrund?', ar: 'مثير للاهتمام! ومن الرجل في المقدّمة؟', d: ['Interessant! Gibt es Versandkosten?', 'Interessant! Wann hörst du die Musik?'] },
        { p: 'a', de: 'Das ist ein Wanderer. Dahinter sieht man ein kleines Dorf.', ar: 'هذا متجوّل. خلفه يرى المرء قرية صغيرة.' },
        { p: 'b', de: 'Das Bild hat hübsche Farben. Was kostet es?', ar: 'اللوحة ألوانها جميلة. كم ثمنها؟', d: ['Die Band gibt es seit 2010.', 'Ich habe verschlafen. Wie immer.'] },
        { p: 'a', de: 'Nur 10 Euro.', ar: '10 يورو فقط.' },
        { p: 'b', de: 'Nur 10 Euro? Das ist ein Schnäppchen! Ich nehme es.', ar: '10 يورو فقط؟ هذه صفقة رابحة! سآخذها.', d: ['Nur 10 Euro? Ich finde das Bild langweilig.', 'Nur 10 Euro? Ich zahle eine Gebühr.'] },
        { p: 'a', de: 'Vielleicht ist es ja wertvoll. Kennen Sie jemanden, der etwas über Kunst weiß?', ar: 'ربما تكون ثمينة. هل تعرف أحدًا يفهم في الفنّ؟' },
        { p: 'b', de: 'Ja, ich bin mit einem Sammler befreundet. Er kann mir sagen, was das Bild wert ist.', ar: 'نعم، أنا صديق لجامع تحف. يستطيع أن يقول لي كم تساوي اللوحة.', d: ['Ja, die Stimmung auf dem Festival war super.', 'Ja, ich möchte einen Sitzplatz in der zweiten Reihe.'] }
      ]
    }
  ],

  /* Sprechkarten (wie Goethe A2 Sprechen Teil 1): Stichwort → Frage → Musterantwort */
  fragen: [
    { stich: 'Musik?', q: 'Welche Musik hörst du gern?', qa: 'أيّ موسيقى تحبّ أن تسمع؟', a: 'Ich höre gern arabischen Pop, zum Beispiel Amr Diab.', aa: 'أحبّ أن أسمع البوب العربيّ، مثلًا عمرو دياب.' },
    { stich: 'Lieblingssänger?', q: 'Wer ist dein Lieblingssänger oder deine Lieblingssängerin?', qa: 'من مغنّيك أو مغنّيتك المفضّلة؟', a: 'Umm Kulthum. Sie hatte eine wunderbare Stimme.', aa: 'أمّ كلثوم. كان لها صوت رائع.' },
    { stich: 'Konzert?', q: 'Warst du schon einmal auf einem Konzert?', qa: 'هل ذهبت إلى حفل موسيقيّ من قبل؟', a: 'Ja, in Kairo. Die Stimmung war super, alle haben mitgesungen.', aa: 'نعم، في القاهرة. الأجواء كانت رائعة، الجميع غنّوا معًا.' },
    { stich: 'Festival?', q: 'Möchtest du auf ein Festival gehen?', qa: 'هل تريد أن تذهب إلى مهرجان؟', a: 'Ja, aber nicht auf den Campingplatz. Ich schlafe lieber im Hotel.', aa: 'نعم، لكن ليس في موقع التخييم. أفضّل النوم في فندق.' },
    { stich: 'Lieblingsfilm?', q: 'Was ist dein Lieblingsfilm?', qa: 'ما فيلمك المفضّل؟', a: 'Ein ägyptischer Film mit Adel Imam. Er spielt die Hauptrolle und ist sehr lustig.', aa: 'فيلم مصريّ مع عادل إمام. يلعب الدور الرئيسيّ ومضحك جدًّا.' },
    { stich: 'Buch?', q: 'Was für Bücher liest du gern?', qa: 'أيّ نوع من الكتب تحبّ أن تقرأ؟', a: 'Ich lese gern Romane, insbesondere von Nagib Machfus.', aa: 'أحبّ أن أقرأ الروايات، خاصّةً لنجيب محفوظ.' },
    { stich: 'Museum?', q: 'Gehst du gern ins Museum?', qa: 'هل تحبّ الذهاب إلى المتحف؟', a: 'Ja, am liebsten mit einer Führung. Dann verstehe ich mehr.', aa: 'نعم، أفضّل مع جولة مرشد. فأفهم أكثر.' },
    { stich: 'Malerei?', q: 'Was für Bilder gefallen dir?', qa: 'أيّ نوع من اللوحات يعجبك؟', a: 'Mir gefallen realistische Bilder. Abstrakte Bilder finde ich oft komisch.', aa: 'تعجبني اللوحات الواقعية. اللوحات التجريدية أجدها غريبة غالبًا.' },
    { stich: 'Online kaufen?', q: 'Kaufst du Tickets online?', qa: 'هل تشتري التذاكر عبر الإنترنت؟', a: 'Ja, das ist einfach. Ich bezahle meistens per Überweisung.', aa: 'نعم، هذا سهل. أدفع غالبًا بالتحويل البنكيّ.' },
    { stich: 'Sitzplatz?', q: 'Sitzt du im Kino lieber vorne oder hinten?', qa: 'هل تفضّل الجلوس في السينما في الأمام أم في الخلف؟', a: 'Lieber hinten, in der letzten Reihe. Da sieht man alles.', aa: 'أفضّل الخلف، في الصفّ الأخير. من هناك يرى المرء كل شيء.' },
    { stich: 'Radio?', q: 'Hörst du Radio?', qa: 'هل تسمع الراديو؟', a: 'Ja, im Auto höre ich immer die Nachrichten.', aa: 'نعم، في السيارة أسمع الأخبار دائمًا.' },
    { stich: 'Schnäppchen?', q: 'Hast du schon einmal ein Schnäppchen gemacht?', qa: 'هل عقدت صفقة رابحة من قبل؟', a: 'Ja, ich habe auf dem Flohmarkt ein Fahrrad für 20 Euro gekauft.', aa: 'نعم، اشتريت في سوق المستعمل درّاجة بـ 20 يورو.' },
    { stich: 'Sammeln?', q: 'Sammelst du etwas?', qa: 'هل تجمع شيئًا؟', a: 'Ja, ich sammle alte Münzen aus verschiedenen Ländern.', aa: 'نعم، أجمع عملات قديمة من بلدان مختلفة.' },
    { stich: 'Wochenende?', q: 'Was machst du am Wochenende zur Unterhaltung?', qa: 'ماذا تفعل في نهاية الأسبوع للتسلية؟', a: 'Ich sehe Filme mit der Familie oder wir gehen ins Kino.', aa: 'أشاهد الأفلام مع العائلة أو نذهب إلى السينما.' },
    { stich: 'Kultur in Ägypten?', q: 'Was ist in Ägypten kulturell interessant?', qa: 'ما المثير للاهتمام ثقافيًّا في مصر؟', a: 'Das Ägyptische Museum mit den Werken von den alten Königen, zum Beispiel Tutanchamun.', aa: 'المتحف المصريّ بأعمال الملوك القدماء، مثلًا توت عنخ آمون.' }
  ],

  /* Situationen für die Kapitelprüfung: a = richtige Wendung (= Eintrag in w), d = 3 Ablenker, die in der Situation NICHT passen */
  sit: [
    { a: 'Die Band gibt es seit 2010.', d: ['Im Vordergrund steht ein Mann.', 'Das Bild hat hübsche Farben.', 'Rechts in der Ecke ist eine Katze.'], s: 'Sie stellen eine Band vor. Sie sagen, wann die Band angefangen hat.', sa: 'تقدّم فرقة. تقول متى بدأت الفرقة.' },
    { a: 'In den Liedern geht es oft um die Liebe.', d: ['Im Vordergrund steht ein Mann.', 'Auf dem Bild sieht man einen Hafen.', 'Ich finde das Bild langweilig.'], s: 'Jemand fragt: „Welche Themen haben die Lieder von der Sängerin?“', sa: 'أحد يسأل: «ما مواضيع أغاني المغنّية؟»' },
    { a: 'Am liebsten höre ich sie, wenn ich Auto fahre.', d: ['Auf dem Bild sieht man einen Hafen.', 'Rechts in der Ecke ist eine Katze.', 'Das ist eine witzige Idee.'], s: 'Eine Freundin fragt, in welcher Situation Sie Ihre Lieblingsband am meisten hören.', sa: 'صديقة تسأل في أيّ موقف تسمع فرقتك المفضّلة أكثر شيء.' },
    { a: 'Am besten gefällt mir das Lied, weil es so melodisch ist.', d: ['Im Vordergrund steht ein Mann.', 'Auf dem Bild sieht man einen Hafen.', 'Rechts in der Ecke ist eine Katze.'], s: 'Sie sagen, welches Lied von der Band Ihr Favorit ist, und warum.', sa: 'تقول أيّ أغنية للفرقة هي المفضّلة لديك ولماذا.' },
    { a: 'Auf dem Bild sieht man einen Hafen.', d: ['Die Band gibt es seit 2010.', 'In den Liedern geht es oft um die Liebe.', 'Am liebsten höre ich sie, wenn ich Auto fahre.'], s: 'Sie beginnen, ein Bild zu beschreiben. Sie sagen zuerst, was man darauf sieht.', sa: 'تبدأ وصف لوحة. تقول أوّلًا ماذا يُرى فيها.' },
    { a: 'Im Vordergrund steht ein Mann.', d: ['Die Band gibt es seit 2010.', 'Ich finde das Bild langweilig.', 'In den Liedern geht es oft um die Liebe.'], s: 'Auf dem Bild ist ganz vorne eine Person. Sie beschreiben, wo sie ist.', sa: 'في اللوحة يوجد شخص في الأمام تمامًا. تصف أين هو.' },
    { a: 'Rechts in der Ecke ist eine Katze.', d: ['Die Band gibt es seit 2010.', 'Am liebsten höre ich sie, wenn ich Auto fahre.', 'Das ist eine witzige Idee.'], s: 'Auf dem Bild ist ein kleines Tier, ganz rechts in der Ecke. Sie beschreiben es.', sa: 'في اللوحة حيوان صغير، على اليمين تمامًا في الزاوية. تصفه.' },
    { a: 'Das Bild hat hübsche Farben.', d: ['Ich finde das Bild langweilig.', 'Die Band gibt es seit 2010.', 'In den Liedern geht es oft um die Liebe.'], s: 'Die Farben auf dem Bild gefallen Ihnen sehr gut. Was sagen Sie?', sa: 'الألوان في اللوحة تعجبك جدًّا. ماذا تقول؟' },
    { a: 'Ich finde das Bild langweilig.', d: ['Das Bild hat hübsche Farben.', 'Das ist eine witzige Idee.', 'Die Band gibt es seit 2010.'], s: 'Auf dem Bild ist nur eine graue Wand. Es gefällt Ihnen nicht.', sa: 'في اللوحة حائط رماديّ فقط. لا تعجبك.' },
    { a: 'Das ist eine witzige Idee.', d: ['Ich finde das Bild langweilig.', 'Die Band gibt es seit 2010.', 'In den Liedern geht es oft um die Liebe.'], s: 'Auf dem Bild trägt eine Katze eine Brille und liest Zeitung. Sie müssen lachen.', sa: 'في اللوحة قطّة ترتدي نظّارة وتقرأ الجريدة. تضحك.' }
  ],

  /* Lückentexte für die Kapitelprüfung: (n:Lösung) im Text, bank = Auswahl für alle Lücken (jedes Wort passt nur an EINE Stelle) */
  texte: [
    {
      titel: 'Tickets für das Festival', titelAr: 'تذاكر المهرجان',
      text: 'Gestern habe ich zwei Tickets für das (1:Festival) online gekauft.\nZuerst habe ich die Tickets in den (2:Warenkorb) gelegt. Der Preis war 120 Euro (3:inklusive) Mehrwertsteuer.\nAls (4:Zahlungsart) habe ich Überweisung gewählt. Es gibt keine (5:Versandkosten), denn die Tickets kommen per Mail.\nWir schlafen im Zelt auf dem (6:Campingplatz).',
      bank: ['Campingplatz', 'Festival', 'inklusive', 'Malerei', 'Versandkosten', 'Warenkorb', 'wertvoll', 'Zahlungsart']
    },
    {
      titel: 'Ein Bild beschreiben', titelAr: 'وصف لوحة',
      text: 'Auf dem Bild mit dem (1:Titel) „Am Nil“ sieht man einen Fluss.\nGanz vorne, im (2:Vordergrund), sitzt ein alter Mann in einem Boot. Ganz hinten, im (3:Hintergrund), sieht man Palmen und einen (4:dunkelblauen) Himmel.\nDie Farben sind (5:hübsch) und das Bild sieht realistisch aus. Mir gefällt es sehr gut.',
      bank: ['dunkelblauen', 'Hintergrund', 'hübsch', 'Rucksack', 'Titel', 'Verpflegung', 'Vordergrund']
    }
  ]
};
