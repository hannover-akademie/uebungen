// Netzwerk neu A1 – Kapitel 9: Meine Wohnung (automatisch erzeugt aus quelle/data – nicht von Hand ändern)
window.UEBUNG = {
 "kurs": "Netzwerk neu A1",
 "kapitel": 9,
 "titel": "Meine Wohnung",
 "titelAr": "الغرف والأثاث والألوان والسكن – in + Akkusativ (Wohin?) و Wechselpräpositionen + Dativ (Wo?)",
 "teile": [
  {
   "titel": "Zimmer",
   "anweisung": "Wo macht man das? Wählen Sie.",
   "anweisungAr": "في أيّ غرفة نفعل ذلك؟",
   "typ": "select",
   "o": [
    "in der Küche",
    "im Bad",
    "im Schlafzimmer",
    "im Wohnzimmer",
    "im Kinderzimmer"
   ],
   "items": [
    {
     "q": "Man kocht ___.",
     "id": "u0.0"
    },
    {
     "q": "Man duscht ___.",
     "id": "u0.1"
    },
    {
     "q": "Man schläft ___.",
     "id": "u0.2"
    },
    {
     "q": "Man sieht ___ fern und sitzt auf dem Sofa.",
     "id": "u0.3"
    },
    {
     "q": "Die Kinder spielen ___.",
     "id": "u0.4"
    }
   ]
  },
  {
   "titel": "Möbel und Geräte",
   "anweisung": "Was passt nicht? Wählen Sie.",
   "anweisungAr": "أيّ شيء ليس مكانه في هذه الغرفة؟",
   "typ": "mcq",
   "items": [
    {
     "q": "In der Küche:",
     "o": [
      "das Bett",
      "der Herd",
      "der Kühlschrank"
     ],
     "id": "u1.0"
    },
    {
     "q": "Im Wohnzimmer:",
     "o": [
      "der Sessel",
      "das Sofa",
      "die Waschmaschine"
     ],
     "id": "u1.1"
    },
    {
     "q": "Im Schlafzimmer:",
     "o": [
      "das Bett",
      "der Schrank",
      "der Herd"
     ],
     "id": "u1.2"
    },
    {
     "q": "Im Arbeitszimmer:",
     "o": [
      "der Schreibtisch",
      "die Dusche",
      "das Regal"
     ],
     "id": "u1.3"
    }
   ]
  },
  {
   "titel": "Farben",
   "anweisung": "Welche Farbe hat das?",
   "anweisungAr": "ما لونه؟",
   "typ": "select",
   "o": [
    "grün",
    "gelb",
    "weiß",
    "blau",
    "rot",
    "schwarz"
   ],
   "items": [
    {
     "q": "Die Banane ist ___.",
     "id": "u2.0"
    },
    {
     "q": "Der Schnee ist ___.",
     "id": "u2.1"
    },
    {
     "q": "Das Gras ist ___.",
     "id": "u2.2"
    },
    {
     "q": "Die Tomate ist ___.",
     "id": "u2.3"
    },
    {
     "q": "Der Himmel ist ___.",
     "id": "u2.4"
    },
    {
     "q": "Kaffee ohne Milch ist ___.",
     "id": "u2.5"
    }
   ]
  },
  {
   "titel": "Die Wohnung beschreiben",
   "anweisung": "Was ist das Gegenteil? Ordnen Sie zu.",
   "anweisungAr": "صِل كل صفة بضدّها.",
   "typ": "match",
   "items": [
    {
     "q": "",
     "id": "u3.0",
     "links": [
      "hell",
      "groß",
      "teuer",
      "alt",
      "zentral"
     ],
     "rechts": [
      "dunkel",
      "billig",
      "weit vom Zentrum",
      "neu",
      "klein"
     ]
    }
   ]
  },
  {
   "titel": "Wohin? in + Akkusativ",
   "anweisung": "Wohin stellen wir das? Ergänzen Sie.",
   "anweisungAr": "Wohin? (إلى أين؟) ← in + Akkusativ: in den, ins (in das), in die.",
   "typ": "select",
   "o": [
    "in den",
    "ins",
    "in die"
   ],
   "items": [
    {
     "q": "Ich stelle den Tisch ___ Garten.",
     "id": "u4.0"
    },
    {
     "q": "Wir stellen das Sofa ___ Wohnzimmer.",
     "id": "u4.1"
    },
    {
     "q": "Bring die Lampe bitte ___ Küche.",
     "id": "u4.2"
    },
    {
     "q": "Er stellt die Waschmaschine ___ Bad.",
     "id": "u4.3"
    },
    {
     "q": "Wir ziehen ___ Stadt.",
     "id": "u4.4"
    },
    {
     "q": "Stell den Stuhl bitte ___ Flur.",
     "id": "u4.5"
    }
   ]
  },
  {
   "titel": "Wo? Präposition + Dativ",
   "anweisung": "Wo steht oder liegt das? Ergänzen Sie.",
   "anweisungAr": "Wo? (أين؟) ← Dativ: auf dem, unter dem, neben der…",
   "typ": "select",
   "items": [
    {
     "q": "Die Lampe steht ___ Schreibtisch. (auf)",
     "o": [
      "auf der",
      "auf den",
      "auf dem"
     ],
     "id": "u5.0"
    },
    {
     "q": "Die Katze schläft ___ Bett. (unter)",
     "o": [
      "unter dem",
      "unter das",
      "unter den"
     ],
     "id": "u5.1"
    },
    {
     "q": "Das Regal steht ___ Tür. (neben)",
     "o": [
      "neben der",
      "neben dem",
      "neben die"
     ],
     "id": "u5.2"
    },
    {
     "q": "Das Bild hängt ___ Sofa. (über)",
     "o": [
      "über dem",
      "über das",
      "über den"
     ],
     "id": "u5.3"
    },
    {
     "q": "Der Teppich liegt ___ Tisch und dem Sofa. (zwischen)",
     "o": [
      "zwischen dem",
      "zwischen den",
      "zwischen das"
     ],
     "id": "u5.4"
    },
    {
     "q": "Der Garten ist ___ Haus. (hinter)",
     "o": [
      "hinter dem",
      "hinter das",
      "hinter den"
     ],
     "id": "u5.5"
    }
   ]
  },
  {
   "titel": "Wo oder wohin?",
   "anweisung": "Wählen Sie die richtige Form.",
   "anweisungAr": "الحركة (Wohin) ← Akkusativ، والمكان الثابت (Wo) ← Dativ.",
   "typ": "select",
   "items": [
    {
     "q": "Ich stelle den Schrank ___ Schlafzimmer.",
     "o": [
      "im",
      "ins"
     ],
     "id": "u6.0"
    },
    {
     "q": "Der Schrank steht ___ Schlafzimmer.",
     "o": [
      "ins",
      "im"
     ],
     "id": "u6.1"
    },
    {
     "q": "Wir gehen ___ Küche.",
     "o": [
      "in die",
      "in der"
     ],
     "id": "u6.2"
    },
    {
     "q": "Mama ist ___ Küche.",
     "o": [
      "in der",
      "in die"
     ],
     "id": "u6.3"
    }
   ]
  },
  {
   "titel": "Wohnungsanzeige",
   "anweisung": "Lesen Sie die Anzeige. Richtig oder falsch?",
   "anweisungAr": "اقرأ إعلان الشقة. هل العبارة صحيحة أم خاطئة؟",
   "typ": "tf",
   "text": "Schöne 3-Zimmer-Wohnung in Hannover-Linden\n75 m², 2. Stock, mit Balkon. Wohnzimmer, Schlafzimmer, Kinderzimmer, Küche und Bad. Die Wohnung ist hell und ruhig. Die Lage ist zentral: Der Bahnhof ist nur fünf Minuten zu Fuß. Keine Haustiere. Miete: 850 Euro plus Nebenkosten. Besichtigung am Samstag von 10 bis 12 Uhr. Tel.: 0511 23 45 67",
   "items": [
    {
     "q": "Die Wohnung hat drei Zimmer.",
     "id": "u7.0"
    },
    {
     "q": "Die Wohnung ist im Erdgeschoss.",
     "id": "u7.1"
    },
    {
     "q": "Die Wohnung hat einen Balkon.",
     "id": "u7.2"
    },
    {
     "q": "Der Bahnhof ist weit weg.",
     "id": "u7.3"
    },
    {
     "q": "Man darf eine Katze haben.",
     "id": "u7.4"
    },
    {
     "q": "Man kann die Wohnung am Samstag besichtigen.",
     "id": "u7.5"
    }
   ]
  },
  {
   "titel": "Gefällt dir das?",
   "anweisung": "Was passt? Wählen Sie.",
   "anweisungAr": "اختر الرد المناسب.",
   "typ": "mcq",
   "items": [
    {
     "q": "Wie findest du das Sofa?",
     "o": [
      "Es steht im Flur.",
      "Ich ziehe um.",
      "Ich finde es sehr gemütlich."
     ],
     "id": "u8.0"
    },
    {
     "q": "Wie ist die Wohnung?",
     "o": [
      "Sie ist hell und schön.",
      "Sie ist blau und schläft.",
      "Sie ist im Schrank."
     ],
     "id": "u8.1"
    },
    {
     "q": "Wo stellen wir den Fernseher hin?",
     "o": [
      "Er ist schwarz.",
      "Ins Wohnzimmer, neben das Regal.",
      "Im Februar."
     ],
     "id": "u8.2"
    }
   ]
  },
  {
   "titel": "Sätze bauen",
   "anweisung": "Bauen Sie den Satz.",
   "anweisungAr": "رتّب الجملة.",
   "typ": "words",
   "items": [
    {
     "q": "Aussagesatz (.)",
     "w": [
      "hell",
      "und",
      "gemütlich",
      "die Wohnung",
      "ist"
     ],
     "id": "u9.0"
    },
    {
     "q": "Aussagesatz (.)",
     "w": [
      "die Pflanze",
      "auf den Balkon",
      "ich",
      "stelle"
     ],
     "id": "u9.1"
    },
    {
     "q": "W-Frage (?)",
     "w": [
      "steht",
      "die Waschmaschine",
      "wo"
     ],
     "id": "u9.2"
    }
   ]
  },
  {
   "titel": "Schreiben: Meine Wohnung",
   "anweisung": "Beschreiben Sie Ihre Wohnung: Wie viele Zimmer? Wie ist sie? Was steht im Wohnzimmer? Was gefällt Ihnen? (ca. 35 Wörter)",
   "anweisungAr": "صِف شقتك: كم غرفة فيها؟ وكيف هي؟ وماذا يوجد في غرفة المعيشة؟ وما الذي يعجبك فيها؟ نحو 35 كلمة.",
   "typ": "write",
   "items": [
    {
     "q": "Meine Wohnung …",
     "min": 30,
     "id": "u10.0"
    }
   ]
  }
 ],
 "id": "a1-k9",
 "v": "1po7b5y"
};
