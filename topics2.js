/* Lernano – zusätzliche Themen (Dezember 2026) */
(function(){
const P = (q, a, alt) => ({q, a, alt: alt || []});
BUILTIN_TOPICS.push(
/* ---------- Englisch ---------- */
{
  id: 'en-freetime', type: 'voci', lang: 'en', title: 'Free time', level: '5./6. Klasse',
  words: [
    {f: 'to play football', d: 'Fussball spielen'},
    {f: 'to read', d: 'lesen'},
    {f: 'to swim', d: 'schwimmen'},
    {f: 'to ride a bike', d: 'Velo fahren / Fahrrad fahren'},
    {f: 'to dance', d: 'tanzen'},
    {f: 'to draw', d: 'zeichnen'},
    {f: 'to listen to music', d: 'Musik hören'},
    {f: 'to watch TV', d: 'fernsehen'},
    {f: 'to meet friends', d: 'Freunde treffen'},
    {f: 'weekend', d: 'Wochenende'},
    {f: 'holidays', d: 'Ferien'},
    {f: 'boring', d: 'langweilig'},
    {f: 'exciting', d: 'spannend'},
    {f: 'often', d: 'oft'},
    {f: 'sometimes', d: 'manchmal'},
    {f: 'together', d: 'zusammen'}
  ]
},
{
  id: 'en-food', type: 'voci', lang: 'en', title: 'Food and drinks', level: '5./6. Klasse',
  words: [
    {f: 'bread', d: 'Brot'},
    {f: 'cheese', d: 'Käse'},
    {f: 'apple', d: 'Apfel'},
    {f: 'vegetables', d: 'Gemüse'},
    {f: 'chicken', d: 'Huhn / Poulet'},
    {f: 'egg', d: 'Ei'},
    {f: 'juice', d: 'Saft'},
    {f: 'water', d: 'Wasser'},
    {f: 'hungry', d: 'hungrig'},
    {f: 'thirsty', d: 'durstig'},
    {f: 'delicious', d: 'lecker / köstlich'},
    {f: 'dinner', d: 'Abendessen'},
    {f: 'to cook', d: 'kochen'},
    {f: 'spoon', d: 'Löffel'}
  ]
},
/* ---------- Französisch ---------- */
{
  id: 'fr-famille', type: 'voci', lang: 'fr', title: 'La famille', level: '5./6. Klasse',
  words: [
    {f: 'la mère', d: 'die Mutter'},
    {f: 'le père', d: 'der Vater'},
    {f: 'la sœur', d: 'die Schwester'},
    {f: 'le frère', d: 'der Bruder'},
    {f: 'les parents', d: 'die Eltern'},
    {f: 'la grand-mère', d: 'die Grossmutter'},
    {f: 'le grand-père', d: 'der Grossvater'},
    {f: "l'oncle", d: 'der Onkel'},
    {f: 'la tante', d: 'die Tante'},
    {f: 'le cousin', d: 'der Cousin'},
    {f: 'la cousine', d: 'die Cousine'},
    {f: "l'enfant", d: 'das Kind'},
    {f: 'habiter', d: 'wohnen'},
    {f: "s'appeler", d: 'heissen'}
  ]
},
{
  id: 'fr-temps', type: 'voci', lang: 'fr', title: 'Le temps et les saisons', level: '5./6. Klasse',
  words: [
    {f: 'le printemps', d: 'der Frühling'},
    {f: "l'été", d: 'der Sommer'},
    {f: "l'automne", d: 'der Herbst'},
    {f: "l'hiver", d: 'der Winter'},
    {f: 'le soleil', d: 'die Sonne'},
    {f: 'la pluie', d: 'der Regen'},
    {f: 'la neige', d: 'der Schnee'},
    {f: 'le vent', d: 'der Wind'},
    {f: 'chaud', d: 'warm / heiss'},
    {f: 'froid', d: 'kalt'},
    {f: 'il pleut', d: 'es regnet'},
    {f: 'il neige', d: 'es schneit'}
  ]
},
/* ---------- NMG ---------- */
{
  id: 'alpen', title: 'Die Schweizer Alpen', level: '5./6. Klasse',
  summary: {
    sections: [
      {heading: 'Die Alpen in der Schweiz', points: [
        'Die Alpen bedecken rund 60 Prozent der Fläche der Schweiz.',
        'Der höchste Punkt der Schweiz ist die Dufourspitze im Monte-Rosa-Massiv (4634 m, Kanton Wallis).',
        'Die Alpen sind entstanden, weil die Afrikanische und die Europäische Erdplatte zusammengestossen sind. Das Gestein wurde dabei gefaltet und in die Höhe gedrückt.'
      ]},
      {heading: 'Gletscher und Wasser', points: [
        'Der Grosse Aletschgletscher im Wallis ist der grösste Gletscher der Alpen (rund 20 km lang).',
        'Wegen der Klimaerwärmung schmelzen die Gletscher und werden jedes Jahr kleiner.',
        'In den Alpen entspringen grosse Flüsse wie Rhein, Rhone und Inn.'
      ]},
      {heading: 'Leben in den Bergen', points: [
        'Oberhalb der Waldgrenze (etwa 1800 bis 2200 m) wachsen keine Bäume mehr, sondern nur noch Gras, Zwergsträucher und Blumen.',
        'Typische Tiere: Steinbock, Gämse, Murmeltier, Schneehase und Bartgeier.',
        'Im Sommer bringen Bauern ihre Kühe auf die Alp, im Herbst kommen sie zurück (Alpabzug).'
      ]},
      {heading: 'Über und durch die Alpen', points: [
        'Pässe wie der Gotthard verbinden die Nord- und die Südseite der Alpen.',
        'Der Gotthard-Basistunnel (57 km, eröffnet 2016) ist der längste Eisenbahntunnel der Welt.'
      ]}
    ],
    lernziele: [
      'Ich kann erklären, wie die Alpen entstanden sind.',
      'Ich kenne Tiere, Pflanzen und das Leben der Menschen in den Bergen.'
    ]
  },
  questions: [
    {q: 'Wie viel der Schweiz ist ungefähr von den Alpen bedeckt?', a: 'Rund 60 Prozent, also mehr als die Hälfte.'},
    {q: 'Wie sind die Alpen entstanden?', a: 'Die Afrikanische und die Europäische Erdplatte sind zusammengestossen. Dabei wurde das Gestein gefaltet und in die Höhe gedrückt.'},
    {q: 'Wie heisst der höchste Punkt der Schweiz und wie hoch ist er?', a: 'Die Dufourspitze im Monte-Rosa-Massiv, 4634 m.'},
    {q: 'Wie heisst der grösste Gletscher der Alpen und wo liegt er?', a: 'Der Grosse Aletschgletscher im Kanton Wallis.'},
    {q: 'Warum werden die Gletscher kleiner?', a: 'Wegen der Klimaerwärmung schmilzt im Sommer mehr Eis, als im Winter neu dazukommt.'},
    {q: 'Was ist die Waldgrenze?', a: 'Die Höhe, ab der keine Bäume mehr wachsen (etwa 1800 bis 2200 m). Darüber gibt es nur noch Gras, Zwergsträucher und Blumen.'},
    {q: 'Nenne drei Tiere, die in den Alpen leben.', a: 'Zum Beispiel Steinbock, Gämse, Murmeltier (auch Schneehase oder Bartgeier sind richtig).'},
    {q: 'Was ist ein Alpabzug?', a: 'Im Herbst bringen die Bauern ihre Kühe von der Alp zurück ins Tal – oft festlich geschmückt.'},
    {q: 'Wofür ist der Gotthard-Basistunnel bekannt?', a: 'Er ist mit 57 km der längste Eisenbahntunnel der Welt und verbindet die Nord- mit der Südseite der Alpen.'},
    {q: 'Nenne zwei Flüsse, die in den Alpen entspringen.', a: 'Zum Beispiel Rhein und Rhone (auch Inn oder Tessin sind richtig).'}
  ]
},
/* ---------- Deutsch ---------- */
{
  id: 'zeitformen', type: 'deutsch', title: 'Die Zeitformen des Verbs', level: '5./6. Klasse',
  summary: {
    sections: [
      {heading: 'Gegenwart und Zukunft', points: [
        'Präsens (Gegenwart): ich spiele, sie lacht.',
        'Futur I (Zukunft): ich werde spielen – gebildet mit «werden» und der Grundform.'
      ]},
      {heading: 'Vergangenheit', points: [
        'Präteritum: ich spielte, ich ging – vor allem in geschriebenen Geschichten.',
        'Perfekt: ich habe gespielt, ich bin gegangen – mit «haben» oder «sein» und dem Partizip II. Man braucht es oft beim Erzählen.',
        'Plusquamperfekt: ich hatte gespielt, ich war gegangen – für etwas, das noch früher passiert ist.'
      ]},
      {heading: 'Tipps', points: [
        'Verben der Bewegung bilden das Perfekt meistens mit «sein»: ich bin gelaufen.',
        'Starke Verben ändern im Präteritum den Vokal: singen – sang, finden – fand.'
      ]}
    ],
    lernziele: [
      'Ich erkenne die fünf wichtigsten Zeitformen.',
      'Ich kann ein Verb in alle Zeitformen setzen.'
    ]
  },
  questions: [
    {q: 'In welcher Zeitform steht «Wir spielten im Garten»?', a: 'Im Präteritum.'},
    {q: 'In welcher Zeitform steht «Ich bin nach Hause gegangen»?', a: 'Im Perfekt.'},
    {q: 'Setze «ich lese» ins Futur I.', a: 'Ich werde lesen.'},
    {q: 'Setze «er schwimmt» ins Perfekt.', a: 'Er ist geschwommen.'},
    {q: 'Wie lautet das Präteritum von «singen» (ich ...)?', a: 'Ich sang.'},
    {q: 'Wann braucht man das Plusquamperfekt?', a: 'Für etwas, das vor einem anderen Ereignis in der Vergangenheit passiert ist. Beispiel: Nachdem ich gegessen hatte, ging ich raus.'},
    {q: 'Mit welchem Hilfsverb bilden Verben der Bewegung meistens das Perfekt?', a: 'Mit «sein», zum Beispiel: ich bin gelaufen.'},
    {q: 'Setze «sie fand» ins Präsens.', a: 'Sie findet.'},
    {q: 'In welcher Zeitform steht «Ich hatte das Buch schon gelesen»?', a: 'Im Plusquamperfekt.'},
    {q: 'Wie bildet man das Futur I?', a: 'Mit einer Form von «werden» und der Grundform (Infinitiv) des Verbs, z. B. du wirst lachen.'}
  ]
},
/* ---------- Chemie ---------- */
{
  id: 'chem-zustaende', type: 'chemie', title: 'Stoffe und Aggregatzustände', level: '6. Klasse / Sek',
  summary: {
    sections: [
      {heading: 'Drei Aggregatzustände', points: [
        'Stoffe können fest, flüssig oder gasförmig sein. Das nennt man Aggregatzustand.',
        'Teilchenmodell: Alle Stoffe bestehen aus winzigen Teilchen. Im Feststoff sitzen sie fest an ihrem Platz, in der Flüssigkeit sind sie beweglich, im Gas fliegen sie frei herum.',
        'Je wärmer ein Stoff ist, desto schneller bewegen sich seine Teilchen.'
      ]},
      {heading: 'Übergänge', points: [
        'Schmelzen: fest → flüssig. Erstarren: flüssig → fest.',
        'Verdampfen: flüssig → gasförmig. Kondensieren: gasförmig → flüssig.',
        'Sublimieren: fest → direkt gasförmig. Resublimieren: gasförmig → direkt fest (z. B. Raureif).',
        'Wasser schmilzt bei 0 °C und siedet auf Meereshöhe bei 100 °C.'
      ]},
      {heading: 'Gemische trennen', points: [
        'Ein Reinstoff besteht nur aus einem Stoff (z. B. destilliertes Wasser). Ein Gemisch besteht aus mehreren Stoffen (z. B. Salzwasser).',
        'Trennverfahren: Sieben, Filtrieren, Eindampfen, Destillieren und Magnetscheiden.'
      ]}
    ],
    lernziele: [
      'Ich kenne die drei Aggregatzustände und ihre Übergänge.',
      'Ich kann Gemische mit dem passenden Verfahren trennen.'
    ]
  },
  questions: [
    {q: 'Nenne die drei Aggregatzustände.', a: 'Fest, flüssig und gasförmig.'},
    {q: 'Wie heisst der Übergang von flüssig zu fest?', a: 'Erstarren (bei Wasser sagt man auch Gefrieren).'},
    {q: 'Wie heisst der Übergang von gasförmig zu flüssig?', a: 'Kondensieren.'},
    {q: 'Bei welcher Temperatur siedet Wasser auf Meereshöhe?', a: 'Bei 100 °C.'},
    {q: 'Wie verhalten sich die Teilchen in einem Gas?', a: 'Sie sind weit voneinander entfernt und fliegen frei und schnell herum.'},
    {q: 'Was passiert mit den Teilchen, wenn ein Stoff erwärmt wird?', a: 'Sie bewegen sich schneller.'},
    {q: 'Was ist der Unterschied zwischen Reinstoff und Gemisch?', a: 'Ein Reinstoff besteht nur aus einem Stoff, ein Gemisch aus mehreren Stoffen.'},
    {q: 'Wie bekommst du das Salz aus Salzwasser zurück?', a: 'Durch Eindampfen: Das Wasser verdampft, das Salz bleibt zurück.'},
    {q: 'Wie trennst du Sand von Wasser?', a: 'Durch Filtrieren: Der Sand bleibt im Filter, das Wasser läuft durch.'},
    {q: 'Was ist Sublimieren? Nenne ein Beispiel.', a: 'Ein Stoff wird direkt von fest zu gasförmig, ohne flüssig zu werden – z. B. Trockeneis.'}
  ]
},
/* ---------- M&I ---------- */
{
  id: 'mi-internet', type: 'mi', title: 'Wie funktioniert das Internet?', level: '6. Klasse',
  summary: {
    sections: [
      {heading: 'Ein Netz aus Computern', points: [
        'Das Internet ist ein weltweites Netz aus Millionen von Computern, die miteinander verbunden sind.',
        'Daten werden in kleine Pakete aufgeteilt, einzeln verschickt und beim Empfänger wieder zusammengesetzt.',
        'Jedes Gerät im Internet hat eine Adresse, die IP-Adresse.'
      ]},
      {heading: 'Wichtige Begriffe', points: [
        'Router: verbindet das Heimnetz (z. B. WLAN) mit dem Internet.',
        'Server: ein Computer, der Websites, Videos oder Mails für andere bereitstellt.',
        'Browser: Programm, mit dem man Websites anschaut (z. B. Safari, Chrome).',
        'URL: die Adresse einer Website, z. B. https://www.example.ch.',
        'Cloud: Daten liegen nicht auf dem eigenen Gerät, sondern auf Servern im Internet.'
      ]},
      {heading: 'Sicher unterwegs', points: [
        '«https» und ein Schloss-Symbol bedeuten: Die Verbindung ist verschlüsselt.',
        'Was einmal im Internet ist, lässt sich kaum mehr ganz löschen.'
      ]}
    ],
    lernziele: [
      'Ich kann erklären, wie Daten durch das Internet reisen.',
      'Ich kenne die wichtigsten Begriffe rund ums Internet.'
    ]
  },
  questions: [
    {q: 'Was ist das Internet?', a: 'Ein weltweites Netz aus sehr vielen Computern, die miteinander verbunden sind.'},
    {q: 'Wie werden Daten im Internet verschickt?', a: 'In kleinen Paketen. Sie werden einzeln verschickt und beim Empfänger wieder zusammengesetzt.'},
    {q: 'Was ist eine IP-Adresse?', a: 'Die Adresse eines Geräts im Internet, damit die Daten den richtigen Weg finden.'},
    {q: 'Wozu braucht man einen Router?', a: 'Er verbindet das Heimnetz (z. B. das WLAN) mit dem Internet.'},
    {q: 'Was ist ein Server?', a: 'Ein Computer, der Inhalte wie Websites, Videos oder Mails für andere bereitstellt.'},
    {q: 'Was ist ein Browser? Nenne ein Beispiel.', a: 'Ein Programm zum Anschauen von Websites, z. B. Safari, Chrome oder Firefox.'},
    {q: 'Was bedeutet «https» am Anfang einer Adresse?', a: 'Die Verbindung ist verschlüsselt. Andere können die Daten unterwegs nicht mitlesen.'},
    {q: 'Was ist die Cloud?', a: 'Speicherplatz auf Servern im Internet. Die Daten liegen nicht auf dem eigenen Gerät.'},
    {q: 'Warum soll man sich gut überlegen, was man ins Internet stellt?', a: 'Weil sich Inhalte kaum mehr ganz löschen lassen und andere sie kopieren und weiterverbreiten können.'}
  ]
},
/* ---------- Kantone ---------- */
{
  id: 'ch-hauptort-kanton', type: 'pairs', subject: 'kantone', title: 'Welcher Kanton gehört zum Hauptort?', level: '5./6. Klasse',
  summary: {sections: [{heading: 'So geht es', points: [
    'Diesmal umgekehrt: Du siehst den Hauptort und schreibst den Kanton dazu.',
    'Kürzel wie «BE» zählen auch.'
  ]}]},
  pairs: [
    P('Altdorf ist der Hauptort von welchem Kanton?', 'Uri', ['UR']),
    P('Sarnen ist der Hauptort von welchem Kanton?', 'Obwalden', ['OW']),
    P('Stans ist der Hauptort von welchem Kanton?', 'Nidwalden', ['NW']),
    P('Liestal ist der Hauptort von welchem Kanton?', 'Basel-Landschaft', ['Baselland', 'Basel-Land', 'BL']),
    P('Herisau ist der Hauptort von welchem Kanton?', 'Appenzell Ausserrhoden', ['Ausserrhoden', 'AR']),
    P('Chur ist der Hauptort von welchem Kanton?', 'Graubünden', ['GR']),
    P('Aarau ist der Hauptort von welchem Kanton?', 'Aargau', ['AG']),
    P('Frauenfeld ist der Hauptort von welchem Kanton?', 'Thurgau', ['TG']),
    P('Bellinzona ist der Hauptort von welchem Kanton?', 'Tessin', ['Ticino', 'TI']),
    P('Lausanne ist der Hauptort von welchem Kanton?', 'Waadt', ['Vaud', 'VD']),
    P('Sitten (Sion) ist der Hauptort von welchem Kanton?', 'Wallis', ['Valais', 'VS']),
    P('Delsberg (Delémont) ist der Hauptort von welchem Kanton?', 'Jura', ['JU']),
    P('Neuenburg ist der Hauptort von welchem Kanton?', 'Neuenburg', ['Neuchâtel', 'NE']),
    P('Schwyz ist der Hauptort von welchem Kanton?', 'Schwyz', ['SZ']),
    P('Glarus ist der Hauptort von welchem Kanton?', 'Glarus', ['GL']),
    P('Appenzell ist der Hauptort von welchem Kanton?', 'Appenzell Innerrhoden', ['Innerrhoden', 'AI']),
    P('Schaffhausen ist der Hauptort von welchem Kanton?', 'Schaffhausen', ['SH']),
    P('Solothurn ist der Hauptort von welchem Kanton?', 'Solothurn', ['SO'])
  ]
},
{
  id: 'ch-orte', type: 'pairs', subject: 'kantone', title: 'Wo liegt das? Orte und Rekorde', level: '5./6. Klasse',
  summary: {sections: [
    {heading: 'Rekorde', points: [
      'Grösster Kanton: Graubünden. Kleinster Kanton: Basel-Stadt.',
      'Am meisten Einwohner: Zürich. Jüngster Kanton: Jura (seit 1979).',
      'Rätoromanisch spricht man im Kanton Graubünden. Italienisch ist die einzige Amtssprache im Tessin.'
    ]},
    {heading: 'Bekannte Orte', points: [
      'Lugano – Tessin · Davos – Graubünden · Zermatt – Wallis · Interlaken und Thun – Bern',
      'Montreux – Waadt · Baden – Aargau · Winterthur – Zürich · Rapperswil – St. Gallen',
      'La Chaux-de-Fonds – Neuenburg · Biel – Bern · Rütli – Uri'
    ]}
  ]},
  pairs: [
    P('Welches ist der grösste Kanton der Schweiz?', 'Graubünden', ['GR']),
    P('Welches ist der kleinste Kanton der Schweiz?', 'Basel-Stadt', ['BS']),
    P('Welcher Kanton hat am meisten Einwohner?', 'Zürich', ['ZH']),
    P('Welches ist der jüngste Kanton (seit 1979)?', 'Jura', ['JU']),
    P('In welchem Kanton spricht man auch Rätoromanisch?', 'Graubünden', ['GR']),
    P('In welchem Kanton ist Italienisch die einzige Amtssprache?', 'Tessin', ['Ticino', 'TI']),
    P('In welchem Kanton liegt Lugano?', 'Tessin', ['Ticino', 'TI']),
    P('In welchem Kanton liegt Davos?', 'Graubünden', ['GR']),
    P('In welchem Kanton liegt Zermatt?', 'Wallis', ['Valais', 'VS']),
    P('In welchem Kanton liegt Interlaken?', 'Bern', ['BE']),
    P('In welchem Kanton liegt Montreux?', 'Waadt', ['Vaud', 'VD']),
    P('In welchem Kanton liegt Baden?', 'Aargau', ['AG']),
    P('In welchem Kanton liegt Winterthur?', 'Zürich', ['ZH']),
    P('In welchem Kanton liegt Rapperswil?', 'St. Gallen', ['Sankt Gallen', 'SG']),
    P('In welchem Kanton liegt La Chaux-de-Fonds?', 'Neuenburg', ['Neuchâtel', 'NE']),
    P('In welchem Kanton liegt Biel?', 'Bern', ['BE']),
    P('In welchem Kanton liegt das Rütli?', 'Uri', ['UR']),
    P('In welchem Kanton liegt Thun?', 'Bern', ['BE'])
  ]
}
);
})();
