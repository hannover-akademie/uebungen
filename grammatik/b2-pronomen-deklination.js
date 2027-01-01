/* Grammatiktrainer – Modul Deklination der Indefinit- und Possessivpronomen (B2)
   einer/eine/eins, keiner/keine/keins, meiner/meine/meins als Pronomen (ohne Nomen); welche (Plural), Unterschied Artikelwort ↔ Pronomen */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['b2-pronomen-deklination'] = {
  id: 'b2-pronomen-deklination', titel: 'Deklination der Indefinit- und Possessivpronomen', ar: 'تصريف ضمائر التنكير والملكية', niveau: 'B2',
  intro: 'إذا استخدمنا ein أو kein أو mein بدون اسم بعدها، فهي تصبح ضميرًا، ويجب أن تُظهر حالة الإعراب بنفسها: Hast du einen Stift? – Ja, ich habe einen. / Ist das dein Handy? – Ja, das ist meins. الفرق الأساسي في Nominativ المذكّر (einer) والمحايد (eins / eines).',
  tabVerben: ['🔁', 'أمثلة'],
  tabPraep: ['📋', 'الجداول'],
  verbenTitel: 'Pronomen statt Nomen',
  verbenAr: 'ضمير بدل الاسم',
  verbenText: 'العمود الثالث يبيّن الشكل.',
  verbenSuche: 'Beispiel suchen … · ابحث عن مثال',
  praepTitel: 'Artikelwort oder Pronomen?',
  praepAr: 'كلمة أداة أم ضمير؟',
  praepSvg: '',
  hoerenInfo: 'استمع إلى الحوار، وانتبه إلى الضمائر einer / keins / meins. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'einer, eine, eins', ar: 'einer وeine وeins', svg: '',
      text: 'بدون اسم يأخذ ein نهايات der/die/das: Nominativ مذكّر einer، مؤنّث eine، محايد eins (أو eines). Akkusativ مذكّر einen.',
      bsp: [['Hier liegt ein Schlüssel. – Ja, hier liegt auch **einer**.', 'هنا مفتاح. – نعم، هنا أيضًا واحد.'],
            ['Brauchst du ein Taxi? – Ja, ich brauche **eins**.', 'هل تحتاج تاكسي؟ – نعم، أحتاج واحدًا.'],
            ['Hast du einen Stift? – Ja, ich habe **einen**.', 'هل عندك قلم؟ – نعم، عندي واحد.']] },
    { titel: 'keiner, keine, keins', ar: 'keiner وkeine وkeins', svg: 'negation',
      text: 'بنفس الطريقة مع kein: keiner، keine، keins، وفي الجمع keine.',
      bsp: [['Kommt jemand mit? – Nein, **keiner**.', 'هل يأتي أحد؟ – لا، لا أحد.'],
            ['Hast du ein Auto? – Nein, ich habe **keins**.', 'هل عندك سيّارة؟ – لا، ليس عندي.'],
            ['Gibt es noch Brötchen? – Nein, es gibt **keine** mehr.', 'هل بقي خبز؟ – لا، لم يعد هناك.']] },
    { titel: 'meiner, meine, meins', ar: 'meiner وmeine وmeins', svg: 'poss-endungen',
      text: 'ضمائر الملكية بدون اسم: meiner، meine، meins (meines). وكذلك deiner، seiner، ihrer، unserer، eurer.',
      bsp: [['Ist das dein Koffer? – Ja, das ist **meiner**.', 'هل هذه حقيبتك؟ – نعم، هذه حقيبتي.'],
            ['Wessen Handy ist das? – Das ist **ihres**.', 'لمن هذا الهاتف؟ – إنّه لها.'],
            ['Mein Auto ist kaputt. Kann ich **deins** nehmen?', 'سيّارتي معطّلة. هل يمكنني أخذ سيّارتك؟']] },
    { titel: 'welche im Plural', ar: 'welche في الجمع', svg: '',
      text: 'في الجمع لا يوجد جمع لـ einer، فنستخدم welche: Hast du Äpfel? – Ja, ich habe welche.',
      bsp: [['Brauchst du Briefmarken? – Nein, ich habe noch **welche**.', 'هل تحتاج طوابع؟ – لا، ما زال عندي بعضها.'],
            ['Gibt es hier Parkplätze? – Ja, dort sind **welche**.', 'هل توجد مواقف هنا؟ – نعم، هناك بعضها.']] },
    { titel: 'Dativ und Genitiv', ar: 'Dativ وGenitiv', svg: '',
      text: 'في Dativ النهايات مثل الأداة: einem، einer، einem، welchen. مثال: mit einem von ihnen. في Genitiv نادرًا ما نستخدم الضمير، ونقول von + Dativ.',
      bsp: [['Ich habe mit **einem** der Lehrer gesprochen.', 'تحدّثت مع أحد المعلّمين.'],
            ['Das ist nicht mein Problem, sondern **deins**.', 'هذه ليست مشكلتي، بل مشكلتك.']] }
  ],

  tabellen: [
    { titel: 'Indefinitpronomen', ar: 'ضمائر التنكير',
      kopf: ['Kasus', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nom.', 'einer / keiner', 'eine / keine', 'eins / keins', 'welche / keine'], ['Akk.', 'einen / keinen', 'eine / keine', 'eins / keins', 'welche / keine'], ['Dat.', 'einem / keinem', 'einer / keiner', 'einem / keinem', 'welchen / keinen']] },
    { titel: 'Possessivpronomen (mein)', ar: 'ضمائر الملكية (mein)',
      kopf: ['Kasus', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nom.', 'meiner', 'meine', 'meins', 'meine'], ['Akk.', 'meinen', 'meine', 'meins', 'meine'], ['Dat.', 'meinem', 'meiner', 'meinem', 'meinen']] }
  ],

  // [Satz, Arabisch, Form, Beispiel, Beispiel AR]
  verben: {
    b1: [
      ['Ich habe einen.', 'عندي واحد.', 'Akk. mask.', 'Hast du einen Regenschirm? – Ja, ich habe **einen**.', 'هل عندك مظلّة؟ – نعم، عندي واحدة.'],
      ['Ich brauche eins.', 'أحتاج واحدًا.', 'Akk. neutr.', 'Ich habe kein Ladekabel. Hast du **eins**?', 'ليس عندي شاحن. هل عندك واحد؟'],
      ['Das ist meiner.', 'هذا لي.', 'Nom. mask.', 'Ist das dein Schal? – Ja, das ist **meiner**.', 'هل هذا وشاحك؟ – نعم، هذا لي.'],
      ['Nein, keins.', 'لا، ولا واحد.', 'Akk. neutr.', 'Hast du ein Fahrrad? – Nein, ich habe **keins**.', 'هل عندك درّاجة؟ – لا، ليس عندي.'],
      ['Das ist deine.', 'هذه لك.', 'Nom. fem.', 'Welche Tasche ist **deine**?', 'أيّ حقيبة لك؟'],
      ['Ich habe welche.', 'عندي بعضها.', 'Plural', 'Brauchst du Eier? – Nein, ich habe noch **welche**.', 'هل تحتاج بيضًا؟ – لا، ما زال عندي.']
    ],
    b2: [
      ['einer von uns', 'واحد منّا', 'Nom. mask.', '**Einer** von uns muss das Protokoll schreiben.', 'يجب أن يكتب أحدنا المحضر.'],
      ['keiner weiß es', 'لا أحد يعرف', 'Nom.', '**Keiner** weiß, wo der Schlüssel ist.', 'لا أحد يعرف أين المفتاح.'],
      ['mit einem der Kollegen', 'مع أحد الزملاء', 'Dat.', 'Ich spreche morgen mit **einem** der Kollegen.', 'سأتحدّث غدًا مع أحد الزملاء.'],
      ['Das ist unseres.', 'هذا لنا.', 'Nom. neutr.', 'Das rote Auto dort ist **unseres**.', 'السيّارة الحمراء هناك لنا.'],
      ['in meinem', 'في سيّارتي', 'Dat. neutr.', 'Wir fahren nicht in deinem Auto, sondern in **meinem**.', 'لن نذهب بسيّارتك، بل بسيّارتي.'],
      ['Ihres', 'لحضرتك', 'Nom. neutr.', 'Entschuldigung, ist das **Ihres**?', 'عفوًا، هل هذا لحضرتك؟'],
      ['eines Tages', 'ذات يوم', 'Genitiv (fest)', '**Eines** Tages möchte ich in Berlin wohnen.', 'ذات يوم أريد أن أسكن في برلين.'],
      ['keinem', 'لا أحد (Dativ)', 'Dat.', 'Ich habe es **keinem** erzählt.', 'لم أحكِ ذلك لأحد.']
    ]
  },

  // [Fall, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['Artikelwort + Nomen', 'أداة مع اسم', 'ein Stift, mein Auto', 'قلم، سيّارتي', '📝', 'ein / mein ohne Endung möglich'],
    ['Pronomen mask. Nom.', 'ضمير مذكّر', 'einer, keiner, meiner', 'واحد، لا أحد، لي', '🔵', '-er'],
    ['Pronomen neutr. Nom./Akk.', 'ضمير محايد', 'eins, keins, meins', 'واحد، ولا واحد، لي', '🟢', '-s / -es'],
    ['Pronomen fem.', 'ضمير مؤنّث', 'eine, keine, meine', 'واحدة، ولا واحدة، لي', '🔴', 'wie Artikel'],
    ['Plural', 'جمع', 'welche, keine, meine', 'بعض، ولا، لي', '🟠', 'kein Plural von einer']
  ],
  praepHinweis: 'الفرق: Das ist mein Stift (مع اسم) / Das ist meiner (بدون اسم). Ich habe ein Auto / Ich habe eins.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Welches Pronomen?', ar: 'أيّ ضمير؟', niveau: 'B2', items: [
      { s: 'Hast du einen Kuli? – Ja, ich habe ___.', o: ['einen', 'einer', 'eins'], a: 0, w: 'Akk. mask.' },
      { s: 'Brauchst du ein Handtuch? – Nein, ich habe schon ___.', o: ['eins', 'einen', 'einer'], a: 0, w: 'Akk. neutr.' },
      { s: 'Ist das deine Jacke? – Ja, das ist ___.', o: ['meine', 'meiner', 'meins'], a: 0, w: 'Nom. fem.' },
      { s: 'Ist das dein Buch? – Ja, das ist ___.', o: ['meins', 'meiner', 'meinen'], a: 0, w: 'Nom. neutr.' },
      { s: 'Gibt es noch Kekse? – Ja, hier sind noch ___.', o: ['welche', 'eine', 'eins'], a: 0, w: 'Plural ← welche.' },
      { s: 'Hat jemand angerufen? – Nein, ___.', o: ['keiner', 'keinen', 'keins'], a: 0, w: 'Nom. ← keiner.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'Ergänze die Endung', ar: 'أكمل النهاية', niveau: 'B2', items: [
      { s: 'Ist das Ihr Koffer? – Ja, das ist mein___.', a: ['er'], w: 'Nom. mask.' },
      { s: 'Ich habe keinen Laptop. Kannst du mir dein___ leihen?', a: ['en'], w: 'Akk. mask.' },
      { s: 'Wir haben kein Auto. Und ihr? – Wir haben auch kein___.', a: ['s', 'es'], w: 'Akk. neutr.' },
      { s: 'Ich habe mit ein___ der Ärztinnen gesprochen.', a: ['er'], w: 'Dat. fem.' },
      { s: 'Sein Zimmer ist groß, aber unser___ ist klein. (das Zimmer)', a: ['s', 'es'], w: 'Nom. neutr.' },
      { s: 'Kein___ von uns wusste die Antwort. (Nom.)', a: ['er'], w: 'keiner.' }
    ] },
    { id: 'u3', typ: 'mc', titel: 'Artikelwort oder Pronomen?', ar: 'أداة أم ضمير؟', niveau: 'B2', items: [
      { s: 'Das ist ___ Fahrrad.', o: ['mein', 'meins', 'meiner'], a: 0, w: 'mit Nomen ← mein.' },
      { s: 'Das Fahrrad ist ___.', o: ['meins', 'mein', 'meinen'], a: 0, w: 'ohne Nomen ← meins.' },
      { s: 'Ich habe ___ Hund.', o: ['einen', 'einer', 'eins'], a: 0, w: 'mit Nomen.' },
      { s: 'Hier ist ___ Platz frei.', o: ['ein', 'einer', 'eins'], a: 0, w: 'mit Nomen ← ein.' },
      { s: 'Ist hier noch ein Platz frei? – Ja, hier ist noch ___.', o: ['einer', 'ein', 'eins'], a: 0, w: 'der Platz ← einer.' }
    ] },
    { id: 'u4', typ: 'satzbau', titel: 'Bilde den Satz', ar: 'رتّب الجملة', niveau: 'B2', items: [
      { w: ['Das', 'rote', 'Auto', 'dort', 'ist', 'unseres'], p: '.', alt: [], ar: 'السيّارة الحمراء هناك لنا.', g: 'unseres (neutr.).' },
      { w: ['Einer', 'von', 'uns', 'muss', 'früher', 'kommen'], p: '.', alt: [], ar: 'يجب أن يأتي أحدنا مبكّرًا.', g: 'einer.' },
      { w: ['Ich', 'habe', 'es', 'keinem', 'erzählt'], p: '.', alt: [], ar: 'لم أحكِ ذلك لأحد.', g: 'Dativ: keinem.' },
      { w: ['Brauchst', 'du', 'Briefmarken', 'oder', 'hast', 'du', 'welche'], p: '?', alt: [], ar: 'هل تحتاج طوابع أم عندك بعضها؟', g: 'welche.' }
    ] },
    { id: 'u5', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B2', items: [
      { s: 'Hast du ein Handy? – Ja, ich habe ein.', f: 8, k: 'eins.', w: 'ohne Nomen ← eins.' },
      { s: 'Ist das dein Schlüssel? – Ja, das ist mein.', f: 8, k: 'meiner.', w: 'ohne Nomen ← meiner.' },
      { s: 'Gibt es noch Äpfel? – Ja, es gibt noch einen.', f: 9, k: 'welche.', w: 'Plural ← welche.' },
      { s: 'Keine von den Männern hat angerufen.', f: 0, k: 'Keiner', w: 'Männer ← keiner.' },
      { s: 'Mein Computer ist alt, deiner Computer ist neu.', f: 4, k: 'dein', w: 'mit Nomen ← dein.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Nach der Party', ar: 'بعد الحفلة', niveau: 'B2', stimme: 'w',
      saetze: [
        'Nach der Party lagen viele Sachen im Wohnzimmer herum.',
        'Hier ist eine blaue Jacke. Ist das **deine**? – Nein, **meine** ist schwarz.',
        'Und hier liegt ein Handy. Ist das **Ihres**, Herr Aziz? – Ja, danke, das ist **meins**.',
        'Hat jemand einen Regenschirm vergessen? – Ja, ich habe **einen** vergessen.',
        'Am Ende hatte **keiner** mehr etwas verloren.'
      ],
      fragen: [
        { s: 'Welche Farbe hat die Jacke der Sprecherin?', o: ['schwarz', 'blau', 'rot'], a: 0, w: 'meine ist schwarz.' },
        { s: 'Wem gehört das Handy?', o: ['Herrn Aziz', 'der Sprecherin', 'niemandem'], a: 0, w: 'Herr Aziz: das ist meins.' },
        { s: 'Was hat jemand vergessen?', o: ['einen Regenschirm', 'eine Tasche', 'einen Schlüssel'], a: 0, w: 'einen Regenschirm.' },
        { s: 'Wie war es am Ende?', o: ['Keiner hatte mehr etwas verloren.', 'Alles war weg.', 'Viele suchten noch.'], a: 0, w: 'keiner.' }
      ] },
    { id: 'h2', titel: 'Im Büro', ar: 'في المكتب', niveau: 'B2', stimme: 'm',
      saetze: [
        'Mein Drucker funktioniert nicht. Kann ich **deinen** benutzen?',
        'Natürlich. Brauchst du auch Papier? – Nein danke, ich habe noch **welches**.',
        'Haben wir noch einen freien Besprechungsraum? – Ja, im zweiten Stock ist noch **einer** frei.',
        'Und gibt es noch Kaffee? – Leider nein, es gibt **keinen** mehr.',
        'Dann gehe ich schnell zum Bäcker und kaufe **einen**.'
      ],
      fragen: [
        { s: 'Was funktioniert nicht?', o: ['der Drucker', 'der Computer', 'das Telefon'], a: 0, w: 'Mein Drucker.' },
        { s: 'Braucht der Mann Papier?', o: ['Nein, er hat noch welches.', 'Ja, viel.', 'Ja, ein Blatt.'], a: 0, w: 'Ich habe noch welches.' },
        { s: 'Wo ist ein Raum frei?', o: ['im zweiten Stock', 'im Erdgeschoss', 'im dritten Stock'], a: 0, w: 'im zweiten Stock.' },
        { s: 'Was kauft er beim Bäcker?', o: ['einen Kaffee', 'Brötchen', 'Kuchen'], a: 0, w: 'einen (Kaffee).' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Brauchst du einen Stift? – Nein, ich habe ___.', o: ['einen', 'einer', 'eins'], a: 0, w: 'Akk. mask.' },
    { typ: 'mc', s: 'Ist das dein Glas? – Ja, das ist ___.', o: ['meins', 'meiner', 'meine'], a: 0, w: 'Nom. neutr.' },
    { typ: 'mc', s: 'Ist das Ihre Tasche? – Nein, das ist nicht ___.', o: ['meine', 'meiner', 'meins'], a: 0, w: 'Nom. fem.' },
    { typ: 'mc', s: 'Hat jemand Zeit? – Nein, ___ hat Zeit.', o: ['keiner', 'keinen', 'keins'], a: 0, w: 'Nom.' },
    { typ: 'mc', s: 'Haben Sie Kinder? – Ja, wir haben ___.', o: ['welche', 'eins', 'einen'], a: 0, w: 'Plural ← welche (oder Zahl).' },
    { typ: 'mc', s: 'Hast du ein Auto? – Nein, ich habe ___.', o: ['keins', 'keinen', 'keiner'], a: 0, w: 'Akk. neutr.' },
    { typ: 'mc', s: 'Das ist nicht mein Problem, sondern ___.', o: ['deins', 'deiner', 'deinen'], a: 0, w: 'das Problem ← deins.' },
    { typ: 'mc', s: 'Ich habe mit ___ der Nachbarn gesprochen.', o: ['einem', 'einen', 'einer'], a: 0, w: 'Dat. mask.' },
    { typ: 'mc', s: '___ von euch muss abwaschen.', o: ['Einer', 'Einen', 'Eins'], a: 0, w: 'Nom.' },
    { typ: 'mc', s: 'Welcher Mantel ist ___? – Der graue.', o: ['Ihrer', 'Ihr', 'Ihren'], a: 0, w: 'Nom. mask.' },
    { typ: 'mc', s: 'Mein Akku ist leer. Kann ich ___ Ladegerät benutzen?', o: ['dein', 'deins', 'deinen'], a: 0, w: 'mit Nomen ← dein.' },
    { typ: 'mc', s: 'Gibt es noch Milch? – Nein, es gibt ___ mehr.', o: ['keine', 'keiner', 'keins'], a: 0, w: 'die Milch ← keine.' },
    { typ: 'luecke', s: 'Ist das dein Stuhl? – Ja, das ist mein___.', a: ['er'], w: 'meiner.' },
    { typ: 'luecke', s: 'Ich habe kein Wörterbuch. Hast du ein___?', a: ['s', 'es'], w: 'eins / eines.' },
    { typ: 'luecke', s: 'Kein___ hat mir geholfen. (Nom.)', a: ['er'], w: 'keiner.' },
    { typ: 'luecke', s: 'Ich brauche eine Tüte. Hast du ein___?', a: ['e'], w: 'eine.' },
    { typ: 'luecke', s: 'Unser Haus ist alt, eu___ ist neu. (das Haus)', a: ['res', 'ers'], w: 'eures / euers.' },
    { typ: 'luecke', s: 'Ich habe es kein___ gesagt. (Dat.)', a: ['em'], w: 'keinem.' },
    { typ: 'luecke', s: 'Hast du Tomaten? – Ja, ich habe ___.', a: ['welche'], w: 'Plural.' },
    { typ: 'luecke', s: 'Sein Handy ist neu, mein___ ist alt.', a: ['s', 'es'], w: 'meins / meines.' }
  ]
};
