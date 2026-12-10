/* DTZ – Hören Teil 1–4 (Modell 1). Eigene Texte im Prüfungsformat. Jeder Text wird nur einmal gehört. */
(window.HA_PRUEFUNG.teile).push(
  // ================================================================== HÖREN TEIL 1
  {
    id: 'h1', modul: 'Hören', nr: 1, ic: '🎧', farbe: 'h',
    name: 'Ansagen am Telefon und per Lautsprecher', name_ar: 'رسائل الهاتف والإعلانات بمكبّر الصوت',
    dauer: 'circa 5 Minuten', umfang: '4 Ansagen + Beispiel · 1× hören', punkte: '4 Punkte (1 je Aufgabe)',
    was: 'تسمع رسائل قصيرة على الهاتف (من عيادة، أو مكتب، أو إدارة البيت) أو إعلانات بمكبّر الصوت (في المحطة أو المركز التجاري). كل نص تسمعه مرة واحدة فقط. لكل نص سؤال: ماذا يجب أن يفعل الشخص؟ أين؟ متى؟ وتختار a أو b أو c.',
    bewertung: [['Aufgaben 1–4', 'الأسئلة 1–4', 'كل إجابة صحيحة = نقطة واحدة.', 4]],
    bewertung_hinweis: 'كل نصوص الاستماع في DTZ تُسمع مرة واحدة فقط. لذلك قراءة السؤال قبل الاستماع هي أهم خطوة.',
    schritte: [
      ['اقرأ السؤال والخيارات الثلاثة قبل الاستماع', 'Was soll Herr Haddad machen? ← انتبه إلى ما يُطلب منه، لا إلى كل ما يُقال.'],
      ['استمع إلى الطلب', 'الجمل المهمة تبدأ غالبًا بـ: Bitte … · Sie müssen … · Rufen Sie … an.'],
      ['انتبه إلى التغيير', 'غالبًا يُذكر شيء أولًا ثم يتغير: «Gleis 5 … fällt aus … Gleis 8».'],
      ['قرّر فورًا', 'لا وقت للتفكير الطويل. ضع علامتك بعد النص مباشرة.']
    ],
    zeitplan: [['10 Sek.', 'قراءة السؤال'], ['≈ 40 Sek.', 'الاستماع'], ['5 Sek.', 'العلامة']],
    fallen: [
      'الخيار الخاطئ يذكر شيئًا سمعته فعلًا، لكنه ليس المطلوب (مثلًا Gleis 5 بدل Gleis 8).',
      'الأرقام في الهاتف: «Drücken Sie die Eins» (اضغط 1).',
      'سماع الجملة الأولى فقط: المعلومة المهمة تأتي غالبًا في النهاية.'
    ],
    redemittel: [
      { t: 'Typisch in Ansagen · عبارات الإعلانات', r: [['Bitte rufen Sie uns zurück.', 'اتصلوا بنا من فضلكم.'], ['Drücken Sie bitte die Eins.', 'اضغطوا على الرقم 1 من فضلكم.'], ['Der Zug fällt aus.', 'القطار أُلغي.'], ['Ihre Fahrkarte gilt auch …', 'تذكرتكم صالحة أيضًا …'], ['Wir müssen Ihren Termin absagen.', 'يجب أن نلغي موعدكم.']] }
    ],
    aufgabe: {
      anweisung: 'Sie hören Ansagen am Telefon oder per Lautsprecher. Zu jedem Text gibt es eine Aufgabe.\nSie hören jeden Text einmal. Markieren Sie die richtige Antwort a, b oder c.',
      texte: [
        { titel: 'Beispiel', max: 1, lines: [{ s: 'w', t: 'Guten Tag, Frau Yilmaz, hier ist die Praxis Dr. Hoffmann. Leider ist Frau Dr. Hoffmann morgen krank. Deshalb müssen wir Ihren Termin um zehn Uhr absagen. Bitte rufen Sie uns an, damit wir einen neuen Termin finden. Vielen Dank.' }],
          beispiel: { nr: 0, typ: 'abc', t: 'Was soll Frau Yilmaz tun?', o: ['Morgen um 10 Uhr in die Praxis kommen.', 'In der Praxis anrufen.', 'Zu einem anderen Arzt gehen.'], l: 1 },
          items: [] },
        { titel: 'Text 1', max: 1, lines: [{ s: 'm', t: 'Achtung am Gleis fünf. Der Regionalexpress nach Hannover, planmäßige Abfahrt vierzehn Uhr zwölf, fällt heute leider aus. Reisende nach Hannover nehmen bitte den Intercity um vierzehn Uhr dreißig von Gleis acht. Ihre Fahrkarte gilt auch in diesem Zug.' }],
          items: [{ nr: 1, typ: 'abc', t: 'Was sollen die Reisenden nach Hannover tun?', o: ['Am Gleis 5 warten.', 'Zum Gleis 8 gehen.', 'Eine neue Fahrkarte kaufen.'], l: 1, ar: '„nehmen bitte den Intercity … von Gleis acht“. والتذكرة صالحة، فلا داعي لتذكرة جديدة.' }] },
        { titel: 'Text 2', max: 1, lines: [{ s: 'w', t: 'Herzlich willkommen beim Jobcenter Hannover-Mitte. Im Moment sind leider alle Leitungen besetzt. Wenn Sie einen Termin verschieben möchten, drücken Sie bitte die Eins. Für Fragen zu Ihrem Geld drücken Sie bitte die Zwei. Ihre Unterlagen können Sie auch jederzeit in unseren Briefkasten am Eingang werfen.' }],
          items: [{ nr: 2, typ: 'abc', t: 'Sie möchten Ihren Termin verschieben. Was müssen Sie tun?', o: ['Die Eins drücken.', 'Die Zwei drücken.', 'Einen Brief in den Briefkasten werfen.'], l: 0, ar: '„Wenn Sie einen Termin verschieben möchten, drücken Sie bitte die Eins.“' }] },
        { titel: 'Text 3', max: 1, lines: [{ s: 'w', t: 'Liebe Kundinnen und Kunden, nur noch heute: In unserer Spielwarenabteilung im dritten Stock bekommen Sie alle Puzzles und Brettspiele zum halben Preis. Und für unsere kleinen Gäste: Um sechzehn Uhr liest unsere Kollegin in der Kinderecke im Erdgeschoss eine Geschichte vor.' }],
          items: [{ nr: 3, typ: 'abc', t: 'Wo kann man heute Spiele günstiger kaufen?', o: ['Im Erdgeschoss.', 'In der Kinderecke.', 'Im dritten Stock.'], l: 2, ar: '„In unserer Spielwarenabteilung im dritten Stock … zum halben Preis“. في الطابق الأرضي قراءة قصة فقط.' }] },
        { titel: 'Text 4', max: 1, lines: [{ s: 'm', t: 'Guten Tag, Herr Haddad, hier ist Krüger von der Hausverwaltung. Morgen zwischen acht und zwölf Uhr kommt der Techniker, um die Heizung in Ihrer Wohnung zu prüfen. Wenn Sie nicht zu Hause sind, geben Sie Ihren Schlüssel bitte heute noch bei Ihrer Nachbarin, Frau Lindner, ab. Danke schön.' }],
          items: [{ nr: 4, typ: 'abc', t: 'Was soll Herr Haddad tun, wenn er morgen nicht zu Hause ist?', o: ['Den Techniker anrufen.', 'Seinen Schlüssel bei der Nachbarin abgeben.', 'Zur Hausverwaltung gehen.'], l: 1, ar: '„geben Sie Ihren Schlüssel bitte heute noch bei Ihrer Nachbarin … ab“.' }] }
      ]
    }
  },

  // ================================================================== HÖREN TEIL 2
  {
    id: 'h2', modul: 'Hören', nr: 2, ic: '🎧', farbe: 'h',
    name: 'Ansagen im Radio', name_ar: 'إعلانات ومعلومات من الراديو',
    dauer: 'circa 5 Minuten', umfang: '5 Radiotexte · 1× hören', punkte: '5 Punkte (1 je Aufgabe)',
    was: 'تسمع خمس معلومات قصيرة من الراديو: النشرة الجوية، وأخبار المرور (هذان دائمًا موجودان)، ونصائح عن برامج أو فعاليات، وأخبارًا قصيرة. كل نص مرة واحدة فقط. لكل نص سؤال أو بداية جملة مع ثلاثة خيارات.',
    bewertung: [['Aufgaben 5–9', 'الأسئلة 5–9', 'كل إجابة صحيحة = نقطة واحدة.', 5]],
    bewertung_hinweis: 'في هذا الجزء لا يوجد مثال. ابدأ بقراءة السؤال 5 مباشرة.',
    schritte: [
      ['اقرأ السؤال: عمّ يسأل بالضبط؟', 'Wie wird das Wetter heute Nachmittag? ← ليس الصباح، وليس الغد.'],
      ['انتبه إلى الوقت والمكان', 'النشرة الجوية تتحدث عن اليوم والغد، وأخبار المرور عن أكثر من شارع.'],
      ['ابحث عن الكلمة البديلة', 'في الراديو: «wegen Bauarbeiten gesperrt» ← في الخيار: «Dort wird gebaut».'],
      ['قرّر واقرأ السؤال التالي', 'بين النصوص وقت قصير فقط.']
    ],
    zeitplan: [['10 Sek.', 'قراءة السؤال'], ['≈ 30 Sek.', 'الاستماع'], ['5 Sek.', 'العلامة']],
    fallen: [
      'النشرة الجوية: الخلط بين «heute Vormittag» و«heute Nachmittag» و«morgen».',
      'أخبار المرور: الخيار الخاطئ يذكر شارعًا آخر أو مشكلة أخرى من النص نفسه.',
      'الكلمات المختلفة بالمعنى نفسه: «mit Bus und Bahn» = «mit öffentlichen Verkehrsmitteln».'
    ],
    redemittel: [
      { t: 'Wetter und Verkehr · الطقس والمرور', r: [['Es bleibt trocken.', 'يبقى الجو جافًّا.'], ['Am Nachmittag ziehen Wolken auf.', 'بعد الظهر تأتي الغيوم.'], ['Es kommt zu Staus.', 'يحدث ازدحام.'], ['Die Straße ist gesperrt.', 'الشارع مغلق.'], ['Bitte fahren Sie über …', 'من فضلكم اسلكوا طريق …']] }
    ],
    aufgabe: {
      anweisung: 'Sie hören Ansagen aus dem Radio. Zu jedem Text gibt es eine Aufgabe.\nSie hören jeden Text einmal. Markieren Sie die richtige Antwort a, b oder c.',
      texte: [
        { titel: 'Text 5', max: 1, lines: [{ s: 'w', t: 'Und nun das Wetter für Niedersachsen. Heute Vormittag ist es noch freundlich und trocken. Am Nachmittag ziehen von Westen Wolken auf, und es beginnt zu regnen. Die Temperaturen liegen bei zwölf bis vierzehn Grad. Morgen bleibt es den ganzen Tag nass und windig.' }],
          items: [{ nr: 5, typ: 'abc', t: 'Wie wird das Wetter heute Nachmittag?', o: ['Sonnig und trocken.', 'Es regnet.', 'Es ist den ganzen Tag windig.'], l: 1, ar: '„Am Nachmittag … beginnt zu regnen“. الجو الجاف في الصباح فقط، والريح غدًا.' }] },
        { titel: 'Text 6', max: 1, lines: [{ s: 'm', t: 'Die Verkehrsmeldungen. Auf der A7 zwischen Hannover-Süd und Laatzen gibt es nach einem Unfall fünf Kilometer Stau. In der Innenstadt ist die Marienstraße wegen Bauarbeiten noch bis Freitag gesperrt. Bitte fahren Sie über die Hildesheimer Straße.' }],
          items: [{ nr: 6, typ: 'abc', t: 'Was ist in der Marienstraße los?', o: ['Dort hat es einen Unfall gegeben.', 'Dort wird gebaut.', 'Dort gibt es fünf Kilometer Stau.'], l: 1, ar: '„wegen Bauarbeiten … gesperrt“ = أعمال بناء. الحادث والزحام على الطريق السريع A7.' }] },
        { titel: 'Text 7', max: 1, lines: [{ s: 'w', t: 'Und hier noch unser Tipp für heute Abend: Um zwanzig Uhr fünfzehn sprechen wir in der Sendung „Rat am Telefon“ über das Thema Miete. Haben Sie Probleme mit Ihrem Vermieter? Dann rufen Sie während der Sendung an. Eine Rechtsanwältin beantwortet Ihre Fragen – natürlich kostenlos.' }],
          items: [{ nr: 7, typ: 'abc', t: 'Was können die Hörerinnen und Hörer heute Abend machen?', o: ['Eine Wohnung gewinnen.', 'Kostenlos Fragen zur Miete stellen.', 'Eine Anwältin in ihrem Büro besuchen.'], l: 1, ar: '„rufen Sie während der Sendung an … beantwortet Ihre Fragen – natürlich kostenlos“.' }] },
        { titel: 'Text 8', max: 1, lines: [{ s: 'm', t: 'Am Samstag feiert der Stadtteil Linden sein großes Sommerfest. Von elf bis achtzehn Uhr gibt es auf dem Lindener Marktplatz Musik, Essen aus vielen Ländern und ein Programm für Kinder. Der Eintritt ist frei. Weil es nur wenige Parkplätze gibt, bitten die Veranstalter alle Gäste, mit Bus und Bahn zu kommen.' }],
          items: [{ nr: 8, typ: 'abc', t: 'Die Veranstalter bitten die Gäste, …', o: ['mit öffentlichen Verkehrsmitteln zu kommen.', 'Essen mitzubringen.', 'Eintritt zu bezahlen.'], l: 0, ar: '„mit Bus und Bahn zu kommen“ = بالمواصلات العامة. والدخول مجاني.' }] },
        { titel: 'Text 9', max: 1, lines: [{ s: 'w', t: 'Gesundheit. Die Grippesaison hat begonnen. Ärztinnen und Ärzte empfehlen vor allem Menschen über sechzig und Menschen mit chronischen Krankheiten, sich jetzt impfen zu lassen. Die Impfung bekommt man beim Hausarzt. Die Krankenkassen bezahlen sie.' }],
          items: [{ nr: 9, typ: 'abc', t: 'Wer soll sich besonders impfen lassen?', o: ['Alle Kinder.', 'Ältere und chronisch kranke Menschen.', 'Nur Ärztinnen und Ärzte.'], l: 1, ar: '„vor allem Menschen über sechzig und Menschen mit chronischen Krankheiten“.' }] }
      ]
    }
  },

  // ================================================================== HÖREN TEIL 3
  {
    id: 'h3', modul: 'Hören', nr: 3, ic: '🎧', farbe: 'h',
    name: 'Gespräche im Alltag', name_ar: 'محادثات من الحياة اليومية',
    dauer: 'circa 6 Minuten', umfang: '4 Gespräche + Beispiel · 8 Aufgaben · 1× hören', punkte: '8 Punkte (1 je Aufgabe)',
    was: 'تسمع أربع محادثات قصيرة (مع الجيران، في المدرسة، في العمل، في مكتب رسمي، في الصيدلية …). كل محادثة مرة واحدة فقط. لكل محادثة سؤالان: الأول «صحيح أم خطأ؟» عن الموقف العام، والثاني a أو b أو c عن تفصيل.',
    bewertung: [['Aufgaben 10–17', 'الأسئلة 10–17', 'كل إجابة صحيحة = نقطة واحدة.', 8]],
    bewertung_hinweis: 'هذا أكبر جزء في الاستماع: 8 من 20 نقطة.',
    schritte: [
      ['اقرأ السؤالين لكل محادثة قبل الاستماع', 'السؤال الأول عن الموقف: لماذا يتصل؟ ماذا يريد؟ والثاني عن تفصيل: متى؟ ماذا يفعل؟'],
      ['حدّد الموقف في الجمل الأولى', 'مَن يتكلم؟ أين هما؟ ما المشكلة؟ ← هذا يكفي غالبًا للسؤال الأول.'],
      ['انتبه إلى التغييرات في المحادثة', '«Donnerstag … geht nicht … Freitag um 14 Uhr» ← الموعد النهائي هو المهم.'],
      ['أجب عن السؤالين قبل المحادثة التالية', 'لا تبقَ في محادثة فائتة.']
    ],
    zeitplan: [['20 Sek.', 'قراءة السؤالين'], ['≈ 50 Sek.', 'الاستماع'], ['10 Sek.', 'العلامة']],
    fallen: [
      'الاتفاق النهائي هو المهم، لا الاقتراح الأول.',
      'الخلط بين الأشخاص: مَن يعمل يوم الأحد؟ مَن يذهب إلى حديقة الحيوان؟',
      'جملة Richtig/Falsch تشبه المحادثة، لكن فيها تفصيل خاطئ (مثلًا «krank» بدل «Hausaufgaben»).'
    ],
    redemittel: [
      { t: 'Im Gespräch · في المحادثة', r: [['Haben Sie kurz Zeit?', 'هل عندك وقت قصير؟'], ['Ginge es auch am Freitag?', 'هل يمكن يوم الجمعة أيضًا؟'], ['Könntest du mit mir tauschen?', 'هل يمكنك أن تتبادل معي؟'], ['Das habe ich leider vergessen.', 'نسيت ذلك للأسف.'], ['Wenn es nicht besser wird, …', 'إذا لم يتحسن …']] }
    ],
    aufgabe: {
      anweisung: 'Sie hören vier Gespräche. Zu jedem Gespräch gibt es zwei Aufgaben.\nSie hören jedes Gespräch einmal. Ist die Aussage richtig oder falsch? Welche Antwort (a, b oder c) passt?',
      texte: [
        { titel: 'Beispiel', max: 1, lines: [
          { s: 'w', n: 'Frau Becker', t: 'Hallo, Herr Saleh! Gut, dass ich Sie treffe. Der Paketbote hat heute Vormittag ein Paket für Sie bei mir abgegeben.' },
          { s: 'm', n: 'Herr Saleh', t: 'Oh, vielen Dank, Frau Becker! Darauf warte ich schon seit Tagen. Kann ich es gleich mitnehmen?' },
          { s: 'w', n: 'Frau Becker', t: 'Leider nicht, ich muss jetzt zum Arzt. Aber heute Abend ab sieben bin ich wieder zu Hause. Kommen Sie einfach vorbei.' },
          { s: 'm', n: 'Herr Saleh', t: 'Prima, dann klingle ich heute Abend bei Ihnen.' }
        ], beispiel: [
          { nr: 0, typ: 'rf', t: 'Frau Becker hat ein Paket für Herrn Saleh angenommen.', l: 'R' },
          { nr: 0, typ: 'abc', t: 'Wann holt Herr Saleh das Paket ab?', o: ['Heute Abend.', 'Morgen Vormittag.', 'Am Wochenende.'], l: 0 }
        ], items: [] },
        { titel: 'Gespräch 1', max: 1, lines: [
          { s: 'w', n: 'Frau Schulz', t: 'Guten Tag, Herr Mansour, hier ist Frau Schulz, die Klassenlehrerin von Omar. Haben Sie kurz Zeit?' },
          { s: 'm', n: 'Herr Mansour', t: 'Ja, natürlich. Ist etwas passiert?' },
          { s: 'w', n: 'Frau Schulz', t: 'Nein, keine Sorge. Omar ist ein guter Schüler. Aber er hat in den letzten zwei Wochen dreimal seine Hausaufgaben in Mathematik nicht gemacht. Darüber möchte ich gern mit Ihnen sprechen.' },
          { s: 'm', n: 'Herr Mansour', t: 'Das wusste ich nicht. Er sagt immer, dass er keine Hausaufgaben hat. Wann passt es Ihnen?' },
          { s: 'w', n: 'Frau Schulz', t: 'Ich habe am Donnerstag um fünfzehn Uhr Sprechstunde. Geht das bei Ihnen?' },
          { s: 'm', n: 'Herr Mansour', t: 'Am Donnerstag arbeite ich bis sechzehn Uhr. Ginge es auch am Freitag?' },
          { s: 'w', n: 'Frau Schulz', t: 'Ja, am Freitag um vierzehn Uhr bin ich auch in der Schule. Kommen Sie dann bitte in Raum zwölf.' },
          { s: 'm', n: 'Herr Mansour', t: 'Gut, dann komme ich am Freitag um vierzehn Uhr. Vielen Dank für Ihren Anruf.' }
        ], items: [
          { nr: 10, typ: 'rf', t: 'Die Lehrerin ruft an, weil Omar krank ist.', l: 'F', ar: 'تتصل بسبب الواجبات المنزلية في الرياضيات: „dreimal seine Hausaufgaben … nicht gemacht“.' },
          { nr: 11, typ: 'abc', t: 'Wann trifft Herr Mansour die Lehrerin?', o: ['Am Donnerstag um 15 Uhr.', 'Am Freitag um 14 Uhr.', 'Am Freitag um 16 Uhr.'], l: 1, ar: 'الخميس لا يناسبه لأنه يعمل حتى 16. الاتفاق النهائي: الجمعة الساعة 14.' }
        ] },
        { titel: 'Gespräch 2', max: 1, lines: [
          { s: 'm', n: 'Jan', t: 'Hallo, Mariam, hast du einen Moment? Ich habe eine Bitte.' },
          { s: 'w2', n: 'Mariam', t: 'Klar, Jan. Was gibt’s?' },
          { s: 'm', n: 'Jan', t: 'Meine Schwester heiratet am nächsten Samstag, und ich habe Frühschicht. Könntest du vielleicht mit mir tauschen? Ich übernehme dafür deine Spätschicht am Sonntag.' },
          { s: 'w2', n: 'Mariam', t: 'Am Samstag? Hm, eigentlich wollte ich mit meinen Kindern in den Zoo gehen. Aber das können wir auch am Sonntag machen, wenn ich nicht arbeiten muss. Okay, ich mache es.' },
          { s: 'm', n: 'Jan', t: 'Danke, du bist super! Ich sage es gleich dem Chef, damit er den Plan ändert.' },
          { s: 'w2', n: 'Mariam', t: 'Gut. Schick mir bitte eine Nachricht, wenn er einverstanden ist.' }
        ], items: [
          { nr: 12, typ: 'rf', t: 'Jan möchte mit Mariam die Schicht tauschen.', l: 'R', ar: '„Könntest du vielleicht mit mir tauschen?“' },
          { nr: 13, typ: 'abc', t: 'Was macht Mariam am Sonntag?', o: ['Sie arbeitet in der Spätschicht.', 'Sie geht mit ihren Kindern in den Zoo.', 'Sie geht zu einer Hochzeit.'], l: 1, ar: 'جان يعمل الوردية المسائية يوم الأحد بدلًا منها، فتذهب هي مع أطفالها إلى حديقة الحيوان يوم الأحد.' }
        ] },
        { titel: 'Gespräch 3', max: 1, lines: [
          { s: 'w', n: 'Mitarbeiterin', t: 'Guten Tag. Was kann ich für Sie tun?' },
          { s: 'm2', n: 'Kunde', t: 'Guten Tag. Ich bin letzte Woche umgezogen und möchte meine neue Adresse anmelden.' },
          { s: 'w', n: 'Mitarbeiterin', t: 'Gern. Haben Sie Ihren Ausweis und die Bestätigung von Ihrem Vermieter dabei?' },
          { s: 'm2', n: 'Kunde', t: 'Den Ausweis habe ich hier. Aber die Bestätigung vom Vermieter … die habe ich leider zu Hause vergessen.' },
          { s: 'w', n: 'Mitarbeiterin', t: 'Ohne die Bestätigung kann ich Sie leider nicht anmelden. Aber Sie können sie online hochladen, dann müssen Sie nicht noch einmal hier warten. Hier ist die Internetadresse.' },
          { s: 'm2', n: 'Kunde', t: 'Ach, das ist praktisch. Dann mache ich das heute Abend. Vielen Dank!' }
        ], items: [
          { nr: 14, typ: 'rf', t: 'Der Mann ist in eine neue Wohnung gezogen.', l: 'R', ar: '„Ich bin letzte Woche umgezogen“ = انتقل إلى شقة جديدة.' },
          { nr: 15, typ: 'abc', t: 'Was soll der Mann mit der Bestätigung machen?', o: ['Sie morgen ins Amt bringen.', 'Sie mit der Post schicken.', 'Sie im Internet hochladen.'], l: 2, ar: '„Sie können sie online hochladen“ = يرفعها على الإنترنت.' }
        ] },
        { titel: 'Gespräch 4', max: 1, lines: [
          { s: 'w', n: 'Apothekerin', t: 'Guten Tag, bitte schön?' },
          { s: 'm2', n: 'Kunde', t: 'Guten Tag. Mein Sohn ist drei Jahre alt und hat seit gestern Husten. Fieber hat er aber nicht. Haben Sie etwas für ihn?' },
          { s: 'w', n: 'Apothekerin', t: 'Ja, hier ist ein pflanzlicher Hustensaft. Er ist schon für Kinder ab zwei Jahren geeignet. Geben Sie ihm dreimal am Tag einen kleinen Löffel, am besten nach dem Essen.' },
          { s: 'm2', n: 'Kunde', t: 'Und wie lange?' },
          { s: 'w', n: 'Apothekerin', t: 'Etwa eine Woche. Wenn der Husten nach drei Tagen nicht besser ist oder Ihr Sohn Fieber bekommt, gehen Sie bitte mit ihm zum Kinderarzt.' },
          { s: 'm2', n: 'Kunde', t: 'Gut, das mache ich. Was kostet der Saft?' },
          { s: 'w', n: 'Apothekerin', t: 'Sieben Euro achtzig.' }
        ], items: [
          { nr: 16, typ: 'rf', t: 'Der Sohn des Mannes hat hohes Fieber.', l: 'F', ar: '„Fieber hat er aber nicht.“ عنده سعال فقط.' },
          { nr: 17, typ: 'abc', t: 'Wann soll der Mann mit seinem Sohn zum Arzt gehen?', o: ['Sofort.', 'Wenn der Husten nach drei Tagen nicht besser ist.', 'Nach einer Woche.'], l: 1, ar: '„Wenn der Husten nach drei Tagen nicht besser ist … zum Kinderarzt“. والأسبوع هو مدة الدواء.' }
        ] }
      ]
    }
  },

  // ================================================================== HÖREN TEIL 4
  {
    id: 'h4', modul: 'Hören', nr: 4, ic: '🎧', farbe: 'h',
    name: 'Meinungen im Radio', name_ar: 'آراء الناس في الراديو',
    dauer: 'circa 5 Minuten', umfang: '3 Aussagen + Beispiel · 6 Sätze · 1× hören', punkte: '3 Punkte (1 je Aufgabe)',
    was: 'تسمع برنامجًا إذاعيًّا يسأل فيه المذيع الناس في الشارع عن رأيهم في موضوع واحد. تسمع أربعة أشخاص (الأول مثال). أمامك ست جمل (a–f)، وتختار لكل شخص الجملة التي تلخّص رأيه. جملة المثال لا تُستخدم مرة أخرى، وجملتان تبقيان دون شخص.',
    bewertung: [['Aufgaben 18–20', 'الأسئلة 18–20', 'كل إجابة صحيحة = نقطة واحدة.', 3]],
    schritte: [
      ['اقرأ الجمل الست قبل الاستماع', 'ما الفكرة في كل جملة؟ «Zeit sparen»، «anprobieren»، «Preise» …'],
      ['استمع إلى الرأي كله', 'الناس يحكون مثالًا أولًا، ثم يقولون رأيهم. الجملة الصحيحة تلخّص الرأي، لا المثال فقط.'],
      ['اختر الجملة واشطبها', 'كل جملة تُستخدم مرة واحدة فقط.'],
      ['انتبه إلى الجملتين الزائدتين', 'قد يذكر الشخص كلمة من جملة زائدة، لكنه لا يقصد ذلك.']
    ],
    zeitplan: [['1 Min.', 'قراءة الجمل'], ['≈ 3 Min.', 'الاستماع'], ['30 Sek.', 'المراجعة']],
    fallen: [
      'اختيار جملة لأن فيها كلمة سمعتها: قارن المعنى كله.',
      'نسيان أن جملة المثال لا تُستخدم مرة أخرى.',
      'الرأي يأتي أحيانًا في آخر جملة: «Das finde ich traurig.»'
    ],
    redemittel: [
      { t: 'Meinungen erkennen · فهم الآراء', r: [['Ich finde es besser, wenn …', 'أجد أنه من الأفضل أن …'], ['Für mich ist wichtig, dass …', 'المهم بالنسبة لي أن …'], ['Das kommt für mich nicht in Frage.', 'هذا غير وارد بالنسبة لي.'], ['Das finde ich schade / traurig.', 'أجد هذا مؤسفًا / محزنًا.']] }
    ],
    aufgabe: {
      anweisung: 'Sie hören drei Meinungen zu einem Thema. Welcher Satz a bis f passt zu welcher Aussage?\nSie hören jede Aussage einmal. Den Satz aus dem Beispiel können Sie nicht mehr verwenden. Zwei Sätze bleiben übrig.',
      kontext: 'Das Radio fragt: Kaufen Sie lieber im Internet oder im Geschäft ein?',
      aussagen: ['Online-Einkaufen spart mir viel Zeit.', 'Im Internet finde ich oft günstigere Preise.', 'Ich möchte Kleidung vor dem Kauf anprobieren.', 'Ich bezahle nicht gern mit meiner Karte im Internet.', 'Ich will die Geschäfte in meiner Nähe unterstützen.', 'Obst und Gemüse kaufe ich am liebsten frisch auf dem Markt.'],
      beispiel_buchstabe: 'a',
      texte: [
        { titel: 'Beispiel', max: 1, lines: [
          { s: 'w', n: 'Moderatorin', t: 'Heute fragen wir in unserer Sendung „Stimmen aus der Stadt“: Kaufen Sie lieber im Internet oder im Geschäft ein? Hier sind die Antworten.' },
          { s: 'm', n: 'Mann', t: 'Ich bestelle fast alles im Internet: Kleidung, Bücher und manchmal sogar Lebensmittel. Ich arbeite viel und habe keine Lust, am Samstag stundenlang durch volle Geschäfte zu laufen. Das Paket kommt nach Hause, und fertig.' }
        ], beispiel: { nr: 0, typ: 'zuord', t: 'Mann', l: 'a' }, items: [] },
        { titel: 'Aussage 18', max: 1, lines: [{ s: 'w2', n: 'Frau', t: 'Kleidung kaufe ich nie im Internet. Ich muss die Sachen anfassen und anziehen, bevor ich sie kaufe. Wenn man online bestellt, passt die Hälfte nicht, und dann muss man alles wieder zurückschicken. Das ist mir zu viel Arbeit.' }],
          items: [{ nr: 18, typ: 'zuord', t: 'Frau', l: 'c', ar: 'c: „Ich muss die Sachen anfassen und anziehen, bevor ich sie kaufe.“' }] },
        { titel: 'Aussage 19', max: 1, lines: [{ s: 'm2', n: 'Mann', t: 'Ich kaufe gern in den kleinen Geschäften in meinem Viertel. Die Verkäuferin in der Bäckerei kennt mich, und im Buchladen bekomme ich gute Tipps. Wenn alle nur noch online bestellen, müssen diese Läden schließen. Das fände ich traurig.' }],
          items: [{ nr: 19, typ: 'zuord', t: 'Mann', l: 'e', ar: 'e: يريد أن تبقى المحلات الصغيرة في حيّه مفتوحة.' }] },
        { titel: 'Aussage 20', max: 1, lines: [{ s: 'w', n: 'Frau', t: 'Bevor ich etwas kaufe, vergleiche ich immer zuerst die Preise im Internet. Ein Fernseher oder ein Handy ist online oft viel billiger. Manchmal spare ich so fünfzig oder hundert Euro, und das ist für unsere Familie viel Geld.' }],
          items: [{ nr: 20, typ: 'zuord', t: 'Frau', l: 'b', ar: 'b: تقارن الأسعار لأن الأجهزة أرخص على الإنترنت.' }] }
      ]
    }
  }
);
