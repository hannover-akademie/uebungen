/* Grammatiktrainer – Modul Positionsverben (B1, Einheit 62)
   legen/liegen, stellen/stehen, setzen/sitzen, hängen/hängen, stecken; wohin + Akk. / wo + Dat.; Perfekt; sich setzen/legen/stellen */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['positionsverben'] = {
  id: 'positionsverben', titel: 'Positionsverben: legen – liegen', ar: 'أفعال الوضع والمكان', niveau: 'B1',
  intro: 'هذه الأفعال تأتي في أزواج. الفعل الأوّل يصف حركة، أي أنّني أضع شيئًا في مكان (wohin؟ مع Akkusativ). والفعل الثاني يصف الوضع، أي أين يوجد الشيء (wo؟ مع Dativ). مثال: Ich lege das Buch auf den Tisch. ← Das Buch liegt auf dem Tisch.',
  tabVerben: ['🔤', 'الأفعال'],
  tabPraep: ['📍', 'حروف الجر'],
  verbenTitel: 'Positionsverben und ähnliche Verben',
  verbenAr: 'أفعال الوضع والحركة',
  verbenText: 'في العمود الثالث الصيغة في Präteritum ثم Perfekt. أفعال الحركة ضعيفة (gelegt)، وأفعال الوضع قويّة (gelegen).',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Wechselpräpositionen',
  praepAr: 'حروف الجر المتغيّرة: Akkusativ أو Dativ',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى الأفعال المكتوبة بخط عريض: هل هي حركة أم وضع؟ ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Bewegung oder Position?', ar: 'حركة أم وضع؟', svg: 'pos-verben',
      text: 'أفعال الحركة (legen و stellen و setzen و hängen) تحتاج مفعولًا به في Akkusativ، ونسأل عنها بـ wohin؟ ويأتي بعد حرف الجر Akkusativ. أمّا أفعال الوضع (liegen و stehen و sitzen و hängen) فنسأل عنها بـ wo؟ ويأتي بعد حرف الجر Dativ.',
      bsp: [['Ich **lege** das Handy **auf den** Tisch.', 'أضع الهاتف على الطاولة. (wohin؟)'],
            ['Das Handy **liegt** **auf dem** Tisch.', 'الهاتف على الطاولة. (wo؟)']] },
    { titel: 'legen – liegen', ar: 'يضع أفقيًّا – يكون موضوعًا', svg: '',
      text: 'نستخدم legen و liegen للأشياء المستلقية أو المسطّحة، مثل كتاب أو ورقة أو شخص في السرير.',
      bsp: [['Sie **legt** das Baby **ins** Bett.', 'تضع الطفل في السرير.'],
            ['Das Baby **liegt** **im** Bett.', 'الطفل في السرير.'],
            ['Der Teppich **liegt** **im** Wohnzimmer.', 'السجّادة في غرفة المعيشة.']] },
    { titel: 'stellen – stehen', ar: 'يضع واقفًا – يكون واقفًا', svg: '',
      text: 'نستخدم stellen و stehen للأشياء الواقفة أو التي لها قاعدة، مثل زجاجة أو كوب أو خزانة.',
      bsp: [['Er **stellt** die Flasche **in den** Kühlschrank.', 'يضع الزجاجة في الثلاجة.'],
            ['Die Flasche **steht** **im** Kühlschrank.', 'الزجاجة في الثلاجة.'],
            ['Das Auto **steht** **vor dem** Haus.', 'السيارة أمام البيت.']] },
    { titel: 'setzen – sitzen', ar: 'يُجلس – يجلس', svg: '',
      text: 'نستخدم setzen و sitzen للأشخاص والحيوانات في وضع الجلوس. ونقول كثيرًا sich setzen أي يجلس.',
      bsp: [['Die Mutter **setzt** das Kind **auf den** Stuhl.', 'الأمّ تُجلس الطفل على الكرسي.'],
            ['Das Kind **sitzt** **auf dem** Stuhl.', 'الطفل جالس على الكرسي.'],
            ['Ich **setze** mich **neben** dich.', 'أجلس بجانبك.']] },
    { titel: 'hängen – hängen', ar: 'يعلّق – يكون معلّقًا', svg: '',
      text: 'الفعل hängen له نفس الشكل للحركة والوضع. الفرق في Perfekt: hat gehängt للحركة، و hat gehangen للوضع.',
      bsp: [['Ich **hänge** das Bild **an die** Wand.', 'أعلّق الصورة على الحائط.'],
            ['Das Bild **hängt** **an der** Wand.', 'الصورة معلّقة على الحائط.'],
            ['Ich **habe** das Bild an die Wand **gehängt**. – Es **hat** dort lange **gehangen**.', 'علّقت الصورة. – بقيت معلّقة هناك طويلًا.']] },
    { titel: 'stecken', ar: 'يُدخل – يكون داخل', svg: '',
      text: 'stecken نستخدمه عندما ندخل شيئًا في شيء ضيّق، مثل مفتاح في القفل أو هاتف في الجيب. له نفس الشكل للحركة والوضع.',
      bsp: [['Ich **stecke** den Schlüssel **ins** Schloss.', 'أدخل المفتاح في القفل.'],
            ['Der Schlüssel **steckt** **im** Schloss.', 'المفتاح في القفل.']] },
    { titel: 'Perfekt', ar: 'الماضي Perfekt', svg: '',
      text: 'أفعال الحركة ضعيفة، فنقول gelegt و gestellt و gesetzt. وأفعال الوضع قويّة، فنقول gelegen و gestanden و gesessen. وكلّها مع haben. (في جنوب ألمانيا والنمسا يقولون أحيانًا ist gelegen.)',
      bsp: [['Ich **habe** die Tasse auf den Tisch **gestellt**.', 'وضعت الكوب على الطاولة.'],
            ['Die Tasse **hat** auf dem Tisch **gestanden**.', 'كان الكوب على الطاولة.'],
            ['Wir **haben** im Garten **gesessen**.', 'جلسنا في الحديقة.']] }
  ],

  tabellen: [
    { titel: 'Die Verbpaare', ar: 'أزواج الأفعال',
      kopf: ['Bewegung (wohin? + Akk.)', 'Perfekt', 'Position (wo? + Dat.)', 'Perfekt'],
      zeilen: [['**legen**', 'hat gelegt', '**liegen**', 'hat gelegen'], ['**stellen**', 'hat gestellt', '**stehen**', 'hat gestanden'], ['**setzen**', 'hat gesetzt', '**sitzen**', 'hat gesessen'], ['**hängen**', 'hat gehängt', '**hängen**', 'hat gehangen'], ['**stecken**', 'hat gesteckt', '**stecken**', 'hat gesteckt']] },
    { titel: 'Akkusativ oder Dativ?', ar: 'Akkusativ أم Dativ؟',
      kopf: ['', 'wohin? (Akkusativ)', 'wo? (Dativ)'],
      zeilen: [['maskulin', 'auf **den** Tisch', 'auf **dem** Tisch'], ['feminin', 'an **die** Wand', 'an **der** Wand'], ['neutral', 'in **das** (ins) Regal', 'in **dem** (im) Regal'], ['Plural', 'zwischen **die** Bücher', 'zwischen **den** Büchern']] },
    { titel: 'Präteritum', ar: 'الماضي البسيط',
      kopf: ['Bewegung', 'Präteritum', 'Position', 'Präteritum'],
      zeilen: [['legen', 'legte', 'liegen', '**lag**'], ['stellen', 'stellte', 'stehen', '**stand**'], ['setzen', 'setzte', 'sitzen', '**saß**'], ['hängen', 'hängte', 'hängen', '**hing**']] }
  ],

  // [Verb, Arabisch, Präteritum / Perfekt, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['liegen', 'يكون موضوعًا / مستلقيًا', 'lag / hat gelegen', 'Das Buch **liegt** auf dem Tisch.', 'الكتاب على الطاولة.'],
      ['stehen', 'يكون واقفًا', 'stand / hat gestanden', 'Die Flasche **steht** im Kühlschrank.', 'الزجاجة في الثلاجة.'],
      ['sitzen', 'يجلس', 'saß / hat gesessen', 'Wir **sitzen** im Wohnzimmer.', 'نجلس في غرفة المعيشة.'],
      ['hängen', 'يكون معلّقًا', 'hing / hat gehangen', 'Das Bild **hängt** an der Wand.', 'الصورة معلّقة على الحائط.']
    ],
    a2: [
      ['legen', 'يضع (أفقيًّا)', 'legte / hat gelegt', 'Ich **lege** den Brief auf den Tisch.', 'أضع الرسالة على الطاولة.'],
      ['stellen', 'يضع (واقفًا)', 'stellte / hat gestellt', 'Ich **stelle** die Vase auf den Tisch.', 'أضع المزهريّة على الطاولة.'],
      ['setzen', 'يُجلس', 'setzte / hat gesetzt', 'Er **setzt** das Kind auf den Stuhl.', 'يُجلس الطفل على الكرسي.'],
      ['hängen', 'يعلّق', 'hängte / hat gehängt', 'Sie **hängt** die Jacke an den Haken.', 'تعلّق السترة على المشجب.'],
      ['sich setzen', 'يجلس (حركة)', 'setzte sich / hat sich gesetzt', '**Setzen** Sie sich bitte!', 'تفضّل بالجلوس!'],
      ['sich legen', 'يستلقي', 'legte sich / hat sich gelegt', 'Ich **lege** mich aufs Sofa.', 'أستلقي على الكنبة.']
    ],
    b1: [
      ['stecken (Bewegung)', 'يُدخل', 'steckte / hat gesteckt', 'Ich **stecke** das Handy in die Tasche.', 'أضع الهاتف في الجيب.'],
      ['stecken (Position)', 'يكون داخل', 'steckte / hat gesteckt', 'Der Schlüssel **steckt** im Schloss.', 'المفتاح في القفل.'],
      ['sich stellen', 'يقف (حركة)', 'stellte sich / hat sich gestellt', 'Bitte **stellen** Sie sich in die Schlange.', 'من فضلك قف في الطابور.'],
      ['legen (Termin)', 'يحدّد', 'legte / hat gelegt', 'Wir **legen** das Treffen auf Montag.', 'نحدّد الاجتماع يوم الاثنين.'],
      ['stellen (Frage)', 'يطرح', 'stellte / hat gestellt', 'Darf ich eine Frage **stellen**?', 'هل يمكنني أن أطرح سؤالًا؟'],
      ['liegen (Ort)', 'يقع', 'lag / hat gelegen', 'Hannover **liegt** in Niedersachsen.', 'هانوفر تقع في ولاية سكسونيا السفلى.'],
      ['stehen (Text)', 'مكتوب', 'stand / hat gestanden', 'Was **steht** in dem Brief?', 'ماذا مكتوب في الرسالة؟'],
      ['stehen (+ Dat.)', 'يليق بـ', 'stand / hat gestanden', 'Das Kleid **steht** dir gut.', 'الفستان يليق بك.'],
      ['legen (Wert auf)', 'يهتمّ بـ', 'legte / hat gelegt', 'Ich **lege** Wert auf Pünktlichkeit.', 'أهتمّ بالالتزام بالمواعيد.'],
      ['ausstellen', 'يُصدر (وثيقة)', 'stellte aus / hat ausgestellt', 'Das Amt **stellt** den Pass **aus**.', 'المكتب يُصدر الجواز.'],
      ['hinlegen', 'يضع / يستلقي', 'legte hin / hat hingelegt', 'Ich **lege** mich kurz **hin**.', 'سأستلقي قليلًا.'],
      ['abstellen', 'يركن / يضع', 'stellte ab / hat abgestellt', 'Wo kann ich das Fahrrad **abstellen**?', 'أين يمكنني أن أركن الدراجة؟'],
      ['aufhängen', 'يعلّق', 'hängte auf / hat aufgehängt', 'Ich **hänge** die Wäsche **auf**.', 'أنشر الغسيل.'],
      ['sitzen bleiben', 'يبقى جالسًا / يرسب (عاميّة)', 'blieb sitzen / ist sitzen geblieben', 'Bleiben Sie bitte **sitzen**!', 'ابقَ جالسًا من فضلك!']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['in', 'في / داخل', 'Ich stelle die Milch **in den** Kühlschrank. → Sie steht **im** Kühlschrank.', 'أضع الحليب في الثلاجة. ← هو في الثلاجة.', '📦', 'ins = in das · im = in dem'],
    ['an', 'على (جانب) / عند', 'Ich hänge das Bild **an die** Wand. → Es hängt **an der** Wand.', 'أعلّق الصورة. ← هي على الحائط.', '🖼️', 'am = an dem'],
    ['auf', 'على (سطح)', 'Ich lege das Buch **auf den** Tisch. → Es liegt **auf dem** Tisch.', 'أضع الكتاب على الطاولة.', '📗', 'aufs = auf das'],
    ['unter', 'تحت', 'Ich stelle die Schuhe **unter das** Bett. → Sie stehen **unter dem** Bett.', 'أضع الأحذية تحت السرير.', '👟', ''],
    ['über', 'فوق (بدون لمس)', 'Ich hänge die Lampe **über den** Tisch. → Sie hängt **über dem** Tisch.', 'أعلّق المصباح فوق الطاولة.', '💡', ''],
    ['vor', 'أمام', 'Ich stelle das Auto **vor das** Haus. → Es steht **vor dem** Haus.', 'أركن السيارة أمام البيت.', '🚗', ''],
    ['hinter', 'خلف', 'Er stellt das Fahrrad **hinter den** Baum. → Es steht **hinter dem** Baum.', 'يضع الدراجة خلف الشجرة.', '🚲', ''],
    ['neben', 'بجانب', 'Ich setze mich **neben die** Oma. → Ich sitze **neben der** Oma.', 'أجلس بجانب الجدّة.', '👵', ''],
    ['zwischen', 'بين', 'Ich lege den Zettel **zwischen die** Bücher. → Er liegt **zwischen den** Büchern.', 'أضع الورقة بين الكتب.', '📚', 'Dativ Plural + n']
  ],
  praepHinweis: 'wohin؟ ← Akkusativ (حركة). wo؟ ← Dativ (وضع).',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Bewegung oder Position?', ar: 'اختر الفعل الصحيح', niveau: 'B1', items: [
      { s: 'Ich ___ das Buch auf den Tisch.', o: ['lege', 'liege', 'lage'], a: 0, w: 'Bewegung + Akk. ← legen.' },
      { s: 'Das Buch ___ auf dem Tisch.', o: ['liegt', 'legt', 'lag'], a: 0, w: 'Position + Dat. ← liegen.' },
      { s: 'Er ___ die Flasche in den Kühlschrank.', o: ['stellt', 'steht', 'stand'], a: 0, w: 'Bewegung ← stellen.' },
      { s: 'Die Flasche ___ im Kühlschrank.', o: ['steht', 'stellt', 'stehen'], a: 0, w: 'Position ← stehen.' },
      { s: 'Die Kinder ___ am Tisch und essen.', o: ['sitzen', 'setzen', 'sitzt'], a: 0, w: 'Position ← sitzen.' },
      { s: 'Bitte ___ Sie sich!', o: ['setzen', 'sitzen', 'sitzt'], a: 0, w: 'Bewegung ← sich setzen.' },
      { s: 'Das Bild ___ schief an der Wand.', o: ['hängt', 'hängen', 'hängte'], a: 0, w: 'Position ← hängt.' },
      { s: 'Wir ___ das Poster an die Tür.', o: ['hängen', 'hängt', 'hingen'], a: 0, w: 'wir ← hängen.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Akkusativ oder Dativ?', ar: 'Akkusativ أم Dativ؟', niveau: 'B1', items: [
      { s: 'Ich lege die Zeitung auf ___ Sofa.', o: ['das', 'dem'], a: 0, w: 'wohin? ← Akk.' },
      { s: 'Die Zeitung liegt auf ___ Sofa.', o: ['dem', 'das'], a: 0, w: 'wo? ← Dat.' },
      { s: 'Sie stellt die Blumen auf ___ Balkon.', o: ['den', 'dem'], a: 0, w: 'der Balkon, wohin? ← den.' },
      { s: 'Die Blumen stehen auf ___ Balkon.', o: ['dem', 'den'], a: 0, w: 'wo? ← dem.' },
      { s: 'Ich hänge die Uhr an ___ Wand.', o: ['die', 'der'], a: 0, w: 'die Wand, wohin? ← die.' },
      { s: 'Die Uhr hängt an ___ Wand.', o: ['der', 'die'], a: 0, w: 'wo? ← der.' },
      { s: 'Der Hund liegt unter ___ Tisch.', o: ['dem', 'den'], a: 0, w: 'wo? ← dem.' },
      { s: 'Der Hund legt sich unter ___ Tisch.', o: ['den', 'dem'], a: 0, w: 'wohin? ← den.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze das Verb', ar: 'أكمل بالفعل المناسب', niveau: 'B1', items: [
      { s: 'Wo ist mein Handy? – Es ___ auf dem Sofa.', a: ['liegt'], w: 'flach, wo? ← liegt.' },
      { s: 'Wohin soll ich die Tassen ___? – In den Schrank.', a: ['stellen'], w: 'wohin? + stehend ← stellen.' },
      { s: 'Der Vater ___ das Baby ins Bett.', a: ['legt'], w: 'Bewegung ← legt.' },
      { s: 'Oma ___ im Sessel und liest.', a: ['sitzt'], w: 'Position ← sitzt.' },
      { s: 'Ich ___ den Mantel an die Garderobe.', a: ['hänge'], w: 'ich ← hänge.' },
      { s: 'Der Schlüssel ___ noch in der Tür.', a: ['steckt'], w: 'Position ← steckt.' },
      { s: 'Das Auto ___ in der Garage.', a: ['steht'], w: 'Position ← steht.' },
      { s: 'Ich ___ mich kurz aufs Bett, ich bin so müde.', a: ['lege'], w: 'sich legen.' }
    ] },
    { id: 'u4', typ: 'sortieren', titel: 'wohin oder wo?', ar: 'إلى أين أم أين؟', niveau: 'B1',
      gruppen: ['wohin? (Akkusativ)', 'wo? (Dativ)'], items: [
      { s: 'Ich stelle die Lampe *neben das* Bett.', a: 0, w: 'Bewegung.' },
      { s: 'Die Lampe steht *neben dem* Bett.', a: 1, w: 'Position.' },
      { s: 'Er setzt sich *auf die* Bank.', a: 0, w: 'Bewegung.' },
      { s: 'Er sitzt *auf der* Bank.', a: 1, w: 'Position.' },
      { s: 'Sie legt die Brille *in die* Schublade.', a: 0, w: 'Bewegung.' },
      { s: 'Die Brille liegt *in der* Schublade.', a: 1, w: 'Position.' },
      { s: 'Wir hängen die Fahne *über die* Tür.', a: 0, w: 'Bewegung.' },
      { s: 'Die Fahne hängt *über der* Tür.', a: 1, w: 'Position.' }
    ] },
    { id: 'u5', typ: 'mc', titel: 'Perfekt: gelegt oder gelegen?', ar: 'Perfekt: أيّ تصريف؟', niveau: 'B1', items: [
      { s: 'Ich habe die Schlüssel auf den Tisch ___.', o: ['gelegt', 'gelegen'], a: 0, w: 'Bewegung ← gelegt.' },
      { s: 'Die Schlüssel haben den ganzen Tag auf dem Tisch ___.', o: ['gelegen', 'gelegt'], a: 0, w: 'Position ← gelegen.' },
      { s: 'Wir haben stundenlang im Café ___.', o: ['gesessen', 'gesetzt'], a: 0, w: 'Position ← gesessen.' },
      { s: 'Sie hat das Kind auf den Stuhl ___.', o: ['gesetzt', 'gesessen'], a: 0, w: 'Bewegung ← gesetzt.' },
      { s: 'Ich habe die Milch in den Kühlschrank ___.', o: ['gestellt', 'gestanden'], a: 0, w: 'Bewegung ← gestellt.' },
      { s: 'Das Auto hat zwei Wochen vor dem Haus ___.', o: ['gestanden', 'gestellt'], a: 0, w: 'Position ← gestanden.' },
      { s: 'Ich habe die Wäsche auf den Balkon ___.', o: ['gehängt', 'gehangen'], a: 0, w: 'Bewegung ← gehängt.' },
      { s: 'Das Bild hat jahrelang im Flur ___.', o: ['gehangen', 'gehängt'], a: 0, w: 'Position ← gehangen.' }
    ] },
    { id: 'u6', typ: 'satzbau', titel: 'Bilde Sätze', ar: 'رتّب الكلمات', niveau: 'B1', items: [
      { w: ['Ich', 'stelle', 'die', 'Vase', 'auf', 'den', 'Tisch'], p: '.', alt: [], ar: 'أضع المزهريّة على الطاولة.', g: 'Bewegung + Akk.' },
      { w: ['Die', 'Vase', 'steht', 'auf', 'dem', 'Tisch'], p: '.', alt: [['Auf', 'dem', 'Tisch', 'steht', 'die', 'Vase']], ar: 'المزهريّة على الطاولة.', g: 'Position + Dat.' },
      { w: ['Er', 'hat', 'sich', 'neben', 'mich', 'gesetzt'], p: '.', alt: [], ar: 'جلس بجانبي.', g: 'sich setzen + Akk.' },
      { w: ['Wohin', 'hast', 'du', 'meine', 'Brille', 'gelegt'], p: '?', alt: [], ar: 'أين وضعت نظّارتي؟', g: 'wohin? + legen.' },
      { w: ['Der', 'Mantel', 'hängt', 'an', 'der', 'Garderobe'], p: '.', alt: [['An', 'der', 'Garderobe', 'hängt', 'der', 'Mantel']], ar: 'المعطف معلّق على المشجب.', g: 'Position.' },
      { w: ['Wir', 'haben', 'im', 'Garten', 'gesessen'], p: '.', alt: [['Im', 'Garten', 'haben', 'wir', 'gesessen']], ar: 'جلسنا في الحديقة.', g: 'Perfekt Position.' }
    ] },
    { id: 'u7', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Ich liege das Buch auf den Tisch.', f: 1, k: 'lege', w: 'Bewegung ← legen.' },
      { s: 'Die Tasse steht auf den Tisch, neben der Kanne.', f: 4, k: 'dem', w: 'wo? ← Dativ.' },
      { s: 'Bitte sitzen Sie sich hierhin.', f: 1, k: 'setzen', w: 'Bewegung ← sich setzen.' },
      { s: 'Ich habe das Bild an die Wand gehangen und dann gegessen.', f: 7, k: 'gehängt', w: 'Bewegung ← gehängt.' },
      { s: 'Wir haben lange im Park gesetzt und geredet.', f: 5, k: 'gesessen', w: 'Position ← gesessen.' },
      { s: 'Stell die Milch in dem Kühlschrank, bitte.', f: 4, k: 'den', w: 'wohin? ← Akkusativ.' }
    ] },
    { id: 'u8', typ: 'luecke', titel: 'Ergänze den Artikel', ar: 'أكمل أداة التعريف', niveau: 'B1', items: [
      { s: 'Ich lege das Handy auf ___ Schreibtisch. (der)', a: ['den'], w: 'wohin? ← den.' },
      { s: 'Das Handy liegt auf ___ Schreibtisch. (der)', a: ['dem'], w: 'wo? ← dem.' },
      { s: 'Ich stelle den Koffer neben ___ Tür. (die)', a: ['die'], w: 'wohin? ← die.' },
      { s: 'Der Koffer steht neben ___ Tür. (die)', a: ['der'], w: 'wo? ← der.' },
      { s: 'Die Katze sitzt zwischen ___ Kissen. (Plural)', a: ['den'], w: 'wo? Plural ← den.' },
      { s: 'Sie hängt die Lampe über ___ Bett. (das)', a: ['das'], w: 'wohin? ← das.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Die neue Wohnung einrichten', ar: 'ترتيب الشقة الجديدة', niveau: 'B1', stimme: 'w',
      saetze: [
        'Heute richten wir endlich unser Wohnzimmer ein.',
        'Das große Sofa **stellen** wir an die Wand gegenüber vom Fenster.',
        'Den Teppich aus Ägypten **legen** wir vor das Sofa.',
        'Über das Sofa **hängen** wir ein Bild vom Nil.',
        'Der Fernseher **steht** schon auf dem kleinen Schrank in der Ecke.',
        'Die Bücher **stellen** wir ins Regal neben die Tür.',
        'Mein Mann hat die Lampe über den Esstisch **gehängt**.',
        'Am Abend **sitzen** wir zufrieden auf dem Sofa und trinken Tee.'
      ],
      fragen: [
        { s: 'Wo steht das Sofa?', o: ['an der Wand gegenüber vom Fenster', 'neben der Tür', 'in der Ecke'], a: 0, w: 'an die Wand gegenüber vom Fenster.' },
        { s: 'Woher kommt der Teppich?', o: ['aus Ägypten', 'aus der Türkei', 'aus Deutschland'], a: 0, w: 'aus Ägypten.' },
        { s: 'Was hängt über dem Sofa?', o: ['ein Bild vom Nil', 'eine Lampe', 'ein Spiegel'], a: 0, w: 'ein Bild vom Nil.' },
        { s: 'Wo stehen die Bücher?', o: ['im Regal neben der Tür', 'auf dem Schrank', 'unter dem Fernseher'], a: 0, w: 'ins Regal neben die Tür.' }
      ] },
    { id: 'h2', titel: 'Wo sind meine Schlüssel?', ar: 'أين مفاتيحي؟', niveau: 'B1', stimme: 'm',
      saetze: [
        'Ich suche schon seit zehn Minuten meine Schlüssel.',
        'Normalerweise **hänge** ich sie an den Haken neben der Tür.',
        'Aber dort **hängen** sie heute nicht.',
        'Vielleicht habe ich sie auf den Küchentisch **gelegt**?',
        'Nein, auf dem Tisch **liegt** nur die Zeitung.',
        'Habe ich sie in die Jackentasche **gesteckt**?',
        'Ah, da sind sie! Sie **stecken** noch in der Tür, von außen!',
        'Zum Glück hat sie niemand mitgenommen.'
      ],
      fragen: [
        { s: 'Wo hängt er die Schlüssel normalerweise hin?', o: ['an den Haken neben der Tür', 'in die Jackentasche', 'auf den Küchentisch'], a: 0, w: 'an den Haken neben der Tür.' },
        { s: 'Was liegt auf dem Küchentisch?', o: ['die Zeitung', 'die Schlüssel', 'sein Handy'], a: 0, w: 'nur die Zeitung.' },
        { s: 'Wo sind die Schlüssel am Ende?', o: ['in der Tür, von außen', 'in der Jacke', 'unter dem Sofa'], a: 0, w: 'Sie stecken noch in der Tür.' },
        { s: 'Wie lange sucht er schon?', o: ['zehn Minuten', 'eine Stunde', 'zwei Minuten'], a: 0, w: 'seit zehn Minuten.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich ___ den Teller auf den Tisch.', o: ['stelle', 'stehe', 'stand'], a: 0, w: 'Bewegung ← stellen.' },
    { typ: 'mc', s: 'Der Teller ___ auf dem Tisch.', o: ['steht', 'stellt', 'stehen'], a: 0, w: 'Position ← stehen.' },
    { typ: 'mc', s: 'Die Katze ___ auf dem Sofa und schläft.', o: ['liegt', 'legt', 'lag'], a: 0, w: 'Position ← liegen.' },
    { typ: 'mc', s: 'Er ___ sich auf den Stuhl.', o: ['setzt', 'sitzt', 'saß'], a: 0, w: 'Bewegung ← sich setzen.' },
    { typ: 'mc', s: 'Ich hänge die Jacke in ___ Schrank.', o: ['den', 'dem', 'der'], a: 0, w: 'wohin? ← den.' },
    { typ: 'mc', s: 'Die Jacke hängt in ___ Schrank.', o: ['dem', 'den', 'das'], a: 0, w: 'wo? ← dem.' },
    { typ: 'mc', s: 'Wir haben zwei Stunden im Wartezimmer ___.', o: ['gesessen', 'gesetzt', 'gesitzt'], a: 0, w: 'Position ← gesessen.' },
    { typ: 'mc', s: 'Ich habe das Bild an die Wand ___.', o: ['gehängt', 'gehangen', 'hängt'], a: 0, w: 'Bewegung ← gehängt.' },
    { typ: 'mc', s: 'Wohin hast du die Butter ___?', o: ['gestellt', 'gestanden', 'gestehen'], a: 0, w: 'wohin? ← gestellt.' },
    { typ: 'mc', s: 'Der Schlüssel ___ im Schloss.', o: ['steckt', 'stellt', 'legt'], a: 0, w: 'stecken.' },
    { typ: 'mc', s: 'Gestern ___ das Paket vor der Tür.', o: ['lag', 'legte', 'liegte'], a: 0, w: 'Präteritum ← lag.' },
    { typ: 'mc', s: 'Hannover ___ in Niedersachsen.', o: ['liegt', 'legt', 'steht'], a: 0, w: 'Ort ← liegen.' },
    { typ: 'luecke', s: 'Ich ___ das Kind ins Bett. (legen/liegen)', a: ['lege'], w: 'Bewegung ← lege.' },
    { typ: 'luecke', s: 'Das Kind ___ im Bett. (legen/liegen)', a: ['liegt'], w: 'Position ← liegt.' },
    { typ: 'luecke', s: 'Die Gäste ___ schon am Tisch. (setzen/sitzen)', a: ['sitzen'], w: 'Position ← sitzen.' },
    { typ: 'luecke', s: 'Stell die Schuhe bitte vor ___ Tür! (die)', a: ['die'], w: 'wohin? ← die.' },
    { typ: 'luecke', s: 'Die Schuhe stehen vor ___ Tür. (die)', a: ['der'], w: 'wo? ← der.' },
    { typ: 'luecke', s: 'Das Buch hat lange im Regal ___. (liegen)', a: ['gelegen'], w: 'Position ← gelegen.' },
    { typ: 'luecke', s: 'Ich habe die Tassen in den Schrank ___. (stellen)', a: ['gestellt'], w: 'Bewegung ← gestellt.' },
    { typ: 'luecke', s: 'Er ___ sich neben seine Frau. (setzen)', a: ['setzt'], w: 'er ← setzt.' }
  ]
};
