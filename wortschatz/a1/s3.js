/* Schreiben: Satzbau und Sätze – Netzwerk neu A1, Kapitel 3 (In Hamburg) */
window.WS_SATZ = window.WS_SATZ || {};
window.WS_SATZ['a1-3'] = {
  regeln: [
    {
      de: 'Artikel: ein, ein, eine – der, das, die – kein, kein, keine',
      ar: 'نستخدم ein/eine لشيء جديد غير معروف، ونستخدم der/das/die لشيء معروف. وللنفي نستخدم kein/keine.',
      punkte: ['مذكّر: ein / der / kein – محايد: ein / das / kein – مؤنث: eine / die / keine.', 'الجمع: بدون أداة / die / keine: Das sind Schiffe. Das sind keine Autos.'],
      bsp: [
        { de: 'Das ist ein Hotel.', b: 'Das:S|ist:V|ein Hotel:N', ar: 'هذا فندق.' },
        { de: 'Das Hotel ist neu.', b: 'Das Hotel:S|ist:V|neu:N', ar: 'الفندق جديد.' },
        { de: 'Das ist keine Kirche.', b: 'Das:S|ist:V|keine Kirche:N', ar: 'هذه ليست كنيسة.' }
      ]
    },
    {
      de: 'Der Imperativ mit Sie: Das Verb steht auf Position 1.',
      ar: 'عندما نطلب شيئًا من شخص باحترام (Sie) نبدأ الجملة بالفعل، ثم نكتب Sie.',
      punkte: ['نستخدم هذا كثيرًا عند وصف الطريق: rechts = يمينًا، links = يسارًا، geradeaus = إلى الأمام مباشرة.'],
      bsp: [
        { de: 'Gehen Sie rechts.', b: 'Gehen:V|Sie:S|rechts:Z', ar: 'اذهب (حضرتك) يمينًا.' },
        { de: 'Fahren Sie mit der U-Bahn.', b: 'Fahren:V|Sie:S|mit der U-Bahn:Z', ar: 'اركب (حضرتك) المترو.' }
      ]
    }
  ],
  saetze: [
    { de: 'Das ist der Hafen von Hamburg.', b: 'Das:S|ist:V|der Hafen von Hamburg:N', ar: 'هذا هو ميناء هامبورغ.' },
    { de: 'Ist das ein Hotel?', b: 'Ist:V|das:S|ein Hotel:N', ar: 'هل هذا فندق؟', l: 'Ist das {ein} Hotel?', li: 'ein / eine' },
    { de: 'Das ist kein Bahnhof.', b: 'Das:S|ist:V|kein Bahnhof:N', ar: 'هذه ليست محطة قطار.', l: 'Das ist {kein} Bahnhof.', li: 'kein / keine' },
    { de: 'Das ist keine Kirche.', b: 'Das:S|ist:V|keine Kirche:N', ar: 'هذه ليست كنيسة.', l: 'Das ist {keine} Kirche.', li: 'kein / keine' },
    { de: 'Das ist eine Brücke.', b: 'Das:S|ist:V|eine Brücke:N', ar: 'هذا جسر.', l: 'Das ist {eine} Brücke.', li: 'ein / eine' },
    { de: 'Die Brücke ist sehr lang.', b: 'Die Brücke:S|ist:V|sehr lang:N', ar: 'الجسر طويل جدًّا.' },
    { de: 'Der Park ist sehr schön.', b: 'Der Park:S|ist:V|sehr schön:N', ar: 'الحديقة جميلة جدًّا.' },
    { de: 'Wo ist bitte der Bahnhof?', b: 'Wo:W|ist:V|bitte:Z|der Bahnhof:S', ar: 'أين محطة القطار من فضلك؟' },
    { de: 'Gehen Sie zuerst rechts und dann geradeaus.', b: 'Gehen:V|Sie:S|zuerst rechts und dann geradeaus:Z', ar: 'اذهب (حضرتك) أولًا يمينًا ثم إلى الأمام مباشرة.' },
    { de: 'Fahren Sie mit der U-Bahn.', b: 'Fahren:V|Sie:S|mit der U-Bahn:Z', ar: 'اركب (حضرتك) المترو.' },
    { de: 'Ich gehe zu Fuß.', b: 'Ich:S|gehe:V|zu Fuß:Z', ar: 'أنا أمشي على قدميّ.' },
    { de: 'Im Sommer gibt es viele Konzerte.', b: 'Im Sommer:Z|gibt:V|es:S|viele Konzerte:A', ar: 'في الصيف توجد حفلات موسيقية كثيرة.', alt: ['Es gibt im Sommer viele Konzerte.'] },
    { de: 'Findest du das Konzert gut?', b: 'Findest:V|du:S|das Konzert:A|gut:N', ar: 'هل يعجبك الحفل الموسيقي؟' },
    { de: 'Das Schiff ist sehr groß.', b: 'Das Schiff:S|ist:V|sehr groß:N', ar: 'السفينة كبيرة جدًّا.' }
  ]
};
