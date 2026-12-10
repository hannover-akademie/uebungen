// Einstufungstest A1–C1 (automatisch erzeugt aus quelle/data – nicht von Hand ändern)
window.EINSTUFUNG = {
 "maxStart": 3,
 "start": [
  {
   "stufe": 0,
   "t": "Ich lerne erst seit Kurzem Deutsch oder habe noch nie Deutsch gelernt.",
   "ar": "بدأت تعلّم الألمانية منذ وقت قصير، أو لم أتعلّمها من قبل."
  },
  {
   "stufe": 1,
   "t": "Ich habe einen A1-Kurs abgeschlossen.",
   "ar": "أنهيت دورة A1."
  },
  {
   "stufe": 2,
   "t": "Ich habe einen A2-Kurs abgeschlossen.",
   "ar": "أنهيت دورة A2."
  },
  {
   "stufe": 3,
   "t": "Ich habe einen B1-Kurs abgeschlossen oder eine B1-Prüfung bestanden.",
   "ar": "أنهيت دورة B1 أو نجحت في امتحان B1."
  }
 ],
 "stufen": [
  {
   "niveau": "A1",
   "minuten": 25,
   "teile": [
    {
     "bereich": "Lesen",
     "titel": "Lesen 1: Eine Nachricht",
     "typ": "tf",
     "anweisung": "Lesen Sie die Nachricht. Richtig oder falsch?",
     "anweisungAr": "اقرأ الرسالة، ثم حدّد: هل العبارة صحيحة أم خاطئة؟",
     "text": "Hallo Mira,\nmorgen ist Samstag. Hast du Zeit? Ich möchte um 10 Uhr auf den Markt gehen. Danach können wir zusammen bei mir kochen. Mein Bruder Tim kommt auch. Er bringt einen Kuchen mit. Bitte ruf mich heute Abend an!\nLiebe Grüße\nSara",
     "items": [
      {
       "q": "Sara möchte am Samstag auf den Markt gehen.",
       "id": "s0.0.0"
      },
      {
       "q": "Sara und Mira kochen bei Mira.",
       "id": "s0.0.1"
      },
      {
       "q": "Tim bringt einen Kuchen mit.",
       "id": "s0.0.2"
      },
      {
       "q": "Mira soll Sara morgen früh anrufen.",
       "id": "s0.0.3"
      }
     ]
    },
    {
     "bereich": "Lesen",
     "titel": "Lesen 2: Informationen der Sprachschule",
     "typ": "mcq",
     "anweisung": "Lesen Sie den Text. Welche Antwort ist richtig?",
     "anweisungAr": "اقرأ النص، ثم اختر الإجابة الصحيحة.",
     "text": "Sprachschule Lingua – Informationen\nDer Deutschkurs A1 beginnt am Montag, dem 5. Mai. Unterricht ist am Montag, am Mittwoch und am Freitag von 9 bis 12 Uhr. Der Kurs ist in Raum 14 im ersten Stock. Das Buch kostet 25 Euro. Sie bekommen es im Büro. Bitte bringen Sie ein Heft und einen Stift mit. Im Café im Erdgeschoss gibt es Kaffee und Tee.",
     "items": [
      {
       "q": "Wann ist der Unterricht?",
       "o": [
        "Am Montag, Mittwoch und Freitag.",
        "Am Wochenende.",
        "Jeden Tag."
       ],
       "id": "s0.1.0"
      },
      {
       "q": "Wo ist der Kurs?",
       "o": [
        "Im ersten Stock.",
        "Im Büro.",
        "Im Erdgeschoss."
       ],
       "id": "s0.1.1"
      },
      {
       "q": "Wo bekommt man das Buch?",
       "o": [
        "Im Kursraum.",
        "Im Büro.",
        "Im Café."
       ],
       "id": "s0.1.2"
      },
      {
       "q": "Was sollen die Teilnehmer mitbringen?",
       "o": [
        "Ein Buch für 25 Euro.",
        "Ein Heft und einen Stift.",
        "Kaffee und Tee."
       ],
       "id": "s0.1.3"
      }
     ]
    },
    {
     "bereich": "Hören",
     "titel": "Hören 1: Eine Ansage am Telefon",
     "typ": "mcq",
     "rate": 0.85,
     "audio": "einst-a1-1",
     "anweisung": "Sie hören eine Ansage. Lesen Sie zuerst die Aufgaben. Sie können den Text zweimal hören.",
     "anweisungAr": "ستستمع إلى رسالة هاتفية مسجّلة. اقرأ الأسئلة أولًا، ثم اضغط على زر التشغيل. يمكنك الاستماع مرتين.",
     "lines": [
      {
       "s": "w",
       "t": "Guten Tag, hier ist die Praxis Doktor Klein. Wir haben im Moment geschlossen. Unsere Sprechzeiten sind von Montag bis Freitag von acht bis zwölf Uhr. Am Dienstag und am Donnerstag sind wir auch von fünfzehn bis achtzehn Uhr für Sie da. In dringenden Fällen rufen Sie bitte den ärztlichen Bereitschaftsdienst an: eins, eins, sechs, eins, eins, sieben. Vielen Dank."
      }
     ],
     "items": [
      {
       "q": "Was hören Sie?",
       "o": [
        "Eine Durchsage im Supermarkt.",
        "Die Ansage einer Arztpraxis.",
        "Eine Nachricht von einer Freundin."
       ],
       "id": "s0.2.0"
      },
      {
       "q": "Wann ist die Praxis am Montag geöffnet?",
       "o": [
        "Von 15 bis 18 Uhr.",
        "Von 8 bis 12 Uhr.",
        "Von 8 bis 18 Uhr."
       ],
       "id": "s0.2.1"
      },
      {
       "q": "An welchen Tagen ist die Praxis auch am Nachmittag geöffnet?",
       "o": [
        "Jeden Tag.",
        "Am Dienstag und am Donnerstag.",
        "Am Montag und am Mittwoch."
       ],
       "id": "s0.2.2"
      },
      {
       "q": "Welche Nummer soll man in dringenden Fällen anrufen?",
       "o": [
        "161 117",
        "116 171",
        "116 117"
       ],
       "id": "s0.2.3"
      }
     ]
    },
    {
     "bereich": "Hören",
     "titel": "Hören 2: Beim Bäcker",
     "typ": "tf",
     "rate": 0.85,
     "audio": "einst-a1-2",
     "anweisung": "Sie hören ein Gespräch. Lesen Sie zuerst die Sätze. Richtig oder falsch? Sie können das Gespräch zweimal hören.",
     "anweisungAr": "ستستمع إلى حوار. اقرأ الجمل أولًا، ثم حدّد: صحيحة أم خاطئة؟ يمكنك الاستماع مرتين.",
     "lines": [
      {
       "s": "w",
       "n": "Verkäuferin",
       "t": "Guten Morgen! Was möchten Sie?"
      },
      {
       "s": "m",
       "n": "Kunde",
       "t": "Guten Morgen. Ich möchte sechs Brötchen, bitte."
      },
      {
       "s": "w",
       "n": "Verkäuferin",
       "t": "Gern. Noch etwas?"
      },
      {
       "s": "m",
       "n": "Kunde",
       "t": "Ja, ein Brot. Haben Sie auch Kuchen?"
      },
      {
       "s": "w",
       "n": "Verkäuferin",
       "t": "Ja, heute haben wir Apfelkuchen. Ein Stück kostet zwei Euro."
      },
      {
       "s": "m",
       "n": "Kunde",
       "t": "Dann nehme ich zwei Stück. Was kostet das zusammen?"
      },
      {
       "s": "w",
       "n": "Verkäuferin",
       "t": "Das macht zusammen neun Euro fünfzig."
      },
      {
       "s": "m",
       "n": "Kunde",
       "t": "Hier sind zehn Euro."
      },
      {
       "s": "w",
       "n": "Verkäuferin",
       "t": "Und fünfzig Cent zurück. Vielen Dank und einen schönen Tag!"
      }
     ],
     "items": [
      {
       "q": "Der Mann kauft sechs Brötchen.",
       "id": "s0.3.0"
      },
      {
       "q": "Es gibt heute keinen Kuchen.",
       "id": "s0.3.1"
      },
      {
       "q": "Der Mann nimmt zwei Stück Apfelkuchen.",
       "id": "s0.3.2"
      },
      {
       "q": "Der Mann bezahlt zwölf Euro.",
       "id": "s0.3.3"
      }
     ]
    },
    {
     "bereich": "Sprache",
     "titel": "Wortschatz und Grammatik",
     "typ": "mcq",
     "anweisung": "Was passt in die Lücke? Wählen Sie.",
     "anweisungAr": "اختر الكلمة المناسبة للفراغ.",
     "items": [
      {
       "q": "Woher ___ du? – Aus Ägypten.",
       "o": [
        "kommt",
        "kommen",
        "kommst"
       ],
       "id": "s0.4.0"
      },
      {
       "q": "Ich habe ___ Bruder und zwei Schwestern.",
       "o": [
        "einen",
        "eine",
        "ein"
       ],
       "id": "s0.4.1"
      },
      {
       "q": "Am Wochenende ___ wir nicht arbeiten.",
       "o": [
        "muss",
        "müssen",
        "musst"
       ],
       "id": "s0.4.2"
      },
      {
       "q": "Ich bin krank. Ich gehe zum ___.",
       "o": [
        "Bahnhof",
        "Arzt",
        "Friseur"
       ],
       "id": "s0.4.3"
      },
      {
       "q": "Am Morgen ___ ich um 7 Uhr auf.",
       "o": [
        "stehen",
        "steht",
        "stehe"
       ],
       "id": "s0.4.4"
      },
      {
       "q": "Gestern ___ ich im Supermarkt.",
       "o": [
        "bin",
        "war",
        "habe"
       ],
       "id": "s0.4.5"
      },
      {
       "q": "Das ist ___ Tasche. Sie ist neu.",
       "o": [
        "mein",
        "meine",
        "meinen"
       ],
       "id": "s0.4.6"
      },
      {
       "q": "Entschuldigung, wo ___ der Bahnhof?",
       "o": [
        "ist",
        "bist",
        "sind"
       ],
       "id": "s0.4.7"
      },
      {
       "q": "Wir wohnen ___ Kairo.",
       "o": [
        "aus",
        "in",
        "nach"
       ],
       "id": "s0.4.8"
      },
      {
       "q": "Ich trinke morgens gern ___ Tee.",
       "o": [
        "ein",
        "eine",
        "einen"
       ],
       "id": "s0.4.9"
      },
      {
       "q": "Wie spät ist es? – Es ist ___ drei.",
       "o": [
        "halb",
        "um",
        "am"
       ],
       "id": "s0.4.10"
      },
      {
       "q": "Kommst du heute Abend? – Nein, ich habe keine ___.",
       "o": [
        "Woche",
        "Uhr",
        "Zeit"
       ],
       "id": "s0.4.11"
      },
      {
       "q": "___ Sie Kinder?",
       "o": [
        "Hat",
        "Hast",
        "Haben"
       ],
       "id": "s0.4.12"
      },
      {
       "q": "Der Tee ist sehr heiß. ___ bitte vorsichtig!",
       "o": [
        "Bist",
        "Sei",
        "Ist"
       ],
       "id": "s0.4.13"
      }
     ]
    }
   ]
  },
  {
   "niveau": "A2",
   "minuten": 30,
   "teile": [
    {
     "bereich": "Lesen",
     "titel": "Lesen 1: Ein Aushang",
     "typ": "tf",
     "anweisung": "Lesen Sie den Aushang. Richtig oder falsch?",
     "anweisungAr": "اقرأ الإعلان، ثم حدّد: هل العبارة صحيحة أم خاطئة؟",
     "text": "Neu in der Stadt? Der Nachbarschaftstreff „Miteinander“ lädt ein!\nJeden Donnerstag treffen sich bei uns von 17 bis 20 Uhr Menschen aus der ganzen Welt. Hier können Sie Deutsch sprechen, neue Leute kennenlernen und zusammen kochen. Die Teilnahme ist kostenlos, nur für das Essen bezahlen Sie zwei Euro. Auch Kinder sind herzlich willkommen: Während die Eltern kochen, spielt eine Erzieherin mit ihnen. Im Juli und im August machen wir Pause. Möchten Sie bei uns mithelfen? Dann sprechen Sie bitte mit Frau Yilmaz.",
     "items": [
      {
       "q": "Der Treff findet jede Woche statt.",
       "id": "s1.0.0"
      },
      {
       "q": "Für die Teilnahme muss man zehn Euro bezahlen.",
       "id": "s1.0.1"
      },
      {
       "q": "Die Kinder kochen zusammen mit den Eltern.",
       "id": "s1.0.2"
      },
      {
       "q": "Im Juli und im August gibt es keine Treffen.",
       "id": "s1.0.3"
      }
     ]
    },
    {
     "bereich": "Lesen",
     "titel": "Lesen 2: Eine Information der Hausverwaltung",
     "typ": "mcq",
     "anweisung": "Lesen Sie den Text. Welche Antwort ist richtig?",
     "anweisungAr": "اقرأ النص، ثم اختر الإجابة الصحيحة.",
     "text": "Liebe Mieterinnen und Mieter,\nam Dienstag, dem 14. Oktober, wird in unserem Haus das Wasser abgestellt. Ein Techniker repariert die Leitungen im Keller. Von 8 bis 13 Uhr haben Sie kein Wasser. Bitte füllen Sie vorher ein paar Flaschen mit Trinkwasser. Der Aufzug funktioniert an diesem Tag normal. Wenn Sie Fragen haben, rufen Sie bitte unseren Hausmeister, Herrn Kowalski, an: 0511 23 45 67.\nWir danken Ihnen für Ihr Verständnis.\nIhre Hausverwaltung Nord",
     "items": [
      {
       "q": "Warum gibt es am Dienstag kein Wasser?",
       "o": [
        "Der Aufzug ist kaputt.",
        "Ein Techniker repariert die Leitungen.",
        "Der Hausmeister hat Urlaub."
       ],
       "id": "s1.1.0"
      },
      {
       "q": "Wie lange gibt es kein Wasser?",
       "o": [
        "Den ganzen Tag.",
        "Von 8 bis 13 Uhr.",
        "Bis 18 Uhr."
       ],
       "id": "s1.1.1"
      },
      {
       "q": "Was sollen die Mieter vorher tun?",
       "o": [
        "Wasser in Flaschen füllen.",
        "Den Keller aufräumen.",
        "Den Hausmeister anrufen."
       ],
       "id": "s1.1.2"
      },
      {
       "q": "Was stimmt?",
       "o": [
        "Herr Kowalski repariert die Leitungen.",
        "Man kann den Aufzug nicht benutzen.",
        "Der Aufzug funktioniert normal."
       ],
       "id": "s1.1.3"
      }
     ]
    },
    {
     "bereich": "Hören",
     "titel": "Hören 1: Ein Telefongespräch",
     "typ": "mcq",
     "rate": 0.9,
     "audio": "einst-a2-1",
     "anweisung": "Sie hören ein Telefongespräch. Lesen Sie zuerst die Aufgaben. Sie können das Gespräch zweimal hören.",
     "anweisungAr": "ستستمع إلى مكالمة هاتفية. اقرأ الأسئلة أولًا، ثم اضغط على زر التشغيل. يمكنك الاستماع مرتين.",
     "lines": [
      {
       "s": "w",
       "n": "Frau Lange",
       "t": "Autowerkstatt Becker, guten Tag. Sie sprechen mit Frau Lange."
      },
      {
       "s": "m",
       "n": "Herr Haddad",
       "t": "Guten Tag, hier ist Karim Haddad. Ich habe morgen um neun Uhr einen Termin für mein Auto. Leider kann ich morgen nicht. Kann ich den Termin verschieben?"
      },
      {
       "s": "w",
       "n": "Frau Lange",
       "t": "Kein Problem, Herr Haddad. Wann passt es Ihnen denn?"
      },
      {
       "s": "m",
       "n": "Herr Haddad",
       "t": "Geht es vielleicht am Freitag?"
      },
      {
       "s": "w",
       "n": "Frau Lange",
       "t": "Am Freitag sind wir leider schon voll. Aber am Montag um halb acht ist noch ein Termin frei."
      },
      {
       "s": "m",
       "n": "Herr Haddad",
       "t": "Halb acht ist ein bisschen früh, aber das ist okay. Wie lange dauert die Reparatur?"
      },
      {
       "s": "w",
       "n": "Frau Lange",
       "t": "Ungefähr drei Stunden. Sie können hier warten oder später wiederkommen."
      },
      {
       "s": "m",
       "n": "Herr Haddad",
       "t": "Dann gehe ich in der Zeit einkaufen. Vielen Dank!"
      }
     ],
     "items": [
      {
       "q": "Warum ruft Herr Haddad an?",
       "o": [
        "Er hatte einen Unfall.",
        "Er möchte ein Auto kaufen.",
        "Er möchte seinen Termin verschieben."
       ],
       "id": "s1.2.0"
      },
      {
       "q": "Wann ist der neue Termin?",
       "o": [
        "Am Montag um 7:30 Uhr.",
        "Am Freitag um 9:00 Uhr.",
        "Am Montag um 8:30 Uhr."
       ],
       "id": "s1.2.1"
      },
      {
       "q": "Wie lange dauert die Reparatur?",
       "o": [
        "Eine halbe Stunde.",
        "Den ganzen Tag.",
        "Ungefähr drei Stunden."
       ],
       "id": "s1.2.2"
      },
      {
       "q": "Was macht Herr Haddad während der Reparatur?",
       "o": [
        "Er wartet in der Werkstatt.",
        "Er geht einkaufen.",
        "Er fährt mit dem Bus nach Hause."
       ],
       "id": "s1.2.3"
      }
     ]
    },
    {
     "bereich": "Hören",
     "titel": "Hören 2: Eine Durchsage am Bahnhof",
     "typ": "tf",
     "rate": 0.9,
     "audio": "einst-a2-2",
     "anweisung": "Sie hören eine Durchsage. Lesen Sie zuerst die Sätze. Richtig oder falsch? Sie können die Durchsage zweimal hören.",
     "anweisungAr": "ستستمع إلى إعلان في محطة القطار. اقرأ الجمل أولًا، ثم حدّد: صحيحة أم خاطئة؟ يمكنك الاستماع مرتين.",
     "lines": [
      {
       "s": "m",
       "t": "Achtung an Gleis drei: Der Regionalexpress nach Bremen, planmäßige Abfahrt neun Uhr fünfzehn, hat heute etwa zwanzig Minuten Verspätung. Grund dafür ist eine Störung an einem Signal. Fahrgäste nach Oldenburg steigen bitte in Bremen um. Der Zug hält heute nicht in Nienburg. Reisende nach Nienburg nehmen bitte die S-Bahn um neun Uhr dreißig von Gleis fünf. Wir bitten um Entschuldigung."
      }
     ],
     "items": [
      {
       "q": "Der Zug nach Bremen kommt etwa 20 Minuten später.",
       "id": "s1.3.0"
      },
      {
       "q": "Der Zug nach Bremen fährt heute von Gleis fünf ab.",
       "id": "s1.3.1"
      },
      {
       "q": "Fahrgäste nach Oldenburg müssen in Bremen umsteigen.",
       "id": "s1.3.2"
      },
      {
       "q": "Der Zug nach Bremen hält heute auch in Nienburg.",
       "id": "s1.3.3"
      }
     ]
    },
    {
     "bereich": "Sprache",
     "titel": "Sprachbausteine: Eine E-Mail",
     "typ": "mcq",
     "anweisung": "Lesen Sie die E-Mail. Was passt in die Lücken 1–6? Wählen Sie.",
     "anweisungAr": "اقرأ الرسالة، ثم اختر الكلمة المناسبة لكل فراغ من 1 إلى 6.",
     "text": "Liebe Frau Berger,\nleider kann ich morgen nicht zum Kurs kommen, (1) ___ mein Sohn krank ist. Ich muss mit (2) ___ zum Arzt gehen. Können Sie mir bitte die Hausaufgaben (3) ___ E-Mail schicken? Am Donnerstag bin ich wieder (4) ___. Ich möchte Sie auch noch etwas fragen: Wann (5) ___ der Test? Ich (6) ___ mich gut vorbereiten.\nViele Grüße\nAmira Saleh",
     "items": [
      {
       "q": "(1)",
       "o": [
        "denn",
        "weil",
        "deshalb"
       ],
       "id": "s1.4.0"
      },
      {
       "q": "(2)",
       "o": [
        "ihm",
        "ihn",
        "er"
       ],
       "id": "s1.4.1"
      },
      {
       "q": "(3)",
       "o": [
        "von",
        "per",
        "bei"
       ],
       "id": "s1.4.2"
      },
      {
       "q": "(4)",
       "o": [
        "da",
        "aus",
        "weg"
       ],
       "id": "s1.4.3"
      },
      {
       "q": "(5)",
       "o": [
        "ist",
        "hat",
        "wird"
       ],
       "id": "s1.4.4"
      },
      {
       "q": "(6)",
       "o": [
        "möchten",
        "möchtest",
        "möchte"
       ],
       "id": "s1.4.5"
      }
     ]
    },
    {
     "bereich": "Sprache",
     "titel": "C-Test: Wörter ergänzen",
     "typ": "ctest",
     "anweisung": "In diesem Text fehlen Teile von Wörtern. Schreiben Sie die fehlenden Buchstaben in die Felder.",
     "anweisungAr": "في هذا النص أجزاء ناقصة من بعض الكلمات. اكتب الحروف الناقصة في كل خانة لتكتمل الكلمة.",
     "text": "Ich heiße Laila und wohne seit einem Jahr in Hannover. Am Anf[[0]] war al[[1]] neu f[[2]] mich. Ich ha[[3]] jeden T[[4]] Deutsch gel[[5]], und zw[[6]] im Kurs und zu Hause. Je[[7]] kann ich schon mit meinen Nachbarn sprechen.",
     "items": [
      {
       "typ": "gap",
       "q": "Anf…",
       "id": "s1.5.0"
      },
      {
       "typ": "gap",
       "q": "al…",
       "id": "s1.5.1"
      },
      {
       "typ": "gap",
       "q": "f…",
       "id": "s1.5.2"
      },
      {
       "typ": "gap",
       "q": "ha…",
       "id": "s1.5.3"
      },
      {
       "typ": "gap",
       "q": "T…",
       "id": "s1.5.4"
      },
      {
       "typ": "gap",
       "q": "gel…",
       "id": "s1.5.5"
      },
      {
       "typ": "gap",
       "q": "zw…",
       "id": "s1.5.6"
      },
      {
       "typ": "gap",
       "q": "Je…",
       "id": "s1.5.7"
      }
     ]
    }
   ]
  },
  {
   "niveau": "B1",
   "minuten": 35,
   "teile": [
    {
     "bereich": "Lesen",
     "titel": "Lesen 1: Ein Zeitungsartikel",
     "typ": "mcq",
     "anweisung": "Lesen Sie den Text. Welche Lösung ist richtig?",
     "anweisungAr": "اقرأ النص، ثم اختر الإجابة الصحيحة.",
     "text": "Auto teilen statt Auto kaufen\nImmer mehr Menschen in Deutschland teilen sich ein Auto. Beim sogenannten Carsharing bezahlt man nur dann, wenn man das Auto wirklich benutzt. Die Fahrzeuge stehen an festen Stationen oder verteilt in der Stadt und werden per App reserviert. Besonders in Großstädten ist das Angebot beliebt, denn dort sind Parkplätze knapp und teuer. Nach Angaben des Bundesverbands CarSharing sind inzwischen über fünf Millionen Menschen bei einem Anbieter angemeldet. Viele von ihnen haben ihr eigenes Auto verkauft. Auf dem Land sieht die Situation jedoch anders aus: Weil Busse dort oft nur selten fahren, sind die meisten Menschen weiterhin auf ein eigenes Auto angewiesen. Experten fordern deshalb, Carsharing auch in kleineren Orten auszubauen.",
     "items": [
      {
       "q": "Beim Carsharing bezahlt man …",
       "o": [
        "nur für den Parkplatz.",
        "nur für die Zeit, in der man das Auto benutzt.",
        "einen festen Betrag pro Jahr."
       ],
       "id": "s2.0.0"
      },
      {
       "q": "In Großstädten ist Carsharing beliebt, weil …",
       "o": [
        "Autos dort verboten sind.",
        "Parkplätze dort knapp und teuer sind.",
        "dort keine Busse fahren."
       ],
       "id": "s2.0.1"
      },
      {
       "q": "Viele Carsharing-Kunden …",
       "o": [
        "fahren jeden Tag mehrere Stunden.",
        "wohnen auf dem Land.",
        "haben ihr eigenes Auto verkauft."
       ],
       "id": "s2.0.2"
      },
      {
       "q": "Auf dem Land …",
       "o": [
        "gibt es mehr Carsharing als in der Stadt.",
        "brauchen die meisten Menschen weiterhin ein eigenes Auto.",
        "fahren die Busse sehr oft."
       ],
       "id": "s2.0.3"
      }
     ]
    },
    {
     "bereich": "Lesen",
     "titel": "Lesen 2: Ein Blogbeitrag",
     "typ": "tf",
     "anweisung": "Lesen Sie den Text. Richtig oder falsch?",
     "anweisungAr": "اقرأ النص، ثم حدّد: هل العبارة صحيحة أم خاطئة؟",
     "text": "Mein erstes Jahr als Pflegekraft in Deutschland\nVor einem Jahr bin ich aus Alexandria nach Leipzig gekommen, um als Pflegefachkraft in einem Krankenhaus zu arbeiten. Die ersten Wochen waren nicht leicht. Fachlich war ich gut vorbereitet, aber die Sprache auf der Station war ganz anders als im Deutschkurs: Die Kolleginnen sprachen schnell, benutzten viele Abkürzungen und manchmal auch Dialekt. Geholfen hat mir vor allem meine Mentorin Petra. Sie hat mir in den ersten drei Monaten alles erklärt und hatte immer Geduld mit mir. Inzwischen verstehe ich fast alles und mache sogar allein Nachtdienste. Was ich noch vermisse, ist das Essen meiner Mutter. Deshalb koche ich am Wochenende oft ägyptisch und lade meine Kolleginnen ein.",
     "items": [
      {
       "q": "Die Autorin hatte am Anfang fachliche Probleme.",
       "id": "s2.1.0"
      },
      {
       "q": "Auf der Station wurde anders gesprochen als im Deutschkurs.",
       "id": "s2.1.1"
      },
      {
       "q": "Petra hat der Autorin ein ganzes Jahr lang geholfen.",
       "id": "s2.1.2"
      },
      {
       "q": "Die Autorin arbeitet inzwischen auch allein in der Nacht.",
       "id": "s2.1.3"
      }
     ]
    },
    {
     "bereich": "Hören",
     "titel": "Hören 1: Ein Interview im Radio",
     "typ": "mcq",
     "rate": 0.95,
     "audio": "einst-b1-1",
     "anweisung": "Sie hören ein Interview. Lesen Sie zuerst die Aufgaben. Sie können das Interview zweimal hören.",
     "anweisungAr": "ستستمع إلى مقابلة إذاعية. اقرأ الأسئلة أولًا، ثم اضغط على زر التشغيل. يمكنك الاستماع مرتين.",
     "lines": [
      {
       "s": "w",
       "n": "Moderatorin",
       "t": "Heute ist Jonas Weber bei uns im Studio. Herr Weber, Sie haben in Hannover einen Leihladen eröffnet. Was kann man sich bei Ihnen ausleihen?"
      },
      {
       "s": "m",
       "n": "Jonas Weber",
       "t": "Fast alles, was man nur selten braucht: Bohrmaschinen, Zelte, Nähmaschinen oder auch Spiele für Kindergeburtstage. Viele Menschen kaufen solche Dinge, benutzen sie zweimal, und dann liegen sie jahrelang im Keller. Das wollen wir ändern."
      },
      {
       "s": "w",
       "n": "Moderatorin",
       "t": "Und wie funktioniert das?"
      },
      {
       "s": "m",
       "n": "Jonas Weber",
       "t": "Man wird Mitglied und bezahlt dafür zwanzig Euro im Jahr. Dann kann man bis zu drei Dinge gleichzeitig für zwei Wochen ausleihen. Wer wenig Geld hat, kann auch einmal im Monat bei uns mithelfen und muss dann nichts bezahlen."
      },
      {
       "s": "w",
       "n": "Moderatorin",
       "t": "Haben Sie keine Angst, dass etwas kaputtgeht?"
      },
      {
       "s": "m",
       "n": "Jonas Weber",
       "t": "Natürlich passiert das manchmal. Aber die meisten Leute gehen sehr sorgfältig mit den Sachen um. Kleine Schäden reparieren wir selbst."
      },
      {
       "s": "w",
       "n": "Moderatorin",
       "t": "Wann hat der Laden geöffnet?"
      },
      {
       "s": "m",
       "n": "Jonas Weber",
       "t": "Dienstags und freitags von sechzehn bis neunzehn Uhr und samstags von zehn bis vierzehn Uhr. Kommen Sie einfach vorbei!"
      }
     ],
     "items": [
      {
       "q": "Im Leihladen kann man vor allem Dinge ausleihen, die …",
       "o": [
        "man nur selten braucht.",
        "sehr teuer sind.",
        "man jeden Tag benutzt."
       ],
       "id": "s2.2.0"
      },
      {
       "q": "Wie viel kostet die Mitgliedschaft?",
       "o": [
        "20 Euro im Jahr.",
        "20 Euro im Monat.",
        "3 Euro pro Gegenstand."
       ],
       "id": "s2.2.1"
      },
      {
       "q": "Wer wenig Geld hat, …",
       "o": [
        "kann im Laden mithelfen und muss nichts bezahlen.",
        "darf nur einen Gegenstand ausleihen.",
        "darf die Sachen länger behalten."
       ],
       "id": "s2.2.2"
      },
      {
       "q": "Was sagt Herr Weber über Schäden?",
       "o": [
        "Die Kunden müssen jeden Schaden bezahlen.",
        "Es geht nie etwas kaputt.",
        "Kleine Schäden repariert das Team selbst."
       ],
       "id": "s2.2.3"
      }
     ]
    },
    {
     "bereich": "Hören",
     "titel": "Hören 2: Ein Gespräch unter Kollegen",
     "typ": "tf",
     "rate": 0.95,
     "audio": "einst-b1-2",
     "anweisung": "Sie hören ein Gespräch. Lesen Sie zuerst die Sätze. Richtig oder falsch? Sie können das Gespräch zweimal hören.",
     "anweisungAr": "ستستمع إلى حوار بين زميلين في العمل. اقرأ الجمل أولًا، ثم حدّد: صحيحة أم خاطئة؟ يمكنك الاستماع مرتين.",
     "lines": [
      {
       "s": "w",
       "n": "Julia",
       "t": "Tarek, hast du kurz Zeit? Ich habe eine Bitte."
      },
      {
       "s": "m",
       "n": "Tarek",
       "t": "Klar, Julia. Worum geht es?"
      },
      {
       "s": "w",
       "n": "Julia",
       "t": "Ich habe am Samstag eigentlich Frühschicht, aber meine Schwester heiratet, und die Feier beginnt schon mittags. Könntest du meine Schicht übernehmen?"
      },
      {
       "s": "m",
       "n": "Tarek",
       "t": "Am Samstag? Hm, eigentlich wollte ich mit meinen Kindern in den Zoo gehen. Aber das können wir auch am Sonntag machen. Okay, ich mache das."
      },
      {
       "s": "w",
       "n": "Julia",
       "t": "Danke, das ist wirklich nett von dir! Dafür übernehme ich deine Spätschicht am nächsten Mittwoch, wenn du möchtest."
      },
      {
       "s": "m",
       "n": "Tarek",
       "t": "Das passt sogar sehr gut, da habe ich nämlich einen Termin beim Zahnarzt. Aber sag bitte noch dem Chef Bescheid, damit er den Plan ändert."
      },
      {
       "s": "w",
       "n": "Julia",
       "t": "Mache ich gleich. Und ich bringe dir ein Stück Hochzeitstorte mit!"
      }
     ],
     "items": [
      {
       "q": "Julia kann am Samstag nicht arbeiten, weil ihre Schwester heiratet.",
       "id": "s2.3.0"
      },
      {
       "q": "Tarek geht am Samstag mit seinen Kindern in den Zoo.",
       "id": "s2.3.1"
      },
      {
       "q": "Julia arbeitet am nächsten Mittwoch für Tarek.",
       "id": "s2.3.2"
      },
      {
       "q": "Tarek soll mit dem Chef sprechen.",
       "id": "s2.3.3"
      }
     ]
    },
    {
     "bereich": "Sprache",
     "titel": "Sprachbausteine: Ein formeller Brief",
     "typ": "mcq",
     "anweisung": "Lesen Sie den Brief. Was passt in die Lücken 1–6? Wählen Sie.",
     "anweisungAr": "اقرأ الرسالة الرسمية، ثم اختر الكلمة المناسبة لكل فراغ من 1 إلى 6.",
     "text": "Sehr geehrter Herr Krause,\nseit zwei Wochen funktioniert die Heizung in meiner Wohnung nicht mehr. Ich habe Sie bereits am 3. November (1) ___ informiert, aber bis heute ist niemand gekommen. Da es draußen schon sehr kalt ist, (2) ___ meine Kinder abends mit Jacken in der Wohnung sitzen. Ich bitte Sie deshalb, die Heizung so schnell (3) ___ möglich reparieren zu lassen. Falls ein Handwerker kommen muss, (4) ___ ich mir gern einen Tag frei. Bitte teilen Sie mir mit, an (5) ___ Tag der Handwerker kommt. Ich freue mich (6) ___ Ihre baldige Antwort.\nMit freundlichen Grüßen\nMahmoud Fathy",
     "items": [
      {
       "q": "(1)",
       "o": [
        "telefoniert",
        "Telefon",
        "telefonisch",
        "telefonieren"
       ],
       "id": "s2.4.0"
      },
      {
       "q": "(2)",
       "o": [
        "muss",
        "musste",
        "müssen",
        "gemusst"
       ],
       "id": "s2.4.1"
      },
      {
       "q": "(3)",
       "o": [
        "so",
        "wenn",
        "wie",
        "als"
       ],
       "id": "s2.4.2"
      },
      {
       "q": "(4)",
       "o": [
        "nehme",
        "gebe",
        "mache",
        "habe"
       ],
       "id": "s2.4.3"
      },
      {
       "q": "(5)",
       "o": [
        "welchen",
        "welchem",
        "welcher",
        "welches"
       ],
       "id": "s2.4.4"
      },
      {
       "q": "(6)",
       "o": [
        "von",
        "an",
        "mit",
        "auf"
       ],
       "id": "s2.4.5"
      }
     ]
    },
    {
     "bereich": "Sprache",
     "titel": "C-Test: Wörter ergänzen",
     "typ": "ctest",
     "anweisung": "In diesem Text fehlen Teile von Wörtern. Schreiben Sie die fehlenden Buchstaben in die Felder.",
     "anweisungAr": "في هذا النص أجزاء ناقصة من بعض الكلمات. اكتب الحروف الناقصة في كل خانة لتكتمل الكلمة.",
     "text": "Viele Menschen in Deutschland arbeiten heute im Homeoffice. Das h[[0]] Vorteile, de[[1]] man sp[[2]] den W[[3]] zur Arb[[4]]. Andere[[5]] fehlt vie[[6]] der Kon[[7]] zu den Kollegen.",
     "items": [
      {
       "typ": "gap",
       "q": "h…",
       "id": "s2.5.0"
      },
      {
       "typ": "gap",
       "q": "de…",
       "id": "s2.5.1"
      },
      {
       "typ": "gap",
       "q": "sp…",
       "id": "s2.5.2"
      },
      {
       "typ": "gap",
       "q": "W…",
       "id": "s2.5.3"
      },
      {
       "typ": "gap",
       "q": "Arb…",
       "id": "s2.5.4"
      },
      {
       "typ": "gap",
       "q": "Andere…",
       "id": "s2.5.5"
      },
      {
       "typ": "gap",
       "q": "vie…",
       "id": "s2.5.6"
      },
      {
       "typ": "gap",
       "q": "Kon…",
       "id": "s2.5.7"
      }
     ]
    }
   ]
  },
  {
   "niveau": "B2",
   "minuten": 40,
   "teile": [
    {
     "bereich": "Lesen",
     "titel": "Lesen 1: Ein Sachtext",
     "typ": "mcq",
     "anweisung": "Lesen Sie den Text. Welche Lösung ist richtig?",
     "anweisungAr": "اقرأ النص، ثم اختر الإجابة الصحيحة.",
     "text": "Vier Tage arbeiten, fünf Tage bezahlt?\nWeniger arbeiten bei gleichem Lohn – für viele Beschäftigte klingt das wie ein Traum. In einem Pilotprojekt haben mehrere Dutzend deutsche Unternehmen ein halbes Jahr lang die Vier-Tage-Woche ausprobiert. Die Idee dahinter: Wer ausgeruhter ist, arbeitet konzentrierter und macht weniger Fehler. Tatsächlich berichteten viele Teilnehmende, dass sie sich weniger gestresst fühlten und besser schliefen. Die meisten Firmen wollten das Modell anschließend fortsetzen.\nKritiker geben allerdings zu bedenken, dass sich die Ergebnisse nicht auf alle Branchen übertragen lassen. In Krankenhäusern, Pflegeheimen oder im Einzelhandel müsse die Arbeit schließlich trotzdem erledigt werden – und dort fehle schon heute Personal. Zudem hätten sich vor allem Unternehmen für das Projekt gemeldet, die der Idee ohnehin positiv gegenüberstanden. Ob die Vier-Tage-Woche wirklich für alle funktioniert, ist daher umstritten. Sicher ist nur: Die Diskussion über moderne Arbeitszeitmodelle wird so schnell nicht enden.",
     "items": [
      {
       "q": "Die Befürworter der Vier-Tage-Woche argumentieren, dass …",
       "o": [
        "Firmen dadurch Lohnkosten sparen.",
        "man so mehr Personal einstellen kann.",
        "ausgeruhte Mitarbeiter effektiver arbeiten."
       ],
       "id": "s3.0.0"
      },
      {
       "q": "Was berichteten viele Teilnehmende?",
       "o": [
        "Sie verdienten mehr Geld.",
        "Sie mussten an den anderen Tagen länger arbeiten.",
        "Sie hatten weniger Stress."
       ],
       "id": "s3.0.1"
      },
      {
       "q": "Warum halten Kritiker das Modell nicht für alle Branchen geeignet?",
       "o": [
        "Weil die Beschäftigten lieber mehr Urlaub hätten.",
        "Weil die Firmen das Projekt abgebrochen haben.",
        "Weil in manchen Bereichen schon jetzt Arbeitskräfte fehlen."
       ],
       "id": "s3.0.2"
      },
      {
       "q": "Welche Einschränkung nennt der Text zu den Ergebnissen?",
       "o": [
        "Es haben nur Krankenhäuser teilgenommen.",
        "Das Projekt hat nur vier Wochen gedauert.",
        "Vor allem Firmen, die die Idee ohnehin gut fanden, haben teilgenommen."
       ],
       "id": "s3.0.3"
      }
     ]
    },
    {
     "bereich": "Lesen",
     "titel": "Lesen 2: Ein Artikel aus der Wirtschaftspresse",
     "typ": "mcq",
     "anweisung": "Lesen Sie den Text. Welche Lösung ist richtig?",
     "anweisungAr": "اقرأ النص، ثم اختر الإجابة الصحيحة.",
     "text": "Das Vorstellungsgespräch per Video – ein Auslaufmodell?\nWährend der Pandemie wurden Vorstellungsgespräche fast ausschließlich online geführt, und viele Personalabteilungen haben diese Praxis beibehalten. Die Vorteile liegen auf der Hand: Bewerberinnen und Bewerber sparen sich lange Anreisen, und Unternehmen können in kurzer Zeit deutlich mehr Gespräche führen. Doch inzwischen mehren sich kritische Stimmen. Personalverantwortliche berichten, dass es ihnen am Bildschirm schwerer falle, einzuschätzen, ob jemand ins Team passt. Körpersprache, ein fester Händedruck oder die Art, wie jemand mit dem Empfangspersonal umgeht – all das gehe online verloren. Viele Firmen setzen deshalb auf ein zweistufiges Verfahren: Ein erstes, kurzes Gespräch findet per Video statt; wer überzeugt, wird anschließend zu einem persönlichen Treffen eingeladen. Bewerbende sollten das Videogespräch dennoch nicht unterschätzen. Wer mit schlechter Beleuchtung, störenden Geräuschen im Hintergrund oder einer instabilen Internetverbindung antritt, hinterlässt schnell einen unprofessionellen Eindruck.",
     "items": [
      {
       "q": "Warum haben viele Firmen Online-Gespräche beibehalten?",
       "o": [
        "Weil sie so in kurzer Zeit mehr Gespräche führen können.",
        "Weil es gesetzlich vorgeschrieben ist.",
        "Weil die Bewerber das verlangen."
       ],
       "id": "s3.1.0"
      },
      {
       "q": "Was kritisieren Personalverantwortliche?",
       "o": [
        "Online lässt sich schwerer beurteilen, ob jemand ins Team passt.",
        "Die Gespräche dauern zu lange.",
        "Die Technik ist zu teuer."
       ],
       "id": "s3.1.1"
      },
      {
       "q": "Wie sieht das zweistufige Verfahren aus?",
       "o": [
        "Zuerst ein Test, dann ein Videogespräch.",
        "Zwei Videogespräche hintereinander.",
        "Zuerst ein kurzes Videogespräch, dann ein persönliches Treffen."
       ],
       "id": "s3.1.2"
      },
      {
       "q": "Was rät der Text den Bewerbenden?",
       "o": [
        "Sie sollten auf Licht, Ruhe und eine stabile Verbindung achten.",
        "Sie sollten immer persönlich erscheinen.",
        "Sie sollten Videogespräche ablehnen."
       ],
       "id": "s3.1.3"
      }
     ]
    },
    {
     "bereich": "Hören",
     "titel": "Hören 1: Ein Radiobeitrag",
     "typ": "mcq",
     "rate": 1,
     "audio": "einst-b2-1",
     "anweisung": "Sie hören einen Radiobeitrag. Lesen Sie zuerst die Aufgaben. Sie können den Beitrag zweimal hören.",
     "anweisungAr": "ستستمع إلى تقرير إذاعي. اقرأ الأسئلة أولًا، ثم اضغط على زر التشغيل. يمكنك الاستماع مرتين.",
     "lines": [
      {
       "s": "m",
       "t": "Viele Menschen greifen abends im Bett noch einmal zum Smartphone: nur kurz die Nachrichten lesen oder ein Video ansehen. Schlafforscher sehen diese Gewohnheit kritisch. Das Problem ist dabei nicht so sehr das Licht des Bildschirms, wie man lange angenommen hat, sondern vor allem der Inhalt. Wer spannende Serien schaut oder sich über Kommentare in sozialen Netzwerken ärgert, ist innerlich aufgewühlt und kommt schlechter zur Ruhe. Experten empfehlen deshalb, etwa eine Stunde vor dem Schlafengehen auf das Handy zu verzichten. Wer das nicht schafft, sollte zumindest aufregende Inhalte meiden und lieber ruhige Musik hören oder ein Buch lesen. Außerdem raten die Fachleute, das Smartphone nicht neben das Bett zu legen. Wer nachts aufwacht und sofort aufs Display schaut, findet nämlich oft nur schwer wieder in den Schlaf."
      }
     ],
     "items": [
      {
       "q": "Was ist laut Schlafforschern das Hauptproblem?",
       "o": [
        "Das helle Licht des Bildschirms.",
        "Die Inhalte, die man abends ansieht.",
        "Die Strahlung des Handys."
       ],
       "id": "s3.2.0"
      },
      {
       "q": "Was empfehlen die Experten?",
       "o": [
        "Das Handy nur noch tagsüber aufzuladen.",
        "Abends nur noch kurze Videos anzusehen.",
        "Etwa eine Stunde vor dem Schlafen kein Handy mehr zu benutzen."
       ],
       "id": "s3.2.1"
      },
      {
       "q": "Wer nicht auf das Handy verzichten kann, sollte …",
       "o": [
        "ruhige Inhalte wählen.",
        "die Helligkeit erhöhen.",
        "früher aufstehen."
       ],
       "id": "s3.2.2"
      },
      {
       "q": "Warum sollte das Smartphone nicht neben dem Bett liegen?",
       "o": [
        "Weil es beim Aufladen zu heiß wird.",
        "Weil es nachts zu laut klingelt.",
        "Weil man nach einem Blick aufs Display nachts schwer wieder einschläft."
       ],
       "id": "s3.2.3"
      }
     ]
    },
    {
     "bereich": "Hören",
     "titel": "Hören 2: Ein Interview zum Wohnungsmarkt",
     "typ": "mcq",
     "rate": 1,
     "audio": "einst-b2-2",
     "anweisung": "Sie hören ein Interview. Lesen Sie zuerst die Aufgaben. Sie können das Interview zweimal hören.",
     "anweisungAr": "ستستمع إلى مقابلة عن سوق السكن. اقرأ الأسئلة أولًا، ثم اضغط على زر التشغيل. يمكنك الاستماع مرتين.",
     "lines": [
      {
       "s": "w",
       "n": "Moderatorin",
       "t": "Herr Lorenz, die Mieten in deutschen Großstädten steigen seit Jahren. Woran liegt das eigentlich?"
      },
      {
       "s": "m",
       "n": "Herr Lorenz",
       "t": "Vor allem daran, dass zu wenig gebaut wird. Immer mehr Menschen ziehen in die Städte, aber der Wohnungsbau hält damit nicht Schritt. Hinzu kommt, dass Baumaterial und Grundstücke in den letzten Jahren erheblich teurer geworden sind."
      },
      {
       "s": "w",
       "n": "Moderatorin",
       "t": "Die Politik hat eine Mietpreisbremse eingeführt. Hat die etwas gebracht?"
      },
      {
       "s": "m",
       "n": "Herr Lorenz",
       "t": "Nur bedingt. In manchen Städten steigen die Mieten seitdem etwas langsamer, aber das Grundproblem löst sie nicht. Solange die Nachfrage größer ist als das Angebot, bleibt der Druck auf die Preise hoch."
      },
      {
       "s": "w",
       "n": "Moderatorin",
       "t": "Was wäre aus Ihrer Sicht die Lösung?"
      },
      {
       "s": "m",
       "n": "Herr Lorenz",
       "t": "Wir müssen schneller und günstiger bauen. Viele Genehmigungsverfahren dauern viel zu lange. Außerdem sollten wir vorhandene Gebäude besser nutzen, zum Beispiel leer stehende Büros in Wohnungen umwandeln. Das geht oft schneller als ein Neubau."
      }
     ],
     "items": [
      {
       "q": "Was ist laut Herrn Lorenz der Hauptgrund für die steigenden Mieten?",
       "o": [
        "Viele Menschen ziehen aufs Land.",
        "Die Mietpreisbremse.",
        "Es werden zu wenige Wohnungen gebaut."
       ],
       "id": "s3.3.0"
      },
      {
       "q": "Wie bewertet er die Mietpreisbremse?",
       "o": [
        "Sie hilft nur begrenzt.",
        "Sie hat die Mieten erhöht.",
        "Sie hat das Problem gelöst."
       ],
       "id": "s3.3.1"
      },
      {
       "q": "Was kritisiert er?",
       "o": [
        "Büros sind zu billig.",
        "Es gibt zu viele Neubauten.",
        "Genehmigungsverfahren dauern zu lange."
       ],
       "id": "s3.3.2"
      },
      {
       "q": "Was schlägt er vor?",
       "o": [
        "Mehr Büros zu bauen.",
        "Die Mieten gesetzlich zu senken.",
        "Leer stehende Büros in Wohnungen umzuwandeln."
       ],
       "id": "s3.3.3"
      }
     ]
    },
    {
     "bereich": "Sprache",
     "titel": "Sprachbausteine: Ein Zeitungstext",
     "typ": "mcq",
     "anweisung": "Lesen Sie den Text. Was passt in die Lücken 1–6? Wählen Sie.",
     "anweisungAr": "اقرأ النص، ثم اختر الكلمة المناسبة لكل فراغ من 1 إلى 6.",
     "text": "Homeoffice: Fluch oder Segen?\nSeit der Pandemie arbeiten Millionen Beschäftigte zumindest teilweise von zu Hause aus. (1) ___ viele die gewonnene Zeit schätzen, klagen andere über Einsamkeit. Studien zeigen, dass die Produktivität im Homeoffice keineswegs sinkt, (2) ___ in vielen Fällen sogar steigt. Voraussetzung ist (3) ___, dass klare Regeln vereinbart werden. Wer ständig erreichbar sein muss, läuft Gefahr, (4) ___ Feierabend nicht mehr abschalten zu können. Experten raten daher, feste Arbeitszeiten einzuhalten und (5) ___ Arbeitsplatz einzurichten, der nur für berufliche Zwecke genutzt wird. Ob sich das Modell langfristig (6) ___, hängt nicht zuletzt von der Unternehmenskultur ab.",
     "items": [
      {
       "q": "(1)",
       "o": [
        "Weil",
        "Nachdem",
        "Obwohl",
        "Während"
       ],
       "id": "s3.4.0"
      },
      {
       "q": "(2)",
       "o": [
        "denn",
        "aber",
        "sondern",
        "doch"
       ],
       "id": "s3.4.1"
      },
      {
       "q": "(3)",
       "o": [
        "trotzdem",
        "deshalb",
        "allerdings",
        "sonst"
       ],
       "id": "s3.4.2"
      },
      {
       "q": "(4)",
       "o": [
        "nach",
        "seit",
        "bei",
        "vor"
       ],
       "id": "s3.4.3"
      },
      {
       "q": "(5)",
       "o": [
        "einem",
        "ein",
        "einer",
        "einen"
       ],
       "id": "s3.4.4"
      },
      {
       "q": "(6)",
       "o": [
        "durchgesetzt",
        "durchzusetzen",
        "durchsetzt",
        "durchsetzen"
       ],
       "id": "s3.4.5"
      }
     ]
    },
    {
     "bereich": "Sprache",
     "titel": "C-Test: Wörter ergänzen",
     "typ": "ctest",
     "anweisung": "In diesem Text fehlen Teile von Wörtern. Schreiben Sie die fehlenden Buchstaben in die Felder.",
     "anweisungAr": "في هذا النص أجزاء ناقصة من بعض الكلمات. اكتب الحروف الناقصة في كل خانة لتكتمل الكلمة.",
     "text": "Immer mehr Unternehmen setzen bei der Personalsuche auf künstliche Intelligenz. Programme sort[[0]] Bewerbungen vor u[[1]] wählen geei[[2]] Kandidaten a[[3]]. Kritiker befür[[4]] jedoch, da[[5]] solche Sys[[6]] bestimmte Gru[[7]] benachteiligen.",
     "items": [
      {
       "typ": "gap",
       "q": "sort…",
       "id": "s3.5.0"
      },
      {
       "typ": "gap",
       "q": "u…",
       "id": "s3.5.1"
      },
      {
       "typ": "gap",
       "q": "geei…",
       "id": "s3.5.2"
      },
      {
       "typ": "gap",
       "q": "a…",
       "id": "s3.5.3"
      },
      {
       "typ": "gap",
       "q": "befür…",
       "id": "s3.5.4"
      },
      {
       "typ": "gap",
       "q": "da…",
       "id": "s3.5.5"
      },
      {
       "typ": "gap",
       "q": "Sys…",
       "id": "s3.5.6"
      },
      {
       "typ": "gap",
       "q": "Gru…",
       "id": "s3.5.7"
      }
     ]
    }
   ]
  },
  {
   "niveau": "C1",
   "minuten": 45,
   "teile": [
    {
     "bereich": "Lesen",
     "titel": "Lesen 1: Ein Essay",
     "typ": "mcq",
     "anweisung": "Lesen Sie den Text. Welche Lösung ist richtig?",
     "anweisungAr": "اقرأ النص، ثم اختر الإجابة الصحيحة.",
     "text": "Lob der Langeweile\nLangeweile hat einen schlechten Ruf. Wer sich langweilt, gilt schnell als antriebslos oder einfallslos, und kaum jemand gibt gern zu, dass er gerade nichts mit sich anzufangen weiß. Kein Wunder also, dass wir jede freie Minute füllen: Im Wartezimmer, an der Bushaltestelle oder in der Schlange im Supermarkt greifen wir reflexartig zum Smartphone.\nPsychologen sehen diese Entwicklung mit gemischten Gefühlen. Zwar sei Langeweile ein unangenehmer Zustand, doch gerade darin liege ihr Wert: Sie signalisiere, dass die aktuelle Tätigkeit uns nicht ausfülle, und dränge uns dazu, nach sinnvolleren Beschäftigungen zu suchen. Mehrere Studien deuten zudem darauf hin, dass Menschen nach einer langweiligen Aufgabe kreativer sind – vermutlich, weil der Geist beim Abschweifen neue Verbindungen knüpft.\nWer der Langeweile konsequent aus dem Weg geht, beraubt sich demnach einer wichtigen Quelle von Ideen. Allerdings warnen die Forscher davor, Langeweile zu romantisieren. Chronische Langeweile, etwa in einem monotonen Job, kann durchaus krank machen. Entscheidend sei daher nicht, Langeweile um jeden Preis zu suchen, sondern ihr gelegentlich Raum zu lassen – etwa indem man das Handy beim Warten einfach einmal in der Tasche lässt.",
     "items": [
      {
       "q": "Warum füllen viele Menschen laut Text jede freie Minute?",
       "o": [
        "Weil sie beruflich ständig erreichbar sein müssen.",
        "Weil Smartphones immer billiger werden.",
        "Weil Langeweile gesellschaftlich negativ bewertet wird."
       ],
       "id": "s4.0.0"
      },
      {
       "q": "Worin sehen Psychologen den Nutzen der Langeweile?",
       "o": [
        "Sie verbessert das Gedächtnis.",
        "Sie zeigt an, dass man etwas Sinnvolleres tun könnte.",
        "Sie hilft dem Körper, sich zu erholen."
       ],
       "id": "s4.0.1"
      },
      {
       "q": "Was legen mehrere Studien nahe?",
       "o": [
        "Langeweile kann die Kreativität fördern.",
        "Langweilige Aufgaben machen Menschen aggressiv.",
        "Kreative Menschen langweilen sich nie."
       ],
       "id": "s4.0.2"
      },
      {
       "q": "Welche Haltung vertreten die Forscher am Ende des Textes?",
       "o": [
        "Man sollte Langeweile möglichst ganz vermeiden.",
        "Chronische Langeweile ist harmlos.",
        "Man sollte Langeweile zulassen, ohne sie zu verklären."
       ],
       "id": "s4.0.3"
      }
     ]
    },
    {
     "bereich": "Lesen",
     "titel": "Lesen 2: Ein Kommentar",
     "typ": "mcq",
     "anweisung": "Lesen Sie den Text. Welche Lösung ist richtig?",
     "anweisungAr": "اقرأ النص، ثم اختر الإجابة الصحيحة.",
     "text": "Brauchen wir noch Fremdsprachen?\nÜbersetzungsprogramme liefern heute in Sekunden Ergebnisse, die vor wenigen Jahren noch undenkbar gewesen wären. Manche Bildungspolitiker stellen deshalb bereits die Frage, ob der aufwendige Fremdsprachenunterricht an Schulen noch zeitgemäß sei. Sprachwissenschaftlerinnen halten diese Schlussfolgerung jedoch für voreilig. Zum einen bleibe die maschinelle Übersetzung gerade dort fehleranfällig, wo es auf Feinheiten ankomme – bei Ironie, Höflichkeitsformen oder Fachbegriffen. Wer die Zielsprache nicht beherrsche, könne solche Fehler weder erkennen noch korrigieren. Zum anderen greife die Debatte zu kurz, wenn sie Sprache auf ein bloßes Werkzeug zur Übermittlung von Informationen reduziere. Wer eine Sprache lernt, setzt sich zwangsläufig mit einer anderen Denkweise auseinander und entwickelt ein Gespür für kulturelle Unterschiede – eine Fähigkeit, die sich nicht an eine Software delegieren lässt. Statt den Fremdsprachenunterricht zu kürzen, plädieren die Fachleute dafür, ihn zu modernisieren: Lernende sollten lernen, digitale Werkzeuge kritisch zu nutzen, anstatt sich blind auf sie zu verlassen.",
     "items": [
      {
       "q": "Welche Frage stellen manche Bildungspolitiker?",
       "o": [
        "Ob Fremdsprachenunterricht angesichts der neuen Software noch nötig ist.",
        "Wie man Übersetzungsprogramme verbessern kann.",
        "Ob Schüler mehr Sprachen lernen sollten."
       ],
       "id": "s4.1.0"
      },
      {
       "q": "Wo sind Übersetzungsprogramme laut Text besonders fehleranfällig?",
       "o": [
        "Bei sprachlichen Feinheiten wie Ironie oder Höflichkeit.",
        "Bei Zahlen und Daten.",
        "Bei kurzen Alltagssätzen."
       ],
       "id": "s4.1.1"
      },
      {
       "q": "Warum greift die Debatte laut den Fachleuten zu kurz?",
       "o": [
        "Weil Sprachenlernen auch das Verständnis für andere Kulturen fördert.",
        "Weil Software zu teuer ist.",
        "Weil viele Schüler keinen Computer haben."
       ],
       "id": "s4.1.2"
      },
      {
       "q": "Was fordern die Fachleute?",
       "o": [
        "Den Fremdsprachenunterricht abzuschaffen.",
        "Übersetzungsprogramme im Unterricht zu verbieten.",
        "Den Unterricht zu modernisieren und den kritischen Umgang mit Software zu lehren."
       ],
       "id": "s4.1.3"
      }
     ]
    },
    {
     "bereich": "Hören",
     "titel": "Hören 1: Ein Experteninterview",
     "typ": "mcq",
     "rate": 1,
     "audio": "einst-c1-1",
     "anweisung": "Sie hören ein Interview mit einer Expertin. Lesen Sie zuerst die Aufgaben. Sie können das Interview zweimal hören.",
     "anweisungAr": "ستستمع إلى مقابلة مع خبيرة. اقرأ الأسئلة أولًا، ثم اضغط على زر التشغيل. يمكنك الاستماع مرتين.",
     "lines": [
      {
       "s": "m",
       "n": "Moderator",
       "t": "Frau Doktor Brandt, die Sommer in deutschen Städten werden immer heißer. Was kann eine Stadt dagegen tun?"
      },
      {
       "s": "w",
       "n": "Dr. Brandt",
       "t": "Das wirksamste Mittel sind ganz eindeutig Bäume. Ein großer Stadtbaum spendet nicht nur Schatten, er kühlt seine Umgebung auch durch Verdunstung. An heißen Tagen kann es unter einer Baumkrone mehrere Grad kühler sein als auf einem offenen Platz."
      },
      {
       "s": "m",
       "n": "Moderator",
       "t": "Warum pflanzen die Städte dann nicht einfach mehr Bäume?"
      },
      {
       "s": "w",
       "n": "Dr. Brandt",
       "t": "Ganz so einfach ist es leider nicht. Unter vielen Straßen verlaufen Leitungen und Kabel, sodass die Wurzeln kaum Platz finden. Hinzu kommt, dass junge Bäume in den ersten Jahren intensiv gegossen werden müssen, und dafür fehlt den Grünflächenämtern oft das Personal. Viele Neupflanzungen gehen deshalb ein, bevor sie überhaupt Schatten spenden."
      },
      {
       "s": "m",
       "n": "Moderator",
       "t": "Was schlagen Sie vor?"
      },
      {
       "s": "w",
       "n": "Dr. Brandt",
       "t": "Zum einen sollte man bei jeder Straßensanierung von Anfang an Platz für Bäume einplanen, statt sie nachträglich irgendwo unterzubringen. Zum anderen setzen manche Städte inzwischen auf Baumpatenschaften: Anwohner verpflichten sich, einen Baum in ihrer Straße im Sommer regelmäßig zu gießen. Das ersetzt zwar keine professionelle Pflege, hilft aber enorm und stärkt nebenbei die Nachbarschaft."
      }
     ],
     "items": [
      {
       "q": "Wie kühlen Bäume laut Dr. Brandt ihre Umgebung?",
       "o": [
        "Durch Schatten und Verdunstung.",
        "Indem sie Regenwasser speichern.",
        "Nur durch ihren Schatten."
       ],
       "id": "s4.2.0"
      },
      {
       "q": "Warum ist es schwierig, mehr Bäume zu pflanzen?",
       "o": [
        "Die Anwohner sind gegen neue Bäume.",
        "Junge Bäume sind in der Anschaffung zu teuer.",
        "Unter den Straßen fehlt oft Platz für die Wurzeln."
       ],
       "id": "s4.2.1"
      },
      {
       "q": "Warum gehen viele junge Bäume ein?",
       "o": [
        "Sie bekommen zu wenig Licht.",
        "Sie werden nicht ausreichend gegossen.",
        "Sie werden zu früh gefällt."
       ],
       "id": "s4.2.2"
      },
      {
       "q": "Wie bewertet Dr. Brandt Baumpatenschaften?",
       "o": [
        "Sie sind überflüssig.",
        "Sie sind hilfreich, können Fachleute aber nicht ersetzen.",
        "Sie ersetzen die Arbeit der Grünflächenämter vollständig."
       ],
       "id": "s4.2.3"
      }
     ]
    },
    {
     "bereich": "Hören",
     "titel": "Hören 2: Ein Vortrag",
     "typ": "mcq",
     "rate": 1,
     "audio": "einst-c1-2",
     "anweisung": "Sie hören einen Ausschnitt aus einem Vortrag. Lesen Sie zuerst die Aufgaben. Sie können den Vortrag zweimal hören.",
     "anweisungAr": "ستستمع إلى جزء من محاضرة. اقرأ الأسئلة أولًا، ثم اضغط على زر التشغيل. يمكنك الاستماع مرتين.",
     "lines": [
      {
       "s": "m",
       "n": "Dozent",
       "t": "Meine Damen und Herren, wer kennt das nicht: Man lernt am Abend vor einer Prüfung stundenlang, und eine Woche später ist fast alles wieder vergessen. Dieses Phänomen hat bereits der Psychologe Hermann Ebbinghaus Ende des neunzehnten Jahrhunderts beschrieben. Er stellte fest, dass wir neu Gelerntes besonders in den ersten Stunden rasch vergessen. Die gute Nachricht lautet allerdings: Dem lässt sich gezielt entgegenwirken. Am wirksamsten ist es, den Stoff in zunehmenden Abständen zu wiederholen – also etwa nach einem Tag, nach drei Tagen und dann nach einer Woche. Fachleute sprechen von verteiltem Lernen. Mindestens ebenso wichtig ist es, sich aktiv abzufragen, statt die Notizen nur immer wieder durchzulesen. Wer versucht, sich an etwas zu erinnern, festigt die Verbindungen im Gehirn weitaus stärker als jemand, der einen Text lediglich wiedererkennt. Und unterschätzen Sie nicht den Schlaf: Im Schlaf werden die Inhalte des Tages sortiert und im Langzeitgedächtnis verankert. Wer die Nacht vor der Prüfung durchlernt, schadet sich also eher, als dass er sich nützt."
      }
     ],
     "items": [
      {
       "q": "Was hat Ebbinghaus festgestellt?",
       "o": [
        "Neu Gelerntes wird vor allem in den ersten Stunden schnell vergessen.",
        "Lernen am Abend ist am wirksamsten.",
        "Man vergisst nur, was man nicht versteht."
       ],
       "id": "s4.3.0"
      },
      {
       "q": "Was versteht man unter „verteiltem Lernen“?",
       "o": [
        "Lernen in Gruppen.",
        "Mehrere Fächer gleichzeitig lernen.",
        "Wiederholen in immer größeren Abständen."
       ],
       "id": "s4.3.1"
      },
      {
       "q": "Warum ist aktives Abfragen besser als bloßes Durchlesen?",
       "o": [
        "Es geht schneller.",
        "Das Erinnern stärkt die Verbindungen im Gehirn.",
        "Man braucht dafür keine Notizen."
       ],
       "id": "s4.3.2"
      },
      {
       "q": "Was sagt der Redner über das Lernen in der Nacht vor der Prüfung?",
       "o": [
        "Es schadet eher, als dass es nützt.",
        "Es hat keine Wirkung auf das Ergebnis.",
        "Es ist die beste Methode."
       ],
       "id": "s4.3.3"
      }
     ]
    },
    {
     "bereich": "Sprache",
     "titel": "Sprachbausteine: Ein Fachtext",
     "typ": "mcq",
     "anweisung": "Lesen Sie den Text. Was passt in die Lücken 1–6? Wählen Sie.",
     "anweisungAr": "اقرأ النص، ثم اختر الكلمة المناسبة لكل فراغ من 1 إلى 6.",
     "text": "Mehrsprachigkeit als Chance\nLange Zeit galt die Annahme, Kinder würden durch das gleichzeitige Erlernen zweier Sprachen überfordert. (1) ___ neuere Forschung zeichnet ein anderes Bild. Mehrsprachig aufwachsende Kinder schneiden in Tests zur Aufmerksamkeitssteuerung (2) ___ besser ab als einsprachige. Dies wird darauf (3) ___, dass sie ständig zwischen zwei Sprachsystemen wechseln müssen. Entscheidend ist (4) ___ nicht nur, wie früh, sondern vor allem, wie intensiv ein Kind mit beiden Sprachen in Berührung kommt. Eltern sollten (5) ___ ihre Herkunftssprache nicht aus falscher Rücksichtnahme aufgeben. Vielmehr gilt es, beide Sprachen gleichermaßen wertzuschätzen, (6) ___ das Kind keine von ihnen als minderwertig empfindet.",
     "items": [
      {
       "q": "(1)",
       "o": [
        "Doch",
        "Zwar",
        "Obwohl",
        "Dennoch"
       ],
       "id": "s4.4.0"
      },
      {
       "q": "(2)",
       "o": [
        "tendenzielle",
        "Tendenz",
        "tendieren",
        "tendenziell"
       ],
       "id": "s4.4.1"
      },
      {
       "q": "(3)",
       "o": [
        "zurückgegangen",
        "bezogen",
        "zurückgeführt",
        "hingewiesen"
       ],
       "id": "s4.4.2"
      },
      {
       "q": "(4)",
       "o": [
        "dazu",
        "dabei",
        "davon",
        "damit"
       ],
       "id": "s4.4.3"
      },
      {
       "q": "(5)",
       "o": [
        "sofern",
        "falls",
        "folglich",
        "obwohl"
       ],
       "id": "s4.4.4"
      },
      {
       "q": "(6)",
       "o": [
        "damit",
        "um",
        "ohne",
        "statt"
       ],
       "id": "s4.4.5"
      }
     ]
    },
    {
     "bereich": "Sprache",
     "titel": "C-Test: Wörter ergänzen",
     "typ": "ctest",
     "anweisung": "In diesem Text fehlen Teile von Wörtern. Schreiben Sie die fehlenden Buchstaben in die Felder.",
     "anweisungAr": "في هذا النص أجزاء ناقصة من بعض الكلمات. اكتب الحروف الناقصة في كل خانة لتكتمل الكلمة.",
     "text": "Die Digitalisierung verändert nicht nur die Arbeitswelt, sondern auch unser Denken. Wer stä[[0]] durch Nachrichten unterbrochen wi[[1]], verliert o[[2]] die Fähi[[3]], sich la[[4]] zu konzen[[5]]. Fors[[6]] sprechen in die[[7]] Zusammenhang von „fragmentierter Aufmerksamkeit“.",
     "items": [
      {
       "typ": "gap",
       "q": "stä…",
       "id": "s4.5.0"
      },
      {
       "typ": "gap",
       "q": "wi…",
       "id": "s4.5.1"
      },
      {
       "typ": "gap",
       "q": "o…",
       "id": "s4.5.2"
      },
      {
       "typ": "gap",
       "q": "Fähi…",
       "id": "s4.5.3"
      },
      {
       "typ": "gap",
       "q": "la…",
       "id": "s4.5.4"
      },
      {
       "typ": "gap",
       "q": "konzen…",
       "id": "s4.5.5"
      },
      {
       "typ": "gap",
       "q": "Fors…",
       "id": "s4.5.6"
      },
      {
       "typ": "gap",
       "q": "die…",
       "id": "s4.5.7"
      }
     ]
    }
   ]
  }
 ],
 "sprechen": {
  "sekunden": 180,
  "fragen": [
   {
    "ab": 0,
    "t": "Stellen Sie sich bitte vor: Wie heißen Sie? Woher kommen Sie? Wo wohnen Sie? Was machen Sie beruflich? Was machen Sie gern in Ihrer Freizeit?",
    "ar": "عرّف بنفسك: ما اسمك؟ من أين أنت؟ أين تسكن؟ ما عملك؟ ماذا تحب أن تفعل في وقت فراغك؟"
   },
   {
    "ab": 2,
    "t": "Warum lernen Sie Deutsch? Was möchten Sie später mit der Sprache machen? Erzählen Sie.",
    "ar": "لماذا تتعلّم الألمانية؟ وماذا تريد أن تفعل بها في المستقبل؟ تحدّث عن ذلك."
   },
   {
    "ab": 3,
    "t": "Viele junge Menschen aus Ägypten möchten in Deutschland studieren oder arbeiten. Welche Vorteile und welche Nachteile hat das? Sagen Sie Ihre Meinung und begründen Sie sie.",
    "ar": "يرغب كثير من الشباب المصريين في الدراسة أو العمل في ألمانيا. ما مزايا ذلك وما عيوبه؟ عبّر عن رأيك مع التعليل."
   }
  ]
 },
 "schreiben": [
  {
   "ab": 0,
   "ziel": "A1–A2",
   "min": 25,
   "titel": "Schreiben 1: Mein Tag gestern",
   "aufgabe": "Was haben Sie gestern gemacht? Schreiben Sie 4–6 Sätze (ca. 40 Wörter).",
   "aufgabeAr": "ماذا فعلت أمس؟ اكتب 4–6 جمل (نحو 40 كلمة)."
  },
  {
   "ab": 1,
   "ziel": "A2–B1",
   "min": 60,
   "titel": "Schreiben 2: Eine E-Mail an eine Freundin oder einen Freund",
   "aufgabe": "Sie sind vor Kurzem in eine neue Wohnung gezogen. Schreiben Sie eine E-Mail an eine Freundin oder einen Freund (ca. 80 Wörter):\n• Wie ist die neue Wohnung?\n• Was gefällt Ihnen, was gefällt Ihnen nicht?\n• Laden Sie Ihre Freundin oder Ihren Freund zu einer kleinen Feier ein (Tag und Uhrzeit).",
   "aufgabeAr": "انتقلتَ مؤخرًا إلى شقة جديدة. اكتب رسالة إلكترونية إلى صديق أو صديقة (نحو 80 كلمة): صِف الشقة، واذكر ما يعجبك وما لا يعجبك، وادعُ صديقك إلى حفلة صغيرة مع ذكر اليوم والساعة."
  },
  {
   "ab": 3,
   "ziel": "B1–C1",
   "min": 110,
   "titel": "Schreiben 3: Ihre Meinung in einem Forum",
   "aufgabe": "Immer mehr Firmen erlauben ihren Mitarbeitern, im Homeoffice zu arbeiten. Was meinen Sie dazu? Schreiben Sie einen Beitrag für ein Online-Forum (ca. 150 Wörter):\n• Nennen Sie Vorteile und Nachteile.\n• Sagen Sie Ihre Meinung und begründen Sie sie.\n• Geben Sie ein Beispiel.",
   "aufgabeAr": "تسمح شركات كثيرة لموظفيها بالعمل من المنزل. ما رأيك في ذلك؟ اكتب مشاركة في منتدى إلكتروني (نحو 150 كلمة): اذكر المزايا والعيوب، وعبّر عن رأيك مع التعليل، وقدّم مثالًا."
  }
 ],
 "id": "einstufung",
 "v": "114vbq5"
};
