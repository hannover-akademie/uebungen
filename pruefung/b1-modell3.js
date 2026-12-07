/* Prüfungstraining B1 – Modellsatz 3 (eigene Texte, Format Goethe-/ÖSD-Zertifikat B1) */
(function () {
  var M = window.HA_PRUEFUNG.modelle = window.HA_PRUEFUNG.modelle || {};
  M[3] = {
    // ---------------------------------------------------------------- LESEN
    l1: { aufgabe: {
      blog: { kopf: 'HanasWelt.de', unter: 'Eine Ägypterin in Leipzig – Ausbildung, Alltag und mehr', datum: 'Mittwoch, den 12. Februar',
        text: 'Hallo ihr Lieben,\nheute möchte ich euch von meinem Praktikum im Krankenhaus erzählen. Ich möchte nämlich Pflegefachfrau werden, und vor der Ausbildung muss man bei uns sechs Wochen Praktikum machen. Ich war auf einer Station für ältere Patienten.\nAm ersten Tag war ich sehr nervös. Ich hatte Angst, dass ich die Patienten nicht verstehe, weil viele von ihnen einen starken sächsischen Dialekt sprechen. Und tatsächlich: Am Anfang habe ich fast nichts verstanden! Meine Kollegin Birgit hat mir dann jeden Tag ein paar typische Wörter erklärt. Nach zwei Wochen war es schon viel besser.\nMeine Arbeit war anstrengender, als ich gedacht hatte. Ich musste schon um sechs Uhr anfangen, und wir waren fast die ganze Zeit auf den Beinen. Medikamente durfte ich als Praktikantin natürlich nicht verteilen, aber ich habe den Patienten beim Essen und beim Waschen geholfen.\nBesonders gern denke ich an Frau Krause. Sie ist 89 Jahre alt und war früher Lehrerin. Jeden Nachmittag hat sie mit mir zehn Minuten Deutsch geübt und meine Aussprache korrigiert. Am letzten Tag hat sie mir sogar ein Buch geschenkt.\nJetzt weiß ich: Dieser Beruf ist anstrengend, aber genau das Richtige für mich. Im September beginne ich mit der Ausbildung!\n\nBis bald,\neure Hana' },
      beispiel: { nr: 0, t: 'Hana möchte in der Pflege arbeiten.', l: 'R' },
      items: [
        { nr: 1, t: 'Hana hat das Praktikum freiwillig gemacht.', l: 'F', beleg: 'vor der Ausbildung muss man bei uns sechs Wochen Praktikum machen', ar: '„muss man“: التدريب إلزامي قبل التأهيل المهني.' },
        { nr: 2, t: 'Hana hatte Angst, die Patienten nicht zu verstehen.', l: 'R', beleg: 'Ich hatte Angst, dass ich die Patienten nicht verstehe', ar: 'المعنى نفسه بصيغة أخرى: zu + Infinitiv بدل dass.' },
        { nr: 3, t: 'Nach zwei Wochen konnte Hana die Patienten besser verstehen.', l: 'R', beleg: 'Nach zwei Wochen war es schon viel besser.', ar: 'بعد أسبوعين صار الأمر أفضل بكثير.' },
        { nr: 4, t: 'Die Arbeit war leichter, als Hana erwartet hatte.', l: 'F', beleg: 'Meine Arbeit war anstrengender, als ich gedacht hatte.', ar: 'العكس: كان العمل أكثر إرهاقًا مما توقعت.' },
        { nr: 5, t: 'Hana hat den Patienten ihre Medikamente gegeben.', l: 'F', beleg: 'Medikamente durfte ich als Praktikantin natürlich nicht verteilen', ar: 'لم يكن مسموحًا لها بتوزيع الأدوية.' },
        { nr: 6, t: 'Frau Krause hat Hana beim Deutschlernen geholfen.', l: 'R', beleg: 'Jeden Nachmittag hat sie mit mir zehn Minuten Deutsch geübt', ar: 'تدرّبت معها يوميًّا وصحّحت نطقها.' }
      ]
    } },
    l2: { aufgabe: {
      texte: [
        { titel: 'Bücher zum Mitnehmen', unter: 'In Münster stehen alte Telefonzellen voller Bücher.', quelle: 'aus einer deutschen Zeitung',
          text: 'Früher hat man hier telefoniert, heute kann man hier lesen: In Münster gibt es inzwischen sieben alte Telefonzellen, die als öffentliche Bücherschränke dienen. Das Prinzip ist einfach: Jeder darf Bücher herausnehmen und behalten oder eigene Bücher hineinstellen. Eine Anmeldung oder einen Ausweis braucht man nicht.\nDie Idee stammt von einer Gruppe von Studierenden, die vor vier Jahren die erste Telefonzelle für einen Euro gekauft haben. Die Stadt bezahlt den Strom für die Lampen, damit man auch abends etwas sieht. Um jede Zelle kümmern sich Paten aus der Nachbarschaft. Sie schauen jede Woche nach, ob alles in Ordnung ist, und nehmen kaputte Bücher und Werbung heraus.\n„Am beliebtesten sind Kinderbücher und Romane“, sagt Patin Elke Hoffmann. „Kochbücher und alte Lexika bleiben dagegen oft monatelang stehen.“ Nur selten gibt es Probleme: Einmal hat jemand fast alle Bücher auf einmal mitgenommen, um sie im Internet zu verkaufen. Seitdem hängt in jeder Zelle ein Schild mit der Bitte, höchstens drei Bücher pro Tag zu nehmen.',
          beispiel: { nr: 0, t: 'Die Bücherschränke in Münster …', o: ['waren früher Telefonzellen.', 'gibt es seit zehn Jahren.', 'stehen nur in der Altstadt.'], l: 0 },
          items: [
            { nr: 7, t: 'In diesem Text geht es um …', o: ['ein neues Angebot einer Telefonfirma.', 'Orte, an denen man kostenlos Bücher tauschen kann.', 'eine Bibliothek für Studierende.'], l: 1, ar: 'النص عن خزائن كتب عامة يأخذ منها الناس ويضعون فيها كتبًا مجانًا.' },
            { nr: 8, t: 'Die Stadt Münster …', o: ['hat die Telefonzellen gekauft.', 'bezahlt die Bücher.', 'zahlt für das Licht in den Zellen.'], l: 2, ar: '„Die Stadt bezahlt den Strom für die Lampen“. الطلاب هم من اشتروا الكابينة.' },
            { nr: 9, t: 'Nach einem Problem gibt es jetzt die Bitte, …', o: ['nicht mehr als drei Bücher pro Tag mitzunehmen.', 'keine Kochbücher mehr hineinzustellen.', 'Bücher nur am Wochenende zu holen.'], l: 0, ar: '„höchstens drei Bücher pro Tag“.' }
          ] },
        { titel: 'Kurz schlafen, besser arbeiten', unter: 'Eine Firma in Stuttgart erlaubt ihren Mitarbeitern den Mittagsschlaf.', quelle: 'aus einem Wirtschaftsmagazin',
          text: 'Wer bei der Softwarefirma Neotec in Stuttgart nach dem Mittagessen müde wird, muss nicht mehr literweise Kaffee trinken. Seit einem halben Jahr gibt es in der Firma einen Ruheraum mit vier bequemen Liegen. Dort dürfen alle 120 Mitarbeiterinnen und Mitarbeiter bis zu zwanzig Minuten schlafen – während der Arbeitszeit.\nDie Idee kam von Personalchefin Martina Krüger. Sie hatte gelesen, dass ein kurzer Schlaf am Mittag die Konzentration verbessert. „Am Anfang haben viele Kollegen gelacht“, erzählt sie. „Viele hatten auch Angst, dass der Chef sie für faul hält.“ Deshalb hat der Geschäftsführer den Raum in der ersten Woche selbst ausprobiert.\nHeute ist der Ruheraum fast immer besetzt. Wer ihn benutzen möchte, muss sich deshalb vorher in einen Online-Kalender eintragen. Länger als zwanzig Minuten sollte man nicht schlafen, sonst ist man danach noch müder. Die Firma ist mit dem Ergebnis zufrieden: Die Mitarbeiter machen weniger Fehler und sind seltener krank.',
          items: [
            { nr: 10, t: 'In diesem Text geht es um …', o: ['eine Firma, in der man während der Arbeit schlafen darf.', 'ein neues Café für Mitarbeiter.', 'Probleme mit zu viel Kaffee.'], l: 0, ar: 'غرفة راحة للنوم القصير أثناء العمل. القهوة مذكورة في الجملة الأولى فقط.' },
            { nr: 11, t: 'Der Geschäftsführer …', o: ['hatte die Idee für den Ruheraum.', 'hat den Raum selbst getestet.', 'war gegen den Mittagsschlaf.'], l: 1, ar: '„hat … den Raum in der ersten Woche selbst ausprobiert“. الفكرة من مديرة شؤون الموظفين.' },
            { nr: 12, t: 'Wer den Ruheraum benutzen möchte, …', o: ['darf höchstens eine Stunde bleiben.', 'muss vorher den Chef fragen.', 'muss sich vorher online eintragen.'], l: 2, ar: '„muss sich … vorher in einen Online-Kalender eintragen“. والحد 20 دقيقة.' }
          ] }
      ]
    } },
    l3: { aufgabe: {
      kontext: 'Einige Freunde von Ihnen suchen Angebote und Dienstleistungen in ihrer Stadt.',
      beispiel: { nr: 0, t: 'Nora möchte in einem Studio nur für Frauen trainieren.', l: 'j' },
      items: [
        { nr: 13, t: 'Ali hat seinen Schlüssel in der Wohnung vergessen. Es ist Sonntagabend.', l: 'a', ar: 'a: Schlüsseldienst … rund um die Uhr, auch an Sonn- und Feiertagen.' },
        { nr: 14, t: 'Markus braucht für seinen Führerschein einen Erste-Hilfe-Kurs.', l: 'd', ar: 'd: Erste-Hilfe-Kurs … mit Bescheinigung für den Führerschein.' },
        { nr: 15, t: 'Sophie möchte ihr Wohnzimmer in einer neuen Farbe haben, hat aber keine Zeit, es selbst zu machen.', l: 'b', ar: 'b: Malerbetrieb … Wir streichen Ihre Wohnung.' },
        { nr: 16, t: 'Jana möchte lernen, wie man eine zu lange Hose kürzer macht.', l: 'e', ar: 'e: Nähkurs … Kleidung selbst nähen und ändern.' },
        { nr: 17, t: 'Familie Haddad zieht aus und muss die alte Wohnung sauber übergeben.', l: 'h', ar: 'h: Endreinigung bei Auszug.' },
        { nr: 18, t: 'Tim möchte Arabisch lernen, aber dafür kein Geld ausgeben.', l: 'i', ar: 'i: Sprachtandem – Deutsch gegen Arabisch, ohne Kosten.' },
        { nr: 19, t: 'Frau Berger sucht einen Schwimmkurs für ihre Tochter.', l: '0', ar: 'لا يوجد إعلان عن السباحة (c جمباز للأطفال وليس سباحة) ← 0.' }
      ],
      anzeigen: [
        { b: 'a', titel: 'Schlüsseldienst Schnell', text: 'Tür zu, Schlüssel drinnen? Wir kommen rund um die Uhr – auch an Sonn- und Feiertagen. Faire Festpreise!\nTel. 0341 / 12 12 12' },
        { b: 'b', titel: 'Malerbetrieb Farbenfroh', text: 'Wir streichen Ihre Wohnung schnell, sauber und günstig. Kostenloser Kostenvoranschlag bei Ihnen zu Hause.' },
        { b: 'c', titel: 'TSV Nord – Kinderturnen', text: 'Für Kinder von 3 bis 6 Jahren: Spiel und Bewegung jeden Mittwoch um 16 Uhr in der Turnhalle Nord.' },
        { b: 'd', titel: 'Deutsches Rotes Kreuz', text: 'Erste-Hilfe-Kurs für den Führerschein: Samstag, 9 bis 17 Uhr. 40 Euro, mit Bescheinigung.\nAnmeldung online.' },
        { b: 'e', titel: 'Nähkurs für Anfängerinnen', text: 'Lernen Sie, Kleidung selbst zu nähen und zu ändern! Donnerstags 19 Uhr im Stadtteilzentrum. Nähmaschinen sind vorhanden.' },
        { b: 'f', titel: 'Hundeschule Pfote', text: 'Erziehungskurse für junge Hunde und ihre Besitzer – samstags auf unserem Hundeplatz am Stadtrand.' },
        { b: 'g', titel: 'Gemeinschaftsgarten Grünfläche', text: 'Wir suchen Menschen, die mit uns Gemüse anbauen möchten. Jeder bekommt ein eigenes Beet. Werkzeug ist vorhanden, kostenlos.' },
        { b: 'h', titel: 'Glanz & Co.', text: 'Professionelle Wohnungsreinigung bei Auszug – mit Garantie, dass Ihr Vermieter zufrieden ist. Auch am Wochenende.' },
        { b: 'i', titel: 'Sprachtandem', text: 'Deutscher Student (24) sucht Tandempartner: Ich helfe dir mit Deutsch, du hilfst mir mit Arabisch. Natürlich ohne Kosten!\ntandem.leipzig@mail.de' },
        { b: 'j', titel: 'Fitnessstudio Frauenpower', text: 'Training nur für Frauen – mit Kinderbetreuung während Ihres Trainings. Probetraining kostenlos!' }
      ]
    } },
    l4: { aufgabe: {
      anweisung: 'Lesen Sie die Texte 20 bis 26. Wählen Sie: Ist die Person dafür, dass Geschäfte auch am Sonntag öffnen?',
      kontext: 'In einer Zeitschrift lesen Sie Kommentare zu einem Artikel über offene Geschäfte am Sonntag.',
      ueberschrift: 'LESERBRIEFE',
      beispiel: { nr: 0, name: 'Jens, 31, Hamburg', l: 'J', t: 'Ich arbeite von Montag bis Samstag lange, und wenn ich abends nach Hause komme, haben die meisten Geschäfte schon zu. Am Sonntag hätte ich endlich Zeit, in Ruhe einzukaufen. Ich verstehe nicht, warum das bei uns nicht erlaubt ist.' },
      items: [
        { nr: 20, name: 'Renate, 54, Augsburg', l: 'N', t: 'Ich bin Verkäuferin und arbeite schon jeden Samstag. Der Sonntag ist der einzige Tag, an dem meine ganze Familie zusammen ist. Wenn die Geschäfte auch sonntags öffnen, ist auch dieser Tag weg.', ar: 'يوم الأحد هو اليوم الوحيد لعائلتها ← ضد.' },
        { nr: 21, name: 'Omar, 27, Frankfurt', l: 'J', t: 'In vielen Ländern sind die Geschäfte am Sonntag offen, und niemand hat ein Problem damit. Das schafft neue Arbeitsplätze, zum Beispiel für Studierende, die am Wochenende Geld verdienen möchten. Ich finde, Deutschland sollte endlich moderner werden.', ar: 'وظائف جديدة، وعلى ألمانيا أن تصبح «أكثر حداثة» ← مع.' },
        { nr: 22, name: 'Ursula, 66, Innsbruck', l: 'N', t: 'Der Sonntag ist für mich ein Tag der Ruhe. Man geht spazieren, besucht Freunde oder liest ein Buch. Brauchen wir wirklich sieben Tage in der Woche zum Einkaufen? Ich glaube nicht.', ar: 'سؤال بلاغي ثم „Ich glaube nicht.“ ← ضد.' },
        { nr: 23, name: 'Felix, 40, Basel', l: 'N', t: 'Ich gehe zwar gern einkaufen, und manchmal ärgere ich mich am Sonntag, wenn mir etwas fehlt. Aber dann gehe ich eben zur Tankstelle oder zum Bahnhof. Normale Geschäfte müssen am Sonntag nicht geöffnet sein.', ar: 'فخ: يحب التسوق، لكن „Normale Geschäfte müssen … nicht geöffnet sein“ ← ضد.' },
        { nr: 24, name: 'Dilara, 35, Köln', l: 'J', t: 'Ich bin alleinerziehend und arbeite Vollzeit. Unter der Woche habe ich kaum Zeit, und samstags sind die Läden total voll. Für Menschen wie mich wäre ein offener Sonntag eine große Hilfe.', ar: '„eine große Hilfe“ ← مع.' },
        { nr: 25, name: 'Stefan, 49, Dresden', l: 'J', t: 'Ich weiß, dass viele Verkäuferinnen und Verkäufer dagegen sind, und das verstehe ich gut. Wenn sie für die Sonntagsarbeit aber mehr Geld und dafür einen anderen freien Tag bekommen, sehe ich kein Problem. Ich bin deshalb für die Öffnung.', ar: 'فخ: يذكر رأي المعارضين أولًا، ثم „Ich bin deshalb für die Öffnung.“ ← مع.' },
        { nr: 26, name: 'Miriam, 23, Wien', l: 'N', t: 'Ich habe als Studentin in einem Supermarkt gearbeitet, auch an Sonntagen vor Weihnachten. Die Kunden waren gestresst und wir Mitarbeiter auch. Ein Tag pro Woche ohne Einkaufen tut allen gut.', ar: '„Ein Tag pro Woche ohne Einkaufen tut allen gut.“ ← ضد.' }
      ]
    } },
    l5: { aufgabe: {
      kontext: 'Sie möchten einen Kurs an der Volkshochschule besuchen und lesen die Teilnahmebedingungen.',
      ueberschrift: 'TEILNAHMEBEDINGUNGEN',
      abschnitte: [
        ['Anmeldung', 'Sie können sich online, telefonisch oder persönlich in unserer Geschäftsstelle anmelden. Die Anmeldung ist verbindlich. Sie erhalten eine Bestätigung per E-Mail. Ohne diese Bestätigung ist kein Platz für Sie reserviert.'],
        ['Kursgebühren', 'Die Gebühr muss spätestens eine Woche vor Kursbeginn bezahlt werden, am einfachsten per Lastschrift. Schülerinnen und Schüler, Studierende und Arbeitslose erhalten 30 Prozent Ermäßigung, wenn sie einen Nachweis vorlegen.'],
        ['Abmeldung', 'Eine kostenlose Abmeldung ist bis zehn Tage vor Kursbeginn möglich. Danach müssen Sie die volle Gebühr zahlen, außer Sie finden selbst eine Ersatzperson für Ihren Platz.'],
        ['Kursausfall', 'Wenn sich weniger als acht Personen anmelden, kann der Kurs nicht stattfinden. In diesem Fall bekommen Sie die Gebühr vollständig zurück. Fällt eine einzelne Stunde wegen Krankheit der Kursleitung aus, wird sie nachgeholt.'],
        ['Bescheinigung', 'Wenn Sie mindestens 80 Prozent der Stunden besucht haben, können Sie am Ende des Kurses eine Teilnahmebescheinigung bekommen. Bitte fragen Sie Ihre Kursleitung danach.']
      ],
      items: [
        { nr: 27, t: 'Einen Platz im Kurs hat man sicher, …', o: ['wenn man sich telefonisch angemeldet hat.', 'wenn man eine Bestätigung bekommen hat.', 'wenn man die Gebühr bar bezahlt hat.'], l: 1, ar: '„Ohne diese Bestätigung ist kein Platz für Sie reserviert.“' },
        { nr: 28, t: 'Eine Ermäßigung bekommen …', o: ['alle, die online bezahlen.', 'nur Schülerinnen und Schüler.', 'Studierende mit Nachweis.'], l: 2, ar: 'الخصم للتلاميذ والطلاب والعاطلين عن العمل، بشرط تقديم إثبات.' },
        { nr: 29, t: 'Wer sich fünf Tage vor Kursbeginn abmeldet, …', o: ['muss nichts bezahlen.', 'muss die ganze Gebühr bezahlen, wenn niemand den Platz übernimmt.', 'bekommt die Hälfte der Gebühr zurück.'], l: 1, ar: 'الإلغاء المجاني حتى 10 أيام قبل البداية فقط، وبعدها الرسوم كاملة إلا إذا وجد بديلًا.' },
        { nr: 30, t: 'Wenn der Kurs wegen zu weniger Teilnehmer ausfällt, …', o: ['bekommt man das ganze Geld zurück.', 'wird er später nachgeholt.', 'bekommt man einen Gutschein.'], l: 0, ar: '„bekommen Sie die Gebühr vollständig zurück“. التعويض (nachholen) للحصة الواحدة الملغاة فقط.' }
      ]
    } },

    // ---------------------------------------------------------------- HÖREN
    h1: { aufgabe: {
      texte: [
        { titel: 'Text 1', lines: [{ s: 'w2', a: 'at', r: 1.0, t: 'Sehr geehrte Fahrgäste, wegen einer Baustelle in der Mariahilfer Straße fährt diese Linie heute nicht zum Westbahnhof. Fahrgäste zum Westbahnhof steigen bitte an der nächsten Haltestelle, Neubaugasse, aus und nehmen die U-Bahn-Linie drei. Die Umleitung gilt bis Freitag. Wir danken für Ihr Verständnis.' }],
          items: [
            { nr: 1, typ: 'rf', t: 'Der Bus fährt heute wie immer zum Westbahnhof.', l: 'F', ar: 'بسبب أعمال البناء لا يذهب الخط اليوم إلى المحطة الغربية.' },
            { nr: 2, typ: 'abc', t: 'Fahrgäste zum Westbahnhof sollen …', o: ['an der Neubaugasse aussteigen.', 'bis Freitag warten.', 'ein Taxi nehmen.'], l: 0, ar: '„an der nächsten Haltestelle, Neubaugasse, aus[steigen]“ ثم المترو رقم 3.' }
          ] },
        { titel: 'Text 2', lines: [{ s: 'm', r: 1.1, t: 'Hey Lina, hier ist Daniel. Du, wegen heute Abend: Der Film fängt nicht um acht an, sondern schon um Viertel vor acht. Lass uns deshalb schon um halb acht vor dem Kino treffen, nicht im Café. Die Karten habe ich schon online gekauft, du musst also nichts mitbringen. Bis später!' }],
          items: [
            { nr: 3, typ: 'rf', t: 'Lina und Daniel treffen sich im Café.', l: 'F', ar: '„vor dem Kino …, nicht im Café“.' },
            { nr: 4, typ: 'abc', t: 'Der Film beginnt um …', o: ['19:30 Uhr.', '19:45 Uhr.', '20:00 Uhr.'], l: 1, ar: '„Viertel vor acht“ = 19:45. والساعة 19:30 موعد اللقاء.' }
          ] },
        { titel: 'Text 3', lines: [{ s: 'w', r: 1.05, t: 'Und hier unser Tipp fürs Wochenende: Am Samstag und Sonntag findet auf dem Marktplatz wieder das große Stadtfest statt. Es gibt Musik, Essen aus vielen Ländern und ein Programm für Kinder. Der Eintritt ist frei. Wichtig: Weil die Innenstadt für Autos gesperrt ist, sollten Sie mit dem Bus kommen. Die Busse fahren am Wochenende bis ein Uhr nachts.' }],
          items: [
            { nr: 5, typ: 'rf', t: 'Für das Stadtfest muss man Eintritt bezahlen.', l: 'F', ar: '„Der Eintritt ist frei.“' },
            { nr: 6, typ: 'abc', t: 'Die Besucher sollen …', o: ['mit dem Auto kommen.', 'den Bus nehmen.', 'vor ein Uhr nach Hause gehen.'], l: 1, ar: '„sollten Sie mit dem Bus kommen“. الساعة الواحدة هي آخر حافلة فقط.' }
          ] },
        { titel: 'Text 4', lines: [{ s: 'm2', r: 1.0, t: 'Guten Tag, Frau Ahmadi, hier ist die Autowerkstatt Becker. Ihr Auto ist fertig. Wir haben die Bremsen repariert und auch gleich das Öl gewechselt. Die Rechnung ist etwas höher als besprochen, nämlich dreihundertvierzig Euro, weil wir noch ein Licht erneuern mussten. Sie können das Auto heute bis achtzehn Uhr oder morgen ab acht Uhr abholen.' }],
          items: [
            { nr: 7, typ: 'rf', t: 'Die Reparatur kostet mehr als geplant.', l: 'R', ar: '„etwas höher als besprochen“.' },
            { nr: 8, typ: 'abc', t: 'Frau Ahmadi kann das Auto abholen: …', o: ['heute bis 18 Uhr.', 'nur morgen.', 'heute ab 8 Uhr.'], l: 0, ar: '„heute bis achtzehn Uhr oder morgen ab acht Uhr“.' }
          ] },
        { titel: 'Text 5', lines: [{ s: 'w', r: 1.0, t: 'Liebe Badegäste, bitte beachten Sie: Wegen eines Schwimmwettbewerbs ist das Sportbecken heute ab fünfzehn Uhr geschlossen. Das Nichtschwimmerbecken und die Sauna sind wie immer geöffnet. Morgen ist das ganze Hallenbad wegen Reinigungsarbeiten geschlossen. Ab Donnerstag sind wir wieder zu den normalen Zeiten für Sie da.' }],
          items: [
            { nr: 9, typ: 'rf', t: 'Die Sauna ist heute geöffnet.', l: 'R', ar: '„Das Nichtschwimmerbecken und die Sauna sind wie immer geöffnet.“' },
            { nr: 10, typ: 'abc', t: 'Morgen …', o: ['ist nur das Sportbecken geöffnet.', 'ist das Hallenbad geschlossen.', 'gibt es einen Wettbewerb.'], l: 1, ar: '„Morgen ist das ganze Hallenbad … geschlossen.“ المسابقة اليوم.' }
          ] }
      ]
    } },
    h2: { aufgabe: {
      kontext: 'Sie sind auf einem Informationsabend für Eltern in einem Kindergarten.',
      texte: [
        { titel: 'Elternabend', max: 1, lines: [{ s: 'w', r: 1.02, t: 'Liebe Eltern, herzlich willkommen in der Kita Sonnenblume! Ich bin Sabine Hartmann, die Leiterin, und ich möchte Ihnen heute kurz erklären, wie ein Tag bei uns aussieht. Wir öffnen morgens um sieben Uhr. Bitte bringen Sie Ihr Kind bis spätestens neun Uhr, denn um neun beginnt unser Morgenkreis, und dann möchten wir nicht mehr gestört werden. Das Frühstück bringen die Kinder von zu Hause mit. Das Mittagessen kochen wir dagegen selbst, in unserer eigenen Küche. Wenn Ihr Kind kein Schweinefleisch isst oder eine Allergie hat, sagen Sie es bitte unserer Köchin, Frau Demir. Nach dem Essen schlafen die kleinen Kinder, die großen dürfen leise spielen. Bei fast jedem Wetter gehen wir am Nachmittag nach draußen. Geben Sie Ihrem Kind deshalb bitte immer Regenkleidung und Gummistiefel mit. Abholen können Sie Ihr Kind bis siebzehn Uhr, freitags bis fünfzehn Uhr. Und noch etwas: Wenn eine andere Person Ihr Kind abholt, zum Beispiel die Oma, brauchen wir vorher eine schriftliche Erlaubnis von Ihnen. Haben Sie Fragen? Dann können wir jetzt gern darüber sprechen.' }],
          items: [
            { nr: 11, typ: 'abc', t: 'Die Eltern sollen ihr Kind …', o: ['um 7 Uhr bringen.', 'bis 9 Uhr bringen.', 'nach dem Frühstück bringen.'], l: 1, ar: '„bis spätestens neun Uhr“. الساعة 7 موعد الفتح فقط.' },
            { nr: 12, typ: 'abc', t: 'Das Mittagessen …', o: ['bringen die Kinder mit.', 'wird in der Kita gekocht.', 'kommt von einer Firma.'], l: 1, ar: '„kochen wir … selbst, in unserer eigenen Küche“. الفطور هو الذي يُحضَر من البيت.' },
            { nr: 13, typ: 'abc', t: 'Frau Demir …', o: ['ist für das Essen zuständig.', 'leitet die Kita.', 'kümmert sich um die kleinen Kinder.'], l: 0, ar: '„unserer Köchin, Frau Demir“. المديرة هي سابينه هارتمان.' },
            { nr: 14, typ: 'abc', t: 'Die Kinder brauchen immer …', o: ['Hausschuhe.', 'ein Frühstück und ein Mittagessen.', 'Kleidung für Regenwetter.'], l: 2, ar: '„immer Regenkleidung und Gummistiefel“.' },
            { nr: 15, typ: 'abc', t: 'Wenn die Oma das Kind abholt, …', o: ['muss sie vorher anrufen.', 'brauchen die Erzieherinnen eine schriftliche Erlaubnis.', 'muss das bis 15 Uhr passieren.'], l: 1, ar: '„brauchen wir vorher eine schriftliche Erlaubnis“.' }
          ] }
      ]
    } },
    h3: { aufgabe: {
      kontext: 'Sie sind im Treppenhaus und hören, wie sich zwei Nachbarn unterhalten.',
      texte: [
        { titel: 'Gespräch', max: 1, lines: [
          { s: 'm2', n: 'Herr Peters', r: 0.95, t: 'Guten Morgen, Frau Saleh! Na, schon so früh unterwegs?' },
          { s: 'w', n: 'Frau Saleh', t: 'Guten Morgen, Herr Peters! Ja, ich muss heute um acht bei der Arbeit sein. Sagen Sie, haben Sie den Zettel an der Haustür gesehen?' },
          { s: 'm2', n: 'Herr Peters', r: 0.95, t: 'Den vom Hausfest? Ja, habe ich. Das ist doch eine schöne Idee. So lernt man endlich mal alle Nachbarn kennen.' },
          { s: 'w', n: 'Frau Saleh', t: 'Finde ich auch. Ich wohne jetzt schon zwei Jahre hier und kenne nur Sie und die Familie im Erdgeschoss.' },
          { s: 'm2', n: 'Herr Peters', r: 0.95, t: 'Das Fest ist am Samstag, dem zwanzigsten, im Hof. Jeder soll etwas zu essen mitbringen. Was bringen Sie denn mit?' },
          { s: 'w', n: 'Frau Saleh', t: 'Ich mache wahrscheinlich gefüllte Weinblätter, nach einem Rezept von meiner Mutter. Die schmecken eigentlich allen.' },
          { s: 'm2', n: 'Herr Peters', r: 0.95, t: 'Oh, die habe ich noch nie gegessen. Ich bringe meinen berühmten Kartoffelsalat mit.' },
          { s: 'w', n: 'Frau Saleh', t: 'Wunderbar! Und wer kümmert sich um die Tische und Bänke?' },
          { s: 'm2', n: 'Herr Peters', r: 0.95, t: 'Herr Wagner aus dem dritten Stock leiht uns die Bänke von seinem Fußballverein. Aber er braucht noch jemanden, der sie mit ihm abholt.' },
          { s: 'w', n: 'Frau Saleh', t: 'Mein Mann hilft bestimmt gern. Er hat am Samstag frei. Ich sage ihm Bescheid.' },
          { s: 'm2', n: 'Herr Peters', r: 0.95, t: 'Sehr gut. Ach, und wissen Sie was? Wir sollten auch die neue Familie aus dem ersten Stock einladen. Die sind erst letzte Woche eingezogen.' },
          { s: 'w', n: 'Frau Saleh', t: 'Ja, natürlich. Ich klingle heute Abend bei ihnen, dann können sie gleich mitplanen. Oh, mein Bus! Ich muss los. Einen schönen Tag noch, Herr Peters!' },
          { s: 'm2', n: 'Herr Peters', r: 0.95, t: 'Ihnen auch, Frau Saleh!' }
        ],
          items: [
            { nr: 16, typ: 'rf', t: 'Frau Saleh kennt fast alle Nachbarn im Haus.', l: 'F', ar: 'تعرف السيد بيترز والأسرة في الطابق الأرضي فقط.' },
            { nr: 17, typ: 'rf', t: 'Das Hausfest findet im Hof statt.', l: 'R', ar: '„am Samstag … im Hof“.' },
            { nr: 18, typ: 'rf', t: 'Herr Peters hat schon einmal gefüllte Weinblätter gegessen.', l: 'F', ar: '„die habe ich noch nie gegessen“.' },
            { nr: 19, typ: 'rf', t: 'Herr Wagner bringt Bänke von seinem Sportverein.', l: 'R', ar: 'نادي كرة القدم = نادٍ رياضي (Sportverein).' },
            { nr: 20, typ: 'rf', t: 'Frau Saleh hat am Samstag frei.', l: 'F', ar: 'زوجها هو الذي عنده إجازة يوم السبت: „Er hat am Samstag frei.“' },
            { nr: 21, typ: 'rf', t: 'Die neue Familie wohnt schon lange im Haus.', l: 'F', ar: '„erst letzte Woche eingezogen“.' },
            { nr: 22, typ: 'rf', t: 'Frau Saleh will heute noch mit der neuen Familie sprechen.', l: 'R', ar: '„Ich klingle heute Abend bei ihnen“.' }
          ] }
      ]
    } },
    h4: { aufgabe: {
      kontext: 'Die Moderatorin der Radiosendung „Thema am Abend“ diskutiert mit Jan Köhler, Koch und Restaurantbesitzer aus Berlin, und Andrea Brunner, Leiterin eines Supermarkts in Linz, über das Thema „Lebensmittel retten“.',
      personen: ['Moderatorin', 'Jan Köhler', 'Andrea Brunner'],
      beispiel: { nr: 0, t: 'Viele Lebensmittel werden in privaten Haushalten weggeworfen.', l: 0 },
      texte: [
        { titel: 'Diskussion', max: 2, lines: [
          { s: 'w', n: 'Moderatorin', t: 'Guten Abend, liebe Hörerinnen und Hörer. In Deutschland landen jedes Jahr Millionen Tonnen Lebensmittel im Müll – ein großer Teil davon in privaten Haushalten. Darüber spreche ich heute mit Jan Köhler, Koch und Besitzer eines Restaurants in Berlin, und mit Andrea Brunner, sie leitet einen Supermarkt in Linz. Herr Köhler, wie ist das in Ihrem Restaurant?' },
          { s: 'm', n: 'Jan Köhler', r: 1.05, t: 'Wir planen sehr genau, wie viel wir einkaufen. Und was am Abend übrig bleibt, verkaufen wir über eine App günstiger. Die Leute holen das Essen kurz vor Ladenschluss ab. So werfen wir fast nichts mehr weg.' },
          { s: 'w', n: 'Moderatorin', t: 'Frau Brunner, Supermärkte werden oft kritisiert, weil sie viel wegwerfen.' },
          { s: 'w2', a: 'at', n: 'Andrea Brunner', r: 0.95, t: 'Ja, und die Kritik ist zum Teil berechtigt. Aber man muss auch sehen, dass die Kunden immer volle Regale erwarten, auch abends um acht. Wenn das Brot um sieben Uhr ausverkauft ist, beschweren sich viele.' },
          { s: 'm', n: 'Jan Köhler', r: 1.05, t: 'Genau da müssen wir umdenken. Ich finde, ein leeres Regal am Abend ist kein Problem, sondern ein gutes Zeichen.' },
          { s: 'w', n: 'Moderatorin', t: 'Viele Hörer haben uns geschrieben, dass sie beim Mindesthaltbarkeitsdatum unsicher sind. Muss man einen Joghurt wegwerfen, wenn das Datum vorbei ist?' },
          { s: 'w2', a: 'at', n: 'Andrea Brunner', r: 0.95, t: 'Nein, auf keinen Fall. Das Datum sagt nur, bis wann das Produkt sicher gut ist. Oft kann man es noch Tage oder Wochen später essen. Man sollte einfach schauen, riechen und probieren.' },
          { s: 'm', n: 'Jan Köhler', r: 1.05, t: 'Bei Fleisch und Fisch wäre ich aber vorsichtig. Da gibt es ein Verbrauchsdatum, und das sollte man ernst nehmen.' },
          { s: 'w', n: 'Moderatorin', t: 'Was machen Sie in Ihrem Supermarkt mit Produkten, die Sie nicht mehr verkaufen können?' },
          { s: 'w2', a: 'at', n: 'Andrea Brunner', r: 0.95, t: 'Wir geben sie jeden Tag an die Tafel. Das ist eine Organisation, die Lebensmittel an Menschen mit wenig Geld verteilt. Leider dürfen wir aus rechtlichen Gründen nicht alles weitergeben.' },
          { s: 'm', n: 'Jan Köhler', r: 1.05, t: 'Da sollte die Politik die Regeln ändern. In Frankreich zum Beispiel müssen große Supermärkte Lebensmittel spenden.' },
          { s: 'w', n: 'Moderatorin', t: 'Ein interessanter Gedanke. Vielen Dank Ihnen beiden!' }
        ],
          items: [
            { nr: 23, typ: 'wer', t: 'Übrig gebliebenes Essen wird abends billiger verkauft.', l: 1, ar: 'كولر: „verkaufen wir über eine App günstiger“.' },
            { nr: 24, typ: 'wer', t: 'Kunden möchten auch spät am Abend noch alles kaufen können.', l: 2, ar: 'برونر: „die Kunden … erwarten volle Regale, auch abends um acht“.' },
            { nr: 25, typ: 'wer', t: 'Ein leeres Regal am Abend ist etwas Positives.', l: 1, ar: 'كولر: „kein Problem, sondern ein gutes Zeichen“.' },
            { nr: 26, typ: 'wer', t: 'Viele Menschen wissen nicht genau, was das Mindesthaltbarkeitsdatum bedeutet.', l: 0, ar: 'المذيعة تنقل رسائل المستمعين: „dass sie … unsicher sind“.' },
            { nr: 27, typ: 'wer', t: 'Joghurt kann man oft auch nach dem Datum noch essen.', l: 2, ar: 'برونر: „Oft kann man es noch Tage oder Wochen später essen.“' },
            { nr: 28, typ: 'wer', t: 'Bei Fleisch muss man auf das Datum achten.', l: 1, ar: 'كولر: „Bei Fleisch und Fisch wäre ich aber vorsichtig.“' },
            { nr: 29, typ: 'wer', t: 'Nicht alle Lebensmittel dürfen weitergegeben werden.', l: 2, ar: 'برونر: „dürfen wir … nicht alles weitergeben“.' },
            { nr: 30, typ: 'wer', t: 'Supermärkte sollten verpflichtet sein, Lebensmittel zu spenden.', l: 1, ar: 'كولر: „Da sollte die Politik die Regeln ändern … müssen … spenden“.' }
          ] }
      ]
    } },

    // ---------------------------------------------------------------- SCHREIBEN
    s1: { aufgabe: {
      key: 'b1-s1-3',
      situation: 'Sie haben vor zwei Wochen eine neue Arbeitsstelle angefangen.\nIhr Freund Daniel möchte wissen, wie es Ihnen dort gefällt.',
      punkte: ['Beschreiben Sie: Wie war Ihre erste Woche?', 'Begründen Sie: Was gefällt Ihnen an der neuen Stelle am besten und warum?', 'Machen Sie einen Vorschlag für ein Treffen.'],
      situation_ar: 'بدأت قبل أسبوعين عملًا جديدًا، ويريد صديقك دانيال أن يعرف هل يعجبك. صِف أسبوعك الأول، وعلِّل ما يعجبك أكثر في العمل الجديد، واقترح لقاءً.',
      placeholder: 'Lieber Daniel,\n\nvielen Dank für deine Nachricht! …',
      pruefliste: ['Anrede (Lieber Daniel,)', 'Einleitung (Dank für die Nachricht)', 'Punkt 1: die erste Woche', 'Punkt 2: was am besten gefällt + weil/denn', 'Punkt 3: Vorschlag für ein Treffen', 'Schluss + Gruß + Name', 'immer du / dir / dich, nie Sie']
    },
    muster: {
      text: 'Lieber Daniel,\n\nvielen Dank für deine Nachricht! Mir geht es gut, aber die erste Woche in der neuen Firma war ziemlich anstrengend. Am Montag hat mir mein Chef alle Abteilungen gezeigt, und ich habe viele neue Kollegen kennengelernt. Danach musste ich lernen, wie das Computerprogramm funktioniert.\n\nAm besten gefällt mir mein Team, weil alle sehr freundlich und hilfsbereit sind. Wenn ich eine Frage habe, nimmt sich immer jemand Zeit für mich.\n\nWollen wir uns am Samstag in der Stadt treffen? Wir könnten zusammen frühstücken, dann erzähle ich dir mehr.\n\nViele Grüße\nAhmed',
      teile: [
        ['Anrede + Einleitung', 'Lieber Daniel, vielen Dank für deine Nachricht!', 'شكر على رسالته يربط النص بالموقف.'],
        ['Punkt 1 · beschreiben', 'Am Montag hat mir mein Chef … gezeigt … Danach musste ich lernen, wie …', 'وصف مرتب بالزمن (Am Montag … Danach …) مع Perfekt.'],
        ['Punkt 2 · begründen', 'Am besten gefällt mir …, weil … Wenn ich …, nimmt sich …', 'سبب بـ weil، ثم مثال بجملة wenn.'],
        ['Punkt 3 · Vorschlag', 'Wollen wir uns am Samstag … treffen? Wir könnten …', 'اقتراح بسؤال ثم بـ könnten.'],
        ['Schluss + Gruß', 'Viele Grüße · Ahmed', 'تحية ختامية غير رسمية.']
      ]
    } },
    s2: { aufgabe: {
      key: 'b1-s2-3',
      situation: 'Sie haben in einer Zeitschrift einen Artikel zum Thema „Ehrenamt – Sollte jeder in seiner Freizeit anderen helfen?“ gelesen.\nIm Online-Forum der Zeitschrift finden Sie folgende Meinung:',
      forum: { seite: 'www.leben-heute.de/forum', titel: 'Forum', datum: '03.11. 21:05 Uhr', name: 'Sabine', naechstes: '03.11. 21:47 Uhr',
        text: 'Ich arbeite 40 Stunden pro Woche und habe zwei Kinder. Meine Freizeit brauche ich für meine Familie und für mich selbst. Ich finde, für soziale Aufgaben ist der Staat zuständig und nicht wir Bürger.' },
      situation_ar: 'قرأت في مجلة مقالًا بعنوان «العمل التطوعي: هل يجب أن يساعد كل شخص الآخرين في وقت فراغه؟». كتبت زابينه أنها تعمل 40 ساعة ولديها طفلان، وتحتاج وقت فراغها لأسرتها، وأن المهام الاجتماعية مسؤولية الدولة. اكتب رأيك في نحو 80 كلمة.',
      placeholder: 'Ich kann Sabine gut verstehen, …',
      pruefliste: ['Keine Anrede, kein Gruß (Forumsbeitrag)', 'Meinung gleich am Anfang', 'Grund 1 + Beispiel', 'Grund 2 oder Gegenargument', 'Schluss', 'mindestens 4 verschiedene Konnektoren', 'keine ganzen Sätze aus Sabines Text']
    },
    muster: {
      text: 'Ich kann Sabine gut verstehen, denn viele Menschen haben heute wenig Freizeit. Trotzdem bin ich der Meinung, dass ein Ehrenamt sehr wichtig ist.\n\nDer Staat kann nicht alles machen. Ohne Freiwillige gäbe es zum Beispiel keine Sportvereine und viel weniger Hilfe für ältere Menschen. Außerdem tut ein Ehrenamt auch einem selbst gut, weil man neue Leute kennenlernt und etwas Sinnvolles macht. Ich helfe zum Beispiel einmal im Monat in einem Deutschkurs für Frauen aus Syrien und Ägypten.\n\nNatürlich muss nicht jeder jede Woche helfen. Aber schon ein paar Stunden im Monat können viel verändern.',
      teile: [
        ['Meinung', 'Ich kann Sabine gut verstehen, denn … Trotzdem bin ich der Meinung, dass …', 'فهم للرأي الآخر، ثم الرأي الخاص بوضوح.'],
        ['Argumente', 'Ohne Freiwillige gäbe es … Außerdem …, weil …', 'Konjunktiv II (gäbe) وسببان مرتبطان.'],
        ['Beispiel', 'Ich helfe zum Beispiel einmal im Monat …', 'تجربة شخصية تقنع القارئ.'],
        ['Schluss', 'Natürlich muss nicht jeder … Aber schon …', 'خلاصة متوازنة وواقعية.']
      ]
    } },
    s3: { aufgabe: {
      key: 'b1-s3-3',
      situation: 'Ihr Chef, Herr Klein, hat für Donnerstag um 10 Uhr eine Teambesprechung geplant.\nSie können an diesem Termin nicht teilnehmen.',
      auftrag: 'Schreiben Sie an Herrn Klein. Entschuldigen Sie sich höflich, nennen Sie den Grund und machen Sie einen Vorschlag, wie Sie die Informationen bekommen können.',
      situation_ar: 'خطّط مديرك السيد كلاين لاجتماع الفريق يوم الخميس الساعة 10، ولن تستطيع الحضور. اكتب له: اعتذر بأدب، واذكر السبب، واقترح طريقة تحصل بها على المعلومات.',
      placeholder: 'Sehr geehrter Herr Klein,\n\nleider …',
      pruefliste: ['Sehr geehrter Herr Klein,', 'Entschuldigung (leider / Es tut mir leid)', 'Grund mit weil / denn', 'Vorschlag: Könnten Sie …? / Ich würde …', 'Vielen Dank für Ihr Verständnis.', 'Mit freundlichen Grüßen + Vor- und Nachname', 'immer Sie / Ihnen / Ihr (groß)']
    },
    muster: {
      text: 'Sehr geehrter Herr Klein,\n\nleider kann ich am Donnerstag nicht an der Teambesprechung teilnehmen, weil ich um zehn Uhr einen Termin bei der Ausländerbehörde habe. Das tut mir sehr leid. Könnten Sie mir vielleicht das Protokoll schicken? Ich würde es dann sofort lesen.\n\nVielen Dank für Ihr Verständnis.\n\nMit freundlichen Grüßen\nAhmed Hassan',
      teile: [
        ['Anrede', 'Sehr geehrter Herr Klein,', 'تحية رسمية لرجل: Sehr geehrter (بـ r).'],
        ['Entschuldigung + Grund', 'leider kann ich … nicht …, weil … Das tut mir sehr leid.', 'سبب رسمي مقنع (موعد في مكتب الأجانب).'],
        ['Vorschlag', 'Könnten Sie mir vielleicht das Protokoll schicken? Ich würde …', 'اقتراح مهذّب بـ Konjunktiv II.'],
        ['Schluss', 'Vielen Dank für Ihr Verständnis. Mit freundlichen Grüßen', 'خاتمة رسمية ثم الاسم الكامل.']
      ]
    } },

    // ---------------------------------------------------------------- SPRECHEN
    sp1: { aufgabe: {
      situation: 'Ihr Deutschkurs ist bald zu Ende. Zum Abschluss möchte der Kurs einen gemeinsamen Ausflug machen.\nSie sollen zusammen mit Ihrer Gesprächspartnerin / Ihrem Gesprächspartner den Ausflug planen.',
      kasten: 'Kursausflug planen',
      punkte: ['Wohin fahren?', 'Wann?', 'Wie hinkommen?', 'Was mitnehmen?', '…'],
      situation_ar: 'دورتك في الألمانية ستنتهي قريبًا، وتريد المجموعة القيام برحلة ختامية. خطِّطا معًا للرحلة: إلى أين؟ متى؟ كيف نصل؟ ماذا نأخذ معنا؟ وفكرة إضافية.',
      dialog: [
        { s: 'A', t: 'Hallo Yasin! Wir sollen doch den Ausflug für unseren Kurs planen. Hast du schon eine Idee, wohin wir fahren könnten?', f: 'Gespräch beginnen' },
        { s: 'B', t: 'Hallo! Ja, ich habe überlegt, dass wir in den Harz fahren könnten. Dort kann man wandern, und die Natur ist wunderschön.', f: 'Vorschlag' },
        { s: 'A', t: 'Hm, ich weiß nicht. Einige Teilnehmer sind schon älter, und eine lange Wanderung ist für sie vielleicht zu anstrengend. Was hältst du von einem Ausflug nach Hamburg? Wir könnten eine Hafenrundfahrt machen.', f: 'Ablehnen + Gegenvorschlag' },
        { s: 'B', t: 'Das ist eine gute Idee! Eine Hafenrundfahrt ist bestimmt für alle interessant. Und wann sollen wir fahren?', f: 'Zustimmen + Nachfragen' },
        { s: 'A', t: 'Ich schlage vor, dass wir an einem Samstag fahren, denn unter der Woche arbeiten viele. Wie wäre es mit dem letzten Samstag im Juni?', f: 'Vorschlag' },
        { s: 'B', t: 'Einverstanden. Am letzten Kurstag können wir dann die Fotos zeigen. Wie kommen wir nach Hamburg? Mit dem Bus oder mit dem Zug?', f: 'Zustimmen + Nachfragen' },
        { s: 'A', t: 'Ich finde, wir sollten mit dem Zug fahren. Mit einem Gruppenticket ist das ziemlich günstig, und wir sind in gut einer Stunde da.', f: 'Meinung + Vorschlag' },
        { s: 'B', t: 'Stimmt, das ist schneller als mit dem Bus. Ich kann mich um die Fahrkarten kümmern.', f: 'Zustimmen + Aufgabe übernehmen' },
        { s: 'A', t: 'Super, danke! Was sollen die Teilnehmer mitnehmen? Essen im Restaurant ist in Hamburg ziemlich teuer.', f: 'Nachfragen' },
        { s: 'B', t: 'Jeder kann sich etwas zu essen mitbringen. Wir könnten an der Elbe ein Picknick machen, wenn das Wetter schön ist.', f: 'Vorschlag' },
        { s: 'A', t: 'Gute Idee! Und wenn es regnet, gehen wir ins Miniatur Wunderland. Das ist ein Museum mit kleinen Modelleisenbahnen, das gefällt bestimmt allen.', f: 'Zustimmen + eigene Idee (…)' },
        { s: 'B', t: 'Prima. Sollen wir auch unsere Lehrerin, Frau Schulz, einladen?', f: 'Nachfragen' },
        { s: 'A', t: 'Natürlich! Ohne sie wäre der Ausflug nur halb so schön. Ich frage sie morgen im Kurs.', f: 'Zustimmen + Aufgabe übernehmen' },
        { s: 'B', t: 'Dann fassen wir zusammen: Wir fahren am letzten Samstag im Juni mit dem Zug nach Hamburg, machen eine Hafenrundfahrt und ein Picknick an der Elbe. Ich kaufe die Fahrkarten, und du fragst Frau Schulz.', f: 'Zusammenfassen' },
        { s: 'A', t: 'Genau, so machen wir es. Ich freue mich schon!', f: 'Gespräch beenden' }
      ]
    } },
    sp2: { aufgabe: {
      themen: [
        { nr: 1, frage: 'Wohnen in der Stadt oder auf dem Land?', zitat: '„In der Stadt ist immer etwas los – aber es ist so laut!“', frage_ar: 'السكن في المدينة أم في الريف؟',
          folien: ['Meine persönlichen Erfahrungen', 'Wohnen in meinem Heimatland', 'Vor- und Nachteile & Meine Meinung', 'Abschluss & Dank'],
          muster: [
            'Liebe Zuhörerinnen und Zuhörer, ich möchte Ihnen heute das Thema „Wohnen in der Stadt oder auf dem Land?“ vorstellen. Zuerst erzähle ich von meinen eigenen Erfahrungen. Danach berichte ich, wie die Situation in meinem Heimatland Ägypten ist. Anschließend spreche ich über die Vor- und Nachteile und sage meine Meinung. Zum Schluss fasse ich alles kurz zusammen.',
            'Ich bin in einem kleinen Dorf in der Nähe von Assiut aufgewachsen. Dort kannte jeder jeden, und wir Kinder haben den ganzen Tag draußen gespielt. Mit achtzehn Jahren bin ich zum Studium nach Kairo gezogen. Am Anfang war das ein Schock für mich: so viele Menschen, so viele Autos und so viel Lärm! Heute wohne ich in Hannover, und ich finde, die Stadt hat genau die richtige Größe.',
            'In meinem Heimatland Ägypten ziehen immer mehr junge Menschen vom Land in die großen Städte, vor allem nach Kairo und Alexandria. Dort gibt es mehr Arbeit, bessere Universitäten und Krankenhäuser. Deshalb sind die Städte sehr voll, und die Wohnungen werden immer teurer. Auf dem Land wohnen dagegen oft mehrere Generationen zusammen in einem Haus.',
            'Ein großer Vorteil der Stadt ist, dass man alles in der Nähe hat: Geschäfte, Ärzte, Schulen und viele Freizeitangebote. Außerdem findet man leichter Arbeit. Auf der anderen Seite ist das Leben in der Stadt teuer, laut und oft stressig. Auf dem Land ist es ruhiger, die Luft ist besser, und die Mieten sind niedriger. Ein Nachteil ist aber, dass man dort fast immer ein Auto braucht. Meiner Meinung nach ist eine kleinere Stadt für Familien mit Kindern am besten, weil man dort die Vorteile von beiden hat.',
            'Damit komme ich zum Schluss. Zusammenfassend kann man sagen, dass Stadt und Land beide Vor- und Nachteile haben und dass jeder selbst entscheiden muss, was ihm wichtiger ist. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?'
          ] },
        { nr: 2, frage: 'Sollen alte Menschen bei ihrer Familie wohnen?', zitat: '„Ich möchte meinen Kindern nicht zur Last fallen.“', frage_ar: 'هل يجب أن يعيش كبار السن مع أسرهم؟',
          folien: ['Meine persönlichen Erfahrungen', 'Die Situation in meinem Heimatland', 'Vor- und Nachteile & Meine Meinung', 'Abschluss & Dank'],
          muster: [
            'Liebe Zuhörerinnen und Zuhörer, mein Thema heute lautet: „Sollen alte Menschen bei ihrer Familie wohnen?“ Meine Präsentation hat vier Teile: Zuerst erzähle ich von meinen persönlichen Erfahrungen, dann von der Situation in Ägypten. Danach nenne ich Vor- und Nachteile und meine Meinung, und am Ende komme ich zu einem kurzen Fazit.',
            'Meine Großmutter hat viele Jahre bei uns gewohnt. Sie hatte ein eigenes Zimmer, und wir Kinder haben abends oft bei ihr gesessen und ihren Geschichten zugehört. Als sie krank wurde, hat sich meine Mutter um sie gekümmert. Das war oft anstrengend, aber für uns alle war es selbstverständlich.',
            'In Ägypten ist es auch heute noch normal, dass alte Menschen bei ihren Kindern wohnen. Altenheime gibt es zwar, aber nur wenige, und viele Menschen finden es schlimm, ihre Eltern dorthin zu bringen. In den großen Städten ändert sich das langsam, weil die Wohnungen kleiner sind und oft beide Partner arbeiten.',
            'Ein großer Vorteil ist, dass alte Menschen in der Familie nicht allein sind. Außerdem können sie den Enkeln viel beibringen und manchmal auf die Kinder aufpassen. Ein Nachteil kann sein, dass die Pflege sehr viel Zeit und Kraft kostet, besonders wenn jemand schwer krank ist. Dann ist professionelle Hilfe oft besser. Ich bin der Meinung, dass alte Menschen bei ihrer Familie wohnen sollten, wenn das möglich ist. Die Familie sollte sich aber Hilfe holen, zum Beispiel von einem Pflegedienst.',
            'Ich komme jetzt zum Schluss. Für mich ist klar: Die Familie ist für alte Menschen sehr wichtig, aber niemand muss alles allein schaffen. Ich danke Ihnen für Ihre Aufmerksamkeit und beantworte gern Ihre Fragen.'
          ] }
      ]
    } },
    sp3: { aufgabe: {
      partner_thema: 2,
      rueckmeldung: 'Vielen Dank für Ihre Präsentation, sie hat mir sehr gut gefallen. Besonders schön fand ich, dass Sie von Ihrer Großmutter erzählt haben. Neu war für mich, dass es in Ägypten nur wenige Altenheime gibt. Ich habe noch eine Frage: Würden Sie später auch Ihre eigenen Eltern bei sich aufnehmen?',
      rueckmeldung_teile: [['Dank', 'Vielen Dank für Ihre Präsentation …'], ['Was hat gefallen?', 'Besonders schön fand ich, dass …'], ['Was war neu?', 'Neu war für mich, dass …'], ['Frage', 'Ich habe noch eine Frage: Würden Sie …?']],
      fragen: [
        { wer: 'Prüferin', s: 'w', t: 'Sie haben gesagt, dass Kairo am Anfang ein Schock für Sie war. Was hat Ihnen dort später gefallen?', a: 'Später habe ich die vielen Möglichkeiten genossen. Es gibt dort Kinos, Museen und Cafés, die bis spät in die Nacht geöffnet sind. Außerdem habe ich an der Universität viele Freunde aus ganz Ägypten kennengelernt.' },
        { wer: 'Partner', s: 'm', t: 'Möchten Sie später wieder auf dem Land wohnen?', a: 'Vielleicht, wenn ich älter bin. Im Moment brauche ich die Stadt wegen meiner Arbeit und meines Deutschkurses. Aber als Rentner würde ich gern in einem ruhigen Ort mit einem Garten wohnen.' },
        { wer: 'Prüferin', s: 'w', t: 'Was könnte man tun, damit junge Leute auf dem Land bleiben?', a: 'Ich glaube, am wichtigsten sind Arbeitsplätze und gutes Internet. Wenn man auch von zu Hause aus arbeiten kann, müssen junge Leute nicht in die Stadt ziehen. Außerdem braucht man bessere Busverbindungen.' }
      ]
    } }
  };
})();
