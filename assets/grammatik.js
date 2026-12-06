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
  if (M && (FERTIG.indexOf(M) < 0 || !/^[a-z-]+$/.test(M))) M = null;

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
  function merken(mod, id, p) { S[mod] = S[mod] || {}; if (!(S[mod][id] >= p)) S[mod][id] = p; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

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
  function sprich(t, opt) {
    opt = opt || {};
    if (!synth || !t) { if (opt.ende) opt.ende(); return; }
    try {
      if (!opt.weiter) synth.cancel();
      var u = new SpeechSynthesisUtterance(rein(t).replace(/___/g, '…'));
      var v = stimme(opt.stimme); u.lang = v ? v.lang : 'de-DE'; if (v) u.voice = v;
      u.rate = opt.langsam ? 0.65 : 0.9;
      if (opt.ende) { u.onend = opt.ende; u.onerror = opt.ende; }
      synth.speak(u);
    } catch (e) { if (opt.ende) opt.ende(); }
  }
  function hoerKnopf(t) { var b = btn('gr-audio', '🔊', function (e) { e.stopPropagation(); sprich(t); }); b.title = 'Anhören · استمع'; b.setAttribute('aria-label', b.title); return b; }
  window.addEventListener('pagehide', function () { try { if (synth) synth.cancel(); } catch (e) {} });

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
    }
  };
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
      add(b, el('span', 'gr-tab-nr', String(i + 1)), el('span', 'gr-tab-ic', t[1]), ar('span', 'gr-tab-t', t[2]));
      b.dataset.tab = t[0]; tabLeiste.appendChild(b);
    });
    inhalt = el('div', 'gr-inhalt');
    add(app, kopf, tabLeiste, inhalt);
    var start = (location.hash || '').slice(1);
    zeige(TABS.some(function (t) { return t[0] === start; }) ? start : 'erklaerung', false);
  }
  function zeige(tab, scroll) {
    try { if (synth) synth.cancel(); } catch (e) {}
    [].forEach.call(tabLeiste.children, function (b) { b.classList.toggle('aktiv', b.dataset.tab === tab); });
    history.replaceState(null, '', '#' + tab);
    leeren(inhalt);
    ({ erklaerung: erklaerung, tabellen: tabellen, verben: verben, praep: praep, ueben: ueben, hoeren: hoeren, test: test })[tab]();
    var i = TABS.findIndex(function (t) { return t[0] === tab; });
    if (i < TABS.length - 1) {
      var n = TABS[i + 1], w = add(el('div', 'gr-weiter'), btn('gr-btn', 'Weiter: ' + n[1] + ' ', function () { zeige(n[0], true); }));
      w.firstChild.appendChild(ar('span', null, n[2] + ' ←'));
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
    var stufen = [['alle', 'الكل'], ['a1', 'A1'], ['a2', 'A2'], ['b1', 'B1']], aktiv = 'alle', such = '';
    var leiste = el('div', 'gr-filter'), liste = el('div', 'gr-verben'), suche = el('input', 'gr-suche');
    suche.type = 'search'; suche.placeholder = 'Verb suchen … · ابحث عن فعل'; suche.oninput = function () { such = suche.value.trim().toLowerCase(); zeichnen(); };
    stufen.forEach(function (s) { var b = btn('gr-chip', s[1], function () { aktiv = s[0]; zeichnen(); }); b.dataset.s = s[0]; leiste.appendChild(b); });
    function zeichnen() {
      [].forEach.call(leiste.children, function (b) { b.classList.toggle('aktiv', b.dataset.s === aktiv); });
      leeren(liste); var n = 0;
      ['a1', 'a2', 'b1'].forEach(function (st) {
        if (aktiv !== 'alle' && aktiv !== st) return;
        D.verben[st].forEach(function (v) {
          if (such && (v[0] + ' ' + v[1] + ' ' + rein(v[3])).toLowerCase().indexOf(such) < 0) return;
          n++;
          liste.appendChild(add(el('div', 'gr-verb'),
            add(el('div', 'gr-verb-kopf'), el('span', 'gr-stufe s-' + st, st.toUpperCase()), el('strong', null, v[0]), el('span', 'gr-perf', v[2]), ar('span', 'gr-verb-ar', v[1])),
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
      var loesung = it.w.join(' '), alle = [loesung].concat(it.alt || []);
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
      function stopp() { laeuft = false; lauf++; try { synth.cancel(); } catch (e) {} markiere(-1); play.textContent = '▶ Anhören · استمع'; }
      function start(i, einzeln) {
        if (!synth) { alert('Ihr Browser unterstützt keine Sprachausgabe. · متصفحك لا يدعم القراءة الصوتية.'); return; }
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
  var sc = document.createElement('script');
  sc.src = 'grammatik/' + M + '.js?v=20261206i';
  sc.onload = function () { D = (window.GR_DATA || {})[M]; if (D) modul(); else uebersicht(); };
  sc.onerror = uebersicht;
  document.body.appendChild(sc);
})();
