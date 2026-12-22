/* Schreiben: Satzbau und Sätze – Netzwerk neu A1, Kapitel 2 (Freunde, Kollegen und ich) */
window.WS_SATZ = window.WS_SATZ || {};
window.WS_SATZ['a1-2'] = {
  regeln: [
    {
      de: 'Die Ja/Nein-Frage: Das Verb steht auf Position 1.',
      ar: 'في السؤال الذي جوابه «نعم» أو «لا» يأتي الفعل أولًا، ثم الفاعل. وفي آخر السؤال علامة الاستفهام (?).',
      punkte: ['الجواب: Ja, gern. / Nein, nicht so gern.', 'أما في سؤال W فتأتي أداة الاستفهام أولًا: Was machst du gern?'],
      bsp: [
        { de: 'Hörst du gern Musik?', b: 'Hörst:V|du:S|gern:Z|Musik:A', ar: 'هل تحب سماع الموسيقى؟' },
        { de: 'Gehen wir ins Kino?', b: 'Gehen:V|wir:S|ins Kino:Z', ar: 'هل نذهب إلى السينما؟' }
      ]
    },
    {
      de: 'Position 2: Das Verb bleibt auf Position 2.',
      ar: 'في الجملة الخبرية يبقى الفعل في المكان الثاني. إذا بدأت الجملة بكلمة أخرى (مثل am Montag) يأتي الفاعل بعد الفعل مباشرة.',
      punkte: ['الفعل يتغيّر مع الفاعل: ich arbeite، du arbeitest، er arbeitet، wir arbeiten، ihr arbeitet، sie/Sie arbeiten.', 'بعض الأفعال يتغيّر فيها حرف العلة مع du وer/sie: lesen → du liest، sprechen → du sprichst، fahren → du fährst.'],
      bsp: [
        { de: 'Ich arbeite am Montag nicht.', b: 'Ich:S|arbeite:V|am Montag:Z|nicht:Z', ar: 'لا أعمل يوم الاثنين.' },
        { de: 'Am Montag arbeite ich nicht.', b: 'Am Montag:Z|arbeite:V|ich:S|nicht:Z', ar: 'يوم الاثنين لا أعمل.' }
      ]
    }
  ],
  saetze: [
    { de: 'Ich reise gern.', b: 'Ich:S|reise:V|gern:Z', ar: 'أحب السفر.' },
    { de: 'Was machst du gern?', b: 'Was:W|machst:V|du:S|gern:Z', ar: 'ماذا تحب أن تفعل؟', l: 'Was {machst} du gern?', li: 'machen' },
    { de: 'Hörst du gern Musik?', b: 'Hörst:V|du:S|gern:Z|Musik:A', ar: 'هل تحب سماع الموسيقى؟', alt: ['Hören Sie gern Musik?'] },
    { de: 'Gehen wir ins Kino?', b: 'Gehen:V|wir:S|ins Kino:Z', ar: 'هل نذهب إلى السينما؟' },
    { de: 'Liest du gern?', b: 'Liest:V|du:S|gern:Z', ar: 'هل تحب القراءة؟', alt: ['Lesen Sie gern?'], l: '{Liest} du gern?', li: 'lesen' },
    { de: 'Was sind Sie von Beruf?', b: 'Was:W|sind:V|Sie:S|von Beruf:Z', ar: 'ما مهنة حضرتك؟' },
    { de: 'Ich bin Ärztin.', b: 'Ich:S|bin:V|Ärztin:N', ar: 'أنا طبيبة.' },
    { de: 'Er arbeitet im Krankenhaus.', b: 'Er:S|arbeitet:V|im Krankenhaus:Z', ar: 'هو يعمل في المستشفى.', l: 'Er {arbeitet} im Krankenhaus.', li: 'arbeiten' },
    { de: 'Am Montag arbeite ich nicht.', b: 'Am Montag:Z|arbeite:V|ich:S|nicht:Z', ar: 'يوم الاثنين لا أعمل.', alt: ['Ich arbeite am Montag nicht.'] },
    { de: 'Wann hast du frei?', b: 'Wann:W|hast:V|du:S|frei:N', ar: 'متى تكون في إجازة؟', l: 'Wann {hast} du frei?', li: 'haben' },
    { de: 'Wir spielen am Wochenende Fußball.', b: 'Wir:S|spielen:V|am Wochenende:Z|Fußball:A', ar: 'نلعب كرة القدم في عطلة نهاية الأسبوع.', alt: ['Am Wochenende spielen wir Fußball.'] },
    { de: 'Wie alt bist du?', b: 'Wie alt:W|bist:V|du:S', ar: 'كم عمرك؟' },
    { de: 'Meine Freundin studiert in Berlin.', b: 'Meine Freundin:S|studiert:V|in Berlin:Z', ar: 'صديقتي تدرس في الجامعة في برلين.' },
    { de: 'Du sprichst gut Deutsch.', b: 'Du:S|sprichst:V|gut:Z|Deutsch:A', ar: 'أنت تتحدّث الألمانية جيدًا.', l: 'Du {sprichst} gut Deutsch.', li: 'sprechen' },
    { de: 'Er fährt Taxi.', b: 'Er:S|fährt:V|Taxi:A', ar: 'هو يعمل سائق تاكسي.', l: 'Er {fährt} Taxi.', li: 'fahren' }
  ]
};
