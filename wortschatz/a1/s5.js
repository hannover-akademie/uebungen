/* Schreiben: Satzbau und Sätze – Netzwerk neu A1, Kapitel 5 (Alltag und Familie) */
window.WS_SATZ = window.WS_SATZ || {};
window.WS_SATZ['a1-5'] = {
  regeln: [
    {
      de: 'Modalverben: Satzklammer',
      ar: 'الفعل المساعد (müssen، können، wollen) يأتي في المكان الثاني، والفعل الأساسي في صيغة المصدر (Infinitiv) يأتي في آخر الجملة.',
      punkte: ['müssen: ich muss، du musst، er muss – können: ich kann، du kannst، er kann – wollen: ich will، du willst، er will.', 'في السؤال بنعم أو لا يأتي الفعل المساعد أولًا: Wollen wir zum Yoga gehen?'],
      bsp: [
        { de: 'Ich muss heute arbeiten.', b: 'Ich:S|muss:V|heute:Z|arbeiten:E', ar: 'يجب أن أعمل اليوم.' },
        { de: 'Wir können nicht ins Kino gehen.', b: 'Wir:S|können:V|nicht:Z|ins Kino:Z|gehen:E', ar: 'لا نستطيع أن نذهب إلى السينما.' },
        { de: 'Wollen wir zum Yoga gehen?', b: 'Wollen:V|wir:S|zum Yoga:Z|gehen:E', ar: 'هل نذهب إلى اليوغا؟' }
      ]
    },
    {
      de: 'Possessivartikel: mein, dein, sein, ihr …',
      ar: 'mein وdein وsein وihr تتغيّر مثل ein: مع المؤنث والجمع نضيف ‎-e‎، ومع المذكّر في حالة Akkusativ نضيف ‎-en‎.',
      punkte: ['ich → mein، du → dein، er → sein، sie → ihr، wir → unser، Sie → Ihr.', 'Das ist mein Vater. / Das ist meine Mutter. / Das sind meine Eltern. – Akkusativ: Ich besuche meinen Vater.'],
      bsp: [
        { de: 'Das ist meine Schwester.', b: 'Das:S|ist:V|meine Schwester:N', ar: 'هذه أختي.' },
        { de: 'Ich besuche meinen Bruder.', b: 'Ich:S|besuche:V|meinen Bruder:A', ar: 'أزور أخي.' }
      ]
    }
  ],
  saetze: [
    { de: 'Ich muss heute lange arbeiten.', b: 'Ich:S|muss:V|heute:Z|lange:Z|arbeiten:E', ar: 'يجب أن أعمل اليوم لوقت طويل.', alt: ['Heute muss ich lange arbeiten.'], l: 'Ich {muss} heute lange arbeiten.', li: 'müssen' },
    { de: 'Kannst du am Samstag kommen?', b: 'Kannst:V|du:S|am Samstag:Z|kommen:E', ar: 'هل تستطيع أن تأتي يوم السبت؟', l: '{Kannst} du am Samstag kommen?', li: 'können' },
    { de: 'Wir wollen am Wochenende Freunde besuchen.', b: 'Wir:S|wollen:V|am Wochenende:Z|Freunde:A|besuchen:E', ar: 'نريد أن نزور أصدقاء في عطلة نهاية الأسبوع.', alt: ['Am Wochenende wollen wir Freunde besuchen.'] },
    { de: 'Am Montag kann ich nicht kommen.', b: 'Am Montag:Z|kann:V|ich:S|nicht:Z|kommen:E', ar: 'يوم الاثنين لا أستطيع أن آتي.', alt: ['Ich kann am Montag nicht kommen.'] },
    { de: 'Mein Sohn will Fußball spielen.', b: 'Mein Sohn:S|will:V|Fußball:A|spielen:E', ar: 'ابني يريد أن يلعب كرة القدم.', l: 'Mein Sohn {will} Fußball spielen.', li: 'wollen' },
    { de: 'Wollen wir zusammen kochen?', b: 'Wollen:V|wir:S|zusammen:Z|kochen:E', ar: 'هل نطبخ معًا؟' },
    { de: 'Das ist meine Familie.', b: 'Das:S|ist:V|meine Familie:N', ar: 'هذه عائلتي.', l: 'Das ist {meine} Familie.', li: 'mein' },
    { de: 'Mein Bruder wohnt in Alexandria.', b: 'Mein Bruder:S|wohnt:V|in Alexandria:Z', ar: 'أخي يسكن في الإسكندرية.' },
    { de: 'Ich besuche meinen Vater am Sonntag.', b: 'Ich:S|besuche:V|meinen Vater:A|am Sonntag:Z', ar: 'أزور أبي يوم الأحد.', alt: ['Am Sonntag besuche ich meinen Vater.', 'Ich besuche am Sonntag meinen Vater.'], l: 'Ich besuche {meinen} Vater am Sonntag.', li: 'mein' },
    { de: 'Wie heißt deine Schwester?', b: 'Wie:W|heißt:V|deine Schwester:S', ar: 'ما اسم أختك؟', l: 'Wie heißt {deine} Schwester?', li: 'dein' },
    { de: 'Seine Frau arbeitet im Büro.', b: 'Seine Frau:S|arbeitet:V|im Büro:Z', ar: 'زوجته تعمل في المكتب.', l: '{Seine} Frau arbeitet im Büro.', li: 'sein' },
    { de: 'Wie spät ist es?', b: 'Wie spät:W|ist:V|es:S', ar: 'كم الساعة؟', alt: ['Wie viel Uhr ist es?'] },
    { de: 'Der Kurs beginnt um halb neun.', b: 'Der Kurs:S|beginnt:V|um halb neun:Z', ar: 'يبدأ الدرس في الساعة الثامنة والنصف.' },
    { de: 'Ich arbeite von Montag bis Freitag.', b: 'Ich:S|arbeite:V|von Montag bis Freitag:Z', ar: 'أعمل من الاثنين إلى الجمعة.' }
  ]
};
