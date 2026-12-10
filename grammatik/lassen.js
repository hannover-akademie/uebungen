/* Grammatiktrainer – Modul lassen (B1, Einheit 61)
   lassen + Infinitiv: veranlassen, erlauben, nicht stören; Vollverb; Perfekt (Ersatzinfinitiv); Lass uns …; sich lassen (B2) */
window.GR_DATA = window.GR_DATA || {};
window.GR_DATA['lassen'] = {
  id: 'lassen', titel: 'Das Verb lassen', ar: 'الفعل lassen', niveau: 'B1',
  intro: 'الفعل lassen له عدّة معانٍ. مع المصدر يعني غالبًا أنّني لا أفعل الشيء بنفسي، بل يفعله شخص آخر لي، مثل Ich lasse mein Auto reparieren. ويعني أيضًا يسمح، أو يترك شيئًا في مكانه. في Perfekt مع مصدر نقول habe … reparieren lassen.',
  tabVerben: ['🔤', 'تعبيرات مع lassen'],
  tabPraep: ['🧩', 'المعاني'],
  verbenTitel: 'Was lässt man machen?',
  verbenAr: 'أشياء نجعل غيرنا يقوم بها',
  verbenText: 'في العمود الثالث الصيغة في Perfekt. مع المصدر نقول habe … lassen، وبدون مصدر نقول habe … gelassen.',
  verbenSuche: 'Ausdruck suchen … · ابحث عن تعبير',
  praepTitel: 'Die Bedeutungen von lassen',
  praepAr: 'معاني lassen',
  praepSvg: '',
  hoerenInfo: 'استمع إلى النص، وانتبه إلى أشكال lassen المكتوبة بخط عريض. ثم أجب عن الأسئلة.',

  erklaerung: [
    { titel: 'etwas machen lassen', ar: 'أجعل غيري يعمل الشيء', svg: 'lassen',
      text: 'lassen في المكان الثاني والمصدر في آخر الجملة. معناها أنّ شخصًا آخر يقوم بالعمل لي، غالبًا مقابل مال.',
      bsp: [['Ich **lasse** mein Auto **reparieren**.', 'أصلح سيارتي عند الميكانيكي.'],
            ['Sie **lässt** sich die Haare **schneiden**.', 'هي تقصّ شعرها عند الكوافير.'],
            ['Wir **lassen** die Möbel **liefern**.', 'سنطلب توصيل الأثاث.']] },
    { titel: 'erlauben', ar: 'يسمح', svg: '',
      text: 'lassen مع مصدر تعني أيضًا يسمح لشخص أن يفعل شيئًا. الشخص يأتي في Akkusativ.',
      bsp: [['Meine Eltern **lassen** mich abends nicht allein **ausgehen**.', 'أهلي لا يسمحون لي بالخروج وحدي مساءً.'],
            ['**Lässt** du mich mal **fahren**?', 'هل تسمح لي أن أقود؟'],
            ['Der Lehrer **lässt** uns früher **gehen**.', 'المعلّم يسمح لنا بالانصراف مبكّرًا.']] },
    { titel: 'nicht stören', ar: 'يترك (لا يزعج)', svg: '',
      text: 'مع lassen نقول أيضًا اترك شخصًا يفعل شيئًا ولا تزعجه.',
      bsp: [['**Lass** das Baby **schlafen**!', 'اترك الطفل ينام!'],
            ['**Lass** mich in Ruhe!', 'اتركني في حالي!'],
            ['**Lassen** Sie mich bitte **ausreden**.', 'اسمح لي أن أكمل كلامي من فضلك.']] },
    { titel: 'lassen als Vollverb', ar: 'lassen بدون مصدر', svg: '',
      text: 'بدون مصدر تعني lassen يترك شيئًا في مكان، أو يتوقّف عن عمل شيء.',
      bsp: [['Ich **lasse** den Schlüssel zu Hause.', 'أترك المفتاح في البيت.'],
            ['**Lass** das! Das ist gefährlich.', 'توقّف عن هذا! هذا خطير.'],
            ['Er hat das Rauchen **gelassen**.', 'ترك التدخين.']] },
    { titel: 'Lass uns …!', ar: 'هيّا بنا …', svg: '',
      text: 'مع Lass uns أو Lasst uns نقترح شيئًا لنفعله معًا.',
      bsp: [['**Lass** uns ins Kino **gehen**!', 'هيّا نذهب إلى السينما!'],
            ['**Lasst** uns zusammen **kochen**!', 'هيّا نطبخ معًا!'],
            ['**Lass** uns morgen darüber **sprechen**.', 'لنتحدّث عن هذا غدًا.']] },
    { titel: 'Perfekt: Zwei Infinitive', ar: 'Perfekt: مصدران', svg: '',
      text: 'إذا جاء lassen مع مصدر، نقول في Perfekt habe ثم مصدرين في آخر الجملة، ولا نقول gelassen. وبدون مصدر نقول gelassen.',
      bsp: [['Ich **habe** mein Auto **reparieren lassen**.', 'أصلحت سيارتي عند الميكانيكي.'],
            ['Er **hat** sich einen Anzug **machen lassen**.', 'فصّل بدلة.'],
            ['Ich **habe** mein Handy im Bus **gelassen**.', 'تركت هاتفي في الباص.']] },
    { titel: 'sich lassen (B2)', ar: 'يمكن أن …', svg: '',
      text: 'sich lassen مع مصدر معناها يمكن أن يُفعل. هذا الشكل مستواه B2.',
      bsp: [['Das **lässt sich** leicht **erklären**.', 'يمكن شرح هذا بسهولة.'],
            ['Die Tür **lässt sich** nicht **öffnen**.', 'الباب لا يمكن فتحه.']] }
  ],

  tabellen: [
    { titel: 'Konjugation von lassen', ar: 'تصريف lassen',
      kopf: ['Person', 'Präsens', 'Präteritum', 'Perfekt'],
      zeilen: [['ich', '**lasse**', '**ließ**', 'habe … **lassen / gelassen**'], ['du', '**lässt**', '**ließt**', 'hast … **lassen / gelassen**'], ['er / sie / es', '**lässt**', '**ließ**', 'hat … **lassen / gelassen**'], ['wir', '**lassen**', '**ließen**', 'haben … **lassen / gelassen**'], ['ihr', '**lasst**', '**ließt**', 'habt … **lassen / gelassen**'], ['sie / Sie', '**lassen**', '**ließen**', 'haben … **lassen / gelassen**']],
      hinweis: 'مع du و er يتغيّر a إلى ä.' },
    { titel: 'Imperativ', ar: 'صيغة الأمر',
      kopf: ['Person', 'Form', 'Beispiel'],
      zeilen: [['du', '**Lass** …!', 'Lass mich schlafen!'], ['ihr', '**Lasst** …!', 'Lasst uns gehen!'], ['Sie', '**Lassen** Sie …!', 'Lassen Sie mich bitte ausreden!']] },
    { titel: 'Satzbau', ar: 'ترتيب الجملة',
      kopf: ['Position 1', 'Position 2', 'Mittelfeld', 'Ende'],
      zeilen: [['Ich', '**lasse**', 'mein Auto', '**reparieren**.'], ['Ich', '**habe**', 'mein Auto', '**reparieren lassen**.'], ['Ich', '**muss**', 'mein Auto', '**reparieren lassen**.'], ['…, weil', 'ich', 'mein Auto', '**reparieren lasse**.']] }
  ],

  // [Ausdruck, Arabisch, Perfekt, Beispiel, Beispiel AR]
  verben: {
    a1: [
      ['in Ruhe lassen', 'يترك في حاله', 'hat in Ruhe gelassen', '**Lass** mich in Ruhe!', 'اتركني في حالي!'],
      ['zu Hause lassen', 'يترك في البيت', 'hat zu Hause gelassen', 'Ich **lasse** das Auto zu Hause.', 'أترك السيارة في البيت.'],
      ['Lass uns …!', 'هيّا بنا …', '–', '**Lass** uns Tee **trinken**!', 'هيّا نشرب شايًا!'],
      ['schlafen lassen', 'يترك ينام', 'hat schlafen lassen', '**Lass** ihn **schlafen**!', 'اتركه ينام!']
    ],
    a2: [
      ['reparieren lassen', 'يُصلح عند غيره', 'hat reparieren lassen', 'Ich **lasse** die Waschmaschine **reparieren**.', 'أصلح الغسالة عند فنّي.'],
      ['die Haare schneiden lassen', 'يقصّ شعره (عند الحلّاق)', 'hat schneiden lassen', 'Er **lässt** sich die Haare **schneiden**.', 'يقصّ شعره عند الحلّاق.'],
      ['liefern lassen', 'يطلب توصيل', 'hat liefern lassen', 'Wir **lassen** Pizza **liefern**.', 'نطلب توصيل بيتزا.'],
      ['waschen lassen', 'يغسل (عند غيره)', 'hat waschen lassen', 'Ich **lasse** das Auto **waschen**.', 'أغسل السيارة في المغسلة.'],
      ['putzen lassen', 'ينظّف (عند غيره)', 'hat putzen lassen', 'Sie **lässt** die Fenster **putzen**.', 'تطلب تنظيف النوافذ.'],
      ['warten lassen', 'يجعله ينتظر', 'hat warten lassen', 'Entschuldigung, dass ich dich **warten lasse**.', 'آسف أنّي جعلتك تنتظر.'],
      ['liegen lassen', 'ينسى (شيئًا في مكان)', 'hat liegen lassen', 'Ich habe meine Brille **liegen lassen**.', 'نسيت نظّارتي.']
    ],
    b1: [
      ['untersuchen lassen', 'يُجري فحصًا', 'hat untersuchen lassen', 'Du solltest dich **untersuchen lassen**.', 'ينبغي أن تُجري فحصًا.'],
      ['übersetzen lassen', 'يترجم (عند مترجم)', 'hat übersetzen lassen', 'Ich habe mein Zeugnis **übersetzen lassen**.', 'ترجمت شهادتي عند مترجم.'],
      ['beglaubigen lassen', 'يوثّق', 'hat beglaubigen lassen', 'Die Kopie muss man **beglaubigen lassen**.', 'يجب توثيق النسخة.'],
      ['anerkennen lassen', 'يعادل (شهادة)', 'hat anerkennen lassen', 'Sie **lässt** ihr Diplom in Deutschland **anerkennen**.', 'تعادل شهادتها في ألمانيا.'],
      ['impfen lassen', 'يتطعّم', 'hat impfen lassen', 'Wir haben die Kinder **impfen lassen**.', 'طعّمنا الأطفال.'],
      ['sich beraten lassen', 'يستشير', 'hat sich beraten lassen', 'Ich **lasse** mich bei der Verbraucherzentrale **beraten**.', 'أستشير مركز حماية المستهلك.'],
      ['ein Foto machen lassen', 'يتصوّر (عند مصوّر)', 'hat machen lassen', 'Für den Pass **lasse** ich ein Foto **machen**.', 'أتصوّر صورة للجواز.'],
      ['renovieren lassen', 'يجدّد (عند شركة)', 'hat renovieren lassen', 'Der Vermieter **lässt** das Bad **renovieren**.', 'المؤجّر يجدّد الحمّام.'],
      ['kommen lassen', 'يستدعي', 'hat kommen lassen', 'Wir haben einen Handwerker **kommen lassen**.', 'استدعينا حِرفيًّا.'],
      ['ausreden lassen', 'يترك يُكمل كلامه', 'hat ausreden lassen', 'Bitte **lass** mich **ausreden**!', 'اتركني أكمل كلامي من فضلك!'],
      ['fallen lassen', 'يُسقط', 'hat fallen lassen', 'Er hat das Glas **fallen lassen**.', 'أسقط الكوب.'],
      ['sich scheiden lassen', 'يطلّق', 'hat sich scheiden lassen', 'Sie haben sich **scheiden lassen**.', 'تطلّقا.'],
      ['sich etwas einfallen lassen', 'يفكّر في حلّ', 'hat sich einfallen lassen', 'Wir müssen uns etwas **einfallen lassen**.', 'يجب أن نفكّر في حلّ.'],
      ['sich Zeit lassen', 'يأخذ وقته', 'hat sich Zeit gelassen', '**Lass** dir Zeit!', 'خذ وقتك!'],
      ['sich lassen + Infinitiv', 'يمكن أن …', '–', 'Das **lässt sich** ändern. (B2)', 'يمكن تغيير هذا.']
    ]
  },

  // [Bedeutung, Arabisch, Beispiel, Beispiel AR, Symbol, Hinweis]
  praep: [
    ['veranlassen', 'أجعل غيري يعمل الشيء', 'Ich **lasse** mein Fahrrad **reparieren**.', 'أصلح دراجتي عند فنّي.', '🔧', 'lassen + Infinitiv'],
    ['erlauben', 'يسمح', 'Sie **lässt** die Kinder draußen **spielen**.', 'تسمح للأطفال باللعب في الخارج.', '✅', 'lassen + Akk. + Infinitiv'],
    ['nicht stören', 'لا يزعج', '**Lass** ihn doch **schlafen**.', 'اتركه ينام.', '😴', 'lassen + Akk. + Infinitiv'],
    ['an einem Ort lassen', 'يترك في مكان', 'Ich **lasse** die Jacke im Auto.', 'أترك السترة في السيارة.', '🧥', 'Vollverb'],
    ['aufhören', 'يتوقّف عن', '**Lass** das bitte!', 'توقّف عن هذا من فضلك!', '✋', 'Vollverb'],
    ['vorschlagen', 'يقترح', '**Lass** uns gehen!', 'هيّا نذهب!', '👫', 'Lass uns / Lasst uns'],
    ['möglich sein', 'يمكن', 'Das Fenster **lässt sich** nicht **schließen**.', 'النافذة لا يمكن إغلاقها.', '🪟', 'sich lassen (B2)']
  ],
  praepHinweis: 'في الامتحان والحياة اليوميّة نحتاج كثيرًا: übersetzen lassen و beglaubigen lassen و reparieren lassen.',

  uebungen: [
    { id: 'u1', typ: 'mc', titel: 'Wähle die Form von lassen', ar: 'اختر صيغة lassen', niveau: 'B1', items: [
      { s: 'Ich ___ mein Auto in der Werkstatt reparieren.', o: ['lasse', 'lässt', 'lassen'], a: 0, w: 'ich ← lasse.' },
      { s: 'Er ___ sich jeden Monat die Haare schneiden.', o: ['lässt', 'lasst', 'lasse'], a: 0, w: 'er ← lässt.' },
      { s: '___ du mich mal fahren?', o: ['Lässt', 'Lasst', 'Lasse'], a: 0, w: 'du ← lässt.' },
      { s: 'Wir ___ die Möbel liefern.', o: ['lassen', 'lasst', 'lässt'], a: 0, w: 'wir ← lassen.' },
      { s: 'Ihr ___ die Kinder zu lange fernsehen.', o: ['lasst', 'lässt', 'lassen'], a: 0, w: 'ihr ← lasst.' },
      { s: 'Früher ___ mein Vater seine Anzüge machen.', o: ['ließ', 'lässt', 'lassen'], a: 0, w: 'Präteritum ← ließ.' }
    ] },
    { id: 'u2', typ: 'sortieren', titel: 'Was bedeutet lassen hier?', ar: 'ما معنى lassen هنا؟', niveau: 'B1',
      gruppen: ['jemand anderes macht es', 'erlauben / nicht stören', 'Vollverb (ohne Infinitiv)'], items: [
      { s: 'Ich *lasse* meine Zähne untersuchen.', a: 0, w: 'Der Zahnarzt macht es.' },
      { s: 'Die Mutter *lässt* das Kind spielen.', a: 1, w: 'erlauben.' },
      { s: 'Ich *lasse* das Handy zu Hause.', a: 2, w: 'ohne Infinitiv.' },
      { s: 'Wir *lassen* das Bad renovieren.', a: 0, w: 'Eine Firma macht es.' },
      { s: '*Lass* mich bitte ausreden!', a: 1, w: 'nicht stören.' },
      { s: '*Lass* das! Das ist heiß.', a: 2, w: 'aufhören.' },
      { s: 'Er *lässt* sein Zeugnis übersetzen.', a: 0, w: 'Ein Übersetzer macht es.' },
      { s: 'Der Chef *lässt* uns früher gehen.', a: 1, w: 'erlauben.' }
    ] },
    { id: 'u3', typ: 'luecke', titel: 'Selbst machen oder machen lassen?', ar: 'أعمله بنفسي أم أجعل غيري يعمله؟', niveau: 'B1', items: [
      { s: 'Ich kann das Auto nicht selbst reparieren. Ich ___ es reparieren.', a: ['lasse'], w: 'ich ← lasse.' },
      { s: 'Sie schneidet ihre Haare nicht selbst. Sie ___ sie schneiden.', a: ['lässt'], w: 'sie ← lässt.' },
      { s: 'Wir bauen das Haus nicht selbst. Wir ___ es bauen.', a: ['lassen'], w: 'wir ← lassen.' },
      { s: 'Du kannst das Zeugnis nicht selbst übersetzen. Du musst es übersetzen ___.', a: ['lassen'], w: 'Modalverb + Infinitiv + lassen.' },
      { s: 'Ich habe die Wohnung nicht selbst gestrichen. Ich habe sie streichen ___.', a: ['lassen'], w: 'Perfekt: lassen (nicht gelassen).' },
      { s: 'Er näht seinen Anzug nicht selbst. Er ___ ihn nähen.', a: ['lässt'], w: 'er ← lässt.' }
    ] },
    { id: 'u4', typ: 'mc', titel: 'lassen oder gelassen?', ar: 'lassen أم gelassen؟', niveau: 'B1', items: [
      { s: 'Ich habe meine Jacke im Restaurant ___.', o: ['gelassen', 'lassen'], a: 0, w: 'ohne Infinitiv ← gelassen.' },
      { s: 'Ich habe meine Jacke reinigen ___.', o: ['lassen', 'gelassen'], a: 0, w: 'mit Infinitiv ← lassen.' },
      { s: 'Wir haben einen Arzt kommen ___.', o: ['lassen', 'gelassen'], a: 0, w: 'mit Infinitiv ← lassen.' },
      { s: 'Er hat das Rauchen endlich ___.', o: ['gelassen', 'lassen'], a: 0, w: 'Vollverb ← gelassen.' },
      { s: 'Sie hat sich die Haare färben ___.', o: ['lassen', 'gelassen'], a: 0, w: 'mit Infinitiv ← lassen.' },
      { s: 'Hast du die Tür offen ___?', o: ['gelassen', 'lassen'], a: 0, w: 'offen = Adjektiv ← gelassen.' }
    ] },
    { id: 'u5', typ: 'satzbau', titel: 'Bilde Sätze mit lassen', ar: 'رتّب الكلمات', niveau: 'B1', items: [
      { w: ['Ich', 'lasse', 'mein', 'Auto', 'reparieren'], p: '.', alt: [], ar: 'أصلح سيارتي عند الميكانيكي.', g: 'lasse … Infinitiv am Ende.' },
      { w: ['Ich', 'habe', 'mein', 'Zeugnis', 'übersetzen', 'lassen'], p: '.', alt: [], ar: 'ترجمت شهادتي عند مترجم.', g: 'Perfekt: zwei Infinitive.' },
      { w: ['Lass', 'uns', 'ins', 'Kino', 'gehen'], p: '!', alt: [], ar: 'هيّا نذهب إلى السينما!', g: 'Vorschlag.' },
      { w: ['Du', 'solltest', 'dich', 'untersuchen', 'lassen'], p: '.', alt: [], ar: 'ينبغي أن تُجري فحصًا.', g: 'Modalverb + Infinitiv + lassen.' },
      { w: ['Meine', 'Eltern', 'lassen', 'mich', 'nicht', 'allein', 'reisen'], p: '.', alt: [], ar: 'أهلي لا يسمحون لي بالسفر وحدي.', g: 'erlauben.' },
      { w: ['Ich', 'weiß', 'dass', 'er', 'sein', 'Auto', 'waschen', 'lässt'], p: '.', alt: [], ar: 'أعرف أنّه يغسل سيارته في المغسلة.', g: 'Nebensatz: lässt am Ende.' }
    ] },
    { id: 'u6', typ: 'fehler', titel: 'Finde den Fehler', ar: 'اضغط على الكلمة الخطأ', niveau: 'B1', items: [
      { s: 'Er lasst sich die Haare schneiden.', f: 1, k: 'lässt', w: 'er ← lässt.' },
      { s: 'Ich habe mein Auto reparieren gelassen, weil es kaputt war.', f: 5, k: 'lassen,', w: 'mit Infinitiv ← lassen.' },
      { s: 'Ich lasse meinem Fahrrad reparieren.', f: 2, k: 'mein', w: 'das Fahrrad (Akkusativ) ← mein.' },
      { s: 'Ich habe den Schlüssel im Büro lassen und komme nicht rein.', f: 6, k: 'gelassen', w: 'ohne Infinitiv ← gelassen.' },
      { s: 'Lässt uns zusammen kochen!', f: 0, k: 'Lass', w: 'Vorschlag ← Lass uns / Lasst uns.' },
      { s: 'Die Mutter lässt dem Kind spielen.', f: 3, k: 'das', w: 'lassen + Akkusativ.' }
    ] },
    { id: 'u7', typ: 'luecke', titel: 'Ergänze im Perfekt', ar: 'أكمل في Perfekt', niveau: 'B1', items: [
      { s: 'Ich lasse das Bild rahmen. → Ich habe das Bild rahmen ___.', a: ['lassen'], w: 'zwei Infinitive.' },
      { s: 'Er lässt den Koffer im Hotel. → Er hat den Koffer im Hotel ___.', a: ['gelassen'], w: 'Vollverb.' },
      { s: 'Wir lassen uns beraten. → Wir haben uns beraten ___.', a: ['lassen'], w: 'zwei Infinitive.' },
      { s: 'Sie lässt die Kinder impfen. → Sie ___ die Kinder impfen lassen.', a: ['hat'], w: 'Perfekt mit haben.' },
      { s: 'Ich lasse dich nicht allein. → Ich habe dich nicht allein ___.', a: ['gelassen'], w: 'allein = Adjektiv ← gelassen.' },
      { s: 'Du lässt mich warten. → Du hast mich warten ___.', a: ['lassen'], w: 'zwei Infinitive.' }
    ] }
  ],

  hoeren: [
    { id: 'h1', titel: 'Papiere für die Anerkennung', ar: 'أوراق معادلة الشهادة', niveau: 'B1', stimme: 'w',
      saetze: [
        'Ich bin Apothekerin und habe in Kairo studiert.',
        'In Deutschland möchte ich mein Diplom **anerkennen lassen**.',
        'Zuerst **habe** ich alle Zeugnisse von einem Übersetzer **übersetzen lassen**.',
        'Dann **habe** ich die Kopien bei der Stadt **beglaubigen lassen**.',
        'Ich **habe** mich auch bei einer Beratungsstelle **beraten lassen**, weil das Verfahren kompliziert ist.',
        'Leider **habe** ich einmal einen Ordner mit Papieren im Bus **liegen lassen**.',
        'Zum Glück hat ihn ein netter Mann beim Fundbüro abgegeben.',
        'Jetzt warte ich auf die Antwort, und ich **lasse** mich nicht entmutigen.'
      ],
      fragen: [
        { s: 'Was ist die Frau von Beruf?', o: ['Apothekerin', 'Ärztin', 'Lehrerin'], a: 0, w: 'Ich bin Apothekerin.' },
        { s: 'Wer hat die Zeugnisse übersetzt?', o: ['ein Übersetzer', 'sie selbst', 'ihr Mann'], a: 0, w: 'von einem Übersetzer.' },
        { s: 'Wo hat sie die Kopien beglaubigen lassen?', o: ['bei der Stadt', 'bei der Botschaft', 'bei der Bank'], a: 0, w: 'bei der Stadt.' },
        { s: 'Was ist mit dem Ordner passiert?', o: ['Sie hat ihn im Bus liegen lassen.', 'Sie hat ihn verkauft.', 'Er ist verbrannt.'], a: 0, w: 'im Bus liegen lassen.' }
      ] },
    { id: 'h2', titel: 'Samstag ist Erledigungstag', ar: 'السبت يوم إنجاز المهام', niveau: 'B1', stimme: 'm',
      saetze: [
        'Am Samstag habe ich immer viel zu tun.',
        'Morgens bringe ich das Auto in die Werkstatt und **lasse** die Reifen **wechseln**.',
        'Danach gehe ich zum Friseur und **lasse** mir die Haare **schneiden**.',
        'Meine Frau **lässt** inzwischen ihre Brille beim Optiker **reparieren**.',
        'Mittags kochen wir nicht, sondern wir **lassen** uns Essen **liefern**.',
        'Am Nachmittag wollen die Kinder in den Park, und wir **lassen** sie eine Stunde **spielen**.',
        'Abends sage ich zu meiner Frau: **Lass** uns einen Film **anschauen**!',
        'Aber meistens **lässt** mich die Müdigkeit nicht lange wach bleiben.'
      ],
      fragen: [
        { s: 'Was lässt er in der Werkstatt machen?', o: ['die Reifen wechseln', 'das Auto waschen', 'die Bremsen prüfen'], a: 0, w: 'die Reifen wechseln.' },
        { s: 'Was lässt seine Frau reparieren?', o: ['ihre Brille', 'ihr Handy', 'ihre Uhr'], a: 0, w: 'ihre Brille.' },
        { s: 'Was machen sie mittags?', o: ['Sie lassen sich Essen liefern.', 'Sie kochen zusammen.', 'Sie gehen ins Restaurant.'], a: 0, w: 'Essen liefern.' },
        { s: 'Wie lange spielen die Kinder im Park?', o: ['eine Stunde', 'zwei Stunden', 'den ganzen Nachmittag'], a: 0, w: 'eine Stunde.' }
      ] }
  ],

  test: [
    { typ: 'mc', s: 'Er ___ sein Auto waschen.', o: ['lässt', 'lasst', 'lasse'], a: 0, w: 'er ← lässt.' },
    { typ: 'mc', s: 'Ich habe meine Uhr reparieren ___.', o: ['lassen', 'gelassen', 'gelasst'], a: 0, w: 'zwei Infinitive.' },
    { typ: 'mc', s: 'Ich habe meinen Schirm im Zug ___.', o: ['gelassen', 'lassen', 'gelässt'], a: 0, w: 'Vollverb.' },
    { typ: 'mc', s: '___ uns ins Café gehen!', o: ['Lass', 'Lässt', 'Lasse'], a: 0, w: 'Lass uns …' },
    { typ: 'mc', s: 'Die Eltern ___ die Kinder lange aufbleiben.', o: ['lassen', 'lässt', 'lasst'], a: 0, w: 'Plural ← lassen.' },
    { typ: 'mc', s: '„Ich lasse mir die Haare schneiden.“ Wer schneidet?', o: ['der Friseur', 'ich', 'meine Mutter'], a: 0, w: 'Jemand anderes macht es.' },
    { typ: 'mc', s: 'Lassen Sie mich bitte ___!', o: ['ausreden', 'auszureden', 'ausgeredet'], a: 0, w: 'Infinitiv ohne zu.' },
    { typ: 'mc', s: 'Du solltest dich vom Arzt untersuchen ___.', o: ['lassen', 'gelassen', 'zu lassen'], a: 0, w: 'Modalverb + Infinitiv.' },
    { typ: 'mc', s: 'Früher ___ er sich jeden Tag rasieren.', o: ['ließ', 'lässt', 'lasste'], a: 0, w: 'Präteritum ← ließ.' },
    { typ: 'mc', s: 'Ihr ___ mich nie ausschlafen!', o: ['lasst', 'lässt', 'lassen'], a: 0, w: 'ihr ← lasst.' },
    { typ: 'mc', s: 'Das Fenster lässt sich nicht ___. (B2)', o: ['öffnen', 'zu öffnen', 'geöffnet'], a: 0, w: 'sich lassen + Infinitiv.' },
    { typ: 'mc', s: 'Ich weiß, dass sie ihr Kleid ändern ___.', o: ['lässt', 'lassen', 'gelassen'], a: 0, w: 'Nebensatz.' },
    { typ: 'luecke', s: 'Ich ___ meine Zähne kontrollieren.', a: ['lasse'], w: 'ich ← lasse.' },
    { typ: 'luecke', s: 'Sie ___ sich ein Kleid nähen.', a: ['lässt'], w: 'sie (Sg.) ← lässt.' },
    { typ: 'luecke', s: 'Wir haben die Küche renovieren ___.', a: ['lassen'], w: 'zwei Infinitive.' },
    { typ: 'luecke', s: 'Er hat seinen Ausweis zu Hause ___.', a: ['gelassen'], w: 'Vollverb.' },
    { typ: 'luecke', s: '___ mich bitte in Ruhe! (du)', a: ['Lass'], w: 'Imperativ du ← Lass.' },
    { typ: 'luecke', s: '___ uns zusammen lernen! (ihr)', a: ['Lasst'], w: 'Imperativ ihr ← Lasst.' },
    { typ: 'luecke', s: 'Ich muss meinen Pass verlängern ___.', a: ['lassen'], w: 'Modalverb + Infinitiv + lassen.' },
    { typ: 'luecke', s: '___ du mich bitte durch? (lassen)', a: ['Lässt'], w: 'du ← lässt.' }
  ]
};
