/* Draws organic mechanisms and structures for the lessons. A diagram is a list of atoms, bonds and curly arrows:
   at: name -> [x, y, label, small label, dx, dy]; bo: "a-b", "a=b", "a#b", "a>b" (wedge), "a:b" (dashes);
   ar: [from, to, bend], where from/to is an atom, a bond ("a-b") or [x, y]; rx: reaction arrow [x1, y, x2, words]; tx: plain words. */
(function(){
const OUT = window.LSVG = window.LSVG || {};
const len = s => [...s.replace(/[⁰¹²³⁴-⁹⁺⁻₀-₉]/g, "")].length + .55 * [...s].filter(c => /[⁰¹²³⁴-⁹⁺⁻₀-₉]/.test(c)).length;
const box = a => a[2] ? [Math.max(8, len(a[2]) * 5.4 + 2), 10] : [0, 0];
const edge = (a, x, y, gap = 0) => { const dx = x - a[0], dy = y - a[1], d = Math.hypot(dx, dy) || 1, [w, h] = box(a), k = Math.min(w / Math.abs(dx || 1e-6), h / Math.abs(dy || 1e-6)) + gap / d; return [a[0] + dx * k, a[1] + dy * k]; };
const n = v => v.toFixed(1);
const draw = (w, h, label, cap, d) => () => {
  const A = d.at || {}; let s = "";
  const B = b => { const m = b.match(/^(\w+)([-=#>:])(\w+)$/); return [A[m[1]], m[2], A[m[3]]]; };
  const mid = b => { const [p, , q] = B(b), u = edge(p, q[0], q[1]), v = edge(q, p[0], p[1]); return [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2]; };
  (d.bo || []).forEach(b => { const [p, k, q] = B(b), [x1, y1] = edge(p, q[0], q[1]), [x2, y2] = edge(q, p[0], p[1]), l = Math.hypot(x2 - x1, y2 - y1) || 1, ux = -(y2 - y1) / l, uy = (x2 - x1) / l;
    const ln = o => `<path d="M${n(x1 + ux * o)} ${n(y1 + uy * o)}L${n(x2 + ux * o)} ${n(y2 + uy * o)}" class="ax"/>`;
    if (k === ">") s += `<path d="M${n(x1)} ${n(y1)}L${n(x2 + ux * 5)} ${n(y2 + uy * 5)}L${n(x2 - ux * 5)} ${n(y2 - uy * 5)}z" style="fill:var(--ink)"/>`;
    else if (k === ":") for (let i = 1; i <= 6; i++) { const t = i / 6, o = 5 * t; s += `<path d="M${n(x1 + (x2 - x1) * t + ux * o)} ${n(y1 + (y2 - y1) * t + uy * o)}L${n(x1 + (x2 - x1) * t - ux * o)} ${n(y1 + (y2 - y1) * t - uy * o)}" class="ax"/>`; }
    else s += (k === "=" ? [-2.6, 2.6] : k === "#" ? [-4, 0, 4] : [0]).map(ln).join(""); });
  Object.values(A).forEach(a => { if (a[2]) s += `<text x="${a[0]}" y="${a[1] + 6}" text-anchor="middle" class="ma">${a[2]}</text>`; if (a[3]) s += `<text x="${a[0] + (a[4] ?? 15)}" y="${a[1] + (a[5] ?? -8)}" text-anchor="middle" class="ms">${a[3]}</text>`; });
  (d.ar || []).forEach(([f, t, bend]) => { const P = z => Array.isArray(z) ? z : /[-=#]/.test(z) ? mid(z) : A[z], p = P(f), q = P(t), l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, cx = (p[0] + q[0]) / 2 - (q[1] - p[1]) / l * bend, cy = (p[1] + q[1]) / 2 + (q[0] - p[0]) / l * bend;
    const S = A[f] && !Array.isArray(f) ? edge(p, cx, cy, 1) : p, E = A[t] && !Array.isArray(t) ? edge(q, cx, cy, 3) : q, an = Math.atan2(E[1] - cy, E[0] - cx), hd = o => `${n(E[0] - 9 * Math.cos(an + o))} ${n(E[1] - 9 * Math.sin(an + o))}`;
    s += `<path d="M${n(S[0])} ${n(S[1])}Q${n(cx)} ${n(cy)} ${n(E[0])} ${n(E[1])}" class="mc"/><path d="M${hd(.45)}L${n(E[0])} ${n(E[1])}L${hd(-.45)}z" style="fill:var(--pen)"/>`; });
  (d.rx || []).forEach(([x1, y, x2, t]) => { s += `<path d="M${x1} ${y}H${x2}M${x2 - 8} ${y - 5}l8 5-8 5" class="ax"/>${t ? `<text x="${(x1 + x2) / 2}" y="${y - 9}" text-anchor="middle" class="ms">${t}</text>` : ""}`; });
  (d.tx || []).forEach(([x, y, t, a]) => { s += `<text x="${x}" y="${y}" text-anchor="${a || "middle"}" class="mt">${t}</text>`; });
  return `<figure class="fig mech"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${d.raw || ""}${s}</svg><figcaption>${cap}</figcaption></figure>`; };
const add = (id, ...a) => { OUT[id] = draw(...a); };
/* tetrahedral carbon drawn flat: centre name c, groups left/up/right/down */
const cen = (p, x, y, g, c = "C", sm, dx, dy) => { const o = { [p]: [x, y, c, sm, dx, dy] }, D = { l: [-46, 0], u: [0, -40], r: [46, 0], d: [0, 40] }; for (const k in g) { const v = [].concat(g[k]), wide = "lr".includes(k) ? Math.max(0, len(v[0]) - 1) * 5 : 0; o[p + k] = [x + D[k][0] + Math.sign(D[k][0]) * wide, y + D[k][1], ...v]; } return o; };
const bs = (p, g) => Object.keys(g).map(k => `${p}-${p}${k}`);
window.DRAW = { add, cen, bs };

/* 1. nucleophilic substitution */
{ const g = { l: "CH₃", u: "H", d: "H", r: ["Br", "δ−", 16, -10] }, q = { l: "CH₃", u: "H", d: "H", r: "OH" };
  add("nsub", 560, 175, "Nucleophilic substitution of bromoethane by hydroxide ions.", "One arrow from the lone pair on OH⁻ to the δ+ carbon. One arrow from the C–Br bond to Br.",
    { at: { ...cen("a", 130, 75, g, "C", "δ+", 14, 20), nu: [40, 145, "HO:⁻"], ...cen("p", 375, 75, q), x: [500, 75, "+  :Br⁻"] }, bo: [...bs("a", g), ...bs("p", q)], ar: [["nu", "a", -14], ["a-ar", "ar", -26]], rx: [[225, 75, 290]] }); }
{ const g = { l: "CH₃", u: "H", d: "H", r: ["Br", "δ−", 16, -10] }, q = { l: "CH₃", u: "H", d: "H" }, r = { l: "CH₃", u: "H", d: "H", r: "NH₂" };
  add("nh3sub", 560, 350, "Nucleophilic substitution of bromoethane by ammonia in two steps.", "The first ammonia is the nucleophile. The second one acts as a base and takes away H⁺.",
    { at: { ...cen("a", 130, 75, g, "C", "δ+", 14, 20), nu: [40, 145, "H₃N:"], ...cen("p", 370, 75, q), N: [420, 75, "N", "+", 13, -9], n1: [420, 35, "H"], n2: [466, 75, "H"], n3: [420, 118, "H"], b: [500, 150, ":NH₃"], y: [530, 40, ":Br⁻"], ...cen("r", 130, 270, r), z: [290, 270, "+  NH₄⁺  +  Br⁻"] },
      bo: [...bs("a", g), ...bs("p", q), "p-N", "N-n1", "N-n2", "N-n3", ...bs("r", r)], ar: [["nu", "a", -14], ["a-ar", "ar", -26], ["b", "n3", 16], ["N-n3", "N", 24]], rx: [[225, 75, 290], [15, 270, 50]] }); }
/* 2. elimination */
{ const g = { l: "CH₃", u: "H", d: "Br" }, h = { u: "H", r: "H", d: "H" };
  add("elim", 560, 200, "Elimination of hydrogen bromide from 2-bromopropane.", "Three arrows: OH⁻ takes H⁺, the C–H electrons make the C=C, and C–Br breaks.",
    { at: { ...cen("a", 95, 75, g), ...cen("b", 150, 75, h), oh: [215, 170, "HO:⁻"], ...cen("p", 385, 75, { l: "CH₃", u: "H" }), ...cen("q", 440, 75, { u: "H", r: "H" }), w: [410, 150, "+  H₂O  +  :Br⁻"] },
      bo: [...bs("a", g), ...bs("b", h), "a-b", "p-pl", "p-pu", "p=q", "q-qu", "q-qr"], ar: [["oh", "bd", -12], ["b-bd", "a-b", -12], ["a-ad", "ad", 26]], rx: [[235, 75, 295]] }); }
/* 3. electrophilic addition: E is the electrophile's first atom, X the rest */
const eadd = (id, L, E, X, Xm, lab, cap) => { const c1 = L ? "CH₃" : "H";
  add(id, 620, 200, lab, cap, { at: { a: [60, 60, "C"], b: [115, 60, "C"], a1: [L ? 24 : 32, 28, c1], a2: [32, 95, "H"], b1: [143, 28, "H"], b2: [143, 95, "H"], e: [88, 120, E, "δ+", 22, -4], x: [88, 168, X, "δ−", X.length > 3 ? 46 : 22, 2],
      ...cen("p", 275, 60, { l: c1, u: "H" }, "C", "+", 12, -8), ...cen("q", 330, 60, { u: "H", r: "H", d: E }), n: [255, 150, Xm], ...cen("r", 495, 60, { l: c1, u: "H", d: X.length > 3 ? X : X }), ...cen("s", 550, 60, { u: "H", r: "H", d: E }) },
    bo: ["a=b", "a-a1", "a-a2", "b-b1", "b-b2", "e-x", "p-pl", "p-pu", "p-q", "q-qu", "q-qr", "q-qd", "r-rl", "r-ru", "r-rd", "r-s", "s-su", "s-sr", "s-sd"], ar: [["a=b", "e", -16], ["e-x", "x", 24], ["n", "p", -14]], rx: [[168, 60, 196], [386, 60, 414]] }); };
eadd("addbr2", 0, "Br", "Br", ":Br⁻", "Electrophilic addition of bromine to ethene.", "The C=C pushes the electrons in Br–Br away, so the nearer Br becomes δ+.");
eadd("addhbr", 1, "H", "Br", ":Br⁻", "Electrophilic addition of hydrogen bromide to propene, giving 2-bromopropane.", "H⁺ adds to the end carbon, so the positive charge is on the middle one. That's the more stable carbocation.");
/* 4. acid catalysed hydration and dehydration */
{ const e = { l: "H", u: "H", d: "H" };
  add("hydrate", 600, 370, "Acid catalysed addition of water to ethene in three steps.", "H⁺ is used in the first step and comes back in the last one, so it's a catalyst.",
    { at: { a: [60, 60, "C"], b: [115, 60, "C"], a1: [32, 28, "H"], a2: [32, 95, "H"], b1: [143, 28, "H"], b2: [143, 95, "H"], h: [88, 130, "H⁺"], ...cen("p", 290, 60, e), ...cen("q", 345, 60, { u: "H", r: "H" }, "C", "+", 12, -8), w: [410, 130, ":OH₂"],
        ...cen("r", 120, 240, e), ...cen("s", 175, 240, { u: "H", r: "H" }), O: [175, 288, "O", "+", 13, -8], o1: [221, 288, "H"], o2: [175, 330, "H"], ...cen("t", 400, 240, e), ...cen("v", 455, 240, { u: "H", r: "H", d: "OH" }), z: [550, 240, "+  H⁺"] },
      bo: ["a=b", "a-a1", "a-a2", "b-b1", "b-b2", ...bs("p", e), "p-q", "q-qu", "q-qr", ...bs("r", e), "r-s", "s-su", "s-sr", "s-O", "O-o1", "O-o2", ...bs("t", e), "t-v", "v-vu", "v-vr", "v-vd"], ar: [["a=b", "h", -16], ["w", "q", 16], ["O-o2", "O", 24]], rx: [[175, 60, 220], [20, 240, 55], [280, 240, 330]] }); }
{ const g = { l: "CH₃", u: "H" }, m = { u: "H", r: "H", d: "H" };
  add("dehydrate", 600, 370, "Acid catalysed elimination of water from propan-2-ol in three steps.", "The –OH picks up H⁺ and leaves as water. Then H⁺ is lost to form the C=C.",
    { at: { ...cen("a", 95, 60, g), ...cen("b", 150, 60, m), o: [95, 108, ":OH"], h: [35, 150, "H⁺"], ...cen("p", 375, 60, g), ...cen("q", 430, 60, m), O: [375, 108, "O", "+", 15, 16], o1: [330, 118, "H"], o2: [375, 150, "H"],
        ...cen("r", 125, 250, g, "C", "+", -12, 20), ...cen("s", 180, 250, m), ...cen("t", 390, 250, g), ...cen("v", 445, 250, { u: "H", r: "H" }), z: [420, 320, "+  H⁺"], y: [180, 340, "(+  H₂O)"] },
      bo: [...bs("a", g), ...bs("b", m), "a-b", "a-o", ...bs("p", g), ...bs("q", m), "p-q", "p-O", "O-o1", "O-o2", ...bs("r", g), ...bs("s", m), "r-s", ...bs("t", g), "t=v", "v-vu", "v-vr"], ar: [["o", "h", 14], ["p-O", "O", -26], ["s-sd", "r-s", -12]], rx: [[235, 60, 285], [15, 250, 45], [262, 250, 305]] }); }
/* 5. nucleophilic addition to C=O */
const nadd = (id, N, gr, lab, cap) => { const g = { l: "CH₃", r: "H" };
  add(id, 600, 190, lab, cap, { at: { c: [85, 85, "C", "δ+", 16, -8], o: [85, 35, "O", "δ−", 18, -2], l: [38, 118, "CH₃"], r: [128, 115, "H"], n: [88, 165, N], ...cen("p", 285, 85, { ...g, d: gr }), po: [285, 40, "O:⁻"], h: [352, 22, "H⁺"], ...cen("q", 500, 85, { ...g, u: "OH", d: gr }) },
    bo: ["c=o", "c-l", "c-r", "p-pl", "p-pr", "p-pd", "p-po", "q-ql", "q-qr", "q-qu", "q-qd"], ar: [["n", "c", 20], ["c=o", "o", 26], ["po", "h", -14]], rx: [[160, 85, 200], [362, 85, 408]] }); };
nadd("addhcn", ":CN⁻", "CN", "Nucleophilic addition of cyanide to ethanal.", "CN⁻ attacks the δ+ carbon and the C=O electrons move to O. Then O⁻ picks up H⁺.");
nadd("addhyd", ":H⁻", "H", "Nucleophilic addition of hydride to ethanal.", "The same shape of mechanism, with H⁻ from NaBH₄ as the nucleophile.");
/* isomers */
add("ez", 520, 150, "Z-but-2-ene has both methyl groups on the same side. E-but-2-ene has them on opposite sides.", "Same side is Z. Opposite sides is E.",
  { at: { a: [95, 65, "C"], b: [150, 65, "C"], a1: [58, 30, "CH₃"], a2: [65, 100, "H"], b1: [187, 30, "CH₃"], b2: [180, 100, "H"], c: [365, 65, "C"], d: [420, 65, "C"], c1: [328, 30, "CH₃"], c2: [335, 100, "H"], d1: [450, 30, "H"], d2: [457, 100, "CH₃"] }, bo: ["a=b", "a-a1", "a-a2", "b-b1", "b-b2", "c=d", "c-c1", "c-c2", "d-d1", "d-d2"], tx: [[122, 138, "Z-but-2-ene"], [392, 138, "E-but-2-ene"]] });
add("optical", 520, 190, "The two optical isomers of lactic acid, drawn as mirror images.", "2-hydroxypropanoic acid. The two are mirror images, and you can't lay one on top of the other.",
  { at: { a: [130, 85, "C"], a1: [130, 30, "COOH"], a2: [70, 115, "CH₃"], a3: [165, 135, "OH"], a4: [195, 100, "H"], b: [390, 85, "C"], b1: [390, 30, "COOH"], b2: [450, 115, "CH₃"], b3: [355, 135, "OH"], b4: [325, 100, "H"] }, bo: ["a-a1", "a-a2", "a>a3", "a:a4", "b-b1", "b-b2", "b>b3", "b:b4"], raw: `<path d="M260 15V165" class="gl"/><text x="260" y="183" text-anchor="middle" class="mt">mirror</text>` });
add("polyprop", 520, 140, "Propene monomers joining to make poly(propene).", "The C=C opens up. Everything else stays where it was.",
  { at: { m: [40, 65, "n"], a: [95, 65, "C"], b: [150, 65, "C"], a1: [68, 32, "H"], a2: [68, 98, "H"], b1: [177, 32, "H"], b2: [184, 98, "CH₃"], c: [370, 65, "C"], d: [420, 65, "C"], c1: [370, 25, "H"], c2: [370, 105, "H"], d1: [420, 25, "H"], d2: [420, 105, "CH₃"], x: [320, 65, ""], y: [470, 65, ""], k: [470, 125, "n"] }, bo: ["a=b", "a-a1", "a-a2", "b-b1", "b-b2", "c-d", "c-c1", "c-c2", "d-d1", "d-d2", "c-x", "d-y"], rx: [[225, 65, 285]], raw: `<path d="M345 12H337V118H345M447 12H455V118H447" class="ax"/>` });
})();

/* second set: acyl chlorides, benzene, polymers, spectra */
(function(){
const { add, cen, bs } = window.DRAW, V = (cx, cy, r, i) => [cx + r * Math.sin(i * Math.PI / 3), cy - r * Math.cos(i * Math.PI / 3)];
const ring = (cx, cy, r = 30, open) => { const p = [0, 1, 2, 3, 4, 5].map(i => V(cx, cy, r, i).map(v => v.toFixed(1)).join(" ")).join("L"), q = r * .58, a = 50 * Math.PI / 180;
  return `<path d="M${p}z" class="ax"/>` + (open ? `<path d="M${cx + q * Math.sin(a)} ${cy - q * Math.cos(a)}A${q} ${q} 0 1 1 ${cx - q * Math.sin(a)} ${cy - q * Math.cos(a)}" class="ax"/><text x="${cx}" y="${cy + 6}" text-anchor="middle" class="ma">+</text>` : `<circle cx="${cx}" cy="${cy}" r="${q}" class="ax"/>`); };
{ const q = { l: "CH₃", u: "O", r: "NH₂" };
  add("acyl", 640, 200, "Nucleophilic addition–elimination between ethanoyl chloride and ammonia.", "Addition first, making O⁻. Then the C=O reforms, Cl⁻ is pushed out and N loses H⁺.",
    { at: { c: [85, 85, "C", "δ+", -16, -8], o: [85, 35, "O", "δ−", 18, -2], l: [36, 112, "CH₃"], x: [135, 112, "Cl"], n: [78, 172, ":NH₃"], ...cen("p", 300, 85, { l: "CH₃", d: "Cl" }), O: [300, 38, "O", "", 0, 0], m: [284, 32, ":"], mm: [316, 28, "⁻"], N: [358, 85, "N", "+", 13, -8], h1: [358, 45, "H"], h2: [358, 128, "H"], h3: [400, 85, "H"], ...cen("q", 535, 85, q), z: [540, 160, "+  HCl"] },
      bo: ["c=o", "c-l", "c-x", "p-pl", "p-pd", "p-O", "p-N", "N-h1", "N-h2", "N-h3", "q-ql", "q=qu", "q-qr"], ar: [["n", "c", -18], ["c=o", "o", 26], ["O", "p-O", -26], ["p-pd", "pd", 26], ["N-h2", "N", 24]], rx: [[180, 85, 222], [418, 85, 446]] }); }
const esub = (id, E, Ep, lab, cap, w = 0) => { const a = V(270, 100, 32, 0);
  add(id, 620, 175, lab, cap, { raw: ring(70, 100, 32) + ring(270, 100, 32, 1) + ring(490, 100, 32), at: { e: [150, 38, Ep], k: [270, a[1], ""], h: [240, 32, "H"], g: [310 + w, 32, E], s: [490, 68, ""], t: [490, 26, E], z: [570, 100, "+  H⁺"] }, bo: ["k-h", "k-g", "s-t"], ar: [[[84, 90], "e", 18], ["k-h", [262, 84], 16]], rx: [[165, 100, 215], [355, 100, 420]] }); };
esub("nitration", "NO₂", "⁺NO₂", "Electrophilic substitution of benzene by the nitronium ion.", "The horseshoe is open at the carbon where NO₂ joined, and the + goes inside it.");
esub("acylation", "COCH₃", "CH₃C⁺=O", "Electrophilic substitution of benzene by an acylium ion.", "The same mechanism with a different electrophile.", 14);
add("benzene", 560, 250, "Enthalpies of hydrogenation. The theoretical structure with three double bonds would release 360 kilojoules per mole. Benzene releases only 208.", "Benzene is 152 kJ mol⁻¹ more stable than a ring with three double bonds would be.",
  { raw: `<path d="M50 40H240M300 112H500M50 215H500" class="ax"/><path d="M145 40V209M140 200l5 9 5-9M400 112V209M395 200l5 9 5-9" class="gc" style="stroke-width:2.2"/><path d="M270 40V112M265 49l5-9 5 9M265 103l5 9 5-9M240 40H300" class="gl2" style="stroke-width:1.6"/>`, tx: [[50, 30, "Three separate C=C bonds + 3H₂", "start"], [310, 103, "Actual benzene + 3H₂", "start"], [275, 236, "Cyclohexane"], [155, 130, "−360", "start"], [410, 168, "−208", "start"], [280, 82, "152", "start"]] });
const chain = (id, parts, lab, cap) => { let x = 50; const at = { s: [22, 70, ""] }, bo = []; let prev = "s"; parts.forEach((p, i) => { const [t, up, dn] = [].concat(p), w = Math.max(26, t.length * 8.5); x += w / 2; at["a" + i] = [x, 70, t]; bo.push(prev + "-a" + i); prev = "a" + i; if (up) { at["u" + i] = [x, 28, up]; bo.push(`a${i}=u${i}`); } if (dn) { at["d" + i] = [x, 112, dn]; bo.push(`a${i}-d${i}`); } x += w / 2 + 20; }); at.e = [x + 14, 70, ""]; bo.push(prev + "-e");
  add(id, x + 40, 130, lab, cap, { at, bo, raw: `<path d="M42 12H34V122H42M${x - 8} 12H${x}V122H${x - 8}" class="ax"/>`, tx: [[x + 8, 126, "n"]] }); };
chain("terylene", [["C", "O"], ["C₆H₄"], ["C", "O"], ["O"], ["CH₂CH₂"], ["O"]], "The repeating unit of Terylene.", "Terylene, a polyester, from benzene-1,4-dicarboxylic acid and ethane-1,2-diol.");
chain("nylon", [["C", "O"], ["(CH₂)₄"], ["C", "O"], ["N", 0, "H"], ["(CH₂)₆"], ["N", 0, "H"]], "The repeating unit of nylon 6,6.", "Nylon 6,6, a polyamide, from hexanedioic acid and hexane-1,6-diamine.");
{ const pk = (ppm, hs, tot) => hs.map((h, i) => { const x = 520 - ppm * 95 + (i - (hs.length - 1) / 2) * 6; return `<path d="M${x} 170V${170 - h * tot}" class="gc" style="stroke-width:2.2"/>`; }).join("");
  add("nmr", 560, 230, "Proton NMR spectrum of ethyl ethanoate: a quartet at 4.1, a singlet at 2.0 and a triplet at 1.2 parts per million.", "Ethyl ethanoate, CH₃COOCH₂CH₃. The numbers are the relative areas.",
    { raw: `<path d="M30 170H535" class="ax"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${520 - i * 95} 170v6" class="ax"/><text x="${520 - i * 95}" y="192" text-anchor="middle" class="mt">${i}</text>`).join("")}${pk(4.1, [.33, 1, 1, .33], 60)}${pk(2.0, [1], 130)}${pk(1.2, [.5, 1, .5], 95)}`, tx: [[130, 95, "2 (quartet)"], [130, 77, "OCH₂"], [330, 30, "3 (singlet)"], [280, 48, "CH₃CO"], [420, 62, "3 (triplet)"], [445, 80, "CH₃"], [280, 218, "Chemical shift, δ (ppm)"]] }); }
{ const X = w => 540 - (w - 500) / 3500 * 490, tr = (y, bands) => { let d = ""; for (let w = 4000; w >= 500; w -= 10) { let t = .93; for (const [c, s, a] of bands) t -= a * Math.exp(-(((w - c) / s) ** 2)); if (w < 1480) t -= .16 * (1 + Math.sin(w / 21) * Math.cos(w / 47)); d += (d ? "L" : "M") + X(w).toFixed(1) + " " + (y + 100 - Math.max(.06, t) * 100).toFixed(1); } return d; };
  add("ir", 570, 290, "Infrared spectra of ethanol and ethanoic acid. Ethanol has a broad O–H absorption at about 3350. Ethanoic acid has a very broad O–H at about 3000 and a strong C=O at about 1715.", "Top: ethanol. Bottom: ethanoic acid, with a wider O–H that runs into the C–H region, and a sharp C=O.",
    { raw: `<path d="M50 15V120H545M50 135V240H545" class="ax"/><path d="${tr(17, [[3350, 170, .72], [2950, 60, .45], [1050, 40, .5]])}" class="gc" style="stroke-width:2"/><path d="${tr(137, [[2980, 330, .68], [1715, 34, .82], [1290, 40, .45]])}" class="gc" style="stroke-width:2"/>${[4000, 3000, 2000, 1500, 1000].map(w => `<text x="${X(w)}" y="257" text-anchor="middle" class="mt">${w}</text>`).join("")}`, tx: [[150, 112, "O–H (alcohol)"], [192, 233, "O–H (acid)"], [340, 215, "C=O"], [295, 280, "Wavenumber (cm⁻¹)"]] }); }
add("tlc", 420, 240, "A thin-layer chromatography plate. The solvent front moved 8.0 centimetres and the spot moved 4.8 centimetres.", "Rf = 4.8 ÷ 8.0 = 0.60. Measure to the middle of the spot, from the pencil line.",
  { raw: `<rect x="130" y="12" width="110" height="215" class="ax"/><path d="M130 200H240" class="ax"/><path d="M130 30H240" class="gl"/><circle cx="185" cy="200" r="4" class="gq"/><ellipse cx="185" cy="98" rx="9" ry="7" class="gq"/><path d="M110 200V30M105 39l5-9 5 9M105 191l5 9 5-9M260 200V98M255 107l5-9 5 9M255 191l5 9 5-9" class="ax"/>`, tx: [[100, 118, "8.0 cm", "end"], [270, 152, "4.8 cm", "start"], [250, 34, "solvent front", "start"], [250, 218, "pencil line", "start"]] });
})();
