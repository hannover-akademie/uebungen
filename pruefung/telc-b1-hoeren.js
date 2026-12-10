/* telc Deutsch B1 – Hörverstehen Teil 1–3 (Modell 1). Eigene Texte im Prüfungsformat. */
(window.HA_PRUEFUNG.teile).push(
  // ================================================================== HÖREN TEIL 1
  {
    id: 'h1', modul: 'Hörverstehen', nr: 1, ic: '🎧', farbe: 'h', punkteJe: 5,
    name: 'Globalverstehen: Nachrichten', name_ar: 'الفهم العام: نشرة أخبار',
    dauer: 'circa 5 Minuten', umfang: '5 kurze Texte · 1× hören', punkte: '25 Punkte (5 je Aufgabe)',
    was: 'تسمع خمسة أخبار قصيرة من الراديو، كل خبر مرة واحدة فقط. لكل خبر جملة واحدة، وتقرّر: هل هي صحيحة (Richtig) أم خاطئة (Falsch)؟ المطلوب هنا الفهم العام: ما الفكرة الأساسية في الخبر؟',
    bewertung: [['Aufgaben 41–45', 'الأسئلة 41–45', 'كل إجابة صحيحة = 5 نقاط.', 25]],
    bewertung_hinweis: 'لأنك تسمع مرة واحدة فقط، فقراءة الجمل قبل الاستماع هي أهم خطوة في هذا الجزء.',
    schritte: [
      ['اقرأ الجمل الخمس قبل الاستماع', 'لديك وقت قصير قبل كل نص. ضع خطًّا تحت الكلمة الأهم: weniger Züge؟ sonnig؟ kostenlos؟'],
      ['استمع إلى الفكرة الأساسية', 'لا تحاول أن تفهم كل كلمة. اسأل: ما الخبر؟ هل ما زال الأمر كما في الجملة؟'],
      ['قرّر فورًا', 'لا وقت للتفكير الطويل. ضع علامتك مباشرة بعد النص، ثم اقرأ الجملة التالية.'],
      ['خمّن إذا لم تفهم', 'لا يوجد خصم على الخطأ، فلا تترك أي سؤال دون إجابة.']
    ],
    zeitplan: [['30 Sek.', 'قراءة الجمل'], ['≈ 4 Min.', 'الاستماع'], ['30 Sek.', 'المراجعة']],
    fallen: [
      'الكلمة نفسها في الجملة وفي النص لا تعني أن الجملة صحيحة: انتبه إلى nicht و kein و erst و wieder.',
      'الأرقام والأيام: «morgen» أو «am Wochenende»؟ «ab Montag» أو «bis Montag»؟',
      'إضاعة الوقت في نص فائت بدل التركيز على النص التالي.'
    ],
    redemittel: [
      { t: 'Typisch in Nachrichten · كلمات الأخبار', r: [['Wie … mitteilte, …', 'كما أعلن …'], ['Grund dafür ist …', 'والسبب في ذلك …'], ['Fahrgäste müssen mit Verspätungen rechnen.', 'على الركاب أن يتوقعوا تأخيرات.'], ['Die Polizei bittet, … zu umfahren.', 'تطلب الشرطة تجنّب …']] }
    ],
    aufgabe: {
      anweisung: 'Sie hören fünf kurze Texte. Sie hören jeden Text einmal. Dazu lösen Sie fünf Aufgaben.\nEntscheiden Sie beim Hören, ob die Aussagen 41–45 richtig oder falsch sind.',
      texte: [
        { titel: 'Text 1', max: 1, lines: [{ s: 'w', t: 'Hannover. Ab morgen früh streiken die Beschäftigten der Nordbahn. Wie die Gewerkschaft mitteilte, dauert der Streik zunächst zwei Tage. Im Regionalverkehr fährt deshalb nur etwa jeder dritte Zug. Fernzüge sind nicht betroffen. Die Nordbahn bittet alle Fahrgäste, sich vor der Fahrt im Internet zu informieren.' }],
          items: [{ nr: 41, typ: 'rf', t: 'Ab morgen fahren im Regionalverkehr weniger Züge.', l: 'R', ar: '„fährt deshalb nur etwa jeder dritte Zug“ = قطار واحد من كل ثلاثة، أي أقل.' }] },
        { titel: 'Text 2', max: 1, lines: [{ s: 'm', t: 'Und nun das Wetter. Am Freitag ist es noch sonnig bei bis zu 24 Grad. Am Wochenende wird es dann deutlich kühler: Von Westen kommen Wolken und Regen, am Sonntag sind auch Gewitter möglich. Die Temperaturen erreichen nur noch 15 bis 17 Grad.' }],
          items: [{ nr: 42, typ: 'rf', t: 'Am Wochenende wird es sonnig und warm.', l: 'F', ar: 'الشمس يوم الجمعة فقط. في نهاية الأسبوع: „deutlich kühler … Wolken und Regen“.' }] },
        { titel: 'Text 3', max: 1, lines: [{ s: 'w', t: 'Bremen. Das Überseemuseum feiert am Sonntag seinen Geburtstag. Den ganzen Tag gibt es Führungen, Musik und ein Programm für Kinder. Der Eintritt ist an diesem Tag für alle Besucherinnen und Besucher frei. Das Museum ist ausnahmsweise bis 22 Uhr geöffnet.' }],
          items: [{ nr: 43, typ: 'rf', t: 'Am Sonntag kostet das Museum keinen Eintritt.', l: 'R', ar: '„Der Eintritt ist an diesem Tag … frei“ = مجاني.' }] },
        { titel: 'Text 4', max: 1, lines: [{ s: 'm', t: 'Sport. Der FC Lindenau hat sein Heimspiel gestern Abend mit null zu zwei verloren. Damit steht die Mannschaft jetzt auf dem letzten Platz der Tabelle. Trainer Markus Brandt bleibt aber im Amt. Das teilte der Verein heute Vormittag mit.' }],
          items: [{ nr: 44, typ: 'rf', t: 'Der Trainer des FC Lindenau muss den Verein verlassen.', l: 'F', ar: '„Trainer Markus Brandt bleibt aber im Amt“ = يبقى في منصبه.' }] },
        { titel: 'Text 5', max: 1, lines: [{ s: 'w', t: 'Und jetzt der Verkehr. Auf der A2 zwischen Hannover-Ost und Lehrte gibt es nach einem Unfall mit einem Lastwagen einen Stau von zwölf Kilometern. Die Polizei bittet alle Autofahrer, die Stelle großräumig zu umfahren.' }],
          items: [{ nr: 45, typ: 'rf', t: 'Auf der A2 gibt es einen langen Stau.', l: 'R', ar: '„einen Stau von zwölf Kilometern“ = زحام طويل.' }] }
      ]
    }
  },

  // ================================================================== HÖREN TEIL 2
  {
    id: 'h2', modul: 'Hörverstehen', nr: 2, ic: '🎧', farbe: 'h', punkteJe: 2.5,
    name: 'Detailverstehen: Interview im Radio', name_ar: 'الفهم التفصيلي: مقابلة في الراديو',
    dauer: 'circa 12 Minuten', umfang: '1 Gespräch · 10 Aufgaben · 2× hören', punkte: '25 Punkte (2,5 je Aufgabe)',
    was: 'تسمع مقابلة أو حوارًا أطول من الراديو مرتين. أمامك عشر جمل، وتقرّر لكل جملة: صحيحة أم خاطئة؟ الجمل بترتيب الحوار. المطلوب الفهم الدقيق للتفاصيل.',
    bewertung: [['Aufgaben 46–55', 'الأسئلة 46–55', 'كل إجابة صحيحة = 2,5 نقطة.', 25]],
    bewertung_hinweis: 'في الاستماع الأول أجب عمّا تستطيع، وفي الاستماع الثاني ركّز على الأسئلة الفارغة وراجع ما لست متأكدًا منه.',
    schritte: [
      ['اقرأ الجمل العشر قبل الاستماع', 'لديك نحو دقيقة. ضع خطًّا تحت الأرقام والأسماء والأفعال المهمة.'],
      ['الاستماع الأول: اتبع الترتيب', 'الجمل بترتيب الحوار. إذا فاتتك جملة، انتقل إلى التالية ولا تتوقف.'],
      ['الاستماع الثاني: املأ الفراغات وتحقق', 'ركّز على التفاصيل: هل قال «immer» أم «manchmal»؟ «zuerst» أم «später»؟'],
      ['قرّر لكل جملة', 'لا تترك أي جملة دون إجابة.']
    ],
    zeitplan: [['1 Min.', 'قراءة الجمل'], ['≈ 4 Min.', 'الاستماع الأول'], ['≈ 4 Min.', 'الاستماع الثاني'], ['1 Min.', 'المراجعة']],
    fallen: [
      'جملة صحيحة في جزء منها وخاطئة في جزء آخر: يجب أن تكون كلها صحيحة.',
      'الخلط بين ما قالته المتحدثة وما قالته المذيعة.',
      'التفاصيل الصغيرة: الأعداد، الأيام، «nicht mehr» (لم يعد)، «noch nicht» (لم … بعد).'
    ],
    redemittel: [
      { t: 'Im Interview · في المقابلة', r: [['Wie sind Sie dazu gekommen?', 'كيف وصلتِ إلى ذلك؟'], ['Was war am Anfang schwierig?', 'ما الذي كان صعبًا في البداية؟'], ['Ehrlich gesagt …', 'بصراحة …'], ['Inzwischen …', 'في هذه الأثناء / الآن …']] }
    ],
    aufgabe: {
      anweisung: 'Sie hören ein Interview. Sie hören das Interview zweimal. Dazu lösen Sie zehn Aufgaben.\nEntscheiden Sie beim Hören, ob die Aussagen 46–55 richtig oder falsch sind.',
      kontext: 'Sie hören im Radio die Sendung „Neu in der Stadt“. Die Moderatorin spricht mit Mona Saleh, einer Pflegefachkraft aus Kairo.',
      texte: [
        { titel: 'Interview', max: 2, lines: [
          { s: 'w', n: 'Moderatorin', t: 'Guten Abend und herzlich willkommen zu „Neu in der Stadt“. Heute ist Mona Saleh bei uns im Studio. Frau Saleh, Sie kommen aus Kairo und arbeiten seit drei Jahren hier in Hannover als Pflegefachkraft. Wie sind Sie nach Deutschland gekommen?' },
          { s: 'w2', n: 'Mona Saleh', t: 'Guten Abend. Ich habe in Kairo Krankenpflege studiert und danach sechs Jahre in einem großen Krankenhaus gearbeitet. Eine Kollegin war schon in Deutschland und hat mir viel erzählt. Da habe ich gedacht: Das möchte ich auch versuchen.' },
          { s: 'w', n: 'Moderatorin', t: 'Und dann ging alles ganz schnell?' },
          { s: 'w2', n: 'Mona Saleh', t: 'Nein, überhaupt nicht! Zuerst musste ich Deutsch lernen, bis zum Niveau B2. Das habe ich in Kairo am Abend nach der Arbeit gemacht, fast zwei Jahre lang. Dann kam die Anerkennung meines Abschlusses. Das hat noch einmal ein Jahr gedauert, weil viele Dokumente übersetzt werden mussten.' },
          { s: 'w', n: 'Moderatorin', t: 'Was war am Anfang in Deutschland am schwierigsten?' },
          { s: 'w2', n: 'Mona Saleh', t: 'Ehrlich gesagt nicht die Arbeit, sondern die Sprache im Alltag. Im Kurs hatte ich Hochdeutsch gelernt, aber die Patienten sprechen oft schnell und benutzen Wörter, die nicht im Buch stehen. Und am Telefon habe ich am Anfang fast nichts verstanden.' },
          { s: 'w', n: 'Moderatorin', t: 'Gibt es Unterschiede bei der Arbeit zwischen Ägypten und Deutschland?' },
          { s: 'w2', n: 'Mona Saleh', t: 'Ja, einige. In Ägypten kümmert sich oft die Familie um viele Dinge, zum Beispiel um das Essen oder das Waschen der Patienten. Hier macht das alles die Pflege. Dafür muss man in Deutschland sehr viel dokumentieren. Das hat mich am Anfang überrascht.' },
          { s: 'w', n: 'Moderatorin', t: 'Und wie ist es mit den Kolleginnen und Kollegen?' },
          { s: 'w2', n: 'Mona Saleh', t: 'Mein Team ist wirklich toll. Am ersten Tag hatte ich eine Patin, eine ältere Kollegin, die mir alles gezeigt hat. Mit ihr gehe ich heute noch manchmal Kaffee trinken. Nur die Schichtarbeit ist anstrengend, besonders die Nachtdienste.' },
          { s: 'w', n: 'Moderatorin', t: 'Haben Sie hier auch schon Freunde gefunden?' },
          { s: 'w2', n: 'Mona Saleh', t: 'Ja, zum Glück. Ich spiele seit einem Jahr in einem Volleyballverein. Dort habe ich die meisten meiner Freunde kennengelernt. Am Anfang war ich sehr allein, weil ich niemanden kannte.' },
          { s: 'w', n: 'Moderatorin', t: 'Was sind Ihre Pläne für die Zukunft?' },
          { s: 'w2', n: 'Mona Saleh', t: 'Nächstes Jahr möchte ich eine Weiterbildung zur Praxisanleiterin machen. Dann kann ich selbst neue Kolleginnen und Auszubildende betreuen, so wie meine Patin mich betreut hat. Und natürlich hoffe ich, dass meine Eltern mich bald besuchen können.' },
          { s: 'w', n: 'Moderatorin', t: 'Frau Saleh, vielen Dank für das Gespräch und alles Gute!' }
        ],
          items: [
            { nr: 46, typ: 'rf', t: 'Frau Saleh hat schon in Ägypten als Krankenpflegerin gearbeitet.', l: 'R', ar: '„danach sechs Jahre in einem großen Krankenhaus gearbeitet“.' },
            { nr: 47, typ: 'rf', t: 'Sie hat Deutsch in einem Intensivkurs in Deutschland gelernt.', l: 'F', ar: 'تعلّمت الألمانية في القاهرة مساءً بعد العمل: „in Kairo am Abend nach der Arbeit“.' },
            { nr: 48, typ: 'rf', t: 'Die Anerkennung hat lange gedauert, weil Dokumente übersetzt werden mussten.', l: 'R', ar: '„ein Jahr gedauert, weil viele Dokumente übersetzt werden mussten“.' },
            { nr: 49, typ: 'rf', t: 'Am Anfang war die Arbeit im Krankenhaus für sie das größte Problem.', l: 'F', ar: '„nicht die Arbeit, sondern die Sprache im Alltag“.' },
            { nr: 50, typ: 'rf', t: 'Am Telefon hat sie anfangs wenig verstanden.', l: 'R', ar: '„am Telefon habe ich am Anfang fast nichts verstanden“.' },
            { nr: 51, typ: 'rf', t: 'In Deutschland helfen die Familien bei der Pflege im Krankenhaus mehr als in Ägypten.', l: 'F', ar: 'العكس: في مصر تساعد العائلة كثيرًا، وفي ألمانيا يقوم التمريض بكل شيء.' },
            { nr: 52, typ: 'rf', t: 'Die viele Dokumentation hat sie überrascht.', l: 'R', ar: '„muss man … sehr viel dokumentieren. Das hat mich … überrascht.“' },
            { nr: 53, typ: 'rf', t: 'Mit ihrer Patin hat sie heute keinen Kontakt mehr.', l: 'F', ar: '„Mit ihr gehe ich heute noch manchmal Kaffee trinken.“' },
            { nr: 54, typ: 'rf', t: 'Ihre Freunde hat sie vor allem im Sportverein gefunden.', l: 'R', ar: '„in einem Volleyballverein. Dort habe ich die meisten meiner Freunde kennengelernt.“' },
            { nr: 55, typ: 'rf', t: 'Frau Saleh möchte später selbst neue Kolleginnen anleiten.', l: 'R', ar: '„Weiterbildung zur Praxisanleiterin … neue Kolleginnen und Auszubildende betreuen“.' }
          ] }
      ]
    }
  },

  // ================================================================== HÖREN TEIL 3
  {
    id: 'h3', modul: 'Hörverstehen', nr: 3, ic: '🎧', farbe: 'h', punkteJe: 5,
    name: 'Selektives Verstehen: Ansagen', name_ar: 'الفهم الانتقائي: إعلانات ورسائل',
    dauer: 'circa 7 Minuten', umfang: '5 kurze Texte · 2× hören', punkte: '25 Punkte (5 je Aufgabe)',
    was: 'تسمع خمسة نصوص قصيرة: رسالة على جهاز الرد الآلي، إعلان في محطة القطار أو في متجر، معلومة في الراديو … كل نص مرتين. لكل نص جملة واحدة، وتقرّر: صحيحة أم خاطئة؟ المطلوب هنا معلومة محددة: وقت، مكان، رقم، ماذا يجب أن تفعل؟',
    bewertung: [['Aufgaben 56–60', 'الأسئلة 56–60', 'كل إجابة صحيحة = 5 نقاط.', 25]],
    bewertung_hinweis: 'هذه 25 نقطة لخمسة أسئلة فقط، فكل سؤال مهم جدًّا.',
    schritte: [
      ['اقرأ الجملة وحدّد المعلومة المطلوبة', 'هل تبحث عن وقت؟ رقم رصيف؟ يوم؟ اسم؟'],
      ['الاستماع الأول: ابحث عن هذه المعلومة فقط', 'تجاهل باقي النص.'],
      ['الاستماع الثاني: تحقق', 'انتبه إلى التصحيحات: «nicht um 10, sondern um 11 Uhr» و «statt» و «verschoben».'],
      ['قرّر', 'لا تترك أي جملة دون إجابة.']
    ],
    zeitplan: [['20 Sek.', 'قراءة الجملة'], ['≈ 1 Min.', 'الاستماع مرتين'], ['10 Sek.', 'القرار']],
    fallen: [
      'الإعلانات تذكر أحيانًا معلومتين (الموعد القديم والجديد): الجملة تسأل عن أيّهما؟',
      'أرقام متشابهة: fünfzehn / fünfzig، Gleis 3 / Gleis 13.',
      '«nicht nötig» (ليس ضروريًّا) و «unbedingt» (لا بد).'
    ],
    redemittel: [
      { t: 'Ansagen · إعلانات', r: [['Achtung an Gleis 5!', 'انتباه على الرصيف 5!'], ['Der Zug fährt heute ausnahmsweise von Gleis 7 ab.', 'القطار يغادر اليوم استثناءً من الرصيف 7.'], ['Bitte rufen Sie uns zurück.', 'من فضلك اتصل بنا.'], ['Der Termin muss leider verschoben werden.', 'للأسف يجب تأجيل الموعد.']] }
    ],
    aufgabe: {
      anweisung: 'Sie hören fünf kurze Texte. Sie hören jeden Text zweimal. Dazu lösen Sie fünf Aufgaben.\nEntscheiden Sie beim Hören, ob die Aussagen 56–60 richtig oder falsch sind.',
      texte: [
        { titel: 'Text 1', max: 2, lines: [{ s: 'w', t: 'Guten Tag, Herr Nasser, hier ist die Praxis Dr. Winkler. Sie haben morgen um 10 Uhr einen Termin bei uns. Leider ist Frau Dr. Winkler krank. Wir können Ihnen aber einen Termin am Donnerstag um 9 Uhr 30 anbieten. Bitte rufen Sie uns kurz zurück und sagen Sie, ob das passt. Vielen Dank!' }],
          items: [{ nr: 56, typ: 'rf', t: 'Herr Nasser soll in der Praxis anrufen.', l: 'R', ar: '„Bitte rufen Sie uns kurz zurück“.' }] },
        { titel: 'Text 2', max: 2, lines: [{ s: 'm', t: 'Achtung an Gleis 4! Der Regionalexpress nach Braunschweig, planmäßige Abfahrt 14 Uhr 12, fährt heute von Gleis 6 ab. Bitte beachten Sie die Gleisänderung. Der Zug hat etwa zehn Minuten Verspätung.' }],
          items: [{ nr: 57, typ: 'rf', t: 'Der Zug nach Braunschweig fährt heute von Gleis 4 ab.', l: 'F', ar: 'تغيير الرصيف: „fährt heute von Gleis 6 ab“. الرصيف 4 هو مكان الإعلان فقط.' }] },
        { titel: 'Text 3', max: 2, lines: [{ s: 'w', t: 'Liebe Kundinnen und Kunden, nur heute: In unserer Obst- und Gemüseabteilung bekommen Sie alle Äpfel aus der Region zum halben Preis. Außerdem gibt es an unserer Käsetheke im Erdgeschoss kostenlose Kostproben. Wir wünschen Ihnen einen schönen Einkauf.' }],
          items: [{ nr: 58, typ: 'rf', t: 'Heute kann man an der Käsetheke kostenlos probieren.', l: 'R', ar: '„an unserer Käsetheke … kostenlose Kostproben“.' }] },
        { titel: 'Text 4', max: 2, lines: [{ s: 'm', t: 'Hallo Yasmin, hier ist Tobias. Wegen Samstag: Das Grillfest im Park findet nicht statt, weil Regen angesagt ist. Wir treffen uns stattdessen um sieben bei mir zu Hause. Du musst nichts mitbringen, Getränke habe ich genug. Bis dann!' }],
          items: [{ nr: 59, typ: 'rf', t: 'Yasmin soll Getränke mitbringen.', l: 'F', ar: '„Du musst nichts mitbringen, Getränke habe ich genug.“' }] },
        { titel: 'Text 5', max: 2, lines: [{ s: 'w', t: 'Und hier noch ein Tipp für das Wochenende: Am Samstag öffnet die Stadtbibliothek ihre Türen für einen großen Bücherflohmarkt. Von 10 bis 16 Uhr können Sie gebrauchte Bücher, CDs und DVDs für wenig Geld kaufen. Das Geld ist für neue Kinderbücher. Wer selbst Bücher verkaufen möchte, muss sich bis Donnerstag anmelden.' }],
          items: [{ nr: 60, typ: 'rf', t: 'Wer Bücher verkaufen will, muss sich vorher anmelden.', l: 'R', ar: '„muss sich bis Donnerstag anmelden“.' }] }
      ]
    }
  }
);
