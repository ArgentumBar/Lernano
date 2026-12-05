// Lernano – gemalte Haustiere, Schmuck und Accessoires (realistischer Stil, mit Bewegung)
// Jede Zeichnung bekommt eine eigene Kennung u, damit Farbverläufe pro Bild eindeutig sind.
let __artId = 0;
function artUid(){ return 'a' + (++__artId).toString(36); }

// kleine Bausteine
const anim = {
  // Blinzeln um Mittelpunkt (cx,cy)
  blink: (cx, cy, inner, dur=5.2, delay=0) => `<g transform="translate(${cx} ${cy})"><g><animateTransform attributeName="transform" type="scale" values="1 1;1 1;1 0.08;1 1" keyTimes="0;0.93;0.96;1" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/><g transform="translate(${-cx} ${-cy})">${inner}</g></g></g>`,
  rotate: (x, y, values, keyTimes, dur, inner, delay=0) => `<g>${inner}<animateTransform attributeName="transform" type="rotate" values="${values.map(v=>v+' '+x+' '+y).join(';')}" keyTimes="${keyTimes}" dur="${dur}s" begin="${delay}s" repeatCount="indefinite" calcMode="spline" keySplines="${Array(values.length-1).fill('0.45 0 0.55 1').join(';')}"/></g>`,
  breathe: (x, y, inner, dur=4) => `<g transform="translate(${x} ${y})"><g><animateTransform attributeName="transform" type="scale" values="1 1;1.012 1.025;1 1" dur="${dur}s" repeatCount="indefinite" calcMode="spline" keySplines="0.45 0 0.55 1;0.45 0 0.55 1"/><g transform="translate(${-x} ${-y})">${inner}</g></g></g>`
};
const soft = (u) => `<filter id="${u}sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="1.2" stdDeviation="1.2" flood-color="#2B1A10" flood-opacity="0.35"/></filter>`;

/* =================== HAUSTIERE =================== */
// Lokale Koordinaten: ca. 0..140 breit, -15..152 hoch. Kopf um (70,60).
function catSVG(u){
  return `<defs>
<radialGradient id="${u}fur" cx="0.45" cy="0.35" r="0.75"><stop offset="0" stop-color="#F9C48C"/><stop offset="0.6" stop-color="#E9954F"/><stop offset="1" stop-color="#B9652B"/></radialGradient>
<radialGradient id="${u}head" cx="0.5" cy="0.4" r="0.7"><stop offset="0" stop-color="#FBCB95"/><stop offset="0.7" stop-color="#EC9A55"/><stop offset="1" stop-color="#C0702F"/></radialGradient>
<linearGradient id="${u}tail" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E9954F"/><stop offset="1" stop-color="#B9652B"/></linearGradient>
<radialGradient id="${u}cream" cx="0.5" cy="0.35" r="0.7"><stop offset="0" stop-color="#FFF8EE"/><stop offset="1" stop-color="#F1DCC2"/></radialGradient>
<radialGradient id="${u}iris" cx="0.5" cy="0.55" r="0.6"><stop offset="0" stop-color="#E9F59A"/><stop offset="0.55" stop-color="#9CC447"/><stop offset="1" stop-color="#4F7A22"/></radialGradient>
<linearGradient id="${u}ear" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7A9B8"/><stop offset="1" stop-color="#E7889C"/></linearGradient>
${soft(u)}
</defs>
<ellipse cx="72" cy="150" rx="42" ry="6" fill="#1E1238" opacity="0.25"/>
${anim.rotate(100, 132, [0, 0, 14, -6, 0], '0;0.45;0.65;0.82;1', 4.6, `<path d="M98 136 C126 134 136 112 128 92 C124 82 132 74 138 80" fill="none" stroke="url(#${u}tail)" stroke-width="11" stroke-linecap="round"/><path d="M110 128 L116 124 M122 112 L129 111 M127 98 L133 99" stroke="#A8571F" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/><path d="M134 79 C137 79 139 82 138 85" stroke="#FFF1E0" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.7"/>`)}
${anim.breathe(70, 150, `<path d="M38 148 C31 120 38 96 56 86 L84 86 C102 96 109 120 102 148 Z" fill="url(#${u}fur)"/>
<path d="M46 118 Q52 114 54 122 M88 116 Q92 112 96 120 M44 132 Q49 129 51 136 M92 130 Q96 127 98 134" stroke="#B05E26" stroke-width="2.2" fill="none" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="70" cy="110" rx="15" ry="24" fill="url(#${u}cream)"/>
<path d="M60 100 l3 4 M70 98 v5 M80 100 l-3 4" stroke="#E7CFB0" stroke-width="1.2" stroke-linecap="round"/>
<path d="M51 112 C49 128 50 140 52 148 L63 148 C64 138 64 126 62 112 Z" fill="url(#${u}fur)"/>
<path d="M89 112 C91 128 90 140 88 148 L77 148 C76 138 76 126 78 112 Z" fill="url(#${u}fur)"/>
<ellipse cx="57" cy="147" rx="8" ry="4.5" fill="url(#${u}cream)"/><ellipse cx="83" cy="147" rx="8" ry="4.5" fill="url(#${u}cream)"/>
<path d="M54 146 v3 M57 146 v3.5 M60 146 v3 M80 146 v3 M83 146 v3.5 M86 146 v3" stroke="#D9BFA0" stroke-width="0.9"/>`)}
${anim.rotate(50, 40, [0, 0, -9, 0, 0], '0;0.6;0.66;0.72;1', 7, `<path d="M38 50 Q34 24 42 10 Q58 20 66 36 Z" fill="url(#${u}head)"/><path d="M43 42 Q42 26 46 18 Q55 26 59 36 Z" fill="url(#${u}ear)"/><path d="M45 30 l3 5 M47 24 l2 5" stroke="#FFF" stroke-width="0.8" opacity="0.8"/>`, 1.3)}
<path d="M102 50 Q106 24 98 10 Q82 20 74 36 Z" fill="url(#${u}head)"/><path d="M97 42 Q98 26 94 18 Q85 26 81 36 Z" fill="url(#${u}ear)"/>
<path d="M36 64 C34 44 48 30 70 30 C92 30 106 44 104 64 C108 70 104 76 100 78 C96 88 84 94 70 94 C56 94 44 88 40 78 C36 76 32 70 36 64 Z" fill="url(#${u}head)"/>
<path d="M36 66 l-5 2 l5 2 M34 72 l-4 3 l5 0 M104 66 l5 2 l-5 2 M106 72 l4 3 l-5 0" fill="#EC9A55"/>
<path d="M62 33 C63 39 62 44 60 47 M70 31 V44 M78 33 C77 39 78 44 80 47" stroke="#B05E26" stroke-width="2.6" stroke-linecap="round" fill="none" opacity="0.75"/>
<path d="M44 52 Q50 50 54 52 M86 52 Q90 50 96 52" stroke="#B05E26" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.5"/>
<ellipse cx="62.5" cy="76" rx="9" ry="7" fill="url(#${u}cream)"/><ellipse cx="77.5" cy="76" rx="9" ry="7" fill="url(#${u}cream)"/><ellipse cx="70" cy="84" rx="6" ry="4" fill="url(#${u}cream)"/>
${anim.blink(57, 60, `<path d="M47 60 Q57 49 67 60 Q57 68 47 60 Z" fill="url(#${u}iris)" stroke="#3A2A14" stroke-width="1.3"/><ellipse cx="57" cy="60" rx="2.3" ry="6.2" fill="#14110C"/><circle cx="59.5" cy="56.8" r="1.7" fill="#FFF"/><circle cx="54.5" cy="63" r="0.8" fill="#FFF" opacity="0.7"/>`)}
${anim.blink(83, 60, `<path d="M73 60 Q83 49 93 60 Q83 68 73 60 Z" fill="url(#${u}iris)" stroke="#3A2A14" stroke-width="1.3"/><ellipse cx="83" cy="60" rx="2.3" ry="6.2" fill="#14110C"/><circle cx="85.5" cy="56.8" r="1.7" fill="#FFF"/><circle cx="80.5" cy="63" r="0.8" fill="#FFF" opacity="0.7"/>`)}
<path d="M66 70 Q70 68 74 70 Q72 74 70 75 Q68 74 66 70 Z" fill="#E8838F"/><path d="M68 70.5 Q70 69.6 71.5 70.4" stroke="#FFD5DA" stroke-width="0.9" fill="none"/>
<path d="M70 75 V78 M70 78 Q67 81 64 79.5 M70 78 Q73 81 76 79.5" stroke="#7A4A33" stroke-width="1.1" fill="none" stroke-linecap="round"/>
<g stroke="#FFFFFF" stroke-width="0.7" opacity="0.85" fill="none" stroke-linecap="round"><path d="M56 76 Q42 72 28 73"/><path d="M56 78 Q42 78 29 81"/><path d="M57 80 Q45 83 33 88"/><path d="M84 76 Q98 72 112 73"/><path d="M84 78 Q98 78 111 81"/><path d="M83 80 Q95 83 107 88"/></g>
<ellipse cx="49" cy="72" rx="5" ry="2.6" fill="#F08A86" opacity="0.25"/><ellipse cx="91" cy="72" rx="5" ry="2.6" fill="#F08A86" opacity="0.25"/>`;
}

function dogSVG(u){
  return `<defs>
<radialGradient id="${u}fur" cx="0.45" cy="0.35" r="0.75"><stop offset="0" stop-color="#F6DDB0"/><stop offset="0.6" stop-color="#E2B572"/><stop offset="1" stop-color="#B9853F"/></radialGradient>
<radialGradient id="${u}head" cx="0.5" cy="0.38" r="0.72"><stop offset="0" stop-color="#F8E2B8"/><stop offset="0.7" stop-color="#E4B874"/><stop offset="1" stop-color="#BE8A45"/></radialGradient>
<linearGradient id="${u}ear" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B07A3C"/><stop offset="1" stop-color="#7E5226"/></linearGradient>
<radialGradient id="${u}cream" cx="0.5" cy="0.3" r="0.75"><stop offset="0" stop-color="#FFFAF0"/><stop offset="1" stop-color="#EBD7B8"/></radialGradient>
<radialGradient id="${u}eye" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stop-color="#8A5530"/><stop offset="0.6" stop-color="#4A2812"/><stop offset="1" stop-color="#1E0F06"/></radialGradient>
<radialGradient id="${u}nose" cx="0.4" cy="0.3" r="0.7"><stop offset="0" stop-color="#5A4A44"/><stop offset="1" stop-color="#1A1412"/></radialGradient>
${soft(u)}
</defs>
<ellipse cx="72" cy="150" rx="44" ry="6" fill="#1E1238" opacity="0.25"/>
${anim.rotate(102, 132, [0, 0, 22, -14, 22, -14, 0, 0], '0;0.35;0.42;0.49;0.56;0.63;0.7;1', 3.4, `<path d="M100 136 C114 132 124 120 126 104" fill="none" stroke="#C99652" stroke-width="10" stroke-linecap="round"/><path d="M124 108 C126 104 127 100 126 96" stroke="#F6DDB0" stroke-width="5" stroke-linecap="round" fill="none"/>`)}
${anim.breathe(70, 150, `<path d="M36 148 C30 120 38 96 56 86 L84 86 C102 96 110 120 104 148 Z" fill="url(#${u}fur)"/>
<ellipse cx="70" cy="112" rx="17" ry="25" fill="url(#${u}cream)"/>
<path d="M49 112 C47 128 48 140 50 148 L63 148 C64 138 64 126 62 112 Z" fill="url(#${u}fur)"/>
<path d="M91 112 C93 128 92 140 90 148 L77 148 C76 138 76 126 78 112 Z" fill="url(#${u}fur)"/>
<ellipse cx="56" cy="147" rx="9" ry="5" fill="url(#${u}cream)"/><ellipse cx="84" cy="147" rx="9" ry="5" fill="url(#${u}cream)"/>
<path d="M52.5 145 v4 M56 145 v4.5 M59.5 145 v4 M80.5 145 v4 M84 145 v4.5 M87.5 145 v4" stroke="#CDB28C" stroke-width="1"/>`)}
<path d="M38 62 C34 40 48 28 70 28 C92 28 106 40 102 62 C104 80 92 92 70 92 C48 92 36 80 38 62 Z" fill="url(#${u}head)"/>
<path d="M58 32 Q70 26 82 32 Q78 44 70 46 Q62 44 58 32 Z" fill="#FFF6E4" opacity="0.55"/>
<ellipse cx="70" cy="77" rx="19" ry="14" fill="url(#${u}cream)"/>
${anim.rotate(42, 42, [0, 0, 7, -3, 0], '0;0.7;0.77;0.84;1', 6, `<path d="M44 36 C30 36 22 52 24 70 C25 82 32 90 38 88 C44 86 46 72 48 58 C49 48 50 40 44 36 Z" fill="url(#${u}ear)"/><path d="M40 46 C34 54 32 66 34 78" stroke="#D29A55" stroke-width="2" fill="none" opacity="0.5"/>`)}
${anim.rotate(98, 42, [0, 0, -7, 3, 0], '0;0.7;0.77;0.84;1', 6, `<path d="M96 36 C110 36 118 52 116 70 C115 82 108 90 102 88 C96 86 94 72 92 58 C91 48 90 40 96 36 Z" fill="url(#${u}ear)"/><path d="M100 46 C106 54 108 66 106 78" stroke="#D29A55" stroke-width="2" fill="none" opacity="0.5"/>`, 0.4)}
<path d="M50 48 Q56 45 62 48 M78 48 Q84 45 90 48" stroke="#9C6A30" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.7"/>
${anim.blink(57, 57, `<ellipse cx="57" cy="57" rx="6.5" ry="7" fill="url(#${u}eye)" stroke="#2A160A" stroke-width="1"/><circle cx="59.3" cy="54.3" r="2" fill="#FFF"/><circle cx="55" cy="60" r="0.9" fill="#FFF" opacity="0.6"/>`, 4.6)}
${anim.blink(83, 57, `<ellipse cx="83" cy="57" rx="6.5" ry="7" fill="url(#${u}eye)" stroke="#2A160A" stroke-width="1"/><circle cx="85.3" cy="54.3" r="2" fill="#FFF"/><circle cx="81" cy="60" r="0.9" fill="#FFF" opacity="0.6"/>`, 4.6)}
<path d="M62 70 Q70 65 78 70 Q76 77 70 78 Q64 77 62 70 Z" fill="url(#${u}nose)"/><ellipse cx="67" cy="69.5" rx="2.6" ry="1.4" fill="#FFF" opacity="0.45"/>
<path d="M70 78 V82 M70 82 Q65 86 60 83 M70 82 Q75 86 80 83" stroke="#6B4A2E" stroke-width="1.3" fill="none" stroke-linecap="round"/>
<g transform="translate(70 84)"><g><animateTransform attributeName="transform" type="scale" values="1 1;1 1.25;1 1" dur="0.9s" repeatCount="indefinite"/><path d="M-5 0 Q-5 9 0 10 Q5 9 5 0 Z" fill="#F28AA0"/><path d="M0 1 V7" stroke="#D56A82" stroke-width="1"/><ellipse cx="-2" cy="3" rx="1.2" ry="2" fill="#FFC2CF" opacity="0.8"/></g></g>
<g fill="#9C6A30" opacity="0.6"><circle cx="58" cy="77" r="0.8"/><circle cx="55" cy="80" r="0.8"/><circle cx="82" cy="77" r="0.8"/><circle cx="85" cy="80" r="0.8"/></g>`;
}

function bunnySVG(u){
  return `<defs>
<radialGradient id="${u}fur" cx="0.45" cy="0.35" r="0.78"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.65" stop-color="#F1ECE8"/><stop offset="1" stop-color="#CFC6C0"/></radialGradient>
<radialGradient id="${u}head" cx="0.5" cy="0.38" r="0.72"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.75" stop-color="#F0EAE6"/><stop offset="1" stop-color="#D3CAC4"/></radialGradient>
<linearGradient id="${u}ear" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6B9C6"/><stop offset="1" stop-color="#F3A2B4"/></linearGradient>
<radialGradient id="${u}eye" cx="0.38" cy="0.35" r="0.7"><stop offset="0" stop-color="#6A3A2A"/><stop offset="0.6" stop-color="#2E1712"/><stop offset="1" stop-color="#120806"/></radialGradient>
${soft(u)}
</defs>
<ellipse cx="72" cy="150" rx="42" ry="6" fill="#1E1238" opacity="0.25"/>
${anim.breathe(70, 150, `<circle cx="110" cy="132" r="12" fill="url(#${u}fur)"/><path d="M104 126 q4 -3 8 0 M106 136 q4 2 8 -1" stroke="#FFF" stroke-width="1.4" fill="none" opacity="0.8"/>
<path d="M38 148 C30 122 38 98 58 90 L82 90 C102 98 110 122 102 148 Z" fill="url(#${u}fur)"/>
<path d="M58 112 Q70 104 82 112" stroke="#E2DAD4" stroke-width="2" fill="none"/>
<ellipse cx="57" cy="146" rx="9" ry="5" fill="url(#${u}fur)"/><ellipse cx="83" cy="146" rx="9" ry="5" fill="url(#${u}fur)"/>
<path d="M54 145 v3 M57 145 v3.5 M60 145 v3 M80 145 v3 M83 145 v3.5 M86 145 v3" stroke="#D4CBC5" stroke-width="0.9"/>`)}
${anim.rotate(60, 42, [0, 0, -6, 2, 0], '0;0.55;0.62;0.7;1', 6.5, `<path d="M60 44 C48 30 46 4 52 -10 C58 -18 66 -10 67 4 C68 18 66 32 64 44 Z" fill="url(#${u}head)"/><path d="M60 38 C53 26 52 6 56 -4 C59 -9 63 -4 63 6 C63 18 62 28 61 38 Z" fill="url(#${u}ear)"/>`)}
${anim.rotate(80, 42, [0, 0, 10, -2, 0], '0;0.3;0.36;0.42;1', 5, `<path d="M80 44 C92 30 96 4 90 -10 C84 -18 76 -10 74 4 C73 18 75 32 77 44 Z" fill="url(#${u}head)"/><path d="M80 38 C87 26 89 6 86 -4 C83 -9 79 -4 78 6 C78 18 79 28 80 38 Z" fill="url(#${u}ear)"/>`, 1.1)}
<path d="M42 68 C40 50 52 38 70 38 C88 38 100 50 98 68 C98 84 86 94 70 94 C54 94 42 84 42 68 Z" fill="url(#${u}head)"/>
<path d="M44 74 l-5 1 l5 2 M96 74 l5 1 l-5 2" fill="#F0EAE6"/>
${anim.blink(55, 64, `<ellipse cx="55" cy="64" rx="6.2" ry="7" fill="url(#${u}eye)"/><circle cx="57.2" cy="61.4" r="2" fill="#FFF"/><circle cx="53" cy="67" r="0.9" fill="#FFF" opacity="0.6"/>`, 6)}
${anim.blink(85, 64, `<ellipse cx="85" cy="64" rx="6.2" ry="7" fill="url(#${u}eye)"/><circle cx="87.2" cy="61.4" r="2" fill="#FFF"/><circle cx="83" cy="67" r="0.9" fill="#FFF" opacity="0.6"/>`, 6)}
<ellipse cx="62" cy="80" rx="8" ry="6" fill="#FFFFFF"/><ellipse cx="78" cy="80" rx="8" ry="6" fill="#FFFFFF"/>
<g transform="translate(70 75)"><g><animateTransform attributeName="transform" type="scale" values="1 1;1 1;1.15 0.85;1 1;1.15 0.85;1 1" keyTimes="0;0.5;0.58;0.66;0.74;1" dur="2.4s" repeatCount="indefinite"/><path d="M-4 -2 Q0 -4 4 -2 Q2 2 0 3 Q-2 2 -4 -2 Z" fill="#EE8FA4"/></g></g>
<path d="M70 78 V81 M70 81 Q67 84 64 82.5 M70 81 Q73 84 76 82.5" stroke="#9C7C74" stroke-width="1" fill="none" stroke-linecap="round"/>
<g stroke="#B8AEA8" stroke-width="0.6" fill="none" stroke-linecap="round" opacity="0.9"><path d="M60 80 Q46 76 34 77"/><path d="M60 82 Q47 83 36 86"/><path d="M80 80 Q94 76 106 77"/><path d="M80 82 Q93 83 104 86"/></g>
<ellipse cx="48" cy="76" rx="5" ry="2.6" fill="#F7A9B8" opacity="0.4"/><ellipse cx="92" cy="76" rx="5" ry="2.6" fill="#F7A9B8" opacity="0.4"/>`;
}

/* =================== FOTO-HAUSTIERE (Ebenen + Animation) =================== */
// Jedes Tier besteht aus Foto-Ebenen: Körper, Kopf, Schwanz und zwei Augenlidern.
const PHOTO_PETS = {"koala": {"box": [0.0, 16.7, 140.0, 135.3], "neck": [41.0, 68.8], "tail": null, "lids": [[27.0, 42.1, 7.4, 6.1, 42.8], [46.3, 43.9, 7.4, 6.1, 44.6]]}, "panther": {"box": [0.0, 29.8, 140.0, 122.2], "neck": [21.1, 71.1], "tail": [115.7, 65.8], "lids": [[9.6, 45.7, 6.9, 5.1, 46.4], [22.9, 46.5, 6.9, 5.1, 47.1]]}, "cat": {"box": [0.0, 25.5, 140.0, 126.5], "neck": [25.2, 69.1], "tail": [104.5, 100.3], "lids": [[15.5, 47.5, 7.2, 6.4, 48.1], [27.0, 47.9, 7.2, 6.4, 48.6]]}, "dog": {"box": [0.0, 18.2, 140.0, 133.8], "neck": [29.5, 65.6], "tail": [122.9, 98.0], "lids": [[16.7, 31.8, 7.1, 6.3, 32.4], [30.7, 32.7, 7.1, 6.3, 33.3]]}};
const PET_MOTION = {
  koala:   {head:'0;-3.5;-3.5;2.5;2.5;0', headDur:8,  tail:null},
  panther: {head:'0;3;3;-2;-2;0',        headDur:7,  tail:'0;7;9;-2;-4;0', tailDur:5.5},
  cat:     {head:'0;-4;-4;2;2;0',        headDur:6.5, tail:'0;4;6;-3;-2;0', tailDur:3.8},
  dog:     {head:'0;-5;-5;3;3;0',        headDur:5.5, tail:'0;9;-7;9;-7;0', tailDur:1.1}
};
const PET_ALIAS = {bunny:'koala'};
function petKey(pet){ return PHOTO_PETS[pet] ? pet : (PET_ALIAS[pet] || 'cat'); }
function rotVals(vals, px, py){ return vals.split(';').map(a=>`${a} ${px} ${py}`).join(';'); }
/* petSVG(pet, x, y, opts)
   opts.acc   : ausgerüstete Accessoires (S.accEq)
   opts.intro : beim Erscheinen hüpfen + umdrehen (und erneut beim Antippen)
   opts.still : ohne Animation (kleine Symbole) */
function petSVG(pet, x=0, y=0, opts={}){
  const k = petKey(pet), P = PHOTO_PETS[k], M = PET_MOTION[k], u = artUid();
  const [bx, by, bw, bh] = P.box, img = n => `pet-${k}-${n}.webp`;
  const still = !!opts.still;
  const acc = opts.acc ? petAccParts(k, opts.acc) : {head:'', body:''};
  const headAnim = still ? '' : `<animateTransform attributeName="transform" type="rotate" values="${rotVals(M.head, P.neck[0], P.neck[1])}" keyTimes="0;0.18;0.42;0.6;0.82;1" dur="${M.headDur}s" repeatCount="indefinite" calcMode="spline" keySplines="${'0.45 0 0.55 1;'.repeat(5).slice(0,-1)}"/>`;
  const tail = P.tail ? `<g>${still ? '' : `<animateTransform attributeName="transform" type="rotate" values="${rotVals(M.tail, P.tail[0], P.tail[1])}" keyTimes="0;0.2;0.4;0.6;0.8;1" dur="${M.tailDur}s" repeatCount="indefinite" calcMode="spline" keySplines="${'0.45 0 0.55 1;'.repeat(5).slice(0,-1)}"/>`}<image href="${img('tail')}" x="${bx}" y="${by}" width="${bw}" height="${bh}"/></g>` : '';
  const lids = still ? '' : P.lids.map(([lx, ly, lw, lh, top], i)=>`<g transform="translate(0 ${top})"><g transform="scale(1 0.001)"><animateTransform attributeName="transform" type="scale" values="1 0.001;1 0.001;1 1;1 1;1 0.001;1 0.001" keyTimes="0;0.9;0.925;0.94;0.965;1" dur="${(4.7 + (k.length % 3) * 0.6).toFixed(1)}s" repeatCount="indefinite"/><image href="${img('lid' + i)}" x="${lx}" y="${ly - top}" width="${lw}" height="${lh}"/></g></g>`).join('');
  const breathe = still ? '' : `<animateTransform attributeName="transform" type="scale" values="1 1;1.006 1.014;1 1" dur="3.4s" repeatCount="indefinite" calcMode="spline" keySplines="0.45 0 0.55 1;0.45 0 0.55 1"/>`;
  // Hüpfen + Umdrehen beim Erscheinen und beim Antippen
  const go = `${u}hit.click`, begin = opts.intro ? `0.5s;${go}` : go;
  const KT = '0;0.08;0.2;0.3;0.62;0.72;0.82;1';
  const hop = still ? '' : `<animateTransform attributeName="transform" type="translate" values="0 0;0 2;0 -18;0 0;0 0;0 -10;0 0;0 0" keyTimes="${KT}" dur="2.8s" begin="${begin}" calcMode="spline" keySplines="0.3 0 0.7 1;0.2 0.7 0.4 1;0.6 0 0.8 0.5;0 0 1 1;0.2 0.7 0.4 1;0.6 0 0.8 0.5;0 0 1 1"/>`;
  const flip = still ? '' : `<animateTransform attributeName="transform" type="scale" values="1 1;1 1;-1 1;-1 1;-1 1;1 1;1 1;1 1" keyTimes="${KT}" dur="2.8s" begin="${begin}" calcMode="spline" keySplines="0 0 1 1;0.5 0 0.5 1;0 0 1 1;0 0 1 1;0.5 0 0.5 1;0 0 1 1;0 0 1 1"/>`;
  const squash = still ? '' : `<animateTransform attributeName="transform" type="scale" values="1 1;1.04 0.94;0.97 1.04;1.05 0.93;1 1;0.98 1.03;1.03 0.96;1 1" keyTimes="${KT}" dur="2.8s" begin="${begin}"/>`;
  const shadowAnim = still ? '' : `<animate attributeName="rx" values="56;58;40;58;56;46;56;56" keyTimes="${KT}" dur="2.8s" begin="${begin}"/><animate attributeName="opacity" values="1;1;0.55;1;1;0.75;1;1" keyTimes="${KT}" dur="2.8s" begin="${begin}"/>`;
  const cx = 70, ground = by + bh - 1;
  return `<g transform="translate(${x} ${y})"><defs><radialGradient id="${u}sh0"><stop offset="0" stop-color="#1B1033" stop-opacity="0.42"/><stop offset="1" stop-color="#1B1033" stop-opacity="0"/></radialGradient></defs>`
    + `<ellipse cx="${cx}" cy="${ground}" rx="56" ry="6.5" fill="url(#${u}sh0)">${shadowAnim}</ellipse>`
    + `<g id="${u}hit" style="cursor:pointer">${hop ? '' : ''}<g>${hop}`
    + `<g transform="translate(${cx} ${ground})"><g>${flip}<g>${squash}<g>${breathe}<g transform="translate(${-cx} ${-ground})">`
    + tail
    + `<image href="${img('body')}" x="${bx}" y="${by}" width="${bw}" height="${bh}"/>`
    + acc.body
    + `<g>${headAnim}<image href="${img('head')}" x="${bx}" y="${by}" width="${bw}" height="${bh}"/>${lids}${acc.head}</g>`
    + `</g></g></g></g></g></g></g></g>`;
}
/* =================== MARYS SCHMUCK (Koordinaten im 585×900-Bild) =================== */
function metalDefs(u){
  return `<linearGradient id="${u}silver" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.35" stop-color="#D9DFE8"/><stop offset="0.6" stop-color="#9AA5B6"/><stop offset="1" stop-color="#E8EDF3"/></linearGradient>
<linearGradient id="${u}gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF6C8"/><stop offset="0.35" stop-color="#F2C651"/><stop offset="0.65" stop-color="#B8821F"/><stop offset="1" stop-color="#F7D774"/></linearGradient>
<linearGradient id="${u}rose" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE2D6"/><stop offset="0.45" stop-color="#E9A58E"/><stop offset="1" stop-color="#B86A55"/></linearGradient>
<linearGradient id="${u}dia" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.4" stop-color="#D9F4FF"/><stop offset="0.7" stop-color="#9ED6F2"/><stop offset="1" stop-color="#E9FAFF"/></linearGradient>
<radialGradient id="${u}pink" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#FFE3EF"/><stop offset="0.4" stop-color="#FF7FB2"/><stop offset="1" stop-color="#B3205F"/></radialGradient>
<radialGradient id="${u}blue" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#E6F6FF"/><stop offset="0.45" stop-color="#5BB8F0"/><stop offset="1" stop-color="#1F5E9E"/></radialGradient>
<radialGradient id="${u}pearl" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.6" stop-color="#F4ECE6"/><stop offset="1" stop-color="#CBBDB4"/></radialGradient>
<radialGradient id="${u}glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.95"/><stop offset="0.35" stop-color="#FFF4C8" stop-opacity="0.55"/><stop offset="1" stop-color="#FFF4C8" stop-opacity="0"/></radialGradient>
${soft(u)}`;
}
const twinkle = (x, y, s=1, delay=0) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="0"><animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;0.6;0.7;0.8;1" dur="3.2s" begin="${delay}s" repeatCount="indefinite"/><path d="M0 -6 L1 -1 L6 0 L1 1 L0 6 L-1 1 L-6 0 L-1 -1 Z" fill="#FFFFFF"/></g>`;

const MARY_ITEMS = {
  necklace: u => `<g filter="url(#${u}sh)">
<path d="M280 146 Q298 176 317 146" fill="none" stroke="url(#${u}silver)" stroke-width="1.8"/>
<path d="M280 146 Q298 176 317 146" fill="none" stroke="#FFFFFF" stroke-width="0.8" stroke-dasharray="1.2 2.2" opacity="0.9"/>
<circle cx="298.5" cy="161.5" r="2" fill="none" stroke="url(#${u}silver)" stroke-width="1.2"/>
<g transform="translate(298.5 164)">
<path d="M-8 4 L-5 0 H5 L8 4 L0 16 Z" fill="url(#${u}dia)" stroke="#8FB3CF" stroke-width="0.6"/>
<path d="M-5 0 L-2.5 4 H2.5 L5 0 M-8 4 H8 M-2.5 4 L0 16 L2.5 4 M-8 4 L0 16 L8 4" fill="none" stroke="#9CC6E0" stroke-width="0.5"/>
<path d="M-4.6 0.6 L-2.6 3.6 H-6.6 Z" fill="#FFFFFF" opacity="0.9"/><path d="M1 6 L3.5 6 L0.5 12 Z" fill="#7FC2E6" opacity="0.6"/>
</g></g>${twinkle(304, 166, 0.9)}`,
  clip: u => `<g filter="url(#${u}sh)">${[[339,40,15,1],[353,62,-10,0.62]].map(([x,y,r,s])=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">
<path d="M0 -13 L3.8 -4.2 L13 -4 L5.8 2 L8.2 11.5 L0 6.2 L-8.2 11.5 L-5.8 2 L-13 -4 L-3.8 -4.2 Z" fill="url(#${u}gold)" stroke="#9A6A14" stroke-width="0.8" stroke-linejoin="round"/>
<path d="M0 -13 L0 6.2 M-13 -4 L5.8 2 M13 -4 L-5.8 2" stroke="#FFF3C4" stroke-width="0.6" opacity="0.6"/>
<circle r="3.6" fill="url(#${u}dia)" stroke="#C9A646" stroke-width="0.7"/><circle cx="-1.1" cy="-1.2" r="1" fill="#FFF"/></g>`).join('')}</g>${twinkle(345, 32, 0.8, 1.2)}`,
  bow: u => `<defs><linearGradient id="${u}satin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFB3D2"/><stop offset="0.45" stop-color="#F0619E"/><stop offset="0.8" stop-color="#C02E70"/><stop offset="1" stop-color="#E5579A"/></linearGradient></defs>
<g transform="translate(257 33) rotate(-20)" filter="url(#${u}sh)">
<path d="M-3 3 C-6 10 -9 18 -12 24 L-6 21 L-2 27 C-1 19 0 10 1 3 Z" fill="url(#${u}satin)"/>
<path d="M3 3 C6 10 9 18 12 24 L6 21 L2 27 C1 19 0 10 -1 3 Z" fill="url(#${u}satin)"/>
<path d="M-1 0 C-8 -15 -27 -14 -27 -1 C-27 11 -12 11 -1 2 Z" fill="url(#${u}satin)"/>
<path d="M1 0 C8 -15 27 -14 27 -1 C27 11 12 11 1 2 Z" fill="url(#${u}satin)"/>
<path d="M-4 -1 C-10 -6 -18 -7 -22 -3 C-17 -5 -10 -3 -4 1 Z M4 -1 C10 -6 18 -7 22 -3 C17 -5 10 -3 4 1 Z" fill="#9C1F57" opacity="0.45"/>
<path d="M-23 -6 C-19 -11 -12 -11 -8 -8" stroke="#FFE0EE" stroke-width="1.6" fill="none" opacity="0.8" stroke-linecap="round"/>
<path d="M23 -6 C19 -11 12 -11 8 -8" stroke="#FFE0EE" stroke-width="1.2" fill="none" opacity="0.55" stroke-linecap="round"/>
<ellipse cx="0" cy="1" rx="5" ry="6" fill="url(#${u}satin)"/><path d="M-2.5 -2 Q0 -3.5 2 -2" stroke="#FFE0EE" stroke-width="1" fill="none"/>
</g>`,
  tiara: u => `<g transform="translate(300 12)" filter="url(#${u}sh)">
<path d="M-34 8 Q0 -2 34 8" fill="none" stroke="url(#${u}silver)" stroke-width="3.2" stroke-linecap="round"/>
<path d="M-30 6 Q-26 -8 -16 2 Q-10 -18 0 -22 Q10 -18 16 2 Q26 -8 30 6" fill="none" stroke="url(#${u}silver)" stroke-width="2" stroke-linejoin="round"/>
<path d="M-16 2 Q-8 -4 0 -6 Q8 -4 16 2" fill="none" stroke="url(#${u}silver)" stroke-width="1.4"/>
${[-28,-20,-12,-4,4,12,20,28].map((x,i)=>`<circle cx="${x}" cy="${5 - Math.cos(x/34*Math.PI/2)*4}" r="1.4" fill="url(#${u}pearl)"/>`).join('')}
<path d="M0 -21 C-4 -15 -5 -10 0 -6 C5 -10 4 -15 0 -21 Z" fill="url(#${u}pink)" stroke="#8C1C4C" stroke-width="0.6"/><ellipse cx="-1.5" cy="-14" rx="1.2" ry="2.4" fill="#FFF" opacity="0.8"/>
<circle cx="-22" cy="-1" r="2.6" fill="url(#${u}blue)"/><circle cx="22" cy="-1" r="2.6" fill="url(#${u}blue)"/>
<circle cx="-22.8" cy="-1.8" r="0.8" fill="#FFF"/><circle cx="21.2" cy="-1.8" r="0.8" fill="#FFF"/>
</g>${twinkle(304, -6, 1, 0.5)}${twinkle(280, 10, 0.7, 2)}`,
  bracelet: u => `<g transform="translate(385 450)" filter="url(#${u}sh)">
<ellipse rx="11.5" ry="4.2" fill="none" stroke="url(#${u}gold)" stroke-width="2"/>
<ellipse rx="11.5" ry="4.2" fill="none" stroke="#FFF6D0" stroke-width="0.7" stroke-dasharray="1 2" opacity="0.9"/>
<path d="M0 4.6 v2" stroke="url(#${u}gold)" stroke-width="1"/>
<path d="M0 14 C-6 9 -6 5 -3 5 C-1.5 5 -0.5 6 0 7 C0.5 6 1.5 5 3 5 C6 5 6 9 0 14 Z" fill="url(#${u}rose)" stroke="#9C5444" stroke-width="0.5"/>
<ellipse cx="-2" cy="7.2" rx="1" ry="0.7" fill="#FFF" opacity="0.8"/>
</g>${twinkle(390, 459, 0.6, 1.6)}`,
  sparkles: u => [[140,130,1.1,0],[455,210,0.9,0.8],[115,430,0.8,1.6],[480,520,1.1,0.4],[160,640,0.9,2.1],[450,70,0.7,1.2],[95,250,0.6,2.6],[500,360,0.7,1.9]].map(([x,y,s,d])=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="16" fill="url(#${u}glow)"><animate attributeName="opacity" values="0.3;1;0.3" dur="2.6s" begin="${d}s" repeatCount="indefinite"/></circle><path d="M0 -15 C1 -4 4 -1 15 0 C4 1 1 4 0 15 C-1 4 -4 1 -15 0 C-4 -1 -1 -4 0 -15 Z" fill="#FFFFFF"><animateTransform attributeName="transform" type="scale" values="0.6;1;0.6" dur="2.6s" begin="${d}s" repeatCount="indefinite"/></path></g>`).join('')
};
function maryItemSVG(id){ const u = artUid(); return `<defs>${metalDefs(u)}</defs>` + MARY_ITEMS[id](u); }

/* =================== HAUSTIER-ACCESSOIRES =================== */
const PET_ANCHORS = {"koala": {"head": [39.4, 21.3], "eyes": [40.4, 46.0], "neck": [41.0, 68.8], "ear": [13.7, 32.6], "ear2": [64.4, 33.4], "k": 0.87}, "panther": {"head": [19.6, 31.3], "eyes": [19.7, 48.6], "neck": [21.1, 71.1], "ear": [5.4, 34.0], "ear2": [32.7, 35.5], "k": 0.6}, "cat": {"head": [24.8, 35.0], "eyes": [24.8, 50.9], "neck": [25.2, 69.1], "ear": [12.9, 33.6], "ear2": [34.9, 34.3], "k": 0.51}, "dog": {"head": [26.4, 18.5], "eyes": [27.2, 35.3], "neck": [29.5, 65.6], "ear": [8.6, 28.5], "ear2": [44.1, 27.7], "k": 0.63}};
const ACC = [
  {id:'collar', name:'Lederhalsband', slot:'neck', at:'neck', svg:(x,y,u)=>`<g filter="url(#${u}sh)"><path d="M${x-24} ${y-3} Q${x} ${y+10} ${x+24} ${y-3}" stroke="#5A1E16" stroke-width="7.5" fill="none" stroke-linecap="round"/><path d="M${x-24} ${y-3} Q${x} ${y+10} ${x+24} ${y-3}" stroke="url(#${u}leather)" stroke-width="5.5" fill="none" stroke-linecap="round"/><path d="M${x-22} ${y-3.5} Q${x} ${y+8} ${x+22} ${y-3.5}" stroke="#F3B3A4" stroke-width="0.8" fill="none" stroke-dasharray="2 2" opacity="0.8"/><rect x="${x+8}" y="${y-1}" width="7" height="6" rx="1" fill="none" stroke="url(#${u}gold)" stroke-width="1.6"/></g>`},
  {id:'bow', name:'Satinschleife', slot:'ear', at:'ear', svg:(x,y,u)=>`<g transform="translate(${x} ${y}) rotate(-15) scale(.62)" filter="url(#${u}sh)"><path d="M-1 0 C-8 -15 -27 -14 -27 -1 C-27 11 -12 11 -1 2 Z M1 0 C8 -15 27 -14 27 -1 C27 11 12 11 1 2 Z" fill="url(#${u}satin)"/><path d="M-4 -1 C-10 -6 -18 -7 -22 -3 C-17 -5 -10 -3 -4 1 Z M4 -1 C10 -6 18 -7 22 -3 C17 -5 10 -3 4 1 Z" fill="#9C1F57" opacity="0.45"/><path d="M-23 -6 C-19 -11 -12 -11 -8 -8" stroke="#FFE0EE" stroke-width="1.8" fill="none" opacity="0.8" stroke-linecap="round"/><ellipse cy="1" rx="5" ry="6" fill="url(#${u}satin)"/></g>`},
  {id:'partyhat', name:'Partyhut', slot:'head', at:'head', svg:(x,y,u)=>`<g transform="translate(${x} ${y+4})" filter="url(#${u}sh)"><path d="M-14 0 L0 -32 L14 0 Q0 4 -14 0 Z" fill="url(#${u}party)"/><path d="M-11 -7 Q0 -4 11 -7 M-7 -16 Q0 -14 7 -16 M-4 -24 Q0 -23 4 -24" stroke="#FFFFFF" stroke-width="2" fill="none" opacity="0.85"/><path d="M-6 -2 L-1 -28" stroke="#FFFFFF" stroke-width="1.2" opacity="0.35"/><circle cy="-33" r="5" fill="url(#${u}pompom)"/></g>`},
  {id:'sunglasses', name:'Sonnenbrille', slot:'eyes', at:'eyes', svg:(x,y,u)=>`<g transform="translate(${x} ${y})" filter="url(#${u}sh)"><path d="M-25 -6 Q-15 -9 -5 -6 Q-4 6 -14 7 Q-24 6 -25 -6 Z" fill="url(#${u}lens)" stroke="#111" stroke-width="1.4"/><path d="M25 -6 Q15 -9 5 -6 Q4 6 14 7 Q24 6 25 -6 Z" fill="url(#${u}lens)" stroke="#111" stroke-width="1.4"/><path d="M-5 -4 Q0 -7 5 -4" stroke="#111" stroke-width="1.8" fill="none"/><path d="M-21 -4 L-15 2 M-18 -5 L-13 0 M9 -4 L15 2" stroke="#FFFFFF" stroke-width="1.2" opacity="0.55" stroke-linecap="round"/></g>`},
  {id:'flower', name:'Blüte', slot:'flower', at:'ear2', svg:(x,y,u)=>`<g transform="translate(${x} ${y})" filter="url(#${u}sh)">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-6" rx="4.6" ry="7" fill="url(#${u}petal)" transform="rotate(${a})"/>`).join('')}<circle r="3.6" fill="url(#${u}gold)"/><g fill="#9A6A14">${[0,60,120,180,240,300].map(a=>`<circle cx="${(2*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(2*Math.sin(a*Math.PI/180)).toFixed(1)}" r="0.5"/>`).join('')}</g></g>`},
  {id:'bowtie', name:'Fliege', slot:'neck', at:'neck', svg:(x,y,u)=>`<g transform="translate(${x} ${y+5})" filter="url(#${u}sh)"><path d="M0 0 C-5 -5 -11 -9 -15 -8 C-17 -3 -17 3 -15 8 C-11 9 -5 5 0 0 Z" fill="url(#${u}velvet)"/><path d="M0 0 C5 -5 11 -9 15 -8 C17 -3 17 3 15 8 C11 9 5 5 0 0 Z" fill="url(#${u}velvet)"/><path d="M-12 -5 Q-7 -3 -3 -1 M12 -5 Q7 -3 3 -1" stroke="#9FD3FF" stroke-width="1" opacity="0.6" fill="none"/><rect x="-3.5" y="-4" width="7" height="8" rx="2" fill="url(#${u}velvet)" stroke="#123A6B" stroke-width="0.6"/></g>`},
  {id:'scarf', name:'Strickschal', slot:'neck', at:'neck', svg:(x,y,u)=>`<g filter="url(#${u}sh)"><path d="M${x-27} ${y-5} Q${x} ${y+12} ${x+27} ${y-5} L${x+25} ${y+5} Q${x} ${y+22} ${x-25} ${y+5} Z" fill="url(#${u}knit)"/><path d="M${x+9} ${y+9} L${x+13} ${y+33} L${x+25} ${y+31} L${x+19} ${y+6} Z" fill="url(#${u}knit)"/><path d="M${x+14} ${y+16} L${x+21} ${y+15} M${x+15} ${y+23} L${x+23} ${y+22}" stroke="#FFFFFF" stroke-width="2.6" opacity="0.9"/><path d="M${x+13} ${y+33} l-1 4 M${x+16} ${y+33} l0 4 M${x+19} ${y+32.5} l0.5 4 M${x+22} ${y+32} l1 4" stroke="#E0438E" stroke-width="1.3" stroke-linecap="round"/><path d="M${x-20} ${y+1} q3 2 6 0 q3 2 6 0 q3 2 6 0" stroke="#FFC3DC" stroke-width="0.9" fill="none" opacity="0.8"/></g>`},
  {id:'crown', name:'Goldkrone', slot:'head', at:'head', svg:(x,y,u)=>`<g transform="translate(${x} ${y+4})" filter="url(#${u}sh)"><path d="M-17 0 L-17 -15 L-9 -7 L0 -21 L9 -7 L17 -15 L17 0 Q0 3 -17 0 Z" fill="url(#${u}gold)" stroke="#8A5E10" stroke-width="0.8" stroke-linejoin="round"/><path d="M-17 -3 Q0 0 17 -3" stroke="#FFF3C4" stroke-width="1.2" fill="none" opacity="0.8"/><circle cy="-4" r="2.8" fill="url(#${u}pink)"/><circle cx="-10" cy="-3.5" r="1.8" fill="url(#${u}blue)"/><circle cx="10" cy="-3.5" r="1.8" fill="url(#${u}blue)"/><circle cy="-21" r="1.8" fill="url(#${u}pearl)"/><circle cx="-17" cy="-15" r="1.5" fill="url(#${u}pearl)"/><circle cx="17" cy="-15" r="1.5" fill="url(#${u}pearl)"/></g>`},
  {id:'bell', name:'Glöckchen', slot:'charm', at:'neck', svg:(x,y,u)=>`<g transform="translate(${x} ${y+9})" filter="url(#${u}sh)"><g><animateTransform attributeName="transform" type="rotate" values="0 0 -6;0 0 -6;12 0 -6;-10 0 -6;0 0 -6" keyTimes="0;0.7;0.78;0.88;1" dur="3s" repeatCount="indefinite"/><circle r="6.5" fill="url(#${u}gold)" stroke="#8A5E10" stroke-width="0.7"/><path d="M-6 0.5 H6" stroke="#8A5E10" stroke-width="0.9"/><path d="M0 1 V5" stroke="#5A3C0A" stroke-width="1.2"/><circle cy="3" r="1.4" fill="#5A3C0A"/><ellipse cx="-2.4" cy="-2.6" rx="1.6" ry="1.1" fill="#FFF" opacity="0.8"/></g></g>`},
  {id:'heartglasses', name:'Herzbrille', slot:'eyes', at:'eyes', svg:(x,y,u)=>`<g transform="translate(${x} ${y})" filter="url(#${u}sh)">${[-13,13].map(dx=>`<path transform="translate(${dx} 0)" d="M0 8 L-9.5 -0.5 A5.2 5.2 0 0 1 0 -6 A5.2 5.2 0 0 1 9.5 -0.5 Z" fill="url(#${u}pinklens)" stroke="#B3205F" stroke-width="1.4" stroke-linejoin="round"/><path transform="translate(${dx} 0)" d="M-6 -2 Q-4 -4 -2 -3" stroke="#FFF" stroke-width="1.2" fill="none" opacity="0.8"/>`).join('')}<path d="M-4 -2 Q0 -4 4 -2" stroke="#B3205F" stroke-width="1.6" fill="none"/></g>`},
  {id:'wizard', name:'Zauberhut', slot:'head', at:'head', svg:(x,y,u)=>`<g transform="translate(${x} ${y+4})" filter="url(#${u}sh)"><ellipse rx="22" ry="5" fill="url(#${u}velvetp)"/><path d="M-13 -2 C-10 -20 -2 -36 8 -46 C6 -38 8 -30 13 -2 Z" fill="url(#${u}velvetp)"/><path d="M-13 -3 Q0 1 13 -3 L12 -8 Q0 -4 -12 -8 Z" fill="url(#${u}gold)"/><path d="M-2 -24 l1.4 3 3.2 .4 -2.3 2.2 .6 3.2 -2.9 -1.5 -2.9 1.5 .6 -3.2 -2.3 -2.2 3.2 -.4z" fill="url(#${u}gold)"/><circle cx="5" cy="-34" r="1" fill="#FFF3C4"/><circle cx="-6" cy="-14" r="0.9" fill="#FFF3C4"/><path d="M-9 -6 C-6 -18 0 -30 6 -40" stroke="#B9A2FF" stroke-width="1" fill="none" opacity="0.5"/></g>`},
  {id:'glitter', name:'Glitzer', slot:'extra', at:'eyes', svg:(x,y,u)=>[[-50,-30,1,0],[48,-20,0.8,0.7],[-44,30,0.7,1.4],[50,40,0.9,2]].map(([dx,dy,s,d])=>`<g transform="translate(${x+dx} ${y+dy}) scale(${s*0.6})"><circle r="16" fill="url(#${u}glow)"><animate attributeName="opacity" values="0.3;1;0.3" dur="2.4s" begin="${d}s" repeatCount="indefinite"/></circle><path d="M0 -15 C1 -4 4 -1 15 0 C4 1 1 4 0 15 C-1 4 -4 1 -15 0 C-4 -1 -1 -4 0 -15 Z" fill="#FFFFFF"/></g>`).join('')}
];
function accDefs(u){
  return metalDefs(u) + `
<linearGradient id="${u}leather" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D0503C"/><stop offset="1" stop-color="#8E2A1E"/></linearGradient>
<linearGradient id="${u}satin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFB3D2"/><stop offset="0.45" stop-color="#F0619E"/><stop offset="0.8" stop-color="#C02E70"/><stop offset="1" stop-color="#E5579A"/></linearGradient>
<linearGradient id="${u}party" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3FBFA6"/><stop offset="0.5" stop-color="#7CF0D6"/><stop offset="1" stop-color="#2E9C87"/></linearGradient>
<radialGradient id="${u}pompom" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stop-color="#FFF8D6"/><stop offset="0.6" stop-color="#FFD86B"/><stop offset="1" stop-color="#D9A320"/></radialGradient>
<linearGradient id="${u}lens" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B3F52"/><stop offset="0.6" stop-color="#14161F"/><stop offset="1" stop-color="#2A3A55"/></linearGradient>
<linearGradient id="${u}pinklens" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF9CC6" stop-opacity="0.95"/><stop offset="1" stop-color="#D93A7E" stop-opacity="0.9"/></linearGradient>
<radialGradient id="${u}petal" cx="0.5" cy="0.9" r="0.9"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.5" stop-color="#FFE0EC"/><stop offset="1" stop-color="#F59BC0"/></radialGradient>
<linearGradient id="${u}velvet" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5BB8F0"/><stop offset="0.6" stop-color="#1F5E9E"/><stop offset="1" stop-color="#2E73B8"/></linearGradient>
<linearGradient id="${u}velvetp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9C7BE8"/><stop offset="0.6" stop-color="#4E2F9E"/><stop offset="1" stop-color="#6A48C2"/></linearGradient>
<pattern id="${u}knitp" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#F0619E"/><path d="M0 0 L3 4 L6 0" stroke="#D94A86" stroke-width="1.2" fill="none"/></pattern>
<linearGradient id="${u}knitshade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.25"/><stop offset="1" stop-color="#000000" stop-opacity="0.2"/></linearGradient>`;
}
// Strickschal nutzt Muster + Schatten (als zwei Ebenen)
function fixKnit(svg, u){ return svg.replace(new RegExp(`fill="url\\(#${u}knit\\)"`, 'g'), `fill="url(#${u}knitp)"`); }
const ACC_ON_HEAD = {head:1, eyes:1, ear:1, ear2:1};
function petAccParts(pet, equipped){
  const A = PET_ANCHORS[petKey(pet)], out = {head:'', body:''};
  if (!A || !equipped) return out;
  const u = artUid();
  const order = ['scarf','collar','bowtie','bell','bow','flower','partyhat','crown','wizard','sunglasses','heartglasses','glitter'];
  const on = order.filter(id=>Object.values(equipped).includes(id));
  if (!on.length) return out;
  on.forEach(id=>{ const a = ACC.find(x=>x.id===id); const [x,y] = A[a.at];
    const g = `<g transform="translate(${x} ${y}) scale(${A.k}) translate(${-x} ${-y})">${fixKnit(a.svg(x,y,u), u)}</g>`;
    if (ACC_ON_HEAD[a.at] && id !== 'glitter') out.head += g; else out.body += g; });
  out.body = `<defs>${accDefs(u)}</defs>` + out.body;
  return out;
}
// Kompatibilität: Accessoires werden jetzt direkt in petSVG eingebaut
function petAccSVG(){ return ''; }
function accIcon(id){
  const a = ACC.find(x=>x.id===id), u = artUid();
  if (id === 'glitter') return `<svg viewBox="-30 -30 60 60" width="44" height="44" aria-hidden="true"><defs>${accDefs(u)}</defs><circle r="20" fill="url(#${u}glow)"/><path d="M-4 -24 C-3 -12 0 -9 12 -8 C0 -7 -3 -4 -4 8 C-5 -4 -8 -7 -20 -8 C-8 -9 -5 -12 -4 -24 Z" fill="#FFFFFF"/><path d="M14 6 C14.6 12 16 13.4 22 14 C16 14.6 14.6 16 14 22 C13.4 16 12 14.6 6 14 C12 13.4 13.4 12 14 6 Z" fill="#FFE7A8"/></svg>`;
  const y = id==='bell' ? 22 : a.at==='neck' ? 22 : a.at==='head' ? 40 : 30;
  const k = id==='bell' ? 2.4 : a.at==='neck' ? 1.2 : 1.5;
  return `<svg viewBox="0 0 60 60" width="44" height="44" aria-hidden="true"><defs>${accDefs(u)}</defs><g transform="translate(30 30) scale(${k}) translate(-30 -30)">${fixKnit(a.svg(30, y, u), u)}</g></svg>`;
}
