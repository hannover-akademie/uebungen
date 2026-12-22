/* Schreiben: Satzbau und Sätze – Netzwerk neu A1, Kapitel 10 (Studium und Beruf) */
window.WS_SATZ = window.WS_SATZ || {};
window.WS_SATZ['a1-10'] = {
  regeln: [
    {
      de: 'Das Perfekt: Satzklammer',
      ar: 'للحديث عن الماضي نضع haben أو sein في المكان الثاني، ونضع التصريف الثالث للفعل (Partizip II) في آخر الجملة.',
      punkte: ['الأفعال المنتظمة: ge…(e)t (machen → gemacht، arbeiten → gearbeitet). الأفعال غير المنتظمة: ge…en (fahren → gefahren، finden → gefunden).', 'الأفعال المنتهية بـ ‎-ieren‎ بدون ge: studieren → studiert، telefonieren → telefoniert.'],
      bsp: [
        { de: 'Daniel hat sechs Stunden gelernt.', b: 'Daniel:S|hat:V|sechs Stunden:Z|gelernt:E', ar: 'ذاكر دانيال ست ساعات.' },
        { de: 'Was hast du heute gemacht?', b: 'Was:W|hast:V|du:S|heute:Z|gemacht:E', ar: 'ماذا فعلت اليوم؟' }
      ]
    },
    {
      de: 'Perfekt mit sein',
      ar: 'مع أفعال الحركة من مكان إلى مكان (fahren، gehen، kommen) ومع bleiben نستخدم sein. ومع أغلب الأفعال الأخرى نستخدم haben.',
      punkte: ['Ich bin nach Berlin gefahren. – Wir sind zu Hause geblieben.', 'من sein وhaben نستخدم في الماضي غالبًا: ich war، ich hatte.'],
      bsp: [
        { de: 'Claudia ist zur Arbeit gefahren.', b: 'Claudia:S|ist:V|zur Arbeit:D|gefahren:E', ar: 'ذهبت كلاوديا إلى العمل.' },
        { de: 'Wir sind zu Hause geblieben.', b: 'Wir:S|sind:V|zu Hause:Z|geblieben:E', ar: 'بقينا في البيت.' }
      ]
    }
  ],
  saetze: [
    { de: 'Ich habe Informatik studiert.', b: 'Ich:S|habe:V|Informatik:A|studiert:E', ar: 'درستُ علوم الحاسوب.', l: 'Ich habe Informatik {studiert}.', li: 'studieren' },
    { de: 'Was hast du gestern gemacht?', b: 'Was:W|hast:V|du:S|gestern:Z|gemacht:E', ar: 'ماذا فعلت أمس؟', l: 'Was hast du gestern {gemacht}?', li: 'machen' },
    { de: 'Er hat acht Stunden gearbeitet.', b: 'Er:S|hat:V|acht Stunden:Z|gearbeitet:E', ar: 'عمل ثماني ساعات.', l: 'Er hat acht Stunden {gearbeitet}.', li: 'arbeiten' },
    { de: 'Wir sind nach Hamburg gefahren.', b: 'Wir:S|sind:V|nach Hamburg:Z|gefahren:E', ar: 'سافرنا إلى هامبورغ.', l: 'Wir {sind} nach Hamburg gefahren.', li: 'haben / sein' },
    { de: 'Sie ist zu Hause geblieben.', b: 'Sie:S|ist:V|zu Hause:Z|geblieben:E', ar: 'بقيت في البيت.', l: 'Sie {ist} zu Hause geblieben.', li: 'haben / sein' },
    { de: 'Ich habe mit dem Chef telefoniert.', b: 'Ich:S|habe:V|mit dem Chef:D|telefoniert:E', ar: 'تحدّثت بالهاتف مع المدير.' },
    { de: 'Gestern bin ich ins Büro gegangen.', b: 'Gestern:Z|bin:V|ich:S|ins Büro:Z|gegangen:E', ar: 'أمس ذهبت إلى المكتب.', alt: ['Ich bin gestern ins Büro gegangen.'] },
    { de: 'Hast du die Datei gefunden?', b: 'Hast:V|du:S|die Datei:A|gefunden:E', ar: 'هل وجدت الملف؟', l: 'Hast du die Datei {gefunden}?', li: 'finden' },
    { de: 'Er ist um sieben Uhr gekommen.', b: 'Er:S|ist:V|um sieben Uhr:Z|gekommen:E', ar: 'جاء في الساعة السابعة.' },
    { de: 'Das habe ich nicht verstanden.', b: 'Das:A|habe:V|ich:S|nicht:Z|verstanden:E', ar: 'لم أفهم ذلك.', alt: ['Ich habe das nicht verstanden.'] },
    { de: 'Die Arbeit macht mir viel Spaß.', b: 'Die Arbeit:S|macht:V|mir:D|viel Spaß:A', ar: 'العمل ممتع لي جدًّا.' },
    { de: 'Ich verdiene nicht so viel Geld.', b: 'Ich:S|verdiene:V|nicht so viel Geld:A', ar: 'لا أكسب مالًا كثيرًا.' },
    { de: 'Kann ich bitte mit Frau Schmidt sprechen?', b: 'Kann:V|ich:S|bitte:Z|mit Frau Schmidt:D|sprechen:E', ar: 'هل يمكنني أن أتحدّث مع السيدة شميت من فضلك؟' },
    { de: 'Können Sie das bitte wiederholen?', b: 'Können:V|Sie:S|das:A|bitte:Z|wiederholen:E', ar: 'هل يمكنك (حضرتك) أن تكرّر ذلك من فضلك؟' }
  ]
};
