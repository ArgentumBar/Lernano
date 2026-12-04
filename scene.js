// Lernano – Landschaft im Alpstein (Appenzellerland). Belohnung für richtige Voci-Antworten.
// Zeichenfläche 800 × 500. Jedes Teil hat eine Ebene z (klein = hinten).

function rng(seed){ let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

function sceneDefs(u){
  return `
<linearGradient id="${u}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4F8FD6"/><stop offset="0.5" stop-color="#9CC9EE"/><stop offset="0.78" stop-color="#D8E8F3"/><stop offset="1" stop-color="#EEF0E6"/></linearGradient>
<linearGradient id="${u}far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FA9BF"/><stop offset="1" stop-color="#B7C8D2"/></linearGradient>
<linearGradient id="${u}mid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9CC65A"/><stop offset="0.45" stop-color="#6FA43C"/><stop offset="1" stop-color="#3F7628"/></linearGradient>
<linearGradient id="${u}front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B2D564"/><stop offset="0.5" stop-color="#7DB044"/><stop offset="1" stop-color="#4E8A2E"/></linearGradient>
<linearGradient id="${u}rockA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E6E3DD"/><stop offset="0.45" stop-color="#BFC0C2"/><stop offset="1" stop-color="#8E949C"/></linearGradient>
<linearGradient id="${u}rockB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D0D6DF"/><stop offset="1" stop-color="#9EA9B8"/></linearGradient>
<linearGradient id="${u}rockC" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9C978F"/><stop offset="0.6" stop-color="#C9C4BA"/><stop offset="1" stop-color="#8A857C"/></linearGradient>
<linearGradient id="${u}alp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FB85A" stop-opacity="0"/><stop offset="0.35" stop-color="#86B050" stop-opacity="0.75"/><stop offset="1" stop-color="#5E8E3A"/></linearGradient>
<linearGradient id="${u}lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5FA9A5"/><stop offset="1" stop-color="#245E66"/></linearGradient>
<linearGradient id="${u}wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D2A46A"/><stop offset="1" stop-color="#A67444"/></linearGradient>
<linearGradient id="${u}roof" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8A6A55"/><stop offset="0.5" stop-color="#6B4E3C"/><stop offset="1" stop-color="#4F382A"/></linearGradient>
<linearGradient id="${u}fir" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3D7A45"/><stop offset="0.55" stop-color="#24502C"/><stop offset="1" stop-color="#173A20"/></linearGradient>
<linearGradient id="${u}cow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9A6A45"/><stop offset="1" stop-color="#5C3A22"/></linearGradient>
<linearGradient id="${u}path" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CDBB98"/><stop offset="1" stop-color="#B59D74"/></linearGradient>
<linearGradient id="${u}haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0"/><stop offset="0.6" stop-color="#EEF4F8" stop-opacity="0.55"/><stop offset="1" stop-color="#EEF4F8" stop-opacity="0"/></linearGradient>
<radialGradient id="${u}sun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFFBEA" stop-opacity="1"/><stop offset="0.12" stop-color="#FFF3C8" stop-opacity="0.9"/><stop offset="0.4" stop-color="#FFE9A8" stop-opacity="0.35"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient>
<linearGradient id="${u}glow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF9A6B" stop-opacity="0.45"/><stop offset="0.45" stop-color="#FFC08A" stop-opacity="0.25"/><stop offset="1" stop-color="#FFD9A0" stop-opacity="0.05"/></linearGradient>
<filter id="${u}rock" filterUnits="userSpaceOnUse" x="0" y="0" width="800" height="500">
  <feTurbulence type="fractalNoise" baseFrequency="0.014 0.05" numOctaves="5" seed="7" result="n"/>
  <feDiffuseLighting in="n" surfaceScale="7" lighting-color="#FFFFFF" result="lit"><feDistantLight azimuth="235" elevation="38"/></feDiffuseLighting>
  <feComponentTransfer in="lit" result="lit2"><feFuncR type="linear" slope="0.72" intercept="0.36"/><feFuncG type="linear" slope="0.72" intercept="0.36"/><feFuncB type="linear" slope="0.72" intercept="0.38"/></feComponentTransfer>
  <feComposite in="lit2" in2="SourceGraphic" operator="in" result="tex"/>
  <feBlend in="SourceGraphic" in2="tex" mode="multiply"/>
</filter>
<filter id="${u}grass" filterUnits="userSpaceOnUse" x="0" y="0" width="800" height="500">
  <feTurbulence type="fractalNoise" baseFrequency="0.5 0.12" numOctaves="3" seed="4" result="n"/>
  <feColorMatrix in="n" type="saturate" values="0" result="g"/>
  <feComponentTransfer in="g" result="g2"><feFuncR type="linear" slope="0.4" intercept="0.72"/><feFuncG type="linear" slope="0.4" intercept="0.74"/><feFuncB type="linear" slope="0.4" intercept="0.7"/></feComponentTransfer>
  <feComposite in="g2" in2="SourceGraphic" operator="in" result="tex"/>
  <feBlend in="SourceGraphic" in2="tex" mode="multiply"/>
</filter>
<filter id="${u}wood" x="-5%" y="-5%" width="110%" height="110%">
  <feTurbulence type="fractalNoise" baseFrequency="0.9 0.05" numOctaves="2" seed="2" result="n"/>
  <feColorMatrix in="n" type="saturate" values="0" result="g"/>
  <feComponentTransfer in="g" result="g2"><feFuncR type="linear" slope="0.45" intercept="0.68"/><feFuncG type="linear" slope="0.45" intercept="0.68"/><feFuncB type="linear" slope="0.45" intercept="0.68"/></feComponentTransfer>
  <feComposite in="g2" in2="SourceGraphic" operator="in" result="tex"/>
  <feBlend in="SourceGraphic" in2="tex" mode="multiply"/>
</filter>
<filter id="${u}cloud" x="-30%" y="-60%" width="160%" height="220%">
  <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="4" seed="11" result="n"/>
  <feDisplacementMap in="SourceGraphic" in2="n" scale="34" xChannelSelector="R" yChannelSelector="G" result="d"/>
  <feGaussianBlur in="d" stdDeviation="2.2"/>
</filter>
<filter id="${u}blur"><feGaussianBlur stdDeviation="1.4"/></filter>
<filter id="${u}blur4"><feGaussianBlur stdDeviation="4"/></filter>
<filter id="${u}shadow" x="-20%" y="-20%" width="140%" height="160%"><feGaussianBlur stdDeviation="2"/></filter>`;
}

/* ---------- Bausteine ---------- */
function fir(u, x, y, h){
  const w = h * 0.42;
  let t = `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><rect x="${(-w*0.07).toFixed(1)}" y="${(-h*0.12).toFixed(1)}" width="${(w*0.14).toFixed(1)}" height="${(h*0.14).toFixed(1)}" fill="#4A3424"/>`;
  for (let i = 0; i < 4; i++) {
    const top = -h + i * h * 0.2, bw = w * (0.45 + i * 0.18);
    t += `<path d="M0 ${top.toFixed(1)} L${(-bw).toFixed(1)} ${(top + h*0.42).toFixed(1)} Q0 ${(top + h*0.36).toFixed(1)} ${bw.toFixed(1)} ${(top + h*0.42).toFixed(1)} Z" fill="url(#${u}fir)"/>`;
  }
  return t + `<path d="M0 ${(-h).toFixed(1)} L${(-w*0.3).toFixed(1)} ${(-h*0.5).toFixed(1)}" stroke="#5E9A5C" stroke-width="${(h*0.03).toFixed(2)}" opacity="0.5"/></g>`;
}
function cloud(u, x, y, s){
  return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#${u}cloud)">
<ellipse cx="0" cy="0" rx="70" ry="24" fill="#FFFFFF"/><ellipse cx="-30" cy="-14" rx="34" ry="24" fill="#FFFFFF"/><ellipse cx="22" cy="-22" rx="38" ry="30" fill="#FFFFFF"/><ellipse cx="58" cy="-6" rx="28" ry="18" fill="#FFFFFF"/>
<ellipse cx="6" cy="12" rx="72" ry="12" fill="#C9D6E2" opacity="0.8"/></g>`;
}
function cow(u, x, y, s, flip, bell){
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
<ellipse cx="0" cy="22" rx="30" ry="4" fill="#1E3A12" opacity="0.35" filter="url(#${u}shadow)"/>
<path d="M-20 4 L-21 22 M-13 6 L-12 22 M14 6 L13 22 M21 4 L22 22" stroke="#4A2E1A" stroke-width="4.2" stroke-linecap="round"/>
<path d="M-20 20 v2 M-12 20 v2 M13 20 v2 M22 20 v2" stroke="#2A1A10" stroke-width="4.4" stroke-linecap="round"/>
<path d="M-28 -4 C-28 -14 -14 -16 0 -15 C14 -16 26 -14 27 -4 C28 8 18 10 0 10 C-16 10 -28 8 -28 -4 Z" fill="url(#${u}cow)"/>
<path d="M-26 -8 C-14 -14 10 -14 24 -8" stroke="#B8875E" stroke-width="2" fill="none" opacity="0.5"/>
<path d="M-28 -6 C-34 -2 -35 8 -33 14" stroke="#5C3A22" stroke-width="1.6" fill="none"/><path d="M-34 12 l-1 4 l2 0 z" fill="#2A1A10"/>
<path d="M22 -10 C28 -18 38 -18 41 -12 C44 -6 44 2 40 5 C36 7 30 4 26 -2 Z" fill="url(#${u}cow)"/>
<ellipse cx="40" cy="2" rx="5" ry="4" fill="#D9C2A8"/><circle cx="41.5" cy="1" r="0.9" fill="#3A2A20"/>
<circle cx="35" cy="-10" r="1.3" fill="#1A120C"/><path d="M29 -17 q-3 -5 1 -7 M35 -17 q2 -5 6 -4" stroke="#EEE4D0" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<path d="M27 -15 l-5 -3 l1 4 z" fill="#7A4E30"/>
${bell ? `<path d="M28 4 Q30 8 32 9" stroke="#6B3A1C" stroke-width="2.4" fill="none"/><path d="M29 9 L35 9 L36 16 L28 16 Z" fill="#E7B53C" stroke="#8A6214" stroke-width="0.6"/><ellipse cx="32" cy="16" rx="4" ry="1.2" fill="#B8891E"/>` : ''}
</g>`;
}

/* ---------- Teile (Reihenfolge = Freischaltung) ---------- */
const LAND_ITEMS = [
  {id:'sun', name:'Morgensonne', z:5, svg:u=>`<circle cx="690" cy="88" r="150" fill="url(#${u}sun)"/><circle cx="690" cy="88" r="16" fill="#FFFDF2" filter="url(#${u}blur)"/>`},
  {id:'clouds', name:'Schönwetterwolken', z:12, svg:u=>cloud(u, 190, 78, 1) + cloud(u, 470, 52, 0.75)},
  {id:'saentis', name:'Säntis', z:20, svg:u=>`<g filter="url(#${u}rock)">
<path d="M372 310 L420 248 L455 222 L482 190 L506 160 L528 132 L548 106 L558 94 L568 104 L586 126 L606 150 L630 172 L664 198 L708 220 L760 238 L800 246 L800 330 L372 330 Z" fill="url(#${u}rockA)"/>
<path d="M558 94 L568 104 L586 126 L606 150 L630 172 L664 198 L708 220 L760 238 L800 246 L800 330 L640 330 C620 280 600 220 572 150 Z" fill="#6E7886" opacity="0.5"/>
<path d="M372 310 L420 248 L455 222 L482 190 L506 160 L528 132 L548 106 L558 94 L568 104 L586 126 L606 150 L630 172 L664 198 L708 220 L760 238 L800 246 L800 330 L372 330 Z" fill="#A9BED0" opacity="0.16"/></g>
<path d="M546 110 L538 130 L544 128 L540 146 M560 100 L556 122 L562 118 L560 140 M574 112 L578 132 L572 128 L576 150 M520 140 L512 160 L518 158 M600 150 L606 168" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.85" filter="url(#${u}blur)"/>
<path d="M482 190 L500 196 L520 188 L540 196 L560 190 L590 200 L620 196" stroke="#FFFFFF" stroke-width="2" fill="none" opacity="0.5" filter="url(#${u}blur)"/>
<rect x="549" y="88" width="20" height="7" fill="#D6D3CC"/><rect x="551" y="84" width="9" height="4" fill="#C2BFB8"/>
<path d="M558 84 V54" stroke="#8C8C8C" stroke-width="2"/><path d="M555 62 H561 M556 70 H560" stroke="#8C8C8C" stroke-width="1.2"/><circle cx="558" cy="54" r="1.5" fill="#E04040"/>
<path d="M372 310 L420 258 C470 248 520 262 562 248 C622 238 700 262 800 270 L800 330 L372 330 Z" fill="url(#${u}alp)" filter="url(#${u}grass)"/>`},
  {id:'altmann', name:'Altmann & Kreuzberge', z:18, svg:u=>`<g filter="url(#${u}rock)">
<path d="M150 312 L188 262 L208 248 L222 226 L234 238 L246 206 L258 222 L268 192 L278 210 L292 168 L304 150 L316 162 L330 184 L346 178 L362 198 L384 206 L410 236 L440 312 Z" fill="url(#${u}rockB)"/><path d="M304 150 L316 162 L330 184 L346 178 L362 198 L384 206 L410 236 L440 312 L360 312 C340 260 320 200 304 150 Z" fill="#7A8698" opacity="0.4"/></g>
<path d="M300 156 L294 176 L300 172 L296 190 M246 210 L242 226 M268 196 L264 214" stroke="#FFFFFF" stroke-width="2.4" fill="none" opacity="0.8" filter="url(#${u}blur)"/>
<path d="M150 312 L188 262 L208 248 L222 226 L234 238 L246 206 L258 222 L268 192 L278 210 L292 168 L304 150 L316 162 L330 184 L346 178 L362 198 L384 206 L410 236 L440 312 Z" fill="#B4C6D6" opacity="0.3"/><path d="M150 312 L190 270 C240 262 300 272 350 262 C390 256 420 270 440 312 Z" fill="url(#${u}alp)" opacity="0.7"/>`},
  {id:'lake', name:'Seealpsee', z:35, svg:u=>`<path d="M468 340 C500 328 600 326 652 336 C664 346 604 354 542 354 C500 354 468 350 468 340 Z" fill="url(#${u}lake)"/>
<path d="M500 336 L530 344 L560 338 L590 346 L620 338" stroke="#9AA6B0" stroke-width="6" fill="none" opacity="0.35" filter="url(#${u}blur4)"/>
<path d="M486 340 H530 M560 344 H612 M520 349 H560" stroke="#E4F4F4" stroke-width="1" opacity="0.7"/>
<path d="M468 340 C500 328 600 326 652 336" stroke="#2F5A3A" stroke-width="2.4" fill="none" opacity="0.6"/>`},
  {id:'forest', name:'Tannenwald', z:36, svg:u=>{ const r = rng(42); let t=''; for (let i=0;i<34;i++){ const x = 8 + i*8.8 + r()*6, y = 318 + Math.sin(i*0.5)*6 + r()*8; t += fir(u, x, y, 22 + r()*14); } for (let i=0;i<14;i++){ const x = 660 + i*10 + r()*6, y = 318 + r()*6; t += fir(u, x, y, 18 + r()*12); } return t; }},
  {id:'house', name:'Appenzeller Haus', z:40, svg:u=>`<g transform="translate(300 356)">
<ellipse cx="18" cy="2" rx="52" ry="5" fill="#2A4A1A" opacity="0.4" filter="url(#${u}shadow)"/>
<rect x="24" y="-26" width="38" height="27" fill="#8E5E36" filter="url(#${u}wood)"/><path d="M20 -24 L43 -40 L66 -24 Z" fill="url(#${u}roof)"/>
<rect x="34" y="-16" width="14" height="17" fill="#5A3A22"/>
<rect x="-22" y="-36" width="48" height="37" fill="url(#${u}wood)" filter="url(#${u}wood)"/>
<path d="M-27 -34 L2 -62 L31 -34 L27 -33 L2 -57 L-23 -33 Z" fill="url(#${u}roof)"/><path d="M-27 -34 L2 -62 L31 -34" stroke="#3E2A1E" stroke-width="1.2" fill="none"/>
${[0,1,2,3,4].map(i=>`<rect x="${-19 + i*9}" y="-30" width="7" height="8" fill="#F4EFE4"/><rect x="${-18 + i*9}" y="-29" width="5" height="6" fill="#33424E"/>`).join('')}
${[0,1,2,3,4].map(i=>`<rect x="${-19 + i*9}" y="-17" width="7" height="8" fill="#F4EFE4"/><rect x="${-18 + i*9}" y="-16" width="5" height="6" fill="#33424E"/>`).join('')}
<rect x="-6" y="-46" width="5" height="6" fill="#F4EFE4"/><rect x="4" y="-46" width="5" height="6" fill="#F4EFE4"/><rect x="-5" y="-45" width="3" height="4" fill="#33424E"/><rect x="5" y="-45" width="3" height="4" fill="#33424E"/>
<rect x="-22" y="-6" width="48" height="7" fill="#9A9690"/><path d="M-22 -36 H26" stroke="#F4EFE4" stroke-width="1.2"/>
<path d="M-17 -21 h6 M-8 -21 h6 M1 -21 h6 M10 -21 h6" stroke="#C24A3A" stroke-width="1.4"/></g>`},
  {id:'fence', name:'Appenzeller Zaun', z:60, svg:u=>{ let t=''; for (let i=0;i<18;i++){ const x = 18 + i*16, y = 398 - i*1.6; t += `<path d="M${x-6} ${y+14} L${x+6} ${y-12} M${x+6} ${y+14} L${x-6} ${y-12}" stroke="#7D6E5E" stroke-width="2.6" stroke-linecap="round"/>`; } return t + `<path d="M10 394 Q160 384 310 372" stroke="#8C7C6A" stroke-width="2.4" fill="none"/>`; }},
  {id:'cow1', name:'Braunvieh', z:62, svg:u=>cow(u, 470, 412, 1, false, true)},
  {id:'meadow', name:'Blumenwiese', z:64, svg:u=>{ const r = rng(7); let t=''; const cols=['#FFFFFF','#FFE066','#C9A8F0','#FFFFFF','#FFD3E6']; for (let i=0;i<150;i++){ const x = r()*800, y = 392 + r()*104; if (y < 388 + Math.sin(x/60)*6) continue; t += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.9 + (y-390)/60).toFixed(2)}" fill="${cols[i%5]}" opacity="0.95"/>`; } return t; }},
  {id:'path', name:'Wanderweg', z:55, svg:u=>`<path d="M392 500 C380 470 360 450 350 430 C340 410 330 390 322 372 C318 364 312 360 306 358 L312 358 C320 362 328 370 336 386 C348 410 364 440 384 470 C392 484 404 496 418 500 Z" fill="url(#${u}path)" opacity="0.92"/>
<g transform="translate(430 452)"><rect x="-1.5" y="-30" width="3" height="32" fill="#8C8C8C"/><path d="M0 -30 H22 L27 -26 L22 -22 H0 Z" fill="#F2C200" stroke="#8A6E00" stroke-width="0.6"/><path d="M0 -21 H20 L25 -17 L20 -13 H0 Z" fill="#F2C200" stroke="#8A6E00" stroke-width="0.6"/></g>`},
  {id:'maple', name:'Bergahorn', z:61, svg:u=>`<g transform="translate(118 404)"><ellipse cx="4" cy="4" rx="34" ry="5" fill="#1E3A12" opacity="0.35" filter="url(#${u}shadow)"/><path d="M-4 2 C-3 -20 -6 -34 -2 -48 M2 2 C2 -20 6 -32 2 -48" stroke="#5A4232" stroke-width="5" stroke-linecap="round"/>
${[[-16,-60,22,'#4F8A34'],[14,-64,24,'#5E9A3A'],[0,-82,26,'#6AA842'],[-24,-78,16,'#4A8030'],[24,-84,16,'#4A8030'],[0,-56,20,'#3F7428']].map(([x,y,r,c])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('')}
${[[-8,-90,8],[18,-74,7],[-20,-66,6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#9CCB5A" opacity="0.7"/>`).join('')}</g>`},
  {id:'cow2', name:'Kuh mit Glocke', z:62, svg:u=>cow(u, 640, 436, 1.15, true, true)},
  {id:'alphut', name:'Alphütte', z:37, svg:u=>`<g transform="translate(720 322)"><rect x="-16" y="-12" width="30" height="13" fill="#7E6A58" filter="url(#${u}wood)"/><rect x="-16" y="-3" width="30" height="4" fill="#9A958C"/><path d="M-20 -11 L-1 -22 L18 -11 Z" fill="#6E6A66"/><circle cx="-6" cy="-15" r="1.4" fill="#4E4A46"/><circle cx="6" cy="-14" r="1.4" fill="#4E4A46"/><rect x="-11" y="-9" width="4" height="4" fill="#33424E"/><rect x="2" y="-9" width="4" height="4" fill="#33424E"/></g>`},
  {id:'chapel', name:'Kapelle', z:38, svg:u=>`<g transform="translate(214 330)"><rect x="-10" y="-14" width="20" height="15" fill="#F2EEE6"/><path d="M-12 -13 L0 -22 L12 -13 Z" fill="#8A4A36"/><rect x="6" y="-30" width="7" height="17" fill="#F2EEE6"/><path d="M5 -30 L9.5 -40 L14 -30 Z" fill="#8A4A36"/><path d="M9.5 -40 V-44 M8 -42.5 H11" stroke="#3A3A3A" stroke-width="0.8"/><path d="M-3 1 V-6 Q0 -9 3 -6 V1 Z" fill="#6A4A32"/><rect x="-10" y="-14" width="20" height="15" fill="#C9C2B4" opacity="0.25"/></g>`},
  {id:'cliff', name:'Ebenalp mit Berggasthaus', z:22, svg:u=>`<g filter="url(#${u}rock)"><path d="M0 330 L0 150 C18 138 46 144 66 164 C86 156 104 170 120 196 L136 238 L148 290 L160 330 Z" fill="url(#${u}rockC)"/></g>
<path d="M0 150 C18 138 46 144 66 164 C86 156 104 170 120 196" stroke="#5E8A3A" stroke-width="6" fill="none" stroke-linecap="round"/>
<g transform="translate(64 228)"><path d="M-22 -26 C-8 -34 14 -34 30 -24 L26 -20 C12 -28 -6 -28 -18 -22 Z" fill="#7E776C"/><rect x="-12" y="-20" width="26" height="18" fill="url(#${u}wood)"/><path d="M-15 -19 L1 -28 L17 -19 Z" fill="url(#${u}roof)"/>${[0,1,2,3].map(i=>`<rect x="${-9 + i*6}" y="-15" width="4" height="4" fill="#F4EFE4"/>`).join('')}<path d="M-12 -2 H14" stroke="#E04040" stroke-width="1.4"/></g>
<path d="M0 330 L0 150 C18 138 46 144 66 164 C86 156 104 170 120 196 L136 238 L148 290 L160 330 Z" fill="#B4C6D6" opacity="0.14"/>`},
  {id:'cablecar', name:'Säntis-Schwebebahn', z:24, svg:u=>`<path d="M392 312 L556 92" stroke="#3A3A3A" stroke-width="0.9"/><path d="M398 314 L560 94" stroke="#3A3A3A" stroke-width="0.7"/><g transform="translate(470 210)"><path d="M0 -6 V2" stroke="#3A3A3A" stroke-width="1.2"/><rect x="-7" y="2" width="14" height="10" rx="2" fill="#D63A2E"/><rect x="-5" y="4" width="10" height="4" fill="#BFD8E8"/></g>`},
  {id:'goats', name:'Geissen', z:63, svg:u=>[[232,432,1,'#F2EEE6'],[258,442,0.85,'#8A6A4A']].map(([x,y,s,c])=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="12" rx="14" ry="2.5" fill="#1E3A12" opacity="0.35"/><path d="M-9 2 V12 M-4 3 V12 M5 3 V12 M9 2 V12" stroke="#4A3A2A" stroke-width="2"/><ellipse cx="0" cy="0" rx="13" ry="7" fill="${c}"/><path d="M10 -3 Q16 -10 19 -6 Q20 -1 15 1 Z" fill="${c}"/><path d="M15 -9 Q12 -16 8 -16" stroke="#6A5A4A" stroke-width="1.6" fill="none"/><path d="M18 -1 v4" stroke="${c}" stroke-width="1.5"/><circle cx="16" cy="-5" r="0.9" fill="#222"/></g>`).join('')},
  {id:'stream', name:'Bergbach', z:56, svg:u=>`<path d="M650 340 C664 360 640 380 668 400 C696 420 680 450 720 470 C744 482 760 492 770 500 L790 500 C776 486 760 476 738 462 C700 440 714 414 684 392 C660 374 680 356 662 338 Z" fill="#6FB4D6" opacity="0.9"/><path d="M664 360 C670 372 660 384 676 396 M700 430 C706 444 716 456 734 466" stroke="#FFFFFF" stroke-width="1.6" fill="none" opacity="0.8" stroke-dasharray="6 5"/>`},
  {id:'ibex', name:'Steinbock', z:23, svg:u=>`<g transform="translate(301 151) scale(0.55)"><path d="M-6 0 V8 M-2 1 V8 M4 1 V8 M7 0 V8" stroke="#4A3E32" stroke-width="1.4"/><ellipse cx="0" cy="-1" rx="8" ry="4.2" fill="#7A6A58"/><path d="M6 -3 Q10 -8 12 -6 Q13 -3 10 -1 Z" fill="#7A6A58"/><path d="M9 -6 C6 -16 0 -18 -4 -14" stroke="#5A4E40" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>`},
  {id:'eagle', name:'Bartgeier', z:14, svg:u=>`<g transform="translate(318 112) scale(0.55) translate(-318 -112)"><path d="M290 112 C300 104 312 104 318 110 C324 104 336 104 346 112 C336 110 326 112 318 116 C310 112 300 110 290 112 Z" fill="#3A2E26"/><path d="M314 114 L318 120 L322 114" fill="#3A2E26"/></g>`},
  {id:'gentian', name:'Enzian & Edelweiss', z:66, svg:u=>`<g transform="translate(54 474)">${[[-18,0,1],[0,-6,1.15],[16,2,0.9]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 14 V0" stroke="#3E7A2E" stroke-width="2"/><path d="M-7 -2 C-7 -14 7 -14 7 -2 L4 4 H-4 Z" fill="#1E4FB8"/><path d="M-7 -2 L-9 -6 L-4 -4 L0 -8 L4 -4 L9 -6 L7 -2" fill="#2E66D8"/><path d="M-2 -10 C-2 -4 -1 0 0 3" stroke="#7FA8F0" stroke-width="1" fill="none"/></g>`).join('')}</g>
<g transform="translate(100 482)">${[0,45,90,135,180,225,270,315].map(a=>`<ellipse cx="0" cy="-6" rx="2.6" ry="6.5" fill="#F4F2EC" stroke="#C9C6BE" stroke-width="0.4" transform="rotate(${a})"/>`).join('')}<circle r="3.2" fill="#E8D88A"/><path d="M0 8 V18" stroke="#6E8A5A" stroke-width="2"/></g>`},
  {id:'paraglider', name:'Gleitschirm', z:15, svg:u=>`<g transform="translate(650 150)"><path d="M-26 0 C-18 -12 18 -12 26 0 C18 -6 -18 -6 -26 0 Z" fill="#FF5FA8"/><path d="M-14 -7 C-4 -10 4 -10 14 -7" stroke="#FFD86B" stroke-width="3" fill="none"/><path d="M-24 0 L0 20 M24 0 L0 20 M-10 -4 L0 20 M10 -4 L0 20" stroke="#333" stroke-width="0.4"/><circle cx="0" cy="21" r="2" fill="#2B3A6B"/><path d="M0 23 V28" stroke="#2B3A6B" stroke-width="2"/></g>`},
  {id:'dog', name:'Appenzeller Sennenhund', z:63, svg:u=>`<g transform="translate(380 446)"><ellipse cx="0" cy="12" rx="18" ry="3" fill="#1E3A12" opacity="0.35"/><path d="M-10 2 V12 M-5 3 V12 M6 3 V12 M10 2 V12" stroke="#1E1A18" stroke-width="2.6" stroke-linecap="round"/><path d="M-10 10 v2 M-5 10 v2 M6 10 v2 M10 10 v2" stroke="#FFFFFF" stroke-width="2.6"/><ellipse cx="0" cy="0" rx="14" ry="7" fill="#1E1A18"/><ellipse cx="4" cy="4" rx="7" ry="3" fill="#FFFFFF"/><path d="M-14 -2 C-20 -10 -18 -14 -14 -12" stroke="#1E1A18" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-16 -12 C-15 -14 -12 -14 -12 -12" stroke="#FFFFFF" stroke-width="2" fill="none"/><circle cx="14" cy="-5" r="6.5" fill="#1E1A18"/><path d="M14 -5 L22 -3 L21 1 L13 0 Z" fill="#1E1A18"/><path d="M15 -3 L22 -2 L21 1 L14 0 Z" fill="#FFFFFF"/><circle cx="16" cy="-7" r="1.3" fill="#B8642E"/><path d="M13 -10 L10 -14 L16 -11 Z" fill="#1E1A18"/><path d="M10 0 C12 4 16 4 18 2" stroke="#B8642E" stroke-width="2" fill="none"/><circle cx="21.5" cy="-2.5" r="1" fill="#000"/></g>`},
  {id:'flag', name:'Schweizerfahne', z:41, svg:u=>`<g transform="translate(276 318)"><path d="M0 0 V-46" stroke="#D9D6D0" stroke-width="1.6"/><path d="M1 -46 C8 -48 14 -43 21 -45 L21 -31 C14 -29 8 -34 1 -32 Z" fill="#DA291C"/><path d="M9 -42 h4 v3 h3 v4 h-3 v3 h-4 v-3 h-3 v-4 h3 Z" fill="#FFFFFF"/></g>`},
  {id:'glow', name:'Alpenglühen', z:90, svg:u=>`<rect width="800" height="500" fill="url(#${u}glow)" style="mix-blend-mode:soft-light"/><path d="M548 106 L558 94 L568 104 L586 126 L560 118 Z M292 168 L304 150 L316 162 L300 166 Z" fill="#FF9E7A" opacity="0.45"/>`}
];

function landscapeSVG(n){
  const u = artUid();
  const on = LAND_ITEMS.slice(0, n);
  const layer = (lo, hi) => on.filter(i=>i.z >= lo && i.z < hi).sort((a,b)=>a.z-b.z).map(i=>i.svg(u)).join('');
  return `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Deine Landschaft im Alpstein mit ${n} Teilen"><defs>${sceneDefs(u)}</defs>
<rect width="800" height="500" fill="url(#${u}sky)"/>${layer(0, 25)}
<path d="M0 300 C80 282 160 292 240 284 C330 274 420 294 520 288 C620 282 700 294 800 286 V340 H0 Z" fill="url(#${u}far)"/>
<rect x="0" y="250" width="800" height="100" fill="url(#${u}haze)"/>${layer(25, 30)}
<path d="M0 320 C90 298 170 302 260 318 C340 332 410 314 470 320 C560 332 640 308 720 314 C760 317 785 322 800 320 V420 H0 Z" fill="url(#${u}mid)" filter="url(#${u}grass)"/>${layer(30, 50)}
<path d="M0 392 C120 370 260 372 400 388 C540 404 660 380 800 386 V500 H0 Z" fill="url(#${u}front)" filter="url(#${u}grass)"/>
<path d="M0 392 C120 370 260 372 400 388 C540 404 660 380 800 386" stroke="#C8E27A" stroke-width="2" fill="none" opacity="0.6"/>${layer(50, 200)}
</svg>`;
}
