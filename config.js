// Hannover Sprachakademie – Einstellungen
// apiUrl: Adresse der Google-Apps-Script-Web-App (siehe ANLEITUNG.md). Leer = Ergebnisse werden nur angezeigt, nicht gesendet.
window.HA_CONFIG = {
  akademie: 'Hannover Sprachakademie',
  // Anmeldung (Google Firebase, Projekt hannover-akademie-de). Der Web-API-Schlüssel ist öffentlich (kein Geheimnis).
  firebaseApiKey: 'AIzaSyCTdHqyg5wdZC6lQa3HuDCUuHhrSWRKyoE',
  // Ein Konto für beide Websites: 'https://hannover-akademie.com' = an, '' = aus (siehe assets/konto-seite.js).
  hauptkonto: 'https://hannover-akademie.com',
  // Live-Quiz (wie Kahoot): Firebase Realtime Database (Belgien). Regeln: nur der Lehrer steuert sein Spiel, jede Antwort einmal, Zeit vom Server.
  liveDb: 'https://hannover-akademie-de-default-rtdb.europe-west1.firebasedatabase.app',
  // Zertifikat: Name unter der Unterschriftslinie (leer = nur die Funktion)
  zertifikat: { unterschrift: 'Ragab Elnaghi', funktion: 'Akademieleitung und Kursleitung' },
  apiUrl: 'https://script.google.com/macros/s/AKfycbxHLXh0ZC-odt3pExGLlj1qxJBTYPAlWupx0b5GbgJsHgsiD5hbH2jaLdyCrnB8shrH/exec',
  // Hanna (KI-Gesprächspartnerin): eigene Apps-Script-Web-App (apps-script\hanna\Code.gs). Leer = Hanna zeigt einen Hinweis.
  hannaWorker: 'https://dry-star-a8f3hanna.ragap7lnaghy66.workers.dev',
  hannaUrl: 'https://script.google.com/macros/s/AKfycbwLGbJBRAEbK11XMxQviabPeBYpxFCLIHbt2t6-fhjZEdU0ZHkoROlF9clDkG1jY6BW/exec',
  // Einstufungstest: WhatsApp-Nummer für die Anmeldung (international, ohne + und ohne 00) und optional ein Anmeldeformular
  whatsapp: '201118833314',
  anmeldeUrl: '',
  // Wortschatztrainer: fertige Kapitel je Kurs (Dateien wortschatz/<kurs>/k<N>.js)
  // Schreiben im Wortschatztrainer: Kapitel mit Satzdaten (wortschatz/<kurs>/s<N>.js)
  schreiben: { a1: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
  wortschatz: { a1: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], a2: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], b1: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], b2: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], c1: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
  // Grammatiktrainer: fertige Module (Dateien grammatik/<modul>.js)
  grammatik: ['akkusativ', 'dativ', 'possessivartikel', 'artikel-interrogativ', 'pronomen-akk-dat', 'praeteritum-sein-haben', 'perfekt-haben', 'temporale-praep', 'praep-dativ', 'praep-akkusativ', 'wechselpraep-dativ', 'komposita', 'zusammengesetzte-verben', 'genusregeln', 'personalpronomen', 'konjugation-praesens', 'sein-haben', 'vokalwechsel', 'modalverben-konjugation', 'modalverben-gebrauch', 'trennbare-verben', 'imperativ', 'w-fragen', 'ja-nein-fragen', 'satzstellung-1', 'satzstellung-2', 'plural', 'artikel', 'negation', 'dativ-akkusativ', 'verben-dativ', 'perfekt-sein', 'partizip-perfekt', 'praeteritum-modalverben', 'zeitengebrauch', 'reflexive-verben', 'wechselpraepositionen', 'lokale-praep', 'adjektive-nom-akk', 'adjektive-dativ', 'komparativ', 'hauptsaetze-pos0', 'hauptsaetze-pos1', 'nebensaetze', 'positionsadverbien', 'partikeln', 'wortbildung', 'superlativ', 'praeteritum', 'plusquamperfekt', 'reflexivpronomen-dativ', 'trennbar-untrennbar', 'verben-praep', 'praepositionaladverbien', 'konjunktiv-2-formen', 'konjunktiv-2-gebrauch', 'passiv-1', 'passiv-2', 'futur-1', 'werden', 'lassen', 'positionsverben', 'genitiv', 'n-deklination', 'adjektive-personen', 'adjektive-neutral', 'indirekte-fragen', 'infinitiv-zu', 'infinitiv-ohne-zu', 'relativsaetze-1', 'relativsaetze-2', 'wenn-als', 'temporale-nebensaetze', 'finalsaetze', 'doppelkonnektoren', 'vergleichssaetze', 'praep-genitiv', 'temporale-praep-2', 'adjektivdeklination', 'partizip-1', 'b2-verbposition', 'b2-satzverbindungen', 'b2-objekte', 'b2-angaben', 'b2-verbnah', 'b2-nicht', 'b2-konj2-gegenwart', 'b2-konj2-vergangenheit', 'b2-hoeflichkeit', 'b2-irreale-wuensche', 'b2-irreale-vergleiche', 'b2-passiv-zeiten', 'b2-passiv-modalverben', 'b2-passiv-alternativen', 'b2-wechselpraep', 'b2-lokale-praep', 'b2-lokale-praep-2', 'b2-temporale-praep', 'b2-temporale-praep-2', 'b2-kausale-praep', 'b2-praep-positionen', 'b2-verben-kasus', 'b2-praep-ergaenzungen', 'b2-feste-praep-akk', 'b2-feste-praep-dat', 'b2-vergangenheit-bildung', 'b2-perfekt-besonders', 'b2-vergangenheit-gebrauch', 'b2-futur', 'b2-modalverben', 'b2-modal-vermutung', 'b2-lassen', 'b2-trennbar-1', 'b2-genusregeln', 'b2-artikelgebrauch', 'b2-genitiv', 'b2-n-deklination', 'b2-drei-deklinationen', 'b2-pronomen-deklination', 'b2-indefinit-personen', 'b2-indefinit-dinge', 'b2-adjektivdeklination', 'b2-komparation', 'b2-partizip-adjektiv', 'b2-indirekte-rede', 'b2-indirekte-rede-verg', 'b2-temporale-ns', 'b2-kausal-konzessiv', 'b2-konsekutiv', 'b2-konditional-adversativ', 'b2-modale-ns', 'b2-infinitiv-zu', 'b2-dass-infinitiv', 'b2-final-modal', 'b2-relativpronomen', 'b2-relativ-genitiv', 'b2-relativ-w', 'b2-doppelkonnektoren', 'b2-negation', 'b2-irgend', 'b2-position-direktion', 'b2-es', 'b2-funktionsverbgefuege-1', 'b2-woerter-da', 'b2-modalpartikeln', 'b2-kommaregeln', 'c1-verben-genitiv', 'c1-modal-vermutung-verg', 'c1-zeiten-ueberblick', 'c1-trennbar-2', 'c1-artikelwoerter-adjektiv', 'c1-passiv-ohne-subjekt', 'c1-passiv-moeglich', 'c1-passivbedeutung', 'c1-redewiedergabe', 'c1-fokuspartikeln', 'c1-informationsverteilung', 'c1-praep-redewiedergabe', 'c1-sprechende-praep', 'c1-bedeutung-in-an-auf', 'c1-bedeutung-um-bei', 'c1-nominalisierung', 'c1-attribute', 'c1-funktionsverbgefuege-2', 'c1-pak-temporal', 'c1-pak-kausal', 'c1-pak-modal', 'c1-muendliche-sprache'],
  kurse: [
    {
      id: 'a1',
      name: 'Netzwerk neu A1',
      final: { titel: 'Finaltest A1', text: 'Abschlusstest für das ganze Niveau A1: Wortschatz, Grammatik, Lesen, Hören und Schreiben', textAr: 'امتحان نهائي للمستوى كاملًا: مفردات وقواعد وقراءة واستماع وكتابة', fertig: true },
      kapitel: [
        { nr: 1, titel: 'Guten Tag!', fertig: true },
        { nr: 2, titel: 'Freunde, Kollegen und ich', fertig: true },
        { nr: 3, titel: 'In Hamburg', fertig: true },
        { nr: 4, titel: 'Guten Appetit!', fertig: true },
        { nr: 5, titel: 'Alltag und Familie', fertig: true },
        { nr: 6, titel: 'Zeit mit Freunden', fertig: true },
        { nr: 7, titel: 'Arbeitsalltag', fertig: true },
        { nr: 8, titel: 'Fit und gesund', fertig: true },
        { nr: 9, titel: 'Meine Wohnung', fertig: true },
        { nr: 10, titel: 'Studium und Beruf', fertig: true },
        { nr: 11, titel: 'Die Jacke gefällt mir!', fertig: true },
        { nr: 12, titel: 'Ab in den Urlaub!', fertig: true }
      ]
    },
    {
      id: 'a2',
      name: 'Netzwerk neu A2',
      final: { titel: 'Finaltest A2', text: 'Abschlusstest für das ganze Niveau A2: Wortschatz, Redemittel, Grammatik, Lesen, Hören und Schreiben', textAr: 'امتحان نهائي للمستوى كاملًا: مفردات وتعبيرات وقواعد وقراءة واستماع وكتابة', fertig: true },
      kapitel: [
        { nr: 1, titel: 'Und was machst du?', fertig: true },
        { nr: 2, titel: 'Nach der Schulzeit', fertig: true },
        { nr: 3, titel: 'Immer online?', fertig: true },
        { nr: 4, titel: 'Große und kleine Gefühle', fertig: true },
        { nr: 5, titel: 'Leben in der Stadt', fertig: true },
        { nr: 6, titel: 'Arbeitswelten', fertig: true },
        { nr: 7, titel: 'Ganz schön mobil', fertig: true },
        { nr: 8, titel: 'Gelernt ist gelernt!', fertig: true },
        { nr: 9, titel: 'Sportlich, sportlich', fertig: true },
        { nr: 10, titel: 'Zusammen leben', fertig: true },
        { nr: 11, titel: 'Wie die Zeit vergeht!', fertig: true },
        { nr: 12, titel: 'Gute Unterhaltung!', fertig: true }
      ]
    },
    {
      id: 'b1',
      name: 'Netzwerk neu B1',
      final: { titel: 'Finaltest B1', text: 'Modellprüfung für das ganze Niveau B1 wie Goethe und telc: Lesen, Sprachbausteine, Grammatik, Wortschatz, Hören und Schreiben', textAr: 'امتحان نهائي على نمط Goethe و telc: قراءة وعناصر لغوية وقواعد ومفردات واستماع وكتابة', fertig: true },
      kapitel: [
        { nr: 1, titel: 'Gute Reise!', fertig: true },
        { nr: 2, titel: 'Das ist ja praktisch!', fertig: true },
        { nr: 3, titel: 'Veränderungen', fertig: true },
        { nr: 4, titel: 'Arbeitswelt', fertig: true },
        { nr: 5, titel: 'Umweltfreundlich?', fertig: true },
        { nr: 6, titel: 'Blick nach vorn', fertig: true },
        { nr: 7, titel: 'Zwischenmenschliches', fertig: true },
        { nr: 8, titel: 'Rund um Körper und Geist', fertig: true },
        { nr: 9, titel: 'Kunststücke', fertig: true },
        { nr: 10, titel: 'Miteinander', fertig: true },
        { nr: 11, titel: 'Stadt, Land, Fluss', fertig: true },
        { nr: 12, titel: 'Geld regiert die Welt?', fertig: true }
      ]
    },
    {
      id: 'b2',
      name: 'Aspekte neu B2',
      final: { titel: 'Finaltest B2', text: 'Modellprüfung für das ganze Niveau B2 wie Goethe und telc: Lesen, Sprachbausteine, Hören, Schreiben und Sprechen', textAr: 'امتحان نهائي على نمط Goethe و telc يشمل المهارات الأربع: القراءة والاستماع والكتابة والمحادثة', fertig: true },
      kapitel: [
        { nr: 1, titel: 'Heimat ist …', fertig: true },
        { nr: 2, titel: 'Sprich mit mir!', fertig: true },
        { nr: 3, titel: 'Arbeit ist das halbe Leben?', fertig: true },
        { nr: 4, titel: 'Zusammen leben', fertig: true },
        { nr: 5, titel: 'Wer Wissen schafft, macht Wissenschaft', fertig: true },
        { nr: 6, titel: 'Fit für …', fertig: true },
        { nr: 7, titel: 'Kulturwelten', fertig: true },
        { nr: 8, titel: 'Das macht(e) Geschichte', fertig: true },
        { nr: 9, titel: 'Mit viel Gefühl …', fertig: true },
        { nr: 10, titel: 'Ein Blick in die Zukunft', fertig: true }
      ]
    },
    {
      id: 'c1',
      name: 'Aspekte neu C1',
      final: { titel: 'Finaltest C1', text: 'Modellprüfung für das ganze Niveau C1 wie Goethe C1 und telc C1 Hochschule: Lesen, Sprachbausteine, Hören, Schreiben und Sprechen', textAr: 'امتحان نهائي على نمط Goethe C1 و telc C1 Hochschule يشمل المهارات الأربع: القراءة والاستماع والكتابة والمحادثة', fertig: true },
      kapitel: [
        { nr: 1, titel: 'Alltägliches', fertig: true },
        { nr: 2, titel: 'Hast du Worte?', fertig: true },
        { nr: 3, titel: 'An die Arbeit!', fertig: true },
        { nr: 4, titel: 'Wirtschaftsgipfel', fertig: true },
        { nr: 5, titel: 'Ziele', fertig: true },
        { nr: 6, titel: 'Gesund und munter', fertig: true },
        { nr: 7, titel: 'Recht so!', fertig: true },
        { nr: 8, titel: 'Du bist, was du bist', fertig: true },
        { nr: 9, titel: 'Die schöne Welt der Künste', fertig: true },
        { nr: 10, titel: 'Erinnerungen', fertig: true }
      ]
    }
  ]
};
