/* Grammatiktrainer – Modul Feste Präpositionen mit Akkusativ (B2)
   auf, über, für, um, an (+A), in (+A), gegen: Verben, Adjektive und Nomen */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-feste-praep-akk'] = {
  id: 'b2-feste-praep-akk', titel: 'Feste Präpositionen mit Akkusativ', ar: 'حروف جرّ ثابتة مع Akkusativ', niveau: 'B2',
  intro: 'بعض حروف الجرّ الثابتة تأخذ دائمًا Akkusativ مع الأفعال والصفات والأسماء: für، um، gegen، وكذلك auf وüber (في الغالب)، وan وin في بعض التعبيرات. في هذا الدرس نجمع أهمّ التعبيرات لمستوى B2.',
  tabVerben: ['📘', 'التعبيرات'],
  tabPraep: ['🎯', 'الحروف'],
  verbenTitel: 'Ausdrücke mit Präposition + Akkusativ',
  verbenAr: 'تعبيرات مهمّة مع Akkusativ',
  verbenText: 'العمود الثالث يبيّن الحرف.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن تعبير',
  praepTitel: 'Präpositionen mit Akkusativ',
  praepAr: 'الحروف الثابتة مع Akkusativ',
  praepSvg: 'praep',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى التعبيرات مع Akkusativ. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'auf + Akkusativ', ar: 'auf + Akkusativ', svg: '',
      text: 'مع التعبيرات الثابتة تأخذ auf في الغالب Akkusativ: warten auf، sich freuen auf، sich verlassen auf، achten auf، stolz auf، neugierig auf.',
      bsp: [['Du kannst dich **auf mich** verlassen.', 'يمكنك الاعتماد عليّ.'],
            ['Bitte achten Sie **auf Ihr** Gepäck.', 'من فضلك انتبه إلى أمتعتك.'],
            ['Ich bin neugierig **auf das** Ergebnis.', 'أنا متشوّق لمعرفة النتيجة.']] },
    { titel: 'über + Akkusativ', ar: 'über + Akkusativ', svg: '',
      text: 'über بمعنى «عن» أو «من» تأخذ دائمًا Akkusativ: sprechen über، sich beschweren über، sich ärgern über، sich wundern über، froh über.',
      bsp: [['Er hat sich **über den** Lärm beschwert.', 'اشتكى من الضوضاء.'],
            ['Ich wundere mich **über seine** Reaktion.', 'أتعجّب من ردّ فعله.'],
            ['Wir sind froh **über die** gute Nachricht.', 'نحن سعداء بالخبر الجيّد.']] },
    { titel: 'für, um, gegen', ar: 'für وum وgegen دائمًا Akkusativ', svg: '',
      text: 'هذه الحروف تأخذ Akkusativ في كلّ الأحوال: sich entscheiden für، sich bedanken für، sich kümmern um، bitten um، sich bewerben um، kämpfen gegen، protestieren gegen.',
      bsp: [['Ich habe mich **für den** teureren Laptop entschieden.', 'اخترت الحاسوب الأغلى.'],
            ['Wer kümmert sich **um die** Kinder?', 'من يعتني بالأطفال؟'],
            ['Viele Menschen protestieren **gegen die** neuen Gesetze.', 'كثير من الناس يحتجّون على القوانين الجديدة.']] },
    { titel: 'an und in + Akkusativ', ar: 'an وin مع Akkusativ', svg: '',
      text: 'بعض التعبيرات مع an وin تأخذ Akkusativ: denken an، sich erinnern an، sich gewöhnen an، sich wenden an، sich verlieben in، geraten in.',
      bsp: [['Ich kann mich nicht **an seinen** Namen erinnern.', 'لا أستطيع تذكّر اسمه.'],
            ['Bitte wenden Sie sich **an die** Information.', 'من فضلك توجّه إلى مكتب الاستعلامات.'],
            ['Er hat sich **in eine** Kollegin verliebt.', 'وقع في حبّ زميلة.']] },
    { titel: 'Adjektive und Nomen', ar: 'صفات وأسماء مع Akkusativ', svg: '',
      text: 'الصفات والأسماء أيضًا تأخذ حروفًا ثابتة مع Akkusativ: gespannt auf، verantwortlich für، empfindlich gegen، die Sorge um، die Bitte um، der Dank für.',
      bsp: [['Ich bin gespannt **auf den** neuen Film.', 'أنا متحمّس للفيلم الجديد.'],
            ['Meine Tochter ist allergisch **gegen** Nüsse.', 'ابنتي عندها حساسية من المكسّرات.'],
            ['Vielen Dank **für Ihre** schnelle Antwort.', 'شكرًا جزيلًا على ردّك السريع.']] }
  ],

  tabellen: [
    { titel: 'Verben mit Präposition + Akkusativ', ar: 'أفعال مع حرف + Akkusativ',
      kopf: ['Präposition', 'Verben'],
      zeilen: [['auf', 'achten, sich freuen, sich konzentrieren, reagieren, sich verlassen, verzichten, warten'], ['über', 'sich ärgern, sich aufregen, sich beschweren, diskutieren, sich informieren, nachdenken, sich wundern'], ['für', 'sich bedanken, sich entscheiden, sich entschuldigen, sich interessieren, sorgen'], ['um', 'sich bemühen, sich bewerben, bitten, sich handeln, sich kümmern, sich sorgen'], ['an', 'denken, sich erinnern, sich gewöhnen, glauben, sich wenden'], ['in', 'sich verlieben, geraten, einwilligen'], ['gegen', 'kämpfen, protestieren, sich wehren, verstoßen']] },
    { titel: 'Adjektive mit Präposition + Akkusativ', ar: 'صفات مع حرف + Akkusativ',
      kopf: ['Präposition', 'Adjektive'],
      zeilen: [['auf', 'gespannt, neugierig, stolz, eifersüchtig, wütend, böse'], ['über', 'froh, glücklich, traurig, erstaunt, enttäuscht'], ['für', 'verantwortlich, dankbar, bekannt, typisch, wichtig'], ['gegen', 'allergisch, empfindlich, immun'], ['in', 'verliebt']] }
  ],

  // [Ausdruck, Arabisch, Präposition, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['sich kümmern um', 'يعتني بـ', 'um + A', 'Meine Mutter kümmert sich **um den** Garten.', 'أمّي تعتني بالحديقة.'],
      ['sich entscheiden für', 'يختار / يقرّر', 'für + A', 'Wir haben uns **für die** kleinere Wohnung entschieden.', 'اخترنا الشقّة الأصغر.'],
      ['sich beschweren über', 'يشتكي من', 'über + A', 'Die Gäste beschweren sich **über das** Essen.', 'الضيوف يشتكون من الطعام.'],
      ['sich erinnern an', 'يتذكّر', 'an + A', 'Erinnerst du dich **an unseren** ersten Urlaub?', 'هل تتذكّر إجازتنا الأولى؟'],
      ['bitten um', 'يطلب', 'um + A', 'Darf ich Sie **um einen** Gefallen bitten?', 'هل يمكنني أن أطلب منك خدمة؟'],
      ['sich bedanken für', 'يشكر على', 'für + A', 'Ich bedanke mich **für die** Einladung.', 'أشكرك على الدعوة.']
    ],
    b2: [
      ['sich verlassen auf', 'يعتمد على', 'auf + A', 'Auf meinen besten Freund kann ich mich immer verlassen.', 'يمكنني دائمًا الاعتماد على صديقي المفضّل.'],
      ['verzichten auf', 'يستغني عن', 'auf + A', 'Im Ramadan verzichten viele tagsüber **auf** Essen und Trinken.', 'في رمضان يستغني كثيرون عن الأكل والشرب أثناء النهار.'],
      ['sich bemühen um', 'يسعى إلى', 'um + A', 'Er bemüht sich **um eine** bessere Stelle.', 'يسعى إلى وظيفة أفضل.'],
      ['es handelt sich um', 'الأمر يتعلّق بـ', 'um + A', 'Es handelt sich **um ein** Missverständnis.', 'الأمر يتعلّق بسوء فهم.'],
      ['sich wehren gegen', 'يدافع عن نفسه ضدّ', 'gegen + A', 'Die Mieter wehren sich **gegen die** Mieterhöhung.', 'المستأجرون يعترضون على رفع الإيجار.'],
      ['geraten in', 'يقع في', 'in + A', 'Wir sind **in einen** Stau geraten.', 'وقعنا في ازدحام.'],
      ['gespannt sein auf', 'متحمّس لـ', 'auf + A', 'Alle sind gespannt **auf die** Ergebnisse.', 'الجميع متحمّسون للنتائج.'],
      ['verantwortlich sein für', 'مسؤول عن', 'für + A', 'Sie ist verantwortlich **für den** Einkauf.', 'هي مسؤولة عن الشراء.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['auf + A', 'على / إلى', 'warten auf den Zug', 'ينتظر القطار', '⏳', 'bei festen Verben fast immer A'],
    ['über + A', 'عن / من', 'sich ärgern über den Lärm', 'ينزعج من الضوضاء', '💬', 'bei festen Verben immer A'],
    ['für + A', 'لـ / على', 'sich bedanken für die Hilfe', 'يشكر على المساعدة', '🙏', 'immer A'],
    ['um + A', 'بـ / عن', 'sich kümmern um die Oma', 'يعتني بالجدّة', '🤲', 'immer A'],
    ['an + A', 'في / إلى', 'denken an die Familie', 'يفكّر في العائلة', '💭', 'denken, sich erinnern, sich gewöhnen'],
    ['in + A', 'في', 'sich verlieben in einen Mann', 'يقع في حبّ رجل', '💘', 'sich verlieben, geraten'],
    ['gegen + A', 'ضدّ / من', 'kämpfen gegen die Krankheit', 'يكافح المرض', '🛡️', 'immer A']
  ],
  praepHinweis: 'für وum وgegen تأخذ Akkusativ دائمًا. auf وüber مع الأفعال الثابتة تأخذ في الغالب Akkusativ، أمّا an وin فتحتاج حفظ كلّ تعبير.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welche Präposition?', ar: 'أيّ حرف؟', niveau: 'B2', items: [
      { s: 'Kannst du dich bitte ___ meine Katze kümmern?', o: ['um', 'für', 'auf'], a: 0, w: 'sich kümmern um.' },
      { s: 'Ich habe mich ___ das Angebot entschieden.', o: ['für', 'um', 'über'], a: 0, w: 'sich entscheiden für.' },
      { s: 'Die Nachbarn beschweren sich ___ den Lärm.', o: ['über', 'gegen', 'um'], a: 0, w: 'sich beschweren über.' },
      { s: 'Sie hat sich ___ einen Arzt verliebt.', o: ['in', 'an', 'auf'], a: 0, w: 'sich verlieben in.' },
      { s: 'Du kannst dich ___ mich verlassen.', o: ['auf', 'an', 'über'], a: 0, w: 'sich verlassen auf.' },
      { s: 'Viele protestieren ___ die Preiserhöhung.', o: ['gegen', 'über', 'für'], a: 0, w: 'protestieren gegen.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze den Artikel im Akkusativ', ar: 'أكمل الأداة في Akkusativ', niveau: 'B2', items: [
      { s: 'Wir warten auf ___ Zug. (der)', a: ['den'], w: 'auf + A.' },
      { s: 'Er denkt oft an ___ Kindheit. (seine)', a: ['seine'], w: 'an + A, feminin.' },
      { s: 'Ich bedanke mich für ___ Geschenk. (das)', a: ['das'], w: 'für + A.' },
      { s: 'Sie bewirbt sich um ___ Studienplatz. (ein)', a: ['einen'], w: 'um + A, maskulin.' },
      { s: 'Wir haben uns über ___ Besuch gefreut. (euer)', a: ['euren'], w: 'über + A, maskulin.' },
      { s: 'Er ist allergisch gegen ___ Staub. (der)', a: ['den'], w: 'gegen + A.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'Adjektive mit Präposition', ar: 'صفات مع حرف جرّ', niveau: 'B2', items: [
      { s: 'Ich bin sehr gespannt ___ die Prüfungsergebnisse.', o: ['auf', 'über', 'für'], a: 0, w: 'gespannt auf.' },
      { s: 'Die Eltern sind froh ___ die Nachricht.', o: ['über', 'auf', 'um'], a: 0, w: 'froh über.' },
      { s: 'Wer ist verantwortlich ___ diesen Fehler?', o: ['für', 'um', 'über'], a: 0, w: 'verantwortlich für.' },
      { s: 'Sie ist eifersüchtig ___ ihre Schwester.', o: ['auf', 'gegen', 'für'], a: 0, w: 'eifersüchtig auf.' },
      { s: 'Ich bin dir sehr dankbar ___ deine Hilfe.', o: ['für', 'über', 'auf'], a: 0, w: 'dankbar für.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Bei', 'der', 'Besprechung', 'handelt', 'es', 'sich', 'um', 'das', 'Budget'], p: '.', alt: [], ar: 'في الاجتماع يتعلّق الأمر بالميزانية.', g: 'es handelt sich um + A.' },
      { w: ['Wir', 'sind', 'in', 'einen', 'langen', 'Stau', 'geraten'], p: '.', alt: [], ar: 'وقعنا في ازدحام طويل.', g: 'geraten in + A.' },
      { w: ['Ich', 'muss', 'mich', 'auf', 'die', 'Arbeit', 'konzentrieren'], p: '.', alt: [], ar: 'يجب أن أركّز على العمل.', g: 'sich konzentrieren auf + A.' },
      { w: ['Bitte', 'wenden', 'Sie', 'sich', 'an', 'den', 'Hausmeister'], p: '.', alt: [], ar: 'من فضلك توجّه إلى مسؤول المبنى.', g: 'sich wenden an + A.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Ich warte schon lange auf dem Bus.', f: 5, k: 'den', w: 'warten auf + A.' },
      { s: 'Er kümmert sich für seine kranke Mutter.', f: 3, k: 'um', w: 'sich kümmern um.' },
      { s: 'Wir haben uns über dem Service beschwert.', f: 4, k: 'den', w: 'über + A.' },
      { s: 'Sie hat sich an ihren Kollegen verliebt.', f: 3, k: 'in', w: 'sich verlieben in.' },
      { s: 'Vielen Dank über Ihre Einladung.', f: 2, k: 'für', w: 'der Dank für.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Eine Beschwerde', ar: 'شكوى', niveau: 'B2', stimme: 'm',
      saetze: [
        'Sehr geehrte Damen und Herren, ich möchte mich **über** meinen Aufenthalt in Ihrem Hotel **beschweren**.',
        'Ich hatte mich **für** ein ruhiges Zimmer **entschieden**, aber es war sehr laut.',
        'Niemand hat sich **um** das Problem **gekümmert**.',
        'Deshalb **bitte** ich Sie **um** eine teilweise Erstattung des Preises.',
        'Ich **verlasse** mich **auf** Ihre schnelle Antwort.'
      ],
      fragen: [
        { s: 'Worüber beschwert sich der Mann?', o: ['über seinen Hotelaufenthalt', 'über einen Flug', 'über ein Restaurant'], a: 0, w: 'über seinen Aufenthalt im Hotel.' },
        { s: 'Was für ein Zimmer wollte er?', o: ['ein ruhiges Zimmer', 'ein großes Zimmer', 'ein billiges Zimmer'], a: 0, w: 'ein ruhiges Zimmer.' },
        { s: 'Was war das Problem?', o: ['Es war laut.', 'Es war schmutzig.', 'Es war kalt.'], a: 0, w: 'es war sehr laut.' },
        { s: 'Worum bittet er?', o: ['um eine teilweise Erstattung', 'um ein neues Zimmer', 'um ein Gespräch'], a: 0, w: 'um eine teilweise Erstattung.' }
      ] },
    { id: 'h2', titel: 'Erinnerungen', ar: 'ذكريات', niveau: 'B2', stimme: 'w',
      saetze: [
        'Ich **erinnere** mich gern **an** meine Schulzeit in Kairo.',
        'Meine Lehrerin war sehr **stolz auf** uns, wenn wir gute Noten hatten.',
        'Damals habe ich mich sehr **für** Mathematik **interessiert**.',
        'Später habe ich mich **um** einen Studienplatz in Deutschland **beworben**.',
        'Heute bin ich sehr **dankbar für** alles, was ich gelernt habe.'
      ],
      fragen: [
        { s: 'Woran erinnert sich die Frau?', o: ['an ihre Schulzeit', 'an ihre Hochzeit', 'an einen Urlaub'], a: 0, w: 'an ihre Schulzeit.' },
        { s: 'Wann war die Lehrerin stolz?', o: ['bei guten Noten', 'bei Ausflügen', 'nie'], a: 0, w: 'wenn sie gute Noten hatten.' },
        { s: 'Wofür hat sie sich interessiert?', o: ['für Mathematik', 'für Musik', 'für Sport'], a: 0, w: 'für Mathematik.' },
        { s: 'Worum hat sie sich beworben?', o: ['um einen Studienplatz', 'um eine Wohnung', 'um ein Visum'], a: 0, w: 'um einen Studienplatz.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich freue mich ___ deinen Besuch.', o: ['auf', 'über', 'an'], a: 0, w: 'Zukunft ← sich freuen auf.' },
    { typ: 'mc', s: 'Wir haben uns ___ das Geschenk gefreut.', o: ['über', 'auf', 'für'], a: 0, w: 'Vergangenheit ← sich freuen über.' },
    { typ: 'mc', s: 'Wer kümmert sich ___ den Hund?', o: ['um', 'für', 'an'], a: 0, w: 'sich kümmern um.' },
    { typ: 'mc', s: 'Ich kann mich nicht ___ seinen Namen erinnern.', o: ['an', 'auf', 'um'], a: 0, w: 'sich erinnern an.' },
    { typ: 'mc', s: 'Sie hat sich ___ die Verspätung entschuldigt.', o: ['für', 'um', 'gegen'], a: 0, w: 'sich entschuldigen für.' },
    { typ: 'mc', s: 'Die Bürger kämpfen ___ die Schließung des Krankenhauses.', o: ['gegen', 'über', 'um'], a: 0, w: 'kämpfen gegen.' },
    { typ: 'mc', s: 'Es handelt sich ___ einen Notfall.', o: ['um', 'über', 'für'], a: 0, w: 'es handelt sich um.' },
    { typ: 'mc', s: 'Ich warte auf ___ Anruf.', o: ['deinen', 'deinem', 'deiner'], a: 0, w: 'auf + A.' },
    { typ: 'mc', s: 'Er verzichtet ___ Zucker.', o: ['auf', 'an', 'über'], a: 0, w: 'verzichten auf.' },
    { typ: 'mc', s: 'Die Kinder sind neugierig ___ die Geschenke.', o: ['auf', 'um', 'für'], a: 0, w: 'neugierig auf.' },
    { typ: 'mc', s: 'Ich habe mich schnell ___ das Klima gewöhnt.', o: ['an', 'auf', 'in'], a: 0, w: 'sich gewöhnen an.' },
    { typ: 'mc', s: 'Wir haben lange ___ das Thema diskutiert.', o: ['über', 'um', 'an'], a: 0, w: 'diskutieren über.' },
    { typ: 'luecke', s: 'Sie bittet ihren Chef ___ einen freien Tag.', a: ['um'], w: 'bitten um.' },
    { typ: 'luecke', s: 'Ich bin sehr stolz ___ meine Tochter.', a: ['auf'], w: 'stolz auf.' },
    { typ: 'luecke', s: 'Er ärgert sich ___ den Stau.', a: ['über'], w: 'sich ärgern über.' },
    { typ: 'luecke', s: 'Sie interessiert sich ___ Kunst.', a: ['für'], w: 'sich interessieren für.' },
    { typ: 'luecke', s: 'Ich denke oft an ___ Großvater. (mein)', a: ['meinen'], w: 'an + A.' },
    { typ: 'luecke', s: 'Er ist allergisch ___ Katzen.', a: ['gegen'], w: 'allergisch gegen.' },
    { typ: 'luecke', s: 'Wir sind in ___ Gewitter geraten. (ein)', a: ['ein'], w: 'in + A, neutral.' },
    { typ: 'luecke', s: 'Sie bemüht sich ___ eine gute Note.', a: ['um'], w: 'sich bemühen um.' }
  ]
};
