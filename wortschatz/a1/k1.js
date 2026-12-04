/* Wortschatztrainer – Netzwerk neu A1, Kapitel 1 „Guten Tag!“
   Quellen: Übungsbuch Lernwortschatz S. 16–17 + Kursbuch „kurz und klar“ S. 17.
   t: n = Nomen, v = Verb, x = Wort, z = Zahl, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe (nie Ablenker füreinander) */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['a1-1'] = {
  kurs: 'a1', k: 1, titel: 'Guten Tag!', quelle: 'Lernwortschatz (ÜB S. 16–17) · kurz und klar (KB S. 17)',
  gruppen: [
    { de: 'sich vorstellen', ar: 'التعريف بالنفس' },
    { de: 'Länder und Sprachen', ar: 'البلدان واللغات' },
    { de: 'grüßen und verabschieden', ar: 'التحية والوداع' },
    { de: 'nach dem Befinden fragen', ar: 'السؤال عن الحال' },
    { de: 'Zahlen', ar: 'الأعداد' },
    { de: 'im Kurs', ar: 'في الدرس' },
    { de: 'andere wichtige Wörter und Wendungen', ar: 'كلمات وعبارات مهمة أخرى' }
  ],
  w: [
    // 0 sich vorstellen
    { g: 0, t: 'n', de: 'der Name', pl: 'die Namen', sg: 'name', ar: 'الاسم', s: 'Mein {Name} ist Anna Weber.', sa: 'اسمي آنا فيبر.' },
    { g: 0, t: 'x', de: 'mein', sg: 'poss', ar: 'ـي (للملكية، مثل: اسمي)', s: '{Mein} Name ist Paul.', sa: 'اسمي باول.' },
    { g: 0, t: 'x', de: 'dein', sg: 'poss', ar: 'ـكَ (للمخاطَب، غير رسمي)', s: 'Wie ist {dein} Name?', sa: 'ما اسمك؟' },
    { g: 0, t: 'x', de: 'Ihr', sg: 'poss', ar: 'ـكَ / ـكم (للمخاطَب، رسمي)', s: 'Wie ist {Ihr} Name?', sa: 'ما اسمك؟ (بصيغة رسمية)' },
    { g: 0, t: 'n', de: 'der Vorname', pl: 'die Vornamen', sg: 'name', ar: 'الاسم الأول', s: 'Mein {Vorname} ist Nina.', sa: 'اسمي الأول نينا.' },
    { g: 0, t: 'n', de: 'der Nachname', pl: 'die Nachnamen', sg: 'name', ar: 'اسم العائلة', s: 'Mein {Nachname} ist Weber.', sa: 'اسم عائلتي فيبر.' },
    { g: 0, t: 'v', de: 'buchstabieren', ar: 'يتهجّى', s: 'Ich {buchstabiere}: A – N – N – A.', sa: 'أتهجّى: A – N – N – A.', konj: { ich: 'buchstabiere', du: 'buchstabierst', er: 'buchstabiert', Sie: 'buchstabieren' } },
    { g: 0, t: 'v', de: 'heißen', ar: 'يُسمّى (اسمه …)', s: 'Ich {heiße} Niklas.', sa: 'اسمي نيكلاس.', konj: { ich: 'heiße', du: 'heißt', er: 'heißt', Sie: 'heißen' } },
    { g: 0, t: 'v', de: 'sein', f: 'er ist', ar: 'يكون', s: 'Ich {bin} Julia.', sa: 'أنا يوليا.', konj: { ich: 'bin', du: 'bist', er: 'ist', Sie: 'sind' } },
    { g: 0, t: 'v', de: 'wohnen', ar: 'يسكن', s: 'Ich {wohne} in Frankfurt.', sa: 'أسكن في فرانكفورت.', konj: { ich: 'wohne', du: 'wohnst', er: 'wohnt', Sie: 'wohnen' } },
    { g: 0, t: 'x', de: 'in', ar: 'في', s: 'Ich wohne {in} Berlin.', sa: 'أسكن في برلين.' },
    { g: 0, t: 'n', de: 'die Stadt', pl: 'die Städte', ar: 'المدينة', s: 'Die {Stadt} heißt Hamburg.', sa: 'اسم المدينة هامبورغ.' },
    { g: 0, t: 'x', de: 'wie', ar: 'كيف / ما', s: '{Wie} heißt du?', sa: 'ما اسمك؟' },
    { g: 0, t: 'x', de: 'wer', ar: 'مَن', s: '{Wer} bist du?', sa: 'مَن أنت؟' },
    { g: 0, t: 'x', de: 'wo', ar: 'أين', s: '{Wo} wohnst du?', sa: 'أين تسكن؟' },
    { g: 0, t: 'x', de: 'woher', ar: 'من أين', s: '{Woher} kommst du?', sa: 'من أين أنت؟' },
    { g: 0, t: 'w', de: 'Das ist Herr/Frau …', ar: 'هذا السيد … / هذه السيدة …', s: 'Das ist {Frau} Lang.', sa: 'هذه السيدة لانغ.' },
    { g: 0, t: 'n', de: 'die E-Mail-Adresse', pl: 'die E-Mail-Adressen', ar: 'عنوان البريد الإلكتروني', s: 'Wie ist Ihre {E-Mail-Adresse}?', sa: 'ما عنوان بريدك الإلكتروني؟' },
    { g: 0, t: 'n', de: 'die Handynummer', pl: 'die Handynummern', sg: 'nummer', ar: 'رقم الهاتف المحمول', s: 'Wie ist deine {Handynummer}?', sa: 'ما رقم هاتفك المحمول؟' },
    { g: 0, t: 'n', de: 'die Telefonnummer', pl: 'die Telefonnummern', sg: 'nummer', ar: 'رقم الهاتف', s: 'Wie ist Ihre {Telefonnummer}?', sa: 'ما رقم هاتفك؟' },

    // 1 Länder und Sprachen
    { g: 1, t: 'x', de: 'Deutschland', ar: 'ألمانيا', s: 'Ich komme aus {Deutschland}.', sa: 'أنا من ألمانيا.' },
    { g: 1, t: 'x', de: 'Österreich', ar: 'النمسا', s: 'Sie wohnt in {Österreich}.', sa: 'هي تسكن في النمسا.' },
    { g: 1, t: 'n', de: 'die Schweiz', ar: 'سويسرا', s: 'Er kommt aus der {Schweiz}.', sa: 'هو من سويسرا.' },
    { g: 1, t: 'n', de: 'das Land', pl: 'die Länder', ar: 'البلد / الدولة', s: 'Das {Land} heißt Österreich.', sa: 'اسم البلد النمسا.' },
    { g: 1, t: 'v', de: 'kommen', ar: 'يأتي (kommen aus: يكون من بلد ما)', s: 'Ich {komme} aus Ägypten.', sa: 'أنا من مصر.', konj: { ich: 'komme', du: 'kommst', er: 'kommt', Sie: 'kommen' } },
    { g: 1, t: 'x', de: 'aus', ar: 'من (للبلد أو المدينة)', s: 'Er kommt {aus} Spanien.', sa: 'هو من إسبانيا.' },
    { g: 1, t: 'n', de: 'die Sprache', pl: 'die Sprachen', ar: 'اللغة', s: 'Ich spreche zwei {Sprachen}.', sa: 'أتحدّث لغتين.' },
    { g: 1, t: 'v', de: 'lernen', ar: 'يتعلّم', s: 'Ich {lerne} Deutsch.', sa: 'أتعلّم الألمانية.', konj: { ich: 'lerne', du: 'lernst', er: 'lernt', Sie: 'lernen' } },
    { g: 1, t: 'v', de: 'sprechen', f: 'er spricht', ar: 'يتحدّث', s: 'Er {spricht} Arabisch und Deutsch.', sa: 'هو يتحدّث العربية والألمانية.', konj: { ich: 'spreche', du: 'sprichst', er: 'spricht', Sie: 'sprechen' } },
    { g: 1, t: 'w', de: 'Welche Sprachen sprechen Sie?', sg: 'sprachen', ar: 'ما اللغات التي تتحدّثها؟ (رسمي)' },
    { g: 1, t: 'x', de: 'Deutsch', ar: 'اللغة الألمانية', s: 'Wir lernen {Deutsch}.', sa: 'نحن نتعلّم الألمانية.' },

    // 2 grüßen und verabschieden
    { g: 2, t: 'w', de: 'Hallo!', sg: 'hallo', ar: 'مرحبًا!' },
    { g: 2, t: 'w', de: 'Guten Morgen.', ar: 'صباح الخير.' },
    { g: 2, t: 'w', de: 'Guten Tag.', sg: 'hallo', ar: 'طاب يومك. (تحية رسمية في النهار)' },
    { g: 2, t: 'w', de: 'Guten Abend.', ar: 'مساء الخير.' },
    { g: 2, t: 'w', de: 'Gute Nacht.', ar: 'تصبح على خير.' },
    { g: 2, t: 'w', de: 'Tschüs.', sg: 'bye', ar: 'مع السلامة. (غير رسمي)' },
    { g: 2, t: 'w', de: 'Ciao.', sg: 'bye', ar: 'مع السلامة. (غير رسمي، كلمة إيطالية)' },
    { g: 2, t: 'w', de: 'Bis bald!', sg: 'bye', ar: 'إلى اللقاء قريبًا!' },
    { g: 2, t: 'w', de: 'Auf Wiedersehen.', sg: 'bye', ar: 'إلى اللقاء. (رسمي)' },

    // 3 nach dem Befinden fragen
    { g: 3, t: 'w', de: 'Wie geht\'s?', sg: 'wiegehts', ar: 'كيف الحال؟' },
    { g: 3, t: 'w', de: 'Sehr gut.', sg: 'gut', ar: 'جيد جدًّا.' },
    { g: 3, t: 'w', de: 'Danke, gut.', sg: 'gut', ar: 'بخير، شكرًا.' },
    { g: 3, t: 'w', de: 'Ganz gut.', sg: 'gut', ar: 'لا بأس. / جيد إلى حدٍّ ما.' },

    // 4 Zahlen
    { g: 4, t: 'n', de: 'die Zahl', pl: 'die Zahlen', ar: 'العدد / الرقم', s: 'Die {Zahl} ist sieben.', sa: 'العدد هو سبعة.' },
    { g: 4, t: 'z', de: 'null', alt: ['0'], ar: 'صفر (0)' },
    { g: 4, t: 'z', de: 'eins', alt: ['1'], ar: 'واحد (1)' },
    { g: 4, t: 'z', de: 'zwei', alt: ['2'], ar: 'اثنان (2)' },
    { g: 4, t: 'z', de: 'drei', alt: ['3'], ar: 'ثلاثة (3)' },
    { g: 4, t: 'z', de: 'vier', alt: ['4'], ar: 'أربعة (4)' },
    { g: 4, t: 'z', de: 'fünf', alt: ['5'], ar: 'خمسة (5)' },
    { g: 4, t: 'z', de: 'sechs', alt: ['6'], ar: 'ستة (6)' },
    { g: 4, t: 'z', de: 'sieben', alt: ['7'], ar: 'سبعة (7)' },
    { g: 4, t: 'z', de: 'acht', alt: ['8'], ar: 'ثمانية (8)' },
    { g: 4, t: 'z', de: 'neun', alt: ['9'], ar: 'تسعة (9)' },
    { g: 4, t: 'z', de: 'zehn', alt: ['10'], ar: 'عشرة (10)' },
    { g: 4, t: 'z', de: 'elf', alt: ['11'], ar: 'أحد عشر (11)' },
    { g: 4, t: 'z', de: 'zwölf', alt: ['12'], ar: 'اثنا عشر (12)' },
    { g: 4, t: 'z', de: 'dreizehn', alt: ['13'], ar: 'ثلاثة عشر (13)' },
    { g: 4, t: 'z', de: 'vierzehn', alt: ['14'], ar: 'أربعة عشر (14)' },
    { g: 4, t: 'z', de: 'fünfzehn', alt: ['15'], ar: 'خمسة عشر (15)' },
    { g: 4, t: 'z', de: 'sechzehn', alt: ['16'], ar: 'ستة عشر (16)' },
    { g: 4, t: 'z', de: 'siebzehn', alt: ['17'], ar: 'سبعة عشر (17)' },
    { g: 4, t: 'z', de: 'achtzehn', alt: ['18'], ar: 'ثمانية عشر (18)' },
    { g: 4, t: 'z', de: 'neunzehn', alt: ['19'], ar: 'تسعة عشر (19)' },
    { g: 4, t: 'z', de: 'zwanzig', alt: ['20'], ar: 'عشرون (20)' },

    // 5 im Kurs
    { g: 5, t: 'v', de: 'fragen', ar: 'يسأل', s: 'Ich {frage}: Wie heißt du?', sa: 'أسأل: ما اسمك؟', konj: { ich: 'frage', du: 'fragst', er: 'fragt', Sie: 'fragen' } },
    { g: 5, t: 'n', de: 'die Antwort', pl: 'die Antworten', ar: 'الإجابة', s: 'Die {Antwort} ist richtig.', sa: 'الإجابة صحيحة.' },
    { g: 5, t: 'v', de: 'hören', ar: 'يسمع / يستمع', s: '{Hören} Sie den Dialog.', sa: 'استمع إلى الحوار.', konj: { ich: 'höre', du: 'hörst', er: 'hört', Sie: 'hören' } },
    { g: 5, t: 'v', de: 'lesen', f: 'er liest', ar: 'يقرأ', s: 'Er {liest} den Text.', sa: 'هو يقرأ النص.', konj: { ich: 'lese', du: 'liest', er: 'liest', Sie: 'lesen' } },
    { g: 5, t: 'v', de: 'machen', ar: 'يفعل / يعمل', s: 'Was {machst} du?', sa: 'ماذا تفعل؟', konj: { ich: 'mache', du: 'machst', er: 'macht', Sie: 'machen' } },
    { g: 5, t: 'v', de: 'notieren', ar: 'يدوّن', s: '{Notieren} Sie die Wörter.', sa: 'دوِّن الكلمات.', konj: { ich: 'notiere', du: 'notierst', er: 'notiert', Sie: 'notieren' } },
    { g: 5, t: 'v', de: 'raten', f: 'er rät', ar: 'يخمّن', s: '{Raten} Sie: Wer ist das?', sa: 'خمِّن: مَن هذا؟', konj: { ich: 'rate', du: 'rätst', er: 'rät', Sie: 'raten' } },
    { g: 5, t: 'v', de: 'sagen', ar: 'يقول', s: 'Was {sagen} Sie?', sa: 'ماذا تقول؟', konj: { ich: 'sage', du: 'sagst', er: 'sagt', Sie: 'sagen' } },
    { g: 5, t: 'v', de: 'sammeln', ar: 'يجمع', s: '{Sammeln} Sie Wörter.', sa: 'اجمع كلمات.', konj: { ich: 'sammle', du: 'sammelst', er: 'sammelt', Sie: 'sammeln' } },
    { g: 5, t: 'v', de: 'schreiben', ar: 'يكتب', s: 'Ich {schreibe} eine E-Mail.', sa: 'أكتب رسالة إلكترونية.', konj: { ich: 'schreibe', du: 'schreibst', er: 'schreibt', Sie: 'schreiben' } },
    { g: 5, t: 'v', de: 'spielen', ar: 'يلعب', s: 'Wir {spielen} im Kurs.', sa: 'نحن نلعب في الدرس.', konj: { ich: 'spiele', du: 'spielst', er: 'spielt', Sie: 'spielen' } },
    { g: 5, t: 'v', de: 'zuordnen', f: 'zu|ordnen', ar: 'يطابق / يربط', s: '{Ordnen} Sie {zu}.', sa: 'طابِق.' },
    { g: 5, t: 'n', de: 'der Partner', pl: 'die Partner', sg: 'partner', ar: 'الزميل / الشريك', s: 'Mein {Partner} heißt Tim.', sa: 'زميلي اسمه تيم.' },
    { g: 5, t: 'n', de: 'die Partnerin', pl: 'die Partnerinnen', sg: 'partner', ar: 'الزميلة / الشريكة', s: 'Meine {Partnerin} heißt Eva.', sa: 'زميلتي اسمها إيفا.' },
    { g: 5, t: 'n', de: 'die Person', pl: 'die Personen', ar: 'الشخص', s: 'Wer ist die {Person}?', sa: 'مَن هذا الشخص؟' },
    { g: 5, t: 'n', de: 'der Text', pl: 'die Texte', ar: 'النص', s: 'Der {Text} ist kurz.', sa: 'النص قصير.' },
    { g: 5, t: 'n', de: 'das Wort', pl: 'die Wörter', ar: 'الكلمة', s: 'Das {Wort} ist neu.', sa: 'الكلمة جديدة.' },

    // 6 andere wichtige Wörter und Wendungen
    { g: 6, t: 'n', de: 'die Autobahn', pl: 'die Autobahnen', ar: 'الطريق السريع', s: 'Die {Autobahn} ist lang.', sa: 'الطريق السريع طويل.' },
    { g: 6, t: 'n', de: 'die Flasche', pl: 'die Flaschen', ar: 'الزجاجة', s: 'Die {Flasche} ist leer.', sa: 'الزجاجة فارغة.' },
    { g: 6, t: 'n', de: 'der Kindergarten', pl: 'die Kindergärten', ar: 'روضة الأطفال', s: 'Der {Kindergarten} ist in Berlin.', sa: 'روضة الأطفال في برلين.' },
    { g: 6, t: 'n', de: 'der Koffer', pl: 'die Koffer', ar: 'حقيبة السفر', s: 'Der {Koffer} ist neu.', sa: 'حقيبة السفر جديدة.' },
    { g: 6, t: 'w', de: 'Entschuldigung, noch einmal, bitte.', sg: 'nochmal', ar: 'عذرًا، مرة أخرى من فضلك.' },
    { g: 6, t: 'w', de: 'Wie bitte?', sg: 'nochmal', ar: 'عفوًا؟ ماذا قلت؟' },
    { g: 6, t: 'w', de: 'Das verstehe ich nicht.', ar: 'لا أفهم ذلك.' },
    { g: 6, t: 'w', de: 'Bitte ein bisschen langsamer.', ar: 'أبطأ قليلًا من فضلك.' }
  ],

  /* Redemittel „kurz und klar“ (KB S. 17): Frage → passende Reaktion. k = Thema (Reaktionen mit anderem k sind falsch) */
  dialog: [
    { k: 'gruss', q: 'Hallo Nina!', qa: 'مرحبًا يا نينا!', r: 'Hallo Niklas!', ra: 'مرحبًا يا نيكلاس!' },
    { k: 'gruss', q: 'Guten Tag, Herr Hansen!', qa: 'طاب يومك يا سيد هانزن!', r: 'Guten Tag!', ra: 'طاب يومك!' },
    { k: 'gruss', q: 'Guten Morgen!', qa: 'صباح الخير!', r: 'Guten Morgen!', ra: 'صباح الخير!' },
    { k: 'abschied', q: 'Tschüs!', qa: 'مع السلامة!', r: 'Ciao!', ra: 'مع السلامة!' },
    { k: 'abschied', q: 'Auf Wiedersehen!', qa: 'إلى اللقاء!', r: 'Auf Wiedersehen!', ra: 'إلى اللقاء!' },
    { k: 'name', q: 'Wie heißt du?', qa: 'ما اسمك؟', r: 'Ich heiße Niklas.', ra: 'اسمي نيكلاس.' },
    { k: 'name', q: 'Wie ist Ihr Name?', qa: 'ما اسمك؟ (رسمي)', r: 'Mein Name ist Nina Weber.', ra: 'اسمي نينا فيبر.' },
    { k: 'name', q: 'Wie heißen Sie?', qa: 'ما اسمك؟ (رسمي)', r: 'Ich heiße Paul Hansen.', ra: 'اسمي باول هانزن.' },
    { k: 'wer', q: 'Wer bist du?', qa: 'مَن أنت؟', r: 'Ich bin Julia.', ra: 'أنا يوليا.' },
    { k: 'werdas', q: 'Wer ist das?', qa: 'مَن هذه؟', r: 'Das ist Selina Lang.', ra: 'هذه سيلينا لانغ.' },
    { k: 'wohnort', q: 'Wo wohnen Sie?', qa: 'أين تسكن؟ (رسمي)', r: 'Ich wohne in Frankfurt.', ra: 'أسكن في فرانكفورت.' },
    { k: 'wohnort', q: 'Wo wohnst du?', qa: 'أين تسكن؟', r: 'In Frankfurt.', ra: 'في فرانكفورت.' },
    { k: 'herkunft', q: 'Woher kommen Sie?', qa: 'من أين أنت؟ (رسمي)', r: 'Ich komme aus Spanien.', ra: 'أنا من إسبانيا.' },
    { k: 'herkunft', q: 'Woher kommst du?', qa: 'من أين أنت؟', r: 'Aus Spanien.', ra: 'من إسبانيا.' },
    { k: 'sprache', q: 'Welche Sprachen sprechen Sie?', qa: 'ما اللغات التي تتحدّثها؟ (رسمي)', r: 'Ich spreche Deutsch und Russisch.', ra: 'أتحدّث الألمانية والروسية.' },
    { k: 'sprache', q: 'Welche Sprachen sprichst du?', qa: 'ما اللغات التي تتحدّثها؟', r: 'Ich spreche Arabisch und Deutsch.', ra: 'أتحدّث العربية والألمانية.' },
    { k: 'telefon', q: 'Wie ist Ihre Telefonnummer?', qa: 'ما رقم هاتفك؟ (رسمي)', r: '0650 32 18 47.', ra: '0650 32 18 47.' },
    { k: 'email', q: 'Wie ist deine E-Mail-Adresse?', qa: 'ما عنوان بريدك الإلكتروني؟', r: 'alexis_barbos@quinnet.com', ra: 'alexis_barbos@quinnet.com' },
    { k: 'befinden', q: 'Wie geht es Ihnen?', qa: 'كيف حالك؟ (رسمي)', r: 'Danke, sehr gut. Und Ihnen?', ra: 'بخير جدًّا، شكرًا. وأنت؟' },
    { k: 'befinden', q: 'Wie geht\'s dir?', qa: 'كيف حالك؟', r: 'Danke, gut. Und dir?', ra: 'بخير، شكرًا. وأنت؟' },
    { k: 'befinden', q: 'Wie geht\'s?', qa: 'كيف الحال؟', r: 'Ganz gut.', ra: 'لا بأس.' }
  ],
  dialogThemen: {
    gruss: ['grüßen', 'التحية'], abschied: ['sich verabschieden', 'الوداع'], name: ['nach dem Namen fragen', 'السؤال عن الاسم'],
    wer: ['sich vorstellen', 'التعريف بالنفس'], werdas: ['andere vorstellen', 'تقديم شخص آخر'], wohnort: ['nach dem Wohnort fragen', 'السؤال عن مكان السكن'],
    herkunft: ['nach der Herkunft fragen', 'السؤال عن البلد'], sprache: ['nach Sprachen fragen', 'السؤال عن اللغات'],
    telefon: ['nach der Telefonnummer fragen', 'السؤال عن رقم الهاتف'], email: ['nach der E-Mail-Adresse fragen', 'السؤال عن البريد الإلكتروني'],
    befinden: ['nach dem Befinden fragen und reagieren', 'السؤال عن الحال والرد']
  },

  /* Situationen für die Kapitelprüfung: a = richtige Wendung (= Eintrag in w), d = 3 Ablenker, die in der Situation NICHT passen */
  sit: [
    { a: 'Hallo!', d: ['Gute Nacht.', 'Wie bitte?', 'Danke, gut.'], s: 'Sie treffen Ihre Freundin Nina.', sa: 'تقابل صديقتك نينا وتحيّيها.' },
    { a: 'Guten Morgen.', d: ['Guten Abend.', 'Gute Nacht.', 'Tschüs.'], s: 'Es ist 8:10 Uhr. Sie kommen in den Kurs.', sa: 'الساعة 8:10 صباحًا، وتدخل إلى الدرس.' },
    { a: 'Guten Tag.', d: ['Guten Morgen.', 'Gute Nacht.', 'Auf Wiedersehen.'], s: 'Es ist 13:20 Uhr. Sie treffen Herrn Hansen.', sa: 'الساعة 13:20 ظهرًا، وتقابل السيد هانزن.' },
    { a: 'Guten Abend.', d: ['Guten Morgen.', 'Gute Nacht.', 'Bis bald!'], s: 'Es ist 19:30 Uhr. Sie treffen Frau Weber.', sa: 'الساعة 19:30 مساءً، وتقابل السيدة فيبر.' },
    { a: 'Gute Nacht.', d: ['Guten Morgen.', 'Guten Tag.', 'Hallo!'], s: 'Es ist 23:40 Uhr. Sie gehen schlafen.', sa: 'الساعة 23:40 ليلًا، وتذهب إلى النوم.' },
    { a: 'Tschüs.', d: ['Guten Tag.', 'Wie geht\'s?', 'Sehr gut.'], s: 'Sie gehen nach Hause. Sie verabschieden sich von Ihrem Freund Tim.', sa: 'تعود إلى البيت وتودّع صديقك تيم.' },
    { a: 'Ciao.', d: ['Hallo!', 'Guten Morgen.', 'Wie bitte?'], s: 'Ihre Freundin Lisa geht und sagt: „Tschüs!“ Sie antworten.', sa: 'صديقتك ليزا تغادر وتقول: «Tschüs!». بماذا تردّ؟' },
    { a: 'Bis bald!', d: ['Guten Abend.', 'Danke, gut.', 'Das verstehe ich nicht.'], s: 'Sie verabschieden sich. Sie sehen Ihre Freundin morgen wieder.', sa: 'تودّع صديقتك، وستراها غدًا مرة أخرى.' },
    { a: 'Auf Wiedersehen.', d: ['Hallo!', 'Guten Morgen.', 'Wie geht\'s?'], s: 'Der Kurs ist zu Ende. Sie verabschieden sich von Ihrer Lehrerin.', sa: 'انتهى الدرس، وتودّع معلّمتك بصيغة رسمية.' },
    { a: 'Wie geht\'s?', d: ['Wie bitte?', 'Gute Nacht.', 'Sehr gut.'], s: 'Sie möchten wissen: Wie geht es Ihrem Freund?', sa: 'تريد أن تسأل صديقك عن حاله.' },
    { a: 'Sehr gut.', d: ['Guten Tag.', 'Wie bitte?', 'Auf Wiedersehen.'], s: 'Ihre Freundin fragt: „Wie geht\'s?“ Es geht Ihnen super. 😀😀', sa: 'صديقتك تسألك: كيف الحال؟ وأنت في أحسن حال.' },
    { a: 'Danke, gut.', d: ['Gute Nacht.', 'Hallo!', 'Bis bald!'], s: 'Herr Hansen fragt: „Wie geht es Ihnen?“ Es geht Ihnen gut. 😀', sa: 'السيد هانزن يسألك: كيف حالك؟ وأنت بخير.' },
    { a: 'Ganz gut.', d: ['Hallo!', 'Das verstehe ich nicht.', 'Ciao.'], s: 'Ihr Freund fragt: „Wie geht\'s?“ Es geht Ihnen nicht super, aber okay. 😐', sa: 'صديقك يسألك: كيف الحال؟ وحالك لا بأس به.' },
    { a: 'Entschuldigung, noch einmal, bitte.', d: ['Bis bald!', 'Sehr gut.', 'Guten Abend.'], s: 'Die Lehrerin sagt ein Wort. Sie hören es nicht gut.', sa: 'المعلمة تقول كلمة، ولم تسمعها جيدًا، وتريد أن تسمعها مرة أخرى.' },
    { a: 'Wie bitte?', d: ['Danke, gut.', 'Gute Nacht.', 'Tschüs.'], s: 'Ein Mann sagt etwas. Es ist sehr laut, Sie hören ihn nicht.', sa: 'رجل يقول شيئًا، والمكان صاخب جدًّا فلا تسمعه.' },
    { a: 'Das verstehe ich nicht.', d: ['Guten Morgen.', 'Ganz gut.', 'Ciao.'], s: 'Die Lehrerin sagt ein Wort. Sie kennen das Wort nicht.', sa: 'المعلمة تقول كلمة لا تعرف معناها.' },
    { a: 'Bitte ein bisschen langsamer.', d: ['Sehr gut.', 'Gute Nacht.', 'Hallo!'], s: 'Ihr Partner spricht sehr schnell.', sa: 'زميلك يتكلم بسرعة كبيرة.' },
    { a: 'Das ist Herr/Frau …', d: ['Wie geht\'s?', 'Wie bitte?', 'Bis bald!'], s: 'Sie stellen Ihrem Partner Frau Lang vor.', sa: 'تقدّم السيدة لانغ إلى زميلك.' },
    { a: 'Welche Sprachen sprechen Sie?', d: ['Woher kommen Sie?', 'Wo wohnen Sie?', 'Wie heißen Sie?'], s: 'Sie fragen Frau Tanaka: Deutsch? Englisch? Japanisch?', sa: 'تسأل السيدة تاناكا عن اللغات التي تتحدّثها.' }
  ],

  /* Lückentexte für die Kapitelprüfung: (n:Lösung) im Text, bank = Auswahl für alle Lücken (jedes Wort passt nur an EINE Stelle) */
  texte: [
    {
      titel: 'Im Deutschkurs', titelAr: 'في درس اللغة الألمانية',
      text: 'Lehrerin: Guten Morgen! Ich (1:bin) Eva Schulz. Wie (2:heißen) Sie?\nAli: Ich heiße Ali Hassan.\nLehrerin: (3:Woher) kommen Sie, Herr Hassan?\nAli: Ich komme (4:aus) Ägypten.\nLehrerin: Und wo (5:wohnen) Sie?\nAli: Ich wohne (6:in) Hannover.\nLehrerin: Welche (7:Sprachen) sprechen Sie?\nAli: Ich (8:spreche) Arabisch, Englisch und ein bisschen Deutsch.',
      bank: ['aus', 'bin', 'heißen', 'in', 'kommt', 'Sprachen', 'spreche', 'wer', 'Woher', 'wohnen']
    }
  ]
};
