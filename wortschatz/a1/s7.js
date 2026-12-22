/* Schreiben: Satzbau und Sätze – Netzwerk neu A1, Kapitel 7 (Arbeitsalltag) */
window.WS_SATZ = window.WS_SATZ || {};
window.WS_SATZ['a1-7'] = {
  regeln: [
    {
      de: 'Sätze verbinden: und, oder, aber',
      ar: 'und وoder وaber تربط بين جملتين، ولا تُحسب في ترتيب الجملة (Position 0): بعدها يأتي الفاعل ثم الفعل كالمعتاد.',
      punkte: ['قبل aber نضع فاصلة: Die Firma ist klein, aber sie hat viele Kunden.', 'إذا كان الفاعل نفسه بعد und يمكن حذفه: Ich bin in Köln und mache ein Praktikum.'],
      bsp: [
        { de: 'Ich bin in Köln und mache ein Praktikum.', b: 'Ich:S|bin:V|in Köln:Z|und:K|mache:V|ein Praktikum:A', ar: 'أنا في كولونيا وأقوم بتدريب عملي.' },
        { de: 'Die Firma ist klein, aber sie hat viele Kunden.', b: 'Die Firma:S|ist:V|klein,:N|aber:K|sie:S|hat:V|viele Kunden:A', ar: 'الشركة صغيرة، لكن عندها زبائن كثيرون.' }
      ]
    },
    {
      de: 'Dativ nach mit, zu, bei, aus, von',
      ar: 'بعد حروف الجر mit وzu وbei وaus وvon تأتي حالة Dativ: der/das → dem، die → der، الجمع → den.',
      punkte: ['اختصارات: zu + dem = zum، zu + der = zur، bei + dem = beim، von + dem = vom، in + dem = im.', 'mit einem Freund / mit einer Freundin – وفي الجمع يأخذ الاسم غالبًا ‎-n‎: mit den Kindern.'],
      bsp: [
        { de: 'Sie fährt mit dem Taxi zur Arbeit.', b: 'Sie:S|fährt:V|mit dem Taxi:D|zur Arbeit:D', ar: 'هي تذهب إلى العمل بالتاكسي.' },
        { de: 'Er ist beim Chef.', b: 'Er:S|ist:V|beim Chef:D', ar: 'هو عند المدير.' }
      ]
    }
  ],
  saetze: [
    { de: 'Ich fahre mit dem Bus zur Arbeit.', b: 'Ich:S|fahre:V|mit dem Bus:D|zur Arbeit:D', ar: 'أذهب إلى العمل بالحافلة.', l: 'Ich fahre mit {dem} Bus zur Arbeit.', li: 'der' },
    { de: 'Sie geht zur Bank.', b: 'Sie:S|geht:V|zur Bank:D', ar: 'هي تذهب إلى البنك.', l: 'Sie geht {zur} Bank.', li: 'zu + der' },
    { de: 'Er ist beim Chef.', b: 'Er:S|ist:V|beim Chef:D', ar: 'هو عند المدير.' },
    { de: 'Sie ist bei der Chefin.', b: 'Sie:S|ist:V|bei der Chefin:D', ar: 'هي عند المديرة.', l: 'Sie ist bei {der} Chefin.', li: 'die' },
    { de: 'Laura fährt mit einer Freundin nach Berlin.', b: 'Laura:S|fährt:V|mit einer Freundin:D|nach Berlin:Z', ar: 'لاورا تسافر مع صديقة إلى برلين.', l: 'Laura fährt mit {einer} Freundin nach Berlin.', li: 'eine' },
    { de: 'Ich komme aus dem Büro.', b: 'Ich:S|komme:V|aus dem Büro:D', ar: 'أنا قادم من المكتب.' },
    { de: 'Wir sprechen mit den Kollegen.', b: 'Wir:S|sprechen:V|mit den Kollegen:D', ar: 'نتحدّث مع الزملاء.' },
    { de: 'Zuerst lese ich meine E-Mails.', b: 'Zuerst:Z|lese:V|ich:S|meine E-Mails:A', ar: 'أولًا أقرأ رسائلي الإلكترونية.', alt: ['Ich lese zuerst meine E-Mails.'] },
    { de: 'Dann telefoniere ich mit einem Kunden.', b: 'Dann:Z|telefoniere:V|ich:S|mit einem Kunden:D', ar: 'ثم أتحدّث بالهاتف مع زبون.', alt: ['Ich telefoniere dann mit einem Kunden.'] },
    { de: 'Ich bin in Köln und mache ein Praktikum.', b: 'Ich:S|bin:V|in Köln:Z|und:K|mache:V|ein Praktikum:A', ar: 'أنا في كولونيا وأقوم بتدريب عملي.' },
    { de: 'Die Firma ist klein, aber sie hat viele Kunden.', b: 'Die Firma:S|ist:V|klein,:N|aber:K|sie:S|hat:V|viele Kunden:A', ar: 'الشركة صغيرة، لكن عندها زبائن كثيرون.' },
    { de: 'Trinkst du Tee oder Kaffee?', b: 'Trinkst:V|du:S|Tee oder Kaffee:A', ar: 'هل تشرب الشاي أم القهوة؟', alt: ['Trinkst du Kaffee oder Tee?'] },
    { de: 'Heute ist es wieder heiß.', b: 'Heute:Z|ist:V|es:S|wieder:Z|heiß:N', ar: 'الجو حارّ اليوم مرة أخرى.', alt: ['Es ist heute wieder heiß.'] },
    { de: 'Ich arbeite am Computer.', b: 'Ich:S|arbeite:V|am Computer:D', ar: 'أعمل على الكمبيوتر.' }
  ]
};
