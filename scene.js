// Lernano – Landschaft im Alpstein: Foto mit Nebel. Jede richtige Voci-Antwort lässt den Nebel
// an einer Stelle verschwinden. Formen = Ellipsen [x, y, rx, ry] im Foto (1536 × 1024).
const LAND_IMG = 'alpstein.jpg', LAND_W = 1536, LAND_H = 1024;
const LAND_ITEMS = [
  {id:"sun", name:"Sonne", shapes:[[40, 95, 150, 115]]},
  {id:"clouds", name:"Schönwetterwolken", shapes:[[370, 82, 150, 48], [580, 70, 55, 30], [1190, 112, 90, 32]]},
  {id:"peaks", name:"Alpstein-Gipfel", shapes:[[810, 135, 300, 105]]},
  {id:"far", name:"Fernsicht", shapes:[[230, 215, 190, 60]]},
  {id:"saentis", name:"Säntis mit Antenne", shapes:[[1400, 85, 150, 85]]},
  {id:"lake", name:"Seealpsee", shapes:[[770, 440, 300, 58]]},
  {id:"forest", name:"Tannenwald", shapes:[[700, 320, 310, 85], [470, 400, 130, 70]]},
  {id:"cablecar", name:"Schwebebahn", shapes:[[1180, 205, 260, 75], [1490, 150, 40, 70]]},
  {id:"house", name:"Appenzeller Haus", shapes:[[85, 360, 125, 125]]},
  {id:"tree", name:"Bergahorn", shapes:[[220, 300, 95, 115]]},
  {id:"cliffs", name:"Felswände", shapes:[[1440, 260, 110, 100]]},
  {id:"slopes", name:"Alpweiden", shapes:[[1250, 355, 210, 70]]},
  {id:"cow", name:"Kuh mit Glocke", shapes:[[170, 615, 195, 135]]},
  {id:"calf", name:"Kälbchen", shapes:[[365, 625, 72, 72]]},
  {id:"herd", name:"Kühe auf der Weide", shapes:[[405, 530, 75, 42], [540, 575, 65, 45]]},
  {id:"hut", name:"Alphütte mit Käselaiben", shapes:[[1425, 425, 135, 80]]},
  {id:"chalet", name:"Chalets am Hang", shapes:[[1000, 540, 85, 45], [1165, 462, 48, 26]]},
  {id:"bridge", name:"Holzbrücke", shapes:[[1010, 650, 145, 48]]},
  {id:"path", name:"Wanderweg mit Wanderern", shapes:[[1240, 585, 190, 55]]},
  {id:"stream", name:"Bergbach", shapes:[[1290, 880, 270, 145], [1060, 725, 75, 42]]},
  {id:"rocks", name:"Felsbrocken", shapes:[[1340, 680, 70, 40], [790, 765, 70, 35]]},
  {id:"pink", name:"Alpenblumen", shapes:[[640, 800, 110, 65]]},
  {id:"daisies", name:"Margeriten", shapes:[[150, 880, 180, 115]]},
  {id:"gentian", name:"Enzian", shapes:[[490, 905, 125, 85], [1065, 960, 65, 45]]},
  {id:"buttercup", name:"Hahnenfuss", shapes:[[760, 925, 140, 95]]},
  {id:"all", name:"Das ganze Panorama", shapes:[[768, 512, 1100, 800]]}
];
function landscapeSVG(n, setId){
  const SET = LAND_SETS[setId] || LAND_SETS.alpstein, IMG = SET.img, ITEMS = SET.items;
  const u = artUid(), on = Array.isArray(n) ? n : ITEMS.slice(0, n); n = on.length;
  const full = on.some(i=>i.id === 'all');
  const img = (extra) => `<image href="${IMG}" x="0" y="0" width="${LAND_W}" height="${LAND_H}" preserveAspectRatio="xMidYMid slice" ${extra||''}/>`;
  const label = `Deine Landschaft ${SET.name} – ${n} von ${ITEMS.length} Stellen sind sichtbar`;
  if (full) return `<svg viewBox="0 0 ${LAND_W} ${LAND_H}" role="img" aria-label="${label}">${img()}</svg>`;
  const shapes = on.map(i=>i.shapes.map(([x,y,rx,ry])=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#FFFFFF"/>`).join('')).join('');
  return `<svg viewBox="0 0 ${LAND_W} ${LAND_H}" role="img" aria-label="${label}"><defs>
<filter id="${u}fog" filterUnits="userSpaceOnUse" x="0" y="0" width="${LAND_W}" height="${LAND_H}"><feGaussianBlur stdDeviation="9"/><feColorMatrix type="saturate" values="0.2"/><feComponentTransfer><feFuncR type="linear" slope="0.55" intercept="0.42"/><feFuncG type="linear" slope="0.55" intercept="0.43"/><feFuncB type="linear" slope="0.55" intercept="0.46"/></feComponentTransfer></filter>
<filter id="${u}feather" filterUnits="userSpaceOnUse" x="-200" y="-200" width="${LAND_W+400}" height="${LAND_H+400}"><feGaussianBlur stdDeviation="26"/></filter>
<filter id="${u}mist" filterUnits="userSpaceOnUse" x="-400" y="-400" width="${LAND_W+800}" height="${LAND_H+800}"><feGaussianBlur stdDeviation="40"/></filter>
<mask id="${u}m" maskUnits="userSpaceOnUse" x="0" y="0" width="${LAND_W}" height="${LAND_H}"><g filter="url(#${u}feather)">${shapes}</g></mask>
</defs>
${img(`filter="url(#${u}fog)"`)}
<g filter="url(#${u}mist)" opacity="0.55"><ellipse cx="400" cy="420" rx="520" ry="120" fill="#FFFFFF"><animate attributeName="cx" values="300;560;300" dur="38s" repeatCount="indefinite"/></ellipse><ellipse cx="1150" cy="700" rx="560" ry="130" fill="#FFFFFF"><animate attributeName="cx" values="1250;980;1250" dur="44s" repeatCount="indefinite"/></ellipse></g>
${img(`mask="url(#${u}m)"`)}
</svg>`;
}
// Kleines Bild eines einzelnen Details (für Belohnungen)
function landItemIcon(i, setId){
  const SET = LAND_SETS[setId] || LAND_SETS.alpstein;
  const it = SET.items[Math.max(0, Math.min(SET.items.length, i) - 1)];
  const [x, y, rx, ry] = it.shapes[0], r = Math.max(rx, ry) * 0.85;
  return `<svg viewBox="${x - r} ${y - r} ${2*r} ${2*r}" width="48" height="48" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="${SET.img}" x="0" y="0" width="${LAND_W}" height="${LAND_H}"/></svg>`;
}

/* Weitere Landschaften (Fotos von den Eltern). In jeder versteckt sich Mary. */
const LAND_SETS = {
  alpstein: {name:'Alpstein', img:'alpstein.jpg', prefix:'land:', base:6, items:LAND_ITEMS},
  stadt: {name:'Stadt', img:'land-stadt.jpg', prefix:'land:stadt:', base:8, items:[
    {id:"sky", name:"Himmel und Wolken", shapes:[[800, 70, 260, 80], [1000, 30, 120, 40]]},
    {id:"cathedral", name:"Kathedrale", shapes:[[600, 230, 140, 230]]},
    {id:"hill", name:"Hügel mit Häusern", shapes:[[330, 150, 140, 110], [820, 200, 90, 90]]},
    {id:"oldtown", name:"Altstadthäuser", shapes:[[420, 370, 130, 100], [800, 400, 70, 110]]},
    {id:"lion", name:"Schild «Goldener Löwe»", shapes:[[230, 220, 60, 80]]},
    {id:"mural", name:"Wandmalerei", shapes:[[115, 300, 60, 95], [110, 160, 60, 50]]},
    {id:"flag", name:"Schweizer Fahne", shapes:[[205, 395, 35, 55]]},
    {id:"fountain", name:"Brunnen mit Statue", shapes:[[615, 480, 80, 200]]},
    {id:"oriel", name:"Bemalter Erker", shapes:[[1165, 310, 135, 240]]},
    {id:"booksign", name:"Bücher-Schild", shapes:[[985, 270, 80, 95]]},
    {id:"cat", name:"Katze im Fenster", shapes:[[1440, 235, 60, 45]]},
    {id:"street", name:"Gallusgasse", shapes:[[1495, 372, 55, 30], [1340, 140, 70, 110]]},
    {id:"bookshop", name:"Buchhandlung", shapes:[[1350, 590, 120, 150]]},
    {id:"umbrellas", name:"Café-Schirme", shapes:[[340, 560, 130, 45], [760, 565, 90, 35]]},
    {id:"people", name:"Leute auf dem Platz", shapes:[[780, 720, 90, 120], [470, 720, 80, 100]]},
    {id:"veggies", name:"Gemüsestand", shapes:[[150, 730, 125, 90]]},
    {id:"cheese", name:"Appenzeller Käse", shapes:[[120, 860, 130, 85], [310, 890, 110, 70]]},
    {id:"chalk", name:"Tafel «Aus der Region»", shapes:[[505, 940, 90, 90]]},
    {id:"flowers", name:"Sonnenblumen und Hortensien", shapes:[[1060, 840, 160, 100], [960, 760, 70, 60]]},
    {id:"happy", name:"Tafel «Blumen machen glücklich»", shapes:[[1210, 885, 65, 80]]},
    {id:"bike", name:"Velo mit Korb", shapes:[[1445, 880, 100, 145]]},
    {id:"cobbles", name:"Kopfsteinpflaster", shapes:[[830, 930, 120, 95]]},
    {id:"mary", name:"Mary in der Buchhandlung", shapes:[[1210, 700, 50, 90]]},
    {id:"all", name:"Die ganze Stadt", shapes:[[768, 512, 1100, 800]]}
  ]},
  dschungel: {name:'Dschungel', img:'land-dschungel.jpg', prefix:'land:dschungel:', base:10, items:[
    {id:"peak", name:"Berggipfel", shapes:[[1080, 60, 180, 70]]},
    {id:"temples", name:"Tempeltürme", shapes:[[1040, 180, 170, 110]]},
    {id:"parrot", name:"Papagei", shapes:[[130, 130, 70, 110]]},
    {id:"monkey", name:"Äffchen auf dem Tor", shapes:[[375, 55, 55, 50]]},
    {id:"monkey2", name:"Affe am Felsen", shapes:[[1465, 125, 55, 55]]},
    {id:"toucan", name:"Tukan", shapes:[[1345, 200, 60, 40]]},
    {id:"bluefly", name:"Blauer Schmetterling", shapes:[[85, 735, 60, 45], [1232, 242, 30, 22]]},
    {id:"orchids", name:"Orchideen", shapes:[[255, 290, 60, 110], [320, 530, 40, 35]]},
    {id:"statue", name:"Steinfigur", shapes:[[445, 300, 55, 105]]},
    {id:"waterfall", name:"Wasserfälle", shapes:[[1100, 330, 80, 110], [985, 310, 45, 60]]},
    {id:"bridge", name:"Hängebrücke", shapes:[[1100, 480, 190, 55]]},
    {id:"cascade", name:"Kaskade", shapes:[[1045, 630, 110, 80]]},
    {id:"hut", name:"Zeltlager am Fluss", shapes:[[1320, 620, 95, 80], [1345, 425, 45, 30]]},
    {id:"jaguar", name:"Jaguar", shapes:[[225, 660, 115, 75]]},
    {id:"heron", name:"Reiher", shapes:[[990, 775, 40, 50]]},
    {id:"boat", name:"Boot mit Entdeckern", shapes:[[1200, 780, 95, 50]]},
    {id:"river", name:"Türkiser Fluss", shapes:[[1280, 900, 130, 90], [1090, 720, 90, 30]]},
    {id:"turtle", name:"Schildkröte", shapes:[[1070, 895, 50, 30]]},
    {id:"frog", name:"Laubfrosch", shapes:[[90, 835, 50, 35]]},
    {id:"orangefly", name:"Oranger Schmetterling", shapes:[[220, 930, 40, 35]]},
    {id:"heliconia", name:"Rote Heliconia", shapes:[[410, 850, 70, 110], [675, 520, 40, 40]]},
    {id:"stairs", name:"Alte Steintreppe", shapes:[[620, 680, 110, 140]]},
    {id:"face", name:"Steingesicht", shapes:[[1475, 470, 60, 120]]},
    {id:"mary", name:"Mary auf der Treppe", shapes:[[517, 465, 45, 95]]},
    {id:"all", name:"Der ganze Dschungel", shapes:[[768, 512, 1100, 800]]}
  ]},
  wueste: {name:'Wüste', img:'land-wueste.jpg', prefix:'land:wueste:', base:12, items:[
    {id:"sun", name:"Sonnenuntergang", shapes:[[1060, 80, 170, 80]]},
    {id:"birds", name:"Vogelschwarm", shapes:[[785, 70, 60, 30]]},
    {id:"petra", name:"Felsentempel", shapes:[[310, 90, 140, 85]]},
    {id:"dunes", name:"Sanddünen", shapes:[[870, 160, 230, 60]]},
    {id:"columns", name:"Alte Säulen", shapes:[[590, 150, 50, 30], [755, 200, 75, 40]]},
    {id:"castle", name:"Wüstenburg", shapes:[[1385, 60, 120, 70]]},
    {id:"oasis", name:"Oase", shapes:[[930, 330, 190, 80]]},
    {id:"palms", name:"Palmen", shapes:[[140, 160, 140, 170], [1355, 200, 70, 80]]},
    {id:"wheel", name:"Wasserrad", shapes:[[630, 360, 50, 50]]},
    {id:"bridge", name:"Kleine Brücke", shapes:[[800, 380, 50, 25]]},
    {id:"tower", name:"Lehmturm", shapes:[[1185, 290, 60, 110], [410, 350, 40, 60]]},
    {id:"village", name:"Lehmhäuser", shapes:[[160, 330, 130, 80], [470, 450, 110, 50]]},
    {id:"carpet", name:"Teppich am Tor", shapes:[[340, 540, 50, 50], [1470, 320, 40, 45]]},
    {id:"cat", name:"Katze auf dem Dach", shapes:[[1288, 430, 40, 25]]},
    {id:"camels", name:"Kamele", shapes:[[510, 745, 110, 70]]},
    {id:"market", name:"Basar", shapes:[[700, 640, 150, 90]]},
    {id:"awning", name:"Sonnensegel", shapes:[[1040, 545, 110, 45], [1320, 520, 160, 40]]},
    {id:"baskets", name:"Körbe", shapes:[[1135, 610, 70, 40]]},
    {id:"spices", name:"Gewürze", shapes:[[1300, 800, 140, 70], [1420, 780, 50, 40]]},
    {id:"jars", name:"Tonkrüge", shapes:[[1020, 900, 90, 95]]},
    {id:"lantern", name:"Laterne", shapes:[[285, 820, 50, 70], [45, 870, 35, 40]]},
    {id:"pillows", name:"Teppiche und Kissen", shapes:[[440, 870, 110, 65], [60, 950, 90, 60]]},
    {id:"merchant", name:"Händler", shapes:[[1180, 760, 50, 80], [845, 780, 45, 90]]},
    {id:"mary", name:"Mary im Basar", shapes:[[1328, 685, 45, 95]]},
    {id:"all", name:"Die ganze Wüste", shapes:[[768, 512, 1100, 800]]}
  ]}
};
