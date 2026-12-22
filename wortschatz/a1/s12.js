/* Schreiben: Satzbau und Sätze – Netzwerk neu A1, Kapitel 12 (Ab in den Urlaub!) */
window.WS_SATZ = window.WS_SATZ || {};
window.WS_SATZ['a1-12'] = {
  regeln: [
    {
      de: 'Sätze verbinden: denn',
      ar: 'denn = لأنّ. تربط بين جملتين، ولا تُحسب في ترتيب الجملة (Position 0): بعدها يأتي الفاعل ثم الفعل في المكان الثاني. وقبل denn نضع فاصلة.',
      punkte: ['Die Stadt ist toll, denn man kann viel machen.', 'وعند وصف ترتيب الأحداث: zuerst، dann، danach، später، zum Schluss – وبعدها يأتي الفعل مباشرة: Zuerst machen wir eine Stadttour.'],
      bsp: [
        { de: 'Die Stadt ist toll, denn man kann viel machen.', b: 'Die Stadt:S|ist:V|toll,:N|denn:K|man:S|kann:V|viel:A|machen:E', ar: 'المدينة رائعة، لأنّ المرء يستطيع أن يفعل الكثير.' },
        { de: 'Zuerst machen wir eine Stadttour.', b: 'Zuerst:Z|machen:V|wir:S|eine Stadttour:A', ar: 'أولًا نقوم بجولة في المدينة.' }
      ]
    },
    {
      de: 'Das Pronomen man · Zeitangaben mit Dativ',
      ar: 'man = المرء أو الناس عمومًا. الفعل بعدها مثل الفعل مع er وsie: man kann، man fährt، man steigt um.',
      punkte: ['حروف الجر للزمن مع Dativ: seit einem Jahr، vor der Reise، nach dem Urlaub، im August، am Montag، ab dem Moment.'],
      bsp: [
        { de: 'In Basel kann man sehr viel machen.', b: 'In Basel:Z|kann:V|man:S|sehr viel:A|machen:E', ar: 'في بازل يستطيع المرء أن يفعل الكثير جدًّا.' },
        { de: 'Nach dem Urlaub arbeite ich wieder.', b: 'Nach dem Urlaub:D|arbeite:V|ich:S|wieder:Z', ar: 'بعد الإجازة أعمل مرة أخرى.' }
      ]
    }
  ],
  saetze: [
    { de: 'Zum Bahnhof fährt man mit der U-Bahn.', b: 'Zum Bahnhof:D|fährt:V|man:S|mit der U-Bahn:D', ar: 'إلى محطة القطار يذهب المرء بالمترو.', alt: ['Man fährt mit der U-Bahn zum Bahnhof.'], l: 'Zum Bahnhof {fährt} man mit der U-Bahn.', li: 'fahren' },
    { de: 'Am Marktplatz steigt man um.', b: 'Am Marktplatz:O|steigt:V|man:S|um:E', ar: 'عند ساحة السوق يغيّر المرء الخط.', alt: ['Man steigt am Marktplatz um.'], l: 'Am Marktplatz steigt man {um}.', li: 'umsteigen' },
    { de: 'Hier kann man viel machen.', b: 'Hier:Z|kann:V|man:S|viel:A|machen:E', ar: 'هنا يستطيع المرء أن يفعل الكثير.', alt: ['Man kann hier viel machen.'] },
    { de: 'Die Stadt ist toll, denn es gibt viele Museen.', b: 'Die Stadt:S|ist:V|toll,:N|denn:K|es:S|gibt:V|viele Museen:A', ar: 'المدينة رائعة، لأنّ فيها متاحف كثيرة.' },
    { de: 'Ich bleibe zu Hause, denn ich bin krank.', b: 'Ich:S|bleibe:V|zu Hause,:Z|denn:K|ich:S|bin:V|krank:N', ar: 'أبقى في البيت لأنّني مريض.' },
    { de: 'Heute regnet es.', b: 'Heute:Z|regnet:V|es:S', ar: 'اليوم تمطر.', alt: ['Es regnet heute.'] },
    { de: 'Zuerst machen wir eine Stadttour.', b: 'Zuerst:Z|machen:V|wir:S|eine Stadttour:A', ar: 'أولًا نقوم بجولة في المدينة.', alt: ['Wir machen zuerst eine Stadttour.'] },
    { de: 'Danach trinken wir einen Kaffee.', b: 'Danach:Z|trinken:V|wir:S|einen Kaffee:A', ar: 'بعد ذلك نشرب فنجان قهوة.', alt: ['Wir trinken danach einen Kaffee.'] },
    { de: 'Heute haben wir das Museum besucht.', b: 'Heute:Z|haben:V|wir:S|das Museum:A|besucht:E', ar: 'اليوم زرنا المتحف.', alt: ['Wir haben heute das Museum besucht.'], l: 'Heute haben wir das Museum {besucht}.', li: 'besuchen' },
    { de: 'Ich lerne seit einem Jahr Deutsch.', b: 'Ich:S|lerne:V|seit einem Jahr:D|Deutsch:A', ar: 'أتعلّم الألمانية منذ سنة.', l: 'Ich lerne seit {einem} Jahr Deutsch.', li: 'ein' },
    { de: 'Nach dem Urlaub arbeite ich wieder.', b: 'Nach dem Urlaub:D|arbeite:V|ich:S|wieder:Z', ar: 'بعد الإجازة أعمل مرة أخرى.', alt: ['Ich arbeite nach dem Urlaub wieder.'], l: 'Nach {dem} Urlaub arbeite ich wieder.', li: 'der' },
    { de: 'Warum fährst du nach Hamburg?', b: 'Warum:W|fährst:V|du:S|nach Hamburg:Z', ar: 'لماذا تسافر إلى هامبورغ؟' },
    { de: 'Wen besuchst du im Sommer?', b: 'Wen:W|besuchst:V|du:S|im Sommer:D', ar: 'مَن تزور في الصيف؟' },
    { de: 'Im August fahren wir ans Meer.', b: 'Im August:D|fahren:V|wir:S|ans Meer:R', ar: 'في شهر أغسطس نسافر إلى البحر.', alt: ['Wir fahren im August ans Meer.'] }
  ]
};
