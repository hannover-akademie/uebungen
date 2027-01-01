/* Grammatiktrainer – Modul Adjektivdeklination (B2)
   Besonderheiten: -el/-er (dunkle, teure), hoch → hohe, unveränderliche Adjektive (lila, rosa, Berliner), nominalisierte Adjektive (der Deutsche / ein Deutscher, die Bekannte, der Angestellte), Adjektive nach Pronomen (wir Deutschen, ich Armer) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-adjektivdeklination'] = {
  id: 'b2-adjektivdeklination', titel: 'Adjektivdeklination', ar: 'تصريف الصفات: حالات خاصّة', niveau: 'B2',
  intro: 'بعد أن عرفت أنواع التصريف الثلاثة، نتعلّم في B2 الحالات الخاصّة: صفات تفقد حرفًا (dunkel → die dunkle Nacht)، صفات لا تتغيّر (ein lila Kleid، der Kölner Dom)، وصفات تصبح أسماء وتُصرَّف مثل الصفة: der Deutsche / ein Deutscher، die Angestellte.',
  tabVerben: ['🎨', 'أمثلة'],
  tabPraep: ['⚠️', 'حالات خاصّة'],
  verbenTitel: 'Adjektive und nominalisierte Adjektive',
  verbenAr: 'صفات وصفات تحوّلت إلى أسماء',
  verbenText: 'العمود الثالث يبيّن القاعدة.',
  verbenSuche: 'Wort suchen … · ابحث عن كلمة',
  praepTitel: 'Besonderheiten',
  praepAr: 'خصائص مهمّة',
  praepSvg: 'adj-dat',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى الصفات والأسماء المصنوعة من صفات. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: '-el und -er', ar: 'صفات تنتهي بـ -el و-er', svg: '',
      text: 'صفات على -el تفقد e دائمًا: dunkel → die dunkle Farbe. صفات على -er بعد au أو eu تفقد e غالبًا: teuer → ein teures Auto، sauer → saure Milch.',
      bsp: [['Sie trägt einen **dunklen** Mantel.', 'هي ترتدي معطفًا داكنًا.'],
            ['Das ist ein sehr **teures** Restaurant.', 'هذا مطعم غالٍ جدًّا.'],
            ['Eine **flexible** Arbeitszeit ist praktisch.', 'وقت العمل المرن عمليّ.']] },
    { titel: 'hoch → hohe', ar: 'hoch ← hohe', svg: '',
      text: 'hoch يصبح hoh- قبل الاسم: ein hohes Gebäude، die hohen Preise. لكن: Das Gebäude ist hoch.',
      bsp: [['Der Burj Khalifa ist ein sehr **hohes** Gebäude.', 'برج خليفة مبنى عالٍ جدًّا.'],
            ['Viele klagen über die **hohen** Mieten.', 'كثيرون يشتكون من الإيجارات المرتفعة.']] },
    { titel: 'Unveränderliche Adjektive', ar: 'صفات لا تتغيّر', svg: '',
      text: 'بعض الألوان الأجنبية لا تتغيّر: lila، rosa، beige، orange (في الكلام أحيانًا تتغيّر). وكذلك الصفات من أسماء المدن بـ -er: der Kölner Dom، in der Berliner Straße.',
      bsp: [['Sie hat ein **lila** Kleid gekauft.', 'اشترت فستانًا بنفسجيًّا.'],
            ['Wir besuchen den **Kölner** Dom.', 'نزور كاتدرائية كولونيا.'],
            ['Kennst du das **Hamburger** Hafenfest?', 'هل تعرف مهرجان ميناء هامبورغ؟']] },
    { titel: 'Nominalisierte Adjektive', ar: 'صفات تحوّلت إلى أسماء', svg: '',
      text: 'بعض الصفات والأسماء المصنوعة من Partizip تُستخدم كأسماء بحرف كبير، لكنّها تُصرَّف مثل الصفة: der Deutsche / ein Deutscher، die Deutsche / eine Deutsche، die Deutschen. وكذلك: der Bekannte، der Verwandte، der Erwachsene، der Angestellte، der Jugendliche، der Kranke، der Arbeitslose.',
      bsp: [['Mein Nachbar ist **ein Deutscher**, seine Frau ist **Ägypterin**.', 'جاري ألماني، وزوجته مصرية.'],
            ['Ich habe **einen Bekannten** getroffen.', 'قابلت أحد معارفي.'],
            ['**Die Angestellten** bekommen mehr Urlaub.', 'الموظّفون يحصلون على إجازة أكثر.']] },
    { titel: 'Nach Pronomen', ar: 'بعد الضمائر', svg: '',
      text: 'بعد ضمائر الشخص تُصرَّف الصفة غالبًا مثل النوع 1 في الجمع: wir Deutschen، ihr Jugendlichen. وفي المفرد: ich Armer (بدون أداة).',
      bsp: [['Wir **Ägypter** trinken gern Tee.', 'نحن المصريين نحبّ شرب الشاي.'],
            ['Für euch **Jugendlichen** gibt es einen Rabatt.', 'لكم أيّها الشباب يوجد تخفيض.']] }
  ],

  tabellen: [
    { titel: 'Nominalisiertes Adjektiv: der Deutsche', ar: 'الصفة كاسم: der Deutsche',
      kopf: ['Kasus', 'mit der', 'mit ein', 'Plural'],
      zeilen: [['Nom.', 'der Deutsche / die Deutsche', 'ein Deutscher / eine Deutsche', 'die Deutschen / Deutsche'], ['Akk.', 'den Deutschen / die Deutsche', 'einen Deutschen / eine Deutsche', 'die Deutschen / Deutsche'], ['Dat.', 'dem Deutschen / der Deutschen', 'einem Deutschen / einer Deutschen', 'den Deutschen / Deutschen'], ['Gen.', 'des Deutschen / der Deutschen', 'eines Deutschen / einer Deutschen', 'der Deutschen / Deutscher']] },
    { titel: 'Besondere Adjektive', ar: 'صفات خاصّة',
      kopf: ['Adjektiv', 'vor dem Nomen', 'Beispiel'],
      zeilen: [['dunkel', 'dunkl-', 'ein dunkles Zimmer'], ['flexibel', 'flexibl-', 'flexible Zeiten'], ['teuer', 'teur-', 'eine teure Uhr'], ['sauer', 'saur-', 'saure Gurken'], ['hoch', 'hoh-', 'ein hoher Berg'], ['lila / rosa', 'unverändert', 'ein rosa Pullover'], ['Berliner / Kölner', 'unverändert', 'die Berliner Mauer']] }
  ],

  // [Wort, Arabisch, Regel, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['dunkel', 'داكن', '-el → -l-', 'Ich mag **dunkle** Schokolade.', 'أحبّ الشوكولاتة الداكنة.'],
      ['teuer', 'غالٍ', '-er → -r-', 'Das ist ein **teures** Hotel.', 'هذا فندق غالٍ.'],
      ['hoch', 'عالٍ', 'hoch → hoh-', 'Wir wohnen in einem **hohen** Haus.', 'نسكن في بيت عالٍ.'],
      ['der Deutsche', 'الألماني', 'wie Adjektiv', 'Ein **Deutscher** hat mir den Weg gezeigt.', 'دلّني ألمانيّ على الطريق.'],
      ['der Bekannte', 'أحد المعارف', 'wie Adjektiv', 'Das ist eine **Bekannte** von mir.', 'هذه إحدى معارفي.'],
      ['rosa', 'وردي', 'unverändert', 'Sie trägt eine **rosa** Bluse.', 'ترتدي بلوزة وردية.']
    ],
    b2: [
      ['der Angestellte', 'الموظّف', 'wie Adjektiv', 'Alle **Angestellten** haben eine Prämie bekommen.', 'حصل كلّ الموظّفين على مكافأة.'],
      ['der Verwandte', 'القريب', 'wie Adjektiv', 'Wir haben viele **Verwandte** in Alexandria.', 'لنا أقارب كثيرون في الإسكندرية.'],
      ['der Erwachsene', 'البالغ', 'wie Adjektiv', 'Der Eintritt kostet für **Erwachsene** zehn Euro.', 'الدخول للبالغين بعشرة يورو.'],
      ['der Jugendliche', 'الشابّ المراهق', 'wie Adjektiv', 'Viele **Jugendliche** suchen einen Ausbildungsplatz.', 'كثير من الشباب يبحثون عن مكان تدريب مهني.'],
      ['der Arbeitslose', 'العاطل', 'wie Adjektiv', 'Die Zahl der **Arbeitslosen** ist gesunken.', 'انخفض عدد العاطلين.'],
      ['flexibel', 'مرن', '-el → -l-', 'Wir bieten **flexible** Arbeitszeiten.', 'نقدّم أوقات عمل مرنة.'],
      ['Kölner', 'من كولونيا', 'unverändert', 'Der **Kölner** Karneval ist sehr bekannt.', 'كرنفال كولونيا مشهور جدًّا.'],
      ['der Kranke', 'المريض', 'wie Adjektiv', 'Die Pflegerin kümmert sich um die **Kranken**.', 'الممرّضة تعتني بالمرضى.']
    ]
  },

  // [Fall, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['-el', 'تسقط e', 'dunkel → dunkle', 'داكن', '🌑', 'immer'],
    ['-er nach au/eu', 'تسقط e', 'teuer → teure', 'غالٍ', '💶', 'meistens'],
    ['hoch', 'hoh-', 'ein hoher Turm', 'برج عالٍ', '🏔️', 'nur vor dem Nomen'],
    ['lila, rosa, beige', 'لا تتغيّر', 'ein lila Schal', 'وشاح بنفسجي', '🎨', 'Fremdwörter'],
    ['Stadt + -er', 'لا تتغيّر', 'das Münchner Oktoberfest', 'مهرجان أكتوبر في ميونخ', '🏙️', 'groß geschrieben'],
    ['Adjektiv als Nomen', 'يُصرَّف كصفة', 'der / ein Deutscher', 'ألماني', '🧑', 'groß geschrieben']
  ],
  praepHinweis: 'der Beamte يُصرَّف كصفة (ein Beamter)، لكن المؤنّث die Beamtin اسم عادي.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Besondere Formen', ar: 'أشكال خاصّة', niveau: 'B2', items: [
      { s: 'Er fährt ein sehr ___ Auto. (teuer)', o: ['teures', 'teueres', 'teuer'], a: 0, w: 'teuer → teures.' },
      { s: 'Ich trinke gern ___ Kaffee. (dunkel)', o: ['dunklen', 'dunkelen', 'dunkel'], a: 0, w: 'dunkel → dunklen.' },
      { s: 'Das ist ein sehr ___ Berg. (hoch)', o: ['hoher', 'hocher', 'hoch'], a: 0, w: 'hoch → hoher.' },
      { s: 'Sie trägt eine ___ Jacke. (lila)', o: ['lila', 'lilane', 'lilae'], a: 0, w: 'unverändert.' },
      { s: 'Wir besuchen den ___ Zoo. (Berlin)', o: ['Berliner', 'Berlinen', 'berliner'], a: 0, w: 'Stadt + -er, unverändert.' },
      { s: 'Die ___ Mieten sind ein Problem. (hoch)', o: ['hohen', 'hochen', 'hoch'], a: 0, w: 'hoh-.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Nominalisierte Adjektive', ar: 'صفات كأسماء', niveau: 'B2', items: [
      { s: 'Mein Kollege ist ein ___.', o: ['Deutscher', 'Deutsche', 'Deutschen'], a: 0, w: 'ein → -er.' },
      { s: 'Der ___ hat mir geholfen.', o: ['Deutsche', 'Deutscher', 'Deutschen'], a: 0, w: 'der → -e.' },
      { s: 'Ich habe einen ___ in Köln.', o: ['Bekannten', 'Bekannter', 'Bekannte'], a: 0, w: 'Akk. ← -en.' },
      { s: 'Viele ___ suchen Arbeit.', o: ['Jugendliche', 'Jugendlichen', 'Jugendlicher'], a: 0, w: 'viele ← -e.' },
      { s: 'Die Firma hat 50 ___.', o: ['Angestellte', 'Angestellten', 'Angestellter'], a: 0, w: 'Zahl ← -e.' },
      { s: 'Alle ___ bekommen eine Prämie.', o: ['Angestellten', 'Angestellte', 'Angestellter'], a: 0, w: 'alle ← -en.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze die Endung', ar: 'أكمل النهاية', niveau: 'B2', items: [
      { s: 'Sie ist eine Verwandt___ von mir.', a: ['e'], w: 'eine Verwandte.' },
      { s: 'Der Arzt hilft dem Krank___.', a: ['en'], w: 'Dat. ← -en.' },
      { s: 'Er ist ein Bekannt___ meines Vaters.', a: ['er'], w: 'ein → -er.' },
      { s: 'Für Erwachsen___ kostet es 10 Euro. (Plural, ohne Artikel)', a: ['e'], w: 'ohne Artikel Plural Akk. ← -e.' },
      { s: 'Die Zahl der Arbeitslos___ ist gesunken.', a: ['en'], w: 'Genitiv ← -en.' },
      { s: 'Wir Ägypter trinken gern süß___ Tee.', a: ['en'], w: 'ohne Artikel Akk. ← -en.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Ich', 'habe', 'einen', 'Bekannten', 'getroffen'], p: '.', alt: [], ar: 'قابلت أحد معارفي.', g: 'einen Bekannten.' },
      { w: ['Das', 'ist', 'ein', 'sehr', 'hohes', 'Gebäude'], p: '.', alt: [], ar: 'هذا مبنى عالٍ جدًّا.', g: 'hohes.' },
      { w: ['Wir', 'bieten', 'flexible', 'Arbeitszeiten'], p: '.', alt: [], ar: 'نقدّم أوقات عمل مرنة.', g: 'flexible.' },
      { w: ['Der', 'Kölner', 'Dom', 'ist', 'sehr', 'bekannt'], p: '.', alt: [], ar: 'كاتدرائية كولونيا مشهورة جدًّا.', g: 'Kölner unverändert.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Sie hat eine dunkele Jacke.', f: 3, k: 'dunkle', w: '-el → dunkle.' },
      { s: 'Das ist ein hoches Haus.', f: 3, k: 'hohes', w: 'hoch → hohes.' },
      { s: 'Mein Nachbar ist ein Deutsche.', f: 4, k: 'Deutscher.', w: 'ein → -er.' },
      { s: 'Wir besuchen den Kölnen Dom.', f: 3, k: 'Kölner', w: 'Stadt + -er unverändert.' },
      { s: 'Die Firma sucht neue Angestellten.', f: 4, k: 'Angestellte.', w: 'ohne Artikel ← -e.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Eine Reise nach Köln', ar: 'رحلة إلى كولونيا', niveau: 'B2', stimme: 'w',
      saetze: [
        'Letztes Wochenende habe ich meine **Verwandten** in Köln besucht.',
        'Zuerst haben wir den **Kölner** Dom besichtigt, ein sehr **hohes** Gebäude.',
        'Danach waren wir in einem **teuren** Restaurant am Rhein.',
        'Dort habe ich einen **Bekannten** aus meinem Deutschkurs getroffen.',
        'Er ist **Deutscher**, aber er spricht ein bisschen Arabisch.'
      ],
      fragen: [
        { s: 'Wen hat die Frau in Köln besucht?', o: ['ihre Verwandten', 'ihre Kollegen', 'ihre Lehrerin'], a: 0, w: 'ihre Verwandten.' },
        { s: 'Was haben sie zuerst besichtigt?', o: ['den Dom', 'den Zoo', 'ein Museum'], a: 0, w: 'den Kölner Dom.' },
        { s: 'Wie war das Restaurant?', o: ['teuer', 'billig', 'klein'], a: 0, w: 'teuer.' },
        { s: 'Wen hat sie getroffen?', o: ['einen Bekannten aus dem Kurs', 'ihren Chef', 'ihren Bruder'], a: 0, w: 'einen Bekannten.' }
      ] },
    { id: 'h2', titel: 'Stellenanzeige', ar: 'إعلان وظيفة', niveau: 'B2', stimme: 'm',
      saetze: [
        'Das Krankenhaus Nord sucht engagierte **Angestellte** für die Pflege.',
        'Wir bieten **flexible** Arbeitszeiten und ein **hohes** Gehalt.',
        'Unsere **Kranken** brauchen freundliche und geduldige Mitarbeiter.',
        'Auch **Jugendliche** können bei uns eine Ausbildung machen.',
        'Bewerbungen von **Erwachsenen** mit Berufserfahrung sind besonders willkommen.'
      ],
      fragen: [
        { s: 'Wen sucht das Krankenhaus?', o: ['Angestellte für die Pflege', 'Ärzte', 'Köche'], a: 0, w: 'Angestellte für die Pflege.' },
        { s: 'Was bietet das Krankenhaus?', o: ['flexible Arbeitszeiten', 'eine Wohnung', 'ein Auto'], a: 0, w: 'flexible Arbeitszeiten und hohes Gehalt.' },
        { s: 'Wer kann eine Ausbildung machen?', o: ['Jugendliche', 'nur Ärzte', 'Rentner'], a: 0, w: 'Jugendliche.' },
        { s: 'Wer ist besonders willkommen?', o: ['Erwachsene mit Berufserfahrung', 'Studenten', 'Touristen'], a: 0, w: 'Erwachsene mit Erfahrung.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Sie kauft eine ___ Tasche. (teuer)', o: ['teure', 'teuere', 'teuer'], a: 0, w: 'teure.' },
    { typ: 'mc', s: 'Es war eine ___ Nacht. (dunkel)', o: ['dunkle', 'dunkele', 'dunkel'], a: 0, w: 'dunkle.' },
    { typ: 'mc', s: 'Der Preis ist sehr ___.', o: ['hoch', 'hohe', 'hoher'], a: 0, w: 'nach sein ← hoch.' },
    { typ: 'mc', s: 'Die ___ Preise ärgern uns.', o: ['hohen', 'hochen', 'hoche'], a: 0, w: 'hoh-.' },
    { typ: 'mc', s: 'Er trägt ein ___ Hemd.', o: ['rosa', 'rosanes', 'rosaes'], a: 0, w: 'unverändert.' },
    { typ: 'mc', s: 'Ich liebe die ___ Altstadt.', o: ['Düsseldorfer', 'Düsseldorfe', 'Düsseldorfen'], a: 0, w: 'Stadt + -er.' },
    { typ: 'mc', s: 'Sie ist ___.', o: ['Deutsche', 'Deutscher', 'Deutschen'], a: 0, w: 'Nom. fem. ohne Artikel ← -e.' },
    { typ: 'mc', s: 'Er ist ___.', o: ['Deutscher', 'Deutsche', 'Deutschen'], a: 0, w: 'Nom. mask. ohne Artikel ← -er.' },
    { typ: 'mc', s: 'Ich spreche mit einem ___.', o: ['Angestellten', 'Angestellter', 'Angestellte'], a: 0, w: 'Dat.' },
    { typ: 'mc', s: 'Die ___ warten im Wartezimmer.', o: ['Kranken', 'Kranke', 'Kranker'], a: 0, w: 'Plural nach die.' },
    { typ: 'mc', s: 'Das Spiel ist nicht für ___.', o: ['Jugendliche', 'Jugendlichen', 'Jugendlicher'], a: 0, w: 'ohne Artikel Plural Akk.' },
    { typ: 'mc', s: 'Wir suchen ___ Mitarbeiter. (flexibel)', o: ['flexible', 'flexibele', 'flexibel'], a: 0, w: 'flexible.' },
    { typ: 'luecke', s: 'Das ist ein Bekannt___ von mir. (mask.)', a: ['er'], w: 'ein Bekannter.' },
    { typ: 'luecke', s: 'Ich habe eine Verwandt___ besucht.', a: ['e'], w: 'eine Verwandte.' },
    { typ: 'luecke', s: 'Das ist ein sehr teur___ Handy.', a: ['es'], w: 'teures.' },
    { typ: 'luecke', s: 'Wir wohnen in einem ho___ Haus.', a: ['hen'], w: 'hohen.' },
    { typ: 'luecke', s: 'Der Angestellt___ ist heute krank. (Nom., der)', a: ['e'], w: 'der Angestellte.' },
    { typ: 'luecke', s: 'Sie mag dunkl___ Farben. (Plural)', a: ['e'], w: 'ohne Artikel ← -e.' },
    { typ: 'luecke', s: 'Die Rechte der Erwachsen___', a: ['en'], w: 'Genitiv.' },
    { typ: 'luecke', s: 'Ich habe keine Verwandt___ in Deutschland. (Plural)', a: ['en'], w: 'keine ← -en.' }
  ]
};
