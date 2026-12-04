/* Wortschatztrainer – Netzwerk neu B1, Kapitel 5 „Umweltfreundlich?“
   Quellen: Übungsbuch Lernwortschatz S. 64–65 + Kursbuch „kurz und klar“ S. 63.
   B1-Schwerpunkt: Meinung äußern, zustimmen, widersprechen (wichtig für DTZ/Goethe/telc Sprechen),
   eine Umweltaktion vorstellen; Finalsätze mit damit / um … zu; Komparativ und Superlativ vor Nomen.
   t: n = Nomen, v = Verb, x = Wort, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['b1-5'] = {
  kurs: 'b1', k: 5, titel: 'Umweltfreundlich?', quelle: 'Lernwortschatz (ÜB S. 64–65) · kurz und klar (KB S. 63)',
  gruppen: [
    { de: 'Land und Leute', ar: 'البلد والناس' },
    { de: 'Umwelt und Umweltprobleme', ar: 'البيئة ومشاكلها' },
    { de: 'Umweltschutz und Engagement', ar: 'حماية البيئة والالتزام' },
    { de: 'Geschäftsideen', ar: 'أفكار تجارية' },
    { de: 'Wetter', ar: 'الطقس' },
    { de: 'Redemittel: die eigene Meinung äußern', ar: 'تعبيرات: التعبير عن الرأي' },
    { de: 'Redemittel: zustimmen und widersprechen', ar: 'تعبيرات: الموافقة والاعتراض' },
    { de: 'Redemittel: eine Umweltaktion vorstellen', ar: 'تعبيرات: تقديم حملة بيئية' },
    { de: 'andere wichtige Wörter und Wendungen', ar: 'كلمات وعبارات مهمة أخرى' }
  ],
  w: [
    // 0 Land und Leute
    { g: 0, t: 'n', de: 'die Gegend', pl: 'die Gegenden', f: 'eine ländliche Gegend', sg: 'gegend', ar: 'المنطقة (الناحية)', s: 'Meine Eltern wohnen in einer ruhigen, ländlichen {Gegend}.', sa: 'والداي يسكنان في منطقة ريفية هادئة.' },
    { g: 0, t: 'n', de: 'der Vorort', pl: 'die Vororte', ar: 'الضاحية', s: 'Wir wohnen nicht im Zentrum, sondern in einem {Vorort} von Kairo.', sa: 'لا نسكن في المركز، بل في ضاحية من ضواحي القاهرة.' },
    { g: 0, t: 'n', de: 'die Region', pl: 'die Regionen', sg: 'gegend', ar: 'الإقليم', s: 'Assuan liegt in einer sehr heißen {Region}.', sa: 'أسوان تقع في إقليم حارّ جدًّا.' },
    { g: 0, t: 'x', de: 'regional', ar: 'محلّيّ (إقليميّ)', s: 'Ich kaufe gern {regionale} Produkte vom Bauernmarkt.', sa: 'أحبّ شراء منتجات محلّية من سوق الفلّاحين.' },
    { g: 0, t: 'x', de: 'europäisch', ar: 'أوروبيّ', s: 'Berlin ist eine große {europäische} Hauptstadt.', sa: 'برلين عاصمة أوروبية كبيرة.' },
    { g: 0, t: 'n', de: 'die Herkunft', pl: 'die Herkünfte', ar: 'الأصل (المنشأ)', s: 'Auf der Packung steht die {Herkunft} der Tomaten: Spanien.', sa: 'على العبوة مكتوب منشأ الطماطم: إسبانيا.' },
    { g: 0, t: 'n', de: 'die Bevölkerung', pl: 'die Bevölkerungen', ar: 'السكّان', s: 'Die {Bevölkerung} von Ägypten wächst sehr schnell.', sa: 'عدد سكّان مصر يزداد بسرعة كبيرة.' },
    { g: 0, t: 'n', de: 'die Bürgerin', pl: 'die Bürgerinnen', f: 'der Bürger, die Bürger', ar: 'المواطنة', s: 'Alle {Bürgerinnen} und Bürger können zur Versammlung kommen.', sa: 'كل المواطنات والمواطنين يمكنهم الحضور إلى الاجتماع.' },

    // 1 Umwelt und Umweltprobleme
    { g: 1, t: 'n', de: 'die Erde', f: 'nur Singular', ar: 'الأرض (الكوكب)', s: 'Wir müssen die {Erde} für unsere Kinder schützen.', sa: 'يجب أن نحمي الأرض من أجل أطفالنا.' },
    { g: 1, t: 'n', de: 'das Trinkwasser', f: 'nur Singular', ar: 'مياه الشرب', s: 'In vielen Ländern gibt es nicht genug sauberes {Trinkwasser}.', sa: 'في بلاد كثيرة لا توجد مياه شرب نظيفة كافية.' },
    { g: 1, t: 'x', de: 'ökologisch', f: 'Öko-', ar: 'بيئيّ', s: 'Ein Fahrrad ist ein {ökologisches} Verkehrsmittel.', sa: 'الدرّاجة وسيلة مواصلات صديقة للبيئة.' },
    { g: 1, t: 'x', de: 'bio', f: 'Bio-Produkte', ar: 'عضويّ (بيو)', s: 'Diese Eier sind {bio}, die Hühner leben draußen.', sa: 'هذا البيض عضويّ، الدجاج يعيش في الخارج.' },
    { g: 1, t: 'n', de: 'die Ernte', pl: 'die Ernten', ar: 'المحصول (الحصاد)', s: 'Wegen der Hitze war die {Ernte} dieses Jahr schlecht.', sa: 'بسبب الحرّ كان المحصول هذا العام سيّئًا.' },
    { g: 1, t: 'n', de: 'das Rind', pl: 'die Rinder', ar: 'البقرة (الماشية)', s: 'Auf dem Bauernhof leben zwanzig {Rinder}.', sa: 'في المزرعة تعيش عشرون بقرة.' },
    { g: 1, t: 'n', de: 'das Huhn', pl: 'die Hühner', ar: 'الدجاجة', s: 'Meine Oma hat im Dorf {Hühner} und bekommt jeden Tag frische Eier.', sa: 'جدّتي عندها دجاج في القرية وتحصل كل يوم على بيض طازج.' },
    { g: 1, t: 'n', de: 'die Umweltverschmutzung', f: 'nur Singular', ar: 'تلوّث البيئة', s: 'Die {Umweltverschmutzung} in großen Städten ist ein großes Problem.', sa: 'تلوّث البيئة في المدن الكبيرة مشكلة كبيرة.' },
    { g: 1, t: 'v', de: 'verschmutzen', f: 'verschmutzte, hat verschmutzt', ar: 'يلوّث', s: 'Fabriken {verschmutzen} oft die Flüsse.', sa: 'المصانع غالبًا تلوّث الأنهار.', konj: { ich: 'verschmutze', du: 'verschmutzt', er: 'verschmutzt', Sie: 'verschmutzen' } },
    { g: 1, t: 'n', de: 'die Schwierigkeit', pl: 'die Schwierigkeiten', ar: 'الصعوبة', s: 'Am Anfang hatte ich {Schwierigkeiten} mit der Mülltrennung.', sa: 'في البداية كانت عندي صعوبات في فرز القمامة.' },
    { g: 1, t: 'n', de: 'das Klima', f: 'nur Singular', ar: 'المناخ', s: 'In Ägypten ist das {Klima} heiß und trocken.', sa: 'في مصر المناخ حارّ وجافّ.' },
    { g: 1, t: 'n', de: 'der Klimawandel', f: 'nur Singular', ar: 'تغيّر المناخ', s: 'Wegen des {Klimawandels} werden die Sommer immer heißer.', sa: 'بسبب تغيّر المناخ يصبح الصيف أكثر حرارة باستمرار.' },
    { g: 1, t: 'v', de: 'entstehen', f: 'es entsteht, entstand, ist entstanden', ar: 'ينشأ (يتكوّن)', s: 'Durch Plastikverpackungen {entsteht} viel Müll.', sa: 'بسبب عبوات البلاستيك تنشأ قمامة كثيرة.', konj: { ich: 'entstehe', du: 'entstehst', er: 'entsteht', Sie: 'entstehen' } },
    { g: 1, t: 'n', de: 'der Abfall', pl: 'die Abfälle', f: '= der Müll', ar: 'النفايات', s: 'Bitte werfen Sie Ihren {Abfall} nicht auf die Straße.', sa: 'من فضلك لا ترمِ نفاياتك في الشارع.' },
    { g: 1, t: 'n', de: 'der Mülleimer', pl: 'die Mülleimer', ar: 'سلّة القمامة', s: 'Der {Mülleimer} in der Küche ist schon wieder voll.', sa: 'سلّة القمامة في المطبخ ممتلئة مرّة أخرى.' },
    { g: 1, t: 'n', de: 'der Kunststoff', pl: 'die Kunststoffe', f: '= das Plastik', ar: 'البلاستيك (المادّة الصناعية)', s: 'Die Flasche ist aus {Kunststoff}, nicht aus Glas.', sa: 'الزجاجة مصنوعة من البلاستيك، ليس من الزجاج.' },
    { g: 1, t: 'v', de: 'landen', f: 'landete, ist gelandet · im Müll landen', ar: 'ينتهي به المطاف (يهبط)', s: 'Viele Lebensmittel {landen} im Müll, obwohl sie noch gut sind.', sa: 'مواد غذائية كثيرة ينتهي بها المطاف في القمامة، مع أنّها ما زالت جيدة.', konj: { ich: 'lande', du: 'landest', er: 'landet', Sie: 'landen' } },
    { g: 1, t: 'n', de: 'die Tonne', pl: 'die Tonnen', f: '1 Tonne = 1000 Kilo', ar: 'الطنّ', s: 'Jedes Jahr werden Millionen {Tonnen} Lebensmittel weggeworfen.', sa: 'كل سنة تُرمى ملايين الأطنان من المواد الغذائية.' },
    { g: 1, t: 'n', de: 'das Abgas', pl: 'die Abgase', ar: 'العادم (الغازات المنبعثة)', s: 'Die {Abgase} der Autos machen die Luft schmutzig.', sa: 'عوادم السيارات تجعل الهواء ملوّثًا.' },
    { g: 1, t: 'v', de: 'schaden', f: 'schaden + D., schadete, hat geschadet', ar: 'يضرّ', s: 'Rauchen {schadet} der Gesundheit.', sa: 'التدخين يضرّ بالصحّة.', konj: { ich: 'schade', du: 'schadest', er: 'schadet', Sie: 'schaden' } },
    { g: 1, t: 'x', de: 'schädlich', ar: 'ضارّ', s: 'Plastik ist {schädlich} für die Tiere im Meer.', sa: 'البلاستيك ضارّ بحيوانات البحر.' },
    { g: 1, t: 'n', de: 'die Ursache', pl: 'die Ursachen', ar: 'السبب', s: 'Was ist die {Ursache} für das Problem?', sa: 'ما سبب المشكلة؟' },
    { g: 1, t: 'n', de: 'der Stromverbrauch', f: 'nur Singular', ar: 'استهلاك الكهرباء', s: 'Im Sommer ist der {Stromverbrauch} wegen der Klimaanlagen sehr hoch.', sa: 'في الصيف يكون استهلاك الكهرباء عاليًا جدًّا بسبب المكيّفات.' },
    { g: 1, t: 'v', de: 'verschwenden', f: 'verschwendete, hat verschwendet', ar: 'يهدر', s: 'Wir sollten kein Wasser {verschwenden}.', sa: 'يجب ألّا نهدر الماء.', konj: { ich: 'verschwende', du: 'verschwendest', er: 'verschwendet', Sie: 'verschwenden' } },
    { g: 1, t: 'v', de: 'liegen', f: 'liegen bei + D., lag, hat gelegen', ar: 'يبلغ (يكون عند نسبة)', s: 'Der Bio-Anteil {liegt} bei 15 Prozent.', sa: 'نسبة المنتجات العضوية تبلغ 15 بالمئة.', konj: { ich: 'liege', du: 'liegst', er: 'liegt', Sie: 'liegen' } },
    { g: 1, t: 'v', de: 'zerstören', f: 'zerstörte, hat zerstört', ar: 'يدمّر', s: 'Der Sturm hat viele Häuser {zerstört}.', sa: 'العاصفة دمّرت بيوتًا كثيرة.', konj: { ich: 'zerstöre', du: 'zerstörst', er: 'zerstört', Sie: 'zerstören' } },

    // 2 Umweltschutz und Engagement
    { g: 2, t: 'n', de: 'der Umweltschutz', f: 'nur Singular', ar: 'حماية البيئة', s: 'Jeder kann etwas für den {Umweltschutz} tun.', sa: 'كل شخص يستطيع أن يفعل شيئًا من أجل حماية البيئة.' },
    { g: 2, t: 'n', de: 'die Alternative', pl: 'die Alternativen', ar: 'البديل', s: 'Eine Stofftasche ist eine gute {Alternative} zur Plastiktüte.', sa: 'حقيبة القماش بديل جيد عن الكيس البلاستيكيّ.' },
    { g: 2, t: 'n', de: 'das Pfand', f: 'nur Singular · Pfand verlangen', ar: 'التأمين (على الزجاجات)', s: 'Auf diese Flasche gibt es 25 Cent {Pfand}.', sa: 'على هذه الزجاجة يوجد تأمين 25 سنتًا.' },
    { g: 2, t: 'v', de: 'verlangen', f: 'verlangte, hat verlangt', ar: 'يطلب (يشترط)', s: 'Der Supermarkt {verlangt} Pfand für jede Flasche.', sa: 'السوبرماركت يطلب تأمينًا على كل زجاجة.', konj: { ich: 'verlange', du: 'verlangst', er: 'verlangt', Sie: 'verlangen' } },
    { g: 2, t: 'n', de: 'die Maßnahme', pl: 'die Maßnahmen', ar: 'الإجراء', s: 'Die Stadt plant neue {Maßnahmen} gegen den Müll.', sa: 'المدينة تخطّط لإجراءات جديدة ضدّ القمامة.' },
    { g: 2, t: 'v', de: 'messen', f: 'er misst, maß, hat gemessen', ar: 'يقيس', s: 'Hier {misst} man jeden Tag die Luftqualität.', sa: 'هنا يقيسون جودة الهواء كل يوم.', konj: { ich: 'messe', du: 'misst', er: 'misst', Sie: 'messen' } },
    { g: 2, t: 'v', de: 'berechnen', f: 'berechnete, hat berechnet', ar: 'يحسب', s: 'Die App {berechnet}, wie viel CO2 man pro Jahr verbraucht.', sa: 'التطبيق يحسب كم ثاني أكسيد الكربون يستهلك المرء في السنة.', konj: { ich: 'berechne', du: 'berechnest', er: 'berechnet', Sie: 'berechnen' } },
    { g: 2, t: 'n', de: 'der Rekord', pl: 'die Rekorde', ar: 'الرقم القياسيّ', s: 'Im Juli gab es einen neuen {Rekord}: 48 Grad!', sa: 'في يوليو كان هناك رقم قياسيّ جديد: 48 درجة!' },
    { g: 2, t: 'n', de: 'das Resultat', pl: 'die Resultate', ar: 'النتيجة', s: 'Das {Resultat} der Aktion: 500 Kilo Müll weniger.', sa: 'نتيجة الحملة: 500 كيلو قمامة أقلّ.' },
    { g: 2, t: 'n', de: 'die Aktion', pl: 'die Aktionen', ar: 'الحملة (النشاط)', s: 'Bei der {Aktion} haben 200 Schüler den Strand sauber gemacht.', sa: 'في الحملة نظّف 200 تلميذ الشاطئ.' },
    { g: 2, t: 'x', de: 'dagegen', f: 'Ich bin dagegen.', ar: 'ضدّ ذلك', s: 'Die meisten finden die Idee gut, aber ich bin {dagegen}.', sa: 'معظم الناس يجدون الفكرة جيدة، لكنّي ضدّها.' },
    { g: 2, t: 'v', de: 'sich engagieren', f: 'sich engagieren für/gegen + A., engagierte sich, hat sich engagiert', ar: 'ينشط (يلتزم) من أجل / ضدّ', s: 'Meine Tochter {engagiert} sich für den Umweltschutz.', sa: 'ابنتي تنشط من أجل حماية البيئة.', konj: { ich: 'engagiere', du: 'engagierst', er: 'engagiert', Sie: 'engagieren' } },
    { g: 2, t: 'v', de: 'sich anschließen', f: 'an|schließen, er schließt sich an, schloss sich an, hat sich angeschlossen · sich einer Gruppe anschließen', ar: 'ينضمّ إلى', s: 'Ich {schließe} mich eurer Gruppe gern {an}.', sa: 'أنضمّ إلى مجموعتكم بكل سرور.' },
    { g: 2, t: 'v', de: 'unterstützen', f: 'unterstützte, hat unterstützt', ar: 'يدعم', s: 'Viele Firmen {unterstützen} die Aktion mit Geld.', sa: 'شركات كثيرة تدعم الحملة بالمال.', konj: { ich: 'unterstütze', du: 'unterstützt', er: 'unterstützt', Sie: 'unterstützen' } },
    { g: 2, t: 'v', de: 'sich beteiligen', f: 'sich beteiligen an + D., beteiligte sich, hat sich beteiligt', ar: 'يشارك في', s: 'An der Aktion haben sich auch viele Eltern {beteiligt}.', sa: 'شارك في الحملة أيضًا كثير من الآباء والأمّهات.', konj: { ich: 'beteilige', du: 'beteiligst', er: 'beteiligt', Sie: 'beteiligen' } },
    { g: 2, t: 'v', de: 'retten', f: 'rettete, hat gerettet', ar: 'ينقذ', s: 'Die App hilft, Lebensmittel vor dem Müll zu {retten}.', sa: 'التطبيق يساعد على إنقاذ المواد الغذائية من القمامة.', konj: { ich: 'rette', du: 'rettest', er: 'rettet', Sie: 'retten' } },
    { g: 2, t: 'v', de: 'schützen', f: 'schützen vor + D., schützte, hat geschützt', ar: 'يحمي من', s: 'Eine Sonnencreme {schützt} die Haut vor der Sonne.', sa: 'كريم الشمس يحمي البشرة من الشمس.', konj: { ich: 'schütze', du: 'schützt', er: 'schützt', Sie: 'schützen' } },
    { g: 2, t: 'v', de: 'aufhalten', f: 'auf|halten, er hält auf, hielt auf, hat aufgehalten', sg: 'stopp', ar: 'يوقف (يعيق)', s: 'Den Klimawandel kann man nicht mehr ganz {aufhalten}.', sa: 'لم يعد بالإمكان إيقاف تغيّر المناخ تمامًا.' },
    { g: 2, t: 'v', de: 'stoppen', f: 'stoppte, hat gestoppt', sg: 'stopp', ar: 'يوقف', s: 'Wir müssen die Verschmutzung der Meere {stoppen}.', sa: 'يجب أن نوقف تلوّث البحار.', konj: { ich: 'stoppe', du: 'stoppst', er: 'stoppt', Sie: 'stoppen' } },
    { g: 2, t: 'v', de: 'aufheben', f: 'auf|heben, hob auf, hat aufgehoben', ar: 'يلتقط (من الأرض)', s: 'Bitte {heben} Sie Ihren Müll {auf}!', sa: 'من فضلك التقط قمامتك!' },
    { g: 2, t: 'v', de: 'aufklären', f: 'auf|klären, klärte auf, hat aufgeklärt', ar: 'يوعّي (يشرح)', s: 'Die Lehrerin {klärt} die Kinder über Mülltrennung {auf}.', sa: 'المعلّمة توعّي الأطفال بفرز القمامة.' },
    { g: 2, t: 'v', de: 'vermeiden', f: 'vermied, hat vermieden', ar: 'يتجنّب', s: 'Ich versuche, Plastik zu {vermeiden}.', sa: 'أحاول أن أتجنّب البلاستيك.', konj: { ich: 'vermeide', du: 'vermeidest', er: 'vermeidet', Sie: 'vermeiden' } },
    { g: 2, t: 'v', de: 'beobachten', f: 'beobachtete, hat beobachtet', ar: 'يراقب', s: 'Am Roten Meer kann man bunte Fische {beobachten}.', sa: 'في البحر الأحمر يمكن مراقبة الأسماك الملوّنة.', konj: { ich: 'beobachte', du: 'beobachtest', er: 'beobachtet', Sie: 'beobachten' } },
    { g: 2, t: 'v', de: 'pflanzen', f: 'pflanzte, hat gepflanzt', ar: 'يزرع (شجرة)', s: 'Bei der Aktion haben wir 100 Bäume {gepflanzt}.', sa: 'في الحملة زرعنا 100 شجرة.', konj: { ich: 'pflanze', du: 'pflanzt', er: 'pflanzt', Sie: 'pflanzen' } },

    // 3 Geschäftsideen
    { g: 3, t: 'w', de: 'auf eine Idee kommen', ar: 'تخطر له فكرة', s: 'Wie bist du auf diese {Idee} gekommen?', sa: 'كيف خطرت لك هذه الفكرة؟' },
    { g: 3, t: 'n', de: 'der Fortschritt', pl: 'die Fortschritte', ar: 'التقدّم', s: 'Du machst große {Fortschritte} im Deutschkurs.', sa: 'أنت تحرز تقدّمًا كبيرًا في دورة الألمانية.' },
    { g: 3, t: 'n', de: 'die Marke', pl: 'die Marken', ar: 'الماركة (العلامة التجارية)', s: 'Welche {Marke} hat dein Handy?', sa: 'ما ماركة هاتفك؟' },
    { g: 3, t: 'n', de: 'der Bedarf', f: 'nur Singular', ar: 'الحاجة (الطلب)', s: 'In großen Städten gibt es viel {Bedarf} an Fahrrädern.', sa: 'في المدن الكبيرة هناك طلب كبير على الدرّاجات.' },
    { g: 3, t: 'v', de: 'liefern', f: 'lieferte, hat geliefert', ar: 'يوصّل (يورّد)', s: 'Die Firma {liefert} das Gemüse direkt nach Hause.', sa: 'الشركة توصّل الخضار إلى البيت مباشرة.', konj: { ich: 'liefere', du: 'lieferst', er: 'liefert', Sie: 'liefern' } },
    { g: 3, t: 'v', de: 'fördern', f: 'förderte, hat gefördert', ar: 'يدعم (يشجّع ماليًّا)', s: 'Der Staat {fördert} Solaranlagen auf dem Dach.', sa: 'الدولة تدعم ألواح الطاقة الشمسية على السطح.', konj: { ich: 'fördere', du: 'förderst', er: 'fördert', Sie: 'fördern' } },
    { g: 3, t: 'v', de: 'verbrauchen', f: 'verbrauchte, hat verbraucht · Energie verbrauchen', ar: 'يستهلك', s: 'Der neue Kühlschrank {verbraucht} weniger Strom.', sa: 'الثلّاجة الجديدة تستهلك كهرباء أقلّ.', konj: { ich: 'verbrauche', du: 'verbrauchst', er: 'verbraucht', Sie: 'verbrauchen' } },
    { g: 3, t: 'v', de: 'verleihen', f: 'verlieh, hat verliehen', ar: 'يُعير (يؤجّر)', s: 'Der Laden {verleiht} Werkzeuge für wenig Geld.', sa: 'المحلّ يؤجّر الأدوات بمال قليل.', konj: { ich: 'verleihe', du: 'verleihst', er: 'verleiht', Sie: 'verleihen' } },
    { g: 3, t: 'v', de: 'verteilen', f: 'verteilte, hat verteilt', ar: 'يوزّع', s: 'Wir {verteilen} das übrige Brot an Nachbarn.', sa: 'نوزّع الخبز المتبقّي على الجيران.', konj: { ich: 'verteile', du: 'verteilst', er: 'verteilt', Sie: 'verteilen' } },
    { g: 3, t: 'x', de: 'haltbar', ar: 'يمكن حفظه (صالح لمدّة)', s: 'Frische Milch ist nicht lange {haltbar}.', sa: 'الحليب الطازج لا يُحفظ لوقت طويل.' },

    // 4 Wetter
    { g: 4, t: 'n', de: 'der Blitz', pl: 'die Blitze', ar: 'البرق', s: 'Der {Blitz} hat in einen Baum eingeschlagen.', sa: 'البرق ضرب شجرة.' },
    { g: 4, t: 'v', de: 'blitzen', f: 'es blitzt, blitzte, hat geblitzt', ar: 'يبرق', s: 'Es {blitzt} und donnert, bleib lieber im Haus!', sa: 'إنّها تبرق وترعد، الأفضل أن تبقى في البيت!', konj: { ich: 'blitze', du: 'blitzt', er: 'blitzt', Sie: 'blitzen' } },
    { g: 4, t: 'n', de: 'der Donner', pl: 'die Donner', ar: 'الرعد', s: 'Nach dem Blitz hört man den {Donner}.', sa: 'بعد البرق يسمع المرء الرعد.' },
    { g: 4, t: 'v', de: 'donnern', f: 'es donnert, donnerte, hat gedonnert', ar: 'ترعد', s: 'Gestern Nacht hat es laut {gedonnert}.', sa: 'أمس ليلًا رعدت السماء بصوت عالٍ.', konj: { ich: 'donnere', du: 'donnerst', er: 'donnert', Sie: 'donnern' } },
    { g: 4, t: 'v', de: 'hageln', f: 'es hagelt, hagelte, hat gehagelt', ar: 'تتساقط البَرَد', s: 'Im April hat es plötzlich {gehagelt}.', sa: 'في أبريل تساقط البَرَد فجأة.', konj: { ich: 'hagele', du: 'hagelst', er: 'hagelt', Sie: 'hageln' } },
    { g: 4, t: 'n', de: 'der Sturm', pl: 'die Stürme', ar: 'العاصفة', s: 'Wegen des {Sturms} fahren heute keine Fähren.', sa: 'بسبب العاصفة لا تعمل العبّارات اليوم.' },
    { g: 4, t: 'x', de: 'mild', ar: 'معتدل', s: 'In Alexandria ist der Winter {mild}.', sa: 'في الإسكندرية الشتاء معتدل.' },
    { g: 4, t: 'x', de: 'extrem', ar: 'شديد (متطرّف)', s: 'Im Sommer ist es in Luxor {extrem} heiß.', sa: 'في الصيف يكون الجوّ في الأقصر حارًّا للغاية.' },
    { g: 4, t: 'x', de: 'neblig', ar: 'ضبابيّ', s: 'Heute Morgen war es so {neblig}, dass man kaum etwas sehen konnte.', sa: 'هذا الصباح كان الجوّ ضبابيًّا لدرجة أنّه لم يكن يُرى شيء تقريبًا.' },
    { g: 4, t: 'x', de: 'feucht', ar: 'رطب', s: 'Am Meer ist die Luft oft {feucht}.', sa: 'عند البحر يكون الهواء غالبًا رطبًا.' },
    { g: 4, t: 'n', de: 'die Wettervorhersage', pl: 'die Wettervorhersagen', ar: 'النشرة الجوية', s: 'Laut {Wettervorhersage} regnet es morgen.', sa: 'حسب النشرة الجوية ستمطر غدًا.' },

    // 5 Redemittel: die eigene Meinung äußern (KB S. 63)
    { g: 5, t: 'w', de: 'Ich bin der Meinung, dass wir weniger Plastik benutzen sollten.', sg: 'meinung', ar: 'رأيي أنّه يجب أن نستخدم بلاستيكًا أقلّ.' },
    { g: 5, t: 'w', de: 'Meiner Meinung nach ist das Fahrrad die beste Alternative.', sg: 'meinung', ar: 'في رأيي الدرّاجة هي أفضل بديل.' },
    { g: 5, t: 'w', de: 'Ich stehe auf dem Standpunkt, dass jeder etwas tun muss.', sg: 'meinung', ar: 'موقفي أنّه يجب على كل شخص أن يفعل شيئًا.' },
    { g: 5, t: 'w', de: 'Ich bin nicht davon überzeugt, dass Bio-Produkte gesünder sind.', ar: 'لست مقتنعًا بأنّ المنتجات العضوية أكثر صحّة.' },

    // 6 Redemittel: zustimmen und widersprechen
    { g: 6, t: 'w', de: 'Das sehe ich auch so, denn …', sg: 'ja', ar: 'أرى ذلك أيضًا، لأنّ …' },
    { g: 6, t: 'w', de: 'Da hast du völlig recht.', sg: 'ja', ar: 'معك حقّ تمامًا.' },
    { g: 6, t: 'w', de: 'Ich bin auch der Meinung, dass …', sg: 'ja', ar: 'أنا أيضًا أرى أنّ …' },
    { g: 6, t: 'w', de: 'Dieser Ansicht bin ich auch.', sg: 'ja', ar: 'هذا رأيي أيضًا.' },
    { g: 6, t: 'w', de: 'Das stimmt meiner Meinung nach nicht, denn …', sg: 'nein', ar: 'هذا في رأيي غير صحيح، لأنّ …' },
    { g: 6, t: 'w', de: 'Da muss ich dir leider widersprechen.', sg: 'nein', ar: 'هنا يجب أن أعترض عليك للأسف.' },
    { g: 6, t: 'w', de: 'Ich sehe das etwas anders.', sg: 'nein', ar: 'أرى الأمر بشكل مختلف قليلًا.' },
    { g: 6, t: 'w', de: 'In diesem Punkt hast du nicht recht.', sg: 'nein', ar: 'في هذه النقطة أنت لست على حقّ.' },

    // 7 Redemittel: eine Umweltaktion vorstellen
    { g: 7, t: 'w', de: 'Ich habe schon von der Aktion „Saubere Strände“ gehört.', ar: 'سمعت من قبل عن حملة «شواطئ نظيفة».' },
    { g: 7, t: 'w', de: 'Bei uns gibt es ein Repair-Café.', ar: 'عندنا يوجد مقهى للتصليح.' },
    { g: 7, t: 'w', de: 'Die Teilnehmer engagieren sich gegen Plastikmüll.', ar: 'المشاركون ينشطون ضدّ نفايات البلاستيك.' },
    { g: 7, t: 'w', de: 'Bei der Aktion geht es um saubere Luft.', sg: 'ziel', ar: 'الحملة تدور حول الهواء النظيف.' },
    { g: 7, t: 'w', de: 'Ziel der Aktion ist, weniger Müll zu produzieren.', sg: 'ziel', ar: 'هدف الحملة هو إنتاج قمامة أقلّ.' },
    { g: 7, t: 'w', de: 'Man kann diese Aktion mit einem Flohmarkt vergleichen.', ar: 'يمكن مقارنة هذه الحملة بسوق للأشياء المستعملة.' },

    // 8 andere wichtige Wörter und Wendungen
    { g: 8, t: 'x', de: 'allein', f: 'Allein morgens trinke ich schon zwei Liter Tee.', ar: 'وحده (فقط … بالذات)', s: '{Allein} in unserer Straße gibt es fünf Supermärkte.', sa: 'في شارعنا وحده توجد خمسة سوبرماركت.' },
    { g: 8, t: 'x', de: 'damit', f: 'Konjunktion: Ziel', sg: 'ziel2', ar: 'لكي', s: 'Es gibt Pfand, {damit} nicht so viel Müll entsteht.', sa: 'يوجد تأمين لكي لا تنشأ قمامة كثيرة.' },
    { g: 8, t: 'x', de: 'um … zu', f: 'Ziel, gleiches Subjekt', sg: 'ziel2', ar: 'من أجل أن', s: 'Ich fahre Rad, {um} fit zu bleiben.', sa: 'أركب الدرّاجة لكي أبقى لائقًا.' },
    { g: 8, t: 'x', de: 'allerdings', ar: 'غير أنّ (لكن)', s: 'Bio-Gemüse ist gesund, {allerdings} ist es teurer.', sa: 'الخضار العضوية صحّية، غير أنّها أغلى.' },
    { g: 8, t: 'n', de: 'die Ansicht', pl: 'die Ansichten', sg: 'meinung2', ar: 'الرأي (وجهة النظر)', s: 'Ich bin anderer {Ansicht} als du.', sa: 'أنا عندي رأي مختلف عنك.' },
    { g: 8, t: 'n', de: 'der Standpunkt', pl: 'die Standpunkte', sg: 'meinung2', ar: 'الموقف (وجهة النظر)', s: 'Ich kann deinen {Standpunkt} verstehen, aber ich sehe das anders.', sa: 'أفهم موقفك، لكنّي أرى الأمر بشكل مختلف.' },
    { g: 8, t: 'n', de: 'der Durchschnitt', f: 'nur Singular · im Durchschnitt', ar: 'المتوسّط', s: 'Im {Durchschnitt} wirft jeder Deutsche 80 Kilo Lebensmittel pro Jahr weg.', sa: 'في المتوسّط يرمي كل ألمانيّ 80 كيلو من المواد الغذائية في السنة.' },
    { g: 8, t: 'v', de: 'widersprechen', f: 'widersprechen + D., er widerspricht, widersprach, hat widersprochen', ar: 'يعترض على (يخالف)', s: 'Da muss ich dir leider {widersprechen}.', sa: 'هنا يجب أن أعترض عليك للأسف.', konj: { ich: 'widerspreche', du: 'widersprichst', er: 'widerspricht', Sie: 'widersprechen' } },
    { g: 8, t: 'v', de: 'unterscheiden', f: 'unterschied, hat unterschieden', ar: 'يميّز (يفرّق)', s: 'Kannst du Bio-Eier und normale Eier {unterscheiden}?', sa: 'هل تستطيع أن تميّز بين البيض العضويّ والبيض العاديّ؟', konj: { ich: 'unterscheide', du: 'unterscheidest', er: 'unterscheidet', Sie: 'unterscheiden' } },
    { g: 8, t: 'n', de: 'die Steckdose', pl: 'die Steckdosen', ar: 'مقبس الكهرباء (البريزة)', s: 'Zieh den Stecker aus der {Steckdose}, um Strom zu sparen.', sa: 'اسحب القابس من البريزة لكي توفّر الكهرباء.' },
    { g: 8, t: 'x', de: 'digital', ar: 'رقميّ', s: 'Heute lesen viele Leute die Zeitung {digital}.', sa: 'اليوم يقرأ كثير من الناس الجريدة رقميًّا.' },
    { g: 8, t: 'x', de: 'elektronisch', ar: 'إلكترونيّ', s: 'Alte {elektronische} Geräte gehören nicht in den normalen Müll.', sa: 'الأجهزة الإلكترونية القديمة لا تُرمى في القمامة العادية.' },
    { g: 8, t: 'n', de: 'das Zeichen', pl: 'die Zeichen', ar: 'العلامة (الإشارة)', s: 'Das grüne {Zeichen} bedeutet: Das Produkt ist bio.', sa: 'العلامة الخضراء تعني: المنتج عضويّ.' },
    { g: 8, t: 'v', de: 'dienen', f: 'dienen als + N., diente, hat gedient', ar: 'يُستخدم كـ (يخدم)', s: 'Die alte Flasche {dient} jetzt als Blumenvase.', sa: 'الزجاجة القديمة تُستخدم الآن كمزهرية.', konj: { ich: 'diene', du: 'dienst', er: 'dient', Sie: 'dienen' } },
    { g: 8, t: 'v', de: 'drehen', f: 'drehte, hat gedreht', ar: 'يدير (يلفّ)', s: '{Dreh} bitte die Heizung etwas runter!', sa: 'من فضلك اخفض التدفئة قليلًا!', konj: { ich: 'drehe', du: 'drehst', er: 'dreht', Sie: 'drehen' } },
    { g: 8, t: 'x', de: 'extra', ar: 'خصّيصًا', s: 'Ich habe den Kuchen {extra} für dich gebacken.', sa: 'خبزت الكعكة خصّيصًا لك.' },
    { g: 8, t: 'w', de: 'in jedem Fall', ar: 'على أيّ حال (في كل الأحوال)', s: 'Ich komme in jedem {Fall}, auch wenn es regnet.', sa: 'سآتي في كل الأحوال، حتى لو أمطرت.' },
    { g: 8, t: 'n', de: 'die Geschwindigkeit', pl: 'die Geschwindigkeiten', ar: 'السرعة', s: 'Mit hoher {Geschwindigkeit} verbraucht das Auto mehr Benzin.', sa: 'بسرعة عالية تستهلك السيارة بنزينًا أكثر.' },
    { g: 8, t: 'w', de: 'auf der sicheren Seite sein', ar: 'يكون في مأمن (يضمن)', s: 'Nimm einen Regenschirm mit, dann bist du auf der sicheren {Seite}.', sa: 'خذ معك مظلّة، وهكذا تكون في مأمن.' },
    { g: 8, t: 'x', de: 'sogenannt', ar: 'ما يُسمّى بـ', s: 'Das ist ein {sogenanntes} Repair-Café: Hier repariert man alte Geräte.', sa: 'هذا ما يُسمّى بمقهى التصليح: هنا يصلح الناس الأجهزة القديمة.' },
    { g: 8, t: 'w', de: 'die richtige Wahl treffen', ar: 'يحسن الاختيار', s: 'Mit dem Fahrrad hast du die richtige {Wahl} getroffen.', sa: 'بالدرّاجة أحسنت الاختيار.' },
    { g: 8, t: 'x', de: 'umsonst', ar: 'مجّانًا / بلا فائدة', s: 'Im Repair-Café ist die Reparatur {umsonst}.', sa: 'في مقهى التصليح الإصلاح مجّانيّ.' },
    { g: 8, t: 'x', de: 'völlig', ar: 'تمامًا', s: 'Da hast du {völlig} recht.', sa: 'معك حقّ تمامًا في هذا.' },
    { g: 8, t: 'x', de: 'korrekt', ar: 'صحيح (سليم)', s: 'Ihre Antwort ist {korrekt}.', sa: 'إجابتك صحيحة.' },
    { g: 8, t: 'w', de: 'zu einem Ergebnis kommen', ar: 'يتوصّل إلى نتيجة', s: 'Nach langer Diskussion sind wir zu einem {Ergebnis} gekommen.', sa: 'بعد نقاش طويل توصّلنا إلى نتيجة.' },
    { g: 8, t: 'x', de: 'jederzeit', ar: 'في أيّ وقت', s: 'Du kannst mich {jederzeit} anrufen.', sa: 'يمكنك أن تتّصل بي في أيّ وقت.' }
  ],

  /* Redemittel „kurz und klar“ (KB S. 63): Frage/Aussage → passende Antwort. k = Thema */
  dialog: [
    { k: 'meinung', q: 'Was denkst du über Plastiktüten?', qa: 'ما رأيك في الأكياس البلاستيكية؟', r: 'Ich bin der Meinung, dass man sie verbieten sollte.', ra: 'رأيي أنّه يجب منعها.' },
    { k: 'meinung', q: 'Ist das Auto in der Stadt sinnvoll?', qa: 'هل السيارة في المدينة مفيدة؟', r: 'Meiner Meinung nach ist das Fahrrad in der Stadt besser.', ra: 'في رأيي الدرّاجة أفضل في المدينة.' },
    { k: 'meinung', q: 'Sind Bio-Produkte wirklich gesünder?', qa: 'هل المنتجات العضوية فعلًا أكثر صحّة؟', r: 'Ich bin nicht davon überzeugt, dass sie gesünder sind.', ra: 'لست مقتنعًا بأنّها أكثر صحّة.' },
    { k: 'meinung', q: 'Muss jeder etwas für die Umwelt tun?', qa: 'هل يجب على كل شخص أن يفعل شيئًا من أجل البيئة؟', r: 'Ja, ich stehe auf dem Standpunkt, dass jeder etwas tun muss.', ra: 'نعم، موقفي أنّه يجب على كل شخص أن يفعل شيئًا.' },
    { k: 'zust', q: 'Ich finde, wir sollten mehr Bäume pflanzen.', qa: 'أرى أنّه يجب أن نزرع أشجارًا أكثر.', r: 'Das sehe ich auch so, denn Bäume machen die Luft sauber.', ra: 'أرى ذلك أيضًا، لأنّ الأشجار تنظّف الهواء.' },
    { k: 'zust', q: 'Mehrwegflaschen sind die beste Alternative.', qa: 'الزجاجات القابلة لإعادة الاستخدام هي أفضل بديل.', r: 'Da hast du völlig recht. Ich finde auch, dass sie besser als Plastikflaschen sind.', ra: 'معك حقّ تمامًا. أرى أيضًا أنّها أفضل من الزجاجات البلاستيكية.' },
    { k: 'zust', q: 'Man sollte nicht so viel Fleisch essen.', qa: 'يجب ألّا يأكل المرء لحمًا كثيرًا.', r: 'Dieser Ansicht bin ich auch.', ra: 'هذا رأيي أيضًا.' },
    { k: 'wider', q: 'Umweltschutz ist nur Aufgabe der Politik.', qa: 'حماية البيئة مهمّة السياسة فقط.', r: 'Da muss ich dir leider widersprechen. Ich finde, dass jeder etwas tun kann.', ra: 'هنا يجب أن أعترض عليك للأسف. أرى أنّ كل شخص يستطيع أن يفعل شيئًا.' },
    { k: 'wider', q: 'Mülltrennung bringt doch nichts.', qa: 'فرز القمامة لا يفيد بشيء.', r: 'Das stimmt meiner Meinung nach nicht, denn man kann viel Material recyceln.', ra: 'هذا في رأيي غير صحيح، لأنّه يمكن إعادة تدوير مواد كثيرة.' },
    { k: 'wider', q: 'Ein Elektroauto ist immer umweltfreundlich.', qa: 'السيارة الكهربائية صديقة للبيئة دائمًا.', r: 'Ich sehe das etwas anders: Der Strom kommt oft aus Kohle.', ra: 'أرى الأمر بشكل مختلف قليلًا: الكهرباء تأتي غالبًا من الفحم.' },
    { k: 'wider', q: 'Bio-Produkte sind viel zu teuer für alle.', qa: 'المنتجات العضوية غالية جدًّا على الجميع.', r: 'In diesem Punkt hast du nicht recht. Im Supermarkt gibt es auch günstige Bio-Produkte.', ra: 'في هذه النقطة أنت لست على حقّ. في السوبرماركت توجد أيضًا منتجات عضوية رخيصة.' },
    { k: 'aktion', q: 'Kennst du die Aktion „Saubere Strände“?', qa: 'هل تعرف حملة «شواطئ نظيفة»؟', r: 'Ja, ich habe schon davon gehört. Die Teilnehmer sammeln Müll am Meer.', ra: 'نعم، سمعت عنها من قبل. المشاركون يجمعون القمامة عند البحر.' },
    { k: 'aktion', q: 'Worum geht es bei der Aktion?', qa: 'حول ماذا تدور الحملة؟', r: 'Bei der Aktion geht es um weniger Plastik im Alltag.', ra: 'الحملة تدور حول بلاستيك أقلّ في الحياة اليومية.' },
    { k: 'aktion', q: 'Was ist das Ziel?', qa: 'ما الهدف؟', r: 'Ziel der Aktion ist, dass wir weniger Lebensmittel wegwerfen.', ra: 'هدف الحملة هو أن نرمي مواد غذائية أقلّ.' },
    { k: 'aktion', q: 'Gibt es so etwas auch in deiner Stadt?', qa: 'هل يوجد شيء كهذا في مدينتك أيضًا؟', r: 'Ja, bei uns gibt es ein Repair-Café. Dort repariert man alte Geräte umsonst.', ra: 'نعم، عندنا يوجد مقهى للتصليح. هناك يصلح الناس الأجهزة القديمة مجّانًا.' },
    { k: 'final', q: 'Warum fährst du mit dem Fahrrad zur Arbeit?', qa: 'لماذا تذهب إلى العمل بالدرّاجة؟', r: 'Um fit zu bleiben und Geld zu sparen.', ra: 'لكي أبقى لائقًا وأوفّر المال.' },
    { k: 'final', q: 'Warum gibt es Pfand auf Flaschen?', qa: 'لماذا يوجد تأمين على الزجاجات؟', r: 'Damit die Leute die Flaschen zurückbringen.', ra: 'لكي يعيد الناس الزجاجات.' },
    { k: 'final', q: 'Warum hat die Tasche einen Akku?', qa: 'لماذا في الحقيبة بطّارية؟', r: 'Damit man das Handy immer aufladen kann.', ra: 'لكي يستطيع المرء أن يشحن الهاتف دائمًا.' },
    { k: 'komp', q: 'Welches Handy möchten Sie?', qa: 'أيّ هاتف تريد؟', r: 'Ich hätte gern ein moderneres Handy.', ra: 'أريد هاتفًا أحدث.' },
    { k: 'komp', q: 'Geschirrspüler oder Abwasch mit der Hand – was ist besser?', qa: 'غسّالة الأطباق أم الغسل باليد – أيّهما أفضل؟', r: 'Der Geschirrspüler ist die bessere Wahl, weil er weniger Wasser verbraucht.', ra: 'غسّالة الأطباق هي الخيار الأفضل، لأنّها تستهلك ماءً أقلّ.' }
  ],
  dialogThemen: {
    meinung: ['die eigene Meinung äußern', 'التعبير عن الرأي'],
    zust: ['zustimmen', 'الموافقة'],
    wider: ['widersprechen', 'الاعتراض'],
    aktion: ['eine Umweltaktion vorstellen', 'تقديم حملة بيئية'],
    final: ['ein Ziel nennen: damit / um … zu', 'ذكر الهدف: damit / um … zu'],
    komp: ['Komparativ und Superlativ vor Nomen', 'التفضيل قبل الاسم']
  },

  /* Rollenspiele: Sie spielen B. d = zwei Sätze, die an dieser Stelle NICHT passen */
  gespraeche: [
    {
      titel: 'Diskussion: Plastiktüten verbieten?', titelAr: 'نقاش: هل نمنع الأكياس البلاستيكية؟', a: 'Kollege Markus', b: 'Sie',
      sit: 'In der Mittagspause diskutieren Sie mit Ihrem Kollegen Markus: Sollte man Plastiktüten im Supermarkt verbieten? Sie sind dafür, Markus ist dagegen.', sitAr: 'في استراحة الغداء تتناقش مع زميلك ماركوس: هل يجب منع الأكياس البلاستيكية في السوبرماركت؟ أنت مع المنع، وماركوس ضدّه.',
      zeilen: [
        { p: 'a', de: 'Hast du gehört? Die Stadt will Plastiktüten verbieten. Ich finde das übertrieben.', ar: 'هل سمعت؟ المدينة تريد منع الأكياس البلاستيكية. أجد هذا مبالغًا فيه.' },
        { p: 'b', de: 'Da muss ich dir leider widersprechen. Ich bin der Meinung, dass das eine gute Maßnahme ist.', ar: 'هنا يجب أن أعترض عليك للأسف. رأيي أنّ هذا إجراء جيد.', d: ['Da hast du völlig recht. Das ist übertrieben.', 'Bei uns gibt es ein Repair-Café.'] },
        { p: 'a', de: 'Warum? Eine Tüte ist doch praktisch.', ar: 'لماذا؟ الكيس عمليّ.' },
        { p: 'b', de: 'Ja, aber Plastik ist schädlich für die Umwelt. Viele Tüten landen im Meer und schaden den Tieren.', ar: 'نعم، لكنّ البلاستيك ضارّ بالبيئة. أكياس كثيرة ينتهي بها المطاف في البحر وتضرّ بالحيوانات.', d: ['Ja, es blitzt und donnert.', 'Ja, frische Milch ist nicht lange haltbar.'] },
        { p: 'a', de: 'Aber was sollen die Leute dann zum Einkaufen mitnehmen?', ar: 'لكن ماذا يأخذ الناس معهم للتسوّق إذن؟' },
        { p: 'b', de: 'Meiner Meinung nach ist eine Stofftasche die beste Alternative, weil man sie jahrelang benutzen kann.', ar: 'في رأيي حقيبة القماش هي أفضل بديل، لأنّه يمكن استخدامها لسنوات.', d: ['Meiner Meinung nach hat es gestern gehagelt.', 'Meiner Meinung nach ist die Steckdose kaputt.'] },
        { p: 'a', de: 'Hm, da hast du recht. Aber ich vergesse meine Tasche immer zu Hause.', ar: 'همم، معك حقّ. لكنّي أنسى حقيبتي في البيت دائمًا.' },
        { p: 'b', de: 'Das passiert mir auch manchmal. Deshalb habe ich immer eine kleine Tasche im Rucksack, damit ich sie nicht vergesse.', ar: 'هذا يحدث لي أيضًا أحيانًا. لذلك تكون معي دائمًا حقيبة صغيرة في حقيبة الظهر، لكي لا أنساها.', d: ['Das passiert mir auch. Ziel der Aktion ist saubere Luft.', 'Das passiert mir auch. Der Winter ist mild.'] },
        { p: 'a', de: 'Gute Idee. Vielleicht ist das Verbot doch nicht so schlecht.', ar: 'فكرة جيدة. ربّما المنع ليس سيّئًا إلى هذا الحدّ.' },
        { p: 'b', de: 'Siehst du! Wenn jeder ein bisschen mitmacht, entsteht viel weniger Müll.', ar: 'أرأيت! إذا شارك كل شخص قليلًا، تنشأ قمامة أقلّ بكثير.', d: ['Siehst du! Das ist ein moderneres Handy.', 'Siehst du! Es ist heute neblig.'] }
      ]
    },
    {
      titel: 'Eine Umweltaktion vorstellen', titelAr: 'تقديم حملة بيئية', a: 'Kursleiterin', b: 'Sie',
      sit: 'Im Deutschkurs stellen Sie eine Umweltaktion vor: In Hurghada sammeln Freiwillige jeden Monat Müll am Strand. Die Kursleiterin stellt Fragen.', sitAr: 'في دورة الألمانية تقدّم حملة بيئية: في الغردقة يجمع متطوّعون القمامة على الشاطئ كل شهر. المعلّمة تطرح أسئلة.',
      zeilen: [
        { p: 'a', de: 'Welche Aktion möchten Sie uns heute vorstellen?', ar: 'أيّ حملة تريد أن تقدّمها لنا اليوم؟' },
        { p: 'b', de: 'Ich möchte die Aktion „Sauberes Rotes Meer“ vorstellen. Ich habe schon vor zwei Jahren davon gehört.', ar: 'أريد أن أقدّم حملة «بحر أحمر نظيف». سمعت عنها منذ سنتين.', d: ['Da muss ich Ihnen leider widersprechen.', 'Ich hätte gern ein moderneres Handy.'] },
        { p: 'a', de: 'Worum geht es bei der Aktion?', ar: 'حول ماذا تدور الحملة؟' },
        { p: 'b', de: 'Bei der Aktion geht es um den Müll am Strand und im Meer. Die Teilnehmer sammeln jeden Monat Plastik.', ar: 'الحملة تدور حول القمامة على الشاطئ وفي البحر. المشاركون يجمعون البلاستيك كل شهر.', d: ['Bei der Aktion geht es um einen Sturm.', 'Bei der Aktion hat es gedonnert.'] },
        { p: 'a', de: 'Und was ist das Ziel?', ar: 'وما الهدف؟' },
        { p: 'b', de: 'Ziel der Aktion ist, die Fische und Korallen zu schützen. Außerdem möchte man die Touristen aufklären.', ar: 'هدف الحملة هو حماية الأسماك والشعاب المرجانية. بالإضافة إلى ذلك يريدون توعية السيّاح.', d: ['Ziel der Aktion ist, dass es hagelt.', 'Ziel der Aktion ist ein neues Handy.'] },
        { p: 'a', de: 'Wie viele Leute machen mit?', ar: 'كم شخصًا يشارك؟' },
        { p: 'b', de: 'Im Durchschnitt beteiligen sich etwa 150 Menschen. Auch viele Hotels unterstützen die Aktion.', ar: 'في المتوسّط يشارك حوالي 150 شخصًا. فنادق كثيرة أيضًا تدعم الحملة.', d: ['Im Durchschnitt ist es neblig.', 'Im Durchschnitt ist die Milch haltbar.'] },
        { p: 'a', de: 'Gibt es so etwas auch in Deutschland?', ar: 'هل يوجد شيء كهذا في ألمانيا أيضًا؟' },
        { p: 'b', de: 'Ja, man kann sie mit den Aktionen am Rhein vergleichen. Dort sammeln Freiwillige Müll am Ufer.', ar: 'نعم، يمكن مقارنتها بالحملات عند نهر الراين. هناك يجمع متطوّعون القمامة على الضفّة.', d: ['Ja, ich bin nicht davon überzeugt.', 'Ja, der Kühlschrank verbraucht wenig Strom.'] }
      ]
    },
    {
      titel: 'Ein neuer Kühlschrank', titelAr: 'ثلّاجة جديدة', a: 'Ehemann/Ehefrau', b: 'Sie',
      sit: 'Ihr alter Kühlschrank ist kaputt. Sie überlegen mit Ihrem Partner, welchen neuen Kühlschrank Sie kaufen: einen billigen oder einen teureren, der weniger Strom verbraucht.', sitAr: 'ثلّاجتكم القديمة تعطّلت. تفكّر مع شريكك أيّ ثلّاجة جديدة تشترونها: رخيصة أم أغلى تستهلك كهرباء أقلّ.',
      zeilen: [
        { p: 'a', de: 'Schau mal, dieser Kühlschrank kostet nur 300 Euro. Den nehmen wir!', ar: 'انظر، هذه الثلّاجة ثمنها 300 يورو فقط. سنأخذها!' },
        { p: 'b', de: 'Hm, ich sehe das etwas anders. Der billige Kühlschrank verbraucht sehr viel Strom.', ar: 'همم، أرى الأمر بشكل مختلف قليلًا. الثلّاجة الرخيصة تستهلك كهرباء كثيرة جدًّا.', d: ['Hm, bei der Aktion geht es um saubere Luft.', 'Hm, es ist heute extrem neblig.'] },
        { p: 'a', de: 'Und der andere? Der kostet 500 Euro. Das ist viel teurer!', ar: 'والأخرى؟ ثمنها 500 يورو. هذا أغلى بكثير!' },
        { p: 'b', de: 'Ja, aber er verbraucht nur halb so viel Strom. Nach drei Jahren haben wir das Geld wieder gespart.', ar: 'نعم، لكنّها تستهلك نصف الكهرباء فقط. بعد ثلاث سنوات نكون قد وفّرنا المال من جديد.', d: ['Ja, aber dieser Ansicht bin ich auch.', 'Ja, aber der Blitz hat eingeschlagen.'] },
        { p: 'a', de: 'Wirklich? Das habe ich nicht gewusst.', ar: 'حقًّا؟ لم أكن أعرف ذلك.' },
        { p: 'b', de: 'Ja, ich habe es im Internet berechnet. Meiner Meinung nach ist der teurere Kühlschrank die bessere Wahl.', ar: 'نعم، حسبت ذلك على الإنترنت. في رأيي الثلّاجة الأغلى هي الخيار الأفضل.', d: ['Ja, ich habe den Müll aufgehoben.', 'Ja, Ziel der Aktion ist ein sauberer Strand.'] },
        { p: 'a', de: 'Okay, das sehe ich ein. Außerdem ist er auch besser für die Umwelt.', ar: 'حسنًا، أقتنع بذلك. بالإضافة إلى ذلك هي أفضل للبيئة أيضًا.' },
        { p: 'b', de: 'Genau! Und den alten Kühlschrank bringen wir zum Wertstoffhof, damit er richtig recycelt wird.', ar: 'بالضبط! والثلّاجة القديمة نأخذها إلى مركز إعادة التدوير، لكي يُعاد تدويرها بشكل صحيح.', d: ['Genau! Ich bin dagegen.', 'Genau! In diesem Punkt hast du nicht recht.'] }
      ]
    },
    {
      titel: 'Mit dem Auto oder mit dem Fahrrad?', titelAr: 'بالسيارة أم بالدرّاجة؟', a: 'Freundin Lea', b: 'Sie',
      sit: 'Ihre Freundin Lea fährt jeden Tag zwei Kilometer mit dem Auto zur Arbeit. Sie finden, dass sie lieber mit dem Fahrrad fahren sollte. Sie diskutieren.', sitAr: 'صديقتك ليا تذهب كل يوم كيلومترين بالسيارة إلى العمل. ترى أنّه من الأفضل أن تذهب بالدرّاجة. تتناقشان.',
      zeilen: [
        { p: 'b', de: 'Lea, warum fährst du eigentlich mit dem Auto? Es sind doch nur zwei Kilometer!', ar: 'ليا، لماذا تذهبين بالسيارة أصلًا؟ إنّها كيلومتران فقط!', d: ['Lea, das Huhn legt jeden Tag Eier.', 'Lea, die Wettervorhersage ist gut.'] },
        { p: 'a', de: 'Mit dem Auto bin ich schneller. Und ich komme nicht verschwitzt an.', ar: 'بالسيارة أكون أسرع. ولا أصل متعرّقة.' },
        { p: 'b', de: 'Das stimmt meiner Meinung nach nicht. In der Stadt ist man mit dem Fahrrad oft schneller, weil es so viel Verkehr gibt.', ar: 'هذا في رأيي غير صحيح. في المدينة يكون المرء غالبًا أسرع بالدرّاجة، لأنّ هناك زحامًا كبيرًا.', d: ['Das stimmt nicht. Es hat gehagelt.', 'Das stimmt nicht. Die Bevölkerung wächst.'] },
        { p: 'a', de: 'Vielleicht. Aber was ist, wenn es regnet?', ar: 'ربّما. لكن ماذا لو أمطرت؟' },
        { p: 'b', de: 'Dann kannst du den Bus nehmen. Trotzdem bin ich davon überzeugt, dass das Fahrrad die beste Alternative ist.', ar: 'إذن يمكنك أن تأخذي الحافلة. ومع ذلك أنا مقتنع بأنّ الدرّاجة هي أفضل بديل.', d: ['Dann kannst du einen Kühlschrank kaufen.', 'Dann ist das Rind auf dem Bauernhof.'] },
        { p: 'a', de: 'Warum ist dir das so wichtig?', ar: 'لماذا هذا مهمّ جدًّا بالنسبة لك؟' },
        { p: 'b', de: 'Einerseits produziert man weniger Abgase, andererseits bleibt man fit. Außerdem spart man Benzin.', ar: 'من ناحية ينتج المرء عوادم أقلّ، ومن ناحية أخرى يبقى لائقًا. بالإضافة إلى ذلك يوفّر البنزين.', d: ['Einerseits blitzt es, andererseits donnert es.', 'Einerseits ist die Milch frisch, andererseits nicht.'] },
        { p: 'a', de: 'Da hast du eigentlich recht. Ich versuche es nächste Woche mal.', ar: 'معك حقّ في الحقيقة. سأجرّب ذلك الأسبوع القادم.' },
        { p: 'b', de: 'Super! Wenn du willst, fahren wir am Montag zusammen, damit du den besten Weg kennenlernst.', ar: 'رائع! إذا أردت، نذهب معًا يوم الاثنين، لكي تتعرّفي على أفضل طريق.', d: ['Super! In diesem Punkt hast du nicht recht.', 'Super! Ich bin dagegen.'] }
      ]
    },
    {
      titel: 'Lebensmittel retten', titelAr: 'إنقاذ المواد الغذائية', a: 'Nachbarin Frau Yilmaz', b: 'Sie',
      sit: 'Ihre Nachbarin wirft oft Lebensmittel weg. Sie erzählen ihr von einer App, mit der man Lebensmittel retten kann. Sie stimmen ihr in einigen Punkten zu.', sitAr: 'جارتك ترمي مواد غذائية كثيرًا. تحكي لها عن تطبيق يمكن به إنقاذ المواد الغذائية. توافقها في بعض النقاط.',
      zeilen: [
        { p: 'a', de: 'Ach, schon wieder ist das Brot hart. Ich muss es wegwerfen.', ar: 'آه، الخبز صار ناشفًا مرّة أخرى. يجب أن أرميه.' },
        { p: 'b', de: 'Warten Sie! Aus hartem Brot kann man noch viel machen, zum Beispiel Fatta oder Brotsalat.', ar: 'انتظري! من الخبز الناشف يمكن صنع أشياء كثيرة، مثلًا فتّة أو سلطة خبز.', d: ['Warten Sie! Es blitzt draußen.', 'Warten Sie! Die Region ist sehr heiß.'] },
        { p: 'a', de: 'Stimmt, das macht meine Mutter auch. Aber ich habe keine Zeit zum Kochen.', ar: 'صحيح، أمّي تفعل ذلك أيضًا. لكن ليس عندي وقت للطبخ.' },
        { p: 'b', de: 'Das verstehe ich. Haben Sie schon von der App „Too Good To Go“ gehört? Damit kann man Lebensmittel retten.', ar: 'أفهم ذلك. هل سمعتِ عن تطبيق «Too Good To Go»؟ به يمكن إنقاذ المواد الغذائية.', d: ['Das verstehe ich. Der Donner ist laut.', 'Das verstehe ich. Ich hätte gern ein moderneres Handy.'] },
        { p: 'a', de: 'Nein. Wie funktioniert das?', ar: 'لا. كيف يعمل ذلك؟' },
        { p: 'b', de: 'Bäckereien und Restaurants verkaufen abends ihr übriges Essen sehr billig, damit es nicht im Müll landet.', ar: 'المخابز والمطاعم تبيع في المساء طعامها المتبقّي بسعر رخيص جدًّا، لكي لا ينتهي به المطاف في القمامة.', d: ['Bäckereien verkaufen Kühlschränke.', 'Bäckereien messen die Luftqualität.'] },
        { p: 'a', de: 'Das ist eine tolle Idee! Ich finde, jeder sollte weniger Lebensmittel wegwerfen.', ar: 'هذه فكرة رائعة! أرى أنّه يجب على كل شخص أن يرمي مواد غذائية أقلّ.' },
        { p: 'b', de: 'Da haben Sie völlig recht. Im Durchschnitt wirft jeder Deutsche 80 Kilo Lebensmittel pro Jahr weg.', ar: 'معكِ حقّ تمامًا. في المتوسّط يرمي كل ألمانيّ 80 كيلو من المواد الغذائية في السنة.', d: ['Da muss ich Ihnen leider widersprechen.', 'Da haben Sie recht. Es hat gehagelt.'] },
        { p: 'a', de: 'So viel? Dann installiere ich die App heute noch.', ar: 'كلّ هذا؟ إذن سأثبّت التطبيق اليوم.' }
      ]
    }
  ],

  /* Sprechkarten (DTZ / Goethe B1): Frage → Musterantwort auf B1-Niveau */
  fragen: [
    { stich: 'Umwelt?', q: 'Was tun Sie im Alltag für die Umwelt?', qa: 'ماذا تفعل في حياتك اليومية من أجل البيئة؟', a: 'Ich trenne den Müll und nehme eine Stofftasche mit, damit ich keine Plastiktüte brauche.', aa: 'أفرز القمامة وآخذ معي حقيبة قماش، لكي لا أحتاج إلى كيس بلاستيكيّ.' },
    { stich: 'Mülltrennung?', q: 'Wie finden Sie die Mülltrennung in Deutschland?', qa: 'ما رأيك في فرز القمامة في ألمانيا؟', a: 'Meiner Meinung nach ist sie sinnvoll, obwohl sie am Anfang kompliziert war.', aa: 'في رأيي هو مفيد، مع أنّه كان معقّدًا في البداية.' },
    { stich: 'Umwelt in Ägypten?', q: 'Welche Umweltprobleme gibt es in Ägypten?', qa: 'ما المشاكل البيئية في مصر؟', a: 'In Kairo ist die Luft wegen der vielen Autos schmutzig. Außerdem gibt es viel Plastikmüll.', aa: 'في القاهرة الهواء ملوّث بسبب السيارات الكثيرة. بالإضافة إلى ذلك توجد نفايات بلاستيكية كثيرة.' },
    { stich: 'Plastik?', q: 'Sollte man Plastiktüten verbieten?', qa: 'هل يجب منع الأكياس البلاستيكية؟', a: 'Ja, ich bin der Meinung, dass man sie verbieten sollte, weil sie im Meer landen.', aa: 'نعم، رأيي أنّه يجب منعها، لأنّها ينتهي بها المطاف في البحر.' },
    { stich: 'Bio?', q: 'Kaufen Sie Bio-Produkte?', qa: 'هل تشتري منتجات عضوية؟', a: 'Manchmal. Ich finde sie gut, allerdings sind sie oft teurer als normale Produkte.', aa: 'أحيانًا. أجدها جيدة، غير أنّها غالبًا أغلى من المنتجات العادية.' },
    { stich: 'Verkehrsmittel?', q: 'Welches Verkehrsmittel ist am umweltfreundlichsten?', qa: 'أيّ وسيلة مواصلات هي الأكثر صداقة للبيئة؟', a: 'Das Fahrrad ist die beste Alternative, da es keine Abgase produziert.', aa: 'الدرّاجة هي أفضل بديل، لأنّها لا تنتج عوادم.' },
    { stich: 'Lebensmittel?', q: 'Werfen Sie oft Lebensmittel weg?', qa: 'هل ترمي مواد غذائية كثيرًا؟', a: 'Nein, ich kaufe nur, was ich brauche. Aus hartem Brot mache ich zum Beispiel Fatta.', aa: 'لا، أشتري فقط ما أحتاجه. من الخبز الناشف أصنع مثلًا فتّة.' },
    { stich: 'Strom sparen?', q: 'Wie kann man zu Hause Strom sparen?', qa: 'كيف يمكن توفير الكهرباء في البيت؟', a: 'Man sollte das Licht ausmachen und den Stecker ziehen, um weniger Energie zu verbrauchen.', aa: 'يجب إطفاء النور وسحب القابس، لكي يستهلك المرء طاقة أقلّ.' },
    { stich: 'Klima?', q: 'Wie ist das Klima in Ihrer Heimat?', qa: 'كيف هو المناخ في بلدك؟', a: 'In Ägypten ist es im Sommer extrem heiß, während der Winter sehr mild ist.', aa: 'في مصر يكون الجوّ في الصيف حارًّا للغاية، بينما الشتاء معتدل جدًّا.' },
    { stich: 'Klimawandel?', q: 'Merken Sie etwas vom Klimawandel?', qa: 'هل تلاحظ شيئًا من تغيّر المناخ؟', a: 'Ja, die Sommer werden immer heißer. Deshalb brauchen viele Menschen eine Klimaanlage.', aa: 'نعم، الصيف يصبح أكثر حرارة باستمرار. لذلك يحتاج كثير من الناس إلى مكيّف.' },
    { stich: 'Aktion?', q: 'Kennen Sie eine Umweltaktion?', qa: 'هل تعرف حملة بيئية؟', a: 'Ja, bei uns gibt es ein Repair-Café. Ziel der Aktion ist, alte Geräte zu reparieren, anstatt sie wegzuwerfen.', aa: 'نعم، عندنا يوجد مقهى للتصليح. هدف الحملة هو إصلاح الأجهزة القديمة بدل رميها.' },
    { stich: 'Engagement?', q: 'Würden Sie sich für die Umwelt engagieren?', qa: 'هل كنت ستنشط من أجل البيئة؟', a: 'Ja, wenn ich mehr Zeit hätte, würde ich mich gern einer Gruppe anschließen.', aa: 'نعم، لو كان عندي وقت أكثر، لانضممت بكل سرور إلى مجموعة.' },
    { stich: 'Zustimmen?', q: 'Ihr Freund sagt: „Jeder sollte weniger Fleisch essen.“ Sie finden das auch.', qa: 'صديقك يقول: «يجب على كل شخص أن يأكل لحمًا أقلّ.» وأنت ترى ذلك أيضًا.', a: 'Das sehe ich auch so, denn für Fleisch braucht man sehr viel Wasser und Energie.', aa: 'أرى ذلك أيضًا، لأنّ اللحم يحتاج إلى ماء وطاقة كثيرة جدًّا.' },
    { stich: 'Widersprechen?', q: 'Ihre Kollegin sagt: „Umweltschutz ist nur Aufgabe der Politik.“ Sie sind anderer Meinung.', qa: 'زميلتك تقول: «حماية البيئة مهمّة السياسة فقط.» أنت لك رأي مختلف.', a: 'Da muss ich dir leider widersprechen. Ich finde, dass jeder im Alltag etwas tun kann.', aa: 'هنا يجب أن أعترض عليك للأسف. أرى أنّ كل شخص يستطيع أن يفعل شيئًا في حياته اليومية.' },
    { stich: 'Wetter?', q: 'Welches Wetter mögen Sie nicht?', qa: 'أيّ طقس لا تحبّه؟', a: 'Ich mag keinen Sturm, weil ich Angst vor Blitz und Donner habe.', aa: 'لا أحبّ العاصفة، لأنّي أخاف من البرق والرعد.' }
  ],

  /* Situationen für die Kapitelprüfung */
  sit: [
    { a: 'Ich bin der Meinung, dass wir weniger Plastik benutzen sollten.', d: ['Da hast du völlig recht.', 'Bei uns gibt es ein Repair-Café.', 'Ich sehe das etwas anders.'], s: 'In einer Diskussion werden Sie gefragt, was Sie über Plastik denken. Sie sagen Ihre eigene Meinung.', sa: 'في نقاش يسألونك ما رأيك في البلاستيك. تقول رأيك الخاصّ.' },
    { a: 'Ich bin nicht davon überzeugt, dass Bio-Produkte gesünder sind.', d: ['Dieser Ansicht bin ich auch.', 'Bei der Aktion geht es um saubere Luft.', 'Da hast du völlig recht.'], s: 'Jemand fragt, ob Bio-Produkte gesünder sind. Sie glauben das eigentlich nicht.', sa: 'أحد يسأل إن كانت المنتجات العضوية أكثر صحّة. أنت في الحقيقة لا تعتقد ذلك.' },
    { a: 'Das sehe ich auch so, denn …', d: ['Da muss ich dir leider widersprechen.', 'Ich habe schon von der Aktion „Saubere Strände“ gehört.', 'In diesem Punkt hast du nicht recht.'], s: 'Ihre Freundin sagt: „Wir sollten mehr Bäume pflanzen.“ Sie finden das auch und nennen einen Grund.', sa: 'صديقتك تقول: «يجب أن نزرع أشجارًا أكثر.» أنت ترى ذلك أيضًا وتذكر سببًا.' },
    { a: 'Da hast du völlig recht.', d: ['Ich sehe das etwas anders.', 'Ziel der Aktion ist, weniger Müll zu produzieren.', 'Das stimmt meiner Meinung nach nicht, denn …'], s: 'Ihr Bruder sagt: „Das Fahrrad ist in der Stadt praktischer als das Auto.“ Sie sind zu 100 Prozent seiner Meinung.', sa: 'أخوك يقول: «الدرّاجة في المدينة أكثر عملية من السيارة.» أنت موافق 100 بالمئة.' },
    { a: 'Dieser Ansicht bin ich auch.', d: ['In diesem Punkt hast du nicht recht.', 'Die Teilnehmer engagieren sich gegen Plastikmüll.', 'Da muss ich dir leider widersprechen.'], s: 'Ein Kollege meint, dass man weniger Fleisch essen sollte. Sie haben die gleiche Meinung.', sa: 'زميل يرى أنّه يجب أكل لحم أقلّ. عندك نفس الرأي.' },
    { a: 'Da muss ich dir leider widersprechen.', d: ['Da hast du völlig recht.', 'Bei uns gibt es ein Repair-Café.', 'Dieser Ansicht bin ich auch.'], s: 'Ihr Freund sagt: „Umweltschutz ist nur Aufgabe der Politik.“ Sie sind gar nicht seiner Meinung.', sa: 'صديقك يقول: «حماية البيئة مهمّة السياسة فقط.» أنت لست موافقًا إطلاقًا.' },
    { a: 'Ich sehe das etwas anders.', d: ['Das sehe ich auch so, denn …', 'Ich habe schon von der Aktion „Saubere Strände“ gehört.', 'Da hast du völlig recht.'], s: 'Ihre Kollegin sagt: „Elektroautos sind immer umweltfreundlich.“ Sie haben eine etwas andere Meinung.', sa: 'زميلتك تقول: «السيارات الكهربائية صديقة للبيئة دائمًا.» عندك رأي مختلف قليلًا.' },
    { a: 'In diesem Punkt hast du nicht recht.', d: ['Ich bin auch der Meinung, dass …', 'Man kann diese Aktion mit einem Flohmarkt vergleichen.', 'Dieser Ansicht bin ich auch.'], s: 'Ihr Freund sagt, dass Bio-Produkte im Supermarkt immer sehr teuer sind. Das ist falsch: Es gibt auch günstige.', sa: 'صديقك يقول إنّ المنتجات العضوية في السوبرماركت غالية جدًّا دائمًا. هذا خطأ: توجد أيضًا رخيصة.' },
    { a: 'Ich habe schon von der Aktion „Saubere Strände“ gehört.', d: ['Da muss ich dir leider widersprechen.', 'Da hast du völlig recht.', 'Ich bin nicht davon überzeugt, dass Bio-Produkte gesünder sind.'], s: 'Jemand fragt: „Kennst du die Aktion ‚Saubere Strände‘?“ Sie kennen sie schon.', sa: 'أحد يسأل: «هل تعرف حملة ‹شواطئ نظيفة›؟» أنت تعرفها بالفعل.' },
    { a: 'Bei uns gibt es ein Repair-Café.', d: ['In diesem Punkt hast du nicht recht.', 'Das sehe ich auch so, denn …', 'Ich bin der Meinung, dass wir weniger Plastik benutzen sollten.'], s: 'Sie erzählen, dass man in Ihrer Stadt kaputte Geräte gemeinsam reparieren kann.', sa: 'تحكي أنّه في مدينتك يمكن إصلاح الأجهزة المعطّلة معًا.' },
    { a: 'Die Teilnehmer engagieren sich gegen Plastikmüll.', d: ['Da hast du völlig recht.', 'Ich sehe das etwas anders.', 'Meiner Meinung nach ist das Fahrrad die beste Alternative.'], s: 'Sie erklären, was die Leute bei der Aktion machen: Sie kämpfen gegen Plastik in der Natur.', sa: 'تشرح ماذا يفعل الناس في الحملة: يكافحون ضدّ البلاستيك في الطبيعة.' },
    { a: 'Ziel der Aktion ist, weniger Müll zu produzieren.', d: ['Da muss ich dir leider widersprechen.', 'Dieser Ansicht bin ich auch.', 'Ich bin nicht davon überzeugt, dass Bio-Produkte gesünder sind.'], s: 'Die Kursleiterin fragt: „Was möchte die Aktion erreichen?“', sa: 'المعلّمة تسأل: «ماذا تريد الحملة أن تحقّق؟»' },
    { a: 'Man kann diese Aktion mit einem Flohmarkt vergleichen.', d: ['Da hast du völlig recht.', 'In diesem Punkt hast du nicht recht.', 'Ich stehe auf dem Standpunkt, dass jeder etwas tun muss.'], s: 'Sie möchten die Aktion „Kleidertausch“ erklären und sagen, dass sie ähnlich wie ein bekannter Markt ist.', sa: 'تريد أن تشرح حملة «تبادل الملابس» وتقول إنّها تشبه سوقًا معروفًا.' },
    { a: 'Meiner Meinung nach ist das Fahrrad die beste Alternative.', d: ['Da hast du völlig recht.', 'Bei der Aktion geht es um saubere Luft.', 'Da muss ich dir leider widersprechen.'], s: 'Die Kursleiterin fragt: „Welches Verkehrsmittel finden Sie für die Stadt am besten?“ Sie beginnen Ihre Antwort.', sa: 'المعلّمة تسأل: «أيّ وسيلة مواصلات تجدها الأفضل للمدينة؟» تبدأ إجابتك.' }
  ],

  /* Lückentexte für die Kapitelprüfung */
  texte: [
    {
      titel: 'Eine Aktion am Roten Meer', titelAr: 'حملة عند البحر الأحمر',
      text: 'In Hurghada gibt es eine tolle (1:Aktion): Jeden Monat sammeln Freiwillige Müll am Strand.\nViel Plastik (2:landet) im Meer und ist (3:schädlich) für Fische und Korallen.\nIm (4:Durchschnitt) helfen 150 Menschen mit. Auch viele Hotels (5:unterstützen) die Aktion.\nDie Teilnehmer wollen auch die Touristen (6:aufklären), damit weniger Müll entsteht.',
      bank: ['Aktion', 'aufklären', 'Donner', 'Durchschnitt', 'landet', 'mild', 'schädlich', 'unterstützen']
    },
    {
      titel: 'Meine Meinung', titelAr: 'رأيي',
      text: 'Mein Kollege meint, dass Umweltschutz nur Aufgabe der Politik ist.\nDa muss ich ihm leider (1:widersprechen). Meiner (2:Meinung) nach kann jeder etwas tun.\nIch fahre zum Beispiel mit dem Fahrrad, (3:um) Benzin zu sparen.\nAußerdem kaufe ich (4:regionale) Produkte, (5:damit) sie keinen langen Weg haben.\nIch bin (6:davon) überzeugt, dass auch kleine Schritte helfen.',
      bank: ['damit', 'davon', 'Meinung', 'neblig', 'regionale', 'um', 'widersprechen']
    }
  ]
};
