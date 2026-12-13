/* Goethe-Zertifikat B2 – Modell 4 (eigene Aufgaben im Prüfungsformat). Nur die Aufgaben; Erklärungen, Schritte und Redemittel kommen aus Modell 1. */
(function () {
  var M = window.HA_PRUEFUNG.modelle = window.HA_PRUEFUNG.modelle || {};
  M[4] = {
    // ================================================================== LESEN 1
    l1: { aufgabe: {
      anweisung: 'Sie lesen in einem Forum, wie Menschen ihre Nachbarschaft erleben. Auf welche der vier Personen treffen die einzelnen Aussagen zu?\nDie Personen können mehrmals gewählt werden.',
      personen: [
        { b: 'a', name: 'Ines', text: 'In unserem Haus wohnen 14 Parteien, und vor fünf Jahren kannte kaum jemand den anderen. Dann habe ich alle zu einem Hoffest eingeladen; jeder sollte einen Salat oder einen Kuchen mitbringen. Es kamen fast alle. Seitdem feiern wir jeden Sommer zusammen. Inzwischen gießen wir gegenseitig die Blumen, wenn jemand im Urlaub ist, und leihen uns Werkzeug aus. Für mich ist das ein großes Stück Lebensqualität. Mein Mann findet es allerdings manchmal zu viel. Er hat gern seine Ruhe und geht nicht zu jedem Treffen mit.' },
        { b: 'b', name: 'Robert', text: 'Mit meinen Nachbarn von oben hatte ich jahrelang Streit. Ihre Kinder sind abends durch die Wohnung gerannt, und ich muss früh aufstehen. Erst habe ich mich bei der Hausverwaltung beschwert, später sogar mit einem Anwalt gedroht. Geholfen hat das alles nichts, im Gegenteil. Schließlich hat uns eine Bekannte eine kostenlose Schlichtungsstelle der Stadt empfohlen. Dort haben wir zum ersten Mal wirklich miteinander geredet. Heute liegen in den Kinderzimmern dicke Teppiche, und ich trage abends Ohrstöpsel. Freunde sind wir nicht geworden, aber wir grüßen uns wieder.' },
        { b: 'c', name: 'Amira', text: 'Als ich vor zwei Jahren mit meinem Mann aus Kairo nach Stuttgart kam, war ich überrascht, wie still es im Haus war. In Ägypten klopft man einfach bei den Nachbarn und bringt etwas zu essen vorbei. Hier wusste ich nicht, ob das erwünscht ist. Dann hat mir eine ältere Nachbarin, Frau Kugler, geholfen, Formulare vom Amt auszufüllen. Zum Dank habe ich ihr Basbousa gebacken. Seitdem trinken wir jeden Mittwoch zusammen Kaffee, und sie korrigiert mein Deutsch. Für mich ist sie wie eine Großmutter geworden.' },
        { b: 'd', name: 'Jan', text: 'In unserem Viertel nutzen viele eine Nachbarschafts-App. Dort kann man Dinge verschenken, eine Bohrmaschine ausleihen oder jemanden suchen, der den Hund ausführt. Ich habe darüber schon einen gebrauchten Kinderwagen bekommen und einem Nachbarn beim Umzug geholfen. Praktisch ist das auf jeden Fall. Persönliche Kontakte entstehen dadurch aber selten: Man trifft sich kurz an der Haustür, und das war es. Außerdem ärgere ich mich manchmal über die vielen Beschwerden, die dort gepostet werden, etwa über falsch geparkte Autos.' }
      ],
      beispiel: { nr: 0, t: 'Wer hat in der Nachbarschaft eine enge Freundschaft gefunden?', l: 'c' },
      items: [
        { nr: 1, t: 'Wer hat für ein Problem eine offizielle Hilfe genutzt?', l: 'b', beleg: 'eine kostenlose Schlichtungsstelle der Stadt …', ar: 'روبرت: مكتب التسوية التابع للمدينة («Schlichtungsstelle der Stadt»).' },
        { nr: 2, t: 'Wer hat die Initiative für mehr Gemeinschaft ergriffen?', l: 'a', beleg: 'Dann habe ich alle zu einem Hoffest eingeladen …', ar: 'إينس: هي التي دعت الجميع إلى حفل الفناء.' },
        { nr: 3, t: 'Wer vergleicht das Leben im Haus mit dem im Heimatland?', l: 'c', beleg: 'In Ägypten klopft man einfach bei den Nachbarn und bringt etwas zu essen vorbei.', ar: 'أميرة: تقارن الهدوء في ألمانيا بالعادات في مصر.' },
        { nr: 4, t: 'Wer findet, dass digitale Kontakte oberflächlich bleiben?', l: 'd', beleg: 'Persönliche Kontakte entstehen dadurch aber selten …', ar: 'يان: التطبيق عملي، لكن العلاقات الشخصية نادرة.' },
        { nr: 5, t: 'Wer hat vergeblich versucht, durch Druck etwas zu erreichen?', l: 'b', beleg: 'Erst habe ich mich bei der Hausverwaltung beschwert, später sogar mit einem Anwalt gedroht. Geholfen hat das alles nichts …', ar: 'روبرت: الشكوى والتهديد بمحامٍ = ضغط، و«Geholfen hat das alles nichts» = دون فائدة.' },
        { nr: 6, t: 'Wer lebt mit jemandem zusammen, der weniger Kontakt möchte?', l: 'a', beleg: 'Mein Mann findet es allerdings manchmal zu viel. Er hat gern seine Ruhe …', ar: 'إينس: زوجها يحب الهدوء ولا يذهب إلى كل لقاء.' },
        { nr: 7, t: 'Wer hat über das Internet etwas Gebrauchtes bekommen?', l: 'd', beleg: 'Ich habe darüber schon einen gebrauchten Kinderwagen bekommen …', ar: 'يان: عربة أطفال مستعملة عبر التطبيق.' },
        { nr: 8, t: 'Wer hat sich für eine Hilfe mit einem Geschenk bedankt?', l: 'c', beleg: 'Zum Dank habe ich ihr Basbousa gebacken.', ar: 'أميرة: خبزت البسبوسة شكرًا للجارة. إينس وجيرانها يتبادلون المساعدة دون هدايا.' },
        { nr: 9, t: 'Wer stört sich an negativen Beiträgen?', l: 'd', beleg: 'Außerdem ärgere ich mich manchmal über die vielen Beschwerden, die dort gepostet werden …', ar: 'يان: الشكاوى في التطبيق تزعجه.' }
      ]
    } },

    // ================================================================== LESEN 2
    l2: { aufgabe: {
      anweisung: 'Sie lesen in einer Zeitschrift einen Artikel über Nachtzüge. Welche Sätze a–h passen in die Lücken 10–15?\nZwei Sätze passen nicht. Die Lösung zur Lücke 0 ist das Beispiel.',
      titel: 'Die Rückkehr der Nachtzüge',
      text: 'Abends in Berlin einsteigen, schlafen und am nächsten Morgen in Wien oder Paris aufwachen: Was lange als altmodisch galt, erlebt gerade ein Comeback. {{0}} Noch vor wenigen Jahren sah das ganz anders aus.\nIm Jahr 2016 stellte die Deutsche Bahn ihre eigenen Nachtzüge ein. {{10}} Billigflüge waren oft günstiger, und auf vielen Strecken waren Hochgeschwindigkeitszüge am Tag fast genauso schnell.\nDass die Nachtzüge trotzdem zurückkehrten, ist vor allem den Österreichischen Bundesbahnen zu verdanken. {{11}} Heute betreiben sie eines der größten Nachtzugnetze Europas, mit Verbindungen von Hamburg bis Rom und von Amsterdam bis Budapest.\nDer Erfolg hat mehrere Gründe. Viele Reisende wollen aus Klimagründen aufs Fliegen verzichten. {{12}} Außerdem spart man eine Hotelübernachtung und verliert keinen Urlaubstag mit der Anreise.\nDoch der Betrieb ist kompliziert. {{13}} In jedem Land gelten andere Regeln, und an den Grenzen müssen oft Lokomotive und Personal gewechselt werden. Hinzu kommen Gebühren für die Nutzung der Gleise, die in manchen Ländern sehr hoch sind.\nAuch die Fahrgäste machen nicht nur positive Erfahrungen. {{14}} Verspätungen von mehreren Stunden kommen immer wieder vor, und nicht in jedem Zug funktionieren Klimaanlage und Duschen.\nTrotzdem sind die Züge vor allem im Sommer oft Wochen im Voraus ausgebucht. {{15}} Bis alle im Einsatz sind, wird es allerdings noch einige Jahre dauern.',
      beispiel: { l: 0, o: ['Immer mehr Menschen entdecken diese Art zu reisen wieder.'] },
      woerter: [
        'Die Begründung: Die Züge seien nicht mehr wirtschaftlich.',
        'Seitdem fahren in Deutschland überhaupt keine Nachtzüge mehr.',
        'Sie übernahmen damals einen Teil der Strecken und kauften gebrauchte Wagen.',
        'Im Zug können sie dagegen entspannt schlafen und mitten in einer Stadt ankommen.',
        'Deshalb sind die Fahrkarten heute billiger als jeder Flug.',
        'Die meisten Verbindungen führen nämlich durch mehrere Länder.',
        'Die Betreiber haben deshalb neue, modernere Züge bestellt.',
        'In Online-Foren beschweren sich manche über unbequeme Betten und kaputte Toiletten.'
      ],
      items: [
        { nr: 10, l: 'a', ar: 'قبلها: أوقفت السكك الحديدية الألمانية القطارات الليلية. a تذكر السبب الرسمي (غير مربحة)، وبعدها التفاصيل: الطيران الرخيص.' },
        { nr: 11, l: 'c', ar: '«Sie» تعود إلى «die Österreichischen Bundesbahnen». b خاطئة: النص يقول إن القطارات عادت إلى ألمانيا.' },
        { nr: 12, l: 'd', ar: 'قبلها: المسافرون («Reisende») لا يريدون الطيران. d: «sie» = المسافرون، وفي القطار ينامون ويصلون إلى وسط المدينة.' },
        { nr: 13, l: 'f', ar: '«nämlich» تشرح لماذا التشغيل معقد: الرحلات تمر بعدة دول، وبعدها: قواعد مختلفة في كل دولة.' },
        { nr: 14, l: 'h', ar: 'قبلها: تجارب غير إيجابية فقط. h أول مثال (أسرّة غير مريحة)، وبعدها أمثلة أخرى (تأخير، مكيّف).' },
        { nr: 15, l: 'g', ar: 'القطارات محجوزة، فطلبوا قطارات جديدة. «Bis alle im Einsatz sind» = حتى تعمل كلها. e خاطئة: النص لا يقول إنها أرخص من الطيران.' }
      ]
    } },

    // ================================================================== LESEN 3
    l3: { aufgabe: {
      anweisung: 'Sie lesen in einer Zeitung einen Artikel über Bäume in der Stadt. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.',
      texte: [{
        quelle: 'aus einer Regionalzeitung (für das Training geschrieben)',
        titel: 'Schatten für die Stadt',
        text: 'Würzburg. Im Sommer 2022 zeigte das Thermometer in der Würzburger Innenstadt an mehreren Tagen über 38 Grad. Besonders auf den großen, gepflasterten Plätzen war es kaum auszuhalten. „Da haben wir gemerkt, dass wir handeln müssen“, sagt die Klimaschutzbeauftragte Dr. Eva Martens. Ihr Ziel: In den nächsten zehn Jahren sollen 5.000 neue Bäume in der Stadt gepflanzt werden.\nBäume sind nach Ansicht von Fachleuten die wirksamste Maßnahme gegen die Hitze in der Stadt. Sie spenden nicht nur Schatten, sondern kühlen auch die Luft, weil sie über ihre Blätter Wasser verdunsten. Messungen zeigen, dass es unter einer großen Linde bis zu zehn Grad kühler sein kann als auf einem Platz ohne Bäume. Gleichzeitig filtern Bäume Staub aus der Luft und nehmen bei Starkregen Wasser auf.\nDoch einen Baum in der Stadt zu pflanzen, ist komplizierter, als man denkt. Unter vielen Straßen liegen Leitungen für Strom, Gas und Internet, sodass für die Wurzeln kein Platz bleibt. „Manchmal müssen wir einen Standort nach dem anderen prüfen, bis wir einen geeigneten finden“, erzählt Martens. Ein neuer Straßenbaum kostet deshalb einschließlich Pflanzung und Pflege in den ersten Jahren oft mehrere tausend Euro.\nHinzu kommt, dass viele der klassischen Stadtbäume mit den heißen, trockenen Sommern schlecht zurechtkommen. Ahorn und Birke leiden besonders. Die Stadt testet deshalb Baumarten aus Südeuropa und Asien, die an Hitze gewöhnt sind. Auf einer Versuchsfläche am Stadtrand wachsen derzeit 30 verschiedene Arten. Welche sich bewähren, wird man erst in einigen Jahren wissen.\nNicht alle Bürgerinnen und Bürger sind begeistert. Für manche Bäume mussten Parkplätze wegfallen, was bei Anwohnern und Geschäftsleuten für Ärger sorgte. Andere beschweren sich über das Laub, das im Herbst die Gehwege bedeckt. Die Stadt setzt deshalb auf Information: Vor jeder größeren Pflanzaktion gibt es eine Versammlung, bei der die Anwohner ihre Fragen stellen können.\nUnd die Bürger können selbst helfen. Über ein Programm namens „Gießpaten“ übernehmen inzwischen über 600 Menschen die Verantwortung für einen Baum vor ihrer Haustür. Sie gießen ihn in trockenen Wochen mit 50 bis 100 Litern Wasser. „Gerade junge Bäume überleben die ersten Sommer oft nur dank dieser Hilfe“, sagt Martens. Für sie ist das Programm noch aus einem anderen Grund wichtig: „Wer sich um einen Baum kümmert, betrachtet ihn als seinen eigenen.“',
        beispiel: { nr: 0, t: 'Im Sommer 2022 …', o: ['wurden in Würzburg 5.000 Bäume gepflanzt.', 'war es in der Würzburger Innenstadt extrem heiß.', 'fiel in Würzburg viel Regen.'], l: 1 },
        items: [
          { nr: 16, t: 'Bäume kühlen die Luft, weil sie …', o: ['Wasser abgeben.', 'Staub filtern.', 'Regen speichern.'], l: 0,
            beleg: 'kühlen auch die Luft, weil sie über ihre Blätter Wasser verdunsten.',
            ar: '«Wasser verdunsten» = تُبخّر الماء = تطلقه في الهواء. الغبار والمطر فوائد أخرى، لا سبب التبريد.' },
          { nr: 17, t: 'Das Pflanzen von Straßenbäumen ist teuer, weil …', o: ['die Bäume aus dem Ausland kommen.', 'oft lange nach einem passenden Ort gesucht werden muss.', 'die Leitungen verlegt werden müssen.'], l: 1,
            beleg: '„Manchmal müssen wir einen Standort nach dem anderen prüfen …“ Ein neuer Straßenbaum kostet deshalb …',
            ar: 'البحث عن مكان مناسب يأخذ وقتًا، و«deshalb» تربط ذلك بالتكلفة. النص لا يقول إن الأسلاك تُنقل.' },
          { nr: 18, t: 'Auf der Versuchsfläche …', o: ['weiß man schon, welche Arten am besten sind.', 'wachsen vor allem Ahorn und Birken.', 'werden Bäume getestet, die Hitze gut vertragen.'], l: 2,
            beleg: 'Die Stadt testet deshalb Baumarten aus Südeuropa und Asien, die an Hitze gewöhnt sind.',
            ar: 'أنواع معتادة على الحرارة. النتيجة «erst in einigen Jahren» = لا نعرفها بعد.' },
          { nr: 19, t: 'Einige Anwohner ärgern sich, weil …', o: ['Parkplätze verschwunden sind.', 'die Bäume zu wenig Schatten geben.', 'sie nicht informiert werden.'], l: 0,
            beleg: 'Für manche Bäume mussten Parkplätze wegfallen, was bei Anwohnern und Geschäftsleuten für Ärger sorgte.',
            ar: '«Parkplätze wegfallen» = اختفاء المواقف. الخيار c عكس النص: المدينة تنظّم اجتماعات إعلامية.' },
          { nr: 20, t: 'Die „Gießpaten“ …', o: ['werden von der Stadt bezahlt.', 'versorgen junge Bäume mit Wasser.', 'pflanzen selbst neue Bäume.'], l: 1,
            beleg: 'Sie gießen ihn in trockenen Wochen mit 50 bis 100 Litern Wasser.',
            ar: '«gießen» = يسقون الأشجار. لا يُذكر أجر ولا زراعة.' },
          { nr: 21, t: 'Eva Martens hält das Programm auch deshalb für wichtig, weil …', o: ['die Stadt dadurch Geld spart.', 'es neue Arbeitsplätze schafft.', 'die Menschen so eine Beziehung zu den Bäumen aufbauen.'], l: 2,
            beleg: '„Wer sich um einen Baum kümmert, betrachtet ihn als seinen eigenen.“',
            ar: 'من يعتني بشجرة يعدّها شجرته = علاقة شخصية بالأشجار.' }
        ]
      }]
    } },

    // ================================================================== LESEN 4
    l4: { aufgabe: {
      anweisung: 'Sie lesen in einer Zeitschrift Meinungsäußerungen zur Frage, ob Busse und Bahnen kostenlos sein sollten. Welche Äußerung passt zu welcher Überschrift?\nEine Äußerung passt nicht. Die Äußerung a ist das Beispiel und kann nicht noch einmal verwendet werden.',
      beispiel: { nr: 0, t: 'Auch Menschen mit wenig Geld sollen mobil sein', l: 'a' },
      items: [
        { nr: 22, t: 'Ohne Busverbindung bleibt das Auto unverzichtbar', l: 'h', ar: 'بيرند: في قريته يمر الباص مرتين يوميًّا فقط، فلا غنى عن السيارة.' },
        { nr: 23, t: 'Die Beschäftigten befürchten eine Überlastung', l: 'f', ar: 'أحمد سائق باص: الخطوط مزدحمة الآن، والركاب سيزيدون دون باصات أو سائقين جدد.' },
        { nr: 24, t: 'Zuerst muss der Verkehr zuverlässiger werden', l: 'b', ar: 'فيليكس: القطار يتعطل كثيرًا، فالأولوية للقطارات الموثوقة والموظفين.' },
        { nr: 25, t: 'Gute Erfahrungen an einem Wochentag', l: 'c', ar: 'سفينيا: الباص مجاني يوم السبت في مدينتها، ووسط المدينة صار أكثر حيوية.' },
        { nr: 26, t: 'Ein unfaires Finanzierungsmodell', l: 'd', ar: 'مارتن: الجميع يدفع بالضرائب، حتى من لا باص عنده، وهذا ظلم.' },
        { nr: 27, t: 'Das Preissystem ist zu kompliziert', l: 'g', ar: 'بيترا: المشكلة ليست السعر، بل المناطق وأنواع التذاكر. رأي ليا (e) عن المناخ لا يناسب أي عنوان.' }
      ],
      anzeigen: [
        { b: 'a', titel: 'Gerda, Kassel', text: 'Ich habe kein Auto mehr und fahre jeden Tag mit dem Bus. Das Monatsticket ist für meine kleine Rente ein großer Posten. Wenn Busse und Bahnen kostenlos wären, könnte ich öfter meine Schwester am anderen Ende der Stadt besuchen.' },
        { b: 'b', titel: 'Felix, München', text: 'Kostenlos ist schön und gut, aber was nützt mir das, wenn die S-Bahn jeden zweiten Tag ausfällt oder zu spät kommt? Bevor man über Gratistickets redet, sollte man das Geld lieber in zuverlässige Züge und mehr Personal stecken.' },
        { b: 'c', titel: 'Svenja, Tübingen', text: 'In unserer Stadt sind die Busse samstags schon seit Jahren kostenlos. Seitdem ist die Innenstadt am Wochenende viel belebter, und die Geschäfte freuen sich über mehr Kundschaft. Ich kann das anderen Städten nur empfehlen.' },
        { b: 'd', titel: 'Martin, Hamburg', text: 'Irgendjemand muss das ja bezahlen. Am Ende zahlen alle über ihre Steuern dafür, auch Menschen, die gar keinen Bus vor der Tür haben. Das finde ich ungerecht.' },
        { b: 'e', titel: 'Lea, Freiburg', text: 'Wenn wir das Klima schützen wollen, müssen mehr Leute das Auto stehen lassen. Ein kostenloser Nahverkehr wäre ein starkes Signal. Ich bin allerdings nicht sicher, ob wirklich Autofahrer umsteigen oder ob nur Fußgänger und Radfahrer öfter Bus fahren.' },
        { b: 'f', titel: 'Ahmed, Dortmund', text: 'Ich fahre seit 15 Jahren Bus, und zwar als Fahrer. Schon jetzt sind viele Linien zu den Stoßzeiten völlig überfüllt. Wenn die Fahrt kostenlos wird, kommen noch mehr Fahrgäste, aber es gibt nicht mehr Busse und schon gar nicht mehr Fahrer. Das wäre ein Chaos.' },
        { b: 'g', titel: 'Petra, Bonn', text: 'Für mich als Mutter ist das größte Problem nicht der Preis, sondern das Tarifsystem. Welche Zone, welches Ticket für die Kinder, Einzelfahrt oder Tageskarte? Ein einfaches System mit einem Preis für alle wäre schon ein großer Fortschritt.' },
        { b: 'h', titel: 'Bernd, Rostock', text: 'Ich wohne in einem Dorf, in dem der Bus zweimal am Tag fährt: morgens um sechs und nachmittags um drei. Ob der kostenlos ist oder nicht, spielt für mich keine Rolle. Ohne Auto wäre ich hier verloren.' }
      ]
    } },

    // ================================================================== LESEN 5
    l5: { aufgabe: {
      anweisung: 'Sie lesen die Nutzungsbedingungen eines Carsharing-Anbieters. Welche Überschriften aus dem Inhaltsverzeichnis passen zu den Paragrafen?\nVier Überschriften werden nicht gebraucht.',
      ueberschriften: ['Anmeldung und Voraussetzungen', 'Buchung', 'Tanken und Laden', 'Sauberkeit im Fahrzeug', 'Schäden und Unfälle', 'Rückgabe des Fahrzeugs', 'Fahrten ins Ausland', 'Preise und Abrechnung'],
      beispiel: { titel: 'Paragraf 1', text: '(1) Kundin oder Kunde kann jede Person werden, die mindestens 21 Jahre alt ist und seit mindestens zwei Jahren einen gültigen Führerschein besitzt. (2) Für die Anmeldung sind Personalausweis und Führerschein im Original vorzulegen.', l: 'a' },
      items: [
        { nr: 28, titel: 'Paragraf 3', l: 'c', text: '(1) Ist der Tank am Ende einer Fahrt zu weniger als einem Viertel gefüllt, ist das Fahrzeug an einer Tankstelle zu betanken. (2) Bezahlt wird mit der Tankkarte, die sich im Handschuhfach befindet. (3) Elektrofahrzeuge sind nach der Fahrt an einer der markierten Ladesäulen anzuschließen.', ar: 'البنزين وبطاقة الوقود وشحن السيارات الكهربائية = Tanken und Laden. «am Ende einer Fahrt» فخ: الموضوع ليس إعادة السيارة.' },
        { nr: 29, titel: 'Paragraf 5', l: 'e', text: '(1) Vor Fahrtantritt ist das Fahrzeug auf sichtbare Mängel zu überprüfen. Neue Kratzer oder Beulen sind über die App mit einem Foto zu melden. (2) Bei einem Unfall ist in jedem Fall die Polizei zu rufen, auch wenn kein anderes Fahrzeug beteiligt ist. (3) Die Selbstbeteiligung beträgt 500 Euro pro Schadensfall.', ar: 'خدوش وحوادث وشرطة = Schäden und Unfälle. «500 Euro» فخ: الفقرة لا تتكلم عن الأسعار.' },
        { nr: 30, titel: 'Paragraf 7', l: 'g', text: '(1) Fahrten nach Österreich, in die Schweiz, nach Frankreich, in die Niederlande und nach Dänemark sind gestattet. (2) Für Fahrten in andere Länder ist vorher eine schriftliche Genehmigung einzuholen. (3) Die Fahrzeuge müssen in jedem Fall in Deutschland zurückgegeben werden.', ar: 'الدول المجاورة وإذن مكتوب لدول أخرى = Fahrten ins Ausland. الجملة الأخيرة فقط عن الإعادة.' }
      ]
    } },

    // ================================================================== HÖREN 1
    h1: { aufgabe: {
      texte: [
        { titel: 'Beispiel', max: 1, lines: [
          { s: 'm', n: 'Tom', t: 'Lena, ich habe noch eine Karte für das Konzert am Samstag. Mein Bruder ist krank geworden. Willst du mitkommen?' },
          { s: 'w', n: 'Lena', t: 'Am Samstag? Schade, da habe ich Nachtdienst im Krankenhaus. Aber frag doch Sarah, die liebt diese Band.' },
          { s: 'm', n: 'Tom', t: 'Gute Idee, ich rufe sie gleich an.' }
        ],
          beispiel: [
            { nr: '01', typ: 'rf', t: 'Lena kann am Samstag nicht mitkommen.', l: 'R' },
            { nr: '02', t: 'Warum hat Tom eine Karte übrig?', o: ['Sein Bruder ist krank.', 'Er hat aus Versehen zwei gekauft.', 'Sarah hat abgesagt.'], l: 0 }
          ],
          items: [] },
        { titel: 'Text 1', max: 1, lines: [
          { s: 'w', n: 'Frau Klein', t: 'Herr Rashid, fahren Sie jetzt mit dem Zug zur Arbeit? Ich habe Sie heute Morgen am Bahnhof gesehen.' },
          { s: 'm', n: 'Herr Rashid', t: 'Ja, seit die Firma uns das Deutschlandticket bezahlt. Früher bin ich mit dem Auto gekommen und stand jeden Morgen eine halbe Stunde im Stau.' },
          { s: 'w', n: 'Frau Klein', t: 'Und ist der Zug pünktlich?' },
          { s: 'm', n: 'Herr Rashid', t: 'Nicht immer, letzte Woche hatte er zweimal Verspätung. Aber dafür kann ich im Zug in Ruhe Zeitung lesen. Und das Auto habe ich verkauft, das spart viel Geld.' }
        ],
          items: [
            { nr: 1, typ: 'rf', t: 'Die Firma von Herrn Rashid bezahlt sein Ticket.', l: 'R', ar: '«seit die Firma uns das Deutschlandticket bezahlt» = الشركة تدفع التذكرة.' },
            { nr: 2, typ: 'abc', t: 'Was hat Herr Rashid gemacht?', o: ['Er hat sein Auto verkauft.', 'Er ist näher an die Firma gezogen.', 'Er fährt jetzt mit dem Fahrrad.'], l: 0, ar: '«das Auto habe ich verkauft» = باع سيارته.' }
          ] },
        { titel: 'Text 2', max: 1, lines: [
          { s: 'm', n: 'Herr Gruber', t: 'Hallo, Frau Okonkwo, hier ist Herr Gruber, der Hausmeister. Ich rufe wegen Ihrer Heizung an. Der Techniker kann leider erst am Donnerstag kommen und nicht schon morgen, weil ihm noch ein Ersatzteil fehlt. Er kommt zwischen 8 und 12 Uhr. Wenn Sie dann nicht zu Hause sind, können Sie mir auch Ihren Schlüssel geben, dann lasse ich ihn rein. Bis dahin stelle ich Ihnen heute Abend ein elektrisches Heizgerät vor die Tür. Bitte melden Sie sich kurz, ob das so passt.' }
        ],
          items: [
            { nr: 3, typ: 'rf', t: 'Die Heizung wird morgen repariert.', l: 'F', ar: '«erst am Donnerstag … und nicht schon morgen» = يوم الخميس، لا غدًا.' },
            { nr: 4, typ: 'abc', t: 'Was bietet der Hausmeister an?', o: ['die Heizung selbst zu reparieren', 'ein Ersatzteil zu kaufen', 'dem Techniker die Wohnung aufzuschließen'], l: 2, ar: '«dann lasse ich ihn rein» = سيفتح الباب للفني إذا لم تكن في البيت.' }
          ] },
        { titel: 'Text 3', max: 1, lines: [
          { s: 'w', n: 'Julia', t: 'Omar, hast du schon im Restaurant für Mias Geburtstag reserviert?' },
          { s: 'm', n: 'Omar', t: 'Ich habe es versucht, aber der Italiener ist am Freitag komplett ausgebucht.' },
          { s: 'w', n: 'Julia', t: 'Oh nein. Und jetzt?' },
          { s: 'm', n: 'Omar', t: 'Ich habe mir überlegt: Wir könnten bei mir zu Hause kochen. Meine Wohnung ist groß genug, und jeder bringt etwas mit. Das ist sowieso persönlicher.' },
          { s: 'w', n: 'Julia', t: 'Gute Idee! Aber Mia soll nichts merken. Ich sage ihr, dass wir zwei nur ins Kino gehen, und dann bringe ich sie zu dir.' }
        ],
          items: [
            { nr: 5, typ: 'rf', t: 'Die Freunde feiern Mias Geburtstag in einem Restaurant.', l: 'F', ar: 'المطعم محجوز بالكامل، فسيحتفلون في بيت عمر.' },
            { nr: 6, typ: 'abc', t: 'Was plant Julia?', o: ['Mia zu überraschen', 'einen Kuchen zu backen', 'mit Mia ins Kino zu gehen'], l: 0, ar: '«Mia soll nichts merken» = مفاجأة. السينما مجرد حجة («Ich sage ihr, dass …»).' }
          ] },
        { titel: 'Text 4', max: 1, lines: [
          { s: 'w', n: 'Durchsage', t: 'Liebe Kundinnen und Kunden, nur heute bis 18 Uhr: Alle Wintermäntel und Jacken in der zweiten Etage sind um 30 Prozent reduziert. Außerdem erhalten Sie in unserer Schuhabteilung beim Kauf von zwei Paar Schuhen das günstigere Paar zum halben Preis. Bitte beachten Sie: Wegen Bauarbeiten ist der Aufzug auf der linken Seite außer Betrieb. Bitte nutzen Sie die Rolltreppen oder den Aufzug neben dem Haupteingang. Wir wünschen Ihnen einen angenehmen Einkauf.' }
        ],
          items: [
            { nr: 7, typ: 'rf', t: 'Jacken sind heute günstiger.', l: 'R', ar: '«Alle Wintermäntel und Jacken … um 30 Prozent reduziert» = تخفيض اليوم.' },
            { nr: 8, typ: 'abc', t: 'Was gilt in der Schuhabteilung?', o: ['Alle Schuhe kosten die Hälfte.', 'Wer zwei Paar kauft, bekommt eines günstiger.', 'Das zweite Paar ist gratis.'], l: 1, ar: 'عند شراء زوجين: الأرخص بنصف السعر، لا مجانًا.' }
          ] },
        { titel: 'Text 5', max: 1, lines: [
          { s: 'm', n: 'Herr Weber', t: 'Frau Demir, Sie hatten doch nach einer Fortbildung im Bereich Buchhaltung gefragt.' },
          { s: 'w', n: 'Frau Demir', t: 'Ja, genau. Ich habe einen Kurs bei der Industrie- und Handelskammer gefunden, jeden Dienstag- und Donnerstagabend.' },
          { s: 'm', n: 'Herr Weber', t: 'Die Firma übernimmt die Kosten gern. Allerdings möchte ich, dass Sie danach mindestens zwei Jahre bei uns bleiben. Das ist bei uns so üblich.' },
          { s: 'w', n: 'Frau Demir', t: 'Das ist kein Problem, ich fühle mich hier sehr wohl. Muss ich dafür etwas unterschreiben?' },
          { s: 'm', n: 'Herr Weber', t: 'Ja, die Personalabteilung schickt Ihnen eine Vereinbarung.' }
        ],
          items: [
            { nr: 9, typ: 'rf', t: 'Frau Demir muss den Kurs selbst bezahlen.', l: 'F', ar: '«Die Firma übernimmt die Kosten» = الشركة تدفع.' },
            { nr: 10, typ: 'abc', t: 'Was verlangt Herr Weber?', o: ['dass sie die Prüfung besteht', 'dass sie danach in der Firma bleibt', 'dass sie den Kurs während der Arbeitszeit macht'], l: 1, ar: '«mindestens zwei Jahre bei uns bleiben» = أن تبقى في الشركة سنتين على الأقل.' }
          ] }
      ]
    } },

    // ================================================================== HÖREN 2
    h2: { aufgabe: {
      anweisung: 'Sie hören im Radio ein Interview mit einer Bäckerin. Sie hören den Text zweimal. Wählen Sie bei jeder Aufgabe die richtige Lösung.\nLesen Sie jetzt die Aufgaben 11 bis 16. Dazu haben Sie 90 Sekunden Zeit.',
      texte: [
        { titel: 'Radiointerview: Von Alexandria nach Leipzig', max: 2, lines: [
          { s: 'm', n: 'Moderator', t: 'Willkommen bei „Neue Nachbarn“. Unser Gast heute ist Yasmin Farouk. Sie kam vor neun Jahren aus Alexandria nach Leipzig und hat dort vor drei Jahren eine eigene Bäckerei eröffnet: ägyptisches Gebäck und deutsches Brot unter einem Dach. Frau Farouk, wie kam es dazu?' },
          { s: 'w', n: 'Yasmin Farouk', t: 'Eigentlich bin ich Chemikerin. In Ägypten habe ich in einem Labor gearbeitet. Als ich mit meinem Mann nach Deutschland kam, wurde mein Abschluss aber nur teilweise anerkannt, und ich hätte noch zwei Jahre studieren müssen. Das konnte ich mir damals mit zwei kleinen Kindern nicht leisten. Gebacken habe ich schon immer gern, also habe ich mit 34 noch eine Ausbildung als Bäckerin gemacht.' },
          { s: 'm', n: 'Moderator', t: 'Mit 34 noch einmal Auszubildende, war das nicht schwer?' },
          { s: 'w', n: 'Yasmin Farouk', t: 'Am Anfang schon. Ich war die Älteste in der Berufsschule, und die Fachsprache war eine echte Herausforderung. Wörter wie „Sauerteig“ oder „Gärzeit“ lernt man in keinem Deutschkurs. Aber mein Meister war sehr geduldig. Er hat mir alles zweimal erklärt, wenn es nötig war. Ohne ihn hätte ich das nicht geschafft.' },
          { s: 'm', n: 'Moderator', t: 'Und dann die eigene Bäckerei. Wie haben Sie das finanziert?' },
          { s: 'w', n: 'Yasmin Farouk', t: 'Das war das Schwierigste. Zwei Banken haben mir keinen Kredit gegeben, weil ich keine Sicherheiten hatte. Erst über ein Programm der Stadt für Gründerinnen mit Migrationsgeschichte habe ich einen günstigen Kredit und eine Beratung bekommen. Die Beratung war fast noch wichtiger als das Geld. Ich wusste vorher nichts über Steuern oder Versicherungen.' },
          { s: 'm', n: 'Moderator', t: 'Was verkaufen Sie?' },
          { s: 'w', n: 'Yasmin Farouk', t: 'Morgens vor allem Brötchen und Vollkornbrot, wie jede Bäckerei. Die Deutschen lieben ihr Brot, da darf man keine Kompromisse machen. Aber am Nachmittag kommen viele Kunden wegen der ägyptischen Spezialitäten: Basbousa, Konafa und im Ramadan natürlich Kahk, das sind Kekse mit Puderzucker. Am Anfang dachte ich, dass hauptsächlich arabische Kunden kommen würden. Heute sind mehr als die Hälfte Deutsche. Viele sind neugierig und fragen, wie man das macht.' },
          { s: 'm', n: 'Moderator', t: 'Gibt es Unterschiede zwischen Ihren Kunden?' },
          { s: 'w', n: 'Yasmin Farouk', t: 'Ja, die Ägypter mögen es süßer, die Deutschen weniger süß. Deshalb backe ich die Basbousa jetzt in zwei Varianten. Und die Deutschen wollen immer genau wissen, welche Zutaten drin sind, wegen Allergien. Das finde ich richtig. In Ägypten fragt danach kaum jemand.' },
          { s: 'm', n: 'Moderator', t: 'Wie sieht Ihr Arbeitstag aus?' },
          { s: 'w', n: 'Yasmin Farouk', t: 'Mein Wecker klingelt um drei Uhr. Um vier beginnen wir zu backen, um sechs öffnet der Laden. Ich habe inzwischen vier Angestellte, darunter zwei Auszubildende: einen jungen Mann aus Syrien und eine junge Frau aus Leipzig. Mir ist wichtig, dass ich jungen Leuten die Chance gebe, die ich selbst bekommen habe.' },
          { s: 'm', n: 'Moderator', t: 'Was planen Sie für die Zukunft?' },
          { s: 'w', n: 'Yasmin Farouk', t: 'Viele Kunden fragen, ob ich Kurse anbiete. Deshalb möchte ich im nächsten Jahr eine kleine Backschule eröffnen, in der man ägyptisches Gebäck selbst backen lernt. Eine zweite Filiale? Vielleicht irgendwann. Erst einmal möchte ich morgens ein bisschen länger schlafen.' },
          { s: 'm', n: 'Moderator', t: 'Vielen Dank, Frau Farouk.' }
        ],
          items: [
            { nr: 11, typ: 'abc', t: 'Warum arbeitet Yasmin Farouk nicht als Chemikerin?', o: ['Sie wollte lieber einen praktischen Beruf.', 'Sie hätte noch einmal studieren müssen.', 'In Leipzig gab es keine Stellen.'], l: 1, ar: 'شهادتها اعتُرف بها جزئيًّا فقط، وكانت ستحتاج إلى سنتين دراسة، ولم تستطع ذلك مع طفلين.' },
            { nr: 12, typ: 'abc', t: 'Was hat ihr in der Ausbildung besonders geholfen?', o: ['ein geduldiger Ausbilder', 'ein Deutschkurs für Fachsprache', 'andere ältere Auszubildende'], l: 0, ar: '«mein Meister war sehr geduldig … Ohne ihn hätte ich das nicht geschafft».' },
            { nr: 13, typ: 'abc', t: 'Wie hat sie die Bäckerei finanziert?', o: ['mit einem Kredit ihrer Hausbank', 'mit Unterstützung eines Förderprogramms', 'mit dem Geld ihrer Familie'], l: 1, ar: 'بنكان رفضا، ثم «ein Programm der Stadt» أعطاها قرضًا واستشارة.' },
            { nr: 14, typ: 'abc', t: 'Wer kauft heute in ihrer Bäckerei?', o: ['vor allem arabische Kunden', 'nur Kunden aus der Nachbarschaft', 'mehrheitlich deutsche Kunden'], l: 2, ar: '«Heute sind mehr als die Hälfte Deutsche.» توقعها الأول كان خاطئًا.' },
            { nr: 15, typ: 'abc', t: 'Was hat sie für deutsche Kunden geändert?', o: ['Sie backt manche Süßigkeiten weniger süß.', 'Sie bietet kein Gebäck mit Nüssen mehr an.', 'Sie öffnet den Laden später.'], l: 0, ar: 'البسبوسة بنوعين: أحلى للمصريين وأقل حلاوة للألمان.' },
            { nr: 16, typ: 'abc', t: 'Was plant sie?', o: ['eine zweite Filiale zu eröffnen', 'Backkurse anzubieten', 'mehr Auszubildende einzustellen'], l: 1, ar: '«eine kleine Backschule eröffnen». الفرع الثاني «vielleicht irgendwann» فقط.' }
          ] }
      ]
    } },

    // ================================================================== HÖREN 3
    h3: { aufgabe: {
      kontext: 'Thema: Brauchen wir eine Steuer auf süße Getränke?',
      personen: ['der Moderator', 'Katja Werner, Ernährungsmedizinerin', 'Rainer Kolb, Getränkehersteller'],
      beispiel: { nr: 0, t: 'In Deutschland ist das Thema noch umstritten.', l: 0 },
      texte: [
        { titel: 'Radiodiskussion: Pro und Contra', max: 1, lines: [
          { s: 'm', n: 'Moderator', t: 'Willkommen zu „Pro und Contra“. In Großbritannien gibt es sie seit Jahren, in Deutschland wird noch darüber gestritten: eine Steuer auf stark zuckerhaltige Getränke. Bei mir sind die Ernährungsmedizinerin Katja Werner und Rainer Kolb, Geschäftsführer eines mittelständischen Getränkeherstellers. Frau Werner, warum brauchen wir eine Zuckersteuer?' },
          { s: 'w', n: 'Katja Werner', t: 'Weil wir ein enormes Problem mit Übergewicht haben, gerade bei Kindern. Süße Getränke spielen dabei eine besondere Rolle, weil man den Zucker trinkt, ohne satt zu werden. Ein halber Liter Limonade enthält oft mehr als fünfzehn Stück Würfelzucker.' },
          { s: 'm2', n: 'Rainer Kolb', t: 'Dass Übergewicht ein Problem ist, bestreite ich nicht. Aber Limonade allein ist nicht schuld. Kinder bewegen sich heute viel weniger als früher und sitzen stundenlang vor Bildschirmen. Eine Steuer auf ein einziges Produkt ändert daran gar nichts.' },
          { s: 'm', n: 'Moderator', t: 'Großbritannien hat aber gute Erfahrungen gemacht, oder?' },
          { s: 'w', n: 'Katja Werner', t: 'Sehr gute sogar. Das Interessante ist: Die meisten Hersteller haben die Steuer gar nicht an die Kunden weitergegeben, sondern einfach weniger Zucker in ihre Getränke getan. Der Zuckergehalt in Limonaden ist dort deutlich gesunken.' },
          { s: 'm2', n: 'Rainer Kolb', t: 'Das haben wir übrigens auch schon gemacht, und zwar freiwillig. Unsere Apfelschorle enthält heute dreißig Prozent weniger Zucker als vor fünf Jahren. Dafür brauchen wir keinen Staat, der uns zwingt.' },
          { s: 'm', n: 'Moderator', t: 'Wenn die Industrie das freiwillig tut, warum dauert es dann so lange? Selbstverpflichtungen gibt es doch seit Jahren, und viel ist nicht passiert.' },
          { s: 'm2', n: 'Rainer Kolb', t: 'Nun, man muss den Geschmack langsam umstellen. Wenn wir den Zucker von heute auf morgen halbieren, kaufen die Kunden einfach die Produkte der Konkurrenz.' },
          { s: 'w', n: 'Katja Werner', t: 'Genau deshalb brauchen wir eine Regel für alle. Dann hat kein Hersteller einen Nachteil.' },
          { s: 'm', n: 'Moderator', t: 'Kritiker sagen, eine solche Steuer treffe vor allem ärmere Familien.' },
          { s: 'w', n: 'Katja Werner', t: 'Das Argument höre ich oft. Aber gerade ärmere Familien sind besonders stark von Übergewicht betroffen. Wenn man die Einnahmen der Steuer zum Beispiel in kostenloses Schulessen oder in Sportvereine steckt, profitieren sie am Ende am meisten.' },
          { s: 'm2', n: 'Rainer Kolb', t: 'Da bin ich skeptisch. Steuereinnahmen verschwinden erfahrungsgemäß im allgemeinen Haushalt. Ich würde lieber mehr Sportunterricht an den Schulen sehen.' },
          { s: 'w', n: 'Katja Werner', t: 'Da wären wir uns ja einig. Mehr Sport ist immer richtig, aber er ersetzt keine gesunde Ernährung.' },
          { s: 'm', n: 'Moderator', t: 'Vielen Dank Ihnen beiden für das Gespräch.' }
        ],
          items: [
            { nr: 17, typ: 'wer', t: 'Bewegungsmangel ist ein wichtiger Grund für Übergewicht.', l: 2, ar: 'راينر كولب: «Kinder bewegen sich heute viel weniger als früher».' },
            { nr: 18, typ: 'wer', t: 'Wegen der Steuer wurden die Rezepte geändert.', l: 1, ar: 'كاتيا فيرنر: في بريطانيا وضع المصنّعون سكرًا أقل بدل رفع السعر.' },
            { nr: 19, typ: 'wer', t: 'Freiwillige Maßnahmen haben bisher wenig bewirkt.', l: 0, ar: 'المذيع: «Selbstverpflichtungen gibt es doch seit Jahren, und viel ist nicht passiert».' },
            { nr: 20, typ: 'wer', t: 'Eine zu schnelle Änderung des Geschmacks würde Kunden vertreiben.', l: 2, ar: 'كولب: إذا خفّضنا السكر فجأة «kaufen die Kunden … die Produkte der Konkurrenz».' },
            { nr: 21, typ: 'wer', t: 'Mit dem Geld könnte man gesunde Angebote für Kinder finanzieren.', l: 1, ar: 'فيرنر: الإيرادات لطعام مدرسي مجاني أو للأندية الرياضية.' },
            { nr: 22, typ: 'wer', t: 'Der Staat verwendet zusätzliche Einnahmen oft nicht für den geplanten Zweck.', l: 2, ar: 'كولب: «Steuereinnahmen verschwinden … im allgemeinen Haushalt».' }
          ] }
      ]
    } },

    // ================================================================== HÖREN 4
    h4: { aufgabe: {
      anweisung: 'Sie hören einen Vortrag. Die Rednerin spricht über Freundschaften. Sie hören den Text zweimal. Wählen Sie bei jeder Aufgabe die richtige Lösung.\nLesen Sie jetzt die Aufgaben 23 bis 30. Dazu haben Sie 90 Sekunden Zeit.',
      texte: [
        { titel: 'Vortrag: Freundschaft im Erwachsenenalter', max: 2, lines: [
          { s: 'w', n: 'Hannah Seifert', t: 'Guten Abend und herzlich willkommen. Mein Name ist Hannah Seifert, ich bin Soziologin und forsche seit vielen Jahren zum Thema Freundschaft. Wenn ich Menschen frage, was ihnen im Leben wichtig ist, nennen fast alle Gesundheit, Familie und Freunde. Trotzdem investieren wir in Freundschaften oft am wenigsten Zeit. Warum das so ist und was man dagegen tun kann, darum geht es heute.' },
          { s: 'w', n: 'Hannah Seifert', t: 'Beginnen wir mit einer Zahl: Wie viele enge Freunde hat ein Mensch durchschnittlich? Studien kommen auf etwa drei bis fünf. Das klingt wenig, aber für eine wirklich enge Beziehung braucht man viel Zeit. Forscher haben berechnet, dass aus einer Bekanntschaft erst nach etwa zweihundert gemeinsam verbrachten Stunden eine enge Freundschaft wird.' },
          { s: 'w', n: 'Hannah Seifert', t: 'In der Schule und im Studium entstehen Freundschaften fast von allein, denn wir sehen dieselben Menschen jeden Tag, ohne es planen zu müssen. Nach dem dreißigsten Lebensjahr wird es schwieriger. Beruf, Partnerschaft und Kinder nehmen viel Zeit in Anspruch, und viele Menschen ziehen für die Arbeit in eine andere Stadt. Die Zahl der Freunde nimmt deshalb in der Lebensmitte bei den meisten deutlich ab.' },
          { s: 'w', n: 'Hannah Seifert', t: 'Dabei sind Freundschaften für unsere Gesundheit erstaunlich wichtig. Menschen mit stabilen sozialen Beziehungen leben im Durchschnitt länger. Einsamkeit dagegen ist nach einigen Studien ähnlich schädlich wie Rauchen. Und das Problem betrifft nicht nur alte Menschen, wie viele denken. Besonders häufig fühlen sich junge Erwachsene zwischen 18 und 30 einsam.' },
          { s: 'w', n: 'Hannah Seifert', t: 'Gibt es Unterschiede zwischen Männern und Frauen? Ein bisschen schon. Frauen treffen sich häufiger, um zu reden; sie sitzen sich sozusagen gegenüber. Männer unternehmen eher etwas zusammen: Sie spielen Fußball, reparieren ein Auto oder gehen angeln. Sie stehen Schulter an Schulter. Beide Formen sind gleich wertvoll. Es ist nicht so, dass Männerfreundschaften oberflächlicher wären.' },
          { s: 'w', n: 'Hannah Seifert', t: 'Wie kann man nun als Erwachsener neue Freunde finden? Mein wichtigster Rat: Suchen Sie regelmäßige Treffen. Ein Kurs, ein Verein oder ein Chor, wo man dieselben Menschen jede Woche sieht, ist viel wirksamer als eine einzelne Party. Freundschaft braucht Wiederholung.' },
          { s: 'w', n: 'Hannah Seifert', t: 'Und wie pflegt man bestehende Freundschaften? Hier haben digitale Medien durchaus ihren Platz. Eine kurze Nachricht, ein Foto, eine Sprachnachricht zeigen: Ich denke an dich. Allerdings zeigen Untersuchungen, dass Videoanrufe oder Treffen deutlich mehr zur Nähe beitragen als Textnachrichten. Die Stimme und das Gesicht des anderen sind eben durch nichts zu ersetzen.' },
          { s: 'w', n: 'Hannah Seifert', t: 'Zum Schluss möchte ich Ihnen eine kleine Aufgabe mitgeben: Denken Sie heute Abend an einen Freund oder eine Freundin, von dem oder der Sie lange nichts gehört haben, und melden Sie sich. Die meisten Menschen freuen sich viel mehr über so einen Anruf, als wir glauben. Vielen Dank für Ihre Aufmerksamkeit.' }
        ],
          items: [
            { nr: 23, typ: 'abc', t: 'Laut der Rednerin …', o: ['investieren wir viel Zeit in Freundschaften.', 'sind Freunde vielen wichtig, bekommen aber wenig Zeit.', 'ist die Familie wichtiger als Freunde.'], l: 1, ar: 'الكل يذكر الأصدقاء كشيء مهم، «Trotzdem investieren wir in Freundschaften oft am wenigsten Zeit».' },
            { nr: 24, typ: 'abc', t: 'Damit eine enge Freundschaft entsteht, …', o: ['braucht man viele gemeinsame Stunden.', 'muss man mindestens fünf Freunde haben.', 'reicht ein gemeinsames Hobby.'], l: 0, ar: '«nach etwa zweihundert gemeinsam verbrachten Stunden» = مئتا ساعة معًا.' },
            { nr: 25, typ: 'abc', t: 'Nach dem 30. Lebensjahr …', o: ['werden Freundschaften enger.', 'haben die meisten Menschen weniger Freunde.', 'findet man im Beruf leichter Freunde.'], l: 1, ar: '«Die Zahl der Freunde nimmt deshalb in der Lebensmitte … deutlich ab.»' },
            { nr: 26, typ: 'abc', t: 'Einsamkeit …', o: ['hat keine Folgen für die Gesundheit.', 'betrifft vor allem ältere Menschen.', 'betrifft auch viele junge Erwachsene.'], l: 2, ar: '«nicht nur alte Menschen … Besonders häufig … junge Erwachsene zwischen 18 und 30».' },
            { nr: 27, typ: 'abc', t: 'Männer …', o: ['haben oberflächlichere Freundschaften.', 'unternehmen mit Freunden eher etwas gemeinsam.', 'reden mehr als Frauen.'], l: 1, ar: '«Männer unternehmen eher etwas zusammen». الخيار a تنفيه المحاضِرة صراحةً.' },
            { nr: 28, typ: 'abc', t: 'Um neue Freunde zu finden, sollte man …', o: ['regelmäßig an Gruppenaktivitäten teilnehmen.', 'auf viele Partys gehen.', 'Freunde im Internet suchen.'], l: 0, ar: '«Ein Kurs, ein Verein oder ein Chor … viel wirksamer als eine einzelne Party.»' },
            { nr: 29, typ: 'abc', t: 'Was sagt die Rednerin über digitale Medien?', o: ['Textnachrichten schaden Freundschaften.', 'Videoanrufe schaffen mehr Nähe als Textnachrichten.', 'Man sollte sie möglichst nicht benutzen.'], l: 1, ar: '«Videoanrufe oder Treffen … deutlich mehr zur Nähe … als Textnachrichten». وللرسائل مكانها أيضًا.' },
            { nr: 30, typ: 'abc', t: 'Zum Schluss rät sie, …', o: ['heute Abend auf eine Party zu gehen.', 'weniger zu telefonieren.', 'sich bei einem alten Freund zu melden.'], l: 2, ar: '«Denken Sie … an einen Freund …, von dem … Sie lange nichts gehört haben, und melden Sie sich.»' }
          ] }
      ]
    } },

    // ================================================================== SCHREIBEN 1
    s1: {
      aufgabe: {
        key: 'goethe-b2-s1-4',
        situation: 'Sie schreiben einen Forumsbeitrag zum Thema „Ehrenamt“: Viele Organisationen suchen Menschen, die in ihrer Freizeit ohne Bezahlung helfen.',
        punkte: [
          'Äußern Sie Ihre Meinung zu ehrenamtlicher Arbeit.',
          'Nennen Sie Gründe, warum sich viele Menschen nicht engagieren.',
          'Beschreiben Sie ein Beispiel für ehrenamtliches Engagement, das Sie kennen.',
          'Machen Sie Vorschläge, wie man mehr Menschen für ein Ehrenamt gewinnen kann.'
        ],
        situation_ar: 'تكتب مساهمة في منتدى عن «العمل التطوعي»: كثير من المنظمات تبحث عن أشخاص يساعدون في وقت فراغهم دون أجر. عبّر عن رأيك في العمل التطوعي، واذكر أسباب عدم مشاركة كثير من الناس، وصِف مثالًا تعرفه، واقترح كيف يمكن كسب متطوعين أكثر. لا تنسَ المقدمة والخاتمة. 150 كلمة على الأقل.',
        placeholder: 'Helfen, ohne Geld zu verdienen?\n\nOb im Sportverein, bei der Tafel oder …',
        pruefliste: ['Einleitung', 'Punkt 1: Meinung zum Ehrenamt', 'Punkt 2: Gründe, warum viele nicht helfen', 'Punkt 3: ein Beispiel', 'Punkt 4: Vorschläge', 'Schluss', 'mindestens 150 Wörter', 'Absätze + Konnektoren']
      },
      muster: {
        text: 'Helfen, ohne Geld zu verdienen?\n\nOb im Sportverein, bei der Tafel oder in der Flüchtlingshilfe: Ohne Ehrenamtliche würde vieles in unserer Gesellschaft nicht funktionieren. Ich möchte hier meine Gedanken dazu teilen.\n\nIch halte ehrenamtliche Arbeit für sehr wertvoll. Wer anderen hilft, macht nicht nur sie glücklicher, sondern auch sich selbst. Man lernt neue Menschen kennen, sammelt Erfahrungen und hat das Gefühl, gebraucht zu werden.\n\nTrotzdem engagieren sich viele Menschen nicht. Der häufigste Grund ist wohl Zeitmangel: Wer Vollzeit arbeitet und Kinder hat, ist abends einfach müde. Andere wissen gar nicht, wo sie helfen könnten, oder haben Angst, sich langfristig verpflichten zu müssen.\n\nEin schönes Beispiel kenne ich aus meiner eigenen Familie. Mein Onkel in Kairo ist Arzt und behandelt jeden Freitag kostenlos Patienten in einer kleinen Klinik, die zu einer Moschee gehört. Viele Familien dort könnten sich einen Arzt sonst nicht leisten.\n\nDamit sich mehr Menschen engagieren, sollten Organisationen flexible Angebote machen, zum Beispiel einzelne Einsätze am Wochenende statt einer festen Verpflichtung. Außerdem könnten Arbeitgeber ihre Mitarbeitenden für ein paar Stunden im Monat freistellen. Und eine Internetseite, auf der man Angebote in der Nähe findet, würde vielen den Einstieg erleichtern.\n\nFür mich steht fest: Jeder kann etwas geben, auch wenn es nur eine Stunde im Monat ist.',
        teile: [
          ['Einleitung', 'Ob im Sportverein, bei der Tafel oder …: Ohne Ehrenamtliche würde …', 'أمثلة سريعة ثم جملة بـ Konjunktiv II تُظهر أهمية الموضوع.'],
          ['Punkt 1: Meinung', 'Ich halte … für sehr wertvoll. … nicht nur …, sondern auch …', 'رأي واضح مع nicht nur … sondern auch.'],
          ['Punkt 2: Gründe', 'Trotzdem … Der häufigste Grund ist wohl … Andere …', 'trotzdem تربط بالفقرة السابقة، ثم ثلاثة أسباب.'],
          ['Punkt 3: Beispiel', 'Mein Onkel in Kairo … in einer kleinen Klinik, die …', 'مثال حقيقي محدد من مصر مع جملة وصل.'],
          ['Punkt 4: Vorschläge', 'Damit …, sollten … · Außerdem könnten … · … würde … erleichtern', 'ثلاثة اقتراحات بأفعال مساعدة مختلفة.'],
          ['Schluss', 'Für mich steht fest: …, auch wenn …', 'خاتمة قوية مع auch wenn.']
        ]
      }
    },

    // ================================================================== SCHREIBEN 2
    s2: {
      aufgabe: {
        key: 'goethe-b2-s2-4',
        situation: 'Sie besuchen an einer Sprachschule einen Deutschkurs B2 am Abend. Wegen einer neuen Arbeitsstelle können Sie abends nicht mehr kommen. Schreiben Sie an den Leiter der Sprachschule, Herrn Albrecht.',
        punkte: [
          'Beschreiben Sie Ihre neue Situation.',
          'Fragen Sie nach einem anderen Kurs.',
          'Bitten Sie um eine Teilnahmebestätigung.',
          'Sagen Sie, was Ihnen im Kurs gefallen hat.'
        ],
        situation_ar: 'تدرس الألمانية B2 في دورة مسائية بمدرسة لغات. بسبب عمل جديد لم تعد تستطيع الحضور مساءً. اكتب إلى مدير المدرسة السيد ألبرشت: صِف وضعك الجديد، واسأل عن دورة أخرى، واطلب شهادة حضور، وقل ما أعجبك في الدورة. رتّب النقاط، ولا تنسَ التحية والختام. 100 كلمة على الأقل.',
        placeholder: 'Sehr geehrter Herr Albrecht,\n\nich besuche seit … Ihren Abendkurs B2 …',
        pruefliste: ['Anrede: Sehr geehrter Herr Albrecht,', 'neue Situation (Arbeit)', 'Frage nach einem anderen Kurs', 'Bitte um Teilnahmebestätigung', 'was im Kurs gut war', 'Mit freundlichen Grüßen + Name', 'mindestens 100 Wörter', 'höfliche Bitten (Konjunktiv II)']
      },
      muster: {
        text: 'Sehr geehrter Herr Albrecht,\n\nich besuche seit Januar Ihren Abendkurs B2 bei Frau Schmitt und möchte Ihnen heute eine Änderung mitteilen.\n\nAb dem 1. April beginne ich eine neue Stelle als Pflegehelferin in einem Krankenhaus. Da ich dort im Spätdienst bis 21 Uhr arbeite, kann ich leider nicht mehr am Abendkurs teilnehmen.\n\nGibt es an Ihrer Schule vielleicht einen Vormittagskurs auf demselben Niveau, in den ich wechseln könnte? Es wäre schön, wenn ich ohne lange Pause weiterlernen könnte.\n\nAußerdem würde ich Sie bitten, mir eine Bestätigung über meine bisherige Teilnahme auszustellen, da mein Arbeitgeber einen Nachweis meiner Deutschkenntnisse braucht.\n\nZum Schluss möchte ich sagen, dass mir der Kurs sehr gut gefallen hat, vor allem die vielen Gespräche über aktuelle Themen. Frau Schmitt ist eine tolle Lehrerin.\n\nMit freundlichen Grüßen\nSalma Ibrahim',
        teile: [
          ['Anrede + Anlass', 'ich besuche seit … und möchte Ihnen heute eine Änderung mitteilen.', 'من أنت، وسبب الرسالة في جملة واحدة.'],
          ['Situation', 'Ab dem 1. April beginne ich … Da ich …, kann ich leider nicht mehr …', 'الوضع الجديد مع da للسبب.'],
          ['Frage nach Kurs', 'Gibt es … vielleicht …, in den ich wechseln könnte? Es wäre schön, wenn …', 'سؤال مهذب وأمنية بـ Konjunktiv II.'],
          ['Bitte', 'Außerdem würde ich Sie bitten, … auszustellen, da …', 'طلب رسمي مع سبب.'],
          ['Lob + Schluss', 'Zum Schluss möchte ich sagen, dass … · Mit freundlichen Grüßen', 'ختام إيجابي ثم التحية الرسمية.']
        ]
      }
    },

    // ================================================================== SPRECHEN 1
    sp1: {
      aufgabe: {
        situation_ar: 'اختر موضوعًا واحدًا: الموضوع 1 «توفير المال» (صِف عدة إمكانيات / صِف إمكانية واحدة بالتفصيل / اذكر المزايا والعيوب وقيّمها) أو الموضوع 2 «رعاية الأطفال» (صِف أشكالًا مختلفة / اذكر المزايا والعيوب وقيّمها / صِف شكلًا واحدًا بالتفصيل). قدّم عرضًا نحو 3 دقائق، ثم أجب عن الأسئلة.',
        themen: [
          { nr: 1, titel: 'Geld sparen',
            punkte: ['Beschreiben Sie mehrere Möglichkeiten.', 'Beschreiben Sie eine Möglichkeit genauer.', 'Nennen Sie Vor- und Nachteile und bewerten Sie diese.'],
            muster: 'Ich möchte heute über das Thema „Geld sparen“ sprechen. Gerade in Zeiten, in denen alles teurer wird, beschäftigt diese Frage viele Menschen. Zuerst stelle ich verschiedene Möglichkeiten vor, dann gehe ich auf eine davon genauer ein, und am Ende nenne ich Vor- und Nachteile.\nEs gibt viele Wege, im Alltag Geld zu sparen. Man kann zum Beispiel Preise vergleichen und Sonderangebote nutzen. Viele Menschen kochen selbst, statt essen zu gehen oder Fertiggerichte zu kaufen. Man kann auch gebrauchte Sachen kaufen oder Dinge mit Nachbarn teilen. Eine weitere Möglichkeit ist, ein Haushaltsbuch zu führen, also jede Ausgabe aufzuschreiben. Und schließlich kann man jeden Monat automatisch einen festen Betrag auf ein Sparkonto überweisen.\nIch möchte jetzt genauer auf das Haushaltsbuch eingehen. Ich führe es seit zwei Jahren mit einer App auf meinem Handy. Jedes Mal, wenn ich etwas kaufe, trage ich den Betrag ein und wähle eine Kategorie: Lebensmittel, Kleidung, Freizeit und so weiter. Am Monatsende sehe ich genau, wofür ich mein Geld ausgegeben habe. Am Anfang war ich ziemlich überrascht: Allein für Kaffee unterwegs habe ich fast 60 Euro im Monat ausgegeben.\nDer größte Vorteil dieser Methode ist, dass man seine Gewohnheiten erkennt und gezielt etwas ändern kann. Außerdem kostet sie nichts. Ein Nachteil ist allerdings, dass man sehr diszipliniert sein muss. Wer ein paar Tage vergisst, etwas einzutragen, verliert schnell den Überblick. Trotzdem finde ich das Haushaltsbuch sehr sinnvoll, besonders für junge Leute, die gerade ihre erste eigene Wohnung haben.\nZusammenfassend kann man sagen, dass man nicht auf alles verzichten muss, um zu sparen. Oft reicht es, genauer hinzuschauen. Vielen Dank fürs Zuhören.',
            fragen: [
              { wer: 'Partnerin', s: 'w', t: 'Und wofür sparst du gerade?', a: 'Für eine Reise nach Ägypten im Sommer. Ich möchte mit meiner Frau und den Kindern meine Eltern besuchen, und vier Flugtickets sind ziemlich teuer.' },
              { wer: 'Prüfer', s: 'm', t: 'Sollte man Kindern beibringen, mit Geld umzugehen? Wie?', a: 'Unbedingt. Ich finde, Kinder sollten früh Taschengeld bekommen, damit sie lernen, sich ihr Geld einzuteilen. Wenn sie alles am ersten Tag ausgeben, merken sie, dass danach nichts mehr übrig ist. Das ist eine wichtige Erfahrung.' }
            ] },
          { nr: 2, titel: 'Kinderbetreuung',
            punkte: ['Beschreiben Sie verschiedene Formen.', 'Nennen Sie Vor- und Nachteile und bewerten Sie diese.', 'Beschreiben Sie eine Form genauer.'],
            muster: 'In meinem Vortrag geht es um die Frage, wie Kinder betreut werden können, wenn beide Eltern arbeiten. Ich stelle zuerst verschiedene Formen vor, dann spreche ich über ihre Vor- und Nachteile, und zum Schluss beschreibe ich eine Form genauer.\nIn Deutschland gehen viele kleine Kinder in eine Kita, also eine Kindertagesstätte. Eine andere Möglichkeit ist eine Tagesmutter, die drei bis fünf Kinder bei sich zu Hause betreut. Manche Familien bekommen Hilfe von den Großeltern, und wer genug Geld hat, stellt eine Kinderfrau ein. Schließlich gibt es auch Eltern, die ihre Arbeitszeit reduzieren und sich die Betreuung teilen.\nJede Form hat Vor- und Nachteile. In der Kita lernen die Kinder, mit anderen zu spielen und zu teilen, und die Erzieherinnen und Erzieher sind gut ausgebildet. Allerdings sind die Gruppen oft groß, und es gibt zu wenige Plätze. Bei einer Tagesmutter ist die Gruppe kleiner und die Atmosphäre familiärer. Wenn sie krank ist, fällt die Betreuung aber aus. Großeltern kosten nichts und lieben die Kinder, doch nicht jede Familie hat sie in der Nähe. Insgesamt halte ich eine gute Kita für die beste Lösung, weil die Kinder dort viel lernen und die Eltern zuverlässig planen können.\nIch möchte jetzt die Betreuung durch die Großeltern genauer beschreiben, weil sie in Ägypten sehr verbreitet ist. Als ich klein war, haben meine Eltern beide gearbeitet, und ich war jeden Tag bei meiner Großmutter. Sie hat für mich gekocht, mir Geschichten erzählt und mir das Lesen beigebracht. Diese Zeit gehört zu meinen schönsten Erinnerungen. Hier in Deutschland vermissen meine Kinder das sehr, weil ihre Großeltern so weit weg wohnen.\nZum Schluss möchte ich sagen: Die beste Betreuung ist die, bei der sich das Kind wohlfühlt und die Eltern beruhigt arbeiten können. Vielen Dank für Ihre Aufmerksamkeit.',
            fragen: [
              { wer: 'Partner', s: 'm', t: 'Wie habt ihr in Deutschland einen Kitaplatz gefunden?', a: 'Das war gar nicht einfach. Wir haben uns bei sieben Kitas angemeldet und mussten fast ein Jahr warten. In dieser Zeit hat meine Frau weniger gearbeitet.' },
              { wer: 'Prüferin', s: 'w', t: 'Sollte die Kita für alle Familien kostenlos sein?', a: 'Ich finde schon, denn Bildung beginnt nicht erst in der Schule. In einigen Bundesländern ist die Kita schon kostenlos. Wichtiger als der Preis ist aber, dass es genug Plätze und genug Personal gibt.' }
            ] }
        ],
        partner_frage: 'Zu Thema 1: Welche App benutzt du für dein Haushaltsbuch, und kostet sie etwas?\nZu Thema 2: Du hast gesagt, dass es zu wenige Kitaplätze gibt. Was sollte die Stadt deiner Meinung nach dagegen tun?'
      }
    },

    // ================================================================== SPRECHEN 2
    sp2: {
      aufgabe: {
        situation: 'Diskutieren Sie mit Ihrer Partnerin / Ihrem Partner die Frage: „Sollten Haustiere in Mietwohnungen grundsätzlich erlaubt sein?“',
        punkte: ['Lärm und Rücksicht auf die Nachbarn', 'Allergien', 'Schäden in der Wohnung', 'Haustiere gegen Einsamkeit', 'Rechte der Vermieter'],
        situation_ar: 'ناقش مع شريكك السؤال: «هل يجب أن يُسمح بالحيوانات الأليفة في الشقق المستأجرة دائمًا؟». جوانب ممكنة: الضوضاء ومراعاة الجيران، والحساسية، والأضرار في الشقة، والحيوانات ضد الوحدة، وحقوق المؤجّرين.',
        rollen: ['Ich bin A (dafür, beginnt) · أنا مع السماح', 'Ich bin B (dagegen) · أنا ضد السماح الدائم'],
        muster_ar: 'لاحظ: كل طرف يأخذ كلمة من كلام شريكه ويردّ عليها (Kinder machen auch Lärm ← Kinder kann man nicht mit Hunden vergleichen). يسأل B عن الوضع في مصر، ثم يقترح حلًّا وسطًا: الحيوانات الصغيرة مسموحة دائمًا، والكلاب بعد موافقة المؤجّر.',
        dialog: [
          { s: 'A', f: 'Standpunkt', t: 'Ich finde, Mieter sollten selbst entscheiden dürfen, ob sie ein Haustier haben. Für viele Menschen, besonders für ältere oder alleinstehende, ist ein Hund oder eine Katze ein wichtiger Begleiter gegen die Einsamkeit.' },
          { s: 'B', f: 'Verständnis + widersprechen', t: 'Das verstehe ich. Trotzdem bin ich dagegen, dass Haustiere grundsätzlich erlaubt sind. In einem Mehrfamilienhaus wohnen viele Menschen auf engem Raum, und ein Hund, der den ganzen Tag bellt, kann die Nachbarn wirklich stören.' },
          { s: 'A', f: 'teilweise zustimmen + Gegenargument', t: 'Da hast du recht, aber das ist doch eher die Ausnahme. Die meisten Hunde sind gut erzogen. Und Kinder machen auch Lärm, die verbietet ja auch niemand.' },
          { s: 'B', f: 'widersprechen + neues Argument', t: 'Kinder kann man aber nicht mit Hunden vergleichen. Und denk mal an Menschen mit Allergien. Wenn im Treppenhaus überall Katzenhaare sind, kann das für sie ein echtes Problem sein.' },
          { s: 'A', f: 'anerkennen + relativieren', t: 'Das ist ein wichtiger Punkt. Bei Katzen, die nur in der Wohnung leben, sehe ich das aber nicht so. Die kommen ja gar nicht ins Treppenhaus.' },
          { s: 'B', f: 'neues Argument', t: 'Mag sein. Mir geht es auch um die Wohnung selbst. Ein Vermieter hat das Recht, sein Eigentum zu schützen. Kratzer im Parkett oder kaputte Türen kosten viel Geld.' },
          { s: 'A', f: 'Gegenargument', t: 'Dafür gibt es doch die Kaution. Und wer einen Schaden verursacht, muss ihn sowieso bezahlen, ob mit oder ohne Tier.' },
          { s: 'B', f: 'einschränken + nachfragen', t: 'Theoretisch ja. In der Praxis ist es aber oft schwierig, das Geld zu bekommen. Wie ist das eigentlich in Ägypten? Haben dort viele Menschen Haustiere?' },
          { s: 'A', f: 'Beispiel aus Ägypten', t: 'Weniger als hier. In Kairo halten manche Familien Katzen oder Vögel, Hunde sind in Wohnungen eher selten. Dafür gibt es viele Straßenkatzen, um die sich die Nachbarn gemeinsam kümmern. Das finde ich eigentlich sehr schön.' },
          { s: 'B', f: 'Kompromiss vorschlagen', t: 'Interessant. Vielleicht wäre das eine Lösung: Kleine Tiere wie Katzen, Vögel oder Fische sind immer erlaubt, und bei Hunden muss man den Vermieter fragen.' },
          { s: 'A', f: 'zustimmen + Bedingung', t: 'Das wäre ein vernünftiger Kompromiss. Allerdings sollte der Vermieter einen Hund nur ablehnen dürfen, wenn er einen guten Grund hat.' },
          { s: 'B', f: 'zustimmen + ergänzen', t: 'Einverstanden. Und die Nachbarn sollten vorher informiert werden, damit es später keinen Streit gibt.' },
          { s: 'A', f: 'zusammenfassen', t: 'Dann sind wir uns einig: kleine Tiere ja, Hunde nach Absprache.' },
          { s: 'B', f: 'abschließen', t: 'Genau. Grundsätzlich bleibe ich aber dabei, dass der Vermieter mitreden darf.' }
        ]
      }
    }
  };
})();
