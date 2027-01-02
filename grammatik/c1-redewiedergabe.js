/* Grammatiktrainer – Modul Wiedergabe von Aufforderungen, Gerüchten und Selbstaussagen (C1)
   Aufforderung in indirekter Rede: sollen (Konjunktiv I: solle) / mögen (höflich: möge); Gerücht: sollen + Infinitiv (I/II), angeblich, Berichten zufolge;
   Selbstaussage: wollen + Infinitiv (Zweifel des Sprechers); Konjunktiv I / II in der indirekten Rede; Verben des Sagens (behaupten, auffordern, bitten) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['c1-redewiedergabe'] = {
  id: 'c1-redewiedergabe', titel: 'Wiedergabe von Aufforderungen, Gerüchten und Selbstaussagen', ar: 'نقل الأوامر والشائعات وادّعاءات الشخص عن نفسه', niveau: 'C1',
  intro: 'عند نقل كلام الآخرين في الألمانية الرسمية لا نكتفي بـ Konjunktiv I. الأمر المنقول يُعبَّر عنه بـ sollen (أو mögen للطلب المهذّب): Er sagt, ich solle warten. الشائعة تُنقل بـ sollen + مصدر: Der Minister soll zurücktreten (= يُقال إنّه سيستقيل). وادّعاء الشخص عن نفسه يُنقل بـ wollen: Er will nichts gewusst haben (= يدّعي أنّه لم يكن يعرف). هذه الصيغ كثيرة في الصحف والأخبار.',
  tabVerben: ['🗣️', 'الأفعال'],
  tabPraep: ['📰', 'الصيغ'],
  verbenTitel: 'Verben und Ausdrücke der Redewiedergabe',
  verbenAr: 'أفعال وتعبيرات نقل الكلام',
  verbenText: 'العمود الثالث: الاستخدام.',
  verbenSuche: 'Verb suchen … · ابحث عن فعل',
  praepTitel: 'Aufforderung – Gerücht – Selbstaussage',
  praepAr: 'أمر – شائعة – ادّعاء',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه: هل الكلام أمر منقول أم شائعة أم ادّعاء؟ ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Aufforderungen wiedergeben', ar: 'نقل الأمر', svg: '',
      text: 'صيغة الأمر (Imperativ) لا توجد في الكلام المنقول. نستخدم sollen في Konjunktiv I (solle / sollen) للأمر، وmögen (möge) للطلب المهذّب جدًّا. إذا كان Konjunktiv I مثل المضارع نستخدم Konjunktiv II (sollten).',
      bsp: [['„Warten Sie hier!“ → Er sagte, ich **solle** hier **warten**.', 'قال إنّ عليّ أن أنتظر هنا.'],
            ['„Bitte rufen Sie zurück.“ → Sie bat, er **möge** zurückrufen.', 'طلبت منه أن يعاود الاتّصال.'],
            ['„Kommt pünktlich!“ → Der Lehrer sagte, wir **sollten** pünktlich kommen.', 'قال المعلّم إنّ علينا أن نأتي في الموعد.']] },
    { titel: 'Gerüchte: sollen', ar: 'الشائعات: sollen', svg: '',
      text: 'sollen + مصدر = يُقال إنّ … (الخبر غير مؤكّد ومصدره غير محدّد). عن الحاضر: مصدر عادي. عن الماضي: Infinitiv Perfekt (Partizip II + haben / sein).',
      bsp: [['Der Schauspieler **soll** sehr krank **sein**.', 'يُقال إنّ الممثّل مريض جدًّا.'],
            ['Die Firma **soll** Millionen **verloren haben**.', 'يُقال إنّ الشركة خسرت الملايين.']] },
    { titel: 'Selbstaussagen: wollen', ar: 'ادّعاء الشخص عن نفسه: wollen', svg: '',
      text: 'wollen + مصدر = الشخص نفسه يقول ذلك، لكنّ المتكلّم يشكّ. عن الماضي: wollen + Infinitiv Perfekt.',
      bsp: [['Er **will** den Täter **erkannt haben**.', 'يدّعي أنّه تعرّف على الجاني.'],
            ['Sie **will** nie in Berlin **gewesen sein**.', 'تدّعي أنّها لم تكن في برلين أبدًا.']] },
    { titel: 'Ausdrücke statt Modalverb', ar: 'تعبيرات بدل فعل الكيفية', svg: '',
      text: 'في الصحف: angeblich (يُزعم)، vermutlich (على الأرجح)، laut + Dativ / Genitiv (حسب)، + Dativ zufolge (وفقًا لـ، يأتي بعد الاسم)، nach Angaben + Genitiv (وفق بيانات).',
      bsp: [['**Angeblich** hat er das Geld gestohlen.', 'يُزعم أنّه سرق المال.'],
            ['**Laut** Polizei gab es zwei Verletzte.', 'حسب الشرطة، كان هناك جريحان.'],
            ['**Dem Bericht zufolge** steigen die Mieten weiter.', 'وفقًا للتقرير، الإيجارات مستمرّة في الارتفاع.']] },
    { titel: 'Verben des Sagens', ar: 'أفعال القول', svg: '',
      text: 'أفعال القول تُظهر موقف المتكلّم: behaupten (يزعم)، versichern (يؤكّد)، auffordern (يطالب)، bitten (يطلب)، warnen (يحذّر)، bestreiten (ينفي)، zugeben (يعترف). بعد auffordern / bitten / warnen يأتي غالبًا zu + مصدر.',
      bsp: [['Die Polizei **forderte** die Anwohner **auf**, die Fenster **zu schließen**.', 'طالبت الشرطة السكّان بإغلاق النوافذ.'],
            ['Er **bestreitet**, den Brief geschrieben **zu haben**.', 'ينفي أنّه كتب الرسالة.']] }
  ],

  tabellen: [
    { titel: 'Drei Arten der Wiedergabe', ar: 'ثلاثة أنواع لنقل الكلام',
      kopf: ['Art', 'Form', 'Beispiel'],
      zeilen: [['Aufforderung', 'sollen (Konj. I/II)', 'Sie sagt, ich solle mich beeilen.'], ['höfliche Bitte', 'mögen (Konj. I)', 'Er bittet, man möge ihn entschuldigen.'], ['Gerücht (jetzt)', 'sollen + Infinitiv', 'Er soll reich sein.'], ['Gerücht (früher)', 'sollen + Infinitiv Perfekt', 'Er soll reich gewesen sein.'], ['Selbstaussage (jetzt)', 'wollen + Infinitiv', 'Er will Arzt sein.'], ['Selbstaussage (früher)', 'wollen + Infinitiv Perfekt', 'Er will nichts gesehen haben.']] },
    { titel: 'Direkte → indirekte Aufforderung', ar: 'من الأمر المباشر إلى المنقول',
      kopf: ['direkt', 'indirekt'],
      zeilen: [['„Komm sofort!“', 'Er sagt, ich solle sofort kommen.'], ['„Bringen Sie den Pass mit!“', 'Man sagte ihr, sie solle den Pass mitbringen.'], ['„Seid leise!“', 'Der Vater sagt, wir sollten leise sein.'], ['„Bitte helfen Sie mir!“', 'Sie bat, man möge ihr helfen.'], ['„Rauchen Sie nicht!“', 'Der Arzt sagte, er solle nicht rauchen.']] }
  ],

  // [Verb, Arabisch, Gebrauch, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['sagen', 'يقول', 'neutral', 'Sie **sagt**, dass sie müde ist.', 'تقول إنّها متعبة.'],
      ['erzählen', 'يحكي', 'neutral', 'Er **erzählt**, dass er umgezogen ist.', 'يحكي أنّه انتقل إلى سكن آخر.'],
      ['fragen', 'يسأل', 'Frage: ob / W-Wort', 'Sie **fragt**, ob ich Zeit habe.', 'تسأل إن كان عندي وقت.'],
      ['bitten', 'يطلب', 'Bitte', 'Er **bittet** mich, ihm **zu helfen**.', 'يطلب منّي أن أساعده.'],
      ['meinen', 'يرى', 'Meinung', 'Sie **meint**, das sei zu teuer.', 'ترى أنّ هذا غالٍ جدًّا.'],
      ['sollen', 'يجب (بأمر غيره)', 'Aufforderung', 'Der Arzt sagt, ich **soll** mehr schlafen.', 'يقول الطبيب إنّ عليّ أن أنام أكثر.']
    ],
    b2: [
      ['behaupten', 'يزعم', 'Zweifel', 'Er **behauptet**, er sei unschuldig.', 'يزعم أنّه بريء.'],
      ['versichern', 'يؤكّد', 'Garantie', 'Sie **versicherte**, alles sei in Ordnung.', 'أكّدت أنّ كل شيء على ما يرام.'],
      ['auffordern', 'يطالب', 'Aufforderung + zu', 'Man **forderte** ihn **auf**, den Raum zu verlassen.', 'طالبوه بمغادرة الغرفة.'],
      ['bestreiten', 'ينفي', 'Verneinung', 'Der Minister **bestreitet** die Vorwürfe.', 'الوزير ينفي الاتّهامات.'],
      ['zugeben', 'يعترف', 'Geständnis', 'Sie **gab zu**, einen Fehler gemacht zu haben.', 'اعترفت بأنّها ارتكبت خطأً.'],
      ['sollen (Gerücht)', 'يُقال إنّ', 'fremde Aussage', 'Die Sängerin **soll** geheiratet haben.', 'يُقال إنّ المغنّية تزوّجت.'],
      ['wollen (Selbstaussage)', 'يدّعي', 'eigene Aussage', 'Er **will** den Unfall gesehen haben.', 'يدّعي أنّه رأى الحادث.'],
      ['mögen (möge)', 'ليت / أرجو أن', 'höfliche Bitte', 'Sie bat, man **möge** ihr Bescheid geben.', 'طلبت أن يُبلغوها.']
    ]
  },

  // [Form, Arabisch, Beispiel, Beispiel AR, Symbol, Art]
  praep: [
    ['solle / sollten', 'أن (أمر منقول)', 'Sie sagt, ich solle warten.', 'تقول إنّ عليّ أن أنتظر.', '👉', 'Aufforderung'],
    ['möge', 'أن (طلب مهذّب)', 'Er bat, man möge ihn anrufen.', 'طلب أن يتّصلوا به.', '🙏', 'höfliche Bitte'],
    ['soll + Infinitiv', 'يُقال إنّ', 'Er soll reich sein.', 'يُقال إنّه غنيّ.', '👂', 'Gerücht'],
    ['will + Infinitiv', 'يدّعي أنّ', 'Er will reich sein.', 'يدّعي أنّه غنيّ.', '🙋', 'Selbstaussage'],
    ['angeblich', 'يُزعم', 'Angeblich ist er reich.', 'يُزعم أنّه غنيّ.', '🤔', 'Zweifel'],
    ['laut / zufolge', 'حسب / وفقًا لـ', 'Laut Zeitung ist er reich.', 'حسب الجريدة هو غنيّ.', '📰', 'Quelle genannt']
  ],
  praepHinweis: 'لا تخلط: Er soll kommen له معنيان حسب السياق: (1) أمر: أحدهم طلب منه أن يأتي. (2) شائعة: يُقال إنّه سيأتي. في الأخبار عن الماضي يظهر المعنى الثاني بوضوح: Er soll gekommen sein.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Was bedeutet der Satz?', ar: 'ماذا تعني الجملة؟', niveau: 'C1', items: [
      { s: 'Der Politiker soll Geld angenommen haben.', o: ['Man sagt, dass er Geld angenommen hat.', 'Er sagt, dass er Geld angenommen hat.', 'Er muss Geld annehmen.'], a: 0, w: 'Gerücht.' },
      { s: 'Der Zeuge will den Täter gesehen haben.', o: ['Der Zeuge behauptet das selbst.', 'Man sagt das über den Zeugen.', 'Der Zeuge möchte den Täter sehen.'], a: 0, w: 'Selbstaussage.' },
      { s: 'Die Ärztin sagte, ich solle viel trinken.', o: ['Sie forderte mich auf, viel zu trinken.', 'Man sagt, dass ich viel trinke.', 'Ich behaupte, viel zu trinken.'], a: 0, w: 'Aufforderung.' },
      { s: 'Angeblich ist das Restaurant geschlossen.', o: ['Man sagt das, aber es ist nicht sicher.', 'Es ist sicher geschlossen.', 'Es ist geöffnet.'], a: 0, w: 'angeblich = nicht sicher.' },
      { s: 'Dem Bericht zufolge ist die Arbeitslosigkeit gesunken.', o: ['Der Bericht sagt das.', 'Der Sprecher glaubt das nicht.', 'Die Arbeitslosigkeit ist gestiegen.'], a: 0, w: 'zufolge = laut.' },
      { s: 'Er bat, man möge ihn nicht stören.', o: ['Er bat höflich darum, nicht gestört zu werden.', 'Er mag es, gestört zu werden.', 'Man sagt, er sei gestört.'], a: 0, w: 'möge: höfliche Bitte.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'Welche Form passt?', ar: 'أيّ صيغة مناسبة؟', niveau: 'C1', items: [
      { s: '„Schließen Sie die Tür!“ → Er sagte, ich ___ die Tür schließen.', o: ['solle', 'wolle', 'möge'], a: 0, w: 'Aufforderung.' },
      { s: '„Kommt bitte pünktlich!“ → Sie sagte, wir ___ pünktlich kommen.', o: ['sollten', 'sollen haben', 'wollten'], a: 0, w: 'Konjunktiv II statt „sollen“.' },
      { s: 'Man sagt, die Firma sei verkauft worden. → Die Firma ___ verkauft worden sein.', o: ['soll', 'will', 'muss'], a: 0, w: 'Gerücht.' },
      { s: 'Er sagt, er habe nichts gewusst. → Er ___ nichts gewusst haben.', o: ['will', 'soll', 'darf'], a: 0, w: 'Selbstaussage.' },
      { s: '___ Angaben der Polizei gab es keine Verletzten.', o: ['Nach', 'Zufolge', 'Angeblich'], a: 0, w: 'nach Angaben + Genitiv.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Ergänze sollen, wollen oder mögen', ar: 'أكمل بـ sollen أو wollen أو mögen', niveau: 'C1', items: [
      { s: 'Man erzählt, er sei Millionär. → Er ___ Millionär sein.', a: ['soll'], w: 'Gerücht.' },
      { s: 'Sie sagt, sie sei unschuldig. → Sie ___ unschuldig sein.', a: ['will'], w: 'Selbstaussage.' },
      { s: '„Warte auf mich!“ → Er sagt, ich ___ auf ihn warten.', a: ['solle'], w: 'Konjunktiv I: solle.' },
      { s: '„Bitte entschuldigen Sie die Verspätung.“ → Er bat, man ___ die Verspätung entschuldigen.', a: ['möge'], w: 'höfliche Bitte.' },
      { s: 'Man sagt, der Sänger habe geheiratet. → Der Sänger ___ geheiratet haben.', a: ['soll'], w: 'Gerücht.' },
      { s: 'Er behauptet, er sei zu Hause gewesen. → Er ___ zu Hause gewesen sein.', a: ['will'], w: 'Selbstaussage.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'C1', items: [
      { w: ['Der', 'Minister', 'soll', 'zurückgetreten', 'sein'], p: '.', alt: [], ar: 'يُقال إنّ الوزير استقال.', g: 'Gerücht über Vergangenheit.' },
      { w: ['Sie', 'will', 'nichts', 'gehört', 'haben'], p: '.', alt: [], ar: 'تدّعي أنّها لم تسمع شيئًا.', g: 'Selbstaussage.' },
      { w: ['Er', 'sagte,', 'ich', 'solle', 'mich', 'beeilen'], p: '.', alt: [], ar: 'قال إنّ عليّ أن أسرع.', g: 'Aufforderung.' },
      { w: ['Laut', 'Polizei', 'gab', 'es', 'keine', 'Verletzten'], p: '.', alt: [], ar: 'حسب الشرطة لم يكن هناك جرحى.', g: 'laut.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'أين الخطأ؟', niveau: 'C1', items: [
      { s: 'Er sagte, ich sollst sofort kommen.', f: 3, k: 'solle', w: 'Konjunktiv I: ich solle.' },
      { s: 'Der Täter soll durch das Fenster geflohen haben.', f: 7, k: 'sein.', w: 'fliehen → sein.' },
      { s: 'Sie will den Brief nie bekommen hat.', f: 6, k: 'haben.', w: 'Infinitiv Perfekt: bekommen haben.' },
      { s: 'Dem Bericht laut ist die Zahl gestiegen.', f: 2, k: 'zufolge', w: 'Dem Bericht zufolge / Laut dem Bericht.' },
      { s: 'Er bat, man mag ihn anrufen.', f: 3, k: 'möge', w: 'Konjunktiv I: möge.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Gerüchte im Büro', ar: 'شائعات في المكتب', niveau: 'C1', stimme: 'w',
      saetze: [
        'In der Firma erzählt man sich seit Tagen, dass der Chef bald in Rente geht.',
        'Sein Nachfolger soll schon feststehen, und er soll aus München kommen.',
        'Der Chef selbst will von diesen Plänen nichts wissen.',
        'Die Personalabteilung hat alle Mitarbeiter gebeten, keine Gerüchte zu verbreiten.',
        'Laut einer offiziellen Mitteilung wird es nächste Woche eine Versammlung geben.'
      ],
      fragen: [
        { s: 'Was erzählt man sich in der Firma?', o: ['Der Chef geht bald in Rente.', 'Die Firma zieht um.', 'Alle bekommen mehr Geld.'], a: 0, w: 'Rente.' },
        { s: 'Was weiß man über den Nachfolger?', o: ['Er soll aus München kommen.', 'Er ist sicher aus Berlin.', 'Es gibt keinen.'], a: 0, w: 'Gerücht.' },
        { s: 'Was sagt der Chef?', o: ['Er behauptet, nichts davon zu wissen.', 'Er bestätigt alles.', 'Er sagt nichts.'], a: 0, w: 'will nichts wissen.' },
        { s: 'Worum bat die Personalabteilung?', o: ['keine Gerüchte zu verbreiten', 'mehr zu arbeiten', 'Urlaub zu nehmen'], a: 0, w: 'Bitte.' }
      ] },
    { id: 'h2', titel: 'Nachricht: Einbruch in der Nacht', ar: 'خبر: سطو في الليل', niveau: 'C1', stimme: 'm',
      saetze: [
        'In der Nacht zum Dienstag sollen zwei Männer in ein Juweliergeschäft eingebrochen sein.',
        'Nach Angaben der Polizei wurde Schmuck im Wert von 50 000 Euro gestohlen.',
        'Ein Nachbar will gegen drei Uhr ein dunkles Auto gesehen haben.',
        'Die Polizei forderte Zeugen auf, sich zu melden.',
        'Der Besitzer bat darum, man möge ihm bei der Suche nach den Tätern helfen.'
      ],
      fragen: [
        { s: 'Was ist passiert?', o: ['Einbruch in ein Juweliergeschäft', 'ein Brand', 'ein Verkehrsunfall'], a: 0, w: 'Einbruch.' },
        { s: 'Woher stammt die Zahl 50 000 Euro?', o: ['von der Polizei', 'vom Nachbarn', 'von den Tätern'], a: 0, w: 'Nach Angaben der Polizei.' },
        { s: 'Was sagt der Nachbar?', o: ['Er will ein dunkles Auto gesehen haben.', 'Er hat die Täter erkannt.', 'Er hat nichts gehört.'], a: 0, w: 'Selbstaussage.' },
        { s: 'Wozu forderte die Polizei auf?', o: ['Zeugen sollen sich melden.', 'Man soll zu Hause bleiben.', 'Man soll Schmuck kaufen.'], a: 0, w: 'auffordern.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: '„Setzen Sie sich!“ → Er sagt, ich ___ mich setzen.', o: ['solle', 'wolle', 'sollte haben'], a: 0, w: 'solle.' },
    { typ: 'mc', s: '„Helft mir bitte!“ → Sie bat, wir ___ ihr helfen.', o: ['sollten', 'sollen', 'wollten'], a: 0, w: 'Konjunktiv II statt Konjunktiv I = Indikativ.' },
    { typ: 'mc', s: 'Gerücht: Der Star ___ krank sein.', o: ['soll', 'will', 'möge'], a: 0, w: 'soll.' },
    { typ: 'mc', s: 'Selbstaussage: Er ___ die Wahrheit gesagt haben.', o: ['will', 'soll', 'muss'], a: 0, w: 'will.' },
    { typ: 'mc', s: 'Gerücht über Vergangenheit: Sie soll nach Kanada ___.', o: ['ausgewandert sein', 'auswandern haben', 'ausgewandert haben'], a: 0, w: 'auswandern → sein.' },
    { typ: 'mc', s: '___ Angaben des Ministeriums sinken die Preise.', o: ['Nach', 'Laut von', 'Zufolge'], a: 0, w: 'nach Angaben.' },
    { typ: 'mc', s: 'Der Studie ___ schlafen Jugendliche zu wenig.', o: ['zufolge', 'laut', 'nach'], a: 0, w: 'Dativ + zufolge.' },
    { typ: 'mc', s: '„Er behauptet, nichts gesehen zu haben.“ =', o: ['Er will nichts gesehen haben.', 'Er soll nichts gesehen haben.', 'Er muss nichts sehen.'], a: 0, w: 'wollen.' },
    { typ: 'mc', s: 'Welches Verb zeigt Zweifel des Sprechers?', o: ['behaupten', 'versichern', 'bestätigen'], a: 0, w: 'behaupten.' },
    { typ: 'mc', s: 'Die Polizei forderte die Leute auf, das Haus ___.', o: ['zu verlassen', 'verlassen', 'verließen'], a: 0, w: 'auffordern + zu.' },
    { typ: 'mc', s: 'Er bestreitet, das Geld ___.', o: ['genommen zu haben', 'zu genommen haben', 'genommen hat'], a: 0, w: 'Infinitiv Perfekt mit zu.' },
    { typ: 'mc', s: 'Sehr höflich: Sie bat, man ___ ihr antworten.', o: ['möge', 'mag', 'mochte'], a: 0, w: 'möge.' },
    { typ: 'luecke', s: 'Er sagte, ich ___ mich ausruhen. (Aufforderung)', a: ['solle'], w: 'solle.' },
    { typ: 'luecke', s: 'Die Schauspielerin ___ geheiratet haben, sagt man.', a: ['soll'], w: 'soll.' },
    { typ: 'luecke', s: 'Der Angeklagte ___ zur Tatzeit im Kino gewesen sein, sagt er.', a: ['will'], w: 'will.' },
    { typ: 'luecke', s: '___ hat er im Lotto gewonnen. (Man sagt es, aber es ist nicht sicher.)', a: ['Angeblich'], w: 'Angeblich.' },
    { typ: 'luecke', s: '___ Wetterdienst wird es morgen regnen. (= nach Angaben des Wetterdienstes)', a: ['Laut'], w: 'Laut.' },
    { typ: 'luecke', s: 'Sie gab ___, den Fehler gemacht zu haben.', a: ['zu'], w: 'zugeben.' },
    { typ: 'luecke', s: 'Die Täter sollen ins Ausland geflohen ___.', a: ['sein'], w: 'sein.' },
    { typ: 'luecke', s: 'Er bat, man ___ ihn nicht vergessen. (höflich)', a: ['möge'], w: 'möge.' }
  ]
};
