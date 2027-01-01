/* Grammatiktrainer – Modul Feste Präpositionen mit Dativ (B2)
   mit, von, zu, nach, bei, aus, vor (+D), an (+D), unter, in (+D): Verben, Adjektive und Nomen */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-feste-praep-dat'] = {
  id: 'b2-feste-praep-dat', titel: 'Feste Präpositionen mit Dativ', ar: 'حروف جرّ ثابتة مع Dativ', niveau: 'B2',
  intro: 'الحروف mit وvon وzu وnach وbei وaus تأخذ Dativ دائمًا، وكذلك في التعبيرات الثابتة. ومع vor وan وunter وin يأتي في بعض التعبيرات Dativ أيضًا: Angst vor dem Hund، teilnehmen an dem Kurs، leiden unter dem Stress.',
  tabVerben: ['📗', 'التعبيرات'],
  tabPraep: ['🧲', 'الحروف'],
  verbenTitel: 'Ausdrücke mit Präposition + Dativ',
  verbenAr: 'تعبيرات مهمّة مع Dativ',
  verbenText: 'العمود الثالث يبيّن الحرف.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن تعبير',
  praepTitel: 'Präpositionen mit Dativ',
  praepAr: 'الحروف الثابتة مع Dativ',
  praepSvg: 'dat-praep',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى التعبيرات مع Dativ. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'mit und von', ar: 'mit وvon', svg: '',
      text: 'mit: anfangen mit، aufhören mit، sich beschäftigen mit، rechnen mit، telefonieren mit، zufrieden mit. von: abhängen von، träumen von، sich erholen von، überzeugt von، begeistert von.',
      bsp: [['Ich habe **mit dem** Rauchen aufgehört.', 'توقّفت عن التدخين.'],
            ['Wir rechnen **mit einer** Verspätung.', 'نتوقّع تأخيرًا.'],
            ['Sie ist begeistert **von der** Stadt Hamburg.', 'هي معجبة جدًّا بمدينة هامبورغ.']] },
    { titel: 'zu, nach, bei, aus', ar: 'zu وnach وbei وaus', svg: '',
      text: 'zu: gehören zu، gratulieren zu، einladen zu، raten zu، passen zu. nach: fragen nach، suchen nach، riechen nach. bei: helfen bei، sich entschuldigen bei، sich bedanken bei. aus: bestehen aus، entstehen aus.',
      bsp: [['Herzlichen Glückwunsch **zum** Geburtstag!', 'عيد ميلاد سعيد!'],
            ['Der Tourist fragt **nach dem** Weg.', 'السائح يسأل عن الطريق.'],
            ['Ich möchte mich **bei Ihnen** entschuldigen.', 'أودّ أن أعتذر إليك.'],
            ['Die Gruppe besteht **aus zehn** Personen.', 'المجموعة تتكوّن من عشرة أشخاص.']] },
    { titel: 'vor + Dativ', ar: 'vor + Dativ', svg: '',
      text: 'في التعبيرات الثابتة تأخذ vor دائمًا Dativ: Angst haben vor، sich fürchten vor، warnen vor، schützen vor، fliehen vor.',
      bsp: [['Viele Kinder haben Angst **vor der** Dunkelheit.', 'كثير من الأطفال يخافون من الظلام.'],
            ['Die Polizei warnt **vor dem** Sturm.', 'الشرطة تحذّر من العاصفة.'],
            ['Sonnencreme schützt **vor der** Sonne.', 'كريم الشمس يحمي من الشمس.']] },
    { titel: 'an, unter, in + Dativ', ar: 'an وunter وin مع Dativ', svg: '',
      text: 'an + D: teilnehmen an، arbeiten an، leiden an، zweifeln an، sterben an، das Interesse an. unter + D: leiden unter. in + D: sich irren in، sich täuschen in.',
      bsp: [['Ich nehme **an einem** Sprachkurs teil.', 'أشارك في دورة لغة.'],
            ['Er arbeitet schon lange **an seiner** Doktorarbeit.', 'يعمل منذ وقت طويل على رسالة الدكتوراه.'],
            ['Viele Menschen leiden **unter dem** Stress im Beruf.', 'كثير من الناس يعانون من ضغط العمل.']] },
    { titel: 'an: Akkusativ oder Dativ?', ar: 'an: Akkusativ أم Dativ؟', svg: '',
      text: 'انتبه: denken an وsich erinnern an وsich gewöhnen an تأخذ Akkusativ. أمّا teilnehmen an وarbeiten an وzweifeln an وleiden an فتأخذ Dativ. يجب حفظ كلّ تعبير مع إعرابه.',
      bsp: [['Ich denke **an den** Termin.', 'أفكّر في الموعد. (A)'],
            ['Ich nehme **an dem** Termin teil.', 'أشارك في الموعد. (D)'],
            ['Ich zweifle **an seiner** Ehrlichkeit.', 'أشكّ في صدقه. (D)']] }
  ],

  tabellen: [
    { titel: 'Verben mit Präposition + Dativ', ar: 'أفعال مع حرف + Dativ',
      kopf: ['Präposition', 'Verben'],
      zeilen: [['mit', 'anfangen, aufhören, sich beschäftigen, rechnen, sich streiten, telefonieren, sich treffen, vergleichen'], ['von', 'abhängen, sich erholen, erzählen, halten, träumen, sich verabschieden'], ['zu', 'einladen, gehören, gratulieren, passen, raten, zwingen'], ['nach', 'fragen, riechen, schmecken, sich sehnen, suchen'], ['bei', 'sich bedanken, sich beschweren, sich entschuldigen, helfen'], ['aus', 'bestehen, entstehen'], ['vor', 'Angst haben, sich fürchten, schützen, warnen'], ['an', 'arbeiten, leiden, sterben, teilnehmen, zweifeln'], ['unter', 'leiden']] },
    { titel: 'Adjektive mit Präposition + Dativ', ar: 'صفات مع حرف + Dativ',
      kopf: ['Präposition', 'Adjektive'],
      zeilen: [['mit', 'zufrieden, einverstanden, verheiratet, befreundet, fertig'], ['von', 'abhängig, begeistert, überzeugt, enttäuscht, müde'], ['zu', 'bereit, fähig, freundlich, nett'], ['an', 'interessiert, beteiligt, schuld'], ['bei', 'beliebt, bekannt']] }
  ],

  // [Ausdruck, Arabisch, Präposition, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['anfangen mit', 'يبدأ بـ', 'mit + D', 'Wann fangen wir **mit dem** Unterricht an?', 'متى نبدأ الدرس؟'],
      ['träumen von', 'يحلم بـ', 'von + D', 'Sie träumt **von einem** eigenen Haus.', 'تحلم ببيت خاصّ بها.'],
      ['gratulieren zu', 'يهنّئ بـ', 'zu + D', 'Wir gratulieren dir **zur** Hochzeit.', 'نهنّئك بالزواج.'],
      ['fragen nach', 'يسأل عن', 'nach + D', 'Er fragt **nach dem** Preis.', 'يسأل عن السعر.'],
      ['sich entschuldigen bei', 'يعتذر لـ', 'bei + D', 'Ich entschuldige mich **bei meiner** Kollegin.', 'أعتذر لزميلتي.'],
      ['Angst haben vor', 'يخاف من', 'vor + D', 'Er hat Angst **vor dem** Fliegen.', 'يخاف من الطيران.']
    ],
    b2: [
      ['rechnen mit', 'يتوقّع', 'mit + D', 'Mit so vielen Gästen haben wir nicht gerechnet.', 'لم نتوقّع هذا العدد الكبير من الضيوف.'],
      ['sich erholen von', 'يتعافى من', 'von + D', 'Er hat sich gut **von der** Operation erholt.', 'تعافى جيّدًا من العملية.'],
      ['bestehen aus', 'يتكوّن من', 'aus + D', 'Das Team besteht **aus fünf** Mitarbeitern.', 'الفريق يتكوّن من خمسة موظّفين.'],
      ['warnen vor', 'يحذّر من', 'vor + D', 'Die Ärzte warnen **vor den** Gefahren des Rauchens.', 'الأطبّاء يحذّرون من مخاطر التدخين.'],
      ['leiden unter', 'يعاني من', 'unter + D', 'Viele Großstädte leiden **unter dem** Verkehr.', 'كثير من المدن الكبرى تعاني من المرور.'],
      ['zweifeln an', 'يشكّ في', 'an + D', 'Niemand zweifelt **an ihrer** Kompetenz.', 'لا أحد يشكّ في كفاءتها.'],
      ['überzeugt sein von', 'مقتنع بـ', 'von + D', 'Ich bin **von deiner** Idee überzeugt.', 'أنا مقتنع بفكرتك.'],
      ['einverstanden sein mit', 'موافق على', 'mit + D', 'Sind Sie **mit dem** Vertrag einverstanden?', 'هل أنت موافق على العقد؟']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['mit + D', 'بـ / مع', 'zufrieden mit dem Ergebnis', 'راضٍ عن النتيجة', '🤝', 'immer D'],
    ['von + D', 'من / عن', 'abhängig von den Eltern', 'معتمد على الوالدين', '📤', 'immer D'],
    ['zu + D', 'إلى / بـ', 'gehören zur Familie', 'ينتمي إلى العائلة', '🎉', 'immer D'],
    ['nach + D', 'عن', 'suchen nach dem Schlüssel', 'يبحث عن المفتاح', '🔎', 'immer D'],
    ['bei + D', 'لـ / عند', 'sich bedanken bei der Lehrerin', 'يشكر المعلّمة', '🙋', 'immer D'],
    ['aus + D', 'من', 'bestehen aus drei Teilen', 'يتكوّن من ثلاثة أجزاء', '🧱', 'immer D'],
    ['vor + D', 'من', 'warnen vor der Gefahr', 'يحذّر من الخطر', '⚠️', 'feste Ausdrücke: D'],
    ['an / unter + D', 'في / من', 'teilnehmen am Kurs, leiden unter Stress', 'يشارك في الدورة، يعاني من الضغط', '📌', 'nur bestimmte Verben']
  ],
  praepHinweis: 'mit وvon وzu وnach وbei وaus = Dativ دائمًا. مع an انتبه: teilnehmen an + D، لكن denken an + A.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Präposition?', ar: 'أيّ حرف؟', niveau: 'B2', items: [
      { s: 'Wann hörst du endlich ___ dem Rauchen auf?', o: ['mit', 'von', 'zu'], a: 0, w: 'aufhören mit.' },
      { s: 'Der Erfolg hängt ___ vielen Faktoren ab.', o: ['von', 'mit', 'an'], a: 0, w: 'abhängen von.' },
      { s: 'Die Suppe riecht ___ Knoblauch.', o: ['nach', 'von', 'mit'], a: 0, w: 'riechen nach.' },
      { s: 'Ich bedanke mich ___ Ihnen für die Hilfe.', o: ['bei', 'zu', 'an'], a: 0, w: 'sich bedanken bei (Person).' },
      { s: 'Wasser besteht ___ Wasserstoff und Sauerstoff.', o: ['aus', 'von', 'mit'], a: 0, w: 'bestehen aus.' },
      { s: 'Diese Schuhe passen gut ___ deinem Kleid.', o: ['zu', 'mit', 'nach'], a: 0, w: 'passen zu.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze den Artikel im Dativ', ar: 'أكمل الأداة في Dativ', niveau: 'B2', items: [
      { s: 'Ich nehme an ___ Workshop teil. (der)', a: ['dem'], w: 'teilnehmen an + D.' },
      { s: 'Sie leidet unter ___ Hitze. (die)', a: ['der'], w: 'leiden unter + D.' },
      { s: 'Wir haben Angst vor ___ Prüfung. (die)', a: ['der'], w: 'Angst vor + D.' },
      { s: 'Er ist zufrieden mit ___ Ergebnis. (das)', a: ['dem'], w: 'zufrieden mit + D.' },
      { s: 'Sie träumt von ___ Reise nach Japan. (eine)', a: ['einer'], w: 'träumen von + D.' },
      { s: 'Ich suche nach ___ Brille. (meine)', a: ['meiner'], w: 'suchen nach + D.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'an + Akkusativ oder Dativ?', ar: 'an مع Akkusativ أم Dativ؟', niveau: 'B2', items: [
      { s: 'Ich denke oft an ___ Urlaub.', o: ['den', 'dem'], a: 0, w: 'denken an + A.' },
      { s: 'Er nimmt an ___ Konferenz teil.', o: ['der', 'die'], a: 0, w: 'teilnehmen an + D.' },
      { s: 'Sie arbeitet an ___ neuen Projekt.', o: ['einem', 'ein'], a: 0, w: 'arbeiten an + D.' },
      { s: 'Ich habe mich an ___ Wetter gewöhnt.', o: ['das', 'dem'], a: 0, w: 'sich gewöhnen an + A.' },
      { s: 'Niemand zweifelt an ___ Erfolg.', o: ['seinem', 'seinen'], a: 0, w: 'zweifeln an + D.' },
      { s: 'Erinnerst du dich an ___ Lehrer?', o: ['unseren', 'unserem'], a: 0, w: 'sich erinnern an + A.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Mit', 'so', 'viel', 'Regen', 'hat', 'niemand', 'gerechnet'], p: '.', alt: [], ar: 'لم يتوقّع أحد هذا المطر الكثير.', g: 'rechnen mit + D.' },
      { w: ['Die', 'Ärzte', 'warnen', 'vor', 'zu', 'viel', 'Zucker'], p: '.', alt: [], ar: 'الأطبّاء يحذّرون من السكر الكثير.', g: 'warnen vor + D.' },
      { w: ['Ich', 'habe', 'mich', 'gut', 'von', 'der', 'Grippe', 'erholt'], p: '.', alt: [], ar: 'تعافيت جيّدًا من الإنفلونزا.', g: 'sich erholen von + D.' },
      { w: ['Sind', 'Sie', 'mit', 'dem', 'Termin', 'einverstanden'], p: '?', alt: [], ar: 'هل أنت موافق على الموعد؟', g: 'einverstanden mit + D.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Ich habe Angst vor den Hund.', f: 4, k: 'dem', w: 'Angst vor + D.' },
      { s: 'Sie nimmt an einen Deutschkurs teil.', f: 3, k: 'einem', w: 'teilnehmen an + D.' },
      { s: 'Wir gratulieren dir für deinem Geburtstag.', f: 3, k: 'zu', w: 'gratulieren zu.' },
      { s: 'Die Wohnung besteht von drei Zimmern.', f: 3, k: 'aus', w: 'bestehen aus.' },
      { s: 'Ich bin sehr zufrieden mit den Service.', f: 5, k: 'dem', w: 'mit + D.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Ein neuer Kollege', ar: 'زميل جديد', niveau: 'B2', stimme: 'w',
      saetze: [
        'Seit Montag **gehört** Herr Sami **zu** unserem Team.',
        'Er kommt aus Ägypten und **träumt** schon lange **von** einer Karriere in Deutschland.',
        'Zurzeit **arbeitet** er **an** einem großen Projekt für einen Kunden in München.',
        'Am Anfang hatte er ein bisschen **Angst vor** den Telefonaten auf Deutsch.',
        'Aber wir sind alle sehr **zufrieden mit** seiner Arbeit.'
      ],
      fragen: [
        { s: 'Seit wann ist Herr Sami im Team?', o: ['seit Montag', 'seit einem Jahr', 'seit gestern'], a: 0, w: 'seit Montag.' },
        { s: 'Wovon träumt er?', o: ['von einer Karriere in Deutschland', 'von einer Reise', 'von einem Haus'], a: 0, w: 'von einer Karriere in Deutschland.' },
        { s: 'Woran arbeitet er?', o: ['an einem Projekt', 'an einem Buch', 'an seiner Wohnung'], a: 0, w: 'an einem großen Projekt.' },
        { s: 'Wovor hatte er Angst?', o: ['vor Telefonaten auf Deutsch', 'vor dem Chef', 'vor dem Fliegen'], a: 0, w: 'vor den Telefonaten.' }
      ] },
    { id: 'h2', titel: 'Stress in der Stadt', ar: 'ضغط في المدينة', niveau: 'B2', stimme: 'm',
      saetze: [
        'Viele Menschen in großen Städten **leiden unter** Lärm und Stress.',
        'Ärzte **warnen vor** den Folgen für die Gesundheit.',
        'Deshalb **fangen** immer mehr Leute **mit** Yoga oder Sport **an**.',
        'Am Wochenende **erholen** sie sich **von** der Arbeit in der Natur.',
        'Ich bin **überzeugt davon**, dass Bewegung die beste Medizin ist.'
      ],
      fragen: [
        { s: 'Worunter leiden viele Menschen?', o: ['unter Lärm und Stress', 'unter Hitze', 'unter Kälte'], a: 0, w: 'unter Lärm und Stress.' },
        { s: 'Wovor warnen die Ärzte?', o: ['vor den Folgen für die Gesundheit', 'vor Sport', 'vor der Natur'], a: 0, w: 'vor den Folgen.' },
        { s: 'Womit fangen viele Leute an?', o: ['mit Yoga oder Sport', 'mit dem Rauchen', 'mit einer Diät'], a: 0, w: 'mit Yoga oder Sport.' },
        { s: 'Wovon ist der Sprecher überzeugt?', o: ['Bewegung ist die beste Medizin.', 'Tabletten helfen am besten.', 'Stress ist gesund.'], a: 0, w: 'Bewegung ist die beste Medizin.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich habe ___ dem Rauchen aufgehört.', o: ['mit', 'von', 'bei'], a: 0, w: 'aufhören mit.' },
    { typ: 'mc', s: 'Die Tasche gehört ___ Lehrerin.', o: ['der', 'die', 'zu der'], a: 0, w: 'gehören + D (Besitz), ohne Präposition.' },
    { typ: 'mc', s: 'Er gehört ___ den besten Spielern.', o: ['zu', 'mit', 'von'], a: 0, w: 'gehören zu (Teil einer Gruppe).' },
    { typ: 'mc', s: 'Wir haben nicht ___ so viel Verkehr gerechnet.', o: ['mit', 'an', 'von'], a: 0, w: 'rechnen mit.' },
    { typ: 'mc', s: 'Die Kinder haben Angst ___ dem Gewitter.', o: ['vor', 'von', 'bei'], a: 0, w: 'Angst vor + D.' },
    { typ: 'mc', s: 'Ich nehme an ___ Kurs teil.', o: ['dem', 'den', 'das'], a: 0, w: 'teilnehmen an + D.' },
    { typ: 'mc', s: 'Sie leidet ___ Kopfschmerzen.', o: ['unter', 'von', 'mit'], a: 0, w: 'leiden unter.' },
    { typ: 'mc', s: 'Der Kuchen schmeckt ___ Zimt.', o: ['nach', 'von', 'mit'], a: 0, w: 'schmecken nach.' },
    { typ: 'mc', s: 'Ich möchte mich ___ Ihnen bedanken.', o: ['bei', 'zu', 'mit'], a: 0, w: 'sich bedanken bei.' },
    { typ: 'mc', s: 'Er ist ___ der Idee begeistert.', o: ['von', 'mit', 'zu'], a: 0, w: 'begeistert von.' },
    { typ: 'mc', s: 'Die Prüfung besteht ___ vier Teilen.', o: ['aus', 'von', 'mit'], a: 0, w: 'bestehen aus.' },
    { typ: 'mc', s: 'Ich denke oft an ___ Familie.', o: ['meine', 'meiner', 'meinem'], a: 0, w: 'denken an + A.' },
    { typ: 'luecke', s: 'Wir gratulieren dir ___ Geburtstag. (zu + dem)', a: ['zum'], w: 'zu + dem = zum.' },
    { typ: 'luecke', s: 'Sie sucht ___ einer neuen Wohnung.', a: ['nach'], w: 'suchen nach.' },
    { typ: 'luecke', s: 'Er hat sich ___ der Reise gut erholt.', a: ['von'], w: 'sich erholen von.' },
    { typ: 'luecke', s: 'Die Polizei warnt ___ Glatteis.', a: ['vor'], w: 'warnen vor.' },
    { typ: 'luecke', s: 'Sind Sie mit ___ Preis einverstanden? (der)', a: ['dem'], w: 'mit + D.' },
    { typ: 'luecke', s: 'Er arbeitet an ___ Präsentation. (seine)', a: ['seiner'], w: 'arbeiten an + D.' },
    { typ: 'luecke', s: 'Ich zweifle ___ seiner Geschichte.', a: ['an'], w: 'zweifeln an + D.' },
    { typ: 'luecke', s: 'Sie telefoniert gerade ___ ihrer Mutter.', a: ['mit'], w: 'telefonieren mit.' }
  ]
};
