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
}
];
