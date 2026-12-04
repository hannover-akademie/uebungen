/* Wortschatztrainer – Netzwerk neu A2, Kapitel 6 „Arbeitswelten“
   Quellen: Übungsbuch Lernwortschatz S. 80–81 + Kursbuch „kurz und klar“ S. 73.
   Schwerpunkt Sprechen: 5 Rollenspiele (gespraeche), 15 Sprechkarten (fragen), Dialoge.
   Buch: „eine Fahrtkarte für die Zweite Klasse“ → richtig: eine Fahrkarte für die zweite Klasse.
   t: n = Nomen, v = Verb, x = Wort, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe (nie Ablenker füreinander) */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['a2-6'] = {
  kurs: 'a2', k: 6, titel: 'Arbeitswelten', quelle: 'Lernwortschatz (ÜB S. 80–81) · kurz und klar (KB S. 73)',
  gruppen: [
    { de: 'Arbeitswelten', ar: 'عوالم العمل' },
    { de: 'am Bahnhof und am Schalter', ar: 'في المحطّة وعند الشبّاك' },
    { de: 'das Stadtprogramm', ar: 'برنامج المدينة (الفعاليات)' },
    { de: 'den Beruf wechseln', ar: 'تغيير المهنة' },
    { de: 'telefonieren', ar: 'الاتصال الهاتفيّ' },
    { de: 'die moderne Arbeitswelt', ar: 'عالم العمل الحديث' },
    { de: 'Redemittel: am Fahrkartenschalter, telefonieren', ar: 'تعبيرات: عند شبّاك التذاكر وفي الهاتف' },
    { de: 'andere wichtige Wörter und Wendungen', ar: 'كلمات وعبارات مهمة أخرى' }
  ],
  w: [
    // 0 Arbeitswelten
    { g: 0, t: 'n', de: 'die Tätigkeit', pl: 'die Tätigkeiten', ar: 'النشاط (المهمّة في العمل)', s: 'Meine wichtigste {Tätigkeit} im Büro ist Kunden beraten.', sa: 'أهمّ مهمّة لي في المكتب هي تقديم الاستشارة للعملاء.' },
    { g: 0, t: 'w', de: 'einen Termin einhalten', ar: 'يلتزم بموعد', s: 'Wir müssen den Termin {einhalten}: Die Arbeit muss bis Freitag fertig sein.', sa: 'يجب أن نلتزم بالموعد: العمل يجب أن يكون جاهزًا حتى الجمعة.' },
    { g: 0, t: 'v', de: 'beraten', f: 'er berät, hat beraten', ar: 'يقدّم الاستشارة', s: 'Die Verkäuferin {berät} die Kunden.', sa: 'البائعة تقدّم الاستشارة للزبائن.', konj: { ich: 'berate', du: 'berätst', er: 'berät', Sie: 'beraten' } },
    { g: 0, t: 'v', de: 'sich beeilen', f: 'hat sich beeilt', ar: 'يستعجل', s: 'Wir müssen uns {beeilen}, der Zug fährt in fünf Minuten!', sa: 'يجب أن نستعجل، القطار يغادر بعد خمس دقائق!', konj: { ich: 'beeile', du: 'beeilst', er: 'beeilt', Sie: 'beeilen' } },
    { g: 0, t: 'v', de: 'klappen', f: 'hat geklappt', ar: 'ينجح (يسير على ما يرام)', s: 'Der Computer ist kaputt, der Drucker auch. Heute {klappt} gar nichts!', sa: 'الكمبيوتر معطّل، والطابعة أيضًا. اليوم لا شيء ينجح!', konj: { ich: 'klappe', du: 'klappst', er: 'klappt', Sie: 'klappen' } },
    { g: 0, t: 'n', de: 'der Ärger', f: 'nur Singular', ar: 'المشاكل (الإزعاج)', s: 'Wenn du zu spät kommst, bekommst du {Ärger} mit dem Chef.', sa: 'إذا تأخّرت ستقع في مشاكل مع المدير.' },
    { g: 0, t: 'n', de: 'die Übersetzerin', pl: 'die Übersetzerinnen', ar: 'المترجمة', s: 'Die {Übersetzerin} übersetzt Texte aus dem Arabischen ins Deutsche.', sa: 'المترجمة تترجم نصوصًا من العربية إلى الألمانية.' },
    { g: 0, t: 'n', de: 'der Chirurg', pl: 'die Chirurgen', ar: 'الجرّاح', s: 'Der {Chirurg} macht jeden Tag drei Operationen.', sa: 'الجرّاح يُجري كل يوم ثلاث عمليات.' },
    { g: 0, t: 'n', de: 'das Herz', pl: 'die Herzen', ar: 'القلب', s: 'Das {Herz} pumpt das Blut durch den Körper.', sa: 'القلب يضخّ الدم في الجسم.' },
    { g: 0, t: 'n', de: 'die Oberärztin', pl: 'die Oberärztinnen', ar: 'كبيرة الأطبّاء', s: 'Die {Oberärztin} leitet das Team im Krankenhaus.', sa: 'كبيرة الأطبّاء تقود الفريق في المستشفى.' },
    { g: 0, t: 'n', de: 'der Leiter', pl: 'die Leiter', ar: 'المدير (رئيس القسم)', s: 'Herr Klein ist der {Leiter} von unserer Abteilung.', sa: 'السيد كلاين هو رئيس قسمنا.' },
    { g: 0, t: 'n', de: 'der Lastwagen', pl: 'die Lastwagen', sg: 'lkw', ar: 'الشاحنة', s: 'Der {Lastwagen} bringt die Möbel zur neuen Wohnung.', sa: 'الشاحنة تنقل الأثاث إلى الشقّة الجديدة.' },
    { g: 0, t: 'n', de: 'der Lkw', pl: 'die Lkws', f: 'kurz für: Lastkraftwagen', sg: 'lkw', ar: 'الشاحنة (اختصارًا)', s: 'Mein Bruder fährt einen {Lkw} durch ganz Europa.', sa: 'أخي يقود شاحنة عبر أوروبا كلّها.' },

    // 1 am Bahnhof und am Schalter
    { g: 1, t: 'n', de: 'die Bahn', pl: 'die Bahnen', ar: 'القطار (السكك الحديدية)', s: 'Ich fahre lieber mit der {Bahn} als mit dem Auto.', sa: 'أفضّل السفر بالقطار على السيارة.' },
    { g: 1, t: 'n', de: 'der Fahrplan', pl: 'die Fahrpläne', ar: 'جدول المواعيد', s: 'Auf dem {Fahrplan} steht: Der Zug fährt um 8:15 Uhr.', sa: 'في جدول المواعيد مكتوب: القطار يغادر الساعة 8:15.' },
    { g: 1, t: 'n', de: 'die Zugverbindung', pl: 'die Zugverbindungen', ar: 'خطّ القطار (الرحلة)', s: 'Gibt es eine direkte {Zugverbindung} von Hannover nach Wien?', sa: 'هل توجد رحلة قطار مباشرة من هانوفر إلى فيينا؟' },
    { g: 1, t: 'n', de: 'die Durchsage', pl: 'die Durchsagen', ar: 'الإعلان (عبر مكبّر الصوت)', s: 'Hör mal, die {Durchsage}: Der Zug hat 20 Minuten Verspätung.', sa: 'اسمع، الإعلان: القطار متأخّر 20 دقيقة.' },
    { g: 1, t: 'n', de: 'der Wagen', pl: 'die Wagen', ar: 'العربة (في القطار)', s: 'Unsere Plätze sind in {Wagen} 7.', sa: 'مقاعدنا في العربة رقم 7.' },
    { g: 1, t: 'n', de: 'die Geschäftsreise', pl: 'die Geschäftsreisen', ar: 'رحلة العمل', s: 'Mein Mann ist auf {Geschäftsreise} in München.', sa: 'زوجي في رحلة عمل في ميونخ.' },
    { g: 1, t: 'n', de: 'der Schalter', pl: 'die Schalter', ar: 'الشبّاك', s: 'Fahrkarten gibt es am {Schalter} oder am Automaten.', sa: 'التذاكر متوفّرة عند الشبّاك أو في الآلة.' },
    { g: 1, t: 'n', de: 'die Hinfahrt', pl: 'die Hinfahrten', sg: 'fahrt', ar: 'رحلة الذهاب', s: 'Die {Hinfahrt} ist am Montag, die Rückfahrt am Freitag.', sa: 'رحلة الذهاب يوم الاثنين، والعودة يوم الجمعة.' },
    { g: 1, t: 'n', de: 'die Rückfahrt', pl: 'die Rückfahrten', sg: 'fahrt', ar: 'رحلة العودة', s: 'Auf der {Rückfahrt} nach Hause habe ich geschlafen.', sa: 'في رحلة العودة إلى البيت نمت.' },
    { g: 1, t: 'v', de: 'zurückkommen', f: 'zurück|kommen, er kommt zurück, ist zurückgekommen', ar: 'يعود', s: 'Ich {komme} am Sonntagabend {zurück}.', sa: 'أعود مساء الأحد.' },
    { g: 1, t: 'w', de: 'hin und zurück', ar: 'ذهابًا وإيابًا', s: 'Eine Fahrkarte nach Berlin, bitte. Hin und {zurück}.', sa: 'تذكرة إلى برلين من فضلك. ذهابًا وإيابًا.' },
    { g: 1, t: 'x', de: 'einfach', f: 'Nur einfach, bitte! = keine Rückfahrt', ar: 'ذهاب فقط (تذكرة)', s: 'Ich brauche keine Rückfahrt. Nur {einfach}, bitte!', sa: 'لا أحتاج إلى عودة. ذهاب فقط من فضلك!' },
    { g: 1, t: 'n', de: 'die Klasse', pl: 'die Klassen', f: 'erste / zweite Klasse', ar: 'الدرجة (في القطار)', s: 'Eine Fahrkarte für die zweite {Klasse}, bitte.', sa: 'تذكرة للدرجة الثانية من فضلك.' },
    { g: 1, t: 'x', de: 'nebeneinander', ar: 'بجانب بعض', s: 'Wir reisen zu zweit. Haben Sie zwei Plätze {nebeneinander}?', sa: 'نسافر اثنين. هل عندكم مقعدان بجانب بعض؟' },
    { g: 1, t: 'n', de: 'der Gang', pl: 'die Gänge', ar: 'الممرّ', s: 'Möchten Sie am Fenster oder am {Gang} sitzen?', sa: 'هل تريد الجلوس بجانب النافذة أم بجانب الممرّ؟' },

    // 2 das Stadtprogramm
    { g: 2, t: 'n', de: 'das Stadtprogramm', pl: 'die Stadtprogramme', ar: 'برنامج فعاليات المدينة', s: 'Im {Stadtprogramm} stehen alle Konzerte und Feste vom Monat.', sa: 'في برنامج فعاليات المدينة توجد كل الحفلات والاحتفالات لهذا الشهر.' },
    { g: 2, t: 'n', de: 'die Ermäßigung', pl: 'die Ermäßigungen', ar: 'التخفيض', s: 'Studenten bekommen eine {Ermäßigung}: Das Ticket kostet nur fünf Euro.', sa: 'الطلاب يحصلون على تخفيض: التذكرة تكلّف خمسة يورو فقط.' },
    { g: 2, t: 'x', de: 'preiswert', ar: 'رخيص (سعره مناسب)', s: 'Das Restaurant ist gut und {preiswert}.', sa: 'المطعم جيد وأسعاره مناسبة.' },
    { g: 2, t: 'n', de: 'die Band', pl: 'die Bands', ar: 'الفرقة الموسيقية', s: 'Die {Band} spielt heute Abend im Park.', sa: 'الفرقة الموسيقية تعزف الليلة في الحديقة.' },
    { g: 2, t: 'n', de: 'der Musiker', pl: 'die Musiker', ar: 'الموسيقيّ', s: 'Der {Musiker} spielt Gitarre und Klavier.', sa: 'الموسيقيّ يعزف على الجيتار والبيانو.' },
    { g: 2, t: 'n', de: 'die Sängerin', pl: 'die Sängerinnen', ar: 'المغنّية', s: 'Umm Kulthum war eine sehr berühmte {Sängerin}.', sa: 'أمّ كلثوم كانت مغنّية مشهورة جدًّا.' },
    { g: 2, t: 'n', de: 'das Album', pl: 'die Alben', ar: 'الألبوم', s: 'Die Band hat ein neues {Album} mit zwölf Liedern.', sa: 'الفرقة عندها ألبوم جديد فيه اثنتا عشرة أغنية.' },
    { g: 2, t: 'x', de: 'fantastisch', ar: 'رائع (خياليّ)', s: 'Das Konzert war {fantastisch}! Alle haben getanzt.', sa: 'الحفل كان رائعًا! الجميع رقصوا.' },
    { g: 2, t: 'v', de: 'erleben', f: 'hat erlebt', ar: 'يعيش (تجربة)', s: 'Auf der Reise haben wir viel {erlebt}.', sa: 'في الرحلة عشنا تجارب كثيرة.', konj: { ich: 'erlebe', du: 'erlebst', er: 'erlebt', Sie: 'erleben' } },
    { g: 2, t: 'n', de: 'der Trainer', pl: 'die Trainer', ar: 'المدرّب', s: 'Der {Trainer} von unserer Fußballmannschaft ist sehr streng.', sa: 'مدرّب فريق كرة القدم عندنا صارم جدًّا.' },
    { g: 2, t: 'x', de: 'professionell', ar: 'محترف', s: 'Sie ist nicht nur Hobby-Sängerin, sie singt {professionell}.', sa: 'هي ليست مغنّية هاوية فقط، بل تغنّي باحتراف.' },

    // 3 den Beruf wechseln
    { g: 3, t: 'w', de: 'den Beruf wechseln', ar: 'يغيّر المهنة', s: 'Nach zehn Jahren im Büro möchte er den Beruf {wechseln}.', sa: 'بعد عشر سنوات في المكتب يريد أن يغيّر مهنته.' },
    { g: 3, t: 'n', de: 'der Berufswunsch', pl: 'die Berufswünsche', ar: 'المهنة المرغوبة', s: 'Mein {Berufswunsch} als Kind war Pilot.', sa: 'المهنة التي كنت أتمنّاها وأنا طفل كانت طيّارًا.' },
    { g: 3, t: 'x', de: 'beruflich', ar: 'مهنيًّا (بسبب العمل)', s: 'Ich bin {beruflich} oft in Berlin.', sa: 'أكون في برلين كثيرًا بسبب العمل.' },
    { g: 3, t: 'x', de: 'komplett', ar: 'تمامًا (بالكامل)', s: 'Mit 40 hat sie beruflich {komplett} neu angefangen.', sa: 'في سنّ الأربعين بدأت مهنيًّا من جديد تمامًا.' },
    { g: 3, t: 'n', de: 'der Neuanfang', pl: 'die Neuanfänge', ar: 'البداية الجديدة', s: 'Deutschland war für uns ein {Neuanfang}.', sa: 'ألمانيا كانت بالنسبة لنا بداية جديدة.' },
    { g: 3, t: 'x', de: 'selbstständig', f: 'sich selbstständig machen', ar: 'يعمل لحسابه الخاصّ', s: 'Er hat keinen Chef mehr. Er hat sich {selbstständig} gemacht.', sa: 'لم يعد عنده مدير. أصبح يعمل لحسابه الخاصّ.' },
    { g: 3, t: 'x', de: 'mehr', f: 'nicht mehr / kein … mehr', ar: 'بعد الآن (مع النفي)', s: 'Sie ist selbstständig und hat keinen Chef {mehr}.', sa: 'هي تعمل لحسابها الخاصّ ولم يعد عندها مدير.' },
    { g: 3, t: 'n', de: 'die Chance', pl: 'die Chancen', ar: 'الفرصة', s: 'Das ist eine große {Chance} für mich!', sa: 'هذه فرصة كبيرة بالنسبة لي!' },
    { g: 3, t: 'v', de: 'nutzen', f: 'hat genutzt · eine Chance nutzen', ar: 'يستغلّ', s: 'Du musst diese Chance {nutzen}!', sa: 'يجب أن تستغلّ هذه الفرصة!', konj: { ich: 'nutze', du: 'nutzt', er: 'nutzt', Sie: 'nutzen' } },
    { g: 3, t: 'n', de: 'die Umwelt', f: 'nur Singular', ar: 'البيئة', s: 'Plastiktüten sind schlecht für die {Umwelt}.', sa: 'الأكياس البلاستيكية سيئة للبيئة.' },
    { g: 3, t: 'n', de: 'das Plastik', f: 'nur Singular', ar: 'البلاستيك', s: 'Die Flasche ist nicht aus Glas, sie ist aus {Plastik}.', sa: 'الزجاجة ليست من زجاج، إنّها من بلاستيك.' },
    { g: 3, t: 'x', de: 'erfolgreich', ar: 'ناجح', s: 'Ihre Firma ist sehr {erfolgreich}. Sie hat schon 50 Mitarbeiter.', sa: 'شركتها ناجحة جدًّا. عندها 50 موظّفًا بالفعل.' },
    { g: 3, t: 'n', de: 'das Gehalt', pl: 'die Gehälter', ar: 'الراتب الشهريّ', s: 'In der neuen Firma bekomme ich ein höheres {Gehalt}.', sa: 'في الشركة الجديدة أحصل على راتب أعلى.' },
    { g: 3, t: 'n', de: 'das Risiko', pl: 'die Risiken', ar: 'المخاطرة', s: 'Eine eigene Firma ist immer ein {Risiko}.', sa: 'الشركة الخاصّة دائمًا مخاطرة.' },
    { g: 3, t: 'x', de: 'finanziell', ar: 'ماليّ', s: 'Das {finanzielle} Risiko war groß, aber es hat sich gelohnt.', sa: 'المخاطرة المالية كانت كبيرة، لكنّها كانت تستحقّ.' },
    { g: 3, t: 'v', de: 'bereuen', f: 'hat bereut', ar: 'يندم على', s: 'Ich habe meine Entscheidung nie {bereut}.', sa: 'لم أندم على قراري أبدًا.', konj: { ich: 'bereue', du: 'bereust', er: 'bereut', Sie: 'bereuen' } },
    { g: 3, t: 'n', de: 'die Freiheit', f: 'nur Singular', ar: 'الحرّية', s: 'Als Selbstständiger habe ich mehr {Freiheit}.', sa: 'كعامل لحسابي الخاصّ عندي حرّية أكبر.' },

    // 4 telefonieren
    { g: 4, t: 'n', de: 'das Telefonat', pl: 'die Telefonate', ar: 'المكالمة الهاتفية', s: 'Ich hatte heute schon zehn {Telefonate} mit Kunden.', sa: 'كانت عندي اليوم بالفعل عشر مكالمات مع عملاء.' },
    { g: 4, t: 'n', de: 'der Anrufer', pl: 'die Anrufer', ar: 'المتّصل', s: 'Der {Anrufer} hat seinen Namen nicht gesagt.', sa: 'المتّصل لم يقل اسمه.' },
    { g: 4, t: 'n', de: 'der Anrufbeantworter', pl: 'die Anrufbeantworter', ar: 'جهاز الردّ الآليّ', s: 'Niemand war zu Hause. Ich habe auf den {Anrufbeantworter} gesprochen.', sa: 'لم يكن أحد في البيت. تركت رسالة على جهاز الردّ الآليّ.' },
    { g: 4, t: 'v', de: 'sich konzentrieren', f: 'hat sich konzentriert', ar: 'يركّز', s: 'Bitte sei leise, ich muss mich {konzentrieren}.', sa: 'من فضلك كن هادئًا، يجب أن أركّز.', konj: { ich: 'konzentriere', du: 'konzentrierst', er: 'konzentriert', Sie: 'konzentrieren' } },
    { g: 4, t: 'x', de: 'deutlich', ar: 'بوضوح', s: 'Bitte sprechen Sie langsam und {deutlich}.', sa: 'من فضلك تكلّم ببطء وبوضوح.' },
    { g: 4, t: 'n', de: 'das Blatt', pl: 'die Blätter', ar: 'الورقة', s: 'Legen Sie vor dem Telefonat ein {Blatt} Papier und einen Stift bereit.', sa: 'جهّز قبل المكالمة ورقة وقلمًا.' },
    { g: 4, t: 'x', de: 'hektisch', ar: 'متوتّر (مستعجل)', s: 'Bleib ruhig und werde nicht {hektisch}!', sa: 'ابقَ هادئًا ولا تتوتّر!' },
    { g: 4, t: 'v', de: 'lächeln', f: 'hat gelächelt', ar: 'يبتسم', s: 'Am Telefon hört man es, wenn man {lächelt}.', sa: 'في الهاتف يُسمع ذلك عندما يبتسم المرء.', konj: { ich: 'lächle', du: 'lächelst', er: 'lächelt', Sie: 'lächeln' } },
    { g: 4, t: 'v', de: 'stören', f: 'hat gestört', ar: 'يزعج', s: 'Entschuldigung, {störe} ich? – Nein, kommen Sie herein.', sa: 'عفوًا، هل أزعجك؟ – لا، تفضّل بالدخول.', konj: { ich: 'störe', du: 'störst', er: 'stört', Sie: 'stören' } },
    { g: 4, t: 'w', de: 'außer Haus sein', ar: 'يكون خارج المكتب', s: 'Frau Berg ist heute {außer} Haus. Sie ist bei einem Kunden.', sa: 'السيدة بيرغ خارج المكتب اليوم. هي عند عميل.' },
    { g: 4, t: 'v', de: 'hinterlassen', f: 'er hinterlässt, hat hinterlassen', ar: 'يترك (رسالة)', s: 'Möchten Sie eine Nachricht {hinterlassen}?', sa: 'هل تريد أن تترك رسالة؟', konj: { ich: 'hinterlasse', du: 'hinterlässt', er: 'hinterlässt', Sie: 'hinterlassen' } },
    { g: 4, t: 'v', de: 'ausrichten', f: 'aus|richten, hat ausgerichtet', ar: 'يبلّغ (رسالة لشخص)', s: 'Können Sie ihm bitte etwas {ausrichten}? Ich komme morgen später.', sa: 'هل يمكنك أن تبلّغه شيئًا؟ سآتي غدًا متأخّرًا.' },
    { g: 4, t: 'v', de: 'zurückrufen', f: 'zurück|rufen, er ruft zurück, hat zurückgerufen', ar: 'يعاود الاتصال', s: 'Frau Berg {ruft} Sie heute Nachmittag {zurück}.', sa: 'السيدة بيرغ ستعاود الاتصال بك بعد الظهر.' },

    // 5 die moderne Arbeitswelt
    { g: 5, t: 'n', de: 'der Arbeitstag', pl: 'die Arbeitstage', ar: 'يوم العمل', s: 'Mein {Arbeitstag} beginnt um sieben und endet um vier.', sa: 'يوم عملي يبدأ الساعة السابعة وينتهي الساعة الرابعة.' },
    { g: 5, t: 'v', de: 'sich verändern', f: 'hat sich verändert', ar: 'يتغيّر', s: 'Durch Computer hat sich die Arbeitswelt stark {verändert}.', sa: 'بسبب الكمبيوتر تغيّر عالم العمل كثيرًا.', konj: { ich: 'verändere', du: 'veränderst', er: 'verändert', Sie: 'verändern' } },
    { g: 5, t: 'n', de: 'der Betrieb', pl: 'die Betriebe', ar: 'المنشأة (الشركة)', s: 'In unserem {Betrieb} arbeiten 200 Menschen.', sa: 'في منشأتنا يعمل 200 شخص.' },
    { g: 5, t: 'n', de: 'die Fabrik', pl: 'die Fabriken', ar: 'المصنع', s: 'In dieser {Fabrik} baut man Autos.', sa: 'في هذا المصنع تُصنع السيارات.' },
    { g: 5, t: 'n', de: 'die Maschine', pl: 'die Maschinen', ar: 'الآلة', s: 'Die {Maschine} macht 500 Flaschen in einer Stunde.', sa: 'الآلة تصنع 500 زجاجة في الساعة.' },
    { g: 5, t: 'n', de: 'der Roboter', pl: 'die Roboter', ar: 'الروبوت', s: 'In der Autofabrik arbeiten viele {Roboter}.', sa: 'في مصنع السيارات تعمل روبوتات كثيرة.' },
    { g: 5, t: 'n', de: 'die Digitalisierung', f: 'nur Singular', ar: 'التحوّل الرقميّ', s: 'Durch die {Digitalisierung} arbeiten viele Menschen von zu Hause.', sa: 'بسبب التحوّل الرقميّ يعمل كثير من الناس من البيت.' },
    { g: 5, t: 'x', de: 'virtuell', ar: 'افتراضيّ', s: 'Wir treffen uns nicht im Büro, sondern in einem {virtuellen} Raum.', sa: 'لا نلتقي في المكتب، بل في غرفة افتراضية.' },
    { g: 5, t: 'x', de: 'erreichbar', f: 'immer erreichbar sein', ar: 'يمكن الوصول إليه (متاح)', s: 'Muss man auch am Wochenende {erreichbar} sein?', sa: 'هل يجب أن يكون المرء متاحًا حتى في نهاية الأسبوع؟' },
    { g: 5, t: 'v', de: 'zunehmen', f: 'zu|nehmen, er nimmt zu, hat zugenommen', ar: 'يزداد', s: 'Die Arbeit am Computer {nimmt} jedes Jahr {zu}.', sa: 'العمل على الكمبيوتر يزداد كل عام.' },
    { g: 5, t: 'n', de: 'der Austausch', f: 'nur Singular', ar: 'التبادل', s: 'Der {Austausch} mit Kollegen ist mir wichtig.', sa: 'التبادل مع الزملاء مهمّ بالنسبة لي.' },
    { g: 5, t: 'n', de: 'die Zusammenarbeit', f: 'nur Singular', ar: 'التعاون', s: 'Danke für die gute {Zusammenarbeit}!', sa: 'شكرًا على التعاون الجيد!' },
    { g: 5, t: 'v', de: 'mithelfen', f: 'mit|helfen, er hilft mit, hat mitgeholfen', ar: 'يساعد (يشارك في المساعدة)', s: 'Alle Kinder {helfen} im Haushalt {mit}.', sa: 'كل الأطفال يشاركون في أعمال البيت.' },
    { g: 5, t: 'x', de: 'fest', f: 'kein festes Büro haben', ar: 'ثابت', s: 'Ich habe kein {festes} Büro. Ich arbeite mal hier, mal da.', sa: 'ليس عندي مكتب ثابت. أعمل مرّة هنا ومرّة هناك.' },
    { g: 5, t: 'x', de: 'befristet', ar: 'محدَّد المدّة', s: 'Mein Vertrag ist {befristet}, nur für ein Jahr.', sa: 'عقدي محدّد المدّة، لسنة واحدة فقط.' },
    { g: 5, t: 'x', de: 'mobil', ar: 'متنقّل', s: 'Mit dem Laptop kann ich {mobil} arbeiten, auch im Zug.', sa: 'باللابتوب أستطيع أن أعمل متنقّلًا، حتى في القطار.' },
    { g: 5, t: 'n', de: 'das Wissen', f: 'nur Singular', ar: 'المعرفة', s: 'Mit viel {Wissen} findet man leichter Arbeit.', sa: 'بمعرفة كثيرة يجد المرء عملًا بسهولة أكبر.' },
    { g: 5, t: 'n', de: 'die Kompetenz', pl: 'die Kompetenzen', ar: 'الكفاءة (المهارة)', s: 'Teamarbeit ist eine wichtige {Kompetenz}.', sa: 'العمل الجماعيّ كفاءة مهمّة.' },
    { g: 5, t: 'x', de: 'lebenslang', ar: 'مدى الحياة', s: 'Heute muss man {lebenslang} lernen.', sa: 'اليوم يجب على المرء أن يتعلّم مدى الحياة.' },
    { g: 5, t: 'x', de: 'problemlos', ar: 'بلا مشاكل', s: 'Die Fahrt war {problemlos}. Wir sind pünktlich angekommen.', sa: 'الرحلة كانت بلا مشاكل. وصلنا في الموعد.' },
    { g: 5, t: 'n', de: 'die Hausarbeit', pl: 'die Hausarbeiten', ar: 'الأعمال المنزلية', s: 'Kochen, waschen, putzen: Wir teilen uns die {Hausarbeit}.', sa: 'الطبخ والغسيل والتنظيف: نتقاسم الأعمال المنزلية.' },

    // 6 Redemittel (KB „kurz und klar“)
    { g: 6, t: 'w', de: 'Wann fährt der nächste Zug nach Berlin?', ar: 'متى يغادر القطار القادم إلى برلين؟' },
    { g: 6, t: 'w', de: 'Muss ich umsteigen?', ar: 'هل يجب أن أغيّر القطار؟' },
    { g: 6, t: 'w', de: 'Wann komme ich in Berlin an?', ar: 'متى أصل إلى برلين؟' },
    { g: 6, t: 'w', de: 'Bitte zwei Plätze nebeneinander.', ar: 'من فضلك مقعدان بجانب بعض.' },
    { g: 6, t: 'w', de: 'Was kostet die Fahrkarte?', ar: 'كم ثمن التذكرة؟' },
    { g: 6, t: 'w', de: 'Kann ich bitte mit Frau Berg sprechen?', ar: 'هل يمكنني من فضلك أن أتحدّث مع السيدة بيرغ؟' },
    { g: 6, t: 'w', de: 'Können Sie mich bitte mit Herrn Klein verbinden?', ar: 'هل يمكنك من فضلك أن تحوّلني إلى السيد كلاين؟' },
    { g: 6, t: 'w', de: 'Kann ich eine Nachricht hinterlassen?', ar: 'هل يمكنني أن أترك رسالة؟' },
    { g: 6, t: 'w', de: 'Können Sie mir bitte die Durchwahl geben?', ar: 'هل يمكنك من فضلك أن تعطيني الرقم المباشر؟' },
    { g: 6, t: 'w', de: 'Frau Berg ist gerade nicht am Platz.', ar: 'السيدة بيرغ ليست في مكانها الآن.' },
    { g: 6, t: 'w', de: 'Können Sie später noch einmal anrufen?', ar: 'هل يمكنك أن تتّصل مرّة أخرى لاحقًا؟' },

    // 7 andere wichtige Wörter und Wendungen
    { g: 7, t: 'w', de: 'in Ordnung', ar: 'حسنًا (موافق)', s: 'Wir treffen uns um acht. – In {Ordnung}!', sa: 'نلتقي الساعة الثامنة. – حسنًا!' },
    { g: 7, t: 'w', de: 'also gut', ar: 'حسنًا إذن', s: 'Du willst unbedingt ins Kino? {Also} gut, wir gehen.', sa: 'تريد السينما بأيّ ثمن؟ حسنًا إذن، سنذهب.' },
    { g: 7, t: 'w', de: 'auf keinen Fall', ar: 'أبدًا (بأيّ حال من الأحوال)', s: 'Das Wasser ist schmutzig. Trink es auf keinen {Fall}!', sa: 'الماء متّسخ. لا تشربه بأيّ حال من الأحوال!' },
    { g: 7, t: 'x', de: 'nun', ar: 'الآن (إذن)', s: 'Der Zug ist weg. Was machen wir {nun}?', sa: 'القطار ذهب. ماذا نفعل الآن؟' },
    { g: 7, t: 'x', de: 'möglich', ar: 'ممكن', s: 'Ist es {möglich}, den Termin auf Montag zu verschieben?', sa: 'هل من الممكن تأجيل الموعد إلى الاثنين؟' },
    { g: 7, t: 'x', de: 'häufig', ar: 'كثيرًا (بشكل متكرّر)', s: 'Der Zug hat {häufig} Verspätung, fast jeden Tag.', sa: 'القطار يتأخّر كثيرًا، تقريبًا كل يوم.' },
    { g: 7, t: 'x', de: 'komisch', ar: 'غريب', s: 'Das Essen riecht {komisch}. Ist es noch gut?', sa: 'رائحة الأكل غريبة. هل ما زال صالحًا؟' },
    { g: 7, t: 'x', de: 'unnötig', ar: 'غير ضروريّ', s: 'Viele Meetings sind {unnötig} und kosten nur Zeit.', sa: 'كثير من الاجتماعات غير ضرورية وتضيّع الوقت فقط.' },
    { g: 7, t: 'x', de: 'unter', f: 'Reservierungen unter + Nummer', ar: 'على (الرقم)', s: 'Reservierungen nur {unter} 0511 12 34 56.', sa: 'الحجوزات فقط على الرقم 0511 12 34 56.' },
    { g: 7, t: 'x', de: 'einige', ar: 'بعض (عدد من)', s: 'Ich habe noch {einige} Fragen zum Vertrag.', sa: 'ما زالت عندي بعض الأسئلة عن العقد.' },
    { g: 7, t: 'x', de: 'schwanger', ar: 'حامل', s: 'Meine Frau ist {schwanger}. Im Mai bekommen wir ein Baby.', sa: 'زوجتي حامل. في مايو سيولد طفلنا.' },
    { g: 7, t: 'n', de: 'das Bier', pl: 'die Biere', ar: 'البيرة', s: 'In Deutschland trinken viele Leute {Bier}.', sa: 'في ألمانيا يشرب كثير من الناس البيرة.' },
    { g: 7, t: 'n', de: 'der Schritt', pl: 'die Schritte', ar: 'الخطوة', s: 'Der erste {Schritt} ist immer der schwerste.', sa: 'الخطوة الأولى هي دائمًا الأصعب.' },
    { g: 7, t: 'n', de: 'der Feiertag', pl: 'die Feiertage', ar: 'العطلة الرسمية', s: 'Am 3. Oktober ist ein {Feiertag}. Die Geschäfte sind zu.', sa: 'يوم 3 أكتوبر عطلة رسمية. المحلّات مغلقة.' },
    { g: 7, t: 'n', de: 'das Jahrhundert', pl: 'die Jahrhunderte', ar: 'القرن', s: 'Die Kirche ist aus dem 14. {Jahrhundert}.', sa: 'الكنيسة من القرن الرابع عشر.' },
    { g: 7, t: 'v', de: 'werden', f: 'er wird, ist geworden', ar: 'يصبح', s: 'Mein Sohn möchte Arzt {werden}.', sa: 'ابني يريد أن يصبح طبيبًا.', konj: { ich: 'werde', du: 'wirst', er: 'wird', Sie: 'werden' } }
  ],

  /* Redemittel „kurz und klar“ (KB S. 73): Frage → passende Reaktion. k = Thema (Reaktionen mit anderem k sind falsch) */
  dialog: [
    { k: 'schalter', q: 'Wann möchten Sie fahren?', qa: 'متى تريد أن تسافر؟', r: 'Morgen Mittag, bitte.', ra: 'غدًا ظهرًا من فضلك.' },
    { k: 'schalter', q: 'Einfach oder hin und zurück?', qa: 'ذهاب فقط أم ذهابًا وإيابًا؟', r: 'Hin und zurück, bitte.', ra: 'ذهابًا وإيابًا من فضلك.' },
    { k: 'schalter', q: 'Möchten Sie erste oder zweite Klasse fahren?', qa: 'هل تريد السفر بالدرجة الأولى أم الثانية؟', r: 'Zweite Klasse, bitte.', ra: 'الدرجة الثانية من فضلك.' },
    { k: 'schalter', q: 'Möchten Sie einen Platz reservieren?', qa: 'هل تريد أن تحجز مقعدًا؟', r: 'Ja, am Fenster, bitte.', ra: 'نعم، بجانب النافذة من فضلك.' },
    { k: 'schalter', q: 'Haben Sie eine BahnCard?', qa: 'هل عندك بطاقة BahnCard؟', r: 'Nein, leider nicht.', ra: 'لا، للأسف.' },
    { k: 'schalter', q: 'Muss ich umsteigen?', qa: 'هل يجب أن أغيّر القطار؟', r: 'Ja, Sie müssen in Hannover umsteigen.', ra: 'نعم، يجب أن تغيّر القطار في هانوفر.' },
    { k: 'schalter', q: 'Wann fährt der nächste Zug nach Hamburg?', qa: 'متى يغادر القطار القادم إلى هامبورغ؟', r: 'Um 14:20 Uhr von Gleis 8.', ra: 'الساعة 14:20 من الرصيف رقم 8.' },
    { k: 'schalter', q: 'Was kostet die Fahrkarte?', qa: 'كم ثمن التذكرة؟', r: 'Das macht 59 Euro.', ra: 'المجموع 59 يورو.' },
    { k: 'telefon', q: 'Kann ich bitte mit Frau Berg sprechen?', qa: 'هل يمكنني أن أتحدّث مع السيدة بيرغ؟', r: 'Frau Berg ist gerade nicht am Platz.', ra: 'السيدة بيرغ ليست في مكانها الآن.' },
    { k: 'telefon', q: 'Können Sie mich bitte mit Herrn Klein verbinden?', qa: 'هل يمكنك أن تحوّلني إلى السيد كلاين؟', r: 'Herr Klein ist heute außer Haus.', ra: 'السيد كلاين خارج المكتب اليوم.' },
    { k: 'telefon', q: 'Kann ich eine Nachricht hinterlassen?', qa: 'هل يمكنني أن أترك رسالة؟', r: 'Natürlich. Was soll ich ausrichten?', ra: 'طبعًا. ماذا أبلّغه؟' },
    { k: 'telefon', q: 'Können Sie mir bitte die Durchwahl geben?', qa: 'هل يمكنك أن تعطيني الرقم المباشر؟', r: 'Ja, die Durchwahl ist 245.', ra: 'نعم، الرقم المباشر هو 245.' },
    { k: 'telefon', q: 'Kann Frau Berg mich zurückrufen?', qa: 'هل يمكن أن تعاود السيدة بيرغ الاتصال بي؟', r: 'Ja, sie ruft Sie heute Nachmittag zurück.', ra: 'نعم، ستعاود الاتصال بك بعد الظهر.' },
    { k: 'telefon', q: 'Mit wem kann ich denn sprechen?', qa: 'مع من يمكنني أن أتحدّث إذن؟', r: 'Ich gebe Ihnen die Nummer von Herrn Schmidt.', ra: 'سأعطيك رقم السيد شميت.' },
    { k: 'beruf', q: 'Was möchtest du werden?', qa: 'ماذا تريد أن تصبح؟', r: 'Ich möchte Krankenpfleger werden.', ra: 'أريد أن أصبح ممرّضًا.' },
    { k: 'beruf', q: 'Warum hast du den Beruf gewechselt?', qa: 'لماذا غيّرت مهنتك؟', r: 'Weil ich mehr Freiheit haben wollte.', ra: 'لأنّي أردت أن تكون لي حرّية أكبر.' },
    { k: 'beruf', q: 'Hast du deine Entscheidung bereut?', qa: 'هل ندمت على قرارك؟', r: 'Nein, auf keinen Fall. Ich bin sehr glücklich.', ra: 'لا، أبدًا. أنا سعيد جدًّا.' },
    { k: 'beruf', q: 'Ist dein Vertrag befristet?', qa: 'هل عقدك محدّد المدّة؟', r: 'Ja, er ist nur für ein Jahr.', ra: 'نعم، لسنة واحدة فقط.' }
  ],
  dialogThemen: {
    schalter: ['am Fahrkartenschalter', 'عند شبّاك التذاكر'],
    telefon: ['telefonieren im Beruf', 'الاتصال الهاتفيّ في العمل'],
    beruf: ['über den Beruf sprechen', 'الحديث عن المهنة']
  },

  /* Rollenspiele: Sie spielen B. d = zwei Sätze, die an dieser Stelle NICHT passen */
  gespraeche: [
    {
      titel: 'Am Fahrkartenschalter', titelAr: 'عند شبّاك التذاكر', a: 'Bahn-Mitarbeiterin', b: 'Sie',
      sit: 'Sie möchten am Freitag mit Ihrer Frau von Hannover nach München fahren und am Sonntag zurückkommen.', sitAr: 'تريد أن تسافر مع زوجتك يوم الجمعة من هانوفر إلى ميونخ وتعود يوم الأحد.',
      zeilen: [
        { p: 'a', de: 'Guten Tag! Was kann ich für Sie tun?', ar: 'نهارك سعيد! ماذا يمكنني أن أفعل لك؟' },
        { p: 'b', de: 'Guten Tag! Ich brauche zwei Fahrkarten nach München, bitte.', ar: 'نهارك سعيد! أحتاج إلى تذكرتين إلى ميونخ من فضلك.', d: ['Guten Tag! Kann ich bitte mit Frau Berg sprechen?', 'Guten Tag! Ich möchte den Beruf wechseln.'] },
        { p: 'a', de: 'Wann möchten Sie fahren?', ar: 'متى تريد أن تسافر؟' },
        { p: 'b', de: 'Am Freitag, am Vormittag.', ar: 'يوم الجمعة، قبل الظهر.', d: ['Zweite Klasse, bitte.', 'Mit meiner Frau.'] },
        { p: 'a', de: 'Einfach oder hin und zurück?', ar: 'ذهاب فقط أم ذهابًا وإيابًا؟' },
        { p: 'b', de: 'Hin und zurück, bitte. Wir kommen am Sonntag zurück.', ar: 'ذهابًا وإيابًا من فضلك. سنعود يوم الأحد.', d: ['Nur einfach. Wir bleiben für immer in Hannover.', 'Am Gang, bitte.'] },
        { p: 'a', de: 'Der Zug fährt um 9:31 Uhr von Gleis 12. Er fährt direkt nach München.', ar: 'القطار يغادر الساعة 9:31 من الرصيف رقم 12. يسافر مباشرة إلى ميونخ.' },
        { p: 'b', de: 'Super. Wann kommen wir in München an?', ar: 'رائع. متى نصل إلى ميونخ؟', d: ['Super. Muss ich mich beeilen? Ich bin schwanger.', 'Super. Ist Herr Klein außer Haus?'] },
        { p: 'a', de: 'Um 13:52 Uhr. Möchten Sie Plätze reservieren?', ar: 'الساعة 13:52. هل تريد أن تحجز مقاعد؟' },
        { p: 'b', de: 'Ja, bitte zwei Plätze nebeneinander, zweite Klasse.', ar: 'نعم، من فضلك مقعدان بجانب بعض، الدرجة الثانية.', d: ['Ja, bitte zwei Telefonate.', 'Nein, ich habe keine Durchwahl.'] },
        { p: 'a', de: 'Gern. Das macht zusammen 178 Euro.', ar: 'بكل سرور. المجموع 178 يورو.' },
        { p: 'b', de: 'Bekommen wir eine Ermäßigung? Meine Frau ist Studentin.', ar: 'هل نحصل على تخفيض؟ زوجتي طالبة.', d: ['Können Sie bitte die Band anrufen?', 'In Ordnung, ich rufe später zurück.'] },
        { p: 'a', de: 'Leider nicht. Nur mit BahnCard. Gute Reise!', ar: 'للأسف لا. فقط مع بطاقة BahnCard. رحلة سعيدة!' }
      ]
    },
    {
      titel: 'Am Telefon: Frau Berg ist nicht da', titelAr: 'في الهاتف: السيدة بيرغ غير موجودة', a: 'Firma Lange', b: 'Sie',
      sit: 'Sie rufen bei der Firma Lange an. Sie möchten mit Frau Berg über Ihr Vorstellungsgespräch sprechen.', sitAr: 'تتّصل بشركة لانغه. تريد أن تتحدّث مع السيدة بيرغ عن مقابلة عملك.',
      zeilen: [
        { p: 'a', de: 'Firma Lange, Schulz am Apparat. Guten Tag!', ar: 'شركة لانغه، شولتس على الخطّ. نهارك سعيد!' },
        { p: 'b', de: 'Guten Tag, hier ist Hassan. Kann ich bitte mit Frau Berg sprechen?', ar: 'نهارك سعيد، معك حسن. هل يمكنني من فضلك أن أتحدّث مع السيدة بيرغ؟', d: ['Guten Tag, eine Fahrkarte nach Berlin, bitte.', 'Guten Tag, ich bin schwanger.'] },
        { p: 'a', de: 'Das tut mir leid, Frau Berg ist heute außer Haus.', ar: 'أنا آسف، السيدة بيرغ خارج المكتب اليوم.' },
        { p: 'b', de: 'Schade. Kann ich eine Nachricht für sie hinterlassen?', ar: 'خسارة. هل يمكنني أن أترك لها رسالة؟', d: ['Schade. Wann fährt der nächste Zug?', 'Schade. Ich habe den Beruf gewechselt.'] },
        { p: 'a', de: 'Natürlich. Was soll ich ihr ausrichten?', ar: 'طبعًا. ماذا أبلّغها؟' },
        { p: 'b', de: 'Ich habe am Donnerstag ein Vorstellungsgespräch, aber ich bin krank. Ist ein anderer Termin möglich?', ar: 'عندي مقابلة عمل يوم الخميس، لكنّي مريض. هل موعد آخر ممكن؟', d: ['Ich möchte zwei Plätze nebeneinander.', 'Die Band spielt heute im Park.'] },
        { p: 'a', de: 'Ich schreibe es auf. Kann Frau Berg Sie morgen zurückrufen?', ar: 'سأكتب ذلك. هل يمكن أن تعاود السيدة بيرغ الاتصال بك غدًا؟' },
        { p: 'b', de: 'Ja, gern. Meine Nummer ist 0176 55 43 21.', ar: 'نعم، بكل سرور. رقمي 0176 55 43 21.', d: ['Ja, hin und zurück, bitte.', 'Ja, ich habe ein festes Büro.'] },
        { p: 'a', de: 'Ich wiederhole: 0176 55 43 21. Richtig?', ar: 'أكرّر: 0176 55 43 21. صحيح؟' },
        { p: 'b', de: 'Ja, genau. Können Sie mir bitte auch die Durchwahl von Frau Berg geben?', ar: 'نعم، بالضبط. هل يمكنك من فضلك أن تعطيني أيضًا الرقم المباشر للسيدة بيرغ؟', d: ['Ja, genau. Haben Sie eine BahnCard?', 'Ja, genau. Ich bereue nichts.'] },
        { p: 'a', de: 'Ja, das ist die 245. Auf Wiederhören!', ar: 'نعم، إنّه 245. مع السلامة!' },
        { p: 'b', de: 'Vielen Dank. Auf Wiederhören!', ar: 'شكرًا جزيلًا. مع السلامة!', d: ['Gute Reise!', 'Herzlichen Glückwunsch!'] }
      ]
    },
    {
      titel: 'Ein beruflicher Neuanfang', titelAr: 'بداية مهنية جديدة', a: 'Anna', b: 'Sie',
      sit: 'Sie haben in Ägypten als Lehrer gearbeitet. In Deutschland haben Sie sich als Übersetzer selbstständig gemacht. Ihre Freundin Anna fragt Sie.', sitAr: 'عملت في مصر معلّمًا. في ألمانيا أصبحت تعمل مترجمًا لحسابك الخاصّ. صديقتك آنا تسألك.',
      zeilen: [
        { p: 'a', de: 'Du warst doch in Ägypten Lehrer, oder? Was machst du jetzt?', ar: 'كنت معلّمًا في مصر، أليس كذلك؟ ماذا تفعل الآن؟' },
        { p: 'b', de: 'Jetzt bin ich Übersetzer. Ich habe mich selbstständig gemacht.', ar: 'الآن أنا مترجم. أصبحت أعمل لحسابي الخاصّ.', d: ['Jetzt bin ich am Gleis 12.', 'Jetzt habe ich eine Ermäßigung.'] },
        { p: 'a', de: 'Wow, das ist ja ein kompletter Neuanfang! Warum hast du den Beruf gewechselt?', ar: 'واو، هذه بداية جديدة تمامًا! لماذا غيّرت مهنتك؟' },
        { p: 'b', de: 'Weil ich hier nicht als Lehrer arbeiten durfte. Aber ich spreche gut Arabisch und Deutsch.', ar: 'لأنّه لم يُسمح لي أن أعمل معلّمًا هنا. لكنّي أتكلّم العربية والألمانية جيدًا.', d: ['Weil der Zug häufig Verspätung hat.', 'Weil ich zwei Plätze nebeneinander möchte.'] },
        { p: 'a', de: 'Und ist das nicht ein großes Risiko?', ar: 'أليست هذه مخاطرة كبيرة؟' },
        { p: 'b', de: 'Doch, finanziell schon. Aber ich habe mehr Freiheit und keinen Chef mehr.', ar: 'بلى، ماليًّا نعم. لكن عندي حرّية أكبر ولم يعد عندي مدير.', d: ['Doch, ich habe eine BahnCard.', 'Nein, die Durchwahl ist 245.'] },
        { p: 'a', de: 'Hast du die Entscheidung schon einmal bereut?', ar: 'هل ندمت على القرار من قبل؟' },
        { p: 'b', de: 'Nein, auf keinen Fall! Ich habe jeden Monat mehr Kunden.', ar: 'لا، أبدًا! عندي كل شهر عملاء أكثر.', d: ['Nein, ich habe ein Blatt Papier.', 'Ja, ich möchte am Fenster sitzen.'] },
        { p: 'a', de: 'Das freut mich! Dann bist du ja richtig erfolgreich.', ar: 'هذا يسعدني! إذن أنت ناجح فعلًا.' },
        { p: 'b', de: 'Danke! Man muss eben seine Chance nutzen.', ar: 'شكرًا! يجب على المرء ببساطة أن يستغلّ فرصته.', d: ['Danke! Der Zug fährt direkt.', 'Danke! Ich rufe Sie zurück.'] }
      ]
    },
    {
      titel: 'Die Durchsage: Der Zug hat Verspätung', titelAr: 'الإعلان: القطار متأخّر', a: 'Fahrgast', b: 'Sie',
      sit: 'Sie sind am Bahnhof. Eine Durchsage sagt: Der Zug nach Köln hat 40 Minuten Verspätung. Eine Frau neben Ihnen hat die Durchsage nicht verstanden.', sitAr: 'أنت في المحطّة. إعلان يقول: القطار إلى كولونيا متأخّر 40 دقيقة. امرأة بجانبك لم تفهم الإعلان.',
      zeilen: [
        { p: 'a', de: 'Entschuldigung, haben Sie die Durchsage verstanden? Es war so laut hier.', ar: 'عفوًا، هل فهمت الإعلان؟ كان المكان صاخبًا جدًّا.' },
        { p: 'b', de: 'Ja. Der Zug nach Köln hat 40 Minuten Verspätung.', ar: 'نعم. القطار إلى كولونيا متأخّر 40 دقيقة.', d: ['Ja. Frau Berg ist gerade nicht am Platz.', 'Ja. Ich habe mich selbstständig gemacht.'] },
        { p: 'a', de: 'Oh nein! Ich muss in Köln umsteigen. Dann bekomme ich meinen Anschluss nicht.', ar: 'أوه لا! يجب أن أغيّر القطار في كولونيا. إذن لن ألحق بقطاري التالي.' },
        { p: 'b', de: 'Fragen Sie am besten am Schalter. Vielleicht gibt es eine andere Zugverbindung.', ar: 'الأفضل أن تسألي عند الشبّاك. ربما توجد رحلة قطار أخرى.', d: ['Fragen Sie am besten im Krankenhaus.', 'Ich drücke Ihnen die Daumen für die Hochzeit.'] },
        { p: 'a', de: 'Gute Idee. Wo ist denn der Schalter?', ar: 'فكرة جيدة. أين الشبّاك إذن؟' },
        { p: 'b', de: 'Gleich da vorne, neben dem Café. Ich komme mit, ich muss auch nach Köln.', ar: 'هناك في الأمام مباشرة، بجانب المقهى. سآتي معك، فأنا أيضًا مسافر إلى كولونيا.', d: ['In der Fabrik, bei den Robotern.', 'Auf dem Anrufbeantworter.'] },
        { p: 'a', de: 'Das ist sehr nett von Ihnen! Fahren Sie beruflich nach Köln?', ar: 'هذا لطف كبير منك! هل تسافر إلى كولونيا بسبب العمل؟' },
        { p: 'b', de: 'Ja, ich bin auf Geschäftsreise. Ich habe heute Nachmittag einen wichtigen Termin.', ar: 'نعم، أنا في رحلة عمل. عندي بعد الظهر موعد مهمّ.', d: ['Ja, ich bin schwanger.', 'Nein, ich habe keinen Lkw.'] },
        { p: 'a', de: 'Hoffentlich schaffen Sie es pünktlich!', ar: 'أتمنّى أن تصل في الموعد!' },
        { p: 'b', de: 'Ich rufe meinen Kunden an. Er hilft mir sicher, wenn ich ihm Bescheid sage.', ar: 'سأتّصل بعميلي. سيساعدني بالتأكيد إذا أخبرته.', d: ['Ich lächle am Telefon.', 'Ich bin kein Musiker.'] }
      ]
    },
    {
      titel: 'Arbeiten in der modernen Welt', titelAr: 'العمل في العالم الحديث', a: 'Herr Lehmann', b: 'Sie',
      sit: 'Ihr Kollege Herr Lehmann (60 Jahre) spricht mit Ihnen über die Arbeit früher und heute.', sitAr: 'زميلك السيد ليمان (60 سنة) يتحدّث معك عن العمل في الماضي واليوم.',
      zeilen: [
        { p: 'a', de: 'Früher hatte jeder ein festes Büro. Heute arbeiten viele von zu Hause. Wie finden Sie das?', ar: 'في الماضي كان لكل شخص مكتب ثابت. اليوم يعمل كثيرون من البيت. ما رأيك في ذلك؟' },
        { p: 'b', de: 'Ich finde es gut, dass man mobil arbeiten kann. Man spart viel Zeit.', ar: 'أجد من الجيد أنّ المرء يستطيع العمل متنقّلًا. يوفّر المرء وقتًا كثيرًا.', d: ['Ich finde, der Zug nach Köln ist zu spät.', 'Hin und zurück, bitte.'] },
        { p: 'a', de: 'Aber fehlt Ihnen nicht der Austausch mit den Kollegen?', ar: 'لكن ألا ينقصك التبادل مع الزملاء؟' },
        { p: 'b', de: 'Doch, ein bisschen. Deshalb bin ich zweimal pro Woche im Büro.', ar: 'بلى، قليلًا. لذلك أكون في المكتب مرّتين في الأسبوع.', d: ['Doch, ich habe kein Gehalt.', 'Nein, ich bin Musiker.'] },
        { p: 'a', de: 'Und müssen Sie immer erreichbar sein?', ar: 'وهل يجب أن تكون متاحًا دائمًا؟' },
        { p: 'b', de: 'Nein, auf keinen Fall. Nach 18 Uhr mache ich das Handy aus.', ar: 'لا، أبدًا. بعد الساعة السادسة أُطفئ الهاتف.', d: ['Nein, ich brauche keine Ermäßigung.', 'Ja, am Gang, bitte.'] },
        { p: 'a', de: 'Sehr vernünftig! Und was denken Sie über Roboter in den Fabriken?', ar: 'تصرّف عاقل جدًّا! وما رأيك في الروبوتات في المصانع؟' },
        { p: 'b', de: 'Ich glaube, dass sie viele Arbeiten übernehmen. Deshalb muss man lebenslang lernen.', ar: 'أعتقد أنّها ستتولّى أعمالًا كثيرة. لذلك يجب على المرء أن يتعلّم مدى الحياة.', d: ['Ich glaube, dass Frau Berg außer Haus ist.', 'Ich glaube, dass der Wagen 7 voll ist.'] },
        { p: 'a', de: 'Da haben Sie recht. Die Arbeitswelt verändert sich wirklich schnell.', ar: 'معك حقّ في ذلك. عالم العمل يتغيّر بسرعة فعلًا.' }
      ]
    }
  ],

  /* Sprechkarten (wie Goethe A2 Sprechen Teil 1): Stichwort → Frage → Musterantwort */
  fragen: [
    { stich: 'Beruf?', q: 'Was bist du von Beruf?', qa: 'ما مهنتك؟', a: 'Ich bin Elektriker. Ich arbeite in einem kleinen Betrieb.', aa: 'أنا كهربائيّ. أعمل في منشأة صغيرة.' },
    { stich: 'Arbeitstag?', q: 'Wie sieht dein Arbeitstag aus?', qa: 'كيف يبدو يوم عملك؟', a: 'Ich fange um sieben an und mache um vier Feierabend.', aa: 'أبدأ الساعة السابعة وأنهي العمل الساعة الرابعة.' },
    { stich: 'Berufswunsch?', q: 'Was war als Kind dein Berufswunsch?', qa: 'ماذا كانت مهنتك المرغوبة وأنت طفل؟', a: 'Ich wollte Fußballspieler werden.', aa: 'كنت أريد أن أصبح لاعب كرة قدم.' },
    { stich: 'Beruf wechseln?', q: 'Möchtest du einmal den Beruf wechseln?', qa: 'هل تريد أن تغيّر مهنتك يومًا ما؟', a: 'Ja, ich möchte gern Krankenpfleger werden.', aa: 'نعم، أودّ أن أصبح ممرّضًا.' },
    { stich: 'Selbstständig?', q: 'Möchtest du dich selbstständig machen?', qa: 'هل تريد أن تعمل لحسابك الخاصّ؟', a: 'Vielleicht später. Jetzt ist mir das finanzielle Risiko zu groß.', aa: 'ربما فيما بعد. الآن المخاطرة المالية كبيرة جدًّا بالنسبة لي.' },
    { stich: 'Kollegen?', q: 'Wie ist die Zusammenarbeit mit deinen Kollegen?', qa: 'كيف هو التعاون مع زملائك؟', a: 'Sehr gut. Wir helfen uns gegenseitig.', aa: 'جيد جدًّا. نساعد بعضنا بعضًا.' },
    { stich: 'Homeoffice?', q: 'Kannst du von zu Hause arbeiten?', qa: 'هل تستطيع أن تعمل من البيت؟', a: 'Nein, ich muss jeden Tag in die Fabrik.', aa: 'لا، يجب أن أذهب إلى المصنع كل يوم.' },
    { stich: 'Erreichbar?', q: 'Bist du nach der Arbeit für deinen Chef erreichbar?', qa: 'هل أنت متاح لمديرك بعد العمل؟', a: 'Nur wenn es dringend ist. Sonst ist mein Handy aus.', aa: 'فقط عندما يكون الأمر عاجلًا. وإلّا فهاتفي مُطفأ.' },
    { stich: 'Zug?', q: 'Fährst du oft mit dem Zug?', qa: 'هل تسافر بالقطار كثيرًا؟', a: 'Ja, ich besuche oft meinen Bruder in Köln. Ich fahre immer zweite Klasse.', aa: 'نعم، أزور أخي في كولونيا كثيرًا. أسافر دائمًا بالدرجة الثانية.' },
    { stich: 'Fenster oder Gang?', q: 'Sitzt du im Zug lieber am Fenster oder am Gang?', qa: 'هل تفضّل الجلوس في القطار بجانب النافذة أم الممرّ؟', a: 'Am Fenster, weil ich gern die Landschaft sehe.', aa: 'بجانب النافذة، لأنّي أحبّ أن أرى المناظر الطبيعية.' },
    { stich: 'Geschäftsreise?', q: 'Machst du manchmal Geschäftsreisen?', qa: 'هل تقوم أحيانًا برحلات عمل؟', a: 'Ja, zweimal im Jahr fahre ich zu einer Messe.', aa: 'نعم، مرّتين في السنة أذهب إلى معرض تجاريّ.' },
    { stich: 'Telefonieren?', q: 'Telefonierst du gern auf Deutsch?', qa: 'هل تحبّ الاتصال الهاتفيّ بالألمانية؟', a: 'Nicht so gern. Ich bin oft nervös, aber ich spreche langsam und deutlich.', aa: 'ليس كثيرًا. أكون قلقًا غالبًا، لكنّي أتكلّم ببطء ووضوح.' },
    { stich: 'Konzert?', q: 'Gehst du gern auf Konzerte?', qa: 'هل تحبّ الذهاب إلى الحفلات الموسيقية؟', a: 'Ja, besonders wenn eine arabische Band spielt.', aa: 'نعم، خاصّةً عندما تعزف فرقة عربية.' },
    { stich: 'Feiertag?', q: 'Was machst du an einem Feiertag?', qa: 'ماذا تفعل في يوم العطلة الرسمية؟', a: 'Ich schlafe lange und besuche Freunde.', aa: 'أنام طويلًا وأزور الأصدقاء.' },
    { stich: 'Lernen?', q: 'Muss man heute lebenslang lernen?', qa: 'هل يجب على المرء اليوم أن يتعلّم مدى الحياة؟', a: 'Ja, ich glaube schon, weil sich die Arbeitswelt schnell verändert.', aa: 'نعم، أعتقد ذلك، لأنّ عالم العمل يتغيّر بسرعة.' }
  ],

  /* Situationen für die Kapitelprüfung: a = richtige Wendung (= Eintrag in w), d = 3 Ablenker, die in der Situation NICHT passen */
  sit: [
    { a: 'Wann fährt der nächste Zug nach Berlin?', d: ['Frau Berg ist gerade nicht am Platz.', 'Kann ich eine Nachricht hinterlassen?', 'Können Sie später noch einmal anrufen?'], s: 'Sie sind am Bahnhof und möchten so schnell wie möglich nach Berlin fahren. Sie fragen am Schalter:', sa: 'أنت في المحطّة وتريد أن تسافر إلى برلين بأسرع ما يمكن. تسأل عند الشبّاك:' },
    { a: 'Muss ich umsteigen?', d: ['Können Sie mir bitte die Durchwahl geben?', 'Frau Berg ist gerade nicht am Platz.', 'Bitte zwei Plätze nebeneinander.'], s: 'Sie möchten wissen: Fährt der Zug direkt, oder brauche ich einen zweiten Zug?', sa: 'تريد أن تعرف: هل القطار مباشر، أم أحتاج إلى قطار ثانٍ؟' },
    { a: 'Wann komme ich in Berlin an?', d: ['Kann ich eine Nachricht hinterlassen?', 'Bitte zwei Plätze nebeneinander.', 'Können Sie später noch einmal anrufen?'], s: 'Ihr Freund holt Sie in Berlin am Bahnhof ab. Sie möchten ihm die Uhrzeit sagen. Was fragen Sie am Schalter?', sa: 'صديقك سيأخذك من محطّة برلين. تريد أن تخبره بالوقت. ماذا تسأل عند الشبّاك؟' },
    { a: 'Bitte zwei Plätze nebeneinander.', d: ['Muss ich umsteigen?', 'Frau Berg ist gerade nicht am Platz.', 'Können Sie mir bitte die Durchwahl geben?'], s: 'Sie reisen mit Ihrer Tochter und möchten im Zug zusammen sitzen.', sa: 'تسافر مع ابنتك وتريدان الجلوس معًا في القطار.' },
    { a: 'Was kostet die Fahrkarte?', d: ['Kann ich bitte mit Frau Berg sprechen?', 'Bitte zwei Plätze nebeneinander.', 'Frau Berg ist gerade nicht am Platz.'], s: 'Sie möchten den Preis für die Reise nach Köln wissen.', sa: 'تريد أن تعرف سعر الرحلة إلى كولونيا.' },
    { a: 'Kann ich bitte mit Frau Berg sprechen?', d: ['Frau Berg ist gerade nicht am Platz.', 'Was kostet die Fahrkarte?', 'Muss ich umsteigen?'], s: 'Sie rufen in einer Firma an. Sie möchten Frau Berg sprechen.', sa: 'تتّصل بشركة. تريد التحدّث مع السيدة بيرغ.' },
    { a: 'Können Sie mich bitte mit Herrn Klein verbinden?', d: ['Wann komme ich in Berlin an?', 'Frau Berg ist gerade nicht am Platz.', 'Bitte zwei Plätze nebeneinander.'], s: 'Am Telefon ist die Zentrale der Firma. Sie möchten, dass die Frau Ihr Telefonat zu Herrn Klein weitergibt.', sa: 'على الهاتف موظّفة الاستقبال في الشركة. تريد أن تحوّل مكالمتك إلى السيد كلاين.' },
    { a: 'Kann ich eine Nachricht hinterlassen?', d: ['Frau Berg ist gerade nicht am Platz.', 'Muss ich umsteigen?', 'Was kostet die Fahrkarte?'], s: 'Herr Klein ist nicht da. Sie möchten, dass die Kollegin ihm etwas sagt.', sa: 'السيد كلاين غير موجود. تريد أن تقول له زميلته شيئًا.' },
    { a: 'Können Sie mir bitte die Durchwahl geben?', d: ['Frau Berg ist gerade nicht am Platz.', 'Was kostet die Fahrkarte?', 'Bitte zwei Plätze nebeneinander.'], s: 'Sie möchten Frau Berg das nächste Mal direkt anrufen, ohne Zentrale.', sa: 'تريد أن تتّصل بالسيدة بيرغ في المرّة القادمة مباشرة، بدون موظّفة الاستقبال.' },
    { a: 'Frau Berg ist gerade nicht am Platz.', d: ['Kann ich bitte mit Frau Berg sprechen?', 'Kann ich eine Nachricht hinterlassen?', 'Muss ich umsteigen?'], s: 'Sie arbeiten in einer Firma. Ein Kunde möchte Ihre Kollegin Frau Berg sprechen, aber sie ist kurz in der Küche.', sa: 'تعمل في شركة. عميل يريد التحدّث مع زميلتك السيدة بيرغ، لكنّها في المطبخ قليلًا.' },
    { a: 'Können Sie später noch einmal anrufen?', d: ['Kann ich eine Nachricht hinterlassen?', 'Wann fährt der nächste Zug nach Berlin?', 'Kann ich bitte mit Frau Berg sprechen?'], s: 'Ein Anrufer möchte Ihren Chef sprechen. Ihr Chef ist in einer Stunde wieder da.', sa: 'متّصل يريد التحدّث مع مديرك. مديرك سيعود بعد ساعة.' }
  ],

  /* Lückentexte für die Kapitelprüfung: (n:Lösung) im Text, bank = Auswahl für alle Lücken (jedes Wort passt nur an EINE Stelle) */
  texte: [
    {
      titel: 'Eine Geschäftsreise', titelAr: 'رحلة عمل',
      text: 'Nächste Woche bin ich auf (1:Geschäftsreise) in Frankfurt. Am Schalter habe ich eine Fahrkarte hin und (2:zurück) gekauft.\nIch fahre zweite (3:Klasse) und sitze am Fenster.\nDer Zug fährt direkt, ich muss nicht (4:umsteigen). Hoffentlich hat er keine Verspätung! Am Freitag (5:komme) ich zurück.',
      bank: ['Band', 'Geschäftsreise', 'Klasse', 'komme', 'Plastik', 'umsteigen', 'zurück']
    },
    {
      titel: 'Mein Neuanfang', titelAr: 'بدايتي الجديدة',
      text: 'In Ägypten war ich Lehrer. In Deutschland wollte ich den Beruf (1:wechseln). Jetzt bin ich (2:selbstständig) und arbeite als Übersetzer.\nDas finanzielle (3:Risiko) war groß, aber ich habe meine Entscheidung nie (4:bereut).\nIch habe keinen Chef mehr und viel mehr (5:Freiheit). Man muss seine (6:Chance) nutzen!',
      bank: ['bereut', 'Chance', 'Durchsage', 'Freiheit', 'Gang', 'Risiko', 'selbstständig', 'wechseln']
    }
  ]
};
