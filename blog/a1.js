/* Hannover Sprachakademie – Blog „اقرأ وتدرّب“, Niveau A1 (20 Artikel, steigend von ca. 100 auf ca. 150 Wörter).
   Felder: n, t (Titel), ar (arabischer Titel), thema, text [Absätze], woerter [[de, ar]], bild {datei, alt, autor, lizenz, quelle},
   rf [[Aussage, true/false]], mc [[Frage, [a,b,c], Index]], luecke [[Satz mit ___, [richtige Antworten]]], offen [[Frage, Musterantwort]].
   Wörter im Text werden automatisch gezählt (tools/blog-check.ps1). */
window.HA_BLOG = window.HA_BLOG || {};
window.HA_BLOG.a1 = [
{
  n: 1, t: 'Hallo, ich bin Karim!', ar: 'مرحبًا، أنا كريم!', thema: 'sich vorstellen',
  bild: { datei: 'a1-01.jpg', alt: 'Kairo: der Nil und der Kairoer Fernsehturm', autor: 'air babble from England', lizenz: 'CC BY 2.0', quelle: 'https://commons.wikimedia.org/wiki/File:El_Gezirah_Hotel,_Cairo_(2398217835).jpg' },
  text: [
    'Hallo! Mein Name ist Karim Hassan. Ich komme aus Ägypten, aus Kairo. Ich bin 28 Jahre alt. Jetzt wohne ich in Hannover. Hannover ist eine Stadt in Deutschland.',
    'Ich lerne Deutsch. Der Kurs ist am Montag, am Mittwoch und am Freitag. Meine Lehrerin heißt Frau Weber. Sie ist sehr nett.',
    'Ich spreche Arabisch und Englisch. Deutsch ist neu für mich. Die Wörter sind manchmal schwer, aber ich lerne jeden Tag. Ich bin Ingenieur von Beruf. Ich möchte in Deutschland arbeiten.',
    'Meine Hobbys sind Fußball und Musik. Am Wochenende spiele ich Fußball im Park. Und Sie? Wie heißen Sie? Woher kommen Sie?'
  ],
  woerter: [['der Name', 'الاسم'], ['kommen aus', 'يأتي من'], ['wohnen', 'يسكن'], ['die Stadt', 'المدينة'], ['die Lehrerin', 'المعلّمة'], ['nett', 'لطيف'], ['schwer', 'صعب'], ['der Beruf', 'المهنة'], ['das Wochenende', 'عطلة نهاية الأسبوع']],
  rf: [['Karim kommt aus Kairo.', true], ['Karim ist 32 Jahre alt.', false], ['Der Deutschkurs ist am Dienstag.', false], ['Karim spielt am Wochenende Fußball.', true]],
  mc: [['Wo wohnt Karim jetzt?', ['in Kairo', 'in Hannover', 'in Berlin'], 1], ['Was ist Karim von Beruf?', ['Lehrer', 'Arzt', 'Ingenieur'], 2]],
  luecke: [['Die Lehrerin heißt Frau ___.', ['Weber']], ['Karim spricht Arabisch und ___.', ['Englisch']], ['Seine Hobbys sind Fußball und ___.', ['Musik']]],
  offen: [['Wie heißen Sie und woher kommen Sie?', 'Ich heiße Ahmed. Ich komme aus Ägypten, aus Alexandria.'], ['Welche Sprachen sprechen Sie?', 'Ich spreche Arabisch und ein bisschen Englisch. Jetzt lerne ich Deutsch.']]
},
{
  n: 2, t: 'Meine Familie', ar: 'عائلتي', thema: 'Familie',
  bild: { datei: 'a1-02.jpg', alt: 'Eine Familie isst zusammen am Tisch', autor: 'National Cancer Institute', lizenz: 'gemeinfrei (Public Domain)', quelle: 'https://commons.wikimedia.org/wiki/File:Family_eating_meal.jpg' },
  text: [
    'Das ist meine Familie. Mein Vater heißt Ahmed. Er ist 60 Jahre alt und Lehrer von Beruf. Meine Mutter heißt Fatma. Sie ist Hausfrau und kocht sehr gut.',
    'Ich habe einen Bruder und eine Schwester. Mein Bruder Omar ist 24 Jahre alt. Er studiert Medizin in Alexandria. Meine Schwester Nour ist 17. Sie ist Schülerin.',
    'Meine Eltern wohnen in Kairo, aber ich wohne in Hannover. Ich bin verheiratet. Meine Frau heißt Mona. Wir haben eine Tochter. Sie heißt Laila und ist drei Jahre alt.',
    'Am Sonntag telefonieren wir mit meinen Eltern. Meine Mutter fragt immer: „Esst ihr genug?“ Ich vermisse meine Familie sehr.'
  ],
  woerter: [['der Vater', 'الأب'], ['die Mutter', 'الأم'], ['der Bruder', 'الأخ'], ['die Schwester', 'الأخت'], ['die Eltern', 'الوالدان'], ['verheiratet', 'متزوّج'], ['die Tochter', 'الابنة'], ['telefonieren', 'يتّصل هاتفيًّا'], ['vermissen', 'يفتقد / يشتاق إلى']],
  rf: [['Karims Vater ist Lehrer.', true], ['Omar studiert in Kairo.', false], ['Karim ist verheiratet.', true], ['Laila ist fünf Jahre alt.', false]],
  mc: [['Wer kocht sehr gut?', ['die Mutter', 'die Schwester', 'Mona'], 0], ['Wann telefoniert Karim mit seinen Eltern?', ['am Freitag', 'am Samstag', 'am Sonntag'], 2]],
  luecke: [['Karims Schwester heißt ___.', ['Nour']], ['Omar studiert ___.', ['Medizin']], ['Karims Frau heißt ___.', ['Mona']]],
  offen: [['Haben Sie Geschwister?', 'Ja, ich habe zwei Brüder und eine Schwester.'], ['Wo wohnt Ihre Familie?', 'Meine Familie wohnt in Ägypten, in Kairo.']]
},
{
  n: 3, t: 'Unsere Wohnung', ar: 'شقّتنا', thema: 'Wohnen',
  bild: { datei: 'a1-03.jpg', alt: 'Ein helles Wohnzimmer mit Sofa und Tisch', autor: 'Basile Morin', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:Reception_lounge_at_Amantaka_luxury_Resort_%26_Hotel_at_blue_hour_in_Luang_Prabang_Laos.jpg' },
  text: [
    'Wir wohnen in Hannover, in der Lindenstraße 12. Unsere Wohnung ist im dritten Stock. Sie hat drei Zimmer, eine Küche und ein Bad. Die Wohnung ist nicht groß, aber hell und schön.',
    'Das Wohnzimmer ist mein Lieblingszimmer. Dort stehen ein Sofa, ein Tisch und ein Regal mit Büchern. Das Schlafzimmer ist klein. Laila hat ein Kinderzimmer. Es ist bunt und hat viele Spielsachen.',
    'Die Küche ist modern. Mona kocht gern ägyptisches Essen. Im Bad gibt es eine Dusche, aber keine Badewanne. Die Wohnung hat auch einen Balkon.',
    'Die Miete ist 850 Euro im Monat. Das ist teuer, aber der Supermarkt und die Bushaltestelle sind ganz nah.'
  ],
  woerter: [['die Wohnung', 'الشقّة'], ['der Stock', 'الطابق'], ['das Zimmer', 'الغرفة'], ['hell', 'مضيء'], ['das Regal', 'الرفّ / المكتبة'], ['die Spielsachen', 'الألعاب'], ['die Dusche', 'الدُّش'], ['die Miete', 'الإيجار'], ['nah', 'قريب']],
  rf: [['Die Wohnung ist im dritten Stock.', true], ['Die Wohnung hat vier Zimmer.', false], ['Im Bad gibt es eine Badewanne.', false], ['Die Miete ist 850 Euro im Monat.', true]],
  mc: [['Wie ist die Wohnung?', ['groß und dunkel', 'nicht groß, aber hell', 'sehr groß und billig'], 1], ['Was steht im Wohnzimmer?', ['ein Bett', 'ein Sofa', 'eine Dusche'], 1]],
  luecke: [['Karims Lieblingszimmer ist das ___.', ['Wohnzimmer']], ['Das Kinderzimmer ist ___ und hat viele Spielsachen.', ['bunt']], ['Der Supermarkt und die ___ sind ganz nah.', ['Bushaltestelle']]],
  offen: [['Wie viele Zimmer hat Ihre Wohnung?', 'Meine Wohnung hat zwei Zimmer, eine Küche und ein Bad.'], ['Was ist Ihr Lieblingszimmer? Warum?', 'Mein Lieblingszimmer ist die Küche. Ich koche gern.']]
},
{
  n: 4, t: 'Frühstück in Ägypten und in Deutschland', ar: 'الفطور في مصر وفي ألمانيا', thema: 'Essen und Trinken',
  bild: { datei: 'a1-04.jpg', alt: 'Ful mit Brot, Eiern und Tomaten', autor: 'Miansari66', lizenz: 'CC0', quelle: 'https://commons.wikimedia.org/wiki/File:Ful_Medames.JPG' },
  text: [
    'Was essen die Menschen zum Frühstück? In Ägypten essen viele Menschen Ful. Ful ist ein Essen aus Bohnen mit Öl, Salz und Zitrone. Dazu gibt es Brot, Käse, Eier und Tomaten. Man trinkt Tee mit Zucker.',
    'In Deutschland ist das Frühstück anders. Viele Deutsche essen Brötchen mit Butter und Marmelade, mit Käse oder mit Wurst. Manche essen auch Müsli mit Milch. Sie trinken Kaffee oder Orangensaft. Am Sonntag frühstücken viele Familien lange zusammen.',
    'Karim mag das ägyptische Frühstück. Aber er findet deutsche Brötchen auch sehr lecker. Er kauft sie jeden Morgen beim Bäcker. Mona trinkt lieber Kaffee als Tee. Und Sie? Was essen und trinken Sie zum Frühstück?'
  ],
  woerter: [['das Frühstück', 'الفطور'], ['die Bohnen', 'الفول / الفاصوليا'], ['das Brötchen', 'الخبز الصغير (الصمّون)'], ['die Butter', 'الزبدة'], ['die Marmelade', 'المربّى'], ['lecker', 'لذيذ'], ['der Bäcker', 'الخبّاز / المخبز'], ['lieber … als', 'يفضّل … على']],
  rf: [['Ful ist ein Essen aus Bohnen.', true], ['In Ägypten trinkt man zum Frühstück oft Orangensaft.', false], ['Am Sonntag frühstücken viele deutsche Familien lange.', true], ['Karim mag keine Brötchen.', false]],
  mc: [['Wo kauft Karim die Brötchen?', ['im Supermarkt', 'beim Bäcker', 'im Restaurant'], 1], ['Was trinkt Mona gern?', ['Tee', 'Milch', 'Kaffee'], 2]],
  luecke: [['Zu Ful gibt es Brot, Käse, Eier und ___.', ['Tomaten']], ['Manche Deutsche essen Müsli mit ___.', ['Milch']], ['In Ägypten trinkt man Tee mit ___.', ['Zucker']]],
  offen: [['Was essen Sie zum Frühstück?', 'Ich esse Brot mit Käse und ein Ei.'], ['Was trinken Sie am Morgen?', 'Am Morgen trinke ich Tee mit Milch.']]
},
{
  n: 5, t: 'Im Supermarkt', ar: 'في السوبرماركت', thema: 'Einkaufen',
  bild: { datei: 'a1-05.jpg', alt: 'Obst und Gemüse im Supermarkt', autor: 'J. Triepke', lizenz: 'CC BY 2.0', quelle: 'https://commons.wikimedia.org/wiki/File:Produce_section_-_vegetables_(25785723674).jpg' },
  text: [
    'Heute ist Samstag. Mona und Karim kaufen ein. Sie gehen in den Supermarkt. Mona hat eine Einkaufsliste: 1 Kilo Tomaten, 2 Gurken, 6 Eier, 1 Liter Milch, Reis und Hähnchen.',
    'Im Supermarkt nimmt Karim einen Einkaufswagen. Das Obst und das Gemüse sind vorne. Die Tomaten kosten 2,49 Euro das Kilo. Die Äpfel sind heute im Angebot. Mona nimmt auch ein Kilo Äpfel für Laila.',
    'An der Kasse bezahlt Karim mit Karte. Alles zusammen kostet 23,80 Euro. Die Kassiererin fragt: „Brauchen Sie eine Tüte?“ Karim antwortet: „Nein, danke. Wir haben eine Tasche.“',
    'Wichtig: In Deutschland sind die Supermärkte am Sonntag geschlossen. Viele Supermärkte sind von Montag bis Samstag von 7 bis 22 Uhr geöffnet.'
  ],
  woerter: [['einkaufen', 'يتسوّق'], ['die Einkaufsliste', 'قائمة المشتريات'], ['der Einkaufswagen', 'عربة التسوّق'], ['das Gemüse', 'الخضار'], ['im Angebot', 'عليه عرض / تخفيض'], ['die Kasse', 'الكاشير / الخزينة'], ['bezahlen', 'يدفع'], ['die Tüte', 'الكيس'], ['geschlossen', 'مغلق']],
  rf: [['Mona und Karim kaufen am Samstag ein.', true], ['Die Äpfel sind heute im Angebot.', true], ['Karim bezahlt mit Bargeld.', false], ['Die Supermärkte sind am Sonntag geöffnet.', false]],
  mc: [['Wie viel kosten die Tomaten?', ['2,49 Euro das Kilo', '23,80 Euro das Kilo', '1 Euro das Kilo'], 0], ['Was braucht Karim nicht?', ['einen Einkaufswagen', 'eine Tüte', 'eine Karte'], 1]],
  luecke: [['Mona nimmt ein Kilo Äpfel für ___.', ['Laila']], ['Alles zusammen kostet ___ Euro.', ['23,80', '23.80']], ['Viele Supermärkte sind von 7 bis ___ Uhr geöffnet.', ['22']]],
  offen: [['Wann kaufen Sie ein?', 'Ich kaufe am Samstag ein.'], ['Was kaufen Sie oft im Supermarkt?', 'Ich kaufe oft Brot, Milch, Obst und Gemüse.']]
},
{
  n: 6, t: 'Karims Tag', ar: 'يوم كريم', thema: 'Tagesablauf und Uhrzeit',
  bild: { datei: 'a1-06.jpg', alt: 'Eine Bahnhofsuhr', autor: 'Marine 69-71', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:Scottsdale-Stillman_Park-Swiss_Railroad_Clock-1.JPG' },
  text: [
    'Karim steht jeden Tag um halb sieben auf. Zuerst betet er, dann duscht er. Um sieben Uhr frühstückt er mit Mona und Laila. Um Viertel vor acht bringt er Laila in die Kita.',
    'Der Deutschkurs beginnt um halb neun und endet um eins. In der Pause trinkt Karim einen Kaffee und spricht mit den anderen Teilnehmern. Nach dem Kurs isst er zu Mittag.',
    'Am Nachmittag arbeitet er drei Stunden in einem Restaurant. Er hilft dort in der Küche. Um sechs Uhr kommt er nach Hause.',
    'Am Abend lernt Karim Wörter und macht Hausaufgaben. Er spielt auch mit Laila oder liest ihr eine Geschichte vor. Um elf Uhr geht er ins Bett. Der Tag ist lang, aber Karim ist zufrieden.'
  ],
  woerter: [['aufstehen', 'يستيقظ / ينهض'], ['beten', 'يصلّي'], ['die Kita', 'الحضانة'], ['beginnen', 'يبدأ'], ['die Pause', 'الاستراحة'], ['zu Mittag essen', 'يتناول الغداء'], ['nach Hause kommen', 'يعود إلى البيت'], ['vorlesen', 'يقرأ بصوت عالٍ لشخص'], ['zufrieden', 'راضٍ']],
  rf: [['Karim steht um halb sieben auf.', true], ['Laila geht in die Schule.', false], ['Der Kurs endet um ein Uhr.', true], ['Karim arbeitet am Abend im Restaurant.', false]],
  mc: [['Wann bringt Karim Laila in die Kita?', ['um 7:15 Uhr', 'um 7:45 Uhr', 'um 8:30 Uhr'], 1], ['Was macht Karim im Restaurant?', ['Er kocht allein.', 'Er hilft in der Küche.', 'Er bezahlt an der Kasse.'], 1]],
  luecke: [['Der Deutschkurs beginnt um halb ___.', ['neun', '9']], ['Am Nachmittag arbeitet Karim drei ___.', ['Stunden']], ['Um elf Uhr geht Karim ins ___.', ['Bett']]],
  offen: [['Wann stehen Sie auf?', 'Ich stehe um sechs Uhr auf.'], ['Was machen Sie am Abend?', 'Am Abend koche ich, dann lerne ich Deutsch.']]
},
{
  n: 7, t: 'Freizeit in Hannover', ar: 'وقت الفراغ في هانوفر', thema: 'Freizeit und Hobbys',
  bild: { datei: 'a1-07.jpg', alt: 'Der Maschsee in Hannover', autor: 'Michielverbeek', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:Hannover,_de_Maschsee_vanaf_der_Hellebardier_IMG_4411_2018-07-01_08.49.jpg' },
  text: [
    'Hannover ist eine grüne Stadt. Man kann dort viel machen. Am Wochenende hat Karim Zeit für seine Hobbys.',
    'Am Samstagmorgen spielt er Fußball mit Freunden. Die Freunde kommen aus Syrien, aus der Türkei und aus Deutschland. Sie sprechen zusammen Deutsch. So lernt Karim auch beim Sport.',
    'Mona geht gern spazieren. Am Maschsee kann man schön spazieren gehen oder Fahrrad fahren. Der Maschsee ist ein See mitten in der Stadt. Im Sommer gibt es dort auch Feste. Laila spielt gern auf dem Spielplatz. Sie schaukelt und rutscht gern.',
    'Am Sonntag besuchen sie manchmal den Zoo. Der Zoo in Hannover ist sehr bekannt. Laila mag die Elefanten und die Giraffen. Und was machen Sie gern in Ihrer Freizeit?'
  ],
  woerter: [['die Freizeit', 'وقت الفراغ'], ['der Freund', 'الصديق'], ['spazieren gehen', 'يتنزّه سيرًا'], ['Fahrrad fahren', 'يركب الدرّاجة'], ['der See', 'البحيرة'], ['das Fest', 'الاحتفال / المهرجان'], ['der Spielplatz', 'ساحة اللعب'], ['schaukeln', 'يتأرجح'], ['bekannt', 'مشهور']],
  rf: [['Karim spielt am Samstagmorgen Fußball.', true], ['Karims Freunde sprechen zusammen Arabisch.', false], ['Der Maschsee ist mitten in der Stadt.', true], ['Laila mag die Löwen.', false]],
  mc: [['Was macht Mona gern?', ['Sie geht gern spazieren.', 'Sie spielt gern Fußball.', 'Sie schwimmt gern.'], 0], ['Wann besucht die Familie manchmal den Zoo?', ['am Freitag', 'am Samstag', 'am Sonntag'], 2]],
  luecke: [['Hannover ist eine ___ Stadt.', ['grüne']], ['Am Maschsee kann man spazieren gehen oder ___ fahren.', ['Fahrrad', 'Rad']], ['Laila spielt gern auf dem ___.', ['Spielplatz']]],
  offen: [['Was machen Sie gern am Wochenende?', 'Am Wochenende gehe ich gern spazieren und treffe Freunde.'], ['Haben Sie ein Hobby?', 'Ja, mein Hobby ist Lesen. Ich lese gern Bücher.']]
},
{
  n: 8, t: 'Eine Einladung', ar: 'دعوة', thema: 'Feste und Termine',
  bild: { datei: 'a1-08.jpg', alt: 'Ein Geburtstagskuchen mit Kerzen', autor: 'Brassluff', lizenz: 'CC0', quelle: 'https://commons.wikimedia.org/wiki/File:Icing_around_Cherry_Topping_on_a_Birthday_Cake_with_Candles.jpg' },
  text: [
    'Liebe Nachbarn, liebe Freunde,',
    'unsere Tochter Laila hat am 14. März Geburtstag. Sie wird vier Jahre alt! Wir feiern am Samstag, dem 15. März, von 15 bis 18 Uhr in unserer Wohnung in der Lindenstraße 12, im dritten Stock.',
    'Es gibt Kuchen, Saft und ägyptische Süßigkeiten. Die Kinder können zusammen spielen und singen. Für die Eltern gibt es Kaffee und Tee.',
    'Bitte bringen Sie keine teuren Geschenke mit. Laila mag Bücher und kleine Spiele. Können Sie kommen? Bitte antworten Sie bis Mittwoch, den 12. März. Sie können uns anrufen oder eine Nachricht schreiben. Parken ist in der Lindenstraße leider schwer. Kommen Sie am besten mit dem Bus.',
    'Wir freuen uns auf Sie!',
    'Viele Grüße\nMona und Karim Hassan'
  ],
  woerter: [['die Einladung', 'الدعوة'], ['der Nachbar', 'الجار'], ['der Geburtstag', 'عيد الميلاد'], ['feiern', 'يحتفل'], ['der Kuchen', 'الكعكة'], ['die Süßigkeiten', 'الحلويات'], ['das Geschenk', 'الهديّة'], ['antworten', 'يردّ / يجيب'], ['sich freuen auf', 'يتطلّع بسرور إلى']],
  rf: [['Laila wird vier Jahre alt.', true], ['Die Party ist am Sonntag.', false], ['Die Gäste sollen teure Geschenke mitbringen.', false], ['Die Gäste sollen bis Mittwoch antworten.', true]],
  mc: [['Wo ist die Party?', ['im Park', 'in der Kita', 'in der Wohnung von Familie Hassan'], 2], ['Was gibt es für die Eltern?', ['Kaffee und Tee', 'Saft und Kuchen', 'nur Wasser'], 0]],
  luecke: [['Die Party ist von 15 bis ___ Uhr.', ['18']], ['Laila mag Bücher und kleine ___.', ['Spiele']], ['Es gibt Kuchen, Saft und ägyptische ___.', ['Süßigkeiten', 'Suessigkeiten']]],
  offen: [['Wann haben Sie Geburtstag?', 'Ich habe am 3. Mai Geburtstag.'], ['Wie feiern Sie Ihren Geburtstag?', 'Ich feiere mit meiner Familie. Es gibt Kuchen und Tee.']]
},
{
  n: 9, t: 'Wo ist die Post?', ar: 'أين مكتب البريد؟', thema: 'In der Stadt / Wegbeschreibung',
  bild: { datei: 'a1-09.jpg', alt: 'Ein Schild der Deutschen Post', autor: 'Stefan Kühn', lizenz: 'CC BY 3.0', quelle: 'https://commons.wikimedia.org/wiki/File:Deutsche_Post_AG_Logo.jpg' },
  text: [
    'Karim möchte einen Brief nach Kairo schicken. Er sucht die Post. Er fragt eine Frau auf der Straße: „Entschuldigung, wo ist hier die Post?“',
    'Die Frau antwortet: „Gehen Sie hier geradeaus bis zur Ampel. Dann gehen Sie nach links in die Bahnhofstraße. Die Post ist neben der Apotheke, gegenüber vom Café.“ Karim sagt: „Vielen Dank!“',
    'Karim geht los. An der Ampel geht er nach links. Er sieht die Apotheke und daneben die Post. Super!',
    'In der Post warten viele Menschen. Karim wartet zehn Minuten. Dann kauft er eine Briefmarke für den Brief nach Ägypten. Er bezahlt und gibt den Brief ab.',
    'Tipp: In Deutschland findet man die Post oft auch in einem Kiosk oder in einem Supermarkt.'
  ],
  woerter: [['der Brief', 'الرسالة / الخطاب'], ['schicken', 'يرسل'], ['Entschuldigung', 'عفوًا / لو سمحت'], ['geradeaus', 'إلى الأمام مباشرةً'], ['die Ampel', 'إشارة المرور'], ['nach links', 'إلى اليسار'], ['neben', 'بجانب'], ['gegenüber von', 'مقابل'], ['die Briefmarke', 'طابع البريد']],
  rf: [['Karim möchte einen Brief nach Kairo schicken.', true], ['Karim fragt einen Polizisten.', false], ['Die Post ist neben der Apotheke.', true], ['Karim wartet eine Stunde in der Post.', false]],
  mc: [['Wohin geht Karim an der Ampel?', ['nach rechts', 'nach links', 'geradeaus'], 1], ['Was ist gegenüber von der Post?', ['ein Café', 'ein Kiosk', 'ein Supermarkt'], 0]],
  luecke: [['Die Post ist in der ___.', ['Bahnhofstraße', 'Bahnhofstrasse']], ['Karim kauft eine ___ für den Brief.', ['Briefmarke']], ['In der Post wartet Karim zehn ___.', ['Minuten']]],
  offen: [['Was ist neben Ihrer Wohnung?', 'Neben meiner Wohnung ist ein Supermarkt.'], ['Wie fragen Sie nach dem Weg?', 'Entschuldigung, wo ist hier die Apotheke?']]
},
{
  n: 10, t: 'Mit Bus und Bahn', ar: 'بالحافلة والقطار', thema: 'Verkehr',
  bild: { datei: 'a1-10.jpg', alt: 'Eine Stadtbahn in Hannover', autor: 'Christian A. Schröder (ChristianSchd)', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:2015-03-15_TW_3000_tram_first_commercial_service_Allerweg_station_Linden-Sued_Hannover_Germany_01.jpg' },
  text: [
    'Karim hat kein Auto. Er fährt jeden Tag mit der Stadtbahn zum Deutschkurs. Die Fahrt dauert 20 Minuten. Die Stadtbahn kommt alle zehn Minuten. In der Bahn liest er oft seine Wörter.',
    'Karim hat ein Deutschlandticket. Mit dem Ticket kann er alle Busse und Bahnen in ganz Deutschland benutzen. Nur die schnellen Züge wie der ICE sind nicht dabei. Das Ticket ist ein Abo: Man bezahlt jeden Monat. Karim hat das Ticket auf dem Handy.',
    'Wichtig: Man muss das Ticket immer dabeihaben. Manchmal kommen Kontrolleure. Ohne Ticket muss man 60 Euro bezahlen.',
    'Am Wochenende fährt die Familie manchmal mit dem Regionalzug nach Hamburg. Die Fahrt dauert etwa eineinhalb Stunden. Laila sitzt gern am Fenster und sieht Kühe und Pferde. Für sie ist die Zugfahrt ein Abenteuer.'
  ],
  woerter: [['die Stadtbahn', 'الترام / قطار المدينة'], ['die Fahrt', 'الرحلة / المشوار'], ['dauern', 'يستغرق'], ['benutzen', 'يستخدم'], ['der Zug', 'القطار'], ['das Abo', 'الاشتراك'], ['dabeihaben', 'يحمل معه'], ['der Kontrolleur', 'مفتّش التذاكر'], ['das Abenteuer', 'المغامرة']],
  rf: [['Karim fährt mit dem Auto zum Kurs.', false], ['Mit dem Deutschlandticket kann man auch ICE fahren.', false], ['Ohne Ticket muss man 60 Euro bezahlen.', true], ['Laila sitzt gern am Fenster.', true]],
  mc: [['Wie lange dauert die Fahrt zum Deutschkurs?', ['10 Minuten', '20 Minuten', 'eineinhalb Stunden'], 1], ['Wohin fährt die Familie am Wochenende manchmal?', ['nach Berlin', 'nach Hamburg', 'nach Kairo'], 1]],
  luecke: [['Das Deutschlandticket ist ein ___: Man bezahlt jeden Monat.', ['Abo']], ['Man muss das Ticket immer ___.', ['dabeihaben']], ['Laila sieht aus dem Fenster Kühe und ___.', ['Pferde']]],
  offen: [['Wie fahren Sie zur Arbeit oder zum Kurs?', 'Ich fahre mit dem Bus zum Kurs.'], ['Wie lange dauert Ihre Fahrt?', 'Die Fahrt dauert eine halbe Stunde.']]
},
{
  n: 11, t: 'Beim Arzt', ar: 'عند الطبيب', thema: 'Gesundheit',
  bild: { datei: 'a1-11.jpg', alt: 'Hände mit einem Stethoskop', autor: 'Alex Proimos', lizenz: 'CC BY 2.0', quelle: 'https://commons.wikimedia.org/wiki/File:The_Stethoscope,_Peru.jpg' },
  text: [
    'Karim hat seit zwei Tagen Halsschmerzen und Fieber. Am Morgen ruft er in der Arztpraxis an: „Guten Morgen, mein Name ist Karim Hassan. Ich bin krank. Kann ich heute kommen?“ Die Arzthelferin sagt: „Ja, kommen Sie um halb elf. Bringen Sie bitte Ihre Versichertenkarte mit.“',
    'In der Praxis zeigt Karim an der Anmeldung seine Karte. Dann wartet er im Wartezimmer. Nach zwanzig Minuten untersucht ihn die Ärztin.',
    'Sie sagt: „Sie haben eine Erkältung. Trinken Sie viel Tee und bleiben Sie drei Tage zu Hause. Hier ist ein Rezept für Tabletten.“ Karim fragt: „Ich habe morgen Deutschkurs. Was mache ich?“ Die Ärztin schreibt eine Bescheinigung für den Kurs.',
    'Danach geht Karim zur Apotheke und holt die Tabletten. Tipp: Machen Sie in Deutschland immer vorher einen Termin beim Arzt.'
  ],
  woerter: [['die Halsschmerzen', 'التهاب / ألم الحلق'], ['das Fieber', 'الحمّى / السخونة'], ['die Arztpraxis', 'عيادة الطبيب'], ['die Versichertenkarte', 'بطاقة التأمين الصحّي'], ['das Wartezimmer', 'غرفة الانتظار'], ['untersuchen', 'يفحص'], ['die Erkältung', 'نزلة البرد'], ['das Rezept', 'الوصفة الطبّية (الروشتة)'], ['die Bescheinigung', 'الشهادة / الإفادة']],
  rf: [['Karim hat Halsschmerzen und Fieber.', true], ['Karim soll um elf Uhr kommen.', false], ['Die Ärztin sagt: Karim hat eine Erkältung.', true], ['Karim bekommt die Tabletten in der Praxis.', false]],
  mc: [['Was soll Karim mitbringen?', ['seinen Pass', 'seine Versichertenkarte', 'ein Foto'], 1], ['Wie lange soll Karim zu Hause bleiben?', ['einen Tag', 'drei Tage', 'eine Woche'], 1]],
  luecke: [['Karim wartet im ___.', ['Wartezimmer']], ['Die Ärztin schreibt ein ___ für Tabletten.', ['Rezept']], ['Karim holt die Tabletten in der ___.', ['Apotheke']]],
  offen: [['Was machen Sie bei einer Erkältung?', 'Ich trinke viel Tee und bleibe zu Hause.'], ['Wie machen Sie einen Termin beim Arzt?', 'Ich rufe in der Praxis an und frage: „Kann ich heute kommen?“']]
},
{
  n: 12, t: 'Das Wetter in Deutschland', ar: 'الطقس في ألمانيا', thema: 'Wetter und Jahreszeiten',
  bild: { datei: 'a1-12.jpg', alt: 'Das Neue Rathaus in Hannover im Schnee', autor: 'Bärbel Miemietz', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:2026-01-04_Kestner_Museum_im_Schnee_1360984.JPG' },
  text: [
    'In Ägypten ist es fast immer warm und sonnig. In Kairo regnet es nur selten. In Deutschland ist das Wetter ganz anders. Es gibt vier Jahreszeiten: Frühling, Sommer, Herbst und Winter.',
    'Im Frühling ist es oft noch kühl, aber die Sonne scheint wieder. Im Sommer ist es warm, manchmal 30 Grad. Die Tage sind lang: Um 22 Uhr ist es noch hell. Im Herbst ist es windig und es regnet viel. Die Blätter sind gelb, rot und braun. Im Winter ist es kalt, oft unter null Grad. Manchmal schneit es. Um halb fünf ist es schon dunkel.',
    'Karim mag den Sommer. Den Winter findet er schwer. Er braucht jetzt eine warme Jacke, Handschuhe und einen Schal. Laila liebt den Schnee.',
    'Die Deutschen sprechen oft über das Wetter. Tipp: Nehmen Sie immer einen Regenschirm mit!'
  ],
  woerter: [['das Wetter', 'الطقس'], ['sonnig', 'مشمس'], ['regnen', 'تمطر'], ['die Jahreszeit', 'فصل السنة'], ['kühl', 'بارد قليلًا / منعش'], ['windig', 'عاصف / فيه رياح'], ['schneien', 'يتساقط الثلج'], ['dunkel', 'مظلم'], ['der Regenschirm', 'المظلّة (الشمسية)']],
  rf: [['In Kairo regnet es oft.', false], ['In Deutschland gibt es vier Jahreszeiten.', true], ['Im Sommer ist es um 22 Uhr noch hell.', true], ['Karim mag den Winter sehr.', false]],
  mc: [['Wie ist das Wetter im Herbst?', ['heiß und sonnig', 'windig, und es regnet viel', 'immer Schnee'], 1], ['Was liebt Laila?', ['den Regen', 'den Wind', 'den Schnee'], 2]],
  luecke: [['Im Winter ist es oft unter ___ Grad.', ['null', '0']], ['Im Herbst sind die Blätter gelb, rot und ___.', ['braun']], ['Karim braucht eine warme Jacke, Handschuhe und einen ___.', ['Schal']]],
  offen: [['Wie ist das Wetter heute?', 'Heute ist es kalt und es regnet.'], ['Welche Jahreszeit mögen Sie? Warum?', 'Ich mag den Frühling. Es ist nicht zu heiß und nicht zu kalt.']]
},
{
  n: 13, t: 'Eine neue Jacke', ar: 'جاكيت جديد', thema: 'Kleidung / Perfekt',
  bild: { datei: 'a1-13.jpg', alt: 'Jacken und Hosen in einem Geschäft', autor: 'Rouardsiam 002', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:HK_TKO_Tseung_Kwan_O_PopCorn_mall_shop_UNIQLO_Clothing_August_2021_SS2_017.jpg' },
  text: [
    'Gestern war Samstag. Karim und Mona sind in die Innenstadt gefahren. Karim hat eine Winterjacke gesucht, denn seine Jacke aus Ägypten ist zu dünn.',
    'Sie sind in ein großes Kaufhaus gegangen. Dort hat Karim viele Jacken gesehen. Eine blaue Jacke hat ihm gut gefallen. Er hat sie anprobiert, aber sie war zu klein. Die Verkäuferin hat eine Jacke in Größe L gebracht. Diese Größe hat gepasst!',
    'Die Jacke hat 89 Euro gekostet. Das war nicht billig, aber die Jacke ist warm und gut. Mona hat auch etwas gekauft: einen Schal und Handschuhe für Laila. Karim hat auch Winterschuhe gesucht, aber er hat keine gefunden. Danach haben sie im Café einen Tee getrunken.',
    'Tipp: In vielen Geschäften kann man Kleidung umtauschen. Man braucht aber den Kassenbon. Heben Sie den Bon also immer auf!'
  ],
  woerter: [['gestern', 'أمس'], ['die Innenstadt', 'وسط المدينة'], ['dünn', 'رقيق / خفيف'], ['das Kaufhaus', 'المتجر الكبير (المول)'], ['gefallen', 'يعجب'], ['anprobieren', 'يقيس / يجرّب (الملابس)'], ['passen', 'يناسب (المقاس)'], ['umtauschen', 'يستبدل'], ['der Kassenbon', 'إيصال الشراء']],
  rf: [['Karim hat eine Winterjacke gesucht.', true], ['Die blaue Jacke war zu groß.', false], ['Die Jacke hat 89 Euro gekostet.', true], ['Mona hat nichts gekauft.', false]],
  mc: [['Warum braucht Karim eine neue Jacke?', ['Seine Jacke ist zu dünn.', 'Seine Jacke ist kaputt.', 'Er hat keine Jacke.'], 0], ['Welche Größe hat gepasst?', ['S', 'M', 'L'], 2]],
  luecke: [['Karim und Mona sind in die ___ gefahren.', ['Innenstadt']], ['Karim hat die Jacke ___, aber sie war zu klein.', ['anprobiert']], ['Zum Umtauschen braucht man den ___.', ['Kassenbon', 'Bon']]],
  offen: [['Was haben Sie zuletzt gekauft?', 'Ich habe neue Schuhe gekauft.'], ['Wo kaufen Sie gern Kleidung?', 'Ich kaufe gern im Kaufhaus in der Innenstadt.']]
},
{
  n: 14, t: 'Arbeit in Deutschland', ar: 'العمل في ألمانيا', thema: 'Beruf und Arbeit',
  bild: { datei: 'a1-14.jpg', alt: 'Ingenieure auf einer Baustelle', autor: 'U.S. Air Force photo by Tech. Sgt. Jacob Wongwai', lizenz: 'gemeinfrei (Public Domain)', quelle: 'https://commons.wikimedia.org/wiki/File:Local_Community_Leaders_get_a_firsthand_look_at_the_new_elementary_school_(9934184).jpg' },
  text: [
    'Karim ist Bauingenieur. In Ägypten hat er fünf Jahre bei einer Baufirma gearbeitet. In Deutschland sucht er jetzt eine Stelle als Ingenieur. Aber zuerst muss er gut Deutsch lernen. Viele Firmen möchten das Niveau B1 oder B2.',
    'Mona ist Apothekerin. Sie hat in Kairo studiert. In Deutschland braucht sie eine Anerkennung für ihren Beruf. Das dauert lange, und sie muss eine Prüfung machen. Später möchte sie wieder in einer Apotheke arbeiten.',
    'Im Moment arbeitet Karim am Nachmittag in einem Restaurant. Er hilft in der Küche. Die Arbeit ist anstrengend, aber die Kollegen sind nett. Er verdient ein bisschen Geld und spricht jeden Tag Deutsch.',
    'Karims Freund Basel kommt aus Syrien. Er ist Elektriker und hat schnell eine Arbeit gefunden. In Deutschland suchen viele Firmen Fachkräfte, zum Beispiel in der Pflege, im Handwerk und in der Technik.'
  ],
  woerter: [['der Bauingenieur', 'المهندس المدني'], ['die Stelle', 'الوظيفة'], ['das Niveau', 'المستوى'], ['die Anerkennung', 'المعادلة / الاعتراف بالشهادة'], ['die Prüfung', 'الامتحان'], ['anstrengend', 'مُتعِب'], ['der Kollege', 'الزميل'], ['verdienen', 'يكسب (مالًا)'], ['die Fachkraft', 'العامل المتخصّص']],
  rf: [['Karim hat in Ägypten fünf Jahre gearbeitet.', true], ['Mona ist Ärztin.', false], ['Karim arbeitet am Vormittag im Restaurant.', false], ['Basel hat schnell eine Arbeit gefunden.', true]],
  mc: [['Was braucht Mona für ihren Beruf in Deutschland?', ['ein Auto', 'eine Anerkennung', 'eine neue Wohnung'], 1], ['Wie ist die Arbeit im Restaurant?', ['anstrengend', 'langweilig', 'sehr leicht'], 0]],
  luecke: [['Viele Firmen möchten das Niveau B1 oder ___.', ['B2']], ['Basel ist ___ von Beruf.', ['Elektriker']], ['Viele Firmen suchen Fachkräfte, zum Beispiel in der ___.', ['Pflege', 'Technik']]],
  offen: [['Was sind Sie von Beruf?', 'Ich bin Buchhalter von Beruf.'], ['Wo möchten Sie in Deutschland arbeiten?', 'Ich möchte in einem Krankenhaus arbeiten.']]
},
{
  n: 15, t: 'Lailas Geburtstag', ar: 'عيد ميلاد ليلى', thema: 'Feste feiern / Perfekt',
  bild: { datei: 'a1-15.jpg', alt: 'Basbousa, eine ägyptische Süßigkeit', autor: 'Ovva olfa', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:%D8%A8%D8%B3%D8%A8%D9%88%D8%B3%D8%A9.JPG' },
  text: [
    'Am Samstag hat Laila ihren vierten Geburtstag gefeiert. Um drei Uhr sind die Gäste gekommen: fünf Kinder aus der Kita mit ihren Eltern und zwei Nachbarn. Frau Schulz von nebenan hat ein Buch mitgebracht.',
    'Mona hat einen Schokoladenkuchen gebacken und Basbousa gemacht. Basbousa ist eine ägyptische Süßigkeit. Die Gäste haben sie probiert und gesagt: „Sehr lecker!“',
    'Die Kinder haben gespielt, gesungen und getanzt. Natürlich haben alle „Zum Geburtstag viel Glück“ gesungen. Dann hat Laila die vier Kerzen ausgeblasen. Sie hat viele Geschenke bekommen: Bücher, Puzzles und eine Puppe. Alle Kinder haben auch einen Luftballon bekommen.',
    'Um sechs Uhr sind die Gäste nach Hause gegangen. Laila war sehr müde, aber glücklich. Sie hat am Abend noch lange mit der Puppe gespielt. Karim hat gesagt: „Das war ein schöner Tag.“ Laila hat jetzt auch neue Freunde in der Nachbarschaft.'
  ],
  woerter: [['der Gast', 'الضيف'], ['nebenan', 'في البيت المجاور'], ['mitbringen', 'يُحضِر معه'], ['backen', 'يَخبِز'], ['probieren', 'يتذوّق / يجرّب'], ['die Kerze', 'الشمعة'], ['ausblasen', 'يطفئ بالنفخ'], ['bekommen', 'يحصل على'], ['müde', 'متعب / نعسان']],
  rf: [['Die Gäste sind um drei Uhr gekommen.', true], ['Frau Schulz hat eine Puppe mitgebracht.', false], ['Mona hat Basbousa gemacht.', true], ['Die Gäste sind um acht Uhr nach Hause gegangen.', false]],
  mc: [['Wie viele Kinder aus der Kita sind gekommen?', ['zwei', 'vier', 'fünf'], 2], ['Wie war Laila am Abend?', ['traurig', 'müde, aber glücklich', 'krank'], 1]],
  luecke: [['Mona hat einen ___ gebacken.', ['Schokoladenkuchen', 'Kuchen']], ['Laila hat die vier ___ ausgeblasen.', ['Kerzen']], ['Basbousa ist eine ägyptische ___.', ['Süßigkeit', 'Suessigkeit']]],
  offen: [['Wie haben Sie Ihren letzten Geburtstag gefeiert?', 'Ich habe mit meiner Familie gefeiert. Wir haben Kuchen gegessen.'], ['Was schenken Sie einem Kind zum Geburtstag?', 'Ich schenke ein Buch oder ein Spiel.']]
},
{
  n: 16, t: 'Urlaub an der Nordsee', ar: 'إجازة على بحر الشمال', thema: 'Reisen / Perfekt',
  bild: { datei: 'a1-16.jpg', alt: 'Menschen im Watt an der Nordsee bei Cuxhaven', autor: 'Ra Boe', lizenz: 'CC BY-SA 2.5', quelle: 'https://commons.wikimedia.org/wiki/File:Cuxhaven_watt_02.jpg' },
  text: [
    'Im August hatten Karim und Mona eine Woche Urlaub. Sie sind mit Laila an die Nordsee gefahren, nach Cuxhaven. Die Fahrt mit dem Zug hat ungefähr drei Stunden gedauert.',
    'Sie haben in einer Ferienwohnung gewohnt. Die Wohnung war klein, aber das Meer war nah. Jeden Tag sind sie an den Strand gegangen. Laila hat im Sand gespielt und Muscheln gesammelt. Das Wasser war kalt, nur 18 Grad! Karim ist aber geschwommen.',
    'Die Nordsee ist anders als das Mittelmeer in Alexandria. Es gibt Ebbe und Flut. Bei Ebbe ist das Wasser weg, und man kann im Watt laufen. Das hat Laila sehr gefallen.',
    'Am Abend haben sie oft Fisch gegessen. Das Wetter war wechselhaft: Mal hat die Sonne geschienen, mal hat es geregnet. Am Ende hat Mona gesagt: „Nächstes Jahr fahren wir wieder an die Nordsee!“'
  ],
  woerter: [['der Urlaub', 'الإجازة'], ['die Ferienwohnung', 'شقّة مصيف'], ['das Meer', 'البحر'], ['der Strand', 'الشاطئ'], ['die Muschel', 'الصَّدَفة'], ['schwimmen', 'يسبح'], ['Ebbe und Flut', 'الجَزْر والمدّ'], ['das Watt', 'الأرض الطينية عند الجَزْر'], ['wechselhaft', 'متقلّب']],
  rf: [['Die Familie hatte im August Urlaub.', true], ['Sie sind mit dem Auto gefahren.', false], ['Das Wasser war sehr warm.', false], ['Bei Ebbe kann man im Watt laufen.', true]],
  mc: [['Wo hat die Familie gewohnt?', ['in einem Hotel', 'in einer Ferienwohnung', 'bei Freunden'], 1], ['Was hat Laila am Strand gemacht?', ['Sie hat Muscheln gesammelt.', 'Sie ist geschwommen.', 'Sie hat Fisch gegessen.'], 0]],
  luecke: [['Die Familie ist nach ___ gefahren.', ['Cuxhaven']], ['Das Wasser war nur ___ Grad warm.', ['18']], ['Die Nordsee ist anders als das ___ in Alexandria.', ['Mittelmeer']]],
  offen: [['Wo haben Sie Ihren letzten Urlaub gemacht?', 'Ich habe meinen letzten Urlaub in Hurghada gemacht.'], ['Was haben Sie im Urlaub gemacht?', 'Ich bin geschwommen und habe viel geschlafen.']]
},
{
  n: 17, t: 'Wie lerne ich Wörter?', ar: 'كيف أتعلّم الكلمات؟', thema: 'Deutsch lernen',
  bild: { datei: 'a1-17.jpg', alt: 'Ein Schreibtisch mit Karteikarten und Büchern', autor: 'brewbooks from near Seattle, USA', lizenz: 'CC BY-SA 2.0', quelle: 'https://commons.wikimedia.org/wiki/File:Studying_for_a_Biochemistry_exam_-_Flickr_-_brewbooks.jpg' },
  text: [
    'Karim lernt seit fünf Monaten Deutsch. Am Anfang war es schwer. Er hat viele Wörter gelernt und schnell wieder vergessen. Dann hat ihm seine Lehrerin Tipps gegeben:',
    '1. Lernen Sie jeden Tag ein bisschen: lieber 15 Minuten jeden Tag als drei Stunden am Sonntag.\n2. Lernen Sie Nomen immer mit Artikel und Plural: der Tisch, die Tische.\n3. Schreiben Sie Wörter auf Karteikarten. Vorne steht das deutsche Wort, hinten das arabische.\n4. Sprechen Sie die Wörter laut.\n5. Kleben Sie Zettel in der Wohnung an die Dinge: an den Kühlschrank „der Kühlschrank“, an die Tür „die Tür“.\n6. Lernen Sie Wörter in Sätzen.',
    'Karim hat alle Tipps ausprobiert. Die Karteikarten findet er besonders gut. Er nimmt sie überallhin mit, zum Beispiel in die Stadtbahn. Jetzt kann er schon viel mehr sagen.',
    'Auf unserer Website gibt es auch einen Wortschatztrainer mit Karteikarten. Und Sie? Wie lernen Sie Wörter?'
  ],
  woerter: [['am Anfang', 'في البداية'], ['vergessen', 'ينسى'], ['der Tipp', 'النصيحة'], ['das Nomen', 'الاسم'], ['die Karteikarte', 'البطاقة التعليمية'], ['laut', 'بصوت عالٍ'], ['kleben', 'يلصق'], ['der Zettel', 'الورقة الصغيرة'], ['ausprobieren', 'يجرّب']],
  rf: [['Karim lernt seit fünf Monaten Deutsch.', true], ['Am Anfang war Deutsch leicht für Karim.', false], ['Man soll Nomen ohne Artikel lernen.', false], ['Karim findet die Karteikarten besonders gut.', true]],
  mc: [['Was ist besser?', ['drei Stunden am Sonntag', '15 Minuten jeden Tag', 'nur vor der Prüfung'], 1], ['Was steht hinten auf der Karteikarte?', ['das deutsche Wort', 'das arabische Wort', 'ein Bild'], 1]],
  luecke: [['Lernen Sie Nomen immer mit Artikel und ___.', ['Plural']], ['Sprechen Sie die Wörter ___.', ['laut']], ['Karim nimmt die Karteikarten mit, zum Beispiel in die ___.', ['Stadtbahn']]],
  offen: [['Wie lernen Sie neue Wörter?', 'Ich schreibe die Wörter in ein Heft und lerne sie jeden Abend.'], ['Welcher Tipp gefällt Ihnen? Warum?', 'Mir gefallen die Zettel in der Wohnung. Ich sehe die Wörter jeden Tag.']]
},
{
  n: 18, t: 'Der Sonntag in Deutschland', ar: 'يوم الأحد في ألمانيا', thema: 'Leben in Deutschland',
  bild: { datei: 'a1-18.jpg', alt: 'Schild: Sam-, Sonn- und Feiertag geschlossen', autor: 'Sae1962', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:Geschlossen.jpg' },
  text: [
    'Am Sonntag ist es in Deutschland ruhig. Die Geschäfte und Supermärkte sind geschlossen. Nur Bäckereien haben am Morgen ein paar Stunden geöffnet. Auch Tankstellen und viele Geschäfte im Bahnhof sind offen.',
    'Für Karim war das am Anfang komisch. In Kairo sind die Geschäfte jeden Tag bis spät in die Nacht geöffnet. In Ägypten ist das Wochenende auch anders: Es ist am Freitag und am Samstag.',
    'In Deutschland ist der Sonntag ein Ruhetag. Man soll keinen Lärm machen: nicht bohren, keinen Rasen mähen und keine laute Musik hören. Auch jeden Abend ab 22 Uhr ist Nachtruhe. Ruhe ist für die Nachbarn sehr wichtig.',
    'Viele Familien machen am Sonntag einen Ausflug oder besuchen Freunde. Karim und Mona gehen am Sonntag oft in den Park und telefonieren mit der Familie in Kairo. Tipp: Kaufen Sie am Samstag alles für den Sonntag ein!'
  ],
  woerter: [['ruhig', 'هادئ'], ['die Tankstelle', 'محطّة البنزين'], ['komisch', 'غريب'], ['der Ruhetag', 'يوم الراحة'], ['der Lärm', 'الضوضاء / الدوشة'], ['bohren', 'يثقب (بالشنيور)'], ['den Rasen mähen', 'يقصّ العشب'], ['die Nachtruhe', 'وقت الهدوء ليلًا'], ['der Ausflug', 'الرحلة / النزهة']],
  rf: [['Am Sonntag sind die Supermärkte geschlossen.', true], ['Bäckereien sind am Sonntag den ganzen Tag geöffnet.', false], ['In Ägypten ist das Wochenende am Freitag und am Samstag.', true], ['Am Sonntag darf man laute Musik hören.', false]],
  mc: [['Ab wann ist jeden Abend Nachtruhe?', ['ab 20 Uhr', 'ab 22 Uhr', 'ab 24 Uhr'], 1], ['Was machen Karim und Mona am Sonntag oft?', ['Sie gehen einkaufen.', 'Sie mähen den Rasen.', 'Sie gehen in den Park.'], 2]],
  luecke: [['Auch Tankstellen und viele Geschäfte im ___ sind offen.', ['Bahnhof']], ['Der Sonntag ist in Deutschland ein ___.', ['Ruhetag']], ['Ruhe ist für die ___ sehr wichtig.', ['Nachbarn']]],
  offen: [['Was machen Sie am Sonntag?', 'Am Sonntag schlafe ich lange und besuche meine Familie.'], ['Wann ist in Ägypten Wochenende?', 'In Ägypten ist das Wochenende am Freitag und am Samstag.']]
},
{
  n: 19, t: 'Müll trennen', ar: 'فرز القمامة', thema: 'Leben in Deutschland / Umwelt',
  bild: { datei: 'a1-19.jpg', alt: 'Vier Mülltonnen: Bioabfall, Restmüll, gelbe Tonne und Papier', autor: '3268zauber', lizenz: 'CC BY-SA 3.0', quelle: 'https://commons.wikimedia.org/wiki/File:M%C3%BClltonnen_diverse.JPG' },
  text: [
    'In Deutschland trennt man den Müll. Das ist gut für die Umwelt. In vielen Häusern gibt es vier Tonnen. Die gelbe Tonne oder der gelbe Sack ist für Verpackungen aus Plastik und Metall, zum Beispiel für Joghurtbecher und Dosen. Die blaue Tonne ist für Papier und Karton. Die braune Tonne ist für Bioabfall, zum Beispiel für Obst und Gemüse. Die schwarze oder graue Tonne ist für den Restmüll.',
    'Glas bringt man zum Glascontainer. Es gibt Container für Weißglas, Grünglas und Braunglas. Für viele Plastikflaschen und Dosen bezahlt man Pfand. Man bringt sie in den Supermarkt zurück und bekommt das Geld wieder.',
    'Am Anfang hat Karim oft Fehler gemacht. Dann hat ihm ein Nachbar alles erklärt. Auf der Website von der Stadt gibt es auch eine Liste: Was kommt in welche Tonne? Jetzt trennt die ganze Familie den Müll. Auch Laila weiß: „Die Bananenschale kommt in die braune Tonne!“'
  ],
  woerter: [['der Müll', 'القمامة'], ['trennen', 'يفرز / يفصل'], ['die Tonne', 'صندوق القمامة'], ['die Verpackung', 'التغليف / العبوة'], ['die Dose', 'العلبة المعدنية'], ['der Bioabfall', 'النفايات العضوية'], ['der Restmüll', 'باقي القمامة'], ['das Pfand', 'التأمين المسترد على الزجاجات'], ['erklären', 'يشرح']],
  rf: [['Papier kommt in die blaue Tonne.', true], ['Glas kommt in die gelbe Tonne.', false], ['Für viele Plastikflaschen bezahlt man Pfand.', true], ['Karim hat am Anfang keine Fehler gemacht.', false]],
  mc: [['Wohin kommen Joghurtbecher?', ['in die gelbe Tonne', 'in die blaue Tonne', 'in die braune Tonne'], 0], ['Wer hat Karim alles erklärt?', ['die Lehrerin', 'ein Nachbar', 'Laila'], 1]],
  luecke: [['Obst und Gemüse kommen in die ___ Tonne.', ['braune']], ['Glas bringt man zum ___.', ['Glascontainer', 'Container']], ['Die Bananenschale kommt in die ___ Tonne.', ['braune']]],
  offen: [['Trennen Sie den Müll? Wie?', 'Ja. Papier kommt in die blaue Tonne und Plastik in die gelbe Tonne.'], ['Wie ist das in Ägypten?', 'In Ägypten trennen viele Menschen den Müll nicht. Aber das ändert sich langsam.']]
},
{
  n: 20, t: 'Ein Jahr in Deutschland', ar: 'عام في ألمانيا', thema: 'Rückblick / Perfekt',
  bild: { datei: 'a1-20.jpg', alt: 'Der Kröpcke in Hannover', autor: 'ChristianSchd', lizenz: 'CC BY-SA 3.0', quelle: 'https://commons.wikimedia.org/wiki/File:Kroepcke_square_Hanover_Germany_a.jpg' },
  text: [
    'Vor einem Jahr ist Karim nach Deutschland gekommen. Am Anfang war alles neu und schwer: die Sprache, das Wetter und das Essen. Am ersten Tag hat er fast kein Wort verstanden.',
    'Dann hat er einen Deutschkurs gemacht. Er hat jeden Tag gelernt und viel gesprochen: im Kurs, beim Fußball und bei der Arbeit. Jetzt kann er einkaufen, einen Termin beim Arzt machen und mit den Nachbarn sprechen. Im März hat er die Prüfung A1 bestanden. Jetzt lernt er für A2.',
    'Mona lernt auch Deutsch, und Laila spricht schon sehr gut Deutsch. Sie hat es in der Kita gelernt. Manchmal korrigiert sie ihren Papa!',
    'Was vermisst Karim? Seine Familie, die Sonne und das ägyptische Essen. Aber er hat in Hannover auch neue Freunde gefunden. Er sagt: „Deutschland ist jetzt auch ein bisschen meine Heimat.“ Sein Tipp für neue Lernende: „Haben Sie keine Angst vor Fehlern. Sprechen Sie, sprechen Sie, sprechen Sie!“'
  ],
  woerter: [['vor einem Jahr', 'منذ عام'], ['die Sprache', 'اللغة'], ['verstehen', 'يفهم'], ['die Prüfung bestehen', 'ينجح في الامتحان'], ['korrigieren', 'يصحّح'], ['finden', 'يجد'], ['die Heimat', 'الوطن'], ['die Angst', 'الخوف'], ['der Fehler', 'الخطأ']],
  rf: [['Karim ist vor einem Jahr nach Deutschland gekommen.', true], ['Am ersten Tag hat Karim alles verstanden.', false], ['Karim hat die Prüfung A1 bestanden.', true], ['Laila spricht noch kein Deutsch.', false]],
  mc: [['Wo hat Laila Deutsch gelernt?', ['in der Kita', 'im Deutschkurs', 'in Ägypten'], 0], ['Was ist Karims Tipp?', ['Lernen Sie nur Grammatik.', 'Haben Sie keine Angst vor Fehlern.', 'Sprechen Sie wenig.'], 1]],
  luecke: [['Im März hat Karim die Prüfung ___ bestanden.', ['A1']], ['Manchmal ___ Laila ihren Papa.', ['korrigiert']], ['Karim hat in Hannover neue ___ gefunden.', ['Freunde']]],
  offen: [['Seit wann lernen Sie Deutsch?', 'Ich lerne seit drei Monaten Deutsch.'], ['Was vermissen Sie, wenn Sie nicht zu Hause sind?', 'Ich vermisse meine Familie und das Essen von meiner Mutter.']]
}
];
