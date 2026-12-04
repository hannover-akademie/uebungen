/* Wortschatztrainer – Netzwerk neu B1, Kapitel 3 „Veränderungen“
   Quellen: Übungsbuch Lernwortschatz S. 40–41 + Kursbuch „kurz und klar“ S. 37.
   B1-Schwerpunkt: Redemittel und feste Wendungen (jede Wendung mit Situation), Sprechen: 5 Rollenspiele, 15 Sprechkarten, Dialoge.
   Unregelmäßige Verben mit Präteritum im Feld f (verschwand, gab auf …).
   t: n = Nomen, v = Verb, x = Wort, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['b1-3'] = {
  kurs: 'b1', k: 3, titel: 'Veränderungen', quelle: 'Lernwortschatz (ÜB S. 40–41) · kurz und klar (KB S. 37)',
  gruppen: [
    { de: 'Veränderungen und über Zeit sprechen', ar: 'التغييرات والحديث عن الزمن' },
    { de: 'Arbeitswelt früher', ar: 'عالم العمل في الماضي' },
    { de: 'Sportunfall und Engagement', ar: 'حادث رياضيّ والالتزام' },
    { de: 'Essgewohnheiten', ar: 'عادات الأكل' },
    { de: 'Reise-Dokumente', ar: 'وثائق السفر' },
    { de: 'Beziehungen zwischen Menschen', ar: 'العلاقات بين الناس' },
    { de: 'Redemittel: etwas vergleichen', ar: 'تعبيرات: المقارنة' },
    { de: 'Redemittel: einen Gegenstand oder ein Ereignis beschreiben', ar: 'تعبيرات: وصف شيء أو حدث' },
    { de: 'andere wichtige Wörter und Wendungen', ar: 'كلمات وعبارات مهمة أخرى' }
  ],
  w: [
    // 0 Veränderungen und über Zeit sprechen
    { g: 0, t: 'n', de: 'die Gewohnheit', pl: 'die Gewohnheiten', ar: 'العادة', s: 'Jeden Morgen Tee mit Milch – das ist eine alte {Gewohnheit} von mir.', sa: 'كل صباح شاي بالحليب – هذه عادة قديمة عندي.' },
    { g: 0, t: 'x', de: 'gewohnt', f: 'etwas gewohnt sein', ar: 'معتاد', s: 'Raus aus dem {gewohnten} Alltag – im Urlaub mache ich alles anders.', sa: 'الخروج من الروتين المعتاد – في الإجازة أفعل كل شيء بشكل مختلف.' },
    { g: 0, t: 'x', de: 'üblich', ar: 'معتاد (شائع)', s: 'In Ägypten ist es {üblich}, dass man Gäste zum Essen einlädt.', sa: 'في مصر من المعتاد أن يدعو المرء الضيوف إلى الطعام.' },
    { g: 0, t: 'x', de: 'historisch', ar: 'تاريخيّ', s: 'Der Fall der Mauer 1989 war ein {historischer} Tag für Deutschland.', sa: 'سقوط الجدار عام 1989 كان يومًا تاريخيًّا لألمانيا.' },
    { g: 0, t: 'n', de: 'die Krise', pl: 'die Krisen', ar: 'الأزمة', s: 'Während der {Krise} haben viele Menschen ihre Arbeit verloren.', sa: 'أثناء الأزمة فقد كثير من الناس عملهم.' },
    { g: 0, t: 'n', de: 'die Trennung', pl: 'die Trennungen', ar: 'الانفصال', s: 'Nach der {Trennung} von seiner Frau ist er in eine kleine Wohnung gezogen.', sa: 'بعد انفصاله عن زوجته انتقل إلى شقّة صغيرة.' },
    { g: 0, t: 'n', de: 'die Rückkehr', f: 'nur Singular', ar: 'العودة', s: 'Nach seiner {Rückkehr} aus Deutschland hat er in Kairo eine Firma gegründet.', sa: 'بعد عودته من ألمانيا أسّس شركة في القاهرة.' },
    { g: 0, t: 'v', de: 'verschwinden', f: 'er verschwindet, verschwand, ist verschwunden', ar: 'يختفي', s: 'Viele alte Berufe sind fast ganz {verschwunden}.', sa: 'مهن قديمة كثيرة اختفت تقريبًا تمامًا.', konj: { ich: 'verschwinde', du: 'verschwindest', er: 'verschwindet', Sie: 'verschwinden' } },
    { g: 0, t: 'v', de: 'verursachen', f: 'verursachte, hat verursacht', ar: 'يسبّب', s: 'Der Sturm hat große Schäden {verursacht}.', sa: 'العاصفة سبّبت أضرارًا كبيرة.', konj: { ich: 'verursache', du: 'verursachst', er: 'verursacht', Sie: 'verursachen' } },
    { g: 0, t: 'w', de: 'zu etwas führen', ar: 'يؤدّي إلى', s: 'Das Internet hat zu großen Veränderungen {geführt}.', sa: 'الإنترنت أدّى إلى تغييرات كبيرة.' },
    { g: 0, t: 'n', de: 'der Prozess', pl: 'die Prozesse', ar: 'العملية (المسار)', s: 'Eine neue Sprache lernen ist ein langer {Prozess}.', sa: 'تعلّم لغة جديدة عملية طويلة.' },
    { g: 0, t: 'w', de: 'im Gegensatz zu früher', ar: 'على عكس الماضي', s: 'Im {Gegensatz} zu früher haben heute fast alle ein Handy.', sa: 'على عكس الماضي، اليوم عند الجميع تقريبًا هاتف.' },
    { g: 0, t: 'x', de: 'minimal', sg: 'grad', ar: 'بشكل طفيف (بسيط جدًّا)', s: 'Der Preis hat sich nur {minimal} verändert, von 2,00 auf 2,05 Euro.', sa: 'السعر تغيّر بشكل طفيف فقط، من 2,00 إلى 2,05 يورو.' },
    { g: 0, t: 'x', de: 'radikal', sg: 'grad', ar: 'جذريًّا', s: 'Nach dem Umzug nach Deutschland hat sich mein Leben {radikal} verändert.', sa: 'بعد الانتقال إلى ألمانيا تغيّرت حياتي جذريًّا.' },
    { g: 0, t: 'x', de: 'während', f: 'Konjunktion / Präposition + Genitiv', ar: 'بينما (أثناء)', s: '{Während} ich koche, hören die Kinder Musik.', sa: 'بينما أطبخ، يستمع الأطفال إلى الموسيقى.' },
    { g: 0, t: 'x', de: 'mittlerweile', ar: 'في هذه الأثناء (الآن بعد مرور وقت)', s: 'Am Anfang war Deutsch schwer, aber {mittlerweile} spreche ich ganz gut.', sa: 'في البداية كانت الألمانية صعبة، لكنّي الآن أتكلّم جيدًا إلى حدّ ما.' },
    { g: 0, t: 'x', de: 'schließlich', ar: 'في النهاية', s: 'Wir haben drei Stunden gesucht und {schließlich} das Hotel gefunden.', sa: 'بحثنا ثلاث ساعات ووجدنا الفندق في النهاية.' },
    { g: 0, t: 'x', de: 'seitdem', ar: 'منذ ذلك الحين', s: 'Ich hatte 2019 einen Unfall. {Seitdem} fahre ich nicht mehr Fahrrad.', sa: 'تعرّضت لحادث عام 2019. منذ ذلك الحين لا أركب الدرّاجة.' },
    { g: 0, t: 'w', de: 'von einem Tag auf den anderen', ar: 'بين ليلة وضحاها', s: 'Von einem Tag auf den {anderen} war alles anders.', sa: 'بين ليلة وضحاها تغيّر كل شيء.' },
    { g: 0, t: 'x', de: 'jahrelang', ar: 'لسنوات طويلة', s: 'Er hat {jahrelang} in einer Fabrik gearbeitet.', sa: 'عمل لسنوات طويلة في مصنع.' },

    // 1 Arbeitswelt früher
    { g: 1, t: 'n', de: 'die Arbeiterin', pl: 'die Arbeiterinnen', f: 'der Arbeiter, die Arbeiter', ar: 'العاملة', s: 'Meine Oma war {Arbeiterin} in einer Textilfabrik in Mahalla.', sa: 'جدّتي كانت عاملة في مصنع نسيج في المحلّة.' },
    { g: 1, t: 'n', de: 'der Lehrling', pl: 'die Lehrlinge', ar: 'الصبيّ المتدرّب', s: 'Früher fing ein {Lehrling} schon mit 14 Jahren an zu arbeiten.', sa: 'في الماضي كان الصبيّ المتدرّب يبدأ العمل في سنّ 14.' },
    { g: 1, t: 'n', de: 'das Personal', f: 'nur Singular', ar: 'الموظّفون (طاقم العمل)', s: 'Das Hotel sucht neues {Personal} für die Küche.', sa: 'الفندق يبحث عن طاقم جديد للمطبخ.' },
    { g: 1, t: 'n', de: 'die Handarbeit', pl: 'die Handarbeiten', ar: 'العمل اليدويّ', s: 'Die Teppiche aus Kerdasa sind echte {Handarbeit}.', sa: 'سجّاد كرداسة عمل يدويّ أصيل.' },
    { g: 1, t: 'n', de: 'die Bedingung', pl: 'die Bedingungen', ar: 'الشرط (الظرف)', s: 'Die {Bedingungen} bei der Arbeit waren früher sehr schlecht.', sa: 'ظروف العمل كانت سيّئة جدًّا في الماضي.' },
    { g: 1, t: 'n', de: 'die Konkurrenz', f: 'nur Singular', ar: 'المنافسة', s: 'Die kleinen Geschäfte haben Probleme wegen der {Konkurrenz} aus dem Internet.', sa: 'المحلّات الصغيرة عندها مشاكل بسبب المنافسة من الإنترنت.' },
    { g: 1, t: 'n', de: 'die Schulbildung', f: 'nur Singular', ar: 'التعليم المدرسيّ', s: 'Mein Opa hatte keine gute {Schulbildung}, trotzdem war er sehr klug.', sa: 'جدّي لم يكن عنده تعليم مدرسيّ جيد، ومع ذلك كان ذكيًّا جدًّا.' },
    { g: 1, t: 'n', de: 'die Disziplin', f: 'nur Singular', ar: 'الانضباط', s: 'In der Schule meines Vaters war {Disziplin} sehr wichtig.', sa: 'في مدرسة أبي كان الانضباط مهمًّا جدًّا.' },
    { g: 1, t: 'x', de: 'tolerant', ar: 'متسامح', s: 'Heute sind die Lehrer viel {toleranter} als früher.', sa: 'اليوم المعلّمون أكثر تسامحًا بكثير من الماضي.' },
    { g: 1, t: 'n', de: 'die Strafe', pl: 'die Strafen', f: 'eine Strafe bekommen', ar: 'العقوبة', s: 'Wer zu spät kam, bekam früher eine {Strafe}.', sa: 'من كان يتأخّر كان يحصل على عقوبة في الماضي.' },

    // 2 Sportunfall und Engagement
    { g: 2, t: 'n', de: 'die Fitness', f: 'nur Singular · auf die Fitness achten', ar: 'اللياقة البدنية', s: 'Ich achte auf meine {Fitness} und gehe dreimal pro Woche ins Studio.', sa: 'أهتمّ بلياقتي البدنية وأذهب إلى النادي ثلاث مرّات في الأسبوع.' },
    { g: 2, t: 'w', de: 'sich in Form halten', ar: 'يحافظ على لياقته', s: 'Mit Schwimmen halte ich mich in {Form}.', sa: 'بالسباحة أحافظ على لياقتي.' },
    { g: 2, t: 'n', de: 'der Trend', pl: 'die Trends', f: 'im Trend liegen', ar: 'الموضة (الاتّجاه السائد)', s: 'Fitness liegt im {Trend}: Überall gibt es neue Studios.', sa: 'اللياقة البدنية هي الموضة الآن: توجد نوادٍ جديدة في كل مكان.' },
    { g: 2, t: 'n', de: 'der Weltmeister', pl: 'die Weltmeister', f: 'die Weltmeisterin · eine fünffache Weltmeisterin', ar: 'بطل العالم', s: 'Sie war fünffache {Weltmeisterin} im Reiten.', sa: 'كانت بطلة العالم خمس مرّات في الفروسية.' },
    { g: 2, t: 'v', de: 'sich ereignen', f: 'ereignete sich, hat sich ereignet (= passieren)', ar: 'يقع (يحدث)', s: 'Der Unfall {ereignete} sich während eines Wettkampfs.', sa: 'الحادث وقع أثناء مسابقة.', konj: { ich: 'ereigne', du: 'ereignest', er: 'ereignet', Sie: 'ereignen' } },
    { g: 2, t: 'v', de: 'stürzen', f: 'stürzte, ist gestürzt', ar: 'يسقط (بقوّة)', s: 'Beim Skifahren ist er {gestürzt} und hat sich das Bein gebrochen.', sa: 'أثناء التزلّج سقط وكسر ساقه.', konj: { ich: 'stürze', du: 'stürzt', er: 'stürzt', Sie: 'stürzen' } },
    { g: 2, t: 'n', de: 'die Wirbelsäule', pl: 'die Wirbelsäulen', ar: 'العمود الفقريّ', s: 'Sie hat sich bei dem Sturz an der {Wirbelsäule} verletzt.', sa: 'أصيبت في العمود الفقريّ بسبب السقطة.' },
    { g: 2, t: 'x', de: 'abwärts', ar: 'إلى الأسفل', s: 'Seit dem Unfall ist sie vom Bauch {abwärts} gelähmt.', sa: 'منذ الحادث هي مشلولة من البطن إلى الأسفل.' },
    { g: 2, t: 'v', de: 'aufgeben', f: 'auf|geben, er gibt auf, gab auf, hat aufgegeben', ar: 'يستسلم', s: 'Sie {gab} nicht {auf} und begann ein neues Leben.', sa: 'لم تستسلم وبدأت حياة جديدة.' },
    { g: 2, t: 'n', de: 'der Mut', f: 'nur Singular · jemandem Mut machen', ar: 'الشجاعة', s: 'Ihre Familie hat ihr immer {Mut} gemacht.', sa: 'عائلتها كانت دائمًا تشجّعها.' },
    { g: 2, t: 'w', de: 'sich beruflich engagieren', ar: 'يلتزم مهنيًّا (يبذل جهدًا في عمله)', s: 'Nach dem Unfall hat sie sich beruflich {engagiert} und eine Firma gegründet.', sa: 'بعد الحادث التزمت مهنيًّا وأسّست شركة.' },
    { g: 2, t: 'n', de: 'die Herausforderung', pl: 'die Herausforderungen', ar: 'التحدّي', s: 'Ein Leben im Rollstuhl ist jeden Tag eine {Herausforderung}.', sa: 'الحياة على كرسيّ متحرّك تحدٍّ كل يوم.' },
    { g: 2, t: 'v', de: 'sich einsetzen', f: 'ein|setzen, sich einsetzen für + A., hat sich eingesetzt', sg: 'kampf', ar: 'يناضل من أجل (يدافع عن)', s: 'Sie {setzt} sich für die Rechte von Menschen mit Behinderung {ein}.', sa: 'تدافع عن حقوق الأشخاص ذوي الإعاقة.' },
    { g: 2, t: 'x', de: 'politisch', f: 'politisch engagiert sein', ar: 'سياسيّ (سياسيًّا)', s: 'Mein Onkel ist {politisch} sehr engagiert.', sa: 'خالي ملتزم سياسيًّا جدًّا.' },
    { g: 2, t: 'n', de: 'die Wahl', pl: 'die Wahlen', ar: 'الانتخابات (الاختيار)', s: 'Bei der {Wahl} hat ihre Partei 20 Prozent bekommen.', sa: 'في الانتخابات حصل حزبها على 20 بالمئة.' },
    { g: 2, t: 'v', de: 'kämpfen', f: 'kämpfen für + A., kämpfte, hat gekämpft', sg: 'kampf', ar: 'يكافح', s: 'Sie hat für ihre Selbstständigkeit {gekämpft}.', sa: 'كافحت من أجل استقلاليتها.', konj: { ich: 'kämpfe', du: 'kämpfst', er: 'kämpft', Sie: 'kämpfen' } },
    { g: 2, t: 'n', de: 'die Heldin', pl: 'die Heldinnen', f: 'der Held, die Helden', ar: 'البطلة', s: 'Für viele Menschen ist sie eine echte {Heldin}.', sa: 'بالنسبة لكثير من الناس هي بطلة حقيقية.' },
    { g: 2, t: 'v', de: 'ehren', f: 'ehrte, hat geehrt', ar: 'يكرّم', s: 'Die Stadt {ehrte} die Sportlerin mit einem Preis.', sa: 'المدينة كرّمت الرياضية بجائزة.', konj: { ich: 'ehre', du: 'ehrst', er: 'ehrt', Sie: 'ehren' } },

    // 3 Essgewohnheiten
    { g: 3, t: 'n', de: 'die Ernährung', f: 'nur Singular', ar: 'التغذية', s: 'Eine gesunde {Ernährung} ist wichtig für Kinder.', sa: 'التغذية الصحّية مهمة للأطفال.' },
    { g: 3, t: 'v', de: 'sich ernähren', f: 'ernährte sich, hat sich ernährt', ar: 'يتغذّى', s: 'Seit einem Jahr {ernähre} ich mich bewusst gesund.', sa: 'منذ سنة أتغذّى بشكل صحّيّ عن وعي.', konj: { ich: 'ernähre', du: 'ernährst', er: 'ernährt', Sie: 'ernähren' } },
    { g: 3, t: 'n', de: 'die Diät', pl: 'die Diäten', f: 'Diät halten', ar: 'الحمية الغذائية (الرجيم)', s: 'Ich halte gerade eine {Diät}, deshalb esse ich keinen Kuchen.', sa: 'أنا في حمية الآن، لذلك لا آكل الكعك.' },
    { g: 3, t: 'v', de: 'halten', f: 'er hält, hielt, hat gehalten · Diät halten', ar: 'يلتزم (بحمية) / يمسك', s: 'Mein Bruder {hält} seit zwei Wochen Diät.', sa: 'أخي ملتزم بحمية منذ أسبوعين.', konj: { ich: 'halte', du: 'hältst', er: 'hält', Sie: 'halten' } },
    { g: 3, t: 'n', de: 'das Nahrungsmittel', pl: 'die Nahrungsmittel', ar: 'المادّة الغذائية', s: 'Reis und Brot sind in Ägypten die wichtigsten {Nahrungsmittel}.', sa: 'الأرز والخبز أهمّ المواد الغذائية في مصر.' },
    { g: 3, t: 'n', de: 'die Speise', pl: 'die Speisen', ar: 'الطبق (الطعام)', s: 'Im Restaurant gibt es warme und kalte {Speisen}.', sa: 'في المطعم توجد أطباق ساخنة وباردة.' },
    { g: 3, t: 'n', de: 'die Frucht', pl: 'die Früchte', ar: 'الثمرة (الفاكهة)', s: 'Die Mango ist eine süße {Frucht}.', sa: 'المانجو ثمرة حلوة.' },
    { g: 3, t: 'n', de: 'die Karotte', pl: 'die Karotten', ar: 'الجزرة', s: '{Karotten} sind orange und haben viel Vitamin A.', sa: 'الجزر برتقاليّ وفيه كثير من فيتامين أ.' },
    { g: 3, t: 'n', de: 'das Vitamin', pl: 'die Vitamine', ar: 'الفيتامين', s: 'Orangen haben viel {Vitamin} C.', sa: 'البرتقال فيه كثير من فيتامين سي.' },
    { g: 3, t: 'n', de: 'der Nachtisch', pl: 'die Nachtische', ar: 'الحلوى (بعد الأكل)', s: 'Als {Nachtisch} gibt es Om Ali.', sa: 'كحلوى بعد الأكل يوجد أمّ علي.' },
    { g: 3, t: 'x', de: 'biologisch', f: 'kurz: bio', ar: 'عضويّ (بيولوجيّ)', s: 'Ich kaufe {biologisches} Gemüse ohne Chemie.', sa: 'أشتري خضارًا عضوية بدون كيماويات.' },
    { g: 3, t: 'x', de: 'frisch', ar: 'طازج', s: 'Auf dem Markt ist das Obst {frischer} als im Supermarkt.', sa: 'في السوق تكون الفاكهة أكثر طزاجة من السوبرماركت.' },
    { g: 3, t: 'x', de: 'vegetarisch', ar: 'نباتيّ', s: 'Koshari ist ein {vegetarisches} Gericht, es hat kein Fleisch.', sa: 'الكشري طبق نباتيّ، ليس فيه لحم.' },

    // 4 Reise-Dokumente
    { g: 4, t: 'n', de: 'der Reisepass', pl: 'die Reisepässe', ar: 'جواز السفر', s: 'Mein {Reisepass} ist nur noch drei Monate gültig.', sa: 'جواز سفري صالح لثلاثة أشهر فقط.' },
    { g: 4, t: 'n', de: 'das Visum', pl: 'die Visa', ar: 'التأشيرة', s: 'Für Deutschland braucht meine Schwester ein {Visum}.', sa: 'لألمانيا تحتاج أختي إلى تأشيرة.' },
    { g: 4, t: 'v', de: 'überqueren', f: 'überquerte, hat überquert · eine Grenze überqueren', ar: 'يعبر', s: 'Mit dem Auto haben wir drei Grenzen {überquert}.', sa: 'بالسيارة عبرنا ثلاثة حدود.', konj: { ich: 'überquere', du: 'überquerst', er: 'überquert', Sie: 'überqueren' } },
    { g: 4, t: 'n', de: 'die Botschaft', pl: 'die Botschaften', sg: 'amt', ar: 'السفارة', s: 'Das Visum beantragt man bei der deutschen {Botschaft} in Kairo.', sa: 'يُطلب التأشيرة من السفارة الألمانية في القاهرة.' },
    { g: 4, t: 'n', de: 'das Konsulat', pl: 'die Konsulate', sg: 'amt', ar: 'القنصلية', s: 'Den neuen Pass bekomme ich beim ägyptischen {Konsulat} in Frankfurt.', sa: 'الجواز الجديد أحصل عليه من القنصلية المصرية في فرانكفورت.' },
    { g: 4, t: 'n', de: 'der Zoll', pl: 'die Zölle', ar: 'الجمارك', s: 'Am Flughafen hat der {Zoll} meinen Koffer kontrolliert.', sa: 'في المطار فتّشت الجمارك حقيبتي.' },

    // 5 Beziehungen zwischen Menschen
    { g: 5, t: 'n', de: 'die Beziehung', pl: 'die Beziehungen', sg: 'bez', ar: 'العلاقة', s: 'Ich habe eine sehr gute {Beziehung} zu meinen Geschwistern.', sa: 'عندي علاقة جيدة جدًّا بإخوتي.' },
    { g: 5, t: 'n', de: 'das Verhältnis', pl: 'die Verhältnisse', sg: 'bez', ar: 'العلاقة (الصلة)', s: 'Das {Verhältnis} zu meinem Chef ist leider schwierig.', sa: 'العلاقة مع مديري صعبة للأسف.' },
    { g: 5, t: 'v', de: 'sich verlieben', f: 'sich verlieben in + A., verliebte sich, hat sich verliebt', ar: 'يقع في الحبّ', s: 'Er hat sich an der Uni in seine Frau {verliebt}.', sa: 'وقع في حبّ زوجته في الجامعة.', konj: { ich: 'verliebe', du: 'verliebst', er: 'verliebt', Sie: 'verlieben' } },
    { g: 5, t: 'n', de: 'die Schwiegereltern', pl: 'die Schwiegereltern', f: 'nur Plural', ar: 'أهل الزوج / أهل الزوجة', s: 'Am Freitag essen wir bei meinen {Schwiegereltern}.', sa: 'يوم الجمعة نأكل عند أهل زوجتي.' },
    { g: 5, t: 'n', de: 'das Benehmen', f: 'nur Singular', ar: 'السلوك (الأدب)', s: 'Die Kinder haben ein sehr gutes {Benehmen}.', sa: 'الأطفال مؤدّبون جدًّا.' },
    { g: 5, t: 'v', de: 'sich verhalten', f: 'er verhält sich, verhielt sich, hat sich verhalten', ar: 'يتصرّف', s: 'Wie {verhält} man sich richtig bei einem Vorstellungsgespräch?', sa: 'كيف يتصرّف المرء بشكل صحيح في مقابلة عمل؟', konj: { ich: 'verhalte', du: 'verhältst', er: 'verhält', Sie: 'verhalten' } },
    { g: 5, t: 'v', de: 'sich begrüßen', f: 'begrüßte sich, hat sich begrüßt', ar: 'يتبادلون التحية', s: 'In Ägypten {begrüßen} sich Freunde oft mit Küssen auf die Wange.', sa: 'في مصر يتبادل الأصدقاء التحية غالبًا بالقبلات على الخدّ.', konj: { ich: 'begrüße', du: 'begrüßt', er: 'begrüßt', Sie: 'begrüßen' } },
    { g: 5, t: 'v', de: 'sich umarmen', f: 'umarmte sich, hat sich umarmt', ar: 'يتعانقون', s: 'Am Flughafen haben wir uns lange {umarmt}.', sa: 'في المطار تعانقنا طويلًا.', konj: { ich: 'umarme', du: 'umarmst', er: 'umarmt', Sie: 'umarmen' } },
    { g: 5, t: 'v', de: 'siezen', f: 'siezte, hat gesiezt (= „Sie“ sagen)', sg: 'anrede', ar: 'يخاطب بصيغة الاحترام (Sie)', s: 'Meinen Chef {sieze} ich, weil wir uns nicht privat kennen.', sa: 'أخاطب مديري بصيغة الاحترام، لأنّنا لا نعرف بعضنا بشكل شخصيّ.', konj: { ich: 'sieze', du: 'siezt', er: 'siezt', Sie: 'siezen' } },
    { g: 5, t: 'v', de: 'duzen', f: 'duzte, hat geduzt (= „du“ sagen)', sg: 'anrede', ar: 'يخاطب بصيغة المودّة (du)', s: 'Unter Studierenden {duzt} man sich.', sa: 'بين الطلاب يخاطب الناس بعضهم بصيغة du.', konj: { ich: 'duze', du: 'duzt', er: 'duzt', Sie: 'duzen' } },
    { g: 5, t: 'n', de: 'der Kuss', pl: 'die Küsse', ar: 'القبلة', s: 'Meine Mutter gibt mir zum Abschied einen {Kuss}.', sa: 'أمّي تعطيني قبلة عند الوداع.' },
    { g: 5, t: 'x', de: 'umgekehrt', ar: 'والعكس (بالعكس)', s: 'Ich helfe ihm bei Deutsch und {umgekehrt} hilft er mir bei Mathe.', sa: 'أساعده في الألمانية وبالعكس يساعدني في الرياضيات.' },

    // 6 Redemittel: etwas vergleichen (KB S. 37)
    { g: 6, t: 'w', de: 'Das Leben hat sich stark verändert.', ar: 'الحياة تغيّرت كثيرًا.' },
    { g: 6, t: 'w', de: 'Im Gegensatz zu früher arbeiten heute viele Frauen.', sg: 'vgl', ar: 'على عكس الماضي تعمل نساء كثيرات اليوم.' },
    { g: 6, t: 'w', de: 'Im Vergleich zu früher gibt es heute mehr Autos.', sg: 'vgl', ar: 'مقارنة بالماضي توجد اليوم سيارات أكثر.' },
    { g: 6, t: 'w', de: 'Heute ist das Reisen leichter.', ar: 'اليوم السفر أسهل.' },
    { g: 6, t: 'w', de: 'Früher war das Essen besser.', ar: 'في الماضي كان الأكل أفضل.' },
    { g: 6, t: 'w', de: 'Ich habe gehört, dass es früher keine Handys gab.', ar: 'سمعت أنّه لم تكن هناك هواتف محمولة في الماضي.' },

    // 7 Redemittel: einen Gegenstand oder ein Ereignis beschreiben (KB S. 37)
    { g: 7, t: 'w', de: 'Ich habe diese Uhr ausgesucht.', ar: 'اخترت هذه الساعة.' },
    { g: 7, t: 'w', de: 'Mein Hochzeitstag war ein besonderer Tag.', ar: 'يوم زفافي كان يومًا مميّزًا.' },
    { g: 7, t: 'w', de: 'Die Uhr habe ich bekommen, als ich 18 wurde.', ar: 'حصلت على الساعة عندما بلغت 18.' },
    { g: 7, t: 'w', de: 'Vor diesem Tag war ich allein, danach hatte ich eine Familie.', ar: 'قبل هذا اليوم كنت وحيدًا، وبعده صارت عندي عائلة.' },
    { g: 7, t: 'w', de: 'Wenn ich an Kairo denke, dann fällt mir der Nil ein.', ar: 'عندما أفكّر في القاهرة، يخطر ببالي النيل.' },
    { g: 7, t: 'w', de: 'Das war schön für mich, weil meine ganze Familie da war.', ar: 'كان ذلك جميلًا بالنسبة لي، لأنّ عائلتي كلّها كانت موجودة.' },

    // 8 andere wichtige Wörter und Wendungen
    { g: 8, t: 'x', de: 'ausschließlich', ar: 'حصريًّا (فقط)', s: 'Im Restaurant gibt es {ausschließlich} vegetarisches Essen.', sa: 'في المطعم يوجد طعام نباتيّ فقط.' },
    { g: 8, t: 'x', de: 'wesentlich', ar: 'بشكل كبير (جوهريّ)', s: 'Die Situation ist heute {wesentlich} besser als vor zehn Jahren.', sa: 'الوضع اليوم أفضل بكثير من قبل عشر سنوات.' },
    { g: 8, t: 'x', de: 'anwesend', ar: 'حاضر', s: 'Bei der Besprechung waren alle Mitarbeiter {anwesend}.', sa: 'في الاجتماع كان كل الموظّفين حاضرين.' },
    { g: 8, t: 'x', de: 'nachher', ar: 'بعد ذلك (لاحقًا)', s: 'Ich habe jetzt keine Zeit. Ich rufe dich {nachher} an.', sa: 'ليس عندي وقت الآن. سأتّصل بك لاحقًا.' },
    { g: 8, t: 'n', de: 'das Fach', pl: 'die Fächer', ar: 'الجيب (الخانة) / المادّة الدراسية', s: 'Die Tasche hat viele {Fächer}, das ist praktisch.', sa: 'الحقيبة فيها جيوب كثيرة، هذا عمليّ.' },
    { g: 8, t: 'w', de: 'etwas der Reihe nach machen', ar: 'بالترتيب (واحدًا تلو الآخر)', s: 'Bitte nicht alle gleichzeitig, sondern der {Reihe} nach!', sa: 'من فضلكم ليس كلّكم في نفس الوقت، بل بالترتيب!' },
    { g: 8, t: 'n', de: 'die Struktur', pl: 'die Strukturen', ar: 'البنية (الهيكل)', s: 'Der Text hat eine klare {Struktur}: Einleitung, Hauptteil, Schluss.', sa: 'النصّ له بنية واضحة: مقدّمة وجزء رئيسيّ وخاتمة.' },
    { g: 8, t: 'x', de: 'zufällig', ar: 'بالصدفة', s: 'Ich habe meinen alten Lehrer {zufällig} im Supermarkt getroffen.', sa: 'قابلت معلّمي القديم بالصدفة في السوبرماركت.' },
    { g: 8, t: 'n', de: 'der Sonnabend', pl: 'die Sonnabende', f: 'norddeutsch = der Samstag', ar: 'السبت (في شمال ألمانيا)', s: 'In Hamburg sagen viele Leute {Sonnabend} statt Samstag.', sa: 'في هامبورغ يقول كثير من الناس Sonnabend بدل Samstag.' },
    { g: 8, t: 'v', de: 'gucken', f: 'guckte, hat geguckt (umgangssprachlich = sehen)', ar: 'ينظر (يتفرّج)', s: '{Guck} mal, da drüben ist Ahmed!', sa: 'انظر، هناك أحمد!', konj: { ich: 'gucke', du: 'guckst', er: 'guckt', Sie: 'gucken' } },
    { g: 8, t: 'v', de: 'aufwachen', f: 'auf|wachen, wachte auf, ist aufgewacht', ar: 'يستيقظ', s: 'Ich {wache} jeden Morgen um sechs Uhr {auf}, auch ohne Wecker.', sa: 'أستيقظ كل صباح الساعة السادسة، حتى بدون منبّه.' },
    { g: 8, t: 'v', de: 'erstellen', f: 'erstellte, hat erstellt · eine Liste erstellen', ar: 'يُعِدّ (ينشئ)', s: 'Vor dem Umzug {erstelle} ich eine Liste mit allen Aufgaben.', sa: 'قبل الانتقال أُعِدّ قائمة بكل المهامّ.', konj: { ich: 'erstelle', du: 'erstellst', er: 'erstellt', Sie: 'erstellen' } },
    { g: 8, t: 'v', de: 'veröffentlichen', f: 'veröffentlichte, hat veröffentlicht', ar: 'ينشر', s: 'Die Zeitung hat einen Artikel über die Heldin {veröffentlicht}.', sa: 'الجريدة نشرت مقالًا عن البطلة.', konj: { ich: 'veröffentliche', du: 'veröffentlichst', er: 'veröffentlicht', Sie: 'veröffentlichen' } },
    { g: 8, t: 'v', de: 'aussuchen', f: 'aus|suchen, suchte aus, hat ausgesucht', ar: 'يختار', s: 'Du darfst dir ein Geschenk {aussuchen}.', sa: 'يمكنك أن تختار لنفسك هدية.' },
    { g: 8, t: 'v', de: 'aufhalten', f: 'auf|halten, er hält auf, hielt auf, hat aufgehalten', ar: 'يمسك (الباب مفتوحًا)', s: 'Der junge Mann {hält} der alten Frau die Tür {auf}.', sa: 'الشابّ يمسك الباب مفتوحًا للسيدة العجوز.' },
    { g: 8, t: 'v', de: 'operieren', f: 'operierte, hat operiert', ar: 'يُجري عملية جراحية', s: 'Nach dem Unfall musste man sie sofort {operieren}.', sa: 'بعد الحادث كان لا بدّ من إجراء عملية لها فورًا.', konj: { ich: 'operiere', du: 'operierst', er: 'operiert', Sie: 'operieren' } },
    { g: 8, t: 'v', de: 'klagen', f: 'klagte, hat geklagt (über + A.)', ar: 'يتذمّر (يشكو)', s: 'Mein Nachbar {klagt} immer über das Wetter.', sa: 'جاري يتذمّر دائمًا من الطقس.', konj: { ich: 'klage', du: 'klagst', er: 'klagt', Sie: 'klagen' } },
    { g: 8, t: 'x', de: 'relativ', ar: 'نسبيًّا', s: 'Die Wohnung ist {relativ} groß, aber sehr teuer.', sa: 'الشقّة كبيرة نسبيًّا، لكنّها غالية جدًّا.' },
    { g: 8, t: 'x', de: 'beziehungsweise', f: 'bzw.', ar: 'أو بالأحرى (أو)', s: 'Wir treffen uns am Montag {beziehungsweise} am Dienstag, wenn du am Montag keine Zeit hast.', sa: 'نلتقي يوم الاثنين أو الثلاثاء، إذا لم يكن عندك وقت يوم الاثنين.' },
    { g: 8, t: 'x', de: 'schwach', ar: 'ضعيف', s: 'Nach der Krankheit war mein Opa sehr {schwach}.', sa: 'بعد المرض كان جدّي ضعيفًا جدًّا.' },
    { g: 8, t: 'x', de: 'theoretisch', ar: 'نظريًّا', s: '{Theoretisch} kann man in einer Woche umziehen, aber praktisch dauert es länger.', sa: 'نظريًّا يمكن الانتقال في أسبوع، لكن عمليًّا يستغرق الأمر وقتًا أطول.' },
    { g: 8, t: 'x', de: 'innerhalb', f: 'innerhalb + Genitiv', sg: 'inner', ar: 'خلال (في غضون)', s: 'Bitte antworten Sie {innerhalb} einer Woche.', sa: 'من فضلك أجب خلال أسبوع.' },
    { g: 8, t: 'x', de: 'außerhalb', f: 'außerhalb + Genitiv', sg: 'inner', ar: 'خارج', s: 'Die Praxis ist {außerhalb} der Sprechzeiten geschlossen.', sa: 'العيادة مغلقة خارج ساعات الاستقبال.' },
    { g: 8, t: 'x', de: 'weshalb', f: '= warum', ar: 'لماذا', s: '{Weshalb} bist du so spät gekommen?', sa: 'لماذا جئت متأخّرًا هكذا؟' }
  ],

  /* Redemittel „kurz und klar“ (KB S. 37): Frage → passende Antwort. k = Thema */
  dialog: [
    { k: 'vgl', q: 'Hat sich dein Leben in Deutschland verändert?', qa: 'هل تغيّرت حياتك في ألمانيا؟', r: 'Ja, mein Leben hat sich stark verändert.', ra: 'نعم، حياتي تغيّرت كثيرًا.' },
    { k: 'vgl', q: 'Wie war das Reisen früher?', qa: 'كيف كان السفر في الماضي؟', r: 'Im Vergleich zu heute war es viel langsamer und teurer.', ra: 'مقارنة باليوم كان أبطأ بكثير وأغلى.' },
    { k: 'vgl', q: 'Ist das Leben heute einfacher?', qa: 'هل الحياة اليوم أسهل؟', r: 'In manchen Dingen schon. Heute ist es leichter, mit der Familie zu telefonieren.', ra: 'في بعض الأمور نعم. اليوم من الأسهل الاتّصال بالعائلة.' },
    { k: 'vgl', q: 'Was war früher besser?', qa: 'ما الذي كان أفضل في الماضي؟', r: 'Früher war das Essen besser, weil alles frisch vom Markt kam.', ra: 'في الماضي كان الأكل أفضل، لأنّ كل شيء كان يأتي طازجًا من السوق.' },
    { k: 'vgl', q: 'Arbeiten in Ägypten heute mehr Frauen?', qa: 'هل تعمل في مصر اليوم نساء أكثر؟', r: 'Ja, im Gegensatz zu früher arbeiten heute viele Frauen.', ra: 'نعم، على عكس الماضي تعمل نساء كثيرات اليوم.' },
    { k: 'vgl', q: 'Weißt du, wie man früher telefoniert hat?', qa: 'هل تعرف كيف كان الناس يتّصلون في الماضي؟', r: 'Ich habe gehört, dass es früher in jedem Dorf nur ein Telefon gab.', ra: 'سمعت أنّه في الماضي كان في كل قرية هاتف واحد فقط.' },
    { k: 'ding', q: 'Was hast du heute mitgebracht?', qa: 'ماذا أحضرت اليوم؟', r: 'Ich habe die Uhr von meinem Opa ausgesucht.', ra: 'اخترت ساعة جدّي.' },
    { k: 'ding', q: 'Wann hast du die Uhr bekommen?', qa: 'متى حصلت على الساعة؟', r: 'Ich habe sie bekommen, als ich mein Abitur gemacht habe.', ra: 'حصلت عليها عندما أنهيت الثانوية العامّة.' },
    { k: 'ding', q: 'Welcher Tag war für dich besonders?', qa: 'أيّ يوم كان مميّزًا بالنسبة لك؟', r: 'Mein Hochzeitstag war ein besonderer Tag.', ra: 'يوم زفافي كان يومًا مميّزًا.' },
    { k: 'ding', q: 'Was hat sich nach diesem Tag geändert?', qa: 'ما الذي تغيّر بعد هذا اليوم؟', r: 'Vorher war ich allein, nachher hatte ich eine Familie.', ra: 'قبلها كنت وحيدًا، وبعدها صارت عندي عائلة.' },
    { k: 'ding', q: 'Woran denkst du bei Kairo?', qa: 'بماذا تفكّر عندما تذكر القاهرة؟', r: 'Wenn ich an Kairo denke, dann fällt mir der Verkehr ein.', ra: 'عندما أفكّر في القاهرة، يخطر ببالي الزحام.' },
    { k: 'ding', q: 'War das schön für dich?', qa: 'هل كان ذلك جميلًا بالنسبة لك؟', r: 'Ja, das war schön für mich, weil meine ganze Familie da war.', ra: 'نعم، كان ذلك جميلًا بالنسبة لي، لأنّ عائلتي كلّها كانت موجودة.' },
    { k: 'praet', q: 'Was machte Sebastian Hilpert zwölf Jahre lang?', qa: 'ماذا كان يعمل سيباستيان هيلبرت لمدّة اثنتي عشرة سنة؟', r: 'Er war Berufssoldat.', ra: 'كان جنديًّا محترفًا.' },
    { k: 'praet', q: 'Wie fühlte er sich danach?', qa: 'كيف كان يشعر بعد ذلك؟', r: 'Er fühlte sich nicht mehr glücklich.', ra: 'لم يعد يشعر بالسعادة.' },
    { k: 'praet', q: 'Wo warst du gestern Abend?', qa: 'أين كنت أمس مساءً؟', r: 'Ich war im Kino. Zuerst hatte ich keine Lust, aber dann wollte ich den Film doch sehen.', ra: 'كنت في السينما. في البداية لم تكن عندي رغبة، لكن بعد ذلك أردت أن أشاهد الفيلم.' },
    { k: 'zeit', q: 'Seit wann wohnst du in dieser Stadt?', qa: 'منذ متى تسكن في هذه المدينة؟', r: 'Seit dem Umzug vor drei Jahren.', ra: 'منذ الانتقال قبل ثلاث سنوات.' },
    { k: 'zeit', q: 'Wann machst du Sport?', qa: 'متى تمارس الرياضة؟', r: 'Nach der Arbeit, meistens um sechs Uhr.', ra: 'بعد العمل، غالبًا الساعة السادسة.' },
    { k: 'zeit', q: 'Bis wann muss ich die Unterlagen schicken?', qa: 'حتى متى يجب أن أرسل المستندات؟', r: 'Innerhalb einer Woche, bitte.', ra: 'خلال أسبوع من فضلك.' },
    { k: 'zeit', q: 'Darf man im Konzert telefonieren?', qa: 'هل يُسمح بالاتّصال أثناء الحفل؟', r: 'Nein, während eines Konzerts muss das Handy aus sein.', ra: 'لا، أثناء الحفل يجب أن يكون الهاتف مغلقًا.' }
  ],
  dialogThemen: {
    vgl: ['etwas vergleichen: früher und heute', 'المقارنة: الماضي والحاضر'],
    ding: ['einen Gegenstand oder ein Ereignis beschreiben', 'وصف شيء أو حدث'],
    praet: ['über Vergangenes berichten (Präteritum)', 'الحديث عن الماضي (الماضي البسيط)'],
    zeit: ['Zeitangaben mit Dativ und Genitiv', 'ظروف الزمان مع Dativ و Genitiv']
  },

  /* Rollenspiele: Sie spielen B. d = zwei Sätze, die an dieser Stelle NICHT passen */
  gespraeche: [
    {
      titel: 'Früher und heute in Ägypten', titelAr: 'الماضي والحاضر في مصر', a: 'Kollegin Sabine', b: 'Sie',
      sit: 'Ihre Kollegin Sabine interessiert sich für Ägypten. Sie fragt, wie sich das Leben dort in den letzten 30 Jahren verändert hat.', sitAr: 'زميلتك زابينه مهتمّة بمصر. تسأل كيف تغيّرت الحياة هناك في الثلاثين سنة الأخيرة.',
      zeilen: [
        { p: 'a', de: 'Hat sich das Leben in Ägypten in den letzten Jahren stark verändert?', ar: 'هل تغيّرت الحياة في مصر كثيرًا في السنوات الأخيرة؟' },
        { p: 'b', de: 'Ja, sehr. Im Vergleich zu früher gibt es heute viel mehr Autos und Hochhäuser.', ar: 'نعم، جدًّا. مقارنة بالماضي توجد اليوم سيارات وأبراج أكثر بكثير.', d: ['Ja, ich habe diese Uhr ausgesucht.', 'Ja, die Botschaft ist am Montag geschlossen.'] },
        { p: 'a', de: 'Und wie ist es mit der Arbeit? Arbeiten mehr Frauen als früher?', ar: 'وماذا عن العمل؟ هل تعمل نساء أكثر من الماضي؟' },
        { p: 'b', de: 'Ja, im Gegensatz zu früher arbeiten heute viele Frauen, zum Beispiel als Ärztinnen oder Ingenieurinnen.', ar: 'نعم، على عكس الماضي تعمل نساء كثيرات اليوم، مثلًا طبيبات أو مهندسات.', d: ['Ja, ich halte gerade eine Diät.', 'Ja, die Karotten haben viel Vitamin A.'] },
        { p: 'a', de: 'Interessant! Und was ist heute leichter?', ar: 'مثير للاهتمام! وما الأسهل اليوم؟' },
        { p: 'b', de: 'Heute ist es leichter, mit der Familie im Ausland zu sprechen. Früher gab es nur teure Telefonate.', ar: 'اليوم من الأسهل التحدّث مع العائلة في الخارج. في الماضي كانت هناك مكالمات غالية فقط.', d: ['Heute ist mein Reisepass nur drei Monate gültig.', 'Heute siezt man den Chef.'] },
        { p: 'a', de: 'Gibt es auch etwas, was früher besser war?', ar: 'هل هناك أيضًا شيء كان أفضل في الماضي؟' },
        { p: 'b', de: 'Ich glaube, früher hatten die Menschen mehr Zeit füreinander. Heute schauen alle nur aufs Handy.', ar: 'أعتقد أنّ الناس في الماضي كان عندهم وقت أكثر لبعضهم. اليوم ينظر الجميع إلى الهاتف فقط.', d: ['Ich glaube, die Uhr habe ich zum Abitur bekommen.', 'Ich glaube, der Zoll hat meinen Koffer kontrolliert.'] },
        { p: 'a', de: 'Das ist in Deutschland genauso. Und das Essen?', ar: 'هذا هو الحال في ألمانيا أيضًا. والأكل؟' },
        { p: 'b', de: 'Ich habe gehört, dass früher fast alle Familien selbst Brot gebacken haben. Heute kauft man es meistens.', ar: 'سمعت أنّ كل العائلات تقريبًا كانت تخبز الخبز بنفسها في الماضي. اليوم يشتريه الناس غالبًا.', d: ['Ich habe gehört, dass er an der Wirbelsäule operiert wurde.', 'Ich habe gehört, dass man unter Studierenden siezt.'] }
      ]
    },
    {
      titel: 'Mein besonderer Gegenstand', titelAr: 'الشيء المميّز عندي', a: 'Kursleiterin', b: 'Sie',
      sit: 'Im Deutschkurs stellt jeder einen Gegenstand vor, der für ihn wichtig ist. Sie haben die alte Uhr Ihres Großvaters mitgebracht.', sitAr: 'في دورة الألمانية يقدّم كل واحد شيئًا مهمًّا بالنسبة له. أحضرت ساعة جدّك القديمة.',
      zeilen: [
        { p: 'a', de: 'Was haben Sie uns heute mitgebracht?', ar: 'ماذا أحضرت لنا اليوم؟' },
        { p: 'b', de: 'Ich habe diese alte Uhr ausgesucht. Sie gehörte meinem Großvater.', ar: 'اخترت هذه الساعة القديمة. كانت ملك جدّي.', d: ['Ich habe ein Visum bei der Botschaft beantragt.', 'Ich habe mich an der Wirbelsäule verletzt.'] },
        { p: 'a', de: 'Wie schön! Wann haben Sie sie bekommen?', ar: 'كم هذا جميل! متى حصلت عليها؟' },
        { p: 'b', de: 'Ich habe sie bekommen, als ich mein Abitur gemacht habe. Das war ein besonderer Tag.', ar: 'حصلت عليها عندما أنهيت الثانوية العامّة. كان ذلك يومًا مميّزًا.', d: ['Im Gegensatz zu früher arbeiten heute viele Frauen.', 'Ich halte seit zwei Wochen Diät.'] },
        { p: 'a', de: 'Warum ist die Uhr so wichtig für Sie?', ar: 'لماذا هذه الساعة مهمة جدًّا بالنسبة لك؟' },
        { p: 'b', de: 'Mein Großvater ist kurz danach gestorben. Wenn ich die Uhr sehe, dann fällt mir sein Lächeln ein.', ar: 'جدّي توفّي بعدها بفترة قصيرة. عندما أرى الساعة، تخطر ببالي ابتسامته.', d: ['Mein Großvater war fünffacher Weltmeister im Reiten.', 'Die Uhr hat viele Fächer, das ist praktisch.'] },
        { p: 'a', de: 'Das ist eine sehr schöne Erinnerung. Tragen Sie die Uhr jeden Tag?', ar: 'هذه ذكرى جميلة جدًّا. هل تلبس الساعة كل يوم؟' },
        { p: 'b', de: 'Nein, nur an besonderen Tagen, weil ich Angst habe, dass sie kaputtgeht.', ar: 'لا، فقط في الأيام المميّزة، لأنّي أخاف أن تتعطّل.', d: ['Nein, unter Studierenden duzt man sich.', 'Nein, der Zoll hat sie kontrolliert.'] },
        { p: 'a', de: 'Hat sich Ihr Leben seit dem Abitur verändert?', ar: 'هل تغيّرت حياتك منذ الثانوية العامّة؟' },
        { p: 'b', de: 'Ja, radikal. Vorher habe ich bei meinen Eltern gewohnt, nachher bin ich zum Studium nach Kairo gezogen.', ar: 'نعم، جذريًّا. قبلها كنت أسكن عند والديّ، وبعدها انتقلت للدراسة في القاهرة.', d: ['Ja, ich ernähre mich vegetarisch.', 'Ja, das Konsulat ist in Frankfurt.'] }
      ]
    },
    {
      titel: 'Ein Interview mit einer Heldin', titelAr: 'مقابلة مع بطلة', a: 'Sie (Reporter/in)', b: 'Frau Lang',
      sit: 'Sie sind Reporter für eine Schülerzeitung und interviewen Frau Lang. Sie war Weltmeisterin im Reiten und sitzt nach einem Unfall im Rollstuhl. Hier spielen Sie die Sportlerin.', sitAr: 'أنت مراسل لجريدة مدرسية وتُجري مقابلة مع السيدة لانغ. كانت بطلة العالم في الفروسية وتجلس بعد حادث على كرسيّ متحرّك. هنا تلعب دور الرياضية.',
      zeilen: [
        { p: 'a', de: 'Frau Lang, Sie waren fünffache Weltmeisterin. Was ist passiert?', ar: 'سيدة لانغ، كنتِ بطلة العالم خمس مرّات. ماذا حدث؟' },
        { p: 'b', de: 'Der Unfall ereignete sich vor zehn Jahren bei einem Wettkampf. Ich bin vom Pferd gestürzt.', ar: 'الحادث وقع قبل عشر سنوات في مسابقة. سقطت من على الحصان.', d: ['Ich habe die Uhr zum Abitur bekommen.', 'Im Gegensatz zu früher gibt es mehr Autos.'] },
        { p: 'a', de: 'Wie schlimm waren die Verletzungen?', ar: 'ما مدى خطورة الإصابات؟' },
        { p: 'b', de: 'Ich habe mich an der Wirbelsäule verletzt. Seitdem bin ich vom Bauch abwärts gelähmt.', ar: 'أصبت في العمود الفقريّ. منذ ذلك الحين أنا مشلولة من البطن إلى الأسفل.', d: ['Ich habe mich in meinen Mann verliebt.', 'Ich habe ein Visum beantragt.'] },
        { p: 'a', de: 'Das war bestimmt eine schwere Zeit. Wollten Sie aufgeben?', ar: 'كانت بالتأكيد فترة صعبة. هل أردتِ أن تستسلمي؟' },
        { p: 'b', de: 'Am Anfang schon. Aber meine Familie hat mir immer Mut gemacht, deshalb habe ich nicht aufgegeben.', ar: 'في البداية نعم. لكنّ عائلتي كانت دائمًا تشجّعني، لذلك لم أستسلم.', d: ['Am Anfang schon. Koshari ist vegetarisch.', 'Am Anfang. Die Tasche hat viele Fächer.'] },
        { p: 'a', de: 'Was machen Sie heute?', ar: 'ماذا تفعلين اليوم؟' },
        { p: 'b', de: 'Ich setze mich für Menschen mit Behinderung ein. Außerdem bin ich politisch engagiert.', ar: 'أدافع عن الأشخاص ذوي الإعاقة. بالإضافة إلى ذلك أنا ملتزمة سياسيًّا.', d: ['Ich sieze meinen Chef.', 'Ich ernähre mich ausschließlich von Früchten.'] },
        { p: 'a', de: 'Was ist für Sie heute die größte Herausforderung?', ar: 'ما أكبر تحدٍّ بالنسبة لك اليوم؟' },
        { p: 'b', de: 'Viele Gebäude haben keinen Aufzug. Dafür kämpfe ich: Alle sollen selbstständig leben können.', ar: 'مبانٍ كثيرة ليس فيها مصعد. من أجل ذلك أكافح: يجب أن يستطيع الجميع العيش باستقلالية.', d: ['Mein Reisepass ist abgelaufen.', 'Früher war das Essen besser.'] }
      ]
    },
    {
      titel: 'Gesünder essen', titelAr: 'الأكل الصحّيّ أكثر', a: 'Freund Karim', b: 'Sie',
      sit: 'Ihr Freund Karim hat zehn Kilo abgenommen. Sie fragen, wie er seine Essgewohnheiten verändert hat.', sitAr: 'صديقك كريم خسر عشرة كيلوغرامات. تسأله كيف غيّر عاداته في الأكل.',
      zeilen: [
        { p: 'b', de: 'Karim, du siehst toll aus! Hast du eine Diät gemacht?', ar: 'كريم، شكلك رائع! هل اتّبعت حمية؟', d: ['Karim, ich habe die Uhr meines Opas ausgesucht.', 'Karim, die Botschaft ist geschlossen.'] },
        { p: 'a', de: 'Nicht direkt. Ich habe meine Ernährung von einem Tag auf den anderen umgestellt.', ar: 'ليس بالضبط. غيّرت تغذيتي بين ليلة وضحاها.' },
        { p: 'b', de: 'Wirklich? Was isst du jetzt im Gegensatz zu früher?', ar: 'حقًّا؟ ماذا تأكل الآن على عكس الماضي؟', d: ['Wirklich? Wer hat dir die Tür aufgehalten?', 'Wirklich? Wann hast du die Grenze überquert?'] },
        { p: 'a', de: 'Viel Gemüse, Obst und Salat. Fleisch esse ich nur noch am Wochenende.', ar: 'كثيرًا من الخضار والفاكهة والسلطة. اللحم آكله في نهاية الأسبوع فقط.' },
        { p: 'b', de: 'Und der Nachtisch? Du hast doch immer so gern Basbusa gegessen!', ar: 'والحلوى؟ كنت دائمًا تحبّ أكل البسبوسة كثيرًا!', d: ['Und das Visum? Hast du es bekommen?', 'Und die Wahl? Wer hat gewonnen?'] },
        { p: 'a', de: 'Das war das Schwerste. Jetzt esse ich frische Früchte statt Süßigkeiten.', ar: 'كان هذا أصعب شيء. الآن آكل فاكهة طازجة بدل الحلويات.' },
        { p: 'b', de: 'Respekt! Ich glaube, ich sollte mich auch gesünder ernähren. Meine Gewohnheiten sind nicht so gut.', ar: 'أحسنت! أعتقد أنّه يجب عليّ أيضًا أن أتغذّى بشكل صحّيّ أكثر. عاداتي ليست جيدة جدًّا.', d: ['Respekt! Ich habe die Uhr zum Abitur bekommen.', 'Respekt! Ich sieze meine Schwiegereltern.'] },
        { p: 'a', de: 'Fang einfach mit kleinen Veränderungen an. Das ist ein langer Prozess.', ar: 'ابدأ ببساطة بتغييرات صغيرة. إنّها عملية طويلة.' },
        { p: 'b', de: 'Gute Idee. Ab morgen kaufe ich frisches Gemüse auf dem Markt statt Chips im Supermarkt.', ar: 'فكرة جيدة. ابتداءً من الغد سأشتري خضارًا طازجة من السوق بدل الشيبسي من السوبرماركت.', d: ['Gute Idee. Der Zoll kontrolliert die Koffer.', 'Gute Idee. Sie war fünffache Weltmeisterin.'] }
      ]
    },
    {
      titel: 'Duzen oder siezen?', titelAr: 'du أم Sie؟', a: 'Kollege Thomas', b: 'Sie',
      sit: 'Sie haben eine neue Arbeitsstelle in Deutschland. Sie sind unsicher, wen man duzt und wen man siezt. Ihr Kollege Thomas erklärt es Ihnen.', sitAr: 'عندك عمل جديد في ألمانيا. أنت غير متأكّد من تخاطب بـ du ومن تخاطب بـ Sie. زميلك توماس يشرح لك.',
      zeilen: [
        { p: 'a', de: 'Hallo, ich bin Thomas. Wir duzen uns hier im Team, okay?', ar: 'مرحبًا، أنا توماس. نحن نتخاطب بـ du هنا في الفريق، اتّفقنا؟' },
        { p: 'b', de: 'Ja, gern. Aber ich bin unsicher: Duzt ihr auch den Chef?', ar: 'نعم، بكل سرور. لكنّي غير متأكّد: هل تخاطبون المدير أيضًا بـ du؟', d: ['Ja, gern. Ich habe die Uhr ausgesucht.', 'Ja, gern. Ich halte Diät.'] },
        { p: 'a', de: 'Nein, den Chef siezen wir. Außer er bietet uns das Du an.', ar: 'لا، المدير نخاطبه بـ Sie. إلّا إذا عرض علينا أن نتخاطب بـ du.' },
        { p: 'b', de: 'Verstehe. Bei uns in Ägypten ist das anders: Man sagt oft „Herr Ingenieur“ oder „Frau Doktor“, auch unter Kollegen.', ar: 'فهمت. عندنا في مصر الأمر مختلف: غالبًا يقول الناس «يا باشمهندس» أو «يا دكتورة»، حتى بين الزملاء.', d: ['Verstehe. Der Unfall ereignete sich vor zehn Jahren.', 'Verstehe. Karotten sind orange.'] },
        { p: 'a', de: 'Interessant! Und wie begrüßt man sich in Ägypten?', ar: 'مثير للاهتمام! وكيف يتبادل الناس التحية في مصر؟' },
        { p: 'b', de: 'Unter Freunden umarmt man sich oft und gibt sich Küsse auf die Wange. Bei der Arbeit gibt man sich die Hand.', ar: 'بين الأصدقاء يتعانق الناس غالبًا ويتبادلون القبلات على الخدّ. في العمل يتصافحون.', d: ['Unter Freunden halten wir Diät.', 'Unter Freunden beantragt man ein Visum.'] },
        { p: 'a', de: 'Hier gibt man sich bei der Arbeit auch meistens die Hand. Oder man sagt einfach „Hallo“.', ar: 'هنا يتصافح الناس في العمل غالبًا أيضًا. أو يقولون ببساطة «هالو».' },
        { p: 'b', de: 'Gut zu wissen. Und wenn ich einen Fehler mache und jemanden duze?', ar: 'من الجيد معرفة ذلك. وإذا أخطأت وخاطبت أحدًا بـ du؟', d: ['Gut zu wissen. Früher war das Essen besser.', 'Gut zu wissen. Die Uhr habe ich zum Abitur bekommen.'] },
        { p: 'a', de: 'Kein Problem. Sag einfach „Entschuldigung“. Die meisten Leute sind da relativ tolerant.', ar: 'لا مشكلة. قل ببساطة «آسف». معظم الناس متسامحون نسبيًّا في هذا.' },
        { p: 'b', de: 'Danke, Thomas! Mittlerweile fühle ich mich schon viel sicherer.', ar: 'شكرًا يا توماس! الآن أشعر بثقة أكبر بكثير.', d: ['Danke! Seitdem bin ich vom Bauch abwärts gelähmt.', 'Danke! Der Zoll hat meinen Koffer geöffnet.'] }
      ]
    }
  ],

  /* Sprechkarten (DTZ / Goethe B1): Frage → Musterantwort auf B1-Niveau */
  fragen: [
    { stich: 'Veränderung?', q: 'Was hat sich in Ihrem Leben in den letzten Jahren verändert?', qa: 'ما الذي تغيّر في حياتك في السنوات الأخيرة؟', a: 'Seitdem ich in Deutschland wohne, hat sich mein Leben radikal verändert: neue Sprache, neue Arbeit, neue Freunde.', aa: 'منذ أن أسكن في ألمانيا، تغيّرت حياتي جذريًّا: لغة جديدة وعمل جديد وأصدقاء جدد.' },
    { stich: 'Früher besser?', q: 'War früher alles besser?', qa: 'هل كان كل شيء أفضل في الماضي؟', a: 'Nicht alles. Im Vergleich zu früher ist die Medizin heute viel besser, aber die Menschen haben weniger Zeit.', aa: 'ليس كل شيء. مقارنة بالماضي الطبّ اليوم أفضل بكثير، لكنّ الناس عندهم وقت أقلّ.' },
    { stich: 'Gewohnheit?', q: 'Welche Gewohnheit möchten Sie ändern?', qa: 'أيّ عادة تريد أن تغيّرها؟', a: 'Ich schaue zu oft aufs Handy, deshalb möchte ich es abends ausschalten.', aa: 'أنظر إلى الهاتف كثيرًا جدًّا، لذلك أريد أن أطفئه في المساء.' },
    { stich: 'Besonderer Tag?', q: 'Erzählen Sie von einem besonderen Tag.', qa: 'احكِ عن يوم مميّز.', a: 'Mein Hochzeitstag war ein besonderer Tag, weil meine ganze Familie aus Ägypten da war.', aa: 'يوم زفافي كان يومًا مميّزًا، لأنّ عائلتي كلّها من مصر كانت موجودة.' },
    { stich: 'Gegenstand?', q: 'Welcher Gegenstand ist für Sie wichtig?', qa: 'أيّ شيء مهمّ بالنسبة لك؟', a: 'Ein Foto von meinen Eltern. Wenn ich es sehe, dann fällt mir meine Kindheit ein.', aa: 'صورة لوالديّ. عندما أراها، تخطر ببالي طفولتي.' },
    { stich: 'Ernährung?', q: 'Ernähren Sie sich gesund?', qa: 'هل تتغذّى بشكل صحّيّ؟', a: 'Ich versuche es. Ich esse viel Gemüse, obwohl ich Süßigkeiten sehr liebe.', aa: 'أحاول. آكل خضارًا كثيرة، بالرغم من أنّي أحبّ الحلويات كثيرًا.' },
    { stich: 'Diät?', q: 'Haben Sie schon einmal eine Diät gemacht?', qa: 'هل اتّبعت حمية من قبل؟', a: 'Ja, aber ich habe sie nach zwei Wochen aufgegeben, weil ich immer Hunger hatte.', aa: 'نعم، لكنّي تخلّيت عنها بعد أسبوعين، لأنّي كنت جائعًا دائمًا.' },
    { stich: 'Essen in Ägypten?', q: 'Wie haben sich die Essgewohnheiten in Ägypten verändert?', qa: 'كيف تغيّرت عادات الأكل في مصر؟', a: 'Im Gegensatz zu früher essen junge Leute heute oft Fast Food statt Hausmannskost.', aa: 'على عكس الماضي، يأكل الشباب اليوم غالبًا الوجبات السريعة بدل الأكل البيتيّ.' },
    { stich: 'Fitness?', q: 'Wie halten Sie sich in Form?', qa: 'كيف تحافظ على لياقتك؟', a: 'Ich gehe jeden Tag eine Stunde spazieren, weil ich keine Zeit fürs Fitnessstudio habe.', aa: 'أتمشّى كل يوم ساعة، لأنّه ليس عندي وقت لنادي اللياقة.' },
    { stich: 'Vorbild?', q: 'Wer ist für Sie ein Held oder eine Heldin?', qa: 'من هو البطل أو البطلة بالنسبة لك؟', a: 'Meine Mutter, weil sie nach dem Tod meines Vaters nie aufgegeben hat.', aa: 'أمّي، لأنّها لم تستسلم أبدًا بعد وفاة أبي.' },
    { stich: 'Reise-Dokumente?', q: 'Was braucht man, wenn man aus Ägypten nach Deutschland reist?', qa: 'ماذا يحتاج المرء عندما يسافر من مصر إلى ألمانيا؟', a: 'Man braucht einen Reisepass und ein Visum. Das Visum beantragt man bei der deutschen Botschaft.', aa: 'يحتاج المرء إلى جواز سفر وتأشيرة. التأشيرة تُطلب من السفارة الألمانية.' },
    { stich: 'Duzen?', q: 'Wen duzen und wen siezen Sie?', qa: 'من تخاطب بـ du ومن تخاطب بـ Sie؟', a: 'Freunde und Kollegen duze ich, aber meinen Chef und die Ärztin sieze ich.', aa: 'الأصدقاء والزملاء أخاطبهم بـ du، لكنّي أخاطب مديري والطبيبة بـ Sie.' },
    { stich: 'Begrüßung?', q: 'Wie begrüßt man sich in Ihrem Heimatland?', qa: 'كيف يتبادل الناس التحية في بلدك؟', a: 'In Ägypten umarmen sich Freunde oft, während man in Deutschland meistens nur die Hand gibt.', aa: 'في مصر يتعانق الأصدقاء غالبًا، بينما في ألمانيا يتصافح الناس غالبًا فقط.' },
    { stich: 'Kindheit?', q: 'Woran denken Sie, wenn Sie an Ihre Kindheit denken?', qa: 'بماذا تفكّر عندما تفكّر في طفولتك؟', a: 'Wenn ich an meine Kindheit denke, dann fällt mir der Garten meiner Oma ein.', aa: 'عندما أفكّر في طفولتي، تخطر ببالي حديقة جدّتي.' },
    { stich: 'Schule früher?', q: 'Wie war die Schule früher in Ihrem Land?', qa: 'كيف كانت المدرسة في الماضي في بلدك؟', a: 'Früher war die Disziplin sehr streng. Mittlerweile sind die Lehrer toleranter.', aa: 'في الماضي كان الانضباط صارمًا جدًّا. الآن صار المعلّمون أكثر تسامحًا.' }
  ],

  /* Situationen für die Kapitelprüfung */
  sit: [
    { a: 'Das Leben hat sich stark verändert.', d: ['Ich habe diese Uhr ausgesucht.', 'Die Uhr habe ich bekommen, als ich 18 wurde.', 'Mein Hochzeitstag war ein besonderer Tag.'], s: 'Ihr Opa erzählt, dass in seinem Dorf heute alles anders ist als vor 50 Jahren. Sie fassen zusammen.', sa: 'جدّك يحكي أنّ كل شيء في قريته اليوم مختلف عمّا كان قبل 50 سنة. تلخّص.' },
    { a: 'Im Gegensatz zu früher arbeiten heute viele Frauen.', d: ['Ich habe diese Uhr ausgesucht.', 'Das war schön für mich, weil meine ganze Familie da war.', 'Wenn ich an Kairo denke, dann fällt mir der Nil ein.'], s: 'Sie sagen: Früher waren die meisten Frauen zu Hause, heute haben viele einen Beruf.', sa: 'تقول: في الماضي كانت معظم النساء في البيت، اليوم كثيرات منهنّ عندهنّ مهنة.' },
    { a: 'Im Vergleich zu früher gibt es heute mehr Autos.', d: ['Mein Hochzeitstag war ein besonderer Tag.', 'Ich habe diese Uhr ausgesucht.', 'Die Uhr habe ich bekommen, als ich 18 wurde.'], s: 'Sie vergleichen die Straßen in Kairo heute und vor 30 Jahren: Der Verkehr ist viel stärker.', sa: 'تقارن شوارع القاهرة اليوم وقبل 30 سنة: الزحام أشدّ بكثير.' },
    { a: 'Heute ist das Reisen leichter.', d: ['Früher war das Essen besser.', 'Ich habe diese Uhr ausgesucht.', 'Mein Hochzeitstag war ein besonderer Tag.'], s: 'Mit dem Flugzeug ist man heute in vier Stunden in Kairo. Früher dauerte die Reise viel länger.', sa: 'بالطائرة يصل المرء اليوم إلى القاهرة في أربع ساعات. في الماضي كانت الرحلة تستغرق وقتًا أطول بكثير.' },
    { a: 'Früher war das Essen besser.', d: ['Heute ist das Reisen leichter.', 'Ich habe diese Uhr ausgesucht.', 'Die Uhr habe ich bekommen, als ich 18 wurde.'], s: 'Ihre Oma meint: Damals kam alles frisch vom Feld, heute schmeckt nichts mehr richtig.', sa: 'جدّتك ترى: في ذلك الوقت كان كل شيء يأتي طازجًا من الحقل، اليوم لم يعد لأيّ شيء طعم حقيقيّ.' },
    { a: 'Ich habe gehört, dass es früher keine Handys gab.', d: ['Ich habe diese Uhr ausgesucht.', 'Heute ist das Reisen leichter.', 'Das war schön für mich, weil meine ganze Familie da war.'], s: 'Sie haben selbst nicht erlebt, wie man früher telefoniert hat, aber Ihr Vater hat es Ihnen erzählt.', sa: 'لم تعِش بنفسك كيف كان الناس يتّصلون في الماضي، لكنّ أباك حكى لك.' },
    { a: 'Ich habe diese Uhr ausgesucht.', d: ['Im Gegensatz zu früher arbeiten heute viele Frauen.', 'Früher war das Essen besser.', 'Das Leben hat sich stark verändert.'], s: 'Im Kurs soll jeder einen Gegenstand vorstellen. Sie zeigen eine alte Uhr und beginnen.', sa: 'في الدورة يجب أن يقدّم كل واحد شيئًا. تُظهر ساعة قديمة وتبدأ.' },
    { a: 'Mein Hochzeitstag war ein besonderer Tag.', d: ['Im Vergleich zu früher gibt es heute mehr Autos.', 'Heute ist das Reisen leichter.', 'Ich habe gehört, dass es früher keine Handys gab.'], s: 'Die Lehrerin fragt nach einem Tag, den Sie nie vergessen. Sie denken an Ihre Hochzeit.', sa: 'المعلّمة تسأل عن يوم لن تنساه أبدًا. تفكّر في زفافك.' },
    { a: 'Die Uhr habe ich bekommen, als ich 18 wurde.', d: ['Im Gegensatz zu früher arbeiten heute viele Frauen.', 'Früher war das Essen besser.', 'Heute ist das Reisen leichter.'], s: 'Jemand fragt: „Seit wann haben Sie diese Uhr?“ Es war ein Geschenk zum Geburtstag.', sa: 'أحد يسأل: «منذ متى عندك هذه الساعة؟» كانت هدية عيد ميلاد.' },
    { a: 'Vor diesem Tag war ich allein, danach hatte ich eine Familie.', d: ['Ich habe diese Uhr ausgesucht.', 'Heute ist das Reisen leichter.', 'Im Vergleich zu früher gibt es heute mehr Autos.'], s: 'Sie erklären, wie die Hochzeit Ihr Leben verändert hat – vorher und nachher.', sa: 'تشرح كيف غيّر الزفاف حياتك – قبله وبعده.' },
    { a: 'Wenn ich an Kairo denke, dann fällt mir der Nil ein.', d: ['Ich habe diese Uhr ausgesucht.', 'Im Gegensatz zu früher arbeiten heute viele Frauen.', 'Heute ist das Reisen leichter.'], s: 'Ein Freund fragt: „Was ist das Erste, woran du bei deiner Heimatstadt denkst?“', sa: 'صديق يسأل: «ما أوّل شيء تفكّر فيه عند ذكر مدينتك؟»' },
    { a: 'Das war schön für mich, weil meine ganze Familie da war.', d: ['Früher war das Essen besser.', 'Im Vergleich zu früher gibt es heute mehr Autos.', 'Ich habe gehört, dass es früher keine Handys gab.'], s: 'Sie erzählen von Ihrem Abschlussfest und sagen, warum Sie diesen Tag so mochten.', sa: 'تحكي عن حفلة تخرّجك وتقول لماذا أحببت ذلك اليوم.' }
  ],

  /* Lückentexte für die Kapitelprüfung */
  texte: [
    {
      titel: 'Mein Leben in Deutschland', titelAr: 'حياتي في ألمانيا',
      text: 'Vor fünf Jahren bin ich nach Deutschland gekommen. (1:Seitdem) hat sich mein Leben (2:radikal) verändert.\nAm Anfang war alles neu, aber (3:mittlerweile) spreche ich gut Deutsch.\nIm (4:Gegensatz) zu Ägypten duzt man hier fast alle Kollegen.\nAuch meine (5:Gewohnheiten) beim Essen sind anders: Ich esse mehr Salat und weniger Brot.\nDas war ein langer (6:Prozess), aber heute fühle ich mich hier zu Hause.',
      bank: ['Gegensatz', 'Gewohnheiten', 'mittlerweile', 'Prozess', 'radikal', 'Seitdem', 'Visum', 'Zoll']
    },
    {
      titel: 'Eine echte Heldin', titelAr: 'بطلة حقيقية',
      text: 'Anna Lang war fünffache (1:Weltmeisterin) im Reiten. Vor zehn Jahren ist sie bei einem Wettkampf vom Pferd (2:gestürzt).\nSie hat sich an der (3:Wirbelsäule) verletzt und sitzt seitdem im Rollstuhl.\nAber sie hat nicht (4:aufgegeben). Heute (5:setzt) sie sich für Menschen mit Behinderung ein.\nLetztes Jahr hat die Stadt sie mit einem Preis (6:geehrt).',
      bank: ['aufgegeben', 'geehrt', 'gestürzt', 'Karotte', 'setzt', 'siezen', 'Weltmeisterin', 'Wirbelsäule']
    }
  ]
};
