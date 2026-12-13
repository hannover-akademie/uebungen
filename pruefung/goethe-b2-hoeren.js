/* Goethe-Zertifikat B2 – Hören Teil 1–4 (Modell 1). Eigene Texte im Prüfungsformat. */
(window.HA_PRUEFUNG.teile).push(
  // ================================================================== HÖREN TEIL 1
  {
    id: 'h1', modul: 'Hören', nr: 1, ic: '🎧', farbe: 'h',
    name: 'Alltagsgespräche verstehen', name_ar: 'فهم أحاديث الحياة اليومية',
    dauer: 'circa 8 Minuten', umfang: '5 kurze Texte · je 2 Aufgaben · 1× hören', punkte: '10 von 30 Aufgaben',
    was: 'تسمع خمسة نصوص قصيرة من الحياة اليومية: أحاديث بين زملاء أو جيران أو أصدقاء، ورسائل على المجيب الآلي، وحوارات في المحلات. تسمع كل نص مرة واحدة فقط. لكل نص سؤالان: الأول صح أم خطأ (Richtig / Falsch)، والثاني اختيار من ثلاثة (a أو b أو c). قبل كل نص لديك وقت قصير لقراءة السؤالين. في البداية مثال محلول.',
    bewertung: [['Aufgaben 1–10', 'الأسئلة 1–10', 'كل إجابة صحيحة = نقطة واحدة من 30.', 10]],
    bewertung_hinweis: 'هذا الجزء ثلث الاستماع تقريبًا. لأنك تسمع مرة واحدة، فقراءة السؤالين قبل النص هي أهم خطوة.',
    schritte: [
      ['اقرأ السؤالين قبل النص', 'الجملة الأولى (R/F) تخبرك بالموضوع، والسؤال الثاني يخبرك بالتفصيل الذي تنتظره.'],
      ['استمع إلى النص كله', 'المتحدث يغيّر رأيه أحيانًا: «… aber dann doch …». الإجابة الصحيحة غالبًا في النهاية.'],
      ['احذر الكلمات المسموعة', 'الخيار الخاطئ يستعمل كلمة سمعتها، لكن في سياق آخر.'],
      ['قرّر فورًا وانتقل', 'لا تعود إلى النص السابق؛ النص التالي يبدأ بعد ثوانٍ.']
    ],
    zeitplan: [['15 Sek.', 'القراءة قبل كل نص'], ['≈ 1 Min.', 'الاستماع'], ['10 Sek.', 'القرار']],
    fallen: [
      'سماع الكلمة نفسها الموجودة في الخيار، مع أن المعنى مختلف («kürzer» ↔ «länger»).',
      'تغيير الرأي في الحوار: الشخص يرفض أولًا ثم يقبل، أو العكس.',
      'الخلط بين ما يقوله الشخص الأول وما يقوله الثاني.',
      'التفكير طويلًا في نص فات، فيضيع النص التالي.'
    ],
    redemittel: [
      { t: 'Signale im Gespräch · إشارات في الحوار', r: [['Schon, aber …', 'صحيح، لكن …'], ['Das bringt nichts.', 'هذا لا يفيد.'], ['Na gut, dann …', 'حسنًا إذن …'], ['Ach, daran gewöhnst du dich.', 'ستتعوّد على ذلك.']] },
      { t: 'Am Telefon und im Geschäft · في الهاتف والمحل', r: [['Es geht um Ihren Wagen.', 'الأمر يتعلق بسيارتك.'], ['Bitte rufen Sie mich kurz zurück.', 'من فضلك اتصل بي.'], ['Haben Sie den Kassenbon dabei?', 'هل معك إيصال الشراء؟'], ['Das Modell ist ausverkauft.', 'الموديل نفد.']] }
    ],
    aufgabe: {
      anweisung: 'Sie hören fünf Gespräche und Äußerungen. Sie hören jeden Text einmal. Zu jedem Text lösen Sie zwei Aufgaben.\nWählen Sie bei jeder Aufgabe die richtige Lösung. Lesen Sie jetzt das Beispiel. Dazu haben Sie 15 Sekunden Zeit.',
      texte: [
        { titel: 'Beispiel', max: 1, lines: [
          { s: 'w', n: 'Nadine', t: 'Na, wie war dein Wochenende in den Bergen?' },
          { s: 'w2', n: 'Petra', t: 'Wunderschön! Das Hotel war zwar ziemlich einfach, und beim Essen gab es jeden Abend dasselbe. Aber am Samstag sind wir sechs Stunden gewandert, bis ganz oben auf den Gipfel. Diese Aussicht! Dafür hat sich alles gelohnt.' },
          { s: 'w', n: 'Nadine', t: 'Das klingt toll. Da muss ich auch mal hin.' }
        ],
          beispiel: [
            { nr: '01', typ: 'rf', t: 'Die Frau berichtet von einem kurzen Urlaub.', l: 'R' },
            { nr: '02', t: 'Was hat der Frau am besten gefallen?', o: ['das Hotel', 'das Essen', 'die Wanderung'], l: 2 }
          ],
          items: [] },
        { titel: 'Text 1', max: 1, lines: [
          { s: 'w', n: 'Sandra', t: 'Hast du die Pläne schon gesehen? Nächsten Monat ziehen wir endlich in das neue Gebäude am Hafen.' },
          { s: 'm', n: 'Tobias', t: 'Ja, gestern bei der Teambesprechung. Von außen sieht es toll aus, und der Weg ist für mich sogar kürzer als jetzt.' },
          { s: 'w', n: 'Sandra', t: 'Und die großen Fenster! Endlich mehr Licht.' },
          { s: 'm', n: 'Tobias', t: 'Schon, aber hast du gesehen, dass dort niemand mehr einen eigenen Schreibtisch hat? Man muss sich jeden Morgen einen freien Platz suchen und abends alles wieder in einen Schrank räumen. Ich habe gern meine Fotos und meine Pflanze neben mir.' },
          { s: 'w', n: 'Sandra', t: 'Ach, daran gewöhnst du dich. Und die Räume sind viel größer als hier.' }
        ],
          items: [
            { nr: 1, typ: 'rf', t: 'Die Firma der beiden Personen zieht bald um.', l: 'R', ar: '«Nächsten Monat ziehen wir endlich in das neue Gebäude» = الشهر القادم ننتقل إلى المبنى الجديد.' },
            { nr: 2, typ: 'abc', t: 'Was stört den Mann am neuen Büro?', o: ['Es gibt keine festen Arbeitsplätze mehr.', 'Der Weg zur Arbeit ist länger.', 'Die Räume sind zu klein.'], l: 0, ar: '«niemand mehr einen eigenen Schreibtisch» = لا مكتب ثابتًا لأحد. الطريق «kürzer» (أقصر)، والغرف «viel größer» (أكبر).' }
          ] },
        { titel: 'Text 2', max: 1, lines: [
          { s: 'm', n: 'Werner Brandt', t: 'Guten Tag, Herr Yilmaz, hier ist Werner Brandt von der Autowerkstatt Brandt. Es geht um Ihren Wagen. Die Inspektion ist so weit erledigt, aber wir haben gesehen, dass die vorderen Bremsen ziemlich abgenutzt sind. Wir könnten sie gleich mitwechseln, das würde etwa 280 Euro zusätzlich kosten. Dann wäre das Auto morgen Mittag fertig. Wenn Sie das jetzt nicht machen lassen möchten, können Sie den Wagen heute ab 17 Uhr abholen. Bitte rufen Sie mich kurz zurück und sagen Sie mir, wie Sie sich entscheiden. Die Nummer ist 0511 47 38 20. Vielen Dank!' }
        ],
          items: [
            { nr: 3, typ: 'rf', t: 'Das Auto des Kunden ist bereits vollständig repariert.', l: 'F', ar: 'الفحص انتهى، لكن الفرامل لم تُغيَّر بعد. الورشة تنتظر قرار الزبون.' },
            { nr: 4, typ: 'abc', t: 'Was soll der Kunde tun?', o: ['heute noch in die Werkstatt kommen', 'zurückrufen und sich entscheiden', 'die Rechnung sofort bezahlen'], l: 1, ar: '«Bitte rufen Sie mich kurz zurück und sagen Sie mir, wie Sie sich entscheiden.»' }
          ] },
        { titel: 'Text 3', max: 1, lines: [
          { s: 'm', n: 'Herr Kowalski', t: 'Frau Schäfer, gut, dass ich Sie treffe! Wir wollen doch im Juni wieder ein Hoffest machen. Hätten Sie Lust mitzuhelfen?' },
          { s: 'w', n: 'Frau Schäfer', t: 'Gern! Letztes Jahr war es so schön. Was soll ich übernehmen?' },
          { s: 'm', n: 'Herr Kowalski', t: 'Die Getränke besorgt Familie Nowak, wie immer, und um die Musik kümmert sich mein Sohn. Aber es fehlt noch jemand, der die Einladungen schreibt und in die Briefkästen wirft. Sie haben doch so eine schöne Handschrift.' },
          { s: 'w', n: 'Frau Schäfer', t: 'Ach, das mache ich gern. Ich kann sie ja auch in den Hausflur hängen, damit es wirklich alle sehen.' }
        ],
          items: [
            { nr: 5, typ: 'rf', t: 'Die Nachbarn bereiten ein gemeinsames Fest vor.', l: 'R', ar: '«Wir wollen … wieder ein Hoffest machen» = نريد أن نقيم حفلة في الفناء مرة أخرى.' },
            { nr: 6, typ: 'abc', t: 'Worum soll sich die Frau kümmern?', o: ['um die Musik', 'um die Getränke', 'um die Einladungen'], l: 2, ar: 'المشروبات عند عائلة نوفاك، والموسيقى عند الابن. الناقص: شخص يكتب الدعوات.' }
          ] },
        { titel: 'Text 4', max: 1, lines: [
          { s: 'm', n: 'Ahmed', t: 'Weißt du, mein Abendkurs macht mir gerade überhaupt keinen Spaß mehr.' },
          { s: 'w', n: 'Lena', t: 'Wieso? Am Anfang warst du doch so begeistert.' },
          { s: 'm', n: 'Ahmed', t: 'Ja, die Lehrerin ist auch wirklich nett. Aber wir sind inzwischen 22 Leute, und viele haben vorher noch nie Deutsch gelernt. Wir wiederholen jede Woche die Grundlagen, und ich komme kaum noch zu Wort.' },
          { s: 'w', n: 'Lena', t: 'Hast du schon mal mit ihr darüber gesprochen?' },
          { s: 'm', n: 'Ahmed', t: 'Das bringt nichts, sie kann ja nichts dafür. Ich habe mich schon nach einem anderen Kurs erkundigt. Ab März gibt es einen Kurs für Fortgeschrittene am Samstagvormittag. Da melde ich mich morgen an.' }
        ],
          items: [
            { nr: 7, typ: 'rf', t: 'Der Mann ist mit seiner Lehrerin unzufrieden.', l: 'F', ar: '«die Lehrerin ist auch wirklich nett» و«sie kann ja nichts dafür». المشكلة في عدد المشاركين ومستواهم.' },
            { nr: 8, typ: 'abc', t: 'Was will der Mann jetzt machen?', o: ['in einen anderen Kurs wechseln', 'mit der Lehrerin sprechen', 'allein zu Hause weiterlernen'], l: 0, ar: '«Ab März gibt es einen Kurs für Fortgeschrittene … Da melde ich mich morgen an.» والحديث مع المعلمة: «Das bringt nichts».' }
          ] },
        { titel: 'Text 5', max: 1, lines: [
          { s: 'w', n: 'Kundin', t: 'Guten Tag. Ich habe vor zwei Wochen diesen Wasserkocher bei Ihnen gekauft, und jetzt schaltet er sich nicht mehr aus. Ich hätte gern einen neuen.' },
          { s: 'w2', n: 'Verkäuferin', t: 'Oh, das tut mir leid. Haben Sie den Kassenbon dabei?' },
          { s: 'w', n: 'Kundin', t: 'Ja, hier.' },
          { s: 'w2', n: 'Verkäuferin', t: 'Danke. Leider ist genau dieses Modell gerade ausverkauft, die nächste Lieferung kommt erst in drei Wochen. Ich kann Ihnen aber einen Gutschein über den Kaufpreis geben. Dann können Sie sich etwas anderes aussuchen.' },
          { s: 'w', n: 'Kundin', t: 'Hm, eigentlich mochte ich genau diesen. Na gut, dann schaue ich mich mal um. Vielleicht gibt es ja einen ähnlichen in einer anderen Farbe.' }
        ],
          items: [
            { nr: 9, typ: 'rf', t: 'Die Kundin möchte ihr Geld zurückhaben.', l: 'F', ar: 'تريد جهازًا جديدًا: «Ich hätte gern einen neuen.» لم تطلب استرداد المال.' },
            { nr: 10, typ: 'abc', t: 'Was bietet die Verkäuferin an?', o: ['einen Gutschein', 'eine kostenlose Reparatur', 'sofort ein neues Gerät desselben Modells'], l: 0, ar: '«Ich kann Ihnen aber einen Gutschein über den Kaufpreis geben.» الموديل نفسه نفد.' }
          ] }
      ]
    }
  },

  // ================================================================== HÖREN TEIL 2
  {
    id: 'h2', modul: 'Hören', nr: 2, ic: '🎧', farbe: 'h',
    name: 'Informationen verstehen: Radiointerview', name_ar: 'فهم المعلومات: مقابلة إذاعية',
    dauer: 'circa 10 Minuten', umfang: '1 Interview · 6 Aufgaben a/b/c · 2× hören', punkte: '6 von 30 Aufgaben',
    was: 'تسمع مقابلة إذاعية مع شخص يتكلم عن عمله أو مشروعه أو تجربته. تسمع المقابلة مرتين. أمامك ستة أسئلة بترتيب المقابلة، ولكل سؤال ثلاثة خيارات (a أو b أو c). قبل الاستماع لديك 90 ثانية لقراءة الأسئلة.',
    bewertung: [['Aufgaben 11–16', 'الأسئلة 11–16', 'كل إجابة صحيحة = نقطة واحدة من 30.', 6]],
    bewertung_hinweis: 'لأنك تسمع مرتين: في المرة الأولى أجب عمّا تستطيع، وفي الثانية تحقّق من الباقي.',
    schritte: [
      ['اقرأ الأسئلة في 90 ثانية', 'ضع خطًّا تحت كلمة السؤال: wie? wann? warum? was plant …?'],
      ['الاستماع الأول', 'كل سؤال يقابله سؤال من المذيع في المقابلة تقريبًا. انتبه عندما يبدأ سؤال جديد.'],
      ['الاستماع الثاني', 'تحقّق من الإجابات غير المؤكدة. الخيار الصحيح يقول المعنى بكلمات أخرى.'],
      ['راجع', 'هل اخترت إجابة لكل سؤال؟']
    ],
    zeitplan: [['1,5 Min.', 'قراءة الأسئلة'], ['≈ 4 Min.', 'الاستماع الأول'], ['≈ 4 Min.', 'الاستماع الثاني']],
    fallen: [
      'الخيار يذكر شيئًا قاله المتحدث فعلًا، لكن عن سؤال آخر.',
      '«nicht sofort» و«erst als …»: الترتيب الزمني مهم.',
      'رأي شائع يذكره المذيع («Viele Leute denken …») ثم يصحّحه الضيف.'
    ],
    redemittel: [
      { t: 'Im Interview · في المقابلة', r: [['Wie kommt man auf so eine Idee?', 'كيف تخطر لك فكرة كهذه؟'], ['Eigentlich durch Zufall.', 'في الحقيقة بالصدفة.'], ['Das ist ein weit verbreiteter Irrtum.', 'هذا خطأ شائع.'], ['Erst als …, habe ich …', 'لم … إلا عندما …']] },
      { t: 'Gründe und Pläne · الأسباب والخطط', r: [['den Schritt wagen', 'يجرؤ على الخطوة'], ['Für … ist das auch Werbung.', 'هذا دعاية لـ … أيضًا.'], ['Ich möchte mehr mit … machen.', 'أريد أن أعمل أكثر مع …'], ['Im Herbst startet ein Projekt.', 'في الخريف يبدأ مشروع.']] }
    ],
    aufgabe: {
      anweisung: 'Sie hören im Radio ein Interview mit einer Imkerin. Sie hören den Text zweimal. Wählen Sie bei jeder Aufgabe die richtige Lösung.\nLesen Sie jetzt die Aufgaben 11 bis 16. Dazu haben Sie 90 Sekunden Zeit.',
      texte: [
        { titel: 'Radiointerview: Bienen auf dem Dach', max: 2, lines: [
          { s: 'm', n: 'Moderator', t: 'Herzlich willkommen zu unserer Sendung „Menschen und Berufe“. Mein Gast heute ist Clara Weiß. Sie hält Bienen, und zwar nicht auf dem Land, sondern mitten in Frankfurt, auf den Dächern von Bürohäusern. Frau Weiß, wie kommt man auf so eine Idee?' },
          { s: 'w', n: 'Clara Weiß', t: 'Eigentlich durch Zufall. Ich habe zehn Jahre als Bankkauffrau gearbeitet, und unser Gebäude hatte eine große Dachterrasse, die niemand genutzt hat. Ein Kollege hat im Scherz gesagt, da oben könnte man doch Bienen halten. Ich habe dann einen Imkerkurs gemacht, eigentlich nur aus Neugier. Aber nach dem ersten Sommer wusste ich: Das ist es, was ich machen will.' },
          { s: 'm', n: 'Moderator', t: 'Und dann haben Sie Ihren Job gekündigt?' },
          { s: 'w', n: 'Clara Weiß', t: 'Nicht sofort. Zwei Jahre lang habe ich beides gemacht: tagsüber die Bank, abends und am Wochenende die Bienen. Erst als ich gemerkt habe, dass sich Firmen wirklich für das Projekt interessieren, habe ich den Schritt gewagt. Heute betreue ich vierzig Bienenvölker auf zwölf Dächern.' },
          { s: 'm', n: 'Moderator', t: 'Die Firmen bezahlen Sie also dafür?' },
          { s: 'w', n: 'Clara Weiß', t: 'Genau. Die Unternehmen mieten die Bienen sozusagen bei mir. Ich stelle die Kästen auf, kümmere mich das ganze Jahr um die Völker, und die Firma bekommt den Honig mit einem eigenen Etikett. Viele verschenken ihn an ihre Kunden. Für die Firmen ist das natürlich auch Werbung: Sie zeigen, dass ihnen die Umwelt wichtig ist.' },
          { s: 'm', n: 'Moderator', t: 'Viele Leute denken ja, dass Bienen in der Stadt gar nicht überleben können. Ist die Luft dort nicht zu schlecht?' },
          { s: 'w', n: 'Clara Weiß', t: 'Das ist ein weit verbreiteter Irrtum. Stadtbienen geht es oft sogar besser als Bienen auf dem Land. Auf den Feldern wird häufig gespritzt, und oft wächst dort kilometerweit nur eine einzige Pflanzenart. In der Stadt dagegen gibt es Parks, Gärten, Balkone und Bäume an den Straßen. Da finden die Bienen von März bis Oktober immer etwas. Und der Honig wird regelmäßig untersucht. Schadstoffe hat man bisher nicht gefunden.' },
          { s: 'm', n: 'Moderator', t: 'Haben die Leute in den Büros keine Angst, gestochen zu werden?' },
          { s: 'w', n: 'Clara Weiß', t: 'Am Anfang schon. Deshalb mache ich in jeder Firma zuerst eine Informationsveranstaltung. Ich erkläre, wie ein Bienenvolk lebt und dass Bienen nur stechen, wenn sie sich bedroht fühlen. Inzwischen kommen die Leute in der Mittagspause aufs Dach und schauen zu. Einige haben sogar selbst mit dem Imkern angefangen.' },
          { s: 'm', n: 'Moderator', t: 'Was ist das Schwierigste an Ihrem Beruf?' },
          { s: 'w', n: 'Clara Weiß', t: 'Ehrlich gesagt das Wetter. Ein verregneter Frühling kann die halbe Ernte kosten. Letztes Jahr hatte ich nur halb so viel Honig wie sonst. Und körperlich ist es auch anstrengend: Ein voller Honigkasten wiegt bis zu fünfundzwanzig Kilo, und den muss ich manchmal über enge Treppen tragen.' },
          { s: 'm', n: 'Moderator', t: 'Und wie geht es weiter?' },
          { s: 'w', n: 'Clara Weiß', t: 'Ich möchte mehr mit Schulen machen. Kinder sind unglaublich neugierig. Wenn sie einmal eine Wabe in der Hand hatten, verstehen sie, warum Bienen so wichtig für unsere Ernährung sind. Im Herbst startet ein Projekt mit drei Grundschulen.' },
          { s: 'm', n: 'Moderator', t: 'Frau Weiß, vielen Dank für das Gespräch.' }
        ],
          items: [
            { nr: 11, typ: 'abc', t: 'Wie ist Clara Weiß zum Imkern gekommen?', o: ['Sie hatte schon als Kind Bienen.', 'Durch eine Bemerkung eines Kollegen.', 'Ihre Bank hat ihr einen Kurs bezahlt.'], l: 1, ar: '«Ein Kollege hat im Scherz gesagt, da oben könnte man doch Bienen halten.» = زميل قالها مازحًا.' },
            { nr: 12, typ: 'abc', t: 'Wann hat sie ihre Stelle bei der Bank aufgegeben?', o: ['direkt nach dem Imkerkurs', 'als sie merkte, dass Firmen Interesse hatten', 'nach zehn Jahren Imkerei'], l: 1, ar: '«Nicht sofort … Erst als ich gemerkt habe, dass sich Firmen wirklich für das Projekt interessieren …». العشر سنوات كانت في البنك.' },
            { nr: 13, typ: 'abc', t: 'Was bekommen die Firmen?', o: ['Honig mit eigenem Etikett', 'einen Teil des Gewinns', 'kostenlose Imkerkurse'], l: 0, ar: '«die Firma bekommt den Honig mit einem eigenen Etikett».' },
            { nr: 14, typ: 'abc', t: 'Warum geht es Bienen in der Stadt oft gut?', o: ['Weil die Luft dort sauberer ist als auf dem Land.', 'Weil sie im Winter gefüttert werden.', 'Weil sie dort viele verschiedene Pflanzen finden.'], l: 2, ar: 'الحدائق والشرفات والأشجار = نباتات متنوعة طوال الموسم. لم تقل إن الهواء أنظف.' },
            { nr: 15, typ: 'abc', t: 'Wie verringert sie die Angst der Mitarbeitenden?', o: ['durch Informationen über Bienen', 'durch Schutzkleidung für alle', 'indem sie die Kästen weit weg aufstellt'], l: 0, ar: '«Deshalb mache ich in jeder Firma zuerst eine Informationsveranstaltung.» = جلسة معلومات.' },
            { nr: 16, typ: 'abc', t: 'Was plant Clara Weiß?', o: ['mehr Bienenvölker auf weiteren Dächern', 'einen eigenen Honigladen', 'Projekte mit Schulkindern'], l: 2, ar: '«Ich möchte mehr mit Schulen machen … Im Herbst startet ein Projekt mit drei Grundschulen.»' }
          ] }
      ]
    }
  },

  // ================================================================== HÖREN TEIL 3
  {
    id: 'h3', modul: 'Hören', nr: 3, ic: '🎧', farbe: 'h',
    name: 'Aussagen verstehen: Wer sagt was?', name_ar: 'فهم الأقوال: من قال ماذا؟',
    dauer: 'circa 10 Minuten', umfang: '1 Diskussion · 3 Personen · 6 Aussagen · 1× hören', punkte: '6 von 30 Aufgaben',
    was: 'تسمع نقاشًا في الراديو بين مذيعة وضيفين حول موضوع فيه آراء مختلفة. تسمع النقاش مرة واحدة فقط. أمامك ست عبارات، وتقرّر لكل عبارة: مَن قالها؟ المذيعة (a) أم الضيف الأول (b) أم الضيف الثاني (c)؟ العبارات لا تكرّر كلام المتحدث حرفيًّا، بل تلخّص معناه. قبل الاستماع لديك 90 ثانية للقراءة.',
    bewertung: [['Aufgaben 17–22', 'الأسئلة 17–22', 'كل إجابة صحيحة = نقطة واحدة من 30.', 6]],
    bewertung_hinweis: 'هذا أصعب أجزاء الاستماع لأنك تسمع مرة واحدة وثلاثة أصوات. تعرّف على الأصوات في الدقيقة الأولى: المذيعة تقدّم الضيفين بالاسم والمهنة.',
    schritte: [
      ['اقرأ العبارات واحفظ الأسماء', 'من الضيفان؟ ما مهنة كل منهما؟ غالبًا تعرف موقف كل منهما من مهنته.'],
      ['تعرّف على الأصوات في البداية', 'المذيعة تسأل وتلخّص، والضيفان يردّان. لاحظ الفرق بين الصوتين.'],
      ['العبارات بترتيب النقاش تقريبًا', 'عندما تسمع فكرة العبارة، اختر الشخص فورًا وانتقل.'],
      ['انتبه إلى الموافقة', '«Da gebe ich Ihnen sogar recht» = شخص يوافق الآخر. العبارة قد تكون له هو، لا للآخر.']
    ],
    zeitplan: [['1,5 Min.', 'قراءة العبارات'], ['≈ 5 Min.', 'الاستماع مرة واحدة'], ['30 Sek.', 'المراجعة']],
    fallen: [
      'نسب العبارة إلى من بدأ الموضوع، لا إلى من قال الفكرة فعلًا.',
      'المذيعة لها رأي أحيانًا (اقتراح حلّ وسط مثلًا)، فلا تستبعدها.',
      'الضيف يوافق خصمه في نقطة واحدة، فيبدو أنه غيّر رأيه كله.'
    ],
    redemittel: [
      { t: 'In Diskussionen · في النقاشات', r: [['Sie sehen das anders?', 'ترى ذلك بشكل مختلف؟'], ['Planen ist das eine, …', 'التخطيط شيء، و…'], ['Über … kann man reden.', 'يمكن أن نتناقش في …'], ['Da gebe ich Ihnen sogar recht.', 'في هذا أوافقك فعلًا.']] },
      { t: 'Vorschläge und Bedenken · الاقتراحات والتحفّظات', r: [['Ich würde vorschlagen, erst … und dann …', 'أقترح أولًا … ثم …'], ['Diese Sorge verstehe ich.', 'أفهم هذا القلق.'], ['Ich hoffe nur, dass …', 'أتمنى فقط أن …'], ['nicht umgekehrt', 'لا العكس']] }
    ],
    aufgabe: {
      anweisung: 'Sie hören eine Diskussion im Radio. Sie hören den Text einmal. Wählen Sie bei jeder Aufgabe: Wer sagt was?\nLesen Sie jetzt die Aussagen 17 bis 22. Dazu haben Sie 90 Sekunden Zeit.',
      kontext: 'Thema: Soll die Altstadt autofrei werden?',
      personen: ['die Moderatorin', 'Hanna Kern, Stadtplanerin', 'Uwe Albers, Einzelhändler'],
      beispiel: { nr: 0, t: 'Die Innenstadt ist heute weniger belebt als früher.', l: 0 },
      texte: [
        { titel: 'Radiodiskussion: Stadtgespräch', max: 1, lines: [
          { s: 'w', n: 'Moderatorin', t: 'Willkommen zu unserer Sendung „Stadtgespräch“. Unsere Innenstadt hat sich in den letzten zehn Jahren stark verändert: Viele Geschäfte haben geschlossen, und an manchen Tagen ist die Fußgängerzone fast leer. Jetzt schlägt die Stadtverwaltung vor, die gesamte Altstadt bis 2028 für Autos zu sperren. Darüber diskutiere ich mit Hanna Kern, Stadtplanerin, und mit Uwe Albers, der in der Altstadt ein Schuhgeschäft führt. Frau Kern, warum soll die Altstadt autofrei werden?' },
          { s: 'w2', n: 'Hanna Kern', t: 'Weil wir die Innenstadt wieder zu einem Ort machen wollen, an dem man sich gern aufhält. Im Moment gehört der meiste Platz parkenden Autos. Wenn wir diese Flächen freigeben, entsteht Raum für Bänke, Bäume und Spielplätze. Städte wie Kopenhagen oder Gent haben gezeigt, dass danach mehr Menschen ins Zentrum kommen, nicht weniger.' },
          { s: 'w', n: 'Moderatorin', t: 'Herr Albers, Sie sehen das anders?' },
          { s: 'm', n: 'Uwe Albers', t: 'Ich habe nichts gegen Bäume und Bänke. Aber ein großer Teil meiner Kundschaft kommt aus den Dörfern rund um die Stadt. Die Busse fahren dort abends und am Wochenende kaum. Wenn diese Leute nicht mehr in die Nähe meines Geschäfts fahren können, kaufen sie eben online. Und dann schließt der nächste Laden.' },
          { s: 'w2', n: 'Hanna Kern', t: 'Diese Sorge verstehe ich. Deshalb sollen am Rand der Altstadt drei neue Parkhäuser gebaut werden. Von dort ist man in höchstens fünf Minuten zu Fuß im Zentrum. Außerdem sollen die Busse aus dem Umland häufiger fahren.' },
          { s: 'm', n: 'Uwe Albers', t: 'Planen ist das eine. Ich höre seit zwanzig Jahren, dass die Busverbindungen besser werden sollen. Passiert ist wenig. Ich würde vorschlagen, erst die Parkhäuser und die Busverbindungen zu schaffen und dann die Straßen zu sperren, nicht umgekehrt.' },
          { s: 'w', n: 'Moderatorin', t: 'Das klingt doch nach einem vernünftigen Kompromiss, oder, Frau Kern?' },
          { s: 'w2', n: 'Hanna Kern', t: 'Über die Reihenfolge kann man reden, das stimmt. Aber wir dürfen nicht noch einmal zehn Jahre warten. Außerdem kaufen die Menschen ja nicht wegen der Autos online, sondern weil es bequem ist. Die Innenstadt muss etwas bieten, was das Internet nicht kann: Erlebnisse, Begegnungen, Atmosphäre.' },
          { s: 'm', n: 'Uwe Albers', t: 'Da gebe ich Ihnen sogar recht. Wir Händler müssen uns auch selbst etwas einfallen lassen. Ich biete zum Beispiel inzwischen einen Lieferservice an: Wer bei mir einkauft und nicht alles tragen möchte, bekommt die Ware noch am selben Tag nach Hause gebracht.' },
          { s: 'w', n: 'Moderatorin', t: 'Welche Rolle spielen die Bürgerinnen und Bürger bei der Planung?' },
          { s: 'w2', n: 'Hanna Kern', t: 'Eine ganz zentrale. Im Frühjahr bieten wir Workshops an, in denen jede und jeder Vorschläge machen kann. Eine autofreie Altstadt funktioniert nur, wenn die Menschen, die dort wohnen und arbeiten, sie mitgestalten.' },
          { s: 'm', n: 'Uwe Albers', t: 'Das finde ich gut. Ich hoffe nur, dass die Vorschläge der Geschäftsleute auch wirklich gehört werden und die Entscheidung nicht schon längst feststeht.' },
          { s: 'w', n: 'Moderatorin', t: 'Vielen Dank Ihnen beiden. Und Sie, liebe Hörerinnen und Hörer, schreiben uns gern Ihre Meinung.' }
        ],
          items: [
            { nr: 17, typ: 'wer', t: 'In anderen Städten hat sich das Modell bereits bewährt.', l: 1, ar: 'هانا كيرن: «Städte wie Kopenhagen oder Gent haben gezeigt, dass danach mehr Menschen ins Zentrum kommen».' },
            { nr: 18, typ: 'wer', t: 'Viele Kunden sind auf das Auto angewiesen, weil kaum Busse fahren.', l: 2, ar: 'أوفه ألبرس: زبائنه من القرى، و«Die Busse fahren dort abends und am Wochenende kaum».' },
            { nr: 19, typ: 'wer', t: 'Man sollte die Reihenfolge der Maßnahmen ändern.', l: 2, ar: 'ألبرس: «erst die Parkhäuser … und dann die Straßen zu sperren, nicht umgekehrt».' },
            { nr: 20, typ: 'wer', t: 'Ein Mittelweg erscheint sinnvoll.', l: 0, ar: 'المذيعة: «Das klingt doch nach einem vernünftigen Kompromiss». كيرن تقول بعدها فقط «Über die Reihenfolge kann man reden».' },
            { nr: 21, typ: 'wer', t: 'Auch die Geschäftsleute müssen neue Ideen entwickeln.', l: 2, ar: 'ألبرس: «Wir Händler müssen uns auch selbst etwas einfallen lassen» ومثال خدمة التوصيل.' },
            { nr: 22, typ: 'wer', t: 'Die Bevölkerung soll an der Planung beteiligt werden.', l: 1, ar: 'كيرن: ورش عمل في الربيع، و«wenn die Menschen … sie mitgestalten». ألبرس يوافق فقط ويضيف أمنية.' }
          ] }
      ]
    }
  },

  // ================================================================== HÖREN TEIL 4
  {
    id: 'h4', modul: 'Hören', nr: 4, ic: '🎧', farbe: 'h',
    name: 'Vorträge verstehen', name_ar: 'فهم المحاضرات',
    dauer: 'circa 12 Minuten', umfang: '1 Vortrag · 8 Aufgaben a/b/c · 2× hören', punkte: '8 von 30 Aufgaben',
    was: 'تسمع محاضرة قصيرة (نحو 5 دقائق) يلقيها خبير أو خبيرة عن موضوع علمي أو اجتماعي، مثلًا في الجامعة الشعبية (Volkshochschule). تسمع المحاضرة مرتين. أمامك ثمانية أسئلة بترتيب المحاضرة، ولكل سؤال ثلاثة خيارات. قبل الاستماع لديك 90 ثانية للقراءة.',
    bewertung: [['Aufgaben 23–30', 'الأسئلة 23–30', 'كل إجابة صحيحة = نقطة واحدة من 30.', 8]],
    bewertung_hinweis: 'هذا أكبر جزء في الاستماع (8 أسئلة). المحاضرة منظمة: مقدمة، ثم «أولًا، ثانيًا، ثالثًا»، ثم خاتمة. استعمل هذه الإشارات لتعرف أين أنت.',
    schritte: [
      ['اقرأ الأسئلة الثمانية في 90 ثانية', 'ضع خطًّا تحت الكلمة الأساسية في كل سؤال.'],
      ['استمع إلى إشارات التنظيم', '«Zunächst … Ein zweiter wichtiger Punkt … Drittens … Zum Schluss …» = ستعرف أي سؤال جاء دوره.'],
      ['الاستماع الأول: أجب عمّا تستطيع', 'لا تتوقف عند سؤال صعب؛ ستسمع مرة ثانية.'],
      ['الاستماع الثاني: تحقّق', 'انتبه خاصة إلى الجمل التي يصحّح فيها المحاضر رأيًا شائعًا.']
    ],
    zeitplan: [['1,5 Min.', 'قراءة الأسئلة'], ['≈ 5 Min.', 'الاستماع الأول'], ['≈ 5 Min.', 'الاستماع الثاني']],
    fallen: [
      'المحاضر يذكر رأيًا شائعًا ثم يقول «Das ist leider ein Irrtum»: الرأي الشائع هو الخيار الخاطئ.',
      'رقم يُذكر في المحاضرة (21 يومًا) لكن المحاضر ينفيه.',
      'الخيار صحيح منطقيًّا لكن المحاضر لم يقله.'
    ],
    redemittel: [
      { t: 'Aufbau eines Vortrags · بنية المحاضرة', r: [['Zunächst eine überraschende Zahl: …', 'أولًا رقم مفاجئ: …'], ['Ein zweiter wichtiger Punkt: …', 'نقطة مهمة ثانية: …'], ['Drittens: …', 'ثالثًا: …'], ['Zum Schluss ein persönlicher Tipp: …', 'في الختام نصيحة شخصية: …']] },
      { t: 'Wissen und Irrtum · المعرفة والخطأ', r: [['Das ist leider ein Irrtum.', 'هذا للأسف خطأ.'], ['Diese Zahl ist wissenschaftlich nicht belegt.', 'هذا الرقم غير مثبت علميًّا.'], ['Eine Studie kam zu dem Ergebnis, dass …', 'توصّلت دراسة إلى أنّ …'], ['im Durchschnitt', 'في المتوسط']] }
    ],
    aufgabe: {
      anweisung: 'Sie hören einen Vortrag. Der Redner spricht über Gewohnheiten. Sie hören den Text zweimal. Wählen Sie bei jeder Aufgabe die richtige Lösung.\nLesen Sie jetzt die Aufgaben 23 bis 30. Dazu haben Sie 90 Sekunden Zeit.',
      texte: [
        { titel: 'Vortrag: Warum wir unsere Gewohnheiten so schwer ändern', max: 2, lines: [
          { s: 'm', n: 'Stefan Roth', t: 'Guten Abend, meine Damen und Herren, und herzlich willkommen zu unserem Vortragsabend hier in der Volkshochschule. Mein Name ist Stefan Roth. Ich bin Psychologe und beschäftige mich seit vielen Jahren mit der Frage, warum es uns so schwerfällt, Gewohnheiten zu ändern. Wahrscheinlich kennen Sie das selbst: Im Januar nehmen wir uns vor, mehr Sport zu treiben oder weniger Zeit am Handy zu verbringen, und spätestens im Februar ist alles wieder wie vorher.' },
          { s: 'm', n: 'Stefan Roth', t: 'Zunächst eine überraschende Zahl: Etwa vierzig Prozent unserer täglichen Handlungen sind keine bewussten Entscheidungen, sondern Gewohnheiten. Wir putzen uns die Zähne, nehmen denselben Weg zur Arbeit oder greifen in der Pause zum Handy, meistens, ohne darüber nachzudenken. Das ist übrigens kein Fehler unseres Gehirns, sondern eine sehr nützliche Fähigkeit. Würden wir jede Kleinigkeit neu überlegen, wären wir am Abend völlig erschöpft.' },
          { s: 'm', n: 'Stefan Roth', t: 'Wie entsteht nun eine Gewohnheit? Die Forschung beschreibt drei Schritte. Am Anfang steht ein Auslöser, zum Beispiel ein bestimmter Ort, eine Uhrzeit oder ein Gefühl wie Langeweile. Darauf folgt die Handlung selbst, und am Ende steht eine Belohnung: ein gutes Gefühl, eine kleine Pause, etwas Süßes. Je öfter dieser Kreislauf abläuft, desto automatischer wird er.' },
          { s: 'm', n: 'Stefan Roth', t: 'Viele Menschen glauben, dass man eine schlechte Gewohnheit vor allem mit Willenskraft besiegt. Das ist leider ein Irrtum. Willenskraft ist wie ein Muskel, der im Laufe des Tages müde wird. Deshalb essen wir abends mehr Süßigkeiten als morgens. Viel erfolgreicher ist es, die Umgebung zu verändern. Wer weniger am Handy sein möchte, sollte es zum Beispiel nicht neben das Bett legen, sondern in einen anderen Raum. Wer mehr Obst essen will, stellt eine Schale gut sichtbar auf den Tisch und versteckt die Kekse im obersten Schrank.' },
          { s: 'm', n: 'Stefan Roth', t: 'Ein zweiter wichtiger Punkt: Eine Gewohnheit lässt sich kaum einfach löschen. Man kann sie aber durch eine andere ersetzen. Wenn Sie in der Pause aus Langeweile zum Handy greifen, dann bleibt der Auslöser, also die Langeweile, ja bestehen. Suchen Sie sich deshalb eine andere Handlung, die ebenfalls belohnt, zum Beispiel einen kurzen Spaziergang um das Gebäude oder ein Gespräch mit einer Kollegin.' },
          { s: 'm', n: 'Stefan Roth', t: 'Drittens: Fangen Sie klein an. Wer noch nie Sport getrieben hat und sich vornimmt, jeden Morgen eine Stunde zu joggen, gibt meistens nach wenigen Tagen auf. Besser ist es, mit fünf Minuten zu beginnen. Das klingt lächerlich wenig, aber zunächst geht es nur darum, dass die Handlung regelmäßig stattfindet. Die Dauer kann man später steigern.' },
          { s: 'm', n: 'Stefan Roth', t: 'Und wie lange dauert es, bis eine neue Gewohnheit sitzt? In Ratgebern liest man oft von einundzwanzig Tagen. Diese Zahl ist aber wissenschaftlich nicht belegt. Eine Studie aus London kam zu dem Ergebnis, dass es im Durchschnitt etwa zwei Monate dauert, bei manchen Menschen auch deutlich länger. Eine gute Nachricht hatte diese Studie aber auch: Wer einmal einen Tag auslässt, muss nicht von vorn beginnen. Einzelne Ausnahmen schaden kaum.' },
          { s: 'm', n: 'Stefan Roth', t: 'Zum Schluss ein persönlicher Tipp: Erzählen Sie anderen von Ihrem Vorhaben, oder suchen Sie sich jemanden, der mitmacht. Wenn wir wissen, dass eine Freundin am Montagmorgen auf uns wartet, bleiben wir viel eher dabei, als wenn wir uns nur selbst etwas versprochen haben. Ich danke Ihnen für Ihre Aufmerksamkeit und freue mich jetzt auf Ihre Fragen.' }
        ],
          items: [
            { nr: 23, typ: 'abc', t: 'Was sagt der Redner über gute Vorsätze im Januar?', o: ['Die meisten Menschen halten sie das ganze Jahr ein.', 'Sie werden oft schnell wieder aufgegeben.', 'Sie betreffen vor allem den Sport.'], l: 1, ar: '«spätestens im Februar ist alles wieder wie vorher» = في فبراير يعود كل شيء كما كان.' },
            { nr: 24, typ: 'abc', t: 'Dass viele Handlungen automatisch ablaufen, …', o: ['ist eine Schwäche des Gehirns.', 'betrifft nur unwichtige Dinge.', 'erleichtert uns den Alltag.'], l: 2, ar: '«kein Fehler unseres Gehirns, sondern eine sehr nützliche Fähigkeit … sonst wären wir am Abend völlig erschöpft».' },
            { nr: 25, typ: 'abc', t: 'Am Anfang einer Gewohnheit steht …', o: ['eine Belohnung.', 'eine bewusste Entscheidung.', 'ein Auslöser wie ein Ort oder ein Gefühl.'], l: 2, ar: '«Am Anfang steht ein Auslöser, zum Beispiel ein bestimmter Ort … oder ein Gefühl». المكافأة في النهاية.' },
            { nr: 26, typ: 'abc', t: 'Was empfiehlt der Redner statt Willenskraft?', o: ['die eigene Umgebung zu verändern', 'sich jeden Abend zu belohnen', 'ganz auf Süßigkeiten zu verzichten'], l: 0, ar: '«Viel erfolgreicher ist es, die Umgebung zu verändern» ومثال الهاتف في غرفة أخرى.' },
            { nr: 27, typ: 'abc', t: 'Eine unerwünschte Gewohnheit sollte man …', o: ['einfach vergessen.', 'durch eine andere Handlung ersetzen.', 'mit viel Disziplin unterdrücken.'], l: 1, ar: '«Eine Gewohnheit lässt sich kaum einfach löschen. Man kann sie aber durch eine andere ersetzen.»' },
            { nr: 28, typ: 'abc', t: 'Wer mit Sport anfangen möchte, sollte …', o: ['sofort jeden Tag eine Stunde trainieren.', 'zuerst nur wenige Minuten trainieren.', 'sich einen Trainer suchen.'], l: 1, ar: '«Besser ist es, mit fünf Minuten zu beginnen.» المهم الانتظام لا المدة.' },
            { nr: 29, typ: 'abc', t: 'Die Studie aus London zeigt, dass …', o: ['eine neue Gewohnheit nach 21 Tagen sitzt.', 'man nach einem ausgelassenen Tag neu beginnen muss.', 'es oft länger dauert, als Ratgeber behaupten.'], l: 2, ar: 'في المتوسط شهران، لا 21 يومًا. و«Wer einmal einen Tag auslässt, muss nicht von vorn beginnen» تنفي الخيار b.' },
            { nr: 30, typ: 'abc', t: 'Zum Schluss rät der Redner, …', o: ['andere Menschen einzubeziehen.', 'sich selbst ein Versprechen zu geben.', 'immer an einem Montag zu beginnen.'], l: 0, ar: '«Erzählen Sie anderen von Ihrem Vorhaben, oder suchen Sie sich jemanden, der mitmacht.» الوعد للنفس وحده أضعف.' }
          ] }
      ]
    }
  }
);
