/* Hannover Sprachakademie – Blog „اقرأ وتدرّب“, Niveau B1 (Themen wie Netzwerk neu B1, Kapitel 1–12; steigend von ca. 250 auf ca. 400 Wörter).
   Felder wie A2: art (Textsorte), kap (Kapitel), stimme, rollen { Name: 'w' | 'w2' | 'm' | 'm2' } für Absätze „Name: …“ (auch „Herr …“/„Frau …“).
   Fragen wie in der B1-Prüfung: rf (5), mc (4, a/b/c), luecke (3), offen (2). */
window.HA_BLOG = window.HA_BLOG || {};
window.HA_BLOG.b1 = [
{
  n: 1, kap: 1, t: 'Eine Woche an der Ostsee', ar: 'أسبوع على بحر البلطيق', thema: 'Reisen', art: 'Blog', stimme: 'm',
  bild: { datei: 'b1-01.jpg', alt: 'Strandkörbe am Strand der Ostsee', autor: 'Rosa-Maria Rinkl', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:Strandk%C3%B6rbe_in_Travem%C3%BCnde.jpg' },
  text: [
    'Liebe Leserinnen und Leser, endlich hatten wir Urlaub! Weil eine Reise nach Ägypten in diesem Sommer zu teuer war, haben wir uns für die Ostsee entschieden. Eine Kollegin hatte mir von einem kleinen Ort in der Nähe von Kiel erzählt. Also buchten wir dort eine Ferienwohnung für eine Woche.',
    'Die Fahrt mit dem Zug dauerte fast vier Stunden, denn in Hamburg mussten wir umsteigen. Obwohl der Zug ziemlich voll war, hatten wir zum Glück reservierte Plätze. Wir hatten Brote und Obst mitgenommen, sodass wir unterwegs nichts kaufen mussten. Laila war so aufgeregt, dass sie die ganze Zeit aus dem Fenster schaute.',
    'Am ersten Tag regnete es leider, deshalb besuchten wir ein Meeresmuseum. Danach wurde das Wetter aber besser. Wir lagen am Strand, bauten Sandburgen und mieteten einen Strandkorb. Das ist ein großer Sitz aus Holz und Stoff mit einem Dach, der vor Wind und Sonne schützt. So etwas kannte ich aus Ägypten nicht! Ein Strandkorb kostete etwa zehn Euro am Tag, aber das hat sich gelohnt, weil wir dort auch bei Wind gemütlich sitzen konnten.',
    'Das Wasser war allerdings viel kälter als das Mittelmeer in Alexandria. Mona ist trotzdem jeden Tag schwimmen gegangen, während ich lieber mit Laila Muscheln gesammelt habe. Am Abend aßen wir oft Fischbrötchen am Hafen und schauten den Schiffen zu.',
    'Mein Fazit: Die Ostsee ist nicht so warm wie unser Meer zu Hause, aber sie ist ruhig, sauber und nicht weit weg. Wir möchten unbedingt wiederkommen. Wo habt ihr euren letzten Urlaub verbracht? Schreibt es mir in die Kommentare!'
  ],
  woerter: [['sich entscheiden für (hat sich entschieden)', 'قرّر / اختار'], ['die Ferienwohnung, -en', 'شقة العطلات'], ['buchen', 'حجز'], ['umsteigen (ist umgestiegen)', 'غيّر وسيلة المواصلات'], ['reservieren', 'حجز (مقعدًا)'], ['aufgeregt', 'متحمّس / مضطرب'], ['der Strandkorb, die Strandkörbe', 'كرسي الشاطئ المغطّى'], ['mieten', 'استأجر'], ['schützen vor + Dativ', 'يحمي من'], ['allerdings', 'لكن / إلّا أنّ'], ['die Muschel, -n', 'الصَّدَفة'], ['der Hafen, die Häfen', 'الميناء'], ['das Fazit', 'الخلاصة'], ['verbringen (hat verbracht)', 'قضى (وقتًا)']],
  rf: [['Die Familie ist in diesem Sommer nach Ägypten gereist.', false], ['In Hamburg musste die Familie umsteigen.', true], ['Am ersten Tag war das Wetter schlecht.', true], ['Ein Strandkorb schützt vor Wind und Sonne.', true], ['Karim ist jeden Tag im Meer geschwommen.', false]],
  mc: [['Warum hat die Familie Urlaub an der Ostsee gemacht?', ['Weil eine Reise nach Ägypten zu teuer war.', 'Weil Mona die Ostsee schon kannte.', 'Weil Laila gern Fisch isst.'], 0],
       ['Was hat Laila während der Zugfahrt gemacht?', ['Sie hat geschlafen.', 'Sie hat aus dem Fenster geschaut.', 'Sie hat ein Buch gelesen.'], 1],
       ['Wie war das Wasser der Ostsee?', ['wärmer als das Mittelmeer', 'genauso warm wie das Mittelmeer', 'kälter als das Mittelmeer'], 2],
       ['Was denkt Karim am Ende über die Ostsee?', ['Sie ist zu weit weg.', 'Er möchte noch einmal hinfahren.', 'Sie ist nicht sauber.'], 1]],
  luecke: [['Die Familie hat eine ___ für eine Woche gebucht.', ['Ferienwohnung']], ['Am Abend hat die Familie oft Fischbrötchen am ___ gegessen.', ['Hafen']], ['Obwohl der Zug voll war, hatte die Familie reservierte ___.', ['Plätze']]],
  offen: [['Wohin sind Sie zuletzt gereist? Wie war die Reise?', 'Letzten Sommer bin ich mit meiner Familie nach Hurghada gefahren. Wir haben in einem Hotel am Meer gewohnt. Obwohl es sehr heiß war, hat uns die Reise gut gefallen, weil wir jeden Tag schwimmen konnten.'],
          ['Was ist für Sie im Urlaub wichtig: Ruhe, Kultur oder Abenteuer? Warum?', 'Für mich ist Ruhe am wichtigsten, weil ich im Alltag viel arbeite. Deshalb fahre ich gern ans Meer und lese am Strand. Museen besuche ich nur, wenn das Wetter schlecht ist.']]
},
{
  n: 2, kap: 1, t: 'Pannen auf Reisen', ar: 'مشكلات في السفر', thema: 'Reisen', art: 'Forum', stimme: 'm2', rollen: { Sabine: 'w', Ahmed: 'm', Lena: 'w2' },
  bild: { datei: 'b1-02.jpg', alt: 'Anzeigetafel in einem Bahnhof mit Verspätungen', autor: 'Túrelio', lizenz: 'CC BY-SA 3.0 de', quelle: 'https://commons.wikimedia.org/wiki/File:MGladbachHbfXynthia_4318.jpg' },
  text: [
    'Forum „Reisen und mehr“ – Thema der Woche: Was ist euch auf einer Reise schon einmal passiert?',
    'Sabine: Letztes Jahr wollte ich mit dem Zug nach München fahren, um meine Schwester zu besuchen. Leider hatte der Zug zwei Stunden Verspätung, sodass ich meinen Anschlusszug verpasst habe. Ich war sehr wütend, aber dann habe ich erfahren, dass man in so einem Fall einen Teil des Fahrpreises zurückbekommt. Das Formular war einfach, und nach drei Wochen war das Geld auf meinem Konto.',
    'Ahmed: Bei mir war es noch schlimmer. Als ich im Winter nach Kairo geflogen bin, ist mein Koffer nicht angekommen. Darin waren alle Geschenke für meine Familie! Am Flughafen musste ich ein Formular ausfüllen. Die Mitarbeiterin war sehr freundlich und hat mir versprochen, dass sich die Fluggesellschaft meldet. Tatsächlich brachte ein Fahrer den Koffer zwei Tage später zu meinen Eltern nach Hause. Seitdem packe ich wichtige Sachen immer ins Handgepäck. Außerdem mache ich vor jeder Reise ein Foto von meinem Koffer, damit ich ihn genau beschreiben kann.',
    'Lena: Meine Panne war eher lustig. Ich hatte ein Hotel in Wien gebucht, aber als ich dort ankam, kannte niemand meinen Namen. Erst nach einer halben Stunde haben wir den Fehler gefunden: Ich hatte das Zimmer für den falschen Monat reserviert! Zum Glück war noch ein Zimmer frei. Allerdings war es teurer als das Zimmer, das ich gebucht hatte. Seitdem lese ich jede Buchungsbestätigung zweimal.',
    'Was habt ihr erlebt? Und habt ihr Tipps, wie man solche Probleme vermeiden kann? Wir freuen uns auf eure Geschichten!'
  ],
  woerter: [['die Panne, -n', 'العطل / المشكلة المفاجئة'], ['die Verspätung, -en', 'التأخير'], ['der Anschlusszug, die Anschlusszüge', 'القطار التالي (للتحويل)'], ['verpassen', 'فاته (القطار)'], ['wütend', 'غاضب'], ['erfahren (hat erfahren)', 'علم / عرف'], ['der Fahrpreis, -e', 'ثمن التذكرة'], ['zurückbekommen', 'استردّ'], ['ausfüllen', 'ملأ (استمارة)'], ['versprechen (hat versprochen)', 'وعد'], ['die Fluggesellschaft, -en', 'شركة الطيران'], ['sich melden', 'تواصل / اتصل'], ['das Handgepäck', 'حقيبة اليد'], ['vermeiden (hat vermieden)', 'تجنّب']],
  rf: [['Sabines Zug hatte zwei Stunden Verspätung.', true], ['Sabine hat kein Geld zurückbekommen.', false], ['Ahmeds Koffer kam zwei Tage später bei seinen Eltern an.', true], ['Lena hat ihr Hotelzimmer für den falschen Monat reserviert.', true], ['Lena musste in einem anderen Hotel schlafen.', false]],
  mc: [['Warum wollte Sabine nach München fahren?', ['Sie wollte dort arbeiten.', 'Sie wollte ihre Schwester besuchen.', 'Sie wollte ein Konzert besuchen.'], 1],
       ['Was war in Ahmeds Koffer?', ['Geschenke für seine Familie', 'wichtige Dokumente', 'sein Laptop'], 0],
       ['Was macht Ahmed seit dieser Reise anders?', ['Er fliegt nicht mehr.', 'Er reist ohne Koffer.', 'Er packt wichtige Sachen ins Handgepäck.'], 2],
       ['Wie war Lenas neues Zimmer?', ['billiger', 'teurer', 'kleiner'], 1]],
  luecke: [['Wegen der Verspätung hat Sabine ihren ___ verpasst.', ['Anschlusszug']], ['Am Flughafen musste Ahmed ein ___ ausfüllen.', ['Formular']], ['Im Hotel in Wien kannte niemand Lenas ___.', ['Namen']]],
  offen: [['Ist Ihnen auf einer Reise schon einmal etwas passiert? Erzählen Sie.', 'Ja, einmal ist mein Bus nach Alexandria kaputtgegangen. Wir mussten zwei Stunden auf einen anderen Bus warten. Obwohl es sehr heiß war, haben die Leute zusammen gegessen und gelacht. Am Ende war es eigentlich eine schöne Erinnerung.'],
          ['Welche Tipps haben Sie für eine Reise ohne Probleme?', 'Man sollte alle Buchungen noch einmal genau prüfen. Außerdem ist es sinnvoll, wichtige Sachen ins Handgepäck zu packen. Wenn man mit dem Zug fährt, sollte man genug Zeit zum Umsteigen einplanen.']]
},
{
  n: 3, kap: 1, t: 'Mit einem Ticket durch ganz Deutschland', ar: 'بتذكرة واحدة عبر ألمانيا كلّها', thema: 'Verkehr', art: 'Informationstext', stimme: 'w',
  bild: { datei: 'b1-03.jpg', alt: 'Ein Regionalzug in Niedersachsen', autor: 'Oxfordian Kissuth', lizenz: 'CC BY-SA 3.0', quelle: 'https://commons.wikimedia.org/wiki/File:Erixx_-_Der_Heidesprinter.jpg' },
  text: [
    'Seit Mai 2023 gibt es in Deutschland das Deutschlandticket. Mit diesem Ticket kann man einen ganzen Monat lang so oft fahren, wie man möchte – und zwar nicht nur in der eigenen Stadt, sondern in ganz Deutschland.',
    'Das Ticket gilt für alle Busse, Straßenbahnen, U-Bahnen und S-Bahnen. Außerdem darf man damit Regionalzüge benutzen, zum Beispiel den RE oder die RB. Schnelle Fernzüge wie der ICE oder der IC sind allerdings nicht inbegriffen. Wer also schnell von Hannover nach München fahren möchte, muss eine extra Fahrkarte kaufen. Mit Regionalzügen dauert die Reise zwar länger, aber sie ist deutlich günstiger.',
    'Das Deutschlandticket ist ein Abonnement. Man bestellt es online oder in einem Kundenzentrum und bekommt es meistens als Handyticket in einer App oder als Chipkarte. Das Abo läuft jeden Monat automatisch weiter, man kann es aber monatlich kündigen. Wichtig: Das Ticket ist persönlich. Man darf es also nicht an Freunde oder Kollegen weitergeben.',
    'Für viele Berufstätige gibt es außerdem ein Jobticket. Dabei bezahlt der Arbeitgeber einen Teil des Preises. Wer jeden Tag mit der Bahn zur Arbeit pendelt, kann so viel Geld sparen. Es lohnt sich deshalb, in der Firma danach zu fragen. Auch Studierende bekommen das Ticket oft günstiger.',
    'Viele Menschen sind begeistert, weil sie mit dem Ticket Geld sparen und gleichzeitig etwas für die Umwelt tun. Kritiker sagen aber, dass die Züge vor allem am Wochenende oft sehr voll sind. Unser Tipp: Planen Sie Ausflüge möglichst an Wochentagen. Den aktuellen Preis finden Sie auf der Internetseite der Deutschen Bahn oder Ihres Verkehrsverbundes.'
  ],
  woerter: [['gelten (hat gegolten)', 'يكون صالحًا / ساريًا'], ['die Straßenbahn, -en', 'الترام'], ['der Regionalzug, die Regionalzüge', 'القطار الإقليمي'], ['der Fernzug, die Fernzüge', 'قطار المسافات الطويلة'], ['inbegriffen', 'مشمول'], ['günstig', 'رخيص / مناسب السعر'], ['das Abonnement (das Abo), -s', 'الاشتراك'], ['kündigen', 'ألغى (الاشتراك)'], ['persönlich', 'شخصي'], ['weitergeben (hat weitergegeben)', 'أعطى لشخص آخر'], ['der Arbeitgeber, -', 'صاحب العمل'], ['sich lohnen', 'يستحقّ / يفيد'], ['begeistert', 'متحمّس جدًّا'], ['der Ausflug, die Ausflüge', 'الرحلة القصيرة'], ['sparen', 'وفّر']],
  rf: [['Mit dem Deutschlandticket kann man nur in der eigenen Stadt fahren.', false], ['Mit dem Ticket darf man auch Regionalzüge benutzen.', true], ['Der ICE ist im Deutschlandticket inbegriffen.', false], ['Man kann das Abo jeden Monat kündigen.', true], ['Man darf das Ticket einem Freund geben.', false]],
  mc: [['Was muss man tun, wenn man mit dem ICE fahren möchte?', ['nichts – das Ticket gilt auch dort', 'eine extra Fahrkarte kaufen', 'das Ticket im Kundenzentrum zeigen'], 1],
       ['Was ist ein Jobticket?', ['ein Ticket nur für Fernzüge', 'ein Ticket, für das der Arbeitgeber einen Teil bezahlt', 'ein Ticket nur für Studierende'], 1],
       ['Was kritisieren manche Menschen?', ['Die Züge sind am Wochenende oft voll.', 'Das Ticket gibt es nur als Chipkarte.', 'Das Ticket gilt nicht in Bussen.'], 0],
       ['Was empfiehlt der Text?', ['Ausflüge am Wochenende planen', 'Ausflüge möglichst an Wochentagen planen', 'nur mit dem ICE fahren'], 1]],
  luecke: [['Das Deutschlandticket gibt es seit Mai ___.', ['2023']], ['Das Ticket ist ein ___ und läuft jeden Monat weiter.', ['Abonnement', 'Abo']], ['Viele Menschen sparen mit dem Ticket ___.', ['Geld']]],
  offen: [['Welche Verkehrsmittel benutzen Sie im Alltag? Warum?', 'Ich fahre meistens mit der Straßenbahn zur Arbeit, weil sie schnell und günstig ist. Am Wochenende nehme ich manchmal das Fahrrad, wenn das Wetter schön ist.'],
          ['Wie ist der öffentliche Verkehr in Ihrem Heimatland?', 'In meinem Heimatland Ägypten fahren viele Menschen mit Minibussen oder in Kairo mit der Metro. Die Metro ist billig, aber oft sehr voll. Ein Ticket für das ganze Land wie das Deutschlandticket gibt es bei uns nicht.']]
},
{
  n: 4, kap: 2, t: 'Kleine Erfindungen, große Wirkung', ar: 'اختراعات صغيرة وتأثير كبير', thema: 'Erfindungen', art: 'Informationstext', stimme: 'm',
  bild: { datei: 'b1-04.jpg', alt: 'Melitta Bentz, die Erfinderin des Kaffeefilters', autor: 'unbekannt', lizenz: 'Public domain', quelle: 'https://commons.wikimedia.org/wiki/File:Melitta_Bentz.jpg' },
  text: [
    'Manche Dinge benutzen wir jeden Tag, ohne darüber nachzudenken. Dabei steckt hinter vielen von ihnen eine interessante Geschichte. Wir stellen Ihnen drei Erfindungen aus Deutschland vor, die man heute in fast jedem Haushalt findet.',
    'Der Kaffeefilter: Im Jahr 1908 ärgerte sich die Hausfrau Melitta Bentz aus Dresden darüber, dass ihr Kaffee immer bitter schmeckte und voller Kaffeepulver war. Deshalb machte sie mit einem Nagel kleine Löcher in den Boden eines Topfes. In diesen Topf legte sie ein Blatt Löschpapier aus dem Schulheft ihres Sohnes. Das Ergebnis war ein klarer Kaffee ohne Pulver. Noch im selben Jahr meldete sie ihre Idee als Patent an und gründete eine Firma, die es bis heute gibt.',
    'Die Thermosflasche: Wer im Winter heißen Tee mit zur Arbeit nehmen möchte, braucht eine Thermosflasche. Der Glastechniker Reinhold Burger aus Berlin ließ sie 1903 patentieren. Die Flasche hat zwei Wände, zwischen denen fast keine Luft ist. Dadurch bleiben Getränke stundenlang heiß oder kalt. Heute gibt es Thermosflaschen in vielen Farben und Größen.',
    'Der Dübel: Wer schon einmal ein Regal an die Wand gehängt hat, kennt ihn. Der Erfinder Artur Fischer entwickelte 1958 einen Dübel aus Kunststoff, mit dem Schrauben sicher in der Wand halten. Fischer war ein echtes Erfindergenie: Im Laufe seines Lebens meldete er über 1000 Patente an.',
    'Alle drei Erfindungen zeigen, dass man kein Wissenschaftler sein muss, um etwas Praktisches zu erfinden. Oft beginnt alles mit einem kleinen Problem im Alltag. Vielleicht hatten auch Sie schon einmal eine Idee, die das Leben leichter machen könnte? Dann schreiben Sie sie am besten sofort auf!'
  ],
  woerter: [['die Erfindung, -en', 'الاختراع'], ['nachdenken über + Akk. (hat nachgedacht)', 'فكّر في'], ['der Haushalt, -e', 'المنزل / الأسرة'], ['sich ärgern über + Akk.', 'انزعج من'], ['bitter', 'مُرّ'], ['das Loch, die Löcher', 'الثقب'], ['das Ergebnis, -se', 'النتيجة'], ['ein Patent anmelden', 'سجّل براءة اختراع'], ['gründen', 'أسّس'], ['die Wand, die Wände', 'الحائط'], ['das Getränk, -e', 'المشروب'], ['entwickeln', 'طوّر'], ['der Kunststoff, -e', 'البلاستيك'], ['die Schraube, -n', 'المسمار اللولبي'], ['praktisch', 'عملي']],
  rf: [['Melitta Bentz kam aus Dresden.', true], ['Melitta Bentz war Wissenschaftlerin.', false], ['Die Firma von Melitta Bentz gibt es heute nicht mehr.', false], ['In einer Thermosflasche bleiben Getränke lange heiß oder kalt.', true], ['Artur Fischer hat nur eine einzige Erfindung gemacht.', false]],
  mc: [['Warum hat Melitta Bentz den Kaffeefilter erfunden?', ['Weil sie Geld brauchte.', 'Weil ihr Kaffee immer bitter war.', 'Weil ihr Sohn Kaffee trinken wollte.'], 1],
       ['Woher hatte sie das Papier für den Filter?', ['aus einer Zeitung', 'aus dem Schulheft ihres Sohnes', 'aus einem Geschäft'], 1],
       ['Warum bleiben Getränke in der Thermosflasche warm?', ['Weil die Flasche aus Metall ist.', 'Weil zwischen den zwei Wänden fast keine Luft ist.', 'Weil die Flasche sehr groß ist.'], 1],
       ['Was ist die wichtigste Aussage des Textes?', ['Nur Wissenschaftler können etwas erfinden.', 'Viele Erfindungen beginnen mit einem kleinen Problem im Alltag.', 'Alle Erfindungen kommen aus Berlin.'], 1]],
  luecke: [['Melitta Bentz hat ihre Idee als ___ angemeldet.', ['Patent']], ['Artur Fischer hat einen Dübel aus ___ entwickelt.', ['Kunststoff']], ['Mit einem Dübel halten ___ sicher in der Wand.', ['Schrauben']]],
  offen: [['Welche Erfindung finden Sie besonders wichtig? Warum?', 'Ich finde die Waschmaschine besonders wichtig, weil sie uns viel Zeit spart. Früher mussten die Menschen alles mit der Hand waschen. Das war sehr anstrengend.'],
          ['Welchen Gegenstand benutzen Sie jeden Tag? Beschreiben Sie ihn.', 'Ich benutze jeden Tag mein Handy. Es ist klein und praktisch. Damit telefoniere ich mit meiner Familie in Ägypten, lese Nachrichten und lerne Deutsch mit einer App.']]
},
{
  n: 5, kap: 2, t: 'Online bestellen oder im Laden kaufen?', ar: 'الطلب عبر الإنترنت أم الشراء من المتجر؟', thema: 'Einkaufen', art: 'Forum', stimme: 'w', rollen: { Tobias: 'm', Brigitte: 'w2', Mona: 'w', Yusuf: 'm2' },
  bild: { datei: 'b1-05.jpg', alt: 'Ein Lieferwagen für Pakete', autor: 'Biontologist', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:DHL-elektrisch1.jpg' },
  text: [
    'Forum „Alltag in Deutschland“ – Frage der Woche: Kauft ihr lieber online oder im Geschäft?',
    'Tobias: Ich bestelle fast alles online, weil ich nach der Arbeit keine Lust habe, durch die Stadt zu laufen. Im Internet kann man die Preise schnell vergleichen und findet oft günstige Angebote. Außerdem lese ich gern die Bewertungen von anderen Kunden, bevor ich mich entscheide. Wenn mir etwas nicht gefällt, schicke ich es einfach zurück. Das ist meistens kostenlos.',
    'Brigitte: Ich kaufe lieber im Geschäft. Ich möchte die Sachen anfassen und Kleidung anprobieren, bevor ich sie kaufe. Im Geschäft bekomme ich außerdem eine persönliche Beratung, die mir oft sehr hilft. Ich finde es auch wichtig, die kleinen Läden in unserer Stadt zu unterstützen. Wenn alle nur noch online bestellen, gibt es bald keine Geschäfte mehr in der Innenstadt. Und ehrlich gesagt: Die vielen Pakete sind auch schlecht für die Umwelt.',
    'Mona: Bei mir ist es unterschiedlich. Lebensmittel und Kleidung kaufe ich im Geschäft, technische Geräte dagegen meistens online. Letzten Monat habe ich allerdings eine schlechte Erfahrung gemacht: Ich hatte einen Mixer bestellt, aber das Paket kam nicht bei mir an. Der Paketbote hatte es bei einem Nachbarn abgegeben, den ich nicht kannte. Zum Glück hat er es mir am nächsten Tag gebracht.',
    'Yusuf: Ich bin Azubi und habe nicht viel Geld. Deshalb kaufe ich oft gebrauchte Sachen auf Flohmärkten oder im Internet. Mein Fahrrad hat zum Beispiel nur 80 Euro gekostet und funktioniert super. Vorher habe ich es natürlich genau getestet und mit dem Verkäufer über den Preis gesprochen.',
    'Wie ist es bei euch? Schreibt uns eure Meinung!'
  ],
  woerter: [['bestellen', 'طلب (شراء)'], ['das Geschäft, -e / der Laden, die Läden', 'المتجر / المحل'], ['vergleichen (hat verglichen)', 'قارن'], ['das Angebot, -e', 'العرض'], ['die Bewertung, -en', 'التقييم'], ['zurückschicken', 'أعاد الإرسال'], ['kostenlos', 'مجّاني'], ['anfassen', 'لمس'], ['anprobieren', 'قاس (ملابس)'], ['unterstützen', 'دعم'], ['die Innenstadt, die Innenstädte', 'وسط المدينة'], ['das Gerät, -e', 'الجهاز'], ['abgeben (hat abgegeben)', 'سلّم'], ['gebraucht', 'مستعمل'], ['der Flohmarkt, die Flohmärkte', 'سوق الأشياء المستعملة']],
  rf: [['Tobias vergleicht im Internet die Preise.', true], ['Tobias muss für Rücksendungen meistens viel bezahlen.', false], ['Brigitte möchte Kleidung vor dem Kauf anprobieren.', true], ['Monas Paket ist verloren gegangen.', false], ['Yusuf kauft oft gebrauchte Sachen.', true]],
  mc: [['Warum bestellt Tobias online?', ['Weil er nach der Arbeit nicht in die Stadt gehen möchte.', 'Weil es in seiner Stadt keine Geschäfte gibt.', 'Weil er gern Pakete bekommt.'], 0],
       ['Was befürchtet Brigitte?', ['Dass die Preise im Geschäft steigen.', 'Dass es bald keine Geschäfte mehr in der Innenstadt gibt.', 'Dass sie keine Bewertungen lesen kann.'], 1],
       ['Was kauft Mona meistens online?', ['Lebensmittel', 'Kleidung', 'technische Geräte'], 2],
       ['Warum kauft Yusuf gebrauchte Sachen?', ['Weil er nicht viel Geld hat.', 'Weil er Flohmärkte langweilig findet.', 'Weil neue Sachen schlecht funktionieren.'], 0]],
  luecke: [['Tobias liest gern die ___ von anderen Kunden.', ['Bewertungen']], ['Der Paketbote hat Monas Paket bei einem ___ abgegeben.', ['Nachbarn']], ['Yusufs Fahrrad hat nur 80 ___ gekostet.', ['Euro']]],
  offen: [['Kaufen Sie lieber online oder im Geschäft? Warum?', 'Ich kaufe lieber im Geschäft, weil ich die Sachen sehen und anfassen möchte. Nur Bücher bestelle ich manchmal online, weil das schneller geht.'],
          ['Wie kaufen die Menschen in Ihrem Heimatland ein?', 'In meinem Heimatland Ägypten kaufen viele Menschen auf dem Markt oder in kleinen Läden in der Nachbarschaft ein. Man kennt den Verkäufer persönlich und kann manchmal über den Preis sprechen. Online-Shopping wird aber auch immer beliebter.']]
},
{
  n: 6, kap: 2, t: 'Eine Reklamation per E-Mail', ar: 'شكوى بالبريد الإلكتروني', thema: 'Reklamation', art: 'E-Mail', stimme: 'm',
  bild: { datei: 'b1-06.jpg', alt: 'Eine Waschmaschine im Badezimmer', autor: 'Tokyo538', lizenz: 'CC0', quelle: 'https://commons.wikimedia.org/wiki/File:Hitachi_Washer-dryer_BD-SV120KL.jpg' },
  text: [
    'Betreff: Reklamation – Waschmaschine, Bestellnummer 48213',
    'Sehr geehrte Damen und Herren,',
    'am 3. März habe ich in Ihrem Online-Shop eine Waschmaschine des Modells „Clean 7“ bestellt. Sie wurde eine Woche später geliefert und von Ihrem Techniker angeschlossen. Leider bin ich mit dem Gerät überhaupt nicht zufrieden.',
    'Ich habe die Maschine immer genau nach der Bedienungsanleitung benutzt. Trotzdem ist schon nach zehn Tagen zum ersten Mal Wasser aus der Maschine gelaufen. Inzwischen passiert das bei jedem Waschgang, sodass der Boden in unserem Bad jedes Mal nass ist. Außerdem macht die Maschine beim Schleudern sehr laute Geräusche. Weil wir in einem Mehrfamilienhaus wohnen, haben sich die Nachbarn schon beschwert.',
    'Da das Gerät noch Garantie hat, bitte ich Sie, mir so schnell wie möglich eine neue Waschmaschine zu liefern. Falls das nicht möglich ist, möchte ich den Kaufpreis von 449 Euro zurückbekommen. Könnten Sie mir bitte bis Ende nächster Woche mitteilen, wie es weitergeht?',
    'Eine Kopie der Rechnung und zwei Fotos habe ich an diese E-Mail angehängt. Für Ihre Hilfe danke ich Ihnen im Voraus.',
    'Mit freundlichen Grüßen',
    'Karim Hassan',
    'Zwei Tage später bekam Karim diese Antwort:',
    'Sehr geehrter Herr Hassan,',
    'vielen Dank für Ihre Nachricht. Es tut uns sehr leid, dass Sie Probleme mit Ihrer Waschmaschine haben. Selbstverständlich bekommen Sie ein neues Gerät. Unser Techniker kommt am Donnerstag zwischen 8 und 12 Uhr zu Ihnen, bringt die neue Maschine und nimmt die alte mit. Bitte teilen Sie uns kurz mit, ob dieser Termin für Sie passt. Wir möchten uns noch einmal für die Probleme entschuldigen. Als kleines Dankeschön für Ihre Geduld schenken wir Ihnen außerdem einen Gutschein über 20 Euro.',
    'Mit freundlichen Grüßen',
    'Ihr Kundenservice'
  ],
  woerter: [['die Reklamation, -en', 'الشكوى (من منتج معيب)'], ['liefern', 'وصّل / سلّم'], ['anschließen (hat angeschlossen)', 'ركّب / وصّل'], ['zufrieden mit + Dativ', 'راضٍ عن'], ['die Bedienungsanleitung, -en', 'دليل الاستخدام'], ['inzwischen', 'في الأثناء / الآن'], ['der Waschgang, die Waschgänge', 'دورة الغسيل'], ['schleudern', 'عصر (في الغسالة)'], ['das Geräusch, -e', 'الصوت / الضجيج'], ['sich beschweren', 'اشتكى'], ['die Garantie, -n', 'الضمان'], ['mitteilen', 'أبلغ'], ['die Rechnung, -en', 'الفاتورة'], ['anhängen', 'أرفق'], ['selbstverständlich', 'بالطبع']],
  rf: [['Karim hat die Waschmaschine in einem Geschäft gekauft.', false], ['Ein Techniker hat die Maschine angeschlossen.', true], ['Die Maschine verliert bei jedem Waschgang Wasser.', true], ['Die Garantie für das Gerät ist schon abgelaufen.', false], ['Der Techniker bringt am Donnerstag eine neue Maschine.', true]],
  mc: [['Was ist das Problem mit der Waschmaschine?', ['Sie wäscht nicht sauber.', 'Sie verliert Wasser und ist sehr laut.', 'Sie geht nicht an.'], 1],
       ['Warum haben sich die Nachbarn beschwert?', ['Weil die Maschine sehr laut ist.', 'Weil Wasser in ihre Wohnung läuft.', 'Weil Karim nachts wäscht.'], 0],
       ['Was möchte Karim?', ['eine Reparatur', 'eine neue Maschine oder sein Geld zurück', 'einen Gutschein'], 1],
       ['Was soll Karim dem Kundenservice mitteilen?', ['ob der Termin passt', 'wie viel die Maschine gekostet hat', 'wann er die Maschine bestellt hat'], 0]],
  luecke: [['Karim hat eine Kopie der ___ angehängt.', ['Rechnung']], ['Die Maschine hat noch ___. Deshalb möchte Karim ein neues Gerät.', ['Garantie']], ['Der Kundenservice schreibt: „Es tut uns sehr ___.“', ['leid']]],
  offen: [['Haben Sie schon einmal etwas reklamiert? Was ist passiert?', 'Ja, ich habe einmal ein Handy gekauft, aber der Akku war nach zwei Wochen kaputt. Ich bin mit der Rechnung ins Geschäft gegangen. Weil das Handy noch Garantie hatte, habe ich ein neues bekommen.'],
          ['Was sollte man bei einer Reklamation immer haben?', 'Man sollte immer die Rechnung oder den Kassenbon haben. Außerdem ist es gut, Fotos von dem Problem zu machen. Dann kann der Verkäufer das Problem besser verstehen.']]
},
{
  n: 7, kap: 3, t: 'Früher und heute – Herr Lange erzählt', ar: 'الماضي والحاضر: السيد لانغه يحكي', thema: 'Veränderungen', art: 'Interview', stimme: 'w', rollen: { Karim: 'm', 'Herr Lange': 'm2' },
  bild: { datei: 'b1-07.jpg', alt: 'Die Kröpcke-Uhr in der Fußgängerzone von Hannover', autor: 'ChristianSchd', lizenz: 'CC BY-SA 3.0', quelle: 'https://commons.wikimedia.org/wiki/File:Kroepcke_square_Hanover_Germany_a.jpg' },
  text: [
    'Für unsere Serie „Früher und heute“ hat Karim seinen Nachbarn Herrn Lange besucht. Herr Lange ist 74 Jahre alt und hat sein ganzes Leben in Hannover verbracht.',
    'Karim: Herr Lange, wie sah Hannover aus, als Sie ein Kind waren?',
    'Herr Lange: Ganz anders als heute! Als ich geboren wurde, war der Krieg erst sieben Jahre vorbei. Viele Häuser waren noch kaputt, und überall wurde gebaut. Wir Kinder spielten oft zwischen den Ruinen, obwohl unsere Eltern das verboten hatten.',
    'Karim: Und wie war das Leben im Alltag?',
    'Herr Lange: Wir hatten viel weniger als die Kinder heute. Einen Fernseher bekamen meine Eltern erst, als ich zwölf war. Am Samstagabend saß dann die halbe Nachbarschaft in unserem Wohnzimmer, um gemeinsam fernzusehen. Telefonieren konnten wir nur bei der Post oder bei einem Nachbarn, der ein Telefon hatte.',
    'Karim: Was hat sich in der Stadt am meisten verändert?',
    'Herr Lange: Der Verkehr! Früher fuhren durch die Innenstadt Straßenbahnen und viele Autos. In den Sechziger- und Siebzigerjahren baute man dann die Tunnel für die Stadtbahn, und heute ist die Innenstadt eine große Fußgängerzone. Außerdem ist Hannover viel internationaler geworden. Damals kannte ich kaum Menschen aus anderen Ländern. Heute habe ich Nachbarn aus Ägypten, Syrien und der Türkei.',
    'Karim: Finden Sie, dass früher alles besser war?',
    'Herr Lange: Nein, überhaupt nicht. Manches vermisse ich zwar, zum Beispiel die Ruhe auf den Straßen. Aber das Leben ist heute bequemer, und ich finde es schön, dass ich so viele verschiedene Menschen kennenlerne. Und Ihr Koschari ist übrigens das beste Essen in unserem ganzen Haus!',
    'Karim: Vielen Dank für das Gespräch, Herr Lange! Nächste Woche koche ich wieder für Sie.'
  ],
  woerter: [['aussehen (sah aus, hat ausgesehen)', 'بدا / كان شكله'], ['vorbei sein', 'انتهى'], ['die Ruine, -n', 'الأطلال / المبنى المهدّم'], ['verbieten (hat verboten)', 'منع'], ['der Fernseher, -', 'جهاز التلفزيون'], ['die Nachbarschaft', 'الجيران / الحيّ'], ['sich verändern', 'تغيّر'], ['der Verkehr', 'المرور / حركة السير'], ['der Tunnel, -', 'النفق'], ['die Fußgängerzone, -n', 'منطقة المشاة'], ['international', 'دولي / متعدّد الجنسيات'], ['kaum', 'بالكاد / تقريبًا لا'], ['vermissen', 'افتقد'], ['bequem', 'مريح'], ['übrigens', 'بالمناسبة']],
  rf: [['Herr Lange wohnt erst seit ein paar Jahren in Hannover.', false], ['Als Herr Lange ein Kind war, waren viele Häuser kaputt.', true], ['Die Familie von Herrn Lange hatte schon früh ein Telefon.', false], ['Heute ist die Innenstadt von Hannover eine Fußgängerzone.', true], ['Herr Lange findet, dass früher alles besser war.', false]],
  mc: [['Wo spielten die Kinder damals oft?', ['im Park', 'zwischen den Ruinen', 'in der Schule'], 1],
       ['Warum kamen die Nachbarn am Samstagabend?', ['um gemeinsam fernzusehen', 'um zu telefonieren', 'um zusammen zu essen'], 0],
       ['Was hat sich laut Herrn Lange am meisten verändert?', ['das Essen', 'der Verkehr', 'das Wetter'], 1],
       ['Was vermisst Herr Lange?', ['die Ruhe auf den Straßen', 'die Straßenbahnen', 'die Post'], 0]],
  luecke: [['Herr Lange ist ___ Jahre alt.', ['74', 'vierundsiebzig']], ['Seine Eltern bekamen einen ___, als er zwölf war.', ['Fernseher']], ['Herr Lange findet das Leben heute ___.', ['bequemer']]],
  offen: [['Was hat sich in Ihrer Heimatstadt in den letzten Jahren verändert?', 'In meiner Heimatstadt Kairo gibt es heute viel mehr Autos und neue Brücken. Außerdem wurden neue Metrolinien gebaut. Früher war es ruhiger, aber heute kann man schneller von einem Stadtteil in den anderen fahren.'],
          ['Was haben Ihnen Ihre Großeltern von früher erzählt?', 'Meine Großmutter hat erzählt, dass sie als Kind keinen Fernseher hatte. Am Abend saß die ganze Familie zusammen und hörte Radio. Sie sagt, dass die Menschen damals mehr Zeit füreinander hatten.']]
},
{
  n: 8, kap: 3, t: 'Mit 51 noch einmal neu anfangen', ar: 'بداية جديدة في سنّ الحادية والخمسين', thema: 'Neuanfang', art: 'Zeitungsartikel', stimme: 'w',
  bild: { datei: 'b1-08.jpg', alt: 'Ein heller Gruppenraum in einem Kindergarten', autor: 'MIKI Yoshihito', lizenz: 'CC BY 2.0', quelle: 'https://commons.wikimedia.org/wiki/File:Kindergarten._(7929825032).jpg' },
  text: [
    'Mit 51 Jahren noch einmal zur Schule gehen? Für Nadia Fawzi ist das ganz normal. Die gebürtige Ägypterin macht zurzeit eine Ausbildung zur Erzieherin – zusammen mit Mitschülerinnen, die ihre Töchter sein könnten.',
    'In Assiut arbeitete Nadia Fawzi über 20 Jahre lang als Grundschullehrerin. Als ihr Mann vor vier Jahren eine Stelle in Hannover bekam, entschied sich die Familie für den Umzug. Ihre beiden Söhne fanden in der Schule schnell Freunde. „Am Anfang war das sehr schwer für mich“, erzählt sie. „Ich hatte in Ägypten einen Beruf, den ich liebte, und plötzlich konnte ich nicht einmal beim Bäcker richtig Brot bestellen.“',
    'Doch sie gab nicht auf. Zuerst besuchte sie einen Integrationskurs, danach einen B2-Kurs. Abends übte sie mit Hörbüchern und deutschen Serien. Weil ihr ägyptischer Abschluss in Deutschland nicht vollständig anerkannt wurde, konnte sie nicht als Lehrerin arbeiten. Eine Beraterin vom Jobcenter empfahl ihr deshalb eine Ausbildung zur Erzieherin. „Ich habe sofort Ja gesagt, denn ich arbeite gern mit Kindern“, sagt sie lächelnd.',
    'Die Ausbildung dauert drei Jahre. An drei Tagen pro Woche arbeitet Nadia Fawzi in einer Kita, an zwei Tagen lernt sie in der Berufsschule. Die Arbeit in der Kita gefällt ihr dabei am besten. Besonders schwierig findet sie die vielen Fachbegriffe und die schriftlichen Prüfungen. „Ich lerne jeden Abend zwei Stunden, während mein Mann das Abendessen kocht“, erzählt sie und lacht.',
    'Ihre Kolleginnen in der Kita schätzen ihre Erfahrung. „Nadia bleibt immer ruhig, auch wenn zehn Kinder gleichzeitig weinen“, sagt die Leiterin der Kita. Und was rät Nadia Fawzi anderen Menschen, die neu anfangen wollen? „Haben Sie keine Angst vor Fehlern. Man ist nie zu alt, um etwas Neues zu lernen.“'
  ],
  woerter: [['gebürtig', 'أصلًا / من مواليد'], ['die Ausbildung zur Erzieherin', 'التدريب المهني لتصبح مربّية أطفال'], ['die Stelle, -n', 'الوظيفة'], ['der Umzug, die Umzüge', 'الانتقال (إلى سكن آخر)'], ['aufgeben (hat aufgegeben)', 'استسلم'], ['der Abschluss, die Abschlüsse', 'الشهادة / المؤهّل'], ['anerkennen (hat anerkannt)', 'اعترف بـ / عادل (شهادة)'], ['die Beraterin, -nen', 'المستشارة'], ['empfehlen (hat empfohlen)', 'نصح / أوصى'], ['die Berufsschule, -n', 'المدرسة المهنية'], ['der Fachbegriff, -e', 'المصطلح المتخصّص'], ['schriftlich', 'كتابي'], ['schätzen', 'قدّر'], ['die Erfahrung, -en', 'الخبرة'], ['raten (hat geraten)', 'نصح']],
  rf: [['Nadia Fawzi war in Ägypten Lehrerin.', true], ['Die Familie kam nach Deutschland, weil Nadia eine Stelle gefunden hatte.', false], ['Nadias Abschluss wurde in Deutschland vollständig anerkannt.', false], ['Nadia arbeitet an drei Tagen pro Woche in einer Kita.', true], ['Nadia lernt jeden Abend zwei Stunden.', true]],
  mc: [['Was war für Nadia am Anfang schwer?', ['Sie konnte nicht einmal richtig Brot bestellen.', 'Sie hatte keine Wohnung.', 'Sie wollte nicht mit Kindern arbeiten.'], 0],
       ['Wer hat ihr die Ausbildung empfohlen?', ['ihr Mann', 'eine Beraterin vom Jobcenter', 'eine Lehrerin im Integrationskurs'], 1],
       ['Was findet Nadia in der Ausbildung besonders schwierig?', ['die Arbeit mit Kindern', 'die Fachbegriffe und die schriftlichen Prüfungen', 'den Weg zur Kita'], 1],
       ['Was sagt die Leiterin der Kita über Nadia?', ['Sie bleibt immer ruhig.', 'Sie kommt oft zu spät.', 'Sie spricht zu wenig.'], 0]],
  luecke: [['Nadia Fawzi ist ___ Jahre alt.', ['51', 'einundfünfzig']], ['Die Ausbildung dauert drei ___.', ['Jahre']], ['„Man ist nie zu ___, um etwas Neues zu lernen.“', ['alt']]],
  offen: [['Möchten Sie in Deutschland in Ihrem alten Beruf arbeiten oder etwas Neues lernen? Warum?', 'Ich möchte gern wieder als Buchhalter arbeiten, weil ich in Ägypten zehn Jahre Erfahrung gesammelt habe. Deshalb lasse ich meinen Abschluss anerkennen. Wenn das nicht klappt, mache ich eine Weiterbildung.'],
          ['Was war für Sie am Anfang in Deutschland besonders schwer?', 'Am Anfang war die Sprache besonders schwer für mich. Ich habe die Leute im Bus und beim Arzt kaum verstanden. Aber nach dem Integrationskurs ist es viel besser geworden.']]
},
{
  n: 9, kap: 4, t: 'So klappt das Vorstellungsgespräch', ar: 'هكذا تنجح في مقابلة العمل', thema: 'Bewerbung', art: 'Ratgeber', stimme: 'm',
  bild: { datei: 'b1-09.jpg', alt: 'Ein heller Besprechungsraum mit Tisch und Stühlen', autor: 'Breather', lizenz: 'CC0', quelle: 'https://commons.wikimedia.org/wiki/File:Minimalist_meeting_room_(Unsplash).jpg' },
  text: [
    'Sie haben eine Einladung zum Vorstellungsgespräch bekommen? Herzlichen Glückwunsch! Das ist schon ein großer Erfolg. Damit Sie auch im Gespräch überzeugen, haben wir die wichtigsten Tipps für Sie gesammelt.',
    '1. Gut vorbereiten: Informieren Sie sich vorher über die Firma. Was stellt sie her? Wie viele Mitarbeiter hat sie? Lesen Sie die Stellenanzeige noch einmal genau und überlegen Sie, welche Ihrer Erfahrungen zu der Stelle passen. Typische Fragen wie „Warum möchten Sie bei uns arbeiten?“ oder „Was sind Ihre Stärken und Schwächen?“ sollten Sie zu Hause laut beantworten, am besten mit einem Freund.',
    '2. Pünktlich sein: Planen Sie den Weg so, dass Sie etwa zehn Minuten zu früh ankommen. Wer zu spät kommt, macht keinen guten ersten Eindruck. Falls Sie wegen eines Staus oder einer Zugverspätung doch zu spät kommen, rufen Sie unbedingt vorher an.',
    '3. Passende Kleidung: Was Sie anziehen, hängt von der Stelle ab. In einer Bank tragen viele Mitarbeiter einen Anzug, in einer Werkstatt reicht dagegen saubere, ordentliche Kleidung. Wichtig ist, dass Sie sich wohlfühlen.',
    '4. Im Gespräch: Begrüßen Sie alle Personen freundlich und schauen Sie ihnen in die Augen. Hören Sie genau zu und antworten Sie ehrlich. Wenn Sie eine Frage nicht verstanden haben, ist es kein Problem, höflich nachzufragen: „Könnten Sie die Frage bitte wiederholen?“',
    '5. Eigene Fragen stellen: Am Ende fragt man Sie meistens, ob Sie noch Fragen haben. Sagen Sie dann nicht einfach „Nein“. Fragen Sie zum Beispiel nach den Aufgaben im Team oder nach Möglichkeiten zur Weiterbildung. So zeigen Sie, dass Sie wirklich interessiert sind.',
    'Und nach dem Gespräch? Wenn Sie nach zwei Wochen noch keine Antwort bekommen haben, dürfen Sie gern freundlich nachfragen. Viel Erfolg!'
  ],
  woerter: [['das Vorstellungsgespräch, -e', 'مقابلة العمل'], ['die Einladung, -en', 'الدعوة'], ['überzeugen', 'أقنع'], ['sich vorbereiten auf + Akk.', 'استعدّ لـ'], ['herstellen', 'أنتج / صنّع'], ['die Stellenanzeige, -n', 'إعلان الوظيفة'], ['die Stärke, -n / die Schwäche, -n', 'نقطة القوة / نقطة الضعف'], ['der Eindruck, die Eindrücke', 'الانطباع'], ['der Stau, -s', 'الزحام المروري'], ['abhängen von + Dativ', 'يعتمد على'], ['der Anzug, die Anzüge', 'البدلة'], ['ordentlich', 'مرتّب / منظّم'], ['sich wohlfühlen', 'شعر بالراحة'], ['ehrlich', 'صادق'], ['nachfragen', 'استفسر / سأل مرّة أخرى']],
  rf: [['Man sollte sich vor dem Gespräch über die Firma informieren.', true], ['Der Text empfiehlt, etwa zehn Minuten zu früh anzukommen.', true], ['In einer Werkstatt muss man einen Anzug tragen.', false], ['Wenn man eine Frage nicht versteht, sollte man nicht nachfragen.', false], ['Am Ende des Gesprächs sollte man eigene Fragen stellen.', true]],
  mc: [['Was sollte man zu Hause üben?', ['typische Fragen laut beantworten', 'den Weg zur Firma laufen', 'die Kleidung waschen'], 0],
       ['Was soll man tun, wenn man wegen eines Staus zu spät kommt?', ['nichts sagen', 'vorher anrufen', 'einen neuen Termin per Post verlangen'], 1],
       ['Wovon hängt die passende Kleidung ab?', ['vom Wetter', 'von der Stelle', 'vom Alter'], 1],
       ['Was kann man nach zwei Wochen ohne Antwort tun?', ['freundlich nachfragen', 'sich beschweren', 'nichts mehr machen'], 0]],
  luecke: [['Wer zu spät kommt, macht keinen guten ersten ___.', ['Eindruck']], ['„Könnten Sie die Frage bitte ___?“', ['wiederholen']], ['Mit eigenen Fragen zeigt man, dass man wirklich ___ ist.', ['interessiert']]],
  offen: [['Was sind Ihre Stärken? Nennen Sie zwei Beispiele.', 'Ich bin sehr zuverlässig und komme nie zu spät. Außerdem arbeite ich gern im Team, weil man zusammen bessere Ideen hat.'],
          ['Welche Frage würden Sie am Ende eines Vorstellungsgesprächs stellen?', 'Ich würde fragen, wie der erste Arbeitstag aussieht und wer mir am Anfang hilft. Außerdem würde ich gern wissen, ob es Möglichkeiten zur Weiterbildung gibt.']]
},
{
  n: 10, kap: 4, t: 'Homeoffice – Traum oder Albtraum?', ar: 'العمل من المنزل: حلم أم كابوس؟', thema: 'Arbeitswelt', art: 'Forum', stimme: 'm', rollen: { Stefan: 'm', Aylin: 'w', Jonas: 'm2', Petra: 'w2' },
  bild: { datei: 'b1-10.jpg', alt: 'Ein Laptop und eine Tasse Kaffee auf einem Holztisch', autor: 'Free-Photos (Pixabay)', lizenz: 'CC0', quelle: 'https://commons.wikimedia.org/wiki/File:Home-office-336377.jpg' },
  text: [
    'Forum „Arbeit und Leben“ – Seit einigen Jahren arbeiten viele Menschen ganz oder teilweise zu Hause. Wir wollten wissen: Welche Erfahrungen habt ihr mit dem Homeoffice gemacht?',
    'Stefan: Ich arbeite als Ingenieur zwei Tage pro Woche im Homeoffice. Für mich ist das ideal, weil ich zu Hause konzentrierter arbeiten kann als im Großraumbüro. Außerdem spare ich jeden Tag fast eine Stunde Fahrzeit. Diese Zeit verbringe ich lieber mit meiner Tochter. Trotzdem freue ich mich auch auf die Bürotage, denn dort treffe ich meine Kollegen und kann Probleme schneller besprechen.',
    'Aylin: Bei mir ist es leider anders. Ich wohne mit meinem Mann und zwei Kindern in einer kleinen Wohnung und habe kein eigenes Arbeitszimmer. Deshalb sitze ich mit dem Laptop am Küchentisch, während die Kinder im Nebenzimmer spielen. Oft kann ich mich kaum konzentrieren. Ehrlich gesagt bin ich froh, wenn ich ins Büro fahren kann.',
    'Jonas: Ich bin Programmierer und arbeite seit drei Jahren nur noch zu Hause. Das hat Vorteile, aber auch Nachteile. Am Anfang habe ich oft bis spät in die Nacht gearbeitet, weil es keine klare Grenze zwischen Arbeit und Freizeit gab. Jetzt habe ich feste Arbeitszeiten und mache um 17 Uhr den Computer aus. Außerdem gehe ich jeden Mittag eine halbe Stunde spazieren, damit ich mich mehr bewege.',
    'Petra: Ich bin Krankenpflegerin. Homeoffice ist in meinem Beruf natürlich unmöglich, denn die Patienten brauchen uns im Krankenhaus. Manchmal finde ich es ein bisschen ungerecht, dass nur Menschen mit Bürojobs diese Möglichkeit haben. Andererseits liebe ich meinen Beruf, gerade weil ich mit Menschen arbeite und nicht nur vor einem Bildschirm sitze.',
    'Und wie ist es bei euch? Könnt ihr euch vorstellen, nur von zu Hause aus zu arbeiten?'
  ],
  woerter: [['das Homeoffice', 'العمل من المنزل'], ['teilweise', 'جزئيًّا'], ['konzentriert', 'مركّز'], ['das Großraumbüro, -s', 'المكتب المفتوح الكبير'], ['die Fahrzeit, -en', 'وقت الطريق'], ['besprechen (hat besprochen)', 'ناقش'], ['das Arbeitszimmer, -', 'غرفة المكتب'], ['sich konzentrieren', 'ركّز'], ['der Vorteil, -e / der Nachteil, -e', 'الميزة / العيب'], ['die Grenze, -n', 'الحدّ / الفاصل'], ['fest', 'ثابت'], ['sich bewegen', 'تحرّك'], ['ungerecht', 'غير عادل'], ['andererseits', 'من ناحية أخرى'], ['der Bildschirm, -e', 'الشاشة'], ['sich vorstellen', 'تخيّل']],
  rf: [['Stefan arbeitet jeden Tag im Homeoffice.', false], ['Stefan spart durch das Homeoffice Fahrzeit.', true], ['Aylin hat zu Hause ein eigenes Arbeitszimmer.', false], ['Jonas macht jetzt um 17 Uhr den Computer aus.', true], ['Petra kann in ihrem Beruf nicht im Homeoffice arbeiten.', true]],
  mc: [['Warum freut sich Stefan auch auf die Bürotage?', ['Weil er dort seine Kollegen trifft.', 'Weil das Büro ruhiger ist.', 'Weil er dort mehr Geld verdient.'], 0],
       ['Wo arbeitet Aylin zu Hause?', ['im Arbeitszimmer', 'am Küchentisch', 'im Kinderzimmer'], 1],
       ['Welches Problem hatte Jonas am Anfang?', ['Er hatte keinen Computer.', 'Er hat oft bis spät in die Nacht gearbeitet.', 'Er hat seine Kollegen vermisst.'], 1],
       ['Was findet Petra ein bisschen ungerecht?', ['dass Krankenpfleger wenig verdienen', 'dass nur Menschen mit Bürojobs im Homeoffice arbeiten können', 'dass sie nachts arbeiten muss'], 1]],
  luecke: [['Stefan kann zu Hause ___ arbeiten als im Großraumbüro.', ['konzentrierter']], ['Jonas geht jeden Mittag spazieren, damit er sich mehr ___.', ['bewegt']], ['Petra liebt ihren Beruf, weil sie mit ___ arbeitet.', ['Menschen']]],
  offen: [['Würden Sie gern im Homeoffice arbeiten? Warum (nicht)?', 'Ich würde gern zwei Tage pro Woche im Homeoffice arbeiten, weil ich dann mehr Zeit für meine Familie hätte. Jeden Tag möchte ich aber nicht zu Hause arbeiten, denn ich brauche den Kontakt zu meinen Kollegen.'],
          ['Welche Vorteile und Nachteile hat Ihr Beruf oder Ihr Traumberuf?', 'Ich möchte Krankenpflegerin werden. Ein Vorteil ist, dass man anderen Menschen hilft. Ein Nachteil ist, dass man auch nachts und am Wochenende arbeiten muss.']]
}
];
