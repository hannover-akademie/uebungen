/* Wortschatztrainer – Aspekte neu B2, Kapitel 3 „Arbeit ist das halbe Leben?“
   Quellen: Kursbuch S. 40–55 (Auftakt, Module 1–4, Porträt, Grammatik-Rückschau, Film) + Arbeitsbuch S. 34–35 (Wortschatz).
   B2-Schwerpunkt: Nomen-Verb-Verbindungen der Arbeitswelt (Berufserfahrung sammeln, Erwartungen erfüllen, Druck ausüben),
   Redewendungen (den Job an den Nagel hängen, Beruf und Familie unter einen Hut bekommen), zweiteilige Konnektoren,
   Redemittel für Bewerbung und Vorstellungsgespräch. */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['b2-3'] = {
  kurs: 'b2', k: 3, titel: 'Arbeit ist das halbe Leben?', quelle: 'Kursbuch S. 40–55 · Arbeitsbuch S. 34–35 (Wortschatz)',
  gruppen: [
    { de: 'Berufe, Tätigkeiten und Arbeitswelt', ar: 'المهن والمهامّ وعالم العمل' },
    { de: 'Traumberufe', ar: 'مهن الأحلام' },
    { de: 'Stellensuche und zweiteilige Konnektoren', ar: 'البحث عن وظيفة وأدوات الربط المزدوجة' },
    { de: 'Glücklich im Job?', ar: 'سعيد في العمل؟' },
    { de: 'Teamgeist', ar: 'روح الفريق' },
    { de: 'Bewerbung und Lebenslauf', ar: 'طلب التوظيف والسيرة الذاتية' },
    { de: 'Gleichberechtigung und Unternehmen', ar: 'المساواة والشركات' },
    { de: 'Redemittel: über Erfahrungen, Wichtiges und Erwartungen sprechen', ar: 'تعبيرات: الحديث عن التجارب والأولويات والتوقّعات' },
    { de: 'Redemittel: eine Bewerbung schreiben', ar: 'تعبيرات: كتابة طلب توظيف' }
  ],
  w: [
    // 0 Berufe, Tätigkeiten und Arbeitswelt
    { g: 0, t: 'w', de: 'Anrufe entgegennehmen', ar: 'يستقبل المكالمات', s: 'Am Empfang {nehme} ich Anrufe entgegen und vereinbare Termine.', sa: 'في الاستقبال أستقبل المكالمات وأحدّد المواعيد.' },
    { g: 0, t: 'w', de: 'eine Diagnose stellen', ar: 'يشخّص المرض', s: 'Der Arzt hat schnell die richtige Diagnose {gestellt}.', sa: 'شخّص الطبيب المرض بشكل صحيح بسرعة.' },
    { g: 0, t: 'w', de: 'Medikamente verschreiben', ar: 'يصف الأدوية', s: 'Nur ein Arzt darf diese Medikamente {verschreiben}.', sa: 'الطبيب فقط يحقّ له أن يصف هذه الأدوية.' },
    { g: 0, t: 'w', de: 'einen Vertrag aufsetzen', ar: 'يصوغ عقدًا', s: 'Die Juristin hat den Vertrag {aufgesetzt}.', sa: 'المحامية صاغت العقد.' },
    { g: 0, t: 'w', de: 'eine Skizze anfertigen', ar: 'يرسم رسمًا تخطيطيًّا', s: 'Bevor die Designerin ein Kleid näht, {fertigt} sie eine Skizze an.', sa: 'قبل أن تخيط المصمّمة فستانًا ترسم رسمًا تخطيطيًّا.' },
    { g: 0, t: 'n', de: 'der Nebenjob', pl: 'die Nebenjobs', ar: 'العمل الجانبيّ', s: 'Mein Studium habe ich durch einen {Nebenjob} finanziert.', sa: 'موّلت دراستي بعمل جانبيّ.' },
    { g: 0, t: 'n', de: 'die Teilzeitstelle', pl: 'die Teilzeitstellen', f: 'Gegenteil: die Vollzeitstelle', ar: 'الوظيفة بدوام جزئيّ', s: 'Seit der Geburt meines Sohnes suche ich eine {Teilzeitstelle}.', sa: 'منذ ولادة ابني أبحث عن وظيفة بدوام جزئيّ.' },
    { g: 0, t: 'n', de: 'die Herausforderung', pl: 'die Herausforderungen', ar: 'التحدّي', s: 'Zu viel Routine ist mir zu langweilig, ich brauche neue {Herausforderungen}.', sa: 'الروتين الكثير مملّ بالنسبة لي، أحتاج إلى تحدّيات جديدة.' },
    { g: 0, t: 'n', de: 'die Abteilung', pl: 'die Abteilungen', ar: 'القسم', s: 'Mein Mann arbeitet seit drei Jahren in der {Abteilung} Marketing.', sa: 'زوجي يعمل منذ ثلاث سنوات في قسم التسويق.' },
    { g: 0, t: 'w', de: 'Karriere machen', ar: 'يحقّق تقدّمًا مهنيًّا', s: 'In vielen Firmen kann man nur in Vollzeit {Karriere} machen.', sa: 'في شركات كثيرة لا يمكن تحقيق تقدّم مهنيّ إلّا بدوام كامل.' },
    { g: 0, t: 'w', de: 'den Lebensunterhalt verdienen', ar: 'يكسب قوت يومه (لقمة العيش)', s: 'Ich arbeite viel, um den {Lebensunterhalt} für meine Familie zu verdienen.', sa: 'أعمل كثيرًا لأكسب لقمة العيش لعائلتي.' },
    { g: 0, t: 'w', de: 'einen Beruf ausüben', ar: 'يمارس مهنة', s: 'Mein Vater {übt} seinen Beruf als Arzt schon seit 30 Jahren aus.', sa: 'أبي يمارس مهنة الطبّ منذ 30 سنة.' },
    { g: 0, t: 'w', de: 'um eine Gehaltserhöhung bitten', ar: 'يطلب زيادة في الراتب', s: 'Nach zwei Jahren habe ich um eine {Gehaltserhöhung} gebeten.', sa: 'بعد سنتين طلبت زيادة في الراتب.' },
    { g: 0, t: 'n', de: 'der Vorgesetzte', pl: 'die Vorgesetzten', f: 'die Vorgesetzte · ein Vorgesetzter (Adjektiv als Nomen) · = der Chef', ar: 'الرئيس المباشر', s: 'Mein {Vorgesetzter} unterstützt mich bei der Weiterbildung.', sa: 'رئيسي المباشر يدعمني في التدريب المهنيّ.' },
    { g: 0, t: 'n', de: 'das Einkommen', pl: 'die Einkommen', f: '= das Gehalt', ar: 'الدخل', s: 'Mit einem {Einkommen} allein kann man in München kaum leben.', sa: 'بدخل واحد فقط بالكاد يمكن العيش في ميونخ.' },
    { g: 0, t: 'n', de: 'der Arbeitnehmer', pl: 'die Arbeitnehmer', f: 'die Arbeitnehmerin · Gegenteil: der Arbeitgeber', ar: 'العامل (الموظّف)', s: 'Die {Arbeitnehmer} haben Recht auf 30 Tage Urlaub.', sa: 'للموظّفين الحقّ في 30 يوم إجازة.' },
    { g: 0, t: 'n', de: 'der Arbeitgeber', pl: 'die Arbeitgeber', f: 'die Arbeitgeberin', ar: 'صاحب العمل', s: 'Mein {Arbeitgeber} zahlt mir einen Deutschkurs.', sa: 'صاحب العمل يدفع لي دورة ألمانية.' },
    { g: 0, t: 'n', de: 'die Arbeitslosigkeit', f: 'nur Singular', ar: 'البطالة', s: 'Die {Arbeitslosigkeit} unter jungen Menschen ist ein großes Problem.', sa: 'البطالة بين الشباب مشكلة كبيرة.' },

    // 1 Traumberufe (Auftakt)
    { g: 1, t: 'w', de: 'den Nervenkitzel lieben', ar: 'يحبّ الإثارة والمغامرة', s: 'Als Stuntman muss man sportlich sein und den {Nervenkitzel} lieben.', sa: 'كممثّل مخاطر يجب أن يكون المرء رياضيًّا ويحبّ الإثارة.' },
    { g: 1, t: 'v', de: 'durchhalten', f: 'durch|halten, er hält durch, hielt durch, hat durchgehalten', ar: 'يصمد (يتحمّل حتى النهاية)', s: 'Länger als 20 Jahre {hält} man diesen Job nicht {durch}.', sa: 'لا يصمد المرء في هذه الوظيفة أكثر من 20 سنة.' },
    { g: 1, t: 'n', de: 'der Zeitvertreib', pl: 'die Zeitvertreibe', ar: 'التسلية (تمضية الوقت)', s: 'Zuerst war der Blog nur ein {Zeitvertreib}.', sa: 'في البداية كانت المدوّنة مجرّد تسلية.' },
    { g: 1, t: 'w', de: 'seinen Job an den Nagel hängen', ar: 'يترك وظيفته نهائيًّا', s: 'Vor zwei Jahren hat sie ihren Job an den {Nagel} gehängt.', sa: 'قبل سنتين تركت وظيفتها نهائيًّا.' },
    { g: 1, t: 'x', de: 'hauptberuflich', f: 'Gegenteil: nebenberuflich', ar: 'كمهنة رئيسية', s: 'Heute betreibt sie ihren Blog {hauptberuflich}.', sa: 'اليوم تدير مدوّنتها كمهنة رئيسية.' },
    { g: 1, t: 'n', de: 'das Fingerspitzengefühl', f: 'nur Singular', ar: 'الحسّ المرهف (اللباقة والدقّة)', s: 'Als Maskenbildner braucht man viel Fantasie und {Fingerspitzengefühl}.', sa: 'كفنّان مكياج مسرحيّ يحتاج المرء إلى خيال كبير وحسّ مرهف.' },
    { g: 1, t: 'n', de: 'die Ausdauer', f: 'nur Singular', ar: 'قوّة التحمّل (المثابرة)', s: 'Für einen Marathon braucht man viel {Ausdauer}.', sa: 'للماراثون يحتاج المرء إلى قوّة تحمّل كبيرة.' },
    { g: 1, t: 'w', de: 'sich darauf einstellen, dass …', ar: 'يهيّئ نفسه لأنّ …', s: 'Man muss sich darauf {einstellen}, dass man oft am Wochenende arbeitet.', sa: 'يجب أن يهيّئ المرء نفسه لأنّه سيعمل كثيرًا في نهاية الأسبوع.' },
    { g: 1, t: 'v', de: 'einsehen', f: 'ein|sehen, er sieht ein, sah ein, hat eingesehen', ar: 'يدرك (يعترف بعد تفكير)', s: 'Irgendwann habe ich {eingesehen}, dass mein Talent nicht reicht.', sa: 'في وقت ما أدركت أنّ موهبتي لا تكفي.' },
    { g: 1, t: 'w', de: 'handwerkliches Geschick', ar: 'المهارة اليدوية', s: 'Als Klavierbauer braucht man vor allem handwerkliches {Geschick}.', sa: 'كصانع بيانو يحتاج المرء قبل كل شيء إلى مهارة يدوية.' },
    { g: 1, t: 'n', de: 'die Leidenschaft', pl: 'die Leidenschaften', ar: 'الشغف', s: 'Farben und Formen waren schon immer meine {Leidenschaft}.', sa: 'الألوان والأشكال كانت دائمًا شغفي.' },
    { g: 1, t: 'n', de: 'die Genauigkeit', f: 'nur Singular', ar: 'الدقّة', s: 'In diesem Beruf ist {Genauigkeit} besonders wichtig.', sa: 'في هذه المهنة الدقّة مهمّة بشكل خاصّ.' },
    { g: 1, t: 'n', de: 'der Traumberuf', pl: 'die Traumberufe', ar: 'مهنة الأحلام', s: 'Innenarchitektin ist mein absoluter {Traumberuf}.', sa: 'مهندسة الديكور هي مهنة أحلامي بلا منازع.' },

    // 2 Stellensuche und zweiteilige Konnektoren
    { g: 2, t: 'n', de: 'die Stellenanzeige', pl: 'die Stellenanzeigen', ar: 'إعلان الوظيفة', s: 'Ich habe die {Stellenanzeige} in der Zeitung gelesen.', sa: 'قرأت إعلان الوظيفة في الجريدة.' },
    { g: 2, t: 'n', de: 'die Absage', pl: 'die Absagen', f: 'Gegenteil: die Zusage', ar: 'الرفض (الردّ بالرفض)', s: 'Ich habe schon zehn {Absagen} bekommen.', sa: 'حصلت بالفعل على عشرة ردود بالرفض.' },
    { g: 2, t: 'w', de: 'Berufserfahrung sammeln', ar: 'يكتسب خبرة مهنية', s: 'Im Praktikum verdiene ich nichts, aber ich {sammle} wichtige Berufserfahrung.', sa: 'في التدريب لا أكسب شيئًا، لكنّي أكتسب خبرة مهنية مهمّة.' },
    { g: 2, t: 'w', de: 'sich selbstständig machen', ar: 'يفتح عمله الخاصّ', s: 'Nach zehn Jahren als Angestellter hat er sich {selbstständig} gemacht.', sa: 'بعد عشر سنوات كموظّف فتح عمله الخاصّ.' },
    { g: 2, t: 'v', de: 'sich durchkämpfen', f: 'sich durch|kämpfen, kämpfte durch, hat durchgekämpft', ar: 'يشقّ طريقه بصعوبة', s: 'Viele junge Leute {kämpfen} sich durch die Praktikumszeit {durch}.', sa: 'كثير من الشباب يشقّون طريقهم بصعوبة عبر فترة التدريب.' },
    { g: 2, t: 'w', de: 'nicht nur …, sondern auch …', sg: 'aufz', ar: 'ليس فقط … بل أيضًا …', s: 'Jetzt habe ich nicht nur nette Kollegen, {sondern} auch interessante Aufgaben.', sa: 'الآن عندي ليس فقط زملاء لطفاء، بل أيضًا مهامّ مثيرة للاهتمام.' },
    { g: 2, t: 'w', de: 'sowohl … als auch …', sg: 'aufz', ar: 'كلٌّ من … و…', s: 'Ich muss mich {sowohl} um das Design als auch um die Produktion kümmern.', sa: 'يجب أن أهتمّ بكلٍّ من التصميم والإنتاج.' },
    { g: 2, t: 'w', de: 'weder … noch …', ar: 'لا … ولا …', s: 'Ich habe {weder} über die Zeitung noch über das Internet eine Stelle gefunden.', sa: 'لم أجد وظيفة لا عن طريق الجريدة ولا عن طريق الإنترنت.' },
    { g: 2, t: 'w', de: 'entweder … oder …', ar: 'إمّا … أو …', s: '{Entweder} kämpft man sich durch oder man findet nie eine Stelle.', sa: 'إمّا أن يشقّ المرء طريقه بصعوبة أو لن يجد وظيفة أبدًا.' },
    { g: 2, t: 'w', de: 'zwar …, aber …', sg: 'gegens', ar: 'صحيح أنّ … لكنّ …', s: 'Im Praktikum verdiene ich {zwar} nichts, aber ich lerne viel.', sa: 'صحيح أنّي لا أكسب شيئًا في التدريب، لكنّي أتعلّم الكثير.' },
    { g: 2, t: 'w', de: 'einerseits …, andererseits …', sg: 'gegens', ar: 'من ناحية … ومن ناحية أخرى …', s: '{Einerseits} gefällt mir der Job, andererseits brauche ich neue Herausforderungen.', sa: 'من ناحية تعجبني الوظيفة، ومن ناحية أخرى أحتاج إلى تحدّيات جديدة.' },
    { g: 2, t: 'w', de: 'je …, desto / umso …', ar: 'كلّما … كلّما …', s: 'Je mehr Absagen ich bekam, {desto} frustrierter wurde ich.', sa: 'كلّما حصلت على ردود رفض أكثر، صرت أكثر إحباطًا.' },

    // 3 Glücklich im Job?
    { g: 3, t: 'w', de: 'Erwartungen erfüllen', ar: 'يحقّق التوقّعات', s: 'Die neue Stelle hat meine {Erwartungen} voll erfüllt.', sa: 'الوظيفة الجديدة حقّقت توقّعاتي تمامًا.' },
    { g: 3, t: 'w', de: 'eine große Rolle spielen', ar: 'يلعب دورًا كبيرًا', s: 'Bei der Zufriedenheit {spielen} auch die Kollegen eine große Rolle.', sa: 'في الرضا الوظيفيّ يلعب الزملاء أيضًا دورًا كبيرًا.' },
    { g: 3, t: 'w', de: 'eine reine Last sein', ar: 'يكون مجرّد عبء', s: 'Früher dachte man, dass Arbeit eine reine {Last} ist.', sa: 'في الماضي كان يُعتقَد أنّ العمل مجرّد عبء.' },
    { g: 3, t: 'w', de: 'sich im Job aufreiben', ar: 'يستنزف نفسه في العمل', s: 'Wer sich im Job {aufreibt}, merkt irgendwann, dass das Privatleben leidet.', sa: 'من يستنزف نفسه في العمل يلاحظ في وقت ما أنّ حياته الخاصّة تعاني.' },
    { g: 3, t: 'w', de: 'etwas selbst in der Hand haben', ar: 'يتحكّم في الأمر بنفسه', s: 'Durch flexible Arbeitszeiten hat man sein Leben selbst in der {Hand}.', sa: 'بساعات العمل المرنة يتحكّم المرء في حياته بنفسه.' },
    { g: 3, t: 'n', de: 'das Ansehen', f: 'nur Singular', ar: 'المكانة (السمعة)', s: 'Wer arbeitslos ist, leidet oft unter dem Verlust von {Ansehen}.', sa: 'من يكون عاطلًا عن العمل يعاني غالبًا من فقدان المكانة.' },
    { g: 3, t: 'x', de: 'lukrativ', f: '= gut bezahlt', ar: 'مربح', s: 'Männer entscheiden sich öfter für {lukrative} Berufe.', sa: 'الرجال يختارون المهن المربحة أكثر.' },
    { g: 3, t: 'x', de: 'angemessen', ar: 'مناسب (متناسب)', s: 'Das Gehalt sollte der Leistung {angemessen} sein.', sa: 'يجب أن يكون الراتب متناسبًا مع الأداء.' },
    { g: 3, t: 'w', de: 'Druck ausüben', ar: 'يمارس ضغطًا', s: 'Wer als Chef nur Druck {ausübt}, demotiviert die Mitarbeiter.', sa: 'من يمارس كمدير الضغط فقط يُحبط الموظّفين.' },
    { g: 3, t: 'v', de: 'demotivieren', f: 'demotivierte, hat demotiviert', ar: 'يُحبط (يُضعف الحماس)', s: 'Ständige Kritik {demotiviert} die Angestellten.', sa: 'النقد المستمرّ يُحبط الموظّفين.', konj: { ich: 'demotiviere', du: 'demotivierst', er: 'demotiviert', Sie: 'demotivieren' } },
    { g: 3, t: 'w', de: 'Fehler eingestehen', ar: 'يعترف بالأخطاء', s: 'Ein guter Chef kann auch eigene Fehler {eingestehen}.', sa: 'المدير الجيد يستطيع أيضًا أن يعترف بأخطائه.' },
    { g: 3, t: 'x', de: 'unverzichtbar', ar: 'لا غنى عنه', s: 'Eine positive Firmenkultur ist {unverzichtbar}.', sa: 'ثقافة الشركة الإيجابية لا غنى عنها.' },
    { g: 3, t: 'x', de: 'anspruchsvoll', ar: 'يتطلّب الكثير (صعب ومتميّز)', s: 'Die meisten Menschen beschäftigen sich gern mit {anspruchsvollen} Aufgaben.', sa: 'معظم الناس يحبّون الانشغال بمهامّ تتطلّب الكثير.' },
    { g: 3, t: 'v', de: 'bewältigen', f: 'bewältigte, hat bewältigt', ar: 'يتغلّب على (يُنجز مهمّة صعبة)', s: 'Um die Aufgaben zu {bewältigen}, braucht man genug Zeit.', sa: 'لإنجاز هذه المهامّ الصعبة يحتاج المرء إلى وقت كافٍ.', konj: { ich: 'bewältige', du: 'bewältigst', er: 'bewältigt', Sie: 'bewältigen' } },
    { g: 3, t: 'w', de: 'davon ausgehen, dass …', ar: 'ينطلق من افتراض أنّ …', s: 'Heute kann man {davon} ausgehen, dass der Job das Lebensglück beeinflusst.', sa: 'اليوم يمكن الانطلاق من افتراض أنّ الوظيفة تؤثّر على سعادة الحياة.' },
    { g: 3, t: 'x', de: 'verlässlich', f: '= zuverlässig', ar: 'موثوق', s: 'Interesse ist die einzige {verlässliche} Hilfe bei der Berufswahl.', sa: 'الاهتمام هو المساعد الوحيد الموثوق في اختيار المهنة.' },
    { g: 3, t: 'n', de: 'der Stellenwechsel', pl: 'die Stellenwechsel', ar: 'تغيير الوظيفة', s: 'Manchmal ist ein {Stellenwechsel} der einzige Ausweg.', sa: 'أحيانًا يكون تغيير الوظيفة هو المخرج الوحيد.' },

    // 4 Teamgeist
    { g: 4, t: 'n', de: 'der Teamgeist', f: 'nur Singular', ar: 'روح الفريق', s: 'Das Event soll den {Teamgeist} stärken.', sa: 'الفعالية يجب أن تقوّي روح الفريق.' },
    { g: 4, t: 'v', de: 'ablenken', f: 'ab|lenken, lenkte ab, hat abgelenkt', ar: 'يشتّت الانتباه', s: 'Ohne von Mails {abgelenkt} zu werden, bauen wir ein Boot.', sa: 'دون أن تشتّت الرسائل الإلكترونية انتباهنا نبني قاربًا.' },
    { g: 4, t: 'w', de: 'um die Wette rudern / laufen', ar: 'يتسابق في التجديف / الجري', s: 'Am Nachmittag rudern wir in Teams um die {Wette}.', sa: 'بعد الظهر نتسابق في التجديف على شكل فرق.' },
    { g: 4, t: 'w', de: 'sich an die Arbeit machen', ar: 'يشرع في العمل', s: 'Mit Hammer und Säge {machen} wir uns an die Arbeit.', sa: 'بالمطرقة والمنشار نشرع في العمل.' },
    { g: 4, t: 'v', de: 'verwöhnen', f: 'verwöhnte, hat verwöhnt', ar: 'يدلّل', s: 'Auf der Insel lassen wir uns von einem Grillmeister {verwöhnen}.', sa: 'في الجزيرة ندع طاهي الشواء يدلّلنا.', konj: { ich: 'verwöhne', du: 'verwöhnst', er: 'verwöhnt', Sie: 'verwöhnen' } },
    { g: 4, t: 'x', de: 'voraussichtlich', ar: 'على الأرجح (كما هو متوقّع)', s: 'Das Boot ist {voraussichtlich} am späten Nachmittag fertig.', sa: 'القارب سيكون جاهزًا على الأرجح في آخر فترة بعد الظهر.' },
    { g: 4, t: 'n', de: 'die Geschäftsleitung', pl: 'die Geschäftsleitungen', ar: 'إدارة الشركة', s: 'Die {Geschäftsleitung} lädt alle Mitarbeiter zum Team-Tag ein.', sa: 'إدارة الشركة تدعو كل الموظّفين إلى يوم الفريق.' },
    { g: 4, t: 'w', de: 'um … zu', sg: 'inf', ar: 'لكي (مع نفس الفاعل)', s: 'Wir rudern zur Insel, {um} dort zu grillen.', sa: 'نجدّف إلى الجزيرة لكي نشوي هناك.' },
    { g: 4, t: 'w', de: 'ohne … zu', ar: 'دون أن', s: 'Er ist gegangen, {ohne} sich zu verabschieden.', sa: 'ذهب دون أن يودّع.' },
    { g: 4, t: 'w', de: '(an)statt … zu', ar: 'بدلًا من أن', s: '{Anstatt} im Büro zu sitzen, bauen wir ein Drachenboot.', sa: 'بدلًا من أن نجلس في المكتب نبني قاربًا تنّينيًّا.' },
    { g: 4, t: 'w', de: 'Das finde ich echt cool.', sg: 'begeist', ar: 'أجد هذا رائعًا فعلًا.' },
    { g: 4, t: 'w', de: 'Das wird bestimmt total lustig!', sg: 'begeist', ar: 'سيكون هذا ممتعًا جدًّا بالتأكيد!' },
    { g: 4, t: 'w', de: 'Muss das sein?', sg: 'ablehn', ar: 'هل هذا ضروريّ؟ (بتذمّر)' },
    { g: 4, t: 'w', de: 'Das passt mir gar nicht.', sg: 'ablehn', ar: 'هذا لا يناسبني على الإطلاق.' },
    { g: 4, t: 'w', de: 'Na super.', f: 'ironisch', sg: 'ablehn', ar: 'عظيم! (بسخرية)' },

    // 5 Bewerbung und Lebenslauf
    { g: 5, t: 'n', de: 'der Lebenslauf', pl: 'die Lebensläufe', ar: 'السيرة الذاتية', s: 'Ein {Lebenslauf} sollte nie länger als zwei Seiten sein.', sa: 'لا ينبغي أن تزيد السيرة الذاتية أبدًا عن صفحتين.' },
    { g: 5, t: 'n', de: 'die Weiterbildung', pl: 'die Weiterbildungen', ar: 'التدريب المهنيّ (التعليم المستمرّ)', s: 'Nennen Sie nur {Weiterbildungen}, die zur Stelle passen.', sa: 'اذكر فقط دورات التدريب التي تناسب الوظيفة.' },
    { g: 5, t: 'x', de: 'verhandlungssicher', ar: 'بإتقان يسمح بالتفاوض', s: 'Meine Englischkenntnisse sind {verhandlungssicher}.', sa: 'معرفتي بالإنجليزية بمستوى يسمح بالتفاوض.' },
    { g: 5, t: 'x', de: 'aussagekräftig', ar: 'معبّر (واضح ومقنع)', s: 'Wir freuen uns auf Ihre {aussagekräftige} Bewerbung.', sa: 'نتطلّع إلى طلب توظيفك المعبّر والمقنع.' },
    { g: 5, t: 'n', de: 'die Stellenausschreibung', pl: 'die Stellenausschreibungen', ar: 'الإعلان الرسميّ عن الوظيفة', s: 'Lesen Sie die {Stellenausschreibung} ganz genau.', sa: 'اقرأ الإعلان عن الوظيفة بدقّة تامّة.' },
    { g: 5, t: 'w', de: 'alle Anforderungen erfüllen', ar: 'يستوفي المتطلّبات', s: 'Ich {erfülle} alle Anforderungen aus Ihrer Anzeige.', sa: 'أستوفي كل المتطلّبات الواردة في إعلانك.' },
    { g: 5, t: 'x', de: 'zielorientiert', ar: 'موجَّه نحو الهدف', s: 'Wir suchen eine selbstständig und {zielorientiert} arbeitende Managerin.', sa: 'نبحث عن مديرة تعمل باستقلالية وتركيز على الهدف.' },
    { g: 5, t: 'x', de: 'übersichtlich', ar: 'واضح ومنظّم', s: 'Achten Sie darauf, dass der Lebenslauf {übersichtlich} ist.', sa: 'احرص على أن تكون السيرة الذاتية واضحة ومنظّمة.' },
    { g: 5, t: 'n', de: 'das Anschreiben', pl: 'die Anschreiben', f: '= das Bewerbungsschreiben', ar: 'خطاب التقديم', s: 'Im {Anschreiben} erklären Sie, warum Sie die Stelle möchten.', sa: 'في خطاب التقديم تشرح لماذا تريد الوظيفة.' },
    { g: 5, t: 'n', de: 'der Eintrittstermin', pl: 'die Eintrittstermine', ar: 'موعد بدء العمل', s: 'Nennen Sie im Anschreiben auch Ihren möglichen {Eintrittstermin}.', sa: 'اذكر في خطاب التقديم أيضًا موعد بدء العمل الممكن.' },
    { g: 5, t: 'n', de: 'die Selbstdarstellung', f: 'nur Singular', ar: 'تقديم الذات', s: 'Im Vorstellungsgespräch ist die {Selbstdarstellung} sehr wichtig.', sa: 'في مقابلة العمل يكون تقديم الذات مهمًّا جدًّا.' },
    { g: 5, t: 'x', de: 'teamfähig', ar: 'قادر على العمل في فريق', s: 'Mein Hobby Fußball zeigt, dass ich {teamfähig} bin.', sa: 'هوايتي كرة القدم تُظهر أنّي قادر على العمل في فريق.' },
    { g: 5, t: 'x', de: 'seriös', ar: 'جادّ (محترم المظهر)', s: 'Auf dem Bewerbungsfoto sollte man {seriös} und freundlich aussehen.', sa: 'في صورة التقديم ينبغي أن يبدو المرء جادًّا وودودًا.' },
    { g: 5, t: 'w', de: 'seine Kenntnisse einbringen', ar: 'يوظّف معارفه (يُسهم بها)', s: 'Ich möchte meine Kenntnisse gern in Ihr Unternehmen {einbringen}.', sa: 'أودّ أن أوظّف معارفي في شركتكم.' },
    { g: 5, t: 'v', de: 'vertiefen', f: 'vertiefte, hat vertieft', ar: 'يعمّق', s: 'Im Auslandssemester konnte ich meine Englischkenntnisse {vertiefen}.', sa: 'في الفصل الدراسيّ في الخارج استطعت أن أعمّق معرفتي بالإنجليزية.', konj: { ich: 'vertiefe', du: 'vertiefst', er: 'vertieft', Sie: 'vertiefen' } },

    // 6 Gleichberechtigung und Unternehmen
    { g: 6, t: 'w', de: 'Aufsehen erregen', ar: 'يثير الاهتمام (يلفت الأنظار)', s: 'Mit ihrem Projekt hat sie viel {Aufsehen} erregt.', sa: 'بمشروعها لفتت الأنظار كثيرًا.' },
    { g: 6, t: 'w', de: 'jemandem etwas zutrauen', ar: 'يثق بقدرة شخص على شيء', s: 'Nicht viele haben ihr {zugetraut}, dass sie Erfolg hat.', sa: 'لم يثق كثيرون بقدرتها على النجاح.' },
    { g: 6, t: 'n', de: 'der Gerechtigkeitssinn', f: 'nur Singular', ar: 'حسّ العدالة', s: 'Sie besitzt seit ihrer Kindheit einen ausgeprägten {Gerechtigkeitssinn}.', sa: 'تمتلك منذ طفولتها حسًّا قويًّا بالعدالة.' },
    { g: 6, t: 'x', de: 'konkurrenzfähig', ar: 'قادر على المنافسة', s: 'Die Firma stellt {konkurrenzfähige} Kleidung in Deutschland her.', sa: 'الشركة تصنع ملابس قادرة على المنافسة في ألمانيا.' },
    { g: 6, t: 'v', de: 'verlagern', f: 'verlagerte, hat verlagert', ar: 'ينقل (إلى مكان آخر)', s: 'Die Produktion wurde in Billiglohnländer {verlagert}.', sa: 'تمّ نقل الإنتاج إلى بلاد الأجور المنخفضة.', konj: { ich: 'verlagere', du: 'verlagerst', er: 'verlagert', Sie: 'verlagern' } },
    { g: 6, t: 'n', de: 'die Gleichberechtigung', f: 'nur Singular', ar: 'المساواة في الحقوق', s: 'Wie sieht es mit der {Gleichberechtigung} im Beruf aus?', sa: 'كيف هو وضع المساواة في الحقوق في العمل؟' },
    { g: 6, t: 'n', de: 'die Frauenquote', pl: 'die Frauenquoten', ar: 'حصّة النساء (الكوتا)', s: 'Sollte man eine {Frauenquote} für Führungspositionen einführen?', sa: 'هل ينبغي إدخال حصّة للنساء في المناصب القيادية؟' },
    { g: 6, t: 'w', de: 'Beruf und Familie unter einen Hut bekommen', ar: 'يوفّق بين العمل والأسرة', s: 'Beruf und Familie unter einen {Hut} zu bekommen, ist wirklich schwierig.', sa: 'التوفيق بين العمل والأسرة صعب فعلًا.' },
    { g: 6, t: 'n', de: 'das Durchsetzungsvermögen', f: 'nur Singular', ar: 'القدرة على فرض الرأي', s: 'Für eine Führungsposition braucht man {Durchsetzungsvermögen}.', sa: 'لمنصب قياديّ يحتاج المرء إلى القدرة على فرض رأيه.' },
    { g: 6, t: 'n', de: 'die Zielstrebigkeit', f: 'nur Singular', ar: 'الإصرار على الهدف', s: 'Mit {Zielstrebigkeit} kann man Karriere machen.', sa: 'بالإصرار على الهدف يستطيع المرء أن يتقدّم مهنيًّا.' },
    { g: 6, t: 'v', de: 'honorieren', f: 'honorierte, hat honoriert · = belohnen, gut bezahlen', ar: 'يكافئ (يقدّر ماديًّا)', s: 'Diese schwere Arbeit sollte besser {honoriert} werden.', sa: 'هذا العمل الشاقّ يجب أن يُكافأ بشكل أفضل.', konj: { ich: 'honoriere', du: 'honorierst', er: 'honoriert', Sie: 'honorieren' } },

    // 7 Redemittel: Erfahrungen, Wichtigkeit, Erwartungen (KB S. 45)
    { g: 7, t: 'w', de: 'Ich habe festgestellt, dass …', sg: 'erf', ar: 'لاحظت أنّ …' },
    { g: 7, t: 'w', de: 'Meine Erfahrungen haben mir gezeigt, dass …', sg: 'erf', ar: 'أظهرت لي تجاربي أنّ …' },
    { g: 7, t: 'w', de: 'Entscheidend für mich ist …', sg: 'wicht', ar: 'الحاسم بالنسبة لي هو …' },
    { g: 7, t: 'w', de: 'Ein wichtiger Punkt ist …', sg: 'wicht', ar: 'نقطة مهمّة هي …' },
    { g: 7, t: 'w', de: '… bedeutet viel / wenig für mich.', sg: 'wicht', ar: '… يعني لي الكثير / القليل.' },
    { g: 7, t: 'w', de: 'Ich nehme an, dass …', sg: 'erw', ar: 'أفترض أنّ …' },
    { g: 7, t: 'w', de: 'Ich verspreche mir von …, dass …', sg: 'erw', ar: 'أتوقّع من … أن …' },

    // 8 Redemittel: eine Bewerbung schreiben (KB S. 51)
    { g: 8, t: 'w', de: 'Mit großem Interesse habe ich Ihre Anzeige gelesen.', sg: 'einl', ar: 'قرأت إعلانكم باهتمام كبير.' },
    { g: 8, t: 'w', de: 'Ich bewerbe mich, da ich mich beruflich verändern möchte.', sg: 'einl', ar: 'أتقدّم بطلب لأنّي أريد تغييرًا في مساري المهنيّ.' },
    { g: 8, t: 'w', de: 'Nach erfolgreichem Abschluss meines Studiums …', sg: 'bisher', ar: 'بعد إنهاء دراستي بنجاح …' },
    { g: 8, t: 'w', de: 'In meiner jetzigen Tätigkeit als … bin ich verantwortlich für …', sg: 'bisher', ar: 'في عملي الحاليّ كـ … أنا مسؤول عن …' },
    { g: 8, t: 'w', de: 'Von einem beruflichen Wechsel zu Ihrer Firma erhoffe ich mir …', sg: 'erwart', ar: 'من الانتقال المهنيّ إلى شركتكم أرجو …' },
    { g: 8, t: 'w', de: 'Mit der Tätigkeit als … kann ich zum … beginnen.', ar: 'يمكنني أن أبدأ العمل كـ … اعتبارًا من …' },
    { g: 8, t: 'w', de: 'Ich freue mich darauf, Sie in einem persönlichen Gespräch kennenzulernen.', ar: 'أتطلّع إلى التعرّف عليكم في مقابلة شخصية.' }
  ],

  dialog: [
    { k: 'beruf', q: 'Was machst du beruflich?', qa: 'ماذا تعمل؟', r: 'Ich übe meinen Beruf als Krankenpfleger schon seit zehn Jahren aus.', ra: 'أمارس مهنة التمريض منذ عشر سنوات.' },
    { k: 'beruf', q: 'Warum arbeitest du nicht mehr in der Bank?', qa: 'لماذا لم تعد تعمل في البنك؟', r: 'Ich habe den Job an den Nagel gehängt und mich selbstständig gemacht.', ra: 'تركت الوظيفة نهائيًّا وفتحت عملي الخاصّ.' },
    { k: 'beruf', q: 'Wie hast du deine Stelle gefunden?', qa: 'كيف وجدت وظيفتك؟', r: 'Ich habe weder in der Zeitung noch im Internet etwas gefunden. Ein Freund hat mir die Stelle empfohlen.', ra: 'لم أجد شيئًا لا في الجريدة ولا في الإنترنت. صديق نصحني بهذه الوظيفة.' },
    { k: 'beruf', q: 'Lohnt sich ein Praktikum ohne Geld?', qa: 'هل يستحقّ التدريب بدون أجر العناء؟', r: 'Zwar verdient man nichts, aber man sammelt wichtige Berufserfahrung.', ra: 'صحيح أنّ المرء لا يكسب شيئًا، لكنّه يكتسب خبرة مهنية مهمّة.' },
    { k: 'beruf', q: 'Was gefällt dir an deiner neuen Stelle?', qa: 'ما الذي يعجبك في وظيفتك الجديدة؟', r: 'Ich habe nicht nur nette Kollegen, sondern auch abwechslungsreiche Aufgaben.', ra: 'عندي ليس فقط زملاء لطفاء، بل أيضًا مهامّ متنوّعة.' },
    { k: 'glueck', q: 'Was macht dich im Beruf zufrieden?', qa: 'ما الذي يجعلك راضيًا في العمل؟', r: 'Entscheidend für mich ist, dass ich etwas Sinnvolles tue und meine Zeit selbst in der Hand habe.', ra: 'الحاسم بالنسبة لي أن أفعل شيئًا ذا معنى وأن أتحكّم في وقتي بنفسي.' },
    { k: 'glueck', q: 'Ist das Gehalt für dich am wichtigsten?', qa: 'هل الراتب هو الأهمّ بالنسبة لك؟', r: 'Nein, aber es sollte der Leistung angemessen sein.', ra: 'لا، لكن يجب أن يكون متناسبًا مع الأداء.' },
    { k: 'glueck', q: 'Wie findest du deinen neuen Chef?', qa: 'ما رأيك في مديرك الجديد؟', r: 'Leider übt er nur Druck aus. Das demotiviert das ganze Team.', ra: 'للأسف يمارس الضغط فقط. هذا يُحبط الفريق كلّه.' },
    { k: 'glueck', q: 'Du siehst so müde aus. Arbeitest du zu viel?', qa: 'تبدو متعبًا جدًّا. هل تعمل أكثر من اللازم؟', r: 'Ja, ich reibe mich im Job auf. Ich habe festgestellt, dass mein Privatleben darunter leidet.', ra: 'نعم، أستنزف نفسي في العمل. لاحظت أنّ حياتي الخاصّة تعاني من ذلك.' },
    { k: 'team', q: 'Am Freitag bauen wir mit dem ganzen Team ein Drachenboot!', qa: 'يوم الجمعة سنبني مع الفريق كلّه قاربًا تنّينيًّا!', r: 'Das finde ich echt cool. Das wird bestimmt total lustig!', ra: 'أجد هذا رائعًا فعلًا. سيكون ممتعًا جدًّا بالتأكيد!' },
    { k: 'team', q: 'Der Team-Tag ist am Samstag, und wir fahren bei jedem Wetter.', qa: 'يوم الفريق سيكون يوم السبت، وسنذهب في كل الأحوال الجوية.', r: 'Muss das sein? Das passt mir gar nicht.', ra: 'هل هذا ضروريّ؟ هذا لا يناسبني على الإطلاق.' },
    { k: 'team', q: 'Warum macht die Firma eigentlich so ein Event?', qa: 'لماذا تقيم الشركة فعالية كهذه أصلًا؟', r: 'Um den Teamgeist zu stärken.', ra: 'لكي تقوّي روح الفريق.' },
    { k: 'team', q: 'Sollen wir wieder im Büro eine Besprechung machen?', qa: 'هل نعقد اجتماعًا في المكتب مرّة أخرى؟', r: 'Anstatt im Büro zu sitzen, könnten wir doch draußen spazieren gehen und reden.', ra: 'بدلًا من أن نجلس في المكتب، يمكننا أن نتمشّى في الخارج ونتحدّث.' },
    { k: 'bewerb', q: 'Was gehört alles in den Lebenslauf?', qa: 'ماذا يجب أن تحتوي السيرة الذاتية؟', r: 'Persönliche Angaben, Berufserfahrung, Ausbildung, Weiterbildungen, EDV- und Sprachkenntnisse – und natürlich Ort, Datum und Unterschrift.', ra: 'البيانات الشخصية والخبرة المهنية والتعليم والتدريب المهنيّ ومعرفة الحاسوب واللغات – وبالطبع المكان والتاريخ والتوقيع.' },
    { k: 'bewerb', q: 'Wie beginne ich mein Anschreiben?', qa: 'كيف أبدأ خطاب التقديم؟', r: 'Zum Beispiel so: „Mit großem Interesse habe ich Ihre Anzeige gelesen.“', ra: 'مثلًا هكذا: «قرأت إعلانكم باهتمام كبير».' },
    { k: 'bewerb', q: 'Wie gut ist Ihr Englisch?', qa: 'ما مستوى إنجليزيّتك؟', r: 'Mein Englisch ist verhandlungssicher. Im Auslandssemester konnte ich es noch vertiefen.', ra: 'إنجليزيّتي بمستوى يسمح بالتفاوض. في الفصل الدراسيّ بالخارج استطعت أن أعمّقها أكثر.' },
    { k: 'bewerb', q: 'Warum möchten Sie zu uns wechseln?', qa: 'لماذا تريد الانتقال إلينا؟', r: 'Von einem beruflichen Wechsel zu Ihrer Firma erhoffe ich mir neue Herausforderungen.', ra: 'من الانتقال المهنيّ إلى شركتكم أرجو تحدّيات جديدة.' },
    { k: 'bewerb', q: 'Wann könnten Sie bei uns anfangen?', qa: 'متى يمكنك أن تبدأ العمل عندنا؟', r: 'Mit der Tätigkeit als Projektleiter kann ich zum 1. Juli beginnen.', ra: 'يمكنني أن أبدأ العمل كمدير مشاريع اعتبارًا من الأوّل من يوليو.' },
    { k: 'gleich', q: 'Warum verdienen Frauen oft weniger als Männer?', qa: 'لماذا تكسب النساء غالبًا أقلّ من الرجال؟', r: 'Weil sie oft Teilzeit arbeiten und Beruf und Familie unter einen Hut bekommen müssen.', ra: 'لأنّهنّ غالبًا يعملن بدوام جزئيّ ويجب أن يوفّقن بين العمل والأسرة.' },
    { k: 'gleich', q: 'Was hältst du von einer Frauenquote?', qa: 'ما رأيك في حصّة النساء؟', r: 'Einerseits finde ich sie gerecht, andererseits sollte man Stellen nach Leistung vergeben.', ra: 'من ناحية أجدها عادلة، ومن ناحية أخرى يجب منح الوظائف حسب الأداء.' }
  ],
  dialogThemen: {
    beruf: ['über Beruf und Stellensuche sprechen', 'الحديث عن المهنة والبحث عن وظيفة'],
    glueck: ['über Zufriedenheit im Job sprechen', 'الحديث عن الرضا في العمل'],
    team: ['Begeisterung und Ablehnung, um/ohne/anstatt … zu', 'الحماس والرفض، um/ohne/anstatt … zu'],
    bewerb: ['Bewerbung und Vorstellungsgespräch', 'طلب التوظيف ومقابلة العمل'],
    gleich: ['über Gleichberechtigung diskutieren', 'النقاش حول المساواة']
  },

  gespraeche: [
    {
      titel: 'Das Vorstellungsgespräch', titelAr: 'مقابلة العمل', a: 'Personalchef Herr Bornemann', b: 'Sie',
      sit: 'Sie haben sich als Managerin / Manager im Eventmarketing beworben und sind zum Vorstellungsgespräch eingeladen. Herr Bornemann stellt Ihnen Fragen.', sitAr: 'تقدّمت لوظيفة مدير/ة في تسويق الفعاليات ودُعيت إلى مقابلة عمل. السيّد بورنمان يطرح عليك أسئلة.',
      zeilen: [
        { p: 'a', de: 'Guten Tag, schön, dass Sie da sind. Erzählen Sie doch kurz etwas über sich.', ar: 'مرحبًا، يسعدني حضورك. احكِ لنا باختصار شيئًا عن نفسك.' },
        { p: 'b', de: 'Gern. Nach erfolgreichem Abschluss meines Studiums habe ich drei Jahre Berufserfahrung im Projektmanagement gesammelt.', ar: 'بكل سرور. بعد إنهاء دراستي بنجاح اكتسبت ثلاث سنوات من الخبرة المهنية في إدارة المشاريع.', d: ['Gern. Muss das sein?', 'Gern. Na super.'] },
        { p: 'a', de: 'Und was machen Sie zurzeit?', ar: 'وماذا تعمل حاليًّا؟' },
        { p: 'b', de: 'In meiner jetzigen Tätigkeit als Projektleiterin bin ich verantwortlich für die Planung großer Veranstaltungen.', ar: 'في عملي الحاليّ كمديرة مشاريع أنا مسؤولة عن تخطيط الفعاليات الكبيرة.', d: ['In meiner jetzigen Tätigkeit hänge ich alles an den Nagel.', 'In meiner jetzigen Tätigkeit reibe ich Sie auf.'] },
        { p: 'a', de: 'Warum möchten Sie sich beruflich verändern?', ar: 'لماذا تريد تغيير مسارك المهنيّ؟' },
        { p: 'b', de: 'Von einem Wechsel zu Ihrer Firma erhoffe ich mir anspruchsvollere Aufgaben und internationale Kunden.', ar: 'من الانتقال إلى شركتكم أرجو مهامّ تتطلّب أكثر وعملاء دوليّين.', d: ['Weil mein jetziger Chef total blöd ist.', 'Weil ich weder Lust noch Zeit habe.'] },
        { p: 'a', de: 'Welche Sprachen sprechen Sie?', ar: 'أيّ لغات تتكلّم؟' },
        { p: 'b', de: 'Arabisch ist meine Muttersprache, mein Englisch ist verhandlungssicher und Deutsch spreche ich auf B2-Niveau.', ar: 'العربية لغتي الأمّ، وإنجليزيّتي بمستوى يسمح بالتفاوض، والألمانية أتكلّمها بمستوى B2.', d: ['Ich spreche weder Englisch noch Deutsch.', 'Das passt mir gar nicht.'] },
        { p: 'a', de: 'Sehr gut. Und wann könnten Sie bei uns anfangen?', ar: 'جيد جدًّا. ومتى يمكنك أن تبدأ العمل عندنا؟' },
        { p: 'b', de: 'Mit der Tätigkeit kann ich zum 1. Juli beginnen.', ar: 'يمكنني أن أبدأ العمل اعتبارًا من الأوّل من يوليو.', d: ['Das wird bestimmt total lustig!', 'Ich nehme an, dass ich nie anfange.'] }
      ]
    },
    {
      titel: 'Einladung zum Team-Tag', titelAr: 'دعوة إلى يوم الفريق', a: 'Kollege Jonas', b: 'Sie',
      sit: 'Die Geschäftsleitung lädt zu einem Team-Tag ein: Alle bauen zusammen ein Drachenboot. Ihr Kollege ist skeptisch, Sie finden die Idee gut.', sitAr: 'إدارة الشركة تدعو إلى يوم الفريق: الجميع سيبنون معًا قاربًا تنّينيًّا. زميلك متشكّك، وأنت تجد الفكرة جيدة.',
      zeilen: [
        { p: 'a', de: 'Hast du die Einladung gesehen? Wir sollen am Freitag ein Boot bauen. Muss das sein?', ar: 'هل رأيت الدعوة؟ يجب أن نبني قاربًا يوم الجمعة. هل هذا ضروريّ؟' },
        { p: 'b', de: 'Also, ich finde das echt cool! Anstatt im Büro zu sitzen, sind wir den ganzen Tag draußen.', ar: 'أنا أجد هذا رائعًا فعلًا! بدلًا من أن نجلس في المكتب سنكون طوال اليوم في الخارج.', d: ['Na super. Das passt mir gar nicht.', 'Ich bewerbe mich, da ich mich verändern möchte.'] },
        { p: 'a', de: 'Aber ich habe so viel Arbeit. Und wir fahren bei jedem Wetter!', ar: 'لكن عندي عمل كثير. وسنذهب في كل الأحوال الجوية!' },
        { p: 'b', de: 'Zwar haben wir viel zu tun, aber ein Tag ohne Mails tut uns allen gut.', ar: 'صحيح أنّ عندنا الكثير لنفعله، لكنّ يومًا بدون رسائل إلكترونية مفيد لنا جميعًا.', d: ['Weder Mails noch Arbeit – Muss das sein?', 'Ich habe den Job an den Nagel gehängt.'] },
        { p: 'a', de: 'Und wozu soll das gut sein?', ar: 'وما الفائدة من ذلك؟' },
        { p: 'b', de: 'Um den Teamgeist zu stärken. Bei so einem Event lernt man die Kollegen ganz anders kennen.', ar: 'لكي نقوّي روح الفريق. في فعالية كهذه يتعرّف المرء على الزملاء بشكل مختلف تمامًا.', d: ['Um den Lebenslauf zu unterschreiben.', 'Um eine Diagnose zu stellen.'] },
        { p: 'a', de: 'Na gut, vielleicht hast du recht. Und danach gibt es ja auch noch ein Grillfest.', ar: 'حسنًا، ربّما أنت محقّ. وبعد ذلك هناك أيضًا حفلة شواء.' },
        { p: 'b', de: 'Genau! Das wird bestimmt total lustig.', ar: 'بالضبط! سيكون ممتعًا جدًّا بالتأكيد.', d: ['Genau! Das passt mir gar nicht.', 'Genau! Muss das sein?'] }
      ]
    },
    {
      titel: 'Gespräch über Zufriedenheit im Job', titelAr: 'حديث عن الرضا في العمل', a: 'Ihre Freundin Mona', b: 'Sie',
      sit: 'Ihre Freundin Mona ist mit ihrer Arbeit unzufrieden. Sie sprechen darüber, was im Beruf glücklich macht, und geben ihr Tipps.', sitAr: 'صديقتك منى غير راضية عن عملها. تتحدّثان عمّا يجعل المرء سعيدًا في العمل وتعطيها نصائح.',
      zeilen: [
        { p: 'a', de: 'Ich bin total unzufrieden. Ich arbeite jeden Tag bis 20 Uhr, und mein Chef übt nur Druck aus.', ar: 'أنا غير راضية تمامًا. أعمل كل يوم حتى الثامنة مساءً، ومديري يمارس الضغط فقط.' },
        { p: 'b', de: 'Das klingt so, als ob du dich im Job aufreibst. Meine Erfahrungen haben mir gezeigt, dass das auf Dauer krank macht.', ar: 'يبدو أنّك تستنزفين نفسك في العمل. أظهرت لي تجاربي أنّ ذلك يُمرض على المدى الطويل.', d: ['Das finde ich echt cool!', 'Mit der Tätigkeit kann ich zum 1. Juli beginnen.'] },
        { p: 'a', de: 'Aber ich verdiene doch gut.', ar: 'لكنّي أكسب جيدًا.' },
        { p: 'b', de: 'Geld ist wichtig, aber entscheidend für mich ist, dass man etwas Sinnvolles tut und sein Leben selbst in der Hand hat.', ar: 'المال مهمّ، لكنّ الحاسم بالنسبة لي أن يفعل المرء شيئًا ذا معنى ويتحكّم في حياته بنفسه.', d: ['Geld ist eine reine Last. Na super.', 'Geld ist wichtig. Muss das sein?'] },
        { p: 'a', de: 'Meinst du, ich sollte die Stelle wechseln?', ar: 'هل تقصد أنّه يجب أن أغيّر الوظيفة؟' },
        { p: 'b', de: 'Entweder sprichst du offen mit deinem Chef oder du suchst dir eine neue Stelle. Ein Stellenwechsel ist manchmal der einzige Ausweg.', ar: 'إمّا أن تتحدّثي بصراحة مع مديرك أو تبحثي عن وظيفة جديدة. تغيير الوظيفة أحيانًا هو المخرج الوحيد.', d: ['Weder sprichst du noch suchst du. Das passt mir gar nicht.', 'Ich freue mich darauf, Sie kennenzulernen.'] },
        { p: 'a', de: 'Du hast recht. Ich schaue mal nach Stellenanzeigen.', ar: 'أنت محقّة. سأبحث في إعلانات الوظائف.' },
        { p: 'b', de: 'Gute Idee! Und ich helfe dir gern beim Lebenslauf.', ar: 'فكرة جيدة! وسأساعدك بكل سرور في السيرة الذاتية.', d: ['Gute Idee! Na super.', 'Gute Idee! Muss das sein?'] }
      ]
    },
    {
      titel: 'Beratung zum Lebenslauf', titelAr: 'استشارة حول السيرة الذاتية', a: 'Bewerbungstrainerin Frau Klein', b: 'Sie',
      sit: 'Sie bereiten Ihre Bewerbung in Deutschland vor. Eine Bewerbungstrainerin schaut sich Ihren Lebenslauf an. Sie fragen nach und reagieren auf ihre Tipps.', sitAr: 'تحضّر طلب توظيفك في ألمانيا. مدرّبة على التقديم تنظر في سيرتك الذاتية. تسألها وتردّ على نصائحها.',
      zeilen: [
        { p: 'a', de: 'Ihr Lebenslauf ist schon ganz gut. Aber das Foto gehört oben rechts hin.', ar: 'سيرتك الذاتية جيدة بالفعل. لكنّ الصورة مكانها في الأعلى على اليمين.' },
        { p: 'b', de: 'Danke für den Tipp. Was ist bei der Berufserfahrung wichtig?', ar: 'شكرًا على النصيحة. ما المهمّ في الخبرة المهنية؟', d: ['Danke. Das passt mir gar nicht.', 'Danke. Ich hänge alles an den Nagel.'] },
        { p: 'a', de: 'Schreiben Sie zu jeder Stelle eine kurze Beschreibung Ihrer Tätigkeiten.', ar: 'اكتب لكل وظيفة وصفًا قصيرًا لمهامّك.' },
        { p: 'b', de: 'Soll ich auch meinen Arabischkurs in Kairo nennen?', ar: 'هل أذكر أيضًا دورة العربية التي قدّمتها في القاهرة؟', d: ['Soll ich auch meine Frauenquote nennen?', 'Soll ich den Teamgeist unterschreiben?'] },
        { p: 'a', de: 'Nennen Sie nur Weiterbildungen, die im Zusammenhang mit der Stelle stehen.', ar: 'اذكر فقط دورات التدريب التي لها علاقة بالوظيفة.' },
        { p: 'b', de: 'Verstehe. Und meine Hobbys? Ich spiele seit Jahren in einer Fußballmannschaft.', ar: 'فهمت. وهواياتي؟ ألعب منذ سنوات في فريق كرة قدم.', d: ['Verstehe. Na super.', 'Verstehe. Muss das sein?'] },
        { p: 'a', de: 'Das können Sie nennen, weil es zeigt, dass Sie teamfähig sind.', ar: 'يمكنك أن تذكر ذلك، لأنّه يُظهر أنّك قادر على العمل في فريق.' },
        { p: 'b', de: 'Super. Dann achte ich noch darauf, dass alles übersichtlich ist und Ort, Datum und Unterschrift nicht fehlen.', ar: 'رائع. إذن سأحرص أيضًا على أن يكون كل شيء واضحًا ومنظّمًا وألّا يغيب المكان والتاريخ والتوقيع.', d: ['Super. Dann mache ich weder Lebenslauf noch Foto.', 'Super. Das wird bestimmt total lustig!'] }
      ]
    },
    {
      titel: 'Diskussion: Gleicher Lohn für gleiche Arbeit?', titelAr: 'نقاش: أجر متساوٍ لعمل متساوٍ؟', a: 'Kursteilnehmer Thore', b: 'Sie',
      sit: 'Im Kurs diskutieren Sie über Gleichberechtigung im Beruf. Thore meint, dass jeder Karriere machen kann, wenn er will. Sie sehen das differenzierter.', sitAr: 'في الدورة تتناقشون حول المساواة في العمل. تور يرى أنّ كل من يريد يستطيع أن يتقدّم مهنيًّا. أنت ترى الأمر بشكل أكثر تفصيلًا.',
      zeilen: [
        { p: 'a', de: 'Ich finde, wer wirklich Karriere machen will, schafft das auch – egal ob Mann oder Frau.', ar: 'أرى أنّ من يريد فعلًا أن يتقدّم مهنيًّا ينجح في ذلك – سواء كان رجلًا أو امرأة.' },
        { p: 'b', de: 'Zwar sind Durchsetzungsvermögen und Zielstrebigkeit wichtig, aber viele Frauen müssen Beruf und Familie unter einen Hut bekommen.', ar: 'صحيح أنّ القدرة على فرض الرأي والإصرار على الهدف مهمّان، لكنّ نساء كثيرات يجب أن يوفّقن بين العمل والأسرة.', d: ['Zwar finde ich das echt cool, aber Na super.', 'Weder Mann noch Frau – Muss das sein?'] },
        { p: 'a', de: 'Dann sollen eben die Väter mehr Teilzeit arbeiten.', ar: 'إذن يجب أن يعمل الآباء بدوام جزئيّ أكثر.' },
        { p: 'b', de: 'Das sehe ich genauso. Ein wichtiger Punkt ist aber auch, dass typische Frauenberufe schlecht bezahlt sind.', ar: 'أرى ذلك تمامًا. لكنّ نقطة مهمّة أيضًا هي أنّ المهن النسائية النموذجية أجرها منخفض.', d: ['Das sehe ich genauso. Ich verspreche mir nichts.', 'Das passt mir gar nicht. Na super.'] },
        { p: 'a', de: 'Zum Beispiel?', ar: 'مثلًا؟' },
        { p: 'b', de: 'Krankenschwestern und Altenpflegerinnen arbeiten sehr hart. Diese Arbeit sollte viel besser honoriert werden.', ar: 'الممرّضات وعاملات رعاية المسنّين يعملن بجدّ كبير. هذا العمل يجب أن يُكافأ بشكل أفضل بكثير.', d: ['Krankenschwestern hängen den Job an den Nagel.', 'Krankenschwestern stellen Diagnosen und verschreiben Medikamente.'] },
        { p: 'a', de: 'Und was hältst du von einer Frauenquote?', ar: 'وما رأيك في حصّة النساء؟' },
        { p: 'b', de: 'Ich nehme an, dass eine Quote kurzfristig hilft. Langfristig brauchen wir aber familienfreundliche Arbeitgeber mit flexiblen Arbeitszeiten.', ar: 'أفترض أنّ الحصّة تساعد على المدى القصير. لكن على المدى الطويل نحتاج إلى أصحاب عمل يراعون الأسرة بساعات عمل مرنة.', d: ['Ich nehme an, dass das echt cool ist. Na super.', 'Mit großem Interesse habe ich Ihre Anzeige gelesen.'] }
      ]
    }
  ],

  fragen: [
    { stich: 'Traumberuf?', q: 'Was ist Ihr Traumberuf und warum?', qa: 'ما مهنة أحلامك ولماذا؟', a: 'Mein Traumberuf ist Architektin, weil Formen und Räume schon immer meine Leidenschaft waren. Man braucht dafür nicht nur Kreativität, sondern auch viel Genauigkeit und Ausdauer.', aa: 'مهنة أحلامي هي الهندسة المعمارية، لأنّ الأشكال والمساحات كانت دائمًا شغفي. يحتاج المرء لذلك ليس فقط إلى الإبداع، بل أيضًا إلى الكثير من الدقّة والمثابرة.' },
    { stich: 'Stellensuche?', q: 'Wie sucht man am besten eine Stelle?', qa: 'ما أفضل طريقة للبحث عن وظيفة؟', a: 'Man sollte sowohl im Internet als auch in Zeitungen suchen. Am erfolgreichsten sind aber oft persönliche Kontakte, weil viele Stellen gar nicht ausgeschrieben werden.', aa: 'يجب أن يبحث المرء في كلٍّ من الإنترنت والجرائد. لكنّ العلاقات الشخصية غالبًا هي الأنجح، لأنّ وظائف كثيرة لا يُعلَن عنها أصلًا.' },
    { stich: 'Praktikum?', q: 'Was halten Sie von Praktika ohne Bezahlung?', qa: 'ما رأيك في التدريب بدون أجر؟', a: 'Zwar sammelt man wichtige Berufserfahrung, aber ich finde es ungerecht, wenn junge Leute monatelang ohne Geld arbeiten. Eine kleine Bezahlung sollte selbstverständlich sein.', aa: 'صحيح أنّ المرء يكتسب خبرة مهنية مهمّة، لكنّي أجد من الظلم أن يعمل الشباب شهورًا بدون مال. يجب أن يكون الأجر البسيط أمرًا بديهيًّا.' },
    { stich: 'Glück im Beruf?', q: 'Was braucht man, um im Beruf glücklich zu sein?', qa: 'ماذا يحتاج المرء ليكون سعيدًا في عمله؟', a: 'Entscheidend für mich sind nette Kollegen, ein fairer Chef und das Gefühl, etwas Sinnvolles zu tun. Das Gehalt spielt auch eine Rolle, sollte aber vor allem der Leistung angemessen sein.', aa: 'الحاسم بالنسبة لي زملاء لطفاء ومدير عادل والشعور بفعل شيء ذي معنى. الراتب يلعب دورًا أيضًا، لكن يجب قبل كل شيء أن يكون متناسبًا مع الأداء.' },
    { stich: 'Ein guter Chef?', q: 'Wie sollte ein guter Chef sein?', qa: 'كيف يجب أن يكون المدير الجيد؟', a: 'Ein guter Chef übt keinen ständigen Druck aus, sondern unterstützt seine Mitarbeiter. Außerdem kann er eigene Fehler eingestehen und Konflikte schnell lösen.', aa: 'المدير الجيد لا يمارس ضغطًا مستمرًّا، بل يدعم موظّفيه. بالإضافة إلى ذلك يستطيع أن يعترف بأخطائه ويحلّ النزاعات بسرعة.' },
    { stich: 'Geld oder Spaß?', q: 'Würden Sie einen langweiligen, aber lukrativen Job annehmen?', qa: 'هل كنت ستقبل وظيفة مملّة لكنّها مربحة؟', a: 'Eher nicht. Meine Erfahrungen haben mir gezeigt, dass Geld allein nicht glücklich macht. Wer sich jeden Tag langweilt, reibt sich auf Dauer auf.', aa: 'على الأرجح لا. أظهرت لي تجاربي أنّ المال وحده لا يجلب السعادة. من يشعر بالملل كل يوم يستنزف نفسه على المدى الطويل.' },
    { stich: 'Teamevents?', q: 'Was halten Sie von Teamevents?', qa: 'ما رأيك في فعاليات الفريق؟', a: 'Ich finde sie sinnvoll, um den Teamgeist zu stärken. Man lernt die Kollegen ganz anders kennen. Allerdings sollten sie während der Arbeitszeit stattfinden und nicht am Wochenende.', aa: 'أجدها مفيدة لتقوية روح الفريق. يتعرّف المرء على الزملاء بشكل مختلف تمامًا. لكن يجب أن تُقام أثناء وقت العمل وليس في نهاية الأسبوع.' },
    { stich: 'Bewerbung in Ägypten?', q: 'Wie bewirbt man sich in Ihrem Land?', qa: 'كيف يتقدّم المرء لوظيفة في بلدك؟', a: 'In Ägypten spielen persönliche Kontakte eine große Rolle. Ein Lebenslauf ist zwar wichtig, aber ein Anschreiben wie in Deutschland ist weniger üblich, und Zeugnisse werden oft erst später verlangt.', aa: 'في مصر تلعب العلاقات الشخصية دورًا كبيرًا. صحيح أنّ السيرة الذاتية مهمّة، لكنّ خطاب التقديم كما في ألمانيا أقلّ شيوعًا، وغالبًا ما تُطلب الشهادات لاحقًا.' },
    { stich: 'Vorstellungsgespräch?', q: 'Wie bereiten Sie sich auf ein Vorstellungsgespräch vor?', qa: 'كيف تستعدّ لمقابلة العمل؟', a: 'Ich informiere mich gründlich über die Firma und überlege, warum gerade ich die Anforderungen erfülle. Außerdem übe ich die Selbstdarstellung, damit ich selbstbewusst, aber nicht arrogant wirke.', aa: 'أبحث بعمق عن الشركة وأفكّر لماذا أنا بالذات أستوفي المتطلّبات. بالإضافة إلى ذلك أتدرّب على تقديم الذات، لكي أبدو واثقًا لكن غير متكبّر.' },
    { stich: 'Selbstständig?', q: 'Würden Sie sich gern selbstständig machen?', qa: 'هل تودّ أن تفتح عملك الخاصّ؟', a: 'Einerseits reizt mich die Freiheit, andererseits trägt man ein hohes Risiko. Ich könnte mir vorstellen, zuerst nebenberuflich anzufangen und erst später den Job an den Nagel zu hängen.', aa: 'من ناحية تجذبني الحرّية، ومن ناحية أخرى يتحمّل المرء مخاطرة عالية. يمكنني أن أتخيّل أن أبدأ أوّلًا بشكل جانبيّ ثمّ أترك الوظيفة نهائيًّا لاحقًا.' },
    { stich: 'Beruf und Familie?', q: 'Wie kann man Beruf und Familie unter einen Hut bekommen?', qa: 'كيف يمكن التوفيق بين العمل والأسرة؟', a: 'Wichtig sind flexible Arbeitszeiten, Homeoffice und gute Kitas. Außerdem sollten sich beide Eltern die Hausarbeit teilen, damit nicht alles an der Mutter hängen bleibt.', aa: 'المهمّ ساعات عمل مرنة والعمل من المنزل ودور حضانة جيدة. بالإضافة إلى ذلك يجب أن يتقاسم الوالدان أعمال البيت، حتى لا يقع كل شيء على عاتق الأمّ.' },
    { stich: 'Frauen in Ägypten?', q: 'Wie sieht es mit der Gleichberechtigung im Beruf in Ihrem Land aus?', qa: 'كيف هو وضع المساواة في العمل في بلدك؟', a: 'In Ägypten arbeiten heute viele Frauen als Ärztinnen, Lehrerinnen oder Ingenieurinnen. Trotzdem sind in Führungspositionen noch deutlich weniger Frauen als Männer.', aa: 'في مصر تعمل اليوم نساء كثيرات طبيبات أو معلّمات أو مهندسات. ومع ذلك ما زال عدد النساء في المناصب القيادية أقلّ بكثير من الرجال.' },
    { stich: 'Weiterbildung?', q: 'Wie wichtig ist Weiterbildung für Sie?', qa: 'ما أهمّية التدريب المهنيّ بالنسبة لك؟', a: 'Sehr wichtig, weil sich die Arbeitswelt immer schneller verändert. Je mehr man lernt, desto bessere Chancen hat man auf dem Arbeitsmarkt.', aa: 'مهمّ جدًّا، لأنّ عالم العمل يتغيّر بسرعة متزايدة. كلّما تعلّم المرء أكثر، كانت فرصه في سوق العمل أفضل.' },
    { stich: 'Arbeitslosigkeit?', q: 'Was bedeutet Arbeitslosigkeit für die Menschen?', qa: 'ماذا تعني البطالة للناس؟', a: 'Wer arbeitslos ist, leidet nicht nur unter Geldsorgen, sondern auch unter dem Verlust von Ansehen und sozialen Kontakten. Außerdem fehlt dem Tag oft eine feste Struktur.', aa: 'من يكون عاطلًا عن العمل لا يعاني فقط من همّ المال، بل أيضًا من فقدان المكانة والعلاقات الاجتماعية. بالإضافة إلى ذلك غالبًا ما يفتقر اليوم إلى بنية ثابتة.' },
    { stich: 'In zehn Jahren?', q: 'Wo möchten Sie in zehn Jahren beruflich stehen?', qa: 'أين تريد أن تكون مهنيًّا بعد عشر سنوات؟', a: 'Ich verspreche mir von meinem Deutschkurs, dass ich in Deutschland als Ingenieur arbeiten kann. In zehn Jahren möchte ich eine Abteilung leiten und vielleicht sogar ein eigenes Büro haben.', aa: 'أتوقّع من دورة الألمانية أن أستطيع العمل كمهندس في ألمانيا. بعد عشر سنوات أريد أن أدير قسمًا وربّما حتى أن يكون لي مكتبي الخاصّ.' }
  ],

  sit: [
    { a: 'Ich habe festgestellt, dass …', d: ['Ich verspreche mir von …, dass …', 'Muss das sein?', 'Ich freue mich darauf, Sie in einem persönlichen Gespräch kennenzulernen.'], s: 'In einer Diskussion möchten Sie sagen, was Ihnen bei Ihrer Arbeit aufgefallen ist.', sa: 'في نقاش تريد أن تقول ما الذي لفت نظرك في عملك.' },
    { a: 'Entscheidend für mich ist …', d: ['Ich nehme an, dass …', 'Na super.', 'Mit der Tätigkeit als … kann ich zum … beginnen.'], s: 'Man fragt Sie, was bei der Berufswahl für Sie das Allerwichtigste ist.', sa: 'يُسألك ما هو الأهمّ على الإطلاق بالنسبة لك في اختيار المهنة.' },
    { a: 'Ich verspreche mir von …, dass …', d: ['Ich habe festgestellt, dass …', 'Das passt mir gar nicht.', 'Ein wichtiger Punkt ist …'], s: 'Sie möchten sagen, was Sie von Ihrer beruflichen Zukunft in Deutschland erwarten.', sa: 'تريد أن تقول ماذا تتوقّع من مستقبلك المهنيّ في ألمانيا.' },
    { a: 'Das finde ich echt cool.', d: ['Muss das sein?', 'Das passt mir gar nicht.', 'Na super.'], s: 'Ein Kollege erzählt Ihnen von einem tollen Teamevent. Sie sind begeistert und sagen das locker.', sa: 'زميل يحكي لك عن فعالية فريق رائعة. أنت متحمّس وتقول ذلك بعفوية.' },
    { a: 'Muss das sein?', d: ['Das wird bestimmt total lustig!', 'Das finde ich echt cool.', 'Ein wichtiger Punkt ist …'], s: 'Ihre Chefin sagt, dass alle am Samstag zu einem Teamevent kommen müssen. Sie haben gar keine Lust.', sa: 'مديرتك تقول إنّ الجميع يجب أن يأتوا يوم السبت إلى فعالية الفريق. ليست لديك أيّ رغبة.' },
    { a: 'Mit großem Interesse habe ich Ihre Anzeige gelesen.', d: ['Ich freue mich darauf, Sie in einem persönlichen Gespräch kennenzulernen.', 'Mit der Tätigkeit als … kann ich zum … beginnen.', 'Das finde ich echt cool.'], s: 'Sie schreiben den ersten Satz Ihres Bewerbungsschreibens.', sa: 'تكتب الجملة الأولى من خطاب التقديم.' },
    { a: 'Ich freue mich darauf, Sie in einem persönlichen Gespräch kennenzulernen.', d: ['Mit großem Interesse habe ich Ihre Anzeige gelesen.', 'Nach erfolgreichem Abschluss meines Studiums …', 'Na super.'], s: 'Sie schreiben den letzten Satz Ihres Bewerbungsschreibens, bevor die Grußformel kommt.', sa: 'تكتب الجملة الأخيرة من خطاب التقديم قبل عبارة التحية.' },
    { a: 'Mit der Tätigkeit als … kann ich zum … beginnen.', d: ['Ich bewerbe mich, da ich mich beruflich verändern möchte.', 'Ich habe festgestellt, dass …', 'Muss das sein?'], s: 'Im Anschreiben möchten Sie sagen, ab wann Sie die neue Stelle antreten können.', sa: 'في خطاب التقديم تريد أن تقول من متى تستطيع أن تبدأ الوظيفة الجديدة.' },
    { a: 'In meiner jetzigen Tätigkeit als … bin ich verantwortlich für …', d: ['Von einem beruflichen Wechsel zu Ihrer Firma erhoffe ich mir …', 'Ich freue mich darauf, Sie in einem persönlichen Gespräch kennenzulernen.', 'Das wird bestimmt total lustig!'], s: 'Im Anschreiben beschreiben Sie, was Sie in Ihrem aktuellen Job machen.', sa: 'في خطاب التقديم تصف ما تفعله في وظيفتك الحالية.' },
    { a: 'Von einem beruflichen Wechsel zu Ihrer Firma erhoffe ich mir …', d: ['Nach erfolgreichem Abschluss meines Studiums …', 'Mit großem Interesse habe ich Ihre Anzeige gelesen.', 'Das passt mir gar nicht.'], s: 'Sie möchten in der Bewerbung schreiben, was Sie von der neuen Stelle erwarten.', sa: 'تريد أن تكتب في طلب التوظيف ماذا تتوقّع من الوظيفة الجديدة.' },
    { a: 'Ein wichtiger Punkt ist …', d: ['Na super.', 'Ich nehme an, dass …', 'Mit großem Interesse habe ich Ihre Anzeige gelesen.'], s: 'In der Diskussion über Glück im Beruf möchten Sie einen bedeutenden Aspekt hervorheben.', sa: 'في النقاش حول السعادة في العمل تريد أن تُبرز جانبًا مهمًّا.' }
  ],

  texte: [
    {
      titel: 'Glücklich im Job', titelAr: 'سعيد في العمل',
      text: 'Für die meisten Menschen spielt der Beruf eine große (1:Rolle).\nDas Gehalt sollte der Leistung (2:angemessen) sein.\nWer als Chef nur (3:Druck) ausübt, demotiviert seine Mitarbeiter.\nEin guter Chef kann auch eigene Fehler (4:eingestehen).\nWer sich im Job (5:aufreibt), merkt irgendwann, dass das Privatleben leidet.',
      bank: ['angemessen', 'aufreibt', 'Druck', 'eingestehen', 'Nagel', 'Rolle', 'teamfähig']
    },
    {
      titel: 'Meine Bewerbung', titelAr: 'طلب توظيفي',
      text: 'Gestern habe ich eine interessante (1:Stellenanzeige) gefunden.\nIch habe meinen (2:Lebenslauf) aktualisiert und ein Foto dazugelegt.\nMeine Englischkenntnisse sind (3:verhandlungssicher).\nIm Praktikum konnte ich wichtige (4:Berufserfahrung) sammeln.\nIch hoffe, dass ich alle (5:Anforderungen) der Firma erfülle.',
      bank: ['Anforderungen', 'Berufserfahrung', 'Lebenslauf', 'lukrativ', 'Stellenanzeige', 'verhandlungssicher', 'Zeitvertreib']
    }
  ]
};
