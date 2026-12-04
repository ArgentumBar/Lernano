// Eingebaute Start-Themen (NMG, 5./6. Klasse)
const BUILTIN_TOPICS = [
{
  id: 'wasser', title: 'Der Wasserkreislauf', level: '5./6. Klasse',
  summary: {
    sections: [
      {heading: 'Was ist der Wasserkreislauf?', points: [
        'Das Wasser auf der Erde ist immer unterwegs – es geht nicht verloren.',
        'Es wechselt zwischen flüssig (Wasser), gasförmig (Wasserdampf) und fest (Eis, Schnee).',
        'Die Sonne ist der «Motor»: Ihre Wärme hält den Kreislauf in Bewegung.'
      ]},
      {heading: 'Die Stationen', points: [
        'Verdunstung: Die Sonne erwärmt Meere, Seen und Flüsse. Das Wasser wird zu Wasserdampf und steigt auf.',
        'Kondensation: In der Höhe ist es kälter. Der Dampf kühlt ab und bildet winzige Tröpfchen – so entstehen Wolken.',
        'Niederschlag: Werden die Tropfen zu schwer, fallen sie als Regen, Schnee oder Hagel.',
        'Versickern und Abfliessen: Das Wasser versickert im Boden (Grundwasser) oder fliesst über Bäche und Flüsse zurück ins Meer.'
      ]},
      {heading: 'Pflanzen machen mit', points: [
        'Pflanzen nehmen Wasser mit den Wurzeln auf und geben es über die Blätter als Wasserdampf ab.'
      ]},
      {heading: 'Wasser in der Schweiz', points: [
        'Die Schweiz heisst «Wasserschloss Europas»: Grosse Flüsse wie Rhein und Rhone entspringen in den Alpen.',
        'Gletscher und Seen speichern sehr viel Wasser.'
      ]}
    ],
    lernziele: [
      'Ich kann die Stationen des Wasserkreislaufs nennen und erklären.',
      'Ich kann erklären, warum die Sonne der Motor des Wasserkreislaufs ist.'
    ]
  },
  questions: [
    {q: 'Was passiert mit dem Wasser im See, wenn die Sonne darauf scheint?', a: 'Das Wasser erwärmt sich, verdunstet und steigt als Wasserdampf in die Luft.'},
    {q: 'Wie entstehen Wolken?', a: 'Der Wasserdampf steigt auf, kühlt in der Höhe ab und bildet winzige Wassertröpfchen. Viele Tröpfchen zusammen sind eine Wolke.'},
    {q: 'Wann fällt Niederschlag aus einer Wolke?', a: 'Wenn die Tröpfchen zu gross und zu schwer werden. Dann fallen sie als Regen, Schnee oder Hagel herunter.'},
    {q: 'Nenne zwei Formen von Niederschlag.', a: 'Zum Beispiel Regen und Schnee (auch Hagel ist richtig).'},
    {q: 'Was passiert mit dem Regenwasser, wenn es auf den Boden fällt?', a: 'Es versickert im Boden und wird zu Grundwasser, oder es fliesst über Bäche und Flüsse ab.'},
    {q: 'Warum nennt man die Sonne den «Motor» des Wasserkreislaufs?', a: 'Weil ihre Wärme das Wasser verdunsten lässt. Ohne die Sonne würde der Kreislauf nicht laufen.'},
    {q: 'Wie geben Pflanzen Wasser an die Luft ab?', a: 'Sie nehmen Wasser mit den Wurzeln auf und geben es über ihre Blätter als Wasserdampf ab.'},
    {q: 'Warum nennt man die Schweiz das «Wasserschloss Europas»?', a: 'Weil in den Alpen grosse Flüsse wie Rhein und Rhone entspringen und viel Wasser in Gletschern und Seen gespeichert ist.'}
  ]
},
{
  id: 'roemer', title: 'Die Römer in der Schweiz', level: '5./6. Klasse',
  summary: {
    sections: [
      {heading: 'Die Helvetier', points: [
        'Vor den Römern lebten im Gebiet der heutigen Schweiz die Helvetier, ein keltisches Volk.',
        '58 v. Chr. wollten sie nach Gallien (Frankreich) auswandern. Julius Caesar besiegte sie bei Bibracte und schickte sie zurück.',
        'Danach wurde das Gebiet nach und nach Teil des Römischen Reiches – für rund 400 Jahre.'
      ]},
      {heading: 'Römische Städte und Gutshöfe', points: [
        'Wichtige Römerstädte waren Augusta Raurica (bei Augst) und Aventicum (Avenches) mit einem grossen Amphitheater.',
        'Auf dem Land gab es Gutshöfe («villa rustica») mit Wohnhaus, Ställen und Feldern.'
      ]},
      {heading: 'Was die Römer mitbrachten', points: [
        'Gepflasterte Strassen, damit Soldaten, Händler und Waren schnell reisen konnten.',
        'Häuser aus Stein, Bäder (Thermen) und Wasserleitungen.',
        'Münzen, die lateinische Sprache und die Schrift.'
      ]},
      {heading: 'Was davon geblieben ist', points: [
        'Französisch, Italienisch und Rätoromanisch stammen vom Latein ab.',
        'Viele Ruinen kann man heute noch besuchen, zum Beispiel in Augusta Raurica.'
      ]}
    ],
    lernziele: [
      'Ich kann erzählen, wie die Römer in unser Gebiet kamen.',
      'Ich kann Dinge nennen, die die Römer mitgebracht haben und die es heute noch gibt.'
    ]
  },
  questions: [
    {q: 'Welches Volk lebte im Gebiet der heutigen Schweiz, bevor die Römer kamen?', a: 'Die Helvetier, ein keltisches Volk.'},
    {q: 'Was geschah im Jahr 58 v. Chr. bei Bibracte?', a: 'Die Helvetier wollten nach Gallien auswandern. Julius Caesar besiegte sie und schickte sie zurück.'},
    {q: 'Nenne zwei römische Städte in der Schweiz.', a: 'Zum Beispiel Augusta Raurica (bei Augst) und Aventicum (Avenches).'},
    {q: 'Was ist eine «villa rustica»?', a: 'Ein römischer Gutshof auf dem Land mit Wohnhaus, Ställen und Feldern.'},
    {q: 'Nenne drei Dinge, die die Römer in unser Gebiet gebracht haben.', a: 'Zum Beispiel gepflasterte Strassen, Häuser aus Stein, Bäder (Thermen), Münzen und die lateinische Sprache.'},
    {q: 'Wozu bauten die Römer gute Strassen?', a: 'Damit Soldaten, Händler und Waren schnell von Ort zu Ort kamen.'},
    {q: 'Welche Sprachen in der Schweiz stammen vom Latein ab?', a: 'Französisch, Italienisch und Rätoromanisch.'},
    {q: 'Was waren Thermen?', a: 'Öffentliche Bäder der Römer mit warmem und kaltem Wasser, in denen man sich wusch und traf.'}
  ]
},
{
  id: 'wald', title: 'Der Wald als Lebensraum', level: '5./6. Klasse',
  summary: {
    sections: [
      {heading: 'Die Stockwerke des Waldes', points: [
        'Bodenschicht (Moosschicht): Moose, Pilze, Laub, viele kleine Tiere.',
        'Krautschicht: Gräser, Farne, Blumen.',
        'Strauchschicht: Büsche und junge Bäume, z. B. Haselstrauch.',
        'Baumschicht: die Kronen der grossen Bäume.'
      ]},
      {heading: 'Laub- und Nadelbäume', points: [
        'Laubbäume (z. B. Buche, Eiche) haben breite Blätter und verlieren sie meist im Herbst.',
        'Nadelbäume (z. B. Fichte, Tanne) haben Nadeln und bleiben meist im Winter grün. Ausnahme: Die Lärche verliert ihre Nadeln.'
      ]},
      {heading: 'Fressen und gefressen werden', points: [
        'Eine Nahrungskette zeigt, wer wen frisst: z. B. Eichel → Maus → Fuchs.',
        'Zersetzer wie Regenwürmer, Asseln und Pilze verwandeln totes Laub und tote Tiere in fruchtbare Erde (Humus).'
      ]},
      {heading: 'Warum der Wald wichtig ist', points: [
        'Bäume geben Sauerstoff ab und filtern Staub aus der Luft.',
        'In den Bergen schützt der Schutzwald vor Lawinen, Steinschlag und Erdrutschen.',
        'Menschen nutzen den Wald für Holz, zur Erholung und zum Sammeln von Pilzen und Beeren.'
      ]}
    ],
    lernziele: [
      'Ich kann die Stockwerke des Waldes nennen.',
      'Ich kann erklären, warum der Wald für Tiere und Menschen wichtig ist.'
    ]
  },
  questions: [
    {q: 'Nenne die vier Stockwerke des Waldes.', a: 'Bodenschicht (Moosschicht), Krautschicht, Strauchschicht und Baumschicht.'},
    {q: 'Was ist der Unterschied zwischen Laub- und Nadelbäumen?', a: 'Laubbäume haben breite Blätter und verlieren sie meist im Herbst. Nadelbäume haben Nadeln und bleiben meist im Winter grün.'},
    {q: 'Was machen Zersetzer wie Regenwürmer und Pilze?', a: 'Sie verwandeln totes Laub und tote Tiere in fruchtbare Erde (Humus).'},
    {q: 'Was ist eine Nahrungskette? Gib ein Beispiel.', a: 'Sie zeigt, wer wen frisst, zum Beispiel: Eichel → Maus → Fuchs.'},
    {q: 'Warum ist der Wald in den Bergen wichtig für die Menschen?', a: 'Als Schutzwald hält er Lawinen, Steinschlag und Erdrutsche auf.'},
    {q: 'Nenne zwei Tiere, die im Wald leben.', a: 'Zum Beispiel Reh, Fuchs, Specht oder Eichhörnchen.'},
    {q: 'Warum ist der Wald wichtig für die Luft?', a: 'Bäume geben Sauerstoff ab und filtern Staub aus der Luft.'},
    {q: 'Nenne zwei Arten, wie Menschen den Wald nutzen.', a: 'Zum Beispiel Holz für Möbel und zum Heizen, Erholung beim Spazieren oder Pilze und Beeren sammeln.'}
  ]
}
];

// Weitere Beispiel-Inhalte für Lernano
BUILTIN_TOPICS.push(
{
  id: 'wortarten', type: 'deutsch', title: 'Wortarten: Nomen, Verben, Adjektive', level: '5./6. Klasse',
  summary: {
    sections: [
      {heading: 'Nomen (Namenwörter)', points: [
        'Nomen bezeichnen Menschen, Tiere, Pflanzen, Dinge – und auch Gefühle und Gedanken (z. B. die Freude).',
        'Nomen schreibt man gross.',
        'Man kann einen Begleiter (Artikel) davorsetzen: der, die, das oder ein, eine.',
        'Nomen gibt es in der Einzahl und in der Mehrzahl: das Buch – die Bücher.'
      ]},
      {heading: 'Verben (Tunwörter)', points: [
        'Verben sagen, was jemand tut oder was geschieht: laufen, lachen, regnen.',
        'Die Grundform endet auf -en oder -n: spielen, sammeln.',
        'Verben verändern sich je nach Person: ich laufe, du läufst, sie läuft.'
      ]},
      {heading: 'Adjektive (Wiewörter)', points: [
        'Adjektive beschreiben, wie jemand oder etwas ist: gross, lustig, rot.',
        'Adjektive schreibt man klein.',
        'Man kann sie meistens steigern: gross – grösser – am grössten.'
      ]}
    ],
    lernziele: [
      'Ich kann Nomen, Verben und Adjektive erkennen.',
      'Ich kann Adjektive steigern und die Grundform von Verben bilden.'
    ]
  },
  questions: [
    {q: 'Woran erkennst du ein Nomen?', a: 'Man kann einen Begleiter (der, die, das) davorsetzen, und es wird grossgeschrieben.'},
    {q: 'Nenne drei Nomen: einen Menschen, ein Tier und ein Ding.', a: 'Zum Beispiel: die Lehrerin, die Katze, der Tisch.'},
    {q: 'Was sagt ein Verb aus?', a: 'Was jemand tut oder was geschieht.'},
    {q: 'Wie heisst die Grundform von «du läufst»?', a: 'laufen'},
    {q: 'Wozu brauchen wir Adjektive?', a: 'Um zu beschreiben, wie jemand oder etwas ist.'},
    {q: 'Steigere das Adjektiv «gross».', a: 'gross – grösser – am grössten'},
    {q: 'Welche Wortart ist «Freude»? Begründe.', a: 'Ein Nomen, denn man kann «die» davorsetzen (die Freude) und es wird grossgeschrieben.'},
    {q: 'Bestimme die Wortarten im Satz: «Die kleine Katze schläft.»', a: 'Die = Begleiter (Artikel), kleine = Adjektiv, Katze = Nomen, schläft = Verb.'}
  ]
},
{
  id: 'en-myday', type: 'voci', lang: 'en', title: 'My day', level: '5./6. Klasse',
  words: [
    {f: 'to get up', d: 'aufstehen'},
    {f: 'breakfast', d: '(das) Frühstück'},
    {f: 'school bag', d: 'Schultasche'},
    {f: 'lunch', d: 'Mittagessen'},
    {f: 'homework', d: 'Hausaufgaben'},
    {f: 'always', d: 'immer'},
    {f: 'never', d: 'nie'},
    {f: 'to brush (your teeth)', d: '(die Zähne) putzen'},
    {f: 'bedroom', d: 'Schlafzimmer'},
    {f: 'tired', d: 'müde'}
  ]
},
{
  id: 'fr-ecole', type: 'voci', lang: 'fr', title: "À l'école", level: '5./6. Klasse',
  words: [
    {f: 'le cahier', d: 'das Heft'},
    {f: 'le crayon', d: 'der Bleistift'},
    {f: 'la gomme', d: 'der Radiergummi'},
    {f: 'le livre', d: 'das Buch'},
    {f: 'la règle', d: 'das Lineal'},
    {f: "le sac (d'école)", d: 'die Schultasche'},
    {f: 'la trousse', d: 'das Etui'},
    {f: 'la maîtresse', d: 'die Lehrerin'},
    {f: 'apprendre', d: 'lernen'},
    {f: 'écrire', d: 'schreiben'}
  ]
},
{
  id: 'ma-grund', type: 'mathe', title: 'Grundrechnen & Sachaufgaben', level: '5. Klasse',
  tasks: [
    {q: '348 + 275 = ?', a: '623', s: '348 + 200 = 548, plus 75 = 623.'},
    {q: '1000 − 387 = ?', a: '613', s: '1000 − 400 = 600, dann 13 dazu (weil 387 = 400 − 13): 613.'},
    {q: '24 · 6 = ?', a: '144', s: '20 · 6 = 120 und 4 · 6 = 24. Zusammen 144.'},
    {q: '144 : 12 = ?', a: '12', s: '12 · 12 = 144, also 144 : 12 = 12.'},
    {q: '7 · 8 + 6 = ?', a: '62', s: 'Punkt vor Strich: 7 · 8 = 56, dann + 6 = 62.'},
    {q: '(45 − 15) : 5 = ?', a: '6', s: 'Zuerst die Klammer: 45 − 15 = 30. Dann 30 : 5 = 6.'},
    {q: '3 · 125 = ?', a: '375', s: '125 + 125 + 125 = 375.'},
    {q: 'Eine Packung hat 12 Stifte. Wie viele Stifte sind in 7 Packungen?', a: '84', s: '7 · 12 = 84 Stifte.'},
    {q: 'Lea hat 50 Franken. Sie kauft ein Buch für 23.50 Franken. Wie viele Franken bleiben ihr?', a: '26.50', s: '50 − 23.50 = 26.50 Franken.'},
    {q: 'Wie viele Minuten sind 3 Stunden?', a: '180', s: '1 Stunde = 60 Minuten. 3 · 60 = 180 Minuten.'},
    {q: 'Wie viele Zentimeter sind 2.5 Meter?', a: '250', s: '1 m = 100 cm. 2.5 · 100 = 250 cm.'},
    {q: 'Wie viel ist ein Viertel von 80?', a: '20', s: 'Ein Viertel heisst durch 4 teilen: 80 : 4 = 20.'}
  ]
}
);

// Chemie
BUILTIN_TOPICS.push(
{
  id: 'chem-elemente', type: 'chemie', title: 'Die chemischen Elemente', level: '6. Klasse / Sek',
  summary: {
    sections: [
      {heading: 'Was ist ein Element?', points: [
        'Ein Element ist ein Reinstoff, der sich chemisch nicht in einfachere Stoffe zerlegen lässt.',
        'Jedes Element besteht aus nur einer Atomsorte.',
        'Heute kennt man 118 Elemente. Rund 90 davon kommen in der Natur vor, die anderen wurden im Labor hergestellt.'
      ]},
      {heading: 'Das Atom', points: [
        'Im Atomkern sind Protonen (positiv geladen) und Neutronen (nicht geladen).',
        'Um den Kern herum, in der Atomhülle, sind die Elektronen (negativ geladen).',
        'Die Anzahl Protonen bestimmt, welches Element es ist. Das ist die Ordnungszahl: Wasserstoff hat 1 Proton, Kohlenstoff 6, Sauerstoff 8.'
      ]},
      {heading: 'Elementsymbole', points: [
        'Jedes Element hat ein Symbol aus einem oder zwei Buchstaben: der erste gross, der zweite klein (z. B. H, He, Fe).',
        'Viele Symbole kommen aus dem Lateinischen: Fe von «ferrum» (Eisen), Au von «aurum» (Gold).'
      ]},
      {heading: 'Das Periodensystem', points: [
        'Dmitri Mendelejew ordnete 1869 die Elemente in einer Tabelle – gleichzeitig auch Lothar Meyer.',
        'Die Elemente stehen nach ihrer Ordnungszahl geordnet.',
        'Die Zeilen heissen Perioden (7), die Spalten Gruppen (18). Elemente in derselben Gruppe haben ähnliche Eigenschaften.'
      ]},
      {heading: 'Metalle, Nichtmetalle, Edelgase', points: [
        'Die meisten Elemente sind Metalle: Sie glänzen, leiten Strom und Wärme gut und lassen sich verformen (z. B. Eisen, Kupfer, Gold).',
        'Nichtmetalle sind z. B. Sauerstoff, Stickstoff, Kohlenstoff und Schwefel.',
        'Edelgase (z. B. Helium, Neon, Argon) stehen ganz rechts und reagieren fast nicht mit anderen Stoffen.'
      ]},
      {heading: 'Elemente im Alltag', points: [
        'Die Luft besteht vor allem aus Stickstoff (etwa 78 %) und Sauerstoff (etwa 21 %).',
        'Das häufigste Element im Weltall ist Wasserstoff.'
      ]}
    ],
    lernziele: [
      'Ich kann erklären, was ein chemisches Element ist.',
      'Ich kann den Aufbau eines Atoms beschreiben.',
      'Ich kann erklären, wie das Periodensystem aufgebaut ist.'
    ]
  },
  questions: [
    {q: 'Was ist ein chemisches Element?', a: 'Ein Reinstoff, der chemisch nicht weiter zerlegt werden kann und aus nur einer Atomsorte besteht.'},
    {q: 'Woraus besteht ein Atom?', a: 'Aus einem Atomkern mit Protonen und Neutronen und einer Hülle mit Elektronen.'},
    {q: 'Was gibt die Ordnungszahl an?', a: 'Wie viele Protonen ein Atom im Kern hat. Sie bestimmt, welches Element es ist.'},
    {q: 'Wer hat 1869 das Periodensystem aufgestellt?', a: 'Dmitri Mendelejew (gleichzeitig auch Lothar Meyer).'},
    {q: 'Wie sind die Elemente im Periodensystem geordnet?', a: 'Nach der Ordnungszahl, in Zeilen (Perioden) und Spalten (Gruppen). Elemente einer Gruppe haben ähnliche Eigenschaften.'},
    {q: 'Nenne drei Eigenschaften von Metallen.', a: 'Sie glänzen, leiten Strom und Wärme gut und lassen sich verformen.'},
    {q: 'Was ist besonders an Edelgasen? Nenne ein Beispiel.', a: 'Sie reagieren fast nicht mit anderen Stoffen, z. B. Helium, Neon oder Argon.'},
    {q: 'Aus welchen zwei Elementen besteht die Luft hauptsächlich?', a: 'Aus Stickstoff (etwa 78 %) und Sauerstoff (etwa 21 %).'}
  ]
},
{
  id: 'chem-symbole', type: 'chemie', title: 'Wichtige Elemente und ihre Symbole', level: '6. Klasse / Sek',
  summary: {
    sections: [
      {heading: 'Gase', points: [
        'Wasserstoff – H – Ordnungszahl 1: das leichteste Element.',
        'Helium – He – 2: Edelgas, macht Ballone leicht.',
        'Stickstoff – N – 7: grösster Teil der Luft.',
        'Sauerstoff – O – 8: brauchen wir zum Atmen.',
        'Chlor – Cl – 17: tötet Keime, z. B. im Schwimmbad.'
      ]},
      {heading: 'Nichtmetalle und Halbmetalle', points: [
        'Kohlenstoff – C – 6: Diamant und Grafit (Bleistiftmine).',
        'Silicium – Si – 14: Sand und Computerchips.',
        'Schwefel – S – 16: gelb, riecht nach faulen Eiern, wenn er verbrennt.'
      ]},
      {heading: 'Metalle', points: [
        'Natrium – Na – 11: steckt im Kochsalz.',
        'Aluminium – Al – 13: Alufolie und Getränkedosen.',
        'Calcium – Ca – 20: Knochen, Zähne und Kalk.',
        'Eisen – Fe – 26: Stahl, Nägel, auch im Blut.',
        'Kupfer – Cu – 29: Stromkabel.',
        'Silber – Ag – 47: Schmuck und Besteck.',
        'Gold – Au – 79: Schmuck, rostet nie.',
        'Quecksilber – Hg – 80: das einzige Metall, das bei Zimmertemperatur flüssig ist.'
      ]},
      {heading: 'Merktricks: lateinische Namen', points: [
        'Fe = ferrum (Eisen), Cu = cuprum (Kupfer), Ag = argentum (Silber), Au = aurum (Gold), Hg = hydrargyrum (Quecksilber), Na = natrium (Natrium).'
      ]}
    ],
    lernziele: [
      'Ich kenne die Symbole von wichtigen Elementen.',
      'Ich weiss, wo diese Elemente im Alltag vorkommen.'
    ]
  },
  questions: [
    {q: 'Welches Element hat das Symbol O?', a: 'Sauerstoff.'},
    {q: 'Welches Symbol hat Eisen?', a: 'Fe (von lateinisch «ferrum»).'},
    {q: 'Für welches Element steht das Symbol Au?', a: 'Gold (lateinisch «aurum»).'},
    {q: 'Welches Element hat die Ordnungszahl 1?', a: 'Wasserstoff (H).'},
    {q: 'Welches Symbol hat Kupfer?', a: 'Cu (lateinisch «cuprum»).'},
    {q: 'Welches Metall ist bei Zimmertemperatur flüssig?', a: 'Quecksilber (Hg).'},
    {q: 'Aus welchem Element bestehen Diamanten und Bleistiftminen?', a: 'Aus Kohlenstoff (C).'},
    {q: 'Welches Symbol hat Silber, und woher kommt es?', a: 'Ag, vom lateinischen «argentum».'}
  ]
}
);

// M&I (Medien und Informatik) und Kantone
BUILTIN_TOPICS.push(...[
 {
  "id": "mi-medien",
  "type": "mi",
  "title": "Medien: sicher und clever unterwegs",
  "level": "6. Klasse",
  "summary": {
   "sections": [
    {
     "heading": "Was sind Medien?",
     "points": [
      "Medien sind Mittel, mit denen man Informationen weitergibt: Zeitung, Radio, Fernsehen, Bücher, Internet, Apps und Social Media.",
      "Medien informieren, unterhalten – und wollen oft auch etwas verkaufen."
     ]
    },
    {
     "heading": "Persönliche Daten schützen",
     "points": [
      "Persönliche Daten zeigen, wer du bist: Name, Adresse, Telefonnummer, Geburtsdatum, Schule, Fotos von dir.",
      "Teile sie nicht öffentlich und nicht mit Fremden.",
      "Ein sicheres Passwort ist lang (mindestens 12 Zeichen), mischt Gross- und Kleinbuchstaben, Zahlen und Sonderzeichen und ist für jedes Konto anders. Du gibst es niemandem weiter."
     ]
    },
    {
     "heading": "Bilder und Urheberrecht",
     "points": [
      "Recht am eigenen Bild: Fotos oder Videos von anderen darfst du nur mit ihrer Erlaubnis veröffentlichen.",
      "Urheberrecht: Bilder, Musik, Texte und Videos gehören der Person, die sie gemacht hat. Du darfst sie nicht einfach kopieren und als deine ausgeben."
     ]
    },
    {
     "heading": "Informationen prüfen",
     "points": [
      "Nicht alles im Internet stimmt (Falschmeldungen, «Fake News»).",
      "Prüfe: Wer hat es geschrieben? Wann? Steht es auch in anderen, vertrauenswürdigen Quellen?",
      "Werbung erkennst du an Hinweisen wie «Werbung», «Anzeige» oder «gesponsert». Auch Influencer werden oft für Produkte bezahlt."
     ]
    },
    {
     "heading": "Cybermobbing",
     "points": [
      "Cybermobbing heisst: Jemand wird über Handy oder Internet wiederholt beleidigt, blossgestellt oder ausgeschlossen.",
      "Was hilft: nicht mitmachen, Screenshots machen, blockieren und melden, einer erwachsenen Vertrauensperson Bescheid sagen.",
      "In der Schweiz hilft auch die Nummer 147 (Pro Juventute) – kostenlos, rund um die Uhr."
     ]
    }
   ],
   "lernziele": [
    "Ich kann meine persönlichen Daten schützen und ein sicheres Passwort erstellen.",
    "Ich kann prüfen, ob eine Information stimmt, und Werbung erkennen.",
    "Ich weiss, was ich bei Cybermobbing tun kann."
   ]
  },
  "questions": [
   {
    "q": "Was sind persönliche Daten? Nenne drei Beispiele.",
    "a": "Angaben, die zeigen, wer du bist – z. B. Name, Adresse, Telefonnummer, Geburtsdatum oder Fotos von dir."
   },
   {
    "q": "Woran erkennst du ein sicheres Passwort?",
    "a": "Es ist lang (mindestens 12 Zeichen), mischt Gross- und Kleinbuchstaben, Zahlen und Sonderzeichen und ist für jedes Konto anders."
   },
   {
    "q": "Darfst du ein Foto deiner Freundin einfach online stellen? Warum?",
    "a": "Nein. Jede Person hat das Recht am eigenen Bild – du musst sie vorher fragen."
   },
   {
    "q": "Wie kannst du prüfen, ob eine Nachricht im Internet stimmt?",
    "a": "Schauen, wer sie geschrieben hat und wann, und in anderen, vertrauenswürdigen Quellen nachprüfen."
   },
   {
    "q": "Was ist Cybermobbing?",
    "a": "Wenn jemand über Handy oder Internet wiederholt beleidigt, blossgestellt oder ausgeschlossen wird."
   },
   {
    "q": "Was tust du, wenn jemand online gemobbt wird?",
    "a": "Nicht mitmachen, Screenshots machen, blockieren und melden und einer erwachsenen Vertrauensperson Bescheid sagen (oder 147 anrufen)."
   },
   {
    "q": "Woran erkennst du Werbung auf Social Media?",
    "a": "An Hinweisen wie «Werbung», «Anzeige» oder «gesponsert». Auch Influencer zeigen oft bezahlte Produkte."
   },
   {
    "q": "Was bedeutet Urheberrecht?",
    "a": "Bilder, Musik, Texte und Videos gehören der Person, die sie gemacht hat. Man darf sie nicht einfach kopieren und als eigene veröffentlichen."
   }
  ]
 },
 {
  "id": "mi-informatik",
  "type": "mi",
  "title": "Informatik: Daten, Algorithmen, Programmieren",
  "level": "6. Klasse",
  "summary": {
   "sections": [
    {
     "heading": "Daten und Codes",
     "points": [
      "Computer arbeiten nur mit zwei Zeichen: 0 und 1. Das nennt man Binärsystem.",
      "Ein Bit ist eine 0 oder eine 1. 8 Bit sind 1 Byte. Dann folgen Kilobyte, Megabyte, Gigabyte.",
      "Binärzahlen: Die Stellen sind von rechts 1, 2, 4, 8, 16 … wert. 101 heisst also 4 + 0 + 1 = 5.",
      "Bilder bestehen aus vielen kleinen Punkten, den Pixeln. Auch Buchstaben werden als Zahlen gespeichert."
     ]
    },
    {
     "heading": "Algorithmen",
     "points": [
      "Ein Algorithmus ist eine genaue Schritt-für-Schritt-Anleitung, um eine Aufgabe zu lösen – wie ein Rezept oder eine Wegbeschreibung.",
      "Die Schritte müssen eindeutig sein und in der richtigen Reihenfolge stehen."
     ]
    },
    {
     "heading": "Programmieren",
     "points": [
      "Ein Programm ist ein Algorithmus, den ein Computer ausführen kann, z. B. in Scratch.",
      "Sequenz: Befehle laufen der Reihe nach ab.",
      "Schleife (Wiederholung): Befehle werden mehrmals wiederholt.",
      "Bedingung (wenn – dann): Ein Befehl läuft nur, wenn etwas zutrifft.",
      "Ein Fehler im Programm heisst «Bug», ihn suchen und beheben heisst «Debuggen»."
     ]
    },
    {
     "heading": "So arbeitet ein Computer",
     "points": [
      "Hardware sind die Teile, die man anfassen kann (Bildschirm, Tastatur, Prozessor). Software sind die Programme und Apps.",
      "EVA-Prinzip: Eingabe (z. B. Tastatur), Verarbeitung (Prozessor), Ausgabe (z. B. Bildschirm).",
      "Das Internet ist ein riesiges Netz aus vielen verbundenen Computern."
     ]
    }
   ],
   "lernziele": [
    "Ich kann erklären, wie ein Computer Daten mit 0 und 1 speichert.",
    "Ich kann erklären, was ein Algorithmus ist.",
    "Ich kenne Sequenz, Schleife und Bedingung beim Programmieren."
   ]
  },
  "questions": [
   {
    "q": "Mit welchen zwei Zeichen arbeitet ein Computer?",
    "a": "Mit 0 und 1 (Binärsystem)."
   },
   {
    "q": "Wie viele Bit sind ein Byte?",
    "a": "8 Bit."
   },
   {
    "q": "Welche Zahl ist die Binärzahl 101?",
    "a": "5 (4 + 0 + 1)."
   },
   {
    "q": "Was ist ein Algorithmus?",
    "a": "Eine genaue Schritt-für-Schritt-Anleitung, um eine Aufgabe zu lösen."
   },
   {
    "q": "Was ist eine Schleife beim Programmieren?",
    "a": "Ein Befehl, der andere Befehle mehrmals wiederholt."
   },
   {
    "q": "Was macht eine Bedingung (wenn – dann) in einem Programm?",
    "a": "Das Programm prüft etwas und führt einen Befehl nur aus, wenn die Bedingung zutrifft."
   },
   {
    "q": "Was ist der Unterschied zwischen Hardware und Software?",
    "a": "Hardware sind die Geräteteile, die man anfassen kann. Software sind die Programme und Apps."
   },
   {
    "q": "Wofür steht EVA beim Computer?",
    "a": "Eingabe, Verarbeitung, Ausgabe – z. B. Tastatur, Prozessor, Bildschirm."
   }
  ]
 },
 {
  "id": "ch-hauptorte",
  "type": "pairs",
  "subject": "kantone",
  "title": "Kantone und ihre Hauptorte",
  "level": "5./6. Klasse",
  "summary": {
   "sections": [
    {
     "heading": "Gut zu wissen",
     "points": [
      "Die Schweiz hat 26 Kantone.",
      "Die Hauptstadt eines Kantons heisst offiziell «Hauptort». Dort sitzen die Kantonsregierung und das Kantonsparlament.",
      "Bei vielen Kantonen heisst der Hauptort gleich wie der Kanton, z. B. Zürich, Bern oder Luzern.",
      "Die Abfrage hat 3 Teile – genau wie die Listen hier unten."
     ]
    },
    {
     "heading": "Teil 1",
     "points": [
      "Zürich (ZH) – Zürich",
      "Bern (BE) – Bern",
      "Luzern (LU) – Luzern",
      "Uri (UR) – Altdorf",
      "Schwyz (SZ) – Schwyz",
      "Obwalden (OW) – Sarnen",
      "Nidwalden (NW) – Stans",
      "Glarus (GL) – Glarus",
      "Zug (ZG) – Zug"
     ]
    },
    {
     "heading": "Teil 2",
     "points": [
      "Freiburg (FR) – Freiburg (franz. Fribourg)",
      "Solothurn (SO) – Solothurn",
      "Basel-Stadt (BS) – Basel",
      "Basel-Landschaft (BL) – Liestal",
      "Schaffhausen (SH) – Schaffhausen",
      "Appenzell Ausserrhoden (AR) – Herisau – Gerichte in Trogen",
      "Appenzell Innerrhoden (AI) – Appenzell",
      "St. Gallen (SG) – St. Gallen",
      "Graubünden (GR) – Chur"
     ]
    },
    {
     "heading": "Teil 3",
     "points": [
      "Aargau (AG) – Aarau",
      "Thurgau (TG) – Frauenfeld",
      "Tessin (TI) – Bellinzona",
      "Waadt (VD) – Lausanne",
      "Wallis (VS) – Sitten (franz. Sion)",
      "Neuenburg (NE) – Neuenburg (franz. Neuchâtel)",
      "Genf (GE) – Genf (franz. Genève)",
      "Jura (JU) – Delsberg (franz. Delémont)"
     ]
    }
   ],
   "lernziele": [
    "Ich kenne alle 26 Kantone und ihre Hauptorte."
   ]
  },
  "pairs": [
   {
    "q": "Hauptort des Kantons Zürich?",
    "a": "Zürich",
    "alt": []
   },
   {
    "q": "Hauptort des Kantons Bern?",
    "a": "Bern",
    "alt": []
   },
   {
    "q": "Hauptort des Kantons Luzern?",
    "a": "Luzern",
    "alt": []
   },
   {
    "q": "Hauptort des Kantons Uri?",
    "a": "Altdorf",
    "alt": []
   },
   {
    "q": "Hauptort des Kantons Schwyz?",
    "a": "Schwyz",
    "alt": []
   },
   {
    "q": "Hauptort des Kantons Obwalden?",
    "a": "Sarnen",
    "alt": []
   },
   {
    "q": "Hauptort des Kantons Nidwalden?",
    "a": "Stans",
    "alt": []
   },
   {
    "q": "Hauptort des Kantons Glarus?",
    "a": "Glarus",
    "alt": []
   },
   {
    "q": "Hauptort des Kantons Zug?",
    "a": "Zug",
    "alt": []
   },
   {
    "q": "Hauptort des Kantons Freiburg?",
    "a": "Freiburg",
    "alt": [
     "Fribourg"
    ]
   },
   {
    "q": "Hauptort des Kantons Solothurn?",
    "a": "Solothurn",
    "alt": []
   },
   {
    "q": "Hauptort von Basel-Stadt?",
    "a": "Basel",
    "alt": []
   },
   {
    "q": "Hauptort von Basel-Landschaft?",
    "a": "Liestal",
    "alt": []
   },
   {
    "q": "Hauptort des Kantons Schaffhausen?",
    "a": "Schaffhausen",
    "alt": []
   },
   {
    "q": "Hauptort von Appenzell Ausserrhoden?",
    "a": "Herisau",
    "alt": [
     "Trogen"
    ]
   },
   {
    "q": "Hauptort von Appenzell Innerrhoden?",
    "a": "Appenzell",
    "alt": []
   },
   {
    "q": "Hauptort des Kantons St. Gallen?",
    "a": "St. Gallen",
    "alt": [
     "Sankt Gallen"
    ]
   },
   {
    "q": "Hauptort des Kantons Graubünden?",
    "a": "Chur",
    "alt": []
   },
   {
    "q": "Hauptort des Kantons Aargau?",
    "a": "Aarau",
    "alt": []
   },
   {
    "q": "Hauptort des Kantons Thurgau?",
    "a": "Frauenfeld",
    "alt": []
   },
   {
    "q": "Hauptort des Kantons Tessin?",
    "a": "Bellinzona",
    "alt": []
   },
   {
    "q": "Hauptort des Kantons Waadt?",
    "a": "Lausanne",
    "alt": []
   },
   {
    "q": "Hauptort des Kantons Wallis?",
    "a": "Sitten",
    "alt": [
     "Sion"
    ]
   },
   {
    "q": "Hauptort des Kantons Neuenburg?",
    "a": "Neuenburg",
    "alt": [
     "Neuchâtel"
    ]
   },
   {
    "q": "Hauptort des Kantons Genf?",
    "a": "Genf",
    "alt": [
     "Genève",
     "Geneve"
    ]
   },
   {
    "q": "Hauptort des Kantons Jura?",
    "a": "Delsberg",
    "alt": [
     "Delémont"
    ]
   }
  ]
 },
 {
  "id": "ch-kuerzel",
  "type": "pairs",
  "subject": "kantone",
  "title": "Kantone und ihre Kürzel",
  "level": "5./6. Klasse",
  "summary": {
   "sections": [
    {
     "heading": "Gut zu wissen",
     "points": [
      "Jeder Kanton hat ein Kürzel aus zwei Buchstaben. Du siehst es z. B. auf den Autonummern.",
      "Die Abfrage hat 3 Teile – genau wie die Listen hier unten."
     ]
    },
    {
     "heading": "Teil 1",
     "points": [
      "ZH – Zürich",
      "BE – Bern",
      "LU – Luzern",
      "UR – Uri",
      "SZ – Schwyz",
      "OW – Obwalden",
      "NW – Nidwalden",
      "GL – Glarus",
      "ZG – Zug"
     ]
    },
    {
     "heading": "Teil 2",
     "points": [
      "FR – Freiburg",
      "SO – Solothurn",
      "BS – Basel-Stadt",
      "BL – Basel-Landschaft",
      "SH – Schaffhausen",
      "AR – Appenzell Ausserrhoden",
      "AI – Appenzell Innerrhoden",
      "SG – St. Gallen",
      "GR – Graubünden"
     ]
    },
    {
     "heading": "Teil 3",
     "points": [
      "AG – Aargau",
      "TG – Thurgau",
      "TI – Tessin",
      "VD – Waadt",
      "VS – Wallis",
      "NE – Neuenburg",
      "GE – Genf",
      "JU – Jura"
     ]
    }
   ],
   "lernziele": [
    "Ich kenne die Kürzel aller 26 Kantone."
   ]
  },
  "pairs": [
   {
    "q": "Welcher Kanton hat das Kürzel ZH?",
    "a": "Zürich",
    "alt": []
   },
   {
    "q": "Welcher Kanton hat das Kürzel BE?",
    "a": "Bern",
    "alt": []
   },
   {
    "q": "Welcher Kanton hat das Kürzel LU?",
    "a": "Luzern",
    "alt": []
   },
   {
    "q": "Welcher Kanton hat das Kürzel UR?",
    "a": "Uri",
    "alt": []
   },
   {
    "q": "Welcher Kanton hat das Kürzel SZ?",
    "a": "Schwyz",
    "alt": []
   },
   {
    "q": "Welcher Kanton hat das Kürzel OW?",
    "a": "Obwalden",
    "alt": []
   },
   {
    "q": "Welcher Kanton hat das Kürzel NW?",
    "a": "Nidwalden",
    "alt": []
   },
   {
    "q": "Welcher Kanton hat das Kürzel GL?",
    "a": "Glarus",
    "alt": []
   },
   {
    "q": "Welcher Kanton hat das Kürzel ZG?",
    "a": "Zug",
    "alt": []
   },
   {
    "q": "Welcher Kanton hat das Kürzel FR?",
    "a": "Freiburg",
    "alt": [
     "Fribourg"
    ]
   },
   {
    "q": "Welcher Kanton hat das Kürzel SO?",
    "a": "Solothurn",
    "alt": []
   },
   {
    "q": "Welcher Kanton hat das Kürzel BS?",
    "a": "Basel-Stadt",
    "alt": [
     "Basel Stadt"
    ]
   },
   {
    "q": "Welcher Kanton hat das Kürzel BL?",
    "a": "Basel-Landschaft",
    "alt": [
     "Baselland",
     "Basel-Land",
     "Basel Land"
    ]
   },
   {
    "q": "Welcher Kanton hat das Kürzel SH?",
    "a": "Schaffhausen",
    "alt": []
   },
   {
    "q": "Welcher Kanton hat das Kürzel AR?",
    "a": "Appenzell Ausserrhoden",
    "alt": []
   },
   {
    "q": "Welcher Kanton hat das Kürzel AI?",
    "a": "Appenzell Innerrhoden",
    "alt": []
   },
   {
    "q": "Welcher Kanton hat das Kürzel SG?",
    "a": "St. Gallen",
    "alt": [
     "Sankt Gallen"
    ]
   },
   {
    "q": "Welcher Kanton hat das Kürzel GR?",
    "a": "Graubünden",
    "alt": [
     "Graubunden"
    ]
   },
   {
    "q": "Welcher Kanton hat das Kürzel AG?",
    "a": "Aargau",
    "alt": []
   },
   {
    "q": "Welcher Kanton hat das Kürzel TG?",
    "a": "Thurgau",
    "alt": []
   },
   {
    "q": "Welcher Kanton hat das Kürzel TI?",
    "a": "Tessin",
    "alt": [
     "Ticino"
    ]
   },
   {
    "q": "Welcher Kanton hat das Kürzel VD?",
    "a": "Waadt",
    "alt": [
     "Vaud"
    ]
   },
   {
    "q": "Welcher Kanton hat das Kürzel VS?",
    "a": "Wallis",
    "alt": [
     "Valais"
    ]
   },
   {
    "q": "Welcher Kanton hat das Kürzel NE?",
    "a": "Neuenburg",
    "alt": [
     "Neuchâtel"
    ]
   },
   {
    "q": "Welcher Kanton hat das Kürzel GE?",
    "a": "Genf",
    "alt": [
     "Genève",
     "Geneve"
    ]
   },
   {
    "q": "Welcher Kanton hat das Kürzel JU?",
    "a": "Jura",
    "alt": []
   }
  ]
 }
]);
