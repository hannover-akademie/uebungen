/* Grammatiktrainer – Modul Verben mit Dativ (A2, Einheit 22)
   helfen, danken, antworten …; gefallen, schmecken, gehören, passen; Ausdrücke Mir ist kalt; B1-Verben */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['verben-dativ'] = {
  id: 'verben-dativ', titel: 'Verben mit Dativ', ar: 'أفعال تأخذ Dativ', niveau: 'A2–B1',
  intro: 'بعض الأفعال تأخذ مفعولًا واحدًا فقط، لكنه في حالة Dativ وليس Akkusativ. نسأل عنه بكلمة wem? مثل: Ich helfe dir. وفي أفعال مثل gefallen يكون الشيء هو الفاعل، والشخص في Dativ: Das Kleid gefällt mir.',
  tabVerben: ['📗', 'الأفعال'],
  tabPraep: ['💬', 'تعبيرات'],
  verbenTitel: 'Verben mit Dativ',
  verbenAr: 'أفعال تأخذ Dativ حسب المستوى',
  verbenText: 'في العمود الثالث صيغة Perfekt. انتبه: بعض الأفعال مع ist.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Ausdrücke mit Dativ',
  praepAr: 'تعبيرات يومية مع Dativ',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. الكلمات في Dativ بخط عريض. ثم أجب عن الأسئلة. يمكنك إخفاء النص لتتدرّب على الفهم بالسمع فقط.',

  erklaerung: [
    { titel: 'Verb + Dativ', ar: 'فعل + Dativ', svg: 'dativ-verben',
      text: 'هذه الأفعال تأخذ مفعولًا في Dativ، ونسأل عنه بكلمة wem? في الصف الأول: الشخص يفعل شيئًا لشخص آخر. وفي الصف الثاني: الشيء هو الفاعل.',
      bsp: [['Ich helfe [m:meinem Vater].', 'أساعد أبي.'],
            ['Wir danken [f:der Lehrerin].', 'نشكر المدرّسة.'],
            ['Antworte [p:den Kunden] bitte schnell.', 'أجب العملاء بسرعة من فضلك.']] },
    { titel: 'helfen, danken, antworten', ar: 'الشخص هو الفاعل', svg: '',
      text: 'في العربية نقول «أساعدك» و«أشكرك» بمفعول مباشر، لكن في الألمانية يأتي المفعول هنا في Dativ: mir، dir، ihm، ihr، uns، euch، ihnen، Ihnen.',
      bsp: [['Kannst du **mir** helfen?', 'هل تستطيع أن تساعدني؟'],
            ['Ich danke **Ihnen** für Ihre Hilfe.', 'أشكرك على مساعدتك.'],
            ['Wir gratulieren **dir** zum Geburtstag!', 'نهنّئك بعيد ميلادك!']] },
    { titel: 'gefallen, schmecken, passen', ar: 'الشيء هو الفاعل', svg: '',
      text: 'مع الأفعال gefallen، schmecken، passen، stehen، gehören يكون الشيء هو الفاعل، لذلك يتصرّف الفعل حسب الشيء. والشخص في Dativ، وغالبًا يأتي في البداية.',
      bsp: [['Das Kleid gefällt **mir**. / Die Schuhe gefallen **mir**.', 'يعجبني الفستان. / يعجبني الحذاء.'],
            ['Schmeckt **dir** die Suppe?', 'هل تعجبك الشوربة؟'],
            ['Die Hose passt **ihm** nicht.', 'البنطلون ليس على مقاسه.']] },
    { titel: 'Achtung: Akkusativ!', ar: 'انتبه: هذه الأفعال تأخذ Akkusativ', svg: '',
      text: 'بعض الأفعال تشبه helfen في المعنى، لكنها تأخذ Akkusativ: fragen، anrufen، besuchen، treffen، brauchen، kennen. قارن: Ich antworte dir، لكن Ich frage dich.',
      bsp: [['Ich frage **dich**. – Du antwortest **mir**.', 'أسألك. – أنت تجيبني.'],
            ['Ich rufe **dich** an. – Ich helfe **dir**.', 'أتصل بك. – أساعدك.'],
            ['Wir besuchen **unsere Oma**. – Wir danken **unserer Oma**.', 'نزور جدّتنا. – نشكر جدّتنا.']] },
    { titel: 'Mir ist kalt', ar: 'التعبير عن الشعور', svg: '',
      text: 'للتعبير عن الشعور بالبرد أو الحرّ أو التعب نستخدم Dativ مع ist. لا نقول Ich bin kalt، بل نقول Mir ist kalt.',
      bsp: [['**Mir** ist kalt. Mach bitte das Fenster zu.', 'أشعر بالبرد. أغلق النافذة من فضلك.'],
            ['**Ihm** ist schlecht.', 'هو يشعر بالغثيان.'],
            ['Ist **dir** langweilig?', 'هل تشعر بالملل؟']] },
    { titel: 'Es geht mir gut', ar: 'تعبيرات ثابتة', svg: '',
      text: 'تعبيرات كثيرة في الحياة اليومية تأخذ Dativ. والقائمة الكاملة في قسم «تعبيرات».',
      bsp: [['Wie geht es **Ihnen**? – Danke, es geht **mir** gut.', 'كيف حالك؟ – شكرًا، أنا بخير.'],
            ['Es tut **mir** leid.', 'أنا آسف.'],
            ['**Mir** tut der Kopf weh.', 'رأسي يؤلمني.']] },
    { titel: 'Endungen im Dativ', ar: 'النهايات في Dativ', svg: '',
      text: 'المذكر والمحايد: dem، einem، meinem. المؤنث: der، einer، meiner. الجمع: den، meinen، ويأخذ الاسم n إذا لم ينتهِ بـ n أو s.',
      bsp: [['Das Handy gehört [m:dem Lehrer].', 'الهاتف ملك المدرس.'],
            ['Ich helfe [f:einer Freundin].', 'أساعد صديقة.'],
            ['Der Film gefällt [p:den Kindern].', 'الفيلم يعجب الأطفال.']] },
    { titel: 'Mehr Verben (B1)', ar: 'أفعال أكثر في B1', svg: '',
      text: 'في B1 تتعلّم أفعالًا أخرى مع Dativ، مثل: vertrauen، zustimmen، widersprechen، gelingen، einfallen، begegnen. وبعضها يكوّن Perfekt مع ist.',
      bsp: [['Ich vertraue **meinem Arzt**.', 'أثق بطبيبي.'],
            ['Die Prüfung ist **mir** gut gelungen.', 'نجحت في الامتحان بشكل جيد.'],
            ['Gestern bin ich **meinem Lehrer** im Supermarkt begegnet.', 'أمس قابلت مدرسي صدفة في السوبرماركت.']] }
  ],

  tabellen: [
    { titel: 'Dativ: Artikel und Pronomen', ar: 'الأدوات والضمائر في Dativ',
      kopf: ['maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['[m:dem / einem / meinem]', '[f:der / einer / meiner]', '[n:dem / einem / meinem]', '[p:den / – / meinen] + n'], ['mir · dir · ihm', 'ihr', 'ihm', 'uns · euch · ihnen / Ihnen']] },
    { titel: 'Die Sache ist das Subjekt', ar: 'الشيء فاعل والشخص في Dativ',
      kopf: ['Verb', 'Beispiel', 'بالعربية'],
      zeilen: [['gefallen', 'Die Stadt gefällt mir.', 'تعجبني المدينة.'], ['schmecken', 'Die Falafel schmecken uns.', 'الفلافل تعجبنا.'], ['passen', 'Der Termin passt mir nicht.', 'الموعد لا يناسبني.'], ['stehen', 'Die Farbe steht dir gut.', 'اللون يليق بك.'],
               ['gehören', 'Das Buch gehört ihr.', 'الكتاب ملكها.'], ['fehlen', 'Meine Familie fehlt mir.', 'أشتاق إلى عائلتي.'], ['wehtun', 'Mir tut der Rücken weh.', 'ظهري يؤلمني.'], ['gelingen (B1)', 'Der Kuchen ist mir gelungen.', 'نجحت الكعكة معي.']] },
    { titel: 'Dativ oder Akkusativ?', ar: 'مقارنة مهمة',
      kopf: ['Dativ (wem?)', 'Akkusativ (wen?)'],
      zeilen: [['Ich helfe dir.', 'Ich frage dich.'], ['Ich antworte dir.', 'Ich rufe dich an.'], ['Ich danke dir.', 'Ich besuche dich.'], ['Ich gratuliere dir.', 'Ich treffe dich.'], ['Ich glaube dir.', 'Ich verstehe dich.'], ['Ich höre dir zu.', 'Ich höre dich.'], ['Ich folge dir.', 'Ich suche dich.'], ['Ich vertraue dir.', 'Ich liebe dich.']] },
    { titel: 'Perfekt mit sein', ar: 'أفعال Dativ مع ist في Perfekt',
      kopf: ['Verb', 'Perfekt', 'Beispiel'],
      zeilen: [['passieren', 'ist passiert', 'Was ist dir passiert?'], ['folgen', 'ist gefolgt', 'Der Hund ist mir gefolgt.'], ['begegnen', 'ist begegnet', 'Ich bin ihr begegnet.'], ['gelingen', 'ist gelungen', 'Es ist ihm gelungen.'], ['einfallen', 'ist eingefallen', 'Mir ist nichts eingefallen.'], ['auffallen', 'ist aufgefallen', 'Das ist mir aufgefallen.']] }
  ],

  // [Verb, Arabisch, Perfekt, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['helfen', 'يساعد', 'hat geholfen', 'Ich helfe **dir** gern.', 'أساعدك بكل سرور.'],
      ['danken', 'يشكر', 'hat gedankt', 'Ich danke **Ihnen**.', 'أشكرك.'],
      ['antworten', 'يجيب', 'hat geantwortet', 'Bitte antworten Sie **mir** bis Freitag.', 'من فضلك أجبني حتى يوم الجمعة.'],
      ['gefallen', 'يعجب', 'hat gefallen', 'Die Wohnung gefällt **uns** sehr.', 'الشقة تعجبنا جدًا.'],
      ['schmecken', 'يعجب (طعم)', 'hat geschmeckt', 'Das Essen schmeckt **mir**.', 'الطعام يعجبني.'],
      ['gehören', 'يكون ملكًا لـ', 'hat gehört', 'Wem gehört die Jacke? – **Mir**.', 'لِمَن الجاكيت؟ – لي.'],
      ['passen', 'يناسب', 'hat gepasst', 'Passt **Ihnen** der Termin am Montag?', 'هل يناسبك الموعد يوم الاثنين؟'],
      ['gratulieren', 'يهنّئ', 'hat gratuliert', 'Wir gratulieren **dir** zur Hochzeit!', 'نهنّئك بالزواج!'],
      ['gehen (es geht)', 'الحال', 'ist gegangen', 'Wie geht es **dir**?', 'كيف حالك؟'],
      ['wehtun', 'يؤلم', 'hat wehgetan', '**Mir** tun die Füße weh.', 'قدماي تؤلمانني.'],
      ['stehen', 'يليق بـ', 'hat gestanden', 'Das Kleid steht **dir** gut.', 'الفستان يليق بك.'],
      ['glauben', 'يصدّق', 'hat geglaubt', 'Ich glaube **dir**.', 'أصدّقك.']
    ],
    a2: [
      ['zuhören', 'يستمع إلى', 'hat zugehört', 'Hör **mir** bitte zu!', 'استمع إليّ من فضلك!'],
      ['fehlen', 'يفتقد / يشتاق', 'hat gefehlt', 'Meine Eltern fehlen **mir**.', 'أشتاق إلى والديّ.'],
      ['leidtun', 'يأسف', 'hat leidgetan', 'Das tut **mir** leid.', 'أنا آسف على ذلك.'],
      ['passieren', 'يحدث لـ', 'ist passiert', 'Was ist **dir** passiert?', 'ماذا حدث لك؟'],
      ['zustimmen', 'يوافق', 'hat zugestimmt', 'Da stimme ich **dir** zu.', 'أوافقك في ذلك.'],
      ['raten', 'ينصح', 'hat geraten', 'Der Arzt rät **mir** zu mehr Bewegung.', 'الطبيب ينصحني بالحركة أكثر.'],
      ['folgen', 'يتبع', 'ist gefolgt', 'Folgen Sie **mir**, bitte.', 'اتبعني من فضلك.'],
      ['zusehen / zuschauen', 'يتفرّج على', 'hat zugesehen', 'Ich schaue **den Kindern** beim Spielen zu.', 'أتفرّج على الأطفال وهم يلعبون.'],
      ['winken', 'يلوّح لـ', 'hat gewinkt', 'Sie winkt **ihrem Mann**.', 'هي تلوّح لزوجها.'],
      ['reichen', 'يكفي', 'hat gereicht', 'Das Geld reicht **uns** nicht.', 'المال لا يكفينا.'],
      ['vertrauen', 'يثق بـ', 'hat vertraut', 'Ich vertraue **meiner Schwester**.', 'أثق بأختي.'],
      ['schaden', 'يضرّ', 'hat geschadet', 'Rauchen schadet **der Gesundheit**.', 'التدخين يضرّ بالصحة.']
    ],
    b1: [
      ['gelingen', 'ينجح (شيء معه)', 'ist gelungen', 'Das Projekt ist **uns** gut gelungen.', 'نجح المشروع معنا بشكل جيد.'],
      ['einfallen', 'يخطر على البال', 'ist eingefallen', 'Sein Name fällt **mir** nicht ein.', 'لا يخطر اسمه على بالي.'],
      ['auffallen', 'يلفت النظر', 'ist aufgefallen', 'Ist **dir** etwas aufgefallen?', 'هل لاحظت شيئًا؟'],
      ['begegnen', 'يقابل صدفة', 'ist begegnet', 'Ich bin **ihm** im Bus begegnet.', 'قابلته صدفة في الباص.'],
      ['widersprechen', 'يعترض على', 'hat widersprochen', 'Ich muss **Ihnen** widersprechen.', 'يجب أن أعترض على كلامك.'],
      ['ähneln', 'يشبه', 'hat geähnelt', 'Sie ähnelt **ihrer Mutter**.', 'هي تشبه أمها.'],
      ['nützen', 'ينفع', 'hat genützt', 'Das Wörterbuch nützt **mir** sehr.', 'القاموس ينفعني كثيرًا.'],
      ['gehorchen', 'يطيع', 'hat gehorcht', 'Der Hund gehorcht **seinem Besitzer**.', 'الكلب يطيع صاحبه.'],
      ['drohen', 'يهدّد', 'hat gedroht', 'Der Vermieter droht **ihm** mit der Kündigung.', 'المؤجّر يهدّده بفسخ العقد.'],
      ['misstrauen', 'لا يثق بـ', 'hat misstraut', 'Sie misstraut **fremden Menschen**.', 'هي لا تثق بالغرباء.'],
      ['verzeihen', 'يسامح', 'hat verziehen', 'Kannst du **mir** verzeihen?', 'هل تستطيع أن تسامحني؟'],
      ['ausweichen', 'يتفادى', 'ist ausgewichen', 'Der Fahrer ist **dem Radfahrer** ausgewichen.', 'السائق تفادى راكب الدراجة.'],
      ['schmeicheln', 'يتملّق', 'hat geschmeichelt', 'Er schmeichelt **seiner Chefin**.', 'هو يتملّق مديرته.']
    ]
  },

  // [Ausdruck, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Mir ist kalt / warm / heiß.', 'أشعر بالبرد / بالدفء / بالحرّ', 'Mach die Heizung an, **mir** ist kalt.', 'شغّل التدفئة، أشعر بالبرد.', '', 'لا نقول: Ich bin kalt.'],
    ['Mir ist schlecht / schwindlig.', 'أشعر بالغثيان / بالدوخة', '**Mir** ist schwindlig, ich muss mich setzen.', 'أشعر بالدوخة، يجب أن أجلس.', '', ''],
    ['Mir ist langweilig.', 'أشعر بالملل', 'Im Wartezimmer war **mir** langweilig.', 'شعرت بالملل في غرفة الانتظار.', '', ''],
    ['Wie geht es dir / Ihnen?', 'كيف حالك؟', 'Wie geht es **Ihrer Frau**?', 'كيف حال زوجتك؟', '', ''],
    ['Es geht mir gut / schlecht.', 'أنا بخير / لست بخير', 'Heute geht es **mir** besser.', 'اليوم أنا أفضل.', '', ''],
    ['Es tut mir leid.', 'أنا آسف', 'Es tut **mir** leid, dass ich zu spät bin.', 'أنا آسف لأنني تأخّرت.', '', ''],
    ['Mir tut … weh.', 'يؤلمني …', '**Mir** tut der Zahn weh.', 'سنّي يؤلمني.', '', 'وفي الجمع: Mir tun die Augen weh.'],
    ['Das ist mir egal.', 'لا يهمّني', 'Ob wir Tee oder Kaffee trinken, das ist **mir** egal.', 'سواء شربنا شايًا أو قهوة، لا يهمّني.', '', ''],
    ['Das ist mir wichtig.', 'هذا مهمّ بالنسبة لي', 'Pünktlichkeit ist **mir** sehr wichtig.', 'الالتزام بالمواعيد مهمّ جدًا بالنسبة لي.', '', ''],
    ['Das macht mir Spaß.', 'هذا يمتعني', 'Deutsch lernen macht **mir** Spaß.', 'تعلّم الألمانية يمتعني.', '', ''],
    ['Das fällt mir schwer / leicht.', 'هذا صعب / سهل عليّ', 'Die Aussprache fällt **mir** schwer.', 'النطق صعب عليّ.', '', 'B1'],
    ['Das ist mir zu teuer / zu laut.', 'هذا غالٍ / مزعج جدًا بالنسبة لي', 'Die Wohnung ist **mir** zu teuer.', 'الشقة غالية جدًا بالنسبة لي.', '', ''],
    ['Es gefällt mir hier.', 'يعجبني المكان هنا', 'In Hannover gefällt es **mir** gut.', 'تعجبني الحياة في هانوفر.', '', ''],
    ['Das kommt mir bekannt vor.', 'يبدو لي مألوفًا', 'Ihr Gesicht kommt **mir** bekannt vor.', 'وجهك يبدو لي مألوفًا.', '', 'B1']
  ],
  praepHinweis: 'في كل هذه التعبيرات يأتي الشخص في Dativ: mir، dir، ihm، ihr، uns، euch، ihnen، Ihnen.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Das richtige Pronomen', ar: 'اختر الضمير الصحيح', niveau: 'A2', items: [
      { s: 'Kannst du ___ helfen? (ich)', o: ['mir', 'mich', 'ich'], a: 0, w: 'helfen + Dativ ← mir.' },
      { s: 'Ich danke ___ für die Einladung. (du)', o: ['dir', 'dich', 'du'], a: 0, w: 'danken + Dativ ← dir.' },
      { s: 'Gefällt ___ die Musik? (ihr)', o: ['euch', 'ihr', 'ihnen'], a: 0, w: 'ihr ← euch.' },
      { s: 'Das Auto gehört ___. (er)', o: ['ihm', 'ihn', 'er'], a: 0, w: 'gehören + Dativ ← ihm.' },
      { s: 'Schmeckt ___ der Kuchen, Frau Ali?', o: ['Ihnen', 'Sie', 'Ihr'], a: 0, w: 'formell ← Ihnen.' },
      { s: 'Wir gratulieren ___ zum Baby. (sie, Plural)', o: ['ihnen', 'sie', 'ihr'], a: 0, w: 'sie (Plural) ← ihnen.' },
      { s: 'Ich frage ___, wo der Bahnhof ist. (er)', o: ['ihn', 'ihm', 'er'], a: 0, w: 'fragen + Akkusativ ← ihn.' },
      { s: 'Die Jacke passt ___ nicht. (sie, Singular)', o: ['ihr', 'sie', 'ihnen'], a: 0, w: 'sie (Singular) ← ihr.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Artikel im Dativ', ar: 'أكمل الأداة في Dativ', niveau: 'A2', items: [
      { s: 'Ich helfe d___ Nachbarin.', a: ['er'], w: 'die Nachbarin ← der.' },
      { s: 'Das Fahrrad gehört mein___ Sohn.', a: ['em'], w: 'der Sohn ← meinem.' },
      { s: 'Wir danken d___ Ärzten.', a: ['en'], w: 'Plural ← den.' },
      { s: 'Der Film gefällt d___ Kind.', a: ['em'], w: 'das Kind ← dem.' },
      { s: 'Antworte dein___ Chefin heute noch!', a: ['er'], w: 'die Chefin ← deiner.' },
      { s: 'Die Suppe schmeckt unser___ Gästen.', a: ['en'], w: 'Plural ← unseren.' },
      { s: 'Wir gratulieren ein___ Kollegen zum Geburtstag.', a: ['em'], w: 'der Kollege ← einem Kollegen.' },
      { s: 'Ich vertraue mein___ Freunden.', a: ['en'], w: 'Plural ← meinen.' }
    ] },
    { id: 'u3', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'A2', items: [
      { w: ['Das', 'Kleid', 'gefällt', 'mir', 'sehr'], p: '.', alt: [['Mir', 'gefällt', 'das', 'Kleid', 'sehr']], ar: 'الفستان يعجبني جدًا.', g: 'الشيء فاعل، والشخص في Dativ.' },
      { w: ['Kannst', 'du', 'mir', 'bitte', 'helfen'], p: '?', alt: [], ar: 'هل تستطيع أن تساعدني من فضلك؟', g: 'المصدر في الآخر.' },
      { w: ['Mir', 'ist', 'heute', 'kalt'], p: '.', alt: [['Heute', 'ist', 'mir', 'kalt']], ar: 'أشعر اليوم بالبرد.', g: 'Mir ist kalt.' },
      { w: ['Wem', 'gehört', 'der', 'Schlüssel'], p: '?', alt: [], ar: 'لِمَن هذا المفتاح؟', g: 'Wem في البداية.' },
      { w: ['Wie', 'geht', 'es', 'Ihnen'], p: '?', alt: [], ar: 'كيف حالك؟', g: 'Es geht + Dativ.' },
      { w: ['Mir', 'tut', 'der', 'Kopf', 'weh'], p: '.', alt: [['Der', 'Kopf', 'tut', 'mir', 'weh']], ar: 'رأسي يؤلمني.', g: 'weh في الآخر.' }
    ] },
    { id: 'u4', typ: 'sortieren', titel: 'Dativ oder Akkusativ?', ar: 'صنّف الفعل المظلّل: يأخذ Dativ أم Akkusativ؟', niveau: 'A2',
      gruppen: ['+ Dativ (wem?)', '+ Akkusativ (wen?)'], items: [
      { s: 'Ich *helfe* …', a: 0, w: 'helfen + Dativ.' },
      { s: 'Ich *frage* …', a: 1, w: 'fragen + Akkusativ.' },
      { s: 'Ich *danke* …', a: 0, w: 'danken + Dativ.' },
      { s: 'Ich *rufe* … *an*.', a: 1, w: 'anrufen + Akkusativ.' },
      { s: 'Ich *antworte* …', a: 0, w: 'antworten + Dativ.' },
      { s: 'Ich *besuche* …', a: 1, w: 'besuchen + Akkusativ.' },
      { s: 'Ich *gratuliere* …', a: 0, w: 'gratulieren + Dativ.' },
      { s: 'Ich *treffe* …', a: 1, w: 'treffen + Akkusativ.' },
      { s: 'Ich *vertraue* …', a: 0, w: 'vertrauen + Dativ.' },
      { s: 'Ich *verstehe* …', a: 1, w: 'verstehen + Akkusativ.' }
    ] },
    { id: 'u5', typ: 'mc', titel: 'Ausdrücke', ar: 'اختر التعبير الصحيح', niveau: 'A2', items: [
      { s: 'Das Fenster ist offen. ___', o: ['Mir ist kalt.', 'Ich bin kalt.', 'Mich ist kalt.'], a: 0, w: 'Mir ist kalt.' },
      { s: 'Wie geht es dir? – Danke, ___.', o: ['es geht mir gut', 'ich gehe gut', 'es geht mich gut'], a: 0, w: 'Es geht mir gut.' },
      { s: 'Ich habe deinen Geburtstag vergessen. ___', o: ['Es tut mir leid.', 'Ich tue leid.', 'Es tut mich leid.'], a: 0, w: 'Es tut mir leid.' },
      { s: 'Ich war gestern beim Zahnarzt. ___ tut der Zahn immer noch weh.', o: ['Mir', 'Mich', 'Ich'], a: 0, w: 'Mir tut … weh.' },
      { s: 'Pizza oder Pasta? – ___', o: ['Das ist mir egal.', 'Ich bin egal.', 'Das ist mich egal.'], a: 0, w: 'Das ist mir egal.' },
      { s: 'Das Kino ist langweilig. ___ ist langweilig.', o: ['Mir', 'Ich', 'Mich'], a: 0, w: 'Mir ist langweilig.' },
      { s: 'Tanzen ___ viel Spaß.', o: ['macht mir', 'mache ich', 'macht mich'], a: 0, w: 'Das macht mir Spaß.' },
      { s: 'Meine Familie ist in Ägypten. Sie ___ sehr.', o: ['fehlt mir', 'fehle ich', 'fehlt mich'], a: 0, w: 'jemand fehlt mir.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A2', items: [
      { s: 'Kannst du mich bitte helfen?', f: 2, k: 'mir', w: 'helfen + Dativ.' },
      { s: 'Ich danke dich für das Geschenk.', f: 2, k: 'dir', w: 'danken + Dativ.' },
      { s: 'Die Jacke gefällt ich sehr gut.', f: 3, k: 'mir', w: 'gefallen + Dativ.' },
      { s: 'Gehört das Auto deinen Vater?', f: 3, k: 'deinem', w: 'gehören + Dativ ← deinem Vater.' },
      { s: 'Wir gratulieren dich zum Geburtstag.', f: 2, k: 'dir', w: 'gratulieren + Dativ.' },
      { s: 'Ich frage dir, wann der Kurs beginnt.', f: 2, k: 'dich', w: 'fragen + Akkusativ!' },
      { s: 'Das Essen schmeckt meine Tochter nicht.', f: 3, k: 'meiner', w: 'schmecken + Dativ ← meiner Tochter.' },
      { s: 'Mich ist heute sehr kalt.', f: 0, k: 'Mir', w: 'Mir ist kalt.' }
    ] },
    { id: 'u7', typ: 'luecke', titel: 'Personalpronomen im Dativ', ar: 'اكتب الضمير في Dativ', niveau: 'A2', items: [
      { s: 'Hallo Anna! Wie geht es ___?', a: ['dir'], w: 'du ← dir.' },
      { s: 'Herr Klein, das Paket gehört ___.', a: ['Ihnen'], w: 'Sie ← Ihnen.' },
      { s: 'Die Kinder sind müde. Ich helfe ___ bei den Hausaufgaben.', a: ['ihnen'], w: 'sie (Plural) ← ihnen.' },
      { s: 'Wir haben eine Frage. Können Sie ___ antworten?', a: ['uns'], w: 'wir ← uns.' },
      { s: 'Lena hat Geburtstag. Ich gratuliere ___.', a: ['ihr'], w: 'Lena ← ihr.' },
      { s: 'Mein Opa ist krank. Ich wünsche ___ gute Besserung.', a: ['ihm'], w: 'Opa ← ihm.' },
      { s: 'Ihr habt mir geholfen. Ich danke ___.', a: ['euch'], w: 'ihr ← euch.' },
      { s: 'Ich habe Kopfschmerzen. ___ tut der Kopf weh.', a: ['Mir'], w: 'ich ← Mir.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Mehr Verben (B1)', ar: 'أفعال B1', niveau: 'B1', items: [
      { s: 'Sein Name fällt ___ nicht ein.', o: ['mir', 'mich', 'ich'], a: 0, w: 'einfallen + Dativ.' },
      { s: 'Gestern ___ ich meiner alten Lehrerin begegnet.', o: ['bin', 'habe', 'hatte'], a: 0, w: 'begegnen ← ist begegnet.' },
      { s: 'Die Prüfung ist ___ gut gelungen.', o: ['ihm', 'ihn', 'er'], a: 0, w: 'gelingen + Dativ.' },
      { s: 'Da muss ich ___ widersprechen.', o: ['Ihnen', 'Sie', 'Ihr'], a: 0, w: 'widersprechen + Dativ.' },
      { s: 'Der Sohn ähnelt ___ Vater sehr.', o: ['seinem', 'seinen', 'sein'], a: 0, w: 'ähneln + Dativ.' },
      { s: 'Was ist ___ passiert?', o: ['dir', 'dich', 'du'], a: 0, w: 'passieren + Dativ.' },
      { s: 'Rauchen schadet ___ Gesundheit.', o: ['der', 'die', 'dem'], a: 0, w: 'schaden + Dativ ← der Gesundheit.' },
      { s: 'Ich stimme ___ völlig zu.', o: ['dir', 'dich', 'du'], a: 0, w: 'zustimmen + Dativ.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Im Kleidergeschäft', ar: 'في محل الملابس', niveau: 'A2', stimme: 'w',
      saetze: [
        'Am Samstag war ich mit meiner Schwester im Kleidergeschäft.',
        'Eine Verkäuferin hat **uns** sofort geholfen.',
        'Ein blaues Kleid hat **mir** sehr gut gefallen.',
        'Leider hat es **mir** nicht gepasst, es war zu klein.',
        'Die Verkäuferin hat gesagt: Die rote Farbe steht **Ihnen** auch gut!',
        'Das rote Kleid war perfekt, aber es war **mir** zu teuer.',
        'Meine Schwester hat **mir** dann zum Geburtstag gratuliert und das Kleid bezahlt.',
        'Ich habe **ihr** natürlich herzlich gedankt.'
      ],
      fragen: [
        { s: 'Warum hat die Frau das blaue Kleid nicht gekauft?', o: ['Es war zu klein.', 'Es war zu teuer.', 'Die Farbe war hässlich.'], a: 0, w: 'Leider hat es mir nicht gepasst, es war zu klein.' },
        { s: 'Was war das Problem mit dem roten Kleid?', o: ['Es war zu teuer.', 'Es war zu groß.', 'Es war blau.'], a: 0, w: 'es war mir zu teuer.' },
        { s: 'Wer hat das Kleid bezahlt?', o: ['die Schwester', 'die Verkäuferin', 'die Frau selbst'], a: 0, w: 'Meine Schwester hat … das Kleid bezahlt.' },
        { s: 'Warum hat die Schwester das Kleid bezahlt?', o: ['Die Frau hatte Geburtstag.', 'Es war billig.', 'Die Verkäuferin hat es gesagt.'], a: 0, w: 'zum Geburtstag gratuliert.' }
      ] },
    { id: 'h2', titel: 'Mein neuer Nachbar', ar: 'جاري الجديد', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        'Seit einem Monat wohne ich in Linden, und es gefällt **mir** hier sehr gut.',
        'Am Anfang hat **mir** meine Familie in Ägypten sehr gefehlt.',
        'Dann bin ich **meinem Nachbarn** Herrn Becker im Treppenhaus begegnet.',
        'Er hat **mir** beim Umzug geholfen und **mir** die ganze Stadt gezeigt.',
        'Einmal war **mir** sehr schlecht, und er hat **mir** Tee und Medikamente gebracht.',
        'Ich vertraue **ihm**, deshalb hat er auch einen Schlüssel von meiner Wohnung.',
        'Letzte Woche habe ich **ihm** zum Dank Koschari gekocht.',
        'Das Essen hat **ihm** so gut geschmeckt, dass er das Rezept haben wollte.'
      ],
      fragen: [
        { s: 'Wie gefällt es dem Mann in Linden?', o: ['sehr gut', 'nicht so gut', 'gar nicht'], a: 0, w: 'es gefällt mir hier sehr gut.' },
        { s: 'Wo hat er Herrn Becker getroffen?', o: ['im Treppenhaus', 'im Supermarkt', 'im Deutschkurs'], a: 0, w: 'im Treppenhaus begegnet.' },
        { s: 'Warum hat Herr Becker einen Schlüssel?', o: ['Der Mann vertraut ihm.', 'Er ist der Vermieter.', 'Er wohnt in derselben Wohnung.'], a: 0, w: 'Ich vertraue ihm, deshalb …' },
        { s: 'Was hat der Mann für Herrn Becker gekocht?', o: ['Koschari', 'Tee', 'Suppe'], a: 0, w: 'habe ich ihm zum Dank Koschari gekocht.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich helfe ___ Mutter in der Küche.', o: ['meiner', 'meine', 'meinen'], a: 0, w: 'helfen + Dativ.' },
    { typ: 'mc', s: 'Das Buch gehört ___ Lehrer.', o: ['dem', 'den', 'der'], a: 0, w: 'gehören + Dativ.' },
    { typ: 'mc', s: 'Die Schuhe gefallen ___ nicht.', o: ['mir', 'mich', 'ich'], a: 0, w: 'gefallen + Dativ.' },
    { typ: 'mc', s: 'Die Schuhe ___ mir.', o: ['gefallen', 'gefällt', 'gefalle'], a: 0, w: 'الفاعل die Schuhe (جمع) ← gefallen.' },
    { typ: 'mc', s: 'Ich rufe ___ morgen an.', o: ['dich', 'dir', 'du'], a: 0, w: 'anrufen + Akkusativ.' },
    { typ: 'mc', s: 'Bitte antworten Sie ___ schnell.', o: ['mir', 'mich', 'ich'], a: 0, w: 'antworten + Dativ.' },
    { typ: 'mc', s: '___ ist warm. Ich mache das Fenster auf.', o: ['Mir', 'Ich', 'Mich'], a: 0, w: 'Mir ist warm.' },
    { typ: 'mc', s: 'Wie geht es ___ Eltern?', o: ['deinen', 'deine', 'deiner'], a: 0, w: 'Dativ Plural ← deinen.' },
    { typ: 'mc', s: 'Was ___ dir passiert?', o: ['ist', 'hat', 'wird'], a: 0, w: 'passieren ← ist passiert.' },
    { typ: 'mc', s: 'Wir danken ___ für Ihre Hilfe.', o: ['Ihnen', 'Sie', 'Ihr'], a: 0, w: 'danken + Dativ ← Ihnen.' },
    { typ: 'mc', s: 'Ich besuche ___ am Wochenende.', o: ['meine Oma', 'meiner Oma', 'meinen Oma'], a: 0, w: 'besuchen + Akkusativ.' },
    { typ: 'mc', s: 'Mir ___ die Augen weh.', o: ['tun', 'tut', 'tue'], a: 0, w: 'الفاعل die Augen (جمع) ← tun.' },
    { typ: 'luecke', s: 'Der Termin passt ___ nicht. (ich)', a: ['mir'], w: 'ich ← mir.' },
    { typ: 'luecke', s: 'Kannst du ___ helfen? (wir)', a: ['uns'], w: 'wir ← uns.' },
    { typ: 'luecke', s: 'Schmeckt ___ das Essen, Kinder? (ihr)', a: ['euch'], w: 'ihr ← euch.' },
    { typ: 'luecke', s: 'Ich gratuliere ___ Kollegin zur Prüfung. (meine)', a: ['meiner'], w: 'Dativ feminin.' },
    { typ: 'luecke', s: 'Die Tasche gehört ___ Kind. (das)', a: ['dem'], w: 'Dativ neutral.' },
    { typ: 'luecke', s: 'Es tut ___ leid. (ich)', a: ['mir'], w: 'Es tut mir leid.' },
    { typ: 'luecke', s: 'Mein Bruder ist in Kairo. Er fehlt ___ sehr. (ich)', a: ['mir'], w: 'fehlen + Dativ.' },
    { typ: 'luecke', s: '___ gehört das Handy? – Mir.', a: ['Wem'], w: 'السؤال عن Dativ ← Wem.' }
  ]
};
