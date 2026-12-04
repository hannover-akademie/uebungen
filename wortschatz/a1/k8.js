/* Wortschatztrainer – Netzwerk neu A1, Kapitel 8 „Fit und gesund“
   Quellen: Übungsbuch Lernwortschatz S. 108–109 + Kursbuch „kurz und klar“ S. 99.
   Zusätzlich aus dem Kapitel: der Sportler, der Patient / die Patientin, der Physiotherapeut, der Laborant, der Husten, das Medikament, …schmerzen, aufstehen, Redemittel beim Arzt.
   t: n = Nomen, v = Verb, x = Wort, z = Zahl, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe (nie Ablenker füreinander) */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['a1-8'] = {
  kurs: 'a1', k: 8, titel: 'Fit und gesund', quelle: 'Lernwortschatz (ÜB S. 108–109) · kurz und klar (KB S. 99)',
  gruppen: [
    { de: 'fit und gesund', ar: 'اللياقة والصحّة' },
    { de: 'persönliche Angaben', ar: 'البيانات الشخصية' },
    { de: 'Körperteile', ar: 'أعضاء الجسم' },
    { de: 'nach dem Unfall', ar: 'بعد الحادث' },
    { de: 'Besuch beim Arzt', ar: 'زيارة الطبيب' },
    { de: 'im Krankenhaus', ar: 'في المستشفى' },
    { de: 'im Kurs', ar: 'في الدرس' },
    { de: 'Redemittel: beim Arzt', ar: 'تعبيرات: عند الطبيب' },
    { de: 'andere wichtige Wörter und Wendungen', ar: 'كلمات وعبارات مهمة أخرى' }
  ],
  w: [
    // 0 fit und gesund
    { g: 0, t: 'x', de: 'fit', ar: 'لائق بدنيًّا', sg: 'fit', s: 'Ich mache viel Sport, ich bin {fit}.', sa: 'أمارس الرياضة كثيرًا، أنا لائق بدنيًّا.' },
    { g: 0, t: 'x', de: 'sportlich', ar: 'رياضيّ (صفة)', sg: 'fit', s: 'Mein Bruder ist sehr {sportlich}.', sa: 'أخي رياضيّ جدًّا.' },
    { g: 0, t: 'n', de: 'der Sportler', pl: 'die Sportler', ar: 'الرياضيّ (الشخص)', s: 'Der {Sportler} läuft jeden Tag.', sa: 'الرياضيّ يجري كل يوم.' },
    { g: 0, t: 'n', de: 'die Sportlerin', pl: 'die Sportlerinnen', ar: 'الرياضيّة (الشخص)', s: 'Die {Sportlerin} ist sehr fit.', sa: 'الرياضيّة لائقة بدنيًّا جدًّا.' },
    { g: 0, t: 'w', de: 'gesund leben', ar: 'يعيش حياة صحّية', s: 'Ich möchte gesund {leben}.', sa: 'أريد أن أعيش حياة صحّية.' },
    { g: 0, t: 'v', de: 'anziehen', f: 'an|ziehen', ar: 'يرتدي (يلبس)', s: 'Ich {ziehe} die Sportschuhe {an}.', sa: 'أرتدي الحذاء الرياضيّ.' },
    { g: 0, t: 'v', de: 'weitermachen', f: 'weiter|machen', ar: 'يواصل', s: '{Mach} {weiter}!', sa: 'واصِل!' },
    { g: 0, t: 'v', de: 'schaffen', ar: 'ينجح في / يتمكّن من', sg: 'versuchen', s: 'Die Prüfung ist schwer, aber ich {schaffe} das.', sa: 'الامتحان صعب، لكنّي سأتمكّن من ذلك.', konj: { ich: 'schaffe', du: 'schaffst', er: 'schafft', Sie: 'schaffen' } },
    { g: 0, t: 'x', de: 'egal', ar: 'لا يهمّ / سيّان', s: 'Das ist mir {egal}.', sa: 'هذا لا يهمّني.' },
    { g: 0, t: 'x', de: 'regelmäßig', ar: 'بانتظام', sg: 'oft', s: 'Ich mache {regelmäßig} Sport.', sa: 'أمارس الرياضة بانتظام.' },
    { g: 0, t: 'x', de: 'täglich', ar: 'يوميًّا', sg: 'oft', s: 'Er joggt {täglich}.', sa: 'هو يجري يوميًّا.' },
    { g: 0, t: 'x', de: 'faul', ar: 'كسول', s: 'Er ist {faul}, er macht nie Sport.', sa: 'هو كسول، لا يمارس الرياضة أبدًا.' },
    { g: 0, t: 'x', de: 'aktiv', ar: 'نشيط', sg: 'fit', s: 'Meine Oma ist sehr {aktiv}.', sa: 'جدّتي نشيطة جدًّا.' },
    { g: 0, t: 'x', de: 'gefährlich', ar: 'خطير', s: 'Vorsicht, die Straße ist {gefährlich}!', sa: 'انتبه، الشارع خطير!' },
    { g: 0, t: 'x', de: 'müde', ar: 'متعب / نعسان', s: 'Ich bin {müde} und gehe ins Bett.', sa: 'أنا نعسان وأذهب إلى السرير.' },
    { g: 0, t: 'x', de: 'hungrig', ar: 'جائع', s: 'Ich bin {hungrig} und möchte essen.', sa: 'أنا جائع وأريد أن آكل.' },
    { g: 0, t: 'x', de: 'richtig', ar: 'جدًّا / حقًّا (للتقوية)', sg: 'sehr', s: 'Ich bin {richtig} hungrig.', sa: 'أنا جائع جدًّا.' },
    { g: 0, t: 'v', de: 'vergessen', f: 'er vergisst', ar: 'ينسى', s: 'Er {vergisst} oft seine Tabletten.', sa: 'هو ينسى أقراصه كثيرًا.', konj: { ich: 'vergesse', du: 'vergisst', er: 'vergisst', Sie: 'vergessen' } },
    { g: 0, t: 'v', de: 'vermissen', ar: 'يفتقد / يشتاق إلى', s: 'Ich {vermisse} meine Familie.', sa: 'أشتاق إلى عائلتي.', konj: { ich: 'vermisse', du: 'vermisst', er: 'vermisst', Sie: 'vermissen' } },
    { g: 0, t: 'n', de: 'die Süßigkeit', pl: 'die Süßigkeiten', ar: 'الحلوى', s: 'Kinder mögen {Süßigkeiten}.', sa: 'الأطفال يحبّون الحلوى.' },
    { g: 0, t: 'x', de: 'mindestens', ar: 'على الأقلّ', s: 'Trinken Sie {mindestens} zwei Liter Wasser.', sa: 'اشرب لترين من الماء على الأقلّ.' },

    // 1 persönliche Angaben
    { g: 1, t: 'n', de: 'das Alter', ar: 'العمر', s: 'Mein {Alter}: 27 Jahre.', sa: 'عمري: 27 سنة.' },
    { g: 1, t: 'n', de: 'die Größe', pl: 'die Größen', ar: 'الطول / المقاس', s: 'Meine {Größe}: ein Meter 75.', sa: 'طولي: متر و75 سنتيمترًا.' },
    { g: 1, t: 'n', de: 'das Gewicht', ar: 'الوزن', s: 'Mein {Gewicht}: 73 Kilo.', sa: 'وزني: 73 كيلوغرامًا.' },
    { g: 1, t: 'v', de: 'wiegen', ar: 'يزن', s: 'Ich {wiege} 73 Kilo.', sa: 'وزني 73 كيلوغرامًا.', konj: { ich: 'wiege', du: 'wiegst', er: 'wiegt', Sie: 'wiegen' } },
    { g: 1, t: 'x', de: 'schwer', ar: 'ثقيل (في الوزن)', s: 'Wie {schwer} ist er?', sa: 'كم وزنه؟' },

    // 2 Körperteile
    { g: 2, t: 'n', de: 'der Körper', pl: 'die Körper', ar: 'الجسم', s: 'Sport ist gut für den {Körper}.', sa: 'الرياضة مفيدة للجسم.' },
    { g: 2, t: 'n', de: 'der Kopf', pl: 'die Köpfe', ar: 'الرأس', s: 'Ich trage eine Mütze auf dem {Kopf}.', sa: 'أرتدي قبّعة على رأسي.' },
    { g: 2, t: 'n', de: 'der Hals', pl: 'die Hälse', ar: 'الرقبة / الحلق', s: 'Ich trage einen Schal um den {Hals}.', sa: 'أرتدي وشاحًا حول رقبتي.' },
    { g: 2, t: 'n', de: 'der Bauch', pl: 'die Bäuche', ar: 'البطن', s: 'Nach dem Essen ist mein {Bauch} voll.', sa: 'بعد الأكل تكون بطني ممتلئة.' },
    { g: 2, t: 'n', de: 'der Rücken', pl: 'die Rücken', ar: 'الظهر', s: 'Ich trage den Rucksack auf dem {Rücken}.', sa: 'أحمل حقيبة الظهر على ظهري.' },
    { g: 2, t: 'n', de: 'der Arm', pl: 'die Arme', ar: 'الذراع', s: 'Ich trage das Baby auf dem {Arm}.', sa: 'أحمل الطفل على ذراعي.' },
    { g: 2, t: 'n', de: 'die Hand', pl: 'die Hände', ar: 'اليد', s: 'Ich schreibe mit der rechten {Hand}.', sa: 'أكتب بيدي اليمنى.' },
    { g: 2, t: 'n', de: 'der Finger', pl: 'die Finger', ar: 'الإصبع', s: 'Eine Hand hat fünf {Finger}.', sa: 'اليد فيها خمسة أصابع.' },
    { g: 2, t: 'n', de: 'das Bein', pl: 'die Beine', ar: 'الساق (الرِّجل)', s: 'Ein Mensch hat zwei Arme und zwei {Beine}.', sa: 'الإنسان له ذراعان وساقان.' },
    { g: 2, t: 'n', de: 'das Knie', pl: 'die Knie', ar: 'الركبة', s: 'Das {Knie} ist in der Mitte vom Bein.', sa: 'الركبة في منتصف الساق.' },
    { g: 2, t: 'n', de: 'der Fuß', pl: 'die Füße', ar: 'القدم', s: 'Ich trage Schuhe an den {Füßen}.', sa: 'ألبس حذاءً في قدميّ.' },
    { g: 2, t: 'n', de: 'das Gesicht', pl: 'die Gesichter', ar: 'الوجه', s: 'Augen, Nase und Mund sind im {Gesicht}.', sa: 'العينان والأنف والفم في الوجه.' },
    { g: 2, t: 'n', de: 'der Mund', pl: 'die Münder', ar: 'الفم', s: 'Ich esse mit dem {Mund}.', sa: 'آكل بفمي.' },
    { g: 2, t: 'n', de: 'der Zahn', pl: 'die Zähne', ar: 'السنّ', s: 'Ich putze meine {Zähne}.', sa: 'أنظّف أسناني.' },
    { g: 2, t: 'n', de: 'das Auge', pl: 'die Augen', ar: 'العين', s: 'Ich sehe mit den {Augen}.', sa: 'أرى بعينيّ.' },
    { g: 2, t: 'n', de: 'das Ohr', pl: 'die Ohren', ar: 'الأذن', s: 'Ich höre mit den {Ohren}.', sa: 'أسمع بأذنيّ.' },
    { g: 2, t: 'n', de: 'die Nase', pl: 'die Nasen', ar: 'الأنف', s: 'Ich rieche mit der {Nase}.', sa: 'أشمّ بأنفي.' },
    { g: 2, t: 'v', de: 'riechen', ar: 'يشمّ', s: 'Das Essen {riecht} gut.', sa: 'رائحة الطعام جميلة.', konj: { ich: 'rieche', du: 'riechst', er: 'riecht', Sie: 'riechen' } },
    { g: 2, t: 'n', de: 'das Haar', pl: 'die Haare', ar: 'الشعر', s: 'Sie hat lange {Haare}.', sa: 'عندها شعر طويل.' },

    // 3 nach dem Unfall
    { g: 3, t: 'n', de: 'der Unfall', pl: 'die Unfälle', ar: 'الحادث', s: 'Er hatte einen {Unfall}.', sa: 'تعرّض لحادث.' },
    { g: 3, t: 'x', de: 'der/die Verletzte', f: 'Plural: die Verletzten', ar: 'المصاب / المصابة', s: 'Der Notarzt hilft den {Verletzten}.', sa: 'طبيب الطوارئ يساعد المصابين.' },
    { g: 3, t: 'x', de: 'verletzt', ar: 'مصاب / جريح', s: 'Nach dem Unfall ist mein Fuß {verletzt}.', sa: 'بعد الحادث قدمي مصابة.' },
    { g: 3, t: 'v', de: 'wehtun', f: 'weh|tun, es tut weh', ar: 'يؤلم', s: 'Mein Bein {tut} sehr {weh}.', sa: 'ساقي تؤلمني كثيرًا.' },
    { g: 3, t: 'n', de: 'der Schmerz', pl: 'die Schmerzen', ar: 'الألم', s: 'Ich habe starke {Schmerzen} im Bein.', sa: 'عندي آلام شديدة في الساق.' },
    { g: 3, t: 'n', de: 'die Wunde', pl: 'die Wunden', ar: 'الجرح', s: 'Die {Wunde} ist klein.', sa: 'الجرح صغير.' },
    { g: 3, t: 'w', de: 'sauber machen', ar: 'ينظّف', s: 'Die Ärztin {macht} die Wunde sauber.', sa: 'الطبيبة تنظّف الجرح.' },
    { g: 3, t: 'n', de: 'der Verband', pl: 'die Verbände', ar: 'الضمادة', s: 'Ich soll den {Verband} wechseln.', sa: 'يجب أن أغيّر الضمادة.' },
    { g: 3, t: 'n', de: 'das Pflaster', pl: 'die Pflaster', ar: 'اللاصق الطبّيّ', s: 'Ich klebe ein {Pflaster} auf den Finger.', sa: 'ألصق لاصقًا طبّيًّا على الإصبع.' },
    { g: 3, t: 'n', de: 'die Salbe', pl: 'die Salben', ar: 'المرهم', s: 'Ich mache {Salbe} auf die Wunde.', sa: 'أضع مرهمًا على الجرح.' },
    { g: 3, t: 'n', de: 'das Rezept', pl: 'die Rezepte', ar: 'الوصفة الطبّية', s: 'Mit dem {Rezept} gehe ich zur Apotheke.', sa: 'أذهب بالوصفة الطبّية إلى الصيدلية.' },
    { g: 3, t: 'v', de: 'bekommen', ar: 'يحصل على', s: 'Ich {bekomme} ein Rezept.', sa: 'أحصل على وصفة طبّية.', konj: { ich: 'bekomme', du: 'bekommst', er: 'bekommt', Sie: 'bekommen' } },
    { g: 3, t: 'n', de: 'die Apotheke', pl: 'die Apotheken', ar: 'الصيدلية', s: 'Die {Apotheke} ist hier rechts.', sa: 'الصيدلية هنا على اليمين.' },
    { g: 3, t: 'v', de: 'bewegen', ar: 'يحرّك', s: '{Bewegen} Sie das Bein nur wenig.', sa: 'حرّك ساقك قليلًا فقط.', konj: { ich: 'bewege', du: 'bewegst', er: 'bewegt', Sie: 'bewegen' } },
    { g: 3, t: 'v', de: 'sollen', f: 'er soll', ar: 'عليه أن (بحسب كلام غيره)', sg: 'modal', s: 'Ich {soll} viel trinken.', sa: 'عليّ أن أشرب كثيرًا.', konj: { ich: 'soll', du: 'sollst', er: 'soll', Sie: 'sollen' } },
    { g: 3, t: 'w', de: 'Gute Besserung!', ar: 'أتمنّى لك الشفاء العاجل!' },

    // 4 Besuch beim Arzt
    { g: 4, t: 'n', de: 'der Doktor', pl: 'die Doktoren', ar: 'الدكتور', s: 'Guten Tag, Herr {Doktor}!', sa: 'مرحبًا يا دكتور!' },
    { g: 4, t: 'n', de: 'der Patient', pl: 'die Patienten', ar: 'المريض (عند الطبيب)', s: 'Der {Patient} wartet.', sa: 'المريض ينتظر.' },
    { g: 4, t: 'n', de: 'die Patientin', pl: 'die Patientinnen', ar: 'المريضة (عند الطبيب)', s: 'Die {Patientin} hat Fieber.', sa: 'المريضة عندها حمّى.' },
    { g: 4, t: 'n', de: 'die Krankheit', pl: 'die Krankheiten', ar: 'المرض', s: 'Schnupfen ist keine schlimme {Krankheit}.', sa: 'الزكام ليس مرضًا خطيرًا.' },
    { g: 4, t: 'n', de: 'der Schnupfen', pl: 'die Schnupfen', ar: 'الزكام (سيلان الأنف)', s: 'Ich habe {Schnupfen}, meine Nase läuft.', sa: 'عندي زكام، أنفي يسيل.' },
    { g: 4, t: 'n', de: 'das Fieber', ar: 'الحمّى (ارتفاع الحرارة)', s: 'Ich habe 39 Grad {Fieber}.', sa: 'عندي حمّى 39 درجة.' },
    { g: 4, t: 'v', de: 'husten', ar: 'يسعل', s: 'Das Kind {hustet} viel.', sa: 'الطفل يسعل كثيرًا.', konj: { ich: 'huste', du: 'hustest', er: 'hustet', Sie: 'husten' } },
    { g: 4, t: 'n', de: 'der Husten', ar: 'السعال', s: 'Ich trinke einen Saft gegen den {Husten}.', sa: 'أشرب شرابًا ضدّ السعال.' },
    { g: 4, t: 'w', de: 'erkältet sein', ar: 'مصاب بالبرد (الزكام)', s: 'Ich {bin} total erkältet.', sa: 'أنا مصاب بالبرد تمامًا.' },
    { g: 4, t: 'x', de: 'total', ar: 'تمامًا / جدًّا', sg: 'sehr', s: 'Ich bin {total} müde.', sa: 'أنا متعب جدًّا.' },
    { g: 4, t: 'x', de: 'schlecht', ar: 'سيّئ', s: 'Das Essen ist nicht gut, es ist {schlecht}.', sa: 'الطعام ليس جيدًا، إنّه سيّئ.' },
    { g: 4, t: 'w', de: 'Mir ist schlecht.', ar: 'أشعر بغثيان.' },
    { g: 4, t: 'n', de: 'die Kopfschmerzen', f: 'nur Plural', ar: 'الصداع', s: 'Mein Kopf tut weh. Ich habe {Kopfschmerzen}.', sa: 'رأسي يؤلمني. عندي صداع.' },
    { g: 4, t: 'n', de: 'die Halsschmerzen', f: 'nur Plural', ar: 'ألم الحلق', s: 'Mein Hals tut weh. Ich habe {Halsschmerzen}.', sa: 'حلقي يؤلمني. عندي ألم في الحلق.' },
    { g: 4, t: 'n', de: 'die Bauchschmerzen', f: 'nur Plural', ar: 'ألم البطن', s: 'Der Bauch tut weh. Das Kind hat {Bauchschmerzen}.', sa: 'البطن تؤلم. الطفل عنده ألم في البطن.' },
    { g: 4, t: 'n', de: 'die Zahnschmerzen', f: 'nur Plural', ar: 'ألم الأسنان', s: 'Mein Zahn tut weh. Ich habe {Zahnschmerzen}.', sa: 'سنّي تؤلمني. عندي ألم في الأسنان.' },
    { g: 4, t: 'n', de: 'die Rückenschmerzen', f: 'nur Plural', ar: 'ألم الظهر', s: 'Der Rücken tut weh. Mein Vater hat {Rückenschmerzen}.', sa: 'الظهر يؤلم. أبي عنده ألم في الظهر.' },
    { g: 4, t: 'v', de: 'dürfen', f: 'er darf', ar: 'يُسمح له', sg: 'modal', s: 'Ich {darf} nicht baden.', sa: 'لا يُسمح لي بالاستحمام في الحوض.', konj: { ich: 'darf', du: 'darfst', er: 'darf', Sie: 'dürfen' } },
    { g: 4, t: 'x', de: 'erlaubt', ar: 'مسموح', s: 'Sie dürfen duschen. Duschen ist {erlaubt}.', sa: 'يُسمح لك بالاستحمام. الاستحمام مسموح.' },
    { g: 4, t: 'x', de: 'verboten', ar: 'ممنوع', s: 'Hier darf man nicht rauchen. Rauchen ist {verboten}.', sa: 'هنا لا يُسمح بالتدخين. التدخين ممنوع.' },
    { g: 4, t: 'v', de: 'rauchen', ar: 'يدخّن', s: '{Rauchen} Sie nicht!', sa: 'لا تدخّن!', konj: { ich: 'rauche', du: 'rauchst', er: 'raucht', Sie: 'rauchen' } },
    { g: 4, t: 'w', de: 'ein Medikament nehmen', ar: 'يتناول دواءً', s: 'Ich {nehme} ein Medikament.', sa: 'أتناول دواءً.' },
    { g: 4, t: 'n', de: 'das Medikament', pl: 'die Medikamente', ar: 'الدواء', s: 'Das {Medikament} bekommen Sie in der Apotheke.', sa: 'تحصل على الدواء في الصيدلية.' },
    { g: 4, t: 'n', de: 'die Tablette', pl: 'die Tabletten', ar: 'القرص (حبّة الدواء)', s: 'Nehmen Sie eine {Tablette} vor dem Essen.', sa: 'تناول قرصًا قبل الأكل.' },
    { g: 4, t: 'n', de: 'der Saft', pl: 'die Säfte', ar: 'الشراب (دواء سائل) / العصير', s: 'Der {Saft} gegen Husten schmeckt nicht gut.', sa: 'شراب السعال طعمه ليس جيدًا.' },
    { g: 4, t: 'x', de: 'gegen', ar: 'ضدّ', s: 'Die Tabletten sind {gegen} Kopfschmerzen.', sa: 'الأقراص ضدّ الصداع.' },
    { g: 4, t: 'n', de: 'der Tropfen', pl: 'die Tropfen', ar: 'القطرة', s: 'Die {Tropfen} sind für die Augen.', sa: 'القطرات للعينين.' },
    { g: 4, t: 'n', de: 'die Spritze', pl: 'die Spritzen', ar: 'الحقنة', s: 'Die Ärztin gibt mir eine {Spritze} in den Arm.', sa: 'الطبيبة تعطيني حقنة في الذراع.' },
    { g: 4, t: 'n', de: 'das Hausmittel', pl: 'die Hausmittel', ar: 'العلاج المنزليّ', s: 'Tee mit Honig ist ein {Hausmittel}.', sa: 'الشاي بالعسل علاج منزليّ.' },
    { g: 4, t: 'n', de: 'die Kontrolle', pl: 'die Kontrollen', ar: 'الفحص (المتابعة)', s: 'Kommen Sie am Montag zur {Kontrolle}.', sa: 'تعالَ يوم الاثنين للمتابعة.' },
    { g: 4, t: 'w', de: 'Danke für Ihre Hilfe!', ar: 'شكرًا على مساعدتك!' },

    // 5 im Krankenhaus
    { g: 5, t: 'n', de: 'der Notarzt', pl: 'die Notärzte', ar: 'طبيب الطوارئ', s: 'Nach dem Unfall kommt der {Notarzt}.', sa: 'بعد الحادث يأتي طبيب الطوارئ.' },
    { g: 5, t: 'n', de: 'der Physiotherapeut', pl: 'die Physiotherapeuten', ar: 'أخصّائيّ العلاج الطبيعيّ', s: 'Der {Physiotherapeut} zeigt mir Übungen.', sa: 'أخصّائيّ العلاج الطبيعيّ يريني تمارين.' },
    { g: 5, t: 'n', de: 'die Physiotherapeutin', pl: 'die Physiotherapeutinnen', ar: 'أخصّائية العلاج الطبيعيّ', s: 'Die {Physiotherapeutin} arbeitet im Krankenhaus.', sa: 'أخصّائية العلاج الطبيعيّ تعمل في المستشفى.' },
    { g: 5, t: 'n', de: 'die Übung', pl: 'die Übungen', ar: 'التمرين', s: 'Ich zeige den Patienten {Übungen}.', sa: 'أُري المرضى تمارين.' },
    { g: 5, t: 'n', de: 'der Krankenpfleger', pl: 'die Krankenpfleger', ar: 'الممرّض', s: 'Der {Krankenpfleger} bringt das Essen.', sa: 'الممرّض يُحضِر الطعام.' },
    { g: 5, t: 'n', de: 'der Laborant', pl: 'die Laboranten', ar: 'فنّيّ المختبر', s: 'Der {Laborant} untersucht das Blut.', sa: 'فنّيّ المختبر يفحص الدم.' },
    { g: 5, t: 'n', de: 'die Laborantin', pl: 'die Laborantinnen', ar: 'فنّية المختبر', s: 'Die {Laborantin} arbeitet im Labor.', sa: 'فنّية المختبر تعمل في المختبر.' },
    { g: 5, t: 'v', de: 'untersuchen', ar: 'يفحص', s: 'Die Ärztin {untersucht} das Kind.', sa: 'الطبيبة تفحص الطفل.', konj: { ich: 'untersuche', du: 'untersuchst', er: 'untersucht', Sie: 'untersuchen' } },
    { g: 5, t: 'n', de: 'das Blut', ar: 'الدم', s: 'Das {Blut} ist im Labor.', sa: 'الدم في المختبر.' },
    { g: 5, t: 'n', de: 'das Ergebnis', pl: 'die Ergebnisse', ar: 'النتيجة', s: 'Das {Ergebnis} vom Bluttest ist gut.', sa: 'نتيجة تحليل الدم جيدة.' },
    { g: 5, t: 'x', de: 'anstrengend', ar: 'مُرهِق', s: 'Die Arbeit ist {anstrengend}, ich bin müde.', sa: 'العمل مُرهِق، أنا متعب.' },

    // 6 im Kurs
    { g: 6, t: 'v', de: 'wiederholen', ar: 'يكرّر / يراجع', s: 'Bitte {wiederholen} Sie.', sa: 'كرِّر من فضلك.', konj: { ich: 'wiederhole', du: 'wiederholst', er: 'wiederholt', Sie: 'wiederholen' } },
    { g: 6, t: 'v', de: 'aufschreiben', f: 'auf|schreiben', ar: 'يدوّن (يكتب)', s: '{Schreiben} Sie die Wörter {auf}.', sa: 'دوِّن الكلمات.' },
    { g: 6, t: 'v', de: 'vorlesen', f: 'vor|lesen, er liest vor', ar: 'يقرأ بصوت عالٍ', s: '{Lesen} Sie den Text {vor}.', sa: 'اقرأ النصّ بصوت عالٍ.' },
    { g: 6, t: 'v', de: 'aufmachen', f: 'auf|machen', ar: 'يفتح', s: '{Mach} bitte das Fenster {auf}.', sa: 'افتح النافذة من فضلك.' },
    { g: 6, t: 'n', de: 'die Tafel', pl: 'die Tafeln', ar: 'السبّورة', s: 'Die Lehrerin schreibt an die {Tafel}.', sa: 'المعلّمة تكتب على السبّورة.' },
    { g: 6, t: 'n', de: 'das Fenster', pl: 'die Fenster', ar: 'النافذة', s: 'Das {Fenster} ist offen, es ist kalt.', sa: 'النافذة مفتوحة، الجوّ بارد.' },
    { g: 6, t: 'x', de: 'leise', ar: 'بصوت منخفض / بهدوء', sg: 'ruhig', s: 'Bitte sprechen Sie {leise}.', sa: 'تكلّم بصوت منخفض من فضلك.' },
    { g: 6, t: 'x', de: 'ruhig', ar: 'هادئ', sg: 'ruhig', s: 'Der Kurs ist heute {ruhig}.', sa: 'الدرس هادئ اليوم.' },

    // 7 Redemittel (KB „kurz und klar“)
    { g: 7, t: 'w', de: 'Wie groß bist du?', ar: 'كم طولك؟' },
    { g: 7, t: 'w', de: 'Wie viel wiegst du?', ar: 'كم وزنك؟' },
    { g: 7, t: 'w', de: 'Das möchte ich nicht sagen.', ar: 'لا أريد أن أقول ذلك.' },
    { g: 7, t: 'w', de: 'Was tut Ihnen weh?', ar: 'ماذا يؤلمك؟ (رسمي)' },
    { g: 7, t: 'w', de: 'Mein Kopf tut weh.', ar: 'رأسي يؤلمني.' },
    { g: 7, t: 'w', de: 'Darf ich duschen?', ar: 'هل يُسمح لي بالاستحمام؟' },
    { g: 7, t: 'w', de: 'Wie lange muss ich im Bett bleiben?', ar: 'كم يجب أن أبقى في السرير؟' },
    { g: 7, t: 'w', de: 'Nehmen Sie die Tabletten vor dem Essen.', ar: 'تناول الأقراص قبل الأكل.' },
    { g: 7, t: 'w', de: 'Rauchen Sie nicht!', ar: 'لا تدخّن!' },
    { g: 7, t: 'v', de: 'aufstehen', f: 'auf|stehen', ar: 'ينهض (من النوم)', s: '{Steh} bitte {auf}!', sa: 'انهض من فضلك!' },

    // 8 andere wichtige Wörter und Wendungen
    { g: 8, t: 'n', de: 'die Freizeit', ar: 'وقت الفراغ', s: 'In der {Freizeit} mache ich Sport.', sa: 'في وقت الفراغ أمارس الرياضة.' },
    { g: 8, t: 'n', de: 'das Experiment', pl: 'die Experimente', ar: 'التجربة', s: 'Wir machen im Kurs ein {Experiment}.', sa: 'نقوم بتجربة في الدرس.' },
    { g: 8, t: 'n', de: 'der Tipp', pl: 'die Tipps', ar: 'النصيحة', s: 'Hat jemand einen {Tipp} für mich?', sa: 'هل عند أحد نصيحة لي؟' },
    { g: 8, t: 'x', de: 'jemand', ar: 'أحدٌ ما', s: 'Kann mir {jemand} helfen?', sa: 'هل يمكن لأحد أن يساعدني؟' },
    { g: 8, t: 'v', de: 'einschlafen', f: 'ein|schlafen, er schläft ein', ar: 'يغفو (يبدأ في النوم)', s: 'Ich {schlafe} schnell {ein}.', sa: 'أغفو بسرعة.' },
    { g: 8, t: 'v', de: 'versuchen', ar: 'يحاول', sg: 'versuchen', s: 'Das ist schwer, aber ich {versuche} es.', sa: 'هذا صعب، لكنّي سأحاول.', konj: { ich: 'versuche', du: 'versuchst', er: 'versucht', Sie: 'versuchen' } },
    { g: 8, t: 'v', de: 'baden', ar: 'يستحمّ في الحوض', s: 'Mit Fieber darf man nicht {baden}.', sa: 'مع الحمّى لا يُسمح بالاستحمام في الحوض.', konj: { ich: 'bade', du: 'badest', er: 'badet', Sie: 'baden' } },
    { g: 8, t: 'x', de: 'glücklich', ar: 'سعيد', s: 'Ich bin sehr {glücklich}. Hurra!', sa: 'أنا سعيد جدًّا. مرحى!' },
    { g: 8, t: 'x', de: 'perfekt', ar: 'مثاليّ / ممتاز', s: 'Alles ist super, das ist {perfekt}!', sa: 'كل شيء رائع، هذا مثاليّ!' },
    { g: 8, t: 'x', de: 'sofort', ar: 'فورًا', s: 'Kommen Sie {sofort}!', sa: 'تعالَ فورًا!' },
    { g: 8, t: 'w', de: 'Hurra!', ar: 'مرحى! (هتاف فرح)' },
    { g: 8, t: 'x', de: 'sicher', ar: 'بالتأكيد / متأكّد', s: 'Ich bin {sicher} die Erste.', sa: 'أنا بالتأكيد الأولى.' },
    { g: 8, t: 'n', de: 'die App', pl: 'die Apps', ar: 'التطبيق (على الهاتف)', s: 'Ich habe eine {App} für Sport auf dem Handy.', sa: 'عندي تطبيق للرياضة على الهاتف.' }
  ],

  /* Redemittel „kurz und klar“ (KB S. 99): Frage → passende Reaktion. k = Thema (Reaktionen mit anderem k sind falsch) */
  dialog: [
    { k: 'angaben', q: 'Wie alt bist du?', qa: 'كم عمرك؟', r: 'Ich bin 27.', ra: 'عمري 27.' },
    { k: 'angaben', q: 'Wie groß bist du?', qa: 'كم طولك؟', r: 'Ich bin ein Meter 75.', ra: 'طولي متر و75 سنتيمترًا.' },
    { k: 'angaben', q: 'Wie viel wiegst du?', qa: 'كم وزنك؟', r: 'Circa 73 Kilo.', ra: 'حوالي 73 كيلوغرامًا.' },
    { k: 'angaben', q: 'Wie viel wiegen Sie?', qa: 'كم وزنك؟ (رسمي)', r: 'Das möchte ich nicht sagen.', ra: 'لا أريد أن أقول ذلك.' },
    { k: 'arzt', q: 'Wie geht es Ihnen?', qa: 'كيف حالك؟ (رسمي)', r: 'Nicht so gut. Mir ist schlecht.', ra: 'لست بخير. أشعر بغثيان.' },
    { k: 'arzt', q: 'Was tut Ihnen weh?', qa: 'ماذا يؤلمك؟', r: 'Mein Kopf tut weh.', ra: 'رأسي يؤلمني.' },
    { k: 'arzt', q: 'Haben Sie Schmerzen?', qa: 'هل تشعر بألم؟', r: 'Ja, ich habe Bauchschmerzen.', ra: 'نعم، عندي ألم في البطن.' },
    { k: 'arzt', q: 'Haben Sie Fieber?', qa: 'هل عندك حمّى؟', r: 'Ja, 39 Grad.', ra: 'نعم، 39 درجة.' },
    { k: 'arzt', q: 'Wie lange muss ich zu Hause bleiben?', qa: 'كم يجب أن أبقى في البيت؟', r: 'Drei Tage.', ra: 'ثلاثة أيام.' },
    { k: 'arzt', q: 'Darf ich duschen?', qa: 'هل يُسمح لي بالاستحمام؟', r: 'Ja, Sie dürfen duschen.', ra: 'نعم، يُسمح لك بالاستحمام.' },
    { k: 'arzt', q: 'Darf ich baden?', qa: 'هل يُسمح لي بالاستحمام في الحوض؟', r: 'Nein, mit Fieber dürfen Sie nicht baden.', ra: 'لا، مع الحمّى لا يُسمح لك بالاستحمام في الحوض.' },
    { k: 'arzt', q: 'Muss ich im Bett bleiben?', qa: 'هل يجب أن أبقى في السرير؟', r: 'Ja, Sie müssen im Bett bleiben.', ra: 'نعم، يجب أن تبقى في السرير.' },
    { k: 'anweisung', q: 'Was sagt die Ärztin?', qa: 'ماذا تقول الطبيبة؟', r: 'Ich soll viel trinken.', ra: 'عليّ أن أشرب كثيرًا.' },
    { k: 'anweisung', q: 'Was sagt der Arzt?', qa: 'ماذا يقول الطبيب؟', r: 'Ich soll das Bein wenig bewegen.', ra: 'عليّ أن أحرّك ساقي قليلًا.' },
    { k: 'dank', q: 'Danke für Ihre Hilfe!', qa: 'شكرًا على مساعدتك!', r: 'Gern. Gute Besserung!', ra: 'عفوًا. أتمنّى لك الشفاء العاجل!' }
  ],
  dialogThemen: {
    angaben: ['persönliche Angaben machen', 'إعطاء البيانات الشخصية'],
    arzt: ['Gespräche beim Arzt', 'محادثات عند الطبيب'],
    anweisung: ['Anweisungen wiedergeben (sollen)', 'نقل التعليمات (sollen)'],
    dank: ['sich bedanken und Besserung wünschen', 'الشكر وتمنّي الشفاء']
  },

  /* Situationen für die Kapitelprüfung: a = richtige Wendung (= Eintrag in w), d = 3 Ablenker, die in der Situation NICHT passen */
  sit: [
    { a: 'Gute Besserung!', d: ['Guten Appetit!', 'Hurra!', 'Danke für Ihre Hilfe!'], s: 'Ihre Freundin ist krank. Sie hat Fieber. Was wünschen Sie ihr?', sa: 'صديقتك مريضة وعندها حمّى. بماذا تتمنّى لها؟' },
    { a: 'Danke für Ihre Hilfe!', d: ['Gute Besserung!', 'Hurra!', 'Mir ist schlecht.'], s: 'Die Ärztin hat Ihnen sehr geholfen. Sie gehen jetzt nach Hause.', sa: 'الطبيبة ساعدتك كثيرًا، وأنت ذاهب الآن إلى البيت.' },
    { a: 'Mir ist schlecht.', d: ['Hurra!', 'Gute Besserung!', 'Danke für Ihre Hilfe!'], s: 'Sie haben viel Fisch gegessen. Jetzt fühlen Sie sich nicht gut im Bauch.', sa: 'أكلت سمكًا كثيرًا، والآن تشعر بتعب في بطنك.' },
    { a: 'Hurra!', d: ['Gute Besserung!', 'Mir ist schlecht.', 'Was tut Ihnen weh?'], s: 'Die Lehrerin sagt: „Sie haben die Prüfung bestanden!“ Sie sind sehr glücklich.', sa: 'المعلّمة تقول: لقد نجحت في الامتحان! وأنت سعيد جدًّا.' },
    { a: 'Was tut Ihnen weh?', d: ['Gute Besserung!', 'Hurra!', 'Wie viel wiegst du?'], s: 'Sie sind Arzt. Ein Patient kommt in die Praxis. Sie möchten wissen: Wo hat er Schmerzen?', sa: 'أنت طبيب، ومريض يدخل العيادة. تريد أن تعرف أين يشعر بالألم.' },
    { a: 'Mein Kopf tut weh.', d: ['Mein Bauch tut weh.', 'Meine Augen tun weh.', 'Hurra!'], s: 'Der Arzt fragt: „Was tut Ihnen weh?“ Sie haben Kopfschmerzen.', sa: 'الطبيب يسأل: ماذا يؤلمك؟ وأنت عندك صداع.' },
    { a: 'Wie groß bist du?', d: ['Wie viel wiegst du?', 'Was tut Ihnen weh?', 'Hurra!'], s: 'Sie möchten wissen: Ist Ihr Freund ein Meter 80 oder ein Meter 90?', sa: 'تريد أن تعرف طول صديقك.' },
    { a: 'Wie viel wiegst du?', d: ['Wie groß bist du?', 'Wie alt bist du?', 'Gute Besserung!'], s: 'Ihre Schwester macht eine Diät. Sie möchten ihr Gewicht wissen.', sa: 'أختك تتّبع حمية، وتريد أن تعرف وزنها.' },
    { a: 'Das möchte ich nicht sagen.', d: ['Ich bin ein Meter 75.', 'Hurra!', 'Gute Besserung!'], s: 'Ein Mann im Fitness-Studio fragt: „Wie viel wiegen Sie?“ Sie möchten das nicht sagen.', sa: 'رجل في النادي الرياضيّ يسأل: كم وزنك؟ وأنت لا تريد أن تقول.' },
    { a: 'Darf ich duschen?', d: ['Wie viel wiegst du?', 'Hurra!', 'Gute Besserung!'], s: 'Sie haben eine Wunde am Arm. Sie möchten wissen: Ist Duschen erlaubt?', sa: 'عندك جرح في ذراعك، وتريد أن تعرف هل الاستحمام مسموح.' },
    { a: 'Wie lange muss ich im Bett bleiben?', d: ['Darf ich duschen?', 'Was tut Ihnen weh?', 'Hurra!'], s: 'Sie sind krank. Sie möchten wissen: Wie viele Tage im Bett?', sa: 'أنت مريض وتريد أن تعرف كم يومًا يجب أن تبقى في السرير.' },
    { a: 'Nehmen Sie die Tabletten vor dem Essen.', d: ['Nehmen Sie die Tabletten nach dem Essen.', 'Rauchen Sie nicht!', 'Hurra!'], s: 'Sie sind Arzt. Der Patient soll die Tabletten vor dem Essen nehmen. Was sagen Sie?', sa: 'أنت طبيب، والمريض يجب أن يتناول الأقراص قبل الأكل. ماذا تقول؟' },
    { a: 'Rauchen Sie nicht!', d: ['Gute Besserung!', 'Hurra!', 'Danke für Ihre Hilfe!'], s: 'Sie sind Ärztin. Ihr Patient hat Husten und raucht viel. Sie sagen ihm: Das ist verboten.', sa: 'أنتِ طبيبة، ومريضك عنده سعال ويدخّن كثيرًا. تقولين له إنّ هذا ممنوع.' }
  ],

  /* Lückentexte für die Kapitelprüfung: (n:Lösung) im Text, bank = Auswahl für alle Lücken (jedes Wort passt nur an EINE Stelle) */
  texte: [
    {
      titel: 'Beim Arzt', titelAr: 'عند الطبيب',
      text: 'Ärztin: Guten Tag, Herr Said. Was (1:tut) Ihnen weh?\nHerr Said: Mein (2:Hals) tut weh und ich habe (3:Fieber).\nÄrztin: Sie sind total (4:erkältet). Ich schreibe Ihnen ein (5:Rezept) für Tabletten.\nHerr Said: (6:Darf) ich zur Arbeit gehen?\nÄrztin: Nein, Sie (7:müssen) drei Tage zu Hause bleiben. Trinken Sie viel Tee. Gute (8:Besserung)!',
      bank: ['Besserung', 'Darf', 'erkältet', 'Fieber', 'Hals', 'leise', 'müssen', 'Rezept', 'Tafel', 'tut']
    },
    {
      titel: 'Lina lebt gesund', titelAr: 'لينا تعيش حياة صحّية',
      text: 'Lina möchte (1:gesund) leben. Sie macht (2:regelmäßig) Sport: Sie joggt dreimal pro Woche.\nSie isst wenig (3:Süßigkeiten) und trinkt mindestens zwei Liter Wasser am Tag.\nAber gestern hatte sie einen (4:Unfall) mit dem Fahrrad. Jetzt tut ihr (5:Knie) weh.\nDie Ärztin sagt, sie (6:soll) das Bein wenig bewegen.',
      bank: ['Fenster', 'gesund', 'Knie', 'regelmäßig', 'soll', 'Süßigkeiten', 'Tafel', 'Unfall']
    }
  ]
};
