/* Prüfungstraining B1 – Hören Teil 2 bis 4 (eigene Texte, Format Goethe-/ÖSD-Zertifikat B1)
   Stimmen: s = w / w2 (Frau), m / m2 (Mann); a = 'at' / 'ch' (Akzent, falls das Gerät die Stimme hat); r = Tempo */
(window.HA_PRUEFUNG.teile).push(
  // ------------------------------------------------------------------ HÖREN TEIL 2
  {
    id: 'h2', modul: 'Hören', nr: 2, ic: '🎤', farbe: 'h',
    name: 'Führung / Vortrag · a, b oder c', name_ar: 'جولة إرشادية أو حديث: اختيار من متعدد',
    dauer: 'ca. 8 Minuten', umfang: '1 Text · 5 Aufgaben', punkte: '5 von 30 Punkten',
    was: 'تسمع شخصًا واحدًا يتحدث بضع دقائق: مرشد في جولة، أو موظف يشرح برنامجًا، أو حديث في الراديو. تجيب عن خمسة أسئلة اختيار من متعدد (a / b / c). تسمع النص مرة واحدة فقط، فاقرأ الأسئلة جيدًا قبل الاستماع.',
    bewertung: [['1 Punkt pro Aufgabe', 'نقطة لكل سؤال', 'مرة استماع واحدة فقط، لذلك القراءة المسبقة للأسئلة هي نصف الحل.', 5]],
    schritte: [
      ['اقرأ الأسئلة الخمسة قبل الاستماع', 'ضع خطًّا تحت كلمة السؤال: Fotos / gegründet / im zweiten Stock / Probierstube / Kinder.'],
      ['تابع الترتيب', 'الأسئلة بترتيب النص. إذا فاتك سؤال، فانتقل فورًا إلى التالي ولا تتوقف.'],
      ['أجب أثناء الاستماع', 'ضع علامة مبدئية مباشرة، ثم صحّح في النهاية.'],
      ['لا تترك سؤالًا', 'إذا لم تسمع الجواب، فاختر الأقرب منطقيًّا.']
    ],
    zeitplan: [['قبل النص', 'قراءة الأسئلة'], ['مرة واحدة', 'استمع وأجب']],
    fallen: [
      'كل الخيارات تُذكر غالبًا في النص بشكل ما: المتحف موجود، لكنه في الطابق الأرضي لا الثاني.',
      'الأرقام المتشابهة: 1923 و 1932، و 15 و 50.',
      'المعلومة تخص مكانًا أو وقتًا آخر: الخصم في المتجر، لا في غرفة التذوق.',
      '„leider nicht erlaubt … aber …“: الجملة بعد aber هي الإجابة غالبًا.'
    ],
    redemittel: [
      { t: 'Typisch bei Führungen · عبارات الجولات', r: [['Die Führung dauert ungefähr eine Stunde.', 'تستغرق الجولة نحو ساعة.'], ['… ist leider nicht erlaubt.', '… غير مسموح للأسف.'], ['Danach fahren wir in den zweiten Stock.', 'بعد ذلك نصعد إلى الطابق الثاني.'], ['Bitte bleiben Sie hinter der Linie.', 'من فضلكم ابقوا خلف الخط.'], ['Am Ende der Führung …', 'في نهاية الجولة …'], ['Anmelden können Sie sich an der Kasse.', 'يمكنكم التسجيل عند الصندوق.']] }
    ],
    aufgabe: {
      anweisung: 'Sie hören einen Text. Sie hören den Text einmal. Dazu lösen Sie fünf Aufgaben.\nWählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.\nLesen Sie jetzt die Aufgaben 11 bis 15. Sie haben dazu eine Minute Zeit.',
      kontext: 'Sie nehmen an einer Führung durch eine Schokoladenfabrik teil.',
      texte: [
        { titel: 'Führung', max: 1, akzent: '', lines: [{ s: 'w', r: 1.02, t: 'Herzlich willkommen in der Schokoladenfabrik Sonnenberg! Mein Name ist Claudia Weber, und ich begleite Sie heute durch unser Haus. Die Führung dauert ungefähr eine Stunde. Bevor wir beginnen, noch eine wichtige Bitte: In der Produktion ist Fotografieren leider nicht erlaubt. Im Museum und im Laden dürfen Sie aber so viele Fotos machen, wie Sie möchten. Unsere Firma gibt es schon seit neunzehnhundertdreiundzwanzig. Damals hat der Bäcker Karl Sonnenberg in einer kleinen Küche angefangen, Pralinen für seine Kunden zu machen. Heute arbeiten hier zweihundertvierzig Menschen, und wir verkaufen unsere Schokolade in fünfzehn Länder. Wir gehen jetzt zuerst ins Museum im Erdgeschoss. Dort sehen Sie alte Maschinen und erfahren, wie die Kakaobohnen aus Ghana und Ecuador zu uns kommen. Danach fahren wir mit dem Aufzug in den zweiten Stock. Von dort können Sie durch große Fenster in die Produktion schauen. Bitte bleiben Sie hinter der gelben Linie, denn die Maschinen sind sehr heiß. Am Ende der Führung kommen wir in unsere Probierstube. Dort darf jeder drei Sorten probieren. Unsere neue Sorte mit Datteln empfehle ich Ihnen besonders. Wenn Sie danach noch etwas kaufen möchten: Mit Ihrer Eintrittskarte bekommen Sie heute im Laden zehn Prozent Rabatt. Ach ja, und falls Sie Kinder dabeihaben: Jeden Samstag gibt es bei uns einen Schokoladenkurs für Kinder ab sechs Jahren. Anmelden können Sie sich an der Kasse. So, und jetzt geht es los. Folgen Sie mir bitte!' }],
          items: [
            { nr: 11, typ: 'abc', t: 'Fotos machen darf man …', o: ['überall in der Fabrik.', 'nur im Museum und im Laden.', 'nur mit einer Erlaubnis.'], l: 1, ar: '„In der Produktion … nicht erlaubt. Im Museum und im Laden dürfen Sie aber …“' },
            { nr: 12, typ: 'abc', t: 'Karl Sonnenberg …', o: ['war von Beruf Bäcker.', 'hat die Firma 1932 gegründet.', 'hat Kakao aus Ghana verkauft.'], l: 0, ar: '„der Bäcker Karl Sonnenberg“. السنة 1923 لا 1932.' },
            { nr: 13, typ: 'abc', t: 'Im zweiten Stock …', o: ['gibt es ein Museum mit alten Maschinen.', 'kann man die Produktion sehen.', 'darf man die Maschinen anfassen.'], l: 1, ar: 'المتحف في الطابق الأرضي (Erdgeschoss). في الطابق الثاني: „durch große Fenster in die Produktion schauen“.' },
            { nr: 14, typ: 'abc', t: 'In der Probierstube …', o: ['kann man drei Sorten probieren.', 'bekommt man zehn Prozent Rabatt.', 'kann man Schokolade mit Datteln kaufen.'], l: 0, ar: '„Dort darf jeder drei Sorten probieren.“ الخصم في المتجر (im Laden).' },
            { nr: 15, typ: 'abc', t: 'Der Schokoladenkurs für Kinder …', o: ['findet jeden Tag statt.', 'ist für Kinder unter sechs Jahren.', 'findet samstags statt.'], l: 2, ar: '„Jeden Samstag … für Kinder ab sechs Jahren“ = من ست سنوات فما فوق.' }
          ] }
      ]
    }
  },

  // ------------------------------------------------------------------ HÖREN TEIL 3
  {
    id: 'h3', modul: 'Hören', nr: 3, ic: '👥', farbe: 'h',
    name: 'Gespräch · Richtig oder Falsch', name_ar: 'محادثة بين شخصين: صح أم خطأ',
    dauer: 'ca. 8 Minuten', umfang: '1 Gespräch · 7 Aufgaben', punkte: '7 von 30 Punkten',
    was: 'تسمع محادثة يومية بين شخصين (في الحافلة، في المقهى، بين جيران …). تقرّر لسبع عبارات: صح أم خطأ. تسمع المحادثة مرة واحدة فقط.',
    bewertung: [['1 Punkt pro Aufgabe', 'نقطة لكل سؤال', 'مرة استماع واحدة. اقرأ العبارات السبع جيدًا قبل البداية.', 7]],
    schritte: [
      ['اقرأ العبارات السبع', 'من يتكلم عن ماذا؟ ضع خطًّا تحت الأسماء والأيام والأرقام.'],
      ['تعرّف على الصوتين', 'رجل وامرأة غالبًا. اعرف من هو من في أول جملتين.'],
      ['انتبه للتصحيح في الحوار', '„Nein, noch nicht …“ / „Am Samstag kann ich leider nicht …“: الشخص يغيّر أو يرفض.'],
      ['أجب فورًا', 'لن تسمع مرة ثانية، فضع إجابتك وانتقل إلى التالية.']
    ],
    zeitplan: [['قبل النص', 'قراءة العبارات'], ['مرة واحدة', 'استمع وأجب']],
    fallen: [
      'الهدف من السفر: „im Urlaub“ لكن السبب الحقيقي شيء آخر („keine richtige Urlaubsreise“).',
      'الاقتراح يُرفض ثم يتغير: السبت ← الأحد.',
      '„über dreihundert“ = أكثر من 300 ← Richtig.',
      'من سيفعل الشيء؟ جِنس أم زوجته؟'
    ],
    redemittel: [
      { t: 'Wichtige Wendungen im Gespräch · عبارات المحادثة', r: [['So ein Zufall!', 'يا لها من صدفة!'], ['Ich habe dich ewig nicht gesehen.', 'لم أرك منذ زمن طويل.'], ['Eigentlich …', 'في الحقيقة …'], ['Ginge es vielleicht auch am Sonntag?', 'هل يمكن ربما يوم الأحد؟'], ['Sagen wir um drei?', 'لنقل الساعة الثالثة؟'], ['Hier muss ich aussteigen.', 'يجب أن أنزل هنا.']] }
    ],
    aufgabe: {
      anweisung: 'Sie hören ein Gespräch. Sie hören das Gespräch einmal. Dazu lösen Sie sieben Aufgaben.\nWählen Sie: Sind die Aussagen Richtig oder Falsch?\nLesen Sie jetzt die Aufgaben 16 bis 22.',
      kontext: 'Sie sind im Bus und hören, wie sich eine Frau und ein Mann unterhalten.',
      texte: [
        { titel: 'Gespräch', max: 1, lines: [
          { s: 'm', n: 'Jens', t: 'Hallo Mona! So ein Zufall! Wie geht es dir? Ich habe dich ja ewig nicht gesehen.' },
          { s: 'w', n: 'Mona', t: 'Hallo Jens! Gut, danke. Ich war drei Wochen in Ägypten bei meiner Familie. Ich bin erst vorgestern zurückgekommen.' },
          { s: 'm', n: 'Jens', t: 'Ach, schön! Und, wie war es? Bestimmt schön warm, oder?' },
          { s: 'w', n: 'Mona', t: 'Ja, sehr warm, fast vierzig Grad. Aber eigentlich war es keine richtige Urlaubsreise. Meine Schwester hat geheiratet, und ich habe bei der Vorbereitung der Hochzeit geholfen.' },
          { s: 'm', n: 'Jens', t: 'Oh, herzlichen Glückwunsch! War es eine große Feier?' },
          { s: 'w', n: 'Mona', t: 'Groß? Es waren über dreihundert Gäste! Bei uns ist das ganz normal. Wir haben bis drei Uhr morgens gefeiert.' },
          { s: 'm', n: 'Jens', t: 'Dreihundert! Bei meiner Hochzeit waren es gerade mal fünfzig. Und jetzt? Fängst du wieder mit der Arbeit an?' },
          { s: 'w', n: 'Mona', t: 'Nein, noch nicht. Ich habe nächste Woche meine B1-Prüfung. Deshalb nehme ich noch ein paar Tage Urlaub und lerne zu Hause.' },
          { s: 'm', n: 'Jens', t: 'Ach, die Prüfung! Hast du keine Angst?' },
          { s: 'w', n: 'Mona', t: 'Ein bisschen schon. Lesen und Schreiben finde ich nicht so schwer, aber beim Hören bin ich oft unsicher. Die Leute sprechen so schnell!' },
          { s: 'm', n: 'Jens', t: 'Weißt du was? Meine Frau ist doch Deutschlehrerin. Sie hat bestimmt ein paar Tipps für dich. Komm doch am Samstag zum Kaffee zu uns!' },
          { s: 'w', n: 'Mona', t: 'Das ist wirklich nett, danke! Aber am Samstag kann ich leider nicht, da hat meine Nachbarin Geburtstag. Ginge es vielleicht auch am Sonntag?' },
          { s: 'm', n: 'Jens', t: 'Klar, Sonntag passt auch. Sagen wir um drei? Ich schicke dir unsere Adresse aufs Handy.' },
          { s: 'w', n: 'Mona', t: 'Super! Oh, hier muss ich aussteigen. Bis Sonntag, Jens!' },
          { s: 'm', n: 'Jens', t: 'Tschüss, Mona, bis dann!' }
        ],
          items: [
            { nr: 16, typ: 'rf', t: 'Mona war in Ägypten, um sich zu erholen.', l: 'F', ar: '„keine richtige Urlaubsreise“: ساعدت في التحضير لزفاف أختها.' },
            { nr: 17, typ: 'rf', t: 'Monas Schwester hat geheiratet.', l: 'R', ar: '„Meine Schwester hat geheiratet.“' },
            { nr: 18, typ: 'rf', t: 'Bei der Hochzeit waren mehr als 300 Gäste.', l: 'R', ar: '„über dreihundert Gäste“ = أكثر من 300.' },
            { nr: 19, typ: 'rf', t: 'Mona arbeitet ab morgen wieder.', l: 'F', ar: '„Nein, noch nicht … ein paar Tage Urlaub“.' },
            { nr: 20, typ: 'rf', t: 'Beim Hören fühlt sich Mona unsicher.', l: 'R', ar: '„beim Hören bin ich oft unsicher“.' },
            { nr: 21, typ: 'rf', t: 'Jens möchte Mona selbst beim Lernen helfen.', l: 'F', ar: 'زوجته هي المعلمة، وهي التي ستعطي النصائح.' },
            { nr: 22, typ: 'rf', t: 'Mona besucht Jens und seine Frau am Samstag.', l: 'F', ar: 'السبت عيد ميلاد جارتها، فاتفقا على الأحد.' }
          ] }
      ]
    }
  },

  // ------------------------------------------------------------------ HÖREN TEIL 4
  {
    id: 'h4', modul: 'Hören', nr: 4, ic: '📻', farbe: 'h',
    name: 'Diskussion · Wer sagt was?', name_ar: 'نقاش إذاعي: من قال ماذا؟',
    dauer: 'ca. 12 Minuten', umfang: '1 Diskussion · 8 Aufgaben (+ 1 Beispiel)', punkte: '8 von 30 Punkten',
    was: 'تسمع نقاشًا في الراديو بين مقدّمة البرنامج وضيفين يختلفان في الرأي. تقرأ ثماني عبارات، وتقرّر لكل عبارة: من قالها؟ المقدّمة (a) أم الضيف الأول (b) أم الضيف الثاني (c)؟ تسمع النقاش مرتين.',
    bewertung: [['1 Punkt pro Aufgabe', 'نقطة لكل عبارة', 'أطول جزء في الاستماع، لكنك تسمعه مرتين.', 8]],
    schritte: [
      ['اعرف الأشخاص الثلاثة', 'في البداية تقدّم المذيعة الضيفين: الاسم والمهنة. اكتب: b = رجل / عالم، c = امرأة / مديرة روضة.'],
      ['اقرأ العبارات وحدّد الاتجاه', 'هل العبارة مع الفكرة أم ضدها؟ الضيفان رأياهما متعاكسان غالبًا.'],
      ['الاستماع الأول', 'ضع إجابات مبدئية. المذيعة تسأل وتلخّص آراء الآخرين وتقترح أحيانًا.'],
      ['الاستماع الثاني', 'تأكّد من العبارات الصعبة، وانتبه لمن يقول „Da muss ich widersprechen“.']
    ],
    zeitplan: [['قبل النص', 'قراءة العبارات'], ['مرتان', 'استمع وأجب']],
    fallen: [
      'المذيعة تنقل رأي غيرها: „Das sagen auch viele Eltern …“ ← العبارة عن قلق الآباء قالتها المذيعة.',
      'العبارة بكلمات مختلفة عن النص: „spielerisch, mit Liedern“ = „mit Liedern, Reimen und Spielen“.',
      'الضيف يكرر كلام الآخر ليرفضه، فلا تحسبه رأيه.',
      'أصوات متشابهة: امرأتان (المذيعة والضيفة). انتبه للهجة ونبرة الصوت.'
    ],
    redemittel: [
      { t: 'Diskussion · عبارات النقاش', r: [['Sie sehen das etwas anders, oder?', 'أنتِ ترين الأمر بشكل مختلف قليلًا، أليس كذلك؟'], ['Da muss ich widersprechen.', 'هنا يجب أن أعترض.'], ['Genau das ist mein Punkt.', 'هذه بالضبط نقطتي.'], ['In der Theorie mag das stimmen, aber …', 'قد يكون هذا صحيحًا نظريًّا، لكن …'], ['Vielleicht wäre ein Kompromiss möglich.', 'ربما يكون الحل الوسط ممكنًا.'], ['Damit könnte ich leben.', 'يمكنني قبول ذلك.']] }
    ],
    aufgabe: {
      anweisung: 'Sie hören eine Diskussion. Sie hören die Diskussion zweimal. Dazu lösen Sie acht Aufgaben.\nOrdnen Sie die Aussagen zu: Wer sagt was?\nLesen Sie jetzt die Aussagen 23 bis 30.',
      kontext: 'Die Moderatorin der Radiosendung „Thema am Abend“ diskutiert mit Dr. Thomas Hofmann, Sprachwissenschaftler, und Eva Schulte, Leiterin eines Kindergartens in Wien, über das Thema „Fremdsprachen im Kindergarten“.',
      personen: ['Moderatorin', 'Thomas Hofmann', 'Eva Schulte'],
      beispiel: { nr: 0, t: 'In vielen Kindergärten gibt es inzwischen Englisch.', l: 0 },
      texte: [
        { titel: 'Diskussion', max: 2, lines: [
          { s: 'w', n: 'Moderatorin', t: 'Guten Abend, liebe Hörerinnen und Hörer, und willkommen zu unserer Sendung „Thema am Abend“. Heute geht es um die Frage: Sollen Kinder schon im Kindergarten eine Fremdsprache lernen? Bei mir im Studio sind Doktor Thomas Hofmann, Sprachwissenschaftler an der Universität Hamburg, und Eva Schulte, sie leitet einen Kindergarten in Wien. Herr Hofmann, in vielen Kindergärten gibt es inzwischen Englisch. Ist das eine gute Entwicklung?' },
          { s: 'm', n: 'Thomas Hofmann', r: 1.05, t: 'Auf jeden Fall. Wir wissen aus vielen Studien, dass kleine Kinder Sprachen besonders leicht lernen. Sie haben keine Angst vor Fehlern und können die Aussprache fast perfekt nachmachen. Mit zehn oder zwölf Jahren ist das schon deutlich schwieriger.' },
          { s: 'w', n: 'Moderatorin', t: 'Frau Schulte, Sie sehen das etwas anders, oder?' },
          { s: 'w2', a: 'at', n: 'Eva Schulte', r: 0.95, t: 'Ja. Ich habe nichts gegen Englisch, aber ich finde, Kinder sollen im Kindergarten vor allem spielen, sich bewegen und Freundschaften schließen. Für die Schule ist später noch genug Zeit.' },
          { s: 'w', n: 'Moderatorin', t: 'Das schreiben uns auch viele Eltern. Sie machen sich Sorgen, dass ihre Kinder schon so früh zu viel lernen müssen. Herr Hofmann, ist das nicht zu viel für die Kinder?' },
          { s: 'm', n: 'Thomas Hofmann', r: 1.05, t: 'Nein, wenn man es richtig macht. Ein Kind soll ja keine Grammatik lernen. Die Sprache muss spielerisch vermittelt werden, mit Liedern, Reimen und Spielen. Dann merken die Kinder gar nicht, dass sie lernen.' },
          { s: 'w', n: 'Moderatorin', t: 'Und was ist mit Kindern, die zu Hause eine andere Sprache sprechen, zum Beispiel Arabisch oder Türkisch? Die lernen im Kindergarten ja schon Deutsch.' },
          { s: 'w2', a: 'at', n: 'Eva Schulte', r: 0.95, t: 'Genau das ist mein Punkt. In meinem Kindergarten sprechen mehr als die Hälfte der Kinder zu Hause eine andere Sprache. Für sie ist Deutsch schon die zweite Sprache, und das ist genug Arbeit. Eine dritte Sprache wäre für viele zu viel.' },
          { s: 'm', n: 'Thomas Hofmann', r: 1.05, t: 'Da muss ich widersprechen. Kinder können problemlos mit drei Sprachen aufwachsen. Am Anfang mischen sie die Sprachen vielleicht ein bisschen, aber das ist ganz normal und hört nach einiger Zeit von selbst auf.' },
          { s: 'w2', a: 'at', n: 'Eva Schulte', r: 0.95, t: 'In der Theorie mag das stimmen. In der Praxis haben wir aber ein anderes Problem: Wir finden kaum Erzieherinnen, die selbst gut Englisch sprechen. Und eine Sprache schlecht zu lernen, ist schlimmer, als sie gar nicht zu lernen.' },
          { s: 'w', n: 'Moderatorin', t: 'Vielleicht wäre ein Kompromiss möglich: Die Kinder könnten am Nachmittag freiwillig in eine Englischgruppe gehen. Wer möchte, macht mit, und wer nicht möchte, spielt weiter.' },
          { s: 'w2', a: 'at', n: 'Eva Schulte', r: 0.95, t: 'Damit könnte ich leben, wenn die Gruppen klein sind.' },
          { s: 'm', n: 'Thomas Hofmann', r: 1.05, t: 'Das wäre auf jeden Fall ein guter Anfang.' },
          { s: 'w', n: 'Moderatorin', t: 'Vielen Dank Ihnen beiden für das interessante Gespräch!' }
        ],
          items: [
            { nr: 23, typ: 'wer', t: 'Kleine Kinder lernen Sprachen besonders leicht.', l: 1, ar: 'هوفمان: „dass kleine Kinder Sprachen besonders leicht lernen“.' },
            { nr: 24, typ: 'wer', t: 'Viele Eltern haben Angst, dass Kinder zu früh zu viel lernen.', l: 0, ar: 'المذيعة تنقل رسائل الآباء: „Das schreiben uns auch viele Eltern.“' },
            { nr: 25, typ: 'wer', t: 'Im Kindergarten sollen Kinder vor allem spielen.', l: 2, ar: 'شولته: „Kinder sollen im Kindergarten vor allem spielen“.' },
            { nr: 26, typ: 'wer', t: 'Wenn Kinder die Sprachen mischen, ist das nur am Anfang so.', l: 1, ar: 'هوفمان: „Am Anfang mischen sie … hört … von selbst auf.“' },
            { nr: 27, typ: 'wer', t: 'Für Kinder aus Zuwandererfamilien ist eine dritte Sprache oft zu viel.', l: 2, ar: 'شولته: „Eine dritte Sprache wäre für viele zu viel.“' },
            { nr: 28, typ: 'wer', t: 'Eine Fremdsprache sollte man Kindern mit Liedern und Spielen beibringen.', l: 1, ar: 'هوفمان: „spielerisch …, mit Liedern, Reimen und Spielen“.' },
            { nr: 29, typ: 'wer', t: 'Es gibt zu wenige Erzieherinnen mit guten Englischkenntnissen.', l: 2, ar: 'شولته: „Wir finden kaum Erzieherinnen, die selbst gut Englisch sprechen.“' },
            { nr: 30, typ: 'wer', t: 'Ein freiwilliges Angebot am Nachmittag wäre eine Lösung.', l: 0, ar: 'اقتراح المذيعة: „Vielleicht wäre ein Kompromiss möglich …“.' }
          ] }
      ]
    }
  }
);
