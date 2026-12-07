/* Prüfungstraining B1 – Modellsatz 2 (eigene Texte, Format Goethe-/ÖSD-Zertifikat B1)
   Je Teil nur aufgabe (+ muster); alles andere (Erklärungen, Redemittel) kommt aus dem Teil selbst. */
(function () {
  var M = window.HA_PRUEFUNG.modelle = window.HA_PRUEFUNG.modelle || {};
  M[2] = {
    // ---------------------------------------------------------------- LESEN
    l1: { aufgabe: {
      blog: { kopf: 'TareksWeg.de', unter: 'Neu in Stuttgart – Geschichten aus meinem Alltag', datum: 'Sonntag, den 6. Oktober',
        text: 'Hallo zusammen,\nheute erzähle ich euch, wie ich in Deutschland meinen Führerschein gemacht habe. In Ägypten bin ich schon zehn Jahre Auto gefahren, deshalb dachte ich, dass ich meinen ägyptischen Führerschein einfach umschreiben lassen kann. Leider war das nicht so einfach: Bei der Führerscheinstelle hat man mir erklärt, dass ich die theoretische und die praktische Prüfung noch einmal machen muss.\nAlso habe ich mich bei einer Fahrschule angemeldet. Zum Glück konnte ich die Theorie auch auf Arabisch lernen. Trotzdem habe ich jeden Abend mit einer App geübt, weil viele Verkehrsregeln hier anders sind als bei uns. Die Theorieprüfung habe ich beim ersten Mal bestanden.\nDie praktische Prüfung war schwieriger. Beim ersten Versuch habe ich an einer Kreuzung einem Radfahrer die Vorfahrt genommen – und der Prüfer hat die Prüfung sofort beendet. Ich war sehr enttäuscht. Meine Fahrlehrerin, Frau Lange, hat mich aber beruhigt: „Das passiert vielen. Wir üben einfach noch ein paar Stunden.“ Danach sind wir vor allem in der Innenstadt gefahren, wo es viele Radwege gibt.\nVier Wochen später hatte ich den zweiten Termin, und diesmal hat alles geklappt! Ein eigenes Auto kaufe ich aber noch nicht, denn mit Bus und Bahn komme ich in Stuttgart gut zur Arbeit. Ein Auto brauche ich vor allem am Wochenende, wenn wir einen Ausflug machen. Dafür nutze ich dann Carsharing.\n\nBis zum nächsten Mal,\neuer Tarek' },
      beispiel: { nr: 0, t: 'Tarek hat jetzt einen deutschen Führerschein.', l: 'R' },
      items: [
        { nr: 1, t: 'Tarek ist vor seiner Zeit in Deutschland noch nie Auto gefahren.', l: 'F', beleg: 'In Ägypten bin ich schon zehn Jahre Auto gefahren', ar: 'قاد السيارة في مصر عشر سنوات.' },
        { nr: 2, t: 'Tarek konnte seinen ägyptischen Führerschein nicht einfach umschreiben lassen.', l: 'R', beleg: 'Leider war das nicht so einfach', ar: 'كان عليه أن يؤدي الامتحانين النظري والعملي من جديد.' },
        { nr: 3, t: 'Tarek hat für die Theorie nur in der Fahrschule gelernt.', l: 'F', beleg: 'Trotzdem habe ich jeden Abend mit einer App geübt', ar: 'تدرّب أيضًا كل مساء بتطبيق، فليس «nur in der Fahrschule».' },
        { nr: 4, t: 'Bei der ersten praktischen Prüfung hat Tarek einen Fehler mit einem Radfahrer gemacht.', l: 'R', beleg: 'einem Radfahrer die Vorfahrt genommen', ar: 'لم يعطِ راكب الدراجة حق الأولوية، فانتهى الامتحان.' },
        { nr: 5, t: 'Die Fahrlehrerin war mit Tarek unzufrieden.', l: 'F', beleg: 'hat mich aber beruhigt', ar: 'طمأنته وقالت إن هذا يحدث لكثيرين.' },
        { nr: 6, t: 'Am Wochenende fährt Tarek manchmal Auto.', l: 'R', beleg: 'Ein Auto brauche ich vor allem am Wochenende', ar: 'يحتاج السيارة في عطلة نهاية الأسبوع ويستخدم Carsharing.' }
      ]
    } },
    l2: { aufgabe: {
      texte: [
        { titel: 'Kaputt? Nicht wegwerfen!', unter: 'Im Repair-Café in Bremen reparieren Freiwillige alte Geräte.', quelle: 'aus einer deutschen Zeitung',
          text: 'Ein Toaster, der nicht mehr warm wird, eine Lampe ohne Licht, eine Hose mit Loch: Jeden zweiten Samstag bringen die Menschen in Bremen-Findorff ihre kaputten Sachen ins Repair-Café. Dort warten etwa fünfzehn Freiwillige, die gern basteln und reparieren – Elektriker, Schneiderinnen, aber auch Studenten. Gegründet hat das Café vor sechs Jahren der pensionierte Elektriker Werner Brandt. „Ich habe mich immer geärgert, wie viele Geräte im Müll landen, obwohl man sie leicht reparieren könnte“, sagt er.\nDie Reparatur ist kostenlos, aber die meisten Besucher geben eine kleine Spende. Davon kauft das Team Werkzeug und Kaffee. Ersatzteile müssen die Besucher allerdings selbst bezahlen. Wichtig ist Brandt, dass die Leute nicht nur warten, sondern zuschauen und mithelfen. „Viele merken dann, dass Reparieren gar nicht so schwer ist.“ Ungefähr zwei Drittel der Geräte funktionieren nach dem Besuch wieder. Nur bei modernen Handys hat das Team oft keine Chance, weil man sie kaum öffnen kann.',
          beispiel: { nr: 0, t: 'Das Repair-Café …', o: ['ist jeden zweiten Samstag geöffnet.', 'gibt es seit zwei Jahren.', 'repariert nur Elektrogeräte.'], l: 0 },
          items: [
            { nr: 7, t: 'In diesem Text geht es um …', o: ['einen neuen Elektroladen in Bremen.', 'einen Ort, an dem man kaputte Sachen reparieren lassen kann.', 'eine Schule für Elektriker.'], l: 1, ar: 'النص كله عن مقهى الإصلاح الذي يصلّح فيه متطوعون الأشياء المعطّلة.' },
            { nr: 8, t: 'Bei einer Reparatur im Repair-Café …', o: ['bezahlt man nur die Ersatzteile.', 'muss man eine Spende geben.', 'bezahlt man pro Stunde.'], l: 0, ar: '„Die Reparatur ist kostenlos … Ersatzteile müssen die Besucher … selbst bezahlen.“ والتبرع اختياري.' },
            { nr: 9, t: 'Werner Brandt möchte, dass die Besucher …', o: ['ihre Geräte später abholen.', 'bei der Reparatur mitmachen.', 'neue Geräte kaufen.'], l: 1, ar: '„dass die Leute nicht nur warten, sondern zuschauen und mithelfen“.' }
          ] },
        { titel: 'Ein Dorf rettet seinen Laden', unter: 'In Oberried im Schwarzwald gehört der Dorfladen jetzt den Bewohnern.', quelle: 'aus einer deutschen Zeitschrift',
          text: 'Vor drei Jahren war es so weit: Der letzte Supermarkt in Oberried schloss, weil der Besitzer in Rente ging und niemand das Geschäft übernehmen wollte. Für viele der 2800 Einwohner war das ein großes Problem, besonders für ältere Menschen ohne Auto. Bis zum nächsten Supermarkt sind es zwölf Kilometer, und der Bus fährt nur dreimal am Tag.\nDeshalb hatte die Bäckerin Anna Moser eine Idee: Die Bewohner sollten den Laden gemeinsam kaufen. Über 300 Familien machten mit und zahlten je 250 Euro. Heute verkauft der „Dorfladen Oberried“ Lebensmittel, Zeitungen und Briefmarken. Viele Produkte kommen von Bauernhöfen aus der Region. Zwei Verkäuferinnen arbeiten fest im Laden, am Wochenende helfen Ehrenamtliche. Im Laden gibt es außerdem eine kleine Kaffee-Ecke, die vor allem morgens voll ist. „Der Laden ist für uns viel mehr als ein Geschäft“, sagt Moser. „Hier trifft man sich und erfährt, was im Dorf los ist.“ Inzwischen haben schon Gemeinden aus ganz Deutschland angerufen, die das Modell kopieren möchten.',
          items: [
            { nr: 10, t: 'In diesem Text geht es um …', o: ['Bewohner, die zusammen ein Geschäft besitzen.', 'ein neues Café im Schwarzwald.', 'einen Supermarkt, der schließen muss.'], l: 0, ar: 'السكان اشتروا المتجر معًا ويديرونه. المقهى جزء صغير فقط من المتجر.' },
            { nr: 11, t: 'Der alte Supermarkt hat geschlossen, weil …', o: ['zu wenige Kunden gekommen sind.', 'der Besitzer aufgehört hat zu arbeiten.', 'ein neuer Supermarkt eröffnet hat.'], l: 1, ar: '„weil der Besitzer in Rente ging“ = تقاعد صاحبه.' },
            { nr: 12, t: 'Im Dorfladen …', o: ['arbeiten nur Ehrenamtliche.', 'gibt es nur Produkte aus der Region.', 'kann man auch Briefmarken kaufen.'], l: 2, ar: 'يبيع „Briefmarken“. فيه بائعتان ثابتتان، و„viele“ من المنتجات محلية، لا كلها.' }
          ] }
      ]
    } },
    l3: { aufgabe: {
      kontext: 'Einige Kolleginnen und Kollegen aus Ihrer Firma suchen passende Angebote.',
      beispiel: { nr: 0, t: 'Svenja möchte am Wochenende tanzen lernen.', l: 'e' },
      items: [
        { nr: 13, t: 'Jonas möchte ein Musikinstrument lernen. Er hat aber nur abends Zeit.', l: 'a', ar: 'a: Gitarrenunterricht … Montag bis Freitag ab 18 Uhr.' },
        { nr: 14, t: 'Frau Klein sucht jemanden, der am Samstagabend auf ihre Kinder aufpasst.', l: 'b', ar: 'b: Babysitter … auch abends und am Wochenende.' },
        { nr: 15, t: 'Mehmet möchte Sachen verkaufen, die er nicht mehr braucht.', l: 'i', ar: 'i: Flohmarkt … Verkaufen Sie, was Sie nicht mehr brauchen. ورشة الدراجات c للإصلاح فقط.' },
        { nr: 16, t: 'Lisa braucht Hilfe bei ihrer Steuererklärung.', l: 'j', ar: 'j: Lohnsteuerhilfe … Hilfe bei der Steuererklärung.' },
        { nr: 17, t: 'Herr Yilmaz zieht nächste Woche um und hat kein Auto.', l: 'f', ar: 'f: Umzugshilfe … Transporter mit Fahrer.' },
        { nr: 18, t: 'Petras Tochter hat schlechte Noten in Mathematik.', l: 'g', ar: 'g: Nachhilfe in Mathematik und Deutsch für Klasse 5 bis 10.' },
        { nr: 19, t: 'Andrea möchte einen Fotokurs machen.', l: '0', ar: 'لا يوجد إعلان عن دورة تصوير ← 0.' }
      ],
      anzeigen: [
        { b: 'a', titel: 'Musikschule Allegro', text: 'Gitarren- und Klavierunterricht für Erwachsene – Einzelunterricht Montag bis Freitag ab 18 Uhr.\nDie erste Probestunde ist kostenlos!' },
        { b: 'b', titel: 'Kinderbetreuung „Kleine Strolche“', text: 'Wir vermitteln zuverlässige Babysitter mit Erste-Hilfe-Kurs – auch abends und am Wochenende.\nTel. 0711 / 44 55 66' },
        { b: 'c', titel: 'Fahrradwerkstatt Speiche', text: 'Platter Reifen? Bremse kaputt? Wir reparieren Ihr Fahrrad schnell und günstig. Ersatzteile immer vorrätig.\nDi–Sa 10–18 Uhr' },
        { b: 'd', titel: 'Yoga im Park', text: 'Von Mai bis September jeden Sonntag um 10 Uhr auf der großen Wiese im Schlossgarten. Für alle, ohne Anmeldung, kostenlos. Bitte eine Matte mitbringen!' },
        { b: 'e', titel: 'Tanzschule Schwung', text: 'Salsa und Discofox für Anfänger – samstags 15 bis 16:30 Uhr. Sie können auch ohne Partner kommen!' },
        { b: 'f', titel: 'Umzugshilfe Stark', text: 'Transporter mit Fahrer und zwei starken Helfern – auch am Wochenende. Kartons bekommen Sie bei uns gratis.' },
        { b: 'g', titel: 'Lernstudio Plus', text: 'Nachhilfe in Mathematik und Deutsch für Schülerinnen und Schüler der Klassen 5 bis 10. Unsere Lehrkräfte sind Studierende der Uni Stuttgart.' },
        { b: 'h', titel: 'Kochkurs „Indien“', text: 'Curry, Linsen und frisches Brot: Lernen Sie die indische Küche kennen! Freitag, 18 bis 22 Uhr, 45 Euro inkl. Essen.' },
        { b: 'i', titel: 'Flohmarkt in der Stadthalle', text: 'Jeden ersten Sonntag im Monat. Verkaufen Sie, was Sie nicht mehr brauchen! Standgebühr: 10 Euro. Anmeldung unter www.flohmarkt-stadthalle.de' },
        { b: 'j', titel: 'Lohnsteuerhilfe Mitte', text: 'Wir helfen Arbeitnehmern und Rentnern bei der Steuererklärung. Beratung auch auf Englisch und Türkisch. Termine auch samstags.' }
      ]
    } },
    l4: { aufgabe: {
      anweisung: 'Lesen Sie die Texte 20 bis 26. Wählen Sie: Ist die Person für ein autofreies Stadtzentrum?',
      kontext: 'In einer Zeitung lesen Sie Kommentare zu einem Artikel über ein autofreies Stadtzentrum.',
      ueberschrift: 'LESERBRIEFE',
      beispiel: { nr: 0, name: 'Katrin, 34, Freiburg', l: 'J', t: 'Seit bei uns in der Altstadt keine Autos mehr fahren dürfen, kann ich mit meinen Kindern endlich in Ruhe durch die Straßen gehen. Die Luft ist besser, und es gibt viel mehr Cafés mit Tischen draußen. Ich möchte nie wieder zurück!' },
      items: [
        { nr: 20, name: 'Bernd, 58, Kassel', l: 'N', t: 'Ich habe ein kleines Schuhgeschäft in der Innenstadt. Viele meiner Kunden sind ältere Menschen, die mit dem Auto direkt vor den Laden fahren. Wenn das verboten wird, kommen sie nicht mehr. Für Geschäfte wie meins wäre das das Ende.', ar: 'المنع سيكون «نهاية» محله ← ضد.' },
        { nr: 21, name: 'Aylin, 22, Mannheim', l: 'J', t: 'Ich fahre jeden Tag mit dem Fahrrad zur Uni, und in der Innenstadt habe ich oft richtig Angst, weil die Autos so eng an mir vorbeifahren. Ohne Autos wäre das Zentrum für Radfahrer und Fußgänger viel sicherer. Ich hoffe, dass die Stadt das bald umsetzt.', ar: 'تتمنى أن تنفّذ المدينة الفكرة قريبًا ← مع.' },
        { nr: 22, name: 'Gerhard, 71, Salzburg', l: 'N', t: 'Ich kann nicht mehr gut gehen, und der Bus hält nicht in der Nähe meiner Ärztin. Wie soll ich ohne Auto in die Stadt kommen? Die Politiker denken leider nur an junge, gesunde Menschen.', ar: 'سؤال بلاغي: كيف أصل دون سيارة؟ ← ضد.' },
        { nr: 23, name: 'Sabine, 45, Bern', l: 'J', t: 'Natürlich gibt es am Anfang Probleme, das ist klar. Aber andere Städte zeigen, dass es funktioniert: Nach ein paar Monaten sind sogar mehr Menschen in die Innenstadt gekommen als vorher. Man muss nur gute Parkhäuser am Stadtrand und genug Busse anbieten.', ar: 'تذكر المشكلات أولًا، ثم „Aber … dass es funktioniert“ ← مع.' },
        { nr: 24, name: 'Lukas, 29, Dortmund', l: 'N', t: 'Ich arbeite als Handwerker und muss oft schwere Werkzeuge zu meinen Kunden in der Altstadt bringen. Ein Fahrverbot würde meine Arbeit fast unmöglich machen. Mit dem Lastenrad kann ich keine Waschmaschine transportieren!', ar: 'المنع يجعل عمله شبه مستحيل ← ضد.' },
        { nr: 25, name: 'Hanna, 38, Graz', l: 'N', t: 'Weniger Verkehr im Zentrum finde ich grundsätzlich gut, und ich fahre selbst fast nur mit der Straßenbahn. Ein komplettes Verbot geht mir aber zu weit. Besser wären höhere Parkgebühren und mehr Tempo-30-Zonen.', ar: 'فخ: تحب تقليل المرور، لكن „Ein komplettes Verbot geht mir aber zu weit“ ← ضد المنع الكامل.' },
        { nr: 26, name: 'Michael, 50, Leipzig', l: 'J', t: 'Ich gebe zu, dass ich selbst gern mit dem Auto in die Stadt fahre, weil es bequem ist. Trotzdem: Wenn ich an unsere Kinder und die schlechte Luft denke, muss ich sagen, dass ein autofreies Zentrum die richtige Entscheidung ist.', ar: 'فخ: يحب سيارته، لكن „Trotzdem … die richtige Entscheidung“ ← مع.' }
      ]
    } },
    l5: { aufgabe: {
      kontext: 'Sie sind in ein Mehrfamilienhaus eingezogen und lesen die Hausordnung.',
      ueberschrift: 'HAUSORDNUNG',
      abschnitte: [
        ['Ruhezeiten', 'Bitte nehmen Sie Rücksicht auf Ihre Nachbarn. Von 22 bis 6 Uhr sowie an Sonn- und Feiertagen ganztägig gilt Ruhezeit. In dieser Zeit sind laute Musik und Arbeiten mit Bohrmaschinen nicht gestattet. Mittags zwischen 13 und 15 Uhr wird um Ruhe gebeten.'],
        ['Treppenhaus und Keller', 'Treppenhaus und Flure müssen frei bleiben. Kinderwagen dürfen im Erdgeschoss unter der Treppe abgestellt werden, Fahrräder nur im Fahrradkeller. Die Reinigung des Treppenhauses übernehmen die Mieterinnen und Mieter abwechselnd nach dem Plan am Eingang.'],
        ['Müll', 'Bitte trennen Sie den Müll: Papier, Glas, Verpackungen und Restmüll. Glasflaschen werfen Sie bitte nicht in die Tonnen im Hof, sondern in die Container an der Ecke Gartenstraße. Sperrmüll muss bei der Stadt angemeldet werden und darf nicht im Hof abgestellt werden.'],
        ['Waschküche', 'Die Waschküche im Keller kann von 7 bis 21 Uhr genutzt werden. Tragen Sie sich bitte vorher in die Liste an der Tür ein. Das Trocknen von Wäsche auf dem Balkon ist erlaubt, solange sie nicht über das Geländer hängt.'],
        ['Grillen', 'Auf den Balkonen ist Grillen nur mit Elektrogrills erlaubt. Im Garten dürfen Sie nach Absprache mit der Hausverwaltung auch einen Holzkohlegrill benutzen.']
      ],
      items: [
        { nr: 27, t: 'Laute Musik …', o: ['ist mittags verboten.', 'ist sonntags den ganzen Tag nicht erlaubt.', 'darf man bis 23 Uhr hören.'], l: 1, ar: '„an Sonn- und Feiertagen ganztägig … nicht gestattet“. وقت الظهر: „wird um Ruhe gebeten“ = طلب لا منع.' },
        { nr: 28, t: 'Fahrräder …', o: ['darf man unter die Treppe stellen.', 'muss man in den Keller bringen.', 'darf man im Hof abstellen.'], l: 1, ar: '„Fahrräder nur im Fahrradkeller“. تحت الدرج لعربات الأطفال فقط.' },
        { nr: 29, t: 'Glasflaschen …', o: ['kommen in die Tonnen im Hof.', 'muss man bei der Stadt anmelden.', 'bringt man zu den Containern an der Straßenecke.'], l: 2, ar: '„nicht in die Tonnen im Hof, sondern in die Container an der Ecke“. التسجيل لدى المدينة للأثاث الكبير (Sperrmüll).' },
        { nr: 30, t: 'Auf dem Balkon …', o: ['darf man mit einem Elektrogrill grillen.', 'darf man keine Wäsche trocknen.', 'darf man mit Holzkohle grillen, wenn die Hausverwaltung zustimmt.'], l: 0, ar: 'الشواء بالفحم في الحديقة فقط، لا في البلكونة. وتجفيف الغسيل مسموح.' }
      ]
    } },

    // ---------------------------------------------------------------- HÖREN
    h1: { aufgabe: {
      texte: [
        { titel: 'Text 1', lines: [{ s: 'w', r: 1.05, t: 'Guten Tag, Herr Mansour, hier ist die Zahnarztpraxis Doktor Schäfer. Sie haben morgen um zehn Uhr einen Termin bei uns. Leider ist Doktor Schäfer krank. Wir können Ihnen aber einen neuen Termin am Mittwoch um halb neun anbieten. Bitte rufen Sie uns bis heute Abend zurück und sagen Sie uns, ob der Termin passt. Vielen Dank und auf Wiederhören!' }],
          items: [
            { nr: 1, typ: 'rf', t: 'Der Termin morgen findet nicht statt.', l: 'R', ar: 'الطبيب مريض، لذلك يُقترح موعد جديد.' },
            { nr: 2, typ: 'abc', t: 'Der neue Termin ist am Mittwoch um …', o: ['8:30 Uhr.', '9:30 Uhr.', '10 Uhr.'], l: 0, ar: '„um halb neun“ = 8:30. الساعة العاشرة هي موعد الغد الملغى.' }
          ] },
        { titel: 'Text 2', lines: [{ s: 'm', r: 1.05, t: 'Liebe Kundinnen und Kunden, wegen Umbauarbeiten ist unsere Fleisch- und Käsetheke heute ab vierzehn Uhr geschlossen. Abgepacktes Fleisch und abgepackten Käse finden Sie weiterhin in den Kühlregalen in Gang drei. Und noch ein Tipp: In unserer Backabteilung bekommen Sie ab achtzehn Uhr alle Brote und Brötchen zum halben Preis. Vielen Dank für Ihr Verständnis!' }],
          items: [
            { nr: 3, typ: 'rf', t: 'An der Käsetheke kann man heute den ganzen Tag einkaufen.', l: 'F', ar: 'القسم مغلق اليوم من الساعة 14.' },
            { nr: 4, typ: 'abc', t: 'Ab 18 Uhr …', o: ['ist der Supermarkt geschlossen.', 'kosten Brot und Brötchen weniger.', 'gibt es Käse zum halben Preis.'], l: 1, ar: '„alle Brote und Brötchen zum halben Preis“.' }
          ] },
        { titel: 'Text 3', lines: [{ s: 'm2', r: 1.1, t: 'Und jetzt die Verkehrsmeldungen. Auf der A sieben zwischen Hannover und Hildesheim gibt es nach einem Unfall zehn Kilometer Stau. Die Polizei empfiehlt, die Autobahn an der Ausfahrt Laatzen zu verlassen und über die Bundesstraße sechs zu fahren. Die Sperrung dauert voraussichtlich bis siebzehn Uhr. Auf allen anderen Autobahnen in Niedersachsen ist der Verkehr frei.' }],
          items: [
            { nr: 5, typ: 'rf', t: 'Auf der A7 gibt es einen langen Stau.', l: 'R', ar: '„zehn Kilometer Stau“.' },
            { nr: 6, typ: 'abc', t: 'Die Polizei empfiehlt, …', o: ['bis 17 Uhr zu warten.', 'eine andere Autobahn zu nehmen.', 'die Autobahn bei Laatzen zu verlassen.'], l: 2, ar: '„an der Ausfahrt Laatzen zu verlassen“. الساعة 17 هي نهاية الإغلاق، والطريق البديل طريق سريع اتحادي (Bundesstraße) لا Autobahn.' }
          ] },
        { titel: 'Text 4', lines: [{ s: 'w2', a: 'ch', r: 1.0, t: 'Achtung, eine Information für alle Passagiere des Fluges LX dreihundertvierundzwanzig nach Kairo: Ihr Flug startet heute nicht von Gate B zwölf, sondern von Gate D vier. Das Boarding beginnt um fünfzehn Uhr zwanzig. Bitte halten Sie Ihre Bordkarte und Ihren Pass bereit. Wir wünschen Ihnen einen angenehmen Flug.' }],
          items: [
            { nr: 7, typ: 'rf', t: 'Der Flug nach Kairo hat Verspätung.', l: 'F', ar: 'لم يُذكر أي تأخير، تغيّرت البوابة فقط.' },
            { nr: 8, typ: 'abc', t: 'Die Passagiere sollen zu …', o: ['Gate B 12.', 'Gate D 4.', 'Gate D 12.'], l: 1, ar: '„nicht von Gate B zwölf, sondern von Gate D vier“.' }
          ] },
        { titel: 'Text 5', lines: [{ s: 'w', r: 1.0, t: 'Herzlich willkommen bei der Volkshochschule. Unser Büro ist zurzeit nicht besetzt. Unsere Öffnungszeiten sind Montag bis Donnerstag von neun bis sechzehn Uhr und Freitag von neun bis zwölf Uhr. Für die Anmeldung zu unseren Sprachkursen müssen Sie nicht anrufen: Sie können sich ganz einfach im Internet anmelden. Wenn Sie Fragen zu den Kursgebühren haben, schreiben Sie uns bitte eine E-Mail.' }],
          items: [
            { nr: 9, typ: 'rf', t: 'Am Freitag ist das Büro bis 16 Uhr geöffnet.', l: 'F', ar: 'يوم الجمعة حتى الساعة 12 فقط.' },
            { nr: 10, typ: 'abc', t: 'Für einen Sprachkurs anmelden kann man sich …', o: ['nur am Telefon.', 'per E-Mail.', 'online.'], l: 2, ar: '„im Internet anmelden“ = online. البريد الإلكتروني لأسئلة الرسوم فقط.' }
          ] }
      ]
    } },
    h2: { aufgabe: {
      kontext: 'Sie machen mit Ihrer Familie eine Führung durch einen Tierpark.',
      texte: [
        { titel: 'Führung', max: 1, lines: [{ s: 'm', r: 1.02, t: 'Guten Morgen, liebe Besucherinnen und Besucher, und herzlich willkommen im Tierpark Grünwald! Ich bin Martin, und ich zeige Ihnen heute die wichtigsten Bereiche unseres Parks. Unsere Tour dauert etwa neunzig Minuten. Zuerst ein paar Regeln: Bitte füttern Sie die Tiere nicht. Viele Besucher meinen es gut, aber das falsche Futter macht die Tiere krank. Für Kinder gibt es im Streichelzoo spezielles Futter, das man am Eingang für einen Euro kaufen kann. Wir beginnen gleich hier bei den Elefanten. Unsere Elefantenfamilie hat im Frühling ein Baby bekommen, die kleine Mali. Sie ist jetzt sechs Monate alt und wiegt schon zweihundert Kilo. Danach gehen wir zum Affenhaus. Das Affenhaus ist ganz neu, es wurde erst im letzten Jahr eröffnet. Um elf Uhr sehen wir dann die Fütterung der Seelöwen – das ist für Kinder immer der Höhepunkt. Bitte setzen Sie sich dort in die ersten Reihen, wenn Sie kleine Kinder haben. Zum Schluss kommen wir zum Spielplatz neben dem Restaurant. Dort endet die Führung, und Sie können so lange bleiben, wie Sie möchten. Der Park schließt heute um achtzehn Uhr. Haben Sie noch Fragen? Nein? Dann los!' }],
          items: [
            { nr: 11, typ: 'abc', t: 'Futter für die Tiere …', o: ['darf man überall geben.', 'kann man für den Streichelzoo kaufen.', 'bekommt man kostenlos am Eingang.'], l: 1, ar: 'علف خاص للأطفال في حديقة الملاطفة، يُشترى عند المدخل بيورو واحد.' },
            { nr: 12, typ: 'abc', t: 'Das Elefantenbaby …', o: ['ist im Frühling geboren.', 'wiegt schon zwei Tonnen.', 'ist ein Jahr alt.'], l: 0, ar: '„im Frühling ein Baby bekommen“. وزنه 200 كيلو، وعمره 6 أشهر.' },
            { nr: 13, typ: 'abc', t: 'Das Affenhaus …', o: ['wird gerade gebaut.', 'gibt es seit dem letzten Jahr.', 'ist heute geschlossen.'], l: 1, ar: '„erst im letzten Jahr eröffnet“.' },
            { nr: 14, typ: 'abc', t: 'Familien mit kleinen Kindern sollen bei den Seelöwen …', o: ['die Tiere selbst füttern.', 'vorne sitzen.', 'hinter einer Linie bleiben.'], l: 1, ar: '„in die ersten Reihen“ = في الصفوف الأمامية.' },
            { nr: 15, typ: 'abc', t: 'Die Führung endet …', o: ['am Eingang.', 'um 18 Uhr.', 'beim Spielplatz.'], l: 2, ar: '„Zum Schluss … zum Spielplatz … Dort endet die Führung“. الساعة 18 موعد إغلاق الحديقة.' }
          ] }
      ]
    } },
    h3: { aufgabe: {
      kontext: 'Sie sind in der Kantine und hören, wie sich zwei Kollegen unterhalten.',
      texte: [
        { titel: 'Gespräch', max: 1, lines: [
          { s: 'w', n: 'Julia', t: 'Hallo Sami, ist hier noch frei?' },
          { s: 'm', n: 'Sami', t: 'Klar, setz dich! Sag mal, du siehst müde aus. Alles in Ordnung?' },
          { s: 'w', n: 'Julia', t: 'Ach, ich habe am Wochenende kaum geschlafen. Wir sind umgezogen.' },
          { s: 'm', n: 'Sami', t: 'Wirklich? Ich dachte, ihr wolltet erst im Sommer umziehen.' },
          { s: 'w', n: 'Julia', t: 'Ja, eigentlich schon. Aber dann haben wir eine größere Wohnung gefunden, und die war sofort frei. Da mussten wir uns schnell entscheiden.' },
          { s: 'm', n: 'Sami', t: 'Und wo wohnt ihr jetzt?' },
          { s: 'w', n: 'Julia', t: 'In der Südstadt, ganz in der Nähe vom Park. Die Wohnung hat drei Zimmer und einen Balkon. Für die Kinder ist das super.' },
          { s: 'm', n: 'Sami', t: 'Und die Miete? Die Südstadt ist doch ziemlich teuer.' },
          { s: 'w', n: 'Julia', t: 'Na ja, sie ist etwas höher als vorher. Aber dafür brauche ich jetzt nur zehn Minuten zur Arbeit. Ich fahre mit dem Fahrrad und spare das Geld für die Monatskarte.' },
          { s: 'm', n: 'Sami', t: 'Das klingt gut. Habt ihr schon alles ausgepackt?' },
          { s: 'w', n: 'Julia', t: 'Nein, überall stehen noch Kartons. Und die Küche ist auch noch nicht fertig, weil die Möbel erst nächste Woche geliefert werden.' },
          { s: 'm', n: 'Sami', t: 'Wenn du Hilfe brauchst, sag Bescheid. Ich habe am Samstag Zeit.' },
          { s: 'w', n: 'Julia', t: 'Das ist echt lieb von dir! Mein Mann baut die Küche zwar selbst auf, aber vier Hände sind schneller als zwei. Und danach machen wir eine kleine Einweihungsfeier.' },
          { s: 'm', n: 'Sami', t: 'Prima, dann bringe ich etwas zu trinken mit. Oh, schon halb eins – ich muss zurück ins Büro. Bis später!' },
          { s: 'w', n: 'Julia', t: 'Bis später, Sami!' }
        ],
          items: [
            { nr: 16, typ: 'rf', t: 'Julia ist früher umgezogen, als sie geplant hatte.', l: 'R', ar: 'كانت تريد الانتقال في الصيف، لكن الشقة كانت متاحة فورًا.' },
            { nr: 17, typ: 'rf', t: 'Die neue Wohnung ist kleiner als die alte.', l: 'F', ar: '„eine größere Wohnung“.' },
            { nr: 18, typ: 'rf', t: 'Julia zahlt jetzt weniger Miete.', l: 'F', ar: 'الإيجار „etwas höher als vorher“ = أعلى قليلًا.' },
            { nr: 19, typ: 'rf', t: 'Julia fährt jetzt mit dem Rad zur Arbeit.', l: 'R', ar: '„Ich fahre mit dem Fahrrad“.' },
            { nr: 20, typ: 'rf', t: 'Die Küchenmöbel sind schon da.', l: 'F', ar: 'تُسلَّم الأسبوع القادم.' },
            { nr: 21, typ: 'rf', t: 'Sami bietet Julia seine Hilfe an.', l: 'R', ar: '„Wenn du Hilfe brauchst, sag Bescheid.“' },
            { nr: 22, typ: 'rf', t: 'Julias Mann lässt die Küche von einer Firma aufbauen.', l: 'F', ar: '„Mein Mann baut die Küche … selbst auf“.' }
          ] }
      ]
    } },
    h4: { aufgabe: {
      kontext: 'Die Moderatorin der Radiosendung „Thema am Abend“ diskutiert mit Dr. Klaus Berger, Leiter eines Gymnasiums in Köln, und Lea Imhof, Elternvertreterin an einer Schule in Zürich, über das Thema „Schuluniformen“.',
      personen: ['Moderatorin', 'Klaus Berger', 'Lea Imhof'],
      beispiel: { nr: 0, t: 'Bei uns tragen nur an wenigen Schulen alle die gleiche Kleidung.', l: 0 },
      texte: [
        { titel: 'Diskussion', max: 2, lines: [
          { s: 'w', n: 'Moderatorin', t: 'Guten Abend und herzlich willkommen zu „Thema am Abend“. Unser Thema heute: Sollen Schülerinnen und Schüler Schuluniformen tragen? In vielen Ländern ist das ganz normal, bei uns gibt es nur wenige Schulen mit einheitlicher Kleidung. Im Studio begrüße ich Doktor Klaus Berger, Leiter eines Gymnasiums in Köln, und Lea Imhof, Elternvertreterin an einer Schule in Zürich. Herr Berger, Ihre Schule hat vor zwei Jahren Schulkleidung eingeführt. Warum?' },
          { s: 'm', n: 'Klaus Berger', r: 1.05, t: 'Wir hatten ein großes Problem mit Markenkleidung. Manche Schüler wurden ausgelacht, weil sie keine teuren Turnschuhe oder Jacken hatten. Seit alle die gleichen Pullover und T-Shirts tragen, spielt das kaum noch eine Rolle. Die Stimmung in den Klassen ist deutlich besser geworden.' },
          { s: 'w', n: 'Moderatorin', t: 'Frau Imhof, Sie sind da eher skeptisch.' },
          { s: 'w2', a: 'ch', n: 'Lea Imhof', r: 0.95, t: 'Ja. Ich verstehe das Problem, aber ich glaube nicht, dass eine Uniform es löst. Die Kinder finden immer etwas anderes, um sich zu vergleichen, zum Beispiel das Handy oder die Schultasche. Außerdem ist Kleidung für Jugendliche ein wichtiger Teil ihrer Persönlichkeit.' },
          { s: 'w', n: 'Moderatorin', t: 'Viele Eltern fragen sich auch, wer das bezahlen soll. Eine komplette Schulkleidung kostet schnell zweihundert Euro.' },
          { s: 'm', n: 'Klaus Berger', r: 1.05, t: 'Bei uns bezahlt der Förderverein der Schule die Kleidung für Familien mit wenig Geld. Und auf Dauer sparen die Eltern sogar, weil sie weniger normale Kleidung kaufen müssen.' },
          { s: 'w2', a: 'ch', n: 'Lea Imhof', r: 0.95, t: 'Das sehe ich anders. Die Kinder brauchen ja trotzdem Kleidung für die Freizeit. Die Uniform kommt also noch dazu.' },
          { s: 'w', n: 'Moderatorin', t: 'Herr Berger, wie haben die Schüler selbst reagiert?' },
          { s: 'm', n: 'Klaus Berger', r: 1.05, t: 'Am Anfang waren viele dagegen, das muss ich zugeben. Aber wir haben die Schüler die Farben und das Logo selbst auswählen lassen. Heute tragen die meisten die Sachen sogar gern, auch bei Ausflügen.' },
          { s: 'w2', a: 'ch', n: 'Lea Imhof', r: 0.95, t: 'Das ist ein guter Punkt. Wenn man so etwas einführt, dann nur zusammen mit den Schülern und nicht gegen sie.' },
          { s: 'w', n: 'Moderatorin', t: 'Vielleicht wäre das ein Kompromiss: Jede Schule entscheidet selbst, und Schüler und Eltern stimmen darüber ab.' },
          { s: 'w2', a: 'ch', n: 'Lea Imhof', r: 0.95, t: 'Damit wäre ich einverstanden.' },
          { s: 'm', n: 'Klaus Berger', r: 1.05, t: 'Ich auch. Zwang von oben bringt nichts.' },
          { s: 'w', n: 'Moderatorin', t: 'Vielen Dank Ihnen beiden für das Gespräch!' }
        ],
          items: [
            { nr: 23, typ: 'wer', t: 'Früher wurden manche Schüler wegen ihrer Kleidung ausgelacht.', l: 1, ar: 'برغر: „Manche Schüler wurden ausgelacht …“.' },
            { nr: 24, typ: 'wer', t: 'Jugendliche zeigen mit ihrer Kleidung, wer sie sind.', l: 2, ar: 'إمهوف: „Kleidung … ein wichtiger Teil ihrer Persönlichkeit“.' },
            { nr: 25, typ: 'wer', t: 'Schulkleidung kann für Familien teuer sein.', l: 0, ar: 'المذيعة: „Eine komplette Schulkleidung kostet schnell zweihundert Euro.“' },
            { nr: 26, typ: 'wer', t: 'Familien mit wenig Geld bekommen Unterstützung.', l: 1, ar: 'برغر: „bezahlt der Förderverein … für Familien mit wenig Geld“.' },
            { nr: 27, typ: 'wer', t: 'Eltern müssen trotz Uniform Freizeitkleidung kaufen.', l: 2, ar: 'إمهوف: „Die Kinder brauchen ja trotzdem Kleidung für die Freizeit.“' },
            { nr: 28, typ: 'wer', t: 'Die Schüler durften bei der Gestaltung mitentscheiden.', l: 1, ar: 'برغر: „die Farben und das Logo selbst auswählen lassen“.' },
            { nr: 29, typ: 'wer', t: 'Man sollte eine Uniform nicht gegen den Willen der Schüler einführen.', l: 2, ar: 'إمهوف: „nur zusammen mit den Schülern und nicht gegen sie“.' },
            { nr: 30, typ: 'wer', t: 'Schüler und Eltern könnten über die Uniform abstimmen.', l: 0, ar: 'اقتراح المذيعة: „Schüler und Eltern stimmen darüber ab“.' }
          ] }
      ]
    } },

    // ---------------------------------------------------------------- SCHREIBEN
    s1: { aufgabe: {
      key: 'b1-s1-2',
      situation: 'Sie haben letzten Samstag Ihren Geburtstag gefeiert.\nIhr Freund Jonas konnte nicht kommen, weil er krank war.',
      punkte: ['Beschreiben Sie: Wie haben Sie gefeiert?', 'Begründen Sie: Welches Geschenk hat Ihnen am besten gefallen und warum?', 'Machen Sie einen Vorschlag für ein Treffen.'],
      situation_ar: 'احتفلت يوم السبت الماضي بعيد ميلادك، ولم يستطع صديقك يوناس الحضور لأنه كان مريضًا. صِف كيف احتفلت، وعلِّل أي هدية أعجبتك أكثر ولماذا، واقترح لقاءً.',
      placeholder: 'Lieber Jonas,\n\nwie geht es dir? …',
      pruefliste: ['Anrede (Lieber Jonas,)', 'Einleitung (1–2 Sätze, z. B. gute Besserung)', 'Punkt 1: Wie haben Sie gefeiert?', 'Punkt 2: bestes Geschenk + weil/denn', 'Punkt 3: Vorschlag für ein Treffen', 'Schluss + Gruß + Name', 'immer du / dir / dich, nie Sie']
    },
    muster: {
      text: 'Lieber Jonas,\n\nwie geht es dir? Ich hoffe, du bist wieder gesund! Schade, dass du am Samstag nicht kommen konntest. Wir haben bei mir zu Hause gefeiert. Meine Frau hat ägyptisches Essen gekocht, und viele Gäste haben Kuchen mitgebracht. Später haben wir Musik gehört und bis Mitternacht getanzt.\n\nAm besten hat mir das Geschenk von meinen Kollegen gefallen: ein Kochbuch mit deutschen Rezepten. Ich koche nämlich sehr gern und möchte endlich lernen, wie man einen richtigen Apfelkuchen backt.\n\nHast du Lust, am nächsten Wochenende zu mir zu kommen? Dann könnten wir zusammen den ersten Kuchen aus dem Buch backen.\n\nViele Grüße\nAhmed',
      teile: [
        ['Anrede + Einleitung', 'Lieber Jonas, wie geht es dir? Ich hoffe, du bist wieder gesund!', 'تحية، ثم جملة عن مرضه تربط الرسالة بالموقف.'],
        ['Punkt 1 · beschreiben', 'Wir haben bei mir zu Hause gefeiert. … Später haben wir …', 'وصف بالـ Perfekt مع ترتيب زمني (Später).'],
        ['Punkt 2 · begründen', 'Am besten hat mir … gefallen … Ich koche nämlich sehr gern …', 'السبب بـ nämlich (= لأن)، وجملة فرعية: wie man … backt.'],
        ['Punkt 3 · Vorschlag', 'Hast du Lust, … zu kommen? Dann könnten wir …', 'سؤال اقتراح ثم تفصيل بـ könnten.'],
        ['Schluss + Gruß', 'Viele Grüße · Ahmed', 'تحية ختامية غير رسمية.']
      ]
    } },
    s2: { aufgabe: {
      key: 'b1-s2-2',
      situation: 'Sie haben im Radio eine Sendung zum Thema „Essen bestellen statt selbst kochen?“ gehört.\nIm Online-Gästebuch der Sendung finden Sie folgende Meinung:',
      forum: { seite: 'www.radio-alltag.de', titel: 'Gästebuch', datum: '22.05. 19:12 Uhr', name: 'Julia', naechstes: '22.05. 19:40 Uhr',
        text: 'Nach der Arbeit bin ich oft so müde, dass ich keine Lust mehr habe zu kochen. Deshalb bestelle ich fast jeden Abend über eine App Essen. Das geht schnell, ist bequem und schmeckt gut. Ich finde, Kochen ist heute einfach nicht mehr nötig.' },
      situation_ar: 'سمعتَ في الراديو برنامجًا بعنوان «طلب الطعام بدلًا من الطبخ؟». كتبت يوليا أنها متعبة بعد العمل، فتطلب الطعام عبر تطبيق كل مساء تقريبًا، وأن الطبخ لم يعد ضروريًّا اليوم. اكتب رأيك في نحو 80 كلمة.',
      placeholder: 'Ich sehe das anders als Julia. …',
      pruefliste: ['Keine Anrede, kein Gruß (Forumsbeitrag)', 'Meinung gleich am Anfang', 'Grund 1 + Beispiel (z. B. aus Ägypten)', 'Grund 2 oder Gegenargument', 'Schluss: Deshalb … / Ab und zu …', 'mindestens 4 verschiedene Konnektoren', 'keine ganzen Sätze aus Julias Text']
    },
    muster: {
      text: 'Ich sehe das anders als Julia. Natürlich ist es manchmal praktisch, Essen zu bestellen, zum Beispiel wenn man spät von der Arbeit kommt. Trotzdem bin ich der Meinung, dass Kochen sehr wichtig ist.\n\nErstens ist selbst gekochtes Essen meistens gesünder, weil man genau weiß, was darin ist. Zweitens ist Bestellen auf Dauer viel teurer. Außerdem macht Kochen Spaß, wenn man es zusammen mit der Familie oder mit Freunden macht. In Ägypten kochen wir oft gemeinsam, und danach essen alle zusammen an einem großen Tisch.\n\nDeshalb finde ich: Ab und zu Essen bestellen ist in Ordnung, aber nicht jeden Tag.',
      teile: [
        ['Meinung', 'Ich sehe das anders als Julia. … Trotzdem bin ich der Meinung, dass …', 'رأي واضح، مع اعتراف قصير بالجانب الآخر (Natürlich …).'],
        ['Argumente', 'Erstens … weil … Zweitens … Außerdem …, wenn …', 'ثلاثة أسباب مرتبة بأدوات ربط مختلفة.'],
        ['Beispiel', 'In Ägypten kochen wir oft gemeinsam, und danach …', 'مثال شخصي من مصر يجعل النص حيًّا.'],
        ['Schluss', 'Deshalb finde ich: Ab und zu …, aber nicht jeden Tag.', 'خلاصة متوازنة تعود إلى الرأي.']
      ]
    } },
    s3: { aufgabe: {
      key: 'b1-s3-2',
      situation: 'Sie besuchen einen Deutschkurs bei Frau Neumann.\nNächste Woche können Sie nicht am Kurs teilnehmen.',
      auftrag: 'Schreiben Sie an Frau Neumann. Entschuldigen Sie sich höflich, nennen Sie den Grund und bitten Sie um die Kursmaterialien.',
      situation_ar: 'تحضر دورة ألمانية عند السيدة نويمان، ولن تستطيع حضور الدورة الأسبوع القادم. اكتب لها: اعتذر بأدب، واذكر السبب، واطلب مواد الدورة.',
      placeholder: 'Sehr geehrte Frau Neumann,\n\nleider …',
      pruefliste: ['Sehr geehrte Frau Neumann,', 'Entschuldigung (leider / Es tut mir leid)', 'Grund mit weil / denn', 'Bitte: Könnten Sie mir bitte …?', 'Vielen Dank für Ihr Verständnis.', 'Mit freundlichen Grüßen + Vor- und Nachname', 'immer Sie / Ihnen / Ihr (groß)']
    },
    muster: {
      text: 'Sehr geehrte Frau Neumann,\n\nleider kann ich nächste Woche nicht am Kurs teilnehmen, weil mein Sohn operiert wird und ich bei ihm im Krankenhaus bleibe. Das tut mir sehr leid. Könnten Sie mir bitte die Arbeitsblätter und die Hausaufgaben per E-Mail schicken?\n\nVielen Dank für Ihr Verständnis.\n\nMit freundlichen Grüßen\nAhmed Hassan',
      teile: [
        ['Anrede', 'Sehr geehrte Frau Neumann,', 'تحية رسمية لامرأة: Sehr geehrte (بـ e).'],
        ['Entschuldigung + Grund', 'leider kann ich … nicht …, weil … Das tut mir sehr leid.', 'اعتذار وسبب مقنع، والفعل في آخر الجملة بعد weil.'],
        ['Bitte', 'Könnten Sie mir bitte … schicken?', 'طلب مهذّب بصيغة Konjunktiv II.'],
        ['Schluss', 'Vielen Dank für Ihr Verständnis. Mit freundlichen Grüßen', 'خاتمة رسمية ثم الاسم الكامل.']
      ]
    } },

    // ---------------------------------------------------------------- SPRECHEN
    sp1: { aufgabe: {
      situation: 'Ihre Nachbarin, Frau Schröder, ist 78 Jahre alt und zieht nächsten Monat in eine kleinere Wohnung im selben Stadtteil.\nSie möchten zusammen mit Ihrer Gesprächspartnerin / Ihrem Gesprächspartner Frau Schröder beim Umzug helfen.',
      kasten: 'Umzugshilfe für Frau Schröder planen',
      punkte: ['Wann helfen?', 'Wer hilft noch?', 'Transport?', 'Essen und Getränke?', '…'],
      situation_ar: 'جارتك السيدة شرودر عمرها 78 عامًا، وستنتقل الشهر القادم إلى شقة أصغر في الحي نفسه. خطِّطا معًا لمساعدتها في الانتقال: متى؟ من يساعد أيضًا؟ النقل؟ الطعام والمشروبات؟ وفكرة إضافية.',
      dialog: [
        { s: 'A', t: 'Hallo Karim! Hast du gehört, dass Frau Schröder nächsten Monat umzieht? Allein schafft sie das bestimmt nicht. Wollen wir ihr zusammen helfen?', f: 'Gespräch beginnen' },
        { s: 'B', t: 'Ja, natürlich! Sie hilft uns ja auch immer, zum Beispiel mit den Paketen. Wann ist denn der Umzug?', f: 'Zustimmen + Nachfragen' },
        { s: 'A', t: 'Am Samstag, dem vierzehnten. Ich schlage vor, dass wir schon am Freitagabend die Kartons packen.', f: 'Vorschlag' },
        { s: 'B', t: 'Freitagabend geht bei mir leider nicht, da arbeite ich bis zweiundzwanzig Uhr. Wie wäre es, wenn wir am Donnerstag packen? Dann haben wir am Freitag noch Zeit, falls etwas fehlt.', f: 'Ablehnen + Gegenvorschlag' },
        { s: 'A', t: 'Gute Idee, Donnerstag passt mir auch. Aber zu zweit schaffen wir das nicht. Wen könnten wir noch fragen?', f: 'Zustimmen + Nachfragen' },
        { s: 'B', t: 'Ich frage meinen Bruder, er ist stark und hat am Samstag frei. Vielleicht hat auch Herr Wolf aus dem zweiten Stock Zeit.', f: 'Vorschlag' },
        { s: 'A', t: 'Einverstanden. Und wie transportieren wir die Möbel? Hast du eine Idee?', f: 'Zustimmen + Nachfragen' },
        { s: 'B', t: 'Wir könnten einen kleinen Transporter mieten. Das kostet für einen Tag ungefähr achtzig Euro.', f: 'Vorschlag' },
        { s: 'A', t: 'Hm, das ist ziemlich viel Geld für Frau Schröder. Mein Cousin hat einen großen Transporter für seine Firma. Ich frage ihn, ob wir ihn am Samstag benutzen dürfen.', f: 'Bedenken + Gegenvorschlag' },
        { s: 'B', t: 'Das wäre super! Dann sparen wir das Geld. Wer kümmert sich um das Essen? Nach so viel Arbeit haben alle bestimmt Hunger.', f: 'Zustimmen + Nachfragen' },
        { s: 'A', t: 'Ich mache am Morgen belegte Brötchen und koche Tee. Mittags könnten wir Pizza bestellen.', f: 'Aufgabe übernehmen + Vorschlag' },
        { s: 'B', t: 'Gut, und ich bringe Wasser und Saft mit. Ach, noch etwas: Frau Schröder braucht in der neuen Wohnung bestimmt Hilfe mit den Lampen und Vorhängen.', f: 'Aufgabe übernehmen + eigene Idee (…)' },
        { s: 'A', t: 'Stimmt! Das kann mein Mann machen, er ist Elektriker. Dann ist am Sonntag alles fertig.', f: 'Zustimmen + Vorschlag' },
        { s: 'B', t: 'Perfekt. Dann fassen wir zusammen: Am Donnerstag packen wir die Kartons, am Samstag helfen mein Bruder und vielleicht Herr Wolf, dein Cousin bringt den Transporter, du machst das Frühstück, und ich bringe die Getränke mit.', f: 'Zusammenfassen' },
        { s: 'A', t: 'Genau. Ich sage Frau Schröder heute noch Bescheid. Sie freut sich bestimmt!', f: 'Gespräch beenden' }
      ]
    } },
    sp2: { aufgabe: {
      themen: [
        { nr: 1, frage: 'Ab wann sollen Kinder ein eigenes Smartphone haben?', zitat: '„Alle in meiner Klasse haben schon ein Handy – nur ich nicht!“', frage_ar: 'متى يجب أن يحصل الأطفال على هاتف ذكي خاص بهم؟',
          folien: ['Meine persönlichen Erfahrungen', 'Die Situation in meinem Heimatland', 'Vor- und Nachteile & Meine Meinung', 'Abschluss & Dank'],
          muster: [
            'Liebe Zuhörerinnen und Zuhörer, ich möchte Ihnen heute ein Thema vorstellen, über das viele Eltern diskutieren: „Ab wann sollen Kinder ein eigenes Smartphone haben?“ Zuerst erzähle ich von meinen eigenen Erfahrungen. Danach berichte ich über die Situation in Ägypten. Anschließend spreche ich über die Vor- und Nachteile und sage meine Meinung. Zum Schluss fasse ich alles kurz zusammen.',
            'Meine Tochter ist zehn Jahre alt. Letztes Jahr kam sie fast jeden Tag traurig aus der Schule nach Hause, weil alle ihre Freundinnen schon ein Handy hatten. Wir haben lange darüber gesprochen und ihr dann ein einfaches Smartphone gekauft. Wir haben aber zusammen Regeln gemacht: Am Abend bleibt das Handy in der Küche, und vor den Hausaufgaben wird nicht gespielt.',
            'In meinem Heimatland Ägypten bekommen viele Kinder schon sehr früh ein Smartphone, oft mit acht oder neun Jahren. Viele Eltern arbeiten lange und möchten ihre Kinder jederzeit erreichen können. Auf dem Land ist das aber anders: Dort haben Kinder meistens erst später ein eigenes Handy, weil die Familien weniger Geld haben und die Kinder viel draußen spielen.',
            'Ein großer Vorteil ist, dass Eltern und Kinder immer in Kontakt sind. Außerdem können Kinder mit Lern-Apps üben, zum Beispiel für Englisch oder Mathematik. Auf der anderen Seite gibt es auch Nachteile: Viele Kinder verbringen zu viel Zeit am Bildschirm und bewegen sich zu wenig. Ein weiteres Problem sind gefährliche Inhalte im Internet. Meiner Meinung nach sollten Kinder erst mit ungefähr zehn Jahren ein Smartphone bekommen, und die Eltern sollten am Anfang klare Regeln machen.',
            'Damit komme ich zum Schluss. Zusammenfassend kann man sagen, dass ein Smartphone für Kinder nützlich sein kann, wenn die Eltern gut aufpassen. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?'
          ] },
        { nr: 2, frage: 'Kann man heute ohne Auto leben?', zitat: '„Ohne Auto komme ich nirgendwohin!“', frage_ar: 'هل يمكن أن نعيش اليوم دون سيارة؟',
          folien: ['Meine persönlichen Erfahrungen', 'Autos in meinem Heimatland', 'Vor- und Nachteile & Meine Meinung', 'Abschluss & Dank'],
          muster: [
            'Liebe Zuhörerinnen und Zuhörer, mein Thema heute lautet: „Kann man heute ohne Auto leben?“ Meine Präsentation hat vier Teile: Zuerst erzähle ich von meinen persönlichen Erfahrungen, dann von der Situation in Ägypten. Danach nenne ich Vor- und Nachteile und meine Meinung, und am Ende komme ich zu einem kurzen Fazit.',
            'In Kairo bin ich jeden Tag mit dem Auto zur Arbeit gefahren. Als ich nach Deutschland gekommen bin, hatte ich am Anfang kein Auto, und ich dachte, das wird sehr schwierig. Aber ich habe schnell gemerkt, dass Busse und Bahnen hier sehr gut funktionieren. Heute fahre ich mit dem Fahrrad zur Arbeit und habe gar kein Auto mehr.',
            'In Ägypten ist das Auto für viele Familien sehr wichtig, vor allem in großen Städten wie Kairo. Die Busse sind oft sehr voll, und eine U-Bahn gibt es nur in Kairo. Deshalb kaufen viele Menschen ein Auto, sobald sie genug Geld haben. Gleichzeitig gibt es aber jeden Tag lange Staus, und die Luft in der Stadt ist schlecht.',
            'Ein großer Vorteil ist, dass man ohne Auto viel Geld spart, zum Beispiel für Benzin, Versicherung und Parkplätze. Außerdem ist es besser für die Umwelt, und wer mit dem Fahrrad fährt, bleibt fit. Ein Nachteil kann sein, dass man auf dem Land oder mit kleinen Kindern ohne Auto oft lange unterwegs ist. Ich bin der Meinung, dass man in der Stadt sehr gut ohne Auto leben kann. Auf dem Land ist ein Auto aber oft noch nötig.',
            'Ich komme jetzt zum Schluss. Für mich ist klar: Ein Leben ohne Auto ist möglich, wenn man in einer Stadt mit guten Bussen und Bahnen wohnt. Ich danke Ihnen für Ihre Aufmerksamkeit und beantworte gern Ihre Fragen.'
          ] }
      ]
    } },
    sp3: { aufgabe: {
      partner_thema: 2,
      rueckmeldung: 'Vielen Dank für Ihre Präsentation, das war sehr interessant. Besonders gut hat mir gefallen, dass Sie Ihren Weg zur Arbeit in Kairo und in Deutschland verglichen haben. Neu war für mich, dass es in Ägypten nur in Kairo eine U-Bahn gibt. Ich habe noch eine Frage: Fahren Sie auch im Winter mit dem Fahrrad zur Arbeit?',
      rueckmeldung_teile: [['Dank', 'Vielen Dank für Ihre Präsentation …'], ['Was hat gefallen?', 'Besonders gut hat mir gefallen, dass …'], ['Was war neu?', 'Neu war für mich, dass …'], ['Frage', 'Ich habe noch eine Frage: Fahren Sie auch im Winter …?']],
      fragen: [
        { wer: 'Prüferin', s: 'w', t: 'Sie haben gesagt, dass das Handy Ihrer Tochter abends in der Küche bleibt. Hält sie sich an diese Regel?', a: 'Meistens ja. Am Anfang war sie oft böse, aber inzwischen hat sie sich daran gewöhnt. Wenn sie die Regel nicht einhält, darf sie das Handy am nächsten Tag nicht benutzen.' },
        { wer: 'Partner', s: 'm', t: 'Welche Apps darf Ihre Tochter benutzen?', a: 'Sie darf Lern-Apps und einige Spiele benutzen, die wir vorher zusammen ausgesucht haben. Soziale Netzwerke erlauben wir noch nicht, weil sie dafür noch zu jung ist.' },
        { wer: 'Prüferin', s: 'w', t: 'Sollten Smartphones an Grundschulen verboten sein?', a: 'Ich glaube, ja. In der Grundschule sollen Kinder lernen und miteinander spielen. Wenn die Eltern ihr Kind dringend erreichen müssen, können sie im Sekretariat der Schule anrufen.' }
      ]
    } }
  };
})();
