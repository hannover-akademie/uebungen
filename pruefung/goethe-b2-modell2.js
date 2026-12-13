/* Goethe-Zertifikat B2 – Modell 2 (eigene Aufgaben im Prüfungsformat). Nur die Aufgaben; Erklärungen, Schritte und Redemittel kommen aus Modell 1. */
(function () {
  var M = window.HA_PRUEFUNG.modelle = window.HA_PRUEFUNG.modelle || {};
  M[2] = {
    // ================================================================== LESEN 1
    l1: { aufgabe: {
      anweisung: 'Sie lesen in einem Forum, wie Menschen ohne Flugzeug verreisen. Auf welche der vier Personen treffen die einzelnen Aussagen zu?\nDie Personen können mehrmals gewählt werden.',
      personen: [
        { b: 'a', name: 'Sophie', text: 'Seit drei Jahren fliege ich nicht mehr. Im letzten Sommer bin ich mit einem Interrail-Pass vier Wochen lang durch Europa gefahren: von Hamburg über Wien und Budapest bis nach Rumänien. Die Fahrt war für mich kein notwendiges Übel, sondern ein Teil des Urlaubs. Im Zug habe ich Leute aus der ganzen Welt kennengelernt, und mit einer Spanierin, die ich zwischen Wien und Budapest getroffen habe, schreibe ich heute noch. Billig war das allerdings nicht: Der Pass hat über 500 Euro gekostet, und manche Strecken musste ich zusätzlich reservieren. Ein Flug nach Bukarest wäre deutlich günstiger gewesen. Meine Eltern fanden die Reise übrigens viel zu gefährlich für eine junge Frau allein. Ich habe ihnen deshalb jeden Abend ein Foto geschickt, damit sie ruhig schlafen konnten.' },
        { b: 'b', name: 'Daniel', text: 'Mit zwei kleinen Kindern ist Fliegen für uns ohnehin stressig: das Warten am Flughafen, das viele Gepäck, der Druck auf den Ohren. Deshalb fahren wir seit Jahren mit dem Auto an die Ostsee, wo wir immer dieselbe Ferienwohnung mieten. Klar, das ist nicht besonders exotisch, aber die Kinder lieben den Strand, und wir sind in fünf Stunden da. Unterwegs machen wir immer an einem See Pause, das gehört inzwischen fest dazu. Ehrlich gesagt hat das wenig mit Klimaschutz zu tun, es ist einfach praktischer. Nächstes Jahr wollen wir aber zum ersten Mal mit dem Nachtzug nach Österreich fahren. Die Kinder sind jetzt schon ganz aufgeregt, weil sie in einem Abteil mit Betten schlafen dürfen.' },
        { b: 'c', name: 'Renate', text: 'Mit 67 habe ich mir einen lang gehegten Wunsch erfüllt: eine Radtour entlang der Donau, von Passau bis nach Wien. Mein Mann wollte nicht mit, also bin ich mit einer Freundin gefahren. Das Gepäck wurde von Hotel zu Hotel transportiert, sodass wir nur eine kleine Tasche dabeihatten. Jeden Tag sind wir etwa 50 Kilometer gefahren, mit vielen Pausen in Cafés und kleinen Dörfern. In diesen zwei Wochen habe ich mehr von der Landschaft gesehen als auf allen Flugreisen davor zusammen. Am Anfang hatte ich ein bisschen Sorge, ob meine Kondition reicht, aber mit dem Elektrofahrrad war das gar kein Problem. Mein Arzt war übrigens begeistert.' },
        { b: 'd', name: 'Malik', text: 'Beruflich muss ich oft nach Paris oder Brüssel. Früher bin ich immer geflogen, heute nehme ich fast nur noch den Zug. Das war ursprünglich eine Vorgabe meiner Firma, die ihre Klimabilanz verbessern will, aber inzwischen bin ich selbst überzeugt. Von Köln nach Paris brauche ich mit dem Schnellzug gut drei Stunden, von Stadtmitte zu Stadtmitte. Mit dem Flugzeug ist man, wenn man die Fahrt zum Flughafen und die Sicherheitskontrolle mitrechnet, kaum schneller. Und im Zug kann ich in Ruhe arbeiten. Privat sieht es anders aus: Meine Familie lebt in Marokko, und dorthin fliege ich weiterhin zweimal im Jahr. Mit Zug und Fähre wäre ich fast drei Tage unterwegs.' }
      ],
      beispiel: { nr: 0, t: 'Wer verbringt den Urlaub seit Jahren am selben Ort?', l: 'b' },
      items: [
        { nr: 1, t: 'Wer hat auf der Reise neue Kontakte geknüpft?', l: 'a', beleg: 'mit einer Spanierin, die ich zwischen Wien und Budapest getroffen habe, schreibe ich heute noch.', ar: 'صوفي: تعرّفت في القطار على إسبانية وما زالت تراسلها. ريناته سافرت مع صديقة تعرفها من قبل.' },
        { nr: 2, t: 'Wer verzichtet nicht vollständig auf das Fliegen?', l: 'd', beleg: 'Meine Familie lebt in Marokko, und dorthin fliege ich weiterhin zweimal im Jahr.', ar: 'مالك: يسافر بالقطار للعمل، لكنه ما زال يطير إلى المغرب مرتين في السنة.' },
        { nr: 3, t: 'Wer sagt, dass Umweltschutz bei der Entscheidung kaum eine Rolle spielt?', l: 'b', beleg: 'Ehrlich gesagt hat das wenig mit Klimaschutz zu tun, es ist einfach praktischer.', ar: 'دانيال: السيارة أكثر عملية، وحماية المناخ ليست السبب («wenig mit Klimaschutz zu tun»).' },
        { nr: 4, t: 'Wer hatte Zweifel, ob die eigenen Kräfte ausreichen?', l: 'c', beleg: 'Am Anfang hatte ich ein bisschen Sorge, ob meine Kondition reicht …', ar: 'ريناته: «Kondition» = اللياقة، أي القوة البدنية.' },
        { nr: 5, t: 'Wer hat für die Reise mehr bezahlt, als ein Flug gekostet hätte?', l: 'a', beleg: 'Ein Flug nach Bukarest wäre deutlich günstiger gewesen.', ar: 'صوفي: تذكرة القطار أكثر من 500 يورو، والطيران كان سيكون أرخص.' },
        { nr: 6, t: 'Wer wurde ursprünglich vom Arbeitgeber zu der Entscheidung gebracht?', l: 'd', beleg: 'Das war ursprünglich eine Vorgabe meiner Firma …', ar: 'مالك: «Vorgabe meiner Firma» = تعليمات الشركة. لاحقًا اقتنع بنفسه.' },
        { nr: 7, t: 'Wer musste sich unterwegs nicht um das Gepäck kümmern?', l: 'c', beleg: 'Das Gepäck wurde von Hotel zu Hotel transportiert …', ar: 'ريناته: الحقائب نُقلت من فندق إلى فندق. دانيال يذكر الحقائب أيضًا، لكن كمشكلة في المطار.' },
        { nr: 8, t: 'Wer plant eine Reise, auf die sich die Kinder schon freuen?', l: 'b', beleg: 'Die Kinder sind jetzt schon ganz aufgeregt, weil sie in einem Abteil mit Betten schlafen dürfen.', ar: 'دانيال: رحلة قطار ليلي إلى النمسا في العام القادم.' },
        { nr: 9, t: 'Wer musste die Familie während der Reise beruhigen?', l: 'a', beleg: 'Ich habe ihnen deshalb jeden Abend ein Foto geschickt, damit sie ruhig schlafen konnten.', ar: 'صوفي: والداها خافا عليها، فكانت ترسل لهما صورة كل مساء.' }
      ]
    } },

    // ================================================================== LESEN 2
    l2: { aufgabe: {
      anweisung: 'Sie lesen in einer Zeitschrift einen Artikel über Schlaf und Gedächtnis. Welche Sätze a–h passen in die Lücken 10–15?\nZwei Sätze passen nicht. Die Lösung zur Lücke 0 ist das Beispiel.',
      titel: 'Gut geschlafen ist halb gelernt',
      text: 'Wer für eine Prüfung lernt, verzichtet oft auf Schlaf. Bis spät in die Nacht sitzen Schülerinnen und Studenten über ihren Büchern, in der Hoffnung, so möglichst viel Stoff in den Kopf zu bekommen. {{0}} Denn der Schlaf spielt eine zentrale Rolle dafür, dass wir uns an Gelerntes erinnern.\nWährend wir schlafen, ist unser Gehirn keineswegs untätig. {{10}} Dabei werden wichtige Informationen vom Kurzzeitgedächtnis ins Langzeitgedächtnis übertragen, während Unwichtiges gelöscht wird. Forscher vergleichen diesen Vorgang gern mit dem Aufräumen eines Schreibtisches nach einem langen Arbeitstag.\nIn einem bekannten Experiment lernten zwei Gruppen am Abend Wortpaare auswendig. Die eine Gruppe durfte danach normal schlafen, die andere musste die ganze Nacht wach bleiben. {{11}} Selbst nachdem die zweite Gruppe in den folgenden Nächten Schlaf nachgeholt hatte, konnte sie diesen Rückstand nicht mehr aufholen.\nBesonders wichtig scheint die Tiefschlafphase zu sein, die vor allem in der ersten Hälfte der Nacht auftritt. {{12}} Wer also sehr spät ins Bett geht und früh aufstehen muss, verkürzt genau die Phase, die für das Lernen entscheidend ist.\nAuch ein kurzer Mittagsschlaf kann helfen. {{13}} Allerdings sollte der Mittagsschlaf nicht länger als 30 Minuten dauern. Sonst fällt man in den Tiefschlaf und fühlt sich nach dem Aufwachen eher müde als erfrischt.\nUnd wie steht es mit dem Lernen im Schlaf, etwa mit Vokabeln vom Kopfhörer? {{14}} Neue Wörter oder Fakten können wir im Schlaf nicht aufnehmen. Was jedoch zu funktionieren scheint: Wenn man tagsüber gelernte Inhalte nachts leise noch einmal vorgespielt bekommt, werden sie teilweise besser behalten.\nFür die Prüfungsvorbereitung bedeutet das: Lieber regelmäßig über mehrere Wochen lernen und vor der Prüfung ausreichend schlafen, als die letzte Nacht durchzuarbeiten. {{15}}',
      beispiel: { l: 0, o: ['Doch genau diese Strategie kann sich als Fehler erweisen.'] },
      woerter: [
        'Am nächsten Tag erinnerten sich die Ausgeschlafenen an deutlich mehr Wortpaare.',
        'Deshalb empfehlen Ärzte, vor einer Prüfung mindestens zwölf Stunden zu schlafen.',
        'Hier müssen Fachleute die Hoffnungen vieler Schüler leider enttäuschen.',
        'Im Gegenteil: Es verarbeitet die Erlebnisse und Informationen des Tages.',
        'Wer ausgeschlafen ist, kann sich in der Prüfung außerdem besser konzentrieren.',
        'Die Gruppe ohne Schlaf schnitt dagegen erstaunlicherweise besser ab.',
        'In dieser Zeit speichert das Gehirn vor allem Fakten und Vokabeln.',
        'Studien zeigen, dass schon ein Nickerchen von wenigen Minuten das Gedächtnis stärkt.'
      ],
      items: [
        { nr: 10, l: 'd', ar: 'قبلها: الدماغ ليس خاملًا («keineswegs untätig»). «Im Gegenteil: Es verarbeitet …» = بل على العكس يعالج معلومات اليوم، وبعدها «Dabei» تشرح كيف.' },
        { nr: 11, l: 'a', ar: 'قبلها: مجموعة نامت ومجموعة سهرت. النتيجة: النائمون تذكّروا أكثر. وبعدها «diesen Rückstand» = هذا التأخر الذي عند المجموعة الثانية.' },
        { nr: 12, l: 'g', ar: '«In dieser Zeit» = في مرحلة النوم العميق المذكورة قبلها. وبعدها: من ينام متأخرًا يقصّر هذه المرحلة.' },
        { nr: 13, l: 'h', ar: 'قبلها: القيلولة تساعد. h تؤكد ذلك بدراسات، وبعدها «Allerdings» = لكن بشرط: لا تزيد عن 30 دقيقة.' },
        { nr: 14, l: 'c', ar: 'السؤال: هل يمكن التعلم أثناء النوم؟ الجواب: خيبة أمل («enttäuschen»)، ثم الشرح: لا نستطيع أن نستقبل كلمات جديدة.' },
        { nr: 15, l: 'e', ar: 'الخلاصة: نم جيدًا قبل الامتحان. e تضيف ميزة أخرى («außerdem»): التركيز في الامتحان. b مبالغة (12 ساعة)، و f عكس التجربة.' }
      ]
    } },

    // ================================================================== LESEN 3
    l3: { aufgabe: {
      anweisung: 'Sie lesen in einer Zeitung einen Artikel über ein Nachbarschaftsprojekt. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.',
      texte: [{
        quelle: 'aus einer Regionalzeitung (für das Training geschrieben)',
        titel: 'Leihoma gesucht',
        text: 'Kassel. Jeden Dienstagnachmittag klingelt Gisela Hartmann bei Familie Okafor. Kaum ist die Tür offen, laufen ihr der sechsjährige Samuel und seine kleine Schwester Grace entgegen. Gisela Hartmann ist nicht ihre Großmutter, jedenfalls nicht im biologischen Sinne. Sie ist eine sogenannte Leihoma, vermittelt vom Mehrgenerationenhaus im Stadtteil.\nDie Idee ist einfach: Viele junge Familien leben weit entfernt von den eigenen Eltern; die Großeltern wohnen in einer anderen Stadt oder sogar in einem anderen Land. Gleichzeitig gibt es viele ältere Menschen, die gern Zeit mit Kindern verbringen würden, aber keine eigenen Enkel haben oder sie selten sehen. „Wir bringen beide Seiten zusammen“, erklärt Monika Seidel, die das Projekt vor sechs Jahren gegründet hat. Inzwischen hat sie über 120 Paare vermittelt.\nBevor eine Leihoma oder ein Leihopa eine Familie kennenlernt, führt Seidel mit beiden Seiten ausführliche Gespräche. Die Ehrenamtlichen müssen außerdem ein polizeiliches Führungszeugnis vorlegen und an einem Erste-Hilfe-Kurs für Kinder teilnehmen. „Die Eltern vertrauen uns ihr Wertvollstes an. Da dürfen wir keine Fehler machen.“ Das erste Treffen findet immer im Mehrgenerationenhaus statt; erst danach entscheiden beide Seiten, ob sie es miteinander versuchen wollen.\nGeld bekommen die Leihgroßeltern nicht. Die Familien zahlen nur die Fahrtkosten und, wenn man gemeinsam etwas unternimmt, den Eintritt in den Zoo oder ins Schwimmbad. „Wenn Geld im Spiel wäre, wäre es eine Babysitter-Stelle“, sagt Seidel. „Uns geht es aber um eine Beziehung, die über Jahre wächst.“\nFür Gisela Hartmann, die vor ihrer Rente als Krankenschwester gearbeitet hat, ist der Dienstag der schönste Tag der Woche. Ihr eigener Sohn lebt mit seiner Familie in Kanada, die Enkel sieht sie höchstens einmal im Jahr. „Mit Samuel und Grace erlebe ich jetzt, wie Kinder groß werden. Das hätte ich sonst verpasst.“ Und die Eltern? Mutter Blessing Okafor, die als Ärztin im Schichtdienst arbeitet, ist vor allem für die Verlässlichkeit dankbar. Noch wichtiger sei aber etwas anderes: „Meine Kinder lernen von Gisela Dinge, die ich ihnen gar nicht beibringen kann: alte Kinderlieder, wie man Marmelade kocht, wie das Leben ohne Handy war.“\nNicht jede Vermittlung ist allerdings ein Erfolg. Etwa jede fünfte Verbindung endet in den ersten Monaten wieder, meistens, weil die Vorstellungen zu unterschiedlich waren. Manche Familien erwarten eine Betreuung an mehreren Tagen pro Woche, während die Senioren eher an gelegentliche Besuche gedacht hatten. Seidel bespricht diese Erwartungen deshalb heute gleich beim ersten Gespräch.\nInzwischen ist die Warteliste lang, allerdings auf der Seite der Familien. „Wir suchen dringend Leihgroßeltern“, sagt Seidel, „gerade auch Männer. Viele Kinder würden sich über einen Leihopa freuen.“',
        beispiel: { nr: 0, t: 'Gisela Hartmann …', o: ['ist die Großmutter von Samuel.', 'besucht die Familie Okafor regelmäßig.', 'arbeitet im Mehrgenerationenhaus.'], l: 1 },
        items: [
          { nr: 16, t: 'Das Projekt richtet sich an …', o: ['Familien, deren Großeltern weit weg wohnen.', 'Senioren, die Geld dazuverdienen möchten.', 'Kinder, die Hilfe in der Schule brauchen.'], l: 0,
            beleg: 'Viele junge Familien leben weit entfernt von den eigenen Eltern …',
            ar: 'المشروع للأسر التي يعيش أجداد أطفالها بعيدًا، ولكبار السن الذين يريدون قضاء وقت مع الأطفال. لا يوجد أجر (الخيار b).' },
          { nr: 17, t: 'Bevor die Leihgroßeltern eine Familie besuchen, …', o: ['müssen sie eine Prüfung als Erzieher ablegen.', 'treffen sie die Kinder zuerst bei der Familie zu Hause.', 'müssen sie bestimmte Voraussetzungen erfüllen.'], l: 2,
            beleg: 'Die Ehrenamtlichen müssen außerdem ein polizeiliches Führungszeugnis vorlegen und an einem Erste-Hilfe-Kurs für Kinder teilnehmen.',
            ar: 'شهادة حسن سير وسلوك ودورة إسعافات أولية = شروط. اللقاء الأول في بيت الأجيال، لا في بيت الأسرة.' },
          { nr: 18, t: 'Die Leihgroßeltern …', o: ['bekommen einen kleinen Stundenlohn.', 'arbeiten ohne Bezahlung.', 'zahlen den Eintritt für die Kinder.'], l: 1,
            beleg: 'Geld bekommen die Leihgroßeltern nicht. Die Familien zahlen nur die Fahrtkosten …',
            ar: 'لا يحصلون على أجر. الأسرة تدفع المواصلات والتذاكر، لا الأجداد (الخيار c عكس النص).' },
          { nr: 19, t: 'Für Blessing Okafor ist besonders wichtig, dass …', o: ['ihre Kinder von Gisela Neues lernen.', 'Gisela früher Krankenschwester war.', 'sie mehr Zeit für ihren Beruf hat.'], l: 0,
            beleg: 'Noch wichtiger sei aber etwas anderes: „Meine Kinder lernen von Gisela Dinge, die ich ihnen gar nicht beibringen kann …“',
            ar: '«noch wichtiger» = الأهم من الاعتمادية: ما يتعلمه الأطفال من غيزيلا.' },
          { nr: 20, t: 'Manche Vermittlungen scheitern, weil …', o: ['die Kinder die Senioren nicht mögen.', 'die Familien zu wenig Zeit haben.', 'beide Seiten unterschiedliche Erwartungen haben.'], l: 2,
            beleg: 'meistens, weil die Vorstellungen zu unterschiedlich waren.',
            ar: '«Vorstellungen» = توقعات: الأسرة تريد عدة أيام، والجدة تفكر في زيارات متباعدة.' },
          { nr: 21, t: 'Zurzeit …', o: ['melden sich vor allem Männer als Leihopas.', 'gibt es mehr interessierte Familien als Leihgroßeltern.', 'nimmt das Projekt keine neuen Familien mehr auf.'], l: 1,
            beleg: 'Inzwischen ist die Warteliste lang, allerdings auf der Seite der Familien. „Wir suchen dringend Leihgroßeltern“ …',
            ar: 'قائمة الانتظار طويلة من جهة الأسر، أي أن الأسر أكثر من الأجداد. والرجال مطلوبون لأنهم قليلون (الخيار a عكس ذلك).' }
        ]
      }]
    } },

    // ================================================================== LESEN 4
    l4: { aufgabe: {
      anweisung: 'Sie lesen in einer Zeitschrift Meinungsäußerungen zu einem Tempolimit auf Autobahnen. Welche Äußerung passt zu welcher Überschrift?\nEine Äußerung passt nicht. Die Äußerung a ist das Beispiel und kann nicht noch einmal verwendet werden.',
      beispiel: { nr: 0, t: 'Ein Tempolimit kann Leben retten', l: 'a' },
      items: [
        { nr: 22, t: 'Schon heute ist freie Fahrt die Ausnahme', l: 'd', ar: 'رولف: على أغلب الطرق السريعة توجد حدود للسرعة بالفعل، والقيادة الحرة ممكنة ليلًا فقط.' },
        { nr: 23, t: 'Flexible Regeln statt einer festen Grenze', l: 'h', ar: 'بيتر: لوحات مرنة تغيّر السرعة حسب الطقس والمرور.' },
        { nr: 24, t: 'Wer langsamer fährt, kommt entspannter an', l: 'c', ar: 'ميرفه: تقود بسرعة 120، فتوفّر البنزين وتصل أكثر هدوءًا.' },
        { nr: 25, t: 'Der Staat soll den Fahrern vertrauen', l: 'e', ar: 'أولريكه: السائق الخبير يقرر بنفسه، ولا يجب أن تفرض الدولة كل التفاصيل.' },
        { nr: 26, t: 'Eine schnelle und günstige Maßnahme für das Klima', l: 'f', ar: 'يوناس: المناخ، وتكلفة قليلة جدًّا («ein paar neue Schilder»).' },
        { nr: 27, t: 'Für Fahranfänger ist das hohe Tempo eine Belastung', l: 'g', ar: 'ياسمين: تخاف عندما تقترب سيارة بسرعة 200، وهذا مرهق للسائقين الجدد. رأي هولغر (b) عن صناعة السيارات لا يناسب أي عنوان.' }
      ],
      anzeigen: [
        { b: 'a', titel: 'Karin, Bochum', text: 'Ich bin Notärztin und habe zu viele schwere Unfälle auf der Autobahn gesehen. Bei hohem Tempo hat man kaum eine Chance, rechtzeitig zu bremsen, und die Verletzungen sind viel schwerer. Alle Länder um uns herum haben ein Tempolimit. Ich verstehe nicht, warum wir so lange zögern, wenn man damit Menschenleben retten könnte.' },
        { b: 'b', titel: 'Holger, Wolfsburg', text: 'Ich arbeite in der Autoindustrie und mache mir Sorgen um das Image der deutschen Autos. Unsere Fahrzeuge sind weltweit dafür bekannt, dass man mit ihnen sicher schnell fahren kann. Wenn das in Deutschland selbst nicht mehr erlaubt ist, verlieren wir ein wichtiges Verkaufsargument.' },
        { b: 'c', titel: 'Merve, Frankfurt', text: 'Ich fahre jeden Tag 80 Kilometer zur Arbeit. Seit ich freiwillig nur noch 120 fahre, verbrauche ich fast zwei Liter weniger Benzin auf 100 Kilometer. Ich komme gerade mal fünf Minuten später an, aber viel ruhiger. Probieren Sie es einfach einmal aus!' },
        { b: 'd', titel: 'Rolf, Rostock', text: 'Was soll die ganze Diskussion? Auf den meisten Autobahnabschnitten gibt es doch längst Geschwindigkeitsbeschränkungen, wegen Baustellen oder starkem Verkehr. Wirklich frei fahren kann man ohnehin nur noch nachts oder auf wenigen Strecken. In der Praxis würde sich also kaum etwas ändern.' },
        { b: 'e', titel: 'Ulrike, Kiel', text: 'Für mich ist das eine Frage der Freiheit. Ich bin eine erfahrene Fahrerin und kann selbst entscheiden, welche Geschwindigkeit angemessen ist. Der Staat sollte den Bürgern nicht jedes Detail vorschreiben. Wer unsicher fährt, baut auch bei Tempo 130 einen Unfall.' },
        { b: 'f', titel: 'Jonas, Freiburg', text: 'Mir geht es vor allem ums Klima. Der Verkehr ist einer der wenigen Bereiche, in denen der CO2-Ausstoß in den letzten Jahren kaum gesunken ist. Ein Tempolimit würde sofort wirken und praktisch nichts kosten; man braucht nur ein paar neue Schilder.' },
        { b: 'g', titel: 'Yasmin, Hamburg', text: 'Als ich nach Deutschland kam, war ich schockiert, dass man hier so schnell fahren darf. Inzwischen habe ich selbst einen Führerschein, aber ich habe immer noch Angst, wenn ein Wagen mit 200 Stundenkilometern von hinten heranrast. Gerade für Fahranfänger ist das sehr stressig.' },
        { b: 'h', titel: 'Peter, Stuttgart', text: 'Ein generelles Limit halte ich für übertrieben. Sinnvoller wären elektronische Anzeigen, die die erlaubte Geschwindigkeit je nach Wetter und Verkehr anpassen: bei Regen oder dichtem Verkehr 100, nachts auf einer leeren Strecke keine Grenze.' }
      ]
    } },

    // ================================================================== LESEN 5
    l5: { aufgabe: {
      anweisung: 'Sie lesen eine Betriebsvereinbarung zur Gleitzeit. Welche Überschriften aus dem Inhaltsverzeichnis passen zu den Paragrafen?\nVier Überschriften werden nicht gebraucht.',
      ueberschriften: ['Geltungsbereich', 'Kernarbeitszeit', 'Erfassung der Arbeitszeit', 'Plus- und Minusstunden', 'Pausen', 'Arbeit am Wochenende', 'Urlaubsplanung', 'Krankheit'],
      beispiel: { titel: 'Paragraf 1', text: '(1) Diese Vereinbarung gilt für alle Beschäftigten der Firma Lindner GmbH am Standort Bremen. (2) Ausgenommen sind Auszubildende im ersten Lehrjahr sowie Mitarbeitende im Schichtdienst der Produktion.', l: 'a' },
      items: [
        { nr: 28, titel: 'Paragraf 2', l: 'b', text: '(1) Montags bis donnerstags müssen alle Beschäftigten zwischen 9:30 und 15:00 Uhr anwesend sein, freitags zwischen 9:30 und 12:00 Uhr. (2) Außerhalb dieser Zeiten können Beginn und Ende der täglichen Arbeit frei gewählt werden, frühestens jedoch ab 6:30 Uhr und spätestens bis 20:00 Uhr. (3) Ausnahmen von der Anwesenheitspflicht sind vorher mit der oder dem Vorgesetzten abzustimmen.', ar: 'الفقرة عن الأوقات التي يجب أن يكون فيها الجميع موجودين («anwesend sein») = Kernarbeitszeit.' },
        { nr: 29, titel: 'Paragraf 4', l: 'd', text: '(1) Am Monatsende dürfen höchstens 40 Stunden mehr oder 10 Stunden weniger gearbeitet worden sein, als vertraglich vereinbart ist. (2) Darüber hinausgehende Stunden verfallen, wenn sie nicht vorher von der Abteilungsleitung genehmigt wurden. (3) Ein Guthaben kann in Form von ganzen oder halben freien Tagen ausgeglichen werden; dafür ist ein Antrag mindestens drei Tage im Voraus zu stellen.', ar: 'ساعات زائدة أو ناقصة («mehr oder weniger gearbeitet»، «Guthaben») = Plus- und Minusstunden. «freie Tage» فخ: الفقرة لا تتكلم عن الإجازة السنوية.' },
        { nr: 30, titel: 'Paragraf 5', l: 'e', text: '(1) Wer mehr als sechs Stunden arbeitet, muss eine Unterbrechung von mindestens 30 Minuten einlegen, bei mehr als neun Stunden von 45 Minuten. (2) Diese Unterbrechung kann frei zwischen 11:30 und 14:30 Uhr gelegt werden. (3) Die Zeiten werden automatisch abgezogen, auch wenn das Ausstempeln vergessen wurde.', ar: 'استراحة 30 أو 45 دقيقة = Pausen. «Ausstempeln» فخ: الفقرة لا تتكلم عن تسجيل وقت العمل عمومًا.' }
      ]
    } },

    // ================================================================== HÖREN 1
    h1: { aufgabe: {
      texte: [
        { titel: 'Beispiel', max: 1, lines: [
          { s: 'w', n: 'Jana', t: 'Felix, kommst du mit in die Kantine?' },
          { s: 'm', n: 'Felix', t: 'Heute nicht, ich habe mir Essen von zu Hause mitgebracht. Seit die Preise im Januar gestiegen sind, koche ich abends einfach mehr und nehme den Rest am nächsten Tag mit.' },
          { s: 'w', n: 'Jana', t: 'Verstehe. Na dann, bis später!' }
        ],
          beispiel: [
            { nr: '01', typ: 'rf', t: 'Der Mann isst heute in der Kantine.', l: 'F' },
            { nr: '02', t: 'Warum bringt der Mann Essen mit?', o: ['Es schmeckt ihm besser.', 'Die Kantine ist teurer geworden.', 'Er macht eine Diät.'], l: 1 }
          ],
          items: [] },
        { titel: 'Text 1', max: 1, lines: [
          { s: 'w', n: 'Frau Lindemann', t: 'Herr Vogel, gut, dass ich Sie sehe! Ich habe gestern ein Paket für Sie angenommen.' },
          { s: 'm', n: 'Herr Vogel', t: 'Ach, wie nett von Ihnen! Das sind bestimmt die Schuhe für meine Tochter. Eigentlich sollten die erst am Freitag kommen.' },
          { s: 'w', n: 'Frau Lindemann', t: 'Ich bin heute bis drei Uhr zu Hause, danach muss ich zum Arzt. Sie können es aber auch heute Abend abholen, so ab sieben.' },
          { s: 'm', n: 'Herr Vogel', t: 'Ich komme heute leider erst gegen neun aus dem Büro. Wäre es auch morgen früh in Ordnung, so um halb acht?' },
          { s: 'w', n: 'Frau Lindemann', t: 'Kein Problem, ich bin Frühaufsteherin.' }
        ],
          items: [
            { nr: 1, typ: 'rf', t: 'Das Paket ist früher gekommen als erwartet.', l: 'R', ar: '«Eigentlich sollten die erst am Freitag kommen» = كان من المفترض أن يصل يوم الجمعة، فوصل قبل ذلك.' },
            { nr: 2, typ: 'abc', t: 'Wann holt der Mann das Paket ab?', o: ['heute vor 15 Uhr', 'heute Abend', 'morgen früh'], l: 2, ar: 'يعود من المكتب الساعة التاسعة مساءً، فيقترح «morgen früh … um halb acht»، والجارة توافق.' }
          ] },
        { titel: 'Text 2', max: 1, lines: [
          { s: 'w', n: 'Praxis Dr. Schuster', t: 'Guten Tag, hier ist die Praxis Dr. Schuster für Frau Demir. Ihr Termin am Donnerstag um 10 Uhr muss leider ausfallen, weil Frau Dr. Schuster an diesem Tag auf einer Fortbildung ist. Wir können Ihnen Montag um 8:15 Uhr oder Mittwoch um 16:30 Uhr anbieten. Ihr Rezept liegt übrigens schon fertig an der Anmeldung und kann jederzeit abgeholt werden. Bitte melden Sie sich, welcher Termin Ihnen passt, am besten vormittags. Nachmittags ist unser Telefon oft besetzt. Vielen Dank!' }
        ],
          items: [
            { nr: 3, typ: 'rf', t: 'Die Patientin muss für das Rezept einen neuen Termin vereinbaren.', l: 'F', ar: 'الوصفة جاهزة عند الاستقبال ويمكن أخذها في أي وقت، دون موعد.' },
            { nr: 4, typ: 'abc', t: 'Warum fällt der Termin aus?', o: ['Die Ärztin ist krank.', 'Die Ärztin nimmt an einer Weiterbildung teil.', 'Die Praxis wird renoviert.'], l: 1, ar: '«Fortbildung» = Weiterbildung = دورة تدريبية.' }
          ] },
        { titel: 'Text 3', max: 1, lines: [
          { s: 'w', n: 'Mira', t: 'Jonas, kannst du mir am Samstag beim Umzug helfen?' },
          { s: 'm', n: 'Jonas', t: 'Am Samstag? Eigentlich wollte ich mit Paul zum Fußball. Wie viel Zeug hast du denn?' },
          { s: 'w', n: 'Mira', t: 'Nicht viel. Aber das Sofa ist schwer, und die neue Wohnung ist im vierten Stock ohne Aufzug.' },
          { s: 'm', n: 'Jonas', t: 'Oje. Weißt du was? Das Spiel fängt erst um sechs an. Wenn wir um neun anfangen, schaffen wir das bis zum Nachmittag. Ich bringe Paul einfach mit, dann geht es schneller.' },
          { s: 'w', n: 'Mira', t: 'Super! Dann bestelle ich danach Pizza für alle.' }
        ],
          items: [
            { nr: 5, typ: 'rf', t: 'Jonas sagt Mira ab, weil er zum Fußball geht.', l: 'F', ar: 'يونس يساعد في الصباح، والمباراة في السادسة مساءً. هو لا يرفض.' },
            { nr: 6, typ: 'abc', t: 'Was schlägt Jonas vor?', o: ['das Sofa zu verkaufen', 'einen Freund mitzubringen', 'den Umzug zu verschieben'], l: 1, ar: '«Ich bringe Paul einfach mit» = سيُحضر صديقه باول.' }
          ] },
        { titel: 'Text 4', max: 1, lines: [
          { s: 'w', n: 'Durchsage', t: 'Information zu ICE 578 nach Hamburg, planmäßige Abfahrt 14:12 Uhr: Wegen einer technischen Störung hat dieser Zug heute circa 40 Minuten Verspätung. Fahrgäste nach Hamburg können alternativ den Regionalexpress um 14:20 Uhr von Gleis 5 bis Hannover nutzen und dort in den Intercity um 15:48 Uhr umsteigen. Ihre Fahrkarten behalten ihre Gültigkeit. Das Bordrestaurant im ICE 578 ist heute leider geschlossen. Wir bitten um Entschuldigung.' }
        ],
          items: [
            { nr: 7, typ: 'rf', t: 'Der ICE fährt heute später ab.', l: 'R', ar: '«circa 40 Minuten Verspätung» = تأخير نحو 40 دقيقة. القطار لا يُلغى.' },
            { nr: 8, typ: 'abc', t: 'Was erfahren die Fahrgäste?', o: ['Sie können ohne neue Fahrkarte eine andere Verbindung nehmen.', 'Sie bekommen einen Gutschein für das Bordrestaurant.', 'Sie müssen in Hannover eine neue Fahrkarte kaufen.'], l: 0, ar: '«Ihre Fahrkarten behalten ihre Gültigkeit» = التذاكر تبقى صالحة للطريق البديل. المطعم مغلق.' }
          ] },
        { titel: 'Text 5', max: 1, lines: [
          { s: 'm', n: 'Herr Krause', t: 'Frau Nowak, haben Sie schon das Ergebnis der Umfrage zum Betriebsausflug gesehen?' },
          { s: 'w', n: 'Frau Nowak', t: 'Ja, die meisten wollen eine Schiffsfahrt auf dem Rhein. Ich hätte ja lieber eine Wanderung gemacht.' },
          { s: 'm', n: 'Herr Krause', t: 'Das Problem ist, dass einige Kollegen nicht gut zu Fuß sind. Herr Becker zum Beispiel ist gerade am Knie operiert worden.' },
          { s: 'w', n: 'Frau Nowak', t: 'Stimmt, daran habe ich gar nicht gedacht. Dann ist das Schiff wohl wirklich die beste Lösung. Und danach gehen wir in Bacharach essen?' },
          { s: 'm', n: 'Herr Krause', t: 'Genau, das Restaurant habe ich schon reserviert.' }
        ],
          items: [
            { nr: 9, typ: 'rf', t: 'Die Frau hätte einen anderen Ausflug bevorzugt.', l: 'R', ar: '«Ich hätte ja lieber eine Wanderung gemacht» = كانت تفضّل المشي في الطبيعة. بعد ذلك فقط وافقت.' },
            { nr: 10, typ: 'abc', t: 'Warum ist die Wanderung keine gute Idee?', o: ['Das Wetter ist zu schlecht.', 'Nicht alle können gut laufen.', 'Sie ist zu teuer.'], l: 1, ar: '«einige Kollegen nicht gut zu Fuß» ومثال الزميل الذي أُجريت له عملية في الركبة.' }
          ] }
      ]
    } },

    // ================================================================== HÖREN 2
    h2: { aufgabe: {
      anweisung: 'Sie hören im Radio ein Interview mit einer Försterin. Sie hören den Text zweimal. Wählen Sie bei jeder Aufgabe die richtige Lösung.\nLesen Sie jetzt die Aufgaben 11 bis 16. Dazu haben Sie 90 Sekunden Zeit.',
      texte: [
        { titel: 'Radiointerview: Ein Wald für die nächsten hundert Jahre', max: 2, lines: [
          { s: 'm', n: 'Moderator', t: 'In unserer Reihe „Berufe mit Zukunft“ ist heute Laura Becker zu Gast. Sie ist Försterin im Harz. Frau Becker, viele stellen sich Ihren Beruf sehr romantisch vor: den ganzen Tag allein im Wald, Vögel hören … Stimmt das?' },
          { s: 'w', n: 'Laura Becker', t: 'Leider nur zum Teil. Ich bin zwar jeden Tag draußen, aber mindestens die Hälfte meiner Arbeitszeit sitze ich am Schreibtisch. Ich plane, welche Bäume gefällt werden, schreibe Berichte, beantworte E-Mails und telefoniere mit Holzfirmen. Romantisch ist das nicht, aber es gehört dazu.' },
          { s: 'm', n: 'Moderator', t: 'Wie sind Sie überhaupt zu diesem Beruf gekommen?' },
          { s: 'w', n: 'Laura Becker', t: 'Mein Großvater war Jäger, und ich bin als Kind oft mit ihm durch den Wald gegangen. Trotzdem habe ich nach dem Abitur zuerst Biologie studiert, weil ich in die Forschung wollte. Erst bei einem Praktikum in einem Nationalpark habe ich gemerkt, dass ich lieber praktisch arbeiten möchte. Also habe ich noch Forstwirtschaft studiert.' },
          { s: 'm', n: 'Moderator', t: 'Der Harz hat in den letzten Jahren stark gelitten. Was ist passiert?' },
          { s: 'w', n: 'Laura Becker', t: 'Nach mehreren sehr trockenen Sommern waren die Fichten so geschwächt, dass sich der Borkenkäfer massenhaft vermehren konnte. Ganze Berghänge sind abgestorben. Das war für uns alle ein Schock. Ich habe in dieser Zeit Kollegen weinen sehen.' },
          { s: 'm', n: 'Moderator', t: 'Und was macht man nun mit diesen Flächen?' },
          { s: 'w', n: 'Laura Becker', t: 'Früher hätte man einfach wieder Fichten gepflanzt, weil sie schnell wachsen und gutes Holz liefern. Das machen wir heute nicht mehr. Wir setzen auf Mischwald: Buchen, Eichen, Ahorn, auch einige Baumarten aus wärmeren Regionen. Ein Mischwald ist viel widerstandsfähiger. Wenn eine Baumart krank wird, bleiben die anderen stehen. Und an vielen Stellen lassen wir die Natur einfach selbst machen. Es ist erstaunlich, wie schnell dort junge Bäume von allein wachsen.' },
          { s: 'm', n: 'Moderator', t: 'Bekommen Sie bei der Arbeit Hilfe von Freiwilligen?' },
          { s: 'w', n: 'Laura Becker', t: 'Ja, und zwar sehr viel. Jedes Frühjahr organisieren wir Pflanzaktionen, zu denen Schulklassen, Firmen und Familien kommen. Letztes Jahr haben an einem einzigen Wochenende fast 800 Menschen 20.000 junge Bäume gepflanzt. Das hilft uns natürlich. Aber noch wichtiger finde ich, dass die Leute dabei eine Beziehung zum Wald bekommen.' },
          { s: 'm', n: 'Moderator', t: 'Gibt es auch Konflikte mit Besuchern?' },
          { s: 'w', n: 'Laura Becker', t: 'Leider immer öfter. Viele Leute fahren mit dem Mountainbike quer durch den Wald oder lassen ihre Hunde frei laufen, obwohl im Frühjahr die Tiere ihre Jungen bekommen. Ich versuche dann, freundlich zu erklären, warum es diese Regeln gibt. Strafen verteile ich nur, wenn jemand gar nicht einsichtig ist.' },
          { s: 'm', n: 'Moderator', t: 'Würden Sie jungen Leuten Ihren Beruf empfehlen?' },
          { s: 'w', n: 'Laura Becker', t: 'Unbedingt, aber man sollte wissen, worauf man sich einlässt. Man muss bei jedem Wetter raus, und man arbeitet für eine Zukunft, die man selbst nicht mehr erlebt. Die Bäume, die wir heute pflanzen, sind erst in hundert Jahren ausgewachsen. Das muss man aushalten können.' },
          { s: 'm', n: 'Moderator', t: 'Frau Becker, herzlichen Dank für das Gespräch.' }
        ],
          items: [
            { nr: 11, typ: 'abc', t: 'Was sagt Laura Becker über ihren Arbeitsalltag?', o: ['Sie ist fast immer allein im Wald.', 'Sie verbringt viel Zeit mit Büroarbeit.', 'Sie arbeitet hauptsächlich mit Tieren.'], l: 1, ar: '«mindestens die Hälfte meiner Arbeitszeit sitze ich am Schreibtisch» = نصف وقتها على المكتب على الأقل.' },
            { nr: 12, typ: 'abc', t: 'Warum hat sie zuerst Biologie studiert?', o: ['Sie wollte in der Wissenschaft arbeiten.', 'Ihr Großvater wollte das.', 'Für Forstwirtschaft bekam sie keinen Studienplatz.'], l: 0, ar: '«weil ich in die Forschung wollte» = Forschung = البحث العلمي.' },
            { nr: 13, typ: 'abc', t: 'Was war die Ursache für das Sterben der Fichten?', o: ['zu viele Besucher im Wald', 'falsche Pflege durch die Förster', 'Trockenheit und ein Schädling'], l: 2, ar: 'الصيف الجاف أضعف الأشجار، فتكاثرت خنفساء اللحاء (Borkenkäfer).' },
            { nr: 14, typ: 'abc', t: 'Wie wird der Wald heute erneuert?', o: ['mit schnell wachsenden Fichten', 'mit verschiedenen Baumarten', 'ausschließlich durch natürliches Wachstum'], l: 1, ar: '«Wir setzen auf Mischwald» = غابة مختلطة من أنواع كثيرة. النمو الطبيعي في «vielen Stellen» فقط، لا «ausschließlich».' },
            { nr: 15, typ: 'abc', t: 'Was ist Laura Becker an den Pflanzaktionen am wichtigsten?', o: ['Die Menschen entwickeln ein Verhältnis zum Wald.', 'Die Arbeit wird schneller erledigt.', 'Die Firmen spenden Geld.'], l: 0, ar: '«noch wichtiger finde ich, dass die Leute … eine Beziehung zum Wald bekommen».' },
            { nr: 16, typ: 'abc', t: 'Wie reagiert sie auf Besucher, die Regeln missachten?', o: ['Sie verteilt sofort Strafen.', 'Sie erklärt zuerst die Gründe für die Regeln.', 'Sie ruft die Polizei.'], l: 1, ar: '«Ich versuche dann, freundlich zu erklären …». الغرامة فقط إذا لم يقتنع الزائر.' }
          ] }
      ]
    } },

    // ================================================================== HÖREN 3
    h3: { aufgabe: {
      kontext: 'Thema: Sollen Hausaufgaben abgeschafft werden?',
      personen: ['der Moderator', 'Sabine Hoffmann, Bildungsforscherin', 'Markus Brandt, Lehrer'],
      beispiel: { nr: 0, t: 'Über das Thema wird in vielen Familien gestritten.', l: 0 },
      texte: [
        { titel: 'Radiodiskussion: Streitfrage', max: 1, lines: [
          { s: 'm', n: 'Moderator', t: 'Guten Abend und willkommen zu unserer Sendung „Streitfrage“. Heute geht es um ein Thema, über das in vielen Familien jeden Nachmittag gestritten wird: die Hausaufgaben. Einige Schulen haben sie bereits abgeschafft, andere halten sie für unverzichtbar. Bei mir im Studio sind die Bildungsforscherin Sabine Hoffmann und Markus Brandt, Mathematiklehrer an einer Gesamtschule. Frau Hoffmann, bringen Hausaufgaben überhaupt etwas?' },
          { s: 'w', n: 'Sabine Hoffmann', t: 'Die Forschung ist da ziemlich eindeutig: In der Grundschule haben Hausaufgaben kaum einen messbaren Einfluss auf die Leistungen. Bei älteren Schülern sieht es etwas besser aus, aber nur, wenn die Aufgaben gut gestellt sind und jemand sie auch kontrolliert. Viel zu oft werden Arbeitsblätter verteilt, die danach niemand mehr anschaut.' },
          { s: 'm', n: 'Moderator', t: 'Herr Brandt, Sie widersprechen?' },
          { s: 'm2', n: 'Markus Brandt', t: 'Nicht ganz. Ich gebe zu, dass schlechte Hausaufgaben Zeitverschwendung sind. Aber gerade in Mathematik muss man üben, üben, üben. In 45 Minuten Unterricht schaffe ich es, ein neues Thema zu erklären. Ob ein Schüler es wirklich verstanden hat, merkt er erst, wenn er allein vor einer Aufgabe sitzt.' },
          { s: 'w', n: 'Sabine Hoffmann', t: 'Genau da liegt das Problem. Wer zu Hause Eltern hat, die helfen können, kommt weiter. Wer das nicht hat, sitzt allein da und verzweifelt. Hausaufgaben verstärken also die Unterschiede zwischen den Kindern.' },
          { s: 'm', n: 'Moderator', t: 'Wäre dann die Ganztagsschule die Lösung, in der die Kinder ihre Aufgaben in der Schule erledigen?' },
          { s: 'm2', n: 'Markus Brandt', t: 'Das wäre ideal, wenn genug Personal da wäre. An unserer Schule betreuen am Nachmittag zum Teil Studierende ohne pädagogische Ausbildung zwanzig Kinder gleichzeitig. Das ist keine echte Lernzeit, sondern Aufbewahrung.' },
          { s: 'w', n: 'Sabine Hoffmann', t: 'Da stimme ich Ihnen zu, so funktioniert es nicht. Trotzdem halte ich die Richtung für richtig. Länder wie Finnland zeigen, dass man auch mit wenigen Hausaufgaben sehr gute Ergebnisse erzielen kann.' },
          { s: 'm', n: 'Moderator', t: 'Viele Eltern sagen allerdings, Hausaufgaben seien für sie die einzige Möglichkeit zu sehen, was ihr Kind in der Schule gerade lernt.' },
          { s: 'm2', n: 'Markus Brandt', t: 'Das höre ich auch oft. Deshalb schicke ich den Eltern jeden Freitag eine kurze Nachricht, welche Themen wir in der Woche behandelt haben. Das kostet mich zehn Minuten, und die Eltern sind dankbar.' },
          { s: 'w', n: 'Sabine Hoffmann', t: 'Eine schöne Idee. Am Ende kommt es weniger auf die Frage „Hausaufgaben ja oder nein“ an als auf ihre Qualität. Lieber eine interessante Aufgabe pro Woche, über die man nachdenken muss, als jeden Tag zwanzig gleiche Rechnungen.' },
          { s: 'm2', n: 'Markus Brandt', t: 'Wobei ich die zwanzig Rechnungen manchmal schon brauche.' },
          { s: 'm', n: 'Moderator', t: 'Vielen Dank Ihnen beiden für diese lebhafte Diskussion.' }
        ],
          items: [
            { nr: 17, typ: 'wer', t: 'Bei jüngeren Kindern verbessern Hausaufgaben die Leistungen kaum.', l: 1, ar: 'زابينه هوفمان: «In der Grundschule … kaum einen messbaren Einfluss auf die Leistungen».' },
            { nr: 18, typ: 'wer', t: 'Erst beim selbstständigen Üben zeigt sich, ob man etwas verstanden hat.', l: 2, ar: 'ماركوس براندت: «merkt er erst, wenn er allein vor einer Aufgabe sitzt».' },
            { nr: 19, typ: 'wer', t: 'Kinder ohne Hilfe zu Hause sind im Nachteil.', l: 1, ar: 'هوفمان: من ليس عنده أهل يساعدونه «verzweifelt»، فالواجبات تزيد الفروق.' },
            { nr: 20, typ: 'wer', t: 'Die Betreuung am Nachmittag ist oft nicht gut genug.', l: 2, ar: 'براندت: طلاب بلا تأهيل تربوي مع عشرين طفلًا = «Aufbewahrung» (مجرد حراسة). هوفمان توافقه فقط بعد ذلك.' },
            { nr: 21, typ: 'wer', t: 'Viele Eltern möchten wissen, was im Unterricht passiert.', l: 0, ar: 'المذيع: «Viele Eltern sagen allerdings, Hausaufgaben seien … die einzige Möglichkeit zu sehen, was ihr Kind … lernt».' },
            { nr: 22, typ: 'wer', t: 'Die Art der Aufgaben ist wichtiger als ihre Menge.', l: 1, ar: 'هوفمان: «weniger auf die Frage … als auf ihre Qualität» ومثال مهمة واحدة مثيرة بدل عشرين عملية متشابهة.' }
          ] }
      ]
    } },

    // ================================================================== HÖREN 4
    h4: { aufgabe: {
      anweisung: 'Sie hören einen Vortrag. Die Rednerin spricht über Lärm. Sie hören den Text zweimal. Wählen Sie bei jeder Aufgabe die richtige Lösung.\nLesen Sie jetzt die Aufgaben 23 bis 30. Dazu haben Sie 90 Sekunden Zeit.',
      texte: [
        { titel: 'Vortrag: Lärm – unterschätzt und gefährlich', max: 2, lines: [
          { s: 'w', n: 'Katrin Moll', t: 'Guten Abend, meine Damen und Herren. Ich freue mich, dass Sie heute so zahlreich in die Volkshochschule gekommen sind. Mein Name ist Katrin Moll, ich bin Umweltmedizinerin, und ich möchte heute über ein Thema sprechen, das oft unterschätzt wird: Lärm. Wenn wir an Umweltprobleme denken, fallen uns zuerst schmutzige Luft oder Plastikmüll ein. Lärm dagegen gilt vielen als lästig, aber harmlos. Ich möchte Ihnen heute zeigen, dass das ein gefährlicher Irrtum ist.' },
          { s: 'w', n: 'Katrin Moll', t: 'Zunächst: Was ist Lärm überhaupt? Physikalisch messen wir die Lautstärke in Dezibel. Aber Lärm ist mehr als eine Zahl. Lärm ist Schall, der uns stört. Die Musik, die Sie selbst gern hören, ist für Sie kein Lärm. Dieselbe Musik aus der Nachbarwohnung um Mitternacht dagegen sehr wohl. Lärm hat also immer auch mit unserer persönlichen Situation zu tun.' },
          { s: 'w', n: 'Katrin Moll', t: 'Nun zu den Folgen. Dass sehr laute Geräusche das Gehör schädigen, wissen die meisten. Weniger bekannt ist, dass auch mittlere Lautstärken auf Dauer krank machen können, etwa der Verkehr vor dem Schlafzimmerfenster. Unser Körper reagiert auf Lärm wie auf eine Gefahr: Er schüttet Stresshormone aus, das Herz schlägt schneller, der Blutdruck steigt. Und das Besondere ist: Das passiert auch im Schlaf, selbst wenn wir gar nicht aufwachen.' },
          { s: 'w', n: 'Katrin Moll', t: 'Viele Menschen sagen mir: „Ach, an den Verkehr habe ich mich längst gewöhnt. Ich höre ihn gar nicht mehr.“ Leider gewöhnt sich nur unser Bewusstsein daran, nicht aber unser Körper. Studien zeigen, dass Menschen, die jahrelang an einer lauten Straße wohnen, ein deutlich höheres Risiko für Herzkrankheiten haben, auch wenn sie sich gar nicht gestört fühlen.' },
          { s: 'w', n: 'Katrin Moll', t: 'Besonders empfindlich sind Kinder. In einer Untersuchung an Schulen in der Nähe eines Flughafens hat man festgestellt, dass die Kinder dort langsamer lesen lernten als Gleichaltrige an ruhigen Schulen. Nachdem der Flughafen verlegt worden war, holten sie den Rückstand innerhalb von zwei Jahren auf. Das zeigt: Die Schäden sind nicht unbedingt dauerhaft, wenn der Lärm aufhört.' },
          { s: 'w', n: 'Katrin Moll', t: 'Was kann man tun? Die wirksamsten Maßnahmen liegen natürlich bei der Politik: leisere Straßenbeläge, Tempolimits in der Nacht, Lärmschutzwände. Aber auch jeder Einzelne kann etwas tun. Wenn Sie die Wahl haben, schlafen Sie in dem Zimmer, das zum Hof liegt, nicht zur Straße. Schallschutzfenster sind teuer, aber oft gibt es Zuschüsse von der Stadt. Fragen Sie danach.' },
          { s: 'w', n: 'Katrin Moll', t: 'Ein Tipp, den ich besonders wichtig finde: Gönnen Sie Ihren Ohren regelmäßig Ruhepausen. Viele von uns tragen den ganzen Tag Kopfhörer, im Bus, beim Sport, bei der Arbeit. Dabei braucht unser Gehör Phasen der Stille, um sich zu erholen. Ein Spaziergang im Park ohne Musik kann da schon viel bewirken.' },
          { s: 'w', n: 'Katrin Moll', t: 'Zum Schluss möchte ich Sie zu etwas einladen: Achten Sie in der nächsten Woche einmal bewusst darauf, welche Geräusche Sie umgeben und welche davon Sie selbst verursachen. Der Rasenmäher am Sonntagmorgen, die laute Musik im Auto: Lärm machen immer die anderen, aber manchmal sind wir die anderen. Vielen Dank für Ihre Aufmerksamkeit.' }
        ],
          items: [
            { nr: 23, typ: 'abc', t: 'Die Rednerin meint, dass Lärm …', o: ['von vielen Menschen unterschätzt wird.', 'das größte Umweltproblem ist.', 'vor allem in Städten vorkommt.'], l: 0, ar: '«ein Thema …, das oft unterschätzt wird» و«gilt vielen als lästig, aber harmlos».' },
            { nr: 24, typ: 'abc', t: 'Ob ein Geräusch als Lärm empfunden wird, …', o: ['hängt nur von der Lautstärke ab.', 'kann man in Dezibel messen.', 'hängt auch von der Situation ab.'], l: 2, ar: 'مثال الموسيقى: نفس الموسيقى ليست ضجيجًا لك، لكنها ضجيج من الجيران في منتصف الليل.' },
            { nr: 25, typ: 'abc', t: 'Lärm in der Nacht …', o: ['schadet nur, wenn man aufwacht.', 'führt auch im Schlaf zu Stressreaktionen.', 'ist für Erwachsene unproblematisch.'], l: 1, ar: '«Das passiert auch im Schlaf, selbst wenn wir gar nicht aufwachen» = هرمونات التوتر حتى أثناء النوم.' },
            { nr: 26, typ: 'abc', t: 'Menschen, die sich an Verkehrslärm gewöhnt haben, …', o: ['haben trotzdem ein höheres Gesundheitsrisiko.', 'schlafen besser als andere.', 'sind vor Herzkrankheiten geschützt.'], l: 0, ar: 'الوعي يتعوّد، لكن الجسم لا: خطر أعلى لأمراض القلب.' },
            { nr: 27, typ: 'abc', t: 'Die Untersuchung an den Schulen zeigt, dass …', o: ['Kinder sich schneller an Lärm gewöhnen als Erwachsene.', 'die Kinder nach dem Ende des Lärms aufholten.', 'der Flughafen keinen Einfluss auf das Lesen hatte.'], l: 1, ar: 'بعد نقل المطار عوّض الأطفال التأخر في سنتين.' },
            { nr: 28, typ: 'abc', t: 'Was empfiehlt die Rednerin jedem Einzelnen?', o: ['in einem ruhigeren Zimmer zu schlafen', 'neue Straßenbeläge zu fordern', 'Schallschutzfenster ohne Hilfe zu bezahlen'], l: 0, ar: '«schlafen Sie in dem Zimmer, das zum Hof liegt». الطرق للسياسة، وللنوافذ يوجد دعم من المدينة.' },
            { nr: 29, typ: 'abc', t: 'Kopfhörer …', o: ['schützen die Ohren vor Lärm.', 'sind beim Sport besonders gefährlich.', 'sollte man ab und zu bewusst ablegen.'], l: 2, ar: '«Gönnen Sie Ihren Ohren regelmäßig Ruhepausen» = اخلع السماعات أحيانًا.' },
            { nr: 30, typ: 'abc', t: 'Am Ende fordert die Rednerin die Zuhörer auf, …', o: ['sich bei Nachbarn über Lärm zu beschweren.', 'auf den eigenen Lärm zu achten.', 'am Sonntag keinen Rasen zu mähen.'], l: 1, ar: '«welche davon Sie selbst verursachen … manchmal sind wir die anderen». جزازة العشب مجرد مثال.' }
          ] }
      ]
    } },

    // ================================================================== SCHREIBEN 1
    s1: {
      aufgabe: {
        key: 'goethe-b2-s1-2',
        situation: 'Sie schreiben einen Forumsbeitrag zum Thema „Lebensmittelverschwendung“: In vielen Haushalten werden große Mengen Lebensmittel weggeworfen.',
        punkte: [
          'Äußern Sie Ihre Meinung dazu, dass so viele Lebensmittel im Müll landen.',
          'Nennen Sie Gründe, warum in Haushalten Lebensmittel weggeworfen werden.',
          'Beschreiben Sie, was Sie selbst tun, um weniger wegzuwerfen.',
          'Schlagen Sie vor, was Supermärkte oder die Politik tun könnten.'
        ],
        situation_ar: 'تكتب مساهمة في منتدى عن «إهدار الطعام»: في بيوت كثيرة تُرمى كميات كبيرة من الطعام. عبّر عن رأيك، واذكر أسباب رمي الطعام في البيوت، وصِف ما تفعله أنت لترمي أقل، واقترح ما يمكن أن تفعله المتاجر أو السياسة. لا تنسَ المقدمة والخاتمة. 150 كلمة على الأقل.',
        placeholder: 'Zu gut für die Tonne!\n\nJedes Jahr werden …',
        pruefliste: ['Einleitung', 'Punkt 1: Meinung', 'Punkt 2: Gründe', 'Punkt 3: was ich selbst tue', 'Punkt 4: Vorschläge für Supermärkte / Politik', 'Schluss', 'mindestens 150 Wörter', 'Absätze + Konnektoren']
      },
      muster: {
        text: 'Zu gut für die Tonne!\n\nJedes Jahr werden allein in Deutschland mehrere Millionen Tonnen Lebensmittel weggeworfen. Ich möchte in diesem Beitrag erklären, was ich darüber denke.\n\nIch finde diese Verschwendung unverantwortlich. Während auf der Welt Millionen Menschen hungern, landen bei uns Brot, Obst und Joghurt im Müll, oft sogar ungeöffnet. Außerdem werden für die Produktion Wasser, Energie und Ackerflächen verbraucht, und zwar umsonst.\n\nDie Gründe dafür sind vielfältig. Viele Menschen kaufen mehr ein, als sie brauchen, weil große Packungen günstiger sind. Hinzu kommt, dass das Mindesthaltbarkeitsdatum oft missverstanden wird: Viele glauben, dass ein Produkt danach sofort schlecht ist.\n\nIch selbst versuche, bewusster einzukaufen. Bevor ich in den Supermarkt gehe, schaue ich in den Kühlschrank und schreibe eine Liste. Reste vom Abendessen nehme ich am nächsten Tag mit zur Arbeit. Das habe ich von meiner Mutter gelernt, denn in Ägypten wirft man Brot fast nie weg. Aus altem Brot macht man zum Beispiel Fatta.\n\nAuch Supermärkte und Politik könnten mehr tun. Supermärkte sollten Lebensmittel, die sie nicht mehr verkaufen können, an die Tafeln spenden müssen, wie es in Frankreich schon Gesetz ist. Außerdem wäre es sinnvoll, wenn Schulen das Thema im Unterricht behandeln würden.\n\nKurz gesagt: Wenn jeder ein bisschen achtsamer ist, können wir gemeinsam viel erreichen.',
        teile: [
          ['Einleitung', 'Jedes Jahr werden … weggeworfen. Ich möchte … erklären, …', 'رقم يلفت الانتباه، ثم جملة تقول ما سيأتي.'],
          ['Punkt 1: Meinung', 'Ich finde diese Verschwendung unverantwortlich. Während … Außerdem …', 'رأي واضح مع سببين، و während للمقارنة.'],
          ['Punkt 2: Gründe', 'Die Gründe dafür sind vielfältig. … weil … Hinzu kommt, dass …', 'سببان مرتبان بأدوات ربط مختلفة.'],
          ['Punkt 3: eigene Erfahrung', 'Bevor ich …, schaue ich … · in Ägypten wirft man Brot fast nie weg', 'أمثلة شخصية محددة بزمن المضارع، ومثال من مصر.'],
          ['Punkt 4: Vorschläge', '… sollten … spenden müssen · Außerdem wäre es sinnvoll, wenn …', 'اقتراحات بـ sollten و Konjunktiv II.'],
          ['Schluss', 'Kurz gesagt: Wenn jeder …, können wir …', 'خاتمة قصيرة بجملة شرطية.']
        ]
      }
    },

    // ================================================================== SCHREIBEN 2
    s2: {
      aufgabe: {
        key: 'goethe-b2-s2-2',
        situation: 'Sie haben letzte Woche an einem zweitägigen Seminar zum Thema „Zeitmanagement“ teilgenommen, das Ihre Firma organisiert hat. Der Organisator, Herr Lehmann, bittet alle Teilnehmenden um eine Rückmeldung.',
        punkte: [
          'Bedanken Sie sich für die Organisation.',
          'Beschreiben Sie, was Ihnen besonders gefallen hat.',
          'Nennen Sie, was man verbessern könnte.',
          'Machen Sie einen Vorschlag für ein weiteres Seminar.'
        ],
        situation_ar: 'شاركت الأسبوع الماضي في ندوة لمدة يومين عن «إدارة الوقت» نظّمتها شركتك. المنظّم السيد ليمان يطلب من كل المشاركين رأيهم. اكتب له: اشكره على التنظيم، وصِف ما أعجبك خاصة، واذكر ما يمكن تحسينه، واقترح موضوعًا لندوة أخرى. رتّب النقاط، ولا تنسَ التحية والختام. 100 كلمة على الأقل.',
        placeholder: 'Sehr geehrter Herr Lehmann,\n\nvielen Dank für …',
        pruefliste: ['Anrede: Sehr geehrter Herr Lehmann,', 'Dank', 'was gut war', 'was man verbessern könnte', 'Vorschlag für ein Seminar', 'Mit freundlichen Grüßen + Name', 'mindestens 100 Wörter', 'immer Sie / Ihnen / Ihr']
      },
      muster: {
        text: 'Sehr geehrter Herr Lehmann,\n\nvielen Dank für die Organisation des Seminars „Zeitmanagement“ in der letzten Woche. Gern gebe ich Ihnen eine Rückmeldung.\n\nBesonders gut gefallen hat mir, dass die Trainerin viele praktische Übungen mit uns gemacht hat. Die Methode, jeden Morgen die drei wichtigsten Aufgaben festzulegen, wende ich inzwischen täglich an.\n\nVerbessern könnte man allerdings die Räumlichkeiten. Der Seminarraum war für 25 Personen zu klein, und da die Klimaanlage nicht funktionierte, war es am Nachmittag sehr warm. Außerdem wären ein paar Pausen mehr hilfreich gewesen.\n\nFür ein weiteres Seminar würde ich das Thema „Konflikte im Team lösen“ vorschlagen, weil es in vielen Abteilungen gerade aktuell ist.\n\nMit freundlichen Grüßen\nNadia Fahmy',
        teile: [
          ['Anrede + Dank', 'vielen Dank für die Organisation … Gern gebe ich Ihnen eine Rückmeldung.', 'الشكر أولًا، ثم جملة تقول هدف الرسالة.'],
          ['Was gut war', 'Besonders gut gefallen hat mir, dass … Die Methode, …, wende ich … an.', 'مثال محدد يثبت أن الندوة كانت مفيدة.'],
          ['Verbesserung', 'Verbessern könnte man allerdings … da … Außerdem wären … hilfreich gewesen.', 'نقد مهذب بـ allerdings و Konjunktiv II في الماضي.'],
          ['Vorschlag', 'Für ein weiteres Seminar würde ich … vorschlagen, weil …', 'اقتراح مع سبب.'],
          ['Schluss', 'Mit freundlichen Grüßen + Name', 'الختام الرسمي.']
        ]
      }
    },

    // ================================================================== SPRECHEN 1
    sp1: {
      aufgabe: {
        situation_ar: 'اختر موضوعًا واحدًا: الموضوع 1 «السكن في الشيخوخة» (صِف عدة أشكال / صِف شكلًا واحدًا بالتفصيل / اذكر المزايا والعيوب وقيّمها) أو الموضوع 2 «الحفاظ على اللياقة» (صِف إمكانيات مختلفة / اذكر المزايا والعيوب وقيّمها / صِف إمكانية واحدة بالتفصيل). قدّم عرضًا نحو 3 دقائق، ثم أجب عن الأسئلة.',
        themen: [
          { nr: 1, titel: 'Wohnen im Alter',
            punkte: ['Beschreiben Sie mehrere Wohnformen.', 'Beschreiben Sie eine Wohnform genauer.', 'Nennen Sie Vor- und Nachteile und bewerten Sie diese.'],
            muster: 'Mein Thema heute ist „Wohnen im Alter“. Ich möchte zuerst verschiedene Wohnformen vorstellen, dann eine davon genauer beschreiben und am Ende Vor- und Nachteile nennen.\nDie meisten älteren Menschen möchten so lange wie möglich in ihrer eigenen Wohnung bleiben. Wenn sie Hilfe brauchen, kommt ein Pflegedienst ins Haus. Andere ziehen zu ihren Kindern, sodass mehrere Generationen unter einem Dach leben. Eine weitere Möglichkeit ist das betreute Wohnen: Man hat eine eigene kleine Wohnung, kann aber bei Bedarf Hilfe rufen. Wer viel Pflege braucht, zieht oft in ein Pflegeheim. Seit einigen Jahren gibt es außerdem Senioren-WGs, in denen sich mehrere ältere Menschen eine große Wohnung teilen.\nIch möchte jetzt genauer auf das Zusammenleben mit der Familie eingehen, weil das in meiner Heimat Ägypten die häufigste Form ist. Meine Großmutter wohnt zum Beispiel bei meinem Onkel in Alexandria. Sie hat ein eigenes Zimmer, isst aber mit der ganzen Familie und passt oft auf die Enkelkinder auf. Für sie wäre es unvorstellbar, allein oder in einem Heim zu leben.\nDiese Wohnform hat große Vorteile: Die alten Menschen sind nicht einsam, und die Familie kann sich gegenseitig helfen. Außerdem spart man Geld, denn ein Pflegeplatz ist sehr teuer. Ein Nachteil ist allerdings, dass die Pflege vor allem für die Frauen in der Familie eine große Belastung sein kann, besonders wenn sie auch berufstätig sind. Außerdem hat man wenig Privatsphäre. In Deutschland sind die Wohnungen dafür oft zu klein, und viele Kinder wohnen weit weg von ihren Eltern.\nInsgesamt finde ich das Zusammenleben der Generationen ideal, solange die Pflege nicht zu aufwendig wird. Dann ist professionelle Hilfe meiner Meinung nach die bessere Lösung. Vielen Dank für Ihre Aufmerksamkeit.',
            fragen: [
              { wer: 'Partner', s: 'm', t: 'Würdest du selbst gern in einer Senioren-WG leben?', a: 'Warum nicht? Wenn ich alt bin und meine Kinder weit weg wohnen, fände ich das schöner, als allein zu leben. Man hat Gesellschaft, aber trotzdem ein eigenes Zimmer.' },
              { wer: 'Prüferin', s: 'w', t: 'Was sollte die Politik tun, damit ältere Menschen länger zu Hause wohnen können?', a: 'Sie sollte zum Beispiel den Umbau von Wohnungen finanziell unterstützen, etwa wenn man eine Dusche ohne Stufe braucht. Außerdem braucht man mehr Pflegekräfte, die besser bezahlt werden.' }
            ] },
          { nr: 2, titel: 'Fit bleiben',
            punkte: ['Beschreiben Sie verschiedene Möglichkeiten.', 'Nennen Sie Vor- und Nachteile und bewerten Sie diese.', 'Beschreiben Sie eine Möglichkeit genauer.'],
            muster: 'In meinem Vortrag geht es um die Frage, wie man fit bleiben kann. Zuerst stelle ich verschiedene Möglichkeiten vor, dann vergleiche ich ihre Vor- und Nachteile, und zum Schluss beschreibe ich eine Möglichkeit genauer.\nViele Menschen gehen ins Fitnessstudio, wo sie an Geräten trainieren oder Kurse besuchen. Andere spielen lieber in einem Verein Fußball, Basketball oder Tennis. Wer wenig Zeit hat, kann zu Hause mit Videos aus dem Internet trainieren. Und schließlich kann man viel Bewegung in den Alltag einbauen, zum Beispiel, indem man mit dem Fahrrad zur Arbeit fährt oder die Treppe statt des Aufzugs nimmt.\nJede Möglichkeit hat Vor- und Nachteile. Im Fitnessstudio gibt es Trainer, die einem helfen, aber die Mitgliedschaft ist oft teuer. Im Verein lernt man Leute kennen und ist motivierter, weil die Mannschaft auf einen wartet. Allerdings muss man sich an feste Termine halten. Das Training zu Hause kostet nichts und ist sehr flexibel. Der Nachteil ist, dass man sich selbst motivieren muss und niemand die Übungen korrigiert. Ich persönlich halte den Verein für die beste Lösung, weil Sport in der Gruppe einfach mehr Spaß macht.\nDeshalb möchte ich nun genauer beschreiben, wie ich selbst im Verein trainiere. Seit einem Jahr spiele ich in einer Fußballmannschaft für Hobbyspieler. Wir trainieren zweimal pro Woche abends und spielen am Wochenende manchmal gegen andere Teams. In der Mannschaft sind Leute aus acht verschiedenen Ländern, deshalb ist Deutsch unsere gemeinsame Sprache. So habe ich nicht nur meine Kondition verbessert, sondern auch mein Deutsch.\nZusammenfassend kann man sagen: Welche Möglichkeit die richtige ist, hängt von der Person ab. Wichtig ist nur, dass man regelmäßig etwas tut. Vielen Dank fürs Zuhören.',
            fragen: [
              { wer: 'Partnerin', s: 'w', t: 'Und was machst du, wenn du verletzt bist?', a: 'Das ist zum Glück erst einmal passiert. Damals konnte ich vier Wochen nicht spielen, aber ich bin trotzdem zum Training gegangen und habe zugeschaut. Die Leute sind inzwischen Freunde geworden.' },
              { wer: 'Prüfer', s: 'm', t: 'Sollten Firmen Sport für ihre Mitarbeitenden bezahlen?', a: 'Ich finde, das wäre eine gute Investition. Wer fit ist, ist seltener krank. Einige Firmen zahlen schon einen Teil der Mitgliedschaft im Fitnessstudio, und das nutzen viele Kollegen.' }
            ] }
        ],
        partner_frage: 'Zu Thema 1: Wie ist das in deiner Familie? Wo wohnen deine Großeltern?\nZu Thema 2: Du hast gesagt, dass Training zu Hause flexibel ist. Wie motivierst du dich, wenn du keine Lust hast?'
      }
    },

    // ================================================================== SPRECHEN 2
    sp2: {
      aufgabe: {
        situation: 'Diskutieren Sie mit Ihrer Partnerin / Ihrem Partner die Frage: „Sollte ein soziales Jahr nach der Schule für alle Pflicht sein?“',
        punkte: ['Erfahrungen für das Leben', 'Hilfe für Pflege und soziale Einrichtungen', 'freie Entscheidung junger Menschen', 'späterer Beginn von Ausbildung oder Studium', 'Bezahlung'],
        situation_ar: 'ناقش مع شريكك السؤال: «هل يجب أن تكون سنة الخدمة الاجتماعية بعد المدرسة إلزامية للجميع؟». جوانب ممكنة: خبرات للحياة، والمساعدة في الرعاية والمؤسسات الاجتماعية، وحرية قرار الشباب، وتأخر بداية التدريب أو الدراسة، والأجر.',
        rollen: ['Ich bin A (dafür, beginnt) · أنا مع الإلزام', 'Ich bin B (dagegen) · أنا ضد الإلزام'],
        muster_ar: 'لاحظ: يردّ كل طرف على الحجة الأخيرة لشريكه، ويوافق جزئيًّا (Da hast du recht, aber …)، ويسأل عن رأي الآخر. وفي النهاية يتفقان على أن السنة مفيدة، ويبقى الخلاف على الإلزام. الكلمات بين القوسين تبيّن وظيفة كل جملة.',
        dialog: [
          { s: 'A', f: 'Standpunkt', t: 'Ich bin der Meinung, dass ein soziales Jahr für alle jungen Leute Pflicht sein sollte. Nach der Schule wissen viele ohnehin nicht, was sie werden wollen. Ein Jahr im Krankenhaus oder im Kindergarten würde ihnen helfen, sich zu orientieren.' },
          { s: 'B', f: 'widersprechen', t: 'Das sehe ich anders. Orientierung ist gut, aber warum muss das eine Pflicht sein? Wer ein soziales Jahr machen möchte, kann das schon heute freiwillig tun. Ein Zwang nimmt jungen Menschen ein ganzes Jahr ihres Lebens weg.' },
          { s: 'A', f: 'Gegenargument', t: 'Ein Jahr ist doch nicht verloren! Man lernt, Verantwortung zu übernehmen, und kommt mit Menschen in Kontakt, die man sonst nie treffen würde, mit alten Menschen zum Beispiel oder mit Menschen mit Behinderung.' },
          { s: 'B', f: 'teilweise zustimmen + Einwand', t: 'Da hast du recht, solche Erfahrungen sind wertvoll. Aber denk mal an die Einrichtungen: Wenn plötzlich Tausende junge Leute kommen, die gar keine Lust haben, ist das doch eher eine Belastung als eine Hilfe.' },
          { s: 'A', f: 'widersprechen + Argument', t: 'Das glaube ich nicht. Viele merken erst bei der Arbeit, dass sie ihnen Spaß macht. Und in der Pflege fehlt überall Personal. Die jungen Leute könnten wenigstens bei einfachen Aufgaben helfen.' },
          { s: 'B', f: 'Bedenken', t: 'Genau das macht mir Sorgen. Pflege ist ein anspruchsvoller Beruf. Man darf den Personalmangel nicht mit unerfahrenen Schulabgängern lösen. Besser wäre es, die Pflegekräfte ordentlich zu bezahlen.' },
          { s: 'A', f: 'nachfragen', t: 'Das eine schließt das andere ja nicht aus. Wie siehst du das eigentlich: Sollten die Jugendlichen für das Jahr bezahlt werden?' },
          { s: 'B', f: 'Meinung', t: 'Auf jeden Fall, und zwar so, dass sie davon leben können. Sonst können sich nur Kinder aus reichen Familien so ein Jahr leisten.' },
          { s: 'A', f: 'zustimmen + Beispiel', t: 'Da stimme ich dir völlig zu. In Ägypten müssen junge Männer übrigens Wehrdienst leisten. Viele sagen hinterher, dass sie dort selbstständiger geworden sind.' },
          { s: 'B', f: 'relativieren + Vorschlag', t: 'Das mag sein, aber das ist ja ein Pflichtdienst nur für Männer. Ich finde, wenn schon Pflicht, dann für alle. Und man sollte wählen können, ob man im sozialen Bereich, im Umweltschutz oder im Sport arbeitet.' },
          { s: 'A', f: 'zustimmen', t: 'Das finde ich einen guten Vorschlag. Je mehr Auswahl es gibt, desto eher findet jeder etwas Passendes.' },
          { s: 'B', f: 'Standpunkt halten', t: 'Trotzdem bleibe ich dabei, dass Freiwilligkeit besser wäre. Man könnte das freiwillige Jahr attraktiver machen, zum Beispiel mit Vorteilen bei der Bewerbung um einen Studienplatz.' },
          { s: 'A', f: 'zusammenfassen', t: 'Das wäre zumindest ein erster Schritt. Wir sind uns also einig, dass ein soziales Jahr sinnvoll ist, nur nicht, ob es Pflicht sein sollte.' },
          { s: 'B', f: 'abschließen', t: 'Genau so ist es.' }
        ]
      }
    }
  };
})();
