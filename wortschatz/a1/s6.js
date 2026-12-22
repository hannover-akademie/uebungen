/* Schreiben: Satzbau und Sätze – Netzwerk neu A1, Kapitel 6 (Zeit mit Freunden) */
window.WS_SATZ = window.WS_SATZ || {};
window.WS_SATZ['a1-6'] = {
  regeln: [
    {
      de: 'Trennbare Verben: Satzklammer',
      ar: 'في الأفعال المنفصلة (anrufen، einladen، abholen، mitbringen، anfangen) يأتي الفعل في المكان الثاني، وتأتي البادئة (an، ein، ab، mit) في آخر الجملة.',
      punkte: ['einladen → Ich lade dich ein. – abholen → Holst du mich ab?', 'مع فعل مساعد يبقى الفعل كاملًا في آخر الجملة: Kannst du einen Salat mitbringen?'],
      bsp: [
        { de: 'Ich lade dich ein.', b: 'Ich:S|lade:V|dich:A|ein:E', ar: 'أدعوك.' },
        { de: 'Die Party fängt um acht Uhr an.', b: 'Die Party:S|fängt:V|um acht Uhr:Z|an:E', ar: 'تبدأ الحفلة في الساعة الثامنة.' },
        { de: 'Holst du mich ab?', b: 'Holst:V|du:S|mich:A|ab:E', ar: 'هل تأتي لتأخذني؟' }
      ]
    },
    {
      de: 'Personalpronomen im Akkusativ · Präteritum von haben und sein',
      ar: 'في حالة Akkusativ: ich → mich، du → dich، er → ihn، sie → sie، wir → uns، ihr → euch، Sie → Sie. وللحديث عن الماضي نقول: ich war، ich hatte.',
      punkte: ['بعد für تأتي حالة Akkusativ: Das Geschenk ist für dich / für ihn.', 'sein: ich war، du warst، er war، wir waren – haben: ich hatte، du hattest، er hatte، wir hatten.'],
      bsp: [
        { de: 'Das Geschenk ist für dich.', b: 'Das Geschenk:S|ist:V|für dich:Z', ar: 'الهدية لك.' },
        { de: 'Die Party war super.', b: 'Die Party:S|war:V|super:N', ar: 'كانت الحفلة رائعة.' },
        { de: 'Wir hatten viel Spaß.', b: 'Wir:S|hatten:V|viel Spaß:A', ar: 'استمتعنا كثيرًا.' }
      ]
    }
  ],
  saetze: [
    { de: 'Wir laden dich herzlich ein.', b: 'Wir:S|laden:V|dich:A|herzlich:Z|ein:E', ar: 'ندعوك بكل سرور.' },
    { de: 'Die Party fängt um acht Uhr an.', b: 'Die Party:S|fängt:V|um acht Uhr:Z|an:E', ar: 'تبدأ الحفلة في الساعة الثامنة.', l: 'Die Party fängt um acht Uhr {an}.', li: 'anfangen' },
    { de: 'Holst du mich am Bahnhof ab?', b: 'Holst:V|du:S|mich:A|am Bahnhof:Z|ab:E', ar: 'هل تأتي لتأخذني من محطة القطار؟', l: 'Holst du {mich} am Bahnhof ab?', li: 'ich' },
    { de: 'Kannst du einen Salat mitbringen?', b: 'Kannst:V|du:S|einen Salat:A|mitbringen:E', ar: 'هل تستطيع أن تُحضر معك سلطة؟' },
    { de: 'Kommst du mit?', b: 'Kommst:V|du:S|mit:E', ar: 'هل تأتي معنا؟' },
    { de: 'Ich rufe dich morgen an.', b: 'Ich:S|rufe:V|dich:A|morgen:Z|an:E', ar: 'سأتصل بك غدًا.', alt: ['Morgen rufe ich dich an.'], l: 'Ich rufe {dich} morgen an.', li: 'du' },
    { de: 'Das Geschenk ist für ihn.', b: 'Das Geschenk:S|ist:V|für ihn:Z', ar: 'الهدية له.', l: 'Das Geschenk ist für {ihn}.', li: 'er' },
    { de: 'Besuchst du uns am Wochenende?', b: 'Besuchst:V|du:S|uns:A|am Wochenende:Z', ar: 'هل تزورنا في عطلة نهاية الأسبوع؟', l: 'Besuchst du {uns} am Wochenende?', li: 'wir' },
    { de: 'Die Party war super.', b: 'Die Party:S|war:V|super:N', ar: 'كانت الحفلة رائعة.', l: 'Die Party {war} super.', li: 'sein' },
    { de: 'Wir hatten viel Spaß.', b: 'Wir:S|hatten:V|viel Spaß:A', ar: 'استمتعنا كثيرًا.', l: 'Wir {hatten} viel Spaß.', li: 'haben' },
    { de: 'Wo warst du gestern?', b: 'Wo:W|warst:V|du:S|gestern:Z', ar: 'أين كنت أمس؟', l: 'Wo {warst} du gestern?', li: 'sein' },
    { de: 'Das Essen war sehr lecker.', b: 'Das Essen:S|war:V|sehr lecker:N', ar: 'كان الطعام لذيذًا جدًّا.' },
    { de: 'Am Samstag mache ich eine Party.', b: 'Am Samstag:Z|mache:V|ich:S|eine Party:A', ar: 'يوم السبت أقيم حفلة.', alt: ['Ich mache am Samstag eine Party.'] },
    { de: 'Wir möchten zahlen.', b: 'Wir:S|möchten:V|zahlen:E', ar: 'نريد أن ندفع الحساب.' }
  ]
};
