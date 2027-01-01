/* Grammatiktrainer – Modul Komparation (B2–C1)
   Komparativ/Superlativ mit Umlaut und unregelmäßig; Komparativ vor dem Nomen (ein größeres Haus); Vergleich: so … wie, als, nicht so … wie; je … desto/umso; immer + Komparativ; Superlativ am -sten / der -ste; absoluter Komparativ (ein älterer Herr) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-komparation'] = {
  id: 'b2-komparation', titel: 'Komparation', ar: 'المقارنة والتفضيل', niveau: 'B2–C1',
  intro: 'للمقارنة نستخدم Komparativ (größer) وSuperlativ (am größten / der größte). في B2 نتعلّم أيضًا: الصفة المقارنة قبل الاسم (eine größere Wohnung)، je … desto (كلّما … كلّما)، immer + Komparativ (أكثر فأكثر)، والمعنى الخاصّ مثل ein älterer Herr (رجل كبير في السنّ، وليس «أكبر»).',
  tabVerben: ['📊', 'الصفات'],
  tabPraep: ['⚖️', 'المقارنة'],
  verbenTitel: 'Komparativ und Superlativ',
  verbenAr: 'صيغ المقارنة والتفضيل',
  verbenText: 'العمود الثالث: Komparativ – Superlativ.',
  verbenSuche: 'Adjektiv suchen … · ابحث عن صفة',
  praepTitel: 'Vergleichsstrukturen',
  praepAr: 'تراكيب المقارنة',
  praepSvg: 'komparativ',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى المقارنات. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Formen', ar: 'الأشكال', svg: 'komparativ',
      text: 'Komparativ: -er (schneller). Superlativ: am -sten (am schnellsten) أو der/die/das -ste. كثير من الصفات القصيرة تأخذ Umlaut: alt – älter – am ältesten. بعد -d, -t, -s, -ß, -z: -esten (am ältesten، am heißesten).',
      bsp: [['Berlin ist **größer** als Hamburg.', 'برلين أكبر من هامبورغ.'],
            ['Der Nil ist **der längste** Fluss Afrikas.', 'النيل أطول نهر في أفريقيا.'],
            ['Im August ist es **am heißesten**.', 'في أغسطس يكون الجوّ الأكثر حرارة.']] },
    { titel: 'Unregelmäßige Formen', ar: 'أشكال شاذّة', svg: '',
      text: 'gut – besser – am besten، viel – mehr – am meisten، gern – lieber – am liebsten، hoch – höher – am höchsten، nah – näher – am nächsten.',
      bsp: [['Ich trinke **lieber** Tee als Kaffee.', 'أفضّل الشاي على القهوة.'],
            ['Wer hat **am meisten** gearbeitet?', 'من عمل أكثر شيء؟'],
            ['Die **nächste** Haltestelle ist am Bahnhof.', 'المحطّة الأقرب عند محطّة القطار.']] },
    { titel: 'Vor dem Nomen', ar: 'قبل الاسم', svg: 'adj-na',
      text: 'قبل الاسم تأخذ صيغة المقارنة نهاية الصفة العادية: eine größere Wohnung، mit einem schnelleren Auto، die besten Ergebnisse.',
      bsp: [['Wir suchen eine **größere** Wohnung.', 'نبحث عن شقّة أكبر.'],
            ['Das ist **das schönste** Geschenk.', 'هذه أجمل هديّة.'],
            ['Er hat **bessere** Noten als ich.', 'عنده درجات أفضل منّي.']] },
    { titel: 'so … wie, als, je … desto', ar: 'so … wie وals وje … desto', svg: '',
      text: 'تساوٍ: so + صفة + wie. عدم تساوٍ: Komparativ + als. je + Komparativ (فعل في النهاية)، desto / umso + Komparativ (فعل بعده مباشرة). immer + Komparativ = أكثر فأكثر.',
      bsp: [['Mein Bruder ist **so** groß **wie** ich.', 'أخي طويل مثلي.'],
            ['**Je** mehr du übst, **desto** besser sprichst du.', 'كلّما تدرّبت أكثر، تكلّمت أفضل.'],
            ['Die Mieten werden **immer** teurer.', 'الإيجارات تصبح أغلى فأغلى.']] },
    { titel: 'Absoluter Komparativ', ar: 'Komparativ بمعنى خاصّ', svg: '',
      text: 'أحيانًا لا تعني صيغة المقارنة «أكثر من»، بل «إلى حدٍّ ما»: eine ältere Dame = سيّدة كبيرة في السنّ، eine längere Zeit = مدّة طويلة نسبيًّا، eine größere Stadt = مدينة كبيرة نوعًا ما.',
      bsp: [['Eine **ältere** Dame hat nach dem Weg gefragt.', 'سألت سيّدة كبيرة في السنّ عن الطريق.'],
            ['Ich war **längere** Zeit krank.', 'كنت مريضًا لمدّة طويلة نسبيًّا.']] }
  ],

  tabellen: [
    { titel: 'Unregelmäßig und mit Umlaut', ar: 'شاذّة ومع Umlaut',
      kopf: ['Positiv', 'Komparativ', 'Superlativ'],
      zeilen: [['gut', 'besser', 'am besten'], ['viel', 'mehr', 'am meisten'], ['gern', 'lieber', 'am liebsten'], ['hoch', 'höher', 'am höchsten'], ['nah', 'näher', 'am nächsten'], ['alt', 'älter', 'am ältesten'], ['jung', 'jünger', 'am jüngsten'], ['groß', 'größer', 'am größten'], ['teuer', 'teurer', 'am teuersten'], ['dunkel', 'dunkler', 'am dunkelsten']] },
    { titel: 'Vergleiche', ar: 'المقارنات',
      kopf: ['Struktur', 'Bedeutung', 'Beispiel'],
      zeilen: [['so … wie', 'مثل', 'Er ist so alt wie ich.'], ['nicht so … wie', 'ليس مثل', 'Bonn ist nicht so groß wie Köln.'], ['Komparativ + als', 'أكثر من', 'Sie ist älter als ich.'], ['je … desto / umso', 'كلّما … كلّما', 'Je früher, desto besser.'], ['immer + Komparativ', 'أكثر فأكثر', 'Es wird immer kälter.'], ['der / die / das -ste', 'الأكثر', 'das höchste Gebäude']] }
  ],

  // [Adjektiv, Arabisch, Komparativ – Superlativ, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['gut', 'جيّد', 'besser – am besten', 'Dein Deutsch wird immer **besser**.', 'ألمانيّتك تتحسّن باستمرار.'],
      ['viel', 'كثير', 'mehr – am meisten', 'Ich möchte **mehr** Zeit für meine Familie.', 'أريد وقتًا أكثر لعائلتي.'],
      ['gern', 'بكلّ سرور', 'lieber – am liebsten', '**Am liebsten** esse ich Koshari.', 'أكثر ما أحبّ أكله هو الكشري.'],
      ['alt', 'قديم / كبير', 'älter – am ältesten', 'Meine Schwester ist **älter** als ich.', 'أختي أكبر منّي.'],
      ['groß', 'كبير', 'größer – am größten', 'Kairo ist eine der **größten** Städte Afrikas.', 'القاهرة من أكبر مدن أفريقيا.'],
      ['teuer', 'غالٍ', 'teurer – am teuersten', 'Das Hotel ist **teurer** als das andere.', 'الفندق أغلى من الآخر.']
    ],
    b2: [
      ['hoch', 'عالٍ', 'höher – am höchsten', 'Die Mieten sind hier **höher** als auf dem Land.', 'الإيجارات هنا أعلى منها في الريف.'],
      ['nah', 'قريب', 'näher – am nächsten', 'Wo ist die **nächste** Apotheke?', 'أين أقرب صيدلية؟'],
      ['wichtig', 'مهمّ', 'wichtiger – am wichtigsten', 'Das **Wichtigste** ist die Gesundheit.', 'أهمّ شيء هو الصحّة.'],
      ['heiß', 'حارّ', 'heißer – am heißesten', 'Im Juli ist es in Assuan **am heißesten**.', 'في يوليو يكون الجوّ في أسوان الأشدّ حرارة.'],
      ['schnell', 'سريع', 'schneller – am schnellsten', '**Je** schneller du fährst, **desto** gefährlicher ist es.', 'كلّما أسرعت، كان ذلك أخطر.'],
      ['kalt', 'بارد', 'kälter – am kältesten', 'Es wird **immer kälter**.', 'الجوّ يصبح أبرد فأبرد.'],
      ['jung', 'صغير السنّ', 'jünger – am jüngsten', 'Sie ist die **jüngste** Ärztin im Team.', 'هي أصغر طبيبة في الفريق.'],
      ['lang', 'طويل', 'länger – am längsten', 'Ich habe **längere** Zeit in Berlin gelebt.', 'عشت في برلين مدّة طويلة نسبيًّا.']
    ]
  },

  // [Struktur, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['so … wie', 'مثل (تساوٍ)', 'so schnell wie du', 'سريع مثلك', '🟰', 'Positiv'],
    ['Komparativ + als', 'أكثر من', 'schneller als du', 'أسرع منك', '➕', 'nicht: wie'],
    ['je … desto / umso', 'كلّما … كلّما', 'Je mehr, desto besser.', 'كلّما زاد كان أفضل.', '🔁', 'je: Verb am Ende'],
    ['immer + Komparativ', 'أكثر فأكثر', 'immer besser', 'أفضل فأفضل', '📈', 'Entwicklung'],
    ['am -sten', 'الأكثر (ظرف / خبر)', 'Sie läuft am schnellsten.', 'هي تجري الأسرع.', '🏆', 'nach Verb'],
    ['der / die / das -ste', 'الأكثر (قبل اسم)', 'der schnellste Läufer', 'أسرع عدّاء', '🥇', 'mit Artikel']
  ],
  praepHinweis: 'خطأ شائع: größer wie. الصحيح: größer als. وso groß als ← so groß wie.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'als oder wie?', ar: 'als أم wie؟', niveau: 'B2', items: [
      { s: 'Mein Auto ist älter ___ deins.', o: ['als', 'wie', 'so'], a: 0, w: 'Komparativ + als.' },
      { s: 'Sie ist so groß ___ ihre Mutter.', o: ['wie', 'als', 'desto'], a: 0, w: 'so … wie.' },
      { s: 'Köln ist nicht so groß ___ Berlin.', o: ['wie', 'als', 'dann'], a: 0, w: 'nicht so … wie.' },
      { s: 'Heute ist es wärmer ___ gestern.', o: ['als', 'wie', 'denn'], a: 0, w: 'als.' },
      { s: 'Er spricht genauso gut Deutsch ___ ich.', o: ['wie', 'als', 'so'], a: 0, w: 'genauso … wie.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Komparativ oder Superlativ', ar: 'Komparativ أو Superlativ', niveau: 'B2', items: [
      { s: 'Tee trinke ich ___ als Kaffee. (gern)', a: ['lieber'], w: 'gern – lieber.' },
      { s: 'Das ist das ___ Restaurant der Stadt. (gut)', a: ['beste'], w: 'das beste.' },
      { s: 'Die Zugspitze ist der ___ Berg Deutschlands. (hoch)', a: ['höchste'], w: 'höchste.' },
      { s: 'Wer hat ___ Punkte? (viel, Komparativ)', a: ['mehr'], w: 'mehr.' },
      { s: 'Wir suchen eine ___ Wohnung. (groß, Komparativ)', a: ['größere'], w: 'eine größere.' },
      { s: 'Wo ist der ___ Bahnhof? (nah)', a: ['nächste'], w: 'nächste.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'je … desto', ar: 'je … desto', niveau: 'B2', items: [
      { s: 'Je mehr du lernst, ___ mehr weißt du.', o: ['desto', 'als', 'wie'], a: 0, w: 'je … desto.' },
      { s: 'Je später es wird, desto müder ___.', o: ['werde ich', 'ich werde', 'ich werden'], a: 0, w: 'desto + Komparativ + Verb.' },
      { s: 'Je ___ das Wetter ist, desto mehr Leute gehen schwimmen.', o: ['wärmer', 'warm', 'am wärmsten'], a: 0, w: 'je + Komparativ.' },
      { s: 'Je älter er wird, ___ ruhiger wird er.', o: ['umso', 'so', 'wie'], a: 0, w: 'umso = desto.' },
      { s: 'Die Preise werden ___ höher.', o: ['immer', 'je', 'desto'], a: 0, w: 'immer + Komparativ.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Je', 'mehr', 'du', 'übst,', 'desto', 'besser', 'sprichst', 'du'], p: '.', alt: [], ar: 'كلّما تدرّبت أكثر، تكلّمت أفضل.', g: 'je … desto.' },
      { w: ['Kairo', 'ist', 'größer', 'als', 'Alexandria'], p: '.', alt: [], ar: 'القاهرة أكبر من الإسكندرية.', g: 'als.' },
      { w: ['Es', 'wird', 'immer', 'kälter'], p: '.', alt: [], ar: 'الجوّ يصبح أبرد فأبرد.', g: 'immer + Komparativ.' },
      { w: ['Am', 'liebsten', 'trinke', 'ich', 'Tee'], p: '.', alt: [], ar: 'أكثر ما أحبّ شربه هو الشاي.', g: 'am liebsten.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Mein Bruder ist größer wie ich.', f: 4, k: 'als', w: 'Komparativ + als.' },
      { s: 'Das ist das gutste Restaurant.', f: 3, k: 'beste', w: 'gut – beste.' },
      { s: 'Ich trinke gerner Saft als Wasser.', f: 2, k: 'lieber', w: 'gern – lieber.' },
      { s: 'Je mehr du isst, desto dick wirst du.', f: 5, k: 'dicker', w: 'desto + Komparativ.' },
      { s: 'Sie ist so alt als ich.', f: 4, k: 'wie', w: 'so … wie.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Stadt oder Land?', ar: 'المدينة أم الريف؟', niveau: 'B2', stimme: 'm',
      saetze: [
        'Das Leben in der Stadt ist **teurer** als auf dem Land.',
        'Dafür sind die Wege **kürzer**, und es gibt **mehr** Arbeitsplätze.',
        'Auf dem Land ist die Luft **besser**, und es ist nicht **so** laut **wie** in der Stadt.',
        '**Je** älter ich werde, **desto lieber** möchte ich auf dem Land wohnen.',
        '**Am wichtigsten** ist für mich aber, dass meine Familie in der Nähe ist.'
      ],
      fragen: [
        { s: 'Wo ist das Leben teurer?', o: ['in der Stadt', 'auf dem Land', 'überall gleich'], a: 0, w: 'in der Stadt.' },
        { s: 'Was gibt es in der Stadt mehr?', o: ['Arbeitsplätze', 'Natur', 'Ruhe'], a: 0, w: 'mehr Arbeitsplätze.' },
        { s: 'Was ist auf dem Land besser?', o: ['die Luft', 'die Verkehrsverbindungen', 'die Geschäfte'], a: 0, w: 'die Luft.' },
        { s: 'Was ist für den Sprecher am wichtigsten?', o: ['die Nähe zur Familie', 'ein großes Haus', 'viel Geld'], a: 0, w: 'Familie in der Nähe.' }
      ] },
    { id: 'h2', titel: 'Das Wetter in Ägypten und Deutschland', ar: 'الطقس في مصر وألمانيا', niveau: 'B2', stimme: 'w',
      saetze: [
        'Im Sommer ist es in Ägypten viel **heißer** als in Deutschland.',
        'In Assuan ist es **am heißesten**, manchmal über 45 Grad.',
        'Der Winter in Deutschland ist **kälter** und **länger** als in Ägypten.',
        'Im November werden die Tage **immer kürzer**.',
        'Trotzdem finde ich den deutschen Frühling **am schönsten**.'
      ],
      fragen: [
        { s: 'Wo ist es im Sommer heißer?', o: ['in Ägypten', 'in Deutschland', 'gleich'], a: 0, w: 'in Ägypten.' },
        { s: 'Wo ist es am heißesten?', o: ['in Assuan', 'in Kairo', 'in Alexandria'], a: 0, w: 'in Assuan.' },
        { s: 'Was passiert im November?', o: ['Die Tage werden kürzer.', 'Es wird wärmer.', 'Es schneit immer.'], a: 0, w: 'immer kürzer.' },
        { s: 'Welche Jahreszeit findet die Frau am schönsten?', o: ['den deutschen Frühling', 'den Sommer in Ägypten', 'den Winter'], a: 0, w: 'Frühling.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ein Flugzeug ist schneller ___ ein Zug.', o: ['als', 'wie', 'so'], a: 0, w: 'als.' },
    { typ: 'mc', s: 'Ich bin genauso alt ___ du.', o: ['wie', 'als', 'desto'], a: 0, w: 'wie.' },
    { typ: 'mc', s: 'Das ist die ___ Idee!', o: ['beste', 'gutste', 'bessere als'], a: 0, w: 'beste.' },
    { typ: 'mc', s: 'Ich esse ___ Fisch als Fleisch.', o: ['lieber', 'gerner', 'mehr gern'], a: 0, w: 'lieber.' },
    { typ: 'mc', s: 'Wer hat ___ gewonnen?', o: ['am meisten', 'am mehrsten', 'am vielsten'], a: 0, w: 'am meisten.' },
    { typ: 'mc', s: 'Je mehr Sport man macht, ___ gesünder ist man.', o: ['desto', 'als', 'so'], a: 0, w: 'desto.' },
    { typ: 'mc', s: 'Wir brauchen ein ___ Auto.', o: ['größeres', 'größer', 'größte'], a: 0, w: 'Komparativ + Endung.' },
    { typ: 'mc', s: 'Die Tage werden ___ länger.', o: ['immer', 'je', 'am'], a: 0, w: 'immer.' },
    { typ: 'mc', s: 'Der Mount Everest ist der ___ Berg der Welt.', o: ['höchste', 'hochste', 'höhste'], a: 0, w: 'höchste.' },
    { typ: 'mc', s: '„Eine ältere Dame“ bedeutet:', o: ['eine Frau, die schon recht alt ist', 'die älteste Frau', 'eine junge Frau'], a: 0, w: 'absoluter Komparativ.' },
    { typ: 'mc', s: 'Im Januar ist es ___.', o: ['am kältesten', 'die kälteste', 'am kälter'], a: 0, w: 'am -sten.' },
    { typ: 'mc', s: 'Mein Deutsch ist nicht so gut ___ dein Deutsch.', o: ['wie', 'als', 'desto'], a: 0, w: 'nicht so … wie.' },
    { typ: 'luecke', s: 'Sie ist ___ als ihr Bruder. (jung)', a: ['jünger'], w: 'jünger.' },
    { typ: 'luecke', s: 'Das ist der ___ Weg. (kurz, Superlativ)', a: ['kürzeste'], w: 'kürzeste.' },
    { typ: 'luecke', s: 'Je früher wir losfahren, ___ besser.', a: ['desto', 'umso'], w: 'desto / umso.' },
    { typ: 'luecke', s: 'Er verdient ___ als ich. (viel)', a: ['mehr'], w: 'mehr.' },
    { typ: 'luecke', s: 'Die Preise werden immer ___. (hoch)', a: ['höher'], w: 'höher.' },
    { typ: 'luecke', s: 'Am ___ fahre ich mit dem Fahrrad. (gern)', a: ['liebsten'], w: 'am liebsten.' },
    { typ: 'luecke', s: 'Köln ist größer ___ Bonn.', a: ['als'], w: 'als.' },
    { typ: 'luecke', s: 'Wir suchen eine ___ Wohnung. (billig, Komparativ)', a: ['billigere'], w: 'billigere.' }
  ]
};
