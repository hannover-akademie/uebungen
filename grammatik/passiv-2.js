/* Grammatiktrainer – Modul Passiv 2 (B1, Einheit 58)
   Passiv Perfekt, Passiv mit Modalverben, Passiv im Nebensatz, Zustandspassiv, Plusquamperfekt (B2) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['passiv-2'] = {
  id: 'passiv-2', titel: 'Passiv 2: Perfekt, Modalverben, Zustand', ar: 'المبني للمجهول 2', niveau: 'B1',
  intro: 'في هذه الوحدة تتعلّم Passiv في Perfekt (ist … worden)، و Passiv مع الأفعال الناقصة (muss … werden)، و Passiv في الجملة الفرعيّة. وتتعلّم أيضًا الفرق بين Vorgangspassiv (wird geöffnet) و Zustandspassiv (ist geöffnet).',
  tabVerben: ['🔤', 'التصريف الثالث'],
  tabPraep: ['🧩', 'الأشكال'],
  verbenTitel: 'Wichtige Verben im Passiv',
  verbenAr: 'أفعال نستخدمها كثيرًا في المبني للمجهول',
  verbenText: 'في العمود الثالث التصريف الثالث (Partizip II). في Perfekt يأتي بعده worden بدون ge.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Alle Passivformen auf einen Blick',
  praepAr: 'كل أشكال المبني للمجهول',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى جمل المبني للمجهول المكتوبة بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Passiv Perfekt', ar: 'المبني للمجهول في Perfekt', svg: 'passiv',
      text: 'في Perfekt نستخدم sein دائمًا في المكان الثاني، وفي آخر الجملة التصريف الثالث ثم worden. انتبه: worden بدون ge.',
      bsp: [['Das Auto **ist** **repariert worden**.', 'السيارة أُصلحت.'],
            ['Die Briefe **sind** schon **verschickt worden**.', 'الرسائل أُرسلت بالفعل.'],
            ['Ich **bin** zum Vorstellungsgespräch **eingeladen worden**.', 'دُعيت إلى مقابلة عمل.']] },
    { titel: 'Passiv mit Modalverben', ar: 'المبني للمجهول مع الأفعال الناقصة', svg: '',
      text: 'الفعل الناقص يأتي في المكان الثاني، وفي آخر الجملة التصريف الثالث ثم werden.',
      bsp: [['Das Formular **muss** bis Freitag **ausgefüllt werden**.', 'يجب أن تُملأ الاستمارة حتى الجمعة.'],
            ['Hier **darf** nicht **geraucht werden**.', 'لا يُسمح بالتدخين هنا.'],
            ['Die Rechnung **kann** auch online **bezahlt werden**.', 'يمكن دفع الفاتورة عبر الإنترنت أيضًا.']] },
    { titel: 'Passiv im Nebensatz', ar: 'المبني للمجهول في الجملة الفرعيّة', svg: '',
      text: 'في الجملة الفرعيّة يأتي الفعل المصرَّف في الآخر تمامًا، بعد التصريف الثالث.',
      bsp: [['Ich weiß, dass das Paket morgen **geliefert wird**.', 'أعرف أنّ الطرد سيُسلَّم غدًا.'],
            ['Er ist froh, weil er **operiert worden ist**.', 'هو سعيد لأنه أُجريت له العملية.'],
            ['Weißt du, ob das Zimmer **geputzt werden muss**?', 'هل تعرف إن كان يجب تنظيف الغرفة؟']] },
    { titel: 'Zustandspassiv: sein + Partizip II', ar: 'الحالة: sein مع التصريف الثالث', svg: '',
      text: 'Vorgangspassiv مع werden يصف العمليّة، أي ما يحدث الآن. أما Zustandspassiv مع sein فيصف النتيجة، أي الحالة بعد انتهاء العمليّة.',
      bsp: [['Die Tür **wird geöffnet**. → Die Tür **ist geöffnet**.', 'الباب يُفتح. ← الباب مفتوح.'],
            ['Das Essen **wird gekocht**. → Das Essen **ist gekocht**.', 'الطعام يُطبخ. ← الطعام مطبوخ.'],
            ['Das Geschäft **war** gestern **geschlossen**.', 'المحل كان مغلقًا أمس.']] },
    { titel: 'Präteritum oder Perfekt?', ar: 'Präteritum أم Perfekt؟', svg: '',
      text: 'في الكلام نستخدم Perfekt غالبًا (ist … worden)، وفي الأخبار والكتابة نستخدم Präteritum (wurde …). المعنى واحد.',
      bsp: [['Die Brücke **wurde** 1960 **gebaut**.', 'الجسر بُني عام 1960. (كتابة)'],
            ['Die Brücke **ist** 1960 **gebaut worden**.', 'الجسر بُني عام 1960. (كلام)']] },
    { titel: 'Passiv Plusquamperfekt (B2)', ar: 'المبني للمجهول في الماضي التام', svg: '',
      text: 'نستخدم war مع التصريف الثالث و worden لشيء حدث قبل حدث آخر في الماضي. مستواه B2.',
      bsp: [['Als wir ankamen, **war** das Essen schon **serviert worden**.', 'عندما وصلنا كان الطعام قد قُدِّم.'],
            ['Nachdem das Haus **renoviert worden war**, zogen wir ein.', 'بعد أن جُدِّد البيت انتقلنا إليه.']] }
  ],

  tabellen: [
    { titel: 'Alle Zeitformen', ar: 'كل الأزمنة',
      kopf: ['Zeit', 'Beispiel'],
      zeilen: [['Präsens', 'Das Haus **wird gebaut**.'], ['Präteritum', 'Das Haus **wurde gebaut**.'], ['Perfekt', 'Das Haus **ist gebaut worden**.'], ['Plusquamperfekt (B2)', 'Das Haus **war gebaut worden**.'], ['mit Modalverb', 'Das Haus **muss gebaut werden**.'], ['Zustand', 'Das Haus **ist gebaut**.']] },
    { titel: 'Satzbau', ar: 'ترتيب الجملة',
      kopf: ['Position 1', 'Position 2', 'Mittelfeld', 'Ende'],
      zeilen: [['Das Auto', '**ist**', 'gestern', '**repariert worden**.'], ['Das Formular', '**muss**', 'bis Freitag', '**ausgefüllt werden**.'], ['Hier', '**darf**', 'nicht', '**geraucht werden**.'], ['…, dass', 'das Auto', 'gestern', '**repariert worden ist**.']] },
    { titel: 'Vorgang oder Zustand?', ar: 'عمليّة أم حالة؟',
      kopf: ['Vorgang (werden)', 'Zustand (sein)'],
      zeilen: [['Die Tür **wird geschlossen**.', 'Die Tür **ist geschlossen**.'], ['Der Tisch **wird gedeckt**.', 'Der Tisch **ist gedeckt**.'], ['Das Fenster **wird geöffnet**.', 'Das Fenster **ist geöffnet**.'], ['Die Wohnung **wurde vermietet**.', 'Die Wohnung **war vermietet**.']] }
  ],

  // [Infinitiv, Arabisch, Partizip II, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['machen', 'يعمل', 'gemacht', 'Die Hausaufgaben **sind gemacht worden**.', 'الواجبات عُملت.'],
      ['öffnen', 'يفتح', 'geöffnet', 'Das Museum **ist** heute **geöffnet**.', 'المتحف مفتوح اليوم.'],
      ['schließen', 'يغلق', 'geschlossen', 'Die Bank **ist** am Sonntag **geschlossen**.', 'البنك مغلق يوم الأحد.'],
      ['kaufen', 'يشتري', 'gekauft', 'Die Fahrkarten **sind** schon **gekauft worden**.', 'التذاكر اشتُريت بالفعل.'],
      ['bringen', 'يحضر', 'gebracht', 'Das Paket **ist gebracht worden**.', 'الطرد أُحضر.'],
      ['rauchen', 'يدخّن', 'geraucht', 'Hier **darf** nicht **geraucht werden**.', 'لا يُسمح بالتدخين هنا.']
    ],
    a2: [
      ['reparieren', 'يصلح', 'repariert', 'Die Heizung **muss repariert werden**.', 'يجب إصلاح التدفئة.'],
      ['putzen', 'ينظّف', 'geputzt', 'Die Küche **ist** schon **geputzt**.', 'المطبخ نظيف بالفعل.'],
      ['einladen', 'يدعو', 'eingeladen', 'Wir **sind eingeladen worden**.', 'دُعينا.'],
      ['bezahlen', 'يدفع', 'bezahlt', 'Die Miete **muss** pünktlich **bezahlt werden**.', 'يجب دفع الإيجار في موعده.'],
      ['abholen', 'يستلم / يأخذ', 'abgeholt', 'Das Paket **kann** bei der Post **abgeholt werden**.', 'يمكن استلام الطرد من البريد.'],
      ['decken', 'يجهّز (المائدة)', 'gedeckt', 'Der Tisch **ist gedeckt**.', 'المائدة جاهزة.'],
      ['waschen', 'يغسل', 'gewaschen', 'Die Wäsche **ist gewaschen worden**.', 'الغسيل غُسل.'],
      ['vermieten', 'يؤجّر', 'vermietet', 'Die Wohnung **ist** schon **vermietet**.', 'الشقة مؤجّرة بالفعل.'],
      ['verschicken', 'يرسل', 'verschickt', 'Die Einladungen **sind verschickt worden**.', 'الدعوات أُرسلت.']
    ],
    b1: [
      ['ausfüllen', 'يملأ', 'ausgefüllt', 'Das Formular **muss ausgefüllt werden**.', 'يجب ملء الاستمارة.'],
      ['unterschreiben', 'يوقّع', 'unterschrieben', 'Der Vertrag **ist unterschrieben worden**.', 'العقد وُقِّع.'],
      ['beantragen', 'يقدّم طلبًا', 'beantragt', 'Das Visum **muss** rechtzeitig **beantragt werden**.', 'يجب تقديم طلب التأشيرة في الوقت المناسب.'],
      ['genehmigen', 'يوافق على', 'genehmigt', 'Mein Antrag **ist genehmigt worden**.', 'طلبي تمّت الموافقة عليه.'],
      ['ablehnen', 'يرفض', 'abgelehnt', 'Die Bewerbung **ist abgelehnt worden**.', 'طلب التوظيف رُفض.'],
      ['einstellen', 'يوظّف', 'eingestellt', 'Ich **bin** als Fahrer **eingestellt worden**.', 'وُظِّفت سائقًا.'],
      ['entlassen', 'يفصل (من العمل)', 'entlassen', 'Zwanzig Mitarbeiter **sind entlassen worden**.', 'عشرون موظفًا فُصلوا.'],
      ['impfen', 'يطعّم', 'geimpft', 'Die Kinder **müssen geimpft werden**.', 'يجب تطعيم الأطفال.'],
      ['operieren', 'يجري عملية', 'operiert', 'Er **ist** gestern **operiert worden**.', 'أُجريت له عملية أمس.'],
      ['renovieren', 'يجدّد', 'renoviert', 'Die Schule **muss renoviert werden**.', 'يجب تجديد المدرسة.'],
      ['verletzen', 'يجرح', 'verletzt', 'Niemand **ist verletzt worden**.', 'لم يُصب أحد.'],
      ['stehlen', 'يسرق', 'gestohlen', 'Mein Fahrrad **ist gestohlen worden**.', 'دراجتي سُرقت.'],
      ['verbieten', 'يمنع', 'verboten', 'Das Parken **ist** hier **verboten**.', 'الوقوف ممنوع هنا.'],
      ['erlauben', 'يسمح', 'erlaubt', 'Handys **sind** im Kurs nicht **erlaubt**.', 'الهواتف غير مسموح بها في الدورة.'],
      ['reservieren', 'يحجز', 'reserviert', 'Der Tisch **ist reserviert**.', 'الطاولة محجوزة.'],
      ['verschieben', 'يؤجّل', 'verschoben', 'Der Termin **ist verschoben worden**.', 'الموعد أُجّل.'],
      ['absagen', 'يلغي', 'abgesagt', 'Das Konzert **ist abgesagt worden**.', 'الحفلة أُلغيت.'],
      ['erledigen', 'ينجز', 'erledigt', 'Alles **ist erledigt**.', 'كل شيء أُنجز.'],
      ['anmelden', 'يسجّل', 'angemeldet', 'Das Kind **muss** in der Kita **angemeldet werden**.', 'يجب تسجيل الطفل في الحضانة.'],
      ['überweisen', 'يحوّل (مالًا)', 'überwiesen', 'Das Geld **ist überwiesen worden**.', 'المال حُوِّل.']
    ]
  },

  // [Form, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['wird + Partizip II', 'المضارع', 'Der Brief **wird geschrieben**.', 'الرسالة تُكتب.', '▶️', 'Präsens'],
    ['wurde + Partizip II', 'الماضي (كتابة)', 'Der Brief **wurde geschrieben**.', 'الرسالة كُتبت.', '📰', 'Präteritum'],
    ['ist + Partizip II + worden', 'الماضي (كلام)', 'Der Brief **ist geschrieben worden**.', 'الرسالة كُتبت.', '💬', 'Perfekt'],
    ['muss + Partizip II + werden', 'يجب أن …', 'Der Brief **muss geschrieben werden**.', 'يجب أن تُكتب الرسالة.', '❗', 'Modalverb'],
    ['ist + Partizip II', 'الحالة / النتيجة', 'Der Brief **ist geschrieben**.', 'الرسالة مكتوبة.', '✅', 'Zustandspassiv'],
    ['war + Partizip II + worden', 'الماضي التام', 'Der Brief **war geschrieben worden**.', 'كانت الرسالة قد كُتبت.', '⏮️', 'Plusquamperfekt (B2)']
  ],
  praepHinweis: 'تذكّر: worden في Perfekt بدون ge، أما geworden فمعناها أصبح.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Wähle die Form im Perfekt', ar: 'اختر الشكل الصحيح في Perfekt', niveau: 'B1', items: [
      { s: 'Das Auto ist gestern repariert ___.', o: ['worden', 'geworden', 'werden'], a: 0, w: 'Passiv Perfekt ← worden.' },
      { s: 'Die Briefe ___ schon verschickt worden.', o: ['sind', 'haben', 'werden'], a: 0, w: 'Perfekt Passiv immer mit sein.' },
      { s: 'Ich ___ zur Party eingeladen worden.', o: ['bin', 'habe', 'wurde'], a: 0, w: 'ich ← bin … worden.' },
      { s: 'Mein Fahrrad ist ___ worden.', o: ['gestohlen', 'gestehlt', 'stehlen'], a: 0, w: 'stehlen ← gestohlen.' },
      { s: 'Er ist Arzt ___.', o: ['geworden', 'worden', 'werden'], a: 0, w: 'Vollverb werden ← geworden.' },
      { s: 'Wir ___ vom Bahnhof abgeholt worden.', o: ['sind', 'haben', 'wurden'], a: 0, w: 'wir ← sind.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Bilde das Passiv Perfekt', ar: 'حوّل إلى Perfekt', niveau: 'B1', items: [
      { s: 'Das Haus wurde verkauft. → Das Haus ist verkauft ___.', a: ['worden'], w: 'worden.' },
      { s: 'Der Vertrag wurde unterschrieben. → Der Vertrag ___ unterschrieben worden.', a: ['ist'], w: 'sein ← ist.' },
      { s: 'Die Kinder wurden geimpft. → Die Kinder ___ geimpft worden.', a: ['sind'], w: 'Plural ← sind.' },
      { s: 'Der Termin wurde verschoben. → Der Termin ist ___ worden.', a: ['verschoben'], w: 'verschieben ← verschoben.' },
      { s: 'Ich wurde eingestellt. → Ich ___ eingestellt worden.', a: ['bin'], w: 'ich ← bin.' },
      { s: 'Das Konzert wurde abgesagt. → Das Konzert ist ___ worden.', a: ['abgesagt'], w: 'absagen ← abgesagt.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Passiv mit Modalverben', ar: 'أكمل بالفعل الناقص', niveau: 'B1', items: [
      { s: 'Man muss das Formular ausfüllen. → Das Formular muss ausgefüllt ___.', a: ['werden'], w: 'Modalverb + Partizip II + werden.' },
      { s: 'Man kann die Rechnung online bezahlen. → Die Rechnung ___ online bezahlt werden.', a: ['kann'], w: 'kann.' },
      { s: 'Man darf hier nicht rauchen. → Hier darf nicht ___ werden.', a: ['geraucht'], w: 'rauchen ← geraucht.' },
      { s: 'Man soll die Medikamente kühl lagern. → Die Medikamente ___ kühl gelagert werden.', a: ['sollen'], w: 'Plural ← sollen.' },
      { s: 'Man muss die Fenster putzen. → Die Fenster ___ geputzt werden.', a: ['müssen'], w: 'Plural ← müssen.' },
      { s: 'Man kann das Paket abholen. → Das Paket kann ___ werden.', a: ['abgeholt'], w: 'abholen ← abgeholt.' }
    ] },
    { id: 'u4', typ: 'sortieren', titel: 'Vorgang oder Zustand?', ar: 'عمليّة أم حالة؟', niveau: 'B1',
      gruppen: ['Vorgang (werden)', 'Zustand (sein)'], items: [
      { s: 'Die Tür *wird* gerade *geöffnet*.', a: 0, w: 'Vorgang.' },
      { s: 'Die Tür *ist* jetzt *geöffnet*.', a: 1, w: 'Zustand.' },
      { s: 'Das Geschäft *ist* sonntags *geschlossen*.', a: 1, w: 'Zustand.' },
      { s: 'Das Geschäft *wird* um acht *geschlossen*.', a: 0, w: 'Vorgang.' },
      { s: 'Der Tisch *ist* schon *gedeckt*.', a: 1, w: 'Zustand.' },
      { s: 'Der Tisch *wird* gleich *gedeckt*.', a: 0, w: 'Vorgang.' },
      { s: 'Rauchen *ist* hier *verboten*.', a: 1, w: 'Zustand.' },
      { s: 'Die Straße *wird* morgen *gesperrt*.', a: 0, w: 'Vorgang.' }
    ] },
    { id: 'u5', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'B1', items: [
      { w: ['Das', 'Auto', 'ist', 'gestern', 'repariert', 'worden'], p: '.', alt: [['Gestern', 'ist', 'das', 'Auto', 'repariert', 'worden']], ar: 'السيارة أُصلحت أمس.', g: 'ist … Partizip II + worden.' },
      { w: ['Das', 'Formular', 'muss', 'bis', 'Freitag', 'ausgefüllt', 'werden'], p: '.', alt: [['Bis', 'Freitag', 'muss', 'das', 'Formular', 'ausgefüllt', 'werden']], ar: 'يجب ملء الاستمارة حتى الجمعة.', g: 'Modalverb … Partizip II + werden.' },
      { w: ['Hier', 'darf', 'nicht', 'geraucht', 'werden'], p: '.', alt: [], ar: 'لا يُسمح بالتدخين هنا.', g: 'ohne Subjekt.' },
      { w: ['Ich', 'weiß', 'dass', 'das', 'Paket', 'geliefert', 'wird'], p: '.', alt: [], ar: 'أعرف أنّ الطرد سيُسلَّم.', g: 'Nebensatz: wird am Ende.' },
      { w: ['Mein', 'Antrag', 'ist', 'genehmigt', 'worden'], p: '.', alt: [], ar: 'طلبي تمّت الموافقة عليه.', g: 'Perfekt.' },
      { w: ['Er', 'sagt', 'dass', 'der', 'Termin', 'verschoben', 'worden', 'ist'], p: '.', alt: [], ar: 'يقول إنّ الموعد أُجّل.', g: 'Nebensatz: ist am Ende.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Die Straße wurde morgen gesperrt, deshalb fahren wir anders.', f: 2, k: 'wird', w: 'morgen ← Präsens wird.' },
      { s: 'Die Briefe haben verschickt worden, aber niemand hat geantwortet.', f: 2, k: 'sind', w: 'Passiv Perfekt ← sein.' },
      { s: 'Das Formular muss ausgefüllt wird, sonst gibt es Probleme.', f: 4, k: 'werden,', w: 'Modalverb + werden.' },
      { s: 'Ich glaube, dass das Auto gestern repariert geworden ist.', f: 7, k: 'worden', w: 'Passiv Perfekt ← worden.' },
      { s: 'Mein Fahrrad ist gestehlt worden.', f: 3, k: 'gestohlen', w: 'stehlen ← gestohlen.' },
      { s: 'Die Kinder muss geimpft werden.', f: 2, k: 'müssen', w: 'Plural ← müssen.' }
    ] },
    { id: 'u7', typ: 'mc', titel: 'Passiv im Nebensatz', ar: 'Passiv في الجملة الفرعيّة', niveau: 'B1', items: [
      { s: 'Ich hoffe, dass mein Antrag schnell ___.', o: ['bearbeitet wird', 'wird bearbeitet', 'bearbeitet werden'], a: 0, w: 'Nebensatz: wird am Ende.' },
      { s: 'Er ist traurig, weil er nicht ___.', o: ['eingeladen worden ist', 'ist eingeladen worden', 'eingeladen ist worden'], a: 0, w: 'Partizip II + worden + ist.' },
      { s: 'Weißt du, ob die Rechnung bezahlt ___?', o: ['werden muss', 'muss werden', 'wird müssen'], a: 0, w: 'Partizip II + werden + muss.' },
      { s: 'Wir warten, bis das Essen ___.', o: ['serviert wird', 'wird serviert', 'serviert werden'], a: 0, w: 'Nebensatz.' },
      { s: 'Sie fragt, wann die Wohnung ___.', o: ['renoviert worden ist', 'ist renoviert worden', 'renoviert ist worden'], a: 0, w: 'Nebensatz Perfekt.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Welche Zeitform passt?', ar: 'أيّ زمن مناسب؟', niveau: 'B1', items: [
      { s: 'Morgen ___ die Straße gesperrt.', o: ['wird', 'wurde', 'ist worden'], a: 0, w: 'Zukunft/Präsens ← wird.' },
      { s: 'Das Museum ___ 1902 eröffnet. (Zeitung)', o: ['wurde', 'wird', 'muss'], a: 0, w: 'Bericht ← Präteritum.' },
      { s: 'Schau mal, mein Handy ist repariert ___!', o: ['worden', 'werden', 'wurde'], a: 0, w: 'Perfekt.' },
      { s: 'Die Hausaufgaben ___ bis morgen gemacht werden.', o: ['müssen', 'sind', 'wurden'], a: 0, w: 'Modalverb.' },
      { s: 'Keine Sorge, die Tür ___ abgeschlossen. (Zustand)', o: ['ist', 'wird', 'wurde'], a: 0, w: 'Zustand ← ist.' },
      { s: 'Als wir ankamen, war das Essen schon serviert ___. (B2)', o: ['worden', 'geworden', 'werden'], a: 0, w: 'Plusquamperfekt.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Der Umzug ist geschafft', ar: 'انتهى الانتقال', niveau: 'B1', stimme: 'w',
      saetze: [
        'Liebe Mona, wir wohnen jetzt endlich in der neuen Wohnung.',
        'Die Möbel **sind** am Samstag von einer Firma **gebracht worden**.',
        'Die Küche **war** zum Glück schon **eingebaut**.',
        'Leider **ist** beim Transport ein Spiegel **kaputtgemacht worden**.',
        'Er **muss** jetzt von der Firma **ersetzt werden**.',
        'Die Lampen **müssen** noch **montiert werden**, deshalb ist es abends dunkel.',
        'Das Internet **ist** schon **angemeldet worden**, aber es funktioniert erst nächste Woche.',
        'Du **bist** natürlich herzlich **eingeladen**, uns bald zu besuchen!'
      ],
      fragen: [
        { s: 'Wer hat die Möbel gebracht?', o: ['eine Firma', 'Freunde', 'die Familie'], a: 0, w: 'von einer Firma gebracht.' },
        { s: 'Was ist kaputtgegangen?', o: ['ein Spiegel', 'ein Tisch', 'eine Lampe'], a: 0, w: 'ein Spiegel.' },
        { s: 'Warum ist es abends dunkel?', o: ['Die Lampen müssen noch montiert werden.', 'Der Strom ist abgestellt.', 'Die Fenster sind klein.'], a: 0, w: 'Die Lampen müssen noch montiert werden.' },
        { s: 'Wann funktioniert das Internet?', o: ['nächste Woche', 'schon jetzt', 'in einem Monat'], a: 0, w: 'erst nächste Woche.' }
      ] },
    { id: 'h2', titel: 'Informationen vom Bürgeramt', ar: 'معلومات من مكتب المواطنين', niveau: 'B1', stimme: 'm',
      saetze: [
        'Sie möchten einen neuen Reisepass beantragen?',
        'Der Antrag **muss** persönlich im Bürgeramt **gestellt werden**.',
        'Vorher **muss** online ein Termin **gebucht werden**.',
        'Bitte bringen Sie ein aktuelles Foto mit, denn ohne Foto **kann** der Antrag nicht **bearbeitet werden**.',
        'Die Gebühr **kann** bar oder mit Karte **bezahlt werden**.',
        'Nach etwa vier Wochen **wird** der Pass an das Bürgeramt **geschickt**.',
        'Sie **werden** dann per SMS **informiert**.',
        'Der alte Pass **muss** bei der Abholung **abgegeben werden**.'
      ],
      fragen: [
        { s: 'Wie bekommt man einen Termin?', o: ['online', 'per Telefon', 'ohne Termin'], a: 0, w: 'online … gebucht werden.' },
        { s: 'Was muss man mitbringen?', o: ['ein aktuelles Foto', 'eine Kopie vom Mietvertrag', 'zwei Zeugen'], a: 0, w: 'ein aktuelles Foto.' },
        { s: 'Wie wird man informiert?', o: ['per SMS', 'per Brief', 'per E-Mail'], a: 0, w: 'per SMS informiert.' },
        { s: 'Was passiert mit dem alten Pass?', o: ['Er muss abgegeben werden.', 'Man darf ihn behalten.', 'Er wird zugeschickt.'], a: 0, w: 'muss … abgegeben werden.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Das Haus ist verkauft ___.', o: ['worden', 'geworden', 'werden'], a: 0, w: 'Passiv Perfekt ← worden.' },
    { typ: 'mc', s: 'Die Gäste ___ eingeladen worden.', o: ['sind', 'haben', 'werden'], a: 0, w: 'Plural ← sind.' },
    { typ: 'mc', s: 'Das Formular muss unterschrieben ___.', o: ['werden', 'worden', 'wird'], a: 0, w: 'Modalverb + werden.' },
    { typ: 'mc', s: 'Hier ___ nicht geparkt werden.', o: ['darf', 'ist', 'wird'], a: 0, w: 'Modalverb ← darf.' },
    { typ: 'mc', s: 'Das Geschäft ___ am Sonntag geschlossen. (Zustand)', o: ['ist', 'wird', 'muss'], a: 0, w: 'Zustand ← ist.' },
    { typ: 'mc', s: 'Ich weiß, dass er ___.', o: ['operiert worden ist', 'ist operiert worden', 'worden ist operiert'], a: 0, w: 'Nebensatz.' },
    { typ: 'mc', s: 'Mein Handy ist ___ worden.', o: ['gestohlen', 'gestehlt', 'stehlen'], a: 0, w: 'stehlen ← gestohlen.' },
    { typ: 'mc', s: 'Er ist Lehrer ___.', o: ['geworden', 'worden', 'werden'], a: 0, w: 'Vollverb ← geworden.' },
    { typ: 'mc', s: 'Die Rechnung ___ bis Montag bezahlt werden.', o: ['muss', 'müssen', 'ist'], a: 0, w: 'Singular ← muss.' },
    { typ: 'mc', s: 'Der Tisch ist schon ___.', o: ['gedeckt', 'decken', 'gedeckt worden werden'], a: 0, w: 'Zustand.' },
    { typ: 'mc', s: 'Weißt du, ob das Zimmer geputzt ___?', o: ['werden muss', 'muss werden', 'werden müssen'], a: 0, w: 'Nebensatz.' },
    { typ: 'mc', s: 'Als wir kamen, war alles schon erledigt ___. (B2)', o: ['worden', 'geworden', 'gewesen'], a: 0, w: 'Plusquamperfekt Passiv.' },
    { typ: 'luecke', s: 'Der Termin ist verschoben ___.', a: ['worden'], w: 'worden.' },
    { typ: 'luecke', s: 'Wir ___ zur Hochzeit eingeladen worden.', a: ['sind'], w: 'wir ← sind.' },
    { typ: 'luecke', s: 'Die Kinder müssen geimpft ___.', a: ['werden'], w: 'Modalverb + werden.' },
    { typ: 'luecke', s: 'Das Geld ist ___ worden. (überweisen)', a: ['überwiesen'], w: 'überweisen ← überwiesen.' },
    { typ: 'luecke', s: 'Das Visum muss rechtzeitig ___ werden. (beantragen)', a: ['beantragt'], w: 'beantragen ← beantragt.' },
    { typ: 'luecke', s: 'Ich hoffe, dass mein Antrag genehmigt ___.', a: ['wird'], w: 'Nebensatz Präsens.' },
    { typ: 'luecke', s: 'Die Fenster ___ geputzt werden. (müssen)', a: ['müssen'], w: 'Plural ← müssen.' },
    { typ: 'luecke', s: 'Die Tür ___ jetzt geöffnet. (Zustand)', a: ['ist'], w: 'Zustand ← ist.' }
  ]
};
