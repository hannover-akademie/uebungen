/* Schreiben: Satzbau und Sätze – Netzwerk neu A1, Kapitel 11 (Die Jacke gefällt mir!) */
window.WS_SATZ = window.WS_SATZ || {};
window.WS_SATZ['a1-11'] = {
  regeln: [
    {
      de: 'Verben mit Dativ: gefallen, passen, stehen, helfen',
      ar: 'بعد هذه الأفعال يأتي الشخص في حالة Dativ: ich → mir، du → dir، er → ihm، sie → ihr، wir → uns، ihr → euch، sie → ihnen، Sie → Ihnen.',
      punkte: ['Der Pullover gefällt mir. – Die Schuhe passen ihm nicht. – Kann ich Ihnen helfen?', 'انتبه: الشيء الذي يعجبنا هو الفاعل، فإذا كان جمعًا يأتي الفعل جمعًا: Die Schuhe gefallen mir.'],
      bsp: [
        { de: 'Der Pullover gefällt mir sehr gut.', b: 'Der Pullover:S|gefällt:V|mir:D|sehr gut:Z', ar: 'تعجبني الكنزة جدًّا.' },
        { de: 'Kann ich Ihnen helfen?', b: 'Kann:V|ich:S|Ihnen:D|helfen:E', ar: 'هل يمكنني أن أساعدك (حضرتك)؟' }
      ]
    },
    {
      de: 'Welcher? – dieser · Partizip II mit Präfix',
      ar: 'welcher/welches/welche (أيّ؟) وdieser/dieses/diese (هذا/هذه) تتغيّر نهايتها مثل der/das/die: der → dieser، das → dieses، die → diese. وفي حالة Akkusativ المذكّر: welchen، diesen.',
      punkte: ['Welche Jacke meinst du? – Diese hier. / Ich nehme diesen Mantel.', 'Partizip II: الأفعال المنفصلة ‎-ge-‎ في الوسط: anziehen → angezogen، umtauschen → umgetauscht. والأفعال غير المنفصلة بدون ge: bezahlen → bezahlt، erzählen → erzählt.'],
      bsp: [
        { de: 'Welche Jacke meinst du?', b: 'Welche Jacke:W|meinst:V|du:S', ar: 'أيّ سترة تقصد؟' },
        { de: 'Ich nehme diesen Mantel.', b: 'Ich:S|nehme:V|diesen Mantel:A', ar: 'آخذ هذا المعطف.' }
      ]
    }
  ],
  saetze: [
    { de: 'Der Pullover gefällt mir sehr gut.', b: 'Der Pullover:S|gefällt:V|mir:D|sehr gut:Z', ar: 'تعجبني الكنزة جدًّا.', l: 'Der Pullover gefällt {mir} sehr gut.', li: 'ich' },
    { de: 'Die Schuhe passen mir nicht.', b: 'Die Schuhe:S|passen:V|mir:D|nicht:Z', ar: 'الحذاء ليس على مقاسي.', l: 'Die Schuhe {passen} mir nicht.', li: 'passen' },
    { de: 'Kann ich Ihnen helfen?', b: 'Kann:V|ich:S|Ihnen:D|helfen:E', ar: 'هل يمكنني أن أساعدك (حضرتك)؟', l: 'Kann ich {Ihnen} helfen?', li: 'Sie' },
    { de: 'Die Jacke steht dir gut.', b: 'Die Jacke:S|steht:V|dir:D|gut:Z', ar: 'السترة تليق بك.', l: 'Die Jacke steht {dir} gut.', li: 'du' },
    { de: 'Die Schuhe gefallen ihm.', b: 'Die Schuhe:S|gefallen:V|ihm:D', ar: 'الحذاء يعجبه.', l: 'Die Schuhe gefallen {ihm}.', li: 'er' },
    { de: 'Grün gefällt mir nicht.', b: 'Grün:S|gefällt:V|mir:D|nicht:Z', ar: 'اللون الأخضر لا يعجبني.' },
    { de: 'Wie gefällt Ihnen dieser Mantel?', b: 'Wie:W|gefällt:V|Ihnen:D|dieser Mantel:S', ar: 'ما رأيك (حضرتك) في هذا المعطف؟' },
    { de: 'Welche Größe brauchen Sie?', b: 'Welche Größe:W|brauchen:V|Sie:S', ar: 'ما المقاس الذي تحتاجه (حضرتك)؟' },
    { de: 'Ich nehme diesen Mantel.', b: 'Ich:S|nehme:V|diesen Mantel:A', ar: 'آخذ هذا المعطف.', l: 'Ich nehme {diesen} Mantel.', li: 'dieser' },
    { de: 'Diese Hose ist zu lang.', b: 'Diese Hose:S|ist:V|zu lang:N', ar: 'هذا البنطلون طويل أكثر من اللازم.', l: '{Diese} Hose ist zu lang.', li: 'dieser' },
    { de: 'Ich habe das Kleid umgetauscht.', b: 'Ich:S|habe:V|das Kleid:A|umgetauscht:E', ar: 'استبدلتُ الفستان.', l: 'Ich habe das Kleid {umgetauscht}.', li: 'umtauschen' },
    { de: 'Er hat die Jacke angezogen.', b: 'Er:S|hat:V|die Jacke:A|angezogen:E', ar: 'لبس السترة.' },
    { de: 'Wir haben an der Kasse bezahlt.', b: 'Wir:S|haben:V|an der Kasse:O|bezahlt:E', ar: 'دفعنا عند الخزينة.', l: 'Wir haben an der Kasse {bezahlt}.', li: 'bezahlen' },
    { de: 'Wo finde ich Hemden?', b: 'Wo:W|finde:V|ich:S|Hemden:A', ar: 'أين أجد قمصانًا؟' }
  ]
};
