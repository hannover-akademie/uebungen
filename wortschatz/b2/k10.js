/* Wortschatztrainer – Aspekte neu B2, Kapitel 10 „Ein Blick in die Zukunft“
   Quellen: Kursbuch S. 152–167 (Auftakt, Module 1–4, Porträt Fraunhofer-Gesellschaft, Grammatik-Rückschau, Film „Vogelflug“)
   + Arbeitsbuch S. 144–145 (Wortschatz).
   B2-Schwerpunkt: Roboter und Technik, Partizipien als Adjektive (selbstfahrende Autos), Gesundheitsmarkt („Dr. Ich“),
   Berufe der Zukunft, Konnektor während, Präpositionen mit Genitiv, Redewendungen mit „Zukunft“
   (sich die Zukunft verbauen, auf eine rosige Zukunft hoffen, einen Blick in die Zukunft werfen),
   Redemittel: Argumente austauschen, Zusammenfassung, Beschwerdebrief. */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['b2-10'] = {
  kurs: 'b2', k: 10, titel: 'Ein Blick in die Zukunft', quelle: 'Kursbuch S. 152–167 · Arbeitsbuch S. 144–145 (Wortschatz)',
  gruppen: [
    { de: 'Roboterwelt', ar: 'عالم الروبوتات' },
    { de: 'Redemittel: Argumente austauschen', ar: 'تعبيرات: تبادل الحجج' },
    { de: 'Gesundheit digital: „Dr. Ich“', ar: 'الصحّة الرقمية: «الدكتور أنا»' },
    { de: 'Redemittel: einen Text zusammenfassen', ar: 'تعبيرات: تلخيص نصّ' },
    { de: 'Berufe der Zukunft, während und Präpositionen mit Genitiv', ar: 'مهن المستقبل وwährend وحروف الجرّ مع المضاف إليه' },
    { de: 'Über die Zukunft sprechen', ar: 'الحديث عن المستقبل' },
    { de: 'Redemittel: einen Beschwerdebrief schreiben', ar: 'تعبيرات: كتابة رسالة شكوى' },
    { de: 'Zukunftsszenarien und Vogelflug', ar: 'سيناريوهات المستقبل وهجرة الطيور' }
  ],
  w: [
    // 0 Roboterwelt (KB S. 157–158)
    { g: 0, t: 'n', de: 'der Roboter', pl: 'die Roboter', ar: 'الروبوت', s: 'Ein selbstständig denkender {Roboter} hilft im Haushalt.', sa: 'روبوت يفكّر باستقلالية يساعد في أعمال البيت.' },
    { g: 0, t: 'v', de: 'ersetzen', f: 'ersetzte, hat ersetzt', ar: 'يحلّ محلّ (يستبدل)', s: 'Viele Menschen werden in Zukunft durch Roboter {ersetzt}.', sa: 'كثير من الناس سيحلّ محلّهم الروبوتات في المستقبل.', konj: { ich: 'ersetze', du: 'ersetzt', er: 'ersetzt', Sie: 'ersetzen' } },
    { g: 0, t: 'v', de: 'ausführen', f: 'führt aus, führte aus, hat ausgeführt', ar: 'ينفّذ (يؤدّي)', s: 'Roboter können viele Tätigkeiten genauer {ausführen} als Menschen.', sa: 'الروبوتات تستطيع أن تؤدّي كثيرًا من المهامّ بدقّة أكبر من البشر.', konj: { ich: 'führe aus', du: 'führst aus', er: 'führt aus', Sie: 'führen aus' } },
    { g: 0, t: 'v', de: 'wegfallen', f: 'fällt weg, fiel weg, ist weggefallen', ar: 'يختفي (يُلغى)', s: 'Prognosen zufolge wird jeder zweite Job {wegfallen}.', sa: 'وفقًا للتوقّعات ستختفي وظيفة من كل وظيفتين.', konj: { ich: 'falle weg', du: 'fällst weg', er: 'fällt weg', Sie: 'fallen weg' } },
    { g: 0, t: 'w', de: 'Prognosen zufolge', f: 'zufolge + Dativ, steht nach dem Nomen', ar: 'وفقًا للتوقّعات', s: 'Prognosen {zufolge} werden viele Berufe verschwinden.', sa: 'وفقًا للتوقّعات ستختفي مهن كثيرة.' },
    { g: 0, t: 'n', de: 'die Empathie', f: 'nur Singular · = Einfühlungsvermögen', ar: 'التعاطف (القدرة على الإحساس بالآخرين)', s: 'Berufe, bei denen {Empathie} wichtig ist, sind schwer zu ersetzen.', sa: 'المهن التي يكون فيها التعاطف مهمًّا يصعب استبدالها.' },
    { g: 0, t: 'n', de: 'das Verhandlungsgeschick', f: 'nur Singular', ar: 'مهارة التفاوض', s: 'Für diesen Job braucht man viel {Verhandlungsgeschick}.', sa: 'لهذه الوظيفة يحتاج المرء إلى مهارة تفاوض كبيرة.' },
    { g: 0, t: 'n', de: 'die Überzeugungskraft', f: 'nur Singular', ar: 'قوّة الإقناع', s: 'Ein guter Verkäufer hat große {Überzeugungskraft}.', sa: 'البائع الجيد يملك قوّة إقناع كبيرة.' },
    { g: 0, t: 'v', de: 'vertreten', f: 'vertritt, vertrat, hat vertreten', ar: 'ينوب عن (يمثّل)', s: 'Die kranken Kinder werden im Unterricht durch einen Roboter {vertreten}.', sa: 'الأطفال المرضى ينوب عنهم روبوت في الحصّة.', konj: { ich: 'vertrete', du: 'vertrittst', er: 'vertritt', Sie: 'vertreten' } },
    { g: 0, t: 'v', de: 'steuern', f: 'steuerte, hat gesteuert', ar: 'يتحكّم في (يوجّه)', s: 'Mit dem Tablet kann der Roboter auch {gesteuert} werden.', sa: 'بالتابلت يمكن أيضًا التحكّم في الروبوت.', konj: { ich: 'steuere', du: 'steuerst', er: 'steuert', Sie: 'steuern' } },
    { g: 0, t: 'v', de: 'interagieren', f: 'interagierte, hat interagiert', ar: 'يتفاعل', s: 'So können die Kinder mit ihren Lehrern und Mitschülern {interagieren}.', sa: 'هكذا يستطيع الأطفال التفاعل مع معلّميهم وزملائهم.', konj: { ich: 'interagiere', du: 'interagierst', er: 'interagiert', Sie: 'interagieren' } },
    { g: 0, t: 'x', de: 'selbstfahrend', f: 'Partizip I: Autos, die selbst fahren', ar: 'ذاتيّ القيادة', s: 'In einigen Jahren sind {selbstfahrende} Autos auf unseren Straßen unterwegs.', sa: 'بعد بضع سنوات ستسير سيّارات ذاتية القيادة في شوارعنا.' },
    { g: 0, t: 'w', de: 'nicht die Kontrolle abgeben wollen', ar: 'لا يريد أن يتخلّى عن السيطرة', s: 'Viele Autofahrer wollen die {Kontrolle} nicht abgeben.', sa: 'كثير من السائقين لا يريدون التخلّي عن السيطرة.' },
    { g: 0, t: 'w', de: 'sich nicht ablenken lassen', ar: 'لا يتشتّت انتباهه', s: 'Roboter lassen sich nicht {ablenken} und werden nicht müde.', sa: 'الروبوتات لا يتشتّت انتباهها ولا تتعب.' },
    { g: 0, t: 'x', de: 'eigenständig', f: '= selbstständig', ar: 'مستقلّ (بشكل مستقلّ)', s: 'Forscher wollen Roboter entwickeln, die {eigenständig} denken.', sa: 'الباحثون يريدون تطوير روبوتات تفكّر باستقلالية.' },
    { g: 0, t: 'w', de: 'von Vorteil sein', ar: 'يكون مفيدًا (ميزة)', s: 'Ein Haushaltsroboter kann besonders für ältere Menschen von {Vorteil} sein.', sa: 'روبوت المنزل يمكن أن يكون مفيدًا خاصّة لكبار السنّ.' },
    { g: 0, t: 'n', de: 'der Notruf', pl: 'die Notrufe', ar: 'نداء الطوارئ', s: 'Ein schnell ausgelöster {Notruf} kann Menschenleben retten.', sa: 'نداء طوارئ يُطلق بسرعة يمكن أن ينقذ أرواحًا.' },
    { g: 0, t: 'w', de: 'einen Notruf auslösen', ar: 'يُطلق نداء استغاثة', s: 'Der Roboter kann einen Notruf {auslösen}, wenn ein Bewohner gefallen ist.', sa: 'الروبوت يستطيع أن يطلق نداء استغاثة إذا سقط أحد السكّان.' },
    { g: 0, t: 'w', de: 'Das leuchtet mir ein.', f: '= Das verstehe ich, das ist logisch. · einleuchtend', ar: 'هذا مقنع بالنسبة لي (منطقيّ)', s: 'Dein Argument ist logisch, das {leuchtet} mir ein.', sa: 'حجّتك منطقية، هذا مقنع بالنسبة لي.' },
    { g: 0, t: 'x', de: 'einleuchtend', ar: 'مقنع (واضح ومنطقيّ)', s: 'Ein {einleuchtendes} Argument für die neue Technologie ist die Sicherheit.', sa: 'حجّة مقنعة لصالح التقنية الجديدة هي الأمان.' },

    // 1 Redemittel: Argumente austauschen (KB S. 157)
    { g: 1, t: 'w', de: 'Das stimmt zwar, aber …', sg: 'einwand', ar: 'هذا صحيح، لكن …' },
    { g: 1, t: 'w', de: 'Das kann man zwar sagen, doch …', sg: 'einwand', ar: 'يمكن قول ذلك، لكن …' },
    { g: 1, t: 'w', de: 'Vielleicht ist das so, aber …', sg: 'einwand', ar: 'ربّما يكون الأمر كذلك، لكن …' },
    { g: 1, t: 'w', de: 'Es gibt noch den Aspekt, dass …', sg: 'zusatz', ar: 'هناك أيضًا جانب أنّ …' },
    { g: 1, t: 'w', de: 'Ein anderes Argument dafür/dagegen ist …', sg: 'zusatz', ar: 'حجّة أخرى مؤيّدة/معارضة هي …' },
    { g: 1, t: 'w', de: 'Man darf aber nicht vergessen, dass …', sg: 'zusatz', ar: 'لكن لا ينبغي أن ننسى أنّ …' },
    { g: 1, t: 'w', de: 'Man muss auch daran denken, dass …', sg: 'zusatz', ar: 'يجب أيضًا التفكير في أنّ …' },
    { g: 1, t: 'w', de: 'Wie meinst du das genau?', sg: 'nachfrag', ar: 'ماذا تقصد بالضبط؟' },
    { g: 1, t: 'w', de: 'Deine Argumente finde ich einleuchtend.', sg: 'zustimm', ar: 'أجد حججك مقنعة.' },
    { g: 1, t: 'w', de: 'Ich stimme dir zu, dass …', sg: 'zustimm', ar: 'أوافقك على أنّ …' },

    // 2 Gesundheit digital: „Dr. Ich“ (KB S. 159–160)
    { g: 2, t: 'w', de: 'den Puls nehmen / messen', ar: 'يقيس النبض', s: 'Die Krankenschwester nimmt den {Puls} des Patienten.', sa: 'الممرّضة تقيس نبض المريض.' },
    { g: 2, t: 'w', de: 'den Blutdruck kontrollieren', ar: 'يراقب ضغط الدم', s: 'Mein Vater muss jeden Tag seinen {Blutdruck} kontrollieren.', sa: 'أبي يجب أن يراقب ضغط دمه كل يوم.' },
    { g: 2, t: 'w', de: 'eine Diagnose stellen', ar: 'يشخّص المرض', s: 'Eines Tages soll das Gerät auch eine {Diagnose} stellen können.', sa: 'يومًا ما يُفترض أن يستطيع الجهاز تشخيص الأمراض أيضًا.' },
    { g: 2, t: 'v', de: 'analysieren', f: 'analysierte, hat analysiert', ar: 'يحلّل', s: 'Das Gerät kann die wichtigsten Körperdaten {analysieren}.', sa: 'الجهاز يستطيع أن يحلّل أهمّ بيانات الجسم.', konj: { ich: 'analysiere', du: 'analysierst', er: 'analysiert', Sie: 'analysieren' } },
    { g: 2, t: 'v', de: 'auswerten', f: 'wertet aus, wertete aus, hat ausgewertet', ar: 'يقيّم (يحلّل النتائج)', s: 'Die Zahnbürste {wertet} die Putzgewohnheiten aus.', sa: 'فرشاة الأسنان تحلّل عادات التنظيف.', konj: { ich: 'werte aus', du: 'wertest aus', er: 'wertet aus', Sie: 'werten aus' } },
    { g: 2, t: 'v', de: 'hinterherhinken', f: 'hinkt hinterher, hinkte hinterher, ist hinterhergehinkt · = zurückbleiben', ar: 'يتأخّر عن الركب', s: 'Wenn es um die Gesundheit geht, {hinkt} die Digitalisierung hinterher.', sa: 'عندما يتعلّق الأمر بالصحّة تتأخّر الرقمنة عن الركب.', konj: { ich: 'hinke hinterher', du: 'hinkst hinterher', er: 'hinkt hinterher', Sie: 'hinken hinterher' } },
    { g: 2, t: 'n', de: 'das Fieberthermometer', pl: 'die Fieberthermometer', ar: 'ميزان الحرارة', s: 'Die meisten Menschen haben nur ein {Fieberthermometer} zu Hause.', sa: 'معظم الناس عندهم ميزان حرارة فقط في البيت.' },
    { g: 2, t: 'n', de: 'das Messgerät', pl: 'die Messgeräte', ar: 'جهاز القياس', s: 'Die Patienten halten ihr {Messgerät} ans Telefon.', sa: 'المرضى يضعون جهاز القياس على الهاتف.' },
    { g: 2, t: 'n', de: 'der Sensor', pl: 'die Sensoren', ar: 'المستشعر (الحسّاس)', s: 'Ein {Sensor} misst, wie viel Sauerstoff man einatmet.', sa: 'مستشعر يقيس كمّية الأكسجين التي يستنشقها المرء.' },
    { g: 2, t: 'n', de: 'die Waage', pl: 'die Waagen', ar: 'الميزان', s: 'Meine neue {Waage} zeigt auch den Fettanteil an.', sa: 'ميزاني الجديد يعرض نسبة الدهون أيضًا.' },
    { g: 2, t: 'n', de: 'die Telemedizin', f: 'nur Singular', ar: 'الطبّ عن بُعد', s: 'Die {Telemedizin} könnte helfen, den Ärztemangel zu lindern.', sa: 'الطبّ عن بعد يمكن أن يساعد في التخفيف من نقص الأطبّاء.' },
    { g: 2, t: 'v', de: 'lindern', f: 'linderte, hat gelindert', ar: 'يخفّف (يسكّن)', s: 'Diese Tabletten {lindern} die Schmerzen.', sa: 'هذه الأقراص تخفّف الآلام.', konj: { ich: 'lindere', du: 'linderst', er: 'lindert', Sie: 'lindern' } },
    { g: 2, t: 'n', de: 'das Verfahren', pl: 'die Verfahren', ar: 'الطريقة (الإجراء)', s: 'Dr. Körtke hat ein neues {Verfahren} entwickelt.', sa: 'الدكتور كورتكه طوّر طريقة جديدة.' },
    { g: 2, t: 'x', de: 'umstritten', ar: 'مثير للجدل', s: 'Das Verfahren ist einfach, aber {umstritten}.', sa: 'الطريقة بسيطة، لكنّها مثيرة للجدل.' },
    { g: 2, t: 'w', de: 'rund um die Uhr erreichbar sein', ar: 'يمكن الوصول إليه على مدار الساعة', s: 'Die Ärzte im Institut sind rund um die {Uhr} erreichbar.', sa: 'الأطبّاء في المعهد متاحون على مدار الساعة.' },
    { g: 2, t: 'w', de: 'für etwas aufkommen', f: 'kommt auf, kam auf, ist aufgekommen · = bezahlen', ar: 'يتحمّل تكاليف شيء', s: 'Die Krankenkassen {kommen} für Tele-Therapien noch nicht auf.', sa: 'شركات التأمين الصحّي لا تتحمّل تكاليف العلاج عن بعد حتى الآن.' },
    { g: 2, t: 'w', de: 'sich gegen etwas sträuben', ar: 'يعترض على شيء (يقاومه)', s: 'Vor allem die Hausärzte {sträuben} sich gegen die Telemedizin.', sa: 'أطبّاء الأسرة خاصّة يعترضون على الطبّ عن بعد.' },
    { g: 2, t: 'w', de: 'auf den Markt kommen', ar: 'يُطرح في السوق', s: 'Die Frage ist nicht, ob diese Erfindungen auf den {Markt} kommen, sondern wann.', sa: 'السؤال ليس هل ستُطرح هذه الاختراعات في السوق، بل متى.' },
    { g: 2, t: 'x', de: 'rasant', f: '= sehr schnell', ar: 'سريع جدًّا', s: 'Der Markt für mobile Gesundheitsgeräte wächst {rasant}.', sa: 'سوق الأجهزة الصحّية المحمولة ينمو بسرعة هائلة.' },
    { g: 2, t: 'w', de: 'sich einen Chip einpflanzen lassen', ar: 'يزرع شريحة في جسمه', s: 'Jeder fünfte Deutsche kann sich vorstellen, sich einen {Chip} einpflanzen zu lassen.', sa: 'واحد من كل خمسة ألمان يستطيع أن يتخيّل أن يزرع شريحة في جسمه.' },
    { g: 2, t: 'w', de: 'Dem Erfindungsreichtum sind kaum Grenzen gesetzt.', ar: 'الإبداع في الاختراع لا حدود له تقريبًا.', s: 'Dem {Erfindungsreichtum} der Forscher sind kaum Grenzen gesetzt.', sa: 'إبداع الباحثين في الاختراع لا حدود له تقريبًا.' },

    // 3 Redemittel: Zusammenfassung (KB S. 160)
    { g: 3, t: 'w', de: 'Der Text handelt von …', sg: 'einleit', ar: 'يتناول النصّ …' },
    { g: 3, t: 'w', de: 'Der Text behandelt die Frage, …', sg: 'einleit', ar: 'يعالج النصّ سؤال …' },
    { g: 3, t: 'w', de: 'Im ersten Abschnitt geht es um …', sg: 'wiederg', ar: 'في الفقرة الأولى يدور الحديث عن …' },
    { g: 3, t: 'w', de: 'Anschließend wird darauf eingegangen, dass …', sg: 'wiederg', ar: 'بعد ذلك يتطرّق النصّ إلى أنّ …' },
    { g: 3, t: 'w', de: 'Der Text nennt folgende Beispiele: …', sg: 'wiederg', ar: 'يذكر النصّ الأمثلة التالية: …' },
    { g: 3, t: 'w', de: 'Zusammenfassend kann man sagen, dass …', sg: 'schluss', ar: 'خلاصة القول يمكن أن نقول إنّ …' },
    { g: 3, t: 'w', de: 'Als Hauptaussage lässt sich festhalten, dass …', sg: 'schluss', ar: 'يمكن تسجيل الفكرة الرئيسية في أنّ …' },

    // 4 Berufe der Zukunft, während, Präpositionen mit Genitiv (KB S. 161–162)
    { g: 4, t: 'n', de: 'der Arbeitsmarkt', pl: 'die Arbeitsmärkte', ar: 'سوق العمل', s: 'Auf dem {Arbeitsmarkt} hat sich in kurzer Zeit viel verändert.', sa: 'في سوق العمل تغيّر الكثير في وقت قصير.' },
    { g: 4, t: 'n', de: 'die Fachkraft', pl: 'die Fachkräfte', ar: 'العامل المتخصّص (الكفاءة)', s: 'Eine gut ausgebildete {Fachkraft} findet schnell eine Stelle.', sa: 'العامل المتخصّص المدرَّب جيدًا يجد وظيفة بسرعة.' },
    { g: 4, t: 'n', de: 'das Ausbildungsangebot', pl: 'die Ausbildungsangebote', ar: 'عرض التدريب المهنيّ', s: 'Für neue Berufe gibt es oft noch kein passendes {Ausbildungsangebot}.', sa: 'للمهن الجديدة لا يوجد غالبًا عرض تدريب مناسب حتى الآن.' },
    { g: 4, t: 'n', de: 'die Nachfrage', pl: 'die Nachfragen', ar: 'الطلب', s: 'Die {Nachfrage} nach IT-Fachleuten wächst ständig.', sa: 'الطلب على متخصّصي تكنولوجيا المعلومات يزداد باستمرار.' },
    { g: 4, t: 'x', de: 'gängig', f: '= üblich, verbreitet', ar: 'شائع (متعارف عليه)', s: 'Ein Studium ist der {gängige} Weg zu vielen Berufen.', sa: 'الدراسة الجامعية هي الطريق الشائع لكثير من المهن.' },
    { g: 4, t: 'x', de: 'zukunftsfähig', f: '≈ zukunftssicher', ar: 'له مستقبل (قادر على الاستمرار)', s: 'Berufe in der IT gelten als besonders {zukunftsfähig}.', sa: 'المهن في مجال تكنولوجيا المعلومات تُعتبر ذات مستقبل خاصّ.' },
    { g: 4, t: 'v', de: 'beschaffen', f: 'beschaffte, hat beschafft · die Beschaffung', ar: 'يوفّر (يحصل على)', s: 'Viele neue Berufe haben damit zu tun, Informationen zu {beschaffen}.', sa: 'كثير من المهن الجديدة تتعلّق بالحصول على المعلومات.', konj: { ich: 'beschaffe', du: 'beschaffst', er: 'beschafft', Sie: 'beschaffen' } },
    { g: 4, t: 'w', de: 'einen festen Berufswunsch haben', ar: 'تكون لديه رغبة مهنية محدّدة', s: 'Manche haben schon als Kind einen festen {Berufswunsch}.', sa: 'بعضهم تكون لديه رغبة مهنية محدّدة منذ الطفولة.' },
    { g: 4, t: 'w', de: 'etwas für alle zugänglich machen', ar: 'يجعل شيئًا متاحًا للجميع', s: 'Wissensmanager machen das Wissen für alle Mitarbeiter {zugänglich}.', sa: 'مديرو المعرفة يجعلون المعرفة متاحة لجميع الموظّفين.' },
    { g: 4, t: 'w', de: 'während (Zeit)', f: '= zur gleichen Zeit wie', ar: 'بينما / أثناء (زمن)', s: '{Während} man studiert, kann man durch Praktika verschiedene Berufe kennenlernen.', sa: 'أثناء الدراسة يمكن للمرء أن يتعرّف على مهن مختلفة عن طريق التدريب العمليّ.' },
    { g: 4, t: 'w', de: 'während (Gegensatz)', f: '= im Gegensatz dazu', ar: 'في حين أنّ (تضادّ)', s: '{Während} einige schon früh einen festen Berufswunsch haben, probieren andere verschiedene Berufe aus.', sa: 'في حين أنّ بعضهم تكون لديه رغبة مهنية محدّدة مبكّرًا، يجرّب آخرون مهنًا مختلفة.' },
    { g: 4, t: 'x', de: 'dank + Genitiv', f: 'Grund (positiv)', ar: 'بفضل', s: '{Dank} einer guten Ausbildung hat er eine interessante Stelle gefunden.', sa: 'بفضل تدريب جيد وجد وظيفة مثيرة للاهتمام.' },
    { g: 4, t: 'x', de: 'trotz + Genitiv', f: 'Gegengrund', ar: 'رغم', s: '{Trotz} des hohen Gehalts sucht er eine neue Stelle.', sa: 'رغم الراتب المرتفع يبحث عن وظيفة جديدة.' },
    { g: 4, t: 'x', de: 'infolge + Genitiv', f: 'Folge', ar: 'نتيجةً لـ', s: '{Infolge} großer Belastung werden viele Mitarbeiter krank.', sa: 'نتيجةً للضغط الكبير يمرض كثير من الموظّفين.' },
    { g: 4, t: 'x', de: 'aufgrund + Genitiv', f: 'Grund', ar: 'بسبب (بناءً على)', s: '{Aufgrund} des großen Interesses werden neue Studiengänge entwickelt.', sa: 'بسبب الاهتمام الكبير يتمّ تطوير تخصّصات دراسية جديدة.' },
    { g: 4, t: 'x', de: 'innerhalb + Genitiv', f: 'Zeit / Ort', ar: 'خلال / داخل', s: '{Innerhalb} kürzester Zeit hat sich der Arbeitsmarkt stark verändert.', sa: 'خلال وقت قصير جدًّا تغيّر سوق العمل بشدّة.' },
    { g: 4, t: 'x', de: 'außerhalb + Genitiv', f: 'Ort / Zeit', ar: 'خارج', s: '{Außerhalb} der Hochschulen werden neue Ausbildungsangebote entwickelt.', sa: 'خارج الجامعات يتمّ تطوير عروض تدريب جديدة.' },
    { g: 4, t: 'x', de: 'angesichts + Genitiv', f: 'Grund', ar: 'نظرًا لـ (في ضوء)', s: '{Angesichts} der vielen Bewerbungen braucht die Firma mehr Zeit.', sa: 'نظرًا لكثرة طلبات التوظيف تحتاج الشركة إلى وقت أطول.' },

    // 5 Über die Zukunft sprechen (KB S. 163–164)
    { g: 5, t: 'w', de: 'gute Aussichten für die Zukunft haben', ar: 'تكون له فرص جيدة في المستقبل', s: 'Wer eine gute Ausbildung hat, hat gute {Aussichten} für die Zukunft.', sa: 'من لديه تدريب جيد تكون له فرص جيدة في المستقبل.' },
    { g: 5, t: 'w', de: 'sich die Zukunft verbauen', f: '= sich selbst die Chancen nehmen', ar: 'يسدّ أبواب المستقبل على نفسه', s: 'Er {verbaut} sich die Zukunft, wenn er die Schule abbricht.', sa: 'إنّه يسدّ أبواب المستقبل على نفسه إذا ترك المدرسة.' },
    { g: 5, t: 'w', de: 'einen Blick in die Zukunft werfen', ar: 'يلقي نظرة على المستقبل', s: 'Man könnte viel Geld verdienen, wenn man einen {Blick} in die Zukunft werfen könnte.', sa: 'كان يمكن للمرء أن يكسب مالًا كثيرًا لو استطاع أن يلقي نظرة على المستقبل.' },
    { g: 5, t: 'w', de: 'in naher oder ferner Zukunft', ar: 'في المستقبل القريب أو البعيد', s: 'Manche Entscheidungen hängen davon ab, ob sie in naher oder {ferner} Zukunft liegen.', sa: 'بعض القرارات تتوقّف على ما إذا كانت في المستقبل القريب أو البعيد.' },
    { g: 5, t: 'w', de: 'auf eine rosige Zukunft hoffen', f: 'rosig = sehr gut, schön', ar: 'يأمل في مستقبل مشرق', s: 'Wir sind frisch verheiratet und hoffen auf eine {rosige} Zukunft.', sa: 'نحن متزوّجان حديثًا ونأمل في مستقبل مشرق.' },
    { g: 5, t: 'w', de: 'keine Zukunft haben', ar: 'لا مستقبل له', s: 'Projekte, die schlecht geplant werden, haben keine {Zukunft}.', sa: 'المشاريع التي يُخطَّط لها بشكل سيّئ لا مستقبل لها.' },
    { g: 5, t: 'v', de: 'vorhersagen', f: 'sagt vorher, sagte vorher, hat vorhergesagt · die Vorhersage', ar: 'يتنبّأ بـ', s: 'Niemand kann die Zukunft genau {vorhersagen}.', sa: 'لا أحد يستطيع أن يتنبّأ بالمستقبل بدقّة.', konj: { ich: 'sage vorher', du: 'sagst vorher', er: 'sagt vorher', Sie: 'sagen vorher' } },
    { g: 5, t: 'w', de: 'Dinge auf sich zukommen lassen', f: '= nicht alles planen', ar: 'يترك الأمور تأتي كما هي (لا يخطّط لكل شيء)', s: 'Ich plane nicht gern, sondern lasse die Dinge auf mich {zukommen}.', sa: 'لا أحبّ التخطيط، بل أترك الأمور تأتي كما هي.' },
    { g: 5, t: 'w', de: 'Nachteile mit sich bringen', ar: 'يجلب معه عيوبًا', s: 'Befristete Verträge werden viele {Nachteile} mit sich bringen.', sa: 'العقود المؤقّتة ستجلب معها عيوبًا كثيرة.' },
    { g: 5, t: 'w', de: 'Informationen beziehen', f: 'bezieht, bezog, hat bezogen', ar: 'يستقي المعلومات (يحصل عليها)', s: 'Wir {beziehen} unsere Informationen fast nur noch online.', sa: 'نستقي معلوماتنا تقريبًا عبر الإنترنت فقط.' },
    { g: 5, t: 'w', de: 'sich gut verkaufen können', f: '= sich und seine Fähigkeiten gut präsentieren', ar: 'يجيد تسويق نفسه', s: 'In Zukunft muss man sich gut {verkaufen} können, um einen neuen Vertrag zu bekommen.', sa: 'في المستقبل يجب أن يجيد المرء تسويق نفسه لكي يحصل على عقد جديد.' },
    { g: 5, t: 'n', de: 'die Anonymität', f: 'nur Singular · anonym', ar: 'المجهولية (عدم معرفة الناس ببعضهم)', s: 'In der Großstadt leiden viele Menschen unter der {Anonymität}.', sa: 'في المدينة الكبيرة يعاني كثير من الناس من المجهولية.' },
    { g: 5, t: 'v', de: 'entfliehen', f: 'entflieht, entfloh, ist entflohen · + Dativ', ar: 'يهرب من', s: 'Viele suchen alternative Wohnformen, um der Anonymität der Großstädte zu {entfliehen}.', sa: 'كثيرون يبحثون عن أشكال سكن بديلة للهروب من مجهولية المدن الكبيرة.', konj: { ich: 'entfliehe', du: 'entfliehst', er: 'entflieht', Sie: 'entfliehen' } },

    // 6 Redemittel: Beschwerdebrief (KB S. 165)
    { g: 6, t: 'w', de: 'In Ihrer Anzeige schreiben Sie, …', sg: 'erwart', ar: 'تكتبون في إعلانكم …' },
    { g: 6, t: 'w', de: 'Durch Ihre Anzeige wird der Eindruck geweckt, dass …', sg: 'erwart', ar: 'يعطي إعلانكم الانطباع بأنّ …' },
    { g: 6, t: 'w', de: 'Leider musste ich feststellen, dass …', sg: 'problem', ar: 'للأسف اضطررت أن ألاحظ أنّ …' },
    { g: 6, t: 'w', de: 'Ich war sehr enttäuscht, als …', sg: 'problem', ar: 'خاب أملي كثيرًا عندما …' },
    { g: 6, t: 'w', de: 'Ich finde es völlig unangebracht, dass …', sg: 'problem', ar: 'أجد أنّه من غير اللائق تمامًا أنّ …' },
    { g: 6, t: 'w', de: 'Ich erwarte, dass …', sg: 'forder', ar: 'أتوقّع (أطالب) أنّ …' },
    { g: 6, t: 'w', de: 'Ich muss Sie daher bitten, …', sg: 'forder', ar: 'لذلك يجب أن أطلب منكم أن …' },
    { g: 6, t: 'w', de: 'Andernfalls werde ich …', sg: 'forder', ar: 'وإلّا فسوف …' },

    // 7 Zukunftsszenarien (KB S. 166) und Film „Vogelflug“ (KB S. 169–170)
    { g: 7, t: 'w', de: 'außer Kontrolle geraten', f: 'gerät, geriet, ist geraten', ar: 'يخرج عن السيطرة', s: 'Die Situation gerät immer mehr außer {Kontrolle}.', sa: 'الوضع يخرج عن السيطرة أكثر فأكثر.' },
    { g: 7, t: 'w', de: 'eine Katastrophe verhindern', ar: 'يمنع وقوع كارثة', s: 'Um eine {Katastrophe} zu verhindern, beginnen die Wissenschaftler eine Expedition.', sa: 'لمنع وقوع كارثة يبدأ العلماء رحلة استكشافية.' },
    { g: 7, t: 'v', de: 'kentern', f: 'kenterte, ist gekentert', ar: 'ينقلب (القارب أو السفينة)', s: 'Schiffe {kentern}, ohne dass die Ursache erkennbar ist.', sa: 'السفن تنقلب دون أن يكون السبب واضحًا.', konj: { ich: 'kentere', du: 'kenterst', er: 'kentert', Sie: 'kentern' } },
    { g: 7, t: 'v', de: 'auslöschen', f: 'löscht aus, löschte aus, hat ausgelöscht', ar: 'يمحو (يُبيد)', s: 'Die fremde Intelligenz will die Menschen vielleicht ganz {auslöschen}.', sa: 'الذكاء الغريب يريد ربّما أن يُبيد البشر تمامًا.', konj: { ich: 'lösche aus', du: 'löschst aus', er: 'löscht aus', Sie: 'löschen aus' } },
    { g: 7, t: 'v', de: 'befürworten', f: 'befürwortete, hat befürwortet', ar: 'يؤيّد', s: 'Am Anfang {befürwortet} Mia das System.', sa: 'في البداية تؤيّد ميا النظام.', konj: { ich: 'befürworte', du: 'befürwortest', er: 'befürwortet', Sie: 'befürworten' } },
    { g: 7, t: 'w', de: 'jemanden zum Zweifeln bringen', ar: 'يجعل شخصًا يشكّ', s: 'Der Tod ihres Bruders bringt Mia zum {Zweifeln}.', sa: 'وفاة أخيها تجعل ميا تشكّ.' },
    { g: 7, t: 'n', de: 'das Immunsystem', pl: 'die Immunsysteme', ar: 'جهاز المناعة', s: 'Nur Menschen mit passendem {Immunsystem} dürfen heiraten.', sa: 'فقط الأشخاص ذوو جهاز المناعة المناسب يُسمح لهم بالزواج.' },
    { g: 7, t: 'n', de: 'der Zwischenfall', pl: 'die Zwischenfälle', ar: 'الحادث العارض', s: 'Ein seltsamer {Zwischenfall} beunruhigt die Fischer.', sa: 'حادث غريب يقلق الصيّادين.' },
    { g: 7, t: 'n', de: 'das Schicksal', pl: 'die Schicksale', ar: 'القدر (المصير)', s: 'Kann man die Zukunft manipulieren oder ist alles {Schicksal}?', sa: 'هل يمكن التلاعب بالمستقبل أم أنّ كل شيء قدر؟' },
    { g: 7, t: 'n', de: 'der Zugvogel', pl: 'die Zugvögel', ar: 'الطائر المهاجر', s: 'Der Kranich ist ein {Zugvogel}.', sa: 'الكركيّ طائر مهاجر.' },
    { g: 7, t: 'v', de: 'überwintern', f: 'überwinterte, hat überwintert', ar: 'يقضي الشتاء (في مكان دافئ)', s: 'Immer mehr Kraniche {überwintern} in Deutschland.', sa: 'عدد متزايد من طيور الكركيّ يقضي الشتاء في ألمانيا.', konj: { ich: 'überwintere', du: 'überwinterst', er: 'überwintert', Sie: 'überwintern' } },
    { g: 7, t: 'n', de: 'der Indikator', pl: 'die Indikatoren', ar: 'المؤشّر', s: 'Das Verhalten der Vögel ist ein wichtiger {Indikator} für die Klimaveränderung.', sa: 'سلوك الطيور مؤشّر مهمّ على تغيّر المناخ.' },
    { g: 7, t: 'n', de: 'der Klimawandel', f: 'nur Singular', ar: 'تغيّر المناخ', s: 'Jeder Einzelne kann etwas gegen den {Klimawandel} tun.', sa: 'كل فرد يستطيع أن يفعل شيئًا ضدّ تغيّر المناخ.' }
  ],

  dialog: [
    { k: 'robot', q: 'Würdest du einen Haushaltsroboter kaufen?', qa: 'هل كنت ستشتري روبوتًا منزليًّا؟', r: 'Vielleicht später. Für meine Großeltern wäre so ein Roboter auf jeden Fall von Vorteil.', ra: 'ربّما لاحقًا. لجدّي وجدّتي سيكون روبوت كهذا مفيدًا بالتأكيد.' },
    { k: 'robot', q: 'Werden Roboter uns die Arbeit wegnehmen?', qa: 'هل ستأخذ الروبوتات عملنا منّا؟', r: 'Prognosen zufolge wird jeder zweite Job wegfallen. Aber Berufe mit Empathie sind schwer zu ersetzen.', ra: 'وفقًا للتوقّعات ستختفي وظيفة من كل وظيفتين. لكنّ المهن التي تتطلّب التعاطف يصعب استبدالها.' },
    { k: 'robot', q: 'Würdest du in ein selbstfahrendes Auto steigen?', qa: 'هل كنت ستركب سيّارة ذاتية القيادة؟', r: 'Ehrlich gesagt nicht. Ich will die Kontrolle nicht abgeben.', ra: 'بصراحة لا. لا أريد أن أتخلّى عن السيطرة.' },
    { k: 'argument', q: 'Roboter sind sicherer, weil sie nicht müde werden.', qa: 'الروبوتات أكثر أمانًا لأنّها لا تتعب.', r: 'Das stimmt zwar, aber man darf nicht vergessen, dass auch Technik Fehler machen kann.', ra: 'هذا صحيح، لكن لا ينبغي أن ننسى أنّ التقنية أيضًا يمكن أن تخطئ.' },
    { k: 'argument', q: 'Ich finde, Roboter in der Pflege sind unmenschlich.', qa: 'أرى أنّ الروبوتات في التمريض غير إنسانية.', r: 'Wie meinst du das genau? Sie könnten doch die Pfleger bei schweren Arbeiten entlasten.', ra: 'ماذا تقصد بالضبط؟ يمكنها أن تخفّف العبء عن الممرّضين في الأعمال الشاقّة.' },
    { k: 'argument', q: 'Ohne Roboter gibt es bald zu wenig Pflegekräfte.', qa: 'بدون الروبوتات سيكون هناك قريبًا عدد قليل جدًّا من الممرّضين.', r: 'Deine Argumente finde ich einleuchtend.', ra: 'أجد حججك مقنعة.' },
    { k: 'gesund', q: 'Wie oft misst dein Vater seinen Blutdruck?', qa: 'كم مرّة يقيس أبوك ضغط دمه؟', r: 'Jeden Morgen. Er hat ein kleines Messgerät, das die Werte auch speichert.', ra: 'كل صباح. عنده جهاز قياس صغير يحفظ القيم أيضًا.' },
    { k: 'gesund', q: 'Was hältst du von Telemedizin?', qa: 'ما رأيك في الطبّ عن بعد؟', r: 'Sie ist umstritten, aber sie könnte den Ärztemangel auf dem Land lindern.', ra: 'إنّه مثير للجدل، لكنّه يمكن أن يخفّف من نقص الأطبّاء في الريف.' },
    { k: 'gesund', q: 'Würdest du dir einen Chip einpflanzen lassen?', qa: 'هل كنت ستزرع شريحة في جسمك؟', r: 'Auf keinen Fall! Meine Gesundheitsdaten gehören nur mir.', ra: 'إطلاقًا! بياناتي الصحّية ملك لي وحدي.' },
    { k: 'beruf', q: 'Welche Berufe haben in Ägypten Zukunft?', qa: 'أيّ المهن لها مستقبل في مصر؟', r: 'Aufgrund der wachsenden Nachfrage sind IT-Fachkräfte und Ärzte sehr gefragt. Auch der Tourismus ist zukunftsfähig.', ra: 'بسبب الطلب المتزايد هناك طلب كبير على متخصّصي تكنولوجيا المعلومات والأطبّاء. السياحة أيضًا لها مستقبل.' },
    { k: 'beruf', q: 'Hattest du schon als Kind einen festen Berufswunsch?', qa: 'هل كانت لديك رغبة مهنية محدّدة منذ الطفولة؟', r: 'Ja. Während meine Freunde ständig ihre Meinung geändert haben, wollte ich immer Lehrer werden.', ra: 'نعم. في حين أنّ أصدقائي كانوا يغيّرون رأيهم باستمرار، كنت أريد دائمًا أن أصبح معلّمًا.' },
    { k: 'beruf', q: 'Warum hast du so schnell eine Stelle gefunden?', qa: 'لماذا وجدت وظيفة بهذه السرعة؟', r: 'Dank meiner Deutschkenntnisse und eines Praktikums in Hannover.', ra: 'بفضل معرفتي بالألمانية وتدريب عمليّ في هانوفر.' },
    { k: 'zukunft', q: 'Planst du deine Zukunft genau?', qa: 'هل تخطّط لمستقبلك بدقّة؟', r: 'Nur teilweise. Die ferne Zukunft kann man nicht planen, deshalb lasse ich vieles auf mich zukommen.', ra: 'جزئيًّا فقط. المستقبل البعيد لا يمكن التخطيط له، لذلك أترك أشياء كثيرة تأتي كما هي.' },
    { k: 'zukunft', q: 'Mein Bruder will die Schule abbrechen.', qa: 'أخي يريد أن يترك المدرسة.', r: 'Oh nein! Damit verbaut er sich die Zukunft.', ra: 'يا للأسف! بذلك يسدّ أبواب المستقبل على نفسه.' },
    { k: 'zukunft', q: 'Ihr habt gerade geheiratet. Herzlichen Glückwunsch!', qa: 'لقد تزوّجتما للتوّ. تهانينا!', r: 'Danke! Wir hoffen auf eine rosige Zukunft.', ra: 'شكرًا! نأمل في مستقبل مشرق.' },
    { k: 'beschwerde', q: 'Wie war die Messe in Frankfurt?', qa: 'كيف كان المعرض في فرانكفورت؟', r: 'Enttäuschend. Durch die Anzeige wurde der Eindruck geweckt, dass das Hotel direkt an der Messe liegt. Das stimmte aber nicht.', ra: 'مخيّب للآمال. الإعلان أعطى الانطباع بأنّ الفندق بجانب المعرض مباشرة. لكنّ ذلك لم يكن صحيحًا.' },
    { k: 'beschwerde', q: 'Was hast du in deinem Beschwerdebrief geschrieben?', qa: 'ماذا كتبت في رسالة الشكوى؟', r: 'Ich habe geschrieben: „Ich erwarte, dass Sie mir einen Teil des Preises zurückerstatten.“', ra: 'كتبت: «أطالب بأن تعيدوا إليّ جزءًا من السعر.»' },
    { k: 'film', q: 'Worum geht es in dem Roman „Der Schwarm“?', qa: 'عمّ تدور رواية «السِّرب»؟', r: 'Meerestiere greifen plötzlich Menschen an, und die Situation gerät außer Kontrolle.', ra: 'حيوانات البحر تهاجم البشر فجأة، ويخرج الوضع عن السيطرة.' },
    { k: 'film', q: 'Glaubst du, dass alles Schicksal ist?', qa: 'هل تعتقد أنّ كل شيء قدر؟', r: 'Ich glaube, vieles ist Schicksal. Aber wir müssen trotzdem gute Entscheidungen treffen.', ra: 'أعتقد أنّ كثيرًا من الأمور قدر. لكن يجب علينا مع ذلك أن نتّخذ قرارات جيدة.' },
    { k: 'klima', q: 'Warum bleiben immer mehr Kraniche im Winter in Deutschland?', qa: 'لماذا يبقى عدد متزايد من طيور الكركيّ في ألمانيا في الشتاء؟', r: 'Wegen des Klimawandels sind die Winter milder. Deshalb überwintern viele Zugvögel hier.', ra: 'بسبب تغيّر المناخ أصبح الشتاء أكثر اعتدالًا. لذلك تقضي طيور مهاجرة كثيرة الشتاء هنا.' }
  ],
  dialogThemen: {
    robot: ['über Roboter sprechen', 'الحديث عن الروبوتات'],
    argument: ['Argumente austauschen', 'تبادل الحجج'],
    gesund: ['über digitale Medizin sprechen', 'الحديث عن الطبّ الرقميّ'],
    beruf: ['über Berufe der Zukunft sprechen', 'الحديث عن مهن المستقبل'],
    zukunft: ['über die eigene Zukunft sprechen', 'الحديث عن المستقبل الشخصيّ'],
    beschwerde: ['sich beschweren', 'تقديم شكوى'],
    film: ['über Zukunftsszenarien sprechen', 'الحديث عن سيناريوهات المستقبل'],
    klima: ['über Vögel und Klimawandel sprechen', 'الحديث عن الطيور وتغيّر المناخ']
  },

  gespraeche: [
    {
      titel: 'Roboter in der Altenpflege?', titelAr: 'روبوتات في رعاية المسنّين؟', a: 'Ihr Kurskollege Jonas', b: 'Sie',
      sit: 'Im Kurs diskutieren Sie, ob in Zukunft Roboter in der Altenpflege eingesetzt werden sollten. Ihr Kollege ist skeptisch, Sie sehen eher die Vorteile.', sitAr: 'في الدورة تتناقشون حول ما إذا كان ينبغي استخدام الروبوتات في رعاية المسنّين مستقبلًا. زميلك متشكّك، وأنت ترى المزايا أكثر.',
      zeilen: [
        { p: 'a', de: 'Ich finde es schrecklich, dass bald Roboter alte Menschen pflegen sollen.', ar: 'أجد من الفظيع أن تقوم الروبوتات قريبًا برعاية كبار السنّ.' },
        { p: 'b', de: 'Das kann man zwar sagen, doch es gibt schon heute zu wenig Pflegekräfte. Roboter könnten das Personal bei schweren Tätigkeiten entlasten.', ar: 'يمكن قول ذلك، لكن يوجد اليوم بالفعل عدد قليل جدًّا من الممرّضين. الروبوتات يمكن أن تخفّف العبء عن العاملين في المهامّ الشاقّة.', d: ['Andernfalls werde ich mich an einen Anwalt wenden.', 'Der Text nennt folgende Beispiele: Kraniche und Haie.'] },
        { p: 'a', de: 'Aber einem Roboter fehlt doch die Empathie.', ar: 'لكنّ الروبوت ينقصه التعاطف.' },
        { p: 'b', de: 'Das stimmt zwar, aber die Pfleger hätten dann mehr Zeit für Gespräche mit den Bewohnern. Es gibt noch den Aspekt, dass ein Roboter sofort einen Notruf auslösen kann, wenn jemand gefallen ist.', ar: 'هذا صحيح، لكنّ الممرّضين سيكون لديهم حينها وقت أكثر للحديث مع السكّان. هناك أيضًا جانب أنّ الروبوت يستطيع أن يطلق نداء استغاثة فورًا إذا سقط أحد.', d: ['Das stimmt zwar, aber die Schiffe kentern.', 'Zusammenfassend kann man sagen, dass ich mich beschweren möchte.'] },
        { p: 'a', de: 'Und was ist mit den Daten der Bewohner?', ar: 'وماذا عن بيانات السكّان؟' },
        { p: 'b', de: 'Deine Argumente finde ich einleuchtend. Man muss auch daran denken, dass solche Systeme gut geschützt werden müssen.', ar: 'أجد حججك مقنعة. يجب أيضًا التفكير في أنّ مثل هذه الأنظمة يجب أن تُحمى جيدًا.', d: ['Ich muss Sie daher bitten, mir das Geld zurückzuzahlen.', 'Wir hoffen auf eine rosige Zukunft für die Daten.'] },
        { p: 'a', de: 'Also sollen Roboter die Pfleger nicht ersetzen?', ar: 'إذن لا ينبغي أن تحلّ الروبوتات محلّ الممرّضين؟' },
        { p: 'b', de: 'Genau. Roboter sollten die Menschen nicht ersetzen, sondern ihnen schwere Arbeit abnehmen.', ar: 'بالضبط. لا ينبغي أن تحلّ الروبوتات محلّ البشر، بل أن تتولّى عنهم الأعمال الشاقّة.', d: ['Genau. Roboter sollten alle Menschen auslöschen.', 'Genau. Ich war sehr enttäuscht, als ich das Hotel sah.'] }
      ]
    },
    {
      titel: 'Den Artikel „Dr. Ich“ zusammenfassen', titelAr: 'تلخيص مقال «الدكتور أنا»', a: 'Kursleiterin Frau Neumann', b: 'Sie',
      sit: 'Im Kurs sollen Sie den Artikel „Dr. Ich“ über die Zukunft des Gesundheitsmarkts mündlich zusammenfassen. Die Kursleiterin stellt Fragen.', sitAr: 'في الدورة يجب أن تلخّص شفهيًّا مقال «الدكتور أنا» عن مستقبل سوق الصحّة. المحاضرة تطرح أسئلة.',
      zeilen: [
        { p: 'a', de: 'Bitte fassen Sie den Artikel kurz zusammen. Worum geht es?', ar: 'من فضلك لخّص المقال باختصار. عمّ يدور؟' },
        { p: 'b', de: 'Der Text handelt von Apps und Geräten, mit denen wir in Zukunft unsere Gesundheit selbst kontrollieren können.', ar: 'يتناول النصّ تطبيقات وأجهزة نستطيع بها في المستقبل أن نراقب صحّتنا بأنفسنا.', d: ['Leider musste ich feststellen, dass das Hotel schmutzig war.', 'Ich erwarte, dass Sie mir das Geld zurückerstatten.'] },
        { p: 'a', de: 'Und was steht im ersten Abschnitt?', ar: 'وماذا يوجد في الفقرة الأولى؟' },
        { p: 'b', de: 'Im ersten Abschnitt geht es um den Scanadu Scout. Dieses kleine Gerät soll die wichtigsten Körperdaten analysieren und an das Smartphone schicken.', ar: 'في الفقرة الأولى يدور الحديث عن جهاز «سكانادو سكاوت». هذا الجهاز الصغير يُفترض أن يحلّل أهمّ بيانات الجسم ويرسلها إلى الهاتف الذكيّ.', d: ['Im ersten Abschnitt geht es um eine rosige Zukunft für Kraniche.', 'Im ersten Abschnitt bin ich außer Kontrolle geraten.'] },
        { p: 'a', de: 'Welche Beispiele nennt der Text noch?', ar: 'ما الأمثلة الأخرى التي يذكرها النصّ؟' },
        { p: 'b', de: 'Der Text nennt folgende Beispiele: Kontaktlinsen, die den Blutzucker messen, und Zahnbürsten, die die Putzgewohnheiten auswerten.', ar: 'يذكر النصّ الأمثلة التالية: عدسات لاصقة تقيس سكّر الدم، وفرش أسنان تحلّل عادات التنظيف.', d: ['Der Text nennt folgende Beispiele: Hotels, Messehallen und Snacks.', 'Der Text nennt folgende Beispiele: Haie, Quallen und Schiffe.'] },
        { p: 'a', de: 'Und was ist die Hauptaussage?', ar: 'وما الفكرة الرئيسية؟' },
        { p: 'b', de: 'Als Hauptaussage lässt sich festhalten, dass der Patient immer mehr zu seinem eigenen Arzt wird. Zusammenfassend kann man sagen, dass dieser Markt rasant wächst.', ar: 'يمكن تسجيل الفكرة الرئيسية في أنّ المريض يصبح أكثر فأكثر طبيب نفسه. خلاصة القول يمكن أن نقول إنّ هذا السوق ينمو بسرعة هائلة.', d: ['Als Hauptaussage lässt sich festhalten, dass ich mir die Zukunft verbaue.', 'Andernfalls werde ich die Verbraucherzentrale informieren.'] }
      ]
    },
    {
      titel: 'Beschwerde beim Messeveranstalter', titelAr: 'شكوى لدى منظّم المعرض', a: 'Herr Krämer, Veranstalter „Zukunft jetzt“', b: 'Sie',
      sit: 'Sie waren auf der Messe „Zukunft jetzt“ in Frankfurt. Das Hotel lag nicht am Messegelände und zwei Hallen waren geschlossen. Sie rufen beim Veranstalter an und beschweren sich.', sitAr: 'كنت في معرض «المستقبل الآن» في فرانكفورت. الفندق لم يكن بجانب أرض المعرض وكانت قاعتان مغلقتين. تتّصل بالمنظّم وتشتكي.',
      zeilen: [
        { p: 'a', de: '„Zukunft jetzt“, Krämer, guten Tag. Was kann ich für Sie tun?', ar: '«المستقبل الآن»، كريمر، مرحبًا. ماذا يمكنني أن أفعل لك؟' },
        { p: 'b', de: 'Guten Tag, Herr Krämer. Ich rufe wegen Ihres Messeangebots an. In Ihrer Anzeige schreiben Sie, dass das Hotel direkt am Messegelände liegt.', ar: 'مرحبًا يا سيد كريمر. أتّصل بخصوص عرضكم للمعرض. تكتبون في إعلانكم أنّ الفندق يقع مباشرة عند أرض المعرض.', d: ['Guten Tag. Deine Argumente finde ich einleuchtend.', 'Guten Tag. Der Text handelt von einem Hotel.'] },
        { p: 'a', de: 'Ja, das ist richtig.', ar: 'نعم، هذا صحيح.' },
        { p: 'b', de: 'Leider musste ich feststellen, dass das Hotel eine halbe Stunde mit der S-Bahn entfernt war. Außerdem waren zwei Messehallen geschlossen.', ar: 'للأسف اضطررت أن ألاحظ أنّ الفندق كان على بعد نصف ساعة بالقطار. بالإضافة إلى ذلك كانت قاعتان من قاعات المعرض مغلقتين.', d: ['Leider musste ich feststellen, dass ich gute Aussichten für die Zukunft habe.', 'Leider überwintern die Kraniche in Spanien.'] },
        { p: 'a', de: 'Das tut mir leid. Das Hotel am Messegelände war leider ausgebucht.', ar: 'أنا آسف. الفندق عند أرض المعرض كان للأسف محجوزًا بالكامل.' },
        { p: 'b', de: 'Ich finde es völlig unangebracht, dass Sie Ihre Kunden darüber nicht informiert haben. Ich war sehr enttäuscht, als ich das erfahren habe.', ar: 'أجد أنّه من غير اللائق تمامًا أنّكم لم تُبلغوا عملاءكم بذلك. خاب أملي كثيرًا عندما عرفت ذلك.', d: ['Ich finde es völlig unangebracht, dass Kraniche in Deutschland überwintern.', 'Das stimmt zwar, aber ich bin sehr zufrieden.'] },
        { p: 'a', de: 'Was erwarten Sie jetzt von uns?', ar: 'ماذا تتوقّع منّا الآن؟' },
        { p: 'b', de: 'Ich erwarte, dass Sie mir die Hälfte des Preises zurückerstatten. Andernfalls werde ich mich an die Verbraucherzentrale wenden.', ar: 'أطالب بأن تعيدوا إليّ نصف السعر. وإلّا فسوف أتوجّه إلى مركز حماية المستهلك.', d: ['Ich erwarte, dass Sie mir einen Roboter schenken.', 'Zusammenfassend kann man sagen, dass alles toll war.'] }
      ]
    },
    {
      titel: 'Welcher Beruf hat Zukunft?', titelAr: 'أيّ مهنة لها مستقبل؟', a: 'Ihr Cousin Karim aus Kairo', b: 'Sie',
      sit: 'Ihr Cousin Karim macht in Ägypten bald seinen Schulabschluss und weiß nicht, welchen Beruf er lernen soll. Er ruft Sie in Deutschland an und bittet um Rat.', sitAr: 'ابن عمّك كريم سينهي قريبًا دراسته الثانوية في مصر ولا يعرف أيّ مهنة يتعلّم. يتّصل بك في ألمانيا ويطلب نصيحتك.',
      zeilen: [
        { p: 'a', de: 'Ich mache bald meinen Schulabschluss, aber ich habe keinen festen Berufswunsch. Was meinst du?', ar: 'سأنهي دراستي الثانوية قريبًا، لكن ليست لديّ رغبة مهنية محدّدة. ما رأيك؟' },
        { p: 'b', de: 'Das ist ganz normal. Während die einen schon als Kind wissen, was sie werden wollen, brauchen andere länger. Was interessiert dich denn?', ar: 'هذا طبيعيّ تمامًا. في حين أنّ بعضهم يعرف منذ الطفولة ماذا يريد أن يصبح، يحتاج آخرون إلى وقت أطول. ما الذي يهمّك إذن؟', d: ['Das ist ganz normal. Die Schiffe kentern.', 'Das ist ganz normal. Andernfalls werde ich mich beschweren.'] },
        { p: 'a', de: 'Computer und Technik. Aber hat das wirklich Zukunft?', ar: 'الكمبيوتر والتقنية. لكن هل لذلك مستقبل حقًّا؟' },
        { p: 'b', de: 'Auf jeden Fall! Aufgrund der wachsenden Nachfrage werden IT-Fachkräfte überall gesucht, in Ägypten genauso wie in Deutschland.', ar: 'بالتأكيد! بسبب الطلب المتزايد يُبحث عن متخصّصي تكنولوجيا المعلومات في كل مكان، في مصر كما في ألمانيا.', d: ['Auf jeden Fall! Infolge des Klimawandels überwintern die Kraniche.', 'Auf jeden Fall! Durch Ihre Anzeige wird der Eindruck geweckt, dass …'] },
        { p: 'a', de: 'Aber in diesem Bereich verändert sich doch alles so schnell.', ar: 'لكن في هذا المجال يتغيّر كل شيء بسرعة كبيرة.' },
        { p: 'b', de: 'Das stimmt. Innerhalb weniger Jahre sind viele neue Berufe entstanden. Deshalb ist Flexibilität eine wichtige Eigenschaft für Berufsanfänger.', ar: 'هذا صحيح. خلال سنوات قليلة نشأت مهن جديدة كثيرة. لذلك المرونة صفة مهمّة للمبتدئين في العمل.', d: ['Das stimmt. Innerhalb weniger Jahre ist das Hotel ausgebucht.', 'Das stimmt. Ich hoffe auf eine rosige Zukunft im Meer.'] },
        { p: 'a', de: 'Und wenn ich keinen Studienplatz bekomme?', ar: 'وإذا لم أحصل على مقعد في الجامعة؟' },
        { p: 'b', de: 'Dann verbaust du dir nicht gleich die Zukunft. Auch außerhalb der Hochschulen gibt es gute Ausbildungsangebote.', ar: 'حينها لن تسدّ أبواب المستقبل على نفسك فورًا. خارج الجامعات توجد أيضًا عروض تدريب جيدة.', d: ['Dann musst du einen Notruf auslösen.', 'Dann musst du dir einen Chip einpflanzen lassen.'] }
      ]
    },
    {
      titel: 'Kann jeder etwas gegen den Klimawandel tun?', titelAr: 'هل يستطيع كل فرد أن يفعل شيئًا ضدّ تغيّر المناخ؟', a: 'Ihre Bekannte Petra', b: 'Sie',
      sit: 'Sie sind überzeugt, dass jeder Einzelne etwas gegen den Klimawandel tun kann. Ihre Bekannte findet das sinnlos. Sie versuchen, sie zu überzeugen.', sitAr: 'أنت مقتنع بأنّ كل فرد يستطيع أن يفعل شيئًا ضدّ تغيّر المناخ. إحدى معارفك ترى ذلك بلا معنى. تحاول أن تقنعها.',
      zeilen: [
        { p: 'a', de: 'Was ich als Einzelne tue, ist doch nicht effektiv. Verantwortlich sind die großen Unternehmen und der Staat.', ar: 'ما أفعله كفرد ليس فعّالًا. المسؤول هو الشركات الكبرى والدولة.' },
        { p: 'b', de: 'Das kann man zwar sagen, doch wenn sich viele Menschen umweltfreundlicher verhalten, macht das insgesamt viel aus. Je mehr Leute an die Umwelt denken, desto besser.', ar: 'يمكن قول ذلك، لكن إذا تصرّف كثير من الناس بطريقة أكثر مراعاة للبيئة، فإنّ ذلك يُحدث فرقًا كبيرًا في المجمل. كلّما فكّر عدد أكبر من الناس في البيئة كان ذلك أفضل.', d: ['Ich muss Sie daher bitten, Ihre Anzeige zu ändern.', 'Im ersten Abschnitt geht es um Zahnbürsten.'] },
        { p: 'a', de: 'Aber in anderen Teilen der Welt wird gar nichts getan.', ar: 'لكن في أجزاء أخرى من العالم لا يُفعل أيّ شيء.' },
        { p: 'b', de: 'Vielleicht ist das so, aber man darf nicht vergessen, dass wir ein Vorbild sein können. Ein anderes Argument dafür ist, dass man beim Energiesparen auch Geld spart.', ar: 'ربّما يكون الأمر كذلك، لكن لا ينبغي أن ننسى أنّنا نستطيع أن نكون قدوة. حجّة أخرى مؤيّدة هي أنّ المرء يوفّر المال أيضًا عندما يوفّر الطاقة.', d: ['Vielleicht ist das so, aber das Hotel war ausgebucht.', 'Vielleicht ist das so, aber Roboter werden nicht müde.'] },
        { p: 'a', de: 'Und was soll ich konkret machen?', ar: 'وماذا يجب أن أفعل بشكل ملموس؟' },
        { p: 'b', de: 'Du könntest öfter mit dem Fahrrad fahren und seltener fliegen. Außerdem kannst du Produkte aus der Region kaufen.', ar: 'يمكنك أن تركبي الدرّاجة أكثر وأن تسافري بالطائرة أقلّ. بالإضافة إلى ذلك يمكنك شراء منتجات من المنطقة.', d: ['Du könntest dir einen Chip einpflanzen lassen.', 'Du könntest die Zukunft vorhersagen.'] },
        { p: 'a', de: 'Hm, deine Argumente finde ich eigentlich einleuchtend.', ar: 'همم، أجد حججك مقنعة في الحقيقة.' },
        { p: 'b', de: 'Das freut mich! Schon kleine Schritte können helfen, eine Katastrophe zu verhindern.', ar: 'هذا يسعدني! حتى الخطوات الصغيرة يمكن أن تساعد في منع وقوع كارثة.', d: ['Das freut mich! Die Situation gerät außer Kontrolle.', 'Das freut mich! Ich erwarte eine Entschädigung.'] }
      ]
    }
  ],

  fragen: [
    { stich: 'Roboter im Alltag?', q: 'Welche Aufgaben sollte ein Roboter für Sie übernehmen?', qa: 'ما المهامّ التي ينبغي أن يتولّاها روبوت عنك؟', a: 'Ich würde mir einen Roboter wünschen, der putzt, die Wäsche macht und einkauft. Dann hätte ich mehr Zeit für meine Familie. Kochen würde ich aber lieber selbst, weil ich ägyptisches Essen liebe.', aa: 'كنت سأتمنّى روبوتًا ينظّف ويغسل الملابس ويتسوّق. حينها سيكون لديّ وقت أكثر لعائلتي. لكنّي كنت سأفضّل أن أطبخ بنفسي، لأنّي أحبّ الأكل المصريّ.' },
    { stich: 'Vor- und Nachteile?', q: 'Welche Vor- und Nachteile haben Roboter?', qa: 'ما مزايا الروبوتات وعيوبها؟', a: 'Ein großer Vorteil ist, dass Roboter nicht müde werden und sehr genau arbeiten. Man darf aber nicht vergessen, dass dadurch viele Jobs wegfallen. Außerdem fehlt Robotern die Empathie.', aa: 'ميزة كبيرة هي أنّ الروبوتات لا تتعب وتعمل بدقّة كبيرة. لكن لا ينبغي أن ننسى أنّ وظائف كثيرة ستختفي بسبب ذلك. بالإضافة إلى ذلك ينقص الروبوتات التعاطف.' },
    { stich: 'Selbstfahrende Autos?', q: 'Wären selbstfahrende Autos in Kairo möglich?', qa: 'هل ستكون السيّارات ذاتية القيادة ممكنة في القاهرة؟', a: 'Das kann ich mir im Moment kaum vorstellen. Der Verkehr in Kairo ist sehr chaotisch, und viele Fahrer halten sich nicht an die Regeln. Vielleicht ist das in ferner Zukunft anders.', aa: 'لا أكاد أتخيّل ذلك حاليًّا. المرور في القاهرة فوضويّ جدًّا، وكثير من السائقين لا يلتزمون بالقواعد. ربّما يختلف ذلك في المستقبل البعيد.' },
    { stich: 'Gesundheit messen?', q: 'Messen Sie Ihre Gesundheitsdaten mit einer App oder einem Gerät?', qa: 'هل تقيس بياناتك الصحّية بتطبيق أو جهاز؟', a: 'Ja, meine Uhr zählt meine Schritte und misst den Puls. Das motiviert mich, mehr zu laufen. Trotzdem gehe ich regelmäßig zum Arzt, weil eine App keine Diagnose stellen kann.', aa: 'نعم، ساعتي تعدّ خطواتي وتقيس النبض. هذا يحفّزني على المشي أكثر. ومع ذلك أذهب إلى الطبيب بانتظام، لأنّ التطبيق لا يستطيع أن يشخّص المرض.' },
    { stich: 'Telemedizin?', q: 'Könnte Telemedizin in Ägypten helfen?', qa: 'هل يمكن أن يساعد الطبّ عن بعد في مصر؟', a: 'Ich glaube schon. In vielen Dörfern in Oberägypten gibt es zu wenig Ärzte. Mit Telemedizin könnten die Patienten einen Facharzt in Kairo erreichen, ohne lange zu reisen.', aa: 'أعتقد ذلك. في قرى كثيرة في صعيد مصر يوجد عدد قليل جدًّا من الأطبّاء. بالطبّ عن بعد يستطيع المرضى الوصول إلى طبيب متخصّص في القاهرة دون سفر طويل.' },
    { stich: 'Datenschutz?', q: 'Würden Sie Ihre Gesundheitsdaten einer Firma geben?', qa: 'هل كنت ستعطي بياناتك الصحّية لشركة؟', a: 'Ich habe da so meine Zweifel. Gesundheitsdaten sind sehr privat. Ich würde sie nur meinem Arzt geben, aber nicht einer Firma, die damit Geld verdient.', aa: 'لديّ بعض الشكوك في ذلك. البيانات الصحّية خاصّة جدًّا. كنت سأعطيها لطبيبي فقط، وليس لشركة تكسب منها المال.' },
    { stich: 'Neue Berufe?', q: 'Welche Berufe kennen Sie, die es vor 30 Jahren noch nicht gab?', qa: 'ما المهن التي تعرفها ولم تكن موجودة قبل 30 عامًا؟', a: 'Zum Beispiel App-Entwickler, YouTuber oder Social-Media-Manager. Innerhalb kurzer Zeit sind viele solche Berufe entstanden. Für die meisten gibt es noch keine klassische Ausbildung.', aa: 'مثلًا مطوّر التطبيقات أو صانع المحتوى على يوتيوب أو مدير وسائل التواصل الاجتماعي. خلال وقت قصير نشأت مهن كثيرة من هذا النوع. لمعظمها لا يوجد بعد تدريب تقليديّ.' },
    { stich: 'Zukunftssichere Berufe?', q: 'Welche Berufe gelten in Ihrem Land als zukunftssicher?', qa: 'أيّ المهن تُعتبر في بلدك آمنة المستقبل؟', a: 'In Ägypten gelten Berufe in der Medizin, im Ingenieurwesen und in der IT als zukunftssicher. Auch der Tourismus spielt eine wichtige Rolle, weil jedes Jahr Millionen Touristen kommen. Dagegen haben manche Bürojobs wegen der Digitalisierung weniger Zukunft.', aa: 'في مصر تُعتبر المهن في الطبّ والهندسة وتكنولوجيا المعلومات آمنة المستقبل. السياحة أيضًا تلعب دورًا مهمًّا، لأنّ ملايين السيّاح يأتون كل عام. في المقابل بعض الوظائف المكتبية لها مستقبل أقلّ بسبب الرقمنة.' },
    { stich: 'Während …?', q: 'Was machen Sie, während Sie auf den Bus warten?', qa: 'ماذا تفعل أثناء انتظارك للحافلة؟', a: 'Während ich auf den Bus warte, lerne ich mit einer App neue Wörter. Während andere Leute Musik hören, wiederhole ich lieber Vokabeln. So nutze ich die Zeit sinnvoll.', aa: 'أثناء انتظاري للحافلة أتعلّم كلمات جديدة بتطبيق. في حين أنّ آخرين يستمعون إلى الموسيقى، أفضّل أن أراجع المفردات. هكذا أستغلّ الوقت بشكل مفيد.' },
    { stich: 'Zukunft planen?', q: 'Planen Sie alles im Leben oder lassen Sie die Dinge auf sich zukommen?', qa: 'هل تخطّط لكل شيء في الحياة أم تترك الأمور تأتي كما هي؟', a: 'Bei wichtigen Dingen wie Ausbildung und Arbeit habe ich konkrete Ziele. Aber die ferne Zukunft kann man nicht planen, weil man sich selbst auch verändert. Vieles ist am Ende auch Schicksal.', aa: 'في الأمور المهمّة مثل التدريب والعمل لديّ أهداف محدّدة. لكنّ المستقبل البعيد لا يمكن التخطيط له، لأنّ المرء نفسه يتغيّر أيضًا. كثير من الأمور في النهاية قدر أيضًا.' },
    { stich: 'In 20 Jahren?', q: 'Wo sehen Sie sich in 20 Jahren?', qa: 'أين ترى نفسك بعد 20 عامًا؟', a: 'Ich hoffe, dass ich dann eine feste Stelle als Erzieher habe und mit meiner Familie in einer schönen Wohnung lebe. Vielleicht verbringe ich die Winter in Ägypten, wie die Zugvögel.', aa: 'آمل أن تكون لديّ حينها وظيفة ثابتة كمربٍّ وأن أعيش مع عائلتي في شقّة جميلة. ربّما أقضي الشتاء في مصر، مثل الطيور المهاجرة.' },
    { stich: 'Lernen in Zukunft?', q: 'Wie wird man in Zukunft lernen?', qa: 'كيف سيتعلّم الناس في المستقبل؟', a: 'Ich glaube, man wird mehr online lernen und seine Informationen fast nur aus dem Internet beziehen. Das bringt aber auch Nachteile mit sich, weil der direkte Kontakt zu anderen fehlt.', aa: 'أعتقد أنّ الناس سيتعلّمون عبر الإنترنت أكثر وسيستقون معلوماتهم تقريبًا من الإنترنت فقط. لكنّ ذلك يجلب معه عيوبًا أيضًا، لأنّ التواصل المباشر مع الآخرين يغيب.' },
    { stich: 'Beschwerde?', q: 'Haben Sie sich schon einmal schriftlich beschwert?', qa: 'هل اشتكيت كتابيًّا من قبل؟', a: 'Ja, bei einem Möbelhaus. Der Schrank kam drei Wochen zu spät und war beschädigt. Ich habe geschrieben, dass ich eine Entschädigung erwarte. Am Ende habe ich einen Gutschein bekommen.', aa: 'نعم، لدى متجر أثاث. الخزانة وصلت متأخّرة ثلاثة أسابيع وكانت متضرّرة. كتبت أنّي أطالب بتعويض. في النهاية حصلت على قسيمة شراء.' },
    { stich: 'Zukunftsfilm?', q: 'Kennen Sie einen Film oder ein Buch über die Zukunft?', qa: 'هل تعرف فيلمًا أو كتابًا عن المستقبل؟', a: 'Ja, ich kenne den Roman „Der Schwarm“. Darin greifen Meerestiere Menschen an, und die Situation gerät außer Kontrolle. Ich finde das Buch spannend, weil es zeigt, wie wichtig der Schutz der Meere ist.', aa: 'نعم، أعرف رواية «السِّرب». فيها تهاجم حيوانات البحر البشر، ويخرج الوضع عن السيطرة. أجد الكتاب مشوّقًا، لأنّه يُظهر مدى أهمّية حماية البحار.' },
    { stich: 'Klimawandel?', q: 'Was tun Sie persönlich gegen den Klimawandel?', qa: 'ماذا تفعل أنت شخصيًّا ضدّ تغيّر المناخ؟', a: 'Ich fahre fast immer mit dem Fahrrad oder mit der Bahn. Außerdem kaufe ich regionale Produkte und spare Strom. In Ägypten merkt man den Klimawandel auch schon, denn die Sommer werden immer heißer.', aa: 'أركب الدرّاجة أو القطار دائمًا تقريبًا. بالإضافة إلى ذلك أشتري منتجات محلّية وأوفّر الكهرباء. في مصر يُلاحظ تغيّر المناخ أيضًا بالفعل، لأنّ الصيف يصبح أكثر حرارة باستمرار.' }
  ],

  sit: [
    { a: 'Das stimmt zwar, aber …', d: ['Ich erwarte, dass …', 'Der Text handelt von …', 'In Ihrer Anzeige schreiben Sie, …'], s: 'Ihr Partner hat ein richtiges Argument genannt. Sie stimmen teilweise zu, möchten aber widersprechen.', sa: 'شريكك ذكر حجّة صحيحة. توافق عليها جزئيًّا، لكنّك تريد أن تعترض.' },
    { a: 'Wie meinst du das genau?', d: ['Deine Argumente finde ich einleuchtend.', 'Zusammenfassend kann man sagen, dass …', 'Andernfalls werde ich …'], s: 'Sie haben das Argument Ihres Partners nicht ganz verstanden und fragen nach.', sa: 'لم تفهم حجّة شريكك تمامًا وتستفسر.' },
    { a: 'Es gibt noch den Aspekt, dass …', d: ['Leider musste ich feststellen, dass …', 'Im ersten Abschnitt geht es um …', 'Wie meinst du das genau?'], s: 'In der Diskussion möchten Sie einen weiteren Punkt ergänzen.', sa: 'في النقاش تريد أن تضيف نقطة أخرى.' },
    { a: 'Deine Argumente finde ich einleuchtend.', d: ['Das kann man zwar sagen, doch …', 'Ich finde es völlig unangebracht, dass …', 'Der Text behandelt die Frage, …'], s: 'Ihr Partner hat Sie mit seinen Argumenten überzeugt. Sie sagen ihm das.', sa: 'شريكك أقنعك بحججه. تقول له ذلك.' },
    { a: 'Der Text handelt von …', d: ['Als Hauptaussage lässt sich festhalten, dass …', 'Man muss auch daran denken, dass …', 'Ich war sehr enttäuscht, als …'], s: 'Sie beginnen eine Zusammenfassung und nennen das Thema des Textes.', sa: 'تبدأ تلخيصًا وتذكر موضوع النصّ.' },
    { a: 'Im ersten Abschnitt geht es um …', d: ['Zusammenfassend kann man sagen, dass …', 'Durch Ihre Anzeige wird der Eindruck geweckt, dass …', 'Ich stimme dir zu, dass …'], s: 'In Ihrer Zusammenfassung geben Sie den Inhalt des ersten Teils wieder.', sa: 'في تلخيصك تنقل محتوى الجزء الأوّل.' },
    { a: 'Zusammenfassend kann man sagen, dass …', d: ['Der Text handelt von …', 'Vielleicht ist das so, aber …', 'Ich muss Sie daher bitten, …'], s: 'Sie beenden Ihre Zusammenfassung mit dem wichtigsten Ergebnis.', sa: 'تُنهي تلخيصك بأهمّ نتيجة.' },
    { a: 'Durch Ihre Anzeige wird der Eindruck geweckt, dass …', d: ['Ich erwarte, dass …', 'Es gibt noch den Aspekt, dass …', 'Im ersten Abschnitt geht es um …'], s: 'In Ihrem Beschwerdebrief beschreiben Sie, was Sie nach der Werbung erwartet haben.', sa: 'في رسالة الشكوى تصف ما كنت تتوقّعه بعد قراءة الإعلان.' },
    { a: 'Leider musste ich feststellen, dass …', d: ['In Ihrer Anzeige schreiben Sie, …', 'Andernfalls werde ich …', 'Deine Argumente finde ich einleuchtend.'], s: 'In Ihrem Beschwerdebrief schildern Sie das Problem im Hotel.', sa: 'في رسالة الشكوى تصف المشكلة في الفندق.' },
    { a: 'Ich erwarte, dass …', d: ['Durch Ihre Anzeige wird der Eindruck geweckt, dass …', 'Ich war sehr enttäuscht, als …', 'Der Text nennt folgende Beispiele: …'], s: 'Am Ende Ihres Beschwerdebriefs stellen Sie eine klare Forderung.', sa: 'في نهاية رسالة الشكوى تقدّم مطلبًا واضحًا.' },
    { a: 'Er verbaut sich die Zukunft.', d: ['Er hofft auf eine rosige Zukunft.', 'Er hat gute Aussichten für die Zukunft.', 'Er wirft einen Blick in die Zukunft.'], s: 'Ein junger Mann bricht ohne Grund die Schule ab. Sie finden das sehr schlecht für ihn.', sa: 'شابّ يترك المدرسة بلا سبب. تجد ذلك سيّئًا جدًّا بالنسبة له.' },
    { a: 'Wir hoffen auf eine rosige Zukunft.', d: ['Wir verbauen uns die Zukunft.', 'Das hat keine Zukunft.', 'Die Situation gerät außer Kontrolle.'], s: 'Sie haben gerade geheiratet und sind sehr optimistisch.', sa: 'تزوّجت للتوّ وأنت متفائل جدًّا.' }
  ],

  texte: [
    {
      titel: 'Roboter und Gesundheit', titelAr: 'الروبوتات والصحّة',
      text: 'Prognosen zufolge werden viele Menschen durch Roboter (1:ersetzt).\nBerufe, bei denen (2:Empathie) wichtig ist, sind schwer zu ersetzen.\nEin schnell ausgelöster (3:Notruf) kann Menschenleben retten.\nDie Telemedizin könnte den Ärztemangel (4:lindern).\nDer Markt für mobile Gesundheitsgeräte wächst (5:rasant).',
      bank: ['Empathie', 'ersetzt', 'kentern', 'lindern', 'Notruf', 'rasant', 'Schicksal']
    },
    {
      titel: 'Zukunft und Beruf', titelAr: 'المستقبل والمهنة',
      text: 'Wer die Schule abbricht, (1:verbaut) sich die Zukunft.\nWir sind frisch verheiratet und hoffen auf eine (2:rosige) Zukunft.\n(3:Aufgrund) der wachsenden Nachfrage entstehen neue Berufe.\n(4:Trotz) des hohen Gehalts sucht er eine neue Stelle.\nWissensmanager machen das Wissen für alle Mitarbeiter (5:zugänglich).',
      bank: ['Aufgrund', 'Indikator', 'rosige', 'Trotz', 'umstritten', 'verbaut', 'zugänglich']
    }
  ]
};
