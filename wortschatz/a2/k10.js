/* Wortschatztrainer – Netzwerk neu A2, Kapitel 10 „Zusammen leben“
   Quellen: Übungsbuch Lernwortschatz S. 136–137 + Kursbuch „kurz und klar“ S. 125.
   Schwerpunkt Sprechen: 5 Rollenspiele (gespraeche), 15 Sprechkarten (fragen), Dialoge.
   Buchfehler korrigiert: „auskennen (sich), er kennt aus“ → er kennt sich aus.
   t: n = Nomen, v = Verb, x = Wort, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe (nie Ablenker füreinander) */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['a2-10'] = {
  kurs: 'a2', k: 10, titel: 'Zusammen leben', quelle: 'Lernwortschatz (ÜB S. 136–137) · kurz und klar (KB S. 125)',
  gruppen: [
    { de: 'Wohnformen', ar: 'أشكال السكن' },
    { de: 'Maße angeben', ar: 'ذكر المقاسات' },
    { de: 'Nachbarn', ar: 'الجيران' },
    { de: 'ein Fest vorbereiten', ar: 'التحضير لحفلة' },
    { de: 'Zimmer tauschen', ar: 'تبادل الغرف' },
    { de: 'Tiere', ar: 'الحيوانات' },
    { de: 'Redemittel: bitten, sich beschweren, sich entschuldigen', ar: 'تعبيرات: الطلب والشكوى والاعتذار' },
    { de: 'andere wichtige Wörter und Wendungen', ar: 'كلمات وعبارات مهمة أخرى' }
  ],
  w: [
    // 0 Wohnformen
    { g: 0, t: 'n', de: 'das Zuhause', f: 'nur Singular', ar: 'البيت (الموطن)', s: 'Deutschland ist jetzt mein neues {Zuhause}.', sa: 'ألمانيا الآن موطني الجديد.' },
    { g: 0, t: 'n', de: 'der Bauernhof', pl: 'die Bauernhöfe', ar: 'المزرعة', s: 'Auf dem {Bauernhof} gibt es Kühe, Schafe und Hühner.', sa: 'في المزرعة توجد أبقار وخراف ودجاج.' },
    { g: 0, t: 'n', de: 'die Ferienwohnung', pl: 'die Ferienwohnungen', ar: 'شقّة العطلات', s: 'Im Urlaub mieten wir eine {Ferienwohnung} am Meer.', sa: 'في الإجازة نستأجر شقّة عطلات على البحر.' },
    { g: 0, t: 'n', de: 'der Bauer', pl: 'die Bauern', f: 'die Bäuerin, die Bäuerinnen', ar: 'الفلّاح', s: 'Der {Bauer} steht jeden Morgen um fünf Uhr auf und arbeitet auf dem Feld.', sa: 'الفلّاح يستيقظ كل صباح الساعة الخامسة ويعمل في الحقل.' },
    { g: 0, t: 'x', de: 'mitten', f: 'mitten in + D.', ar: 'في وسط', s: 'Das Haus liegt {mitten} in der Natur.', sa: 'البيت يقع في وسط الطبيعة.' },
    { g: 0, t: 'n', de: 'der Stadtrand', pl: 'die Stadtränder', ar: 'أطراف المدينة', s: 'Wir wohnen am {Stadtrand}. Dort ist es ruhig und grün.', sa: 'نسكن في أطراف المدينة. هناك المكان هادئ وأخضر.' },
    { g: 0, t: 'x', de: 'außerhalb', f: 'außerhalb von + D.', ar: 'خارج', s: 'Wir wohnen sechs Kilometer {außerhalb} vom Dorf.', sa: 'نسكن على بُعد ستة كيلومترات خارج القرية.' },
    { g: 0, t: 'n', de: 'das Hausboot', pl: 'die Hausboote', ar: 'العوّامة (بيت عائم)', s: 'In Kairo gibt es noch alte {Hausboote} auf dem Nil.', sa: 'في القاهرة ما زالت توجد عوّامات قديمة على النيل.' },
    { g: 0, t: 'n', de: 'das Ufer', pl: 'die Ufer', ar: 'الضفّة (الشاطئ)', s: 'Am {Ufer} vom Nil sitzen abends viele Familien.', sa: 'على ضفّة النيل تجلس عائلات كثيرة في المساء.' },
    { g: 0, t: 'v', de: 'schaukeln', f: 'hat geschaukelt', ar: 'يتأرجح', s: 'Bei Wind {schaukelt} das Boot auf dem Wasser.', sa: 'مع الرياح يتأرجح القارب على الماء.', konj: { ich: 'schaukle', du: 'schaukelst', er: 'schaukelt', Sie: 'schaukeln' } },
    { g: 0, t: 'x', de: 'nass', ar: 'مبلّل', s: 'Ich habe keinen Regenschirm. Jetzt bin ich ganz {nass}.', sa: 'ليست معي مظلّة. الآن أنا مبلّل تمامًا.' },
    { g: 0, t: 'v', de: 'sich spiegeln', f: 'hat sich gespiegelt', ar: 'ينعكس', s: 'Die Wolken {spiegeln} sich im Wasser.', sa: 'السحب تنعكس في الماء.', konj: { ich: 'spiegle', du: 'spiegelst', er: 'spiegelt', Sie: 'spiegeln' } },
    { g: 0, t: 'x', de: 'einfach', ar: 'بسيط', s: 'Auf dem Hausboot gibt es kein Internet. Das Leben ist sehr {einfach}.', sa: 'في العوّامة لا يوجد إنترنت. الحياة بسيطة جدًّا.' },
    { g: 0, t: 'n', de: 'der Luxus', f: 'nur Singular', ar: 'الرفاهية', s: 'Ein Pool im Garten ist für uns {Luxus}.', sa: 'حمّام سباحة في الحديقة رفاهية بالنسبة لنا.' },
    { g: 0, t: 'n', de: 'das Gartenhaus', pl: 'die Gartenhäuser', ar: 'بيت الحديقة', s: 'Die Fahrräder stehen im {Gartenhaus}.', sa: 'الدرّاجات موجودة في بيت الحديقة.' },
    { g: 0, t: 'n', de: 'der Altbau', pl: 'die Altbauten', ar: 'المبنى القديم', s: 'Wir wohnen in einem {Altbau} von 1910 mit hohen Decken.', sa: 'نسكن في مبنى قديم من عام 1910 بأسقف عالية.' },
    { g: 0, t: 'n', de: 'das Stockwerk', pl: 'die Stockwerke', ar: 'الطابق', s: 'Das Haus hat fünf {Stockwerke}, aber keinen Aufzug.', sa: 'البيت فيه خمسة طوابق، لكن بدون مصعد.' },
    { g: 0, t: 'n', de: 'der Keller', pl: 'die Keller', ar: 'القبو', s: 'Die alten Sachen stehen unten im {Keller}.', sa: 'الأشياء القديمة موجودة في القبو بالأسفل.' },
    { g: 0, t: 'n', de: 'das Dach', pl: 'die Dächer', ar: 'السطح', s: 'In Kairo schlafen manche Leute im Sommer auf dem {Dach}.', sa: 'في القاهرة ينام بعض الناس في الصيف على السطح.' },
    { g: 0, t: 'n', de: 'der Boden', pl: 'die Böden', ar: 'الأرضية', s: 'Das Baby sitzt auf dem {Boden} und spielt.', sa: 'الرضيع يجلس على الأرضية ويلعب.' },

    // 1 Maße angeben
    { g: 1, t: 'n', de: 'die Länge', pl: 'die Längen', ar: 'الطول', s: 'Das Zimmer hat eine {Länge} von fünf Metern und eine Breite von vier Metern.', sa: 'الغرفة طولها خمسة أمتار وعرضها أربعة أمتار.' },
    { g: 1, t: 'n', de: 'die Breite', pl: 'die Breiten', ar: 'العرض', s: 'Das Bett ist zwei Meter lang. Die {Breite} ist 1,40 Meter.', sa: 'السرير طوله متران. العرض 1,40 متر.' },
    { g: 1, t: 'n', de: 'die Höhe', pl: 'die Höhen', ar: 'الارتفاع', s: 'Die Cheops-Pyramide hat eine {Höhe} von 139 Metern.', sa: 'هرم خوفو ارتفاعه 139 مترًا.' },
    { g: 1, t: 'n', de: 'die Fläche', pl: 'die Flächen', ar: 'المساحة', s: 'Die Wohnung hat eine {Fläche} von 80 Quadratmetern.', sa: 'الشقّة مساحتها 80 مترًا مربّعًا.' },
    { g: 1, t: 'n', de: 'der Quadratmeter', pl: 'die Quadratmeter', f: 'qm, m²', ar: 'المتر المربّع', s: 'Die Miete kostet zwölf Euro pro {Quadratmeter}.', sa: 'الإيجار يكلّف اثني عشر يورو للمتر المربّع.' },

    // 2 Nachbarn
    { g: 2, t: 'x', de: 'nebenan', ar: 'في المجاور', s: 'In der Wohnung {nebenan} wohnt eine nette Familie aus Syrien.', sa: 'في الشقّة المجاورة تسكن عائلة لطيفة من سوريا.' },
    { g: 2, t: 'v', de: 'gießen', f: 'er gießt, hat gegossen', ar: 'يسقي', s: 'Kannst du im Urlaub meine Blumen {gießen}?', sa: 'هل يمكنك أن تسقي زهوري في الإجازة؟', konj: { ich: 'gieße', du: 'gießt', er: 'gießt', Sie: 'gießen' } },
    { g: 2, t: 'n', de: 'der Blumentopf', pl: 'die Blumentöpfe', ar: 'أصيص الزهور', s: 'Auf dem Balkon stehen zehn {Blumentöpfe}.', sa: 'في الشرفة توجد عشرة أصص زهور.' },
    { g: 2, t: 'n', de: 'der Briefkasten', pl: 'die Briefkästen', ar: 'صندوق البريد', s: 'Kannst du bitte jeden Tag in meinen {Briefkasten} schauen?', sa: 'هل يمكنك من فضلك أن تنظر كل يوم في صندوق بريدي؟' },
    { g: 2, t: 'n', de: 'das Päckchen', pl: 'die Päckchen', ar: 'الطرد الصغير', s: 'Der Postbote hat ein {Päckchen} für Sie bei mir abgegeben.', sa: 'ساعي البريد ترك عندي طردًا صغيرًا لك.' },
    { g: 2, t: 'v', de: 'auspacken', f: 'aus|packen, hat ausgepackt', ar: 'يفكّ (يفتح الطرد)', s: 'Die Kinder {packen} die Geschenke {aus}.', sa: 'الأطفال يفتحون الهدايا.' },
    { g: 2, t: 'n', de: 'der Lärm', f: 'nur Singular', ar: 'الضجيج', s: 'Ich kann nicht schlafen. Der {Lärm} von der Straße ist zu laut.', sa: 'لا أستطيع النوم. ضجيج الشارع عالٍ جدًّا.' },
    { g: 2, t: 'v', de: 'stinken', f: 'er stinkt, hat gestunken', ar: 'تفوح منه رائحة كريهة', s: 'Der Müll {stinkt}. Bring ihn bitte runter!', sa: 'القمامة رائحتها كريهة. أنزلها من فضلك!', konj: { ich: 'stinke', du: 'stinkst', er: 'stinkt', Sie: 'stinken' } },
    { g: 2, t: 'w', de: 'Verzeihung, bitte!', ar: 'عفوًا من فضلك!', s: 'Verzeihung, {bitte}! Ich habe Ihren Blumentopf kaputt gemacht.', sa: 'عفوًا من فضلك! كسرت أصيص زهورك.' },
    { g: 2, t: 'v', de: 'vorkommen', f: 'vor|kommen, er kommt vor, ist vorgekommen', ar: 'يحدث (يتكرّر)', s: 'Entschuldigung, das {kommt} nicht mehr {vor}.', sa: 'آسف، هذا لن يتكرّر.' },

    // 3 ein Fest vorbereiten
    { g: 3, t: 'n', de: 'das Sommerfest', pl: 'die Sommerfeste', ar: 'حفلة الصيف', s: 'Im Juli feiern alle Nachbarn zusammen ein {Sommerfest} im Hof.', sa: 'في يوليو يحتفل كل الجيران معًا بحفلة صيف في الفناء.' },
    { g: 3, t: 'n', de: 'die Torte', pl: 'die Torten', ar: 'التورتة', s: 'Zum Geburtstag backe ich eine {Torte} mit Schokolade.', sa: 'لعيد الميلاد أخبز تورتة بالشوكولاتة.' },
    { g: 3, t: 'n', de: 'der Wein', pl: 'die Weine', ar: 'النبيذ', s: 'Ich trinke keinen {Wein}, nur Saft.', sa: 'لا أشرب النبيذ، فقط العصير.' },
    { g: 3, t: 'n', de: 'das Poster', pl: 'die Poster', ar: 'الملصق', s: 'An der Wand hängt ein {Poster} von Salah.', sa: 'على الحائط ملصق لصلاح.' },
    { g: 3, t: 'n', de: 'der Lampion', pl: 'die Lampions', ar: 'الفانوس الورقيّ', s: 'Er hängt bunte {Lampions} in den Baum.', sa: 'يعلّق فوانيس ورقية ملوّنة في الشجرة.' },
    { g: 3, t: 'n', de: 'die Kerze', pl: 'die Kerzen', ar: 'الشمعة', s: 'Auf der Geburtstagstorte sind zehn {Kerzen}.', sa: 'على تورتة عيد الميلاد عشر شموع.' },
    { g: 3, t: 'n', de: 'das Spielzeug', pl: 'die Spielzeuge', ar: 'اللعبة', s: 'Räum bitte dein {Spielzeug} auf, es liegt überall!', sa: 'رتّب ألعابك من فضلك، إنّها في كل مكان!' },
    { g: 3, t: 'n', de: 'der Roller', pl: 'die Roller', f: 'mit dem Roller fahren', ar: 'السكوتر', s: 'Mein Sohn fährt mit dem {Roller} zur Schule.', sa: 'ابني يذهب إلى المدرسة بالسكوتر.' },
    { g: 3, t: 'n', de: 'das Kissen', pl: 'die Kissen', ar: 'الوسادة', s: 'Leg bitte ein {Kissen} auf den Stuhl, dann sitzt man bequemer.', sa: 'ضع من فضلك وسادة على الكرسيّ، فيجلس المرء بشكل أكثر راحة.' },
    { g: 3, t: 'v', de: 'legen', f: 'legen + A. (Wohin?), hat gelegt', ar: 'يضع (أفقيًّا)', s: 'Ich {lege} das Kissen auf den Stuhl.', sa: 'أضع الوسادة على الكرسيّ.', konj: { ich: 'lege', du: 'legst', er: 'legt', Sie: 'legen' } },
    { g: 3, t: 'v', de: 'hängen', f: 'Wohin? hängen, hat gehängt · Wo? hängen, hat gehangen', ar: 'يعلّق / معلَّق', s: 'Das Poster {hängt} am Gartenhaus.', sa: 'الملصق معلّق على بيت الحديقة.', konj: { ich: 'hänge', du: 'hängst', er: 'hängt', Sie: 'hängen' } },
    { g: 3, t: 'v', de: 'stellen', f: 'stellen + A. (Wohin?), hat gestellt', ar: 'يضع (واقفًا)', s: 'Wir {stellen} die Fahrräder in die Garage.', sa: 'نضع الدرّاجات في المرآب.', konj: { ich: 'stelle', du: 'stellst', er: 'stellt', Sie: 'stellen' } },

    // 4 Zimmer tauschen
    { g: 4, t: 'n', de: 'die Mieterin', pl: 'die Mieterinnen', ar: 'المستأجرة', s: 'Die neue {Mieterin} zieht am Montag ein.', sa: 'المستأجرة الجديدة تنتقل يوم الاثنين.' },
    { g: 4, t: 'n', de: 'der Mitbewohner', pl: 'die Mitbewohner', ar: 'الشريك في السكن', s: 'Mein {Mitbewohner} kocht jeden Abend für uns alle.', sa: 'شريكي في السكن يطبخ لنا جميعًا كل مساء.' },
    { g: 4, t: 'x', de: 'möbliert', ar: 'مفروش', s: 'Das Zimmer ist {möbliert}: Bett, Schrank und Tisch sind schon da.', sa: 'الغرفة مفروشة: السرير والدولاب والطاولة موجودة بالفعل.' },
    { g: 4, t: 'n', de: 'die Nebenkosten', pl: 'die Nebenkosten', f: 'nur Plural', ar: 'التكاليف الإضافية (مياه وكهرباء…)', s: 'Die Miete ist 400 Euro, die {Nebenkosten} sind 80 Euro.', sa: 'الإيجار 400 يورو، والتكاليف الإضافية 80 يورو.' },
    { g: 4, t: 'v', de: 'einziehen', f: 'ein|ziehen, er zieht ein, ist eingezogen', ar: 'ينتقل إلى (مسكن)', s: 'Wann {ziehst} du in die neue Wohnung {ein}?', sa: 'متى تنتقل إلى الشقّة الجديدة؟' },
    { g: 4, t: 'x', de: 'gespannt', ar: 'متشوّق', s: 'Morgen bekomme ich das Ergebnis. Ich bin schon {gespannt}!', sa: 'غدًا أحصل على النتيجة. أنا متشوّق بالفعل!' },
    { g: 4, t: 'v', de: 'sich auskennen', f: 'aus|kennen, er kennt sich aus, hat sich ausgekannt', ar: 'يعرف المكان جيدًا', s: 'Ich wohne seit zehn Jahren hier. Ich {kenne} mich gut {aus}.', sa: 'أسكن هنا منذ عشر سنوات. أعرف المكان جيدًا.' },
    { g: 4, t: 'v', de: 'sich verirren', f: 'hat sich verirrt', ar: 'يضلّ الطريق', s: 'Im Wald habe ich mich {verirrt}. Ich habe den Weg nicht gefunden.', sa: 'في الغابة ضللت الطريق. لم أجد الطريق.', konj: { ich: 'verirre', du: 'verirrst', er: 'verirrt', Sie: 'verirren' } },
    { g: 4, t: 'v', de: 'kündigen', f: 'hat gekündigt', ar: 'يُنهي العقد (يستقيل)', s: 'Wir ziehen um. Deshalb {kündigen} wir die Wohnung.', sa: 'سننتقل. لذلك نُنهي عقد الشقّة.', konj: { ich: 'kündige', du: 'kündigst', er: 'kündigt', Sie: 'kündigen' } },

    // 5 Tiere
    { g: 5, t: 'n', de: 'das Haustier', pl: 'die Haustiere', ar: 'الحيوان الأليف', s: 'Hast du ein {Haustier}? – Ja, eine Katze.', sa: 'هل عندك حيوان أليف؟ – نعم، قطّة.' },
    { g: 5, t: 'n', de: 'die Katze', pl: 'die Katzen', ar: 'القطّة', s: 'Die {Katze} trinkt Milch und schläft den ganzen Tag.', sa: 'القطّة تشرب الحليب وتنام طوال اليوم.' },
    { g: 5, t: 'n', de: 'das Kätzchen', pl: 'die Kätzchen', ar: 'القطّة الصغيرة', s: 'So ein süßes kleines {Kätzchen}!', sa: 'يا لها من قطّة صغيرة حلوة!' },
    { g: 5, t: 'v', de: 'bellen', f: 'hat gebellt', ar: 'ينبح', s: 'Der Hund {bellt} laut, wenn jemand klingelt.', sa: 'الكلب ينبح بصوت عالٍ عندما يرنّ أحد الجرس.', konj: { ich: 'belle', du: 'bellst', er: 'bellt', Sie: 'bellen' } },
    { g: 5, t: 'n', de: 'der Vogel', pl: 'die Vögel', ar: 'الطائر', s: 'Am Morgen singt ein {Vogel} vor meinem Fenster.', sa: 'في الصباح يغنّي طائر أمام نافذتي.' },
    { g: 5, t: 'n', de: 'die Ratte', pl: 'die Ratten', ar: 'الجرذ', s: 'Im Keller haben wir eine große {Ratte} gesehen. Igitt!', sa: 'في القبو رأينا جرذًا كبيرًا. يع!' },
    { g: 5, t: 'n', de: 'die Maus', pl: 'die Mäuse', ar: 'الفأر', s: 'Die Katze fängt eine kleine {Maus}.', sa: 'القطّة تصطاد فأرًا صغيرًا.' },
    { g: 5, t: 'n', de: 'der Hase', pl: 'die Hasen', ar: 'الأرنب', s: 'Der {Hase} hat lange Ohren und isst gern Karotten.', sa: 'الأرنب له أذنان طويلتان ويحبّ أكل الجزر.' },
    { g: 5, t: 'n', de: 'die Kuh', pl: 'die Kühe', ar: 'البقرة', s: 'Die {Kuh} gibt uns Milch.', sa: 'البقرة تعطينا الحليب.' },
    { g: 5, t: 'n', de: 'das Schaf', pl: 'die Schafe', ar: 'الخروف', s: 'Zum Opferfest kaufen viele Familien in Ägypten ein {Schaf}.', sa: 'في عيد الأضحى تشتري عائلات كثيرة في مصر خروفًا.' },
    { g: 5, t: 'n', de: 'das Schwein', pl: 'die Schweine', ar: 'الخنزير', s: 'Muslime essen kein Fleisch vom {Schwein}.', sa: 'المسلمون لا يأكلون لحم الخنزير.' },
    { g: 5, t: 'n', de: 'der Bär', pl: 'die Bären', ar: 'الدبّ', s: 'Der {Bär} ist groß und stark und isst gern Honig.', sa: 'الدبّ كبير وقويّ ويحبّ أكل العسل.' },
    { g: 5, t: 'n', de: 'die Besitzerin', pl: 'die Besitzerinnen', ar: 'المالكة (صاحبة الحيوان)', s: 'Die {Besitzerin} sucht ihren Hund überall.', sa: 'صاحبة الكلب تبحث عنه في كل مكان.' },
    { g: 5, t: 'n', de: 'das Futter', f: 'nur Singular', ar: 'طعام الحيوانات (العلف)', s: 'Ich kaufe {Futter} für die Katze im Supermarkt.', sa: 'أشتري طعام القطّة من السوبرماركت.' },
    { g: 5, t: 'v', de: 'füttern', f: 'hat gefüttert', ar: 'يُطعم (حيوانًا)', s: 'Kannst du im Urlaub meine Katze {füttern}?', sa: 'هل يمكنك أن تُطعم قطّتي في الإجازة؟', konj: { ich: 'füttere', du: 'fütterst', er: 'füttert', Sie: 'füttern' } },
    { g: 5, t: 'x', de: 'dick', ar: 'سمين', s: 'Viele Haustiere sind zu {dick}, weil sie zu viel fressen.', sa: 'حيوانات أليفة كثيرة سمينة جدًّا، لأنّها تأكل كثيرًا.' },
    { g: 5, t: 'x', de: 'dünn', ar: 'نحيف', s: 'Der Hund hat lange nichts gegessen. Er war sehr {dünn}.', sa: 'الكلب لم يأكل شيئًا منذ مدّة طويلة. كان نحيفًا جدًّا.' },
    { g: 5, t: 'n', de: 'der Tierarzt', pl: 'die Tierärzte', f: 'die Tierärztin, die Tierärztinnen', ar: 'الطبيب البيطريّ', s: 'Die Katze ist krank. Wir gehen zum {Tierarzt}.', sa: 'القطّة مريضة. نذهب إلى الطبيب البيطريّ.' },
    { g: 5, t: 'x', de: 'modisch', ar: 'عصريّ (على الموضة)', s: 'Der Hund trägt einen {modischen} Mantel.', sa: 'الكلب يرتدي معطفًا على الموضة.' },
    { g: 5, t: 'x', de: 'besorgt', ar: 'قلق', s: 'Der Hund war zwei Tage weg. Die Besitzer waren sehr {besorgt}.', sa: 'الكلب غاب يومين. أصحابه كانوا قلقين جدًّا.' },
    { g: 5, t: 'x', de: 'blitzschnell', ar: 'بسرعة البرق', s: 'Die Katze ist {blitzschnell} auf den Baum geklettert.', sa: 'القطّة تسلّقت الشجرة بسرعة البرق.' },
    { g: 5, t: 'v', de: 'hergeben', f: 'her|geben, er gibt her, hat hergegeben', ar: 'يتخلّى عن (يعطي)', s: 'Ich liebe meinen Hund. Ich {gebe} ihn nie {her}.', sa: 'أحبّ كلبي. لن أتخلّى عنه أبدًا.' },
    { g: 5, t: 'v', de: 'weglaufen', f: 'weg|laufen, er läuft weg, ist weggelaufen', ar: 'يهرب', s: 'Die Tür war offen und der Hund ist {weggelaufen}.', sa: 'الباب كان مفتوحًا والكلب هرب.' },
    { g: 5, t: 'v', de: 'zurücklaufen', f: 'zurück|laufen, er läuft zurück, ist zurückgelaufen', ar: 'يعود جريًا', s: 'Nach drei Tagen ist die Katze nach Hause {zurückgelaufen}.', sa: 'بعد ثلاثة أيام عادت القطّة إلى البيت.' },

    // 6 Redemittel (KB „kurz und klar“)
    { g: 6, t: 'w', de: 'Könnten Sie mir einen Gefallen tun?', sg: 'bitte', ar: 'هل يمكنك أن تسدي لي معروفًا؟' },
    { g: 6, t: 'w', de: 'Ich wollte Sie fragen, ob Sie meine Blumen gießen können.', sg: 'bitte', ar: 'أردت أن أسألك هل يمكنك أن تسقي زهوري.' },
    { g: 6, t: 'w', de: 'Natürlich, das mache ich gern.', sg: 'ja', ar: 'طبعًا، أفعل ذلك بكل سرور.' },
    { g: 6, t: 'w', de: 'Schade, das geht leider nicht.', ar: 'خسارة، هذا غير ممكن للأسف.' },
    { g: 6, t: 'w', de: 'Es stört mich, wenn Sie nachts laut Musik hören.', sg: 'beschw', ar: 'يزعجني أن تسمع موسيقى عالية في الليل.' },
    { g: 6, t: 'w', de: 'Sie können doch nicht den Müll vor die Tür stellen!', sg: 'beschw', ar: 'لا يمكنك أن تضع القمامة أمام الباب!' },
    { g: 6, t: 'w', de: 'Das tut mir leid.', sg: 'entsch', ar: 'أنا آسف لذلك.' },
    { g: 6, t: 'w', de: 'Das kommt nicht mehr vor.', sg: 'entsch', ar: 'هذا لن يتكرّر.' },
    { g: 6, t: 'w', de: 'Mich hat überrascht, dass so viele Leute allein wohnen.', sg: 'info', ar: 'فاجأني أنّ أناسًا كثيرين يسكنون وحدهم.' },
    { g: 6, t: 'w', de: 'Das ist bei uns ganz anders.', sg: 'info', ar: 'هذا مختلف تمامًا عندنا.' },

    // 7 andere wichtige Wörter und Wendungen
    { g: 7, t: 'n', de: 'die Zulassung', pl: 'die Zulassungen', ar: 'القبول (الترخيص)', s: 'Ich habe die {Zulassung} zum Studium bekommen!', sa: 'حصلت على القبول للدراسة!' },
    { g: 7, t: 'x', de: 'per', ar: 'عن طريق (بواسطة)', s: 'Schicken Sie mir die Unterlagen bitte {per} Mail.', sa: 'أرسل لي المستندات من فضلك عن طريق البريد الإلكترونيّ.' },
    { g: 7, t: 'x', de: 'intensiv', ar: 'مكثّف', s: 'Ich mache einen {intensiven} Deutschkurs: fünf Stunden jeden Tag.', sa: 'أحضر دورة ألمانية مكثّفة: خمس ساعات كل يوم.' },
    { g: 7, t: 'x', de: 'schmutzig', ar: 'متّسخ', s: 'Nach dem Fußballspiel sind meine Schuhe ganz {schmutzig}.', sa: 'بعد مباراة كرة القدم حذائي متّسخ تمامًا.' },
    { g: 7, t: 'x', de: 'nämlich', ar: 'إذ (لأنّ)', s: 'Ich komme heute nicht. Ich bin {nämlich} krank.', sa: 'لن آتي اليوم. إذ إنّي مريض.' },
    { g: 7, t: 'w', de: 'nie mehr', ar: 'لن … أبدًا بعد الآن', s: 'Das mache ich nie {mehr}! Versprochen!', sa: 'لن أفعل ذلك أبدًا بعد الآن! أعدك!' },
    { g: 7, t: 'w', de: 'zum Teil', ar: 'جزئيًّا', s: 'Die Möbel sind zum {Teil} neu, zum Teil alt.', sa: 'الأثاث جديد جزئيًّا وقديم جزئيًّا.' },
    { g: 7, t: 'x', de: 'zumindest', ar: 'على الأقلّ', s: 'Die Wohnung ist klein, aber {zumindest} ist sie billig.', sa: 'الشقّة صغيرة، لكنّها على الأقلّ رخيصة.' },
    { g: 7, t: 'x', de: 'als', f: 'Nebensatz: einmal in der Vergangenheit', ar: 'عندما (لمرّة واحدة في الماضي)', s: '{Als} ich ein Kind war, haben wir in Alexandria gewohnt.', sa: 'عندما كنت طفلًا سكنّا في الإسكندرية.' },
    { g: 7, t: 'x', de: 'wenn', f: 'Nebensatz: immer wenn / Präsens', ar: 'عندما (كلّما)', s: 'Immer {wenn} ich traurig war, habe ich Musik gehört.', sa: 'كلّما كنت حزينًا سمعت الموسيقى.' },
    { g: 7, t: 'n', de: 'die Vergangenheit', f: 'nur Singular', ar: 'الماضي', s: 'Das ist {Vergangenheit}. Jetzt beginnt ein neues Leben.', sa: 'هذا ماضٍ. الآن تبدأ حياة جديدة.' },
    { g: 7, t: 'n', de: 'der Stil', pl: 'die Stile', ar: 'الأسلوب (الطراز)', s: 'Die Wohnung ist im orientalischen {Stil} eingerichtet.', sa: 'الشقّة مفروشة على الطراز الشرقيّ.' },
    { g: 7, t: 'v', de: 'verbessern', f: 'hat verbessert', ar: 'يحسّن', s: 'Ich möchte mein Deutsch {verbessern}.', sa: 'أريد أن أحسّن لغتي الألمانية.', konj: { ich: 'verbessere', du: 'verbesserst', er: 'verbessert', Sie: 'verbessern' } },
    { g: 7, t: 'n', de: 'die Veränderung', pl: 'die Veränderungen', ar: 'التغيير', s: 'Der Umzug nach Deutschland war eine große {Veränderung} für die Familie.', sa: 'الانتقال إلى ألمانيا كان تغييرًا كبيرًا للعائلة.' }
  ],

  /* Redemittel „kurz und klar“ (KB S. 125): Situation → passende Reaktion. k = Thema (Reaktionen mit anderem k sind falsch) */
  dialog: [
    { k: 'bitte', q: 'Könnten Sie mir einen Gefallen tun?', qa: 'هل يمكنك أن تسدي لي معروفًا؟', r: 'Ja, gerne. Was kann ich für Sie tun?', ra: 'نعم، بكل سرور. ماذا يمكنني أن أفعل لك؟' },
    { k: 'bitte', q: 'Könnten Sie im Urlaub meine Blumen gießen?', qa: 'هل يمكنك أن تسقي زهوري في الإجازة؟', r: 'Natürlich, das mache ich gern.', ra: 'طبعًا، أفعل ذلك بكل سرور.' },
    { k: 'bitte', q: 'Ich hätte eine Bitte: Könnten Sie mein Päckchen annehmen?', qa: 'عندي طلب: هل يمكنك أن تستلم طردي؟', r: 'Kein Problem! Ich bin den ganzen Tag zu Hause.', ra: 'لا مشكلة! أنا في البيت طوال اليوم.' },
    { k: 'bitte', q: 'Ich wollte Sie fragen, ob Sie am Samstag beim Umzug helfen können.', qa: 'أردت أن أسألك هل يمكنك أن تساعد في الانتقال يوم السبت.', r: 'Schade, das geht leider nicht. Am Samstag arbeite ich.', ra: 'خسارة، هذا غير ممكن للأسف. يوم السبت أعمل.' },
    { k: 'beschw', q: 'Entschuldigung, könnten Sie bitte die Musik leiser machen?', qa: 'عفوًا، هل يمكنك من فضلك أن تخفض صوت الموسيقى؟', r: 'Oh, das tut mir leid. Ich mache sie sofort leiser.', ra: 'أوه، أنا آسف. سأخفضها فورًا.' },
    { k: 'beschw', q: 'Ihr Hund bellt die ganze Nacht. Das geht wirklich nicht.', qa: 'كلبك ينبح طوال الليل. هذا غير مقبول حقًّا.', r: 'Entschuldigung. Das kommt nicht mehr vor.', ra: 'آسف. هذا لن يتكرّر.' },
    { k: 'beschw', q: 'Sie können doch nicht den Müll vor die Tür stellen!', qa: 'لا يمكنك أن تضع القمامة أمام الباب!', r: 'Verzeihung. Ich bringe ihn sofort runter.', ra: 'عفوًا. سأنزلها فورًا.' },
    { k: 'beschw', q: 'Es stört mich, wenn Ihre Kinder im Treppenhaus Fußball spielen.', qa: 'يزعجني أن يلعب أطفالك كرة القدم في بيت الدرج.', r: 'Das tut mir leid. Ich spreche mit ihnen.', ra: 'أنا آسف لذلك. سأتحدّث معهم.' },
    { k: 'info', q: 'In Deutschland wohnen viele junge Leute in einer WG.', qa: 'في ألمانيا يسكن شباب كثيرون في سكن مشترك.', r: 'Das ist bei uns ganz anders. In Ägypten wohnen sie meistens bei den Eltern.', ra: 'هذا مختلف تمامًا عندنا. في مصر يسكنون غالبًا عند الوالدين.' },
    { k: 'info', q: 'Manche Menschen in Deutschland wohnen auf einem Hausboot.', qa: 'بعض الناس في ألمانيا يسكنون في عوّامة.', r: 'Ich finde interessant, dass man auf dem Wasser wohnen kann.', ra: 'أجد مثيرًا للاهتمام أنّ المرء يستطيع أن يسكن على الماء.' },
    { k: 'info', q: 'In Deutschland muss man oft bis 22 Uhr leise sein.', qa: 'في ألمانيا يجب غالبًا أن يكون المرء هادئًا ابتداءً من الساعة العاشرة مساءً.', r: 'Ich habe nicht gewusst, dass es dafür eine Regel gibt.', ra: 'لم أكن أعرف أنّ هناك قاعدة لذلك.' },
    { k: 'info', q: 'Fast die Hälfte der Deutschen lebt allein.', qa: 'تقريبًا نصف الألمان يعيشون وحدهم.', r: 'Mich hat überrascht, dass so viele Leute allein wohnen.', ra: 'فاجأني أنّ أناسًا كثيرين يسكنون وحدهم.' },
    { k: 'wo', q: 'Wo ist meine Brille?', qa: 'أين نظّارتي؟', r: 'Sie liegt auf dem Tisch.', ra: 'إنّها على الطاولة.' },
    { k: 'wo', q: 'Wohin soll ich das Kissen legen?', qa: 'أين أضع الوسادة؟', r: 'Leg es bitte auf den Stuhl.', ra: 'ضعها من فضلك على الكرسيّ.' },
    { k: 'wo', q: 'Wohin hängen wir die Lampions?', qa: 'أين نعلّق الفوانيس الورقية؟', r: 'In den Baum im Garten.', ra: 'في الشجرة في الحديقة.' },
    { k: 'wo', q: 'Wo steht der Müll?', qa: 'أين القمامة؟', r: 'Neben der Garage.', ra: 'بجانب المرآب.' },
    { k: 'als', q: 'Wann bist du nach Deutschland gekommen?', qa: 'متى جئت إلى ألمانيا؟', r: 'Als ich 25 Jahre alt war.', ra: 'عندما كان عمري 25 سنة.' },
    { k: 'als', q: 'Was hast du als Kind gemacht, wenn du traurig warst?', qa: 'ماذا كنت تفعل وأنت طفل عندما كنت حزينًا؟', r: 'Immer wenn ich traurig war, bin ich zu meiner Oma gegangen.', ra: 'كلّما كنت حزينًا ذهبت إلى جدّتي.' },
    { k: 'als', q: 'Wann hast du deine Frau kennengelernt?', qa: 'متى تعرّفت على زوجتك؟', r: 'Als ich an der Uni in Kairo studiert habe.', ra: 'عندما كنت أدرس في الجامعة في القاهرة.' }
  ],
  dialogThemen: {
    bitte: ['um einen Gefallen bitten – reagieren', 'طلب معروف – الردّ'],
    beschw: ['sich beschweren – sich entschuldigen', 'الشكوى – الاعتذار'],
    info: ['auf Informationen reagieren', 'الردّ على المعلومات'],
    wo: ['Wo? / Wohin? (Wechselpräpositionen)', 'أين؟ / إلى أين؟ (حروف الجرّ المتغيّرة)'],
    als: ['Nebensätze mit als und wenn', 'الجمل الفرعية مع als و wenn']
  },

  /* Rollenspiele: Sie spielen B. d = zwei Sätze, die an dieser Stelle NICHT passen */
  gespraeche: [
    {
      titel: 'Die Nachbarin um einen Gefallen bitten', titelAr: 'طلب معروف من الجارة', a: 'Frau Becker', b: 'Sie',
      sit: 'Sie fliegen für zwei Wochen nach Ägypten. Sie klingeln bei Ihrer Nachbarin Frau Becker und bitten sie um Hilfe.', sitAr: 'ستسافر لمدّة أسبوعين إلى مصر. ترنّ جرس جارتك السيدة بيكر وتطلب منها المساعدة.',
      zeilen: [
        { p: 'a', de: 'Oh, hallo! Schön, Sie zu sehen. Kommen Sie doch rein!', ar: 'أوه، مرحبًا! يسعدني أن أراك. تفضّل بالدخول!' },
        { p: 'b', de: 'Danke, Frau Becker. Könnten Sie mir einen Gefallen tun?', ar: 'شكرًا يا سيدة بيكر. هل يمكنك أن تسدي لي معروفًا؟', d: ['Danke. Ihr Hund bellt die ganze Nacht.', 'Danke. Die Kuh gibt uns Milch.'] },
        { p: 'a', de: 'Ja, gerne. Was kann ich für Sie tun?', ar: 'نعم، بكل سرور. ماذا يمكنني أن أفعل لك؟' },
        { p: 'b', de: 'Ich fliege morgen für zwei Wochen nach Ägypten. Könnten Sie meine Blumen gießen?', ar: 'سأسافر غدًا لمدّة أسبوعين إلى مصر. هل يمكنك أن تسقي زهوري؟', d: ['Ich fliege morgen. Sie können doch nicht den Müll vor die Tür stellen!', 'Ich habe die Zulassung zum Studium bekommen.'] },
        { p: 'a', de: 'Natürlich, das mache ich gern. Wie oft brauchen die Blumen Wasser?', ar: 'طبعًا، أفعل ذلك بكل سرور. كم مرّة تحتاج الزهور إلى الماء؟' },
        { p: 'b', de: 'Zweimal pro Woche reicht. Die Blumentöpfe stehen auf dem Balkon.', ar: 'مرّتين في الأسبوع تكفي. أصص الزهور موجودة في الشرفة.', d: ['Zweimal pro Woche. Der Bär isst gern Honig.', 'Das ist bei uns ganz anders.'] },
        { p: 'a', de: 'Gut. Soll ich auch in Ihren Briefkasten schauen?', ar: 'جيد. هل أنظر أيضًا في صندوق بريدك؟' },
        { p: 'b', de: 'Ja, das wäre super. Ich erwarte nämlich ein Päckchen.', ar: 'نعم، سيكون ذلك رائعًا. إذ أنتظر طردًا صغيرًا.', d: ['Ja. Das Zimmer hat eine Länge von fünf Metern.', 'Nein, ich habe mich im Wald verirrt.'] },
        { p: 'a', de: 'Kein Problem. Dann brauche ich aber Ihren Schlüssel.', ar: 'لا مشكلة. لكن إذن أحتاج إلى مفتاحك.' },
        { p: 'b', de: 'Hier ist er. Vielen Dank! Ich bringe Ihnen etwas Schönes aus Kairo mit.', ar: 'ها هو. شكرًا جزيلًا! سأحضر لك شيئًا جميلًا من القاهرة.', d: ['Hier ist er. Das kommt nicht mehr vor.', 'Hier ist er. Der Müll stinkt.'] }
      ]
    },
    {
      titel: 'Ärger im Haus', titelAr: 'مشكلة في العمارة', a: 'Herr Kraus', b: 'Sie',
      sit: 'Es ist 23 Uhr. In der Wohnung nebenan ist eine laute Party. Sie können nicht schlafen und klingeln bei Herrn Kraus.', sitAr: 'الساعة الحادية عشرة ليلًا. في الشقّة المجاورة حفلة صاخبة. لا تستطيع النوم وترنّ جرس السيد كراوس.',
      zeilen: [
        { p: 'a', de: 'Ja, bitte? Ach, Sie sind es!', ar: 'نعم؟ آه، إنّه أنت!' },
        { p: 'b', de: 'Guten Abend, Herr Kraus. Entschuldigung, könnten Sie bitte die Musik leiser machen?', ar: 'مساء الخير يا سيد كراوس. عفوًا، هل يمكنك من فضلك أن تخفض صوت الموسيقى؟', d: ['Guten Abend. Könnten Sie meine Katze füttern?', 'Guten Abend. Ich bin schon gespannt!'] },
        { p: 'a', de: 'Ist die Musik so laut? Wir feiern nämlich meinen Geburtstag.', ar: 'هل الموسيقى عالية جدًّا؟ إذ نحتفل بعيد ميلادي.' },
        { p: 'b', de: 'Herzlichen Glückwunsch! Aber es ist schon 23 Uhr und ich muss morgen um fünf aufstehen.', ar: 'كل عام وأنت بخير! لكنّ الساعة الحادية عشرة بالفعل ويجب أن أستيقظ غدًا الساعة الخامسة.', d: ['Herzlichen Glückwunsch! Die Fläche ist 80 Quadratmeter.', 'Herzlichen Glückwunsch! Der Hase hat lange Ohren.'] },
        { p: 'a', de: 'Oh, das tut mir leid. Das habe ich nicht gewusst.', ar: 'أوه، أنا آسف لذلك. لم أكن أعرف.' },
        { p: 'b', de: 'Kein Problem. Es stört mich nur, wenn es nach 22 Uhr so laut ist.', ar: 'لا مشكلة. يزعجني فقط أن يكون الصوت عاليًا هكذا بعد الساعة العاشرة.', d: ['Kein Problem. Ich gieße Ihre Blumen gern.', 'Kein Problem. Die Torte ist mit Schokolade.'] },
        { p: 'a', de: 'Verstehe. Ich mache die Musik sofort leiser. Und die Fenster mache ich auch zu.', ar: 'فهمت. سأخفض الموسيقى فورًا. وسأغلق النوافذ أيضًا.' },
        { p: 'b', de: 'Danke, das ist sehr nett von Ihnen.', ar: 'شكرًا، هذا لطف كبير منك.', d: ['Danke. Sie können doch nicht den Müll vor die Tür stellen!', 'Danke. Wo ist meine Brille?'] },
        { p: 'a', de: 'Entschuldigung noch einmal. Das kommt nicht mehr vor. Möchten Sie ein Stück Torte?', ar: 'آسف مرّة أخرى. هذا لن يتكرّر. هل تريد قطعة تورتة؟' },
        { p: 'b', de: 'Gern, vielen Dank! Und noch einen schönen Abend.', ar: 'بكل سرور، شكرًا جزيلًا! وأتمنّى لك أمسية جميلة.', d: ['Gern. Ich habe mich verirrt.', 'Gern. Das Schaf ist im Keller.'] }
      ]
    },
    {
      titel: 'Das Sommerfest vorbereiten', titelAr: 'التحضير لحفلة الصيف', a: 'Jana', b: 'Sie',
      sit: 'Alle Nachbarn feiern heute ein Sommerfest im Hof. Sie helfen Ihrer Nachbarin Jana bei der Vorbereitung.', sitAr: 'كل الجيران يحتفلون اليوم بحفلة صيف في الفناء. تساعد جارتك يانا في التحضير.',
      zeilen: [
        { p: 'a', de: 'Super, dass du hilfst! Hier sind die Lampions. Wohin hängen wir sie?', ar: 'رائع أنّك تساعد! هذه الفوانيس الورقية. أين نعلّقها؟' },
        { p: 'b', de: 'Wir hängen sie in den Baum. Dann sieht man sie am Abend gut.', ar: 'نعلّقها في الشجرة. فيراها الناس جيدًا في المساء.', d: ['Wir legen sie in den Briefkasten.', 'Als ich 25 Jahre alt war.'] },
        { p: 'a', de: 'Gute Idee. Und wohin stellen wir den Tisch mit dem Essen?', ar: 'فكرة جيدة. وأين نضع طاولة الأكل؟' },
        { p: 'b', de: 'Neben das Gartenhaus. Da ist Schatten.', ar: 'بجانب بيت الحديقة. هناك ظلّ.', d: ['Neben dem Gartenhaus steht er schon seit 1910.', 'Ich habe nicht gewusst, dass es dafür eine Regel gibt.'] },
        { p: 'a', de: 'Frau Becker bringt eine Torte mit. Was bringst du mit?', ar: 'السيدة بيكر ستُحضر تورتة. ماذا ستُحضر أنت؟' },
        { p: 'b', de: 'Ich bringe ägyptisches Essen mit: Falafel und Baba Ganoush.', ar: 'سأُحضر أكلًا مصريًّا: طعمية وبابا غنوج.', d: ['Ich bringe eine Ratte aus dem Keller mit.', 'Ich bringe die Nebenkosten mit.'] },
        { p: 'a', de: 'Lecker! Die Kinder brauchen auch Platz zum Spielen. Wo liegt das Spielzeug?', ar: 'لذيذ! الأطفال يحتاجون أيضًا مكانًا للّعب. أين الألعاب؟' },
        { p: 'b', de: 'Es liegt in der Kiste unter der Treppe. Ich hole es.', ar: 'إنّها في الصندوق تحت الدرج. سأحضرها.', d: ['Es liegt mitten in der Höhe.', 'Es tut mir leid, das kommt nicht mehr vor.'] },
        { p: 'a', de: 'Danke! Und die Kissen? Die Stühle sind so hart.', ar: 'شكرًا! والوسائد؟ الكراسي صلبة جدًّا.' },
        { p: 'b', de: 'Ich lege auf jeden Stuhl ein Kissen. Dann sitzen alle bequem.', ar: 'سأضع على كل كرسيّ وسادة. فيجلس الجميع براحة.', d: ['Ich hänge die Kissen in den Keller.', 'Ich kündige die Wohnung.'] }
      ]
    },
    {
      titel: 'Ein WG-Zimmer besichtigen', titelAr: 'معاينة غرفة في سكن مشترك', a: 'Paul', b: 'Sie',
      sit: 'Sie suchen ein Zimmer. Paul wohnt in einer WG und zeigt Ihnen ein freies Zimmer.', sitAr: 'تبحث عن غرفة. باول يسكن في سكن مشترك ويُريك غرفة فارغة.',
      zeilen: [
        { p: 'a', de: 'Hallo! Komm rein. Das ist das freie Zimmer.', ar: 'مرحبًا! ادخل. هذه هي الغرفة الفارغة.' },
        { p: 'b', de: 'Oh, das ist schön hell. Wie groß ist das Zimmer?', ar: 'أوه، إنّها مضيئة وجميلة. ما مساحة الغرفة؟', d: ['Oh, der Hund ist weggelaufen.', 'Oh, das kommt nicht mehr vor.'] },
        { p: 'a', de: 'Es hat 16 Quadratmeter. Und es ist möbliert: Bett, Schrank und Schreibtisch sind schon da.', ar: 'مساحتها 16 مترًا مربّعًا. وهي مفروشة: السرير والدولاب والمكتب موجودة بالفعل.' },
        { p: 'b', de: 'Super! Wie hoch ist die Miete?', ar: 'رائع! كم الإيجار؟', d: ['Super! Wo ist meine Brille?', 'Super! Wohin hängen wir die Lampions?'] },
        { p: 'a', de: '350 Euro. Die Nebenkosten sind 60 Euro, Internet ist dabei.', ar: '350 يورو. التكاليف الإضافية 60 يورو، والإنترنت مشمول.' },
        { p: 'b', de: 'Das ist okay. Wer wohnt noch hier?', ar: 'هذا مقبول. من يسكن هنا أيضًا؟', d: ['Das ist okay. Mich hat überrascht, dass Schafe Milch geben.', 'Das ist okay. Der Bauer steht um fünf Uhr auf.'] },
        { p: 'a', de: 'Zwei Mitbewohner: Lea studiert Medizin und Tim arbeitet in einer Bank. Wir kochen oft zusammen.', ar: 'شريكان في السكن: ليا تدرس الطبّ وتيم يعمل في بنك. نطبخ معًا كثيرًا.' },
        { p: 'b', de: 'Das finde ich toll. Ich koche gern ägyptisch. Ab wann kann ich einziehen?', ar: 'أجد هذا رائعًا. أحبّ أن أطبخ أكلًا مصريًّا. من متى يمكنني أن أنتقل؟', d: ['Das finde ich toll. Ihr Hund bellt die ganze Nacht.', 'Das finde ich toll. Ich habe mich verirrt.'] },
        { p: 'a', de: 'Ab dem ersten März. Lea und Tim möchten dich aber auch noch kennenlernen.', ar: 'ابتداءً من أوّل مارس. لكنّ ليا وتيم يريدان أن يتعرّفا عليك أيضًا.' },
        { p: 'b', de: 'Gern! Ich bin schon gespannt. Wann passt es euch?', ar: 'بكل سرور! أنا متشوّق بالفعل. متى يناسبكم؟', d: ['Gern! Die Katze fängt eine Maus.', 'Gern! Es stört mich, wenn Sie laut Musik hören.'] }
      ]
    },
    {
      titel: 'Die Katze ist weg!', titelAr: 'القطّة اختفت!', a: 'Herr Yilmaz', b: 'Sie',
      sit: 'Ihre Katze ist seit gestern weg. Sie fragen Ihren Nachbarn Herrn Yilmaz, ob er sie gesehen hat.', sitAr: 'قطّتك مختفية منذ أمس. تسأل جارك السيد يلماز هل رآها.',
      zeilen: [
        { p: 'a', de: 'Guten Morgen! Sie sehen besorgt aus. Ist etwas passiert?', ar: 'صباح الخير! تبدو قلقًا. هل حدث شيء؟' },
        { p: 'b', de: 'Guten Morgen! Ja, meine Katze ist gestern weggelaufen. Haben Sie sie vielleicht gesehen?', ar: 'صباح الخير! نعم، قطّتي هربت أمس. هل رأيتها ربما؟', d: ['Guten Morgen! Könnten Sie bitte die Musik leiser machen?', 'Guten Morgen! Das Zimmer ist möbliert.'] },
        { p: 'a', de: 'Hm, wie sieht sie denn aus?', ar: 'همم، كيف تبدو؟' },
        { p: 'b', de: 'Sie ist klein und dünn und ganz schwarz. Nur die Füße sind weiß.', ar: 'إنّها صغيرة ونحيفة وسوداء تمامًا. فقط الأقدام بيضاء.', d: ['Sie ist im Keller und bellt laut.', 'Sie ist 16 Quadratmeter groß.'] },
        { p: 'a', de: 'Ich glaube, ich habe heute Morgen eine schwarze Katze im Gartenhaus gesehen.', ar: 'أعتقد أنّي رأيت صباح اليوم قطّة سوداء في بيت الحديقة.' },
        { p: 'b', de: 'Wirklich? Können wir zusammen nachsehen?', ar: 'حقًّا؟ هل يمكننا أن نتحقّق معًا؟', d: ['Wirklich? Ich gebe ihn nie her.', 'Wirklich? Das ist bei uns ganz anders.'] },
        { p: 'a', de: 'Natürlich. … Schauen Sie, da unter dem Tisch! Ist sie das?', ar: 'طبعًا. … انظر، هناك تحت الطاولة! هل هي هذه؟' },
        { p: 'b', de: 'Ja, das ist sie! Sie hat bestimmt Hunger. Ich hole sofort ihr Futter.', ar: 'نعم، إنّها هي! بالتأكيد جائعة. سأحضر طعامها فورًا.', d: ['Ja! Ich lege das Kissen auf den Stuhl.', 'Ja! Die Nebenkosten sind 60 Euro.'] },
        { p: 'a', de: 'Da bin ich aber froh! Passen Sie gut auf sie auf.', ar: 'أنا سعيد حقًّا! اعتنِ بها جيدًا.' },
        { p: 'b', de: 'Vielen Dank für Ihre Hilfe! Ich mache die Tür jetzt immer zu.', ar: 'شكرًا جزيلًا على مساعدتك! سأغلق الباب دائمًا الآن.', d: ['Vielen Dank! Ihr Hund bellt die ganze Nacht.', 'Vielen Dank! Wann kann ich einziehen?'] }
      ]
    }
  ],

  /* Sprechkarten (wie Goethe A2 Sprechen Teil 1): Stichwort → Frage → Musterantwort */
  fragen: [
    { stich: 'Wohnung?', q: 'Wie wohnst du?', qa: 'كيف تسكن؟', a: 'Ich wohne in einer Drei-Zimmer-Wohnung im dritten Stock.', aa: 'أسكن في شقّة من ثلاث غرف في الطابق الثالث.' },
    { stich: 'Stadt oder Land?', q: 'Wohnst du lieber in der Stadt oder auf dem Land?', qa: 'هل تفضّل السكن في المدينة أم في الريف؟', a: 'Lieber am Stadtrand. Da ist es ruhig, aber man ist schnell in der Stadt.', aa: 'أفضّل أطراف المدينة. هناك المكان هادئ، لكنّ المرء يصل إلى المدينة بسرعة.' },
    { stich: 'Traumhaus?', q: 'Wie sieht dein Traumhaus aus?', qa: 'كيف يبدو بيت أحلامك؟', a: 'Es hat einen großen Garten und liegt mitten in der Natur.', aa: 'فيه حديقة كبيرة ويقع في وسط الطبيعة.' },
    { stich: 'Wie groß?', q: 'Wie groß ist deine Wohnung?', qa: 'ما مساحة شقّتك؟', a: 'Sie hat ungefähr 75 Quadratmeter.', aa: 'مساحتها حوالي 75 مترًا مربّعًا.' },
    { stich: 'Nachbarn?', q: 'Kennst du deine Nachbarn?', qa: 'هل تعرف جيرانك؟', a: 'Ja, die Familie nebenan ist sehr nett. Wir helfen uns oft.', aa: 'نعم، العائلة المجاورة لطيفة جدًّا. نساعد بعضنا كثيرًا.' },
    { stich: 'Gefallen?', q: 'Hilfst du deinen Nachbarn manchmal?', qa: 'هل تساعد جيرانك أحيانًا؟', a: 'Ja, ich gieße ihre Blumen, wenn sie im Urlaub sind.', aa: 'نعم، أسقي زهورهم عندما يكونون في الإجازة.' },
    { stich: 'Ärger?', q: 'Was stört dich bei Nachbarn?', qa: 'ما الذي يزعجك عند الجيران؟', a: 'Es stört mich, wenn sie nachts laut Musik hören.', aa: 'يزعجني أن يسمعوا موسيقى عالية في الليل.' },
    { stich: 'WG?', q: 'Möchtest du in einer WG wohnen?', qa: 'هل تريد أن تسكن في سكن مشترك؟', a: 'Nein, ich wohne lieber allein oder mit meiner Familie.', aa: 'لا، أفضّل أن أسكن وحدي أو مع عائلتي.' },
    { stich: 'Haustier?', q: 'Hast du ein Haustier?', qa: 'هل عندك حيوان أليف؟', a: 'Ja, eine Katze. Ich füttere sie jeden Morgen.', aa: 'نعم، قطّة. أُطعمها كل صباح.' },
    { stich: 'Lieblingstier?', q: 'Was ist dein Lieblingstier?', qa: 'ما حيوانك المفضّل؟', a: 'Mein Lieblingstier ist der Hund, weil er treu ist.', aa: 'حيواني المفضّل الكلب، لأنّه وفيّ.' },
    { stich: 'Kindheit?', q: 'Wo hast du gewohnt, als du ein Kind warst?', qa: 'أين سكنت عندما كنت طفلًا؟', a: 'Als ich ein Kind war, haben wir in einem Dorf am Nil gewohnt.', aa: 'عندما كنت طفلًا سكنّا في قرية على النيل.' },
    { stich: 'Umzug?', q: 'Wann bist du das letzte Mal umgezogen?', qa: 'متى انتقلت آخر مرّة؟', a: 'Letztes Jahr. Wir sind in eine größere Wohnung eingezogen.', aa: 'العام الماضي. انتقلنا إلى شقّة أكبر.' },
    { stich: 'Fest?', q: 'Feierst du Feste mit deinen Nachbarn?', qa: 'هل تحتفل بالأعياد مع جيرانك؟', a: 'Ja, zum Zuckerfest bringe ich ihnen immer Kekse.', aa: 'نعم، في عيد الفطر أحضر لهم دائمًا كعكًا.' },
    { stich: 'In Ägypten?', q: 'Wie wohnen die Menschen in Ägypten?', qa: 'كيف يسكن الناس في مصر؟', a: 'Oft wohnen mehrere Generationen in einem Haus, jede Familie in einem Stockwerk.', aa: 'غالبًا تسكن عدّة أجيال في بيت واحد، كل عائلة في طابق.' },
    { stich: 'Überrascht?', q: 'Was hat dich beim Wohnen in Deutschland überrascht?', qa: 'ما الذي فاجأك في السكن في ألمانيا؟', a: 'Mich hat überrascht, dass man nach 22 Uhr leise sein muss.', aa: 'فاجأني أنّ المرء يجب أن يكون هادئًا بعد الساعة العاشرة مساءً.' }
  ],

  /* Situationen für die Kapitelprüfung: a = richtige Wendung (= Eintrag in w), d = 3 Ablenker, die in der Situation NICHT passen */
  sit: [
    { a: 'Könnten Sie mir einen Gefallen tun?', d: ['Das kommt nicht mehr vor.', 'Das ist bei uns ganz anders.', 'Das tut mir leid.'], s: 'Sie brauchen Hilfe von Ihrem Nachbarn. Wie fangen Sie höflich an?', sa: 'تحتاج إلى مساعدة من جارك. كيف تبدأ بأدب؟' },
    { a: 'Ich wollte Sie fragen, ob Sie meine Blumen gießen können.', d: ['Das kommt nicht mehr vor.', 'Es stört mich, wenn Sie nachts laut Musik hören.', 'Das ist bei uns ganz anders.'], s: 'Sie fahren in Urlaub. Ihre Pflanzen brauchen Wasser. Sie fragen die Nachbarin.', sa: 'ستسافر في إجازة. نباتاتك تحتاج إلى الماء. تسأل الجارة.' },
    { a: 'Natürlich, das mache ich gern.', d: ['Sie können doch nicht den Müll vor die Tür stellen!', 'Das kommt nicht mehr vor.', 'Es stört mich, wenn Sie nachts laut Musik hören.'], s: 'Ihre Nachbarin fragt, ob Sie ihr Päckchen annehmen können. Sie helfen gern.', sa: 'جارتك تسأل هل يمكنك أن تستلم طردها. تساعد بكل سرور.' },
    { a: 'Schade, das geht leider nicht.', d: ['Natürlich, das mache ich gern.', 'Das tut mir leid.', 'Mich hat überrascht, dass so viele Leute allein wohnen.'], s: 'Ein Freund fragt, ob Sie am Samstag beim Umzug helfen. Aber Sie arbeiten am Samstag.', sa: 'صديق يسأل هل تساعد في الانتقال يوم السبت. لكنّك تعمل يوم السبت.' },
    { a: 'Es stört mich, wenn Sie nachts laut Musik hören.', d: ['Natürlich, das mache ich gern.', 'Das kommt nicht mehr vor.', 'Könnten Sie mir einen Gefallen tun?'], s: 'Ihr Nachbar hört jede Nacht laute Musik. Sie sagen ihm, was Sie nicht gut finden.', sa: 'جارك يسمع كل ليلة موسيقى عالية. تقول له ما لا يعجبك.' },
    { a: 'Sie können doch nicht den Müll vor die Tür stellen!', d: ['Natürlich, das mache ich gern.', 'Das tut mir leid.', 'Mich hat überrascht, dass so viele Leute allein wohnen.'], s: 'Vor der Wohnungstür von Ihrem Nachbarn stehen drei Müllsäcke. Es stinkt. Sie beschweren sich.', sa: 'أمام باب شقّة جارك ثلاثة أكياس قمامة. الرائحة كريهة. تشتكي.' },
    { a: 'Das tut mir leid.', d: ['Sie können doch nicht den Müll vor die Tür stellen!', 'Es stört mich, wenn Sie nachts laut Musik hören.', 'Natürlich, das mache ich gern.'], s: 'Die Nachbarin sagt: „Ihre Kinder waren sehr laut.“ Sie entschuldigen sich.', sa: 'الجارة تقول: «أطفالك كانوا صاخبين جدًّا.» تعتذر.' },
    { a: 'Das kommt nicht mehr vor.', d: ['Könnten Sie mir einen Gefallen tun?', 'Es stört mich, wenn Sie nachts laut Musik hören.', 'Mich hat überrascht, dass so viele Leute allein wohnen.'], s: 'Sie haben Ihr Fahrrad im Treppenhaus stehen lassen. Der Hausmeister ist sauer. Sie versprechen etwas.', sa: 'تركت درّاجتك في بيت الدرج. البوّاب غاضب. تَعِد بشيء.' },
    { a: 'Mich hat überrascht, dass so viele Leute allein wohnen.', d: ['Das kommt nicht mehr vor.', 'Könnten Sie mir einen Gefallen tun?', 'Sie können doch nicht den Müll vor die Tür stellen!'], s: 'Im Kurs lesen Sie: „In Deutschland wohnen 40 % der Menschen allein.“ Das haben Sie nicht gedacht.', sa: 'في الدورة تقرأ: «في ألمانيا يعيش 40 % من الناس وحدهم.» لم تكن تتوقّع ذلك.' },
    { a: 'Das ist bei uns ganz anders.', d: ['Das kommt nicht mehr vor.', 'Natürlich, das mache ich gern.', 'Könnten Sie mir einen Gefallen tun?'], s: 'Die Lehrerin sagt: „In Deutschland ziehen junge Leute mit 18 von zu Hause aus.“ In Ägypten ist das nicht so.', sa: 'المعلّمة تقول: «في ألمانيا يخرج الشباب من بيت الأهل في سنّ 18.» في مصر ليس الأمر كذلك.' }
  ],

  /* Lückentexte für die Kapitelprüfung: (n:Lösung) im Text, bank = Auswahl für alle Lücken (jedes Wort passt nur an EINE Stelle) */
  texte: [
    {
      titel: 'Mein neues Zimmer', titelAr: 'غرفتي الجديدة',
      text: 'Seit März wohne ich in einer WG. Mein Zimmer hat 16 (1:Quadratmeter) und ist (2:möbliert), deshalb musste ich keine Möbel kaufen.\nDie Miete ist 350 Euro, dazu kommen 60 Euro (3:Nebenkosten).\nMeine zwei (4:Mitbewohner) sind sehr nett. Am Wochenende kochen wir zusammen.\nAm Anfang habe ich mich in der Stadt oft (5:verirrt), aber jetzt kenne ich mich gut aus.',
      bank: ['Bauer', 'möbliert', 'Mitbewohner', 'Nebenkosten', 'Quadratmeter', 'Schaf', 'verirrt']
    },
    {
      titel: 'Gute Nachbarn', titelAr: 'جيران طيّبون',
      text: 'Frau Becker wohnt in der Wohnung (1:nebenan). Wenn ich im Urlaub bin, (2:gießt) sie meine Blumen und schaut in meinen (3:Briefkasten).\nSie hat eine Katze. Ich (4:füttere) sie, wenn Frau Becker weg ist.\nEinmal war mein Sohn sehr laut. Ich habe gesagt: „Das tut mir leid, das kommt nicht mehr (5:vor).“\nIm Sommer feiern wir zusammen ein (6:Sommerfest) im Hof.',
      bank: ['Briefkasten', 'füttere', 'gießt', 'Luxus', 'nebenan', 'Sommerfest', 'Stockwerk', 'vor']
    }
  ]
};
