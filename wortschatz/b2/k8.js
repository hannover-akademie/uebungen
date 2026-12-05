/* Wortschatztrainer – Aspekte neu B2, Kapitel 8 „Das macht(e) Geschichte“
   Quellen: Kursbuch S. 120–135 (Auftakt, Module 1–4, Porträt Angela Merkel, Grammatik-Rückschau, Film „Ein Traum wird wahr“)
   + Arbeitsbuch S. 105–106 (Wortschatz).
   B2-Schwerpunkt: Nomen/Verben/Adjektive mit festen Präpositionen, Nomen-Verb-Verbindungen (in eine Rolle schlüpfen,
   die Erinnerung wachhalten, kurz vor dem Zusammenbruch stehen, keinen anderen Ausweg sehen), indirekte Rede mit Konjunktiv I,
   Redemittel: Präsentation einleiten, historische Daten nennen, über vergangene Zeiten berichten, ein Ereignis kommentieren. */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['b2-8'] = {
  kurs: 'b2', k: 8, titel: 'Das macht(e) Geschichte', quelle: 'Kursbuch S. 120–135 · Arbeitsbuch S. 105–106 (Wortschatz)',
  gruppen: [
    { de: 'Zeit, Politik und Gesellschaft', ar: 'الزمن والسياسة والمجتمع' },
    { de: 'Zurück ins Mittelalter', ar: 'العودة إلى العصور الوسطى' },
    { de: 'Nomen, Verben und Adjektive mit Präpositionen', ar: 'أسماء وأفعال وصفات مع حروف جرّ ثابتة' },
    { de: 'Ein Tag in der Geschichte', ar: 'يوم في التاريخ' },
    { de: 'Irrtümer der Geschichte und indirekte Rede', ar: 'أخطاء شائعة في التاريخ والكلام غير المباشر' },
    { de: 'Die Teilung Deutschlands und der Mauerfall', ar: 'تقسيم ألمانيا وسقوط الجدار' },
    { de: 'Redemittel: Präsentation und historische Daten', ar: 'تعبيرات: العرض التقديميّ والتواريخ' },
    { de: 'Redemittel: über Vergangenes berichten und kommentieren', ar: 'تعبيرات: الإخبار عن الماضي والتعليق عليه' }
  ],
  w: [
    // 0 Zeit, Politik und Gesellschaft
    { g: 0, t: 'n', de: 'der Zeitpunkt', pl: 'die Zeitpunkte', ar: 'التوقيت (اللحظة الزمنية)', s: 'Zu diesem {Zeitpunkt} dachte keiner an den Fall der Mauer.', sa: 'في ذلك الوقت لم يفكّر أحد في سقوط الجدار.' },
    { g: 0, t: 'n', de: 'der Zeitraum', pl: 'die Zeiträume', ar: 'الفترة الزمنية', s: 'Das Eis schmilzt in einem kürzeren {Zeitraum} als angenommen.', sa: 'الجليد يذوب في فترة زمنية أقصر ممّا كان متوقّعًا.' },
    { g: 0, t: 'w', de: 'ein Ultimatum verstreichen lassen', ar: 'يترك المهلة النهائية تمرّ', s: 'Wenn sie das {Ultimatum} verstreichen lassen, gibt es Konflikte.', sa: 'إذا تركوا المهلة النهائية تمرّ ستكون هناك خلافات.' },
    { g: 0, t: 'w', de: 'einen Vertrag unterzeichnen', ar: 'يوقّع معاهدة (عقدًا)', s: 'Die Staatschefs haben gestern den {Vertrag} unterzeichnet.', sa: 'رؤساء الدول وقّعوا المعاهدة أمس.' },
    { g: 0, t: 'w', de: 'für seine Rechte demonstrieren', ar: 'يتظاهر من أجل حقوقه', s: 'Wir gehen auf die Straße und {demonstrieren} für unsere Rechte.', sa: 'ننزل إلى الشارع ونتظاهر من أجل حقوقنا.' },
    { g: 0, t: 'w', de: 'aus Protest die Arbeit niederlegen', f: '= streiken', ar: 'يتوقّف عن العمل (يُضرب)', s: 'Von 8 bis 12 Uhr legen die Angestellten die {Arbeit} nieder.', sa: 'من الثامنة حتى الثانية عشرة يتوقّف الموظّفون عن العمل.' },
    { g: 0, t: 'v', de: 'debattieren', f: 'debattierte, hat debattiert', ar: 'يتناقش (يتجادل رسميًّا)', s: 'Im Bundestag {debattieren} die Politiker oft stundenlang.', sa: 'في البرلمان الألمانيّ يتناقش السياسيون كثيرًا لساعات.', konj: { ich: 'debattiere', du: 'debattierst', er: 'debattiert', Sie: 'debattieren' } },
    { g: 0, t: 'n', de: 'die Koalition', pl: 'die Koalitionen', ar: 'الائتلاف (التحالف الحكوميّ)', s: 'Die SPD bildete mit den Grünen eine {Koalition}.', sa: 'شكّل الحزب الاشتراكيّ الديمقراطيّ ائتلافًا مع الخضر.' },
    { g: 0, t: 'n', de: 'die Opposition', pl: 'die Oppositionen', ar: 'المعارضة', s: 'Die {Opposition} kritisiert die Pläne der Regierung.', sa: 'المعارضة تنتقد خطط الحكومة.' },
    { g: 0, t: 'n', de: 'der Abgeordnete', pl: 'die Abgeordneten', f: 'die Abgeordnete · ein Abgeordneter', ar: 'النائب (عضو البرلمان)', s: 'Die {Abgeordneten} stimmen heute über das Gesetz ab.', sa: 'النوّاب يصوّتون اليوم على القانون.' },
    { g: 0, t: 'n', de: 'der Aufschwung', pl: 'die Aufschwünge', ar: 'الانتعاش (الاقتصاديّ)', s: 'Nach der Krise kam ein wirtschaftlicher {Aufschwung}.', sa: 'بعد الأزمة جاء انتعاش اقتصاديّ.' },
    { g: 0, t: 'w', de: 'die absolute Mehrheit erreichen', ar: 'يحصل على الأغلبية المطلقة', s: 'Merkel erreichte 2005 keine absolute {Mehrheit}.', sa: 'لم تحصل ميركل عام 2005 على أغلبية مطلقة.' },
    { g: 0, t: 'w', de: 'in seinem Amt bestätigt werden', ar: 'يُعاد انتخابه (يُثبَّت في منصبه)', s: '2009 und 2013 wurde sie in ihrem {Amt} bestätigt.', sa: 'عامَي 2009 و2013 أُعيد انتخابها في منصبها.' },

    // 1 Zurück ins Mittelalter
    { g: 1, t: 'n', de: 'das Mittelalter', f: 'nur Singular · mittelalterlich', ar: 'العصور الوسطى', s: 'Das {Mittelalter} dauerte vom 6. bis zum 15. Jahrhundert.', sa: 'العصور الوسطى امتدّت من القرن السادس حتى القرن الخامس عشر.' },
    { g: 1, t: 'n', de: 'der Ritter', pl: 'die Ritter', ar: 'الفارس', s: 'Die {Ritter} trafen sich regelmäßig auf Turnieren.', sa: 'كان الفرسان يلتقون بانتظام في المبارزات.' },
    { g: 1, t: 'n', de: 'die Burg', pl: 'die Burgen', ar: 'القلعة', s: 'Die Schulklasse macht eine Themen-Tour auf eine {Burg}.', sa: 'الفصل الدراسيّ يقوم بجولة موضوعية في قلعة.' },
    { g: 1, t: 'n', de: 'das Turnier', pl: 'die Turniere', ar: 'المبارزة (البطولة)', s: 'Auf dem {Turnier} kämpften die Ritter in schweren Rüstungen.', sa: 'في المبارزة تقاتل الفرسان في دروع ثقيلة.' },
    { g: 1, t: 'n', de: 'die Magd', pl: 'die Mägde', f: 'männlich: der Knecht', ar: 'الخادمة (في المزرعة قديمًا)', s: 'Im Mittelalter arbeitete die {Magd} auf dem Bauernhof.', sa: 'في العصور الوسطى كانت الخادمة تعمل في المزرعة.' },
    { g: 1, t: 'w', de: 'in eine andere Rolle schlüpfen', ar: 'يتقمّص دورًا آخر', s: 'Viele möchten für kurze Zeit in eine andere {Rolle} schlüpfen.', sa: 'كثيرون يريدون أن يتقمّصوا دورًا آخر لفترة قصيرة.' },
    { g: 1, t: 'w', de: 'Erinnerungen wachhalten', ar: 'يُبقي الذكرى حيّة', s: 'Romane und Filme halten die {Erinnerung} an diese Epoche wach.', sa: 'الروايات والأفلام تُبقي ذكرى هذا العصر حيّة.' },
    { g: 1, t: 'w', de: 'den Reiz ausmachen', ar: 'يكون سرّ الجاذبية', s: 'Der Gegensatz zu unserer Zeit macht den {Reiz} aus.', sa: 'التناقض مع عصرنا هو سرّ الجاذبية.' },
    { g: 1, t: 'w', de: 'großes Ansehen haben', ar: 'يتمتّع بمكانة كبيرة', s: 'Ein Handwerker hatte im Mittelalter großes {Ansehen}.', sa: 'كان الحرفيّ يتمتّع بمكانة كبيرة في العصور الوسطى.' },
    { g: 1, t: 'w', de: 'ohne Blut zu vergießen', ar: 'دون إراقة دماء', s: 'Wer möchte nicht einmal Krieger sein, ohne {Blut} zu vergießen?', sa: 'من لا يريد أن يكون محاربًا مرّة دون إراقة دماء؟' },
    { g: 1, t: 'w', de: 'klar definiert sein', ar: 'يكون محدّدًا بوضوح', s: 'Die Rollen der Menschen waren damals klar {definiert}.', sa: 'أدوار الناس كانت محدّدة بوضوح آنذاك.' },
    { g: 1, t: 'n', de: 'die Epoche', pl: 'die Epochen', ar: 'الحقبة (العصر)', s: 'Welche {Epoche} würden Sie gern besuchen?', sa: 'أيّ حقبة كنت تحبّ أن تزورها؟' },

    // 2 Nomen, Verben, Adjektive mit Präpositionen
    { g: 2, t: 'n', de: 'die Teilnahme', f: 'nur Singular · an + D. · teilnehmen an', ar: 'المشاركة في', s: 'Die Schüler freuen sich auf ihre {Teilnahme} an der Tour.', sa: 'التلاميذ يتطلّعون إلى مشاركتهم في الجولة.' },
    { g: 2, t: 'n', de: 'die Begeisterung', f: 'nur Singular · für + A. · sich begeistern für · begeistert sein von', ar: 'الحماس لـ', s: 'Seine {Begeisterung} für Geschichte ist ansteckend.', sa: 'حماسه للتاريخ معدٍ.' },
    { g: 2, t: 'n', de: 'das Interesse', pl: 'die Interessen', f: 'an + D. · sich interessieren für', ar: 'الاهتمام بـ', s: 'Das {Interesse} an dieser Zeit ist dennoch groß.', sa: 'الاهتمام بهذا العصر كبير مع ذلك.' },
    { g: 2, t: 'w', de: 'neugierig auf + A.', f: 'die Neugier auf', ar: 'فضوليّ تجاه (متشوّق لـ)', s: 'Diese Vorstellung macht die Leute {neugierig} auf die damalige Zeit.', sa: 'هذا التصوّر يجعل الناس متشوّقين لذلك العصر.' },
    { g: 2, t: 'w', de: 'abhängig von + D.', f: 'abhängen von · die Abhängigkeit von', ar: 'معتمد على (متوقّف على)', s: 'Die Rolle war vom Beruf und vom Stand {abhängig}.', sa: 'الدور كان متوقّفًا على المهنة والطبقة الاجتماعية.' },
    { g: 2, t: 'w', de: 'besorgt um + A.', f: 'sich sorgen um · die Sorge um', ar: 'قلق على', s: 'Die Eltern sind {besorgt} um die Zukunft ihrer Kinder.', sa: 'الآباء قلقون على مستقبل أطفالهم.' },
    { g: 2, t: 'w', de: 'sich wundern über + A.', ar: 'يتعجّب من', s: 'Andere {wundern} sich über das neue Interesse für Geschichte.', sa: 'آخرون يتعجّبون من الاهتمام الجديد بالتاريخ.' },
    { g: 2, t: 'n', de: 'die Angst', pl: 'die Ängste', f: 'vor + D. · sich ängstigen vor', ar: 'الخوف من', s: 'Die Menschen lebten in {Angst} vor Krankheit und Tod.', sa: 'كان الناس يعيشون في خوف من المرض والموت.' },
    { g: 2, t: 'w', de: 'eifersüchtig auf + A.', f: 'die Eifersucht auf', ar: 'غيور من', s: 'Mein kleiner Bruder ist {eifersüchtig} auf das Baby.', sa: 'أخي الصغير غيور من الرضيع.' },
    { g: 2, t: 'w', de: 'verwandt mit + D.', f: 'die Verwandtschaft mit', ar: 'قريب (بالنسب) لـ', s: 'Bist du mit ihm {verwandt}?', sa: 'هل أنت قريب له؟' },
    { g: 2, t: 'w', de: 'Worauf bist du stolz?', f: 'stolz auf + A. · Frage nach Sachen: wo(r) + Präposition', ar: 'بماذا تفخر؟', s: '{Worauf} bist du besonders stolz?', sa: 'بماذا تفخر بشكل خاصّ؟' },

    // 3 Ein Tag in der Geschichte
    { g: 3, t: 'w', de: 'jemanden mit einem Orden auszeichnen', ar: 'يكرّم شخصًا بوسام', s: 'Die Königin hat die Beatles mit einem {Orden} ausgezeichnet.', sa: 'الملكة كرّمت فرقة البيتلز بوسام.' },
    { g: 3, t: 'w', de: 'sich von etwas distanzieren', ar: 'ينأى بنفسه عن شيء', s: 'Mit dieser Aktion wollte er sich vom Krieg {distanzieren}.', sa: 'بهذا التصرّف أراد أن ينأى بنفسه عن الحرب.' },
    { g: 3, t: 'w', de: 'jemanden aus dem Amt entlassen', ar: 'يُعفي شخصًا من منصبه', s: 'Am 26. Oktober 1998 wurde Helmut Kohl aus seinem {Amt} entlassen.', sa: 'في 26 أكتوبر 1998 أُعفي هيلموت كول من منصبه.' },
    { g: 3, t: 'n', de: 'der Machtwechsel', pl: 'die Machtwechsel', ar: 'انتقال السلطة', s: 'Nach 16 Jahren gab es einen {Machtwechsel} in Deutschland.', sa: 'بعد 16 عامًا حدث انتقال للسلطة في ألمانيا.' },
    { g: 3, t: 'n', de: 'der Durchbruch', pl: 'die Durchbrüche', ar: 'الاختراق (الإنجاز الكبير)', s: 'Das Telefon war ein {Durchbruch} in der Kommunikation.', sa: 'كان الهاتف إنجازًا كبيرًا في مجال الاتّصالات.' },
    { g: 3, t: 'w', de: 'eine Gründung initiieren', ar: 'يبادر بالتأسيس', s: 'Henri Dunant {initiierte} die Gründung einer Hilfsorganisation.', sa: 'بادر هنري دونان بتأسيس منظّمة إغاثة.' },
    { g: 3, t: 'n', de: 'der Nationalfeiertag', pl: 'die Nationalfeiertage', ar: 'العيد الوطنيّ', s: 'Der 26. Oktober ist der {Nationalfeiertag} Österreichs.', sa: 'السادس والعشرون من أكتوبر هو العيد الوطنيّ للنمسا.' },
    { g: 3, t: 'n', de: 'die Neutralität', f: 'nur Singular · neutral', ar: 'الحياد', s: 'Ein Gesetz garantiert die {Neutralität} Österreichs.', sa: 'قانون يضمن حياد النمسا.' },
    { g: 3, t: 'w', de: 'sich auf Behinderungen einstellen', ar: 'يستعدّ لعرقلة (تأخيرات)', s: 'Die Reisenden müssen sich auf {Behinderungen} einstellen.', sa: 'المسافرون يجب أن يستعدّوا لتأخيرات.' },

    // 4 Irrtümer der Geschichte
    { g: 4, t: 'n', de: 'der Irrtum', pl: 'die Irrtümer', f: 'sich irren', ar: 'الخطأ (الاعتقاد الخاطئ)', s: 'Wer genauer hinsieht, entdeckt viele {Irrtümer}.', sa: 'من ينظر بدقّة أكبر يكتشف أخطاء كثيرة.' },
    { g: 4, t: 'w', de: 'Weit gefehlt!', f: '= Das ist ganz falsch.', ar: 'بعيد كل البعد عن الصواب!', s: 'Wolfgang Amadeus? Weit {gefehlt}!', sa: 'فولفغانغ أماديوس؟ بعيد كل البعد عن الصواب!' },
    { g: 4, t: 'w', de: 'auf den Namen … getauft werden', ar: 'يُعمَّد باسم …', s: 'Mozart wurde auf den {Namen} Johannes Chrysostomus Wolfgangus Theophilus getauft.', sa: 'عُمّد موتسارت باسم يوهانس خريسوستوموس فولفغانغوس ثيوفيلوس.' },
    { g: 4, t: 'v', de: 'sich durchsetzen', f: 'setzte sich durch, hat sich durchgesetzt', ar: 'يفرض نفسه (ينتشر ويسود)', s: 'Der Name Amadeus hat sich erst im 20. Jahrhundert {durchgesetzt}.', sa: 'اسم أماديوس لم يسُد إلّا في القرن العشرين.', konj: { ich: 'setze durch', du: 'setzt durch', er: 'setzt durch', Sie: 'setzen durch' } },
    { g: 4, t: 'w', de: 'fest der Überzeugung sein, dass …', ar: 'يكون مقتنعًا بأنّ …', s: 'Die meisten sind der {Überzeugung}, dass man mit 40 alt war.', sa: 'معظم الناس مقتنعون بأنّ المرء كان عجوزًا في سنّ الأربعين.' },
    { g: 4, t: 'n', de: 'die Lebenserwartung', f: 'nur Singular', ar: 'متوسّط العمر المتوقّع', s: 'Die {Lebenserwartung} im Mittelalter betrug ca. 35 Jahre.', sa: 'متوسّط العمر المتوقّع في العصور الوسطى كان نحو 35 عامًا.' },
    { g: 4, t: 'n', de: 'die Säuglingssterblichkeit', f: 'nur Singular', ar: 'وفيات الرضّع', s: 'Damals war die {Säuglingssterblichkeit} viel höher.', sa: 'آنذاك كانت وفيات الرضّع أعلى بكثير.' },
    { g: 4, t: 'w', de: 'Ein genauer Blick lohnt sich.', ar: 'النظرة الدقيقة تستحقّ العناء.', s: 'Ein genauer Blick in die Geschichte {lohnt} sich.', sa: 'النظرة الدقيقة في التاريخ تستحقّ العناء.' },
    { g: 4, t: 'w', de: 'Er sagt, das wisse doch jedes Kind.', f: 'Konjunktiv I: er wisse, er habe, er sei', ar: 'يقول إنّ كل طفل يعرف ذلك.', s: 'Er sagt, das {wisse} doch jedes Kind.', sa: 'يقول إنّ كل طفل يعرف ذلك.' },
    { g: 4, t: 'w', de: 'Man liest, Gutenberg habe den Buchdruck erfunden.', f: 'Konjunktiv I Vergangenheit: habe/sei + Partizip II', ar: 'يقرأ المرء أنّ غوتنبرغ اخترع الطباعة.', s: 'In Schulbüchern liest man, Gutenberg {habe} den Buchdruck erfunden.', sa: 'في الكتب المدرسية يقرأ المرء أنّ غوتنبرغ اخترع الطباعة.' },
    { g: 4, t: 'w', de: 'Das gibt’s doch gar nicht!', sg: 'ueberr', ar: 'غير معقول!' },
    { g: 4, t: 'w', de: 'Das ist ja ein Ding!', sg: 'ueberr', ar: 'يا له من أمر!' },
    { g: 4, t: 'w', de: 'Das hätte ich nicht gedacht!', sg: 'ueberr', ar: 'ما كنت لأظنّ ذلك!' },

    // 5 Teilung Deutschlands
    { g: 5, t: 'n', de: 'die Besatzungszone', pl: 'die Besatzungszonen', ar: 'منطقة الاحتلال', s: 'Nach 1945 wurde Deutschland in vier {Besatzungszonen} geteilt.', sa: 'بعد 1945 قُسّمت ألمانيا إلى أربع مناطق احتلال.' },
    { g: 5, t: 'n', de: 'die Teilung', pl: 'die Teilungen', f: 'teilen', ar: 'التقسيم', s: 'Die {Teilung} Deutschlands dauerte von 1949 bis 1990.', sa: 'تقسيم ألمانيا استمرّ من 1949 حتى 1990.' },
    { g: 5, t: 'w', de: 'kurz vor dem Zusammenbruch stehen', ar: 'يكون على وشك الانهيار', s: '1960 stand die DDR kurz vor dem {Zusammenbruch}.', sa: 'عام 1960 كانت ألمانيا الشرقية على وشك الانهيار.' },
    { g: 5, t: 'w', de: 'eine Mauer errichten', ar: 'يقيم (يبني) جدارًا', s: 'Am 13. August 1961 wurde eine {Mauer} errichtet.', sa: 'في 13 أغسطس 1961 أُقيم جدار.' },
    { g: 5, t: 'v', de: 'abriegeln', f: 'riegelt ab, riegelte ab, hat abgeriegelt', ar: 'يغلق بإحكام (يطوّق)', s: 'Die Absperrungen {riegelten} West-Berlin von der DDR ab.', sa: 'الحواجز طوّقت برلين الغربية وفصلتها عن ألمانيا الشرقية.', konj: { ich: 'riegle ab', du: 'riegelst ab', er: 'riegelt ab', Sie: 'riegeln ab' } },
    { g: 5, t: 'v', de: 'überwachen', f: 'überwachte, hat überwacht', ar: 'يراقب', s: 'Die Grenze wurde von Wachtürmen aus streng {überwacht}.', sa: 'كانت الحدود تُراقب بصرامة من أبراج المراقبة.', konj: { ich: 'überwache', du: 'überwachst', er: 'überwacht', Sie: 'überwachen' } },
    { g: 5, t: 'w', de: 'mit besonderer Genehmigung', ar: 'بتصريح خاصّ', s: 'DDR-Bürger durften nur mit besonderer {Genehmigung} in den Westen reisen.', sa: 'لم يكن يُسمح لمواطني ألمانيا الشرقية بالسفر إلى الغرب إلّا بتصريح خاصّ.' },
    { g: 5, t: 'w', de: 'Kontrollen über sich ergehen lassen', ar: 'يخضع للتفتيش (مضطرًّا)', s: 'Man musste strenge {Kontrollen} über sich ergehen lassen.', sa: 'كان على المرء أن يخضع لتفتيش صارم.' },
    { g: 5, t: 'w', de: 'auseinandergerissen werden', ar: 'يتمزّق (يتفرّق قسرًا)', s: 'Viele Familien wurden durch die Mauer {auseinandergerissen}.', sa: 'عائلات كثيرة تفرّقت قسرًا بسبب الجدار.' },
    { g: 5, t: 'n', de: 'die Massenflucht', f: 'nur Singular', ar: 'الهروب الجماعيّ', s: 'Die Öffnung der Grenze in Ungarn führte zu einer {Massenflucht}.', sa: 'فتح الحدود في المجر أدّى إلى هروب جماعيّ.' },
    { g: 5, t: 'w', de: 'keinen anderen Ausweg sehen', ar: 'لا يرى مخرجًا آخر', s: 'Die Führung sah keinen anderen {Ausweg}, als die Grenzen zu öffnen.', sa: 'لم ترَ القيادة مخرجًا آخر سوى فتح الحدود.' },
    { g: 5, t: 'w', de: 'die friedliche Revolution', ar: 'الثورة السلمية', s: 'Im Oktober 1989 begann die friedliche {Revolution}.', sa: 'في أكتوبر 1989 بدأت الثورة السلمية.' },
    { g: 5, t: 'n', de: 'die Wiedervereinigung', f: 'nur Singular', ar: 'إعادة التوحيد', s: 'Am 3. Oktober 1990 kam es zur {Wiedervereinigung}.', sa: 'في 3 أكتوبر 1990 تمّت إعادة التوحيد.' },
    { g: 5, t: 'n', de: 'der Zeitzeuge', pl: 'die Zeitzeugen', f: 'die Zeitzeugin', ar: 'شاهد العصر (من عاصر الحدث)', s: 'Vier {Zeitzeugen} erzählen, wie sie den Mauerfall erlebt haben.', sa: 'أربعة شهود عصر يحكون كيف عاشوا سقوط الجدار.' },
    { g: 5, t: 'x', de: 'tief bewegt', ar: 'متأثّر جدًّا', s: 'Wir waren so tief {bewegt}, dass wir nicht schlafen konnten.', sa: 'كنّا متأثّرين جدًّا لدرجة أنّنا لم نستطع النوم.' },

    // 6 Redemittel Präsentation und Daten (KB S. 128)
    { g: 6, t: 'w', de: 'Ich werde von … berichten.', sg: 'einleit', ar: 'سأحكي عن …' },
    { g: 6, t: 'w', de: 'Ich habe … ausgesucht, weil …', sg: 'einleit', ar: 'اخترت … لأنّ …' },
    { g: 6, t: 'w', de: 'Eigentlich finde ich das Thema Geschichte nicht so interessant, aber …', sg: 'einleit', ar: 'في الحقيقة لا أجد موضوع التاريخ مثيرًا جدًّا للاهتمام، لكن …' },
    { g: 6, t: 'w', de: 'Vor 50 Jahren …', sg: 'daten', ar: 'قبل 50 عامًا …' },
    { g: 6, t: 'w', de: 'Zwei Jahre später …', sg: 'daten', ar: 'بعد ذلك بعامين …' },
    { g: 6, t: 'w', de: 'Das erste Ereignis passierte …', sg: 'daten', ar: 'الحدث الأوّل وقع …' },

    // 7 Redemittel berichten und kommentieren (KB S. 134)
    { g: 7, t: 'w', de: 'Damals war es so, dass …', sg: 'damals', ar: 'آنذاك كان الأمر هكذا: …' },
    { g: 7, t: 'w', de: 'Anders als heute …', sg: 'damals', ar: 'على عكس اليوم …' },
    { g: 7, t: 'w', de: 'Wenn man früher … wollte, musste man …', sg: 'damals', ar: 'إذا أراد المرء في الماضي أن …، كان عليه أن …' },
    { g: 7, t: 'w', de: 'Es begann damit, dass …', sg: 'ereignis', ar: 'بدأ الأمر بأنّ …' },
    { g: 7, t: 'w', de: 'Die Ereignisse führten dazu, dass …', sg: 'ereignis', ar: 'الأحداث أدّت إلى أنّ …' },
    { g: 7, t: 'w', de: 'Dank … kam es nicht zu …', sg: 'ereignis', ar: 'بفضل … لم يحدث …' },
    { g: 7, t: 'w', de: 'Meines Erachtens war besonders erstaunlich, dass …', sg: 'komment', ar: 'في رأيي كان من المدهش بشكل خاصّ أنّ …' },
    { g: 7, t: 'w', de: 'Die Ereignisse zeigen, wie …', sg: 'komment', ar: 'الأحداث تُظهر كيف …' },
    { g: 7, t: 'w', de: 'Für mich persönlich hat … besondere Bedeutung, denn …', sg: 'komment', ar: 'بالنسبة لي شخصيًّا لـ … أهمّية خاصّة، لأنّ …' }
  ],

  dialog: [
    { k: 'zeit', q: 'In welche Epoche würdest du gern reisen?', qa: 'إلى أيّ حقبة كنت تحبّ أن تسافر؟', r: 'Ins alte Ägypten! Ich bin neugierig auf das Leben der Pharaonen.', ra: 'إلى مصر القديمة! أنا متشوّق لمعرفة حياة الفراعنة.' },
    { k: 'zeit', q: 'Warum ist das Mittelalter heute so beliebt?', qa: 'لماذا العصور الوسطى محبوبة اليوم هكذا؟', r: 'Der Gegensatz zu unserer Zeit macht den Reiz aus. Viele möchten für kurze Zeit in eine andere Rolle schlüpfen.', ra: 'التناقض مع عصرنا هو سرّ الجاذبية. كثيرون يريدون أن يتقمّصوا دورًا آخر لفترة قصيرة.' },
    { k: 'zeit', q: 'Wie war das Leben im Mittelalter?', qa: 'كيف كانت الحياة في العصور الوسطى؟', r: 'Hart. Die Menschen lebten in Angst vor Krankheit und Tod. Aber die Rollen waren klar definiert.', ra: 'صعبة. كان الناس يعيشون في خوف من المرض والموت. لكنّ الأدوار كانت محدّدة بوضوح.' },
    { k: 'praep', q: 'Worauf freust du dich am meisten?', qa: 'إلامَ تتطلّع أكثر شيء؟', r: 'Auf die Teilnahme am Mittelalterfest. Ich bin schon sehr neugierig darauf.', ra: 'إلى المشاركة في مهرجان العصور الوسطى. أنا متشوّق جدًّا لذلك بالفعل.' },
    { k: 'praep', q: 'Wofür interessierst du dich besonders?', qa: 'بماذا تهتمّ بشكل خاصّ؟', r: 'Für Geschichte. Mein Interesse an alten Kulturen ist sehr groß.', ra: 'بالتاريخ. اهتمامي بالحضارات القديمة كبير جدًّا.' },
    { k: 'praep', q: 'Bist du stolz auf deine Leistung?', qa: 'هل أنت فخور بإنجازك؟', r: 'Ja, ich bin sehr stolz darauf. Ich habe die Prüfung mit „sehr gut“ bestanden.', ra: 'نعم، أنا فخور جدًّا به. نجحت في الامتحان بتقدير «ممتاز».' },
    { k: 'tag', q: 'Was ist am 26. Oktober 1998 passiert?', qa: 'ماذا حدث في 26 أكتوبر 1998؟', r: 'Helmut Kohl wurde aus seinem Amt entlassen. Es gab einen Machtwechsel.', ra: 'أُعفي هيلموت كول من منصبه. حدث انتقال للسلطة.' },
    { k: 'tag', q: 'Warum hat John Lennon seinen Orden zurückgegeben?', qa: 'لماذا أعاد جون لينون وسامه؟', r: 'Er wollte sich vom Krieg in Biafra distanzieren.', ra: 'أراد أن ينأى بنفسه عن الحرب في بيافرا.' },
    { k: 'tag', q: 'Welcher Tag ist in Ägypten ein Nationalfeiertag?', qa: 'أيّ يوم هو عيد وطنيّ في مصر؟', r: 'Zum Beispiel der 23. Juli, der Tag der Revolution von 1952, und der 6. Oktober.', ra: 'مثلًا 23 يوليو، يوم ثورة 1952، و6 أكتوبر.' },
    { k: 'irrtum', q: 'Hat Gutenberg den Buchdruck erfunden?', qa: 'هل اخترع غوتنبرغ الطباعة؟', r: 'Weit gefehlt! In China kannte man den Buchdruck schon lange vorher.', ra: 'بعيد كل البعد عن الصواب! في الصين كانت الطباعة معروفة قبل ذلك بوقت طويل.' },
    { k: 'irrtum', q: 'Das erste Kaffeehaus Europas stand in Venedig, nicht in Wien.', qa: 'أوّل مقهى في أوروبا كان في البندقية، وليس في فيينا.', r: 'Das gibt’s doch gar nicht! Das hätte ich nicht gedacht.', ra: 'غير معقول! ما كنت لأظنّ ذلك.' },
    { k: 'irrtum', q: 'Was sagt der Text über die Lebenserwartung?', qa: 'ماذا يقول النصّ عن متوسّط العمر المتوقّع؟', r: 'Der Text sagt, die Lebenserwartung sei niedrig gewesen, weil viele Säuglinge starben.', ra: 'يقول النصّ إنّ متوسّط العمر المتوقّع كان منخفضًا لأنّ كثيرًا من الرضّع ماتوا.' },
    { k: 'irrtum', q: 'Was hat der Lehrer gesagt?', qa: 'ماذا قال المعلّم؟', r: 'Er hat gesagt, die Prüfung finde am Montag statt und wir sollten pünktlich sein.', ra: 'قال إنّ الامتحان سيكون يوم الاثنين وإنّه يجب أن نكون في الموعد.' },
    { k: 'mauer', q: 'Warum wurde die Mauer gebaut?', qa: 'لماذا بُني الجدار؟', r: 'Weil sehr viele Menschen die DDR verließen. Die DDR stand kurz vor dem Zusammenbruch.', ra: 'لأنّ عددًا كبيرًا جدًّا من الناس كانوا يغادرون ألمانيا الشرقية. كانت ألمانيا الشرقية على وشك الانهيار.' },
    { k: 'mauer', q: 'Konnte man von Ost nach West reisen?', qa: 'هل كان يمكن السفر من الشرق إلى الغرب؟', r: 'Nur selten und mit besonderer Genehmigung. Die Grenze wurde streng überwacht.', ra: 'نادرًا فقط وبتصريح خاصّ. كانت الحدود تُراقب بصرامة.' },
    { k: 'mauer', q: 'Warum hieß die Halle am Bahnhof Friedrichstraße „Tränenpalast“?', qa: 'لماذا سُمّيت القاعة في محطّة فريدريش شتراسه «قصر الدموع»؟', r: 'Weil sich dort Familien verabschiedeten, die durch die Mauer auseinandergerissen worden waren.', ra: 'لأنّ العائلات التي فرّقها الجدار قسرًا كانت تودّع بعضها هناك.' },
    { k: 'mauer', q: 'Warum hat die DDR 1989 die Grenze geöffnet?', qa: 'لماذا فتحت ألمانيا الشرقية الحدود عام 1989؟', r: 'Es gab eine Massenflucht und Massenproteste. Die Führung sah keinen anderen Ausweg.', ra: 'كان هناك هروب جماعيّ واحتجاجات جماعية. القيادة لم ترَ مخرجًا آخر.' },
    { k: 'praes', q: 'Worüber hältst du deine Präsentation?', qa: 'عن ماذا ستقدّم عرضك؟', r: 'Ich werde vom 6. Oktober 1973 berichten. Ich habe dieses Datum ausgesucht, weil es für Ägypten sehr wichtig ist.', ra: 'سأحكي عن 6 أكتوبر 1973. اخترت هذا التاريخ لأنّه مهمّ جدًّا لمصر.' },
    { k: 'praes', q: 'Wie war das Leben früher in deinem Dorf?', qa: 'كيف كانت الحياة في قريتك في الماضي؟', r: 'Anders als heute gab es kein Internet. Wenn man telefonieren wollte, musste man zur Post gehen.', ra: 'على عكس اليوم لم يكن هناك إنترنت. إذا أراد المرء أن يتّصل بالهاتف كان عليه أن يذهب إلى مكتب البريد.' },
    { k: 'praes', q: 'Was findest du am Mauerfall besonders beeindruckend?', qa: 'ما الذي تجده مثيرًا للإعجاب بشكل خاصّ في سقوط الجدار؟', r: 'Meines Erachtens war besonders erstaunlich, dass alles friedlich geblieben ist.', ra: 'في رأيي كان من المدهش بشكل خاصّ أنّ كل شيء بقي سلميًّا.' }
  ],
  dialogThemen: {
    zeit: ['über Zeitreisen und das Mittelalter sprechen', 'الحديث عن السفر عبر الزمن والعصور الوسطى'],
    praep: ['Nomen, Verben, Adjektive mit Präpositionen', 'أسماء وأفعال وصفات مع حروف جرّ'],
    tag: ['über historische Ereignisse berichten', 'الإخبار عن أحداث تاريخية'],
    irrtum: ['Irrtümer korrigieren, indirekte Rede', 'تصحيح الأخطاء الشائعة والكلام غير المباشر'],
    mauer: ['über die Teilung Deutschlands sprechen', 'الحديث عن تقسيم ألمانيا'],
    praes: ['eine Präsentation halten und kommentieren', 'تقديم عرض والتعليق']
  },

  gespraeche: [
    {
      titel: 'Kurzpräsentation: ein wichtiger Tag', titelAr: 'عرض قصير: يوم مهمّ', a: 'Kursleiterin Frau Schulz', b: 'Sie',
      sit: 'Sie halten im Kurs eine Kurzpräsentation über einen wichtigen Tag in der Geschichte Ihres Landes. Danach stellt die Kursleiterin Fragen.', sitAr: 'تقدّم في الدورة عرضًا قصيرًا عن يوم مهمّ في تاريخ بلدك. بعدها تطرح عليك المعلّمة أسئلة.',
      zeilen: [
        { p: 'a', de: 'Bitte, Sie können anfangen.', ar: 'تفضّل، يمكنك أن تبدأ.' },
        { p: 'b', de: 'Ich werde vom 26. Juli 1956 berichten. Ich habe dieses Datum ausgesucht, weil es für die Geschichte Ägyptens sehr wichtig ist.', ar: 'سأحكي عن 26 يوليو 1956. اخترت هذا التاريخ لأنّه مهمّ جدًّا لتاريخ مصر.', d: ['Das gibt’s doch gar nicht!', 'Weit gefehlt! Ich werde nichts berichten.'] },
        { p: 'a', de: 'Was ist an diesem Tag passiert?', ar: 'ماذا حدث في هذا اليوم؟' },
        { p: 'b', de: 'An diesem Tag hat Präsident Nasser den Suezkanal verstaatlicht. Vorher gehörte er einer britisch-französischen Gesellschaft.', ar: 'في هذا اليوم أمّم الرئيس عبد الناصر قناة السويس. قبل ذلك كانت ملكًا لشركة بريطانية فرنسية.', d: ['An diesem Tag hat der Ritter ein Turnier gewonnen.', 'An diesem Tag wurde die Mauer in Berlin errichtet.'] },
        { p: 'a', de: 'Und welche Folgen hatte das?', ar: 'وما العواقب التي ترتّبت على ذلك؟' },
        { p: 'b', de: 'Die Ereignisse führten dazu, dass Großbritannien, Frankreich und Israel Ägypten angegriffen haben. Wenige Monate später mussten sie sich aber zurückziehen.', ar: 'الأحداث أدّت إلى أنّ بريطانيا وفرنسا وإسرائيل هاجمت مصر. لكن بعد بضعة أشهر اضطرّت إلى الانسحاب.', d: ['Die Ereignisse führten dazu, dass Mozart getauft wurde.', 'Die Ereignisse führten dazu, dass ich eifersüchtig bin.'] },
        { p: 'a', de: 'Warum ist dieser Tag für Sie persönlich wichtig?', ar: 'لماذا هذا اليوم مهمّ بالنسبة لك شخصيًّا؟' },
        { p: 'b', de: 'Für mich persönlich hat dieser Tag besondere Bedeutung, denn mein Großvater hat als Zeitzeuge oft davon erzählt.', ar: 'بالنسبة لي شخصيًّا لهذا اليوم أهمّية خاصّة، لأنّ جدّي كشاهد عصر حكى عنه كثيرًا.', d: ['Für mich persönlich ist das ja ein Ding!', 'Für mich persönlich ist der Aufschwung neutral.'] }
      ]
    },
    {
      titel: 'Ein Mittelalterfest', titelAr: 'مهرجان العصور الوسطى', a: 'Ihr Kollege Jens', b: 'Sie',
      sit: 'Ihr Kollege erzählt, dass er am Wochenende als Ritter zu einem Mittelalterfest geht. Sie sind neugierig.', sitAr: 'زميلك يحكي أنّه سيذهب في عطلة نهاية الأسبوع إلى مهرجان العصور الوسطى بصفته فارسًا. أنت فضوليّ.',
      zeilen: [
        { p: 'a', de: 'Am Wochenende bin ich übrigens Ritter!', ar: 'بالمناسبة، في عطلة نهاية الأسبوع سأكون فارسًا!' },
        { p: 'b', de: 'Ritter? Das ist ja ein Ding! Was machst du denn da genau?', ar: 'فارس؟ يا له من أمر! وماذا تفعل هناك بالضبط؟', d: ['Ritter? Ich werde vom Mauerfall berichten.', 'Ritter? Damals war es so, dass ich Abgeordneter bin.'] },
        { p: 'a', de: 'Wir kämpfen in echten Rüstungen. Die wiegen bis zu 30 Kilo.', ar: 'نتقاتل في دروع حقيقية. وزنها يصل إلى 30 كيلو.' },
        { p: 'b', de: 'Wow. Aber warum machst du das? Was ist für dich der Reiz daran?', ar: 'واو. لكن لماذا تفعل ذلك؟ ما الجاذبية في ذلك بالنسبة لك؟', d: ['Wow. Aber wurdest du aus dem Amt entlassen?', 'Wow. Der Text sagt, das wisse jedes Kind.'] },
        { p: 'a', de: 'Ich arbeite die ganze Woche am Computer. Da ist es toll, mal in eine ganz andere Rolle zu schlüpfen.', ar: 'أعمل طوال الأسبوع على الكمبيوتر. لذلك من الرائع أن أتقمّص دورًا مختلفًا تمامًا مرّة.' },
        { p: 'b', de: 'Das verstehe ich. Und man kann kämpfen, ohne Blut zu vergießen.', ar: 'أفهم ذلك. ويمكن للمرء أن يقاتل دون إراقة دماء.', d: ['Das verstehe ich. Die DDR stand kurz vor dem Zusammenbruch.', 'Das verstehe ich. Weit gefehlt!'] },
        { p: 'a', de: 'Genau! Komm doch mit. Du könntest Musikant sein.', ar: 'بالضبط! تعالَ معي. يمكنك أن تكون موسيقيًّا جوّالًا.' },
        { p: 'b', de: 'Ich bin wirklich neugierig darauf. Aber ich frage zuerst meine Frau, ob wir am Wochenende Zeit haben.', ar: 'أنا متشوّق لذلك حقًّا. لكن سأسأل زوجتي أوّلًا هل لدينا وقت في عطلة نهاية الأسبوع.', d: ['Ich bin eifersüchtig auf die Burg.', 'Ich sehe keinen anderen Ausweg als die Mauer.'] }
      ]
    },
    {
      titel: 'Interview mit einer Zeitzeugin', titelAr: 'مقابلة مع شاهدة عصر', a: 'Zeitzeugin Frau Koch', b: 'Sie (Schülerzeitung)',
      sit: 'Für die Schülerzeitung interviewen Sie eine ältere Dame, die den Bau und den Fall der Berliner Mauer erlebt hat.', sitAr: 'لصحيفة المدرسة تُجري مقابلة مع سيدة مسنّة عاشت بناء جدار برلين وسقوطه.',
      zeilen: [
        { p: 'b', de: 'Frau Koch, wie haben Sie den 13. August 1961 erlebt?', ar: 'سيدة كوخ، كيف عشتِ يوم 13 أغسطس 1961؟', d: ['Frau Koch, worauf sind Sie eifersüchtig?', 'Frau Koch, wurden Sie auf den Namen Mozart getauft?'] },
        { p: 'a', de: 'Es war ein Schock. Am Morgen standen plötzlich überall Absperrungen. Meine Schwester lebte im Westen – wir konnten uns nicht mehr sehen.', ar: 'كانت صدمة. في الصباح كانت هناك حواجز فجأة في كل مكان. أختي كانت تعيش في الغرب – لم نعد نستطيع أن نرى بعضنا.' },
        { p: 'b', de: 'Ihre Familie wurde also durch die Mauer auseinandergerissen. Wie haben Sie sich dann getroffen?', ar: 'إذن تفرّقت عائلتك قسرًا بسبب الجدار. كيف التقيتما بعد ذلك؟', d: ['Ihre Familie hat also die absolute Mehrheit erreicht.', 'Ihre Familie hat also ein Turnier gewonnen.'] },
        { p: 'a', de: 'Sie durfte uns nur mit Visum besuchen. Am Bahnhof Friedrichstraße mussten wir uns jedes Mal verabschieden – mit vielen Tränen.', ar: 'لم يكن يُسمح لها بزيارتنا إلّا بتأشيرة. في محطّة فريدريش شتراسه كان علينا أن نتوادع كل مرّة – بدموع كثيرة.' },
        { p: 'b', de: 'Und am 9. November 1989? Wo waren Sie da?', ar: 'وفي 9 نوفمبر 1989؟ أين كنتِ حينها؟', d: ['Und Gutenberg? Hat er den Buchdruck erfunden?', 'Und die Beatles? Haben sie den Orden zurückgegeben?'] },
        { p: 'a', de: 'Zu Hause vor dem Fernseher. Ich konnte es nicht glauben. Wir sind sofort zur Grenze gefahren.', ar: 'في البيت أمام التلفاز. لم أستطع أن أصدّق. ذهبنا فورًا إلى الحدود.' },
        { p: 'b', de: 'Was haben Sie in diesem Moment gefühlt?', ar: 'ماذا شعرتِ في تلك اللحظة؟', d: ['Was haben Sie in diesem Moment debattiert?', 'Wofür haben Sie in diesem Moment demonstriert?'] },
        { p: 'a', de: 'Ich war tief bewegt. Nach 28 Jahren konnte ich meine Schwester einfach so umarmen.', ar: 'كنت متأثّرة جدًّا. بعد 28 عامًا استطعت أن أعانق أختي هكذا ببساطة.' },
        { p: 'b', de: 'Vielen Dank, Frau Koch. Ihre Geschichte zeigt, wie wichtig Freiheit ist.', ar: 'شكرًا جزيلًا يا سيدة كوخ. قصّتك تُظهر مدى أهمّية الحرّية.', d: ['Vielen Dank. Weit gefehlt!', 'Vielen Dank. Das ist ja ein Ding!'] }
      ]
    },
    {
      titel: 'Irrtümer im Quiz', titelAr: 'أخطاء شائعة في مسابقة', a: 'Ihre Freundin Nora', b: 'Sie',
      sit: 'Sie haben ein Geschichtsquiz gemacht und sprechen mit Ihrer Freundin über die überraschenden Antworten.', sitAr: 'حللتما مسابقة تاريخ وتتحدّث مع صديقتك عن الإجابات المفاجئة.',
      zeilen: [
        { p: 'a', de: 'Wusstest du, dass Mozart gar nicht Wolfgang Amadeus hieß?', ar: 'هل كنت تعرف أنّ موتسارت لم يكن اسمه فولفغانغ أماديوس أصلًا؟' },
        { p: 'b', de: 'Das gibt’s doch gar nicht! Wie hieß er denn?', ar: 'غير معقول! وما كان اسمه إذن؟', d: ['Dank Mozart kam es nicht zur Teilung.', 'Ich werde von Mozart berichten, weil …'] },
        { p: 'a', de: 'Er wurde auf den Namen Johannes Chrysostomus Wolfgangus Theophilus getauft.', ar: 'عُمّد باسم يوهانس خريسوستوموس فولفغانغوس ثيوفيلوس.' },
        { p: 'b', de: 'Das hätte ich nicht gedacht! Und die Menschen im Mittelalter – waren die mit 40 wirklich schon alt?', ar: 'ما كنت لأظنّ ذلك! والناس في العصور الوسطى – هل كانوا حقًّا عجائز في سنّ الأربعين؟', d: ['Das hätte ich nicht gedacht! Ich bin besorgt um die Burg.', 'Das hätte ich nicht gedacht! Die Arbeit wurde niedergelegt.'] },
        { p: 'a', de: 'Nein. Im Text steht, die Lebenserwartung sei nur wegen der hohen Säuglingssterblichkeit so niedrig gewesen.', ar: 'لا. مكتوب في النصّ أنّ متوسّط العمر كان منخفضًا هكذا فقط بسبب ارتفاع وفيات الرضّع.' },
        { p: 'b', de: 'Ah, das ergibt Sinn. Ein genauer Blick in die Geschichte lohnt sich wirklich.', ar: 'آه، هذا منطقيّ. النظرة الدقيقة في التاريخ تستحقّ العناء فعلًا.', d: ['Ah, ich sehe keinen anderen Ausweg.', 'Ah, die Opposition kritisiert Mozart.'] }
      ]
    },
    {
      titel: 'Streik bei der Bahn', titelAr: 'إضراب في السكك الحديدية', a: 'Ihre Mitbewohnerin Clara', b: 'Sie',
      sit: 'Sie haben in den Nachrichten gehört, dass die Lokführer streiken. Ihre Mitbewohnerin möchte morgen mit dem Zug fahren.', sitAr: 'سمعت في الأخبار أنّ سائقي القطارات مضربون. زميلتك في السكن تريد السفر بالقطار غدًا.',
      zeilen: [
        { p: 'a', de: 'Morgen fahre ich mit dem Zug nach Hamburg.', ar: 'غدًا سأسافر بالقطار إلى هامبورغ.' },
        { p: 'b', de: 'Hast du die Nachrichten nicht gehört? Die Lokführer legen morgen die Arbeit nieder.', ar: 'ألم تسمعي الأخبار؟ سائقو القطارات سيتوقّفون عن العمل غدًا.', d: ['Hast du gehört? Die Ritter kämpfen in Rüstungen.', 'Hast du gehört? Mozart hieß gar nicht Amadeus.'] },
        { p: 'a', de: 'Oh nein! Fahren gar keine Züge?', ar: 'يا إلهي! ألن تسير أيّ قطارات؟' },
        { p: 'b', de: 'Doch, aber nicht überall. Im Radio haben sie gesagt, die Reisenden müssten sich auf Behinderungen einstellen.', ar: 'بلى، لكن ليس في كل مكان. في الراديو قالوا إنّ المسافرين يجب أن يستعدّوا لتأخيرات.', d: ['Doch, aber Gutenberg habe den Buchdruck erfunden.', 'Doch, aber die Burg ist kurz vor dem Zusammenbruch.'] },
        { p: 'a', de: 'Warum streiken die denn schon wieder?', ar: 'لماذا يُضربون مرّة أخرى؟' },
        { p: 'b', de: 'Sie demonstrieren für mehr Lohn und bessere Arbeitszeiten. Vielleicht fährst du lieber mit dem Fernbus.', ar: 'يتظاهرون من أجل أجر أعلى وساعات عمل أفضل. ربّما من الأفضل أن تسافري بالحافلة السريعة.', d: ['Sie wurden auf den Namen Lokführer getauft.', 'Sie haben sich vom Mittelalter distanziert.'] }
      ]
    }
  ],

  fragen: [
    { stich: 'Zeitreise?', q: 'In welche Zeit würden Sie gern reisen? Warum?', qa: 'إلى أيّ زمن كنت تحبّ أن تسافر؟ لماذا؟', a: 'Ich würde gern ins alte Ägypten reisen, weil ich neugierig auf den Bau der Pyramiden bin. Ich möchte sehen, wie die Menschen damals ohne moderne Maschinen so etwas schaffen konnten.', aa: 'كنت أحبّ أن أسافر إلى مصر القديمة، لأنّي متشوّق لمعرفة كيف بُنيت الأهرامات. أريد أن أرى كيف استطاع الناس آنذاك أن ينجزوا شيئًا كهذا بدون آلات حديثة.' },
    { stich: 'Mittelalter?', q: 'Könnten Sie sich vorstellen, ein Wochenende lang im Mittelalter zu leben?', qa: 'هل يمكنك أن تتخيّل أن تعيش عطلة نهاية أسبوع كاملة في العصور الوسطى؟', a: 'Für ein Wochenende vielleicht schon. Es wäre spannend, in eine andere Rolle zu schlüpfen. Aber ich würde das Internet und die warme Dusche sicher schnell vermissen.', aa: 'لعطلة نهاية أسبوع ربّما نعم. سيكون من المشوّق أن أتقمّص دورًا آخر. لكنّي سأفتقد الإنترنت والدشّ الساخن بسرعة بالتأكيد.' },
    { stich: 'Wichtiges Ereignis?', q: 'Berichten Sie kurz von einem wichtigen Ereignis aus Ihrem Land.', qa: 'احكِ باختصار عن حدث مهمّ من بلدك.', a: 'Am 6. Oktober 1973 überquerte die ägyptische Armee den Suezkanal. Für viele Ägypter ist dieser Tag bis heute ein Symbol für Stolz. Er ist ein Nationalfeiertag.', aa: 'في 6 أكتوبر 1973 عبر الجيش المصريّ قناة السويس. بالنسبة لكثير من المصريين ما زال هذا اليوم رمزًا للفخر حتى اليوم. وهو عيد وطنيّ.' },
    { stich: 'Geschichte in der Schule?', q: 'Wie haben Sie in der Schule Geschichte gelernt?', qa: 'كيف تعلّمت التاريخ في المدرسة؟', a: 'Meistens mussten wir Jahreszahlen auswendig lernen. Anders als heute gab es keine Filme oder Ausflüge. Erst später habe ich mich wirklich für Geschichte begeistert.', aa: 'غالبًا كان علينا أن نحفظ التواريخ عن ظهر قلب. على عكس اليوم لم تكن هناك أفلام أو رحلات. لم أتحمّس للتاريخ حقًّا إلّا لاحقًا.' },
    { stich: 'Worauf stolz?', q: 'Worauf sind Sie besonders stolz?', qa: 'بماذا تفخر بشكل خاصّ؟', a: 'Ich bin stolz darauf, dass ich in kurzer Zeit Deutsch gelernt habe. Außerdem bin ich stolz auf meine Familie, die mich immer unterstützt hat.', aa: 'أفخر بأنّي تعلّمت الألمانية في وقت قصير. بالإضافة إلى ذلك أفخر بعائلتي التي دعمتني دائمًا.' },
    { stich: 'Wovor Angst?', q: 'Wovor hatten Sie Angst, als Sie nach Deutschland kamen?', qa: 'ممّ كنت تخاف عندما جئت إلى ألمانيا؟', a: 'Ich hatte vor allem Angst vor der Sprache und vor der Bürokratie. Ich war auch besorgt um meine Familie in Ägypten. Heute fühle ich mich viel sicherer.', aa: 'كنت أخاف قبل كل شيء من اللغة والبيروقراطية. كنت أيضًا قلقًا على عائلتي في مصر. اليوم أشعر بأمان أكبر بكثير.' },
    { stich: 'Irrtümer?', q: 'Kennen Sie einen Irrtum, den viele Menschen glauben?', qa: 'هل تعرف خطأ يصدّقه كثير من الناس؟', a: 'Viele glauben, die Pyramiden seien von Sklaven gebaut worden. Forscher sagen aber, es seien bezahlte Arbeiter gewesen. Das hätte ich früher auch nicht gedacht.', aa: 'كثيرون يعتقدون أنّ الأهرامات بناها العبيد. لكنّ الباحثين يقولون إنّهم كانوا عمّالًا يتقاضون أجرًا. ما كنت لأظنّ ذلك في الماضي أيضًا.' },
    { stich: 'Nachrichten?', q: 'Wie informieren Sie sich über aktuelle Ereignisse?', qa: 'كيف تحصل على معلومات عن الأحداث الجارية؟', a: 'Ich höre morgens die Nachrichten im Radio und lese online Zeitung. Dabei achte ich darauf, ob der Journalist seine eigene Meinung sagt oder nur berichtet, was andere gesagt haben.', aa: 'أستمع صباحًا إلى الأخبار في الراديو وأقرأ الجريدة على الإنترنت. وأنتبه في ذلك هل يقول الصحفيّ رأيه الخاصّ أم ينقل فقط ما قاله الآخرون.' },
    { stich: 'Teilung Deutschlands?', q: 'Was wissen Sie über die Teilung Deutschlands?', qa: 'ماذا تعرف عن تقسيم ألمانيا؟', a: 'Nach dem Zweiten Weltkrieg wurde Deutschland in vier Besatzungszonen geteilt. 1949 entstanden zwei Staaten. 1961 wurde in Berlin eine Mauer errichtet, die bis 1989 stand.', aa: 'بعد الحرب العالمية الثانية قُسّمت ألمانيا إلى أربع مناطق احتلال. عام 1949 نشأت دولتان. عام 1961 أُقيم جدار في برلين ظلّ قائمًا حتى 1989.' },
    { stich: 'Mauerfall?', q: 'Was finden Sie am Mauerfall besonders beeindruckend?', qa: 'ما الذي تجده مثيرًا للإعجاب بشكل خاصّ في سقوط الجدار؟', a: 'Meines Erachtens war besonders erstaunlich, dass die Revolution friedlich war. Die Menschen haben nur demonstriert, und trotzdem ist die Mauer gefallen.', aa: 'في رأيي كان من المدهش بشكل خاصّ أنّ الثورة كانت سلمية. الناس تظاهروا فقط، ومع ذلك سقط الجدار.' },
    { stich: 'Familien getrennt?', q: 'Kennen Sie Familien, die durch Grenzen getrennt sind?', qa: 'هل تعرف عائلات فرّقتها الحدود؟', a: 'Ja, viele Familien sind heute durch Krieg und Flucht auseinandergerissen. Ein Freund von mir hat seine Eltern seit fünf Jahren nicht gesehen, weil er kein Visum bekommt.', aa: 'نعم، عائلات كثيرة اليوم فرّقتها الحرب واللجوء. صديق لي لم يرَ والديه منذ خمس سنوات لأنّه لا يحصل على تأشيرة.' },
    { stich: 'Politik in Deutschland?', q: 'Wie funktioniert die Politik in Deutschland?', qa: 'كيف تعمل السياسة في ألمانيا؟', a: 'Alle vier Jahre wird der Bundestag gewählt. Oft hat keine Partei die absolute Mehrheit, deshalb bilden mehrere Parteien eine Koalition. Die anderen Parteien sind in der Opposition.', aa: 'كل أربع سنوات يُنتخب البرلمان الألمانيّ. غالبًا لا يحصل أيّ حزب على الأغلبية المطلقة، لذلك تشكّل عدّة أحزاب ائتلافًا. الأحزاب الأخرى تكون في المعارضة.' },
    { stich: 'Streik?', q: 'Was halten Sie von Streiks?', qa: 'ما رأيك في الإضرابات؟', a: 'Ich finde, Arbeitnehmer sollten für ihre Rechte demonstrieren dürfen. Wenn aber die Bahn streikt, ist das für viele Menschen ärgerlich. Man muss sich dann auf Behinderungen einstellen.', aa: 'أرى أنّه يجب أن يُسمح للعاملين بالتظاهر من أجل حقوقهم. لكن عندما تُضرب السكك الحديدية يكون ذلك مزعجًا لكثير من الناس. حينها يجب الاستعداد للتأخيرات.' },
    { stich: 'Früher und heute?', q: 'Was war früher in Ihrem Land anders als heute?', qa: 'ما الذي كان مختلفًا في بلدك في الماضي عن اليوم؟', a: 'Damals war es so, dass die ganze Familie in einem Haus wohnte. Wenn man heiraten wollte, musste man zuerst eine Wohnung kaufen. Heute ziehen viele junge Leute in die großen Städte.', aa: 'آنذاك كانت العائلة كلّها تسكن في بيت واحد. إذا أراد المرء أن يتزوّج كان عليه أن يشتري شقّة أوّلًا. اليوم ينتقل كثير من الشباب إلى المدن الكبيرة.' },
    { stich: 'Eine Person aus der Geschichte?', q: 'Welche historische Person würden Sie gern treffen?', qa: 'أيّ شخصية تاريخية كنت تحبّ أن تقابلها؟', a: 'Ich würde gern Taha Hussein treffen. Obwohl er blind war, wurde er einer der wichtigsten Schriftsteller Ägyptens. Er hat sich dafür eingesetzt, dass alle Kinder kostenlos zur Schule gehen können.', aa: 'كنت أحبّ أن أقابل طه حسين. رغم أنّه كان كفيفًا أصبح من أهمّ كتّاب مصر. وقد ناضل من أجل أن يذهب كل الأطفال إلى المدرسة مجّانًا.' }
  ],

  sit: [
    { a: 'Ich werde von … berichten.', d: ['Die Ereignisse zeigen, wie …', 'Das gibt’s doch gar nicht!', 'Anders als heute …'], s: 'Sie beginnen Ihre Präsentation und nennen Ihr Thema.', sa: 'تبدأ عرضك وتذكر موضوعك.' },
    { a: 'Ich habe … ausgesucht, weil …', d: ['Zwei Jahre später …', 'Das ist ja ein Ding!', 'Die Ereignisse führten dazu, dass …'], s: 'Sie erklären am Anfang der Präsentation, warum Sie dieses Thema gewählt haben.', sa: 'تشرح في بداية العرض لماذا اخترت هذا الموضوع.' },
    { a: 'Zwei Jahre später …', d: ['Ich werde von … berichten.', 'Das hätte ich nicht gedacht!', 'Für mich persönlich hat … besondere Bedeutung, denn …'], s: 'Sie nennen in Ihrer Präsentation ein Ereignis, das nach dem ersten Ereignis passierte.', sa: 'تذكر في عرضك حدثًا وقع بعد الحدث الأوّل.' },
    { a: 'Damals war es so, dass …', d: ['Ich habe … ausgesucht, weil …', 'Dank … kam es nicht zu …', 'Das ist ja ein Ding!'], s: 'Sie beschreiben, wie das Leben in einer vergangenen Zeit war.', sa: 'تصف كيف كانت الحياة في زمن مضى.' },
    { a: 'Die Ereignisse führten dazu, dass …', d: ['Anders als heute …', 'Ich werde von … berichten.', 'Das gibt’s doch gar nicht!'], s: 'Sie möchten die Folgen eines historischen Ereignisses nennen.', sa: 'تريد أن تذكر عواقب حدث تاريخيّ.' },
    { a: 'Meines Erachtens war besonders erstaunlich, dass …', d: ['Es begann damit, dass …', 'Vor 50 Jahren …', 'Das erste Ereignis passierte …'], s: 'Sie kommentieren ein Ereignis und sagen, was Sie überrascht hat.', sa: 'تعلّق على حدث وتقول ما الذي فاجأك.' },
    { a: 'Das gibt’s doch gar nicht!', d: ['Weit gefehlt!', 'Ich werde von … berichten.', 'Die Ereignisse zeigen, wie …'], s: 'Ihr Freund erzählt Ihnen eine unglaubliche Neuigkeit. Sie sind sehr überrascht.', sa: 'صديقك يحكي لك خبرًا لا يُصدَّق. أنت متفاجئ جدًّا.' },
    { a: 'Weit gefehlt!', d: ['Das ist ja ein Ding!', 'Das hätte ich nicht gedacht!', 'Ich habe … ausgesucht, weil …'], s: 'Jemand behauptet etwas, das völlig falsch ist. Sie sagen ihm das deutlich.', sa: 'شخص يدّعي شيئًا خاطئًا تمامًا. تقول له ذلك بوضوح.' },
    { a: 'Er sagt, er habe keine Zeit.', d: ['Er sagt, er hat keine Zeit gehabt sei.', 'Er sagt, er habe keine Zeit hätte.', 'Er sagt, er haben keine Zeit.'], s: 'Sie geben in einem Bericht wieder, was Ihr Kollege gesagt hat: „Ich habe keine Zeit.“', sa: 'تنقل في تقرير ما قاله زميلك: «ليس لديّ وقت».' },
    { a: 'Sie interessiert sich für Geschichte.', d: ['Sie interessiert sich an Geschichte.', 'Sie interessiert sich auf Geschichte.', 'Sie interessiert sich über Geschichte.'], s: 'Sie möchten sagen, dass Ihre Schwester Geschichte spannend findet.', sa: 'تريد أن تقول إنّ أختك تجد التاريخ مشوّقًا.' },
    { a: 'Für mich persönlich hat … besondere Bedeutung, denn …', d: ['Zwei Jahre später …', 'Weit gefehlt!', 'Ich werde von … berichten.'], s: 'Am Ende Ihrer Präsentation erklären Sie, warum dieses Ereignis für Sie wichtig ist.', sa: 'في نهاية عرضك تشرح لماذا هذا الحدث مهمّ بالنسبة لك.' }
  ],

  texte: [
    {
      titel: 'Zurück ins Mittelalter', titelAr: 'العودة إلى العصور الوسطى',
      text: 'Viele Menschen möchten für kurze Zeit in eine andere (1:Rolle) schlüpfen.\nDer Gegensatz zu unserer Zeit macht den (2:Reiz) aus.\nEin Handwerker hatte damals großes (3:Ansehen).\nFilme und Romane halten die (4:Erinnerung) an diese Zeit wach.\nMan kann Krieger sein, ohne Blut zu (5:vergießen).',
      bank: ['Ansehen', 'Erinnerung', 'Mauer', 'Reiz', 'Rolle', 'vergießen', 'überwachen']
    },
    {
      titel: 'Die Berliner Mauer', titelAr: 'جدار برلين',
      text: '1960 stand die DDR kurz vor dem (1:Zusammenbruch).\nAm 13. August 1961 wurde eine Mauer (2:errichtet).\nViele Familien wurden (3:auseinandergerissen).\nDie Grenze wurde von Wachtürmen aus streng (4:überwacht).\n1989 sah die Führung keinen anderen (5:Ausweg), als die Grenze zu öffnen.',
      bank: ['auseinandergerissen', 'Ausweg', 'errichtet', 'getauft', 'Turnier', 'überwacht', 'Zusammenbruch']
    }
  ]
};
