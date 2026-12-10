/* Grammatiktrainer – Modul Präpositionaladverbien und -pronomen (B1, Einheit 54)
   da(r)- / wo(r)- für Sachen, Präposition + Pronomen für Personen, da(r)- + Nebensatz / Infinitiv (B1/B2) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['praepositionaladverbien'] = {
  id: 'praepositionaladverbien', titel: 'Präpositionaladverbien und -pronomen', ar: 'darauf / worauf …', niveau: 'B1',
  intro: 'عندما لا نريد أن نكرّر اسم شيء بعد فعل مع حرف جرّ، نستخدم da مع حرف الجرّ، مثل darauf أو damit. وعندما نسأل عن شيء نستخدم wo مع حرف الجرّ، مثل worauf. أما مع الأشخاص فنستخدم حرف الجرّ مع الضمير، مثل auf ihn أو auf wen.',
  tabVerben: ['🔁', 'أمثلة مع الأفعال'],
  tabPraep: ['🧩', 'كل الأشكال'],
  verbenTitel: 'Verben mit da(r)- und wo(r)-',
  verbenAr: 'أفعال مع حرف جرّ وأشكالها مع da و wo',
  verbenText: 'في العمود الثالث السؤال عن الشيء ثم الجواب بـ da.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Alle Formen mit da(r)- und wo(r)-',
  praepAr: 'كل حروف الجرّ مع da و wo',
  praepSvg: '',
  hoerenInfo: 'استمع إلى الحوار، وانتبه إلى الكلمات المكتوبة بخط عريض مثل darauf و worüber. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Sachen: da(r) + Präposition', ar: 'للأشياء: da مع حرف الجرّ', svg: 'pr-adv',
      text: 'إذا كان الكلام عن شيء أو فكرة، لا نكرّر الاسم. نستخدم da مع حرف الجرّ. إذا بدأ حرف الجرّ بحرف علّة نضيف r، مثل darauf و darüber.',
      bsp: [['Wartest du auf den Bus? – Ja, ich warte **darauf**.', 'هل تنتظر الباص؟ – نعم، أنتظره.'],
            ['Interessierst du dich für Fußball? – Ja, ich interessiere mich **dafür**.', 'هل تهتمّ بكرة القدم؟ – نعم، أهتمّ بها.'],
            ['Sprecht ihr über die Prüfung? – Ja, wir sprechen **darüber**.', 'هل تتحدّثون عن الامتحان؟ – نعم، نتحدّث عنه.']] },
    { titel: 'Personen: Präposition + Pronomen', ar: 'للأشخاص: حرف الجرّ مع الضمير', svg: '',
      text: 'مع الأشخاص لا نستخدم da. نستخدم حرف الجرّ مع الضمير الشخصي في الحالة الصحيحة، مثل auf ihn، mit ihr، an sie.',
      bsp: [['Wartest du auf deinen Bruder? – Ja, ich warte **auf ihn**.', 'هل تنتظر أخاك؟ – نعم، أنتظره.'],
            ['Sprichst du oft mit deiner Mutter? – Ja, ich spreche oft **mit ihr**.', 'هل تتكلّم كثيرًا مع أمك؟ – نعم، أتكلّم معها كثيرًا.'],
            ['Denkst du an deine Freunde? – Ja, ich denke **an sie**.', 'هل تفكّر في أصدقائك؟ – نعم، أفكّر فيهم.']] },
    { titel: 'Fragen nach Sachen: wo(r) + Präposition', ar: 'السؤال عن شيء', svg: '',
      text: 'عندما نسأل عن شيء نستخدم wo مع حرف الجرّ. وإذا بدأ حرف الجرّ بحرف علّة نضيف r أيضًا، مثل worauf و woran و worüber.',
      bsp: [['**Worauf** wartest du? – Auf das Paket.', 'ماذا تنتظر؟ – الطرد.'],
            ['**Womit** fährst du zur Arbeit? – Mit der U-Bahn.', 'بماذا تذهب إلى العمل؟ – بالمترو.'],
            ['**Woran** denkst du? – An den Urlaub.', 'في ماذا تفكّر؟ – في الإجازة.']] },
    { titel: 'Fragen nach Personen', ar: 'السؤال عن شخص', svg: '',
      text: 'عندما نسأل عن شخص نستخدم حرف الجرّ مع wen في Akkusativ أو مع wem في Dativ.',
      bsp: [['**Auf wen** wartest du? – Auf Ali.', 'من تنتظر؟ – عليًّا.'],
            ['**Mit wem** fährst du? – Mit meiner Kollegin.', 'مع من تسافر؟ – مع زميلتي.'],
            ['**Von wem** ist das Geschenk? – Von meinem Onkel.', 'ممّن الهدية؟ – من عمّي.']] },
    { titel: 'da(r)- + Nebensatz', ar: 'da مع جملة فرعية', svg: '',
      text: 'يمكن أن تشير الكلمة darauf أو darüber إلى جملة كاملة تأتي بعدها مع dass أو ob أو أداة استفهام. في الكلام اليومي نحذف da أحيانًا.',
      bsp: [['Ich freue mich **darauf**, dass du kommst.', 'أنا متشوّق لمجيئك.'],
            ['Wir sprechen **darüber**, wann wir fahren.', 'نتحدّث عن موعد سفرنا.'],
            ['Es hängt **davon** ab, ob es regnet.', 'هذا يتوقّف على ما إذا كانت ستمطر.']] },
    { titel: 'da(r)- + Infinitiv mit zu', ar: 'da مع المصدر وzu', svg: '',
      text: 'إذا كان الفاعل في الجملتين واحدًا، نستخدم المصدر مع zu بعد da مع حرف الجرّ.',
      bsp: [['Ich freue mich **darauf**, dich **zu sehen**.', 'أتطلّع إلى رؤيتك.'],
            ['Er hat **damit** aufgehört, **zu rauchen**.', 'توقّف عن التدخين.'],
            ['Denk bitte **daran**, das Licht aus**zu**machen.', 'تذكّر من فضلك أن تطفئ النور.']] },
    { titel: 'Am Satzanfang', ar: 'في أول الجملة', svg: '',
      text: 'يمكن أن تأتي darauf أو damit في أول الجملة للتأكيد. عندها يأتي الفعل بعدها مباشرة.',
      bsp: [['**Darauf** habe ich lange gewartet!', 'هذا ما انتظرته طويلًا!'],
            ['**Dafür** interessiere ich mich nicht.', 'هذا لا يهمّني.'],
            ['**Daran** kann ich mich nicht erinnern.', 'لا أتذكّر ذلك.']] }
  ],

  tabellen: [
    { titel: 'Sache oder Person?', ar: 'شيء أم شخص؟',
      kopf: ['', 'Sache', 'Person'],
      zeilen: [['Frage', '**Worauf** wartest du?', '**Auf wen** wartest du?'], ['Antwort', 'Ich warte **darauf**.', 'Ich warte **auf ihn**.'], ['Frage', '**Womit** spielst du?', '**Mit wem** spielst du?'], ['Antwort', 'Ich spiele **damit**.', 'Ich spiele **mit ihr**.']] },
    { titel: 'Wann kommt das r?', ar: 'متى نضيف r؟',
      kopf: ['Präposition', 'da-', 'wo-'],
      zeilen: [['Konsonant: mit, für, bei, von, zu, nach, vor, durch, gegen', '**da**mit, **da**für', '**wo**mit, **wo**für'], ['Vokal: an, auf, aus, in, über, um, unter', '**dar**an, **dar**auf', '**wor**an, **wor**auf']],
      hinweis: 'ohne, seit, außer, wegen: لا يوجد معها شكل da.' },
    { titel: 'Personalpronomen nach Präposition', ar: 'الضمائر بعد حرف الجرّ',
      kopf: ['Person', 'Akkusativ (auf, für, an …)', 'Dativ (mit, von, zu …)'],
      zeilen: [['ich', 'auf **mich**', 'mit **mir**'], ['du', 'auf **dich**', 'mit **dir**'], ['er', 'auf **ihn**', 'mit **ihm**'], ['sie', 'auf **sie**', 'mit **ihr**'], ['es', 'auf **es**', 'mit **ihm**'], ['wir', 'auf **uns**', 'mit **uns**'], ['ihr', 'auf **euch**', 'mit **euch**'], ['sie / Sie', 'auf **sie** / **Sie**', 'mit **ihnen** / **Ihnen**']] }
  ],

  // [Verb + Präposition, Arabisch, Frage → Antwort, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['warten auf', 'ينتظر', 'worauf? → darauf', 'Ich warte schon lange **darauf**.', 'أنتظره منذ وقت طويل.'],
      ['sprechen über', 'يتكلّم عن', 'worüber? → darüber', '**Worüber** sprecht ihr?', 'عن ماذا تتكلّمون؟'],
      ['sprechen mit', 'يتكلّم مع', 'mit wem? → mit ihm', 'Ich spreche morgen **mit ihm**.', 'سأتكلّم معه غدًا.'],
      ['fragen nach', 'يسأل عن', 'wonach? → danach', 'Frag ihn doch **danach**!', 'اسأله عن ذلك!'],
      ['spielen mit', 'يلعب بـ', 'womit? → damit', 'Das Kind spielt gern **damit**.', 'الطفل يحبّ اللعب به.'],
      ['helfen bei', 'يساعد في', 'wobei? → dabei', 'Kannst du mir **dabei** helfen?', 'هل يمكنك أن تساعدني في ذلك؟']
    ],
    a2: [
      ['denken an', 'يفكّر في', 'woran? → daran', 'Ich denke oft **daran**.', 'أفكّر في ذلك كثيرًا.'],
      ['sich freuen auf', 'يتطلّع إلى', 'worauf? → darauf', 'Ich freue mich sehr **darauf**.', 'أنا متشوّق جدًّا لذلك.'],
      ['sich freuen über', 'يفرح بـ', 'worüber? → darüber', 'Sie hat sich **darüber** gefreut.', 'فرحت بذلك.'],
      ['sich interessieren für', 'يهتمّ بـ', 'wofür? → dafür', '**Wofür** interessierst du dich?', 'بماذا تهتمّ؟'],
      ['sich ärgern über', 'يغضب من', 'worüber? → darüber', 'Ich ärgere mich **darüber**.', 'أغضب من ذلك.'],
      ['sich kümmern um', 'يهتمّ بـ', 'worum? → darum', 'Ich kümmere mich **darum**.', 'سأهتمّ بذلك.'],
      ['teilnehmen an', 'يشارك في', 'woran? → daran', 'Nimmst du **daran** teil?', 'هل ستشارك فيه؟'],
      ['Angst haben vor', 'يخاف من', 'wovor? → davor', '**Wovor** hast du Angst?', 'ممّ تخاف؟'],
      ['sich erinnern an', 'يتذكّر', 'woran? → daran', 'Ich erinnere mich gut **daran**.', 'أتذكّر ذلك جيدًا.'],
      ['erzählen von', 'يحكي عن', 'wovon? → davon', 'Erzähl mir **davon**!', 'احكِ لي عن ذلك!'],
      ['träumen von', 'يحلم بـ', 'wovon? → davon', 'Er träumt schon lange **davon**.', 'يحلم بذلك منذ زمن.'],
      ['sich beschweren über', 'يشتكي من', 'worüber? → darüber', '**Worüber** beschwert er sich?', 'ممّ يشتكي؟'],
      ['aufhören mit', 'يتوقّف عن', 'womit? → damit', 'Hör bitte **damit** auf!', 'توقّف عن ذلك من فضلك!'],
      ['sich gewöhnen an', 'يعتاد على', 'woran? → daran', 'Ich habe mich **daran** gewöhnt.', 'اعتدت على ذلك.']
    ],
    b1: [
      ['sich vorbereiten auf', 'يستعدّ لـ', 'worauf? → darauf', 'Ich bereite mich gut **darauf** vor.', 'أستعدّ لذلك جيدًا.'],
      ['sich beschäftigen mit', 'ينشغل بـ', 'womit? → damit', '**Womit** beschäftigst du dich gerade?', 'بماذا تنشغل الآن؟'],
      ['sich verlassen auf', 'يعتمد على', 'worauf? → darauf', 'Du kannst dich **darauf** verlassen.', 'يمكنك أن تعتمد على ذلك.'],
      ['abhängen von', 'يتوقّف على', 'wovon? → davon', 'Es hängt **davon** ab, wie viel Zeit ich habe.', 'هذا يتوقّف على الوقت الذي لديّ.'],
      ['sich entscheiden für', 'يختار', 'wofür? → dafür', '**Wofür** hast du dich entschieden?', 'ماذا اخترت؟'],
      ['sich informieren über', 'يستعلم عن', 'worüber? → darüber', 'Ich informiere mich im Internet **darüber**.', 'أستعلم عن ذلك على الإنترنت.'],
      ['achten auf', 'ينتبه إلى', 'worauf? → darauf', 'Bitte achte **darauf**, dass die Tür zu ist.', 'من فضلك انتبه أن يكون الباب مغلقًا.'],
      ['sich konzentrieren auf', 'يركّز على', 'worauf? → darauf', 'Ich muss mich **darauf** konzentrieren.', 'يجب أن أركّز على ذلك.'],
      ['zweifeln an', 'يشكّ في', 'woran? → daran', 'Ich zweifle nicht **daran**.', 'لا أشكّ في ذلك.'],
      ['sich bedanken für', 'يشكر على', 'wofür? → dafür', 'Ich möchte mich **dafür** bedanken.', 'أودّ أن أشكرك على ذلك.'],
      ['hoffen auf', 'يأمل في', 'worauf? → darauf', 'Wir hoffen **darauf**, dass alles gut geht.', 'نأمل أن يسير كل شيء على ما يرام.'],
      ['überzeugen von', 'يقنع بـ', 'wovon? → davon', 'Er hat mich **davon** überzeugt.', 'أقنعني بذلك.'],
      ['handeln von', 'يدور حول', 'wovon? → davon', '**Wovon** handelt der Film?', 'عمّ يدور الفيلم؟'],
      ['sich einsetzen für (B2)', 'يدافع عن', 'wofür? → dafür', 'Sie setzt sich **dafür** ein.', 'هي تدافع عن ذلك.'],
      ['bestehen aus (B2)', 'يتكوّن من', 'woraus? → daraus', '**Woraus** besteht das?', 'ممّ يتكوّن هذا؟']
    ]
  },

  // [Form, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['dafür / wofür', 'لهذا / لماذا', 'Ich interessiere mich **dafür**.', 'أهتمّ بذلك.', '', 'für + A'],
    ['damit / womit', 'به / بماذا', '**Womit** schreibst du?', 'بماذا تكتب؟', '', 'mit + D'],
    ['dabei / wobei', 'في ذلك / في ماذا', 'Ich helfe dir **dabei**.', 'أساعدك في ذلك.', '', 'bei + D'],
    ['davon / wovon', 'عنه / عمّ', '**Wovon** träumst du?', 'بماذا تحلم؟', '', 'von + D'],
    ['dazu / wozu', 'لذلك / لماذا', '**Wozu** brauchst du das?', 'لماذا تحتاج هذا؟', '', 'zu + D'],
    ['danach / wonach', 'بعد ذلك / عمّ', '**Wonach** suchst du?', 'عن ماذا تبحث؟', '', 'nach + D'],
    ['davor / wovor', 'منه / ممّ', '**Wovor** hast du Angst?', 'ممّ تخاف؟', '', 'vor + D'],
    ['dagegen / wogegen', 'ضده / ضد ماذا', 'Ich habe nichts **dagegen**.', 'ليس عندي مانع.', '', 'gegen + A'],
    ['dadurch / wodurch', 'بذلك / بماذا', '**Dadurch** habe ich viel gelernt.', 'تعلّمت كثيرًا بذلك.', '', 'durch + A'],
    ['daran / woran', 'فيه / في ماذا', '**Woran** denkst du?', 'في ماذا تفكّر؟', '', 'an'],
    ['darauf / worauf', 'عليه / على ماذا', 'Ich freue mich **darauf**.', 'أنا متشوّق لذلك.', '', 'auf'],
    ['daraus / woraus', 'منه / ممّ', '**Woraus** ist der Tisch?', 'ممّ صُنعت الطاولة؟', '', 'aus + D'],
    ['darin / worin', 'فيه / في ماذا', '**Worin** liegt das Problem?', 'أين تكمن المشكلة؟', '', 'in'],
    ['darüber / worüber', 'عنه / عن ماذا', 'Wir sprechen **darüber**.', 'نتكلّم عن ذلك.', '', 'über'],
    ['darum / worum', 'بذلك / عن ماذا', '**Worum** geht es?', 'عن ماذا يدور الأمر؟', '', 'um + A'],
    ['darunter / worunter (B2)', 'منه / من ماذا', '**Worunter** leidet er?', 'ممّ يعاني؟', '', 'unter']
  ],
  praepHinweis: 'r تأتي فقط قبل حرف علّة، مثل darauf، لكن damit بدون r.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Wähle die richtige Form', ar: 'اختر الكلمة الصحيحة', niveau: 'B1', items: [
      { s: 'Wartest du auf das Taxi? – Ja, ich warte ___.', o: ['darauf', 'dafür', 'auf es'], a: 0, w: 'Sache + auf ← darauf.' },
      { s: 'Interessierst du dich für Politik? – Nein, ich interessiere mich nicht ___.', o: ['dafür', 'darauf', 'für sie'], a: 0, w: 'Sache + für ← dafür.' },
      { s: 'Sprecht ihr über den Film? – Ja, wir sprechen ___.', o: ['darüber', 'davon', 'über ihn'], a: 0, w: 'Sache + über ← darüber.' },
      { s: 'Spielst du mit dem Ball? – Ja, ich spiele ___.', o: ['damit', 'dabei', 'mit ihm'], a: 0, w: 'Sache + mit ← damit.' },
      { s: 'Denkst du an die Hausaufgaben? – Ja, ich denke ___.', o: ['daran', 'darauf', 'an sie'], a: 0, w: 'Sache + an ← daran.' },
      { s: 'Hast du Angst vor der Prüfung? – Nein, ich habe keine Angst ___.', o: ['davor', 'davon', 'vor ihr'], a: 0, w: 'Sache + vor ← davor.' },
      { s: 'Erzählst du mir von deiner Reise? – Ja, ich erzähle dir ___.', o: ['davon', 'darüber', 'von ihr'], a: 0, w: 'erzählen von ← davon.' },
      { s: 'Kümmerst du dich um die Tickets? – Ja, ich kümmere mich ___.', o: ['darum', 'dafür', 'um sie'], a: 0, w: 'Sache + um ← darum.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Sache oder Person?', ar: 'شيء أم شخص؟', niveau: 'B1', items: [
      { s: 'Wartest du auf deine Schwester? – Ja, ich warte ___.', o: ['auf sie', 'darauf', 'auf ihr'], a: 0, w: 'Person ← auf + Pronomen (A).' },
      { s: 'Sprichst du mit deinem Chef? – Ja, ich spreche morgen ___.', o: ['mit ihm', 'damit', 'mit ihn'], a: 0, w: 'Person ← mit + Dativ.' },
      { s: 'Ärgerst du dich über den Lärm? – Ja, ich ärgere mich ___.', o: ['darüber', 'über ihn', 'darauf'], a: 0, w: 'Sache ← darüber.' },
      { s: 'Denkst du oft an deine Eltern? – Ja, ich denke oft ___.', o: ['an sie', 'daran', 'an ihnen'], a: 0, w: 'Person ← an + Pronomen (A).' },
      { s: 'Freust du dich auf das Fest? – Ja, ich freue mich ___.', o: ['darauf', 'auf es', 'dafür'], a: 0, w: 'Sache ← darauf.' },
      { s: 'Telefonierst du oft mit deinen Freunden? – Ja, ich telefoniere oft ___.', o: ['mit ihnen', 'damit', 'mit sie'], a: 0, w: 'Person Plural + D ← ihnen.' },
      { s: 'Kümmerst du dich um deinen Opa? – Ja, ich kümmere mich ___.', o: ['um ihn', 'darum', 'um ihm'], a: 0, w: 'Person + A ← um ihn.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'Frag richtig', ar: 'اختر السؤال المناسب', niveau: 'B1', items: [
      { s: '___ wartest du? – Auf den Zug.', o: ['Worauf', 'Auf wen', 'Wofür'], a: 0, w: 'Sache ← worauf.' },
      { s: '___ wartest du? – Auf meine Kollegin.', o: ['Auf wen', 'Worauf', 'Auf wem'], a: 0, w: 'Person (A) ← auf wen.' },
      { s: '___ denkst du? – An das Wochenende.', o: ['Woran', 'An wen', 'Worauf'], a: 0, w: 'Sache ← woran.' },
      { s: '___ fährst du? – Mit dem Fahrrad.', o: ['Womit', 'Mit wem', 'Wofür'], a: 0, w: 'Sache ← womit.' },
      { s: '___ fährst du? – Mit meinem Vater.', o: ['Mit wem', 'Womit', 'Mit wen'], a: 0, w: 'Person (D) ← mit wem.' },
      { s: '___ handelt das Buch? – Von einer Reise.', o: ['Wovon', 'Von wem', 'Woraus'], a: 0, w: 'Sache ← wovon.' },
      { s: '___ geht es in dem Text? – Um Umweltschutz.', o: ['Worum', 'Um wen', 'Wofür'], a: 0, w: 'es geht um ← worum.' }
    ] },
    { id: 'u4', typ: 'luecke', titel: 'Schreib da(r)- + Präposition', ar: 'اكتب الكلمة مع da', niveau: 'B1', items: [
      { s: 'Ich freue mich auf den Urlaub. Ich freue mich sehr ___.', a: ['darauf'], w: 'auf ← darauf.' },
      { s: 'Er beschwert sich über das Essen. Er beschwert sich ___.', a: ['darüber'], w: 'über ← darüber.' },
      { s: 'Wir fangen mit der Übung an. Wir fangen ___ an.', a: ['damit'], w: 'mit ← damit.' },
      { s: 'Sie träumt von einem Haus am Meer. Sie träumt ___.', a: ['davon'], w: 'von ← davon.' },
      { s: 'Ich erinnere mich an den Tag. Ich erinnere mich ___.', a: ['daran'], w: 'an ← daran.' },
      { s: 'Ich habe nichts gegen den Plan. Ich habe nichts ___.', a: ['dagegen'], w: 'gegen ← dagegen.' },
      { s: 'Er fragt nach dem Preis. Er fragt ___.', a: ['danach'], w: 'nach ← danach.' },
      { s: 'Sie nimmt an dem Kurs teil. Sie nimmt ___ teil.', a: ['daran'], w: 'an ← daran.' }
    ] },
    { id: 'u5', typ: 'luecke', titel: 'Schreib das Fragewort', ar: 'اكتب أداة السؤال', niveau: 'B1', items: [
      { s: '___ interessierst du dich? – Für Fotografie. (für)', a: ['Wofür'], w: 'für ← wofür.' },
      { s: '___ ärgerst du dich? – Über den Stau. (über)', a: ['Worüber'], w: 'über ← worüber.' },
      { s: '___ hast du Angst? – Vor Spinnen. (vor)', a: ['Wovor'], w: 'vor ← wovor.' },
      { s: '___ suchst du? – Nach meiner Brille. (nach)', a: ['Wonach'], w: 'nach ← wonach.' },
      { s: '___ beschäftigst du dich? – Mit Musik. (mit)', a: ['Womit'], w: 'mit ← womit.' },
      { s: '___ erinnerst du dich? – An meine Schulzeit. (an)', a: ['Woran'], w: 'an ← woran.' }
    ] },
    { id: 'u6', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'B1', items: [
      { w: ['Ich', 'freue', 'mich', 'darauf', 'dich', 'zu', 'sehen'], p: '.', alt: [], ar: 'أتطلّع إلى رؤيتك.', g: 'darauf + zu-Infinitiv.' },
      { w: ['Worüber', 'habt', 'ihr', 'gesprochen'], p: '?', alt: [], ar: 'عن ماذا تحدّثتم؟', g: 'W-Wort, Verb, Subjekt.' },
      { w: ['Es', 'hängt', 'davon', 'ab', 'ob', 'es', 'regnet'], p: '.', alt: [], ar: 'هذا يتوقّف على ما إذا كانت ستمطر.', g: 'davon … ob + Verb am Ende.' },
      { w: ['Darauf', 'habe', 'ich', 'lange', 'gewartet'], p: '!', alt: [], ar: 'هذا ما انتظرته طويلًا!', g: 'Position 1 ← Verb danach.' },
      { w: ['Mit', 'wem', 'hast', 'du', 'telefoniert'], p: '?', alt: [], ar: 'مع من تكلّمت بالهاتف؟', g: 'Person ← mit wem.' },
      { w: ['Denk', 'bitte', 'daran', 'die', 'Tür', 'abzuschließen'], p: '!', alt: [], ar: 'تذكّر من فضلك أن تقفل الباب!', g: 'daran + zu-Infinitiv.' }
    ] },
    { id: 'u7', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Ich warte daauf schon lange.', f: 2, k: 'darauf', w: 'Vokal ← r: darauf.' },
      { s: 'Ali kommt gleich. Ich warte darauf schon lange.', f: 5, k: 'auf ihn', w: 'Person ← auf ihn.' },
      { s: 'Worauf wartest du? Auf meinen Bruder.', f: 0, k: 'Auf wen', w: 'Person ← auf wen.' },
      { s: 'Ich interessiere mich nicht darfür.', f: 4, k: 'dafür', w: 'Konsonant ← kein r: dafür.' },
      { s: 'Wofür hast du Angst?', f: 0, k: 'Wovor', w: 'Angst vor ← wovor.' },
      { s: 'Ich spreche morgen damit meiner Mutter.', f: 3, k: 'mit', w: 'Person ← mit + Nomen.' },
      { s: 'Ich interessiere mich davon, wie Autos funktionieren.', f: 3, k: 'dafür', w: 'sich interessieren für ← dafür.' }
    ] },
    { id: 'u8', typ: 'sortieren', titel: 'Mit r oder ohne r?', ar: 'مع r أم بدون r؟', niveau: 'B1',
      gruppen: ['da- / wo-', 'dar- / wor-'], items: [
      { s: '*mit*', a: 0, w: 'damit, womit.' },
      { s: '*auf*', a: 1, w: 'darauf, worauf.' },
      { s: '*für*', a: 0, w: 'dafür, wofür.' },
      { s: '*über*', a: 1, w: 'darüber, worüber.' },
      { s: '*von*', a: 0, w: 'davon, wovon.' },
      { s: '*an*', a: 1, w: 'daran, woran.' },
      { s: '*nach*', a: 0, w: 'danach, wonach.' },
      { s: '*um*', a: 1, w: 'darum, worum.' },
      { s: '*bei*', a: 0, w: 'dabei, wobei.' },
      { s: '*aus*', a: 1, w: 'daraus, woraus.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Pläne für das Wochenende', ar: 'خطط نهاية الأسبوع', niveau: 'B1', stimme: 'w',
      saetze: [
        'Am Samstag hat meine Freundin Mona Geburtstag, und ich freue mich schon sehr **darauf**.',
        'Wir haben gestern lange **darüber** gesprochen, wo wir feiern wollen.',
        'Mona interessiert sich sehr für ägyptisches Essen, deshalb kochen wir zusammen.',
        'Ich kümmere mich **darum**, dass genug Getränke da sind.',
        'Monas Bruder hilft uns **dabei**, die Wohnung zu dekorieren.',
        'Es hängt noch **davon** ab, ob es regnet.',
        'Wenn das Wetter schön ist, feiern wir im Garten.',
        'Ich denke schon die ganze Woche **daran**.'
      ],
      fragen: [
        { s: 'Worauf freut sich die Frau?', o: ['auf Monas Geburtstag', 'auf den Urlaub', 'auf die Prüfung'], a: 0, w: 'Mona hat Geburtstag … ich freue mich darauf.' },
        { s: 'Worum kümmert sie sich?', o: ['um die Getränke', 'um das Essen', 'um die Musik'], a: 0, w: 'darum, dass genug Getränke da sind.' },
        { s: 'Wobei hilft Monas Bruder?', o: ['beim Dekorieren', 'beim Kochen', 'beim Einkaufen'], a: 0, w: 'die Wohnung zu dekorieren.' },
        { s: 'Wovon hängt der Ort der Feier ab?', o: ['vom Wetter', 'von der Zeit', 'vom Geld'], a: 0, w: 'davon ab, ob es regnet.' }
      ] },
    { id: 'h2', titel: 'Im Deutschkurs', ar: 'في دورة الألمانية', niveau: 'B1', stimme: 'm',
      saetze: [
        'Heute haben wir im Kurs **über** das Thema Arbeit gesprochen.',
        'Die Lehrerin hat gefragt: „**Wofür** interessieren Sie sich beruflich?“',
        'Ich habe gesagt, dass ich mich **für** Technik interessiere.',
        'Mein Nachbar Tarek träumt **davon**, eine eigene Werkstatt zu haben.',
        'Wir haben auch **über** unsere Probleme gesprochen.',
        'Viele ärgern sich **darüber**, dass die Anerkennung so lange dauert.',
        'Die Lehrerin hat gesagt: „Sie können sich **auf** mich verlassen. Ich helfe Ihnen **dabei**.“',
        'Morgen fangen wir **mit** den Bewerbungen an, und ich freue mich **darauf**.'
      ],
      fragen: [
        { s: 'Wofür interessiert sich der Mann?', o: ['für Technik', 'für Kunst', 'für Medizin'], a: 0, w: 'dass ich mich für Technik interessiere.' },
        { s: 'Wovon träumt Tarek?', o: ['von einer eigenen Werkstatt', 'von einer Reise', 'von einem Auto'], a: 0, w: 'eine eigene Werkstatt zu haben.' },
        { s: 'Worüber ärgern sich viele?', o: ['über die lange Anerkennung', 'über die Lehrerin', 'über den Kurs'], a: 0, w: 'dass die Anerkennung so lange dauert.' },
        { s: 'Womit fangen sie morgen an?', o: ['mit den Bewerbungen', 'mit der Prüfung', 'mit einem Ausflug'], a: 0, w: 'mit den Bewerbungen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Wartest du auf den Bus? – Ja, ich warte ___.', o: ['darauf', 'dafür', 'auf ihn'], a: 0, w: 'Sache ← darauf.' },
    { typ: 'mc', s: 'Wartest du auf Ahmed? – Ja, ich warte ___.', o: ['auf ihn', 'darauf', 'auf ihm'], a: 0, w: 'Person ← auf ihn.' },
    { typ: 'mc', s: '___ denkst du? – An die Prüfung.', o: ['Woran', 'An wen', 'Worauf'], a: 0, w: 'Sache ← woran.' },
    { typ: 'mc', s: '___ sprichst du? – Mit meinem Lehrer.', o: ['Mit wem', 'Womit', 'Mit wen'], a: 0, w: 'Person (D) ← mit wem.' },
    { typ: 'mc', s: 'Ich interessiere mich sehr ___.', o: ['dafür', 'darfür', 'dafur'], a: 0, w: 'für ← kein r.' },
    { typ: 'mc', s: 'Wir haben lange ___ gesprochen.', o: ['darüber', 'daüber', 'wodurch'], a: 0, w: 'über ← darüber.' },
    { typ: 'mc', s: '___ hast du Angst? – Vor dem Zahnarzt.', o: ['Wovor', 'Wofür', 'Vor wem'], a: 0, w: 'Sache ← wovor.' },
    { typ: 'mc', s: 'Ich freue mich darauf, dich ___.', o: ['zu sehen', 'sehen', 'gesehen'], a: 0, w: 'darauf + zu-Infinitiv.' },
    { typ: 'mc', s: 'Es hängt davon ab, ___ ich Zeit habe.', o: ['ob', 'dass', 'wenn'], a: 0, w: 'abhängen davon, ob …' },
    { typ: 'mc', s: 'Sprichst du oft mit deinen Eltern? – Ja, ich spreche oft ___.', o: ['mit ihnen', 'damit', 'mit sie'], a: 0, w: 'Person Plural + D.' },
    { typ: 'mc', s: '___ geht es? – Um die neue Wohnung.', o: ['Worum', 'Wofür', 'Um wen'], a: 0, w: 'es geht um ← worum.' },
    { typ: 'mc', s: 'Kümmerst du dich um das Essen? – Ja, ich kümmere mich ___.', o: ['darum', 'dafür', 'um es'], a: 0, w: 'Sache ← darum.' },
    { typ: 'luecke', s: 'Ich ärgere mich über den Lärm. Ich ärgere mich ___.', a: ['darüber'], w: 'über ← darüber.' },
    { typ: 'luecke', s: 'Sie träumt von einer Reise. Sie träumt ___.', a: ['davon'], w: 'von ← davon.' },
    { typ: 'luecke', s: '___ wartest du? – Auf das Paket. (auf)', a: ['Worauf'], w: 'auf ← worauf.' },
    { typ: 'luecke', s: 'Er erinnert sich gern an Kairo. Er erinnert sich gern ___.', a: ['daran'], w: 'an ← daran.' },
    { typ: 'luecke', s: 'Ich helfe dir bei der Arbeit. Ich helfe dir ___.', a: ['dabei'], w: 'bei ← dabei.' },
    { typ: 'luecke', s: '___ suchst du? – Nach meinem Handy. (nach)', a: ['Wonach'], w: 'nach ← wonach.' },
    { typ: 'luecke', s: 'Wir haben nichts gegen die Idee. Wir haben nichts ___.', a: ['dagegen'], w: 'gegen ← dagegen.' },
    { typ: 'luecke', s: 'Ich bereite mich auf den Test vor. Ich bereite mich ___ vor.', a: ['darauf'], w: 'auf ← darauf.' }
  ]
};
