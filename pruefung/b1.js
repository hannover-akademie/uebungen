/* Hannover Sprachakademie – Prüfungstraining Goethe-/ÖSD-Zertifikat B1 (Pilot, 07.12.2026)
   Eigene Aufgaben im Prüfungsformat (nachempfunden, nicht kopiert). Format geprüft am offiziellen ÖSD-Modellsatz ZB1.
   Felder je Teil: was (Arabisch), schritte, zeit, fallen, redemittel, aufgabe, loesung/muster. */
window.HA_PRUEFUNG = {
  id: 'b1',
  titel: 'Goethe-/ÖSD-Zertifikat B1',
  ueberblick: {
    ar: 'امتحان B1 من معهد جوته وامتحان ÖSD امتحانٌ واحد: أعدّته المؤسستان معًا مع جامعة فريبورغ، فالأسئلة والأجزاء والتقييم متطابقة. يتكوّن الامتحان من أربع وحدات (Module)، ويمكن أداؤها معًا أو كلٌّ على حدة. لكل وحدة 100 نقطة، وتنجح فيها إذا حصلت على 60 نقطة على الأقل.',
    module: [
      { de: 'Lesen', ar: 'القراءة', zeit: '65 Min.', teile: '5 Teile · 30 Aufgaben' },
      { de: 'Hören', ar: 'الاستماع', zeit: 'ca. 40 Min.', teile: '4 Teile · 30 Aufgaben' },
      { de: 'Schreiben', ar: 'الكتابة', zeit: '60 Min.', teile: '3 Aufgaben' },
      { de: 'Sprechen', ar: 'المحادثة', zeit: 'ca. 15 Min. (zu zweit)', teile: '3 Teile' }
    ],
    skala: [['100–90', 'sehr gut'], ['89–80', 'gut'], ['79–70', 'befriedigend'], ['69–60', 'ausreichend'], ['59–0', 'nicht bestanden']]
  },

  teile: [
    // ------------------------------------------------------------------ SCHREIBEN TEIL 1
    {
      id: 's1', modul: 'Schreiben', nr: 1, ic: '✍️', farbe: 's',
      name: 'E-Mail an eine Freundin / einen Freund', name_ar: 'رسالة إلكترونية غير رسمية',
      dauer: '20 Minuten', umfang: 'circa 80 Wörter', punkte: '40 von 100 Punkten',
      was: 'تكتب رسالة إلكترونية لصديق أو صديقة (بصيغة du). يصف لك السؤال موقفًا، ثم يطلب منك ثلاث نقاط بثلاثة أفعال ثابتة تقريبًا: Beschreiben Sie (صِف)، Begründen Sie (علِّل: لماذا؟)، Machen Sie einen Vorschlag (اقترح). يجب أن تكتب عن النقاط الثلاث كلها وبالترتيب نفسه.',
      bewertung: [
        ['Erfüllung', 'تنفيذ المهمة', 'هل كتبت عن النقاط الثلاث؟ هل النص رسالة حقيقية بصيغة du؟', 10],
        ['Kohärenz', 'ترابط النص', 'تحية، مقدمة، النقاط بالترتيب، خاتمة، أدوات ربط، وبدايات جمل متنوعة (لا تبدأ كل جملة بـ Ich).', 10],
        ['Wortschatz', 'المفردات', 'مفردات مناسبة لمستوى B1 ومتنوعة، ولا تنقل جملًا كاملة من السؤال.', 10],
        ['Strukturen', 'القواعد', 'ترتيب الفعل، الجمل الفرعية، الحالات الإعرابية، Perfekt، الحروف الكبيرة، علامات الترقيم.', 10]
      ],
      bewertung_hinweis: 'كل معيار يُقيَّم بدرجة من A إلى E: ‏A = 10 · B = 7.5 · C = 5 · D = 2.5 · E = 0. وإذا حصلت على E في «تنفيذ المهمة» (أقل من نصف عدد الكلمات أو خارج الموضوع) فدرجة الجزء كله صفر.',
      schritte: [
        ['اقرأ الموقف بدقة', 'لمن تكتب؟ صديق ← du وأشكالها: dir / dich / dein. ما الذي حدث؟ ولماذا لم يأتِ صديقك؟'],
        ['ضع خطًّا تحت الأفعال الثلاثة', 'beschreiben ← ماذا حدث وكيف كان؟ · begründen ← weil / denn · Vorschlag ← Hast du Lust …? / Wir könnten …'],
        ['اكتب خطة سريعة (3 دقائق)', 'Anrede ← Einleitung ← Punkt 1 ← Punkt 2 ← Punkt 3 ← Schluss ← Gruß. اكتب لكل نقطة كلمتين أو ثلاثًا فقط.'],
        ['اكتب جملتين أو ثلاثًا لكل نقطة', 'هذا يعطيك نحو 80 كلمة تلقائيًا. استخدم 3 أدوات ربط مختلفة على الأقل (weil, dass, deshalb, aber, dann …).'],
        ['راجع (4 دقائق)', 'الفعل في المكان الثاني؟ الفعل في آخر الجملة بعد weil / dass / wenn؟ الأسماء بحرف كبير؟ dir / dich صحيحة؟ هل كتبت النقاط الثلاث؟']
      ],
      zeitplan: [['3 Min.', 'الخطة'], ['13 Min.', 'الكتابة'], ['4 Min.', 'المراجعة']],
      fallen: [
        'نسيان نقطة من النقاط الثلاث: هذا أكبر خصم في «تنفيذ المهمة».',
        'استخدام Sie مع صديق، أو الخلط بين du و Sie في الرسالة نفسها.',
        'نسخ جمل السؤال كما هي: يُخصم ذلك من درجة المفردات.',
        'نص محفوظ لا يناسب الموضوع: الممتحن يلاحظ ذلك فورًا.',
        'لا تُطِل كثيرًا على حساب المراجعة؛ 80 إلى 100 كلمة تكفي، والنص الأطول لا يُخصم منه، لكنه يأخذ من وقت المهمتين الأخريين.',
        'بعد Liebe Lena, يبدأ السطر التالي بحرف صغير: wie geht es dir?'
      ],
      redemittel: [
        { t: 'Anrede · التحية', r: [['Liebe Lena, / Lieber Lukas,', 'عزيزتي لينا / عزيزي لوكاس'], ['Hallo Lena,', 'مرحبًا يا لينا']] },
        { t: 'Einleitung · المقدمة', r: [['wie geht es dir? Ich hoffe, es geht dir gut.', 'كيف حالك؟ أتمنى أن تكوني بخير.'], ['Schade, dass du nicht mitkommen konntest!', 'للأسف لم تستطيعي المجيء معنا!'], ['Ich muss dir unbedingt von … erzählen.', 'لا بد أن أحكي لك عن …']] },
        { t: 'Beschreiben · الوصف', r: [['Es war wirklich toll / super / sehr schön.', 'كان رائعًا حقًّا.'], ['Zuerst … Dann … Danach … Am Abend …', 'أولًا … ثم … بعد ذلك … في المساء …'], ['Das Wetter war …, deshalb …', 'كان الطقس …، لذلك …']] },
        { t: 'Begründen · التعليل', r: [['Am besten hat mir … gefallen, weil …', 'أكثر ما أعجبني … لأن …'], ['Besonders schön fand ich …, denn …', 'وجدت … جميلًا بشكل خاص، لأن …'], ['Der Grund dafür ist, dass …', 'والسبب في ذلك أن …']] },
        { t: 'Vorschlag · الاقتراح', r: [['Hast du Lust, … zu …?', 'هل تحبين أن …؟'], ['Wir könnten zusammen …', 'يمكننا معًا أن …'], ['Wie wäre es, wenn wir …?', 'ما رأيك لو …؟'], ['Was hältst du davon, wenn …?', 'ما رأيك في أن …؟']] },
        { t: 'Schluss · الخاتمة', r: [['Ich freue mich auf deine Antwort.', 'أنتظر ردّك بشوق.'], ['Schreib mir bald!', 'اكتبي لي قريبًا!'], ['Viele Grüße / Liebe Grüße', 'مع أطيب التحيات / مع خالص المودة']] }
      ],
      aufgabe: {
        key: 'b1-s1-1',
        situation: 'Sie haben letztes Wochenende mit Ihrer Familie einen Ausflug ans Meer nach Alexandria gemacht.\nIhre Freundin Lena konnte nicht mitkommen, weil sie arbeiten musste.',
        punkte: ['Beschreiben Sie: Wie war der Ausflug?', 'Begründen Sie: Was hat Ihnen am besten gefallen und warum?', 'Machen Sie einen Vorschlag für einen gemeinsamen Ausflug.'],
        hinweis: 'Schreiben Sie eine E-Mail (circa 80 Wörter).\nSchreiben Sie etwas zu allen drei Punkten.\nAchten Sie auf den Textaufbau (Anrede, Einleitung, Reihenfolge der Inhaltspunkte, Schluss).',
        situation_ar: 'قمتَ في نهاية الأسبوع الماضي برحلة مع عائلتك إلى البحر في الإسكندرية، ولم تستطع صديقتك لينا أن تأتي معكم لأنها كانت مضطرة إلى العمل. صِف الرحلة، وعلِّل ما أعجبك أكثر، واقترح رحلة مشتركة.',
        pruefliste: ['Anrede (Liebe Lena,)', 'Einleitung (1–2 Sätze)', 'Punkt 1: Wie war der Ausflug?', 'Punkt 2: Was hat am besten gefallen? + weil/denn', 'Punkt 3: Vorschlag (Hast du Lust …? / Wir könnten …)', 'Schluss + Gruß + Name', 'immer du / dir / dich, nie Sie']
      },
      muster: {
        text: 'Liebe Lena,\n\nwie geht es dir? Schade, dass du am Wochenende nicht mitkommen konntest! Wir waren mit der ganzen Familie in Alexandria. Das Wetter war super, deshalb sind wir lange am Strand spazieren gegangen. Mittags haben wir in einem kleinen Restaurant frischen Fisch gegessen.\n\nAm besten hat mir die Bibliothek von Alexandria gefallen, weil das Gebäude sehr modern ist und man dort viel über die Geschichte der Stadt lernen kann.\n\nHast du Lust, nächsten Monat mit mir dorthin zu fahren? Wir könnten mit dem Zug fahren und bei meinem Onkel übernachten. Was meinst du?\n\nIch freue mich auf deine Antwort.\nViele Grüße\nAhmed',
        teile: [
          ['Anrede + Einleitung', 'Liebe Lena, wie geht es dir? Schade, dass …', 'تحية ثم جملة تربط الرسالة بالموقف (لم تستطع المجيء).'],
          ['Punkt 1 · beschreiben', 'Wir waren … Das Wetter war super, deshalb … Mittags haben wir …', 'وصف بالـ Perfekt و Präteritum (war)، مع deshalb.'],
          ['Punkt 2 · begründen', 'Am besten hat mir … gefallen, weil …', 'سبب واضح بـ weil، والفعل في آخر الجملة: ist / kann.'],
          ['Punkt 3 · Vorschlag', 'Hast du Lust, … zu fahren? Wir könnten …', 'اقتراح بسؤال ثم تفصيل بـ könnten.'],
          ['Schluss + Gruß', 'Ich freue mich auf deine Antwort. Viele Grüße', 'خاتمة قصيرة، ثم التحية والاسم.']
        ]
      }
    },

    // ------------------------------------------------------------------ LESEN TEIL 1
    {
      id: 'l1', modul: 'Lesen', nr: 1, ic: '📖', farbe: 'l',
      name: 'Blogeintrag · Richtig oder Falsch', name_ar: 'تدوينة: صح أم خطأ',
      dauer: '10 Minuten', umfang: '6 Aufgaben (+ 1 Beispiel)', punkte: '6 von 30 Punkten',
      was: 'تقرأ تدوينة شخصية (Blog) يحكي فيها شخص عن تجربة من حياته اليومية، ثم تقرّر لست عبارات: هل هي صحيحة (Richtig) أم خطأ (Falsch) حسب النص. لكل إجابة صحيحة نقطة واحدة.',
      bewertung: [['1 Punkt pro Aufgabe', 'نقطة لكل سؤال', 'تُحوَّل نقاط القراءة كلها (30) إلى 100. تحتاج إلى 18 من 30 تقريبًا للنجاح (60 نقطة).', 6]],
      schritte: [
        ['اقرأ العنوان والمثال (0)', 'تعرف موضوع التدوينة في 20 ثانية، والمثال يوضّح لك أسلوب العبارات.'],
        ['اقرأ العبارات الست أولًا', 'ضع خطًّا تحت الكلمات المهمة: الأشخاص، الأرقام، الأزمنة، النفي (nicht / kein / nie).'],
        ['اقرأ النص مرة واحدة بالترتيب', 'ترتيب العبارات هو غالبًا ترتيب المعلومات في النص. ابحث عن مكان كل عبارة.'],
        ['قارن المعنى لا الكلمة', 'النص يقول المعنى نفسه بكلمات أخرى (مثلًا: zu teuer ← „als ich die Preise gesehen habe“).'],
        ['قرّر ولا تترك سؤالًا', 'لا خصم على الخطأ، فأجب عن كل العبارات.']
      ],
      zeitplan: [['2 Min.', 'العبارات'], ['6 Min.', 'النص'], ['2 Min.', 'المراجعة']],
      fallen: [
        'الكلمة نفسها في النص والعبارة، لكن المعنى مختلف. لا تختر Richtig لمجرد وجود الكلمة.',
        'الكلمات المطلقة: alle / immer / nie / nur. النص يقول „fast alle“ والعبارة تقول „alle“، فالإجابة Falsch.',
        'النفي المخفي: „noch nie probiert“ = لم يجرّبه من قبل.',
        'الزمن: ما حدث قبل ذلك (Plusquamperfekt: hatte gewohnt) وما يحدث الآن.',
        'معلومة غير موجودة في النص تعني Falsch أيضًا. لا تخمّن من معلوماتك الخاصة.'
      ],
      redemittel: [
        { t: 'Signalwörter · كلمات إشارية مهمة', r: [['eigentlich … aber', 'في الأصل (كان يريد) … لكن ← تغيّر الخطة'], ['zum Glück / leider', 'لحسن الحظ / للأسف'], ['fast alle / nur', 'تقريبًا الجميع / فقط ← ليس الجميع'], ['noch nie', 'لم يحدث أبدًا من قبل'], ['am Ende', 'في النهاية']] }
      ],
      aufgabe: {
        anweisung: 'Lesen Sie den Text und die Aufgaben 1 bis 6 dazu.\nWählen Sie: Sind die Aussagen Richtig oder Falsch?',
        blog: { kopf: 'KarimsBlog.de', unter: 'Ein Ägypter in Hannover – mein Alltag, meine Erlebnisse …', datum: 'Samstag, den 14. März',
          text: 'Liebe Leserinnen und Leser,\nheute möchte ich euch von meinem ersten Umzug in Deutschland erzählen. Vor drei Wochen habe ich endlich eine eigene Wohnung gefunden, nachdem ich fast ein Jahr bei meinem Cousin gewohnt hatte. Die Wohnung ist nicht groß, aber sie liegt sehr zentral, nur fünf Minuten vom Hauptbahnhof entfernt.\nEigentlich wollte ich ein Umzugsunternehmen anrufen. Als ich aber die Preise gesehen habe, habe ich meine Meinung schnell geändert. Also habe ich einen kleinen Transporter gemietet und meine Freunde aus dem Deutschkurs um Hilfe gebeten. Zum Glück hatten am Samstag fast alle Zeit – nur Ahmed musste arbeiten.\nMorgens um acht Uhr ging es los. Leider hatte ich vergessen, dass meine neue Wohnung im vierten Stock liegt und das Haus keinen Aufzug hat! Wir mussten also jeden Karton und jedes Möbelstück die Treppe hinauftragen. Besonders der Kühlschrank war ein Problem. Am Ende hat uns mein neuer Nachbar, Herr Becker, gezeigt, wie man ihn am besten trägt. Er ist zwar schon über sechzig, aber er kennt viele Tricks.\nAm Abend waren wir alle sehr müde, aber glücklich. Als Dankeschön habe ich für alle Koshari gekocht, ein typisches Gericht aus Ägypten. Herr Becker hatte es noch nie probiert und wollte sofort das Rezept haben.\nNächsten Monat möchte ich eine kleine Einweihungsparty machen. Dann lade ich natürlich auch Herrn Becker ein!\n\nBis bald,\neuer Karim' },
        beispiel: { nr: 0, t: 'Karim wohnt jetzt in einer eigenen Wohnung.', l: 'R' },
        items: [
          { nr: 1, t: 'Karim hat vor dem Umzug allein gewohnt.', l: 'F', beleg: 'nachdem ich fast ein Jahr bei meinem Cousin gewohnt hatte', ar: 'كان يسكن عند ابن عمه، لا وحده.' },
          { nr: 2, t: 'Karim hat kein Umzugsunternehmen genommen, weil es zu teuer war.', l: 'R', beleg: 'Als ich aber die Preise gesehen habe, habe ich meine Meinung schnell geändert.', ar: 'غيّر رأيه بعد أن رأى الأسعار، أي أنها كانت غالية. المعنى نفسه بكلمات أخرى.' },
          { nr: 3, t: 'Alle Freunde aus dem Deutschkurs haben beim Umzug geholfen.', l: 'F', beleg: 'fast alle Zeit – nur Ahmed musste arbeiten', ar: '„fast alle“ تعني تقريبًا الجميع، فأحمد لم يساعد. فخّ كلمة alle.' },
          { nr: 4, t: 'Karim hatte nicht daran gedacht, dass es im Haus keinen Aufzug gibt.', l: 'R', beleg: 'Leider hatte ich vergessen, dass … das Haus keinen Aufzug hat!', ar: '„vergessen“ = „nicht daran gedacht“: المعنى نفسه.' },
          { nr: 5, t: 'Der Nachbar hat erklärt, wie man den Kühlschrank tragen kann.', l: 'R', beleg: 'hat uns mein neuer Nachbar … gezeigt, wie man ihn am besten trägt', ar: 'الضمير ihn يعود على الثلاجة (der Kühlschrank). gezeigt ≈ erklärt.' },
          { nr: 6, t: 'Herr Becker kannte das ägyptische Gericht schon.', l: 'F', beleg: 'Herr Becker hatte es noch nie probiert', ar: '„noch nie probiert“ = لم يتذوّقه من قبل أبدًا، فهو لم يكن يعرفه.' }
        ]
      }
    },

    // ------------------------------------------------------------------ HÖREN TEIL 1
    {
      id: 'h1', modul: 'Hören', nr: 1, ic: '🎧', farbe: 'h',
      name: 'Kurze Texte · Ansagen und Nachrichten', name_ar: 'نصوص قصيرة: إعلانات ورسائل صوتية',
      dauer: 'ca. 10 Minuten', umfang: '5 Texte · 10 Aufgaben', punkte: '10 von 30 Punkten',
      was: 'تسمع خمسة نصوص قصيرة من الحياة اليومية: رسالة على المجيب الآلي، إعلان في محطة القطار، نشرة الطقس، إعلان في متجر … ولكل نص سؤالان: الأول صح أو خطأ (Richtig / Falsch)، والثاني اختيار من ثلاثة (a / b / c). تسمع كل نص مرتين.',
      bewertung: [['1 Punkt pro Aufgabe', 'نقطة لكل سؤال', 'تُحوَّل نقاط الاستماع كلها (30) إلى 100. تحتاج إلى 60 نقطة للنجاح.', 10]],
      schritte: [
        ['اقرأ السؤالين قبل الاستماع', 'لديك وقت قصير قبل كل نص. اعرف ما الذي تبحث عنه: يوم؟ ساعة؟ رصيف؟ سعر؟'],
        ['الاستماع الأول: أجب', 'ركّز على المعلومة المطلوبة فقط، ولا تحاول فهم كل كلمة.'],
        ['الاستماع الثاني: تأكّد', 'راجع إجابتك، وانتبه خاصة إلى التغييرات: „nicht …, sondern …“ و „statt“.'],
        ['لا تترك سؤالًا', 'لا خصم على الخطأ.']
      ],
      zeitplan: [['قبل كل نص', 'اقرأ السؤالين'], ['مرتان', 'استمع وأجب']],
      fallen: [
        'غالبًا تسمع الخيارات الثلاثة (a و b و c) كلها في النص، لكن واحدًا منها فقط هو الصحيح.',
        'التغيير: „nicht von Gleis 7, sondern von Gleis 11“ ← الإجابة 11.',
        'الزمن: „am Vormittag“ و „ab dem Nachmittag“؛ انتبه لأي وقت يسأل السؤال.',
        'الأرقام المتشابهة: siebzehn (17) و siebzig (70)، dreizehn (13) و dreißig (30).',
        'الشرط: „wer mehr als 50 Euro einkauft, bekommt …“ ← الشرط هو المبلغ، لا نوع المنتج.'
      ],
      redemittel: [
        { t: 'Typische Wörter · كلمات متكررة', r: [['fällt aus / findet nicht statt', 'أُلغي / لا يُقام'], ['Verspätung', 'تأخير'], ['statt / nicht …, sondern …', 'بدلًا من / ليس …، بل …'], ['in dringenden Fällen', 'في الحالات العاجلة'], ['Rabatt / Gutschein', 'خصم / قسيمة'], ['bewölkt / Gewitter', 'غائم / عاصفة رعدية']] }
      ],
      aufgabe: {
        anweisung: 'Sie hören fünf kurze Texte. Sie hören jeden Text zweimal.\nZu jedem Text lösen Sie zwei Aufgaben. Wählen Sie bei jeder Aufgabe die richtige Lösung.',
        texte: [
          { titel: 'Text 1', lines: [{ s: 'w', r: 1.08, t: 'Hallo Mona, hier ist Petra aus dem Deutschkurs. Du, ich wollte dir nur sagen, dass der Kurs am Donnerstag ausfällt, weil Frau Schneider krank ist. Wir holen die Stunde nächste Woche nach, und zwar am Freitag um achtzehn Uhr, also eine Stunde später als sonst. Ach ja, und bring bitte das Arbeitsbuch mit, wir machen dann zusammen einen Modelltest. Bis dann, tschüss!' }],
            items: [
              { nr: 1, typ: 'rf', t: 'Der Kurs findet am Donnerstag nicht statt.', l: 'R', ar: '„der Kurs fällt aus“ = لا يُقام الدرس.' },
              { nr: 2, typ: 'abc', t: 'Am Freitag beginnt der Kurs um …', o: ['17 Uhr.', '18 Uhr.', '19 Uhr.'], l: 1, ar: '„am Freitag um achtzehn Uhr“. الساعة 17 هي الموعد المعتاد (eine Stunde später als sonst).' }
            ] },
          { titel: 'Text 2', lines: [{ s: 'm', r: 1.08, t: 'Sehr geehrte Fahrgäste, eine Information zum ICE fünfhundertachtundsiebzig nach Berlin, planmäßige Abfahrt vierzehn Uhr zwölf. Der Zug hat heute etwa zwanzig Minuten Verspätung. Bitte beachten Sie außerdem: Der Zug fährt heute nicht von Gleis sieben, sondern von Gleis elf ab. Die Wagen eins bis fünf halten im Abschnitt A. Wir bitten um Entschuldigung.' }],
            items: [
              { nr: 3, typ: 'rf', t: 'Der Zug nach Berlin fährt pünktlich ab.', l: 'F', ar: 'القطار متأخر نحو 20 دقيقة (Verspätung).' },
              { nr: 4, typ: 'abc', t: 'Der Zug fährt heute ab …', o: ['Gleis 5.', 'Gleis 7.', 'Gleis 11.'], l: 2, ar: '„nicht von Gleis sieben, sondern von Gleis elf“. الرقم 5 هو رقم العربات، لا الرصيف.' }
            ] },
          { titel: 'Text 3', lines: [{ s: 'w', a: 'at', t: 'Und nun das Wetter für Oberösterreich: Am Vormittag ist es noch bewölkt, und im Bergland kann es regnen. Ab dem Nachmittag scheint dann überall die Sonne, bei Temperaturen bis zweiundzwanzig Grad. Am Wochenende wird es noch wärmer: Am Samstag erwarten wir bis zu siebenundzwanzig Grad. Am Sonntag kommen dann von Westen Gewitter.' }],
            items: [
              { nr: 5, typ: 'rf', t: 'Am Nachmittag regnet es im Bergland.', l: 'F', ar: 'المطر في المناطق الجبلية في الصباح (am Vormittag)، وبعد الظهر تشرق الشمس في كل مكان.' },
              { nr: 6, typ: 'abc', t: 'Am Samstag …', o: ['gibt es Gewitter.', 'wird es bis zu 27 Grad warm.', 'ist es bewölkt.'], l: 1, ar: 'العواصف الرعدية يوم الأحد، والغيوم صباح اليوم. السبت: حتى 27 درجة.' }
            ] },
          { titel: 'Text 4', lines: [{ s: 'w2', t: 'Liebe Kundinnen und Kunden, nur heute bis zwanzig Uhr: In unserer Abteilung für Haushaltswaren im dritten Stock bekommen Sie dreißig Prozent Rabatt auf alle Kaffeemaschinen. Und wer heute für mehr als fünfzig Euro einkauft, bekommt an der Kasse einen Gutschein für eine Tasse Kaffee in unserem Café im Erdgeschoss. Vielen Dank für Ihren Einkauf!' }],
            items: [
              { nr: 7, typ: 'rf', t: 'Das Angebot gilt nur heute.', l: 'R', ar: '„nur heute bis zwanzig Uhr“.' },
              { nr: 8, typ: 'abc', t: 'Einen Gutschein bekommt man, wenn man …', o: ['eine Kaffeemaschine kauft.', 'für mehr als 50 Euro einkauft.', 'im Café etwas trinkt.'], l: 1, ar: 'الشرط: „wer … für mehr als fünfzig Euro einkauft“. الخياران الآخران مذكوران في النص، لكنهما ليسا الشرط.' }
            ] },
          { titel: 'Text 5', lines: [{ s: 'm2', a: 'ch', r: 0.95, t: 'Guten Tag, hier ist die Praxis Doktor Hoffmann. Wir haben von Montag, dem dritten August, bis Freitag, dem vierzehnten August, Urlaub. In dringenden Fällen wenden Sie sich bitte an die Praxis Doktor Krüger in der Lindenstraße zwölf. Rezepte können Sie noch bis zum einunddreißigsten Juli bei uns abholen. Ab dem siebzehnten August sind wir wieder für Sie da.' }],
            items: [
              { nr: 9, typ: 'rf', t: 'Rezepte kann man auch während des Urlaubs in der Praxis abholen.', l: 'F', ar: 'الوصفات حتى 31 يوليو فقط، أي قبل الإجازة.' },
              { nr: 10, typ: 'abc', t: 'In dringenden Fällen soll man …', o: ['ins Krankenhaus gehen.', 'zu einer anderen Praxis gehen.', 'Doktor Hoffmann anrufen.'], l: 1, ar: '„wenden Sie sich bitte an die Praxis Doktor Krüger“ = عيادة أخرى.' }
            ] }
        ]
      }
    },

    // ------------------------------------------------------------------ SPRECHEN TEIL 1
    {
      id: 'sp1', modul: 'Sprechen', nr: 1, ic: '🗣️', farbe: 'sp',
      name: 'Gemeinsam etwas planen', name_ar: 'التخطيط لشيء معًا',
      dauer: 'circa 3 Minuten', umfang: 'Gespräch zu zweit', punkte: '28 von 100 Punkten (+ Aussprache)',
      was: 'تتحدث مع شريكك في الامتحان (أو مع الممتحن) لتخطّطا معًا لشيء ما: حفلة، زيارة، رحلة … على ورقة المهمة أربع نقاط أو خمس، ثم «…» تعني: أضف فكرة من عندك. تقدّمان اقتراحات، وتردّان على اقتراحات الشريك (موافقة أو رفض مع اقتراح بديل)، ثم تتفقان على خطة. في الجزء الأول تخاطب شريكك بـ du.',
      bewertung: [
        ['Erfüllung', 'تنفيذ المهمة', 'اقتراحات، وردود، واتفاق، بالقدر الكافي. ليس ضروريًّا أن تناقش كل النقاط على الورقة.', 8],
        ['Interaktion', 'التفاعل', 'تبدأ الحديث، وتبقيه مستمرًا، وتردّ على شريكك، وتسأله عن رأيه. لا تتكلم وحدك، ولا تترك شريكك يتكلم وحده.', 4],
        ['Wortschatz', 'المفردات', 'عبارات متنوعة للاقتراح والموافقة والرفض. اللغة العامية مقبولة في هذا الجزء.', 8],
        ['Strukturen', 'القواعد', 'جمل فرعية (weil, dass, wenn)، و Konjunktiv II (könnten, würde, wäre)، وتنوّع الأزمنة.', 8]
      ],
      bewertung_hinweis: 'النطق (Aussprache) يُقيَّم مرة واحدة للأجزاء الثلاثة معًا (16 نقطة). الجزء الثاني (عرض تقديمي) والثالث (تعليق وأسئلة) لهما صفحتان خاصتان.',
      schritte: [
        ['التحضير (15 دقيقة للأجزاء الثلاثة كلها)', 'اكتب لكل نقطة اقتراحًا واحدًا وسببًا واحدًا. اكتب كلمات قليلة لا جملًا كاملة، فالمطلوب أن تتكلم بحرية.'],
        ['ابدأ الحديث', 'سلّم على شريكك واذكر الموقف: „Wollen wir zusammen … organisieren?“'],
        ['نقطة نقطة: اقتراح ← رد ← قرار', 'اقترح، واسأل „Was meinst du?“، ثم ردّ على اقتراح شريكك: وافق مرة، وارفض مرة مع سبب واقتراح بديل.'],
        ['أضف فكرة «…»', 'مثلًا: المال، الهدية، من يتولى أي مهمة.'],
        ['لخّص في النهاية', '„Also, wir machen es so: …“ هكذا يعرف الممتحن أنكما اتفقتما.']
      ],
      zeitplan: [['3 Min.', 'الحديث كله'], ['30–40 Sek.', 'لكل نقطة تقريبًا']],
      fallen: [
        'أن يتكلم كل واحد كأنه يلقي خطبة دون أن يردّ على شريكه: هذا يُخسرك درجة التفاعل.',
        'الموافقة على كل شيء („Ja, gut.“) فقط: ارفض مرة واحدة على الأقل مع سبب واقتراح بديل.',
        'استخدام Sie مع الشريك. في هذا الجزء الصيغة الطبيعية هي du.',
        'الصمت الطويل: استخدم عبارات لكسب الوقت: „Hm, lass mich kurz überlegen …“.',
        'نسيان الخلاصة في النهاية.'
      ],
      redemittel: [
        { t: 'Gespräch beginnen · بدء الحديث', r: [['Wollen wir zusammen … planen?', 'هل نخطط معًا لـ …؟'], ['Wir müssen noch überlegen, wann / wo …', 'يجب أن نفكر بعدُ: متى / أين …']] },
        { t: 'Vorschlag machen · تقديم اقتراح', r: [['Ich schlage vor, dass wir …', 'أقترح أن …'], ['Wie wäre es mit …? / Wie wäre es, wenn …?', 'ما رأيك في …؟ / ما رأيك لو …؟'], ['Wir könnten doch …', 'يمكننا مثلًا أن …'], ['Was hältst du von …?', 'ما رأيك في …؟']] },
        { t: 'Zustimmen · الموافقة', r: [['Das ist eine gute Idee!', 'هذه فكرة جيدة!'], ['Einverstanden. / Das machen wir so.', 'موافق. / سنفعل ذلك.'], ['Die Idee gefällt mir sehr gut.', 'الفكرة تعجبني جدًّا.']] },
        { t: 'Ablehnen + Gegenvorschlag · الرفض مع بديل', r: [['Hm, ich weiß nicht. … ist zu teuer / zu weit.', 'لست متأكدًا. … غالٍ جدًّا / بعيد جدًّا.'], ['Das finde ich nicht so gut, weil …', 'لا أراه جيدًا جدًّا، لأن …'], ['Was hältst du davon, wenn wir stattdessen …?', 'ما رأيك لو … بدلًا من ذلك؟']] },
        { t: 'Nachfragen · سؤال الشريك', r: [['Was meinst du?', 'ما رأيك؟'], ['Hast du eine Idee?', 'هل لديك فكرة؟'], ['Wer kümmert sich um …?', 'من يتولى أمر …؟']] },
        { t: 'Zusammenfassen · التلخيص', r: [['Also, wir machen es so: …', 'إذن سنفعل ذلك هكذا: …'], ['Dann fassen wir zusammen: …', 'لنلخّص إذن: …']] }
      ],
      aufgabe: {
        titel: 'Teil 1 · Gemeinsam etwas planen · Dauer: circa drei Minuten',
        situation: 'Ein Teilnehmer aus Ihrem Deutschkurs, Omar, zieht nächsten Monat nach Hamburg, weil er dort eine Arbeitsstelle gefunden hat.\nSie möchten zusammen mit Ihrer Gesprächspartnerin / Ihrem Gesprächspartner eine kleine Abschiedsfeier für ihn organisieren.',
        anweisung: 'Sprechen Sie über die Punkte unten, machen Sie Vorschläge und reagieren Sie auf die Vorschläge Ihrer Gesprächspartnerin / Ihres Gesprächspartners.\nPlanen und entscheiden Sie gemeinsam, was Sie tun möchten.',
        kasten: 'Abschiedsfeier für Omar planen',
        punkte: ['Wann und wo feiern?', 'Wen einladen?', 'Essen und Getränke?', 'Geschenk?', '…'],
        situation_ar: 'زميلك في دورة الألمانية، عمر، سينتقل الشهر القادم إلى هامبورغ لأنه وجد عملًا هناك. خطِّطا معًا لحفلة وداع صغيرة له: متى وأين؟ من ندعو؟ الطعام والمشروبات؟ الهدية؟ وفكرة إضافية من عندكما.',
        dialog: [
          { s: 'A', t: 'Hallo Sara! Du hast sicher schon gehört, dass Omar nächsten Monat nach Hamburg zieht. Wollen wir zusammen eine kleine Abschiedsfeier für ihn organisieren?', f: 'Gespräch beginnen' },
          { s: 'B', t: 'Ja, gern! Das ist eine schöne Idee. Wann sollen wir denn feiern?', f: 'Zustimmen + Nachfragen' },
          { s: 'A', t: 'Was hältst du von nächstem Freitag nach dem Kurs? Dann haben die meisten Zeit.', f: 'Vorschlag' },
          { s: 'B', t: 'Freitag passt mir gut. Aber wo sollen wir feiern? Im Kursraum ist es vielleicht ein bisschen langweilig.', f: 'Zustimmen + neue Frage' },
          { s: 'A', t: 'Da hast du recht. Ich schlage vor, dass wir in ein Restaurant gehen. Omar isst doch so gern Pizza.', f: 'Vorschlag' },
          { s: 'B', t: 'Hm, ich weiß nicht. Ein Restaurant ist für viele Teilnehmer zu teuer. Was hältst du davon, wenn wir im Park grillen? Jetzt im Sommer ist das Wetter meistens schön.', f: 'Ablehnen + Gegenvorschlag' },
          { s: 'A', t: 'Das ist eine gute Idee! Und wenn es regnet, können wir im Gemeinschaftsraum der Sprachschule feiern.', f: 'Zustimmen + Ergänzung' },
          { s: 'B', t: 'Einverstanden. Wen sollen wir einladen? Nur unseren Kurs oder auch Omars andere Freunde?', f: 'Nachfragen' },
          { s: 'A', t: 'Ich finde, wir sollten den ganzen Kurs und natürlich unsere Lehrerin, Frau Wagner, einladen. Das sind dann ungefähr fünfzehn Personen.', f: 'Meinung + Vorschlag' },
          { s: 'B', t: 'Gut. Und wie machen wir das mit dem Essen? Sollen wir alles kaufen?', f: 'Nachfragen' },
          { s: 'A', t: 'Nein, ich würde vorschlagen, dass jeder etwas mitbringt, zum Beispiel Salat, Brot oder Kuchen. Ich kann Falafel machen.', f: 'Vorschlag' },
          { s: 'B', t: 'Super, und ich kümmere mich um die Getränke und die Grillsachen. Ach ja, wir brauchen noch ein Geschenk. Hast du eine Idee?', f: 'Aufgabe übernehmen + Nachfragen' },
          { s: 'A', t: 'Wie wäre es mit einem Fotobuch mit Bildern aus dem Kurs? Dann kann Omar sich immer an uns erinnern.', f: 'Vorschlag' },
          { s: 'B', t: 'Die Idee gefällt mir sehr gut! Jeder kann ein paar Fotos und einen kurzen Gruß schicken. Wie viel soll jeder bezahlen?', f: 'Zustimmen + eigene Idee (…)' },
          { s: 'A', t: 'Ich denke, fünf Euro pro Person sind genug. Ich sammle das Geld im Kurs ein.', f: 'Vorschlag' },
          { s: 'B', t: 'Prima. Dann fassen wir zusammen: Wir grillen nächsten Freitag im Park, jeder bringt etwas zu essen mit, ich kaufe die Getränke, und du sammelst das Geld für das Fotobuch.', f: 'Zusammenfassen' },
          { s: 'A', t: 'Genau, so machen wir es. Ich schreibe heute Abend allen eine Nachricht.', f: 'Gespräch beenden' }
        ]
      }
    }
  ]
};
