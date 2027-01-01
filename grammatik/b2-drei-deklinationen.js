/* Grammatiktrainer – Modul Drei Deklinationen (B2)
   Artikelwörter: Typ 1 wie der (dieser, jeder, welcher, mancher, jener, alle), Typ 2 wie ein (kein, mein …), Typ 3 ohne Artikel; Signalendung: Wer zeigt den Kasus? */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-drei-deklinationen'] = {
  id: 'b2-drei-deklinationen', titel: 'Drei Deklinationen', ar: 'أنواع التصريف الثلاثة للصفة', niveau: 'B2',
  intro: 'نهاية الصفة تتبع قاعدة واحدة بسيطة: يجب أن تظهر «إشارة الحالة» (r, e, s, n, m) مرّة واحدة قبل الاسم. إذا أظهرتها الأداة (der, dieser)، تأخذ الصفة -e أو -en فقط. إذا لم تظهرها الأداة (ein, mein في بعض الحالات) أو لا توجد أداة، تأخذ الصفة الإشارة بنفسها.',
  tabVerben: ['🧬', 'كلمات الأداة'],
  tabPraep: ['🚦', 'إشارة الحالة'],
  verbenTitel: 'Artikelwörter und ihr Typ',
  verbenAr: 'كلمات الأداة ونوع تصريفها',
  verbenText: 'العمود الثالث يبيّن النوع.',
  verbenSuche: 'Wort suchen … · ابحث عن كلمة',
  praepTitel: 'Wer zeigt den Kasus?',
  praepAr: 'من يُظهر حالة الإعراب؟',
  praepSvg: 'adj-na',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى نهايات الصفات. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Das Prinzip', ar: 'الفكرة الأساسية', svg: 'adj-na',
      text: 'كلّ مجموعة اسمية تُظهر الحالة مرّة واحدة بإشارة واضحة: der (r)، die (e)، das (s)، den (n)، dem (m). من يحمل الإشارة؟ الأداة أو الصفة، وليس الاثنان معًا.',
      bsp: [['**der** alt**e** Mann – ein alt**er** Mann – alt**er** Wein', 'الرجل العجوز – رجل عجوز – نبيذ قديم'],
            ['**das** neu**e** Auto – ein neu**es** Auto – neu**es** Brot', 'السيّارة الجديدة – سيّارة جديدة – خبز طازج']] },
    { titel: 'Typ 1: nach der, dieser, jeder …', ar: 'النوع 1: بعد der وdieser وjeder', svg: '',
      text: 'الأداة تحمل الإشارة دائمًا، فالصفة تأخذ -e (في Nominativ المفرد وAkkusativ للمؤنّث والمحايد) أو -en (في كلّ مكان آخر). بنفس الطريقة: dieser، jener، jeder، welcher، mancher، alle، beide.',
      bsp: [['Ich kaufe **diesen** schwarz**en** Mantel.', 'أشتري هذا المعطف الأسود.'],
            ['**Jedes** klein**e** Kind braucht Liebe.', 'كلّ طفل صغير يحتاج إلى حبّ.'],
            ['**Alle** neu**en** Mitarbeiter haben einen Kurs.', 'كلّ الموظّفين الجدد عندهم دورة.']] },
    { titel: 'Typ 2: nach ein, kein, mein …', ar: 'النوع 2: بعد ein وkein وmein', svg: '',
      text: 'في ثلاث حالات ليس للأداة نهاية: ein (مذكّر Nominativ)، ein (محايد Nominativ وAkkusativ). هنا تأخذ الصفة الإشارة: -er / -es. في باقي الحالات مثل النوع 1.',
      bsp: [['Das ist **ein** gut**er** Film.', 'هذا فيلم جيّد.'],
            ['Wir haben **ein** groß**es** Haus.', 'عندنا بيت كبير.'],
            ['Ich habe **keinen** gut**en** Film gesehen.', 'لم أشاهد فيلمًا جيّدًا.']] },
    { titel: 'Typ 3: ohne Artikel', ar: 'النوع 3: بدون أداة', svg: '',
      text: 'إذا لم توجد أداة، تحمل الصفة الإشارة بنفسها (مثل نهايات der/die/das). استثناء: Genitiv المذكّر والمحايد -en (wegen schlechten Wetters). وكذلك بعد الأرقام وviele وeinige وmehrere.',
      bsp: [['Ich trinke gern heiß**en** Tee.', 'أحبّ شرب الشاي الساخن.'],
            ['Mit frisch**er** Milch schmeckt es besser.', 'بالحليب الطازج طعمه أفضل.'],
            ['Wir haben **viele** nett**e** Leute kennengelernt.', 'تعرّفنا على كثير من الناس اللطفاء.']] },
    { titel: 'Mehrere Adjektive', ar: 'أكثر من صفة', svg: '',
      text: 'إذا جاءت صفتان أو أكثر، تأخذ كلّها نفس النهاية.',
      bsp: [['ein schön**es**, groß**es** Zimmer', 'غرفة جميلة كبيرة'],
            ['mit dem neu**en** rot**en** Auto', 'بالسيّارة الحمراء الجديدة']] }
  ],

  tabellen: [
    { titel: 'Typ 1 (der, dieser) und Typ 2 (ein, mein)', ar: 'النوع 1 والنوع 2',
      kopf: ['Kasus', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nom.', 'der alte / ein alter', 'die alte / eine alte', 'das alte / ein altes', 'die alten / meine alten'], ['Akk.', 'den alten / einen alten', 'die alte / eine alte', 'das alte / ein altes', 'die alten / meine alten'], ['Dat.', 'dem alten / einem alten', 'der alten / einer alten', 'dem alten / einem alten', 'den alten / meinen alten'], ['Gen.', 'des alten / eines alten', 'der alten / einer alten', 'des alten / eines alten', 'der alten / meiner alten']] },
    { titel: 'Typ 3 (ohne Artikel)', ar: 'النوع 3: بدون أداة',
      kopf: ['Kasus', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nom.', 'alter Wein', 'frische Milch', 'kaltes Wasser', 'alte Freunde'], ['Akk.', 'alten Wein', 'frische Milch', 'kaltes Wasser', 'alte Freunde'], ['Dat.', 'altem Wein', 'frischer Milch', 'kaltem Wasser', 'alten Freunden'], ['Gen.', 'alten Weines', 'frischer Milch', 'kalten Wassers', 'alter Freunde']] }
  ],

  // [Wort, Arabisch, Typ, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['der / die / das', 'أداة التعريف', 'Typ 1', 'Der **neue** Kollege ist nett.', 'الزميل الجديد لطيف.'],
      ['dieser', 'هذا', 'Typ 1', 'Dieses **rote** Kleid gefällt mir.', 'هذا الفستان الأحمر يعجبني.'],
      ['ein / eine', 'أداة التنكير', 'Typ 2', 'Er hat ein **neues** Handy.', 'عنده هاتف جديد.'],
      ['kein', 'لا / ليس', 'Typ 2', 'Ich habe keinen **guten** Stift.', 'ليس عندي قلم جيّد.'],
      ['mein, dein …', 'ضمائر الملكية', 'Typ 2', 'Das ist mein **bester** Freund.', 'هذا أفضل صديق لي.'],
      ['ohne Artikel', 'بدون أداة', 'Typ 3', 'Ich trinke **kaltes** Wasser.', 'أشرب ماءً باردًا.']
    ],
    b2: [
      ['jeder', 'كلّ', 'Typ 1', 'Jeder **gute** Lehrer hat Geduld.', 'كلّ معلّم جيّد عنده صبر.'],
      ['welcher', 'أيّ', 'Typ 1', 'Welchen **neuen** Film hast du gesehen?', 'أيّ فيلم جديد شاهدت؟'],
      ['mancher', 'بعض', 'Typ 1', 'Manche **alten** Häuser sind sehr schön.', 'بعض البيوت القديمة جميلة جدًّا.'],
      ['alle / beide', 'كلّ / كلا', 'Typ 1', 'Alle **neuen** Studenten müssen sich anmelden.', 'كلّ الطلّاب الجدد يجب أن يسجّلوا.'],
      ['viele / einige', 'كثير / بعض', 'Typ 3', 'Ich habe viele **nette** Leute getroffen.', 'قابلت كثيرًا من الناس اللطفاء.'],
      ['Zahlen', 'أرقام', 'Typ 3', 'Sie hat zwei **kleine** Kinder.', 'عندها طفلان صغيران.'],
      ['Genitiv ohne Artikel', 'Genitiv بدون أداة', 'Typ 3 (-en)', 'wegen **schlechten** Wetters', 'بسبب الطقس السيّئ'],
      ['etwas / nichts + Adjektiv', 'شيء / لا شيء', 'Nomen, -es', 'Ich wünsche dir alles **Gute**.', 'أتمنّى لك كلّ خير.']
    ]
  },

  // [Fall, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Artikel zeigt Kasus', 'الأداة تحمل الإشارة', 'der alte Mann', 'الرجل العجوز', '🟢', 'Adjektiv: -e / -en'],
    ['ein ohne Endung', 'ein بدون نهاية', 'ein alter Mann, ein neues Haus', 'رجل عجوز، بيت جديد', '🟡', 'Adjektiv: -er / -es'],
    ['kein Artikel', 'لا توجد أداة', 'alter Wein, frische Milch', 'نبيذ قديم، حليب طازج', '🔴', 'Adjektiv wie der/die/das'],
    ['Genitiv ohne Artikel', 'Genitiv بدون أداة', 'trotz starken Regens', 'رغم المطر الشديد', '⚠️', 'mask./neutr.: -en'],
    ['nach viele, einige, Zahlen', 'بعد viele والأرقام', 'viele junge Leute', 'كثير من الشباب', '🔢', 'wie ohne Artikel']
  ],
  praepHinweis: 'اسأل نفسك: هل الأداة قبل الصفة تُظهر الحالة (r, e, s, n, m)؟ نعم ← -e أو -en. لا ← الصفة تأخذ الإشارة.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Typ 1 oder Typ 2?', ar: 'النوع 1 أم 2؟', niveau: 'B2', items: [
      { s: 'Das ist ein sehr gut___ Buch.', o: ['es', 'e', 'en'], a: 0, w: 'ein ohne Endung ← -es.' },
      { s: 'Das ist das gut___ Buch.', o: ['e', 'es', 'en'], a: 0, w: 'das zeigt Kasus ← -e.' },
      { s: 'Wir suchen einen groß___ Tisch.', o: ['en', 'er', 'e'], a: 0, w: 'einen zeigt Kasus ← -en.' },
      { s: 'Dort steht ein alt___ Mann.', o: ['er', 'e', 'en'], a: 0, w: 'ein ohne Endung ← -er.' },
      { s: 'Ich wohne in dieser klein___ Stadt.', o: ['en', 'e', 'er'], a: 0, w: 'Dativ ← -en.' },
      { s: 'Jedes neu___ Handy ist teuer.', o: ['e', 'es', 'en'], a: 0, w: 'jedes zeigt Kasus ← -e.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ohne Artikel', ar: 'بدون أداة', niveau: 'B2', items: [
      { s: 'Ich trinke gern schwarz___ Kaffee. (Akk.)', a: ['en'], w: 'den → -en.' },
      { s: 'Frisch___ Brot schmeckt am besten. (Nom.)', a: ['es'], w: 'das → -es.' },
      { s: 'Sie kocht mit frisch___ Gemüse. (Dat.)', a: ['em'], w: 'dem → -em.' },
      { s: 'Ich brauche heiß___ Wasser. (Akk.)', a: ['es'], w: 'das → -es.' },
      { s: 'Wir haben nett___ Nachbarn. (Plural Akk.)', a: ['e'], w: 'die → -e.' },
      { s: 'trotz stark___ Regens (Gen.)', a: ['en'], w: 'Genitiv mask. ← -en.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'Welche Endung?', ar: 'أيّ نهاية؟', niveau: 'B2', items: [
      { s: 'Mit meinem best___ Freund fahre ich ans Meer.', o: ['en', 'em', 'er'], a: 0, w: 'meinem zeigt Kasus ← -en.' },
      { s: 'Sie hat viele interessant___ Ideen.', o: ['e', 'en', 'er'], a: 0, w: 'viele ← wie ohne Artikel: -e.' },
      { s: 'Alle neu___ Kollegen kommen heute.', o: ['en', 'e', 'er'], a: 0, w: 'alle ← Typ 1: -en.' },
      { s: 'Das Zimmer hat zwei groß___ Fenster.', o: ['e', 'en', 'es'], a: 0, w: 'Zahl ← -e.' },
      { s: 'Welches schön___ Bild meinst du?', o: ['e', 'es', 'en'], a: 0, w: 'welches zeigt Kasus ← -e.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Ich', 'trinke', 'morgens', 'heißen', 'Tee'], p: '.', alt: [], ar: 'أشرب صباحًا شايًا ساخنًا.', g: 'ohne Artikel: heißen.' },
      { w: ['Das', 'ist', 'ein', 'sehr', 'teures', 'Restaurant'], p: '.', alt: [], ar: 'هذا مطعم غالٍ جدًّا.', g: 'ein teures.' },
      { w: ['Alle', 'neuen', 'Studenten', 'bekommen', 'eine', 'Karte'], p: '.', alt: [], ar: 'كلّ الطلّاب الجدد يحصلون على بطاقة.', g: 'alle neuen.' },
      { w: ['Wir', 'haben', 'viele', 'nette', 'Leute', 'kennengelernt'], p: '.', alt: [], ar: 'تعرّفنا على كثير من الناس اللطفاء.', g: 'viele nette.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Das ist ein neue Auto.', f: 3, k: 'neues', w: 'ein ohne Endung ← -es.' },
      { s: 'Ich trinke gern kalte Wasser.', f: 3, k: 'kaltes', w: 'ohne Artikel, neutral ← -es.' },
      { s: 'Der alter Mann wohnt allein.', f: 1, k: 'alte', w: 'der zeigt Kasus ← -e.' },
      { s: 'Alle neue Mitarbeiter haben einen Kurs.', f: 1, k: 'neuen', w: 'alle ← -en.' },
      { s: 'Wir sprechen mit einem netter Kollegen.', f: 4, k: 'netten', w: 'einem zeigt Kasus ← -en.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Auf dem Markt', ar: 'في السوق', niveau: 'B2', stimme: 'w',
      saetze: [
        'Jeden Samstag gehe ich auf den **großen** Wochenmarkt in Linden.',
        'Dort gibt es **frisches** Obst, **grünes** Gemüse und **leckeren** Käse.',
        'Ein **alter** Bauer verkauft dort die besten Tomaten der Stadt.',
        'Ich kaufe immer bei dieser **netten** Frau am Blumenstand.',
        'Mit **vollen** Taschen fahre ich dann nach Hause.'
      ],
      fragen: [
        { s: 'Wann geht die Frau auf den Markt?', o: ['jeden Samstag', 'jeden Montag', 'jeden Tag'], a: 0, w: 'jeden Samstag.' },
        { s: 'Was gibt es auf dem Markt?', o: ['Obst, Gemüse und Käse', 'nur Blumen', 'Kleidung'], a: 0, w: 'Obst, Gemüse, Käse.' },
        { s: 'Wer verkauft die besten Tomaten?', o: ['ein alter Bauer', 'eine junge Frau', 'ein Kind'], a: 0, w: 'ein alter Bauer.' },
        { s: 'Wo kauft sie immer?', o: ['am Blumenstand', 'beim Bäcker', 'im Supermarkt'], a: 0, w: 'am Blumenstand.' }
      ] },
    { id: 'h2', titel: 'Die neue Wohnung', ar: 'الشقّة الجديدة', niveau: 'B2', stimme: 'm',
      saetze: [
        'Wir haben endlich eine **neue** Wohnung gefunden.',
        'Sie hat drei **helle** Zimmer und einen **kleinen** Balkon.',
        'Das **große** Wohnzimmer gefällt meiner Frau besonders gut.',
        'Alle **alten** Möbel haben wir verkauft.',
        'Jetzt suchen wir einen **bequemen** Sessel und ein **neues** Sofa.'
      ],
      fragen: [
        { s: 'Wie viele Zimmer hat die Wohnung?', o: ['drei', 'zwei', 'vier'], a: 0, w: 'drei helle Zimmer.' },
        { s: 'Was gefällt der Frau besonders?', o: ['das große Wohnzimmer', 'der Balkon', 'die Küche'], a: 0, w: 'das große Wohnzimmer.' },
        { s: 'Was haben sie mit den alten Möbeln gemacht?', o: ['verkauft', 'mitgenommen', 'verschenkt'], a: 0, w: 'verkauft.' },
        { s: 'Was suchen sie jetzt?', o: ['einen Sessel und ein Sofa', 'einen Tisch', 'ein Bett'], a: 0, w: 'Sessel und Sofa.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Das ist ein klug___ Kind.', o: ['es', 'e', 'en'], a: 0, w: 'ein ← -es.' },
    { typ: 'mc', s: 'Das klug___ Kind weiß die Antwort.', o: ['e', 'es', 'en'], a: 0, w: 'das ← -e.' },
    { typ: 'mc', s: 'Ich suche einen billig___ Flug.', o: ['en', 'er', 'e'], a: 0, w: 'einen ← -en.' },
    { typ: 'mc', s: 'Dort wohnt ein nett___ Nachbar.', o: ['er', 'e', 'en'], a: 0, w: 'ein ← -er.' },
    { typ: 'mc', s: 'Ich trinke gern grün___ Tee.', o: ['en', 'er', 'e'], a: 0, w: 'ohne Artikel Akk. ← -en.' },
    { typ: 'mc', s: 'Frisch___ Obst ist gesund.', o: ['es', 'e', 'en'], a: 0, w: 'ohne Artikel neutral ← -es.' },
    { typ: 'mc', s: 'mit kalt___ Milch', o: ['er', 'em', 'e'], a: 0, w: 'ohne Artikel Dat. fem. ← -er.' },
    { typ: 'mc', s: 'Alle klein___ Kinder spielen draußen.', o: ['en', 'e', 'er'], a: 0, w: 'alle ← -en.' },
    { typ: 'mc', s: 'Viele jung___ Leute suchen Arbeit.', o: ['e', 'en', 'er'], a: 0, w: 'viele ← -e.' },
    { typ: 'mc', s: 'Welchen neu___ Film hast du gesehen?', o: ['en', 'e', 'er'], a: 0, w: 'welchen ← -en.' },
    { typ: 'mc', s: 'trotz schlecht___ Wetters', o: ['en', 'es', 'em'], a: 0, w: 'Genitiv ohne Artikel ← -en.' },
    { typ: 'mc', s: 'Sie hat zwei süß___ Katzen.', o: ['e', 'en', 'es'], a: 0, w: 'Zahl ← -e.' },
    { typ: 'luecke', s: 'Das ist mein neu___ Fahrrad.', a: ['es'], w: 'mein (neutr.) ← -es.' },
    { typ: 'luecke', s: 'Ich wohne in einem alt___ Haus.', a: ['en'], w: 'einem ← -en.' },
    { typ: 'luecke', s: 'Der jung___ Mann ist mein Bruder.', a: ['e'], w: 'der ← -e.' },
    { typ: 'luecke', s: 'Ich esse gern warm___ Suppe.', a: ['e'], w: 'ohne Artikel fem. Akk. ← -e.' },
    { typ: 'luecke', s: 'Sie trinkt nur still___ Wasser.', a: ['es'], w: 'ohne Artikel neutr. ← -es.' },
    { typ: 'luecke', s: 'Diese rot___ Schuhe sind teuer.', a: ['en'], w: 'Plural nach diese ← -en.' },
    { typ: 'luecke', s: 'mit gut___ Freunden (ohne Artikel)', a: ['en'], w: 'Dativ Plural ← -en.' },
    { typ: 'luecke', s: 'Er hat kein eigen___ Auto.', a: ['es'], w: 'kein (neutr. Akk.) ← -es.' }
  ]
};
