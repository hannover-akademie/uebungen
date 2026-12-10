/* Grammatiktrainer – Modul Temporale Nebensätze (B1, Einheit 73)
   während, bevor, nachdem (Zeitenfolge), seit/seitdem, bis, sobald, solange */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['temporale-nebensaetze'] = {
  id: 'temporale-nebensaetze', titel: 'Temporale Nebensätze', ar: 'الجمل الزمنيّة', niveau: 'B1',
  intro: 'الجمل الزمنيّة تقول متى يحدث شيء: في نفس الوقت (während)، أو قبله (bevor)، أو بعده (nachdem)، أو من نقطة في الماضي حتى الآن (seit)، أو حتى نقطة معيّنة (bis). في كل هذه الجمل يأتي الفعل في الآخر.',
  tabVerben: ['🔤', 'أدوات الربط'],
  tabPraep: ['⏱️', 'أداة الربط أم حرف الجرّ؟'],
  verbenTitel: 'Temporale Konnektoren nach Niveau',
  verbenAr: 'أدوات الربط الزمنيّة حسب المستوى',
  verbenText: 'في العمود الثالث العلاقة الزمنيّة. كل هذه الأدوات تجعل الفعل في آخر الجملة.',
  verbenSuche: 'Konnektor suchen … · ابحث عن أداة',
  praepTitel: 'Konnektor oder Präposition?',
  praepAr: 'أداة ربط (مع فعل) أم حرف جرّ (مع اسم)؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى أدوات الربط المكتوبة بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Vorher, gleichzeitig, nachher', ar: 'قبل، في نفس الوقت، بعد', svg: 'temporal',
      text: 'bevor = قبل أن. während = بينما / أثناء. nachdem = بعد أن. الفعل في الآخر دائمًا.',
      bsp: [['**Bevor** ich zur Arbeit **gehe**, trinke ich Kaffee.', 'قبل أن أذهب إلى العمل أشرب القهوة.'],
            ['**Während** ich koche, **hört** mein Mann Radio.', 'بينما أطبخ يستمع زوجي إلى الراديو.'],
            ['**Nachdem** ich gegessen **habe**, mache ich einen Spaziergang.', 'بعد أن آكل أتمشّى.']] },
    { titel: 'nachdem: Zeitenfolge', ar: 'nachdem: ترتيب الأزمنة', svg: '',
      text: 'مع nachdem يكون الحدث الأوّل في زمن أقدم. إذا كانت الجملة الرئيسيّة في Präsens تأتي جملة nachdem في Perfekt. وإذا كانت الجملة الرئيسيّة في Präteritum أو Perfekt تأتي جملة nachdem في Plusquamperfekt.',
      bsp: [['**Nachdem** ich die Hausaufgaben **gemacht habe**, **sehe** ich fern.', 'بعد أن أنهي الواجب أشاهد التلفاز. (Perfekt → Präsens)'],
            ['**Nachdem** ich die Hausaufgaben **gemacht hatte**, **sah** ich fern.', 'بعد أن أنهيت الواجب شاهدت التلفاز. (Plusquamperfekt → Präteritum)']] },
    { titel: 'seit / seitdem', ar: 'منذ', svg: '',
      text: 'seit أو seitdem لشيء بدأ في الماضي وما زال مستمرًّا. لذلك تكون الجملة غالبًا في Präsens.',
      bsp: [['**Seit** ich in Hannover **wohne**, fahre ich Fahrrad.', 'منذ أن أسكن في هانوفر أركب الدراجة.'],
            ['**Seitdem** er Sport **macht**, fühlt er sich besser.', 'منذ أن بدأ يمارس الرياضة يشعر بتحسّن.']] },
    { titel: 'bis', ar: 'حتى', svg: '',
      text: 'bis تقول متى ينتهي شيء.',
      bsp: [['Ich warte, **bis** du **kommst**.', 'سأنتظر حتى تأتي.'],
            ['**Bis** der Bus **kommt**, dauert es zehn Minuten.', 'حتى يأتي الباص يستغرق الأمر عشر دقائق.']] },
    { titel: 'sobald und solange', ar: 'بمجرّد أن، وطالما', svg: '',
      text: 'sobald = بمجرّد أن، أي مباشرة بعد. solange = طالما، أي طوال الوقت الذي يستمرّ فيه شيء.',
      bsp: [['**Sobald** ich das Ergebnis **habe**, rufe ich dich an.', 'بمجرّد أن أحصل على النتيجة سأتّصل بك.'],
            ['**Solange** du Fieber **hast**, bleibst du im Bett.', 'طالما عندك حرارة ستبقى في السرير.']] },
    { titel: 'Satzbau', ar: 'ترتيب الجملة', svg: '',
      text: 'إذا بدأت الجملة بالجملة الزمنيّة، يأتي الفعل في أوّل الجملة الرئيسيّة بعد الفاصلة.',
      bsp: [['**Bevor** ich schlafe, **lese** ich.', 'قبل أن أنام أقرأ.'],
            ['Ich **lese**, **bevor** ich schlafe.', 'أقرأ قبل أن أنام.']] }
  ],

  tabellen: [
    { titel: 'Die Konnektoren', ar: 'أدوات الربط',
      kopf: ['Konnektor', 'Bedeutung', 'Beispiel'],
      zeilen: [['**bevor**', 'vorher', '**Bevor** ich esse, wasche ich die Hände.'], ['**während**', 'gleichzeitig', '**Während** er fährt, telefoniert er nicht.'], ['**nachdem**', 'nachher', '**Nachdem** er gegessen hatte, schlief er.'], ['**seit / seitdem**', 'von damals bis jetzt', '**Seit** ich Deutsch lerne, lese ich mehr.'], ['**bis**', 'Endpunkt', 'Warte, **bis** ich komme!'], ['**sobald**', 'direkt danach', '**Sobald** ich ankomme, schreibe ich dir.'], ['**solange**', 'die ganze Zeit', '**Solange** es regnet, bleiben wir drin.'], ['**als / wenn**', 'Zeitpunkt', 'siehe Einheit wenn oder als?']] },
    { titel: 'Zeitenfolge mit nachdem', ar: 'ترتيب الأزمنة مع nachdem',
      kopf: ['nachdem-Satz', 'Hauptsatz'],
      zeilen: [['Perfekt: …, nachdem ich gegessen **habe**', 'Präsens: gehe ich spazieren.'], ['Plusquamperfekt: …, nachdem ich gegessen **hatte**', 'Präteritum / Perfekt: ging ich spazieren.']] }
  ],

  // [Konnektor, Arabisch, Bedeutung, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['wenn', 'عندما', 'Zeitpunkt (Gegenwart)', '**Wenn** ich nach Hause komme, esse ich.', 'عندما أعود إلى البيت آكل.'],
      ['als', 'عندما (ماضٍ)', 'Zeitpunkt (Vergangenheit)', '**Als** ich klein war, wohnte ich in Gizeh.', 'عندما كنت صغيرًا كنت أسكن في الجيزة.']
    ],
    a2: [
      ['bevor', 'قبل أن', 'vorher', '**Bevor** ich gehe, rufe ich dich an.', 'قبل أن أذهب سأتّصل بك.'],
      ['während', 'بينما', 'gleichzeitig', '**Während** die Kinder schlafen, lerne ich.', 'بينما ينام الأطفال أتعلّم.'],
      ['bis', 'حتى', 'Endpunkt', 'Ich bleibe hier, **bis** du zurückkommst.', 'سأبقى هنا حتى تعود.'],
      ['seit', 'منذ', 'Beginn bis jetzt', '**Seit** ich hier wohne, kenne ich die Nachbarn.', 'منذ أن أسكن هنا أعرف الجيران.']
    ],
    b1: [
      ['nachdem', 'بعد أن', 'nachher', '**Nachdem** ich die Prüfung bestanden hatte, feierten wir.', 'بعد أن نجحت في الامتحان احتفلنا.'],
      ['seitdem', 'منذ أن', 'Beginn bis jetzt', '**Seitdem** sie arbeitet, hat sie wenig Zeit.', 'منذ أن بدأت تعمل صار وقتها قليلًا.'],
      ['sobald', 'بمجرّد أن', 'direkt danach', '**Sobald** der Arzt kommt, sage ich Bescheid.', 'بمجرّد أن يأتي الطبيب سأخبرك.'],
      ['solange', 'طالما', 'die ganze Zeit', '**Solange** ich krank bin, arbeite ich nicht.', 'طالما أنا مريض لن أعمل.'],
      ['immer wenn', 'كلّما', 'wiederholt', '**Immer wenn** ich traurig bin, rufe ich meine Mutter an.', 'كلّما حزنت أتّصل بأمّي.'],
      ['ehe (B2)', 'قبل أن', 'vorher (formell)', '**Ehe** du gehst, mach das Licht aus.', 'قبل أن تذهب أطفئ النور.'],
      ['vorher (Adverb)', 'قبل ذلك', 'Hauptsatz', 'Ich gehe zur Arbeit. **Vorher** trinke ich Kaffee.', 'أذهب إلى العمل. قبل ذلك أشرب قهوة.'],
      ['danach (Adverb)', 'بعد ذلك', 'Hauptsatz', 'Ich esse. **Danach** gehe ich spazieren.', 'آكل. بعد ذلك أتمشّى.'],
      ['währenddessen (Adverb)', 'في هذه الأثناء', 'Hauptsatz', 'Ich koche. **Währenddessen** deckt mein Sohn den Tisch.', 'أطبخ. في هذه الأثناء يجهّز ابني المائدة.']
    ]
  },

  // [Konnektor / Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['bevor + Satz / vor + Dativ', 'قبل', '**Bevor** ich esse … = **Vor dem** Essen …', 'قبل أن آكل = قبل الأكل', '⏮️', 'Konnektor / Präposition'],
    ['während + Satz / während + Genitiv', 'أثناء', '**Während** ich arbeite … = **Während der** Arbeit …', 'بينما أعمل = أثناء العمل', '⏸️', 'beides möglich'],
    ['nachdem + Satz / nach + Dativ', 'بعد', '**Nachdem** ich gegessen habe … = **Nach dem** Essen …', 'بعد أن آكل = بعد الأكل', '⏭️', 'Konnektor / Präposition'],
    ['seit + Satz / seit + Dativ', 'منذ', '**Seit** ich hier wohne … = **Seit meinem** Umzug …', 'منذ أن أسكن هنا = منذ انتقالي', '📍', 'beides möglich'],
    ['bis + Satz / bis + Akkusativ', 'حتى', '**Bis** du kommst … = **Bis** Montag …', 'حتى تأتي = حتى الاثنين', '🏁', 'beides möglich']
  ],
  praepHinweis: 'تفاصيل حروف الجرّ الزمنيّة في وحدة Temporale Präpositionen.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Wähle den Konnektor', ar: 'اختر أداة الربط', niveau: 'B1', items: [
      { s: '___ ich zur Arbeit fahre, frühstücke ich.', o: ['Bevor', 'Nachdem', 'Seit'], a: 0, w: 'vorher ← bevor.' },
      { s: '___ ich koche, hört mein Sohn Musik.', o: ['Während', 'Bevor', 'Bis'], a: 0, w: 'gleichzeitig ← während.' },
      { s: '___ ich in Deutschland wohne, lerne ich Deutsch.', o: ['Seit', 'Bis', 'Bevor'], a: 0, w: 'bis jetzt ← seit.' },
      { s: 'Warte hier, ___ ich zurückkomme!', o: ['bis', 'seit', 'während'], a: 0, w: 'Endpunkt ← bis.' },
      { s: '___ er gegessen hatte, ging er schlafen.', o: ['Nachdem', 'Bevor', 'Solange'], a: 0, w: 'nachher ← nachdem.' },
      { s: '___ ich das Paket bekomme, schreibe ich dir.', o: ['Sobald', 'Seit', 'Während'], a: 0, w: 'direkt danach ← sobald.' },
      { s: '___ es regnet, spielen die Kinder drinnen.', o: ['Solange', 'Nachdem', 'Bevor'], a: 0, w: 'die ganze Zeit ← solange.' },
      { s: '___ du ins Bett gehst, putz dir die Zähne!', o: ['Bevor', 'Nachdem', 'Seit'], a: 0, w: 'vorher ← bevor.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'nachdem: welche Zeit?', ar: 'nachdem: أيّ زمن؟', niveau: 'B1', items: [
      { s: 'Nachdem ich gefrühstückt ___, gehe ich los.', o: ['habe', 'hatte', 'hätte'], a: 0, w: 'Hauptsatz Präsens ← Perfekt.' },
      { s: 'Nachdem ich gefrühstückt ___, ging ich los.', o: ['hatte', 'habe', 'bin'], a: 0, w: 'Hauptsatz Präteritum ← Plusquamperfekt.' },
      { s: 'Nachdem er angekommen ___, rief er an.', o: ['war', 'ist', 'hatte'], a: 0, w: 'ankommen ← sein; Plusquamperfekt ← war.' },
      { s: 'Nachdem wir den Film gesehen haben, ___ wir essen.', o: ['gehen', 'gingen', 'waren gegangen'], a: 0, w: 'Perfekt → Präsens.' },
      { s: 'Nachdem sie die Prüfung bestanden hatte, ___ sie eine Party.', o: ['machte', 'macht', 'hat gemacht hatte'], a: 0, w: 'Plusquamperfekt → Präteritum.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze den Konnektor', ar: 'أكمل أداة الربط', niveau: 'B1', items: [
      { s: '___ ich das Formular ausgefüllt habe, gebe ich es ab. (nachher)', a: ['Nachdem'], w: 'nachdem.' },
      { s: 'Ich lese die Zeitung, ___ ich auf den Bus warte. (gleichzeitig)', a: ['während'], w: 'während.' },
      { s: '___ ich hier arbeite, bin ich zufrieden. (von damals bis jetzt)', a: ['Seit', 'Seitdem'], w: 'seit / seitdem.' },
      { s: 'Wir bleiben, ___ der Regen aufhört. (Endpunkt)', a: ['bis'], w: 'bis.' },
      { s: '___ du Hilfe brauchst, ruf mich an! (direkt dann)', a: ['Sobald'], w: 'sobald.' },
      { s: '___ wir essen, waschen wir die Hände. (vorher)', a: ['Bevor'], w: 'bevor.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'B1', items: [
      { w: ['Bevor', 'ich', 'schlafe', 'lese', 'ich', 'ein', 'Buch'], p: '.', alt: [], ar: 'قبل أن أنام أقرأ كتابًا.', g: 'Verb zuerst im Hauptsatz.' },
      { w: ['Während', 'ich', 'arbeite', 'ist', 'mein', 'Sohn', 'in', 'der', 'Kita'], p: '.', alt: [], ar: 'بينما أعمل يكون ابني في الحضانة.', g: 'während.' },
      { w: ['Seit', 'ich', 'hier', 'wohne', 'fahre', 'ich', 'Fahrrad'], p: '.', alt: [], ar: 'منذ أن أسكن هنا أركب الدراجة.', g: 'seit + Präsens.' },
      { w: ['Ich', 'warte', 'bis', 'du', 'fertig', 'bist'], p: '.', alt: [], ar: 'سأنتظر حتى تنتهي.', g: 'bis.' },
      { w: ['Nachdem', 'ich', 'gegessen', 'hatte', 'ging', 'ich', 'spazieren'], p: '.', alt: [], ar: 'بعد أن أكلت تمشّيت.', g: 'Plusquamperfekt → Präteritum.' },
      { w: ['Sobald', 'ich', 'ankomme', 'schreibe', 'ich', 'dir'], p: '.', alt: [], ar: 'بمجرّد أن أصل سأكتب لك.', g: 'sobald.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Nachdem ich zur Arbeit gehe, trinke ich Kaffee zu Hause.', f: 0, k: 'Bevor', w: 'vorher ← bevor.' },
      { s: 'Bevor ich esse, ich wasche die Hände.', f: 3, k: 'wasche ich', w: 'Verb zuerst: …, wasche ich die Hände.' },
      { s: 'Seit ich in Hannover wohnte, fahre ich Bus.', f: 4, k: 'wohne,', w: 'seit + Präsens.' },
      { s: 'Nachdem er gegessen hat, ging er schlafen.', f: 3, k: 'hatte,', w: 'Präteritum ← Plusquamperfekt.' },
      { s: 'Während ich koche, mein Mann deckt den Tisch.', f: 3, k: 'deckt mein', w: 'Verb zuerst: …, deckt mein Mann …' },
      { s: 'Ich warte, seit du kommst, und dann gehen wir.', f: 2, k: 'bis', w: 'Endpunkt ← bis.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Mein Morgen', ar: 'صباحي', niveau: 'B1', stimme: 'w',
      saetze: [
        'Ich stehe jeden Tag um sechs Uhr auf, **bevor** die Kinder wach sind.',
        '**Während** das Wasser für den Tee kocht, bete ich und mache mich fertig.',
        '**Nachdem** ich die Kinder geweckt habe, machen wir zusammen Frühstück.',
        '**Sobald** die Kinder angezogen sind, bringt mein Mann sie zur Schule.',
        '**Seit** ich als Pflegerin arbeite, muss ich um halb acht im Heim sein.',
        'Ich fahre mit dem Bus, und **während** ich fahre, lerne ich Vokabeln.',
        'Am Nachmittag bleibe ich bei der Arbeit, **bis** meine Kollegin kommt.',
        '**Solange** die Kinder klein sind, arbeite ich nur Teilzeit.'
      ],
      fragen: [
        { s: 'Wann steht sie auf?', o: ['um sechs Uhr', 'um sieben Uhr', 'um halb acht'], a: 0, w: 'um sechs Uhr.' },
        { s: 'Wer bringt die Kinder zur Schule?', o: ['ihr Mann', 'sie selbst', 'die Oma'], a: 0, w: 'mein Mann.' },
        { s: 'Was macht sie im Bus?', o: ['Sie lernt Vokabeln.', 'Sie schläft.', 'Sie telefoniert.'], a: 0, w: 'lerne ich Vokabeln.' },
        { s: 'Warum arbeitet sie Teilzeit?', o: ['Die Kinder sind klein.', 'Sie ist krank.', 'Sie studiert.'], a: 0, w: 'Solange die Kinder klein sind.' }
      ] },
    { id: 'h2', titel: 'Der Weg zur Ausbildung', ar: 'الطريق إلى التدريب المهني', niveau: 'B1', stimme: 'm',
      saetze: [
        '**Bevor** ich nach Deutschland kam, habe ich in Ägypten als Fahrer gearbeitet.',
        '**Nachdem** ich in Hannover angekommen war, besuchte ich sofort einen Deutschkurs.',
        '**Während** ich den Kurs machte, arbeitete ich am Wochenende in einem Restaurant.',
        '**Seitdem** ich die B1-Prüfung bestanden habe, suche ich eine Ausbildung.',
        'Ich habe viele Bewerbungen geschrieben, **bis** ich endlich eine Zusage bekommen habe.',
        '**Sobald** der Vertrag unterschrieben ist, beginne ich als Kfz-Mechatroniker.',
        '**Solange** ich die Ausbildung mache, verdiene ich nicht viel.',
        'Aber **wenn** ich fertig bin, habe ich einen guten Beruf.'
      ],
      fragen: [
        { s: 'Was war er in Ägypten von Beruf?', o: ['Fahrer', 'Koch', 'Mechaniker'], a: 0, w: 'als Fahrer.' },
        { s: 'Wo arbeitete er am Wochenende?', o: ['in einem Restaurant', 'in einer Werkstatt', 'in einem Supermarkt'], a: 0, w: 'in einem Restaurant.' },
        { s: 'Seit wann sucht er eine Ausbildung?', o: ['seit er die B1-Prüfung bestanden hat', 'seit einem Jahr', 'seit er in Hannover ist'], a: 0, w: 'Seitdem ich die B1-Prüfung bestanden habe.' },
        { s: 'Welche Ausbildung macht er?', o: ['Kfz-Mechatroniker', 'Koch', 'Elektriker'], a: 0, w: 'Kfz-Mechatroniker.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: '___ ich esse, wasche ich die Hände.', o: ['Bevor', 'Nachdem', 'Seit'], a: 0, w: 'vorher.' },
    { typ: 'mc', s: '___ ich koche, spielen die Kinder.', o: ['Während', 'Bis', 'Bevor'], a: 0, w: 'gleichzeitig.' },
    { typ: 'mc', s: '___ ich hier wohne, bin ich glücklich.', o: ['Seit', 'Bis', 'Nachdem'], a: 0, w: 'bis jetzt.' },
    { typ: 'mc', s: 'Ich bleibe, ___ du kommst.', o: ['bis', 'seit', 'während'], a: 0, w: 'Endpunkt.' },
    { typ: 'mc', s: 'Nachdem er gegessen ___, schlief er ein.', o: ['hatte', 'hat', 'habe'], a: 0, w: 'Plusquamperfekt.' },
    { typ: 'mc', s: 'Nachdem ich geduscht habe, ___ ich.', o: ['frühstücke', 'frühstückte', 'hatte gefrühstückt'], a: 0, w: 'Perfekt → Präsens.' },
    { typ: 'mc', s: '___ ich Neuigkeiten habe, rufe ich an.', o: ['Sobald', 'Seit', 'Während'], a: 0, w: 'direkt danach.' },
    { typ: 'mc', s: '___ du Fieber hast, bleibst du zu Hause.', o: ['Solange', 'Nachdem', 'Bevor'], a: 0, w: 'die ganze Zeit.' },
    { typ: 'mc', s: 'Bevor ich gehe, ___ ich dich an.', o: ['rufe', 'ich rufe', 'rufen'], a: 0, w: 'Verb zuerst.' },
    { typ: 'mc', s: '___ des Essens spricht man nicht. (Präposition)', o: ['Während', 'Bevor', 'Nachdem'], a: 0, w: 'während + Genitiv.' },
    { typ: 'mc', s: 'Nachdem sie angekommen ___, rief sie an.', o: ['war', 'hatte', 'ist'], a: 0, w: 'ankommen ← sein.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Seit ich arbeite, habe ich wenig Zeit.', 'Seit ich arbeitete, habe ich wenig Zeit.', 'Seit ich arbeite, ich habe wenig Zeit.'], a: 0, w: 'seit + Präsens, Verb zuerst.' },
    { typ: 'luecke', s: '___ ich ins Bett gehe, putze ich die Zähne. (vorher)', a: ['Bevor'], w: 'bevor.' },
    { typ: 'luecke', s: '___ er telefoniert, kocht er. (gleichzeitig)', a: ['Während'], w: 'während.' },
    { typ: 'luecke', s: '___ ich das gelesen hatte, war ich traurig. (nachher)', a: ['Nachdem'], w: 'nachdem.' },
    { typ: 'luecke', s: 'Warte, ___ der Zug hält! (Endpunkt)', a: ['bis'], w: 'bis.' },
    { typ: 'luecke', s: '___ ich Deutsch lerne, verstehe ich mehr. (von damals bis jetzt)', a: ['Seit', 'Seitdem'], w: 'seit.' },
    { typ: 'luecke', s: '___ ich zu Hause bin, schreibe ich dir. (direkt dann)', a: ['Sobald'], w: 'sobald.' },
    { typ: 'luecke', s: 'Nachdem wir gegessen ___, gingen wir ins Kino.', a: ['hatten'], w: 'Plusquamperfekt.' },
    { typ: 'luecke', s: 'Nachdem ich den Brief geschrieben ___, schicke ich ihn ab.', a: ['habe'], w: 'Perfekt → Präsens.' }
  ]
};
