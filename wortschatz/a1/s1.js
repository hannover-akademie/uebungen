/* Schreiben: Satzbau und Sätze – Netzwerk neu A1, Kapitel 1 (Guten Tag!)
   b = Satzteile „Text:Rolle|…“ (S Subjekt, V Verb, E Verbteil am Ende, A Akkusativ, D Dativ, W W-Wort, Z Angabe, N Ergänzung, K Konnektor)
   l = Lückensatz {Lösung}, li = Hilfe (Grundform) */
window.WS_SATZ = window.WS_SATZ || {};
window.WS_SATZ['a1-1'] = {
  regeln: [
    {
      de: 'Der Aussagesatz: Das Verb steht auf Position 2.',
      ar: 'في الجملة الخبرية يأتي الفعل دائمًا في المكان الثاني. وقبله يأتي الفاعل غالبًا.',
      punkte: ['الفعل يتغيّر مع الفاعل: ich komme، du kommst، er/sie kommt، Sie kommen.', 'الجملة تبدأ بحرف كبير وتنتهي بنقطة (.).'],
      bsp: [
        { de: 'Ich heiße Karim.', b: 'Ich:S|heiße:V|Karim:N', ar: 'اسمي كريم.' },
        { de: 'Ich komme aus Ägypten.', b: 'Ich:S|komme:V|aus Ägypten:Z', ar: 'أنا من مصر.' }
      ]
    },
    {
      de: 'Die W-Frage: W-Wort – Verb – Subjekt',
      ar: 'في سؤال W تأتي أداة الاستفهام أولًا (wer، wie، wo، woher)، ثم الفعل، ثم الفاعل. وفي آخر السؤال علامة الاستفهام (?).',
      punkte: ['wer = مَن، wie = كيف/ما، wo = أين، woher = من أين.', '«Sie» للمخاطَب باحترام (حضرتك) يُكتب دائمًا بحرف كبير.'],
      bsp: [
        { de: 'Woher kommen Sie?', b: 'Woher:W|kommen:V|Sie:S', ar: 'من أين حضرتك؟' },
        { de: 'Wo wohnst du?', b: 'Wo:W|wohnst:V|du:S', ar: 'أين تسكن؟' }
      ]
    }
  ],
  saetze: [
    { de: 'Ich heiße Karim.', b: 'Ich:S|heiße:V|Karim:N', ar: 'اسمي كريم.', alt: ['Mein Name ist Karim.', 'Ich bin Karim.'] },
    { de: 'Mein Name ist Nina Weber.', b: 'Mein Name:S|ist:V|Nina Weber:N', ar: 'اسمي نينا فيبر.', alt: ['Ich heiße Nina Weber.', 'Ich bin Nina Weber.'] },
    { de: 'Ich komme aus Ägypten.', b: 'Ich:S|komme:V|aus Ägypten:Z', ar: 'أنا من مصر.', l: 'Ich {komme} aus Ägypten.', li: 'kommen' },
    { de: 'Ich wohne in Kairo.', b: 'Ich:S|wohne:V|in Kairo:Z', ar: 'أنا أسكن في القاهرة.' },
    { de: 'Er wohnt in Zürich.', b: 'Er:S|wohnt:V|in Zürich:Z', ar: 'هو يسكن في زيورخ.', l: 'Er {wohnt} in Zürich.', li: 'wohnen' },
    { de: 'Sie kommt aus Deutschland.', b: 'Sie:S|kommt:V|aus Deutschland:Z', ar: 'هي من ألمانيا.' },
    { de: 'Ich spreche Arabisch und Deutsch.', b: 'Ich:S|spreche:V|Arabisch und Deutsch:A', ar: 'أتحدّث العربية والألمانية.', alt: ['Ich spreche Deutsch und Arabisch.'] },
    { de: 'Das ist Frau Lang.', b: 'Das:S|ist:V|Frau Lang:N', ar: 'هذه السيدة لانج.' },
    { de: 'Woher kommen Sie?', b: 'Woher:W|kommen:V|Sie:S', ar: 'من أين حضرتك؟' },
    { de: 'Wo wohnst du?', b: 'Wo:W|wohnst:V|du:S', ar: 'أين تسكن؟', l: 'Wo {wohnst} du?', li: 'wohnen' },
    { de: 'Wie heißt du?', b: 'Wie:W|heißt:V|du:S', ar: 'ما اسمك؟', l: 'Wie {heißt} du?', li: 'heißen' },
    { de: 'Wie ist Ihre Telefonnummer?', b: 'Wie:W|ist:V|Ihre Telefonnummer:S', ar: 'ما رقم هاتف حضرتك؟' },
    { de: 'Welche Sprachen sprechen Sie?', b: 'Welche Sprachen:W|sprechen:V|Sie:S', ar: 'ما اللغات التي تتحدّثها حضرتك؟' },
    { de: 'Wer ist das?', b: 'Wer:W|ist:V|das:S', ar: 'مَن هذا؟' }
  ]
};
