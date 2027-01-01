/* Grammatiktrainer – Modul Gebrauch der Zeiten der Vergangenheit (B2)
   Perfekt (gesprochen), Präteritum (geschrieben; sein, haben, Modalverben, es gibt), Plusquamperfekt (Vorzeitigkeit), Präsens mit seit */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-vergangenheit-gebrauch'] = {
  id: 'b2-vergangenheit-gebrauch', titel: 'Gebrauch der Zeiten der Vergangenheit', ar: 'متى نستخدم أيّ زمن من أزمنة الماضي؟', niveau: 'B2',
  intro: 'Perfekt وPräteritum لهما نفس المعنى تقريبًا، لكنّ الاستخدام مختلف: في الكلام نستخدم Perfekt، وفي النصوص المكتوبة (قصص، أخبار، تقارير) نستخدم Präteritum. ومع sein وhaben وأفعال الكيفية نفضّل Präteritum دائمًا. Plusquamperfekt لحدث قبل حدث آخر في الماضي.',
  tabVerben: ['🗂️', 'أمثلة'],
  tabPraep: ['🕰️', 'الأزمنة'],
  verbenTitel: 'Typische Signale und Situationen',
  verbenAr: 'مواقف وكلمات تدلّ على الزمن',
  verbenText: 'العمود الثالث يبيّن الزمن المناسب.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن تعبير',
  praepTitel: 'Welche Zeit wann?',
  praepAr: 'أيّ زمن ومتى؟',
  praepSvg: 'zeiten',
  hoerenInfo: 'استمع إلى النصّين، وانتبه: أيّ زمن يستخدم كلّ متحدّث؟ ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Perfekt: gesprochene Sprache', ar: 'Perfekt: لغة الكلام', svg: 'perf-klammer',
      text: 'في المحادثة وفي الرسائل الشخصية ورسائل الهاتف نحكي عن الماضي غالبًا بـ Perfekt.',
      bsp: [['Was **hast** du am Wochenende **gemacht**?', 'ماذا فعلت في نهاية الأسبوع؟'],
            ['Ich **habe** meine Eltern **besucht** und wir **sind** ans Meer **gefahren**.', 'زرت والديّ وذهبنا إلى البحر.']] },
    { titel: 'Präteritum: geschriebene Sprache', ar: 'Präteritum: لغة الكتابة', svg: 'praet-zeit',
      text: 'في القصص والروايات والأخبار والتقارير والسير الذاتية نستخدم Präteritum.',
      bsp: [['Der Unfall **passierte** gegen 8 Uhr auf der A2.', 'وقع الحادث حوالي الساعة الثامنة على الطريق A2.'],
            ['Nach dem Abitur **studierte** sie in Kairo Medizin und **zog** dann nach Deutschland.', 'بعد الثانوية درست الطبّ في القاهرة، ثم انتقلت إلى ألمانيا.']] },
    { titel: 'sein, haben, Modalverben', ar: 'sein وhaben وأفعال الكيفية', svg: '',
      text: 'حتى في الكلام نستخدم مع sein وhaben وأفعال الكيفية وes gibt غالبًا Präteritum: war، hatte، konnte، musste، wollte، es gab. وكذلك كثيرًا مع wissen وdenken وfinden.',
      bsp: [['Gestern **war** ich krank und **hatte** Fieber.', 'أمس كنت مريضًا وكانت عندي حمّى.'],
            ['Ich **konnte** nicht kommen, weil ich arbeiten **musste**.', 'لم أستطع المجيء لأنّه كان عليّ أن أعمل.'],
            ['Früher **gab** es hier keinen Supermarkt.', 'في الماضي لم يكن هنا سوبرماركت.']] },
    { titel: 'Plusquamperfekt: vorher', ar: 'Plusquamperfekt: حدث قبل حدث', svg: '',
      text: 'إذا حكينا عن حدثين في الماضي، فالحدث الأقدم في Plusquamperfekt، والحدث الأحدث في Präteritum أو Perfekt. كثيرًا مع nachdem وals وbevor وschon.',
      bsp: [['Nachdem wir **gegessen hatten**, **gingen** wir spazieren.', 'بعد أن أكلنا، ذهبنا للتنزّه.'],
            ['Als die Polizei **kam**, **war** der Dieb schon **geflohen**.', 'عندما جاءت الشرطة، كان اللصّ قد هرب.']] },
    { titel: 'seit + Präsens', ar: 'seit + Präsens', svg: '',
      text: 'إذا بدأ الحدث في الماضي وما زال مستمرًّا الآن، نستخدم Präsens مع seit، وليس Perfekt (خطأ شائع عند العرب).',
      bsp: [['Ich **wohne** seit drei Jahren in Hannover.', 'أسكن في هانوفر منذ ثلاث سنوات.'],
            ['Wir **lernen** seit Oktober Deutsch.', 'نتعلّم الألمانية منذ أكتوبر.']] }
  ],

  tabellen: [
    { titel: 'Zeiten und Textsorten', ar: 'الأزمنة وأنواع النصوص',
      kopf: ['Situation', 'Zeit', 'Beispiel'],
      zeilen: [['Gespräch, Telefon, Chat', 'Perfekt', 'Ich habe das Buch gelesen.'], ['persönliche E-Mail', 'Perfekt', 'Wir sind gut angekommen.'], ['Märchen, Roman', 'Präteritum', 'Es war einmal ein König.'], ['Zeitung, Nachrichten', 'Präteritum', 'Der Minister reiste nach Paris.'], ['Lebenslauf, Bericht', 'Präteritum', 'Er arbeitete zehn Jahre bei Siemens.'], ['sein, haben, Modalverben', 'Präteritum', 'Ich war müde und wollte schlafen.'], ['vorher in der Vergangenheit', 'Plusquamperfekt', 'Er hatte schon gegessen.'], ['bis heute', 'Präsens + seit', 'Ich arbeite seit 2020 hier.']] },
    { titel: 'Typische Zeitangaben', ar: 'ظروف زمان شائعة',
      kopf: ['Zeitangabe', 'Zeit'],
      zeilen: [['gestern, letzte Woche, vor zwei Jahren', 'Perfekt / Präteritum'], ['früher, damals, als Kind', 'Präteritum (oft)'], ['nachdem, bevor, schon vorher', 'Plusquamperfekt'], ['seit, schon … lang', 'Präsens (noch heute)']] }
  ],

  // [Ausdruck, Arabisch, Zeit, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['am Telefon erzählen', 'الحكي بالهاتف', 'Perfekt', 'Stell dir vor, ich **habe** meinen Job **gewechselt**!', 'تخيّل، غيّرت عملي!'],
      ['war / hatte', 'كان / كان عنده', 'Präteritum', 'Das Wetter **war** schön und wir **hatten** viel Spaß.', 'كان الطقس جميلًا واستمتعنا كثيرًا.'],
      ['musste / konnte', 'كان يجب / استطاع', 'Präteritum', 'Ich **musste** lange warten.', 'اضطررت إلى الانتظار طويلًا.'],
      ['es gab', 'كان هناك', 'Präteritum', 'Auf der Party **gab** es leckeres Essen.', 'في الحفلة كان هناك طعام لذيذ.'],
      ['seit + Präsens', 'منذ', 'Präsens', 'Ich **arbeite** seit einem Jahr im Krankenhaus.', 'أعمل في المستشفى منذ سنة.'],
      ['persönliche E-Mail', 'رسالة شخصية', 'Perfekt', 'Wir **sind** gestern gut in Berlin **angekommen**.', 'وصلنا أمس إلى برلين بسلام.']
    ],
    b2: [
      ['Zeitungsmeldung', 'خبر صحفي', 'Präteritum', 'Die Polizei **nahm** zwei Verdächtige fest.', 'اعتقلت الشرطة مشتبهين اثنين.'],
      ['Lebenslauf', 'سيرة ذاتية', 'Präteritum', 'Von 2015 bis 2020 **arbeitete** er als Ingenieur in Kairo.', 'من 2015 إلى 2020 عمل مهندسًا في القاهرة.'],
      ['Märchen', 'حكاية', 'Präteritum', 'Es **war** einmal ein armer Fischer.', 'كان يا ما كان صيّاد فقير.'],
      ['nachdem', 'بعد أن', 'Plusquamperfekt', 'Nachdem er das Studium **beendet hatte**, **fand** er sofort eine Stelle.', 'بعد أن أنهى دراسته وجد عملًا فورًا.'],
      ['als … schon', 'عندما … كان قد', 'Plusquamperfekt', 'Als ich ankam, **hatte** das Konzert schon **begonnen**.', 'عندما وصلت، كان الحفل قد بدأ.'],
      ['Unfallbericht', 'تقرير حادث', 'Präteritum', 'Der Fahrer **bremste** zu spät und **fuhr** gegen einen Baum.', 'ضغط السائق على الفرامل متأخّرًا واصطدم بشجرة.'],
      ['wissen / denken', 'كان يعرف / ظنّ', 'Präteritum', 'Ich **dachte**, du **wusstest** das schon.', 'ظننت أنّك كنت تعرف ذلك.'],
      ['Protokoll', 'محضر', 'Präteritum', 'Frau Müller **eröffnete** die Sitzung um 10 Uhr.', 'افتتحت السيّدة مولر الاجتماع الساعة العاشرة.']
    ]
  },

  // [Zeit, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Perfekt', 'الكلام', 'Ich habe ihn gestern getroffen.', 'قابلته أمس.', '🗣️', 'Gespräch, Chat, private E-Mail'],
    ['Präteritum', 'الكتابة', 'Er traf sie in Berlin.', 'قابلها في برلين.', '📰', 'Bericht, Zeitung, Roman'],
    ['Präteritum (Sonderfall)', 'sein / haben / Modalverben', 'Ich war krank und konnte nicht kommen.', 'كنت مريضًا ولم أستطع المجيء.', '⭐', 'auch beim Sprechen'],
    ['Plusquamperfekt', 'قبل حدث آخر', 'Er hatte schon gegessen.', 'كان قد أكل بالفعل.', '⏪', 'oft mit nachdem'],
    ['Präsens + seit', 'مستمرّ حتى الآن', 'Ich lebe seit 2019 hier.', 'أعيش هنا منذ 2019.', '➡️', 'nicht Perfekt!']
  ],
  praepHinweis: 'خطأ شائع: Ich habe seit drei Jahren hier gewohnt. الصحيح إذا كنت ما زلت تسكن هنا: Ich wohne seit drei Jahren hier.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Zeit passt besser?', ar: 'أيّ زمن أنسب؟', niveau: 'B2', items: [
      { s: 'Im Gespräch: „Was ___ du gestern ___?“', o: ['hast … gemacht', 'machtest …', 'hattest … gemacht'], a: 0, w: 'Gespräch ← Perfekt.' },
      { s: 'In der Zeitung: „Der Präsident ___ gestern nach Kairo.“', o: ['reiste', 'ist gereist', 'war gereist'], a: 0, w: 'Zeitung ← Präteritum.' },
      { s: 'Im Gespräch: „Ich ___ gestern leider keine Zeit.“', o: ['hatte', 'habe gehabt', 'hatte gehabt'], a: 0, w: 'haben ← Präteritum.' },
      { s: 'Im Gespräch: „Wir ___ nicht kommen, weil es geregnet hat.“', o: ['konnten', 'haben gekonnt', 'hatten gekonnt'], a: 0, w: 'Modalverb ← Präteritum.' },
      { s: 'Im Märchen: „Der König ___ drei Töchter.“', o: ['hatte', 'hat gehabt', 'hat'], a: 0, w: 'Märchen ← Präteritum.' },
      { s: '„Ich ___ seit fünf Jahren in Deutschland.“ (bis heute)', o: ['lebe', 'habe gelebt', 'lebte'], a: 0, w: 'seit ← Präsens.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Was war zuerst?', ar: 'ماذا حدث أوّلًا؟', niveau: 'B2', items: [
      { s: 'Nachdem er die Prüfung ___, feierte er mit Freunden.', o: ['bestanden hatte', 'bestand', 'besteht'], a: 0, w: 'zuerst ← Plusquamperfekt.' },
      { s: 'Als wir zum Bahnhof kamen, ___ der Zug schon ___.', o: ['war … abgefahren', 'ist … abgefahren', 'fuhr … ab'], a: 0, w: 'vorher ← Plusquamperfekt.' },
      { s: 'Sie war müde, weil sie die ganze Nacht ___.', o: ['gearbeitet hatte', 'arbeitet', 'arbeiten wird'], a: 0, w: 'vorher ← Plusquamperfekt.' },
      { s: 'Nachdem wir ___, gingen wir ins Kino.', o: ['gegessen hatten', 'essen', 'gegessen haben werden'], a: 0, w: 'nachdem + Plusquamperfekt.' },
      { s: 'Er ___ das Buch schon gelesen, deshalb wollte er den Film nicht sehen.', o: ['hatte', 'hat', 'wird'], a: 0, w: 'Plusquamperfekt.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Schreib den Bericht im Präteritum', ar: 'اكتب التقرير في Präteritum', niveau: 'B2', items: [
      { s: 'Der Unfall ___ um 7 Uhr. (passieren)', a: ['passierte'], w: 'Präteritum.' },
      { s: 'Ein Autofahrer ___ zu schnell. (fahren)', a: ['fuhr'], w: 'fahren – fuhr.' },
      { s: 'Er ___ das rote Licht nicht. (sehen)', a: ['sah'], w: 'sehen – sah.' },
      { s: 'Zum Glück ___ niemand schwer verletzt. (werden)', a: ['wurde'], w: 'werden – wurde.' },
      { s: 'Die Polizei ___ die Straße für eine Stunde. (sperren)', a: ['sperrte'], w: 'regelmäßig.' },
      { s: 'Es ___ einen langen Stau. (geben)', a: ['gab'], w: 'es gab.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Ich', 'lerne', 'seit', 'zwei', 'Jahren', 'Deutsch'], p: '.', alt: [], ar: 'أتعلّم الألمانية منذ سنتين.', g: 'seit + Präsens.' },
      { w: ['Nachdem', 'sie', 'angekommen', 'war,', 'rief', 'sie', 'ihre', 'Mutter', 'an'], p: '.', alt: [], ar: 'بعد أن وصلت، اتّصلت بأمّها.', g: 'nachdem + Plusquamperfekt.' },
      { w: ['Gestern', 'war', 'ich', 'krank', 'und', 'konnte', 'nicht', 'arbeiten'], p: '.', alt: [], ar: 'أمس كنت مريضًا ولم أستطع العمل.', g: 'sein / Modalverb ← Präteritum.' },
      { w: ['Früher', 'gab', 'es', 'hier', 'viele', 'Felder'], p: '.', alt: [], ar: 'في الماضي كانت هنا حقول كثيرة.', g: 'es gab.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Seit zwei Jahren lernte ich Deutsch, und ich lerne immer noch jeden Tag.', f: 3, k: 'lerne', w: 'bis heute ← seit + Präsens.' },
      { s: 'Nachdem er gegessen hat, ging er schlafen.', f: 3, k: 'hatte', w: 'nachdem + Plusquamperfekt.' },
      { s: 'Als ich ankam, ist der Film schon angefangen.', f: 3, k: 'hatte', w: 'anfangen ← haben; Plusquamperfekt.' },
      { s: 'Nachdem wir gegessen hatten, gehen wir spazieren.', f: 4, k: 'gingen', w: 'Vergangenheit: gingen.' },
      { s: 'Bevor er nach Deutschland kam, lernt er zwei Jahre Deutsch in Kairo.', f: 5, k: 'lernte', w: 'Vergangenheit: lernte.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Am Telefon', ar: 'على الهاتف', niveau: 'B2', stimme: 'w',
      saetze: [
        'Hallo Mama, wir **sind** gestern gut in München **angekommen**.',
        'Der Flug **war** ruhig, aber wir **mussten** in Frankfurt lange warten.',
        'Am Abend **haben** wir in einem bayerischen Restaurant **gegessen**.',
        'Heute Morgen **haben** wir die Altstadt **besichtigt**.',
        'Wir **wohnen** seit gestern in einem kleinen Hotel im Zentrum.'
      ],
      fragen: [
        { s: 'Wann ist die Familie angekommen?', o: ['gestern', 'heute', 'vor einer Woche'], a: 0, w: 'gestern.' },
        { s: 'Wo mussten sie lange warten?', o: ['in Frankfurt', 'in München', 'in Kairo'], a: 0, w: 'in Frankfurt.' },
        { s: 'Was haben sie heute Morgen gemacht?', o: ['die Altstadt besichtigt', 'eingekauft', 'geschlafen'], a: 0, w: 'die Altstadt besichtigt.' },
        { s: 'Warum benutzt die Frau meistens das Perfekt?', o: ['Es ist ein Gespräch.', 'Es ist ein Zeitungsartikel.', 'Es ist ein Märchen.'], a: 0, w: 'gesprochene Sprache ← Perfekt.' }
      ] },
    { id: 'h2', titel: 'Aus der Zeitung', ar: 'من الجريدة', niveau: 'B2', stimme: 'm',
      saetze: [
        'Am Dienstagabend **brannte** in Hannover eine Lagerhalle.',
        'Ein Nachbar **bemerkte** gegen 22 Uhr Rauch und **rief** die Feuerwehr.',
        'Als die Feuerwehr **eintraf**, **hatte** das Feuer schon das Dach **erreicht**.',
        'Die Löscharbeiten **dauerten** bis zum Morgen.',
        'Verletzt **wurde** niemand, die Ursache ist noch unklar.'
      ],
      fragen: [
        { s: 'Was brannte?', o: ['eine Lagerhalle', 'ein Wohnhaus', 'eine Schule'], a: 0, w: 'eine Lagerhalle.' },
        { s: 'Wer rief die Feuerwehr?', o: ['ein Nachbar', 'der Besitzer', 'ein Polizist'], a: 0, w: 'ein Nachbar.' },
        { s: 'Was war schon passiert, als die Feuerwehr kam?', o: ['Das Feuer hatte das Dach erreicht.', 'Das Feuer war aus.', 'Das Haus war eingestürzt.'], a: 0, w: 'Plusquamperfekt: hatte erreicht.' },
        { s: 'Wie lange dauerten die Löscharbeiten?', o: ['bis zum Morgen', 'eine Stunde', 'zwei Tage'], a: 0, w: 'bis zum Morgen.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Im Gespräch: „Gestern ___ ich sehr müde.“', o: ['war', 'bin gewesen', 'hatte'], a: 0, w: 'sein ← Präteritum.' },
    { typ: 'mc', s: 'Im Chat: „Ich ___ heute einen tollen Film ___.“', o: ['habe … gesehen', 'sah …', 'hatte … gesehen'], a: 0, w: 'Chat ← Perfekt.' },
    { typ: 'mc', s: 'Im Roman: „Sie ___ die Tür und ___ hinaus.“', o: ['öffnete … ging', 'hat geöffnet … ist gegangen', 'öffnet … geht'], a: 0, w: 'Roman ← Präteritum.' },
    { typ: 'mc', s: 'Ich ___ seit 2021 bei dieser Firma.', o: ['arbeite', 'habe gearbeitet', 'hatte gearbeitet'], a: 0, w: 'seit + Präsens.' },
    { typ: 'mc', s: 'Nachdem sie ___, ging sie ins Bett.', o: ['geduscht hatte', 'duscht', 'geduscht hat'], a: 0, w: 'nachdem + Plusquamperfekt.' },
    { typ: 'mc', s: 'Als ich kam, ___ alle schon gegangen.', o: ['waren', 'sind', 'hatten'], a: 0, w: 'gehen ← sein; Plusquamperfekt.' },
    { typ: 'mc', s: 'Früher ___ es in unserem Dorf keine Schule.', o: ['gab', 'hat gegeben', 'gibt'], a: 0, w: 'es gab.' },
    { typ: 'mc', s: 'Im Lebenslauf: „2018 ___ ich mein Studium ab.“', o: ['schloss', 'habe geschlossen', 'schließe'], a: 0, w: 'Lebenslauf ← Präteritum.' },
    { typ: 'mc', s: 'Im Gespräch: „Ich ___ dich nicht anrufen, mein Akku war leer.“', o: ['konnte', 'habe gekonnt', 'kann'], a: 0, w: 'Modalverb ← Präteritum.' },
    { typ: 'mc', s: 'Er war nervös, weil er nicht ___.', o: ['geschlafen hatte', 'schläft', 'schlafen wird'], a: 0, w: 'vorher ← Plusquamperfekt.' },
    { typ: 'mc', s: 'Wir ___ uns seit der Schulzeit.', o: ['kennen', 'haben gekannt', 'kannten'], a: 0, w: 'bis heute ← Präsens.' },
    { typ: 'mc', s: 'In der Nachricht: „Der Zug ___ mit einer Stunde Verspätung an.“', o: ['kam', 'ist gekommen', 'kommt'], a: 0, w: 'Nachrichten ← Präteritum.' },
    { typ: 'luecke', s: 'Gestern ___ ich keine Zeit. (haben, gesprochen)', a: ['hatte'], w: 'Präteritum.' },
    { typ: 'luecke', s: 'Ich ___ seit einem Jahr in Bremen. (wohnen, bis heute)', a: ['wohne'], w: 'Präsens.' },
    { typ: 'luecke', s: 'Nachdem er gefrühstückt ___, fuhr er zur Arbeit.', a: ['hatte'], w: 'Plusquamperfekt.' },
    { typ: 'luecke', s: 'Die Polizei ___ den Täter am Bahnhof. (finden, Zeitung)', a: ['fand'], w: 'Präteritum.' },
    { typ: 'luecke', s: 'Wir ___ leider früh gehen. (müssen, Präteritum)', a: ['mussten'], w: 'Präteritum.' },
    { typ: 'luecke', s: 'Als wir ankamen, ___ die Party schon vorbei. (sein)', a: ['war'], w: 'Präteritum.' },
    { typ: 'luecke', s: 'Es ___ einmal eine Prinzessin. (sein, Märchen)', a: ['war'], w: 'Präteritum.' },
    { typ: 'luecke', s: 'Sie ___ schon gegangen, als ich kam. (sein, Plusquamperfekt)', a: ['war'], w: 'war + Partizip II.' }
  ]
};
