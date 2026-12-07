/* Prüfungstraining B1 – Modellsatz 4 (eigene Texte, Format Goethe-/ÖSD-Zertifikat B1) */
(function () {
  var M = window.HA_PRUEFUNG.modelle = window.HA_PRUEFUNG.modelle || {};
  M[4] = {
    // ---------------------------------------------------------------- LESEN
    l1: { aufgabe: {
      blog: { kopf: 'KarimsReisen.de', unter: 'Mit der Familie unterwegs in Deutschland', datum: 'Sonntag, den 17. August',
        text: 'Hallo zusammen,\nendlich Urlaub! Dieses Jahr sind wir nicht nach Ägypten geflogen, sondern zum ersten Mal in Deutschland geblieben. Meine Frau wollte unbedingt an den Bodensee, weil eine Kollegin so davon geschwärmt hatte.\nDie Fahrt dorthin war leider ein kleines Abenteuer. Wir sind mit dem Zug gefahren, und in Stuttgart haben wir unseren Anschlusszug verpasst, weil der erste Zug Verspätung hatte. Wir mussten zwei Stunden warten. Die Kinder fanden das aber gar nicht schlimm, denn am Bahnhof gab es ein großes Eis.\nUnsere Ferienwohnung lag direkt in Lindau, nur fünf Minuten vom See entfernt. Sie war klein, aber sehr sauber, und die Vermieterin hat uns am ersten Abend sogar einen Kuchen gebracht.\nAm schönsten war der Ausflug mit dem Schiff in die Schweiz und nach Österreich – drei Länder an einem Tag! Mein Sohn hat in jedem Land ein Foto von einem Grenzschild gemacht. Nur das Wetter war nicht immer gut: Von sieben Tagen hat es an drei Tagen geregnet. Dann waren wir im Schwimmbad oder im Museum.\nUnser Fazit: Man muss nicht weit fliegen, um einen schönen Urlaub zu haben. Nächstes Jahr fahren wir vielleicht an die Ostsee.\n\nLiebe Grüße\nKarim' },
      beispiel: { nr: 0, t: 'Karim hat dieses Jahr in Deutschland Urlaub gemacht.', l: 'R' },
      items: [
        { nr: 1, t: 'Die Idee, an den Bodensee zu fahren, kam von Karim.', l: 'F', beleg: 'Meine Frau wollte unbedingt an den Bodensee', ar: 'الفكرة كانت من زوجته، بعد أن مدحت زميلتُها المكان.' },
        { nr: 2, t: 'Die Familie musste in Stuttgart lange auf den nächsten Zug warten.', l: 'R', beleg: 'Wir mussten zwei Stunden warten.', ar: 'فاتهم قطار الوصلة فانتظروا ساعتين.' },
        { nr: 3, t: 'Die Kinder waren wegen der Verspätung sehr unzufrieden.', l: 'F', beleg: 'Die Kinder fanden das aber gar nicht schlimm', ar: 'الأطفال لم ينزعجوا بسبب الآيس كريم.' },
        { nr: 4, t: 'Die Ferienwohnung war weit vom See entfernt.', l: 'F', beleg: 'nur fünf Minuten vom See entfernt', ar: 'كانت قريبة جدًّا: خمس دقائق فقط.' },
        { nr: 5, t: 'Mit dem Schiff hat die Familie zwei andere Länder besucht.', l: 'R', beleg: 'in die Schweiz und nach Österreich – drei Länder an einem Tag', ar: 'سويسرا والنمسا = بلدان آخران غير ألمانيا.' },
        { nr: 6, t: 'Während des Urlaubs war jeden Tag schönes Wetter.', l: 'F', beleg: 'Von sieben Tagen hat es an drei Tagen geregnet.', ar: 'أمطرت ثلاثة أيام من سبعة.' }
      ]
    } },
    l2: { aufgabe: {
      texte: [
        { titel: 'Lastenräder für alle', unter: 'In Kassel kann man jetzt kostenlos Lastenräder ausleihen.', quelle: 'aus einer deutschen Zeitung',
          text: 'Einen Kühlschrank zum Recycling bringen, den Wocheneinkauf für fünf Personen nach Hause fahren oder zwei Kinder zur Kita bringen – mit einem Lastenrad ist das alles kein Problem. Doch die Räder sind teuer: Ein neues Lastenrad kostet oft mehr als 3000 Euro. In Kassel kann man deshalb seit dem Frühjahr zwölf Lastenräder kostenlos ausleihen.\nDas Projekt heißt „Kassel lädt“ und wird von einem Verein organisiert. Die Räder stehen bei Bäckereien, Cafés und in einem Blumengeschäft. Wer ein Rad benutzen möchte, reserviert es online und holt es dort mit seinem Personalausweis ab. Man darf es bis zu drei Tage behalten.\n„Am Anfang hatten wir Angst, dass Räder gestohlen oder kaputtgemacht werden“, erzählt Vereinsmitglied Tobias Lang. „Aber bisher ist das nicht passiert.“ Nur die Reifen müssen oft repariert werden. Das machen die Mitglieder des Vereins selbst. Weil die Nachfrage so groß ist, sollen im nächsten Jahr noch acht weitere Räder dazukommen.',
          beispiel: { nr: 0, t: 'Ein neues Lastenrad …', o: ['ist oft sehr teuer.', 'kann man nur online kaufen.', 'kostet in Kassel nichts.'], l: 0 },
          items: [
            { nr: 7, t: 'In diesem Text geht es um …', o: ['einen Verein, der Lastenräder verkauft.', 'ein Angebot, bei dem man Lastenräder kostenlos ausleihen kann.', 'Probleme mit gestohlenen Fahrrädern.'], l: 1, ar: 'مشروع لاستعارة دراجات الشحن مجانًا.' },
            { nr: 8, t: 'Wer ein Lastenrad ausleihen möchte, …', o: ['muss es online reservieren.', 'muss Mitglied im Verein sein.', 'darf es eine Woche behalten.'], l: 0, ar: '„reserviert es online“، والمدة القصوى ثلاثة أيام.' },
            { nr: 9, t: 'Der Verein …', o: ['hatte schon viele Probleme mit Diebstahl.', 'repariert die Räder selbst.', 'kauft im nächsten Jahr zwölf neue Räder.'], l: 1, ar: '„Das machen die Mitglieder des Vereins selbst.“ الدراجات الجديدة ثمانٍ لا اثنتا عشرة.' }
          ] },
        { titel: 'Oma lernt WhatsApp', unter: 'Jugendliche erklären älteren Menschen das Smartphone.', quelle: 'aus einer österreichischen Zeitung',
          text: 'Jeden Dienstagnachmittag ist es im Jugendzentrum in Graz etwas ruhiger als sonst. Dann sitzen an den Tischen nicht nur Jugendliche, sondern auch Seniorinnen und Senioren. Sie haben ihre Smartphones und Tablets mitgebracht und stellen Fragen: Wie schicke ich ein Foto? Wie mache ich einen Videoanruf mit meinen Enkeln?\nDie Idee hatte die 16-jährige Schülerin Lena Gruber. „Ich habe gesehen, wie schwer es meinem Opa gefallen ist, sein neues Handy zu benutzen“, erzählt sie. Zusammen mit fünf Freundinnen und Freunden hat sie das Projekt vor einem Jahr gestartet. Die Hilfe ist kostenlos, eine Anmeldung ist nicht nötig.\nDie älteren Menschen sind begeistert. „Die jungen Leute erklären alles langsam und so oft, wie ich es brauche“, sagt die 78-jährige Gertrud Mayer. Und auch die Jugendlichen lernen etwas: Viele Senioren erzählen von früher, und manche bringen sogar selbst gebackenen Kuchen mit. Inzwischen gibt es das Angebot schon in drei weiteren Jugendzentren in der Stadt.',
          items: [
            { nr: 10, t: 'In diesem Text geht es um …', o: ['einen Computerkurs an einer Schule.', 'Jugendliche, die älteren Menschen bei der Technik helfen.', 'ein neues Smartphone für Senioren.'], l: 1, ar: 'شباب يساعدون كبار السن في استخدام الهواتف.' },
            { nr: 11, t: 'Lena Gruber hatte die Idee, weil …', o: ['ihr Großvater Probleme mit seinem Handy hatte.', 'sie Geld für das Jugendzentrum sammeln wollte.', 'ihre Schule ein Projekt machen musste.'], l: 0, ar: '„wie schwer es meinem Opa gefallen ist …“.' },
            { nr: 12, t: 'Das Angebot …', o: ['gibt es nur in einem Jugendzentrum.', 'kostet für Senioren wenig Geld.', 'gibt es inzwischen auch an anderen Orten in Graz.'], l: 2, ar: '„schon in drei weiteren Jugendzentren“. والخدمة مجانية.' }
          ] }
      ]
    } },
    l3: { aufgabe: {
      kontext: 'Einige Bekannte von Ihnen suchen nach passenden Angeboten für ihre Freizeit und ihren Alltag.',
      beispiel: { nr: 0, t: 'Peter möchte am Wochenende mit anderen Leuten wandern.', l: 'c' },
      items: [
        { nr: 13, t: 'Amal sucht einen Kurs, in dem sie lernt, Bewerbungen auf Deutsch zu schreiben.', l: 'g', ar: 'g: Bewerbungstraining … Lebenslauf und Anschreiben.' },
        { nr: 14, t: 'Thomas möchte sein altes Sofa loswerden.', l: 'a', ar: 'a: Sperrmüll … holen Ihre alten Möbel ab.' },
        { nr: 15, t: 'Familie Nasser möchte im Urlaub auf einem Bauernhof wohnen.', l: 'i', ar: 'i: Ferien auf dem Bauernhof.' },
        { nr: 16, t: 'Laura sucht jemanden, der sich um ihre Katze kümmert, während sie verreist ist.', l: 'e', ar: 'e: Tierbetreuung … Katzen und kleine Tiere bei Ihnen zu Hause.' },
        { nr: 17, t: 'Herr Schulte möchte in einem Chor singen.', l: '0', ar: 'لا يوجد إعلان عن جوقة. b دروس غيتار وليس غناء ← 0.' },
        { nr: 18, t: 'Mustafa braucht Hilfe bei seiner Steuererklärung.', l: 'h', ar: 'h: Steuerberatung … Steuererklärung.' },
        { nr: 19, t: 'Rania möchte für die Hochzeit ihrer Schwester ein festliches Kleid leihen.', l: 'f', ar: 'f: Kleiderverleih … Abendkleider ausleihen.' }
      ],
      anzeigen: [
        { b: 'a', titel: 'Stadtreinigung – Sperrmüll', text: 'Wir holen Ihre alten Möbel und Elektrogeräte ab. Termin online vereinbaren – zweimal im Jahr kostenlos!' },
        { b: 'b', titel: 'Gitarrenunterricht', text: 'Erfahrener Musiklehrer gibt Gitarrenunterricht für Kinder und Erwachsene. Auch bei Ihnen zu Hause.\nTel. 0561 / 88 44 21' },
        { b: 'c', titel: 'Wanderfreunde Nordhessen', text: 'Jeden Sonntag gemeinsame Wanderungen von 10 bis 20 Kilometern. Neue Mitglieder sind herzlich willkommen!' },
        { b: 'd', titel: 'Fahrschule Grünlicht', text: 'Führerschein Klasse B – auch Theorieunterricht auf Englisch und Arabisch. Intensivkurse in den Ferien.' },
        { b: 'e', titel: 'Tierbetreuung Samtpfote', text: 'Sie fahren weg? Wir versorgen Ihre Katzen und kleinen Tiere bei Ihnen zu Hause – zuverlässig und liebevoll.' },
        { b: 'f', titel: 'Kleiderverleih Glanzstück', text: 'Abendkleider und Anzüge für Hochzeiten, Feiern und Bälle ausleihen statt kaufen. Große Auswahl in allen Größen.' },
        { b: 'g', titel: 'Bewerbungstraining im Jobcenter', text: 'In vier Terminen lernen Sie, wie Sie einen guten Lebenslauf und ein Anschreiben auf Deutsch schreiben. Kostenlos.' },
        { b: 'h', titel: 'Steuerberatung Hoffmann', text: 'Wir machen Ihre Steuererklärung schnell und korrekt. Erstes Gespräch kostenlos. Termine auch samstags.' },
        { b: 'i', titel: 'Ferienhof Lindenhof', text: 'Urlaub auf dem Bauernhof: gemütliche Ferienwohnungen, Tiere zum Anfassen und frische Milch zum Frühstück.' },
        { b: 'j', titel: 'Kochclub International', text: 'Einmal im Monat kochen wir Gerichte aus einem anderen Land und essen zusammen. Kosten: 8 Euro pro Abend.' }
      ]
    } },
    l4: { aufgabe: {
      anweisung: 'Lesen Sie die Texte 20 bis 26. Wählen Sie: Ist die Person dafür, dass Schulen die Hausaufgaben abschaffen?',
      kontext: 'In einer Zeitschrift lesen Sie Kommentare zu einem Artikel über Schulen ohne Hausaufgaben.',
      ueberschrift: 'LESERBRIEFE',
      beispiel: { nr: 0, name: 'Petra, 41, Bremen', l: 'J', t: 'Mein Sohn sitzt jeden Abend zwei Stunden an seinen Hausaufgaben und ist danach total müde. Für Sport oder Freunde bleibt kaum Zeit. Kinder sollten in der Schule lernen und nachmittags frei haben.' },
      items: [
        { nr: 20, name: 'Andreas, 52, Mainz', l: 'N', t: 'Als Lehrer weiß ich: Ohne Übung zu Hause vergessen die Kinder viel von dem, was sie im Unterricht gelernt haben. Ein bisschen Hausaufgaben jeden Tag ist deshalb wichtig.', ar: 'التمرين في البيت مهم ← ضد الإلغاء.' },
        { nr: 21, name: 'Nadia, 36, Bochum', l: 'J', t: 'Ich spreche nicht so gut Deutsch und kann meinen Kindern bei den Hausaufgaben oft nicht helfen. Andere Kinder bekommen Hilfe von ihren Eltern. Das ist ungerecht. Wenn alles in der Schule gemacht wird, haben alle die gleichen Chancen.', ar: 'تكافؤ الفرص إذا تم كل شيء في المدرسة ← مع.' },
        { nr: 22, name: 'Bernd, 63, Salzburg', l: 'N', t: 'Wir haben früher auch jeden Tag Hausaufgaben gemacht, und es hat uns nicht geschadet. Im Gegenteil: Man lernt dabei, selbstständig zu arbeiten. Das braucht man später im Beruf.', ar: 'تعلّم الاستقلالية ← ضد.' },
        { nr: 23, name: 'Sophie, 16, Zürich', l: 'J', t: 'Ich habe zwar gute Noten, aber nach acht Stunden Schule bin ich einfach müde. Unsere Schule hat die Hausaufgaben letztes Jahr abgeschafft, und seitdem sind wir im Unterricht viel konzentrierter. Ich finde das super.', ar: 'فخ: لديها درجات جيدة، لكن „Ich finde das super.“ ← مع.' },
        { nr: 24, name: 'Martin, 45, Leipzig', l: 'N', t: 'Ich verstehe die Eltern, die sich über zu viele Hausaufgaben beschweren. Aber ganz abschaffen? Nein. Es wäre besser, wenn die Lehrer weniger und dafür sinnvollere Aufgaben geben.', ar: 'فخ: يفهم الشكوى، لكن „ganz abschaffen? Nein.“ ← ضد.' },
        { nr: 25, name: 'Yasmin, 29, Hamburg', l: 'J', t: 'Ich arbeite in einer Ganztagsschule. Die Kinder bleiben bis 16 Uhr bei uns und machen ihre Übungen hier, mit Hilfe von Lehrkräften. Zu Hause gibt es dann keinen Streit mehr. So sollte es überall sein.', ar: '„So sollte es überall sein.“ ← مع.' },
        { nr: 26, name: 'Klaus, 58, Graz', l: 'N', t: 'Hausaufgaben zeigen den Eltern, was ihre Kinder in der Schule gerade lernen. Ohne Hausaufgaben wissen viele Eltern gar nicht mehr, wo ihr Kind Probleme hat.', ar: 'الواجبات تُعلم الأهل بمشكلات الطفل ← ضد.' }
      ]
    } },
    l5: { aufgabe: {
      kontext: 'Sie sind neu in der Stadtbibliothek und lesen die Benutzungsordnung.',
      ueberschrift: 'BENUTZUNGSORDNUNG',
      abschnitte: [
        ['Bibliotheksausweis', 'Für die Ausleihe brauchen Sie einen Bibliotheksausweis. Sie bekommen ihn an der Information, wenn Sie einen Personalausweis oder Reisepass und eine Meldebescheinigung vorlegen. Kinder und Jugendliche unter 18 Jahren brauchen zusätzlich die Unterschrift eines Elternteils.'],
        ['Gebühren', 'Der Ausweis kostet für Erwachsene 15 Euro pro Jahr. Für Kinder, Jugendliche und Personen mit Sozialpass ist er kostenlos. Wenn Sie Ihren Ausweis verlieren, kostet ein neuer Ausweis 5 Euro.'],
        ['Leihfristen', 'Bücher können Sie vier Wochen ausleihen, DVDs und Spiele eine Woche. Sie können die Leihfrist zweimal online verlängern, wenn niemand anderes das Medium reserviert hat.'],
        ['Verspätete Rückgabe', 'Wenn Sie ein Medium zu spät zurückgeben, zahlen Sie pro Tag und Medium 20 Cent. Wir schicken Ihnen eine Erinnerung per E-Mail. Beschädigte oder verlorene Medien müssen Sie ersetzen.'],
        ['In der Bibliothek', 'Essen ist in den Räumen der Bibliothek nicht erlaubt. Getränke in geschlossenen Flaschen dürfen Sie mitbringen. Im Lesesaal bitten wir um Ruhe; Telefonieren ist nur im Eingangsbereich erlaubt.']
      ],
      items: [
        { nr: 27, t: 'Für einen Bibliotheksausweis braucht man …', o: ['nur einen Personalausweis.', 'einen Ausweis und eine Meldebescheinigung.', 'immer die Unterschrift der Eltern.'], l: 1, ar: 'جواز أو بطاقة شخصية + شهادة تسجيل السكن. توقيع الوالدين لمن هم دون 18 فقط.' },
        { nr: 28, t: 'Der Bibliotheksausweis …', o: ['ist für Jugendliche kostenlos.', 'kostet für alle 15 Euro.', 'ist nach dem Verlust kostenlos.'], l: 0, ar: '„Für Kinder, Jugendliche … ist er kostenlos.“' },
        { nr: 29, t: 'Eine DVD …', o: ['darf man vier Wochen behalten.', 'kann man nicht verlängern.', 'muss man nach einer Woche zurückgeben oder verlängern.'], l: 2, ar: 'الأقراص أسبوعًا واحدًا، ويمكن التمديد مرتين.' },
        { nr: 30, t: 'In der Bibliothek …', o: ['darf man Wasser in einer Flasche trinken.', 'darf man im Lesesaal telefonieren.', 'darf man kleine Snacks essen.'], l: 0, ar: '„Getränke in geschlossenen Flaschen dürfen Sie mitbringen.“ الأكل ممنوع.' }
      ]
    } },

    // ---------------------------------------------------------------- HÖREN
    h1: { aufgabe: {
      texte: [
        { titel: 'Text 1', lines: [{ s: 'w', r: 1.0, t: 'Guten Tag, hier ist die Praxis Dr. Lehmann. Wir rufen wegen Ihres Termins am Mittwoch an. Leider ist Frau Dr. Lehmann an diesem Tag krank. Wir können Ihnen einen neuen Termin am Freitag um zehn Uhr anbieten. Bitte rufen Sie uns kurz zurück, ob Ihnen das passt. Und denken Sie bitte daran, Ihre Versichertenkarte mitzubringen.' }],
          items: [
            { nr: 1, typ: 'rf', t: 'Der Termin am Mittwoch findet nicht statt.', l: 'R', ar: 'الطبيبة مريضة يوم الأربعاء.' },
            { nr: 2, typ: 'abc', t: 'Der Patient soll …', o: ['am Freitag einfach kommen.', 'die Praxis zurückrufen.', 'einen Termin online machen.'], l: 1, ar: '„Bitte rufen Sie uns kurz zurück“.' }
          ] },
        { titel: 'Text 2', lines: [{ s: 'm', r: 1.05, t: 'Liebe Kundinnen und Kunden, nur heute in unserer Elektroabteilung im zweiten Stock: Alle Kaffeemaschinen sind zwanzig Prozent günstiger. Und wer heute einen Fernseher kauft, bekommt die Lieferung nach Hause kostenlos dazu. Das Angebot gilt nur bis zum Ladenschluss um zwanzig Uhr.' }],
          items: [
            { nr: 3, typ: 'rf', t: 'Die Elektroabteilung ist im Erdgeschoss.', l: 'F', ar: '„im zweiten Stock“.' },
            { nr: 4, typ: 'abc', t: 'Wer heute einen Fernseher kauft, …', o: ['bekommt zwanzig Prozent Rabatt.', 'muss nichts für die Lieferung bezahlen.', 'bekommt eine Kaffeemaschine dazu.'], l: 1, ar: '„die Lieferung nach Hause kostenlos“. الخصم على ماكينات القهوة.' }
          ] },
        { titel: 'Text 3', lines: [{ s: 'w2', a: 'ch', r: 1.0, t: 'Hallo Mehmet, hier ist Claudia vom Kurs. Ich wollte dir nur sagen, dass der Kurs morgen nicht im Raum zwölf stattfindet, sondern im Computerraum im Erdgeschoss. Wir schreiben nämlich einen Test am Computer. Bring bitte einen USB-Stick mit, falls du einen hast. Bis morgen!' }],
          items: [
            { nr: 5, typ: 'rf', t: 'Der Kurs findet morgen in einem anderen Raum statt.', l: 'R', ar: 'في غرفة الكمبيوتر بدل الغرفة 12.' },
            { nr: 6, typ: 'abc', t: 'Mehmet soll …', o: ['einen Computer mitbringen.', 'früher kommen.', 'wenn möglich einen USB-Stick mitbringen.'], l: 2, ar: '„falls du einen hast“ = إن أمكن.' }
          ] },
        { titel: 'Text 4', lines: [{ s: 'm2', r: 1.0, t: 'Und nun das Wetter für morgen, Samstag: Am Vormittag ist es im ganzen Land noch sonnig bei Temperaturen bis zu vierundzwanzig Grad. Ab dem Nachmittag ziehen von Westen Wolken auf, und am Abend gibt es Gewitter mit starkem Regen. Am Sonntag wird es dann deutlich kühler, mit höchstens sechzehn Grad.' }],
          items: [
            { nr: 7, typ: 'rf', t: 'Am Samstagvormittag scheint die Sonne.', l: 'R', ar: '„Am Vormittag ist es … noch sonnig“.' },
            { nr: 8, typ: 'abc', t: 'Am Sonntag …', o: ['gibt es Gewitter.', 'wird es kälter.', 'sind es 24 Grad.'], l: 1, ar: '„deutlich kühler, mit höchstens sechzehn Grad“.' }
          ] },
        { titel: 'Text 5', lines: [{ s: 'w', r: 1.0, t: 'Information für alle Reisenden: Der Intercity nach Berlin, planmäßige Abfahrt vierzehn Uhr zwölf, fährt heute nicht von Gleis drei, sondern von Gleis sieben ab. Wegen einer Störung hat der Zug etwa fünfzehn Minuten Verspätung. Wir bitten um Entschuldigung.' }],
          items: [
            { nr: 9, typ: 'rf', t: 'Der Zug nach Berlin fährt heute von Gleis drei.', l: 'F', ar: '„nicht von Gleis drei, sondern von Gleis sieben“.' },
            { nr: 10, typ: 'abc', t: 'Der Zug fährt ungefähr um …', o: ['14:12 Uhr.', '14:27 Uhr.', '14:45 Uhr.'], l: 1, ar: '14:12 + 15 دقيقة تأخير ≈ 14:27.' }
          ] }
      ]
    } },
    h2: { aufgabe: {
      kontext: 'Sie machen mit Ihrem Deutschkurs eine Führung durch ein Museum.',
      texte: [
        { titel: 'Museumsführung', max: 1, lines: [{ s: 'm', r: 1.02, t: 'Herzlich willkommen im Stadtmuseum! Mein Name ist Michael Braun, und ich führe Sie heute durch unser Haus. Die Führung dauert etwa eine Stunde. Bevor wir anfangen, noch eine Bitte: Ihre Taschen und Jacken lassen Sie bitte in den Schließfächern hier im Eingangsbereich. Dafür brauchen Sie eine Ein-Euro-Münze, die Sie später zurückbekommen. Fotografieren ist im ganzen Museum erlaubt, aber bitte ohne Blitz. Wir beginnen im ersten Stock mit der Geschichte der Stadt. Dort sehen Sie ein großes Modell, das zeigt, wie die Stadt vor fünfhundert Jahren ausgesehen hat. Danach gehen wir in den zweiten Stock. Dort gibt es zurzeit eine Sonderausstellung mit dem Titel „Angekommen“. Sie erzählt die Geschichten von Menschen, die in den letzten sechzig Jahren aus vielen Ländern in unsere Stadt gezogen sind – auch aus Ägypten und der Türkei. Am Ende der Führung haben Sie noch Zeit für unser Café im Erdgeschoss. Mit Ihrer Eintrittskarte bekommen Sie dort heute einen Kaffee oder Tee gratis. Und jetzt folgen Sie mir bitte zur Treppe.' }],
          items: [
            { nr: 11, typ: 'abc', t: 'Taschen und Jacken …', o: ['darf man mitnehmen.', 'soll man in ein Schließfach legen.', 'muss man an der Kasse abgeben.'], l: 1, ar: '„in den Schließfächern hier im Eingangsbereich“.' },
            { nr: 12, typ: 'abc', t: 'Im Museum …', o: ['darf man nicht fotografieren.', 'darf man nur im ersten Stock fotografieren.', 'darf man fotografieren, aber ohne Blitz.'], l: 2, ar: '„Fotografieren ist … erlaubt, aber bitte ohne Blitz.“' },
            { nr: 13, typ: 'abc', t: 'Im ersten Stock sieht man …', o: ['ein Modell der alten Stadt.', 'die Sonderausstellung.', 'das Café.'], l: 0, ar: 'نموذج للمدينة قبل 500 سنة. المعرض الخاص في الطابق الثاني.' },
            { nr: 14, typ: 'abc', t: 'In der Sonderausstellung geht es um …', o: ['Reisen nach Ägypten und in die Türkei.', 'Menschen, die in die Stadt gekommen sind.', 'die Stadt vor fünfhundert Jahren.'], l: 1, ar: 'قصص المهاجرين الذين جاؤوا إلى المدينة في الستين سنة الأخيرة.' },
            { nr: 15, typ: 'abc', t: 'Im Café …', o: ['bekommt man heute ein Getränk kostenlos.', 'muss man eine Eintrittskarte kaufen.', 'beginnt die Führung.'], l: 0, ar: '„einen Kaffee oder Tee gratis“.' }
          ] }
      ]
    } },
    h3: { aufgabe: {
      kontext: 'Sie sind in der Mittagspause und hören, wie sich zwei Kollegen unterhalten.',
      texte: [
        { titel: 'Gespräch', max: 1, lines: [
          { s: 'm', n: 'Hamid', t: 'Hallo Sarah! Darf ich mich zu dir setzen?' },
          { s: 'w', n: 'Sarah', t: 'Klar, Hamid! Wie geht es dir? Du siehst müde aus.' },
          { s: 'm', n: 'Hamid', t: 'Bin ich auch. Ich mache seit drei Wochen abends einen Kurs, und danach kann ich nicht gut schlafen.' },
          { s: 'w', n: 'Sarah', t: 'Was für einen Kurs denn?' },
          { s: 'm', n: 'Hamid', t: 'Einen Kurs für Buchhaltung. Die Firma bezahlt ihn, und wenn ich die Prüfung bestehe, kann ich in die Buchhaltung wechseln.' },
          { s: 'w', n: 'Sarah', t: 'Das ist ja toll! Dann musst du nicht mehr im Lager arbeiten.' },
          { s: 'm', n: 'Hamid', t: 'Genau. Die Arbeit im Lager ist körperlich sehr anstrengend, und mein Rücken tut oft weh. Aber der Kurs ist schwer. Die vielen Fachwörter!' },
          { s: 'w', n: 'Sarah', t: 'Das glaube ich. Weißt du was? Mein Mann ist Steuerberater. Er kann dir bestimmt ein paar Sachen erklären.' },
          { s: 'm', n: 'Hamid', t: 'Wirklich? Das wäre super. Aber ich möchte ihn nicht stören.' },
          { s: 'w', n: 'Sarah', t: 'Ach was, er macht so etwas gern. Komm doch am Sonntag zum Kaffee zu uns. Dann könnt ihr zusammen lernen.' },
          { s: 'm', n: 'Hamid', t: 'Vielen Dank! Am Sonntag kann ich aber leider nicht, da besuchen wir die Familie meiner Frau in Bielefeld. Geht es vielleicht am Samstag?' },
          { s: 'w', n: 'Sarah', t: 'Samstag ist auch gut. Sagen wir um drei? Und bring deine Frau mit, ich möchte sie gern kennenlernen.' },
          { s: 'm', n: 'Hamid', t: 'Mache ich. Sie backt bestimmt einen Kuchen. Danke, Sarah!' }
        ],
          items: [
            { nr: 16, typ: 'rf', t: 'Hamid macht den Kurs schon seit drei Monaten.', l: 'F', ar: '„seit drei Wochen“.' },
            { nr: 17, typ: 'rf', t: 'Hamid muss den Kurs selbst bezahlen.', l: 'F', ar: '„Die Firma bezahlt ihn“.' },
            { nr: 18, typ: 'rf', t: 'Hamid arbeitet im Moment im Lager.', l: 'R', ar: '„Dann musst du nicht mehr im Lager arbeiten.“' },
            { nr: 19, typ: 'rf', t: 'Hamid findet den Kurs leicht.', l: 'F', ar: '„Aber der Kurs ist schwer.“' },
            { nr: 20, typ: 'rf', t: 'Sarahs Mann kann Hamid beim Lernen helfen.', l: 'R', ar: 'زوجها مستشار ضرائب ويمكنه أن يشرح له.' },
            { nr: 21, typ: 'rf', t: 'Hamid besucht Sarah am Sonntag.', l: 'F', ar: 'الأحد عند أهل زوجته، واتفقا على السبت.' },
            { nr: 22, typ: 'rf', t: 'Hamids Frau soll auch mitkommen.', l: 'R', ar: '„Und bring deine Frau mit“.' }
          ] }
      ]
    } },
    h4: { aufgabe: {
      kontext: 'Der Moderator der Radiosendung „Familie heute“ diskutiert mit Leyla Aydın, Lehrerin aus Köln, und Peter Huber, Kinderarzt aus Wien, über das Thema „Mehrsprachig aufwachsen“.',
      personen: ['Moderator', 'Leyla Aydın', 'Peter Huber'],
      beispiel: { nr: 0, t: 'Viele Kinder in Deutschland sprechen zu Hause eine andere Sprache als Deutsch.', l: 0 },
      texte: [
        { titel: 'Diskussion', max: 2, lines: [
          { s: 'm2', n: 'Moderator', t: 'Guten Abend und willkommen bei „Familie heute“. Viele Kinder in Deutschland sprechen zu Hause eine andere Sprache als Deutsch. Darüber spreche ich heute mit Leyla Aydın, Lehrerin an einer Grundschule in Köln, und mit Peter Huber, Kinderarzt in Wien. Frau Aydın, Sie sind selbst zweisprachig aufgewachsen.' },
          { s: 'w', n: 'Leyla Aydın', t: 'Ja, mit Türkisch und Deutsch. Und ich bin sehr dankbar dafür. Wer zwei Sprachen spricht, lernt später oft leichter eine dritte oder vierte.' },
          { s: 'm2', n: 'Moderator', t: 'Herr Huber, viele Eltern haben Angst, dass ihr Kind durcheinanderkommt, wenn es zwei Sprachen gleichzeitig lernt.' },
          { s: 'm', a: 'at', n: 'Peter Huber', r: 0.95, t: 'Diese Angst höre ich in meiner Praxis jede Woche. Aber sie ist unbegründet. Kinder können problemlos zwei oder sogar drei Sprachen gleichzeitig lernen. Am Anfang mischen sie manchmal die Wörter, aber das ist ganz normal und geht vorbei.' },
          { s: 'w', n: 'Leyla Aydın', t: 'Wichtig ist nur, dass die Eltern in der Sprache mit dem Kind sprechen, die sie selbst am besten können. Wenn eine Mutter schlechtes Deutsch spricht, lernt das Kind auch schlechtes Deutsch.' },
          { s: 'm2', n: 'Moderator', t: 'Aber wie lernen die Kinder dann richtig Deutsch?' },
          { s: 'w', n: 'Leyla Aydın', t: 'Am besten im Kindergarten, mit anderen Kindern. Deshalb sollten Kinder aus mehrsprachigen Familien möglichst früh in die Kita gehen.' },
          { s: 'm', a: 'at', n: 'Peter Huber', r: 0.95, t: 'Da stimme ich zu. Ich empfehle den Eltern außerdem, viel vorzulesen – in beiden Sprachen. Und man sollte nicht zu viel Fernsehen erlauben. Sprache lernt man im Gespräch, nicht vor dem Bildschirm.' },
          { s: 'm2', n: 'Moderator', t: 'Frau Aydın, wird die Mehrsprachigkeit in den Schulen genug gefördert?' },
          { s: 'w', n: 'Leyla Aydın', t: 'Leider nein. An vielen Schulen gibt es Englisch und Französisch, aber kaum Unterricht in Türkisch oder Arabisch. Dabei wäre das für viele Kinder eine große Chance.' },
          { s: 'm', a: 'at', n: 'Peter Huber', r: 0.95, t: 'Und es würde ihnen zeigen, dass ihre Familiensprache wertvoll ist. Das ist gut für das Selbstbewusstsein.' },
          { s: 'm2', n: 'Moderator', t: 'Vielen Dank Ihnen beiden für das interessante Gespräch!' }
        ],
          items: [
            { nr: 23, typ: 'wer', t: 'Wer zwei Sprachen kann, lernt weitere Sprachen leichter.', l: 1, ar: 'آيدن: „lernt später oft leichter eine dritte oder vierte“.' },
            { nr: 24, typ: 'wer', t: 'Viele Eltern machen sich Sorgen, dass zwei Sprachen für ihr Kind zu viel sind.', l: 0, ar: 'المذيع: „viele Eltern haben Angst …“.' },
            { nr: 25, typ: 'wer', t: 'Wenn Kinder am Anfang Wörter mischen, ist das kein Problem.', l: 2, ar: 'هوبر: „das ist ganz normal und geht vorbei“.' },
            { nr: 26, typ: 'wer', t: 'Eltern sollten mit ihrem Kind in ihrer stärksten Sprache sprechen.', l: 1, ar: 'آيدن: „in der Sprache …, die sie selbst am besten können“.' },
            { nr: 27, typ: 'wer', t: 'Kinder sollten früh in den Kindergarten gehen.', l: 1, ar: 'آيدن: „möglichst früh in die Kita gehen“.' },
            { nr: 28, typ: 'wer', t: 'Kinder lernen Sprachen nicht gut vor dem Fernseher.', l: 2, ar: 'هوبر: „nicht vor dem Bildschirm“.' },
            { nr: 29, typ: 'wer', t: 'In der Schule gibt es zu wenig Unterricht in den Familiensprachen.', l: 1, ar: 'آيدن: „kaum Unterricht in Türkisch oder Arabisch“.' },
            { nr: 30, typ: 'wer', t: 'Unterricht in der Familiensprache stärkt das Selbstbewusstsein.', l: 2, ar: 'هوبر: „Das ist gut für das Selbstbewusstsein.“' }
          ] }
      ]
    } },

    // ---------------------------------------------------------------- SCHREIBEN
    s1: { aufgabe: {
      key: 'b1-s1-4',
      situation: 'Sie sind vor kurzem in eine neue Wohnung umgezogen.\nIhre Freundin Katharina hat Ihnen beim Umzug geholfen.',
      punkte: ['Bedanken Sie sich und beschreiben Sie: Wie sieht die Wohnung jetzt aus?', 'Begründen Sie: Was gefällt Ihnen an der neuen Wohnung besonders und warum?', 'Laden Sie Katharina zu einer kleinen Feier ein.'],
      situation_ar: 'انتقلت مؤخرًا إلى شقة جديدة، وساعدتك صديقتك كاتارينا في الانتقال. اشكرها وصِف الشقة الآن، وعلِّل ما يعجبك فيها أكثر، وادعُها إلى حفلة صغيرة.',
      placeholder: 'Liebe Katharina,\n\nnoch einmal vielen Dank …',
      pruefliste: ['Anrede (Liebe Katharina,)', 'Dank für die Hilfe', 'Punkt 1: wie die Wohnung jetzt aussieht', 'Punkt 2: was besonders gefällt + weil/denn', 'Punkt 3: Einladung (wann? wo?)', 'Schluss + Gruß + Name', 'immer du / dir / dich, nie Sie']
    },
    muster: {
      text: 'Liebe Katharina,\n\nnoch einmal vielen Dank für deine Hilfe beim Umzug! Ohne dich hätte ich es nicht geschafft. Inzwischen habe ich alle Kartons ausgepackt, und die Wohnung sieht schon richtig gemütlich aus. Im Wohnzimmer steht jetzt das neue Sofa, und an der Wand hängen meine Fotos aus Ägypten.\n\nAm besten gefällt mir der große Balkon, weil ich dort morgens in der Sonne frühstücken kann. Außerdem ist es hier viel ruhiger als in meiner alten Wohnung.\n\nAm Samstag, dem 14., möchte ich eine kleine Einweihungsparty machen. Hast du ab 18 Uhr Zeit? Ich koche ägyptisches Essen für dich.\n\nLiebe Grüße\nMona',
      teile: [
        ['Anrede + Dank', 'Liebe Katharina, noch einmal vielen Dank für deine Hilfe …', 'شكر مباشر، ثم Konjunktiv II: Ohne dich hätte ich …'],
        ['Punkt 1 · beschreiben', 'Inzwischen habe ich … Im Wohnzimmer steht … an der Wand hängen …', 'وصف المكان بأفعال stehen / hängen.'],
        ['Punkt 2 · begründen', 'Am besten gefällt mir …, weil … Außerdem …', 'سبب بـ weil ثم سبب ثانٍ بـ außerdem.'],
        ['Punkt 3 · einladen', 'Am Samstag … möchte ich … Hast du ab 18 Uhr Zeit?', 'دعوة واضحة بالتاريخ والوقت.'],
        ['Schluss + Gruß', 'Liebe Grüße · Mona', 'تحية ختامية غير رسمية.']
      ]
    } },
    s2: { aufgabe: {
      key: 'b1-s2-4',
      situation: 'Sie haben im Radio eine Sendung zum Thema „Arbeiten im Homeoffice – Zukunft oder Problem?“ gehört.\nIm Online-Gästebuch der Sendung finden Sie folgende Meinung:',
      forum: { seite: 'www.radio-arbeitswelt.de', titel: 'Gästebuch', datum: '11.03. 20:31 Uhr', name: 'Thomas', naechstes: '11.03. 21:02 Uhr',
        text: 'Ich arbeite seit zwei Jahren nur noch zu Hause. Kein Stau, keine Fahrtkosten, und ich kann mir die Zeit selbst einteilen. Für mich ist das perfekt. Ins Büro möchte ich nie wieder zurück!' },
      situation_ar: 'سمعت في الراديو برنامجًا بعنوان «العمل من المنزل: مستقبل أم مشكلة؟». كتب توماس أنه يعمل من البيت منذ سنتين: لا زحام ولا تكاليف مواصلات، ويقسّم وقته بنفسه، ولا يريد العودة إلى المكتب أبدًا. اكتب رأيك في نحو 80 كلمة.',
      placeholder: 'Ich kann Thomas teilweise verstehen, …',
      pruefliste: ['Keine Anrede, kein Gruß (Gästebuch)', 'Meinung gleich am Anfang', 'Grund 1 + Beispiel', 'Grund 2 oder Gegenargument', 'Schluss', 'mindestens 4 verschiedene Konnektoren', 'keine ganzen Sätze aus Thomas’ Text']
    },
    muster: {
      text: 'Ich kann Thomas teilweise verstehen. Das Homeoffice hat wirklich Vorteile, weil man keine Zeit im Verkehr verliert. Trotzdem möchte ich nicht nur zu Hause arbeiten.\n\nIm Büro kann man Probleme schnell mit den Kollegen besprechen, und man fühlt sich nicht so allein. Außerdem ist es zu Hause oft schwer, Arbeit und Freizeit zu trennen. Als ich während der Corona-Zeit im Homeoffice war, habe ich oft bis spät abends am Computer gesessen.\n\nMeiner Meinung nach ist eine Mischung am besten: zwei oder drei Tage im Büro und die anderen Tage zu Hause.',
      teile: [
        ['Meinung', 'Ich kann Thomas teilweise verstehen … Trotzdem möchte ich nicht …', 'اعتراف بنقطة صحيحة، ثم رأي واضح بـ trotzdem.'],
        ['Argumente', 'Im Büro kann man … Außerdem ist es … schwer, … zu trennen.', 'سببان مع zu + Infinitiv.'],
        ['Beispiel', 'Als ich … im Homeoffice war, habe ich …', 'تجربة شخصية بـ als + Perfekt.'],
        ['Schluss', 'Meiner Meinung nach ist eine Mischung am besten …', 'حل وسط واضح.']
      ]
    } },
    s3: { aufgabe: {
      key: 'b1-s3-4',
      situation: 'Ihre Vermieterin, Frau Roth, hat Ihnen geschrieben: Am Dienstag um 9 Uhr kommt ein Handwerker, um die Heizung zu prüfen.\nSie sind zu dieser Zeit bei der Arbeit.',
      auftrag: 'Schreiben Sie an Frau Roth. Entschuldigen Sie sich höflich, erklären Sie, warum Sie nicht zu Hause sein können, und schlagen Sie einen anderen Termin vor.',
      situation_ar: 'كتبت لك مالكة الشقة السيدة روت أن فنيًّا سيأتي يوم الثلاثاء الساعة 9 لفحص التدفئة، وأنت تكون في العمل في هذا الوقت. اكتب لها: اعتذر بأدب، واشرح لماذا لا تستطيع أن تكون في البيت، واقترح موعدًا آخر.',
      placeholder: 'Sehr geehrte Frau Roth,\n\nvielen Dank für Ihre Nachricht. Leider …',
      pruefliste: ['Sehr geehrte Frau Roth,', 'Entschuldigung (leider / Es tut mir leid)', 'Grund mit weil / denn', 'neuer Termin: Wäre es möglich, …? / Könnte …?', 'Vielen Dank für Ihr Verständnis.', 'Mit freundlichen Grüßen + Vor- und Nachname', 'immer Sie / Ihnen / Ihr (groß)']
    },
    muster: {
      text: 'Sehr geehrte Frau Roth,\n\nvielen Dank für Ihre Nachricht. Leider kann ich am Dienstag um 9 Uhr nicht zu Hause sein, weil ich von 7 bis 16 Uhr arbeite. Das tut mir sehr leid. Wäre es möglich, dass der Handwerker am Dienstag nach 17 Uhr oder am Samstagvormittag kommt?\n\nVielen Dank für Ihr Verständnis.\n\nMit freundlichen Grüßen\nMona Ibrahim',
      teile: [
        ['Anrede', 'Sehr geehrte Frau Roth,', 'تحية رسمية لامرأة: Sehr geehrte (بدون r).'],
        ['Entschuldigung + Grund', 'Leider kann ich … nicht …, weil … Das tut mir sehr leid.', 'سبب واضح ومقنع (أوقات العمل).'],
        ['Vorschlag', 'Wäre es möglich, dass …?', 'اقتراح موعدين بديلين بـ Konjunktiv II.'],
        ['Schluss', 'Vielen Dank für Ihr Verständnis. Mit freundlichen Grüßen', 'خاتمة رسمية ثم الاسم الكامل.']
      ]
    } },

    // ---------------------------------------------------------------- SPRECHEN
    sp1: { aufgabe: {
      situation: 'Ihre Kollegin Frau Weber geht nach 25 Jahren in der Firma in Rente.\nSie sollen zusammen mit Ihrer Gesprächspartnerin / Ihrem Gesprächspartner eine kleine Abschiedsfeier planen.',
      kasten: 'Abschiedsfeier für Frau Weber planen',
      punkte: ['Wann und wo feiern?', 'Essen und Getränke?', 'Welches Geschenk?', 'Wer hält eine kurze Rede?', '…'],
      situation_ar: 'زميلتكما السيدة فيبر ستتقاعد بعد 25 سنة في الشركة. خطِّطا معًا لحفلة وداع صغيرة: متى وأين؟ الطعام والمشروبات؟ أي هدية؟ من يلقي كلمة قصيرة؟ وفكرة إضافية.',
      dialog: [
        { s: 'A', t: 'Hallo Lisa! Hast du schon gehört? Frau Weber geht Ende des Monats in Rente. Wir sollen doch die Abschiedsfeier planen.', f: 'Gespräch beginnen' },
        { s: 'B', t: 'Ja, das habe ich gehört. Wann und wo sollen wir denn feiern? Was meinst du?', f: 'Nachfragen' },
        { s: 'A', t: 'Ich schlage vor, dass wir an ihrem letzten Arbeitstag feiern, also am Freitag, dem 30. Wir könnten im Besprechungsraum feiern, der ist groß genug.', f: 'Vorschlag' },
        { s: 'B', t: 'Hm, der Besprechungsraum ist nicht besonders gemütlich. Wie wäre es mit der Kantine? Dort haben wir mehr Platz und eine Küche.', f: 'Ablehnen + Gegenvorschlag' },
        { s: 'A', t: 'Stimmt, das ist besser. Und was machen wir mit dem Essen? Sollen wir etwas bestellen?', f: 'Zustimmen + Nachfragen' },
        { s: 'B', t: 'Ich fände es schöner, wenn jeder etwas mitbringt. Dann gibt es Essen aus vielen Ländern. Ich mache zum Beispiel einen Nudelsalat.', f: 'Gegenvorschlag' },
        { s: 'A', t: 'Gute Idee! Ich backe Basbousa, einen ägyptischen Kuchen. Getränke wie Saft, Wasser und Kaffee kann die Firma bezahlen.', f: 'Zustimmen + Aufgabe übernehmen' },
        { s: 'B', t: 'Einverstanden. Und was schenken wir ihr? Hast du eine Idee?', f: 'Nachfragen' },
        { s: 'A', t: 'Frau Weber arbeitet doch so gern im Garten. Wir könnten ihr einen Gutschein für ein Gartencenter schenken.', f: 'Vorschlag' },
        { s: 'B', t: 'Das finde ich super. Ich sammle das Geld bei den Kollegen. Fünf oder zehn Euro pro Person sind sicher in Ordnung.', f: 'Zustimmen + Aufgabe übernehmen' },
        { s: 'A', t: 'Und wer hält eine kleine Rede? Ich kenne Frau Weber erst seit zwei Jahren.', f: 'Nachfragen' },
        { s: 'B', t: 'Ich finde, das sollte unser Chef machen, Herr Neumann. Er arbeitet schon fast genauso lange hier wie sie.', f: 'Meinung + Vorschlag' },
        { s: 'A', t: 'Richtig. Ich frage ihn morgen. Und ich habe noch eine Idee: Wir könnten alle zusammen eine Karte mit schönen Erinnerungen an sie schreiben.', f: 'Aufgabe übernehmen + eigene Idee (…)' },
        { s: 'B', t: 'Wie schön! Dann fassen wir zusammen: Wir feiern am 30. in der Kantine, jeder bringt etwas zu essen mit, wir schenken einen Gutschein und schreiben eine Karte, und Herr Neumann hält die Rede.', f: 'Zusammenfassen' },
        { s: 'A', t: 'Genau. Ich glaube, Frau Weber wird sich sehr freuen!', f: 'Gespräch beenden' }
      ]
    } },
    sp2: { aufgabe: {
      themen: [
        { nr: 1, frage: 'Sollten Kinder ein Haustier haben?', zitat: '„Mein Sohn wünscht sich so sehr einen Hund!“', frage_ar: 'هل يجب أن يكون للأطفال حيوان أليف؟',
          folien: ['Meine persönlichen Erfahrungen', 'Haustiere in meinem Heimatland', 'Vor- und Nachteile & Meine Meinung', 'Abschluss & Dank'],
          muster: [
            'Liebe Zuhörerinnen und Zuhörer, das Thema meiner Präsentation lautet: „Sollten Kinder ein Haustier haben?“ Zuerst erzähle ich von meinen eigenen Erfahrungen. Danach berichte ich, wie das in meinem Heimatland Ägypten ist. Dann spreche ich über Vor- und Nachteile und sage meine Meinung. Zum Schluss fasse ich alles zusammen.',
            'Als Kind hatte ich keinen Hund, aber wir hatten Hühner und eine Katze auf dem Dach unseres Hauses. Ich musste jeden Morgen die Eier holen und den Tieren Wasser geben. Dabei habe ich gelernt, Verantwortung zu übernehmen. Heute haben meine Kinder zwei Wellensittiche, und sie kümmern sich jeden Tag um sie.',
            'In meinem Heimatland Ägypten haben viele Familien auf dem Land Tiere wie Hühner, Ziegen oder Esel, aber eher als Nutztiere. In den großen Städten werden Haustiere wie Katzen und Hunde immer beliebter, besonders bei jungen Familien. Viele Menschen haben aber eine kleine Wohnung, und dann ist ein Hund schwierig.',
            'Ein großer Vorteil ist, dass Kinder mit einem Haustier Verantwortung lernen. Außerdem bewegen sie sich mehr, wenn sie zum Beispiel mit dem Hund spazieren gehen. Ein Tier kann auch ein guter Freund sein, besonders für Einzelkinder. Ein Nachteil ist, dass Haustiere Geld und viel Zeit kosten. Oft verlieren Kinder nach ein paar Wochen das Interesse, und dann müssen die Eltern alles machen. Meiner Meinung nach ist ein Haustier gut für Kinder, aber die Eltern müssen vorher genau überlegen, ob sie genug Zeit und Platz haben.',
            'Damit bin ich am Ende meiner Präsentation. Zusammenfassend kann man sagen: Ein Haustier ist eine schöne Erfahrung, aber auch eine große Verantwortung für die ganze Familie. Vielen Dank fürs Zuhören! Haben Sie noch Fragen?'
          ] },
        { nr: 2, frage: 'Online einkaufen oder im Geschäft?', zitat: '„Ich bestelle fast alles im Internet – das ist einfach bequemer.“', frage_ar: 'التسوق عبر الإنترنت أم في المتجر؟',
          folien: ['Meine persönlichen Erfahrungen', 'Einkaufen in meinem Heimatland', 'Vor- und Nachteile & Meine Meinung', 'Abschluss & Dank'],
          muster: [
            'Liebe Zuhörerinnen und Zuhörer, ich möchte Ihnen heute das Thema „Online einkaufen oder im Geschäft?“ vorstellen. Meine Präsentation hat vier Teile: meine Erfahrungen, die Situation in Ägypten, Vor- und Nachteile mit meiner Meinung und zum Schluss ein kurzes Fazit.',
            'Ich kaufe Kleidung und Lebensmittel lieber im Geschäft, weil ich die Sachen sehen und anfassen möchte. Bücher und Elektrogeräte bestelle ich dagegen oft im Internet, weil sie dort günstiger sind. Einmal habe ich online eine Jacke bestellt, die viel zu klein war. Ich musste sie zurückschicken, und das hat zwei Wochen gedauert.',
            'In Ägypten gehen die meisten Menschen noch gern auf den Markt oder in kleine Geschäfte in ihrer Nähe. Dort kennt man den Verkäufer, und man kann über den Preis sprechen. Aber in den letzten Jahren bestellen auch dort immer mehr junge Leute im Internet, vor allem in Kairo. Oft bezahlt man erst bei der Lieferung.',
            'Ein Vorteil vom Online-Einkauf ist, dass man rund um die Uhr bestellen kann und Preise leicht vergleichen kann. Außerdem spart man Zeit. Auf der anderen Seite gibt es viele Pakete und viel Verpackungsmüll. Ein weiterer Nachteil ist, dass kleine Geschäfte in den Innenstädten schließen müssen. Ich finde, man sollte beides nutzen: Lebensmittel und Kleidung im Geschäft kaufen und nur manche Sachen online bestellen.',
            'Ich komme jetzt zum Schluss. Für mich ist wichtig, dass unsere Städte lebendig bleiben. Deshalb kaufe ich so oft wie möglich im Geschäft. Ich danke Ihnen für Ihre Aufmerksamkeit und beantworte gern Ihre Fragen.'
          ] }
      ]
    } },
    sp3: { aufgabe: {
      partner_thema: 2,
      rueckmeldung: 'Vielen Dank für Ihre Präsentation, sie war sehr interessant. Besonders gut hat mir Ihr Beispiel mit der Jacke gefallen. Neu war für mich, dass man in Ägypten oft erst bei der Lieferung bezahlt. Ich habe noch eine Frage: Was kaufen Sie nie im Internet?',
      rueckmeldung_teile: [['Dank', 'Vielen Dank für Ihre Präsentation …'], ['Was hat gefallen?', 'Besonders gut hat mir … gefallen.'], ['Was war neu?', 'Neu war für mich, dass …'], ['Frage', 'Ich habe noch eine Frage: Was …?']],
      fragen: [
        { wer: 'Prüferin', s: 'w', t: 'Sie haben gesagt, dass Ihre Kinder Wellensittiche haben. Wer hatte die Idee?', a: 'Die Idee hatte meine Tochter. Sie hat sich lange einen Hund gewünscht, aber unsere Wohnung ist zu klein. Deshalb haben wir uns zusammen für Wellensittiche entschieden.' },
        { wer: 'Partner', s: 'm', t: 'Würden Sie später auch einen Hund kaufen?', a: 'Vielleicht, wenn wir eine größere Wohnung mit Garten haben. Ein Hund braucht viel Platz und Bewegung. In einer kleinen Wohnung wäre das nicht gut für das Tier.' },
        { wer: 'Prüferin', s: 'w', t: 'Was sollten Eltern tun, wenn das Kind kein Interesse mehr an dem Tier hat?', a: 'Ich glaube, die Eltern sollten vorher klare Regeln machen, zum Beispiel wer füttert und wer sauber macht. Wenn das Kind trotzdem kein Interesse mehr hat, müssen die Eltern das Tier versorgen. Ein Tier darf man nicht einfach weggeben.' }
      ]
    } }
  };
})();
