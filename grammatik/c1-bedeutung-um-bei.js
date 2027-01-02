/* Grammatiktrainer – Modul Bedeutungen von um, bei, von, nach, aus, mit, zu (C1)
   um: Uhrzeit, ungefähr (um die), Differenz (um 10 % steigen), um … willen; bei: Bedingung (bei Regen), Zeitpunkt/Anlass (beim Essen), Arbeitgeber;
   von: Urheber/Passiv, Eigenschaft (ein Mann von Welt), Thema; nach: Reihenfolge, Maßstab (nach Gewicht), Meinung; aus: Material, Grund (aus Angst);
   mit: Mittel, Alter (mit 18), Begleitumstand; zu: Zweck (zum Lernen), Art (zu Fuß), Preis/Verhältnis (zu 5 Euro, 3 zu 1), Ergebnis (zu Asche werden) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['c1-bedeutung-um-bei'] = {
  id: 'c1-bedeutung-um-bei', titel: 'Bedeutungen von um, bei, von, nach, aus, mit, zu', ar: 'معاني um وbei وvon وnach وaus وmit وzu', niveau: 'C1',
  intro: 'حروف الجرّ الصغيرة um وbei وvon وnach وaus وmit وzu لها معانٍ كثيرة غير المكان. مثلًا: bei Regen = إذا أمطرت (شرط)، um 10 % steigen = يرتفع بمقدار 10٪ (فرق)، aus Angst = بدافع الخوف (سبب)، mit 18 = في سنّ 18 (عمر)، zu Fuß = مشيًا (طريقة). هذه المعاني كثيرة في النصوص، وفهمها يساعدك على القراءة الدقيقة.',
  tabVerben: ['🔤', 'التعبيرات'],
  tabPraep: ['🗃️', 'المعاني'],
  verbenTitel: 'Bedeutungen und Beispiele',
  verbenAr: 'المعاني والأمثلة',
  verbenText: 'العمود الثالث: نوع المعنى.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن تعبير',
  praepTitel: 'Sieben kleine Wörter – viele Bedeutungen',
  praepAr: 'سبع كلمات صغيرة – معانٍ كثيرة',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى معنى حروف الجرّ الصغيرة. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'um', ar: 'um', svg: '',
      text: 'um + Akkusativ: الساعة (um 8 Uhr)، حوالي (um die 50 Leute)، الفرق في الكمّية (um 10 % steigen = يرتفع بمقدار 10٪)، ومع willen + Genitiv: من أجل (um Himmels willen).',
      bsp: [['Die Preise sind **um** 5 % gestiegen.', 'ارتفعت الأسعار بمقدار 5٪.'],
            ['Er ist **um die** 40 Jahre alt.', 'عمره حوالي 40 سنة.']] },
    { titel: 'bei', ar: 'bei', svg: '',
      text: 'bei + Dativ: الشرط أو الظرف (bei Regen = إذا أمطرت)، وقت نشاط (beim Essen = أثناء الأكل)، جهة العمل (bei Siemens arbeiten)، وبيت شخص (bei meiner Tante).',
      bsp: [['**Bei** Regen fällt das Fest aus.', 'إذا أمطرت يُلغى الحفل.'],
            ['**Beim** Autofahren telefoniert man nicht.', 'أثناء القيادة لا نتحدّث في الهاتف.'],
            ['Sie arbeitet **bei** einer Bank.', 'تعمل في بنك.']] },
    { titel: 'von und nach', ar: 'von وnach', svg: '',
      text: 'von + Dativ: الفاعل في المجهول (von der Polizei)، الصفة (eine Frau von großem Talent)، الموضوع (von etwas erzählen). nach + Dativ: الترتيب (nach dem Essen)، المعيار (nach Gewicht bezahlen)، الرأي (meiner Meinung nach).',
      bsp: [['Der Brief wurde **von** der Chefin unterschrieben.', 'وقّعت المديرة الخطاب.'],
            ['Obst wird hier **nach** Gewicht verkauft.', 'هنا تُباع الفاكهة بالوزن.'],
            ['Das ist eine Sache **von** großer Bedeutung.', 'هذا أمر بالغ الأهمّية.']] },
    { titel: 'aus und mit', ar: 'aus وmit', svg: '',
      text: 'aus + Dativ: المادّة (aus Holz)، السبب الداخلي (aus Angst، aus Liebe)، الأصل (aus Ägypten). mit + Dativ: الوسيلة (mit dem Zug)، العمر (mit 18 Jahren)، الحالة المصاحبة (mit Absicht = عن قصد).',
      bsp: [['Der Tisch ist **aus** Holz.', 'الطاولة من الخشب.'],
            ['Er hat **aus** Angst gelogen.', 'كذب بدافع الخوف.'],
            ['**Mit** 18 Jahren hat sie den Führerschein gemacht.', 'في سنّ 18 حصلت على رخصة القيادة.']] },
    { titel: 'zu', ar: 'zu', svg: '',
      text: 'zu + Dativ: الغرض (zum Lernen = للمذاكرة)، الطريقة (zu Fuß، zu zweit)، السعر (zu 5 Euro das Stück)، النسبة (3 zu 1)، النتيجة (zu Eis werden)، المناسبة (zum Geburtstag).',
      bsp: [['Ich brauche Ruhe **zum** Arbeiten.', 'أحتاج إلى الهدوء للعمل.'],
            ['Wir gehen **zu** Fuß.', 'نذهب مشيًا.'],
            ['Die Mannschaft gewann **mit** 3 **zu** 1.', 'فاز الفريق بثلاثة أهداف مقابل واحد.']] }
  ],

  tabellen: [
    { titel: 'Bedeutungen im Überblick', ar: 'المعاني باختصار',
      kopf: ['Präposition', 'Bedeutung', 'Beispiel'],
      zeilen: [['um', 'Differenz', 'um 20 % teurer'], ['um die', 'ungefähr', 'um die 100 Euro'], ['bei', 'Bedingung', 'bei Gefahr 112 anrufen'], ['bei', 'gleichzeitig', 'beim Kochen'], ['von', 'Urheber', 'ein Roman von Nagib Machfus'], ['von', 'Eigenschaft', 'ein Mann von Welt'], ['nach', 'Maßstab', 'nach Größe sortieren'], ['aus', 'Grund (innerlich)', 'aus Neugier'], ['aus', 'Material', 'aus Glas'], ['mit', 'Alter', 'mit 60 in Rente gehen'], ['zu', 'Zweck', 'zum Schlafen'], ['zu', 'Preis / Verhältnis', 'zu 2 Euro / 2 zu 0']] },
    { titel: 'bei + Nomen = wenn-Satz', ar: 'bei + اسم = جملة wenn',
      kopf: ['bei + Nomen', 'wenn-Satz'],
      zeilen: [['bei Regen', 'wenn es regnet'], ['bei Fragen', 'wenn Sie Fragen haben'], ['bei Nebel', 'wenn es neblig ist'], ['bei Verspätung', 'wenn man sich verspätet'], ['bei Nichtgefallen', 'wenn es nicht gefällt'], ['bei Bedarf', 'wenn es nötig ist']] }
  ],

  // [Ausdruck, Arabisch, Bedeutungstyp, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['um + Uhrzeit', 'في الساعة', 'Zeit', 'Der Kurs beginnt **um** neun.', 'تبدأ الدورة في التاسعة.'],
      ['bei + Person', 'عند', 'Ort', 'Ich wohne **bei** meinen Eltern.', 'أسكن عند والديّ.'],
      ['nach + Zeit', 'بعد', 'Reihenfolge', '**Nach** dem Unterricht gehe ich nach Hause.', 'بعد الدرس أذهب إلى البيت.'],
      ['aus + Land', 'من', 'Herkunft', 'Sie kommt **aus** Ägypten.', 'هي من مصر.'],
      ['mit + Verkehrsmittel', 'بـ', 'Mittel', 'Wir fahren **mit** dem Zug.', 'نسافر بالقطار.'],
      ['zu Fuß', 'مشيًا', 'Art und Weise', 'Ich gehe **zu** Fuß zur Arbeit.', 'أذهب إلى العمل مشيًا.']
    ],
    b2: [
      ['um + Differenz', 'بمقدار', 'Menge', 'Die Miete steigt **um** 50 Euro.', 'يرتفع الإيجار بمقدار 50 يورو.'],
      ['bei + Bedingung', 'في حالة', 'konditional', '**Bei** Fieber sollten Sie zum Arzt gehen.', 'في حالة الحمّى ينبغي أن تذهب إلى الطبيب.'],
      ['beim + Infinitiv', 'أثناء', 'temporal', '**Beim** Lesen trinke ich gern Tee.', 'أثناء القراءة أحبّ شرب الشاي.'],
      ['aus + Gefühl', 'بدافع', 'kausal', 'Sie hat **aus** Mitleid geholfen.', 'ساعدت بدافع الشفقة.'],
      ['nach + Maßstab', 'حسب', 'modal', 'Die Bücher sind **nach** Themen sortiert.', 'الكتب مرتّبة حسب الموضوعات.'],
      ['mit + Alter', 'في سنّ', 'temporal', '**Mit** 25 hat er geheiratet.', 'تزوّج في سنّ 25.'],
      ['zum + Infinitiv', 'لـ / من أجل', 'final', 'Das Messer ist **zum** Schneiden von Brot.', 'السكّين لتقطيع الخبز.'],
      ['von + Eigenschaft', 'ذو', 'Attribut', 'Das ist eine Frage **von** großer Bedeutung.', 'هذه مسألة ذات أهمّية كبيرة.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Bedeutungen]
  praep: [
    ['um', 'في / حوالي / بمقدار', 'um 5 % gestiegen', 'ارتفع بمقدار 5٪', '📈', 'Uhrzeit, ca., Differenz'],
    ['bei', 'عند / في حالة / أثناء', 'bei Regen, beim Essen', 'عند المطر، أثناء الأكل', '☔', 'Bedingung, gleichzeitig'],
    ['von', 'من قِبَل / ذو', 'von der Polizei', 'من قِبَل الشرطة', '✍️', 'Urheber, Eigenschaft'],
    ['nach', 'بعد / حسب', 'nach Gewicht', 'بالوزن', '⚖️', 'Reihenfolge, Maßstab'],
    ['aus', 'من / بدافع', 'aus Holz, aus Angst', 'من الخشب، بدافع الخوف', '🪵', 'Material, Grund'],
    ['mit / zu', 'بـ / لـ', 'mit 18, zum Lernen', 'في سنّ 18، للمذاكرة', '🎯', 'Alter, Zweck, Weise']
  ],
  praepHinweis: 'انتبه: um 10 % steigen = يرتفع بمقدار 10٪ (الفرق)، auf 10 % steigen = يرتفع إلى 10٪ (النتيجة). هذا فرق مهمّ جدًّا في وصف الرسوم البيانية في امتحان C1.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Präposition passt?', ar: 'أيّ حرف جرّ مناسب؟', niveau: 'C1', items: [
      { s: 'Die Arbeitslosigkeit ist ___ 2 % gesunken. (Differenz)', o: ['um', 'auf', 'bei'], a: 0, w: 'Differenz: um.' },
      { s: '___ Fragen wenden Sie sich bitte an die Rezeption.', o: ['Bei', 'Mit', 'Aus'], a: 0, w: 'Bedingung: bei.' },
      { s: 'Er hat das Fenster nicht ___ Absicht kaputt gemacht.', o: ['mit', 'aus', 'bei'], a: 0, w: 'mit Absicht.' },
      { s: 'Der Ring ist ___ Gold.', o: ['aus', 'von', 'mit'], a: 0, w: 'Material: aus.' },
      { s: '___ 65 Jahren geht man in Rente.', o: ['Mit', 'Bei', 'Um'], a: 0, w: 'Alter: mit.' },
      { s: 'Ich brauche eine Brille ___ Lesen.', o: ['zum', 'beim', 'vom'], a: 0, w: 'Zweck: zum.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'um oder auf?', ar: 'um أم auf؟', niveau: 'C1', items: [
      { s: 'Der Preis stieg von 10 ___ 12 Euro.', o: ['auf', 'um'], a: 0, w: 'Ergebnis: auf 12 Euro.' },
      { s: 'Der Preis stieg ___ 2 Euro (von 10 auf 12).', o: ['um', 'auf'], a: 0, w: 'Differenz: um 2 Euro.' },
      { s: 'Die Zahl der Studierenden sank ___ 5000. (neuer Wert)', o: ['auf', 'um'], a: 0, w: 'neuer Wert: auf.' },
      { s: 'Die Kosten haben sich ___ die Hälfte erhöht. (Differenz)', o: ['um', 'auf'], a: 0, w: 'Differenz.' },
      { s: 'Der Anteil erhöhte sich ___ 30 Prozent. (neuer Stand)', o: ['auf', 'um'], a: 0, w: 'neuer Stand.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze die Präposition', ar: 'أكمل حرف الجرّ', niveau: 'C1', items: [
      { s: '___ Regen bleiben wir zu Hause. (wenn es regnet)', a: ['Bei'], w: 'Bei.' },
      { s: 'Er hat ___ Eifersucht so reagiert. (Grund, Gefühl)', a: ['aus'], w: 'aus.' },
      { s: 'Die Äpfel werden ___ Gewicht verkauft.', a: ['nach'], w: 'nach Gewicht.' },
      { s: 'Sie sind ___ zweit gekommen. (zwei Personen)', a: ['zu'], w: 'zu zweit.' },
      { s: 'Das Bild wurde ___ einem bekannten Maler gemalt.', a: ['von'], w: 'von.' },
      { s: '___ Autofahren soll man nicht telefonieren. (gleichzeitig)', a: ['Beim'], w: 'Beim.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'C1', items: [
      { w: ['Die', 'Preise', 'sind', 'um', 'zehn', 'Prozent', 'gestiegen'], p: '.', alt: [], ar: 'ارتفعت الأسعار بمقدار عشرة بالمئة.', g: 'um = Differenz.' },
      { w: ['Bei', 'Nebel', 'fahren', 'wir', 'langsamer'], p: '.', alt: [], ar: 'في حالة الضباب نقود أبطأ.', g: 'bei = Bedingung.' },
      { w: ['Sie', 'hat', 'aus', 'Liebe', 'geheiratet'], p: '.', alt: [], ar: 'تزوّجت عن حبّ.', g: 'aus = Grund.' },
      { w: ['Mit', '18', 'Jahren', 'darf', 'man', 'wählen'], p: '.', alt: [], ar: 'في سنّ 18 يحقّ للشخص التصويت.', g: 'mit = Alter.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'أين الخطأ؟', niveau: 'C1', items: [
      { s: 'Mit Regen fällt das Spiel aus.', f: 0, k: 'Bei', w: 'Bedingung: bei Regen.' },
      { s: 'Er hat das vor Neugier gemacht.', f: 3, k: 'aus', w: 'bewusster Grund: aus Neugier.' },
      { s: 'Die Miete ist auf 50 Euro gestiegen, von 600 auf 650.', f: 3, k: 'um', w: 'Differenz: um 50 Euro.' },
      { s: 'Der Tisch ist von Holz gemacht.', f: 3, k: 'aus', w: 'Material: aus Holz.' },
      { s: 'Bei 20 Jahren hat sie ihr Studium beendet.', f: 0, k: 'Mit', w: 'Alter: mit 20 Jahren.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Eine Grafik beschreiben', ar: 'وصف رسم بياني', niveau: 'C1', stimme: 'm',
      saetze: [
        'Die Grafik zeigt, wie sich die Zahl der Radfahrer in der Stadt verändert hat.',
        'Von 2015 bis 2025 stieg die Zahl von 20 000 auf 35 000.',
        'Das entspricht einem Anstieg um 15 000 Personen.',
        'Bei schlechtem Wetter sinkt die Zahl allerdings um etwa ein Drittel.',
        'Nach Meinung der Stadt liegt das vor allem an den neuen Radwegen.'
      ],
      fragen: [
        { s: 'Worum geht es in der Grafik?', o: ['um die Zahl der Radfahrer', 'um Autos', 'um das Wetter'], a: 0, w: 'Radfahrer.' },
        { s: 'Wie viele Radfahrer gab es 2025?', o: ['35 000', '15 000', '20 000'], a: 0, w: 'auf 35 000.' },
        { s: 'Um wie viel ist die Zahl gestiegen?', o: ['um 15 000', 'um 35 000', 'um 20 000'], a: 0, w: 'Differenz.' },
        { s: 'Was passiert bei schlechtem Wetter?', o: ['Die Zahl sinkt um ein Drittel.', 'Die Zahl steigt.', 'Nichts ändert sich.'], a: 0, w: 'bei = wenn.' }
      ] },
    { id: 'h2', titel: 'Eine Kochschule', ar: 'مدرسة طبخ', niveau: 'C1', stimme: 'w',
      saetze: [
        'In unserer Kochschule lernen Sie, orientalische Gerichte nach alten Familienrezepten zu kochen.',
        'Die Kurse finden zu zweit oder in kleinen Gruppen statt.',
        'Beim Kochen erzählen wir Ihnen viel über die Herkunft der Gewürze.',
        'Alle Teller sind aus Ton und werden von einer Künstlerin aus Fayoum hergestellt.',
        'Ein Kurs kostet um die 60 Euro, bei Anmeldung zu zweit erhalten Sie zehn Prozent Rabatt.'
      ],
      fragen: [
        { s: 'Wonach wird gekocht?', o: ['nach alten Familienrezepten', 'nach einem Kochbuch aus Paris', 'ohne Rezept'], a: 0, w: 'nach.' },
        { s: 'Was passiert beim Kochen?', o: ['Man erfährt etwas über Gewürze.', 'Man isst schon.', 'Man spült.'], a: 0, w: 'beim Kochen.' },
        { s: 'Woraus sind die Teller?', o: ['aus Ton', 'aus Glas', 'aus Plastik'], a: 0, w: 'aus.' },
        { s: 'Wann gibt es Rabatt?', o: ['bei Anmeldung zu zweit', 'immer', 'am Wochenende'], a: 0, w: 'bei.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Die Kosten sind ___ 20 % gestiegen. (Differenz)', o: ['um', 'auf', 'zu'], a: 0, w: 'um.' },
    { typ: 'mc', s: '___ Gefahr drücken Sie den roten Knopf.', o: ['Bei', 'Mit', 'Aus'], a: 0, w: 'bei.' },
    { typ: 'mc', s: 'Er kam ___ 30 nach Deutschland. (Alter)', o: ['mit', 'bei', 'um'], a: 0, w: 'mit.' },
    { typ: 'mc', s: 'Das Spiel endete 2 ___ 2.', o: ['zu', 'um', 'mit'], a: 0, w: 'zu.' },
    { typ: 'mc', s: 'Sie hat ___ Höflichkeit nichts gesagt.', o: ['aus', 'vor', 'bei'], a: 0, w: 'aus.' },
    { typ: 'mc', s: 'Die Schüler sind ___ Alter sortiert.', o: ['nach', 'um', 'zu'], a: 0, w: 'nach.' },
    { typ: 'mc', s: 'Ich arbeite ___ einer Versicherung.', o: ['bei', 'mit', 'von'], a: 0, w: 'bei.' },
    { typ: 'mc', s: 'Es waren ___ die 200 Leute da. (ungefähr)', o: ['um', 'an', 'bei'], a: 0, w: 'um die.' },
    { typ: 'mc', s: 'Das Haus wurde ___ einem Sturm zerstört.', o: ['von', 'aus', 'mit'], a: 0, w: 'von.' },
    { typ: 'mc', s: 'Die Tassen kosten ___ 3 Euro das Stück.', o: ['zu', 'um', 'bei'], a: 0, w: 'zu.' },
    { typ: 'mc', s: '___ Essen spricht man nicht mit vollem Mund.', o: ['Beim', 'Zum', 'Vom'], a: 0, w: 'beim.' },
    { typ: 'mc', s: 'Das Wasser wurde ___ Eis. (Ergebnis)', o: ['zu', 'aus', 'um'], a: 0, w: 'zu Eis.' },
    { typ: 'luecke', s: 'Die Zahl stieg ___ 1000 auf 1500.', a: ['von'], w: 'von.' },
    { typ: 'luecke', s: 'Die Zahl stieg ___ 500. (Differenz)', a: ['um'], w: 'um.' },
    { typ: 'luecke', s: '___ Bedarf rufen Sie uns an. (wenn nötig)', a: ['Bei'], w: 'Bei.' },
    { typ: 'luecke', s: 'Die Kette ist ___ Silber.', a: ['aus'], w: 'aus.' },
    { typ: 'luecke', s: 'Wir gehen ___ Fuß.', a: ['zu'], w: 'zu.' },
    { typ: 'luecke', s: 'Er hat ___ Absicht gelogen.', a: ['mit'], w: 'mit.' },
    { typ: 'luecke', s: 'Ich brauche Ruhe ___ Lernen.', a: ['zum'], w: 'zum.' },
    { typ: 'luecke', s: 'Meiner Meinung ___ ist das richtig.', a: ['nach'], w: 'nach.' }
  ]
};
