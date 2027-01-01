/* Hannover Sprachakademie – Grammatiktrainer
   grammatik.html            → Übersicht der Module
   grammatik.html?m=akkusativ → Modul: Erklärung · Tabellen · Verben · Präpositionen · Übungen · Hören · Test
   Daten: grammatik/<modul>.js (window.GR_DATA[<modul>]) · Fortschritt nur im Browser (localStorage), keine Ergebnisse an den Server. */
(function () {
  'use strict';
  var CFG = window.HA_CONFIG || {};
  // Themenkatalog nach Niveau (Nummern = Lerneinheiten 1–80; fertige Themen stehen in config.js → grammatik)
  // [id, Titel, Arabisch, Niveau, Nr.]
  var KATALOG = [
    { id: 'a1', ic: 'A1', de: 'A1 · Grundstufe 1', ar: 'المستوى المبتدئ الأول', farbe: '#1a9b8a', themen: [
      ['personalpronomen', 'Personalpronomen', 'الضمائر الشخصية', 'A1', 1],
      ['konjugation-praesens', 'Konjugation Präsens', 'تصريف الفعل في المضارع', 'A1', 2],
      ['sein-haben', 'sein, haben und besondere Verben', 'الفعلان sein و haben وأفعال خاصة', 'A1', 3],
      ['vokalwechsel', 'Verben mit Vokalwechsel', 'أفعال يتغيّر فيها حرف العلّة', 'A1', 4],
      ['modalverben-konjugation', 'Modalverben: Konjugation und Position im Satz', 'الأفعال الناقصة: التصريف والموقع في الجملة', 'A1', 5],
      ['modalverben-gebrauch', 'Modalverben: Gebrauch', 'الأفعال الناقصة: الاستخدام', 'A1', 6],
      ['trennbare-verben', 'Trennbare Verben', 'الأفعال المنفصلة', 'A1', 7],
      ['imperativ', 'Imperativ', 'صيغة الأمر', 'A1', 8],
      ['w-fragen', 'Fragen mit Fragewort', 'أسئلة بأداة استفهام', 'A1', 9],
      ['ja-nein-fragen', 'Ja/Nein-Fragen', 'أسئلة نعم / لا', 'A1', 10],
      ['satzstellung-1', 'Wörter im Satz 1', 'ترتيب الكلمات في الجملة 1', 'A1', 11],
      ['satzstellung-2', 'Wörter im Satz 2', 'ترتيب الكلمات في الجملة 2', 'A1', 12],
      ['plural', 'Nomen: Plural', 'جمع الأسماء', 'A1', 13],
      ['artikel', 'Artikel: definit, indefinit, kein Artikel', 'أداة التعريف والنكرة وبدون أداة', 'A1', 14],
      ['negation', 'Negation', 'النفي', 'A1', 15],
      ['akkusativ', 'Akkusativ', 'حالة المفعول به', 'A1', 16],
      ['dativ', 'Dativ', 'حالة المفعول غير المباشر', 'A1', 17],
      ['possessivartikel', 'Possessivartikel', 'أدوات الملكية', 'A1', 18],
      ['artikel-interrogativ', 'Artikel: interrogativ und demonstrativ', 'أدوات الاستفهام والإشارة (welcher, dieser)', 'A1', 19],
      ['pronomen-akk-dat', 'Personalpronomen: Akkusativ und Dativ', 'الضمائر الشخصية في Akkusativ و Dativ', 'A1', 20],
      ['praeteritum-sein-haben', 'Präteritum: sein und haben', 'الماضي البسيط لـ sein و haben', 'A1', 23],
      ['perfekt-haben', 'Perfekt mit haben', 'الماضي التام مع haben', 'A1', 24],
      ['temporale-praep', 'Temporale Präpositionen', 'حروف جرّ الزمن', 'A1', 30],
      ['praep-dativ', 'Präpositionen mit Dativ', 'حروف الجرّ مع Dativ', 'A1', 31],
      ['praep-akkusativ', 'Präpositionen mit Akkusativ', 'حروف الجرّ مع Akkusativ', 'A1', 32],
      ['wechselpraep-dativ', 'Wechselpräpositionen mit Dativ', 'حروف الجرّ المتغيّرة مع Dativ', 'A1', 33],
      ['komposita', 'Komposita', 'الأسماء المركّبة', 'A1', 45],
      ['zusammengesetzte-verben', 'Zusammengesetzte Verben', 'الأفعال المركّبة', 'A1', 47],
      ['genusregeln', 'Genusregeln', 'قواعد معرفة جنس الاسم', 'A1', 48]
    ] },
    { id: 'a2', ic: 'A2', de: 'A2 · Grundstufe 2', ar: 'المستوى المبتدئ الثاني', farbe: '#2f6fde', themen: [
      ['dativ-akkusativ', 'Verben mit Akkusativ und Dativ', 'أفعال تأخذ مفعولين', 'A2', 21],
      ['verben-dativ', 'Verben mit Dativ', 'أفعال تأخذ Dativ', 'A2', 22],
      ['perfekt-sein', 'Perfekt mit sein', 'الماضي التام مع sein', 'A2', 25],
      ['partizip-perfekt', 'Partizip Perfekt', 'التصريف الثالث (Partizip II)', 'A2', 26],
      ['praeteritum-modalverben', 'Präteritum: Modalverben', 'الماضي البسيط للأفعال الناقصة', 'A2', 27],
      ['zeitengebrauch', 'Zeitengebrauch', 'استخدام الأزمنة', 'A2', 28],
      ['reflexive-verben', 'Reflexive (und reziproke) Verben', 'الأفعال الانعكاسية والتبادلية', 'A2', 29],
      ['wechselpraepositionen', 'Wechselpräpositionen mit Dativ und Akkusativ', 'حروف الجرّ المتغيّرة مع Dativ و Akkusativ', 'A2', 34],
      ['lokale-praep', 'Lokale Präpositionen', 'حروف جرّ المكان', 'A2', 35],
      ['adjektive-nom-akk', 'Adjektive: Nominativ und Akkusativ', 'نهايات الصفات في Nominativ و Akkusativ', 'A2', 36],
      ['adjektive-dativ', 'Adjektive: Nominativ, Akkusativ und Dativ', 'نهايات الصفات في الحالات الثلاث', 'A2', 37],
      ['komparativ', 'Komparativ und Vergleichssätze', 'اسم التفضيل وجمل المقارنة', 'A2', 38],
      ['hauptsaetze-pos0', 'Hauptsätze verbinden (Position 0)', 'ربط الجمل الرئيسية: und, aber, oder, denn', 'A2', 40],
      ['hauptsaetze-pos1', 'Hauptsätze verbinden (Position 1)', 'ربط الجمل الرئيسية: deshalb, trotzdem …', 'A2', 41],
      ['nebensaetze', 'Nebensätze', 'الجمل الفرعية', 'A2', 42],
      ['positionsadverbien', 'Positionsadverbien und Direktionaladverbien', 'ظروف المكان والاتجاه', 'A2', 43],
      ['partikeln', 'Partikeln', 'الكلمات الصغيرة (Partikeln)', 'A2', 44],
      ['wortbildung', 'Aus Wörtern neue Wörter machen', 'تكوين كلمات جديدة', 'A2', 46]
    ] },
    { id: 'b1', ic: 'B1', de: 'B1 · Mittelstufe', ar: 'المستوى المتوسط', farbe: '#b0306a', themen: [
      ['superlativ', 'Superlativ', 'صيغة التفضيل العليا', 'B1', 39],
      ['praeteritum', 'Präteritum', 'الماضي البسيط', 'B1', 49],
      ['plusquamperfekt', 'Plusquamperfekt', 'الماضي الأسبق', 'B1', 50],
      ['reflexivpronomen-dativ', 'Reflexivpronomen im Dativ', 'الضمائر الانعكاسية في Dativ', 'B1', 51],
      ['trennbar-untrennbar', 'Trennbare und untrennbare Verben', 'الأفعال المنفصلة وغير المنفصلة', 'B1', 52],
      ['verben-praep', 'Verben mit Präpositionen', 'أفعال مع حروف جرّ ثابتة', 'B1', 53],
      ['praepositionaladverbien', 'Präpositionaladverbien und -pronomen', 'darauf / worauf …', 'B1', 54],
      ['konjunktiv-2-formen', 'Konjunktiv 2: Formen', 'صيغ Konjunktiv II', 'B1', 55],
      ['konjunktiv-2-gebrauch', 'Konjunktiv 2: Gebrauch', 'استخدام Konjunktiv II', 'B1', 56],
      ['passiv-1', 'Passiv Teil 1', 'المبني للمجهول 1', 'B1', 57],
      ['passiv-2', 'Passiv Teil 2', 'المبني للمجهول 2', 'B1', 58],
      ['futur-1', 'Vermutung und Zukunft mit Futur 1', 'التخمين والمستقبل بـ Futur I', 'B1', 59],
      ['werden', 'Funktionen von werden', 'وظائف الفعل werden', 'B1', 60],
      ['lassen', 'Das Verb lassen', 'الفعل lassen', 'B1', 61],
      ['positionsverben', 'Positions- und Direktionsverben', 'أفعال الوضع والاتجاه (liegen / legen)', 'B1', 62],
      ['genitiv', 'Genitiv', 'حالة الإضافة', 'B1', 63],
      ['n-deklination', 'N-Deklination', 'أسماء مذكّرة تأخذ ‎-(e)n', 'B1', 64],
      ['adjektive-personen', 'Adjektive für Personen als Nomen', 'صفات تُستخدم أسماءً للأشخاص', 'B1', 65],
      ['adjektive-neutral', 'Adjektive als neutrale Nomen', 'صفات كأسماء محايدة (etwas Neues)', 'B1', 66],
      ['indirekte-fragen', 'Indirekte Fragen', 'السؤال غير المباشر', 'B1', 67],
      ['infinitiv-zu', 'Infinitiv mit zu', 'المصدر مع zu', 'B1', 68],
      ['infinitiv-ohne-zu', 'Infinitiv ohne zu', 'المصدر بدون zu', 'B1', 69],
      ['relativsaetze-1', 'Relativsätze 1', 'جمل الصلة 1', 'B1', 70],
      ['relativsaetze-2', 'Relativsätze 2', 'جمل الصلة 2', 'B1', 71],
      ['wenn-als', 'Temporale Nebensätze mit wenn und als', 'جمل الزمن مع wenn و als', 'B1', 72],
      ['temporale-nebensaetze', 'Temporale Nebensätze', 'جمل الزمن (bevor, nachdem, während …)', 'B1', 73],
      ['finalsaetze', 'Finalsätze', 'جمل الغرض (um … zu, damit)', 'B1', 74],
      ['doppelkonnektoren', 'Doppelkonnektoren', 'الروابط المزدوجة', 'B1', 75],
      ['vergleichssaetze', 'Vergleichssätze', 'جمل المقارنة (je … desto)', 'B1', 76],
      ['praep-genitiv', 'Präpositionen mit Genitiv', 'حروف الجرّ مع Genitiv', 'B1', 77],
      ['temporale-praep-2', 'Temporale Präpositionen 2', 'حروف جرّ الزمن 2', 'B1', 78],
      ['adjektivdeklination', 'Adjektivdeklination mit und ohne Artikel', 'نهايات الصفات مع الأداة وبدونها', 'B1', 79],
      ['partizip-1', 'Partizip 1 als Adjektiv', 'اسم الفاعل كصفة', 'B1', 80]
    ] },
    { id: 'b2', ic: 'B2', de: 'B2 · Aufbaustufe', ar: 'المستوى فوق المتوسط', farbe: '#5b3fa8', themen: [] },
    { id: 'c1', ic: 'C1', de: 'C1 · Fortgeschrittene', ar: 'المستوى المتقدّم', farbe: '#12355b', themen: [] }
  ];
  // B2–C1: 88 Kapitel nach „Grammatik aktiv B2/C1“ (Nummer B·1 … B·88); B2 und B2–C1 → Abschnitt B2, nur C1 → Abschnitt C1
  [
    ['b2-verbposition', 'Verbposition in einfachen Sätzen', 'موقع الفعل في الجملة البسيطة', 'B2–C1'],
    ['b2-satzverbindungen', 'Verbposition in Satzverbindungen', 'موقع الفعل في الجمل المركّبة', 'B2'],
    ['b2-objekte', 'Position von Dativ- und Akkusativobjekt', 'ترتيب المفعولين في الجملة', 'B2'],
    ['b2-angaben', 'Position der Angaben im Mittelfeld', 'ترتيب الظروف وسط الجملة', 'B2'],
    ['b2-verbnah', 'Informationen direkt zum Verb', 'معلومات مرتبطة مباشرة بالفعل', 'B2'],
    ['b2-nicht', 'Position von „nicht“', 'موقع أداة النفي nicht', 'B2'],
    ['c1-fokuspartikeln', 'Position von „auch“ und Fokuspartikeln', 'موقع كلمات التركيز مثل auch', 'C1'],
    ['c1-informationsverteilung', 'Informationsverteilung im Satz', 'توزيع المعلومات في الجملة', 'C1'],
    ['b2-konj2-gegenwart', 'Konjunktiv II der Gegenwart: Formen', 'صيغ Konjunktiv II في الحاضر', 'B2'],
    ['b2-konj2-vergangenheit', 'Konjunktiv II der Vergangenheit: Formen', 'صيغ Konjunktiv II في الماضي', 'B2–C1'],
    ['b2-hoeflichkeit', 'Höflichkeit, Vorschläge, Ratschläge und Vorwürfe', 'التهذيب والاقتراح والنصيحة واللوم', 'B2'],
    ['b2-irreale-wuensche', 'Wünsche, irreale Wünsche und irreale Bedingungen', 'الأمنيات والشروط غير الواقعية', 'B2–C1'],
    ['b2-irreale-vergleiche', 'Irreale Vergleiche und irreale Folgen', 'التشبيه غير الواقعي والنتيجة غير الواقعية (als ob)', 'B2–C1'],
    ['b2-passiv-zeiten', 'Passiv in allen Zeiten', 'المبني للمجهول في كل الأزمنة', 'B2–C1'],
    ['b2-passiv-modalverben', 'Passiv mit Modalverben in allen Zeiten', 'المبني للمجهول مع الأفعال الناقصة', 'B2–C1'],
    ['b2-passiv-alternativen', 'Alternativen zum Passiv', 'بدائل المبني للمجهول', 'B2'],
    ['c1-passivbedeutung', 'Formen mit Passivbedeutung', 'صيغ بمعنى المبني للمجهول (Gerundiv)', 'C1'],
    ['c1-passiv-ohne-subjekt', 'Passivsätze ohne Subjekt', 'جمل مبنية للمجهول بلا فاعل', 'C1'],
    ['c1-passiv-moeglich', 'Wann ist Passiv möglich, wann nicht?', 'متى يصحّ المبني للمجهول ومتى لا يصحّ؟', 'C1'],
    ['b2-wechselpraep', 'Wechselpräpositionen', 'حروف الجرّ المتغيّرة', 'B2'],
    ['b2-lokale-praep', 'Oft gebrauchte lokale Präpositionen', 'حروف جرّ المكان الشائعة', 'B2'],
    ['b2-lokale-praep-2', 'Weitere lokale Präpositionen', 'حروف جرّ مكان أخرى', 'B2'],
    ['b2-temporale-praep', 'Die wichtigsten temporalen Präpositionen', 'أهم حروف جرّ الزمن', 'B2'],
    ['b2-temporale-praep-2', 'Weitere temporale Präpositionen', 'حروف جرّ زمن أخرى', 'B2'],
    ['b2-kausale-praep', 'Kausale Präpositionen', 'حروف جرّ السبب', 'B2'],
    ['c1-praep-redewiedergabe', 'Präpositionen der Redewiedergabe und Referenz', 'حروف جرّ النقل والإشارة (laut, zufolge)', 'C1'],
    ['b2-praep-positionen', 'Präpositionen mit verschiedenen Positionen', 'حروف جرّ قبل الاسم وبعده', 'B2–C1'],
    ['c1-sprechende-praep', '„Sprechende“ Präpositionen', 'حروف جرّ ذات معنى خاص (zuliebe, mittels)', 'C1'],
    ['c1-bedeutung-in-an-auf', 'Bedeutungen von in, an, auf, über, unter, vor', 'معاني حروف الجرّ in, an, auf …', 'C1'],
    ['c1-bedeutung-um-bei', 'Bedeutungen von um, bei, von, nach, aus, mit, zu', 'معاني حروف الجرّ um, bei, von …', 'C1'],
    ['b2-verben-kasus', 'Verben mit Nominativ, Akkusativ und Dativ', 'الأفعال وحالات مفعولاتها', 'B2–C1'],
    ['c1-verben-genitiv', 'Verben mit Genitiv', 'أفعال مع Genitiv', 'C1'],
    ['b2-praep-ergaenzungen', 'Verben, Nomen und Adjektive mit Präpositionen', 'أفعال وأسماء وصفات مع حروف جرّ', 'B2'],
    ['b2-feste-praep-akk', 'Verben, Adjektive und Nomen mit festen Präpositionen mit Akkusativ', 'حروف جرّ ثابتة مع Akkusativ', 'B2'],
    ['b2-feste-praep-dat', 'Verben, Adjektive und Nomen mit festen Präpositionen mit Dativ', 'حروف جرّ ثابتة مع Dativ', 'B2'],
    ['b2-vergangenheit-bildung', 'Bildung der Vergangenheitszeiten', 'تكوين أزمنة الماضي', 'B2'],
    ['b2-perfekt-besonders', 'Besondere Perfektformen: Modalverben, sehen, hören, lassen', 'صيغ خاصة للماضي التام', 'B2–C1'],
    ['b2-vergangenheit-gebrauch', 'Gebrauch von Zeiten der Vergangenheit', 'استخدام أزمنة الماضي', 'B2'],
    ['b2-futur', 'Vermutung und Zukunft mit Futur I und II', 'التخمين والمستقبل', 'B2–C1'],
    ['c1-zeiten-ueberblick', 'Überblick über die Zeiten', 'نظرة شاملة على الأزمنة', 'C1'],
    ['b2-modalverben', 'Modalverben in der Grundbedeutung', 'الأفعال الناقصة بمعناها الأساسي', 'B2'],
    ['b2-modal-vermutung', 'Modalverben: Vermutungen über die Gegenwart', 'الأفعال الناقصة للتخمين في الحاضر', 'B2'],
    ['c1-modal-vermutung-verg', 'Modalverben: Vermutungen über die Vergangenheit', 'الأفعال الناقصة للتخمين في الماضي', 'C1'],
    ['b2-lassen', 'Das Verb „lassen“', 'الفعل lassen', 'B2'],
    ['b2-trennbar-1', 'Trennbare und untrennbare Verben 1', 'الأفعال المنفصلة وغير المنفصلة 1', 'B2–C1'],
    ['c1-trennbar-2', 'Trennbare und untrennbare Verben 2', 'الأفعال المنفصلة وغير المنفصلة 2', 'C1'],
    ['b2-genusregeln', 'Genusregeln', 'قواعد معرفة جنس الاسم', 'B2'],
    ['b2-artikelgebrauch', 'Artikelgebrauch', 'استخدام أدوات التعريف والتنكير', 'B2'],
    ['b2-genitiv', 'Genitiv', 'حالة الإضافة', 'B2–C1'],
    ['b2-n-deklination', 'n-Deklination', 'أسماء مذكّرة تأخذ ‎-(e)n', 'B2'],
    ['b2-drei-deklinationen', 'Drei Deklinationen', 'أنواع التصريف الثلاثة', 'B2'],
    ['b2-pronomen-deklination', 'Deklination der Indefinit- und Possessivpronomen', 'تصريف ضمائر النكرة والملكية', 'B2'],
    ['b2-indefinit-personen', 'Indefinitpronomen für Personen', 'ضمائر النكرة للأشخاص (man, jemand)', 'B2–C1'],
    ['b2-indefinit-dinge', 'Indefinitpronomen für Menschen und Dinge', 'ضمائر النكرة للناس والأشياء (beide, beides)', 'B2'],
    ['b2-adjektivdeklination', 'Adjektivdeklination', 'نهايات الصفات', 'B2'],
    ['c1-artikelwoerter-adjektiv', 'Artikelwörter und Adjektivdeklination', 'أدوات الاسم ونهايات الصفات (alle, viele)', 'C1'],
    ['b2-komparation', 'Komparation', 'المقارنة والتفضيل', 'B2–C1'],
    ['b2-partizip-adjektiv', 'Partizip I und II als Adjektiv', 'اسم الفاعل واسم المفعول كصفة', 'B2'],
    ['b2-indirekte-rede', 'Indirekte Rede und Konjunktiv I', 'الكلام المنقول', 'B2'],
    ['b2-indirekte-rede-verg', 'Indirekte Rede – Vergangenheit', 'الكلام المنقول في الماضي', 'B2'],
    ['c1-redewiedergabe', 'Wiedergabe von Aufforderungen, Gerüchten und Selbstaussagen', 'نقل الطلبات والشائعات (sollen, wollen)', 'C1'],
    ['b2-temporale-ns', 'Temporale Nebensätze', 'جمل الزمن', 'B2'],
    ['b2-kausal-konzessiv', 'Kausale und konzessive Nebensätze', 'جمل السبب والاستدراك (weil, obwohl)', 'B2–C1'],
    ['b2-konsekutiv', 'Konsekutive Nebensätze', 'جمل النتيجة (sodass)', 'B2–C1'],
    ['b2-konditional-adversativ', 'Konditionale und adversative Nebensätze', 'جمل الشرط والمقابلة (falls, während)', 'B2–C1'],
    ['b2-modale-ns', 'Modale Nebensätze', 'جمل الطريقة (indem, dadurch dass)', 'B2–C1'],
    ['b2-infinitiv-zu', 'Infinitiv mit und ohne „zu“', 'المصدر مع zu وبدونها', 'B2–C1'],
    ['b2-dass-infinitiv', 'Nebensatz mit „dass“ und Infinitiv mit „zu“', 'جملة dass أم المصدر مع zu؟', 'B2–C1'],
    ['b2-final-modal', 'Finale und modale Infinitiv- und Nebensätze', 'جمل الغرض والطريقة (um … zu, damit)', 'B2'],
    ['b2-relativpronomen', 'Relativpronomen im Nominativ, Akkusativ und Dativ', 'ضمائر الصلة', 'B2'],
    ['b2-relativ-genitiv', 'Relativpronomen im Genitiv', 'ضمائر الصلة في Genitiv (dessen, deren)', 'B2–C1'],
    ['b2-relativ-w', 'Relativpronomen mit w- und „als“', 'ضمائر الصلة المبدوءة بـ w (was, worüber)', 'B2–C1'],
    ['b2-doppelkonnektoren', 'Doppelkonnektoren', 'الروابط المزدوجة', 'B2–C1'],
    ['b2-negation', 'Negationswörter', 'كلمات النفي (nie, nirgends)', 'B2'],
    ['b2-irgend', 'Irgend…', 'كلمات irgend (irgendwer, irgendwo)', 'B2'],
    ['b2-position-direktion', 'Position und Direktion', 'أفعال الوضع والاتجاه (stehen, stellen)', 'B2'],
    ['b2-es', '„Es“', 'استخدامات es', 'B2'],
    ['b2-funktionsverbgefuege-1', 'Funktionsverbgefüge 1', 'تراكيب الاسم والفعل 1', 'B2'],
    ['c1-funktionsverbgefuege-2', 'Funktionsverbgefüge 2', 'تراكيب الاسم والفعل 2', 'C1'],
    ['b2-woerter-da', 'Wörter mit da-', 'كلمات تبدأ بـ da (dabei, dafür)', 'B2'],
    ['b2-modalpartikeln', 'Modalpartikeln', 'كلمات التلوين (doch, ja, mal)', 'B2'],
    ['c1-nominalisierung', 'Nominalisierung', 'تحويل الفعل إلى اسم', 'C1'],
    ['c1-attribute', 'Links- und Rechtsattribute', 'الصفات الموسّعة قبل الاسم وبعده', 'C1'],
    ['c1-pak-temporal', 'Präposition – Adverb – Konnektor 1: temporal', 'حرف جرّ أم ظرف أم رابط؟ 1: الزمن', 'C1'],
    ['c1-pak-kausal', 'Präposition – Adverb – Konnektor 2: kausal, konsekutiv, konzessiv, adversativ', 'حرف جرّ أم ظرف أم رابط؟ 2: السبب والنتيجة', 'C1'],
    ['c1-pak-modal', 'Präposition – Adverb – Konnektor 3: modal, konditional, final', 'حرف جرّ أم ظرف أم رابط؟ 3: الطريقة والشرط والغرض', 'C1'],
    ['b2-kommaregeln', 'Kommaregeln', 'قواعد الفاصلة', 'B2'],
    ['c1-muendliche-sprache', 'Besondere Formen der mündlichen Sprache', 'خصائص اللغة المنطوقة', 'C1']
  ].forEach(function (t, i) {
    t.push('B·' + (i + 1));
    KATALOG[t[3] === 'C1' ? 4 : 3].themen.push(t);
  });
  var FERTIG = CFG.grammatik || [];
  var app = document.getElementById('app');
  var M = new URLSearchParams(location.search).get('m');
  if (M && (FERTIG.indexOf(M) < 0 || !/^[a-z0-9-]+$/.test(M))) M = null;

  // ---------- Hilfsfunktionen ----------
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function btn(cls, text, fn) { var b = el('button', cls, text); b.type = 'button'; if (fn) b.onclick = fn; return b; }
  function ar(tag, cls, text) { var e = el(tag, (cls ? cls + ' ' : '') + 'ar', text); e.dir = 'rtl'; return e; }
  function leeren(e) { while (e.firstChild) e.removeChild(e.firstChild); }
  function mischen(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // Markierungen → DOM: [m:…] [f:…] [n:…] [p:…] **…** *…*
  function txt(s, tag, cls) {
    var e = el(tag || 'span', cls), re = /\[(m|f|n|p):([^\]]+)\]|\*\*([^*]+)\*\*|\*([^*]+)\*/g, last = 0, m;
    s = String(s);
    while ((m = re.exec(s))) {
      if (m.index > last) e.appendChild(document.createTextNode(s.slice(last, m.index)));
      if (m[1]) e.appendChild(el('span', 'g-' + m[1], m[2]));
      else if (m[3]) e.appendChild(el('strong', 'g-hl', m[3]));
      else e.appendChild(el('mark', 'g-mark', m[4]));
      last = re.lastIndex;
    }
    if (last < s.length) e.appendChild(document.createTextNode(s.slice(last)));
    return e;
  }
  function rein(s) { return String(s).replace(/\[(?:m|f|n|p):([^\]]+)\]/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1'); }

  // ---------- Fortschritt ----------
  var KEY = 'ha_gr_v1';
  var S = (function () { try { var j = JSON.parse(localStorage.getItem(KEY) || '{}'); return j && typeof j === 'object' ? j : {}; } catch (e) { return {}; } })();
  function best(mod, id) { return (S[mod] || {})[id]; }
  function merken(mod, id, p) {
    S[mod] = S[mod] || {}; if (!(S[mod][id] >= p)) S[mod][id] = p;
    var d = new Date(), h = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    S._tage = S._tage || {}; S._tage[h] = (S._tage[h] || 0) + 1;   // Lerntage für die Serie 🔥 (lernstand.html)
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  }

  // ---------- Sprachausgabe ----------
  var synth = window.speechSynthesis, stimmen = [];
  function stimmenLaden() {
    if (!synth) return;
    var vs = synth.getVoices().filter(function (v) { return /^de([-_]|$)/i.test(v.lang); });
    function r(v) { return (/natural|online|neural|premium|enhanced|google/i.test(v.name) ? 0 : 1) + (/de[-_]DE/i.test(v.lang) ? 0 : 0.5); }
    stimmen = vs.sort(function (a, b) { return r(a) - r(b); });
  }
  if (synth) { stimmenLaden(); synth.onvoiceschanged = stimmenLaden; }
  function stimme(art) {
    if (!stimmen.length) return null;
    var w = stimmen.filter(function (v) { return /katja|hedda|amala|seraphina|female|frau|anna|petra|marlene|vicki/i.test(v.name); });
    var m = stimmen.filter(function (v) { return /conrad|stefan|killian|florian|male|mann|markus|hans|yannick/i.test(v.name); });
    return (art === 'm' ? m[0] : w[0]) || stimmen[0];
  }
  // Natürliche Aufnahme (assets/ton.js), sonst Gerätestimme
  function sprich(t, opt) {
    opt = opt || {};
    if (t && window.HA_TON && HA_TON.spiele(t, { langsam: opt.langsam, weiter: opt.weiter, ende: opt.ende, fehler: function () { geraet(t, opt); } })) return;
    geraet(t, opt);
  }
  function geraet(t, opt) {
    if (!synth || !t) { if (opt.ende) opt.ende(); return; }
    try {
      if (window.HA_TON) HA_TON.stopp();
      if (!opt.weiter) synth.cancel();
      var u = new SpeechSynthesisUtterance(rein(t).replace(/___/g, '…').replace(/\s*[\u2192\u2190\u21d2\u279c\u2794]\s*/g, ', '));
      var v = stimme(opt.stimme); u.lang = v ? v.lang : 'de-DE'; if (v) u.voice = v;
      u.rate = opt.langsam ? 0.65 : 0.9;
      if (opt.ende) { u.onend = opt.ende; u.onerror = opt.ende; }
      synth.speak(u);
    } catch (e) { if (opt.ende) opt.ende(); }
  }
  function hoerKnopf(t) { var b = btn('gr-audio', '🔊', function (e) { e.stopPropagation(); sprich(t); }); b.title = 'Anhören · استمع'; b.setAttribute('aria-label', b.title); return b; }
  window.addEventListener('pagehide', function () { try { if (window.HA_TON) HA_TON.stopp(); if (synth) synth.cancel(); } catch (e) {} });
  if (window.HA_TON) HA_TON.laden('gr');   // Liste der natürlichen Aufnahmen

  // ---------- Töne ----------
  var actx = null;
  function ton(ok) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      (ok ? [660, 880] : [220, 180]).forEach(function (f, i) {
        var o = actx.createOscillator(), g = actx.createGain(), t0 = actx.currentTime + i * 0.1;
        o.type = ok ? 'sine' : 'sawtooth'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(ok ? 0.14 : 0.05, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.18);
        o.connect(g); g.connect(actx.destination); o.start(t0); o.stop(t0 + 0.2);
      });
    } catch (e) {}
  }

  // ---------- Grafiken (SVG) ----------
  var C = { m: '#2563eb', f: '#dc2626', n: '#16a34a', p: '#ea7a0c', navy: '#12355b', grau: '#94a3b8', gold: '#e8a33d' };
  function T(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || 'middle') + '" font-size="' + (o.s || 18) + '" font-weight="' + (o.w || 700) + '" fill="' + (o.c || C.navy) + '" font-family="Nunito,Segoe UI,Arial,sans-serif"' + (o.dir ? ' direction="rtl"' : '') + '>' + s + '</text>'; }
  var PFEIL = '<defs><marker id="pf" viewBox="0 0 10 10" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#12355b"/></marker><marker id="pfg" viewBox="0 0 10 10" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#e8a33d"/></marker></defs>';
  var SVG = {
    szene: function () {
      return '<svg viewBox="0 0 640 230" role="img" aria-label="Der Mann kauft den Apfel">' + PFEIL +
        '<rect x="20" y="15" width="200" height="150" rx="16" fill="#eef3fb"/><circle cx="120" cy="55" r="22" fill="#f2c9a0" stroke="#12355b" stroke-width="2"/>' +
        '<path d="M88,140 Q90,85 120,82 Q150,85 152,140 z" fill="' + C.m + '"/><circle cx="112" cy="52" r="2.5" fill="#12355b"/><circle cx="128" cy="52" r="2.5" fill="#12355b"/><path d="M112,63 Q120,69 128,63" stroke="#12355b" stroke-width="2" fill="none"/>' +
        T(120, 158, 'Der Mann', { c: C.m, s: 20 }) +
        '<line x1="235" y1="90" x2="395" y2="90" stroke="#12355b" stroke-width="4" marker-end="url(#pf)"/>' + T(315, 78, 'kauft', { s: 20 }) + T(315, 118, 'Verb', { s: 13, w: 600, c: '#5d6779' }) +
        '<rect x="420" y="15" width="200" height="150" rx="16" fill="#eef3fb"/><circle cx="520" cy="78" r="38" fill="#e23b3b"/><path d="M520,42 q-2,-14 8,-20" stroke="#6b4423" stroke-width="4" fill="none"/><path d="M528,30 q16,-10 24,4 q-14,6 -24,-4z" fill="#22a05a"/><ellipse cx="506" cy="66" rx="8" ry="12" fill="#ff8a8a" opacity=".7"/>' +
        T(520, 158, 'den Apfel', { c: C.m, s: 20 }) +
        '<rect x="20" y="178" width="200" height="40" rx="20" fill="' + C.navy + '"/>' + T(120, 204, 'Wer? → Nominativ', { c: '#fff', s: 15 }) +
        '<rect x="420" y="178" width="200" height="40" rx="20" fill="' + C.gold + '"/>' + T(520, 204, 'Was? → Akkusativ', { c: '#fff', s: 15 }) + '</svg>';
    },
    artikel: function () {
      var sp = [['der', 'den', C.m, 'maskulin'], ['die', 'die', C.f, 'feminin'], ['das', 'das', C.n, 'neutral'], ['die', 'die', C.p, 'Plural']], s = '';
      sp.forEach(function (k, i) {
        var x = 20 + i * 155, aend = i === 0;
        s += '<rect x="' + x + '" y="10" width="135" height="200" rx="14" fill="' + (aend ? '#fff7e6' : '#f6f8fc') + '" stroke="' + (aend ? C.gold : '#dde3ee') + '" stroke-width="' + (aend ? 3 : 1.5) + '"/>' +
          T(x + 67, 34, k[3], { s: 14, w: 600, c: '#5d6779' }) +
          '<rect x="' + (x + 22) + '" y="46" width="91" height="44" rx="10" fill="' + k[2] + '"/>' + T(x + 67, 76, k[0], { c: '#fff', s: 22 }) +
          (aend ? '<line x1="' + (x + 67) + '" y1="96" x2="' + (x + 67) + '" y2="132" stroke="' + C.gold + '" stroke-width="4" marker-end="url(#pfg)"/>' : T(x + 67, 122, '=', { s: 30, c: C.grau })) +
          '<rect x="' + (x + 22) + '" y="140" width="91" height="44" rx="10" fill="' + k[2] + '"' + (aend ? ' stroke="' + C.gold + '" stroke-width="4"' : '') + '/>' + T(x + 67, 170, k[1], { c: '#fff', s: 22 });
      });
      return '<svg viewBox="0 0 640 250" role="img" aria-label="der wird den, die, das und die bleiben">' + PFEIL + s +
        T(10, 82, 'N', { a: 'start', s: 13, c: '#5d6779' }) + T(10, 176, 'A', { a: 'start', s: 13, c: '#5d6779' }) +
        T(320, 240, 'Nur der Maskulin ändert sich: der → den', { s: 16, c: C.navy }) + '</svg>';
    },
    ein: function () {
      var w = [['ein', 'einen'], ['kein', 'keinen'], ['mein', 'meinen']], s = '';
      w.forEach(function (k, i) {
        var y = 14 + i * 64;
        s += '<rect x="60" y="' + y + '" width="160" height="48" rx="12" fill="' + C.m + '"/>' + T(140, y + 32, k[0], { c: '#fff', s: 22 }) +
          '<line x1="232" y1="' + (y + 24) + '" x2="372" y2="' + (y + 24) + '" stroke="' + C.gold + '" stroke-width="4" marker-end="url(#pfg)"/>' +
          '<rect x="276" y="' + (y + 4) + '" width="54" height="26" rx="13" fill="' + C.gold + '"/>' + T(303, y + 23, '+ en', { c: '#fff', s: 15 }) +
          '<rect x="390" y="' + y + '" width="190" height="48" rx="12" fill="' + C.m + '" stroke="' + C.gold + '" stroke-width="4"/>' + T(485, y + 32, k[1], { c: '#fff', s: 22 });
      });
      return '<svg viewBox="0 0 640 210" role="img" aria-label="ein wird einen, kein wird keinen, mein wird meinen">' + PFEIL + s + '</svg>';
    },
    pronomen: function () {
      var w = [['ich', 'mich'], ['du', 'dich'], ['er', 'ihn'], ['wir', 'uns'], ['ihr', 'euch']], s = '';
      w.forEach(function (k, i) {
        var x = 18 + i * 124;
        s += '<rect x="' + x + '" y="12" width="106" height="44" rx="22" fill="' + C.navy + '"/>' + T(x + 53, 41, k[0], { c: '#fff', s: 20 }) +
          '<line x1="' + (x + 53) + '" y1="62" x2="' + (x + 53) + '" y2="96" stroke="' + C.gold + '" stroke-width="4" marker-end="url(#pfg)"/>' +
          '<rect x="' + x + '" y="104" width="106" height="44" rx="22" fill="' + C.gold + '"/>' + T(x + 53, 133, k[1], { c: '#fff', s: 20 });
      });
      return '<svg viewBox="0 0 640 190" role="img" aria-label="ich mich, du dich, er ihn, wir uns, ihr euch">' + PFEIL + s +
        T(320, 180, 'sie, es und Sie bleiben gleich', { s: 15, c: '#5d6779' }) + '</svg>';
    },
    praep: function () {
      var w = ['durch', 'ohne', 'gegen', 'für', 'um'], s = '';
      w.forEach(function (k, i) { s += '<g transform="translate(' + (8 + i * 126) + ',8)">' + ICON[k === 'für' ? 'fuer' : k]() + T(55, 132, k, { s: 19 }) + '</g>'; });
      return '<svg viewBox="0 0 640 175" role="img" aria-label="durch, ohne, gegen, für, um">' + PFEIL + s +
        T(320, 168, 'D – O – G – F – U  ·  immer + Akkusativ', { s: 15, c: C.gold }) + '</svg>';
    },
    // ----- Dativ -----
    'dat-szene': function () {
      var box = function (x, f) { return '<rect x="' + x + '" y="15" width="180" height="150" rx="16" fill="' + f + '"/>'; };
      return '<svg viewBox="0 0 640 230" role="img" aria-label="Die Mutter gibt dem Kind einen Ball">' + PFEIL +
        box(10, '#eef3fb') + '<circle cx="100" cy="55" r="22" fill="#f2c9a0" stroke="#12355b" stroke-width="2"/><path d="M78,40 q22,-26 44,0 v18 q-22,-8 -44,0z" fill="#334155"/>' +
        '<path d="M66,140 Q68,85 100,82 Q132,85 134,140 z" fill="' + C.f + '"/>' + T(100, 158, 'Die Mutter', { c: C.f, s: 18 }) +
        box(230, '#fff7e6') + '<circle cx="320" cy="72" r="17" fill="#f2c9a0" stroke="#12355b" stroke-width="2"/><path d="M296,140 Q298,96 320,94 Q342,96 344,140 z" fill="' + C.n + '"/>' +
        '<path d="M344,112 l26,-8" stroke="#f2c9a0" stroke-width="7" stroke-linecap="round"/>' + T(320, 158, 'dem Kind', { c: C.n, s: 18 }) +
        box(450, '#eef3fb') + '<circle cx="540" cy="80" r="34" fill="#fde047" stroke="#12355b" stroke-width="2"/><path d="M506,80 h68 M540,46 q-18,34 0,68 M540,46 q18,34 0,68" stroke="#12355b" stroke-width="2" fill="none"/>' + T(540, 158, 'einen Ball', { c: C.m, s: 18 }) +
        '<path d="M150,60 Q320,-4 500,52" stroke="' + C.gold + '" stroke-width="4" fill="none" marker-end="url(#pfg)"/>' + T(210, 30, 'gibt', { s: 18 }) +
        '<rect x="10" y="178" width="180" height="40" rx="20" fill="' + C.navy + '"/>' + T(100, 204, 'Wer? → Nominativ', { c: '#fff', s: 14 }) +
        '<rect x="230" y="178" width="180" height="40" rx="20" fill="' + C.gold + '"/>' + T(320, 204, 'Wem? → Dativ', { c: '#fff', s: 14 }) +
        '<rect x="450" y="178" width="180" height="40" rx="20" fill="#5d6779"/>' + T(540, 204, 'Was? → Akkusativ', { c: '#fff', s: 14 }) + '</svg>';
    },
    'dat-artikel': function () {
      var sp = [['der', 'dem', C.m, 'maskulin', ''], ['die', 'der', C.f, 'feminin', ''], ['das', 'dem', C.n, 'neutral', ''], ['die', 'den', C.p, 'Plural', '+ n']], s = '';
      sp.forEach(function (k, i) {
        var x = 20 + i * 155;
        s += '<rect x="' + x + '" y="10" width="135" height="200" rx="14" fill="#fff7e6" stroke="' + C.gold + '" stroke-width="3"/>' +
          T(x + 67, 34, k[3], { s: 14, w: 600, c: '#5d6779' }) +
          '<rect x="' + (x + 22) + '" y="46" width="91" height="44" rx="10" fill="' + k[2] + '"/>' + T(x + 67, 76, k[0], { c: '#fff', s: 22 }) +
          '<line x1="' + (x + 67) + '" y1="96" x2="' + (x + 67) + '" y2="132" stroke="' + C.gold + '" stroke-width="4" marker-end="url(#pfg)"/>' +
          '<rect x="' + (x + 22) + '" y="140" width="91" height="44" rx="10" fill="' + k[2] + '" stroke="' + C.gold + '" stroke-width="4"/>' + T(x + 67, 170, k[1], { c: '#fff', s: 22 }) +
          (k[4] ? '<rect x="' + (x + 92) + '" y="124" width="40" height="24" rx="12" fill="' + C.gold + '"/>' + T(x + 112, 141, k[4], { c: '#fff', s: 13 }) : '');
      });
      return '<svg viewBox="0 0 640 250" role="img" aria-label="der wird dem, die wird der, das wird dem, die Plural wird den">' + PFEIL + s +
        T(10, 82, 'N', { a: 'start', s: 13, c: '#5d6779' }) + T(10, 176, 'D', { a: 'start', s: 13, c: '#5d6779' }) +
        T(320, 240, 'Im Dativ ändern sich alle Artikel. Plural: den Kinder + n', { s: 16, c: C.navy }) + '</svg>';
    },
    'dat-ein': function () {
      var w = [['ein', 'einem', C.m, 'maskulin + neutral'], ['eine', 'einer', C.f, 'feminin'], ['meine', 'meinen', C.p, 'Plural']], s = '';
      w.forEach(function (k, i) {
        var y = 14 + i * 64;
        s += T(10, y + 30, k[3], { a: 'start', s: 13, w: 600, c: '#5d6779' }) +
          '<rect x="150" y="' + y + '" width="140" height="48" rx="12" fill="' + k[2] + '"/>' + T(220, y + 32, k[0], { c: '#fff', s: 22 }) +
          '<line x1="300" y1="' + (y + 24) + '" x2="430" y2="' + (y + 24) + '" stroke="' + C.gold + '" stroke-width="4" marker-end="url(#pfg)"/>' +
          '<rect x="440" y="' + y + '" width="180" height="48" rx="12" fill="' + k[2] + '" stroke="' + C.gold + '" stroke-width="4"/>' + T(530, y + 32, k[1], { c: '#fff', s: 22 });
      });
      return '<svg viewBox="0 0 640 210" role="img" aria-label="ein wird einem, eine wird einer, meine wird meinen">' + PFEIL + s + '</svg>';
    },
    'dat-pronomen': function () {
      var w = [['ich', 'mir'], ['du', 'dir'], ['er / es', 'ihm'], ['sie', 'ihr'], ['wir', 'uns'], ['ihr', 'euch'], ['sie / Sie', 'ihnen / Ihnen']], s = '';
      w.forEach(function (k, i) {
        var x = 6 + i * 90, wd = 84;
        s += '<rect x="' + x + '" y="12" width="' + wd + '" height="44" rx="22" fill="' + C.navy + '"/>' + T(x + wd / 2, 40, k[0], { c: '#fff', s: k[0].length > 5 ? 14 : 18 }) +
          '<line x1="' + (x + wd / 2) + '" y1="62" x2="' + (x + wd / 2) + '" y2="96" stroke="' + C.gold + '" stroke-width="4" marker-end="url(#pfg)"/>' +
          '<rect x="' + x + '" y="104" width="' + wd + '" height="44" rx="22" fill="' + C.gold + '"/>' + T(x + wd / 2, 132, k[1], { c: '#fff', s: k[1].length > 5 ? 13 : 18 });
      });
      return '<svg viewBox="0 0 640 190" role="img" aria-label="ich mir, du dir, er ihm, sie ihr, wir uns, ihr euch, sie ihnen">' + PFEIL + s +
        T(320, 180, 'Kannst du mir helfen? · Wie geht es Ihnen?', { s: 15, c: '#5d6779' }) + '</svg>';
    },
    'dat-praep': function () {
      var w = ['aus', 'bei', 'mit', 'nach', 'seit', 'von', 'zu'], s = '';
      w.forEach(function (k, i) { s += '<g transform="translate(' + (6 + i * 90) + ',6) scale(.78)">' + ICON[k]() + T(55, 134, k, { s: 22 }) + '</g>'; });
      return '<svg viewBox="0 0 640 140" role="img" aria-label="aus, bei, mit, nach, seit, von, zu">' + PFEIL + s +
        T(320, 134, 'aus · bei · mit · nach · seit · von · zu  ·  immer + Dativ', { s: 15, c: C.gold }) + '</svg>';
    },
    // ----- Possessivartikel -----
    'poss-personen': function () {
      var w = [['ich', 'mein'], ['du', 'dein'], ['er', 'sein'], ['sie', 'ihr'], ['es', 'sein'], ['wir', 'unser'], ['ihr', 'euer'], ['sie', 'ihr'], ['Sie', 'Ihr']], s = '';
      w.forEach(function (k, i) {
        var x = 5 + i * 70, wd = 64;
        s += '<rect x="' + x + '" y="12" width="' + wd + '" height="40" rx="20" fill="' + C.navy + '"/>' + T(x + wd / 2, 38, k[0], { c: '#fff', s: 17 }) +
          '<line x1="' + (x + wd / 2) + '" y1="58" x2="' + (x + wd / 2) + '" y2="90" stroke="' + C.gold + '" stroke-width="4" marker-end="url(#pfg)"/>' +
          '<rect x="' + x + '" y="98" width="' + wd + '" height="40" rx="20" fill="' + C.gold + '"/>' + T(x + wd / 2, 124, k[1], { c: '#fff', s: 16 });
      });
      return '<svg viewBox="0 0 640 180" role="img" aria-label="ich mein, du dein, er sein, sie ihr, es sein, wir unser, ihr euer, sie ihr, Sie Ihr">' + PFEIL + s +
        T(320, 168, 'Wem gehört das? – Das ist mein Buch.', { s: 15, c: '#5d6779' }) + '</svg>';
    },
    'poss-endungen': function () {
      var sp = [['maskulin', 'mein', 'Vater', C.m], ['feminin', 'meine', 'Mutter', C.f], ['neutral', 'mein', 'Kind', C.n], ['Plural', 'meine', 'Eltern', C.p]], s = '';
      sp.forEach(function (k, i) {
        var x = 20 + i * 155;
        s += '<rect x="' + x + '" y="10" width="135" height="170" rx="14" fill="#f6f8fc" stroke="#dde3ee" stroke-width="1.5"/>' +
          T(x + 67, 34, k[0], { s: 14, w: 600, c: '#5d6779' }) +
          '<rect x="' + (x + 17) + '" y="48" width="101" height="46" rx="10" fill="' + k[3] + '"/>' + T(x + 67, 79, k[1], { c: '#fff', s: 23 }) +
          T(x + 67, 136, k[2], { c: k[3], s: 22 }) +
          (k[1] === 'meine' ? '<rect x="' + (x + 92) + '" y="40" width="40" height="22" rx="11" fill="' + C.gold + '"/>' + T(x + 112, 56, '+ e', { c: '#fff', s: 13 }) : '');
      });
      return '<svg viewBox="0 0 640 220" role="img" aria-label="mein Vater, meine Mutter, mein Kind, meine Eltern">' + s +
        T(320, 208, 'wie ein / kein: mein Vater · meine Mutter · mein Kind · meine Eltern', { s: 15, c: C.navy }) + '</svg>';
    },
    'poss-sein-ihr': function () {
      var person = function (cx, farbe, haar) {
        return '<circle cx="' + cx + '" cy="58" r="22" fill="#f2c9a0" stroke="#12355b" stroke-width="2"/>' + haar +
          '<path d="M' + (cx - 32) + ',150 Q' + (cx - 30) + ',92 ' + cx + ',88 Q' + (cx + 30) + ',92 ' + (cx + 32) + ',150 z" fill="' + farbe + '"/>';
      };
      var ding = function (x, y, txt, farbe) { return '<rect x="' + x + '" y="' + y + '" width="150" height="40" rx="12" fill="#fff" stroke="' + farbe + '" stroke-width="3"/>' + T(x + 75, y + 27, txt, { c: farbe, s: 19 }); };
      return '<svg viewBox="0 0 640 230" role="img" aria-label="Ali: sein Auto, seine Tasche. Sara: ihr Auto, ihre Tasche">' + PFEIL +
        '<rect x="8" y="8" width="306" height="180" rx="16" fill="#eef3fb"/><rect x="326" y="8" width="306" height="180" rx="16" fill="#fdf0f0"/>' +
        person(70, C.m, '<path d="M48,50 q22,-26 44,0 v-8 q-22,-18 -44,0z" fill="#334155"/>') + T(70, 176, 'Ali = er', { c: C.m, s: 17 }) +
        '<line x1="112" y1="80" x2="140" y2="66" stroke="' + C.gold + '" stroke-width="4" marker-end="url(#pfg)"/><line x1="112" y1="112" x2="140" y2="124" stroke="' + C.gold + '" stroke-width="4" marker-end="url(#pfg)"/>' +
        ding(150, 40, 'sein Auto', C.m) + ding(150, 106, 'seine Tasche', C.m) +
        person(388, C.f, '<path d="M364,60 q2,-36 24,-36 q22,0 24,36 q-4,-22 -24,-22 q-20,0 -24,22z" fill="#334155"/>') + T(388, 176, 'Sara = sie', { c: C.f, s: 17 }) +
        '<line x1="430" y1="80" x2="458" y2="66" stroke="' + C.gold + '" stroke-width="4" marker-end="url(#pfg)"/><line x1="430" y1="112" x2="458" y2="124" stroke="' + C.gold + '" stroke-width="4" marker-end="url(#pfg)"/>' +
        ding(468, 40, 'ihr Auto', C.f) + ding(468, 106, 'ihre Tasche', C.f) +
        T(320, 216, 'Der Besitzer entscheidet: er → sein, sie → ihr', { s: 16, c: C.navy }) + '</svg>';
    },
    // ----- welcher / dieser -----
    'dies-szene': function () {
      var pulli = function (x, farbe, gewaehlt) {
        return '<g transform="translate(' + x + ',92)">' + (gewaehlt ? '<rect x="-44" y="-22" width="88" height="88" rx="12" fill="none" stroke="' + C.gold + '" stroke-width="4"/>' : '') +
          '<line x1="0" y1="-20" x2="0" y2="-4" stroke="#64748b" stroke-width="2"/><path d="M-30,0 L-12,-8 h24 L30,0 L26,18 L16,14 V56 H-16 V14 L-26,18z" fill="' + farbe + '" stroke="#12355b" stroke-width="2"/></g>';
      };
      var person = function (cx, farbe) {
        return '<circle cx="' + cx + '" cy="118" r="18" fill="#f2c9a0" stroke="#12355b" stroke-width="2"/><path d="M' + (cx - 26) + ',190 Q' + (cx - 24) + ',142 ' + cx + ',140 Q' + (cx + 24) + ',142 ' + (cx + 26) + ',190 z" fill="' + farbe + '"/>';
      };
      var blase = function (x, y, w, txt, farbe) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="40" rx="14" fill="#fff" stroke="' + farbe + '" stroke-width="2.5"/>' + T(x + w / 2, y + 26, txt, { s: 16, c: farbe }); };
      return '<svg viewBox="0 0 640 230" role="img" aria-label="Welcher Pullover gefällt dir? – Dieser hier!">' + PFEIL +
        '<rect x="150" y="50" width="340" height="140" rx="14" fill="#f6f8fc"/><line x1="170" y1="72" x2="470" y2="72" stroke="#64748b" stroke-width="4"/>' +
        pulli(230, C.m, true) + pulli(320, C.f, false) + pulli(410, C.n, false) +
        person(70, C.navy) + person(570, C.f) +
        blase(8, 8, 250, 'Welcher Pullover gefällt dir?', C.navy) + blase(440, 8, 192, 'Dieser hier!', C.gold) +
        '<path d="M548,150 Q420,214 262,170" stroke="' + C.gold + '" stroke-width="4" fill="none" marker-end="url(#pfg)"/>' +
        T(320, 222, 'welcher? → dieser · welche? → diese · welches? → dieses', { s: 15, c: C.navy }) + '</svg>';
    },
    'dies-endungen': function () {
      var sp = [['maskulin', 'der', 'er', C.m], ['feminin', 'die', 'e', C.f], ['neutral', 'das', 'es', C.n], ['Plural', 'die', 'e', C.p]], s = '';
      sp.forEach(function (k, i) {
        var x = 20 + i * 155, end = '<tspan fill="' + C.gold + '">' + k[2] + '</tspan>';
        s += '<rect x="' + x + '" y="10" width="135" height="200" rx="14" fill="#f6f8fc" stroke="#dde3ee" stroke-width="1.5"/>' +
          T(x + 67, 34, k[0], { s: 14, w: 600, c: '#5d6779' }) +
          '<rect x="' + (x + 22) + '" y="46" width="91" height="40" rx="10" fill="' + k[3] + '"/>' + T(x + 67, 73, k[1], { c: '#fff', s: 21 }) +
          '<line x1="' + (x + 67) + '" y1="92" x2="' + (x + 67) + '" y2="116" stroke="' + C.gold + '" stroke-width="4" marker-end="url(#pfg)"/>' +
          T(x + 67, 150, 'dies' + end, { c: k[3], s: 24 }) + T(x + 67, 190, 'welch' + end, { c: k[3], s: 21 });
      });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="der dieser welcher, die diese welche, das dieses welches, die diese welche">' + PFEIL + s +
        T(320, 236, 'Die Endung kommt vom Artikel: der → -er, die → -e, das → -es', { s: 15, c: C.navy }) + '</svg>';
    },
    // ----- Wortstellung der Objekte -----
    'pron-stellung': function () {
      var D2 = C.gold, A2 = '#5d6779', zeilen = [
        ['Nomen + Nomen: Dativ → Akkusativ', [['Ich gebe', C.navy], ['dem Kind', D2], ['den Ball', A2]]],
        ['Pronomen + Nomen: Pronomen zuerst', [['Ich gebe', C.navy], ['ihm', D2], ['den Ball', A2]]],
        ['Pronomen + Pronomen: Akkusativ → Dativ', [['Ich gebe', C.navy], ['ihn', A2], ['ihm', D2]]]
      ], s = '';
      zeilen.forEach(function (z, i) {
        var y = 10 + i * 78, x = 20;
        s += T(20, y + 16, z[0], { a: 'start', s: 14, w: 700, c: '#5d6779' });
        z[1].forEach(function (seg) {
          var w = seg[0].length * 11 + 30;
          s += '<rect x="' + x + '" y="' + (y + 26) + '" width="' + w + '" height="40" rx="20" fill="' + seg[1] + '"/>' + T(x + w / 2, y + 52, seg[0], { c: '#fff', s: 18 });
          x += w + 10;
        });
      });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Reihenfolge von Dativ und Akkusativ im Satz">' + s +
        '<rect x="470" y="40" width="22" height="22" rx="6" fill="' + D2 + '"/>' + T(500, 57, 'Dativ', { a: 'start', s: 15 }) +
        '<rect x="470" y="74" width="22" height="22" rx="6" fill="' + A2 + '"/>' + T(500, 91, 'Akkusativ', { a: 'start', s: 15 }) + '</svg>';
    },
    // ----- Präteritum sein / haben -----
    'praet-zeit': function () {
      var box = function (x, kopf, z1, z2, farbe) {
        return '<rect x="' + x + '" y="20" width="200" height="120" rx="16" fill="#fff" stroke="' + farbe + '" stroke-width="3"/>' +
          T(x + 100, 48, kopf, { s: 16, c: '#5d6779' }) + T(x + 100, 86, z1, { s: 24, c: farbe }) + T(x + 100, 122, z2, { s: 24, c: farbe });
      };
      return '<svg viewBox="0 0 640 230" role="img" aria-label="gestern: war, hatte – heute: bin, habe">' + PFEIL +
        box(40, 'gestern · früher', 'ich war', 'ich hatte', C.gold) + box(400, 'heute · jetzt', 'ich bin', 'ich habe', C.navy) +
        '<line x1="30" y1="180" x2="610" y2="180" stroke="#12355b" stroke-width="4" marker-end="url(#pf)"/>' +
        '<circle cx="140" cy="180" r="9" fill="' + C.gold + '"/><circle cx="500" cy="180" r="9" fill="' + C.navy + '"/>' +
        '<line x1="140" y1="140" x2="140" y2="170" stroke="' + C.gold + '" stroke-width="3" stroke-dasharray="5 4"/><line x1="500" y1="140" x2="500" y2="170" stroke="' + C.navy + '" stroke-width="3" stroke-dasharray="5 4"/>' +
        T(140, 214, 'Präteritum', { s: 16, c: C.gold }) + T(500, 214, 'Präsens', { s: 16, c: C.navy }) + '</svg>';
    },
    // ----- Perfekt -----
    'perf-klammer': function () {
      var teile = [['Ich', '#5d6779', 70], ['habe', C.gold, 90], ['gestern Pizza', '#94a3b8', 190], ['gegessen', C.gold, 140]], x = 30, s = '', pos = [];
      teile.forEach(function (t) {
        s += '<rect x="' + x + '" y="70" width="' + t[2] + '" height="46" rx="23" fill="' + t[1] + '"/>' + T(x + t[2] / 2, 100, t[0], { c: '#fff', s: 19 });
        pos.push(x + t[2] / 2); x += t[2] + 12;
      });
      return '<svg viewBox="0 0 640 230" role="img" aria-label="Satzklammer: Ich habe gestern Pizza gegessen">' + s +
        '<path d="M' + pos[1] + ',124 V156 H' + pos[3] + ' V124" fill="none" stroke="' + C.gold + '" stroke-width="4"/>' +
        T(pos[1], 50, 'Position 2', { s: 14, c: '#5d6779' }) + T(pos[3], 50, 'Ende', { s: 14, c: '#5d6779' }) +
        T(320, 190, 'haben (konjugiert) + … + Partizip II', { s: 17, c: C.navy }) + T(320, 218, 'Satzklammer', { s: 15, c: C.gold }) + '</svg>';
    },
    'perf-partizip': function () {
      var zeilen = [['regelmäßig', 'ge', 'mach', 't'], ['unregelmäßig', 'ge', 'schrieb', 'en'], ['trennbar', 'ein + ge', 'kauf', 't'], ['be-, er-, ver- …', '–', 'bezahl', 't'], ['-ieren', '–', 'studier', 't']], s = '';
      zeilen.forEach(function (z, i) {
        var y = 12 + i * 44;
        s += T(20, y + 26, z[0], { a: 'start', s: 15, w: 700, c: '#5d6779' }) +
          '<rect x="190" y="' + y + '" width="110" height="36" rx="10" fill="' + (z[1] === '–' ? '#eef1f6' : C.gold) + '"/>' + T(245, y + 25, z[1], { c: z[1] === '–' ? '#94a3b8' : '#fff', s: 17 }) +
          '<rect x="310" y="' + y + '" width="130" height="36" rx="10" fill="' + C.navy + '"/>' + T(375, y + 25, z[2], { c: '#fff', s: 17 }) +
          '<rect x="450" y="' + y + '" width="60" height="36" rx="10" fill="' + C.gold + '"/>' + T(480, y + 25, z[3], { c: '#fff', s: 17 });
      });
      return '<svg viewBox="0 0 640 235" role="img" aria-label="Bildung des Partizips II">' + s +
        T(580, 60, 'ge-', { s: 16, c: C.gold }) + T(580, 84, '+ Stamm', { s: 16, c: C.navy }) + T(580, 108, '+ -t / -en', { s: 16, c: C.gold }) + '</svg>';
    },
    // ----- Temporale Präpositionen -----
    'temp-um-am-im': function () {
      var uhr = '<circle cx="110" cy="92" r="52" fill="#fff" stroke="' + C.navy + '" stroke-width="5"/><line x1="110" y1="92" x2="110" y2="56" stroke="' + C.navy + '" stroke-width="5" stroke-linecap="round"/><line x1="110" y1="92" x2="138" y2="92" stroke="' + C.gold + '" stroke-width="5" stroke-linecap="round"/>';
      var kal = '<rect x="268" y="42" width="104" height="100" rx="12" fill="#fff" stroke="' + C.navy + '" stroke-width="4"/><rect x="268" y="42" width="104" height="26" rx="10" fill="#dc2626"/>' + T(320, 61, 'Montag', { c: '#fff', s: 14 }) + T(320, 120, '12', { s: 40, c: C.navy });
      var jahr = '', mon = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
      mon.forEach(function (m, i) { var x = 440 + (i % 4) * 44, y = 42 + Math.floor(i / 4) * 34; jahr += '<rect x="' + x + '" y="' + y + '" width="38" height="28" rx="6" fill="' + (i === 6 ? C.gold : '#eef1f6') + '"/>' + T(x + 19, y + 20, m, { s: 14, c: i === 6 ? '#fff' : '#5d6779' }); });
      return '<svg viewBox="0 0 640 230" role="img" aria-label="um 8 Uhr, am Montag, im Juli">' + uhr + kal + jahr +
        T(110, 180, 'um', { s: 26, c: C.gold }) + T(110, 210, 'Uhrzeit', { s: 15, c: '#5d6779' }) +
        T(320, 180, 'am', { s: 26, c: C.gold }) + T(320, 210, 'Tag · Datum · Tageszeit', { s: 15, c: '#5d6779' }) +
        T(526, 180, 'im', { s: 26, c: C.gold }) + T(526, 210, 'Monat · Jahreszeit', { s: 15, c: '#5d6779' }) + '</svg>';
    },
    'temp-strahl': function () {
      var y = 120, s = '<line x1="20" y1="' + y + '" x2="620" y2="' + y + '" stroke="' + C.navy + '" stroke-width="4" marker-end="url(#pf)"/>' +
        '<circle cx="320" cy="' + y + '" r="10" fill="' + C.navy + '"/>' + T(320, y + 36, 'jetzt', { s: 16, c: C.navy });
      var bogen = function (x1, x2, yy, farbe, txt, lab) {
        return '<path d="M' + x1 + ',' + yy + ' H' + x2 + '" stroke="' + farbe + '" stroke-width="6" stroke-linecap="round"' + (lab ? ' marker-end="url(#pfg)"' : '') + '/>' + T((x1 + x2) / 2, yy - 12, txt, { s: 17, c: farbe });
      };
      s += '<circle cx="110" cy="' + y + '" r="8" fill="' + C.gold + '"/>' + T(110, y + 36, 'vor 2 Jahren', { s: 15, c: C.gold });
      s += bogen(170, 312, 70, C.gold, 'seit 2 Jahren', true);
      s += bogen(330, 470, 70, '#16a34a', 'ab Montag', true);
      s += '<circle cx="530" cy="' + y + '" r="8" fill="#2563eb"/>' + T(530, y + 36, 'in 2 Wochen', { s: 15, c: '#2563eb' });
      s += '<line x1="170" y1="70" x2="170" y2="' + y + '" stroke="' + C.gold + '" stroke-width="2" stroke-dasharray="4 4"/><line x1="330" y1="70" x2="330" y2="' + y + '" stroke="#16a34a" stroke-width="2" stroke-dasharray="4 4"/>';
      return '<svg viewBox="0 0 640 200" role="img" aria-label="vor, seit, ab, in auf dem Zeitstrahl">' + PFEIL + s +
        T(20, 190, 'Vergangenheit', { a: 'start', s: 14, c: '#5d6779' }) + T(620, 190, 'Zukunft', { a: 'end', s: 14, c: '#5d6779' }) + '</svg>';
    },
    // ----- Woher? Wo? Wohin? -----
    'dat-wwh': function () {
      var spalten = [['Woher?', '#16a34a', ['aus dem Haus', 'vom Arzt', 'aus Ägypten']], ['Wo?', C.navy, ['im Haus', 'beim Arzt', 'in Ägypten']], ['Wohin?', C.gold, ['ins Haus', 'zum Arzt', 'nach Ägypten']]], s = '';
      var zeilen = ['Gebäude', 'Person', 'Land / Stadt'];
      zeilen.forEach(function (z, i) { s += T(20, 96 + i * 46, z, { a: 'start', s: 14, w: 700, c: '#5d6779' }); });
      spalten.forEach(function (sp, j) {
        var x = 140 + j * 168;
        s += '<rect x="' + x + '" y="20" width="156" height="40" rx="12" fill="' + sp[1] + '"/>' + T(x + 78, 47, sp[0], { c: '#fff', s: 19 });
        sp[2].forEach(function (t, i) { s += '<rect x="' + x + '" y="' + (72 + i * 46) + '" width="156" height="38" rx="10" fill="#fff" stroke="' + sp[1] + '" stroke-width="2.5"/>' + T(x + 78, 97 + i * 46, t, { s: 16, c: sp[1] }); });
      });
      return '<svg viewBox="0 0 640 225" role="img" aria-label="Woher? aus, von – Wo? in, bei – Wohin? in, zu, nach">' + s +
        T(320, 216, 'ins Haus: in + das = Akkusativ (Wechselpräposition)', { s: 13, c: '#5d6779' }) + '</svg>';
    },
    // ----- DOGFU -----
    'akk-dogfu': function () {
      var w = [['D', 'durch'], ['O', 'ohne'], ['G', 'gegen'], ['F', 'für'], ['U', 'um']], s = '';
      w.forEach(function (k, i) {
        var x = 40 + i * 118;
        s += '<rect x="' + x + '" y="14" width="96" height="96" rx="20" fill="' + C.navy + '"/>' + T(x + 48, 82, k[0], { c: C.gold, s: 56, w: 800 }) +
          T(x + 48, 140, k[1], { s: 21, c: C.navy });
      });
      return '<svg viewBox="0 0 640 225" role="img" aria-label="DOGFU: durch, ohne, gegen, für, um">' + s +
        '<rect x="70" y="160" width="500" height="44" rx="22" fill="#fff6e6" stroke="' + C.gold + '" stroke-width="2"/>' +
        T(320, 189, '+ bis · entlang · pro · per · je · wider · gen', { s: 17, c: '#a16207' }) + '</svg>';
    },
    // ----- Wechselpräpositionen: neun Positionen -----
    'wp-neun': function () {
      // [Wort, Ball-dx, Ball-dy, Typ] Typ: 1 offen (in), 2 hinter, 3 zwischen, 4 unter (Tisch), 5 vor
      var pos = [['in', 30, 30, 1], ['an', 71, 30], ['auf', 30, -12], ['über', 30, -38], ['unter', 30, 38, 4], ['vor', 18, 40, 5], ['hinter', 50, 0, 2], ['neben', -20, 39], ['zwischen', 30, 39, 3]], s = '';
      var kiste = function (x, y, w) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="50" rx="4" fill="#c58b4b" stroke="#7c4a1e" stroke-width="2.5"/>'; };
      pos.forEach(function (p, i) {
        var bx = 4 + (i % 5) * 128, by = 4 + Math.floor(i / 5) * 130, kx = bx + 34, ky = by + 58;
        var ball = '<circle cx="' + (kx + p[1]) + '" cy="' + (ky + p[2]) + '" r="11" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.5"/>', sz;
        if (p[3] === 2) sz = ball + kiste(kx, ky, 60);
        else if (p[3] === 3) sz = kiste(kx - 24, ky, 24) + kiste(kx + 60, ky, 24) + ball;
        else if (p[3] === 1) sz = '<rect x="' + kx + '" y="' + ky + '" width="60" height="50" rx="4" fill="#e8c9a0" stroke="#7c4a1e" stroke-width="2.5"/>' + ball + '<rect x="' + kx + '" y="' + (ky + 26) + '" width="60" height="24" fill="#c58b4b" stroke="#7c4a1e" stroke-width="2.5"/>';
        else if (p[3] === 4) sz = '<rect x="' + (kx - 10) + '" y="' + ky + '" width="80" height="10" rx="3" fill="#c58b4b" stroke="#7c4a1e" stroke-width="2.5"/><rect x="' + (kx - 4) + '" y="' + (ky + 10) + '" width="7" height="40" fill="#7c4a1e"/><rect x="' + (kx + 57) + '" y="' + (ky + 10) + '" width="7" height="40" fill="#7c4a1e"/>' + ball;
        else sz = kiste(kx, ky, 60) + ball;
        s += '<rect x="' + bx + '" y="' + by + '" width="120" height="120" rx="14" fill="#f6f8fc" stroke="#dde3ee"/>' + sz +
          '<line x1="' + (bx + 6) + '" y1="' + (ky + 50) + '" x2="' + (bx + 114) + '" y2="' + (ky + 50) + '" stroke="#94a3b8" stroke-width="2"/>' +
          T(bx + 10, by + 22, p[0], { s: 16, c: C.navy, a: 'start' });
      });
      return '<svg viewBox="0 0 640 258" role="img" aria-label="in, an, auf, über, unter, vor, hinter, neben, zwischen">' + s + '</svg>';
    },
    // ----- Komposita -----
    'kompo-bau': function () {
      var teil = function (x, art, wort, farbe, w) {
        return '<rect x="' + x + '" y="30" width="' + w + '" height="70" rx="16" fill="#fff" stroke="' + farbe + '" stroke-width="3"/>' +
          T(x + w / 2, 58, art, { s: 17, c: farbe }) + T(x + w / 2, 88, wort, { s: 24, c: farbe });
      };
      return '<svg viewBox="0 0 640 235" role="img" aria-label="das Haus + die Tür = die Haustür">' + PFEIL +
        teil(20, 'das', 'Haus', C.n, 130) + T(172, 75, '+', { s: 34, c: '#5d6779' }) + teil(195, 'die', 'Tür', C.f, 120) +
        T(338, 75, '=', { s: 34, c: '#5d6779' }) +
        '<rect x="362" y="30" width="258" height="70" rx="16" fill="' + C.f + '"/>' + T(491, 58, 'die', { s: 17, c: '#fff' }) +
        T(491, 88, 'Haus<tspan fill="#fde68a">tür</tspan>', { s: 26, c: '#fff' }) +
        '<path d="M255,108 Q340,175 440,110" fill="none" stroke="' + C.gold + '" stroke-width="4" marker-end="url(#pfg)"/>' +
        T(85, 130, 'Bestimmungswort', { s: 14, c: '#5d6779' }) + T(85, 150, 'Was für eine Tür?', { s: 14, c: '#5d6779' }) +
        T(491, 150, 'Grundwort = letztes Wort', { s: 14, c: '#5d6779' }) +
        T(320, 205, 'Das letzte Wort bestimmt Artikel, Plural und Bedeutung.', { s: 16, c: C.navy }) + '</svg>';
    },
    // ----- Zusammengesetzte Verben -----
    'zv-stellung': function () {
      var zeilen = [[['Ich', '#5d6779', 60], ['fahre', C.gold, 90], ['jeden Tag', '#94a3b8', 130], ['Rad', C.gold, 70]],
                    [['Wir', '#5d6779', 60], ['gehen', C.gold, 90], ['am Abend', '#94a3b8', 130], ['spazieren', C.gold, 120]],
                    [['Ich', '#5d6779', 60], ['mache', C.gold, 90], ['die Küche', '#94a3b8', 130], ['sauber', C.gold, 100]]], s = '';
      zeilen.forEach(function (z, i) {
        var x = 30, y = 14 + i * 64, pos = [];
        z.forEach(function (t) {
          s += '<rect x="' + x + '" y="' + y + '" width="' + t[2] + '" height="42" rx="21" fill="' + t[1] + '"/>' + T(x + t[2] / 2, y + 28, t[0], { c: '#fff', s: 18 });
          pos.push(x + t[2] / 2); x += t[2] + 10;
        });
        s += '<path d="M' + pos[1] + ',' + (y + 46) + ' v8 H' + pos[3] + ' v-8" fill="none" stroke="' + C.gold + '" stroke-width="3"/>';
      });
      return '<svg viewBox="0 0 640 230" role="img" aria-label="Ich fahre jeden Tag Rad. Wir gehen am Abend spazieren. Ich mache die Küche sauber.">' + s +
        T(560, 60, 'Verb:', { s: 15, c: '#5d6779' }) + T(560, 82, 'Position 2', { s: 15, c: C.gold }) +
        T(560, 130, '1. Teil:', { s: 15, c: '#5d6779' }) + T(560, 152, 'am Ende', { s: 15, c: C.gold }) + '</svg>';
    },
    // ----- Genusregeln -----
    'genus-endungen': function () {
      var sp = [['der', C.m, ['-er (Person)', '-ling', '-ismus', '-ist', '-ant / -ent', '-or', '-ig']], ['die', C.f, ['-ung', '-heit / -keit', '-schaft', '-ion', '-tät', '-ei / -ie', '-e (meist)']], ['das', C.n, ['-chen / -lein', '-ment', '-um', '-ma', '-o', 'Ge-', 'Infinitiv']]], s = '';
      sp.forEach(function (k, i) {
        var x = 20 + i * 207;
        s += '<rect x="' + x + '" y="8" width="192" height="44" rx="14" fill="' + k[1] + '"/>' + T(x + 96, 38, k[0], { c: '#fff', s: 24 });
        k[2].forEach(function (e, j) {
          var y = 60 + j * 26;
          s += '<rect x="' + (x + 16) + '" y="' + y + '" width="160" height="22" rx="11" fill="#fff" stroke="' + k[1] + '" stroke-width="1.5"/>' + T(x + 96, y + 16, e, { s: 14, c: k[1] });
        });
      });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Endungen: der, die, das">' + s + '</svg>';
    },
    // ----- Personalpronomen -----
    'pron-personen': function () {
      var fig = function (x, y, f, k) { k = k || 1; return '<circle cx="' + x + '" cy="' + (y - 22 * k) + '" r="' + (9 * k) + '" fill="#f2c9a0" stroke="#12355b" stroke-width="1.5"/><path d="M' + (x - 13 * k) + ',' + (y + 12 * k) + ' Q' + (x - 13 * k) + ',' + (y - 10 * k) + ' ' + x + ',' + (y - 11 * k) + ' Q' + (x + 13 * k) + ',' + (y - 10 * k) + ' ' + (x + 13 * k) + ',' + (y + 12 * k) + 'z" fill="' + f + '"/>'; };
      var karten = [['ich', [[0, C.gold]], 'أنا'], ['du', [[0, '#2563eb']], 'أنتَ / أنتِ'], ['er', [[0, C.m]], 'هو'], ['sie', [[0, C.f]], 'هي'], ['es', [[0, C.n, 0.75]], 'هو (محايد)'],
                    ['wir', [[-14, C.gold], [14, '#94a3b8']], 'نحن'], ['ihr', [[-14, '#2563eb'], [14, '#2563eb']], 'أنتم'], ['sie', [[-14, C.p], [14, C.p]], 'هم / هنّ'], ['Sie', [[0, C.navy]], 'حضرتك']], s = '';
      karten.forEach(function (k, i) {
        var plural = i > 4, bx = plural ? 72 + (i - 5) * 128 : 8 + i * 126, by = plural ? 128 : 6, cx = bx + 58;
        s += '<rect x="' + bx + '" y="' + by + '" width="116" height="116" rx="14" fill="' + (plural ? '#fff8ec' : '#f6f8fc') + '" stroke="#dde3ee"/>';
        k[1].forEach(function (f) { s += fig(cx + f[0], by + 58, f[1], f[2]); });
        s += T(cx, by + 92, k[0], { s: 21, c: C.navy }) + T(cx, by + 110, k[2], { s: 12, c: '#5d6779', dir: 1 });
      });
      return '<svg viewBox="0 0 640 250" role="img" aria-label="ich, du, er, sie, es, wir, ihr, sie, Sie">' + s + '</svg>';
    },
    // ----- Konjugation Präsens -----
    'konj-endungen': function () {
      var z = [['ich', 'e'], ['du', 'st'], ['er / sie / es', 't'], ['wir', 'en'], ['ihr', 't'], ['sie / Sie', 'en']], s = '';
      s += '<rect x="20" y="88" width="150" height="60" rx="16" fill="' + C.navy + '"/>' + T(95, 113, 'wohnen', { s: 16, c: '#cbd5e1' }) + T(95, 138, 'wohn-', { s: 24, c: '#fff' });
      z.forEach(function (k, i) {
        var col = i < 3 ? 0 : 1, row = i % 3, x = 220 + col * 210, y = 20 + row * 70;
        if (col === 0) s = '<path d="M172,118 C195,118 195,' + (y + 26) + ' ' + (x - 6) + ',' + (y + 26) + '" fill="none" stroke="#cbd5e1" stroke-width="2"/>' + s;
        s += '<rect x="' + x + '" y="' + y + '" width="196" height="52" rx="14" fill="#fff" stroke="#dde3ee" stroke-width="1.5"/>' +
          T(x + 12, y + 33, k[0], { a: 'start', s: 16, c: '#5d6779' }) +
          T(x + 184, y + 34, 'wohn<tspan fill="' + C.gold + '">' + k[1] + '</tspan>', { a: 'end', s: 21, c: C.navy });
      });
      return '<svg viewBox="0 0 640 235" role="img" aria-label="ich wohne, du wohnst, er wohnt, wir wohnen, ihr wohnt, sie wohnen">' + s + '</svg>';
    },
    // ----- sein und haben: Gebrauch -----
    'sein-haben': function () {
      var spalte = function (x, kopf, farbe, zeilen) {
        var s = '<rect x="' + x + '" y="8" width="300" height="46" rx="16" fill="' + farbe + '"/>' + T(x + 150, 39, kopf, { c: '#fff', s: 22 });
        zeilen.forEach(function (z, i) {
          var y = 64 + i * 34;
          s += '<rect x="' + x + '" y="' + y + '" width="300" height="28" rx="10" fill="#fff" stroke="' + farbe + '" stroke-width="1.5"/>' +
            T(x + 12, y + 19, z[0], { a: 'start', s: 13, c: '#5d6779', w: 600 }) + T(x + 290, y + 20, z[1], { a: 'end', s: 15, c: farbe });
        });
        return s;
      };
      return '<svg viewBox="0 0 640 240" role="img" aria-label="sein: Name, Herkunft, Beruf, Eigenschaft, Ort – haben: Besitz, Familie, Zeit, Hunger, Schmerzen">' +
        spalte(12, 'sein', C.navy, [['Name', 'Ich bin Samir.'], ['Herkunft', 'Ich bin aus Kairo.'], ['Beruf', 'Ich bin Koch.'], ['Eigenschaft', 'Ich bin müde.'], ['Ort', 'Ich bin zu Hause.']]) +
        spalte(328, 'haben', C.gold, [['Besitz', 'Ich habe ein Auto.'], ['Familie', 'Ich habe zwei Kinder.'], ['Zeit', 'Ich habe Zeit.'], ['Gefühl', 'Ich habe Hunger.'], ['Krankheit', 'Ich habe Fieber.']]) + '</svg>';
    },
    // ----- Vokalwechsel -----
    'vokalwechsel': function () {
      var g = function (t) { return t.replace(/\[(.+?)\]/g, '<tspan fill="' + C.gold + '" font-weight="800">$1</tspan>'); };
      var kopf = ['Wechsel', 'ich', 'du', 'er / sie / es', 'wir'], xs = [62, 176, 316, 456, 584];
      var z = [['a → ä', 'fahre', 'f[ä]hrst', 'f[ä]hrt', 'fahren'], ['e → i', 'spreche', 'spr[i]chst', 'spr[i]cht', 'sprechen'], ['e → ie', 'lese', 'l[ie]st', 'l[ie]st', 'lesen'], ['au → äu', 'laufe', 'l[äu]fst', 'l[äu]ft', 'laufen']], s = '';
      s += '<rect x="246" y="6" width="280" height="236" rx="16" fill="#fff6e6" stroke="' + C.gold + '" stroke-width="2"/>';
      kopf.forEach(function (k, i) { s += T(xs[i], 32, k, { s: 15, c: '#5d6779', w: 700 }); });
      z.forEach(function (r, i) {
        var y = 52 + i * 46;
        s += '<rect x="12" y="' + y + '" width="100" height="36" rx="12" fill="' + C.navy + '"/>' + T(62, y + 25, r[0], { s: 17, c: '#fff' });
        for (var j = 1; j < 5; j++) s += T(xs[j], y + 25, g(r[j]), { s: 19, c: C.navy });
      });
      return '<svg viewBox="0 0 640 250" role="img" aria-label="Vokalwechsel nur bei du und er/sie/es: fährst, sprichst, liest, läufst">' + s + '</svg>';
    },
    // ----- Modalverben: Satzklammer -----
    'modal-klammer': function () {
      var kopf = [['Position 1', 92], ['Modalverb', 222], ['Mitte', 384], ['Ende: Infinitiv', 560]], s = '';
      var z = [['Ich', 'kann', 'gut Deutsch', 'sprechen.'], ['Wann', 'musst', 'du morgen', 'arbeiten?'], ['', 'Darfst', 'du heute Abend', 'kommen?'], ['Wir', 'möchten', 'keinen Kaffee', 'trinken.']];
      kopf.forEach(function (k) { s += T(k[1], 24, k[0], { s: 14, c: '#5d6779', w: 700 }); });
      z.forEach(function (r, i) {
        var y = 36 + i * 52;
        s += '<path d="M222,' + (y + 38) + ' V' + (y + 45) + ' H560 V' + (y + 38) + '" fill="none" stroke="' + C.gold + '" stroke-width="2"/>' +
          '<rect x="20" y="' + y + '" width="144" height="38" rx="12" fill="#eef3fb"/>' + T(92, y + 26, r[0] || '–', { s: 18, c: r[0] ? C.navy : '#94a3b8' }) +
          '<rect x="170" y="' + y + '" width="104" height="38" rx="12" fill="' + C.gold + '"/>' + T(222, y + 26, r[1], { s: 18, c: '#fff' }) +
          '<rect x="280" y="' + y + '" width="208" height="38" rx="12" fill="#f8fafc" stroke="#dde3ee"/>' + T(384, y + 26, r[2], { s: 17, c: '#334155' }) +
          '<rect x="494" y="' + y + '" width="132" height="38" rx="12" fill="' + C.navy + '"/>' + T(560, y + 26, r[3], { s: 18, c: '#fff' });
      });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Satzklammer: Modalverb auf Position 2, Infinitiv am Ende">' + s + '</svg>';
    },
    // ----- Modalverben: Bedeutungen -----
    'modal-bedeutung': function () {
      var k = [['können', 'يستطيع', 'Fähigkeit · Möglichkeit', C.navy], ['dürfen', 'مسموح', 'Erlaubnis · Verbot', C.n], ['müssen', 'يجب', 'Pflicht · Notwendigkeit', C.f], ['sollen', 'مطلوب منه', 'Auftrag · Rat', C.m],
               ['wollen', 'يريد', 'Plan · starker Wunsch', '#7c3aed'], ['möchten', 'يودّ', 'höflicher Wunsch', C.gold], ['mögen', 'يحبّ', 'gern haben', '#0e7490']], s = '';
      k.forEach(function (v, i) {
        var row = i < 4 ? 0 : 1, col = row ? i - 4 : i, w = 148, x = row ? 87 + col * 158 : 8 + col * 158, y = 10 + row * 118;
        s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="106" rx="16" fill="#fff" stroke="' + v[3] + '" stroke-width="2"/>' +
          '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="40" rx="16" fill="' + v[3] + '"/><rect x="' + x + '" y="' + (y + 24) + '" width="' + w + '" height="16" fill="' + v[3] + '"/>' +
          T(x + w / 2, y + 28, v[0], { s: 20, c: '#fff' }) + T(x + w / 2, y + 66, v[1], { s: 17, c: v[3], dir: 1 }) + T(x + w / 2, y + 92, v[2], { s: 12, c: '#5d6779', w: 600 });
      });
      return '<svg viewBox="0 0 640 240" role="img" aria-label="Bedeutungen der Modalverben">' + s + '</svg>';
    },
    // ----- Trennbare Verben -----
    'trennbar': function () {
      var s = '<rect x="200" y="8" width="240" height="56" rx="18" fill="#fff" stroke="#dde3ee" stroke-width="2"/>' +
        T(320, 46, '<tspan fill="' + C.gold + '">auf</tspan><tspan fill="#94a3b8"> | </tspan><tspan fill="' + C.navy + '">stehen</tspan>', { s: 28 });
      var box = function (x, w, t, f, c) { return '<rect x="' + x + '" y="118" width="' + w + '" height="46" rx="14" fill="' + f + '"/>' + T(x + w / 2, 148, t, { s: 21, c: c }); };
      s += box(24, 100, 'Ich', '#eef3fb', C.navy) + box(134, 120, 'stehe', C.navy, '#fff') + box(264, 210, 'um 7 Uhr', '#f8fafc', '#334155') + box(484, 130, 'auf.', C.gold, '#fff');
      s += '<path d="M380,66 C330,96 230,92 196,114" fill="none" stroke="' + C.navy + '" stroke-width="3" marker-end="url(#pf)"/>' +
        '<path d="M262,66 C300,100 500,84 545,114" fill="none" stroke="' + C.gold + '" stroke-width="3" marker-end="url(#pfg)"/>';
      s += T(194, 196, 'Position 2', { s: 14, c: '#5d6779', w: 700 }) + T(549, 196, 'Ende', { s: 14, c: '#5d6779', w: 700 }) +
        '<path d="M194,168 V176 H549 V168" fill="none" stroke="' + C.gold + '" stroke-width="2"/>' +
        T(320, 232, 'mit Modalverb: Ich muss um 7 Uhr <tspan fill="' + C.gold + '">auf</tspan>stehen.', { s: 16, c: '#334155' });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="aufstehen: Ich stehe um 7 Uhr auf.">' + PFEIL + s + '</svg>';
    },
    // ----- Imperativ -----
    'imperativ': function () {
      var sp = [['du', '<tspan fill="#94a3b8" text-decoration="line-through">du</tspan> komm<tspan fill="#94a3b8" text-decoration="line-through">st</tspan>', 'Komm!', 'ohne du, ohne -st', C.m],
                ['ihr', '<tspan fill="#94a3b8" text-decoration="line-through">ihr</tspan> kommt', 'Kommt!', 'ohne ihr', C.n],
                ['Sie', 'Sie kommen', 'Kommen Sie!', 'Verb + Sie', C.f]], s = '';
      sp.forEach(function (k, i) {
        var x = 10 + i * 210;
        s += '<rect x="' + x + '" y="8" width="200" height="226" rx="18" fill="#fff" stroke="' + k[4] + '" stroke-width="2"/>' +
          '<rect x="' + x + '" y="8" width="200" height="44" rx="18" fill="' + k[4] + '"/><rect x="' + x + '" y="34" width="200" height="18" fill="' + k[4] + '"/>' +
          T(x + 100, 38, k[0], { s: 22, c: '#fff' }) + T(x + 100, 92, k[1], { s: 20, c: C.navy }) +
          '<line x1="' + (x + 100) + '" y1="106" x2="' + (x + 100) + '" y2="136" stroke="' + C.gold + '" stroke-width="3" marker-end="url(#pfg)"/>' +
          '<rect x="' + (x + 20) + '" y="144" width="160" height="46" rx="14" fill="' + C.gold + '"/>' + T(x + 100, 175, k[2], { s: 22, c: '#fff' }) +
          T(x + 100, 216, k[3], { s: 13, c: '#5d6779', w: 600 });
      });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Imperativ: Komm! Kommt! Kommen Sie!">' + PFEIL + s + '</svg>';
    },
    // ----- W-Fragen -----
    'w-fragen': function () {
      var s = '', teile = [['Woher', 'W-Wort', 20, 130, C.navy, '#fff'], ['kommst', 'Verb', 160, 140, C.gold, '#fff'], ['du', 'Subjekt', 310, 100, '#eef3fb', C.navy], ['?', 'Ende', 420, 60, '#f8fafc', '#334155']];
      teile.forEach(function (t) { s += '<rect x="' + t[2] + '" y="8" width="' + t[3] + '" height="44" rx="14" fill="' + t[4] + '"/>' + T(t[2] + t[3] / 2, 38, t[0], { s: 22, c: t[5] }) + T(t[2] + t[3] / 2, 70, t[1], { s: 12, c: '#5d6779', w: 700 }); });
      s += T(500, 30, 'Position 1', { a: 'start', s: 13, c: C.navy, w: 700 }) + T(500, 50, 'Position 2', { a: 'start', s: 13, c: C.gold, w: 700 });
      var w = [['Wer?', 'مَن؟'], ['Was?', 'ماذا؟'], ['Wo?', 'أين؟'], ['Woher?', 'من أين؟'], ['Wohin?', 'إلى أين؟'], ['Wann?', 'متى؟'], ['Wie?', 'كيف؟'], ['Warum?', 'لماذا؟'], ['Wie viel?', 'كم؟'], ['Welcher?', 'أيّ؟']];
      w.forEach(function (k, i) {
        var col = i % 5, row = Math.floor(i / 5), x = 8 + col * 126, y = 90 + row * 74;
        s += '<rect x="' + x + '" y="' + y + '" width="118" height="64" rx="14" fill="#fff" stroke="#dde3ee" stroke-width="1.5"/>' +
          T(x + 59, y + 28, k[0], { s: 19, c: C.navy }) + T(x + 59, y + 52, k[1], { s: 14, c: '#5d6779', dir: 1 });
      });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="W-Fragen: W-Wort auf Position 1, Verb auf Position 2">' + s + '</svg>';
    },
    // ----- Ja/Nein-Fragen -----
    'ja-nein': function () {
      var s = '', teile = [['Kommst', 'Verb · Position 1', 20, 150, C.gold, '#fff'], ['du', 'Subjekt', 180, 90, '#eef3fb', C.navy], ['heute', 'Rest', 280, 120, '#f8fafc', '#334155'], ['?', '', 410, 50, '#f8fafc', '#334155']];
      teile.forEach(function (t) { s += '<rect x="' + t[2] + '" y="10" width="' + t[3] + '" height="46" rx="14" fill="' + t[4] + '"/>' + T(t[2] + t[3] / 2, 41, t[0], { s: 23, c: t[5] }) + T(t[2] + t[3] / 2, 74, t[1], { s: 12, c: '#5d6779', w: 700 }); });
      s += '<path d="M478,52 C510,50 540,36 566,16" fill="none" stroke="' + C.gold + '" stroke-width="4" marker-end="url(#pfg)"/>' + T(560, 62, 'Stimme ↑', { s: 13, c: C.gold, w: 700 });
      var a = [['Ja, ich komme.', 'Kommst du?', C.n], ['Nein, ich komme nicht.', 'Kommst du?', C.f], ['Doch, ich komme!', 'Kommst du nicht?', C.m]];
      a.forEach(function (k, i) {
        var x = 10 + i * 210;
        s += '<rect x="' + x + '" y="104" width="200" height="120" rx="18" fill="#fff" stroke="' + k[2] + '" stroke-width="2"/>' +
          T(x + 100, 140, k[1], { s: 14, c: '#5d6779', w: 600 }) +
          '<rect x="' + (x + 12) + '" y="158" width="176" height="48" rx="14" fill="' + k[2] + '"/>' + T(x + 100, 189, k[0], { s: 16, c: '#fff' });
      });
      return '<svg viewBox="0 0 640 235" role="img" aria-label="Ja/Nein-Frage: Verb auf Position 1; Antworten ja, nein, doch">' + PFEIL + s + '</svg>';
    },
    // ----- Satzstellung: Felder -----
    'satz-felder': function () {
      var kopf = [['Position 1', 80], ['Position 2', 206], ['Mitte', 372], ['Ende', 558]], s = '';
      var z = [['Ich', 'fahre', 'heute nach Berlin.', ''], ['Heute', 'fahre', 'ich nach Berlin.', ''], ['Heute', 'muss', 'ich nach Berlin', 'fahren.'], ['Heute', 'bin', 'ich nach Berlin', 'gefahren.']];
      kopf.forEach(function (k) { s += T(k[1], 22, k[0], { s: 14, c: '#5d6779', w: 700 }); });
      z.forEach(function (r, i) {
        var y = 34 + i * 52;
        s += '<rect x="12" y="' + y + '" width="136" height="40" rx="12" fill="' + (i ? '#e0f2fe' : '#eef3fb') + '"/>' + T(80, y + 27, r[0], { s: 18, c: C.navy }) +
          '<rect x="154" y="' + y + '" width="104" height="40" rx="12" fill="' + C.gold + '"/>' + T(206, y + 27, r[1], { s: 18, c: '#fff' }) +
          '<rect x="264" y="' + y + '" width="216" height="40" rx="12" fill="#f8fafc" stroke="#dde3ee"/>' + T(372, y + 27, r[2], { s: 16, c: '#334155' }) +
          '<rect x="486" y="' + y + '" width="144" height="40" rx="12" fill="' + (r[3] ? C.navy : '#f1f5f9') + '"/>' + T(558, y + 27, r[3] || '–', { s: 17, c: r[3] ? '#fff' : '#94a3b8' });
      });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Satzstellung: Verb auf Position 2, zweiter Verbteil am Ende">' + s + '</svg>';
    },
    // ----- Mittelfeld: Objekte und TeKaMoLo -----
    'mittelfeld': function () {
      var s = '', z = [['Nomen + Nomen', 'dem Kind', 'Dativ', C.navy, 'den Ball', 'Akkusativ', C.gold], ['Pronomen + Nomen', 'ihn', 'Akk.-Pronomen', C.gold, 'dem Kind', 'Dativ', C.navy], ['Pronomen + Pronomen', 'ihn', 'Akkusativ', C.gold, 'ihm', 'Dativ', C.navy]];
      z.forEach(function (r, i) {
        var y = 20 + i * 42;
        s += T(12, y + 26, r[0], { a: 'start', s: 13, c: '#5d6779', w: 700 }) + T(196, y + 26, 'Ich gebe', { s: 17, c: C.navy }) +
          '<rect x="246" y="' + y + '" width="150" height="36" rx="12" fill="' + r[3] + '"/>' + T(321, y + 24, r[1], { s: 17, c: '#fff' }) +
          '<rect x="404" y="' + y + '" width="150" height="36" rx="12" fill="' + r[6] + '"/>' + T(479, y + 24, r[4], { s: 17, c: '#fff' }) + T(566, y + 24, '.', { s: 17, c: C.navy }) + (i ? '' : T(12, y - 6, '<tspan fill="' + C.navy + '">■ Dativ</tspan>   <tspan fill="' + C.gold + '">■ Akkusativ</tspan>', { a: 'start', s: 12, w: 700 }));
      });
      var t = [['Te', 'wann?', 'heute'], ['Ka', 'warum?', 'wegen des Regens'], ['Mo', 'wie?', 'mit dem Bus'], ['Lo', 'wo / wohin?', 'zur Arbeit']];
      t.forEach(function (k, i) {
        var x = 10 + i * 156;
        s += '<rect x="' + x + '" y="150" width="148" height="88" rx="16" fill="#fff" stroke="' + C.gold + '" stroke-width="2"/>' +
          T(x + 74, 178, k[0], { s: 22, c: C.gold }) + T(x + 74, 202, k[1], { s: 13, c: '#5d6779', w: 700 }) + T(x + 74, 226, k[2], { s: 14, c: C.navy });
        if (i < 3) s += T(x + 152, 200, '→', { s: 16, c: C.gold });
      });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Reihenfolge im Mittelfeld: Dativ vor Akkusativ, Pronomen zuerst; TeKaMoLo">' + s + '</svg>';
    },
    // ----- Plural: fünf Typen -----
    'plural-typen': function () {
      var g = function (t) { return t.replace(/\[(.+?)\]/g, '<tspan fill="' + C.gold + '" font-weight="800">$1</tspan>'); };
      var k = [['-e / ¨-e', 'der Tisch', 'die Tisch[e]', 'der Stuhl', 'die St[ü]hl[e]'], ['-(e)n', 'die Lampe', 'die Lampe[n]', 'die Frau', 'die Frau[en]'], ['-er / ¨-er', 'das Kind', 'die Kind[er]', 'das Buch', 'die B[ü]ch[er]'],
               ['-s', 'das Auto', 'die Auto[s]', 'das Handy', 'die Handy[s]'], ['– / ¨', 'der Lehrer', 'die Lehrer', 'der Apfel', 'die [Ä]pfel']], s = '';
      k.forEach(function (v, i) {
        var x = 6 + i * 127;
        s += '<rect x="' + x + '" y="8" width="120" height="196" rx="16" fill="#fff" stroke="' + C.p + '" stroke-width="2"/>' +
          '<rect x="' + x + '" y="8" width="120" height="40" rx="16" fill="' + C.p + '"/><rect x="' + x + '" y="30" width="120" height="18" fill="' + C.p + '"/>' +
          T(x + 60, 35, v[0], { s: 17, c: '#fff' }) +
          T(x + 60, 80, v[1], { s: 14, c: '#5d6779' }) + T(x + 60, 104, g(v[2]), { s: 16, c: C.navy }) +
          '<line x1="' + (x + 16) + '" y1="128" x2="' + (x + 104) + '" y2="128" stroke="#e2e8f0"/>' +
          T(x + 60, 160, v[3], { s: 14, c: '#5d6779' }) + T(x + 60, 184, g(v[4]), { s: 16, c: C.navy });
      });
      s += T(320, 232, 'Im Plural immer: die', { s: 13, c: C.p, w: 700 });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Fünf Pluraltypen: -e, -(e)n, -er, -s, ohne Endung">' + s + '</svg>';
    },
    // ----- Artikel: bestimmt, unbestimmt, ohne -----
    'artikel-wahl': function () {
      var s = '<rect x="10" y="8" width="290" height="50" rx="16" fill="#fff6e6" stroke="' + C.gold + '" stroke-width="2"/>' +
        T(155, 40, 'Ich habe <tspan fill="' + C.m + '" font-weight="800">einen</tspan> Hund.', { s: 19, c: C.navy }) +
        '<rect x="340" y="8" width="290" height="50" rx="16" fill="#eef3fb" stroke="' + C.navy + '" stroke-width="2"/>' +
        T(485, 40, '<tspan fill="' + C.m + '" font-weight="800">Der</tspan> Hund heißt Rex.', { s: 19, c: C.navy }) +
        '<line x1="302" y1="33" x2="336" y2="33" stroke="' + C.gold + '" stroke-width="3" marker-end="url(#pfg)"/>' +
        T(155, 76, 'neu', { s: 13, c: C.gold, w: 700 }) + T(485, 76, 'schon bekannt', { s: 13, c: C.navy, w: 700 });
      var k = [['bestimmt', 'der · die · das · die', 'bekannt, einmalig', 'die Sonne, der Chef', C.navy], ['unbestimmt', 'ein · eine · ein · –', 'neu, einer von vielen', 'ein Apfel, eine Idee', C.gold], ['ohne Artikel', '–', 'Beruf, Herkunft, Menge', 'Ich bin Koch. Ich trinke Tee.', '#64748b']];
      k.forEach(function (v, i) {
        var x = 10 + i * 210;
        s += '<rect x="' + x + '" y="94" width="200" height="144" rx="16" fill="#fff" stroke="' + v[4] + '" stroke-width="2"/>' +
          '<rect x="' + x + '" y="94" width="200" height="38" rx="16" fill="' + v[4] + '"/><rect x="' + x + '" y="114" width="200" height="18" fill="' + v[4] + '"/>' +
          T(x + 100, 120, v[0], { s: 17, c: '#fff' }) + T(x + 100, 160, v[1], { s: 16, c: C.navy }) + T(x + 100, 190, v[2], { s: 13, c: '#5d6779', w: 600 }) + T(x + 100, 220, v[3], { s: 13, c: v[4] });
      });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="bestimmter, unbestimmter und kein Artikel">' + PFEIL + s + '</svg>';
    },
    // ----- Negation: kein oder nicht -----
    'negation': function () {
      var s = '<rect x="150" y="8" width="340" height="56" rx="18" fill="' + C.navy + '"/>' +
        T(320, 32, 'Nomen mit ein / eine …', { s: 16, c: '#fff' }) + T(320, 54, 'oder Nomen ohne Artikel?', { s: 16, c: '#fff' }) +
        '<path d="M230,66 C200,84 160,86 150,102" fill="none" stroke="' + C.f + '" stroke-width="3" marker-end="url(#pf)"/>' +
        '<path d="M410,66 C440,84 480,86 490,102" fill="none" stroke="' + C.n + '" stroke-width="3" marker-end="url(#pf)"/>' +
        T(150, 80, 'ja', { s: 15, c: C.f, w: 800 }) + T(492, 80, 'nein', { s: 15, c: C.n, w: 800 });
      var box = function (x, kopf, farbe, z) {
        var r = '<rect x="' + x + '" y="108" width="290" height="130" rx="18" fill="#fff" stroke="' + farbe + '" stroke-width="2"/>' +
          '<rect x="' + (x + 85) + '" y="98" width="120" height="34" rx="12" fill="' + farbe + '"/>' + T(x + 145, 122, kopf, { s: 19, c: '#fff' });
        z.forEach(function (l, i) { r += T(x + 145, 162 + i * 26, l, { s: 15, c: C.navy }); });
        return r;
      };
      s += box(10, 'kein', C.f, ['ein Auto → kein Auto', 'Zeit → keine Zeit', 'Kinder → keine Kinder']) +
        box(340, 'nicht', C.n, ['Ich komme nicht.', 'Das ist nicht mein Auto.', 'Er ist nicht müde.']);
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Negation: kein vor Nomen ohne bestimmten Artikel, sonst nicht">' + PFEIL + s + '</svg>';
    },
    // ----- Verben mit Dativ und Akkusativ: wem? was? -----
    'wem-was': function () {
      var person = function (x, farbe, name) {
        return '<circle cx="' + x + '" cy="44" r="20" fill="' + farbe + '"/>' +
          '<path d="M' + (x - 30) + ',122 Q' + (x - 30) + ',72 ' + x + ',70 Q' + (x + 30) + ',72 ' + (x + 30) + ',122 Z" fill="' + farbe + '"/>' +
          T(x, 146, name, { s: 15, c: farbe });
      };
      var s = person(80, '#64748b', 'Ich') + person(560, C.navy, 'meine Mutter') +
        '<rect x="282" y="54" width="76" height="56" rx="8" fill="' + C.gold + '"/><rect x="314" y="54" width="12" height="56" fill="#fff" opacity=".7"/>' +
        '<rect x="282" y="76" width="76" height="10" fill="#fff" opacity=".7"/>' +
        '<line x1="120" y1="82" x2="272" y2="82" stroke="' + C.gold + '" stroke-width="3" marker-end="url(#pfg)"/>' +
        '<line x1="368" y1="82" x2="518" y2="82" stroke="' + C.navy + '" stroke-width="3" marker-end="url(#pf)"/>' +
        T(320, 40, 'was? → Akkusativ', { s: 14, c: C.gold, w: 800 }) + T(445, 70, 'wem? → Dativ', { s: 14, c: C.navy, w: 800 }) +
        T(320, 132, 'die Sache', { s: 13, c: C.gold, w: 700 }) + T(560, 166, 'die Person', { s: 13, c: C.navy, w: 700 }) +
        '<rect x="20" y="182" width="600" height="52" rx="16" fill="#f8fafc" stroke="#e2e8f0"/>' +
        T(320, 216, 'Ich schenke <tspan fill="' + C.navy + '" font-weight="800">meiner Mutter</tspan> <tspan fill="' + C.gold + '" font-weight="800">einen Schal</tspan>.', { s: 20, c: C.navy });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Ich schenke meiner Mutter einen Schal: Person im Dativ, Sache im Akkusativ">' + PFEIL + s + '</svg>';
    },
    // ----- Verben mit Dativ: acht Kacheln -----
    'dativ-verben': function () {
      var v = [['helfen', 'Ich helfe dir.'], ['danken', 'Ich danke Ihnen.'], ['antworten', 'Antworte mir!'], ['gratulieren', 'Wir gratulieren ihr.'],
               ['gefallen', 'Das gefällt mir.'], ['schmecken', 'Schmeckt es dir?'], ['gehören', 'Das gehört ihm.'], ['passen', 'Passt es euch?']], s = '';
      s += '<rect x="200" y="6" width="240" height="40" rx="14" fill="' + C.navy + '"/>' + T(320, 33, 'Verb + Dativ (wem?)', { s: 18, c: '#fff' });
      v.forEach(function (k, i) {
        var x = 8 + (i % 4) * 158, y = 60 + Math.floor(i / 4) * 92, farbe = i < 4 ? C.navy : C.gold;
        s += '<rect x="' + x + '" y="' + y + '" width="150" height="82" rx="16" fill="#fff" stroke="' + farbe + '" stroke-width="2"/>' +
          T(x + 75, y + 32, k[0], { s: 19, c: farbe }) + T(x + 75, y + 62, k[1], { s: 14, c: C.navy, w: 600 });
      });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Acht wichtige Verben mit Dativ">' + s + '</svg>';
    },
    // ----- Perfekt mit sein: Bewegung, Veränderung, Ausnahmen -----
    'perf-sein': function () {
      var k = [['Bewegung', 'von A nach B', ['gehen → ist gegangen', 'fahren → ist gefahren', 'fliegen → ist geflogen'], C.navy],
               ['Veränderung', 'Zustand 1 → Zustand 2', ['aufwachen → ist aufgewacht', 'einschlafen → ist eingeschlafen', 'wachsen → ist gewachsen'], C.n],
               ['Ausnahmen', 'immer mit sein', ['sein → ist gewesen', 'bleiben → ist geblieben', 'werden → ist geworden'], C.gold]], s = '';
      k.forEach(function (v, i) {
        var x = 8 + i * 210;
        s += '<rect x="' + x + '" y="8" width="202" height="230" rx="16" fill="#fff" stroke="' + v[3] + '" stroke-width="2"/>' +
          '<rect x="' + x + '" y="8" width="202" height="40" rx="16" fill="' + v[3] + '"/><rect x="' + x + '" y="30" width="202" height="18" fill="' + v[3] + '"/>' +
          T(x + 101, 35, v[0], { s: 18, c: '#fff' }) + T(x + 101, 70, v[1], { s: 13, c: '#5d6779', w: 700 });
        v[2].forEach(function (z, j) { s += T(x + 101, 178 + j * 22, z, { s: 13, c: C.navy, w: 600 }); });
      });
      // Bewegung: A → B
      s += '<circle cx="48" cy="118" r="16" fill="' + C.navy + '"/>' + T(48, 124, 'A', { s: 15, c: '#fff' }) +
        '<circle cx="170" cy="118" r="16" fill="' + C.navy + '"/>' + T(170, 124, 'B', { s: 15, c: '#fff' }) +
        '<line x1="68" y1="118" x2="146" y2="118" stroke="' + C.navy + '" stroke-width="3" stroke-dasharray="6 5" marker-end="url(#pf)"/>';
      // Veränderung: Mond → Sonne
      s += '<circle cx="262" cy="118" r="18" fill="#94a3b8"/><circle cx="270" cy="112" r="16" fill="#fff"/>' + T(262, 150, 'schlafen', { s: 12, c: '#5d6779', w: 700 }) +
        '<line x1="290" y1="118" x2="350" y2="118" stroke="' + C.n + '" stroke-width="3" marker-end="url(#pf)"/>' +
        '<circle cx="380" cy="118" r="16" fill="' + C.gold + '"/>' + T(380, 150, 'wach', { s: 12, c: '#5d6779', w: 700 });
      // Ausnahmen: sein
      s += '<rect x="458" y="94" width="104" height="48" rx="14" fill="#fff6e6" stroke="' + C.gold + '" stroke-width="2"/>' + T(510, 126, 'ist + …', { s: 20, c: C.gold });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Perfekt mit sein: Bewegung von A nach B, Veränderung, sein, bleiben, werden">' + PFEIL + s + '</svg>';
    },
    // ----- Partizip II: Vokalgruppen der unregelmäßigen Verben -----
    'ablaut': function () {
      var g = function (t) { return t.replace(/\[(.+?)\]/g, '<tspan fill="' + C.gold + '" font-weight="800">$1</tspan>'); };
      var k = [['ei → ie', 'schr[ei]ben', 'geschr[ie]ben'], ['ie → o', 'fl[ie]gen', 'gefl[o]gen'], ['i → u', 'tr[i]nken', 'getr[u]nken'], ['i → o', 'beg[i]nnen', 'beg[o]nnen'],
               ['e → o', 'spr[e]chen', 'gespr[o]chen'], ['e → e', 's[e]hen', 'ges[e]hen'], ['a → a', 'f[a]hren', 'gef[a]hren'], ['Mischverb', 'br[ing]en', 'gebr[ach]t']], s = '';
      k.forEach(function (v, i) {
        var x = 8 + (i % 4) * 158, y = 8 + Math.floor(i / 4) * 118, farbe = i < 7 ? C.navy : C.p;
        s += '<rect x="' + x + '" y="' + y + '" width="150" height="110" rx="16" fill="#fff" stroke="' + farbe + '" stroke-width="2"/>' +
          '<rect x="' + (x + 25) + '" y="' + (y + 10) + '" width="100" height="28" rx="10" fill="' + farbe + '"/>' + T(x + 75, y + 30, v[0], { s: 15, c: '#fff' }) +
          T(x + 75, y + 64, g(v[1]), { s: 16, c: '#5d6779' }) + T(x + 75, y + 94, g(v[2]), { s: 18, c: C.navy });
      });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Vokalwechsel im Partizip II: schreiben – geschrieben, fliegen – geflogen, trinken – getrunken …">' + s + '</svg>';
    },
    // ----- Präteritum der Modalverben: kein Umlaut + -te -----
    'modal-praet': function () {
      var g = function (t) { return t.replace(/\[(.+?)\]/g, '<tspan fill="' + C.gold + '" font-weight="800">$1</tspan>'); };
      var k = [['können', 'k[o]nn[te]'], ['müssen', 'm[u]ss[te]'], ['dürfen', 'd[u]rf[te]'], ['mögen', 'm[och][te]'], ['wollen', 'woll[te]'], ['sollen', 'soll[te]']], s = '';
      k.forEach(function (v, i) {
        var x = 8 + i * 105;
        s += '<rect x="' + x + '" y="8" width="98" height="104" rx="14" fill="#fff" stroke="' + C.navy + '" stroke-width="2"/>' +
          T(x + 49, 40, v[0], { s: 16, c: '#5d6779' }) + T(x + 49, 66, '↓', { s: 18, c: C.gold }) + T(x + 49, 96, g(v[1]), { s: 18, c: C.navy });
      });
      s += T(320, 140, 'ohne Umlaut  +  -te', { s: 17, c: C.gold, w: 800 });
      var e = [['ich', 'konnte'], ['du', 'konntest'], ['er/sie/es', 'konnte'], ['wir', 'konnten'], ['ihr', 'konntet'], ['sie/Sie', 'konnten']];
      e.forEach(function (v, i) {
        var x = 8 + i * 105;
        s += '<rect x="' + x + '" y="158" width="98" height="78" rx="14" fill="' + (i === 0 || i === 2 ? '#fff6e6' : '#eef3fb') + '"/>' +
          T(x + 49, 188, v[0], { s: 14, c: '#5d6779', w: 700 }) + T(x + 49, 218, v[1], { s: 16, c: C.navy });
      });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Präteritum der Modalverben: konnte, musste, durfte, mochte, wollte, sollte">' + s + '</svg>';
    },
    // ----- Zeitengebrauch: Zeitstrahl -----
    'zeiten': function () {
      var s = '<line x1="16" y1="104" x2="620" y2="104" stroke="' + C.navy + '" stroke-width="4" marker-end="url(#pf)"/>';
      var p = [[86, 'Plusquamperfekt', 'B1', 'hatte gegessen', '#94a3b8'], [236, 'Perfekt', 'oder Präteritum', 'habe gegessen · aß', C.navy], [400, 'Präsens', 'jetzt', 'esse', C.n], [540, 'Futur I (B1)', 'Präsens + morgen', 'werde essen · esse morgen', C.gold]];
      p.forEach(function (v) {
        s += '<circle cx="' + v[0] + '" cy="104" r="11" fill="' + v[4] + '" stroke="#fff" stroke-width="3"/>' +
          T(v[0], 44, v[1], { s: 16, c: v[4] }) + T(v[0], 68, v[2], { s: 13, c: '#5d6779', w: 700 }) + T(v[0], 140, v[3], { s: 14, c: C.navy, w: 600 });
      });
      s += '<rect x="20" y="166" width="290" height="70" rx="16" fill="#eef3fb"/>' + T(165, 194, 'gesprochen: meist Perfekt', { s: 15, c: C.navy }) + T(165, 220, 'aber: war, hatte, konnte, musste …', { s: 13, c: '#5d6779', w: 700 }) +
        '<rect x="330" y="166" width="290" height="70" rx="16" fill="#fff6e6"/>' + T(475, 194, 'geschrieben: meist Präteritum', { s: 15, c: C.gold }) + T(475, 220, 'Zeitung, Bericht, Märchen', { s: 13, c: '#5d6779', w: 700 });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Zeitstrahl: Plusquamperfekt, Perfekt und Präteritum, Präsens, Futur I">' + PFEIL + s + '</svg>';
    },
    // ----- Reflexive und reziproke Verben -----
    'reflexiv': function () {
      var kopf = function (x, y, farbe) {
        return '<circle cx="' + x + '" cy="' + y + '" r="16" fill="' + farbe + '"/>' +
          '<path d="M' + (x - 24) + ',' + (y + 60) + ' Q' + (x - 24) + ',' + (y + 22) + ' ' + x + ',' + (y + 20) + ' Q' + (x + 24) + ',' + (y + 22) + ' ' + (x + 24) + ',' + (y + 60) + ' Z" fill="' + farbe + '"/>';
      };
      var box = function (x, farbe, titel) {
        return '<rect x="' + x + '" y="8" width="200" height="230" rx="16" fill="#fff" stroke="' + farbe + '" stroke-width="2"/>' + T(x + 100, 34, titel, { s: 15, c: farbe });
      };
      var s = box(8, C.navy, 'nicht reflexiv') + box(220, C.gold, 'reflexiv') + box(432, C.n, 'reziprok');
      s += kopf(56, 64, C.navy) + '<rect x="118" y="100" width="70" height="30" rx="10" fill="#94a3b8"/><circle cx="134" cy="132" r="7" fill="#475569"/><circle cx="172" cy="132" r="7" fill="#475569"/>' +
        '<line x1="84" y1="98" x2="112" y2="110" stroke="' + C.navy + '" stroke-width="3" marker-end="url(#pf)"/>' +
        T(108, 182, 'Ich wasche', { s: 15, c: C.navy }) + T(108, 206, '<tspan fill="' + C.navy + '" font-weight="800">das Auto</tspan>.', { s: 15, c: C.navy });
      s += kopf(320, 64, C.gold) + '<path d="M344,92 C392,70 392,140 346,124" fill="none" stroke="' + C.gold + '" stroke-width="3" marker-end="url(#pfg)"/>' +
        T(320, 182, 'Ich wasche', { s: 15, c: C.navy }) + T(320, 206, '<tspan fill="' + C.gold + '" font-weight="800">mich</tspan>.', { s: 15, c: C.navy });
      s += kopf(480, 64, C.n) + kopf(584, 64, C.n) +
        '<line x1="508" y1="96" x2="552" y2="96" stroke="' + C.n + '" stroke-width="3" marker-end="url(#pf)"/>' +
        '<line x1="556" y1="116" x2="512" y2="116" stroke="' + C.n + '" stroke-width="3" marker-end="url(#pf)"/>' +
        T(532, 182, 'Sie treffen', { s: 15, c: C.navy }) + T(532, 206, '<tspan fill="' + C.n + '" font-weight="800">sich</tspan>. (einander)', { s: 15, c: C.navy });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Ich wasche das Auto, ich wasche mich, sie treffen sich">' + PFEIL + s + '</svg>';
    },
    // ----- Wechselpräpositionen: Wo? + Dativ / Wohin? + Akkusativ -----
    'wo-wohin': function () {
      var tisch = function (x) {
        return '<rect x="' + (x + 30) + '" y="112" width="190" height="12" rx="4" fill="#8b5e34"/>' +
          '<rect x="' + (x + 44) + '" y="124" width="10" height="56" fill="#8b5e34"/><rect x="' + (x + 196) + '" y="124" width="10" height="56" fill="#8b5e34"/>';
      };
      var buch = function (x, y, farbe) { return '<rect x="' + x + '" y="' + y + '" width="54" height="20" rx="3" fill="' + farbe + '"/><rect x="' + (x + 4) + '" y="' + (y + 4) + '" width="46" height="4" fill="#fff" opacity=".6"/>'; };
      var s = '<rect x="8" y="8" width="304" height="230" rx="16" fill="#eef3fb" stroke="' + C.navy + '" stroke-width="2"/>' +
        '<rect x="328" y="8" width="304" height="230" rx="16" fill="#fff6e6" stroke="' + C.gold + '" stroke-width="2"/>' +
        T(160, 38, 'Wo? → Dativ', { s: 19, c: C.navy }) + T(480, 38, 'Wohin? → Akkusativ', { s: 19, c: C.gold }) +
        tisch(30) + buch(128, 92, C.navy) + T(160, 76, '● ruht', { s: 13, c: '#5d6779', w: 700 }) +
        tisch(350) + buch(380, 54, '#cbd5e1') + buch(448, 92, C.gold) +
        '<path d="M410,52 C430,30 470,40 472,86" fill="none" stroke="' + C.gold + '" stroke-width="3" stroke-dasharray="6 5" marker-end="url(#pfg)"/>' +
        T(160, 206, 'Das Buch liegt', { s: 15, c: C.navy }) + T(160, 228, 'auf <tspan fill="' + C.navy + '" font-weight="800">dem</tspan> Tisch.', { s: 15, c: C.navy }) +
        T(480, 206, 'Ich lege das Buch', { s: 15, c: C.navy }) + T(480, 228, 'auf <tspan fill="' + C.gold + '" font-weight="800">den</tspan> Tisch.', { s: 15, c: C.navy });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Wo? Das Buch liegt auf dem Tisch (Dativ). Wohin? Ich lege das Buch auf den Tisch (Akkusativ)">' + PFEIL + s + '</svg>';
    },
    // ----- Verbpaare: stellen/stehen, legen/liegen … -----
    'verbpaare': function () {
      var k = [['stellen', 'stehen', 'senkrecht'], ['legen', 'liegen', 'waagerecht'], ['setzen', 'sitzen', 'Person / Tier'], ['hängen', 'hängen', 'an etwas'], ['stecken', 'stecken', 'in etwas']], s = '';
      s += T(130, 30, 'Wohin? + Akk. (Bewegung)', { s: 14, c: C.gold }) + T(470, 30, 'Wo? + Dativ (Position)', { s: 14, c: C.navy });
      k.forEach(function (v, i) {
        var y = 44 + i * 40;
        s += '<rect x="40" y="' + y + '" width="180" height="32" rx="10" fill="' + C.gold + '"/>' + T(130, y + 22, v[0] + ' (hat ge…t)', { s: 15, c: '#fff' }) +
          '<line x1="228" y1="' + (y + 16) + '" x2="372" y2="' + (y + 16) + '" stroke="#cbd5e1" stroke-width="2" marker-end="url(#pf)"/>' + T(300, y + 11, v[2], { s: 12, c: '#5d6779', w: 700 }) +
          '<rect x="380" y="' + y + '" width="180" height="32" rx="10" fill="' + C.navy + '"/>' + T(470, y + 22, v[1], { s: 15, c: '#fff' });
      });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Verbpaare: stellen – stehen, legen – liegen, setzen – sitzen, hängen – hängen, stecken – stecken">' + PFEIL + s + '</svg>';
    },
    // ----- Lokale Präpositionen: Woher? Wo? Wohin? -----
    'wo-woher': function () {
      var sp = [['Woher?', '← Dativ', '#94a3b8', ['aus der Schule', 'vom Arzt', 'von zu Hause', 'aus Kairo']],
                ['Wo?', '● Dativ', C.navy, ['in der Schule', 'beim Arzt', 'zu Hause', 'in Kairo']],
                ['Wohin?', '→ Akk. / Dativ', C.gold, ['in die Schule', 'zum Arzt', 'nach Hause', 'nach Kairo']]], s = '';
      sp.forEach(function (v, i) {
        var x = 8 + i * 212;
        s += '<rect x="' + x + '" y="8" width="200" height="230" rx="16" fill="#fff" stroke="' + v[2] + '" stroke-width="2"/>' +
          '<rect x="' + x + '" y="8" width="200" height="56" rx="16" fill="' + v[2] + '"/><rect x="' + x + '" y="44" width="200" height="20" fill="' + v[2] + '"/>' +
          T(x + 100, 34, v[0], { s: 19, c: '#fff' }) + T(x + 100, 56, v[1], { s: 13, c: '#fff', w: 700 });
        v[3].forEach(function (z, j) { s += T(x + 100, 98 + j * 38, z, { s: 16, c: C.navy, w: 600 }); });
      });
      s += '<line x1="208" y1="236" x2="220" y2="236" stroke="#cbd5e1"/>';
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Woher: aus der Schule, vom Arzt. Wo: in der Schule, beim Arzt. Wohin: in die Schule, zum Arzt">' + s + '</svg>';
    },
    // ----- Adjektivendungen Nominativ und Akkusativ -----
    'adj-na': function () {
      var g = function (t) { return t.replace(/\[(.+?)\]/g, '<tspan fill="' + C.gold + '" font-weight="800">$1</tspan>'); };
      var kopf = [['maskulin', C.m], ['feminin', C.f], ['neutral', C.n], ['Plural', C.p]];
      var z = [['Nominativ', ['der neu[e]', 'ein neu[er]'], ['die neu[e]', 'eine neu[e]'], ['das neu[e]', 'ein neu[es]'], ['die neu[en]', 'neu[e]']],
               ['Akkusativ', ['den neu[en]', 'einen neu[en]'], ['die neu[e]', 'eine neu[e]'], ['das neu[e]', 'ein neu[es]'], ['die neu[en]', 'neu[e]']]], s = '';
      kopf.forEach(function (k, i) {
        var x = 112 + i * 130;
        s += '<rect x="' + x + '" y="6" width="122" height="32" rx="10" fill="' + k[1] + '"/>' + T(x + 61, 28, k[0], { s: 15, c: '#fff' });
      });
      z.forEach(function (r, j) {
        var y = 48 + j * 92;
        s += T(56, y + 48, r[0], { s: 14, c: C.navy });
        for (var i = 1; i <= 4; i++) {
          var x = 112 + (i - 1) * 130, hl = j === 1 && i === 1;
          s += '<rect x="' + x + '" y="' + y + '" width="122" height="84" rx="12" fill="' + (hl ? '#fff6e6' : '#fff') + '" stroke="' + (hl ? C.gold : '#e2e8f0') + '" stroke-width="' + (hl ? 3 : 1.5) + '"/>' +
            T(x + 61, y + 34, g(r[i][0]), { s: 16, c: C.navy }) + T(x + 61, y + 66, g(r[i][1]), { s: 16, c: '#5d6779' });
        }
      });
      s += T(320, 238, 'Nur maskulin ändert sich im Akkusativ: -en', { s: 13, c: C.gold, w: 800 });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Adjektivendungen im Nominativ und Akkusativ nach der und ein">' + s + '</svg>';
    },
    // ----- Adjektivendungen Dativ -----
    'adj-dat': function () {
      var g = function (t) { return t.replace(/\[(.+?)\]/g, '<tspan fill="' + C.gold + '" font-weight="800">$1</tspan>'); };
      var kopf = [['maskulin', C.m], ['feminin', C.f], ['neutral', C.n], ['Plural', C.p]];
      var z = [['mit Artikel', ['dem neu[en]', 'einem neu[en]'], ['der neu[en]', 'einer neu[en]'], ['dem neu[en]', 'einem neu[en]'], ['den neu[en]', 'keinen neu[en]']],
               ['ohne Artikel', ['heiß[em] Tee', ''], ['kalt[er] Milch', ''], ['frisch[em] Brot', ''], ['nett[en] Leuten', '']]], s = '';
      kopf.forEach(function (k, i) {
        var x = 112 + i * 130;
        s += '<rect x="' + x + '" y="6" width="122" height="32" rx="10" fill="' + k[1] + '"/>' + T(x + 61, 28, k[0], { s: 15, c: '#fff' });
      });
      z.forEach(function (r, j) {
        var y = 48 + j * 96, h = j === 0 ? 88 : 62;
        s += T(56, y + h / 2 + 5, r[0], { s: 13, c: C.navy });
        for (var i = 1; i <= 4; i++) {
          var x = 112 + (i - 1) * 130;
          s += '<rect x="' + x + '" y="' + y + '" width="122" height="' + h + '" rx="12" fill="' + (j === 0 ? '#fff6e6' : '#fff') + '" stroke="' + (j === 0 ? C.gold : '#e2e8f0') + '" stroke-width="' + (j === 0 ? 2.5 : 1.5) + '"/>';
          if (j === 0) s += T(x + 61, y + 36, g(r[i][0]), { s: 16, c: C.navy }) + T(x + 61, y + 68, g(r[i][1]), { s: 16, c: '#5d6779' });
          else s += T(x + 61, y + 37, g(r[i][0]), { s: 15, c: C.navy });
        }
      });
      s += T(320, 236, 'Mit Artikel im Dativ immer -en · Plural-Nomen + -n', { s: 13, c: C.gold, w: 800 });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Adjektivendungen im Dativ mit und ohne Artikel">' + s + '</svg>';
    },
    // ----- Komparativ: drei Pyramiden -----
    'komparativ': function () {
      var s = '<rect x="0" y="0" width="640" height="245" rx="16" fill="#fdf6e9"/><circle cx="590" cy="42" r="22" fill="#f6c453"/>' +
        '<rect x="0" y="186" width="640" height="59" fill="#f1dcb0"/>';
      [[120, 70, 'groß', 'Positiv', '#5d6779'], [320, 112, 'größer', 'Komparativ', C.m], [520, 150, 'am größten', 'Superlativ (B1)', C.gold]].forEach(function (p) {
        var x = p[0], h = p[1], b = h * 0.75;
        s += '<polygon points="' + (x - b) + ',186 ' + x + ',' + (186 - h) + ' ' + (x + b) + ',186" fill="#e3b866"/>' +
             '<polygon points="' + x + ',' + (186 - h) + ' ' + (x + b) + ',186 ' + (x + b * 0.25) + ',186" fill="#c9974a"/>' +
             T(x, 210, p[2], { s: 17, c: p[4], w: 800 }) + T(x, 232, p[3], { s: 12, c: '#5d6779' });
      });
      s += T(320, 24, 'Die Cheops-Pyramide ist größer als die Mykerinos-Pyramide.', { s: 14, c: C.navy, w: 700 });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Drei Pyramiden: groß, größer, am größten">' + s + '</svg>';
    },
    // ----- Satzbau-Leiste (gemeinsam für pos0, pos1, nebensatz) -----
    'pos0': function () { return SATZ([[180, 'Ich lerne Deutsch,', 'n', 'Satz 1'], [84, 'denn', 'k', 'Position 0'], [62, 'ich', 'n', 'Position 1'], [92, 'möchte', 'v', 'Position 2'], [196, 'in Deutschland arbeiten.', 'n', 'Ende']],
      [['A', 'aber'], ['D', 'denn'], ['U', 'und'], ['S', 'sondern'], ['O', 'oder']], 'ADUSO: Position 0 – danach ganz normal: Subjekt, Verb …', 'Konnektoren auf Position 0: aber, denn, und, sondern, oder'); },
    'pos1': function () { return SATZ([[150, 'Ich bin müde,', 'n', 'Satz 1'], [96, 'deshalb', 'k', 'Position 1'], [74, 'gehe', 'v', 'Position 2'], [56, 'ich', 'n', 'Position 3'], [200, 'früh ins Bett.', 'n', 'Ende']],
      [['', 'deshalb'], ['', 'trotzdem'], ['', 'dann'], ['', 'außerdem'], ['', 'sonst']], 'Konnektor auf Position 1 – das Verb kommt sofort danach', 'Konnektoren auf Position 1: deshalb, trotzdem, dann, außerdem, sonst'); },
    'nebensatz': function () { return SATZ([[180, 'Ich lerne Deutsch,', 'n', 'Hauptsatz'], [72, 'weil', 'k', 'Konnektor'], [250, 'ich in Deutschland arbeiten', 'n', 'Mittelfeld'], [100, 'möchte.', 'v', 'Verb am Ende']],
      [['', 'weil'], ['', 'dass'], ['', 'wenn'], ['', 'ob'], ['', 'obwohl']], 'Nebensatz: das konjugierte Verb steht am Ende', 'Nebensatz mit weil, dass, wenn, ob, obwohl: Verb am Ende'); },
    // ----- Positions- und Direktionaladverbien -----
    'pos-adv': function () {
      var s = '<rect x="20" y="40" width="250" height="160" fill="#fff" stroke="' + C.navy + '" stroke-width="3"/><polygon points="10,42 145,4 280,42" fill="' + C.f + '"/>' +
        '<line x1="20" y1="120" x2="270" y2="120" stroke="' + C.navy + '" stroke-width="3"/><rect x="200" y="150" width="36" height="50" fill="#c9974a"/>' +
        T(110, 88, 'oben', { s: 18, c: C.m, w: 800 }) + T(110, 168, 'unten', { s: 18, c: C.m, w: 800 }) + T(218, 140, 'drinnen', { s: 13, c: C.n, w: 700 }) +
        T(300, 120, 'draußen', { s: 13, c: C.n, w: 700 }) + '<line x1="0" y1="200" x2="640" y2="200" stroke="#94a3b8" stroke-width="2"/>';
      s += '<circle cx="470" cy="96" r="14" fill="#f6c453"/><line x1="470" y1="110" x2="470" y2="160" stroke="' + C.navy + '" stroke-width="4"/>' +
        '<line x1="470" y1="160" x2="456" y2="196" stroke="' + C.navy + '" stroke-width="4"/><line x1="470" y1="160" x2="484" y2="196" stroke="' + C.navy + '" stroke-width="4"/>' +
        '<line x1="470" y1="124" x2="450" y2="146" stroke="' + C.navy + '" stroke-width="4"/><line x1="470" y1="124" x2="490" y2="146" stroke="' + C.navy + '" stroke-width="4"/>' +
        '<line x1="500" y1="70" x2="620" y2="70" stroke="' + C.gold + '" stroke-width="5" marker-end="url(#pfg)"/>' + T(560, 56, 'hin: weg von mir', { s: 13, c: C.gold, w: 800 }) +
        '<line x1="620" y1="130" x2="502" y2="130" stroke="' + C.m + '" stroke-width="5" marker-end="url(#pf)"/>' + T(560, 118, 'her: zu mir', { s: 13, c: C.m, w: 800 }) +
        T(470, 228, 'Wo? hier, dort, oben, unten · Wohin? hierher, dorthin, nach oben', { s: 13, c: C.navy, w: 700 });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Haus mit oben, unten, drinnen, draußen; Pfeile hin und her">' + PFEIL + s + '</svg>';
    },
    // ----- Partikeln in Sprechblasen -----
    'partikeln': function () {
      var s = '', g = function (t) { return t.replace(/\[(.+?)\]/g, '<tspan fill="' + C.gold + '" font-weight="800">$1</tspan>'); };
      [[20, 20, 'Komm [doch] mal vorbei!', 'freundliche Bitte'], [330, 20, 'Wie heißt du [denn]?', 'interessierte Frage'], [20, 128, 'Das ist [ja] toll!', 'Überraschung'], [330, 128, 'Das ist [eben] so.', 'nicht zu ändern']].forEach(function (b) {
        var x = b[0], y = b[1];
        s += '<rect x="' + x + '" y="' + y + '" width="290" height="70" rx="22" fill="#fff" stroke="' + C.navy + '" stroke-width="2"/>' +
          '<path d="M' + (x + 40) + ',' + (y + 70) + ' l-6,22 l26,-22z" fill="#fff" stroke="' + C.navy + '" stroke-width="2"/><rect x="' + (x + 30) + '" y="' + (y + 66) + '" width="34" height="6" fill="#fff"/>' +
          T(x + 145, y + 34, g(b[2]), { s: 19, c: C.navy, w: 700 }) + T(x + 145, y + 57, b[3], { s: 12, c: '#5d6779' });
      });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Sprechblasen mit den Partikeln doch, denn, ja, eben">' + s + '</svg>';
    },
    // ----- Wortbildung: Wortbausteine -----
    'wortbildung': function () {
      var s = '', rows = [[['das Haus', C.n], ['die Tür', C.f], ['die Haustür', C.f]], [['un-', C.gold], ['freundlich', C.navy], ['unfreundlich', C.navy]], [['frei', C.navy], ['-heit', C.gold], ['die Freiheit', C.f]], [['lesen', C.navy], ['-bar', C.gold], ['lesbar', C.navy]]];
      rows.forEach(function (r, i) {
        var y = 10 + i * 58;
        [[20, 150], [230, 150], [430, 190]].forEach(function (p, j) {
          s += '<rect x="' + p[0] + '" y="' + y + '" width="' + p[1] + '" height="46" rx="10" fill="' + (j === 2 ? '#fff6e6' : '#fff') + '" stroke="' + r[j][1] + '" stroke-width="2.5"/>' +
            T(p[0] + p[1] / 2, y + 30, r[j][0], { s: 17, c: r[j][1], w: 700 });
        });
        s += T(200, y + 31, '+', { s: 22, c: '#5d6779', w: 800 }) + T(405, y + 31, '=', { s: 22, c: '#5d6779', w: 800 });
      });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Wortbildung: Haus + Tür = Haustür, un + freundlich, frei + heit, lesen + bar">' + s + '</svg>';
    },
    // ----- Superlativ: Siegerpodest -----
    'superlativ': function () {
      var s = '<line x1="60" y1="200" x2="580" y2="200" stroke="#94a3b8" stroke-width="2"/>';
      [[120, 120, '2', 'schneller', 'Komparativ', C.m], [255, 80, '1', 'am schnellsten', 'Superlativ', C.gold], [390, 150, '3', 'schnell', 'Positiv', '#5d6779']].forEach(function (p) {
        var x = p[0], y = p[1];
        s += '<rect x="' + x + '" y="' + y + '" width="130" height="' + (200 - y) + '" rx="6" fill="' + (p[2] === '1' ? '#fff6e6' : '#fff') + '" stroke="' + p[5] + '" stroke-width="3"/>' +
          T(x + 65, y + 36, p[2], { s: 26, c: p[5], w: 800 }) +
          '<circle cx="' + (x + 65) + '" cy="' + (y - 22) + '" r="13" fill="' + (p[2] === '1' ? '#f6c453' : p[2] === '2' ? '#cbd5e1' : '#d6a46b') + '"/>' +
          T(x + 65, y - 44, p[3], { s: 16, c: p[5], w: 800 }) + T(x + 65, 222, p[4], { s: 12, c: '#5d6779' });
      });
      s += T(320, 240, 'der schnellste Läufer · Er läuft am schnellsten.', { s: 13, c: C.navy, w: 700 });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Podest: schnell, schneller, am schnellsten">' + s + '</svg>';
    },
    // ----- Präteritum: geschrieben vs. gesprochen -----
    'praeteritum': function () {
      var karte = function (x, kopf, farbe, zeilen, sym) {
        var r = '<rect x="' + x + '" y="14" width="296" height="186" rx="16" fill="#fff" stroke="' + farbe + '" stroke-width="2.5"/>' + sym +
          T(x + 148, 46, kopf, { s: 16, c: farbe, w: 800 });
        zeilen.forEach(function (z, i) { r += T(x + 148, 90 + i * 32, z, { s: 15, c: C.navy, w: i === 0 ? 700 : 400 }); });
        return r;
      };
      var buch = '<path d="M344,34 l18,-6 l18,6 v22 l-18,-6 l-18,6z" fill="#fff6e6" stroke="' + C.gold + '" stroke-width="2"/>';
      var blase = '<rect x="26" y="26" width="34" height="22" rx="8" fill="#eef3fb" stroke="' + C.m + '" stroke-width="2"/><path d="M34,48 l-4,8 l10,-8z" fill="' + C.m + '"/>';
      var s = karte(14, 'sprechen: Perfekt', C.m, ['Ich bin nach Kairo geflogen.', 'Wir haben viel gelacht.', 'Er hat mich angerufen.'], blase) +
              karte(330, 'schreiben: Präteritum', C.gold, ['Ich flog nach Kairo.', 'Wir lachten viel.', 'Er rief mich an.'], buch);
      s += T(320, 230, 'sein, haben, Modalverben, es gibt: auch beim Sprechen im Präteritum', { s: 13, c: C.f, w: 800 });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Perfekt beim Sprechen, Präteritum beim Schreiben">' + s + '</svg>';
    },
    // ----- Plusquamperfekt: Zeitstrahl -----
    'plusquam': function () {
      var s = PFEIL + '<line x1="30" y1="130" x2="610" y2="130" stroke="' + C.navy + '" stroke-width="4" marker-end="url(#pf)"/>';
      [[130, '1. zuerst', 'Plusquamperfekt', 'Ich hatte gegessen.', C.gold], [330, '2. danach', 'Präteritum / Perfekt', 'Dann kam der Gast.', C.m], [540, 'jetzt', 'Präsens', 'Ich erzähle.', C.f]].forEach(function (p) {
        s += '<circle cx="' + p[0] + '" cy="130" r="14" fill="' + p[4] + '"/>' + T(p[0], 98, p[1], { s: 14, c: p[4], w: 800 }) +
          T(p[0], 168, p[2], { s: 14, c: p[4], w: 800 }) + T(p[0], 192, p[3], { s: 15, c: C.navy });
      });
      s += T(320, 40, 'Vergangenheit in der Vergangenheit', { s: 16, c: C.navy, w: 800 }) + T(320, 232, 'hatte / war + Partizip II', { s: 14, c: C.gold, w: 800 });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Zeitstrahl: Plusquamperfekt vor Präteritum, dann jetzt">' + s + '</svg>';
    },
    // ----- Reflexivpronomen Akkusativ / Dativ -----
    'refl-dat': function () {
      var person = function (x, haende) {
        var r = '<circle cx="' + x + '" cy="70" r="18" fill="#f6c453"/><line x1="' + x + '" y1="88" x2="' + x + '" y2="150" stroke="' + C.navy + '" stroke-width="5"/>' +
          '<line x1="' + x + '" y1="150" x2="' + (x - 16) + '" y2="190" stroke="' + C.navy + '" stroke-width="5"/><line x1="' + x + '" y1="150" x2="' + (x + 16) + '" y2="190" stroke="' + C.navy + '" stroke-width="5"/>' +
          '<line x1="' + x + '" y1="104" x2="' + (x - 26) + '" y2="' + (haende ? 120 : 136) + '" stroke="' + C.navy + '" stroke-width="5"/><line x1="' + x + '" y1="104" x2="' + (x + 26) + '" y2="' + (haende ? 120 : 136) + '" stroke="' + C.navy + '" stroke-width="5"/>';
        if (haende) r += '<circle cx="' + (x - 28) + '" cy="122" r="9" fill="none" stroke="' + C.gold + '" stroke-width="3"/><circle cx="' + (x + 28) + '" cy="122" r="9" fill="none" stroke="' + C.gold + '" stroke-width="3"/>';
        return r;
      };
      var tropfen = function (x, y) { return '<path d="M' + x + ',' + y + ' q-6,10 0,14 q6,-4 0,-14z" fill="#60a5fa"/>'; };
      var s = '<rect x="10" y="10" width="300" height="225" rx="16" fill="#f8fafc" stroke="#e2e8f0"/><rect x="330" y="10" width="300" height="225" rx="16" fill="#f8fafc" stroke="#e2e8f0"/>' +
        person(100, false) + tropfen(70, 30) + tropfen(100, 22) + tropfen(130, 30) + tropfen(84, 100) + tropfen(118, 112) +
        person(420, true) + tropfen(392, 100) + tropfen(448, 100);
      s += T(230, 70, 'Ich wasche', { s: 16, c: C.navy, w: 700 }) + T(230, 98, 'mich.', { s: 22, c: C.m, w: 800 }) + T(230, 128, 'Akkusativ', { s: 13, c: C.m, w: 700 }) +
           T(545, 60, 'Ich wasche', { s: 16, c: C.navy, w: 700 }) + T(545, 88, 'mir', { s: 22, c: C.f, w: 800 }) + T(545, 112, 'die Hände.', { s: 16, c: C.navy, w: 700 }) +
           T(545, 140, 'Dativ + Akkusativ', { s: 13, c: C.f, w: 700 }) + T(320, 228, 'Gibt es schon ein Akkusativ-Objekt, steht das Reflexivpronomen im Dativ.', { s: 12, c: C.navy, w: 700 });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Ich wasche mich (Akkusativ) – Ich wasche mir die Hände (Dativ)">' + s + '</svg>';
    },
    // ----- trennbar / untrennbar -----
    'trennbar': function () {
      var k = function (x, y, w, t, f, bg) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="42" rx="9" fill="' + bg + '" stroke="' + f + '" stroke-width="2.5"/>' + T(x + w / 2, y + 28, t, { s: 19, c: f, w: 800 }); };
      var s = PFEIL + '<rect x="10" y="10" width="300" height="225" rx="16" fill="#f8fafc" stroke="#e2e8f0"/><rect x="330" y="10" width="300" height="225" rx="16" fill="#f8fafc" stroke="#e2e8f0"/>';
      s += T(160, 40, 'trennbar', { s: 17, c: C.gold, w: 800 }) + k(95, 56, 56, 'an', C.gold, '#fff6e6') + k(157, 56, 86, 'rufen', C.navy, '#eef3fb') +
           '<path d="M123,100 Q128,160 214,166" fill="none" stroke="' + C.gold + '" stroke-width="3" marker-end="url(#pfg)"/>' +
           T(128, 186, 'Ich rufe dich', { s: 17, c: C.navy, w: 700 }) + T(236, 186, 'an.', { s: 18, c: C.gold, w: 800 }) +
           T(160, 220, 'Präfix betont: ANrufen', { s: 12, c: '#5d6779' });
      s += T(480, 40, 'untrennbar', { s: 17, c: C.f, w: 800 }) + k(400, 56, 62, 'ver', C.f, '#fdecec') + k(462, 56, 104, 'stehen', C.navy, '#eef3fb') +
           T(480, 130, 'bleibt zusammen', { s: 14, c: C.f, w: 800 }) + T(480, 186, 'Ich verstehe dich.', { s: 17, c: C.navy, w: 700 }) +
           T(480, 220, 'be-, emp-, ent-, er-, ge-, miss-, ver-, zer-', { s: 12, c: '#5d6779' });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="anrufen trennt sich: Ich rufe dich an. verstehen bleibt zusammen">' + s + '</svg>';
    },
    // ----- Verben mit Präpositionen -----
    'verb-praep': function () {
      var k = function (x, y, w, t, f, bg) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="42" rx="9" fill="' + bg + '" stroke="' + f + '" stroke-width="2.5"/>' + T(x + w / 2, y + 28, t, { s: 17, c: f, w: 800 }); };
      var zeile = function (y, v, p, kas, kf, satz) {
        return k(40, y, 130, v, C.navy, '#eef3fb') + T(185, y + 29, '+', { s: 22, c: C.navy, w: 800 }) + k(200, y, 70, p, C.gold, '#fff6e6') +
          T(285, y + 29, '+', { s: 22, c: C.navy, w: 800 }) + k(300, y, 100, kas, kf, '#fff') + T(510, y + 27, satz, { s: 15, c: C.navy, w: 700 });
      };
      var s = T(320, 30, 'Verb + Präposition = ein Paar', { s: 16, c: C.navy, w: 800 }) +
        zeile(50, 'warten', 'auf', 'Akkusativ', C.m, 'Ich warte auf den Bus.') +
        zeile(112, 'teilnehmen', 'an', 'Dativ', C.f, 'Ich nehme am Kurs teil.') +
        zeile(174, 'sich freuen', 'über', 'Akkusativ', C.m, 'Ich freue mich über das Geschenk.');
      s += T(320, 238, 'Immer zusammen lernen!', { s: 13, c: C.f, w: 800 });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Verb plus Präposition plus Kasus: warten auf, teilnehmen an, sich freuen über">' + s + '</svg>';
    },
    // ----- Präpositionaladverbien: da(r)- / wo(r)- -----
    'pr-adv': function () {
      var k = function (x, y, w, t, f, bg) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="40" rx="9" fill="' + bg + '" stroke="' + f + '" stroke-width="2.5"/>' + T(x + w / 2, y + 27, t, { s: 17, c: f, w: 800 }); };
      var s = '<rect x="10" y="10" width="300" height="225" rx="16" fill="#f8fafc" stroke="#e2e8f0"/><rect x="330" y="10" width="300" height="225" rx="16" fill="#f8fafc" stroke="#e2e8f0"/>';
      s += T(160, 38, 'Sache', { s: 17, c: C.gold, w: 800 }) +
           k(60, 52, 52, 'da', C.gold, '#fff6e6') + k(116, 52, 36, 'r', C.f, '#fdecec') + k(156, 52, 60, 'auf', C.navy, '#eef3fb') + T(250, 79, '= darauf', { s: 15, c: C.navy, w: 800 }) +
           k(60, 100, 52, 'wo', C.gold, '#fff6e6') + k(116, 100, 36, 'r', C.f, '#fdecec') + k(156, 100, 60, 'auf', C.navy, '#eef3fb') + T(250, 127, '= worauf', { s: 15, c: C.navy, w: 800 }) +
           T(160, 172, 'Worauf wartest du?', { s: 15, c: C.navy, w: 700 }) + T(160, 198, 'Auf den Bus. – Ich warte darauf.', { s: 14, c: C.navy }) +
           T(160, 224, 'r nur vor Vokal: darauf, aber damit', { s: 12, c: C.f, w: 700 });
      s += T(480, 38, 'Person', { s: 17, c: C.m, w: 800 }) +
           k(395, 52, 60, 'auf', C.navy, '#eef3fb') + k(459, 52, 70, 'wen', C.m, '#eef3fb') + T(570, 79, '?', { s: 18, c: C.m, w: 800 }) +
           k(395, 100, 60, 'auf', C.navy, '#eef3fb') + k(459, 100, 70, 'ihn', C.m, '#eef3fb') +
           T(480, 172, 'Auf wen wartest du?', { s: 15, c: C.navy, w: 700 }) + T(480, 198, 'Auf Ali. – Ich warte auf ihn.', { s: 14, c: C.navy }) +
           T(480, 224, 'Präposition + Pronomen', { s: 12, c: C.m, w: 700 });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Sache: darauf, worauf. Person: auf wen, auf ihn">' + s + '</svg>';
    },
    // ----- B1 ab Einheit 55: Satzbau-Leisten -----
    'konj2': function () { return SATZ([[90, 'Ich', 'n', 'Subjekt'], [96, 'würde', 'v', 'Position 2'], [150, 'gern nach Luxor', 'n', 'Mittelfeld'], [100, 'fahren.', 'v', 'Infinitiv']],
      [['', 'hätte'], ['', 'wäre'], ['', 'könnte'], ['', 'müsste'], ['', 'käme']], 'würde + Infinitiv · oder die eigene Form', 'Ich würde gern nach Luxor fahren'); },
    'konj2-wunsch': function () { return SATZ([[70, 'Wenn', 'k', 'Konnektor'], [140, 'ich mehr Zeit', 'n', 'Mittelfeld'], [86, 'hätte,', 'v', 'Ende'], [86, 'würde', 'v', 'Position 1'], [120, 'ich reisen.', 'n', 'Hauptsatz']],
      [['', 'Wunsch'], ['', 'Bitte'], ['', 'Rat'], ['', 'Irreal']], 'Nicht wirklich: nur gedacht', 'Wenn ich mehr Zeit hätte, würde ich reisen'); },
    'passiv': function () { return SATZ([[130, 'Das Haus', 'n', 'Subjekt'], [80, 'wird', 'v', 'werden'], [140, 'von Ali', 'n', 'von + Dativ'], [120, 'gebaut.', 'v', 'Partizip II']],
      [['', 'wird'], ['', 'wurde'], ['', 'ist … worden'], ['', 'muss … werden']], 'Wichtig ist die Handlung, nicht die Person', 'Das Haus wird von Ali gebaut'); },
    'futur': function () { return SATZ([[90, 'Ich', 'n', 'Subjekt'], [90, 'werde', 'v', 'Position 2'], [170, 'nächstes Jahr', 'n', 'Zeit'], [130, 'heiraten.', 'v', 'Infinitiv']],
      [['', 'Plan'], ['', 'Versprechen'], ['', 'Vermutung'], ['', 'Prognose']], 'werden + Infinitiv', 'Ich werde nächstes Jahr heiraten'); },
    'werden': function () { return SATZ([[80, 'Es', 'n', 'Subjekt'], [80, 'wird', 'v', 'Position 2'], [110, 'bald', 'n', 'Mittelfeld'], [120, 'dunkel.', 'k', 'Ergänzung']],
      [['', 'Arzt · dunkel'], ['', 'kommen'], ['', 'gebaut'], ['', 'würde']], 'werden + Nomen/Adjektiv · + Infinitiv · + Partizip II', 'Es wird bald dunkel'); },
    'lassen': function () { return SATZ([[90, 'Ich', 'n', 'Subjekt'], [90, 'lasse', 'v', 'Position 2'], [170, 'mein Auto', 'n', 'Akkusativ'], [130, 'reparieren.', 'v', 'Infinitiv']],
      [['', 'machen lassen'], ['', 'erlauben'], ['', 'nicht stören'], ['', 'vergessen']], 'Ich mache es nicht selbst – ein anderer macht es', 'Ich lasse mein Auto reparieren'); },
    'pos-verben': function () { return SATZ([[110, 'Ich lege', 'v', 'Bewegung'], [100, 'das Buch', 'n', 'Akkusativ'], [160, 'auf den Tisch.', 'n', 'wohin? + Akk.'], [200, '→ Es liegt dort.', 'k', 'Position: wo?']],
      [['', 'legen – liegen'], ['', 'stellen – stehen'], ['', 'setzen – sitzen'], ['', 'hängen – hängen']], 'wohin? + Akkusativ · wo? + Dativ', 'Ich lege das Buch auf den Tisch. Es liegt auf dem Tisch'); },
    'genitiv': function () { return SATZ([[110, 'das Auto', 'n', 'Nomen'], [90, 'des', 'k', 'Artikel'], [110, 'Vaters', 'v', '-s / -es'], [60, '=', 'n', ''], [130, 'Vaters Auto', 'k', 'Name + s']],
      [['m', 'des Mannes'], ['n', 'des Kindes'], ['f', 'der Frau'], ['Pl', 'der Kinder']], 'Wessen? – Genitiv', 'das Auto des Vaters'); },
    'n-dekl': function () { return SATZ([[90, 'der', 'n', 'Nominativ'], [130, 'Student', 'n', 'ohne -en'], [60, '→', 'k', ''], [90, 'den', 'n', 'Akk./Dat./Gen.'], [150, 'Studenten', 'v', '+ -(e)n']],
      [['', '-e: Junge'], ['', '-ent: Student'], ['', '-ist: Polizist'], ['', 'Herr, Nachbar']], 'Nur maskulin – außer im Nominativ immer -(e)n', 'der Student, den Studenten'); },
    'adj-nomen': function () { return SATZ([[110, 'der', 'n', 'Artikel'], [150, 'Deutsche', 'v', 'Adjektiv als Nomen'], [60, '·', 'k', ''], [110, 'ein', 'n', 'Artikel'], [150, 'Deutscher', 'v', 'Endung wie Adjektiv']],
      [['', 'der Kranke'], ['', 'die Alte'], ['', 'ein Fremder'], ['', 'die Erwachsenen']], 'Großschreibung + Adjektivendung', 'der Deutsche, ein Deutscher'); },
    'etwas-neues': function () { return SATZ([[100, 'etwas', 'k', 'Wort davor'], [130, 'Neues', 'v', '-es'], [60, '·', 'k', ''], [100, 'das', 'k', 'Artikel'], [130, 'Gute', 'v', '-e']],
      [['', 'etwas'], ['', 'nichts'], ['', 'viel'], ['', 'wenig'], ['', 'alles']], 'Groß geschrieben – neutral', 'etwas Neues, das Gute'); },
    'indirekt': function () { return SATZ([[210, 'Können Sie mir sagen,', 'n', 'Einleitung'], [70, 'wann', 'k', 'W-Wort / ob'], [190, 'der Zug nach Berlin', 'n', 'Mittelfeld'], [100, 'fährt?', 'v', 'Verb am Ende']],
      [['', 'wann'], ['', 'wo'], ['', 'wie'], ['', 'warum'], ['', 'ob']], 'Höflich fragen: Verb am Ende', 'Können Sie mir sagen, wann der Zug nach Berlin fährt'); },
    'zu-inf': function () { return SATZ([[110, 'Ich habe', 'n', 'Hauptsatz'], [120, 'keine Lust,', 'k', 'Auslöser'], [150, 'heute Abend', 'n', 'Mittelfeld'], [70, 'zu', 'k', 'zu'], [100, 'kochen.', 'v', 'Infinitiv']],
      [['', 'Lust haben'], ['', 'versuchen'], ['', 'vergessen'], ['', 'Es ist wichtig']], 'zu direkt vor dem Infinitiv · einkaufen → einzukaufen', 'Ich habe keine Lust, heute Abend zu kochen'); },
    'ohne-zu': function () { return SATZ([[90, 'Ich', 'n', 'Subjekt'], [90, 'gehe', 'v', 'Position 2'], [130, 'heute', 'n', 'Mittelfeld'], [130, 'schwimmen.', 'v', 'Infinitiv ohne zu']],
      [['', 'Modalverben'], ['', 'werden'], ['', 'lassen'], ['', 'gehen'], ['', 'sehen / hören']], 'Nach diesen Verben: kein zu', 'Ich gehe heute schwimmen'); },
    'relativ': function () { return SATZ([[175, 'Das ist der Mann,', 'n', 'Hauptsatz'], [70, 'der', 'k', 'Relativpronomen'], [170, 'neben mir', 'n', 'Mittelfeld'], [100, 'wohnt.', 'v', 'Verb am Ende']],
      [['m', 'der / den / dem'], ['f', 'die / der'], ['n', 'das / dem'], ['Pl', 'die / denen']], 'Genus vom Nomen · Kasus vom Relativsatz', 'Das ist der Mann, der neben mir wohnt'); },
    'relativ-2': function () { return SATZ([[180, 'Das ist die Stadt,', 'n', 'Hauptsatz'], [90, 'in der', 'k', 'Präposition + Pronomen'], [130, 'ich', 'n', 'Mittelfeld'], [100, 'wohne.', 'v', 'Verb am Ende']],
      [['', 'mit dem'], ['', 'in der'], ['', 'dessen'], ['', 'wo'], ['', 'was']], 'Die Präposition steht vor dem Relativpronomen', 'Das ist die Stadt, in der ich wohne'); },
    'wenn-als': function () { return SATZ([[60, 'Als', 'k', 'einmal'], [130, 'ich in Kairo', 'n', 'Mittelfeld'], [86, 'war,', 'v', 'Ende'], [86, 'habe', 'v', 'Position 1'], [170, 'ich dich besucht.', 'n', 'Hauptsatz']],
      [['', 'als = einmal'], ['', 'wenn = immer'], ['', 'wenn = Zukunft'], ['', 'wenn = Bedingung']], 'Einmal in der Vergangenheit: als', 'Als ich in Kairo war, habe ich dich besucht'); },
    'temporal': function () { var s = PFEIL + '<line x1="30" y1="120" x2="610" y2="120" stroke="' + C.navy + '" stroke-width="4" marker-end="url(#pf)"/>';
      [[110, 'bevor', 'Danach kommt B.', C.gold], [250, 'während', 'gleichzeitig', C.m], [390, 'nachdem', 'A ist schon fertig.', C.f], [530, 'seit / bis', 'Anfang / Ende', '#16a34a']].forEach(function (p) {
        s += '<circle cx="' + p[0] + '" cy="120" r="13" fill="' + p[3] + '"/>' + T(p[0], 92, p[1], { s: 17, c: p[3], w: 800 }) + T(p[0], 156, p[2], { s: 13, c: C.navy, w: 700 });
      });
      s += T(320, 40, 'Wann? – Temporale Nebensätze', { s: 16, c: C.navy, w: 800 }) + T(320, 214, 'Das Verb steht am Ende des Nebensatzes.', { s: 14, c: C.f, w: 800 });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Zeitstrahl: bevor, während, nachdem, seit, bis">' + s + '</svg>'; },
    'final': function () { return SATZ([[180, 'Ich lerne Deutsch,', 'n', 'Hauptsatz'], [70, 'um', 'k', 'um'], [180, 'in Deutschland', 'n', 'Mittelfeld'], [140, 'zu arbeiten.', 'v', 'zu + Infinitiv']],
      [['', 'um … zu'], ['', 'damit'], ['', 'Wozu?'], ['', 'zum + Nomen']], 'Gleiches Subjekt: um … zu · anderes Subjekt: damit', 'Ich lerne Deutsch, um in Deutschland zu arbeiten'); },
    'doppel': function () { return SATZ([[140, 'Ich spreche', 'n', 'Hauptsatz'], [120, 'nicht nur', 'k', 'Teil 1'], [100, 'Arabisch,', 'n', ''], [125, 'sondern auch', 'k', 'Teil 2'], [100, 'Deutsch.', 'n', '']],
      [['', 'sowohl … als auch'], ['', 'weder … noch'], ['', 'entweder … oder'], ['', 'zwar … aber']], 'Zwei Teile gehören zusammen', 'Ich spreche nicht nur Arabisch, sondern auch Deutsch'); },
    'je-desto': function () { return SATZ([[60, 'Je', 'k', 'Je'], [80, 'mehr', 'n', 'Komparativ'], [90, 'ich übe,', 'v', 'Verb am Ende'], [86, 'desto', 'k', 'desto'], [80, 'besser', 'n', 'Komparativ'], [125, 'spreche ich.', 'v', 'Verb danach']],
      [['', 'je … desto'], ['', 'je … umso'], ['', 'als ob'], ['', 'so … wie']], 'Je + Nebensatz, desto + Verb + Subjekt', 'Je mehr ich übe, desto besser spreche ich'); },
    'praep-gen': function () { return SATZ([[100, 'Wegen', 'k', 'Präposition'], [90, 'des', 'k', 'Genitiv'], [130, 'Regens', 'v', '-s'], [210, 'bleiben wir zu Hause.', 'n', 'Hauptsatz']],
      [['', 'wegen'], ['', 'trotz'], ['', 'während'], ['', 'statt'], ['', 'innerhalb']], 'Diese Präpositionen verlangen den Genitiv', 'Wegen des Regens bleiben wir zu Hause'); },
    'temp-praep-2': function () { var s = PFEIL + '<line x1="30" y1="120" x2="610" y2="120" stroke="' + C.navy + '" stroke-width="4" marker-end="url(#pf)"/>';
      [[90, 'vor', 'vor dem Essen', C.gold], [210, 'seit', 'seit 2020', C.m], [330, 'innerhalb', 'innerhalb einer Woche', C.f], [450, 'bis', 'bis Freitag', '#16a34a'], [560, 'ab', 'ab Montag', C.navy]].forEach(function (p) {
        s += '<circle cx="' + p[0] + '" cy="120" r="12" fill="' + p[3] + '"/>' + T(p[0], 92, p[1], { s: 17, c: p[3], w: 800 }) + T(p[0], 154, p[2], { s: 13, c: C.navy, w: 700 });
      });
      s += T(320, 40, 'Zeitpunkt und Zeitraum', { s: 16, c: C.navy, w: 800 }) + T(320, 214, 'Wann? Seit wann? Bis wann? Wie lange?', { s: 14, c: C.f, w: 800 });
      return '<svg viewBox="0 0 640 245" role="img" aria-label="Zeitstrahl: vor, seit, innerhalb, bis, ab">' + s + '</svg>'; },
    'adj-dekl': function () { return SATZ([[90, 'der', 'k', 'bestimmt'], [100, 'neue', 'v', '-e / -en'], [90, 'ein', 'k', 'unbestimmt'], [100, 'neuer', 'v', 'Signal'], [110, 'frischer', 'v', 'ohne Artikel']],
      [['', 'Typ 1: der'], ['', 'Typ 2: ein'], ['', 'Typ 3: ohne']], 'Das Signal (r, e, s, m, n) steht nur einmal', 'der neue, ein neuer, frischer'); },
    'partizip-1': function () { return SATZ([[70, 'das', 'k', 'Artikel'], [90, 'weinen', 'n', 'Infinitiv'], [70, '+ d', 'v', 'Partizip I'], [60, '+ e', 'k', 'Endung'], [80, 'Kind', 'n', 'Nomen'], [210, '= das Kind, das weint', 'n', 'Bedeutung']],
      [['', 'lachend'], ['', 'schlafend'], ['', 'kochend'], ['', 'folgend']], 'Infinitiv + d = gerade jetzt, aktiv', 'das weinende Kind'); }
  };
  // Satzbau-Leiste: b = [[Breite, Text, Typ n|k|v, Label]], chips = [[Buchstabe, Wort]]
  function SATZ(b, chips, fuss, aria) {
    var s = '', farbe = { n: ['#eef3fb', C.navy], k: ['#fff6e6', C.gold], v: ['#fdecec', C.f] }, x = 8, gap = 8, sum = 0;
    b.forEach(function (e) { sum += e[0]; }); x = (640 - sum - gap * (b.length - 1)) / 2;
    b.forEach(function (e) {
      var f = farbe[e[2]];
      s += '<rect x="' + x + '" y="34" width="' + e[0] + '" height="48" rx="10" fill="' + f[0] + '" stroke="' + f[1] + '" stroke-width="2"/>' +
        T(x + e[0] / 2, 64, e[1], { s: 16, c: f[1], w: 700 }) + T(x + e[0] / 2, 102, e[3], { s: 12, c: '#5d6779' });
      x += e[0] + gap;
    });
    chips.forEach(function (k, i) {
      var cx = 40 + i * 116;
      s += '<rect x="' + cx + '" y="124" width="100" height="62" rx="14" fill="#fff6e6" stroke="' + C.gold + '" stroke-width="2"/>' +
        (k[0] ? T(cx + 50, 152, k[0], { s: 22, c: C.gold, w: 800 }) + T(cx + 50, 177, k[1], { s: 15, c: C.navy, w: 700 }) : T(cx + 50, 161, k[1], { s: 16, c: C.navy, w: 700 }));
    });
    s += T(320, 222, fuss, { s: 14, c: C.f, w: 800 });
    return '<svg viewBox="0 0 640 245" role="img" aria-label="' + aria + '">' + s + '</svg>';
  }
  var ICON = {
    durch: function () { return '<rect x="5" y="5" width="100" height="100" rx="18" fill="#eef3fb"/><path d="M25,95 V55 a30,30 0 0 1 60,0 V95" fill="#c7d2e3" stroke="#12355b" stroke-width="3"/><path d="M38,95 V58 a17,17 0 0 1 34,0 V95" fill="#1d2433"/><line x1="10" y1="80" x2="96" y2="80" stroke="#e8a33d" stroke-width="5" marker-end="url(#pfg)"/>'; },
    fuer: function () { return '<rect x="5" y="5" width="100" height="100" rx="18" fill="#eef3fb"/><rect x="28" y="48" width="54" height="44" rx="4" fill="#dc2626"/><rect x="24" y="38" width="62" height="14" rx="3" fill="#ef4444"/><rect x="51" y="38" width="8" height="54" fill="#e8a33d"/><path d="M55,38 q-18,-20 -22,-4 q4,8 22,4 q18,4 22,-4 q-4,-16 -22,4z" fill="#e8a33d"/>'; },
    gegen: function () { return '<rect x="5" y="5" width="100" height="100" rx="18" fill="#eef3fb"/><rect x="72" y="18" width="18" height="76" fill="#94a3b8"/><path d="M72,30 h18 M72,46 h18 M72,62 h18 M72,78 h18" stroke="#64748b" stroke-width="2"/><line x1="12" y1="56" x2="66" y2="56" stroke="#e8a33d" stroke-width="5" marker-end="url(#pfg)"/><path d="M66,44 l-6,-8 M66,68 l-6,8" stroke="#dc2626" stroke-width="3"/>'; },
    ohne: function () { return '<rect x="5" y="5" width="100" height="100" rx="18" fill="#eef3fb"/><path d="M34,40 h40 l-6,46 h-28z" fill="#fff" stroke="#12355b" stroke-width="3"/><path d="M74,50 q14,2 10,16 q-3,8 -12,8" fill="none" stroke="#12355b" stroke-width="3"/><circle cx="55" cy="55" r="38" fill="none" stroke="#dc2626" stroke-width="6"/><line x1="28" y1="28" x2="82" y2="82" stroke="#dc2626" stroke-width="6"/>'; },
    um: function () { return '<rect x="5" y="5" width="100" height="100" rx="18" fill="#eef3fb"/><ellipse cx="55" cy="58" rx="20" ry="14" fill="#a16207"/><path d="M34,30 A34,30 0 1 1 20,62" fill="none" stroke="#e8a33d" stroke-width="5" marker-end="url(#pfg)"/>'; },
    // Dativ-Präpositionen
    aus: function () { return '<rect x="5" y="5" width="100" height="100" rx="18" fill="#eef3fb"/><path d="M14,52 L42,28 L70,52 V92 H14z" fill="#c7d2e3" stroke="#12355b" stroke-width="3"/><rect x="32" y="64" width="20" height="28" fill="#1d2433"/><line x1="46" y1="78" x2="98" y2="78" stroke="#e8a33d" stroke-width="5" marker-end="url(#pfg)"/>'; },
    bei: function () { return '<rect x="5" y="5" width="100" height="100" rx="18" fill="#eef3fb"/><path d="M12,50 L40,26 L68,50 V92 H12z" fill="#c7d2e3" stroke="#12355b" stroke-width="3"/><rect x="30" y="64" width="18" height="28" fill="#1d2433"/><circle cx="84" cy="50" r="9" fill="#f2c9a0" stroke="#12355b" stroke-width="2"/><path d="M72,92 Q72,64 84,62 Q96,64 96,92z" fill="#e8a33d"/>'; },
    mit: function () { return '<rect x="5" y="5" width="100" height="100" rx="18" fill="#eef3fb"/><circle cx="36" cy="40" r="11" fill="#f2c9a0" stroke="#12355b" stroke-width="2"/><path d="M20,92 Q20,58 36,56 Q52,58 52,92z" fill="#2563eb"/><circle cx="74" cy="40" r="11" fill="#f2c9a0" stroke="#12355b" stroke-width="2"/><path d="M58,92 Q58,58 74,56 Q90,58 90,92z" fill="#dc2626"/><path d="M48,72 h14" stroke="#e8a33d" stroke-width="6" stroke-linecap="round"/>'; },
    nach: function () { return '<rect x="5" y="5" width="100" height="100" rx="18" fill="#eef3fb"/><line x1="12" y1="78" x2="62" y2="78" stroke="#e8a33d" stroke-width="5" marker-end="url(#pfg)"/><path d="M80,84 C62,58 64,30 80,30 C96,30 98,58 80,84z" fill="#dc2626"/><circle cx="80" cy="46" r="7" fill="#fff"/>'; },
    seit: function () { return '<rect x="5" y="5" width="100" height="100" rx="18" fill="#eef3fb"/><rect x="18" y="22" width="74" height="62" rx="8" fill="#fff" stroke="#12355b" stroke-width="3"/><rect x="18" y="22" width="74" height="14" rx="6" fill="#dc2626"/><circle cx="32" cy="58" r="6" fill="#12355b"/><line x1="40" y1="58" x2="88" y2="58" stroke="#e8a33d" stroke-width="5" marker-end="url(#pfg)"/><path d="M30,94 h50" stroke="#94a3b8" stroke-width="3" stroke-dasharray="4 4"/>'; },
    von: function () { return '<rect x="5" y="5" width="100" height="100" rx="18" fill="#eef3fb"/><path d="M28,70 C12,46 14,20 28,20 C42,20 44,46 28,70z" fill="#16a34a"/><circle cx="28" cy="34" r="6" fill="#fff"/><line x1="40" y1="80" x2="98" y2="80" stroke="#e8a33d" stroke-width="5" marker-end="url(#pfg)"/>'; },
    zu: function () { return '<rect x="5" y="5" width="100" height="100" rx="18" fill="#eef3fb"/><line x1="10" y1="72" x2="62" y2="72" stroke="#e8a33d" stroke-width="5" marker-end="url(#pfg)"/><circle cx="82" cy="40" r="10" fill="#f2c9a0" stroke="#12355b" stroke-width="2"/><path d="M68,94 Q68,58 82,56 Q96,58 96,94z" fill="#16a34a"/>'; }
  };
  function svgEl(name) { var d = el('div', 'gr-svg'); if (!SVG[name]) return null; d.innerHTML = SVG[name](); return d; }
  function iconEl(name) { if (!ICON[name]) return null; var d = el('div', 'gr-icon'); d.innerHTML = '<svg viewBox="0 0 110 110">' + PFEIL + ICON[name]() + '</svg>'; return d; }

  // ---------- Übersicht ----------
  function uebersicht() {
    leeren(app);
    var alle = 0, fertig = 0;
    KATALOG.forEach(function (k) { k.themen.forEach(function (t) { alle++; if (FERTIG.indexOf(t[0]) >= 0) fertig++; }); });
    add(app, add(el('section', 'gr-kopf'), el('h1', null, 'Grammatiktrainer'),
      ar('p', null, 'تدريب على القواعد من A1 حتى C1: شرح مصوّر وجداول وأفعال حسب المستوى، ثم تمارين متنوّعة واستماع واختبار. التدريب حرّ ولا تُرسَل النتائج إلى المحاضر.'),
      el('div', 'gr-zahl', fertig + ' / ' + alle + ' Themen verfügbar · ' + fertig + ' من ' + alle + ' موضوعًا متاح الآن')));
    var such = el('input', 'gr-suche'); such.type = 'search'; such.placeholder = 'Thema oder Nummer suchen … · ابحث عن موضوع أو رقم (z. B. Perfekt, Passiv, 57)';
    var stufen = el('div', 'gr-filter'), stufe = '';
    [['', 'Alle · الكل'], ['A1', 'A1'], ['A2', 'A2'], ['B1', 'B1'], ['B2', 'B2'], ['C1', 'C1']].forEach(function (s) {
      var b = btn('gr-chip', s[1], function () { stufe = s[0]; zeichnen(); }); b.dataset.s = s[0]; stufen.appendChild(b);
    });
    var nurFertig = btn('gr-chip', '✓ verfügbar · المتاح فقط', function () { nurFertig.classList.toggle('aktiv'); zeichnen(); });
    stufen.appendChild(nurFertig);
    var liste = el('div', 'gr-kat-liste');
    add(app, add(el('div', 'gr-werkzeug'), such, stufen), liste);
    var NIV = ['A1', 'A2', 'B1', 'B2', 'C1'];
    function passt(niv) { if (!stufe) return true; var t = niv.split('–'), a = NIV.indexOf(t[0]), b = NIV.indexOf(t[1] || t[0]), s = NIV.indexOf(stufe); return s >= a && s <= b; }
    function zeichnen() {
      [].forEach.call(stufen.children, function (b) { if (b !== nurFertig) b.classList.toggle('aktiv', b.dataset.s === stufe); });
      var q = such.value.trim().toLowerCase(), gefiltert = !!(q || stufe || nurFertig.classList.contains('aktiv'));
      leeren(liste);
      KATALOG.forEach(function (k) {
        var th = k.themen.filter(function (t) {
          return passt(t[3]) && (!nurFertig.classList.contains('aktiv') || FERTIG.indexOf(t[0]) >= 0) && (!q || (t[4] + ' ' + t[1] + ' ' + t[2]).toLowerCase().indexOf(q) >= 0);
        });
        if (!th.length) return;
        var n = k.themen.filter(function (t) { return FERTIG.indexOf(t[0]) >= 0; }).length;
        var det = el('details', 'gr-kat'); det.style.setProperty('--k', k.farbe);
        if (gefiltert || n || offen[k.id]) det.open = true;
        det.ontoggle = function () { offen[k.id] = det.open; };
        var sum = add(el('summary'), el('span', 'gr-kat-ic lv', k.ic), add(el('span', 'gr-kat-t'), el('strong', null, k.de), ar('small', null, k.ar)),
          el('span', 'gr-kat-n', n ? n + ' / ' + k.themen.length + ' ✓' : k.themen.length + ' Themen'));
        var g = el('div', 'gr-themen');
        th.forEach(function (t) {
          var ok = FERTIG.indexOf(t[0]) >= 0, a = el(ok ? 'a' : 'div', 'gr-thema' + (ok ? '' : ' bald'));
          if (ok) a.href = 'grammatik.html?m=' + t[0];
          var bst = best(t[0], 'test');
          add(a, t[4] ? el('span', 'gr-tnr' + (typeof t[4] === 'string' ? ' lang' : ''), String(t[4])) : null, add(el('span', 'gr-thema-t'), el('strong', null, t[1]), ar('small', null, t[2])),
            add(el('span', 'gr-thema-r'), el('span', 'gr-niv', t[3]), el('em', null, ok ? (bst != null ? '✓ ' + bst + ' %' : 'Starten →') : 'bald')));
          g.appendChild(a);
        });
        add(liste, add(det, sum, g));
      });
      if (!liste.children.length) liste.appendChild(ar('p', 'gr-leer', 'لا توجد نتائج.'));
    }
    var offen = {};
    such.oninput = zeichnen;
    zeichnen();
  }

  // ---------- Modul ----------
  var D = null, TABS = [
    ['erklaerung', '📘', 'الشرح'], ['tabellen', '📊', 'الجداول'], ['verben', '🔤', 'الأفعال'], ['praep', '📍', 'حروف الجر'],
    ['ueben', '✏️', 'التمارين'], ['hoeren', '🎧', 'الاستماع'], ['test', '🏁', 'الاختبار']
  ], inhalt = null, tabLeiste = null;

  function modul() {
    leeren(app);
    var kopf = add(el('section', 'gr-kopf gm-' + D.id),
      add(el('div', 'gr-weg'), (function () { var a = el('a', null, '← Grammatiktrainer'); a.href = 'grammatik.html'; return a; })()),
      add(el('h1'), document.createTextNode(D.titel + ' '), el('span', 'gr-niveau', D.niveau)),
      ar('p', 'gr-ar-titel', D.ar), ar('p', null, D.intro));
    tabLeiste = el('nav', 'gr-tabs'); tabLeiste.setAttribute('aria-label', 'Bereiche');
    TABS.forEach(function (t, i) {
      var b = btn('gr-tab', '', function () { zeige(t[0], true); });
      add(b, el('span', 'gr-tab-nr', String(i + 1)), el('span', 'gr-tab-ic', tabIc(t)), ar('span', 'gr-tab-t', tabName(t)));
      b.dataset.tab = t[0]; tabLeiste.appendChild(b);
    });
    inhalt = el('div', 'gr-inhalt');
    add(app, kopf, tabLeiste, inhalt);
    var start = (location.hash || '').slice(1);
    zeige(TABS.some(function (t) { return t[0] === start; }) ? start : 'erklaerung', false);
  }
  // Tab-Namen pro Modul: tabVerben / tabPraep = [Symbol, Arabisch]
  function tabName(t) { var o = t[0] === 'verben' ? D.tabVerben : t[0] === 'praep' ? D.tabPraep : null; return o ? o[1] : t[2]; }
  function tabIc(t) { var o = t[0] === 'verben' ? D.tabVerben : t[0] === 'praep' ? D.tabPraep : null; return o ? o[0] : t[1]; }
  function zeige(tab, scroll) {
    try { if (synth) synth.cancel(); } catch (e) {}
    [].forEach.call(tabLeiste.children, function (b) { b.classList.toggle('aktiv', b.dataset.tab === tab); });
    history.replaceState(null, '', '#' + tab);
    leeren(inhalt);
    ({ erklaerung: erklaerung, tabellen: tabellen, verben: verben, praep: praep, ueben: ueben, hoeren: hoeren, test: test })[tab]();
    var i = TABS.findIndex(function (t) { return t[0] === tab; });
    if (i < TABS.length - 1) {
      var n = TABS[i + 1], w = add(el('div', 'gr-weiter'), btn('gr-btn', 'Weiter: ' + tabIc(n) + ' ', function () { zeige(n[0], true); }));
      w.firstChild.appendChild(ar('span', null, tabName(n) + ' ←'));
      inhalt.appendChild(w);
    }
    if (scroll) tabLeiste.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function bspListe(bsp) {
    var u = el('ul', 'gr-bsp');
    bsp.forEach(function (b) { u.appendChild(add(el('li'), hoerKnopf(b[0]), add(el('div'), txt(b[0], 'div', 'gr-de'), ar('div', 'gr-ue', b[1])))); });
    return u;
  }
  function erklaerung() {
    add(inhalt, add(el('div', 'gr-legende'), ar('span', null, 'ألوان الجنس:'), el('span', 'g-m', 'der · maskulin'), el('span', 'g-f', 'die · feminin'), el('span', 'g-n', 'das · neutral'), el('span', 'g-p', 'die · Plural')));
    D.erklaerung.forEach(function (k, i) {
      add(inhalt, add(el('article', 'gr-karte'),
        add(el('h2'), el('span', 'gr-nr', String(i + 1)), document.createTextNode(k.titel), ar('small', null, k.ar)),
        k.svg ? svgEl(k.svg) : null, ar('p', 'gr-text', k.text), bspListe(k.bsp)));
    });
  }
  function zelle(s, tag) { return txt(s, tag); }
  function tabellen() {
    D.tabellen.forEach(function (t) {
      var tb = el('table', 'gr-tabelle'), th = el('tr');
      t.kopf.forEach(function (k) {
        var c = el('th', null, k);
        if (/^maskulin/.test(k)) c.className = 'th-m'; else if (/^feminin/.test(k)) c.className = 'th-f'; else if (/^neutral/.test(k)) c.className = 'th-n'; else if (/^Plural/.test(k)) c.className = 'th-p';
        if (/[؀-ۿ]/.test(k)) { c.className = 'ar'; c.dir = 'rtl'; }
        th.appendChild(c);
      });
      tb.appendChild(add(el('thead'), th));
      var body = el('tbody');
      t.zeilen.forEach(function (z) {
        var tr = el('tr');
        z.forEach(function (c, j) { var td = j === 0 ? el('th') : el('td'); if (/[؀-ۿ]/.test(c)) { td.className = 'ar'; td.dir = 'rtl'; td.textContent = c; } else td.appendChild(txt(c)); tr.appendChild(td); });
        body.appendChild(tr);
      });
      tb.appendChild(body);
      add(inhalt, add(el('article', 'gr-karte'), add(el('h2'), document.createTextNode(t.titel), ar('small', null, t.ar)), add(el('div', 'gr-tab-wrap'), tb), t.hinweis ? ar('p', 'gr-hinweis', '💡 ' + t.hinweis) : null));
    });
  }
  function verben() {
    var STUFEN = ['a1', 'a2', 'b1', 'b2', 'c1'].filter(function (s) { return D.verben[s] && D.verben[s].length; });
    var stufen = [['alle', 'الكل']].concat(STUFEN.map(function (s) { return [s, s.toUpperCase()]; })), aktiv = 'alle', such = '';
    var leiste = el('div', 'gr-filter'), liste = el('div', 'gr-verben'), suche = el('input', 'gr-suche');
    suche.type = 'search'; suche.placeholder = D.verbenSuche || 'Verb suchen … · ابحث عن فعل'; suche.oninput = function () { such = suche.value.trim().toLowerCase(); zeichnen(); };
    stufen.forEach(function (s) { var b = btn('gr-chip', s[1], function () { aktiv = s[0]; zeichnen(); }); b.dataset.s = s[0]; leiste.appendChild(b); });
    function zeichnen() {
      [].forEach.call(leiste.children, function (b) { b.classList.toggle('aktiv', b.dataset.s === aktiv); });
      leeren(liste); var n = 0;
      STUFEN.forEach(function (st) {
        if (aktiv !== 'alle' && aktiv !== st) return;
        D.verben[st].forEach(function (v) {
          if (such && (v[0] + ' ' + v[1] + ' ' + rein(v[3])).toLowerCase().indexOf(such) < 0) return;
          n++;
          liste.appendChild(add(el('div', 'gr-verb'),
            add(el('div', 'gr-verb-kopf'), el('span', 'gr-stufe s-' + st, st.toUpperCase()), txt(v[0], 'strong'), el('span', 'gr-perf', v[2]), ar('span', 'gr-verb-ar', v[1])),
            add(el('div', 'gr-verb-bsp'), hoerKnopf(v[3]), add(el('div'), txt(v[3], 'div', 'gr-de'), ar('div', 'gr-ue', v[4])))));
        });
      });
      if (!n) liste.appendChild(ar('p', 'gr-leer', 'لا توجد نتائج.'));
    }
    add(inhalt, add(el('article', 'gr-karte'), add(el('h2'), document.createTextNode(D.verbenTitel || 'Verben mit Akkusativ'), ar('small', null, D.verbenAr || 'أفعال تأخذ مفعولًا به حسب المستوى (Netzwerk neu)')),
      ar('p', 'gr-text', D.verbenText || 'كل فعل مع التصريف الثالث (Perfekt) ومثال. المفعول به في المثال ملوّن حسب الجنس.'), leiste, suche, liste));
    zeichnen();
  }
  function praep() {
    add(inhalt, add(el('article', 'gr-karte'), add(el('h2'), document.createTextNode(D.praepTitel || 'Präpositionen mit Akkusativ'), ar('small', null, D.praepAr || 'حروف الجر التي تأخذ دائمًا Akkusativ')), svgEl('praepSvg' in D ? D.praepSvg : 'praep')));
    var g = el('div', 'gr-praep');
    D.praep.forEach(function (p) {
      g.appendChild(add(el('div', 'gr-praep-k'), iconEl(p[4]) || el('div', 'gr-icon gr-icon-leer', p[0]),
        add(el('div', 'gr-praep-t'), add(el('div', 'gr-praep-kopf'), el('strong', null, p[0]), ar('span', null, p[1])),
          add(el('div', 'gr-verb-bsp'), hoerKnopf(p[2]), add(el('div'), txt(p[2], 'div', 'gr-de'), ar('div', 'gr-ue', p[3]))),
          p[5] ? ar('p', 'gr-hinweis', '💡 ' + p[5]) : null)));
    });
    inhalt.appendChild(g);
    if (D.praepHinweis) { var hp = txt('🔀 ' + D.praepHinweis, 'p', 'ar gr-text'); hp.dir = 'rtl'; inhalt.appendChild(add(el('div', 'gr-karte gr-info'), hp)); }
  }

  // ---------- Übungen ----------
  var TYPNAME = { mc: ['Multiple Choice', 'اختيار من متعدد'], luecke: ['Lückentext', 'املأ الفراغ'], sortieren: ['Zuordnen', 'تصنيف'], satzbau: ['Satzbau', 'ترتيب الجملة'], fehler: ['Fehler finden', 'اكتشف الخطأ'] };
  function ueben() {
    var g = el('div', 'gr-uebliste');
    D.uebungen.forEach(function (u, i) {
      var b = best(D.id, u.id), k = btn('gr-ueb-k', '', function () { uebung(u); });
      add(k, el('span', 'gr-nr', String(i + 1)), add(el('span', 'gr-ueb-t'), el('strong', null, u.titel), ar('small', null, u.ar), el('em', null, TYPNAME[u.typ][0] + ' · ' + u.niveau + ' · ' + u.items.length + ' Aufgaben')),
        el('span', 'gr-best' + (b >= 80 ? ' gut' : ''), b != null ? (b >= 80 ? '✓ ' : '') + b + ' %' : 'Start →'));
      g.appendChild(k);
    });
    add(inhalt, add(el('article', 'gr-karte'), add(el('h2'), document.createTextNode('Übungen'), ar('small', null, 'تمارين متنوّعة')),
      ar('p', 'gr-text', 'إذا أخطأت تظهر لك الإجابة الصحيحة مع السبب بالعربية. يُحفظ أفضل نتيجة لك في هذا المتصفح فقط.'), g));
  }
  function zaehler(n) {
    var o = { r: 0, f: 0, fertig: 0, n: n, box: el('div', 'gr-stand') };
    o.zeig = function () { o.box.textContent = '✔ ' + o.r + '   ✘ ' + o.f + '   ·   ' + o.fertig + ' / ' + o.n; };
    o.zeig(); return o;
  }
  function feedback(ok, richtig, warum) {
    var f = el('div', 'gr-fb ' + (ok ? 'ok' : 'falsch'));
    f.appendChild(el('div', 'gr-fb-t', ok ? '✔ Richtig! · صحيح' : '✘ Leider falsch · خطأ'));
    if (!ok && richtig) f.appendChild(add(el('div', 'gr-fb-r'), document.createTextNode('Richtig: '), el('strong', null, richtig)));
    if (warum) f.appendChild(ar('div', 'gr-fb-w', '💡 ' + warum));
    return f;
  }
  // baut eine Aufgabe; meldet(ok) wird genau einmal aufgerufen
  function aufgabe(u, it, nr, meldet) {
    var box = add(el('div', 'gr-auf'), el('span', 'gr-auf-nr', String(nr)));
    box._it = it;
    var typ = it.typ || u.typ;
    if (typ === 'mc' || typ === 'sortieren') {
      var opts = typ === 'mc' ? it.o : u.gruppen, ok = typ === 'mc' ? it.a : it.a;
      var satz = txt(typ === 'mc' ? it.s.replace('___', ' ___ ') : it.s, 'div', 'gr-satz'), reihe = el('div', 'gr-opts' + (typ === 'sortieren' ? ' sort' : ''));
      var idx = typ === 'mc' ? mischen(opts.map(function (_, i) { return i; })) : opts.map(function (_, i) { return i; });
      idx.forEach(function (i) {
        var b = btn('gr-opt', opts[i], function () {
          if (box.dataset.fertig) return; box.dataset.fertig = '1';
          var r = i === ok; b.classList.add(r ? 'ok' : 'falsch');
          if (!r) [].forEach.call(reihe.children, function (x) { if (x._i === ok) x.classList.add('ok'); });
          [].forEach.call(reihe.children, function (x) { x.disabled = true; });
          if (typ === 'mc') { var lk = satz.querySelector('.gr-lk'); if (lk) { lk.textContent = opts[ok]; lk.classList.add('voll'); } }
          box.appendChild(feedback(r, opts[ok], it.w)); ton(r); meldet(r);
          if (typ === 'mc' && it.s.indexOf('___') >= 0) sprich(it.s.replace(/\s*\([^)]*\)\s*$/, '').replace('___', opts[ok]));
        });
        b._i = i; reihe.appendChild(b);
      });
      lueckeMarkieren(satz);
      add(box, add(el('div', 'gr-auf-in'), satz, reihe));
    } else if (typ === 'luecke') {
      var teile = it.s.split('___'), inp = el('input', 'gr-inp'), pr;
      inp.type = 'text'; inp.autocomplete = 'off'; inp.spellcheck = false; inp.setAttribute('autocapitalize', 'off'); inp.size = Math.max(6, it.a[0].length + 2);
      var satz2 = add(el('div', 'gr-satz'), txt(teile[0]), inp, txt(teile[1] || ''));
      function pruefen() {
        if (box.dataset.fertig || !inp.value.trim()) { if (!inp.value.trim()) inp.focus(); return; }
        box.dataset.fertig = '1';
        var v = inp.value.trim().replace(/\s+/g, ' '), r = it.a.some(function (a) { return v === a || (a === a.toLowerCase() && v.toLowerCase() === a); });
        inp.disabled = true; pr.disabled = true; inp.classList.add(r ? 'ok' : 'falsch');
        box.appendChild(feedback(r, it.a[0], it.w)); ton(r); meldet(r);
        sprich(it.s.replace(/\s*\([^)]*\)\s*$/, '').replace('___', it.a[0]));
      }
      pr = btn('gr-btn klein', 'Prüfen · تحقّق', pruefen);
      inp.onkeydown = function (e) { if (e.key === 'Enter') pruefen(); };
      add(box, add(el('div', 'gr-auf-in'), satz2, pr));
    } else if (typ === 'satzbau') {
      var ziel = el('div', 'gr-ziel'), vorrat = el('div', 'gr-vorrat'), gewaehlt = [];
      var loesung = it.w.join(' '), alle = [loesung].concat((it.alt || []).map(function (a) { return Array.isArray(a) ? a.join(' ') : String(a); }));
      function neu() {
        leeren(ziel); leeren(vorrat);
        if (!gewaehlt.length) ziel.appendChild(ar('span', 'gr-ziel-leer', 'اضغط على الكلمات بالترتيب'));
        gewaehlt.forEach(function (w, j) { ziel.appendChild(btn('gr-wort drin', w.t, function () { if (box.dataset.fertig) return; gewaehlt.splice(j, 1); neu(); })); });
        if (gewaehlt.length) ziel.appendChild(el('span', 'gr-punkt', it.p));
        reihenfolge.forEach(function (w) { if (gewaehlt.indexOf(w) < 0) vorrat.appendChild(btn('gr-wort', w.t, function () { if (box.dataset.fertig) return; gewaehlt.push(w); neu(); })); });
      }
      var reihenfolge = mischen(it.w.map(function (t, i) { return { t: t, i: i }; }));
      if (reihenfolge.every(function (w, i) { return w.i === i; })) reihenfolge.reverse();
      var pr2 = btn('gr-btn klein', 'Prüfen · تحقّق', function () {
        if (box.dataset.fertig) return;
        if (gewaehlt.length < it.w.length) { ziel.classList.add('wackeln'); setTimeout(function () { ziel.classList.remove('wackeln'); }, 400); return; }
        box.dataset.fertig = '1'; pr2.disabled = true;
        var s = gewaehlt.map(function (w) { return w.t; }).join(' '), r = alle.some(function (a) { return a.toLowerCase() === s.toLowerCase(); });
        ziel.classList.add(r ? 'ok' : 'falsch');
        box.appendChild(feedback(r, loesung + it.p, it.g)); box.lastChild.appendChild(ar('div', 'gr-fb-w', '🇪🇬 ' + it.ar));
        ton(r); meldet(r); sprich(loesung + it.p);
      });
      neu();
      add(box, add(el('div', 'gr-auf-in'), ar('div', 'gr-ueb-ar', it.ar), ziel, vorrat, pr2));
    } else if (typ === 'fehler') {
      var reihe2 = el('div', 'gr-woerter');
      it.s.split(' ').forEach(function (w, i) {
        var b = btn('gr-wort', w, function () {
          if (box.dataset.fertig) return; box.dataset.fertig = '1';
          var r = i === it.f; b.classList.add(r ? 'ok' : 'falsch');
          [].forEach.call(reihe2.children, function (x, j) { x.disabled = true; if (j === it.f) x.classList.add('fehlerwort'); });
          var korr = it.s.split(' ').map(function (x, j) { return j === it.f ? it.k + x.replace(/^[^.?!,]+/, '') : x; }).join(' ');
          box.appendChild(feedback(r, korr, it.w)); if (r) box.lastChild.insertBefore(add(el('div', 'gr-fb-r'), document.createTextNode('Richtig: '), el('strong', null, korr)), box.lastChild.childNodes[1]);
          ton(r); meldet(r); sprich(korr);
        });
        reihe2.appendChild(b);
      });
      add(box, add(el('div', 'gr-auf-in'), reihe2));
    }
    return box;
  }
  function lueckeMarkieren(satz) {
    // ___ im Satz durch ein sichtbares Feld ersetzen
    var w = document.createTreeWalker(satz, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      var i = n.nodeValue.indexOf('___');
      if (i >= 0) { var rest = n.splitText(i); rest.nodeValue = rest.nodeValue.slice(3); rest.parentNode.insertBefore(el('span', 'gr-lk', '?'), rest); break; }
    }
  }
  function uebung(u) {
    leeren(inhalt);
    var z = zaehler(u.items.length), liste = el('div', 'gr-aufgaben'), ende = el('div');
    add(inhalt, add(el('div', 'gr-weg'), btn('gr-link', '← Alle Übungen · كل التمارين', function () { leeren(inhalt); ueben(); })),
      add(el('article', 'gr-karte'), add(el('h2'), document.createTextNode(u.titel), ar('small', null, u.ar)),
        el('div', 'gr-typ', TYPNAME[u.typ][0] + ' · ' + TYPNAME[u.typ][1] + ' · ' + u.niveau), z.box, liste, ende));
    u.items.forEach(function (it, i) {
      liste.appendChild(aufgabe(u, it, i + 1, function (ok) {
        if (ok) z.r++; else z.f++; z.fertig++; z.zeig();
        if (z.fertig === z.n) abschluss(ende, z, function () { uebung(u); }, function (p) { merken(D.id, u.id, p); });
      }));
    });
    inhalt.scrollIntoView({ block: 'start' });
  }
  function abschluss(box, z, nochmal, speichern) {
    var p = Math.round(z.r / z.n * 100); speichern(p);
    var stufe = p >= 90 ? ['🏆', 'Ausgezeichnet!', 'ممتاز!'] : p >= 70 ? ['👍', 'Gut gemacht!', 'أحسنت!'] : ['💪', 'Weiter üben!', 'تابع التدريب وراجع الشرح.'];
    leeren(box);
    add(box, add(el('div', 'gr-ergebnis'), el('div', 'gr-erg-ic', stufe[0]), el('div', 'gr-erg-p', p + ' %'), el('div', 'gr-erg-t', stufe[1]), ar('div', null, stufe[2] + ' (' + z.r + ' من ' + z.n + ')'),
      add(el('div', 'gr-erg-btns'), btn('gr-btn', '↻ Nochmal · أعد المحاولة', nochmal), btn('gr-btn hell', 'Alle Übungen · كل التمارين', function () { leeren(inhalt); ueben(); }))));
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  // ---------- Hören ----------
  function hoeren() {
    add(inhalt, add(el('article', 'gr-karte gr-info'), ar('p', 'gr-text', D.hoerenInfo || 'استمع إلى النص، وتابع الجملة المقروءة وهي تُظلَّل. كلمات الـ Akkusativ ملوّنة حسب الجنس. ثم أجب عن الأسئلة. يمكنك إخفاء النص لتتدرّب على الفهم بالسمع فقط.')));
    D.hoeren.forEach(function (h) {
      var text = el('div', 'gr-hoertext'), saetze = [];
      h.saetze.forEach(function (s, i) { var sp = txt(s, 'span', 'gr-hs'); sp.onclick = function () { start(i, true); }; saetze.push(sp); text.appendChild(sp); text.appendChild(document.createTextNode(' ')); });
      var laeuft = false, langsam = false, lauf = 0;
      function markiere(i) { saetze.forEach(function (s, j) { s.classList.toggle('jetzt', j === i); }); }
      function stopp() { laeuft = false; lauf++; try { if (window.HA_TON) HA_TON.stopp(); if (synth) synth.cancel(); } catch (e) {} markiere(-1); play.textContent = '▶ Anhören · استمع'; }
      function start(i, einzeln) {
        if (!synth && !(window.HA_TON && HA_TON.hat(h.saetze[0]))) { alert('Ihr Browser unterstützt keine Sprachausgabe. · متصفحك لا يدعم القراءة الصوتية.'); return; }
        stopp();
        var meinLauf = lauf;
        laeuft = true; play.textContent = '⏸ Stopp · إيقاف';
        (function weiter(k) {
          if (meinLauf !== lauf) return;
          if (k >= saetze.length || (einzeln && k > i)) { stopp(); return; }
          markiere(k);
          sprich(h.saetze[k], { stimme: h.stimme, langsam: langsam, weiter: true, ende: function () { if (meinLauf === lauf) setTimeout(function () { weiter(k + 1); }, 250); } });
        })(i);
      }
      var play = btn('gr-btn', '▶ Anhören · استمع', function () { if (laeuft) stopp(); else start(0, false); });
      var tempo = btn('gr-chip', '🐢 langsam · ببطء', function () { langsam = !langsam; tempo.classList.toggle('aktiv', langsam); });
      var verst = btn('gr-chip', '🙈 Text verbergen · أخفِ النص', function () { text.classList.toggle('verborgen'); verst.classList.toggle('aktiv'); });
      var u = { typ: 'mc' }, z = zaehler(h.fragen.length), fr = el('div', 'gr-aufgaben'), ende = el('div');
      h.fragen.forEach(function (f, i) {
        fr.appendChild(aufgabe(u, { typ: 'mc', s: f.s, o: f.o, a: f.a, w: f.w }, i + 1, function (ok) {
          if (ok) z.r++; else z.f++; z.fertig++; z.zeig();
          if (z.fertig === z.n) abschluss(ende, z, function () { leeren(inhalt); hoeren(); }, function (p) { merken(D.id, h.id, p); });
        }));
      });
      add(inhalt, add(el('article', 'gr-karte'), add(el('h2'), el('span', 'gr-stufe', h.niveau), document.createTextNode(' ' + h.titel), ar('small', null, h.ar)),
        add(el('div', 'gr-hoer-btns'), play, tempo, verst), text,
        add(el('h3'), document.createTextNode('Fragen zum Text '), ar('small', null, 'أسئلة على النص')), z.box, fr, ende));
    });
  }

  // ---------- Abschlusstest ----------
  function test() {
    var b = best(D.id, 'test');
    add(inhalt, add(el('article', 'gr-karte'), add(el('h2'), document.createTextNode('Abschlusstest'), ar('small', null, 'الاختبار النهائي للوحدة')),
      ar('p', 'gr-text', D.test.length + ' سؤالًا من كل أجزاء الوحدة بترتيب عشوائي. بعد كل إجابة خطأ تظهر الإجابة الصحيحة مع السبب. هذا اختبار للتدريب فقط ولا يمنح شهادة.'),
      b != null ? el('p', 'gr-best-z', 'Bestes Ergebnis: ' + b + ' %') : null,
      btn('gr-btn gross', '🏁 Test starten · ابدأ الاختبار', starten)));
    function starten() {
      leeren(inhalt);
      var items = mischen(D.test), z = zaehler(items.length), liste = el('div', 'gr-aufgaben'), ende = el('div');
      add(inhalt, add(el('article', 'gr-karte'), add(el('h2'), document.createTextNode('Abschlusstest'), ar('small', null, D.titel)), z.box, liste, ende));
      items.forEach(function (it, i) {
        liste.appendChild(aufgabe({ typ: it.typ }, it, i + 1, function (ok) {
          if (ok) z.r++; else z.f++; z.fertig++; z.zeig();
          if (z.fertig === z.n) abschluss(ende, z, function () { leeren(inhalt); starten(); }, function (p) { merken(D.id, 'test', p); });
        }));
      });
    }
  }

  // ---------- Start ----------
  if (!M) { uebersicht(); return; }
  if ((window.GR_DATA || {})[M]) { D = window.GR_DATA[M]; modul(); return; }
  var src = 'grammatik/' + M + '.js?v=20261211x';
  if (window.HA_ABO) {   // Abo: geschützte Themen verschlüsselt laden (sonst normales <script>)
    HA_ABO.laden(src).then(function () {
      D = (window.GR_DATA || {})[M];
      if (D) modul(); else if (HA_ABO.gesperrt(src)) { leeren(app); HA_ABO.paywallInhalt(app); } else uebersicht();
    });
    return;
  }
  var sc = document.createElement('script');
  sc.src = src;
  sc.onload = function () { D = (window.GR_DATA || {})[M]; if (D) modul(); else uebersicht(); };
  sc.onerror = uebersicht;
  document.body.appendChild(sc);
})();
