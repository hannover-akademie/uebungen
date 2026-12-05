/* Hannover Sprachakademie – Blog „اقرأ وتدرّب“, Niveau A2 (Themen wie Netzwerk neu A2, Kapitel 1–12; steigend von ca. 150 auf ca. 250 Wörter).
   Felder wie A1, dazu: art (Textsorte), kap (Kapitel), stimme ('w' | 'm' – Vorlesestimme), rollen { Name: 'w' | 'w2' | 'm' | 'm2' } für Absätze „Name: …“.
   Fragen: rf (4), mc (3), luecke (3), offen (2). */
window.HA_BLOG = window.HA_BLOG || {};
window.HA_BLOG.a2 = [
{
  n: 1, kap: 1, t: 'Stationen meines Lebens', ar: 'محطات حياتي', thema: 'Lebensstationen', art: 'Blog', stimme: 'w',
  bild: { datei: 'a2-01.jpg', alt: 'Die Universität Alexandria', autor: 'Faris El-Gwely', lizenz: 'CC BY-SA 3.0', quelle: 'https://commons.wikimedia.org/wiki/File:Alexandria_University,_The_Main_Building.JPG' },
  text: [
    'Hallo, ich bin Mona, Karims Frau. Viele Leserinnen und Leser fragen mich: „Wie war dein Leben in Ägypten?“ Heute erzähle ich es euch.',
    'Ich bin in Alexandria geboren und dort auch zur Schule gegangen. Nach der Schule habe ich an der Universität Alexandria Biologie studiert, weil ich die Natur schon immer spannend gefunden habe. Nach dem Studium habe ich zwei Jahre in einem Labor gearbeitet.',
    'Mit 24 Jahren habe ich Karim auf der Hochzeit von meiner Cousine kennengelernt. Ein Jahr später haben wir geheiratet, und dann ist unsere Tochter Laila auf die Welt gekommen. Das war der schönste Tag in meinem Leben!',
    'Vor einem Jahr sind wir nach Hannover gezogen, weil Karim hier als Ingenieur arbeiten wollte. Am Anfang war alles schwer. Ich habe fast nichts verstanden und meine Familie sehr vermisst.',
    'Heute geht es mir viel besser. Ich besuche einen Deutschkurs und habe schon nette Freundinnen gefunden. Mein Ziel? Ich möchte wieder in einem Labor arbeiten. Und ihr? Was waren die wichtigsten Stationen in eurem Leben? Schreibt es in die Kommentare!'
  ],
  woerter: [['die Station, -en', 'المحطة'], ['geboren sein', 'وُلد'], ['zur Schule gehen (ist gegangen)', 'ذهب إلى المدرسة'], ['studieren', 'درس في الجامعة'], ['spannend', 'مشوّق'], ['das Labor, -e', 'المختبر'], ['kennenlernen', 'تعرّف على'], ['heiraten', 'تزوّج'], ['auf die Welt kommen', 'وُلد / جاء إلى الدنيا'], ['ziehen nach (ist gezogen)', 'انتقل إلى'], ['vermissen', 'افتقد'], ['das Ziel, -e', 'الهدف']],
  rf: [['Mona hat in Kairo studiert.', false], ['Mona hat nach dem Studium in einem Labor gearbeitet.', true], ['Mona und Karim haben sich auf einer Hochzeit kennengelernt.', true], ['Mona hat am Anfang in Hannover alles gut verstanden.', false]],
  mc: [['Warum hat Mona Biologie studiert?', ['Weil ihre Eltern das wollten.', 'Weil sie die Natur spannend findet.', 'Weil das Studium kurz ist.'], 1],
       ['Warum ist die Familie nach Hannover gezogen?', ['Weil Karim dort arbeiten wollte.', 'Weil Mona dort studieren wollte.', 'Weil Monas Cousine dort wohnt.'], 0],
       ['Was möchte Mona in Zukunft machen?', ['einen Deutschkurs geben', 'wieder in einem Labor arbeiten', 'nach Alexandria zurückgehen'], 1]],
  luecke: [['Mona ist in ___ geboren.', ['Alexandria']], ['Mona und Karim haben ein Jahr später ___.', ['geheiratet']], ['Am Anfang hat Mona ihre Familie sehr ___.', ['vermisst']]],
  offen: [['Wo sind Sie geboren und wo sind Sie zur Schule gegangen?', 'Ich bin in Tanta geboren. Dort bin ich auch zur Schule gegangen. Danach habe ich in Kairo studiert.'],
          ['Was war ein wichtiger Tag in Ihrem Leben? Warum?', 'Ein wichtiger Tag war meine Hochzeit, weil meine ganze Familie da war. Wir haben zusammen gegessen und viel gelacht.']]
},
{
  n: 2, kap: 1, t: 'Was machst du in deiner Freizeit?', ar: 'ماذا تفعل في وقت فراغك؟', thema: 'Freizeit', art: 'Forum', stimme: 'm2', rollen: { Jana: 'w2', Yusuf: 'm', Mona: 'w' },
  bild: { datei: 'a2-02.jpg', alt: 'Ein Weg im Herbst im Stadtwald Eilenriede in Hannover', autor: 'Bärbel Miemietz', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:2025-10-29_Eilenriede_Hannover_1280423.jpg' },
  text: [
    'Forum „Neu in Hannover“ – Thema der Woche: Was machst du in deiner Freizeit?',
    'Jana: Ich bin Krankenpflegerin und arbeite oft nachts. In meiner Freizeit gehe ich gern in der Eilenriede spazieren, weil ich dort die Ruhe genieße. Letzten Sonntag bin ich drei Stunden durch den Wald gelaufen. Danach war ich müde, aber glücklich.',
    'Yusuf: Ich bin 19 und komme aus Syrien. Ich spiele seit zwei Jahren Fußball in einem Verein. Wir trainieren zweimal pro Woche. Am Samstag haben wir ein wichtiges Spiel gewonnen, und ich habe sogar ein Tor geschossen! Außerdem treffe ich gern Freunde im Café.',
    'Mona: Ich habe eine kleine Tochter und nicht viel Freizeit. Aber am Abend lese ich gern, wenn Laila schläft. Am Wochenende gehen wir oft zusammen in den Park. Gestern haben wir Fahrräder ausgeliehen und sind um den Maschsee gefahren. Das hat allen Spaß gemacht.',
    'Und du? Was machst du gern? Schreib uns!'
  ],
  woerter: [['die Freizeit', 'وقت الفراغ'], ['spazieren gehen', 'يتمشّى'], ['die Ruhe genießen', 'يستمتع بالهدوء'], ['laufen (ist gelaufen)', 'مشى / جرى'], ['der Verein, -e', 'النادي / الجمعية'], ['trainieren', 'يتدرّب'], ['gewinnen (hat gewonnen)', 'فاز'], ['ein Tor schießen (hat geschossen)', 'سجّل هدفًا'], ['ausleihen (hat ausgeliehen)', 'استعار / استأجر'], ['Spaß machen', 'يكون ممتعًا'], ['die Krankenpflegerin, -nen', 'الممرّضة']],
  rf: [['Jana arbeitet oft in der Nacht.', true], ['Jana war nach dem Spaziergang traurig.', false], ['Yusuf spielt seit zwei Jahren in einem Fußballverein.', true], ['Mona liest am Morgen, wenn Laila schläft.', false]],
  mc: [['Warum geht Jana gern in die Eilenriede?', ['Weil sie dort Freunde trifft.', 'Weil sie dort die Ruhe genießt.', 'Weil sie dort Fußball spielt.'], 1],
       ['Was ist am Samstag passiert?', ['Yusufs Mannschaft hat gewonnen.', 'Yusuf war krank.', 'Yusuf hat im Café gearbeitet.'], 0],
       ['Was hat Monas Familie gestern gemacht?', ['Sie hat Fahrräder gekauft.', 'Sie ist mit dem Fahrrad um den Maschsee gefahren.', 'Sie ist im Maschsee geschwommen.'], 1]],
  luecke: [['Yusufs Mannschaft trainiert zweimal pro ___.', ['Woche']], ['Yusuf hat am Samstag ein ___ geschossen.', ['Tor']], ['Mona hat nicht viel ___, weil sie eine kleine Tochter hat.', ['Freizeit']]],
  offen: [['Was machen Sie gern in Ihrer Freizeit?', 'In meiner Freizeit spiele ich gern Fußball und treffe meine Freunde. Am Wochenende gehe ich oft mit meiner Familie spazieren.'],
          ['Was haben Sie letztes Wochenende gemacht?', 'Letztes Wochenende habe ich meine Eltern besucht. Wir haben zusammen gegessen, und am Abend sind wir am Nil spazieren gegangen.']]
},
{
  n: 3, kap: 1, t: 'Koschari für die Nachbarn', ar: 'كشري للجيران', thema: 'Essen und Geschmack', art: 'Blog', stimme: 'm',
  bild: { datei: 'a2-03.jpg', alt: 'Ein Teller Koschari mit Linsen, Nudeln, Kichererbsen und gebratenen Zwiebeln', autor: 'Dina Said', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:Egyptian_food_Koshary.jpg' },
  text: [
    'Letzten Samstag haben Mona und ich unsere Nachbarn zum Essen eingeladen: Familie Schulz aus dem zweiten Stock. Wir haben Koschari gekocht, weil das ein typisches Gericht aus Ägypten ist.',
    'Koschari ist ein einfaches Essen, aber man braucht viel Zeit. Man kocht Reis, Linsen und Nudeln. Dazu gibt es Kichererbsen, eine Tomatensoße und gebratene Zwiebeln. Mona hat die Zwiebeln geschnitten und gebraten, und ich habe die Soße gemacht. Nach zwei Stunden war alles fertig.',
    'Um sieben Uhr sind die Nachbarn gekommen. Herr Schulz hat zuerst ein bisschen probiert und gesagt: „Hm, das schmeckt aber gut!“ Seine Frau hat die Soße probiert und gelacht: „Die ist aber scharf!“ Wir haben ihr schnell ein Glas Wasser gegeben. Ihr Sohn Ben hat zweimal genommen.',
    'Zum Nachtisch haben wir Tee und Basbusa serviert. Die Basbusa war für Familie Schulz sehr süß, aber sie haben alles aufgegessen.',
    'Am Ende hat Frau Schulz gefragt: „Könnt ihr mir das Rezept geben?“ Nächsten Monat laden sie uns ein. Dann probieren wir ein deutsches Gericht.'
  ],
  woerter: [['einladen (hat eingeladen)', 'دعا'], ['das Gericht, -e', 'الطبق / الأكلة'], ['typisch', 'نموذجي / مشهور'], ['die Linse, -n', 'العدس'], ['die Kichererbse, -n', 'الحمّص'], ['die Zwiebel, -n', 'البصل'], ['braten (hat gebraten)', 'قلى / حمّر'], ['probieren', 'تذوّق / جرّب'], ['scharf', 'حارّ'], ['süß', 'حلو'], ['der Nachtisch', 'الحلوى بعد الأكل'], ['das Rezept, -e', 'الوصفة']],
  rf: [['Familie Schulz wohnt im zweiten Stock.', true], ['Koschari kocht man in zehn Minuten.', false], ['Frau Schulz hat die Soße scharf gefunden.', true], ['Ben hat nur ein bisschen gegessen.', false]],
  mc: [['Warum haben Mona und Karim Koschari gekocht?', ['Weil es ein typisches Gericht aus Ägypten ist.', 'Weil Familie Schulz es bestellt hat.', 'Weil es schnell fertig ist.'], 0],
       ['Wer hat die Soße gemacht?', ['Mona', 'Karim', 'Herr Schulz'], 1],
       ['Was passiert nächsten Monat?', ['Familie Schulz zieht um.', 'Familie Schulz lädt Mona und Karim ein.', 'Mona und Karim fahren nach Ägypten.'], 1]],
  luecke: [['Zum Koschari gibt es eine Soße aus ___.', ['Tomaten']], ['Mona hat die ___ geschnitten und gebraten.', ['Zwiebeln']], ['Zum Nachtisch gab es Tee und ___.', ['Basbusa']]],
  offen: [['Was ist ein typisches Gericht aus Ihrem Land? Wie schmeckt es?', 'Ein typisches Gericht aus Ägypten ist Mahschi. Das ist Gemüse mit Reis. Es schmeckt sehr lecker.'],
          ['Wen haben Sie zuletzt zum Essen eingeladen?', 'Letzte Woche habe ich meine Kollegen eingeladen. Ich habe Reis mit Hähnchen gekocht, und alle haben es gern gegessen.']]
},
{
  n: 4, kap: 2, t: 'Schule in Ägypten und in Deutschland', ar: 'المدرسة في مصر وفي ألمانيا', thema: 'Schule', art: 'Blog', stimme: 'm',
  bild: { datei: 'a2-04.jpg', alt: 'Ein Wegweiser zu verschiedenen Schulen: Gymnasium, Realschule, Hauptschule', autor: 'Joachim Müllerchen', lizenz: 'CC BY 2.5', quelle: 'https://commons.wikimedia.org/wiki/File:Schulen_Wegweiser.jpg' },
  text: [
    'Unsere Tochter Laila kommt in zwei Jahren in die Schule. Im Moment informiere ich mich über das Schulsystem in Deutschland. Dabei denke ich oft an meine eigene Schulzeit in Kairo.',
    'In Ägypten musste ich jeden Morgen eine Schuluniform tragen. In meiner Klasse waren über 40 Schüler. Wir mussten viel auswendig lernen, und wir durften im Unterricht nicht viel sprechen. Am Nachmittag hatte ich oft Nachhilfe, weil die Prüfungen sehr schwer waren. Mein Lieblingsfach war Mathe, aber Englisch konnte ich nicht so gut.',
    'In Deutschland ist vieles anders. Die Kinder gehen zuerst vier Jahre auf die Grundschule. Danach gibt es verschiedene Schulen, zum Beispiel die Realschule oder das Gymnasium. Mit dem Abitur vom Gymnasium kann man studieren. Viele junge Leute machen nach der Schule aber eine Ausbildung.',
    'Die Lehrerin von unserem Nachbarssohn Ben hat mir erzählt: „Bei uns sollen die Kinder viel fragen und in Gruppen arbeiten.“ Das gefällt mir. Ich wollte als Kind auch immer mehr fragen, aber ich durfte nicht.'
  ],
  woerter: [['die Schulzeit', 'أيام المدرسة'], ['die Schuluniform, -en', 'الزيّ المدرسي'], ['auswendig lernen', 'حفظ عن ظهر قلب'], ['der Unterricht', 'الحصّة / الدرس'], ['die Nachhilfe', 'الدرس الخصوصي'], ['das Lieblingsfach, -fächer', 'المادة المفضّلة'], ['die Grundschule, -n', 'المدرسة الابتدائية'], ['das Gymnasium, Gymnasien', 'المدرسة الثانوية (تؤهّل للجامعة)'], ['das Abitur', 'شهادة الثانوية العامة'], ['die Ausbildung, -en', 'التدريب المهني'], ['verschieden', 'مختلف'], ['in Gruppen arbeiten', 'يعمل في مجموعات']],
  rf: [['Laila geht schon in die Schule.', false], ['In Karims Klasse waren mehr als 40 Schüler.', true], ['Karim konnte sehr gut Englisch.', false], ['In Deutschland gehen die Kinder zuerst auf die Grundschule.', true]],
  mc: [['Warum hatte Karim am Nachmittag oft Nachhilfe?', ['Weil die Prüfungen sehr schwer waren.', 'Weil er Mathe nicht mochte.', 'Weil seine Eltern Lehrer waren.'], 0],
       ['Was braucht man in Deutschland für ein Studium?', ['die Grundschule', 'das Abitur', 'eine Schuluniform'], 1],
       ['Was gefällt Karim an der deutschen Schule?', ['Die Kinder tragen eine Uniform.', 'Die Kinder sollen viel fragen.', 'Die Kinder lernen viel auswendig.'], 1]],
  luecke: [['In Ägypten musste Karim eine Schuluniform ___.', ['tragen']], ['Karims Lieblingsfach war ___.', ['Mathe', 'Mathematik']], ['Viele junge Leute machen nach der Schule eine ___.', ['Ausbildung']]],
  offen: [['Was mussten Sie in Ihrer Schulzeit machen?', 'Ich musste jeden Tag eine Schuluniform tragen und viele Hausaufgaben machen. Am Wochenende musste ich auch lernen.'],
          ['Was war Ihr Lieblingsfach? Warum?', 'Mein Lieblingsfach war Arabisch, weil ich gern Geschichten gelesen habe. Mein Lehrer war auch sehr nett.']]
},
{
  n: 5, kap: 2, t: 'Ausbildung statt Studium', ar: 'تدريب مهني بدلًا من الجامعة', thema: 'Ausbildung', art: 'Interview', stimme: 'w', rollen: { Reporterin: 'w', Yusuf: 'm' },
  bild: { datei: 'a2-05.jpg', alt: 'Ein leerer Klassenraum in einer Schule', autor: 'Martin Kraft', lizenz: 'CC BY-SA 3.0', quelle: 'https://commons.wikimedia.org/wiki/File:Klassenraum_Grundschule.jpg' },
  text: [
    'In Deutschland machen viele junge Leute eine Ausbildung. Wir haben mit Yusuf Haddad gesprochen. Er ist 19 und macht eine Ausbildung als Elektroniker.',
    'Reporterin: Yusuf, wie lange bist du schon in Deutschland?',
    'Yusuf: Seit vier Jahren. Am Anfang musste ich zuerst Deutsch lernen. Dann bin ich auf eine Berufsschule gegangen und habe dort meinen Schulabschluss gemacht.',
    'Reporterin: Warum hast du kein Studium angefangen?',
    'Yusuf: Ich wollte schnell Geld verdienen und meiner Familie helfen. In einer Ausbildung bekommt man schon im ersten Jahr Geld. Außerdem arbeite ich gern mit den Händen.',
    'Reporterin: Wie sieht deine Woche aus?',
    'Yusuf: Drei Tage bin ich im Betrieb. Dort repariere ich mit meinem Kollegen Lampen und Leitungen. An zwei Tagen gehe ich in die Berufsschule. Dort lernen wir die Theorie.',
    'Reporterin: Was war am Anfang schwer?',
    'Yusuf: Die Fachwörter! Ich konnte die Texte in der Berufsschule oft nicht verstehen. Aber mein Chef hat mir sehr geholfen. Er hat mir jedes Wort erklärt.',
    'Reporterin: Was möchtest du nach der Ausbildung machen?',
    'Yusuf: Ich möchte in meinem Betrieb bleiben. Und vielleicht mache ich später den Meister.'
  ],
  woerter: [['die Ausbildung, -en', 'التدريب المهني'], ['der Betrieb, -e', 'الشركة / مكان العمل'], ['die Berufsschule, -n', 'المدرسة المهنية'], ['der Schulabschluss, -abschlüsse', 'الشهادة المدرسية'], ['Geld verdienen', 'يكسب المال'], ['mit den Händen arbeiten', 'يعمل بيديه'], ['reparieren', 'يصلّح'], ['die Leitung, -en', 'السلك / الخطّ الكهربائي'], ['die Theorie', 'الجانب النظري'], ['das Fachwort, -wörter', 'المصطلح المهني'], ['erklären', 'يشرح'], ['den Meister machen', 'يحصل على شهادة المعلّم الحِرفي']],
  rf: [['Yusuf ist seit vier Jahren in Deutschland.', true], ['Yusuf bekommt in der Ausbildung kein Geld.', false], ['Yusuf ist an drei Tagen im Betrieb.', true], ['Der Chef hat Yusuf nicht geholfen.', false]],
  mc: [['Warum hat Yusuf kein Studium angefangen?', ['Weil er schlechte Noten hatte.', 'Weil er schnell Geld verdienen wollte.', 'Weil seine Eltern das nicht wollten.'], 1],
       ['Was macht Yusuf in der Berufsschule?', ['Er repariert Lampen.', 'Er lernt die Theorie.', 'Er gibt Deutschkurse.'], 1],
       ['Was war für Yusuf am Anfang schwer?', ['die Fachwörter', 'die Arbeit mit den Händen', 'der Weg zum Betrieb'], 0]],
  luecke: [['Yusuf macht eine Ausbildung als ___.', ['Elektroniker']], ['An zwei Tagen geht Yusuf in die ___.', ['Berufsschule']], ['Nach der Ausbildung möchte Yusuf in seinem ___ bleiben.', ['Betrieb']]],
  offen: [['Möchten Sie lieber eine Ausbildung machen oder studieren? Warum?', 'Ich möchte lieber eine Ausbildung machen, weil ich gern praktisch arbeite. Außerdem verdient man schon in der Ausbildung Geld.'],
          ['Was wollten Sie als Kind werden?', 'Als Kind wollte ich Pilot werden, weil ich gern reisen wollte. Heute bin ich Buchhalter.']]
},
{
  n: 6, kap: 3, t: 'Ein Tag ohne Handy', ar: 'يوم بلا هاتف', thema: 'Medien', art: 'Blog', stimme: 'w2',
  bild: { datei: 'a2-06.jpg', alt: 'Eine Hand hält ein Smartphone', autor: 'Dennis Cortés cortes', lizenz: 'CC0', quelle: 'https://commons.wikimedia.org/wiki/File:Black_smartphone_in_hand_(Unsplash).jpg' },
  text: [
    'Ich heiße Lena und bin 26 Jahre alt. Ich glaube, dass ich zu viel am Handy bin: jeden Tag fast fünf Stunden! Letzte Woche habe ich ein Experiment gemacht: Ich habe mein Handy einen ganzen Tag lang ausgeschaltet.',
    'Am Morgen war es komisch. Normalerweise weckt mich mein Handy, aber dieses Mal hat ein alter Wecker geklingelt. Beim Frühstück habe ich keine Nachrichten gelesen. Ich habe Zeitung gelesen und meinen Tee langsamer getrunken als sonst.',
    'Mittags wollte ich eine Freundin anrufen, aber das ging ja nicht. Also bin ich zu ihr gefahren. Wir haben eine Stunde im Café gesessen und viel gelacht. Das war schöner als jeder Chat!',
    'Am Nachmittag hatte ich ein Problem: Ich wollte mit dem Bus fahren, aber ich kannte den Fahrplan nicht. Ich musste eine Frau an der Haltestelle fragen. Sie war sehr freundlich.',
    'Am Abend habe ich ein Buch gelesen und bin früher als sonst ins Bett gegangen. Ich habe so gut geschlafen wie lange nicht mehr.',
    'Mein Fazit: Ein Tag ohne Handy ist nicht leicht, aber er ist ruhiger. Ich finde, dass das Handy sehr praktisch ist. Aber das Wichtigste sind die Menschen um uns herum.'
  ],
  woerter: [['das Experiment, -e', 'التجربة'], ['ausschalten', 'يطفئ'], ['der Wecker, -', 'المنبّه'], ['klingeln', 'يرنّ'], ['die Nachricht, -en', 'الرسالة / الخبر'], ['normalerweise', 'عادةً'], ['anrufen (hat angerufen)', 'اتّصل'], ['der Fahrplan, -pläne', 'جدول المواعيد'], ['die Haltestelle, -n', 'المحطّة (أتوبيس/ترام)'], ['das Fazit', 'الخلاصة'], ['praktisch', 'عملي'], ['ruhig', 'هادئ']],
  rf: [['Lena ist jeden Tag ungefähr fünf Stunden am Handy.', true], ['Am Morgen hat Lenas Handy geklingelt.', false], ['Lena hat ihre Freundin im Café getroffen.', true], ['Lena hat am Abend schlecht geschlafen.', false]],
  mc: [['Was hat Lena beim Frühstück gemacht?', ['Sie hat Nachrichten auf dem Handy gelesen.', 'Sie hat Zeitung gelesen.', 'Sie hat mit einer Freundin telefoniert.'], 1],
       ['Welches Problem hatte Lena am Nachmittag?', ['Sie hat den Bus verpasst.', 'Sie kannte den Fahrplan nicht.', 'Sie hat ihre Tasche verloren.'], 1],
       ['Was ist für Lena am wichtigsten?', ['das Handy', 'die Menschen um sie herum', 'ein guter Wecker'], 1]],
  luecke: [['Lena hat ihr Handy einen ganzen Tag lang ___.', ['ausgeschaltet']], ['Das Treffen im Café war schöner als jeder ___.', ['Chat']], ['Lena musste eine Frau an der ___ fragen.', ['Haltestelle']]],
  offen: [['Wie lange sind Sie jeden Tag am Handy? Was machen Sie damit?', 'Ich bin jeden Tag ungefähr drei Stunden am Handy. Ich schreibe Nachrichten, sehe Videos und lerne Deutsch mit einer App.'],
          ['Finden Sie, dass man ohne Handy leben kann? Warum (nicht)?', 'Ich finde, dass man ohne Handy leben kann, aber es ist schwer. Das Handy ist sehr praktisch, zum Beispiel für den Fahrplan.']]
},
{
  n: 7, kap: 3, t: 'Videoanruf mit Kairo', ar: 'مكالمة فيديو مع القاهرة', thema: 'Medien und Familie', art: 'Blog', stimme: 'm',
  bild: { datei: 'a2-07.jpg', alt: 'Ein Laptop mit einem Videoanruf', autor: 'Caio.st.oliveira', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:Ci%C3%AAncia_divulgada,_aqui_e_fora_%E2%80%93_sess%C3%A3o_Talk_For_Us_do_CeDRI,_Bragan%C3%A7a.jpg' },
  text: [
    'Jeden Freitag um sechs Uhr klingelt bei uns der Laptop: Meine Eltern in Kairo rufen an. Früher war das schwieriger. Meine Mutter hatte nur ein altes Handy und konnte keine Videoanrufe machen.',
    'Letzten Sommer hat ihr mein Bruder Omar ein Smartphone geschenkt. Er hat ihr alles gezeigt: wie man die App öffnet, wie man anruft und wie man die Kamera einschaltet. Am Anfang haben wir oft nur ihr Ohr gesehen, weil sie das Handy ans Ohr gehalten hat. Wir haben sehr gelacht!',
    'Heute ist sie schneller als mein Vater. Sie schickt uns jeden Tag Fotos von ihrem Essen und fragt: „Was habt ihr heute gekocht?“',
    'Für Laila sind die Anrufe am schönsten. Sie zeigt der Oma ihre Bilder aus dem Kindergarten und singt arabische Lieder. Meine Mutter sagt immer, dass Laila jede Woche größer wird.',
    'Natürlich ist ein Videoanruf nicht so schön wie ein Besuch. Ich kann meine Eltern nicht umarmen. Aber ich bin froh, dass wir uns jede Woche sehen können. Im Sommer fliegen wir nach Kairo. Dann gibt es keinen Bildschirm zwischen uns.'
  ],
  woerter: [['der Videoanruf, -e', 'مكالمة الفيديو'], ['früher', 'في الماضي'], ['schwierig', 'صعب'], ['schenken', 'أهدى'], ['zeigen', 'أرى / عرض'], ['einschalten', 'يشغّل'], ['das Ohr, -en', 'الأذن'], ['schicken', 'يرسل'], ['der Kindergarten, -gärten', 'الحضانة'], ['umarmen', 'يحضن'], ['froh', 'سعيد / مسرور'], ['der Bildschirm, -e', 'الشاشة']],
  rf: [['Karims Eltern rufen jeden Freitag an.', true], ['Karims Mutter hatte früher ein modernes Handy.', false], ['Heute ist Karims Vater schneller als seine Mutter.', false], ['Im Sommer fliegt die Familie nach Kairo.', true]],
  mc: [['Wer hat der Mutter das Smartphone geschenkt?', ['Karim', 'Omar', 'Mona'], 1],
       ['Warum haben alle am Anfang gelacht?', ['Weil sie nur das Ohr der Mutter gesehen haben.', 'Weil der Vater gesungen hat.', 'Weil Laila geweint hat.'], 0],
       ['Was macht Laila bei den Anrufen?', ['Sie kocht mit der Oma.', 'Sie zeigt ihre Bilder und singt.', 'Sie liest ein Buch vor.'], 1]],
  luecke: [['Die Mutter schickt jeden Tag Fotos von ihrem ___.', ['Essen']], ['Bei einem Videoanruf kann Karim seine Eltern nicht ___.', ['umarmen']], ['Laila zeigt der Oma Bilder aus dem ___.', ['Kindergarten']]],
  offen: [['Wie oft sprechen Sie mit Ihrer Familie? Wie?', 'Ich spreche zweimal pro Woche mit meiner Familie. Meistens machen wir am Abend einen Videoanruf.'],
          ['Was ist besser: ein Anruf oder ein Besuch? Warum?', 'Ein Besuch ist besser als ein Anruf, weil man die Familie umarmen und zusammen essen kann.']]
},
{
  n: 8, kap: 3, t: 'Die Stadtbibliothek: mehr als Bücher', ar: 'المكتبة العامة: أكثر من مجرّد كتب', thema: 'Medien', art: 'Informationstext', stimme: 'w2',
  bild: { datei: 'a2-08.jpg', alt: 'Regale mit Büchern in der Stadtbibliothek Hannover', autor: 'D4bdvn1', lizenz: 'gemeinfrei (Public Domain)', quelle: 'https://commons.wikimedia.org/wiki/File:Stadtbibliothek_Hannover.jpg' },
  text: [
    'Viele Menschen denken, dass es in einer Bibliothek nur Bücher gibt. Aber eine Stadtbibliothek hat viel mehr: Filme, Zeitschriften, Hörbücher und Spiele. Man kann auch E-Books auf dem Handy oder auf dem Tablet lesen.',
    'Zum Ausleihen braucht man einen Bibliotheksausweis. Den bekommt man an der Information. Man muss nur den Pass oder den Personalausweis mitbringen. In vielen Bibliotheken ist der Ausweis für Kinder und Jugendliche kostenlos. Erwachsene bezahlen meistens eine kleine Gebühr im Jahr.',
    'Bücher kann man normalerweise vier Wochen behalten. Wenn man länger lesen möchte, kann man die Leihfrist online verlängern. Aber Vorsicht: Bei einer Verspätung muss man meistens etwas bezahlen.',
    'Besonders interessant für Deutschlernende: Viele Bibliotheken haben eine Ecke mit Büchern in einfacher Sprache und mit Lernmaterial für Prüfungen. Oft gibt es auch ein Sprachcafé. Dort kann man einmal pro Woche mit anderen Leuten Deutsch sprechen.',
    'Die Bibliothek ist auch ein guter Ort zum Lernen. Es ist dort ruhiger als zu Hause, das WLAN ist kostenlos, und niemand stört. Mona sagt: „Hier lerne ich am besten. Und im Winter ist es schön warm!“'
  ],
  woerter: [['die Bibliothek, -en', 'المكتبة'], ['die Zeitschrift, -en', 'المجلة'], ['das Hörbuch, -bücher', 'الكتاب المسموع'], ['ausleihen', 'يستعير'], ['der Bibliotheksausweis, -e', 'بطاقة المكتبة'], ['kostenlos', 'مجّانًا'], ['die Gebühr, -en', 'الرسوم'], ['behalten', 'يحتفظ بـ'], ['die Leihfrist, -en', 'مدّة الإعارة'], ['verlängern', 'يمدّد'], ['in einfacher Sprache', 'بلغة سهلة'], ['stören', 'يزعج']],
  rf: [['In der Bibliothek gibt es nur Bücher.', false], ['Für den Ausweis muss man den Pass oder den Personalausweis mitbringen.', true], ['Man kann die Leihfrist online verlängern.', true], ['Im Sprachcafé spricht man jeden Tag Deutsch.', false]],
  mc: [['Wo bekommt man den Bibliotheksausweis?', ['an der Information', 'im Sprachcafé', 'im Internet'], 0],
       ['Wie lange kann man ein Buch normalerweise behalten?', ['eine Woche', 'zwei Wochen', 'vier Wochen'], 2],
       ['Warum lernt Mona gern in der Bibliothek?', ['Weil es dort ruhiger ist als zu Hause.', 'Weil sie dort arbeitet.', 'Weil es dort Kaffee gibt.'], 0]],
  luecke: [['Für Kinder und Jugendliche ist der Ausweis oft ___.', ['kostenlos']], ['Viele Bibliotheken haben Bücher in einfacher ___.', ['Sprache']], ['In der Bibliothek ist das ___ kostenlos.', ['WLAN']]],
  offen: [['Wo lernen Sie am liebsten? Warum?', 'Ich lerne am liebsten in der Bibliothek, weil es dort ruhig ist. Zu Hause ist es lauter, weil meine Kinder spielen.'],
          ['Welche Medien benutzen Sie zum Deutschlernen?', 'Ich benutze Bücher, Hörbücher und eine App auf dem Handy. Am Abend sehe ich auch deutsche Filme mit Untertiteln.']]
},
{
  n: 9, kap: 4, t: 'Ramadan in Hannover', ar: 'رمضان في هانوفر', thema: 'Feste und Gefühle', art: 'Blog', stimme: 'w',
  bild: { datei: 'a2-09.jpg', alt: 'Ein gedeckter Tisch mit Essen zum Fastenbrechen', autor: 'Fanny Schertzer', lizenz: 'CC BY-SA 3.0', quelle: 'https://commons.wikimedia.org/wiki/File:Iftar.jpg' },
  text: [
    'Ramadan in Deutschland ist für uns immer etwas Besonderes. Ich freue mich jedes Jahr auf diese Zeit, aber am Anfang war ich auch ein bisschen traurig. In Kairo sind die Straßen im Ramadan voller Lichter, und überall hört man Musik. Hier merkt man fast nichts davon.',
    'Wenn Ramadan im Sommer ist, sind die Tage in Deutschland sehr lang. Dann isst man erst nach neun Uhr abends. Zurzeit ist Ramadan aber im Winter, und die Tage sind kurz.',
    'Letztes Jahr haben wir unsere Nachbarn zum Iftar eingeladen. Iftar ist das Essen am Abend nach dem Fasten. Frau Schulz hat sich sehr gefreut. Sie hat gefragt: „Darf ich auch einen Tag mitfasten?“ Am nächsten Tag hat sie es wirklich probiert. Am Abend war sie müde, aber stolz.',
    'Am schönsten ist das Fest am Ende: das Zuckerfest. Wir ziehen uns schön an, gehen in die Moschee und besuchen Freunde. Die Kinder bekommen Geschenke und Süßigkeiten. Laila freut sich schon jetzt darauf.',
    'Wenn ich an Ramadan in Ägypten denke, habe ich manchmal Heimweh. Aber ich weiß: Feste feiert man nicht mit Lichtern, sondern mit Menschen.'
  ],
  woerter: [['sich freuen auf', 'يتطلّع بفرح إلى'], ['etwas Besonderes', 'شيء مميّز'], ['merken', 'يلاحظ'], ['fasten', 'يصوم'], ['das Fasten', 'الصيام'], ['einladen', 'يدعو'], ['stolz', 'فخور'], ['das Zuckerfest', 'عيد الفطر'], ['sich anziehen', 'يرتدي ملابسه'], ['die Moschee, -n', 'المسجد'], ['die Süßigkeiten (Pl.)', 'الحلويات'], ['das Heimweh', 'الحنين إلى الوطن']],
  rf: [['In Kairo sieht man im Ramadan viele Lichter auf den Straßen.', true], ['Zurzeit ist Ramadan im Sommer.', false], ['Frau Schulz hat einen Tag mitgefastet.', true], ['Beim Zuckerfest bekommen die Kinder keine Geschenke.', false]],
  mc: [['Was ist Iftar?', ['das Essen am Abend nach dem Fasten', 'ein Fest im Sommer', 'ein Frühstück in der Moschee'], 0],
       ['Wie war Frau Schulz am Abend nach dem Fasten?', ['krank und traurig', 'müde, aber stolz', 'wach und hungrig'], 1],
       ['Wann hat Mona manchmal Heimweh?', ['wenn sie an Ramadan in Ägypten denkt', 'wenn die Nachbarn kommen', 'wenn sie in die Moschee geht'], 0]],
  luecke: [['Wenn Ramadan im Sommer ist, sind die Tage sehr ___.', ['lang']], ['Das Fest am Ende von Ramadan heißt ___.', ['Zuckerfest']], ['Feste feiert man nicht mit Lichtern, sondern mit ___.', ['Menschen']]],
  offen: [['Welches Fest feiern Sie gern? Was machen Sie da?', 'Ich feiere gern das Opferfest. Wir besuchen die Familie und essen zusammen. Die Kinder bekommen neue Kleidung.'],
          ['Was machen Sie, wenn Sie Heimweh haben?', 'Wenn ich Heimweh habe, rufe ich meine Mutter an. Manchmal koche ich auch ein ägyptisches Gericht.']]
},
{
  n: 10, kap: 4, t: 'Meine erste deutsche Hochzeit', ar: 'أوّل فرح ألماني أحضره', thema: 'Feste und Gefühle', art: 'Blog', stimme: 'm',
  bild: { datei: 'a2-10.jpg', alt: 'Ein Brautpaar nach der Trauung', autor: 'Hochzeitsfotograf-Thomas-Kowalzik', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:Brautpaar-vor-Steinernes-Haus-in-Marburg-am-Markt-18.jpg' },
  text: [
    'Letzten Freitag war ich zum ersten Mal auf einer deutschen Hochzeit. Mein Kollege Tobias hat seine Freundin Sara geheiratet. Ich habe mich sehr über die Einladung gefreut, aber ich war auch ein bisschen nervös. Was zieht man an? Was schenkt man?',
    'Zuerst waren wir im Standesamt. In Deutschland ist die Hochzeit im Standesamt Pflicht. Die Feier in der Kirche ist freiwillig. Die Trauung hat nur zwanzig Minuten gedauert. Nur die Familie und wenige Freunde waren dabei. Am Ende haben Saras Mutter und ihre Oma vor Freude geweint.',
    'Am Abend gab es eine große Feier in einem Restaurant. Es gab ein Buffet, eine Hochzeitstorte und Musik. Einige Gäste haben Reden gehalten, und später haben alle getanzt. Ich habe mich zuerst nicht getraut, aber Tobias hat mich auf die Tanzfläche gezogen.',
    'Ich habe Tobias gefragt: „Warum ist eure Hochzeit so klein?“ Er hat gelacht: „Klein? Wir haben 80 Gäste!“ In Ägypten kommen zu einer Hochzeit oft 300 oder 400 Gäste, und man feiert bis spät in die Nacht.',
    'Als Geschenk haben viele Gäste Geld in einer Karte gegeben. Das machen wir in Ägypten auch. Manche Dinge sind eben überall gleich!'
  ],
  woerter: [['die Hochzeit, -en', 'حفل الزفاف'], ['die Einladung, -en', 'الدعوة'], ['sich freuen über', 'يفرح بـ'], ['nervös', 'متوتّر'], ['das Standesamt, -ämter', 'مكتب السجلّ المدني'], ['die Pflicht, -en', 'الواجب / الإلزام'], ['freiwillig', 'اختياري'], ['die Trauung, -en', 'مراسم عقد الزواج'], ['vor Freude weinen', 'بكى من الفرح'], ['eine Rede halten', 'يلقي كلمة'], ['sich trauen', 'يتجرّأ'], ['die Tanzfläche, -n', 'ساحة الرقص']],
  rf: [['Tobias ist Karims Kollege.', true], ['Die Trauung im Standesamt hat zwei Stunden gedauert.', false], ['Karim hat sofort getanzt.', false], ['Viele Gäste haben Geld geschenkt.', true]],
  mc: [['Wie hat sich Karim vor der Hochzeit gefühlt?', ['Er hat sich gefreut, aber er war auch nervös.', 'Er war müde und krank.', 'Er war traurig und allein.'], 0],
       ['Wo war die Feier am Abend?', ['in der Kirche', 'in einem Restaurant', 'im Standesamt'], 1],
       ['Wie viele Gäste waren auf der Hochzeit von Tobias und Sara?', ['20', '80', '400'], 1]],
  luecke: [['In Deutschland ist die Hochzeit im ___ Pflicht.', ['Standesamt']], ['Saras Mutter und Oma haben vor Freude ___.', ['geweint']], ['Tobias hat Karim auf die ___ gezogen.', ['Tanzfläche']]],
  offen: [['Wie feiert man eine Hochzeit in Ihrem Land?', 'In Ägypten feiert man eine Hochzeit mit vielen Gästen. Es gibt Musik und Essen, und man feiert bis spät in die Nacht.'],
          ['Worüber haben Sie sich zuletzt sehr gefreut?', 'Ich habe mich sehr über meine Prüfung gefreut, weil ich sie bestanden habe.']]
},
{
  n: 11, kap: 4, t: 'Was hilft gegen Heimweh?', ar: 'ما الذي يساعد على تخفيف الحنين إلى الوطن؟', thema: 'Gefühle', art: 'Ratgeber', stimme: 'w2',
  bild: { datei: 'a2-11.jpg', alt: 'Eine Anzeigetafel mit Abflügen am Flughafen', autor: 'Stimpy', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:Departure_board_in_gates_A_at_Zurich_International_Airport.jpg' },
  text: [
    'Viele Menschen fühlen sich in einem neuen Land am Anfang allein. Sie vermissen ihre Familie, ihre Freunde und das Essen von zu Hause. Das nennt man Heimweh. Frau Weber ist seit fünfzehn Jahren Deutschlehrerin in Hannover. Sie kennt das Problem gut. Hier sind ihre Tipps:',
    '1. Bleiben Sie in Kontakt. Rufen Sie Ihre Familie regelmäßig an. Aber Vorsicht: Wenn Sie jeden Tag stundenlang telefonieren, wird das Heimweh oft noch größer.',
    '2. Suchen Sie sich ein Hobby. Wenn man in einem Verein Sport macht oder in einem Chor singt, lernt man schnell neue Leute kennen.',
    '3. Entdecken Sie Ihre neue Stadt. Machen Sie am Wochenende einen Ausflug, zum Beispiel in ein Museum oder in einen Park. So fühlen Sie sich hier bald mehr zu Hause.',
    '4. Kochen Sie Gerichte aus Ihrer Heimat und laden Sie Gäste ein. Essen verbindet die Menschen.',
    '5. Sprechen Sie über Ihre Gefühle. Es ist normal, dass man manchmal traurig ist. Wenn das Heimweh sehr stark ist und lange dauert, können Sie auch mit einem Arzt oder mit einer Beratungsstelle sprechen.',
    'Frau Weber sagt: „Heimweh ist kein Zeichen von Schwäche. Es zeigt, dass Sie Ihre Heimat lieben. Mit der Zeit wird es leichter.“'
  ],
  woerter: [['sich allein fühlen', 'يشعر بالوحدة'], ['in Kontakt bleiben', 'يبقى على تواصل'], ['regelmäßig', 'بانتظام'], ['stundenlang', 'لساعات طويلة'], ['der Verein, -e', 'النادي / الجمعية'], ['der Chor, Chöre', 'الكورال'], ['entdecken', 'يكتشف'], ['der Ausflug, -flüge', 'الرحلة / النزهة'], ['verbinden', 'يربط / يجمع'], ['das Gefühl, -e', 'الشعور'], ['die Beratungsstelle, -n', 'مركز الاستشارة'], ['die Schwäche, -n', 'الضعف']],
  rf: [['Frau Weber ist seit fünfzehn Jahren Deutschlehrerin.', true], ['Frau Weber sagt, man soll jeden Tag stundenlang mit der Familie telefonieren.', false], ['In einem Verein lernt man schnell neue Leute kennen.', true], ['Für Frau Weber ist Heimweh ein Zeichen von Schwäche.', false]],
  mc: [['Was ist Heimweh?', ['Man ist krank und muss zum Arzt.', 'Man vermisst seine Familie und seine Heimat.', 'Man hat keine Arbeit.'], 1],
       ['Was soll man am Wochenende machen?', ['zu Hause bleiben', 'einen Ausflug machen', 'viel telefonieren'], 1],
       ['Wann kann man mit einer Beratungsstelle sprechen?', ['wenn das Heimweh sehr stark ist und lange dauert', 'wenn man ein Hobby sucht', 'wenn man Gäste einlädt'], 0]],
  luecke: [['Essen ___ die Menschen.', ['verbindet']], ['In einem Chor kann man ___.', ['singen']], ['Es ist normal, dass man manchmal ___ ist.', ['traurig']]],
  offen: [['Was vermissen Sie aus Ihrer Heimat?', 'Ich vermisse meine Familie und das Essen von meiner Mutter. Ich vermisse auch die Sonne in Ägypten.'],
          ['Welchen Tipp finden Sie am besten? Warum?', 'Ich finde den Tipp mit dem Hobby am besten, weil man so neue Freunde findet und mehr Deutsch spricht.']]
},
{
  n: 12, kap: 5, t: 'Ein Termin bei der Ausländerbehörde', ar: 'موعد في مكتب شؤون الأجانب', thema: 'Bei der Behörde', art: 'Blog', stimme: 'w',
  bild: { datei: 'a2-12.jpg', alt: 'Der Eingangsbereich von einem Bürgerbüro', autor: 'Dietmar Rabich', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:D%C3%BClmen,_Rathaus,_B%C3%BCrgerb%C3%BCro_--_2017_--_9757.jpg' },
  text: [
    'Unsere Aufenthaltserlaubnis ist nur noch zwei Monate gültig. Wir mussten also einen Termin bei der Ausländerbehörde machen. Das war gar nicht so leicht!',
    'Zuerst habe ich im Internet einen Termin gesucht. Der nächste freie Termin war erst in sechs Wochen. Zum Glück hat es geklappt, und ich habe die Bestätigung per E-Mail bekommen.',
    'In der E-Mail stand eine lange Liste mit Unterlagen: der Pass, ein aktuelles biometrisches Foto, der Mietvertrag, der Arbeitsvertrag und die letzten drei Gehaltsabrechnungen. Ohne den richtigen Antrag kann man nichts machen. Den Antrag habe ich mit einer Freundin zusammen ausgefüllt, weil manche Wörter sehr schwer waren.',
    'Am Termintag sind Karim und ich früh losgefahren. Das große Gebäude war voll, aber wir mussten nicht lange warten. Die freundliche Mitarbeiterin hat unsere Unterlagen genau kontrolliert. Dann hat sie gesagt: „Es fehlt nur noch eine Kopie vom Mietvertrag.“ Zum Glück konnte ich die Kopie direkt im Haus machen.',
    'Die neue Aufenthaltserlaubnis kommt in ein paar Wochen per Post. Mein Tipp für euch: Macht früh einen Termin und bringt alle Unterlagen mit. Ihr könntet auch eine Mappe mit Kopien vorbereiten. Mit einer guten Vorbereitung geht alles schneller!'
  ],
  woerter: [['die Aufenthaltserlaubnis', 'تصريح الإقامة'], ['gültig', 'سارٍ / صالح'], ['die Ausländerbehörde', 'مكتب شؤون الأجانب'], ['die Bestätigung, -en', 'التأكيد'], ['die Unterlagen (Pl.)', 'الأوراق / المستندات'], ['biometrisch', 'بيومتري (صورة رسمية)'], ['der Mietvertrag, -verträge', 'عقد الإيجار'], ['die Gehaltsabrechnung, -en', 'كشف الراتب'], ['der Antrag, Anträge', 'الطلب (استمارة)'], ['ausfüllen', 'يملأ (استمارة)'], ['die Kopie, -n', 'النسخة'], ['die Mappe, -n', 'الملفّ / الحافظة']],
  rf: [['Die Aufenthaltserlaubnis ist noch ein Jahr gültig.', false], ['Mona hat den Termin im Internet gesucht.', true], ['Mona und Karim mussten sehr lange warten.', false], ['Die neue Aufenthaltserlaubnis kommt per Post.', true]],
  mc: [['Wann war der nächste freie Termin?', ['in zwei Wochen', 'in sechs Wochen', 'in zwei Monaten'], 1],
       ['Warum hat Mona den Antrag mit einer Freundin ausgefüllt?', ['Weil manche Wörter sehr schwer waren.', 'Weil sie keinen Kugelschreiber hatte.', 'Weil die Freundin dort arbeitet.'], 0],
       ['Was hat beim Termin gefehlt?', ['ein biometrisches Foto', 'der Pass', 'eine Kopie vom Mietvertrag'], 2]],
  luecke: [['Mona hat die Bestätigung per ___ bekommen.', ['E-Mail', 'Mail']], ['Die freundliche ___ hat die Unterlagen kontrolliert.', ['Mitarbeiterin']], ['Mona konnte die Kopie direkt im ___ machen.', ['Haus']]],
  offen: [['Welche Unterlagen braucht man in Ihrem Land für einen neuen Pass?', 'Man braucht den Personalausweis, ein Foto und die Geburtsurkunde. Man muss auch ein Formular ausfüllen.'],
          ['Was könnte man machen, wenn man ein Formular nicht versteht?', 'Man könnte einen Freund fragen oder zu einer Beratungsstelle gehen. Man könnte auch ein Wörterbuch benutzen.']]
},
{
  n: 13, kap: 5, t: 'Ein Konto eröffnen', ar: 'فتح حساب في البنك', thema: 'In der Bank', art: 'Dialog', stimme: 'm2', rollen: { Beraterin: 'w', Karim: 'm' },
  bild: { datei: 'a2-13.jpg', alt: 'Eine Bankfiliale in einer deutschen Stadt', autor: 'LG.1.1', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:Sparkasse_Tauberfranken_%E2%80%93_Filiale_Werbach.jpg' },
  text: [
    'In Deutschland braucht man für fast alles ein Girokonto: für das Gehalt, für die Miete und für den Handyvertrag. Karim ist zu einer Bank gegangen und hat mit einer Beraterin gesprochen.',
    'Beraterin: Guten Tag, Herr Hassan. Was kann ich für Sie tun?',
    'Karim: Guten Tag. Ich möchte ein Girokonto eröffnen. Meine Firma braucht meine Kontonummer für das Gehalt.',
    'Beraterin: Gern. Haben Sie Ihren Pass und Ihre Meldebescheinigung dabei?',
    'Karim: Ja, hier bitte. Was kostet das Konto denn?',
    'Beraterin: Wir haben zwei Modelle. Das normale Konto kostet fünf Euro im Monat. Mit dem Online-Konto bezahlen Sie nur zwei Euro, aber dann machen Sie alles selbst im Internet.',
    'Karim: Ich nehme das günstige Online-Konto. Bekomme ich auch eine Karte?',
    'Beraterin: Ja, die neue Bankkarte kommt in einer Woche per Post. Die Geheimzahl bekommen Sie in einem extra Brief.',
    'Karim: Und kann ich mit der Karte auch in Ägypten Geld abheben?',
    'Beraterin: Ja, das geht. Aber im Ausland kostet das eine Gebühr. Sie könnten auch eine Kreditkarte beantragen. Damit ist es oft billiger.',
    'Karim: Danke, darüber denke ich noch nach. Muss ich noch etwas unterschreiben?',
    'Beraterin: Ja, hier und hier, bitte. So, fertig! Herzlich willkommen bei unserer Bank.'
  ],
  woerter: [['das Girokonto, -konten', 'الحساب الجاري'], ['ein Konto eröffnen', 'يفتح حسابًا'], ['das Gehalt, Gehälter', 'الراتب'], ['die Kontonummer, -n', 'رقم الحساب'], ['die Meldebescheinigung, -en', 'شهادة تسجيل السكن'], ['günstig', 'رخيص / مناسب السعر'], ['die Bankkarte, -n', 'بطاقة البنك'], ['die Geheimzahl, -en', 'الرقم السرّي'], ['Geld abheben', 'يسحب نقودًا'], ['im Ausland', 'في الخارج'], ['beantragen', 'يقدّم طلبًا'], ['unterschreiben', 'يوقّع']],
  rf: [['Karims Firma braucht seine Kontonummer.', true], ['Das Online-Konto kostet fünf Euro im Monat.', false], ['Die Geheimzahl kommt in einem extra Brief.', true], ['Im Ausland kann Karim kein Geld abheben.', false]],
  mc: [['Welche Unterlagen braucht Karim?', ['den Pass und die Meldebescheinigung', 'den Arbeitsvertrag', 'ein Foto'], 0],
       ['Welches Konto nimmt Karim?', ['das normale Konto', 'das günstige Online-Konto', 'ein Konto mit Kreditkarte'], 1],
       ['Was empfiehlt die Beraterin für das Ausland?', ['viel Bargeld mitnehmen', 'eine Kreditkarte beantragen', 'ein zweites Konto eröffnen'], 1]],
  luecke: [['Die neue Bankkarte kommt in einer ___ per Post.', ['Woche']], ['Im Ausland kostet das Geldabheben eine ___.', ['Gebühr']], ['Am Ende muss Karim noch etwas ___.', ['unterschreiben']]],
  offen: [['Was macht man in Ihrem Land, wenn man ein Konto eröffnen möchte?', 'Man geht mit dem Personalausweis zur Bank und füllt einen Antrag aus. Dann bekommt man eine Karte.'],
          ['Bezahlen Sie lieber mit Karte oder bar? Warum?', 'Ich bezahle lieber mit Karte, weil das schnell und praktisch ist. Auf dem Markt bezahle ich aber bar.']]
},
{
  n: 14, kap: 5, t: 'Mona sucht eine Stelle', ar: 'منى تبحث عن عمل', thema: 'Einen Job suchen', art: 'Blog', stimme: 'w',
  bild: { datei: 'a2-14.jpg', alt: 'Der Eingang von einer Agentur für Arbeit', autor: 'SolingenFan95', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:Solingen,_Agentur_f%C3%BCr_Arbeit,_Vorplatz_mit_Eingang.jpg' },
  text: [
    'Seit drei Monaten suche ich eine Stelle. Ich bin Biologin, und ich möchte gern wieder in einem Labor arbeiten. Aber wie findet man in Deutschland einen Job?',
    'Zuerst war ich bei der Agentur für Arbeit. Mein Berater, Herr Krüger, war sehr hilfsbereit. Er hat gesagt: „Mit einem guten Lebenslauf und mit Ihren Zeugnissen haben Sie gute Chancen.“ Mein Zeugnis aus Ägypten muss aber zuerst eine deutsche Stelle anerkennen.',
    'Dann habe ich im Internet gesucht. Auf vielen Jobportalen gibt es Stellenanzeigen. Eine Anzeige hat mir sehr gut gefallen: Ein großes Labor in Hannover sucht eine Laborassistentin in Teilzeit. Die Arbeitszeit ist von 8 bis 13 Uhr. Das passt perfekt, weil Laila bis 14 Uhr im Kindergarten ist.',
    'Für die Bewerbung braucht man ein Anschreiben, einen Lebenslauf und die Zeugnisse. In Deutschland ist der Lebenslauf meistens tabellarisch. Meine Deutschlehrerin hat meine Unterlagen korrigiert. Sie hat mir sehr geholfen, denn das Anschreiben war für mich am schwersten.',
    'Letzte Woche habe ich die Bewerbung abgeschickt. Jetzt warte ich auf eine Antwort. Karim sagt: „Du könntest auch ein Praktikum machen. Dann lernst du die Arbeit in einem deutschen Labor kennen.“ Das ist eine gute Idee. Drückt mir die Daumen!'
  ],
  woerter: [['die Stelle, -n', 'الوظيفة'], ['die Agentur für Arbeit', 'وكالة العمل'], ['hilfsbereit', 'متعاون / يحبّ المساعدة'], ['der Lebenslauf, -läufe', 'السيرة الذاتية'], ['das Zeugnis, -se', 'الشهادة'], ['anerkennen', 'يعترف بـ / يعادل'], ['die Stellenanzeige, -n', 'إعلان الوظيفة'], ['in Teilzeit', 'بدوام جزئي'], ['die Bewerbung, -en', 'طلب التوظيف'], ['das Anschreiben, -', 'خطاب التقديم'], ['das Praktikum, Praktika', 'التدريب العملي'], ['die Daumen drücken', 'يتمنّى التوفيق']],
  rf: [['Mona sucht seit drei Monaten eine Stelle.', true], ['Herr Krüger war nicht hilfsbereit.', false], ['Das Labor sucht eine Laborassistentin in Vollzeit.', false], ['Monas Deutschlehrerin hat die Unterlagen korrigiert.', true]],
  mc: [['Warum passt die Arbeitszeit für Mona gut?', ['Weil Laila bis 14 Uhr im Kindergarten ist.', 'Weil Karim nachmittags arbeitet.', 'Weil der Deutschkurs am Abend ist.'], 0],
       ['Was war für Mona am schwersten?', ['der Lebenslauf', 'das Anschreiben', 'die Suche im Internet'], 1],
       ['Was schlägt Karim vor?', ['in einer anderen Stadt suchen', 'ein Praktikum machen', 'noch einmal studieren'], 1]],
  luecke: [['Monas Zeugnis aus Ägypten muss eine deutsche Stelle zuerst ___.', ['anerkennen']], ['Mona hat ihre Bewerbung letzte Woche ___.', ['abgeschickt']], ['In Deutschland ist der Lebenslauf meistens ___.', ['tabellarisch']]],
  offen: [['Was ist für Sie bei einer Arbeitsstelle wichtig?', 'Für mich ist ein nettes Team wichtig. Die Arbeitszeit muss auch zu meiner Familie passen.'],
          ['Wo könnte man in Deutschland eine Stelle suchen?', 'Man könnte bei der Agentur für Arbeit fragen oder im Internet suchen. Man könnte auch Freunde und Bekannte fragen.']]
},
{
  n: 15, kap: 6, t: 'Krank – ein Anruf in der Firma', ar: 'مريض – مكالمة مع الشركة', thema: 'Am Telefon', art: 'Dialog', stimme: 'm2', rollen: { Lisa: 'w', Karim: 'm' },
  bild: { datei: 'a2-15.jpg', alt: 'Ein digitales Fieberthermometer', autor: 'Jacek Halicki', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:2023_Elektroniczny_termometr_lekarski.jpg' },
  text: [
    'Heute Morgen ist Karim mit starken Kopfschmerzen und Fieber aufgewacht. Das Thermometer zeigt 39 Grad. Er kann nicht zur Arbeit gehen. Um halb acht ruft er in der Firma an.',
    'Lisa: Ingenieurbüro Neumann, Lisa Brandt am Apparat. Guten Morgen!',
    'Karim: Guten Morgen, Frau Brandt. Hier ist Karim Hassan. Ich bin leider krank. Ich habe hohes Fieber und kann heute nicht kommen.',
    'Lisa: Oh, das tut mir leid! Waren Sie schon beim Arzt?',
    'Karim: Noch nicht. Ich habe um zehn Uhr einen Termin bei meiner Hausärztin.',
    'Lisa: Gut. Lassen Sie sich bitte krankschreiben. Und sagen Sie uns dann bitte, wie lange Sie krank sind.',
    'Karim: Natürlich. Kann jemand das Meeting um elf Uhr übernehmen? Ich wollte dort ein neues Projekt vorstellen.',
    'Lisa: Ich sage Herrn Neumann Bescheid. Vielleicht verschiebt er das Meeting auf nächste Woche.',
    'Karim: Vielen Dank. Und meine E-Mails lese ich heute nicht.',
    'Lisa: Das ist auch richtig so! Sie müssen erst einmal gesund werden. Bleiben Sie im Bett und trinken Sie viel Tee. Gute Besserung!',
    'Karim: Danke, Frau Brandt. Auf Wiederhören!'
  ],
  woerter: [['das Fieber', 'الحمّى / السخونة'], ['die Kopfschmerzen (Pl.)', 'الصداع'], ['am Apparat', 'على الخط (في الهاتف)'], ['die Hausärztin, -nen', 'طبيبة الأسرة'], ['sich krankschreiben lassen', 'يأخذ شهادة مرضية'], ['übernehmen', 'يتولّى'], ['das Projekt, -e', 'المشروع'], ['vorstellen', 'يقدّم / يعرض'], ['Bescheid sagen', 'يُبلغ'], ['verschieben', 'يؤجّل'], ['gesund werden', 'يتعافى'], ['Gute Besserung!', 'سلامتك!'], ['Auf Wiederhören!', 'مع السلامة (في الهاتف)']],
  rf: [['Karim hat 39 Grad Fieber.', true], ['Karim war schon beim Arzt.', false], ['Karim wollte im Meeting ein neues Projekt vorstellen.', true], ['Frau Brandt sagt, Karim soll heute seine E-Mails lesen.', false]],
  mc: [['Wann hat Karim einen Termin bei der Ärztin?', ['um halb acht', 'um zehn Uhr', 'um elf Uhr'], 1],
       ['Was soll Karim machen?', ['Er soll sich krankschreiben lassen.', 'Er soll ins Büro kommen.', 'Er soll das Meeting leiten.'], 0],
       ['Was passiert vielleicht mit dem Meeting?', ['Es findet heute ohne Karim statt.', 'Herr Neumann verschiebt es auf nächste Woche.', 'Frau Brandt leitet es.'], 1]],
  luecke: [['Am Telefon sagt man am Ende: „Auf ___!“', ['Wiederhören']], ['Frau Brandt wünscht Karim gute ___.', ['Besserung']], ['Frau Brandt sagt Herrn Neumann ___.', ['Bescheid']]],
  offen: [['Was machen Sie, wenn Sie krank sind?', 'Wenn ich krank bin, rufe ich zuerst bei der Arbeit an. Dann gehe ich zum Arzt und bleibe im Bett.'],
          ['Was sagen Sie am Telefon, wenn Sie krank sind und nicht zur Arbeit kommen können?', 'Guten Morgen, hier ist Ahmed Ali. Ich bin leider krank und kann heute nicht kommen. Ich gehe heute noch zum Arzt.']]
},
{
  n: 16, kap: 6, t: 'Mein erster Arbeitstag', ar: 'أوّل يوم عمل لي', thema: 'Arbeit und Beruf', art: 'Blog', stimme: 'w',
  bild: { datei: 'a2-16.jpg', alt: 'Menschen arbeiten in einem Büro am Computer', autor: 'Impressionmanufacturer', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:Design_team.jpg' },
  text: [
    'Ich habe es geschafft! Das Labor hat mich zu einem Vorstellungsgespräch eingeladen, und zwei Wochen später habe ich die Zusage bekommen. Gestern war mein erster Arbeitstag.',
    'Ich war sehr aufgeregt und bin schon um sechs Uhr aufgestanden. Was soll ich anziehen? Am Ende habe ich eine dunkle Hose und eine einfache Bluse gewählt. Im Labor trägt man sowieso einen weißen Kittel.',
    'Um acht Uhr hat mich meine neue Chefin, Frau Lorenz, begrüßt. Sie hat mir das ganze Labor gezeigt und mich dem Team vorgestellt. Meine Kollegen sind sehr nett. Eine Kollegin, Anna, ist meine Patin. Sie erklärt mir in den ersten Wochen alles.',
    'Am Vormittag habe ich viele Formulare ausgefüllt und einen Sicherheitskurs gemacht. In einem Labor muss man sehr vorsichtig sein. Mittags haben wir zusammen in der Kantine gegessen. Die Kollegen haben viele Fragen über Ägypten gestellt.',
    'Am Nachmittag durfte ich schon ein kleines Experiment mit Anna machen. Manche Fachwörter waren neu für mich, aber ich habe sie in ein kleines Heft geschrieben. Ich bin sicher: Mit der Zeit wird es leichter.',
    'Am Abend war ich müde, aber sehr glücklich. Laila hat gefragt: „Mama, bist du jetzt Ärztin?“ Ich habe gelacht: „Nein, mein Schatz. Aber ich arbeite endlich wieder in einem Labor!“'
  ],
  woerter: [['es schaffen', 'ينجح / يقدر'], ['das Vorstellungsgespräch, -e', 'مقابلة العمل'], ['die Zusage, -n', 'الموافقة / القبول'], ['aufgeregt', 'متوتّر / متحمّس'], ['der Kittel, -', 'المعطف الأبيض (البالطو)'], ['begrüßen', 'يرحّب بـ'], ['jemanden vorstellen', 'يعرّف شخصًا على الآخرين'], ['die Patin, -nen', 'المرشدة (زميلة تساعد الجديد)'], ['das Formular, -e', 'الاستمارة'], ['vorsichtig', 'حذر'], ['die Kantine, -n', 'مطعم الشركة'], ['das Fachwort, -wörter', 'المصطلح المتخصّص']],
  rf: [['Mona hat zwei Wochen nach dem Vorstellungsgespräch die Zusage bekommen.', true], ['Mona ist am ersten Arbeitstag um acht Uhr aufgestanden.', false], ['Anna erklärt Mona in den ersten Wochen alles.', true], ['Mona hat am ersten Tag in einem Restaurant gegessen.', false]],
  mc: [['Was trägt man im Labor?', ['eine dunkle Hose', 'einen weißen Kittel', 'eine einfache Bluse'], 1],
       ['Was hat Mona am Vormittag gemacht?', ['ein großes Experiment', 'Formulare und einen Sicherheitskurs', 'eine Präsentation'], 1],
       ['Was macht Mona mit neuen Fachwörtern?', ['Sie fragt ihre Chefin.', 'Sie schreibt sie in ein Heft.', 'Sie sucht sie im Internet.'], 1]],
  luecke: [['Monas neue Chefin heißt Frau ___.', ['Lorenz']], ['Mittags haben die Kollegen zusammen in der ___ gegessen.', ['Kantine']], ['In einem Labor muss man sehr ___ sein.', ['vorsichtig']]],
  offen: [['Wie war Ihr erster Tag bei der Arbeit oder im Deutschkurs?', 'Mein erster Arbeitstag war in einer Bank. Ich war sehr aufgeregt, aber die Kollegen waren freundlich.'],
          ['Was ziehen Sie zu einem Vorstellungsgespräch an?', 'Ich ziehe eine dunkle Hose und ein weißes Hemd an. Die Kleidung muss sauber und ordentlich sein.']]
},
{
  n: 17, kap: 6, t: 'Jeden Tag im Zug', ar: 'كلّ يوم في القطار', thema: 'Am Bahnhof', art: 'Zeitungsartikel', stimme: 'w2',
  bild: { datei: 'a2-17.jpg', alt: 'Ein roter Regionalzug steht im Winter am Bahnsteig', autor: 'JoachimKohler-HB', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:Bahnsteig_Bahnhof_Oldenburg_mit_RE-20141229.jpg' },
  text: [
    'Jeden Morgen um 6.40 Uhr steht Julia Krause am Bahnhof in Celle. Sie arbeitet als Krankenpflegerin in Hannover und fährt jeden Tag mit dem Regionalzug zur Arbeit. Wie sie pendeln in Deutschland Millionen Menschen.',
    '„Mit dem Zug bin ich nur zwanzig Minuten unterwegs“, sagt Julia. „Mit dem Auto brauche ich im Berufsverkehr oft eine Stunde.“ Seit einiger Zeit hat sie ein Deutschlandticket. Damit kann sie im ganzen Land mit Bussen und Regionalzügen fahren. Für Julia ist das billiger als eine normale Monatskarte.',
    'Aber nicht jeder Tag ist entspannt. Letzte Woche kam am Bahnhof eine Durchsage: „Achtung an Gleis 3: Der Regionalexpress nach Hannover hat etwa 30 Minuten Verspätung. Grund dafür ist eine technische Störung.“ Julia hat sofort ihre Chefin angerufen. „Das passiert leider manchmal“, sagt sie. „Dann werde ich ein bisschen nervös, weil die Patienten auf mich warten.“',
    'Im Zug nutzt Julia die Zeit. Sie liest ein spannendes Buch, hört Musik oder schreibt Nachrichten an Freunde. Manchmal schläft sie auch ein bisschen. „Zum Glück muss ich nicht umsteigen“, sagt sie. „Wenn man umsteigen muss, verpasst man bei einer Verspätung schnell den Anschluss.“',
    'Ihr Tipp für alle Pendler: „Laden Sie eine App mit dem Fahrplan herunter. Dort sehen Sie sofort, ob Ihr Zug pünktlich ist.“'
  ],
  woerter: [['pendeln', 'يتنقّل يوميًا بين مدينتين'], ['der Pendler, -', 'المتنقّل يوميًا للعمل'], ['der Regionalzug, -züge', 'القطار الإقليمي'], ['der Berufsverkehr', 'زحمة مواعيد العمل'], ['die Monatskarte, -n', 'الاشتراك الشهري'], ['die Durchsage, -n', 'النداء / الإعلان الصوتي'], ['das Gleis, -e', 'الرصيف (رقم الخط)'], ['die Verspätung, -en', 'التأخير'], ['die Störung, -en', 'العطل'], ['umsteigen', 'يغيّر القطار'], ['den Anschluss verpassen', 'يفوته القطار التالي'], ['pünktlich', 'في الموعد']],
  rf: [['Julia arbeitet als Krankenpflegerin in Celle.', false], ['Mit dem Zug braucht Julia zwanzig Minuten.', true], ['Letzte Woche hatte Julias Zug etwa 30 Minuten Verspätung.', true], ['Julia muss jeden Tag umsteigen.', false]],
  mc: [['Was kann Julia mit dem Deutschlandticket machen?', ['im ganzen Land mit Bussen und Regionalzügen fahren', 'mit dem Flugzeug fliegen', 'mit allen Zügen kostenlos fahren'], 0],
       ['Warum wird Julia bei Verspätungen nervös?', ['Weil sie dann mehr bezahlen muss.', 'Weil die Patienten auf sie warten.', 'Weil sie dann den Bus nehmen muss.'], 1],
       ['Was macht Julia im Zug?', ['Sie arbeitet am Laptop.', 'Sie liest, hört Musik oder schreibt Nachrichten.', 'Sie telefoniert mit Patienten.'], 1]],
  luecke: [['Die Durchsage war für den Zug an ___ 3.', ['Gleis']], ['Grund für die Verspätung war eine technische ___.', ['Störung']], ['In der App sieht man, ob der Zug ___ ist.', ['pünktlich']]],
  offen: [['Wie kommen Sie zur Arbeit oder zum Deutschkurs?', 'Ich fahre mit der Straßenbahn zum Kurs. Die Fahrt dauert ungefähr fünfzehn Minuten.'],
          ['Was machen Sie, wenn Ihr Bus oder Zug Verspätung hat?', 'Wenn mein Bus Verspätung hat, rufe ich im Kurs an. Dann warte ich und lese etwas auf dem Handy.']]
},
{
  n: 18, kap: 7, t: 'Der Führerschein in Deutschland', ar: 'رخصة القيادة في ألمانيا', thema: 'Rund ums Auto', art: 'Blog', stimme: 'm',
  bild: { datei: 'a2-18.jpg', alt: 'Eine Kreuzung mit Ampel in einer deutschen Stadt', autor: 'Dietmar Rabich', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:D%C3%BClmen,_Alte_Sparkasse_--_2012_--_3591.jpg' },
  text: [
    'In Kairo bin ich zehn Jahre Auto gefahren. Ich dachte, dass ich in Deutschland einfach weiterfahren kann. Aber so einfach ist das nicht. Ich habe bei der Führerscheinstelle gefragt, wie lange mein ägyptischer Führerschein hier gültig ist.',
    'Die Antwort: nur sechs Monate. Danach braucht man einen deutschen Führerschein. Mit einem Führerschein aus Ägypten muss man in Deutschland eine theoretische und eine praktische Prüfung machen. Man muss aber nicht so viele Fahrstunden nehmen wie ein Anfänger.',
    'Also bin ich zu einer Fahrschule in meiner Nähe gegangen. Ich wollte wissen, was der Führerschein kostet und ob die Theorie auch auf Arabisch möglich ist. Die Antwort hat mich gefreut: Die Theorieprüfung kann man in vielen Sprachen machen, auch auf Arabisch.',
    'Ich habe am Computer viele Fragen geübt: Wer hat Vorfahrt? Wo darf man parken? Wie schnell darf man in der Stadt fahren? Die Theorieprüfung habe ich beim ersten Mal bestanden.',
    'Die Fahrstunden waren schwerer. Mein Fahrlehrer, Herr Wolf, hat oft gesagt: „Schauen Sie in den Spiegel! Und Vorsicht, hier ist eine Fahrradstraße!“ In Kairo fährt man anders. Hier muss man immer auf Radfahrer und Fußgänger achten. Hinter jeder Ecke kann ein Fahrrad kommen.',
    'Nach acht Fahrstunden habe ich die praktische Prüfung gemacht – und bestanden! Jetzt habe ich einen deutschen Führerschein. Aber ehrlich gesagt: In Hannover fahre ich meistens mit der Stadtbahn.'
  ],
  woerter: [['der Führerschein, -e', 'رخصة القيادة'], ['die Führerscheinstelle, -n', 'مكتب رخص القيادة'], ['gültig', 'سارٍ / صالح'], ['die Prüfung (theoretisch / praktisch)', 'الامتحان (النظري / العملي)'], ['die Fahrschule, -n', 'مدرسة تعليم القيادة'], ['die Fahrstunde, -n', 'حصّة القيادة'], ['der Fahrlehrer, -', 'مدرّب القيادة'], ['Vorfahrt haben', 'له أولوية المرور'], ['parken', 'يركن السيارة'], ['bestehen (hat bestanden)', 'نجح في'], ['achten auf', 'ينتبه إلى'], ['der Fußgänger, -', 'المشاة']],
  rf: [['Karim ist in Kairo zehn Jahre Auto gefahren.', true], ['Ein ägyptischer Führerschein ist in Deutschland ein Jahr gültig.', false], ['Man kann die Theorieprüfung auch auf Arabisch machen.', true], ['Karim hat die praktische Prüfung nicht bestanden.', false]],
  mc: [['Was wollte Karim in der Fahrschule wissen?', ['wie alt der Fahrlehrer ist', 'was der Führerschein kostet', 'wo die Führerscheinstelle ist'], 1],
       ['Was war für Karim schwerer?', ['die Theorie', 'die Fahrstunden', 'die Fragen am Computer'], 1],
       ['Wie fährt Karim in Hannover meistens?', ['mit dem Auto', 'mit dem Fahrrad', 'mit der Stadtbahn'], 2]],
  luecke: [['Karims Fahrlehrer heißt Herr ___.', ['Wolf']], ['Hier muss man immer auf Radfahrer und ___ achten.', ['Fußgänger']], ['Karim hat die praktische Prüfung nach acht ___ gemacht.', ['Fahrstunden']]],
  offen: [['Haben Sie einen Führerschein? Wo haben Sie ihn gemacht?', 'Ja, ich habe einen Führerschein. Ich habe ihn vor fünf Jahren in Alexandria gemacht.'],
          ['Was ist im Straßenverkehr in Ihrer Stadt anders als in Deutschland?', 'In Kairo gibt es mehr Autos und weniger Fahrräder. In Deutschland halten die Autos immer an der Ampel.']]
},
{
  n: 19, kap: 7, t: 'Mit dem Fahrrad durch Hannover', ar: 'بالدرّاجة في هانوفر', thema: 'Verkehr in der Stadt', art: 'Ratgeber', stimme: 'w2',
  bild: { datei: 'a2-19.jpg', alt: 'Eine Fahrradstraße in einer deutschen Stadt mit vielen Fahrrädern', autor: 'Raimond Spekking', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:Freigabe_Friesenwall_K%C3%B6ln_als_Fahrradstra%C3%9Fe-2728.jpg' },
  text: [
    'Hannover ist eine Fahrradstadt. Viele Menschen fahren jeden Tag mit dem Rad zur Arbeit, zur Schule oder zum Einkaufen. Die Stadt ist flach, und es gibt viele Radwege. Aber viele Neue wissen nicht, welche Regeln es gibt. Hier sind die wichtigsten Antworten.',
    'Wo darf ich fahren? Wenn es einen Radweg gibt, muss man meistens auf dem Radweg fahren. Ein blaues Schild mit einem weißen Fahrrad zeigt das. Auf dem Gehweg dürfen nur Kinder bis zehn Jahre fahren.',
    'Was ist eine Fahrradstraße? In einer Fahrradstraße haben Radfahrer Vorrang. Autos dürfen dort nur fahren, wenn ein Schild das erlaubt. Und sie müssen langsam fahren.',
    'Was muss am Fahrrad sein? Das Fahrrad braucht zwei Bremsen, eine Klingel und Licht vorne und hinten. Im Dunkeln muss man das Licht immer einschalten. Ein Helm ist keine Pflicht, aber er schützt den Kopf. Viele Eltern setzen ihren Kindern deshalb einen Helm auf.',
    'Darf ich beim Fahren telefonieren? Nein! Man darf das Handy beim Fahren nicht in der Hand halten. Das kostet eine Strafe. Auch laute Musik mit Kopfhörern ist gefährlich, weil man den Verkehr dann nicht mehr gut hört.',
    'Wo kann ich das Fahrrad abstellen? Vor dem Bahnhof, vor Supermärkten und vor der Uni gibt es viele Fahrradständer. Schließen Sie Ihr Rad immer gut ab, denn Fahrraddiebe gibt es leider überall.',
    'Und wenn Sie nicht wissen, ob Ihr Fahrrad sicher ist? Dann fragen Sie in einer Fahrradwerkstatt. Gute Fahrt!'
  ],
  woerter: [['der Radweg, -e', 'ممرّ الدرّاجات'], ['die Regel, -n', 'القاعدة'], ['das Schild, -er', 'اللافتة / الإشارة'], ['der Gehweg, -e', 'الرصيف (للمشاة)'], ['der Vorrang', 'الأولوية'], ['die Bremse, -n', 'الفرامل'], ['die Klingel, -n', 'الجرس'], ['der Helm, -e', 'الخوذة'], ['schützen', 'يحمي'], ['die Strafe, -n', 'الغرامة / العقوبة'], ['der Fahrradständer, -', 'حامل الدرّاجات'], ['abschließen', 'يقفل']],
  rf: [['Hannover ist flach und hat viele Radwege.', true], ['Erwachsene dürfen auf dem Gehweg fahren.', false], ['Ein Helm ist in Deutschland Pflicht.', false], ['Im Dunkeln muss man das Licht einschalten.', true]],
  mc: [['Wer hat in einer Fahrradstraße Vorrang?', ['die Autos', 'die Radfahrer', 'die Busse'], 1],
       ['Was braucht ein Fahrrad?', ['zwei Bremsen, eine Klingel und Licht', 'einen Helm und einen Korb', 'ein Handy und Kopfhörer'], 0],
       ['Was soll man mit dem Fahrrad immer machen?', ['es gut abschließen', 'es im Bus mitnehmen', 'es jeden Monat waschen'], 0]],
  luecke: [['Auf dem Gehweg dürfen nur ___ bis zehn Jahre fahren.', ['Kinder']], ['Das Handy in der Hand kostet eine ___.', ['Strafe']], ['Vor dem Bahnhof gibt es viele ___.', ['Fahrradständer']]],
  offen: [['Fahren Sie gern Fahrrad? Warum (nicht)?', 'Ja, ich fahre gern Fahrrad, weil es gesund und billig ist. Im Winter nehme ich aber lieber den Bus.'],
          ['Welche Verkehrsregel finden Sie in Deutschland besonders wichtig?', 'Ich finde die Regel mit dem Licht besonders wichtig, weil man im Dunkeln sonst nichts sieht.']]
},
{
  n: 20, kap: 8, t: 'Tipps für die Prüfung', ar: 'نصائح للامتحان', thema: 'Lernen und Prüfungen', art: 'Ratgeber', stimme: 'w2',
  bild: { datei: 'a2-20.jpg', alt: 'Ein Saal mit vielen Tischen für eine Prüfung', autor: 'Lewser', lizenz: 'gemeinfrei (Public Domain)', quelle: 'https://commons.wikimedia.org/wiki/File:Richard_Huish_College_Exam_Hall.jpg' },
  text: [
    'In sechs Wochen haben viele Teilnehmer aus unserem Kurs die A2-Prüfung. Manche sind schon jetzt sehr nervös. Wir haben unsere Lehrerin Frau Weber gefragt, was man vor der Prüfung machen sollte.',
    '„Zuerst sollten Sie die Prüfung gut kennen“, sagt Frau Weber. „Was für eine Prüfung ist das? Wie viele Teile gibt es? Wie viel Zeit haben Sie? Machen Sie zu Hause einen Modelltest mit der Uhr. Dann gibt es am Prüfungstag keine Überraschungen.“',
    '„Sie sollten jeden Tag ein bisschen lernen, nicht alles am letzten Wochenende. Zwanzig Minuten am Tag sind besser als fünf Stunden am Sonntag. Wiederholen Sie die Wörter mit Karteikarten oder mit einer App.“',
    '„Beim Hören sollten Sie zuerst die Aufgaben lesen. Dann wissen Sie schon, was für Informationen Sie suchen. Beim Schreiben ist es wichtig, dass Sie zu allen Punkten etwas schreiben. Kontrollieren Sie am Ende Ihren Text: Steht das Verb an der richtigen Position? Schreiben Sie alle Nomen groß?“',
    '„In der mündlichen Prüfung sollten Sie keine Angst vor Fehlern haben. Die Prüfer wollen hören, dass Sie sprechen können. Wenn Sie etwas nicht verstehen, fragen Sie einfach: Können Sie das bitte wiederholen?“',
    '„Und am Abend vor der Prüfung? Dann sollten Sie nicht mehr lernen, sondern früh ins Bett gehen. Frühstücken Sie gut und kommen Sie pünktlich. Vergessen Sie Ihren Ausweis nicht!“ Frau Weber lacht: „Und denken Sie daran: Sie können schon viel mehr, als Sie glauben!“'
  ],
  woerter: [['der Teilnehmer, -', 'المشارك'], ['nervös', 'متوتّر'], ['der Modelltest, -s', 'الامتحان النموذجي'], ['die Überraschung, -en', 'المفاجأة'], ['wiederholen', 'يراجع / يكرّر'], ['die Karteikarte, -n', 'البطاقة التعليمية'], ['die Aufgabe, -n', 'السؤال / المهمّة'], ['kontrollieren', 'يراجع / يتحقّق'], ['mündlich', 'شفهي'], ['der Prüfer, -', 'الممتحِن'], ['Angst haben vor', 'يخاف من'], ['der Ausweis, -e', 'بطاقة الهوية']],
  rf: [['Die Prüfung ist in sechs Wochen.', true], ['Frau Weber sagt, man sollte am letzten Wochenende alles lernen.', false], ['Beim Hören sollte man zuerst die Aufgaben lesen.', true], ['Am Abend vor der Prüfung sollte man noch lange lernen.', false]],
  mc: [['Warum sollte man zu Hause einen Modelltest machen?', ['Dann gibt es am Prüfungstag keine Überraschungen.', 'Dann muss man nicht mehr lernen.', 'Dann bekommt man ein Zertifikat.'], 0],
       ['Was ist nach Frau Weber besser?', ['fünf Stunden am Sonntag', 'zwanzig Minuten jeden Tag', 'nur am Abend vor der Prüfung'], 1],
       ['Was sollte man in der mündlichen Prüfung machen, wenn man etwas nicht versteht?', ['nichts sagen', 'fragen, ob die Prüfer das wiederholen können', 'auf Arabisch antworten'], 1]],
  luecke: [['Man kann Wörter mit ___ oder mit einer App wiederholen.', ['Karteikarten']], ['In der mündlichen Prüfung sollte man keine Angst vor ___ haben.', ['Fehlern']], ['Am Prüfungstag darf man den ___ nicht vergessen.', ['Ausweis']]],
  offen: [['Was für eine Prüfung möchten Sie machen? Wann?', 'Ich möchte die A2-Prüfung machen. Die Prüfung ist im März.'],
          ['Was sollte man vor einer Prüfung nicht machen?', 'Man sollte nicht die ganze Nacht lernen. Man sollte auch nicht zu spät kommen.']]
},
{
  n: 21, kap: 8, t: 'Meine erste Präsentation auf Deutsch', ar: 'أوّل عرض تقديمي لي بالألمانية', thema: 'Eine Präsentation', art: 'Blog', stimme: 'm',
  bild: { datei: 'a2-21.jpg', alt: 'Vorbereitung für eine Präsentation: Leinwand, Beamer und Stühle', autor: 'Bernd Schwabe in Hannover', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:2024-02-14_AOK_Niedersachsen_im_Aufhof_Hannover_Beamer_ausrichten.jpg' },
  text: [
    'Letzten Dienstag musste ich in der Berufsschule zum ersten Mal eine Präsentation halten – auf Deutsch und vor 25 Leuten! Unser Lehrer, Herr Schäfer, hat jedem Schüler ein Thema gegeben. Mein Thema war: „Wie funktioniert eine Solaranlage?“',
    'Zuerst war ich ganz schön nervös. Was für Folien braucht man? Wie viel Text sollte auf einer Folie stehen? Ich habe meine Kollegin Sarah aus dem Betrieb gefragt. Sie hat gesagt: „Du solltest nicht zu viel Text schreiben. Ein gutes Bild ist oft besser als zehn Sätze.“',
    'Ich habe also sechs Folien mit Bildern und kurzen Stichpunkten gemacht. Die Präsentation hatte eine klare Struktur: Einleitung, Hauptteil und Schluss. Am Anfang wollte ich sagen: „Ich möchte heute über Solaranlagen sprechen.“ Und am Ende: „Vielen Dank für Ihre Aufmerksamkeit. Haben Sie noch Fragen?“',
    'Zu Hause habe ich die Präsentation fünfmal geübt, zuerst allein vor dem Spiegel, dann vor meinem kleinen Bruder. Er hat die Zeit gestoppt: elf Minuten. Das war zu lang, denn wir hatten nur zehn Minuten. Also habe ich eine Folie gelöscht.',
    'Am Dienstag hat mein Herz laut geklopft. Aber nach der ersten Minute wurde es besser. Ich habe langsam gesprochen und die Zuhörer angeschaut. Nur einmal habe ich ein Wort vergessen. Ich habe kurz auf meine Karteikarte geschaut, und dann ging es weiter.',
    'Am Ende haben alle geklatscht. Herr Schäfer hat gesagt: „Sehr gut strukturiert! Sie sollten nur noch etwas lauter sprechen.“ Ich habe eine Zwei bekommen. Jetzt weiß ich: Gute Vorbereitung hilft gegen Nervosität.'
  ],
  woerter: [['eine Präsentation halten', 'يقدّم عرضًا'], ['die Folie, -n', 'الشريحة'], ['der Stichpunkt, -e', 'النقطة المختصرة'], ['die Einleitung', 'المقدّمة'], ['der Hauptteil', 'الجزء الرئيسي'], ['der Schluss', 'الخاتمة'], ['die Aufmerksamkeit', 'الانتباه'], ['üben', 'يتمرّن'], ['löschen', 'يحذف'], ['die Zuhörer (Pl.)', 'المستمعون'], ['klatschen', 'يصفّق'], ['die Vorbereitung', 'التحضير']],
  rf: [['Yusuf hat die Präsentation vor 25 Leuten gehalten.', true], ['Sarah hat gesagt, Yusuf soll viel Text schreiben.', false], ['Die Präsentation war beim Üben zu lang.', true], ['Yusuf hat eine Fünf bekommen.', false]],
  mc: [['Was war Yusufs Thema?', ['Wie funktioniert ein Auto?', 'Wie funktioniert eine Solaranlage?', 'Wie findet man eine Ausbildung?'], 1],
       ['Vor wem hat Yusuf zu Hause geübt?', ['vor seinem Lehrer', 'vor dem Spiegel und vor seinem Bruder', 'vor Sarah'], 1],
       ['Was sollte Yusuf nach Meinung von Herrn Schäfer besser machen?', ['langsamer sprechen', 'etwas lauter sprechen', 'mehr Folien zeigen'], 1]],
  luecke: [['Ein gutes ___ ist oft besser als zehn Sätze.', ['Bild']], ['Die Präsentation hatte eine Einleitung, einen Hauptteil und einen ___.', ['Schluss']], ['Yusuf hat eine ___ gelöscht.', ['Folie']]],
  offen: [['Haben Sie schon einmal eine Präsentation gehalten? Wie war das?', 'Ja, ich habe im Deutschkurs eine Präsentation über Ägypten gehalten. Ich war nervös, aber es hat gut geklappt.'],
          ['Was sollte man bei einer Präsentation beachten?', 'Man sollte langsam und laut sprechen. Man sollte auch nicht zu viel Text auf die Folien schreiben.']]
},
{
  n: 22, kap: 9, t: 'Fußball verbindet', ar: 'كرة القدم تجمع الناس', thema: 'Fans und Vereine', art: 'Zeitungsartikel', stimme: 'm2',
  bild: { datei: 'a2-22.jpg', alt: 'Zwei Spieler kämpfen in einem Amateurspiel um den Ball', autor: 'Werner100359', lizenz: 'CC BY 3.0', quelle: 'https://commons.wikimedia.org/wiki/File:Union_Geretsberg-ATSV_Laab(Amateurfu%C3%9Fball,%C3%96sterreich).JPG' },
  text: [
    'Jeden Dienstag und Donnerstag um 18 Uhr ist auf dem kleinen Sportplatz in Hannover-Linden viel los. Dann trainiert dort ein kleiner Fußballverein. In der Mannschaft spielen Männer aus elf Ländern: aus Deutschland, Syrien, Ägypten, Polen, Ghana und vielen anderen.',
    'Einer von ihnen ist Yusuf Haddad, 19. „Am Anfang konnte ich nur wenig Deutsch. Trotzdem haben mich alle sofort akzeptiert“, erzählt er. „Auf dem Platz braucht man nicht viele Wörter. Der Ball spricht alle Sprachen.“',
    'Trainer Klaus Becker, 58, leitet die Mannschaft seit zwanzig Jahren. Er arbeitet ehrenamtlich, er bekommt also kein Geld dafür. „Der Verein ist wie eine große Familie“, sagt er. „Wir helfen uns auch neben dem Platz.“ Yusuf hat eine Ausbildungsstelle gesucht, und Klaus hat ihm einen Tipp gegeben: Ein Spieler arbeitet in einem Elektrobetrieb. Deshalb macht Yusuf heute dort seine Ausbildung.',
    'Nicht immer läuft alles gut. Letzte Saison hat die Mannschaft viele Spiele verloren. Trotzdem sind die Spieler zu jedem Training gekommen. Und manchmal gibt es Streit, zum Beispiel über die Pünktlichkeit. „Bei uns beginnt das Training um 18 Uhr und nicht um Viertel nach sechs“, lacht Klaus.',
    'Nach dem Training sitzen die Spieler oft noch zusammen. Jeder bringt etwas zu essen mit: Börek, Falafel oder Kartoffelsalat. Klaus erklärt den Neuen die deutschen Regeln, und die Neuen bringen ihm arabische Wörter bei. Sein Lieblingswort? „Yalla!“ Das heißt: „Los geht’s!“'
  ],
  woerter: [['der Sportplatz, -plätze', 'الملعب'], ['die Mannschaft, -en', 'الفريق'], ['trotzdem', 'ومع ذلك'], ['deshalb', 'لذلك'], ['akzeptieren', 'يتقبّل'], ['leiten', 'يقود / يدير'], ['ehrenamtlich', 'تطوّعًا (بدون أجر)'], ['die Ausbildungsstelle, -n', 'مكان التدريب المهني'], ['verlieren (hat verloren)', 'خسر'], ['die Saison, -s', 'الموسم'], ['der Streit', 'الخلاف'], ['jemandem etwas beibringen', 'يعلّم شخصًا شيئًا']],
  rf: [['In der Mannschaft spielen Männer aus elf Ländern.', true], ['Klaus bekommt für seine Arbeit als Trainer viel Geld.', false], ['Yusuf hat durch einen Tipp von Klaus eine Ausbildungsstelle gefunden.', true], ['Letzte Saison hat die Mannschaft fast alle Spiele gewonnen.', false]],
  mc: [['Was sagt Yusuf über den Ball?', ['Er ist zu teuer.', 'Er spricht alle Sprachen.', 'Er gehört dem Trainer.'], 1],
       ['Was haben die Spieler nach den vielen verlorenen Spielen gemacht?', ['Sie haben den Verein verlassen.', 'Sie sind trotzdem zu jedem Training gekommen.', 'Sie haben einen neuen Trainer gesucht.'], 1],
       ['Was bringen die Neuen Klaus bei?', ['deutsche Regeln', 'arabische Wörter', 'neue Kochrezepte'], 1]],
  luecke: [['Klaus arbeitet ___, er bekommt also kein Geld.', ['ehrenamtlich']], ['Manchmal gibt es Streit über die ___.', ['Pünktlichkeit']], ['Nach dem Training bringt jeder etwas zu ___ mit.', ['essen']]],
  offen: [['Machen Sie Sport in einem Verein? Warum (nicht)?', 'Nein, ich mache keinen Sport in einem Verein, weil ich wenig Zeit habe. Trotzdem gehe ich jeden Morgen spazieren.'],
          ['Was haben Sie schon einmal jemandem beigebracht?', 'Ich habe meiner Nachbarin ein ägyptisches Rezept beigebracht. Sie hat dann Koschari für ihre Familie gekocht.']]
},
{
  n: 23, kap: 9, t: 'Fit durch den Winter', ar: 'لياقة طوال الشتاء', thema: 'Sport machen', art: 'Blog', stimme: 'm',
  bild: { datei: 'a2-23.jpg', alt: 'Der Eingang von einem Hallenbad mit einem Schild', autor: 'Vanellus Foto', lizenz: 'CC BY-SA 3.0', quelle: 'https://commons.wikimedia.org/wiki/File:Hallenbad_Wolfsburg_Haupteingang.JPG' },
  text: [
    'Der Winter in Deutschland ist lang, dunkel und kalt. Im Dezember wird es schon vor fünf Uhr dunkel. Letzten Winter habe ich deshalb fast keinen Sport gemacht. Ich bin nach der Arbeit sofort auf das Sofa gegangen. Nach drei Monaten hatte ich vier Kilo mehr – und oft schlechte Laune.',
    'Dieses Jahr wollte ich es besser machen. Mein Kollege Tobias hat mir das Hallenbad in unserem Stadtteil empfohlen. Es ist nur zehn Minuten von unserer Wohnung entfernt. Draußen ist es oft nass und kalt. Trotzdem gehe ich jetzt zweimal pro Woche schwimmen.',
    'Auch Mona macht mit. Im Hallenbad gibt es jeden Sonntagmorgen ein Frauenschwimmen. Dann sind nur Frauen im Bad, und auch die Bademeisterin ist eine Frau. Das gefällt Mona sehr. Laila hat inzwischen einen Schwimmkurs für Kinder angefangen. Sie hatte zuerst ein bisschen Angst vor dem Wasser. Trotzdem ist sie jede Woche mitgekommen. Jetzt springt sie schon vom Beckenrand!',
    'Schwimmen ist nicht die einzige Möglichkeit. Viele Sportvereine bieten im Winter Kurse in der Halle an, zum Beispiel Volleyball, Badminton oder Gymnastik. Die Kurse sind oft günstig. Man kann aber auch zu Hause trainieren. Im Internet findet man viele kostenlose Videos.',
    'Mein Arzt hat mir außerdem einen Tipp gegeben: „Gehen Sie jeden Tag in der Mittagspause eine halbe Stunde spazieren, auch bei grauem Wetter.“ Das Tageslicht ist wichtig für die Gesundheit und für die Laune.',
    'Heute fühle ich mich viel fitter. Die vier Kilo sind weg, und ich habe wieder gute Laune. Der Winter ist immer noch dunkel – aber er ist nicht mehr so lang.'
  ],
  woerter: [['die Laune', 'المزاج'], ['das Hallenbad, -bäder', 'حمّام السباحة المغطّى'], ['der Stadtteil, -e', 'الحيّ'], ['empfehlen (hat empfohlen)', 'نصح بـ'], ['entfernt', 'بعيد (مسافة)'], ['nass', 'مبلّل / رطب'], ['das Frauenschwimmen', 'وقت سباحة للسيدات فقط'], ['die Bademeisterin, -nen', 'المنقذة / مشرفة المسبح'], ['der Schwimmkurs, -e', 'دورة السباحة'], ['der Beckenrand', 'حافة المسبح'], ['anbieten', 'يعرض / يقدّم'], ['das Tageslicht', 'ضوء النهار']],
  rf: [['Im Dezember wird es in Deutschland früh dunkel.', true], ['Tobias hat Karim ein Fitnessstudio empfohlen.', false], ['Beim Frauenschwimmen ist auch die Bademeisterin eine Frau.', true], ['Laila hatte am Anfang keine Angst vor dem Wasser.', false]],
  mc: [['Was ist letzten Winter passiert?', ['Karim hat viel Sport gemacht.', 'Karim hatte vier Kilo mehr und oft schlechte Laune.', 'Karim war oft krank.'], 1],
       ['Wie oft geht Karim jetzt schwimmen?', ['einmal pro Woche', 'zweimal pro Woche', 'jeden Tag'], 1],
       ['Was hat der Arzt empfohlen?', ['jeden Tag eine halbe Stunde spazieren gehen', 'mehr Obst essen', 'früher ins Bett gehen'], 0]],
  luecke: [['Das Hallenbad ist nur zehn Minuten von der Wohnung ___.', ['entfernt']], ['Viele Sportvereine bieten im Winter Kurse in der ___ an.', ['Halle']], ['Das Tageslicht ist wichtig für die Gesundheit und für die ___.', ['Laune']]],
  offen: [['Wie bleiben Sie im Winter fit?', 'Im Winter gehe ich ins Fitnessstudio. Außerdem gehe ich jeden Tag eine halbe Stunde spazieren.'],
          ['Machen Sie bei schlechtem Wetter trotzdem Sport? Warum (nicht)?', 'Ja, ich mache trotzdem Sport, weil ich mich danach besser fühle. Bei Regen trainiere ich zu Hause.']]
},
{
  n: 24, kap: 10, t: 'Endlich eine größere Wohnung', ar: 'أخيرًا شقّة أكبر', thema: 'Wohnen', art: 'Blog', stimme: 'w',
  bild: { datei: 'a2-24.jpg', alt: 'Umzugskartons in einer Wohnung', autor: 'MoveON moving', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:Moving-boxes.jpg' },
  text: [
    'Als wir nach Hannover gekommen sind, haben wir in einer kleinen Zweizimmerwohnung gewohnt. Für drei Personen war sie zu eng. Seit letztem Monat haben wir endlich eine Dreizimmerwohnung mit Balkon. Laila hat jetzt ein eigenes Zimmer!',
    'Die Suche war nicht leicht. Wenn wir eine schöne Wohnung im Internet gefunden haben, waren bei der Besichtigung schon fünfzig andere Leute da. Wir haben über dreißig Bewerbungen geschrieben. Am Ende hat uns eine ältere Vermieterin die Wohnung gegeben. Sie hat gesagt: „Sie waren pünktlich, und Sie haben nette Fragen gestellt!“',
    'Der Umzug war an einem Samstag. Freunde aus dem Deutschkurs und Yusuf haben uns geholfen. Wir haben einen Transporter gemietet und alle Kartons hineingetragen. Um acht Uhr morgens ging es los, und um sechs Uhr abends war alles in der neuen Wohnung.',
    'Dann kam die große Frage: Wohin stellen wir die Möbel? Das Sofa haben wir an die Wand gegenüber vom Fenster gestellt. Der Esstisch steht jetzt in der Küche, weil sie groß genug ist. Den Teppich aus Kairo haben wir ins Wohnzimmer gelegt. Lailas Bilder hängen über ihrem Bett. Karim wollte die Lampe über den Tisch hängen, aber er hatte keine Bohrmaschine. Unser Nachbar hat ihm seine Bohrmaschine geliehen.',
    'Als alles fertig war, haben wir zusammen auf dem Balkon gegessen. Es gab Pizza, weil wir viel zu müde zum Kochen waren. Wenn ich jetzt abends auf dem Balkon sitze, denke ich: Hier sind wir zu Hause.',
    'Nur eine Sache fehlt noch: Wir müssen uns beim Bürgerbüro ummelden. Das muss man in Deutschland innerhalb von zwei Wochen machen.'
  ],
  woerter: [['eng', 'ضيّق'], ['eigen', 'خاصّ'], ['die Besichtigung, -en', 'معاينة الشقّة'], ['die Vermieterin, -nen', 'المؤجِّرة (صاحبة الشقّة)'], ['der Umzug, -züge', 'النقل / تغيير السكن'], ['mieten', 'يستأجر'], ['der Karton, -s', 'الكرتونة'], ['die Möbel (Pl.)', 'الأثاث'], ['stellen – stehen', 'يضع (واقفًا) – يقف'], ['legen – liegen', 'يضع (ممدّدًا) – يرقد'], ['hängen', 'يعلّق / معلّق'], ['leihen (hat geliehen)', 'أعار'], ['sich ummelden', 'يسجّل عنوانه الجديد']],
  rf: [['Die neue Wohnung hat einen Balkon.', true], ['Bei den Besichtigungen waren Mona und Karim immer allein.', false], ['Der Esstisch steht jetzt im Wohnzimmer.', false], ['Man muss sich in Deutschland innerhalb von zwei Wochen ummelden.', true]],
  mc: [['Wie viele Bewerbungen hat die Familie geschrieben?', ['fünf', 'über dreißig', 'fünfzig'], 1],
       ['Wohin hat die Familie den Teppich aus Kairo gelegt?', ['ins Wohnzimmer', 'in die Küche', 'in Lailas Zimmer'], 0],
       ['Wer hat Karim eine Bohrmaschine geliehen?', ['Yusuf', 'die Vermieterin', 'der Nachbar'], 2]],
  luecke: [['Laila hat jetzt ein ___ Zimmer.', ['eigenes']], ['Für den Umzug haben sie einen ___ gemietet.', ['Transporter']], ['Am Abend gab es Pizza, weil alle zu ___ zum Kochen waren.', ['müde']]],
  offen: [['Wie ist Ihre Wohnung? Was steht in Ihrem Wohnzimmer?', 'Meine Wohnung hat drei Zimmer und einen kleinen Balkon. Im Wohnzimmer stehen ein Sofa, ein Tisch und ein Regal.'],
          ['Wer hat Ihnen bei Ihrem letzten Umzug geholfen?', 'Mein Bruder und zwei Freunde haben mir geholfen. Wir haben alle Kartons getragen und danach zusammen gegessen.']]
},
{
  n: 25, kap: 10, t: 'Gute Nachbarn', ar: 'جيران طيّبون', thema: 'Nachbarn und Haustiere', art: 'Blog', stimme: 'w',
  bild: { datei: 'a2-25.jpg', alt: 'Ein modernes Mehrfamilienhaus mit Balkonen', autor: 'Reinhold Möller Ermell', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:Bamberg_Lagarde_Campus_Wohnhaus-20260823-RM-155051.jpg' },
  text: [
    'In unserem neuen Haus wohnen zwölf Parteien. Als wir eingezogen sind, hat uns die Vermieterin eine Hausordnung gegeben. Ich habe sie zweimal gelesen, weil viele Regeln neu für mich waren.',
    'Die wichtigste Regel ist die Ruhezeit. Von 22 bis 6 Uhr und auch am Sonntag soll es im Haus leise sein. Dann darf man keine laute Musik hören und auch nicht bohren. In Kairo ist das anders: Wenn bei uns jemand heiratet, feiert die ganze Straße bis zwei Uhr nachts!',
    'Auch das Treppenhaus ist ein Thema. Man darf dort keine Schuhe und keine Fahrräder abstellen. An der Wand hängt ein Plan: Jede Woche putzt eine andere Familie die Treppe. Nächste Woche sind wir dran.',
    'Unsere Nachbarn sind sehr unterschiedlich. Neben uns wohnt Herr Lange, ein Rentner mit einem kleinen Hund. Der Hund heißt Bruno und bellt nur, wenn es klingelt. Laila liebt Bruno. Wenn sie aus dem Kindergarten kommt, darf sie ihn manchmal streicheln. Über uns wohnt eine junge Studentin. Sie spielt Klavier, aber nur am Nachmittag.',
    'Einmal gab es Ärger. Karim wollte an einem Sonntag ein Regal an die Wand hängen und hat gebohrt. Da hat Herr Lange geklingelt. Er war nicht böse, aber er hat gesagt: „Heute ist Sonntag. Können Sie das morgen machen?“ Karim hat sich entschuldigt. Am nächsten Tag hat er Herrn Lange zum Tee eingeladen.',
    'Jetzt sind wir gute Nachbarn. Wenn wir im Urlaub sind, gießt Herr Lange unsere Blumen. Und wenn er krank ist, kauft Karim für ihn ein. Mein Fazit: Regeln sind wichtig, aber ein freundliches Wort ist noch wichtiger.'
  ],
  woerter: [['die Partei, -en (im Haus)', 'الأسرة / الساكن (في العمارة)'], ['einziehen (ist eingezogen)', 'انتقل إلى السكن'], ['die Hausordnung, -en', 'لائحة نظام العمارة'], ['die Ruhezeit, -en', 'وقت الهدوء'], ['leise', 'هادئ (صوت)'], ['bohren', 'يثقب (بالشنيور)'], ['das Treppenhaus, -häuser', 'بيت السلّم'], ['dran sein', 'يكون الدور عليه'], ['der Rentner, -', 'المتقاعد'], ['bellen', 'ينبح'], ['streicheln', 'يداعب / يربّت'], ['sich entschuldigen', 'يعتذر'], ['gießen', 'يسقي (النباتات)']],
  rf: [['Im Haus wohnen zwölf Parteien.', true], ['Im Treppenhaus darf man Fahrräder abstellen.', false], ['Die Studentin spielt nur am Nachmittag Klavier.', true], ['Herr Lange war sehr böse auf Karim.', false]],
  mc: [['Wann soll es im Haus leise sein?', ['von 22 bis 6 Uhr und am Sonntag', 'nur am Samstag', 'von 12 bis 15 Uhr'], 0],
       ['Wann bellt Bruno?', ['wenn Laila kommt', 'wenn es klingelt', 'am Sonntag'], 1],
       ['Was macht Herr Lange, wenn die Familie im Urlaub ist?', ['Er putzt die Treppe.', 'Er gießt die Blumen.', 'Er passt auf Laila auf.'], 1]],
  luecke: [['Jede Woche putzt eine andere Familie die ___.', ['Treppe']], ['Am nächsten Tag hat Karim Herrn Lange zum ___ eingeladen.', ['Tee']], ['Ein freundliches ___ ist noch wichtiger als Regeln.', ['Wort']]],
  offen: [['Wie sind Ihre Nachbarn?', 'Meine Nachbarn sind sehr nett. Neben mir wohnt eine Familie mit zwei Kindern. Wir helfen uns oft.'],
          ['Was machen Sie, wenn Ihr Nachbar zu laut ist?', 'Wenn mein Nachbar zu laut ist, klingle ich und spreche freundlich mit ihm. Meistens ist das Problem dann gelöst.']]
},
{
  n: 26, kap: 10, t: 'Wohnen in einer WG – eine gute Idee?', ar: 'السكن المشترك – فكرة جيّدة؟', thema: 'Wohnformen', art: 'Forum', stimme: 'm2', rollen: { Lukas: 'm', Amira: 'w2', Helga: 'w' },
  bild: { datei: 'a2-26.jpg', alt: 'Eine moderne Küche in einer Wohnung', autor: 'HUONGCH RAITAOW woo', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:HK_SYP_%E8%A5%BF%E7%87%9F%E7%9B%A4_Sai_Ying_Pun_%E5%BE%B7%E8%BC%94%E9%81%93%E8%A5%BF_345_Des_Voeux_Road_West_FV_duplex_Flat_40A_40B_Upton_%E5%BB%9A%E6%88%BF_kitchen_January_2016_DSC_13.jpg' },
  text: [
    'Forum „Neu in Hannover“ – Thema der Woche: Wohnen in einer Wohngemeinschaft (WG). Ist das eine gute Idee?',
    'Lukas: Ich bin 23 und studiere Maschinenbau. Ich wohne seit zwei Jahren mit drei anderen Studenten in einer WG. Jeder hat ein eigenes Zimmer, aber die Küche und das Bad teilen wir. Für mich ist das perfekt: Die Miete ist günstig, und ich bin nie allein. Wenn ich abends nach Hause komme, kocht oft schon jemand. Nur der Putzplan funktioniert nicht immer. Manchmal steht das schmutzige Geschirr drei Tage in der Küche!',
    'Amira: Als ich aus Kairo nach Hannover gekommen bin, habe ich ein Zimmer in einer WG gesucht. In Ägypten wohnen junge Leute meistens bei den Eltern, bis sie heiraten. Eine WG war also ganz neu für mich. Am Anfang war es schwer, weil meine Mitbewohnerinnen andere Gewohnheiten hatten. Aber wir haben viel geredet und zusammen Regeln gemacht. Heute sind die beiden meine besten Freundinnen, und mein Deutsch ist viel besser geworden.',
    'Helga: Ich bin 71 und wohne seit einem Jahr in einer Senioren-WG. Als mein Mann gestorben ist, war mein Haus zu groß und zu leer. Jetzt wohne ich mit vier anderen Rentnerinnen zusammen. Wir kochen zusammen, spielen Karten und gehen spazieren. Wenn jemand krank ist, helfen die anderen. Ich kann eine WG in jedem Alter empfehlen!',
    'Und du? Wie wohnst du? Schreib uns!'
  ],
  woerter: [['die Wohngemeinschaft (WG), -en', 'السكن المشترك'], ['teilen', 'يتشارك'], ['die Miete, -n', 'الإيجار'], ['der Putzplan, -pläne', 'جدول التنظيف'], ['das Geschirr', 'الأطباق والأواني'], ['die Mitbewohnerin, -nen', 'شريكة السكن'], ['die Gewohnheit, -en', 'العادة'], ['reden', 'يتحدّث'], ['die Senioren-WG', 'سكن مشترك لكبار السنّ'], ['sterben (ist gestorben)', 'مات / توفّي'], ['leer', 'فارغ'], ['das Alter', 'العمر / السنّ']],
  rf: [['Lukas wohnt allein in einer kleinen Wohnung.', false], ['In der WG von Lukas funktioniert der Putzplan nicht immer.', true], ['In Ägypten wohnen junge Leute meistens bei den Eltern, bis sie heiraten.', true], ['Helga wohnt seit zehn Jahren in einer Senioren-WG.', false]],
  mc: [['Was teilt Lukas mit den anderen?', ['sein Zimmer', 'die Küche und das Bad', 'sein Auto'], 1],
       ['Warum war es für Amira am Anfang schwer?', ['Weil die Miete sehr hoch war.', 'Weil ihre Mitbewohnerinnen andere Gewohnheiten hatten.', 'Weil sie kein Zimmer gefunden hat.'], 1],
       ['Warum ist Helga in eine WG gezogen?', ['Ihr Haus war nach dem Tod von ihrem Mann zu groß und zu leer.', 'Sie wollte Karten spielen lernen.', 'Sie hatte kein Geld für die Miete.'], 0]],
  luecke: [['Manchmal steht das schmutzige ___ drei Tage in der Küche.', ['Geschirr']], ['Amiras Deutsch ist viel besser ___.', ['geworden']], ['Helga kann eine WG in jedem ___ empfehlen.', ['Alter']]],
  offen: [['Möchten Sie in einer WG wohnen? Warum (nicht)?', 'Ich möchte nicht in einer WG wohnen, weil ich gern Ruhe habe. Aber für Studenten ist eine WG eine gute Idee.'],
          ['Wie wohnen junge Leute in Ihrem Land?', 'In Ägypten wohnen junge Leute meistens bei den Eltern. Wenn sie heiraten, ziehen sie in eine eigene Wohnung.']]
},
{
  n: 27, kap: 11, t: 'Wenn ich mehr Zeit hätte …', ar: 'لو كان عندي وقت أكثر …', thema: 'Zeit und Wünsche', art: 'Umfrage', stimme: 'w', rollen: { Laura: 'w2', Samir: 'm', Ingrid: 'w', Tim: 'm2' },
  bild: { datei: 'a2-27.jpg', alt: 'Zwei Sanduhren in einem Regal', autor: 'Aaaatu', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:Hourglasses.jpg' },
  text: [
    'Viele Menschen sagen: „Ich habe keine Zeit.“ Wir haben in der Fußgängerzone gefragt: Was würden Sie machen, wenn Sie mehr Zeit hätten?',
    'Laura: Ich bin Ärztin und arbeite oft am Wochenende. Wenn ich mehr Zeit hätte, würde ich endlich wieder Gitarre spielen. Als Studentin habe ich jeden Abend gespielt. Heute denke ich oft an diese Zeit. Außerdem würde ich gern öfter meine Eltern besuchen. Sie wohnen in Bayern, und ich sehe sie nur zweimal im Jahr.',
    'Samir: Ich komme aus Marokko und arbeite in einem Restaurant. Ich hätte gern mehr Zeit für meine Kinder. Wenn ich nach Hause komme, schlafen sie schon. Ich würde gern mit ihnen in den Zoo gehen oder ihnen bei den Hausaufgaben helfen. Ich träume auch von einem eigenen Restaurant. Dann könnte ich meine Arbeitszeiten selbst planen.',
    'Ingrid: Ich bin 68 und Rentnerin. Ich habe jetzt viel Zeit! Aber ich hätte gern mehr Energie. Früher bin ich jeden Morgen gelaufen. Wenn ich jünger wäre, würde ich noch einmal eine große Reise machen, zum Beispiel nach Ägypten. Ich interessiere mich nämlich sehr für die Pyramiden.',
    'Tim: Ich bin 16 und gehe in die zehnte Klasse. Ehrlich gesagt: Ich habe genug Zeit, aber ich verbringe sie meistens am Handy. Meine Mutter ärgert sich oft darüber. Wenn ich mehr Zeit hätte, würde ich sie wahrscheinlich auch am Handy verbringen. Nein, Spaß! Ich würde gern ein Instrument lernen, vielleicht Schlagzeug.'
  ],
  woerter: [['ich würde … machen', 'كنت سأفعل …'], ['ich hätte gern', 'أودّ أن يكون عندي'], ['wenn ich … wäre', 'لو كنتُ …'], ['öfter', 'أكثر (من حيث المرّات)'], ['denken an', 'يفكّر في'], ['träumen von', 'يحلم بـ'], ['die Arbeitszeit, -en', 'وقت العمل'], ['die Energie', 'الطاقة'], ['sich interessieren für', 'يهتمّ بـ'], ['verbringen', 'يقضي (وقتًا)'], ['sich ärgern über', 'يغضب من'], ['das Schlagzeug', 'الطبول (آلة موسيقية)']],
  rf: [['Laura arbeitet oft am Wochenende.', true], ['Samirs Kinder schlafen schon, wenn er nach Hause kommt.', true], ['Ingrid hätte gern mehr Zeit.', false], ['Tim möchte gern Gitarre lernen.', false]],
  mc: [['Wovon träumt Samir?', ['von einer großen Reise', 'von einem eigenen Restaurant', 'von einem neuen Auto'], 1],
       ['Wofür interessiert sich Ingrid?', ['für Musik', 'für die Pyramiden', 'für Fußball'], 1],
       ['Worüber ärgert sich Tims Mutter?', ['über seine Noten', 'darüber, dass er viel Zeit am Handy verbringt', 'über sein Schlagzeug'], 1]],
  luecke: [['Wenn Laura mehr Zeit hätte, würde sie wieder ___ spielen.', ['Gitarre']], ['Lauras Eltern wohnen in ___.', ['Bayern']], ['Tim würde gern ___ lernen.', ['Schlagzeug']]],
  offen: [['Was würden Sie machen, wenn Sie mehr Zeit hätten?', 'Wenn ich mehr Zeit hätte, würde ich mehr Bücher lesen und öfter meine Familie in Ägypten besuchen.'],
          ['Wofür interessieren Sie sich?', 'Ich interessiere mich für Geschichte und für Fußball. Am Wochenende sehe ich gern Spiele im Fernsehen.']]
},
{
  n: 28, kap: 11, t: 'Großeltern in Ägypten und in Deutschland', ar: 'الأجداد في مصر وفي ألمانيا', thema: 'Lebensphasen', art: 'Blog', stimme: 'm',
  bild: { datei: 'a2-28.jpg', alt: 'Ein Großvater mit seinem Enkel an einem Aussichtspunkt', autor: 'Virginia State Parks', lizenz: 'CC BY 2.0', quelle: 'https://commons.wikimedia.org/wiki/File:FLSP_Grandfather_and_grandson%2BSJ_(14147970267).jpg' },
  text: [
    'Meine Eltern in Kairo sind jetzt beide über sechzig. Mein Vater war vierzig Jahre Lehrer, und seit letztem Jahr ist er in Rente. In Ägypten wohnen die Großeltern oft mit der Familie zusammen oder ganz in der Nähe. Sie helfen bei der Erziehung, und später kümmern sich die Kinder um die alten Eltern.',
    'Meine Eltern würden Laila gern jeden Tag sehen. Aber wir wohnen fast 3000 Kilometer entfernt. Mein Vater sagt oft: „Wenn ihr in Kairo wohnen würdet, könnte ich Laila jeden Tag vom Kindergarten abholen.“ Das macht mich manchmal traurig.',
    'In Deutschland habe ich etwas anderes gesehen. Viele ältere Menschen wohnen allein, manchmal weit weg von ihren Kindern. Manche ziehen in ein Seniorenheim. Am Anfang fand ich das komisch. Aber viele Senioren hier sind sehr aktiv: Sie reisen, machen Sport oder arbeiten ehrenamtlich.',
    'Unser Nachbar Herr Lange ist 74. Seine Kinder wohnen in München und Hamburg, und er sieht seine Enkel nur an Weihnachten. Deshalb hat er sich sehr über Laila gefreut. Jetzt ist er so etwas wie ein deutscher Opa für sie. Er liest ihr Geschichten vor und erzählt ihr von seiner Kindheit. Laila nennt ihn „Opa Lange“.',
    'Ich habe mit Herrn Lange über die Unterschiede gesprochen. Er hat gesagt: „Ich möchte meinen Kindern nicht zur Last fallen.“ Ich verstehe das. Trotzdem glaube ich: Jedes Alter hat seine schönen Seiten, aber niemand sollte allein sein.',
    'Nächsten Sommer kommen meine Eltern zum ersten Mal nach Hannover. Dann lernen sie „Opa Lange“ kennen. Ich bin schon sehr gespannt auf dieses Treffen. Die drei sprechen dann wahrscheinlich mit Händen und Füßen!'
  ],
  woerter: [['in Rente sein', 'متقاعد'], ['die Erziehung', 'التربية'], ['sich kümmern um', 'يعتني بـ'], ['abholen', 'يصطحب / يأخذ من مكان'], ['das Seniorenheim, -e', 'دار المسنّين'], ['aktiv', 'نشيط'], ['ehrenamtlich', 'تطوّعًا'], ['der Enkel, -', 'الحفيد'], ['vorlesen', 'يقرأ بصوت عالٍ لشخص'], ['die Kindheit', 'الطفولة'], ['der Unterschied, -e', 'الفرق'], ['jemandem zur Last fallen', 'يكون عبئًا على أحد'], ['gespannt sein auf', 'متشوّق إلى']],
  rf: [['Karims Vater war vierzig Jahre Lehrer.', true], ['Karims Familie wohnt nur 300 Kilometer von Kairo entfernt.', false], ['Herr Lange sieht seine Enkel jede Woche.', false], ['Karims Eltern kommen nächsten Sommer nach Hannover.', true]],
  mc: [['Was würde Karims Vater gern machen?', ['Laila jeden Tag vom Kindergarten abholen', 'in einem Seniorenheim wohnen', 'wieder als Lehrer arbeiten'], 0],
       ['Was machen viele Senioren in Deutschland?', ['Sie bleiben nur zu Hause.', 'Sie reisen, machen Sport oder arbeiten ehrenamtlich.', 'Sie wohnen alle bei ihren Kindern.'], 1],
       ['Was macht Herr Lange mit Laila?', ['Er liest ihr Geschichten vor.', 'Er bringt ihr Schwimmen bei.', 'Er fährt mit ihr nach München.'], 0]],
  luecke: [['Karims Vater ist seit letztem Jahr in ___.', ['Rente']], ['Laila nennt Herrn Lange „Opa ___“.', ['Lange']], ['Herr Lange möchte seinen Kindern nicht zur ___ fallen.', ['Last']]],
  offen: [['Wie leben ältere Menschen in Ihrem Land?', 'In Ägypten wohnen ältere Menschen oft bei ihren Kindern oder in der Nähe. Die Familie kümmert sich um sie.'],
          ['Was würden Sie gern mit Ihren Großeltern machen?', 'Ich würde gern mit meinem Opa ans Meer fahren. Er würde mir dann Geschichten von früher erzählen.']]
},
{
  n: 29, kap: 12, t: 'Ein Abend im Konzert', ar: 'أمسية في حفل موسيقي', thema: 'Musik und Kunst', art: 'Blog', stimme: 'w',
  bild: { datei: 'a2-29.jpg', alt: 'Ein Orchester spielt in einem großen Konzertsaal', autor: 'Jubal69', lizenz: 'CC BY-SA 4.0', quelle: 'https://commons.wikimedia.org/wiki/File:Philharmonisches_Orchester_Altenburg_Gera.jpg' },
  text: [
    'Letzte Woche hat mich meine Kollegin Anna gefragt: „Hast du Lust auf ein Konzert? Ich habe eine Karte, die übrig ist.“ Ich war noch nie in einem klassischen Konzert. Deshalb habe ich sofort Ja gesagt.',
    'Das Konzert war im Kuppelsaal. Das ist ein runder Saal, der über 3000 Plätze hat. Alle Plätze waren besetzt. Viele Leute hatten schicke Kleidung an, aber einige kamen auch in Jeans. Anna hat gesagt: „Man kann anziehen, was man will.“',
    'Das Orchester, das an diesem Abend gespielt hat, kommt aus Hannover. Zuerst gab es ein kurzes Stück von Mozart, dann eine Sinfonie von Beethoven. Die Musik war wunderschön. Bei manchen Stellen hatte ich Gänsehaut.',
    'Aber dann ist mir etwas Peinliches passiert. Mitten in der Sinfonie wurde die Musik plötzlich still. Ich habe laut geklatscht – aber niemand hat mitgeklatscht! Alle haben mich angeschaut. Anna hat leise erklärt: „Bei einer Sinfonie klatscht man erst ganz am Ende. Die kurzen Pausen dazwischen gehören zur Musik.“ Ich war ganz rot im Gesicht.',
    'In der Pause haben wir etwas getrunken. Eine ältere Dame, die neben uns saß, hat mich angesprochen: „Machen Sie sich keine Sorgen. Das ist jedem schon einmal passiert!“ Wir haben uns lange unterhalten. Sie hat mir erzählt, dass sie seit fünfzig Jahren in Konzerte geht.',
    'Am Ende haben alle mehrere Minuten lang geklatscht, und jemand hat sogar „Bravo!“ gerufen. Diesmal habe ich auch mitgeklatscht – im richtigen Moment! Es war ein Abend, den ich nie vergessen werde.'
  ],
  woerter: [['Lust haben auf', 'عنده رغبة في'], ['übrig', 'زائد / متبقٍّ'], ['der Saal, Säle', 'القاعة'], ['besetzt', 'مشغول (مكان)'], ['schick', 'أنيق'], ['das Orchester, -', 'الأوركسترا'], ['das Stück, -e', 'المقطوعة'], ['die Sinfonie, -n', 'السيمفونية'], ['die Gänsehaut', 'القشعريرة'], ['peinlich', 'محرج'], ['klatschen', 'يصفّق'], ['sich unterhalten', 'يتحادث'], ['niemand / jemand / jeder', 'لا أحد / أحدٌ ما / كلّ واحد']],
  rf: [['Mona war schon oft in einem klassischen Konzert.', false], ['Im Kuppelsaal gibt es über 3000 Plätze.', true], ['Nach dem Ende der Sinfonie hat niemand geklatscht.', false], ['Eine ältere Dame hat mit Mona in der Pause gesprochen.', true]],
  mc: [['Was haben die Leute im Konzert getragen?', ['alle nur Jeans', 'schicke Kleidung, aber einige auch Jeans', 'alle einen Anzug'], 1],
       ['Warum war Mona rot im Gesicht?', ['Weil sie zu früh geklatscht hat.', 'Weil sie zu spät gekommen ist.', 'Weil es im Saal sehr warm war.'], 0],
       ['Seit wann geht die ältere Dame in Konzerte?', ['seit fünf Jahren', 'seit fünfzehn Jahren', 'seit fünfzig Jahren'], 2]],
  luecke: [['Anna hatte eine Karte, die ___ war.', ['übrig']], ['Bei manchen Stellen hatte Mona ___.', ['Gänsehaut']], ['Bei einer Sinfonie klatscht man erst ganz am ___.', ['Ende']]],
  offen: [['Welche Musik hören Sie gern?', 'Ich höre gern arabische Musik, zum Beispiel Umm Kulthum. Beim Autofahren höre ich auch Popmusik.'],
          ['Ist Ihnen schon einmal etwas Peinliches passiert? Was?', 'Ja, ich habe einmal bei der falschen Wohnung geklingelt, weil alle Türen gleich aussehen. Die Nachbarin hat zum Glück gelacht.']]
},
{
  n: 30, kap: 12, t: 'Das Maschseefest: Hannover feiert', ar: 'مهرجان بحيرة ماش: هانوفر تحتفل', thema: 'Festival und Musik', art: 'Blog', stimme: 'w2',
  bild: { datei: 'a2-30.jpg', alt: 'Der Maschsee am Abend mit bunten Lichtern und dem Neuen Rathaus', autor: 'Kriki', lizenz: 'CC BY 3.0', quelle: 'https://commons.wikimedia.org/wiki/File:Maschseefest_HDR.jpg' },
  text: [
    'Jedes Jahr im Sommer feiert Hannover ein großes Fest: das Maschseefest. Es dauert fast drei Wochen und findet rund um den Maschsee statt, einen See, der mitten in der Stadt liegt. Das Fest gibt es schon seit vielen Jahren. Jedes Jahr kommen Hunderttausende Besucher, und der Eintritt ist frei.',
    'Am Ufer stehen Bühnen, und jeden Abend spielen dort Bands. Für jeden Geschmack ist etwas dabei: Rock, Pop, Jazz und Weltmusik. Wenn man Hunger hat, findet man Essen aus vielen Ländern: Bratwurst, Pizza, Falafel, Crêpes und vieles mehr.',
    'Letzten Samstag waren wir mit Freunden auf dem Fest. Yusuf, der in der Nähe wohnt, hat uns am Eingang getroffen. Wir sind langsam am Wasser entlanggegangen. Laila hat ein Eis bekommen, das fast so groß war wie ihr Kopf. Es gab auch ein Programm für Kinder mit Musik und Zaubertricks. Laila wollte gar nicht mehr nach Hause.',
    'Am Abend ist der See besonders schön. Überall leuchten bunte Lichter, und hinter den Bäumen sieht man das Neue Rathaus. Wir haben uns auf eine Bank gesetzt und einer Band zugehört, die arabische und deutsche Lieder gemischt hat. Viele Leute haben getanzt: junge und alte, Deutsche und Menschen aus aller Welt.',
    'Karim hat gesagt: „Vor einem Jahr kannten wir hier niemanden. Heute sind wir mit Freunden auf einem Fest, das ganz Hannover feiert.“ Ich habe gelächelt und gedacht: Jetzt ist Hannover wirklich unser Zuhause.',
    'Unser Tipp: Kommen Sie am besten mit dem Fahrrad oder mit der Stadtbahn. In der Nähe vom See findet man fast keine Parkplätze. Und nehmen Sie eine Jacke mit, denn auch im Sommer kann es am Abend am Wasser kühl werden.'
  ],
  woerter: [['das Fest, -e', 'المهرجان / الاحتفال'], ['stattfinden', 'يُقام'], ['rund um', 'حول'], ['der Eintritt', 'الدخول (رسوم الدخول)'], ['das Ufer, -', 'الشاطئ / الضفّة'], ['die Bühne, -n', 'المسرح (المنصّة)'], ['der Geschmack', 'الذوق'], ['entlanggehen', 'يمشي على طول'], ['der Zaubertrick, -s', 'خدعة سحرية'], ['leuchten', 'يضيء'], ['zuhören', 'يستمع إلى'], ['mischen', 'يمزج'], ['niemand (niemanden)', 'لا أحد'], ['kühl', 'بارد قليلًا']],
  rf: [['Das Maschseefest dauert fast drei Wochen.', true], ['Für das Fest muss man Eintritt bezahlen.', false], ['Yusuf hat die Familie am Eingang getroffen.', true], ['In der Nähe vom See gibt es viele Parkplätze.', false]],
  mc: [['Wo liegt der Maschsee?', ['weit weg von der Stadt', 'mitten in der Stadt', 'am Meer'], 1],
       ['Was für Lieder hat die Band gespielt?', ['nur deutsche Lieder', 'arabische und deutsche Lieder', 'nur Rockmusik'], 1],
       ['Wie kommt man am besten zum Fest?', ['mit dem Auto', 'mit dem Fahrrad oder mit der Stadtbahn', 'mit dem Taxi'], 1]],
  luecke: [['Laila hat ein Eis bekommen, das fast so groß war wie ihr ___.', ['Kopf']], ['Am Abend leuchten überall bunte ___.', ['Lichter']], ['Vor einem Jahr kannte die Familie in Hannover ___.', ['niemanden']]],
  offen: [['Welches Fest in Ihrer Stadt gefällt Ihnen am besten? Warum?', 'Mir gefällt das Zuckerfest am besten, weil die ganze Familie zusammen ist und die Straßen bunt sind.'],
          ['Was nehmen Sie mit, wenn Sie auf ein Fest gehen?', 'Ich nehme mein Handy, etwas Geld und eine Flasche Wasser mit. Am Abend nehme ich auch eine Jacke mit.']]
}
];
