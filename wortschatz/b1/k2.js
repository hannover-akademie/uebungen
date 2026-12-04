/* Wortschatztrainer – Netzwerk neu B1, Kapitel 2 „Das ist ja praktisch!“
   Quellen: Übungsbuch Lernwortschatz S. 28–29 + Kursbuch „kurz und klar“ S. 27.
   B1-Schwerpunkt: Redemittel und feste Wendungen (jede Wendung mit Situation), Sprechen: 5 Rollenspiele, 15 Sprechkarten, Dialoge.
   t: n = Nomen, v = Verb, x = Wort, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe (nie Ablenker füreinander) */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['b1-2'] = {
  kurs: 'b1', k: 2, titel: 'Das ist ja praktisch!', quelle: 'Lernwortschatz (ÜB S. 28–29) · kurz und klar (KB S. 27)',
  gruppen: [
    { de: 'Geräte und Zubehör', ar: 'الأجهزة وملحقاتها' },
    { de: 'reparieren und reklamieren', ar: 'الإصلاح والشكوى من عيب' },
    { de: 'smartes Wohnen', ar: 'السكن الذكيّ' },
    { de: 'Werbung', ar: 'الإعلانات' },
    { de: 'Geld und Banken', ar: 'المال والبنوك' },
    { de: 'Redemittel: etwas reklamieren / umtauschen', ar: 'تعبيرات: الشكوى من عيب / الاستبدال' },
    { de: 'Redemittel: die eigene Meinung zu Werbung äußern', ar: 'تعبيرات: التعبير عن الرأي في الإعلانات' }
  ],
  w: [
    // 0 Geräte und Zubehör
    { g: 0, t: 'n', de: 'der Staubsauger', pl: 'die Staubsauger', ar: 'المكنسة الكهربائية', s: 'Mit dem {Staubsauger} mache ich den Teppich sauber.', sa: 'بالمكنسة الكهربائية أنظّف السجّادة.' },
    { g: 0, t: 'n', de: 'die Waschmaschine', pl: 'die Waschmaschinen', ar: 'الغسّالة', s: 'Die schmutzige Wäsche kommt in die {Waschmaschine}.', sa: 'الغسيل المتّسخ يوضع في الغسّالة.' },
    { g: 0, t: 'n', de: 'der Kopfhörer', pl: 'die Kopfhörer', ar: 'سمّاعة الرأس', s: 'Im Bus höre ich Musik mit meinem {Kopfhörer}, damit niemand gestört wird.', sa: 'في الحافلة أسمع الموسيقى بسمّاعتي، لكي لا ينزعج أحد.' },
    { g: 0, t: 'n', de: 'die Powerbank', pl: 'die Powerbanks', ar: 'الشاحن المتنقّل (باور بانك)', s: 'Unterwegs lade ich mein Handy mit der {Powerbank}.', sa: 'في الطريق أشحن هاتفي بالشاحن المتنقّل.' },
    { g: 0, t: 'n', de: 'der USB-Stick', pl: 'die USB-Sticks', ar: 'الفلاشة', s: 'Ich speichere die Präsentation auf einem {USB-Stick}.', sa: 'أحفظ العرض على فلاشة.' },
    { g: 0, t: 'n', de: 'der Knopf', pl: 'die Knöpfe', sg: 'knopf', ar: 'الزرّ', s: 'Drück auf den roten {Knopf}, dann geht die Maschine an.', sa: 'اضغط على الزرّ الأحمر، فتعمل الآلة.' },
    { g: 0, t: 'n', de: 'die Taste', pl: 'die Tasten', sg: 'knopf', ar: 'المفتاح (في لوحة المفاتيح)', s: 'Auf meiner Tastatur funktioniert die {Taste} „E“ nicht mehr.', sa: 'في لوحة مفاتيحي لم يعد مفتاح «E» يعمل.' },
    { g: 0, t: 'n', de: 'der Monitor', pl: 'die Monitore', ar: 'الشاشة', s: 'Ich arbeite mit zwei {Monitoren}, das ist viel praktischer.', sa: 'أعمل بشاشتين، هذا أكثر عملية بكثير.' },
    { g: 0, t: 'v', de: 'einschalten', f: 'ein|schalten, hat eingeschaltet', ar: 'يشغّل', s: 'Zuerst {schalte} ich den Monitor {ein}, dann den Computer.', sa: 'أوّلًا أشغّل الشاشة، ثمّ الكمبيوتر.' },
    { g: 0, t: 'v', de: 'installieren', f: 'hat installiert', ar: 'يثبّت (برنامجًا)', s: 'Für den Deutschkurs habe ich eine neue App {installiert}.', sa: 'لدورة الألمانية ثبّتّ تطبيقًا جديدًا.', konj: { ich: 'installiere', du: 'installierst', er: 'installiert', Sie: 'installieren' } },
    { g: 0, t: 'n', de: 'das Ladekabel', pl: 'die Ladekabel', ar: 'كابل الشحن', s: 'Ich habe mein {Ladekabel} zu Hause vergessen. Kannst du mir deins leihen?', sa: 'نسيت كابل الشحن في البيت. هل يمكنك أن تعيرني كابلك؟' },
    { g: 0, t: 'v', de: 'anschließen', f: 'an|schließen, er schließt an, hat angeschlossen', ar: 'يوصّل (جهازًا)', s: 'Du musst das Kabel zuerst an den Computer {anschließen}.', sa: 'يجب أن توصّل الكابل أوّلًا بالكمبيوتر.' },
    { g: 0, t: 'n', de: 'der Handyakku', pl: 'die Handyakkus', ar: 'بطارية الهاتف', s: 'Mein {Handyakku} ist schon wieder leer.', sa: 'بطارية هاتفي فارغة مرّة أخرى.' },
    { g: 0, t: 'v', de: 'aufladen', f: 'auf|laden, er lädt auf, hat aufgeladen', sg: 'laden', ar: 'يشحن (بطارية)', s: 'Ich muss den Akku jeden Abend {aufladen}.', sa: 'يجب أن أشحن البطارية كل مساء.' },
    { g: 0, t: 'v', de: 'laden', f: 'er lädt, hat geladen', sg: 'laden', ar: 'يشحن', s: 'Mein Handy {lädt} gerade, es ist bei 20 Prozent.', sa: 'هاتفي يُشحن الآن، إنّه عند 20 بالمئة.', konj: { ich: 'lade', du: 'lädst', er: 'lädt', Sie: 'laden' } },
    { g: 0, t: 'x', de: 'sparsam', ar: 'موفّر (اقتصاديّ)', s: 'Die neue Waschmaschine ist sehr {sparsam}: Sie braucht wenig Strom und Wasser.', sa: 'الغسّالة الجديدة موفّرة جدًّا: تحتاج إلى القليل من الكهرباء والماء.' },
    { g: 0, t: 'w', de: 'stumm schalten', ar: 'يضع الهاتف على الصامت', s: 'Bitte schalten Sie im Kino Ihr Handy {stumm}.', sa: 'من فضلك ضع هاتفك على الصامت في السينما.' },
    { g: 0, t: 'v', de: 'sich anschaffen', f: 'an|schaffen, hat sich angeschafft', ar: 'يقتني (يشتري لنفسه)', s: 'Ich {schaffe} mir ein neues Handy {an}, weil das alte zu langsam ist.', sa: 'سأقتني هاتفًا جديدًا، لأنّ القديم بطيء جدًّا.' },
    { g: 0, t: 'v', de: 'dabeihaben', f: 'dabei|haben, er hat dabei, hat dabeigehabt', ar: 'يكون معه (يحمله)', s: '{Hast} du ein Ladekabel {dabei}? Mein Akku ist leer.', sa: 'هل معك كابل شحن؟ بطاريتي فارغة.' },

    // 1 reparieren und reklamieren
    { g: 1, t: 'v', de: 'reklamieren', f: 'hat reklamiert', ar: 'يشتكي من عيب (في منتج)', s: 'Der Fernseher war nach zwei Tagen kaputt. Ich habe ihn im Geschäft {reklamiert}.', sa: 'التلفزيون تعطّل بعد يومين. اشتكيت منه في المحلّ.', konj: { ich: 'reklamiere', du: 'reklamierst', er: 'reklamiert', Sie: 'reklamieren' } },
    { g: 1, t: 'v', de: 'umtauschen', f: 'um|tauschen, hat umgetauscht', sg: 'tausch', ar: 'يستبدل', s: 'Die Schuhe sind zu klein. Kann ich sie {umtauschen}?', sa: 'الحذاء صغير جدًّا. هل يمكنني أن أستبدله؟' },
    { g: 1, t: 'v', de: 'zurückgeben', f: 'zurück|geben, er gibt zurück, hat zurückgegeben', sg: 'tausch', ar: 'يُرجع (منتجًا)', s: 'Ich möchte den Kopfhörer {zurückgeben} und mein Geld zurückbekommen.', sa: 'أريد أن أُرجع السمّاعة وأستردّ مالي.' },
    { g: 1, t: 'n', de: 'die Garantie', pl: 'die Garantien', ar: 'الضمان', s: 'Auf das Handy gibt es zwei Jahre {Garantie}.', sa: 'على الهاتف ضمان لمدّة سنتين.' },
    { g: 1, t: 'n', de: 'die Quittung', pl: 'die Quittungen', ar: 'الإيصال', s: 'Ohne {Quittung} können wir das Gerät leider nicht umtauschen.', sa: 'بدون إيصال لا نستطيع للأسف استبدال الجهاز.' },
    { g: 1, t: 'v', de: 'kaputtgehen', f: 'kaputt|gehen, er geht kaputt, ist kaputtgegangen', ar: 'يتعطّل', s: 'Der Staubsauger ist nach einer Woche {kaputtgegangen}.', sa: 'المكنسة الكهربائية تعطّلت بعد أسبوع.' },
    { g: 1, t: 'v', de: 'reparieren', f: 'hat repariert', ar: 'يُصلح', s: 'Kann man das Display {reparieren} oder brauche ich ein neues Handy?', sa: 'هل يمكن إصلاح الشاشة أم أحتاج إلى هاتف جديد؟', konj: { ich: 'repariere', du: 'reparierst', er: 'repariert', Sie: 'reparieren' } },
    { g: 1, t: 'x', de: 'zufrieden', f: 'zufrieden sein mit + D.', ar: 'راضٍ', s: 'Mit dem neuen Laptop bin ich sehr {zufrieden}.', sa: 'أنا راضٍ جدًّا عن اللابتوب الجديد.' },
    { g: 1, t: 'v', de: 'testen', f: 'hat getestet', ar: 'يختبر (يجرّب)', s: 'Bevor ich den Kopfhörer kaufe, möchte ich ihn kurz {testen}.', sa: 'قبل أن أشتري السمّاعة، أريد أن أجرّبها قليلًا.', konj: { ich: 'teste', du: 'testest', er: 'testet', Sie: 'testen' } },
    { g: 1, t: 'v', de: 'benötigen', f: 'hat benötigt (= brauchen)', ar: 'يحتاج إلى', s: 'Für die Reparatur {benötigen} wir die Quittung.', sa: 'للإصلاح نحتاج إلى الإيصال.', konj: { ich: 'benötige', du: 'benötigst', er: 'benötigt', Sie: 'benötigen' } },
    { g: 1, t: 'n', de: 'die Gebrauchsanweisung', pl: 'die Gebrauchsanweisungen', sg: 'anl', ar: 'دليل الاستعمال', s: 'Lies zuerst die {Gebrauchsanweisung}, bevor du die Maschine benutzt!', sa: 'اقرأ أوّلًا دليل الاستعمال، قبل أن تستخدم الآلة!' },
    { g: 1, t: 'n', de: 'die Anleitung', pl: 'die Anleitungen', sg: 'anl', ar: 'التعليمات (الإرشادات)', s: 'Ohne {Anleitung} kann ich das Regal nicht aufbauen.', sa: 'بدون تعليمات لا أستطيع تركيب الرفّ.' },

    // 2 smartes Wohnen
    { g: 2, t: 'x', de: 'automatisch', ar: 'تلقائيًّا', s: 'Das Licht geht {automatisch} an, wenn jemand ins Zimmer kommt.', sa: 'الضوء يشتغل تلقائيًّا عندما يدخل أحد الغرفة.' },
    { g: 2, t: 'v', de: 'bedienen', f: 'hat bedient · etwas von Hand bedienen', ar: 'يشغّل (يتحكّم يدويًّا)', s: 'Meine Oma kann das neue Handy nicht {bedienen}.', sa: 'جدّتي لا تستطيع أن تستخدم الهاتف الجديد.', konj: { ich: 'bediene', du: 'bedienst', er: 'bedient', Sie: 'bedienen' } },
    { g: 2, t: 'v', de: 'steuern', f: 'hat gesteuert', ar: 'يتحكّم في', s: 'Die Heizung kann man mit dem Handy {steuern}, auch wenn man nicht zu Hause ist.', sa: 'يمكن التحكّم في التدفئة بالهاتف، حتى لو لم يكن المرء في البيت.', konj: { ich: 'steuere', du: 'steuerst', er: 'steuert', Sie: 'steuern' } },
    { g: 2, t: 'v', de: 'anpassen', f: 'an|passen an + A., hat angepasst', ar: 'يُكيّف (يلائم)', s: 'Die Lampe {passt} das Licht an die Stimmung {an}.', sa: 'المصباح يكيّف الضوء حسب الحالة المزاجية.' },
    { g: 2, t: 'v', de: 'berühren', f: 'hat berührt', ar: 'يلمس', s: 'Bitte die Bilder im Museum nicht {berühren}!', sa: 'من فضلك لا تلمس اللوحات في المتحف!', konj: { ich: 'berühre', du: 'berührst', er: 'berührt', Sie: 'berühren' } },
    { g: 2, t: 'v', de: 'reinigen', f: 'hat gereinigt (= sauber machen)', ar: 'ينظّف', s: 'Der Roboter {reinigt} jeden Tag den Boden, während wir arbeiten.', sa: 'الروبوت ينظّف الأرضية كل يوم، بينما نعمل.', konj: { ich: 'reinige', du: 'reinigst', er: 'reinigt', Sie: 'reinigen' } },
    { g: 2, t: 'x', de: 'technisch', ar: 'تقنيّ', s: 'Mein Bruder ist Ingenieur und versteht alle {technischen} Probleme.', sa: 'أخي مهندس ويفهم كل المشاكل التقنية.' },
    { g: 2, t: 'n', de: 'die Technologie', pl: 'die Technologien', ar: 'التكنولوجيا', s: 'Neue {Technologien} machen unser Leben einfacher.', sa: 'التكنولوجيات الجديدة تجعل حياتنا أسهل.' },
    { g: 2, t: 'x', de: 'smart', ar: 'ذكيّ (جهاز متّصل)', s: 'Unser Fernseher ist {smart}: Man kann damit auch im Internet surfen.', sa: 'تلفزيوننا ذكيّ: يمكن أيضًا تصفّح الإنترنت به.' },
    { g: 2, t: 'w', de: 'etwas zu etwas machen', ar: 'يحوّل شيئًا إلى شيء', s: 'Mit wenig Geld kann man die Wohnung zu einem Smart Home {machen}.', sa: 'بمال قليل يمكن تحويل الشقّة إلى بيت ذكيّ.' },
    { g: 2, t: 'n', de: 'die Alarmanlage', pl: 'die Alarmanlagen', ar: 'جهاز الإنذار', s: 'Wenn jemand das Fenster öffnet, geht die {Alarmanlage} los.', sa: 'إذا فتح أحد النافذة، ينطلق جهاز الإنذار.' },
    { g: 2, t: 'n', de: 'der Einbruch', pl: 'die Einbrüche', ar: 'السطو (الاقتحام)', s: 'Nach dem {Einbruch} fehlten unser Fernseher und der Schmuck.', sa: 'بعد السطو كان التلفزيون والمجوهرات مفقودة.' },
    { g: 2, t: 'n', de: 'die Gefahr', pl: 'die Gefahren', ar: 'الخطر', s: 'Ein Smart Home hat auch {Gefahren}, zum Beispiel Hacker.', sa: 'البيت الذكيّ له أيضًا مخاطر، مثلًا القراصنة.' },
    { g: 2, t: 'x', de: 'sicher', ar: 'آمن', s: 'Mit der neuen Haustür fühlen wir uns viel {sicherer}.', sa: 'مع باب البيت الجديد نشعر بأمان أكثر بكثير.' },
    { g: 2, t: 'n', de: 'der Neubau', pl: 'die Neubauten', ar: 'المبنى الجديد', s: 'In einem {Neubau} ist die Technik meistens schon smart.', sa: 'في المبنى الجديد تكون التقنية غالبًا ذكية بالفعل.' },
    { g: 2, t: 'n', de: 'die Haustür', pl: 'die Haustüren', ar: 'باب البيت', s: 'Die {Haustür} öffnet sich mit dem Fingerabdruck.', sa: 'باب البيت يُفتح ببصمة الإصبع.' },
    { g: 2, t: 'n', de: 'der Fingerabdruck', pl: 'die Fingerabdrücke', ar: 'بصمة الإصبع', s: 'Mein Handy entsperre ich mit dem {Fingerabdruck}.', sa: 'أفتح قفل هاتفي ببصمة الإصبع.' },
    { g: 2, t: 'n', de: 'der Sprachassistent', pl: 'die Sprachassistenten', ar: 'المساعد الصوتيّ', s: 'Ich frage den {Sprachassistenten}: „Wie wird das Wetter morgen?“', sa: 'أسأل المساعد الصوتيّ: «كيف سيكون الطقس غدًا؟»' },
    { g: 2, t: 'v', de: 'aufnehmen', f: 'auf|nehmen, er nimmt auf, hat aufgenommen', ar: 'يسجّل (صوتًا أو صورة)', s: 'Der Sprachassistent {nimmt} alles {auf}, was wir sagen.', sa: 'المساعد الصوتيّ يسجّل كل ما نقوله.' },
    { g: 2, t: 'x', de: 'gleichzeitig', ar: 'في نفس الوقت', s: 'Ich kann nicht {gleichzeitig} telefonieren und Auto fahren.', sa: 'لا أستطيع أن أتّصل وأقود السيارة في نفس الوقت.' },
    { g: 2, t: 'n', de: 'der Tagesablauf', pl: 'die Tagesabläufe', ar: 'برنامج اليوم (روتين اليوم)', s: 'Das Smart Home lernt meinen {Tagesablauf}: Um sieben Uhr macht es Kaffee.', sa: 'البيت الذكيّ يتعلّم روتين يومي: الساعة السابعة يُعدّ القهوة.' },

    // 3 Werbung
    { g: 3, t: 'n', de: 'das Produkt', pl: 'die Produkte', ar: 'المنتج', s: 'Die Firma verkauft ihre {Produkte} auch im Internet.', sa: 'الشركة تبيع منتجاتها على الإنترنت أيضًا.' },
    { g: 3, t: 'w', de: 'auf den Markt kommen', ar: 'يُطرح في الأسواق', s: 'Das neue Handy kommt im September auf den {Markt}.', sa: 'الهاتف الجديد يُطرح في الأسواق في سبتمبر.' },
    { g: 3, t: 'n', de: 'das Kaufverhalten', f: 'nur Singular', ar: 'سلوك الشراء', s: 'Werbung beeinflusst unser {Kaufverhalten} stark.', sa: 'الإعلانات تؤثّر بقوّة على سلوكنا في الشراء.' },
    { g: 3, t: 'n', de: 'das Verhalten', f: 'nur Singular', ar: 'السلوك (التصرّف)', s: 'Sein {Verhalten} im Unterricht war nicht in Ordnung.', sa: 'تصرّفه في الدرس لم يكن لائقًا.' },
    { g: 3, t: 'n', de: 'der Slogan', pl: 'die Slogans', ar: 'الشعار (الإعلانيّ)', s: 'Den {Slogan} „Just do it“ kennt fast jeder.', sa: 'شعار «Just do it» يعرفه الجميع تقريبًا.' },
    { g: 3, t: 'v', de: 'ansprechen', f: 'an|sprechen, er spricht an, hat angesprochen', ar: 'يخاطب (يستهدف)', s: 'Diese Werbung {spricht} vor allem junge Leute {an}.', sa: 'هذا الإعلان يخاطب الشباب بالدرجة الأولى.' },
    { g: 3, t: 'v', de: 'auffallen', f: 'auf|fallen, er fällt auf, ist aufgefallen', ar: 'يلفت النظر', s: 'Das Plakat ist so bunt, dass es sofort {auffällt}.', sa: 'الملصق ملوّن جدًّا لدرجة أنّه يلفت النظر فورًا.' },
    { g: 3, t: 'v', de: 'wirken', f: 'wirken auf + A., hat gewirkt', ar: 'يبدو (يترك انطباعًا)', s: 'Die Werbung {wirkt} auf mich sehr modern.', sa: 'الإعلان يبدو لي حديثًا جدًّا.', konj: { ich: 'wirke', du: 'wirkst', er: 'wirkt', Sie: 'wirken' } },
    { g: 3, t: 'v', de: 'wecken', f: 'hat geweckt · Wünsche wecken', ar: 'يوقظ (يثير الرغبة)', s: 'Gute Werbung {weckt} Wünsche, die wir vorher nicht hatten.', sa: 'الإعلان الجيد يثير رغبات لم تكن عندنا من قبل.', konj: { ich: 'wecke', du: 'weckst', er: 'weckt', Sie: 'wecken' } },
    { g: 3, t: 'v', de: 'beeinflussen', f: 'hat beeinflusst', ar: 'يؤثّر على', s: 'Lassen Sie sich von Werbung nicht so stark {beeinflussen}!', sa: 'لا تدع الإعلانات تؤثّر عليك بهذه القوّة!', konj: { ich: 'beeinflusse', du: 'beeinflusst', er: 'beeinflusst', Sie: 'beeinflussen' } },
    { g: 3, t: 'n', de: 'der Rabatt', pl: 'die Rabatte', ar: 'الخصم', s: 'Heute gibt es 20 Prozent {Rabatt} auf alle Kopfhörer.', sa: 'اليوم يوجد خصم 20 بالمئة على كل السمّاعات.' },
    { g: 3, t: 'n', de: 'das Sonderangebot', pl: 'die Sonderangebote', ar: 'العرض الخاصّ', s: 'Der Staubsauger war im {Sonderangebot}, nur 79 statt 129 Euro.', sa: 'المكنسة الكهربائية كانت في عرض خاصّ، 79 يورو فقط بدل 129.' },
    { g: 3, t: 'n', de: 'das Merkmal', pl: 'die Merkmale', ar: 'السمة (الخاصّية)', s: 'Ein wichtiges {Merkmal} von guter Werbung ist ein kurzer Slogan.', sa: 'من السمات المهمة للإعلان الجيد شعار قصير.' },
    { g: 3, t: 'x', de: 'frech', ar: 'جريء (وقح)', s: 'Der Slogan ist ziemlich {frech}, aber lustig.', sa: 'الشعار جريء إلى حدّ ما، لكنّه مضحك.' },
    { g: 3, t: 'x', de: 'ausgezeichnet', ar: 'ممتاز', s: 'Die Idee der Werbung finde ich {ausgezeichnet}.', sa: 'أجد فكرة الإعلان ممتازة.' },
    { g: 3, t: 'v', de: 'bemerken', f: 'hat bemerkt', ar: 'يلاحظ', s: 'Ich habe erst zu Hause {bemerkt}, dass das Kabel fehlt.', sa: 'لاحظت في البيت فقط أنّ الكابل ناقص.', konj: { ich: 'bemerke', du: 'bemerkst', er: 'bemerkt', Sie: 'bemerken' } },
    { g: 3, t: 'v', de: 'verbieten', f: 'er verbietet, hat verboten', ar: 'يمنع (يحظر)', s: 'In manchen Ländern ist Werbung für Zigaretten {verboten}.', sa: 'في بعض البلدان الإعلان عن السجائر ممنوع.', konj: { ich: 'verbiete', du: 'verbietest', er: 'verbietet', Sie: 'verbieten' } },
    { g: 3, t: 'v', de: 'vertrauen', f: 'vertrauen + D., hat vertraut', ar: 'يثق بـ', s: 'Ich {vertraue} Bewertungen von anderen Kunden mehr als der Werbung.', sa: 'أثق بتقييمات الزبائن الآخرين أكثر من الإعلانات.', konj: { ich: 'vertraue', du: 'vertraust', er: 'vertraut', Sie: 'vertrauen' } },
    { g: 3, t: 'v', de: 'reichen', f: 'hat gereicht · Das reicht schon.', sg: 'genug', ar: 'يكفي', s: 'Ein kleiner Kühlschrank {reicht} für mich, ich wohne allein.', sa: 'ثلّاجة صغيرة تكفيني، أنا أسكن وحدي.', konj: { ich: 'reiche', du: 'reichst', er: 'reicht', Sie: 'reichen' } },
    { g: 3, t: 'x', de: 'aufmerksam', ar: 'منتبه', s: 'Lesen Sie den Vertrag {aufmerksam}, bevor Sie unterschreiben.', sa: 'اقرأ العقد بانتباه، قبل أن توقّع.' },
    { g: 3, t: 'x', de: 'interessiert', f: 'interessiert sein an + D.', ar: 'مهتمّ', s: 'Ich bin an dem Angebot sehr {interessiert}. Können Sie mir mehr erzählen?', sa: 'أنا مهتمّ جدًّا بالعرض. هل يمكنك أن تحكي لي أكثر؟' },
    { g: 3, t: 'n', de: 'die Erinnerung', pl: 'die Erinnerungen', ar: 'الذكرى', s: 'Diese Werbung weckt schöne {Erinnerungen} an meine Kindheit.', sa: 'هذا الإعلان يثير ذكريات جميلة عن طفولتي.' },
    { g: 3, t: 'n', de: 'das Magazin', pl: 'die Magazine', ar: 'المجلّة', s: 'In dem {Magazin} ist auf jeder zweiten Seite Werbung.', sa: 'في المجلّة يوجد إعلان في كل صفحة ثانية.' },
    { g: 3, t: 'n', de: 'die Vorstellung', pl: 'die Vorstellungen', ar: 'التصوّر (الفكرة)', s: 'Ich habe eine genaue {Vorstellung}, wie mein neues Handy aussehen soll.', sa: 'عندي تصوّر دقيق عن الشكل الذي يجب أن يكون عليه هاتفي الجديد.' },

    // 4 Geld und Banken
    { g: 4, t: 'n', de: 'die EC-Karte', pl: 'die EC-Karten', ar: 'بطاقة البنك (بطاقة الخصم)', s: 'Kann ich mit {EC-Karte} bezahlen? – Ja, natürlich.', sa: 'هل يمكنني الدفع ببطاقة البنك؟ – نعم، طبعًا.' },
    { g: 4, t: 'n', de: 'die Geheimzahl', pl: 'die Geheimzahlen', ar: 'الرقم السرّيّ', s: 'Geben Sie niemandem Ihre {Geheimzahl}!', sa: 'لا تعطِ أحدًا رقمك السرّيّ!' },
    { g: 4, t: 'n', de: 'der Geldautomat', pl: 'die Geldautomaten', ar: 'ماكينة الصرّاف الآلي', s: 'Am {Geldautomaten} hebe ich 100 Euro ab.', sa: 'من ماكينة الصرّاف الآلي أسحب 100 يورو.' },
    { g: 4, t: 'n', de: 'das Girokonto', pl: 'die Girokonten', ar: 'الحساب الجاري', s: 'Mein Gehalt kommt jeden Monat auf mein {Girokonto}.', sa: 'راتبي يصل كل شهر إلى حسابي الجاري.' },
    { g: 4, t: 'x', de: 'gratis', f: '= kostenlos', ar: 'مجّانًا', s: 'Zu jedem Handy gibt es eine Hülle {gratis} dazu.', sa: 'مع كل هاتف يوجد غلاف مجّانًا.' },
    { g: 4, t: 'v', de: 'genügen', f: 'hat genügt (= reichen)', sg: 'genug', ar: 'يكفي (يفي بالغرض)', s: 'Für einen Anruf {genügen} zehn Prozent Akku.', sa: 'لمكالمة واحدة تكفي عشرة بالمئة من البطارية.', konj: { ich: 'genüge', du: 'genügst', er: 'genügt', Sie: 'genügen' } },
    { g: 4, t: 'v', de: 'sich lohnen', f: 'hat sich gelohnt · Das lohnt sich (nicht).', ar: 'يستحقّ العناء', s: 'Die Reparatur kostet 300 Euro. Das {lohnt} sich nicht, ein neues Gerät ist billiger.', sa: 'الإصلاح يكلّف 300 يورو. هذا لا يستحقّ، جهاز جديد أرخص.', konj: { ich: 'lohne', du: 'lohnst', er: 'lohnt', Sie: 'lohnen' } },

    // 5 Redemittel: etwas reklamieren / umtauschen (KB S. 27)
    { g: 5, t: 'w', de: 'Der Kopfhörer funktioniert nicht richtig.', sg: 'problem', ar: 'السمّاعة لا تعمل بشكل صحيح.' },
    { g: 5, t: 'w', de: 'Ich bin mit dem Staubsauger leider gar nicht zufrieden.', sg: 'problem', ar: 'أنا للأسف غير راضٍ إطلاقًا عن المكنسة الكهربائية.' },
    { g: 5, t: 'w', de: 'Ich möchte die Powerbank umtauschen.', ar: 'أريد أن أستبدل الشاحن المتنقّل.' },
    { g: 5, t: 'w', de: 'Kann ich das Gerät zurückgeben?', ar: 'هل يمكنني أن أُرجع الجهاز؟' },
    { g: 5, t: 'w', de: 'Ich habe die Quittung noch.', ar: 'الإيصال ما زال معي.' },
    { g: 5, t: 'w', de: 'Ich habe noch ein Jahr Garantie.', ar: 'ما زال عندي ضمان لمدّة سنة.' },
    { g: 5, t: 'w', de: 'Was ist denn das Problem?', ar: 'ما المشكلة إذن؟' },
    { g: 5, t: 'w', de: 'Haben Sie den Akku geladen?', ar: 'هل شحنت البطارية؟' },
    { g: 5, t: 'w', de: 'Haben Sie den Kassenzettel noch?', ar: 'هل ما زال معك إيصال الدفع؟' },
    { g: 5, t: 'w', de: 'Möchten Sie ein neues Gerät oder das Geld zurück?', ar: 'هل تريد جهازًا جديدًا أم استرداد المال؟' },

    // 6 Redemittel: die eigene Meinung zu Werbung äußern (KB S. 27)
    { g: 6, t: 'w', de: 'Ich finde die Werbung am lustigsten, weil sie so frech ist.', sg: 'gut', ar: 'أجد هذا الإعلان الأكثر إضحاكًا، لأنّه جريء جدًّا.' },
    { g: 6, t: 'w', de: 'Die Werbung für das Handy gefällt mir am besten.', sg: 'gut', ar: 'إعلان الهاتف يعجبني أكثر من غيره.' },
    { g: 6, t: 'w', de: 'Die Werbung wirkt auf mich am modernsten.', sg: 'gut', ar: 'هذا الإعلان يبدو لي الأكثر حداثة.' },
    { g: 6, t: 'w', de: 'Die Werbung für den Staubsauger gefällt mir am wenigsten.', sg: 'schlecht', ar: 'إعلان المكنسة الكهربائية يعجبني أقلّ من غيره.' },
    { g: 6, t: 'w', de: 'Ich finde sie unmodern und langweilig.', sg: 'schlecht', ar: 'أجده قديم الطراز ومملًّا.' },
    { g: 6, t: 'w', de: 'Ich mag bei dieser Werbung die Farben nicht.', sg: 'schlecht', ar: 'لا تعجبني الألوان في هذا الإعلان.' }
  ],

  /* Redemittel „kurz und klar“ (KB S. 27): Frage/Situation → passende Antwort. k = Thema */
  dialog: [
    { k: 'rekl', q: 'Kann ich Ihnen helfen?', qa: 'هل يمكنني مساعدتك؟', r: 'Ja, bitte. Der Kopfhörer funktioniert nicht richtig.', ra: 'نعم، من فضلك. السمّاعة لا تعمل بشكل صحيح.' },
    { k: 'rekl', q: 'Was ist denn das Problem?', qa: 'ما المشكلة إذن؟', r: 'Der Staubsauger ist nach drei Tagen kaputtgegangen.', ra: 'المكنسة الكهربائية تعطّلت بعد ثلاثة أيام.' },
    { k: 'rekl', q: 'Haben Sie den Akku richtig geladen?', qa: 'هل شحنت البطارية بشكل صحيح؟', r: 'Ja, natürlich. Ich habe ihn die ganze Nacht geladen.', ra: 'نعم، طبعًا. شحنتها طوال الليل.' },
    { k: 'rekl', q: 'Haben Sie den Kassenzettel noch?', qa: 'هل ما زال معك إيصال الدفع؟', r: 'Ja, ich habe die Quittung noch. Hier ist sie.', ra: 'نعم، الإيصال ما زال معي. ها هو.' },
    { k: 'rekl', q: 'Haben Sie noch Garantie?', qa: 'هل ما زال عندك ضمان؟', r: 'Ja, ich habe noch ein Jahr Garantie.', ra: 'نعم، ما زال عندي ضمان لمدّة سنة.' },
    { k: 'rekl', q: 'Möchten Sie ein neues Gerät oder das Geld zurück?', qa: 'هل تريد جهازًا جديدًا أم استرداد المال؟', r: 'Ich möchte es lieber umtauschen. Ein neues Gerät, bitte.', ra: 'أفضّل أن أستبدله. جهازًا جديدًا من فضلك.' },
    { k: 'rekl', q: 'Kann ich das Gerät mal sehen?', qa: 'هل يمكنني أن أرى الجهاز؟', r: 'Natürlich, bitte schön. Die Taste hier funktioniert nicht.', ra: 'طبعًا، تفضّل. هذا المفتاح لا يعمل.' },
    { k: 'werb', q: 'Welche Werbung findest du am besten?', qa: 'أيّ إعلان تجده الأفضل؟', r: 'Die Werbung für das Handy gefällt mir am besten, weil sie so kreativ ist.', ra: 'إعلان الهاتف يعجبني أكثر، لأنّه مبدع جدًّا.' },
    { k: 'werb', q: 'Wie wirkt die Werbung auf dich?', qa: 'كيف يبدو لك هذا الإعلان؟', r: 'Sie wirkt auf mich sehr modern und frech.', ra: 'يبدو لي حديثًا جدًّا وجريئًا.' },
    { k: 'werb', q: 'Und welche Werbung gefällt dir gar nicht?', qa: 'وأيّ إعلان لا يعجبك إطلاقًا؟', r: 'Die Werbung für den Staubsauger gefällt mir am wenigsten. Ich finde sie langweilig.', ra: 'إعلان المكنسة الكهربائية يعجبني أقلّ شيء. أجده مملًّا.' },
    { k: 'werb', q: 'Was magst du an dieser Werbung nicht?', qa: 'ما الذي لا يعجبك في هذا الإعلان؟', r: 'Ich mag bei dieser Werbung die Farben nicht, sie sind zu dunkel.', ra: 'لا تعجبني الألوان في هذا الإعلان، إنّها غامقة جدًّا.' },
    { k: 'lassen', q: 'Hast du dein Handy selbst repariert?', qa: 'هل أصلحت هاتفك بنفسك؟', r: 'Nein, ich habe es im Geschäft reparieren lassen.', ra: 'لا، جعلتهم يصلحونه في المحلّ.' },
    { k: 'lassen', q: 'Wäschst du dein Auto selbst?', qa: 'هل تغسل سيارتك بنفسك؟', r: 'Nein, ich lasse es in der Waschanlage waschen.', ra: 'لا، أجعلهم يغسلونها في مغسلة السيارات.' },
    { k: 'lassen', q: 'Wer hat die Alarmanlage installiert?', qa: 'من ركّب جهاز الإنذار؟', r: 'Wir haben sie von einem Techniker installieren lassen.', ra: 'جعلنا فنّيًّا يركّبه.' },
    { k: 'folge', q: 'Warum hat Tarik immer eine Powerbank dabei?', qa: 'لماذا يحمل طارق دائمًا شاحنًا متنقّلًا؟', r: 'Er ist viel unterwegs, darum braucht er eine Powerbank.', ra: 'هو كثير التنقّل، لذلك يحتاج إلى شاحن متنقّل.' },
    { k: 'folge', q: 'Warum kauft sie nicht online?', qa: 'لماذا لا تشتري عبر الإنترنت؟', r: 'Online gibt es keine Beratung, sodass sie lieber ins Geschäft geht.', ra: 'على الإنترنت لا توجد استشارة، لذا تفضّل الذهاب إلى المحلّ.' },
    { k: 'folge', q: 'Warum hat sie so lange gespart?', qa: 'لماذا ادّخرت كل هذه المدّة؟', r: 'Der Kopfhörer war so teuer, dass sie lange sparen musste.', ra: 'السمّاعة كانت غالية جدًّا لدرجة أنّها اضطرّت أن تدّخر طويلًا.' },
    { k: 'gen', q: 'Wessen Laptop ist das?', qa: 'لابتوب من هذا؟', r: 'Das ist der Laptop meines Bruders.', ra: 'هذا لابتوب أخي.' },
    { k: 'gen', q: 'Warum habt ihr kein Smart Home?', qa: 'لماذا ليس عندكم بيت ذكيّ؟', r: 'Wegen der hohen Kosten.', ra: 'بسبب التكاليف العالية.' },
    { k: 'gen', q: 'Ist die Wohnung trotz der vielen Technik gemütlich?', qa: 'هل الشقّة مريحة رغم كثرة التقنيات؟', r: 'Ja, trotz der smarten Technik ist sie sehr gemütlich.', ra: 'نعم، رغم التقنية الذكية هي مريحة جدًّا.' }
  ],
  dialogThemen: {
    rekl: ['etwas reklamieren / umtauschen', 'الشكوى من عيب / الاستبدال'],
    werb: ['die eigene Meinung zu Werbung äußern', 'التعبير عن الرأي في الإعلانات'],
    lassen: ['lassen + Infinitiv', 'lassen + المصدر'],
    folge: ['Folgen: darum / sodass / so … dass', 'النتائج: darum / sodass / so … dass'],
    gen: ['Genitiv · wegen und trotz', 'المضاف إليه · wegen و trotz']
  },

  /* Rollenspiele: Sie spielen B. d = zwei Sätze, die an dieser Stelle NICHT passen */
  gespraeche: [
    {
      titel: 'Der Kopfhörer ist kaputt', titelAr: 'السمّاعة معطّلة', a: 'Verkäufer', b: 'Sie',
      sit: 'Sie haben vor zwei Wochen einen Kopfhörer gekauft. Jetzt funktioniert er nicht mehr. Sie gehen zurück ins Geschäft.', sitAr: 'اشتريت منذ أسبوعين سمّاعة. الآن لم تعد تعمل. تعود إلى المحلّ.',
      zeilen: [
        { p: 'a', de: 'Guten Tag! Kann ich Ihnen helfen?', ar: 'نهارك سعيد! هل يمكنني مساعدتك؟' },
        { p: 'b', de: 'Guten Tag! Ja, ich habe hier einen Kopfhörer gekauft. Er funktioniert nicht richtig.', ar: 'نهارك سعيد! نعم، اشتريت هنا سمّاعة. إنّها لا تعمل بشكل صحيح.', d: ['Guten Tag! Die Werbung wirkt auf mich sehr modern.', 'Guten Tag! Wegen der hohen Kosten haben wir kein Smart Home.'] },
        { p: 'a', de: 'Oh, das tut mir leid. Was ist denn das Problem?', ar: 'أوه، أنا آسف. ما المشكلة إذن؟' },
        { p: 'b', de: 'Auf der linken Seite höre ich nichts mehr, obwohl die Musik laut ist.', ar: 'في الجهة اليسرى لم أعد أسمع شيئًا، بالرغم من أنّ الموسيقى عالية.', d: ['Ich finde die Werbung am lustigsten.', 'Das ist der Laptop meines Bruders.'] },
        { p: 'a', de: 'Haben Sie den Akku geladen?', ar: 'هل شحنت البطارية؟' },
        { p: 'b', de: 'Ja, natürlich, die ganze Nacht. Ich habe ihn auch mit einem anderen Ladekabel getestet.', ar: 'نعم، طبعًا، طوال الليل. وجرّبتها أيضًا بكابل شحن آخر.', d: ['Ja, die Werbung gefällt mir am besten.', 'Ja, ich lasse mein Auto waschen.'] },
        { p: 'a', de: 'Haben Sie den Kassenzettel noch?', ar: 'هل ما زال معك إيصال الدفع؟' },
        { p: 'b', de: 'Ja, ich habe die Quittung noch. Hier ist sie. Ich habe ja noch zwei Jahre Garantie.', ar: 'نعم، الإيصال ما زال معي. ها هو. وما زال عندي ضمان لمدّة سنتين.', d: ['Ja, das Sonderangebot war gratis.', 'Ja, mein Fingerabdruck öffnet die Haustür.'] },
        { p: 'a', de: 'Gut. Möchten Sie einen neuen Kopfhörer oder das Geld zurück?', ar: 'جيد. هل تريد سمّاعة جديدة أم استرداد المال؟' },
        { p: 'b', de: 'Ich möchte ihn lieber umtauschen. Ich bin mit der Marke eigentlich sehr zufrieden.', ar: 'أفضّل أن أستبدلها. أنا في الحقيقة راضٍ جدًّا عن الماركة.', d: ['Ich finde sie unmodern und langweilig.', 'Der Sprachassistent nimmt alles auf.'] }
      ]
    },
    {
      titel: 'Welche Werbung ist die beste?', titelAr: 'أيّ إعلان هو الأفضل؟', a: 'Kursteilnehmer Ali', b: 'Sie',
      sit: 'Im Deutschkurs sehen Sie drei Werbeplakate: für ein Handy, für einen Staubsauger und für eine Bank. Sie sprechen mit Ali über Ihre Meinung.', sitAr: 'في دورة الألمانية ترى ثلاثة ملصقات إعلانية: لهاتف ولمكنسة كهربائية ولبنك. تتحدّث مع علي عن رأيك.',
      zeilen: [
        { p: 'a', de: 'Welche Werbung gefällt dir am besten?', ar: 'أيّ إعلان يعجبك أكثر شيء؟' },
        { p: 'b', de: 'Die Werbung für das Handy gefällt mir am besten, weil die Farben so schön sind.', ar: 'إعلان الهاتف يعجبني أكثر، لأنّ الألوان جميلة جدًّا.', d: ['Ich habe noch ein Jahr Garantie.', 'Haben Sie den Kassenzettel noch?'] },
        { p: 'a', de: 'Und wie findest du den Slogan?', ar: 'وكيف تجد الشعار؟' },
        { p: 'b', de: 'Ich finde den Slogan ausgezeichnet. Er ist kurz und ein bisschen frech, sodass man ihn nicht vergisst.', ar: 'أجد الشعار ممتازًا. إنّه قصير وجريء قليلًا، لذا لا ينساه المرء.', d: ['Ich finde den Slogan im Geldautomaten.', 'Möchten Sie ein neues Gerät oder das Geld zurück?'] },
        { p: 'a', de: 'Welche Werbung gefällt dir am wenigsten?', ar: 'أيّ إعلان يعجبك أقلّ شيء؟' },
        { p: 'b', de: 'Die Werbung für den Staubsauger. Ich finde sie unmodern und langweilig.', ar: 'إعلان المكنسة الكهربائية. أجده قديم الطراز ومملًّا.', d: ['Ich habe die Quittung noch.', 'Der Akku lädt gerade.'] },
        { p: 'a', de: 'Wirklich? Die Frau auf dem Foto ist doch sympathisch.', ar: 'حقًّا؟ المرأة في الصورة لطيفة.' },
        { p: 'b', de: 'Das stimmt, aber ich mag bei dieser Werbung den Text nicht. Er ist viel zu lang.', ar: 'هذا صحيح، لكن لا يعجبني النصّ في هذا الإعلان. إنّه طويل جدًّا.', d: ['Das stimmt. Ich lasse mein Handy reparieren.', 'Das stimmt. Kann ich das Gerät zurückgeben?'] },
        { p: 'a', de: 'Lässt du dich von Werbung beeinflussen?', ar: 'هل تدع الإعلانات تؤثّر عليك؟' },
        { p: 'b', de: 'Manchmal schon. Aber ich vertraue den Bewertungen von anderen Kunden mehr als der Werbung.', ar: 'أحيانًا نعم. لكنّي أثق بتقييمات الزبائن الآخرين أكثر من الإعلانات.', d: ['Manchmal. Wessen Laptop ist das?', 'Manchmal. Haben Sie den Akku geladen?'] }
      ]
    },
    {
      titel: 'Ein Smart Home?', titelAr: 'بيت ذكيّ؟', a: 'Nachbar Herr Krüger', b: 'Sie',
      sit: 'Ihr Nachbar Herr Krüger hat seine Wohnung zu einem Smart Home gemacht. Er zeigt Ihnen alles. Sie sind interessiert, aber auch skeptisch.', sitAr: 'جارك السيد كروغر حوّل شقّته إلى بيت ذكيّ. يُريك كل شيء. أنت مهتمّ، لكنّك متشكّك أيضًا.',
      zeilen: [
        { p: 'a', de: 'Schauen Sie mal: Das Licht geht automatisch an, wenn ich ins Zimmer komme.', ar: 'انظر: الضوء يشتغل تلقائيًّا عندما أدخل الغرفة.' },
        { p: 'b', de: 'Das ist ja praktisch! Und kann man die Heizung auch steuern?', ar: 'هذا عمليّ جدًّا! وهل يمكن التحكّم في التدفئة أيضًا؟', d: ['Das ist ja praktisch! Haben Sie den Kassenzettel noch?', 'Ich möchte die Powerbank umtauschen.'] },
        { p: 'a', de: 'Ja, mit dem Handy. Auch wenn ich nicht zu Hause bin.', ar: 'نعم، بالهاتف. حتى لو لم أكن في البيت.' },
        { p: 'b', de: 'Toll. Aber ist das nicht teuer? Wir haben wegen der hohen Kosten noch kein Smart Home.', ar: 'رائع. لكن أليس هذا غاليًا؟ ليس عندنا بيت ذكيّ بعد بسبب التكاليف العالية.', d: ['Toll. Die Werbung für den Staubsauger gefällt mir am wenigsten.', 'Toll. Der Kopfhörer funktioniert nicht richtig.'] },
        { p: 'a', de: 'Am Anfang schon. Aber die Heizung ist so sparsam, dass ich jetzt viel Geld spare.', ar: 'في البداية نعم. لكنّ التدفئة موفّرة جدًّا لدرجة أنّي أوفّر الآن مالًا كثيرًا.' },
        { p: 'b', de: 'Dann lohnt es sich ja. Und was ist mit der Sicherheit? Ich habe von Hackern gehört.', ar: 'إذن الأمر يستحقّ. وماذا عن الأمان؟ سمعت عن القراصنة.', d: ['Dann lohnt es sich. Ich finde sie unmodern.', 'Dann lohnt es sich. Ich habe noch ein Jahr Garantie.'] },
        { p: 'a', de: 'Das ist eine Gefahr, ja. Aber ich habe auch eine Alarmanlage gegen Einbrüche.', ar: 'هذا خطر، نعم. لكن عندي أيضًا جهاز إنذار ضدّ السطو.' },
        { p: 'b', de: 'Und der Sprachassistent? Nimmt er nicht alles auf, was Sie sagen?', ar: 'والمساعد الصوتيّ؟ ألا يسجّل كل ما تقوله؟', d: ['Und der Kassenzettel? Haben Sie ihn noch?', 'Und die Werbung? Wirkt sie modern?'] },
        { p: 'a', de: 'Vielleicht. Deshalb schalte ich ihn nachts immer aus.', ar: 'ربما. لذلك أطفئه دائمًا في الليل.' },
        { p: 'b', de: 'Interessant. Trotz der Gefahren finde ich die Idee gut. Vielleicht schaffe ich mir auch eine smarte Heizung an.', ar: 'مثير للاهتمام. رغم المخاطر أجد الفكرة جيدة. ربما أقتني أنا أيضًا تدفئة ذكية.', d: ['Interessant. Ich möchte das Geld zurück.', 'Interessant. Die Taste funktioniert nicht.'] }
      ]
    },
    {
      titel: 'Am Bankschalter', titelAr: 'عند شبّاك البنك', a: 'Bankangestellte', b: 'Sie',
      sit: 'Der Geldautomat hat Ihre EC-Karte nicht zurückgegeben. Sie gehen zum Schalter in der Bank.', sitAr: 'ماكينة الصرّاف الآلي لم تُرجع بطاقتك البنكية. تذهب إلى الشبّاك في البنك.',
      zeilen: [
        { p: 'a', de: 'Guten Morgen! Was kann ich für Sie tun?', ar: 'صباح الخير! ماذا يمكنني أن أفعل لك؟' },
        { p: 'b', de: 'Guten Morgen! Der Geldautomat draußen hat meine EC-Karte nicht zurückgegeben.', ar: 'صباح الخير! ماكينة الصرّاف في الخارج لم تُرجع بطاقتي البنكية.', d: ['Guten Morgen! Die Werbung für das Handy gefällt mir am besten.', 'Guten Morgen! Ich lasse mein Auto waschen.'] },
        { p: 'a', de: 'Oh. Haben Sie vielleicht dreimal die falsche Geheimzahl eingegeben?', ar: 'أوه. هل أدخلت ربما الرقم السرّيّ الخطأ ثلاث مرّات؟' },
        { p: 'b', de: 'Ja, leider. Ich war so nervös, dass ich die Zahl vergessen habe.', ar: 'نعم، للأسف. كنت متوتّرًا جدًّا لدرجة أنّي نسيت الرقم.', d: ['Ja. Die Waschmaschine ist sehr sparsam.', 'Ja. Der Slogan ist sehr frech.'] },
        { p: 'a', de: 'Das passiert oft. Haben Sie Ihren Ausweis dabei?', ar: 'هذا يحدث كثيرًا. هل بطاقة هويّتك معك؟' },
        { p: 'b', de: 'Ja, hier ist er. Kann ich die Karte heute noch zurückbekommen?', ar: 'نعم، ها هي. هل يمكنني استرجاع البطاقة اليوم؟', d: ['Ja. Haben Sie den Akku geladen?', 'Ja. Die Werbung wirkt auf mich modern.'] },
        { p: 'a', de: 'Leider nicht. Aus Sicherheitsgründen bekommen Sie eine neue Karte per Post.', ar: 'للأسف لا. لأسباب أمنية ستحصل على بطاقة جديدة بالبريد.' },
        { p: 'b', de: 'Und wie bekomme ich bis dahin Geld von meinem Girokonto?', ar: 'وكيف أحصل حتى ذلك الوقت على مال من حسابي الجاري؟', d: ['Und wessen Staubsauger ist das?', 'Und wie wirkt die Werbung auf Sie?'] },
        { p: 'a', de: 'Sie können hier am Schalter Geld abheben. Das ist gratis.', ar: 'يمكنك سحب المال هنا عند الشبّاك. هذا مجّانيّ.' },
        { p: 'b', de: 'Sehr gut, dann hebe ich 200 Euro ab. Vielen Dank für Ihre Hilfe!', ar: 'جيد جدًّا، إذن سأسحب 200 يورو. شكرًا جزيلًا على مساعدتك!', d: ['Sehr gut. Ich finde sie unmodern und langweilig.', 'Sehr gut. Ich habe noch ein Jahr Garantie.'] }
      ]
    },
    {
      titel: 'Ein neues Handy kaufen', titelAr: 'شراء هاتف جديد', a: 'Verkäuferin', b: 'Sie',
      sit: 'Ihr altes Handy ist zu langsam und der Akku hält nicht lange. Sie möchten sich ein neues Handy anschaffen und lassen sich im Geschäft beraten.', sitAr: 'هاتفك القديم بطيء جدًّا والبطارية لا تدوم طويلًا. تريد أن تقتني هاتفًا جديدًا وتطلب الاستشارة في المحلّ.',
      zeilen: [
        { p: 'a', de: 'Hallo! Suchen Sie etwas Bestimmtes?', ar: 'مرحبًا! هل تبحث عن شيء معيّن؟' },
        { p: 'b', de: 'Ja, ich möchte mir ein neues Handy anschaffen. Mein altes ist so langsam, dass ich mich jeden Tag ärgere.', ar: 'نعم، أريد أن أقتني هاتفًا جديدًا. هاتفي القديم بطيء جدًّا لدرجة أنّي أغضب كل يوم.', d: ['Ja, ich habe die Quittung noch.', 'Ja, die Werbung für den Staubsauger gefällt mir am wenigsten.'] },
        { p: 'a', de: 'Was ist Ihnen besonders wichtig?', ar: 'ما المهمّ بالنسبة لك بشكل خاصّ؟' },
        { p: 'b', de: 'Der Akku. Ich bin viel unterwegs, darum muss er mindestens einen Tag halten.', ar: 'البطارية. أنا كثير التنقّل، لذلك يجب أن تدوم يومًا على الأقلّ.', d: ['Der Kassenzettel. Haben Sie ihn noch?', 'Die Alarmanlage. Sie geht los.'] },
        { p: 'a', de: 'Dann empfehle ich Ihnen dieses Modell. Es ist gerade im Sonderangebot, mit 15 Prozent Rabatt.', ar: 'إذن أنصحك بهذا الموديل. إنّه في عرض خاصّ الآن، بخصم 15 بالمئة.' },
        { p: 'b', de: 'Klingt gut. Kann ich es kurz testen?', ar: 'يبدو جيدًا. هل يمكنني أن أجرّبه قليلًا؟', d: ['Klingt gut. Ich möchte das Geld zurück.', 'Klingt gut. Wessen Laptop ist das?'] },
        { p: 'a', de: 'Natürlich. Sie können es auch mit dem Fingerabdruck entsperren.', ar: 'طبعًا. يمكنك أيضًا فتح قفله ببصمة الإصبع.' },
        { p: 'b', de: 'Das ist ja praktisch! Ist ein Ladekabel dabei?', ar: 'هذا عمليّ جدًّا! هل كابل الشحن مرفق؟', d: ['Das ist ja praktisch! Der Staubsauger ist kaputt.', 'Das ist ja praktisch! Ich finde sie langweilig.'] },
        { p: 'a', de: 'Ja, und eine Hülle bekommen Sie gratis dazu.', ar: 'نعم، وستحصل على غلاف مجّانًا معه.' },
        { p: 'b', de: 'Super, dann nehme ich es. Kann ich mit EC-Karte bezahlen?', ar: 'رائع، إذن سآخذه. هل يمكنني الدفع ببطاقة البنك؟', d: ['Super. Ich habe noch ein Jahr Garantie.', 'Super. Die Werbung wirkt auf mich am modernsten.'] }
      ]
    }
  ],

  /* Sprechkarten (DTZ / Goethe B1): Frage → Musterantwort auf B1-Niveau mit Konnektor */
  fragen: [
    { stich: 'Lieblingsgerät?', q: 'Welches Gerät benutzen Sie am meisten?', qa: 'أيّ جهاز تستخدمه أكثر شيء؟', a: 'Mein Handy, weil ich damit telefoniere, lerne und mit meiner Familie in Ägypten chatte.', aa: 'هاتفي، لأنّي أتّصل وأتعلّم وأدردش به مع عائلتي في مصر.' },
    { stich: 'Ohne Handy?', q: 'Könnten Sie einen Tag ohne Handy leben?', qa: 'هل تستطيع أن تعيش يومًا بدون هاتف؟', a: 'Ein Tag ginge, obwohl es schwer wäre. Eine Woche könnte ich nicht.', aa: 'يوم واحد ممكن، رغم أنّه سيكون صعبًا. أسبوعًا لا أستطيع.' },
    { stich: 'Reklamieren?', q: 'Haben Sie schon einmal etwas reklamiert?', qa: 'هل اشتكيت من عيب في منتج من قبل؟', a: 'Ja, eine Waschmaschine. Sie ist nach einem Monat kaputtgegangen, deshalb habe ich sie umgetauscht.', aa: 'نعم، غسّالة. تعطّلت بعد شهر، لذلك استبدلتها.' },
    { stich: 'Quittung?', q: 'Heben Sie Quittungen auf?', qa: 'هل تحتفظ بالإيصالات؟', a: 'Ja, bei teuren Geräten immer, damit ich sie bei Problemen umtauschen kann.', aa: 'نعم، دائمًا عند الأجهزة الغالية، لكي أستطيع استبدالها عند حدوث مشاكل.' },
    { stich: 'Reparieren?', q: 'Reparieren Sie Geräte selbst?', qa: 'هل تصلح الأجهزة بنفسك؟', a: 'Nein, ich lasse sie reparieren, weil ich technisch nicht so gut bin.', aa: 'لا، أجعل غيري يصلحها، لأنّي لست جيدًا تقنيًّا.' },
    { stich: 'Online oder Geschäft?', q: 'Kaufen Sie Elektronik lieber online oder im Geschäft?', qa: 'هل تفضّل شراء الإلكترونيات عبر الإنترنت أم من المحلّ؟', a: 'Im Geschäft, weil ich die Geräte dort testen kann und eine Beratung bekomme.', aa: 'من المحلّ، لأنّي أستطيع تجربة الأجهزة هناك وأحصل على استشارة.' },
    { stich: 'Smart Home?', q: 'Möchten Sie in einem Smart Home wohnen?', qa: 'هل تريد أن تسكن في بيت ذكيّ؟', a: 'Einerseits finde ich es praktisch, andererseits habe ich Angst vor Hackern.', aa: 'من ناحية أجده عمليًّا، ومن ناحية أخرى أخاف من القراصنة.' },
    { stich: 'Sprachassistent?', q: 'Benutzen Sie einen Sprachassistenten?', qa: 'هل تستخدم مساعدًا صوتيًّا؟', a: 'Nein, da er alles aufnimmt, was wir zu Hause sagen.', aa: 'لا، بما أنّه يسجّل كل ما نقوله في البيت.' },
    { stich: 'Werbung?', q: 'Welche Werbung gefällt Ihnen?', qa: 'أيّ إعلانات تعجبك؟', a: 'Mir gefällt lustige Werbung am besten, weil ich sie mir gut merken kann.', aa: 'تعجبني الإعلانات المضحكة أكثر، لأنّي أستطيع تذكّرها جيدًا.' },
    { stich: 'Beeinflusst?', q: 'Lassen Sie sich von Werbung beeinflussen?', qa: 'هل تدع الإعلانات تؤثّر عليك؟', a: 'Manchmal, besonders bei Sonderangeboten. Trotzdem vergleiche ich immer die Preise.', aa: 'أحيانًا، خصوصًا عند العروض الخاصّة. ومع ذلك أقارن الأسعار دائمًا.' },
    { stich: 'Werbung in Ägypten?', q: 'Wie ist Werbung in Ägypten?', qa: 'كيف هي الإعلانات في مصر؟', a: 'Im Ramadan gibt es im Fernsehen so viel Werbung, dass die Serien sehr lang dauern.', aa: 'في رمضان توجد في التلفزيون إعلانات كثيرة جدًّا لدرجة أنّ المسلسلات تطول جدًّا.' },
    { stich: 'Bezahlen?', q: 'Wie bezahlen Sie meistens?', qa: 'كيف تدفع غالبًا؟', a: 'Meistens mit EC-Karte, weil es schnell geht. Kleine Beträge bezahle ich bar.', aa: 'غالبًا ببطاقة البنك، لأنّ ذلك سريع. المبالغ الصغيرة أدفعها نقدًا.' },
    { stich: 'Sparen?', q: 'Worauf achten Sie beim Kauf einer Waschmaschine?', qa: 'إلامَ تنتبه عند شراء غسّالة؟', a: 'Sie muss sparsam sein, damit ich Strom und Wasser spare.', aa: 'يجب أن تكون موفّرة، لكي أوفّر الكهرباء والماء.' },
    { stich: 'Lohnt sich?', q: 'Lohnt es sich, ein altes Handy reparieren zu lassen?', qa: 'هل يستحقّ إصلاح هاتف قديم؟', a: 'Das kommt auf den Preis an. Wenn die Reparatur zu teuer ist, kaufe ich lieber ein neues.', aa: 'هذا يعتمد على السعر. إذا كان الإصلاح غاليًا جدًّا، أفضّل أن أشتري هاتفًا جديدًا.' },
    { stich: 'Technik für Eltern?', q: 'Wie kommen Ihre Eltern mit Technik zurecht?', qa: 'كيف يتعامل والداك مع التقنية؟', a: 'Mein Vater kann das Smartphone kaum bedienen, deshalb helfe ich ihm per Videoanruf.', aa: 'أبي بالكاد يستطيع استخدام الهاتف الذكيّ، لذلك أساعده عبر مكالمة فيديو.' }
  ],

  /* Situationen für die Kapitelprüfung: a = richtige Wendung (= Eintrag in w), d = 3 Ablenker */
  sit: [
    { a: 'Der Kopfhörer funktioniert nicht richtig.', d: ['Was ist denn das Problem?', 'Die Werbung wirkt auf mich am modernsten.', 'Möchten Sie ein neues Gerät oder das Geld zurück?'], s: 'Im Geschäft fragt der Verkäufer: „Kann ich Ihnen helfen?“ Ihr Kopfhörer macht manchmal keinen Ton.', sa: 'في المحلّ يسأل البائع: «هل يمكنني مساعدتك؟» سمّاعتك لا تُصدر صوتًا أحيانًا.' },
    { a: 'Ich bin mit dem Staubsauger leider gar nicht zufrieden.', d: ['Haben Sie den Akku geladen?', 'Die Werbung für das Handy gefällt mir am besten.', 'Haben Sie den Kassenzettel noch?'], s: 'Der neue Staubsauger ist laut und macht nicht gut sauber. Sie sagen das im Geschäft.', sa: 'المكنسة الكهربائية الجديدة صاخبة ولا تنظّف جيدًا. تقول ذلك في المحلّ.' },
    { a: 'Ich möchte die Powerbank umtauschen.', d: ['Was ist denn das Problem?', 'Ich finde sie unmodern und langweilig.', 'Haben Sie den Akku geladen?'], s: 'Die Powerbank ist kaputt. Sie möchten kein Geld zurück, sondern eine neue Powerbank.', sa: 'الشاحن المتنقّل معطّل. لا تريد استرداد المال، بل شاحنًا جديدًا.' },
    { a: 'Kann ich das Gerät zurückgeben?', d: ['Haben Sie den Kassenzettel noch?', 'Die Werbung wirkt auf mich am modernsten.', 'Was ist denn das Problem?'], s: 'Sie haben einen Mixer gekauft, aber Sie brauchen ihn doch nicht. Sie möchten ihn wieder ins Geschäft bringen.', sa: 'اشتريت خلّاطًا، لكنّك لا تحتاج إليه في الحقيقة. تريد أن تعيده إلى المحلّ.' },
    { a: 'Ich habe die Quittung noch.', d: ['Haben Sie den Kassenzettel noch?', 'Ich mag bei dieser Werbung die Farben nicht.', 'Möchten Sie ein neues Gerät oder das Geld zurück?'], s: 'Die Verkäuferin sagt: „Ohne Beleg kann ich nichts machen.“ Zum Glück ist der Zettel in Ihrer Tasche.', sa: 'البائعة تقول: «بدون إيصال لا أستطيع فعل شيء.» لحسن الحظّ الورقة في حقيبتك.' },
    { a: 'Ich habe noch ein Jahr Garantie.', d: ['Haben Sie noch Garantie?', 'Was ist denn das Problem?', 'Die Werbung für das Handy gefällt mir am besten.'], s: 'Der Verkäufer sagt: „Die Reparatur kostet 80 Euro.“ Aber Sie haben den Laptop erst vor einem Jahr gekauft, mit zwei Jahren Garantie.', sa: 'البائع يقول: «الإصلاح يكلّف 80 يورو.» لكنّك اشتريت اللابتوب منذ سنة فقط، بضمان لمدّة سنتين.' },
    { a: 'Was ist denn das Problem?', d: ['Der Kopfhörer funktioniert nicht richtig.', 'Ich möchte die Powerbank umtauschen.', 'Ich habe die Quittung noch.'], s: 'Sie arbeiten im Elektrogeschäft. Ein Kunde kommt mit einem Handy und sieht unzufrieden aus.', sa: 'تعمل في محلّ أجهزة كهربائية. زبون يأتي بهاتف ويبدو غير راضٍ.' },
    { a: 'Haben Sie den Akku geladen?', d: ['Ich habe noch ein Jahr Garantie.', 'Kann ich das Gerät zurückgeben?', 'Ich finde sie unmodern und langweilig.'], s: 'Sie arbeiten im Geschäft. Eine Kundin sagt: „Die Kamera geht nicht an.“ Vielleicht ist die Batterie leer.', sa: 'تعمل في المحلّ. زبونة تقول: «الكاميرا لا تشتغل.» ربما البطارية فارغة.' },
    { a: 'Haben Sie den Kassenzettel noch?', d: ['Ich habe die Quittung noch.', 'Der Kopfhörer funktioniert nicht richtig.', 'Die Werbung für den Staubsauger gefällt mir am wenigsten.'], s: 'Sie arbeiten im Geschäft. Ein Kunde möchte etwas umtauschen. Sie brauchen den Beleg vom Kauf.', sa: 'تعمل في المحلّ. زبون يريد أن يستبدل شيئًا. تحتاج إلى إيصال الشراء.' },
    { a: 'Möchten Sie ein neues Gerät oder das Geld zurück?', d: ['Ich möchte die Powerbank umtauschen.', 'Kann ich das Gerät zurückgeben?', 'Ich bin mit dem Staubsauger leider gar nicht zufrieden.'], s: 'Sie arbeiten im Geschäft. Das Gerät ist wirklich kaputt. Sie bieten dem Kunden zwei Möglichkeiten an.', sa: 'تعمل في المحلّ. الجهاز معطّل فعلًا. تعرض على الزبون إمكانيتين.' },
    { a: 'Ich finde die Werbung am lustigsten, weil sie so frech ist.', d: ['Ich finde sie unmodern und langweilig.', 'Haben Sie den Akku geladen?', 'Ich habe die Quittung noch.'], s: 'Im Kurs vergleichen Sie Werbeplakate. Bei einem Plakat mussten Sie laut lachen.', sa: 'في الدورة تقارن ملصقات إعلانية. عند أحد الملصقات ضحكت بصوت عالٍ.' },
    { a: 'Die Werbung für das Handy gefällt mir am besten.', d: ['Die Werbung für den Staubsauger gefällt mir am wenigsten.', 'Ich mag bei dieser Werbung die Farben nicht.', 'Kann ich das Gerät zurückgeben?'], s: 'Die Lehrerin fragt: „Welche Werbung ist für Sie die Nummer eins?“ Sie wählen die Handywerbung.', sa: 'المعلّمة تسأل: «أيّ إعلان هو رقم واحد بالنسبة لك؟» تختار إعلان الهاتف.' },
    { a: 'Die Werbung wirkt auf mich am modernsten.', d: ['Ich finde sie unmodern und langweilig.', 'Haben Sie noch Garantie?', 'Was ist denn das Problem?'], s: 'Sie beschreiben den Eindruck von einer Werbung: neue Technik, junge Leute, coole Musik.', sa: 'تصف انطباعك عن إعلان: تقنية جديدة وشباب وموسيقى عصرية.' },
    { a: 'Die Werbung für den Staubsauger gefällt mir am wenigsten.', d: ['Die Werbung für das Handy gefällt mir am besten.', 'Die Werbung wirkt auf mich am modernsten.', 'Ich möchte die Powerbank umtauschen.'], s: 'Von drei Werbungen ist eine für Sie die schlechteste: die für den Staubsauger.', sa: 'من بين ثلاثة إعلانات أحدها هو الأسوأ بالنسبة لك: إعلان المكنسة الكهربائية.' },
    { a: 'Ich finde sie unmodern und langweilig.', d: ['Die Werbung wirkt auf mich am modernsten.', 'Ich finde die Werbung am lustigsten, weil sie so frech ist.', 'Haben Sie den Kassenzettel noch?'], s: 'Die Werbung sieht aus wie vor 30 Jahren und hat keine gute Idee. Was sagen Sie?', sa: 'الإعلان يبدو كأنّه من 30 سنة وليس فيه فكرة جيدة. ماذا تقول؟' },
    { a: 'Ich mag bei dieser Werbung die Farben nicht.', d: ['Die Werbung für das Handy gefällt mir am besten.', 'Ich habe noch ein Jahr Garantie.', 'Die Werbung wirkt auf mich am modernsten.'], s: 'Der Text der Werbung ist gut, aber das Braun und Grau gefallen Ihnen gar nicht.', sa: 'نصّ الإعلان جيد، لكنّ البنّيّ والرماديّ لا يعجبانك إطلاقًا.' }
  ],

  /* Lückentexte für die Kapitelprüfung */
  texte: [
    {
      titel: 'Eine Reklamation', titelAr: 'شكوى من عيب',
      text: 'Letzte Woche ist mein neuer Staubsauger (1:kaputtgegangen). Zum Glück hatte ich die (2:Quittung) noch.\nIm Geschäft habe ich ihn (3:reklamiert). Der Verkäufer hat gefragt: „Möchten Sie das Geld zurück oder ein neues Gerät?“\nIch wollte ihn (4:umtauschen), weil ich mit der Marke sonst sehr (5:zufrieden) bin.\nDa ich noch zwei Jahre (6:Garantie) hatte, musste ich nichts bezahlen.',
      bank: ['frech', 'Garantie', 'Geheimzahl', 'kaputtgegangen', 'Quittung', 'reklamiert', 'umtauschen', 'zufrieden']
    },
    {
      titel: 'Unser Smart Home', titelAr: 'بيتنا الذكيّ',
      text: 'Seit einem Jahr wohnen wir in einem (1:Neubau). Hier geht das Licht (2:automatisch) an, wenn man ins Zimmer kommt.\nDie Heizung können wir mit dem Handy (3:steuern). Die (4:Haustür) öffnet sich mit dem Fingerabdruck.\nWegen der (5:Gefahr) von Einbrüchen haben wir auch eine Alarmanlage.\nEinen Sprachassistenten haben wir nicht, weil er alles (6:aufnimmt), was man sagt.',
      bank: ['aufnimmt', 'automatisch', 'Gefahr', 'Haustür', 'Neubau', 'Rabatt', 'Slogan', 'steuern']
    }
  ]
};
