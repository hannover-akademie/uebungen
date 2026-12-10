/* DTZ – Modell 3 (eigene Aufgaben im Prüfungsformat). Nur die Aufgaben; Erklärungen, Schritte und Redemittel kommen aus Modell 1. */
(function () {
  var M = window.HA_PRUEFUNG.modelle = window.HA_PRUEFUNG.modelle || {};
  M[3] = {
    // ================================================================== HÖREN 1
    h1: { aufgabe: {
      texte: [
        { titel: 'Beispiel', max: 1, lines: [{ s: 'w', t: 'Guten Tag, Frau Said, hier ist die Zahnarztpraxis Dr. Vogel. Wir möchten Sie an Ihren Termin morgen um neun Uhr erinnern. Bitte denken Sie an Ihre Versichertenkarte, weil ein neues Quartal beginnt. Bis morgen!' }],
          beispiel: { nr: 0, typ: 'abc', t: 'Was soll Frau Said mitbringen?', o: ['Ihre Versichertenkarte.', 'Ein Röntgenbild.', 'Ihren Ausweis.'], l: 0 },
          items: [] },
        { titel: 'Text 1', max: 1, lines: [{ s: 'm', t: 'Information zum ICE nach München, planmäßige Abfahrt zehn Uhr vierzig. Der Zug hat heute etwa zwanzig Minuten Verspätung. Bitte beachten Sie: Er fährt heute nicht von Gleis zwei, sondern von Gleis vier ab.' }],
          items: [{ nr: 1, typ: 'abc', t: 'Was ist richtig?', o: ['Der Zug fährt pünktlich ab.', 'Der Zug fährt von einem anderen Gleis ab.', 'Der Zug fällt heute aus.'], l: 1, ar: '„nicht von Gleis zwei, sondern von Gleis vier“. والقطار متأخر عشرين دقيقة، لكنه لم يُلغَ.' }] },
        { titel: 'Text 2', max: 1, lines: [{ s: 'w', t: 'Hallo, Herr Osman, hier ist Petra Lang von der Firma Personal Plus. Ich habe gute Nachrichten: Sie können ab nächstem Montag in einer Bäckerei arbeiten. Kommen Sie bitte vorher, am Freitag um zehn Uhr, in unser Büro, damit Sie den Arbeitsvertrag unterschreiben. Sie müssen mich nicht zurückrufen. Bis Freitag!' }],
          items: [{ nr: 2, typ: 'abc', t: 'Was soll Herr Osman am Freitag tun?', o: ['Petra Lang zurückrufen.', 'In der Bäckerei anfangen.', 'Den Arbeitsvertrag unterschreiben.'], l: 2, ar: 'يوم الجمعة يوقّع العقد في المكتب. العمل في المخبز يبدأ يوم الاثنين، ولا داعي لمعاودة الاتصال.' }] },
        { titel: 'Text 3', max: 1, lines: [{ s: 'm', t: 'Liebe Badegäste, wegen eines Gewitters müssen alle Gäste das Außenbecken sofort verlassen. Das Hallenbad bleibt geöffnet. Bitte gehen Sie dorthin, oder warten Sie in unserem Restaurant, bis das Gewitter vorbei ist.' }],
          items: [{ nr: 3, typ: 'abc', t: 'Wo dürfen die Gäste weiter schwimmen?', o: ['Im Hallenbad.', 'Im Außenbecken.', 'Nirgends, das Bad schließt.'], l: 0, ar: '„Das Hallenbad bleibt geöffnet.“ الحوض الخارجي يجب مغادرته.' }] },
        { titel: 'Text 4', max: 1, lines: [{ s: 'w', t: 'Guten Tag, Herr Fawzy, hier ist die Praxis Dr. Klein. Ihre Blutwerte sind da, und es ist alles in Ordnung. Sie müssen also nicht noch einmal kommen. Ihr neues Rezept liegt ab morgen an der Anmeldung. Sie können es von acht bis zwölf Uhr abholen.' }],
          items: [{ nr: 4, typ: 'abc', t: 'Was soll Herr Fawzy tun?', o: ['Noch einmal Blut abnehmen lassen.', 'Einen neuen Termin vereinbaren.', 'Das Rezept abholen.'], l: 2, ar: '„Ihr neues Rezept liegt ab morgen an der Anmeldung.“ ولا يحتاج إلى موعد جديد.' }] }
      ]
    } },

    // ================================================================== HÖREN 2
    h2: { aufgabe: {
      texte: [
        { titel: 'Text 5', max: 1, lines: [{ s: 'm', t: 'Die Verkehrsmeldungen. Die A2 in Richtung Berlin ist zwischen Hannover-Ost und Lehrte nach einem Lkw-Unfall voll gesperrt. Der Verkehr wird ab Hannover-Ost umgeleitet. Bitte rechnen Sie mit einer Stunde mehr Fahrzeit.' }],
          items: [{ nr: 5, typ: 'abc', t: 'Was müssen Autofahrer auf der A2 erwarten?', o: ['Eine lange Verspätung.', 'Eine Baustelle.', 'Glatte Straßen.'], l: 0, ar: '„mit einer Stunde mehr Fahrzeit“ = تأخير طويل بسبب حادث شاحنة.' }] },
        { titel: 'Text 6', max: 1, lines: [{ s: 'w', t: 'Und nun das Wetter. Am Wochenende wird es kalt. Am Samstag schneit es im Harz, in Hannover gibt es Regen. Am Sonntag bleibt es überall trocken, aber nachts gibt es Frost bis minus fünf Grad. Achten Sie am Montagmorgen auf glatte Straßen.' }],
          items: [{ nr: 6, typ: 'abc', t: 'Wie wird das Wetter am Sonntag?', o: ['Es schneit.', 'Es regnet.', 'Es ist trocken und kalt.'], l: 2, ar: '„Am Sonntag bleibt es überall trocken … Frost“. الثلج والمطر يوم السبت.' }] },
        { titel: 'Text 7', max: 1, lines: [{ s: 'm', t: 'Am Mittwoch um neunzehn Uhr gibt es im Stadtteilzentrum Linden einen Informationsabend zum Thema Ausbildung. Junge Menschen und ihre Eltern erfahren dort, welche Ausbildungsberufe es gibt und wie man sich richtig bewirbt. Dolmetscher für Arabisch und Türkisch sind auch da.' }],
          items: [{ nr: 7, typ: 'abc', t: 'Worüber informiert der Abend?', o: ['Über Ausbildungsberufe und Bewerbungen.', 'Über Deutschkurse.', 'Über Kita-Plätze.'], l: 0, ar: '„welche Ausbildungsberufe es gibt und wie man sich richtig bewirbt“.' }] },
        { titel: 'Text 8', max: 1, lines: [{ s: 'w', t: 'Die Stadt pflanzt in diesem Herbst tausend neue Bäume, und alle können mitmachen: Wer einen Baum spenden möchte, kann sich bis Ende Oktober im Internet melden. Ein ganzer Baum kostet dreihundert Euro, aber man kann auch kleinere Beträge geben.' }],
          items: [{ nr: 8, typ: 'abc', t: 'Was können die Bürgerinnen und Bürger tun?', o: ['Einen Baum im eigenen Garten pflanzen.', 'Geld für neue Bäume geben.', 'Kostenlos einen Baum bekommen.'], l: 1, ar: '„Wer einen Baum spenden möchte … auch kleinere Beträge“ = التبرع بالمال لأشجار جديدة.' }] },
        { titel: 'Text 9', max: 1, lines: [{ s: 'm', t: 'Am Samstag ist Tag der offenen Tür bei der Feuerwehr. Von zehn bis sechzehn Uhr dürfen Kinder auf ein Feuerwehrauto klettern. Um vierzehn Uhr zeigen die Feuerwehrleute, wie man einen Brand in der Küche richtig löscht. Für Essen und Getränke ist gesorgt.' }],
          items: [{ nr: 9, typ: 'abc', t: 'Was zeigt die Feuerwehr um 14 Uhr?', o: ['Wie man ein Feuerwehrauto fährt.', 'Wie man einen Küchenbrand löscht.', 'Wie man Erste Hilfe leistet.'], l: 1, ar: '„wie man einen Brand in der Küche richtig löscht“.' }] }
      ]
    } },

    // ================================================================== HÖREN 3
    h3: { aufgabe: {
      texte: [
        { titel: 'Beispiel', max: 1, lines: [
          { s: 'w', n: 'Frau Kaya', t: 'Guten Morgen, Herr Ibrahim. Haben Sie schon gesehen? Der Aufzug ist schon wieder kaputt.' },
          { s: 'm', n: 'Herr Ibrahim', t: 'Ja, leider. Ich habe gestern Abend beim Hausmeister angerufen.' },
          { s: 'w', n: 'Frau Kaya', t: 'Und? Wann wird er repariert?' },
          { s: 'm', n: 'Herr Ibrahim', t: 'Der Hausmeister kommt morgen früh mit einem Techniker. Bis dahin müssen wir die Treppe nehmen.' }
        ], beispiel: [
          { nr: 0, typ: 'rf', t: 'Der Aufzug funktioniert nicht.', l: 'R' },
          { nr: 0, typ: 'abc', t: 'Wann kommt der Hausmeister?', o: ['Morgen früh.', 'Heute Abend.', 'Nächste Woche.'], l: 0 }
        ], items: [] },
        { titel: 'Gespräch 1', max: 1, lines: [
          { s: 'w', n: 'Praxis', t: 'Praxis Dr. Neumann, guten Morgen.' },
          { s: 'm', n: 'Herr Haddad', t: 'Guten Morgen, mein Name ist Haddad. Ich habe seit drei Tagen starke Rückenschmerzen und brauche einen Termin.' },
          { s: 'w', n: 'Praxis', t: 'Der nächste freie Termin ist leider erst am Donnerstag nächster Woche.' },
          { s: 'm', n: 'Herr Haddad', t: 'Das ist zu spät. Ich kann kaum sitzen und nicht arbeiten.' },
          { s: 'w', n: 'Praxis', t: 'Dann kommen Sie heute in unsere offene Sprechstunde. Sie beginnt um siebzehn Uhr. Sie müssen aber vielleicht ein bisschen warten.' },
          { s: 'm', n: 'Herr Haddad', t: 'Das ist kein Problem. Muss ich etwas mitbringen?' },
          { s: 'w', n: 'Praxis', t: 'Ihre Versichertenkarte. Und wenn Sie Medikamente nehmen, bringen Sie bitte eine Liste mit.' },
          { s: 'm', n: 'Herr Haddad', t: 'Gut, vielen Dank. Dann komme ich heute um siebzehn Uhr.' }
        ], items: [
          { nr: 10, typ: 'rf', t: 'Herr Haddad hat Probleme mit dem Rücken.', l: 'R', ar: '„Ich habe seit drei Tagen starke Rückenschmerzen.“' },
          { nr: 11, typ: 'abc', t: 'Wann geht Herr Haddad zum Arzt?', o: ['Am Donnerstag nächster Woche.', 'Morgen Vormittag.', 'Heute um 17 Uhr.'], l: 2, ar: 'موعد الخميس متأخر جدًّا، فيذهب اليوم إلى الاستشارة المفتوحة الساعة 17.' }
        ] },
        { titel: 'Gespräch 2', max: 1, lines: [
          { s: 'w2', n: 'Dina', t: 'Hallo, Lina! Ich war gestern nicht im Kurs, weil mein Sohn krank war. Habe ich etwas Wichtiges verpasst?' },
          { s: 'w', n: 'Lina', t: 'Hallo, Dina! Ja, die Lehrerin hat etwas zur Prüfung gesagt. Die Prüfung ist nicht am dreizehnten, sondern erst am zwanzigsten Juni.' },
          { s: 'w2', n: 'Dina', t: 'Oh, eine Woche später? Das ist gut, dann habe ich mehr Zeit zum Lernen.' },
          { s: 'w', n: 'Lina', t: 'Genau. Und wir müssen unbedingt unseren Ausweis oder Pass mitbringen. Ohne Ausweis darf man nicht mitschreiben.' },
          { s: 'w2', n: 'Dina', t: 'Gut, dass du mir das sagst. Schreiben wir die Prüfung im selben Raum?' },
          { s: 'w', n: 'Lina', t: 'Ja, in unserem Kursraum. Wollen wir am Wochenende zusammen lernen?' },
          { s: 'w2', n: 'Dina', t: 'Gern! Komm doch am Samstag zu mir.' }
        ], items: [
          { nr: 12, typ: 'rf', t: 'Dina war gestern nicht im Deutschkurs.', l: 'R', ar: '„Ich war gestern nicht im Kurs, weil mein Sohn krank war.“' },
          { nr: 13, typ: 'abc', t: 'Was hat sich geändert?', o: ['Der Kursraum.', 'Der Termin der Prüfung.', 'Die Lehrerin.'], l: 1, ar: 'الامتحان أصبح في 20 يونيو بدلًا من 13 يونيو. الغرفة نفسها.' }
        ] },
        { titel: 'Gespräch 3', max: 1, lines: [
          { s: 'm', n: 'Verkäufer', t: 'So, die Waschmaschine kostet vierhundertneunundvierzig Euro. Möchten Sie sie mitnehmen, oder sollen wir sie liefern?' },
          { s: 'w2', n: 'Frau Saad', t: 'Bitte liefern, ich habe kein Auto. Was kostet das?' },
          { s: 'm', n: 'Verkäufer', t: 'Die Lieferung kostet dreißig Euro. Kostenlos ist sie erst ab fünfhundert Euro. Dafür schließen wir die Maschine auch an und nehmen Ihre alte Waschmaschine mit.' },
          { s: 'w2', n: 'Frau Saad', t: 'Das ist gut. Wann können Sie kommen?' },
          { s: 'm', n: 'Verkäufer', t: 'Am Dienstag oder am Freitag, jeweils zwischen acht und zwölf Uhr.' },
          { s: 'w2', n: 'Frau Saad', t: 'Am Dienstag arbeite ich. Am Freitag bin ich zu Hause.' },
          { s: 'm', n: 'Verkäufer', t: 'Gut, dann schreibe ich Freitag auf. Der Fahrer ruft Sie eine halbe Stunde vorher an.' }
        ], items: [
          { nr: 14, typ: 'rf', t: 'Frau Saad muss für die Lieferung nichts bezahlen.', l: 'F', ar: 'التوصيل بثلاثين يورو، ومجاني فقط من 500 يورو. الغسالة سعرها 449.' },
          { nr: 15, typ: 'abc', t: 'Wann wird die Waschmaschine geliefert?', o: ['Am Dienstag.', 'Am Freitag.', 'Am Samstag.'], l: 1, ar: 'يوم الثلاثاء تعمل، فيكون التوصيل يوم الجمعة.' }
        ] },
        { titel: 'Gespräch 4', max: 1, lines: [
          { s: 'm2', n: 'Herr Lorenz', t: 'Guten Tag, Frau Ahmed. Entschuldigen Sie, ich habe eine Frage. Gehört der Kinderwagen im Treppenhaus Ihnen?' },
          { s: 'w', n: 'Frau Ahmed', t: 'Ja, das ist unserer. Steht er im Weg?' },
          { s: 'm2', n: 'Herr Lorenz', t: 'Ein bisschen schon. Gestern musste meine Frau mit ihrem Rollator daran vorbei, und das war schwierig. Außerdem darf im Treppenhaus nichts stehen. Das steht in der Hausordnung.' },
          { s: 'w', n: 'Frau Ahmed', t: 'Oh, das wusste ich nicht. Das tut mir leid. Aber ich kann ihn nicht jeden Tag in den dritten Stock tragen, weil wir keinen Aufzug haben.' },
          { s: 'm2', n: 'Herr Lorenz', t: 'Das verstehe ich. Im Erdgeschoss gibt es einen Fahrradraum, direkt neben der Haustür. Dort ist noch viel Platz.' },
          { s: 'w', n: 'Frau Ahmed', t: 'Ach, das ist eine gute Idee. Dann stelle ich ihn ab heute dort hin.' }
        ], items: [
          { nr: 16, typ: 'rf', t: 'Herr Lorenz beschwert sich über laute Musik.', l: 'F', ar: 'يتحدث عن عربة الأطفال في الدرج، لا عن الموسيقى.' },
          { nr: 17, typ: 'abc', t: 'Wohin stellt Frau Ahmed den Kinderwagen in Zukunft?', o: ['In den Fahrradraum.', 'In ihre Wohnung.', 'Vor das Haus.'], l: 0, ar: '„Im Erdgeschoss gibt es einen Fahrradraum … Dann stelle ich ihn ab heute dort hin.“' }
        ] }
      ]
    } },

    // ================================================================== HÖREN 4
    h4: { aufgabe: {
      kontext: 'Das Radio fragt: Wie kommen Sie zur Arbeit?',
      aussagen: ['Mit dem Fahrrad bin ich schneller als mit dem Auto.', 'Im Bus oder in der Bahn kann ich lesen und mich ausruhen.', 'Ich brauche das Auto, weil es bei uns kaum Busse gibt.', 'Für die Umwelt fahre ich nicht mehr mit dem Auto.', 'Die Fahrkarten für Bus und Bahn sind mir zu teuer.', 'Ich gehe zu Fuß, weil ich Bewegung brauche.'],
      beispiel_buchstabe: 'a',
      texte: [
        { titel: 'Beispiel', max: 1, lines: [
          { s: 'w2', n: 'Moderatorin', t: 'Guten Morgen! Unsere Frage heute bei „Stimmen aus der Stadt“: Wie kommen Sie zur Arbeit? Hier sind die Antworten.' },
          { s: 'w', n: 'Frau', t: 'Ich fahre jeden Tag mit dem Fahrrad ins Büro, auch im Winter. Mit dem Auto stehe ich morgens im Stau und muss dann noch einen Parkplatz suchen. Mit dem Rad bin ich in zwanzig Minuten da.' }
        ], beispiel: { nr: 0, typ: 'zuord', t: 'Frau', l: 'a' }, items: [] },
        { titel: 'Aussage 18', max: 1, lines: [{ s: 'm', n: 'Mann', t: 'Ich wohne in einem Dorf, dreißig Kilometer von der Stadt entfernt. Der Bus fährt bei uns nur zweimal am Tag, morgens um sechs und nachmittags um vier. Ohne Auto könnte ich meine Arbeit gar nicht erreichen.' }],
          items: [{ nr: 18, typ: 'zuord', t: 'Mann', l: 'c', ar: 'c: يسكن في قرية والحافلة مرتين فقط في اليوم، فيحتاج إلى السيارة.' }] },
        { titel: 'Aussage 19', max: 1, lines: [{ s: 'w2', n: 'Frau', t: 'Ich fahre jeden Tag vierzig Minuten mit der Straßenbahn. Viele finden das lang, aber ich nicht. In dieser Zeit lese ich ein Buch oder höre Musik und komme ganz entspannt im Büro an. Autofahren wäre für mich viel stressiger.' }],
          items: [{ nr: 19, typ: 'zuord', t: 'Frau', l: 'b', ar: 'b: تقرأ وتسمع الموسيقى في الترام وتصل مرتاحة.' }] },
        { titel: 'Aussage 20', max: 1, lines: [{ s: 'm2', n: 'Mann', t: 'Früher hatte ich ein Auto, aber ich habe es verkauft. Die Luft in der Stadt ist so schlecht, und ich möchte etwas für das Klima tun, auch für meine Kinder. Jetzt fahre ich mit der Bahn, auch wenn es manchmal länger dauert. Die Monatskarte ist zwar nicht billig, aber das ist es mir wert.' }],
          items: [{ nr: 20, typ: 'zuord', t: 'Mann', l: 'd', ar: 'd: باع سيارته من أجل الهواء والمناخ. ذكر أن التذكرة ليست رخيصة، لكنه يقبل ذلك، فالجملة e غير صحيحة.' }] }
      ]
    } },

    // ================================================================== LESEN 1
    l1: { aufgabe: {
      kontext: 'Sie sind im Klinikum am Park.',
      beispiel: { nr: 0, t: 'Sie möchten für Ihre kranke Freundin eine Zeitschrift kaufen.', o: ['Erdgeschoss', '2. Etage', 'andere Etage'], l: 0 },
      items: [
        { nr: 1, t: 'Ihre Schwester hat gestern ein Baby bekommen. Sie möchten sie besuchen.', o: ['3. Etage', '4. Etage', 'andere Etage'], l: 0, ar: 'قسم الولادة (Geburtshilfe) في الطابق الثالث. في الطابق الرابع مستشفى الأطفال.' },
        { nr: 2, t: 'Ihre Ärztin schickt Sie zum Röntgen.', o: ['Erdgeschoss', '1. Etage', 'andere Etage'], l: 2, ar: 'الأشعة (Röntgen) في الطابق السفلي، لذلك c.' },
        { nr: 3, t: 'Ihr Sohn (5 Jahre) liegt im Krankenhaus. Sie möchten in der Nacht bei ihm bleiben.', o: ['3. Etage', '4. Etage', 'andere Etage'], l: 1, ar: 'غرف الأهل (Elternzimmer) في الطابق الرابع مع قسم الأطفال.' },
        { nr: 4, t: 'Sie haben Diabetes und möchten wissen, was Sie essen dürfen.', o: ['1. Etage', '2. Etage', 'andere Etage'], l: 1, ar: 'استشارة السكري (Diabetesberatung) في الطابق الثاني.' },
        { nr: 5, t: 'Sie haben sich beim Sport am Fuß verletzt und haben jetzt einen Termin bei der Krankengymnastik.', o: ['1. Etage', 'Untergeschoss', 'andere Etage'], l: 0, ar: 'Krankengymnastik = Physiotherapie (العلاج الطبيعي) في الطابق الأول.' }
      ],
      tafel: { titel: 'Klinikum am Park · Wegweiser', zeilen: [
        ['4. Etage', 'Kinderklinik · Kinderstation · Elternzimmer'],
        ['3. Etage', 'Frauenklinik · Geburtshilfe · Neugeborene'],
        ['2. Etage', 'Innere Medizin · Herzstation · Diabetesberatung'],
        ['1. Etage', 'Chirurgie · Unfallchirurgie · Physiotherapie'],
        ['Erdgeschoss', 'Empfang · Notaufnahme · Patientenaufnahme · Kiosk · Cafeteria'],
        ['Untergeschoss', 'Röntgen · Labor · Tiefgarage']
      ] }
    } },

    // ================================================================== LESEN 2
    l2: { aufgabe: {
      beispiel: { nr: 0, t: 'Sie möchten Ihre Wohnung neu streichen lassen.', l: 'a' },
      items: [
        { nr: 6, t: 'Sie möchten im Sommer mit Ihren Kindern verreisen, aber Sie haben wenig Geld.', l: 'f', ar: 'f: أسبوع عطلة للعائلات، والأسر ذات الدخل القليل تحصل على دعم.' },
        { nr: 7, t: 'Sie arbeiten bis 17 Uhr. Ihre Tochter (8 Jahre) braucht nach der Schule eine Betreuung.', l: 'c', ar: 'c: رعاية بعد الظهر لأطفال المدرسة الابتدائية حتى الساعة 18. ‏g للأطفال من 3 إلى 6 سنوات فقط.' },
        { nr: 8, t: 'Sie haben eine neue Waschmaschine. Jemand soll Ihre alte kostenlos abholen.', l: 'x', ar: 'لا يوجد إعلان مناسب: d يبيع غسالات مستعملة ولا يأخذ القديمة مجانًا. لذلك x.' },
        { nr: 9, t: 'Sie möchten lernen, wie man am Computer eine Bewerbung schreibt.', l: 'h', ar: 'h: دورة في الجامعة الشعبية لكتابة السيرة الذاتية وخطاب التقديم على الكمبيوتر.' },
        { nr: 10, t: 'Ihr Mann möchte am Wochenende mit anderen Männern Fußball spielen.', l: 'e', ar: 'e: فريق كرة قدم هواة للرجال، كل أحد. ‏b للنساء فقط.' }
      ],
      anzeigen: [
        { b: 'a', titel: 'Malerbetrieb Farbe & Co.', text: 'Wir streichen Ihre Wände und Decken sauber und schnell. Wir kommen zu Ihnen und machen Ihnen ein kostenloses Angebot. Tel. 0511 83 20 56.' },
        { b: 'b', titel: 'Fitness nur für Frauen', text: 'Training in angenehmer Atmosphäre, dazu Kurse wie Yoga und Pilates. Während Sie trainieren, betreuen wir Ihre Kinder. Probetraining kostenlos.' },
        { b: 'c', titel: 'Jugendhaus Mitte: Nachmittagsbetreuung', text: 'Für Grundschulkinder: Mittagessen, Hausaufgabenhilfe und Spiele. Montag bis Freitag von 12 bis 18 Uhr. Der Beitrag richtet sich nach Ihrem Einkommen.' },
        { b: 'd', titel: 'Waschmaschinen-Service Krüger', text: 'Wir verkaufen gebrauchte Waschmaschinen und Trockner mit sechs Monaten Garantie. Lieferung und Anschluss in der ganzen Stadt.' },
        { b: 'e', titel: 'Freizeitfußball für Männer', text: 'Unsere Hobby-Mannschaft sucht neue Spieler. Wir treffen uns jeden Sonntag um 10 Uhr auf dem Sportplatz am Lindener Berg. Das Alter ist egal, der Spaß ist wichtig!' },
        { b: 'f', titel: 'Familienfreizeit am Steinhuder Meer', text: 'Eine Woche Urlaub im Juli für Familien mit Kindern: Zimmer, Essen und Programm. Familien mit wenig Geld bekommen einen Zuschuss von der Stadt.' },
        { b: 'g', titel: 'Kinderturnen', text: 'Für Kinder von 3 bis 6 Jahren, jeden Dienstag von 16 bis 17 Uhr in der Turnhalle der Grundschule am Park.' },
        { b: 'h', titel: 'VHS: Fit für die Bewerbung', text: 'An vier Abenden lernen Sie, wie man am Computer einen Lebenslauf und ein Anschreiben schreibt. Grundkenntnisse am PC sind hilfreich.' }
      ]
    } },

    // ================================================================== LESEN 3
    l3: { aufgabe: {
      texte: [
        { quelle: 'Aushang im Treppenhaus', titel: 'Ablesung der Heizkosten',
          text: 'Liebe Mieterinnen und Mieter,\nam Mittwoch, dem 14. Januar, kommt zwischen 8 und 13 Uhr ein Mitarbeiter der Firma Wärmedienst in alle Wohnungen und liest die Zähler an den Heizkörpern ab. Bitte achten Sie darauf, dass man gut an alle Heizkörper kommt.\nSie sind an diesem Tag nicht zu Hause? Dann können Sie die Zahlen auch selbst ablesen. Schreiben Sie sie auf die Karte, die Sie in Ihrem Briefkasten finden, und werfen Sie die Karte bis Freitag in den Briefkasten der Hausverwaltung.\nIhre Hausverwaltung',
          items: [
            { nr: 11, typ: 'rf', t: 'Der Mitarbeiter kommt am Nachmittag in die Wohnungen.', l: 'F', ar: 'يأتي بين الساعة 8 و 13، أي في الصباح وحتى الظهر.' },
            { nr: 12, t: 'Was können Mieter tun, die an diesem Tag nicht zu Hause sind?', o: ['Einen neuen Termin vereinbaren.', 'Die Zahlen selbst ablesen und aufschreiben.', 'Den Schlüssel beim Hausmeister abgeben.'], l: 1, ar: '„Dann können Sie die Zahlen auch selbst ablesen. Schreiben Sie sie auf die Karte …“' }
          ] },
        { quelle: 'Stadtanzeiger', titel: 'Fahrradfahren lernen – auch als Erwachsener',
          text: 'Viele Erwachsene, die nach Deutschland gekommen sind, haben als Kind nie Fahrrad fahren gelernt. Der Verein „Rad für alle“ bietet deshalb ab April Fahrradkurse für Frauen und Männer an. Die Kurse finden samstags auf dem Parkplatz am Sportpark statt, wo es keine Autos gibt. Fahrräder und Helme sind vorhanden. Die Kurse sind kostenlos, aber man muss sich vorher anmelden, weil es nur zwölf Plätze pro Kurs gibt.',
          items: [
            { nr: 13, typ: 'rf', t: 'Die Fahrradkurse sind nur für Kinder.', l: 'F', ar: 'الدورات للكبار: „für Frauen und Männer“.' },
            { nr: 14, t: 'Was müssen die Teilnehmer mitbringen?', o: ['Ein eigenes Fahrrad.', 'Einen eigenen Helm.', 'Nichts, Fahrräder und Helme gibt es dort.'], l: 2, ar: '„Fahrräder und Helme sind vorhanden.“' }
          ] },
        { quelle: 'E-Mail an alle Mitarbeiterinnen und Mitarbeiter', titel: 'Neue Arbeitszeiten ab März',
          text: 'Liebe Kolleginnen und Kollegen,\nab dem 1. März gibt es in unserer Firma neue Arbeitszeiten. Die Frühschicht beginnt dann schon um 5:30 Uhr statt um 6 Uhr und endet um 13:30 Uhr. Die Spätschicht beginnt um 13:30 Uhr und endet um 21:30 Uhr.\nWer zum Beispiel wegen seiner Kinder Probleme mit den neuen Zeiten hat, meldet sich bitte bis zum 15. Februar bei Frau Berger in der Personalabteilung. Wir suchen dann zusammen eine Lösung.\nMit freundlichen Grüßen\nIhre Geschäftsleitung',
          items: [
            { nr: 15, typ: 'rf', t: 'Ab März beginnt die Frühschicht früher.', l: 'R', ar: 'تبدأ الساعة 5:30 بدلًا من 6.' },
            { nr: 16, t: 'Wer Probleme mit den neuen Zeiten hat, soll …', o: ['mit einem Kollegen die Schicht tauschen.', 'sich bei Frau Berger melden.', 'in die Spätschicht wechseln.'], l: 1, ar: '„meldet sich bitte bis zum 15. Februar bei Frau Berger“.' }
          ] }
      ]
    } },

    // ================================================================== LESEN 4
    l4: { aufgabe: {
      texte: [
        { quelle: 'Wohnanlage Lindenhof', titel: 'Hausordnung',
          text: '1. Ruhezeiten: Von 22 bis 6 Uhr und am Sonntag den ganzen Tag ist Ruhezeit. In dieser Zeit sollen Sie keinen Lärm machen, also zum Beispiel nicht bohren und keine laute Musik hören.\n2. Treppenhaus: Das Treppenhaus muss frei bleiben. Fahrräder, Kinderwagen und Schuhe dürfen dort nicht stehen. Für Fahrräder und Kinderwagen gibt es einen Raum im Erdgeschoss.\n3. Reinigung: Die Mieterinnen und Mieter putzen das Treppenhaus abwechselnd, jede Woche eine andere Wohnung. Den Plan finden Sie am Schwarzen Brett.\n4. Müll: Bitte trennen Sie den Müll: Papier in die blaue Tonne, Verpackungen in die gelbe Tonne, Essensreste in die braune Tonne. Glas bringen Sie bitte zu den Containern an der Ecke.\n5. Grillen: Auf den Balkonen ist Grillen mit Holzkohle nicht erlaubt. Einen Elektrogrill dürfen Sie benutzen.\n6. Waschküche: Die Waschmaschinen im Keller können Sie täglich von 7 bis 20 Uhr benutzen. Bitte tragen Sie sich vorher in die Liste an der Tür ein.',
          items: [
            { nr: 17, typ: 'rf', t: 'Am Sonntag darf man in der Wohnung nicht bohren.', l: 'R', ar: 'الفقرة 1: يوم الأحد كله وقت راحة، فلا ثقب في الجدران.' },
            { nr: 18, typ: 'rf', t: 'Auf dem Balkon darf man überhaupt nicht grillen.', l: 'F', ar: 'الفقرة 5: الفحم ممنوع، لكن الشواية الكهربائية مسموحة.' },
            { nr: 19, typ: 'rf', t: 'Wer die Waschmaschine benutzen möchte, muss sich vorher in eine Liste eintragen.', l: 'R', ar: 'الفقرة 6: „Bitte tragen Sie sich vorher in die Liste an der Tür ein.“' }
          ] }
      ]
    } },

    // ================================================================== LESEN 5
    l5: { aufgabe: {
      beispiel: { o: ['Sehr geehrte', 'Geehrte', 'Hallo'], l: 0 },
      text: 'Khaled Mansour · Am Lindener Berg 5 · 30449 Hannover\nVolkshochschule Hannover · Burgstraße 14 · 30159 Hannover\nHannover, 20. Januar 2026\nKurswechsel – Deutschkurs B1, Kursnummer 26-114\n{{0}} Damen und Herren,\nich besuche zurzeit Ihren Deutschkurs B1 am Vormittag. Der Kurs gefällt mir sehr gut, {{20}} ich muss leider wechseln. Ab dem 1. Februar habe ich eine neue Arbeitsstelle {{21}} Lagerist. Ich arbeite dann von Montag bis Freitag von 7 bis 15 Uhr und kann deshalb nicht mehr am Vormittag {{22}} Kurs kommen.\nIch möchte Sie deshalb bitten, mich in einen Abendkurs {{23}}. Gibt es noch freie Plätze in einem B1-Kurs, {{24}} um 18 Uhr beginnt?\nFür Ihre Hilfe {{25}} ich mich schon jetzt.\nMit freundlichen Grüßen\nKhaled Mansour',
      items: [
        { nr: 20, o: ['denn', 'aber', 'deshalb'], l: 1, ar: 'aber للتناقض: الدورة تعجبه، لكنه يجب أن يغيّرها.' },
        { nr: 21, o: ['wie', 'für', 'als'], l: 2, ar: '„eine Stelle als Lagerist“ = وظيفة كأمين مخزن (als + مهنة).' },
        { nr: 22, o: ['in den', 'zum', 'im'], l: 1, ar: '„zum Kurs kommen“ = يأتي إلى الدورة (zu + dem).' },
        { nr: 23, o: ['ummelden', 'umzumelden', 'umgemeldet'], l: 1, ar: 'بعد „Ich möchte Sie bitten, …“ يأتي zu + المصدر، وفي الأفعال المنفصلة تأتي zu في الوسط: umzumelden.' },
        { nr: 24, o: ['der', 'den', 'dem'], l: 0, ar: 'ضمير الوصل: der Kurs ← „ein Kurs, der um 18 Uhr beginnt“ (فاعل ← Nominativ).' },
        { nr: 25, o: ['danke', 'freue', 'bedanke'], l: 2, ar: '„sich bedanken für“ = يشكر على. ‏danken لا يأتي مع mich.' }
      ]
    } },

    // ================================================================== SCHREIBEN
    s1: { aufgabe: {
      wahl: [
        {
          buchstabe: 'A', key: 'dtz-s1-3a',
          situation: 'Sie haben im Online-Shop „ModeOnline“ eine Jacke bestellt und schon bezahlt. Nach drei Wochen ist die Jacke immer noch nicht da. Deshalb schreiben Sie an den Kundenservice.\nSchreiben Sie auch eine Anrede und einen Gruß.',
          auftrag: 'Schreiben Sie etwas über folgende Punkte:',
          punkte: ['Grund für Ihr Schreiben', 'Bestellung: Was? Wann?', 'Bezahlung', 'Was soll die Firma tun?'],
          situation_ar: 'طلبت سترة من المتجر الإلكتروني «ModeOnline» ودفعت ثمنها، لكنها لم تصل بعد ثلاثة أسابيع. اكتب إلى خدمة العملاء عن: سبب الرسالة، والطلب (ماذا؟ متى؟)، والدفع، وماذا تريد من الشركة أن تفعل.',
          placeholder: 'Sehr geehrte Damen und Herren,\n\nich schreibe Ihnen, weil …',
          muster: {
            text: 'Sehr geehrte Damen und Herren,\n\nich schreibe Ihnen, weil meine Bestellung immer noch nicht bei mir angekommen ist.\n\nAm 2. November habe ich in Ihrem Online-Shop eine schwarze Winterjacke in Größe M bestellt. Die Bestellnummer ist 58 31 207. In Ihrer E-Mail stand, dass die Jacke nach drei bis fünf Tagen bei mir ist. Jetzt warte ich schon seit drei Wochen.\n\nIch habe die Jacke sofort online bezahlt. Die 89 Euro wurden schon von meinem Konto abgebucht.\n\nBitte schicken Sie mir die Jacke so schnell wie möglich, weil ich sie im Winter dringend brauche. Wenn das nicht möglich ist, möchte ich mein Geld zurückbekommen.\n\nMit freundlichen Grüßen\nHossam Nabil',
            teile: [
              ['Anrede', 'Sehr geehrte Damen und Herren,', 'لا تعرف اسم الموظف ← التحية الرسمية.'],
              ['Grund', 'Ich schreibe Ihnen, weil …', 'بداية رسمية سهلة، والفعل في آخر الجملة بعد weil.'],
              ['Bestellung', 'Am 2. November habe ich … bestellt. · Die Bestellnummer ist …', 'التاريخ، والشيء بالتفصيل (اللون، المقاس)، ورقم الطلب.'],
              ['Bezahlung', 'Ich habe … bezahlt. · Die 89 Euro wurden … abgebucht.', 'الماضي (Perfekt)، والمبني للمجهول (Passiv Präteritum).'],
              ['Was soll die Firma tun?', 'Bitte schicken Sie mir … Wenn das nicht möglich ist, …', 'طلب واضح وبديل مع wenn.'],
              ['Schluss', 'Mit freundlichen Grüßen · Hossam Nabil', 'الختام الرسمي والاسم.']
            ]
          }
        },
        {
          buchstabe: 'B', key: 'dtz-s1-3b',
          situation: 'Sie haben im Deutschkurs die Prüfung bestanden. Am Samstag machen Sie eine kleine Feier. Schreiben Sie Ihrer Freundin Sara eine Einladung.\nSchreiben Sie auch eine Anrede und einen Gruß.',
          auftrag: 'Schreiben Sie etwas über folgende Punkte:',
          punkte: ['Grund für die Feier', 'Wann und wo?', 'Wer kommt noch?', 'Bitte um Hilfe'],
          situation_ar: 'نجحت في امتحان دورة الألمانية، وستقيم حفلة صغيرة يوم السبت. اكتب دعوة لصديقتك سارة عن: سبب الحفلة، ومتى وأين، ومن سيأتي أيضًا، وطلب مساعدة.',
          placeholder: 'Liebe Sara,\n\nich habe …',
          muster: {
            text: 'Liebe Sara,\n\nich habe eine gute Nachricht: Ich habe die Deutschprüfung bestanden und habe jetzt B1! Deshalb möchte ich am Samstag eine kleine Feier machen. Ich würde mich sehr freuen, wenn du kommst.\n\nDie Feier beginnt um 16 Uhr bei mir zu Hause in der Bergstraße 7. Wenn das Wetter schön ist, sitzen wir im Garten.\n\nIch habe auch meine Lehrerin und einige Leute aus meinem Kurs eingeladen. Insgesamt kommen ungefähr zwölf Personen.\n\nKönntest du mir vielleicht helfen? Du machst doch immer so einen leckeren Salat. Wäre es möglich, dass du einen mitbringst? Ich koche Reis und Fleisch.\n\nBitte schreib mir bis Donnerstag, ob du kommen kannst.\n\nLiebe Grüße\nNora',
            teile: [
              ['Anrede', 'Liebe Sara,', 'رسالة إلى صديقة ← أسلوب ودّي (du).'],
              ['Grund', 'Ich habe die Deutschprüfung bestanden … Deshalb …', 'الخبر بالماضي (Perfekt)، ثم النتيجة مع deshalb.'],
              ['Wann und wo?', 'um 16 Uhr bei mir zu Hause in der Bergstraße 7', 'الوقت والعنوان بدقة، وخطة مع wenn.'],
              ['Wer kommt?', 'Ich habe auch … eingeladen. · Insgesamt kommen …', 'مَن المدعوون، وكم عددهم.'],
              ['Bitte um Hilfe', 'Könntest du mir vielleicht helfen? · Wäre es möglich, dass …?', 'طلب مهذب بـ Konjunktiv II حتى مع صديقة.'],
              ['Schluss', 'Bitte schreib mir bis … · Liebe Grüße · Nora', 'طلب الرد، ثم الختام الودّي.']
            ]
          }
        }
      ]
    } },

    // ================================================================== SPRECHEN 1
    sp1: { aufgabe: {
      vorstellung: 'Guten Tag, mein Name ist Omar Hegazy. Ich bin in Assiut geboren, das ist eine Stadt in Oberägypten. Seit vier Jahren lebe ich in Deutschland, und jetzt wohne ich in Hildesheim. In Ägypten habe ich als Elektriker gearbeitet. Hier arbeite ich im Moment als Helfer in einer Elektrofirma, aber ich möchte meinen Beruf in Deutschland anerkennen lassen. Ich bin verheiratet und habe drei Kinder. Meine Frau macht auch einen Deutschkurs, und unsere Kinder gehen alle zur Schule. Ich spreche Arabisch, Deutsch und ein bisschen Englisch.',
      fragen: [
        { wer: 'Prüferin', s: 'w', t: 'Was genau machen Sie bei Ihrer Arbeit?', a: 'Ich arbeite meistens auf Baustellen. Zusammen mit einem Elektriker verlege ich Kabel in neuen Häusern und montiere Steckdosen und Lampen. Die Arbeit ist manchmal anstrengend, aber sie gefällt mir, weil ich jeden Tag etwas Neues lerne.' },
        { wer: 'Prüfer', s: 'm', t: 'Sie möchten Ihren Beruf anerkennen lassen. Was haben Sie dafür schon gemacht?', a: 'Ich habe meine Zeugnisse aus Ägypten schon übersetzen lassen. Nächste Woche habe ich einen Termin bei einer Beratungsstelle, die mir bei dem Antrag hilft. Vielleicht muss ich noch einen Kurs machen, aber das ist kein Problem für mich.' },
        { wer: 'Prüferin', s: 'w', t: 'Wie alt sind Ihre Kinder?', a: 'Meine älteste Tochter ist vierzehn und geht aufs Gymnasium. Mein Sohn ist elf, und die Kleine ist sieben. Alle drei sprechen sehr gut Deutsch, und manchmal korrigieren sie sogar meine Fehler.' }
      ]
    } },

    // ================================================================== SPRECHEN 2
    sp2: { aufgabe: {
      bild: { datei: 'pruefung/bilder/dtz-sp2-m3.jpg', alt: 'Leere Umzugskartons in einem Wohnzimmer', autor: 'MoveON moving (Wikimedia Commons)', lizenz: 'CC BY-SA 4.0' },
      situation_ar: 'انظر إلى الصورة، ثم صف ما تراه. بعد ذلك احكِ عن تجاربك مع الانتقال من سكن إلى آخر، وكيف يكون ذلك في مصر.',
      muster: 'Auf dem Foto sehe ich viele leere Umzugskartons. Sie stehen in einer langen Reihe in einem Wohnzimmer, auf einem Boden mit braunen Fliesen.\nDie Kartons sind offen und haben verschiedene Größen. Auf einigen steht etwas auf Englisch, zum Beispiel „Fragile“. Das bedeutet „zerbrechlich“. Ich glaube, dass man in diese Kartons Geschirr packt. Links vorne sieht man noch flache Kartons, die man noch nicht aufgebaut hat.\nRechts steht ein graues Sofa mit Kissen, und dahinter sieht man eine grüne Pflanze. Im Hintergrund gibt es eine Treppe, eine weiße Tür und ein weißes Kinderspielzeug.\nMenschen sieht man auf dem Foto nicht. Ich glaube, dass eine Familie mit Kindern bald umzieht, weil sie die Kartons schon vorbereitet hat. Vielleicht packt sie morgen alles ein.',
      partner: { titel: 'Partner B: Foto „Die neue Wohnung streichen“',
        text: 'Auf meinem Foto sieht man ein junges Paar in einer leeren Wohnung. Die beiden streichen gerade die Wände weiß.\nDer Mann steht auf einer Leiter, und die Frau arbeitet mit einer Farbrolle.\nIch glaube, dass sie bald in diese Wohnung einziehen.' },
      fragen: [
        { wer: 'Prüferin', s: 'w', t: 'Sind Sie schon einmal umgezogen? Wie war das?', a: 'Ja, vor zwei Jahren sind wir in eine größere Wohnung umgezogen. Freunde aus meinem Kurs haben uns geholfen, und wir haben einen Transporter gemietet. Es war sehr anstrengend, weil die neue Wohnung im vierten Stock ist und es keinen Aufzug gibt. Aber am Abend haben wir alle zusammen gegessen, das war schön.' },
        { wer: 'Prüfer', s: 'm', t: 'Wie ist das in Ihrem Heimatland? Ziehen die Menschen dort oft um?', a: 'In meinem Heimatland Ägypten ziehen die Menschen nicht so oft um wie in Deutschland. Viele Familien wohnen lange im selben Haus, und manchmal wohnen sogar mehrere Generationen zusammen. Wenn man umzieht, helfen meistens die ganze Familie und die Nachbarn.' },
        { wer: 'Prüferin', s: 'w', t: 'Was war für Sie schwierig, als Sie in Deutschland eine Wohnung gesucht haben?', a: 'Am schwierigsten war, dass es so wenige freie Wohnungen gibt. Zu jeder Besichtigung sind sehr viele Leute gekommen. Außerdem wollte jeder Vermieter viele Unterlagen sehen, zum Beispiel meinen Arbeitsvertrag und meine Gehaltsabrechnungen. Wir haben fast ein Jahr lang gesucht.' }
      ]
    } },

    // ================================================================== SPRECHEN 3
    sp3: { aufgabe: {
      situation: 'Ihre Kinder sind gute Freunde und haben beide im Mai Geburtstag. Sie und Ihre Partnerin / Ihr Partner möchten zusammen eine Geburtstagsfeier für die beiden Kinder und ihre Freunde organisieren.',
      kasten: 'Kindergeburtstag',
      punkte: ['Wann und wo?', 'Wie viele Kinder?', 'Essen und Getränke?', 'Spiele / Programm?', 'Wer macht was?'],
      situation_ar: 'طفلاك صديقان، وعيد ميلاد كل منهما في شهر مايو. أنت وشريكك تريدان أن تنظّما معًا حفلة عيد ميلاد للطفلين وأصدقائهما: متى وأين؟ كم طفلًا؟ الأكل والمشروبات؟ الألعاب والبرنامج؟ مَن يفعل ماذا؟',
      dialog: [
        { s: 'A', f: 'Einstieg', t: 'Wir organisieren also die Geburtstagsfeier für unsere Kinder. Wann wollen wir feiern? Ich schlage den Samstag zwischen den beiden Geburtstagen vor, also den 16. Mai.' },
        { s: 'B', f: 'Zustimmung + Frage', t: 'Gute Idee, dann feiern beide zusammen. Aber wo? Meine Wohnung ist zu klein für so viele Kinder.' },
        { s: 'A', f: 'Vorschlag', t: 'Wir könnten in einen Indoor-Spielplatz gehen. Dort können die Kinder klettern und toben.' },
        { s: 'B', f: 'Ablehnung + Alternative', t: 'Das finde ich nicht so gut, weil das ziemlich teuer ist. Wie wäre es mit dem Spielplatz im Stadtpark? Dort gibt es auch Tische und Bänke.' },
        { s: 'A', f: 'Bedenken', t: 'Das ist schön, aber was machen wir, wenn es regnet?' },
        { s: 'B', f: 'Vorschlag + Aufgabe', t: 'Dann können wir in den Gemeinschaftsraum in meinem Haus gehen. Ich frage den Hausmeister, ob wir ihn an diesem Tag benutzen dürfen.' },
        { s: 'A', f: 'Zustimmung + Frage', t: 'Prima, dann haben wir auch einen Plan für schlechtes Wetter. Wie viele Kinder laden wir ein?' },
        { s: 'B', f: 'Vorschlag', t: 'Ich finde, jedes Kind darf fünf Freunde einladen. Dann sind es zwölf Kinder. Das ist genug.' },
        { s: 'A', f: 'Zustimmung + Frage', t: 'Einverstanden. Und was gibt es zu essen?' },
        { s: 'B', f: 'Vorschlag + Aufgabe', t: 'Kinder essen gern Pizza und Kuchen. Ich backe einen Schokoladenkuchen. Kannst du dich um die Pizza kümmern?' },
        { s: 'A', f: 'Zustimmung + Ergänzung', t: 'Ja, ich hole zwei große Pizzen ab. Ich bringe auch Saft und Wasser mit, aber keine Limonade, weil sie so viel Zucker hat.' },
        { s: 'B', f: 'Frage', t: 'Gut. Und was machen wir mit den Kindern? Zwei Stunden ohne Programm sind zu lang.' },
        { s: 'A', f: 'Vorschlag + Aufgabe', t: 'Wir könnten Spiele machen, zum Beispiel Sackhüpfen und eine Schatzsuche im Park. Die Schatzsuche bereite ich vor.' },
        { s: 'B', f: 'Zustimmung + Aufgabe', t: 'Toll, das gefällt den Kindern bestimmt. Dann kaufe ich kleine Geschenke, die alle Kinder mit nach Hause nehmen können.' },
        { s: 'A', f: 'Zusammenfassung', t: 'Also: Wir feiern am 16. Mai auf dem Spielplatz im Stadtpark, und wenn es regnet, im Gemeinschaftsraum. Jedes Kind lädt fünf Freunde ein. Du backst den Kuchen, fragst den Hausmeister und kaufst die kleinen Geschenke. Ich hole die Pizza ab, bringe die Getränke mit und bereite die Schatzsuche vor.' },
        { s: 'B', f: 'Abschluss', t: 'Genau. Das wird bestimmt ein toller Geburtstag für die Kinder!' }
      ]
    } }
  };
})();
