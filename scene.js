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
function landscapeSVG(n){
  const u = artUid(), on = Array.isArray(n) ? n : LAND_ITEMS.slice(0, n); n = on.length;
  const full = on.some(i=>i.id === 'all');
  const img = (extra) => `<image href="${LAND_IMG}" x="0" y="0" width="${LAND_W}" height="${LAND_H}" preserveAspectRatio="xMidYMid slice" ${extra||''}/>`;
  const label = `Deine Landschaft im Alpstein – ${n} von ${LAND_ITEMS.length} Stellen sind sichtbar`;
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
function landItemIcon(i){
  const it = LAND_ITEMS[Math.max(0, Math.min(LAND_ITEMS.length, i) - 1)];
  const [x, y, rx, ry] = it.shapes[0], r = Math.max(rx, ry) * 0.85;
  return `<svg viewBox="${x - r} ${y - r} ${2*r} ${2*r}" width="48" height="48" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="${LAND_IMG}" x="0" y="0" width="${LAND_W}" height="${LAND_H}"/></svg>`;
}
