/* Grammatiktrainer – Modul Doppelkonnektoren (B2–C1)
   sowohl … als auch, nicht nur … sondern auch, weder … noch, entweder … oder, zwar … aber, einerseits … andererseits, je … desto, bald … bald; Verbkongruenz und Stellung */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-doppelkonnektoren'] = {
  id: 'b2-doppelkonnektoren', titel: 'Doppelkonnektoren', ar: 'الروابط المزدوجة', niveau: 'B2–C1',
  intro: 'الروابط المزدوجة تتكوّن من جزأين وتربط بين كلمتين أو جملتين: sowohl … als auch (كلاهما)، nicht nur … sondern auch (ليس فقط … بل أيضًا)، weder … noch (لا … ولا)، entweder … oder (إمّا … أو)، zwar … aber، einerseits … andererseits. هي مهمّة جدًّا في الكتابة والكلام في B1 وB2.',
  tabVerben: ['🔗', 'الروابط'],
  tabPraep: ['📊', 'المعنى'],
  verbenTitel: 'Doppelkonnektoren',
  verbenAr: 'الروابط المزدوجة',
  verbenText: 'العمود الثالث: المعنى.',
  verbenSuche: 'Konnektor suchen … · ابحث عن رابط',
  praepTitel: 'Was bedeutet was?',
  praepAr: 'ماذا يعني كلّ رابط؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى الروابط المزدوجة. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'sowohl … als auch / nicht nur … sondern auch', ar: 'الجمع بين شيئين', svg: '',
      text: 'كلا الشيئين صحيح. nicht nur … sondern auch يضع التركيز على الجزء الثاني. إذا كان الفاعل مزدوجًا، يكون الفعل غالبًا في الجمع.',
      bsp: [['Ich spreche **sowohl** Arabisch **als auch** Deutsch.', 'أتكلّم العربية والألمانية كلتيهما.'],
            ['Er ist **nicht nur** Arzt, **sondern auch** Musiker.', 'هو ليس طبيبًا فقط، بل موسيقيّ أيضًا.'],
            ['**Sowohl** mein Bruder **als auch** meine Schwester **wohnen** in Kairo.', 'أخي وأختي كلاهما يسكنان في القاهرة.']] },
    { titel: 'weder … noch', ar: 'weder … noch = لا … ولا', svg: 'negation',
      text: 'النفي للشيئين معًا. لا نستخدم معه nicht أو kein.',
      bsp: [['Ich trinke **weder** Kaffee **noch** Tee.', 'لا أشرب القهوة ولا الشاي.'],
            ['Er hat **weder** Zeit **noch** Geld.', 'ليس عنده وقت ولا مال.']] },
    { titel: 'entweder … oder', ar: 'entweder … oder = إمّا … أو', svg: '',
      text: 'واحد فقط من الاثنين. إذا جاء entweder في المكان الأوّل، يأتي الفعل بعده مباشرة. oder في المكان صفر.',
      bsp: [['Wir fahren **entweder** mit dem Zug **oder** mit dem Bus.', 'سنسافر إمّا بالقطار أو بالحافلة.'],
            ['**Entweder** kommst du mit, **oder** du bleibst hier.', 'إمّا أن تأتي معنا أو تبقى هنا.']] },
    { titel: 'zwar … aber / einerseits … andererseits', ar: 'التقابل', svg: '',
      text: 'zwar … aber: صحيح … لكن (تناقض). einerseits … andererseits: من جهة … ومن جهة أخرى (رأيان). كلاهما يغيّر مكان الفعل إذا جاء في المكان الأوّل.',
      bsp: [['Die Wohnung ist **zwar** klein, **aber** sehr hell.', 'الشقّة صغيرة صحيح، لكنّها مشرقة جدًّا.'],
            ['**Einerseits** möchte ich in Deutschland bleiben, **andererseits** vermisse ich meine Familie.', 'من جهة أريد البقاء في ألمانيا، ومن جهة أخرى أشتاق إلى عائلتي.']] },
    { titel: 'Verbstellung', ar: 'مكان الفعل', svg: 'nebensatz',
      text: 'entweder وzwar وeinerseits وandererseits وweder يمكن أن تأتي في المكان الأوّل، ثمّ الفعل بعدها. أمّا oder وaber وsondern وals auch فهي في المكان صفر.',
      bsp: [['**Zwar** ist das Hotel teuer, **aber** es ist sehr schön.', 'صحيح أنّ الفندق غالٍ، لكنّه جميل جدًّا.'],
            ['**Weder** hat er angerufen, **noch** hat er geschrieben.', 'لم يتّصل ولم يكتب.']] }
  ],

  tabellen: [
    { titel: 'Überblick', ar: 'نظرة عامّة',
      kopf: ['Konnektor', 'Bedeutung', 'Beispiel'],
      zeilen: [['sowohl … als auch', 'كلاهما', 'sowohl Tee als auch Kaffee'], ['nicht nur … sondern auch', 'ليس فقط … بل أيضًا', 'nicht nur klug, sondern auch nett'], ['weder … noch', 'لا … ولا', 'weder Tee noch Kaffee'], ['entweder … oder', 'إمّا … أو', 'entweder heute oder morgen'], ['zwar … aber', 'صحيح … لكن', 'zwar teuer, aber gut'], ['einerseits … andererseits', 'من جهة … ومن جهة أخرى', 'einerseits schön, andererseits laut'], ['je … desto', 'كلّما … كلّما', 'je mehr, desto besser']] },
    { titel: 'Verb nach Doppelsubjekt', ar: 'الفعل بعد فاعل مزدوج',
      kopf: ['Konnektor', 'Verb', 'Beispiel'],
      zeilen: [['sowohl … als auch', 'meist Plural', 'Sowohl Ali als auch Omar kommen.'], ['weder … noch', 'Singular oder Plural', 'Weder Ali noch Omar kommt / kommen.'], ['entweder … oder', 'nach dem letzten Subjekt', 'Entweder du oder ich muss gehen.'], ['nicht nur … sondern auch', 'nach dem letzten Subjekt', 'Nicht nur ich, sondern auch meine Kinder lernen Deutsch.']] }
  ],

  // [Konnektor, Arabisch, Bedeutung, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['sowohl … als auch', 'كلاهما', 'beides', 'Ich mag **sowohl** Fisch **als auch** Fleisch.', 'أحبّ السمك واللحم كليهما.'],
      ['nicht nur … sondern auch', 'ليس فقط … بل أيضًا', 'beides, Betonung auf 2', 'Sie spricht **nicht nur** Englisch, **sondern auch** Französisch.', 'هي لا تتكلّم الإنجليزية فقط، بل الفرنسية أيضًا.'],
      ['weder … noch', 'لا … ولا', 'keins von beiden', 'Ich habe **weder** Hunger **noch** Durst.', 'لست جائعًا ولا عطشانًا.'],
      ['entweder … oder', 'إمّا … أو', 'nur eins', 'Wir essen **entweder** Pizza **oder** Nudeln.', 'سنأكل إمّا بيتزا أو مكرونة.'],
      ['zwar … aber', 'صحيح … لكن', 'Einschränkung', 'Das Auto ist **zwar** alt, **aber** es fährt gut.', 'السيّارة قديمة صحيح، لكنّها تسير جيّدًا.'],
      ['je … desto', 'كلّما … كلّما', 'Steigerung', '**Je** mehr ich lese, **desto** mehr lerne ich.', 'كلّما قرأت أكثر، تعلّمت أكثر.']
    ],
    b2: [
      ['einerseits … andererseits', 'من جهة … ومن جهة أخرى', 'zwei Seiten', '**Einerseits** ist die Stadt schön, **andererseits** ist sie teuer.', 'من جهة المدينة جميلة، ومن جهة أخرى غالية.'],
      ['zum einen … zum anderen', 'أوّلًا … وثانيًا', 'zwei Gründe', '**Zum einen** ist der Job gut bezahlt, **zum anderen** ist er sicher.', 'أوّلًا الوظيفة ذات راتب جيّد، وثانيًا هي مستقرّة.'],
      ['bald … bald', 'تارةً … وتارةً', 'Wechsel', '**Bald** regnet es, **bald** scheint die Sonne.', 'تارةً تمطر وتارةً تشرق الشمس.'],
      ['je nachdem, ob', 'حسب ما إذا', 'abhängig', 'Wir grillen oder essen drinnen, **je nachdem, ob** es regnet.', 'نشوي أو نأكل في الداخل، حسب ما إذا أمطرت.'],
      ['ob … oder', 'سواء … أو', 'egal welches', '**Ob** jung **oder** alt, alle tanzen.', 'سواء الصغار أو الكبار، الجميع يرقص.'],
      ['teils … teils', 'جزئيًّا … وجزئيًّا', 'beides zum Teil', 'Der Urlaub war **teils** schön, **teils** anstrengend.', 'كانت الإجازة جميلة جزئيًّا ومتعبة جزئيًّا.'],
      ['weder … noch (Verb vorn)', 'لا … ولا', 'mit Inversion', '**Weder** hat er gelernt, **noch** hat er geübt.', 'لم يذاكر ولم يتدرّب.'],
      ['nicht … sondern', 'ليس … بل', 'Korrektur', 'Er kommt **nicht** heute, **sondern** morgen.', 'لن يأتي اليوم، بل غدًا.']
    ]
  },

  // [Konnektor, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['sowohl … als auch', 'كلاهما', 'sowohl Tee als auch Kaffee', 'الشاي والقهوة', '➕', 'A + B'],
    ['weder … noch', 'لا … ولا', 'weder Tee noch Kaffee', 'لا شاي ولا قهوة', '❌', 'nicht A + nicht B'],
    ['entweder … oder', 'إمّا … أو', 'entweder Tee oder Kaffee', 'إمّا شاي أو قهوة', '🔀', 'A oder B, nicht beides'],
    ['zwar … aber', 'صحيح … لكن', 'zwar teuer, aber gut', 'غالٍ لكنّه جيّد', '⚖️', 'Einschränkung'],
    ['einerseits … andererseits', 'من جهة … من جهة', 'einerseits gut, andererseits schlecht', 'جيّد من جهة وسيّئ من أخرى', '🤔', 'Abwägen'],
    ['nicht nur … sondern auch', 'ليس فقط … بل أيضًا', 'nicht nur schön, sondern auch billig', 'ليس جميلًا فقط بل رخيص أيضًا', '⭐', 'Steigerung']
  ],
  praepHinweis: 'لا تقل: weder … oder، ولا: sowohl … und. القاعدة: weder ← noch، sowohl ← als auch، entweder ← oder، nicht nur ← sondern auch.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welches Paar?', ar: 'أيّ زوج؟', niveau: 'B2', items: [
      { s: 'Ich trinke ___ Kaffee ___ Tee. Ich trinke nur Wasser.', o: ['weder … noch', 'sowohl … als auch', 'entweder … oder'], a: 0, w: 'keins von beiden.' },
      { s: 'Er spricht ___ Deutsch ___ Englisch. Beide sehr gut.', o: ['sowohl … als auch', 'weder … noch', 'entweder … oder'], a: 0, w: 'beides.' },
      { s: 'Wir können ___ heute ___ morgen kommen. Wann passt es dir?', o: ['entweder … oder', 'weder … noch', 'zwar … aber'], a: 0, w: 'eins von beiden.' },
      { s: 'Die Jacke ist ___ schön, ___ zu teuer.', o: ['zwar … aber', 'sowohl … als auch', 'weder … noch'], a: 0, w: 'Einschränkung.' },
      { s: '___ möchte ich umziehen, ___ mag ich meine Nachbarn.', o: ['Einerseits … andererseits', 'Weder … noch', 'Sowohl … als auch'], a: 0, w: 'zwei Seiten.' },
      { s: 'Sie ist ___ intelligent, ___ sehr fleißig.', o: ['nicht nur … sondern auch', 'weder … noch', 'entweder … oder'], a: 0, w: 'beides, Betonung.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Wo steht das Verb?', ar: 'أين الفعل؟', niveau: 'B2', items: [
      { s: 'Entweder ___', o: ['kommst du mit, oder du bleibst hier.', 'du kommst mit, oder bleibst du hier.', 'du mitkommst, oder du bleibst hier.'], a: 0, w: 'entweder Pos. 1 → Verb; oder Pos. 0.' },
      { s: 'Zwar ___', o: ['ist er müde, aber er arbeitet weiter.', 'er ist müde, aber arbeitet er weiter.', 'er müde ist, aber er arbeitet weiter.'], a: 0, w: 'zwar Pos. 1 → Verb.' },
      { s: 'Einerseits ist die Arbeit interessant, andererseits ___', o: ['ist sie anstrengend.', 'sie ist anstrengend.', 'sie anstrengend ist.'], a: 0, w: 'andererseits Pos. 1 → Verb.' },
      { s: 'Sowohl meine Mutter als auch mein Vater ___ Lehrer.', o: ['sind', 'ist', 'seid'], a: 0, w: 'Plural.' },
      { s: 'Weder hat er angerufen, noch ___', o: ['hat er eine E-Mail geschrieben.', 'er hat eine E-Mail geschrieben.', 'er eine E-Mail geschrieben hat.'], a: 0, w: 'noch → Verb.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze den zweiten Teil', ar: 'أكمل الجزء الثاني', niveau: 'B2', items: [
      { s: 'Ich habe weder Zeit ___ Lust.', a: ['noch'], w: 'noch.' },
      { s: 'Er isst sowohl Fleisch ___ auch Fisch.', a: ['als'], w: 'als auch.' },
      { s: 'Du kannst entweder Tee ___ Saft haben.', a: ['oder'], w: 'oder.' },
      { s: 'Das Handy ist zwar alt, ___ es funktioniert.', a: ['aber'], w: 'aber.' },
      { s: 'Sie ist nicht nur Lehrerin, ___ auch Autorin.', a: ['sondern'], w: 'sondern auch.' },
      { s: 'Einerseits spare ich Geld, ___ gebe ich viel für Reisen aus.', a: ['andererseits'], w: 'andererseits.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Ich', 'spreche', 'sowohl', 'Arabisch', 'als', 'auch', 'Deutsch'], p: '.', alt: [], ar: 'أتكلّم العربية والألمانية.', g: 'sowohl … als auch.' },
      { w: ['Er', 'hat', 'weder', 'Geld', 'noch', 'Zeit'], p: '.', alt: [], ar: 'ليس عنده مال ولا وقت.', g: 'weder … noch.' },
      { w: ['Entweder', 'lernst', 'du', 'jetzt,', 'oder', 'du', 'gehst', 'schlafen'], p: '.', alt: [], ar: 'إمّا أن تذاكر الآن أو تذهب للنوم.', g: 'entweder + Verb.' },
      { w: ['Die', 'Stadt', 'ist', 'zwar', 'laut,', 'aber', 'sehr', 'lebendig'], p: '.', alt: [], ar: 'المدينة صاخبة صحيح، لكنّها مفعمة بالحياة.', g: 'zwar … aber.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Ich trinke weder Kaffee oder Tee.', f: 4, k: 'noch', w: 'weder … noch.' },
      { s: 'Sie spricht sowohl Englisch und Spanisch.', f: 4, k: 'als auch', w: 'sowohl … als auch.' },
      { s: 'Er ist nicht nur klug, aber auch nett.', f: 5, k: 'sondern', w: 'nicht nur … sondern auch.' },
      { s: 'Ich habe weder keine Zeit noch Geld.', f: 3, k: '(weg)', w: 'weder ist schon negativ: kein keine.' },
      { s: 'Wir fahren entweder heute noch morgen.', f: 4, k: 'oder', w: 'entweder … oder.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Stadt oder Land?', ar: 'المدينة أم الريف؟', niveau: 'B2', stimme: 'w',
      saetze: [
        '**Einerseits** liebe ich das Leben in der Stadt, **andererseits** ist es sehr stressig.',
        'Hier gibt es **sowohl** Theater **als auch** gute Restaurants.',
        'Die Mieten sind **zwar** hoch, **aber** die Arbeitsplätze sind gut bezahlt.',
        'Auf dem Land gibt es **weder** Lärm **noch** Staus.',
        '**Entweder** ziehe ich in fünf Jahren aufs Land, **oder** ich bleibe für immer hier.'
      ],
      fragen: [
        { s: 'Wie findet die Frau das Stadtleben?', o: ['schön, aber stressig', 'nur schön', 'nur stressig'], a: 0, w: 'beides.' },
        { s: 'Was gibt es in der Stadt?', o: ['Theater und gute Restaurants', 'nur Restaurants', 'nur Theater'], a: 0, w: 'beides.' },
        { s: 'Wie sind die Mieten?', o: ['hoch', 'niedrig', 'normal'], a: 0, w: 'hoch.' },
        { s: 'Was gibt es auf dem Land nicht?', o: ['Lärm und Staus', 'Natur', 'frische Luft'], a: 0, w: 'weder Lärm noch Staus.' }
      ] },
    { id: 'h2', titel: 'Mein Kollege Karim', ar: 'زميلي كريم', niveau: 'B2', stimme: 'm',
      saetze: [
        'Mein Kollege Karim ist **nicht nur** ein guter Ingenieur, **sondern auch** ein toller Koch.',
        'Er spricht **sowohl** Arabisch **als auch** Deutsch und Englisch.',
        'Er raucht **weder**, **noch** trinkt er Alkohol.',
        'In der Mittagspause geht er **entweder** joggen, **oder** er liest ein Buch.',
        'Er ist **zwar** sehr ruhig, **aber** alle mögen ihn.'
      ],
      fragen: [
        { s: 'Was ist Karim außer Ingenieur?', o: ['ein toller Koch', 'ein Lehrer', 'ein Musiker'], a: 0, w: 'Koch.' },
        { s: 'Welche Sprachen spricht er?', o: ['Arabisch, Deutsch und Englisch', 'nur Arabisch', 'Arabisch und Französisch'], a: 0, w: 'drei.' },
        { s: 'Was macht er in der Mittagspause?', o: ['joggen oder lesen', 'schlafen', 'telefonieren'], a: 0, w: 'joggen oder lesen.' },
        { s: 'Wie ist Karim?', o: ['ruhig, aber beliebt', 'laut und lustig', 'unfreundlich'], a: 0, w: 'ruhig, beliebt.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich mag ___ Sommer ___ Winter. Beide Jahreszeiten!', o: ['sowohl … als auch', 'weder … noch', 'entweder … oder'], a: 0, w: 'beides.' },
    { typ: 'mc', s: 'Er kann ___ schwimmen ___ Fahrrad fahren.', o: ['weder … noch', 'sowohl … oder', 'entweder … noch'], a: 0, w: 'keins.' },
    { typ: 'mc', s: 'Du musst dich entscheiden: ___ das rote ___ das blaue Kleid.', o: ['entweder … oder', 'sowohl … als auch', 'weder … noch'], a: 0, w: 'eins.' },
    { typ: 'mc', s: 'Das Essen war ___ lecker, ___ zu salzig.', o: ['zwar … aber', 'weder … noch', 'nicht nur … sondern auch'], a: 0, w: 'Einschränkung.' },
    { typ: 'mc', s: 'Er ist nicht nur mein Chef, ___ auch mein Freund.', o: ['sondern', 'aber', 'oder'], a: 0, w: 'sondern auch.' },
    { typ: 'mc', s: 'Entweder ___ wir heute, oder wir gehen morgen.', o: ['gehen', 'wir gehen', 'gegangen'], a: 0, w: 'Verb nach entweder.' },
    { typ: 'mc', s: 'Sowohl Ahmed als auch Fatma ___ Medizin.', o: ['studieren', 'studiert', 'studierst'], a: 0, w: 'Plural.' },
    { typ: 'mc', s: 'Einerseits ist das Angebot gut, ___ ist es riskant.', o: ['andererseits', 'aber', 'noch'], a: 0, w: 'andererseits.' },
    { typ: 'mc', s: 'Ich habe ___ Hunger noch Durst.', o: ['weder', 'nicht', 'kein'], a: 0, w: 'weder.' },
    { typ: 'mc', s: 'Je älter er wird, ___ weiser wird er.', o: ['desto', 'als', 'noch'], a: 0, w: 'desto.' },
    { typ: 'mc', s: '___ jung oder alt – alle sind willkommen.', o: ['Ob', 'Weder', 'Sowohl'], a: 0, w: 'ob … oder.' },
    { typ: 'mc', s: 'Der Urlaub war teils schön, ___ langweilig.', o: ['teils', 'aber', 'noch'], a: 0, w: 'teils … teils.' },
    { typ: 'luecke', s: 'Sie spricht ___ Französisch als auch Italienisch.', a: ['sowohl'], w: 'sowohl.' },
    { typ: 'luecke', s: 'Ich esse weder Fleisch ___ Fisch.', a: ['noch'], w: 'noch.' },
    { typ: 'luecke', s: '___ kommst du jetzt, oder ich gehe allein. (إمّا)', a: ['Entweder'], w: 'Entweder.' },
    { typ: 'luecke', s: 'Die Prüfung war ___ schwer, aber fair.', a: ['zwar'], w: 'zwar.' },
    { typ: 'luecke', s: 'Er ist nicht ___ fleißig, sondern auch kreativ.', a: ['nur'], w: 'nur.' },
    { typ: 'luecke', s: 'Einerseits ist es teuer, ___ ist die Qualität sehr gut.', a: ['andererseits'], w: 'andererseits.' },
    { typ: 'luecke', s: 'Sowohl die Kinder ___ auch die Eltern waren glücklich.', a: ['als'], w: 'als.' },
    { typ: 'luecke', s: 'Wir fahren entweder mit dem Zug ___ mit dem Auto.', a: ['oder'], w: 'oder.' }
  ]
};
