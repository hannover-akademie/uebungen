/* Wortschatztrainer – Netzwerk neu A1, Kapitel 7 „Arbeitsalltag“
   Quellen: Übungsbuch Lernwortschatz S. 96–97 + Kursbuch „kurz und klar“ S. 89.
   Korrektur: Im ÜB steht „die Zahnarzt, ¨e“ – richtig ist „der Zahnarzt, die Zahnärzte“.
   Zusätzlich aus dem Kapitel: weibliche Berufsformen, der Chef / die Chefin, der Kunde / die Kundin, das Geld, Präpositionen mit Dativ (mit, zu, bei, von), aber, Small-Talk-Redemittel.
   t: n = Nomen, v = Verb, x = Wort, z = Zahl, w = Wendung · {…} im Beispielsatz = Lücke · sg = Bedeutungsgruppe (nie Ablenker füreinander) */
window.WS_DATA = window.WS_DATA || {};
window.WS_DATA['a1-7'] = {
  kurs: 'a1', k: 7, titel: 'Arbeitsalltag', quelle: 'Lernwortschatz (ÜB S. 96–97) · kurz und klar (KB S. 89)',
  gruppen: [
    { de: 'Arbeit und Beruf', ar: 'العمل والمهنة' },
    { de: 'Medien', ar: 'الوسائط والأجهزة' },
    { de: 'in der Bank', ar: 'في البنك' },
    { de: 'Briefe schreiben', ar: 'كتابة الرسائل' },
    { de: 'im Club', ar: 'في النادي' },
    { de: 'Small Talk machen', ar: 'الدردشة (الحديث الخفيف)' },
    { de: 'Wo? Wohin? Woher? Mit wem?', ar: 'أين؟ إلى أين؟ من أين؟ مع مَن؟' },
    { de: 'andere wichtige Wörter und Wendungen', ar: 'كلمات وعبارات مهمة أخرى' }
  ],
  w: [
    // 0 Arbeit und Beruf
    { g: 0, t: 'n', de: 'der Arbeitsalltag', ar: 'الحياة اليومية في العمل', s: 'Mein {Arbeitsalltag} ist interessant.', sa: 'حياتي اليومية في العمل مثيرة للاهتمام.' },
    { g: 0, t: 'n', de: 'der Bäcker', pl: 'die Bäcker', ar: 'الخبّاز', s: 'Der {Bäcker} arbeitet nachts.', sa: 'الخبّاز يعمل ليلًا.' },
    { g: 0, t: 'n', de: 'die Bäckerin', pl: 'die Bäckerinnen', ar: 'الخبّازة', s: 'Die {Bäckerin} verkauft Brötchen.', sa: 'الخبّازة تبيع الأرغفة الصغيرة.' },
    { g: 0, t: 'n', de: 'der Zahnarzt', pl: 'die Zahnärzte', ar: 'طبيب الأسنان', s: 'Ich habe einen Termin beim {Zahnarzt}.', sa: 'عندي موعد عند طبيب الأسنان.' },
    { g: 0, t: 'n', de: 'die Zahnärztin', pl: 'die Zahnärztinnen', ar: 'طبيبة الأسنان', s: 'Die {Zahnärztin} ist sehr nett.', sa: 'طبيبة الأسنان لطيفة جدًّا.' },
    { g: 0, t: 'n', de: 'der Hausmeister', pl: 'die Hausmeister', ar: 'حارس المبنى (البوّاب)', s: 'Der {Hausmeister} repariert den Aufzug.', sa: 'حارس المبنى يصلح المصعد.' },
    { g: 0, t: 'n', de: 'der Mitarbeiter', pl: 'die Mitarbeiter', ar: 'الموظّف', s: 'Die Firma hat 50 {Mitarbeiter}.', sa: 'الشركة فيها 50 موظّفًا.' },
    { g: 0, t: 'n', de: 'die Mitarbeiterin', pl: 'die Mitarbeiterinnen', ar: 'الموظّفة', s: 'Die neue {Mitarbeiterin} heißt Laura.', sa: 'الموظّفة الجديدة اسمها لاورا.' },
    { g: 0, t: 'n', de: 'der Chef', pl: 'die Chefs', ar: 'المدير', s: 'Der {Chef} ist im Büro.', sa: 'المدير في المكتب.' },
    { g: 0, t: 'n', de: 'die Chefin', pl: 'die Chefinnen', ar: 'المديرة', s: 'Meine {Chefin} nimmt mich zu Kunden mit.', sa: 'مديرتي تأخذني معها إلى العملاء.' },
    { g: 0, t: 'n', de: 'der Kunde', pl: 'die Kunden', ar: 'العميل (الزبون)', s: 'Der {Kunde} wartet.', sa: 'العميل ينتظر.' },
    { g: 0, t: 'n', de: 'die Kundin', pl: 'die Kundinnen', ar: 'العميلة (الزبونة)', s: 'Die {Kundin} bezahlt mit Karte.', sa: 'العميلة تدفع بالبطاقة.' },
    { g: 0, t: 'n', de: 'das Praktikum', pl: 'die Praktika', ar: 'التدريب العمليّ', s: 'Ich mache ein {Praktikum}.', sa: 'أقوم بتدريب عمليّ.' },
    { g: 0, t: 'n', de: 'der Bericht', pl: 'die Berichte', ar: 'التقرير', s: 'Ich schreibe einen {Bericht}.', sa: 'أكتب تقريرًا.' },
    { g: 0, t: 'n', de: 'die Präsentation', pl: 'die Präsentationen', ar: 'العرض التقديميّ', s: 'Die {Präsentation} ist morgen.', sa: 'العرض التقديميّ غدًا.' },
    { g: 0, t: 'v', de: 'erklären', ar: 'يشرح', s: 'Die Chefin {erklärt} die Aufgabe.', sa: 'المديرة تشرح المهمّة.', konj: { ich: 'erkläre', du: 'erklärst', er: 'erklärt', Sie: 'erklären' } },
    { g: 0, t: 'n', de: 'der Fehler', pl: 'die Fehler', ar: 'الخطأ', s: 'Der Text hat zwei {Fehler}.', sa: 'النصّ فيه خطآن.' },
    { g: 0, t: 'v', de: 'korrigieren', ar: 'يصحّح', s: 'Ich {korrigiere} den Fehler.', sa: 'أصحّح الخطأ.', konj: { ich: 'korrigiere', du: 'korrigierst', er: 'korrigiert', Sie: 'korrigieren' } },
    { g: 0, t: 'v', de: 'interessieren', ar: 'يُهمّ / يثير الاهتمام', s: 'Das {interessiert} mich.', sa: 'هذا يهمّني.', konj: { ich: 'interessiere', du: 'interessierst', er: 'interessiert', Sie: 'interessieren' } },
    { g: 0, t: 'v', de: 'diskutieren', ar: 'يناقش', s: 'Wir {diskutieren} im Team.', sa: 'نتناقش في الفريق.', konj: { ich: 'diskutiere', du: 'diskutierst', er: 'diskutiert', Sie: 'diskutieren' } },
    { g: 0, t: 'n', de: 'die Pause', pl: 'die Pausen', ar: 'الاستراحة', s: 'Um zwölf Uhr machen wir {Pause}.', sa: 'في الساعة الثانية عشرة نأخذ استراحة.' },
    { g: 0, t: 'n', de: 'der Urlaub', pl: 'die Urlaube', ar: 'الإجازة (السنوية)', s: 'Im August habe ich {Urlaub}.', sa: 'في أغسطس عندي إجازة.' },

    // 1 Medien
    { g: 1, t: 'n', de: 'die Medien', f: 'nur Plural', ar: 'وسائل الإعلام', s: 'Die {Medien} sind wichtig.', sa: 'وسائل الإعلام مهمّة.' },
    { g: 1, t: 'v', de: 'hochfahren', f: 'hoch|fahren, er fährt hoch', ar: 'يشغّل (الحاسوب)', s: 'Zuerst {fährt} Tom den Computer {hoch}.', sa: 'أولًا يشغّل توم الحاسوب.' },
    { g: 1, t: 'v', de: 'anmachen', f: 'an|machen', ar: 'يشغّل (جهازًا) / يُضيء', s: '{Mach} bitte das Licht {an}.', sa: 'أضئ النور من فضلك.' },
    { g: 1, t: 'v', de: 'ausmachen', f: 'aus|machen', ar: 'يطفئ', s: '{Machen} Sie bitte das Handy {aus}.', sa: 'أطفئ الهاتف المحمول من فضلك.' },
    { g: 1, t: 'n', de: 'die Datei', pl: 'die Dateien', ar: 'الملفّ (الإلكترونيّ)', s: 'Dann öffnet er die {Datei}.', sa: 'ثمّ يفتح الملفّ.' },
    { g: 1, t: 'v', de: 'öffnen', ar: 'يفتح', s: 'Ich {öffne} eine Datei.', sa: 'أفتح ملفًّا.', konj: { ich: 'öffne', du: 'öffnest', er: 'öffnet', Sie: 'öffnen' } },
    { g: 1, t: 'v', de: 'speichern', ar: 'يحفظ (ملفًّا)', s: 'Ich {speichere} die Datei.', sa: 'أحفظ الملفّ.', konj: { ich: 'speichere', du: 'speicherst', er: 'speichert', Sie: 'speichern' } },
    { g: 1, t: 'v', de: 'drucken', ar: 'يطبع', s: 'Er {druckt} den Bericht.', sa: 'هو يطبع التقرير.', konj: { ich: 'drucke', du: 'druckst', er: 'druckt', Sie: 'drucken' } },
    { g: 1, t: 'n', de: 'der Drucker', pl: 'die Drucker', ar: 'الطابعة', s: 'Der {Drucker} ist kaputt.', sa: 'الطابعة معطّلة.' },
    { g: 1, t: 'n', de: 'das Passwort', pl: 'die Passwörter', ar: 'كلمة المرور', s: 'Wie ist das {Passwort}?', sa: 'ما كلمة المرور؟' },
    { g: 1, t: 'v', de: 'eingeben', f: 'ein|geben, er gibt ein', ar: 'يُدخِل (بيانات)', s: '{Geben} Sie das Passwort {ein}.', sa: 'أدخِل كلمة المرور.' },
    { g: 1, t: 'n', de: 'der Blog', pl: 'die Blogs', ar: 'المدوّنة', s: 'Sie schreibt einen {Blog}.', sa: 'هي تكتب مدوّنة.' },
    { g: 1, t: 'n', de: 'der Akku', pl: 'die Akkus', ar: 'البطّارية', s: 'Mein {Akku} ist gleich leer.', sa: 'بطّاريتي ستنفد حالًا.' },
    { g: 1, t: 'x', de: 'leer', ar: 'فارغ', s: 'Mein Akku ist gleich {leer}.', sa: 'بطّاريتي ستنفد حالًا.' },
    { g: 1, t: 'n', de: 'das WLAN', ar: 'الإنترنت اللاسلكيّ (الواي فاي)', s: 'Hier gibt es kein {WLAN}.', sa: 'لا يوجد هنا إنترنت لاسلكيّ.' },
    { g: 1, t: 'n', de: 'das Netz', pl: 'die Netze', ar: 'الشبكة (الإرسال)', s: 'Ich habe kein {Netz}.', sa: 'ليس عندي إرسال.' },
    { g: 1, t: 'x', de: 'offline', ar: 'غير متّصل بالإنترنت', s: 'Ich bin heute {offline}.', sa: 'أنا اليوم غير متّصل بالإنترنت.' },

    // 2 in der Bank
    { g: 2, t: 'n', de: 'die Bank', pl: 'die Banken', ar: 'البنك', s: 'Ich gehe zur {Bank}.', sa: 'أذهب إلى البنك.' },
    { g: 2, t: 'n', de: 'der Automat', pl: 'die Automaten', ar: 'الصرّاف الآليّ (الآلة)', s: 'Der {Automat} ist kaputt.', sa: 'الصرّاف الآليّ معطّل.' },
    { g: 2, t: 'n', de: 'das Geld', ar: 'المال (النقود)', s: 'Ich habe kein {Geld}.', sa: 'ليس معي مال.' },
    { g: 2, t: 'v', de: 'holen', ar: 'يجلب / يُحضِر', s: 'Ich muss noch Geld {holen}.', sa: 'يجب أن أسحب مالًا.', konj: { ich: 'hole', du: 'holst', er: 'holt', Sie: 'holen' } },
    { g: 2, t: 'n', de: 'das Konto', pl: 'die Konten', ar: 'الحساب المصرفيّ', s: 'Ich habe ein {Konto} bei der Bank.', sa: 'عندي حساب في البنك.' },
    { g: 2, t: 'v', de: 'überweisen', ar: 'يحوّل (مالًا)', s: 'Ich {überweise} das Geld.', sa: 'أحوّل المال.', konj: { ich: 'überweise', du: 'überweist', er: 'überweist', Sie: 'überweisen' } },
    { g: 2, t: 'n', de: 'die Kontonummer', pl: 'die Kontonummern', ar: 'رقم الحساب', s: 'Wie ist Ihre {Kontonummer}?', sa: 'ما رقم حسابك؟' },
    { g: 2, t: 'n', de: 'die Kreditkarte', pl: 'die Kreditkarten', ar: 'بطاقة الائتمان', s: 'Ich zahle mit {Kreditkarte}.', sa: 'أدفع ببطاقة الائتمان.' },
    { g: 2, t: 'x', de: 'bar', ar: 'نقدًا', s: 'Zahlen Sie {bar} oder mit Karte?', sa: 'هل تدفع نقدًا أم بالبطاقة؟' },

    // 3 Briefe schreiben
    { g: 3, t: 'n', de: 'der Brief', pl: 'die Briefe', ar: 'الرسالة الورقية (الخطاب)', s: 'Ich schreibe einen {Brief}.', sa: 'أكتب رسالة.' },
    { g: 3, t: 'n', de: 'die Post', ar: 'البريد / مكتب البريد', s: 'Ich bringe den Brief zur {Post}.', sa: 'آخذ الرسالة إلى مكتب البريد.' },
    { g: 3, t: 'n', de: 'der Absender', pl: 'die Absender', ar: 'المُرسِل', s: 'Der {Absender} ist Frau Müller.', sa: 'المُرسِل هي السيدة مولر.' },
    { g: 3, t: 'n', de: 'der Empfänger', pl: 'die Empfänger', ar: 'المُستلِم', s: 'Wer ist der {Empfänger}?', sa: 'مَن المُستلِم؟' },
    { g: 3, t: 'x', de: 'an', ar: 'إلى (شخص، في الرسائل)', s: 'Ich schreibe einen Brief {an} Frau Müller.', sa: 'أكتب رسالة إلى السيدة مولر.' },
    { g: 3, t: 'w', de: 'Sehr geehrte Damen und Herren, …', ar: 'السيدات والسادة المحترمون، …' },
    { g: 3, t: 'w', de: 'Sehr geehrter Herr …,', ar: 'السيد … المحترم،' },
    { g: 3, t: 'w', de: 'Liebe Frau …,', ar: 'عزيزتي السيدة …،' },
    { g: 3, t: 'w', de: 'Mit freundlichen Grüßen', ar: 'مع أطيب التحيّات (رسمي)' },
    { g: 3, t: 'w', de: 'Viele Grüße', ar: 'تحيّات كثيرة' },
    { g: 3, t: 'n', de: 'die Unterschrift', pl: 'die Unterschriften', ar: 'التوقيع', s: 'Hier fehlt die {Unterschrift}.', sa: 'هنا ينقص التوقيع.' },

    // 4 im Club
    { g: 4, t: 'n', de: 'das Mitglied', pl: 'die Mitglieder', ar: 'العضو', s: 'Ich bin {Mitglied} im Club.', sa: 'أنا عضو في النادي.' },
    { g: 4, t: 'v', de: 'kennenlernen', f: 'kennen|lernen', ar: 'يتعرّف على', s: 'Im Club {lerne} ich viele Leute {kennen}.', sa: 'في النادي أتعرّف على أناس كثيرين.' },
    { g: 4, t: 'n', de: 'der Kontakt', pl: 'die Kontakte', ar: 'التواصل / جهة الاتصال', s: 'Wir haben viel {Kontakt}.', sa: 'نتواصل كثيرًا.' },
    { g: 4, t: 'n', de: 'das Lied', pl: 'die Lieder', ar: 'الأغنية', s: 'Das {Lied} ist schön.', sa: 'الأغنية جميلة.' },
    { g: 4, t: 'n', de: 'die Musikgruppe', pl: 'die Musikgruppen', ar: 'الفرقة الموسيقية', s: 'Die {Musikgruppe} spielt heute.', sa: 'الفرقة الموسيقية تعزف اليوم.' },
    { g: 4, t: 'n', de: 'die Spezialität', pl: 'die Spezialitäten', ar: 'الطبق المميّز (التخصّص)', s: 'Koshari ist eine {Spezialität} aus Ägypten.', sa: 'الكشري طبق مميّز من مصر.' },

    // 5 Small Talk machen
    { g: 5, t: 'n', de: 'der Small Talk', pl: 'die Small Talks', ar: 'الدردشة (الحديث الخفيف)', s: 'Wir machen {Small Talk}.', sa: 'نتبادل حديثًا خفيفًا.' },
    { g: 5, t: 'v', de: 'reden', ar: 'يتحدّث / يتكلّم', s: 'Wir {reden} über das Wetter.', sa: 'نتحدّث عن الطقس.', konj: { ich: 'rede', du: 'redest', er: 'redet', Sie: 'reden' } },
    { g: 5, t: 'n', de: 'das Leben', pl: 'die Leben', ar: 'الحياة', s: 'Das {Leben} in Hannover ist schön.', sa: 'الحياة في هانوفر جميلة.' },
    { g: 5, t: 'x', de: 'aktuell', ar: 'حاليّ / حديث', s: 'Das Thema ist {aktuell}.', sa: 'الموضوع حديث.' },
    { g: 5, t: 'x', de: 'neutral', ar: 'محايد', s: 'Das Thema Wetter ist {neutral}.', sa: 'موضوع الطقس محايد.' },
    { g: 5, t: 'n', de: 'der Aufzug', pl: 'die Aufzüge', ar: 'المصعد', s: 'Der {Aufzug} ist kaputt.', sa: 'المصعد معطّل.' },
    { g: 5, t: 'n', de: 'die Politik', ar: 'السياسة', s: 'Über {Politik} reden wir nicht.', sa: 'لا نتحدّث عن السياسة.' },
    { g: 5, t: 'n', de: 'die Serie', pl: 'die Serien', ar: 'المسلسل', s: 'Die {Serie} ist spannend.', sa: 'المسلسل مشوّق.' },
    { g: 5, t: 'n', de: 'die Religion', pl: 'die Religionen', ar: 'الدين', s: '{Religion} ist kein Thema für Small Talk.', sa: 'الدين ليس موضوعًا للحديث الخفيف.' },
    { g: 5, t: 'w', de: 'die meisten', ar: 'معظم / أغلب', s: 'Das mögen {die meisten} Leute nicht.', sa: 'معظم الناس لا يحبّون ذلك.' },
    { g: 5, t: 'x', de: 'langweilig', ar: 'مملّ', s: 'Der Film ist {langweilig}.', sa: 'الفيلم مملّ.' },
    { g: 5, t: 'x', de: 'heiß', ar: 'حارّ', s: 'Heute ist es wieder {heiß}.', sa: 'الجوّ حارّ مرّة أخرى اليوم.' },
    { g: 5, t: 'x', de: 'schrecklich', ar: 'فظيع', s: 'Das ist {schrecklich}, oder?', sa: 'هذا فظيع، أليس كذلك؟' },
    { g: 5, t: 'x', de: 'oder', ar: 'أليس كذلك؟ (في آخر الجملة) / أو', s: 'Das ist schrecklich, {oder}?', sa: 'هذا فظيع، أليس كذلك؟' },
    { g: 5, t: 'w', de: 'Alles klar.', ar: 'حسنًا، فهمت.' },
    { g: 5, t: 'w', de: 'So ein Zufall!', ar: 'يا لها من مصادفة!' },
    { g: 5, t: 'w', de: 'Bis dann!', ar: 'أراك لاحقًا!' },
    { g: 5, t: 'w', de: 'Heute ist es wieder heiß.', ar: 'الجوّ حارّ مرّة أخرى اليوم.' },
    { g: 5, t: 'w', de: 'Mögen Sie auch Sport?', ar: 'هل تحبّ الرياضة أيضًا؟ (رسمي)' },
    { g: 5, t: 'w', de: 'Wie geht es Ihren Kindern?', ar: 'كيف حال أطفالك؟ (رسمي)' },
    { g: 5, t: 'w', de: 'Und wie war Ihr Wochenende?', ar: 'وكيف كانت عطلة نهاية الأسبوع؟ (رسمي)' },
    { g: 5, t: 'w', de: 'Endlich Freitag!', ar: 'أخيرًا جاء يوم الجمعة!' },

    // 6 Wo? Wohin? Woher? Mit wem? (Präpositionen mit Dativ)
    { g: 6, t: 'x', de: 'wohin', ar: 'إلى أين', s: '{Wohin} gehst du?', sa: 'إلى أين تذهب؟' },
    { g: 6, t: 'x', de: 'zu', ar: 'إلى (شخص أو مكان)', s: 'Meine Chefin nimmt mich {zu} Kunden mit.', sa: 'مديرتي تأخذني معها إلى العملاء.' },
    { g: 6, t: 'x', de: 'bei', ar: 'عند (شخص أو مكان)', s: 'Sie ist {bei} der Chefin.', sa: 'هي عند المديرة.' },
    { g: 6, t: 'x', de: 'von', ar: 'من (شخص أو مكان)', s: 'Sie kommt {von} der Chefin.', sa: 'هي قادمة من عند المديرة.' },
    { g: 6, t: 'x', de: 'aus', ar: 'من داخل (مكان)', s: 'Er kommt {aus} der Bank.', sa: 'هو خارج من البنك.' },
    { g: 6, t: 'x', de: 'mit', ar: 'مع / بـ (وسيلة)', s: 'Sie fährt {mit} einem Freund.', sa: 'هي تسافر مع صديق.' },
    { g: 6, t: 'x', de: 'zum', f: 'zu + dem', ar: 'إلى الـ (zu + dem)', s: 'Sie geht {zum} Chef.', sa: 'هي تذهب إلى المدير.' },
    { g: 6, t: 'x', de: 'zur', f: 'zu + der', ar: 'إلى الـ (zu + der)', s: 'Sie geht {zur} Bank.', sa: 'هي تذهب إلى البنك.' },
    { g: 6, t: 'x', de: 'beim', f: 'bei + dem', ar: 'عند الـ (bei + dem)', s: 'Sie ist {beim} Chef.', sa: 'هي عند المدير.' },
    { g: 6, t: 'x', de: 'vom', f: 'von + dem', ar: 'من الـ (von + dem)', s: 'Er kommt {vom} Arzt.', sa: 'هو قادم من عند الطبيب.' },

    // 7 andere wichtige Wörter und Wendungen
    { g: 7, t: 'x', de: 'doch', ar: 'بلى (جواب سؤال منفي)', s: 'Kommst du heute nicht? – {Doch}.', sa: 'ألن تأتي اليوم؟ – بلى.' },
    { g: 7, t: 'x', de: 'der/die Erwachsene', f: 'Plural: die Erwachsenen', ar: 'البالغ / البالغة', s: 'Der Kurs ist für {Erwachsene}.', sa: 'الدورة للبالغين.' },
    { g: 7, t: 'w', de: 'nach Hause', ar: 'إلى البيت', s: 'Ich gehe {nach Hause}.', sa: 'أذهب إلى البيت.' },
    { g: 7, t: 'n', de: 'der Nachbar', pl: 'die Nachbarn', ar: 'الجار', s: 'Mein {Nachbar} ist nett.', sa: 'جاري لطيف.' },
    { g: 7, t: 'n', de: 'die Nachbarin', pl: 'die Nachbarinnen', ar: 'الجارة', s: 'Die {Nachbarin} nimmt das Paket an.', sa: 'الجارة تستلم الطرد.' },
    { g: 7, t: 'n', de: 'das Paket', pl: 'die Pakete', ar: 'الطرد', s: 'Das {Paket} ist für dich.', sa: 'الطرد لك.' },
    { g: 7, t: 'v', de: 'annehmen', f: 'an|nehmen, er nimmt an', ar: 'يستلم / يقبل', s: 'Ich {nehme} das Paket {an}.', sa: 'أستلم الطرد.' },
    { g: 7, t: 'n', de: 'das Sprachinstitut', pl: 'die Sprachinstitute', ar: 'معهد اللغات', s: 'Ich lerne Deutsch im {Sprachinstitut}.', sa: 'أتعلّم الألمانية في معهد اللغات.' },
    { g: 7, t: 'v', de: 'bedeuten', f: 'es bedeutet', ar: 'يعني', s: 'Was {bedeutet} das?', sa: 'ماذا يعني هذا؟' },
    { g: 7, t: 'v', de: 'dauern', f: 'es dauert', ar: 'يستغرق (وقتًا)', s: 'Das Praktikum {dauert} drei Monate.', sa: 'التدريب العمليّ يستغرق ثلاثة أشهر.' },
    { g: 7, t: 'v', de: 'bleiben', ar: 'يبقى', s: 'Ich {bleibe} heute zu Hause.', sa: 'أبقى اليوم في البيت.', konj: { ich: 'bleibe', du: 'bleibst', er: 'bleibt', Sie: 'bleiben' } },
    { g: 7, t: 'v', de: 'denken', ar: 'يفكّر / يعتقد', s: 'Was {denkst} du?', sa: 'ماذا تعتقد؟', konj: { ich: 'denke', du: 'denkst', er: 'denkt', Sie: 'denken' } },
    { g: 7, t: 'v', de: 'mitnehmen', f: 'mit|nehmen, er nimmt mit', ar: 'يأخذ معه', s: 'Meine Chefin {nimmt} mich zu Kunden {mit}.', sa: 'مديرتي تأخذني معها إلى العملاء.' },
    { g: 7, t: 'v', de: 'verwenden', ar: 'يستعمل', s: 'Ich {verwende} ein Wörterbuch.', sa: 'أستعمل قاموسًا.', konj: { ich: 'verwende', du: 'verwendest', er: 'verwendet', Sie: 'verwenden' } },
    { g: 7, t: 'x', de: 'anders', ar: 'مختلف / بشكل مختلف', s: 'In Ägypten ist das {anders}.', sa: 'في مصر الأمر مختلف.' },
    { g: 7, t: 'x', de: 'beliebt', ar: 'محبوب / شائع', s: 'Fußball ist sehr {beliebt}.', sa: 'كرة القدم محبوبة جدًّا.' },
    { g: 7, t: 'x', de: 'leicht', ar: 'سهل / خفيف', s: 'Die Aufgabe ist {leicht}.', sa: 'المهمّة سهلة.' },
    { g: 7, t: 'x', de: 'schwer', ar: 'صعب / ثقيل', s: 'Deutsch ist nicht {schwer}.', sa: 'الألمانية ليست صعبة.' },
    { g: 7, t: 'w', de: 'gar nicht', ar: 'ليس … إطلاقًا', s: 'Das ist {gar nicht} schwer.', sa: 'هذا ليس صعبًا إطلاقًا.' },
    { g: 7, t: 'x', de: 'eigentlich', ar: 'في الحقيقة / في الأصل', s: '{Eigentlich} habe ich keine Zeit.', sa: 'في الحقيقة ليس عندي وقت.' },
    { g: 7, t: 'x', de: 'endlich', ar: 'أخيرًا', s: '{Endlich} Freitag!', sa: 'أخيرًا جاء يوم الجمعة!' },
    { g: 7, t: 'x', de: 'gestern', ar: 'أمس', s: '{Gestern} war ich krank.', sa: 'أمس كنت مريضًا.' },
    { g: 7, t: 'x', de: 'später', ar: 'لاحقًا / فيما بعد', s: 'Ich rufe dich {später} an.', sa: 'سأتّصل بك لاحقًا.' },
    { g: 7, t: 'x', de: 'aber', ar: 'لكن', s: 'Die Firma ist klein, {aber} sie hat viele Kunden.', sa: 'الشركة صغيرة، لكن عندها عملاء كثيرون.' }
  ],

  /* Redemittel „kurz und klar“ (KB S. 89): Frage → passende Reaktion. k = Thema (Reaktionen mit anderem k sind falsch) */
  dialog: [
    { k: 'smalltalk', q: 'Ach, jetzt regnet es schon wieder. Das ist schrecklich, oder?', qa: 'آه، إنها تمطر مرّة أخرى. هذا فظيع، أليس كذلك؟', r: 'Ja, wirklich.', ra: 'نعم، حقًّا.' },
    { k: 'smalltalk', q: 'Mögen Sie auch Sport?', qa: 'هل تحبّ الرياضة أيضًا؟', r: 'Ja, ich spiele gern Fußball.', ra: 'نعم، أحبّ لعب كرة القدم.' },
    { k: 'smalltalk', q: 'Wie geht es Ihren Kindern?', qa: 'كيف حال أطفالك؟', r: 'Danke, gut.', ra: 'بخير، شكرًا.' },
    { k: 'smalltalk', q: 'Und wie war Ihr Wochenende?', qa: 'وكيف كانت عطلة نهاية الأسبوع؟', r: 'Sehr schön. Wir waren im Park.', ra: 'جميلة جدًّا. كنّا في الحديقة.' },
    { k: 'smalltalk', q: 'Endlich Freitag! Was machen Sie am Wochenende?', qa: 'أخيرًا يوم الجمعة! ماذا تفعل في عطلة نهاية الأسبوع؟', r: 'Ich besuche meine Eltern.', ra: 'أزور والديّ.' },
    { k: 'doch', q: 'Hast du keinen Termin?', qa: 'أليس عندك موعد؟', r: 'Doch, um zehn Uhr.', ra: 'بلى، في الساعة العاشرة.' },
    { k: 'doch', q: 'Kommst du nicht mit?', qa: 'ألن تأتي معنا؟', r: 'Doch, ich komme mit.', ra: 'بلى، سآتي معكم.' },
    { k: 'doch', q: 'Hast du einen Termin?', qa: 'هل عندك موعد؟', r: 'Ja, um neun Uhr.', ra: 'نعم، في الساعة التاسعة.' },
    { k: 'wohin', q: 'Wohin gehst du?', qa: 'إلى أين تذهب؟', r: 'Zur Bank. Ich muss noch Geld holen.', ra: 'إلى البنك. يجب أن أسحب مالًا.' },
    { k: 'wo', q: 'Wo ist Laura?', qa: 'أين لاورا؟', r: 'Sie ist beim Chef.', ra: 'هي عند المدير.' },
    { k: 'woher', q: 'Woher kommst du gerade?', qa: 'من أين أنت قادم الآن؟', r: 'Vom Arzt.', ra: 'من عند الطبيب.' },
    { k: 'mitwem', q: 'Mit wem fährt Laura?', qa: 'مع مَن تسافر لاورا؟', r: 'Mit einem Freund und einer Freundin.', ra: 'مع صديق وصديقة.' },
    { k: 'bank', q: 'Zahlen Sie bar oder mit Karte?', qa: 'هل تدفع نقدًا أم بالبطاقة؟', r: 'Mit Karte, bitte.', ra: 'بالبطاقة من فضلك.' },
    { k: 'medien', q: 'Was bedeutet „offline“?', qa: 'ماذا تعني كلمة «offline»؟', r: 'Das bedeutet: kein Internet.', ra: 'تعني: لا يوجد إنترنت.' },
    { k: 'medien', q: 'Wie lange dauert das Praktikum?', qa: 'كم يستغرق التدريب العمليّ؟', r: 'Drei Monate.', ra: 'ثلاثة أشهر.' }
  ],
  dialogThemen: {
    smalltalk: ['Small Talk machen', 'الدردشة'],
    doch: ['auf Ja-/Nein-Fragen antworten (ja – doch)', 'الإجابة عن أسئلة نعم/لا (ja – doch)'],
    wohin: ['Wohin?', 'إلى أين؟'], wo: ['Wo?', 'أين؟'], woher: ['Woher?', 'من أين؟'], mitwem: ['Mit wem?', 'مع مَن؟'],
    bank: ['in der Bank / an der Kasse', 'في البنك / عند الدفع'],
    medien: ['Fragen zu Arbeit und Medien', 'أسئلة عن العمل والأجهزة']
  },

  /* Situationen für die Kapitelprüfung: a = richtige Wendung (= Eintrag in w), d = 3 Ablenker, die in der Situation NICHT passen */
  sit: [
    { a: 'Mit freundlichen Grüßen', d: ['Bis dann!', 'So ein Zufall!', 'Alles klar.'], s: 'Sie schreiben einen offiziellen Brief an eine Firma. Was schreiben Sie am Ende?', sa: 'تكتب رسالة رسمية إلى شركة. ماذا تكتب في النهاية؟' },
    { a: 'Sehr geehrte Damen und Herren, …', d: ['Liebe Frau …,', 'Bis dann!', 'Viele Grüße'], s: 'Sie schreiben einen Brief an eine Bank. Sie kennen den Namen vom Empfänger nicht.', sa: 'تكتب رسالة إلى بنك، ولا تعرف اسم المُستلِم.' },
    { a: 'Sehr geehrter Herr …,', d: ['Liebe Frau …,', 'Mit freundlichen Grüßen', 'Bis dann!'], s: 'Sie schreiben einen offiziellen Brief an Herrn Schulz. Wie beginnen Sie?', sa: 'تكتب رسالة رسمية إلى السيد شولتس. كيف تبدأ؟' },
    { a: 'Viele Grüße', d: ['Sehr geehrte Damen und Herren, …', 'Sehr geehrter Herr …,', 'So ein Zufall!'], s: 'Sie schreiben eine Mail an Ihre Kollegin. Was schreiben Sie am Ende?', sa: 'تكتب رسالة إلكترونية إلى زميلتك. ماذا تكتب في النهاية؟' },
    { a: 'So ein Zufall!', d: ['Bis dann!', 'Mit freundlichen Grüßen', 'Alles klar.'], s: 'Sie sind im Urlaub in Berlin. Da treffen Sie Ihren Nachbarn aus Hannover!', sa: 'أنت في إجازة في برلين، وهناك تقابل جارك من هانوفر!' },
    { a: 'Bis dann!', d: ['So ein Zufall!', 'Sehr geehrte Damen und Herren, …', 'Endlich Freitag!'], s: 'Sie gehen in die Pause. Sie sehen Ihre Kollegin um 14 Uhr wieder.', sa: 'تذهب إلى الاستراحة، وسترى زميلتك مرّة أخرى في الساعة 14.' },
    { a: 'Alles klar.', d: ['So ein Zufall!', 'Bis dann!', 'Mit freundlichen Grüßen'], s: 'Ihr Chef erklärt Ihnen die Aufgabe. Sie verstehen alles.', sa: 'مديرك يشرح لك المهمّة، وأنت تفهم كل شيء.' },
    { a: 'Endlich Freitag!', d: ['So ein Zufall!', 'Sehr geehrte Damen und Herren, …', 'Mit freundlichen Grüßen'], s: 'Die Woche war lang. Jetzt ist Freitag, 16 Uhr. Sie sind froh.', sa: 'الأسبوع كان طويلًا. الآن يوم الجمعة الساعة 16، وأنت سعيد.' },
    { a: 'Mögen Sie auch Sport?', d: ['Wie geht es Ihren Kindern?', 'Und wie war Ihr Wochenende?', 'Bis dann!'], s: 'Small Talk mit einer Kollegin: Sie spielen gern Fußball. Sie möchten wissen: Mag sie auch Sport?', sa: 'دردشة مع زميلة: أنت تحبّ كرة القدم، وتريد أن تعرف هل تحبّ هي الرياضة أيضًا.' },
    { a: 'Wie geht es Ihren Kindern?', d: ['Mögen Sie auch Sport?', 'Und wie war Ihr Wochenende?', 'So ein Zufall!'], s: 'Small Talk mit Ihrem Nachbarn: Er hat zwei Kinder. Sie fragen nach den Kindern.', sa: 'دردشة مع جارك: عنده طفلان، وتسأل عن حالهما.' },
    { a: 'Und wie war Ihr Wochenende?', d: ['Endlich Freitag!', 'Mögen Sie auch Sport?', 'Wie geht es Ihren Kindern?'], s: 'Es ist Montag. Sie treffen Ihre Chefin im Aufzug. Sie fragen nach Samstag und Sonntag.', sa: 'اليوم الاثنين، وتقابل مديرتك في المصعد. تسألها عن يومَي السبت والأحد.' },
    { a: 'Heute ist es wieder heiß.', d: ['Mögen Sie auch Sport?', 'Bis dann!', 'Und wie war Ihr Wochenende?'], s: 'Es ist Sommer, 35 Grad. Sie sprechen mit dem Hausmeister über das Wetter.', sa: 'الوقت صيف، والحرارة 35 درجة. تتحدّث مع حارس المبنى عن الطقس.' }
  ],

  /* Lückentexte für die Kapitelprüfung: (n:Lösung) im Text, bank = Auswahl für alle Lücken (jedes Wort passt nur an EINE Stelle) */
  texte: [
    {
      titel: 'Toms Arbeitstag', titelAr: 'يوم عمل توم',
      text: 'Tom macht ein (1:Praktikum) bei einer Firma in Köln.\nMorgens fährt er (2:zuerst) den Computer hoch. Dann (3:gibt) er sein Passwort ein.\nUm zehn Uhr macht er eine (4:Pause). Mittags isst er mit den (5:Kollegen) in der Kantine.\nNachmittags schreibt er einen (6:Bericht) und (7:druckt) ihn. Um 17 Uhr fährt er nach (8:Hause).',
      bank: ['Akku', 'Bericht', 'druckt', 'gestern', 'gibt', 'Hause', 'Kollegen', 'Pause', 'Praktikum', 'zuerst']
    },
    {
      titel: 'Small Talk im Büro', titelAr: 'دردشة في المكتب',
      text: 'Frau Kaya: Guten Morgen, Herr Berg! Heute ist es wieder heiß. Das ist (1:schrecklich), oder?\nHerr Berg: Ja. Und wie (2:war) Ihr Wochenende?\nFrau Kaya: Sehr schön. Ich war (3:bei) meiner Schwester in Bonn.\nHerr Berg: Ach, (4:so) ein Zufall! Meine Eltern wohnen auch in Bonn.\nFrau Kaya: Haben Sie heute keine Besprechung?\nHerr Berg: (5:Doch), um zehn Uhr. Ich gehe jetzt zum (6:Chef). (7:Bis) dann!',
      bank: ['bei', 'Bis', 'Chef', 'Doch', 'Konto', 'leer', 'schrecklich', 'so', 'war']
    }
  ]
};
