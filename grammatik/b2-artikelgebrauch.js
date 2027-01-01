/* Grammatiktrainer – Modul Artikelgebrauch (B2)
   bestimmter Artikel (bekannt, einmalig, Länder mit Artikel, Straßen, Flüsse, Berge), unbestimmter Artikel (neu, unbekannt), Nullartikel (Berufe, Nationalität, Stoffe, Abstrakta, Plural unbestimmt, feste Wendungen) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-artikelgebrauch'] = {
  id: 'b2-artikelgebrauch', titel: 'Artikelgebrauch', ar: 'متى نستخدم أداة التعريف أو التنكير أو بدون أداة؟', niveau: 'B2',
  intro: 'في الألمانية ثلاث حالات: أداة التعريف der/die/das (شيء معروف)، أداة التنكير ein/eine (شيء جديد أو غير محدّد)، وبدون أداة (Nullartikel): مع المهن والجنسيات والمواد والمفاهيم المجرّدة. العرب يخطئون كثيرًا هنا، لأنّ القواعد تختلف عن العربية.',
  tabVerben: ['📌', 'أمثلة'],
  tabPraep: ['🅰️', 'القواعد'],
  verbenTitel: 'Typische Fälle',
  verbenAr: 'حالات شائعة',
  verbenText: 'العمود الثالث يبيّن القاعدة.',
  verbenSuche: 'Beispiel suchen … · ابحث عن مثال',
  praepTitel: 'Artikel – ja oder nein?',
  praepAr: 'أداة أم لا؟',
  praepSvg: 'artikel-wahl',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى استخدام الأدوات. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'Bestimmter Artikel', ar: 'أداة التعريف', svg: 'artikel-wahl',
      text: 'نستخدم der/die/das مع شيء معروف أو ذُكر من قبل، مع الأشياء الوحيدة (die Sonne، der Mond)، ومع الشوارع والأنهار والجبال والبحار (die Elbe، der Nil، die Zugspitze).',
      bsp: [['Ich habe ein Buch gekauft. **Das** Buch ist sehr spannend.', 'اشتريت كتابًا. الكتاب مشوّق جدًّا.'],
            ['**Der** Nil ist der längste Fluss Afrikas.', 'النيل أطول نهر في أفريقيا.'],
            ['Wir wohnen in **der** Goethestraße.', 'نسكن في شارع غوته.']] },
    { titel: 'Länder mit Artikel', ar: 'دول مع أداة', svg: '',
      text: 'أغلب الدول بدون أداة: Deutschland، Ägypten. لكن بعضها مع أداة: die Schweiz، die Türkei، der Irak، der Iran، der Sudan، der Libanon، die USA، die Niederlande. ومع الصفة دائمًا أداة: das schöne Ägypten.',
      bsp: [['Ich komme aus Ägypten und wohne in Deutschland.', 'أنا من مصر وأسكن في ألمانيا.'],
            ['Mein Bruder arbeitet in **der** Schweiz.', 'أخي يعمل في سويسرا.'],
            ['Sie fliegt in **den** Libanon.', 'هي تسافر إلى لبنان.']] },
    { titel: 'Unbestimmter Artikel', ar: 'أداة التنكير', svg: '',
      text: 'ein/eine: شيء جديد لم يُذكر، أو واحد من كثير، أو بعد es gibt وhaben وbrauchen. في الجمع لا توجد أداة تنكير.',
      bsp: [['Gibt es hier **eine** Apotheke?', 'هل توجد صيدلية هنا؟'],
            ['Ich brauche **einen** Termin beim Arzt.', 'أحتاج إلى موعد عند الطبيب.'],
            ['Wir haben Kinder. (Plural ohne Artikel)', 'عندنا أطفال.']] },
    { titel: 'Ohne Artikel', ar: 'بدون أداة', svg: '',
      text: 'بدون أداة: المهن والجنسيات والأديان بعد sein/werden (Er ist Arzt)، المواد والكمّيات غير المعدودة (Ich trinke Wasser)، المفاهيم المجرّدة العامّة (Liebe، Geduld)، الجمع غير المحدّد، وتعبيرات ثابتة (Angst haben، Rad fahren، Deutsch lernen).',
      bsp: [['Meine Schwester ist Ärztin.', 'أختي طبيبة.'],
            ['Für diese Arbeit braucht man Geduld.', 'هذا العمل يحتاج إلى صبر.'],
            ['Ich trinke morgens Tee mit Milch.', 'أشرب صباحًا شايًا بالحليب.']] },
    { titel: 'Beruf mit Adjektiv', ar: 'المهنة مع صفة', svg: '',
      text: 'إذا جاءت صفة قبل المهنة أو الجنسية، نحتاج أداة: Er ist ein guter Arzt. ومع شيء محدّد من مادّة: Das Wasser in dieser Flasche ist kalt.',
      bsp: [['Er ist **ein** sehr erfahrener Lehrer.', 'هو معلّم ذو خبرة كبيرة.'],
            ['**Das** Brot vom Bäcker nebenan ist sehr lecker.', 'الخبز من المخبز المجاور لذيذ جدًّا.']] }
  ],

  tabellen: [
    { titel: 'Artikel im Überblick', ar: 'الأدوات: نظرة عامّة',
      kopf: ['Fall', 'Artikel', 'Beispiel'],
      zeilen: [['bekannt / schon genannt', 'der, die, das', 'Der Film war gut.'], ['einmalig', 'der, die, das', 'die Sonne, der Mond'], ['Flüsse, Berge, Meere, Straßen', 'der, die, das', 'der Rhein, das Mittelmeer'], ['neu / unbestimmt', 'ein, eine', 'Ich habe eine Idee.'], ['Plural unbestimmt', '—', 'Ich habe Fragen.'], ['Beruf, Nationalität', '—', 'Er ist Ingenieur.'], ['Stoffe, Mengen', '—', 'Ich brauche Zucker.'], ['Abstrakta allgemein', '—', 'Zeit ist Geld.']] },
    { titel: 'Länder mit Artikel', ar: 'دول مع أداة',
      kopf: ['Artikel', 'Länder'],
      zeilen: [['der', 'der Irak, der Iran, der Jemen, der Libanon, der Sudan, der Kongo'], ['die', 'die Schweiz, die Türkei, die Slowakei, die Mongolei'], ['die (Plural)', 'die USA, die Niederlande, die Vereinigten Arabischen Emirate'], ['ohne', 'Ägypten, Deutschland, Marokko, Syrien, Jordanien, Tunesien']] }
  ],

  // [Ausdruck, Arabisch, Regel, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['Er ist Lehrer.', 'هو معلّم.', 'Beruf ← ohne Artikel', 'Mein Vater ist **Lehrer** in Assiut.', 'أبي معلّم في أسيوط.'],
      ['Ich bin Ägypter.', 'أنا مصري.', 'Nationalität ← ohne Artikel', 'Ich bin **Ägypter** und lebe in Köln.', 'أنا مصري وأعيش في كولونيا.'],
      ['Ich trinke Kaffee.', 'أشرب قهوة.', 'Stoff ← ohne Artikel', 'Morgens trinke ich **Kaffee**.', 'صباحًا أشرب القهوة.'],
      ['Es gibt eine Bank.', 'توجد بنك.', 'neu ← ein/eine', 'Hier gibt es **eine** Bank.', 'هنا يوجد بنك.'],
      ['Die Sonne scheint.', 'الشمس مشرقة.', 'einmalig ← der/die/das', '**Die** Sonne scheint heute.', 'الشمس مشرقة اليوم.'],
      ['in der Türkei', 'في تركيا', 'Land mit Artikel', 'Wir machen Urlaub in **der** Türkei.', 'نقضي الإجازة في تركيا.']
    ],
    b2: [
      ['Geduld haben', 'يتحلّى بالصبر', 'Abstraktum ← ohne Artikel', 'Man braucht viel **Geduld**, um eine Sprache zu lernen.', 'يحتاج المرء إلى صبر كبير لتعلّم لغة.'],
      ['ein guter Arzt', 'طبيب جيّد', 'Beruf + Adjektiv ← ein', 'Er ist **ein** guter Arzt.', 'هو طبيب جيّد.'],
      ['im Irak', 'في العراق', 'Land mit Artikel', 'Er hat lange **im** Irak gearbeitet.', 'عمل طويلًا في العراق.'],
      ['das heutige Kairo', 'القاهرة اليوم', 'Stadt + Adjektiv ← Artikel', '**Das** heutige Kairo ist sehr groß.', 'القاهرة اليوم كبيرة جدًّا.'],
      ['Angst haben', 'يخاف', 'feste Wendung', 'Viele haben **Angst** vor Prüfungen.', 'كثيرون يخافون من الامتحانات.'],
      ['die Liebe zur Musik', 'حبّ الموسيقى', 'bestimmt ← Artikel', '**Die** Liebe zur Musik hat sie von ihrem Vater.', 'ورثت حبّ الموسيقى عن أبيها.'],
      ['Zeit ist Geld.', 'الوقت من ذهب.', 'Sprichwort ← ohne Artikel', 'Beeil dich! **Zeit** ist **Geld**.', 'أسرع! الوقت من ذهب.'],
      ['das Mittelmeer', 'البحر المتوسّط', 'Meer ← Artikel', 'Alexandria liegt am **Mittelmeer**.', 'الإسكندرية تقع على البحر المتوسّط.']
    ]
  },

  // [Regel, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['bekannt', 'der / die / das', 'Der Chef ist heute nicht da.', 'المدير ليس هنا اليوم.', '✅', 'schon genannt oder klar'],
    ['neu', 'ein / eine', 'Ich habe eine Frage.', 'عندي سؤال.', '🆕', 'zum ersten Mal'],
    ['Plural unbestimmt', 'بدون أداة', 'Ich habe Fragen.', 'عندي أسئلة.', '➕', 'kein Plural von ein'],
    ['Beruf / Nationalität', 'بدون أداة', 'Sie ist Krankenschwester.', 'هي ممرّضة.', '👩‍⚕️', 'mit Adjektiv: eine gute …'],
    ['Stoff / Menge', 'بدون أداة', 'Ich kaufe Reis und Öl.', 'أشتري أرزًّا وزيتًا.', '🍚', 'unzählbar'],
    ['Flüsse, Meere, Berge', 'مع أداة', 'der Nil, das Rote Meer', 'النيل، البحر الأحمر', '🌊', 'immer mit Artikel']
  ],
  praepHinweis: 'خطأ شائع عند العرب: Ich bin ein Student. الأفضل: Ich bin Student. ومع صفة: Ich bin ein fleißiger Student.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welcher Artikel passt?', ar: 'أيّ أداة تناسب؟', niveau: 'B2', items: [
      { s: 'Mein Bruder ist ___ Ingenieur.', o: ['—', 'ein', 'der'], a: 0, w: 'Beruf ← ohne Artikel.' },
      { s: 'Sie ist ___ sehr gute Ärztin.', o: ['eine', '—', 'die'], a: 0, w: 'mit Adjektiv ← eine.' },
      { s: 'Ich wohne in ___ Schweiz.', o: ['der', '—', 'die'], a: 0, w: 'in der Schweiz (Dativ).' },
      { s: 'Wir fliegen nach ___ Ägypten.', o: ['—', 'dem', 'das'], a: 0, w: 'Ägypten ohne Artikel.' },
      { s: '___ Nil fließt durch Kairo.', o: ['Der', 'Ein', '—'], a: 0, w: 'Fluss ← Artikel.' },
      { s: 'Ich trinke gern ___ Tee.', o: ['—', 'ein', 'den'], a: 0, w: 'Stoff ← ohne Artikel.' }
    ] },
    { id: 'u2', typ: 'mc', titel: 'bestimmt oder unbestimmt?', ar: 'معرفة أم نكرة؟', niveau: 'B2', items: [
      { s: 'Gestern habe ich ___ interessanten Film gesehen.', o: ['einen', 'den', '—'], a: 0, w: 'neu ← einen.' },
      { s: '___ Film war drei Stunden lang.', o: ['Der', 'Ein', '—'], a: 0, w: 'schon genannt ← der.' },
      { s: 'Gibt es hier in der Nähe ___ Supermarkt?', o: ['einen', 'den', '—'], a: 0, w: 'es gibt ← einen.' },
      { s: '___ Mond ist heute sehr hell.', o: ['Der', 'Ein', '—'], a: 0, w: 'einmalig ← der.' },
      { s: 'Ich habe ___ Fragen zur Rechnung.', o: ['—', 'eine', 'die'], a: 0, w: 'Plural unbestimmt ← ohne Artikel.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Länder mit Präposition', ar: 'دول مع حروف جرّ', niveau: 'B2', items: [
      { s: 'Er arbeitet in ___ Türkei.', a: ['der'], w: 'die Türkei → in der.' },
      { s: 'Sie kommt aus ___ Irak.', a: ['dem'], w: 'der Irak → aus dem.' },
      { s: 'Wir fahren in ___ Schweiz.', a: ['die'], w: 'Richtung ← in die.' },
      { s: 'Mein Onkel lebt in ___ USA.', a: ['den'], w: 'Plural Dativ ← in den.' },
      { s: 'Ich fliege in ___ Libanon.', a: ['den'], w: 'Richtung ← in den.' },
      { s: 'Sie kommt aus ___ Sudan.', a: ['dem'], w: 'der Sudan → aus dem.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Meine', 'Mutter', 'ist', 'Lehrerin'], p: '.', alt: [], ar: 'أمّي معلّمة.', g: 'Beruf ohne Artikel.' },
      { w: ['Er', 'ist', 'ein', 'sehr', 'guter', 'Koch'], p: '.', alt: [], ar: 'هو طبّاخ جيّد جدًّا.', g: 'mit Adjektiv: ein.' },
      { w: ['Für', 'diese', 'Arbeit', 'braucht', 'man', 'Geduld'], p: '.', alt: [], ar: 'هذا العمل يحتاج إلى صبر.', g: 'Abstraktum ohne Artikel.' },
      { w: ['Alexandria', 'liegt', 'am', 'Mittelmeer'], p: '.', alt: [], ar: 'الإسكندرية تقع على البحر المتوسّط.', g: 'Meer mit Artikel.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Ich bin ein Student an der Universität Kairo.', f: 2, k: '—', w: 'Beruf ohne Artikel: Ich bin Student.' },
      { s: 'Er wohnt jetzt in Schweiz.', f: 4, k: 'der Schweiz.', w: 'die Schweiz ← in der Schweiz.' },
      { s: 'Wir haben eine Kinder.', f: 2, k: '—', w: 'Plural ← ohne Artikel.' },
      { s: 'Wir kommen aus dem Ägypten.', f: 3, k: '—', w: 'Ägypten ohne Artikel: aus Ägypten.' },
      { s: 'Nil ist der längste Fluss der Welt.', f: 0, k: 'Der Nil', w: 'Fluss ← mit Artikel.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Meine Familie', ar: 'عائلتي', niveau: 'B2', stimme: 'w',
      saetze: [
        'Ich heiße Nour und komme aus Ägypten.',
        'Mein Vater ist Ingenieur und arbeitet seit zehn Jahren in **den** Vereinigten Arabischen Emiraten.',
        'Meine Mutter ist **eine** sehr gute Köchin, sie kocht jeden Tag Reis und Gemüse.',
        'Mein älterer Bruder studiert in **der** Schweiz Medizin.',
        'Ich lebe in Hamburg und mache **eine** Ausbildung als Krankenpflegerin.'
      ],
      fragen: [
        { s: 'Woher kommt Nour?', o: ['aus Ägypten', 'aus der Schweiz', 'aus dem Irak'], a: 0, w: 'aus Ägypten.' },
        { s: 'Wo arbeitet der Vater?', o: ['in den Emiraten', 'in Hamburg', 'in der Schweiz'], a: 0, w: 'in den Vereinigten Arabischen Emiraten.' },
        { s: 'Was studiert der Bruder?', o: ['Medizin', 'Technik', 'Jura'], a: 0, w: 'Medizin.' },
        { s: 'Was macht Nour?', o: ['eine Ausbildung', 'ein Studium', 'ein Praktikum'], a: 0, w: 'eine Ausbildung als Krankenpflegerin.' }
      ] },
    { id: 'h2', titel: 'Eine Reise', ar: 'رحلة', niveau: 'B2', stimme: 'm',
      saetze: [
        'Letzten Sommer sind wir in **die** Türkei gefahren.',
        'Wir hatten **ein** kleines Hotel direkt am Meer.',
        '**Das** Hotel war sauber, und **das** Personal war sehr freundlich.',
        'Jeden Morgen gab es frisches Brot, Käse und Oliven.',
        'Nächstes Jahr wollen wir nach Marokko oder in **den** Libanon reisen.'
      ],
      fragen: [
        { s: 'Wohin ist die Familie gefahren?', o: ['in die Türkei', 'nach Marokko', 'in den Libanon'], a: 0, w: 'in die Türkei.' },
        { s: 'Wo lag das Hotel?', o: ['am Meer', 'in den Bergen', 'in der Stadt'], a: 0, w: 'direkt am Meer.' },
        { s: 'Wie war das Personal?', o: ['sehr freundlich', 'unfreundlich', 'langsam'], a: 0, w: 'sehr freundlich.' },
        { s: 'Wohin wollen sie nächstes Jahr?', o: ['nach Marokko oder in den Libanon', 'in die Schweiz', 'in die USA'], a: 0, w: 'Marokko oder Libanon.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Sie ist ___ Krankenschwester.', o: ['—', 'eine', 'die'], a: 0, w: 'Beruf.' },
    { typ: 'mc', s: 'Er ist ___ netter Kollege.', o: ['ein', '—', 'der'], a: 0, w: 'mit Adjektiv.' },
    { typ: 'mc', s: 'Ich brauche ___ Zucker für den Kuchen.', o: ['—', 'einen', 'den'], a: 0, w: 'Stoff.' },
    { typ: 'mc', s: 'Wir wohnen in ___ Türkei.', o: ['der', 'die', '—'], a: 0, w: 'in der Türkei.' },
    { typ: 'mc', s: 'Ich fahre nach ___ Marokko.', o: ['—', 'dem', 'das'], a: 0, w: 'ohne Artikel.' },
    { typ: 'mc', s: '___ Rhein ist ein großer Fluss.', o: ['Der', '—', 'Ein'], a: 0, w: 'Fluss.' },
    { typ: 'mc', s: 'Hast du ___ Idee?', o: ['eine', 'die', '—'], a: 0, w: 'neu.' },
    { typ: 'mc', s: 'Ich habe ___ Probleme mit dem Computer.', o: ['—', 'ein', 'eine'], a: 0, w: 'Plural unbestimmt.' },
    { typ: 'mc', s: '___ Sonne geht im Osten auf.', o: ['Die', 'Eine', '—'], a: 0, w: 'einmalig.' },
    { typ: 'mc', s: 'Er kommt aus ___ Iran.', o: ['dem', '—', 'der'], a: 0, w: 'der Iran → aus dem.' },
    { typ: 'mc', s: 'Für die Prüfung braucht man ___ Mut.', o: ['—', 'einen', 'den'], a: 0, w: 'Abstraktum.' },
    { typ: 'mc', s: 'Mein Cousin lebt in ___ USA.', o: ['den', 'der', '—'], a: 0, w: 'Plural Dativ.' },
    { typ: 'luecke', s: 'Er wohnt in ___ Niederlanden.', a: ['den'], w: 'die Niederlande (Plural) → in den.' },
    { typ: 'luecke', s: 'Sie arbeitet in ___ Schweiz.', a: ['der'], w: 'in der Schweiz.' },
    { typ: 'luecke', s: 'Gestern habe ich ___ alte Freundin getroffen.', a: ['eine'], w: 'neu.' },
    { typ: 'luecke', s: '___ Freundin hat mir viel erzählt. (schon genannt)', a: ['Die', 'die'], w: 'bekannt.' },
    { typ: 'luecke', s: 'Kairo liegt am ___. (der Nil)', a: ['Nil'], w: 'am Nil.' },
    { typ: 'luecke', s: 'Sie fliegt in ___ Libanon.', a: ['den'], w: 'Richtung.' },
    { typ: 'luecke', s: 'Er ist ___ sehr fleißiger Schüler.', a: ['ein'], w: 'mit Adjektiv.' },
    { typ: 'luecke', s: 'Gibt es hier ___ Bushaltestelle?', a: ['eine'], w: 'es gibt.' }
  ]
};
