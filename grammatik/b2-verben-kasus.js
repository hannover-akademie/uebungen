/* Grammatiktrainer – Modul Verben mit Nominativ, Akkusativ und Dativ (B2–C1)
   Gleichsetzungsnominativ (sein, werden, bleiben, heißen), Akkusativ- und Dativverben, Dativ + Akkusativ, doppelter Akkusativ (nennen, kosten, lehren, fragen), Bedeutungsunterschiede */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-verben-kasus'] = {
  id: 'b2-verben-kasus', titel: 'Verben mit Nominativ, Akkusativ und Dativ', ar: 'أفعال مع Nominativ وAkkusativ وDativ', niveau: 'B2–C1',
  intro: 'الفعل هو الذي يحدّد حالة الإعراب بعده. أغلب الأفعال تأخذ Akkusativ، وبعضها Dativ، وبعضها الاثنين معًا. وهناك أفعال قليلة تأخذ Nominativ مرّتين أو Akkusativ مرّتين. في B2 نتعلّم هذه المجموعات الخاصّة.',
  tabVerben: ['📚', 'الأفعال'],
  tabPraep: ['🧩', 'المجموعات'],
  verbenTitel: 'Verben und ihr Kasus',
  verbenAr: 'أفعال مهمّة وحالة الإعراب بعدها',
  verbenText: 'العمود الثالث يبيّن الحالة: N = Nominativ، A = Akkusativ، D = Dativ.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Verbgruppen nach Kasus',
  praepAr: 'مجموعات الأفعال حسب الإعراب',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى حالة الإعراب بعد الأفعال. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Zwei Nominative', ar: 'فعل + Nominativ مرّتين', svg: '',
      text: 'بعد sein وwerden وbleiben وheißen لا يأتي مفعول به، بل اسم ثانٍ في Nominativ يصف الفاعل.',
      bsp: [['Mein Bruder ist **ein guter** Arzt.', 'أخي طبيب جيّد.'],
            ['Er will **ein berühmter** Sänger werden.', 'يريد أن يصبح مغنّيًا مشهورًا.'],
            ['Trotz des Streits ist er **mein bester** Freund geblieben.', 'رغم الخلاف بقي صديقي المفضّل.']] },
    { titel: 'Akkusativ oder Dativ?', ar: 'Akkusativ أم Dativ؟', svg: 'wem-was',
      text: 'أغلب الأفعال تأخذ Akkusativ: Ich besuche den Kollegen. بعض الأفعال المهمّة تأخذ Dativ فقط: helfen، danken، gratulieren، folgen، begegnen، vertrauen، widersprechen.',
      bsp: [['Ich unterstütze **meinen** Kollegen.', 'أدعم زميلي. (A)'],
            ['Ich helfe **meinem** Kollegen.', 'أساعد زميلي. (D)'],
            ['Ich bin gestern **einer** alten Freundin begegnet.', 'قابلت أمس صديقة قديمة. (D)']] },
    { titel: 'Dativ und Akkusativ', ar: 'Dativ للشخص وAkkusativ للشيء', svg: 'dativ-verben',
      text: 'أفعال مثل geben، schenken، schicken، erklären، empfehlen، leihen، verbieten تأخذ الاثنين: الشخص في Dativ والشيء في Akkusativ.',
      bsp: [['Ich empfehle **dir den** Film.', 'أنصحك بالفيلم.'],
            ['Der Arzt hat **dem** Patienten **das** Rauchen verboten.', 'منع الطبيب المريض من التدخين.']] },
    { titel: 'Zwei Akkusative', ar: 'فعل + Akkusativ مرّتين', svg: '',
      text: 'قليل من الأفعال تأخذ Akkusativ مرّتين: nennen (يسمّي)، kosten (يكلّف)، lehren (يعلّم)، abfragen. في الكلام اليومي نقول مع lehren أحيانًا Dativ للشخص.',
      bsp: [['Sie nennen **ihren** Sohn **den** Kleinen.', 'ينادون ابنهم «الصغير».'],
            ['Der Umzug hat **mich einen** ganzen Monat gekostet.', 'كلّفني النقل شهرًا كاملًا.'],
            ['Meine Großmutter hat **mich das** Kochen gelehrt.', 'علّمتني جدّتي الطبخ.']] },
    { titel: 'Kasus ändert die Bedeutung', ar: 'الإعراب يغيّر المعنى', svg: '',
      text: 'بعض الأفعال لها معنيان حسب الحالة: jemanden (A) rufen = ينادي / jemandem (D) etwas zurufen = يصيح بشيء لشخص. jemanden (A) etwas fragen (Akkusativ مرّتين)، jemandem (D) antworten.',
      bsp: [['Ich frage **den** Lehrer **etwas**.', 'أسأل المعلّم شيئًا. (A + A)'],
            ['Ich antworte **dem** Lehrer.', 'أجيب المعلّم. (D)'],
            ['Das gefällt **mir**, aber es interessiert **mich** nicht.', 'يعجبني هذا، لكنّه لا يهمّني. (D / A)']] }
  ],

  tabellen: [
    { titel: 'Wichtige Dativverben', ar: 'أفعال مهمّة مع Dativ',
      kopf: ['Verb', 'Bedeutung', 'Beispiel'],
      zeilen: [['helfen', 'يساعد', 'Ich helfe dir.'], ['danken', 'يشكر', 'Wir danken Ihnen.'], ['gratulieren', 'يهنّئ', 'Ich gratuliere dem Sieger.'], ['vertrauen', 'يثق', 'Sie vertraut ihrem Arzt.'], ['begegnen', 'يقابل صدفة', 'Er ist dem Chef begegnet.'], ['widersprechen', 'يعارض', 'Ich widerspreche Ihnen.'], ['folgen', 'يتبع', 'Folgen Sie mir!'], ['gehören', 'يخصّ', 'Das Auto gehört meinem Vater.'], ['schaden', 'يضرّ', 'Rauchen schadet der Gesundheit.'], ['ausweichen', 'يتجنّب', 'Er weicht der Frage aus.']] },
    { titel: 'Besondere Verben', ar: 'أفعال خاصّة',
      kopf: ['Muster', 'Verben', 'Beispiel'],
      zeilen: [['N + N', 'sein, werden, bleiben, heißen', 'Er wird ein guter Lehrer.'], ['A + A', 'nennen, kosten, lehren, fragen, abfragen', 'Das kostet mich viel Zeit.'], ['D + A', 'geben, schenken, erklären, empfehlen, verbieten, leihen', 'Sie leiht mir ihr Auto.'], ['nur D', 'helfen, danken, folgen, vertrauen', 'Ich vertraue dir.']] }
  ],

  // [Verb, Arabisch, Kasus, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['helfen', 'يساعد', 'D', 'Kannst du **mir** beim Umzug helfen?', 'هل تستطيع مساعدتي في النقل؟'],
      ['gratulieren', 'يهنّئ', 'D', 'Wir gratulieren **dir** zum Geburtstag.', 'نهنّئك بعيد ميلادك.'],
      ['gefallen', 'يعجب', 'D', 'Die Wohnung gefällt **meiner** Frau sehr.', 'الشقّة تعجب زوجتي كثيرًا.'],
      ['empfehlen', 'ينصح بـ', 'D + A', 'Ich empfehle **Ihnen den** Fisch.', 'أنصحك بالسمك.'],
      ['werden', 'يصبح', 'N + N', 'Meine Schwester wird **eine gute** Ärztin.', 'أختي ستصبح طبيبة جيّدة.'],
      ['fragen', 'يسأل', 'A (+ A)', 'Darf ich **Sie etwas** fragen?', 'هل يمكنني أن أسألك شيئًا؟']
    ],
    b2: [
      ['vertrauen', 'يثق بـ', 'D', 'Ich vertraue **meinem** Hausarzt völlig.', 'أثق بطبيب العائلة تمامًا.'],
      ['begegnen', 'يقابل صدفة', 'D', 'Gestern bin ich **meinem** alten Lehrer begegnet.', 'أمس قابلت معلّمي القديم صدفة.'],
      ['widersprechen', 'يعارض', 'D', 'In diesem Punkt muss ich **Ihnen** widersprechen.', 'في هذه النقطة يجب أن أعارضك.'],
      ['schaden', 'يضرّ', 'D', 'Zu viel Zucker schadet **der** Gesundheit.', 'السكر الكثير يضرّ الصحّة.'],
      ['verbieten', 'يمنع', 'D + A', 'Die Eltern verbieten **dem** Kind **das** Handy.', 'الوالدان يمنعان الطفل من الهاتف.'],
      ['kosten', 'يكلّف', 'A + A', 'Die Reparatur hat **mich einen** ganzen Tag gekostet.', 'كلّفني الإصلاح يومًا كاملًا.'],
      ['nennen', 'يسمّي', 'A + A', 'Alle nennen **ihn den** Professor.', 'الجميع يسمّونه «البروفيسور».'],
      ['lehren', 'يعلّم', 'A + A', 'Das Leben hat **mich** Geduld gelehrt.', 'علّمتني الحياة الصبر.']
    ]
  },

  // [Gruppe, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['N + N', 'Nominativ مرّتين', 'Er ist ein netter Mensch.', 'هو إنسان لطيف.', '🟰', 'sein, werden, bleiben, heißen'],
    ['nur A', 'Akkusativ فقط', 'Ich besuche den Nachbarn.', 'أزور الجار.', '🎯', 'die meisten Verben'],
    ['nur D', 'Dativ فقط', 'Ich helfe dem Nachbarn.', 'أساعد الجار.', '🤝', 'helfen, danken, folgen …'],
    ['D + A', 'Dativ للشخص + Akkusativ للشيء', 'Ich schenke ihr eine Uhr.', 'أهديها ساعة.', '🎁', 'Person D, Sache A'],
    ['A + A', 'Akkusativ مرّتين', 'Das kostet mich viel Geld.', 'هذا يكلّفني مالًا كثيرًا.', '✌️', 'nennen, kosten, lehren, fragen']
  ],
  praepHinweis: 'في D + A: إذا كان الاثنان أسماء، يأتي Dativ أوّلًا. إذا كان Akkusativ ضميرًا، يأتي قبل Dativ: Ich gebe es dem Kind.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Akkusativ oder Dativ?', ar: 'Akkusativ أم Dativ؟', niveau: 'B2', items: [
      { s: 'Ich vertraue ___ Kollegin.', o: ['meiner', 'meine', 'meinen'], a: 0, w: 'vertrauen + D.' },
      { s: 'Wir unterstützen ___ Projekt.', o: ['das', 'dem', 'des'], a: 0, w: 'unterstützen + A.' },
      { s: 'Rauchen schadet ___ Lunge.', o: ['der', 'die', 'den'], a: 0, w: 'schaden + D.' },
      { s: 'Ich bin gestern ___ Nachbarn begegnet.', o: ['dem', 'den', 'der'], a: 0, w: 'begegnen + D.' },
      { s: 'Kannst du ___ Kind abholen?', o: ['das', 'dem', 'der'], a: 0, w: 'abholen + A.' },
      { s: 'Der Hund folgt ___ Besitzer überallhin.', o: ['seinem', 'seinen', 'sein'], a: 0, w: 'folgen + D.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Nominativ nach sein, werden, bleiben', ar: 'Nominativ بعد sein وwerden', niveau: 'B2', items: [
      { s: 'Mein Vater ist ___ Ingenieur.', o: ['ein erfahrener', 'einen erfahrenen', 'einem erfahrenen'], a: 0, w: 'sein + N.' },
      { s: 'Sie möchte ___ Lehrerin werden.', o: ['eine gute', 'einer guten', 'einen guten'], a: 0, w: 'werden + N.' },
      { s: 'Er bleibt für immer ___ Freund.', o: ['mein bester', 'meinen besten', 'meinem besten'], a: 0, w: 'bleiben + N.' },
      { s: 'Das bleibt ___ Geheimnis.', o: ['unser', 'unseres', 'unserem'], a: 0, w: 'bleiben + N.' },
      { s: 'Das ist ___ Problem.', o: ['ein großes', 'einem großen', 'einen großen'], a: 0, w: 'sein + N.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze die Endung', ar: 'أكمل النهاية', niveau: 'B2', items: [
      { s: 'Der Arzt hat dem Patient___ Sport empfohlen.', a: ['en'], w: 'n-Deklination: dem Patienten (D).' },
      { s: 'Die Reise hat mich ein___ Menge Geld gekostet.', a: ['e'], w: 'kosten + A + A: eine Menge.' },
      { s: 'Ich gratuliere dein___ Schwester zur Hochzeit.', a: ['er'], w: 'gratulieren + D.' },
      { s: 'Alle nennen ihn d___ Chef.', a: ['en'], w: 'nennen + A + A.' },
      { s: 'Sie hat ihr___ Bruder ihr Auto geliehen.', a: ['em'], w: 'leihen: Person D.' },
      { s: 'Er ist ein sehr höflich___ Mensch.', a: ['er'], w: 'sein + N: ein höflicher Mensch.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Der', 'Lehrer', 'erklärt', 'den', 'Schülern', 'die', 'Regel'], p: '.', alt: [], ar: 'المعلّم يشرح القاعدة للتلاميذ.', g: 'Dativ vor Akkusativ.' },
      { w: ['Ich', 'habe', 'es', 'meiner', 'Mutter', 'versprochen'], p: '.', alt: [], ar: 'وعدت أمّي بذلك.', g: 'Pronomen im Akkusativ vor Dativ.' },
      { w: ['Diese', 'Arbeit', 'kostet', 'mich', 'viel', 'Kraft'], p: '.', alt: [], ar: 'هذا العمل يكلّفني جهدًا كبيرًا.', g: 'kosten + A + A.' },
      { w: ['Ich', 'muss', 'Ihnen', 'leider', 'widersprechen'], p: '.', alt: [], ar: 'للأسف يجب أن أعارضك.', g: 'widersprechen + D.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Ich helfe meinen Vater im Garten.', f: 2, k: 'meinem', w: 'helfen + D.' },
      { s: 'Er ist einen sehr guten Koch.', f: 2, k: 'ein', w: 'sein + N.' },
      { s: 'Wir danken Sie für Ihre Hilfe.', f: 2, k: 'Ihnen', w: 'danken + D.' },
      { s: 'Diese Entscheidung hat mir viel Mut gekostet.', f: 3, k: 'mich', w: 'kosten + A + A.' },
      { s: 'Das Handy gehört den Lehrerin.', f: 3, k: 'der', w: 'gehören + D: der Lehrerin.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Ein neuer Job', ar: 'وظيفة جديدة', niveau: 'B2', stimme: 'w',
      saetze: [
        'Seit einem Monat bin ich **Pflegerin** in einem Krankenhaus in Hannover.',
        'Am Anfang hat mir die Arbeit **viel Kraft** gekostet, denn alles war neu.',
        'Zum Glück hat **mir** eine erfahrene Kollegin sehr geholfen.',
        'Sie hat **mich** viele praktische Dinge gelehrt.',
        'Heute vertraue ich **meinen** Fähigkeiten und bin eine **selbstbewusste** Pflegerin geworden.'
      ],
      fragen: [
        { s: 'Was ist die Frau von Beruf?', o: ['Pflegerin', 'Ärztin', 'Lehrerin'], a: 0, w: 'Sie ist Pflegerin.' },
        { s: 'Wie war der Anfang?', o: ['anstrengend', 'langweilig', 'sehr leicht'], a: 0, w: 'Die Arbeit hat viel Kraft gekostet.' },
        { s: 'Wer hat ihr geholfen?', o: ['eine erfahrene Kollegin', 'ihr Chef', 'ihre Mutter'], a: 0, w: 'eine erfahrene Kollegin.' },
        { s: 'Wie fühlt sie sich heute?', o: ['selbstbewusst', 'unsicher', 'müde'], a: 0, w: 'selbstbewusst.' }
      ] },
    { id: 'h2', titel: 'Beim Arzt', ar: 'عند الطبيب', niveau: 'B2', stimme: 'm',
      saetze: [
        'Letzte Woche war ich beim Arzt, weil mir der Rücken wehtat.',
        'Der Arzt hat **mir** viele Fragen gestellt und **mich** gründlich untersucht.',
        'Dann hat er **mir** Physiotherapie und mehr Bewegung empfohlen.',
        'Er hat **mir** auch das lange Sitzen am Computer verboten.',
        'Ich danke **ihm** sehr, denn es geht mir schon viel besser.'
      ],
      fragen: [
        { s: 'Warum war der Mann beim Arzt?', o: ['Er hatte Rückenschmerzen.', 'Er hatte Fieber.', 'Er brauchte ein Rezept.'], a: 0, w: 'Der Rücken tat weh.' },
        { s: 'Was hat der Arzt empfohlen?', o: ['Physiotherapie und Bewegung', 'eine Operation', 'Tabletten'], a: 0, w: 'Physiotherapie und mehr Bewegung.' },
        { s: 'Was hat der Arzt verboten?', o: ['langes Sitzen am Computer', 'Sport', 'Kaffee'], a: 0, w: 'das lange Sitzen.' },
        { s: 'Wie geht es dem Mann jetzt?', o: ['viel besser', 'schlechter', 'genauso'], a: 0, w: 'Es geht ihm viel besser.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich danke ___ für die Einladung.', o: ['Ihnen', 'Sie', 'Ihr'], a: 0, w: 'danken + D.' },
    { typ: 'mc', s: 'Er ist ___ netter Nachbar.', o: ['ein', 'einen', 'einem'], a: 0, w: 'sein + N.' },
    { typ: 'mc', s: 'Die Kinder folgen ___ Lehrerin.', o: ['der', 'die', 'den'], a: 0, w: 'folgen + D.' },
    { typ: 'mc', s: 'Das hat ___ viel Zeit gekostet.', o: ['mich', 'mir', 'ich'], a: 0, w: 'kosten + A.' },
    { typ: 'mc', s: 'Ich empfehle ___ dieses Buch.', o: ['dir', 'dich', 'du'], a: 0, w: 'Person im Dativ.' },
    { typ: 'mc', s: 'Sie wird bestimmt ___ gute Chefin.', o: ['eine', 'einer', 'einen'], a: 0, w: 'werden + N.' },
    { typ: 'mc', s: 'Wir sind ___ Direktor im Flur begegnet.', o: ['dem', 'den', 'des'], a: 0, w: 'begegnen + D.' },
    { typ: 'mc', s: 'Alle nennen ___ den Kleinen.', o: ['ihn', 'ihm', 'er'], a: 0, w: 'nennen + A + A.' },
    { typ: 'mc', s: 'Der Vermieter hat ___ Mieter das Rauchen verboten.', o: ['den', 'die', 'der'], a: 0, w: 'Plural Dativ: den Mietern.' },
    { typ: 'mc', s: 'Stress schadet ___ Gesundheit.', o: ['der', 'die', 'dem'], a: 0, w: 'schaden + D.' },
    { typ: 'mc', s: 'Darf ich ___ etwas fragen?', o: ['Sie', 'Ihnen', 'Ihr'], a: 0, w: 'fragen + A.' },
    { typ: 'mc', s: 'Ich gebe ___ morgen zurück.', o: ['es dir', 'dir es', 'dich es'], a: 0, w: 'Pronomen A vor Pronomen D.' },
    { typ: 'luecke', s: 'Ich helfe mein___ Oma beim Einkaufen.', a: ['er'], w: 'helfen + D.' },
    { typ: 'luecke', s: 'Mein Bruder ist ein gut___ Fußballspieler.', a: ['er'], w: 'sein + N.' },
    { typ: 'luecke', s: 'Das gehört mein___ Vater.', a: ['em'], w: 'gehören + D.' },
    { typ: 'luecke', s: 'Die Renovierung hat uns ein___ ganzen Monat gekostet.', a: ['en'], w: 'kosten + A + A.' },
    { typ: 'luecke', s: 'Ich gratuliere d___ Gewinnerin.', a: ['er'], w: 'gratulieren + D.' },
    { typ: 'luecke', s: 'Kannst du mir d___ Salz geben?', a: ['as'], w: 'Sache im Akkusativ.' },
    { typ: 'luecke', s: 'Er ist trotz allem mein best___ Freund geblieben.', a: ['er'], w: 'bleiben + N.' },
    { typ: 'luecke', s: 'Ich vertraue d___ Ärztin.', a: ['er'], w: 'vertrauen + D.' }
  ]
};
