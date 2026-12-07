/* Prüfungstraining B1 – Lesen Teil 2 bis 5 (eigene Texte, Format ÖSD/Goethe ZB1) */
(window.HA_PRUEFUNG.teile).push(
  // ------------------------------------------------------------------ LESEN TEIL 2
  {
    id: 'l2', modul: 'Lesen', nr: 2, ic: '📰', farbe: 'l', typ: 'presse',
    name: 'Pressetexte · a, b oder c', name_ar: 'نصوص صحفية: اختيار من متعدد',
    dauer: '20 Minuten', umfang: '2 Texte · 6 Aufgaben (+ 1 Beispiel)', punkte: '6 von 30 Punkten',
    was: 'تقرأ نصّين قصيرين من صحيفة أو مجلة (نحو 250 كلمة لكل نص). لكل نص ثلاثة أسئلة اختيار من متعدد (a / b / c). السؤال الأول لكل نص غالبًا عن الموضوع العام: „In diesem Text geht es um …“، والسؤالان الآخران عن تفاصيل.',
    bewertung: [['1 Punkt pro Aufgabe', 'نقطة لكل سؤال', 'الأجزاء الخمسة معًا 30 نقطة ← تُحوَّل إلى 100. هذا الجزء أطول وقتًا (20 دقيقة)، فنظّم وقتك.', 6]],
    schritte: [
      ['اقرأ العنوان والسطر تحته', 'العنوان والمقدمة يجيبان غالبًا عن سؤال الموضوع العام.'],
      ['اقرأ بداية الأسئلة فقط', 'مثلًا: „Die Pflanzen wachsen in Kisten, weil …“ ← ابحث في النص عن Kisten.'],
      ['اقرأ النص فقرة فقرة', 'المعلومات مرتبة غالبًا مثل الأسئلة. عند كل سؤال قارن الخيارات الثلاثة بالجملة في النص.'],
      ['احذف الخيارات الخاطئة', 'خيار فيه كلمة من النص لكنه يقول شيئًا آخر ← خطأ. خيار غير مذكور في النص ← خطأ.'],
      ['سؤال الموضوع العام أخيرًا', 'بعد قراءة النص كله تعرف الموضوع الحقيقي، لا موضوع جملة واحدة.']
    ],
    zeitplan: [['10 Min.', 'النص الأول'], ['10 Min.', 'النص الثاني']],
    fallen: [
      'خيار الموضوع العام الذي يذكر تفصيلًا صغيرًا فقط من النص.',
      'الكلمة نفسها في الخيار والنص، لكن المعنى عكسي (مثلًا: „nicht für schwere Erde gebaut“).',
      'الأرقام والأشخاص: من قال ماذا؟ وكم؟',
      'كلمات مثل „vor allem“ و „bisher“ و „inzwischen“ تغيّر المعنى.',
      'لا تعتمد على معلوماتك العامة، بل على النص فقط.'
    ],
    redemittel: [
      { t: 'Wichtige Wörter in Fragen · كلمات مهمة', r: [['In diesem Text geht es um …', 'هذا النص يتحدث عن …'], ['vor allem', 'قبل كل شيء / خصوصًا'], ['inzwischen / mittlerweile', 'في هذه الأثناء / الآن'], ['bisher', 'حتى الآن'], ['allerdings', 'لكن / غير أنّ'], ['deutlich mehr', 'أكثر بكثير']] }
    ],
    aufgabe: {
      anweisung: 'Lesen Sie die Texte aus der Presse und die Aufgaben 7 bis 12 dazu.\nWählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.',
      texte: [
        { titel: 'Gemüse vom Parkhausdach', unter: 'In Hannover wird auf einem alten Parkhaus gegärtnert.', quelle: 'aus einer deutschen Zeitung',
          text: 'Wo früher Autos parkten, wachsen heute Tomaten, Salat und Kräuter: Auf dem Dach eines alten Parkhauses in der Hannoveraner Innenstadt gibt es seit zwei Jahren einen Gemeinschaftsgarten. Die Idee hatte die Lehrerin Sabine Kraus. „Viele Menschen in der Stadt haben keinen eigenen Garten, aber sie möchten gern etwas anbauen“, erzählt sie. Zuerst war die Stadt skeptisch, weil das Dach nicht für schwere Erde gebaut war. Deshalb wachsen die Pflanzen heute in leichten Kisten und Säcken.\nInzwischen machen über 80 Personen mit, darunter viele Familien und Rentner, aber auch Studierende aus zwölf Ländern. Jeder bekommt ein kleines Beet und kümmert sich selbst darum. Einmal im Monat treffen sich alle zu einem großen Arbeitstag, und danach wird gemeinsam gekocht. „Der Garten ist nicht nur ein Ort für Gemüse, sondern vor allem ein Ort für Begegnungen“, sagt Kraus. Wer mitmachen möchte, braucht allerdings Geduld: Auf der Warteliste stehen zurzeit über 50 Namen.',
          beispiel: { nr: 0, t: 'Den Garten auf dem Parkhaus …', o: ['gibt es seit zwei Jahren.', 'hat die Stadt gegründet.', 'gibt es nur für Familien.'], l: 0 },
          items: [
            { nr: 7, t: 'In diesem Text geht es um …', o: ['einen neuen Parkplatz in Hannover.', 'ein Gartenprojekt mitten in der Stadt.', 'den Gemüseanbau an Schulen.'], l: 1, ar: 'النص كله عن حديقة مشتركة على سطح موقف سيارات. „Parkhaus“ مذكور، لكن الموضوع ليس موقفًا جديدًا.' },
            { nr: 8, t: 'Die Pflanzen wachsen in Kisten, weil …', o: ['das Dach keine schwere Erde tragen kann.', 'die Stadt keine Erde bezahlt hat.', 'man sie im Winter ins Parkhaus stellen kann.'], l: 0, ar: '„weil das Dach nicht für schwere Erde gebaut war. Deshalb … in leichten Kisten“.' },
            { nr: 9, t: 'Wer neu mitmachen möchte, …', o: ['muss einmal im Monat kochen.', 'muss zuerst warten.', 'bekommt sofort ein eigenes Beet.'], l: 1, ar: '„braucht allerdings Geduld: Auf der Warteliste stehen … über 50 Namen“ = يجب أن ينتظر.' }
          ] },
        { titel: 'Lernen mit Oma und Opa', unter: 'Ein Projekt in Graz bringt Generationen zusammen.', quelle: 'aus einer österreichischen Zeitschrift',
          text: 'In Graz gibt es ein ungewöhnliches Projekt: Seniorinnen und Senioren helfen Kindern aus Zuwandererfamilien bei den Hausaufgaben. Zweimal pro Woche treffen sich die „Lern-Großeltern“ mit den Kindern in der Stadtbibliothek. Die meisten Ehrenamtlichen waren früher Lehrer, Ingenieure oder Sekretärinnen und haben jetzt viel Zeit.\n„Am Anfang wollte ich nur bei Mathematik helfen“, erzählt der 71-jährige Herbert Lechner. „Aber schnell habe ich gemerkt, dass die Kinder vor allem jemanden brauchen, der ihnen zuhört.“ Auch die Senioren profitieren: Viele von ihnen lebten vorher allein und hatten wenig Kontakt zu anderen Menschen.\nDas Projekt wird von der Stadt Graz bezahlt, für die Familien ist es kostenlos. Weil es so erfolgreich ist, möchten jetzt auch andere Städte in Österreich ähnliche Gruppen gründen. Gesucht werden dafür vor allem Männer, denn bisher machen deutlich mehr Frauen mit.',
          items: [
            { nr: 10, t: 'In diesem Text geht es darum, dass …', o: ['ältere Menschen Kindern beim Lernen helfen.', 'Kinder mit ihren Großeltern Hausaufgaben machen.', 'pensionierte Lehrer wieder an Schulen arbeiten.'], l: 0, ar: 'الـ „Lern-Großeltern“ ليسوا الأجداد الحقيقيين، بل متطوعون كبار السن يساعدون أطفالًا آخرين.' },
            { nr: 11, t: 'Herbert Lechner hat gemerkt, dass die Kinder …', o: ['besonders in Mathematik Hilfe brauchen.', 'gern in die Bibliothek gehen.', 'vor allem Menschen brauchen, die ihnen zuhören.'], l: 2, ar: '„Am Anfang wollte ich nur bei Mathematik helfen. Aber … jemanden …, der ihnen zuhört.“ الرياضيات كانت خطته في البداية فقط.' },
            { nr: 12, t: 'Für das Projekt …', o: ['müssen die Familien einen kleinen Beitrag zahlen.', 'sucht man vor allem männliche Helfer.', 'gibt es schon in vielen Städten Gruppen.'], l: 1, ar: '„Gesucht werden dafür vor allem Männer“. المشروع مجاني للأسر، والمدن الأخرى «تريد» أن تبدأ فقط.' }
          ] }
      ]
    }
  },

  // ------------------------------------------------------------------ LESEN TEIL 3
  {
    id: 'l3', modul: 'Lesen', nr: 3, ic: '📌', farbe: 'l', typ: 'anzeigen',
    name: 'Anzeigen zuordnen', name_ar: 'ربط الإعلانات بالأشخاص',
    dauer: '10 Minuten', umfang: '7 Situationen · 10 Anzeigen', punkte: '7 von 30 Punkten',
    was: 'تقرأ سبعة مواقف قصيرة: شخص يبحث عن شيء معيّن، وعشرة إعلانات (a – j). تختار لكل شخص الإعلان المناسب. كل إعلان يُستخدم مرة واحدة فقط، والإعلان المستخدم في المثال لا يُستخدم مرة أخرى. لشخص واحد لا يوجد إعلان مناسب، فتكتب له 0.',
    bewertung: [['1 Punkt pro Situation', 'نقطة لكل موقف', 'الخطأ في إعلان واحد قد يجرّ خطأً ثانيًا، لذلك ابدأ بالأسهل.', 7]],
    schritte: [
      ['ضع خطًّا تحت «شرط» كل شخص', 'ماذا يريد؟ ومتى؟ وبكم؟ مثلًا: abends / am Wochenende / kostenlos / mit Kindern.'],
      ['اقرأ الإعلانات بسرعة', 'اكتب بجانب كل إعلان كلمة واحدة: «غسالة»، «قيادة»، «عمل» …'],
      ['ابدأ بالسهل', 'اربط المواقف الواضحة أولًا، واشطب الإعلان المستخدم.'],
      ['افحص الشروط كلها', 'إعلان «كمبيوتر» لا يكفي إذا كان الشخص يريد دورة مسائية والإعلان لإصلاح الأجهزة.'],
      ['ابحث عن الـ 0', 'إذا لم يحقق أي إعلان كل الشروط، فالإجابة 0.']
    ],
    zeitplan: [['3 Min.', 'المواقف'], ['5 Min.', 'الربط'], ['2 Min.', 'المراجعة']],
    fallen: [
      'إعلان قريب من الموضوع لكنه لا يحقق الشرط (مثلًا: دورة صباحية لشخص يعمل نهارًا).',
      'نسيان أن لموقف واحد الإجابة 0. يوجد دائمًا إعلانان أو ثلاثة لا يناسبان أحدًا.',
      'استخدام إعلان المثال مرة أخرى.',
      'كلمات الوقت والسعر: abends / tagsüber / kostenlos / gratis / Eintritt frei.'
    ],
    redemittel: [
      { t: 'Typische Wörter in Anzeigen · كلمات الإعلانات', r: [['gebraucht / Second-Hand', 'مستعمَل'], ['Eintritt frei / kostenlos / gratis', 'الدخول مجاني / بالمجان'], ['Aushilfe gesucht', 'مطلوب عامل مؤقت'], ['für Einsteiger / Anfänger', 'للمبتدئين'], ['ab sofort', 'ابتداءً من الآن'], ['Treffpunkt', 'مكان اللقاء']] }
    ],
    aufgabe: {
      anweisung: 'Lesen Sie die Situationen 13 bis 19 und die Anzeigen a bis j.\nWählen Sie: Welche Anzeige passt zu welcher Situation? Sie können jede Anzeige nur einmal verwenden.\nDie Anzeige aus dem Beispiel können Sie nicht mehr verwenden. Für eine Situation gibt es keine passende Anzeige. In diesem Fall wählen Sie 0.',
      kontext: 'Einige Bekannte von Ihnen sind neu in der Stadt und suchen passende Angebote.',
      beispiel: { nr: 0, t: 'Nadia möchte in einem Kurs nur für Frauen schwimmen lernen.', l: 'i' },
      items: [
        { nr: 13, t: 'Karim möchte am Wochenende mit seinen Kindern einen Ausflug in die Natur machen.', l: 'd', ar: 'd: Familienwanderung … jeden ersten Sonntag … für Kinder ab 5 Jahren.' },
        { nr: 14, t: 'Leila sucht eine günstige gebrauchte Waschmaschine.', l: 'a', ar: 'a: Second-Hand-Kaufhaus … Elektrogeräte (Waschmaschinen …).' },
        { nr: 15, t: 'Tarek will den Führerschein machen, versteht die Theorie auf Deutsch aber noch nicht gut.', l: 'g', ar: 'g: Fahrschule … Theorieunterricht auch auf Arabisch.' },
        { nr: 16, t: 'Samira möchte einen Computerkurs besuchen. Sie arbeitet aber tagsüber.', l: 'j', ar: 'j: VHS … 18:30–20:30 Uhr = مساءً. الإعلان h عن إصلاح الأجهزة، لا عن دورة.' },
        { nr: 17, t: 'Omar sucht einen Nebenjob am Wochenende.', l: 'e', ar: 'e: Bäckerei sucht Aushilfe für Samstag und Sonntag.' },
        { nr: 18, t: 'Hoda möchte mit Deutschen sprechen, um ihr Deutsch zu verbessern. Für einen Kurs hat sie kein Geld.', l: 'b', ar: 'b: Sprachcafé … Eintritt frei. الإعلان f دورة بـ 380 يورو.' },
        { nr: 19, t: 'Mahmoud sucht für seine große Familie eine Wohnung mit Garten.', l: '0', ar: 'لا يوجد إعلان مناسب: c شقة من غرفة واحدة للطلاب، وليس فيها حديقة ← 0.' }
      ],
      anzeigen: [
        { b: 'a', titel: 'Second-Hand-Kaufhaus „Zweite Chance“', text: 'Möbel, Kleidung und Elektrogeräte (Waschmaschinen, Kühlschränke, Herde) – alles geprüft, mit 6 Monaten Garantie. Lieferung möglich!\nMo–Sa 10–18 Uhr, Lindenallee 4' },
        { b: 'b', titel: 'Sprachcafé in der Stadtbibliothek', text: 'Jeden Mittwoch von 18 bis 20 Uhr treffen sich Deutschlernende und Deutsche und sprechen über Alltagsthemen.\nEintritt frei – Tee und Kaffee gratis!' },
        { b: 'c', titel: 'Möblierte 1-Zimmer-Wohnung', text: '28 m², Balkon, Nähe Uni, ideal für Studierende. Ab sofort frei.\n420 € warm. Tel. 0511 / 23 45 67' },
        { b: 'd', titel: 'Naturfreunde Hannover', text: 'Familienwanderung im Deister – jeden ersten Sonntag im Monat. Treffpunkt: Hauptbahnhof, 9 Uhr. Für Kinder ab 5 Jahren geeignet, Picknick bitte mitbringen.' },
        { b: 'e', titel: 'Bäckerei Sonnenschein', text: 'Wir suchen eine freundliche Aushilfe für den Verkauf – Samstag und Sonntag, 6 bis 12 Uhr. Gern auch Studierende!\nBewerbung im Laden.' },
        { b: 'f', titel: 'Sprachschule Lingua', text: 'Deutsch B1 intensiv – Montag bis Freitag, 9 bis 13 Uhr. Kleine Gruppen, erfahrene Lehrkräfte.\n380 € pro Monat.' },
        { b: 'g', titel: 'Fahrschule Yilmaz', text: 'Führerschein Klasse B – Theorieunterricht auch auf Arabisch, Türkisch und Englisch! Intensivkurse in den Ferien.\nwww.fahrschule-yilmaz.de' },
        { b: 'h', titel: 'PC-Doktor', text: 'Ihr Laptop ist langsam? Ihr Handy geht nicht mehr? Wir reparieren alle Geräte – schnell und günstig.\nAuch Hausbesuche am Abend.' },
        { b: 'i', titel: 'Hallenbad Süd', text: 'Schwimmkurse nur für Frauen – mit Trainerin, montags 19 bis 20 Uhr. Anfängerinnen willkommen!' },
        { b: 'j', titel: 'Volkshochschule', text: '„Computer für Einsteiger“: Word, E-Mail und Internet Schritt für Schritt.\nDienstag und Donnerstag, 18:30–20:30 Uhr. Anmeldung online.' }
      ]
    }
  },

  // ------------------------------------------------------------------ LESEN TEIL 4
  {
    id: 'l4', modul: 'Lesen', nr: 4, ic: '🗨️', farbe: 'l', typ: 'meinungen',
    name: 'Meinungen · Ja oder Nein', name_ar: 'آراء القرّاء: مع أم ضد؟',
    dauer: '15 Minuten', umfang: '7 Kommentare (+ 1 Beispiel)', punkte: '7 von 30 Punkten',
    was: 'تقرأ تعليقات قرّاء على مقال عن موضوع فيه خلاف (مثلًا: منع الهواتف في المدارس). لكل شخص تقرّر: هل هو مع (Ja) أم ضد (Nein)؟ السؤال محدد دائمًا، مثل: „Ist die Person für ein Handyverbot an Schulen?“',
    bewertung: [['1 Punkt pro Person', 'نقطة لكل شخص', 'ركّز على رأي الشخص النهائي، لا على أول جملة يكتبها.', 7]],
    schritte: [
      ['اقرأ السؤال جيدًا', '«مع المنع» = Ja. انتبه: الشخص الذي يحب الهواتف يكون ضد المنع ← Nein.'],
      ['ابحث عن جملة الرأي', 'غالبًا في الآخر: „Deshalb …“ / „Darum …“ / „Mein Fazit: …“ / „Ich bin klar dafür.“'],
      ['انتبه إلى aber و trotzdem', 'كثير من الأشخاص يذكرون الجانب الآخر أولًا، ثم يقولون رأيهم بعد aber.'],
      ['قرّر لكل شخص وحده', 'لا يوجد توزيع ثابت لعدد Ja و Nein.']
    ],
    zeitplan: [['2 Min.', 'لكل تعليق تقريبًا'], ['1 Min.', 'المراجعة']],
    fallen: [
      'التعليق يبدأ بميزات الهاتف ثم يقول: „Darum sollte man die Geräte … nicht erlauben“ ← Ja (مع المنع).',
      'التعليق يحب «القواعد الواضحة» لكنه ضد «المنع الكامل» ← Nein.',
      'السخرية والأسئلة البلاغية: „Warum wollen Erwachsene immer alles verbieten?“ ← ضد المنع.',
      'الخلط بين «ضد الهاتف» و«ضد المنع». اقرأ السؤال مرة ثانية.'
    ],
    redemittel: [
      { t: 'Dafür oder dagegen? · مع أم ضد؟', r: [['Ich bin klar dafür.', 'أنا مع ذلك بوضوح.'], ['Das kommt für mich nicht in Frage.', 'هذا غير وارد بالنسبة لي.'], ['Ich halte das für übertrieben.', 'أرى أن هذا مبالغ فيه.'], ['Darum sollte man … nicht erlauben.', 'لذلك لا ينبغي السماح بـ …'], ['Das will ich gar nicht bestreiten, aber …', 'لا أنكر ذلك، لكن …'], ['Man sollte uns mehr vertrauen.', 'ينبغي أن يثقوا بنا أكثر.']] }
    ],
    aufgabe: {
      anweisung: 'Lesen Sie die Texte 20 bis 26. Wählen Sie: Ist die Person für ein Handyverbot an Schulen?',
      kontext: 'In einer Zeitschrift lesen Sie Kommentare zu einem Artikel über ein Handyverbot an Schulen.',
      ueberschrift: 'LESERBRIEFE',
      beispiel: { nr: 0, name: 'Sandra, 41, Bremen', l: 'J', t: 'Meine Tochter schaut in jeder Pause nur auf ihr Handy und spricht kaum noch mit ihren Freundinnen. In der Schule sollen Kinder lernen und miteinander reden. Deshalb finde ich: Handys gehören während der Schulzeit in den Schrank!' },
      items: [
        { nr: 20, name: 'Tobias, 35, Köln', l: 'N', t: 'Ein Verbot ist zu einfach. Die Kinder müssen lernen, vernünftig mit dem Handy umzugehen, und das geht nur, wenn sie es benutzen dürfen. Lehrer könnten das Handy zum Beispiel für Recherchen im Unterricht einsetzen.', ar: '„Ein Verbot ist zu einfach“ + يجب أن يُسمح لهم باستخدامه ← ضد المنع.' },
        { nr: 21, name: 'Monika, 52, Linz', l: 'J', t: 'Ich bin selbst Lehrerin und erlebe jeden Tag, wie sehr die Handys stören. Ständig klingelt etwas, oder jemand macht heimlich Fotos. Seit unsere Schule die Handys verboten hat, ist es im Unterricht viel ruhiger.', ar: 'منذ المنع أصبح الدرس أهدأ ← تجربة إيجابية مع المنع.' },
        { nr: 22, name: 'Leila, 38, Wien', l: 'N', t: 'Mein Sohn fährt jeden Tag eine Stunde mit dem Bus zur Schule. Ich will ihn erreichen können, wenn etwas passiert. Ein komplettes Verbot kommt für mich deshalb nicht in Frage.', ar: '„kommt … nicht in Frage“ = غير وارد ← ضد المنع.' },
        { nr: 23, name: 'Jan, 19, Zürich', l: 'J', t: 'Viele Jugendliche werden über soziale Netzwerke gemobbt, oft sogar während der Schulzeit. Wenn die Handys morgens abgegeben werden müssen, haben die Schüler wenigstens ein paar Stunden Ruhe davor. Ich bin klar dafür.', ar: '„Ich bin klar dafür.“' },
        { nr: 24, name: 'Elif, 16, Hamburg', l: 'N', t: 'Warum wollen Erwachsene immer alles verbieten? Wir Schüler benutzen unsere Handys auch zum Lernen, zum Beispiel für Vokabel-Apps. Ich finde, man sollte uns mehr vertrauen.', ar: 'سؤال بلاغي ضد «منع كل شيء» + ثقوا بنا ← ضد المنع.' },
        { nr: 25, name: 'Peter, 60, Dresden', l: 'J', t: 'Natürlich hat das Handy auch Vorteile, das will ich gar nicht bestreiten. Aber Konzentration ist heute das größte Problem in den Klassen. Darum sollte man die Geräte in der Schule wirklich nicht erlauben, auch wenn das manchen Eltern nicht gefällt.', ar: 'فخ: يبدأ بالميزات، ثم „Aber … Darum … nicht erlauben“ ← مع المنع.' },
        { nr: 26, name: 'Nora, 27, Leipzig', l: 'N', t: 'Klare Regeln finde ich wichtig: kein Handy während einer Prüfung, kein Fotografieren ohne Erlaubnis. Ein allgemeines Verbot halte ich aber für übertrieben, denn wer gute Regeln hat, braucht kein Verbot.', ar: 'فخ: مع القواعد، لكن „Ein allgemeines Verbot halte ich … für übertrieben“ ← ضد المنع.' }
      ]
    }
  },

  // ------------------------------------------------------------------ LESEN TEIL 5
  {
    id: 'l5', modul: 'Lesen', nr: 5, ic: '📋', farbe: 'l', typ: 'regeln',
    name: 'Regeln und Informationen · a, b oder c', name_ar: 'لوائح ومعلومات: اختيار من متعدد',
    dauer: '10 Minuten', umfang: '4 Aufgaben', punkte: '4 von 30 Punkten',
    was: 'تقرأ نصًّا رسميًّا: لائحة داخلية (Hausordnung)، أو شروط استخدام، أو تعليمات. لغته رسمية وفيها كلمات مثل: ist untersagt / ist gestattet / wird erhoben. تجيب عن أربعة أسئلة اختيار من متعدد.',
    bewertung: [['1 Punkt pro Aufgabe', 'نقطة لكل سؤال', 'النص منظَّم بعناوين، فاستعملها للبحث السريع.', 4]],
    schritte: [
      ['اقرأ السؤال أولًا', 'كل سؤال يتكلم عن موضوع: الهوية، الإعارة، الإرجاع، السلوك …'],
      ['ابحث عن العنوان المناسب', 'النص مقسَّم بعناوين بخط عريض. اذهب مباشرة إلى الفقرة الصحيحة.'],
      ['اقرأ الفقرة كلها بدقة', 'الاستثناءات مهمة: „nur“ / „außer“ / „wenn …“ / „in Ausnahmefällen“.'],
      ['قارن الخيارات الثلاثة', 'غالبًا خياران قريبان، وكلمة واحدة تفرّق بينهما.']
    ],
    zeitplan: [['2 Min.', 'لكل سؤال'], ['2 Min.', 'المراجعة']],
    fallen: [
      'الشرط: „wenn das Medium nicht vorbestellt ist“، فالتمديد غير ممكن إذا حجزه شخص آخر.',
      '„nur“: „DVDs geben Sie bitte nur an der Information ab“ ← لا تضعها في صندوق الإرجاع.',
      'الكلمات الرسمية: untersagt = verboten، gestattet = erlaubt، erhoben = man muss bezahlen.',
      'معلومة صحيحة لفئة أخرى: الهوية مجانية للأطفال، لا للكبار.'
    ],
    redemittel: [
      { t: 'Amtssprache · لغة اللوائح', r: [['ist untersagt / nicht gestattet', 'ممنوع'], ['ist gestattet / erlaubt', 'مسموح'], ['eine Gebühr wird erhoben', 'تُفرض رسوم'], ['vorlegen', 'يُقدِّم (وثيقة)'], ['die Leihfrist verlängern', 'يمدّد مدة الإعارة'], ['vorbestellen / reservieren', 'يحجز مسبقًا']] }
    ],
    aufgabe: {
      anweisung: 'Lesen Sie die Aufgaben 27 bis 30 und den Text dazu.\nWählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.',
      kontext: 'Sie möchten sich in der Stadtbibliothek anmelden und lesen die Benutzungsordnung.',
      ueberschrift: 'BENUTZUNGSORDNUNG',
      abschnitte: [
        ['Bibliotheksausweis', 'Für die Ausleihe brauchen Sie einen Bibliotheksausweis. Sie bekommen ihn an der Information, wenn Sie einen Personalausweis oder Reisepass und eine Meldebescheinigung vorlegen. Für Kinder und Jugendliche unter 18 Jahren ist der Ausweis kostenlos, Erwachsene zahlen 15 Euro pro Jahr.'],
        ['Ausleihe', 'Bücher können Sie vier Wochen ausleihen, DVDs und Zeitschriften eine Woche. Die Leihfrist kann zweimal verlängert werden – online, telefonisch oder an der Information –, wenn das Medium nicht von einer anderen Person vorbestellt ist.'],
        ['Gebühren', 'Wenn Sie ein Medium zu spät zurückgeben, wird eine Gebühr von 0,50 Euro pro Tag und Medium erhoben. Verlorene oder beschädigte Medien müssen ersetzt werden.'],
        ['Rückgabe', 'Außerhalb der Öffnungszeiten können Sie Bücher in den Rückgabekasten am Eingang werfen. DVDs geben Sie bitte nur an der Information ab.'],
        ['Verhalten', 'Essen ist in der Bibliothek nicht gestattet. Wasser in verschließbaren Flaschen dürfen Sie mitbringen. Bitte schalten Sie Ihr Handy auf lautlos. Telefonieren ist nur im Eingangsbereich erlaubt.'],
        ['Arbeitsplätze und WLAN', 'Die Computerarbeitsplätze können Sie mit Ihrem Ausweis zwei Stunden pro Tag kostenlos nutzen. Das WLAN ist für alle Besucherinnen und Besucher frei.']
      ],
      items: [
        { nr: 27, t: 'Einen Bibliotheksausweis …', o: ['bekommt man nur mit einem Reisepass.', 'müssen Erwachsene bezahlen.', 'bekommen alle Besucher kostenlos.'], l: 1, ar: '„Erwachsene zahlen 15 Euro pro Jahr.“ ويكفي جواز السفر أو بطاقة الهوية.' },
        { nr: 28, t: 'Die Leihfrist …', o: ['kann man nur an der Information verlängern.', 'ist für alle Medien gleich lang.', 'kann man nicht verlängern, wenn jemand das Medium vorbestellt hat.'], l: 2, ar: 'الشرط: „wenn das Medium nicht … vorbestellt ist“. والتمديد ممكن أيضًا عبر الإنترنت والهاتف.' },
        { nr: 29, t: 'Eine DVD …', o: ['darf man nicht in den Rückgabekasten werfen.', 'kann man vier Wochen behalten.', 'kann man zwei Wochen ausleihen.'], l: 0, ar: '„DVDs geben Sie bitte nur an der Information ab.“ ومدة إعارتها أسبوع واحد.' },
        { nr: 30, t: 'In der Bibliothek …', o: ['darf man Wasser trinken.', 'kann man überall telefonieren.', 'muss man für das WLAN bezahlen.'], l: 0, ar: '„Wasser in verschließbaren Flaschen dürfen Sie mitbringen.“ الهاتف في المدخل فقط، والإنترنت مجاني.' }
      ]
    }
  }
);
