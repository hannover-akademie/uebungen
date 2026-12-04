/* Wortschatztrainer – Netzwerk neu B1, Kapitel 4 „Arbeitswelt“
   Quellen: Übungsbuch Lernwortschatz S. 52–53 + Kursbuch „kurz und klar“ S. 53.
   B1-Schwerpunkt: Redemittel (sich entschuldigen, reagieren, am Telefon nach einer Stelle fragen) mit Situationen,
   Konjunktiv II, Pronominaladverbien (darauf, daran …). Sprechen: 5 Rollenspiele, 15 Sprechkarten, Dialoge.
   t: n = Nomen, v = Verb, x = Wort, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['b1-4'] = {
  kurs: 'b1', k: 4, titel: 'Arbeitswelt', quelle: 'Lernwortschatz (ÜB S. 52–53) · kurz und klar (KB S. 53)',
  gruppen: [
    { de: 'Berufe, Branchen und Tätigkeiten', ar: 'المهن والقطاعات والأنشطة' },
    { de: 'am Gericht und in den Medien', ar: 'في المحكمة وفي الإعلام' },
    { de: 'Jobsuche und Bewerbung', ar: 'البحث عن عمل والتقديم' },
    { de: 'Vorstellungsgespräch und im Beruf', ar: 'مقابلة العمل وفي المهنة' },
    { de: 'Eigenschaften', ar: 'الصفات' },
    { de: 'Pannen am Arbeitsplatz – sich entschuldigen', ar: 'أخطاء في مكان العمل – الاعتذار' },
    { de: 'Redemittel: auf Entschuldigungen reagieren', ar: 'تعبيرات: الردّ على الاعتذار' },
    { de: 'Redemittel: am Telefon nach einer Stelle fragen', ar: 'تعبيرات: السؤال عن وظيفة بالهاتف' },
    { de: 'Werkzeuge und andere wichtige Wörter', ar: 'أدوات وكلمات مهمة أخرى' }
  ],
  w: [
    // 0 Berufe, Branchen und Tätigkeiten
    { g: 0, t: 'n', de: 'der Briefträger', pl: 'die Briefträger', f: 'die Briefträgerin', ar: 'ساعي البريد', s: 'Der {Briefträger} bringt jeden Vormittag die Post.', sa: 'ساعي البريد يُحضر البريد كل صباح.' },
    { g: 0, t: 'n', de: 'die Chemikerin', pl: 'die Chemikerinnen', f: 'der Chemiker', ar: 'الكيميائية', s: 'Meine Schwester arbeitet als {Chemikerin} in einem Labor.', sa: 'أختي تعمل كيميائية في مختبر.' },
    { g: 0, t: 'n', de: 'der Elektroingenieur', pl: 'die Elektroingenieure', f: 'die Elektroingenieurin', ar: 'مهندس الكهرباء', s: 'Als {Elektroingenieur} plant er neue Anlagen für Fabriken.', sa: 'كمهندس كهرباء يخطّط لأجهزة جديدة للمصانع.' },
    { g: 0, t: 'n', de: 'die Mechatronikerin', pl: 'die Mechatronikerinnen', f: 'der Mechatroniker', ar: 'فنّية الميكاترونكس', s: 'Die {Mechatronikerin} repariert die Maschine in der Fabrik.', sa: 'فنّية الميكاترونكس تصلح الآلة في المصنع.' },
    { g: 0, t: 'n', de: 'der Profi', pl: 'die Profis', ar: 'المحترف', s: 'Lass das einen {Profi} machen, das ist zu schwierig für uns.', sa: 'دع محترفًا يقوم بذلك، هذا صعب جدًّا علينا.' },
    { g: 0, t: 'n', de: 'der Schreiner', pl: 'die Schreiner', f: 'die Schreinerin', ar: 'النجّار', s: 'Der {Schreiner} hat uns einen schönen Tisch aus Holz gebaut.', sa: 'النجّار صنع لنا طاولة خشبية جميلة.' },
    { g: 0, t: 'n', de: 'die Spezialistin', pl: 'die Spezialistinnen', f: 'der Spezialist', ar: 'الأخصّائية', s: 'Für dieses Problem brauchen wir eine {Spezialistin}.', sa: 'لهذه المشكلة نحتاج إلى أخصّائية.' },
    { g: 0, t: 'n', de: 'der Unternehmer', pl: 'die Unternehmer', f: 'die Unternehmerin', ar: 'صاحب الأعمال (رجل الأعمال)', s: 'Mein Onkel ist {Unternehmer} und hat eine eigene Firma in Alexandria.', sa: 'عمّي رجل أعمال وعنده شركة خاصّة في الإسكندرية.' },
    { g: 0, t: 'n', de: 'der Bereich', pl: 'die Bereiche', sg: 'branche', ar: 'المجال', s: 'Haben Sie schon in diesem {Bereich} gearbeitet?', sa: 'هل عملت من قبل في هذا المجال؟' },
    { g: 0, t: 'n', de: 'die Branche', pl: 'die Branchen', sg: 'branche', ar: 'القطاع (فرع الاقتصاد)', s: 'In der IT-{Branche} gibt es viele freie Stellen.', sa: 'في قطاع تكنولوجيا المعلومات توجد وظائف شاغرة كثيرة.' },
    { g: 0, t: 'n', de: 'die Industrie', pl: 'die Industrien', ar: 'الصناعة', s: 'In Deutschland ist die {Industrie} sehr wichtig, zum Beispiel die Autoindustrie.', sa: 'في ألمانيا الصناعة مهمة جدًّا، مثلًا صناعة السيارات.' },
    { g: 0, t: 'n', de: 'die Landwirtschaft', f: 'nur Singular', ar: 'الزراعة', s: 'Im Nildelta arbeiten viele Menschen in der {Landwirtschaft}.', sa: 'في دلتا النيل يعمل كثير من الناس في الزراعة.' },
    { g: 0, t: 'v', de: 'austragen', f: 'aus|tragen, er trägt aus, trug aus, hat ausgetragen', sg: 'post', ar: 'يوزّع (الجرائد أو البريد)', s: 'Als Schüler habe ich morgens Zeitungen {ausgetragen}.', sa: 'كتلميذ كنت أوزّع الجرائد في الصباح.' },
    { g: 0, t: 'v', de: 'zustellen', f: 'zu|stellen, stellte zu, hat zugestellt · Pakete zustellen', sg: 'post', ar: 'يسلّم (الطرود)', s: 'Der Paketdienst {stellt} das Paket morgen {zu}.', sa: 'خدمة الطرود ستسلّم الطرد غدًا.' },
    { g: 0, t: 'v', de: 'abschreiben', f: 'ab|schreiben, schrieb ab, hat abgeschrieben', ar: 'ينقل (ينسخ)', s: 'Bitte {schreiben} Sie die Sätze von der Tafel {ab}.', sa: 'من فضلكم انقلوا الجمل من السبّورة.' },
    { g: 0, t: 'v', de: 'herstellen', f: 'her|stellen, stellte her, hat hergestellt', ar: 'يُنتج (يصنع)', s: 'Die Firma {stellt} Möbel aus Holz {her}.', sa: 'الشركة تُنتج أثاثًا من الخشب.' },

    // 1 am Gericht und in den Medien
    { g: 1, t: 'n', de: 'die Rechtsanwältin', pl: 'die Rechtsanwältinnen', f: 'der Rechtsanwalt', ar: 'المحامية', s: 'Die {Rechtsanwältin} hilft ihm bei dem Problem mit dem Vermieter.', sa: 'المحامية تساعده في المشكلة مع المؤجّر.' },
    { g: 1, t: 'n', de: 'der Richter', pl: 'die Richter', f: 'die Richterin', ar: 'القاضي', s: 'Der {Richter} hört alle Personen genau an.', sa: 'القاضي يستمع إلى كل الأشخاص بدقّة.' },
    { g: 1, t: 'n', de: 'das Gericht', pl: 'die Gerichte', ar: 'المحكمة', s: 'Die Sache kommt jetzt vor {Gericht}.', sa: 'القضية ستُعرض الآن أمام المحكمة.' },
    { g: 1, t: 'n', de: 'die Gerichtsverhandlung', pl: 'die Gerichtsverhandlungen', ar: 'جلسة المحكمة', s: 'Die {Gerichtsverhandlung} beginnt um neun Uhr.', sa: 'جلسة المحكمة تبدأ الساعة التاسعة.' },
    { g: 1, t: 'n', de: 'das Urteil', pl: 'die Urteile', ar: 'الحكم (القضائيّ)', s: 'Nach zwei Stunden sprach der Richter das {Urteil}.', sa: 'بعد ساعتين نطق القاضي بالحكم.' },
    { g: 1, t: 'n', de: 'das Verbrechen', pl: 'die Verbrechen', ar: 'الجريمة', s: 'Die Polizei hat das {Verbrechen} schnell aufgeklärt.', sa: 'الشرطة كشفت الجريمة بسرعة.' },
    { g: 1, t: 'x', de: 'fair', sg: 'gerecht', ar: 'منصف (عادل في المعاملة)', s: 'Das Spiel war nicht {fair}: Eine Mannschaft hat die ganze Zeit gefoult.', sa: 'المباراة لم تكن نزيهة: فريق ارتكب أخطاء طوال الوقت.' },
    { g: 1, t: 'x', de: 'gerecht', sg: 'gerecht', ar: 'عادل', s: 'Ich finde das Urteil {gerecht}.', sa: 'أجد الحكم عادلًا.' },
    { g: 1, t: 'n', de: 'die Reporterin', pl: 'die Reporterinnen', f: 'der Reporter', ar: 'المراسلة الصحفية', s: 'Die {Reporterin} stellt dem Unternehmer viele Fragen.', sa: 'المراسلة الصحفية تطرح أسئلة كثيرة على رجل الأعمال.' },
    { g: 1, t: 'n', de: 'die Reportage', pl: 'die Reportagen', ar: 'التقرير الصحفيّ (الريبورتاج)', s: 'Gestern habe ich eine {Reportage} über Bäcker in Kairo gesehen.', sa: 'أمس شاهدت تقريرًا صحفيًّا عن الخبّازين في القاهرة.' },

    // 2 Jobsuche und Bewerbung
    { g: 2, t: 'n', de: 'das Inserat', pl: 'die Inserate', ar: 'الإعلان (في جريدة)', s: 'Ich habe Ihr {Inserat} in der Zeitung gelesen.', sa: 'قرأت إعلانكم في الجريدة.' },
    { g: 2, t: 'n', de: 'der Interessent', pl: 'die Interessenten', f: 'die Interessentin', ar: 'المهتمّ (الراغب)', s: 'Für die Stelle gibt es schon zwanzig {Interessenten}.', sa: 'للوظيفة يوجد بالفعل عشرون مهتمًّا.' },
    { g: 2, t: 'v', de: 'sich eignen', f: 'sich eignen für + A., eignete sich, hat sich geeignet', ar: 'يصلح (يكون مناسبًا)', s: 'Er {eignet} sich gut für die Stelle, weil er sehr genau arbeitet.', sa: 'هو مناسب جدًّا للوظيفة، لأنّه يعمل بدقّة كبيرة.', konj: { ich: 'eigne', du: 'eignest', er: 'eignet', Sie: 'eignen' } },
    { g: 2, t: 'n', de: 'der Stundenlohn', pl: 'die Stundenlöhne', ar: 'الأجر بالساعة', s: 'Der {Stundenlohn} beträgt 14 Euro.', sa: 'الأجر بالساعة 14 يورو.' },
    { g: 2, t: 'n', de: 'der Teilzeitjob', pl: 'die Teilzeitjobs', ar: 'الوظيفة بدوام جزئيّ', s: 'Neben dem Studium habe ich einen {Teilzeitjob} im Café.', sa: 'إلى جانب الدراسة عندي وظيفة بدوام جزئيّ في المقهى.' },
    { g: 2, t: 'n', de: 'die Voraussetzung', pl: 'die Voraussetzungen', ar: 'الشرط المسبق', s: 'Ein Führerschein ist {Voraussetzung} für diese Stelle.', sa: 'رخصة القيادة شرط مسبق لهذه الوظيفة.' },
    { g: 2, t: 'x', de: 'zukünftig', ar: 'مستقبليّ', s: 'Wir treffen heute unsere {zukünftigen} Kollegen.', sa: 'نقابل اليوم زملاءنا المستقبليّين.' },
    { g: 2, t: 'n', de: 'die Bewerberin', pl: 'die Bewerberinnen', f: 'der Bewerber', ar: 'المتقدّمة للوظيفة', s: 'Die {Bewerberin} hat viel Erfahrung in diesem Bereich.', sa: 'المتقدّمة للوظيفة عندها خبرة كبيرة في هذا المجال.' },
    { g: 2, t: 'n', de: 'die Personalien', pl: 'die Personalien', f: 'nur Plural', ar: 'البيانات الشخصية', s: 'Die Polizistin hat meine {Personalien} aufgeschrieben.', sa: 'الشرطية سجّلت بياناتي الشخصية.' },
    { g: 2, t: 'n', de: 'der Anhang', pl: 'die Anhänge', ar: 'المرفق', s: 'Im {Anhang} finden Sie meinen Lebenslauf.', sa: 'في المرفق تجدون سيرتي الذاتية.' },
    { g: 2, t: 'n', de: 'die Bewerbungsunterlagen', pl: 'die Bewerbungsunterlagen', f: 'nur Plural', ar: 'مستندات التقديم', s: 'Schicken Sie uns bitte Ihre {Bewerbungsunterlagen} per E-Mail.', sa: 'أرسلوا لنا من فضلكم مستندات التقديم بالبريد الإلكترونيّ.' },
    { g: 2, t: 'n', de: 'die Bescheinigung', pl: 'die Bescheinigungen', ar: 'الإفادة (الشهادة الرسمية)', s: 'Vom Arbeitgeber brauche ich eine {Bescheinigung} über mein Einkommen.', sa: 'أحتاج من صاحب العمل إلى إفادة عن دخلي.' },
    { g: 2, t: 'n', de: 'der Lebenslauf', pl: 'die Lebensläufe', ar: 'السيرة الذاتية', s: 'In meinem {Lebenslauf} stehen alle Schulen und Jobs.', sa: 'في سيرتي الذاتية توجد كل المدارس والوظائف.' },
    { g: 2, t: 'v', de: 'ankommen', f: 'an|kommen auf + A., es kommt an, kam an, ist angekommen', ar: 'يتوقّف على (يعتمد على)', s: 'Bei der Bewerbung {kommt} es vor allem auf die Erfahrung {an}.', sa: 'في التقديم يعتمد الأمر قبل كل شيء على الخبرة.' },
    { g: 2, t: 'x', de: 'aussagekräftig', ar: 'معبّر (واضح ومقنع)', s: 'Schicken Sie uns bitte eine {aussagekräftige} Bewerbung.', sa: 'أرسلوا لنا من فضلكم طلب تقديم معبّرًا.' },
    { g: 2, t: 'v', de: 'sich beziehen', f: 'sich beziehen auf + A., bezog sich, hat sich bezogen', ar: 'يشير إلى (يرجع إلى)', s: 'Ich {beziehe} mich auf Ihre Anzeige vom 3. Mai.', sa: 'أشير إلى إعلانكم بتاريخ 3 مايو.', konj: { ich: 'beziehe', du: 'beziehst', er: 'bezieht', Sie: 'beziehen' } },
    { g: 2, t: 'v', de: 'enthalten', f: 'er enthält, enthielt, hat enthalten', ar: 'يحتوي على', s: 'Die Mappe {enthält} alle Zeugnisse.', sa: 'الملفّ يحتوي على كل الشهادات.', konj: { ich: 'enthalte', du: 'enthältst', er: 'enthält', Sie: 'enthalten' } },
    { g: 2, t: 'n', de: 'die Fähigkeit', pl: 'die Fähigkeiten', ar: 'القدرة (المهارة)', s: 'Welche {Fähigkeiten} haben Sie, zum Beispiel am Computer?', sa: 'ما المهارات التي عندك، مثلًا على الكمبيوتر؟' },
    { g: 2, t: 'v', de: 'zählen', f: 'zählen zu + D., zählte, hat gezählt', ar: 'يُعَدّ من', s: 'Pünktlichkeit {zählt} zu den wichtigsten Eigenschaften eines Bewerbers.', sa: 'الالتزام بالمواعيد يُعَدّ من أهمّ صفات المتقدّم.', konj: { ich: 'zähle', du: 'zählst', er: 'zählt', Sie: 'zählen' } },

    // 3 Vorstellungsgespräch und im Beruf
    { g: 3, t: 'n', de: 'der Auftritt', pl: 'die Auftritte', ar: 'الظهور (طريقة الحضور)', s: 'Ein sicherer {Auftritt} ist im Vorstellungsgespräch wichtig.', sa: 'الظهور بثقة مهمّ في مقابلة العمل.' },
    { g: 3, t: 'n', de: 'die Geduld', f: 'nur Singular', ar: 'الصبر', s: 'Mit Kindern braucht man viel {Geduld}.', sa: 'مع الأطفال يحتاج المرء إلى صبر كبير.' },
    { g: 3, t: 'w', de: 'einen guten Eindruck machen', ar: 'يترك انطباعًا جيدًا', s: 'Mit seiner freundlichen Art hat er einen guten {Eindruck} gemacht.', sa: 'بأسلوبه اللطيف ترك انطباعًا جيدًا.' },
    { g: 3, t: 'v', de: 'sich erkundigen', f: 'sich erkundigen nach + D., erkundigte sich, hat sich erkundigt', ar: 'يستفسر عن', s: 'Ich möchte mich nach der Arbeitszeit {erkundigen}.', sa: 'أريد أن أستفسر عن وقت العمل.', konj: { ich: 'erkundige', du: 'erkundigst', er: 'erkundigt', Sie: 'erkundigen' } },
    { g: 3, t: 'x', de: 'ruhig', f: 'Sagen Sie ruhig, dass Sie nervös sind.', ar: 'بلا تردّد (براحتك) / هادئ', s: 'Fragen Sie {ruhig}, wenn Sie etwas nicht verstehen.', sa: 'اسأل بلا تردّد إذا لم تفهم شيئًا.' },
    { g: 3, t: 'v', de: 'überzeugen', f: 'überzeugen von + D., überzeugte, hat überzeugt', ar: 'يُقنع', s: 'Die Bewerberin hat uns von ihren Fähigkeiten {überzeugt}.', sa: 'المتقدّمة أقنعتنا بمهاراتها.', konj: { ich: 'überzeuge', du: 'überzeugst', er: 'überzeugt', Sie: 'überzeugen' } },
    { g: 3, t: 'n', de: 'der Arbeitnehmer', pl: 'die Arbeitnehmer', f: 'die Arbeitnehmerin', ar: 'العامل (الموظّف)', s: 'Jeder {Arbeitnehmer} hat in Deutschland Anspruch auf Urlaub.', sa: 'كل موظّف في ألمانيا له الحقّ في إجازة.' },
    { g: 3, t: 'n', de: 'das Einkommen', pl: 'die Einkommen', ar: 'الدخل', s: 'Mit einem kleinen {Einkommen} ist das Leben in der Stadt schwer.', sa: 'بدخل صغير تكون الحياة في المدينة صعبة.' },
    { g: 3, t: 'n', de: 'die Anlage', pl: 'die Anlagen', ar: 'المنشأة (الجهاز الكبير)', s: 'Der Elektroingenieur kontrolliert die {Anlage} jeden Monat.', sa: 'مهندس الكهرباء يفحص المنشأة كل شهر.' },
    { g: 3, t: 'v', de: 'sich beschäftigen', f: 'sich beschäftigen mit + D., beschäftigte sich, hat sich beschäftigt', ar: 'ينشغل بـ (يهتمّ بـ)', s: 'In meinem Job {beschäftige} ich mich vor allem mit Zahlen.', sa: 'في وظيفتي أنشغل قبل كل شيء بالأرقام.', konj: { ich: 'beschäftige', du: 'beschäftigst', er: 'beschäftigt', Sie: 'beschäftigen' } },
    { g: 3, t: 'n', de: 'die Entwicklung', pl: 'die Entwicklungen', ar: 'التطوّر (التطوير)', s: 'Die Firma arbeitet an der {Entwicklung} einer neuen App.', sa: 'الشركة تعمل على تطوير تطبيق جديد.' },
    { g: 3, t: 'n', de: 'die Fortbildung', pl: 'die Fortbildungen', ar: 'الدورة التدريبية (التأهيل المهنيّ)', s: 'Nächste Woche mache ich eine {Fortbildung} zum Thema Excel.', sa: 'الأسبوع القادم آخذ دورة تدريبية عن إكسل.' },
    { g: 3, t: 'n', de: 'die Planung', pl: 'die Planungen', ar: 'التخطيط', s: 'Die {Planung} des Projekts hat drei Monate gedauert.', sa: 'التخطيط للمشروع استغرق ثلاثة أشهر.' },
    { g: 3, t: 'x', de: 'geregelt', f: 'geregelte Arbeitszeiten', ar: 'منتظم (محدّد)', s: 'Im Büro habe ich {geregelte} Arbeitszeiten von 8 bis 16 Uhr.', sa: 'في المكتب عندي ساعات عمل منتظمة من 8 إلى 16.' },
    { g: 3, t: 'n', de: 'der Rechner', pl: 'die Rechner', f: '= der Computer', ar: 'الحاسوب', s: 'Mein {Rechner} im Büro ist leider sehr langsam.', sa: 'حاسوبي في المكتب بطيء جدًّا للأسف.' },

    // 4 Eigenschaften
    { g: 4, t: 'x', de: 'aggressiv', sg: 'wut', ar: 'عدوانيّ', s: 'Der Kunde wurde laut und {aggressiv}.', sa: 'الزبون صار صوته عاليًا وعدوانيًّا.' },
    { g: 4, t: 'x', de: 'zornig', sg: 'wut', ar: 'غاضب جدًّا', s: 'Der Chef war {zornig}, weil die Lieferung zu spät kam.', sa: 'المدير كان غاضبًا جدًّا، لأنّ الشحنة وصلت متأخّرة.' },
    { g: 4, t: 'x', de: 'befriedigend', ar: 'مُرضٍ (مقبول)', s: 'Seine Note war nur {befriedigend}, also eine Drei.', sa: 'درجته كانت مقبولة فقط، أي ثلاثة.' },
    { g: 4, t: 'x', de: 'exakt', ar: 'دقيق', s: 'Eine Chemikerin muss sehr {exakt} arbeiten.', sa: 'الكيميائية يجب أن تعمل بدقّة كبيرة.' },
    { g: 4, t: 'x', de: 'kommunikativ', ar: 'اجتماعيّ (يحبّ التواصل)', s: 'Für den Verkauf suchen wir eine {kommunikative} Person.', sa: 'للمبيعات نبحث عن شخص يحبّ التواصل.' },
    { g: 4, t: 'x', de: 'konservativ', ar: 'محافظ', s: 'Mein Opa ist sehr {konservativ} und mag keine Veränderungen.', sa: 'جدّي محافظ جدًّا ولا يحبّ التغييرات.' },
    { g: 4, t: 'x', de: 'locker', ar: 'غير متكلّف (مرتاح)', s: 'Die Atmosphäre im Team ist sehr {locker}.', sa: 'الجوّ في الفريق مريح جدًّا وغير متكلّف.' },
    { g: 4, t: 'x', de: 'menschlich', ar: 'إنسانيّ', s: 'Unsere Chefin ist nicht nur kompetent, sondern auch sehr {menschlich}.', sa: 'مديرتنا ليست كفؤة فقط، بل إنسانية جدًّا أيضًا.' },
    { g: 4, t: 'x', de: 'offen', ar: 'منفتح', s: 'Sie ist {offen} für neue Ideen.', sa: 'هي منفتحة على الأفكار الجديدة.' },
    { g: 4, t: 'x', de: 'optimistisch', ar: 'متفائل', s: 'Ich bin {optimistisch}, dass ich die Stelle bekomme.', sa: 'أنا متفائل أنّي سأحصل على الوظيفة.' },
    { g: 4, t: 'x', de: 'qualifiziert', ar: 'مؤهَّل', s: 'Für die Stelle suchen wir {qualifiziertes} Personal.', sa: 'للوظيفة نبحث عن موظّفين مؤهَّلين.' },
    { g: 4, t: 'x', de: 'speziell', ar: 'خاصّ (متخصّص)', s: 'Für diese Arbeit braucht man {spezielles} Werkzeug.', sa: 'لهذا العمل يحتاج المرء إلى أدوات خاصّة.' },
    { g: 4, t: 'x', de: 'unfreundlich', ar: 'غير ودود', s: 'Die Verkäuferin war sehr {unfreundlich} zu mir.', sa: 'البائعة كانت غير ودودة معي على الإطلاق.' },

    // 5 Pannen am Arbeitsplatz – sich entschuldigen (Redemittel KB S. 53)
    { g: 5, t: 'n', de: 'die Absicht', pl: 'die Absichten', ar: 'القصد (النيّة)', s: 'Es war nicht meine {Absicht}, Sie zu stören.', sa: 'لم يكن قصدي أن أزعجك.' },
    { g: 5, t: 'w', de: 'aus Versehen', ar: 'عن طريق الخطأ (بدون قصد)', s: 'Ich habe {aus} Versehen deine Tasse genommen.', sa: 'أخذت فنجانك عن طريق الخطأ.' },
    { g: 5, t: 'v', de: 'sich irren', f: 'sich irren in + D., irrte sich, hat sich geirrt', ar: 'يخطئ (يكون مخطئًا)', s: 'Entschuldigung, ich habe mich in der Hausnummer {geirrt}.', sa: 'آسف، أخطأت في رقم البيت.', konj: { ich: 'irre', du: 'irrst', er: 'irrt', Sie: 'irren' } },
    { g: 5, t: 'v', de: 'verwechseln', f: 'verwechselte, hat verwechselt', ar: 'يخلط بين', s: 'Ich habe die beiden Termine {verwechselt}.', sa: 'خلطت بين الموعدين.', konj: { ich: 'verwechsle', du: 'verwechselst', er: 'verwechselt', Sie: 'verwechseln' } },
    { g: 5, t: 'v', de: 'verzeihen', f: 'er verzeiht, verzieh, hat verziehen', ar: 'يسامح', s: 'Kannst du mir noch einmal {verzeihen}?', sa: 'هل يمكنك أن تسامحني مرّة أخرى؟', konj: { ich: 'verzeihe', du: 'verzeihst', er: 'verzeiht', Sie: 'verzeihen' } },
    { g: 5, t: 'w', de: 'Entschuldigung! / Verzeihung!', ar: 'عفوًا! / معذرةً!' },
    { g: 5, t: 'w', de: 'Entschuldigen Sie bitte.', sg: 'entsch', ar: 'أعتذر منك من فضلك (بصيغة الاحترام).' },
    { g: 5, t: 'w', de: 'Das wollte ich nicht.', sg: 'absicht', ar: 'لم أقصد ذلك.' },
    { g: 5, t: 'w', de: 'Das war keine Absicht.', sg: 'absicht', ar: 'لم يكن ذلك مقصودًا.' },
    { g: 5, t: 'w', de: 'Das ist mir wirklich peinlich.', ar: 'هذا محرج لي حقًّا.' },
    { g: 5, t: 'w', de: 'Es tut mir schrecklich leid!', ar: 'أنا آسف جدًّا جدًّا!' },

    // 6 Redemittel: auf Entschuldigungen reagieren
    { g: 6, t: 'w', de: 'Schon gut.', sg: 'ok', ar: 'لا بأس.' },
    { g: 6, t: 'w', de: 'Kein Problem.', sg: 'ok', ar: 'لا مشكلة.' },
    { g: 6, t: 'w', de: 'Das macht doch nichts.', sg: 'ok', ar: 'هذا لا يهمّ أبدًا.' },
    { g: 6, t: 'w', de: 'Das ist doch nicht so schlimm.', sg: 'ok', ar: 'الأمر ليس سيّئًا إلى هذا الحدّ.' },
    { g: 6, t: 'w', de: 'Das kann doch jedem mal passieren.', ar: 'هذا يمكن أن يحدث لأيّ شخص.' },

    // 7 Redemittel: am Telefon nach einer Stelle fragen (Interessent/in und Firma)
    { g: 7, t: 'w', de: 'Ich rufe wegen Ihrer Anzeige an.', sg: 'anzeige', ar: 'أتّصل بخصوص إعلانكم.' },
    { g: 7, t: 'w', de: 'Ich habe Ihr Inserat gelesen.', sg: 'anzeige', ar: 'قرأت إعلانكم في الجريدة.' },
    { g: 7, t: 'w', de: 'Ich interessiere mich für die Stelle als Koch.', ar: 'أنا مهتمّ بوظيفة الطبّاخ.' },
    { g: 7, t: 'w', de: 'Ich habe gelesen, dass Sie einen Fahrer suchen.', ar: 'قرأت أنّكم تبحثون عن سائق.' },
    { g: 7, t: 'w', de: 'Ist das noch aktuell?', ar: 'هل هذا ما زال ساريًا؟' },
    { g: 7, t: 'w', de: 'Ich hätte da noch eine Frage zur Arbeitszeit.', ar: 'عندي سؤال آخر عن وقت العمل.' },
    { g: 7, t: 'w', de: 'Ich würde gern wissen, wie hoch der Stundenlohn ist.', ar: 'أودّ أن أعرف كم الأجر بالساعة.' },
    { g: 7, t: 'w', de: 'Können Sie mir auch sagen, wann ich anfangen kann?', ar: 'هل يمكنك أن تقول لي أيضًا متى يمكنني أن أبدأ؟' },
    { g: 7, t: 'w', de: 'Ja, die Stelle ist noch nicht besetzt.', ar: 'نعم، الوظيفة لم تُشغل بعد.' },
    { g: 7, t: 'w', de: 'Haben Sie denn schon in diesem Bereich gearbeitet?', ar: 'هل عملت إذن من قبل في هذا المجال؟' },
    { g: 7, t: 'w', de: 'Am besten vereinbaren wir einen Termin.', sg: 'termin', ar: 'الأفضل أن نحدّد موعدًا.' },
    { g: 7, t: 'w', de: 'Passt Ihnen Montag um 10 Uhr?', ar: 'هل يناسبك يوم الاثنين الساعة العاشرة؟' },
    { g: 7, t: 'w', de: 'Ich würde vorschlagen, Sie kommen persönlich bei uns vorbei.', sg: 'termin', ar: 'أقترح أن تمرّ علينا شخصيًّا.' },
    { g: 7, t: 'w', de: 'Schicken Sie uns doch bitte Ihre Bewerbungsunterlagen.', ar: 'أرسل لنا من فضلك مستندات التقديم الخاصّة بك.' },

    // 8 Werkzeuge und andere wichtige Wörter
    { g: 8, t: 'n', de: 'der Hammer', pl: 'die Hämmer', ar: 'المطرقة', s: 'Mit dem {Hammer} schlägt der Schreiner den Nagel in das Holz.', sa: 'بالمطرقة يدقّ النجّار المسمار في الخشب.' },
    { g: 8, t: 'n', de: 'das Metall', pl: 'die Metalle', ar: 'المعدن', s: 'Die Maschine ist aus {Metall} und sehr schwer.', sa: 'الآلة من المعدن وثقيلة جدًّا.' },
    { g: 8, t: 'n', de: 'die Bürste', pl: 'die Bürsten', ar: 'الفرشاة', s: 'Mit einer {Bürste} macht man die Schuhe sauber.', sa: 'بفرشاة ينظّف المرء الأحذية.' },
    { g: 8, t: 'n', de: 'die Schere', pl: 'die Scheren', ar: 'المقصّ', s: 'Mit der {Schere} schneidet die Friseurin die Haare.', sa: 'بالمقصّ تقصّ الحلّاقة الشعر.' },
    { g: 8, t: 'n', de: 'das Besteck', pl: 'die Bestecke', ar: 'أدوات المائدة (الشوك والسكاكين)', s: 'Messer, Gabel und Löffel – das {Besteck} liegt neben dem Teller.', sa: 'السكّين والشوكة والملعقة – أدوات المائدة بجانب الطبق.' },
    { g: 8, t: 'x', de: 'absolut', ar: 'تمامًا (مطلقًا)', s: 'Das ist {absolut} richtig.', sa: 'هذا صحيح تمامًا.' },
    { g: 8, t: 'w', de: 'im Augenblick', ar: 'في هذه اللحظة', s: 'Im {Augenblick} ist der Chef nicht da.', sa: 'في هذه اللحظة المدير غير موجود.' },
    { g: 8, t: 'n', de: 'der Faktor', pl: 'die Faktoren', ar: 'العامل (المؤثّر)', s: 'Das Gehalt ist ein wichtiger {Faktor} bei der Jobsuche.', sa: 'الراتب عامل مهمّ عند البحث عن عمل.' },
    { g: 8, t: 'x', de: 'gesamt', ar: 'كامل (إجماليّ)', s: 'Das {gesamte} Team war bei der Feier.', sa: 'الفريق كلّه كان في الاحتفال.' },
    { g: 8, t: 'x', de: 'möglichst', ar: 'قدر الإمكان', s: 'Bitte antworten Sie {möglichst} schnell.', sa: 'من فضلك أجب بأسرع ما يمكن.' },
    { g: 8, t: 'x', de: 'kürzlich', ar: 'مؤخّرًا', s: 'Ich habe {kürzlich} eine neue Stelle gefunden.', sa: 'وجدت مؤخّرًا وظيفة جديدة.' },
    { g: 8, t: 'x', de: 'sämtlich', ar: 'كلّ (جميع)', s: 'Bitte bringen Sie {sämtliche} Zeugnisse mit.', sa: 'من فضلك أحضر جميع الشهادات.' },
    { g: 8, t: 'x', de: 'jedoch', ar: 'لكنّ (غير أنّ)', s: 'Die Stelle ist interessant, {jedoch} ist der Lohn sehr niedrig.', sa: 'الوظيفة مثيرة للاهتمام، غير أنّ الأجر منخفض جدًّا.' },
    { g: 8, t: 'x', de: 'ursprünglich', ar: 'في الأصل', s: '{Ursprünglich} wollte ich Lehrer werden, aber dann habe ich Informatik studiert.', sa: 'في الأصل أردت أن أصبح معلّمًا، لكن بعد ذلك درست المعلوماتية.' },
    { g: 8, t: 'x', de: 'selbstverständlich', ar: 'بالطبع (بديهيّ)', s: 'Pünktlichkeit ist für mich {selbstverständlich}.', sa: 'الالتزام بالمواعيد بديهيّ بالنسبة لي.' },
    { g: 8, t: 'w', de: 'den Wecker stellen', ar: 'يضبط المنبّه', s: 'Ich habe den {Wecker} auf sechs Uhr gestellt.', sa: 'ضبطت المنبّه على الساعة السادسة.' },
    { g: 8, t: 'n', de: 'die Gaststätte', pl: 'die Gaststätten', ar: 'المطعم الشعبيّ (الحانة)', s: 'In der {Gaststätte} am Marktplatz kann man gut und billig essen.', sa: 'في المطعم الشعبيّ عند ساحة السوق يمكن الأكل بشكل جيد ورخيص.' },
    { g: 8, t: 'n', de: 'der Imbiss', pl: 'die Imbisse', ar: 'محلّ الوجبات السريعة', s: 'In der Mittagspause hole ich mir etwas am {Imbiss}.', sa: 'في استراحة الغداء أشتري شيئًا من محلّ الوجبات السريعة.' },
    { g: 8, t: 'n', de: 'die Verbindung', pl: 'die Verbindungen', ar: 'الاتّصال (الوصلة)', s: 'Die {Verbindung} ist schlecht, ich kann Sie kaum hören.', sa: 'الاتّصال سيّئ، لا أكاد أسمعك.' },
    { g: 8, t: 'n', de: 'das Vergnügen', f: 'nur Singular', ar: 'المتعة (السرور)', s: 'Es war mir ein {Vergnügen}, Sie kennenzulernen.', sa: 'كان من دواعي سروري أن أتعرّف عليك.' },
    { g: 8, t: 'n', de: 'die Partei', pl: 'die Parteien', ar: 'الحزب', s: 'Welche {Partei} hat die Wahl gewonnen?', sa: 'أيّ حزب فاز في الانتخابات؟' },
    { g: 8, t: 'n', de: 'die Öffentlichkeit', f: 'nur Singular', ar: 'الرأي العامّ (العلن)', s: 'Die Firma hat ihre neue App der {Öffentlichkeit} vorgestellt.', sa: 'الشركة قدّمت تطبيقها الجديد للرأي العامّ.' },
    { g: 8, t: 'v', de: 'vorziehen', f: 'vor|ziehen, zog vor, hat vorgezogen', ar: 'يفضّل', s: 'Ich {ziehe} einen festen Job einem Teilzeitjob {vor}.', sa: 'أفضّل وظيفة ثابتة على وظيفة بدوام جزئيّ.' },
    { g: 8, t: 'x', de: 'zahlreich', ar: 'عديد (كثير)', s: 'Auf die Anzeige kamen {zahlreiche} Bewerbungen.', sa: 'على الإعلان وصلت طلبات تقديم عديدة.' },
    { g: 8, t: 'n', de: 'der Zweck', pl: 'die Zwecke', ar: 'الغرض', s: 'Zu welchem {Zweck} brauchen Sie die Bescheinigung?', sa: 'لأيّ غرض تحتاج إلى الإفادة؟' },
    { g: 8, t: 'v', de: 'zweifeln', f: 'zweifeln an + D., zweifelte, hat gezweifelt', ar: 'يشكّ في', s: 'Ich {zweifle} nicht an deinen Fähigkeiten.', sa: 'لا أشكّ في قدراتك.', konj: { ich: 'zweifle', du: 'zweifelst', er: 'zweifelt', Sie: 'zweifeln' } }
  ],

  /* Redemittel „kurz und klar“ (KB S. 53): Frage → passende Antwort. k = Thema */
  dialog: [
    { k: 'entsch', q: 'Au! Sie stehen auf meinem Fuß!', qa: 'آي! أنت تقف على قدمي!', r: 'Oh, Entschuldigung! Das wollte ich nicht.', ra: 'أوه، آسف! لم أقصد ذلك.' },
    { k: 'entsch', q: 'Das ist meine Tasse, nicht deine!', qa: 'هذا فنجاني، ليس فنجانك!', r: 'Oh, das war keine Absicht. Ich habe sie verwechselt.', ra: 'أوه، لم يكن ذلك مقصودًا. خلطت بين الفنجانين.' },
    { k: 'entsch', q: 'Sie haben mir die falschen Unterlagen geschickt.', qa: 'أرسلت لي المستندات الخطأ.', r: 'Das ist mir wirklich peinlich. Ich schicke Ihnen sofort die richtigen.', ra: 'هذا محرج لي حقًّا. سأرسل لك الصحيحة فورًا.' },
    { k: 'entsch', q: 'Sie sind schon wieder eine halbe Stunde zu spät!', qa: 'تأخّرت مرّة أخرى نصف ساعة!', r: 'Es tut mir schrecklich leid! Mein Bus ist ausgefallen.', ra: 'أنا آسف جدًّا جدًّا! الحافلة لم تأتِ.' },
    { k: 'reakt', q: 'Entschuldigung, ich habe deinen Kuli kaputt gemacht.', qa: 'آسف، كسرت قلمك.', r: 'Das macht doch nichts. Ich habe noch einen.', ra: 'هذا لا يهمّ أبدًا. عندي واحد آخر.' },
    { k: 'reakt', q: 'Tut mir leid, ich habe Ihren Namen vergessen.', qa: 'آسف، نسيت اسمك.', r: 'Kein Problem. Ich heiße Nadia Saleh.', ra: 'لا مشكلة. اسمي نادية صالح.' },
    { k: 'reakt', q: 'Verzeihung, ich habe mich in der Tür geirrt.', qa: 'معذرةً، أخطأت في الباب.', r: 'Das kann doch jedem mal passieren. Das Büro von Herrn Weber ist nebenan.', ra: 'هذا يمكن أن يحدث لأيّ شخص. مكتب السيد فيبر بجانبه.' },
    { k: 'reakt', q: 'Oh nein, ich habe Kaffee auf den Tisch geschüttet!', qa: 'لا، سكبت القهوة على الطاولة!', r: 'Das ist doch nicht so schlimm. Ich hole ein Tuch.', ra: 'الأمر ليس سيّئًا إلى هذا الحدّ. سأُحضر منشفة.' },
    { k: 'stelle', q: 'Firma Nilbau, guten Tag. Was kann ich für Sie tun?', qa: 'شركة نيلباو، نهارك سعيد. ماذا يمكنني أن أفعل لك؟', r: 'Guten Tag, ich rufe wegen Ihrer Anzeige an. Ich interessiere mich für die Stelle als Fahrer.', ra: 'نهارك سعيد، أتّصل بخصوص إعلانكم. أنا مهتمّ بوظيفة السائق.' },
    { k: 'stelle', q: 'Ja, wir suchen noch einen Fahrer.', qa: 'نعم، ما زلنا نبحث عن سائق.', r: 'Ich würde gern wissen, wie die Arbeitszeiten sind.', ra: 'أودّ أن أعرف كيف هي ساعات العمل.' },
    { k: 'stelle', q: 'Ich habe gelesen, dass Sie eine Köchin suchen. Ist das noch aktuell?', qa: 'قرأت أنّكم تبحثون عن طبّاخة. هل هذا ما زال ساريًا؟', r: 'Ja, die Stelle ist noch nicht besetzt.', ra: 'نعم، الوظيفة لم تُشغل بعد.' },
    { k: 'stelle', q: 'Ich interessiere mich für die Stelle als Verkäufer.', qa: 'أنا مهتمّ بوظيفة البائع.', r: 'Haben Sie denn schon in diesem Bereich gearbeitet?', ra: 'هل عملت إذن من قبل في هذا المجال؟' },
    { k: 'stelle', q: 'Ich würde mich gern persönlich vorstellen.', qa: 'أودّ أن أقدّم نفسي شخصيًّا.', r: 'Gern. Am besten vereinbaren wir einen Termin. Passt Ihnen Montag um 10 Uhr?', ra: 'بكل سرور. الأفضل أن نحدّد موعدًا. هل يناسبك يوم الاثنين الساعة العاشرة؟' },
    { k: 'stelle', q: 'Was soll ich Ihnen schicken?', qa: 'ماذا يجب أن أرسل لكم؟', r: 'Schicken Sie uns doch bitte Ihren Lebenslauf und Ihre Zeugnisse.', ra: 'أرسل لنا من فضلك سيرتك الذاتية وشهاداتك.' },
    { k: 'konj2', q: 'Kommst du mit ins Kino?', qa: 'هل تأتي معنا إلى السينما؟', r: 'Wenn ich nicht so lange arbeiten müsste, würde ich gern mitkommen.', ra: 'لو لم أكن مضطرًّا للعمل لوقت طويل هكذا، لأتيت معكم بكل سرور.' },
    { k: 'konj2', q: 'Möchtest du noch einen Kaffee?', qa: 'هل تريد فنجان قهوة آخر؟', r: 'Ich würde noch einen trinken, wenn ich Zeit hätte.', ra: 'كنت سأشرب واحدًا آخر لو كان عندي وقت.' },
    { k: 'konj2', q: 'Was würdest du machen, wenn du Chef wärst?', qa: 'ماذا كنت ستفعل لو كنت المدير؟', r: 'Ich würde allen Mitarbeitern mehr Urlaub geben.', ra: 'كنت سأعطي كل الموظّفين إجازة أكثر.' },
    { k: 'pron', q: 'Wartest du auf eine Antwort von der Firma?', qa: 'هل تنتظر ردًّا من الشركة؟', r: 'Ja, ich warte schon seit zwei Wochen darauf.', ra: 'نعم، أنتظره منذ أسبوعين.' },
    { k: 'pron', q: 'Mit wem kann ich über das Gehalt sprechen?', qa: 'مع من يمكنني أن أتحدّث عن الراتب؟', r: 'Rufen Sie den Personalchef an. Mit ihm können Sie darüber sprechen.', ra: 'اتّصل بمدير شؤون الموظّفين. معه يمكنك أن تتحدّث عن ذلك.' },
    { k: 'pron', q: 'Kann jeder am Bewerbungstraining teilnehmen?', qa: 'هل يمكن لأيّ شخص أن يشارك في تدريب التقديم؟', r: 'Ja, daran kann jeder teilnehmen.', ra: 'نعم، يمكن لأيّ شخص أن يشارك فيه.' }
  ],
  dialogThemen: {
    entsch: ['sich entschuldigen', 'الاعتذار'],
    reakt: ['auf Entschuldigungen reagieren', 'الردّ على الاعتذار'],
    stelle: ['am Telefon nach einer Stelle fragen', 'السؤال عن وظيفة بالهاتف'],
    konj2: ['Wünsche und irreale Bedingungen (Konjunktiv II)', 'الأمنيات والشروط غير الواقعية (Konjunktiv II)'],
    pron: ['Pronomen und Pronominaladverbien (darauf, mit ihm …)', 'الضمائر وظروف الضمير (darauf، mit ihm …)']
  },

  /* Rollenspiele: Sie spielen B. d = zwei Sätze, die an dieser Stelle NICHT passen */
  gespraeche: [
    {
      titel: 'Anruf wegen einer Anzeige', titelAr: 'مكالمة بخصوص إعلان', a: 'Frau Schulz (Firma)', b: 'Sie',
      sit: 'Sie haben in der Zeitung ein Inserat gelesen: Ein Restaurant sucht einen Koch oder eine Köchin. Sie rufen an und fragen nach der Stelle.', sitAr: 'قرأت في الجريدة إعلانًا: مطعم يبحث عن طبّاخ أو طبّاخة. تتّصل وتسأل عن الوظيفة.',
      zeilen: [
        { p: 'a', de: 'Restaurant Lindenhof, Schulz, guten Tag.', ar: 'مطعم ليندنهوف، شولتس، نهارك سعيد.' },
        { p: 'b', de: 'Guten Tag, mein Name ist Hassan. Ich rufe wegen Ihrer Anzeige an. Ist die Stelle als Koch noch aktuell?', ar: 'نهارك سعيد، اسمي حسن. أتّصل بخصوص إعلانكم. هل وظيفة الطبّاخ ما زالت متاحة؟', d: ['Guten Tag, das macht doch nichts.', 'Guten Tag, ich habe mich in der Tür geirrt.'] },
        { p: 'a', de: 'Ja, die Stelle ist noch nicht besetzt. Haben Sie denn schon in diesem Bereich gearbeitet?', ar: 'نعم، الوظيفة لم تُشغل بعد. هل عملت إذن من قبل في هذا المجال؟' },
        { p: 'b', de: 'Ja, ich habe fünf Jahre in einem Hotel in Hurghada gekocht. Außerdem habe ich eine Ausbildung als Koch gemacht.', ar: 'نعم، طبخت خمس سنوات في فندق في الغردقة. بالإضافة إلى ذلك أنهيت تدريبًا مهنيًّا كطبّاخ.', d: ['Ja, das ist doch nicht so schlimm.', 'Ja, der Richter hat das Urteil gesprochen.'] },
        { p: 'a', de: 'Das klingt gut. Haben Sie noch Fragen?', ar: 'هذا يبدو جيدًا. هل عندك أسئلة أخرى؟' },
        { p: 'b', de: 'Ich hätte da noch eine Frage zur Arbeitszeit. Muss ich auch am Wochenende arbeiten?', ar: 'عندي سؤال آخر عن وقت العمل. هل يجب أن أعمل أيضًا في نهاية الأسبوع؟', d: ['Es tut mir schrecklich leid!', 'Ich habe den Wecker gestellt.'] },
        { p: 'a', de: 'Ja, jedes zweite Wochenende. Dafür haben Sie dann zwei Tage in der Woche frei.', ar: 'نعم، كل نهاية أسبوع ثانية. وفي المقابل يكون عندك يومان عطلة في الأسبوع.' },
        { p: 'b', de: 'Das ist in Ordnung. Ich würde gern wissen, wie hoch der Stundenlohn ist.', ar: 'هذا مقبول. أودّ أن أعرف كم الأجر بالساعة.', d: ['Das ist in Ordnung. Das wollte ich nicht.', 'Das ist in Ordnung. Der Hammer ist aus Metall.'] },
        { p: 'a', de: '15 Euro pro Stunde. Am besten vereinbaren wir einen Termin. Passt Ihnen Donnerstag um 14 Uhr?', ar: '15 يورو في الساعة. الأفضل أن نحدّد موعدًا. هل يناسبك يوم الخميس الساعة الثانية؟' },
        { p: 'b', de: 'Ja, das passt mir gut. Soll ich meine Bewerbungsunterlagen mitbringen?', ar: 'نعم، هذا يناسبني جيدًا. هل يجب أن أُحضر مستندات التقديم معي؟', d: ['Ja, das kann doch jedem mal passieren.', 'Ja, ich zweifle an Ihren Fähigkeiten.'] }
      ]
    },
    {
      titel: 'Ein Missgeschick im Büro', titelAr: 'حادث صغير في المكتب', a: 'Kollegin Frau Becker', b: 'Sie',
      sit: 'Sie haben aus Versehen Kaffee auf die Unterlagen Ihrer Kollegin geschüttet. Sie entschuldigen sich und bieten Hilfe an.', sitAr: 'سكبت القهوة عن طريق الخطأ على مستندات زميلتك. تعتذر وتعرض المساعدة.',
      zeilen: [
        { p: 'a', de: 'Oh nein! Mein Bericht! Da ist ja überall Kaffee!', ar: 'لا! تقريري! القهوة في كل مكان!' },
        { p: 'b', de: 'Oh, Entschuldigung! Das wollte ich nicht. Das ist mir wirklich peinlich.', ar: 'أوه، آسف! لم أقصد ذلك. هذا محرج لي حقًّا.', d: ['Oh, kein Problem! Das macht doch nichts.', 'Oh, ich rufe wegen Ihrer Anzeige an.'] },
        { p: 'a', de: 'Den Bericht brauche ich aber in einer Stunde für die Besprechung.', ar: 'لكنّي أحتاج التقرير بعد ساعة للاجتماع.' },
        { p: 'b', de: 'Es tut mir schrecklich leid! Haben Sie die Datei noch auf dem Rechner? Dann drucke ich ihn sofort neu aus.', ar: 'أنا آسف جدًّا جدًّا! هل ما زال الملفّ على الحاسوب؟ إذن سأطبعه من جديد فورًا.', d: ['Schon gut. Das kann doch jedem mal passieren.', 'Haben Sie denn schon in diesem Bereich gearbeitet?'] },
        { p: 'a', de: 'Ja, die Datei habe ich noch. Na gut, das ist doch nicht so schlimm.', ar: 'نعم، الملفّ ما زال عندي. حسنًا، الأمر ليس سيّئًا إلى هذا الحدّ.' },
        { p: 'b', de: 'Danke, dass Sie so verständnisvoll sind. Ich mache auch den Tisch sauber.', ar: 'شكرًا لأنّك متفهّمة جدًّا. سأنظّف الطاولة أيضًا.', d: ['Danke, der Stundenlohn ist 15 Euro.', 'Danke, die Stelle ist noch nicht besetzt.'] },
        { p: 'a', de: 'Das ist nett. Die Tücher liegen in der Küche.', ar: 'هذا لطيف. المناديل في المطبخ.' },
        { p: 'b', de: 'Ich hole sie sofort. Darf ich Sie als Entschuldigung zu einem Kaffee einladen – diesmal in der Tasse?', ar: 'سأُحضرها فورًا. هل يمكنني أن أدعوك كاعتذار إلى فنجان قهوة – هذه المرّة في الفنجان؟', d: ['Ich hole sie sofort. Ich habe Ihr Inserat gelesen.', 'Ich hole sie sofort. Das Urteil war gerecht.'] },
        { p: 'a', de: 'Gern! Das kann doch jedem mal passieren.', ar: 'بكل سرور! هذا يمكن أن يحدث لأيّ شخص.' }
      ]
    },
    {
      titel: 'Im Vorstellungsgespräch', titelAr: 'في مقابلة العمل', a: 'Herr Krämer (Personalchef)', b: 'Sie',
      sit: 'Sie haben ein Vorstellungsgespräch bei einer Firma für Elektrotechnik. Der Personalchef stellt Ihnen Fragen. Sie möchten einen guten Eindruck machen.', sitAr: 'عندك مقابلة عمل في شركة للهندسة الكهربائية. مدير شؤون الموظّفين يطرح عليك أسئلة. تريد أن تترك انطباعًا جيدًا.',
      zeilen: [
        { p: 'a', de: 'Guten Tag, nehmen Sie bitte Platz. Erzählen Sie doch kurz etwas über sich.', ar: 'نهارك سعيد، تفضّل بالجلوس. احكِ لنا باختصار شيئًا عن نفسك.' },
        { p: 'b', de: 'Gern. Ich bin Elektroingenieur und habe in Kairo studiert. Seit zwei Jahren lebe ich in Deutschland.', ar: 'بكل سرور. أنا مهندس كهرباء ودرست في القاهرة. منذ سنتين أعيش في ألمانيا.', d: ['Gern. Das macht doch nichts.', 'Gern. Ich habe die Termine verwechselt.'] },
        { p: 'a', de: 'Warum glauben Sie, dass Sie sich für diese Stelle eignen?', ar: 'لماذا تعتقد أنّك مناسب لهذه الوظيفة؟' },
        { p: 'b', de: 'Ich arbeite sehr exakt und bin kommunikativ. Außerdem habe ich schon mit solchen Anlagen gearbeitet.', ar: 'أعمل بدقّة كبيرة وأحبّ التواصل. بالإضافة إلى ذلك عملت من قبل بأجهزة مثل هذه.', d: ['Ich bin zornig und aggressiv.', 'Ich habe kürzlich den Wecker gestellt.'] },
        { p: 'a', de: 'Wie gut ist Ihr Deutsch? Ein Teil der Arbeit ist Kundenkontakt.', ar: 'ما مستوى لغتك الألمانية؟ جزء من العمل تواصل مع الزبائن.' },
        { p: 'b', de: 'Ich habe die B1-Prüfung bestanden. Im Moment mache ich eine Fortbildung, damit ich noch besser werde.', ar: 'نجحت في امتحان B1. في الوقت الحالي آخذ دورة تدريبية لكي أتحسّن أكثر.', d: ['Das ist mir wirklich peinlich.', 'Ich habe Ihr Inserat gelesen.'] },
        { p: 'a', de: 'Sehr gut. Haben Sie noch Fragen an uns?', ar: 'جيد جدًّا. هل عندك أسئلة لنا؟' },
        { p: 'b', de: 'Ja, ich würde gern wissen, ob die Arbeitszeiten geregelt sind oder ob man auch nachts arbeiten muss.', ar: 'نعم، أودّ أن أعرف إن كانت ساعات العمل منتظمة أم يجب العمل ليلًا أيضًا.', d: ['Ja, die Stelle ist noch nicht besetzt.', 'Ja, Entschuldigen Sie bitte.'] },
        { p: 'a', de: 'Die Arbeitszeiten sind von 7 bis 16 Uhr, ohne Nachtarbeit. Sie hören nächste Woche von uns.', ar: 'ساعات العمل من 7 إلى 16، بدون عمل ليليّ. ستسمع منّا الأسبوع القادم.' },
        { p: 'b', de: 'Vielen Dank für das Gespräch. Ich würde mich sehr freuen, wenn ich bei Ihnen arbeiten könnte.', ar: 'شكرًا جزيلًا على المقابلة. سأكون سعيدًا جدًّا لو استطعت أن أعمل عندكم.', d: ['Vielen Dank. Das war keine Absicht.', 'Vielen Dank. Der Briefträger kommt morgen.'] }
      ]
    },
    {
      titel: 'Sie arbeiten in der Firma', titelAr: 'أنت تعمل في الشركة', a: 'Herr Ali (Interessent)', b: 'Sie',
      sit: 'Sie arbeiten im Büro einer Bäckerei. Ihre Firma sucht eine Aushilfe für den Verkauf (Teilzeit, 12 Euro pro Stunde). Ein Interessent ruft an. Sie beantworten seine Fragen.', sitAr: 'تعمل في مكتب مخبز. شركتك تبحث عن مساعد للبيع (دوام جزئيّ، 12 يورو في الساعة). شخص مهتمّ يتّصل. تجيب عن أسئلته.',
      zeilen: [
        { p: 'b', de: 'Bäckerei Sonnenkorn, guten Morgen. Was kann ich für Sie tun?', ar: 'مخبز زونّنكورن، صباح الخير. ماذا يمكنني أن أفعل لك؟', d: ['Bäckerei Sonnenkorn, das war keine Absicht.', 'Bäckerei Sonnenkorn, ich habe mich geirrt.'] },
        { p: 'a', de: 'Guten Morgen, ich habe Ihr Inserat gelesen. Sie suchen eine Aushilfe für den Verkauf. Ist das noch aktuell?', ar: 'صباح الخير، قرأت إعلانكم. تبحثون عن مساعد للبيع. هل هذا ما زال ساريًا؟' },
        { p: 'b', de: 'Ja, die Stelle ist noch nicht besetzt. Haben Sie denn schon in diesem Bereich gearbeitet?', ar: 'نعم، الوظيفة لم تُشغل بعد. هل عملت إذن من قبل في هذا المجال؟', d: ['Ja, es tut mir schrecklich leid.', 'Ja, ich interessiere mich für die Stelle.'] },
        { p: 'a', de: 'Ja, ich habe in Ägypten im Geschäft meines Vaters verkauft. Wie viele Stunden pro Woche sind es?', ar: 'نعم، بعت في مصر في محلّ أبي. كم ساعة في الأسبوع؟' },
        { p: 'b', de: 'Es ist ein Teilzeitjob mit 20 Stunden pro Woche, meistens morgens von 6 bis 10 Uhr.', ar: 'إنّها وظيفة بدوام جزئيّ 20 ساعة في الأسبوع، غالبًا صباحًا من 6 إلى 10.', d: ['Das ist doch nicht so schlimm.', 'Ich habe kürzlich eine Fortbildung gemacht.'] },
        { p: 'a', de: 'Das ist früh, aber das ist kein Problem für mich. Können Sie mir auch sagen, wie hoch der Stundenlohn ist?', ar: 'هذا مبكّر، لكنّه ليس مشكلة بالنسبة لي. هل يمكنك أن تقول لي أيضًا كم الأجر بالساعة؟' },
        { p: 'b', de: 'Der Stundenlohn beträgt 12 Euro. Am Wochenende bekommen Sie etwas mehr.', ar: 'الأجر بالساعة 12 يورو. في نهاية الأسبوع تحصل على أكثر قليلًا.', d: ['Das wollte ich nicht.', 'Ich zweifle an Ihren Fähigkeiten.'] },
        { p: 'a', de: 'Gut. Wie geht es jetzt weiter?', ar: 'جيد. ما الخطوة التالية الآن؟' },
        { p: 'b', de: 'Ich würde vorschlagen, Sie kommen persönlich bei uns vorbei. Passt Ihnen Mittwoch um 11 Uhr?', ar: 'أقترح أن تمرّ علينا شخصيًّا. هل يناسبك يوم الأربعاء الساعة الحادية عشرة؟', d: ['Ich rufe wegen Ihrer Anzeige an.', 'Entschuldigung, das ist mir peinlich.'] },
        { p: 'a', de: 'Ja, sehr gern. Vielen Dank und bis Mittwoch!', ar: 'نعم، بكل سرور. شكرًا جزيلًا وإلى اللقاء يوم الأربعاء!' }
      ]
    },
    {
      titel: 'Termine verwechselt', titelAr: 'خلط بين المواعيد', a: 'Kollege Jonas', b: 'Sie',
      sit: 'Ihr Kollege Jonas hat zwei Termine verwechselt. Deshalb mussten Sie eine Stunde lang allein mit einem Kunden sprechen. Er entschuldigt sich. Sie reagieren freundlich.', sitAr: 'زميلك يوناس خلط بين موعدين. لذلك اضطررت أن تتحدّث وحدك مع زبون لمدّة ساعة. يعتذر. تردّ بلطف.',
      zeilen: [
        { p: 'a', de: 'Du, es tut mir schrecklich leid! Ich habe die Termine verwechselt.', ar: 'اسمع، أنا آسف جدًّا جدًّا! خلطت بين المواعيد.' },
        { p: 'b', de: 'Schon gut, Jonas. Das kann doch jedem mal passieren.', ar: 'لا بأس يا يوناس. هذا يمكن أن يحدث لأيّ شخص.', d: ['Schon gut. Ich rufe wegen Ihrer Anzeige an.', 'Schon gut. Ich interessiere mich für die Stelle.'] },
        { p: 'a', de: 'Aber du musstest eine Stunde allein mit Herrn Brandt sprechen. Das war bestimmt anstrengend.', ar: 'لكنّك اضطررت أن تتحدّث ساعة وحدك مع السيد برانت. كان ذلك متعبًا بالتأكيد.' },
        { p: 'b', de: 'Ein bisschen schon, weil er sehr viele Fragen hatte. Trotzdem war das Gespräch gut.', ar: 'قليلًا نعم، لأنّه كان عنده أسئلة كثيرة جدًّا. ومع ذلك كانت المحادثة جيدة.', d: ['Ein bisschen. Der Stundenlohn beträgt 12 Euro.', 'Ein bisschen. Ist das noch aktuell?'] },
        { p: 'a', de: 'Das ist mir wirklich peinlich. Kann ich das irgendwie wiedergutmachen?', ar: 'هذا محرج لي حقًّا. هل يمكنني تعويض ذلك بطريقة ما؟' },
        { p: 'b', de: 'Das macht doch nichts. Aber du könntest mir morgen beim Bericht helfen, damit wir schneller fertig werden.', ar: 'هذا لا يهمّ أبدًا. لكن يمكنك أن تساعدني غدًا في التقرير، لكي ننتهي أسرع.', d: ['Das macht nichts. Passt Ihnen Montag um 10 Uhr?', 'Das macht nichts. Ich habe Ihr Inserat gelesen.'] },
        { p: 'a', de: 'Natürlich, sehr gern! Und ich trage meine Termine ab jetzt sofort in den Kalender ein.', ar: 'طبعًا، بكل سرور! ومن الآن سأسجّل مواعيدي في التقويم فورًا.' },
        { p: 'b', de: 'Gute Idee. Wenn ich du wäre, würde ich mir auch eine Erinnerung auf dem Handy einstellen.', ar: 'فكرة جيدة. لو كنت مكانك، لضبطت أيضًا تذكيرًا على الهاتف.', d: ['Gute Idee. Die Stelle ist noch nicht besetzt.', 'Gute Idee. Das war keine Absicht.'] },
        { p: 'a', de: 'Das mache ich. Danke, dass du so locker bist!', ar: 'سأفعل ذلك. شكرًا لأنّك متسامح هكذا!' }
      ]
    }
  ],

  /* Sprechkarten (DTZ / Goethe B1): Frage → Musterantwort auf B1-Niveau */
  fragen: [
    { stich: 'Beruf?', q: 'Was sind Sie von Beruf und was machen Sie genau?', qa: 'ما مهنتك وماذا تفعل بالضبط؟', a: 'Ich bin Elektroingenieur. Ich beschäftige mich vor allem mit der Planung von Anlagen.', aa: 'أنا مهندس كهرباء. أنشغل قبل كل شيء بالتخطيط للمنشآت.' },
    { stich: 'Traumjob?', q: 'Was wäre Ihr Traumjob?', qa: 'ما هي وظيفة أحلامك؟', a: 'Wenn ich noch einmal wählen könnte, würde ich Ärztin werden, weil ich gern Menschen helfe.', aa: 'لو استطعت أن أختار مرّة أخرى، لأصبحت طبيبة، لأنّي أحبّ مساعدة الناس.' },
    { stich: 'Wichtig im Job?', q: 'Was ist Ihnen bei der Arbeit wichtig?', qa: 'ما المهمّ بالنسبة لك في العمل؟', a: 'Mir sind nette Kollegen wichtig. Außerdem möchte ich geregelte Arbeitszeiten haben.', aa: 'الزملاء اللطفاء مهمّون بالنسبة لي. بالإضافة إلى ذلك أريد ساعات عمل منتظمة.' },
    { stich: 'Stellensuche?', q: 'Wie sucht man in Ihrem Heimatland eine Stelle?', qa: 'كيف يبحث الناس عن وظيفة في بلدك؟', a: 'In Ägypten findet man viele Stellen über Freunde und Familie, während man in Deutschland meistens Inserate liest.', aa: 'في مصر يجد الناس وظائف كثيرة عن طريق الأصدقاء والعائلة، بينما في ألمانيا يقرؤون غالبًا الإعلانات.' },
    { stich: 'Bewerbung?', q: 'Was gehört zu einer Bewerbung in Deutschland?', qa: 'ماذا يتضمّن طلب التقديم في ألمانيا؟', a: 'Man braucht ein Anschreiben, einen Lebenslauf und Zeugnisse. Es kommt darauf an, dass alles ordentlich ist.', aa: 'يحتاج المرء إلى خطاب تقديم وسيرة ذاتية وشهادات. المهمّ أن يكون كل شيء مرتّبًا.' },
    { stich: 'Vorstellungsgespräch?', q: 'Wie bereiten Sie sich auf ein Vorstellungsgespräch vor?', qa: 'كيف تستعدّ لمقابلة عمل؟', a: 'Ich informiere mich über die Firma und übe die Antworten, damit ich einen guten Eindruck mache.', aa: 'أجمع معلومات عن الشركة وأتدرّب على الإجابات، لكي أترك انطباعًا جيدًا.' },
    { stich: 'Eigenschaften?', q: 'Welche Eigenschaften hat ein guter Kollege?', qa: 'ما صفات الزميل الجيد؟', a: 'Ein guter Kollege ist offen und hilfsbereit. Außerdem hat er Geduld, wenn jemand einen Fehler macht.', aa: 'الزميل الجيد منفتح ومستعدّ للمساعدة. بالإضافة إلى ذلك عنده صبر عندما يخطئ أحد.' },
    { stich: 'Fehler?', q: 'Haben Sie bei der Arbeit schon einmal einen Fehler gemacht?', qa: 'هل أخطأت في العمل من قبل؟', a: 'Ja, ich habe einmal zwei Kunden verwechselt. Das war mir sehr peinlich, aber mein Chef hat mir verziehen.', aa: 'نعم، خلطت مرّة بين زبونين. كان ذلك محرجًا جدًّا لي، لكنّ مديري سامحني.' },
    { stich: 'Entschuldigen?', q: 'Wie entschuldigen Sie sich, wenn Sie zu spät kommen?', qa: 'كيف تعتذر عندما تتأخّر؟', a: 'Ich sage: „Entschuldigen Sie bitte, das war keine Absicht.“ Dann erkläre ich, was passiert ist.', aa: 'أقول: «أعتذر من فضلك، لم يكن ذلك مقصودًا.» ثمّ أشرح ما حدث.' },
    { stich: 'Wenn ich Chef wäre …', q: 'Was würden Sie ändern, wenn Sie Chef wären?', qa: 'ماذا كنت ستغيّر لو كنت المدير؟', a: 'Wenn ich Chef wäre, würde ich mehr Fortbildungen anbieten, damit alle Mitarbeiter etwas Neues lernen.', aa: 'لو كنت المدير، لقدّمت دورات تدريبية أكثر، لكي يتعلّم كل الموظّفين شيئًا جديدًا.' },
    { stich: 'Teilzeit?', q: 'Würden Sie lieber Teilzeit oder Vollzeit arbeiten?', qa: 'هل تفضّل العمل بدوام جزئيّ أم كامل؟', a: 'Ich ziehe Vollzeit vor, weil das Einkommen höher ist. Trotzdem wäre Teilzeit mit kleinen Kindern praktisch.', aa: 'أفضّل الدوام الكامل، لأنّ الدخل أعلى. ومع ذلك سيكون الدوام الجزئيّ عمليًّا مع أطفال صغار.' },
    { stich: 'Branche?', q: 'In welcher Branche möchten Sie arbeiten?', qa: 'في أيّ قطاع تريد أن تعمل؟', a: 'Ich möchte in der IT-Branche arbeiten, da es dort viele Stellen gibt und man gut verdient.', aa: 'أريد أن أعمل في قطاع تكنولوجيا المعلومات، لأنّ هناك وظائف كثيرة ويكسب المرء جيدًا.' },
    { stich: 'Arbeit in Ägypten?', q: 'Wie ist die Arbeitswelt in Ägypten im Vergleich zu Deutschland?', qa: 'كيف هو عالم العمل في مصر مقارنة بألمانيا؟', a: 'In Ägypten arbeiten viele Menschen länger, jedoch ist die Atmosphäre oft lockerer als in Deutschland.', aa: 'في مصر يعمل كثير من الناس لوقت أطول، غير أنّ الجوّ غالبًا أكثر راحة منه في ألمانيا.' },
    { stich: 'Fortbildung?', q: 'Haben Sie schon einmal eine Fortbildung gemacht?', qa: 'هل أخذت دورة تدريبية من قبل؟', a: 'Ja, letztes Jahr habe ich einen Computerkurs gemacht, um meine Chancen auf dem Arbeitsmarkt zu verbessern.', aa: 'نعم، السنة الماضية أخذت دورة كمبيوتر، لكي أحسّن فرصي في سوق العمل.' },
    { stich: 'Reaktion?', q: 'Ein Kollege entschuldigt sich, weil er Ihre Tasse kaputt gemacht hat. Was sagen Sie?', qa: 'زميل يعتذر لأنّه كسر فنجانك. ماذا تقول؟', a: 'Ich sage: „Das macht doch nichts. Das kann doch jedem mal passieren.“', aa: 'أقول: «هذا لا يهمّ أبدًا. هذا يمكن أن يحدث لأيّ شخص.»' }
  ],

  /* Situationen für die Kapitelprüfung */
  sit: [
    { a: 'Entschuldigen Sie bitte.', d: ['Kein Problem.', 'Ist das noch aktuell?', 'Passt Ihnen Montag um 10 Uhr?'], s: 'Im Bus haben Sie eine fremde ältere Dame aus Versehen gestoßen. Sie entschuldigen sich höflich.', sa: 'في الحافلة دفعت سيدة مسنّة غريبة عن طريق الخطأ. تعتذر بأدب.' },
    { a: 'Das war keine Absicht.', d: ['Schon gut.', 'Ich habe Ihr Inserat gelesen.', 'Am besten vereinbaren wir einen Termin.'], s: 'Sie haben die Tasse einer Kollegin genommen. Sie sagen, dass Sie das nicht mit Absicht gemacht haben.', sa: 'أخذت فنجان زميلة. تقول إنّك لم تفعل ذلك عن قصد.' },
    { a: 'Das ist mir wirklich peinlich.', d: ['Das macht doch nichts.', 'Ja, die Stelle ist noch nicht besetzt.', 'Ist das noch aktuell?'], s: 'Sie haben auf der Feier den Namen Ihrer Chefin vergessen. Sie schämen sich sehr.', sa: 'في الحفلة نسيت اسم مديرتك. تشعر بالخجل الشديد.' },
    { a: 'Es tut mir schrecklich leid!', d: ['Kein Problem.', 'Ich rufe wegen Ihrer Anzeige an.', 'Passt Ihnen Montag um 10 Uhr?'], s: 'Sie haben das Fahrrad Ihres Nachbarn geliehen und es ist kaputtgegangen. Sie entschuldigen sich sehr stark.', sa: 'استعرت درّاجة جارك وتعطّلت. تعتذر بشدّة.' },
    { a: 'Kein Problem.', d: ['Das ist mir wirklich peinlich.', 'Ich habe Ihr Inserat gelesen.', 'Entschuldigen Sie bitte.'], s: 'Ein Kollege entschuldigt sich, weil er fünf Minuten zu spät zur Besprechung kommt. Für Sie ist das okay.', sa: 'زميل يعتذر لأنّه تأخّر خمس دقائق عن الاجتماع. هذا مقبول بالنسبة لك.' },
    { a: 'Das kann doch jedem mal passieren.', d: ['Es tut mir schrecklich leid!', 'Das war keine Absicht.', 'Ich rufe wegen Ihrer Anzeige an.'], s: 'Eine neue Kollegin hat sich im Büro in der Tür geirrt. Sie sagen ihr, dass das ganz normal ist.', sa: 'زميلة جديدة أخطأت في باب المكتب. تقول لها إنّ هذا عاديّ تمامًا.' },
    { a: 'Ich rufe wegen Ihrer Anzeige an.', d: ['Entschuldigen Sie bitte.', 'Ja, die Stelle ist noch nicht besetzt.', 'Das kann doch jedem mal passieren.'], s: 'Sie haben im Internet eine Stellenanzeige gesehen und rufen bei der Firma an. Wie beginnen Sie?', sa: 'رأيت إعلان وظيفة على الإنترنت وتتّصل بالشركة. كيف تبدأ؟' },
    { a: 'Ich interessiere mich für die Stelle als Koch.', d: ['Haben Sie denn schon in diesem Bereich gearbeitet?', 'Das macht doch nichts.', 'Es tut mir schrecklich leid!'], s: 'Am Telefon sagen Sie, welche Stelle Sie möchten: Sie wollen in der Küche arbeiten.', sa: 'بالهاتف تقول أيّ وظيفة تريد: تريد أن تعمل في المطبخ.' },
    { a: 'Ist das noch aktuell?', d: ['Ja, die Stelle ist noch nicht besetzt.', 'Schon gut.', 'Das wollte ich nicht.'], s: 'Die Anzeige ist schon drei Wochen alt. Sie fragen, ob die Firma noch jemanden sucht.', sa: 'الإعلان عمره ثلاثة أسابيع. تسأل إن كانت الشركة ما زالت تبحث عن أحد.' },
    { a: 'Ich würde gern wissen, wie hoch der Stundenlohn ist.', d: ['Schicken Sie uns doch bitte Ihre Bewerbungsunterlagen.', 'Das ist mir wirklich peinlich.', 'Kein Problem.'], s: 'Sie möchten höflich fragen, wie viel Geld Sie pro Stunde verdienen.', sa: 'تريد أن تسأل بأدب كم من المال ستكسب في الساعة.' },
    { a: 'Können Sie mir auch sagen, wann ich anfangen kann?', d: ['Haben Sie denn schon in diesem Bereich gearbeitet?', 'Das war keine Absicht.', 'Das macht doch nichts.'], s: 'Sie möchten wissen, ab wann die Arbeit beginnt.', sa: 'تريد أن تعرف متى يبدأ العمل.' },
    { a: 'Ja, die Stelle ist noch nicht besetzt.', d: ['Ich rufe wegen Ihrer Anzeige an.', 'Das ist mir wirklich peinlich.', 'Ist das noch aktuell?'], s: 'Sie arbeiten in der Firma. Ein Anrufer fragt, ob Sie noch jemanden suchen. Das ist so.', sa: 'تعمل في الشركة. متّصل يسأل إن كنتم ما زلتم تبحثون عن أحد. هذا صحيح.' },
    { a: 'Haben Sie denn schon in diesem Bereich gearbeitet?', d: ['Ich interessiere mich für die Stelle als Koch.', 'Es tut mir schrecklich leid!', 'Kein Problem.'], s: 'Sie arbeiten in der Firma und möchten wissen, ob der Anrufer schon Erfahrung hat.', sa: 'تعمل في الشركة وتريد أن تعرف إن كان المتّصل عنده خبرة.' },
    { a: 'Passt Ihnen Montag um 10 Uhr?', d: ['Ich habe Ihr Inserat gelesen.', 'Das kann doch jedem mal passieren.', 'Das wollte ich nicht.'], s: 'Sie möchten den Bewerber zum Gespräch einladen und schlagen einen Tag und eine Uhrzeit vor.', sa: 'تريد أن تدعو المتقدّم للمقابلة وتقترح يومًا وساعة.' },
    { a: 'Schicken Sie uns doch bitte Ihre Bewerbungsunterlagen.', d: ['Ich hätte da noch eine Frage zur Arbeitszeit.', 'Schon gut.', 'Das ist mir wirklich peinlich.'], s: 'Sie arbeiten in der Firma. Sie möchten zuerst Lebenslauf und Zeugnisse des Anrufers sehen.', sa: 'تعمل في الشركة. تريد أولًا أن ترى السيرة الذاتية والشهادات الخاصّة بالمتّصل.' },
    { a: 'Ich hätte da noch eine Frage zur Arbeitszeit.', d: ['Ja, die Stelle ist noch nicht besetzt.', 'Das macht doch nichts.', 'Entschuldigen Sie bitte.'], s: 'Am Ende des Telefonats möchten Sie noch wissen, wann Sie arbeiten müssen.', sa: 'في نهاية المكالمة تريد أيضًا أن تعرف متى يجب أن تعمل.' }
  ],

  /* Lückentexte für die Kapitelprüfung */
  texte: [
    {
      titel: 'Eine Bewerbung', titelAr: 'طلب تقديم',
      text: 'Sehr geehrte Damen und Herren,\nich (1:beziehe) mich auf Ihr Inserat vom 5. März. Ich bin Elektroingenieur und habe schon fünf Jahre in diesem (2:Bereich) gearbeitet.\nIch arbeite sehr (3:exakt) und bin kommunikativ.\nIm (4:Anhang) finden Sie meinen (5:Lebenslauf) und meine Zeugnisse.\nÜber eine Einladung zu einem Vorstellungsgespräch würde ich mich sehr freuen.',
      bank: ['Anhang', 'beziehe', 'Bereich', 'exakt', 'Hammer', 'Lebenslauf', 'zornig']
    },
    {
      titel: 'Ein peinlicher Tag', titelAr: 'يوم محرج',
      text: 'Gestern war ein schlechter Tag. Zuerst habe ich den (1:Wecker) falsch gestellt und bin zu spät gekommen.\nDann habe ich zwei Termine (2:verwechselt).\nIch habe mich bei meiner Chefin entschuldigt: „Das war keine (3:Absicht).“\nSie war sehr (4:menschlich) und hat gesagt: „Das kann doch jedem mal (5:passieren).“\nZum Glück hat sie mir (6:verziehen).',
      bank: ['Absicht', 'Lebenslauf', 'menschlich', 'passieren', 'Stundenlohn', 'verwechselt', 'verziehen', 'Wecker']
    }
  ]
};
