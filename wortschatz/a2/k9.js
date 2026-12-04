/* Wortschatztrainer – Netzwerk neu A2, Kapitel 9 „Sportlich, sportlich“
   Quellen: Übungsbuch Lernwortschatz S. 120–121 + Kursbuch „kurz und klar“ S. 109.
   Schwerpunkt Sprechen: 5 Rollenspiele (gespraeche), 15 Sprechkarten (fragen), Dialoge.
   Buchfehler korrigiert: „der Kletterin“ → die Kletterin.
   t: n = Nomen, v = Verb, x = Wort, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe (nie Ablenker füreinander) */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['a2-9'] = {
  kurs: 'a2', k: 9, titel: 'Sportlich, sportlich', quelle: 'Lernwortschatz (ÜB S. 120–121) · kurz und klar (KB S. 109)',
  gruppen: [
    { de: 'Sport machen', ar: 'ممارسة الرياضة' },
    { de: 'Sportgeräte', ar: 'الأدوات الرياضية' },
    { de: 'Vereine und Fans', ar: 'الأندية والمشجّعون' },
    { de: 'Gefühle beim Sport', ar: 'المشاعر في الرياضة' },
    { de: 'unterwegs in D-A-CH', ar: 'في الطريق في ألمانيا والنمسا وسويسرا' },
    { de: 'Redemittel: Gefühle, Vorschläge, zustimmen, ablehnen', ar: 'تعبيرات: المشاعر والاقتراحات والموافقة والرفض' },
    { de: 'andere wichtige Wörter und Wendungen', ar: 'كلمات وعبارات مهمة أخرى' }
  ],
  w: [
    // 0 Sport machen
    { g: 0, t: 'n', de: 'die Sportart', pl: 'die Sportarten', ar: 'نوع الرياضة', s: 'Fußball ist in Ägypten die beliebteste {Sportart}.', sa: 'كرة القدم هي أكثر أنواع الرياضة شعبية في مصر.' },
    { g: 0, t: 'v', de: 'sich bewegen', f: 'hat sich bewegt', ar: 'يتحرّك', s: 'Ich sitze den ganzen Tag im Büro. Ich muss mich mehr {bewegen}.', sa: 'أجلس طوال اليوم في المكتب. يجب أن أتحرّك أكثر.', konj: { ich: 'bewege', du: 'bewegst', er: 'bewegt', Sie: 'bewegen' } },
    { g: 0, t: 'n', de: 'das Kajak', pl: 'die Kajaks', f: 'Kajak fahren', ar: 'قارب الكاياك', s: 'Auf dem Fluss fahren wir {Kajak}.', sa: 'في النهر نجدّف بقارب الكاياك.' },
    { g: 0, t: 'n', de: 'das Kitesurfen', f: 'nur Singular', ar: 'ركوب الأمواج بالطائرة الورقية', s: 'In Hurghada ist {Kitesurfen} sehr beliebt, weil es immer Wind gibt.', sa: 'في الغردقة رياضة الكايت سيرف محبوبة جدًّا، لأنّ هناك رياحًا دائمًا.' },
    { g: 0, t: 'v', de: 'surfen', f: 'hat/ist gesurft', ar: 'يركب الأمواج', s: 'Bei großen Wellen kann man gut {surfen}.', sa: 'مع الأمواج الكبيرة يمكن ركوب الأمواج جيدًا.', konj: { ich: 'surfe', du: 'surfst', er: 'surft', Sie: 'surfen' } },
    { g: 0, t: 'v', de: 'tauchen', f: 'hat/ist getaucht', ar: 'يغوص', s: 'Im Roten Meer kann man {tauchen} und bunte Fische sehen.', sa: 'في البحر الأحمر يمكن الغوص ورؤية أسماك ملوّنة.', konj: { ich: 'tauche', du: 'tauchst', er: 'taucht', Sie: 'tauchen' } },
    { g: 0, t: 'v', de: 'langlaufen', f: 'lang|laufen, er läuft lang, ist langgelaufen', ar: 'يتزلّج على الأرض المستوية', s: 'Im Winter {laufe} ich im Schwarzwald {lang}.', sa: 'في الشتاء أتزلّج في الغابة السوداء.' },
    { g: 0, t: 'w', de: 'Volleyball spielen', ar: 'يلعب الكرة الطائرة', s: 'Am Strand {spielen} wir Volleyball.', sa: 'على الشاطئ نلعب الكرة الطائرة.' },
    { g: 0, t: 'n', de: 'das Tor', pl: 'die Tore', f: 'ein Tor schießen', ar: 'الهدف (المرمى)', s: 'Salah hat in der letzten Minute ein {Tor} geschossen!', sa: 'صلاح أحرز هدفًا في الدقيقة الأخيرة!' },
    { g: 0, t: 'v', de: 'schießen', f: 'er schießt, hat geschossen', ar: 'يسدّد (يُطلق)', s: 'Der Spieler {schießt} den Ball ins Tor.', sa: 'اللاعب يسدّد الكرة في المرمى.', konj: { ich: 'schieße', du: 'schießt', er: 'schießt', Sie: 'schießen' } },
    { g: 0, t: 'v', de: 'werfen', f: 'er wirft, hat geworfen', ar: 'يرمي', s: '{Wirf} den Ball zu mir!', sa: 'ارمِ الكرة إليّ!', konj: { ich: 'werfe', du: 'wirfst', er: 'wirft', Sie: 'werfen' } },
    { g: 0, t: 'v', de: 'mitspielen', f: 'mit|spielen, hat mitgespielt', ar: 'يشارك في اللعب', s: 'Wir brauchen noch einen Spieler. {Spielst} du {mit}?', sa: 'نحتاج إلى لاعب آخر. هل تلعب معنا؟' },
    { g: 0, t: 'n', de: 'das Rad', pl: 'die Räder', f: 'Rad fahren', sg: 'rad', ar: 'الدرّاجة (العجلة)', s: 'Ich fahre jeden Tag mit dem {Rad} zur Arbeit.', sa: 'أذهب كل يوم بالدرّاجة إلى العمل.' },
    { g: 0, t: 'n', de: 'die Radtour', pl: 'die Radtouren', ar: 'رحلة بالدرّاجة', s: 'Am Sonntag machen wir eine {Radtour} am Rhein.', sa: 'يوم الأحد نقوم برحلة بالدرّاجة على نهر الراين.' },
    { g: 0, t: 'v', de: 'reiten', f: 'er reitet, ist geritten', ar: 'يركب الخيل', s: 'An den Pyramiden kann man auf Pferden {reiten}.', sa: 'عند الأهرامات يمكن ركوب الخيل.', konj: { ich: 'reite', du: 'reitest', er: 'reitet', Sie: 'reiten' } },
    { g: 0, t: 'w', de: 'Yoga machen', ar: 'يمارس اليوغا', s: 'Jeden Morgen {mache} ich zehn Minuten Yoga.', sa: 'كل صباح أمارس اليوغا عشر دقائق.' },
    { g: 0, t: 'n', de: 'der Kletterer', pl: 'die Kletterer', f: 'die Kletterin, die Kletterinnen', ar: 'المتسلّق', s: 'Der {Kletterer} ist in drei Stunden auf den Berg gestiegen.', sa: 'المتسلّق صعد الجبل في ثلاث ساعات.' },
    { g: 0, t: 'n', de: 'die Wanderung', pl: 'die Wanderungen', f: 'eine Wanderung machen', ar: 'جولة المشي (التنزّه سيرًا)', s: 'Die {Wanderung} durch die Berge hat sechs Stunden gedauert.', sa: 'جولة المشي عبر الجبال استغرقت ست ساعات.' },
    { g: 0, t: 'n', de: 'die Strecke', pl: 'die Strecken', ar: 'المسافة (المسار)', s: 'Die {Strecke} von Kairo nach Alexandria ist etwa 220 Kilometer lang.', sa: 'المسافة من القاهرة إلى الإسكندرية طولها حوالي 220 كيلومترًا.' },
    { g: 0, t: 'n', de: 'die Kondition', f: 'nur Singular', ar: 'اللياقة البدنية', s: 'Nach fünf Minuten Laufen bin ich müde. Ich habe keine {Kondition}.', sa: 'بعد خمس دقائق جري أتعب. ليست عندي لياقة.' },
    { g: 0, t: 'n', de: 'die Gesundheit', f: 'nur Singular', ar: 'الصحّة', s: 'Sport ist gut für die {Gesundheit}.', sa: 'الرياضة مفيدة للصحّة.' },
    { g: 0, t: 'v', de: 'sich entspannen', f: 'hat sich entspannt', ar: 'يسترخي', s: 'Beim Schwimmen kann ich mich gut {entspannen}.', sa: 'أثناء السباحة أستطيع أن أسترخي جيدًا.', konj: { ich: 'entspanne', du: 'entspannst', er: 'entspannt', Sie: 'entspannen' } },
    { g: 0, t: 'n', de: 'der Wettbewerb', pl: 'die Wettbewerbe', ar: 'المسابقة', s: 'Meine Tochter hat beim {Wettbewerb} im Schwimmen den ersten Platz gemacht.', sa: 'ابنتي حصلت على المركز الأوّل في مسابقة السباحة.' },

    // 1 Sportgeräte
    { g: 1, t: 'n', de: 'der Fußballschuh', pl: 'die Fußballschuhe', ar: 'حذاء كرة القدم', s: 'Mein Sohn braucht neue {Fußballschuhe} für das Training.', sa: 'ابني يحتاج إلى أحذية كرة قدم جديدة للتدريب.' },
    { g: 1, t: 'n', de: 'der Klettergurt', pl: 'die Klettergurte', ar: 'حزام التسلّق', s: 'Beim Klettern trägt man einen {Klettergurt} um den Bauch und die Beine.', sa: 'عند التسلّق يرتدي المرء حزام تسلّق حول البطن والساقين.' },
    { g: 1, t: 'n', de: 'der Helm', pl: 'die Helme', ar: 'الخوذة', s: 'Beim Radfahren trage ich immer einen {Helm} auf dem Kopf.', sa: 'أثناء ركوب الدرّاجة أرتدي دائمًا خوذة على رأسي.' },
    { g: 1, t: 'n', de: 'die Matte', pl: 'die Matten', ar: 'الحصيرة (السجّادة الرياضية)', s: 'Für Yoga brauchst du eine {Matte}.', sa: 'لليوغا تحتاج إلى سجّادة رياضية.' },
    { g: 1, t: 'n', de: 'das Mountainbike', pl: 'die Mountainbikes', ar: 'درّاجة الجبال', s: 'Mit dem {Mountainbike} fahre ich durch den Wald und über Steine.', sa: 'بدرّاجة الجبال أقود عبر الغابة وفوق الحجارة.' },
    { g: 1, t: 'n', de: 'der Schläger', pl: 'die Schläger', ar: 'المضرب', s: 'Für Tennis brauchst du einen {Schläger} und Bälle.', sa: 'للتنس تحتاج إلى مضرب وكرات.' },
    { g: 1, t: 'n', de: 'der Skistock', pl: 'die Skistöcke', ar: 'عصا التزلّج', s: 'Beim Skifahren hat man in jeder Hand einen {Skistock}.', sa: 'عند التزلّج يحمل المرء عصا تزلّج في كل يد.' },
    { g: 1, t: 'n', de: 'das Paddel', pl: 'die Paddel', ar: 'المجداف', s: 'Ohne {Paddel} kann man nicht Kajak fahren.', sa: 'بدون مجداف لا يمكن التجديف بالكاياك.' },
    { g: 1, t: 'n', de: 'das Surfbrett', pl: 'die Surfbretter', ar: 'لوح ركوب الأمواج', s: 'Er steht auf dem {Surfbrett} und reitet auf der Welle.', sa: 'يقف على لوح ركوب الأمواج ويركب الموجة.' },
    { g: 1, t: 'n', de: 'die Taucherbrille', pl: 'die Taucherbrillen', ar: 'نظّارة الغوص', s: 'Mit der {Taucherbrille} sieht man unter Wasser sehr gut.', sa: 'بنظّارة الغوص يرى المرء تحت الماء جيدًا جدًّا.' },

    // 2 Vereine und Fans
    { g: 2, t: 'n', de: 'der Sportverein', pl: 'die Sportvereine', ar: 'النادي الرياضيّ', s: 'Ich bin seit zwei Jahren im {Sportverein} und spiele Handball.', sa: 'أنا في النادي الرياضيّ منذ سنتين وألعب كرة اليد.' },
    { g: 2, t: 'n', de: 'die Mannschaft', pl: 'die Mannschaften', ar: 'الفريق', s: 'Eine {Mannschaft} im Fußball hat elf Spieler.', sa: 'الفريق في كرة القدم فيه أحد عشر لاعبًا.' },
    { g: 2, t: 'n', de: 'der Fußballstar', pl: 'die Fußballstars', ar: 'نجم كرة القدم', s: 'Mohamed Salah ist ein großer {Fußballstar}.', sa: 'محمد صلاح نجم كرة قدم كبير.' },
    { g: 2, t: 'n', de: 'der Fanartikel', pl: 'die Fanartikel', ar: 'منتجات المشجّعين', s: 'Mein Sohn kauft viele {Fanartikel} von seinem Lieblingsverein: Schals, Trikots, Mützen.', sa: 'ابني يشتري منتجات مشجّعين كثيرة من ناديه المفضّل: أوشحة وقمصان وقبّعات.' },
    { g: 2, t: 'x', de: 'treu', ar: 'وفيّ', s: 'Er ist ein {treuer} Fan. Er geht seit 30 Jahren zu jedem Spiel.', sa: 'إنّه مشجّع وفيّ. يذهب إلى كل مباراة منذ 30 سنة.' },
    { g: 2, t: 'v', de: 'sich benehmen', f: 'er benimmt sich, hat sich benommen', ar: 'يتصرّف', s: 'Er {benimmt} sich wie ein Fußballstar.', sa: 'يتصرّف كأنّه نجم كرة قدم.', konj: { ich: 'benehme', du: 'benimmst', er: 'benimmt', Sie: 'benehmen' } },
    { g: 2, t: 'n', de: 'das Vorbild', pl: 'die Vorbilder', ar: 'القدوة', s: 'Für viele Kinder in Ägypten ist Salah ein {Vorbild}.', sa: 'لكثير من الأطفال في مصر صلاح قدوة.' },
    { g: 2, t: 'x', de: 'sympathisch', ar: 'لطيف (محبوب)', s: 'Der neue Trainer ist sehr {sympathisch}. Alle mögen ihn.', sa: 'المدرّب الجديد لطيف جدًّا. الجميع يحبّونه.' },
    { g: 2, t: 'n', de: 'die Hoffnung', pl: 'die Hoffnungen', ar: 'الأمل', s: 'Es steht 0:2, aber ich habe noch {Hoffnung}.', sa: 'النتيجة 0:2، لكن ما زال عندي أمل.' },
    { g: 2, t: 'n', de: 'der Erfolg', pl: 'die Erfolge', ar: 'النجاح', s: 'Der Sieg war ein großer {Erfolg} für die Mannschaft.', sa: 'الفوز كان نجاحًا كبيرًا للفريق.' },
    { g: 2, t: 'n', de: 'die Enttäuschung', pl: 'die Enttäuschungen', ar: 'خيبة الأمل', s: 'Wir haben 0:4 verloren. Was für eine {Enttäuschung}!', sa: 'خسرنا 0:4. يا لها من خيبة أمل!' },
    { g: 2, t: 'v', de: 'verlieren', f: 'er verliert, hat verloren', ar: 'يخسر', s: 'Wir haben das Spiel leider {verloren}.', sa: 'خسرنا المباراة للأسف.', konj: { ich: 'verliere', du: 'verlierst', er: 'verliert', Sie: 'verlieren' } },
    { g: 2, t: 'n', de: 'die Katastrophe', pl: 'die Katastrophen', ar: 'الكارثة', s: 'Der Torwart hat drei Fehler gemacht. Das ist eine {Katastrophe}!', sa: 'حارس المرمى ارتكب ثلاثة أخطاء. هذه كارثة!' },

    // 3 Gefühle beim Sport
    { g: 3, t: 'x', de: 'großartig', sg: 'toll', ar: 'رائع', s: 'Das Konzert war {großartig}! Ich möchte noch einmal hingehen.', sa: 'الحفل كان رائعًا! أريد أن أذهب مرّة أخرى.' },
    { g: 3, t: 'x', de: 'genial', sg: 'toll', ar: 'عبقريّ (مذهل)', s: 'Die Idee ist {genial}! Warum hatte ich sie nicht?', sa: 'الفكرة عبقرية! لماذا لم تخطر لي؟' },
    { g: 3, t: 'x', de: 'unglaublich', sg: 'toll', ar: 'لا يُصدَّق', s: 'Das Spiel war {unglaublich} gut!', sa: 'المباراة كانت جيدة بشكل لا يُصدَّق!' },
    { g: 3, t: 'n', de: 'der Wahnsinn', f: 'nur Singular · Wahnsinn! = super', ar: 'الجنون (شيء مذهل)', s: 'Fünf Tore in einem Spiel – das ist {Wahnsinn}!', sa: 'خمسة أهداف في مباراة واحدة – هذا جنون!' },
    { g: 3, t: 'w', de: 'Das war wahnsinnig gut!', ar: 'كان ذلك جيدًا بشكل جنونيّ!', s: 'Das war {wahnsinnig} gut!', sa: 'كان ذلك جيدًا بشكل جنونيّ!' },
    { g: 3, t: 'x', de: 'bestimmt', ar: 'بالتأكيد', s: 'Das nächste Mal klappt es {bestimmt}.', sa: 'المرّة القادمة سينجح الأمر بالتأكيد.' },
    { g: 3, t: 'w', de: 'einverstanden sein', ar: 'يكون موافقًا', s: 'Wir gehen um acht Uhr los. Bist du {einverstanden}?', sa: 'نخرج الساعة الثامنة. هل أنت موافق؟' },
    { g: 3, t: 'v', de: 'passen', f: 'passen + D., hat gepasst', ar: 'يناسب', s: 'Samstag um zehn? Das {passt} mir gut.', sa: 'السبت الساعة العاشرة؟ هذا يناسبني جيدًا.', konj: { ich: 'passe', du: 'passt', er: 'passt', Sie: 'passen' } },

    // 4 unterwegs in D-A-CH
    { g: 4, t: 'n', de: 'die Anreise', pl: 'die Anreisen', ar: 'الوصول (رحلة الذهاب)', s: 'Die {Anreise} mit dem Zug dauert vier Stunden.', sa: 'رحلة الذهاب بالقطار تستغرق أربع ساعات.' },
    { g: 4, t: 'n', de: 'der Einwohner', pl: 'die Einwohner', f: 'die Einwohnerin, die Einwohnerinnen', ar: 'الساكن (المواطن)', s: 'Kairo hat mehr als 20 Millionen {Einwohner}.', sa: 'القاهرة فيها أكثر من 20 مليون نسمة.' },
    { g: 4, t: 'x', de: 'entfernt', ar: 'بعيد (على مسافة)', s: 'Salzburg ist nur 40 Kilometer {entfernt}.', sa: 'سالزبورغ على بُعد 40 كيلومترًا فقط.' },
    { g: 4, t: 'x', de: 'kulturell', ar: 'ثقافيّ', s: 'In Wien ist das {kulturelle} Angebot groß: Museen, Theater, Konzerte.', sa: 'في فيينا العرض الثقافيّ كبير: متاحف ومسارح وحفلات.' },
    { g: 4, t: 'x', de: 'faszinierend', ar: 'ساحر (مُبهِر)', s: 'Die Pyramiden sind {faszinierend}. Ich kann sie stundenlang ansehen.', sa: 'الأهرامات ساحرة. أستطيع أن أنظر إليها لساعات.' },
    { g: 4, t: 'n', de: 'das Gasthaus', pl: 'die Gasthäuser', ar: 'النُّزُل (المطعم الريفيّ)', s: 'Nach der Wanderung essen wir in einem kleinen {Gasthaus} im Dorf.', sa: 'بعد جولة المشي نأكل في نُزُل صغير في القرية.' },
    { g: 4, t: 'x', de: 'hinunter', ar: 'إلى الأسفل', s: 'Mit dem Fahrrad fahren wir den Berg {hinunter}.', sa: 'بالدرّاجة ننزل الجبل.' },
    { g: 4, t: 'n', de: 'das Gebiet', pl: 'die Gebiete', ar: 'المنطقة', s: 'In diesem {Gebiet} gibt es viele seltene Tiere.', sa: 'في هذه المنطقة توجد حيوانات نادرة كثيرة.' },
    { g: 4, t: 'n', de: 'die Umgebung', pl: 'die Umgebungen', ar: 'المناطق المحيطة', s: 'Wir wohnen in Kairo, aber am Wochenende fahren wir oft in die {Umgebung}.', sa: 'نسكن في القاهرة، لكن في نهاية الأسبوع نذهب غالبًا إلى المناطق المحيطة.' },
    { g: 4, t: 'n', de: 'der Nationalpark', pl: 'die Nationalparks', ar: 'المحميّة الطبيعية الوطنية', s: 'Ras Mohammed ist ein {Nationalpark} im Süden vom Sinai.', sa: 'رأس محمد محمية طبيعية في جنوب سيناء.' },
    { g: 4, t: 'n', de: 'das Tal', pl: 'die Täler', ar: 'الوادي', s: 'Das Dorf liegt unten im {Tal} zwischen zwei Bergen.', sa: 'القرية تقع في الأسفل في الوادي بين جبلين.' },
    { g: 4, t: 'n', de: 'die Höhle', pl: 'die Höhlen', ar: 'الكهف', s: 'In der {Höhle} ist es dunkel und kalt.', sa: 'في الكهف المكان مظلم وبارد.' },
    { g: 4, t: 'n', de: 'der Führer', pl: 'die Führer', f: 'die Führerin, die Führerinnen', ar: 'المرشد', s: 'Wir wandern mit einem {Führer} durch die Höhle.', sa: 'نتجوّل مع مرشد عبر الكهف.' },
    { g: 4, t: 'n', de: 'die Temperatur', pl: 'die Temperaturen', ar: 'درجة الحرارة', s: 'Die {Temperatur} liegt heute unter null Grad.', sa: 'درجة الحرارة اليوم تحت الصفر.' },
    { g: 4, t: 'n', de: 'der Nebel', pl: 'die Nebel', ar: 'الضباب', s: 'Bei {Nebel} sieht man die Straße kaum.', sa: 'في الضباب لا يكاد المرء يرى الشارع.' },
    { g: 4, t: 'x', de: 'stark', ar: 'بقوّة (شديد)', s: 'Nimm einen Regenschirm mit, heute regnet es {stark}.', sa: 'خذ مظلّة معك، اليوم تمطر بقوّة.' },
    { g: 4, t: 'x', de: 'trocken', ar: 'جافّ', s: 'Heute bleibt es {trocken}. Wir brauchen keinen Regenschirm.', sa: 'اليوم يبقى الجوّ جافًّا. لا نحتاج إلى مظلّة.' },

    // 5 Redemittel (KB „kurz und klar“)
    { g: 5, t: 'w', de: 'So toll!', sg: 'begeist', ar: 'رائع جدًّا!' },
    { g: 5, t: 'w', de: 'Unglaublich – einfach genial!', sg: 'begeist', ar: 'لا يُصدَّق – عبقريّ ببساطة!' },
    { g: 5, t: 'w', de: 'Ich hoffe, dass wir heute gewinnen.', sg: 'hoff', ar: 'أتمنّى أن نفوز اليوم.' },
    { g: 5, t: 'w', de: 'Das nächste Mal klappt es bestimmt.', sg: 'hoff', ar: 'المرّة القادمة سينجح الأمر بالتأكيد.' },
    { g: 5, t: 'w', de: 'Das kann doch nicht wahr sein!', sg: 'enttaeu', ar: 'هذا لا يمكن أن يكون حقيقيًّا!' },
    { g: 5, t: 'w', de: 'So ein Mist!', sg: 'enttaeu', ar: 'يا للأسف! (يا للحظّ السيّئ!)' },
    { g: 5, t: 'w', de: 'Darf ich etwas vorschlagen?', sg: 'vorschl', ar: 'هل يمكنني أن أقترح شيئًا؟' },
    { g: 5, t: 'w', de: 'Was denkst du, sollen wir ins Kino gehen?', sg: 'vorschl', ar: 'ما رأيك، هل نذهب إلى السينما؟' },
    { g: 5, t: 'w', de: 'Einverstanden.', sg: 'zu', ar: 'موافق.' },
    { g: 5, t: 'w', de: 'Ja, das passt mir gut.', sg: 'zu', ar: 'نعم، هذا يناسبني جيدًا.' },
    { g: 5, t: 'w', de: 'Tut mir leid, ich habe keine Zeit.', sg: 'ab', ar: 'آسف، ليس عندي وقت.' },
    { g: 5, t: 'w', de: 'Wollen wir nicht lieber schwimmen gehen?', sg: 'ab', ar: 'ألا نذهب للسباحة بدلًا من ذلك؟' },

    // 6 andere wichtige Wörter und Wendungen
    { g: 6, t: 'x', de: 'außer', f: 'außer + D.', ar: 'ما عدا', s: 'Alle {außer} meinem Bruder sind gekommen.', sa: 'جاء الجميع ما عدا أخي.' },
    { g: 6, t: 'v', de: 'ausfallen', f: 'aus|fallen, er fällt aus, ist ausgefallen', ar: 'يُلغى', s: 'Es regnet stark. Das Spiel {fällt} leider {aus}.', sa: 'تمطر بقوّة. المباراة ملغاة للأسف.' },
    { g: 6, t: 'x', de: 'deshalb', ar: 'لذلك', s: 'Ich habe keine Kondition, {deshalb} mache ich jetzt jeden Tag Sport.', sa: 'ليست عندي لياقة، لذلك أمارس الرياضة الآن كل يوم.' },
    { g: 6, t: 'x', de: 'trotzdem', ar: 'ومع ذلك', s: 'Alle haben schlecht gespielt, {trotzdem} haben sie gewonnen.', sa: 'الجميع لعبوا بشكل سيّئ، ومع ذلك فازوا.' },
    { g: 6, t: 'v', de: 'basteln', f: 'hat gebastelt', ar: 'يصنع أشغالًا يدوية', s: 'Die Kinder {basteln} eine Laterne aus Papier.', sa: 'الأطفال يصنعون فانوسًا من الورق.', konj: { ich: 'bastle', du: 'bastelst', er: 'bastelt', Sie: 'basteln' } },
    { g: 6, t: 'n', de: 'die Kette', pl: 'die Ketten', ar: 'السلسلة (العقد)', s: 'Meine Oma hat mir eine goldene {Kette} für den Hals geschenkt.', sa: 'جدّتي أهدتني سلسلة ذهبية للرقبة.' },
    { g: 6, t: 'n', de: 'das Material', pl: 'die Materialien', ar: 'المادّة (الخامة)', s: 'Für das Basteln brauchen wir {Material}: Papier, Schere und Kleber.', sa: 'للأشغال اليدوية نحتاج إلى خامات: ورق ومقصّ وغراء.' },
    { g: 6, t: 'v', de: 'zurückgeben', f: 'zurück|geben, er gibt zurück, hat zurückgegeben', ar: 'يُعيد (يردّ)', s: 'Ich {gebe} dir das Buch morgen {zurück}.', sa: 'سأعيد لك الكتاب غدًا.' },
    { g: 6, t: 'v', de: 'bewachen', f: 'hat bewacht', ar: 'يحرس', s: 'Ein Hund {bewacht} das Haus in der Nacht.', sa: 'كلب يحرس البيت في الليل.', konj: { ich: 'bewache', du: 'bewachst', er: 'bewacht', Sie: 'bewachen' } },
    { g: 6, t: 'n', de: 'der Staat', pl: 'die Staaten', ar: 'الدولة', s: 'Die Schule ist kostenlos, der {Staat} bezahlt sie.', sa: 'المدرسة مجّانية، الدولة تدفع تكاليفها.' },
    { g: 6, t: 'n', de: 'der Kanton', pl: 'die Kantone', ar: 'الكانتون (مقاطعة سويسرية)', s: 'Die Schweiz hat 26 {Kantone}.', sa: 'سويسرا فيها 26 كانتونًا.' },
    { g: 6, t: 'n', de: 'der Cousin', pl: 'die Cousins', ar: 'ابن العمّ (أو الخال)', s: 'Mein {Cousin} ist der Sohn von meinem Onkel.', sa: 'ابن عمّي هو ابن أخي أبي.' },
    { g: 6, t: 'n', de: 'die Cousine', pl: 'die Cousinen', ar: 'ابنة العمّ (أو الخال)', s: 'Meine {Cousine} ist die Tochter von meiner Tante.', sa: 'ابنة خالتي هي بنت أخت أمّي.' },
    { g: 6, t: 'n', de: 'die Sendung', pl: 'die Sendungen', ar: 'البرنامج (التلفزيونيّ)', s: 'Die {Sendung} über Sport kommt jeden Samstag im Fernsehen.', sa: 'البرنامج الرياضيّ يُعرض كل سبت في التلفزيون.' },
    { g: 6, t: 'w', de: 'eine Antwort geben', ar: 'يعطي إجابة', s: 'Bitte {geben} Sie mir bis Freitag eine Antwort.', sa: 'من فضلك أعطني إجابة حتى يوم الجمعة.' },
    { g: 6, t: 'n', de: 'der Hinweis', pl: 'die Hinweise', ar: 'الملاحظة (التنبيه)', s: 'Lesen Sie bitte die {Hinweise} auf dem Schild.', sa: 'اقرأ من فضلك التنبيهات على اللافتة.' },
    { g: 6, t: 'x', de: 'quer', ar: 'بالعرض', s: 'Wir sind {quer} durch die Stadt gelaufen.', sa: 'مشينا عبر المدينة من طرف إلى طرف.' },
    { g: 6, t: 'x', de: 'übermorgen', ar: 'بعد غد', s: 'Heute ist Montag, {übermorgen} ist Mittwoch.', sa: 'اليوم الاثنين، بعد غد الأربعاء.' },
    { g: 6, t: 'x', de: 'neulich', ar: 'مؤخّرًا (منذ فترة قصيرة)', s: '{Neulich} habe ich deinen Bruder im Supermarkt getroffen.', sa: 'مؤخّرًا قابلت أخاك في السوبرماركت.' }
  ],

  /* Redemittel „kurz und klar“ (KB S. 109): Situation → passende Reaktion. k = Thema (Reaktionen mit anderem k sind falsch) */
  dialog: [
    { k: 'sieg', q: 'Wir haben 3:0 gewonnen!', qa: 'فزنا 3:0!', r: 'Wahnsinn! Das war großartig!', ra: 'جنون! كان ذلك رائعًا!' },
    { k: 'sieg', q: 'Salah hat in der letzten Minute ein Tor geschossen!', qa: 'صلاح أحرز هدفًا في الدقيقة الأخيرة!', r: 'Unglaublich – einfach genial!', ra: 'لا يُصدَّق – عبقريّ ببساطة!' },
    { k: 'sieg', q: 'Ich habe beim Wettbewerb den ersten Platz gemacht!', qa: 'حصلت على المركز الأوّل في المسابقة!', r: 'So toll! Herzlichen Glückwunsch!', ra: 'رائع جدًّا! مبروك!' },
    { k: 'sieg', q: 'Hast du es gesehen? Wir sind Meister geworden!', qa: 'هل رأيت؟ أصبحنا أبطال الدوري!', r: 'Ja! Das war wahnsinnig gut!', ra: 'نعم! كانت جيدة بشكل جنونيّ!' },
    { k: 'nieder', q: 'Wir haben 0:4 verloren.', qa: 'خسرنا 0:4.', r: 'Das kann doch nicht wahr sein!', ra: 'هذا لا يمكن أن يكون حقيقيًّا!' },
    { k: 'nieder', q: 'Das Spiel fällt wegen Regen aus.', qa: 'المباراة ملغاة بسبب المطر.', r: 'So ein Mist! Ich habe mich so gefreut.', ra: 'يا للأسف! كنت فرحانًا جدًّا.' },
    { k: 'nieder', q: 'Unsere Mannschaft hat schon wieder verloren.', qa: 'فريقنا خسر مرّة أخرى.', r: 'Das ist echt schade. Aber das nächste Mal klappt es bestimmt.', ra: 'هذا مؤسف حقًّا. لكن المرّة القادمة سينجح الأمر بالتأكيد.' },
    { k: 'nieder', q: 'Der Torwart hat drei Fehler gemacht.', qa: 'حارس المرمى ارتكب ثلاثة أخطاء.', r: 'Das ist wirklich eine Katastrophe.', ra: 'هذه كارثة حقًّا.' },
    { k: 'vor', q: 'Heute Abend ist das Finale.', qa: 'الليلة النهائيّ.', r: 'Ich habe ein gutes Gefühl! Ich hoffe, dass wir gewinnen.', ra: 'عندي شعور جيد! أتمنّى أن نفوز.' },
    { k: 'vor', q: 'Unsere Mannschaft spielt gleich gegen Bayern München.', qa: 'فريقنا سيلعب حالًا ضدّ بايرن ميونخ.', r: 'Hoffentlich schaffen sie es!', ra: 'أتمنّى أن ينجحوا!' },
    { k: 'vorschlag', q: 'Was denkst du, sollen wir am Samstag eine Radtour machen?', qa: 'ما رأيك، هل نقوم برحلة بالدرّاجة يوم السبت؟', r: 'Ja, gern. Das passt mir gut.', ra: 'نعم، بكل سرور. هذا يناسبني جيدًا.' },
    { k: 'vorschlag', q: 'Wir könnten zusammen klettern gehen.', qa: 'يمكننا أن نذهب للتسلّق معًا.', r: 'Super, das ist eine sehr gute Idee.', ra: 'رائع، هذه فكرة جيدة جدًّا.' },
    { k: 'vorschlag', q: 'Wollen wir am Sonntag Fußball spielen?', qa: 'هل نلعب كرة القدم يوم الأحد؟', r: 'Am Sonntag kann ich leider nicht. Wollen wir nicht lieber am Freitag spielen?', ra: 'يوم الأحد لا أستطيع للأسف. ألا نلعب يوم الجمعة بدلًا من ذلك؟' },
    { k: 'vorschlag', q: 'Darf ich etwas vorschlagen? Wir machen eine Wanderung.', qa: 'هل يمكنني أن أقترح شيئًا؟ نقوم بجولة مشي.', r: 'Okay, das machen wir. Einverstanden.', ra: 'حسنًا، سنفعل ذلك. موافق.' },
    { k: 'vorschlag', q: 'Hast du Lust, heute Abend schwimmen zu gehen?', qa: 'هل عندك رغبة أن تذهب للسباحة الليلة؟', r: 'Tut mir leid, ich habe keine Zeit.', ra: 'آسف، ليس عندي وقت.' },
    { k: 'dativ', q: 'Hast du den Gästen die Regeln erklärt?', qa: 'هل شرحت للضيوف القواعد؟', r: 'Ja, ich habe sie ihnen schon erklärt.', ra: 'نعم، شرحتها لهم بالفعل.' },
    { k: 'dativ', q: 'Kannst du mir deinen Helm leihen?', qa: 'هل يمكنك أن تعيرني خوذتك؟', r: 'Ja, ich leihe ihn dir gern.', ra: 'نعم، أعيرك إيّاها بكل سرور.' },
    { k: 'dativ', q: 'Wem hast du die Fanartikel geschenkt?', qa: 'لمن أهديت منتجات المشجّعين؟', r: 'Meinem Sohn. Er ist ein großer Fan.', ra: 'لابني. إنّه مشجّع كبير.' },
    { k: 'dativ', q: 'Zeigst du uns die Fotos von der Wanderung?', qa: 'هل تُرينا صور جولة المشي؟', r: 'Klar, ich zeige sie euch nach dem Essen.', ra: 'طبعًا، سأُريكم إيّاها بعد الأكل.' }
  ],
  dialogThemen: {
    sieg: ['Begeisterung ausdrücken', 'التعبير عن الحماس'],
    nieder: ['Enttäuschung ausdrücken', 'التعبير عن خيبة الأمل'],
    vor: ['Hoffnung ausdrücken', 'التعبير عن الأمل'],
    vorschlag: ['Vorschläge machen, zustimmen, ablehnen', 'الاقتراح والموافقة والرفض'],
    dativ: ['Verben mit Dativ und Akkusativ', 'أفعال مع المفعول غير المباشر والمباشر']
  },

  /* Rollenspiele: Sie spielen B. d = zwei Sätze, die an dieser Stelle NICHT passen */
  gespraeche: [
    {
      titel: 'Das Fußballspiel im Fernsehen', titelAr: 'مباراة كرة القدم في التلفزيون', a: 'Ahmed', b: 'Sie',
      sit: 'Sie sehen mit Ihrem Freund Ahmed das Spiel Ägypten gegen Ghana im Fernsehen.', sitAr: 'تشاهد مع صديقك أحمد مباراة مصر ضدّ غانا في التلفزيون.',
      zeilen: [
        { p: 'a', de: 'Gleich geht es los! Was denkst du, gewinnen wir heute?', ar: 'ستبدأ حالًا! ما رأيك، هل سنفوز اليوم؟' },
        { p: 'b', de: 'Ich habe ein gutes Gefühl! Ich hoffe, dass wir gewinnen.', ar: 'عندي شعور جيد! أتمنّى أن نفوز.', d: ['Tut mir leid, ich habe keine Matte.', 'Ich bastle eine Kette.'] },
        { p: 'a', de: 'Oh nein! Ghana hat ein Tor geschossen. 0:1!', ar: 'لا! غانا أحرزت هدفًا. 0:1!' },
        { p: 'b', de: 'Das kann doch nicht wahr sein! Unser Torwart hat geschlafen.', ar: 'هذا لا يمكن أن يكون حقيقيًّا! حارسنا كان نائمًا.', d: ['So toll! Das war großartig!', 'Einverstanden, das passt mir gut.'] },
        { p: 'a', de: 'Aber es sind noch 60 Minuten. Wir haben noch Hoffnung.', ar: 'لكن ما زالت هناك 60 دقيقة. ما زال عندنا أمل.' },
        { p: 'b', de: 'Genau. Salah spielt heute sehr gut. Er schafft es bestimmt.', ar: 'بالضبط. صلاح يلعب جيدًا جدًّا اليوم. سينجح بالتأكيد.', d: ['Genau. Ich brauche eine Taucherbrille.', 'Genau. Das Gasthaus ist im Tal.'] },
        { p: 'a', de: 'Tor! Tor! Salah! 1:1 und gleich danach 2:1!', ar: 'هدف! هدف! صلاح! 1:1 وبعدها مباشرة 2:1!' },
        { p: 'b', de: 'Wahnsinn! Unglaublich – einfach genial!', ar: 'جنون! لا يُصدَّق – عبقريّ ببساطة!', d: ['So ein Mist! Das ist eine Katastrophe.', 'Tut mir leid, ich habe keine Lust.'] },
        { p: 'a', de: 'Das Spiel ist aus! Wir haben gewonnen!', ar: 'انتهت المباراة! لقد فزنا!' },
        { p: 'b', de: 'Das war wahnsinnig gut! Salah ist wirklich ein Vorbild.', ar: 'كان ذلك جيدًا بشكل جنونيّ! صلاح حقًّا قدوة.', d: ['Das nächste Mal klappt es bestimmt.', 'Das Spiel fällt leider aus.'] }
      ]
    },
    {
      titel: 'Eine Radtour planen', titelAr: 'التخطيط لرحلة بالدرّاجة', a: 'Lisa', b: 'Sie',
      sit: 'Ihre Kollegin Lisa möchte am Wochenende mit Ihnen Sport machen. Sie machen Vorschläge, stimmen zu oder lehnen ab.', sitAr: 'زميلتك ليزا تريد أن تمارس الرياضة معك في نهاية الأسبوع. تقترحان وتوافقان أو ترفضان.',
      zeilen: [
        { p: 'a', de: 'Was denkst du, sollen wir am Samstag zusammen Sport machen?', ar: 'ما رأيك، هل نمارس الرياضة معًا يوم السبت؟' },
        { p: 'b', de: 'Gute Idee! Ich habe da einen Vorschlag: Wir machen eine Radtour.', ar: 'فكرة جيدة! عندي اقتراح: نقوم برحلة بالدرّاجة.', d: ['So ein Mist! Wir haben verloren.', 'Gute Idee! Ich habe einen Cousin.'] },
        { p: 'a', de: 'Am Samstag kann ich leider nicht. Da besuche ich meine Eltern.', ar: 'يوم السبت لا أستطيع للأسف. أزور والديّ.' },
        { p: 'b', de: 'Schade. Und am Sonntag? Geht es da?', ar: 'خسارة. ويوم الأحد؟ هل يناسبك؟', d: ['Wahnsinn! Das war großartig!', 'Schade. Ich habe eine Taucherbrille.'] },
        { p: 'a', de: 'Ja, am Sonntag passt es mir gut. Wohin wollen wir fahren?', ar: 'نعم، يوم الأحد يناسبني جيدًا. إلى أين نريد أن نذهب؟' },
        { p: 'b', de: 'Wir könnten am Fluss entlang zum See fahren. Die Strecke ist 30 Kilometer lang.', ar: 'يمكننا أن نسير على طول النهر إلى البحيرة. المسافة 30 كيلومترًا.', d: ['Wir könnten 3:0 gewinnen.', 'Wir könnten die Kette zurückgeben.'] },
        { p: 'a', de: '30 Kilometer? Das ist viel. Ich habe nicht genug Kondition.', ar: '30 كيلومترًا؟ هذا كثير. ليست عندي لياقة كافية.' },
        { p: 'b', de: 'Kein Problem, wir machen viele Pausen. Am See gibt es ein Gasthaus.', ar: 'لا مشكلة، سنأخذ استراحات كثيرة. عند البحيرة يوجد نُزُل.', d: ['Kein Problem, ich tauche im Roten Meer.', 'Kein Problem, der Kanton ist groß.'] },
        { p: 'a', de: 'Okay, einverstanden. Und wenn es regnet?', ar: 'حسنًا، موافقة. وإذا أمطرت؟' },
        { p: 'b', de: 'Der Wetterbericht sagt, es bleibt trocken. Ich hole dich um neun Uhr ab.', ar: 'نشرة الطقس تقول إنّ الجوّ سيبقى جافًّا. سأمرّ عليك الساعة التاسعة.', d: ['Das Tor war unglaublich.', 'Mein Sohn kauft viele Fanartikel.'] }
      ]
    },
    {
      titel: 'Im Kletterpark', titelAr: 'في حديقة التسلّق', a: 'Trainer', b: 'Sie',
      sit: 'Sie sind mit Ihrem Sohn zum ersten Mal im Kletterpark. Sie haben keine Ausrüstung und sprechen mit dem Trainer.', sitAr: 'أنت مع ابنك لأوّل مرّة في حديقة التسلّق. ليست معكما أدوات وتتحدّث مع المدرّب.',
      zeilen: [
        { p: 'a', de: 'Hallo! Sind Sie zum ersten Mal hier?', ar: 'مرحبًا! هل أنتم هنا لأوّل مرّة؟' },
        { p: 'b', de: 'Ja. Wir haben keine Helme und keine Klettergurte. Können Sie uns welche leihen?', ar: 'نعم. ليست معنا خوذات ولا أحزمة تسلّق. هل يمكنك أن تعيرنا بعضها؟', d: ['Ja. Wir haben das Spiel verloren.', 'Ja. Wir haben 26 Kantone.'] },
        { p: 'a', de: 'Natürlich, wir leihen sie Ihnen gern. Das kostet fünf Euro pro Person.', ar: 'طبعًا، نعيركم إيّاها بكل سرور. هذا يكلّف خمسة يورو للشخص.' },
        { p: 'b', de: 'Gut. Können Sie meinem Sohn die Regeln erklären? Er ist erst zehn.', ar: 'جيد. هل يمكنك أن تشرح لابني القواعد؟ عمره عشر سنوات فقط.', d: ['Gut. Können Sie meinem Sohn ein Tor schießen?', 'Gut. Ist das Gasthaus im Nebel?'] },
        { p: 'a', de: 'Klar, ich erkläre sie ihm. Regel Nummer eins: Der Helm bleibt immer auf dem Kopf.', ar: 'طبعًا، سأشرحها له. القاعدة رقم واحد: الخوذة تبقى دائمًا على الرأس.' },
        { p: 'b', de: 'Verstanden. Und wie lange dürfen wir klettern?', ar: 'فهمت. وإلى متى يُسمح لنا بالتسلّق؟', d: ['Verstanden. Wem hast du die Kette geschenkt?', 'Verstanden. So ein Mist!'] },
        { p: 'a', de: 'Zwei Stunden. Danach geben Sie mir die Sachen bitte zurück.', ar: 'ساعتين. بعد ذلك أعيدوا لي الأشياء من فضلكم.' },
        { p: 'b', de: 'Natürlich, wir geben sie Ihnen um vier Uhr zurück.', ar: 'طبعًا، سنعيدها لك الساعة الرابعة.', d: ['Natürlich, wir surfen im Tal.', 'Natürlich, der Staat bezahlt die Schule.'] },
        { p: 'a', de: 'Viel Spaß! Und keine Angst, wir passen auf.', ar: 'استمتعوا! ولا تخافوا، نحن ننتبه.' },
        { p: 'b', de: 'Danke! Mein Sohn freut sich sehr. Er will ein großer Kletterer werden.', ar: 'شكرًا! ابني فرحان جدًّا. يريد أن يصبح متسلّقًا كبيرًا.', d: ['Danke! Das Spiel ist leider ausgefallen.', 'Danke! Ich habe keine Hoffnung mehr.'] }
      ]
    },
    {
      titel: 'Anmeldung im Sportverein', titelAr: 'التسجيل في النادي الرياضيّ', a: 'Herr Fischer', b: 'Sie',
      sit: 'Sie möchten sich im Sportverein anmelden. Sie sprechen mit Herrn Fischer vom Verein.', sitAr: 'تريد أن تسجّل في النادي الرياضيّ. تتحدّث مع السيد فيشر من النادي.',
      zeilen: [
        { p: 'a', de: 'Guten Abend! Was kann ich für Sie tun?', ar: 'مساء الخير! ماذا يمكنني أن أفعل لك؟' },
        { p: 'b', de: 'Guten Abend! Ich möchte mich mehr bewegen. Welche Sportarten bieten Sie an?', ar: 'مساء الخير! أريد أن أتحرّك أكثر. أيّ أنواع الرياضة تقدّمون؟', d: ['Guten Abend! Ich möchte eine Höhle bewachen.', 'Guten Abend! Wahnsinn, wir haben gewonnen!'] },
        { p: 'a', de: 'Fußball, Volleyball, Schwimmen und Yoga. Was machen Sie gern?', ar: 'كرة القدم والكرة الطائرة والسباحة واليوغا. ماذا تحبّ أن تمارس؟' },
        { p: 'b', de: 'Ich habe in Ägypten Fußball gespielt. Gibt es noch Platz in einer Mannschaft?', ar: 'لعبت كرة القدم في مصر. هل يوجد مكان في فريق؟', d: ['Ich habe einen Cousin in der Schweiz.', 'Ich habe ein Surfbrett im Tal.'] },
        { p: 'a', de: 'Ja, in der Mannschaft für Erwachsene. Training ist dienstags und donnerstags um 19 Uhr.', ar: 'نعم، في فريق الكبار. التدريب يومي الثلاثاء والخميس الساعة السابعة مساءً.' },
        { p: 'b', de: 'Dienstag passt mir gut, aber am Donnerstag arbeite ich lange. Ist das ein Problem?', ar: 'الثلاثاء يناسبني جيدًا، لكن يوم الخميس أعمل لوقت متأخّر. هل هذه مشكلة؟', d: ['Unglaublich – einfach genial!', 'Ich verliere meine Taucherbrille.'] },
        { p: 'a', de: 'Nein, kein Problem. Wichtig ist, dass Sie Spaß haben.', ar: 'لا، ليست مشكلة. المهمّ أن تستمتع.' },
        { p: 'b', de: 'Super! Was brauche ich für das Training?', ar: 'رائع! ماذا أحتاج للتدريب؟', d: ['Super! Wem haben Sie die Regeln erklärt?', 'So ein Mist! Das ist eine Katastrophe.'] },
        { p: 'a', de: 'Nur Fußballschuhe und Sportkleidung. Den Rest bekommen Sie hier.', ar: 'فقط حذاء كرة قدم وملابس رياضية. الباقي تحصل عليه هنا.' },
        { p: 'b', de: 'Prima. Dann komme ich nächsten Dienstag zum ersten Training.', ar: 'ممتاز. إذن سآتي يوم الثلاثاء القادم إلى أوّل تدريب.', d: ['Prima. Dann reite ich übermorgen in die Höhle.', 'Prima. Das Spiel ist leider ausgefallen.'] }
      ]
    },
    {
      titel: 'Ausflug in den Nationalpark', titelAr: 'رحلة إلى المحميّة الطبيعية', a: 'Mariam', b: 'Sie',
      sit: 'Sie sind in Österreich im Urlaub. Ihre Freundin Mariam wohnt dort. Sie planen zusammen einen Ausflug in den Nationalpark.', sitAr: 'أنت في إجازة في النمسا. صديقتك مريم تسكن هناك. تخطّطان معًا لرحلة إلى المحميّة الطبيعية.',
      zeilen: [
        { p: 'a', de: 'Darf ich etwas vorschlagen? Morgen fahren wir in den Nationalpark.', ar: 'هل يمكنني أن أقترح شيئًا؟ غدًا نذهب إلى المحميّة الطبيعية.' },
        { p: 'b', de: 'Super, das ist eine sehr gute Idee! Wie weit ist er entfernt?', ar: 'رائع، هذه فكرة جيدة جدًّا! كم يبعد؟', d: ['So ein Mist! Wir haben verloren.', 'Super! Wem hast du die Kette gegeben?'] },
        { p: 'a', de: 'Nur 50 Kilometer. Die Anreise mit dem Auto dauert eine Stunde.', ar: '50 كيلومترًا فقط. الطريق بالسيارة يستغرق ساعة.' },
        { p: 'b', de: 'Was kann man dort machen?', ar: 'ماذا يمكن أن يفعل المرء هناك؟', d: ['Wem leihst du deinen Helm?', 'Wer hat das Tor geschossen?'] },
        { p: 'a', de: 'Wir können durch das Tal wandern. Und es gibt eine große Höhle, sie ist faszinierend.', ar: 'يمكننا أن نتمشّى عبر الوادي. ويوجد كهف كبير، إنّه ساحر.' },
        { p: 'b', de: 'Toll! Kann man allein in die Höhle gehen?', ar: 'رائع! هل يمكن الدخول إلى الكهف وحدنا؟', d: ['Toll! Ich bastle eine Laterne.', 'Toll! Salah ist ein Vorbild.'] },
        { p: 'a', de: 'Nein, nur mit einem Führer. In der Höhle ist es dunkel und die Temperatur liegt bei fünf Grad.', ar: 'لا، فقط مع مرشد. في الكهف المكان مظلم ودرجة الحرارة حوالي خمس درجات.' },
        { p: 'b', de: 'Fünf Grad? Dann nehme ich eine warme Jacke mit. Und wie wird das Wetter?', ar: 'خمس درجات؟ إذن سآخذ معي جاكيتًا دافئًا. وكيف سيكون الطقس؟', d: ['Fünf Grad? Das war wahnsinnig gut!', 'Fünf Grad? Mein Cousin spielt Volleyball.'] },
        { p: 'a', de: 'Am Morgen gibt es Nebel, aber dann bleibt es trocken.', ar: 'في الصباح يوجد ضباب، لكن بعد ذلك يبقى الجوّ جافًّا.' },
        { p: 'b', de: 'Okay, das machen wir. Einverstanden!', ar: 'حسنًا، سنفعل ذلك. موافق!', d: ['Das kann doch nicht wahr sein!', 'Tut mir leid, ich habe keine Kondition.'] }
      ]
    }
  ],

  /* Sprechkarten (wie Goethe A2 Sprechen Teil 1): Stichwort → Frage → Musterantwort */
  fragen: [
    { stich: 'Sport?', q: 'Welchen Sport machst du?', qa: 'أيّ رياضة تمارس؟', a: 'Ich spiele Fußball und gehe zweimal pro Woche schwimmen.', aa: 'ألعب كرة القدم وأذهب للسباحة مرّتين في الأسبوع.' },
    { stich: 'Lieblingssportart?', q: 'Was ist deine Lieblingssportart?', qa: 'ما رياضتك المفضّلة؟', a: 'Meine Lieblingssportart ist Volleyball, weil man im Team spielt.', aa: 'رياضتي المفضّلة الكرة الطائرة، لأنّ المرء يلعب في فريق.' },
    { stich: 'Verein?', q: 'Bist du in einem Sportverein?', qa: 'هل أنت في نادٍ رياضيّ؟', a: 'Nein, noch nicht. Aber ich möchte mich bald anmelden.', aa: 'لا، ليس بعد. لكنّي أريد أن أسجّل قريبًا.' },
    { stich: 'Fan?', q: 'Bist du Fan von einer Mannschaft?', qa: 'هل أنت مشجّع لفريق ما؟', a: 'Ja, ich bin ein treuer Fan von Al Ahly.', aa: 'نعم، أنا مشجّع وفيّ للأهلي.' },
    { stich: 'Vorbild?', q: 'Hast du ein Vorbild im Sport?', qa: 'هل عندك قدوة في الرياضة؟', a: 'Ja, Mohamed Salah. Er arbeitet hart und ist sehr sympathisch.', aa: 'نعم، محمد صلاح. يعمل بجدّ ولطيف جدًّا.' },
    { stich: 'Draußen?', q: 'Welchen Sport machst du gern draußen?', qa: 'أيّ رياضة تحبّ أن تمارس في الخارج؟', a: 'Ich fahre gern Rad und mache Wanderungen.', aa: 'أحبّ ركوب الدرّاجة والقيام بجولات مشي.' },
    { stich: 'Kondition?', q: 'Hast du eine gute Kondition?', qa: 'هل لياقتك جيدة؟', a: 'Nicht so gut. Deshalb laufe ich jetzt jeden Morgen.', aa: 'ليست جيدة جدًّا. لذلك أجري الآن كل صباح.' },
    { stich: 'Entspannen?', q: 'Wie entspannst du dich?', qa: 'كيف تسترخي؟', a: 'Ich entspanne mich beim Schwimmen oder beim Yoga.', aa: 'أسترخي أثناء السباحة أو اليوغا.' },
    { stich: 'Meer?', q: 'Was kann man in Ägypten am Meer machen?', qa: 'ماذا يمكن أن يفعل المرء عند البحر في مصر؟', a: 'Man kann im Roten Meer tauchen und in Hurghada surfen.', aa: 'يمكن الغوص في البحر الأحمر وركوب الأمواج في الغردقة.' },
    { stich: 'Gewonnen?', q: 'Was sagst du, wenn deine Mannschaft gewinnt?', qa: 'ماذا تقول عندما يفوز فريقك؟', a: 'Ich sage: „Wahnsinn! Das war großartig!“', aa: 'أقول: «جنون! كان ذلك رائعًا!»' },
    { stich: 'Verloren?', q: 'Was sagst du, wenn deine Mannschaft verliert?', qa: 'ماذا تقول عندما يخسر فريقك؟', a: 'Ich sage: „So ein Mist! Aber das nächste Mal klappt es bestimmt.“', aa: 'أقول: «يا للأسف! لكن المرّة القادمة سينجح الأمر بالتأكيد.»' },
    { stich: 'Wochenende?', q: 'Was sollen wir am Wochenende machen?', qa: 'ماذا نفعل في نهاية الأسبوع؟', a: 'Wir könnten eine Radtour machen. Was denkst du?', aa: 'يمكننا أن نقوم برحلة بالدرّاجة. ما رأيك؟' },
    { stich: 'Wetter?', q: 'Bei welchem Wetter machst du keinen Sport draußen?', qa: 'في أيّ طقس لا تمارس الرياضة في الخارج؟', a: 'Wenn es stark regnet oder Nebel gibt, bleibe ich lieber zu Hause.', aa: 'عندما تمطر بقوّة أو يكون هناك ضباب، أفضّل البقاء في البيت.' },
    { stich: 'Sport im Fernsehen?', q: 'Siehst du Sport im Fernsehen?', qa: 'هل تشاهد الرياضة في التلفزيون؟', a: 'Ja, ich sehe jedes Wochenende Fußball mit meinen Freunden.', aa: 'نعم، أشاهد كرة القدم كل نهاية أسبوع مع أصدقائي.' },
    { stich: 'Gesundheit?', q: 'Was machst du für deine Gesundheit?', qa: 'ماذا تفعل من أجل صحّتك؟', a: 'Ich bewege mich viel, esse wenig Zucker und schlafe genug.', aa: 'أتحرّك كثيرًا وآكل قليلًا من السكّر وأنام بما يكفي.' }
  ],

  /* Situationen für die Kapitelprüfung: a = richtige Wendung (= Eintrag in w), d = 3 Ablenker, die in der Situation NICHT passen */
  sit: [
    { a: 'So toll!', d: ['So ein Mist!', 'Tut mir leid, ich habe keine Zeit.', 'Darf ich etwas vorschlagen?'], s: 'Ihre Freundin erzählt: „Ich habe die Prüfung mit 100 Punkten bestanden!“', sa: 'صديقتك تحكي: «نجحت في الامتحان بـ 100 نقطة!»' },
    { a: 'Unglaublich – einfach genial!', d: ['Das kann doch nicht wahr sein!', 'Wollen wir nicht lieber schwimmen gehen?', 'Tut mir leid, ich habe keine Zeit.'], s: 'Ein Spieler schießt ein wunderschönes Tor aus 40 Metern. Sie sind begeistert.', sa: 'لاعب يسدّد هدفًا رائعًا من 40 مترًا. أنت متحمّس جدًّا.' },
    { a: 'Ich hoffe, dass wir heute gewinnen.', d: ['So ein Mist!', 'Das kann doch nicht wahr sein!', 'Tut mir leid, ich habe keine Zeit.'], s: 'Das Spiel beginnt in fünf Minuten. Sie sagen, was Sie sich wünschen.', sa: 'المباراة تبدأ بعد خمس دقائق. تقول ما تتمنّاه.' },
    { a: 'Das nächste Mal klappt es bestimmt.', d: ['So toll!', 'Unglaublich – einfach genial!', 'Was denkst du, sollen wir ins Kino gehen?'], s: 'Ihr Sohn hat beim Wettbewerb verloren und ist traurig. Sie möchten ihm Mut machen.', sa: 'ابنك خسر في المسابقة وهو حزين. تريد أن تشجّعه.' },
    { a: 'Das kann doch nicht wahr sein!', d: ['So toll!', 'Einverstanden.', 'Ja, das passt mir gut.'], s: 'Ihre Mannschaft verliert in der letzten Minute 1:2. Sie können es nicht glauben.', sa: 'فريقك يخسر في الدقيقة الأخيرة 1:2. لا تستطيع أن تصدّق.' },
    { a: 'So ein Mist!', d: ['Unglaublich – einfach genial!', 'Einverstanden.', 'So toll!'], s: 'Sie wollten heute Fußball spielen, aber das Spiel fällt wegen Regen aus.', sa: 'كنت تريد أن تلعب كرة القدم اليوم، لكنّ المباراة ملغاة بسبب المطر.' },
    { a: 'Darf ich etwas vorschlagen?', d: ['So ein Mist!', 'Das kann doch nicht wahr sein!', 'Einverstanden.'], s: 'Im Kurs plant man einen Ausflug. Sie haben eine Idee und möchten sie höflich sagen.', sa: 'في الدورة يخطّطون لرحلة. عندك فكرة وتريد أن تقولها بأدب.' },
    { a: 'Was denkst du, sollen wir ins Kino gehen?', d: ['So ein Mist!', 'Unglaublich – einfach genial!', 'Das nächste Mal klappt es bestimmt.'], s: 'Sie möchten heute Abend mit einem Freund einen Film sehen und fragen ihn nach seiner Meinung.', sa: 'تريد الليلة أن تشاهد فيلمًا مع صديق وتسأله عن رأيه.' },
    { a: 'Einverstanden.', d: ['So ein Mist!', 'Das kann doch nicht wahr sein!', 'Tut mir leid, ich habe keine Zeit.'], s: 'Ihr Kollege sagt: „Wir treffen uns um acht Uhr am Bahnhof.“ Das finden Sie gut.', sa: 'زميلك يقول: «نلتقي الساعة الثامنة في المحطّة.» تجد ذلك جيدًا.' },
    { a: 'Ja, das passt mir gut.', d: ['Tut mir leid, ich habe keine Zeit.', 'So ein Mist!', 'Das kann doch nicht wahr sein!'], s: 'Die Ärztin fragt: „Geht es am Dienstag um zehn Uhr?“ Sie haben da Zeit.', sa: 'الطبيبة تسأل: «هل يناسبك الثلاثاء الساعة العاشرة؟» عندك وقت حينها.' },
    { a: 'Tut mir leid, ich habe keine Zeit.', d: ['Einverstanden.', 'Ja, das passt mir gut.', 'So toll!'], s: 'Ein Freund fragt: „Kommst du heute mit ins Stadion?“ Aber Sie müssen arbeiten.', sa: 'صديق يسأل: «هل تأتي معي اليوم إلى الملعب؟» لكن يجب أن تعمل.' },
    { a: 'Wollen wir nicht lieber schwimmen gehen?', d: ['Einverstanden.', 'So ein Mist!', 'Unglaublich – einfach genial!'], s: 'Ihre Freundin möchte joggen, aber es ist sehr heiß. Sie haben eine andere Idee.', sa: 'صديقتك تريد أن تجري، لكنّ الجوّ حارّ جدًّا. عندك فكرة أخرى.' }
  ],

  /* Lückentexte für die Kapitelprüfung: (n:Lösung) im Text, bank = Auswahl für alle Lücken (jedes Wort passt nur an EINE Stelle) */
  texte: [
    {
      titel: 'Mein Sportverein', titelAr: 'ناديّ الرياضيّ',
      text: 'Seit einem Jahr bin ich im (1:Sportverein). Ich spiele Fußball in einer (2:Mannschaft) mit Leuten aus zehn Ländern.\nAm Anfang hatte ich keine (3:Kondition), aber jetzt laufe ich 90 Minuten.\nLetzte Woche haben wir 0:3 (4:verloren). Das war eine große Enttäuschung.\n(5:Trotzdem) haben wir gefeiert, denn wir sind ein tolles Team!',
      bank: ['Kondition', 'Mannschaft', 'Nebel', 'Sportverein', 'Trotzdem', 'Tal', 'verloren']
    },
    {
      titel: 'Ein Tag in den Bergen', titelAr: 'يوم في الجبال',
      text: 'Am Sonntag haben wir eine (1:Wanderung) gemacht. Der Nationalpark ist nur 30 Kilometer (2:entfernt).\nWir sind durch ein schönes (3:Tal) gelaufen. Dann waren wir mit einem (4:Führer) in einer Höhle.\nDort war es kalt: Die (5:Temperatur) lag bei sechs Grad. Am Abend haben wir in einem (6:Gasthaus) gegessen.',
      bank: ['entfernt', 'Führer', 'Gasthaus', 'Paddel', 'Tal', 'Temperatur', 'treu', 'Wanderung']
    }
  ]
};
