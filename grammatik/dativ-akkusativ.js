/* Grammatiktrainer – Modul Verben mit Dativ und Akkusativ (A2, Einheit 21)
   jemandem (Dativ) etwas (Akkusativ) geben; Reihenfolge Nomen/Pronomen; Fragen wem/was; reflexiv mir + Akkusativ */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['dativ-akkusativ'] = {
  id: 'dativ-akkusativ', titel: 'Verben mit Akkusativ und Dativ', ar: 'أفعال تأخذ مفعولين', niveau: 'A2–B1',
  intro: 'بعض الأفعال تحتاج إلى مفعولين: شخص في حالة Dativ (لِمَن؟ wem?)، وشيء في حالة Akkusativ (ماذا؟ was?). مثل: Ich gebe dem Kind den Ball. ستتعلّم هنا هذه الأفعال، ونهايات الأدوات، وترتيب المفعولين عندما يكونان اسمين أو ضميرين.',
  tabVerben: ['📦', 'الأفعال'],
  tabPraep: ['🔀', 'الترتيب'],
  verbenTitel: 'Verben mit Dativ und Akkusativ',
  verbenAr: 'أفعال تأخذ شخصًا (Dativ) وشيئًا (Akkusativ)',
  verbenText: 'في العمود الثالث صيغة Perfekt.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Die Reihenfolge',
  praepAr: 'ترتيب المفعولين في الجملة',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. المفعول في Dativ وفي Akkusativ بخط عريض. ثم أجب عن الأسئلة. يمكنك إخفاء النص لتتدرّب على الفهم بالسمع فقط.',

  erklaerung: [
    { titel: 'Wem? Was?', ar: 'لِمَن؟ ماذا؟', svg: 'wem-was',
      text: 'مع أفعال مثل geben و schenken نسأل سؤالين: لِمَن؟ (wem?) والجواب شخص في Dativ. وماذا؟ (was?) والجواب شيء في Akkusativ.',
      bsp: [['Ich schenke [f:meiner Mutter] [m:einen Schal].', 'أهدي أمي وشاحًا.'],
            ['Er gibt [n:dem Kind] [m:den Ball].', 'هو يعطي الطفل الكرة.'],
            ['Wir schicken [p:unseren Freunden] [f:eine Karte].', 'نرسل إلى أصدقائنا بطاقة.']] },
    { titel: 'Die wichtigsten Verben', ar: 'أهم الأفعال', svg: '',
      text: 'أهم الأفعال في A1 و A2: geben، schenken، zeigen، bringen، schicken، kaufen، schreiben، sagen، erzählen، erklären، empfehlen، leihen. والقائمة الكاملة حتى B1 في قسم «الأفعال».',
      bsp: [['Kannst du [m:dem Lehrer] [f:die Frage] erklären?', 'هل تستطيع أن تشرح السؤال للمدرس؟'],
            ['Der Kellner empfiehlt [p:den Gästen] [m:den Fisch].', 'النادل ينصح الضيوف بالسمك.'],
            ['Ich leihe [m:meinem Bruder] [n:mein Fahrrad].', 'أُعير أخي درّاجتي.']] },
    { titel: 'Dativ vor Akkusativ', ar: 'اسمان: Dativ ثم Akkusativ', svg: 'mittelfeld',
      text: 'إذا كان المفعولان اسمين، يأتي Dativ (الشخص) أولًا، ثم Akkusativ (الشيء). انظر السطر الأول في الرسم.',
      bsp: [['Ich zeige [m:dem Gast] [n:das Zimmer].', 'أُري الضيف الغرفة.'],
            ['Sie bringt [f:der Nachbarin] [m:einen Kuchen].', 'هي تحضر للجارة كعكة.'],
            ['Wir kaufen [p:den Kindern] [n:ein Eis].', 'نشتري للأطفال آيس كريم.']] },
    { titel: 'Ein Pronomen', ar: 'ضمير واحد: الضمير أولًا', svg: '',
      text: 'إذا كان أحد المفعولين ضميرًا، يأتي الضمير أولًا دائمًا، سواء كان في Dativ أو في Akkusativ.',
      bsp: [['Ich gebe **ihm** [m:den Ball].', 'أعطيه الكرة.'],
            ['Ich gebe **ihn** [n:dem Kind].', 'أعطيها (الكرة) للطفل.'],
            ['Sie zeigt **uns** [f:die Stadt].', 'هي تُرينا المدينة.']] },
    { titel: 'Zwei Pronomen', ar: 'ضميران: Akkusativ ثم Dativ', svg: '',
      text: 'إذا كان المفعولان ضميرين، ينعكس الترتيب: Akkusativ أولًا، ثم Dativ. والضمائر القصيرة، مثل: es، ihn، sie، كثيرة جدًا هنا.',
      bsp: [['Ich gebe **ihn ihm**.', 'أعطيه إياها.'],
            ['Kannst du **es mir** zeigen?', 'هل تستطيع أن تُريني إياه؟'],
            ['Wir schicken **sie euch** morgen.', 'نرسلها إليكم غدًا.']] },
    { titel: 'Die Endungen', ar: 'نهايات الأدوات', svg: '',
      text: 'في Dativ: المذكر والمحايد بنهاية m، والمؤنث بنهاية r، والجمع بنهاية n، وغالبًا يأخذ الاسم في الجمع n أيضًا. وفي Akkusativ يتغيّر المذكر فقط: den و einen.',
      bsp: [['Ich gebe [m:dem] Mann [m:den] Schlüssel.', 'أعطي الرجل المفتاح.'],
            ['Ich gebe [f:der] Frau [f:die] Tasche.', 'أعطي المرأة الحقيبة.'],
            ['Ich gebe [p:den] Kinder[p:n] [p:die] Bücher.', 'أعطي الأطفال الكتب.']] },
    { titel: 'Fragen mit wem und was', ar: 'السؤال بـ wem و was', svg: '',
      text: 'نسأل عن الشخص بكلمة Wem، ونسأل عن الشيء بكلمة Was. وفي الجواب القصير نستخدم الحالة الصحيحة.',
      bsp: [['**Wem** schenkst du die Blumen? – [f:Meiner Oma].', 'لِمَن تُهدي الورد؟ – لجدّتي.'],
            ['**Was** schenkst du deiner Oma? – [m:Einen Blumenstrauß].', 'ماذا تُهدي جدّتك؟ – باقة ورد.'],
            ['**Wem** gehört das Handy? – [m:Dem Lehrer].', 'لِمَن الهاتف؟ – للمدرس.']] },
    { titel: 'mir + Akkusativ', ar: 'لنفسي: mir + Akkusativ (A2–B1)', svg: '',
      text: 'إذا فعلنا الشيء لأنفسنا، نستخدم الضمير الانعكاسي في Dativ: mir، dir، sich، uns، euch، sich. ويأتي الشيء في Akkusativ. وكذلك مع أجزاء الجسم.',
      bsp: [['Ich kaufe **mir** [n:ein neues Handy].', 'أشتري لنفسي هاتفًا جديدًا.'],
            ['Wasch **dir** bitte [p:die Hände]!', 'اغسل يديك من فضلك!'],
            ['Er hat **sich** [n:das Bein] gebrochen.', 'كُسرت ساقه.']] }
  ],

  tabellen: [
    { titel: 'Artikel im Dativ und Akkusativ', ar: 'الأدوات في الحالتين',
      kopf: ['', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Dativ (wem?)', '[m:dem / einem / meinem]', '[f:der / einer / meiner]', '[n:dem / einem / meinem]', '[p:den / – / meinen] + n'], ['Akkusativ (was?)', '[m:den / einen / meinen]', '[f:die / eine / meine]', '[n:das / ein / mein]', '[p:die / – / meine]']],
      hinweis: 'في Dativ الجمع يأخذ الاسم n: den Kindern. إلا إذا انتهى بـ n أو s: den Frauen، den Autos.' },
    { titel: 'Personalpronomen', ar: 'الضمائر الشخصية',
      kopf: ['Nominativ', 'Akkusativ', 'Dativ'],
      zeilen: [['ich', 'mich', 'mir'], ['du', 'dich', 'dir'], ['er', 'ihn', 'ihm'], ['sie', 'sie', 'ihr'], ['es', 'es', 'ihm'], ['wir', 'uns', 'uns'], ['ihr', 'euch', 'euch'], ['sie / Sie', 'sie / Sie', 'ihnen / Ihnen']] },
    { titel: 'Die Reihenfolge', ar: 'ترتيب المفعولين',
      kopf: ['Dativ', 'Akkusativ', 'Beispiel', 'Regel'],
      zeilen: [['Nomen', 'Nomen', 'Ich gebe dem Kind den Ball.', 'Dativ ← Akkusativ'], ['Pronomen', 'Nomen', 'Ich gebe ihm den Ball.', 'الضمير أولًا'], ['Nomen', 'Pronomen', 'Ich gebe ihn dem Kind.', 'الضمير أولًا'], ['Pronomen', 'Pronomen', 'Ich gebe ihn ihm.', 'Akkusativ ← Dativ']] },
    { titel: 'Reflexivpronomen im Dativ', ar: 'الضمير الانعكاسي في Dativ',
      kopf: ['Person', 'Dativ', 'Beispiel'],
      zeilen: [['ich', 'mir', 'Ich kaufe mir einen Mantel.'], ['du', 'dir', 'Putzt du dir die Zähne?'], ['er / sie / es', 'sich', 'Sie wäscht sich die Haare.'], ['wir', 'uns', 'Wir bestellen uns eine Pizza.'], ['ihr', 'euch', 'Macht ihr euch einen Tee?'], ['sie / Sie', 'sich', 'Sie sehen sich den Film an.']] }
  ],

  // [Verb, Arabisch, Perfekt, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['geben', 'يعطي', 'hat gegeben', 'Gib **mir** bitte **das Salz**.', 'أعطني الملح من فضلك.'],
      ['schenken', 'يُهدي', 'hat geschenkt', 'Ich schenke **meinem Vater** **eine Uhr**.', 'أُهدي أبي ساعة.'],
      ['zeigen', 'يُري', 'hat gezeigt', 'Zeig **mir** bitte **deine Fotos**!', 'أرني صورك من فضلك!'],
      ['bringen', 'يُحضر', 'hat gebracht', 'Der Kellner bringt **uns** **die Rechnung**.', 'النادل يحضر لنا الفاتورة.'],
      ['schicken', 'يرسل', 'hat geschickt', 'Ich schicke **dir** **die Adresse**.', 'أرسل لك العنوان.'],
      ['kaufen', 'يشتري', 'hat gekauft', 'Wir kaufen **den Kindern** **Schuhe**.', 'نشتري للأطفال أحذية.'],
      ['schreiben', 'يكتب', 'hat geschrieben', 'Sie schreibt **ihrer Freundin** **eine E-Mail**.', 'هي تكتب لصديقتها رسالة إلكترونية.'],
      ['sagen', 'يقول', 'hat gesagt', 'Sag **mir** bitte **die Wahrheit**.', 'قل لي الحقيقة من فضلك.'],
      ['erzählen', 'يحكي', 'hat erzählt', 'Opa erzählt **den Enkeln** **eine Geschichte**.', 'الجدّ يحكي للأحفاد قصة.'],
      ['holen', 'يجلب', 'hat geholt', 'Ich hole **dir** **ein Glas Wasser**.', 'أجلب لك كوب ماء.'],
      ['wünschen', 'يتمنّى لـ', 'hat gewünscht', 'Wir wünschen **Ihnen** **ein schönes Wochenende**.', 'نتمنّى لك عطلة نهاية أسبوع جميلة.'],
      ['kochen', 'يطبخ', 'hat gekocht', 'Mama kocht **uns** **Koschari**.', 'ماما تطبخ لنا الكشري.']
    ],
    a2: [
      ['erklären', 'يشرح', 'hat erklärt', 'Die Lehrerin erklärt **uns** **die Grammatik**.', 'المدرّسة تشرح لنا القواعد.'],
      ['empfehlen', 'ينصح بـ', 'hat empfohlen', 'Können Sie **mir** **ein Hotel** empfehlen?', 'هل يمكنك أن تنصحني بفندق؟'],
      ['leihen', 'يُعير', 'hat geliehen', 'Kannst du **mir** **50 Euro** leihen?', 'هل تستطيع أن تُقرضني 50 يورو؟'],
      ['anbieten', 'يعرض / يقدّم', 'hat angeboten', 'Darf ich **Ihnen** **einen Kaffee** anbieten?', 'هل يمكن أن أقدّم لك قهوة؟'],
      ['mitbringen', 'يُحضر معه', 'hat mitgebracht', 'Ich bringe **dir** **ein Geschenk** mit.', 'سأحضر لك هدية.'],
      ['zurückgeben', 'يُعيد', 'hat zurückgegeben', 'Gib **ihm** **sein Buch** zurück!', 'أعِد إليه كتابه!'],
      ['beschreiben', 'يصف', 'hat beschrieben', 'Beschreiben Sie **mir** **den Weg**, bitte.', 'صِف لي الطريق من فضلك.'],
      ['erlauben', 'يسمح', 'hat erlaubt', 'Der Arzt erlaubt **ihm** **keinen Sport**.', 'الطبيب لا يسمح له بالرياضة.'],
      ['verbieten', 'يمنع', 'hat verboten', 'Die Eltern verbieten **dem Kind** **das Handy** nach 20 Uhr.', 'الوالدان يمنعان الطفل من الهاتف بعد الساعة 8 مساءً.'],
      ['vorlesen', 'يقرأ بصوت عالٍ لـ', 'hat vorgelesen', 'Ich lese **meiner Tochter** **ein Märchen** vor.', 'أقرأ لابنتي حكاية خرافية.'],
      ['bezahlen', 'يدفع عن', 'hat bezahlt', 'Ich bezahle **dir** **das Essen**.', 'أدفع لك ثمن الطعام.'],
      ['reparieren', 'يصلح', 'hat repariert', 'Mein Nachbar repariert **mir** **das Fahrrad**.', 'جاري يصلح لي الدراجة.'],
      ['wegnehmen', 'يأخذ من', 'hat weggenommen', 'Der Bruder nimmt **ihr** **die Puppe** weg.', 'الأخ يأخذ منها الدمية.'],
      ['glauben', 'يصدّق', 'hat geglaubt', 'Ich glaube **dir** **das** nicht.', 'لا أصدّقك في هذا.']
    ],
    b1: [
      ['vorstellen', 'يعرّف بـ', 'hat vorgestellt', 'Darf ich **Ihnen** **meine Frau** vorstellen?', 'هل تسمح أن أعرّفك على زوجتي؟'],
      ['versprechen', 'يَعِد', 'hat versprochen', 'Ich verspreche **dir** **eine Überraschung**.', 'أعدك بمفاجأة.'],
      ['mitteilen', 'يُبلغ', 'hat mitgeteilt', 'Wir teilen **Ihnen** **den neuen Termin** mit.', 'نُبلغك بالموعد الجديد.'],
      ['vorschlagen', 'يقترح', 'hat vorgeschlagen', 'Ich schlage **euch** **einen Ausflug** vor.', 'أقترح عليكم رحلة.'],
      ['zuschicken', 'يرسل إلى', 'hat zugeschickt', 'Wir schicken **Ihnen** **die Unterlagen** zu.', 'نرسل إليك المستندات.'],
      ['liefern', 'يوصّل', 'hat geliefert', 'Die Firma liefert **uns** **die Möbel** am Montag.', 'الشركة توصّل لنا الأثاث يوم الاثنين.'],
      ['beweisen', 'يُثبت', 'hat bewiesen', 'Er will **seinem Chef** **sein Können** beweisen.', 'يريد أن يُثبت لمديره قدرته.'],
      ['verzeihen', 'يسامح على', 'hat verziehen', 'Sie hat **ihm** **den Fehler** verziehen.', 'سامحته على الخطأ.'],
      ['stehlen', 'يسرق من', 'hat gestohlen', 'Jemand hat **mir** **das Portemonnaie** gestohlen.', 'سرق أحدهم محفظتي.'],
      ['überlassen', 'يترك لـ', 'hat überlassen', 'Ich überlasse **dir** **die Entscheidung**.', 'أترك لك القرار.'],
      ['verschweigen', 'يُخفي عن', 'hat verschwiegen', 'Er hat **uns** **die Wahrheit** verschwiegen.', 'أخفى عنّا الحقيقة.'],
      ['anvertrauen', 'يأتمن', 'hat anvertraut', 'Sie vertraut **mir** **ihr Geheimnis** an.', 'هي تأتمنني على سرّها.']
    ]
  },

  // [Fall, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Nomen + Nomen', 'اسمان', 'Ich gebe **dem Kind den Ball**.', 'أعطي الطفل الكرة.', '', 'Dativ ثم Akkusativ.'],
    ['Pronomen (Dativ) + Nomen', 'ضمير ثم اسم', 'Ich gebe **ihm den Ball**.', 'أعطيه الكرة.', '', 'الضمير أولًا.'],
    ['Pronomen (Akkusativ) + Nomen', 'ضمير ثم اسم', 'Ich gebe **ihn dem Kind**.', 'أعطيها للطفل.', '', 'الضمير أولًا، حتى لو كان Akkusativ.'],
    ['Pronomen + Pronomen', 'ضميران', 'Ich gebe **ihn ihm**.', 'أعطيه إياها.', '', 'Akkusativ ثم Dativ.'],
    ['im Perfekt', 'في Perfekt', 'Ich habe **dem Kind den Ball** gegeben.', 'أعطيت الطفل الكرة.', '', 'المفعولان بين habe و gegeben.'],
    ['mit Modalverb', 'مع فعل مساعد', 'Ich will **meiner Mutter Blumen** schenken.', 'أريد أن أهدي أمي ورودًا.', '', ''],
    ['trennbares Verb', 'فعل منفصل', 'Ich bringe **dir einen Kuchen** mit.', 'سأحضر لك كعكة.', '', 'السابقة في الآخر.'],
    ['im Nebensatz', 'في الجملة الفرعية', '…, weil ich **ihm das Buch** geben will.', 'لأنني أريد أن أعطيه الكتاب.', '', 'الفعل في الآخر.'],
    ['mit nicht', 'مع النفي', 'Ich gebe **ihm das Geld nicht**.', 'لا أعطيه المال.', '', 'nicht بعد المفعولين.'],
    ['Frage mit wem / was', 'السؤال', '**Wem** gibst du **das Geld**?', 'لِمَن تعطي المال؟', '', ''],
    ['reflexiv: mir + Akkusativ', 'لنفسي', 'Ich kaufe **mir ein Auto**.', 'أشتري لنفسي سيارة.', '', 'mir قبل الاسم.'],
    ['reflexiv + Pronomen', 'لنفسي + ضمير', 'Ich kaufe **es mir**.', 'أشتريه لنفسي.', '', 'Akkusativ ثم Dativ.']
  ],
  praepHinweis: 'قاعدة الحفظ: الضمير قبل الاسم. اسمان: Dativ أولًا. ضميران: Akkusativ أولًا.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Dativ oder Akkusativ?', ar: 'اختر الأداة الصحيحة', niveau: 'A2', items: [
      { s: 'Ich gebe ___ Mann die Zeitung.', o: ['dem', 'den', 'der'], a: 0, w: 'wem? ← dem Mann.' },
      { s: 'Ich gebe dem Mann ___ Schlüssel.', o: ['den', 'dem', 'der'], a: 0, w: 'was? ← den Schlüssel.' },
      { s: 'Sie zeigt ___ Kollegin das Büro.', o: ['der', 'die', 'den'], a: 0, w: 'wem? ← der Kollegin.' },
      { s: 'Wir schenken ___ Kindern Bücher.', o: ['den', 'die', 'dem'], a: 0, w: 'Dativ Plural ← den Kindern.' },
      { s: 'Er bringt seiner Frau ___ Kaffee.', o: ['einen', 'einem', 'ein'], a: 0, w: 'was? maskulin ← einen.' },
      { s: 'Kannst du ___ Bruder das Rezept schicken?', o: ['deinem', 'deinen', 'dein'], a: 0, w: 'wem? ← deinem.' },
      { s: 'Ich empfehle ___ Gästen das Restaurant am Nil.', o: ['den', 'dem', 'die'], a: 0, w: 'Dativ Plural ← den Gästen.' },
      { s: 'Der Lehrer erklärt dem Schüler ___ Aufgabe.', o: ['die', 'der', 'den'], a: 0, w: 'was? feminin ← die.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Endungen', ar: 'أكمل النهاية الصحيحة', niveau: 'A2', items: [
      { s: 'Ich schenke mein___ Mutter einen Schal.', a: ['er'], w: 'Dativ feminin ← meiner.' },
      { s: 'Ich schenke meiner Mutter ein___ Schal.', a: ['en'], w: 'Akkusativ maskulin ← einen.' },
      { s: 'Wir kaufen unser___ Sohn ein Fahrrad.', a: ['em'], w: 'Dativ maskulin ← unserem.' },
      { s: 'Sie zeigt ihr___ Freunden die Fotos.', a: ['en'], w: 'Dativ Plural ← ihren.' },
      { s: 'Gibst du d___ Hund das Futter?', a: ['em'], w: 'Dativ ← dem.' },
      { s: 'Er schreibt sein___ Oma eine Karte.', a: ['er'], w: 'Dativ feminin ← seiner.' },
      { s: 'Ich leihe dem Nachbarn mein___ Bohrmaschine.', a: ['e'], w: 'Akkusativ feminin ← meine.' },
      { s: 'Erzähl d___ Kindern eine Geschichte!', a: ['en'], w: 'Dativ Plural ← den.' }
    ] },
    { id: 'u3', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'A2', items: [
      { w: ['Ich', 'gebe', 'dem', 'Kind', 'den', 'Ball'], p: '.', alt: [], ar: 'أعطي الطفل الكرة.', g: 'Dativ ثم Akkusativ.' },
      { w: ['Ich', 'gebe', 'ihm', 'den', 'Ball'], p: '.', alt: [], ar: 'أعطيه الكرة.', g: 'الضمير أولًا.' },
      { w: ['Ich', 'gebe', 'ihn', 'dem', 'Kind'], p: '.', alt: [], ar: 'أعطيها للطفل.', g: 'الضمير أولًا.' },
      { w: ['Ich', 'gebe', 'ihn', 'ihm'], p: '.', alt: [], ar: 'أعطيه إياها.', g: 'ضميران: Akkusativ ثم Dativ.' },
      { w: ['Hast', 'du', 'deiner', 'Mutter', 'die', 'Fotos', 'gezeigt'], p: '?', alt: [], ar: 'هل أريت أمك الصور؟', g: 'Dativ ثم Akkusativ، والتصريف الثالث في الآخر.' },
      { w: ['Kannst', 'du', 'es', 'mir', 'erklären'], p: '?', alt: [], ar: 'هل تستطيع أن تشرحه لي؟', g: 'ضميران: Akkusativ ثم Dativ.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'Pronomen statt Nomen', ar: 'اختر الجملة بالضمائر', niveau: 'A2', items: [
      { s: 'Ich gebe dem Kind den Ball. → Ich gebe ___.', o: ['ihn ihm', 'ihm ihn', 'ihn ihr'], a: 0, w: 'den Ball = ihn، dem Kind = ihm، ضميران: Akkusativ أولًا.' },
      { s: 'Sie zeigt der Frau das Zimmer. → Sie zeigt ___ das Zimmer.', o: ['ihr', 'sie', 'ihm'], a: 0, w: 'der Frau = ihr.' },
      { s: 'Er schenkt seiner Frau die Kette. → Er schenkt ___ seiner Frau.', o: ['sie', 'ihr', 'es'], a: 0, w: 'die Kette = sie.' },
      { s: 'Wir schicken den Eltern das Paket. → Wir schicken ___.', o: ['es ihnen', 'ihnen es', 'sie ihnen'], a: 0, w: 'das Paket = es، den Eltern = ihnen.' },
      { s: 'Ich bringe dem Chef den Bericht. → Ich bringe ___ den Bericht.', o: ['ihm', 'ihn', 'ihr'], a: 0, w: 'dem Chef = ihm.' },
      { s: 'Kannst du mir die Tasche geben? → Kannst du ___ geben?', o: ['sie mir', 'mir sie', 'ihr mir'], a: 0, w: 'die Tasche = sie، ضميران: Akkusativ أولًا.' },
      { s: 'Ich erkläre den Schülern die Regel. → Ich erkläre ___ die Regel.', o: ['ihnen', 'sie', 'ihn'], a: 0, w: 'den Schülern = ihnen.' },
      { s: 'Gib dem Hund das Futter! → Gib ___!', o: ['es ihm', 'ihm es', 'ihn es'], a: 0, w: 'das Futter = es، dem Hund = ihm.' }
    ] },
    { id: 'u5', typ: 'sortieren', titel: 'Wem oder was?', ar: 'صنّف الكلمات المظلّلة: Dativ أم Akkusativ؟', niveau: 'A2',
      gruppen: ['Dativ (wem?)', 'Akkusativ (was?)'], items: [
      { s: 'Ich schenke *meinem Vater* ein Buch.', a: 0, w: 'لِمَن؟ ← Dativ.' },
      { s: 'Ich schenke meinem Vater *ein Buch*.', a: 1, w: 'ماذا؟ ← Akkusativ.' },
      { s: 'Zeig *mir* den Weg!', a: 0, w: 'mir = Dativ.' },
      { s: 'Zeig mir *den Weg*!', a: 1, w: 'den Weg = Akkusativ.' },
      { s: 'Sie bringt *den Gästen* Tee.', a: 0, w: 'den Gästen = Dativ Plural.' },
      { s: 'Er erklärt ihr *die Aufgabe*.', a: 1, w: 'die Aufgabe = Akkusativ.' },
      { s: 'Wir kaufen *unserer Tochter* eine Jacke.', a: 0, w: 'unserer Tochter = Dativ.' },
      { s: 'Ich gebe *ihn* dem Kind.', a: 1, w: 'ihn = Akkusativ.' },
      { s: 'Ich gebe ihn *ihm*.', a: 0, w: 'ihm = Dativ.' },
      { s: 'Ich kaufe mir *einen Mantel*.', a: 1, w: 'einen Mantel = Akkusativ.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A2', items: [
      { s: 'Ich gebe den Kind einen Apfel.', f: 2, k: 'dem', w: 'wem? ← dem Kind.' },
      { s: 'Sie schenkt ihrer Bruder ein Buch.', f: 2, k: 'ihrem', w: 'der Bruder ← ihrem.' },
      { s: 'Kannst du mich das Foto zeigen?', f: 2, k: 'mir', w: 'wem? ← mir.' },
      { s: 'Er erklärt den Kollegin die Aufgabe.', f: 2, k: 'der', w: 'die Kollegin ← der.' },
      { s: 'Ich bringe dir morgen der Schlüssel mit.', f: 4, k: 'den', w: 'was? ← den Schlüssel.' },
      { s: 'Wem hast du die Blumen geschenkt? – Ich habe sie meine Oma geschenkt.', f: 10, k: 'meiner', w: 'wem? ← meiner Oma.' },
      { s: 'Der Arzt hat ihn eine Tablette gegeben.', f: 3, k: 'ihm', w: 'wem? ← ihm.' },
      { s: 'Leih mir bitte dein Handy, ich gebe es dich gleich zurück.', f: 8, k: 'dir', w: 'wem? ← dir.' }
    ] },
    { id: 'u7', typ: 'luecke', titel: 'Das richtige Pronomen', ar: 'اكتب الضمير المناسب', niveau: 'A2', items: [
      { s: 'Das ist Ali. Ich gebe ___ das Buch. (Ali)', a: ['ihm'], w: 'Ali = ihm.' },
      { s: 'Das ist Sara. Ich schenke ___ eine Tasche. (Sara)', a: ['ihr'], w: 'Sara = ihr.' },
      { s: 'Meine Eltern kommen. Ich zeige ___ die Wohnung.', a: ['ihnen'], w: 'die Eltern = ihnen.' },
      { s: 'Der Kuchen ist lecker. Ich bringe ___ dir mit.', a: ['ihn'], w: 'der Kuchen = ihn.' },
      { s: 'Die Fotos sind schön. Ich schicke ___ euch.', a: ['sie'], w: 'die Fotos = sie.' },
      { s: 'Herr Schmidt, ich schicke ___ die Unterlagen.', a: ['Ihnen'], w: 'Sie (formell) = Ihnen.' },
      { s: 'Ich habe Durst. Kannst du ___ Wasser geben?', a: ['mir'], w: 'ich = mir.' },
      { s: 'Wir sind neu hier. Können Sie ___ den Weg zeigen?', a: ['uns'], w: 'wir = uns.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Gemischt', ar: 'تمرين شامل', niveau: 'A2–B1', items: [
      { s: '___ hast du das Geschenk gegeben? – Meiner Schwester.', o: ['Wem', 'Wen', 'Was'], a: 0, w: 'السؤال عن شخص في Dativ ← Wem.' },
      { s: '___ hast du deiner Schwester geschenkt? – Ein Parfüm.', o: ['Was', 'Wem', 'Wen'], a: 0, w: 'السؤال عن شيء ← Was.' },
      { s: 'Ich kaufe ___ morgen ein neues Handy.', o: ['mir', 'mich', 'ich'], a: 0, w: 'لنفسي + Akkusativ ← mir.' },
      { s: 'Putz ___ bitte die Zähne!', o: ['dir', 'dich', 'du'], a: 0, w: 'جزء من الجسم ← dir.' },
      { s: 'Darf ich ___ meinen Mann vorstellen?', o: ['Ihnen', 'Sie', 'Ihr'], a: 0, w: 'jemandem jemanden vorstellen ← Ihnen.' },
      { s: 'Jemand hat ___ das Fahrrad gestohlen.', o: ['mir', 'mich', 'meinen'], a: 0, w: 'jemandem etwas stehlen ← mir.' },
      { s: 'Ich verspreche ___, dass ich pünktlich komme.', o: ['dir', 'dich', 'du'], a: 0, w: 'jemandem etwas versprechen ← dir.' },
      { s: 'Die Firma teilt ___ den Termin mit.', o: ['den Kunden', 'die Kunden', 'der Kunden'], a: 0, w: 'Dativ Plural ← den Kunden.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Geschenke zum Zuckerfest', ar: 'هدايا عيد الفطر', niveau: 'A2', stimme: 'w',
      saetze: [
        'Bald ist das Zuckerfest, und ich kaufe **meiner Familie** **Geschenke**.',
        'Ich schenke **meinem Vater** **ein Hemd**, weil er gern elegant aussieht.',
        '**Meiner Mutter** kaufe ich **einen Schal** aus Baumwolle.',
        'Den Kindern meiner Schwester gebe ich **Geld**, das ist in Ägypten so üblich.',
        'Meine Oma wohnt in Kairo, deshalb schicke ich **ihr** **ein Paket**.',
        'Ich habe **es ihr** schon letzte Woche geschickt.',
        'Und **mir** selbst kaufe ich **ein neues Kleid** für das Fest.',
        'Am Ende wünschen wir **allen** **ein frohes Fest**!'
      ],
      fragen: [
        { s: 'Was schenkt die Frau ihrem Vater?', o: ['ein Hemd', 'einen Schal', 'Geld'], a: 0, w: 'Ich schenke meinem Vater ein Hemd.' },
        { s: 'Wem gibt sie Geld?', o: ['den Kindern ihrer Schwester', 'ihrer Oma', 'ihrer Mutter'], a: 0, w: 'Den Kindern meiner Schwester gebe ich Geld.' },
        { s: 'Warum schickt sie ihrer Oma ein Paket?', o: ['Die Oma wohnt in Kairo.', 'Die Oma hat Geburtstag.', 'Die Oma ist krank.'], a: 0, w: 'Meine Oma wohnt in Kairo.' },
        { s: 'Was kauft sie sich selbst?', o: ['ein Kleid', 'ein Hemd', 'einen Schal'], a: 0, w: 'mir selbst kaufe ich ein neues Kleid.' }
      ] },
    { id: 'h2', titel: 'Der erste Tag im Büro', ar: 'اليوم الأول في المكتب', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        'Heute war mein erster Arbeitstag in einer Firma in Hannover.',
        'Meine Chefin hat **mir** **das Team** vorgestellt.',
        'Ein Kollege hat **mir** **das Gebäude** gezeigt und **die Kaffeemaschine** erklärt.',
        'Dann hat **mir** die Sekretärin **einen Schlüssel** und **einen Laptop** gegeben.',
        'Ich habe **ihn** sofort angemacht, aber das Passwort hat nicht funktioniert.',
        'Der Techniker hat **mir** **ein neues Passwort** geschickt.',
        'In der Mittagspause hat **uns** die Chefin **eine Pizza** bestellt.',
        'Am Abend habe ich **meiner Frau** **alles** erzählt.'
      ],
      fragen: [
        { s: 'Wer hat dem Mann das Team vorgestellt?', o: ['seine Chefin', 'ein Kollege', 'die Sekretärin'], a: 0, w: 'Meine Chefin hat mir das Team vorgestellt.' },
        { s: 'Was hat ihm die Sekretärin gegeben?', o: ['einen Schlüssel und einen Laptop', 'ein Passwort', 'eine Pizza'], a: 0, w: 'einen Schlüssel und einen Laptop.' },
        { s: 'Was war das Problem?', o: ['Das Passwort hat nicht funktioniert.', 'Der Laptop war kaputt.', 'Der Schlüssel war falsch.'], a: 0, w: 'das Passwort hat nicht funktioniert.' },
        { s: 'Wem hat er am Abend alles erzählt?', o: ['seiner Frau', 'seiner Chefin', 'seinem Kollegen'], a: 0, w: 'Am Abend habe ich meiner Frau alles erzählt.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich gebe ___ Frau das Geld.', o: ['der', 'die', 'den'], a: 0, w: 'Dativ feminin ← der.' },
    { typ: 'mc', s: 'Er zeigt dem Kunden ___ Auto.', o: ['das', 'dem', 'den'], a: 0, w: 'Akkusativ neutral ← das.' },
    { typ: 'mc', s: 'Wir schenken ___ Lehrer ein Buch.', o: ['unserem', 'unseren', 'unser'], a: 0, w: 'Dativ maskulin ← unserem.' },
    { typ: 'mc', s: 'Sie schreibt ihren Freunden ___ Brief.', o: ['einen', 'einem', 'ein'], a: 0, w: 'Akkusativ maskulin ← einen.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Ich gebe ihm das Buch.', 'Ich gebe das Buch ihm.', 'Ich gebe ihn das Buch.'], a: 0, w: 'الضمير أولًا، وفي Dativ ← ihm.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Ich gebe es ihm.', 'Ich gebe ihm es.', 'Ich gebe es ihn.'], a: 0, w: 'ضميران: Akkusativ ثم Dativ.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Ich zeige meiner Mutter die Stadt.', 'Ich zeige die Stadt meiner Mutter.', 'Ich zeige meine Mutter die Stadt.'], a: 0, w: 'اسمان: Dativ ثم Akkusativ.' },
    { typ: 'mc', s: '___ gehört die Tasche?', o: ['Wem', 'Wen', 'Wer'], a: 0, w: 'gehören + Dativ ← Wem.' },
    { typ: 'mc', s: 'Ich bringe ___ einen Kaffee mit, Frau Weber.', o: ['Ihnen', 'Sie', 'Ihr'], a: 0, w: 'formell Dativ ← Ihnen.' },
    { typ: 'mc', s: 'Die Kinder waschen ___ die Hände.', o: ['sich', 'ihnen', 'ihr'], a: 0, w: 'انعكاسي ← sich.' },
    { typ: 'mc', s: 'Kannst du ___ das Wort erklären?', o: ['uns', 'wir', 'unser'], a: 0, w: 'wir ← uns.' },
    { typ: 'mc', s: 'Die Bank teilt ___ die neue PIN mit.', o: ['dem Kunden', 'den Kunde', 'der Kunde'], a: 0, w: 'Dativ ← dem Kunden.' },
    { typ: 'luecke', s: 'Ich schenke ___ Vater eine Uhr. (mein)', a: ['meinem'], w: 'Dativ maskulin.' },
    { typ: 'luecke', s: 'Sie gibt ___ Kind ein Eis. (das)', a: ['dem'], w: 'Dativ neutral.' },
    { typ: 'luecke', s: 'Er kauft ___ Tochter einen Rucksack. (sein)', a: ['seiner'], w: 'Dativ feminin.' },
    { typ: 'luecke', s: 'Wir zeigen ___ Gästen die Altstadt. (die, Plural)', a: ['den'], w: 'Dativ Plural.' },
    { typ: 'luecke', s: 'Mein Bruder hat Geburtstag. Ich schenke ___ ein Buch.', a: ['ihm'], w: 'der Bruder ← ihm.' },
    { typ: 'luecke', s: 'Der Brief ist fertig. Ich schicke ___ dir morgen.', a: ['ihn'], w: 'der Brief ← ihn.' },
    { typ: 'luecke', s: 'Ich habe Hunger. Ich mache ___ ein Brot.', a: ['mir'], w: 'لنفسي ← mir.' },
    { typ: 'luecke', s: '___ schenkst du die Blumen? – Meiner Frau.', a: ['Wem'], w: 'السؤال عن شخص ← Wem.' }
  ]
};
