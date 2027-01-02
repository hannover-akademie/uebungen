/* Grammatiktrainer – Modul Finale und modale Infinitiv- und Nebensätze (B2)
   final: um … zu (gleiches Subjekt), damit (anderes Subjekt / Passiv), zum + nominalisierter Infinitiv, für + Akk., zwecks + Gen.; modal: ohne … zu / ohne dass, (an)statt … zu / (an)statt dass */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-final-modal'] = {
  id: 'b2-final-modal', titel: 'Finale und modale Infinitiv- und Nebensätze', ar: 'جمل الغرض والطريقة', niveau: 'B2',
  intro: 'جمل الغرض تجيب عن: لماذا؟ لأيّ هدف؟ إذا كان الفاعل واحدًا: um … zu + مصدر. إذا كان مختلفًا: damit. في الأسلوب الاسمي: zum + مصدر كاسم، أو für + اسم. ومعها جمل الطريقة: ohne … zu (دون أن) وanstatt … zu (بدلًا من أن).',
  tabVerben: ['🎯', 'الروابط'],
  tabPraep: ['🔁', 'بحرف جرّ'],
  verbenTitel: 'Finale und modale Konnektoren',
  verbenAr: 'روابط الغرض والطريقة',
  verbenText: 'العمود الثالث: متى نستخدم الرابط.',
  verbenSuche: 'Konnektor suchen … · ابحث عن رابط',
  praepTitel: 'Zweck mit Präposition',
  praepAr: 'الغرض بحرف جرّ',
  praepSvg: 'praep',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى um … zu وdamit. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'um … zu', ar: 'um … zu = لكي', svg: '',
      text: 'إذا كان الفاعل في الجملتين واحدًا: um في البداية، وzu + مصدر في الآخر.',
      bsp: [['Ich lerne Deutsch, **um** in Deutschland **zu** arbeiten.', 'أتعلّم الألمانية لكي أعمل في ألمانيا.'],
            ['Sie spart Geld, **um** ein Auto **zu** kaufen.', 'تدّخر المال لكي تشتري سيّارة.']] },
    { titel: 'damit', ar: 'damit = لكي', svg: 'nebensatz',
      text: 'damit جملة فرعية، والفعل في آخرها. ضروريّ إذا كان الفاعل مختلفًا. ويمكن أيضًا مع نفس الفاعل.',
      bsp: [['Ich spreche langsam, **damit** du mich verstehst.', 'أتكلّم ببطء لكي تفهمني.'],
            ['Die Mutter kocht, **damit** die Kinder satt werden.', 'تطبخ الأمّ لكي يشبع الأطفال.']] },
    { titel: 'Keine Modalverben', ar: 'بدون أفعال الصيغة', svg: '',
      text: 'في جملة الغرض لا نستخدم wollen أو sollen، لأنّ المعنى موجود في um … zu / damit. يمكن استخدام können.',
      bsp: [['Ich gehe früh ins Bett, **damit** ich morgen fit bin. (nicht: … sein will)', 'أنام مبكّرًا لكي أكون نشيطًا غدًا.'],
            ['Er trainiert, **damit** er schneller laufen **kann**.', 'يتدرّب لكي يستطيع الجري أسرع.']] },
    { titel: 'Nominalstil', ar: 'الأسلوب الاسمي', svg: 'praep',
      text: 'zum + مصدر كاسم (بحرف كبير)، أو für + Akkusativ، أو zwecks + Genitiv (رسمي جدًّا).',
      bsp: [['Ich brauche eine Brille **zum Lesen**.', 'أحتاج نظّارة للقراءة.'],
            ['**Für** eine gute Aussprache muss man viel üben.', 'من أجل نطق جيّد يجب التدرّب كثيرًا.']] },
    { titel: 'ohne … zu und anstatt … zu', ar: 'ohne … zu وanstatt … zu', svg: '',
      text: 'نفس قاعدة um … zu: الفاعل واحد ← zu + مصدر، الفاعل مختلف ← ohne dass / anstatt dass.',
      bsp: [['Er fuhr los, **ohne** zu tanken.', 'انطلق دون أن يملأ خزّان الوقود.'],
            ['**Anstatt** den Bus **zu** nehmen, fuhr sie mit dem Fahrrad.', 'بدلًا من ركوب الحافلة، ركبت الدرّاجة.']] }
  ],

  tabellen: [
    { titel: 'Überblick', ar: 'نظرة عامّة',
      kopf: ['Bedeutung', 'gleiches Subjekt', 'anderes Subjekt'],
      zeilen: [['لكي (Ziel)', 'um … zu', 'damit'], ['دون أن', 'ohne … zu', 'ohne dass'], ['بدلًا من أن', '(an)statt … zu', '(an)statt dass']] },
    { titel: 'Satz ↔ Nomen', ar: 'جملة ↔ اسم',
      kopf: ['Nebensatz / Infinitiv', 'Nominalstil'],
      zeilen: [['um zu entspannen', 'zur Entspannung'], ['um zu lesen', 'zum Lesen'], ['damit man sich gut erholt', 'für eine gute Erholung'], ['um Deutsch zu lernen', 'zum Deutschlernen'], ['um Informationen zu sammeln', 'zwecks Sammlung von Informationen']] }
  ],

  // [Konnektor, Arabisch, Regel, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['um … zu', 'لكي', 'gleiches Subjekt', 'Ich gehe zum Markt, **um** Obst **zu** kaufen.', 'أذهب إلى السوق لكي أشتري فاكهة.'],
      ['damit', 'لكي', 'anderes Subjekt', 'Ich schreibe die Adresse auf, **damit** du sie nicht vergisst.', 'أكتب العنوان لكي لا تنساه.'],
      ['ohne … zu', 'دون أن', 'gleiches Subjekt', 'Er ging, **ohne** etwas **zu** sagen.', 'ذهب دون أن يقول شيئًا.'],
      ['anstatt … zu', 'بدلًا من أن', 'gleiches Subjekt', '**Anstatt** fernzusehen, lese ich ein Buch.', 'بدلًا من مشاهدة التلفاز، أقرأ كتابًا.'],
      ['zum + Infinitiv', 'لـ', 'Nominalstil', 'Das Messer ist **zum** Brotschneiden.', 'السكّين لتقطيع الخبز.'],
      ['für + Akk.', 'من أجل', 'Nominalstil', '**Für** die Prüfung lerne ich jeden Tag.', 'من أجل الامتحان أذاكر كلّ يوم.']
    ],
    b2: [
      ['damit (Passiv)', 'لكي يُـ…', 'mit Passiv', 'Die Straße wird gesperrt, **damit** sie repariert werden kann.', 'يُغلق الشارع لكي يمكن إصلاحه.'],
      ['ohne dass', 'دون أن', 'anderes Subjekt', 'Er nahm das Geld, **ohne dass** ich es merkte.', 'أخذ المال دون أن ألاحظ.'],
      ['anstatt dass', 'بدلًا من أن', 'anderes Subjekt', '**Anstatt dass** die Firma spart, gibt sie mehr aus.', 'بدلًا من أن توفّر الشركة، تنفق أكثر.'],
      ['zur + Nomen', 'لـ', 'Nominalstil', '**Zur** Vorbereitung auf das Gespräch habe ich Notizen gemacht.', 'للتحضير للمقابلة كتبت ملاحظات.'],
      ['zwecks + Gen.', 'بغرض', 'sehr formell', '**Zwecks** Überprüfung Ihrer Daten rufen wir Sie an.', 'بغرض التحقّق من بياناتك سنتّصل بك.'],
      ['dafür, dass', 'من أجل أن', 'mit Verb + für', 'Wir sorgen **dafür, dass** alles pünktlich fertig ist.', 'نحرص على أن يكون كلّ شيء جاهزًا في الموعد.'],
      ['um … willen', 'من أجل', 'gehoben', '**Um** des Friedens **willen** hat er nachgegeben.', 'من أجل السلام تنازل.'],
      ['so … dass (Absicht)', 'بحيث', 'Art und Ziel', 'Stell den Stuhl **so**, **dass** alle die Tafel sehen.', 'ضع الكرسيّ بحيث يرى الجميع السبّورة.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['zum / zur + Nomen', 'لـ', 'zum Schwimmen, zur Erholung', 'للسباحة، للاستجمام', '🏊', '= um zu schwimmen / sich zu erholen'],
    ['für + Akk.', 'من أجل', 'für die Reise', 'من أجل الرحلة', '🧳', '= damit die Reise gut wird'],
    ['zwecks + Gen.', 'بغرض', 'zwecks Anmeldung', 'بغرض التسجيل', '📝', 'Behördensprache'],
    ['um … willen', 'من أجل', 'um der Kinder willen', 'من أجل الأطفال', '👨‍👩‍👧', 'gehoben']
  ],
  praepHinweis: 'لا تقل: Ich lerne Deutsch, für in Deutschland zu arbeiten. الصحيح: um in Deutschland zu arbeiten. وfür يأتي فقط مع اسم: für die Arbeit.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'um … zu oder damit?', ar: 'um … zu أم damit؟', niveau: 'B2', items: [
      { s: 'Ich fahre nach Kairo, ___ meine Eltern zu besuchen.', o: ['um', 'damit', 'ohne'], a: 0, w: 'gleiches Subjekt.' },
      { s: 'Ich rufe meine Eltern an, ___ sie sich keine Sorgen machen.', o: ['damit', 'um', 'anstatt'], a: 0, w: 'anderes Subjekt.' },
      { s: 'Sie lernt viel, ___ die Prüfung zu bestehen.', o: ['um', 'damit', 'dass'], a: 0, w: 'um … zu.' },
      { s: 'Der Lehrer spricht laut, ___ alle ihn hören.', o: ['damit', 'um', 'ohne'], a: 0, w: 'damit.' },
      { s: 'Die Brücke wird gesperrt, ___ sie repariert werden kann.', o: ['damit', 'um', 'zum'], a: 0, w: 'Passiv ← damit.' },
      { s: 'Ich brauche einen Stift ___ Schreiben.', o: ['zum', 'um', 'für'], a: 0, w: 'zum + Infinitiv.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'ohne / anstatt', ar: 'ohne / anstatt', niveau: 'B2', items: [
      { s: 'Er ging aus dem Haus, ___ seinen Schlüssel mitzunehmen.', o: ['ohne', 'um', 'damit'], a: 0, w: 'ohne … zu.' },
      { s: '___ zu Hause zu bleiben, gingen wir spazieren.', o: ['Anstatt', 'Ohne dass', 'Damit'], a: 0, w: 'anstatt … zu.' },
      { s: 'Das Kind ging weg, ___ die Mutter es merkte.', o: ['ohne dass', 'ohne', 'um'], a: 0, w: 'anderes Subjekt.' },
      { s: 'Anstatt dass er hilft, ___', o: ['schaut er nur zu.', 'er schaut nur zu.', 'nur zuzuschauen.'], a: 0, w: 'Hauptsatz: Verb zuerst.' },
      { s: 'Sie hat den Vertrag unterschrieben, ohne ihn ___.', o: ['zu lesen', 'lesen', 'gelesen'], a: 0, w: 'zu lesen.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze', ar: 'أكمل', niveau: 'B2', items: [
      { s: 'Ich spare, ___ eine Reise zu machen.', a: ['um'], w: 'um.' },
      { s: 'Sprich deutlich, ___ dich alle verstehen.', a: ['damit'], w: 'damit.' },
      { s: 'Er fährt jeden Tag Fahrrad, um fit ___ bleiben.', a: ['zu'], w: 'zu.' },
      { s: 'Ich brauche eine Tasche ___ Einkaufen. (zu + dem)', a: ['zum'], w: 'zum.' },
      { s: '___ die Hochzeit haben wir viel vorbereitet. (Präposition + Akk.)', a: ['Für'], w: 'Für.' },
      { s: 'Sie ging, ___ sich zu verabschieden. (دون أن)', a: ['ohne'], w: 'ohne.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Ich', 'lerne', 'Deutsch,', 'um', 'hier', 'zu', 'studieren'], p: '.', alt: [], ar: 'أتعلّم الألمانية لكي أدرس هنا.', g: 'um … zu.' },
      { w: ['Ich', 'erkläre', 'es', 'noch', 'einmal,', 'damit', 'du', 'es', 'verstehst'], p: '.', alt: [], ar: 'أشرحه مرّة أخرى لكي تفهمه.', g: 'damit … Verb am Ende.' },
      { w: ['Er', 'ging,', 'ohne', 'die', 'Rechnung', 'zu', 'bezahlen'], p: '.', alt: [], ar: 'ذهب دون أن يدفع الفاتورة.', g: 'ohne … zu.' },
      { w: ['Ich', 'brauche', 'eine', 'Brille', 'zum', 'Lesen'], p: '.', alt: [], ar: 'أحتاج نظّارة للقراءة.', g: 'zum + Nomen.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Ich lerne viel, damit die Prüfung zu bestehen.', f: 3, k: 'um', w: 'gleiches Subjekt + zu ← um.' },
      { s: 'Ich spare Geld, für ein Auto zu kaufen.', f: 3, k: 'um', w: 'für nur mit Nomen; Infinitiv ← um … zu.' },
      { s: 'Sie spricht langsam, um die Kinder sie verstehen.', f: 3, k: 'damit', w: 'anderes Subjekt ← damit.' },
      { s: 'Ich gehe früh schlafen, damit ich morgen fit sein will.', f: 9, k: '(weg)', w: 'kein wollen im Finalsatz: damit ich morgen fit bin.' },
      { s: 'Er ging weg, ohne etwas sagen.', f: 5, k: 'zu sagen', w: 'ohne … zu + Infinitiv.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Warum ich nach Deutschland kam', ar: 'لماذا جئت إلى ألمانيا', niveau: 'B2', stimme: 'm',
      saetze: [
        'Ich bin nach Deutschland gekommen, **um** als Pfleger **zu** arbeiten.',
        'Vorher habe ich zwei Jahre Deutsch gelernt, **damit** ich die Patienten gut verstehe.',
        '**Zur** Vorbereitung habe ich auch einen Fachkurs besucht.',
        'Ich schicke jeden Monat Geld nach Hause, **damit** meine Kinder studieren können.',
        '**Anstatt** mich zu beschweren, lerne ich jeden Tag etwas Neues.'
      ],
      fragen: [
        { s: 'Warum ist der Mann nach Deutschland gekommen?', o: ['um als Pfleger zu arbeiten', 'um zu studieren', 'um Urlaub zu machen'], a: 0, w: 'Pfleger.' },
        { s: 'Wie lange hat er vorher Deutsch gelernt?', o: ['zwei Jahre', 'ein Jahr', 'sechs Monate'], a: 0, w: 'zwei Jahre.' },
        { s: 'Warum schickt er Geld nach Hause?', o: ['damit seine Kinder studieren können', 'damit seine Frau ein Auto kauft', 'um ein Haus zu bauen'], a: 0, w: 'Kinder studieren.' },
        { s: 'Was macht er, anstatt sich zu beschweren?', o: ['Er lernt jeden Tag etwas Neues.', 'Er ruft seine Familie an.', 'Er schläft.'], a: 0, w: 'lernt.' }
      ] },
    { id: 'h2', titel: 'Tipps für die Wohnungssuche', ar: 'نصائح للبحث عن شقّة', niveau: 'B2', stimme: 'w',
      saetze: [
        '**Um** schnell eine Wohnung **zu** finden, sollten Sie jeden Tag die Anzeigen lesen.',
        'Bereiten Sie eine Mappe vor, **damit** der Vermieter alle Dokumente sofort sieht.',
        '**Für** die Besichtigung sollten Sie pünktlich sein.',
        'Unterschreiben Sie nichts, **ohne** den Vertrag genau **zu** lesen.',
        '**Anstatt** nur online **zu** suchen, fragen Sie auch Freunde und Kollegen.'
      ],
      fragen: [
        { s: 'Was soll man jeden Tag lesen?', o: ['die Anzeigen', 'die Nachrichten', 'den Vertrag'], a: 0, w: 'Anzeigen.' },
        { s: 'Wozu dient die Mappe?', o: ['damit der Vermieter alle Dokumente sieht', 'damit man Notizen macht', 'um Geld zu sparen'], a: 0, w: 'Dokumente.' },
        { s: 'Was soll man vor dem Unterschreiben tun?', o: ['den Vertrag genau lesen', 'den Vermieter anrufen', 'Fotos machen'], a: 0, w: 'lesen.' },
        { s: 'Wen soll man außerdem fragen?', o: ['Freunde und Kollegen', 'die Polizei', 'die Bank'], a: 0, w: 'Freunde.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich gehe zur Bank, ___ Geld abzuheben.', o: ['um', 'damit', 'für'], a: 0, w: 'um.' },
    { typ: 'mc', s: 'Ich gebe dir meine Nummer, ___ du mich anrufen kannst.', o: ['damit', 'um', 'ohne'], a: 0, w: 'damit.' },
    { typ: 'mc', s: 'Er trainiert jeden Tag, um stärker ___ werden.', o: ['zu', 'um', '–'], a: 0, w: 'zu.' },
    { typ: 'mc', s: 'Wir brauchen Wasser ___ Leben.', o: ['zum', 'um', 'damit'], a: 0, w: 'zum.' },
    { typ: 'mc', s: 'Sie ging einkaufen, ___ Geld mitzunehmen.', o: ['ohne', 'damit', 'um'], a: 0, w: 'ohne.' },
    { typ: 'mc', s: '___ zu lernen, spielt er Computerspiele.', o: ['Anstatt', 'Damit', 'Um'], a: 0, w: 'anstatt.' },
    { typ: 'mc', s: 'Das Fenster wird geöffnet, ___ frische Luft hereinkommt.', o: ['damit', 'um', 'zum'], a: 0, w: 'damit.' },
    { typ: 'mc', s: '___ die Reise habe ich einen Koffer gekauft.', o: ['Für', 'Um', 'Damit'], a: 0, w: 'für + Nomen.' },
    { typ: 'mc', s: 'Er nahm mein Fahrrad, ___ ich es wusste.', o: ['ohne dass', 'ohne', 'damit'], a: 0, w: 'ohne dass.' },
    { typ: 'mc', s: '___ Erholung fahren wir ans Meer.', o: ['Zur', 'Zum', 'Um'], a: 0, w: 'die Erholung ← zur.' },
    { typ: 'mc', s: '___ Klärung der Frage schreiben wir Ihnen. (formell)', o: ['Zwecks', 'Damit', 'Um'], a: 0, w: 'zwecks + Gen.' },
    { typ: 'mc', s: 'Ich stehe früh auf, damit ich nicht zu spät ___.', o: ['komme', 'kommen will', 'zu kommen'], a: 0, w: 'kein Modalverb.' },
    { typ: 'luecke', s: 'Ich lerne Deutsch, ___ eine gute Stelle zu finden.', a: ['um'], w: 'um.' },
    { typ: 'luecke', s: 'Ich schreibe es auf, ___ ich es nicht vergesse.', a: ['damit'], w: 'damit (auch gleiches Subjekt möglich).' },
    { typ: 'luecke', s: 'Er kam herein, ohne an___klopfen.', a: ['zu'], w: 'anzuklopfen.' },
    { typ: 'luecke', s: 'Ich brauche eine Schere ___ Schneiden.', a: ['zum'], w: 'zum.' },
    { typ: 'luecke', s: 'Sprich lauter, ___ die Oma dich hört.', a: ['damit'], w: 'damit.' },
    { typ: 'luecke', s: '___ zu kochen, bestellen wir Pizza. (بدلًا من)', a: ['Anstatt', 'Statt'], w: 'Anstatt.' },
    { typ: 'luecke', s: 'Sie spart, um ein Haus zu ___. (kaufen)', a: ['kaufen'], w: 'kaufen.' },
    { typ: 'luecke', s: '___ meine Gesundheit mache ich jeden Tag Sport. (Präposition)', a: ['Für'], w: 'Für.' }
  ]
};
