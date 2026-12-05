/* Wortschatztrainer – Aspekte neu B2, Kapitel 4 „Zusammen leben“
   Quellen: Kursbuch S. 56–71 (Auftakt, Module 1–4, Porträt, Grammatik-Rückschau, Film) + Arbeitsbuch S. 48–49 (Wortschatz).
   B2-Schwerpunkt: Nomen-Verb-Verbindungen (in Betracht kommen, etw. in Frage stellen, die Flucht ergreifen …),
   Redewendungen (Mist bauen, sich die Zukunft verbauen, alles über einen Kamm scheren, auf der Strecke bleiben),
   Relativsätze mit wer, Redemittel: Text zusammenfassen und diskutieren, Kritik üben und darauf reagieren. */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['b2-4'] = {
  kurs: 'b2', k: 4, titel: 'Zusammen leben', quelle: 'Kursbuch S. 56–71 · Arbeitsbuch S. 48–49 (Wortschatz)',
  gruppen: [
    { de: 'Gesellschaft und Engagement', ar: 'المجتمع والعمل التطوّعيّ' },
    { de: 'Sport gegen Gewalt', ar: 'الرياضة ضدّ العنف' },
    { de: 'Armut und Hilfe', ar: 'الفقر والمساعدة' },
    { de: 'Internet, Sucht und Nomen-Verb-Verbindungen', ar: 'الإنترنت والإدمان والتراكيب الاسمية الفعلية' },
    { de: 'Männer, Frauen und Klischees', ar: 'الرجال والنساء والصور النمطية' },
    { de: 'Hilfe für Bedürftige und Menschen mit Behinderung', ar: 'مساعدة المحتاجين وذوي الإعاقة' },
    { de: 'Redemittel: Kritik üben und auf Kritik reagieren', ar: 'تعبيرات: توجيه النقد والردّ عليه' },
    { de: 'Redemittel: einen Text zusammenfassen und darüber diskutieren', ar: 'تعبيرات: تلخيص نصّ ومناقشته' }
  ],
  w: [
    // 0 Gesellschaft und Engagement
    { g: 0, t: 'v', de: 'sich engagieren', f: 'sich engagieren für + A., engagierte sich, hat sich engagiert', ar: 'ينخرط في عمل تطوّعيّ (يلتزم بقضيّة)', s: 'Meine Schwester {engagiert} sich in einem Verein für Flüchtlinge.', sa: 'أختي تنخرط في جمعية لمساعدة اللاجئين.', konj: { ich: 'engagiere', du: 'engagierst', er: 'engagiert', Sie: 'engagieren' } },
    { g: 0, t: 'w', de: 'einen Verein gründen', ar: 'يؤسّس جمعية', s: 'Fahim Yusufzai hat den Verein „Sport gegen Gewalt“ {gegründet}.', sa: 'أسّس فهيم يوسفزاي جمعية «الرياضة ضدّ العنف».' },
    { g: 0, t: 'v', de: 'regieren', f: 'regierte, hat regiert', ar: 'يحكم', s: 'Welche Partei {regiert} zurzeit das Land?', sa: 'أيّ حزب يحكم البلاد حاليًّا؟', konj: { ich: 'regiere', du: 'regierst', er: 'regiert', Sie: 'regieren' } },
    { g: 0, t: 'w', de: 'eine Sache gemeinsam anpacken', ar: 'يتصدّى لأمر معًا', s: 'Wenn wir das Problem gemeinsam {anpacken}, finden wir eine Lösung.', sa: 'إذا تصدّينا للمشكلة معًا سنجد حلًّا.' },
    { g: 0, t: 'v', de: 'fördern', f: 'förderte, hat gefördert', ar: 'يدعم (يرعى)', s: 'Die Stiftung {fördert} junge Menschen mit einem Stipendium.', sa: 'المؤسّسة تدعم الشباب بمنحة دراسية.', konj: { ich: 'fördere', du: 'förderst', er: 'fördert', Sie: 'fördern' } },
    { g: 0, t: 'w', de: 'sich für einen guten Zweck einsetzen', ar: 'يعمل من أجل قضيّة خيرية', s: 'Viele Studenten {setzen} sich ehrenamtlich für einen guten Zweck ein.', sa: 'كثير من الطلاب يعملون تطوّعًا من أجل قضيّة خيرية.' },
    { g: 0, t: 'w', de: 'zu etwas beitragen', ar: 'يُسهم في شيء', s: 'Jeder kann etwas zu einem besseren Zusammenleben {beitragen}.', sa: 'كل واحد يستطيع أن يُسهم بشيء في تعايش أفضل.' },
    { g: 0, t: 'n', de: 'die Behörde', pl: 'die Behörden', f: '= das Amt', ar: 'الجهة الحكومية (الدائرة الرسمية)', s: 'Für den Antrag müssen Sie zur zuständigen {Behörde} gehen.', sa: 'للطلب يجب أن تذهب إلى الجهة الحكومية المختصّة.' },
    { g: 0, t: 'n', de: 'die Regierung', pl: 'die Regierungen', ar: 'الحكومة', s: 'Die {Regierung} plant neue Gesetze gegen Armut.', sa: 'الحكومة تخطّط لقوانين جديدة ضدّ الفقر.' },
    { g: 0, t: 'x', de: 'rücksichtsvoll', f: 'die Rücksicht · Gegenteil: rücksichtslos', ar: 'مراعٍ للآخرين', s: 'Im Bus sollte man {rücksichtsvoll} sein und älteren Menschen einen Platz anbieten.', sa: 'في الحافلة ينبغي أن يكون المرء مراعيًا للآخرين وأن يعرض مكانه على كبار السنّ.' },
    { g: 0, t: 'x', de: 'egoistisch', f: 'der Egoismus', ar: 'أنانيّ', s: 'Er denkt nur an sich, er ist sehr {egoistisch}.', sa: 'يفكّر في نفسه فقط، إنّه أنانيّ جدًّا.' },
    { g: 0, t: 'x', de: 'gerecht', f: 'die Gerechtigkeit · Gegenteil: ungerecht', ar: 'عادل', s: 'Eine {gerechte} Gesellschaft gibt allen Kindern die gleichen Chancen.', sa: 'المجتمع العادل يعطي كل الأطفال الفرص نفسها.' },
    { g: 0, t: 'n', de: 'das Vertrauen', f: 'nur Singular · Gegenteil: das Misstrauen', ar: 'الثقة', s: 'Ohne {Vertrauen} funktioniert keine Freundschaft.', sa: 'بدون ثقة لا تنجح أيّ صداقة.' },
    { g: 0, t: 'n', de: 'der Frieden', f: 'nur Singular · Gegenteil: der Krieg', ar: 'السلام', s: 'Alle Menschen wünschen sich {Frieden}.', sa: 'كل الناس يتمنّون السلام.' },
    { g: 0, t: 'n', de: 'der Megatrend', pl: 'die Megatrends', ar: 'الاتّجاه الكبير (التوجّه العالميّ)', s: 'Die Globalisierung ist ein {Megatrend}, der unsere Gesellschaft verändert.', sa: 'العولمة توجّه كبير يغيّر مجتمعنا.' },

    // 1 Sport gegen Gewalt
    { g: 1, t: 'n', de: 'die Gewalt', f: 'nur Singular · gewalttätig', ar: 'العنف', s: 'Der Verein hilft Jugendlichen, ohne {Gewalt} zu leben.', sa: 'الجمعية تساعد الشباب على العيش بدون عنف.' },
    { g: 1, t: 'x', de: 'sozial schwach', ar: 'فقير (محدود الدخل اجتماعيًّا)', s: 'In {sozial} schwachen Stadtteilen gibt es oft weniger Angebote für Jugendliche.', sa: 'في الأحياء محدودة الدخل غالبًا ما توجد أنشطة أقلّ للشباب.' },
    { g: 1, t: 'w', de: 'sich die Langeweile vertreiben', ar: 'يطرد الملل', s: 'Im Einkaufszentrum haben sich die Jugendlichen die {Langeweile} vertrieben.', sa: 'في المركز التجاريّ كان الشباب يطردون الملل.' },
    { g: 1, t: 'v', de: 'klauen', f: 'klaute, hat geklaut · Umgangssprache: = stehlen', ar: 'يسرق (عامّية)', s: 'Ein Junge hat im Laden eine Uhr {geklaut}.', sa: 'ولد سرق ساعة من المحلّ.', konj: { ich: 'klaue', du: 'klaust', er: 'klaut', Sie: 'klauen' } },
    { g: 1, t: 'v', de: 'randalieren', f: 'randalierte, hat randaliert', ar: 'يعيث فسادًا (يُحدث شغبًا)', s: 'Nach dem Spiel haben einige Fans auf der Straße {randaliert}.', sa: 'بعد المباراة أحدث بعض المشجّعين شغبًا في الشارع.', konj: { ich: 'randaliere', du: 'randalierst', er: 'randaliert', Sie: 'randalieren' } },
    { g: 1, t: 'n', de: 'das Hausverbot', pl: 'die Hausverbote', ar: 'حظر الدخول', s: 'Wer beim Klauen erwischt wurde, bekam {Hausverbot}.', sa: 'من ضُبط وهو يسرق حصل على حظر دخول.' },
    { g: 1, t: 'v', de: 'erwischen', f: 'erwischte, hat erwischt', ar: 'يضبط (يمسك متلبّسًا)', s: 'Der Sicherheitsleiter hat die Jugendlichen beim Klauen {erwischt}.', sa: 'مسؤول الأمن ضبط الشباب متلبّسين بالسرقة.', konj: { ich: 'erwische', du: 'erwischst', er: 'erwischt', Sie: 'erwischen' } },
    { g: 1, t: 'x', de: 'tatenlos', ar: 'مكتوف الأيدي', s: 'Er wollte nicht mehr {tatenlos} zusehen.', sa: 'لم يعد يريد أن يتفرّج مكتوف الأيدي.' },
    { g: 1, t: 'w', de: 'jemandem etwas beibringen', ar: 'يعلّم شخصًا شيئًا', s: 'Mit 13 begann sein Vater, ihm Taekwondo {beizubringen}.', sa: 'في سنّ 13 بدأ أبوه يعلّمه التايكوندو.' },
    { g: 1, t: 'n', de: 'die Selbstbeherrschung', f: 'nur Singular', ar: 'ضبط النفس', s: 'Im Kampfsport lernt man Disziplin und {Selbstbeherrschung}.', sa: 'في رياضة القتال يتعلّم المرء الانضباط وضبط النفس.' },
    { g: 1, t: 'w', de: 'sich die Zukunft verbauen', ar: 'يدمّر مستقبله بنفسه', s: 'Wer Eintragungen bei der Polizei hat, hat sich seine {Zukunft} verbaut.', sa: 'من لديه سوابق عند الشرطة يكون قد دمّر مستقبله بنفسه.' },
    { g: 1, t: 'w', de: 'jemanden vor die Wahl stellen', ar: 'يضع شخصًا أمام خيارين', s: 'Er {stellte} die Jugendlichen vor die Wahl: Training oder Polizei.', sa: 'وضع الشباب أمام خيارين: التدريب أو الشرطة.' },
    { g: 1, t: 'n', de: 'das Führungszeugnis', pl: 'die Führungszeugnisse', ar: 'صحيفة الحالة الجنائية (الفيش)', s: 'Für diese Stelle brauchen Sie ein polizeiliches {Führungszeugnis}.', sa: 'لهذه الوظيفة تحتاج إلى صحيفة الحالة الجنائية.' },
    { g: 1, t: 'v', de: 'beleidigen', f: 'beleidigte, hat beleidigt', ar: 'يُهين', s: 'Wer im Training jemanden {beleidigt}, muss Liegestütze machen.', sa: 'من يُهين أحدًا في التدريب يجب أن يقوم بتمارين الضغط.', konj: { ich: 'beleidige', du: 'beleidigst', er: 'beleidigt', Sie: 'beleidigen' } },
    { g: 1, t: 'v', de: 'fluchen', f: 'fluchte, hat geflucht', ar: 'يشتم (يسبّ)', s: 'Wer im Training {flucht}, bekommt eine Strafe.', sa: 'من يشتم في التدريب يُعاقَب.', konj: { ich: 'fluche', du: 'fluchst', er: 'flucht', Sie: 'fluchen' } },
    { g: 1, t: 'n', de: 'die Straftat', pl: 'die Straftaten', ar: 'الجريمة (المخالفة الجنائية)', s: 'Die Zahl der {Straftaten} im Stadtteil ist stark gesunken.', sa: 'عدد الجرائم في الحيّ انخفض بشدّة.' },
    { g: 1, t: 'n', de: 'der Diebstahl', pl: 'die Diebstähle', ar: 'السرقة', s: 'Seit es das Training gibt, gibt es weniger {Diebstähle}.', sa: 'منذ أن وُجد التدريب صارت السرقات أقلّ.' },
    { g: 1, t: 'w', de: 'Mist bauen', f: 'Umgangssprache', ar: 'يرتكب حماقة (يعمل مصيبة)', s: 'Die Jugendlichen merken, dass es keinen Sinn macht, {Mist} zu bauen.', sa: 'يلاحظ الشباب أنّه لا معنى لارتكاب الحماقات.' },
    { g: 1, t: 'w', de: 'ein offenes Ohr für jemanden haben', ar: 'يكون مستعدًّا دائمًا للاستماع', s: 'Der Trainer hat für seine Kids immer ein offenes {Ohr}.', sa: 'المدرّب مستعدّ دائمًا للاستماع إلى أطفاله.' },
    { g: 1, t: 'w', de: 'jemandem zur Seite stehen', ar: 'يقف إلى جانب شخص', s: 'Meine Familie hat mir in schweren Zeiten immer zur {Seite} gestanden.', sa: 'وقفت عائلتي إلى جانبي دائمًا في الأوقات الصعبة.' },
    { g: 1, t: 'w', de: 'Wer …, (der) …', ar: 'مَن … فإنّه …', s: '{Wer} zu ihm ins Training kommt, den bringt er nicht zur Polizei.', sa: 'من يأتي إليه في التدريب لا يأخذه إلى الشرطة.' },

    // 2 Armut und Hilfe
    { g: 2, t: 'n', de: 'die Armut', f: 'nur Singular · Gegenteil: der Reichtum', ar: 'الفقر', s: 'Weltweit leben mehr als eine Milliarde Menschen in extremer {Armut}.', sa: 'في العالم يعيش أكثر من مليار إنسان في فقر مدقع.' },
    { g: 2, t: 'x', de: 'bedürftig', f: 'der/die Bedürftige', ar: 'محتاج', s: 'Die Kleidung wird an {bedürftige} Menschen abgegeben.', sa: 'تُعطى الملابس للمحتاجين.' },
    { g: 2, t: 'n', de: 'die Ausgrenzung', pl: 'die Ausgrenzungen', ar: 'الإقصاء (التهميش)', s: 'Armut und soziale {Ausgrenzung} machen krank.', sa: 'الفقر والتهميش الاجتماعيّ يُمرضان.' },
    { g: 2, t: 'n', de: 'die Ursache', pl: 'die Ursachen', ar: 'السبب', s: 'Kriege und Dürren sind häufige {Ursachen} für Armut.', sa: 'الحروب والجفاف أسباب شائعة للفقر.' },
    { g: 2, t: 'n', de: 'die Dürre', pl: 'die Dürren', ar: 'الجفاف', s: 'Die lange {Dürre} hat die ganze Ernte vernichtet.', sa: 'الجفاف الطويل دمّر المحصول كلّه.' },
    { g: 2, t: 'w', de: 'jemandem schutzlos ausgeliefert sein', ar: 'يكون تحت رحمة شيء بلا حماية', s: 'Arme Menschen sind Naturkatastrophen oft schutzlos {ausgeliefert}.', sa: 'الفقراء غالبًا ما يكونون تحت رحمة الكوارث الطبيعية بلا حماية.' },
    { g: 2, t: 'n', de: 'die Spende', pl: 'die Spenden', f: 'spenden', ar: 'التبرّع', s: 'Die Tafeln finanzieren sich über {Spenden}.', sa: 'بنوك الطعام تموّل نفسها بالتبرّعات.' },
    { g: 2, t: 'x', de: 'gut erhalten', ar: 'في حالة جيدة', s: 'Bitte geben Sie nur {gut} erhaltene Kleidung ab.', sa: 'من فضلك قدّم فقط ملابس في حالة جيدة.' },
    { g: 2, t: 'n', de: 'die Notlage', pl: 'die Notlagen', ar: 'الضائقة (حالة الطوارئ)', s: 'Das Angebot ist für Menschen in akuten {Notlagen} gedacht.', sa: 'هذه الخدمة مخصّصة للأشخاص في ضائقة حادّة.' },
    { g: 2, t: 'w', de: 'Der Apfel fällt nicht weit vom Stamm.', ar: 'هذا الشبل من ذاك الأسد (الابن يشبه أباه).', s: 'Der Sohn ist auch Arzt wie der Vater – der {Apfel} fällt nicht weit vom Stamm.', sa: 'الابن طبيب مثل أبيه أيضًا – هذا الشبل من ذاك الأسد.' },
    { g: 2, t: 'n', de: 'die Zuneigung', f: 'nur Singular', ar: 'المودّة (الحنان)', s: 'Kinder brauchen vor allem Liebe und {Zuneigung}.', sa: 'الأطفال يحتاجون قبل كل شيء إلى الحبّ والحنان.' },
    { g: 2, t: 'w', de: 'sich etwas leisten können', ar: 'يستطيع تحمّل تكلفة شيء', s: 'Nicht jede Familie kann sich Nachhilfe {leisten}.', sa: 'ليست كل عائلة تستطيع تحمّل تكلفة الدروس الخصوصية.' },
    { g: 2, t: 'w', de: 'etwas als wichtig erachten', ar: 'يعتبر شيئًا مهمًّا', s: 'Gebildete Eltern {erachten} eine gute Schulbildung als wichtig.', sa: 'الآباء المتعلّمون يعتبرون التعليم المدرسيّ الجيد أمرًا مهمًّا.' },
    { g: 2, t: 'x', de: 'erstrebenswert', ar: 'جدير بالسعي إليه', s: 'Den Kindern wird vorgelebt, dass Bildung etwas {Erstrebenswertes} ist.', sa: 'يُقدَّم للأطفال مثال حيّ على أنّ التعليم شيء جدير بالسعي إليه.' },
    { g: 2, t: 'w', de: 'auf eigenen Beinen stehen', ar: 'يعتمد على نفسه (مستقلّ ماليًّا)', s: '91 Prozent der Frauen wollen finanziell auf eigenen {Beinen} stehen.', sa: '91 بالمئة من النساء يردن أن يعتمدن على أنفسهنّ ماليًّا.' },

    // 3 Internet, Sucht und Nomen-Verb-Verbindungen
    { g: 3, t: 'n', de: 'die Sucht', pl: 'die Süchte', f: 'süchtig sein nach + D.', ar: 'الإدمان', s: 'Onlinesucht ist eine ernste {Sucht}.', sa: 'إدمان الإنترنت إدمان خطير.' },
    { g: 3, t: 'x', de: 'süchtig', ar: 'مدمن', s: 'Mein Bruder ist fast {süchtig} nach Computerspielen.', sa: 'أخي مدمن تقريبًا على ألعاب الكمبيوتر.' },
    { g: 3, t: 'n', de: 'das Merkmal', pl: 'die Merkmale', ar: 'العلامة المميّزة (السمة)', s: 'Ein typisches {Merkmal} der Sucht ist der Kontrollverlust.', sa: 'علامة نموذجية للإدمان هي فقدان السيطرة.' },
    { g: 3, t: 'w', de: 'eine Untersuchung anstellen', ar: 'يُجري دراسة (بحثًا)', s: 'Die Charité hat eine {Untersuchung} zum Thema Computerspielsucht angestellt.', sa: 'أجرت مستشفى شاريتيه دراسة حول إدمان ألعاب الكمبيوتر.' },
    { g: 3, t: 'w', de: 'jemanden in Aufregung versetzen', f: '= jmd. aufregen', ar: 'يُثير قلق شخص (يزعجه)', s: 'Die Ergebnisse haben viele Eltern in {Aufregung} versetzt.', sa: 'النتائج أثارت قلق كثير من الآباء.' },
    { g: 3, t: 'w', de: 'sofort die Flucht ergreifen', f: '= fliehen', ar: 'يلوذ بالفرار', s: 'Die Jugendlichen {ergreifen} die Flucht in virtuelle Welten.', sa: 'الشباب يلوذون بالفرار إلى عوالم افتراضية.' },
    { g: 3, t: 'w', de: 'in Betracht kommen', f: '= möglich sein', ar: 'يكون واردًا (ممكنًا)', s: 'Als Ursache {kommen} mehrere Faktoren in Betracht.', sa: 'كأسباب تكون عدّة عوامل واردة.' },
    { g: 3, t: 'w', de: 'sich vor etwas in Acht nehmen', f: '= vorsichtig sein', ar: 'يحترس من شيء', s: 'Vor falschen Freunden im Internet sollte man sich in {Acht} nehmen.', sa: 'ينبغي أن يحترس المرء من الأصدقاء المزيّفين على الإنترنت.' },
    { g: 3, t: 'w', de: 'etwas in Frage stellen', f: '= bezweifeln · auch: infrage stellen', ar: 'يشكّك في شيء', s: 'Viele {stellen} die Ergebnisse der Studie in Frage.', sa: 'كثيرون يشكّكون في نتائج الدراسة.' },
    { g: 3, t: 'w', de: 'Beachtung finden', f: '= beachtet werden (passivisch)', ar: 'يلقى اهتمامًا', s: 'Das Projekt hat in der Presse viel {Beachtung} gefunden.', sa: 'لقي المشروع اهتمامًا كبيرًا في الصحافة.' },
    { g: 3, t: 'w', de: 'eine Wirkung haben', f: '= wirken', ar: 'يكون له تأثير', s: 'Das Training {hat} eine positive Wirkung auf die Jugendlichen.', sa: 'التدريب له تأثير إيجابيّ على الشباب.' },
    { g: 3, t: 'w', de: 'sich Hoffnungen machen', f: '= hoffen', ar: 'يعلّق آمالًا', s: 'Mach dir keine großen {Hoffnungen}, die Stelle ist schon vergeben.', sa: 'لا تعلّق آمالًا كبيرة، الوظيفة شُغلت بالفعل.' },
    { g: 3, t: 'w', de: 'den Anfang machen', f: '= anfangen', ar: 'يبدأ (يكون أوّل من يبدأ)', s: 'Wer möchte heute den {Anfang} machen?', sa: 'من يريد أن يبدأ اليوم؟' },
    { g: 3, t: 'w', de: 'in Mode kommen', ar: 'يصبح موضة', s: 'Turnschuhe {kommen} immer wieder in Mode.', sa: 'الأحذية الرياضية تعود موضة مرّة بعد مرّة.' },
    { g: 3, t: 'w', de: 'eine Frage stellen', f: '= fragen', ar: 'يطرح سؤالًا', s: 'Darf ich Ihnen noch eine {Frage} stellen?', sa: 'هل يمكنني أن أطرح عليك سؤالًا آخر؟' },
    { g: 3, t: 'x', de: 'virtuell', ar: 'افتراضيّ', s: 'Manche Jugendliche leben fast nur noch in {virtuellen} Welten.', sa: 'بعض الشباب يكادون يعيشون فقط في عوالم افتراضية.' },

    // 4 Männer, Frauen und Klischees
    { g: 4, t: 'n', de: 'das Klischee', pl: 'die Klischees', ar: 'الصورة النمطية (الكليشيه)', s: '„Frauen können nicht einparken“ ist ein altes {Klischee}.', sa: '«النساء لا يستطعن ركن السيارة» صورة نمطية قديمة.' },
    { g: 4, t: 'v', de: 'pauschalisieren', f: 'pauschalisierte, hat pauschalisiert · = verallgemeinern', ar: 'يعمّم', s: 'Das kann man doch nicht {pauschalisieren}!', sa: 'لا يمكن تعميم ذلك!', konj: { ich: 'pauschalisiere', du: 'pauschalisierst', er: 'pauschalisiert', Sie: 'pauschalisieren' } },
    { g: 4, t: 'w', de: 'alles über einen Kamm scheren', ar: 'يضع الجميع في سلّة واحدة', s: 'Man sollte nicht alle Männer über einen {Kamm} scheren.', sa: 'لا ينبغي وضع كل الرجال في سلّة واحدة.' },
    { g: 4, t: 'n', de: 'der Lebensentwurf', pl: 'die Lebensentwürfe', ar: 'تصوّر المرء لحياته (خطّة الحياة)', s: 'Junge Frauen haben heute ganz unterschiedliche {Lebensentwürfe}.', sa: 'الشابّات اليوم لديهنّ تصوّرات مختلفة تمامًا لحياتهنّ.' },
    { g: 4, t: 'n', de: 'die Vereinbarkeit', f: 'nur Singular · die Vereinbarkeit von Beruf und Familie', ar: 'التوافق (إمكانية الجمع بين)', s: 'Die {Vereinbarkeit} von Beruf und Familie ist für viele schwierig.', sa: 'الجمع بين العمل والأسرة صعب على كثيرين.' },
    { g: 4, t: 'n', de: 'die Erwerbsarbeit', f: 'nur Singular · = bezahlte Arbeit', ar: 'العمل المأجور', s: 'Für die meisten Frauen ist {Erwerbsarbeit} selbstverständlich.', sa: 'بالنسبة لمعظم النساء العمل المأجور أمر بديهيّ.' },
    { g: 4, t: 'n', de: 'der Alleinernährer', pl: 'die Alleinernährer', ar: 'المعيل الوحيد', s: 'Immer weniger Männer sehen sich als {Alleinernährer} der Familie.', sa: 'عدد متناقص من الرجال يرون أنفسهم المعيل الوحيد للأسرة.' },
    { g: 4, t: 'w', de: 'auf der Strecke bleiben', ar: 'يتخلّف عن الركب (يخسر)', s: 'Wer eine schlechte Ausbildung hat, bleibt oft auf der {Strecke}.', sa: 'من لديه تعليم سيّئ غالبًا ما يتخلّف عن الركب.' },
    { g: 4, t: 'v', de: 'hinauszögern', f: 'hinaus|zögern, zögerte hinaus, hat hinausgezögert', ar: 'يؤجّل (يماطل في)', s: 'Viele Paare {zögern} die Familiengründung immer länger {hinaus}.', sa: 'كثير من الأزواج يؤجّلون تكوين الأسرة أكثر فأكثر.' },
    { g: 4, t: 'w', de: 'eine Angewohnheit ablegen', ar: 'يتخلّص من عادة', s: 'Ich möchte endlich die Angewohnheit {ablegen}, immer zu spät zu kommen.', sa: 'أريد أخيرًا أن أتخلّص من عادة التأخّر الدائم.' },
    { g: 4, t: 'n', de: 'die Macke', pl: 'die Macken', f: 'Umgangssprache', ar: 'الطبع الغريب (العادة المزعجة)', s: 'Jeder Mensch hat seine kleinen {Macken}.', sa: 'كل إنسان لديه طباعه الغريبة الصغيرة.' },
    { g: 4, t: 'v', de: 'meckern', f: 'meckerte, hat gemeckert · Umgangssprache', ar: 'يتذمّر (يتشكّى)', s: 'Immer bist du am {Meckern}!', sa: 'أنت دائمًا تتذمّر!', konj: { ich: 'meckere', du: 'meckerst', er: 'meckert', Sie: 'meckern' } },
    { g: 4, t: 'x', de: 'übertrieben', ar: 'مبالغ فيه', s: 'Was der Kabarettist erzählt, ist natürlich {übertrieben}.', sa: 'ما يحكيه الفنّان الساخر مبالغ فيه بالطبع.' },
    { g: 4, t: 'w', de: 'Das kann man doch nicht pauschalisieren.', sg: 'frage', ar: 'لا يمكن تعميم ذلك.' },
    { g: 4, t: 'w', de: 'Ist das generell so?', sg: 'frage', ar: 'هل هذا هكذا بشكل عامّ؟' },
    { g: 4, t: 'w', de: 'Ist das nicht zu verallgemeinert dargestellt?', sg: 'frage', ar: 'أليس هذا معروضًا بشكل معمَّم أكثر من اللازم؟' },

    // 5 Hilfe für Bedürftige und Menschen mit Behinderung
    { g: 5, t: 'n', de: 'die Tafel', pl: 'die Tafeln', f: 'hier: Organisation, die Lebensmittel an Arme verteilt', ar: 'بنك الطعام', s: 'Jede Woche holt sie Lebensmittel bei der {Tafel}.', sa: 'كل أسبوع تأخذ مواد غذائية من بنك الطعام.' },
    { g: 5, t: 'w', de: 'etwas ins Leben rufen', ar: 'يؤسّس شيئًا (يطلقه)', s: 'Sabine Werth hat die erste Tafel 1993 ins {Leben} gerufen.', sa: 'زابينه فيرت أسّست أوّل بنك طعام عام 1993.' },
    { g: 5, t: 'x', de: 'einwandfrei', ar: 'سليم تمامًا (لا عيب فيه)', s: 'Die Lebensmittel sind qualitativ noch {einwandfrei}.', sa: 'المواد الغذائية ما زالت سليمة تمامًا من حيث الجودة.' },
    { g: 5, t: 'x', de: 'unentgeltlich', f: '= kostenlos', ar: 'مجّانًا (بدون مقابل)', s: 'Die Helfer geben die Lebensmittel {unentgeltlich} weiter.', sa: 'المتطوّعون يوزّعون المواد الغذائية مجّانًا.' },
    { g: 5, t: 'x', de: 'verderblich', ar: 'سريع التلف', s: 'Für {verderbliche} Ware wie Milch braucht man Kühlfahrzeuge.', sa: 'للبضائع سريعة التلف مثل الحليب يحتاج المرء إلى سيارات مبرّدة.' },
    { g: 5, t: 'x', de: 'benachteiligt', ar: 'محروم (مُهمَّش)', s: 'Die Tafeln helfen wirtschaftlich {benachteiligten} Menschen.', sa: 'بنوك الطعام تساعد المحرومين اقتصاديًّا.' },
    { g: 5, t: 'w', de: 'im Müll landen', ar: 'ينتهي به المطاف في القمامة', s: 'Zu viele gute Lebensmittel {landen} im Müll.', sa: 'كثير جدًّا من الطعام الجيد ينتهي به المطاف في القمامة.' },
    { g: 5, t: 'n', de: 'die Behinderung', pl: 'die Behinderungen', ar: 'الإعاقة', s: 'Trotz seiner {Behinderung} wächst Kevin ganz normal auf.', sa: 'رغم إعاقته يكبر كيفن بشكل طبيعيّ تمامًا.' },
    { g: 5, t: 'x', de: 'begabt', ar: 'موهوب', s: 'Kevin ist musikalisch sehr {begabt}.', sa: 'كيفن موهوب جدًّا موسيقيًّا.' },
    { g: 5, t: 'w', de: 'Hindernisse überwinden', ar: 'يتغلّب على العقبات', s: 'Im Beruf muss er viele {Hindernisse} überwinden.', sa: 'في العمل يجب أن يتغلّب على عقبات كثيرة.' },
    { g: 5, t: 'x', de: 'fürsorglich', ar: 'حنون يرعى غيره', s: 'Sein Bruder ist sehr {fürsorglich} und hilft ihm überall.', sa: 'أخوه حنون جدًّا ويساعده في كل مكان.' },

    // 6 Redemittel: Kritik üben und auf Kritik reagieren (KB S. 67)
    { g: 6, t: 'w', de: 'Es ist mir ein Rätsel, warum …', sg: 'aerger', ar: 'لغز بالنسبة لي لماذا …' },
    { g: 6, t: 'w', de: 'Ich verstehe nicht, wieso …', sg: 'aerger', ar: 'لا أفهم لماذا …' },
    { g: 6, t: 'w', de: 'Ständig muss ich …', sg: 'aerger', ar: 'باستمرار يجب عليّ أن …' },
    { g: 6, t: 'w', de: 'Du könntest wenigstens mal …', sg: 'kritik', ar: 'كان يمكنك على الأقلّ أن …' },
    { g: 6, t: 'w', de: 'Für mich wäre es leichter, wenn …', sg: 'kritik', ar: 'سيكون الأمر أسهل عليّ لو …' },
    { g: 6, t: 'w', de: 'Tut mir leid, das ist mir gar nicht aufgefallen.', sg: 'reagier', ar: 'آسف، لم ألاحظ ذلك أبدًا.' },
    { g: 6, t: 'w', de: 'Ich verstehe, was du meinst, aber …', sg: 'reagier', ar: 'أفهم ما تقصده، لكن …' },
    { g: 6, t: 'w', de: 'Deine Vorwürfe nerven total.', sg: 'abwehr', ar: 'لومك مزعج جدًّا.' },
    { g: 6, t: 'w', de: 'Immer bist du am Meckern, dabei …', sg: 'abwehr', ar: 'أنت دائمًا تتذمّر، مع أنّ …' },

    // 7 Redemittel: Text zusammenfassen und diskutieren (KB S. 65)
    { g: 7, t: 'w', de: 'In dem Text geht es um …', sg: 'inhalt', ar: 'النصّ يدور حول …' },
    { g: 7, t: 'w', de: 'Der Abschnitt … handelt von …', sg: 'inhalt', ar: 'الفقرة … تتناول …' },
    { g: 7, t: 'w', de: 'Ich finde besonders bemerkenswert, dass …', sg: 'interess', ar: 'أجد من اللافت للنظر بشكل خاصّ أنّ …' },
    { g: 7, t: 'w', de: 'Ein wichtiges Ergebnis aus dem Text ist für mich …', sg: 'interess', ar: 'نتيجة مهمّة من النصّ بالنسبة لي هي …' },
    { g: 7, t: 'w', de: 'Aus meiner Erfahrung kann ich dazu nur sagen, dass …', sg: 'erfahr', ar: 'من تجربتي لا أستطيع أن أقول في ذلك إلّا أنّ …' },
    { g: 7, t: 'w', de: 'Zum Thema … bin ich der Ansicht, dass …', sg: 'meinung', ar: 'بخصوص موضوع … أنا من رأيي أنّ …' },
    { g: 7, t: 'w', de: 'Aus meiner Position kann ich zustimmen, dass …', sg: 'zustimm', ar: 'من موقعي أستطيع أن أوافق على أنّ …' },
    { g: 7, t: 'w', de: 'Dazu habe ich eine andere Meinung: …', sg: 'widersp', ar: 'لديّ رأي آخر في ذلك: …' },
    { g: 7, t: 'w', de: 'Da möchte ich widersprechen, denn …', sg: 'widersp', ar: 'هنا أودّ أن أعترض، لأنّ …' },
    { g: 7, t: 'w', de: 'Zusammenfassend kann man sagen, dass …', ar: 'خلاصة القول يمكن أن نقول إنّ …' }
  ],

  dialog: [
    { k: 'gewalt', q: 'Wie kann Sport gegen Gewalt helfen?', qa: 'كيف يمكن للرياضة أن تساعد ضدّ العنف؟', r: 'Im Kampfsport lernen Jugendliche Disziplin und Selbstbeherrschung. Wer trainiert, baut weniger Mist.', ra: 'في رياضة القتال يتعلّم الشباب الانضباط وضبط النفس. من يتدرّب يرتكب حماقات أقلّ.' },
    { k: 'gewalt', q: 'Was passiert mit Jugendlichen, die beim Klauen erwischt werden?', qa: 'ماذا يحدث للشباب الذين يُضبطون وهم يسرقون؟', r: 'Wer erwischt wird, bekommt zunächst Hausverbot. Mit einer Anzeige verbaut man sich aber die Zukunft.', ra: 'من يُضبط يحصل أوّلًا على حظر دخول. لكن مع بلاغ للشرطة يدمّر المرء مستقبله بنفسه.' },
    { k: 'gewalt', q: 'Warum mögen die Jugendlichen ihren Trainer so sehr?', qa: 'لماذا يحبّ الشباب مدرّبهم كثيرًا هكذا؟', r: 'Weil er immer ein offenes Ohr für sie hat und ihnen zur Seite steht.', ra: 'لأنّه دائمًا مستعدّ للاستماع إليهم ويقف إلى جانبهم.' },
    { k: 'gewalt', q: 'Wer bekommt bei Fahim kein Hausverbot?', qa: 'من لا يحصل على حظر دخول عند فهيم؟', r: 'Wer zu ihm ins Training kommt, den bringt er nicht zur Polizei.', ra: 'من يأتي إليه في التدريب لا يأخذه إلى الشرطة.' },
    { k: 'armut', q: 'Was sind die Ursachen von Armut?', qa: 'ما أسباب الفقر؟', r: 'Zum Beispiel Dürren, Kriege, Korruption und zu niedrige Löhne. Meistens kommen mehrere Ursachen zusammen.', ra: 'مثلًا الجفاف والحروب والفساد والأجور المنخفضة جدًّا. غالبًا ما تجتمع عدّة أسباب معًا.' },
    { k: 'armut', q: 'Wohin kann ich meine alte Kleidung bringen?', qa: 'إلى أين يمكنني أن أحمل ملابسي القديمة؟', r: 'Zur Kleiderausgabe vom Roten Kreuz. Aber bitte nur gut erhaltene Kleidung!', ra: 'إلى مركز توزيع الملابس التابع للصليب الأحمر. لكن من فضلك فقط ملابس في حالة جيدة!' },
    { k: 'armut', q: 'Ihr Sohn wird auch Lehrer wie sie?', qa: 'ابنها سيصبح معلّمًا مثلها أيضًا؟', r: 'Ja, der Apfel fällt nicht weit vom Stamm.', ra: 'نعم، هذا الشبل من ذاك الأسد.' },
    { k: 'armut', q: 'Warum haben Kinder aus armen Familien schlechtere Chancen?', qa: 'لماذا تكون فرص أطفال العائلات الفقيرة أسوأ؟', r: 'Weil sich nicht jede Familie Nachhilfe und Musikunterricht leisten kann.', ra: 'لأنّه ليست كل عائلة تستطيع تحمّل تكلفة الدروس الخصوصية ودروس الموسيقى.' },
    { k: 'nvv', q: 'Was haben die Forscher gemacht?', qa: 'ماذا فعل الباحثون؟', r: 'Sie haben eine Untersuchung zum Thema Onlinesucht angestellt.', ra: 'أجروا دراسة حول موضوع إدمان الإنترنت.' },
    { k: 'nvv', q: 'Wie haben die Eltern auf die Ergebnisse reagiert?', qa: 'كيف تفاعل الآباء مع النتائج؟', r: 'Die Ergebnisse haben viele Eltern in Aufregung versetzt.', ra: 'النتائج أثارت قلق كثير من الآباء.' },
    { k: 'nvv', q: 'Glaubst du alles, was in der Studie steht?', qa: 'هل تصدّق كل ما ورد في الدراسة؟', r: 'Nein, ich stelle einige Ergebnisse in Frage.', ra: 'لا، أشكّك في بعض النتائج.' },
    { k: 'nvv', q: 'Welche Ursachen kommen für die Sucht in Betracht?', qa: 'أيّ أسباب واردة للإدمان؟', r: 'Vor allem Stress und Einsamkeit. Jugendliche stehen heute enorm unter Druck.', ra: 'قبل كل شيء التوتّر والوحدة. الشباب اليوم تحت ضغط هائل.' },
    { k: 'klischee', q: 'Männer reden einfach nicht gern über Gefühle.', qa: 'الرجال ببساطة لا يحبّون الكلام عن المشاعر.', r: 'Das kann man doch nicht pauschalisieren. Man sollte nicht alle Männer über einen Kamm scheren.', ra: 'لا يمكن تعميم ذلك. لا ينبغي وضع كل الرجال في سلّة واحدة.' },
    { k: 'klischee', q: 'Frauen sind beim Autofahren unsicherer.', qa: 'النساء أقلّ ثقة في قيادة السيارات.', r: 'Ist das nicht zu verallgemeinert dargestellt? Das ist doch nur ein Klischee.', ra: 'أليس هذا معروضًا بشكل معمَّم أكثر من اللازم؟ هذه مجرّد صورة نمطية.' },
    { k: 'klischee', q: 'Was ist jungen Frauen heute besonders wichtig?', qa: 'ما المهمّ بشكل خاصّ للشابّات اليوم؟', r: 'Die meisten wollen finanziell auf eigenen Beinen stehen.', ra: 'معظمهنّ يردن الاعتماد على أنفسهنّ ماليًّا.' },
    { k: 'kritik', q: 'Warum bist du denn schon wieder sauer?', qa: 'لماذا أنت غاضب مرّة أخرى؟', r: 'Ständig muss ich auf dich warten. Es ist mir ein Rätsel, warum du nie pünktlich bist.', ra: 'باستمرار يجب أن أنتظرك. لغز بالنسبة لي لماذا لا تأتي في الموعد أبدًا.' },
    { k: 'kritik', q: 'Du lässt die Zahnpastatube immer offen liegen!', qa: 'أنت تترك أنبوب معجون الأسنان مفتوحًا دائمًا!', r: 'Tut mir leid, das ist mir gar nicht aufgefallen.', ra: 'آسف، لم ألاحظ ذلك أبدًا.' },
    { k: 'kritik', q: 'Du telefonierst so laut, ich kann mich nicht konzentrieren.', qa: 'أنت تتكلّم في الهاتف بصوت عالٍ جدًّا، لا أستطيع التركيز.', r: 'Ich verstehe, was du meinst, aber manche Kunden hören sehr schlecht.', ra: 'أفهم ما تقصده، لكنّ بعض العملاء سمعهم ضعيف جدًّا.' },
    { k: 'kritik', q: 'Was würde dir helfen?', qa: 'ما الذي سيساعدك؟', r: 'Für mich wäre es leichter, wenn du im Besprechungsraum telefonieren würdest.', ra: 'سيكون الأمر أسهل عليّ لو تكلّمت في الهاتف في غرفة الاجتماعات.' },
    { k: 'text', q: 'Worum geht es in dem Artikel?', qa: 'عمّ يدور المقال؟', r: 'In dem Text geht es um die Wünsche und Lebensentwürfe junger Frauen und Männer.', ra: 'النصّ يدور حول رغبات الشابّات والشباب وتصوّراتهم لحياتهم.' },
    { k: 'text', q: 'Was hat dich an dem Text überrascht?', qa: 'ما الذي فاجأك في النصّ؟', r: 'Ich finde besonders bemerkenswert, dass immer weniger Männer Alleinernährer sein wollen.', ra: 'أجد من اللافت للنظر بشكل خاصّ أنّ عددًا متناقصًا من الرجال يريدون أن يكونوا المعيل الوحيد.' },
    { k: 'text', q: 'Kannst du den Text kurz zusammenfassen?', qa: 'هل يمكنك أن تلخّص النصّ باختصار؟', r: 'Zusammenfassend kann man sagen, dass Frauen und Männer sich mehr Gleichberechtigung wünschen.', ra: 'خلاصة القول يمكن أن نقول إنّ النساء والرجال يتمنّون مزيدًا من المساواة.' }
  ],
  dialogThemen: {
    gewalt: ['über Sport gegen Gewalt sprechen, Relativsätze mit wer', 'الحديث عن الرياضة ضدّ العنف وجمل الصلة مع wer'],
    armut: ['über Armut und Hilfe sprechen', 'الحديث عن الفقر والمساعدة'],
    nvv: ['Nomen-Verb-Verbindungen verwenden', 'استخدام التراكيب الاسمية الفعلية'],
    klischee: ['Klischees in Frage stellen', 'التشكيك في الصور النمطية'],
    kritik: ['Kritik üben und darauf reagieren', 'توجيه النقد والردّ عليه'],
    text: ['einen Text zusammenfassen', 'تلخيص نصّ']
  },

  gespraeche: [
    {
      titel: 'Über einen Artikel diskutieren (telc B2)', titelAr: 'مناقشة مقال', a: 'Kurspartnerin Sabine', b: 'Sie',
      sit: 'Sie haben beide den Artikel „Was Frauen und Männer wirklich wollen“ gelesen. Sie fassen ihn zusammen, bringen Ihre Erfahrungen ein und diskutieren.', sitAr: 'قرأتما كلاكما مقال «ماذا تريد النساء والرجال حقًّا». تلخّصانه وتضيفان تجاربكما وتتناقشان.',
      zeilen: [
        { p: 'a', de: 'Fang du doch an. Worum geht es in dem Artikel?', ar: 'ابدأ أنت. عمّ يدور المقال؟' },
        { p: 'b', de: 'In dem Text geht es um eine Studie über die Lebensentwürfe junger Frauen und Männer zwischen 21 und 34 Jahren.', ar: 'النصّ يدور حول دراسة عن تصوّرات الشابّات والشباب بين 21 و34 سنة لحياتهم.', d: ['Deine Vorwürfe nerven total.', 'Es ist mir ein Rätsel, warum du anfängst.'] },
        { p: 'a', de: 'Genau. Und was findest du besonders interessant?', ar: 'بالضبط. وما الذي تجده مثيرًا للاهتمام بشكل خاصّ؟' },
        { p: 'b', de: 'Ich finde besonders bemerkenswert, dass 91 Prozent der Frauen finanziell auf eigenen Beinen stehen wollen.', ar: 'أجد من اللافت للنظر بشكل خاصّ أنّ 91 بالمئة من النساء يردن الاعتماد على أنفسهنّ ماليًّا.', d: ['Immer bist du am Meckern.', 'Tut mir leid, das ist mir gar nicht aufgefallen.'] },
        { p: 'a', de: 'Aber die Hausarbeit machen trotzdem meistens die Frauen.', ar: 'لكنّ أعمال البيت تقوم بها مع ذلك النساء في الغالب.' },
        { p: 'b', de: 'Aus meiner Erfahrung kann ich dazu nur sagen, dass das in Ägypten noch stärker so ist. Aber bei jungen Paaren ändert sich das langsam.', ar: 'من تجربتي لا أستطيع أن أقول في ذلك إلّا أنّ الأمر في مصر هكذا بشكل أقوى. لكن عند الأزواج الشباب يتغيّر ذلك ببطء.', d: ['Ständig muss ich Hausarbeit machen. Deine Vorwürfe nerven!', 'Der Apfel fällt nicht weit vom Stamm.'] },
        { p: 'a', de: 'Die Männer wollen keine Alleinernährer mehr sein, steht da.', ar: 'مكتوب هناك أنّ الرجال لا يريدون بعد الآن أن يكونوا المعيل الوحيد.' },
        { p: 'b', de: 'Aus meiner Position kann ich zustimmen, dass das fairer ist. Allerdings muss es dann auch mehr Kitaplätze geben.', ar: 'من موقعي أستطيع أن أوافق على أنّ هذا أعدل. لكن حينها يجب أن تكون هناك أيضًا أماكن أكثر في دور الحضانة.', d: ['Ich verstehe nicht, wieso Männer existieren.', 'Ständig muss ich zustimmen.'] },
        { p: 'a', de: 'Da hast du recht. Wie könnte man das Problem lösen?', ar: 'معك حقّ. كيف يمكن حلّ المشكلة؟' },
        { p: 'b', de: 'Zusammenfassend kann man sagen, dass Beruf und Familie nur vereinbar sind, wenn Väter und Arbeitgeber mithelfen.', ar: 'خلاصة القول يمكن أن نقول إنّ العمل والأسرة لا يمكن الجمع بينهما إلّا إذا ساعد الآباء وأصحاب العمل.', d: ['Zusammenfassend: Deine Vorwürfe nerven total.', 'Zusammenfassend ist mir das ein Rätsel.'] }
      ]
    },
    {
      titel: 'Eine schlechte Angewohnheit', titelAr: 'عادة سيّئة', a: 'Ihre Freundin Sonja', b: 'Sie (Till)',
      sit: 'Ihre Freundin Sonja kommt schon wieder eine halbe Stunde zu spät. Sie haben keine Lust mehr, immer zu warten, und sprechen sie darauf an.', sitAr: 'صديقتك زونيا تأتي متأخّرة نصف ساعة مرّة أخرى. لم تعد لديك رغبة في الانتظار دائمًا وتكلّمها في ذلك.',
      zeilen: [
        { p: 'a', de: 'Hallo! Entschuldige, der Bus kam nicht.', ar: 'مرحبًا! آسفة، الحافلة لم تأتِ.' },
        { p: 'b', de: 'Ehrlich gesagt ist es mir ein Rätsel, warum du nie pünktlich bist. Ständig muss ich auf dich warten.', ar: 'بصراحة لغز بالنسبة لي لماذا لا تأتين في الموعد أبدًا. باستمرار يجب أن أنتظرك.', d: ['In dem Text geht es um Busse.', 'Zusammenfassend kann man sagen, dass Busse kommen.'] },
        { p: 'a', de: 'Was ist denn los? Ich bin doch nur ein bisschen zu spät.', ar: 'ما الأمر؟ أنا متأخّرة قليلًا فقط.' },
        { p: 'b', de: 'Eine halbe Stunde ist nicht ein bisschen. Für mich wäre es leichter, wenn du mir wenigstens eine Nachricht schreibst.', ar: 'نصف ساعة ليست قليلًا. سيكون الأمر أسهل عليّ لو كتبتِ لي على الأقلّ رسالة.', d: ['Tut mir leid, das ist mir gar nicht aufgefallen.', 'Ich finde besonders bemerkenswert, dass du da bist.'] },
        { p: 'a', de: 'Du hast ja recht. Ich verstehe, was du meinst.', ar: 'أنت محقّ. أفهم ما تقصده.' },
        { p: 'b', de: 'Danke. Ich weiß, jeder hat seine Macken. Aber versuch doch bitte, diese Angewohnheit abzulegen.', ar: 'شكرًا. أعرف أنّ لكل واحد طباعه الغريبة. لكن حاولي من فضلك أن تتخلّصي من هذه العادة.', d: ['Danke. Der Apfel fällt nicht weit vom Stamm.', 'Danke. Dazu habe ich eine andere Meinung.'] },
        { p: 'a', de: 'Versprochen. Nächstes Mal fahre ich einen Bus früher.', ar: 'أعدك. المرّة القادمة سأركب حافلة أبكر.' },
        { p: 'b', de: 'Super. Dann lass uns jetzt den Film genießen!', ar: 'رائع. إذن لنستمتع الآن بالفيلم!', d: ['Super. Deine Vorwürfe nerven total.', 'Super. Immer bist du am Meckern.'] }
      ]
    },
    {
      titel: 'Ein soziales Projekt vorstellen', titelAr: 'تقديم مشروع اجتماعيّ', a: 'Journalistin Frau Lenz', b: 'Sie (Trainer im Verein)',
      sit: 'Sie arbeiten ehrenamtlich als Trainer im Verein „Sport gegen Gewalt“. Eine Journalistin interviewt Sie über das Projekt.', sitAr: 'تعمل تطوّعًا كمدرّب في جمعية «الرياضة ضدّ العنف». صحفية تُجري معك مقابلة عن المشروع.',
      zeilen: [
        { p: 'a', de: 'Wie ist die Idee zu Ihrem Projekt entstanden?', ar: 'كيف نشأت فكرة مشروعك؟' },
        { p: 'b', de: 'Viele Jugendliche hier haben sich im Einkaufszentrum die Langeweile vertrieben und dabei Mist gebaut. Ich wollte nicht mehr tatenlos zusehen.', ar: 'كثير من الشباب هنا كانوا يطردون الملل في المركز التجاريّ ويرتكبون الحماقات. لم أعد أريد أن أتفرّج مكتوف الأيدي.', d: ['Deine Vorwürfe nerven total.', 'Tut mir leid, das ist mir gar nicht aufgefallen.'] },
        { p: 'a', de: 'Und wie funktioniert das Training?', ar: 'وكيف يعمل التدريب؟' },
        { p: 'b', de: 'Wer zu uns kommt, lernt Disziplin und Selbstbeherrschung. Wer jemanden beleidigt, muss Liegestütze machen.', ar: 'من يأتي إلينا يتعلّم الانضباط وضبط النفس. من يُهين أحدًا يجب أن يقوم بتمارين الضغط.', d: ['Wer zu uns kommt, verbaut sich die Zukunft.', 'Wer zu uns kommt, klaut Handtaschen.'] },
        { p: 'a', de: 'Hat das Projekt schon eine Wirkung gezeigt?', ar: 'هل أظهر المشروع تأثيرًا بالفعل؟' },
        { p: 'b', de: 'Ja, die Zahl der Diebstähle ist stark zurückgegangen. Viele Jugendliche suchen jetzt einen Ausbildungsplatz.', ar: 'نعم، عدد السرقات انخفض بشدّة. كثير من الشباب يبحثون الآن عن مكان للتدريب المهنيّ.', d: ['Ja, die Jugendlichen ergreifen jetzt die Flucht.', 'Ja, es ist mir ein Rätsel.'] },
        { p: 'a', de: 'Was ist für Sie das Wichtigste bei Ihrer Arbeit?', ar: 'ما الأهمّ بالنسبة لك في عملك؟' },
        { p: 'b', de: 'Vertrauen. Ich habe für meine Jungs immer ein offenes Ohr und stehe ihnen zur Seite, wenn sie Probleme haben.', ar: 'الثقة. أنا دائمًا مستعدّ للاستماع إلى شبابي وأقف إلى جانبهم عندما تكون لديهم مشاكل.', d: ['Vertrauen. Deshalb stelle ich alles in Frage.', 'Vertrauen. Ständig muss ich warten.'] }
      ]
    },
    {
      titel: 'Kleidung spenden', titelAr: 'التبرّع بالملابس', a: 'Mitarbeiterin der Kleiderausgabe', b: 'Sie',
      sit: 'Sie möchten Kleidung und Geschirr an die Kleiderausgabe des Roten Kreuzes spenden und informieren sich dort.', sitAr: 'تريد أن تتبرّع بملابس وأوانٍ لمركز توزيع الملابس التابع للصليب الأحمر وتستعلم هناك.',
      zeilen: [
        { p: 'b', de: 'Guten Tag. Ich habe ein paar Kleidungsstücke, die ich nicht mehr brauche. Kann ich sie hier spenden?', ar: 'مرحبًا. عندي بعض قطع الملابس التي لم أعد أحتاجها. هل يمكنني أن أتبرّع بها هنا؟', d: ['Guten Tag. Deine Vorwürfe nerven total.', 'Guten Tag. Ich stelle Sie in Frage.'] },
        { p: 'a', de: 'Sehr gern! Wir nehmen aber nur gut erhaltene Kleidung.', ar: 'بكل سرور! لكنّنا نأخذ فقط ملابس في حالة جيدة.' },
        { p: 'b', de: 'Natürlich, alles ist gewaschen und einwandfrei. Nehmen Sie auch Geschirr und Decken?', ar: 'بالطبع، كل شيء مغسول وسليم تمامًا. هل تأخذون أيضًا أوانيَ وأغطية؟', d: ['Natürlich. Es ist mir ein Rätsel, warum.', 'Natürlich. Ich bleibe auf der Strecke.'] },
        { p: 'a', de: 'Ja, auch Hausrat. Das geben wir an bedürftige Familien weiter.', ar: 'نعم، وأدوات المنزل أيضًا. نعطيها للعائلات المحتاجة.' },
        { p: 'b', de: 'Bekommen die Leute die Sachen unentgeltlich?', ar: 'هل يحصل الناس على الأشياء مجّانًا؟', d: ['Bekommen die Leute Hausverbot?', 'Kommen die Leute in Mode?'] },
        { p: 'a', de: 'Fast. Sie zahlen eine kleine Gebühr zwischen 50 Cent und 2 Euro.', ar: 'تقريبًا. يدفعون رسمًا بسيطًا بين 50 سنتًا و2 يورو.' },
        { p: 'b', de: 'Toll, dass Sie sich so engagieren. Ich finde, jeder kann etwas zu einer gerechteren Gesellschaft beitragen.', ar: 'رائع أنّكم تنخرطون في هذا العمل. أرى أنّ كل واحد يستطيع أن يُسهم بشيء في مجتمع أكثر عدلًا.', d: ['Toll. Ständig muss ich spenden.', 'Toll. Ist das generell so?'] }
      ]
    },
    {
      titel: 'Diskussion: Onlinesucht', titelAr: 'نقاش: إدمان الإنترنت', a: 'Vater Herr Kaya', b: 'Sie',
      sit: 'Beim Elternabend sprechen Sie mit einem Vater über Computerspiele. Er macht sich große Sorgen um seinen Sohn.', sitAr: 'في اجتماع أولياء الأمور تتحدّث مع أب عن ألعاب الكمبيوتر. إنّه قلق جدًّا على ابنه.',
      zeilen: [
        { p: 'a', de: 'Mein Sohn spielt jeden Tag sechs Stunden. Ich glaube, er ist süchtig.', ar: 'ابني يلعب كل يوم ست ساعات. أظنّ أنّه مدمن.' },
        { p: 'b', de: 'Das kann ich verstehen. Eine Studie der Charité hat ergeben, dass viele Jugendliche die Flucht in virtuelle Welten ergreifen.', ar: 'أستطيع أن أفهم ذلك. دراسة لمستشفى شاريتيه أظهرت أنّ كثيرًا من الشباب يلوذون بالفرار إلى عوالم افتراضية.', d: ['Das kann ich verstehen. Der Apfel fällt nicht weit vom Stamm.', 'Deine Vorwürfe nerven total.'] },
        { p: 'a', de: 'Aber warum machen sie das?', ar: 'لكن لماذا يفعلون ذلك؟' },
        { p: 'b', de: 'Da kommen mehrere Ursachen in Betracht, zum Beispiel Stress in der Schule. Viele Jugendliche stehen enorm unter Druck.', ar: 'هنا تكون عدّة أسباب واردة، مثلًا التوتّر في المدرسة. كثير من الشباب تحت ضغط هائل.', d: ['Da kommen mehrere Turnschuhe in Mode.', 'Da stelle ich eine Untersuchung in Aufregung.'] },
        { p: 'a', de: 'Soll ich ihm das Spielen einfach verbieten?', ar: 'هل أمنعه من اللعب ببساطة؟' },
        { p: 'b', de: 'Ich glaube, ein Verbot allein hat keine große Wirkung. Sprechen Sie mit ihm und machen Sie zusammen feste Regeln.', ar: 'أظنّ أنّ المنع وحده ليس له تأثير كبير. تحدّث معه وضعا معًا قواعد ثابتة.', d: ['Ich glaube, Sie sollten alles über einen Kamm scheren.', 'Ich glaube, Sie sollten Mist bauen.'] },
        { p: 'a', de: 'Und wenn das nicht hilft?', ar: 'وإذا لم يساعد ذلك؟' },
        { p: 'b', de: 'Dann sollten Sie sich nicht scheuen, eine Beratungsstelle zu fragen. Dort hat man für Eltern immer ein offenes Ohr.', ar: 'حينها لا ينبغي أن تتردّد في سؤال مركز استشارات. هناك يستمعون للآباء دائمًا.', d: ['Dann landet er im Müll.', 'Dann ist es mir ein Rätsel.'] }
      ]
    }
  ],

  fragen: [
    { stich: 'Sport gegen Gewalt?', q: 'Was halten Sie vom Projekt „Sport gegen Gewalt“?', qa: 'ما رأيك في مشروع «الرياضة ضدّ العنف»؟', a: 'Ich finde das Projekt sehr sinnvoll. Wer Kampfsport trainiert, lernt Disziplin und Selbstbeherrschung. Außerdem haben die Jugendlichen jemanden, der immer ein offenes Ohr für sie hat.', aa: 'أجد المشروع مفيدًا جدًّا. من يتدرّب على رياضة القتال يتعلّم الانضباط وضبط النفس. بالإضافة إلى ذلك يكون للشباب شخص مستعدّ دائمًا للاستماع إليهم.' },
    { stich: 'Jugendkriminalität?', q: 'Warum bauen manche Jugendliche Mist?', qa: 'لماذا يرتكب بعض الشباب الحماقات؟', a: 'Oft aus Langeweile oder weil sie keine Perspektive haben. In sozial schwachen Stadtteilen fehlt es an Freizeitangeboten. Deshalb sind Vereine und Jugendzentren so wichtig.', aa: 'غالبًا من الملل أو لأنّه ليس لديهم أفق. في الأحياء محدودة الدخل هناك نقص في أنشطة وقت الفراغ. لذلك الجمعيات ومراكز الشباب مهمّة جدًّا.' },
    { stich: 'Armut?', q: 'Wann ist ein Mensch Ihrer Meinung nach arm?', qa: 'متى يكون الإنسان فقيرًا في رأيك؟', a: 'Für mich ist ein Mensch arm, wenn er sich die nötigsten Dinge nicht leisten kann: Essen, eine Wohnung, Medikamente und Bildung für die Kinder. Armut bedeutet aber auch soziale Ausgrenzung.', aa: 'بالنسبة لي يكون الإنسان فقيرًا عندما لا يستطيع تحمّل تكلفة أهمّ الأشياء: الطعام والسكن والأدوية وتعليم الأطفال. لكنّ الفقر يعني أيضًا التهميش الاجتماعيّ.' },
    { stich: 'Hilfe in Ägypten?', q: 'Wie hilft man in Ihrem Land armen Menschen?', qa: 'كيف يُساعَد الفقراء في بلدك؟', a: 'In Ägypten spielen die Familie und die Nachbarn eine große Rolle. Im Ramadan gibt es zum Beispiel überall kostenloses Essen für Bedürftige. Außerdem engagieren sich viele Menschen in Wohltätigkeitsvereinen.', aa: 'في مصر تلعب العائلة والجيران دورًا كبيرًا. في رمضان مثلًا توجد في كل مكان موائد مجّانية للمحتاجين. بالإضافة إلى ذلك ينخرط كثير من الناس في الجمعيات الخيرية.' },
    { stich: 'Bildung und Herkunft?', q: 'Hängen Bildungschancen von der Herkunft ab?', qa: 'هل تتوقّف فرص التعليم على الأصل الاجتماعيّ؟', a: 'Leider ja. Wer reiche Eltern hat, kann sich Nachhilfe und Musikunterricht leisten. Deshalb sollte der Staat Kinder aus armen Familien stärker fördern, damit niemand auf der Strecke bleibt.', aa: 'للأسف نعم. من لديه آباء أغنياء يستطيع تحمّل تكلفة الدروس الخصوصية ودروس الموسيقى. لذلك يجب أن تدعم الدولة أطفال العائلات الفقيرة بشكل أقوى، حتى لا يتخلّف أحد عن الركب.' },
    { stich: 'Spenden?', q: 'Spenden Sie Geld oder Kleidung?', qa: 'هل تتبرّع بالمال أو الملابس؟', a: 'Ja, regelmäßig. Gut erhaltene Kleidung bringe ich zur Kleiderausgabe. Ich finde es besser, Dinge zu spenden, als sie im Müll landen zu lassen.', aa: 'نعم، بانتظام. الملابس التي في حالة جيدة أحملها إلى مركز توزيع الملابس. أجد من الأفضل التبرّع بالأشياء بدلًا من أن ينتهي بها المطاف في القمامة.' },
    { stich: 'Lebensmittel retten?', q: 'Was halten Sie von Organisationen wie den Tafeln?', qa: 'ما رأيك في منظّمات مثل بنوك الطعام؟', a: 'Die Idee ist bestechend einfach: Lebensmittel, die noch einwandfrei sind, landen nicht im Müll, sondern bei Bedürftigen. So hilft man gleichzeitig den Menschen und der Umwelt.', aa: 'الفكرة بسيطة بشكل مدهش: المواد الغذائية التي ما زالت سليمة تمامًا لا ينتهي بها المطاف في القمامة، بل عند المحتاجين. هكذا يساعد المرء الناس والبيئة في الوقت نفسه.' },
    { stich: 'Onlinesucht?', q: 'Woran erkennt man, dass jemand onlinesüchtig ist?', qa: 'كيف يعرف المرء أنّ شخصًا مدمن على الإنترنت؟', a: 'Ein typisches Merkmal ist, dass man die Kontrolle über die Zeit verliert. Wer Freunde, Schule oder Schlaf vernachlässigt, weil er ständig online ist, sollte sich vor einer Sucht in Acht nehmen.', aa: 'علامة نموذجية هي أنّ المرء يفقد السيطرة على الوقت. من يُهمل الأصدقاء أو المدرسة أو النوم لأنّه متّصل بالإنترنت باستمرار، ينبغي أن يحترس من الإدمان.' },
    { stich: 'Internet im Alltag?', q: 'Wofür nutzen Sie das Internet am häufigsten?', qa: 'لماذا تستخدم الإنترنت أكثر شيء؟', a: 'Vor allem, um mit meiner Familie in Ägypten Kontakt zu halten und um Deutsch zu lernen. Soziale Netzwerke nutze ich bewusst weniger, weil sie viel Zeit kosten.', aa: 'قبل كل شيء للبقاء على تواصل مع عائلتي في مصر ولتعلّم الألمانية. أستخدم الشبكات الاجتماعية أقلّ عن قصد، لأنّها تستهلك وقتًا كثيرًا.' },
    { stich: 'Klischees?', q: 'Welche Klischees über Männer und Frauen kennen Sie?', qa: 'أيّ صور نمطية عن الرجال والنساء تعرفها؟', a: 'Zum Beispiel, dass Frauen nicht einparken können oder dass Männer nicht über Gefühle reden. Ich finde aber, dass man nicht alle über einen Kamm scheren sollte, denn jeder Mensch ist anders.', aa: 'مثلًا أنّ النساء لا يستطعن ركن السيارة أو أنّ الرجال لا يتكلّمون عن مشاعرهم. لكنّي أرى أنّه لا ينبغي وضع الجميع في سلّة واحدة، لأنّ كل إنسان مختلف.' },
    { stich: 'Rollen in Ägypten?', q: 'Wie hat sich die Rolle der Frau in Ihrem Land verändert?', qa: 'كيف تغيّر دور المرأة في بلدك؟', a: 'Früher waren die Männer meistens Alleinernährer. Heute studieren in Ägypten mehr Frauen als Männer, und viele möchten finanziell auf eigenen Beinen stehen. Die Hausarbeit machen aber oft noch die Frauen.', aa: 'في الماضي كان الرجال غالبًا المعيل الوحيد. اليوم تدرس في مصر نساء أكثر من الرجال، وكثيرات يردن الاعتماد على أنفسهنّ ماليًّا. لكنّ أعمال البيت ما زالت غالبًا تقوم بها النساء.' },
    { stich: 'Kritik im Alltag?', q: 'Wie sagen Sie einem Freund, dass Sie etwas stört?', qa: 'كيف تقول لصديق إنّ شيئًا يزعجك؟', a: 'Ich versuche, ruhig zu bleiben und keine Vorwürfe zu machen. Statt „Du kommst immer zu spät“ sage ich lieber: „Für mich wäre es leichter, wenn du mir kurz schreibst.“', aa: 'أحاول أن أبقى هادئًا وألّا أوجّه اللوم. بدلًا من «أنت تتأخّر دائمًا» أفضّل أن أقول: «سيكون الأمر أسهل عليّ لو كتبت لي باختصار».' },
    { stich: 'Ehrenamt?', q: 'Würden Sie sich ehrenamtlich engagieren?', qa: 'هل كنت ستنخرط في عمل تطوّعيّ؟', a: 'Ja, ich könnte mir vorstellen, Kindern aus Migrantenfamilien bei den Hausaufgaben zu helfen. Jeder kann etwas zu einem besseren Zusammenleben beitragen, auch mit wenig Zeit.', aa: 'نعم، يمكنني أن أتخيّل أن أساعد أطفال العائلات المهاجرة في الواجبات. كل واحد يستطيع أن يُسهم بشيء في تعايش أفضل، حتى بوقت قليل.' },
    { stich: 'Zusammenleben?', q: 'Was ist für ein gutes Zusammenleben in einer Gesellschaft am wichtigsten?', qa: 'ما الأهمّ لتعايش جيد في المجتمع؟', a: 'Ich bin der Ansicht, dass Vertrauen und Respekt am wichtigsten sind. Wer rücksichtsvoll ist und anderen zuhört, trägt viel zum Frieden bei.', aa: 'أنا من رأيي أنّ الثقة والاحترام هما الأهمّ. من يراعي الآخرين ويستمع إليهم يُسهم كثيرًا في السلام.' },
    { stich: 'Menschen mit Behinderung?', q: 'Was können wir für Menschen mit Behinderung tun?', qa: 'ماذا يمكننا أن نفعل لذوي الإعاقة؟', a: 'Wir sollten ihnen helfen, Hindernisse im Alltag zu überwinden, zum Beispiel mit barrierefreien Gebäuden. Vor allem sollten wir sie nicht bemitleiden, sondern ihnen etwas zutrauen.', aa: 'يجب أن نساعدهم على التغلّب على العقبات في الحياة اليومية، مثلًا بمبانٍ خالية من العوائق. وقبل كل شيء لا ينبغي أن نشفق عليهم، بل أن نثق بقدراتهم.' }
  ],

  sit: [
    { a: 'Es ist mir ein Rätsel, warum …', d: ['Tut mir leid, das ist mir gar nicht aufgefallen.', 'In dem Text geht es um …', 'Ich verstehe, was du meinst, aber …'], s: 'Sie verstehen überhaupt nicht, warum Ihr Mitbewohner nie sein Geschirr spült. Sie sind verärgert.', sa: 'لا تفهم على الإطلاق لماذا لا يغسل زميلك في السكن أطباقه أبدًا. أنت منزعج.' },
    { a: 'Für mich wäre es leichter, wenn …', d: ['Deine Vorwürfe nerven total.', 'Zusammenfassend kann man sagen, dass …', 'Immer bist du am Meckern, dabei …'], s: 'Sie möchten Ihrem Kollegen höflich sagen, was er ändern könnte, damit Sie besser arbeiten können.', sa: 'تريد أن تقول لزميلك بأدب ما يمكن أن يغيّره لكي تعمل بشكل أفضل.' },
    { a: 'Tut mir leid, das ist mir gar nicht aufgefallen.', d: ['Ständig muss ich …', 'Deine Vorwürfe nerven total.', 'Da möchte ich widersprechen, denn …'], s: 'Ihre Partnerin sagt, dass Sie die Zahnpastatube immer offen lassen. Sie haben das wirklich nicht bemerkt und entschuldigen sich.', sa: 'شريكتك تقول إنّك تترك أنبوب معجون الأسنان مفتوحًا دائمًا. لم تلاحظ ذلك فعلًا وتعتذر.' },
    { a: 'Deine Vorwürfe nerven total.', d: ['Tut mir leid, das ist mir gar nicht aufgefallen.', 'Ich verstehe, was du meinst, aber …', 'In dem Text geht es um …'], s: 'Ihr Mitbewohner kritisiert Sie schon den ganzen Tag. Sie reagieren genervt und abwehrend.', sa: 'زميلك في السكن ينتقدك طوال اليوم. تردّ بانزعاج ودفاعية.' },
    { a: 'In dem Text geht es um …', d: ['Ich finde besonders bemerkenswert, dass …', 'Da möchte ich widersprechen, denn …', 'Es ist mir ein Rätsel, warum …'], s: 'In der Prüfung sollen Sie zuerst sagen, welches Thema der Artikel hat.', sa: 'في الامتحان يجب أن تقول أوّلًا ما موضوع المقال.' },
    { a: 'Ich finde besonders bemerkenswert, dass …', d: ['In dem Text geht es um …', 'Dazu habe ich eine andere Meinung: …', 'Tut mir leid, das ist mir gar nicht aufgefallen.'], s: 'Sie möchten eine Information aus dem Text nennen, die Sie überrascht hat und die Sie interessant finden.', sa: 'تريد أن تذكر معلومة من النصّ فاجأتك وتجدها مثيرة للاهتمام.' },
    { a: 'Aus meiner Erfahrung kann ich dazu nur sagen, dass …', d: ['Der Abschnitt … handelt von …', 'Zusammenfassend kann man sagen, dass …', 'Ständig muss ich …'], s: 'In der Diskussion möchten Sie das Thema mit Ihrem eigenen Leben verbinden.', sa: 'في النقاش تريد أن تربط الموضوع بحياتك الشخصية.' },
    { a: 'Da möchte ich widersprechen, denn …', d: ['Aus meiner Position kann ich zustimmen, dass …', 'In dem Text geht es um …', 'Für mich wäre es leichter, wenn …'], s: 'Ihre Partnerin äußert eine Meinung, die Sie für falsch halten. Sie sagen das und begründen es.', sa: 'شريكتك في الحديث تبدي رأيًا تراه خاطئًا. تقول ذلك وتعلّله.' },
    { a: 'Zusammenfassend kann man sagen, dass …', d: ['In dem Text geht es um …', 'Ich finde besonders bemerkenswert, dass …', 'Du könntest wenigstens mal …'], s: 'Am Ende der Diskussion möchten Sie die wichtigsten Punkte in einem Satz zusammenfassen.', sa: 'في نهاية النقاش تريد أن تلخّص أهمّ النقاط في جملة واحدة.' },
    { a: 'Das kann man doch nicht pauschalisieren.', d: ['Aus meiner Position kann ich zustimmen, dass …', 'Tut mir leid, das ist mir gar nicht aufgefallen.', 'Für mich wäre es leichter, wenn …'], s: 'Jemand sagt: „Alle Männer sind faul im Haushalt.“ Sie finden, dass diese Aussage zu allgemein ist.', sa: 'أحدهم يقول: «كل الرجال كسالى في أعمال البيت». ترى أنّ هذا القول معمَّم أكثر من اللازم.' },
    { a: 'Ich verstehe, was du meinst, aber …', d: ['Deine Vorwürfe nerven total.', 'Es ist mir ein Rätsel, warum …', 'In dem Text geht es um …'], s: 'Ihr Freund kritisiert Sie. Sie verstehen seinen Punkt, möchten aber Ihre Sicht erklären.', sa: 'صديقك ينتقدك. تفهم وجهة نظره، لكنّك تريد أن تشرح وجهة نظرك.' }
  ],

  texte: [
    {
      titel: 'Sport gegen Gewalt', titelAr: 'الرياضة ضدّ العنف',
      text: 'Früher haben die Jugendlichen im Einkaufszentrum oft (1:geklaut).\nDer Sicherheitsleiter wollte nicht mehr (2:tatenlos) zusehen.\nIm Training lernen sie Disziplin und (3:Selbstbeherrschung).\nWer andere (4:beleidigt), muss Liegestütze machen.\nSeitdem ist die Zahl der (5:Diebstähle) stark zurückgegangen.',
      bank: ['beleidigt', 'bedürftig', 'Diebstähle', 'geklaut', 'Klischee', 'Selbstbeherrschung', 'tatenlos']
    },
    {
      titel: 'Nomen-Verb-Verbindungen', titelAr: 'التراكيب الاسمية الفعلية',
      text: 'Die Charité hat eine (1:Untersuchung) zum Thema Onlinesucht angestellt.\nDie Ergebnisse haben viele Eltern in (2:Aufregung) versetzt.\nViele Jugendliche ergreifen die (3:Flucht) in virtuelle Welten.\nAls Ursache kommen mehrere Faktoren in (4:Betracht).\nEinige Experten stellen die Ergebnisse aber in (5:Frage).',
      bank: ['Aufregung', 'Betracht', 'Flucht', 'Frage', 'Spende', 'Untersuchung', 'Zuneigung']
    }
  ]
};
