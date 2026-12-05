/* Wortschatztrainer – Aspekte neu B2, Kapitel 6 „Fit für …“
   Quellen: Kursbuch S. 88–103 (Auftakt, Module 1–4, Porträt, Grammatik-Rückschau, Film „Faszination Freeclimbing“)
   + Arbeitsbuch S. 76–77 (Wortschatz).
   B2-Schwerpunkt: umgangssprachliche Wendungen (viel um die Ohren haben, kein Land sehen, Bammel haben,
   etw. auf Lager haben), Nomen-Verb-Verbindungen (den Vorzug geben, Respekt entgegenbringen, sich einen Überblick verschaffen),
   Zustandspassiv, irreale Vergleichssätze (als ob / als wenn / als), Redemittel: Telefongespräche führen. */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['b2-6'] = {
  kurs: 'b2', k: 6, titel: 'Fit für …', quelle: 'Kursbuch S. 88–103 · Arbeitsbuch S. 76–77 (Wortschatz)',
  gruppen: [
    { de: 'Körperlich und geistig fit', ar: 'اللياقة البدنية والذهنية' },
    { de: 'Einkaufen im Internet', ar: 'التسوّق عبر الإنترنت' },
    { de: 'Redemittel: ein Telefongespräch führen', ar: 'تعبيرات: إجراء مكالمة هاتفية' },
    { de: 'Umgang mit Kollegen', ar: 'التعامل مع الزملاء' },
    { de: 'Irreale Vergleiche: als ob, als wenn, als', ar: 'المقارنات غير الواقعية: als ob وals wenn وals' },
    { de: 'Fit für die Prüfung', ar: 'الاستعداد للامتحان' },
    { de: 'Umgangssprache: Stress und Angst', ar: 'اللغة العامّية: الضغط والخوف' },
    { de: 'Sport und Extremsport', ar: 'الرياضة والرياضات الخطرة' }
  ],
  w: [
    // 0 Körperlich und geistig fit
    { g: 0, t: 'w', de: 'sich sportlich betätigen', ar: 'يمارس نشاطًا رياضيًّا', s: 'Gehst du ins Fitnessstudio, um dich sportlich zu {betätigen}?', sa: 'هل تذهب إلى النادي الرياضيّ لكي تمارس نشاطًا رياضيًّا؟' },
    { g: 0, t: 'w', de: 'in Form bleiben', f: '= sich fit halten', ar: 'يحافظ على لياقته', s: 'Um in {Form} zu bleiben, gehe ich jeden Tag spazieren.', sa: 'لكي أحافظ على لياقتي أتمشّى كل يوم.' },
    { g: 0, t: 'w', de: 'seine ganze Kraft aufbieten', f: '= sich sehr anstrengen, alles geben', ar: 'يحشد كل قوّته (يبذل أقصى جهده)', s: 'Im Finale hat sie ihre ganze {Kraft} aufgeboten.', sa: 'في النهائيّ حشدت كل قوّتها.' },
    { g: 0, t: 'v', de: 'nachlassen', f: 'lässt nach, ließ nach, hat nachgelassen', ar: 'يضعف (يتراجع)', s: 'Nach zwei Stunden Lernen {lässt} die Konzentration nach.', sa: 'بعد ساعتين من المذاكرة يضعف التركيز.', konj: { ich: 'lasse nach', du: 'lässt nach', er: 'lässt nach', Sie: 'lassen nach' } },
    { g: 0, t: 'w', de: 'auf seinen Körper hören', ar: 'يُصغي إلى جسده', s: 'Das Wichtigste ist, auf seinen {Körper} zu hören.', sa: 'الأهمّ هو أن يُصغي المرء إلى جسده.' },
    { g: 0, t: 'w', de: 'Sport in Maßen', ar: 'الرياضة باعتدال', s: 'Sport – ja, aber in {Maßen}.', sa: 'الرياضة – نعم، لكن باعتدال.' },
    { g: 0, t: 'w', de: 'eine Pause einlegen', ar: 'يأخذ استراحة', s: 'Man sollte lieber eine Pause mehr {einlegen}.', sa: 'من الأفضل أن يأخذ المرء استراحة إضافية.' },
    { g: 0, t: 'x', de: 'träge', ar: 'كسول (خامل)', s: 'Nach dem Essen fühle ich mich immer ein bisschen {träge}.', sa: 'بعد الأكل أشعر دائمًا ببعض الخمول.' },
    { g: 0, t: 'x', de: 'aufgeschlossen', f: '= offen, interessiert', ar: 'منفتح', s: 'Sie ist neuen Ideen gegenüber sehr {aufgeschlossen}.', sa: 'هي منفتحة جدًّا على الأفكار الجديدة.' },
    { g: 0, t: 'x', de: 'unternehmungslustig', ar: 'محبّ للنشاط والخروج', s: 'Meine Oma ist mit 80 noch sehr {unternehmungslustig}.', sa: 'جدّتي في الثمانين ما زالت محبّة للنشاط والخروج جدًّا.' },
    { g: 0, t: 'w', de: 'sich etwas einprägen', f: '= sich etw. gut merken', ar: 'يحفظ شيئًا في ذاكرته', s: 'Mit Bildern kann man sich neue Wörter besser {einprägen}.', sa: 'بالصور يستطيع المرء أن يحفظ الكلمات الجديدة بشكل أفضل.' },
    { g: 0, t: 'w', de: 'sich Wissen aneignen', ar: 'يكتسب المعرفة', s: 'Im Internet kann man sich viel {Wissen} aneignen.', sa: 'على الإنترنت يستطيع المرء أن يكتسب معرفة كثيرة.' },
    { g: 0, t: 'n', de: 'die Ausdauer', f: 'nur Singular · ausdauernd', ar: 'قوّة التحمّل', s: 'Für einen Marathon braucht man viel {Ausdauer}.', sa: 'للماراثون يحتاج المرء إلى قوّة تحمّل كبيرة.' },
    { g: 0, t: 'n', de: 'die Verfassung', f: 'hier: der Zustand', ar: 'الحالة (البدنية أو النفسية)', s: 'Der Spieler ist zurzeit in einer sehr guten körperlichen {Verfassung}.', sa: 'اللاعب حاليًّا في حالة بدنية جيدة جدًّا.' },
    { g: 0, t: 'n', de: 'der Bewegungsmangel', f: 'nur Singular', ar: 'قلّة الحركة', s: 'Viele Büroangestellte leiden unter {Bewegungsmangel}.', sa: 'كثير من موظّفي المكاتب يعانون من قلّة الحركة.' },
    { g: 0, t: 'n', de: 'das Gehirnjogging', f: 'nur Singular', ar: 'تمارين الدماغ (تنشيط الذهن)', s: 'Kreuzworträtsel sind gutes {Gehirnjogging}.', sa: 'الكلمات المتقاطعة تمرين جيد للدماغ.' },
    { g: 0, t: 'w', de: 'Stress abbauen', ar: 'يخفّف التوتّر', s: 'Sport hilft mir, {Stress} abzubauen.', sa: 'الرياضة تساعدني على تخفيف التوتّر.' },

    // 1 Einkaufen im Internet
    { g: 1, t: 'n', de: 'das Benutzerkonto', pl: 'die Benutzerkonten', ar: 'حساب المستخدم', s: 'Für die Bestellung müssen Sie ein {Benutzerkonto} anlegen.', sa: 'للطلب يجب أن تنشئ حساب مستخدم.' },
    { g: 1, t: 'n', de: 'die Versandkosten', f: 'nur Plural', ar: 'تكاليف الشحن', s: 'Ab 50 Euro entfallen die {Versandkosten}.', sa: 'ابتداءً من 50 يورو تُلغى تكاليف الشحن.' },
    { g: 1, t: 'n', de: 'der Mindestbestellwert', pl: 'die Mindestbestellwerte', ar: 'الحدّ الأدنى لقيمة الطلب', s: 'Der {Mindestbestellwert} in diesem Shop liegt bei 20 Euro.', sa: 'الحدّ الأدنى لقيمة الطلب في هذا المتجر 20 يورو.' },
    { g: 1, t: 'n', de: 'die Reklamation', pl: 'die Reklamationen', f: 'reklamieren', ar: 'الشكوى (الاعتراض على سلعة معيبة)', s: 'Die {Reklamation} beim Onlinehändler war ziemlich kompliziert.', sa: 'الشكوى عند التاجر الإلكترونيّ كانت معقّدة نوعًا ما.' },
    { g: 1, t: 'n', de: 'der Kreditkartenbetrug', f: 'nur Singular', ar: 'الاحتيال ببطاقات الائتمان', s: 'Viele Kunden haben Angst vor {Kreditkartenbetrug}.', sa: 'كثير من الزبائن يخافون من الاحتيال ببطاقات الائتمان.' },
    { g: 1, t: 'n', de: 'die Verschlüsselung', pl: 'die Verschlüsselungen', ar: 'التشفير', s: 'Achten Sie bei der Bezahlung auf eine sichere {Verschlüsselung}.', sa: 'انتبه عند الدفع إلى وجود تشفير آمن.' },
    { g: 1, t: 'n', de: 'der Datenschutz', f: 'nur Singular', ar: 'حماية البيانات', s: 'Beim Onlineeinkauf spielt der {Datenschutz} eine große Rolle.', sa: 'عند الشراء عبر الإنترنت تلعب حماية البيانات دورًا كبيرًا.' },
    { g: 1, t: 'w', de: 'Preise vergleichen', ar: 'يقارن الأسعار', s: 'Im Internet kann man schnell {Preise} vergleichen.', sa: 'على الإنترنت يستطيع المرء أن يقارن الأسعار بسرعة.' },
    { g: 1, t: 'w', de: 'den Kaufvertrag widerrufen', ar: 'يتراجع عن عقد الشراء', s: 'Innerhalb von 14 Tagen können Sie den {Kaufvertrag} widerrufen.', sa: 'خلال 14 يومًا يمكنك التراجع عن عقد الشراء.' },
    { g: 1, t: 'w', de: 'den Rechnungsbetrag erstatten', ar: 'يردّ قيمة الفاتورة', s: 'Der Verkäufer muss Ihnen den {Rechnungsbetrag} erstatten.', sa: 'البائع يجب أن يردّ لك قيمة الفاتورة.' },
    { g: 1, t: 'w', de: 'Ware umtauschen', ar: 'يستبدل البضاعة', s: 'Kann ich die Schuhe {umtauschen}, wenn sie nicht passen?', sa: 'هل يمكنني استبدال الحذاء إذا لم يكن مقاسي؟' },
    { g: 1, t: 'w', de: 'den Schaden ersetzen', ar: 'يعوّض الضرر', s: 'Wenn das Paket beschädigt ist, muss der Verkäufer den {Schaden} ersetzen.', sa: 'إذا كان الطرد تالفًا يجب على البائع أن يعوّض الضرر.' },
    { g: 1, t: 'x', de: 'ausverkauft', ar: 'نفد من المخزون', s: 'Leider ist das Produkt schon {ausverkauft}.', sa: 'للأسف المنتج نفد بالفعل.' },
    { g: 1, t: 'w', de: 'Das Konto ist gesperrt.', f: 'Zustandspassiv: sein + Partizip II', ar: 'الحساب محظور (مُغلق).', s: 'Ich habe das Passwort dreimal falsch eingegeben, jetzt ist mein Konto {gesperrt}.', sa: 'أدخلت كلمة السرّ خطأ ثلاث مرّات، والآن حسابي مغلق.' },
    { g: 1, t: 'w', de: 'Die Ware ist verpackt.', f: 'Zustand ↔ Vorgang: Die Ware wird verpackt.', ar: 'البضاعة مغلّفة.', s: 'Die Ware ist schon {verpackt} und kann verschickt werden.', sa: 'البضاعة مغلّفة بالفعل ويمكن شحنها.' },

    // 2 Redemittel Telefon (KB S. 96)
    { g: 2, t: 'w', de: 'Ich rufe an wegen …', sg: 'einleit', ar: 'أتّصل بخصوص …' },
    { g: 2, t: 'w', de: 'Es geht um Folgendes: …', sg: 'einleit', ar: 'الأمر يتعلّق بما يلي: …' },
    { g: 2, t: 'w', de: 'Oh, da habe ich mich verwählt, Verzeihung.', sg: 'falsch', ar: 'أوه، طلبت رقمًا خطأ، عفوًا.' },
    { g: 2, t: 'w', de: 'Könnten Sie mich bitte mit Frau … verbinden?', sg: 'verbind', ar: 'هل يمكنك أن توصلني بالسيدة …؟' },
    { g: 2, t: 'w', de: 'Könnten Sie mir vielleicht die Durchwahl geben?', sg: 'verbind', ar: 'هل يمكنك أن تعطيني الرقم الداخليّ المباشر؟' },
    { g: 2, t: 'w', de: 'Könnte ich eine Nachricht für … hinterlassen?', sg: 'nachricht', ar: 'هل يمكنني أن أترك رسالة لـ …؟' },
    { g: 2, t: 'w', de: 'Könnten Sie Frau … bitte etwas ausrichten?', sg: 'nachricht', ar: 'هل يمكنك أن تبلّغ السيدة … رسالة من فضلك؟' },
    { g: 2, t: 'w', de: 'Mich würde auch interessieren, …', sg: 'fragen', ar: 'يهمّني أيضًا أن أعرف …' },
    { g: 2, t: 'w', de: 'Ich bin mir nicht ganz sicher, ob ich Sie richtig verstanden habe.', sg: 'vergewiss', ar: 'لست متأكّدًا تمامًا من أنّي فهمتك بشكل صحيح.' },
    { g: 2, t: 'w', de: 'Wir verbleiben also so: …', sg: 'zusammen', ar: 'إذن نتّفق على ما يلي: …' },
    { g: 2, t: 'w', de: 'Ich melde mich dann noch mal. Auf Wiederhören!', sg: 'ende', ar: 'سأتّصل مرّة أخرى إذن. مع السلامة!' },

    // 3 Umgang mit Kollegen
    { g: 3, t: 'n', de: 'das Arbeitsklima', f: 'nur Singular', ar: 'جوّ العمل', s: 'Ein gutes {Arbeitsklima} ist mir wichtiger als ein hohes Gehalt.', sa: 'جوّ العمل الجيد أهمّ عندي من راتب مرتفع.' },
    { g: 3, t: 'n', de: 'der Umgangston', f: 'nur Singular', ar: 'أسلوب التعامل (نبرة الحديث)', s: 'Ein unfreundlicher {Umgangston} hat negative Auswirkungen auf das Team.', sa: 'أسلوب التعامل غير اللطيف له آثار سلبية على الفريق.' },
    { g: 3, t: 'n', de: 'die Wertschätzung', f: 'nur Singular · wertschätzen', ar: 'التقدير', s: 'Alle Menschen brauchen {Wertschätzung} und Anerkennung.', sa: 'كل الناس يحتاجون إلى التقدير والاعتراف.' },
    { g: 3, t: 'n', de: 'die Kritikfähigkeit', f: 'nur Singular', ar: 'القدرة على تقبّل النقد', s: '{Kritikfähigkeit} ist im Team sehr wichtig.', sa: 'القدرة على تقبّل النقد مهمّة جدًّا في الفريق.' },
    { g: 3, t: 'n', de: 'die Hilfsbereitschaft', f: 'nur Singular · hilfsbereit', ar: 'الاستعداد للمساعدة', s: 'Ich schätze die {Hilfsbereitschaft} meiner Kollegen sehr.', sa: 'أقدّر استعداد زملائي للمساعدة كثيرًا.' },
    { g: 3, t: 'w', de: 'selbst Vorbild sein', ar: 'يكون هو نفسه قدوة', s: 'Freundlichkeit kann man nicht befehlen, aber man kann selbst {Vorbild} sein.', sa: 'اللطف لا يمكن فرضه بالأمر، لكن يمكن للمرء أن يكون هو نفسه قدوة.' },
    { g: 3, t: 'w', de: 'jemandem Respekt entgegenbringen', ar: 'يُظهر الاحترام لشخص', s: 'Ein freundlicher Gruß ist ein einfaches Mittel, um anderen {Respekt} entgegenzubringen.', sa: 'التحية اللطيفة وسيلة بسيطة لإظهار الاحترام للآخرين.' },
    { g: 3, t: 'w', de: 'einer Sache den Vorzug geben', f: '= etw. bevorzugen', ar: 'يفضّل شيئًا', s: 'Man sollte persönlichen Gesprächen immer den {Vorzug} geben.', sa: 'ينبغي دائمًا تفضيل المحادثات الشخصية.' },
    { g: 3, t: 'w', de: 'Probleme offen ansprechen', ar: 'يطرح المشاكل بصراحة', s: 'Es ist wichtig, {Probleme} offen anzusprechen.', sa: 'من المهمّ طرح المشاكل بصراحة.' },
    { g: 3, t: 'w', de: 'schlecht übereinander reden', ar: 'يتكلّمون بالسوء عن بعضهم', s: 'In unserem Büro wird leider oft schlecht {übereinander} geredet.', sa: 'في مكتبنا للأسف كثيرًا ما يتكلّم الناس بالسوء عن بعضهم.' },
    { g: 3, t: 'v', de: 'würdigen', f: 'würdigte, hat gewürdigt · = anerkennen', ar: 'يقدّر (يُثني على)', s: 'Ein Lob zur rechten Zeit zeigt, dass man die Leistung anderer {würdigt}.', sa: 'الثناء في الوقت المناسب يُظهر أنّ المرء يقدّر أداء الآخرين.', konj: { ich: 'würdige', du: 'würdigst', er: 'würdigt', Sie: 'würdigen' } },
    { g: 3, t: 'n', de: 'das Konfliktpotenzial', f: 'nur Singular', ar: 'احتمال النزاع (مصدر للخلاف)', s: 'Unfreundlich vorgetragene Kritik hat großes {Konfliktpotenzial}.', sa: 'النقد الذي يُقدَّم بشكل غير لطيف مصدر كبير للخلاف.' },

    // 4 Irreale Vergleiche
    { g: 4, t: 'w', de: 'Er tut so, als ob er alles wüsste.', ar: 'يتظاهر بأنّه يعرف كل شيء.', s: 'Mein Kollege tut immer so, als ob er alles {wüsste}.', sa: 'زميلي يتظاهر دائمًا بأنّه يعرف كل شيء.' },
    { g: 4, t: 'w', de: 'Sie verhält sich, als wäre sie die Chefin.', ar: 'تتصرّف كأنّها المديرة.', s: 'Meine Kollegin verhält sich, als {wäre} sie die Chefin.', sa: 'زميلتي تتصرّف كأنّها المديرة.' },
    { g: 4, t: 'w', de: 'Es kommt mir so vor, als ob …', ar: 'يبدو لي كأنّ …', s: 'Es {kommt} mir so vor, als ob ich nicht in dieses Team passen würde.', sa: 'يبدو لي كأنّي لا أناسب هذا الفريق.' },
    { g: 4, t: 'w', de: 'Es sieht so aus, als wenn …', ar: 'يبدو الأمر كما لو أنّ …', s: 'Es {sieht} so aus, als wenn wir alle beste Freunde wären.', sa: 'يبدو الأمر كما لو أنّنا جميعًا أعزّ الأصدقاء.' },
    { g: 4, t: 'w', de: 'Er benimmt sich, als …', ar: 'يتصرّف كأنّ …', s: 'Er {benimmt} sich, als wäre das Büro sein Zuhause.', sa: 'يتصرّف كأنّ المكتب بيته.' },

    // 5 Fit für die Prüfung
    { g: 5, t: 'w', de: 'sich die Zeit einteilen', ar: 'ينظّم وقته (يوزّعه)', s: 'In der Prüfung muss man sich die {Zeit} gut einteilen.', sa: 'في الامتحان يجب أن ينظّم المرء وقته جيدًا.' },
    { g: 5, t: 'w', de: 'sich eine Pause gönnen', ar: 'يمنح نفسه استراحة', s: 'Nach 90 Minuten Lernen sollten Sie sich eine {Pause} gönnen.', sa: 'بعد 90 دقيقة من المذاكرة ينبغي أن تمنح نفسك استراحة.' },
    { g: 5, t: 'w', de: 'den Stoff beherrschen', ar: 'يُتقن المادّة', s: 'Wer den {Stoff} beherrscht, muss keine Angst haben.', sa: 'من يُتقن المادّة لا داعي لأن يخاف.' },
    { g: 5, t: 'w', de: 'an Prüfungsangst leiden', ar: 'يعاني من رهبة الامتحان', s: 'Viele Studenten leiden an {Prüfungsangst}.', sa: 'كثير من الطلاب يعانون من رهبة الامتحان.' },
    { g: 5, t: 'w', de: 'durch eine Prüfung fallen', ar: 'يرسب في امتحان', s: 'Auch wenn Sie durch die {Prüfung} fallen, geht die Welt nicht unter.', sa: 'حتى لو رسبت في الامتحان فلن تنتهي الدنيا.' },
    { g: 5, t: 'w', de: 'den Lernstoff eingrenzen', ar: 'يحدّد نطاق المادّة الدراسية', s: 'Informieren Sie sich genau, dann können Sie den {Lernstoff} eingrenzen.', sa: 'استعلم بدقّة، حينها تستطيع أن تحدّد نطاق المادّة.' },
    { g: 5, t: 'w', de: 'sich einen Überblick verschaffen', ar: 'يكوّن نظرة عامّة', s: 'Verschaffen Sie sich zuerst einen {Überblick} über den gesamten Stoff.', sa: 'كوّن أوّلًا نظرة عامّة على المادّة كلّها.' },
    { g: 5, t: 'v', de: 'nachhaken', f: 'hakt nach, hakte nach, hat nachgehakt · = noch einmal nachfragen', ar: 'يستوضح (يسأل مرّة أخرى)', s: 'Wenn Sie eine Frage nicht verstehen, {haken} Sie einfach nach.', sa: 'إذا لم تفهم سؤالًا فاستوضح ببساطة.', konj: { ich: 'hake nach', du: 'hakst nach', er: 'hakt nach', Sie: 'haken nach' } },
    { g: 5, t: 'w', de: 'mit seinem Wissen angeben', ar: 'يتباهى بمعرفته', s: 'Gehen Sie Leuten aus dem Weg, die ständig mit ihrem {Wissen} angeben.', sa: 'تجنّب الأشخاص الذين يتباهون باستمرار بمعرفتهم.' },
    { g: 5, t: 'w', de: 'Davon geht die Welt nicht unter.', ar: 'لن تنتهي الدنيا بسبب ذلك.', s: 'Keine Panik! Davon geht die {Welt} nicht unter.', sa: 'لا داعي للذعر! لن تنتهي الدنيا بسبب ذلك.' },
    { g: 5, t: 'x', de: 'unleserlich', ar: 'غير مقروء', s: 'Eine {unleserliche} Schrift kann die Prüfer negativ beeinflussen.', sa: 'الخطّ غير المقروء يمكن أن يؤثّر سلبًا على الممتحنين.' },
    { g: 5, t: 'w', de: 'Also, naja …', f: 'Sprache im Alltag: Denkpausen in mündlichen Prüfungen', ar: 'حسنًا، يعني … (لكسب وقت للتفكير)', s: '{Naja}, da bin ich mir nicht ganz sicher.', sa: 'يعني، لست متأكّدًا تمامًا من ذلك.' },

    // 6 Umgangssprache
    { g: 6, t: 'w', de: 'wahnsinnig viel um die Ohren haben', f: '= sehr viel zu tun haben', ar: 'يكون مشغولًا جدًّا (عنده شغل فوق دماغه)', s: 'Ich habe mich nicht gemeldet, weil ich wahnsinnig viel um die {Ohren} habe.', sa: 'لم أتّصل لأنّي مشغول جدًّا.' },
    { g: 6, t: 'w', de: 'Die Prüfungen stehen an.', f: '= finden bald statt', ar: 'الامتحانات على الأبواب.', s: 'Bei mir {stehen} gerade die Abschlussprüfungen an.', sa: 'امتحاناتي النهائية على الأبواب حاليًّا.' },
    { g: 6, t: 'w', de: 'kein Land sehen', f: '= überlastet sein', ar: 'يكون غارقًا (لا يرى مخرجًا)', s: 'Ich kann dir sagen, ich sehe echt kein {Land}.', sa: 'أقول لك، أنا غارق تمامًا.' },
    { g: 6, t: 'w', de: 'Bammel haben', f: '= Angst haben', ar: 'يكون خائفًا (عامّية)', s: 'Vor der mündlichen Prüfung habe ich richtig {Bammel}.', sa: 'أنا خائف جدًّا من الامتحان الشفهيّ.' },
    { g: 6, t: 'w', de: 'etwas auf Lager haben', f: '= etwas wissen, parat haben', ar: 'يكون عنده شيء جاهز (في جعبته)', s: 'Hast du ein paar Tipps gegen Prüfungsangst auf {Lager}?', sa: 'هل عندك بعض النصائح ضدّ رهبة الامتحان في جعبتك؟' },
    { g: 6, t: 'w', de: 'mit etwas spät dran sein', ar: 'يكون متأخّرًا في شيء', s: 'Mit der Vorbereitung bin ich meistens spät {dran}.', sa: 'غالبًا ما أكون متأخّرًا في التحضير.' },

    // 7 Sport und Extremsport
    { g: 7, t: 'n', de: 'der Leistungssport', f: 'nur Singular', ar: 'الرياضة الاحترافية (التنافسية)', s: 'Mit Sport meine ich keinen {Leistungssport}.', sa: 'بالرياضة لا أقصد الرياضة الاحترافية.' },
    { g: 7, t: 'x', de: 'willensstark', ar: 'قويّ الإرادة', s: 'Extremsportler müssen sehr {willensstark} sein.', sa: 'ممارسو الرياضات الخطرة يجب أن يكونوا أقوياء الإرادة جدًّا.' },
    { g: 7, t: 'x', de: 'zielstrebig', ar: 'مثابر نحو هدفه', s: 'Sie ist sehr {zielstrebig} und hat schon mit 20 ihr Studium beendet.', sa: 'هي مثابرة جدًّا نحو هدفها وأنهت دراستها في سنّ العشرين.' },
    { g: 7, t: 'x', de: 'risikobereit', ar: 'مستعدّ للمخاطرة', s: 'Wer ohne Seil klettert, ist extrem {risikobereit}.', sa: 'من يتسلّق بدون حبل مستعدّ للمخاطرة بشكل متطرّف.' },
    { g: 7, t: 'x', de: 'ehrgeizig', f: 'der Ehrgeiz', ar: 'طموح', s: 'Die Turnerin ist sehr {ehrgeizig} und trainiert 28 Stunden pro Woche.', sa: 'لاعبة الجمباز طموحة جدًّا وتتدرّب 28 ساعة في الأسبوع.' },
    { g: 7, t: 'x', de: 'lebensmüde', ar: 'متهوّر (كأنّه يريد الموت)', s: 'Ohne Seil klettern? Das ist doch {lebensmüde}!', sa: 'التسلّق بدون حبل؟ هذا تهوّر!' },
    { g: 7, t: 'w', de: 'seine Grenzen austesten', ar: 'يختبر حدوده', s: 'Beim Sport möchte ich auch meine {Grenzen} austesten.', sa: 'في الرياضة أريد أيضًا أن أختبر حدودي.' },
    { g: 7, t: 'w', de: 'sich der Gefahr bewusst sein', ar: 'يكون مدركًا للخطر', s: 'Er ist sich der {Gefahr} bewusst, aber er klettert trotzdem.', sa: 'هو مدرك للخطر، لكنّه يتسلّق مع ذلك.' },
    { g: 7, t: 'w', de: 'auf den Rollstuhl angewiesen sein', ar: 'يعتمد على الكرسيّ المتحرّك', s: 'Die Sportlerin ist seit ihrer Geburt auf den {Rollstuhl} angewiesen.', sa: 'الرياضية تعتمد على الكرسيّ المتحرّك منذ ولادتها.' },
    { g: 7, t: 'w', de: 'viermal in Folge', ar: 'أربع مرّات متتالية', s: 'Vettel gewann den Weltmeistertitel viermal in {Folge}.', sa: 'فاز فيتل بلقب بطل العالم أربع مرّات متتالية.' },
    { g: 7, t: 'n', de: 'die Ausrede', pl: 'die Ausreden', ar: 'العذر (الحجّة)', s: 'Im Leben gibt es so viele {Ausreden}.', sa: 'في الحياة توجد أعذار كثيرة جدًّا.' }
  ],

  dialog: [
    { k: 'fit', q: 'Wie hältst du dich fit?', qa: 'كيف تحافظ على لياقتك؟', r: 'Ich gehe dreimal pro Woche schwimmen. So bleibe ich in Form und kann Stress abbauen.', ra: 'أذهب للسباحة ثلاث مرّات في الأسبوع. هكذا أحافظ على لياقتي وأستطيع تخفيف التوتّر.' },
    { k: 'fit', q: 'Trainierst du jeden Tag?', qa: 'هل تتدرّب كل يوم؟', r: 'Nein, Sport ja, aber in Maßen. Das Wichtigste ist, auf seinen Körper zu hören.', ra: 'لا، الرياضة نعم، لكن باعتدال. الأهمّ هو أن يُصغي المرء إلى جسده.' },
    { k: 'fit', q: 'Wie lernst du neue Vokabeln?', qa: 'كيف تتعلّم المفردات الجديدة؟', r: 'Mit Bildern und Beispielsätzen. So kann ich sie mir besser einprägen.', ra: 'بالصور والجمل المثالية. هكذا أستطيع أن أحفظها بشكل أفضل.' },
    { k: 'online', q: 'Was sind die Vorteile beim Onlineeinkauf?', qa: 'ما مزايا الشراء عبر الإنترنت؟', r: 'Die große Auswahl und dass man schnell Preise vergleichen kann.', ra: 'الاختيار الكبير وأنّ المرء يستطيع مقارنة الأسعار بسرعة.' },
    { k: 'online', q: 'Und die Nachteile?', qa: 'والعيوب؟', r: 'Oft gibt es Versandkosten, und eine Reklamation kann kompliziert sein.', ra: 'غالبًا توجد تكاليف شحن، والشكوى يمكن أن تكون معقّدة.' },
    { k: 'online', q: 'Warum kannst du nicht bestellen?', qa: 'لماذا لا تستطيع أن تطلب؟', r: 'Ich habe das Passwort dreimal falsch eingegeben. Jetzt ist mein Konto gesperrt.', ra: 'أدخلت كلمة السرّ خطأ ثلاث مرّات. الآن حسابي مغلق.' },
    { k: 'online', q: 'Die Jacke passt mir nicht. Was kann ich tun?', qa: 'الجاكيت ليس مقاسي. ماذا أستطيع أن أفعل؟', r: 'Du kannst den Kaufvertrag innerhalb von 14 Tagen widerrufen. Dann wird dir der Betrag erstattet.', ra: 'تستطيع التراجع عن عقد الشراء خلال 14 يومًا. حينها يُردّ لك المبلغ.' },
    { k: 'telefon', q: 'Firma Krüger, guten Tag. Was kann ich für Sie tun?', qa: 'شركة كروغر، مرحبًا. ماذا يمكنني أن أفعل لك؟', r: 'Guten Tag, mein Name ist Saleh. Ich rufe an wegen Ihrer Anzeige für ein Praktikum.', ra: 'مرحبًا، اسمي صالح. أتّصل بخصوص إعلانكم عن تدريب عمليّ.' },
    { k: 'telefon', q: 'Frau Berger ist leider gerade in einer Besprechung.', qa: 'السيدة بيرغر للأسف في اجتماع حاليًّا.', r: 'Könnte ich eine Nachricht für sie hinterlassen? Sie möchte mich bitte zurückrufen.', ra: 'هل يمكنني أن أترك لها رسالة؟ أرجو أن تعاود الاتّصال بي.' },
    { k: 'telefon', q: 'Hier ist die Bäckerei Schmidt.', qa: 'هنا مخبز شميت.', r: 'Oh, da habe ich mich verwählt, Verzeihung.', ra: 'أوه، طلبت رقمًا خطأ، عفوًا.' },
    { k: 'telefon', q: 'Der Kurs kostet 340 Euro, Ermäßigung gibt es ab dem zweiten Kurs.', qa: 'الدورة تكلّف 340 يورو، والتخفيض ابتداءً من الدورة الثانية.', r: 'Ich bin mir nicht ganz sicher, ob ich Sie richtig verstanden habe. Sie meinen also, beim ersten Kurs gibt es keine Ermäßigung?', ra: 'لست متأكّدًا تمامًا من أنّي فهمتك بشكل صحيح. تقصد إذن أنّه لا يوجد تخفيض في الدورة الأولى؟' },
    { k: 'kollegen', q: 'Was ist dir bei Kollegen besonders wichtig?', qa: 'ما المهمّ عندك بشكل خاصّ في الزملاء؟', r: 'Hilfsbereitschaft und ein freundlicher Umgangston. Dann ist auch das Arbeitsklima gut.', ra: 'الاستعداد للمساعدة وأسلوب التعامل اللطيف. حينها يكون جوّ العمل جيدًا أيضًا.' },
    { k: 'kollegen', q: 'Wie sollte man Kritik üben?', qa: 'كيف ينبغي توجيه النقد؟', r: 'Man sollte Probleme offen ansprechen, aber freundlich bleiben und dem anderen Respekt entgegenbringen.', ra: 'ينبغي طرح المشاكل بصراحة، لكن مع البقاء لطيفًا وإظهار الاحترام للآخر.' },
    { k: 'kollegen', q: 'E-Mail oder persönliches Gespräch?', qa: 'بريد إلكترونيّ أم حديث شخصيّ؟', r: 'Bei Problemen gebe ich persönlichen Gesprächen immer den Vorzug.', ra: 'عند المشاكل أفضّل دائمًا الأحاديث الشخصية.' },
    { k: 'alsob', q: 'Wie findest du den neuen Kollegen?', qa: 'كيف تجد الزميل الجديد؟', r: 'Er tut so, als ob er alles wüsste. Das nervt ein bisschen.', ra: 'يتظاهر بأنّه يعرف كل شيء. هذا مزعج قليلًا.' },
    { k: 'alsob', q: 'Und deine Kollegin Frau Lenz?', qa: 'وزميلتك السيدة لينتس؟', r: 'Sie verhält sich, als wäre sie die Chefin.', ra: 'تتصرّف كأنّها المديرة.' },
    { k: 'pruefung', q: 'Wie bereitest du dich auf die Prüfung vor?', qa: 'كيف تستعدّ للامتحان؟', r: 'Zuerst verschaffe ich mir einen Überblick über den Stoff. Dann mache ich einen realistischen Zeitplan.', ra: 'أوّلًا أكوّن نظرة عامّة على المادّة. ثم أضع جدولًا زمنيًّا واقعيًّا.' },
    { k: 'pruefung', q: 'Was machst du, wenn du eine Frage nicht verstehst?', qa: 'ماذا تفعل إذا لم تفهم سؤالًا؟', r: 'Dann hake ich nach und bitte um eine andere Formulierung.', ra: 'حينها أستوضح وأطلب صياغة أخرى.' },
    { k: 'pruefung', q: 'Und wenn ich durch die Prüfung falle?', qa: 'وإذا رسبت في الامتحان؟', r: 'Keine Panik! Davon geht die Welt nicht unter.', ra: 'لا داعي للذعر! لن تنتهي الدنيا بسبب ذلك.' },
    { k: 'ugs', q: 'Warum hast du dich so lange nicht gemeldet?', qa: 'لماذا لم تتّصل منذ مدّة طويلة؟', r: 'Ich habe gerade wahnsinnig viel um die Ohren. Die Abschlussprüfungen stehen an.', ra: 'أنا مشغول جدًّا حاليًّا. الامتحانات النهائية على الأبواب.' },
    { k: 'ugs', q: 'Bist du nervös vor der mündlichen Prüfung?', qa: 'هل أنت متوتّر قبل الامتحان الشفهيّ؟', r: 'Ja, ich habe richtig Bammel. Hast du ein paar Tipps auf Lager?', ra: 'نعم، أنا خائف جدًّا. هل عندك بعض النصائح في جعبتك؟' },
    { k: 'sport', q: 'Was hältst du vom Klettern ohne Seil?', qa: 'ما رأيك في التسلّق بدون حبل؟', r: 'Das ist doch lebensmüde! Ich möchte zwar meine Grenzen austesten, aber nicht mein Leben riskieren.', ra: 'هذا تهوّر! صحيح أنّي أريد اختبار حدودي، لكن ليس المخاطرة بحياتي.' }
  ],
  dialogThemen: {
    fit: ['über Fitness sprechen', 'الحديث عن اللياقة'],
    online: ['über Onlineeinkauf sprechen, Zustandspassiv', 'الحديث عن الشراء عبر الإنترنت وصيغة المبني للمجهول للحالة'],
    telefon: ['telefonieren', 'إجراء المكالمات الهاتفية'],
    kollegen: ['über Kollegen und Arbeitsklima sprechen', 'الحديث عن الزملاء وجوّ العمل'],
    alsob: ['irreale Vergleiche mit als ob / als', 'المقارنات غير الواقعية'],
    pruefung: ['über Prüfungsvorbereitung sprechen', 'الحديث عن الاستعداد للامتحان'],
    ugs: ['umgangssprachlich über Stress sprechen', 'الحديث بالعامّية عن الضغط'],
    sport: ['über Extremsport diskutieren', 'النقاش حول الرياضات الخطرة']
  },

  gespraeche: [
    {
      titel: 'Telefonat: Praktikum im Hotel', titelAr: 'مكالمة: تدريب عمليّ في فندق', a: 'Frau Albrecht (Hotel Seeblick)', b: 'Sie',
      sit: 'Sie möchten ein Praktikum in einem Hotel machen. Sie rufen dort an und erkundigen sich nach Aufgaben, Zeitraum und Bezahlung.', sitAr: 'تريد أن تقوم بتدريب عمليّ في فندق. تتّصل هناك وتستعلم عن المهامّ والمدّة والأجر.',
      zeilen: [
        { p: 'a', de: 'Hotel Seeblick, Albrecht am Apparat. Was kann ich für Sie tun?', ar: 'فندق زيبليك، ألبريشت على الخطّ. ماذا يمكنني أن أفعل لك؟' },
        { p: 'b', de: 'Guten Tag, mein Name ist Karim Nabil. Ich rufe an wegen eines Praktikums. Ich hätte gern einige Informationen dazu.', ar: 'مرحبًا، اسمي كريم نبيل. أتّصل بخصوص تدريب عمليّ. أودّ الحصول على بعض المعلومات عنه.', d: ['Oh, da habe ich mich verwählt, Verzeihung.', 'Ich melde mich dann noch mal. Auf Wiederhören!'] },
        { p: 'a', de: 'Gern. Für welchen Bereich interessieren Sie sich?', ar: 'بكل سرور. أيّ قسم يهمّك؟' },
        { p: 'b', de: 'Für die Rezeption. Ich würde gern wissen, welche Aufgaben ich dort hätte.', ar: 'الاستقبال. أودّ أن أعرف ما المهامّ التي سأقوم بها هناك.', d: ['Für die Rezeption. Ich habe Bammel vor Ihnen.', 'Für die Rezeption. Wir verbleiben also so.'] },
        { p: 'a', de: 'Sie würden Gäste empfangen, Reservierungen bearbeiten und Telefonate annehmen.', ar: 'ستستقبل الضيوف وتعالج الحجوزات وتردّ على المكالمات.' },
        { p: 'b', de: 'Das klingt interessant. Mich würde auch interessieren, wie lange das Praktikum dauert und ob es bezahlt wird.', ar: 'هذا يبدو مثيرًا للاهتمام. يهمّني أيضًا أن أعرف كم يدوم التدريب وهل هو مدفوع الأجر.', d: ['Das klingt interessant. Davon geht die Welt nicht unter.', 'Das klingt interessant. Mein Konto ist gesperrt.'] },
        { p: 'a', de: 'Drei Monate, und Sie bekommen 450 Euro im Monat plus Mittagessen.', ar: 'ثلاثة أشهر، وتحصل على 450 يورو شهريًّا بالإضافة إلى الغداء.' },
        { p: 'b', de: 'Ich bin mir nicht ganz sicher, ob ich Sie richtig verstanden habe: 450 Euro pro Monat?', ar: 'لست متأكّدًا تمامًا من أنّي فهمتك بشكل صحيح: 450 يورو شهريًّا؟', d: ['Ich bin mir sicher, dass ich kein Land sehe.', 'Oh, da habe ich mich verwählt.'] },
        { p: 'a', de: 'Genau. Schicken Sie uns doch Ihre Bewerbung per E-Mail.', ar: 'بالضبط. أرسل لنا طلبك عبر البريد الإلكترونيّ.' },
        { p: 'b', de: 'Wir verbleiben also so: Ich schicke Ihnen meine Unterlagen bis Freitag. Vielen Dank für die Auskunft. Auf Wiederhören!', ar: 'إذن نتّفق على ما يلي: أرسل لك أوراقي حتى الجمعة. شكرًا جزيلًا على المعلومات. مع السلامة!', d: ['Wir verbleiben also so: Sie tun so, als ob Sie alles wüssten.', 'Könnten Sie mir die Durchwahl von Ihrer Oma geben?'] }
      ]
    },
    {
      titel: 'Reklamation beim Onlineshop', titelAr: 'شكوى لدى متجر إلكترونيّ', a: 'Kundenservice Herr Brandt', b: 'Sie',
      sit: 'Sie haben im Internet einen Mixer bestellt. Das Paket ist beschädigt angekommen. Sie rufen beim Kundenservice an.', sitAr: 'طلبت خلّاطًا عبر الإنترنت. وصل الطرد تالفًا. تتّصل بخدمة العملاء.',
      zeilen: [
        { p: 'a', de: 'Kundenservice, Brandt. Guten Tag.', ar: 'خدمة العملاء، براندت. مرحبًا.' },
        { p: 'b', de: 'Guten Tag. Es geht um Folgendes: Mein Mixer ist heute angekommen, aber der Karton war beschädigt und das Glas ist kaputt.', ar: 'مرحبًا. الأمر يتعلّق بما يلي: الخلّاط وصل اليوم، لكنّ الكرتونة كانت تالفة والزجاج مكسور.', d: ['Es geht um Folgendes: Ich habe richtig Bammel.', 'Oh, da habe ich mich verwählt.'] },
        { p: 'a', de: 'Das tut mir leid. Haben Sie eine Bestellnummer?', ar: 'آسف لذلك. هل معك رقم الطلب؟' },
        { p: 'b', de: 'Ja, 48-772. Ich möchte den Mixer nicht behalten. Muss der Verkäufer den Schaden ersetzen?', ar: 'نعم، 48-772. لا أريد الاحتفاظ بالخلّاط. هل يجب على البائع أن يعوّض الضرر؟', d: ['Ja. Ich bin mir der Gefahr bewusst.', 'Ja. Er tut so, als ob er alles wüsste.'] },
        { p: 'a', de: 'Ja, das Versandrisiko trägt der Verkäufer. Wir schicken Ihnen gern einen neuen Mixer.', ar: 'نعم، مخاطر الشحن يتحمّلها البائع. نرسل لك بكل سرور خلّاطًا جديدًا.' },
        { p: 'b', de: 'Ist das Modell denn noch lieferbar? Auf der Webseite steht, dass es ausverkauft ist.', ar: 'وهل الموديل ما زال متوفّرًا؟ على الموقع مكتوب أنّه نفد.', d: ['Ist das Modell lebensmüde?', 'Wird das Modell viermal in Folge gewählt?'] },
        { p: 'a', de: 'Oh, Sie haben recht. Dann erstatten wir Ihnen den Rechnungsbetrag.', ar: 'أوه، معك حقّ. إذن نردّ لك قيمة الفاتورة.' },
        { p: 'b', de: 'Gut, dann können wir festhalten: Ich schicke den Mixer zurück, und Sie erstatten mir das Geld. Vielen Dank!', ar: 'جيد، إذن يمكننا أن نثبّت: أعيد الخلّاط، وأنتم تردّون لي المال. شكرًا جزيلًا!', d: ['Gut, dann geht die Welt unter.', 'Gut, dann sehe ich kein Land.'] }
      ]
    },
    {
      titel: 'Ein schwieriger Kollege', titelAr: 'زميل صعب', a: 'Kollegin Petra', b: 'Sie',
      sit: 'In der Mittagspause sprechen Sie mit einer Kollegin über einen neuen Kollegen, der das Arbeitsklima stört.', sitAr: 'في استراحة الغداء تتحدّث مع زميلة عن زميل جديد يُفسد جوّ العمل.',
      zeilen: [
        { p: 'a', de: 'Wie findest du eigentlich Herrn Vogt?', ar: 'كيف تجد السيد فوغت بالمناسبة؟' },
        { p: 'b', de: 'Ehrlich gesagt nicht so gut. Er tut immer so, als ob er alles besser wüsste.', ar: 'بصراحة ليس جيدًا. يتظاهر دائمًا بأنّه يعرف كل شيء أفضل.', d: ['Ehrlich gesagt habe ich mich verwählt.', 'Ehrlich gesagt ist mein Konto gesperrt.'] },
        { p: 'a', de: 'Stimmt. Und er grüßt morgens nicht einmal.', ar: 'صحيح. ولا يُلقي التحية حتى في الصباح.' },
        { p: 'b', de: 'Ja, der Umgangston ist seit seiner Ankunft viel schlechter. Es kommt mir so vor, als ob niemand mehr gern ins Büro käme.', ar: 'نعم، أسلوب التعامل صار أسوأ بكثير منذ مجيئه. يبدو لي كأنّ لا أحد يحبّ المجيء إلى المكتب بعد الآن.', d: ['Ja, ich habe heute viermal in Folge gewonnen.', 'Ja, ich bin auf den Rollstuhl angewiesen.'] },
        { p: 'a', de: 'Sollen wir mit dem Chef reden?', ar: 'هل نتحدّث مع المدير؟' },
        { p: 'b', de: 'Ich würde zuerst selbst mit ihm sprechen. Probleme sollte man offen ansprechen, aber freundlich.', ar: 'أنا كنت سأتحدّث معه بنفسي أوّلًا. المشاكل ينبغي طرحها بصراحة، لكن بلطف.', d: ['Ich würde ihm eine Nachricht hinterlassen: Auf Wiederhören!', 'Ich würde den Kaufvertrag widerrufen.'] },
        { p: 'a', de: 'Vielleicht weiß er gar nicht, wie er wirkt.', ar: 'ربّما لا يعرف أصلًا كيف يبدو للآخرين.' },
        { p: 'b', de: 'Genau. Und wir können selbst Vorbild sein: freundlich grüßen und ihm Respekt entgegenbringen.', ar: 'بالضبط. ونستطيع نحن أن نكون قدوة: أن نحيّيه بلطف ونُظهر له الاحترام.', d: ['Genau. Und wir können ihn an der Nase herumführen.', 'Genau. Und wir können durch die Prüfung fallen.'] }
      ]
    },
    {
      titel: 'Prüfungsangst', titelAr: 'رهبة الامتحان', a: 'Ihr Freund Lukas', b: 'Sie',
      sit: 'Ihr Freund Lukas hat bald seine Abschlussprüfungen und große Prüfungsangst. Er ruft Sie an und bittet um Tipps.', sitAr: 'صديقك لوكاس عنده امتحاناته النهائية قريبًا ويعاني من رهبة امتحان كبيرة. يتّصل بك ويطلب نصائح.',
      zeilen: [
        { p: 'a', de: 'Ich sehe echt kein Land mehr. In drei Wochen stehen die Prüfungen an, und ich kann nicht mehr schlafen.', ar: 'أنا غارق تمامًا. بعد ثلاثة أسابيع الامتحانات، ولم أعد أستطيع النوم.' },
        { p: 'b', de: 'Das kann ich gut verstehen. Vor meiner Prüfung hatte ich auch richtig Bammel.', ar: 'أستطيع أن أفهم ذلك جيدًا. قبل امتحاني كنت خائفًا جدًّا أيضًا.', d: ['Das kann ich gut verstehen. Mein Paket ist beschädigt.', 'Oh, da habe ich mich verwählt.'] },
        { p: 'a', de: 'Hast du irgendwelche Tipps auf Lager?', ar: 'هل عندك أيّ نصائح في جعبتك؟' },
        { p: 'b', de: 'Ja. Verschaff dir zuerst einen Überblick über den Stoff und mach einen realistischen Zeitplan. Und gönn dir regelmäßig eine Pause!', ar: 'نعم. كوّن أوّلًا نظرة عامّة على المادّة وضع جدولًا زمنيًّا واقعيًّا. وامنح نفسك استراحة بانتظام!', d: ['Ja. Widerruf den Kaufvertrag!', 'Ja. Tu so, als ob du die Chefin wärst!'] },
        { p: 'a', de: 'Und was mache ich, wenn mir in der mündlichen Prüfung nichts einfällt?', ar: 'وماذا أفعل إذا لم يخطر ببالي شيء في الامتحان الشفهيّ؟' },
        { p: 'b', de: 'Dann hakst du nach und bittest um eine andere Formulierung. Die Prüfer wollen dir nicht schaden.', ar: 'حينها تستوضح وتطلب صياغة أخرى. الممتحنون لا يريدون أن يضرّوك.', d: ['Dann ist dein Konto gesperrt.', 'Dann bist du auf den Rollstuhl angewiesen.'] },
        { p: 'a', de: 'Und wenn ich trotzdem durchfalle?', ar: 'وإذا رسبت رغم ذلك؟' },
        { p: 'b', de: 'Davon geht die Welt nicht unter! Aber ich bin sicher, dass du es schaffst. Danach feiern wir zusammen.', ar: 'لن تنتهي الدنيا بسبب ذلك! لكنّي متأكّد أنّك ستنجح. بعدها نحتفل معًا.', d: ['Dann tut er so, als ob er alles wüsste.', 'Dann gebe ich persönlichen Gesprächen den Vorzug.'] }
      ]
    },
    {
      titel: 'Diskussion: Extremsport', titelAr: 'نقاش: الرياضات الخطرة', a: 'Kursteilnehmer Jonas', b: 'Sie',
      sit: 'Sie haben im Kurs einen Film über einen Freeclimber gesehen, der ohne Seil klettert. Sie diskutieren darüber.', sitAr: 'شاهدتم في الدورة فيلمًا عن متسلّق حرّ يتسلّق بدون حبل. تتناقشون حول ذلك.',
      zeilen: [
        { p: 'a', de: 'Ich finde Robert total mutig. Er klettert ohne Seil und Sicherung!', ar: 'أجد روبرت شجاعًا جدًّا. يتسلّق بدون حبل ولا تأمين!' },
        { p: 'b', de: 'Mutig? Ich finde das eher lebensmüde. Er ist sich der Gefahr bewusst und macht es trotzdem.', ar: 'شجاع؟ أنا أجد ذلك تهوّرًا بالأحرى. هو مدرك للخطر ويفعله مع ذلك.', d: ['Mutig? Ich habe mich verwählt.', 'Mutig? Die Ware ist schon verpackt.'] },
        { p: 'a', de: 'Aber er sagt, in der Wand gibt es keine Ausreden. Diese Ehrlichkeit gefällt mir.', ar: 'لكنّه يقول إنّه على الجدار الصخريّ لا توجد أعذار. هذا الصدق يعجبني.' },
        { p: 'b', de: 'Das verstehe ich. Ich möchte beim Sport auch meine Grenzen austesten, aber nicht mein Leben riskieren.', ar: 'أفهم ذلك. أنا أيضًا أريد في الرياضة أن أختبر حدودي، لكن ليس أن أخاطر بحياتي.', d: ['Das verstehe ich. Könnten Sie mich bitte verbinden?', 'Das verstehe ich. Mein Konto ist gesperrt.'] },
        { p: 'a', de: 'Welche Eigenschaften braucht man für so einen Sport?', ar: 'ما الصفات التي يحتاجها المرء لرياضة كهذه؟' },
        { p: 'b', de: 'Man muss sehr willensstark und diszipliniert sein. Außerdem braucht man viel Ausdauer und darf nicht ängstlich sein.', ar: 'يجب أن يكون المرء قويّ الإرادة ومنضبطًا جدًّا. بالإضافة إلى ذلك يحتاج إلى قوّة تحمّل كبيرة ولا ينبغي أن يكون خائفًا.', d: ['Man muss Bammel haben und kein Land sehen.', 'Man muss den Rechnungsbetrag erstatten.'] }
      ]
    }
  ],

  fragen: [
    { stich: 'Fitness im Alltag?', q: 'Was tun Sie, um fit zu bleiben?', qa: 'ماذا تفعل لكي تبقى لائقًا؟', a: 'Ich gehe so oft wie möglich zu Fuß und nehme die Treppe statt des Aufzugs. Am Wochenende spiele ich Fußball mit Freunden. So bleibe ich in Form und kann Stress abbauen.', aa: 'أمشي بقدر ما أستطيع وأستخدم الدرج بدلًا من المصعد. في عطلة نهاية الأسبوع ألعب كرة القدم مع أصدقائي. هكذا أحافظ على لياقتي وأستطيع تخفيف التوتّر.' },
    { stich: 'Leistungssport?', q: 'Ist Leistungssport gesund?', qa: 'هل الرياضة الاحترافية صحّية؟', a: 'Nicht immer. Wer jeden Tag seine ganze Kraft aufbietet, riskiert Verletzungen. Ich finde, Sport in Maßen ist gesünder, und man sollte immer auf seinen Körper hören.', aa: 'ليس دائمًا. من يحشد كل قوّته كل يوم يخاطر بالإصابات. أرى أنّ الرياضة باعتدال أصحّ، وينبغي أن يُصغي المرء دائمًا إلى جسده.' },
    { stich: 'Geistig fit?', q: 'Wie halten Sie Ihr Gedächtnis fit?', qa: 'كيف تحافظ على ذاكرتك نشيطة؟', a: 'Ich lerne jeden Tag zehn neue deutsche Wörter. Außerdem lese ich viel und löse Rätsel. Gehirnjogging ist genauso wichtig wie Sport.', aa: 'أتعلّم كل يوم عشر كلمات ألمانية جديدة. بالإضافة إلى ذلك أقرأ كثيرًا وأحلّ الألغاز. تمارين الدماغ مهمّة مثل الرياضة تمامًا.' },
    { stich: 'Online einkaufen?', q: 'Kaufen Sie lieber im Geschäft oder im Internet?', qa: 'هل تفضّل الشراء من المحلّ أم عبر الإنترنت؟', a: 'Kleidung kaufe ich lieber im Geschäft, weil ich sie anprobieren möchte. Elektronik bestelle ich dagegen online, weil man dort schnell Preise vergleichen kann.', aa: 'الملابس أفضّل شراءها من المحلّ لأنّي أريد أن أجرّبها. أمّا الإلكترونيات فأطلبها عبر الإنترنت، لأنّ المرء يستطيع هناك مقارنة الأسعار بسرعة.' },
    { stich: 'Datensicherheit?', q: 'Wie schützen Sie Ihre Daten beim Onlineeinkauf?', qa: 'كيف تحمي بياناتك عند الشراء عبر الإنترنت؟', a: 'Ich benutze ein aktuelles Virenschutzprogramm und sichere Passwörter. Außerdem bezahle ich nur auf Webseiten mit Verschlüsselung und am liebsten auf Rechnung.', aa: 'أستخدم برنامج حماية من الفيروسات محدّثًا وكلمات سرّ آمنة. بالإضافة إلى ذلك أدفع فقط على مواقع مشفّرة ويُفضَّل عندي الدفع بالفاتورة.' },
    { stich: 'Telefonieren?', q: 'Telefonieren Sie gern auf Deutsch?', qa: 'هل تحبّ إجراء المكالمات بالألمانية؟', a: 'Ehrlich gesagt bin ich dabei oft nervös, weil ich die Person nicht sehe. Deshalb schreibe ich mir vorher wichtige Fragen und Redemittel auf.', aa: 'بصراحة أكون متوتّرًا غالبًا، لأنّي لا أرى الشخص. لذلك أكتب لنفسي قبلها الأسئلة والتعبيرات المهمّة.' },
    { stich: 'Gute Kollegen?', q: 'Was macht einen guten Kollegen aus?', qa: 'ما الذي يجعل الزميل جيدًا؟', a: 'Für mich sind Hilfsbereitschaft, Humor und Kritikfähigkeit am wichtigsten. Ein guter Kollege bringt anderen Respekt entgegen und redet nicht schlecht über sie.', aa: 'بالنسبة لي الاستعداد للمساعدة وروح الدعابة والقدرة على تقبّل النقد هي الأهمّ. الزميل الجيد يُظهر الاحترام للآخرين ولا يتكلّم عنهم بالسوء.' },
    { stich: 'Arbeitsklima?', q: 'Was kann jeder selbst für ein gutes Arbeitsklima tun?', qa: 'ماذا يستطيع كل واحد أن يفعل بنفسه من أجل جوّ عمل جيد؟', a: 'Man kann morgens freundlich grüßen, sich für Hilfe bedanken und die Leistungen anderer würdigen. Freundlichkeit kann man nicht befehlen, aber man kann selbst Vorbild sein.', aa: 'يستطيع المرء أن يحيّي بلطف في الصباح ويشكر على المساعدة ويقدّر أداء الآخرين. اللطف لا يُفرض بالأمر، لكن يستطيع المرء أن يكون هو نفسه قدوة.' },
    { stich: 'E-Mail oder Gespräch?', q: 'Wie klären Sie Probleme mit Kollegen?', qa: 'كيف تحلّ المشاكل مع الزملاء؟', a: 'Ich gebe persönlichen Gesprächen den Vorzug, denn E-Mails werden oft falsch verstanden. Im Gespräch kann man Missverständnisse sofort klären.', aa: 'أفضّل الأحاديث الشخصية، لأنّ الرسائل الإلكترونية كثيرًا ما تُفهم خطأ. في الحديث يستطيع المرء أن يوضّح سوء الفهم فورًا.' },
    { stich: 'Prüfungsvorbereitung?', q: 'Wie bereiten Sie sich auf eine Prüfung vor?', qa: 'كيف تستعدّ لامتحان؟', a: 'Zuerst verschaffe ich mir einen Überblick über den Stoff. Dann teile ich mir die Zeit ein und mache einen realistischen Plan mit Pausen. In den letzten Tagen wiederhole ich nur noch.', aa: 'أوّلًا أكوّن نظرة عامّة على المادّة. ثم أنظّم وقتي وأضع خطّة واقعية مع استراحات. في الأيام الأخيرة أراجع فقط.' },
    { stich: 'Prüfungsangst?', q: 'Haben Sie Prüfungsangst? Was tun Sie dagegen?', qa: 'هل عندك رهبة امتحان؟ ماذا تفعل ضدّها؟', a: 'Ja, vor mündlichen Prüfungen habe ich ein bisschen Bammel. Dagegen hilft mir, viel mit anderen zu üben. Außerdem sage ich mir: Auch wenn es nicht klappt, geht die Welt nicht unter.', aa: 'نعم، أخاف قليلًا من الامتحانات الشفهية. يساعدني ضدّ ذلك أن أتدرّب كثيرًا مع الآخرين. بالإضافة إلى ذلك أقول لنفسي: حتى لو لم ينجح الأمر فلن تنتهي الدنيا.' },
    { stich: 'Prüfungen in Ägypten?', q: 'Wie wichtig sind Prüfungen in Ihrem Heimatland?', qa: 'ما مدى أهمّية الامتحانات في بلدك الأمّ؟', a: 'In Ägypten sind Prüfungen sehr wichtig, besonders die Thanaweya Amma am Ende der Schule. Von dieser Note hängt ab, was man studieren darf. Deshalb leiden viele Schüler unter großem Druck.', aa: 'في مصر الامتحانات مهمّة جدًّا، خاصّة الثانوية العامّة في نهاية المدرسة. على هذه الدرجة يتوقّف ما يُسمح للمرء بدراسته. لذلك يعاني كثير من التلاميذ من ضغط كبير.' },
    { stich: 'Extremsport?', q: 'Was halten Sie von Extremsportarten?', qa: 'ما رأيك في الرياضات الخطرة؟', a: 'Ich bewundere, wie willensstark diese Sportler sind. Trotzdem finde ich es lebensmüde, ohne Sicherung zu klettern. Man sollte seine Grenzen austesten, aber nicht sein Leben riskieren.', aa: 'أُعجب بمدى قوّة إرادة هؤلاء الرياضيين. ومع ذلك أجد التسلّق بدون تأمين تهوّرًا. ينبغي أن يختبر المرء حدوده، لكن لا أن يخاطر بحياته.' },
    { stich: 'Ein Vorbild im Sport?', q: 'Welche Sportlerin oder welchen Sportler bewundern Sie?', qa: 'أيّ رياضية أو رياضيّ تُعجب به؟', a: 'Ich bewundere Mohamed Salah. Er kommt aus einem kleinen Dorf in Ägypten und ist sehr zielstrebig. Außerdem ist er bescheiden und hilft vielen Menschen in seinem Heimatdorf.', aa: 'أُعجب بمحمد صلاح. هو من قرية صغيرة في مصر ومثابر جدًّا نحو هدفه. بالإضافة إلى ذلك هو متواضع ويساعد كثيرًا من الناس في قريته.' },
    { stich: 'Stress?', q: 'Was machen Sie, wenn Sie viel um die Ohren haben?', qa: 'ماذا تفعل عندما تكون مشغولًا جدًّا؟', a: 'Dann schreibe ich eine Liste und mache zuerst das Wichtigste. Ich gönne mir aber trotzdem kleine Pausen, zum Beispiel einen Spaziergang, damit die Konzentration nicht nachlässt.', aa: 'حينها أكتب قائمة وأفعل الأهمّ أوّلًا. لكنّي أمنح نفسي مع ذلك استراحات صغيرة، مثلًا نزهة على الأقدام، حتى لا يضعف التركيز.' }
  ],

  sit: [
    { a: 'Ich rufe an wegen …', d: ['Ich melde mich dann noch mal. Auf Wiederhören!', 'Oh, da habe ich mich verwählt, Verzeihung.', 'Wir verbleiben also so: …'], s: 'Sie rufen bei einer Sprachschule an und sagen am Anfang, warum Sie anrufen.', sa: 'تتّصل بمدرسة لغات وتقول في البداية لماذا تتّصل.' },
    { a: 'Oh, da habe ich mich verwählt, Verzeihung.', d: ['Könnten Sie mich bitte mit Frau … verbinden?', 'Ich rufe an wegen …', 'Mich würde auch interessieren, …'], s: 'Sie wollten die Stadtbibliothek anrufen, aber es meldet sich eine Pizzeria.', sa: 'أردت الاتّصال بالمكتبة العامّة، لكن ردّ عليك مطعم بيتزا.' },
    { a: 'Könnten Sie mich bitte mit Frau … verbinden?', d: ['Könnte ich eine Nachricht für … hinterlassen?', 'Wir verbleiben also so: …', 'Es geht um Folgendes: …'], s: 'Die Zentrale meldet sich. Sie möchten mit einer bestimmten Mitarbeiterin sprechen.', sa: 'يردّ عليك السنترال. تريد أن تتحدّث مع موظّفة معيّنة.' },
    { a: 'Könnte ich eine Nachricht für … hinterlassen?', d: ['Könnten Sie mich bitte mit Frau … verbinden?', 'Oh, da habe ich mich verwählt, Verzeihung.', 'Ich rufe an wegen …'], s: 'Die Person, die Sie sprechen wollen, ist nicht da. Sie möchten, dass sie zurückruft.', sa: 'الشخص الذي تريد التحدّث معه غير موجود. تريد أن يعاود الاتّصال بك.' },
    { a: 'Ich bin mir nicht ganz sicher, ob ich Sie richtig verstanden habe.', d: ['Ich melde mich dann noch mal. Auf Wiederhören!', 'Es geht um Folgendes: …', 'Könnten Sie mir vielleicht die Durchwahl geben?'], s: 'Am Telefon nennt man Ihnen einen Preis, aber Sie haben ihn nicht genau verstanden.', sa: 'على الهاتف يُذكر لك سعر، لكنّك لم تفهمه بدقّة.' },
    { a: 'Wir verbleiben also so: …', d: ['Ich rufe an wegen …', 'Oh, da habe ich mich verwählt, Verzeihung.', 'Mich würde auch interessieren, …'], s: 'Am Ende des Telefonats möchten Sie kurz zusammenfassen, was Sie vereinbart haben.', sa: 'في نهاية المكالمة تريد أن تلخّص باختصار ما اتّفقتما عليه.' },
    { a: 'Er tut so, als ob er alles wüsste.', d: ['Er weiß alles, als ob.', 'Er tut so, als ob er alles weiß wäre.', 'Er tut, ob er alles wüsste.'], s: 'Ihr Kollege glaubt, er sei Experte für alles. In Wirklichkeit weiß er nicht viel.', sa: 'زميلك يظنّ أنّه خبير في كل شيء. في الحقيقة لا يعرف الكثير.' },
    { a: 'Davon geht die Welt nicht unter.', d: ['Ich habe richtig Bammel.', 'Ich sehe echt kein Land.', 'Ich habe viel um die Ohren.'], s: 'Ihre Freundin ist durch eine Prüfung gefallen und weint. Sie möchten sie trösten.', sa: 'صديقتك رسبت في امتحان وتبكي. تريد أن تواسيها.' },
    { a: 'Ich habe wahnsinnig viel um die Ohren.', d: ['Ich habe einen guten Riecher.', 'Davon geht die Welt nicht unter.', 'Ich bin in Form.'], s: 'Ein Freund fragt, warum Sie sich so lange nicht gemeldet haben. Sie hatten sehr viel zu tun.', sa: 'صديق يسأل لماذا لم تتّصل منذ مدّة طويلة. كان عندك شغل كثير جدًّا.' },
    { a: 'Hast du ein paar Tipps auf Lager?', d: ['Hast du Bammel?', 'Siehst du kein Land?', 'Stehen die Prüfungen an?'], s: 'Sie möchten Ihren Freund fragen, ob er gute Ratschläge für Sie hat.', sa: 'تريد أن تسأل صديقك هل عنده نصائح جيدة لك.' },
    { a: 'Das ist doch lebensmüde!', d: ['Das ist doch zielstrebig!', 'Das ist doch aufgeschlossen!', 'Das ist doch ausverkauft!'], s: 'Ein Bekannter erzählt, dass er ohne Seil auf einen hohen Felsen klettern will.', sa: 'أحد معارفك يحكي أنّه يريد أن يتسلّق صخرة عالية بدون حبل.' }
  ],

  texte: [
    {
      titel: 'Fit für die Prüfung', titelAr: 'الاستعداد للامتحان',
      text: 'Verschaffen Sie sich zuerst einen (1:Überblick) über den Stoff.\nNach 90 Minuten sollten Sie sich eine Pause (2:gönnen).\nIn der Prüfung muss man sich die Zeit gut (3:einteilen).\nWenn Sie eine Frage nicht verstehen, haken Sie (4:nach).\nAuch wenn Sie durch die Prüfung fallen, geht die Welt nicht (5:unter).',
      bank: ['einteilen', 'gönnen', 'Lager', 'nach', 'Überblick', 'unter', 'verwählt']
    },
    {
      titel: 'Gute Zusammenarbeit', titelAr: 'التعاون الجيد',
      text: 'Ein gutes (1:Arbeitsklima) ist für alle wichtig.\nEin unfreundlicher (2:Umgangston) schadet dem Team.\nBei Problemen sollte man persönlichen Gesprächen den (3:Vorzug) geben.\nMan kann nicht alles befehlen, aber man kann selbst (4:Vorbild) sein.\nMein neuer Kollege tut so, als ob er alles (5:wüsste).',
      bank: ['Arbeitsklima', 'Bammel', 'Umgangston', 'Vorbild', 'Vorzug', 'wüsste', 'Versandkosten']
    }
  ]
};
