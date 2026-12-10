/* Grammatiktrainer – Modul n-Deklination (B1, Einheit 64)
   maskuline Nomen mit -(e)n in allen Fällen außer Nominativ Singular; Gruppen; Sonderfälle Name, Herr, Herz */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['n-deklination'] = {
  id: 'n-deklination', titel: 'Die n-Deklination', ar: 'الأسماء التي تأخذ n', niveau: 'B1',
  intro: 'بعض الأسماء المذكّرة تأخذ n أو en في كل الحالات ما عدا Nominativ المفرد، مثل der Kollege و den Kollegen و dem Kollegen و des Kollegen. معظمها أسماء لأشخاص أو حيوانات. في هذه الوحدة تتعلّم كيف تعرفها.',
  tabVerben: ['🔤', 'قائمة الأسماء'],
  tabPraep: ['🧭', 'كيف أعرفها؟'],
  verbenTitel: 'Nomen der n-Deklination',
  verbenAr: 'الأسماء المهمّة حسب المستوى',
  verbenText: 'في العمود الثالث الشكل في Akkusativ و Dativ و Genitiv. الجمع أيضًا ينتهي بـ n أو en.',
  verbenSuche: 'Nomen suchen … · ابحث عن اسم',
  praepTitel: 'Woran erkenne ich die n-Deklination?',
  praepAr: 'علامات الأسماء من هذا النوع',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى الأسماء المكتوبة بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Was ist die n-Deklination?', ar: 'ما هذه الأسماء؟', svg: 'n-dekl',
      text: 'هي أسماء مذكّرة تأخذ n أو en في Akkusativ و Dativ و Genitiv. فقط في Nominativ المفرد لا تأخذ النهاية.',
      bsp: [['**Der** Kollege ist nett.', 'الزميل لطيف. (Nominativ)'],
            ['Ich frage **den** Kolleg**en**.', 'أسأل الزميل. (Akkusativ)'],
            ['Ich helfe **dem** Kolleg**en**.', 'أساعد الزميل. (Dativ)'],
            ['Das Büro **des** Kolleg**en** ist hier.', 'مكتب الزميل هنا. (Genitiv)']] },
    { titel: 'Gruppe 1: Nomen auf -e', ar: 'أسماء مذكّرة تنتهي بـ e', svg: '',
      text: 'أسماء مذكّرة لأشخاص أو حيوانات تنتهي بـ e، وأيضًا أسماء الجنسيّات.',
      bsp: [['der Junge → den Junge**n**', 'الولد'],
            ['der Kunde → dem Kunde**n**', 'الزبون'],
            ['der Löwe → den Löwe**n**', 'الأسد'],
            ['der Franzose → mit dem Franzose**n**', 'الفرنسي']] },
    { titel: 'Gruppe 2: Fremdwörter', ar: 'كلمات أجنبيّة الأصل', svg: '',
      text: 'أسماء مذكّرة تنتهي بـ ent أو ant أو ist أو at أو oge أو af أو ekt.',
      bsp: [['der Student → den Student**en**', 'الطالب'],
            ['der Praktikant → dem Praktikant**en**', 'المتدرّب'],
            ['der Polizist → den Polizist**en**', 'الشرطي'],
            ['der Soldat, der Biologe, der Fotograf, der Architekt', 'جندي، عالم أحياء، مصوّر، مهندس معماري']] },
    { titel: 'Gruppe 3: Einzelne Wörter', ar: 'كلمات يجب حفظها', svg: '',
      text: 'بعض الأسماء لا تتبع قاعدة، ويجب حفظها. أهمّها der Mensch و der Herr و der Nachbar و der Bauer و der Bär و der Held و der Prinz.',
      bsp: [['Ich kenne **den** Nachbar**n**.', 'أعرف الجار.'],
            ['Das ist ein netter Mensch. → Ich mag **den** Mensch**en**.', 'هذا إنسان لطيف. ← أحبّ هذا الإنسان.'],
            ['Sehr geehrte**r** Herr Weber → Ich schreibe **Herrn** Weber.', 'أكتب إلى السيّد فيبر.']] },
    { titel: 'Herr und Name', ar: 'Herr و Name', svg: '',
      text: 'Herr يأخذ n في المفرد و en في الجمع (Herren). أمّا Name و Buchstabe و Gedanke فتأخذ في Genitiv ns.',
      bsp: [['Ich spreche mit **Herrn** Ali.', 'أتكلّم مع السيّد علي.'],
            ['Meine Damen und **Herren**!', 'سيّداتي وسادتي!'],
            ['die Bedeutung des **Namens**', 'معنى الاسم']] },
    { titel: 'Achtung: Herr in Adressen', ar: 'انتبه: Herr في العنوان والرسائل', svg: '',
      text: 'في العنوان على الظرف وفي الرسائل نكتب Herrn لأنّه Akkusativ أو Dativ. وفي التحيّة نكتب Sehr geehrter Herr لأنّها Nominativ.',
      bsp: [['An **Herrn** Max Müller', 'إلى السيّد ماكس مولر'],
            ['Sehr geehrter **Herr** Müller,', 'السيّد مولر المحترم،']] },
    { titel: 'Nicht n-Deklination!', ar: 'انتبه: ليست كلّها من هذا النوع', svg: '',
      text: 'ليست كل الأسماء المنتهية بـ e من هذا النوع. die Frage و die Lampe مؤنّثة، و das Auge محايد، فلا تأخذ n. وهناك أسماء مذكّرة بدون e عاديّة، مثل der Lehrer و der Arzt.',
      bsp: [['Ich frage **den Lehrer**. (nicht: Lehrern)', 'أسأل المعلّم.'],
            ['Ich gehe zum **Arzt**. (nicht: Arzten)', 'أذهب إلى الطبيب.'],
            ['Das Herz → mit dem Herz**en** (Sonderfall)', 'القلب (حالة خاصّة)']] }
  ],

  tabellen: [
    { titel: 'Die Formen', ar: 'الأشكال',
      kopf: ['Kasus', 'Singular', 'Plural'],
      zeilen: [['Nominativ', 'der Kollege', 'die Kolleg**en**'], ['Akkusativ', 'den Kolleg**en**', 'die Kolleg**en**'], ['Dativ', 'dem Kolleg**en**', 'den Kolleg**en**'], ['Genitiv', 'des Kolleg**en**', 'der Kolleg**en**']] },
    { titel: 'Drei Beispiele', ar: 'ثلاثة أمثلة',
      kopf: ['Kasus', '-n', '-en', 'Sonderfall'],
      zeilen: [['Nominativ', 'der Junge', 'der Student', 'der Herr'], ['Akkusativ', 'den Junge**n**', 'den Student**en**', 'den Herr**n**'], ['Dativ', 'dem Junge**n**', 'dem Student**en**', 'dem Herr**n**'], ['Genitiv', 'des Junge**n**', 'des Student**en**', 'des Herr**n**'], ['Plural', 'die Junge**n**', 'die Student**en**', 'die Herr**en**']] },
    { titel: 'Name, Buchstabe, Gedanke', ar: 'أسماء بـ ns في Genitiv',
      kopf: ['Kasus', 'Form'],
      zeilen: [['Nominativ', 'der Name'], ['Akkusativ', 'den Name**n**'], ['Dativ', 'dem Name**n**'], ['Genitiv', 'des Name**ns**']] }
  ],

  // [Nomen, Arabisch, Akk. / Dat. / Gen., Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['der Junge', 'الولد', 'den / dem / des Jungen', 'Ich sehe **den Jungen**.', 'أرى الولد.'],
      ['der Herr', 'السيّد', 'den / dem / des Herrn', 'Guten Tag, **Herr** Schmidt!', 'يوم سعيد يا سيّد شميت!'],
      ['der Name', 'الاسم', 'den / dem Namen, des Namens', 'Wie schreibt man **den Namen**?', 'كيف يُكتب الاسم؟'],
      ['der Student', 'الطالب', 'den / dem / des Studenten', 'Ich helfe **dem Studenten**.', 'أساعد الطالب.'],
      ['der Mensch', 'الإنسان', 'den / dem / des Menschen', 'Hier wohnen viele **Menschen**.', 'هنا يسكن كثير من الناس.']
    ],
    a2: [
      ['der Kollege', 'الزميل', 'den / dem / des Kollegen', 'Ich frage **meinen Kollegen**.', 'أسأل زميلي.'],
      ['der Kunde', 'الزبون', 'den / dem / des Kunden', 'Die Verkäuferin hilft **dem Kunden**.', 'البائعة تساعد الزبون.'],
      ['der Nachbar', 'الجار', 'den / dem / des Nachbarn', 'Ich kenne **den Nachbarn** gut.', 'أعرف الجار جيّدًا.'],
      ['der Polizist', 'الشرطي', 'den / dem / des Polizisten', 'Fragen Sie **den Polizisten**!', 'اسأل الشرطي!'],
      ['der Tourist', 'السائح', 'den / dem / des Touristen', 'Er zeigt **dem Touristen** den Weg.', 'يُري السائح الطريق.'],
      ['der Patient', 'المريض', 'den / dem / des Patienten', 'Die Ärztin untersucht **den Patienten**.', 'الطبيبة تفحص المريض.'],
      ['der Praktikant', 'المتدرّب', 'den / dem / des Praktikanten', 'Wir haben **einen neuen Praktikanten**.', 'عندنا متدرّب جديد.'],
      ['der Bär', 'الدب', 'den / dem / des Bären', 'Im Zoo sehen wir **den Bären**.', 'في حديقة الحيوان نرى الدب.'],
      ['der Löwe', 'الأسد', 'den / dem / des Löwen', 'Die Kinder füttern **den Löwen** nicht.', 'الأطفال لا يطعمون الأسد.']
    ],
    b1: [
      ['der Neffe', 'ابن الأخ / الأخت', 'den / dem / des Neffen', 'Ich besuche **meinen Neffen**.', 'أزور ابن أخي.'],
      ['der Experte', 'الخبير', 'den / dem / des Experten', 'Wir fragen **einen Experten**.', 'نسأل خبيرًا.'],
      ['der Kandidat', 'المرشّح', 'den / dem / des Kandidaten', 'Ich wähle **den Kandidaten**.', 'أنتخب المرشّح.'],
      ['der Präsident', 'الرئيس', 'den / dem / des Präsidenten', 'Die Rede **des Präsidenten** war lang.', 'خطاب الرئيس كان طويلًا.'],
      ['der Assistent', 'المساعد', 'den / dem / des Assistenten', 'Geben Sie das **dem Assistenten**.', 'أعطِ هذا للمساعد.'],
      ['der Journalist', 'الصحفي', 'den / dem / des Journalisten', 'Sie spricht mit **dem Journalisten**.', 'تتكلّم مع الصحفي.'],
      ['der Architekt', 'المهندس المعماري', 'den / dem / des Architekten', 'Wir treffen **den Architekten**.', 'نلتقي المهندس المعماري.'],
      ['der Fotograf', 'المصوّر', 'den / dem / des Fotografen', 'Wir brauchen **einen Fotografen** für die Hochzeit.', 'نحتاج مصوّرًا للعرس.'],
      ['der Soldat', 'الجندي', 'den / dem / des Soldaten', 'Das Foto zeigt **einen Soldaten**.', 'الصورة تُظهر جنديًّا.'],
      ['der Biologe', 'عالم الأحياء', 'den / dem / des Biologen', 'Ich frage **den Biologen**.', 'أسأل عالم الأحياء.'],
      ['der Klient', 'العميل', 'den / dem / des Klienten', 'Der Anwalt berät **den Klienten**.', 'المحامي ينصح العميل.'],
      ['der Bauer', 'الفلّاح', 'den / dem / des Bauern', 'Wir kaufen Eier beim **Bauern**.', 'نشتري البيض من الفلّاح.'],
      ['der Held', 'البطل', 'den / dem / des Helden', 'Der Film erzählt von **einem Helden**.', 'الفيلم يحكي عن بطل.'],
      ['der Franzose / Grieche / Türke', 'الفرنسي / اليوناني / التركي', 'den / dem / des Franzosen', 'Ich arbeite mit **einem Türken** zusammen.', 'أعمل مع تركي.'],
      ['der Affe', 'القرد', 'den / dem / des Affen', 'Die Kinder lachen über **den Affen**.', 'الأطفال يضحكون على القرد.'],
      ['der Elefant', 'الفيل', 'den / dem / des Elefanten', 'Hast du **den Elefanten** gesehen?', 'هل رأيت الفيل؟'],
      ['der Buchstabe', 'الحرف', 'den / dem Buchstaben, des Buchstabens', 'Ich kann **den Buchstaben** nicht lesen.', 'لا أستطيع قراءة الحرف.'],
      ['der Gedanke', 'الفكرة', 'den / dem Gedanken, des Gedankens', 'Ich mag **den Gedanken**.', 'تعجبني الفكرة.'],
      ['der Automat', 'آلة البيع', 'den / dem / des Automaten', 'Ich kaufe das Ticket am **Automaten**.', 'أشتري التذكرة من الآلة.'],
      ['das Herz (Sonderfall)', 'القلب', 'das Herz / dem Herzen / des Herzens', 'Ich danke dir von ganzem **Herzen**.', 'أشكرك من كل قلبي.']
    ]
  },

  // [Merkmal, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['maskulin + -e (Person / Tier)', 'مذكّر ينتهي بـ e', 'der Kollege, der Junge, der Kunde, der Löwe', 'الزميل، الولد، الزبون، الأسد', '👦', 'Gruppe 1'],
    ['Nationalitäten auf -e', 'جنسيّات تنتهي بـ e', 'der Franzose, der Grieche, der Türke, der Pole', 'الفرنسي، اليوناني، التركي، البولندي', '🌍', 'Gruppe 1'],
    ['-ent / -ant', 'ent / ant', 'der Student, der Patient, der Praktikant, der Elefant', 'الطالب، المريض، المتدرّب، الفيل', '🎓', 'Gruppe 2'],
    ['-ist', 'ist', 'der Polizist, der Tourist, der Journalist', 'الشرطي، السائح، الصحفي', '👮', 'Gruppe 2'],
    ['-at / -oge / -af / -ekt', 'at / oge / af / ekt', 'der Soldat, der Biologe, der Fotograf, der Architekt', 'الجندي، عالم الأحياء، المصوّر، المعماري', '📷', 'Gruppe 2'],
    ['ohne Regel', 'بدون قاعدة', 'der Mensch, der Herr, der Nachbar, der Bauer, der Bär, der Held', 'الإنسان، السيّد، الجار، الفلّاح، الدب، البطل', '📝', 'Gruppe 3: lernen!'],
    ['Genitiv auf -ns', 'Genitiv بـ ns', 'der Name, der Buchstabe, der Gedanke, der Glaube', 'الاسم، الحرف، الفكرة، الإيمان', '🔠', 'Sonderfall']
  ],
  praepHinweis: 'قاعدة سريعة: مذكّر + شخص أو حيوان + ينتهي بـ e ← غالبًا n-Deklination.',

  uebungen: [
    { id: 'u1', typ: 'sortieren', titel: 'n-Deklination oder nicht?', ar: 'هل الاسم من هذا النوع؟', niveau: 'B1',
      gruppen: ['n-Deklination', 'normal'], items: [
      { s: 'der *Kollege*', a: 0, w: 'maskulin + -e.' },
      { s: 'der *Lehrer*', a: 1, w: 'normal: den Lehrer.' },
      { s: 'der *Student*', a: 0, w: '-ent.' },
      { s: 'die *Lampe*', a: 1, w: 'feminin.' },
      { s: 'der *Polizist*', a: 0, w: '-ist.' },
      { s: 'der *Arzt*', a: 1, w: 'normal: den Arzt.' },
      { s: 'der *Nachbar*', a: 0, w: 'Gruppe 3.' },
      { s: 'der *Freund*', a: 1, w: 'normal: den Freund.' },
      { s: 'der *Löwe*', a: 0, w: 'Tier + -e.' },
      { s: 'das *Auge*', a: 1, w: 'neutral.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Wähle die richtige Form', ar: 'اختر الشكل الصحيح', niveau: 'B1', items: [
      { s: 'Ich frage den ___ nach dem Weg.', o: ['Polizisten', 'Polizist', 'Polizists'], a: 0, w: 'Akk. ← Polizisten.' },
      { s: 'Der ___ wohnt neben mir.', o: ['Nachbar', 'Nachbarn', 'Nachbaren'], a: 0, w: 'Nominativ Singular ← keine Endung.' },
      { s: 'Ich helfe dem ___ beim Umzug.', o: ['Kollegen', 'Kollege', 'Kolleges'], a: 0, w: 'Dat. ← Kollegen.' },
      { s: 'Die Mutter des ___ ruft an.', o: ['Jungen', 'Junges', 'Junge'], a: 0, w: 'Gen. ← Jungen.' },
      { s: 'Ich habe ___ Müller eine E-Mail geschrieben.', o: ['Herrn', 'Herr', 'Herren'], a: 0, w: 'Dat. ← Herrn.' },
      { s: 'Die Ärztin spricht mit dem ___.', o: ['Patienten', 'Patient', 'Patients'], a: 0, w: 'Dat. ← Patienten.' },
      { s: 'Wie ist Ihr ___?', o: ['Name', 'Namen', 'Namens'], a: 0, w: 'Nominativ ← Name.' },
      { s: 'Ich frage den ___. (der Lehrer)', o: ['Lehrer', 'Lehrern', 'Lehreren'], a: 0, w: 'Lehrer ist normal.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze die Endung', ar: 'أكمل النهاية', niveau: 'B1', items: [
      { s: 'Kennst du den Student___ aus Syrien?', a: ['en'], w: 'Akk. ← Studenten.' },
      { s: 'Ich gehe mit dem Kollege___ essen.', a: ['n'], w: 'Dat. ← Kollegen.' },
      { s: 'Ich gebe dem Tourist___ einen Stadtplan.', a: ['en'], w: 'Dat. ← Touristen.' },
      { s: 'Wir haben einen neuen Praktikant___.', a: ['en'], w: 'Akk. ← Praktikanten.' },
      { s: 'Ich spreche mit meinem Nachbar___.', a: ['n'], w: 'Dat. ← Nachbarn.' },
      { s: 'Wir brauchen einen Fotograf___ für die Hochzeit.', a: ['en'], w: 'Akk. ← Fotografen.' },
      { s: 'Ich verstehe den Mensch___ nicht.', a: ['en'], w: 'Akk. ← Menschen.' },
      { s: 'Die Farbe des Löwe___ ist gelb.', a: ['n'], w: 'Gen. ← Löwen.' }
    ] },
    { id: 'u4', typ: 'luecke', titel: 'Herr oder Herrn?', ar: 'Herr أم Herrn؟', niveau: 'B1', items: [
      { s: 'Sehr geehrter ___ Hoffmann, …', a: ['Herr'], w: 'Anrede = Nominativ.' },
      { s: 'Ich habe ___ Hoffmann gestern angerufen.', a: ['Herrn'], w: 'Akk. ← Herrn.' },
      { s: 'An ___ Karl Schulz, Bahnhofstraße 5', a: ['Herrn'], w: 'Adresse ← Herrn.' },
      { s: '___ Weber ist heute nicht im Büro.', a: ['Herr'], w: 'Subjekt ← Herr.' },
      { s: 'Ich spreche mit ___ Yilmaz.', a: ['Herrn'], w: 'Dat. ← Herrn.' },
      { s: 'Meine Damen und ___, willkommen!', a: ['Herren'], w: 'Plural ← Herren.' }
    ] },
    { id: 'u5', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'B1', items: [
      { w: ['Ich', 'frage', 'den', 'Kollegen'], p: '.', alt: [], ar: 'أسأل الزميل.', g: 'Akk. ← Kollegen.' },
      { w: ['Die', 'Ärztin', 'hilft', 'dem', 'Patienten'], p: '.', alt: [], ar: 'الطبيبة تساعد المريض.', g: 'Dat. ← Patienten.' },
      { w: ['Das', 'Auto', 'des', 'Nachbarn', 'ist', 'neu'], p: '.', alt: [], ar: 'سيارة الجار جديدة.', g: 'Gen. ← Nachbarn.' },
      { w: ['Ich', 'schreibe', 'Herrn', 'Braun', 'eine', 'E-Mail'], p: '.', alt: [], ar: 'أكتب للسيّد براون بريدًا إلكترونيًّا.', g: 'Dat. ← Herrn.' },
      { w: ['Kennst', 'du', 'den', 'Jungen', 'dort'], p: '?', alt: [], ar: 'هل تعرف الولد هناك؟', g: 'Akk. ← Jungen.' },
      { w: ['Wir', 'fragen', 'einen', 'Experten'], p: '.', alt: [], ar: 'نسأل خبيرًا.', g: 'Akk. ← Experten.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Ich habe den Student nach der Uhrzeit gefragt.', f: 3, k: 'Studenten', w: 'Akk. ← Studenten.' },
      { s: 'Der Kollegen kommt heute später.', f: 1, k: 'Kollege', w: 'Nominativ ← Kollege.' },
      { s: 'Wir helfen dem Nachbar beim Tragen.', f: 3, k: 'Nachbarn', w: 'Dat. ← Nachbarn.' },
      { s: 'Ich frage den Lehrern nach dem Test.', f: 3, k: 'Lehrer', w: 'Lehrer ist normal.' },
      { s: 'Sehr geehrter Herrn Weber, vielen Dank für Ihre Antwort.', f: 2, k: 'Herr', w: 'Anrede ← Herr.' },
      { s: 'Der Polizist hat dem Tourist geholfen.', f: 4, k: 'Touristen', w: 'Dat. ← Touristen.' }
    ] },
    { id: 'u7', typ: 'mc', titel: 'Welcher Kasus?', ar: 'أيّ حالة؟', niveau: 'B1', items: [
      { s: '„den Kunden“ in „Ich berate den Kunden.“ ist …', o: ['Akkusativ', 'Dativ', 'Nominativ'], a: 0, w: 'beraten + Akk.' },
      { s: '„dem Kunden“ in „Ich gebe dem Kunden die Rechnung.“ ist …', o: ['Dativ', 'Akkusativ', 'Genitiv'], a: 0, w: 'geben + Dat.' },
      { s: '„des Kunden“ in „die Adresse des Kunden“ ist …', o: ['Genitiv', 'Dativ', 'Akkusativ'], a: 0, w: 'Genitiv.' },
      { s: '„die Kunden“ in „Die Kunden warten.“ ist …', o: ['Nominativ Plural', 'Akkusativ Singular', 'Dativ Plural'], a: 0, w: 'Subjekt Plural.' },
      { s: '„der Kunde“ in „Der Kunde ist zufrieden.“ ist …', o: ['Nominativ Singular', 'Genitiv Plural', 'Dativ Singular'], a: 0, w: 'Subjekt Singular.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Mein erster Tag im Praktikum', ar: 'يومي الأوّل في التدريب', niveau: 'B1', stimme: 'm',
      saetze: [
        'Heute war mein erster Tag als **Praktikant** in einer Apotheke.',
        'Zuerst habe ich **Herrn** Becker kennengelernt, das ist der Chef.',
        'Dann hat er mir **einen Kollegen** vorgestellt, der aus der Türkei kommt.',
        'Mit **dem Kollegen** habe ich den ganzen Vormittag gearbeitet.',
        'Wir haben **einem Kunden** erklärt, wie er seine Tabletten nehmen muss.',
        'Später kam ein **Patient** mit einem Rezept vom Krankenhaus.',
        'Ich durfte **dem Patienten** die Medikamente geben.',
        'Am Ende hat der Chef gesagt: Sie sind ein netter **Mensch**, und Sie lernen schnell!'
      ],
      fragen: [
        { s: 'Wo macht er das Praktikum?', o: ['in einer Apotheke', 'in einem Krankenhaus', 'in einer Bank'], a: 0, w: 'in einer Apotheke.' },
        { s: 'Wer ist Herr Becker?', o: ['der Chef', 'ein Kunde', 'ein Kollege'], a: 0, w: 'das ist der Chef.' },
        { s: 'Woher kommt der Kollege?', o: ['aus der Türkei', 'aus Ägypten', 'aus Polen'], a: 0, w: 'aus der Türkei.' },
        { s: 'Was durfte er machen?', o: ['dem Patienten die Medikamente geben', 'die Kasse machen', 'Rezepte schreiben'], a: 0, w: 'dem Patienten die Medikamente geben.' }
      ] },
    { id: 'h2', titel: 'Ein Brief an den Vermieter', ar: 'رسالة إلى المؤجّر', niveau: 'B1', stimme: 'w',
      saetze: [
        'Sehr geehrter **Herr** Klein,',
        'ich schreibe Ihnen wegen **unseres Nachbarn** im dritten Stock.',
        'Wir haben schon oft mit **dem Nachbarn** gesprochen, aber er hört jede Nacht laute Musik.',
        'Auch die anderen Mieter haben Probleme mit **dem jungen Herrn**.',
        'Einmal mussten wir sogar **einen Polizisten** rufen.',
        'Könnten Sie bitte mit **dem Mieter** sprechen?',
        'Vielen Dank im Voraus.',
        'Mit freundlichen Grüßen, Samira Hassan'
      ],
      fragen: [
        { s: 'An wen schreibt Samira?', o: ['an den Vermieter', 'an die Polizei', 'an den Nachbarn'], a: 0, w: 'Sehr geehrter Herr Klein (Vermieter).' },
        { s: 'Wo wohnt der Nachbar?', o: ['im dritten Stock', 'im Erdgeschoss', 'im ersten Stock'], a: 0, w: 'im dritten Stock.' },
        { s: 'Was ist das Problem?', o: ['laute Musik in der Nacht', 'ein Hund', 'Müll im Flur'], a: 0, w: 'laute Musik.' },
        { s: 'Wen mussten sie einmal rufen?', o: ['einen Polizisten', 'einen Arzt', 'den Hausmeister'], a: 0, w: 'einen Polizisten.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich frage den ___.', o: ['Kollegen', 'Kollege', 'Kolleges'], a: 0, w: 'Akk. ← Kollegen.' },
    { typ: 'mc', s: 'Der ___ ist sehr nett.', o: ['Nachbar', 'Nachbarn', 'Nachbars'], a: 0, w: 'Nominativ.' },
    { typ: 'mc', s: 'Ich helfe dem ___.', o: ['Studenten', 'Student', 'Students'], a: 0, w: 'Dat. ← Studenten.' },
    { typ: 'mc', s: 'Welches Nomen gehört zur n-Deklination?', o: ['der Kunde', 'der Lehrer', 'der Tisch'], a: 0, w: 'maskulin + -e.' },
    { typ: 'mc', s: 'Welches Nomen gehört NICHT zur n-Deklination?', o: ['der Arzt', 'der Polizist', 'der Junge'], a: 0, w: 'Arzt ist normal.' },
    { typ: 'mc', s: 'An ___ Peter Lang', o: ['Herrn', 'Herr', 'Herren'], a: 0, w: 'Adresse ← Herrn.' },
    { typ: 'mc', s: 'Sehr geehrter ___ Lang,', o: ['Herr', 'Herrn', 'Herren'], a: 0, w: 'Anrede ← Herr.' },
    { typ: 'mc', s: 'Die Tasche des ___ liegt hier.', o: ['Jungen', 'Junges', 'Junge'], a: 0, w: 'Gen. ← Jungen.' },
    { typ: 'mc', s: 'Die Bedeutung des ___ ist schön.', o: ['Namens', 'Namen', 'Name'], a: 0, w: 'Gen. ← Namens.' },
    { typ: 'mc', s: 'Wir besuchen den ___ im Zoo.', o: ['Elefanten', 'Elefant', 'Elefants'], a: 0, w: 'Akk. ← Elefanten.' },
    { typ: 'mc', s: 'Ich spreche mit einem ___.', o: ['Experten', 'Experte', 'Expertes'], a: 0, w: 'Dat. ← Experten.' },
    { typ: 'mc', s: 'Der ___ hat das Bild gemacht.', o: ['Fotograf', 'Fotografen', 'Fotografs'], a: 0, w: 'Nominativ.' },
    { typ: 'luecke', s: 'Ich kenne den Polizist___.', a: ['en'], w: 'Akk. ← Polizisten.' },
    { typ: 'luecke', s: 'Gib das bitte dem Kunde___.', a: ['n'], w: 'Dat. ← Kunden.' },
    { typ: 'luecke', s: 'Wir haben einen Praktikant___.', a: ['en'], w: 'Akk. ← Praktikanten.' },
    { typ: 'luecke', s: 'Ich schreibe ___ Schulz eine Nachricht. (Herr)', a: ['Herrn'], w: 'Dat. ← Herrn.' },
    { typ: 'luecke', s: 'Das ist das Fahrrad des Nachbar___.', a: ['n'], w: 'Gen. ← Nachbarn.' },
    { typ: 'luecke', s: 'Die Ärztin untersucht den Patient___.', a: ['en'], w: 'Akk. ← Patienten.' },
    { typ: 'luecke', s: 'Der Bauer verkauft dem Tourist___ Eier.', a: ['en'], w: 'Dat. ← Touristen.' },
    { typ: 'luecke', s: 'Ich verstehe den Gedanke___.', a: ['n'], w: 'Akk. ← Gedanken.' }
  ]
};
