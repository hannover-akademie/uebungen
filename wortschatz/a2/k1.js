/* Wortschatztrainer – Netzwerk neu A2, Kapitel 1 „Und was machst du?“
   Quellen: Übungsbuch Lernwortschatz S. 16–17 + Kursbuch „kurz und klar“ S. 17.
   Schwerpunkt Sprechen: 5 Rollenspiele (gespraeche), 15 Sprechkarten (fragen), Dialoge.
   Zusätzlich aus dem Kapitel: verheiratet, ledig, die Speisekarte, Redemittel „sich vorstellen“, „sich verabreden“, „zusagen / absagen / nachfragen“.
   Buch: der Bankkaufmann, Plural „die Bankkaufmänner“ (üblich auch: die Bankkaufleute).
   t: n = Nomen, v = Verb, x = Wort, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe (nie Ablenker füreinander) */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['a2-1'] = {
  kurs: 'a2', k: 1, titel: 'Und was machst du?', quelle: 'Lernwortschatz (ÜB S. 16–17) · kurz und klar (KB S. 17)',
  gruppen: [
    { de: 'Familie', ar: 'العائلة' },
    { de: 'Beruf und Uni', ar: 'المهنة والجامعة' },
    { de: 'wohnen', ar: 'السكن' },
    { de: 'Freizeit', ar: 'وقت الفراغ' },
    { de: 'im Restaurant', ar: 'في المطعم' },
    { de: 'mit allen Sinnen lernen', ar: 'التعلّم بكل الحواس' },
    { de: 'Redemittel: sich vorstellen und verabreden', ar: 'تعبيرات: التعريف بالنفس وتحديد موعد' },
    { de: 'andere wichtige Wörter und Wendungen', ar: 'كلمات وعبارات مهمة أخرى' }
  ],
  w: [
    // 0 Familie
    { g: 0, t: 'w', de: 'geboren sein', f: 'er ist geboren', ar: 'وُلِد', s: 'Ich {bin} 1995 in Kairo geboren.', sa: 'وُلدت عام 1995 في القاهرة.' },
    { g: 0, t: 'x', de: 'verheiratet', ar: 'متزوّج', s: 'Er hat eine Frau und zwei Kinder. Er ist {verheiratet}.', sa: 'عنده زوجة وطفلان. هو متزوّج.' },
    { g: 0, t: 'x', de: 'ledig', ar: 'أعزب', s: 'Ich habe keinen Mann und keine Kinder. Ich bin {ledig}.', sa: 'ليس لي زوج ولا أطفال. أنا عزباء.' },
    { g: 0, t: 'x', de: 'geschieden', ar: 'مطلَّق', s: 'Sie ist nicht mehr verheiratet. Sie ist {geschieden}.', sa: 'لم تعد متزوّجة. هي مطلّقة.' },
    { g: 0, t: 'v', de: 'heiraten', f: 'hat geheiratet', ar: 'يتزوّج', s: 'Meine Schwester {heiratet} im Juni.', sa: 'أختي تتزوّج في يونيو.', konj: { ich: 'heirate', du: 'heiratest', er: 'heiratet', Sie: 'heiraten' } },
    { g: 0, t: 'n', de: 'die Hochzeit', pl: 'die Hochzeiten', ar: 'الفرح (حفل الزفاف)', s: 'Wir feiern die {Hochzeit} mit 200 Gästen.', sa: 'نحتفل بالفرح مع 200 ضيف.' },
    { g: 0, t: 'x', de: 'romantisch', ar: 'رومانسيّ', s: 'Ein Abendessen am Nil ist sehr {romantisch}.', sa: 'العشاء على النيل رومانسيّ جدًّا.' },
    { g: 0, t: 'n', de: 'der Rentner', pl: 'die Rentner', ar: 'المتقاعد', s: 'Mein Opa arbeitet nicht mehr. Er ist {Rentner}.', sa: 'جدّي لم يعد يعمل. هو متقاعد.' },
    { g: 0, t: 'n', de: 'die Rentnerin', pl: 'die Rentnerinnen', ar: 'المتقاعدة', s: 'Meine Oma ist 70 Jahre alt und {Rentnerin}.', sa: 'جدّتي عمرها 70 سنة وهي متقاعدة.' },

    // 1 Beruf und Uni
    { g: 1, t: 'n', de: 'die Ausbildung', pl: 'die Ausbildungen', ar: 'التدريب المهنيّ', s: 'Sie macht eine {Ausbildung} als Bankkauffrau.', sa: 'هي تقوم بتدريب مهنيّ لتصبح موظّفة بنك.' },
    { g: 1, t: 'v', de: 'abschließen', f: 'ab|schließen, er schließt ab, hat abgeschlossen', ar: 'يُنهي (بنجاح)', s: 'Sie {hat} ihre Ausbildung {abgeschlossen}.', sa: 'لقد أنهت تدريبها المهنيّ.' },
    { g: 1, t: 'v', de: 'beenden', f: 'hat beendet', ar: 'يُنهي', s: 'Ich {beende} mein Studium im Sommer.', sa: 'أنهي دراستي في الصيف.', konj: { ich: 'beende', du: 'beendest', er: 'beendet', Sie: 'beenden' } },
    { g: 1, t: 'n', de: 'die Arbeit', ar: 'العمل (المجهود)', s: 'Wir haben die ganze Wohnung renoviert. Das war viel {Arbeit}!', sa: 'جدّدنا الشقّة كلها. كان ذلك عملًا كثيرًا!' },
    { g: 1, t: 'n', de: 'die Überstunde', pl: 'die Überstunden', ar: 'ساعة العمل الإضافية', s: 'Diese Woche habe ich zehn {Überstunden} gemacht.', sa: 'هذا الأسبوع عملت عشر ساعات إضافية.' },
    { g: 1, t: 'n', de: 'der Augenoptiker', pl: 'die Augenoptiker', ar: 'أخصّائيّ البصريات (النظّاراتيّ)', s: 'Der {Augenoptiker} verkauft Brillen.', sa: 'أخصّائيّ البصريات يبيع النظّارات.' },
    { g: 1, t: 'n', de: 'die Augenoptikerin', pl: 'die Augenoptikerinnen', ar: 'أخصّائية البصريات', s: 'Die {Augenoptikerin} macht einen Sehtest.', sa: 'أخصّائية البصريات تُجري اختبار نظر.' },
    { g: 1, t: 'n', de: 'der Bankkaufmann', pl: 'die Bankkaufmänner', f: 'Plural: die Bankkaufmänner / die Bankkaufleute', ar: 'موظّف البنك', s: 'Der {Bankkaufmann} arbeitet bei der Sparkasse.', sa: 'موظّف البنك يعمل في بنك الادّخار.' },
    { g: 1, t: 'n', de: 'die Bankkauffrau', pl: 'die Bankkauffrauen', ar: 'موظّفة البنك', s: 'Die {Bankkauffrau} berät die Kunden.', sa: 'موظّفة البنك تقدّم الاستشارة للعملاء.' },
    { g: 1, t: 'x', de: 'Biologie', ar: 'علم الأحياء', s: 'Ich studiere {Biologie}, weil ich Pflanzen und Tiere mag.', sa: 'أدرس علم الأحياء لأنّي أحبّ النباتات والحيوانات.' },
    { g: 1, t: 'x', de: 'Mathematik', ar: 'الرياضيات', s: 'In {Mathematik} lernt man rechnen.', sa: 'في الرياضيات نتعلّم الحساب.' },
    { g: 1, t: 'n', de: 'die Note', pl: 'die Noten', ar: 'الدرجة (التقدير)', s: 'In der Prüfung habe ich eine gute {Note} bekommen.', sa: 'حصلت على درجة جيدة في الامتحان.' },

    // 2 wohnen
    { g: 2, t: 'v', de: 'mieten', f: 'hat gemietet', ar: 'يستأجر', s: 'Wir {mieten} eine Wohnung im Zentrum.', sa: 'نستأجر شقّة في وسط المدينة.', konj: { ich: 'miete', du: 'mietest', er: 'mietet', Sie: 'mieten' } },
    { g: 2, t: 'v', de: 'renovieren', f: 'hat renoviert', ar: 'يجدّد (يرمّم)', s: 'Das Haus ist alt. Wir {renovieren} es.', sa: 'البيت قديم. نحن نجدّده.', konj: { ich: 'renoviere', du: 'renovierst', er: 'renoviert', Sie: 'renovieren' } },
    { g: 2, t: 'n', de: 'das Stadtzentrum', pl: 'die Stadtzentren', ar: 'وسط المدينة', s: 'Ich wohne im {Stadtzentrum}, nicht auf dem Land.', sa: 'أسكن في وسط المدينة، لا في الريف.' },
    { g: 2, t: 'w', de: 'auf dem Land leben', ar: 'يعيش في الريف', s: 'Meine Eltern {leben} auf dem Land, in einem kleinen Dorf.', sa: 'والداي يعيشان في الريف، في قرية صغيرة.' },
    { g: 2, t: 'v', de: 'weitersuchen', f: 'weiter|suchen, hat weitergesucht', ar: 'يواصل البحث', s: 'Die Wohnung ist zu teuer. Wir {suchen} {weiter}.', sa: 'الشقّة غالية جدًّا. سنواصل البحث.' },
    { g: 2, t: 'v', de: 'zusammenleben', f: 'zusammen|leben, hat zusammengelebt', ar: 'يعيش مع (شخص)', s: 'Ich {lebe} mit meinem Bruder {zusammen}.', sa: 'أعيش مع أخي.' },

    // 3 Freizeit
    { g: 3, t: 'v', de: 'vorschlagen', f: 'vor|schlagen, er schlägt vor, hat vorgeschlagen', ar: 'يقترح', s: 'Ich {schlage} einen Ausflug ans Meer {vor}.', sa: 'أقترح رحلة إلى البحر.' },
    { g: 3, t: 'v', de: 'absagen', f: 'ab|sagen, hat abgesagt', ar: 'يعتذر (يلغي موعدًا)', s: 'Ich bin krank. Ich {sage} das Treffen {ab}.', sa: 'أنا مريض. أعتذر عن اللقاء.' },
    { g: 3, t: 'v', de: 'zusagen', f: 'zu|sagen, hat zugesagt', ar: 'يوافق على الحضور', s: 'Ich habe Zeit. Ich {sage} gern {zu}.', sa: 'عندي وقت. أوافق بكل سرور على الحضور.' },
    { g: 3, t: 'w', de: 'einverstanden sein', ar: 'يكون موافقًا', s: 'Wir treffen uns um acht. Bist du {einverstanden}?', sa: 'نلتقي الساعة الثامنة. هل أنت موافق؟' },
    { g: 3, t: 'w', de: 'einen Plan ändern', ar: 'يغيّر الخطّة', s: 'Es regnet. Wir {ändern} unseren Plan.', sa: 'إنّها تمطر. نغيّر خطّتنا.' },
    { g: 3, t: 'n', de: 'der Verein', pl: 'die Vereine', ar: 'النادي (الجمعية)', s: 'Ich spiele Fußball in einem {Verein}.', sa: 'ألعب كرة القدم في نادٍ.' },
    { g: 3, t: 'v', de: 'sich anmelden', f: 'sich an|melden, hat sich angemeldet', ar: 'يسجّل نفسه', s: 'Ich {melde} mich für den Reitkurs {an}.', sa: 'أسجّل نفسي في دورة ركوب الخيل.' },
    { g: 3, t: 'v', de: 'teilnehmen', f: 'teil|nehmen, er nimmt teil, hat teilgenommen', ar: 'يشارك', s: 'Ich {nehme} am Deutschkurs {teil}.', sa: 'أشارك في دورة اللغة الألمانية.' },
    { g: 3, t: 'x', de: 'gemeinsam', ar: 'معًا (بشكل مشترك)', s: 'Am Freitag kochen wir {gemeinsam}.', sa: 'يوم الجمعة نطبخ معًا.' },
    { g: 3, t: 'v', de: 'organisieren', f: 'hat organisiert', ar: 'ينظّم', s: 'Wer {organisiert} das Sommerfest?', sa: 'من ينظّم حفل الصيف؟', konj: { ich: 'organisiere', du: 'organisierst', er: 'organisiert', Sie: 'organisieren' } },
    { g: 3, t: 'n', de: 'der Flohmarkt', pl: 'die Flohmärkte', ar: 'سوق الأشياء المستعملة', s: 'Auf dem {Flohmarkt} kaufe ich alte Sachen.', sa: 'في سوق المستعمل أشتري أشياء قديمة.' },
    { g: 3, t: 'v', de: 'liegen', f: 'er liegt, hat gelegen', ar: 'يستلقي', s: 'Am Wochenende {liegt} er gern auf dem Sofa.', sa: 'في نهاية الأسبوع يحبّ الاستلقاء على الكنبة.', konj: { ich: 'liege', du: 'liegst', er: 'liegt', Sie: 'liegen' } },
    { g: 3, t: 'n', de: 'das Pferd', pl: 'die Pferde', ar: 'الحصان', s: 'Auf einem {Pferd} kann man reiten.', sa: 'يمكن ركوب الحصان.' },
    { g: 3, t: 'v', de: 'reiten', f: 'er reitet, ist geritten', ar: 'يركب الخيل', s: 'Meine Tochter {reitet} jeden Samstag.', sa: 'ابنتي تركب الخيل كل سبت.', konj: { ich: 'reite', du: 'reitest', er: 'reitet', Sie: 'reiten' } },
    { g: 3, t: 'x', de: 'spannend', ar: 'مشوّق', s: 'Der Krimi ist sehr {spannend}.', sa: 'الفيلم البوليسيّ مشوّق جدًّا.' },

    // 4 im Restaurant
    { g: 4, t: 'n', de: 'der Aufenthalt', pl: 'die Aufenthalte', ar: 'الإقامة (المُكوث)', s: 'Wir wünschen Ihnen einen schönen {Aufenthalt}.', sa: 'نتمنّى لك إقامة سعيدة.' },
    { g: 4, t: 'n', de: 'der Eingang', pl: 'die Eingänge', ar: 'المدخل', s: 'Bitte warten Sie am {Eingang}. Der Kellner kommt gleich.', sa: 'من فضلك انتظر عند المدخل. النادل قادم حالًا.' },
    { g: 4, t: 'v', de: 'empfangen', f: 'er empfängt, hat empfangen', ar: 'يستقبل', s: 'Der Kellner {empfängt} die Gäste an der Tür.', sa: 'النادل يستقبل الضيوف عند الباب.', konj: { ich: 'empfange', du: 'empfängst', er: 'empfängt', Sie: 'empfangen' } },
    { g: 4, t: 'n', de: 'der Platz', pl: 'die Plätze', ar: 'المكان (المقعد)', s: 'Ein Kellner führt Sie zum {Platz}.', sa: 'نادل يقودك إلى مكانك.' },
    { g: 4, t: 'v', de: 'sich informieren', f: 'sich informieren (über + A.), hat sich informiert', ar: 'يستعلم (يجمع معلومات)', s: 'Ich {informiere} mich im Internet über das Restaurant.', sa: 'أستعلم على الإنترنت عن المطعم.', konj: { ich: 'informiere', du: 'informierst', er: 'informiert', Sie: 'informieren' } },
    { g: 4, t: 'v', de: 'auswählen', f: 'aus|wählen, hat ausgewählt', ar: 'يختار', s: 'Ich {wähle} ein Gericht von der Speisekarte {aus}.', sa: 'أختار طبقًا من قائمة الطعام.' },
    { g: 4, t: 'n', de: 'die Speisekarte', pl: 'die Speisekarten', ar: 'قائمة الطعام (المنيو)', s: 'Kann ich bitte die {Speisekarte} haben?', sa: 'هل يمكنني الحصول على المنيو من فضلك؟' },
    { g: 4, t: 'n', de: 'die Reservierung', pl: 'die Reservierungen', ar: 'الحجز', s: 'Wir haben eine {Reservierung} für zwei Personen.', sa: 'عندنا حجز لشخصين.' },
    { g: 4, t: 'x', de: 'spätestens', ar: 'على الأكثر (في موعد أقصاه)', s: 'Ich komme {spätestens} um drei Uhr.', sa: 'سآتي الساعة الثالثة على الأكثر.' },
    { g: 4, t: 'x', de: 'bitter', ar: 'مُرّ', s: 'Der Kaffee ohne Zucker ist {bitter}.', sa: 'القهوة بدون سكّر مُرّة.' },
    { g: 4, t: 'x', de: 'salzig', ar: 'مالح', s: 'Die Suppe hat zu viel Salz. Sie ist zu {salzig}.', sa: 'الشوربة فيها ملح كثير. إنّها مالحة جدًّا.' },
    { g: 4, t: 'x', de: 'sauer', ar: 'حامض', s: 'Die Zitrone ist {sauer}.', sa: 'الليمون حامض.' },
    { g: 4, t: 'x', de: 'scharf', ar: 'حارّ (فيه شطّة)', s: 'Das Essen mit Chili ist sehr {scharf}.', sa: 'الأكل بالشطّة حارّ جدًّا.' },
    { g: 4, t: 'n', de: 'das WC', pl: 'die WCs', ar: 'دورة المياه', s: 'Entschuldigung, wo ist das {WC}?', sa: 'عفوًا، أين دورة المياه؟' },
    { g: 4, t: 'v', de: 'weiterhelfen', f: 'weiter|helfen, er hilft weiter, hat weitergeholfen', ar: 'يساعد (في حلّ مشكلة)', s: 'Der Kellner {hilft} mir gern {weiter}.', sa: 'النادل يساعدني بكل سرور.' },
    { g: 4, t: 'w', de: 'aus sein', ar: 'يكون مُطفأً', s: 'Im Restaurant müssen die Handys {aus} sein.', sa: 'في المطعم يجب أن تكون الهواتف مُطفأة.' },
    { g: 4, t: 'n', de: 'die Zigarette', pl: 'die Zigaretten', ar: 'السيجارة', s: 'Hier ist Rauchen verboten. Bitte keine {Zigaretten}!', sa: 'التدخين ممنوع هنا. لا سجائر من فضلك!' },

    // 5 mit allen Sinnen lernen
    { g: 5, t: 'v', de: 'fühlen', f: 'hat gefühlt', ar: 'يتحسّس / يشعر', s: 'Mit geschlossenen Augen {fühle} ich den Gegenstand.', sa: 'بعينين مغمضتين أتحسّس الشيء.', konj: { ich: 'fühle', du: 'fühlst', er: 'fühlt', Sie: 'fühlen' } },
    { g: 5, t: 'n', de: 'der Gegenstand', pl: 'die Gegenstände', ar: 'الشيء (الغرض)', s: 'Ein Stuhl ist ein {Gegenstand}.', sa: 'الكرسيّ شيء (غرض).' },
    { g: 5, t: 'n', de: 'der Sinn', pl: 'die Sinne', ar: 'الحاسّة', s: 'Der Mensch hat fünf {Sinne}.', sa: 'للإنسان خمس حواسّ.' },
    { g: 5, t: 'v', de: 'zuhören', f: 'zu|hören, hat zugehört', ar: 'يُنصت (يستمع باهتمام)', s: 'Bitte {hören} Sie gut {zu}.', sa: 'من فضلك أنصت جيدًا.' },

    // 6 Redemittel (KB „kurz und klar“)
    { g: 6, t: 'w', de: 'Ich habe eine Ausbildung zur Bankkauffrau gemacht.', ar: 'قمت بتدريب مهنيّ لأصبح موظّفة بنك.' },
    { g: 6, t: 'w', de: 'Ich arbeite als Augenoptiker.', ar: 'أعمل أخصّائيّ بصريات.' },
    { g: 6, t: 'w', de: 'Gehen wir zusammen ins Kino?', ar: 'هل نذهب معًا إلى السينما؟' },
    { g: 6, t: 'w', de: 'Hast du auch Lust?', ar: 'هل عندك رغبة أنت أيضًا؟' },
    { g: 6, t: 'w', de: 'Hast du am Samstag Zeit?', ar: 'هل عندك وقت يوم السبت؟' },
    { g: 6, t: 'w', de: 'Das ist eine gute Idee.', ar: 'هذه فكرة جيدة.' },
    { g: 6, t: 'w', de: 'Einverstanden.', ar: 'موافق.' },
    { g: 6, t: 'w', de: 'Ich möchte gern, aber ich habe keine Zeit.', ar: 'أودّ ذلك، لكن ليس عندي وقت.' },
    { g: 6, t: 'w', de: 'Schade, da geht es leider nicht.', ar: 'خسارة، للأسف هذا الموعد لا يناسبني.' },
    { g: 6, t: 'w', de: 'Um wie viel Uhr geht es los?', ar: 'في أيّ ساعة نبدأ؟' },
    { g: 6, t: 'w', de: 'Geht es auch ein bisschen später?', ar: 'هل يمكن أن يكون الموعد أتأخّر قليلًا؟' },
    { g: 6, t: 'w', de: 'Kann ich meine Schwester mitbringen?', ar: 'هل يمكنني أن أُحضِر أختي معي؟' },

    // 7 andere wichtige Wörter und Wendungen
    { g: 7, t: 'n', de: 'die Angst', pl: 'die Ängste', ar: 'الخوف', s: 'Ich habe {Angst} vor großen Hunden.', sa: 'أخاف من الكلاب الكبيرة.' },
    { g: 7, t: 'n', de: 'die Grippe', ar: 'الإنفلونزا', s: 'Er hat {Grippe} und liegt im Bett.', sa: 'عنده إنفلونزا وهو في السرير.' },
    { g: 7, t: 'n', de: 'das Handy', pl: 'die Handys', ar: 'الهاتف المحمول', s: 'Ich schreibe dir eine Nachricht mit dem {Handy}.', sa: 'أكتب لك رسالة بالهاتف المحمول.' },
    { g: 7, t: 'x', de: 'fast', ar: 'تقريبًا', s: 'Warte kurz, ich bin {fast} fertig.', sa: 'انتظر قليلًا، أنا تقريبًا جاهز.' },
    { g: 7, t: 'x', de: 'also', ar: 'إذن (لذلك)', s: 'Meine Mutter ist Ägypterin, mein Vater ist Deutscher. Ich habe {also} zwei Muttersprachen.', sa: 'أمّي مصرية وأبي ألمانيّ. إذن عندي لغتان أمّ.' },
    { g: 7, t: 'x', de: 'fließend', ar: 'بطلاقة', s: 'Sie spricht {fließend} Englisch.', sa: 'هي تتكلّم الإنجليزية بطلاقة.' },
    { g: 7, t: 'w', de: 'eine Sprache fließend sprechen', ar: 'يتكلّم لغة بطلاقة' },
    { g: 7, t: 'v', de: 'begründen', f: 'hat begründet', ar: 'يعلّل (يذكر السبب)', s: 'Bitte {begründen} Sie Ihre Meinung.', sa: 'من فضلك علّل رأيك.', konj: { ich: 'begründe', du: 'begründest', er: 'begründet', Sie: 'begründen' } },
    { g: 7, t: 'v', de: 'rufen', f: 'er ruft, hat gerufen', ar: 'ينادي', s: 'Die Mutter {ruft} die Kinder zum Essen.', sa: 'الأمّ تنادي الأطفال للأكل.', konj: { ich: 'rufe', du: 'rufst', er: 'ruft', Sie: 'rufen' } },
    { g: 7, t: 'x', de: 'ganz', ar: 'تمامًا (في آخر … تمامًا)', s: 'Das WC ist {ganz} am Ende vom Flur.', sa: 'دورة المياه في آخر الممرّ تمامًا.' },
    { g: 7, t: 'w', de: 'Mal sehen.', ar: 'سنرى.' },
    { g: 7, t: 'x', de: 'weil', ar: 'لأنّ', s: 'Marvin kommt später, {weil} er arbeiten muss.', sa: 'مارفن سيأتي متأخّرًا، لأنّه يجب أن يعمل.' }
  ],

  /* Redemittel „kurz und klar“ (KB S. 17): Frage → passende Reaktion. k = Thema (Reaktionen mit anderem k sind falsch) */
  dialog: [
    { k: 'vorstellen', q: 'Woher kommst du?', qa: 'من أين أنت؟', r: 'Ich komme aus Ägypten, aus Alexandria.', ra: 'أنا من مصر، من الإسكندرية.' },
    { k: 'vorstellen', q: 'Wo lebst du jetzt?', qa: 'أين تعيش الآن؟', r: 'Ich lebe jetzt in Hannover.', ra: 'أعيش الآن في هانوفر.' },
    { k: 'vorstellen', q: 'Bist du verheiratet?', qa: 'هل أنت متزوّج؟', r: 'Nein, ich bin ledig.', ra: 'لا، أنا أعزب.' },
    { k: 'vorstellen', q: 'Hast du Kinder?', qa: 'هل عندك أطفال؟', r: 'Ja, ich habe zwei Kinder.', ra: 'نعم، عندي طفلان.' },
    { k: 'vorstellen', q: 'Was bist du von Beruf?', qa: 'ما مهنتك؟', r: 'Ich habe eine Ausbildung zur Bankkauffrau gemacht.', ra: 'قمت بتدريب مهنيّ لأصبح موظّفة بنك.' },
    { k: 'vorstellen', q: 'Welche Sprachen sprichst du?', qa: 'ما اللغات التي تتكلّمها؟', r: 'Arabisch und Englisch fließend, und jetzt lerne ich Deutsch.', ra: 'العربية والإنجليزية بطلاقة، والآن أتعلّم الألمانية.' },
    { k: 'vorstellen', q: 'Was machst du in der Freizeit?', qa: 'ماذا تفعل في وقت الفراغ؟', r: 'Ich spiele Fußball in einem Verein.', ra: 'ألعب كرة القدم في نادٍ.' },
    { k: 'verabreden', q: 'Gehen wir am Samstag zusammen auf den Flohmarkt?', qa: 'هل نذهب معًا يوم السبت إلى سوق المستعمل؟', r: 'Oh ja, gern. Das ist eine gute Idee.', ra: 'أوه نعم، بكل سرور. هذه فكرة جيدة.' },
    { k: 'verabreden', q: 'Ich gehe ins Kino. Kommst du mit?', qa: 'سأذهب إلى السينما. هل تأتي معي؟', r: 'Einverstanden. Um wie viel Uhr geht es los?', ra: 'موافق. في أيّ ساعة نبدأ؟' },
    { k: 'verabreden', q: 'Treffen wir uns um sieben Uhr morgens?', qa: 'هل نلتقي الساعة السابعة صباحًا؟', r: 'Geht es auch ein bisschen später?', ra: 'هل يمكن أن يكون الموعد أتأخّر قليلًا؟' },
    { k: 'verabreden', q: 'Hast du am Freitag Zeit? Wir grillen im Garten.', qa: 'هل عندك وقت يوم الجمعة؟ سنشوي في الحديقة.', r: 'Schade, da geht es leider nicht.', ra: 'خسارة، للأسف هذا الموعد لا يناسبني.' },
    { k: 'verabreden', q: 'Möchtest du mitkommen? Wir gehen schwimmen.', qa: 'هل تريد أن تأتي معنا؟ سنذهب للسباحة.', r: 'Ich möchte gern, aber ich habe keine Zeit.', ra: 'أودّ ذلك، لكن ليس عندي وقت.' },
    { k: 'verabreden', q: 'Kommst du heute Abend zu meiner Party?', qa: 'هل تأتي الليلة إلى حفلتي؟', r: 'Mal sehen. Vielleicht komme ich später.', ra: 'سنرى. ربما آتي متأخّرًا.' },
    { k: 'restaurant', q: 'Guten Abend! Haben Sie reserviert?', qa: 'مساء الخير! هل حجزت؟', r: 'Ja, wir haben eine Reservierung auf den Namen Hassan.', ra: 'نعم، عندنا حجز باسم حسن.' },
    { k: 'restaurant', q: 'Möchten Sie drinnen oder draußen sitzen?', qa: 'هل تريد الجلوس في الداخل أم في الخارج؟', r: 'Draußen, bitte.', ra: 'في الخارج من فضلك.' },
    { k: 'restaurant', q: 'Was möchten Sie trinken?', qa: 'ماذا تريد أن تشرب؟', r: 'Ein Mineralwasser, bitte.', ra: 'مياه معدنية من فضلك.' },
    { k: 'restaurant', q: 'Wie schmeckt die Suppe?', qa: 'ما طعم الشوربة؟', r: 'Sehr gut, aber ein bisschen salzig.', ra: 'جيدة جدًّا، لكنّها مالحة قليلًا.' },
    { k: 'restaurant', q: 'Entschuldigung, wo ist das WC?', qa: 'عفوًا، أين دورة المياه؟', r: 'Gleich hier links, neben dem Eingang.', ra: 'هنا على اليسار، بجانب المدخل.' },
    { k: 'grund', q: 'Warum lernst du Deutsch?', qa: 'لماذا تتعلّم الألمانية؟', r: 'Weil ich in Deutschland arbeiten möchte.', ra: 'لأنّي أريد أن أعمل في ألمانيا.' },
    { k: 'grund', q: 'Warum kommt Marvin später?', qa: 'لماذا يأتي مارفن متأخّرًا؟', r: 'Weil er arbeiten muss.', ra: 'لأنّه يجب أن يعمل.' },
    { k: 'grund', q: 'Warum bist du so müde?', qa: 'لماذا أنت متعب هكذا؟', r: 'Weil ich viele Überstunden gemacht habe.', ra: 'لأنّي عملت ساعات إضافية كثيرة.' },
    { k: 'grund', q: 'Warum kannst du nicht kommen?', qa: 'لماذا لا تستطيع الحضور؟', r: 'Weil ich Grippe habe.', ra: 'لأنّ عندي إنفلونزا.' },
    { k: 'grund', q: 'Warum wohnst du auf dem Land?', qa: 'لماذا تسكن في الريف؟', r: 'Weil es dort ruhig ist.', ra: 'لأنّ المكان هادئ هناك.' }
  ],
  dialogThemen: {
    vorstellen: ['sich vorstellen', 'التعريف بالنفس'],
    verabreden: ['sich verabreden: vorschlagen, zusagen, absagen, nachfragen', 'تحديد موعد: الاقتراح والموافقة والاعتذار والاستفسار'],
    restaurant: ['im Restaurant', 'في المطعم'],
    grund: ['etwas begründen (weil)', 'ذكر السبب (weil)']
  },

  /* Rollenspiele: Sie spielen B. d = zwei Sätze, die an dieser Stelle NICHT passen */
  gespraeche: [
    {
      titel: 'Neu im Deutschkurs', titelAr: 'جديد في دورة الألمانية', a: 'Lena', b: 'Sie',
      sit: 'Erster Tag im Deutschkurs. Lena sitzt neben Ihnen und möchte Sie kennenlernen.', sitAr: 'أول يوم في دورة الألمانية. لينا تجلس بجانبك وتريد أن تتعرّف عليك.',
      zeilen: [
        { p: 'a', de: 'Hallo! Ich bin Lena. Bist du auch neu hier?', ar: 'مرحبًا! أنا لينا. هل أنت جديد هنا أيضًا؟' },
        { p: 'b', de: 'Ja, heute ist mein erster Tag. Ich heiße Karim.', ar: 'نعم، اليوم أول يوم لي. اسمي كريم.', d: ['Nein, heute habe ich leider keine Zeit.', 'Ja, ich komme gern mit ins Kino.'] },
        { p: 'a', de: 'Freut mich, Karim! Woher kommst du?', ar: 'تشرّفت يا كريم! من أين أنت؟' },
        { p: 'b', de: 'Ich komme aus Ägypten, aus Alexandria.', ar: 'أنا من مصر، من الإسكندرية.', d: ['Ich komme spätestens um acht Uhr.', 'Ich gehe gern auf den Flohmarkt.'] },
        { p: 'a', de: 'Und wie lange lebst du schon in Deutschland?', ar: 'ومنذ متى تعيش في ألمانيا؟' },
        { p: 'b', de: 'Seit einem Jahr. Ich lebe mit meiner Frau in Hannover.', ar: 'منذ سنة. أعيش مع زوجتي في هانوفر.', d: ['Um halb neun, das passt gut.', 'Ich spreche fließend Englisch.'] },
        { p: 'a', de: 'Und was machst du beruflich?', ar: 'وما عملك؟' },
        { p: 'b', de: 'Ich habe in Ägypten eine Ausbildung zum Augenoptiker gemacht.', ar: 'قمت في مصر بتدريب مهنيّ لأصبح أخصّائيّ بصريات.', d: ['Ich spiele am Wochenende Fußball.', 'Ich habe zwei Kinder.'] },
        { p: 'a', de: 'Interessant! Und warum lernst du Deutsch?', ar: 'مثير للاهتمام! ولماذا تتعلّم الألمانية؟' },
        { p: 'b', de: 'Weil ich hier als Augenoptiker arbeiten möchte.', ar: 'لأنّي أريد أن أعمل هنا أخصّائيّ بصريات.', d: ['Weil das Wetter heute schön ist.', 'Ja, ich lerne seit einem Jahr Deutsch.'] },
        { p: 'a', de: 'Super! Dann viel Erfolg!', ar: 'رائع! بالتوفيق إذن!' },
        { p: 'b', de: 'Danke, dir auch!', ar: 'شكرًا، ولك أيضًا!', d: ['Gute Besserung!', 'Herzlichen Glückwunsch zur Hochzeit!'] }
      ]
    },
    {
      titel: 'Am Wochenende: sich verabreden', titelAr: 'في نهاية الأسبوع: تحديد موعد', a: 'Jonas', b: 'Sie',
      sit: 'Ihr Freund Jonas ruft an. Er möchte am Samstag etwas mit Ihnen machen.', sitAr: 'صديقك يوناس يتّصل بك. يريد أن يفعل شيئًا معك يوم السبت.',
      zeilen: [
        { p: 'a', de: 'Hallo! Hast du am Samstag Zeit?', ar: 'مرحبًا! هل عندك وقت يوم السبت؟' },
        { p: 'b', de: 'Ja, am Samstag habe ich frei. Warum?', ar: 'نعم، يوم السبت أنا إجازة. لماذا؟', d: ['Ich bin in Kairo geboren.', 'Nein danke, ich bin schon satt.'] },
        { p: 'a', de: 'Auf dem Marktplatz ist ein Flohmarkt. Gehen wir zusammen hin?', ar: 'في ساحة السوق يوجد سوق للمستعمل. هل نذهب معًا؟' },
        { p: 'b', de: 'Oh ja, gern. Das ist eine gute Idee!', ar: 'أوه نعم، بكل سرور. هذه فكرة جيدة!', d: ['Nein, ich bin ledig.', 'Die Suppe ist zu salzig.'] },
        { p: 'a', de: 'Super. Treffen wir uns um neun Uhr?', ar: 'رائع. هل نلتقي الساعة التاسعة؟' },
        { p: 'b', de: 'Hm, das ist sehr früh. Geht es auch ein bisschen später?', ar: 'همم، هذا مبكّر جدًّا. هل يمكن أتأخّر قليلًا؟', d: ['Ich komme aus Ägypten.', 'Ich arbeite als Bankkaufmann.'] },
        { p: 'a', de: 'Klar, dann um halb elf?', ar: 'طبعًا، إذن الساعة العاشرة والنصف؟' },
        { p: 'b', de: 'Einverstanden. Kann ich meine Schwester mitbringen?', ar: 'موافق. هل يمكنني أن أُحضِر أختي معي؟', d: ['Ich habe eine Ausbildung gemacht.', 'Das Pferd ist sehr groß.'] },
        { p: 'a', de: 'Natürlich! Danach essen wir zusammen Pizza.', ar: 'طبعًا! بعد ذلك نأكل البيتزا معًا.' },
        { p: 'b', de: 'Prima, ich freue mich! Bis Samstag!', ar: 'ممتاز، أنا مسرور! إلى اللقاء يوم السبت!', d: ['Gute Besserung!', 'Ich habe Angst vor Pferden.'] },
        { p: 'a', de: 'Bis Samstag! Tschüss!', ar: 'إلى اللقاء يوم السبت! مع السلامة!' }
      ]
    },
    {
      titel: 'Leider keine Zeit: absagen', titelAr: 'للأسف لا وقت: الاعتذار', a: 'Ben', b: 'Sie',
      sit: 'Ben lädt Sie zu seiner Geburtstagsparty am Freitag ein. Aber Sie müssen am Freitag lange arbeiten.', sitAr: 'بن يدعوك إلى حفلة عيد ميلاده يوم الجمعة، لكن يجب أن تعمل يوم الجمعة لوقت طويل.',
      zeilen: [
        { p: 'a', de: 'Hallo! Am Freitag feiere ich meinen Geburtstag. Kommst du?', ar: 'مرحبًا! يوم الجمعة أحتفل بعيد ميلادي. هل ستأتي؟' },
        { p: 'b', de: 'Danke für die Einladung! Ich möchte gern, aber ich kann leider nicht.', ar: 'شكرًا على الدعوة! أودّ ذلك، لكنّي للأسف لا أستطيع.', d: ['Ich komme aus Syrien.', 'Ich bin satt, danke.'] },
        { p: 'a', de: 'Oh, schade! Warum denn nicht?', ar: 'أوه، خسارة! لماذا لا؟' },
        { p: 'b', de: 'Weil ich am Freitag Überstunden machen muss.', ar: 'لأنّي يجب أن أعمل ساعات إضافية يوم الجمعة.', d: ['Weil ich am Freitag viel Zeit habe.', 'Ich habe am Freitag Geburtstag.'] },
        { p: 'a', de: 'Das ist wirklich schade. Die Party geht bis Mitternacht. Kommst du vielleicht später?', ar: 'هذا مؤسف فعلًا. الحفلة حتى منتصف الليل. هل تأتي متأخّرًا ربما؟' },
        { p: 'b', de: 'Mal sehen. Vielleicht komme ich um zehn Uhr.', ar: 'سنرى. ربما آتي الساعة العاشرة.', d: ['Ja, ich bin Rentner.', 'Nein, ich habe keine Kinder.'] },
        { p: 'a', de: 'Das wäre toll!', ar: 'سيكون ذلك رائعًا!' },
        { p: 'b', de: 'Ich rufe dich am Freitag an. Bis dann!', ar: 'سأتّصل بك يوم الجمعة. إلى اللقاء!', d: ['Ich habe die Prüfung mit einer guten Note bestanden.', 'Das Restaurant ist heute voll.'] },
        { p: 'a', de: 'Bis dann!', ar: 'إلى اللقاء!' }
      ]
    },
    {
      titel: 'Im Restaurant', titelAr: 'في المطعم', a: 'Kellner', b: 'Sie',
      sit: 'Sie haben im Restaurant „Nil“ einen Tisch für zwei Personen reserviert. Der Kellner empfängt Sie am Eingang.', sitAr: 'حجزت طاولة لشخصين في مطعم «النيل». النادل يستقبلك عند المدخل.',
      zeilen: [
        { p: 'a', de: 'Guten Abend! Haben Sie reserviert?', ar: 'مساء الخير! هل حجزت؟' },
        { p: 'b', de: 'Ja, wir haben eine Reservierung auf den Namen Hassan.', ar: 'نعم، عندنا حجز باسم حسن.', d: ['Ja, ich habe eine Ausbildung gemacht.', 'Nein, ich bin geschieden.'] },
        { p: 'a', de: 'Für zwei Personen, richtig. Möchten Sie drinnen oder draußen sitzen?', ar: 'لشخصين، صحيح. هل تريدان الجلوس في الداخل أم في الخارج؟' },
        { p: 'b', de: 'Draußen, bitte. Das Wetter ist so schön.', ar: 'في الخارج من فضلك. الطقس جميل جدًّا.', d: ['Ich lebe auf dem Land.', 'Ich spreche fließend Englisch.'] },
        { p: 'a', de: 'Gern. Hier ist Ihr Platz und hier ist die Speisekarte.', ar: 'بكل سرور. هذا مكانكما وهذه قائمة الطعام.' },
        { p: 'b', de: 'Danke. Können Sie uns etwas empfehlen?', ar: 'شكرًا. هل يمكنك أن تنصحنا بشيء؟', d: ['Danke. Wo ist hier der Flohmarkt?', 'Danke. Ich bin Rentner.'] },
        { p: 'a', de: 'Die Fischsuppe ist heute sehr gut. Aber sie ist ein bisschen scharf.', ar: 'شوربة السمك جيدة جدًّا اليوم. لكنّها حارّة قليلًا.' },
        { p: 'b', de: 'Kein Problem, ich mag scharfes Essen. Ich nehme die Suppe.', ar: 'لا مشكلة، أحبّ الأكل الحارّ. سآخذ الشوربة.', d: ['Ich habe Angst vor Pferden.', 'Ich komme spätestens um drei Uhr.'] },
        { p: 'a', de: 'Und was möchten Sie trinken?', ar: 'وماذا تريد أن تشرب؟' },
        { p: 'b', de: 'Ein Mineralwasser, bitte.', ar: 'مياه معدنية من فضلك.', d: ['Ich bin verheiratet.', 'Die Suppe ist zu sauer.'] },
        { p: 'a', de: 'Hat es Ihnen geschmeckt?', ar: 'هل أعجبك الطعام؟' },
        { p: 'b', de: 'Ja, sehr gut! Die Rechnung, bitte.', ar: 'نعم، جيد جدًّا! الحساب من فضلك.', d: ['Nein, wir haben noch nicht reserviert.', 'Ja, ich nehme am Deutschkurs teil.'] },
        { p: 'a', de: 'Gern. Das macht 38 Euro.', ar: 'بكل سرور. المجموع 38 يورو.' }
      ]
    },
    {
      titel: 'Im Verein anmelden', titelAr: 'التسجيل في النادي', a: 'Frau Berger', b: 'Sie',
      sit: 'Sie möchten im Sportverein reiten lernen. Frau Berger arbeitet im Büro vom Verein.', sitAr: 'تريد أن تتعلّم ركوب الخيل في النادي الرياضيّ. السيدة برغر تعمل في مكتب النادي.',
      zeilen: [
        { p: 'a', de: 'Guten Tag! Wie kann ich Ihnen helfen?', ar: 'نهارك سعيد! كيف يمكنني مساعدتك؟' },
        { p: 'b', de: 'Guten Tag! Ich möchte mich für den Reitkurs anmelden.', ar: 'نهارك سعيد! أريد أن أسجّل في دورة ركوب الخيل.', d: ['Ich möchte eine Wohnung mieten.', 'Ich möchte ein Mineralwasser, bitte.'] },
        { p: 'a', de: 'Gern. Sind Sie schon einmal geritten?', ar: 'بكل سرور. هل ركبت الخيل من قبل؟' },
        { p: 'b', de: 'Nein, noch nie. Ich habe ein bisschen Angst vor Pferden.', ar: 'لا، أبدًا. أخاف قليلًا من الخيول.', d: ['Ja, ich bin verheiratet.', 'Nein, ich esse kein Fleisch.'] },
        { p: 'a', de: 'Kein Problem. Der Kurs ist für Anfänger. Er ist immer samstags um zehn Uhr.', ar: 'لا مشكلة. الدورة للمبتدئين. وهي دائمًا يوم السبت الساعة العاشرة.' },
        { p: 'b', de: 'Das passt gut. Wie viel kostet der Kurs?', ar: 'هذا يناسبني. كم تكلفة الدورة؟', d: ['Das ist zu salzig.', 'Ich bin Rentnerin.'] },
        { p: 'a', de: 'Vierzig Euro im Monat. Möchten Sie schon diesen Samstag teilnehmen?', ar: 'أربعون يورو في الشهر. هل تريد أن تشارك هذا السبت؟' },
        { p: 'b', de: 'Ja, gern. Muss ich etwas mitbringen?', ar: 'نعم، بكل سرور. هل يجب أن أُحضِر شيئًا؟', d: ['Ja, ich habe Grippe.', 'Nein, der Kaffee ist zu bitter.'] },
        { p: 'a', de: 'Nur bequeme Kleidung und feste Schuhe. Hier ist das Formular.', ar: 'فقط ملابس مريحة وحذاء متين. هذه هي الاستمارة.' },
        { p: 'b', de: 'Danke schön. Sie haben mir sehr weitergeholfen.', ar: 'شكرًا جزيلًا. لقد ساعدتني كثيرًا.', d: ['Danke für die Einladung zur Hochzeit.', 'Gute Besserung!'] }
      ]
    }
  ],

  /* Sprechkarten (wie Goethe A2 Sprechen Teil 1): Stichwort → Frage → Musterantwort */
  fragen: [
    { stich: 'Geburtstag?', q: 'Wann hast du Geburtstag?', qa: 'متى عيد ميلادك؟', a: 'Ich habe im Mai Geburtstag, am zwölften Mai.', aa: 'عيد ميلادي في مايو، في الثاني عشر من مايو.' },
    { stich: 'Heimat?', q: 'Woher kommst du?', qa: 'من أين أنت؟', a: 'Ich komme aus Ägypten, aus Kairo.', aa: 'أنا من مصر، من القاهرة.' },
    { stich: 'Wohnort?', q: 'Wo wohnst du?', qa: 'أين تسكن؟', a: 'Ich wohne in Hannover, im Stadtzentrum.', aa: 'أسكن في هانوفر، في وسط المدينة.' },
    { stich: 'Wohnung?', q: 'Wohnst du allein?', qa: 'هل تسكن وحدك؟', a: 'Nein, ich lebe mit meinem Bruder zusammen.', aa: 'لا، أعيش مع أخي.' },
    { stich: 'Familie?', q: 'Hast du Familie?', qa: 'هل عندك عائلة؟', a: 'Ja, ich bin verheiratet und habe zwei Kinder.', aa: 'نعم، أنا متزوّج وعندي طفلان.' },
    { stich: 'Beruf?', q: 'Was bist du von Beruf?', qa: 'ما مهنتك؟', a: 'Ich bin Bankkaufmann. Ich arbeite bei einer Bank.', aa: 'أنا موظّف بنك. أعمل في بنك.' },
    { stich: 'Ausbildung?', q: 'Hast du eine Ausbildung gemacht?', qa: 'هل قمت بتدريب مهنيّ؟', a: 'Ja, ich habe eine Ausbildung zur Augenoptikerin gemacht.', aa: 'نعم، قمت بتدريب مهنيّ لأصبح أخصّائية بصريات.' },
    { stich: 'Sprachen?', q: 'Welche Sprachen sprichst du?', qa: 'ما اللغات التي تتكلّمها؟', a: 'Ich spreche fließend Arabisch und Englisch und ein bisschen Deutsch.', aa: 'أتكلّم العربية والإنجليزية بطلاقة وقليلًا من الألمانية.' },
    { stich: 'Deutsch lernen?', q: 'Warum lernst du Deutsch?', qa: 'لماذا تتعلّم الألمانية؟', a: 'Weil ich in Deutschland eine Ausbildung machen möchte.', aa: 'لأنّي أريد أن أقوم بتدريب مهنيّ في ألمانيا.' },
    { stich: 'Hobby?', q: 'Was ist dein Hobby?', qa: 'ما هوايتك؟', a: 'Ich reite gern. Das ist sehr spannend.', aa: 'أحبّ ركوب الخيل. هذا مشوّق جدًّا.' },
    { stich: 'Freizeit?', q: 'Was machst du in deiner Freizeit?', qa: 'ماذا تفعل في وقت فراغك؟', a: 'Ich treffe gern Freunde und wir kochen gemeinsam.', aa: 'أحبّ لقاء الأصدقاء ونطبخ معًا.' },
    { stich: 'Wochenende?', q: 'Was machst du am Wochenende?', qa: 'ماذا تفعل في نهاية الأسبوع؟', a: 'Am Samstag gehe ich oft auf den Flohmarkt und am Sonntag liege ich auf dem Sofa.', aa: 'يوم السبت أذهب غالبًا إلى سوق المستعمل، ويوم الأحد أستلقي على الكنبة.' },
    { stich: 'Verein?', q: 'Bist du in einem Verein?', qa: 'هل أنت عضو في نادٍ؟', a: 'Ja, ich spiele in einem Fußballverein.', aa: 'نعم، ألعب في نادٍ لكرة القدم.' },
    { stich: 'Lieblingsessen?', q: 'Was isst du am liebsten?', qa: 'ما أكثر أكلة تحبّها؟', a: 'Ich esse am liebsten Fisch, gern auch ein bisschen scharf.', aa: 'أكثر ما أحبّ أكله السمك، وأحبّه حارًّا قليلًا أيضًا.' },
    { stich: 'Restaurant?', q: 'Gehst du oft ins Restaurant?', qa: 'هل تذهب إلى المطعم كثيرًا؟', a: 'Nein, nicht so oft, weil es teuer ist. Ich koche lieber zu Hause.', aa: 'لا، ليس كثيرًا، لأنّه غالٍ. أفضّل الطبخ في البيت.' }
  ],

  /* Situationen für die Kapitelprüfung: a = richtige Wendung (= Eintrag in w), d = 3 Ablenker, die in der Situation NICHT passen */
  sit: [
    { a: 'Ich habe eine Ausbildung zur Bankkauffrau gemacht.', d: ['Hast du am Samstag Zeit?', 'Schade, da geht es leider nicht.', 'Um wie viel Uhr geht es los?'], s: 'Sie stellen sich vor. Sie haben drei Jahre bei einer Bank gelernt. Was sagen Sie?', sa: 'تعرّف بنفسك. تعلّمت ثلاث سنوات في بنك. ماذا تقول؟' },
    { a: 'Ich arbeite als Augenoptiker.', d: ['Gehen wir zusammen ins Kino?', 'Einverstanden.', 'Mal sehen.'], s: 'Jemand fragt: „Was machen Sie beruflich?“ Sie verkaufen Brillen und machen Sehtests.', sa: 'شخص يسأل: ما عملك؟ وأنت تبيع النظّارات وتُجري اختبارات النظر.' },
    { a: 'Gehen wir zusammen ins Kino?', d: ['Schade, da geht es leider nicht.', 'Ich arbeite als Augenoptiker.', 'Einverstanden.'], s: 'Sie möchten mit einer Freundin einen Film sehen. Sie machen einen Vorschlag.', sa: 'تريد أن تشاهد فيلمًا مع صديقة. تقترح ذلك.' },
    { a: 'Hast du auch Lust?', d: ['Einverstanden.', 'Schade, da geht es leider nicht.', 'Ich arbeite als Augenoptiker.'], s: 'Sie gehen am Sonntag schwimmen. Sie fragen Ihren Freund: Möchte er auch?', sa: 'ستذهب للسباحة يوم الأحد، وتسأل صديقك هل يريد ذلك أيضًا.' },
    { a: 'Hast du am Samstag Zeit?', d: ['Einverstanden.', 'Mal sehen.', 'Das ist eine gute Idee.'], s: 'Sie möchten Ihren Freund am Samstag treffen. Zuerst fragen Sie: Ist er am Samstag frei?', sa: 'تريد أن تقابل صديقك يوم السبت. أوّلًا تسأله هل هو متفرّغ يوم السبت.' },
    { a: 'Das ist eine gute Idee.', d: ['Schade, da geht es leider nicht.', 'Ich möchte gern, aber ich habe keine Zeit.', 'Ich arbeite als Augenoptiker.'], s: 'Ihre Freundin schlägt vor: „Wir machen am Sonntag ein Picknick.“ Sie finden das super.', sa: 'صديقتك تقترح: سنقوم بنزهة يوم الأحد. وأنت تجد هذا رائعًا.' },
    { a: 'Einverstanden.', d: ['Schade, da geht es leider nicht.', 'Ich arbeite als Augenoptiker.', 'Hast du am Samstag Zeit?'], s: 'Ihr Freund sagt: „Wir treffen uns um sieben vor dem Kino, okay?“ Das passt für Sie.', sa: 'صديقك يقول: نلتقي الساعة السابعة أمام السينما، اتّفقنا؟ وهذا يناسبك.' },
    { a: 'Ich möchte gern, aber ich habe keine Zeit.', d: ['Einverstanden.', 'Das ist eine gute Idee.', 'Gehen wir zusammen ins Kino?'], s: 'Ihre Kollegin lädt Sie zum Grillen ein. Sie möchten kommen, aber Sie müssen lange arbeiten.', sa: 'زميلتك تدعوك إلى الشواء. تريد الحضور، لكن يجب أن تعمل لوقت طويل.' },
    { a: 'Schade, da geht es leider nicht.', d: ['Einverstanden.', 'Das ist eine gute Idee.', 'Hast du auch Lust?'], s: 'Ihr Freund fragt: „Gehen wir am Dienstag joggen?“ Am Dienstag haben Sie einen Arzttermin.', sa: 'صديقك يسأل: هل نجري يوم الثلاثاء؟ ويوم الثلاثاء عندك موعد عند الطبيب.' },
    { a: 'Um wie viel Uhr geht es los?', d: ['Ich arbeite als Augenoptiker.', 'Schade, da geht es leider nicht.', 'Hast du auch Lust?'], s: 'Sie gehen mit Freunden zum Konzert. Sie möchten wissen: Wann beginnt es?', sa: 'ستذهب مع أصدقاء إلى حفل موسيقيّ، وتريد أن تعرف متى يبدأ.' },
    { a: 'Geht es auch ein bisschen später?', d: ['Ich arbeite als Augenoptiker.', 'Hast du auch Lust?', 'Gehen wir zusammen ins Kino?'], s: 'Ihre Freundin sagt: „Wir treffen uns um sieben Uhr morgens.“ Das ist Ihnen zu früh.', sa: 'صديقتك تقول: نلتقي الساعة السابعة صباحًا. وهذا مبكّر جدًّا بالنسبة لك.' },
    { a: 'Kann ich meine Schwester mitbringen?', d: ['Ich arbeite als Augenoptiker.', 'Schade, da geht es leider nicht.', 'Mal sehen.'], s: 'Sie sind zu einer Party eingeladen. Ihre Schwester möchte auch kommen. Was fragen Sie?', sa: 'أنت مدعوّ إلى حفلة، وأختك تريد أن تأتي أيضًا. ماذا تسأل؟' },
    { a: 'Mal sehen.', d: ['Ich arbeite als Augenoptiker.', 'Hast du am Samstag Zeit?', 'Kann ich meine Schwester mitbringen?'], s: 'Ihr Freund fragt: „Kommst du morgen zum Fußball?“ Sie wissen es noch nicht.', sa: 'صديقك يسأل: هل تأتي غدًا إلى مباراة كرة القدم؟ وأنت لا تعرف بعد.' }
  ],

  /* Lückentexte für die Kapitelprüfung: (n:Lösung) im Text, bank = Auswahl für alle Lücken (jedes Wort passt nur an EINE Stelle) */
  texte: [
    {
      titel: 'Ich stelle mich vor', titelAr: 'أعرّف بنفسي',
      text: 'Ich heiße Amira und komme aus Ägypten. Ich bin 1996 in Kairo (1:geboren). Seit drei Jahren bin ich (2:verheiratet).\nIn Ägypten habe ich eine (3:Ausbildung) als Bankkauffrau gemacht. Jetzt lerne ich Deutsch, (4:weil) ich hier arbeiten möchte.\nAm Wochenende spiele ich Volleyball in einem (5:Verein). Ich spreche (6:fließend) Englisch.',
      bank: ['Ausbildung', 'fließend', 'geboren', 'Pferd', 'salzig', 'Verein', 'verheiratet', 'weil']
    },
    {
      titel: 'Eine Nachricht an Jonas', titelAr: 'رسالة إلى يوناس',
      text: 'Hallo Jonas,\nam Samstag habe ich leider keine Zeit, (1:weil) ich Überstunden machen muss. Ich muss also (2:absagen).\nAber am Sonntag habe ich frei. Gehen wir (3:gemeinsam) auf den (4:Flohmarkt)? Um wie viel Uhr geht es (5:los)?\nLiebe Grüße\nMia',
      bank: ['absagen', 'Flohmarkt', 'gemeinsam', 'los', 'Note', 'Sinn', 'weil']
    }
  ]
};
