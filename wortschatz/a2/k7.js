/* Wortschatztrainer – Netzwerk neu A2, Kapitel 7 „Ganz schön mobil“
   Quellen: Übungsbuch Lernwortschatz S. 96–97 + Kursbuch „kurz und klar“ S. 89.
   Schwerpunkt Sprechen: 5 Rollenspiele (gespraeche), 15 Sprechkarten (fragen), Dialoge.
   t: n = Nomen, v = Verb, x = Wort, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe (nie Ablenker füreinander) */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['a2-7'] = {
  kurs: 'a2', k: 7, titel: 'Ganz schön mobil', quelle: 'Lernwortschatz (ÜB S. 96–97) · kurz und klar (KB S. 89)',
  gruppen: [
    { de: 'Verkehr in der Stadt', ar: 'المرور في المدينة' },
    { de: 'rund ums Auto', ar: 'كل ما يتعلّق بالسيارة' },
    { de: 'im Zug und im Flugzeug', ar: 'في القطار والطائرة' },
    { de: 'einen Weg beschreiben', ar: 'وصف الطريق' },
    { de: 'einen Service nutzen, von Untersuchungen berichten', ar: 'استخدام خدمة والحديث عن دراسات' },
    { de: 'Redemittel: Informationen erfragen, die Meinung sagen', ar: 'تعبيرات: الاستعلام والتعبير عن الرأي' },
    { de: 'andere wichtige Wörter und Wendungen', ar: 'كلمات وعبارات مهمة أخرى' }
  ],
  w: [
    // 0 Verkehr in der Stadt
    { g: 0, t: 'n', de: 'das E-Bike', pl: 'die E-Bikes', ar: 'الدراجة الكهربائية', s: 'Mit dem {E-Bike} fahre ich ohne Mühe den Berg hoch.', sa: 'بالدراجة الكهربائية أصعد الجبل بدون تعب.' },
    { g: 0, t: 'v', de: 'abstellen', f: 'ab|stellen, hat abgestellt', ar: 'يركن (يضع في مكان)', s: 'Ich {stelle} mein Fahrrad vor dem Haus {ab}.', sa: 'أركن دراجتي أمام البيت.' },
    { g: 0, t: 'n', de: 'die Fahrt', pl: 'die Fahrten', ar: 'الرحلة (المشوار)', s: 'Die {Fahrt} mit dem Bus dauert 20 Minuten.', sa: 'المشوار بالحافلة يستغرق 20 دقيقة.' },
    { g: 0, t: 'x', de: 'flexibel', ar: 'مرِن', s: 'Mit dem Auto bin ich {flexibel}. Ich kann fahren, wann ich will.', sa: 'بالسيارة أكون مرنًا. أستطيع أن أسافر متى أريد.' },
    { g: 0, t: 'n', de: 'die Linie', pl: 'die Linien', ar: 'الخطّ (خطّ المواصلات)', s: 'Nehmen Sie die {Linie} 4 bis zum Hauptbahnhof.', sa: 'خذ الخطّ رقم 4 حتى المحطّة الرئيسية.' },
    { g: 0, t: 'n', de: 'der Radfahrer', pl: 'die Radfahrer', ar: 'راكب الدراجة', s: 'Der {Radfahrer} fährt auf dem Radweg.', sa: 'راكب الدراجة يسير على مسار الدراجات.' },
    { g: 0, t: 'n', de: 'der Radweg', pl: 'die Radwege', ar: 'مسار الدراجات', s: 'Fahrräder fahren auf dem {Radweg}, nicht auf der Straße.', sa: 'الدراجات تسير على مسار الدراجات، لا في الشارع.' },
    { g: 0, t: 'n', de: 'die Seilbahn', pl: 'die Seilbahnen', ar: 'التلفريك', s: 'Mit der {Seilbahn} fahren wir auf den Berg.', sa: 'بالتلفريك نصعد إلى الجبل.' },
    { g: 0, t: 'n', de: 'das Chaos', f: 'nur Singular', ar: 'الفوضى', s: 'Die Ampel ist kaputt. Auf der Kreuzung ist totales {Chaos}.', sa: 'الإشارة معطّلة. في التقاطع فوضى كاملة.' },
    { g: 0, t: 'n', de: 'der Stau', pl: 'die Staus', f: 'im Stau stehen', ar: 'الزحام المروريّ', s: 'Ich komme zu spät, ich stehe im {Stau}.', sa: 'سأتأخّر، أنا عالق في الزحام.' },
    { g: 0, t: 'n', de: 'die Luft', f: 'nur Singular', ar: 'الهواء', s: 'Wegen der vielen Autos ist die {Luft} in der Stadt schlecht.', sa: 'بسبب السيارات الكثيرة يكون الهواء في المدينة سيئًا.' },
    { g: 0, t: 'w', de: 'in Zukunft', ar: 'في المستقبل', s: 'In {Zukunft} fahre ich mit dem Fahrrad zur Arbeit.', sa: 'في المستقبل سأذهب إلى العمل بالدراجة.' },
    { g: 0, t: 'v', de: 'reduzieren', f: 'hat reduziert', ar: 'يقلّل', s: 'Die Stadt will den Verkehr im Zentrum {reduzieren}.', sa: 'المدينة تريد أن تقلّل حركة المرور في المركز.', konj: { ich: 'reduziere', du: 'reduzierst', er: 'reduziert', Sie: 'reduzieren' } },
    { g: 0, t: 'x', de: 'umweltfreundlich', ar: 'صديق للبيئة', s: 'Fahrrad fahren ist {umweltfreundlich}.', sa: 'ركوب الدراجة صديق للبيئة.' },
    { g: 0, t: 'n', de: 'die Großstadt', pl: 'die Großstädte', ar: 'المدينة الكبيرة', s: 'Kairo ist eine {Großstadt} mit über 20 Millionen Menschen.', sa: 'القاهرة مدينة كبيرة يعيش فيها أكثر من 20 مليون إنسان.' },
    { g: 0, t: 'n', de: 'die Innenstadt', pl: 'die Innenstädte', ar: 'وسط المدينة', s: 'In der {Innenstadt} gibt es viele Geschäfte.', sa: 'في وسط المدينة توجد محلّات كثيرة.' },
    { g: 0, t: 'n', de: 'die Kombination', pl: 'die Kombinationen', ar: 'المزج (الجمع بين)', s: 'Ich fahre mit dem Rad zum Bahnhof und dann mit dem Zug. Die {Kombination} ist super.', sa: 'أذهب بالدراجة إلى المحطّة ثمّ بالقطار. الجمع بينهما رائع.' },
    { g: 0, t: 'n', de: 'die Konsequenz', pl: 'die Konsequenzen', ar: 'العاقبة', s: 'Zu viele Autos haben eine {Konsequenz}: schlechte Luft.', sa: 'كثرة السيارات لها عاقبة: هواء سيّئ.' },
    { g: 0, t: 'n', de: 'das Konzept', pl: 'die Konzepte', ar: 'الخطّة (المفهوم)', s: 'Die Stadt hat ein neues {Konzept} für den Verkehr.', sa: 'المدينة عندها خطّة جديدة للمرور.' },

    // 1 rund ums Auto
    { g: 1, t: 'n', de: 'das Fahrzeug', pl: 'die Fahrzeuge', ar: 'المركبة', s: 'Autos, Busse und Motorräder sind {Fahrzeuge}.', sa: 'السيارات والحافلات والدرّاجات النارية مركبات.' },
    { g: 1, t: 'n', de: 'das Kfz', pl: 'die Kfz', f: 'kurz für: das Kraftfahrzeug', ar: 'المركبة الآلية (اختصارًا)', s: 'Für jedes {Kfz} braucht man in Deutschland eine Versicherung.', sa: 'في ألمانيا تحتاج كل مركبة آلية إلى تأمين.' },
    { g: 1, t: 'n', de: 'der Pkw', pl: 'die Pkws', f: 'kurz für: Personenkraftwagen = Auto', ar: 'سيارة الركّاب', s: 'Ein {Pkw} hat meistens fünf Plätze.', sa: 'سيارة الركّاب لها غالبًا خمسة مقاعد.' },
    { g: 1, t: 'n', de: 'das Kennzeichen', pl: 'die Kennzeichen', ar: 'لوحة الأرقام', s: 'Das Auto hat das {Kennzeichen} H-AB 123.', sa: 'السيارة رقم لوحتها H-AB 123.' },
    { g: 1, t: 'n', de: 'der Motor', pl: 'die Motoren', ar: 'المحرّك', s: 'Der {Motor} macht komische Geräusche. Ich muss in die Werkstatt.', sa: 'المحرّك يُصدر أصواتًا غريبة. يجب أن أذهب إلى الورشة.' },
    { g: 1, t: 'n', de: 'der Reifen', pl: 'die Reifen', ar: 'الإطار (الكاوتش)', s: 'Ein Auto hat vier {Reifen}.', sa: 'للسيارة أربعة إطارات.' },
    { g: 1, t: 'n', de: 'die Panne', pl: 'die Pannen', ar: 'العطل (في الطريق)', s: 'Mein Auto ist auf der Autobahn stehen geblieben. Ich habe eine {Panne}.', sa: 'سيارتي توقّفت على الطريق السريع. عندي عطل.' },
    { g: 1, t: 'v', de: 'bremsen', f: 'hat gebremst', ar: 'يفرمل', s: 'Ein Kind läuft auf die Straße. Der Fahrer {bremst} sofort.', sa: 'طفل يجري إلى الشارع. السائق يفرمل فورًا.', konj: { ich: 'bremse', du: 'bremst', er: 'bremst', Sie: 'bremsen' } },
    { g: 1, t: 'n', de: 'die Garage', pl: 'die Garagen', ar: 'المرآب (الجراج)', s: 'In der Nacht steht unser Auto in der {Garage}.', sa: 'في الليل تقف سيّارتنا في الجراج.' },
    { g: 1, t: 'n', de: 'das Navi', pl: 'die Navis', f: 'kurz für: das Navigationsgerät', ar: 'جهاز الملاحة (GPS)', s: 'Ohne {Navi} finde ich den Weg nicht.', sa: 'بدون جهاز الملاحة لا أجد الطريق.' },
    { g: 1, t: 'n', de: 'das Benzin', f: 'nur Singular', sg: 'sprit', ar: 'البنزين', s: 'Das Auto braucht sechs Liter {Benzin} auf 100 Kilometer.', sa: 'السيارة تحتاج ستة لترات بنزين لكل 100 كيلومتر.' },
    { g: 1, t: 'n', de: 'der Diesel', f: 'nur Singular', sg: 'sprit', ar: 'الديزل (السولار)', s: 'Lkws fahren meistens mit {Diesel}.', sa: 'الشاحنات تسير غالبًا بالديزل.' },
    { g: 1, t: 'v', de: 'tanken', f: 'hat getankt', ar: 'يملأ الوقود', s: 'Der Tank ist fast leer. Ich muss {tanken}.', sa: 'الخزّان فارغ تقريبًا. يجب أن أملأ الوقود.', konj: { ich: 'tanke', du: 'tankst', er: 'tankt', Sie: 'tanken' } },
    { g: 1, t: 'n', de: 'die Tankstelle', pl: 'die Tankstellen', ar: 'محطّة الوقود', s: 'An der {Tankstelle} kann man auch Brot kaufen.', sa: 'في محطّة الوقود يمكن شراء الخبز أيضًا.' },
    { g: 1, t: 'v', de: 'parken', f: 'hat geparkt', ar: 'يركن (السيارة)', s: 'Hier darf man nicht {parken}.', sa: 'هنا لا يجوز ركن السيارة.', konj: { ich: 'parke', du: 'parkst', er: 'parkt', Sie: 'parken' } },
    { g: 1, t: 'n', de: 'das Parkhaus', pl: 'die Parkhäuser', sg: 'park', ar: 'مبنى المواقف (الجراج متعدّد الطوابق)', s: 'In der Innenstadt parke ich im {Parkhaus}, es hat fünf Etagen.', sa: 'في وسط المدينة أركن في مبنى المواقف، فيه خمسة طوابق.' },
    { g: 1, t: 'n', de: 'der Parkplatz', pl: 'die Parkplätze', sg: 'park', ar: 'موقف السيارات', s: 'Ich suche schon 20 Minuten einen {Parkplatz}.', sa: 'أبحث منذ 20 دقيقة عن مكان لركن السيارة.' },
    { g: 1, t: 'n', de: 'der TÜV', f: 'nur Singular', ar: 'الفحص الفنيّ للسيارات', s: 'Alle zwei Jahre muss das Auto zum {TÜV}.', sa: 'كل سنتين يجب أن تذهب السيارة إلى الفحص الفنيّ.' },
    { g: 1, t: 'x', de: 'versichert', ar: 'مؤمَّن عليه', s: 'Ist dein Auto {versichert}? – Ja, natürlich.', sa: 'هل سيارتك مؤمَّن عليها؟ – نعم، طبعًا.' },
    { g: 1, t: 'n', de: 'die Versicherung', pl: 'die Versicherungen', ar: 'التأمين', s: 'Nach dem Unfall hat die {Versicherung} alles bezahlt.', sa: 'بعد الحادث دفع التأمين كل شيء.' },

    // 2 im Zug und im Flugzeug
    { g: 2, t: 'n', de: 'die Zugfahrt', pl: 'die Zugfahrten', ar: 'الرحلة بالقطار', s: 'Die {Zugfahrt} von Hamburg nach München dauert sechs Stunden.', sa: 'الرحلة بالقطار من هامبورغ إلى ميونخ تستغرق ست ساعات.' },
    { g: 2, t: 'n', de: 'das Bordbistro', pl: 'die Bordbistros', ar: 'مقهى القطار', s: 'Im {Bordbistro} kann man Kaffee und Brötchen kaufen.', sa: 'في مقهى القطار يمكن شراء القهوة والخبز.' },
    { g: 2, t: 'n', de: 'das Kinderabteil', pl: 'die Kinderabteile', ar: 'مقصورة الأطفال', s: 'Wir reisen mit zwei kleinen Kindern. Wir sitzen im {Kinderabteil}.', sa: 'نسافر مع طفلين صغيرين. نجلس في مقصورة الأطفال.' },
    { g: 2, t: 'n', de: 'die Monatskarte', pl: 'die Monatskarten', ar: 'الاشتراك الشهريّ', s: 'Mit der {Monatskarte} kann ich einen Monat lang Bus fahren.', sa: 'بالاشتراك الشهريّ أستطيع أن أركب الحافلة شهرًا كاملًا.' },
    { g: 2, t: 'n', de: 'die Platzreservierung', pl: 'die Platzreservierungen', ar: 'حجز المقعد', s: 'Der Zug ist immer voll. Eine {Platzreservierung} ist sinnvoll.', sa: 'القطار ممتلئ دائمًا. حجز المقعد أمر منطقيّ.' },
    { g: 2, t: 'v', de: 'pendeln', f: 'ist gependelt', ar: 'يتنقّل يوميًّا (بين السكن والعمل)', s: 'Ich wohne in Hildesheim und {pendle} jeden Tag nach Hannover.', sa: 'أسكن في هيلدسهايم وأتنقّل كل يوم إلى هانوفر.', konj: { ich: 'pendle', du: 'pendelst', er: 'pendelt', Sie: 'pendeln' } },
    { g: 2, t: 'v', de: 'brauchen', f: 'Wie lange brauchst du zur Arbeit?', ar: 'يستغرق (وقتًا)', s: 'Wie lange {brauchst} du zur Arbeit? – Eine halbe Stunde.', sa: 'كم يستغرق طريقك إلى العمل؟ – نصف ساعة.', konj: { ich: 'brauche', du: 'brauchst', er: 'braucht', Sie: 'brauchen' } },
    { g: 2, t: 'v', de: 'weiterfahren', f: 'weiter|fahren, er fährt weiter, ist weitergefahren', ar: 'يواصل السير', s: 'Der Zug steht schon 20 Minuten. Wann {fährt} er endlich {weiter}?', sa: 'القطار متوقّف منذ 20 دقيقة. متى سيواصل السير أخيرًا؟' },
    { g: 2, t: 'v', de: 'abfliegen', f: 'ab|fliegen, er fliegt ab, ist abgeflogen', ar: 'تُقلع (الطائرة)', s: 'Das Flugzeug nach Kairo {fliegt} um 14 Uhr {ab}.', sa: 'الطائرة إلى القاهرة تُقلع الساعة الثانية ظهرًا.' },
    { g: 2, t: 'n', de: 'der Abflug', pl: 'die Abflüge', ar: 'الإقلاع (موعد المغادرة)', s: 'Bitte seien Sie zwei Stunden vor dem {Abflug} am Flughafen.', sa: 'من فضلك كن في المطار قبل الإقلاع بساعتين.' },
    { g: 2, t: 'v', de: 'buchen', f: 'hat gebucht', ar: 'يحجز', s: 'Ich {buche} den Flug im Internet.', sa: 'أحجز الرحلة على الإنترنت.', konj: { ich: 'buche', du: 'buchst', er: 'bucht', Sie: 'buchen' } },
    { g: 2, t: 'v', de: 'landen', f: 'ist gelandet', ar: 'تهبط (الطائرة)', s: 'Das Flugzeug {landet} um 19 Uhr in Kairo.', sa: 'الطائرة تهبط الساعة السابعة مساءً في القاهرة.', konj: { ich: 'lande', du: 'landest', er: 'landet', Sie: 'landen' } },

    // 3 einen Weg beschreiben
    { g: 3, t: 'n', de: 'die Beschreibung', pl: 'die Beschreibungen', ar: 'الوصف', s: 'Danke für die gute {Beschreibung}! Ich habe den Weg sofort gefunden.', sa: 'شكرًا على الوصف الجيد! وجدت الطريق فورًا.' },
    { g: 3, t: 'x', de: 'an … vorbei', f: '+ Dativ', ar: 'مرورًا بـ', s: 'Gehen Sie {an} der Post {vorbei} und dann links.', sa: 'امشِ مرورًا بمكتب البريد ثمّ إلى اليسار.' },
    { g: 3, t: 'x', de: 'gegenüber von', f: '+ Dativ', ar: 'مقابل', s: 'Die Apotheke ist {gegenüber} vom Bahnhof.', sa: 'الصيدلية مقابل المحطّة.' },
    { g: 3, t: 'x', de: 'dorthin', ar: 'إلى هناك', s: 'Das Museum ist toll. Wie komme ich {dorthin}?', sa: 'المتحف رائع. كيف أصل إلى هناك؟' },
    { g: 3, t: 'n', de: 'die Richtung', pl: 'die Richtungen', ar: 'الاتّجاه', s: 'Sie fahren in die falsche {Richtung}. Der Bahnhof ist dort hinten.', sa: 'أنت تسير في الاتّجاه الخاطئ. المحطّة هناك في الخلف.' },
    { g: 3, t: 'x', de: 'vorwärts', sg: 'richtung', ar: 'إلى الأمام', s: 'Fahr ein bisschen {vorwärts}, dann haben wir mehr Platz hinter dem Auto.', sa: 'تقدّم قليلًا إلى الأمام، فيصبح لنا مكان أكثر خلف السيارة.' },
    { g: 3, t: 'x', de: 'rückwärts', sg: 'richtung', ar: 'إلى الخلف', s: 'Beim Einparken fährt man oft {rückwärts}.', sa: 'عند ركن السيارة يرجع المرء غالبًا إلى الخلف.' },
    { g: 3, t: 'w', de: 'Geh immer geradeaus.', ar: 'امشِ دائمًا إلى الأمام مباشرة.' },
    { g: 3, t: 'v', de: 'vorbeigehen', f: 'vorbei|gehen, er geht vorbei, ist vorbeigegangen', ar: 'يمرّ بـ', s: 'Ich {gehe} jeden Tag an der Bäckerei {vorbei}.', sa: 'أمرّ كل يوم بالمخبز.' },
    { g: 3, t: 'n', de: 'die Kreuzung', pl: 'die Kreuzungen', ar: 'التقاطع', s: 'An der {Kreuzung} biegen Sie rechts ab.', sa: 'عند التقاطع انعطف يمينًا.' },
    { g: 3, t: 'n', de: 'die Ampel', pl: 'die Ampeln', ar: 'إشارة المرور', s: 'Die {Ampel} ist rot. Wir müssen warten.', sa: 'إشارة المرور حمراء. يجب أن ننتظر.' },
    { g: 3, t: 'v', de: 'halten', f: 'er hält, hat gehalten', ar: 'يتوقّف', s: 'Der Bus {hält} direkt vor meinem Haus.', sa: 'الحافلة تتوقّف أمام بيتي مباشرة.', konj: { ich: 'halte', du: 'hältst', er: 'hält', Sie: 'halten' } },

    // 4 einen Service nutzen, von Untersuchungen berichten
    { g: 4, t: 'n', de: 'der Kundenservice', pl: 'die Kundenservices', ar: 'خدمة العملاء', s: 'Die App funktioniert nicht. Ich rufe den {Kundenservice} an.', sa: 'التطبيق لا يعمل. سأتّصل بخدمة العملاء.' },
    { g: 4, t: 'x', de: 'telefonisch', ar: 'هاتفيًّا', s: 'Sie erreichen uns {telefonisch} von 8 bis 18 Uhr.', sa: 'يمكنكم الوصول إلينا هاتفيًّا من الثامنة حتى السادسة مساءً.' },
    { g: 4, t: 'v', de: 'erreichen', f: 'hat erreicht', ar: 'يصل إلى (يتمكّن من الاتّصال بـ)', s: 'Ich habe dreimal angerufen, aber ich {erreiche} niemanden.', sa: 'اتّصلت ثلاث مرّات، لكنّي لا أستطيع الوصول إلى أحد.', konj: { ich: 'erreiche', du: 'erreichst', er: 'erreicht', Sie: 'erreichen' } },
    { g: 4, t: 'v', de: 'lösen', f: 'hat gelöst · ein Problem lösen', ar: 'يحلّ', s: 'Der Kundenservice hat mein Problem schnell {gelöst}.', sa: 'خدمة العملاء حلّت مشكلتي بسرعة.', konj: { ich: 'löse', du: 'löst', er: 'löst', Sie: 'lösen' } },
    { g: 4, t: 'v', de: 'sich registrieren', f: 'hat sich registriert', ar: 'يسجّل (حسابًا)', s: 'Für die App muss man sich zuerst {registrieren}.', sa: 'لاستخدام التطبيق يجب أن يسجّل المرء أوّلًا.', konj: { ich: 'registriere', du: 'registrierst', er: 'registriert', Sie: 'registrieren' } },
    { g: 4, t: 'n', de: 'die PIN', pl: 'die PINs', ar: 'الرقم السرّيّ', s: 'Geben Sie bitte Ihre {PIN} ein: vier Zahlen.', sa: 'من فضلك أدخل رقمك السرّيّ: أربعة أرقام.' },
    { g: 4, t: 'n', de: 'die Expertin', pl: 'die Expertinnen', ar: 'الخبيرة', s: 'Eine {Expertin} erklärt im Radio, warum es so viele Staus gibt.', sa: 'خبيرة تشرح في الراديو لماذا يوجد زحام كثير.' },
    { g: 4, t: 'n', de: 'das Prozent', pl: 'die Prozente', ar: 'النسبة المئوية', s: '60 {Prozent} der Menschen fahren mit dem Auto zur Arbeit.', sa: '60 بالمئة من الناس يذهبون إلى العمل بالسيارة.' },
    { g: 4, t: 'x', de: 'etwa', ar: 'حوالي', s: '{Etwa} ein Drittel der Schüler kommt mit dem Fahrrad.', sa: 'حوالي ثلث التلاميذ يأتون بالدراجة.' },
    { g: 4, t: 'n', de: 'die Untersuchung', pl: 'die Untersuchungen', ar: 'الدراسة (البحث)', s: 'Eine {Untersuchung} zeigt: Viele Deutsche fahren gern Rad.', sa: 'دراسة تُظهر: كثير من الألمان يحبّون ركوب الدراجة.' },
    { g: 4, t: 'v', de: 'zeigen', f: 'hat gezeigt · Untersuchungen zeigen, dass …', ar: 'يُظهر', s: 'Untersuchungen {zeigen}, dass Radfahren gesund ist.', sa: 'الدراسات تُظهر أنّ ركوب الدراجة صحّيّ.', konj: { ich: 'zeige', du: 'zeigst', er: 'zeigt', Sie: 'zeigen' } },

    // 5 Redemittel (KB „kurz und klar“)
    { g: 5, t: 'w', de: 'Könnten Sie mir sagen, wann der Zug kommt?', ar: 'هل يمكنك أن تقول لي متى يأتي القطار؟' },
    { g: 5, t: 'w', de: 'Wissen Sie, wo die Haltestelle ist?', ar: 'هل تعرف أين المحطّة؟' },
    { g: 5, t: 'w', de: 'Ich möchte gern wissen, ob der Zug pünktlich ist.', ar: 'أودّ أن أعرف هل القطار في موعده.' },
    { g: 5, t: 'w', de: 'Darf ich Sie fragen, wie viel das Ticket kostet?', ar: 'هل يمكنني أن أسألك كم ثمن التذكرة؟' },
    { g: 5, t: 'w', de: 'Ich bin der Meinung, dass Autos in der Innenstadt verboten sein sollen.', ar: 'رأيي أنّ السيارات يجب أن تُمنع في وسط المدينة.' },
    { g: 5, t: 'w', de: 'Du hast recht.', ar: 'معك حقّ.' },
    { g: 5, t: 'w', de: 'Ich bin dafür, weil es gut für die Umwelt ist.', ar: 'أنا مع ذلك، لأنّه جيد للبيئة.' },
    { g: 5, t: 'w', de: 'Ich bin dagegen, weil es unpraktisch ist.', ar: 'أنا ضدّ ذلك، لأنّه غير عمليّ.' },
    { g: 5, t: 'w', de: 'Es geht auch anders.', ar: 'هناك طريقة أخرى أيضًا.' },
    { g: 5, t: 'w', de: 'Die meisten fahren mit dem Auto.', ar: 'أغلب الناس يذهبون بالسيارة.' },
    { g: 5, t: 'w', de: 'Nur wenige fahren mit dem Fahrrad.', ar: 'قليلون فقط يذهبون بالدراجة.' },
    { g: 5, t: 'w', de: 'Mensch, wann geht es weiter?', ar: 'يا رجل، متى نواصل؟' },
    { g: 5, t: 'w', de: 'Ganz schön schnell!', ar: 'سريع جدًّا فعلًا!' },

    // 6 andere wichtige Wörter und Wendungen
    { g: 6, t: 'x', de: 'gegen', f: '+ Akkusativ', ar: 'ضدّ', s: 'Ich bin {gegen} Autos im Stadtzentrum.', sa: 'أنا ضدّ السيارات في مركز المدينة.' },
    { g: 6, t: 'n', de: 'der Artikel', pl: 'die Artikel', ar: 'المقال', s: 'In der Zeitung steht ein interessanter {Artikel} über E-Bikes.', sa: 'في الجريدة مقال مثير للاهتمام عن الدرّاجات الكهربائية.' },
    { g: 6, t: 'w', de: 'd. h.', f: '= das heißt', ar: 'أي (يعني)', s: 'Die Fahrt ist kostenlos, {d.} {h.} man braucht kein Ticket.', sa: 'الرحلة مجّانية، أي لا يحتاج المرء تذكرة.' },
    { g: 6, t: 'n', de: 'der Kinderwagen', pl: 'die Kinderwagen', ar: 'عربة الأطفال', s: 'Mit dem {Kinderwagen} nehme ich lieber den Aufzug.', sa: 'مع عربة الأطفال أفضّل أن آخذ المصعد.' },
    { g: 6, t: 'n', de: 'die Mama', pl: 'die Mamas', ar: 'الماما', s: 'Das Kind weint und ruft: „{Mama}!“', sa: 'الطفل يبكي وينادي: «ماما!»' },
    { g: 6, t: 'n', de: 'die Stadtbesichtigung', pl: 'die Stadtbesichtigungen', ar: 'جولة سياحية في المدينة', s: 'Bei der {Stadtbesichtigung} sehen wir den Dom und das Rathaus.', sa: 'في الجولة السياحية نرى الكاتدرائية ودار البلدية.' },
    { g: 6, t: 'n', de: 'der Konzertsaal', pl: 'die Konzertsäle', ar: 'قاعة الحفلات الموسيقية', s: 'Im {Konzertsaal} sitzen 2000 Menschen.', sa: 'في قاعة الحفلات يجلس 2000 شخص.' },
    { g: 6, t: 'v', de: 'klatschen', f: 'hat geklatscht', ar: 'يصفّق', s: 'Nach dem Konzert {klatschen} alle laut.', sa: 'بعد الحفل يصفّق الجميع بقوّة.', konj: { ich: 'klatsche', du: 'klatschst', er: 'klatscht', Sie: 'klatschen' } },
    { g: 6, t: 'n', de: 'das Gewitter', pl: 'die Gewitter', ar: 'العاصفة الرعدية', s: 'Bei einem {Gewitter} soll man nicht unter einem Baum stehen.', sa: 'في العاصفة الرعدية يجب ألّا يقف المرء تحت شجرة.' },
    { g: 6, t: 'n', de: 'die Kaution', pl: 'die Kautionen', ar: 'مبلغ التأمين (العربون)', s: 'Für das E-Bike zahlen Sie 50 Euro {Kaution}. Sie bekommen das Geld zurück.', sa: 'للدراجة الكهربائية تدفع 50 يورو تأمينًا. ستستردّ المال.' },
    { g: 6, t: 'x', de: 'ob', f: 'indirekte Ja/Nein-Frage · Verb am Ende', ar: 'هل (في السؤال غير المباشر)', s: 'Ich möchte gern wissen, {ob} der Zug pünktlich ist.', sa: 'أودّ أن أعرف هل القطار في موعده.' },
    { g: 6, t: 'w', de: 'schon mal', ar: 'من قبل', s: 'Bist du {schon} {mal} mit einer Seilbahn gefahren?', sa: 'هل ركبت التلفريك من قبل؟' },
    { g: 6, t: 'n', de: 'die SMS', pl: 'die SMS', ar: 'الرسالة النصّية', s: 'Ich schicke dir eine {SMS}, wenn ich ankomme.', sa: 'سأرسل لك رسالة نصّية عندما أصل.' },
    { g: 6, t: 'n', de: 'der Tarif', pl: 'die Tarife', ar: 'التعرفة (الباقة)', s: 'Mein Handy-{Tarif} kostet 15 Euro im Monat.', sa: 'باقة هاتفي تكلّف 15 يورو في الشهر.' },
    { g: 6, t: 'n', de: 'die Werbung', pl: 'die Werbungen', ar: 'الإعلان (الدعاية)', s: 'Im Fernsehen gibt es zu viel {Werbung}.', sa: 'في التلفزيون يوجد إعلانات كثيرة جدًّا.' },
    { g: 6, t: 'x', de: 'sogar', ar: 'حتى (بل إنّ)', s: 'Er fährt jeden Tag mit dem Rad, {sogar} im Winter.', sa: 'يذهب بالدراجة كل يوم، حتى في الشتاء.' },
    { g: 6, t: 'x', de: 'elektrisch', ar: 'كهربائيّ', s: 'Das neue Auto fährt {elektrisch}, ohne Benzin.', sa: 'السيارة الجديدة تسير بالكهرباء، بدون بنزين.' },
    { g: 6, t: 'x', de: 'allgemein', ar: 'بشكل عامّ', s: 'Ganz {allgemein} kann man sagen: Busse sind billiger als Taxis.', sa: 'بشكل عامّ تمامًا يمكن القول: الحافلات أرخص من سيارات الأجرة.' },
    { g: 6, t: 'x', de: 'ewig', ar: 'وقتًا طويلًا جدًّا (للأبد)', s: 'Ich warte schon {ewig} auf den Bus!', sa: 'أنتظر الحافلة منذ وقت طويل جدًّا!' },
    { g: 6, t: 'x', de: 'nervig', ar: 'مزعج', s: 'Jeden Tag Stau – das ist so {nervig}!', sa: 'كل يوم زحام – هذا مزعج جدًّا!' },
    { g: 6, t: 'x', de: 'nötig', ar: 'ضروريّ', s: 'Ist eine Platzreservierung {nötig}? – Nein, der Zug ist leer.', sa: 'هل حجز المقعد ضروريّ؟ – لا، القطار فارغ.' },
    { g: 6, t: 'x', de: 'sinnvoll', ar: 'منطقيّ (مفيد)', s: 'Eine Monatskarte ist {sinnvoll}, wenn man jeden Tag fährt.', sa: 'الاشتراك الشهريّ منطقيّ إذا كان المرء يسافر كل يوم.' },
    { g: 6, t: 'x', de: 'ungeduldig', ar: 'نافد الصبر', s: 'Die Kinder werden {ungeduldig}: „Wann sind wir endlich da?“', sa: 'الأطفال يفقدون صبرهم: «متى سنصل أخيرًا؟»' },
    { g: 6, t: 'x', de: 'unpraktisch', ar: 'غير عمليّ', s: 'Mit drei Koffern ist das Fahrrad sehr {unpraktisch}.', sa: 'مع ثلاث حقائب تكون الدراجة غير عملية جدًّا.' },
    { g: 6, t: 'x', de: 'unterschiedlich', ar: 'مختلف', s: 'Die Preise sind sehr {unterschiedlich}: von 5 bis 50 Euro.', sa: 'الأسعار مختلفة جدًّا: من 5 إلى 50 يورو.' },
    { g: 6, t: 'v', de: 'sich setzen', f: 'hat sich gesetzt', ar: 'يجلس', s: 'Bitte {setzen} Sie sich. Der Arzt kommt gleich.', sa: 'تفضّل بالجلوس. الطبيب قادم حالًا.', konj: { ich: 'setze', du: 'setzt', er: 'setzt', Sie: 'setzen' } },
    { g: 6, t: 'v', de: 'sich überlegen', f: 'hat sich überlegt', ar: 'يفكّر في (يتأمّل)', s: 'Ich muss mir das noch {überlegen}. Ich sage dir morgen Bescheid.', sa: 'يجب أن أفكّر في ذلك. سأخبرك غدًا.', konj: { ich: 'überlege', du: 'überlegst', er: 'überlegt', Sie: 'überlegen' } },
    { g: 6, t: 'v', de: 'versprechen', f: 'er verspricht, hat versprochen', ar: 'يَعِد', s: 'Ich {verspreche} dir: Ich komme pünktlich!', sa: 'أَعِدك: سآتي في الموعد!', konj: { ich: 'verspreche', du: 'versprichst', er: 'verspricht', Sie: 'versprechen' } },
    { g: 6, t: 'v', de: 'vorhaben', f: 'vor|haben, er hat vor, hat vorgehabt', ar: 'ينوي (يخطّط لـ)', s: 'Was {hast} du am Wochenende {vor}?', sa: 'ماذا تنوي أن تفعل في نهاية الأسبوع؟' },
    { g: 6, t: 'v', de: 'zusammenfassen', f: 'zusammen|fassen, hat zusammengefasst', ar: 'يلخّص', s: 'Bitte {fassen} Sie den Text in drei Sätzen {zusammen}.', sa: 'من فضلك لخّص النصّ في ثلاث جمل.' }
  ],

  /* Redemittel „kurz und klar“ (KB S. 89): Frage → passende Reaktion. k = Thema (Reaktionen mit anderem k sind falsch) */
  dialog: [
    { k: 'weg', q: 'Entschuldigung, wissen Sie, wo die Post ist?', qa: 'عفوًا، هل تعرف أين مكتب البريد؟', r: 'Ja, gehen Sie immer geradeaus und an der Ampel links.', ra: 'نعم، امشِ دائمًا إلى الأمام ثمّ عند الإشارة إلى اليسار.' },
    { k: 'weg', q: 'Wie komme ich zum Bahnhof?', qa: 'كيف أصل إلى المحطّة؟', r: 'Gehen Sie am Park vorbei. Der Bahnhof ist gegenüber vom Kino.', ra: 'امشِ مرورًا بالحديقة. المحطّة مقابل السينما.' },
    { k: 'weg', q: 'Ist die Apotheke weit von hier?', qa: 'هل الصيدلية بعيدة عن هنا؟', r: 'Nein, nur zwei Minuten. Bis zur Kreuzung und dann rechts.', ra: 'لا، دقيقتان فقط. حتى التقاطع ثمّ يمينًا.' },
    { k: 'weg', q: 'Welche Linie fährt zum Flughafen?', qa: 'أيّ خطّ يذهب إلى المطار؟', r: 'Die S-Bahn, Linie 5.', ra: 'القطار السريع، الخطّ رقم 5.' },
    { k: 'info', q: 'Könnten Sie mir sagen, warum der Zug steht?', qa: 'هل يمكنك أن تقول لي لماذا القطار متوقّف؟', r: 'Es gibt eine Störung. Der Zug fährt gleich weiter.', ra: 'هناك عطل. القطار سيواصل حالًا.' },
    { k: 'info', q: 'Darf ich fragen, ob dieser Platz frei ist?', qa: 'هل يمكنني أن أسأل هل هذا المقعد فارغ؟', r: 'Ja, setzen Sie sich ruhig.', ra: 'نعم، تفضّل بالجلوس.' },
    { k: 'info', q: 'Wissen Sie, ob es im Zug ein Bordbistro gibt?', qa: 'هل تعرف هل يوجد مقهى في القطار؟', r: 'Ja, in Wagen 9.', ra: 'نعم، في العربة رقم 9.' },
    { k: 'info', q: 'Können Sie mir sagen, wann das Flugzeug landet?', qa: 'هل يمكنك أن تقول لي متى تهبط الطائرة؟', r: 'Um 18:40 Uhr, wenn alles pünktlich ist.', ra: 'الساعة 18:40، إذا كان كل شيء في موعده.' },
    { k: 'info', q: 'Ich möchte gern wissen, wie viel die Monatskarte kostet.', qa: 'أودّ أن أعرف كم يكلّف الاشتراك الشهريّ.', r: 'Sie kostet 49 Euro.', ra: 'يكلّف 49 يورو.' },
    { k: 'meinung', q: 'Sollen Autos in der Innenstadt verboten sein?', qa: 'هل يجب منع السيارات في وسط المدينة؟', r: 'Ich bin dafür, weil die Luft dann besser ist.', ra: 'أنا مع ذلك، لأنّ الهواء سيكون أفضل حينها.' },
    { k: 'meinung', q: 'Was hältst du von E-Scootern?', qa: 'ما رأيك في السكوترات الكهربائية؟', r: 'Ich finde sie keine gute Idee, weil sie überall herumstehen.', ra: 'لا أجدها فكرة جيدة، لأنّها مركونة في كل مكان.' },
    { k: 'meinung', q: 'Ist Bus fahren besser als Auto fahren?', qa: 'هل ركوب الحافلة أفضل من قيادة السيارة؟', r: 'Ich bin der Meinung, dass der Bus umweltfreundlicher ist.', ra: 'رأيي أنّ الحافلة أكثر صداقة للبيئة.' },
    { k: 'meinung', q: 'Ich finde, alle sollen mit dem Fahrrad fahren.', qa: 'أرى أنّ الجميع يجب أن يركبوا الدراجة.', r: 'Das ist unpraktisch, wenn man weit wegwohnt.', ra: 'هذا غير عمليّ إذا كان المرء يسكن بعيدًا.' },
    { k: 'meinung', q: 'Ohne Auto kann man auf dem Land nicht leben.', qa: 'بدون سيارة لا يمكن العيش في الريف.', r: 'Es geht auch anders: mit Bus und Fahrrad.', ra: 'هناك طريقة أخرى أيضًا: بالحافلة والدراجة.' },
    { k: 'grafik', q: 'Was zeigt die Grafik?', qa: 'ماذا يُظهر الرسم البيانيّ؟', r: 'Sie zeigt, wie die Menschen zur Arbeit fahren.', ra: 'يُظهر كيف يذهب الناس إلى العمل.' },
    { k: 'grafik', q: 'Wie viele Menschen fahren mit dem Auto?', qa: 'كم شخصًا يذهب بالسيارة؟', r: 'Über 60 Prozent. Die meisten fahren also mit dem Auto.', ra: 'أكثر من 60 بالمئة. إذن أغلب الناس يذهبون بالسيارة.' },
    { k: 'grafik', q: 'Und wie viele fahren mit dem Fahrrad?', qa: 'وكم شخصًا يذهب بالدراجة؟', r: 'Nur etwa 10 Prozent.', ra: 'حوالي 10 بالمئة فقط.' }
  ],
  dialogThemen: {
    weg: ['nach dem Weg fragen, einen Weg beschreiben', 'السؤال عن الطريق ووصفه'],
    info: ['höflich Informationen erfragen (indirekte Fragen)', 'الاستعلام بأدب (أسئلة غير مباشرة)'],
    meinung: ['die eigene Meinung sagen: dafür oder dagegen', 'التعبير عن الرأي: مع أو ضدّ'],
    grafik: ['eine Grafik beschreiben', 'وصف رسم بيانيّ']
  },

  /* Rollenspiele: Sie spielen B. d = zwei Sätze, die an dieser Stelle NICHT passen */
  gespraeche: [
    {
      titel: 'Nach dem Weg fragen', titelAr: 'السؤال عن الطريق', a: 'Passantin', b: 'Sie',
      sit: 'Sie sind neu in der Stadt und suchen das Bürgeramt. Sie fragen eine Frau auf der Straße.', sitAr: 'أنت جديد في المدينة وتبحث عن مكتب المواطنين. تسأل امرأة في الشارع.',
      zeilen: [
        { p: 'b', de: 'Entschuldigung, wissen Sie, wo das Bürgeramt ist?', ar: 'عفوًا، هل تعرفين أين مكتب المواطنين؟', d: ['Entschuldigung, wann landet das Flugzeug?', 'Entschuldigung, ich bin dagegen.'] },
        { p: 'a', de: 'Ja, das ist nicht weit. Gehen Sie hier immer geradeaus bis zur Ampel.', ar: 'نعم، ليس بعيدًا. امشِ من هنا دائمًا إلى الأمام حتى الإشارة.' },
        { p: 'b', de: 'Bis zur Ampel. Und dann?', ar: 'حتى الإشارة. وبعد ذلك؟', d: ['Bis zum TÜV. Und das Benzin?', 'Ich habe eine Panne.'] },
        { p: 'a', de: 'An der Ampel gehen Sie links und dann am Park vorbei.', ar: 'عند الإشارة اذهب يسارًا ثمّ مرورًا بالحديقة.' },
        { p: 'b', de: 'Links und am Park vorbei. Ist das Bürgeramt dann direkt da?', ar: 'يسارًا ومرورًا بالحديقة. هل مكتب المواطنين هناك مباشرة؟', d: ['Links und rückwärts. Wo ist die Seilbahn?', 'Ich fliege morgen nach Kairo.'] },
        { p: 'a', de: 'Ja, es ist gegenüber von der Kirche. Ein großes, graues Gebäude.', ar: 'نعم، إنّه مقابل الكنيسة. مبنى كبير رماديّ.' },
        { p: 'b', de: 'Können Sie mir auch sagen, wie lange ich zu Fuß brauche?', ar: 'هل يمكنك أن تقولي لي أيضًا كم من الوقت أحتاج مشيًا؟', d: ['Können Sie mir sagen, wo man tanken kann?', 'Können Sie mir bitte Ihre PIN geben?'] },
        { p: 'a', de: 'Etwa zehn Minuten.', ar: 'حوالي عشر دقائق.' },
        { p: 'b', de: 'Vielen Dank für die gute Beschreibung!', ar: 'شكرًا جزيلًا على الوصف الجيد!', d: ['Vielen Dank für die Kaution!', 'Ganz schön schnell!'] },
        { p: 'a', de: 'Gern geschehen!', ar: 'عفوًا!' }
      ]
    },
    {
      titel: 'Der Zug steht', titelAr: 'القطار متوقّف', a: 'Zugbegleiter', b: 'Sie',
      sit: 'Ihr Zug nach Hamburg steht seit 20 Minuten auf der Strecke. Sie fragen den Zugbegleiter höflich.', sitAr: 'قطارك إلى هامبورغ متوقّف منذ 20 دقيقة على الطريق. تسأل موظّف القطار بأدب.',
      zeilen: [
        { p: 'b', de: 'Entschuldigung, könnten Sie mir sagen, warum der Zug steht?', ar: 'عفوًا، هل يمكنك أن تقول لي لماذا القطار متوقّف؟', d: ['Entschuldigung, wo ist hier die Tankstelle?', 'Entschuldigung, ich habe einen Stau.'] },
        { p: 'a', de: 'Es gibt eine Störung an den Signalen. Wir warten auf Informationen.', ar: 'هناك عطل في الإشارات. ننتظر معلومات.' },
        { p: 'b', de: 'Wissen Sie, wann der Zug weiterfährt?', ar: 'هل تعرف متى سيواصل القطار سيره؟', d: ['Wissen Sie, wo ich parken kann?', 'Wissen Sie, wie viel Benzin das Auto braucht?'] },
        { p: 'a', de: 'Leider nicht genau. Vielleicht in einer halben Stunde.', ar: 'للأسف ليس بالضبط. ربما بعد نصف ساعة.' },
        { p: 'b', de: 'Oh nein! Ich muss in Hamburg umsteigen. Ich möchte gern wissen, ob ich meinen Anschluss noch bekomme.', ar: 'أوه لا! يجب أن أغيّر القطار في هامبورغ. أودّ أن أعرف هل سألحق بقطاري التالي.', d: ['Oh nein! Ich habe meinen Reifen vergessen.', 'Ganz schön schnell! Ich bin dafür.'] },
        { p: 'a', de: 'Das ist leider unsicher. Aber Sie können mit Ihrer Fahrkarte auch einen späteren Zug nehmen.', ar: 'هذا للأسف غير مؤكّد. لكن يمكنك بتذكرتك أن تأخذ قطارًا لاحقًا أيضًا.' },
        { p: 'b', de: 'Gut, danke. Darf ich fragen, ob es im Zug ein Bordbistro gibt?', ar: 'جيد، شكرًا. هل يمكنني أن أسأل هل يوجد مقهى في القطار؟', d: ['Gut, danke. Wo ist der TÜV?', 'Gut, danke. Ich möchte rückwärts fahren.'] },
        { p: 'a', de: 'Ja, in Wagen 6. Heute bekommen alle Fahrgäste einen Kaffee kostenlos.', ar: 'نعم، في العربة رقم 6. اليوم يحصل كل الركّاب على قهوة مجّانًا.' },
        { p: 'b', de: 'Das ist nett. Dann warte ich dort.', ar: 'هذا لطيف. إذن سأنتظر هناك.', d: ['Das ist nervig. Ich tanke jetzt.', 'Ich bin gegen Kaffee im Stau.'] }
      ]
    },
    {
      titel: 'Ein E-Bike mieten', titelAr: 'استئجار دراجة كهربائية', a: 'Mitarbeiter', b: 'Sie',
      sit: 'Sie möchten am Samstag ein E-Bike mieten und eine Tour an der Elbe machen. Sie sind im Fahrradverleih.', sitAr: 'تريد أن تستأجر دراجة كهربائية يوم السبت وتقوم بجولة على نهر الإلبه. أنت في محلّ تأجير الدرّاجات.',
      zeilen: [
        { p: 'a', de: 'Hallo! Was kann ich für Sie tun?', ar: 'مرحبًا! ماذا يمكنني أن أفعل لك؟' },
        { p: 'b', de: 'Ich möchte am Samstag ein E-Bike mieten. Was kostet das?', ar: 'أريد أن أستأجر دراجة كهربائية يوم السبت. كم يكلّف ذلك؟', d: ['Ich möchte einen Flug nach Kairo buchen.', 'Ich möchte mein Auto zum TÜV bringen.'] },
        { p: 'a', de: '25 Euro am Tag. Dazu kommen 50 Euro Kaution.', ar: '25 يورو في اليوم. بالإضافة إلى 50 يورو تأمين.' },
        { p: 'b', de: 'Bekomme ich die Kaution zurück?', ar: 'هل أستردّ مبلغ التأمين؟', d: ['Bekomme ich einen Parkplatz in der Garage?', 'Muss ich Diesel tanken?'] },
        { p: 'a', de: 'Ja, natürlich. Wenn Sie das E-Bike ohne Probleme zurückbringen.', ar: 'نعم، طبعًا. إذا أعدت الدراجة بدون مشاكل.' },
        { p: 'b', de: 'Gut. Ist das E-Bike versichert?', ar: 'جيد. هل الدراجة مؤمَّن عليها؟', d: ['Gut. Wann landet das E-Bike?', 'Gut. Hat das E-Bike ein Kinderabteil?'] },
        { p: 'a', de: 'Ja, die Versicherung ist im Preis. Brauchen Sie auch einen Helm?', ar: 'نعم، التأمين ضمن السعر. هل تحتاج أيضًا إلى خوذة؟' },
        { p: 'b', de: 'Ja, bitte. Sicherheit ist mir wichtig.', ar: 'نعم، من فضلك. الأمان مهمّ بالنسبة لي.', d: ['Nein, ich bin für Autos in der Innenstadt.', 'Ja, und eine Monatskarte für den Zug.'] },
        { p: 'a', de: 'Prima. Sie müssen sich nur noch in unserer App registrieren.', ar: 'ممتاز. يجب فقط أن تسجّل في تطبيقنا.' },
        { p: 'b', de: 'Das mache ich gleich. Vielen Dank!', ar: 'سأفعل ذلك حالًا. شكرًا جزيلًا!', d: ['Das mache ich an der Tankstelle.', 'Mensch, wann geht es weiter?'] }
      ]
    },
    {
      titel: 'Autos raus aus der Innenstadt?', titelAr: 'إخراج السيارات من وسط المدينة؟', a: 'Kollegin Sandra', b: 'Sie',
      sit: 'Ihre Kollegin Sandra hat einen Artikel gelesen: Die Stadt will Autos in der Innenstadt verbieten. Sie diskutieren.', sitAr: 'زميلتك ساندرا قرأت مقالًا: المدينة تريد منع السيارات في وسط المدينة. أنتما تتناقشان.',
      zeilen: [
        { p: 'a', de: 'Hast du den Artikel gelesen? Ab nächstem Jahr dürfen keine Autos mehr in die Innenstadt!', ar: 'هل قرأت المقال؟ من العام القادم لن يُسمح للسيارات بدخول وسط المدينة!' },
        { p: 'b', de: 'Ja, ich habe davon gehört. Ich bin dafür, weil die Luft dann besser ist.', ar: 'نعم، سمعت عن ذلك. أنا مع ذلك، لأنّ الهواء سيكون أفضل حينها.', d: ['Ja, das Flugzeug landet um acht.', 'Ja, ich habe eine Monatskarte für Kairo.'] },
        { p: 'a', de: 'Aber ich wohne weit weg. Ohne Auto brauche ich ewig zur Arbeit.', ar: 'لكنّي أسكن بعيدًا. بدون سيارة أحتاج وقتًا طويلًا جدًّا للوصول إلى العمل.' },
        { p: 'b', de: 'Es geht auch anders. Du kannst bis zum Parkhaus fahren und dann den Bus nehmen.', ar: 'هناك طريقة أخرى أيضًا. يمكنك أن تقودي حتى مبنى المواقف ثمّ تأخذي الحافلة.', d: ['Es geht auch anders. Ich klatsche gern.', 'Du hast recht. Ich fliege morgen ab.'] },
        { p: 'a', de: 'Hm, das ist unpraktisch. Ich muss umsteigen.', ar: 'همم، هذا غير عمليّ. يجب أن أغيّر وسيلة المواصلات.' },
        { p: 'b', de: 'Das stimmt. Aber im Moment stehst du doch jeden Tag im Stau.', ar: 'هذا صحيح. لكنّك الآن عالقة في الزحام كل يوم.', d: ['Das stimmt. Die Seilbahn ist kaputt.', 'Ich bin der Meinung, dass das Gewitter kommt.'] },
        { p: 'a', de: 'Ja, das ist wirklich nervig. Vielleicht hast du recht.', ar: 'نعم، هذا مزعج فعلًا. ربما معك حقّ.' },
        { p: 'b', de: 'Untersuchungen zeigen, dass man mit dem Bus oft genauso schnell ist.', ar: 'الدراسات تُظهر أنّ المرء بالحافلة غالبًا سريع بالقدر نفسه.', d: ['Untersuchungen zeigen, dass ich eine Panne habe.', 'Der Reifen ist sehr sinnvoll.'] },
        { p: 'a', de: 'Okay, ich überlege es mir. Morgen probiere ich den Bus aus!', ar: 'حسنًا، سأفكّر في الأمر. غدًا سأجرّب الحافلة!' }
      ]
    },
    {
      titel: 'Beim Kundenservice anrufen', titelAr: 'الاتصال بخدمة العملاء', a: 'Kundenservice', b: 'Sie',
      sit: 'Sie haben eine Monatskarte in der App gekauft, aber die Karte ist nicht in der App. Sie rufen den Kundenservice an.', sitAr: 'اشتريت اشتراكًا شهريًّا في التطبيق، لكن الاشتراك ليس في التطبيق. تتّصل بخدمة العملاء.',
      zeilen: [
        { p: 'a', de: 'Kundenservice Stadtbahn, mein Name ist Weiß. Was kann ich für Sie tun?', ar: 'خدمة عملاء مترو المدينة، اسمي فايس. ماذا يمكنني أن أفعل لك؟' },
        { p: 'b', de: 'Guten Tag! Ich habe gestern eine Monatskarte gekauft, aber ich finde sie nicht in der App.', ar: 'نهارك سعيد! اشتريت أمس اشتراكًا شهريًّا، لكنّي لا أجده في التطبيق.', d: ['Guten Tag! Mein Auto braucht neue Reifen.', 'Guten Tag! Ich bin gegen E-Bikes.'] },
        { p: 'a', de: 'Das tut mir leid. Haben Sie sich in der App registriert?', ar: 'أنا آسفة. هل سجّلت في التطبيق؟' },
        { p: 'b', de: 'Ja, mit meiner E-Mail-Adresse und einer PIN.', ar: 'نعم، ببريدي الإلكترونيّ ورقم سرّيّ.', d: ['Ja, an der Kreuzung links.', 'Ja, im Konzertsaal.'] },
        { p: 'a', de: 'Können Sie mir bitte Ihre E-Mail-Adresse sagen?', ar: 'هل يمكنك من فضلك أن تقول لي بريدك الإلكترونيّ؟' },
        { p: 'b', de: 'Ja: karim.ali@mail.de.', ar: 'نعم: karim.ali@mail.de.', d: ['Ja: Linie 4, Richtung Hauptbahnhof.', 'Ja: 60 Prozent.'] },
        { p: 'a', de: 'Danke. Ich sehe das Problem. Ich schicke Ihnen die Karte jetzt noch einmal.', ar: 'شكرًا. أرى المشكلة. سأرسل لك الاشتراك الآن مرّة أخرى.' },
        { p: 'b', de: 'Super! Könnten Sie mir noch sagen, ob ich die Karte auch ausdrucken kann?', ar: 'رائع! هل يمكنك أن تقولي لي أيضًا هل يمكنني طباعة الاشتراك؟', d: ['Super! Könnten Sie mir sagen, wo der Dom ist?', 'Super! Ich stehe im Stau.'] },
        { p: 'a', de: 'Ja, das geht. So, die Karte ist jetzt in der App.', ar: 'نعم، هذا ممكن. هكذا، الاشتراك الآن في التطبيق.' },
        { p: 'b', de: 'Ganz schön schnell! Vielen Dank, Sie haben mein Problem gelöst.', ar: 'سريع جدًّا فعلًا! شكرًا جزيلًا، لقد حللتِ مشكلتي.', d: ['Mensch, wann geht es weiter?', 'Ich bin dagegen, weil es unpraktisch ist.'] }
      ]
    }
  ],

  /* Sprechkarten (wie Goethe A2 Sprechen Teil 1): Stichwort → Frage → Musterantwort */
  fragen: [
    { stich: 'Zur Arbeit?', q: 'Wie kommst du zur Arbeit?', qa: 'كيف تذهب إلى العمل؟', a: 'Ich fahre mit dem Fahrrad zum Bahnhof und dann mit der S-Bahn.', aa: 'أذهب بالدراجة إلى المحطّة ثمّ بالقطار السريع.' },
    { stich: 'Wie lange?', q: 'Wie lange brauchst du zur Arbeit?', qa: 'كم من الوقت تحتاج للوصول إلى العمل؟', a: 'Ungefähr 40 Minuten, wenn es keinen Stau gibt.', aa: 'حوالي 40 دقيقة، إذا لم يكن هناك زحام.' },
    { stich: 'Auto?', q: 'Hast du ein Auto?', qa: 'هل عندك سيارة؟', a: 'Nein, in der Stadt brauche ich kein Auto. Die Busse sind gut.', aa: 'لا، في المدينة لا أحتاج سيارة. الحافلات جيدة.' },
    { stich: 'Fahrrad?', q: 'Fährst du gern Fahrrad?', qa: 'هل تحبّ ركوب الدراجة؟', a: 'Ja, im Sommer fahre ich jeden Tag, sogar zum Einkaufen.', aa: 'نعم، في الصيف أركبها كل يوم، حتى للتسوّق.' },
    { stich: 'Pendeln?', q: 'Pendelst du jeden Tag?', qa: 'هل تتنقّل يوميًّا بين السكن والعمل؟', a: 'Ja, ich wohne in einem kleinen Ort und pendle mit dem Zug.', aa: 'نعم، أسكن في بلدة صغيرة وأتنقّل بالقطار.' },
    { stich: 'Monatskarte?', q: 'Hast du eine Monatskarte?', qa: 'هل عندك اشتراك شهريّ؟', a: 'Ja, das ist billiger, weil ich jeden Tag fahre.', aa: 'نعم، هذا أرخص لأنّي أسافر كل يوم.' },
    { stich: 'Stau?', q: 'Gibt es in deiner Stadt viele Staus?', qa: 'هل يوجد زحام كثير في مدينتك؟', a: 'Ja, besonders morgens um acht. Das ist sehr nervig.', aa: 'نعم، خاصّةً في الثامنة صباحًا. هذا مزعج جدًّا.' },
    { stich: 'Verkehr in Ägypten?', q: 'Wie ist der Verkehr in Kairo?', qa: 'كيف هي حركة المرور في القاهرة؟', a: 'Es gibt sehr viele Autos und oft totales Chaos.', aa: 'هناك سيارات كثيرة جدًّا وفي الغالب فوضى كاملة.' },
    { stich: 'Flugzeug?', q: 'Wann bist du zuletzt geflogen?', qa: 'متى سافرت بالطائرة آخر مرّة؟', a: 'Im Sommer bin ich nach Kairo geflogen. Der Flug war fünf Stunden.', aa: 'في الصيف سافرت إلى القاهرة. الرحلة كانت خمس ساعات.' },
    { stich: 'Zug oder Bus?', q: 'Fährst du lieber mit dem Zug oder mit dem Bus?', qa: 'هل تفضّل السفر بالقطار أم بالحافلة؟', a: 'Lieber mit dem Zug, weil er schneller ist.', aa: 'أفضّل القطار، لأنّه أسرع.' },
    { stich: 'Umwelt?', q: 'Was machst du für die Umwelt?', qa: 'ماذا تفعل من أجل البيئة؟', a: 'Ich fahre mit dem Fahrrad und nehme selten das Auto.', aa: 'أركب الدراجة ونادرًا ما آخذ السيارة.' },
    { stich: 'Autos verbieten?', q: 'Bist du für Autos in der Innenstadt oder dagegen?', qa: 'هل أنت مع السيارات في وسط المدينة أم ضدّها؟', a: 'Ich bin dagegen, weil die Luft dann besser ist.', aa: 'أنا ضدّها، لأنّ الهواء سيكون أفضل حينها.' },
    { stich: 'Führerschein?', q: 'Wie alt warst du, als du den Führerschein gemacht hast?', qa: 'كم كان عمرك عندما حصلت على رخصة القيادة؟', a: 'Ich war 18. Ich habe die Prüfung in Ägypten gemacht.', aa: 'كان عمري 18 سنة. قدّمت الامتحان في مصر.' },
    { stich: 'Panne?', q: 'Hattest du schon mal eine Panne?', qa: 'هل حدث لك عطل في الطريق من قبل؟', a: 'Ja, einmal auf der Autobahn. Ein Reifen war kaputt.', aa: 'نعم، مرّة على الطريق السريع. كان إطار معطّلًا.' },
    { stich: 'Wochenende?', q: 'Was hast du am Wochenende vor?', qa: 'ماذا تنوي أن تفعل في نهاية الأسبوع؟', a: 'Ich habe vor, mit meiner Familie eine Fahrradtour zu machen.', aa: 'أنوي أن أقوم بجولة بالدراجة مع عائلتي.' }
  ],

  /* Situationen für die Kapitelprüfung: a = richtige Wendung (= Eintrag in w), d = 3 Ablenker, die in der Situation NICHT passen */
  sit: [
    { a: 'Geh immer geradeaus.', d: ['Ich bin dagegen, weil es unpraktisch ist.', 'Ganz schön schnell!', 'Du hast recht.'], s: 'Ihr Freund fragt Sie am Telefon nach dem Weg. Er muss nicht abbiegen.', sa: 'صديقك يسألك في الهاتف عن الطريق. لا يحتاج أن ينعطف.' },
    { a: 'Könnten Sie mir sagen, wann der Zug kommt?', d: ['Ich bin dafür, weil es gut für die Umwelt ist.', 'Du hast recht.', 'Es geht auch anders.'], s: 'Sie stehen am Bahnsteig. Sie fragen einen Mitarbeiter von der Bahn höflich nach der Uhrzeit vom Zug.', sa: 'تقف على الرصيف. تسأل موظّفًا في السكك الحديدية بأدب عن موعد القطار.' },
    { a: 'Wissen Sie, wo die Haltestelle ist?', d: ['Ganz schön schnell!', 'Ich bin dagegen, weil es unpraktisch ist.', 'Die meisten fahren mit dem Auto.'], s: 'Sie möchten mit dem Bus fahren, aber Sie finden die Haltestelle nicht. Sie fragen einen Mann.', sa: 'تريد أن تركب الحافلة، لكنّك لا تجد المحطّة. تسأل رجلًا.' },
    { a: 'Ich möchte gern wissen, ob der Zug pünktlich ist.', d: ['Du hast recht.', 'Ganz schön schnell!', 'Nur wenige fahren mit dem Fahrrad.'], s: 'Sie rufen bei der Bahn an. Sie haben Angst, dass der Zug Verspätung hat.', sa: 'تتّصل بالسكك الحديدية. تخشى أن يكون القطار متأخّرًا.' },
    { a: 'Darf ich Sie fragen, wie viel das Ticket kostet?', d: ['Ich bin dafür, weil es gut für die Umwelt ist.', 'Mensch, wann geht es weiter?', 'Du hast recht.'], s: 'Ein Mann neben Ihnen hat gerade ein Ticket gekauft. Sie möchten höflich den Preis wissen.', sa: 'رجل بجانبك اشترى تذكرة للتوّ. تريد أن تعرف السعر بأدب.' },
    { a: 'Ich bin der Meinung, dass Autos in der Innenstadt verboten sein sollen.', d: ['Wissen Sie, wo die Haltestelle ist?', 'Ganz schön schnell!', 'Geh immer geradeaus.'], s: 'In einer Diskussion sagen Sie Ihre Meinung: Im Zentrum sollen nur Busse, Fahrräder und Fußgänger sein.', sa: 'في نقاش تقول رأيك: في المركز يجب أن تكون الحافلات والدرّاجات والمشاة فقط.' },
    { a: 'Du hast recht.', d: ['Ich bin dagegen, weil es unpraktisch ist.', 'Es geht auch anders.', 'Wissen Sie, wo die Haltestelle ist?'], s: 'Ihre Freundin sagt: „Mit dem Fahrrad ist man in der Stadt oft schneller als mit dem Auto.“ Sie denken das auch.', sa: 'صديقتك تقول: بالدراجة يكون المرء في المدينة غالبًا أسرع من السيارة. وأنت تفكّر كذلك أيضًا.' },
    { a: 'Ich bin dafür, weil es gut für die Umwelt ist.', d: ['Ich bin dagegen, weil es unpraktisch ist.', 'Mensch, wann geht es weiter?', 'Geh immer geradeaus.'], s: 'Die Stadt plant mehr Radwege. Sie finden das gut, weil es weniger Abgase gibt.', sa: 'المدينة تخطّط لمسارات دراجات أكثر. تجد ذلك جيدًا لأنّ العوادم ستكون أقلّ.' },
    { a: 'Ich bin dagegen, weil es unpraktisch ist.', d: ['Ich bin dafür, weil es gut für die Umwelt ist.', 'Du hast recht.', 'Ganz schön schnell!'], s: 'Ihr Kollege möchte, dass alle mit dem Fahrrad zur Arbeit kommen. Sie wohnen 30 Kilometer weit weg.', sa: 'زميلك يريد أن يأتي الجميع إلى العمل بالدراجة. وأنت تسكن على بعد 30 كيلومترًا.' },
    { a: 'Es geht auch anders.', d: ['Du hast recht.', 'Ganz schön schnell!', 'Wissen Sie, wo die Haltestelle ist?'], s: 'Ihr Freund sagt: „Ohne Auto kann ich nicht einkaufen.“ Sie wissen: Man kann auch online bestellen oder den Bus nehmen.', sa: 'صديقك يقول: بدون سيارة لا أستطيع أن أتسوّق. وأنت تعرف أنّه يمكن الطلب عبر الإنترنت أو أخذ الحافلة.' },
    { a: 'Die meisten fahren mit dem Auto.', d: ['Nur wenige fahren mit dem Fahrrad.', 'Ganz schön schnell!', 'Geh immer geradeaus.'], s: 'Sie beschreiben eine Grafik: 70 Prozent fahren mit dem Auto zur Arbeit.', sa: 'تصف رسمًا بيانيًّا: 70 بالمئة يذهبون إلى العمل بالسيارة.' },
    { a: 'Nur wenige fahren mit dem Fahrrad.', d: ['Die meisten fahren mit dem Auto.', 'Du hast recht.', 'Mensch, wann geht es weiter?'], s: 'In der Grafik sehen Sie: Nur 5 Prozent kommen mit dem Rad.', sa: 'في الرسم البيانيّ ترى: 5 بالمئة فقط يأتون بالدراجة.' },
    { a: 'Mensch, wann geht es weiter?', d: ['Ganz schön schnell!', 'Du hast recht.', 'Ich bin dafür, weil es gut für die Umwelt ist.'], s: 'Sie stehen seit einer Stunde im Stau. Sie werden ungeduldig.', sa: 'أنت عالق في الزحام منذ ساعة. بدأت تفقد صبرك.' },
    { a: 'Ganz schön schnell!', d: ['Mensch, wann geht es weiter?', 'Ich bin dagegen, weil es unpraktisch ist.', 'Wissen Sie, wo die Haltestelle ist?'], s: 'Mit dem neuen Zug sind Sie in nur einer Stunde in Berlin. Sie sind überrascht.', sa: 'بالقطار الجديد تصل إلى برلين في ساعة واحدة فقط. أنت متفاجئ.' }
  ],

  /* Lückentexte für die Kapitelprüfung: (n:Lösung) im Text, bank = Auswahl für alle Lücken (jedes Wort passt nur an EINE Stelle) */
  texte: [
    {
      titel: 'Mein Weg zur Arbeit', titelAr: 'طريقي إلى العمل',
      text: 'Ich wohne nicht in der Stadt, deshalb (1:pendle) ich jeden Tag mit dem Zug. Ich habe eine (2:Monatskarte), das ist billiger.\nFrüher bin ich mit dem Auto gefahren, aber ich stand jeden Morgen im (3:Stau). Und ich musste lange einen (4:Parkplatz) suchen.\nHeute fahre ich mit dem Fahrrad zum Bahnhof. Das ist gesund und (5:umweltfreundlich).',
      bank: ['Ampel', 'Monatskarte', 'Parkplatz', 'pendle', 'Stau', 'tanken', 'umweltfreundlich']
    },
    {
      titel: 'Eine Wegbeschreibung', titelAr: 'وصف طريق',
      text: 'Hallo Lisa, so kommst du zu mir:\nNimm die (1:Linie) 7 bis zum Rathaus. Dann geh immer geradeaus bis zur (2:Ampel).\nDort gehst du links und an der Post (3:vorbei). Mein Haus ist (4:gegenüber) vom Supermarkt.\nWenn du dich verläufst, schick mir eine (5:SMS)!\nBis Samstag, Omar',
      bank: ['Ampel', 'gegenüber', 'Kaution', 'Linie', 'Motor', 'SMS', 'vorbei']
    }
  ]
};
