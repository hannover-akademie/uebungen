/* Grammatiktrainer – Modul Modale Nebensätze (B2–C1)
   indem, dadurch dass / dadurch, … dass; ohne dass / ohne … zu; (an)statt dass / (an)statt … zu; je … desto/umso; wie / als (Vergleich); durch + Akk., mittels + Gen. */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-modale-ns'] = {
  id: 'b2-modale-ns', titel: 'Modale Nebensätze', ar: 'جمل الطريقة', niveau: 'B2–C1',
  intro: 'جمل الطريقة تجيب عن: كيف؟ بأيّ وسيلة؟ أهمّ الروابط: indem وdadurch, dass (عن طريق)، ohne dass / ohne … zu (دون أن)، anstatt dass / anstatt … zu (بدلًا من أن)، je … desto (كلّما … كلّما). الفعل في آخر الجملة الفرعية.',
  tabVerben: ['🛠️', 'الروابط'],
  tabPraep: ['🔁', 'بحرف جرّ'],
  verbenTitel: 'Modale Konnektoren',
  verbenAr: 'روابط الطريقة',
  verbenText: 'العمود الثالث يشرح المعنى.',
  verbenSuche: 'Konnektor suchen … · ابحث عن رابط',
  praepTitel: 'Mittel mit Präposition',
  praepAr: 'الوسيلة بحرف جرّ',
  praepSvg: 'praep',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى روابط الطريقة. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'indem', ar: 'indem = عن طريق / بأن', svg: 'nebensatz',
      text: 'indem يجيب عن: كيف؟ بأيّ طريقة؟ الفاعل في الجملتين غالبًا واحد. الفعل في آخر الجملة.',
      bsp: [['Ich lerne Wörter, **indem** ich sie jeden Tag wiederhole.', 'أتعلّم الكلمات بأن أكرّرها كلّ يوم.'],
            ['Man spart Energie, **indem** man das Licht ausmacht.', 'يوفّر المرء الطاقة بإطفاء النور.']] },
    { titel: 'dadurch, dass', ar: 'dadurch, dass', svg: '',
      text: 'dadurch, dass مثل indem، لكنّه يبيّن السبب والوسيلة معًا. ويمكن أن نقسمه: Dadurch, dass … أو: … dadurch, dass …',
      bsp: [['**Dadurch, dass** er viel trainiert, ist er sehr fit.', 'بسبب أنّه يتدرّب كثيرًا، هو لائق جدًّا.'],
            ['Sie hat ihr Deutsch **dadurch** verbessert, **dass** sie deutsche Filme sah.', 'حسّنت ألمانيّتها بمشاهدة أفلام ألمانية.']] },
    { titel: 'ohne dass / ohne … zu', ar: 'دون أن', svg: '',
      text: 'شيء متوقّع لم يحدث. إذا كان الفاعل واحدًا: ohne … zu + مصدر. إذا كان مختلفًا: ohne dass.',
      bsp: [['Er ging, **ohne** sich **zu** verabschieden.', 'ذهب دون أن يودّع.'],
            ['Er ging, **ohne dass** wir es merkten.', 'ذهب دون أن نلاحظ.']] },
    { titel: 'anstatt dass / anstatt … zu', ar: 'بدلًا من أن', svg: '',
      text: 'شيء يحدث بدل شيء آخر. الفاعل واحد ← anstatt … zu، الفاعل مختلف ← anstatt dass.',
      bsp: [['**Anstatt** zu lernen, spielt er am Handy.', 'بدلًا من أن يذاكر، يلعب بالهاتف.'],
            ['**Anstatt dass** die Kinder helfen, sehen sie fern.', 'بدلًا من أن يساعد الأطفال، يشاهدون التلفاز.']] },
    { titel: 'je … desto / umso', ar: 'je … desto = كلّما … كلّما', svg: 'komparativ',
      text: 'je + مقارنة + جملة فرعية (الفعل في الآخر)، ثمّ desto/umso + مقارنة + الفعل ثمّ الفاعل.',
      bsp: [['**Je** mehr du übst, **desto** besser sprichst du.', 'كلّما تدرّبت أكثر، تكلّمت أفضل.'],
            ['**Je** früher wir losfahren, **umso** weniger Stau gibt es.', 'كلّما انطلقنا أبكر، قلّ الزحام.']] }
  ],

  tabellen: [
    { titel: 'Gleiches oder anderes Subjekt?', ar: 'نفس الفاعل أم فاعل آخر؟',
      kopf: ['Bedeutung', 'gleiches Subjekt', 'anderes Subjekt'],
      zeilen: [['دون أن', 'ohne … zu', 'ohne dass'], ['بدلًا من أن', '(an)statt … zu', '(an)statt dass'], ['عن طريق', 'indem (meist)', 'dadurch, dass'], ['لكي', 'um … zu', 'damit']] },
    { titel: 'je … desto', ar: 'je … desto',
      kopf: ['je + Komparativ … (Verb am Ende)', 'desto / umso + Komparativ + Verb …'],
      zeilen: [['Je älter ich werde,', 'desto ruhiger werde ich.'], ['Je mehr man liest,', 'umso mehr weiß man.'], ['Je länger ich in Hannover wohne,', 'desto besser gefällt es mir.'], ['Je teurer das Hotel ist,', 'desto höher sind die Erwartungen.']] }
  ],

  // [Konnektor, Arabisch, Bedeutung, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['indem', 'عن طريق / بأن', 'Mittel, Art und Weise', 'Ich entspanne mich, **indem** ich spazieren gehe.', 'أسترخي بأن أتمشّى.'],
      ['ohne … zu', 'دون أن', 'gleiches Subjekt', 'Sie hat das Formular unterschrieben, **ohne** es **zu** lesen.', 'وقّعت الاستمارة دون أن تقرأها.'],
      ['anstatt … zu', 'بدلًا من أن', 'gleiches Subjekt', '**Anstatt** den Bus **zu** nehmen, gehe ich zu Fuß.', 'بدلًا من ركوب الحافلة، أمشي.'],
      ['je … desto', 'كلّما … كلّما', 'Steigerung', '**Je** mehr ich lerne, **desto** mehr verstehe ich.', 'كلّما تعلّمت أكثر، فهمت أكثر.'],
      ['wie', 'كما', 'Vergleich', 'Der Kurs war so gut, **wie** ich gehofft hatte.', 'كانت الدورة جيّدة كما كنت آمل.'],
      ['als', 'من (مقارنة)', 'Vergleich', 'Die Prüfung war leichter, **als** ich dachte.', 'كان الامتحان أسهل ممّا ظننت.']
    ],
    b2: [
      ['dadurch, dass', 'بسبب / عن طريق أنّ', 'Mittel + Grund', '**Dadurch, dass** sie früh gebucht hat, hat sie Geld gespart.', 'وفّرت المال بحجزها مبكّرًا.'],
      ['ohne dass', 'دون أن', 'anderes Subjekt', 'Der Dieb kam herein, **ohne dass** jemand ihn sah.', 'دخل اللصّ دون أن يراه أحد.'],
      ['anstatt dass', 'بدلًا من أن', 'anderes Subjekt', '**Anstatt dass** der Chef uns lobt, kritisiert er uns.', 'بدلًا من أن يمدحنا المدير، ينتقدنا.'],
      ['je … umso', 'كلّما … كلّما', 'wie je … desto', '**Je** länger der Film dauert, **umso** müder werde ich.', 'كلّما طال الفيلم، ازددت تعبًا.'],
      ['als ob + Konj. II', 'كأنّ', 'irrealer Vergleich', 'Er tut so, **als ob** er alles **wüsste**.', 'يتصرّف كأنّه يعرف كلّ شيء.'],
      ['durch + Akk.', 'عن طريق', 'Nominalstil für indem', '**Durch** regelmäßiges Üben wird man besser.', 'بالتدريب المنتظم يصبح المرء أفضل.'],
      ['mittels + Gen.', 'بواسطة', 'formell', 'Die Daten werden **mittels** einer App gesammelt.', 'تُجمع البيانات بواسطة تطبيق.'],
      ['insofern, als', 'من حيث إنّ', 'Einschränkung', 'Das Projekt war erfolgreich, **insofern als** alle zufrieden waren.', 'كان المشروع ناجحًا من حيث إنّ الجميع كانوا راضين.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['durch + Akk.', 'عن طريق', 'durch tägliches Lesen', 'عن طريق القراءة اليومية', '📖', '= indem man täglich liest'],
    ['mit + Dat.', 'بـ', 'mit viel Geduld', 'بكثير من الصبر', '🧘', '= indem man geduldig ist'],
    ['mittels + Gen.', 'بواسطة', 'mittels eines Computers', 'بواسطة حاسوب', '💻', 'formell'],
    ['ohne + Akk.', 'بدون', 'ohne Erlaubnis', 'بدون إذن', '🚫', '= ohne dass man erlaubt hat'],
    ['(an)statt + Gen.', 'بدلًا من', 'statt eines Autos', 'بدلًا من سيّارة', '🔄', '= statt ein Auto zu kaufen']
  ],
  praepHinweis: 'لا تخلط بين ohne … zu (دون أن) وum … zu (لكي). وانتبه: بعد desto/umso يأتي الفعل قبل الفاعل: desto besser sprichst du.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welcher Konnektor?', ar: 'أيّ رابط؟', niveau: 'B2', items: [
      { s: 'Man kann Geld sparen, ___ man selbst kocht.', o: ['indem', 'ohne dass', 'anstatt'], a: 0, w: 'Mittel ← indem.' },
      { s: 'Er ist gegangen, ___ sich zu verabschieden.', o: ['ohne', 'indem', 'anstatt dass'], a: 0, w: 'ohne … zu.' },
      { s: 'Sie hat das Auto genommen, ___ jemand es erlaubt hat.', o: ['ohne dass', 'ohne', 'indem'], a: 0, w: 'anderes Subjekt ← ohne dass.' },
      { s: '___ zu arbeiten, schläft er.', o: ['Anstatt', 'Ohne dass', 'Indem'], a: 0, w: 'anstatt … zu.' },
      { s: '___ mehr du schläfst, desto fitter bist du.', o: ['Je', 'Indem', 'Umso'], a: 0, w: 'je … desto.' },
      { s: 'Er tut so, ___ er krank wäre.', o: ['als ob', 'indem', 'ohne dass'], a: 0, w: 'irrealer Vergleich.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'zu oder dass?', ar: 'zu أم dass؟', niveau: 'B2', items: [
      { s: 'Ich habe das Buch gekauft, ohne ___', o: ['es anzusehen.', 'dass es anzusehen.', 'es ansehen.'], a: 0, w: 'gleiches Subjekt.' },
      { s: 'Er fuhr weg, ohne dass ___', o: ['ich es merkte.', 'es zu merken.', 'merkte ich es.'], a: 0, w: 'anderes Subjekt.' },
      { s: 'Anstatt ___, hat sie angerufen.', o: ['eine E-Mail zu schreiben', 'dass eine E-Mail schreiben', 'eine E-Mail schreiben'], a: 0, w: 'gleiches Subjekt.' },
      { s: 'Anstatt dass die Stadt hilft, ___', o: ['passiert nichts.', 'nichts passiert.', 'nichts zu passieren.'], a: 0, w: 'Hauptsatz: Verb zuerst.' },
      { s: 'Je älter er wird, desto ___', o: ['ruhiger wird er.', 'er wird ruhiger.', 'ruhiger er wird.'], a: 0, w: 'desto + Komparativ + Verb.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze', ar: 'أكمل', niveau: 'B2', items: [
      { s: 'Ich halte mich fit, ___ ich jeden Tag laufe.', a: ['indem'], w: 'indem.' },
      { s: 'Je schneller du fährst, ___ gefährlicher ist es.', a: ['desto', 'umso'], w: 'desto.' },
      { s: 'Sie hat das Zimmer verlassen, ohne ein Wort ___ sagen.', a: ['zu'], w: 'ohne … zu.' },
      { s: '___ regelmäßiges Training wird man stärker. (Präposition)', a: ['Durch'], w: 'Durch.' },
      { s: 'Er hat mein Handy benutzt, ohne ___ ich es wusste.', a: ['dass'], w: 'ohne dass.' },
      { s: '___, dass er viel gelesen hat, ist sein Wortschatz groß. (Mittel + Grund)', a: ['Dadurch'], w: 'Dadurch, dass.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Je', 'mehr', 'ich', 'übe,', 'desto', 'besser', 'spreche', 'ich'], p: '.', alt: [], ar: 'كلّما تدرّبت أكثر، تكلّمت أفضل.', g: 'je … übe, desto besser spreche ich.' },
      { w: ['Er', 'lernt', 'Vokabeln,', 'indem', 'er', 'Karten', 'schreibt'], p: '.', alt: [], ar: 'يتعلّم الكلمات بكتابة بطاقات.', g: 'indem.' },
      { w: ['Sie', 'ging,', 'ohne', 'die', 'Tür', 'zu', 'schließen'], p: '.', alt: [], ar: 'ذهبت دون أن تغلق الباب.', g: 'ohne … zu.' },
      { w: ['Anstatt', 'zu', 'lernen,', 'sieht', 'er', 'fern'], p: '.', alt: [], ar: 'بدلًا من أن يذاكر، يشاهد التلفاز.', g: 'anstatt … zu.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Je mehr du lernst, desto viel weißt du.', f: 5, k: 'mehr', w: 'desto + Komparativ: desto mehr.' },
      { s: 'Er ging, ohne zu bezahlt.', f: 4, k: 'bezahlen', w: 'ohne … zu + Infinitiv: zu bezahlen.' },
      { s: 'Ich spare Geld, damit ich selbst koche.', f: 3, k: 'indem', w: 'Mittel ← indem.' },
      { s: 'Sie tut so, als ob sie nichts weiß.', f: 7, k: 'wüsste', w: 'als ob + Konjunktiv II: wüsste.' },
      { s: 'Sie hat das Formular unterschrieben, ohne es lesen.', f: 7, k: 'zu lesen', w: 'ohne … zu + Infinitiv.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Tipps zum Deutschlernen', ar: 'نصائح لتعلّم الألمانية', niveau: 'B2', stimme: 'w',
      saetze: [
        'Sie verbessern Ihr Deutsch am schnellsten, **indem** Sie jeden Tag ein bisschen sprechen.',
        '**Je** öfter Sie deutsche Podcasts hören, **desto** besser verstehen Sie.',
        '**Anstatt** nur Grammatik **zu** lernen, sollten Sie auch viel lesen.',
        'Versuchen Sie, Fehler zu machen, **ohne** Angst **zu** haben.',
        '**Dadurch, dass** Sie mit Muttersprachlern reden, lernen Sie natürliche Ausdrücke.'
      ],
      fragen: [
        { s: 'Wie verbessert man das Deutsch am schnellsten?', o: ['jeden Tag ein bisschen sprechen', 'nur Grammatik lernen', 'einmal pro Woche lernen'], a: 0, w: 'sprechen.' },
        { s: 'Was passiert, wenn man oft Podcasts hört?', o: ['Man versteht besser.', 'Man wird müde.', 'Man vergisst Wörter.'], a: 0, w: 'versteht besser.' },
        { s: 'Was soll man außer Grammatik machen?', o: ['viel lesen', 'viel schlafen', 'nichts'], a: 0, w: 'lesen.' },
        { s: 'Was lernt man mit Muttersprachlern?', o: ['natürliche Ausdrücke', 'Mathematik', 'Rechtschreibung'], a: 0, w: 'Ausdrücke.' }
      ] },
    { id: 'h2', titel: 'Ein seltsamer Nachbar', ar: 'جار غريب', niveau: 'B2', stimme: 'm',
      saetze: [
        'Mein Nachbar ist gestern ausgezogen, **ohne dass** es jemand gemerkt hat.',
        'Er hat nie gegrüßt, **als ob** er uns nicht **kennen würde**.',
        '**Anstatt dass** er seinen Müll trennte, warf er alles in eine Tonne.',
        'Die Hausverwaltung hat das Problem gelöst, **indem** sie ihm einen Brief schrieb.',
        '**Je** länger ich darüber nachdenke, **desto** seltsamer finde ich ihn.'
      ],
      fragen: [
        { s: 'Was ist mit dem Nachbarn passiert?', o: ['Er ist ausgezogen.', 'Er hat geheiratet.', 'Er ist krank.'], a: 0, w: 'ausgezogen.' },
        { s: 'Wie hat er sich verhalten?', o: ['Er hat nie gegrüßt.', 'Er war sehr freundlich.', 'Er hat oft gefeiert.'], a: 0, w: 'nie gegrüßt.' },
        { s: 'Was war das Problem mit dem Müll?', o: ['Er hat ihn nicht getrennt.', 'Er hat ihn im Flur gelassen.', 'Er hat ihn verbrannt.'], a: 0, w: 'nicht getrennt.' },
        { s: 'Wie hat die Hausverwaltung reagiert?', o: ['mit einem Brief', 'mit der Polizei', 'gar nicht'], a: 0, w: 'Brief.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Man bleibt gesund, ___ man sich viel bewegt.', o: ['indem', 'ohne dass', 'anstatt'], a: 0, w: 'indem.' },
    { typ: 'mc', s: 'Sie hat das Handy gekauft, ___ die Preise zu vergleichen.', o: ['ohne', 'indem', 'ohne dass'], a: 0, w: 'ohne … zu.' },
    { typ: 'mc', s: 'Er kam herein, ___ jemand ihn hörte.', o: ['ohne dass', 'ohne', 'indem'], a: 0, w: 'ohne dass.' },
    { typ: 'mc', s: '___ zu Hause zu bleiben, gingen wir ins Kino.', o: ['Anstatt', 'Ohne dass', 'Je'], a: 0, w: 'anstatt … zu.' },
    { typ: 'mc', s: 'Je später es wird, ___ müder werde ich.', o: ['desto', 'als', 'wie'], a: 0, w: 'desto.' },
    { typ: 'mc', s: 'Je mehr er isst, desto ___', o: ['dicker wird er.', 'er wird dicker.', 'dicker er wird.'], a: 0, w: 'Verb vor Subjekt.' },
    { typ: 'mc', s: 'Er spricht, als ob er Professor ___.', o: ['wäre', 'ist', 'sei gewesen'], a: 0, w: 'Konj. II.' },
    { typ: 'mc', s: '___ tägliches Üben wird man sicherer.', o: ['Durch', 'Mit', 'Ohne'], a: 0, w: 'durch + Akk.' },
    { typ: 'mc', s: '___, dass sie viel reist, kennt sie viele Länder.', o: ['Dadurch', 'Indem', 'Ohne'], a: 0, w: 'Dadurch, dass.' },
    { typ: 'mc', s: 'Anstatt dass er sich entschuldigt, ___', o: ['lacht er.', 'er lacht.', 'zu lachen.'], a: 0, w: 'Hauptsatz: Verb zuerst.' },
    { typ: 'mc', s: 'Die Prüfung war schwerer, ___ ich gedacht hatte.', o: ['als', 'wie', 'indem'], a: 0, w: 'Komparativ + als.' },
    { typ: 'mc', s: 'Der Film war so spannend, ___ alle gesagt hatten.', o: ['wie', 'als', 'indem'], a: 0, w: 'so … wie.' },
    { typ: 'luecke', s: 'Ich lerne, ___ ich Lieder auf Deutsch höre.', a: ['indem'], w: 'indem.' },
    { typ: 'luecke', s: 'Er hat das Haus verlassen, ohne die Lichter aus___machen.', a: ['zu'], w: 'auszumachen.' },
    { typ: 'luecke', s: 'Je mehr Sport ich mache, ___ besser schlafe ich.', a: ['desto', 'umso'], w: 'desto.' },
    { typ: 'luecke', s: '___ zu warten, sind wir gegangen. (بدلًا من)', a: ['Anstatt', 'Statt'], w: 'Anstatt.' },
    { typ: 'luecke', s: 'Sie lächelt, als ob sie glücklich ___. (sein, Konj. II)', a: ['wäre'], w: 'wäre.' },
    { typ: 'luecke', s: 'Der Dieb floh, ohne ___ die Polizei ihn sah.', a: ['dass'], w: 'dass.' },
    { typ: 'luecke', s: '___ älter die Leute werden, desto mehr erzählen sie. (je)', a: ['Je'], w: 'Je.' },
    { typ: 'luecke', s: 'Die Briefe werden ___ eines Computers sortiert. (formell)', a: ['mittels'], w: 'mittels.' }
  ]
};
