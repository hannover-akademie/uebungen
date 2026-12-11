/* Grammatiktrainer – Modul Irreale Vergleiche und irreale Folgen (B2–C1)
   als ob / als wenn (Verb am Ende), als (Verb direkt nach als); zu …, als dass; ohne dass + Konj. II; sonst/andernfalls */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-irreale-vergleiche'] = {
  id: 'b2-irreale-vergleiche', titel: 'Irreale Vergleiche und irreale Folgen', ar: 'التشبيه غير الواقعي والنتيجة غير الواقعية (als ob)', niveau: 'B2–C1',
  intro: 'نستخدم als ob لنقول «كأنّ …»: الشيء يبدو هكذا، لكنّه ليس حقيقيًّا. ونتعلّم أيضًا «zu …, als dass» = «أكثر من أن …»، أي أنّ النتيجة لا تحدث.',
  tabVerben: ['🎭', 'أمثلة'],
  tabPraep: ['🔗', 'الروابط'],
  verbenTitel: 'Typische Ausdrücke mit als ob',
  verbenAr: 'عبارات شائعة مع als ob',
  verbenText: 'العمود الثالث يبيّن الزمن: الآن أو قبل ذلك.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن عبارة',
  praepTitel: 'Konnektoren',
  praepAr: 'روابط التشبيه والنتيجة غير الواقعية',
  praepSvg: 'nebensatz',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى als ob و zu …, als dass. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'als ob / als wenn', ar: 'als ob و als wenn = كأنّ', svg: 'nebensatz',
      text: 'جملة als ob جملة فرعية، فالفعل في آخرها. نستخدم فيها Konjunktiv II. ونضع قبلها غالبًا: Er tut so, … / Es sieht so aus, … / Sie fühlt sich, …',
      bsp: [['Er tut so, **als ob** er alles **wüsste**.', 'يتصرّف كأنّه يعرف كل شيء.'],
            ['Es sieht so aus, **als ob** es gleich regnen **würde**.', 'يبدو كأنّ المطر سينزل حالًا.'],
            ['Sie redet, **als wenn** sie die Chefin **wäre**.', 'تتكلّم كأنّها المديرة.']] },
    { titel: 'als + Verb', ar: 'als ثم الفعل مباشرة', svg: 'pos1',
      text: 'يمكن أن نحذف ob. عندها يأتي الفعل مباشرة بعد als.',
      bsp: [['Er tut so, **als wüsste** er alles.', 'يتصرّف كأنّه يعرف كل شيء.'],
            ['Sie sieht aus, **als hätte** sie nicht geschlafen.', 'تبدو كأنّها لم تنم.'],
            ['Mir ist, **als wäre** ich hier schon einmal gewesen.', 'أشعر كأنّي كنت هنا من قبل.']] },
    { titel: 'Gleichzeitig oder vorher?', ar: 'في نفس الوقت أم قبل ذلك؟', svg: 'temp-strahl',
      text: 'في نفس الوقت: hätte / wäre / würde + مصدر. قبل ذلك: hätte / wäre + اسم المفعول.',
      bsp: [['Er sieht aus, als ob er krank **wäre**.', 'يبدو كأنّه مريض (الآن).'],
            ['Er sieht aus, als ob er krank **gewesen wäre**.', 'يبدو كأنّه كان مريضًا (قبل ذلك).'],
            ['Sie tut so, als ob sie nichts **gehört hätte**.', 'تتظاهر كأنّها لم تسمع شيئًا.']] },
    { titel: 'zu …, als dass', ar: 'zu … als dass = أكثر من أن', svg: '',
      text: 'النتيجة لا تحدث لأنّ الصفة كبيرة جدًّا. في جملة als dass نستخدم Konjunktiv II.',
      bsp: [['Das Wasser ist **zu** kalt, **als dass** man baden **könnte**.', 'الماء بارد جدًّا لدرجة أنّه لا يمكن السباحة.'],
            ['Er ist **zu** jung, **als dass** er den Vertrag unterschreiben **dürfte**.', 'هو صغير جدًّا ولا يُسمح له أن يوقّع العقد.']] },
    { titel: 'ohne dass + Konjunktiv II', ar: 'ohne dass مع Konjunktiv II', svg: '',
      text: 'بعد ohne dass يمكن أن نستخدم Konjunktiv II، لنقول إنّ الشيء المتوقّع لم يحدث.',
      bsp: [['Sie ging, **ohne dass** jemand sie bemerkt **hätte**.', 'ذهبت دون أن يلاحظها أحد.'],
            ['Er hat drei Jahre hier gewohnt, **ohne dass** er die Nachbarn kennengelernt **hätte**.', 'سكن هنا ثلاث سنوات دون أن يتعرّف على الجيران.']] }
  ],

  tabellen: [
    { titel: 'Drei Formen des irrealen Vergleichs', ar: 'ثلاث صيغ للتشبيه غير الواقعي',
      kopf: ['Form', 'Gegenwart', 'Vergangenheit'],
      zeilen: [['als ob', 'als ob er krank wäre', 'als ob er krank gewesen wäre'], ['als wenn', 'als wenn er krank wäre', 'als wenn er krank gewesen wäre'], ['als', 'als wäre er krank', 'als wäre er krank gewesen']] },
    { titel: 'Typische Einleitungen', ar: 'بدايات شائعة',
      kopf: ['Deutsch', 'Arabisch'],
      zeilen: [['Er tut so, als ob …', 'يتظاهر كأنّ …'], ['Es sieht so aus, als ob …', 'يبدو كأنّ …'], ['Es klingt, als ob …', 'يبدو من الصوت كأنّ …'], ['Ich habe das Gefühl, als ob …', 'عندي شعور كأنّ …'], ['Sie benimmt sich, als ob …', 'تتصرّف كأنّ …']] }
  ],

  // [Ausdruck, Arabisch, Zeit, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['so tun, als ob', 'يتظاهر', 'gleichzeitig', 'Er **tut so, als ob** er schlafen **würde**.', 'يتظاهر بأنّه نائم.'],
      ['aussehen, als ob', 'يبدو كأنّ', 'gleichzeitig', 'Du **siehst aus, als ob** du müde **wärst**.', 'تبدو كأنّك متعب.'],
      ['klingen, als ob', 'يبدو من الصوت', 'gleichzeitig', 'Das **klingt, als ob** du erkältet **wärst**.', 'صوتك يبدو كأنّك مزكوم.'],
      ['sich fühlen, als ob', 'يشعر كأنّ', 'gleichzeitig', 'Ich **fühle mich, als ob** ich hundert Jahre alt **wäre**.', 'أشعر كأنّي عمري مئة سنة.'],
      ['reden, als ob', 'يتكلّم كأنّ', 'gleichzeitig', 'Sie **redet, als ob** sie alles **wüsste**.', 'تتكلّم كأنّها تعرف كل شيء.'],
      ['Es scheint, als ob', 'يبدو أنّ', 'gleichzeitig', '**Es scheint, als ob** niemand zu Hause **wäre**.', 'يبدو كأنّه لا أحد في البيت.']
    ],
    b2: [
      ['so tun, als hätte …', 'يتظاهر كأنّه …', 'vorher', 'Er **tut so, als hätte** er nichts **gesehen**.', 'يتظاهر كأنّه لم يرَ شيئًا.'],
      ['aussehen, als wäre …', 'يبدو كأنّه كان …', 'vorher', 'Die Wohnung **sieht aus, als wäre** ein Sturm **durchgezogen**.', 'الشقة تبدو كأنّ عاصفة مرّت بها.'],
      ['sich benehmen, als ob', 'يتصرّف كأنّ', 'gleichzeitig', 'Er **benimmt sich, als ob** ihm das Haus **gehören würde**.', 'يتصرّف كأنّ البيت ملكه.'],
      ['das Gefühl haben, als ob', 'عنده شعور كأنّ', 'vorher', 'Ich **habe das Gefühl, als ob** ich dich schon lange **gekannt hätte**.', 'عندي شعور كأنّي أعرفك منذ زمن.'],
      ['zu …, als dass', 'أكثر من أن', 'Folge', 'Der Koffer ist **zu** schwer, **als dass** ich ihn tragen **könnte**.', 'الحقيبة ثقيلة جدًّا ولا أستطيع حملها.'],
      ['nicht genug …, als dass', 'ليس كافيًا لـ', 'Folge', 'Er verdient **nicht genug**, **als dass** er sich ein Auto leisten **könnte**.', 'لا يكسب ما يكفي ليشتري سيارة.'],
      ['ohne dass … hätte', 'دون أن', 'Folge', 'Er kam herein, **ohne dass** er **geklopft hätte**.', 'دخل دون أن يطرق الباب.'],
      ['als (ohne ob)', 'كأنّ', 'gleichzeitig', 'Es war, **als wäre** die Zeit stehen geblieben.', 'كان كأنّ الوقت توقّف.']
    ]
  },

  // [Konnektor, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['als ob', 'كأنّ', 'Er tut so, **als ob** er krank **wäre**.', 'يتظاهر كأنّه مريض.', '🎭', 'Verb am Ende'],
    ['als wenn', 'كأنّ', 'Sie lacht, **als wenn** nichts passiert **wäre**.', 'تضحك كأنّ شيئًا لم يحدث.', '🎭', 'wie als ob'],
    ['als + Verb', 'كأنّ', 'Er tut so, **als wäre** er krank.', 'يتظاهر كأنّه مريض.', '⚡', 'Verb direkt nach als'],
    ['zu …, als dass', 'أكثر من أن', 'Es ist **zu** spät, **als dass** wir noch kommen **könnten**.', 'الوقت متأخّر جدًّا لنأتي.', '🚫', 'Folge passiert nicht'],
    ['ohne dass', 'دون أن', 'Er ging, **ohne dass** er sich verabschiedet **hätte**.', 'ذهب دون أن يودّع.', '🚶', 'Konjunktiv II möglich'],
    ['sonst / andernfalls', 'وإلّا', 'Beeil dich, **sonst** verpassen wir den Zug.', 'أسرع وإلّا فاتنا القطار.', '⚠️', 'Hauptsatz: Verb auf Position 2']
  ],
  praepHinweis: 'بعد als ob و als wenn: الفعل في الآخر. بعد als وحدها: الفعل مباشرة بعد als.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Wähle die richtige Form', ar: 'اختر الصيغة الصحيحة', niveau: 'B2', items: [
      { s: 'Er tut so, als ob er krank ___.', o: ['wäre', 'ist', 'sei gewesen'], a: 0, w: 'als ob ← Konjunktiv II.' },
      { s: 'Sie tut so, als ___ sie nichts gehört.', o: ['hätte', 'ob hätte', 'wenn'], a: 0, w: 'als + Verb.' },
      { s: 'Du siehst aus, als ob du nicht geschlafen ___.', o: ['hättest', 'wärst', 'würdest'], a: 0, w: 'schlafen ← hättest.' },
      { s: 'Er redet, als ob er der Chef ___.', o: ['wäre', 'hätte', 'würde'], a: 0, w: 'sein ← wäre.' },
      { s: 'Es klingt, als ob jemand an der Tür ___.', o: ['wäre', 'ist gewesen', 'sein würde'], a: 0, w: 'gleichzeitig ← wäre.' },
      { s: 'Der Text ist zu schwer, als dass ich ihn verstehen ___.', o: ['könnte', 'kann', 'konnte'], a: 0, w: 'als dass ← Konjunktiv II.' },
      { s: 'Sie lachte, als wenn nichts passiert ___.', o: ['wäre', 'hätte', 'würde'], a: 0, w: 'passieren ← wäre.' },
      { s: 'Er ging, ohne dass ihn jemand gesehen ___.', o: ['hätte', 'wäre', 'würde'], a: 0, w: 'sehen ← hätte.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze das Verb', ar: 'أكمل بالفعل المناسب', niveau: 'B2', items: [
      { s: 'Er tut so, als ob er reich ___. (sein)', a: ['wäre'], w: 'wäre.' },
      { s: 'Sie tut so, als ___ sie keine Zeit. (haben)', a: ['hätte'], w: 'als + Verb: hätte.' },
      { s: 'Du siehst aus, als ob du einen Geist gesehen ___. (haben)', a: ['hättest'], w: 'hättest gesehen.' },
      { s: 'Es ist zu kalt, als dass wir draußen sitzen ___. (können)', a: ['könnten'], w: 'könnten.' },
      { s: 'Mir ist, als ___ ich hier schon einmal gewesen. (sein)', a: ['wäre'], w: 'als wäre.' },
      { s: 'Er ist weggegangen, ohne dass er sich verabschiedet ___. (haben)', a: ['hätte'], w: 'hätte verabschiedet.' }
    ] },
    { id: 'u3', typ: 'satzbau', titel: 'Bilde Sätze mit als ob und als', ar: 'رتّب الجمل مع als ob و als', niveau: 'B2', items: [
      { w: ['Er', 'tut', 'so,', 'als', 'ob', 'er', 'alles', 'wüsste'], p: '.', alt: [], ar: 'يتظاهر كأنّه يعرف كل شيء.', g: 'als ob … wüsste (Verb am Ende).' },
      { w: ['Er', 'tut', 'so,', 'als', 'wüsste', 'er', 'alles'], p: '.', alt: [], ar: 'يتظاهر كأنّه يعرف كل شيء.', g: 'als + Verb.' },
      { w: ['Sie', 'sieht', 'aus,', 'als', 'ob', 'sie', 'geweint', 'hätte'], p: '.', alt: [], ar: 'تبدو كأنّها بكت.', g: 'Vergangenheit: geweint hätte.' },
      { w: ['Das', 'Essen', 'ist', 'zu', 'scharf,', 'als', 'dass', 'ich', 'es', 'essen', 'könnte'], p: '.', alt: [], ar: 'الطعام حارّ جدًّا ولا أستطيع أكله.', g: 'zu …, als dass + könnte.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'als ob, als oder als dass?', ar: 'als ob أم als أم als dass؟', niveau: 'B2', items: [
      { s: 'Er benimmt sich, ___ er hier wohnen würde.', o: ['als ob', 'als', 'als dass'], a: 0, w: 'Verb am Ende ← als ob.' },
      { s: 'Er benimmt sich, ___ würde er hier wohnen.', o: ['als', 'als ob', 'als dass'], a: 0, w: 'Verb direkt danach ← als.' },
      { s: 'Die Musik ist zu laut, ___ man sich unterhalten könnte.', o: ['als dass', 'als ob', 'als'], a: 0, w: 'zu … als dass.' },
      { s: 'Es sieht so aus, ___ der Winter vorbei wäre.', o: ['als ob', 'als dass', 'als'], a: 0, w: 'Verb am Ende ← als ob.' },
      { s: 'Sie ist zu müde, ___ sie noch arbeiten könnte.', o: ['als dass', 'als ob', 'als'], a: 0, w: 'zu … als dass.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Er tut so, als ob er wäre krank, aber er ist gesund.', f: 6, k: '(am Ende: krank wäre)', w: 'als ob: Verb am Ende.' },
      { s: 'Sie tut so, als ob sie mich nicht kennen wird, aber sie kennt mich.', f: 9, k: 'würde', w: 'irreal ← Konjunktiv II: kennen würde.' },
      { s: 'Er sieht aus, als er hätte drei Nächte nicht geschlafen.', f: 4, k: 'hätte er', w: 'als + Verb, dann Subjekt.' },
      { s: 'Der Berg ist zu hoch, als ob wir ihn besteigen könnten.', f: 6, k: 'dass', w: 'zu …, als dass.' },
      { s: 'Sie redet, als ob sie alles gewusst wäre, aber sie weiß nichts.', f: 7, k: 'hätte', w: 'wissen ← hätte gewusst.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Der neue Kollege', ar: 'الزميل الجديد', niveau: 'B2', stimme: 'w',
      saetze: [
        'Seit Montag haben wir einen neuen Kollegen im Team.',
        'Er redet in jeder Besprechung, **als ob** er schon zehn Jahre hier **arbeiten würde**.',
        'Gestern hat er so getan, **als hätte** er das ganze Projekt allein **geplant**.',
        'Dabei war die Aufgabe viel **zu** groß, **als dass** eine Person sie allein **hätte** schaffen **können**.',
        'Trotzdem ist er freundlich, und ich glaube, er möchte einfach einen guten Eindruck machen.'
      ],
      fragen: [
        { s: 'Seit wann ist der Kollege im Team?', o: ['seit Montag', 'seit zehn Jahren', 'seit gestern'], a: 0, w: 'Seit Montag.' },
        { s: 'Wie redet er in Besprechungen?', o: ['als ob er schon lange dort arbeiten würde', 'sehr leise', 'gar nicht'], a: 0, w: 'als ob er zehn Jahre hier arbeiten würde.' },
        { s: 'Was hat er gestern so dargestellt?', o: ['als hätte er das Projekt allein geplant', 'als wäre er krank', 'als hätte er keine Zeit'], a: 0, w: 'als hätte er das Projekt allein geplant.' },
        { s: 'Wie findet die Sprecherin ihn trotzdem?', o: ['freundlich', 'unhöflich', 'langweilig'], a: 0, w: 'Trotzdem ist er freundlich.' }
      ] },
    { id: 'h2', titel: 'Nach der Reise', ar: 'بعد السفر', niveau: 'B2', stimme: 'm',
      saetze: [
        'Nach dem langen Flug aus Kairo war ich so müde, **als ob** ich drei Tage nicht **geschlafen hätte**.',
        'Mein Koffer war **zu** schwer, **als dass** ich ihn allein die Treppe hoch **hätte** tragen **können**.',
        'Mein Nachbar hat mir geholfen, **ohne dass** ich ihn darum **gebeten hätte**.',
        'Am nächsten Morgen fühlte ich mich, **als wäre** ich nie weg **gewesen**.'
      ],
      fragen: [
        { s: 'Woher kam der Mann?', o: ['aus Kairo', 'aus Berlin', 'aus Istanbul'], a: 0, w: 'aus Kairo.' },
        { s: 'Wie müde war er?', o: ['als ob er drei Tage nicht geschlafen hätte', 'gar nicht müde', 'nur ein bisschen'], a: 0, w: 'als ob er drei Tage nicht geschlafen hätte.' },
        { s: 'Warum brauchte er Hilfe?', o: ['Der Koffer war zu schwer.', 'Er war krank.', 'Er hatte keinen Schlüssel.'], a: 0, w: 'zu schwer, als dass …' },
        { s: 'Musste er den Nachbarn um Hilfe bitten?', o: ['Nein, der Nachbar half ohne Bitte.', 'Ja, mehrmals.', 'Ja, per Telefon.'], a: 0, w: 'ohne dass ich ihn gebeten hätte.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Er tut so, als ob er müde ___.', o: ['wäre', 'ist', 'war'], a: 0, w: 'als ob ← wäre.' },
    { typ: 'mc', s: 'Sie tut so, als ___ sie keine Zeit.', o: ['hätte', 'hat', 'ob hätte'], a: 0, w: 'als + Verb.' },
    { typ: 'mc', s: 'Du siehst aus, als ob du Fieber ___.', o: ['hättest', 'hast', 'wärst'], a: 0, w: 'hättest.' },
    { typ: 'mc', s: 'Er sieht aus, als ob er die ganze Nacht gearbeitet ___.', o: ['hätte', 'wäre', 'würde'], a: 0, w: 'arbeiten ← hätte.' },
    { typ: 'mc', s: 'Es ist zu spät, ___ wir noch einkaufen könnten.', o: ['als dass', 'als ob', 'damit'], a: 0, w: 'zu … als dass.' },
    { typ: 'mc', s: 'Sie lacht, als wäre nichts ___.', o: ['passiert', 'passieren', 'passiert worden'], a: 0, w: 'wäre passiert.' },
    { typ: 'mc', s: 'Welcher Satz ist richtig?', o: ['Er tut so, als wüsste er alles.', 'Er tut so, als er wüsste alles.', 'Er tut so, als ob wüsste er alles.'], a: 0, w: 'als + Verb + Subjekt.' },
    { typ: 'mc', s: 'Er ging, ohne dass ihn jemand ___ hätte.', o: ['bemerkt', 'bemerken', 'bemerkte'], a: 0, w: 'hätte bemerkt.' },
    { typ: 'mc', s: 'Es klingt, als ob es draußen stark ___.', o: ['regnen würde', 'regnet würde', 'geregnet würde'], a: 0, w: 'würde + Infinitiv.' },
    { typ: 'mc', s: 'Das Wasser ist zu kalt, als dass man darin baden ___.', o: ['könnte', 'kann', 'konnte'], a: 0, w: 'könnte.' },
    { typ: 'mc', s: 'Sie benimmt sich, ___ sie die Chefin wäre.', o: ['als ob', 'als', 'dass'], a: 0, w: 'Verb am Ende ← als ob.' },
    { typ: 'mc', s: 'Mir ist, als ___ ich das schon einmal gehört.', o: ['hätte', 'habe', 'wäre'], a: 0, w: 'hören ← hätte.' },
    { typ: 'luecke', s: 'Er tut so, als ob er krank ___. (sein)', a: ['wäre'], w: 'wäre.' },
    { typ: 'luecke', s: 'Sie tut so, als ___ sie mich nicht gesehen. (haben)', a: ['hätte'], w: 'als hätte.' },
    { typ: 'luecke', s: 'Du redest, als ob du alles ___. (wissen)', a: ['wüsstest'], w: 'wissen ← wüsstest.' },
    { typ: 'luecke', s: 'Es ist zu laut, als dass ich schlafen ___. (können)', a: ['könnte'], w: 'könnte.' },
    { typ: 'luecke', s: 'Er sieht aus, als ___ er im Urlaub gewesen. (sein)', a: ['wäre'], w: 'als wäre.' },
    { typ: 'luecke', s: 'Sie hat das Zimmer verlassen, ohne dass sie etwas gesagt ___. (haben)', a: ['hätte'], w: 'hätte gesagt.' },
    { typ: 'luecke', s: 'Es sieht so aus, als ob es gleich schneien ___. (werden)', a: ['würde'], w: 'würde.' },
    { typ: 'luecke', s: 'Ich fühle mich, als ob ich hundert Jahre alt ___. (sein)', a: ['wäre'], w: 'wäre.' }
  ]
};
