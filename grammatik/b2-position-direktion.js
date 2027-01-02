/* Grammatiktrainer – Modul Position und Direktion (B2)
   Positionsverben (stehen, liegen, sitzen, hängen, stecken – stark, Dativ, wo?) vs. Direktionsverben (stellen, legen, setzen, hängen, stecken – schwach, Akkusativ, wohin?); Wechselpräpositionen; Perfektformen */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-position-direktion'] = {
  id: 'b2-position-direktion', titel: 'Position und Direktion', ar: 'أفعال الوضع والاتجاه', niveau: 'B2',
  intro: 'أفعال الوضع (stehen، liegen، sitzen، hängen، stecken) تجيب عن: wo? ← Dativ. هي أفعال قويّة (gestanden، gelegen). أفعال الاتجاه (stellen، legen، setzen، hängen، stecken) تجيب عن: wohin? ← Akkusativ. هي أفعال ضعيفة (gestellt، gelegt). نستخدمها مع حروف الجرّ المتغيّرة: in، an، auf، über، unter، vor، hinter، neben، zwischen.',
  tabVerben: ['📦', 'الأفعال'],
  tabPraep: ['🧭', 'wo? / wohin?'],
  verbenTitel: 'Positions- und Direktionsverben',
  verbenAr: 'أفعال الوضع والاتجاه',
  verbenText: 'العمود الثالث: Perfekt والسؤال.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Wechselpräpositionen',
  praepAr: 'حروف الجرّ المتغيّرة',
  praepSvg: 'wo-wohin',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى wo وwohin. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Position: wo? + Dativ', ar: 'الوضع: wo؟ + Dativ', svg: 'wo-wohin',
      text: 'الشيء في مكانه ولا يتحرّك. الأفعال: stehen (واقف)، liegen (مستلقٍ / موضوع أفقيًّا)، sitzen (جالس)، hängen (معلّق)، stecken (مغروس / في داخل).',
      bsp: [['Die Flasche **steht** auf **dem** Tisch.', 'الزجاجة على الطاولة (واقفة).'],
            ['Das Buch **liegt** auf **dem** Tisch.', 'الكتاب على الطاولة (موضوع).'],
            ['Das Bild **hängt** an **der** Wand.', 'الصورة معلّقة على الحائط.']] },
    { titel: 'Direktion: wohin? + Akkusativ', ar: 'الاتجاه: wohin؟ + Akkusativ', svg: 'wo-wohin',
      text: 'شخص يحرّك شيئًا إلى مكان. الأفعال: stellen (يضع واقفًا)، legen (يضع أفقيًّا)، setzen (يُجلس)، hängen (يعلّق)، stecken (يُدخل).',
      bsp: [['Ich **stelle** die Flasche auf **den** Tisch.', 'أضع الزجاجة على الطاولة.'],
            ['Ich **lege** das Buch auf **den** Tisch.', 'أضع الكتاب على الطاولة.'],
            ['Ich **hänge** das Bild an **die** Wand.', 'أعلّق الصورة على الحائط.']] },
    { titel: 'stark oder schwach?', ar: 'قويّ أم ضعيف؟', svg: 'perf-partizip',
      text: 'أفعال الوضع قويّة: hat gestanden، hat gelegen، hat gesessen، hat gehangen. أفعال الاتجاه ضعيفة: hat gestellt، hat gelegt، hat gesetzt، hat gehängt.',
      bsp: [['Der Mantel **hat** an der Garderobe **gehangen**.', 'كان المعطف معلّقًا على المشجب.'],
            ['Ich **habe** den Mantel an die Garderobe **gehängt**.', 'علّقت المعطف على المشجب.']] },
    { titel: 'stehen oder liegen?', ar: 'stehen أم liegen؟', svg: '',
      text: 'stehen: الشيء عموديّ أو على قاعدته (زجاجة، كوب، خزانة، سيّارة). liegen: الشيء أفقيّ أو بلا قاعدة (كتاب، هاتف، سجّادة، مدينة على نهر).',
      bsp: [['Das Glas **steht** im Schrank. Das Handy **liegt** auf dem Sofa.', 'الكأس في الخزانة. الهاتف على الكنبة.'],
            ['Kairo **liegt** am Nil.', 'القاهرة تقع على النيل.']] },
    { titel: 'Reflexiv: sich setzen, sich legen, sich stellen', ar: 'الأفعال الانعكاسية', svg: '',
      text: 'إذا حرّك الشخص نفسه: sich setzen (يجلس)، sich legen (يستلقي)، sich stellen (يقف في مكان). مع Akkusativ. النتيجة: sitzen، liegen، stehen مع Dativ.',
      bsp: [['Ich **setze mich** auf **den** Stuhl. → Ich **sitze** auf **dem** Stuhl.', 'أجلس على الكرسيّ. ← أنا جالس على الكرسيّ.'],
            ['Das Kind **legt sich** ins Bett. → Es **liegt** im Bett.', 'يستلقي الطفل في السرير. ← هو في السرير.']] }
  ],

  tabellen: [
    { titel: 'Verbpaare', ar: 'أزواج الأفعال',
      kopf: ['Position (wo? + Dat.)', 'Perfekt', 'Direktion (wohin? + Akk.)', 'Perfekt'],
      zeilen: [['stehen', 'hat gestanden', 'stellen', 'hat gestellt'], ['liegen', 'hat gelegen', 'legen', 'hat gelegt'], ['sitzen', 'hat gesessen', 'setzen', 'hat gesetzt'], ['hängen', 'hat gehangen', 'hängen', 'hat gehängt'], ['stecken', 'hat gesteckt', 'stecken', 'hat gesteckt']] },
    { titel: 'Wechselpräpositionen', ar: 'حروف الجرّ المتغيّرة',
      kopf: ['Präposition', 'wo? (Dativ)', 'wohin? (Akkusativ)'],
      zeilen: [['in', 'im Schrank', 'in den Schrank'], ['an', 'an der Wand', 'an die Wand'], ['auf', 'auf dem Tisch', 'auf den Tisch'], ['unter', 'unter dem Bett', 'unter das Bett'], ['neben', 'neben dem Sofa', 'neben das Sofa'], ['zwischen', 'zwischen den Stühlen', 'zwischen die Stühle'], ['vor / hinter', 'vor dem Haus', 'hinter das Haus'], ['über', 'über dem Tisch', 'über den Tisch']] }
  ],

  // [Verb, Arabisch, Perfekt + Frage, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['stehen', 'يكون واقفًا', 'hat gestanden · wo?', 'Der Schrank **steht** neben dem Fenster.', 'الخزانة بجانب النافذة.'],
      ['stellen', 'يضع (واقفًا)', 'hat gestellt · wohin?', 'Ich **stelle** den Schrank neben das Fenster.', 'أضع الخزانة بجانب النافذة.'],
      ['liegen', 'يكون موضوعًا / مستلقيًا', 'hat gelegen · wo?', 'Die Zeitung **liegt** auf dem Sofa.', 'الجريدة على الكنبة.'],
      ['legen', 'يضع (أفقيًّا)', 'hat gelegt · wohin?', 'Er **legt** die Zeitung auf das Sofa.', 'يضع الجريدة على الكنبة.'],
      ['sitzen', 'يكون جالسًا', 'hat gesessen · wo?', 'Die Katze **sitzt** auf dem Stuhl.', 'القطّة جالسة على الكرسيّ.'],
      ['sich setzen', 'يجلس', 'hat sich gesetzt · wohin?', 'Bitte **setzen Sie sich** auf den Stuhl.', 'تفضّل اجلس على الكرسيّ.']
    ],
    b2: [
      ['hängen (Position)', 'يكون معلّقًا', 'hat gehangen · wo?', 'Die Lampe **hängt** über dem Tisch.', 'المصباح معلّق فوق الطاولة.'],
      ['hängen (Direktion)', 'يعلّق', 'hat gehängt · wohin?', 'Wir **hängen** die Lampe über den Tisch.', 'نعلّق المصباح فوق الطاولة.'],
      ['stecken (Position)', 'يكون داخل', 'hat gesteckt · wo?', 'Der Schlüssel **steckt** im Schloss.', 'المفتاح في القفل.'],
      ['stecken (Direktion)', 'يُدخل', 'hat gesteckt · wohin?', 'Ich **stecke** das Handy in die Tasche.', 'أضع الهاتف في الجيب.'],
      ['sich legen', 'يستلقي', 'hat sich gelegt · wohin?', 'Ich **lege mich** kurz aufs Sofa.', 'سأستلقي قليلًا على الكنبة.'],
      ['sich stellen', 'يقف (في مكان)', 'hat sich gestellt · wohin?', 'Bitte **stellen Sie sich** in die Reihe.', 'من فضلك قف في الطابور.'],
      ['liegen (Ort)', 'يقع', 'hat gelegen · wo?', 'Hannover **liegt** in Niedersachsen.', 'تقع هانوفر في ولاية سكسونيا السفلى.'],
      ['stehen (Text)', 'مكتوب', 'hat gestanden · wo?', 'Das **steht** in der Zeitung.', 'هذا مكتوب في الجريدة.']
    ]
  },

  // [Präposition, Arabisch, wo? (Dat.), wohin? (Akk.), Symbol, Hinweis]
  praep: [
    ['in', 'في', 'Die Milch steht im Kühlschrank. → Ich stelle die Milch in den Kühlschrank.', 'الحليب في الثلّاجة. ← أضع الحليب في الثلّاجة.', '🧊', 'im = in dem · ins = in das'],
    ['auf', 'على (فوق ومُلامِس)', 'Das Handy liegt auf dem Tisch. → Ich lege das Handy auf den Tisch.', 'الهاتف على الطاولة. ← أضع الهاتف على الطاولة.', '📱', 'Kontakt von oben'],
    ['an', 'على (جانبيًّا)', 'Das Bild hängt an der Wand. → Ich hänge das Bild an die Wand.', 'الصورة على الحائط. ← أعلّق الصورة على الحائط.', '🖼️', 'am = an dem · ans = an das'],
    ['unter', 'تحت', 'Die Schuhe stehen unter dem Bett. → Ich stelle die Schuhe unter das Bett.', 'الأحذية تحت السرير. ← أضع الأحذية تحت السرير.', '👟', 'wo? Dat. · wohin? Akk.'],
    ['über', 'فوق (بلا تلامس)', 'Die Lampe hängt über dem Tisch. → Ich hänge die Lampe über den Tisch.', 'المصباح فوق الطاولة. ← أعلّق المصباح فوق الطاولة.', '💡', 'ohne Kontakt'],
    ['neben', 'بجانب', 'Der Stuhl steht neben dem Sofa. → Ich stelle den Stuhl neben das Sofa.', 'الكرسيّ بجانب الكنبة. ← أضع الكرسيّ بجانب الكنبة.', '🪑', 'wo? Dat. · wohin? Akk.'],
    ['zwischen', 'بين', 'Die Lampe steht zwischen den Betten. → Ich stelle die Lampe zwischen die Betten.', 'المصباح بين السريرين. ← أضع المصباح بين السريرين.', '🛏️', 'wo? Dat. · wohin? Akk.']
  ],
  praepHinweis: 'في كلّ مثال: الجملة الأولى wo? (Dativ) والثانية wohin? (Akkusativ). القاعدة السريعة: حركة إلى مكان ← Akkusativ، وجود في مكان ← Dativ.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Position oder Direktion?', ar: 'وضع أم اتجاه؟', niveau: 'B2', items: [
      { s: 'Das Glas ___ auf dem Tisch.', o: ['steht', 'stellt', 'legt'], a: 0, w: 'wo? ← stehen.' },
      { s: 'Ich ___ das Glas auf den Tisch.', o: ['stelle', 'stehe', 'liege'], a: 0, w: 'wohin? ← stellen.' },
      { s: 'Der Brief ___ auf dem Schreibtisch.', o: ['liegt', 'legt', 'steht'], a: 0, w: 'flach ← liegen.' },
      { s: 'Sie ___ das Baby ins Bett.', o: ['legt', 'liegt', 'sitzt'], a: 0, w: 'Direktion ← legen.' },
      { s: 'Wir ___ im Wohnzimmer und trinken Tee.', o: ['sitzen', 'setzen', 'stellen'], a: 0, w: 'Position ← sitzen.' },
      { s: 'Das Bild ___ schon seit Jahren an der Wand.', o: ['hängt', 'hängen', 'gehängt'], a: 0, w: 'Position.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Dativ oder Akkusativ?', ar: 'Dativ أم Akkusativ؟', niveau: 'B2', items: [
      { s: 'Die Milch steht in ___ Kühlschrank.', o: ['dem', 'den', 'der'], a: 0, w: 'wo? ← Dativ.' },
      { s: 'Ich stelle die Milch in ___ Kühlschrank.', o: ['den', 'dem', 'die'], a: 0, w: 'wohin? ← Akkusativ.' },
      { s: 'Er hängt die Jacke an ___ Tür.', o: ['die', 'der', 'den'], a: 0, w: 'wohin? ← Akk. fem.' },
      { s: 'Die Jacke hängt an ___ Tür.', o: ['der', 'die', 'den'], a: 0, w: 'wo? ← Dat. fem.' },
      { s: 'Setz dich neben ___ Fenster!', o: ['das', 'dem', 'den'], a: 0, w: 'wohin? ← Akk. neutr.' },
      { s: 'Die Katze liegt unter ___ Bett.', o: ['dem', 'das', 'den'], a: 0, w: 'wo? ← Dat. neutr.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Perfekt', ar: 'Perfekt', niveau: 'B2', items: [
      { s: 'Ich habe das Buch auf den Tisch ___. (legen)', a: ['gelegt'], w: 'schwach.' },
      { s: 'Das Buch hat auf dem Tisch ___. (liegen)', a: ['gelegen'], w: 'stark.' },
      { s: 'Wir haben die Blumen ans Fenster ___. (stellen)', a: ['gestellt'], w: 'schwach.' },
      { s: 'Die Blumen haben am Fenster ___. (stehen)', a: ['gestanden'], w: 'stark.' },
      { s: 'Ich habe das Bild an die Wand ___. (hängen, Direktion)', a: ['gehängt'], w: 'schwach.' },
      { s: 'Das Bild hat lange an der Wand ___. (hängen, Position)', a: ['gehangen'], w: 'stark.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Ich', 'stelle', 'die', 'Vase', 'auf', 'den', 'Tisch'], p: '.', alt: [], ar: 'أضع المزهرية على الطاولة.', g: 'stellen + Akk.' },
      { w: ['Die', 'Vase', 'steht', 'auf', 'dem', 'Tisch'], p: '.', alt: [], ar: 'المزهرية على الطاولة.', g: 'stehen + Dat.' },
      { w: ['Er', 'hat', 'sich', 'auf', 'das', 'Sofa', 'gesetzt'], p: '.', alt: [], ar: 'جلس على الكنبة.', g: 'sich setzen + Akk.' },
      { w: ['Der', 'Schlüssel', 'steckt', 'in', 'der', 'Tür'], p: '.', alt: [], ar: 'المفتاح في الباب.', g: 'stecken + Dat.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Ich lege das Buch auf dem Tisch.', f: 5, k: 'den', w: 'wohin? ← Akkusativ.' },
      { s: 'Das Handy legt auf dem Sofa.', f: 2, k: 'liegt', w: 'Position ← liegen.' },
      { s: 'Ich habe die Flasche in den Kühlschrank gestanden.', f: 7, k: 'gestellt', w: 'Direktion ← stellen: gestellt.' },
      { s: 'Die Kinder setzen am Tisch und essen.', f: 2, k: 'sitzen', w: 'Position ← sitzen.' },
      { s: 'Das Bild hat an der Wand gehängt.', f: 6, k: 'gehangen', w: 'Position ← gehangen.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Der Umzug', ar: 'الانتقال', niveau: 'B2', stimme: 'w',
      saetze: [
        'Das Sofa **stellen** wir an **die** Wand gegenüber vom Fenster.',
        'Den Teppich **legen** wir vor **das** Sofa.',
        'Die große Lampe **hängen** wir über **den** Esstisch.',
        'Die Bücher **stehen** schon im Regal.',
        'Die Kartons mit der Kleidung **liegen** noch im Flur.'
      ],
      fragen: [
        { s: 'Wohin kommt das Sofa?', o: ['an die Wand gegenüber vom Fenster', 'neben die Tür', 'in die Küche'], a: 0, w: 'Wand.' },
        { s: 'Wohin kommt der Teppich?', o: ['vor das Sofa', 'unter das Bett', 'in den Flur'], a: 0, w: 'vor das Sofa.' },
        { s: 'Wo stehen die Bücher?', o: ['im Regal', 'im Flur', 'im Karton'], a: 0, w: 'Regal.' },
        { s: 'Wo liegen die Kartons mit der Kleidung?', o: ['im Flur', 'im Schlafzimmer', 'im Auto'], a: 0, w: 'Flur.' }
      ] },
    { id: 'h2', titel: 'Wo ist meine Brille?', ar: 'أين نظّارتي؟', niveau: 'B2', stimme: 'm',
      saetze: [
        'Ich habe meine Brille gestern Abend auf **den** Nachttisch **gelegt**.',
        'Aber heute Morgen **lag** sie nicht mehr **auf dem** Nachttisch.',
        'Meine Frau sagt, die Brille **steckt** in **meiner** Jackentasche.',
        'Die Jacke **hängt** an **der** Garderobe im Flur.',
        'Tatsächlich! Die Brille **hat** die ganze Zeit in der Tasche **gesteckt**.'
      ],
      fragen: [
        { s: 'Wohin hat der Mann die Brille gelegt?', o: ['auf den Nachttisch', 'in die Küche', 'auf das Sofa'], a: 0, w: 'Nachttisch.' },
        { s: 'Wo war die Brille heute Morgen nicht?', o: ['auf dem Nachttisch', 'in der Tasche', 'im Flur'], a: 0, w: 'Nachttisch.' },
        { s: 'Wo hängt die Jacke?', o: ['an der Garderobe im Flur', 'im Schrank', 'im Auto'], a: 0, w: 'Garderobe.' },
        { s: 'Wo war die Brille wirklich?', o: ['in der Jackentasche', 'unter dem Bett', 'im Bad'], a: 0, w: 'Jackentasche.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Der Teller ___ im Schrank.', o: ['steht', 'stellt', 'setzt'], a: 0, w: 'Position.' },
    { typ: 'mc', s: 'Ich ___ den Teller in den Schrank.', o: ['stelle', 'stehe', 'sitze'], a: 0, w: 'Direktion.' },
    { typ: 'mc', s: 'Das Kind ___ im Bett und schläft.', o: ['liegt', 'legt', 'stellt'], a: 0, w: 'Position.' },
    { typ: 'mc', s: 'Die Mutter ___ das Kind ins Bett.', o: ['legt', 'liegt', 'steht'], a: 0, w: 'Direktion.' },
    { typ: 'mc', s: 'Bitte ___ Sie sich!', o: ['setzen', 'sitzen', 'sitzt'], a: 0, w: 'sich setzen.' },
    { typ: 'mc', s: 'Der Mantel hängt an ___ Garderobe.', o: ['der', 'die', 'den'], a: 0, w: 'Dat. fem.' },
    { typ: 'mc', s: 'Häng den Mantel an ___ Garderobe!', o: ['die', 'der', 'dem'], a: 0, w: 'Akk. fem.' },
    { typ: 'mc', s: 'Ich habe die Tasche auf den Stuhl ___.', o: ['gelegt', 'gelegen', 'gelägt'], a: 0, w: 'schwach.' },
    { typ: 'mc', s: 'Die Tasche hat den ganzen Tag auf dem Stuhl ___.', o: ['gelegen', 'gelegt', 'geliegt'], a: 0, w: 'stark.' },
    { typ: 'mc', s: 'Alexandria ___ am Mittelmeer.', o: ['liegt', 'steht', 'legt'], a: 0, w: 'liegen (Ort).' },
    { typ: 'mc', s: 'Wir sitzen ___ Garten.', o: ['im', 'in den', 'ins'], a: 0, w: 'wo? ← im.' },
    { typ: 'mc', s: 'Wir setzen uns ___ Garten.', o: ['in den', 'im', 'in dem'], a: 0, w: 'wohin? ← in den.' },
    { typ: 'luecke', s: 'Ich ___ das Handy auf den Tisch. (legen)', a: ['lege'], w: 'lege.' },
    { typ: 'luecke', s: 'Das Handy ___ auf dem Tisch. (liegen)', a: ['liegt'], w: 'liegt.' },
    { typ: 'luecke', s: 'Die Flasche steht auf ___ Tisch. (der Tisch)', a: ['dem'], w: 'Dat.' },
    { typ: 'luecke', s: 'Ich stelle die Flasche auf ___ Tisch. (der Tisch)', a: ['den'], w: 'Akk.' },
    { typ: 'luecke', s: 'Er hat das Bild an die Wand ___. (hängen)', a: ['gehängt'], w: 'gehängt.' },
    { typ: 'luecke', s: 'Wir haben lange im Café ___. (sitzen)', a: ['gesessen'], w: 'gesessen.' },
    { typ: 'luecke', s: 'Der Schlüssel ___ in der Tür. (stecken)', a: ['steckt'], w: 'steckt.' },
    { typ: 'luecke', s: 'Sie hat die Blumen in die Vase ___. (stellen)', a: ['gestellt'], w: 'gestellt.' }
  ]
};
