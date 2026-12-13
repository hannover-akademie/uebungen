/* Goethe-Zertifikat B2 – Modell 3 (eigene Aufgaben im Prüfungsformat). Nur die Aufgaben; Erklärungen, Schritte und Redemittel kommen aus Modell 1. */
(function () {
  var M = window.HA_PRUEFUNG.modelle = window.HA_PRUEFUNG.modelle || {};
  M[3] = {
    // ================================================================== LESEN 1
    l1: { aufgabe: {
      anweisung: 'Sie lesen in einem Forum, wie Menschen den Umzug in eine andere Stadt erlebt haben. Auf welche der vier Personen treffen die einzelnen Aussagen zu?\nDie Personen können mehrmals gewählt werden.',
      personen: [
        { b: 'a', name: 'Tanja', text: 'Nach zwölf Jahren in München haben mein Mann und ich beschlossen, nach Leipzig zu ziehen. Der Hauptgrund war ehrlich gesagt die Miete: Für unsere kleine Dreizimmerwohnung haben wir fast die Hälfte unseres Einkommens bezahlt. Hier wohnen wir jetzt in einer Altbauwohnung mit Balkon und zahlen deutlich weniger. Meinen Job als Übersetzerin konnte ich behalten, weil ich ohnehin von zu Hause aus arbeite. Schwerer gefallen ist mir der Abschied von meinen Freundinnen. In der ersten Zeit habe ich mich oft einsam gefühlt. Inzwischen singe ich in einem Chor, und dort habe ich zwei Frauen kennengelernt, mit denen ich mich jede Woche treffe. Bereut habe ich den Umzug keinen Tag.' },
        { b: 'b', name: 'Mehmet', text: 'Als mir eine Firma in Hamburg eine Stelle als Projektleiter angeboten hat, musste ich nicht lange überlegen: Das war die Chance meines Lebens. Meine Frau und unsere zwei Kinder sind aber in Dortmund geblieben, weil die Kinder die Schule nicht wechseln wollten. Unter der Woche wohne ich in einem kleinen möblierten Zimmer, am Freitagabend fahre ich nach Hause. Das ist anstrengend, und ich verpasse viel: Elternabende, die Fußballspiele meines Sohnes, den ersten Auftritt meiner Tochter im Schultheater. Nächsten Sommer zieht die Familie nach, wenn mein Sohn die Grundschule beendet hat. Bis dahin telefonieren wir jeden Abend per Video.' },
        { b: 'c', name: 'Lisa', text: 'Ich komme aus einem Dorf mit 800 Einwohnern im Schwarzwald und bin für mein Studium nach Berlin gezogen. Am Anfang war das ein Schock: die vielen Menschen, der Lärm, und niemand grüßt im Treppenhaus. Meine Nachbarn kenne ich nach zwei Jahren immer noch nicht, und das finde ich wirklich schade. Trotzdem möchte ich nicht zurück. Hier gibt es jeden Abend Konzerte, Lesungen und Ausstellungen, oft sogar kostenlos. Und es ist völlig egal, wie ich aussehe oder was ich anziehe; niemand schaut komisch. Meine Eltern machen sich allerdings immer noch Sorgen und rufen fast jeden Tag an.' },
        { b: 'd', name: 'Frank', text: 'Nach meiner Pensionierung wollte ich unbedingt in die Nähe meiner Tochter ziehen, die mit ihrer Familie in Lübeck lebt. Vorher hatte ich 40 Jahre in Frankfurt gewohnt. Meine Freunde haben mich gewarnt: In meinem Alter neu anzufangen, sei schwierig. Aber sie hatten unrecht. Ich hole zweimal pro Woche meine Enkel vom Kindergarten ab, und in der Kirchengemeinde helfe ich unentgeltlich bei der Essensausgabe für Bedürftige. Dort habe ich viele nette Leute kennengelernt. Das Einzige, was mir fehlt, ist mein alter Kegelverein. Mit meinen Kegelfreunden telefoniere ich aber regelmäßig, und im Herbst besuchen sie mich.' }
      ],
      beispiel: { nr: 0, t: 'Wer ist umgezogen, um näher bei Angehörigen zu wohnen?', l: 'd' },
      items: [
        { nr: 1, t: 'Wer lebt zurzeit getrennt von der eigenen Familie?', l: 'b', beleg: 'Meine Frau und unsere zwei Kinder sind aber in Dortmund geblieben …', ar: 'محمد: يعيش في هامبورغ وحده، وأسرته في دورتموند حتى الصيف القادم.' },
        { nr: 2, t: 'Wer hat beim gemeinsamen Musizieren Freundschaften geschlossen?', l: 'a', beleg: 'Inzwischen singe ich in einem Chor, und dort habe ich zwei Frauen kennengelernt …', ar: 'تانيا: «Chor» = جوقة غناء = موسيقى مشتركة. فرانك تعرّف على ناس في عمل تطوعي، لا في الموسيقى.' },
        { nr: 3, t: 'Wer schätzt das kulturelle Angebot der neuen Stadt?', l: 'c', beleg: 'Hier gibt es jeden Abend Konzerte, Lesungen und Ausstellungen, oft sogar kostenlos.', ar: 'ليزا: حفلات وقراءات ومعارض كل مساء = عرض ثقافي.' },
        { nr: 4, t: 'Wer wurde vor dem Umzug von anderen gewarnt?', l: 'd', beleg: 'Meine Freunde haben mich gewarnt: In meinem Alter neu anzufangen, sei schwierig.', ar: 'فرانك: أصدقاؤه حذّروه. والدا ليزا قلقان، لكن بعد الانتقال لا قبله.' },
        { nr: 5, t: 'Wer wohnt jetzt günstiger als vorher?', l: 'a', beleg: 'Hier wohnen wir jetzt in einer Altbauwohnung mit Balkon und zahlen deutlich weniger.', ar: 'تانيا: الإيجار في لايبزيغ أقل بكثير من ميونخ.' },
        { nr: 6, t: 'Wer bedauert, dass man die Nachbarn nicht kennt?', l: 'c', beleg: 'Meine Nachbarn kenne ich nach zwei Jahren immer noch nicht, und das finde ich wirklich schade.', ar: 'ليزا: لا أحد يسلّم في السلّم، ولا تعرف جيرانها، وهذا مؤسف عندها.' },
        { nr: 7, t: 'Wer ist aus beruflichen Gründen umgezogen?', l: 'b', beleg: 'Als mir eine Firma in Hamburg eine Stelle als Projektleiter angeboten hat …', ar: 'محمد: وظيفة جديدة. تانيا احتفظت بعملها، وليزا انتقلت للدراسة.' },
        { nr: 8, t: 'Wer engagiert sich ehrenamtlich?', l: 'd', beleg: 'in der Kirchengemeinde helfe ich unentgeltlich bei der Essensausgabe für Bedürftige.', ar: 'فرانك: «unentgeltlich» = دون أجر = عمل تطوعي.' },
        { nr: 9, t: 'Wer bedauert, wichtige Ereignisse im Leben der Kinder zu verpassen?', l: 'b', beleg: 'ich verpasse viel: Elternabende, die Fußballspiele meines Sohnes, den ersten Auftritt meiner Tochter …', ar: 'محمد: يفوته اجتماع الأهل ومباريات ابنه وعرض ابنته. فرانك يرى أحفاده كثيرًا.' }
      ]
    } },

    // ================================================================== LESEN 2
    l2: { aufgabe: {
      anweisung: 'Sie lesen in einer Zeitschrift einen Artikel über das Aufschieben von Aufgaben. Welche Sätze a–h passen in die Lücken 10–15?\nZwei Sätze passen nicht. Die Lösung zur Lücke 0 ist das Beispiel.',
      titel: 'Morgen, morgen, nur nicht heute',
      text: 'Die Steuererklärung, das Referat für die Uni, der Anruf beim Zahnarzt: Fast jeder kennt Aufgaben, die man immer wieder vor sich herschiebt. {{0}} Psychologen sprechen von Prokrastination, wenn jemand wichtige Aufgaben ständig aufschiebt, obwohl er weiß, dass ihm das schadet.\nLange galt Aufschieben als Zeichen von Faulheit. {{10}} Wer prokrastiniert, ist oft sogar sehr beschäftigt: Er räumt die Wohnung auf, beantwortet E-Mails oder geht einkaufen, nur um mit der eigentlichen Aufgabe nicht anfangen zu müssen.\nDer wahre Grund liegt meist in unseren Gefühlen. Die aufgeschobene Aufgabe löst Unbehagen aus, etwa Angst zu versagen oder Langeweile. {{11}} Kurzfristig fühlt man sich besser, langfristig wächst jedoch der Stress, weil die Aufgabe ja nicht verschwindet.\nBesonders betroffen sind Studierende. {{12}} Im Studium gibt es oft keine festen Zeiten und kaum Kontrolle; Abgabetermine liegen Wochen oder Monate in der Zukunft. Genau diese Freiheit fällt vielen schwer.\nWas hilft also? Fachleute raten, große Aufgaben in kleine Schritte zu zerlegen. „Hausarbeit schreiben“ ist ein Berg, „heute die Gliederung machen“ nur ein Hügel. {{13}} Hilfreich ist es auch, Ablenkungen zu reduzieren, also zum Beispiel das Handy während der Arbeit in einen anderen Raum zu legen.\nEine weitere Methode ist die sogenannte Fünf-Minuten-Regel: Man nimmt sich vor, nur fünf Minuten an der Aufgabe zu arbeiten. {{14}} Denn das Schwierigste ist meistens der Anfang.\nWer sein Aufschieben gar nicht in den Griff bekommt und darunter leidet, sollte sich nicht schämen, Hilfe zu suchen. {{15}} Dort lernen Betroffene in Gruppen oder Einzelgesprächen, ihre Zeit besser einzuteilen.',
      beispiel: { l: 0, o: ['Bei manchen Menschen wird das allerdings zu einem echten Problem.'] },
      woerter: [
        'Heute wissen Forscher, dass das so nicht stimmt.',
        'Faule Menschen haben deshalb im Beruf meistens weniger Erfolg.',
        'Nach Umfragen schieben bis zu 70 Prozent von ihnen regelmäßig wichtige Aufgaben auf.',
        'Oft stellt man danach fest, dass man einfach weitermacht.',
        'Wer die Aufgabe verschiebt, entkommt diesen unangenehmen Gefühlen für eine Weile.',
        'Viele Universitäten bieten dafür inzwischen spezielle Beratungsstellen an.',
        'Deshalb sollte man schwierige Aufgaben grundsätzlich am Abend erledigen.',
        'Kleine Ziele wirken weniger bedrohlich und lassen sich schneller erreichen.'
      ],
      items: [
        { nr: 10, l: 'a', ar: 'قبلها: كان التأجيل يُعدّ كسلًا. «das so nicht stimmt» = هذا غير صحيح، وبعدها الدليل: من يؤجّل يكون مشغولًا جدًّا.' },
        { nr: 11, l: 'e', ar: 'قبلها: المهمة تسبب «Unbehagen» (شعورًا مزعجًا). e: التأجيل يهرب من «diesen unangenehmen Gefühlen»، وبعدها «Kurzfristig fühlt man sich besser».' },
        { nr: 12, l: 'c', ar: '«von ihnen» تعود إلى «Studierende» في الجملة قبلها، وبعدها شرح السبب: الحرية في الدراسة.' },
        { nr: 13, l: 'h', ar: 'قبلها: الجبل والتل = مهام كبيرة وصغيرة. h تشرح لماذا تساعد الأهداف الصغيرة.' },
        { nr: 14, l: 'd', ar: 'قاعدة الدقائق الخمس: تبدأ خمس دقائق فقط، و«danach» تكتشف أنك تستمر. وبعدها: الأصعب هو البداية.' },
        { nr: 15, l: 'f', ar: '«Dort» في الجملة التالية تحتاج مكانًا: «Beratungsstellen». b و g لا تناسبان: الكسل ليس السبب، ولا يذكر النص المساء.' }
      ]
    } },

    // ================================================================== LESEN 3
    l3: { aufgabe: {
      anweisung: 'Sie lesen in einer Zeitung einen Artikel über ein besonderes Hotel. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.',
      texte: [{
        quelle: 'aus einer Tageszeitung (für das Training geschrieben)',
        titel: 'Ein Hotel, in dem jeder mit anpacken kann',
        text: 'Hamburg. Wer im Hotel „Elbblick“ eincheckt, merkt zunächst nichts Besonderes: freundlicher Empfang, saubere Zimmer, ein reichhaltiges Frühstücksbuffet. Erst auf den zweiten Blick fällt auf, dass etwas anders ist. Mehr als die Hälfte der 48 Mitarbeitenden hat eine Behinderung: Einige sind gehörlos, andere haben eine Lernbehinderung oder sitzen im Rollstuhl.\nGegründet wurde das Hotel vor acht Jahren von einem Verein, in dem sich Eltern von Kindern mit Behinderung zusammengeschlossen hatten. „Unsere Kinder waren mit der Schule fertig, und für die meisten gab es nur eine Möglichkeit: eine Werkstatt für behinderte Menschen“, erzählt Geschäftsführerin Anke Brüning. „Dort verdient man kaum etwas und hat wenig Kontakt zu Menschen ohne Behinderung. Wir wollten zeigen, dass es auch anders geht.“\nAlle Beschäftigten bekommen einen regulären Arbeitsvertrag und mindestens den gesetzlichen Mindestlohn. Damit das funktioniert, wurde der Arbeitsalltag genau an ihre Bedürfnisse angepasst. An der Rezeption liegen Bildkarten, mit denen sich gehörlose Kolleginnen und Kollegen mit den Gästen verständigen können. Die Arbeitsschritte beim Zimmerputzen sind auf einer Liste mit Fotos dargestellt. Und in jeder Schicht gibt es eine Ansprechperson, die bei Problemen hilft.\nWirtschaftlich war der Anfang schwierig. Auf vielen Reiseportalen wurde das Hotel zunächst schlecht bewertet, weil sich Gäste über lange Wartezeiten beim Einchecken beschwerten. Das Team reagierte: Seitdem können Gäste online einchecken, und an der Rezeption arbeiten in Stoßzeiten immer zwei Personen. Heute ist das Hotel an den meisten Wochenenden ausgebucht. Ganz ohne finanzielle Unterstützung geht es trotzdem nicht: Einen Teil der Lohnkosten übernimmt die Arbeitsagentur.\nFür Tom Schulte, der seit fünf Jahren im Frühstücksservice arbeitet, hat sich das Leben völlig verändert. Der 29-Jährige hat das Downsyndrom. „Früher habe ich in der Werkstatt Schrauben sortiert. Jetzt rede ich jeden Tag mit Gästen aus der ganzen Welt“, sagt er stolz. Von seinem Gehalt hat er sich eine kleine Wohnung gemietet, in der er seit einem Jahr allein lebt.\nAuch die Gäste profitieren, findet Brüning. „Viele kommen hier zum ersten Mal überhaupt mit Menschen mit Behinderung ins Gespräch. Danach sehen sie manches mit anderen Augen.“ Manche Firmen buchen das Hotel inzwischen gezielt für ihre Tagungen, weil sie das Konzept unterstützen wollen.\nNachahmer gibt es bereits: In mehreren deutschen Städten haben ähnliche Hotels eröffnet. Brüning freut sich darüber, wünscht sich aber noch etwas anderes: „Am Ende sollten nicht spezielle Hotels die Ausnahme sein, sondern ganz normale Betriebe Menschen mit Behinderung einstellen.“',
        beispiel: { nr: 0, t: 'Im Hotel „Elbblick“ …', o: ['arbeiten ausschließlich Menschen mit Behinderung.', 'hat die Mehrheit des Personals eine Behinderung.', 'werden nur Gäste mit Behinderung aufgenommen.'], l: 1 },
        items: [
          { nr: 16, t: 'Das Hotel wurde gegründet, weil …', o: ['eine Werkstatt geschlossen wurde.', 'Eltern ihren Kindern bessere berufliche Chancen bieten wollten.', 'die Stadt Hamburg ein neues Hotel brauchte.'], l: 1,
            beleg: '„Unsere Kinder waren mit der Schule fertig, und für die meisten gab es nur eine Möglichkeit: eine Werkstatt …“ … „Wir wollten zeigen, dass es auch anders geht.“',
            ar: 'آباء الأطفال أرادوا لأبنائهم عملًا أفضل من الورشة المحمية. الورشة لم تُغلق.' },
          { nr: 17, t: 'Damit die Beschäftigten gut arbeiten können, …', o: ['gibt es Hilfsmittel wie Bilder und feste Ansprechpersonen.', 'arbeiten sie nur halbtags.', 'haben sie keinen Kontakt zu den Gästen.'], l: 0,
            beleg: 'An der Rezeption liegen Bildkarten … Die Arbeitsschritte … mit Fotos … in jeder Schicht gibt es eine Ansprechperson …',
            ar: 'بطاقات مصوّرة، وقائمة بالصور، وشخص مسؤول في كل وردية. الخيار c عكس النص: يتكلمون مع النزلاء.' },
          { nr: 18, t: 'In der ersten Zeit …', o: ['wollten keine Firmen Tagungen buchen.', 'war das Hotel immer ausgebucht.', 'gab es Kritik wegen langer Wartezeiten.'], l: 2,
            beleg: 'Auf vielen Reiseportalen wurde das Hotel zunächst schlecht bewertet, weil sich Gäste über lange Wartezeiten beim Einchecken beschwerten.',
            ar: '«zunächst schlecht bewertet» = تقييم سيئ في البداية بسبب الانتظار الطويل. الحجز الكامل جاء لاحقًا («Heute»).' },
          { nr: 19, t: 'Das Hotel …', o: ['finanziert sich vollständig selbst.', 'bekommt staatliche Zuschüsse zu den Löhnen.', 'zahlt weniger als den Mindestlohn.'], l: 1,
            beleg: 'Einen Teil der Lohnkosten übernimmt die Arbeitsagentur.',
            ar: 'وكالة العمل (Arbeitsagentur) جهة حكومية وتدفع جزءًا من الأجور. الخيار c عكس النص: الحد الأدنى للأجور على الأقل.' },
          { nr: 20, t: 'Tom Schulte …', o: ['möchte wieder in der Werkstatt arbeiten.', 'wohnt noch bei seinen Eltern.', 'ist durch seine Arbeit selbstständiger geworden.'], l: 2,
            beleg: 'Von seinem Gehalt hat er sich eine kleine Wohnung gemietet, in der er seit einem Jahr allein lebt.',
            ar: 'يسكن وحده في شقة يدفع إيجارها من راتبه = أصبح مستقلًا.' },
          { nr: 21, t: 'Anke Brüning wünscht sich vor allem, dass …', o: ['noch mehr spezielle Hotels eröffnet werden.', 'Menschen mit Behinderung in ganz normalen Betrieben arbeiten.', 'mehr Gäste aus dem Ausland kommen.'], l: 1,
            beleg: '„Am Ende sollten nicht spezielle Hotels die Ausnahme sein, sondern ganz normale Betriebe Menschen mit Behinderung einstellen.“',
            ar: 'تفرح بالفنادق المشابهة، لكن أمنيتها «etwas anderes»: أن توظّف كل الشركات العادية ذوي الإعاقة.' }
        ]
      }]
    } },

    // ================================================================== LESEN 4
    l4: { aufgabe: {
      anweisung: 'Sie lesen in einer Zeitschrift Meinungsäußerungen zum Thema „Künstliche Intelligenz im Beruf“. Welche Äußerung passt zu welcher Überschrift?\nEine Äußerung passt nicht. Die Äußerung a ist das Beispiel und kann nicht noch einmal verwendet werden.',
      beispiel: { nr: 0, t: 'Die Technik verschlechtert die Auftragslage', l: 'a' },
      items: [
        { nr: 22, t: 'Für manche Arbeiten braucht man weiterhin geschickte Hände', l: 'h', ar: 'كلاوس: الذكاء الاصطناعي لا يمدّ الأسلاك ولا يصلح التدفئة، فالحِرف اليدوية مطلوبة.' },
        { nr: 23, t: 'Die Verantwortung bleibt beim Menschen', l: 'e', ar: 'هايكه: البرنامج يساعد، لكن التشخيص النهائي لها، و«Verantwortung … keiner Maschine übertragen».' },
        { nr: 24, t: 'Auch die Beschäftigten sollen profitieren', l: 'f', ar: 'يورغن: الشركات توفّر المال، فيجب أن يحصل العاملون على ساعات أقل بالأجر نفسه.' },
        { nr: 25, t: 'Eine Lehrerin reagiert auf neue Gewohnheiten', l: 'c', ar: 'بيرغيت: الطلاب يكتبون بالذكاء الاصطناعي، فصارت تطلب الكتابة باليد في الفصل.' },
        { nr: 26, t: 'Unklar, wie die Programme auswählen', l: 'd', ar: 'سامي: لا أحد يعرف معايير البرنامج في فرز طلبات التوظيف.' },
        { nr: 27, t: 'Lästige Routinearbeiten gehen jetzt schneller', l: 'b', ar: 'دينيس: مهام روتينية كانت تأخذ ساعات صارت تأخذ دقائق. رأي منى (g) عن التعليم في المدارس لا يناسب أي عنوان.' }
      ],
      anzeigen: [
        { b: 'a', titel: 'Claudia, Mannheim', text: 'Seit es gute Übersetzungsprogramme gibt, bekomme ich als Übersetzerin deutlich weniger Aufträge. Viele Firmen lassen ihre Texte inzwischen von der Maschine übersetzen und bezahlen mich nur noch dafür, die Fehler zu korrigieren. Das ist schlechter bezahlt und macht auch weniger Spaß.' },
        { b: 'b', titel: 'Dennis, Köln', text: 'Ich nutze KI jeden Tag beim Programmieren. Routineaufgaben, für die ich früher Stunden gebraucht habe, sind jetzt in wenigen Minuten erledigt. Dadurch habe ich mehr Zeit für die wirklich interessanten Probleme. Für mich ist das ein Werkzeug wie ein Taschenrechner.' },
        { b: 'c', titel: 'Birgit, Hannover', text: 'Meine Schülerinnen und Schüler lassen ihre Hausaufsätze immer öfter von einer KI schreiben. Das merkt man sofort: Die Texte sind fehlerfrei, aber völlig austauschbar. Ich lasse jetzt wieder mehr im Unterricht mit der Hand schreiben, damit sie das eigene Denken nicht verlernen.' },
        { b: 'd', titel: 'Sami, Berlin', text: 'In unserer Firma werden Bewerbungen inzwischen von einem Programm vorsortiert. Dabei habe ich kein gutes Gefühl. Niemand kann genau sagen, nach welchen Kriterien die Software entscheidet. Es könnte sein, dass gute Bewerber aussortiert werden, nur weil ihr Lebenslauf ungewöhnlich ist.' },
        { b: 'e', titel: 'Heike, Leipzig', text: 'In der Radiologie hilft uns KI, auf Röntgenbildern kleine Veränderungen zu entdecken, die das menschliche Auge leicht übersieht. Die endgültige Diagnose stelle aber immer noch ich. Die Verantwortung für einen Patienten kann man keiner Maschine übertragen.' },
        { b: 'f', titel: 'Jürgen, Essen', text: 'Die Unternehmen sparen durch KI viel Geld. Dann sollten auch die Beschäftigten etwas davon haben, zum Beispiel durch kürzere Arbeitszeiten bei gleichem Lohn. Darüber müssen wir jetzt verhandeln und nicht erst in zehn Jahren.' },
        { b: 'g', titel: 'Mona, Frankfurt', text: 'Ich studiere Medieninformatik, und an der Uni sprechen alle über KI. Ich finde es wichtig, dass schon Schülerinnen und Schüler lernen, wie diese Programme funktionieren und wo ihre Grenzen liegen. Wer das nicht versteht, wird auf dem Arbeitsmarkt der Zukunft Probleme haben.' },
        { b: 'h', titel: 'Klaus, Dortmund', text: 'Mir macht das alles keine Angst. Eine KI kann vielleicht Texte schreiben, aber sie kann keine Leitungen verlegen und keine Heizung reparieren. Wir Handwerker werden auch in Zukunft dringend gebraucht.' }
      ]
    } },

    // ================================================================== LESEN 5
    l5: { aufgabe: {
      anweisung: 'Sie lesen die Hausordnung eines Fitnessstudios. Welche Überschriften aus dem Inhaltsverzeichnis passen zu den Paragrafen?\nVier Überschriften werden nicht gebraucht.',
      ueberschriften: ['Mitgliedskarte und Zutritt', 'Kleidung und Hygiene', 'Nutzung der Geräte', 'Kurse und Anmeldung', 'Garderobe und Wertsachen', 'Getränke und Speisen', 'Begleitpersonen', 'Haftung bei Verletzungen'],
      beispiel: { titel: 'Paragraf 1', text: '(1) Der Zutritt zum Studio ist nur mit der persönlichen Mitgliedskarte möglich. Sie darf nicht an andere Personen weitergegeben werden. (2) Bei Verlust der Karte wird gegen eine Gebühr von 15 Euro eine neue ausgestellt.', l: 'a' },
      items: [
        { nr: 28, titel: 'Paragraf 3', l: 'c', text: '(1) Vor der ersten Benutzung lassen Sie sich die Geräte bitte von einer Trainerin oder einem Trainer erklären. (2) Nach dem Training sind Hanteln und Gewichte an ihren Platz zurückzulegen. (3) Bei großem Andrang ist die Trainingszeit an den Laufbändern auf 30 Minuten begrenzt.', ar: 'الأجهزة والأوزان وأجهزة الجري = Nutzung der Geräte.' },
        { nr: 29, titel: 'Paragraf 5', l: 'e', text: '(1) Taschen, Jacken und Straßenschuhe sind in den Schränken der Umkleideräume aufzubewahren. (2) Die Schränke sind nach dem Training zu leeren; über Nacht verschlossene Schränke werden geöffnet. (3) Für Geld und Schmuck stehen an der Theke kleine Wertfächer zur Verfügung. Für Wertsachen, die nicht dort abgegeben wurden, übernimmt das Studio keine Haftung.', ar: 'خزائن الملابس والنقود والمجوهرات = Garderobe und Wertsachen. كلمة «Haftung» فخ: الفقرة لا تتكلم عن الإصابات.' },
        { nr: 30, titel: 'Paragraf 6', l: 'g', text: '(1) Mitglieder dürfen bis zu viermal im Jahr eine Person kostenlos mitbringen. (2) Diese muss mindestens 16 Jahre alt sein und sich an der Theke mit einem Ausweis anmelden. (3) Die Kurse dürfen von mitgebrachten Personen nur genutzt werden, wenn noch Plätze frei sind.', ar: 'شخص يحضره العضو معه = Begleitperson. «Kurse» فخ: الجملة الأخيرة فقط عن الدروس.' }
      ]
    } },

    // ================================================================== HÖREN 1
    h1: { aufgabe: {
      texte: [
        { titel: 'Beispiel', max: 1, lines: [
          { s: 'm', n: 'Paul', t: 'Steffi, hast du schon den neuen Film von Fatih Akin gesehen?' },
          { s: 'w', n: 'Steffi', t: 'Ja, gestern Abend im Kino. Die Schauspieler waren super, aber die Geschichte war mir viel zu lang. Nach zwei Stunden habe ich nur noch auf die Uhr geschaut.' },
          { s: 'm', n: 'Paul', t: 'Schade, ich wollte eigentlich am Wochenende reingehen.' }
        ],
          beispiel: [
            { nr: '01', typ: 'rf', t: 'Die Frau war gestern im Kino.', l: 'R' },
            { nr: '02', t: 'Was hat der Frau nicht gefallen?', o: ['die Schauspieler', 'die Länge des Films', 'das Kino'], l: 1 }
          ],
          items: [] },
        { titel: 'Text 1', max: 1, lines: [
          { s: 'w', n: 'Frau Pohl', t: 'Herr Schröder, Frau Lehmann geht Ende des Monats in Rente. Wir sammeln für ein Abschiedsgeschenk. Machen Sie mit?' },
          { s: 'm', n: 'Herr Schröder', t: 'Natürlich. Was wollen Sie ihr denn schenken?' },
          { s: 'w', n: 'Frau Pohl', t: 'Wir dachten an einen Gutschein für ein Wellness-Wochenende.' },
          { s: 'm', n: 'Herr Schröder', t: 'Hm, ich weiß nicht. Sie hat mir neulich erzählt, dass sie im Ruhestand endlich ihren Garten in Ordnung bringen will. Wie wäre es mit einem schönen Obstbaum und einem Gutschein für die Gärtnerei?' },
          { s: 'w', n: 'Frau Pohl', t: 'Das ist eine tolle Idee, viel persönlicher! Ich sage den anderen Bescheid.' }
        ],
          items: [
            { nr: 1, typ: 'rf', t: 'Die Kollegen sammeln Geld für ein Geschenk.', l: 'R', ar: '«Wir sammeln für ein Abschiedsgeschenk» = نجمع مالًا لهدية وداع.' },
            { nr: 2, typ: 'abc', t: 'Was wird Frau Lehmann wahrscheinlich bekommen?', o: ['ein Wellness-Wochenende', 'etwas für ihren Garten', 'einen Restaurantgutschein'], l: 1, ar: 'شجرة فاكهة وقسيمة لمشتل النباتات. فكرة المنتجع الصحي كانت الأولى، ثم تغيّرت.' }
          ] },
        { titel: 'Text 2', max: 1, lines: [
          { s: 'w', n: 'Sprachschule Lingua', t: 'Guten Tag, Herr Haddad, hier ist Sandra Kühn von der Sprachschule Lingua. Sie hatten sich für den Abendkurs B2 ab dem 4. März angemeldet. Leider haben sich nicht genug Teilnehmer gefunden, deshalb kann der Kurs nicht stattfinden. Wir könnten Ihnen aber einen Platz im Vormittagskurs anbieten, der am selben Tag beginnt, oder Sie warten bis zum nächsten Abendkurs im Mai. Die Kursgebühr haben Sie ja bereits überwiesen. Wenn Sie keine der beiden Möglichkeiten nutzen möchten, erstatten wir sie Ihnen natürlich zurück. Bitte rufen Sie mich bis Freitag an. Vielen Dank!' }
        ],
          items: [
            { nr: 3, typ: 'rf', t: 'Der Abendkurs findet nicht statt.', l: 'R', ar: '«deshalb kann der Kurs nicht stattfinden» = الدورة المسائية لن تُقام.' },
            { nr: 4, typ: 'abc', t: 'Was passiert mit dem Geld, wenn Herr Haddad keinen anderen Kurs nimmt?', o: ['Er bekommt es zurück.', 'Es wird für den Kurs im Mai verwendet.', 'Er muss eine Bearbeitungsgebühr zahlen.'], l: 0, ar: '«erstatten wir sie Ihnen natürlich zurück» = نعيد لك الرسوم.' }
          ] },
        { titel: 'Text 3', max: 1, lines: [
          { s: 'm', n: 'Karim', t: 'Anna, ich will mir ein gebrauchtes Fahrrad kaufen. Hier im Internet ist eins für 150 Euro.' },
          { s: 'w', n: 'Anna', t: 'Zeig mal … Sieht gut aus. Aber hast du gesehen, dass der Verkäufer keine Rechnung hat?' },
          { s: 'm', n: 'Karim', t: 'Ja, er sagt, er hat sie verloren.' },
          { s: 'w', n: 'Anna', t: 'Hm. Da wäre ich vorsichtig, es könnte gestohlen sein. Mein Bruder hat mal so ein Fahrrad gekauft, und dann stand die Polizei vor der Tür. Frag doch nach der Rahmennummer. Dann kannst du bei der Polizei nachfragen, ob es als gestohlen gemeldet ist.' },
          { s: 'm', n: 'Karim', t: 'Gute Idee, das mache ich.' }
        ],
          items: [
            { nr: 5, typ: 'rf', t: 'Karim hat das Fahrrad schon gekauft.', l: 'F', ar: 'كريم يريد أن يشتري، ولم يشترِ بعد («ich will mir … kaufen»).' },
            { nr: 6, typ: 'abc', t: 'Was rät Anna?', o: ['ein neues Fahrrad zu kaufen', 'die Nummer des Fahrrads überprüfen zu lassen', 'ihren Bruder zu fragen'], l: 1, ar: '«Frag doch nach der Rahmennummer» ثم اسأل الشرطة. الأخ مجرد مثال.' }
          ] },
        { titel: 'Text 4', max: 1, lines: [
          { s: 'm', n: 'Radiosprecher', t: 'Und hier noch unser Tipp fürs Wochenende: Am Samstag und Sonntag findet im Stadtpark wieder das Internationale Straßenfest statt. Über 40 Vereine stellen sich vor, es gibt Musik aus aller Welt und Spezialitäten von fünf Kontinenten. Der Eintritt ist frei. Neu in diesem Jahr: Für Kinder gibt es einen Mitmach-Zirkus, in dem sie jonglieren und auf dem Seil balancieren können. Bitte beachten Sie, dass die Parkplätze am Stadtpark wegen der Veranstaltung gesperrt sind. Nutzen Sie am besten die Straßenbahnlinie 4, die am Wochenende alle zehn Minuten fährt.' }
        ],
          items: [
            { nr: 7, typ: 'rf', t: 'Für das Fest muss man Eintritt bezahlen.', l: 'F', ar: '«Der Eintritt ist frei» = الدخول مجاني.' },
            { nr: 8, typ: 'abc', t: 'Wie sollen die Besucher anreisen?', o: ['mit der Straßenbahn', 'mit dem Auto', 'mit dem Fahrrad'], l: 0, ar: 'المواقف مغلقة، فالنصيحة: خط الترام 4.' }
          ] },
        { titel: 'Text 5', max: 1, lines: [
          { s: 'm', n: 'Herr Novak', t: 'Frau Berger, hätten Sie kurz Zeit? Es geht um meinen Urlaub im August.' },
          { s: 'w', n: 'Frau Berger', t: 'Ja, natürlich. Worum geht es?' },
          { s: 'm', n: 'Herr Novak', t: 'Ich habe Urlaub vom 1. bis zum 21. August. Mein Bruder heiratet aber am 23. August in Kroatien. Könnte ich noch ein paar Tage dranhängen?' },
          { s: 'w', n: 'Frau Berger', t: 'Hm. In der letzten Augustwoche haben wir die Messe in Köln, da brauche ich das ganze Team.' },
          { s: 'm', n: 'Herr Novak', t: 'Ich verstehe. Und wenn ich den ganzen Urlaub eine Woche später beginne?' },
          { s: 'w', n: 'Frau Berger', t: 'Dann wären Sie während der Messe weg. Nein, wir machen es so: Sie nehmen zusätzlich den Freitag vor und den Montag nach der Hochzeit frei und kommen danach direkt zur Messe. Einverstanden?' },
          { s: 'm', n: 'Herr Novak', t: 'Ja, vielen Dank, das ist super!' }
        ],
          items: [
            { nr: 9, typ: 'rf', t: 'Herr Novak möchte länger Urlaub machen als geplant.', l: 'R', ar: '«Könnte ich noch ein paar Tage dranhängen?» = أيام إضافية بعد إجازته.' },
            { nr: 10, typ: 'abc', t: 'Was vereinbaren die beiden?', o: ['Herr Novak fährt nicht zur Hochzeit.', 'Herr Novak bekommt zwei zusätzliche freie Tage.', 'Herr Novak muss nicht zur Messe.'], l: 1, ar: 'الجمعة قبل العرس والاثنين بعده = يومان إضافيان، ثم يذهب إلى المعرض.' }
          ] }
      ]
    } },

    // ================================================================== HÖREN 2
    h2: { aufgabe: {
      anweisung: 'Sie hören im Radio ein Interview mit dem Gründer eines Repair-Cafés. Sie hören den Text zweimal. Wählen Sie bei jeder Aufgabe die richtige Lösung.\nLesen Sie jetzt die Aufgaben 11 bis 16. Dazu haben Sie 90 Sekunden Zeit.',
      texte: [
        { titel: 'Radiointerview: Reparieren statt wegwerfen', max: 2, lines: [
          { s: 'w', n: 'Moderatorin', t: 'Willkommen bei „Engagiert“. Mein Gast heute ist Jonas Pfeiffer. Er hat vor fünf Jahren in Bremen ein Repair-Café gegründet. Herr Pfeiffer, was muss man sich darunter vorstellen?' },
          { s: 'm', n: 'Jonas Pfeiffer', t: 'Ganz einfach: Einmal im Monat treffen wir uns in einem Gemeindezentrum, und die Leute bringen kaputte Dinge mit: Toaster, Lampen, Fahrräder, Kleidung. Ehrenamtliche Helfer reparieren sie zusammen mit den Besitzern. Wichtig ist das Wort „zusammen“: Wir sind kein kostenloser Reparaturservice. Die Leute sollen zuschauen und mitmachen, damit sie beim nächsten Mal vielleicht selbst etwas reparieren können.' },
          { s: 'w', n: 'Moderatorin', t: 'Wie sind Sie auf die Idee gekommen?' },
          { s: 'm', n: 'Jonas Pfeiffer', t: 'Ich bin Elektriker, und mich hat es schon immer geärgert, wie viele Dinge weggeworfen werden, nur weil ein kleines Teil kaputt ist. Der Auslöser war aber meine Nachbarin. Ihr Radio, ein Geschenk ihres verstorbenen Mannes, funktionierte nicht mehr, und im Laden hatte man ihr gesagt, eine Reparatur lohne sich nicht. Ich habe es in zehn Minuten repariert: Ein Kabel war locker. Sie hatte Tränen in den Augen. Da wusste ich, dass ich etwas tun muss.' },
          { s: 'w', n: 'Moderatorin', t: 'Wer kommt zu Ihnen?' },
          { s: 'm', n: 'Jonas Pfeiffer', t: 'Alle möglichen Leute. Am Anfang waren es vor allem Rentner, die es noch gewohnt waren, Dinge zu reparieren. Inzwischen kommen immer mehr junge Leute und Familien. Für viele ist es ein Zeichen gegen die Wegwerfgesellschaft. Und manche kommen einfach wegen des Kuchens.' },
          { s: 'w', n: 'Moderatorin', t: 'Wie oft gelingt eine Reparatur?' },
          { s: 'm', n: 'Jonas Pfeiffer', t: 'Etwa in zwei von drei Fällen. Am schwierigsten ist es bei modernen Geräten, die verklebt statt verschraubt sind. Da kommt man oft gar nicht an das Innere heran, ohne etwas kaputtzumachen. Manche Hersteller bauen ihre Geräte offenbar so, dass man sie nicht reparieren kann. Das finde ich ärgerlich.' },
          { s: 'w', n: 'Moderatorin', t: 'Gibt es da Hoffnung?' },
          { s: 'm', n: 'Jonas Pfeiffer', t: 'Ja, seit Kurzem schon. Die EU hat beschlossen, dass Hersteller bei vielen Geräten über mehrere Jahre Ersatzteile anbieten müssen. Das ist ein wichtiger Schritt. Aber es kommt darauf an, dass die Ersatzteile auch bezahlbar sind.' },
          { s: 'w', n: 'Moderatorin', t: 'Verdienen Sie eigentlich etwas mit dem Repair-Café?' },
          { s: 'm', n: 'Jonas Pfeiffer', t: 'Nein, gar nichts. Alle arbeiten ehrenamtlich. Die Besucher können etwas in eine Spendenkasse werfen; davon kaufen wir Werkzeug und Ersatzteile. Ich habe auch keine Angst, dass wir den Werkstätten Kunden wegnehmen. Im Gegenteil: Wenn wir etwas nicht reparieren können, schicken wir die Leute zu einem Fachbetrieb in der Nähe.' },
          { s: 'w', n: 'Moderatorin', t: 'Was wünschen Sie sich für die Zukunft?' },
          { s: 'm', n: 'Jonas Pfeiffer', t: 'Mehr Helferinnen und Helfer, die nähen können! Wir haben viele Leute, die Elektrogeräte reparieren, aber zu wenige für Kleidung. Die Schlange vor dem Nähtisch ist immer am längsten.' },
          { s: 'w', n: 'Moderatorin', t: 'Vielen Dank, Herr Pfeiffer.' }
        ],
          items: [
            { nr: 11, typ: 'abc', t: 'Was ist das Ziel des Repair-Cafés?', o: ['Geräte kostenlos für die Besucher zu reparieren', 'den Besuchern zu zeigen, wie man selbst repariert', 'gebrauchte Geräte zu verkaufen'], l: 1, ar: '«Wir sind kein kostenloser Reparaturservice. Die Leute sollen zuschauen und mitmachen …».' },
            { nr: 12, typ: 'abc', t: 'Was war der Anlass für die Gründung?', o: ['ein Erlebnis mit einer Nachbarin', 'ein Streit mit einem Geschäft', 'ein Artikel in der Zeitung'], l: 0, ar: '«Der Auslöser war aber meine Nachbarin» وقصة الراديو.' },
            { nr: 13, typ: 'abc', t: 'Wer kommt heute ins Repair-Café?', o: ['fast nur ältere Menschen', 'vor allem Handwerker', 'immer mehr jüngere Menschen'], l: 2, ar: 'المتقاعدون كانوا «am Anfang»، أما الآن: «immer mehr junge Leute und Familien».' },
            { nr: 14, typ: 'abc', t: 'Was macht Reparaturen schwierig?', o: ['Viele Besucher haben kein Werkzeug.', 'Manche Geräte lassen sich kaum öffnen.', 'Es fehlen Elektriker.'], l: 1, ar: 'الأجهزة الملصوقة بدل المثبّتة بالبراغي («verklebt statt verschraubt») لا يمكن فتحها دون كسر.' },
            { nr: 15, typ: 'abc', t: 'Was sagt Jonas Pfeiffer über die Werkstätten in der Nähe?', o: ['Sie sehen das Repair-Café als Konkurrenz.', 'Sie spenden Ersatzteile.', 'Das Repair-Café schickt ihnen Kunden.'], l: 2, ar: '«schicken wir die Leute zu einem Fachbetrieb in der Nähe» = نرسل الزبائن إلى الورش.' },
            { nr: 16, typ: 'abc', t: 'Was wünscht er sich?', o: ['mehr Geld von der Stadt', 'mehr Freiwillige, die nähen können', 'größere Räume'], l: 1, ar: '«Mehr Helferinnen und Helfer, die nähen können!»' }
          ] }
      ]
    } },

    // ================================================================== HÖREN 3
    h3: { aufgabe: {
      kontext: 'Thema: Neue Wohnungen auf der Wiese?',
      personen: ['die Moderatorin', 'Peter Lang, Bürgermeister', 'Julia Brandt, Naturschutzbund'],
      beispiel: { nr: 0, t: 'Die Stadt wächst, und es gibt zu wenige Wohnungen.', l: 0 },
      texte: [
        { titel: 'Radiodiskussion: Bürgerforum', max: 1, lines: [
          { s: 'w', n: 'Moderatorin', t: 'Herzlich willkommen zum „Bürgerforum“. Unsere Stadt wächst, und Wohnungen sind knapp. Die Stadtverwaltung möchte deshalb am Nordrand ein neues Wohngebiet mit 600 Wohnungen bauen, und zwar auf Wiesen, die heute ein beliebtes Naherholungsgebiet sind. Darüber diskutiere ich mit Bürgermeister Peter Lang und mit Julia Brandt vom Naturschutzbund. Herr Lang, warum gerade dort?' },
          { s: 'm', n: 'Peter Lang', t: 'Weil wir schlicht keine andere Fläche dieser Größe haben. Wir bekommen jedes Jahr über tausend Anfragen von Familien, die eine bezahlbare Wohnung suchen. Junge Leute, Krankenschwestern, Polizisten ziehen weg, weil sie sich die Mieten hier nicht mehr leisten können. Das kann eine Stadt nicht einfach hinnehmen.' },
          { s: 'w2', n: 'Julia Brandt', t: 'Niemand bestreitet, dass wir Wohnungen brauchen. Aber diese Wiesen sind nicht irgendeine Fläche. Dort leben seltene Vogelarten, und für die Menschen in den angrenzenden Stadtteilen ist es der einzige Ort, an dem sie ins Grüne kommen. Wenn wir das zubauen, ist es für immer verloren.' },
          { s: 'w', n: 'Moderatorin', t: 'Gibt es denn Alternativen?' },
          { s: 'w2', n: 'Julia Brandt', t: 'Natürlich. In der Innenstadt stehen zahlreiche Büros leer, seit viele Menschen im Homeoffice arbeiten. Außerdem könnte man über vielen Supermärkten und Parkplätzen Wohnungen bauen. Man müsste es nur wollen.' },
          { s: 'w', n: 'Moderatorin', t: 'Ich frage mich ehrlich gesagt, warum man nicht schon vor zehn Jahren mit solchen Umbauten angefangen hat. Die Wohnungsnot ist ja nicht über Nacht gekommen.' },
          { s: 'm', n: 'Peter Lang', t: 'Hinterher ist man immer klüger. Ein Bürogebäude in Wohnungen umzubauen ist oft teurer als ein Neubau, und die Eigentümer müssen mitspielen. Wir prüfen das, aber damit gewinnen wir vielleicht hundert Wohnungen, nicht sechshundert.' },
          { s: 'w', n: 'Moderatorin', t: 'Frau Brandt, wäre für Sie ein kleineres Wohngebiet denkbar?' },
          { s: 'w2', n: 'Julia Brandt', t: 'Darüber kann man sprechen, wenn der wertvollste Teil der Wiesen geschützt bleibt, also das Gebiet am Bach, wo die Vögel brüten.' },
          { s: 'm', n: 'Peter Lang', t: 'Das ist ohnehin vorgesehen. Außerdem sollen die Häuser Dachgärten bekommen, und zwischen den Häusern ist ein Park geplant. Ich glaube, dass am Ende sogar mehr Menschen von der Natur profitieren als heute.' },
          { s: 'w2', n: 'Julia Brandt', t: 'Davon bin ich nicht überzeugt. Ein Park mit Rasen ist ökologisch etwas völlig anderes als eine wilde Wiese. Das sollte man ehrlich sagen.' },
          { s: 'w', n: 'Moderatorin', t: 'Wie geht es jetzt weiter?' },
          { s: 'm', n: 'Peter Lang', t: 'Im März stellen wir die Pläne öffentlich vor, und jeder kann Einwände einreichen. Danach entscheidet der Stadtrat.' },
          { s: 'w2', n: 'Julia Brandt', t: 'Und wir werden genau hinschauen. Wenn nötig, sammeln wir Unterschriften für einen Bürgerentscheid.' },
          { s: 'w', n: 'Moderatorin', t: 'Vielen Dank Ihnen beiden.' }
        ],
          items: [
            { nr: 17, typ: 'wer', t: 'Menschen mit normalen Berufen können sich die Mieten nicht mehr leisten.', l: 1, ar: 'بيتر لانغ: الممرضات ورجال الشرطة يغادرون لأن الإيجارات غالية.' },
            { nr: 18, typ: 'wer', t: 'Leer stehende Gebäude im Zentrum könnten zu Wohnungen werden.', l: 2, ar: 'يوليا برانت: مكاتب فارغة في وسط المدينة منذ العمل من المنزل.' },
            { nr: 19, typ: 'wer', t: 'Die Stadt hätte früher handeln müssen.', l: 0, ar: 'المذيعة: «warum man nicht schon vor zehn Jahren … angefangen hat». لانغ لا يوافق صراحةً («Hinterher ist man immer klüger»).' },
            { nr: 20, typ: 'wer', t: 'Ein Umbau kostet manchmal mehr als ein neues Haus.', l: 1, ar: 'لانغ: «oft teurer als ein Neubau».' },
            { nr: 21, typ: 'wer', t: 'Ein besonders wertvoller Bereich muss erhalten bleiben.', l: 2, ar: 'برانت: المنطقة عند الجدول حيث تعشّش الطيور. لانغ يقول بعدها إن ذلك مخطط أصلًا.' },
            { nr: 22, typ: 'wer', t: 'Eine gepflegte Grünanlage hat für die Natur nicht denselben Wert.', l: 2, ar: 'برانت: «Ein Park mit Rasen ist ökologisch etwas völlig anderes als eine wilde Wiese».' }
          ] }
      ]
    } },

    // ================================================================== HÖREN 4
    h4: { aufgabe: {
      anweisung: 'Sie hören einen Vortrag. Der Redner spricht über Mehrsprachigkeit. Sie hören den Text zweimal. Wählen Sie bei jeder Aufgabe die richtige Lösung.\nLesen Sie jetzt die Aufgaben 23 bis 30. Dazu haben Sie 90 Sekunden Zeit.',
      texte: [
        { titel: 'Vortrag: Mit mehreren Sprachen aufwachsen', max: 2, lines: [
          { s: 'm', n: 'Lukas Wagner', t: 'Meine Damen und Herren, herzlich willkommen. Mein Name ist Lukas Wagner, ich bin Sprachwissenschaftler an der Universität Bielefeld. Ich möchte heute über Mehrsprachigkeit sprechen. Viele von Ihnen sprechen wahrscheinlich mehr als eine Sprache, und damit sind Sie keine Ausnahme: Weltweit wachsen mehr Menschen mit zwei oder mehr Sprachen auf als mit nur einer. Einsprachigkeit ist also eher der Sonderfall.' },
          { s: 'm', n: 'Lukas Wagner', t: 'Lange Zeit hatte Mehrsprachigkeit allerdings einen schlechten Ruf. Noch vor fünfzig Jahren rieten Ärzte und Lehrer den Eltern, mit ihren Kindern nur eine Sprache zu sprechen, weil zwei Sprachen die Kinder angeblich verwirren. Heute wissen wir: Diese Sorge war unbegründet. Kinder können problemlos mehrere Sprachen gleichzeitig lernen.' },
          { s: 'm', n: 'Lukas Wagner', t: 'Es stimmt zwar, dass zweisprachige Kinder am Anfang in jeder einzelnen Sprache manchmal etwas weniger Wörter kennen als einsprachige Gleichaltrige. Zählt man aber die Wörter in beiden Sprachen zusammen, kennen sie genauso viele oder sogar mehr. Und der Rückstand verschwindet meist bis zum Schulalter.' },
          { s: 'm', n: 'Lukas Wagner', t: 'Interessant ist, was dabei im Gehirn passiert. Wer zwei Sprachen spricht, hat immer beide Sprachen gleichzeitig aktiv, auch wenn er gerade nur eine benutzt. Das Gehirn muss also ständig die eine Sprache unterdrücken und die andere auswählen. Dieses Training scheint die Fähigkeit zu stärken, sich zu konzentrieren und zwischen Aufgaben zu wechseln.' },
          { s: 'm', n: 'Lukas Wagner', t: 'Manche Studien deuten sogar darauf hin, dass Mehrsprachigkeit im Alter vor Demenz schützen kann, oder genauer gesagt: dass die Krankheit bei Mehrsprachigen einige Jahre später ausbricht. Hier möchte ich aber vorsichtig sein. Die Ergebnisse sind nicht eindeutig, und andere Studien haben diesen Effekt nicht gefunden.' },
          { s: 'm', n: 'Lukas Wagner', t: 'Eine Frage, die mir Eltern oft stellen: Ist es schlimm, wenn mein Kind die Sprachen mischt, also mitten im Satz von Deutsch zu Arabisch wechselt? Die Antwort ist: Nein. Das ist ganz normal und sogar ein Zeichen von Können. Auch Erwachsene, die beide Sprachen perfekt beherrschen, tun das, wenn sie mit anderen Mehrsprachigen sprechen.' },
          { s: 'm', n: 'Lukas Wagner', t: 'Und wie steht es mit Erwachsenen? Es ist ein weit verbreiteter Mythos, dass man ab einem bestimmten Alter keine neue Sprache mehr lernen kann. Erwachsene lernen in mancher Hinsicht sogar schneller als Kinder, zum Beispiel Grammatik und Wortschatz, weil sie bewusst lernen können. Nur bei der Aussprache haben Kinder einen Vorteil: Einen ganz akzentfreien Klang erreichen Erwachsene selten.' },
          { s: 'm', n: 'Lukas Wagner', t: 'Zum Schluss ein Wunsch: Sehen Sie Ihre Familiensprachen als Schatz. Eltern sollten mit ihren Kindern die Sprache sprechen, in der sie sich am wohlsten fühlen, also oft ihre Muttersprache. Deutsch lernt ein Kind auch im Kindergarten und in der Schule, aber die Sprache der Großeltern lernt es nur zu Hause. Vielen Dank.' }
        ],
          items: [
            { nr: 23, typ: 'abc', t: 'Nach Aussage des Redners …', o: ['ist Einsprachigkeit weltweit die Regel.', 'wachsen die meisten Menschen mehrsprachig auf.', 'sprechen nur wenige Menschen zwei Sprachen.'], l: 1, ar: '«Weltweit wachsen mehr Menschen mit zwei oder mehr Sprachen auf als mit nur einer.»' },
            { nr: 24, typ: 'abc', t: 'Früher glaubte man, dass …', o: ['zwei Sprachen Kinder durcheinanderbringen.', 'Mehrsprachigkeit klüger macht.', 'Kinder erst in der Schule eine zweite Sprache lernen sollten.'], l: 0, ar: '«weil zwei Sprachen die Kinder angeblich verwirren» = verwirren = durcheinanderbringen.' },
            { nr: 25, typ: 'abc', t: 'Zweisprachige Kinder …', o: ['haben dauerhaft einen kleineren Wortschatz.', 'kennen insgesamt oft mehr Wörter.', 'lernen später sprechen.'], l: 1, ar: 'إذا جمعنا كلمات اللغتين: «genauso viele oder sogar mehr». والتأخر يختفي قبل المدرسة، فليس دائمًا.' },
            { nr: 26, typ: 'abc', t: 'Das Gehirn von Mehrsprachigen …', o: ['ist größer als das von Einsprachigen.', 'benutzt immer nur eine Sprache.', 'muss ständig zwischen den Sprachen auswählen.'], l: 2, ar: '«muss also ständig die eine Sprache unterdrücken und die andere auswählen».' },
            { nr: 27, typ: 'abc', t: 'Was sagt der Redner über Demenz?', o: ['Mehrsprachigkeit verhindert die Krankheit sicher.', 'Die Forschung ist sich noch nicht einig.', 'Nur Einsprachige erkranken daran.'], l: 1, ar: '«Die Ergebnisse sind nicht eindeutig, und andere Studien haben diesen Effekt nicht gefunden.»' },
            { nr: 28, typ: 'abc', t: 'Wenn Kinder die Sprachen mischen, …', o: ['ist das ganz normal.', 'sollten die Eltern sie korrigieren.', 'zeigt das Probleme in einer Sprache.'], l: 0, ar: '«Das ist ganz normal und sogar ein Zeichen von Können.»' },
            { nr: 29, typ: 'abc', t: 'Erwachsene …', o: ['können keine neue Sprache mehr lernen.', 'sprechen nach einiger Zeit ohne Akzent.', 'lernen Grammatik oft schneller als Kinder.'], l: 2, ar: 'الكبار يتعلمون القواعد والمفردات أسرع «weil sie bewusst lernen können». النطق بلا لكنة نادر عندهم.' },
            { nr: 30, typ: 'abc', t: 'Der Redner rät den Eltern, …', o: ['mit den Kindern ihre Muttersprache zu sprechen.', 'zu Hause nur Deutsch zu sprechen.', 'die Kinder früh in einen Sprachkurs zu schicken.'], l: 0, ar: '«die Sprache …, in der sie sich am wohlsten fühlen, also oft ihre Muttersprache».' }
          ] }
      ]
    } },

    // ================================================================== SCHREIBEN 1
    s1: {
      aufgabe: {
        key: 'goethe-b2-s1-3',
        situation: 'Sie schreiben einen Forumsbeitrag zum Thema „Einkaufen im Internet“: Immer mehr Menschen bestellen Kleidung, Technik und sogar Lebensmittel online.',
        punkte: [
          'Äußern Sie Ihre Meinung zum Einkaufen im Internet.',
          'Nennen Sie Gründe, warum immer mehr Menschen online einkaufen.',
          'Nennen Sie Nachteile für die Innenstädte und die Umwelt.',
          'Machen Sie Vorschläge, wie Geschäfte in der Innenstadt attraktiver werden können.'
        ],
        situation_ar: 'تكتب مساهمة في منتدى عن «التسوق عبر الإنترنت»: يطلب ناس أكثر فأكثر الملابس والأجهزة وحتى الطعام عبر الإنترنت. عبّر عن رأيك، واذكر أسباب انتشار ذلك، واذكر عيوبه لمراكز المدن وللبيئة، واقترح كيف تصبح المحلات في وسط المدينة أكثر جاذبية. لا تنسَ المقدمة والخاتمة. 150 كلمة على الأقل.',
        placeholder: 'Online oder im Laden?\n\nKleidung, Bücher, sogar Lebensmittel: …',
        pruefliste: ['Einleitung', 'Punkt 1: Meinung', 'Punkt 2: Gründe', 'Punkt 3: Nachteile für Städte und Umwelt', 'Punkt 4: Vorschläge für die Geschäfte', 'Schluss', 'mindestens 150 Wörter', 'Absätze + Konnektoren']
      },
      muster: {
        text: 'Online oder im Laden?\n\nKleidung, Bücher, sogar Lebensmittel: Heute kann man fast alles im Internet bestellen. Doch ist das wirklich eine gute Entwicklung? Hier ist meine Meinung dazu.\n\nIch selbst kaufe manche Dinge gern online, vor allem Technik und Bücher. Trotzdem sehe ich diese Entwicklung kritisch, denn sie hat ihren Preis.\n\nEs ist verständlich, dass immer mehr Menschen im Internet bestellen. Man kann rund um die Uhr einkaufen, Preise in wenigen Sekunden vergleichen und muss keine schweren Taschen tragen. Für Menschen, die auf dem Land wohnen oder nicht mobil sind, ist das ein großer Vorteil.\n\nAndererseits hat der Onlinehandel deutliche Nachteile. In vielen Innenstädten stehen Geschäfte leer, weil ihnen die Kunden fehlen. Außerdem verursachen die vielen Lieferwagen Verkehr und Abgase, und ein großer Teil der Waren wird zurückgeschickt und manchmal sogar vernichtet.\n\nDamit die Innenstädte lebendig bleiben, müssen die Geschäfte etwas bieten, was das Internet nicht kann: persönliche Beratung, Veranstaltungen oder ein kleines Café im Laden. Die Städte könnten kleine Läden außerdem finanziell unterstützen und Parkplätze in Grünflächen verwandeln, damit man gern durch die Straßen bummelt. In Kairo zum Beispiel sind die alten Märkte wie der Khan el-Khalili bis heute voller Menschen, weil man dort nicht nur einkauft, sondern auch Atmosphäre erlebt.\n\nIch bin überzeugt: Wenn die Läden kreativ sind, werden die Menschen auch in Zukunft gern in die Stadt gehen.',
        teile: [
          ['Einleitung', 'Heute kann man fast alles … bestellen. Doch ist das wirklich …?', 'سؤال يجذب القارئ ويقدّم الموضوع.'],
          ['Punkt 1: Meinung', 'Ich selbst kaufe … gern online … Trotzdem sehe ich … kritisch, denn …', 'رأي متوازن: تجربة شخصية ثم موقف نقدي.'],
          ['Punkt 2: Gründe', 'Es ist verständlich, dass … Für Menschen, die …, ist das …', 'ثلاثة أسباب وجملة وصل.'],
          ['Punkt 3: Nachteile', 'Andererseits … weil … Außerdem …', 'عيوب للمدن وللبيئة مع andererseits و außerdem.'],
          ['Punkt 4: Vorschläge', 'Damit …, müssen … · Die Städte könnten … · In Kairo …', 'اقتراحات بـ damit و Konjunktiv II، ومثال من مصر.'],
          ['Schluss', 'Ich bin überzeugt: Wenn …, werden …', 'خاتمة متفائلة بجملة شرطية.']
        ]
      }
    },

    // ================================================================== SCHREIBEN 2
    s2: {
      aufgabe: {
        key: 'goethe-b2-s2-3',
        situation: 'Ihre Hausverwaltung hat angekündigt, dass im nächsten Monat das Treppenhaus renoviert wird. Die Handwerker sollen zwei Wochen lang jeden Tag ab 7 Uhr arbeiten. Sie arbeiten im Nachtdienst und schlafen vormittags. Schreiben Sie an Frau Peters von der Hausverwaltung.',
        punkte: [
          'Bedanken Sie sich für die Information.',
          'Beschreiben Sie Ihre Situation.',
          'Fragen Sie nach einer Lösung.',
          'Machen Sie einen eigenen Vorschlag.'
        ],
        situation_ar: 'أعلنت إدارة العقار أن السلّم سيُجدَّد في الشهر القادم، وأن العمال سيعملون أسبوعين كل يوم من الساعة 7 صباحًا. أنت تعمل في الوردية الليلية وتنام قبل الظهر. اكتب إلى السيدة بيترز من إدارة العقار: اشكرها على المعلومة، وصِف وضعك، واسأل عن حل، واقترح أنت شيئًا. رتّب النقاط، ولا تنسَ التحية والختام. 100 كلمة على الأقل.',
        placeholder: 'Sehr geehrte Frau Peters,\n\nvielen Dank für Ihre Information über …',
        pruefliste: ['Anrede: Sehr geehrte Frau Peters,', 'Dank für die Information', 'eigene Situation (Nachtdienst)', 'Frage nach einer Lösung', 'eigener Vorschlag', 'Mit freundlichen Grüßen + Name', 'mindestens 100 Wörter', 'höfliche Bitten (Konjunktiv II)']
      },
      muster: {
        text: 'Sehr geehrte Frau Peters,\n\nvielen Dank für Ihre Information über die Renovierung des Treppenhauses. Ich freue mich, dass das Haus endlich modernisiert wird.\n\nAllerdings habe ich ein Problem: Ich arbeite als Krankenpfleger im Nachtdienst und komme erst gegen 7 Uhr morgens nach Hause. Wenn die Handwerker genau dann mit lauten Arbeiten beginnen, kann ich vor meiner nächsten Schicht kaum schlafen.\n\nDeshalb möchte ich Sie fragen, ob es möglich wäre, die besonders lauten Arbeiten auf den Nachmittag zu legen.\n\nFalls das nicht geht, hätte ich noch einen anderen Vorschlag: Könnten Sie mir vielleicht einen Plan schicken, an welchen Tagen direkt vor meiner Wohnung gearbeitet wird? Dann könnte ich an diesen Tagen bei meinem Bruder übernachten.\n\nVielen Dank im Voraus für Ihre Hilfe.\n\nMit freundlichen Grüßen\nMahmoud Saleh',
        teile: [
          ['Anrede + Dank', 'vielen Dank für Ihre Information … Ich freue mich, dass …', 'بداية إيجابية قبل عرض المشكلة.'],
          ['Situation', 'Allerdings habe ich ein Problem: … Wenn …, kann ich … kaum schlafen.', 'allerdings تنقل إلى المشكلة، و wenn تشرح النتيجة.'],
          ['Frage nach Lösung', 'Deshalb möchte ich Sie fragen, ob es möglich wäre, …', 'سؤال غير مباشر مهذب بـ ob و Konjunktiv II.'],
          ['Vorschlag', 'Falls das nicht geht, hätte ich … Könnten Sie mir vielleicht …?', 'حل بديل محدد، مع falls.'],
          ['Schluss', 'Vielen Dank im Voraus … · Mit freundlichen Grüßen', 'ختام رسمي.']
        ]
      }
    },

    // ================================================================== SPRECHEN 1
    sp1: {
      aufgabe: {
        situation_ar: 'اختر موضوعًا واحدًا: الموضوع 1 «التواصل مع الأسرة في الخارج» (صِف عدة أشكال، مثلًا على الإنترنت / صِف شكلًا واحدًا بالتفصيل / اذكر المزايا والعيوب وقيّمها) أو الموضوع 2 «قضاء الإجازة» (صِف إمكانيات مختلفة / اذكر المزايا والعيوب وقيّمها / صِف إمكانية واحدة بالتفصيل). قدّم عرضًا نحو 3 دقائق، ثم أجب عن الأسئلة.',
        themen: [
          { nr: 1, titel: 'Kontakt zur Familie im Ausland',
            punkte: ['Beschreiben Sie mehrere Formen (z. B. im Internet).', 'Beschreiben Sie eine Form genauer.', 'Nennen Sie Vor- und Nachteile und bewerten Sie diese.'],
            muster: 'Ich möchte heute über das Thema „Kontakt zur Familie im Ausland“ sprechen. Für viele Menschen, die wie ich in einem anderen Land leben, ist das sehr wichtig. Ich stelle zuerst verschiedene Formen vor, dann beschreibe ich eine Form genauer, und am Ende spreche ich über Vor- und Nachteile.\nFrüher hat man Briefe geschrieben, die oft wochenlang unterwegs waren, oder man hat teure Auslandsgespräche geführt. Heute gibt es viel mehr Möglichkeiten: Man kann Nachrichten und Sprachnachrichten über Messenger-Apps schicken, Videoanrufe machen oder Fotos in sozialen Netzwerken teilen. Und natürlich gibt es die schönste Form: sich persönlich zu besuchen.\nIch möchte jetzt genauer auf Videoanrufe eingehen. Meine Eltern leben in Mansura, im Norden Ägyptens. Jeden Freitag nach dem Mittagessen rufe ich sie per Video an, und meistens sitzen dann auch meine Geschwister und ihre Kinder dabei. Meine Mutter zeigt mir, was sie gekocht hat, und die Kinder singen mir manchmal Lieder vor, die sie in der Schule gelernt haben. So fühle ich mich, als wäre ich ein bisschen dabei.\nDiese Form hat viele Vorteile: Sie kostet fast nichts, man sieht die Gesichter und kann sogar zusammen feiern. Ein Nachteil ist allerdings, dass die Verbindung manchmal schlecht ist, vor allem bei meinen Großeltern auf dem Land. Außerdem ersetzt ein Bildschirm keine Umarmung. Manchmal fühle ich mich nach einem Anruf sogar einsamer als vorher. Trotzdem überwiegen für mich ganz klar die Vorteile.\nZusammenfassend kann man sagen, dass die Technik uns sehr hilft, die Familie nicht aus den Augen zu verlieren. Ein Besuch im Sommer ist aber durch nichts zu ersetzen. Vielen Dank fürs Zuhören.',
            fragen: [
              { wer: 'Partner', s: 'm', t: 'Wie oft fliegst du eigentlich nach Ägypten?', a: 'Normalerweise einmal im Jahr, meistens im Sommer, weil ich dann drei Wochen Urlaub nehmen kann. Leider sind die Flüge in den Ferien sehr teuer, deshalb buche ich immer schon im Januar.' },
              { wer: 'Prüferin', s: 'w', t: 'Glauben Sie, dass soziale Netzwerke Beziehungen eher stärken oder schwächen?', a: 'Ich denke, beides ist möglich. Sie helfen, in Kontakt zu bleiben. Aber wenn man nur noch Fotos likt, statt wirklich miteinander zu sprechen, wird die Beziehung oberflächlich.' }
            ] },
          { nr: 2, titel: 'Urlaub machen',
            punkte: ['Beschreiben Sie verschiedene Möglichkeiten.', 'Nennen Sie Vor- und Nachteile und bewerten Sie diese.', 'Beschreiben Sie eine Möglichkeit genauer.'],
            muster: 'Mein Vortrag beschäftigt sich mit dem Thema „Urlaub machen“. Ich stelle zuerst verschiedene Möglichkeiten vor, danach nenne ich Vor- und Nachteile und bewerte sie, und am Schluss beschreibe ich eine Möglichkeit genauer.\nViele Menschen buchen eine Pauschalreise, bei der Flug, Hotel und Essen schon organisiert sind. Andere reisen lieber individuell, planen alles selbst und übernachten in Ferienwohnungen. Sehr beliebt ist auch Camping, entweder im Zelt oder mit dem Wohnmobil. Und manche bleiben einfach zu Hause und machen Ausflüge in der Umgebung, was man heute „Urlaub auf Balkonien“ nennt.\nJede Form hat Vor- und Nachteile. Eine Pauschalreise ist bequem, und man muss sich um nichts kümmern. Allerdings lernt man das Land oft kaum kennen, weil man die meiste Zeit im Hotel verbringt. Individuelle Reisen sind abwechslungsreicher, aber die Planung kostet viel Zeit. Camping ist günstig, und man ist der Natur nah. Dafür ist es weniger komfortabel, besonders bei Regen. Urlaub zu Hause ist natürlich am billigsten und am umweltfreundlichsten, aber man erholt sich manchmal schlechter, weil der Alltag so nah ist. Ich persönlich halte die individuelle Reise für die interessanteste Form.\nDeshalb möchte ich sie genauer beschreiben. Letzten Herbst bin ich mit zwei Freunden durch Süditalien gereist. Wir haben ein Auto gemietet und jeden Abend spontan entschieden, wohin wir am nächsten Tag fahren. Wir haben in kleinen Pensionen übernachtet, in Familienrestaurants gegessen und sogar ein bisschen Italienisch gelernt. Natürlich ging nicht alles glatt: Einmal haben wir zwei Stunden lang ein Zimmer gesucht. Aber gerade solche Erlebnisse machen eine Reise unvergesslich.\nZum Schluss möchte ich sagen: Die beste Urlaubsform gibt es nicht. Es kommt darauf an, ob man sich erholen oder etwas erleben möchte. Vielen Dank für Ihre Aufmerksamkeit.',
            fragen: [
              { wer: 'Partnerin', s: 'w', t: 'Hattet ihr keinen Streit, wenn ihr jeden Tag neu entscheiden musstet?', a: 'Doch, ein- oder zweimal schon. Aber wir hatten eine Regel: Jeden Tag durfte ein anderer bestimmen. Das hat gut funktioniert.' },
              { wer: 'Prüfer', s: 'm', t: 'Sollten Billigflüge teurer werden, um die Umwelt zu schützen?', a: 'Das ist schwierig. Für die Umwelt wäre das sicher gut. Aber dann könnten sich viele Familien das Fliegen kaum noch leisten, zum Beispiel Menschen, die ihre Verwandten im Ausland besuchen wollen. Man müsste also gleichzeitig die Bahn billiger machen.' }
            ] }
        ],
        partner_frage: 'Zu Thema 1: Welche App benutzt du am liebsten, um mit deiner Familie zu sprechen?\nZu Thema 2: Du hast gesagt, dass Pauschalreisen bequem sind. Hast du selbst schon einmal eine gemacht?'
      }
    },

    // ================================================================== SPRECHEN 2
    sp2: {
      aufgabe: {
        situation: 'Diskutieren Sie mit Ihrer Partnerin / Ihrem Partner die Frage: „Sollten Noten in der Grundschule abgeschafft werden?“',
        punkte: ['Motivation der Kinder', 'Druck und Angst', 'Rückmeldung an die Eltern', 'Vergleichbarkeit der Leistungen', 'Wechsel auf die weiterführende Schule'],
        situation_ar: 'ناقش مع شريكك السؤال: «هل يجب إلغاء الدرجات في المدرسة الابتدائية؟». جوانب ممكنة: تحفيز الأطفال، والضغط والخوف، وإعلام الوالدين، ومقارنة المستويات، والانتقال إلى المدرسة الثانوية.',
        rollen: ['Ich bin A (dafür, beginnt) · أنا مع الإلغاء', 'Ich bin B (dagegen) · أنا ضد الإلغاء'],
        muster_ar: 'لاحظ: كل طرف يعترف بنقطة صحيحة عند الآخر (Da hast du nicht ganz unrecht · Das ist ein wichtiger Punkt)، ثم يضيف حجة جديدة. تجربة مصر تُذكر كمثال، وفي النهاية يقترح A حلًّا وسطًا (لا درجات في السنوات الثلاث الأولى).',
        dialog: [
          { s: 'A', f: 'Standpunkt', t: 'Ich finde, Noten in der Grundschule sollten abgeschafft werden. Kinder in diesem Alter sollten Freude am Lernen haben und keine Angst vor einer schlechten Note.' },
          { s: 'B', f: 'widersprechen', t: 'Das sehe ich anders. Noten zeigen den Kindern und den Eltern klar, wo sie stehen. Ohne Noten weiß doch niemand, ob ein Kind gut oder schlecht in Mathe ist.' },
          { s: 'A', f: 'Gegenargument', t: 'Doch, das geht auch ohne Zahlen. Viele Schulen schreiben schon heute Berichte, in denen genau steht, was ein Kind gut kann und woran es noch arbeiten muss. Das ist viel aussagekräftiger als eine Drei.' },
          { s: 'B', f: 'teilweise zustimmen + Einwand', t: 'Da hast du nicht ganz unrecht. Aber solche Berichte sind oft sehr allgemein formuliert. Da steht dann „bemüht sich“, und die Eltern wissen nicht, ob das gut oder schlecht ist.' },
          { s: 'A', f: 'zugeben + neues Argument', t: 'Das stimmt, die Lehrkräfte müssten lernen, klarer zu schreiben. Aber denk mal an die schwachen Schüler: Wer immer nur Vieren und Fünfen bekommt, verliert irgendwann ganz die Lust.' },
          { s: 'B', f: 'anerkennen + Gegenbeispiel', t: 'Das ist ein wichtiger Punkt. Andererseits motivieren Noten viele Kinder auch. Mein Sohn freut sich riesig, wenn er eine Eins schreibt, und strengt sich danach noch mehr an.' },
          { s: 'A', f: 'Zweifel', t: 'Für die guten Schüler ist das natürlich schön. Ich frage mich nur, ob sie dann lernen, weil sie etwas wissen wollen, oder nur für die Note.' },
          { s: 'B', f: 'nachfragen', t: 'Hm, gute Frage. Wie ist das eigentlich in Ägypten? Gibt es dort schon in der Grundschule Noten?' },
          { s: 'A', f: 'Beispiel aus Ägypten', t: 'Ja, und die Prüfungen spielen in Ägypten eine riesige Rolle. Viele Kinder haben schon in der Grundschule am Nachmittag Nachhilfe, weil die Eltern Angst vor schlechten Ergebnissen haben. Ich habe selbst erlebt, wie groß dieser Druck ist.' },
          { s: 'B', f: 'reagieren + Argument', t: 'Das klingt wirklich anstrengend, so weit sollte es nicht kommen. Trotzdem braucht man am Ende der Grundschule eine Grundlage, um zu entscheiden, welche Schule ein Kind danach besucht.' },
          { s: 'A', f: 'Kompromiss vorschlagen', t: 'Einverstanden, für diese Entscheidung braucht man klare Informationen. Vielleicht könnte man in den ersten drei Jahren auf Noten verzichten und erst in der vierten Klasse damit anfangen?' },
          { s: 'B', f: 'zustimmen', t: 'Das wäre ein Kompromiss, mit dem ich leben könnte. So haben die Kleinen Zeit, sich an die Schule zu gewöhnen.' },
          { s: 'A', f: 'zusammenfassen', t: 'Dann sind wir uns zumindest einig, dass Noten nicht zu früh beginnen sollten.' },
          { s: 'B', f: 'abschließen', t: 'Genau. Ob man sie ganz abschaffen sollte, sehen wir aber weiterhin unterschiedlich.' }
        ]
      }
    }
  };
})();
