/* DTZ – Modell 2 (eigene Aufgaben im Prüfungsformat). Nur die Aufgaben; Erklärungen, Schritte und Redemittel kommen aus Modell 1. */
(function () {
  var M = window.HA_PRUEFUNG.modelle = window.HA_PRUEFUNG.modelle || {};
  M[2] = {
    // ================================================================== HÖREN 1
    h1: { aufgabe: {
      texte: [
        { titel: 'Beispiel', max: 1, lines: [{ s: 'm', t: 'Guten Tag, Herr Ali, hier ist die Autowerkstatt Brenner. Ihr Auto ist fertig. Wir haben die Bremsen und das Licht repariert. Sie können es heute bis achtzehn Uhr bei uns abholen. Die Rechnung bekommen Sie dann direkt hier. Auf Wiederhören.' }],
          beispiel: { nr: 0, typ: 'abc', t: 'Was soll Herr Ali tun?', o: ['Das Auto heute abholen.', 'Morgen in der Werkstatt anrufen.', 'Die Rechnung überweisen.'], l: 0 },
          items: [] },
        { titel: 'Text 1', max: 1, lines: [{ s: 'm', t: 'Liebe Fahrgäste, wegen Bauarbeiten fährt dieser Bus heute nicht bis zum Hauptbahnhof, und er hält auch nicht an der Haltestelle Markt. Fahrgäste zum Hauptbahnhof steigen bitte an der Haltestelle Rathaus in die Straßenbahn Linie zehn um. Wir bitten um Ihr Verständnis.' }],
          items: [{ nr: 1, typ: 'abc', t: 'Wo sollen die Fahrgäste zum Hauptbahnhof umsteigen?', o: ['An der Haltestelle Markt.', 'An der Haltestelle Rathaus.', 'Am Hauptbahnhof.'], l: 1, ar: '„steigen bitte an der Haltestelle Rathaus … um“. الحافلة لا تتوقف اليوم عند محطة Markt.' }] },
        { titel: 'Text 2', max: 1, lines: [{ s: 'w', t: 'Sie sind verbunden mit der Kinderarztpraxis Dr. Weber. Unsere Praxis ist vom dritten bis zum vierzehnten August wegen Urlaub geschlossen. In dieser Zeit gehen Sie bitte zu Frau Dr. Lange in der Bahnhofstraße zwölf. Nachts und am Wochenende erreichen Sie den ärztlichen Bereitschaftsdienst unter der Nummer eins eins sechs eins eins sieben.' }],
          items: [{ nr: 2, typ: 'abc', t: 'Ihr Kind ist am Dienstag, dem 4. August, krank und muss am Vormittag zum Arzt. Wohin gehen Sie?', o: ['In die Praxis Dr. Weber.', 'Zu Frau Dr. Lange.', 'Zum Bereitschaftsdienst.'], l: 1, ar: 'العيادة مغلقة من 3 إلى 14 أغسطس، فتذهب إلى الدكتورة لانغه. خدمة الطوارئ للّيل وعطلة نهاية الأسبوع فقط.' }] },
        { titel: 'Text 3', max: 1, lines: [{ s: 'w', t: 'Liebe Kundinnen und Kunden, unser Möbelhaus schließt in fünfzehn Minuten. Bitte gehen Sie jetzt zu den Kassen. Wenn Sie heute große Möbel gekauft haben, holen Sie diese bitte am Warenausgang im Untergeschoss ab. Unser Restaurant ist bereits geschlossen.' }],
          items: [{ nr: 3, typ: 'abc', t: 'Wo bekommen die Kunden ihre großen Möbel?', o: ['An der Kasse.', 'Im Restaurant.', 'Im Untergeschoss.'], l: 2, ar: '„holen Sie diese bitte am Warenausgang im Untergeschoss ab“.' }] },
        { titel: 'Text 4', max: 1, lines: [{ s: 'm', t: 'Guten Tag, Frau Karim, hier ist Weber von der Volkshochschule. Ihr Deutschkurs beginnt nicht am Montag, sondern erst eine Woche später, am zwölften Oktober. Der Kursraum ist auch neu: Raum zweihundertvier im zweiten Stock. Bitte bringen Sie am ersten Tag Ihren Berechtigungsschein mit. Vielen Dank.' }],
          items: [{ nr: 4, typ: 'abc', t: 'Was soll Frau Karim am ersten Kurstag mitbringen?', o: ['Ihren Berechtigungsschein.', 'Ein Passfoto.', 'Die Kursgebühr.'], l: 0, ar: '„Bitte bringen Sie am ersten Tag Ihren Berechtigungsschein mit.“' }] }
      ]
    } },

    // ================================================================== HÖREN 2
    h2: { aufgabe: {
      texte: [
        { titel: 'Text 5', max: 1, lines: [{ s: 'w', t: 'Das Wetter für morgen, Sonntag. Am Vormittag gibt es in ganz Niedersachsen noch Nebel. Ab Mittag scheint dann überall die Sonne, und es wird mit bis zu zweiundzwanzig Grad richtig warm. Erst am Montag kommen von Westen Gewitter.' }],
          items: [{ nr: 5, typ: 'abc', t: 'Wie wird das Wetter morgen Nachmittag?', o: ['Es gibt Gewitter.', 'Neblig und kühl.', 'Sonnig und warm.'], l: 2, ar: '„Ab Mittag scheint dann überall die Sonne … richtig warm“. الضباب في الصباح، والعواصف يوم الاثنين.' }] },
        { titel: 'Text 6', max: 1, lines: [{ s: 'm', t: 'Und jetzt der Verkehr. Die Stadtbahnlinien vier und fünf fahren heute wegen einer technischen Störung nur bis zum Steintor. Zwischen Steintor und Stöcken fahren Ersatzbusse. Auf den Straßen ist es bisher ruhig, es gibt keine Staus.' }],
          items: [{ nr: 6, typ: 'abc', t: 'Was ist heute mit den Stadtbahnen los?', o: ['Sie fahren nur einen Teil der Strecke.', 'Sie fahren den ganzen Tag nicht.', 'Sie haben wegen eines Staus Verspätung.'], l: 0, ar: '„fahren … nur bis zum Steintor“ = جزء من الطريق فقط، وبعده حافلات بديلة. ولا يوجد ازدحام.' }] },
        { titel: 'Text 7', max: 1, lines: [{ s: 'w', t: 'Ein Tipp für alle Eltern: Am kommenden Samstag öffnen die Grundschulen in unserer Stadt ihre Türen. Von zehn bis dreizehn Uhr können Sie mit Ihren Kindern die Klassenräume besichtigen und mit den Lehrerinnen und Lehrern sprechen. Eine Anmeldung ist nicht nötig.' }],
          items: [{ nr: 7, typ: 'abc', t: 'Was können Eltern am Samstag machen?', o: ['Ihre Kinder für die Schule anmelden.', 'Eine Schule kennenlernen.', 'Einen Elternabend besuchen.'], l: 1, ar: 'يوم مفتوح: يزورون الفصول ويتحدثون مع المعلمين. „Eine Anmeldung ist nicht nötig“ يعني أن زيارة اليوم المفتوح لا تحتاج إلى تسجيل، لا أنهم يسجّلون أطفالهم.' }] },
        { titel: 'Text 8', max: 1, lines: [{ s: 'm', t: 'Die Stadtbibliothek hat ab Montag länger geöffnet. Von Montag bis Freitag kann man jetzt bis zwanzig Uhr Bücher ausleihen, am Samstag bis sechzehn Uhr. Neu ist auch: Wer einen Bibliotheksausweis hat, kann E-Books kostenlos auf sein Handy laden.' }],
          items: [{ nr: 8, typ: 'abc', t: 'Was ist neu in der Stadtbibliothek?', o: ['Sie ist jetzt auch am Sonntag geöffnet.', 'Der Bibliotheksausweis ist jetzt kostenlos.', 'Man kann E-Books auf das Handy laden.'], l: 2, ar: '„kann E-Books kostenlos auf sein Handy laden“. المكتبة لا تفتح يوم الأحد، والبطاقة لم تصبح مجانية.' }] },
        { titel: 'Text 9', max: 1, lines: [{ s: 'w', t: 'Haben Sie zu Hause alte Handys, die Sie nicht mehr benutzen? Dann bringen Sie sie bis zum Ende des Monats in eines unserer Bürgerbüros. Die Stadt sammelt die Geräte, damit man die wertvollen Metalle wieder verwenden kann. Für jedes Handy bekommen Sie einen Gutschein für das Schwimmbad.' }],
          items: [{ nr: 9, typ: 'abc', t: 'Was bekommt man für ein altes Handy?', o: ['Etwas Geld.', 'Einen Gutschein für das Schwimmbad.', 'Ein neues Handy.'], l: 1, ar: '„Für jedes Handy bekommen Sie einen Gutschein für das Schwimmbad.“' }] }
      ]
    } },

    // ================================================================== HÖREN 3
    h3: { aufgabe: {
      texte: [
        { titel: 'Beispiel', max: 1, lines: [
          { s: 'm', n: 'Herr Wagner', t: 'Guten Abend, Frau Nasser. Darf ich Sie kurz stören? Wir fahren morgen für eine Woche in den Urlaub.' },
          { s: 'w', n: 'Frau Nasser', t: 'Oh, wie schön! Wohin fahren Sie denn?' },
          { s: 'm', n: 'Herr Wagner', t: 'An die Ostsee. Könnten Sie in dieser Zeit vielleicht unsere Blumen gießen?' },
          { s: 'w', n: 'Frau Nasser', t: 'Ja, natürlich, das mache ich gern.' },
          { s: 'm', n: 'Herr Wagner', t: 'Vielen Dank! Dann bringe ich Ihnen heute Abend noch den Schlüssel vorbei.' }
        ], beispiel: [
          { nr: 0, typ: 'rf', t: 'Herr Wagner fährt in den Urlaub.', l: 'R' },
          { nr: 0, typ: 'abc', t: 'Wann bringt Herr Wagner den Schlüssel?', o: ['Heute Abend.', 'Morgen früh.', 'Nach dem Urlaub.'], l: 0 }
        ], items: [] },
        { titel: 'Gespräch 1', max: 1, lines: [
          { s: 'w2', n: 'Frau Aziz', t: 'Herr Brandt, haben Sie einen Moment? Ich möchte gern meinen Urlaub für den Sommer beantragen.' },
          { s: 'm', n: 'Herr Brandt', t: 'Natürlich, Frau Aziz. Wann möchten Sie denn Urlaub machen?' },
          { s: 'w2', n: 'Frau Aziz', t: 'Ich möchte mit meiner Familie nach Ägypten fliegen, am liebsten drei Wochen im August.' },
          { s: 'm', n: 'Herr Brandt', t: 'Hm, drei Wochen im August sind schwierig. Im August sind schon zwei Kollegen im Urlaub. Zwei Wochen kann ich Ihnen geben. Oder Sie nehmen drei Wochen im September.' },
          { s: 'w2', n: 'Frau Aziz', t: 'Im September haben meine Kinder leider schon wieder Schule. Dann nehme ich lieber zwei Wochen im August.' },
          { s: 'm', n: 'Herr Brandt', t: 'Gut, so machen wir es. Schreiben Sie bitte noch einen kurzen Antrag, dann unterschreibe ich ihn.' }
        ], items: [
          { nr: 10, typ: 'rf', t: 'Frau Aziz möchte im Sommer Urlaub machen.', l: 'R', ar: '„Ich möchte gern meinen Urlaub für den Sommer beantragen.“' },
          { nr: 11, typ: 'abc', t: 'Was vereinbaren Frau Aziz und Herr Brandt?', o: ['Frau Aziz bekommt drei Wochen Urlaub im August.', 'Frau Aziz macht im September Urlaub.', 'Frau Aziz bekommt zwei Wochen Urlaub im August.'], l: 2, ar: 'ثلاثة أسابيع في أغسطس غير ممكنة، وسبتمبر لا يناسب أطفالها. الاتفاق: أسبوعان في أغسطس.' }
        ] },
        { titel: 'Gespräch 2', max: 1, lines: [
          { s: 'm', n: 'Mitarbeiter', t: 'Fahrradwerkstatt Speiche, guten Tag.' },
          { s: 'w2', n: 'Frau Rahman', t: 'Guten Tag, hier ist Rahman. Ich habe am Montag mein Fahrrad zu Ihnen gebracht, weil ein Reifen kaputt war. Ist es schon fertig?' },
          { s: 'm', n: 'Mitarbeiter', t: 'Einen Moment, bitte … Ja, Frau Rahman, den Reifen haben wir schon gewechselt. Aber wir haben gesehen, dass auch die Bremsen nicht mehr gut funktionieren. Das ist gefährlich. Sollen wir sie auch reparieren? Das Licht ist übrigens in Ordnung.' },
          { s: 'w2', n: 'Frau Rahman', t: 'Ja, natürlich. Was kostet das denn?' },
          { s: 'm', n: 'Mitarbeiter', t: 'Zusammen mit dem Reifen fünfundvierzig Euro. Dann ist das Fahrrad morgen Nachmittag fertig.' },
          { s: 'w2', n: 'Frau Rahman', t: 'In Ordnung. Dann komme ich morgen nach der Arbeit, so gegen siebzehn Uhr.' },
          { s: 'm', n: 'Mitarbeiter', t: 'Gut, wir haben bis achtzehn Uhr geöffnet.' }
        ], items: [
          { nr: 12, typ: 'rf', t: 'Frau Rahman kann ihr Fahrrad heute abholen.', l: 'F', ar: 'الدراجة تكون جاهزة غدًا بعد الظهر، وستأتي غدًا نحو الساعة 17.' },
          { nr: 13, typ: 'abc', t: 'Was soll die Werkstatt noch reparieren?', o: ['Das Licht.', 'Den Reifen.', 'Die Bremsen.'], l: 2, ar: 'الإطار تم تغييره، والضوء سليم. الإصلاح الإضافي: الفرامل.' }
        ] },
        { titel: 'Gespräch 3', max: 1, lines: [
          { s: 'w', n: 'Erzieherin', t: 'Frau Hamdi, haben Sie kurz Zeit? Ich habe zwei Informationen für Sie.' },
          { s: 'w2', n: 'Frau Hamdi', t: 'Ja, gern. Ist etwas mit Nour?' },
          { s: 'w', n: 'Erzieherin', t: 'Nein, Nour geht es gut. Am Mittwoch machen wir mit der Gruppe einen Ausflug in den Wald. Bitte geben Sie ihr Gummistiefel und eine Regenjacke mit. Das Mittagessen nehmen wir aus der Kita mit, und der Ausflug kostet nichts.' },
          { s: 'w2', n: 'Frau Hamdi', t: 'Schön, sie freut sich bestimmt. Und die zweite Information?' },
          { s: 'w', n: 'Erzieherin', t: 'Am Freitag haben wir eine Fortbildung. Deshalb schließt die Kita schon um zwölf Uhr. Können Sie Nour bis dahin abholen?' },
          { s: 'w2', n: 'Frau Hamdi', t: 'Am Freitag arbeite ich bis vierzehn Uhr. Aber meine Mutter kann sie abholen.' },
          { s: 'w', n: 'Erzieherin', t: 'Gut. Dann sagen Sie uns bitte morgen kurz Bescheid.' }
        ], items: [
          { nr: 14, typ: 'rf', t: 'Am Freitag ist die Kita den ganzen Tag geschlossen.', l: 'F', ar: 'الحضانة تغلق يوم الجمعة الساعة 12 فقط، لا طوال اليوم.' },
          { nr: 15, typ: 'abc', t: 'Was soll Frau Hamdi ihrer Tochter für den Ausflug mitgeben?', o: ['Geld für den Ausflug.', 'Gummistiefel und eine Regenjacke.', 'Ein Mittagessen.'], l: 1, ar: '„Bitte geben Sie ihr Gummistiefel und eine Regenjacke mit.“ الغداء من الحضانة، والرحلة مجانية.' }
        ] },
        { titel: 'Gespräch 4', max: 1, lines: [
          { s: 'm', n: 'Samir', t: 'Hallo, Tarek! Ich habe vielleicht endlich eine Wohnung gefunden. Drei Zimmer, in der Nähe vom Bahnhof.' },
          { s: 'm2', n: 'Tarek', t: 'Super! Hast du sie schon gemietet?' },
          { s: 'm', n: 'Samir', t: 'Nein, noch nicht. Am Samstag um elf Uhr kann ich sie besichtigen. Könntest du mitkommen? Du wohnst doch schon länger in Deutschland und kennst dich mit Mietverträgen gut aus.' },
          { s: 'm2', n: 'Tarek', t: 'Am Samstagvormittag muss ich eigentlich arbeiten. Aber ich frage meinen Chef, ob ich später anfangen kann.' },
          { s: 'm', n: 'Samir', t: 'Das wäre toll. Ich hole dich mit dem Auto ab, dann sind wir schneller.' },
          { s: 'm2', n: 'Tarek', t: 'Gut, ich schicke dir heute Abend eine Nachricht.' }
        ], items: [
          { nr: 16, typ: 'rf', t: 'Samir hat schon eine neue Wohnung gemietet.', l: 'F', ar: '„Nein, noch nicht.“ سيعاين الشقة يوم السبت.' },
          { nr: 17, typ: 'abc', t: 'Warum soll Tarek mitkommen?', o: ['Weil er sich mit Mietverträgen auskennt.', 'Weil er ein Auto hat.', 'Weil er die Wohnung schon gesehen hat.'], l: 0, ar: '„kennst dich mit Mietverträgen gut aus“. السيارة عند سمير، لا عند طارق.' }
        ] }
      ]
    } },

    // ================================================================== HÖREN 4
    h4: { aufgabe: {
      kontext: 'Das Radio fragt: Sollen Kinder in der Grundschule schon ein eigenes Handy haben?',
      aussagen: ['Mit einem Handy kann ich mein Kind immer erreichen. Das gibt mir Sicherheit.', 'Handys sind für Kinder zu teuer.', 'Eltern müssen kontrollieren, was ihre Kinder im Internet machen.', 'In der Schule sollen Handys verboten sein.', 'Kinder sollen lieber draußen spielen als auf ein Handy schauen.', 'Ein einfaches Handy ohne Internet reicht für Kinder.'],
      beispiel_buchstabe: 'a',
      texte: [
        { titel: 'Beispiel', max: 1, lines: [
          { s: 'w', n: 'Moderatorin', t: 'In unserer Sendung „Stimmen aus der Stadt“ fragen wir heute: Sollen Kinder in der Grundschule schon ein eigenes Handy haben? Hier sind die Antworten.' },
          { s: 'm', n: 'Mann', t: 'Meine Tochter ist neun und hat seit diesem Jahr ein Handy. Sie fährt allein mit dem Bus zur Schule, und ich arbeite bis abends. Wenn ich weiß, dass ich sie jederzeit anrufen kann, bin ich viel ruhiger.' }
        ], beispiel: { nr: 0, typ: 'zuord', t: 'Mann', l: 'a' }, items: [] },
        { titel: 'Aussage 18', max: 1, lines: [{ s: 'w2', n: 'Frau', t: 'Meine Söhne bekommen erst mit zwölf ein Handy. Ich sehe so viele Kinder, die im Park auf einer Bank sitzen und nur auf den Bildschirm schauen. Kinder brauchen Bewegung und Freunde, mit denen sie Fußball spielen können.' }],
          items: [{ nr: 18, typ: 'zuord', t: 'Frau', l: 'e', ar: 'e: الأطفال يحتاجون إلى الحركة واللعب مع الأصدقاء، لا إلى الشاشة.' }] },
        { titel: 'Aussage 19', max: 1, lines: [{ s: 'm2', n: 'Mann', t: 'Mein Sohn hat ein Handy, aber nur ein ganz einfaches. Damit kann er telefonieren und kurze Nachrichten schreiben, mehr nicht. Spiele und Videos braucht ein Kind mit acht Jahren noch nicht.' }],
          items: [{ nr: 19, typ: 'zuord', t: 'Mann', l: 'f', ar: 'f: هاتف بسيط للاتصال والرسائل فقط، دون ألعاب أو فيديو.' }] },
        { titel: 'Aussage 20', max: 1, lines: [{ s: 'w', n: 'Frau', t: 'Ich finde ein Smartphone in Ordnung, aber nicht ohne Regeln. Auf dem Handy meiner Tochter habe ich eine App, mit der ich sehe, welche Seiten sie besucht. Und nach acht Uhr abends funktioniert das Internet bei ihr nicht mehr. In der Schule ist das Handy sowieso aus, das ist dort die Regel.' }],
          items: [{ nr: 20, typ: 'zuord', t: 'Frau', l: 'c', ar: 'c: تراقب ما تفعله ابنتها على الإنترنت. ذكرت المدرسة، لكن رأيها الأساسي هو رقابة الأهل.' }] }
      ]
    } },

    // ================================================================== LESEN 1
    l1: { aufgabe: {
      kontext: 'Sie sind im Rathaus.',
      beispiel: { nr: 0, t: 'Sie haben im Rathaus Ihren Regenschirm vergessen.', o: ['Erdgeschoss', '1. Stock', 'anderes Stockwerk'], l: 0 },
      items: [
        { nr: 1, t: 'Sie haben ein Baby bekommen und möchten Elterngeld beantragen.', o: ['2. Stock', '3. Stock', 'anderes Stockwerk'], l: 1, ar: 'Elterngeld في الطابق الثالث.' },
        { nr: 2, t: 'Ihr Reisepass ist nicht mehr gültig. Sie brauchen einen neuen.', o: ['1. Stock', '4. Stock', 'anderes Stockwerk'], l: 0, ar: 'جواز السفر في مكتب المواطنين (Bürgerbüro) في الطابق الأول.' },
        { nr: 3, t: 'Sie haben ein Auto gekauft und möchten es anmelden.', o: ['Erdgeschoss', '1. Stock', 'anderes Stockwerk'], l: 2, ar: 'تسجيل السيارة (Kfz-Zulassung) في الطابق السفلي. في الطابق الأول رخصة القيادة فقط، لذلك c.' },
        { nr: 4, t: 'Sie möchten im Sommer heiraten und einen Termin vereinbaren.', o: ['3. Stock', '4. Stock', 'anderes Stockwerk'], l: 1, ar: 'الزواج في مكتب الأحوال المدنية (Standesamt) في الطابق الرابع.' },
        { nr: 5, t: 'Sie verdienen wenig und brauchen Hilfe bei der Miete.', o: ['2. Stock', 'Erdgeschoss', 'anderes Stockwerk'], l: 0, ar: 'إعانة السكن (Wohngeld) في الطابق الثاني.' }
      ],
      tafel: { titel: 'Rathaus · Wegweiser', zeilen: [
        ['4. Stock', 'Standesamt (Heirat, Geburt) · Ausländerbehörde · Einbürgerung'],
        ['3. Stock', 'Jugendamt · Elterngeld · Kita-Plätze · Schulamt'],
        ['2. Stock', 'Sozialamt · Wohngeld · Wohnberechtigungsschein'],
        ['1. Stock', 'Bürgerbüro (Personalausweis, Reisepass, Anmeldung) · Führerscheinstelle'],
        ['Erdgeschoss', 'Information · Kasse · Fundbüro · Café'],
        ['Untergeschoss', 'Kfz-Zulassung · Parkhaus']
      ] }
    } },

    // ================================================================== LESEN 2
    l2: { aufgabe: {
      beispiel: { nr: 0, t: 'Sie suchen einen günstigen Kinderwagen.', l: 'a' },
      items: [
        { nr: 6, t: 'Sie möchten Auto fahren lernen. Für die Theorie möchten Sie auch auf Arabisch üben.', l: 'c', ar: 'c: مدرسة قيادة، وأوراق التدريب على النظري بالعربية أيضًا.' },
        { nr: 7, t: 'Sie suchen eine Arbeit nur am Samstag und am Sonntag.', l: 'x', ar: 'لا يوجد إعلان مناسب: العمل في b من الاثنين إلى الجمعة فقط. لذلك x.' },
        { nr: 8, t: 'Ihr Laptop startet nicht mehr. Jemand soll ihn reparieren.', l: 'e', ar: 'e: إصلاح الكمبيوتر، حتى في البيت. المحل في d يبيع فقط ولا يصلح.' },
        { nr: 9, t: 'Ihre Mutter besucht Sie für zwei Wochen. Sie sucht ein Zimmer in Ihrer Stadt.', l: 'h', ar: 'h: نُزُل في وسط المدينة، وسعر خاص للإقامة الطويلة. الشقة في f بعيدة على بحر الشمال.' },
        { nr: 10, t: 'Sie möchten am Wochenende mit Ihrer Tochter (6 Jahre) basteln und malen.', l: 'g', ar: 'g: ورشة للعائلات كل سبت للأطفال من 4 إلى 10 سنوات.' }
      ],
      anzeigen: [
        { b: 'a', titel: 'Flohmarkt für Kindersachen', text: 'Am Sonntag von 10 bis 14 Uhr im Gemeindehaus St. Marien: gebrauchte Kinderkleidung, Spielzeug, Kinderwagen und Fahrräder. Kaffee und Kuchen gibt es auch!' },
        { b: 'b', titel: 'Reinigungskraft gesucht', text: 'Für unser Büro in der Innenstadt suchen wir eine Reinigungskraft. Arbeitszeit: Montag bis Freitag, 6 bis 9 Uhr. Gute Bezahlung, Beginn ab sofort. Tel. 0511 39 84 27.' },
        { b: 'c', titel: 'Fahrschule Lenk', text: 'Wir bringen Sie sicher zum Führerschein! Theorieunterricht am Abend, Übungsbögen auch auf Arabisch, Türkisch und Englisch. Fahrstunden nach Vereinbarung.' },
        { b: 'd', titel: 'Laptop-Laden Bit & Byte', text: 'Gebrauchte Laptops und Computer zu günstigen Preisen, alle mit einem Jahr Garantie. Bitte beachten Sie: Reparaturen machen wir leider nicht.' },
        { b: 'e', titel: 'PC-Hilfe Schmidt', text: 'Ihr Computer ist langsam oder startet nicht mehr? Ich repariere ihn schnell und günstig, gern auch bei Ihnen zu Hause. Rufen Sie an: 0170 55 31 86.' },
        { b: 'f', titel: 'Ferienwohnung an der Nordsee', text: 'Gemütliche Wohnung für vier Personen, nur 200 Meter vom Strand. Wir vermieten nur wochenweise, immer von Samstag bis Samstag.' },
        { b: 'g', titel: 'Familienwerkstatt im Stadtteilzentrum', text: 'Jeden Samstag von 10 bis 12 Uhr basteln, malen und bauen Eltern zusammen mit ihren Kindern (4 bis 10 Jahre). Material ist da. Kosten: 2 Euro pro Familie.' },
        { b: 'h', titel: 'Pension Am Stadtpark', text: 'Ruhige Einzel- und Doppelzimmer mitten in der Stadt, ab 45 Euro pro Nacht mit Frühstück. Für Gäste, die länger bleiben, machen wir gern einen günstigen Preis.' }
      ]
    } },

    // ================================================================== LESEN 3
    l3: { aufgabe: {
      texte: [
        { quelle: 'Aushang im Treppenhaus', titel: 'Sperrmüll am Samstag',
          text: 'Liebe Mieterinnen und Mieter,\nam Samstag, dem 18. April, holt die Stadt ab 7 Uhr den Sperrmüll ab. Bitte stellen Sie Ihre alten Möbel nicht zu früh vor das Haus, sondern erst am Freitagabend ab 18 Uhr.\nElektrogeräte wie Kühlschränke, Waschmaschinen oder Fernseher nimmt die Stadt beim Sperrmüll nicht mit. Diese Geräte bringen Sie bitte selbst zum Wertstoffhof in der Bergstraße. Dort ist die Abgabe kostenlos.\nIhre Hausverwaltung',
          items: [
            { nr: 11, typ: 'rf', t: 'Man darf alte Möbel schon am Donnerstag vor das Haus stellen.', l: 'F', ar: 'فقط من مساء الجمعة الساعة 18: „erst am Freitagabend ab 18 Uhr“.' },
            { nr: 12, t: 'Was soll man mit einem alten Kühlschrank machen?', o: ['Ihn am Freitagabend vor das Haus stellen.', 'Ihn selbst zum Wertstoffhof bringen.', 'Die Hausverwaltung anrufen.'], l: 1, ar: 'الأجهزة الكهربائية لا تأخذها المدينة مع الأثاث القديم: „Diese Geräte bringen Sie bitte selbst zum Wertstoffhof“.' }
          ] },
        { quelle: 'Stadtanzeiger', titel: 'Beratung für Familien im Familienzentrum Nord',
          text: 'Kindergeld, Elterngeld, ein Platz in der Kita – viele Familien haben dazu Fragen und wissen nicht, wo sie Hilfe bekommen. Deshalb gibt es ab März im Familienzentrum Nord eine neue Beratung. Jeden Dienstag von 9 bis 12 Uhr hilft eine Mitarbeiterin der Stadt bei Anträgen und Formularen. Die Beratung ist kostenlos. Wer noch nicht so gut Deutsch spricht, kann gern eine Person zum Übersetzen mitbringen. Wichtig: Man braucht einen Termin. Diesen kann man telefonisch unter 0511 168 44 20 vereinbaren.',
          items: [
            { nr: 13, typ: 'rf', t: 'Im Familienzentrum kann man Hilfe beim Antrag auf Elterngeld bekommen.', l: 'R', ar: 'تساعد الموظفة في الطلبات والنماذج، ومنها Elterngeld.' },
            { nr: 14, t: 'Was muss man vor der Beratung tun?', o: ['Eine Person zum Übersetzen bezahlen.', 'Einen Termin vereinbaren.', 'Ein Formular im Internet ausfüllen.'], l: 1, ar: '„Wichtig: Man braucht einen Termin.“ والمترجم اختياري ولا يُدفع له شيء في النص.' }
          ] },
        { quelle: 'Brief der Kita Regenbogen', titel: 'Liebe Eltern,',
          text: 'unsere Kita ist in diesem Sommer vom 27. Juli bis zum 14. August geschlossen. Wenn Sie in dieser Zeit arbeiten müssen und niemand Ihr Kind betreuen kann, gibt es eine Lösung: Ihr Kind kann in diesen Wochen die Kita Sonnenschein in der Gartenstraße besuchen.\nDafür brauchen Sie ein Formular, das Sie bei uns im Büro bekommen. Bitte geben Sie es bis zum 15. Mai ausgefüllt bei uns ab. Die Plätze sind leider begrenzt.\nIhr Team der Kita Regenbogen',
          items: [
            { nr: 15, typ: 'rf', t: 'Die Kita ist im Sommer drei Wochen geschlossen.', l: 'R', ar: 'من 27 يوليو إلى 14 أغسطس = ثلاثة أسابيع.' },
            { nr: 16, t: 'Eltern, die im Sommer eine Betreuung brauchen, sollen …', o: ['im Büro der Kita ein Formular holen und es bis zum 15. Mai abgeben.', 'direkt bei der Kita Sonnenschein anrufen.', 'ihr Kind ab dem 27. Juli in der Gartenstraße anmelden.'], l: 0, ar: '„ein Formular, das Sie bei uns im Büro bekommen … bis zum 15. Mai ausgefüllt bei uns ab“.' }
          ] }
      ]
    } },

    // ================================================================== LESEN 4
    l4: { aufgabe: {
      texte: [
        { quelle: 'Stadtbibliothek · Benutzungsordnung', titel: 'Die wichtigsten Regeln für unsere Leserinnen und Leser',
          text: '1. Bibliotheksausweis: Den Ausweis bekommen Sie an der Information. Bitte bringen Sie Ihren Personalausweis oder Reisepass mit. Kinder und Jugendliche unter 18 Jahren brauchen außerdem die Unterschrift von Mutter oder Vater.\n2. Gebühren: Der Ausweis kostet für Erwachsene 15 Euro im Jahr. Für Kinder, Jugendliche, Studierende und Menschen mit Sozialpass ist er kostenlos.\n3. Ausleihe: Bücher können Sie vier Wochen ausleihen, DVDs und Spiele eine Woche. Wenn niemand anders das Medium bestellt hat, können Sie die Leihfrist bis zu zweimal verlängern, im Internet oder an der Information.\n4. Rückgabe: Bitte geben Sie alle Medien pünktlich zurück. Für jeden Tag, den Sie ein Medium zu spät zurückgeben, zahlen Sie 50 Cent. Außerhalb der Öffnungszeiten können Sie die Medien in den Rückgabekasten am Eingang werfen.\n5. Verlust: Wenn Sie ein Medium verlieren oder beschädigen, müssen Sie es bezahlen.\n6. Internet: Alle Besucherinnen und Besucher können die Computer in der Bibliothek eine Stunde pro Tag kostenlos benutzen. WLAN gibt es im ganzen Haus.',
          items: [
            { nr: 17, typ: 'rf', t: 'Kinder bezahlen für den Bibliotheksausweis nichts.', l: 'R', ar: 'الفقرة 2: البطاقة مجانية للأطفال.' },
            { nr: 18, typ: 'rf', t: 'DVDs darf man vier Wochen behalten.', l: 'F', ar: 'الفقرة 3: أربعة أسابيع للكتب فقط، و DVD أسبوعًا واحدًا.' },
            { nr: 19, typ: 'rf', t: 'Wenn die Bibliothek geschlossen ist, kann man keine Bücher zurückgeben.', l: 'F', ar: 'الفقرة 4: يمكن رميها في صندوق الإرجاع عند المدخل.' }
          ] }
      ]
    } },

    // ================================================================== LESEN 5
    l5: { aufgabe: {
      beispiel: { o: ['Sehr geehrte', 'Sehr geehrter', 'Liebe'], l: 0 },
      text: 'Amira Youssef · Goethestraße 22 · 30169 Hannover\nStadtwerke Hannover · Kundenservice · Ihmeplatz 2 · 30449 Hannover\nHannover, 3. Juni 2026\nKundennummer 4471 2093 – Umzug\n{{0}} Damen und Herren,\nich bin seit drei Jahren Kundin bei Ihnen. Am 30. Juni ziehe ich mit meiner Familie in eine größere Wohnung, {{20}} wir im August ein zweites Kind bekommen. Meine neue Adresse ist ab dem 1. Juli: Kastanienallee 8, 30419 Hannover.\nIch möchte auch in der neuen Wohnung Kundin bei Ihnen {{21}}. Am 30. Juni lese ich den Zählerstand in der alten Wohnung ab und schicke Ihnen {{22}} ein Foto.\n{{23}} Sie mir bitte mitteilen, ob ich noch etwas tun muss? Sie erreichen mich am besten {{24}} E-Mail.\nVielen Dank für Ihre Hilfe.\n{{25}} freundlichen Grüßen\nAmira Youssef',
      items: [
        { nr: 20, o: ['obwohl', 'weil', 'damit'], l: 1, ar: 'weil للسبب: ينتقلون إلى شقة أكبر لأن طفلًا ثانيًا سيولد.' },
        { nr: 21, o: ['werden', 'haben', 'bleiben'], l: 2, ar: '„Kundin bleiben“ = تبقى عميلة. هي عميلة منذ ثلاث سنوات.' },
        { nr: 22, o: ['davon', 'darauf', 'dafür'], l: 0, ar: '„ein Foto davon“ = صورة منه (من رقم العداد).' },
        { nr: 23, o: ['Hätten', 'Würden', 'Wären'], l: 1, ar: 'الطلب المهذب: „Würden Sie mir bitte mitteilen, …?“' },
        { nr: 24, o: ['mit', 'durch', 'per'], l: 2, ar: '„per E-Mail“ = عبر البريد الإلكتروني (عبارة ثابتة).' },
        { nr: 25, o: ['Mit', 'Von', 'Bei'], l: 0, ar: 'الختام الرسمي: „Mit freundlichen Grüßen“.' }
      ]
    } },

    // ================================================================== SCHREIBEN
    s1: { aufgabe: {
      wahl: [
        {
          buchstabe: 'A', key: 'dtz-s1-2a',
          situation: 'In der Wohnung über Ihnen wohnen neue Nachbarn. Seit zwei Wochen ist es dort jeden Abend sehr laut. Deshalb schreiben Sie an Ihre Vermieterin, Frau Schröder.\nSchreiben Sie auch eine Anrede und einen Gruß.',
          auftrag: 'Schreiben Sie etwas über folgende Punkte:',
          punkte: ['Grund für Ihr Schreiben', 'Wann ist es laut?', 'Probleme für Ihre Familie', 'Was soll die Vermieterin tun?'],
          situation_ar: 'في الشقة التي فوقك يسكن جيران جدد، ومنذ أسبوعين يوجد ضجيج شديد كل مساء. اكتب إلى المؤجِّرة، السيدة شرودر، عن: سبب الرسالة، ومتى يكون الضجيج، والمشكلات لأسرتك، وماذا تريد من المؤجِّرة أن تفعل.',
          placeholder: 'Sehr geehrte Frau Schröder,\n\nleider …',
          muster: {
            text: 'Sehr geehrte Frau Schröder,\n\nleider muss ich mich über den Lärm in unserem Haus beschweren. In der Wohnung über uns ist es seit zwei Wochen jeden Abend sehr laut.\n\nDie neuen Nachbarn hören oft bis Mitternacht laute Musik. Am Wochenende haben sie Gäste, die bis zwei Uhr nachts feiern.\n\nDas ist für meine Familie ein großes Problem, weil unsere Kinder nicht schlafen können. Morgens sind sie müde, und ich muss um sechs Uhr zur Arbeit.\n\nIch habe schon einmal mit den Nachbarn gesprochen, aber leider hat sich nichts geändert. Könnten Sie bitte mit ihnen sprechen und sie an die Hausordnung erinnern?\n\nVielen Dank im Voraus.\n\nMit freundlichen Grüßen\nYasmin Adel',
            teile: [
              ['Anrede', 'Sehr geehrte Frau Schröder,', 'رسالة إلى المؤجِّرة ← أسلوب رسمي (Sie).'],
              ['Grund', 'Leider muss ich mich über … beschweren.', 'عبارة الشكوى الرسمية: sich beschweren über + Akkusativ.'],
              ['Wann laut?', 'bis Mitternacht · Gäste, die bis zwei Uhr nachts feiern', 'أوقات محددة، وجملة وصل (Relativsatz).'],
              ['Probleme', 'Das ist … ein großes Problem, weil …', 'السبب مع weil، والفعل في آخر الجملة.'],
              ['Bitte', 'Könnten Sie bitte … sprechen und … erinnern?', 'طلب مهذب بـ Konjunktiv II، بعد جملة عن المحاولة السابقة.'],
              ['Schluss', 'Vielen Dank im Voraus. · Mit freundlichen Grüßen', 'شكر وختام رسمي، ثم الاسم.']
            ]
          }
        },
        {
          buchstabe: 'B', key: 'dtz-s1-2b',
          situation: 'Ihre Freundin Julia hat Sie zu ihrer Geburtstagsparty am Samstag eingeladen. Sie können aber nicht kommen. Schreiben Sie Julia eine E-Mail.\nSchreiben Sie auch eine Anrede und einen Gruß.',
          auftrag: 'Schreiben Sie etwas über folgende Punkte:',
          punkte: ['Dank für die Einladung', 'Warum Sie nicht kommen können', 'Geschenk', 'Vorschlag für ein Treffen'],
          situation_ar: 'صديقتك يوليا دعتك إلى حفلة عيد ميلادها يوم السبت، لكنك لا تستطيع الحضور. اكتب لها رسالة بريد إلكتروني عن: الشكر على الدعوة، وسبب عدم الحضور، والهدية، واقتراح للقاء.',
          placeholder: 'Liebe Julia,\n\nvielen Dank …',
          muster: {
            text: 'Liebe Julia,\n\nvielen Dank für deine Einladung zu deiner Geburtstagsparty! Ich habe mich sehr darüber gefreut.\n\nLeider kann ich am Samstag nicht kommen, weil meine Eltern aus Ägypten zu Besuch kommen. Ich hole sie am Samstagabend vom Flughafen ab, und danach möchte ich natürlich bei ihnen sein. Das tut mir wirklich leid.\n\nIch habe schon ein kleines Geschenk für dich gekauft. Was es ist, verrate ich dir aber noch nicht!\n\nHast du nächste Woche Zeit? Wir könnten am Mittwochnachmittag zusammen in ein Café gehen. Dann bringe ich dir dein Geschenk mit, und du erzählst mir von der Party.\n\nIch wünsche dir eine schöne Feier!\n\nLiebe Grüße\nSalma',
            teile: [
              ['Anrede', 'Liebe Julia,', 'رسالة إلى صديقة ← أسلوب ودّي (du). بعد الفاصلة يبدأ السطر بحرف صغير.'],
              ['Dank', 'Vielen Dank für deine Einladung … Ich habe mich sehr darüber gefreut.', 'sich freuen über ← darüber.'],
              ['Absage + Grund', 'Leider kann ich … nicht kommen, weil …', 'الاعتذار مع السبب، ثم «Das tut mir wirklich leid.»'],
              ['Geschenk', 'Ich habe schon ein kleines Geschenk für dich gekauft.', 'الماضي (Perfekt).'],
              ['Vorschlag', 'Hast du nächste Woche Zeit? Wir könnten …', 'سؤال واقتراح بـ könnten.'],
              ['Schluss', 'Ich wünsche dir … · Liebe Grüße · Salma', 'ختام ودّي واسمك الأول فقط.']
            ]
          }
        }
      ]
    } },

    // ================================================================== SPRECHEN 1
    sp1: { aufgabe: {
      vorstellung: 'Guten Tag, ich heiße Mona Abdelrahman. Ich bin in Alexandria geboren, das ist eine große Stadt am Mittelmeer in Ägypten. Seit zwei Jahren wohne ich mit meiner Familie in Braunschweig. In Ägypten habe ich als Grundschullehrerin gearbeitet. Hier besuche ich im Moment den Integrationskurs, und danach möchte ich eine Ausbildung zur Erzieherin machen. Ich bin verheiratet und habe eine Tochter. Sie ist sechs Jahre alt und geht seit diesem Sommer in die erste Klasse. Ich spreche Arabisch, Englisch und ein bisschen Französisch, das habe ich in der Schule gelernt.',
      fragen: [
        { wer: 'Prüfer', s: 'm', t: 'Sie möchten Erzieherin werden. Warum?', a: 'Weil ich sehr gern mit Kindern arbeite. In Ägypten war ich zehn Jahre lang Lehrerin, und diese Arbeit hat mir immer viel Spaß gemacht. Außerdem sucht man in Deutschland viele Erzieherinnen. Deshalb habe ich gute Chancen, später eine Stelle zu finden.' },
        { wer: 'Prüferin', s: 'w', t: 'Wie gefällt es Ihrer Tochter in der Schule?', a: 'Sehr gut, danke. Sie hat schon zwei Freundinnen und lernt gerade lesen. Am Anfang war sie ein bisschen schüchtern, weil sie noch nicht so gut Deutsch gesprochen hat. Jetzt erzählt sie mir jeden Tag von der Schule.' },
        { wer: 'Prüfer', s: 'm', t: 'Und was machen Sie gern in Ihrer Freizeit?', a: 'In meiner Freizeit koche ich gern, und am Wochenende gehen wir oft im Park spazieren. Manchmal treffe ich mich auch mit anderen Frauen aus meinem Kurs, damit wir zusammen Deutsch sprechen.' }
      ]
    } },

    // ================================================================== SPRECHEN 2
    sp2: { aufgabe: {
      bild: { datei: 'pruefung/bilder/dtz-sp2-m2.jpg', alt: 'Familie an einem Picknicktisch am Meer, mit Kind und Hund', autor: 'John Lucas (Wikimedia Commons)', lizenz: 'CC BY-SA 2.0' },
      situation_ar: 'انظر إلى الصورة، ثم صف ما تراه. بعد ذلك احكِ عن تجاربك مع أوقات الفراغ مع العائلة، وكيف يكون ذلك في مصر.',
      muster: 'Auf dem Foto sieht man eine Familie, die am Meer eine Pause macht. Sie sitzt an einem Holztisch mit Bänken, direkt am Strand.\nAm Tisch sitzen mehrere Erwachsene, zum Beispiel eine ältere Frau mit weißen Haaren und einem gelben Oberteil. Neben dem Tisch steht ein Kind, und davor steht ein großer, heller Hund. Vielleicht essen und trinken sie gerade etwas.\nIm Hintergrund sieht man das Meer und ein kleines Segelboot. Ganz hinten gibt es Hügel. Vorne ist ein Weg mit Holzpfosten und zwei großen Steinen.\nDer Himmel ist ein bisschen bewölkt, aber die Sonne scheint. Ich glaube, dass es warm ist, weil die Leute keine dicken Jacken tragen. Die Familie sieht entspannt aus.',
      partner: { titel: 'Partner B: Foto „Ein Fahrradausflug“',
        text: 'Auf meinem Foto sieht man eine Familie mit zwei Kindern, die zusammen Fahrrad fährt. Sie fahren auf einem Weg durch einen Wald.\nDer Vater fährt vorne, und das kleine Kind sitzt in einem Kindersitz hinter der Mutter.\nIch glaube, dass sie am Sonntag einen Ausflug machen, weil sie Rucksäcke dabeihaben.' },
      fragen: [
        { wer: 'Prüferin', s: 'w', t: 'Was machen Sie in Ihrer Freizeit gern mit Ihrer Familie?', a: 'Am Wochenende machen wir gern Ausflüge. Wenn das Wetter schön ist, fahren wir an einen See oder in einen großen Park. Wir nehmen dann immer Essen mit und machen ein Picknick, weil das billiger ist als ein Restaurant. Letzten Sonntag waren wir zum Beispiel am Maschsee.' },
        { wer: 'Prüferin', s: 'w', t: 'Wie verbringen Familien in Ihrem Heimatland die Freizeit?', a: 'In meinem Heimatland Ägypten trifft sich die ganze Familie oft am Freitag, weil das dort der freie Tag ist. Man besucht die Großeltern und isst zusammen. Im Sommer fahren viele Familien ans Meer, zum Beispiel nach Alexandria. Bei uns sind die Familientreffen meistens größer und lauter als in Deutschland.' },
        { wer: 'Prüfer', s: 'm', t: 'Waren Sie in Deutschland schon einmal am Meer?', a: 'Ja, letzten Sommer sind wir mit dem Zug an die Nordsee gefahren. Das war ganz anders als in Ägypten: Das Wasser war ziemlich kalt, und manchmal war es fast nicht zu sehen, weil Ebbe war. Trotzdem hat es meinen Kindern sehr gut gefallen.' }
      ]
    } },

    // ================================================================== SPRECHEN 3
    sp3: { aufgabe: {
      situation: 'Ihre Nachbarin, Frau Möller, ist 78 Jahre alt und lebt allein. Sie hat sich das Bein gebrochen und liegt im Krankenhaus. Nächste Woche kommt sie wieder nach Hause. Sie und Ihre Partnerin / Ihr Partner möchten ihr helfen.',
      kasten: 'Hilfe für Frau Möller',
      punkte: ['Besuch im Krankenhaus?', 'Einkaufen?', 'Hilfe in der Wohnung?', 'Arzttermine?', 'Wer macht was?'],
      situation_ar: 'جارتك السيدة مولر عمرها 78 سنة وتعيش وحدها. كُسرت ساقها وهي الآن في المستشفى، وستعود إلى البيت الأسبوع القادم. أنت وشريكك تريدان مساعدتها: زيارة في المستشفى؟ التسوّق؟ المساعدة في الشقة؟ مواعيد الطبيب؟ مَن يفعل ماذا؟',
      dialog: [
        { s: 'A', f: 'Einstieg', t: 'Wir wollen also Frau Möller helfen. Was meinst du: Sollen wir sie noch im Krankenhaus besuchen?' },
        { s: 'B', f: 'Zustimmung + Vorschlag', t: 'Ja, unbedingt. Sie freut sich bestimmt über Besuch. Wir könnten am Sonntagnachmittag zusammen hingehen und ihr Blumen mitbringen.' },
        { s: 'A', f: 'Ablehnung + Alternative', t: 'Blumen finde ich nicht so gut, weil sie in ein paar Tagen sowieso nach Hause kommt. Wie wäre es mit einem Kuchen? Sie isst doch so gern Apfelkuchen.' },
        { s: 'B', f: 'Zustimmung + Aufgabe', t: 'Da hast du recht. Ich backe am Samstag einen Apfelkuchen. Und wie machen wir das mit dem Einkaufen, wenn sie wieder zu Hause ist?' },
        { s: 'A', f: 'Vorschlag', t: 'Ich schlage vor, dass wir uns abwechseln. Ich gehe montags und donnerstags nach der Arbeit für sie einkaufen.' },
        { s: 'B', f: 'Zustimmung + Ergänzung', t: 'Einverstanden. Dann übernehme ich den Samstag. Wir sollten sie aber vorher fragen, was sie braucht.' },
        { s: 'A', f: 'Vorschlag', t: 'Gute Idee. Wir könnten ihr einen Zettel geben, auf den sie alles schreibt.' },
        { s: 'B', f: 'Frage', t: 'Prima. Und wer hilft ihr in der Wohnung? Mit dem gebrochenen Bein kann sie bestimmt nicht putzen.' },
        { s: 'A', f: 'Bedenken + Vorschlag', t: 'Ich bin nicht sicher, ob wir das auch noch schaffen. Was hältst du davon, wenn wir ihren Sohn anrufen? Vielleicht kann er eine Haushaltshilfe organisieren.' },
        { s: 'B', f: 'Zustimmung + Aufgabe', t: 'Das ist vernünftig. Ich habe seine Telefonnummer und rufe ihn heute Abend an.' },
        { s: 'A', f: 'Frage', t: 'Super. Und wie kommt sie zu ihren Arztterminen? Sie kann ja nicht mit dem Bus fahren.' },
        { s: 'B', f: 'Vorschlag + Aufgabe', t: 'Ich habe ein Auto. Ich kann sie zum Arzt fahren, wenn die Termine am Nachmittag sind. Vormittags arbeite ich leider.' },
        { s: 'A', f: 'Ergänzung', t: 'Und wenn ein Termin am Vormittag ist, bestellen wir ein Taxi. Darum kümmere ich mich.' },
        { s: 'B', f: 'Zustimmung', t: 'Sehr gut. Dann bekommt sie wirklich jede Hilfe, die sie braucht.' },
        { s: 'A', f: 'Zusammenfassung', t: 'Also: Wir besuchen Frau Möller am Sonntag im Krankenhaus, und du backst einen Apfelkuchen. Ich kaufe montags und donnerstags für sie ein, du am Samstag. Du rufst ihren Sohn wegen einer Haushaltshilfe an und fährst sie nachmittags zum Arzt. Für Termine am Vormittag bestelle ich ein Taxi.' },
        { s: 'B', f: 'Abschluss', t: 'Genau. Ich glaube, sie freut sich sehr über unsere Hilfe.' }
      ]
    } }
  };
})();
