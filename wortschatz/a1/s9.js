/* Schreiben: Satzbau und Sätze – Netzwerk neu A1, Kapitel 9 (Meine Wohnung) */
window.WS_SATZ = window.WS_SATZ || {};
window.WS_SATZ['a1-9'] = {
  regeln: [
    {
      de: 'Wechselpräpositionen: Wo? + Dativ · Wohin? + Akkusativ',
      ar: 'حروف الجر in وan وauf وneben وhinter وvor وunter وüber وzwischen: إذا كان السؤال «Wo?» (أين؟ بلا حركة) تأتي حالة Dativ، وإذا كان السؤال «Wohin?» (إلى أين؟ مع حركة) تأتي حالة Akkusativ.',
      punkte: ['Wo steht der Schrank? – Im Flur. (in + dem = im) / In der Küche.', 'Wohin stellen wir den Stuhl? – In den Flur. / Ins Bad. (in + das = ins) / In die Küche.', 'الأفعال: stehen / liegen / hängen (wo?) – stellen / legen / hängen (wohin?).'],
      bsp: [
        { de: 'Der Schrank steht im Flur.', b: 'Der Schrank:S|steht:V|im Flur:O', ar: 'الخزانة موجودة في الممرّ.' },
        { de: 'Wir stellen den Tisch in die Küche.', b: 'Wir:S|stellen:V|den Tisch:A|in die Küche:R', ar: 'نضع الطاولة في المطبخ.' }
      ]
    },
    {
      de: 'sein + Adjektiv: sehr, zu, nicht',
      ar: 'نصف الشيء بالفعل sein وصفة. sehr = جدًّا، zu = أكثر من اللازم (معنى سلبي)، nicht = ليس.',
      punkte: ['Die Wohnung ist sehr hell. – Die Wohnung ist zu teuer. – Die Wohnung ist nicht groß.'],
      bsp: [
        { de: 'Die Wohnung ist sehr hell.', b: 'Die Wohnung:S|ist:V|sehr hell:N', ar: 'الشقة مضيئة جدًّا.' },
        { de: 'Die Wohnung ist zu teuer.', b: 'Die Wohnung:S|ist:V|zu teuer:N', ar: 'الشقة غالية أكثر من اللازم.' }
      ]
    }
  ],
  saetze: [
    { de: 'Der Schrank steht im Flur.', b: 'Der Schrank:S|steht:V|im Flur:O', ar: 'الخزانة موجودة في الممرّ.', l: 'Der Schrank steht {im} Flur.', li: 'in + dem / in + das' },
    { de: 'Wir stellen den Tisch in die Küche.', b: 'Wir:S|stellen:V|den Tisch:A|in die Küche:R', ar: 'نضع الطاولة في المطبخ.', l: 'Wir stellen den Tisch in {die} Küche.', li: 'die / der' },
    { de: 'Die Bücher sind im Regal.', b: 'Die Bücher:S|sind:V|im Regal:O', ar: 'الكتب على الرفّ.' },
    { de: 'Ich hänge das Bild an die Wand.', b: 'Ich:S|hänge:V|das Bild:A|an die Wand:R', ar: 'أعلّق الصورة على الحائط.', l: 'Ich hänge das Bild an {die} Wand.', li: 'die / der' },
    { de: 'Das Bild hängt an der Wand.', b: 'Das Bild:S|hängt:V|an der Wand:O', ar: 'الصورة معلّقة على الحائط.', l: 'Das Bild hängt an {der} Wand.', li: 'die / der' },
    { de: 'Die Lampe steht neben dem Sofa.', b: 'Die Lampe:S|steht:V|neben dem Sofa:O', ar: 'المصباح بجانب الأريكة.', l: 'Die Lampe steht neben {dem} Sofa.', li: 'das / dem' },
    { de: 'Die Katze liegt unter dem Bett.', b: 'Die Katze:S|liegt:V|unter dem Bett:O', ar: 'القطة تحت السرير.' },
    { de: 'Wohin stellen wir den Stuhl?', b: 'Wohin:W|stellen:V|wir:S|den Stuhl:A', ar: 'أين نضع الكرسي؟' },
    { de: 'Wo ist die Küche?', b: 'Wo:W|ist:V|die Küche:S', ar: 'أين المطبخ؟' },
    { de: 'Die Wohnung ist sehr hell.', b: 'Die Wohnung:S|ist:V|sehr hell:N', ar: 'الشقة مضيئة جدًّا.' },
    { de: 'Die Wohnung ist zu teuer.', b: 'Die Wohnung:S|ist:V|zu teuer:N', ar: 'الشقة غالية أكثر من اللازم.' },
    { de: 'Das Wohnzimmer ist nicht groß.', b: 'Das Wohnzimmer:S|ist:V|nicht groß:N', ar: 'غرفة المعيشة ليست كبيرة.' },
    { de: 'Ich finde die Lampe hässlich.', b: 'Ich:S|finde:V|die Lampe:A|hässlich:N', ar: 'أرى أن المصباح قبيح.' },
    { de: 'Leider kann ich nicht kommen.', b: 'Leider:Z|kann:V|ich:S|nicht:Z|kommen:E', ar: 'للأسف لا أستطيع أن آتي.', alt: ['Ich kann leider nicht kommen.'] },
    { de: 'Ich bringe einen Kuchen mit.', b: 'Ich:S|bringe:V|einen Kuchen:A|mit:E', ar: 'سأُحضر معي كعكة.' }
  ]
};
