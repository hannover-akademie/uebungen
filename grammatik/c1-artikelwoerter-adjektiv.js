/* Grammatiktrainer – Modul Artikelwörter und Adjektivdeklination (C1)
   Artikelwörter wie der (dieser, jener, jeder, mancher, welcher, solcher, aller), wie ein (kein, mein …, irgendein), ohne Artikel;
   Sonderfälle: viele / einige / mehrere / wenige (Plural, stark), alle / beide / sämtliche (schwach), manch ein, solch ein, was für ein;
   Adjektiv nach Zahlen, Adjektiv als Nomen (der Bekannte / ein Bekannter), parallele Deklination */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['c1-artikelwoerter-adjektiv'] = {
  id: 'c1-artikelwoerter-adjektiv', titel: 'Artikelwörter und Adjektivdeklination', ar: 'أدوات التعريف وتصريف الصفة', niveau: 'C1',
  intro: 'نهاية الصفة تعتمد على الكلمة التي قبلها. القاعدة: إذا كانت الكلمة قبل الصفة تُظهر الحالة بوضوح (dieser، jeder، alle …) تأخذ الصفة نهاية ضعيفة (-e / -en). وإذا لم توجد كلمة قبلها أو لم تُظهر الحالة (viele، einige، mehrere، Zahlen) تأخذ الصفة نهاية قويّة. في مستوى C1 يجب أن تعرف الحالات الخاصّة: alle guten Freunde لكن viele gute Freunde.',
  tabVerben: ['🏷️', 'الكلمات'],
  tabPraep: ['📐', 'القواعد'],
  verbenTitel: 'Artikelwörter und ihre Wirkung',
  verbenAr: 'أدوات التعريف وتأثيرها',
  verbenText: 'العمود الثالث: نوع التصريف بعدها.',
  verbenSuche: 'Wort suchen … · ابحث عن كلمة',
  praepTitel: 'Stark, schwach oder gemischt?',
  praepAr: 'قوي أم ضعيف أم مختلط؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى نهايات الصفات. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Nach der-Wörtern: schwach', ar: 'بعد كلمات مثل der: تصريف ضعيف', svg: '',
      text: 'بعد der / die / das وdieser وjener وjeder وmancher وwelcher وsolcher وderselbe وderjenige تأخذ الصفة نهاية ضعيفة: -e أو -en. في الجمع: بعد alle وbeide وsämtliche وkeine وmeine أيضًا -en.',
      bsp: [['**Jeder neue** Mitarbeiter bekommt einen Laptop.', 'كل موظّف جديد يحصل على حاسوب محمول.'],
            ['**Alle guten** Ideen sind willkommen.', 'كل الأفكار الجيّدة مرحّب بها.'],
            ['Das gilt für **beide jungen** Frauen.', 'هذا ينطبق على الشابّتين كلتيهما.']] },
    { titel: 'Nach ein-Wörtern: gemischt', ar: 'بعد كلمات مثل ein: تصريف مختلط', svg: '',
      text: 'بعد ein وkein وmein وdein وsein وunser وirgendein: في Nominativ مذكّر (ein neuer) ونومينتيف/أكوزاتيف محايد (ein neues) تأخذ الصفة نهاية قويّة، وفي الباقي -en.',
      bsp: [['Das ist **ein großer** Erfolg.', 'هذا نجاح كبير.'],
            ['Er hat **kein eigenes** Zimmer.', 'ليس عنده غرفة خاصّة.'],
            ['Wir sprechen mit **unserem neuen** Nachbarn.', 'نتحدّث مع جارنا الجديد.']] },
    { titel: 'Ohne Artikel und nach Zahlwörtern: stark', ar: 'بدون أداة وبعد كلمات العدد: تصريف قوي', svg: '',
      text: 'إذا لم توجد أداة، أو بعد viele وeinige وmehrere وwenige وandere وverschiedene وZahlen (zwei، drei …) تأخذ الصفة نهاية قويّة مثل أداة التعريف: viele gute Freunde، mit einigen alten Kollegen، zwei kleine Kinder.',
      bsp: [['Er hat **viele gute** Freunde.', 'عنده أصدقاء جيّدون كثيرون.'],
            ['Wir haben **mehrere interessante** Angebote bekommen.', 'وصلتنا عدّة عروض مثيرة للاهتمام.'],
            ['Das Zimmer hat **zwei große** Fenster.', 'في الغرفة نافذتان كبيرتان.']] },
    { titel: 'Sonderfälle', ar: 'حالات خاصّة', svg: '',
      text: 'manch ein / solch ein / was für ein: الصفة بعد ein (مختلط). صفتان متتاليتان لهما نفس النهاية: ein schönes großes Haus. Genitiv بدون أداة في المذكّر والمحايد: -en (trotz schlechten Wetters).',
      bsp: [['**Was für ein schöner** Tag!', 'يا له من يوم جميل!'],
            ['Sie wohnen in **einem schönen alten** Haus.', 'يسكنون في بيت قديم جميل.'],
            ['**Trotz starken** Regens fand das Spiel statt.', 'رغم المطر الشديد أُقيمت المباراة.']] },
    { titel: 'Adjektiv als Nomen', ar: 'الصفة كاسم', svg: '',
      text: 'بعض الصفات والتصريفات الثالثة تصبح أسماء وتُصرّف مثل الصفة: der Bekannte / ein Bekannter، die Deutsche / eine Deutsche، die Angestellten / Angestellte. وبعد etwas / nichts / viel: etwas Neues، nichts Besonderes (محايد، قوي).',
      bsp: [['**Ein Bekannter** von mir arbeitet bei der Bank.', 'أحد معارفي يعمل في البنك.'],
            ['**Die Angestellten** bekommen mehr Urlaub.', 'الموظّفون يحصلون على إجازة أطول.'],
            ['Gibt es **etwas Neues**?', 'هل هناك جديد؟']] }
  ],

  tabellen: [
    { titel: 'Plural: stark oder schwach?', ar: 'الجمع: قوي أم ضعيف؟',
      kopf: ['Wort', 'Nominativ Plural', 'Dativ Plural'],
      zeilen: [['die / diese / alle / beide', 'die neuen Bücher', 'mit den neuen Büchern'], ['keine / meine / unsere', 'keine neuen Bücher', 'mit keinen neuen Büchern'], ['sämtliche (meist)', 'sämtliche neuen Bücher', 'mit sämtlichen neuen Büchern'], ['viele / einige / mehrere', 'viele neue Bücher', 'mit vielen neuen Büchern'], ['wenige / andere / verschiedene', 'wenige neue Bücher', 'mit wenigen neuen Büchern'], ['zwei / drei …', 'zwei neue Bücher', 'mit zwei neuen Büchern'], ['ohne Artikel', 'neue Bücher', 'mit neuen Büchern']] },
    { titel: 'Adjektiv als Nomen', ar: 'الصفة كاسم',
      kopf: ['mit der', 'mit ein', 'Plural ohne Artikel'],
      zeilen: [['der Bekannte', 'ein Bekannter', 'Bekannte'], ['die Verwandte', 'eine Verwandte', 'Verwandte'], ['der Deutsche', 'ein Deutscher', 'Deutsche'], ['der Erwachsene', 'ein Erwachsener', 'Erwachsene'], ['der Angestellte', 'ein Angestellter', 'Angestellte'], ['der Arbeitslose', 'ein Arbeitsloser', 'Arbeitslose']] }
  ],

  // [Wort, Arabisch, Deklination danach, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['der / die / das', 'الـ', 'schwach', 'Der **neue** Kollege ist nett.', 'الزميل الجديد لطيف.'],
      ['ein / eine', 'أداة نكرة', 'gemischt', 'Ich suche eine **günstige** Wohnung.', 'أبحث عن شقّة رخيصة.'],
      ['kein', 'لا / ليس', 'gemischt', 'Das ist kein **gutes** Zeichen.', 'هذه ليست علامة جيّدة.'],
      ['mein / dein / sein', 'ضمائر الملكية', 'gemischt', 'Mein **älterer** Bruder wohnt in Alexandria.', 'أخي الأكبر يسكن في الإسكندرية.'],
      ['dieser', 'هذا', 'schwach', 'Dieser **rote** Pullover gefällt mir.', 'يعجبني هذا البلوفر الأحمر.'],
      ['ohne Artikel', 'بدون أداة', 'stark', 'Ich trinke gern **heißen** Tee.', 'أحبّ شرب الشاي الساخن.']
    ],
    b2: [
      ['jeder', 'كلّ', 'schwach', 'Jeder **gute** Lehrer kennt das Problem.', 'كل معلّم جيّد يعرف هذه المشكلة.'],
      ['alle (Pl.)', 'كلّ / جميع', 'schwach', 'Alle **neuen** Regeln gelten ab Mai.', 'كل القواعد الجديدة سارية من مايو.'],
      ['beide (Pl.)', 'كلا / كلتا', 'schwach', 'Beide **jungen** Männer haben gewonnen.', 'فاز الشابّان كلاهما.'],
      ['viele (Pl.)', 'كثير من', 'stark', 'In der Stadt gibt es viele **alte** Häuser.', 'في المدينة بيوت قديمة كثيرة.'],
      ['einige (Pl.)', 'بعض', 'stark', 'Ich habe einige **wichtige** Fragen.', 'عندي بعض الأسئلة المهمّة.'],
      ['mehrere (Pl.)', 'عدّة', 'stark', 'Mehrere **kleine** Firmen arbeiten zusammen.', 'عدّة شركات صغيرة تعمل معًا.'],
      ['manch ein', 'بعض / كثير من', 'gemischt', 'Manch ein **junger** Mensch denkt so.', 'كثير من الشباب يفكّرون هكذا.'],
      ['etwas / nichts', 'شيء / لا شيء', 'stark, neutral (Nomen)', 'Heute gibt es nichts **Besonderes**.', 'اليوم لا يوجد شيء مميّز.']
    ]
  },

  // [Fall, Arabisch, Beispiel, Beispiel AR, Symbol, Regel]
  praep: [
    ['der-Wort + Adjektiv', 'كلمة مثل der + صفة', 'mit diesem alten Auto', 'بهذه السيارة القديمة', '🅰️', 'schwach: -e / -en'],
    ['ein-Wort + Adjektiv', 'كلمة مثل ein + صفة', 'ein alter Freund', 'صديق قديم', '🅱️', 'gemischt'],
    ['kein Artikel', 'بدون أداة', 'mit altem Brot', 'بخبز قديم', '🆎', 'stark: wie der-Artikel'],
    ['viele / einige + Plural', 'كثير / بعض + جمع', 'viele alte Autos', 'سيارات قديمة كثيرة', '🔢', 'stark'],
    ['alle / beide + Plural', 'كل / كلا + جمع', 'alle alten Autos', 'كل السيارات القديمة', '♾️', 'schwach'],
    ['zwei Adjektive', 'صفتان', 'ein großes helles Zimmer', 'غرفة كبيرة مضيئة', '👯', 'gleiche Endung']
  ],
  praepHinweis: 'حيلة سريعة: إذا أظهرت الكلمة التي قبل الصفة الحالة (dies-er، jed-es، all-e) فالصفة «ترتاح» وتأخذ -e / -en. إذا لم تُظهرها (viele، zwei، لا شيء) فالصفة تعمل كأداة وتأخذ النهاية القويّة.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Endung passt?', ar: 'أيّ نهاية مناسبة؟', niveau: 'C1', items: [
      { s: 'Alle neu___ Mitarbeiter müssen das Formular ausfüllen.', o: ['en', 'e', 'er'], a: 0, w: 'nach alle: schwach -en.' },
      { s: 'Viele neu___ Mitarbeiter kommen aus dem Ausland.', o: ['e', 'en', 'er'], a: 0, w: 'nach viele: stark -e.' },
      { s: 'Mit einigen gut___ Freunden fahre ich ans Meer.', o: ['en', 'e', 'em'], a: 0, w: 'Dativ Plural: -en.' },
      { s: 'Beide klein___ Kinder schlafen schon.', o: ['en', 'e', 'er'], a: 0, w: 'nach beide: schwach -en.' },
      { s: 'Trotz schlecht___ Wetters gingen wir spazieren.', o: ['en', 'es', 'er'], a: 0, w: 'Genitiv maskulin/neutral ohne Artikel: -en.' },
      { s: 'Was für ein schön___ Garten!', o: ['er', 'e', 'en'], a: 0, w: 'ein + maskulin Nominativ: -er.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Adjektiv als Nomen', ar: 'الصفة كاسم', niveau: 'C1', items: [
      { s: 'Ein ___ von mir ist Arzt.', o: ['Bekannter', 'Bekannte', 'Bekannten'], a: 0, w: 'ein + maskulin: Bekannter.' },
      { s: 'Der ___ hat das Formular verloren.', o: ['Angestellte', 'Angestellter', 'Angestellten'], a: 0, w: 'der + maskulin: Angestellte.' },
      { s: 'Viele ___ suchen Arbeit.', o: ['Arbeitslose', 'Arbeitslosen', 'Arbeitsloser'], a: 0, w: 'nach viele: stark.' },
      { s: 'Ich habe etwas ___ gehört.', o: ['Interessantes', 'Interessante', 'Interessanten'], a: 0, w: 'etwas + stark neutral.' },
      { s: 'Die Regel gilt für alle ___.', o: ['Erwachsenen', 'Erwachsene', 'Erwachsener'], a: 0, w: 'nach alle: schwach -en.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze die Endung', ar: 'أكمل النهاية', niveau: 'C1', items: [
      { s: 'Jed___ neue Kollege bekommt einen Schlüssel.', a: ['er'], w: 'jeder (Nominativ maskulin).' },
      { s: 'Wir wohnen in einem schön___ alten Haus.', a: ['en'], w: 'Dativ nach einem: -en.' },
      { s: 'Mehrere wichtig___ Briefe sind angekommen.', a: ['e'], w: 'nach mehrere: stark -e.' },
      { s: 'Diese alt___ Dokumente wurden gelöscht.', a: ['en'], w: 'nach diese (Plural): schwach -en.' },
      { s: 'Er trinkt gern kalt___ Wasser.', a: ['es'], w: 'ohne Artikel, neutral Akkusativ: -es.' },
      { s: 'Das ist nichts Neu___.', a: ['es'], w: 'nichts + -es.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'C1', items: [
      { w: ['Alle', 'neuen', 'Studenten', 'haben', 'eine', 'Einführung'], p: '.', alt: [], ar: 'كل الطلّاب الجدد لديهم مقدّمة تعريفية.', g: 'alle + -en.' },
      { w: ['Er', 'hat', 'viele', 'gute', 'Ideen'], p: '.', alt: [], ar: 'عنده أفكار جيّدة كثيرة.', g: 'viele + -e.' },
      { w: ['Ein', 'Bekannter', 'hat', 'mir', 'geholfen'], p: '.', alt: [], ar: 'أحد معارفي ساعدني.', g: 'ein + Bekannter.' },
      { w: ['Sie', 'wohnt', 'in', 'einem', 'großen', 'hellen', 'Zimmer'], p: '.', alt: [], ar: 'تسكن في غرفة كبيرة مضيئة.', g: 'zwei Adjektive: gleiche Endung.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'أين الخطأ؟', niveau: 'C1', items: [
      { s: 'Alle neue Regeln gelten ab Montag.', f: 1, k: 'neuen', w: 'nach alle: -en.' },
      { s: 'Ich habe viele neuen Freunde gefunden.', f: 3, k: 'neue', w: 'nach viele: -e.' },
      { s: 'Ein Deutsche hat mir den Weg gezeigt.', f: 1, k: 'Deutscher', w: 'ein + maskulin: Deutscher.' },
      { s: 'Sie trinkt gern heißem Tee.', f: 3, k: 'heißen', w: 'Akkusativ maskulin ohne Artikel: -en.' },
      { s: 'Gibt es etwas Neue?', f: 3, k: 'Neues?', w: 'etwas + Neues.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Der erste Arbeitstag', ar: 'أوّل يوم عمل', niveau: 'C1', stimme: 'w',
      saetze: [
        'An meinem ersten Arbeitstag haben mich alle neuen Kollegen herzlich begrüßt.',
        'Jeder neue Mitarbeiter bekommt bei uns einen erfahrenen Kollegen als Paten.',
        'Mein Pate ist ein freundlicher älterer Herr, der schon seit zwanzig Jahren hier arbeitet.',
        'Er hat mir viele nützliche Tipps gegeben und mir einige wichtige Kunden vorgestellt.',
        'Am Abend hatte ich das Gefühl, dass ich an diesem Tag etwas Wichtiges gelernt habe.'
      ],
      fragen: [
        { s: 'Wie wurde die Frau empfangen?', o: ['herzlich von allen Kollegen', 'nur vom Chef', 'gar nicht'], a: 0, w: 'alle neuen Kollegen.' },
        { s: 'Was bekommt jeder neue Mitarbeiter?', o: ['einen Paten', 'ein Auto', 'einen Laptop'], a: 0, w: 'Pate.' },
        { s: 'Wer ist ihr Pate?', o: ['ein älterer Herr', 'eine junge Frau', 'der Chef'], a: 0, w: 'freundlicher älterer Herr.' },
        { s: 'Was hat der Pate gemacht?', o: ['Er hat Tipps gegeben und Kunden vorgestellt.', 'Er hat ihr Büro eingerichtet.', 'Er hat sie nach Hause gefahren.'], a: 0, w: 'Tipps und Kunden.' }
      ] },
    { id: 'h2', titel: 'Eine Wohnungsanzeige', ar: 'إعلان شقّة', niveau: 'C1', stimme: 'm',
      saetze: [
        'Zu vermieten: schöne helle Dreizimmerwohnung in ruhiger Lage.',
        'Beide großen Zimmer haben einen Balkon mit herrlichem Blick auf den Park.',
        'Die Küche ist mit mehreren modernen Geräten ausgestattet.',
        'Die Wohnung eignet sich für Familien mit kleinen Kindern, aber auch für Berufstätige.',
        'Interessierte melden sich bitte bis Freitag bei der Hausverwaltung.'
      ],
      fragen: [
        { s: 'Wie ist die Lage der Wohnung?', o: ['ruhig', 'laut', 'im Zentrum'], a: 0, w: 'ruhiger Lage.' },
        { s: 'Was haben beide großen Zimmer?', o: ['einen Balkon', 'eine Küche', 'einen Garten'], a: 0, w: 'Balkon.' },
        { s: 'Wie ist die Küche ausgestattet?', o: ['mit modernen Geräten', 'ohne Geräte', 'mit alten Möbeln'], a: 0, w: 'mehreren modernen Geräten.' },
        { s: 'Bis wann sollen sich Interessierte melden?', o: ['bis Freitag', 'bis Montag', 'sofort'], a: 0, w: 'Freitag.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'dieses neu___ Handy (Nom.)', o: ['e', 'es', 'en'], a: 0, w: 'schwach.' },
    { typ: 'mc', s: 'ein neu___ Handy (Nom.)', o: ['es', 'e', 'en'], a: 0, w: 'gemischt: -es.' },
    { typ: 'mc', s: 'viele klein___ Läden', o: ['e', 'en', 'er'], a: 0, w: 'stark.' },
    { typ: 'mc', s: 'alle klein___ Läden', o: ['en', 'e', 'er'], a: 0, w: 'schwach.' },
    { typ: 'mc', s: 'mit mehreren alt___ Freunden', o: ['en', 'e', 'em'], a: 0, w: 'Dativ Plural.' },
    { typ: 'mc', s: 'zwei groß___ Koffer', o: ['e', 'en', 'er'], a: 0, w: 'nach Zahl: stark.' },
    { typ: 'mc', s: 'wegen stark___ Verkehrs', o: ['en', 'es', 'er'], a: 0, w: 'Genitiv ohne Artikel.' },
    { typ: 'mc', s: 'mit frisch___ Milch', o: ['er', 'en', 'e'], a: 0, w: 'Dativ feminin ohne Artikel.' },
    { typ: 'mc', s: 'Plural von „ein Bekannter“ ohne Artikel:', o: ['Bekannte', 'Bekannten', 'Bekannter'], a: 0, w: 'Bekannte.' },
    { typ: 'mc', s: 'die beiden ___ (Verwandter, Plural)', o: ['Verwandten', 'Verwandte', 'Verwandter'], a: 0, w: 'schwach.' },
    { typ: 'mc', s: 'nichts ___ (wichtig)', o: ['Wichtiges', 'Wichtige', 'Wichtigen'], a: 0, w: 'nichts + -es.' },
    { typ: 'mc', s: 'manch ein jung___ Mann', o: ['er', 'e', 'en'], a: 0, w: 'wie ein.' },
    { typ: 'luecke', s: 'Jede gut___ Idee zählt.', a: ['e'], w: 'schwach.' },
    { typ: 'luecke', s: 'Einige jung___ Leute warten draußen.', a: ['e'], w: 'stark.' },
    { typ: 'luecke', s: 'Beide alt___ Damen lachten.', a: ['en'], w: 'schwach.' },
    { typ: 'luecke', s: 'Er wohnt in einem klein___ Dorf.', a: ['en'], w: 'Dativ: -en.' },
    { typ: 'luecke', s: 'Ich brauche warm___ Kleidung.', a: ['e'], w: 'Akk. feminin ohne Artikel.' },
    { typ: 'luecke', s: 'Ein Angestellt___ hat angerufen.', a: ['er'], w: 'ein Angestellter.' },
    { typ: 'luecke', s: 'Trotz groß___ Mühe hat er es nicht geschafft.', a: ['er'], w: 'Genitiv feminin: großer Mühe.' },
    { typ: 'luecke', s: 'Wir haben etwas Schön___ erlebt.', a: ['es'], w: 'etwas Schönes.' }
  ]
};
