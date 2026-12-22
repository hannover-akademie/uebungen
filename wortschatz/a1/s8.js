/* Schreiben: Satzbau und Sätze – Netzwerk neu A1, Kapitel 8 (Fit und gesund) */
window.WS_SATZ = window.WS_SATZ || {};
window.WS_SATZ['a1-8'] = {
  regeln: [
    {
      de: 'Modalverben: dürfen und sollen',
      ar: 'dürfen = مسموح، nicht dürfen = ممنوع، sollen = يجب (بحسب كلام شخص آخر، مثل الطبيب). الفعل المساعد في المكان الثاني، والفعل الأساسي في آخر الجملة.',
      punkte: ['dürfen: ich darf، du darfst، er darf – sollen: ich soll، du sollst، er soll.', 'Der Arzt sagt: „Trinken Sie viel!“ → Ich soll viel trinken.'],
      bsp: [
        { de: 'Sie dürfen mit Fieber nicht baden.', b: 'Sie:S|dürfen:V|mit Fieber:D|nicht:Z|baden:E', ar: 'لا يجوز لك (حضرتك) أن تستحمّ في حوض الاستحمام وأنت مصاب بالحمّى.' },
        { de: 'Ich soll viel Wasser trinken.', b: 'Ich:S|soll:V|viel Wasser:A|trinken:E', ar: 'عليّ أن أشرب ماءً كثيرًا.' }
      ]
    },
    {
      de: 'Der Imperativ mit du, ihr und Sie',
      ar: 'في جملة الأمر يأتي الفعل في المكان الأول. مع du نحذف الفاعل والنهاية ‎-st‎: Trink! ومع ihr: Trinkt! ومع Sie: Trinken Sie!',
      punkte: ['الأفعال المنفصلة: Steh auf! / Steht auf! / Stehen Sie auf!', 'sein: Sei ruhig! / Seid ruhig! / Seien Sie ruhig!'],
      bsp: [
        { de: 'Geh früh ins Bett!', b: 'Geh:V|früh:Z|ins Bett:Z', ar: 'نَمْ مبكرًا!' },
        { de: 'Nehmen Sie die Tabletten vor dem Essen.', b: 'Nehmen:V|Sie:S|die Tabletten:A|vor dem Essen:D', ar: 'تناوَلْ (حضرتك) الأقراص قبل الأكل.' }
      ]
    }
  ],
  saetze: [
    { de: 'Mein Kopf tut weh.', b: 'Mein Kopf:S|tut:V|weh:E', ar: 'رأسي يؤلمني.' },
    { de: 'Meine Augen tun weh.', b: 'Meine Augen:S|tun:V|weh:E', ar: 'عيناي تؤلمانني.', l: 'Meine Augen {tun} weh.', li: 'wehtun' },
    { de: 'Ich habe Fieber.', b: 'Ich:S|habe:V|Fieber:A', ar: 'عندي حمّى.' },
    { de: 'Sie müssen im Bett bleiben.', b: 'Sie:S|müssen:V|im Bett:D|bleiben:E', ar: 'يجب أن تبقى (حضرتك) في السرير.', l: 'Sie {müssen} im Bett bleiben.', li: 'müssen' },
    { de: 'Du darfst nicht zur Arbeit gehen.', b: 'Du:S|darfst:V|nicht:Z|zur Arbeit:D|gehen:E', ar: 'لا يجوز لك أن تذهب إلى العمل.', l: 'Du {darfst} nicht zur Arbeit gehen.', li: 'dürfen' },
    { de: 'Darf ich duschen?', b: 'Darf:V|ich:S|duschen:E', ar: 'هل يجوز لي أن أستحمّ؟' },
    { de: 'Ich soll viel Wasser trinken.', b: 'Ich:S|soll:V|viel Wasser:A|trinken:E', ar: 'عليّ أن أشرب ماءً كثيرًا.', l: 'Ich {soll} viel Wasser trinken.', li: 'sollen' },
    { de: 'Nehmen Sie die Tabletten vor dem Essen.', b: 'Nehmen:V|Sie:S|die Tabletten:A|vor dem Essen:D', ar: 'تناوَلْ (حضرتك) الأقراص قبل الأكل.' },
    { de: 'Geh früh ins Bett!', b: 'Geh:V|früh:Z|ins Bett:Z', ar: 'نَمْ مبكرًا!', l: '{Geh} früh ins Bett!', li: 'gehen – du' },
    { de: 'Trinkt viel Tee!', b: 'Trinkt:V|viel Tee:A', ar: 'اشربوا شايًا كثيرًا!', l: '{Trinkt} viel Tee!', li: 'trinken – ihr' },
    { de: 'Steh bitte auf!', b: 'Steh:V|bitte:Z|auf:E', ar: 'قُمْ من فضلك!', l: 'Steh bitte {auf}!', li: 'aufstehen' },
    { de: 'Mach mehr Sport!', b: 'Mach:V|mehr Sport:A', ar: 'مارِسْ الرياضة أكثر!' },
    { de: 'Was tut Ihnen weh?', b: 'Was:W|tut:V|Ihnen:D|weh:E', ar: 'ماذا يؤلمك (حضرتك)؟' },
    { de: 'Der Arzt schreibt mir ein Rezept.', b: 'Der Arzt:S|schreibt:V|mir:D|ein Rezept:A', ar: 'الطبيب يكتب لي وصفة طبية.' }
  ]
};
