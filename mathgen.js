/* Lernano – Mathe-Trainer: erzeugt Aufgaben nach Art und Niveau, jeweils mit Lösungsweg */
const MT_TYPES = [
  {id:'plusminus', name:'Plus & Minus'},
  {id:'mal',       name:'Mal'},
  {id:'durch',     name:'Durch'},
  {id:'kette',     name:'Kettenrechnungen'},
  {id:'dezimal',   name:'Dezimalzahlen'},
  {id:'gemischt',  name:'Gemischt'}
];
const MT_LEVELS = [
  {id:1, name:'Einfach'},
  {id:2, name:'Mittel'},
  {id:3, name:'Schwierig'},
  {id:4, name:'Sehr schwierig'}
];
const MT_ROUND = 8;

const mtR = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const mtPick = arr => arr[Math.floor(Math.random() * arr.length)];
// Zahlen schön schreiben: 12'345 und 3.75 (Schweizer Schreibweise)
function mtF(n){
  const neg = n < 0; n = Math.abs(n);
  let [i, d] = (Math.round(n * 1000) / 1000).toString().split('.');
  if (i.length > 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "'");
  return (neg ? '−' : '') + i + (d ? '.' + d : '');
}
const mtRound = x => Math.round(x * 1000) / 1000;

const MT_GEN = {
  plusminus(l){
    if (l === 1) { const a = mtR(12, 89), b = mtR(5, 99 - a > 5 ? 99 - a : 9);
      if (Math.random() < .5) return {q:`${a} + ${b}`, a:a+b, s:`${a} + ${Math.floor(b/10)*10} = ${a + Math.floor(b/10)*10}, dann + ${b%10} = ${a+b}.`};
      const c = a + b; return {q:`${c} − ${b}`, a:a, s:`${c} − ${Math.floor(b/10)*10} = ${c - Math.floor(b/10)*10}, dann − ${b%10} = ${a}.`}; }
    if (l === 2) { const a = mtR(120, 780), b = mtR(110, 999 - a);
      if (Math.random() < .5) return {q:`${a} + ${b}`, a:a+b, s:`Hunderter: ${Math.floor(a/100)*100} + ${Math.floor(b/100)*100} = ${(Math.floor(a/100)+Math.floor(b/100))*100}. Rest: ${a%100} + ${b%100} = ${a%100 + b%100}. Zusammen ${a+b}.`};
      const c = a + b; return {q:`${c} − ${a}`, a:b, s:`Rechne von ${a} hoch bis ${c}: das sind ${b}. Probe: ${a} + ${b} = ${c}.`}; }
    if (l === 3) { const a = mtR(1200, 6000), b = mtR(800, 3000), c = mtR(300, Math.min(2500, a + b - 100));
      return {q:`${mtF(a)} + ${mtF(b)} − ${mtF(c)}`, a:a+b-c, s:`Von links nach rechts: ${mtF(a)} + ${mtF(b)} = ${mtF(a+b)}, dann − ${mtF(c)} = ${mtF(a+b-c)}.`}; }
    const a = mtR(15000, 60000), b = mtR(8000, 40000), c = mtR(5000, a - 3000), d = mtR(1000, 9000);
    const r = a - c + b - d;
    return {q:`${mtF(a)} − ${mtF(c)} + ${mtF(b)} − ${mtF(d)}`, a:r, s:`Schritt für Schritt: ${mtF(a)} − ${mtF(c)} = ${mtF(a-c)}; + ${mtF(b)} = ${mtF(a-c+b)}; − ${mtF(d)} = ${mtF(r)}.`};
  },
  mal(l){
    if (l === 1) { const a = mtR(2, 10), b = mtR(2, 10); return {q:`${a} · ${b}`, a:a*b, s:`Einmaleins: ${a} · ${b} = ${a*b}.`}; }
    if (l === 2) {
      if (Math.random() < .35) { const a = mtR(3, 99), f = mtPick([10, 100, 1000]); return {q:`${a} · ${mtF(f)}`, a:a*f, s:`Mal ${mtF(f)}: einfach ${String(f).length - 1} Null${f > 10 ? 'en' : ''} anhängen → ${mtF(a*f)}.`}; }
      const a = mtR(12, 98), b = mtR(3, 9), t = Math.floor(a/10)*10, e = a % 10;
      return {q:`${a} · ${b}`, a:a*b, s:`${t} · ${b} = ${t*b} und ${e} · ${b} = ${e*b}. Zusammen ${a*b}.`}; }
    if (l === 3) { const a = mtR(13, 89), b = mtR(12, 49), bt = Math.floor(b/10)*10, be = b % 10;
      return {q:`${a} · ${b}`, a:a*b, s:`${a} · ${bt} = ${a*bt} und ${a} · ${be} = ${a*be}. Zusammen ${mtF(a*b)}.`}; }
    const a = mtR(112, 899), b = mtR(13, 79), bt = Math.floor(b/10)*10, be = b % 10;
    return {q:`${a} · ${b}`, a:a*b, s:`${a} · ${bt} = ${mtF(a*bt)} und ${a} · ${be} = ${mtF(a*be)}. Zusammen ${mtF(a*b)}.`};
  },
  durch(l){
    if (l === 1) { const b = mtR(2, 10), r = mtR(2, 10); return {q:`${b*r} : ${b}`, a:r, s:`Umkehr vom Einmaleins: ${r} · ${b} = ${b*r}, also ${b*r} : ${b} = ${r}.`}; }
    if (l === 2) { const b = mtR(3, 9), r = mtR(12, 99); return {q:`${b*r} : ${b}`, a:r, s:`Zerlegen: ${b*Math.floor(r/10)*10} : ${b} = ${Math.floor(r/10)*10} und ${b*(r%10)} : ${b} = ${r%10}. Zusammen ${r}.`}; }
    if (l === 3) { const b = mtR(12, 25), r = mtR(14, 99); return {q:`${mtF(b*r)} : ${b}`, a:r, s:`Probe mit Mal: ${r} · ${b} = ${mtF(b*r)}. Also ${mtF(b*r)} : ${b} = ${r}.`}; }
    const b = mtR(13, 64), r = mtR(105, 980); return {q:`${mtF(b*r)} : ${b}`, a:r, s:`Schriftlich dividieren. Probe: ${r} · ${b} = ${mtF(b*r)}. Also Ergebnis ${r}.`};
  },
  kette(l){
    if (l === 1) { const a = mtR(10, 40), b = mtR(5, 30), c = mtR(3, a + b - 2);
      return {q:`${a} + ${b} − ${c}`, a:a+b-c, s:`Von links nach rechts: ${a} + ${b} = ${a+b}, dann − ${c} = ${a+b-c}.`}; }
    if (l === 2) {
      const a = mtR(2, 9), b = mtR(3, 9), c = mtR(5, 40);
      if (Math.random() < .5) return {q:`${c} + ${a} · ${b}`, a:c+a*b, s:`Punkt vor Strich: zuerst ${a} · ${b} = ${a*b}. Dann ${c} + ${a*b} = ${c+a*b}.`};
      const d = mtR(2, 9), e = mtR(2, 9);
      return {q:`${a} · ${b} − ${d*e} : ${d}`, a:a*b-e, s:`Punkt vor Strich: ${a} · ${b} = ${a*b} und ${d*e} : ${d} = ${e}. Dann ${a*b} − ${e} = ${a*b-e}.`, ok:a*b-e >= 0};
    }
    if (l === 3) {
      const a = mtR(6, 30), b = mtR(4, 20), c = mtR(2, 9), d = mtR(2, 6), e0 = (a+b)*c;
      const e = mtPick([2, 3, 4, 5, 6].filter(x => e0 % x === 0)) || 0;
      if (Math.random() < .5 || !e) { const f = mtR(5, Math.max(6, e0 - 1));
        return {q:`(${a} + ${b}) · ${c} − ${f}`, a:e0-f, s:`Zuerst die Klammer: ${a} + ${b} = ${a+b}. Dann ${a+b} · ${c} = ${e0}. Zum Schluss ${e0} − ${f} = ${e0-f}.`}; }
      return {q:`(${a} + ${b}) · ${c} : ${e} + ${d}`, a:e0/e+d, s:`Klammer: ${a} + ${b} = ${a+b}. Von links: ${a+b} · ${c} = ${e0}, ${e0} : ${e} = ${e0/e}. Dann + ${d} = ${e0/e+d}.`};
    }
    const a = mtR(6, 15), b = mtR(4, 12), d = mtR(3, 9);
    // c so wählen, dass die Klammer ohne Rest durch d teilbar ist
    const d0 = d * mtR(Math.max(2, Math.ceil(5 / d)), Math.floor((a*b - 5) / d)), c = a*b - d0;
    const e = mtR(3, 12), f = mtR(3, 12), g = mtR(2, 9);
    const r = d0/d + e*f - g;
    return {q:`(${a} · ${b} − ${c}) : ${d} + ${e} · ${f} − ${g}`, a:r,
      s:`Klammer: ${a} · ${b} = ${a*b}, − ${c} = ${d0}. Punkt vor Strich: ${d0} : ${d} = ${d0/d} und ${e} · ${f} = ${e*f}. Dann ${d0/d} + ${e*f} = ${d0/d+e*f}, − ${g} = ${r}.`};
  },
  dezimal(l){
    if (l === 1) { const a = mtR(11, 89)/10, b = mtR(11, 89)/10;
      return {q:`${mtF(a)} + ${mtF(b)}`, a:mtRound(a+b), s:`Komma unter Komma: Ganze ${Math.floor(a)} + ${Math.floor(b)}, Zehntel ${Math.round(a*10)%10} + ${Math.round(b*10)%10}. Ergebnis ${mtF(mtRound(a+b))}.`}; }
    if (l === 2) { const a = mtR(1050, 9950)/100, b = mtR(105, a*100 - 50)/100;
      return {q:`${mtF(a)} − ${mtF(b)}`, a:mtRound(a-b), s:`Komma unter Komma schreiben und stellenweise abziehen: ${mtF(a)} − ${mtF(b)} = ${mtF(mtRound(a-b))}.`}; }
    if (l === 3) { const a = mtR(12, 95)/10, b = mtR(3, 9);
      if (Math.random() < .5) return {q:`${mtF(a)} · ${b}`, a:mtRound(a*b), s:`Ohne Komma: ${Math.round(a*10)} · ${b} = ${Math.round(a*10)*b}. Eine Stelle nach dem Komma → ${mtF(mtRound(a*b))}.`};
      const r = mtR(12, 95)/10; return {q:`${mtF(mtRound(r*b))} : ${b}`, a:r, s:`Ohne Komma: ${Math.round(r*b*10)} : ${b} = ${Math.round(r*10)}. Eine Stelle nach dem Komma → ${mtF(r)}.`}; }
    const a = mtR(105, 995)/100, b = mtR(12, 48)/10;
    return {q:`${mtF(a)} · ${mtF(b)}`, a:mtRound(a*b), s:`Ohne Komma: ${Math.round(a*100)} · ${Math.round(b*10)} = ${mtF(Math.round(a*100)*Math.round(b*10))}. Zusammen 3 Stellen nach dem Komma → ${mtF(mtRound(a*b))}.`};
  }
};

function mtMake(type, level){
  const out = [], seen = new Set();
  let guard = 0;
  while (out.length < MT_ROUND && guard++ < 400) {
    const ty = type === 'gemischt' ? mtPick(['plusminus','mal','durch','kette','dezimal']) : type;
    const t = MT_GEN[ty](level);
    if (t.ok === false || !isFinite(t.a) || t.a < 0 || seen.has(t.q)) continue;
    seen.add(t.q);
    out.push({q: t.q + ' = ?', a: String(mtRound(t.a)), s: t.s});
  }
  return out;
}
