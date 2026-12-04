/* Wortschatztrainer – Netzwerk neu B1, Kapitel 9 „Kunststücke“
   Quellen: Übungsbuch Lernwortschatz S. 112–113 + Kursbuch „kurz und klar“ S. 109.
   B1-Schwerpunkt: nachfragen, Aussagen verstärken und relativieren (wie gefällt einem etwas?);
   Stellung von „nicht“, nicht … sondern, Adjektive ohne Artikel.
   t: n = Nomen, v = Verb, x = Wort, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['b1-9'] = {
  kurs: 'b1', k: 9, titel: 'Kunststücke', quelle: 'Lernwortschatz (ÜB S. 112–113) · kurz und klar (KB S. 109)',
  gruppen: [
    { de: 'Kunstobjekte und in der Galerie', ar: 'أعمال فنّية وفي المعرض' },
    { de: 'rund um die Musik', ar: 'حول الموسيقى' },
    { de: 'auf der Bühne und rund um die Aufführung', ar: 'على المسرح وحول العرض' },
    { de: 'Gegenstände', ar: 'أشياء' },
    { de: 'Eigenschaften', ar: 'الصفات' },
    { de: 'Redemittel: nachfragen', ar: 'تعبيرات: الاستفسار' },
    { de: 'Redemittel: sagen, wie einem etwas gefällt', ar: 'تعبيرات: قول مدى إعجابك بشيء' },
    { de: 'andere wichtige Wörter und Wendungen', ar: 'كلمات وعبارات مهمة أخرى' }
  ],
  w: [
    // 0 Kunstobjekte und in der Galerie
    { g: 0, t: 'n', de: 'das Kunstwerk', pl: 'die Kunstwerke', ar: 'العمل الفنّيّ', s: 'Im Museum hängen viele berühmte {Kunstwerke}.', sa: 'في المتحف معلّقة أعمال فنّية مشهورة كثيرة.' },
    { g: 0, t: 'n', de: 'die Installation', pl: 'die Installationen', ar: 'العمل الفنّيّ التركيبيّ', s: 'Die {Installation} besteht aus hundert alten Fahrrädern.', sa: 'العمل الفنّيّ التركيبيّ يتكوّن من مئة درّاجة قديمة.' },
    { g: 0, t: 'n', de: 'die Statue', pl: 'die Statuen', ar: 'التمثال', s: 'Die {Statue} von Ramses ist sehr groß.', sa: 'تمثال رمسيس كبير جدًّا.' },
    { g: 0, t: 'n', de: 'der Brunnen', pl: 'die Brunnen', ar: 'النافورة', s: 'In der Mitte des Platzes steht ein schöner {Brunnen}.', sa: 'في وسط الساحة توجد نافورة جميلة.' },
    { g: 0, t: 'n', de: 'die Auktion', pl: 'die Auktionen', ar: 'المزاد', s: 'Das Bild wurde auf einer {Auktion} für eine Million Euro verkauft.', sa: 'اللوحة بيعت في مزاد بمليون يورو.' },
    { g: 0, t: 'n', de: 'das Original', pl: 'die Originale', ar: 'النسخة الأصلية', s: 'Das Bild ist ein {Original}, keine Kopie.', sa: 'اللوحة أصلية، ليست نسخة.' },
    { g: 0, t: 'x', de: 'original', ar: 'أصليّ', s: 'Diese Lampe ist {original} aus den 50er-Jahren.', sa: 'هذا المصباح أصليّ من الخمسينيات.' },
    { g: 0, t: 'n', de: 'die Galerie', pl: 'die Galerien', ar: 'المعرض الفنّيّ (الجاليري)', s: 'In der {Galerie} kann man die Bilder auch kaufen.', sa: 'في الجاليري يمكن شراء اللوحات أيضًا.' },
    { g: 0, t: 'n', de: 'die Eröffnung', pl: 'die Eröffnungen', ar: 'الافتتاح', s: 'Zur {Eröffnung} der Ausstellung kamen über 200 Gäste.', sa: 'إلى افتتاح المعرض جاء أكثر من 200 ضيف.' },
    { g: 0, t: 'v', de: 'anregen', f: 'an|regen zu + D., regte an, hat angeregt', ar: 'يحثّ على (يثير)', s: 'Das Bild {regt} zum Nachdenken {an}.', sa: 'اللوحة تحثّ على التفكير.' },
    { g: 0, t: 'v', de: 'ansprechen', f: 'an|sprechen, er spricht an, sprach an, hat angesprochen', ar: 'يعجب (يلمس المشاعر)', s: 'Das Bild {spricht} mich nicht {an}.', sa: 'اللوحة لا تعجبني (لا تلمسني).' },
    { g: 0, t: 'n', de: 'die Ölfarbe', pl: 'die Ölfarben', ar: 'الألوان الزيتية', s: 'Der Maler arbeitet am liebsten mit {Ölfarben}.', sa: 'الرسّام يفضّل العمل بالألوان الزيتية.' },
    { g: 0, t: 'n', de: 'der Geschmack', pl: 'die Geschmäcker', ar: 'الذوق', s: 'Über {Geschmack} kann man nicht streiten.', sa: 'الأذواق لا تُناقش.' },
    { g: 0, t: 'n', de: 'die Käuferin', pl: 'die Käuferinnen', f: 'der Käufer', ar: 'المشترية', s: 'Die {Käuferin} hat das Bild sofort bezahlt.', sa: 'المشترية دفعت ثمن اللوحة فورًا.' },
    { g: 0, t: 'x', de: 'künstlerisch', ar: 'فنّيّ', s: 'Meine Tochter ist sehr {künstlerisch}, sie malt jeden Tag.', sa: 'ابنتي فنّانة جدًّا، ترسم كل يوم.' },
    { g: 0, t: 'v', de: 'sich handeln', f: 'es handelt sich um + A., handelte sich, hat sich gehandelt', ar: 'يتعلّق الأمر بـ', s: 'Bei diesem Bild {handelt} es sich um ein Original.', sa: 'هذه اللوحة يتعلّق الأمر فيها بنسخة أصلية.' },
    { g: 0, t: 'v', de: 'beschädigen', f: 'beschädigte, hat beschädigt', ar: 'يُتلف', s: 'Bei der Reinigung hat jemand das Kunstwerk {beschädigt}.', sa: 'أثناء التنظيف أتلف أحدهم العمل الفنّيّ.', konj: { ich: 'beschädige', du: 'beschädigst', er: 'beschädigt', Sie: 'beschädigen' } },
    { g: 0, t: 'n', de: 'die Ausstellung', pl: 'die Ausstellungen', ar: 'المعرض', s: 'Die {Ausstellung} ist noch bis Ende Mai geöffnet.', sa: 'المعرض مفتوح حتى نهاية مايو.' },
    { g: 0, t: 'n', de: 'die Künstlerin', pl: 'die Künstlerinnen', f: 'der Künstler', ar: 'الفنّانة', s: 'Die {Künstlerin} erklärt den Besuchern ihre Bilder.', sa: 'الفنّانة تشرح للزوّار لوحاتها.' },
    { g: 0, t: 'n', de: 'die Kopie', pl: 'die Kopien', ar: 'النسخة', s: 'Das ist nicht das Original, sondern nur eine {Kopie}.', sa: 'هذه ليست الأصلية، بل مجرّد نسخة.' },
    { g: 0, t: 'v', de: 'malen', f: 'malte, hat gemalt', ar: 'يرسم (بالألوان)', s: 'Meine Tochter {malt} am liebsten Tiere.', sa: 'ابنتي تفضّل رسم الحيوانات.', konj: { ich: 'male', du: 'malst', er: 'malt', Sie: 'malen' } },
    { g: 0, t: 'n', de: 'der Eintritt', pl: 'die Eintritte', ar: 'رسم الدخول', s: 'Der {Eintritt} für Kinder ist frei.', sa: 'الدخول مجّانيّ للأطفال.' },
    { g: 0, t: 'n', de: 'die Putzfirma', pl: 'die Putzfirmen', ar: 'شركة التنظيف', s: 'Die {Putzfirma} kommt jeden Montag ins Museum.', sa: 'شركة التنظيف تأتي إلى المتحف كل اثنين.' },

    // 1 rund um die Musik
    { g: 1, t: 'v', de: 'musizieren', f: 'musizierte, hat musiziert', ar: 'يعزف الموسيقى', s: 'Am Abend {musizieren} wir zusammen im Garten.', sa: 'في المساء نعزف الموسيقى معًا في الحديقة.', konj: { ich: 'musiziere', du: 'musizierst', er: 'musiziert', Sie: 'musizieren' } },
    { g: 1, t: 'v', de: 'bewegen', f: 'bewegte, hat bewegt · Die Musik bewegt mich.', ar: 'يؤثّر في (يحرّك المشاعر)', s: 'Die Musik {bewegt} mich. Sie macht mich traurig.', sa: 'الموسيقى تؤثّر فيّ. تجعلني حزينًا.', konj: { ich: 'bewege', du: 'bewegst', er: 'bewegt', Sie: 'bewegen' } },
    { g: 1, t: 'n', de: 'der Schulchor', pl: 'die Schulchöre', ar: 'كورال المدرسة', s: 'Meine Tochter singt im {Schulchor}.', sa: 'ابنتي تغنّي في كورال المدرسة.' },
    { g: 1, t: 'n', de: 'das Volkslied', pl: 'die Volkslieder', ar: 'الأغنية الشعبية', s: 'Meine Oma kennt viele alte {Volkslieder}.', sa: 'جدّتي تعرف أغاني شعبية قديمة كثيرة.' },
    { g: 1, t: 'n', de: 'der Gedanke', pl: 'die Gedanken', f: 'n-Deklination: den Gedanken', ar: 'الفكرة (الخاطر)', s: 'Beim Musikhören habe ich oft schöne {Gedanken}.', sa: 'أثناء سماع الموسيقى تخطر لي أفكار جميلة غالبًا.' },
    { g: 1, t: 'n', de: 'die Tradition', pl: 'die Traditionen', ar: 'التقليد', s: 'Im Ramadan ist es {Tradition}, mit der ganzen Familie zu essen.', sa: 'في رمضان من التقاليد أن يأكل المرء مع العائلة كلّها.' },
    { g: 1, t: 'x', de: 'traditionell', ar: 'تقليديّ', s: 'Auf der Hochzeit gab es {traditionelle} ägyptische Musik.', sa: 'في الزفاف كانت هناك موسيقى مصرية تقليدية.' },

    // 2 auf der Bühne und rund um die Aufführung
    { g: 2, t: 'n', de: 'das Theaterstück', pl: 'die Theaterstücke', ar: 'المسرحية', s: 'Die Schüler spielen ein {Theaterstück} über Freundschaft.', sa: 'التلاميذ يمثّلون مسرحية عن الصداقة.' },
    { g: 2, t: 'n', de: 'das Impro-Theater', pl: 'die Impro-Theater', ar: 'المسرح الارتجاليّ', s: 'Beim {Impro-Theater} gibt es keinen festen Text.', sa: 'في المسرح الارتجاليّ لا يوجد نصّ ثابت.' },
    { g: 2, t: 'n', de: 'die Bühne', pl: 'die Bühnen', ar: 'خشبة المسرح', s: 'Die Schauspieler stehen schon auf der {Bühne}.', sa: 'الممثّلون يقفون بالفعل على خشبة المسرح.' },
    { g: 2, t: 'n', de: 'der Schauspieler', pl: 'die Schauspieler', f: 'die Schauspielerin', ar: 'الممثّل', s: 'Der {Schauspieler} hat seinen Text vergessen.', sa: 'الممثّل نسي نصّه.' },
    { g: 2, t: 'n', de: 'die Probe', pl: 'die Proben', ar: 'البروفة', s: 'Vor der Aufführung gibt es drei {Proben}.', sa: 'قبل العرض توجد ثلاث بروفات.' },
    { g: 2, t: 'n', de: 'das Publikum', f: 'nur Singular', ar: 'الجمهور', s: 'Das {Publikum} hat lange geklatscht.', sa: 'الجمهور صفّق طويلًا.' },
    { g: 2, t: 'v', de: 'improvisieren', f: 'improvisierte, hat improvisiert', ar: 'يرتجل', s: 'Ich hatte meinen Text vergessen, deshalb musste ich {improvisieren}.', sa: 'نسيت نصّي، لذلك اضطررت أن أرتجل.', konj: { ich: 'improvisiere', du: 'improvisierst', er: 'improvisiert', Sie: 'improvisieren' } },
    { g: 2, t: 'v', de: 'erfinden', f: 'erfand, hat erfunden', ar: 'يخترع (يؤلّف)', s: 'Die Schauspieler {erfinden} die Geschichte direkt auf der Bühne.', sa: 'الممثّلون يؤلّفون القصّة مباشرة على المسرح.', konj: { ich: 'erfinde', du: 'erfindest', er: 'erfindet', Sie: 'erfinden' } },
    { g: 2, t: 'v', de: 'anwenden', f: 'an|wenden, wendete an, hat angewendet', ar: 'يطبّق (يستخدم)', s: 'Der Künstler {wendet} eine besondere Technik {an}.', sa: 'الفنّان يطبّق تقنية خاصّة.' },
    { g: 2, t: 'v', de: 'herumspringen', f: 'herum|springen, sprang herum, ist herumgesprungen', ar: 'يقفز هنا وهناك', s: 'Die Kinder {springen} auf der Bühne {herum}.', sa: 'الأطفال يقفزون هنا وهناك على المسرح.' },
    { g: 2, t: 'v', de: 'rennen', f: 'rannte, ist gerannt', ar: 'يركض (بسرعة)', s: 'Der Dieb ist schnell aus dem Museum {gerannt}.', sa: 'اللصّ ركض بسرعة خارج المتحف.', konj: { ich: 'renne', du: 'rennst', er: 'rennt', Sie: 'rennen' } },
    { g: 2, t: 'v', de: 'schreien', f: 'schrie, hat geschrien', ar: 'يصرخ', s: 'Im Theaterstück {schreit} die Schauspielerin laut um Hilfe.', sa: 'في المسرحية تصرخ الممثّلة بصوت عالٍ طلبًا للمساعدة.', konj: { ich: 'schreie', du: 'schreist', er: 'schreit', Sie: 'schreien' } },
    { g: 2, t: 'n', de: 'das Kostüm', pl: 'die Kostüme', ar: 'الزيّ (التنكّريّ)', s: 'Für das Theaterstück brauchen wir zehn {Kostüme}.', sa: 'للمسرحية نحتاج إلى عشرة أزياء.' },
    { g: 2, t: 'n', de: 'die Uniform', pl: 'die Uniformen', ar: 'الزيّ الرسميّ', s: 'Der Polizist trägt eine blaue {Uniform}.', sa: 'الشرطيّ يرتدي زيًّا رسميًّا أزرق.' },
    { g: 2, t: 'n', de: 'der Dieb', pl: 'die Diebe', f: 'die Diebin', ar: 'اللصّ', s: 'Der {Dieb} hat ein Bild aus der Galerie gestohlen.', sa: 'اللصّ سرق لوحة من المعرض.' },
    { g: 2, t: 'v', de: 'aufführen', f: 'auf|führen, führte auf, hat aufgeführt', ar: 'يعرض (مسرحية)', s: 'Die Klasse {führt} am Freitag ein Theaterstück {auf}.', sa: 'الفصل يعرض مسرحية يوم الجمعة.' },
    { g: 2, t: 'v', de: 'auftreten', f: 'auf|treten, er tritt auf, trat auf, ist aufgetreten', ar: 'يظهر على المسرح (يؤدّي)', s: 'Die Band {tritt} heute Abend im Kulturzentrum {auf}.', sa: 'الفرقة تؤدّي الليلة في المركز الثقافيّ.' },
    { g: 2, t: 'v', de: 'umsetzen', f: 'um|setzen, setzte um, hat umgesetzt · eigene Ideen umsetzen', ar: 'ينفّذ (يحقّق)', s: 'Im Projekt können die Schüler ihre eigenen Ideen {umsetzen}.', sa: 'في المشروع يستطيع التلاميذ تنفيذ أفكارهم الخاصّة.' },
    { g: 2, t: 'v', de: 'veranstalten', f: 'veranstaltete, hat veranstaltet', ar: 'ينظّم (حدثًا)', s: 'Die Schule {veranstaltet} jedes Jahr ein Sommerfest.', sa: 'المدرسة تنظّم كل سنة حفلة صيفية.', konj: { ich: 'veranstalte', du: 'veranstaltest', er: 'veranstaltet', Sie: 'veranstalten' } },
    { g: 2, t: 'v', de: 'sich schminken', f: 'schminkte sich, hat sich geschminkt', ar: 'يضع المكياج', s: 'Für ihre Rolle {schminkt} sie sich besonders.', sa: 'من أجل دورها تضع مكياجًا خاصًّا.', konj: { ich: 'schminke', du: 'schminkst', er: 'schminkt', Sie: 'schminken' } },
    { g: 2, t: 'n', de: 'die Frisur', pl: 'die Frisuren', ar: 'تسريحة الشعر', s: 'Deine neue {Frisur} steht dir gut!', sa: 'تسريحة شعرك الجديدة تليق بك!' },
    { g: 2, t: 'n', de: 'die Mode', pl: 'die Moden', ar: 'الموضة', s: 'Diese Farbe ist gerade in {Mode}.', sa: 'هذا اللون رائج الآن (موضة).' },
    { g: 2, t: 'n', de: 'die Darstellung', pl: 'die Darstellungen', ar: 'التمثيل (الأداء)', s: 'Die {Darstellung} der Mutter im Stück war sehr realistisch.', sa: 'أداء دور الأمّ في المسرحية كان واقعيًّا جدًّا.' },
    { g: 2, t: 'n', de: 'die Vorstellung', pl: 'die Vorstellungen', ar: 'العرض (المسرحيّ)', s: 'Die {Vorstellung} beginnt um 20 Uhr.', sa: 'العرض يبدأ الساعة 20.' },
    { g: 2, t: 'v', de: 'zusehen', f: 'zu|sehen, er sieht zu, sah zu, hat zugesehen', ar: 'يتفرّج على', s: 'Ich {sehe} den Schauspielern gern bei der Probe {zu}.', sa: 'أحبّ أن أتفرّج على الممثّلين أثناء البروفة.' },
    { g: 2, t: 'n', de: 'die Broschüre', pl: 'die Broschüren', ar: 'الكتيّب', s: 'In der {Broschüre} steht das ganze Programm.', sa: 'في الكتيّب يوجد البرنامج كاملًا.' },
    { g: 2, t: 'n', de: 'das Büfett', pl: 'die Büfetts', ar: 'البوفيه', s: 'Nach der Vorstellung gibt es ein kleines {Büfett}.', sa: 'بعد العرض يوجد بوفيه صغير.' },
    { g: 2, t: 'n', de: 'der Snack', pl: 'die Snacks', ar: 'الوجبة الخفيفة', s: 'In der Pause gibt es Getränke und {Snacks}.', sa: 'في الاستراحة توجد مشروبات ووجبات خفيفة.' },
    { g: 2, t: 'v', de: 'konsumieren', f: 'konsumierte, hat konsumiert', ar: 'يستهلك (يتناول)', s: 'Im Saal darf man keine Getränke {konsumieren}.', sa: 'في القاعة لا يُسمح بتناول المشروبات.', konj: { ich: 'konsumiere', du: 'konsumierst', er: 'konsumiert', Sie: 'konsumieren' } },

    // 3 Gegenstände
    { g: 3, t: 'n', de: 'die Rose', pl: 'die Rosen', ar: 'الوردة', s: 'Zum Hochzeitstag schenkt er seiner Frau rote {Rosen}.', sa: 'في ذكرى الزواج يهدي زوجته ورودًا حمراء.' },
    { g: 3, t: 'n', de: 'der Spiegel', pl: 'die Spiegel', ar: 'المرآة', s: 'Sie schaut in den {Spiegel} und schminkt sich.', sa: 'تنظر في المرآة وتضع المكياج.' },
    { g: 3, t: 'n', de: 'der Topf', pl: 'die Töpfe', ar: 'القِدر (الحلّة)', s: 'Die Molokhia kocht im großen {Topf}.', sa: 'الملوخية تُطبخ في الحلّة الكبيرة.' },
    { g: 3, t: 'n', de: 'die Vase', pl: 'die Vasen', ar: 'المزهرية', s: 'Stell die Rosen bitte in die {Vase}.', sa: 'ضع الورود في المزهرية من فضلك.' },
    { g: 3, t: 'n', de: 'die Couch', pl: 'die Couchs', ar: 'الكنبة', s: 'Nach der Arbeit liege ich gern auf der {Couch}.', sa: 'بعد العمل أحبّ الاستلقاء على الكنبة.' },
    { g: 3, t: 'n', de: 'der Backofen', pl: 'die Backöfen', ar: 'الفرن', s: 'Der Kuchen ist noch im {Backofen}.', sa: 'الكعكة ما زالت في الفرن.' },
    { g: 3, t: 'n', de: 'die Briefmarke', pl: 'die Briefmarken', ar: 'طابع البريد', s: 'Für den Brief nach Ägypten brauche ich eine {Briefmarke}.', sa: 'للرسالة إلى مصر أحتاج إلى طابع بريد.' },
    { g: 3, t: 'n', de: 'der Kuli', pl: 'die Kulis', ar: 'القلم الجافّ', s: 'Kannst du mir kurz deinen {Kuli} geben?', sa: 'هل يمكنك أن تعطيني قلمك الجافّ لحظة؟' },

    // 4 Eigenschaften
    { g: 4, t: 'x', de: 'clever', ar: 'ذكيّ (شاطر)', s: 'Das war eine {clevere} Idee!', sa: 'كانت فكرة ذكية!' },
    { g: 4, t: 'x', de: 'chaotisch', sg: 'chaos', ar: 'فوضويّ', s: 'Mein Bruder ist sehr {chaotisch}, er findet nie seine Schlüssel.', sa: 'أخي فوضويّ جدًّا، لا يجد مفاتيحه أبدًا.' },
    { g: 4, t: 'x', de: 'durcheinander', sg: 'chaos', ar: 'مبعثر (غير مرتّب)', s: 'Nach der Party war in der Wohnung alles {durcheinander}.', sa: 'بعد الحفلة كان كل شيء في الشقّة مبعثرًا.' },
    { g: 4, t: 'x', de: 'begrenzt', ar: 'محدود', s: 'Die Zahl der Plätze ist {begrenzt}.', sa: 'عدد الأماكن محدود.' },
    { g: 4, t: 'x', de: 'rund', ar: 'دائريّ', s: 'Das Gebäude hat {runde} Formen.', sa: 'المبنى له أشكال دائرية.' },
    { g: 4, t: 'x', de: 'steil', ar: 'شديد الانحدار', s: 'Der Weg zur Zitadelle ist sehr {steil}.', sa: 'الطريق إلى القلعة شديد الانحدار.' },
    { g: 4, t: 'x', de: 'weich', ar: 'ناعم (طريّ)', s: 'Das Sofa ist schön {weich}.', sa: 'الكنبة طريّة جميلة.' },
    { g: 4, t: 'x', de: 'talentiert', ar: 'موهوب', s: 'Die junge Sängerin ist sehr {talentiert}.', sa: 'المغنّية الشابّة موهوبة جدًّا.' },
    { g: 4, t: 'x', de: 'zeitlos', ar: 'خالد (لا يرتبط بزمن)', s: 'Die Lieder von Umm Kulthum sind {zeitlos}.', sa: 'أغاني أمّ كلثوم خالدة.' },
    { g: 4, t: 'x', de: 'begeistert', ar: 'متحمّس (منبهر)', s: 'Die Zuschauer waren von der Vorstellung {begeistert}.', sa: 'المشاهدون كانوا منبهرين بالعرض.' },
    { g: 4, t: 'x', de: 'dankbar', f: 'dankbar für + A.', ar: 'ممتنّ', s: 'Ich bin dir sehr {dankbar} für deine Hilfe.', sa: 'أنا ممتنّ لك جدًّا على مساعدتك.' },

    // 5 Redemittel: nachfragen (KB S. 109)
    { g: 5, t: 'w', de: 'Habe ich richtig verstanden, dass das Bild ein Original ist?', ar: 'هل فهمت صحيحًا أنّ اللوحة أصلية؟' },
    { g: 5, t: 'w', de: 'Könntest du mir noch einmal erklären, wer das Bild gemalt hat?', ar: 'هل يمكنك أن تشرح لي مرّة أخرى من رسم اللوحة؟' },
    { g: 5, t: 'w', de: 'Mich würde genauer interessieren, warum das Bild so teuer ist.', ar: 'يهمّني أن أعرف بالتفصيل لماذا اللوحة غالية جدًّا.' },
    { g: 5, t: 'w', de: 'Darf ich noch mal nachfragen, wie viel der Eintritt kostet?', ar: 'هل يمكنني أن أسأل مرّة أخرى كم ثمن الدخول؟' },

    // 6 Redemittel: sagen, wie einem etwas gefällt (verstärken / relativieren)
    { g: 6, t: 'w', de: 'Das Bild gefällt mir total gut.', sg: 'stark', ar: 'اللوحة تعجبني جدًّا جدًّا.' },
    { g: 6, t: 'w', de: 'Ich finde es wirklich schrecklich.', sg: 'stark', ar: 'أجده فظيعًا فعلًا.' },
    { g: 6, t: 'w', de: 'Das finde ich besonders schön.', sg: 'stark', ar: 'أجد هذا جميلًا بشكل خاصّ.' },
    { g: 6, t: 'w', de: 'Die Ausstellung war richtig toll.', sg: 'stark', ar: 'المعرض كان رائعًا حقًّا.' },
    { g: 6, t: 'w', de: 'Die Ausstellung war ziemlich gut.', sg: 'schwach', ar: 'المعرض كان جيدًا إلى حدّ ما.' },
    { g: 6, t: 'w', de: 'Ich finde das eher langweilig.', sg: 'schwach', ar: 'أجد هذا مملًّا نوعًا ما.' },
    { g: 6, t: 'w', de: 'Mich spricht es eigentlich nicht an.', sg: 'schwach', ar: 'في الحقيقة لا يعجبني (لا يلمسني).' },
    { g: 6, t: 'w', de: 'Ich bin relativ begeistert.', sg: 'schwach', ar: 'أنا متحمّس نسبيًّا.' },

    // 7 andere wichtige Wörter und Wendungen
    { g: 7, t: 'v', de: 'behandeln', f: 'behandelte, hat behandelt', ar: 'يعالج (يتناول موضوعًا)', s: 'Das Theaterstück {behandelt} das Thema Familie.', sa: 'المسرحية تتناول موضوع العائلة.', konj: { ich: 'behandle', du: 'behandelst', er: 'behandelt', Sie: 'behandeln' } },
    { g: 7, t: 'v', de: 'besprechen', f: 'er bespricht, besprach, hat besprochen', ar: 'يناقش', s: 'Nach der Probe {besprechen} wir, was wir besser machen können.', sa: 'بعد البروفة نناقش ما يمكننا تحسينه.', konj: { ich: 'bespreche', du: 'besprichst', er: 'bespricht', Sie: 'besprechen' } },
    { g: 7, t: 'v', de: 'bestehen', f: 'bestehen aus + D., bestand, hat bestanden', ar: 'يتكوّن من', s: 'Die Gruppe {besteht} aus fünf Personen.', sa: 'المجموعة تتكوّن من خمسة أشخاص.', konj: { ich: 'bestehe', du: 'bestehst', er: 'besteht', Sie: 'bestehen' } },
    { g: 7, t: 'n', de: 'die Biene', pl: 'die Bienen', ar: 'النحلة', s: 'Die {Bienen} fliegen von Blume zu Blume.', sa: 'النحل يطير من زهرة إلى زهرة.' },
    { g: 7, t: 'v', de: 'einsperren', f: 'ein|sperren, sperrte ein, hat eingesperrt', ar: 'يحبس', s: 'Die Polizei hat den Dieb {eingesperrt}.', sa: 'الشرطة حبست اللصّ.' },
    { g: 7, t: 'x', de: 'einzig', ar: 'الوحيد', s: 'Das ist das {einzige} Bild, das er verkauft hat.', sa: 'هذه هي اللوحة الوحيدة التي باعها.' },
    { g: 7, t: 'x', de: 'nicht …, sondern …', ar: 'ليس … بل …', s: 'Ich war nicht heute im Museum, {sondern} gestern.', sa: 'لم أكن اليوم في المتحف، بل أمس.' }
  ],

  /* Redemittel „kurz und klar“ (KB S. 109): Frage/Aussage → passende Antwort. k = Thema */
  dialog: [
    { k: 'nach', q: 'Das Bild hat 50 000 Euro gekostet.', qa: 'اللوحة كلّفت 50 000 يورو.', r: 'Habe ich richtig verstanden, dass es 50 000 Euro gekostet hat?', ra: 'هل فهمت صحيحًا أنّها كلّفت 50 000 يورو؟' },
    { k: 'nach', q: 'Die Künstlerin hat eine besondere Technik angewendet.', qa: 'الفنّانة طبّقت تقنية خاصّة.', r: 'Könntest du mir noch einmal erklären, was für eine Technik das ist?', ra: 'هل يمكنك أن تشرح لي مرّة أخرى أيّ تقنية هذه؟' },
    { k: 'nach', q: 'Das Kunstwerk ist bei der Reinigung kaputtgegangen.', qa: 'العمل الفنّيّ تلف أثناء التنظيف.', r: 'Mich würde genauer interessieren, wie das passiert ist.', ra: 'يهمّني أن أعرف بالتفصيل كيف حدث ذلك.' },
    { k: 'nach', q: 'Die Ausstellung ist am Montag geschlossen.', qa: 'المعرض مغلق يوم الاثنين.', r: 'Darf ich noch mal nachfragen, ob sie am Sonntag geöffnet ist?', ra: 'هل يمكنني أن أسأل مرّة أخرى إن كان مفتوحًا يوم الأحد؟' },
    { k: 'stark', q: 'Wie findest du das Bild mit den Rosen?', qa: 'ما رأيك في اللوحة ذات الورود؟', r: 'Das Bild gefällt mir total gut! Die Farben sind wunderbar.', ra: 'اللوحة تعجبني جدًّا جدًّا! الألوان رائعة.' },
    { k: 'stark', q: 'Und die Installation aus Plastikflaschen?', qa: 'والعمل التركيبيّ من الزجاجات البلاستيكية؟', r: 'Ich finde sie wirklich schrecklich. Das ist für mich keine Kunst.', ra: 'أجده فظيعًا فعلًا. هذا ليس فنًّا بالنسبة لي.' },
    { k: 'stark', q: 'Wie war die Ausstellung im Ägyptischen Museum?', qa: 'كيف كان المعرض في المتحف المصريّ؟', r: 'Die Ausstellung war richtig toll! Ich möchte noch einmal hingehen.', ra: 'المعرض كان رائعًا حقًّا! أريد أن أذهب مرّة أخرى.' },
    { k: 'stark', q: 'Welcher Teil gefällt dir am besten?', qa: 'أيّ جزء يعجبك أكثر؟', r: 'Die Statue in der Mitte finde ich besonders schön.', ra: 'أجد التمثال في الوسط جميلًا بشكل خاصّ.' },
    { k: 'schwach', q: 'Hat dir das Theaterstück gefallen?', qa: 'هل أعجبتك المسرحية؟', r: 'Es war ziemlich gut, aber ein bisschen zu lang.', ra: 'كانت جيدة إلى حدّ ما، لكنّها طويلة قليلًا.' },
    { k: 'schwach', q: 'Findest du das Impro-Theater lustig?', qa: 'هل تجد المسرح الارتجاليّ مضحكًا؟', r: 'Ich finde es eher langweilig, weil nicht viel passiert.', ra: 'أجده مملًّا نوعًا ما، لأنّه لا يحدث الكثير.' },
    { k: 'schwach', q: 'Was sagst du zu moderner Kunst?', qa: 'ما رأيك في الفنّ الحديث؟', r: 'Mich spricht sie eigentlich nicht an. Ich mag lieber alte Bilder.', ra: 'في الحقيقة لا يعجبني. أفضّل اللوحات القديمة.' },
    { k: 'schwach', q: 'Freust du dich auf das Konzert?', qa: 'هل أنت متحمّس للحفل؟', r: 'Ich bin relativ begeistert. Ich kenne die Band noch nicht so gut.', ra: 'أنا متحمّس نسبيًّا. لا أعرف الفرقة جيدًا بعد.' },
    { k: 'nicht', q: 'Warst du heute im Museum?', qa: 'هل كنت اليوم في المتحف؟', r: 'Nein, ich war nicht heute im Museum, sondern gestern.', ra: 'لا، لم أكن اليوم في المتحف، بل أمس.' },
    { k: 'nicht', q: 'War das Bild teuer?', qa: 'هل كانت اللوحة غالية؟', r: 'Nein, das Bild war nicht teuer, nur 30 Euro.', ra: 'لا، اللوحة لم تكن غالية، 30 يورو فقط.' },
    { k: 'nicht', q: 'Interessiert sich deine Schwester für Kunst?', qa: 'هل أختك مهتمّة بالفنّ؟', r: 'Nein, sie interessiert sich nicht für Kunst, sondern für Sport.', ra: 'لا، هي ليست مهتمّة بالفنّ، بل بالرياضة.' },
    { k: 'adj', q: 'Was braucht man für ein gutes Theaterstück?', qa: 'ماذا يحتاج المرء لمسرحية جيدة؟', r: 'Man braucht talentierte Schauspieler und bunte Kostüme.', ra: 'يحتاج المرء إلى ممثّلين موهوبين وأزياء ملوّنة.' },
    { k: 'adj', q: 'Warum ist das Fest ausgefallen?', qa: 'لماذا أُلغيت الحفلة؟', r: 'Wegen schlechten Wetters.', ra: 'بسبب الطقس السيّئ.' },
    { k: 'adj', q: 'Wie war die Arbeit im Kunstprojekt?', qa: 'كيف كان العمل في المشروع الفنّيّ؟', r: 'Das war großer Spaß mit netten Leuten!', ra: 'كان متعة كبيرة مع أناس لطفاء!' }
  ],
  dialogThemen: {
    nach: ['nachfragen', 'الاستفسار'],
    stark: ['Aussagen verstärken', 'تقوية الكلام'],
    schwach: ['Aussagen relativieren', 'تخفيف الكلام'],
    nicht: ['Verneinung mit „nicht … sondern“', 'النفي بـ nicht … sondern'],
    adj: ['Adjektive ohne Artikel', 'الصفات بدون أداة']
  },

  /* Rollenspiele: Sie spielen B. d = zwei Sätze, die an dieser Stelle NICHT passen */
  gespraeche: [
    {
      titel: 'In der Galerie', titelAr: 'في المعرض الفنّيّ', a: 'Galeristin Frau Lorenz', b: 'Sie',
      sit: 'Sie besuchen die Eröffnung einer Ausstellung. Die Galeristin erklärt ein Bild. Sie fragen nach, weil Sie nicht alles verstanden haben.', sitAr: 'تزور افتتاح معرض. صاحبة المعرض تشرح لوحة. تستفسر لأنّك لم تفهم كل شيء.',
      zeilen: [
        { p: 'a', de: 'Dieses Bild ist von der jungen Künstlerin Mira Hassan. Sie hat es mit Ölfarben gemalt.', ar: 'هذه اللوحة للفنّانة الشابّة ميرا حسن. رسمتها بالألوان الزيتية.' },
        { p: 'b', de: 'Habe ich richtig verstanden, dass sie aus Ägypten kommt?', ar: 'هل فهمت صحيحًا أنّها من مصر؟', d: ['Ich finde es eher langweilig.', 'Die Ausstellung war ziemlich gut.'] },
        { p: 'a', de: 'Ja, genau. Sie lebt seit fünf Jahren in Berlin.', ar: 'نعم، بالضبط. تعيش منذ خمس سنوات في برلين.' },
        { p: 'b', de: 'Interessant! Könnten Sie mir noch einmal erklären, was das Bild zeigt?', ar: 'مثير للاهتمام! هل يمكنك أن تشرحي لي مرّة أخرى ماذا تُظهر اللوحة؟', d: ['Interessant! Die Ausstellung war richtig toll.', 'Interessant! Mich spricht es eigentlich nicht an.'] },
        { p: 'a', de: 'Es zeigt den Nil bei Nacht. Das Bild regt zum Nachdenken über die Heimat an.', ar: 'تُظهر النيل ليلًا. اللوحة تحثّ على التفكير في الوطن.' },
        { p: 'b', de: 'Das Bild gefällt mir total gut! Die blauen Farben finde ich besonders schön.', ar: 'اللوحة تعجبني جدًّا جدًّا! الألوان الزرقاء أجدها جميلة بشكل خاصّ.', d: ['Darf ich noch mal nachfragen, wo die Toilette ist?', 'Der Topf ist auf dem Herd.'] },
        { p: 'a', de: 'Das freut mich. Man kann das Bild übrigens auch kaufen.', ar: 'هذا يسعدني. بالمناسبة يمكن شراء اللوحة أيضًا.' },
        { p: 'b', de: 'Wirklich? Darf ich noch mal nachfragen, wie viel es kostet?', ar: 'حقًّا؟ هل يمكنني أن أسأل مرّة أخرى كم ثمنها؟', d: ['Wirklich? Ich bin relativ begeistert.', 'Wirklich? Die Couch ist weich.'] },
        { p: 'a', de: 'Es kostet 1 200 Euro. Es ist ein Original, keine Kopie.', ar: 'ثمنها 1 200 يورو. إنّها أصلية، ليست نسخة.' },
        { p: 'b', de: 'Das ist leider zu teuer für mich. Mich würde aber genauer interessieren, ob es auch Drucke gibt.', ar: 'هذا غالٍ جدًّا عليّ للأسف. لكن يهمّني أن أعرف بالتفصيل إن كانت هناك نسخ مطبوعة أيضًا.', d: ['Das ist zu teuer. Die Biene fliegt.', 'Das ist zu teuer. Ich finde es wirklich schrecklich.'] }
      ]
    },
    {
      titel: 'Nach dem Theater', titelAr: 'بعد المسرح', a: 'Freundin Laila', b: 'Sie',
      sit: 'Sie waren mit Ihrer Freundin Laila im Impro-Theater. Laila ist total begeistert. Ihnen hat es nur relativ gut gefallen.', sitAr: 'كنت مع صديقتك ليلى في المسرح الارتجاليّ. ليلى منبهرة تمامًا. أنت أعجبك نسبيًّا فقط.',
      zeilen: [
        { p: 'a', de: 'Das war richtig toll, oder? Die Schauspieler waren so talentiert!', ar: 'كان ذلك رائعًا حقًّا، أليس كذلك؟ الممثّلون كانوا موهوبين جدًّا!' },
        { p: 'b', de: 'Ja, es war ziemlich gut. Aber manche Szenen fand ich eher langweilig.', ar: 'نعم، كان جيدًا إلى حدّ ما. لكنّي وجدت بعض المشاهد مملّة نوعًا ما.', d: ['Habe ich richtig verstanden, dass es ein Original ist?', 'Die Vase ist aus Glas.'] },
        { p: 'a', de: 'Wirklich? Welche denn?', ar: 'حقًّا؟ أيّها؟' },
        { p: 'b', de: 'Die Szene im Supermarkt. Die Schauspieler sind nur herumgesprungen und haben geschrien.', ar: 'مشهد السوبرماركت. الممثّلون كانوا يقفزون هنا وهناك ويصرخون فقط.', d: ['Die Szene im Supermarkt. Darf ich noch mal nachfragen?', 'Die Szene im Supermarkt. Der Kuli ist blau.'] },
        { p: 'a', de: 'Aber das ist doch das Lustige am Impro-Theater! Sie erfinden alles direkt auf der Bühne.', ar: 'لكنّ هذا هو المضحك في المسرح الارتجاليّ! يؤلّفون كل شيء مباشرة على المسرح.' },
        { p: 'b', de: 'Das stimmt. Die Szene mit dem Dieb im Museum fand ich dagegen besonders schön.', ar: 'هذا صحيح. بالمقابل وجدت مشهد اللصّ في المتحف جميلًا بشكل خاصّ.', d: ['Das stimmt. Könntest du mir noch einmal erklären, wer das Bild gemalt hat?', 'Das stimmt. Die Briefmarke kostet einen Euro.'] },
        { p: 'a', de: 'Ja, die war genial! Möchtest du nächsten Monat wieder mitkommen?', ar: 'نعم، كان عبقريًّا! هل تريد أن تأتي معي الشهر القادم مرّة أخرى؟' },
        { p: 'b', de: 'Vielleicht. Ehrlich gesagt mag ich klassisches Theater lieber, weil es einen festen Text gibt.', ar: 'ربّما. بصراحة أحبّ المسرح الكلاسيكيّ أكثر، لأنّ فيه نصًّا ثابتًا.', d: ['Vielleicht. Mich würde genauer interessieren, warum das Bild teuer ist.', 'Vielleicht. Der Backofen ist heiß.'] }
      ]
    },
    {
      titel: 'Ein Theaterstück in der Schule', titelAr: 'مسرحية في المدرسة', a: 'Lehrerin Frau Krüger', b: 'Sie (Mutter/Vater)',
      sit: 'Die Klasse Ihres Sohnes führt ein Theaterstück auf. Die Lehrerin ruft Sie an und bittet um Hilfe. Sie fragen nach, was genau Sie tun sollen.', sitAr: 'فصل ابنك يعرض مسرحية. المعلّمة تتّصل بك وتطلب المساعدة. تستفسر عمّا يجب أن تفعله بالضبط.',
      zeilen: [
        { p: 'a', de: 'Guten Tag, hier ist Frau Krüger. Unsere Klasse führt im Mai ein Theaterstück auf. Könnten Sie uns helfen?', ar: 'نهارك سعيد، معك السيدة كروغر. فصلنا سيعرض مسرحية في مايو. هل يمكنك أن تساعدنا؟' },
        { p: 'b', de: 'Ja, gern. Mich würde genauer interessieren, worum es in dem Stück geht.', ar: 'نعم، بكل سرور. يهمّني أن أعرف بالتفصيل حول ماذا تدور المسرحية.', d: ['Ja, gern. Ich finde es wirklich schrecklich.', 'Ja, gern. Die Rose ist rot.'] },
        { p: 'a', de: 'Es behandelt das Thema Freundschaft. Wir brauchen Hilfe bei den Kostümen.', ar: 'تتناول موضوع الصداقة. نحتاج إلى مساعدة في الأزياء.' },
        { p: 'b', de: 'Habe ich richtig verstanden, dass ich die Kostüme selbst nähen soll?', ar: 'هل فهمت صحيحًا أنّه يجب أن أخيط الأزياء بنفسي؟', d: ['Die Ausstellung war richtig toll.', 'Ich bin relativ begeistert.'] },
        { p: 'a', de: 'Nein, nicht nähen. Wir haben schon Stoffe, aber wir brauchen Hilfe beim Anziehen und Schminken.', ar: 'لا، ليس الخياطة. عندنا أقمشة بالفعل، لكنّنا نحتاج إلى مساعدة في الإلباس والمكياج.' },
        { p: 'b', de: 'Ach so, das kann ich gut machen. Darf ich noch mal nachfragen, wann die Vorstellung beginnt?', ar: 'آه هكذا، أستطيع فعل ذلك جيدًا. هل يمكنني أن أسأل مرّة أخرى متى يبدأ العرض؟', d: ['Ach so. Mich spricht es eigentlich nicht an.', 'Ach so. Der Spiegel ist kaputt.'] },
        { p: 'a', de: 'Am 15. Mai um 17 Uhr. Bitte kommen Sie schon um 15 Uhr.', ar: 'يوم 15 مايو الساعة 17. من فضلك تعالَ الساعة 15.' },
        { p: 'b', de: 'Gut, das passt. Mein Sohn ist schon total begeistert, weil er den Dieb spielt.', ar: 'جيد، هذا يناسب. ابني متحمّس جدًّا بالفعل، لأنّه يمثّل دور اللصّ.', d: ['Gut. Könnten Sie mir erklären, wer das Bild gemalt hat?', 'Gut. Die Installation ist eher langweilig.'] }
      ]
    },
    {
      titel: 'Ein Kunstwerk wurde beschädigt', titelAr: 'عمل فنّيّ تعرّض للتلف', a: 'Kollege Paul', b: 'Sie',
      sit: 'Ihr Kollege Paul erzählt von einer Nachricht: Eine Putzfirma hat in einem Museum ein Kunstwerk beschädigt. Sie fragen nach und sagen Ihre Meinung.', sitAr: 'زميلك باول يحكي عن خبر: شركة تنظيف أتلفت عملًا فنّيًّا في متحف. تستفسر وتقول رأيك.',
      zeilen: [
        { p: 'a', de: 'Hast du das gelesen? Eine Putzfrau hat in einem Museum ein Kunstwerk weggeputzt!', ar: 'هل قرأت هذا؟ عاملة تنظيف مسحت عملًا فنّيًّا في متحف!' },
        { p: 'b', de: 'Was? Könntest du mir noch einmal erklären, was genau passiert ist?', ar: 'ماذا؟ هل يمكنك أن تشرح لي مرّة أخرى ماذا حدث بالضبط؟', d: ['Was? Das Bild gefällt mir total gut.', 'Was? Ich bin relativ begeistert.'] },
        { p: 'a', de: 'Das Kunstwerk war eine Badewanne mit Farbe. Die Putzfrau dachte, das ist Schmutz.', ar: 'العمل الفنّيّ كان حوض استحمام بألوان. عاملة التنظيف ظنّت أنّه وسخ.' },
        { p: 'b', de: 'Das kann doch nicht wahr sein! Habe ich richtig verstanden, dass sie die Farbe sauber gemacht hat?', ar: 'لا يمكن أن يكون هذا حقيقيًّا! هل فهمت صحيحًا أنّها نظّفت الألوان؟', d: ['Das kann nicht wahr sein! Der Kuli schreibt gut.', 'Das kann nicht wahr sein! Die Couch ist weich.'] },
        { p: 'a', de: 'Genau. Jetzt ist das Kunstwerk kaputt. Es war 800 000 Euro wert.', ar: 'بالضبط. الآن العمل الفنّيّ تالف. كانت قيمته 800 000 يورو.' },
        { p: 'b', de: 'Ehrlich gesagt spricht mich solche Kunst eigentlich nicht an. Ich finde sie eher seltsam.', ar: 'بصراحة هذا النوع من الفنّ لا يعجبني في الحقيقة. أجده غريبًا نوعًا ما.', d: ['Ehrlich gesagt: Darf ich noch mal nachfragen, wie viel der Eintritt kostet?', 'Ehrlich gesagt ist der Topf voll.'] },
        { p: 'a', de: 'Ich auch. Aber Geschmack ist eben verschieden.', ar: 'وأنا أيضًا. لكنّ الأذواق مختلفة.' },
        { p: 'b', de: 'Das stimmt. Mich würde trotzdem interessieren, wer jetzt bezahlen muss: das Museum oder die Putzfirma?', ar: 'هذا صحيح. ومع ذلك يهمّني أن أعرف من يجب أن يدفع الآن: المتحف أم شركة التنظيف؟', d: ['Das stimmt. Die Rose ist in der Vase.', 'Das stimmt. Das Bild gefällt mir total gut.'] }
      ]
    },
    {
      titel: 'Ein Schulfest planen', titelAr: 'التخطيط لحفلة مدرسية', a: 'Elternvertreterin Frau Aydin', b: 'Sie',
      sit: 'Die Schule veranstaltet ein Sommerfest mit Musik und Büfett. Sie sprechen mit der Elternvertreterin über die Planung und fragen nach.', sitAr: 'المدرسة تنظّم حفلة صيفية بموسيقى وبوفيه. تتحدّث مع ممثّلة أولياء الأمور عن التخطيط وتستفسر.',
      zeilen: [
        { p: 'a', de: 'Am 20. Juni veranstalten wir ein Sommerfest. Der Schulchor singt, und es gibt ein Büfett.', ar: 'يوم 20 يونيو ننظّم حفلة صيفية. كورال المدرسة يغنّي، ويوجد بوفيه.' },
        { p: 'b', de: 'Schöne Idee! Habe ich richtig verstanden, dass die Eltern das Essen mitbringen?', ar: 'فكرة جميلة! هل فهمت صحيحًا أنّ أولياء الأمور يُحضرون الطعام؟', d: ['Schöne Idee! Ich finde das eher langweilig.', 'Schöne Idee! Die Biene ist gelb.'] },
        { p: 'a', de: 'Ja, jede Familie bringt etwas mit. Gern auch traditionelles Essen aus der Heimat.', ar: 'نعم، كل عائلة تُحضر شيئًا. ويسعدنا أيضًا الطعام التقليديّ من الوطن.' },
        { p: 'b', de: 'Dann bringe ich ägyptische Basbusa mit. Darf ich noch mal nachfragen, wie viele Gäste kommen?', ar: 'إذن سأُحضر بسبوسة مصرية. هل يمكنني أن أسأل مرّة أخرى كم ضيفًا سيأتي؟', d: ['Dann bringe ich eine Uniform mit.', 'Die Ausstellung war richtig toll.'] },
        { p: 'a', de: 'Ungefähr 150 Personen. Die Plätze sind leider begrenzt.', ar: 'حوالي 150 شخصًا. الأماكن محدودة للأسف.' },
        { p: 'b', de: 'Verstehe. Mich würde genauer interessieren, ob die Kinder auch etwas aufführen.', ar: 'فهمت. يهمّني أن أعرف بالتفصيل إن كان الأطفال سيعرضون شيئًا أيضًا.', d: ['Verstehe. Mich spricht es eigentlich nicht an.', 'Verstehe. Der Backofen ist kaputt.'] },
        { p: 'a', de: 'Ja, die Klasse 4b singt ein Volkslied, und die Klasse 5a spielt ein kleines Theaterstück.', ar: 'نعم، فصل 4b يغنّي أغنية شعبية، وفصل 5a يمثّل مسرحية صغيرة.' },
        { p: 'b', de: 'Das finde ich besonders schön! Meine Tochter ist in der 4b, sie wird total begeistert sein.', ar: 'أجد هذا جميلًا بشكل خاصّ! ابنتي في 4b، ستكون متحمّسة جدًّا.', d: ['Darf ich noch mal nachfragen, wie viel der Eintritt kostet?', 'Der Kuli ist leer.'] }
      ]
    }
  ],

  /* Sprechkarten (DTZ / Goethe B1): Frage → Musterantwort auf B1-Niveau */
  fragen: [
    { stich: 'Kunst?', q: 'Interessieren Sie sich für Kunst?', qa: 'هل أنت مهتمّ بالفنّ؟', a: 'Ja, ziemlich. Ich gehe zwar nicht oft ins Museum, aber alte ägyptische Kunst finde ich besonders schön.', aa: 'نعم، إلى حدّ ما. صحيح أنّي لا أذهب إلى المتحف كثيرًا، لكنّي أجد الفنّ المصريّ القديم جميلًا بشكل خاصّ.' },
    { stich: 'Museum?', q: 'Welches Museum haben Sie zuletzt besucht?', qa: 'أيّ متحف زرت آخر مرّة؟', a: 'Ich war im Großen Ägyptischen Museum. Die Statue von Ramses hat mir total gut gefallen.', aa: 'كنت في المتحف المصريّ الكبير. تمثال رمسيس أعجبني جدًّا جدًّا.' },
    { stich: 'Moderne Kunst?', q: 'Wie finden Sie moderne Kunst?', qa: 'ما رأيك في الفنّ الحديث؟', a: 'Mich spricht moderne Kunst eigentlich nicht an, weil ich sie oft nicht verstehe.', aa: 'في الحقيقة الفنّ الحديث لا يعجبني، لأنّي غالبًا لا أفهمه.' },
    { stich: 'Theater?', q: 'Gehen Sie gern ins Theater?', qa: 'هل تحبّ الذهاب إلى المسرح؟', a: 'Ja, sehr gern. Ich sehe den Schauspielern gern zu, weil sie so viele Gefühle zeigen.', aa: 'نعم، كثيرًا. أحبّ أن أتفرّج على الممثّلين، لأنّهم يُظهرون مشاعر كثيرة.' },
    { stich: 'Musik und Gefühle?', q: 'Welche Musik bewegt Sie?', qa: 'أيّ موسيقى تؤثّر فيك؟', a: 'Die Lieder von Umm Kulthum bewegen mich sehr. Ich finde sie zeitlos.', aa: 'أغاني أمّ كلثوم تؤثّر فيّ جدًّا. أجدها خالدة.' },
    { stich: 'Tradition?', q: 'Welche musikalischen Traditionen gibt es in Ihrem Land?', qa: 'ما التقاليد الموسيقية في بلدك؟', a: 'In Ägypten spielt man auf Hochzeiten traditionelle Musik, während in Deutschland oft ein DJ auflegt.', aa: 'في مصر تُعزف موسيقى تقليدية في الأفراح، بينما في ألمانيا يكون هناك غالبًا دي جي.' },
    { stich: 'Talent?', q: 'Haben Sie ein künstlerisches Talent?', qa: 'هل عندك موهبة فنّية؟', a: 'Ich bin nicht besonders talentiert, aber ich male gern mit meinen Kindern.', aa: 'لست موهوبًا بشكل خاصّ، لكنّي أحبّ الرسم مع أطفالي.' },
    { stich: 'Nachfragen?', q: 'Sie haben im Kurs etwas nicht verstanden. Was sagen Sie?', qa: 'لم تفهم شيئًا في الدورة. ماذا تقول؟', a: 'Ich sage: „Könnten Sie mir das bitte noch einmal erklären?“ oder „Habe ich richtig verstanden, dass …?“', aa: 'أقول: «هل يمكنك أن تشرح لي ذلك مرّة أخرى من فضلك؟» أو «هل فهمت صحيحًا أنّ …؟»' },
    { stich: 'Geschenk?', q: 'Welches Kunstwerk würden Sie gern zu Hause haben?', qa: 'أيّ عمل فنّيّ تودّ أن يكون عندك في البيت؟', a: 'Ich hätte gern ein Bild vom Nil, weil es mich an meine Heimat erinnert.', aa: 'أودّ أن تكون عندي لوحة للنيل، لأنّها تذكّرني بوطني.' },
    { stich: 'Feste?', q: 'Haben Sie schon einmal ein Fest veranstaltet?', qa: 'هل نظّمت حفلة من قبل؟', a: 'Ja, ich habe die Hochzeit meiner Schwester mitorganisiert. Das war zwar viel Arbeit, aber es hat großen Spaß gemacht.', aa: 'نعم، شاركت في تنظيم زفاف أختي. صحيح أنّ ذلك كان عملًا كثيرًا، لكنّه كان ممتعًا جدًّا.' },
    { stich: 'Ordnung?', q: 'Sind Sie eher ordentlich oder chaotisch?', qa: 'هل أنت منظّم أم فوضويّ؟', a: 'Ich bin eher ordentlich. Wenn alles durcheinander ist, kann ich mich nicht konzentrieren.', aa: 'أنا منظّم نوعًا ما. عندما يكون كل شيء مبعثرًا، لا أستطيع التركيز.' },
    { stich: 'Mode?', q: 'Ist Ihnen Mode wichtig?', qa: 'هل الموضة مهمّة بالنسبة لك؟', a: 'Nicht sehr. Ich trage lieber bequeme Kleidung als modische.', aa: 'ليست كثيرًا. أفضّل ارتداء ملابس مريحة على الملابس العصرية.' },
    { stich: 'Ausstellung bewerten?', q: 'Wie hat Ihnen die letzte Ausstellung gefallen?', qa: 'كيف أعجبك المعرض الأخير؟', a: 'Die Ausstellung war ziemlich gut. Besonders die Fotos fand ich schön, aber die Installationen waren eher langweilig.', aa: 'المعرض كان جيدًا إلى حدّ ما. وجدت الصور جميلة بشكل خاصّ، لكنّ الأعمال التركيبية كانت مملّة نوعًا ما.' },
    { stich: 'Chor?', q: 'Haben Sie als Kind in einem Chor gesungen?', qa: 'هل غنّيت كطفل في كورال؟', a: 'Ja, ich habe im Schulchor gesungen. Wir sind sogar einmal im Fernsehen aufgetreten.', aa: 'نعم، غنّيت في كورال المدرسة. حتى أنّنا ظهرنا مرّة في التلفزيون.' },
    { stich: 'Kunst teuer?', q: 'Würden Sie viel Geld für ein Kunstwerk bezahlen?', qa: 'هل كنت ستدفع مالًا كثيرًا مقابل عمل فنّيّ؟', a: 'Nein, ich würde nicht viel bezahlen, sondern lieber selbst etwas malen.', aa: 'لا، لم أكن لأدفع كثيرًا، بل أفضّل أن أرسم شيئًا بنفسي.' }
  ],

  /* Situationen für die Kapitelprüfung */
  sit: [
    { a: 'Habe ich richtig verstanden, dass das Bild ein Original ist?', d: ['Das Bild gefällt mir total gut.', 'Ich finde das eher langweilig.', 'Die Ausstellung war richtig toll.'], s: 'Der Galerist sagt etwas über das Bild. Sie sind nicht sicher, ob es wirklich keine Kopie ist, und fragen nach.', sa: 'صاحب المعرض يقول شيئًا عن اللوحة. لست متأكّدًا إن كانت فعلًا ليست نسخة، وتستفسر.' },
    { a: 'Könntest du mir noch einmal erklären, wer das Bild gemalt hat?', d: ['Mich spricht es eigentlich nicht an.', 'Das finde ich besonders schön.', 'Ich bin relativ begeistert.'], s: 'Ihre Freundin hat den Namen des Malers gesagt, aber Sie haben ihn nicht verstanden.', sa: 'صديقتك قالت اسم الرسّام، لكنّك لم تفهمه.' },
    { a: 'Mich würde genauer interessieren, warum das Bild so teuer ist.', d: ['Die Ausstellung war ziemlich gut.', 'Ich finde es wirklich schrecklich.', 'Das Bild gefällt mir total gut.'], s: 'Das Bild kostet eine Million Euro. Sie möchten den Grund für den hohen Preis genauer wissen.', sa: 'اللوحة ثمنها مليون يورو. تريد أن تعرف بالتفصيل سبب السعر العالي.' },
    { a: 'Darf ich noch mal nachfragen, wie viel der Eintritt kostet?', d: ['Ich finde das eher langweilig.', 'Die Ausstellung war richtig toll.', 'Mich spricht es eigentlich nicht an.'], s: 'Die Mitarbeiterin an der Kasse hat den Preis schon gesagt, aber Sie haben ihn vergessen.', sa: 'الموظّفة في الشبّاك قالت السعر بالفعل، لكنّك نسيته.' },
    { a: 'Das Bild gefällt mir total gut.', d: ['Die Ausstellung war ziemlich gut.', 'Ich bin relativ begeistert.', 'Habe ich richtig verstanden, dass das Bild ein Original ist?'], s: 'Sie sehen ein Bild und sind sofort sehr, sehr begeistert. Sie sagen es mit Verstärkung.', sa: 'ترى لوحة وتنبهر فورًا جدًّا جدًّا. تقول ذلك بتقوية.' },
    { a: 'Ich finde es wirklich schrecklich.', d: ['Ich finde das eher langweilig.', 'Mich spricht es eigentlich nicht an.', 'Darf ich noch mal nachfragen, wie viel der Eintritt kostet?'], s: 'Eine Installation gefällt Ihnen überhaupt nicht. Sie sagen das sehr deutlich und stark.', sa: 'عمل تركيبيّ لا يعجبك إطلاقًا. تقول ذلك بوضوح وقوّة.' },
    { a: 'Die Ausstellung war richtig toll.', d: ['Die Ausstellung war ziemlich gut.', 'Ich bin relativ begeistert.', 'Mich würde genauer interessieren, warum das Bild so teuer ist.'], s: 'Ein Kollege fragt nach Ihrem Museumsbesuch. Sie waren total begeistert.', sa: 'زميل يسأل عن زيارتك للمتحف. كنت منبهرًا تمامًا.' },
    { a: 'Die Ausstellung war ziemlich gut.', d: ['Die Ausstellung war richtig toll.', 'Ich finde es wirklich schrecklich.', 'Könntest du mir noch einmal erklären, wer das Bild gemalt hat?'], s: 'Die Ausstellung war okay, nicht super. Sie relativieren Ihre Aussage etwas.', sa: 'المعرض كان مقبولًا، ليس رائعًا. تخفّف كلامك قليلًا.' },
    { a: 'Ich finde das eher langweilig.', d: ['Ich finde es wirklich schrecklich.', 'Das Bild gefällt mir total gut.', 'Habe ich richtig verstanden, dass das Bild ein Original ist?'], s: 'Das Theaterstück ist nicht schlimm, aber auch nicht spannend. Sie sagen das vorsichtig.', sa: 'المسرحية ليست سيّئة، لكنّها ليست مشوّقة أيضًا. تقول ذلك بحذر.' },
    { a: 'Mich spricht es eigentlich nicht an.', d: ['Ich finde es wirklich schrecklich.', 'Das finde ich besonders schön.', 'Darf ich noch mal nachfragen, wie viel der Eintritt kostet?'], s: 'Ihre Freundin mag ein modernes Bild. Ihnen gefällt es nicht so, aber Sie sagen es höflich und vorsichtig.', sa: 'صديقتك تحبّ لوحة حديثة. أنت لا تعجبك كثيرًا، لكنّك تقول ذلك بأدب وحذر.' },
    { a: 'Ich bin relativ begeistert.', d: ['Das Bild gefällt mir total gut.', 'Die Ausstellung war richtig toll.', 'Mich würde genauer interessieren, warum das Bild so teuer ist.'], s: 'Jemand fragt, ob Sie sich auf das Konzert freuen. Sie freuen sich ein bisschen, aber nicht sehr.', sa: 'أحد يسأل إن كنت متحمّسًا للحفل. أنت متحمّس قليلًا، لكن ليس كثيرًا.' },
    { a: 'Das finde ich besonders schön.', d: ['Ich finde das eher langweilig.', 'Die Ausstellung war ziemlich gut.', 'Könntest du mir noch einmal erklären, wer das Bild gemalt hat?'], s: 'Sie zeigen auf ein Detail im Bild, das Ihnen am meisten gefällt.', sa: 'تشير إلى تفصيلة في اللوحة تعجبك أكثر.' }
  ],

  /* Lückentexte für die Kapitelprüfung */
  texte: [
    {
      titel: 'Eröffnung in der Galerie', titelAr: 'افتتاح في المعرض',
      text: 'Gestern war die (1:Eröffnung) einer neuen Ausstellung.\nEine junge Künstlerin aus Kairo zeigt ihre Bilder. Sie malt am liebsten mit (2:Ölfarben).\nDas größte Bild ist ein (3:Original) und kostet 5 000 Euro.\nEs zeigt den Nil bei Nacht und (4:regt) zum Nachdenken an.\nDie Besucher waren total (5:begeistert).',
      bank: ['begeistert', 'Eröffnung', 'Kuli', 'Ölfarben', 'Original', 'regt', 'steil']
    },
    {
      titel: 'Theater in der Schule', titelAr: 'المسرح في المدرسة',
      text: 'Die Klasse 5a (1:führt) im Mai ein Theaterstück auf.\nDas Stück (2:behandelt) das Thema Freundschaft.\nDie Kinder haben die Geschichte selbst (3:erfunden).\nFür die Aufführung brauchen sie bunte (4:Kostüme).\nNach der Vorstellung gibt es ein (5:Büfett) mit Snacks und Getränken.',
      bank: ['behandelt', 'Biene', 'Büfett', 'erfunden', 'führt', 'Kostüme', 'weich']
    }
  ]
};
