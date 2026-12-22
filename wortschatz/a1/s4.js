/* Schreiben: Satzbau und Sätze – Netzwerk neu A1, Kapitel 4 (Guten Appetit!) */
window.WS_SATZ = window.WS_SATZ || {};
window.WS_SATZ['a1-4'] = {
  regeln: [
    {
      de: 'Positionen im Satz: Das Verb steht auf Position 2.',
      ar: 'الفعل في المكان الثاني دائمًا. والفاعل يأتي قبل الفعل أو بعده مباشرة.',
      punkte: ['إذا بدأت الجملة بكلمة مثل morgens أو mittags أو abends، يأتي الفعل بعدها مباشرة، ثم الفاعل.'],
      bsp: [
        { de: 'Lina isst morgens Müsli.', b: 'Lina:S|isst:V|morgens:Z|Müsli:A', ar: 'لينا تأكل الموسلي في الصباح.' },
        { de: 'Morgens isst Lina Müsli.', b: 'Morgens:Z|isst:V|Lina:S|Müsli:A', ar: 'في الصباح تأكل لينا الموسلي.' }
      ]
    },
    {
      de: 'Der Akkusativ: der → den, ein → einen, kein → keinen',
      ar: 'بعد أفعال مثل essen وtrinken وkaufen وbrauchen وnehmen وmöchten وmögen يأتي المفعول به في حالة Akkusativ. يتغيّر المذكّر فقط.',
      punkte: ['مذكّر: der Salat → den Salat، ein Salat → einen Salat، kein Salat → keinen Salat.', 'المحايد والمؤنث والجمع لا تتغيّر: das Brot، eine Gurke، die Tomaten.'],
      bsp: [
        { de: 'Ich nehme einen Salat.', b: 'Ich:S|nehme:V|einen Salat:A', ar: 'آخذ سلطة.' },
        { de: 'Wir brauchen keinen Käse.', b: 'Wir:S|brauchen:V|keinen Käse:A', ar: 'لا نحتاج إلى جبن.' },
        { de: 'Sie kauft eine Gurke.', b: 'Sie:S|kauft:V|eine Gurke:A', ar: 'هي تشتري خيارة.' }
      ]
    }
  ],
  saetze: [
    { de: 'Lina isst morgens Müsli.', b: 'Lina:S|isst:V|morgens:Z|Müsli:A', ar: 'لينا تأكل الموسلي في الصباح.', alt: ['Morgens isst Lina Müsli.'] },
    { de: 'Morgens trinke ich einen Kaffee.', b: 'Morgens:Z|trinke:V|ich:S|einen Kaffee:A', ar: 'في الصباح أشرب فنجان قهوة.', alt: ['Ich trinke morgens einen Kaffee.'], l: 'Morgens trinke ich {einen} Kaffee.', li: 'ein' },
    { de: 'Ich möchte einen Apfel.', b: 'Ich:S|möchte:V|einen Apfel:A', ar: 'أريد تفاحة.', l: 'Ich möchte {einen} Apfel.', li: 'ein' },
    { de: 'Wir brauchen noch Tomaten und Zwiebeln.', b: 'Wir:S|brauchen:V|noch:Z|Tomaten und Zwiebeln:A', ar: 'نحتاج أيضًا إلى طماطم وبصل.', alt: ['Wir brauchen noch Zwiebeln und Tomaten.'] },
    { de: 'Ich esse keinen Fisch.', b: 'Ich:S|esse:V|keinen Fisch:A', ar: 'أنا لا آكل السمك.', l: 'Ich esse {keinen} Fisch.', li: 'kein' },
    { de: 'Er trinkt keine Milch.', b: 'Er:S|trinkt:V|keine Milch:A', ar: 'هو لا يشرب الحليب.', l: 'Er trinkt {keine} Milch.', li: 'kein' },
    { de: 'Ich esse kein Fleisch.', b: 'Ich:S|esse:V|kein Fleisch:A', ar: 'أنا لا آكل اللحم.', l: 'Ich esse {kein} Fleisch.', li: 'kein' },
    { de: 'Nehmen Sie den Salat?', b: 'Nehmen:V|Sie:S|den Salat:A', ar: 'هل تأخذ (حضرتك) السلطة؟', l: 'Nehmen Sie {den} Salat?', li: 'der' },
    { de: 'Was kostet das Brot?', b: 'Was:W|kostet:V|das Brot:S', ar: 'بكم الخبز؟' },
    { de: 'Mittags isst sie gern Reis mit Hähnchen.', b: 'Mittags:Z|isst:V|sie:S|gern:Z|Reis mit Hähnchen:A', ar: 'في الظهر تحب أن تأكل الأرز بالدجاج.', alt: ['Sie isst mittags gern Reis mit Hähnchen.'], l: 'Mittags {isst} sie gern Reis mit Hähnchen.', li: 'essen' },
    { de: 'Magst du Schokolade?', b: 'Magst:V|du:S|Schokolade:A', ar: 'هل تحب الشوكولاتة؟', l: '{Magst} du Schokolade?', li: 'mögen' },
    { de: 'Ich kaufe ein Kilo Kartoffeln.', b: 'Ich:S|kaufe:V|ein Kilo Kartoffeln:A', ar: 'أشتري كيلو بطاطس.' },
    { de: 'Der Kuchen schmeckt sehr gut.', b: 'Der Kuchen:S|schmeckt:V|sehr gut:Z', ar: 'طعم الكعكة جيد جدًّا.' },
    { de: 'Abends essen wir oft Suppe.', b: 'Abends:Z|essen:V|wir:S|oft:Z|Suppe:A', ar: 'في المساء نأكل الحساء كثيرًا.', alt: ['Wir essen abends oft Suppe.'] }
  ]
};
