/* Wortschatztrainer – Netzwerk neu A2, Kapitel 5 „Leben in der Stadt“
   Quellen: Übungsbuch Lernwortschatz S. 68–69 + Kursbuch „kurz und klar“ S. 63.
   Schwerpunkt Sprechen: 5 Rollenspiele (gespraeche), 15 Sprechkarten (fragen), Dialoge.
   Buch: „Personalweis“ (Druckfehler in der Übung) → richtig: der Personalausweis.
   t: n = Nomen, v = Verb, x = Wort, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe (nie Ablenker füreinander) */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['a2-5'] = {
  kurs: 'a2', k: 5, titel: 'Leben in der Stadt', quelle: 'Lernwortschatz (ÜB S. 68–69) · kurz und klar (KB S. 63)',
  gruppen: [
    { de: 'in der Stadt: Verkehr, Sicherheit, Sauberkeit', ar: 'في المدينة: المواصلات والأمان والنظافة' },
    { de: 'einen Job suchen', ar: 'البحث عن عمل' },
    { de: 'im Restaurant arbeiten', ar: 'العمل في المطعم' },
    { de: 'bei der Behörde', ar: 'في المصلحة الحكومية' },
    { de: 'in der Bank', ar: 'في البنك' },
    { de: 'bei der Polizei und eine Stadt-Tour', ar: 'عند الشرطة وجولة في المدينة' },
    { de: 'Redemittel: höflich bitten, eine Stadt beschreiben', ar: 'تعبيرات: الطلب بأدب ووصف مدينة' },
    { de: 'andere wichtige Wörter und Wendungen', ar: 'كلمات وعبارات مهمة أخرى' }
  ],
  w: [
    // 0 in der Stadt
    { g: 0, t: 'n', de: 'das Verkehrsmittel', pl: 'die Verkehrsmittel', ar: 'وسيلة المواصلات', s: 'Bus, U-Bahn und Straßenbahn sind öffentliche {Verkehrsmittel}.', sa: 'الحافلة والمترو والترام وسائل مواصلات عامّة.' },
    { g: 0, t: 'x', de: 'öffentlich', ar: 'عامّ', s: 'Der Park ist {öffentlich}. Jeder darf hineingehen.', sa: 'الحديقة عامّة. يحقّ لأيّ شخص أن يدخلها.' },
    { g: 0, t: 'n', de: 'der Fahrer', pl: 'die Fahrer', sg: 'fahrer', ar: 'السائق', s: 'Der {Fahrer} hält den Bus an der Haltestelle an.', sa: 'السائق يوقف الحافلة عند المحطّة.' },
    { g: 0, t: 'n', de: 'die Fahrerin', pl: 'die Fahrerinnen', sg: 'fahrer', ar: 'السائقة', s: 'Die {Fahrerin} von unserem Taxi war sehr freundlich.', sa: 'سائقة التاكسي الذي ركبناه كانت لطيفة جدًّا.' },
    { g: 0, t: 'v', de: 'transportieren', f: 'hat transportiert', ar: 'ينقل', s: 'Der Lkw {transportiert} Obst und Gemüse nach Hamburg.', sa: 'الشاحنة تنقل الفاكهة والخضار إلى هامبورغ.', konj: { ich: 'transportiere', du: 'transportierst', er: 'transportiert', Sie: 'transportieren' } },
    { g: 0, t: 'n', de: 'die Polizei', f: 'nur Singular', ar: 'الشرطة', s: 'Nach dem Unfall haben wir die {Polizei} angerufen.', sa: 'بعد الحادث اتّصلنا بالشرطة.' },
    { g: 0, t: 'v', de: 'beschützen', f: 'hat beschützt', ar: 'يحمي', s: 'Die Polizei {beschützt} die Menschen in der Stadt.', sa: 'الشرطة تحمي الناس في المدينة.', konj: { ich: 'beschütze', du: 'beschützt', er: 'beschützt', Sie: 'beschützen' } },
    { g: 0, t: 'n', de: 'die Feuerwehr', f: 'nur Singular', ar: 'المطافئ', s: 'Es brennt! Ruf schnell die {Feuerwehr} an: 112!', sa: 'هناك حريق! اتّصل بسرعة بالمطافئ: 112!' },
    { g: 0, t: 'n', de: 'die Sicherheit', f: 'nur Singular', ar: 'الأمان', s: 'Für Ihre {Sicherheit}: Bitte schnallen Sie sich an.', sa: 'من أجل أمانك: من فضلك اربط حزام الأمان.' },
    { g: 0, t: 'v', de: 'sich kümmern', f: 'sich kümmern um + A., hat sich gekümmert', ar: 'يعتني بـ', s: 'Die Krankenschwester {kümmert} sich um die Patienten.', sa: 'الممرّضة تعتني بالمرضى.', konj: { ich: 'kümmere', du: 'kümmerst', er: 'kümmert', Sie: 'kümmern' } },
    { g: 0, t: 'v', de: 'pflegen', f: 'hat gepflegt', ar: 'يرعى (يمرّض)', s: 'Sie {pflegt} ihre kranke Mutter zu Hause.', sa: 'هي ترعى أمّها المريضة في البيت.', konj: { ich: 'pflege', du: 'pflegst', er: 'pflegt', Sie: 'pflegen' } },
    { g: 0, t: 'n', de: 'die Operation', pl: 'die Operationen', ar: 'العملية الجراحية', s: 'Nach der {Operation} muss er eine Woche im Krankenhaus bleiben.', sa: 'بعد العملية يجب أن يبقى أسبوعًا في المستشفى.' },
    { g: 0, t: 'n', de: 'die Straßenreinigung', f: 'nur Singular', ar: 'تنظيف الشوارع', s: 'Die {Straßenreinigung} macht die Straßen jeden Morgen sauber.', sa: 'خدمة تنظيف الشوارع تنظّف الشوارع كل صباح.' },
    { g: 0, t: 'v', de: 'aufräumen', f: 'auf|räumen, hat aufgeräumt', ar: 'يرتّب', s: 'Am Samstag {räume} ich die ganze Wohnung {auf}.', sa: 'يوم السبت أرتّب الشقّة كلّها.' },
    { g: 0, t: 'n', de: 'die Ordnung', f: 'nur Singular', ar: 'النظام (الترتيب)', s: 'In meinem Büro muss immer {Ordnung} sein.', sa: 'في مكتبي يجب أن يكون هناك نظام دائمًا.' },
    { g: 0, t: 'n', de: 'der Müll', f: 'nur Singular', ar: 'القمامة', s: 'Bitte wirf den {Müll} nicht auf die Straße!', sa: 'من فضلك لا ترمِ القمامة في الشارع!' },
    { g: 0, t: 'n', de: 'die Müllabfuhr', f: 'nur Singular', ar: 'خدمة جمع القمامة', s: 'Die {Müllabfuhr} kommt bei uns jeden Dienstag.', sa: 'خدمة جمع القمامة تأتي عندنا كل يوم ثلاثاء.' },
    { g: 0, t: 'n', de: 'die Mülltonne', pl: 'die Mülltonnen', ar: 'صندوق القمامة', s: 'Papier kommt in die blaue {Mülltonne}.', sa: 'الورق يوضع في صندوق القمامة الأزرق.' },
    { g: 0, t: 'v', de: 'leeren', f: 'hat geleert', ar: 'يُفرغ', s: 'Die Männer von der Müllabfuhr {leeren} die Mülltonnen.', sa: 'عمّال جمع القمامة يُفرغون صناديق القمامة.', konj: { ich: 'leere', du: 'leerst', er: 'leert', Sie: 'leeren' } },

    // 1 einen Job suchen
    { g: 1, t: 'n', de: 'die Stellenanzeige', pl: 'die Stellenanzeigen', ar: 'إعلان الوظيفة', s: 'In der Zeitung habe ich eine interessante {Stellenanzeige} gelesen.', sa: 'قرأت في الجريدة إعلان وظيفة مثيرًا للاهتمام.' },
    { g: 1, t: 'v', de: 'sich bewerben', f: 'er bewirbt sich, hat sich beworben', ar: 'يتقدّم لوظيفة', s: 'Ich {bewerbe} mich als Kellner in einem Hotel.', sa: 'أتقدّم لوظيفة نادل في فندق.', konj: { ich: 'bewerbe', du: 'bewirbst', er: 'bewirbt', Sie: 'bewerben' } },
    { g: 1, t: 'n', de: 'das Vorstellungsgespräch', pl: 'die Vorstellungsgespräche', ar: 'مقابلة العمل', s: 'Morgen habe ich ein {Vorstellungsgespräch} bei einer Bank.', sa: 'غدًا عندي مقابلة عمل في بنك.' },
    { g: 1, t: 'n', de: 'die Unterlagen', f: 'nur Plural', ar: 'المستندات (الأوراق)', s: 'Bitte schicken Sie uns Ihre {Unterlagen}: Lebenslauf und Zeugnisse.', sa: 'من فضلك أرسل لنا مستنداتك: السيرة الذاتية والشهادات.' },
    { g: 1, t: 'n', de: 'die Kenntnis', pl: 'die Kenntnisse', ar: 'المعرفة (الإلمام)', s: 'Haben Sie {Kenntnisse} in Englisch und am Computer?', sa: 'هل عندك معرفة بالإنجليزية وبالكمبيوتر؟' },
    { g: 1, t: 'n', de: 'die Teilzeit', f: 'nur Singular', ar: 'الدوام الجزئيّ', s: 'Ich arbeite in {Teilzeit}, nur zwanzig Stunden pro Woche.', sa: 'أعمل بدوام جزئيّ، عشرين ساعة فقط في الأسبوع.' },
    { g: 1, t: 'w', de: 'in Teilzeit arbeiten', ar: 'يعمل بدوام جزئيّ' },
    { g: 1, t: 'n', de: 'die Bezahlung', f: 'nur Singular', sg: 'lohn', ar: 'الأجر', s: 'Die Arbeit ist schwer, aber die {Bezahlung} ist gut.', sa: 'العمل صعب، لكن الأجر جيد.' },
    { g: 1, t: 'n', de: 'der Lohn', pl: 'die Löhne', sg: 'lohn', ar: 'الراتب', s: 'Am Ende vom Monat bekomme ich meinen {Lohn}.', sa: 'في نهاية الشهر أحصل على راتبي.' },
    { g: 1, t: 'x', de: 'spontan', ar: 'بشكل عفويّ (فجأةً ودون تخطيط)', s: 'Können Sie auch {spontan} arbeiten, wenn ein Kollege krank ist?', sa: 'هل تستطيع أن تعمل فجأةً عندما يمرض زميل؟' },
    { g: 1, t: 'n', de: 'der Bescheid', f: 'nur Singular · Bescheid geben / sagen', ar: 'الإخبار (الردّ)', s: 'Wir geben Ihnen bis Freitag {Bescheid}.', sa: 'سنخبرك بالردّ حتى يوم الجمعة.' },

    // 2 im Restaurant arbeiten
    { g: 2, t: 'n', de: 'die Aushilfe', pl: 'die Aushilfen', ar: 'العامل المؤقّت المساعد', s: 'Das Café sucht eine {Aushilfe} für das Wochenende.', sa: 'المقهى يبحث عن عامل مؤقّت لنهاية الأسبوع.' },
    { g: 2, t: 'v', de: 'bedienen', f: 'hat bedient', ar: 'يخدم (الزبائن)', s: 'Der Kellner {bedient} die Gäste an Tisch fünf.', sa: 'النادل يخدم الضيوف على الطاولة رقم خمسة.', konj: { ich: 'bediene', du: 'bedienst', er: 'bedient', Sie: 'bedienen' } },
    { g: 2, t: 'v', de: 'servieren', f: 'hat serviert', ar: 'يقدّم (الطعام والشراب)', s: 'Wir {servieren} das Frühstück von sieben bis zehn Uhr.', sa: 'نقدّم الإفطار من السابعة حتى العاشرة.', konj: { ich: 'serviere', du: 'servierst', er: 'serviert', Sie: 'servieren' } },
    { g: 2, t: 'n', de: 'die Zutat', pl: 'die Zutaten', ar: 'المكوِّن', s: 'Für diesen Kuchen brauche ich nur vier {Zutaten}.', sa: 'لهذه الكعكة أحتاج إلى أربعة مكوّنات فقط.' },

    // 3 bei der Behörde
    { g: 3, t: 'n', de: 'das Amt', pl: 'die Ämter', sg: 'amt', ar: 'المكتب الحكوميّ', s: 'Heute muss ich aufs {Amt}, ich brauche eine Meldebescheinigung.', sa: 'اليوم يجب أن أذهب إلى المكتب الحكوميّ، أحتاج إلى شهادة تسجيل السكن.' },
    { g: 3, t: 'n', de: 'die Behörde', pl: 'die Behörden', sg: 'amt', ar: 'الجهة الرسمية', s: 'Das Bürgeramt und die Ausländerbehörde sind {Behörden}.', sa: 'مكتب المواطنين ومكتب الأجانب جهات رسمية.' },
    { g: 3, t: 'n', de: 'der Beamte', pl: 'die Beamten', f: 'ein Beamter', sg: 'beamt', ar: 'الموظّف الحكوميّ', s: 'Der {Beamte} am Schalter prüft meine Dokumente.', sa: 'الموظّف الحكوميّ عند الشبّاك يراجع وثائقي.' },
    { g: 3, t: 'n', de: 'die Beamtin', pl: 'die Beamtinnen', sg: 'beamt', ar: 'الموظّفة الحكومية', s: 'Die {Beamtin} gibt mir einen Termin für nächste Woche.', sa: 'الموظّفة الحكومية تعطيني موعدًا للأسبوع القادم.' },
    { g: 3, t: 'v', de: 'erledigen', f: 'hat erledigt', ar: 'يُنجز', s: 'Heute muss ich viel {erledigen}: Bank, Post und Amt.', sa: 'اليوم يجب أن أُنجز الكثير: البنك والبريد والمكتب الحكوميّ.', konj: { ich: 'erledige', du: 'erledigst', er: 'erledigt', Sie: 'erledigen' } },
    { g: 3, t: 'v', de: 'ausfüllen', f: 'aus|füllen, hat ausgefüllt', ar: 'يملأ (استمارة)', s: 'Bitte {füllen} Sie das Formular {aus}.', sa: 'من فضلك املأ الاستمارة.' },
    { g: 3, t: 'n', de: 'der Antrag', pl: 'die Anträge', ar: 'الطلب الرسميّ', s: 'Ich stelle einen {Antrag} auf Kindergeld.', sa: 'أقدّم طلبًا رسميًّا للحصول على إعانة الأطفال.' },
    { g: 3, t: 'v', de: 'genehmigen', f: 'hat genehmigt', ar: 'يوافق على (رسميًّا)', s: 'Die Behörde hat meinen Antrag {genehmigt}.', sa: 'الجهة الرسمية وافقت على طلبي.', konj: { ich: 'genehmige', du: 'genehmigst', er: 'genehmigt', Sie: 'genehmigen' } },
    { g: 3, t: 'n', de: 'die Einbürgerung', pl: 'die Einbürgerungen', ar: 'التجنيس', s: 'Für die {Einbürgerung} braucht man Deutschkenntnisse auf B1-Niveau.', sa: 'للتجنيس يحتاج المرء إلى معرفة بالألمانية بمستوى B1.' },
    { g: 3, t: 'n', de: 'das Dokument', pl: 'die Dokumente', ar: 'الوثيقة', s: 'Haben Sie alle {Dokumente} dabei? Pass, Foto und Formular?', sa: 'هل معك كل الوثائق؟ جواز السفر والصورة والاستمارة؟' },
    { g: 3, t: 'v', de: 'abgeben', f: 'ab|geben, er gibt ab, hat abgegeben', ar: 'يسلّم', s: 'Ich {gebe} den Antrag am Schalter {ab}.', sa: 'أسلّم الطلب عند الشبّاك.' },
    { g: 3, t: 'w', de: 'Angaben prüfen', ar: 'يراجع البيانات', s: 'Die Beamtin {prüft} meine Angaben: Name, Adresse, Geburtsdatum.', sa: 'الموظّفة تراجع بياناتي: الاسم والعنوان وتاريخ الميلاد.' },
    { g: 3, t: 'n', de: 'der Personalausweis', pl: 'die Personalausweise', ar: 'بطاقة الهوية الشخصية', s: 'Deutsche haben einen {Personalausweis} mit Foto.', sa: 'الألمان عندهم بطاقة هوية شخصية بصورة.' },
    { g: 3, t: 'v', de: 'beantragen', f: 'hat beantragt', ar: 'يقدّم طلبًا للحصول على', s: 'Für die Reise muss ich ein Visum {beantragen}.', sa: 'للسفر يجب أن أقدّم طلبًا للحصول على تأشيرة.', konj: { ich: 'beantrage', du: 'beantragst', er: 'beantragt', Sie: 'beantragen' } },
    { g: 3, t: 'v', de: 'verlängern', f: 'hat verlängert', ar: 'يمدّد (يجدّد)', s: 'Mein Pass ist bald nicht mehr gültig. Ich muss ihn {verlängern}.', sa: 'جواز سفري لن يكون ساريًا قريبًا. يجب أن أجدّده.', konj: { ich: 'verlängere', du: 'verlängerst', er: 'verlängert', Sie: 'verlängern' } },
    { g: 3, t: 'n', de: 'das Visum', pl: 'die Visa', ar: 'التأشيرة', s: 'Für Deutschland brauchen Ägypter ein {Visum}.', sa: 'المصريون يحتاجون إلى تأشيرة لألمانيا.' },
    { g: 3, t: 'x', de: 'gültig', ar: 'ساري المفعول', s: 'Der Pass ist nur noch einen Monat {gültig}.', sa: 'جواز السفر ساري المفعول لمدّة شهر واحد فقط.' },
    { g: 3, t: 'n', de: 'die Grenze', pl: 'die Grenzen', ar: 'الحدود', s: 'Mit einem gültigen Pass dürfen Sie über die {Grenze}.', sa: 'بجواز سفر ساري المفعول يُسمح لك بعبور الحدود.' },

    // 4 in der Bank
    { g: 4, t: 'n', de: 'der Angestellte', pl: 'die Angestellten', f: 'die Angestellte · ein Angestellter', ar: 'الموظّف', s: 'Der {Angestellte} in der Bank erklärt mir das Formular.', sa: 'الموظّف في البنك يشرح لي الاستمارة.' },
    { g: 4, t: 'v', de: 'abheben', f: 'ab|heben, er hebt ab, hat abgehoben', ar: 'يسحب (مالًا)', s: 'Ich {hebe} am Automaten hundert Euro {ab}.', sa: 'أسحب من الصرّاف الآليّ مئة يورو.' },
    { g: 4, t: 'w', de: 'vom Konto Geld abheben', ar: 'يسحب مالًا من الحساب' },
    { g: 4, t: 'n', de: 'der Betrag', pl: 'die Beträge', ar: 'المبلغ', s: 'Bitte überweisen Sie den {Betrag} bis Freitag.', sa: 'من فضلك حوّل المبلغ حتى يوم الجمعة.' },
    { g: 4, t: 'w', de: 'einen Betrag überweisen', ar: 'يحوّل مبلغًا', s: 'Jeden Monat {überweise} ich die Miete an den Vermieter.', sa: 'كل شهر أحوّل الإيجار إلى المؤجّر.' },
    { g: 4, t: 'v', de: 'ausgeben', f: 'aus|geben, er gibt aus, hat ausgegeben', ar: 'يُنفق', s: 'Im Urlaub {gebe} ich immer zu viel Geld {aus}.', sa: 'في الإجازة أُنفق دائمًا مالًا كثيرًا جدًّا.' },
    { g: 4, t: 'w', de: 'ein Konto eröffnen', ar: 'يفتح حسابًا', s: 'Für meinen neuen Job muss ich ein Konto {eröffnen}.', sa: 'لعملي الجديد يجب أن أفتح حسابًا.' },
    { g: 4, t: 'n', de: 'die Bankkarte', pl: 'die Bankkarten', ar: 'بطاقة البنك', s: 'Mit der {Bankkarte} kann ich im Supermarkt bezahlen.', sa: 'ببطاقة البنك أستطيع أن أدفع في السوبرماركت.' },
    { g: 4, t: 'v', de: 'sperren', f: 'hat gesperrt', ar: 'يوقف (يحظر)', s: 'Meine Karte ist weg. Bitte {sperren} Sie sie sofort!', sa: 'بطاقتي اختفت. من فضلك أوقفها فورًا!', konj: { ich: 'sperre', du: 'sperrst', er: 'sperrt', Sie: 'sperren' } },
    { g: 4, t: 'n', de: 'der Kredit', pl: 'die Kredite', ar: 'القرض', s: 'Für das Auto brauchen wir einen {Kredit} von der Bank.', sa: 'للسيارة نحتاج إلى قرض من البنك.' },
    { g: 4, t: 'n', de: 'die Geldbörse', pl: 'die Geldbörsen', ar: 'المحفظة', s: 'In meiner {Geldbörse} sind 50 Euro und meine Bankkarte.', sa: 'في محفظتي 50 يورو وبطاقة البنك.' },
    { g: 4, t: 'v', de: 'leihen', f: 'er leiht, hat geliehen', ar: 'يُقرض (يُعير)', s: 'Ich habe kein Geld dabei. Kannst du mir zehn Euro {leihen}?', sa: 'ليس معي مال. هل يمكنك أن تُقرضني عشرة يورو؟', konj: { ich: 'leihe', du: 'leihst', er: 'leiht', Sie: 'leihen' } },

    // 5 bei der Polizei und eine Stadt-Tour
    { g: 5, t: 'n', de: 'der Diebstahl', pl: 'die Diebstähle', ar: 'السرقة', s: 'Ich möchte einen {Diebstahl} anzeigen. Mein Fahrrad ist weg.', sa: 'أريد أن أبلّغ عن سرقة. دراجتي اختفت.' },
    { g: 5, t: 'v', de: 'melden', f: 'hat gemeldet', ar: 'يبلّغ عن', s: 'Sie müssen den Unfall sofort bei der Polizei {melden}.', sa: 'يجب أن تبلّغ الشرطة عن الحادث فورًا.', konj: { ich: 'melde', du: 'meldest', er: 'meldet', Sie: 'melden' } },
    { g: 5, t: 'w', de: 'weg sein', ar: 'يكون مفقودًا (اختفى)', s: 'Ich wollte telefonieren, aber mein Handy war {weg}.', sa: 'أردت أن أتّصل، لكنّ هاتفي كان قد اختفى.' },
    { g: 5, t: 'n', de: 'der Stadtplan', pl: 'die Stadtpläne', ar: 'خريطة المدينة', s: 'Ohne {Stadtplan} finde ich das Museum nicht.', sa: 'بدون خريطة المدينة لا أجد المتحف.' },
    { g: 5, t: 'n', de: 'der Tourist', pl: 'die Touristen', sg: 'tourist', ar: 'السائح', s: 'Jedes Jahr besuchen Millionen {Touristen} die Pyramiden.', sa: 'كل عام يزور ملايين السيّاح الأهرامات.' },
    { g: 5, t: 'n', de: 'die Touristin', pl: 'die Touristinnen', sg: 'tourist', ar: 'السائحة', s: 'Eine {Touristin} aus Japan fragt mich nach dem Weg.', sa: 'سائحة من اليابان تسألني عن الطريق.' },
    { g: 5, t: 'n', de: 'der Politiker', pl: 'die Politiker', sg: 'politik', ar: 'السياسيّ', s: 'Der {Politiker} spricht im Fernsehen über das neue Gesetz.', sa: 'السياسيّ يتحدّث في التلفزيون عن القانون الجديد.' },
    { g: 5, t: 'n', de: 'die Politikerin', pl: 'die Politikerinnen', sg: 'politik', ar: 'السياسية', s: 'Die {Politikerin} ist seit zehn Jahren im Parlament.', sa: 'السياسية في البرلمان منذ عشر سنوات.' },
    { g: 5, t: 'n', de: 'das Parlament', pl: 'die Parlamente', ar: 'البرلمان', s: 'Im {Parlament} diskutieren die Politiker über neue Gesetze.', sa: 'في البرلمان يناقش السياسيون قوانين جديدة.' },
    { g: 5, t: 'n', de: 'das Gesetz', pl: 'die Gesetze', ar: 'القانون', s: 'Das neue {Gesetz} gilt ab Januar.', sa: 'القانون الجديد يسري من يناير.' },
    { g: 5, t: 'n', de: 'die Verwaltung', f: 'nur Singular', ar: 'الإدارة', s: 'Die {Verwaltung} der Stadt sitzt im Rathaus.', sa: 'إدارة المدينة مقرّها في دار البلدية.' },
    { g: 5, t: 'n', de: 'das Gebäude', pl: 'die Gebäude', ar: 'المبنى', s: 'Das Rathaus ist ein altes, schönes {Gebäude}.', sa: 'دار البلدية مبنى قديم وجميل.' },
    { g: 5, t: 'n', de: 'der Dom', pl: 'die Dome', ar: 'الكاتدرائية', s: 'Der Kölner {Dom} ist eine sehr berühmte Kirche.', sa: 'كاتدرائية كولونيا كنيسة مشهورة جدًّا.' },
    { g: 5, t: 'n', de: 'die Disco', pl: 'die Discos', ar: 'الديسكو (المرقص)', s: 'Am Samstagabend gehen viele junge Leute in die {Disco}.', sa: 'مساء السبت يذهب كثير من الشباب إلى الديسكو.' },

    // 6 Redemittel (KB „kurz und klar“)
    { g: 6, t: 'w', de: 'Könntest du mir bitte die Nummer geben?', ar: 'هل يمكنك من فضلك أن تعطيني الرقم؟' },
    { g: 6, t: 'w', de: 'Könnten Sie bitte meine Karte sperren?', ar: 'هل يمكنك من فضلك أن توقف بطاقتي؟' },
    { g: 6, t: 'w', de: 'Könntet ihr mich bitte abholen?', ar: 'هل يمكنكم من فضلكم أن تأتوا لأخذي؟' },
    { g: 6, t: 'w', de: 'Könnte ich mal schnell telefonieren?', ar: 'هل يمكنني أن أتّصل بسرعة؟' },
    { g: 6, t: 'w', de: 'Könnten Sie mir bitte kurz helfen?', ar: 'هل يمكنك من فضلك أن تساعدني قليلًا؟' },
    { g: 6, t: 'w', de: 'Die Stadt liegt im Norden von Deutschland.', ar: 'المدينة تقع في شمال ألمانيا.' },
    { g: 6, t: 'w', de: 'Mir ist wichtig, dass die Stadt sicher ist.', ar: 'من المهمّ بالنسبة لي أن تكون المدينة آمنة.' },
    { g: 6, t: 'w', de: 'Mir gefällt besonders, dass es viele Parks gibt.', ar: 'يعجبني بشكل خاصّ أنّ هناك حدائق كثيرة.' },
    { g: 6, t: 'w', de: 'Ich finde weniger schön, dass es so viel Verkehr gibt.', ar: 'أجد من غير الجميل أنّ هناك زحامًا مروريًّا كبيرًا.' },
    { g: 6, t: 'w', de: 'Ich drücke dir die Daumen!', ar: 'أتمنّى لك التوفيق! (أضغط لك على إبهاميّ)' },
    { g: 6, t: 'w', de: 'Kein Wunder!', ar: 'لا عجب!' },

    // 7 andere wichtige Wörter und Wendungen
    { g: 7, t: 'v', de: 'bitten', f: 'bitten um + A., er bittet, hat gebeten', ar: 'يطلب (برجاء)', s: 'Darf ich Sie um Hilfe {bitten}?', sa: 'هل يمكنني أن أطلب منك المساعدة؟', konj: { ich: 'bitte', du: 'bittest', er: 'bittet', Sie: 'bitten' } },
    { g: 7, t: 'n', de: 'der Gefallen', pl: 'die Gefallen', ar: 'المعروف (الخدمة)', s: 'Kannst du mir einen {Gefallen} tun und meine Pflanzen gießen?', sa: 'هل يمكنك أن تُسدي لي معروفًا وتسقي نباتاتي؟' },
    { g: 7, t: 'w', de: 'um einen Gefallen bitten', ar: 'يطلب خدمة' },
    { g: 7, t: 'x', de: 'dringend', ar: 'عاجل', s: 'Bitte rufen Sie sofort zurück. Es ist {dringend}!', sa: 'من فضلك اتّصل فورًا. الأمر عاجل!' },
    { g: 7, t: 'n', de: 'das Beste', f: 'nur Singular', ar: 'الأفضل', s: 'Zum Geburtstag wünsche ich dir nur das {Beste}!', sa: 'في عيد ميلادك أتمنّى لك كل الخير!' },
    { g: 7, t: 'n', de: 'der Nächste', pl: 'die Nächsten', f: 'die Nächste', ar: 'التالي (في الدور)', s: 'Der {Nächste}, bitte! Kommen Sie herein.', sa: 'التالي من فضلك! تفضّل بالدخول.' },
    { g: 7, t: 'n', de: 'der Fan', pl: 'die Fans', ar: 'المشجّع (المعجب)', s: 'Ich bin ein großer {Fan} von Mohamed Salah.', sa: 'أنا من أكبر المعجبين بمحمد صلاح.' },
    { g: 7, t: 'n', de: 'der Daumen', pl: 'die Daumen', ar: 'الإبهام', s: 'Der {Daumen} ist der dickste Finger an der Hand.', sa: 'الإبهام هو أسمك إصبع في اليد.' },
    { g: 7, t: 'v', de: 'drücken', f: 'hat gedrückt', ar: 'يضغط', s: 'Bitte {drücken} Sie auf den grünen Knopf.', sa: 'من فضلك اضغط على الزرّ الأخضر.', konj: { ich: 'drücke', du: 'drückst', er: 'drückt', Sie: 'drücken' } },
    { g: 7, t: 'x', de: 'bunt', ar: 'ملوّن', s: 'Die Häuser in der Altstadt sind sehr {bunt}: rot, gelb und blau.', sa: 'البيوت في المدينة القديمة ملوّنة جدًّا: أحمر وأصفر وأزرق.' },
    { g: 7, t: 'x', de: 'modern', ar: 'حديث (عصريّ)', s: 'Der neue Bahnhof ist sehr {modern}, alles ist aus Glas.', sa: 'المحطّة الجديدة حديثة جدًّا، كل شيء من زجاج.' },
    { g: 7, t: 'v', de: 'funktionieren', f: 'hat funktioniert', ar: 'يعمل (الجهاز)', s: 'Der Fahrkartenautomat {funktioniert} nicht. Er ist kaputt.', sa: 'آلة التذاكر لا تعمل. إنّها معطّلة.', konj: { ich: 'funktioniere', du: 'funktionierst', er: 'funktioniert', Sie: 'funktionieren' } },
    { g: 7, t: 'n', de: 'der Gedanke', pl: 'die Gedanken', ar: 'الفكرة (الخاطر)', s: 'Ich hatte einen guten {Gedanken}: Wir fahren mit dem Fahrrad!', sa: 'خطرت لي فكرة جيدة: نذهب بالدراجة!' },
    { g: 7, t: 'n', de: 'die Ruhe', f: 'nur Singular', ar: 'الهدوء', s: 'Im Park ist es still. Hier finde ich {Ruhe}.', sa: 'في الحديقة الجوّ هادئ. هنا أجد الهدوء.' },
    { g: 7, t: 'n', de: 'die Entspannung', f: 'nur Singular', ar: 'الاسترخاء', s: 'Zur {Entspannung} mache ich jeden Abend Yoga.', sa: 'للاسترخاء أمارس اليوغا كل مساء.' },
    { g: 7, t: 'x', de: 'neben', f: 'ein Job neben dem Studium', ar: 'إلى جانب', s: 'Ich habe einen Job {neben} dem Studium.', sa: 'عندي عمل إلى جانب الدراسة.' },
    { g: 7, t: 'x', de: 'über', f: 'über die Grenze fahren', ar: 'عبر', s: 'Mit dem Auto sind wir {über} die Grenze nach Österreich gefahren.', sa: 'بالسيارة عبرنا الحدود إلى النمسا.' },
    { g: 7, t: 'v', de: 'sich vorstellen', f: 'sich (D.) etwas vor|stellen, hat sich vorgestellt', ar: 'يتخيّل', s: '{Stell} dir {vor}: Ich habe im Lotto gewonnen!', sa: 'تخيّل: ربحت في اليانصيب!' },
    { g: 7, t: 'n', de: 'das Wunder', pl: 'die Wunder', ar: 'المعجزة', s: 'Er hat den Unfall überlebt. Das ist ein {Wunder}!', sa: 'لقد نجا من الحادث. هذه معجزة!' }
  ],

  /* Redemittel „kurz und klar“ (KB S. 63): Frage → passende Reaktion. k = Thema (Reaktionen mit anderem k sind falsch) */
  dialog: [
    { k: 'bitten', q: 'Könntest du mir bitte deine Telefonnummer geben?', qa: 'هل يمكنك من فضلك أن تعطيني رقم هاتفك؟', r: 'Klar, das ist die 0176 23 45 67.', ra: 'طبعًا، إنّه 0176 23 45 67.' },
    { k: 'bitten', q: 'Könnten Sie mir bitte kurz helfen?', qa: 'هل يمكنك من فضلك أن تساعدني قليلًا؟', r: 'Ja, gern. Was kann ich für Sie tun?', ra: 'نعم، بكل سرور. ماذا يمكنني أن أفعل لك؟' },
    { k: 'bitten', q: 'Könnte ich mal schnell telefonieren? Mein Handy ist leer.', qa: 'هل يمكنني أن أتّصل بسرعة؟ بطارية هاتفي فارغة.', r: 'Natürlich, hier ist mein Handy.', ra: 'طبعًا، هذا هاتفي.' },
    { k: 'bitten', q: 'Könntet ihr mich bitte vom Bahnhof abholen?', qa: 'هل يمكنكم من فضلكم أن تأتوا لأخذي من المحطّة؟', r: 'Kein Problem. Um wie viel Uhr kommt dein Zug an?', ra: 'لا مشكلة. في أيّ ساعة يصل قطارك؟' },
    { k: 'bitten', q: 'Kannst du mir einen Gefallen tun und meine Blumen gießen?', qa: 'هل يمكنك أن تُسدي لي معروفًا وتسقي زهوري؟', r: 'Gern, gib mir einfach deinen Schlüssel.', ra: 'بكل سرور، فقط أعطني مفتاحك.' },
    { k: 'stadt', q: 'Wie groß ist deine Stadt?', qa: 'ما حجم مدينتك؟', r: 'Sie ist ziemlich groß. Ungefähr eine Million Menschen leben dort.', ra: 'إنّها كبيرة إلى حدٍّ كبير. حوالي مليون إنسان يعيشون هناك.' },
    { k: 'stadt', q: 'Wo liegt die Stadt?', qa: 'أين تقع المدينة؟', r: 'Sie liegt im Norden von Ägypten, am Meer.', ra: 'تقع في شمال مصر، على البحر.' },
    { k: 'stadt', q: 'Was gefällt dir an deiner Stadt?', qa: 'ما الذي يعجبك في مدينتك؟', r: 'Mir gefällt besonders, dass es viele Cafés am Meer gibt.', ra: 'يعجبني بشكل خاصّ أنّ هناك مقاهي كثيرة على البحر.' },
    { k: 'stadt', q: 'Was findest du nicht so schön?', qa: 'ما الذي لا تجده جميلًا؟', r: 'Ich finde weniger schön, dass es so viel Verkehr gibt.', ra: 'أجد من غير الجميل أنّ هناك زحامًا مروريًّا كبيرًا.' },
    { k: 'stadt', q: 'Was ist dir in einer Stadt wichtig?', qa: 'ما المهمّ بالنسبة لك في المدينة؟', r: 'Mir ist wichtig, dass die öffentlichen Verkehrsmittel gut sind.', ra: 'من المهمّ بالنسبة لي أن تكون المواصلات العامّة جيدة.' },
    { k: 'amt', q: 'Was brauche ich für einen neuen Pass?', qa: 'ماذا أحتاج لجواز سفر جديد؟', r: 'Ein Foto, Ihren alten Pass und das Formular.', ra: 'صورة وجواز سفرك القديم والاستمارة.' },
    { k: 'amt', q: 'Wie lange ist mein Visum gültig?', qa: 'إلى متى تكون تأشيرتي سارية؟', r: 'Bis zum 31. Dezember.', ra: 'حتى 31 ديسمبر.' },
    { k: 'amt', q: 'Wo gebe ich den Antrag ab?', qa: 'أين أسلّم الطلب؟', r: 'Am Schalter drei, bei Frau Klein.', ra: 'عند الشبّاك رقم ثلاثة، عند السيدة كلاين.' },
    { k: 'amt', q: 'Wann bekomme ich meinen neuen Personalausweis?', qa: 'متى أحصل على بطاقة هويّتي الجديدة؟', r: 'In ungefähr drei Wochen. Wir schicken Ihnen einen Brief.', ra: 'بعد حوالي ثلاثة أسابيع. سنرسل لك رسالة.' },
    { k: 'bank', q: 'Was kostet das Konto im Monat?', qa: 'كم يكلّف الحساب في الشهر؟', r: 'Für Studenten ist es kostenlos.', ra: 'للطلاب هو مجّانيّ.' },
    { k: 'bank', q: 'Wo kann ich hier Geld abheben?', qa: 'أين يمكنني أن أسحب مالًا هنا؟', r: 'Der Geldautomat ist gleich neben dem Eingang.', ra: 'الصرّاف الآليّ بجانب المدخل مباشرة.' },
    { k: 'bank', q: 'Welche Unterlagen brauche ich für ein Konto?', qa: 'ما المستندات التي أحتاجها لفتح حساب؟', r: 'Ihren Pass und Ihre Meldebescheinigung.', ra: 'جواز سفرك وشهادة تسجيل السكن.' },
    { k: 'job', q: 'Warum möchten Sie bei uns arbeiten?', qa: 'لماذا تريد أن تعمل عندنا؟', r: 'Weil ich gern mit Menschen arbeite und schon Erfahrung im Restaurant habe.', ra: 'لأنّي أحبّ العمل مع الناس وعندي خبرة في المطعم بالفعل.' },
    { k: 'job', q: 'Welche Sprachen sprechen Sie?', qa: 'ما اللغات التي تتكلّمها؟', r: 'Arabisch, Englisch und Deutsch.', ra: 'العربية والإنجليزية والألمانية.' },
    { k: 'job', q: 'Wie viele Stunden können Sie pro Woche arbeiten?', qa: 'كم ساعة تستطيع أن تعمل في الأسبوع؟', r: 'Ich möchte in Teilzeit arbeiten, ungefähr 20 Stunden.', ra: 'أريد أن أعمل بدوام جزئيّ، حوالي 20 ساعة.' }
  ],
  dialogThemen: {
    bitten: ['höflich um etwas bitten (könnte)', 'الطلب بأدب (könnte)'],
    stadt: ['eine Stadt beschreiben', 'وصف مدينة'],
    amt: ['auf dem Amt', 'في المكتب الحكوميّ'],
    bank: ['in der Bank', 'في البنك'],
    job: ['im Vorstellungsgespräch', 'في مقابلة العمل']
  },

  /* Rollenspiele: Sie spielen B. d = zwei Sätze, die an dieser Stelle NICHT passen */
  gespraeche: [
    {
      titel: 'Auf dem Bürgeramt: Pass verlängern', titelAr: 'في مكتب المواطنين: تجديد جواز السفر', a: 'Beamtin', b: 'Sie',
      sit: 'Ihr Pass ist nur noch einen Monat gültig. Sie haben einen Termin beim Bürgeramt.', sitAr: 'جواز سفرك ساري المفعول لمدّة شهر واحد فقط. عندك موعد في مكتب المواطنين.',
      zeilen: [
        { p: 'a', de: 'Guten Morgen! Der Nächste, bitte. Was kann ich für Sie tun?', ar: 'صباح الخير! التالي من فضلك. ماذا يمكنني أن أفعل لك؟' },
        { p: 'b', de: 'Guten Morgen! Mein Pass ist bald nicht mehr gültig. Ich möchte ihn verlängern.', ar: 'صباح الخير! جواز سفري لن يكون ساريًا قريبًا. أريد أن أجدّده.', d: ['Guten Morgen! Ich möchte hundert Euro abheben.', 'Guten Morgen! Ich suche eine Aushilfe.'] },
        { p: 'a', de: 'Haben Sie das Formular schon ausgefüllt?', ar: 'هل ملأت الاستمارة بالفعل؟' },
        { p: 'b', de: 'Ja, hier ist es. Und hier sind mein alter Pass und ein Foto.', ar: 'نعم، ها هي. وهذا جواز سفري القديم وصورة.', d: ['Ja, ich habe die Mülltonne geleert.', 'Nein, ich bin ein Fan von Salah.'] },
        { p: 'a', de: 'Danke. Ich prüfe kurz Ihre Angaben … Ist das Ihre aktuelle Adresse?', ar: 'شكرًا. سأراجع بياناتك بسرعة … هل هذا عنوانك الحاليّ؟' },
        { p: 'b', de: 'Nein, ich bin letzten Monat umgezogen. Ich wohne jetzt in der Lindenstraße 12.', ar: 'لا، انتقلت الشهر الماضي. أسكن الآن في شارع ليندن رقم 12.', d: ['Nein, ich arbeite in Teilzeit.', 'Ja, der Dom ist sehr berühmt.'] },
        { p: 'a', de: 'Dann ändere ich das. Der neue Pass kostet 70 Euro.', ar: 'إذن سأغيّر ذلك. جواز السفر الجديد يكلّف 70 يورو.' },
        { p: 'b', de: 'Kann ich mit Karte bezahlen?', ar: 'هل يمكنني الدفع بالبطاقة؟', d: ['Kann ich ein Visum für den Dom bekommen?', 'Können Sie die Feuerwehr rufen?'] },
        { p: 'a', de: 'Ja, natürlich. Sie bekommen den Pass in ungefähr vier Wochen.', ar: 'نعم، طبعًا. ستحصل على جواز السفر بعد حوالي أربعة أسابيع.' },
        { p: 'b', de: 'Könnten Sie mir bitte Bescheid geben, wenn er da ist?', ar: 'هل يمكنك من فضلك أن تخبريني عندما يصل؟', d: ['Könnten Sie mir bitte zehn Euro leihen?', 'Könnten Sie bitte die Gäste bedienen?'] },
        { p: 'a', de: 'Ja, Sie bekommen eine SMS. Auf Wiedersehen!', ar: 'نعم، ستصلك رسالة نصية. إلى اللقاء!' }
      ]
    },
    {
      titel: 'In der Bank: Die Karte ist weg!', titelAr: 'في البنك: البطاقة اختفت!', a: 'Bankangestellter', b: 'Sie',
      sit: 'Ihre Geldbörse mit der Bankkarte ist weg. Sie gehen sofort zu Ihrer Bank.', sitAr: 'محفظتك مع بطاقة البنك اختفت. تذهب فورًا إلى البنك.',
      zeilen: [
        { p: 'a', de: 'Guten Tag! Wie kann ich Ihnen helfen?', ar: 'نهارك سعيد! كيف يمكنني مساعدتك؟' },
        { p: 'b', de: 'Guten Tag! Es ist dringend: Meine Geldbörse mit der Bankkarte ist weg.', ar: 'نهارك سعيد! الأمر عاجل: محفظتي مع بطاقة البنك اختفت.', d: ['Guten Tag! Ich möchte mich als Kellner bewerben.', 'Guten Tag! Wo ist hier die Disco?'] },
        { p: 'a', de: 'Oh, das tut mir leid. Wann haben Sie die Karte zuletzt benutzt?', ar: 'أوه، أنا آسف. متى استخدمت البطاقة آخر مرّة؟' },
        { p: 'b', de: 'Heute Morgen im Supermarkt. Könnten Sie bitte meine Karte sperren?', ar: 'اليوم صباحًا في السوبرماركت. هل يمكنك من فضلك أن توقف بطاقتي؟', d: ['Im Parlament. Könnten Sie bitte das Gesetz ändern?', 'Gestern. Könnten Sie mir bitte den Dom zeigen?'] },
        { p: 'a', de: 'Natürlich. Ich brauche bitte Ihren Ausweis.', ar: 'طبعًا. أحتاج إلى بطاقة هويّتك من فضلك.' },
        { p: 'b', de: 'Hier ist mein Pass. Der Ausweis war auch in der Geldbörse.', ar: 'هذا جواز سفري. بطاقة الهوية كانت في المحفظة أيضًا.', d: ['Hier ist mein Lohn.', 'Hier ist die Speisekarte.'] },
        { p: 'a', de: 'So, die Karte ist jetzt gesperrt. Niemand kann damit Geld abheben.', ar: 'هكذا، البطاقة الآن موقوفة. لا أحد يستطيع أن يسحب بها مالًا.' },
        { p: 'b', de: 'Gott sei Dank! Und wann bekomme ich eine neue Karte?', ar: 'الحمد لله! ومتى أحصل على بطاقة جديدة؟', d: ['Schade! Ich gebe zu viel Geld aus.', 'Kein Wunder! Ich bin Politiker.'] },
        { p: 'a', de: 'In fünf bis sieben Tagen per Post. Sie sollten den Diebstahl auch bei der Polizei melden.', ar: 'خلال خمسة إلى سبعة أيام بالبريد. ويجب أن تبلّغ الشرطة عن السرقة أيضًا.' },
        { p: 'b', de: 'Das mache ich sofort. Vielen Dank für Ihre Hilfe!', ar: 'سأفعل ذلك فورًا. شكرًا جزيلًا على مساعدتك!', d: ['Das mache ich morgen in der Disco.', 'Ich drücke Ihnen die Daumen!'] }
      ]
    },
    {
      titel: 'Bei der Polizei: einen Diebstahl melden', titelAr: 'عند الشرطة: الإبلاغ عن سرقة', a: 'Polizist', b: 'Sie',
      sit: 'Jemand hat Ihre Geldbörse in der Straßenbahn gestohlen. Sie sind bei der Polizei.', sitAr: 'شخص ما سرق محفظتك في الترام. أنت عند الشرطة.',
      zeilen: [
        { p: 'a', de: 'Guten Tag! Was ist passiert?', ar: 'نهارك سعيد! ماذا حدث؟' },
        { p: 'b', de: 'Ich möchte einen Diebstahl melden. Meine Geldbörse ist weg.', ar: 'أريد أن أبلّغ عن سرقة. محفظتي اختفت.', d: ['Ich möchte ein Konto eröffnen.', 'Ich möchte einen Tisch reservieren.'] },
        { p: 'a', de: 'Wo und wann ist das passiert?', ar: 'أين ومتى حدث ذلك؟' },
        { p: 'b', de: 'Heute um acht Uhr in der Straßenbahn, Linie 4. Es war sehr voll.', ar: 'اليوم الساعة الثامنة في الترام، الخطّ 4. كان مزدحمًا جدًّا.', d: ['Im Frühling, im Park. Es war sehr schön.', 'In Teilzeit, zwanzig Stunden.'] },
        { p: 'a', de: 'Was war in der Geldbörse?', ar: 'ماذا كان في المحفظة؟' },
        { p: 'b', de: 'Ungefähr 80 Euro, meine Bankkarte und mein Personalausweis.', ar: 'حوالي 80 يورو وبطاقة البنك وبطاقة هويّتي.', d: ['Ein Stadtplan und ein Fan.', 'Vier Zutaten für einen Kuchen.'] },
        { p: 'a', de: 'Haben Sie Ihre Bankkarte schon sperren lassen?', ar: 'هل جعلت بطاقة البنك تُوقَف بالفعل؟' },
        { p: 'b', de: 'Ja, das habe ich schon in der Bank erledigt.', ar: 'نعم، أنجزت ذلك بالفعل في البنك.', d: ['Ja, die Müllabfuhr kommt am Dienstag.', 'Nein, ich bin kein Tourist.'] },
        { p: 'a', de: 'Gut. Bitte füllen Sie dieses Formular aus. Wenn wir die Geldbörse finden, geben wir Ihnen Bescheid.', ar: 'جيد. من فضلك املأ هذه الاستمارة. إذا وجدنا المحفظة سنخبرك.' },
        { p: 'b', de: 'Danke. Könnten Sie mir bitte eine Kopie von der Anzeige geben? Ich brauche sie für den neuen Ausweis.', ar: 'شكرًا. هل يمكنك من فضلك أن تعطيني نسخة من البلاغ؟ أحتاجها لبطاقة الهوية الجديدة.', d: ['Danke. Könnten Sie mir bitte das Frühstück servieren?', 'Danke. Ich drücke Ihnen die Daumen.'] },
        { p: 'a', de: 'Natürlich, hier bitte.', ar: 'طبعًا، تفضّل.' }
      ]
    },
    {
      titel: 'Vorstellungsgespräch: Aushilfe im Restaurant', titelAr: 'مقابلة عمل: عامل مؤقّت في مطعم', a: 'Herr Yılmaz', b: 'Sie',
      sit: 'Sie haben eine Stellenanzeige gelesen: Das Restaurant „Bosporus“ sucht eine Aushilfe. Herr Yılmaz ist der Chef.', sitAr: 'قرأت إعلان وظيفة: مطعم «البوسفور» يبحث عن عامل مؤقّت. السيد يلماز هو المدير.',
      zeilen: [
        { p: 'a', de: 'Guten Tag! Schön, dass Sie da sind. Sie interessieren sich für die Stelle als Aushilfe?', ar: 'نهارك سعيد! جميل أنّك هنا. أنت مهتمّ بوظيفة العامل المؤقّت؟' },
        { p: 'b', de: 'Ja, genau. Ich habe Ihre Stellenanzeige in der Zeitung gelesen.', ar: 'نعم، بالضبط. قرأت إعلان الوظيفة الخاصّ بكم في الجريدة.', d: ['Ja, genau. Ich möchte einen Diebstahl melden.', 'Ja, ich möchte meinen Pass verlängern.'] },
        { p: 'a', de: 'Haben Sie schon in einem Restaurant gearbeitet?', ar: 'هل عملت في مطعم من قبل؟' },
        { p: 'b', de: 'Ja, in Ägypten habe ich zwei Jahre in einem Hotel Gäste bedient.', ar: 'نعم، في مصر خدمت الضيوف سنتين في فندق.', d: ['Ja, ich habe den Müll auf die Straße geworfen.', 'Nein, ich habe keine Geldbörse.'] },
        { p: 'a', de: 'Sehr gut. Wann können Sie arbeiten?', ar: 'جيد جدًّا. متى تستطيع أن تعمل؟' },
        { p: 'b', de: 'Am Wochenende und am Abend. Vormittags gehe ich in den Deutschkurs.', ar: 'في نهاية الأسبوع وفي المساء. في الصباح أذهب إلى دورة الألمانية.', d: ['Am Dom und am Parlament.', 'Mit dem Stadtplan und dem Visum.'] },
        { p: 'a', de: 'Prima. Könnten Sie auch spontan kommen, wenn ein Kollege krank ist?', ar: 'ممتاز. هل يمكنك أن تأتي فجأةً أيضًا عندما يمرض زميل؟' },
        { p: 'b', de: 'Ja, das ist kein Problem. Wie ist denn die Bezahlung?', ar: 'نعم، هذه ليست مشكلة. وكيف هو الأجر؟', d: ['Ja, ich bin sehr gestresst. Wo ist das WC?', 'Nein, ich habe Angst vor der Polizei.'] },
        { p: 'a', de: 'Wir zahlen 14 Euro pro Stunde. Ich gebe Ihnen bis Freitag Bescheid.', ar: 'ندفع 14 يورو في الساعة. سأخبرك بالردّ حتى يوم الجمعة.' },
        { p: 'b', de: 'Vielen Dank! Ich freue mich auf Ihre Antwort.', ar: 'شكرًا جزيلًا! أنتظر ردّك بشوق.', d: ['Vielen Dank! Bitte sperren Sie meine Karte.', 'Kein Wunder! Auf Wiedersehen.'] }
      ]
    },
    {
      titel: 'Die Nachbarin um einen Gefallen bitten', titelAr: 'طلب خدمة من الجارة', a: 'Frau Kaya', b: 'Sie',
      sit: 'Sie fahren eine Woche weg. Sie bitten Ihre Nachbarin Frau Kaya höflich um Hilfe: Pakete annehmen und Blumen gießen.', sitAr: 'ستسافر أسبوعًا. تطلب بأدب من جارتك السيدة كايا المساعدة: استلام الطرود وسقي الزهور.',
      zeilen: [
        { p: 'a', de: 'Hallo! Wie geht es Ihnen?', ar: 'مرحبًا! كيف حالك؟' },
        { p: 'b', de: 'Gut, danke! Frau Kaya, könnte ich Sie um einen Gefallen bitten?', ar: 'بخير، شكرًا! سيدة كايا، هل يمكنني أن أطلب منك خدمة؟', d: ['Gut, danke! Könnten Sie bitte meine Karte sperren?', 'Gut, danke! Ich bewerbe mich als Beamter.'] },
        { p: 'a', de: 'Natürlich! Worum geht es?', ar: 'طبعًا! ما الأمر؟' },
        { p: 'b', de: 'Ich fahre nächste Woche weg. Könnten Sie meine Pakete annehmen?', ar: 'سأسافر الأسبوع القادم. هل يمكنك أن تستلمي طرودي؟', d: ['Ich habe den Führerschein bestanden.', 'Könnten Sie bitte den Antrag genehmigen?'] },
        { p: 'a', de: 'Ja, gern. Das ist kein Problem. Sonst noch etwas?', ar: 'نعم، بكل سرور. هذه ليست مشكلة. هل هناك شيء آخر؟' },
        { p: 'b', de: 'Ja, könnten Sie vielleicht auch zweimal meine Blumen gießen? Hier ist mein Schlüssel.', ar: 'نعم، هل يمكنك ربما أن تسقي زهوري مرّتين أيضًا؟ هذا مفتاحي.', d: ['Ja, könnten Sie vielleicht mein Konto eröffnen?', 'Ja, die Feuerwehr kommt um acht.'] },
        { p: 'a', de: 'Mache ich. Wohin fahren Sie denn?', ar: 'سأفعل. وإلى أين تسافر؟' },
        { p: 'b', de: 'Nach Wien. Ich besuche meinen Bruder. Ich bringe Ihnen etwas mit!', ar: 'إلى فيينا. سأزور أخي. سأُحضِر لك شيئًا!', d: ['Zur Polizei. Ich möchte einen Diebstahl melden.', 'In die Mülltonne.'] },
        { p: 'a', de: 'Ach, das ist doch nicht nötig. Gute Reise!', ar: 'آه، هذا ليس ضروريًّا. رحلة سعيدة!' },
        { p: 'b', de: 'Vielen Dank, Sie sind wirklich sehr hilfsbereit!', ar: 'شكرًا جزيلًا، أنت فعلًا مستعدّة دائمًا للمساعدة!', d: ['Vielen Dank, die Bezahlung ist gut!', 'Kein Wunder, ich bin müde!'] }
      ]
    }
  ],

  /* Sprechkarten (wie Goethe A2 Sprechen Teil 1): Stichwort → Frage → Musterantwort */
  fragen: [
    { stich: 'Stadt?', q: 'In welcher Stadt wohnst du?', qa: 'في أيّ مدينة تسكن؟', a: 'Ich wohne in Hannover. Die Stadt liegt im Norden von Deutschland.', aa: 'أسكن في هانوفر. المدينة تقع في شمال ألمانيا.' },
    { stich: 'Groß oder klein?', q: 'Wohnst du lieber in einer großen oder in einer kleinen Stadt?', qa: 'هل تفضّل السكن في مدينة كبيرة أم صغيرة؟', a: 'Lieber in einer großen Stadt, weil es dort mehr Arbeit gibt.', aa: 'أفضّل مدينة كبيرة، لأنّ فيها فرص عمل أكثر.' },
    { stich: 'Lieblingsort?', q: 'Was ist dein Lieblingsort in der Stadt?', qa: 'ما مكانك المفضّل في المدينة؟', a: 'Mein Lieblingsort ist der Park am See. Dort finde ich Ruhe.', aa: 'مكاني المفضّل هو الحديقة عند البحيرة. هناك أجد الهدوء.' },
    { stich: 'Verkehrsmittel?', q: 'Wie fährst du zur Arbeit?', qa: 'كيف تذهب إلى العمل؟', a: 'Ich fahre mit den öffentlichen Verkehrsmitteln, meistens mit der Straßenbahn.', aa: 'أذهب بالمواصلات العامّة، غالبًا بالترام.' },
    { stich: 'Gefällt dir?', q: 'Was gefällt dir an deiner Stadt?', qa: 'ما الذي يعجبك في مدينتك؟', a: 'Mir gefällt besonders, dass es viele Parks und Märkte gibt.', aa: 'يعجبني بشكل خاصّ أنّ هناك حدائق وأسواقًا كثيرة.' },
    { stich: 'Gefällt dir nicht?', q: 'Was gefällt dir nicht so gut?', qa: 'ما الذي لا يعجبك كثيرًا؟', a: 'Ich finde weniger schön, dass die Mieten so teuer sind.', aa: 'أجد من غير الجميل أنّ الإيجارات غالية جدًّا.' },
    { stich: 'Heimatstadt?', q: 'Wie ist deine Heimatstadt?', qa: 'كيف هي مدينتك الأصلية؟', a: 'Alexandria ist groß und liegt am Meer. Im Sommer kommen viele Touristen.', aa: 'الإسكندرية كبيرة وتقع على البحر. في الصيف يأتي سيّاح كثيرون.' },
    { stich: 'Arbeit?', q: 'Arbeitest du in Vollzeit oder in Teilzeit?', qa: 'هل تعمل بدوام كامل أم بدوام جزئيّ؟', a: 'Ich arbeite in Teilzeit, weil ich noch einen Deutschkurs besuche.', aa: 'أعمل بدوام جزئيّ، لأنّي ما زلت أحضر دورة ألمانية.' },
    { stich: 'Bewerbung?', q: 'Hast du dich schon in Deutschland beworben?', qa: 'هل تقدّمت لوظيفة في ألمانيا بالفعل؟', a: 'Ja, ich habe mich bei drei Firmen beworben und hatte ein Vorstellungsgespräch.', aa: 'نعم، تقدّمت لثلاث شركات وكانت عندي مقابلة عمل.' },
    { stich: 'Amt?', q: 'Musst du oft aufs Amt?', qa: 'هل يجب أن تذهب إلى المكتب الحكوميّ كثيرًا؟', a: 'Ja, leider. Letzte Woche musste ich mein Visum verlängern.', aa: 'نعم، للأسف. الأسبوع الماضي اضطررت أن أجدّد تأشيرتي.' },
    { stich: 'Konto?', q: 'Hast du ein Konto in Deutschland?', qa: 'هل عندك حساب في ألمانيا؟', a: 'Ja, ich habe im ersten Monat ein Konto eröffnet.', aa: 'نعم، فتحت حسابًا في الشهر الأول.' },
    { stich: 'Geld ausgeben?', q: 'Wofür gibst du am meisten Geld aus?', qa: 'على ماذا تُنفق أكثر مال؟', a: 'Für die Miete. Danach für Essen.', aa: 'على الإيجار. بعده على الأكل.' },
    { stich: 'Sicherheit?', q: 'Fühlst du dich in deiner Stadt sicher?', qa: 'هل تشعر بالأمان في مدينتك؟', a: 'Ja, meistens. Nur nachts im Bahnhof bin ich vorsichtig.', aa: 'نعم، غالبًا. فقط ليلًا في المحطّة أكون حذرًا.' },
    { stich: 'Hilfe?', q: 'Wen bittest du um Hilfe, wenn du ein Problem hast?', qa: 'ممّن تطلب المساعدة عندما تكون عندك مشكلة؟', a: 'Meine Nachbarin. Sie ist sehr hilfsbereit.', aa: 'من جارتي. إنّها مستعدّة دائمًا للمساعدة.' },
    { stich: 'Fan?', q: 'Bist du Fan von einem Fußballverein?', qa: 'هل أنت مشجّع لنادي كرة قدم؟', a: 'Ja, ich bin ein großer Fan von Al Ahly.', aa: 'نعم، أنا مشجّع كبير للأهلي.' }
  ],

  /* Situationen für die Kapitelprüfung: a = richtige Wendung (= Eintrag in w), d = 3 Ablenker, die in der Situation NICHT passen */
  sit: [
    { a: 'Könntest du mir bitte die Nummer geben?', d: ['Kein Wunder!', 'Ich drücke dir die Daumen!', 'Die Stadt liegt im Norden von Deutschland.'], s: 'Ihr Freund kennt einen guten Zahnarzt. Sie möchten die Telefonnummer von der Praxis haben.', sa: 'صديقك يعرف طبيب أسنان جيدًا. تريد رقم هاتف العيادة.' },
    { a: 'Könnten Sie bitte meine Karte sperren?', d: ['Könntet ihr mich bitte abholen?', 'Kein Wunder!', 'Mir gefällt besonders, dass es viele Parks gibt.'], s: 'Sie rufen bei der Bank an. Ihre Bankkarte ist weg.', sa: 'تتّصل بالبنك. بطاقة البنك اختفت.' },
    { a: 'Könntet ihr mich bitte abholen?', d: ['Könnten Sie bitte meine Karte sperren?', 'Ich drücke dir die Daumen!', 'Kein Wunder!'], s: 'Sie kommen um Mitternacht am Bahnhof an. Es fährt kein Bus mehr. Sie rufen Ihre Freunde an.', sa: 'تصل إلى المحطّة عند منتصف الليل. لا توجد حافلات بعد الآن. تتّصل بأصدقائك.' },
    { a: 'Könnte ich mal schnell telefonieren?', d: ['Könnten Sie bitte meine Karte sperren?', 'Kein Wunder!', 'Die Stadt liegt im Norden von Deutschland.'], s: 'Ihr Handy ist leer. Sie sind bei einer Kollegin und müssen kurz Ihre Frau anrufen.', sa: 'بطارية هاتفك فارغة. أنت عند زميلة ويجب أن تتّصل بزوجتك بسرعة.' },
    { a: 'Könnten Sie mir bitte kurz helfen?', d: ['Ich drücke dir die Daumen!', 'Kein Wunder!', 'Mir ist wichtig, dass die Stadt sicher ist.'], s: 'Sie verstehen den Fahrkartenautomaten nicht. Neben Ihnen steht eine Frau.', sa: 'لا تفهم آلة التذاكر. بجانبك تقف امرأة.' },
    { a: 'Die Stadt liegt im Norden von Deutschland.', d: ['Könnten Sie mir bitte kurz helfen?', 'Ich drücke dir die Daumen!', 'Kein Wunder!'], s: 'Sie beschreiben Hamburg. Jemand fragt: „Wo liegt die Stadt?“', sa: 'تصف هامبورغ. شخص يسأل: أين تقع المدينة؟' },
    { a: 'Mir ist wichtig, dass die Stadt sicher ist.', d: ['Könntet ihr mich bitte abholen?', 'Kein Wunder!', 'Ich drücke dir die Daumen!'], s: 'Man fragt Sie: „Was ist Ihnen in einer Stadt wichtig?“ Sie möchten nachts ohne Angst nach Hause gehen.', sa: 'يسألونك: ما المهمّ بالنسبة لك في المدينة؟ تريد أن تعود إلى البيت ليلًا بدون خوف.' },
    { a: 'Mir gefällt besonders, dass es viele Parks gibt.', d: ['Ich finde weniger schön, dass es so viel Verkehr gibt.', 'Könnten Sie bitte meine Karte sperren?', 'Kein Wunder!'], s: 'Sie lieben es, im Grünen spazieren zu gehen. Was gefällt Ihnen an Ihrer Stadt?', sa: 'تحبّ التنزّه في الطبيعة الخضراء. ما الذي يعجبك في مدينتك؟' },
    { a: 'Ich finde weniger schön, dass es so viel Verkehr gibt.', d: ['Mir gefällt besonders, dass es viele Parks gibt.', 'Ich drücke dir die Daumen!', 'Könnte ich mal schnell telefonieren?'], s: 'In Ihrer Stadt stehen jeden Morgen viele Autos im Stau. Was sagen Sie?', sa: 'في مدينتك تقف سيارات كثيرة في الزحام كل صباح. ماذا تقول؟' },
    { a: 'Ich drücke dir die Daumen!', d: ['Kein Wunder!', 'Könnte ich mal schnell telefonieren?', 'Ich finde weniger schön, dass es so viel Verkehr gibt.'], s: 'Ihr Freund hat morgen ein wichtiges Vorstellungsgespräch. Sie wünschen ihm Glück.', sa: 'صديقك عنده غدًا مقابلة عمل مهمّة. تتمنّى له الحظّ.' },
    { a: 'Kein Wunder!', d: ['Ich drücke dir die Daumen!', 'Könnten Sie mir bitte kurz helfen?', 'Die Stadt liegt im Norden von Deutschland.'], s: 'Ihre Kollegin sagt: „Ich bin so müde. Ich habe nur drei Stunden geschlafen.“', sa: 'زميلتك تقول: أنا متعبة جدًّا. نمت ثلاث ساعات فقط.' }
  ],

  /* Lückentexte für die Kapitelprüfung: (n:Lösung) im Text, bank = Auswahl für alle Lücken (jedes Wort passt nur an EINE Stelle) */
  texte: [
    {
      titel: 'Ein Tag mit vielen Terminen', titelAr: 'يوم مليء بالمواعيد',
      text: 'Heute muss ich viel (1:erledigen). Zuerst gehe ich zum Bürgeramt, weil mein Pass nicht mehr (2:gültig) ist. Dort muss ich ein Formular (3:ausfüllen).\nDann gehe ich zur Bank. Ich möchte ein Konto (4:eröffnen), weil ich einen neuen Job habe.\nAm Nachmittag habe ich ein (5:Vorstellungsgespräch) in einem Restaurant. Sie suchen eine (6:Aushilfe) für das Wochenende.',
      bank: ['ausfüllen', 'Aushilfe', 'bunt', 'Dom', 'erledigen', 'eröffnen', 'gültig', 'Vorstellungsgespräch']
    },
    {
      titel: 'Meine Geldbörse ist weg!', titelAr: 'محفظتي اختفت!',
      text: 'Gestern war meine (1:Geldbörse) in der Straßenbahn plötzlich weg. Ich habe sofort die Bank angerufen und die Karte (2:sperren) lassen.\nDann bin ich zur (3:Polizei) gegangen und habe den (4:Diebstahl) gemeldet.\nMein Freund hat mir 20 Euro (5:geliehen). Das war wirklich nett!',
      bank: ['Diebstahl', 'Geldbörse', 'geliehen', 'Gesetz', 'Polizei', 'sperren', 'Zutat']
    }
  ]
};
