/* Lernano – Mein Zimmer: Raum, Möbel und Pflanzen (SVG, Ursprung jeweils unten in der Mitte) */
const ROOM_W = 400, ROOM_H = 300, ROOM_FLOOR = 178;
const lg = (id, stops, x2='0', y2='1', x1='0', y1='0') => `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(([o,c,op])=>`<stop offset="${o}" stop-color="${c}"${op!=null?` stop-opacity="${op}"`:''}/>`).join('')}</linearGradient>`;
const rg = (id, stops, cx='0.5', cy='0.5', r='0.5', fx, fy) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}"${fx?` fx="${fx}" fy="${fy}"`:''}>${stops.map(([o,c,op])=>`<stop offset="${o}" stop-color="${c}"${op!=null?` stop-opacity="${op}"`:''}/>`).join('')}</radialGradient>`;
const shadow = (w, op=0.32) => `<ellipse cx="0" cy="0" rx="${w/2}" ry="${Math.max(3, w*0.07)}" fill="#2A1A10" opacity="${op}" filter="url(#roomBlur)"/>`;

const ROOM_ITEMS = [
  {id:'monstera', h:105, name:'Monstera', place:'floor', w:46, svg:u=>{
    const leaf = (x,y,r,s,c) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0 C-14 -6 -20 -22 -12 -34 C-6 -42 6 -42 12 -34 C20 -22 14 -6 0 0 Z" fill="url(#${u}lf${c})"/><path d="M0 -2 L0 -36" stroke="#2E6B2A" stroke-width="1.2"/><path d="M-11 -14 L-4 -16 M-13 -24 L-4 -24 M11 -14 L4 -16 M13 -24 L4 -24" stroke="#F2F0E6" stroke-width="2.2" stroke-linecap="round" opacity="0.9"/></g>`;
    return `<defs>${lg(u+'lf0',[[0,'#4FA24A'],[1,'#1F5E22']],'1','1')}${lg(u+'lf1',[[0,'#3E8E3B'],[1,'#174C1A']],'1','1')}${lg(u+'pot',[[0,'#E9D8C4'],[0.5,'#F7EEE3'],[1,'#BFA88E']],'1','0')}</defs>
    ${shadow(40)}<path d="M-16 -32 L16 -32 L13 -1 Q0 2 -13 -1 Z" fill="url(#${u}pot)"/><rect x="-17" y="-35" width="34" height="5" rx="2" fill="#D9C6AF"/>
    <path d="M0 -34 Q-4 -50 -10 -60 M0 -34 Q4 -55 12 -64 M0 -34 Q-1 -60 0 -78 M0 -34 Q8 -44 20 -48 M0 -34 Q-10 -40 -22 -42" stroke="#3A6B2E" stroke-width="2" fill="none"/>
    ${leaf(-22,-42,-70,0.85,0)}${leaf(20,-48,65,0.9,1)}${leaf(-10,-60,-25,0.95,1)}${leaf(12,-64,25,1,0)}${leaf(0,-78,0,0.9,0)}`; }},
  {id:'sofa', h:72, name:'Samtsofa', place:'floor', w:120, svg:u=>`<defs>${lg(u+'v',[[0,'#3FA7A0'],[1,'#1B6460']])}${lg(u+'vs',[[0,'#2F8F89'],[1,'#134C49']])}${lg(u+'leg',[[0,'#C08B55'],[1,'#7A5030']],'1','0')}</defs>
    ${shadow(118,0.35)}<rect x="-52" y="-8" width="4" height="8" fill="url(#${u}leg)"/><rect x="48" y="-8" width="4" height="8" fill="url(#${u}leg)"/>
    <path d="M-54 -62 Q-54 -70 -46 -70 L46 -70 Q54 -70 54 -62 L54 -30 L-54 -30 Z" fill="url(#${u}vs)"/>
    <path d="M-58 -10 L58 -10 L58 -34 Q58 -38 54 -38 L-54 -38 Q-58 -38 -58 -34 Z" fill="url(#${u}v)"/>
    <rect x="-50" y="-44" width="49" height="12" rx="5" fill="url(#${u}v)"/><rect x="1" y="-44" width="49" height="12" rx="5" fill="url(#${u}v)"/>
    <path d="M-62 -46 Q-62 -52 -56 -52 Q-50 -52 -50 -46 L-50 -10 L-62 -10 Z" fill="url(#${u}vs)"/><path d="M62 -46 Q62 -52 56 -52 Q50 -52 50 -46 L50 -10 L62 -10 Z" fill="url(#${u}vs)"/>
    <rect x="-40" y="-60" width="22" height="18" rx="5" fill="#F2C14E" transform="rotate(-8 -29 -51)"/><rect x="20" y="-60" width="22" height="18" rx="5" fill="#F7A8C4" transform="rotate(8 31 -51)"/>
    <path d="M-48 -42 Q-26 -40 -3 -42 M3 -42 Q26 -40 48 -42" stroke="#9FE3DC" stroke-width="1.2" opacity="0.5" fill="none"/>`},
  {id:'rug', h:34, name:'Runder Teppich', place:'floor', layer:0, w:130, svg:u=>`<defs>${rg(u+'r',[[0,'#F6E7D3'],[0.55,'#EBCFB0'],[0.6,'#C9796A'],[0.68,'#EBCFB0'],[0.9,'#E2BF9B'],[0.95,'#B5604F'],[1,'#B5604F']])}</defs>
    <ellipse cx="0" cy="-14" rx="65" ry="17" fill="url(#${u}r)"/><ellipse cx="0" cy="-14" rx="40" ry="10" fill="none" stroke="#C9796A" stroke-width="1" stroke-dasharray="3 3" opacity="0.6"/>`},
  {id:'picture', h:56, name:'Bergbild', place:'wall', w:70, svg:u=>`<defs>${lg(u+'sk',[[0,'#8EC5F0'],[1,'#EAF4FB']])}${lg(u+'fr',[[0,'#D8A86A'],[0.5,'#F3D59E'],[1,'#9C6B36']],'1','1')}</defs>
    <rect x="-36" y="-50" width="72" height="52" rx="2" fill="#000" opacity="0.18" transform="translate(2 3)"/>
    <rect x="-36" y="-50" width="72" height="52" rx="2" fill="url(#${u}fr)"/><rect x="-30" y="-44" width="60" height="40" fill="url(#${u}sk)"/>
    <path d="M-30 -4 L-14 -26 L-6 -16 L6 -34 L20 -14 L30 -22 L30 -4 Z" fill="#6E7F95"/><path d="M6 -34 L1 -27 L6 -28 L10 -25 Z M-14 -26 L-17 -22 L-12 -23 Z" fill="#FFFFFF"/>
    <path d="M-30 -4 L-30 -10 Q-10 -16 10 -10 Q22 -8 30 -12 L30 -4 Z" fill="#5E9A4C"/>`},
  {id:'desk', h:76, name:'Schreibtisch', place:'floor', w:96, svg:u=>`<defs>${lg(u+'w',[[0,'#E7C9A0'],[1,'#B98B5C']])}${lg(u+'wd',[[0,'#C9A274'],[1,'#8F6640']],'1','0')}</defs>
    ${shadow(94)}<rect x="-46" y="-48" width="4" height="48" fill="url(#${u}wd)"/><rect x="42" y="-48" width="4" height="48" fill="url(#${u}wd)"/>
    <rect x="16" y="-46" width="28" height="34" rx="1.5" fill="url(#${u}w)"/><rect x="18" y="-42" width="24" height="10" rx="1" fill="#D9B88E"/><rect x="18" y="-28" width="24" height="12" rx="1" fill="#D9B88E"/><circle cx="30" cy="-37" r="1.4" fill="#7A5030"/><circle cx="30" cy="-22" r="1.4" fill="#7A5030"/>
    <rect x="-50" y="-53" width="100" height="6" rx="1.5" fill="url(#${u}w)"/>
    <path d="M-38 -53 L-30 -72 M-30 -72 L-20 -66" stroke="#333" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-24 -70 L-12 -62 L-18 -58 Z" fill="#F5C842"/><ellipse cx="-38" cy="-53" rx="6" ry="1.6" fill="#333"/>
    <rect x="-6" y="-70" width="34" height="17" rx="1.5" fill="#2B2F38"/><rect x="-4" y="-68" width="30" height="13" fill="#7FB7E6"/><path d="M-4 -55 L26 -68 L26 -55 Z" fill="#A9D2F2" opacity="0.6"/><rect x="5" y="-55" width="12" height="2" fill="#2B2F38"/>
    <rect x="-24" y="-58" width="16" height="5" rx="1" fill="#E85C7A"/><rect x="-22" y="-62" width="13" height="4" rx="1" fill="#4A7BD0"/>`},
  {id:'floorlamp', h:160, name:'Stehlampe', place:'floor', w:30, svg:u=>`<defs>${lg(u+'sh',[[0,'#FFF4D6'],[1,'#F2D49A']])}${rg(u+'gl',[[0,'#FFF3C8',0.85],[1,'#FFF3C8',0]])}</defs>
    ${shadow(26)}<ellipse cx="0" cy="-3" rx="12" ry="3" fill="#2F2F33"/><rect x="-1.5" y="-118" width="3" height="116" fill="#3A3A40"/>
    <circle cx="0" cy="-122" r="34" fill="url(#${u}gl)"/><path d="M-16 -112 L16 -112 L10 -138 L-10 -138 Z" fill="url(#${u}sh)" stroke="#D9B878" stroke-width="0.8"/>`},
  {id:'beanbag', h:56, name:'Sitzsack', place:'floor', w:64, svg:u=>`<defs>${rg(u+'b',[[0,'#FF9BC2'],[0.7,'#E0438E'],[1,'#A61F60']],'0.4','0.35','0.7')}</defs>
    ${shadow(64)}<path d="M-32 -6 C-38 -30 -22 -52 0 -52 C22 -52 38 -30 32 -6 Q0 4 -32 -6 Z" fill="url(#${u}b)"/><path d="M-20 -22 Q0 -12 20 -22" stroke="#B82A6E" stroke-width="2" fill="none" opacity="0.6"/><path d="M-14 -44 Q-6 -48 2 -46" stroke="#FFD0E3" stroke-width="2.5" fill="none" opacity="0.7" stroke-linecap="round"/>`},
  {id:'bed', h:104, name:'Kuschelbett', place:'floor', w:140, svg:u=>`<defs>${lg(u+'fr',[[0,'#F2E6D8'],[1,'#CDB69B']])}${lg(u+'bl',[[0,'#B9A6E8'],[1,'#7A63C2']])}${lg(u+'sh',[[0,'#FFFFFF'],[1,'#E3E6EE']])}</defs>
    ${shadow(140,0.35)}<rect x="-68" y="-86" width="10" height="86" rx="3" fill="url(#${u}fr)"/><path d="M-66 -86 Q-66 -100 -52 -100 L-40 -100 Q-30 -100 -30 -88 L-30 -40 L-66 -40 Z" fill="url(#${u}fr)"/>
    <rect x="-66" y="-36" width="134" height="26" rx="4" fill="url(#${u}fr)"/><rect x="62" y="-48" width="8" height="48" rx="3" fill="url(#${u}fr)"/>
    <rect x="-64" y="-50" width="130" height="16" rx="6" fill="url(#${u}sh)"/>
    <rect x="-60" y="-66" width="34" height="18" rx="8" fill="#FFFFFF" stroke="#E3E6EE"/><rect x="-50" y="-62" width="22" height="14" rx="6" fill="#F7C6D9"/>
    <path d="M-28 -52 Q20 -60 66 -50 L66 -34 L-30 -34 Z" fill="url(#${u}bl)"/><path d="M-18 -50 Q20 -56 60 -48" stroke="#D8CCF7" stroke-width="1.5" fill="none" opacity="0.6"/>
    <rect x="-62" y="-10" width="5" height="10" fill="#A88B6A"/><rect x="62" y="-10" width="5" height="10" fill="#A88B6A"/>`},
  {id:'bookshelf', h:126, name:'Bücherregal', place:'floor', w:64, svg:u=>{
    const cols = ['#C0392B','#2E86C1','#F1C40F','#27AE60','#8E44AD','#E67E22','#16A085','#D35400','#2C3E50','#E84393'];
    const row = (y, n, seed) => Array.from({length:n}, (_, i) => { const h = 14 + ((i*7+seed)%5)*1.6, w = 4 + ((i+seed)%3); const x = -26 + i*5.6; return `<rect x="${x}" y="${y-h}" width="${w}" height="${h}" rx="0.6" fill="${cols[(i+seed)%cols.length]}"/>`; }).join('');
    return `<defs>${lg(u+'w',[[0,'#D9B48A'],[1,'#9C7048']],'1','0')}</defs>${shadow(62)}
    <rect x="-31" y="-122" width="62" height="122" rx="2" fill="url(#${u}w)"/><rect x="-27" y="-118" width="54" height="114" fill="#6E4A2C"/>
    ${[-88,-58,-30].map(y=>`<rect x="-28" y="${y}" width="56" height="3.5" fill="url(#${u}w)"/>`).join('')}
    ${row(-88, 9, 1)}${row(-58, 8, 4)}${row(-30, 9, 7)}<path d="M-25 -4 L-10 -4 L-10 -16 Q-17 -22 -25 -16 Z" fill="#4FA24A"/><rect x="2" y="-118" width="22" height="26" fill="none"/><circle cx="12" cy="-102" r="7" fill="#F4F1EA" stroke="#B9AFA0"/><path d="M12 -102 L12 -106 M12 -102 L15 -101" stroke="#333" stroke-width="0.9"/>`; }},
  {id:'lights', h:52, name:'Lichterkette', place:'wall', w:120, svg:u=>`<defs>${rg(u+'g',[[0,'#FFF6C8'],[0.4,'#FFE07A'],[1,'#FFE07A',0]])}</defs>
    <path d="M-60 -40 Q-30 -22 0 -32 Q30 -22 60 -40" stroke="#4A4A4A" stroke-width="1" fill="none"/>
    ${[-54,-42,-30,-18,-6,6,18,30,42,54].map((x,i)=>{ const y = x < 0 ? -40 + 18*Math.sin((x+60)/60*Math.PI) - 2 : -40 + 18*Math.sin((x)/60*Math.PI) - 2; return `<circle cx="${x}" cy="${y.toFixed(1)}" r="7" fill="url(#${u}g)"><animate attributeName="opacity" values="1;0.55;1" dur="${2 + (i%3)*0.7}s" repeatCount="indefinite"/></circle><circle cx="${x}" cy="${y.toFixed(1)}" r="1.8" fill="#FFF8DC"/>`; }).join('')}`},
  {id:'teddy', h:52, name:'Teddybär', place:'floor', w:34, svg:u=>`<defs>${rg(u+'f',[[0,'#D9A56B'],[1,'#94602F']],'0.4','0.35','0.7')}</defs>
    ${shadow(32)}<ellipse cx="0" cy="-14" rx="13" ry="14" fill="url(#${u}f)"/><ellipse cx="-11" cy="-5" rx="6" ry="5" fill="url(#${u}f)"/><ellipse cx="11" cy="-5" rx="6" ry="5" fill="url(#${u}f)"/>
    <ellipse cx="-13" cy="-18" rx="4.5" ry="7" fill="url(#${u}f)" transform="rotate(25 -13 -18)"/><ellipse cx="13" cy="-18" rx="4.5" ry="7" fill="url(#${u}f)" transform="rotate(-25 13 -18)"/>
    <ellipse cx="0" cy="-12" rx="7" ry="8" fill="#E8C49A"/><circle cx="0" cy="-36" r="11" fill="url(#${u}f)"/><circle cx="-9" cy="-45" r="4.5" fill="url(#${u}f)"/><circle cx="9" cy="-45" r="4.5" fill="url(#${u}f)"/>
    <circle cx="-9" cy="-45" r="2.2" fill="#E8C49A"/><circle cx="9" cy="-45" r="2.2" fill="#E8C49A"/><ellipse cx="0" cy="-32" rx="5" ry="4" fill="#E8C49A"/><ellipse cx="0" cy="-34" rx="2" ry="1.4" fill="#3A2418"/>
    <circle cx="-4" cy="-39" r="1.5" fill="#1E120C"/><circle cx="4" cy="-39" r="1.5" fill="#1E120C"/><path d="M-4 -25 L0 -22 L4 -25" fill="#E0438E"/>`},
  {id:'cactus', h:54, name:'Kaktus', place:'floor', w:22, svg:u=>`<defs>${lg(u+'c',[[0,'#6DBE5B'],[1,'#2E7D32']],'1','0')}</defs>
    ${shadow(20)}<path d="M-9 -16 L9 -16 L7 0 L-7 0 Z" fill="#C8643C"/><rect x="-10" y="-18" width="20" height="4" rx="1.5" fill="#D9774D"/>
    <rect x="-5" y="-48" width="10" height="32" rx="5" fill="url(#${u}c)"/><path d="M-5 -30 Q-13 -30 -13 -38 L-13 -42 Q-13 -45 -10 -45 Q-8 -45 -8 -42 L-8 -36 Q-8 -34 -5 -34 Z" fill="url(#${u}c)"/><path d="M5 -26 Q12 -26 12 -33 L12 -36 Q12 -39 9.5 -39 Q7 -39 7 -36 L7 -31 Q7 -30 5 -30 Z" fill="url(#${u}c)"/>
    <circle cx="0" cy="-49" r="3" fill="#F48FB1"/><path d="M-2 -40 l-2 -1 M2 -34 l2 -1 M-2 -26 l-2 -1 M2 -20 l2 -1" stroke="#E8F5D0" stroke-width="0.7"/>`},
  {id:'guitar', h:100, name:'Gitarre', place:'floor', w:30, svg:u=>`<defs>${rg(u+'g',[[0,'#F5C77E'],[0.7,'#D08A3C'],[1,'#8A4F1C']],'0.45','0.4','0.65')}</defs>
    ${shadow(26)}<g transform="rotate(-12 0 -10)"><ellipse cx="0" cy="-16" rx="13" ry="14" fill="url(#${u}g)"/><ellipse cx="0" cy="-36" rx="10" ry="10" fill="url(#${u}g)"/><circle cx="0" cy="-30" r="4.5" fill="#3A2210"/>
    <rect x="-2.2" y="-84" width="4.4" height="52" fill="#5A3818"/><rect x="-3.5" y="-94" width="7" height="11" rx="1.5" fill="#3A2210"/><rect x="-5" y="-14" width="10" height="2.5" fill="#3A2210"/>
    <path d="M-1.2 -90 V-13 M0 -90 V-13 M1.2 -90 V-13" stroke="#EEE" stroke-width="0.35"/></g>`},
  {id:'clock', h:40, name:'Wanduhr', place:'wall', w:36, svg:u=>`<defs>${rg(u+'c',[[0,'#FFFFFF'],[1,'#E6E2DA']])}</defs>
    <circle cx="2" cy="-16" r="17" fill="#000" opacity="0.15"/><circle cx="0" cy="-18" r="17" fill="#2F2F33"/><circle cx="0" cy="-18" r="14.5" fill="url(#${u}c)"/>
    ${Array.from({length:12},(_,i)=>{ const a=i*30*Math.PI/180; return `<line x1="${(12*Math.sin(a)).toFixed(1)}" y1="${(-18-12*Math.cos(a)).toFixed(1)}" x2="${(13.6*Math.sin(a)).toFixed(1)}" y2="${(-18-13.6*Math.cos(a)).toFixed(1)}" stroke="#333" stroke-width="${i%3?0.6:1.2}"/>`; }).join('')}
    <g><animateTransform attributeName="transform" type="rotate" from="0 0 -18" to="360 0 -18" dur="60s" repeatCount="indefinite"/><line x1="0" y1="-18" x2="0" y2="-30" stroke="#E0438E" stroke-width="0.7"/></g>
    <line x1="0" y1="-18" x2="6" y2="-22" stroke="#333" stroke-width="1.6" stroke-linecap="round"/><line x1="0" y1="-18" x2="-2" y2="-28" stroke="#333" stroke-width="1.1" stroke-linecap="round"/><circle cx="0" cy="-18" r="1.4" fill="#333"/>`},
  {id:'dresser', h:98, name:'Kommode', place:'floor', w:76, svg:u=>`<defs>${lg(u+'w',[[0,'#FFFFFF'],[1,'#DCD6CC']])}</defs>
    ${shadow(74)}<rect x="-37" y="-60" width="74" height="54" rx="2" fill="url(#${u}w)" stroke="#CFC7BA"/>
    ${[-56,-38,-20].map(y=>`<rect x="-33" y="${y}" width="66" height="15" rx="1.5" fill="#F7F4EE" stroke="#D8D0C2"/><rect x="-6" y="${y+6}" width="12" height="2.4" rx="1.2" fill="#C8A35A"/>`).join('')}
    <rect x="-34" y="-6" width="4" height="6" fill="#B8A88F"/><rect x="30" y="-6" width="4" height="6" fill="#B8A88F"/>
    <path d="M10 -60 L10 -76 Q16 -82 22 -76 L22 -60 Z" fill="#9FD3E6" opacity="0.8"/><path d="M16 -76 Q12 -88 6 -92 M16 -76 Q20 -90 26 -94" stroke="#3E8E3B" stroke-width="1.2" fill="none"/><circle cx="6" cy="-92" r="3" fill="#F7A8C4"/><circle cx="26" cy="-94" r="3" fill="#FFD86B"/>
    <rect x="-28" y="-68" width="20" height="8" rx="1" fill="#E85C7A"/><rect x="-26" y="-73" width="16" height="5" rx="1" fill="#4A7BD0"/>`}
];

// Reihenfolge der Belohnungen für geschaffte Teile: Kleider und Möbel gemischt
const STAR_REWARDS = ['look-o3','monstera','sofa','rug','look-o2','picture','desk','floorlamp','beanbag','look-o1','bed','bookshelf','lights','teddy','cactus','guitar','clock','dresser'];

function roomItem(id){ return ROOM_ITEMS.find(r=>r.id===id); }
// Raum-Hintergrund: Wand mit Fenster, Sockelleiste, Holzboden
function roomBaseSVG(u){
  const planks = Array.from({length:14}, (_, i) => { const x0 = -60 + i*40, x1 = (x0 - 200)*0.62 + 200; return `<line x1="${x1.toFixed(1)}" y1="${ROOM_FLOOR}" x2="${x0}" y2="${ROOM_H}" stroke="#9C6B3E" stroke-width="0.8" opacity="0.55"/>`; }).join('');
  const seams = [196, 218, 246, 280].map(y=>`<line x1="0" y1="${y}" x2="${ROOM_W}" y2="${y}" stroke="#9C6B3E" stroke-width="0.6" opacity="0.35"/>`).join('');
  return `<defs>
    ${lg(u+'wall',[[0,'#F6EFE6'],[1,'#E9DDCF']])}${lg(u+'floor',[[0,'#C99866'],[1,'#A9743F']])}
    ${lg(u+'sky',[[0,'#7DB7EA'],[1,'#DDEFFC']])}${lg(u+'light',[[0,'#FFF5D6',0.55],[1,'#FFF5D6',0]],'0.6','1','0.4','0')}
    <pattern id="${u}wp" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="1.3" fill="#D9C7B4" opacity="0.6"/><circle cx="0" cy="0" r="1.3" fill="#D9C7B4" opacity="0.6"/><circle cx="24" cy="24" r="1.3" fill="#D9C7B4" opacity="0.6"/></pattern>
    <filter id="roomBlur" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="2.2"/></filter>
  </defs>
  <rect width="${ROOM_W}" height="${ROOM_FLOOR}" fill="url(#${u}wall)"/><rect width="${ROOM_W}" height="${ROOM_FLOOR}" fill="url(#${u}wp)"/>
  <g transform="translate(250 28)"><rect x="-4" y="-4" width="98" height="92" rx="3" fill="#FFFFFF" stroke="#D8CFC3"/><rect x="0" y="0" width="90" height="84" fill="url(#${u}sky)"/>
    <path d="M0 62 Q20 50 40 58 Q62 44 90 54 L90 84 L0 84 Z" fill="#7FB069"/><path d="M0 70 Q30 62 60 70 Q76 66 90 70 L90 84 L0 84 Z" fill="#5E9A4C"/>
    <path d="M14 22 q6 -6 12 0 q6 -3 9 2 q-10 3 -21 -2" fill="#FFFFFF" opacity="0.9"/><circle cx="72" cy="18" r="7" fill="#FFE68A"/>
    <rect x="43" y="0" width="4" height="84" fill="#FFFFFF"/><rect x="0" y="40" width="90" height="4" fill="#FFFFFF"/>
    <path d="M-10 -8 Q-4 40 -12 96 L6 96 Q-2 40 4 -8 Z" fill="#F7A8C4" opacity="0.9"/><path d="M100 -8 Q94 40 102 96 L84 96 Q92 40 86 -8 Z" fill="#F7A8C4" opacity="0.9"/>
    <rect x="-14" y="-10" width="118" height="4" rx="2" fill="#B98B5C"/><rect x="-8" y="88" width="106" height="5" rx="1.5" fill="#FFFFFF" stroke="#D8CFC3"/></g>
  <path d="M250 112 L340 112 L300 ${ROOM_FLOOR} L180 ${ROOM_FLOOR} Z" fill="url(#${u}light)" opacity="0.5"/>
  <rect y="${ROOM_FLOOR}" width="${ROOM_W}" height="${ROOM_H-ROOM_FLOOR}" fill="url(#${u}floor)"/>${planks}${seams}
  <path d="M260 ${ROOM_FLOOR+4} L350 ${ROOM_FLOOR+4} L330 ${ROOM_H} L200 ${ROOM_H} Z" fill="#FFF5D6" opacity="0.12"/>
  <rect y="${ROOM_FLOOR-7}" width="${ROOM_W}" height="8" fill="#FFFFFF"/><rect y="${ROOM_FLOOR}" width="${ROOM_W}" height="2" fill="#000" opacity="0.12"/>`;
}
// Perspektive: weiter hinten (oben) kleiner
function roomScale(it, y){ return it.place === 'wall' ? 1 : 0.72 + 0.5 * Math.max(0, Math.min(1, (y - ROOM_FLOOR) / (ROOM_H - ROOM_FLOOR))); }
function roomDefaultPos(id){
  const P = {monstera:[60,232], sofa:[170,262], rug:[200,268], picture:[110,100], desk:[330,236], floorlamp:[28,214], beanbag:[250,290], bed:[95,206],
             bookshelf:[372,206], lights:[120,42], teddy:[205,288], cactus:[338,183], guitar:[300,292], clock:[200,62], dresser:[214,200]};
  return P[id] || [200, 240];
}
function roomSVG(items, opts={}){
  const u = 'rm' + Math.random().toString(36).slice(2, 7);
  const list = Object.entries(items || {}).filter(([id])=>roomItem(id)).map(([id, p])=>({id, it:roomItem(id), x:p.x, y:p.y}));
  list.sort((a, b) => ((a.it.layer ?? 1) - (b.it.layer ?? 1)) || ((a.it.place === 'wall') === (b.it.place === 'wall') ? a.y - b.y : (a.it.place === 'wall' ? -1 : 1)));
  return `<svg viewBox="0 0 ${ROOM_W} ${ROOM_H}" ${opts.attrs || ''}>${roomBaseSVG(u)}${list.map(({id, it, x, y})=>`<g class="ritem${opts.sel === id ? ' sel' : ''}" data-rid="${id}" transform="translate(${x} ${y}) scale(${roomScale(it, y).toFixed(3)})">${it.svg(u + id)}</g>`).join('')}</svg>`;
}
function roomIcon(id){
  const it = roomItem(id), u = 'ri' + id + Math.random().toString(36).slice(2, 6);
  const w = it.w, h = it.h, m = Math.max(w, h) + 8;
  return `<svg viewBox="${-m/2} ${-(h + (m - h)/2) + 3} ${m} ${m}" width="56" height="56" aria-hidden="true"><defs><filter id="roomBlur"><feGaussianBlur stdDeviation="2"/></filter></defs>${it.svg(u)}</svg>`;
}
