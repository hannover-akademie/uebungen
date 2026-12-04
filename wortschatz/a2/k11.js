/* Wortschatztrainer – Netzwerk neu A2, Kapitel 11 „Wie die Zeit vergeht!“
   Quellen: Übungsbuch Lernwortschatz S. 148–149 + Kursbuch „kurz und klar“ S. 135.
   Schwerpunkt Sprechen: 5 Rollenspiele (gespraeche), 15 Sprechkarten (fragen), Dialoge.
   „anstellen“ und „bieten“ stehen schon in Kapitel 8 und werden hier wiederholt.
   t: n = Nomen, v = Verb, x = Wort, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe (nie Ablenker füreinander) */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['a2-11'] = {
  kurs: 'a2', k: 11, titel: 'Wie die Zeit vergeht!', quelle: 'Lernwortschatz (ÜB S. 148–149) · kurz und klar (KB S. 135)',
  gruppen: [
    { de: 'Lebensphasen', ar: 'مراحل الحياة' },
    { de: 'Arbeit', ar: 'العمل' },
    { de: '(Frei-)Zeit und Ratschläge', ar: 'وقت الفراغ والنصائح' },
    { de: 'Ausflüge organisieren: Verben mit Präposition', ar: 'تنظيم الرحلات: أفعال مع حروف جرّ' },
    { de: 'Zeitreise: früher und heute', ar: 'رحلة عبر الزمن: الماضي والحاضر' },
    { de: 'Sprichwörter', ar: 'الأمثال' },
    { de: 'Redemittel: Wünsche, Ratschläge, Bitten, planen', ar: 'تعبيرات: الأمنيات والنصائح والطلبات والتخطيط' },
    { de: 'andere wichtige Wörter und Wendungen', ar: 'كلمات وعبارات مهمة أخرى' }
  ],
  w: [
    // 0 Lebensphasen
    { g: 0, t: 'v', de: 'vergehen', f: 'er vergeht, ist vergangen', ar: 'يمضي (الوقت)', s: 'Im Urlaub {vergeht} die Zeit immer so schnell!', sa: 'في الإجازة يمضي الوقت دائمًا بسرعة كبيرة!', konj: { ich: 'vergehe', du: 'vergehst', er: 'vergeht', Sie: 'vergehen' } },
    { g: 0, t: 'n', de: 'die Ehe', pl: 'die Ehen', ar: 'الزواج', s: 'Meine Eltern haben eine glückliche {Ehe}. Sie sind seit 40 Jahren verheiratet.', sa: 'والداي زواجهما سعيد. هما متزوّجان منذ 40 سنة.' },
    { g: 0, t: 'n', de: 'die Hausfrau', pl: 'die Hausfrauen', ar: 'ربّة المنزل', s: 'Meine Mutter war {Hausfrau} und hat sich um sechs Kinder gekümmert.', sa: 'أمّي كانت ربّة منزل واعتنت بستّة أطفال.' },
    { g: 0, t: 'n', de: 'der Hausmann', pl: 'die Hausmänner', ar: 'ربّ المنزل (الرجل الذي يدير البيت)', s: 'Meine Frau arbeitet und ich bin {Hausmann}. Ich koche und bringe die Kinder zur Schule.', sa: 'زوجتي تعمل وأنا ربّ المنزل. أطبخ وأوصل الأطفال إلى المدرسة.' },
    { g: 0, t: 'v', de: 'backen', f: 'er backt / bäckt, hat gebacken', ar: 'يخبز', s: 'Zum Zuckerfest {backen} wir Kekse.', sa: 'لعيد الفطر نخبز الكعك.', konj: { ich: 'backe', du: 'backst', er: 'backt', Sie: 'backen' } },
    { g: 0, t: 'v', de: 'bauen', f: 'hat gebaut', ar: 'يبني', s: 'Mein Vater hat in unserem Dorf ein Haus {gebaut}.', sa: 'أبي بنى بيتًا في قريتنا.', konj: { ich: 'baue', du: 'baust', er: 'baut', Sie: 'bauen' } },
    { g: 0, t: 'v', de: 'einrichten', f: 'ein|richten, hat eingerichtet', ar: 'يؤثّث', s: 'Wir {richten} das Kinderzimmer schön {ein}.', sa: 'نؤثّث غرفة الأطفال بشكل جميل.' },
    { g: 0, t: 'v', de: 'sparen', f: 'hat gespart', ar: 'يدّخر (يوفّر)', s: 'Ich {spare} jeden Monat 100 Euro für ein Auto.', sa: 'أدّخر كل شهر 100 يورو من أجل سيارة.', konj: { ich: 'spare', du: 'sparst', er: 'spart', Sie: 'sparen' } },
    { g: 0, t: 'v', de: 'sich verletzen', f: 'hat sich verletzt', ar: 'يُصاب (يجرح نفسه)', s: 'Ich habe mich beim Kochen an der Hand {verletzt}.', sa: 'جرحت يدي أثناء الطبخ.', konj: { ich: 'verletze', du: 'verletzt', er: 'verletzt', Sie: 'verletzen' } },
    { g: 0, t: 'v', de: 'verreisen', f: 'ist verreist', ar: 'يسافر (في رحلة)', s: 'Wir {verreisen} nicht oft, weil es zu teuer ist.', sa: 'لا نسافر كثيرًا، لأنّ ذلك غالٍ جدًّا.', konj: { ich: 'verreise', du: 'verreist', er: 'verreist', Sie: 'verreisen' } },

    // 1 Arbeit
    { g: 1, t: 'v', de: 'anstellen', f: 'an|stellen, hat angestellt', sg: 'job+', ar: 'يوظّف', s: 'Die Firma {stellt} jedes Jahr zehn Azubis {an}.', sa: 'الشركة توظّف كل سنة عشرة متدرّبين.' },
    { g: 1, t: 'v', de: 'entlassen', f: 'er entlässt, hat entlassen', ar: 'يفصل (من العمل)', s: 'Die Firma hatte kein Geld und musste ihn {entlassen}.', sa: 'الشركة لم يكن عندها مال واضطرّت أن تفصله.', konj: { ich: 'entlasse', du: 'entlässt', er: 'entlässt', Sie: 'entlassen' } },
    { g: 1, t: 'v', de: 'behalten', f: 'er behält, hat behalten', ar: 'يحتفظ بـ', s: 'Er arbeitet hart, weil er seine Stelle {behalten} möchte.', sa: 'يعمل بجدّ لأنّه يريد أن يحتفظ بوظيفته.', konj: { ich: 'behalte', du: 'behältst', er: 'behält', Sie: 'behalten' } },
    { g: 1, t: 'n', de: 'der Werktag', pl: 'die Werktage', ar: 'يوم العمل', s: 'Die Lieferung kommt in drei {Werktagen}, also nicht am Sonntag.', sa: 'الشحنة تصل خلال ثلاثة أيام عمل، أي ليس يوم الأحد.' },
    { g: 1, t: 'n', de: 'der Export', pl: 'die Exporte', ar: 'التصدير', s: 'Ägypten verkauft viel Baumwolle ins Ausland. Der {Export} ist wichtig.', sa: 'مصر تبيع قطنًا كثيرًا إلى الخارج. التصدير مهمّ.' },
    { g: 1, t: 'n', de: 'der Import', pl: 'die Importe', ar: 'الاستيراد', s: 'Viele Autos kommen aus Japan. Der {Import} von Autos ist teuer.', sa: 'سيارات كثيرة تأتي من اليابان. استيراد السيارات مكلف.' },
    { g: 1, t: 'n', de: 'die Frist', pl: 'die Fristen', ar: 'المهلة (الموعد النهائيّ)', s: 'Die {Frist} für die Anmeldung endet am Freitag.', sa: 'مهلة التسجيل تنتهي يوم الجمعة.' },

    // 2 (Frei-)Zeit und Ratschläge
    { g: 2, t: 'v', de: 'ausschalten', f: 'aus|schalten, hat ausgeschaltet', ar: 'يطفئ', s: 'Am Abend {schalte} ich mein Handy {aus}.', sa: 'في المساء أطفئ هاتفي.' },
    { g: 2, t: 'v', de: 'klingeln', f: 'hat geklingelt', ar: 'يرنّ', s: 'Mitten im Unterricht hat sein Handy {geklingelt}.', sa: 'في وسط الدرس رنّ هاتفه.', konj: { ich: 'klingle', du: 'klingelst', er: 'klingelt', Sie: 'klingeln' } },
    { g: 2, t: 'x', de: 'ständig', ar: 'باستمرار', s: 'Meine Kollegen rufen mich {ständig} an, auch am Wochenende.', sa: 'زملائي يتّصلون بي باستمرار، حتى في نهاية الأسبوع.' },
    { g: 2, t: 'v', de: 'schimpfen', f: 'hat geschimpft', ar: 'يوبّخ (يتذمّر بغضب)', s: 'Der Chef {schimpft}, weil ich zu spät gekommen bin.', sa: 'المدير يوبّخ لأنّي تأخّرت.', konj: { ich: 'schimpfe', du: 'schimpfst', er: 'schimpft', Sie: 'schimpfen' } },
    { g: 2, t: 'v', de: 'verbringen', f: 'verbringen mit + D., er verbringt, hat verbracht', ar: 'يقضي (وقتًا)', s: 'Am Wochenende {verbringe} ich viel Zeit mit meiner Familie.', sa: 'في نهاية الأسبوع أقضي وقتًا كثيرًا مع عائلتي.', konj: { ich: 'verbringe', du: 'verbringst', er: 'verbringt', Sie: 'verbringen' } },
    { g: 2, t: 'w', de: 'an deiner Stelle', ar: 'لو كنت مكانك', s: 'An deiner {Stelle} würde ich mit dem Chef sprechen.', sa: 'لو كنت مكانك لتحدّثت مع المدير.' },
    { g: 2, t: 'w', de: 'meiner Meinung nach', ar: 'في رأيي', s: 'Meiner {Meinung} nach arbeitest du zu viel.', sa: 'في رأيي أنت تعمل كثيرًا جدًّا.' },

    // 3 Ausflüge organisieren: Verben mit Präposition
    { g: 3, t: 'v', de: 'sich interessieren', f: 'sich interessieren für + A., hat sich interessiert · Wofür?', ar: 'يهتمّ بـ', s: 'Ich {interessiere} mich für Geschichte.', sa: 'أهتمّ بالتاريخ.', konj: { ich: 'interessiere', du: 'interessierst', er: 'interessiert', Sie: 'interessieren' } },
    { g: 3, t: 'v', de: 'sich vorbereiten', f: 'vor|bereiten, sich vorbereiten auf + A., hat sich vorbereitet', ar: 'يستعدّ لـ', s: 'Ich {bereite} mich auf die Prüfung {vor}.', sa: 'أستعدّ للامتحان.' },
    { g: 3, t: 'v', de: 'sich kümmern', f: 'sich kümmern um + A., hat sich gekümmert · Worum?', ar: 'يعتني بـ (يهتمّ بأمر)', s: 'Linda {kümmert} sich um die Fahrkarten für den Ausflug.', sa: 'ليندا تهتمّ بأمر تذاكر الرحلة.', konj: { ich: 'kümmere', du: 'kümmerst', er: 'kümmert', Sie: 'kümmern' } },
    { g: 3, t: 'v', de: 'sich unterhalten', f: 'sich unterhalten mit + D., er unterhält sich, hat sich unterhalten · Mit wem?', ar: 'يتحادث مع', s: 'Mit wem hast du dich so lange {unterhalten}?', sa: 'مع من تحادثت كل هذا الوقت؟', konj: { ich: 'unterhalte', du: 'unterhältst', er: 'unterhält', Sie: 'unterhalten' } },
    { g: 3, t: 'v', de: 'sich erinnern', f: 'sich erinnern an + A., hat sich erinnert · Woran?', ar: 'يتذكّر', s: 'Ich {erinnere} mich noch gut an den letzten Ausflug.', sa: 'ما زلت أتذكّر الرحلة الأخيرة جيدًا.', konj: { ich: 'erinnere', du: 'erinnerst', er: 'erinnert', Sie: 'erinnern' } },
    { g: 3, t: 'v', de: 'sich freuen', f: 'sich freuen auf + A. (Zukunft) / über + A. (jetzt), hat sich gefreut · Worauf?', ar: 'يتطلّع إلى (يفرح بـ)', s: 'Die Kinder {freuen} sich schon auf die Ferien.', sa: 'الأطفال يتطلّعون بالفعل إلى العطلة.', konj: { ich: 'freue', du: 'freust', er: 'freut', Sie: 'freuen' } },
    { g: 3, t: 'v', de: 'sich ärgern', f: 'sich ärgern über + A., hat sich geärgert · Worüber? / Über wen?', ar: 'ينزعج من', s: 'Milan {ärgert} sich über die schwere Prüfung.', sa: 'ميلان منزعج من الامتحان الصعب.', konj: { ich: 'ärgere', du: 'ärgerst', er: 'ärgert', Sie: 'ärgern' } },
    { g: 3, t: 'v', de: 'warten', f: 'warten auf + A., hat gewartet · Worauf? / Auf wen?', ar: 'ينتظر', s: 'Ich {warte} schon seit 20 Minuten auf den Bus.', sa: 'أنتظر الحافلة منذ 20 دقيقة.', konj: { ich: 'warte', du: 'wartest', er: 'wartet', Sie: 'warten' } },
    { g: 3, t: 'w', de: 'Alles bestens.', ar: 'كل شيء على ما يُرام تمامًا.', s: 'Wie geht es dir? – Danke, alles {bestens}.', sa: 'كيف حالك؟ – شكرًا، كل شيء على ما يُرام تمامًا.' },

    // 4 Zeitreise: früher und heute
    { g: 4, t: 'n', de: 'das Feuer', pl: 'die Feuer', ar: 'النار', s: 'Früher hat man auf dem {Feuer} gekocht.', sa: 'في الماضي كان الناس يطبخون على النار.' },
    { g: 4, t: 'n', de: 'das Gas', pl: 'die Gase', ar: 'الغاز', s: 'In Ägypten kochen viele Familien mit {Gas} aus der Flasche.', sa: 'في مصر تطبخ عائلات كثيرة بغاز الأنبوبة.' },
    { g: 4, t: 'n', de: 'die Heizung', pl: 'die Heizungen', ar: 'التدفئة', s: 'Es ist kalt. Mach bitte die {Heizung} an!', sa: 'الجوّ بارد. شغّل التدفئة من فضلك!' },
    { g: 4, t: 'v', de: 'heizen', f: 'hat geheizt', ar: 'يدفّئ', s: 'Im Winter {heizen} wir in Deutschland jeden Tag.', sa: 'في الشتاء ندفّئ البيت كل يوم في ألمانيا.', konj: { ich: 'heize', du: 'heizt', er: 'heizt', Sie: 'heizen' } },
    { g: 4, t: 'n', de: 'der Strom', f: 'nur Singular', ar: 'الكهرباء (التيّار)', s: 'Ohne {Strom} funktionieren Licht, Kühlschrank und Computer nicht.', sa: 'بدون كهرباء لا يعمل الضوء ولا الثلّاجة ولا الكمبيوتر.' },
    { g: 4, t: 'n', de: 'die Hektik', f: 'nur Singular', ar: 'العجلة (التوتّر والزحمة)', s: 'Auf dem Land leben wir ohne {Hektik} und Stress.', sa: 'في الريف نعيش بدون عجلة وتوتّر.' },
    { g: 4, t: 'n', de: 'der Helfer', pl: 'die Helfer', f: 'die Helferin, die Helferinnen', ar: 'المساعد', s: 'Beim Sommerfest brauchen wir noch fünf {Helfer}.', sa: 'في حفلة الصيف نحتاج إلى خمسة مساعدين آخرين.' },
    { g: 4, t: 'n', de: 'der Notfall', pl: 'die Notfälle', ar: 'حالة الطوارئ', s: 'Bei einem {Notfall} rufen wir die 112 an.', sa: 'في حالة الطوارئ نتّصل بالرقم 112.' },
    { g: 4, t: 'n', de: 'die Unterkunft', pl: 'die Unterkünfte', ar: 'مكان الإقامة (السكن)', s: 'Für die Klassenfahrt suchen wir eine billige {Unterkunft}.', sa: 'لرحلة الفصل نبحث عن مكان إقامة رخيص.' },
    { g: 4, t: 'v', de: 'bieten', f: 'er bietet, hat geboten', ar: 'يقدّم (يوفّر)', s: 'Wir {bieten} Unterkunft und Essen für Helfer.', sa: 'نوفّر السكن والطعام للمساعدين.', konj: { ich: 'biete', du: 'bietest', er: 'bietet', Sie: 'bieten' } },
    { g: 4, t: 'n', de: 'das Einkaufszentrum', pl: 'die Einkaufszentren', ar: 'المركز التجاريّ (المول)', s: 'Im {Einkaufszentrum} gibt es 200 Geschäfte und ein Kino.', sa: 'في المول يوجد 200 محلّ وسينما.' },
    { g: 4, t: 'v', de: 'besitzen', f: 'er besitzt, hat besessen', ar: 'يملك', s: 'Mein Onkel {besitzt} drei Häuser und ein großes Feld.', sa: 'عمّي يملك ثلاثة بيوت وحقلًا كبيرًا.', konj: { ich: 'besitze', du: 'besitzt', er: 'besitzt', Sie: 'besitzen' } },
    { g: 4, t: 'v', de: 'produzieren', f: 'hat produziert', ar: 'يُنتج', s: 'Die Fabrik {produziert} jeden Tag 500 Autos.', sa: 'المصنع يُنتج كل يوم 500 سيارة.', konj: { ich: 'produziere', du: 'produzierst', er: 'produziert', Sie: 'produzieren' } },
    { g: 4, t: 'v', de: 'träumen', f: 'träumen von + D., hat geträumt', ar: 'يحلم بـ', s: 'Ich {träume} von einem Haus mit Garten.', sa: 'أحلم ببيت بحديقة.', konj: { ich: 'träume', du: 'träumst', er: 'träumt', Sie: 'träumen' } },
    { g: 4, t: 'v', de: 'verzichten', f: 'verzichten auf + A., hat verzichtet', ar: 'يستغني عن', s: 'Im Ramadan {verzichten} wir tagsüber auf Essen und Trinken.', sa: 'في رمضان نستغني خلال النهار عن الأكل والشرب.', konj: { ich: 'verzichte', du: 'verzichtest', er: 'verzichtet', Sie: 'verzichten' } },
    { g: 4, t: 'x', de: 'altmodisch', ar: 'قديم الطراز', s: 'Die Kleidung von meinem Opa ist sehr {altmodisch}.', sa: 'ملابس جدّي قديمة الطراز جدًّا.' },
    { g: 4, t: 'x', de: 'damals', ar: 'في ذلك الوقت', s: '{Damals} hatten wir noch keinen Fernseher.', sa: 'في ذلك الوقت لم يكن عندنا تلفزيون بعد.' },

    // 5 Sprichwörter
    { g: 5, t: 'n', de: 'das Sprichwort', pl: 'die Sprichwörter', ar: 'المثل', s: 'Ein deutsches {Sprichwort} sagt: „Reden ist Silber, Schweigen ist Gold.“', sa: 'مثل ألمانيّ يقول: «الكلام من فضّة والسكوت من ذهب.»' },
    { g: 5, t: 'n', de: 'die Erklärung', pl: 'die Erklärungen', ar: 'الشرح (التفسير)', s: 'Die Lehrerin gibt eine einfache {Erklärung} für das Sprichwort.', sa: 'المعلّمة تعطي شرحًا بسيطًا للمثل.' },
    { g: 5, t: 'n', de: 'das Gold', f: 'nur Singular', ar: 'الذهب', s: 'Die Kette ist aus {Gold}. Sie ist sehr teuer.', sa: 'السلسلة من الذهب. إنّها غالية جدًّا.' },
    { g: 5, t: 'n', de: 'der Rat', f: 'nur Singular · einen Rat geben', ar: 'النصح (المشورة)', s: 'Ich gebe dir einen {Rat}: Lern jeden Tag ein bisschen.', sa: 'سأعطيك نصيحة: تعلّم قليلًا كل يوم.' },
    { g: 5, t: 'v', de: 'heilen', f: 'hat/ist geheilt', ar: 'يشفي (يلتئم)', s: 'Die Zeit {heilt} alle Wunden.', sa: 'الوقت يداوي كل الجروح.', konj: { ich: 'heile', du: 'heilst', er: 'heilt', Sie: 'heilen' } },

    // 6 Redemittel (KB „kurz und klar“)
    { g: 6, t: 'w', de: 'Ich wäre gern mehr mit Freunden zusammen.', sg: 'wunsch', ar: 'أتمنّى أن أكون أكثر مع الأصدقاء.' },
    { g: 6, t: 'w', de: 'Wir hätten gern einen Hund.', sg: 'wunsch', ar: 'نتمنّى أن يكون عندنا كلب.' },
    { g: 6, t: 'w', de: 'An deiner Stelle würde ich mit der U-Bahn fahren.', sg: 'rat', ar: 'لو كنت مكانك لركبت مترو الأنفاق.' },
    { g: 6, t: 'w', de: 'Du solltest am Abend das Handy ausschalten.', sg: 'rat', ar: 'يجب أن تطفئ الهاتف في المساء.' },
    { g: 6, t: 'w', de: 'Würdest du mir bitte das Buch geben?', sg: 'bitte', ar: 'هل تعطيني الكتاب من فضلك؟' },
    { g: 6, t: 'w', de: 'Kümmerst du dich um die Getränke?', sg: 'bitte', ar: 'هل تهتمّ أنت بأمر المشروبات؟' },
    { g: 6, t: 'w', de: 'Ja, das wäre super.', sg: 'ja', ar: 'نعم، سيكون ذلك رائعًا.' },
    { g: 6, t: 'w', de: 'Nein, das schaffe ich leider nicht.', sg: 'nein', ar: 'لا، لا أستطيع ذلك للأسف.' },
    { g: 6, t: 'w', de: 'Wollen wir nicht lieber ins Museum gehen?', sg: 'gegen', ar: 'ألا نذهب إلى المتحف بدلًا من ذلك؟' },
    { g: 6, t: 'w', de: 'Passt euch das?', ar: 'هل يناسبكم ذلك؟' },

    // 7 andere wichtige Wörter und Wendungen
    { g: 7, t: 'w', de: 'Acht geben', ar: 'ينتبه (يحترس)', s: 'Gib {Acht}, die Straße ist sehr glatt!', sa: 'احترس، الشارع زلق جدًّا!' },
    { g: 7, t: 'v', de: 'hereinkommen', f: 'herein|kommen, er kommt herein, ist hereingekommen', ar: 'يدخل (إلى هنا)', s: 'Es klopft. – {Kommen} Sie {herein}!', sa: 'أحد يطرق الباب. – ادخل!' },
    { g: 7, t: 'v', de: 'brechen', f: 'er bricht, ist/hat gebrochen', ar: 'ينكسر (يكسر)', s: 'Das Glas ist auf den Boden gefallen und {gebrochen}.', sa: 'الكوب وقع على الأرض وانكسر.', konj: { ich: 'breche', du: 'brichst', er: 'bricht', Sie: 'brechen' } },
    { g: 7, t: 'n', de: 'die Lücke', pl: 'die Lücken', ar: 'الفراغ (الفجوة)', s: 'Ergänzen Sie die Wörter in der {Lücke}.', sa: 'أكمل الكلمات في الفراغ.' },
    { g: 7, t: 'n', de: 'das Mitleid', f: 'nur Singular · Mitleid haben mit + D.', ar: 'الشفقة', s: 'Der kleine Hund ist so dünn. Ich habe {Mitleid} mit ihm.', sa: 'الكلب الصغير نحيف جدًّا. أشعر بالشفقة عليه.' },
    { g: 7, t: 'w', de: 'Du Armer! / Du Arme!', ar: 'يا مسكين! / يا مسكينة!', s: 'Du hast dir das Bein gebrochen? Du {Armer}!', sa: 'كسرت ساقك؟ يا مسكين!' },
    { g: 7, t: 'v', de: 'besorgen', f: 'hat besorgt', ar: 'يجلب (يشتري ما يلزم)', s: 'Ich muss noch Brot im Supermarkt {besorgen}.', sa: 'ما زال عليّ أن أجلب خبزًا من السوبرماركت.', konj: { ich: 'besorge', du: 'besorgst', er: 'besorgt', Sie: 'besorgen' } },
    { g: 7, t: 'n', de: 'der Alkohol', f: 'nur Singular', ar: 'الكحول', s: 'Ich trinke keinen {Alkohol}, nur Tee und Saft.', sa: 'لا أشرب الكحول، فقط الشاي والعصير.' },
    { g: 7, t: 'x', de: 'betrunken', ar: 'سكران', s: 'Wer {betrunken} ist, darf nicht Auto fahren.', sa: 'من كان سكرانًا لا يجوز له أن يقود السيارة.' },
    { g: 7, t: 'v', de: 'bluten', f: 'hat geblutet', ar: 'ينزف', s: 'Ich habe mich geschnitten und der Finger {blutet}.', sa: 'جرحت نفسي والإصبع ينزف.', konj: { ich: 'blute', du: 'blutest', er: 'blutet', Sie: 'bluten' } },
    { g: 7, t: 'x', de: 'effektiv', ar: 'فعّال', s: 'Mit Karteikarten lerne ich sehr {effektiv}.', sa: 'بالبطاقات التعليمية أتعلّم بشكل فعّال جدًّا.' },
    { g: 7, t: 'x', de: 'kühl', ar: 'بارد قليلًا (منعش)', s: 'Am Abend ist es in der Wüste {kühl}. Nimm eine Jacke mit.', sa: 'في المساء يكون الجوّ في الصحراء باردًا قليلًا. خذ جاكيتًا معك.' },
    { g: 7, t: 'x', de: 'niedrig', ar: 'منخفض', s: 'Die Miete ist {niedrig}, nur 300 Euro.', sa: 'الإيجار منخفض، 300 يورو فقط.' },
    { g: 7, t: 'x', de: 'reich', ar: 'غنيّ', s: 'Er ist sehr {reich}. Er besitzt drei Häuser.', sa: 'إنّه غنيّ جدًّا. يملك ثلاثة بيوت.' },
    { g: 7, t: 'x', de: 'meist', f: '= meistens', ar: 'غالبًا', s: 'Am Wochenende sind wir {meist} zu Hause.', sa: 'في نهاية الأسبوع نكون غالبًا في البيت.' },
    { g: 7, t: 'w', de: 'vor allem', f: 'v. a.', ar: 'قبل كل شيء (خصوصًا)', s: 'Ich esse gern Obst, vor {allem} Mangos.', sa: 'أحبّ أكل الفاكهة، خصوصًا المانجو.' },
    { g: 7, t: 'n', de: 'das Berufsleben', f: 'nur Singular', ar: 'الحياة المهنية', s: 'Nach dem Studium beginnt das {Berufsleben}.', sa: 'بعد الدراسة تبدأ الحياة المهنية.' }
  ],

  /* Redemittel „kurz und klar“ (KB S. 135): Situation → passende Reaktion. k = Thema (Reaktionen mit anderem k sind falsch) */
  dialog: [
    { k: 'wunsch', q: 'Was wünschst du dir für die Zukunft?', qa: 'ماذا تتمنّى للمستقبل؟', r: 'Ich hätte gern ein Haus mit Garten.', ra: 'أتمنّى أن يكون عندي بيت بحديقة.' },
    { k: 'wunsch', q: 'Was würdest du gern öfter machen?', qa: 'ماذا تحبّ أن تفعل أكثر؟', r: 'Ich würde gern mehr lesen.', ra: 'أودّ أن أقرأ أكثر.' },
    { k: 'wunsch', q: 'Bist du mit deinem Leben zufrieden?', qa: 'هل أنت راضٍ عن حياتك؟', r: 'Ja, aber ich wäre gern öfter mit Freunden zusammen.', ra: 'نعم، لكنّي أتمنّى أن أكون أكثر مع الأصدقاء.' },
    { k: 'wunsch', q: 'Was möchten eure Kinder?', qa: 'ماذا يريد أطفالكم؟', r: 'Sie hätten gern einen Hund.', ra: 'يتمنّون أن يكون عندهم كلب.' },
    { k: 'rat', q: 'Meine Kollegen reden im Büro ständig laut.', qa: 'زملائي يتكلّمون في المكتب بصوت عالٍ باستمرار.', r: 'Du könntest ihnen sagen, dass sie leise reden sollen.', ra: 'يمكنك أن تقول لهم أن يتكلّموا بهدوء.' },
    { k: 'rat', q: 'Mein Handy klingelt auch am Abend ständig.', qa: 'هاتفي يرنّ باستمرار حتى في المساء.', r: 'Du solltest es am Abend ausschalten.', ra: 'يجب أن تطفئه في المساء.' },
    { k: 'rat', q: 'Ich stehe jeden Morgen eine Stunde im Stau.', qa: 'أقف كل صباح ساعة في الزحمة.', r: 'An deiner Stelle würde ich mit der U-Bahn fahren.', ra: 'لو كنت مكانك لركبت مترو الأنفاق.' },
    { k: 'rat', q: 'Ich habe zu viel Arbeit und keine Zeit für die Familie.', qa: 'عندي عمل كثير جدًّا وليس عندي وقت للعائلة.', r: 'An deiner Stelle würde ich mit dem Chef sprechen.', ra: 'لو كنت مكانك لتحدّثت مع المدير.' },
    { k: 'plan', q: 'Wir könnten am Samstag einen Ausflug an den See machen.', qa: 'يمكننا أن نقوم برحلة إلى البحيرة يوم السبت.', r: 'Ja, das wäre super. Ich kümmere mich um das Essen.', ra: 'نعم، سيكون ذلك رائعًا. سأهتمّ أنا بأمر الأكل.' },
    { k: 'plan', q: 'Wollen wir am Sonntag grillen?', qa: 'هل نشوي يوم الأحد؟', r: 'Wollen wir nicht lieber ins Museum gehen? Es soll regnen.', ra: 'ألا نذهب إلى المتحف بدلًا من ذلك؟ يُقال إنّها ستمطر.' },
    { k: 'plan', q: 'Ich habe eine Idee: Wir machen eine Party für Ahmed.', qa: 'عندي فكرة: نقيم حفلة لأحمد.', r: 'Genau! Er hat nächste Woche Geburtstag.', ra: 'بالضبط! عيد ميلاده الأسبوع القادم.' },
    { k: 'plan', q: 'Wir treffen uns um sieben Uhr am Bahnhof. Passt euch das?', qa: 'نلتقي الساعة السابعة في المحطّة. هل يناسبكم ذلك؟', r: 'Nee, lieber nicht. Sieben Uhr ist zu früh.', ra: 'لا، الأفضل لا. الساعة السابعة مبكّرة جدًّا.' },
    { k: 'plan', q: 'Würdest du bitte die Getränke besorgen?', qa: 'هل تجلب المشروبات من فضلك؟', r: 'Nein, das schaffe ich leider nicht. Ich habe kein Auto.', ra: 'لا، لا أستطيع ذلك للأسف. ليست عندي سيارة.' },
    { k: 'plan', q: 'Könntest du mir beim Umzug helfen?', qa: 'هل يمكنك أن تساعدني في الانتقال؟', r: 'Klar, gern. Wann denn?', ra: 'طبعًا، بكل سرور. متى؟' },
    { k: 'wo', q: 'Worauf freust du dich?', qa: 'إلى ماذا تتطلّع؟', r: 'Auf den Urlaub in Ägypten.', ra: 'إلى الإجازة في مصر.' },
    { k: 'wo', q: 'Woran erinnerst du dich gern?', qa: 'ماذا تتذكّر بسرور؟', r: 'An meine Kindheit in Alexandria.', ra: 'طفولتي في الإسكندرية.' },
    { k: 'wo', q: 'Mit wem hast du dich so lange unterhalten?', qa: 'مع من تحادثت كل هذا الوقت؟', r: 'Mit meiner Nachbarin.', ra: 'مع جارتي.' },
    { k: 'wo', q: 'Worüber ärgerst du dich?', qa: 'من ماذا أنت منزعج؟', r: 'Über den Stau jeden Morgen.', ra: 'من الزحمة كل صباح.' },
    { k: 'wo', q: 'Wofür interessierst du dich?', qa: 'بماذا تهتمّ؟', r: 'Für Fußball und Geschichte.', ra: 'بكرة القدم والتاريخ.' }
  ],
  dialogThemen: {
    wunsch: ['Wünsche äußern (Konjunktiv II)', 'التعبير عن الأمنيات (صيغة التمنّي)'],
    rat: ['Ratschläge geben', 'تقديم النصائح'],
    plan: ['bitten und gemeinsam planen', 'الطلب والتخطيط المشترك'],
    wo: ['Fragen mit wo(r) + Präposition', 'الأسئلة بـ wo(r) + حرف جرّ']
  },

  /* Rollenspiele: Sie spielen B. d = zwei Sätze, die an dieser Stelle NICHT passen */
  gespraeche: [
    {
      titel: 'Zu viel Stress', titelAr: 'ضغط كثير جدًّا', a: 'Omar', b: 'Sie',
      sit: 'Ihr Freund Omar hat sehr viel Stress bei der Arbeit. Hören Sie zu und geben Sie ihm Ratschläge.', sitAr: 'صديقك عمر عنده ضغط كبير جدًّا في العمل. استمع إليه وأعطه نصائح.',
      zeilen: [
        { p: 'a', de: 'Ach, ich bin so müde. Ich arbeite jeden Tag zehn Stunden.', ar: 'آه، أنا متعب جدًّا. أعمل كل يوم عشر ساعات.' },
        { p: 'b', de: 'Du Armer! Das ist wirklich zu viel. An deiner Stelle würde ich mit dem Chef sprechen.', ar: 'يا مسكين! هذا كثير جدًّا حقًّا. لو كنت مكانك لتحدّثت مع المدير.', d: ['So toll! Ich hätte gern einen Hund.', 'Genau! Wir machen eine Party.'] },
        { p: 'a', de: 'Das habe ich schon versucht. Aber er sagt, die Frist für das Projekt ist nächste Woche.', ar: 'حاولت ذلك بالفعل. لكنّه يقول إنّ مهلة المشروع الأسبوع القادم.' },
        { p: 'b', de: 'Und nach der Arbeit? Kannst du dich dann entspannen?', ar: 'وبعد العمل؟ هل تستطيع أن تسترخي حينها؟', d: ['Und das Gold? Ist es teuer?', 'Worauf freust du dich? Auf den Export?'] },
        { p: 'a', de: 'Nein, die Kollegen rufen mich ständig an, auch am Abend.', ar: 'لا، الزملاء يتّصلون بي باستمرار، حتى في المساء.' },
        { p: 'b', de: 'Du solltest am Abend das Handy ausschalten. Die Arbeit kann bis morgen warten.', ar: 'يجب أن تطفئ الهاتف في المساء. العمل يمكن أن ينتظر حتى الغد.', d: ['Du solltest ein Einkaufszentrum bauen.', 'Wir hätten gern einen Hund.'] },
        { p: 'a', de: 'Du hast recht. Ich verbringe auch viel zu wenig Zeit mit meinen Kindern.', ar: 'معك حقّ. وأقضي أيضًا وقتًا قليلًا جدًّا مع أطفالي.' },
        { p: 'b', de: 'Meiner Meinung nach brauchst du Urlaub. Du könntest mit der Familie ans Meer fahren.', ar: 'في رأيي أنت تحتاج إلى إجازة. يمكنك أن تسافر مع العائلة إلى البحر.', d: ['Meiner Meinung nach ist das Glas gebrochen.', 'Meiner Meinung nach ist Strom altmodisch.'] },
        { p: 'a', de: 'Das ist eine gute Idee. Danke für deinen Rat!', ar: 'هذه فكرة جيدة. شكرًا على نصيحتك!' },
        { p: 'b', de: 'Gern. Und wenn du reden willst, ruf mich an – aber nicht mitten in der Nacht!', ar: 'العفو. وإذا أردت أن تتكلّم، اتّصل بي – لكن ليس في منتصف الليل!', d: ['Gern. Das Glas ist gebrochen.', 'Gern. Ich verzichte auf Strom.'] }
      ]
    },
    {
      titel: 'Einen Kursausflug planen', titelAr: 'التخطيط لرحلة الدورة', a: 'Lehrerin', b: 'Sie',
      sit: 'Der Deutschkurs ist bald zu Ende. Ihre Lehrerin möchte mit dem Kurs einen Ausflug machen. Sie planen zusammen.', sitAr: 'دورة الألمانية ستنتهي قريبًا. معلّمتك تريد أن تقوم برحلة مع الدورة. تخطّطان معًا.',
      zeilen: [
        { p: 'a', de: 'Ich möchte mit euch zum Abschluss einen Ausflug machen. Habt ihr eine Idee?', ar: 'أريد أن أقوم معكم برحلة في نهاية الدورة. هل عندكم فكرة؟' },
        { p: 'b', de: 'Ich habe eine Idee: Wir könnten eine Schifffahrt auf dem Rhein machen.', ar: 'عندي فكرة: يمكننا أن نقوم برحلة بالسفينة على نهر الراين.', d: ['Du Armer! Ich habe Mitleid mit dir.', 'Ich habe mich an der Hand verletzt.'] },
        { p: 'a', de: 'Schön, aber das ist ziemlich teuer. Nicht alle können so viel bezahlen.', ar: 'جميل، لكنّ هذا مكلف إلى حدّ ما. ليس الجميع يستطيعون أن يدفعوا كل هذا.' },
        { p: 'b', de: 'Stimmt. Wollen wir nicht lieber ein Picknick im Park machen? Jeder bringt etwas mit.', ar: 'صحيح. ألا نقيم نزهة في الحديقة بدلًا من ذلك؟ كل واحد يُحضر شيئًا.', d: ['Stimmt. Die Fabrik produziert 500 Autos.', 'Stimmt. Ich bin Hausmann.'] },
        { p: 'a', de: 'Ja, das passt! Und wann? Am Samstag, den 20. Juni?', ar: 'نعم، هذا مناسب! ومتى؟ يوم السبت 20 يونيو؟' },
        { p: 'b', de: 'Das geht bei mir leider nicht. Wir könnten doch auch am Sonntag gehen.', ar: 'هذا لا يناسبني للأسف. يمكننا أيضًا أن نذهب يوم الأحد.', d: ['Das geht. Die Zeit heilt alle Wunden.', 'Ich würde gern mehr lesen.'] },
        { p: 'a', de: 'Gut, dann Sonntag, den 21. Juni. Würdest du dich um die Getränke kümmern?', ar: 'جيد، إذن الأحد 21 يونيو. هل تهتمّ أنت بأمر المشروبات؟' },
        { p: 'b', de: 'Klar, gern. Ich besorge Wasser und Saft. Und ich backe einen Kuchen.', ar: 'طبعًا، بكل سرور. سأجلب ماءً وعصيرًا. وسأخبز كعكة.', d: ['Klar. Ich ärgere mich über den Stau.', 'Klar. Damals hatten wir keinen Strom.'] },
        { p: 'a', de: 'Super! Ich schreibe allen eine Mail. Einverstanden?', ar: 'رائع! سأكتب للجميع رسالة. موافقون؟' },
        { p: 'b', de: 'Einverstanden! Ich freue mich schon auf den Ausflug.', ar: 'موافق! أتطلّع بالفعل إلى الرحلة.', d: ['Einverstanden! Ich erinnere mich nicht an das Feuer.', 'Einverstanden! Die Firma hat mich entlassen.'] }
      ]
    },
    {
      titel: 'Wie war es früher?', titelAr: 'كيف كان الأمر في الماضي؟', a: 'Ihre Tochter', b: 'Sie',
      sit: 'Ihre Tochter macht ein Schulprojekt zum Thema „Früher und heute“. Sie fragt Sie nach Ihrer Kindheit in Ägypten.', sitAr: 'ابنتك تعمل على مشروع مدرسيّ عن موضوع «الماضي والحاضر». تسألك عن طفولتك في مصر.',
      zeilen: [
        { p: 'a', de: 'Papa, wie hast du als Kind gewohnt?', ar: 'بابا، كيف كنت تسكن وأنت طفل؟' },
        { p: 'b', de: 'Wir haben in einem kleinen Dorf am Nil gewohnt. Mein Vater hat das Haus selbst gebaut.', ar: 'سكنّا في قرية صغيرة على النيل. أبي بنى البيت بنفسه.', d: ['Du solltest das Handy ausschalten.', 'Wollen wir nicht lieber ins Museum gehen?'] },
        { p: 'a', de: 'Hattet ihr damals schon Strom?', ar: 'هل كانت عندكم كهرباء في ذلك الوقت؟' },
        { p: 'b', de: 'Ja, aber nicht immer. Meine Mutter hat oft auf dem Feuer oder mit Gas gekocht.', ar: 'نعم، لكن ليس دائمًا. أمّي كانت تطبخ غالبًا على النار أو بالغاز.', d: ['Ja, ich hätte gern einen Hund.', 'Ja, die Frist endet am Freitag.'] },
        { p: 'a', de: 'Und was habt ihr in der Freizeit gemacht? Es gab ja kein Internet.', ar: 'وماذا كنتم تفعلون في وقت الفراغ؟ لم يكن هناك إنترنت.' },
        { p: 'b', de: 'Wir haben draußen Fußball gespielt. Ich erinnere mich noch gut an die Spiele mit meinen Cousins.', ar: 'لعبنا كرة القدم في الخارج. ما زلت أتذكّر جيدًا المباريات مع أولاد عمّي.', d: ['Ich würde mit dem Chef sprechen.', 'Wir hätten gern eine Heizung.'] },
        { p: 'a', de: 'War das Leben früher besser?', ar: 'هل كانت الحياة أفضل في الماضي؟' },
        { p: 'b', de: 'Es war einfacher. Wir hatten wenig, aber es gab keine Hektik.', ar: 'كانت أبسط. كان عندنا القليل، لكن لم تكن هناك عجلة وتوتّر.', d: ['Es war ein Notfall. Ich rufe die 112 an.', 'Es war Gold. Die Kette ist teuer.'] },
        { p: 'a', de: 'Würdest du gern wieder so leben?', ar: 'هل تودّ أن تعيش هكذا مرّة أخرى؟' },
        { p: 'b', de: 'Nein, ich möchte nicht auf Strom und Internet verzichten. Aber ich wäre gern öfter im Dorf.', ar: 'لا، لا أريد أن أستغني عن الكهرباء والإنترنت. لكنّي أتمنّى أن أكون في القرية أكثر.', d: ['Nein, das schaffe ich leider nicht. Ich habe kein Auto.', 'Nein, die Firma musste ihn entlassen.'] }
      ]
    },
    {
      titel: 'Eine Party organisieren', titelAr: 'تنظيم حفلة', a: 'Sara', b: 'Sie',
      sit: 'Ihr Freund Ahmed hat nächste Woche Geburtstag. Sie und Ihre Freundin Sara organisieren eine Überraschungsparty.', sitAr: 'صديقكما أحمد عيد ميلاده الأسبوع القادم. أنت وصديقتك سارة تنظّمان حفلة مفاجئة.',
      zeilen: [
        { p: 'a', de: 'Wollen wir für Ahmed eine Überraschungsparty machen?', ar: 'هل نقيم لأحمد حفلة مفاجئة؟' },
        { p: 'b', de: 'Ja, das wäre super! Er freut sich bestimmt.', ar: 'نعم، سيكون ذلك رائعًا! سيفرح بالتأكيد.', d: ['Nein, ich habe mich verletzt. Der Finger blutet.', 'Ja, Reden ist Silber.'] },
        { p: 'a', de: 'Wir könnten die Party bei mir machen. Am Freitagabend. Passt dir das?', ar: 'يمكننا أن نقيم الحفلة عندي. يوم الجمعة مساءً. هل يناسبك ذلك؟' },
        { p: 'b', de: 'Ja, das passt! Würdest du die Freunde einladen? Du hast alle Telefonnummern.', ar: 'نعم، هذا مناسب! هل تدعين أنت الأصدقاء؟ عندك كل أرقام الهواتف.', d: ['Ja. Damals hatten wir kein Gas.', 'Ja. Der Import ist teuer.'] },
        { p: 'a', de: 'Klar, gern. Und kümmerst du dich um das Essen?', ar: 'طبعًا، بكل سرور. وهل تهتمّ أنت بأمر الأكل؟' },
        { p: 'b', de: 'Ja. Ich backe eine Torte und besorge Getränke. Aber ich habe kein Auto. Könntest du mich am Donnerstag zum Supermarkt fahren?', ar: 'نعم. سأخبز تورتة وأجلب المشروبات. لكن ليست عندي سيارة. هل يمكنك أن توصليني يوم الخميس إلى السوبرماركت؟', d: ['Ja. An deiner Stelle würde ich mit der U-Bahn fahren.', 'Ja. Die Zeit vergeht schnell.'] },
        { p: 'a', de: 'Am Donnerstag geht es bei mir leider nicht. Vielleicht am Mittwoch?', ar: 'يوم الخميس لا يناسبني للأسف. ربما يوم الأربعاء؟' },
        { p: 'b', de: 'Mittwoch ist gut. Wie bringen wir Ahmed zu dir, ohne dass er etwas merkt?', ar: 'الأربعاء جيد. كيف نُحضر أحمد إليك دون أن يلاحظ شيئًا؟', d: ['Mittwoch ist gut. Ich ärgere mich über die Heizung.', 'Mittwoch. Ich habe Mitleid mit dem Hund.'] },
        { p: 'a', de: 'Ich habe eine Idee: Du sagst ihm, ihr guckt bei mir zusammen Fußball.', ar: 'عندي فكرة: تقول له إنّكما ستشاهدان كرة القدم عندي معًا.' },
        { p: 'b', de: 'Genau! Das glaubt er bestimmt. Ich freue mich schon auf sein Gesicht!', ar: 'بالضبط! سيصدّق ذلك بالتأكيد. أتطلّع بالفعل إلى رؤية وجهه!', d: ['Genau! Die Firma hat ihn entlassen.', 'Nee, lieber nicht. Ich habe keine Zeit.'] }
      ]
    },
    {
      titel: 'Ein kleiner Unfall in der Küche', titelAr: 'حادث صغير في المطبخ', a: 'Kollegin Anna', b: 'Sie',
      sit: 'Sie haben sich beim Kochen in der Firmenküche verletzt. Ihre Kollegin Anna kommt herein.', sitAr: 'جرحت نفسك أثناء الطبخ في مطبخ الشركة. زميلتك آنا تدخل.',
      zeilen: [
        { p: 'a', de: 'Oh nein, was ist passiert? Du blutest ja!', ar: 'لا، ماذا حدث؟ أنت تنزف!' },
        { p: 'b', de: 'Ich habe mich mit dem Messer an der Hand verletzt.', ar: 'جرحت يدي بالسكّين.', d: ['Ich hätte gern einen Hund.', 'Wir könnten einen Ausflug an den See machen.'] },
        { p: 'a', de: 'Du Armer! Zeig mal. Ist es schlimm? Ist das ein Notfall?', ar: 'يا مسكين! أرني. هل الأمر خطير؟ هل هذه حالة طوارئ؟' },
        { p: 'b', de: 'Nein, ich glaube nicht. Aber könntest du mir bitte ein Pflaster geben?', ar: 'لا، لا أظنّ. لكن هل يمكنك من فضلك أن تعطيني لاصقًا طبّيًّا؟', d: ['Nein. Worauf freust du dich?', 'Nein. Der Export ist wichtig.'] },
        { p: 'a', de: 'Natürlich, im Schrank ist ein Erste-Hilfe-Kasten. So, hier.', ar: 'طبعًا، في الدولاب صندوق إسعافات أوّلية. تفضّل.' },
        { p: 'b', de: 'Danke. Das Glas ist auch gebrochen. Gib Acht, da liegen noch Stücke auf dem Boden.', ar: 'شكرًا. والكوب انكسر أيضًا. احترسي، ما زالت هناك قطع على الأرض.', d: ['Danke. Ich würde gern mehr lesen.', 'Danke. Wir hätten gern einen Hund.'] },
        { p: 'a', de: 'Ich mache das schon. An deiner Stelle würde ich heute früher nach Hause gehen.', ar: 'سأتولّى ذلك. لو كنت مكانك لذهبت إلى البيت اليوم مبكّرًا.' },
        { p: 'b', de: 'Meinst du? Aber die Frist für den Bericht ist morgen.', ar: 'هل تظنّين ذلك؟ لكنّ مهلة التقرير غدًا.', d: ['Meinst du? Ich erinnere mich an meine Kindheit.', 'Meinst du? Das Einkaufszentrum hat 200 Geschäfte.'] },
        { p: 'a', de: 'Kein Problem, ich sage es dem Chef. Gesundheit ist wichtiger.', ar: 'لا مشكلة، سأقول ذلك للمدير. الصحّة أهمّ.' },
        { p: 'b', de: 'Das ist sehr nett von dir. Vielen Dank für deine Hilfe!', ar: 'هذا لطف كبير منك. شكرًا جزيلًا على مساعدتك!', d: ['Nee, lieber nicht. Wollen wir grillen?', 'Das ist altmodisch. Ich verzichte darauf.'] }
      ]
    }
  ],

  /* Sprechkarten (wie Goethe A2 Sprechen Teil 1): Stichwort → Frage → Musterantwort */
  fragen: [
    { stich: 'Kindheit?', q: 'Woran erinnerst du dich gern aus deiner Kindheit?', qa: 'ماذا تتذكّر بسرور من طفولتك؟', a: 'Ich erinnere mich gern an die Ferien bei meiner Oma auf dem Land.', aa: 'أتذكّر بسرور العطلات عند جدّتي في الريف.' },
    { stich: 'Früher?', q: 'Was war früher anders als heute?', qa: 'ما الذي كان مختلفًا في الماضي عن اليوم؟', a: 'Früher hatten wir kein Handy. Wir haben mehr draußen gespielt.', aa: 'في الماضي لم يكن عندنا هاتف محمول. كنّا نلعب في الخارج أكثر.' },
    { stich: 'Wunsch?', q: 'Was hättest du gern?', qa: 'ماذا تتمنّى أن يكون عندك؟', a: 'Ich hätte gern mehr Zeit für meine Familie.', aa: 'أتمنّى أن يكون عندي وقت أكثر لعائلتي.' },
    { stich: 'Traum?', q: 'Wovon träumst du?', qa: 'بماذا تحلم؟', a: 'Ich träume von einer guten Arbeit als Ingenieur in Deutschland.', aa: 'أحلم بعمل جيد كمهندس في ألمانيا.' },
    { stich: 'Freuen?', q: 'Worauf freust du dich?', qa: 'إلى ماذا تتطلّع؟', a: 'Ich freue mich auf den Sommer, dann besuche ich meine Familie in Ägypten.', aa: 'أتطلّع إلى الصيف، فحينها أزور عائلتي في مصر.' },
    { stich: 'Ärgern?', q: 'Worüber ärgerst du dich manchmal?', qa: 'من ماذا تنزعج أحيانًا؟', a: 'Ich ärgere mich, wenn der Bus zu spät kommt.', aa: 'أنزعج عندما تتأخّر الحافلة.' },
    { stich: 'Interessen?', q: 'Wofür interessierst du dich?', qa: 'بماذا تهتمّ؟', a: 'Ich interessiere mich für Technik und Autos.', aa: 'أهتمّ بالتكنولوجيا والسيارات.' },
    { stich: 'Freizeit?', q: 'Mit wem verbringst du deine Freizeit?', qa: 'مع من تقضي وقت فراغك؟', a: 'Meistens mit meiner Familie und manchmal mit Freunden.', aa: 'غالبًا مع عائلتي وأحيانًا مع الأصدقاء.' },
    { stich: 'Handy?', q: 'Schaltest du dein Handy manchmal aus?', qa: 'هل تطفئ هاتفك أحيانًا؟', a: 'Ja, beim Essen und in der Nacht schalte ich es aus.', aa: 'نعم، أثناء الأكل وفي الليل أطفئه.' },
    { stich: 'Rat?', q: 'Was würdest du einem neuen Deutschlerner raten?', qa: 'بماذا تنصح متعلّمًا جديدًا للألمانية؟', a: 'Ich würde jeden Tag deutsche Nachrichten hören.', aa: 'لو كنت مكانه لسمعت الأخبار الألمانية كل يوم.' },
    { stich: 'Sparen?', q: 'Wofür sparst du?', qa: 'لأيّ شيء تدّخر؟', a: 'Ich spare für eine Reise nach Ägypten.', aa: 'أدّخر من أجل رحلة إلى مصر.' },
    { stich: 'Verzichten?', q: 'Worauf könntest du nicht verzichten?', qa: 'عن أيّ شيء لا تستطيع أن تستغني؟', a: 'Auf meinen Tee am Morgen könnte ich nicht verzichten.', aa: 'لا أستطيع أن أستغني عن شاي الصباح.' },
    { stich: 'Sprichwort?', q: 'Kennst du ein Sprichwort aus deinem Land?', qa: 'هل تعرف مثلًا من بلدك؟', a: 'Ja: „Der Nachbar kommt vor dem Haus.“ Gute Nachbarn sind sehr wichtig.', aa: 'نعم: «الجار قبل الدار». الجيران الطيّبون مهمّون جدًّا.' },
    { stich: 'Ausflug?', q: 'Was könnten wir am Wochenende zusammen machen?', qa: 'ماذا يمكننا أن نفعل معًا في نهاية الأسبوع؟', a: 'Wir könnten ein Picknick im Park machen. Passt dir das?', aa: 'يمكننا أن نقيم نزهة في الحديقة. هل يناسبك ذلك؟' },
    { stich: 'Zeit?', q: 'Wann vergeht die Zeit für dich schnell?', qa: 'متى يمضي الوقت بسرعة بالنسبة لك؟', a: 'Wenn ich mit Freunden zusammen bin, vergeht die Zeit sehr schnell.', aa: 'عندما أكون مع الأصدقاء يمضي الوقت بسرعة كبيرة.' }
  ],

  /* Situationen für die Kapitelprüfung: a = richtige Wendung (= Eintrag in w), d = 3 Ablenker, die in der Situation NICHT passen */
  sit: [
    { a: 'Ich wäre gern mehr mit Freunden zusammen.', d: ['Würdest du mir bitte das Buch geben?', 'Nein, das schaffe ich leider nicht.', 'Passt euch das?'], s: 'Sie arbeiten viel und sehen Ihre Freunde kaum. Sie sagen, was Sie sich wünschen.', sa: 'تعمل كثيرًا ولا تكاد ترى أصدقاءك. تقول ما تتمنّاه.' },
    { a: 'Wir hätten gern einen Hund.', d: ['Du solltest am Abend das Handy ausschalten.', 'Nein, das schaffe ich leider nicht.', 'Passt euch das?'], s: 'Ihre Kinder lieben Tiere. Sie erzählen von dem Wunsch der Familie.', sa: 'أطفالك يحبّون الحيوانات. تحكي عن أمنية العائلة.' },
    { a: 'An deiner Stelle würde ich mit der U-Bahn fahren.', d: ['Wir hätten gern einen Hund.', 'Ja, das wäre super.', 'Kümmerst du dich um die Getränke?'], s: 'Ihr Freund steht jeden Morgen eine Stunde mit dem Auto im Stau.', sa: 'صديقك يقف كل صباح ساعة بالسيارة في الزحمة.' },
    { a: 'Du solltest am Abend das Handy ausschalten.', d: ['Ja, das wäre super.', 'Wir hätten gern einen Hund.', 'Würdest du mir bitte das Buch geben?'], s: 'Ihre Freundin schläft schlecht, weil ihr Handy die ganze Nacht klingelt.', sa: 'صديقتك تنام بشكل سيّئ، لأنّ هاتفها يرنّ طوال الليل.' },
    { a: 'Würdest du mir bitte das Buch geben?', d: ['Ich wäre gern mehr mit Freunden zusammen.', 'An deiner Stelle würde ich mit der U-Bahn fahren.', 'Nein, das schaffe ich leider nicht.'], s: 'Das Buch liegt neben Ihrem Kollegen. Sie können es nicht erreichen. Sie bitten ihn höflich.', sa: 'الكتاب بجانب زميلك. لا تستطيع الوصول إليه. تطلب منه بأدب.' },
    { a: 'Kümmerst du dich um die Getränke?', d: ['Wir hätten gern einen Hund.', 'Du solltest am Abend das Handy ausschalten.', 'Nein, das schaffe ich leider nicht.'], s: 'Sie planen eine Party. Sie machen das Essen. Ihr Freund soll Wasser und Saft besorgen.', sa: 'تخطّطان لحفلة. أنت تُعدّ الأكل. صديقك يجب أن يجلب الماء والعصير.' },
    { a: 'Ja, das wäre super.', d: ['Nein, das schaffe ich leider nicht.', 'Du solltest am Abend das Handy ausschalten.', 'Wollen wir nicht lieber ins Museum gehen?'], s: 'Ihre Nachbarin fragt: „Soll ich Sie morgen zum Bahnhof fahren?“ Sie freuen sich.', sa: 'جارتك تسأل: «هل أوصلك غدًا إلى المحطّة؟» أنت فرحان.' },
    { a: 'Nein, das schaffe ich leider nicht.', d: ['Ja, das wäre super.', 'Wir hätten gern einen Hund.', 'Ich wäre gern mehr mit Freunden zusammen.'], s: 'Der Chef fragt: „Können Sie den Bericht bis heute Abend schreiben?“ Das ist zu viel Arbeit.', sa: 'المدير يسأل: «هل يمكنك أن تكتب التقرير حتى هذا المساء؟» هذا عمل كثير جدًّا.' },
    { a: 'Wollen wir nicht lieber ins Museum gehen?', d: ['Ja, das wäre super.', 'Du solltest am Abend das Handy ausschalten.', 'Wir hätten gern einen Hund.'], s: 'Ihr Freund möchte im Park grillen, aber es regnet. Sie haben einen anderen Vorschlag.', sa: 'صديقك يريد أن يشوي في الحديقة، لكنّها تمطر. عندك اقتراح آخر.' },
    { a: 'Passt euch das?', d: ['Nein, das schaffe ich leider nicht.', 'Wir hätten gern einen Hund.', 'Du solltest am Abend das Handy ausschalten.'], s: 'Sie schlagen Ihren Freunden einen Termin vor und möchten wissen, ob alle Zeit haben.', sa: 'تقترح على أصدقائك موعدًا وتريد أن تعرف هل عند الجميع وقت.' }
  ],

  /* Lückentexte für die Kapitelprüfung: (n:Lösung) im Text, bank = Auswahl für alle Lücken (jedes Wort passt nur an EINE Stelle) */
  texte: [
    {
      titel: 'Meine Kindheit in Ägypten', titelAr: 'طفولتي في مصر',
      text: 'Wie schnell die Zeit (1:vergeht)! Ich (2:erinnere) mich noch gut an meine Kindheit in einem Dorf am Nil.\n(3:Damals) hatten wir nicht immer Strom. Meine Mutter hat oft mit (4:Gas) gekocht.\nWir hatten wenig Geld, aber es gab keine (5:Hektik). Heute (6:träume) ich manchmal von diesem einfachen Leben.',
      bank: ['Damals', 'erinnere', 'Export', 'Gas', 'Hektik', 'reich', 'träume', 'vergeht']
    },
    {
      titel: 'Ein Rat für Omar', titelAr: 'نصيحة لعمر',
      text: 'Lieber Omar,\ndu hast geschrieben, dass deine Kollegen dich (1:ständig) anrufen, auch am Abend.\nAn deiner (2:Stelle) würde ich das Handy nach der Arbeit (3:ausschalten).\nDu solltest mehr Zeit mit deiner Familie (4:verbringen). Und vergiss nicht: Die (5:Gesundheit) ist wichtiger als die Arbeit!\nViele Grüße',
      bank: ['ausschalten', 'Gesundheit', 'Gold', 'ständig', 'Stelle', 'verbringen', 'Werktag']
    }
  ]
};
