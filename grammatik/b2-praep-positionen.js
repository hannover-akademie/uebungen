/* Grammatiktrainer – Modul Präpositionen mit verschiedenen Positionen (B2–C1)
   nachgestellte Präpositionen (gegenüber, entlang, zufolge, nach, wegen, halber, zuliebe, entgegen) und Zirkumpositionen (um … willen, von … an, von … aus, um … herum, an … vorbei) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-praep-positionen'] = {
  id: 'b2-praep-positionen', titel: 'Präpositionen mit verschiedenen Positionen', ar: 'حروف جرّ تأتي قبل الاسم أو بعده', niveau: 'B2–C1',
  intro: 'أغلب حروف الجرّ تأتي قبل الاسم. لكن بعضها يأتي بعده، مثل gegenüber وzufolge وzuliebe، وبعضها يحيط بالاسم من الجهتين، مثل um … herum وvon … an. وأحيانًا يتغيّر الإعراب حسب الموقع، كما في entlang.',
  tabVerben: ['📍', 'أمثلة'],
  tabPraep: ['🔁', 'الحروف ومواقعها'],
  verbenTitel: 'Ausdrücke mit nachgestellten Präpositionen',
  verbenAr: 'تعبيرات شائعة يأتي فيها الحرف بعد الاسم',
  verbenText: 'العمود الثالث يبيّن الإعراب.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن تعبير',
  praepTitel: 'Präpositionen und ihre Position',
  praepAr: 'الحرف: قبل الاسم أم بعده أم حوله؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى مكان حرف الجرّ. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'gegenüber', ar: 'gegenüber = مقابل / تجاه', svg: '',
      text: 'gegenüber + D يأتي قبل الاسم أو بعده. مع الضمائر يأتي دائمًا بعدها: mir gegenüber.',
      bsp: [['Die Apotheke liegt **gegenüber dem** Bahnhof.', 'الصيدلية تقع مقابل المحطة.'],
            ['Die Apotheke liegt **dem Bahnhof gegenüber**.', 'الصيدلية تقع مقابل المحطة.'],
            ['Er war **mir gegenüber** immer sehr höflich.', 'كان مهذّبًا جدًّا معي دائمًا.']] },
    { titel: 'entlang', ar: 'entlang = على طول', svg: '',
      text: 'بعد الاسم: entlang + A. قبل الاسم: entlang + G (وأحيانًا D). المعنى واحد.',
      bsp: [['Wir gehen **den Fluss entlang**.', 'نمشي على طول النهر.'],
            ['**Entlang des** Flusses stehen alte Häuser.', 'على طول النهر تقف بيوت قديمة.']] },
    { titel: 'zufolge, nach, entgegen', ar: 'حسب / وفقًا لـ / عكس', svg: '',
      text: 'zufolge + D يأتي عادةً بعد الاسم: dem Bericht zufolge. nach بمعنى «حسب» يأتي قبل الاسم أو بعده: meiner Meinung nach. entgegen + D قبل الاسم أو بعده.',
      bsp: [['**Dem Bericht zufolge** ist die Zahl der Touristen gestiegen.', 'وفقًا للتقرير ارتفع عدد السيّاح.'],
            ['**Meiner Meinung nach** ist das zu teuer.', 'في رأيي هذا غالٍ جدًّا.'],
            ['**Entgegen der** Wettervorhersage hat es nicht geregnet.', 'على عكس توقّعات الطقس لم تمطر.']] },
    { titel: 'zuliebe, halber, wegen', ar: 'من أجل / لغرض / بسبب', svg: '',
      text: 'zuliebe + D وhalber + G يأتيان بعد الاسم دائمًا. wegen + G يمكن أن يأتي بعد الاسم في اللغة الرسمية: des Wetters wegen.',
      bsp: [['**Dir zuliebe** komme ich mit.', 'من أجلك سآتي معك.'],
            ['**Der Einfachheit halber** schreibe ich nur die Namen.', 'للتبسيط أكتب الأسماء فقط.'],
            ['**Des Wetters wegen** wurde das Fest verschoben.', 'بسبب الطقس أُجِّل الحفل.']] },
    { titel: 'Präpositionen in zwei Teilen', ar: 'حروف من جزأين حول الاسم', svg: '',
      text: 'بعض الحروف تحيط بالاسم: um … herum + A (حول)، an … vorbei + D (بجانب، مرورًا)، von … an + D (ابتداءً من)، von … aus + D (من مكان)، um … willen + G (من أجل).',
      bsp: [['Wir sind **um den** See **herum** gelaufen.', 'مشينا حول البحيرة.'],
            ['Der Bus fährt **am** Rathaus **vorbei**.', 'الحافلة تمرّ بجانب مبنى البلدية.'],
            ['**Von** morgen **an** arbeite ich in Teilzeit.', 'ابتداءً من الغد أعمل بدوام جزئي.'],
            ['**Um des** Friedens **willen** hat er nichts gesagt.', 'من أجل السلام لم يقل شيئًا.']] }
  ],

  tabellen: [
    { titel: 'Nachgestellte Präpositionen', ar: 'حروف تأتي بعد الاسم',
      kopf: ['Präposition', 'Kasus', 'Position', 'Beispiel'],
      zeilen: [['gegenüber', 'D', 'vor oder nach (Pronomen: nach)', 'dem Haus gegenüber'], ['entlang', 'A (nach) / G (vor)', 'vor oder nach', 'den Weg entlang'], ['zufolge', 'D', 'meist nach', 'der Zeitung zufolge'], ['nach (= laut)', 'D', 'vor oder nach', 'meiner Ansicht nach'], ['entgegen', 'D', 'vor oder nach', 'entgegen allen Erwartungen'], ['zuliebe', 'D', 'immer nach', 'ihr zuliebe'], ['halber', 'G', 'immer nach', 'der Ordnung halber'], ['wegen', 'G', 'vor, gehoben auch nach', 'des Lärms wegen']] },
    { titel: 'Präpositionen in zwei Teilen', ar: 'حروف من جزأين',
      kopf: ['Präposition', 'Kasus', 'Bedeutung', 'Beispiel'],
      zeilen: [['um … herum', 'A', 'حول', 'um den Tisch herum'], ['an … vorbei', 'D', 'بجانب (مرورًا)', 'an der Schule vorbei'], ['von … an', 'D', 'ابتداءً من', 'von Anfang an'], ['von … aus', 'D', 'من (نقطة بداية)', 'von hier aus'], ['um … willen', 'G', 'من أجل', 'um der Kinder willen'], ['bis zu', 'D', 'حتى', 'bis zum Bahnhof']] }
  ],

  // [Ausdruck, Arabisch, Kasus/Position, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['meiner Meinung nach', 'في رأيي', 'nach + D, nachgestellt', '**Meiner Meinung nach** hast du recht.', 'في رأيي أنت محقّ.'],
      ['dem Bahnhof gegenüber', 'مقابل المحطة', 'gegenüber + D', 'Das Café liegt **dem Bahnhof gegenüber**.', 'المقهى يقع مقابل المحطة.'],
      ['die Straße entlang', 'على طول الشارع', 'entlang + A', 'Gehen Sie **die Straße entlang** bis zur Ampel.', 'امشِ على طول الشارع حتى الإشارة.'],
      ['um das Haus herum', 'حول البيت', 'um … herum + A', 'Die Kinder laufen **um das Haus herum**.', 'الأطفال يجرون حول البيت.'],
      ['an der Post vorbei', 'بجانب البريد', 'an … vorbei + D', 'Gehen Sie **an der Post vorbei**.', 'امشِ مرورًا بمكتب البريد.'],
      ['von heute an', 'ابتداءً من اليوم', 'von … an + D', '**Von heute an** rauche ich nicht mehr.', 'ابتداءً من اليوم لن أدخّن بعد الآن.']
    ],
    b2: [
      ['dem Bericht zufolge', 'وفقًا للتقرير', 'zufolge + D, nachgestellt', '**Dem Bericht zufolge** steigen die Preise weiter.', 'وفقًا للتقرير تستمرّ الأسعار في الارتفاع.'],
      ['ihr zuliebe', 'من أجلها', 'zuliebe + D, nachgestellt', '**Ihr zuliebe** hat er mit dem Rauchen aufgehört.', 'من أجلها توقّف عن التدخين.'],
      ['der Vollständigkeit halber', 'للاكتمال', 'halber + G, nachgestellt', '**Der Vollständigkeit halber** nenne ich auch die Kosten.', 'للاكتمال أذكر التكاليف أيضًا.'],
      ['entgegen allen Erwartungen', 'على عكس كلّ التوقّعات', 'entgegen + D', '**Entgegen allen** Erwartungen hat unser Team gewonnen.', 'على عكس كلّ التوقّعات فاز فريقنا.'],
      ['entlang des Ufers', 'على طول الشاطئ', 'entlang + G, vorangestellt', '**Entlang des** Ufers gibt es viele Cafés.', 'على طول الشاطئ توجد مقاهٍ كثيرة.'],
      ['von hier aus', 'من هنا', 'von … aus + D', '**Von hier aus** sieht man die Pyramiden.', 'من هنا نرى الأهرامات.'],
      ['um der Kinder willen', 'من أجل الأطفال', 'um … willen + G', '**Um der Kinder willen** sind sie zusammengeblieben.', 'من أجل الأطفال بقيا معًا.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['gegenüber + D', 'مقابل / تجاه', 'dem Rathaus gegenüber', 'مقابل مبنى البلدية', '↔️', 'vor oder nach; bei Pronomen nach'],
    ['entlang + A / + G', 'على طول', 'den Fluss entlang / entlang des Flusses', 'على طول النهر', '〰️', 'nachgestellt + A, vorangestellt + G'],
    ['zufolge + D', 'وفقًا لـ', 'dem Experten zufolge', 'وفقًا للخبير', '📰', 'meist nachgestellt'],
    ['zuliebe + D', 'من أجل', 'den Eltern zuliebe', 'من أجل الوالدين', '💝', 'immer nachgestellt'],
    ['halber + G', 'لغرض', 'der Sicherheit halber', 'للاحتياط', '📌', 'immer nachgestellt, formell'],
    ['um … herum + A', 'حول', 'um den Platz herum', 'حول الميدان', '🔄', 'zwei Teile'],
    ['an … vorbei + D', 'مرورًا بـ', 'am Museum vorbei', 'مرورًا بالمتحف', '➡️', 'zwei Teile'],
    ['von … an / von … aus + D', 'ابتداءً من / من', 'von Montag an, von Kairo aus', 'من يوم الإثنين، من القاهرة', '🏁', 'an = Zeit, aus = Ort']
  ],
  praepHinweis: 'entlang: بعد الاسم + Akkusativ، وقبل الاسم + Genitiv. gegenüber مع ضمير يأتي بعده دائمًا: ihm gegenüber.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Präposition passt?', ar: 'أيّ حرف يناسب؟', niveau: 'B2', items: [
      { s: 'Dem Wetterbericht ___ wird es morgen wärmer.', o: ['zufolge', 'zuliebe', 'halber'], a: 0, w: 'zufolge = وفقًا لـ.' },
      { s: 'Meiner Mutter ___ habe ich das Zimmer aufgeräumt.', o: ['zuliebe', 'zufolge', 'entlang'], a: 0, w: 'zuliebe = من أجل.' },
      { s: 'Wir fahren die Küste ___.', o: ['entlang', 'gegenüber', 'zufolge'], a: 0, w: 'entlang = على طول.' },
      { s: 'Der Sicherheit ___ bleiben die Türen geschlossen.', o: ['halber', 'zuliebe', 'gegenüber'], a: 0, w: 'halber + G.' },
      { s: 'Die Bank liegt der Schule ___.', o: ['gegenüber', 'entlang', 'halber'], a: 0, w: 'gegenüber = مقابل.' },
      { s: 'Meiner Ansicht ___ sollten wir früher anfangen.', o: ['nach', 'zufolge', 'gegenüber'], a: 0, w: 'meiner Ansicht nach.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Der zweite Teil', ar: 'الجزء الثاني من الحرف', niveau: 'B2', items: [
      { s: 'Wir sind um den ganzen Park ___ gelaufen.', o: ['herum', 'vorbei', 'an'], a: 0, w: 'um … herum.' },
      { s: 'Der Weg führt an der Kirche ___.', o: ['vorbei', 'herum', 'aus'], a: 0, w: 'an … vorbei.' },
      { s: 'Von nächster Woche ___ gilt der neue Fahrplan.', o: ['an', 'aus', 'vorbei'], a: 0, w: 'von … an = Zeit.' },
      { s: 'Von meinem Balkon ___ sehe ich den Nil.', o: ['aus', 'an', 'herum'], a: 0, w: 'von … aus = Ort.' },
      { s: 'Um des lieben Friedens ___ hat sie nachgegeben.', o: ['willen', 'herum', 'an'], a: 0, w: 'um … willen + G.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'Welcher Kasus?', ar: 'أيّ إعراب؟', niveau: 'B2', items: [
      { s: 'Wir wandern ___ Fluss entlang.', o: ['den', 'dem', 'des'], a: 0, w: 'entlang nachgestellt + A.' },
      { s: 'Entlang ___ Straße stehen Bäume.', o: ['der', 'die', 'den'], a: 0, w: 'entlang vorangestellt + G.' },
      { s: '___ Zeitung zufolge gibt es einen Streik.', o: ['Der', 'Die', 'Des'], a: 0, w: 'zufolge + D.' },
      { s: '___ Einfachheit halber duzen wir uns.', o: ['Der', 'Die', 'Dem'], a: 0, w: 'halber + G.' },
      { s: 'Wir gehen um ___ Markt herum.', o: ['den', 'dem', 'des'], a: 0, w: 'um … herum + A.' },
      { s: 'Der Bus fährt an ___ Krankenhaus vorbei.', o: ['dem', 'das', 'des'], a: 0, w: 'an … vorbei + D.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Der', 'Studie', 'zufolge', 'schlafen', 'viele', 'Menschen', 'zu', 'wenig'], p: '.', alt: [], ar: 'وفقًا للدراسة ينام كثير من الناس قليلًا جدًّا.', g: 'zufolge steht nach dem Nomen.' },
      { w: ['Er', 'hat', 'ihr', 'zuliebe', 'Arabisch', 'gelernt'], p: '.', alt: [], ar: 'تعلّم العربية من أجلها.', g: 'zuliebe steht nach dem Pronomen.' },
      { w: ['Wir', 'sind', 'den', 'Strand', 'entlang', 'gelaufen'], p: '.', alt: [], ar: 'مشينا على طول الشاطئ.', g: 'den Strand entlang (+ A).' },
      { w: ['Das', 'Hotel', 'liegt', 'dem', 'Museum', 'gegenüber'], p: '.', alt: [], ar: 'الفندق يقع مقابل المتحف.', g: 'dem Museum gegenüber (+ D).' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Zuliebe des Wetters fiel das Fest aus.', f: 0, k: 'Wegen', w: 'zuliebe = من أجل، وليس «بسبب».' },
      { s: 'Den Bericht zufolge sind die Preise gestiegen.', f: 0, k: 'Dem', w: 'zufolge + D.' },
      { s: 'Wir sind dem Fluss entlang gefahren.', f: 2, k: 'den', w: 'nachgestellt + A: den Fluss entlang.' },
      { s: 'Von hier an kann man das Meer sehen.', f: 2, k: 'aus', w: 'Ort ← von … aus.' },
      { s: 'Sie hat der Ordnung halben alles notiert.', f: 4, k: 'halber', w: 'der Ordnung halber.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Der Weg zum Hotel', ar: 'الطريق إلى الفندق', niveau: 'B2', stimme: 'w',
      saetze: [
        'Vom Bahnhof aus ist es nicht weit bis zu unserem Hotel.',
        'Gehen Sie zuerst **die Hauptstraße entlang** bis zur großen Kreuzung.',
        'Dann gehen Sie **am Stadtpark vorbei** und biegen links ab.',
        'Unser Hotel liegt **dem Theater gegenüber**.',
        'Am Abend können Sie **um den See herum** spazieren gehen.'
      ],
      fragen: [
        { s: 'Wo beginnt der Weg?', o: ['am Bahnhof', 'am Theater', 'am See'], a: 0, w: 'Vom Bahnhof aus.' },
        { s: 'Welche Straße geht man zuerst entlang?', o: ['die Hauptstraße', 'die Parkstraße', 'die Seestraße'], a: 0, w: 'die Hauptstraße entlang.' },
        { s: 'Wo liegt das Hotel?', o: ['gegenüber dem Theater', 'neben dem Bahnhof', 'im Stadtpark'], a: 0, w: 'dem Theater gegenüber.' },
        { s: 'Was kann man am Abend machen?', o: ['um den See spazieren', 'ins Theater gehen', 'Rad fahren'], a: 0, w: 'um den See herum.' }
      ] },
    { id: 'h2', titel: 'Nachrichten aus der Stadt', ar: 'أخبار المدينة', niveau: 'B2', stimme: 'm',
      saetze: [
        '**Einer Umfrage zufolge** sind die meisten Bürger mit dem neuen Busnetz zufrieden.',
        '**Von Montag an** fahren die Busse auch nachts.',
        '**Entgegen den** Plänen der Stadt bleibt die Brücke aber noch geschlossen.',
        '**Der Sicherheit halber** wird sie zuerst gründlich geprüft.',
        '**Den Anwohnern zuliebe** soll der Lärm in der Nacht reduziert werden.'
      ],
      fragen: [
        { s: 'Was sagt die Umfrage?', o: ['Die meisten sind zufrieden.', 'Die meisten sind unzufrieden.', 'Niemand fährt Bus.'], a: 0, w: 'Einer Umfrage zufolge …' },
        { s: 'Was ändert sich ab Montag?', o: ['Die Busse fahren auch nachts.', 'Die Brücke ist offen.', 'Die Preise steigen.'], a: 0, w: 'Von Montag an …' },
        { s: 'Warum bleibt die Brücke geschlossen?', o: ['Sie wird zuerst geprüft.', 'Es gibt einen Streik.', 'Sie wird abgerissen.'], a: 0, w: 'Der Sicherheit halber …' },
        { s: 'Für wen soll der Lärm reduziert werden?', o: ['für die Anwohner', 'für die Touristen', 'für die Busfahrer'], a: 0, w: 'Den Anwohnern zuliebe.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Dem Arzt ___ soll ich mehr Wasser trinken.', o: ['zufolge', 'zuliebe', 'entlang'], a: 0, w: 'zufolge.' },
    { typ: 'mc', s: 'Wir spazieren den Nil ___.', o: ['entlang', 'gegenüber', 'herum'], a: 0, w: 'entlang.' },
    { typ: 'mc', s: 'Entlang ___ Weges blühen Blumen.', o: ['des', 'den', 'dem'], a: 0, w: 'vorangestellt + G.' },
    { typ: 'mc', s: 'Er war ___ gegenüber sehr freundlich.', o: ['uns', 'wir', 'unser'], a: 0, w: 'gegenüber + D.' },
    { typ: 'mc', s: 'Seinen Kindern ___ ist er aufs Land gezogen.', o: ['zuliebe', 'zufolge', 'halber'], a: 0, w: 'zuliebe.' },
    { typ: 'mc', s: 'Der Ordnung ___ unterschreiben Sie bitte hier.', o: ['halber', 'wegen', 'zuliebe'], a: 0, w: 'halber.' },
    { typ: 'mc', s: 'Die Kinder tanzen um den Baum ___.', o: ['herum', 'vorbei', 'entlang'], a: 0, w: 'um … herum.' },
    { typ: 'mc', s: 'Von Januar ___ steigen die Mieten.', o: ['an', 'aus', 'herum'], a: 0, w: 'von … an.' },
    { typ: 'mc', s: 'Von der Terrasse ___ sieht man das Meer.', o: ['aus', 'an', 'vorbei'], a: 0, w: 'von … aus.' },
    { typ: 'mc', s: 'Wir sind an ___ Bäckerei vorbeigegangen.', o: ['der', 'die', 'den'], a: 0, w: 'an … vorbei + D.' },
    { typ: 'mc', s: '___ allen Erwartungen hat er die Prüfung bestanden.', o: ['Entgegen', 'Zufolge', 'Halber'], a: 0, w: 'entgegen.' },
    { typ: 'mc', s: 'Um ___ Gesundheit willen solltest du Sport machen.', o: ['deiner', 'deine', 'dir'], a: 0, w: 'um … willen + G.' },
    { typ: 'luecke', s: 'Der Statistik ___ leben die Menschen heute länger. (وفقًا لـ)', a: ['zufolge'], w: 'zufolge.' },
    { typ: 'luecke', s: 'Wir fahren ___ Küste entlang. (die, Akkusativ)', a: ['die'], w: 'nachgestellt + A.' },
    { typ: 'luecke', s: 'Das Kino liegt dem Park ___. (مقابل)', a: ['gegenüber'], w: 'gegenüber.' },
    { typ: 'luecke', s: 'Meiner Meinung ___ ist das eine gute Idee.', a: ['nach'], w: 'meiner Meinung nach.' },
    { typ: 'luecke', s: 'Dir ___ bleibe ich heute zu Hause. (من أجل)', a: ['zuliebe'], w: 'zuliebe.' },
    { typ: 'luecke', s: 'Der Einfachheit ___ nenne ich nur die Vornamen.', a: ['halber'], w: 'halber.' },
    { typ: 'luecke', s: 'Die Straße führt um die Altstadt ___.', a: ['herum'], w: 'um … herum.' },
    { typ: 'luecke', s: 'Von morgen ___ mache ich jeden Tag Sport.', a: ['an'], w: 'von … an.' }
  ]
};
