/* Wortschatztrainer – Netzwerk neu A1, Kapitel 12 „Ab in den Urlaub!“
   Quellen: Übungsbuch Lernwortschatz S. 160–161 + Kursbuch „kurz und klar“ S. 145.
   Zusätzlich aus dem Kapitel: zuerst, dann, danach, später, man, seit, ab, vor, nach, Redemittel „Weg beschreiben“, „Postkarte schreiben“, „Wetter beschreiben“, im Hotel.
   t: n = Nomen, v = Verb, x = Wort, z = Zahl, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe (nie Ablenker füreinander) */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['a1-12'] = {
  kurs: 'a1', k: 12, titel: 'Ab in den Urlaub!', quelle: 'Lernwortschatz (ÜB S. 160–161) · kurz und klar (KB S. 145)',
  gruppen: [
    { de: 'Urlaub', ar: 'الإجازة' },
    { de: 'Koffer packen', ar: 'تجهيز الحقيبة' },
    { de: 'im Hotel', ar: 'في الفندق' },
    { de: 'unterwegs', ar: 'في الطريق' },
    { de: 'Wetter', ar: 'الطقس' },
    { de: 'Himmelsrichtungen', ar: 'الاتّجاهات' },
    { de: 'Reihenfolge und Zeitangaben', ar: 'الترتيب وتعبيرات الزمن' },
    { de: 'Redemittel: Reise und Postkarte', ar: 'تعبيرات: السفر والبطاقة البريدية' },
    { de: 'andere wichtige Wörter und Wendungen', ar: 'كلمات وعبارات مهمة أخرى' }
  ],
  w: [
    // 0 Urlaub
    { g: 0, t: 'n', de: 'der Badeurlaub', pl: 'die Badeurlaube', sg: 'urlaub', ar: 'إجازة السباحة (على الشاطئ)', s: 'Wir machen {Badeurlaub} am Meer.', sa: 'نقضي إجازة سباحة على البحر.' },
    { g: 0, t: 'n', de: 'der Campingurlaub', pl: 'die Campingurlaube', sg: 'urlaub', ar: 'إجازة التخييم', s: 'Wir schlafen im Zelt. Das ist {Campingurlaub}.', sa: 'ننام في خيمة. هذه إجازة تخييم.' },
    { g: 0, t: 'n', de: 'der Stadturlaub', pl: 'die Stadturlaube', sg: 'urlaub', ar: 'إجازة في المدينة', s: 'In Berlin machen wir {Stadturlaub} und besuchen Museen.', sa: 'في برلين نقضي إجازة في المدينة ونزور المتاحف.' },
    { g: 0, t: 'n', de: 'der Berg', pl: 'die Berge', ar: 'الجبل', s: 'Die Zugspitze ist ein hoher {Berg}.', sa: 'تسوغشبيتسه جبل عالٍ.' },
    { g: 0, t: 'n', de: 'die Insel', pl: 'die Inseln', ar: 'الجزيرة', s: 'Mallorca ist eine {Insel} im Meer.', sa: 'مايوركا جزيرة في البحر.' },
    { g: 0, t: 'n', de: 'die Sehenswürdigkeit', pl: 'die Sehenswürdigkeiten', ar: 'المَعلَم السياحيّ', s: 'Das Brandenburger Tor ist eine {Sehenswürdigkeit} in Berlin.', sa: 'بوابة براندنبورغ مَعلَم سياحيّ في برلين.' },
    { g: 0, t: 'n', de: 'die Stadtführung', pl: 'die Stadtführungen', ar: 'الجولة الإرشادية في المدينة', s: 'Wir machen eine {Stadtführung} durch die Altstadt.', sa: 'نقوم بجولة إرشادية في المدينة القديمة.' },
    { g: 0, t: 'n', de: 'der Strand', pl: 'die Strände', ar: 'الشاطئ', s: 'Wir spielen am {Strand} Volleyball.', sa: 'نلعب الكرة الطائرة على الشاطئ.' },
    { g: 0, t: 'n', de: 'der Zoo', pl: 'die Zoos', ar: 'حديقة الحيوان', s: 'Im {Zoo} sehen wir Elefanten.', sa: 'في حديقة الحيوان نرى أفيالًا.' },
    { g: 0, t: 'n', de: 'die Postkarte', pl: 'die Postkarten', ar: 'البطاقة البريدية', s: 'Ich schreibe eine {Postkarte} aus dem Urlaub.', sa: 'أكتب بطاقة بريدية من الإجازة.' },

    // 1 Koffer packen
    { g: 1, t: 'w', de: 'Koffer packen', ar: 'يجهّز الحقيبة', s: 'Morgen fliegen wir. Heute {packe} ich meinen Koffer.', sa: 'غدًا نسافر. اليوم أجهّز حقيبتي.' },
    { g: 1, t: 'v', de: 'einpacken', f: 'ein|packen, hat eingepackt', ar: 'يضع في الحقيبة', s: 'Ich {packe} die Sonnenbrille {ein}.', sa: 'أضع النظارة الشمسية في الحقيبة.' },
    { g: 1, t: 'n', de: 'das Gepäck', ar: 'الأمتعة', s: 'Mein {Gepäck} ist schwer: zwei Koffer und eine Tasche.', sa: 'أمتعتي ثقيلة: حقيبتان وشنطة.' },
    { g: 1, t: 'n', de: 'die Reisetasche', pl: 'die Reisetaschen', ar: 'حقيبة السفر (الشنطة)', s: 'Ich nehme eine {Reisetasche} mit, keinen Koffer.', sa: 'آخذ معي شنطة سفر، لا حقيبة.' },
    { g: 1, t: 'n', de: 'der Badeanzug', pl: 'die Badeanzüge', sg: 'baden', ar: 'لباس السباحة (للنساء)', s: 'Zum Schwimmen trägt sie einen {Badeanzug}.', sa: 'للسباحة ترتدي لباس سباحة.' },
    { g: 1, t: 'n', de: 'die Badehose', pl: 'die Badehosen', sg: 'baden', ar: 'شورت السباحة (للرجال)', s: 'Zum Schwimmen trägt er eine {Badehose}.', sa: 'للسباحة يرتدي شورت سباحة.' },
    { g: 1, t: 'n', de: 'der Bikini', pl: 'die Bikinis', sg: 'baden', ar: 'البيكيني', s: 'Am Strand trägt sie einen {Bikini}.', sa: 'على الشاطئ ترتدي بيكيني.' },
    { g: 1, t: 'n', de: 'die Regenjacke', pl: 'die Regenjacken', sg: 'regen', ar: 'جاكيت المطر', s: 'Es regnet. Ich ziehe die {Regenjacke} an.', sa: 'إنّها تمطر. ألبس جاكيت المطر.' },
    { g: 1, t: 'n', de: 'der Regenschirm', pl: 'die Regenschirme', sg: 'regen', ar: 'المظلّة (الشمسية)', s: 'Es regnet. Nimm den {Regenschirm} mit!', sa: 'إنّها تمطر. خذ المظلّة معك!' },
    { g: 1, t: 'n', de: 'der Reiseführer', pl: 'die Reiseführer', ar: 'دليل السفر (الكتاب)', s: 'Im {Reiseführer} stehen viele Tipps für die Stadt.', sa: 'في دليل السفر نصائح كثيرة عن المدينة.' },
    { g: 1, t: 'n', de: 'die Seife', pl: 'die Seifen', ar: 'الصابون', s: 'Ich wasche die Hände mit {Seife}.', sa: 'أغسل يديّ بالصابون.' },
    { g: 1, t: 'n', de: 'die Sonnenbrille', pl: 'die Sonnenbrillen', ar: 'النظارة الشمسية', s: 'Die Sonne ist sehr hell. Ich trage eine {Sonnenbrille}.', sa: 'الشمس ساطعة جدًّا. أرتدي نظارة شمسية.' },
    { g: 1, t: 'n', de: 'die Sonnencreme', pl: 'die Sonnencremes', ar: 'كريم الشمس', s: 'Am Strand brauche ich {Sonnencreme} für die Haut.', sa: 'على الشاطئ أحتاج كريم الشمس للبشرة.' },
    { g: 1, t: 'n', de: 'das Geschirr', ar: 'الأواني (الصحون والأكواب)', s: 'Teller und Tassen sind {Geschirr}.', sa: 'الصحون والأكواب أوانٍ.' },
    { g: 1, t: 'n', de: 'der Schlafsack', pl: 'die Schlafsäcke', ar: 'كيس النوم', s: 'Im Zelt schlafe ich im {Schlafsack}.', sa: 'في الخيمة أنام في كيس النوم.' },
    { g: 1, t: 'n', de: 'das Zelt', pl: 'die Zelte', ar: 'الخيمة', s: 'Beim Camping schlafen wir in einem {Zelt}.', sa: 'في التخييم ننام في خيمة.' },

    // 2 im Hotel
    { g: 2, t: 'n', de: 'die Anmeldung', pl: 'die Anmeldungen', ar: 'التسجيل (استمارة التسجيل)', s: 'Bitte füllen Sie die {Anmeldung} aus.', sa: 'من فضلك املأ استمارة التسجيل.' },
    { g: 2, t: 'n', de: 'der Ausweis', pl: 'die Ausweise', sg: 'ausweis', ar: 'بطاقة الهوية', s: 'Zeigen Sie bitte Ihren {Ausweis}.', sa: 'من فضلك أظهر بطاقة هويتك.' },
    { g: 2, t: 'n', de: 'die Papiere', f: 'nur Plural', sg: 'ausweis', ar: 'الأوراق (الوثائق)', s: 'Haben Sie Ihre {Papiere} dabei?', sa: 'هل أوراقك معك؟' },
    { g: 2, t: 'n', de: 'der Pass', pl: 'die Pässe', sg: 'ausweis', ar: 'جواز السفر', s: 'Für die Reise nach Ägypten brauche ich einen {Pass}.', sa: 'للسفر إلى مصر أحتاج جواز سفر.' },
    { g: 2, t: 'n', de: 'das Doppelzimmer', pl: 'die Doppelzimmer', ar: 'الغرفة المزدوجة', s: 'Ein {Doppelzimmer} ist für zwei Personen.', sa: 'الغرفة المزدوجة لشخصين.' },
    { g: 2, t: 'n', de: 'das Einzelzimmer', pl: 'die Einzelzimmer', ar: 'الغرفة المفردة', s: 'Ein {Einzelzimmer} ist für eine Person.', sa: 'الغرفة المفردة لشخص واحد.' },
    { g: 2, t: 'v', de: 'reservieren', f: 'hat reserviert', ar: 'يحجز', s: 'Wir {reservieren} ein Zimmer für drei Nächte.', sa: 'نحجز غرفة لثلاث ليالٍ.', konj: { ich: 'reserviere', du: 'reservierst', er: 'reserviert', Sie: 'reservieren' } },
    { g: 2, t: 'n', de: 'die Rezeption', pl: 'die Rezeptionen', ar: 'الاستقبال (في الفندق)', s: 'Den Schlüssel bekommen Sie an der {Rezeption}.', sa: 'تحصل على المفتاح من الاستقبال.' },
    { g: 2, t: 'n', de: 'die Jugendherberge', pl: 'die Jugendherbergen', ar: 'بيت الشباب', s: 'Junge Leute übernachten oft in der {Jugendherberge}.', sa: 'الشباب يبيتون غالبًا في بيت الشباب.' },
    { g: 2, t: 'n', de: 'die Pension', pl: 'die Pensionen', ar: 'النُّزُل (فندق صغير)', s: 'Eine {Pension} ist kleiner als ein Hotel.', sa: 'النُّزُل أصغر من الفندق.' },
    { g: 2, t: 'n', de: 'die Karte', pl: 'die Karten', ar: 'البطاقة (الكارت)', s: 'Ich zahle nicht bar, ich zahle mit {Karte}.', sa: 'لا أدفع نقدًا، أدفع بالبطاقة.' },
    { g: 2, t: 'v', de: 'übernachten', f: 'hat übernachtet', ar: 'يبيت (يقضي الليلة)', s: 'Wir {übernachten} in einem Hotel.', sa: 'نبيت في فندق.', konj: { ich: 'übernachte', du: 'übernachtest', er: 'übernachtet', Sie: 'übernachten' } },

    // 3 unterwegs
    { g: 3, t: 'n', de: 'die Reise', pl: 'die Reisen', ar: 'الرحلة (السفر)', s: 'Wir machen eine {Reise} nach Italien.', sa: 'نقوم برحلة إلى إيطاليا.' },
    { g: 3, t: 'n', de: 'der Flug', pl: 'die Flüge', ar: 'الرحلة الجوية', s: 'Der {Flug} hat eine Stunde Verspätung.', sa: 'الرحلة الجوية متأخّرة ساعة.' },
    { g: 3, t: 'n', de: 'der Flughafen', pl: 'die Flughäfen', ar: 'المطار', s: 'Das Flugzeug landet am {Flughafen}.', sa: 'الطائرة تهبط في المطار.' },
    { g: 3, t: 'n', de: 'der Bahnsteig', pl: 'die Bahnsteige', sg: 'gleis', ar: 'الرصيف (في المحطّة)', s: 'Ich warte auf dem {Bahnsteig} auf den Zug.', sa: 'أنتظر القطار على الرصيف.' },
    { g: 3, t: 'n', de: 'das Gleis', pl: 'die Gleise', sg: 'gleis', ar: 'السكّة (رقم الرصيف)', s: 'Der Zug fährt von {Gleis} 5 ab.', sa: 'القطار يغادر من الرصيف رقم 5.' },
    { g: 3, t: 'n', de: 'die Haltestelle', pl: 'die Haltestellen', ar: 'المحطّة (موقف الحافلة)', s: 'Ich warte an der {Haltestelle} auf den Bus.', sa: 'أنتظر الحافلة في الموقف.' },
    { g: 3, t: 'v', de: 'einsteigen', f: 'ein|steigen, ist eingestiegen', ar: 'يركب (وسيلة مواصلات)', s: 'Bitte {steigen} Sie hier {ein}.', sa: 'من فضلك اركب هنا.' },
    { g: 3, t: 'v', de: 'umsteigen', f: 'um|steigen, ist umgestiegen', ar: 'يغيّر (المواصلة)', s: 'Am Marktplatz {steigen} Sie {um}.', sa: 'عند ساحة السوق تغيّر المواصلة.' },
    { g: 3, t: 'v', de: 'aussteigen', f: 'aus|steigen, ist ausgestiegen', ar: 'ينزل (من وسيلة مواصلات)', s: 'An der nächsten Haltestelle {steigen} wir {aus}.', sa: 'في المحطّة القادمة ننزل.' },
    { g: 3, t: 'v', de: 'abfahren', f: 'ab|fahren, ist abgefahren', ar: 'يغادر (ينطلق)', s: 'Der Zug {fährt} um 8 Uhr {ab}.', sa: 'القطار يغادر الساعة 8.' },
    { g: 3, t: 'v', de: 'zurückfahren', f: 'zurück|fahren, ist zurückgefahren', ar: 'يعود (بالمواصلات)', s: 'Am Sonntag {fahren} wir nach Hause {zurück}.', sa: 'يوم الأحد نعود إلى البيت.' },
    { g: 3, t: 'v', de: 'verpassen', f: 'hat verpasst', ar: 'يفوته (القطار مثلًا)', s: 'Ich habe den Bus {verpasst}.', sa: 'فاتتني الحافلة.', konj: { ich: 'verpasse', du: 'verpasst', er: 'verpasst', Sie: 'verpassen' } },
    { g: 3, t: 'n', de: 'die Abfahrt', pl: 'die Abfahrten', sg: 'fahrt', ar: 'موعد المغادرة', s: 'Die {Abfahrt} vom Zug ist um 8 Uhr in Hamburg.', sa: 'مغادرة القطار الساعة 8 من هامبورغ.' },
    { g: 3, t: 'n', de: 'die Ankunft', pl: 'die Ankünfte', sg: 'fahrt', ar: 'موعد الوصول', s: 'Die {Ankunft} in Berlin ist um 12 Uhr.', sa: 'الوصول إلى برلين الساعة 12.' },
    { g: 3, t: 'n', de: 'die Nummer', pl: 'die Nummern', ar: 'الرقم', s: 'Sie nehmen den Bus {Nummer} 5.', sa: 'تأخذ الحافلة رقم 5.' },
    { g: 3, t: 'v', de: 'benutzen', f: 'hat benutzt', ar: 'يستخدم', s: 'Man kann auch die U-Bahn {benutzen}.', sa: 'يمكن أيضًا استخدام المترو.', konj: { ich: 'benutze', du: 'benutzt', er: 'benutzt', Sie: 'benutzen' } },
    { g: 3, t: 'x', de: 'alle', ar: 'كلّ (كلّ 10 دقائق)', s: 'Die S-Bahn fährt {alle} 10 Minuten.', sa: 'القطار يمرّ كلّ 10 دقائق.' },
    { g: 3, t: 'n', de: 'der Ausgang', pl: 'die Ausgänge', ar: 'المخرج', s: 'Wo ist der {Ausgang}? Ich möchte raus.', sa: 'أين المخرج؟ أريد أن أخرج.' },
    { g: 3, t: 'n', de: 'der Platz', pl: 'die Plätze', ar: 'الميدان (الساحة)', s: 'Wir treffen uns auf dem {Platz} vor dem Rathaus.', sa: 'نلتقي في الساحة أمام مبنى البلدية.' },
    { g: 3, t: 'n', de: 'die Ecke', pl: 'die Ecken', ar: 'الناصية (الركن)', s: 'Das Café ist gleich hier an der {Ecke}.', sa: 'المقهى هنا على الناصية.' },
    { g: 3, t: 'v', de: 'liegen', f: 'er liegt, hat gelegen', ar: 'يقع', s: 'Wo {liegt} Zürich?', sa: 'أين تقع زيورخ؟', konj: { ich: 'liege', du: 'liegst', er: 'liegt', Sie: 'liegen' } },
    { g: 3, t: 'x', de: 'außerhalb', ar: 'خارج (المدينة)', s: 'Das Hotel liegt etwas {außerhalb}.', sa: 'الفندق يقع خارج المدينة قليلًا.' },
    { g: 3, t: 'x', de: 'etwas', ar: 'قليلًا / شيئًا ما', s: 'Heute ist es {etwas} kalt.', sa: 'اليوم الجوّ بارد قليلًا.' },
    { g: 3, t: 'x', de: 'gegenüber', ar: 'مقابل', s: 'Die Bank ist {gegenüber} vom Bahnhof.', sa: 'البنك مقابل المحطّة.' },

    // 4 Wetter
    { g: 4, t: 'n', de: 'die Sonne', ar: 'الشمس', s: 'Im Sommer liegen wir gern in der {Sonne}.', sa: 'في الصيف نحبّ الاستلقاء في الشمس.' },
    { g: 4, t: 'x', de: 'sonnig', ar: 'مشمس', s: 'Die Sonne scheint. Es ist {sonnig}.', sa: 'الشمس مشرقة. الجوّ مشمس.' },
    { g: 4, t: 'v', de: 'scheinen', f: 'er scheint, hat geschienen', ar: 'تُشرق (الشمس)', s: 'Heute {scheint} die Sonne.', sa: 'اليوم الشمس مشرقة.', konj: { ich: 'scheine', du: 'scheinst', er: 'scheint', Sie: 'scheinen' } },
    { g: 4, t: 'n', de: 'die Hitze', ar: 'الحرّ الشديد', s: 'Bei 40 Grad ist die {Hitze} groß.', sa: 'في 40 درجة يكون الحرّ شديدًا.' },
    { g: 4, t: 'n', de: 'die Wolke', pl: 'die Wolken', ar: 'السحابة', s: 'Der Himmel ist blau, ohne eine {Wolke}.', sa: 'السماء زرقاء، بدون أيّ سحابة.' },
    { g: 4, t: 'x', de: 'bewölkt', ar: 'غائم', s: 'Am Himmel sind viele Wolken. Es ist {bewölkt}.', sa: 'في السماء سحب كثيرة. الجوّ غائم.' },
    { g: 4, t: 'n', de: 'der Regen', ar: 'المطر', s: 'Im {Regen} brauche ich einen Schirm.', sa: 'في المطر أحتاج مظلّة.' },
    { g: 4, t: 'v', de: 'regnen', f: 'es regnet, es hat geregnet', ar: 'تمطر', s: 'Es {regnet}. Nimm einen Schirm mit!', sa: 'إنّها تمطر. خذ مظلّة معك!' },
    { g: 4, t: 'n', de: 'der Schnee', ar: 'الثلج', s: 'Im Winter liegt {Schnee} auf den Bergen.', sa: 'في الشتاء يغطّي الثلج الجبال.' },
    { g: 4, t: 'v', de: 'schneien', f: 'es schneit, es hat geschneit', ar: 'تثلج', s: 'Es ist sehr kalt und es {schneit}.', sa: 'الجوّ بارد جدًّا وإنّها تثلج.' },
    { g: 4, t: 'w', de: 'Grad minus', ar: 'تحت الصفر (درجة)', s: 'Es schneit. Wir haben zehn Grad {minus}.', sa: 'إنّها تثلج. الحرارة عشر درجات تحت الصفر.' },
    { g: 4, t: 'w', de: 'Grad plus', ar: 'فوق الصفر (درجة)', s: 'Der Schnee ist weg. Wir haben schon zehn Grad {plus}.', sa: 'الثلج ذاب. الحرارة صارت عشر درجات فوق الصفر.' },
    { g: 4, t: 'n', de: 'der Wind', pl: 'die Winde', ar: 'الرياح', s: 'Der {Wind} ist heute sehr stark.', sa: 'الرياح قويّة جدًّا اليوم.' },
    { g: 4, t: 'x', de: 'windig', ar: 'عاصف (فيه رياح)', s: 'Der Wind ist stark. Es ist {windig}.', sa: 'الرياح قويّة. الجوّ عاصف.' },
    { g: 4, t: 'n', de: 'der Wetterbericht', pl: 'die Wetterberichte', ar: 'النشرة الجوية', s: 'Im {Wetterbericht} heißt es: Morgen regnet es.', sa: 'في النشرة الجوية يقولون: غدًا ستمطر.' },

    // 5 Himmelsrichtungen
    { g: 5, t: 'n', de: 'die Himmelsrichtung', pl: 'die Himmelsrichtungen', ar: 'الاتّجاه (الجغرافيّ)', s: 'Norden ist eine {Himmelsrichtung}.', sa: 'الشمال اتّجاه جغرافيّ.' },
    { g: 5, t: 'n', de: 'der Norden', ar: 'الشمال', s: 'Hamburg liegt im {Norden} von Deutschland.', sa: 'هامبورغ تقع في شمال ألمانيا.' },
    { g: 5, t: 'n', de: 'der Osten', ar: 'الشرق', s: 'Berlin liegt im {Osten} von Deutschland.', sa: 'برلين تقع في شرق ألمانيا.' },
    { g: 5, t: 'n', de: 'der Süden', ar: 'الجنوب', s: 'München liegt im {Süden} von Deutschland.', sa: 'ميونخ تقع في جنوب ألمانيا.' },
    { g: 5, t: 'n', de: 'der Westen', ar: 'الغرب', s: 'Köln liegt im {Westen} von Deutschland.', sa: 'كولونيا تقع في غرب ألمانيا.' },

    // 6 Reihenfolge und Zeitangaben (KB „kurz und klar“)
    { g: 6, t: 'x', de: 'zuerst', ar: 'أوّلًا', s: 'Wir machen {zuerst} eine Stadttour.', sa: 'نقوم أوّلًا بجولة في المدينة.' },
    { g: 6, t: 'x', de: 'dann', sg: 'dann', ar: 'ثمّ', s: 'Wir machen zuerst eine Stadttour, {dann} gehen wir ins Museum.', sa: 'نقوم أوّلًا بجولة في المدينة، ثمّ نذهب إلى المتحف.' },
    { g: 6, t: 'x', de: 'danach', sg: 'dann', ar: 'بعد ذلك', s: 'Wir essen im Restaurant und {danach} trinken wir einen Kaffee.', sa: 'نأكل في المطعم وبعد ذلك نشرب قهوة.' },
    { g: 6, t: 'x', de: 'später', ar: 'لاحقًا', s: 'Ich habe jetzt keine Zeit. Ich rufe dich {später} an.', sa: 'ليس عندي وقت الآن. سأتّصل بك لاحقًا.' },
    { g: 6, t: 'w', de: 'zum Schluss', ar: 'في النهاية', s: 'Wir gehen ins Museum und fahren {zum Schluss} ins Hotel.', sa: 'نذهب إلى المتحف وفي النهاية نعود إلى الفندق.' },
    { g: 6, t: 'x', de: 'erst', ar: 'لم … إلّا (متأخّرًا)', s: 'Am Sonntag stehe ich {erst} um zehn Uhr auf.', sa: 'يوم الأحد لا أستيقظ إلّا في الساعة العاشرة.' },
    { g: 6, t: 'x', de: 'seit', ar: 'منذ', s: 'Ich bin {seit} einer Woche in Zürich.', sa: 'أنا في زيورخ منذ أسبوع.' },
    { g: 6, t: 'x', de: 'ab', ar: 'ابتداءً من', s: 'Ich habe {ab} Montag Urlaub.', sa: 'عندي إجازة ابتداءً من يوم الاثنين.' },
    { g: 6, t: 'x', de: 'vor', ar: 'قبل', s: 'Einen Tag {vor} der Reise packe ich den Koffer.', sa: 'قبل السفر بيوم أجهّز الحقيبة.' },
    { g: 6, t: 'x', de: 'nach', ar: 'بعد', s: 'Ich arbeite {nach} dem Urlaub wieder.', sa: 'بعد الإجازة أعود إلى العمل.' },
    { g: 6, t: 'x', de: 'man', ar: 'المرء (الواحد)', s: 'In Basel kann {man} sehr viel machen.', sa: 'في بازل يستطيع المرء أن يفعل أشياء كثيرة.' },

    // 7 Redemittel: Reise und Postkarte
    { g: 7, t: 'w', de: 'Wie komme ich zum Bahnhof?', ar: 'كيف أصل إلى المحطّة؟' },
    { g: 7, t: 'w', de: 'Ich möchte ein Doppelzimmer reservieren.', ar: 'أريد أن أحجز غرفة مزدوجة.' },
    { g: 7, t: 'w', de: 'Kann ich mit Karte zahlen?', ar: 'هل يمكنني الدفع بالبطاقة؟' },
    { g: 7, t: 'w', de: 'Gute Reise!', ar: 'رحلة سعيدة!' },
    { g: 7, t: 'w', de: 'Herzliche Grüße aus Zürich!', ar: 'تحيّات قلبية من زيورخ!' },
    { g: 7, t: 'w', de: 'Bis bald und viele Grüße', ar: 'إلى اللقاء قريبًا مع أطيب التحيّات' },
    { g: 7, t: 'w', de: 'Das Wetter ist schön.', ar: 'الطقس جميل.' },

    // 8 andere wichtige Wörter und Wendungen
    { g: 8, t: 'x', de: 'unten', ar: 'تحت (في الأسفل)', s: 'Die Rezeption ist {unten} im Erdgeschoss.', sa: 'الاستقبال تحت في الطابق الأرضيّ.' },
    { g: 8, t: 'x', de: 'vorne', ar: 'في الأمام', s: 'Im Bus sitze ich gern {vorne}.', sa: 'في الحافلة أحبّ الجلوس في الأمام.' },
    { g: 8, t: 'n', de: 'die Kultur', ar: 'الثقافة', s: 'Berlin hat viel {Kultur}: Museen, Theater und Konzerte.', sa: 'برلين فيها ثقافة كثيرة: متاحف ومسارح وحفلات.' },
    { g: 8, t: 'n', de: 'die Kunst', pl: 'die Künste', ar: 'الفنّ', s: 'Im Museum sehen wir moderne {Kunst}.', sa: 'في المتحف نرى فنًّا حديثًا.' },
    { g: 8, t: 'n', de: 'die Landschaft', pl: 'die Landschaften', ar: 'الطبيعة (المنظر الطبيعيّ)', s: 'Die {Landschaft} in den Bergen ist wunderschön.', sa: 'الطبيعة في الجبال جميلة جدًّا.' },
    { g: 8, t: 'n', de: 'das Dorf', pl: 'die Dörfer', ar: 'القرية', s: 'Mein Opa wohnt in einem kleinen {Dorf}.', sa: 'جدّي يسكن في قرية صغيرة.' },
    { g: 8, t: 'w', de: 'spazieren gehen', ar: 'يتمشّى', s: 'Am Sonntag {gehen} wir im Park spazieren.', sa: 'يوم الأحد نتمشّى في الحديقة.' },
    { g: 8, t: 'v', de: 'gehören', f: 'hat gehört', ar: 'يخصّ (مِلك لـ)', s: 'Wem {gehören} die Sachen?', sa: 'لِمَن هذه الأغراض؟', konj: { ich: 'gehöre', du: 'gehörst', er: 'gehört', Sie: 'gehören' } },
    { g: 8, t: 'x', de: 'sauber', ar: 'نظيف', s: 'Das Hotelzimmer ist schön und {sauber}.', sa: 'غرفة الفندق جميلة ونظيفة.' },
    { g: 8, t: 'x', de: 'froh', ar: 'مسرور', s: 'Endlich Urlaub! Ich bin so {froh}.', sa: 'أخيرًا إجازة! أنا مسرور جدًّا.' },
    { g: 8, t: 'x', de: 'wunderbar', ar: 'رائع', s: 'Die Sonne scheint, das Wetter ist {wunderbar}!', sa: 'الشمس مشرقة، الطقس رائع!' },
    { g: 8, t: 'n', de: 'der Traum', pl: 'die Träume', ar: 'الحلم', s: 'Eine Reise um die Welt ist mein {Traum}.', sa: 'رحلة حول العالم هي حلمي.' },
    { g: 8, t: 'x', de: 'der/die Bekannte', f: 'Plural: die Bekannten', ar: 'المعارف (الشخص المعروف)', s: 'In Zürich besuche ich {Bekannte}.', sa: 'في زيورخ أزور معارف.' },
    { g: 8, t: 'n', de: 'die Tante', pl: 'die Tanten', ar: 'العمّة / الخالة', s: 'Meine {Tante} ist die Schwester von meiner Mutter.', sa: 'خالتي هي أخت أمّي.' },
    { g: 8, t: 'w', de: 'Auskunft geben', ar: 'يعطي معلومات (استعلامات)', s: 'Die Frau an der Information {gibt} gern Auskunft.', sa: 'السيدة في الاستعلامات تعطي المعلومات بكلّ سرور.' },
    { g: 8, t: 'n', de: 'der Vorschlag', pl: 'die Vorschläge', ar: 'الاقتراح', s: 'Hast du einen {Vorschlag} für den Urlaub?', sa: 'هل عندك اقتراح للإجازة؟' },
    { g: 8, t: 'v', de: 'wecken', f: 'hat geweckt', ar: 'يوقظ', s: 'Bitte {wecken} Sie mich um sieben Uhr.', sa: 'من فضلك أيقظني الساعة السابعة.', konj: { ich: 'wecke', du: 'weckst', er: 'weckt', Sie: 'wecken' } },
    { g: 8, t: 'v', de: 'wünschen', f: 'hat gewünscht', ar: 'يتمنّى', s: 'Ich {wünsche} dir einen schönen Urlaub.', sa: 'أتمنّى لك إجازة سعيدة.', konj: { ich: 'wünsche', du: 'wünschst', er: 'wünscht', Sie: 'wünschen' } },
    { g: 8, t: 'x', de: 'denn', ar: 'لأنّ', s: 'Zürich ist toll, {denn} man kann hier viel machen.', sa: 'زيورخ رائعة، لأنّه يمكن عمل أشياء كثيرة هنا.' }
  ],

  /* Redemittel „kurz und klar“ (KB S. 145): Frage → passende Reaktion. k = Thema (Reaktionen mit anderem k sind falsch) */
  dialog: [
    { k: 'weg', q: 'Wie komme ich zum Bahnhof?', qa: 'كيف أصل إلى المحطّة؟', r: 'Sie fahren mit dem Bus Nummer 5.', ra: 'تركب الحافلة رقم 5.' },
    { k: 'weg', q: 'Wo muss ich umsteigen?', qa: 'أين يجب أن أغيّر المواصلة؟', r: 'Am Marktplatz steigen Sie um.', ra: 'عند ساحة السوق تغيّر المواصلة.' },
    { k: 'weg', q: 'Wo ist das Museum?', qa: 'أين المتحف؟', r: 'Das Museum ist an der Haltestelle Rathaus.', ra: 'المتحف عند محطّة مبنى البلدية.' },
    { k: 'weg', q: 'Wie oft fährt die S-Bahn?', qa: 'كم مرّة يمرّ القطار؟', r: 'Alle 10 Minuten.', ra: 'كلّ 10 دقائق.' },
    { k: 'wetter', q: 'Wie ist das Wetter bei euch?', qa: 'كيف الطقس عندكم؟', r: 'Es regnet und es ist windig.', ra: 'إنّها تمطر والجوّ عاصف.' },
    { k: 'wetter', q: 'Ist es kalt in Zürich?', qa: 'هل الجوّ بارد في زيورخ؟', r: 'Ja, wir haben oft fünf Grad minus.', ra: 'نعم، الحرارة غالبًا خمس درجات تحت الصفر.' },
    { k: 'wetter', q: 'Scheint bei euch die Sonne?', qa: 'هل الشمس مشرقة عندكم؟', r: 'Ja, es ist sonnig und heiß.', ra: 'نعم، الجوّ مشمس وحارّ.' },
    { k: 'reihe', q: 'Was macht ihr morgen?', qa: 'ماذا ستفعلون غدًا؟', r: 'Zuerst machen wir eine Stadttour, dann gehen wir ins Museum.', ra: 'أوّلًا نقوم بجولة في المدينة، ثمّ نذهب إلى المتحف.' },
    { k: 'reihe', q: 'Und was macht ihr nach dem Museum?', qa: 'وماذا تفعلون بعد المتحف؟', r: 'Danach trinken wir einen Kaffee.', ra: 'بعد ذلك نشرب قهوة.' },
    { k: 'reihe', q: 'Und zum Schluss?', qa: 'وفي النهاية؟', r: 'Zum Schluss fahren wir ins Hotel.', ra: 'في النهاية نعود إلى الفندق.' },
    { k: 'hotel', q: 'Haben Sie ein Zimmer frei?', qa: 'هل عندكم غرفة فارغة؟', r: 'Ja, ein Doppelzimmer oder ein Einzelzimmer?', ra: 'نعم، غرفة مزدوجة أم مفردة؟' },
    { k: 'hotel', q: 'Kann ich mit Karte zahlen?', qa: 'هل يمكنني الدفع بالبطاقة؟', r: 'Ja, mit Karte ist kein Problem.', ra: 'نعم، الدفع بالبطاقة لا مشكلة فيه.' },
    { k: 'hotel', q: 'Ihren Ausweis, bitte.', qa: 'بطاقة هويتك من فضلك.', r: 'Hier ist mein Pass.', ra: 'هذا جواز سفري.' }
  ],
  dialogThemen: {
    weg: ['einen Weg beschreiben', 'وصف الطريق'],
    wetter: ['das Wetter beschreiben', 'وصف الطقس'],
    reihe: ['eine Reihenfolge beschreiben', 'وصف ترتيب الأحداث'],
    hotel: ['im Hotel', 'في الفندق']
  },

  /* Situationen für die Kapitelprüfung: a = richtige Wendung (= Eintrag in w), d = 3 Ablenker, die in der Situation NICHT passen */
  sit: [
    { a: 'Wie komme ich zum Bahnhof?', d: ['Gute Reise!', 'Kann ich mit Karte zahlen?', 'Das Wetter ist schön.'], s: 'Sie sind in einer fremden Stadt. Sie möchten zum Bahnhof, aber Sie kennen den Weg nicht.', sa: 'أنت في مدينة غريبة وتريد الذهاب إلى المحطّة، لكنّك لا تعرف الطريق.' },
    { a: 'Ich möchte ein Doppelzimmer reservieren.', d: ['Gute Reise!', 'Wie komme ich zum Bahnhof?', 'Herzliche Grüße aus Zürich!'], s: 'Sie rufen im Hotel an. Sie brauchen ein Zimmer für zwei Personen.', sa: 'تتّصل بالفندق، وتحتاج غرفة لشخصين.' },
    { a: 'Kann ich mit Karte zahlen?', d: ['Gute Reise!', 'Herzliche Grüße aus Zürich!', 'Das Wetter ist schön.'], s: 'Sie möchten im Hotel bezahlen. Sie haben kein Bargeld, nur eine Bankkarte.', sa: 'تريد أن تدفع في الفندق، وليس معك نقود، فقط بطاقة بنكية.' },
    { a: 'Gute Reise!', d: ['Kann ich mit Karte zahlen?', 'Wie komme ich zum Bahnhof?', 'Ich möchte ein Doppelzimmer reservieren.'], s: 'Ihre Freundin fliegt morgen in den Urlaub. Was wünschen Sie ihr?', sa: 'صديقتك تسافر غدًا في إجازة. بماذا تتمنّى لها؟' },
    { a: 'Herzliche Grüße aus Zürich!', d: ['Wie komme ich zum Bahnhof?', 'Kann ich mit Karte zahlen?', 'Ich möchte ein Doppelzimmer reservieren.'], s: 'Sie sind im Urlaub in Zürich und schreiben eine Postkarte an Ihre Familie.', sa: 'أنت في إجازة في زيورخ وتكتب بطاقة بريدية لعائلتك.' },
    { a: 'Bis bald und viele Grüße', d: ['Wie komme ich zum Bahnhof?', 'Kann ich mit Karte zahlen?', 'Ich möchte ein Doppelzimmer reservieren.'], s: 'Ihre Postkarte ist fertig. Was schreiben Sie am Ende vor Ihren Namen?', sa: 'بطاقتك البريدية جاهزة. ماذا تكتب في النهاية قبل اسمك؟' },
    { a: 'Das Wetter ist schön.', d: ['Kann ich mit Karte zahlen?', 'Wie komme ich zum Bahnhof?', 'Ich möchte ein Doppelzimmer reservieren.'], s: 'Ihr Freund fragt am Telefon: „Wie ist das Wetter im Urlaub?“ Die Sonne scheint.', sa: 'صديقك يسأل على الهاتف: كيف الطقس في الإجازة؟ والشمس مشرقة.' }
  ],

  /* Lückentexte für die Kapitelprüfung: (n:Lösung) im Text, bank = Auswahl für alle Lücken (jedes Wort passt nur an EINE Stelle) */
  texte: [
    {
      titel: 'Eine Postkarte aus Zürich', titelAr: 'بطاقة بريدية من زيورخ',
      text: 'Liebe Oma,\nherzliche (1:Grüße) aus Zürich! Hier ist es super, (2:denn) man kann viel machen.\nDas (3:Wetter) ist schön, die Sonne (4:scheint). Gestern haben wir eine (5:Stadtführung) gemacht.\nMorgen fahren wir in die (6:Berge). Bis (7:bald)!\nDeine Lina',
      bank: ['bald', 'Berge', 'denn', 'Grüße', 'scheint', 'schneit', 'Seife', 'Stadtführung', 'Wetter']
    },
    {
      titel: 'Der Weg zum Museum', titelAr: 'الطريق إلى المتحف',
      text: 'Zum Museum fährt man mit dem Bus (1:Nummer) 7. Man (2:steigt) an der Haltestelle Bahnhof ein.\nAm Marktplatz steigt man (3:um). Dann nimmt man die U-Bahn. Die U-Bahn fährt (4:alle) 10 Minuten.\nDas Museum ist (5:gegenüber) vom Rathaus.',
      bank: ['alle', 'gegenüber', 'Nummer', 'steigt', 'um', 'wecken', 'Zelt']
    }
  ]
};
