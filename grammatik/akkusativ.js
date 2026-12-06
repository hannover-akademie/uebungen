/* Grammatiktrainer – Modul Akkusativ (A1–B1, Netzwerk neu)
   Markierung in Texten: [m:…] maskulin (blau) · [f:…] feminin (rot) · [n:…] neutral (grün) · [p:…] Plural (orange)
   **…** = Akkusativ-Form hervorheben · *…* = markiertes Wort (Übung „Nominativ oder Akkusativ?“) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA.akkusativ = {
  id: 'akkusativ', titel: 'Der Akkusativ', ar: 'حالة المفعول به (Akkusativ)', niveau: 'A1–B1',
  intro: 'الـ Akkusativ هو حالة المفعول به في الجملة الألمانية: الشخص أو الشيء الذي يقع عليه الفعل. ستتعلّم هنا متى نستخدمه، وكيف تتغيّر الأدوات والضمائر، وما الأفعال وحروف الجر التي تحتاج إليه، ثم تتدرّب خطوة بخطوة.',

  erklaerung: [
    { titel: 'Wer? – Wen? – Was?', ar: 'الفاعل والمفعول به', svg: 'szene',
      text: 'في كل جملة فاعل يقوم بالفعل، ونسأل عنه بـ Wer? (مَن؟) أو Was? (ما؟)، ويكون في حالة Nominativ. أما الشخص أو الشيء الذي يقع عليه الفعل (المفعول به) فنسأل عنه بـ Wen? (مَن؟ للأشخاص) أو Was? (ماذا؟ للأشياء)، ويكون في حالة Akkusativ.',
      bsp: [['[m:Der Mann] kauft [m:den Apfel].', 'الرجل يشتري التفاحة.'],
            ['Wen besuchst du? – Ich besuche [m:meinen Opa].', 'مَن تزور؟ – أزور جدّي.'],
            ['Was trinkst du? – Ich trinke [m:einen Kaffee].', 'ماذا تشرب؟ – أشرب قهوة.']] },
    { titel: 'Nur der Maskulin ändert sich', ar: 'المذكر فقط يتغيّر', svg: 'artikel',
      text: 'الخبر الجيد: في الـ Akkusativ يتغيّر المذكر فقط: der → den. أما المؤنث (die) والمحايد (das) والجمع (die) فتبقى كما هي في الـ Nominativ.',
      bsp: [['Das ist [m:der Tisch]. Ich kaufe [m:den Tisch].', 'هذه هي الطاولة. أشتري الطاولة.'],
            ['Das ist [f:die Lampe]. Ich kaufe [f:die Lampe].', 'هذا هو المصباح. أشتري المصباح.'],
            ['Das ist [n:das Sofa]. Ich kaufe [n:das Sofa].', 'هذه هي الأريكة. أشتري الأريكة.'],
            ['Das sind [p:die Stühle]. Ich kaufe [p:die Stühle].', 'هذه هي الكراسي. أشتري الكراسي.']] },
    { titel: 'ein, kein, mein … + en', ar: 'أداة النكرة والنفي والملكية', svg: 'ein',
      text: 'ein و kein وأدوات الملكية (mein, dein, sein, ihr, unser, euer, Ihr) تتبع القاعدة نفسها: تُضاف النهاية ‎-en مع المذكر فقط. ولا توجد ein في الجمع، فنقول: Ich habe Kinder. / Ich habe keine Kinder.',
      bsp: [['Ich habe [m:einen Bruder] und [f:eine Schwester].', 'لديّ أخ وأخت.'],
            ['Wir haben [n:kein Auto].', 'ليس لدينا سيارة.'],
            ['Hast du [m:deinen Schlüssel]?', 'هل معك مفتاحك؟']] },
    { titel: 'Personalpronomen: mich, dich, ihn …', ar: 'الضمائر الشخصية', svg: 'pronomen',
      text: 'للضمائر الشخصية أيضًا صيغة Akkusativ: ich → mich، du → dich، er → ihn، wir → uns، ihr → euch. أما sie و es و Sie فلا تتغيّر. انتبه: الضمير يتبع جنس الاسم في الألمانية، لا في العربية: der Film → ihn، die Tasche → sie، das Buch → es.',
      bsp: [['Ich liebe **dich**.', 'أحبّك.'],
            ['[m:Der Film]? Ich finde **ihn** toll.', 'الفيلم؟ أجده رائعًا.'],
            ['[f:Die Tasche]? Ich nehme **sie**.', 'الحقيبة؟ سآخذها.']] },
    { titel: 'n-Deklination: den Kollegen', ar: 'أسماء مذكرة تأخذ ‎-(e)n', svg: '',
      text: 'بعض الأسماء المذكرة تأخذ ‎-(e)n في كل الحالات ما عدا الـ Nominativ المفرد. أغلبها أسماء أشخاص أو حيوانات تنتهي بـ ‎-e (der Kollege, der Junge, der Kunde)، أو مهن مثل der Student و der Polizist، وكذلك der Herr و der Nachbar و der Mensch و der Name.',
      bsp: [['Ich frage [m:den Kollegen].', 'أسأل الزميل.'],
            ['Kennst du [m:den Herrn] dort?', 'هل تعرف السيد الواقف هناك؟'],
            ['Wir besuchen [m:unseren Nachbarn].', 'نزور جارنا.']] },
    { titel: 'es gibt + Akkusativ', ar: 'يوجد', svg: '',
      text: 'التعبير es gibt (يوجد / توجد) يأتي بعده دائمًا الـ Akkusativ، لأنّ ما يوجد هو مفعول به للفعل geben.',
      bsp: [['In der Stadt gibt es [m:einen Park].', 'توجد في المدينة حديقة.'],
            ['Gibt es hier [m:keinen Supermarkt]?', 'ألا يوجد هنا سوبرماركت؟']] },
    { titel: 'Präpositionen mit Akkusativ', ar: 'حروف الجر مع Akkusativ', svg: 'praep',
      text: 'بعد durch و für و gegen و ohne و um يأتي الاسم دائمًا في الـ Akkusativ. وللحفظ السهل: DOGFU = durch, ohne, gegen, für, um. وتأخذ الـ Akkusativ أيضًا: bis و entlang و pro و per و wider. القائمة كاملة في قسم «حروف الجر».',
      bsp: [['Das Geschenk ist für [m:meinen Vater].', 'الهدية لأبي.'],
            ['Wir gehen durch [m:den Park].', 'نمشي عبر الحديقة.']] },
    { titel: 'Zeitangaben im Akkusativ', ar: 'تعبيرات الزمن (B1)', svg: '',
      text: 'بعض تعبيرات الزمن التي تأتي بدون حرف جر تكون في الـ Akkusativ: jeden Tag، nächsten Montag، letzte Woche، das ganze Jahr.',
      bsp: [['Ich gehe [m:jeden Tag] spazieren.', 'أتمشّى كل يوم.'],
            ['[m:Nächsten Monat] fahren wir nach Kairo.', 'الشهر القادم نسافر إلى القاهرة.'],
            ['Ich habe [n:das ganze Wochenende] gelernt.', 'ذاكرت طوال عطلة نهاية الأسبوع.']] }
  ],

  tabellen: [
    { titel: 'Artikel im Nominativ und Akkusativ', ar: 'الأدوات في Nominativ و Akkusativ',
      kopf: ['', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['Nominativ', 'der · ein · kein · mein', 'die · eine · keine · meine', 'das · ein · kein · mein', 'die · – · keine · meine'],
               ['Akkusativ', '**den · einen · keinen · meinen**', 'die · eine · keine · meine', 'das · ein · kein · mein', 'die · – · keine · meine']],
      hinweis: 'العمود الوحيد الذي يتغيّر هو المذكر.' },
    { titel: 'Personalpronomen', ar: 'الضمائر الشخصية',
      kopf: ['Nominativ', 'Akkusativ', 'بالعربية'],
      zeilen: [['ich', '**mich**', 'ـني'], ['du', '**dich**', 'ـكَ / ـكِ'], ['er', '**ihn**', 'ـهُ'], ['sie', 'sie', 'ـها'], ['es', 'es', 'ـهُ'],
               ['wir', '**uns**', 'ـنا'], ['ihr', '**euch**', 'ـكم'], ['sie', 'sie', 'ـهم'], ['Sie', 'Sie', 'حضرتك (رسمي)']] },
    { titel: 'Fragewörter', ar: 'أدوات الاستفهام',
      kopf: ['', 'Personen', 'Sachen'],
      zeilen: [['Nominativ', 'wer?', 'was?'], ['Akkusativ', '**wen?**', 'was?']] },
    { titel: 'Adjektivendungen im Akkusativ (A2/B1)', ar: 'نهايات الصفات في Akkusativ',
      kopf: ['', 'maskulin', 'feminin', 'neutral', 'Plural'],
      zeilen: [['bestimmter Artikel', 'den neu**en** Tisch', 'die neu**e** Lampe', 'das neu**e** Sofa', 'die neu**en** Stühle'],
               ['unbestimmter Artikel', 'einen neu**en** Tisch', 'eine neu**e** Lampe', 'ein neu**es** Sofa', 'neu**e** Stühle'],
               ['ohne Artikel', 'heiß**en** Tee', 'kalt**e** Milch', 'kalt**es** Wasser', 'frisch**e** Äpfel']],
      hinweis: 'بعد keine و meine وغيرهما في الجمع تأخذ الصفة ‎-en: keine neuen Stühle.' },
    { titel: 'n-Deklination', ar: 'أسماء مذكرة تأخذ ‎-(e)n',
      kopf: ['Nominativ', 'Akkusativ'],
      zeilen: [['der Kollege', 'den Kollege**n**'], ['der Junge', 'den Junge**n**'], ['der Kunde', 'den Kunde**n**'], ['der Student', 'den Student**en**'],
               ['der Polizist', 'den Polizist**en**'], ['der Mensch', 'den Mensch**en**'], ['der Herr', 'den Herr**n**'], ['der Nachbar', 'den Nachbar**n**'], ['der Name', 'den Name**n**']] }
  ],

  // [Infinitiv, Arabisch, Perfekt, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['haben', 'يملك / لديه', 'hat gehabt', 'Ich habe [m:einen Bruder].', 'لديّ أخ.'],
      ['brauchen', 'يحتاج إلى', 'hat gebraucht', 'Wir brauchen [m:einen Tisch].', 'نحتاج إلى طاولة.'],
      ['kaufen', 'يشتري', 'hat gekauft', 'Sie kauft [f:eine Jacke].', 'تشتري سترة.'],
      ['sehen', 'يرى', 'hat gesehen', 'Siehst du [m:den Bus]?', 'هل ترى الحافلة؟'],
      ['essen', 'يأكل', 'hat gegessen', 'Ich esse [m:einen Apfel].', 'آكل تفاحة.'],
      ['trinken', 'يشرب', 'hat getrunken', 'Er trinkt [m:einen Tee].', 'يشرب شايًا.'],
      ['suchen', 'يبحث عن', 'hat gesucht', 'Ich suche [f:eine Wohnung].', 'أبحث عن شقة.'],
      ['finden', 'يجد', 'hat gefunden', 'Ich finde [m:meinen Schlüssel] nicht.', 'لا أجد مفتاحي.'],
      ['lesen', 'يقرأ', 'hat gelesen', 'Sie liest [n:ein Buch].', 'تقرأ كتابًا.'],
      ['besuchen', 'يزور', 'hat besucht', 'Ich besuche [m:meinen Opa].', 'أزور جدّي.'],
      ['nehmen', 'يأخذ', 'hat genommen', 'Ich nehme [f:die Suppe].', 'سآخذ الحساء.'],
      ['kennen', 'يعرف', 'hat gekannt', 'Kennst du [m:den Mann]?', 'هل تعرف الرجل؟'],
      ['bestellen', 'يطلب (في المطعم)', 'hat bestellt', 'Wir bestellen [f:eine Pizza].', 'نطلب بيتزا.'],
      ['schreiben', 'يكتب', 'hat geschrieben', 'Ich schreibe [f:eine E-Mail].', 'أكتب رسالة إلكترونية.'],
      ['anrufen', 'يتّصل بـ', 'hat angerufen', 'Ich rufe [m:meinen Vater] an.', 'أتّصل بأبي.'],
      ['mögen', 'يحبّ', 'hat gemocht', 'Ich mag [m:den Sommer].', 'أحبّ الصيف.'],
      ['bezahlen', 'يدفع', 'hat bezahlt', 'Er bezahlt [f:die Rechnung].', 'يدفع الفاتورة.']
    ],
    a2: [
      ['vergessen', 'ينسى', 'hat vergessen', 'Ich habe [m:den Termin] vergessen.', 'نسيت الموعد.'],
      ['verlieren', 'يفقد', 'hat verloren', 'Sie hat [n:ihr Handy] verloren.', 'فقدت هاتفها.'],
      ['reparieren', 'يصلح', 'hat repariert', 'Der Mechaniker repariert [n:das Auto].', 'الميكانيكي يصلح السيارة.'],
      ['mieten', 'يستأجر', 'hat gemietet', 'Wir mieten [f:eine Ferienwohnung].', 'نستأجر شقة للعطلة.'],
      ['einladen', 'يدعو', 'hat eingeladen', 'Ich lade [p:meine Freunde] ein.', 'أدعو أصدقائي.'],
      ['bekommen', 'يحصل على / يتلقّى', 'hat bekommen', 'Er hat [m:einen Brief] bekommen.', 'وصلته رسالة.'],
      ['tragen', 'يرتدي / يحمل', 'hat getragen', 'Sie trägt [m:einen roten Mantel].', 'ترتدي معطفًا أحمر.'],
      ['waschen', 'يغسل', 'hat gewaschen', 'Ich wasche [f:die Wäsche].', 'أغسل الملابس.'],
      ['putzen', 'ينظّف', 'hat geputzt', 'Wir putzen [f:die Küche].', 'ننظّف المطبخ.'],
      ['aufräumen', 'يرتّب', 'hat aufgeräumt', 'Räum bitte [n:dein Zimmer] auf!', 'رتّب غرفتك من فضلك!'],
      ['verstehen', 'يفهم', 'hat verstanden', 'Ich verstehe [f:die Frage] nicht.', 'لا أفهم السؤال.'],
      ['buchen', 'يحجز', 'hat gebucht', 'Wir haben [m:einen Flug] gebucht.', 'حجزنا رحلة طيران.'],
      ['treffen', 'يقابل', 'hat getroffen', 'Ich treffe [m:meinen Kollegen] im Café.', 'أقابل زميلي في المقهى.'],
      ['benutzen', 'يستخدم', 'hat benutzt', 'Benutzt du [m:den Computer]?', 'هل تستخدم الكمبيوتر؟'],
      ['abholen', 'يصطحب / يستلم', 'hat abgeholt', 'Ich hole [p:die Kinder] von der Schule ab.', 'أصطحب الأطفال من المدرسة.'],
      ['vorbereiten', 'يحضّر', 'hat vorbereitet', 'Sie bereitet [n:das Essen] vor.', 'تحضّر الطعام.'],
      ['erreichen', 'يلحق بـ / يصل إلى', 'hat erreicht', 'Wir haben [m:den Zug] noch erreicht.', 'لحقنا بالقطار في آخر لحظة.']
    ],
    b1: [
      ['beantragen', 'يقدّم طلبًا للحصول على', 'hat beantragt', 'Ich beantrage [n:ein Visum].', 'أقدّم طلبًا للحصول على تأشيرة.'],
      ['erledigen', 'ينجز', 'hat erledigt', 'Hast du [p:die Hausaufgaben] erledigt?', 'هل أنجزت الواجبات؟'],
      ['vermissen', 'يفتقد', 'hat vermisst', 'Ich vermisse [f:meine Familie].', 'أفتقد عائلتي.'],
      ['kündigen', 'يُنهي (عقدًا)', 'hat gekündigt', 'Er hat [f:die Wohnung] gekündigt.', 'أنهى عقد الشقة.'],
      ['unterschreiben', 'يوقّع', 'hat unterschrieben', 'Bitte unterschreiben Sie [m:den Vertrag].', 'وقّع العقد من فضلك.'],
      ['überzeugen', 'يُقنع', 'hat überzeugt', 'Das Angebot hat [m:meinen Chef] überzeugt.', 'أقنع العرضُ مديري.'],
      ['verbessern', 'يحسّن', 'hat verbessert', 'Ich möchte [n:mein Deutsch] verbessern.', 'أريد أن أحسّن لغتي الألمانية.'],
      ['organisieren', 'ينظّم', 'hat organisiert', 'Wir organisieren [n:ein Fest].', 'ننظّم حفلًا.'],
      ['erwarten', 'يتوقّع / ينتظر', 'hat erwartet', 'Wir erwarten [m:einen Anruf].', 'ننتظر مكالمة.'],
      ['verschieben', 'يؤجّل', 'hat verschoben', 'Können wir [m:den Termin] verschieben?', 'هل يمكننا تأجيل الموعد؟'],
      ['ablehnen', 'يرفض', 'hat abgelehnt', 'Die Firma hat [m:meinen Antrag] abgelehnt.', 'رفضت الشركة طلبي.'],
      ['beraten', 'يقدّم الاستشارة لـ', 'hat beraten', 'Die Ärztin berät [m:den Patienten].', 'الطبيبة تقدّم الاستشارة للمريض.'],
      ['vermeiden', 'يتجنّب', 'hat vermieden', 'Ich versuche, [m:Stress] zu vermeiden.', 'أحاول أن أتجنّب التوتر.'],
      ['entwickeln', 'يطوّر', 'hat entwickelt', 'Die Firma entwickelt [f:eine neue App].', 'الشركة تطوّر تطبيقًا جديدًا.'],
      ['betreuen', 'يرعى', 'hat betreut', 'Sie betreut [p:ältere Menschen].', 'ترعى كبار السن.'],
      ['anerkennen', 'يعترف بـ / يعادل', 'hat anerkannt', 'Man hat [m:meinen Abschluss] anerkannt.', 'تمّت معادلة شهادتي.']
    ]
  },

  // [Präposition, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['durch', 'عبر / من خلال', 'Wir gehen durch [m:den Park].', 'نمشي عبر الحديقة.', 'durch', ''],
    ['für', 'لـ / من أجل', 'Das Geschenk ist für [m:meinen Vater].', 'الهدية لأبي.', 'fuer', ''],
    ['gegen', 'ضدّ / باتجاه الاصطدام بـ', 'Das Auto ist gegen [m:einen Baum] gefahren.', 'اصطدمت السيارة بشجرة.', 'gegen', 'gegen 8 Uhr = حوالي الساعة الثامنة.'],
    ['ohne', 'بدون', 'Ich trinke Kaffee ohne [m:Zucker].', 'أشرب القهوة بدون سكر.', 'ohne', ''],
    ['um', 'حول', 'Wir sitzen um [m:den Tisch].', 'نجلس حول الطاولة.', 'um', 'um 8 Uhr = في الساعة الثامنة تمامًا.'],
    ['bis', 'حتى', 'Das Angebot gilt bis [m:nächsten Montag].', 'العرض ساري حتى يوم الاثنين القادم.', '', 'غالبًا بدون أداة: bis Montag، bis Kairo.'],
    ['entlang', 'على طول', 'Wir gehen [m:den Fluss] entlang.', 'نمشي على طول النهر.', '', 'تأتي بعد الاسم (B1).'],
    ['pro', 'لكلّ', 'Der Eintritt kostet zehn Euro pro [f:Person].', 'سعر الدخول عشرة يوروهات للشخص.', '', 'غالبًا بدون أداة: pro Tag، pro Stunde (A2).'],
    ['per', 'بواسطة / عن طريق', 'Ich schicke die Rechnung per [f:E-Mail].', 'أرسل الفاتورة بالبريد الإلكتروني.', '', 'غالبًا بدون أداة: per Post، per Telefon (B1).'],
    ['wider', 'ضدّ / رغم', 'Er hat das wider [m:seinen Willen] getan.', 'فعل ذلك رغمًا عنه.', '', 'C1: لغة مكتوبة رسمية، وتعني مثل gegen.']
  ],
  praepHinweis: 'حروف الجر المتغيّرة التسعة (in, an, auf, über, unter, vor, hinter, neben, zwischen) تأخذ الـ Akkusativ عند الحركة والاتجاه (Wohin?): Ich gehe in [m:den Park]. ستتعلّمها في وحدة «Wechselpräpositionen».',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'der, den, die oder das?', ar: 'اختر الأداة المعرّفة الصحيحة', niveau: 'A1', items: [
      { s: 'Ich kaufe ___ Tisch.', o: ['der', 'den', 'das'], a: 1, w: 'Tisch مذكر (der Tisch)، و «kaufen» يأخذ مفعولًا به، إذن: Akkusativ → den.' },
      { s: 'Siehst du ___ Katze?', o: ['der', 'den', 'die'], a: 2, w: 'Katze مؤنث (die Katze)، والمؤنث لا يتغيّر في الـ Akkusativ → die.' },
      { s: '___ Lehrer erklärt die Grammatik.', o: ['Der', 'Den', 'Dem'], a: 0, w: 'Lehrer هنا هو الفاعل (مَن يشرح؟) ← Nominativ: der.' },
      { s: 'Wir besuchen ___ Museum.', o: ['der', 'den', 'das'], a: 2, w: 'Museum محايد (das Museum)، والمحايد لا يتغيّر ← das.' },
      { s: 'Ich finde ___ Schlüssel nicht.', o: ['der', 'den', 'die'], a: 1, w: 'Schlüssel مذكر، وهو المفعول به (ماذا لا أجد؟) ← den.' },
      { s: 'Er liest ___ Zeitung.', o: ['der', 'die', 'den'], a: 1, w: 'Zeitung مؤنث ← die.' },
      { s: 'Kennst du ___ Mann dort?', o: ['der', 'den', 'dem'], a: 1, w: 'مَن تعرف؟ ← Wen? → Akkusativ مذكر: den.' },
      { s: 'Ich esse gern ___ Äpfel aus dem Garten.', o: ['der', 'die', 'den'], a: 1, w: 'Äpfel جمع، والجمع لا يتغيّر في الـ Akkusativ → die.' },
      { s: '___ Bus kommt gleich.', o: ['Der', 'Den', 'Das'], a: 0, w: 'الحافلة هي الفاعل (ما الذي يأتي؟) ← Nominativ: der.' },
      { s: 'Hast du ___ Film gesehen?', o: ['der', 'den', 'das'], a: 1, w: 'Film مذكر، وهو المفعول به لـ sehen → den.' }
    ] },
    { id: 'u2', typ: 'luecke', titel: 'ein, kein, mein …', ar: 'اكتب الكلمة بالنهاية الصحيحة', niveau: 'A1', items: [
      { s: 'Ich habe ___ Bruder. (ein)', a: ['einen'], w: 'Bruder مذكر ومفعول به لـ haben → einen.' },
      { s: 'Wir haben ___ Garten. (kein)', a: ['keinen'], w: 'Garten مذكر ← keinen.' },
      { s: 'Sie sucht ___ Wohnung. (ein)', a: ['eine'], w: 'Wohnung مؤنث ← eine (لا تتغيّر).' },
      { s: 'Ich brauche ___ Auto. (kein)', a: ['kein'], w: 'Auto محايد ← kein بدون نهاية.' },
      { s: 'Hast du ___ Handy? (dein)', a: ['dein'], w: 'Handy محايد ← dein بدون نهاية.' },
      { s: 'Er besucht ___ Oma. (sein)', a: ['seine'], w: 'Oma مؤنث ← seine.' },
      { s: 'Wir lieben ___ Sohn. (unser)', a: ['unseren'], w: 'Sohn مذكر ← unser + en = unseren.' },
      { s: 'Ich vermisse ___ Vater. (mein)', a: ['meinen'], w: 'Vater مذكر ← meinen.' },
      { s: 'Sie haben ___ Kinder. (kein)', a: ['keine'], w: 'Kinder جمع ← keine.' },
      { s: 'Nehmen Sie ___ Mantel mit! (Ihr)', a: ['Ihren'], w: 'Mantel مذكر ← Ihren، بحرف كبير لأنه للمخاطَب الرسمي Sie.' }
    ] },
    { id: 'u3', typ: 'sortieren', titel: 'Nominativ oder Akkusativ?', ar: 'صنّف الكلمة المظلّلة: فاعل أم مفعول به؟', niveau: 'A1–A2',
      gruppen: ['Nominativ', 'Akkusativ'], items: [
      { s: '*Der Hund* spielt im Garten.', a: 0, w: 'مَن يلعب؟ الكلب ← فاعل (Nominativ).' },
      { s: 'Ich rufe *den Arzt* an.', a: 1, w: 'بمن أتّصل؟ ← den Arzt مفعول به (Akkusativ).' },
      { s: '*Den Kuchen* hat meine Mutter gebacken.', a: 1, w: 'الجملة تبدأ بالمفعول به. مَن خبز؟ meine Mutter (فاعل). ماذا خبزت؟ den Kuchen.' },
      { s: 'Heute kommt *mein Onkel*.', a: 0, w: 'مَن يأتي؟ mein Onkel ← فاعل. الفاعل قد يأتي بعد الفعل.' },
      { s: 'Wir brauchen *einen Arzt*.', a: 1, w: 'brauchen يأخذ مفعولًا به ← einen Arzt.' },
      { s: 'Das ist *ein Problem*.', a: 0, w: 'بعد sein (يكون) لا يأتي Akkusativ، بل Nominativ.' },
      { s: 'Gibt es hier *einen Bahnhof*?', a: 1, w: 'بعد es gibt يأتي دائمًا Akkusativ.' },
      { s: 'Morgen besucht *uns* meine Schwester.', a: 1, w: 'uns ضمير مفعول به؛ والفاعل هو meine Schwester.' },
      { s: '*Ihn* kenne ich nicht.', a: 1, w: 'ihn هي صيغة Akkusativ للضمير er.' },
      { s: 'Mein Bruder wird *Lehrer*.', a: 0, w: 'بعد sein و werden و bleiben يأتي Nominativ.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'mich, dich, ihn …', ar: 'اختر الضمير الصحيح', niveau: 'A1–A2', items: [
      { s: 'Der Kuchen ist lecker. Ich esse ___ gern.', o: ['er', 'ihn', 'es'], a: 1, w: 'der Kuchen مذكر ← في الـ Akkusativ: ihn.' },
      { s: 'Die Jacke ist schön. Ich nehme ___.', o: ['sie', 'ihn', 'ihr'], a: 0, w: 'die Jacke مؤنث ← sie.' },
      { s: 'Wo bist du? Ich sehe ___ nicht.', o: ['du', 'dich', 'dir'], a: 1, w: 'du → Akkusativ: dich.' },
      { s: 'Ihr seid zu Hause? Dann besuchen wir ___ morgen.', o: ['ihr', 'euch', 'uns'], a: 1, w: 'ihr → Akkusativ: euch.' },
      { s: 'Herr Weber, ich rufe ___ morgen an.', o: ['Sie', 'Ihnen', 'sie'], a: 0, w: 'Sie الرسمية لا تتغيّر في الـ Akkusativ: Sie.' },
      { s: 'Das Buch ist spannend. Hast du ___ schon gelesen?', o: ['es', 'ihn', 'sie'], a: 0, w: 'das Buch محايد ← es.' },
      { s: 'Mein Opa ist krank. Ich besuche ___ heute.', o: ['er', 'ihn', 'ihm'], a: 1, w: 'mein Opa مذكر ← ihn.' },
      { s: 'Wartest du auf ___? (ich)', o: ['mich', 'mir', 'ich'], a: 0, w: 'warten auf + Akkusativ → mich.' }
    ] },
    { id: 'u5', typ: 'mc', titel: 'durch, für, gegen, ohne, um', ar: 'حروف الجر مع Akkusativ', niveau: 'A1–B1', items: [
      { s: 'Wir laufen ___ Park.', o: ['durch den', 'durch dem', 'durch der'], a: 0, w: 'durch + Akkusativ، و Park مذكر ← durch den Park.' },
      { s: 'Die Blumen sind ___ Mutter.', o: ['für meine', 'für meiner', 'für meinen'], a: 0, w: 'für + Akkusativ، و Mutter مؤنث ← für meine.' },
      { s: 'Ich trinke Tee ___ Zucker.', o: ['ohne', 'durch', 'um'], a: 0, w: 'المعنى «بدون سكر» ← ohne.' },
      { s: 'Das Auto ist ___ Baum gefahren.', o: ['gegen einen', 'gegen einem', 'gegen ein'], a: 0, w: 'gegen + Akkusativ، و Baum مذكر ← gegen einen.' },
      { s: 'Wir sitzen ___ Tisch.', o: ['um den', 'um dem', 'um der'], a: 0, w: 'um (حول) + Akkusativ → um den Tisch.' },
      { s: 'Ich mache das ___ Sohn.', o: ['für meinen', 'für meinem', 'für mein'], a: 0, w: 'für + Akkusativ، و Sohn مذكر ← für meinen.' },
      { s: 'Er ist ___ Plan.', o: ['gegen den', 'gegen dem', 'gegen der'], a: 0, w: 'gegen بمعنى «ضدّ» + Akkusativ → gegen den Plan.' },
      { s: 'Der Kurs beginnt pünktlich ___ 9 Uhr.', o: ['um', 'durch', 'ohne'], a: 0, w: 'مع الساعة بالضبط نستخدم um.' },
      { s: 'Wir gehen ___ Fluss entlang.', o: ['den', 'dem', 'der'], a: 0, w: 'entlang تأتي بعد الاسم وتأخذ Akkusativ → den Fluss entlang.' }
    ] },
    { id: 'u6', typ: 'satzbau', titel: 'Sätze bauen', ar: 'رتّب الكلمات لتكوّن جملة صحيحة', niveau: 'A1–A2', items: [
      { w: ['Ich', 'kaufe', 'einen', 'neuen', 'Tisch'], p: '.', alt: [], ar: 'أشتري طاولة جديدة.', g: 'الفعل في المكان الثاني، والمفعول به المذكر بعده: einen neuen Tisch.' },
      { w: ['Hast', 'du', 'den', 'Schlüssel', 'gefunden'], p: '?', alt: [], ar: 'هل وجدت المفتاح؟', g: 'سؤال بنعم/لا: الفعل المساعد أولًا، والتصريف الثالث (Partizip) في آخر الجملة.' },
      { w: ['Wir', 'besuchen', 'am', 'Sonntag', 'unsere', 'Oma'], p: '.', alt: ['Am Sonntag besuchen wir unsere Oma'], ar: 'نزور جدّتنا يوم الأحد.', g: 'الفعل في المكان الثاني دائمًا؛ ويمكن أن تبدأ الجملة بالزمن: Am Sonntag besuchen wir …' },
      { w: ['Ich', 'rufe', 'dich', 'morgen', 'an'], p: '.', alt: ['Morgen rufe ich dich an'], ar: 'سأتّصل بك غدًا.', g: 'anrufen فعل منفصل: an في آخر الجملة، والضمير dich يأتي مبكرًا بعد الفعل.' },
      { w: ['Das', 'Geschenk', 'ist', 'für', 'meinen', 'Vater'], p: '.', alt: [], ar: 'الهدية لأبي.', g: 'für + Akkusativ → für meinen Vater.' },
      { w: ['Gibt', 'es', 'hier', 'einen', 'Supermarkt'], p: '?', alt: [], ar: 'هل يوجد هنا سوبرماركت؟', g: 'سؤال بنعم/لا يبدأ بالفعل، وبعد es gibt يأتي Akkusativ: einen Supermarkt.' }
    ] },
    { id: 'u7', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'A1–A2', items: [
      { s: 'Ich habe ein Bruder.', f: 2, k: 'einen', w: 'Bruder مذكر ومفعول به ← einen.' },
      { s: 'Wir brauchen der Tisch.', f: 2, k: 'den', w: 'Tisch مذكر ومفعول به لـ brauchen → den.' },
      { s: 'Ich sehe er jeden Tag.', f: 2, k: 'ihn', w: 'الضمير مفعول به ← ihn، وليس er.' },
      { s: 'Das Geschenk ist für mein Vater.', f: 4, k: 'meinen', w: 'für + Akkusativ، و Vater مذكر ← meinen.' },
      { s: 'Kennst du den Kollege?', f: 3, k: 'Kollegen', w: 'Kollege من أسماء n-Deklination → den Kollegen.' },
      { s: 'Er trinkt einen Wasser.', f: 2, k: 'ein', w: 'Wasser محايد (das Wasser) → ein بدون نهاية.' },
      { s: 'Ich gehe durch dem Park.', f: 3, k: 'den', w: 'durch تأخذ دائمًا Akkusativ → den Park.' },
      { s: 'Den Lehrer erklärt die Aufgabe.', f: 0, k: 'Der', w: 'Lehrer هو الفاعل (مَن يشرح؟) ← Nominativ: Der Lehrer.' }
    ] },
    { id: 'u8', typ: 'mc', titel: 'Adjektive im Akkusativ', ar: 'اختر نهاية الصفة الصحيحة', niveau: 'A2–B1', items: [
      { s: 'Ich suche einen ___ Job.', o: ['neue', 'neuen', 'neues'], a: 1, w: 'مذكر في الـ Akkusativ بعد einen → ‎-en.' },
      { s: 'Sie kauft ein ___ Kleid.', o: ['schöne', 'schönen', 'schönes'], a: 2, w: 'محايد بعد ein (بلا نهاية) ← الصفة تأخذ ‎-es.' },
      { s: 'Wir mieten eine ___ Wohnung.', o: ['große', 'großen', 'großes'], a: 0, w: 'مؤنث بعد eine → ‎-e.' },
      { s: 'Siehst du den ___ Mann?', o: ['alte', 'alten', 'altes'], a: 1, w: 'بعد den → ‎-en.' },
      { s: 'Ich trinke gern ___ Tee.', o: ['heiße', 'heißen', 'heißes'], a: 1, w: 'بدون أداة، مذكر في الـ Akkusativ → ‎-en (مثل den).' },
      { s: 'Er hat ___ Freunde.', o: ['nette', 'netten', 'nettes'], a: 0, w: 'جمع بدون أداة ← ‎-e.' },
      { s: 'Ich nehme das ___ Hemd.', o: ['blaue', 'blauen', 'blaues'], a: 0, w: 'بعد das → ‎-e.' },
      { s: 'Sie hat keine ___ Ideen.', o: ['gute', 'guten', 'gutes'], a: 1, w: 'جمع بعد keine → ‎-en.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Auf dem Markt', ar: 'في السوق', niveau: 'A1', stimme: 'w',
      saetze: [
        'Am Samstag geht Samira auf [m:den Markt].',
        'Sie braucht Obst, Gemüse und Brot.',
        'Zuerst kauft sie [n:ein Kilo] Tomaten und [m:einen Salat].',
        'Dann sieht sie [m:ihren Nachbarn], [m:Herrn Fischer].',
        'Er sucht [m:einen Geburtstagskuchen] für [f:seine Frau].',
        'Samira kennt [f:eine gute Bäckerei] in der Nähe.',
        'Am Ende trägt sie [p:zwei volle Taschen] nach Hause.',
        'Leider hat sie [m:den Käse] vergessen!'
      ],
      fragen: [
        { s: 'Was kauft Samira zuerst?', o: ['Tomaten und einen Salat', 'Brot und Käse', 'einen Kuchen'], a: 0, w: 'Zuerst kauft sie ein Kilo Tomaten und einen Salat.' },
        { s: 'Wen sieht Samira auf dem Markt?', o: ['ihren Nachbarn', 'ihre Schwester', 'ihren Lehrer'], a: 0, w: 'Dann sieht sie ihren Nachbarn, Herrn Fischer. لاحظ n-Deklination: den Nachbarn، den Herrn.' },
        { s: 'Welche Form hast du gehört? „Er sucht ___ Geburtstagskuchen.“', o: ['einen', 'ein', 'einem'], a: 0, w: 'Geburtstagskuchen مذكر ومفعول به ← einen.' },
        { s: 'Was hat Samira vergessen?', o: ['den Käse', 'das Brot', 'den Salat'], a: 0, w: 'Leider hat sie den Käse vergessen!' }
      ] },
    { id: 'h2', titel: 'Der Umzug', ar: 'الانتقال إلى شقة جديدة', niveau: 'A2–B1', stimme: 'm',
      saetze: [
        '[m:Letzten Monat] sind wir in [f:eine neue Wohnung] umgezogen.',
        'Für [m:den Umzug] haben wir [m:einen großen Transporter] gemietet.',
        'Mein Bruder hat [p:seine Freunde] mitgebracht, und sie haben [p:die schweren Möbel] getragen.',
        'Ohne [f:ihre Hilfe] hätten wir [n:das ganze Wochenende] gebraucht.',
        'Leider haben wir [m:einen Karton] verloren, in dem unsere Gläser waren.',
        'Wir haben [m:ihn] bis heute nicht gefunden.',
        'Jetzt suchen wir noch [m:einen guten Internetanbieter] und [f:eine Waschmaschine].',
        '[m:Nächsten Samstag] laden wir [p:alle Helfer] zum Essen ein.'
      ],
      fragen: [
        { s: 'Was haben sie für den Umzug gemietet?', o: ['einen Transporter', 'eine Wohnung', 'eine Waschmaschine'], a: 0, w: 'Für den Umzug haben wir einen großen Transporter gemietet.' },
        { s: 'Wer hat die Möbel getragen?', o: ['der Bruder und seine Freunde', 'die Nachbarn', 'eine Umzugsfirma'], a: 0, w: 'Mein Bruder hat seine Freunde mitgebracht, und sie haben die schweren Möbel getragen.' },
        { s: 'Welche Form hast du gehört? „Wir haben ___ bis heute nicht gefunden.“', o: ['ihn', 'er', 'ihm'], a: 0, w: 'der Karton مذكر ← الضمير في الـ Akkusativ: ihn.' },
        { s: 'Wann laden sie die Helfer ein?', o: ['nächsten Samstag', 'letzten Monat', 'heute Abend'], a: 0, w: 'Nächsten Samstag laden wir alle Helfer zum Essen ein. (تعبير زمن في الـ Akkusativ)' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Ich brauche ___ Stift.', o: ['ein', 'einen', 'einem'], a: 1, w: 'Stift مذكر ومفعول به ← einen.' },
    { typ: 'mc', s: '___ Kind spielt im Garten.', o: ['Das', 'Den', 'Dem'], a: 0, w: 'Kind هو الفاعل ← Nominativ: das.' },
    { typ: 'mc', s: 'Wir haben heute ___ Zeit.', o: ['kein', 'keine', 'keinen'], a: 1, w: 'Zeit مؤنث (die Zeit) → keine.' },
    { typ: 'mc', s: 'Siehst du ___? Ich bin hier!', o: ['ich', 'mich', 'mir'], a: 1, w: 'ich → Akkusativ: mich.' },
    { typ: 'mc', s: 'Das ist ein Geschenk für ___.', o: ['du', 'dich', 'dir'], a: 1, w: 'für + Akkusativ → dich.' },
    { typ: 'mc', s: 'Gibt es hier ___ Apotheke?', o: ['ein', 'eine', 'einen'], a: 1, w: 'Apotheke مؤنث ← eine، وبعد es gibt يأتي Akkusativ.' },
    { typ: 'mc', s: 'Ich kenne ___ Studenten aus Kairo.', o: ['den', 'der', 'dem'], a: 0, w: 'مفعول به مذكر ← den Studenten (n-Deklination).' },
    { typ: 'mc', s: 'Er geht ohne ___ Jacke.', o: ['seine', 'seiner', 'seinen'], a: 0, w: 'ohne + Akkusativ، و Jacke مؤنث ← seine.' },
    { typ: 'mc', s: 'Wir fahren ___ Woche nach Berlin.', o: ['nächste', 'nächsten', 'nächster'], a: 0, w: 'تعبير زمن في الـ Akkusativ، و Woche مؤنث ← nächste Woche.' },
    { typ: 'mc', s: 'Die Suppe? Ich esse ___ nicht.', o: ['er', 'sie', 'ihn'], a: 1, w: 'die Suppe مؤنث ← sie.' },
    { typ: 'mc', s: 'Sie hat einen ___ Pullover gekauft.', o: ['warme', 'warmen', 'warmes'], a: 1, w: 'مذكر بعد einen → ‎-en.' },
    { typ: 'mc', s: 'Wen hast du gestern getroffen?', o: ['Meinen Freund Ali.', 'Mein Freund Ali.', 'Meinem Freund Ali.'], a: 0, w: 'السؤال بـ Wen? ← الجواب في الـ Akkusativ: meinen Freund.' },
    { typ: 'luecke', s: 'Ich habe ___ Schwester. (ein)', a: ['eine'], w: 'Schwester مؤنث ← eine.' },
    { typ: 'luecke', s: 'Er sucht ___ Schlüssel. (sein)', a: ['seinen'], w: 'Schlüssel مذكر ← seinen.' },
    { typ: 'luecke', s: 'Wir besuchen ___ Großeltern. (unser)', a: ['unsere'], w: 'Großeltern جمع ← unsere.' },
    { typ: 'luecke', s: 'Wir gehen ___ den Wald. (عبر)', a: ['durch'], w: 'عبر = durch + Akkusativ.' },
    { typ: 'luecke', s: 'Ich warte auf ___. (du)', a: ['dich'], w: 'warten auf + Akkusativ → dich.' },
    { typ: 'luecke', s: 'Kennst du ___ Herrn dort? (der)', a: ['den'], w: 'مفعول به مذكر ← den Herrn.' },
    { typ: 'luecke', s: 'Das Hotel hat ___ Pool. (kein)', a: ['keinen'], w: 'Pool مذكر (der Pool) → keinen.' },
    { typ: 'luecke', s: 'Er trinkt ___ Wasser. (kalt)', a: ['kaltes'], w: 'بدون أداة، محايد ← ‎-es: kaltes Wasser.' }
  ]
};
