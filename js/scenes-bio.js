/* Biology scenes. */
(function(){
const { S, P, I, G, BG, Y, N, DK, wash, lines, ion, bx, raw, dot, sq, ball, drw, dra, T, R, O, L, F, Ar, AX, many, go, all, say, mem } = SCN;
const cell = (w, h, c = G, k = 45) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${Math.min(w, h) * .38}" stroke-width="3" style="fill:${wash(c, k)};stroke:${I}"/>`;
const chr = c => L("M-7 -14L7 14M7 -14L-7 14", c, 6.5), half = c => L("M-4 -14L4 0L-4 14", c, 6.5);

SCENE("diffusion", "Diffusion and osmosis", { bg: L("M200 14V60M200 78V112M200 130V164M200 182V226", I, 6),
 it: { hi: say("High", 100, 24, 1, 14), lo: say("Low", 300, 24, 1, 14), ...many("a", 12, i => dot(S, 40 + i % 4 * 38, 62 + Math.floor(i / 4) * 52, 1, 9)), ar: raw(Ar(170, 212, 236, 212, I, 5), 0, 0, 0), eq: bx("same on both sides", G, 200, 212, 150, 28, 0), ...many("w", 6, i => ion("H₂O", P, 300 + i % 2 * 48, 74 + Math.floor(i / 2) * 44, 0)), n: say("higher water potential →|→ lower water potential", 200, 214, 0, 12) },
 st: [["<b>Lots of particles on the left,</b> none on the right. That's a concentration gradient.", {}],
 ["<b>They move at random.</b> More happen to cross from the crowded side, so there's a net movement to the right.", { ar: [, , 1], a3: [240, 70], a7: [262, 120], a11: [236, 168] }],
 ["<b>It carries on until they're even.</b> Particles still cross, but equally in both directions.", { ar: [, , 0], eq: [, , 1], a2: [330, 60], a6: [350, 110], a10: [300, 160] }],
 ["<b>Now take a membrane that only lets water through.</b> The red solute is stuck on the left.", { eq: [, , 0], ...go("a", [[40, 62], [78, 62], [116, 62], [154, 62], [40, 114], [78, 114], [116, 114], [154, 114], [40, 166], [78, 166], [116, 166], [154, 166]]), ...all("w", 6, 1), hi: [, , 0], lo: [, , 0] }],
 ["<b>Water moves to the side with more solute.</b> That side has the lower water potential. This is osmosis.", { w0: [60, 88], w2: [136, 90], w4: [98, 140], w1: [60, 192], n: [, , 0] }]] });

SCENE("enzyme", "Enzymes: fit, heat and pH", { bg: "",
 it: { e: raw(F("M-90 -24Q-90 -52 -60 -52H-34V-16H34V-52H60Q90 -52 90 -24V24Q90 56 56 56H-56Q-90 56 -90 24z", P) + lines("enzyme", 15, BG), 200, 160), d: raw(F("M-96 10Q-110 -30 -66 -26Q-40 -4 -10 -14Q30 -40 60 -22Q108 -40 98 8Q100 60 40 50Q0 62 -40 50Q-92 62 -96 10z", wash(P, 60)) + lines("denatured", 15, I), 200, 160, 0), a: raw(R(-33, -18, 32, 36, S, 5), 200, 44), b: raw(R(1, -18, 32, 36, S, 5), 200, 44), s: say("substrate", 290, 44, 1), c: say("enzyme–substrate|complex", 330, 90), p: say("products", 200, 30), h: ion("60 °C", Y, 50, 40, 0), x: say("It no longer fits", 200, 92, 0, 14, S) },
 st: [["<b>The substrate has a shape</b> that matches the gap in the enzyme. The gap is the active site.", {}],
 ["<b>It fits in.</b> Now they're an enzyme–substrate complex.", { a: [, 126], b: [, 126], s: [, , 0], c: [, , 1] }],
 ["<b>The bond breaks.</b> The enzyme makes this easier by lowering the activation energy.", { a: [184, 126], b: [216, 126], c: [, , 0] }],
 ["<b>The products leave.</b> The enzyme hasn't changed, so it can do it again.", { a: [110, 52], b: [290, 52], p: [, , 1] }],
 ["<b>Too hot, or the wrong pH.</b> Bonds holding the enzyme in shape break, and the active site changes shape.", { p: [, , 0], h: [, , 1], e: [, , 0], d: [, , 1], a: [200, 44], b: [200, 44] }],
 ["<b>The substrate can't fit any more.</b> The enzyme is denatured, and cooling it down won't fix it.", { a: [, 70], b: [, 70], x: [, 24, 1] }]] });

SCENE("inhibition", "Two kinds of inhibitor", { bg: L("M200 14V226", I, 2, 'stroke-dasharray="5 7"') + T(100, 26, "Competitive", "middle", 14) + T(300, 26, "Non-competitive", "middle", 14),
 it: { e: raw(F("M-62 -16V30Q-62 46 -46 46H46Q62 46 62 30V-16Q62 -34 46 -34H20V-8H-20V-34H-46Q-62 -34 -62 -16z", P) + `<g transform="translate(0 20)">${lines("enzyme", 13, BG)}</g>`, 100, 170), f: raw(F("M-62 -16V30Q-62 46 -46 46H-14V28H14V46H46Q62 46 62 30V-16Q62 -34 46 -34H20V-8H-20V-34H-46Q-62 -34 -62 -16z", P), 300, 170), f2: raw(F("M-62 -16V30Q-62 46 -46 46H-14V28H14V46H46Q62 46 62 30V-16Q62 -34 40 -34L10 -12H-10L-40 -34Q-62 -34 -62 -16z", wash(P, 70)), 300, 170, 0), s: raw(R(-18, -13, 36, 26, S, 4), 60, 66), s2: raw(R(-18, -13, 36, 26, S, 4), 260, 66), i: raw(R(-18, -13, 36, 26, Y, 4), 145, 66), j: raw(R(-12, -12, 24, 24, Y, 4), 350, 92), ...many("x", 4, i => raw(R(-18, -13, 36, 26, S, 4), 30 + i * 44, 66, 0)), k: say("blocked", 100, 118, 0, 13), k2: say("wrong shape now", 300, 118, 0, 13), w: say("Add more substrate:|the enzyme works again", 100, 222, 0, 11.5), w2: say("Add more substrate:|no difference", 300, 222, 0, 11.5) },
 st: [["<b>Red is the substrate.</b> Yellow is the inhibitor. Each half has the same enzyme.", {}],
 ["<b>Competitive:</b> it's a similar shape to the substrate, so it sits in the active site.", { i: [100, 148], k: [, , 1] }],
 ["<b>Non-competitive:</b> it joins somewhere else and bends the active site out of shape.", { j: [300, 208], f: [, , 0], f2: [, , 1], k2: [, , 1] }],
 ["<b>Now add lots of substrate.</b> On the left it outnumbers the inhibitor and gets in first.", { s: [100, 148], i: [180, 100], k: [, , 0], x0: [, , 1], x1: [, , 1], x2: [, , 1], e: [100, 160], w: [, , 1] }],
 ["<b>On the right it doesn't help.</b> The active site is still the wrong shape, however much substrate there is.", { w2: [, , 0], k2: [300, 112] }]] });

SCENE("polymers", "Condensation and hydrolysis", { bg: "",
 it: { ...many("m", 4, i => bx("glucose", P, 60 + i * 93, 84, 66, 44)), ...many("o", 3, i => ion("OH", S, 104 + i * 93, 84, 1, 26)), ...many("h", 3, i => ion("H", S, 0, 0, 0, 20)), ...many("w", 3, i => ion("H₂O", S, 106 + i * 93, 84, 0)), ...many("b", 3, i => raw(R(-14, -5, 28, 10, I, 3), 106 + i * 93, 84, 0)), t: say("4 monomers", 200, 30, 1, 15), t2: say("1 polymer, 3 bonds, 3 waters", 200, 30, 0, 15), t3: say("Hydrolysis", 200, 30, 0, 15) },
 st: [["<b>Four separate monomers.</b> These are glucose. Each has an OH group.", {}],
 ["<b>An OH comes off one and an H comes off the next.</b> Together they make water.", { ...all("o", 3, 0), ...all("w", 3, 1) }],
 ["<b>Water leaves and a bond forms.</b> This is a condensation reaction.", { ...go("w", [[106, 170], [199, 170], [292, 170]]), ...all("b", 3, 1) }],
 ["<b>Now it's a polymer.</b> Four monomers have three bonds, so three waters came out.", { t: [, , 0], t2: [, , 1], ...go("m", [[74, 84], [158, 84], [242, 84], [326, 84]]), ...go("b", [[116, 84], [200, 84], [284, 84]]) }],
 ["<b>Hydrolysis is the reverse.</b> Water goes back in and splits each bond.", { t2: [, , 0], t3: [, , 1], ...go("w", [[116, 128], [200, 128], [284, 128]]) }],
 ["<b>You're back to separate monomers,</b> and the water has been used up.", { ...go("m", [[60, 84], [153, 84], [246, 84], [339, 84]]), ...all("b", 3, 0), ...all("w", 3, 0), ...all("o", 3, 1) }]] });

SCENE("dnarep", "Copying DNA", { bg: "",
 it: { ...Object.fromEntries("ATGCGT".split("").flatMap((q, i) => { const p = { A: "T", T: "A", G: "C", C: "G" }[q], c = { A: S, T: P, G: I, C: Y }, X = 75 + i * 50; return [["a" + i, raw(R(-25, -20, 50, 9, G) + R(-14, -12, 28, 26, c[q], 5) + lines(q, 14, on2(c[q])), X, 96)], ["b" + i, raw(R(-25, 11, 50, 9, G) + R(-14, -14, 28, 26, c[p], 5) + lines(p, 14, on2(c[p])), X, 128)], ["c" + i, raw(R(-25, 11, 50, 9, P) + R(-14, -14, 28, 26, c[p], 5) + lines(p, 14, on2(c[p])), X + (i % 2 ? 14 : -10), 122, 0)], ["d" + i, raw(R(-25, -20, 50, 9, P) + R(-14, -12, 28, 26, c[q], 5) + lines(q, 14, on2(c[q])), X + (i % 2 ? -12 : 12), 118, 0)]]; })), h: bx("helicase", Y, 24, 112, 74, 34, 0), p: bx("DNA polymerase", S, 60, 20, 112, 26, 0), q: bx("DNA polymerase", S, 340, 220, 112, 26, 0) },
 st: [["<b>Two strands,</b> held together by hydrogen bonds between the bases. A goes with T, and C goes with G.", {}],
 ["<b>DNA helicase arrives</b> and breaks the hydrogen bonds.", { h: [46, 112, 1] }],
 ["<b>The strands come apart.</b> Each one will be a template.", { h: [360, 112], ...go("a", [0, 1, 2, 3, 4, 5].map(i => [75 + i * 50, 58])), ...go("b", [0, 1, 2, 3, 4, 5].map(i => [75 + i * 50, 182])) }],
 ["<b>Free nucleotides arrive.</b> Each one pairs with its partner: A with T, C with G.", { h: [430, 112, 0], ...go("c", [0, 1, 2, 3, 4, 5].map(i => [75 + i * 50, 90])), ...go("d", [0, 1, 2, 3, 4, 5].map(i => [75 + i * 50, 150])) }],
 ["<b>DNA polymerase joins the new nucleotides</b> to each other, making the backbone.", { p: [330, 24, 1], q: [70, 220, 1] }],
 ["<b>Two identical molecules.</b> Each has one old strand (pink) and one new strand (teal). That's semi-conservative.", { p: [, , 0], q: [, , 0] }]] });
function on2(c){ return c === Y ? DK : BG; }

SCENE("proteinsynth", "Making a protein", { bg: `<rect x="10" y="12" width="190" height="104" rx="30" stroke-width="3" style="fill:${wash(G, 60)};stroke:${I}"/>` + T(24, 34, "Nucleus") + T(388, 34, "Cytoplasm", "end"),
 it: { d: raw(R(-76, -5, 152, 10, I, 5) + lines("", 1), 105, 60), d2: raw(R(-76, -5, 152, 10, I, 5), 105, 78), dl: say("DNA", 105, 47, 1, 12), m: raw(R(-60, -5, 120, 10, S, 5), 105, 98, 0), ml: say("mRNA", 105, 104, 0, 12, S), r: raw(`<ellipse rx="66" ry="30" style="fill:${wash(P, 30)};stroke:${P}" stroke-width="2.4"/>` + `<g transform="translate(0 12)">${lines("ribosome", 12)}</g>`, 250, 206, 0), ...Object.fromEntries([0, 1, 2, 3].flatMap(i => [["t" + i, raw(F("M-13 14V-6Q-13 -16 0 -16Q13 -16 13 -6V14z", Y) + lines("tRNA", 9, DK), 60 + i * 95, -30)], ["a" + i, ball("", [S, P, I, Y][i], 60 + i * 95, -54, 11)]])), ...many("b", 3, i => raw(R(-8, -3, 16, 6, I), 0, 0, 0)) },
 st: [["<b>The instructions are in DNA,</b> in the nucleus. DNA can't leave.", {}],
 ["<b>Transcription.</b> The strands separate, and RNA polymerase makes a copy of one gene: mRNA.", { d: [, 54], d2: [, 100], m: [, 77, 1], dl: [, 42] }],
 ["<b>mRNA leaves the nucleus</b> and joins a ribosome.", { d: [, 60], d2: [, 78], m: [250, 184], ml: [166, 188, 1], r: [, , 1], dl: [, 47] }],
 ["<b>Translation.</b> A tRNA brings an amino acid. Its three bases fit three on the mRNA.", { t0: [214, 170], a0: [214, 142] }],
 ["<b>The next tRNA brings the next amino acid,</b> and a peptide bond joins them.", { t1: [246, 170], a1: [246, 142], b0: [230, 142, 1] }],
 ["<b>The ribosome moves along</b> and it happens again. The first tRNA leaves to fetch another.", { r: [276, 206], t0: [120, 170, .4], t2: [278, 170], a2: [278, 142], b1: [262, 142, 1] }],
 ["<b>The chain grows until a stop codon.</b> Then it folds up into a protein.", { t1: [80, 200, .3], t2: [360, 190, .3], a3: [262, 86], a2: [290, 100], a1: [300, 70], a0: [268, 56], b0: [284, 62], b1: [296, 85], t3: [390, 150, .3], b2: [276, 92, 1] }]] });

SCENE("actionpotential", "An action potential", { bg: T(394, 22, "Outside", "end") + T(8, 122, "Inside") + mem(44, [[88, 172], [228, 312]]) + L("M30 138V232H384", I, 3) + L("M34 206H384", S, 2, 'stroke-dasharray="5 6"') + T(384, 201, "threshold −55 mV", "end", 11) + T(36, 146, "mV", "start", 11),
 it: { na: raw(R(-22, -32, 44, 64, P, 9), 108, 67), nb: raw(R(-22, -32, 44, 64, P, 9), 152, 67), ka: raw(R(-22, -32, 44, 64, S, 9), 248, 67), kb: raw(R(-22, -32, 44, 64, S, 9), 292, 67), nl: say("Na⁺ channel", 130, 28, 1, 11.5), kl: say("K⁺ channel", 270, 28, 1, 11.5), ...many("n", 3, i => ion("Na⁺", P, [60, 190, 214][i], [22, 22, 48][i] - (i === 2 ? 26 : 0), i < 2 ? 1 : 0)), ...many("k", 3, i => ion("K⁺", S, 230 + i * 36, 118, 1)), g0: drw("M34 218H110L132 206", I, 5, 0), g1: drw("M132 206C146 200 150 150 160 150", P, 5, 0), g2: drw("M160 150C172 150 178 226 196 226", S, 5, 0), g3: drw("M196 226C220 226 226 218 384 218", I, 5, 0), v: say("−70 mV", 356, 158, 1, 15) },
 st: [["<b>At rest:</b> both channels are shut. The inside is negative, at −70 mV. There's more Na⁺ outside and more K⁺ inside.", {}],
 ["<b>A stimulus</b> lets a little Na⁺ in. If it reaches the threshold, an action potential must happen.", { g0: [, , 1], v: [, , 0] }],
 ["<b>Depolarisation.</b> Na⁺ channels open and Na⁺ rushes in. The inside becomes positive, up to +40 mV.", { na: [94], nb: [166], n0: [130, 60], n1: [130, 100], g1: [, , 1] }],
 ["<b>Repolarisation.</b> Na⁺ channels shut and K⁺ channels open. K⁺ rushes out, so the inside goes negative again.", { na: [108], nb: [152], ka: [234], kb: [306], k0: [270, 80], k1: [270, 48], n0: [104, 118], n1: [150, 118], g2: [, , 1] }],
 ["<b>It overshoots a little,</b> because K⁺ channels are slow to shut. That's hyperpolarisation.", { ka: [248], kb: [292], k0: [250, 14], k1: [290, 14], kl: [, , 0] }],
 ["<b>Back to rest.</b> The sodium–potassium pump puts the ions back. For a moment the axon can't fire again.", { g3: [, , 1], k0: [230, 118], k1: [266, 118], n0: [60, 22], n1: [190, 22], kl: [, , 1] }]] });

SCENE("sarcomere", "How muscle contracts", { bg: "",
 it: { z1: raw(R(-6, -66, 12, 132, I, 4), 40, 92), z2: raw(R(-6, -66, 12, 132, I, 4), 360, 92), ...many("l", 3, i => raw(R(0, -4, 120, 8, P, 4), 42, 42 + i * 50)), ...many("r", 3, i => raw(R(-120, -4, 120, 8, P, 4), 358, 42 + i * 50)), ...many("m", 2, i => raw(R(-85, -7, 170, 14, S, 5) + [-72, -56, -40, 40, 56, 72].map(x => L(`M${x} -6L${x + (x < 0 ? -8 : 8)} -15M${x} 6L${x + (x < 0 ? -8 : 8)} 15`, S, 5)).join(""), 200, 67 + i * 50)), a: say("actin (thin)", 94, 24, 1, 12.5, P), my: say("myosin (thick)", 200, 24, 1, 12.5, S), z: say("Z line", 40, 176, 1, 12), h: raw(L("M-36 -6V6M-36 0H36M36 -6V6", I, 3) + `<g transform="translate(0 20)">${lines("H zone", 12)}</g>`, 200, 182), h2: raw(L("M-8 -6V6M-8 0H8M8 -6V6", I, 3) + `<g transform="translate(0 20)">${lines("H zone", 12)}</g>`, 200, 182, 0), ab: raw(L("M-85 -6V6M-85 0H85M85 -6V6", S, 3) + `<g transform="translate(0 16)">${lines("A band: same length", 12)}</g>`, 200, 214, 0), c: ion("Ca²⁺", Y, 200, -20) },
 st: [["<b>One sarcomere,</b> from Z line to Z line. Thin actin is teal and thick myosin is red. They overlap a bit.", {}],
 ["<b>Calcium ions arrive.</b> They make tropomyosin move, which uncovers the binding sites on actin.", { c: [200, 92] }],
 ["<b>Myosin heads grab the actin and pull.</b> The two sides slide towards the middle.", { c: [, , 0], z1: [68], z2: [332], ...go("l", [[70, 42], [70, 92], [70, 142]]), ...go("r", [[330, 42], [330, 92], [330, 142]]), a: [110], z: [68], h: [, , 0], h2: [, , 1] }],
 ["<b>Nothing got shorter except the gaps.</b> The A band is the length of the myosin, so it hasn't changed.", { ab: [, , 1] }],
 ["<b>To let go, each head needs a new ATP.</b> Then calcium is pumped away and the muscle relaxes.", { z1: [40], z2: [360], ...go("l", [[42, 42], [42, 92], [42, 142]]), ...go("r", [[358, 42], [358, 92], [358, 142]]), a: [94], z: [40], h: [, , 1], h2: [, , 0], ab: [, , 0] }]] });

SCENE("synapsescene", "Crossing a synapse", { bg: F("M150 0H250V46Q330 50 330 88Q330 104 310 104H90Q70 104 70 88Q70 50 150 46z", wash(P, 30), P) + F("M60 160H340Q352 160 352 172V240H48V172Q48 160 60 160z", wash(G, 60), S) + T(200, 20, "Neurone 1", "middle") + T(200, 226, "Neurone 2", "middle") + T(8, 136, "Gap"),
 it: { ...many("v", 3, i => raw(`<circle r="16" stroke-width="3" style="fill:${BG};stroke:${I}"/>`, 130 + i * 70, 62)), ...many("d", 9, i => dot(S, 125 + Math.floor(i / 3) * 70 + [0, 10, 5][i % 3], 58 + [0, 0, 9][i % 3], 1, 4.5)), ...many("r", 4, i => raw(F("M-12 -9V9H12V-9L5 -2H-5z", I), 110 + i * 60, 158)), c: ion("Ca²⁺", Y, 30, 40), c2: ion("Ca²⁺", Y, 372, 40), n: ion("Na⁺", P, 140, 136, 0), n2: ion("Na⁺", P, 260, 136, 0), e: bx("acetylcholinesterase", Y, 200, 134, 150, 24, 0, 11.5), go: say("New action potential", 200, 200, 0, 14, S) },
 st: [["<b>Two neurones with a gap between them.</b> The first has vesicles full of acetylcholine (red). The second has receptors.", {}],
 ["<b>An action potential arrives.</b> Calcium channels open and Ca²⁺ goes in.", { c: [100, 78], c2: [300, 78] }],
 ["<b>The vesicles move to the edge and join the membrane.</b> They open and let the acetylcholine out.", { ...go("v", [[130, 92, .5], [200, 92, .5], [270, 92, .5]]), ...go("d", [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => [122 + Math.floor(i / 3) * 70 + i % 3 * 8, 116])) }],
 ["<b>It diffuses across</b> and fits into the receptors.", go("d", [[110, 152], [170, 152], [170, 134], [230, 152], [200, 130], [230, 132], [290, 152], [290, 134], [110, 134]])],
 ["<b>Sodium channels open.</b> Na⁺ goes into the second neurone. If enough gets in, it fires.", { n: [140, 186, 1], n2: [260, 186, 1], go: [, 204, 1] }],
 ["<b>An enzyme breaks the acetylcholine down,</b> so it doesn't keep firing. The pieces are recycled.", { ...all("d", 9, 0), e: [, , 1], go: [, , 0], ...go("v", [[130, 62], [200, 62], [270, 62]]), c: [30, 40], c2: [372, 40] }]] });

SCENE("reflex", "The reflex arc", { bg: F("M10 176H120Q136 176 136 192V206Q136 218 122 218H10z", wash(G, 70), I) + R(6, 220, 140, 16, S, 5) + T(64, 204, "hand", "middle") + `<rect x="282" y="30" width="92" height="140" rx="40" stroke-width="3" style="fill:${wash(Y, 35)};stroke:${I}"/>` + T(328, 22, "spinal cord", "middle") + L("M60 176C60 90 180 60 312 66", P, 6) + L("M312 66C340 80 340 108 312 126", Y, 6) + L("M312 126C220 126 130 130 110 176", S, 6),
 it: { a: say("sensory neurone", 150, 60, .35, 12.5), b: say("relay|neurone", 304, 96, .35, 11), c: say("motor neurone", 200, 150, .35, 12.5), r: say("receptor", 28, 164, .35, 11.5), e: say("effector (muscle)", 200, 192, .35, 12), i: raw(`<circle r="11" stroke-width="3" style="fill:${BG};stroke:${I}"/>` + `<circle r="5" style="fill:${S}"/>`, 60, 176, 0), h: say("hot", 76, 228, 1, 11.5, BG), up: raw(Ar(20, 150, 20, 100, I, 6), 0, 0, 0) },
 st: [["<b>You touch something hot.</b> That's the stimulus.", {}],
 ["<b>A receptor in the skin detects it</b> and starts an impulse.", { i: [, , 1], r: [, , 1] }],
 ["<b>The impulse goes along a sensory neurone</b> to the spinal cord.", { i: [312, 66], a: [, , 1] }],
 ["<b>It crosses a synapse to a relay neurone.</b> It doesn't have to go to your brain first, which saves time.", { i: [332, 96], b: [, , 1] }],
 ["<b>Then along a motor neurone</b> to a muscle.", { i: [200, 130], c: [, , 1] }],
 ["<b>The muscle contracts and pulls your hand away.</b> The muscle is the effector.", { i: [110, 176], e: [, , 1], up: [, , 1] }]] });

const loopBg = (a, b) => R(152, 98, 96, 44, wash(P, 22), 12) + T(200, 125, a, "middle", 13.5) + (b || "");
SCENE("glucosescene", "Controlling blood glucose", { bg: loopBg("Normal"),
 it: { u: ion("Too high", S, 200, 40, 0), i: bx("pancreas releases|insulin", G, 316, 64, 130, 40, 0), l: bx("cells take glucose in,|liver stores glycogen", P, 326, 122, 144, 42, 0, 11.5), d: ion("Too low", S, 200, 200, 0), g: bx("pancreas releases|glucagon", G, 84, 176, 130, 40, 0), m: bx("liver turns glycogen|back into glucose", P, 74, 120, 136, 42, 0, 11.5), p: raw(`<circle r="11" stroke-width="3" style="fill:${Y};stroke:${I}"/>`, 200, 98) },
 st: [["<b>Your blood glucose should stay about the same.</b> The yellow ball shows the level.", { p: [200, 98] }],
 ["<b>You eat.</b> The level goes up.", { p: [200, 66], u: [, 36, 1] }],
 ["<b>The pancreas notices and releases insulin.</b>", { i: [, , 1] }],
 ["<b>Insulin makes cells take in glucose.</b> The liver stores some as glycogen. The level comes back down.", { l: [, , 1], p: [200, 98], u: [, , .3] }],
 ["<b>You exercise, or skip a meal.</b> The level goes down.", { i: [, , .3], l: [, , .3], u: [, , 0], p: [200, 170], d: [, 208, 1] }],
 ["<b>The pancreas releases glucagon.</b> The liver turns glycogen back into glucose, and the level goes back up.", { g: [, , 1], m: [, , 1], p: [200, 142], d: [, , .3] }],
 ["<b>This is negative feedback.</b> Any change sets off something that reverses it.", { p: [200, 98], i: [, , 1], l: [, , 1] }]] });

SCENE("tempscene", "Keeping your temperature steady", { bg: R(0, 70, 400, 26, wash(G, 80)) + R(0, 96, 400, 144, wash(G, 35)) + T(8, 88, "Skin surface") ,
 it: { hot: ion("Too hot", S, 60, 30, 0), cold: ion("Too cold", P, 60, 30, 0), ok: say("37 °C", 60, 32, 1, 18), v1: raw(L("M-120 40Q-60 -20 0 -20Q60 -20 120 40", S, 10), 240, 150), v2: raw(L("M-120 40Q-60 -42 0 -42Q60 -42 120 40", S, 22), 240, 160, 0), v3: raw(L("M-120 40Q-60 0 0 0Q60 0 120 40", S, 5), 240, 160, 0), vl: say("blood vessel", 240, 196, 1, 12.5), h1: raw(L("M0 0L26 -36", I, 5), 150, 72), h2: raw(L("M0 0L4 -46", I, 5), 150, 72, 0), h3: raw(L("M0 0L42 -10", I, 5), 150, 72, 0), hl: say("hair", 124, 58, 1, 12), ...many("s", 4, i => raw(F("M0 -9Q8 2 0 7Q-8 2 0 -9z", P), 230 + i * 30, 66, 0)), ...many("e", 3, i => raw(Ar(0, 0, 0, -30, Y, 5), 250 + i * 34, 60, 0)), sl: say("sweat takes heat away", 300, 18, 0, 12), hh: say("muscles shiver: respiration releases heat", 200, 224, 0, 12) },
 st: [["<b>37 °C is best</b> for your enzymes. The brain checks the temperature of your blood.", {}],
 ["<b>Too hot.</b> Sweat comes out. As it evaporates, it takes heat from your skin.", { ok: [, , 0], hot: [, , 1], ...all("s", 4, 1), ...go("e", [[250, 58], [284, 58], [318, 58]]), sl: [, , 1] }],
 ["<b>Blood vessels near the skin get wider.</b> More warm blood comes close to the surface and loses heat. That's vasodilation.", { v1: [, , 0], v2: [, , 1], h1: [, , 0], h3: [, , 1] }],
 ["<b>Too cold.</b> The vessels get narrower, so less heat is lost. That's vasoconstriction. Sweating stops.", { hot: [, , 0], cold: [, , 1], ...all("s", 4, 0), ...all("e", 3, 0), sl: [, , 0], v2: [, , 0], v3: [, , 1], h3: [, , 0], h2: [, , 1] }],
 ["<b>Hairs stand up</b> and trap a layer of warm air. Muscles shiver, and the extra respiration releases heat.", { hh: [, , 1] }],
 ["<b>Back to 37 °C.</b> Each change brings about its own correction: negative feedback.", { cold: [, , 0], ok: [, , 1], v3: [, , 0], v1: [, , 1], h2: [, , 0], h1: [, , 1], hh: [, , 0] }]] });

SCENE("oxygendebt", "Respiration when you exercise", { bg: R(12, 20, 376, 90, wash(S, 16), 14) + T(24, 42, "Muscle cell"),
 it: { g: ion("glucose", Y, 60, 78), ...many("o", 3, i => ion("O₂", P, 130 + i * 34, 150)), a: bx("lots of ATP", P, 290, 78, 104, 36, 0), b: bx("a little ATP", S, 300, 78, 104, 36, 0), c: ion("CO₂", I, 200, 60, 0), w: ion("H₂O", P, 200, 92, 0), l: ion("lactic acid", S, 164, 78, 0), t: say("At rest", 64, 196, 1, 15), t2: say("Sprinting", 64, 196, 0, 15), t3: say("Afterwards", 64, 196, 0, 15), br: say("breathing", 200, 178, 0, 12.5), lv: bx("liver", G, 330, 176, 70, 34, 0) },
 st: [["<b>At rest,</b> blood brings plenty of oxygen to your muscles.", {}],
 ["<b>Aerobic respiration.</b> Glucose and oxygen make carbon dioxide and water, and release lots of energy.", { ...go("o", [[116, 58], [116, 98], [146, 78]], 1), a: [, , 1], c: [, , 1], w: [, , 1] }],
 ["<b>You sprint.</b> Your muscles need more energy than the oxygen can supply.", { ...go("o", [[130, 150, 0], [164, 150, 0], [198, 150, .3]]), a: [, , 0], c: [, , 0], w: [, , 0], t: [, , 0], t2: [, , 1] }],
 ["<b>Anaerobic respiration helps out.</b> No oxygen needed, but it only releases a little energy and makes lactic acid.", { l: [, , 1], b: [, , 1], g: [56] }],
 ["<b>Lactic acid builds up</b> and your muscles tire.", { l: [170, 78, 1, 1.2] }],
 ["<b>You stop but keep breathing hard.</b> The extra oxygen is the oxygen debt. Lactic acid goes to the liver and is turned back into glucose.", { t2: [, , 0], t3: [, , 1], br: [, , 1], ...go("o", [[130, 150, 1], [164, 150, 1], [198, 150, 1]]), l: [330, 146, 1, 1], lv: [, , 1], b: [, , 0] }]] });

SCENE("immunesteps", "How your body fights an infection", { bg: "",
 it: { pl: say("pathogen", 60, 108, 1, 12), ag: say("antigen", 60, 14, 0, 12), f: raw(cell(104, 92, G, 55), 330, 160), fl: say("phagocyte", 330, 222, 1, 12), p: raw(cell(50, 50, S, 100) + [0, 60, 120, 180, 240, 300].map(a => `<path d="M0 -24L-6 -36H6z" transform="rotate(${a})" style="fill:${I}"/>`).join(""), 60, 60), b: raw(cell(54, 50, P, 35) + L("M-24 -26L-32 -36M-24 -26L-16 -36", P, 5) + L("M24 -26L16 -36M24 -26L32 -36", P, 5) + lines("B cell", 11.5), 80, 176, 0), ...many("c", 4, i => raw(cell(46, 42, P, 35) + lines(i === 3 ? "memory" : "plasma", 9.5), 80, 176, 0)), ...many("y", 6, i => raw(L("M0 14V0M0 0L-9 -11M0 0L9 -11", P, 5), 130 + i % 3 * 26, 150 + (i > 2 ? 34 : 0), 0)), ...many("q", 3, i => raw(cell(34, 34, S, 100) + [0, 90, 180, 270].map(a => `<path d="M0 -16L-5 -26H5z" transform="rotate(${a})" style="fill:${I}"/>`).join(""), 250 + [0, 60, 30][i], 60 + [0, 10, 58][i], 0)) },
 st: [["<b>A pathogen gets in.</b> The spikes on its surface are antigens. Your body doesn't recognise them.", { ag: [, , 1] }],
 ["<b>A phagocyte engulfs it and digests it.</b> It does this to any pathogen.", { p: [330, 160, 1, .8], pl: [, , 0], ag: [, , 0] }],
 ["<b>It shows the antigens on its surface.</b> The one B cell whose antibody fits is chosen.", { p: [330, 118, 1, .5], b: [150, 150, 1] }],
 ["<b>That B cell copies itself</b> by mitosis, again and again.", { b: [, , 0], ...go("c", [[60, 90], [120, 90], [60, 150], [120, 150]]) }],
 ["<b>Plasma cells pour out antibodies.</b>", { ...go("y", [[180, 80], [206, 100], [180, 130], [214, 140], [190, 170], [220, 180]]), f: [350, 180, .35], fl: [350, 236, .35], p: [, , 0], ...all("q", 3, 1) }],
 ["<b>Antibodies stick pathogens together in clumps,</b> so phagocytes can clear lots at once.", { ...go("q", [[262, 70], [306, 74], [284, 112]]), ...go("y", [[284, 72], [272, 94], [298, 96], [240, 58], [328, 62], [284, 142]]), f: [330, 190, 1, .9], fl: [, , 0] }],
 ["<b>Memory cells stay.</b> If the same pathogen comes back, they make antibodies so fast that you don't get ill.", { ...all("q", 3, 0), ...all("y", 6, 0), c0: [, , .2], c1: [, , .2], c2: [, , .2], c3: [200, 120, 1, 1.6], f: [, , 0] }]] });

SCENE("resiststeps", "How antibiotic resistance evolves", { bg: O(200, 116, 104, BG, `stroke-width="4" stroke="currentColor"`),
 it: { ...many("b", 10, i => raw(R(-15, -8, 30, 16, P, 8), [150, 200, 250, 130, 180, 230, 270, 160, 210, 245][i], [60, 48, 66, 104, 96, 110, 118, 150, 160, 176][i])), r: raw(R(-15, -8, 30, 16, S, 8), 200, 128, 0), r0: raw(R(-15, -8, 30, 16, P, 8), 200, 128), ...many("n", 9, i => raw(R(-15, -8, 30, 16, S, 8), 200, 128, 0)), ab: ion("antibiotic", Y, 56, 30, 0), m: say("mutation", 344, 128, 0, 13, S) },
 st: [["<b>A population of bacteria.</b> They all look the same here.", {}],
 ["<b>One mutates, by chance.</b> Now it happens to be resistant (red). The antibiotic didn't cause this. It hasn't been used yet.", { r: [, , 1], r0: [, , 0], m: [, , 1] }],
 ["<b>An antibiotic is used.</b> The normal bacteria die.", { ab: [, , 1], ...all("b", 10, .08), m: [, , 0] }],
 ["<b>The resistant one survives.</b> It has no competition, so it reproduces quickly.", { ...go("n", [[160, 100], [240, 100], [170, 156], [232, 160], ,]) }],
 ["<b>Now nearly all of them are resistant.</b> The antibiotic doesn't work any more. That's natural selection.", go("n", [[150, 60], [200, 48], [250, 66], [130, 104], [180, 92], [232, 104], [272, 122], [160, 158], [226, 168]])]] });

SCENE("selection", "Natural selection in peppered moths", { bg: "",
 it: { t1: raw(R(-200, -120, 400, 240, wash(G, 25), 14), 200, 120), t2: raw(R(-200, -120, 400, 240, wash(I, 60), 14), 200, 120, 0), ...many("w", 6, i => raw(F("M0 0Q-26 -20 -28 4Q-22 18 0 6Q22 18 28 4Q26 -20 0 0z", wash(G, 40), I, 2), [70, 190, 310, 110, 240, 340][i], [70, 60, 80, 150, 140, 160][i])), ...many("k", 6, i => raw(F("M0 0Q-26 -20 -28 4Q-22 18 0 6Q22 18 28 4Q26 -20 0 0z", I, I, 2), [130, 250, 60, 190, 300, 340][i], [110, 100, 180, 190, 190, 60][i], i ? 0 : 1)), l: say("Clean, pale trees", 200, 24, 1, 14), l2: raw(R(-90, -14, 180, 28, BG, 8) + lines("Trees black with soot", 14), 200, 24, 0) },
 st: [["<b>Moths rest on pale trees.</b> Most are pale. One has a mutation that makes it dark.", {}],
 ["<b>Birds spot the dark one and eat it.</b> Pale moths are hidden, so they survive.", { k0: [, , .12] }],
 ["<b>Factories open. Soot turns the trees black.</b> The environment has changed.", { t1: [, , 0], t2: [, , 1], l: [, , 0], l2: [, , 1], k0: [, , 1] }],
 ["<b>Now the pale ones stand out</b> and get eaten.", { w0: [, , .15], w2: [, , .15], w3: [, , .15], w4: [, , .15] }],
 ["<b>Dark moths survive and breed.</b> They pass on the allele for dark wings.", { k1: [, , 1], k2: [, , 1] }],
 ["<b>After many generations, most are dark.</b> No moth changed colour. The allele became more common.", { ...all("k", 6, 1), w1: [, , .15] }]] });

SCENE("countercurrent", "How a fish gets oxygen from water", { bg: R(20, 34, 360, 46, wash(P, 30), 10) + R(20, 100, 360, 46, wash(S, 26), 10) + T(30, 28, "water") + T(30, 164, "blood"),
 it: { ...many("w", 6, i => say(["100", "80", "60", "40", "20", "0"][i], 50 + i * 60, 58, 0, 15, P)), ...many("b", 6, i => say(["90", "70", "50", "30", "10", "0"][i], 50 + i * 60, 124, 0, 15, S)), ...many("s", 6, i => say(["0", "30", "45", "50", "50", "50"][i], 50 + i * 60, 124, 0, 15, S)), ...many("u", 6, i => say(["100", "70", "55", "50", "50", "50"][i], 50 + i * 60, 58, 0, 15, P)), ...many("a", 5, i => raw(Ar(0, 0, 0, 22, I, 4), 50 + i * 60, 80, 0)), wa: raw(Ar(110, 26, 180, 26, P, 5)), ba: raw(Ar(110, 160, 180, 160, S, 5), 0, 0, 0), bb: raw(Ar(180, 160, 110, 160, S, 5), 0, 0, 0), n: say("Even at 50%. Then it stops.", 200, 206, 0, 15), n2: say("Oxygen moves in all the way along", 200, 206, 0, 15) },
 st: [["<b>Water flows over a gill.</b> Blood flows through it, just underneath. The numbers show how much oxygen there is.", {}],
 ["<b>What if they flowed the same way?</b> Fresh water meets empty blood, and oxygen moves across quickly.", { ba: [, , 1], u0: [, , 1], u1: [, , 1], s0: [, , 1], s1: [, , 1], a0: [, , 1], a1: [, , 1] }],
 ["<b>But halfway along they're equal,</b> so it stops. The blood only gets to 50%.", { ...all("u", 6, 1), ...all("s", 6, 1), n: [, , 1] }],
 ["<b>Real fish: they flow in opposite directions.</b>", { ...all("u", 6, 0), ...all("s", 6, 0), ...all("a", 5, 0), n: [, , 0], ba: [, , 0], bb: [, , 1], ...all("w", 6, 1), ...all("b", 6, 1) }],
 ["<b>Now the water always has a bit more oxygen than the blood below it.</b> It keeps moving across, and the blood leaves about 90% full.", { ...all("a", 5, 1), n2: [, , 1] }]] });

SCENE("tropism", "Why shoots grow towards light", { bg: R(0, 214, 400, 26, wash(I, 30)),
 it: { s: raw(R(-26, -120, 52, 130, N, 12) + `<path d="M-26 -108Q0 -146 26 -108z" style="fill:${wash(N, 70)}"/>`, 180, 206), b: raw(`<path d="M-26 10V-50Q-26 -110 24 -128L48 -84Q26 -70 26 -40V10z" style="fill:${N}"/><path d="M24 -128Q58 -138 48 -84z" style="fill:${wash(N, 70)}"/>`, 180, 206, 0), sun: raw(`<circle r="20" style="fill:${Y}"/>`, 440, 60), ...many("r", 3, i => raw(Ar(0, 0, -60, 0, Y, 5), 340, 90 + i * 30, 0)), ...many("a", 8, i => dot(S, 162 + i % 4 * 12, i < 4 ? 80 : 88, 0, 4.5)), t: say("tip", 128, 84, 1), l: say("IAA", 128, 104, 0, 13, S), e: say("shaded cells|get longer", 90, 150, 0, 12.5) },
 st: [["<b>A young shoot.</b>", {}],
 ["<b>The tip makes a hormone called IAA</b> (an auxin). It spreads down evenly, so the shoot grows straight up.", { ...go("a", [[162, 96], [174, 96], [186, 96], [198, 96], [162, 116], [174, 116], [186, 116], [198, 116]]), l: [, , 1] }],
 ["<b>Light comes from one side.</b>", { sun: [366, 40], ...all("r", 3, 1) }],
 ["<b>IAA moves to the shaded side.</b>", go("a", [[160, 90], [166, 102], [160, 114], [166, 126], [160, 138], [166, 150], [160, 162], [166, 174]])],
 ["<b>In a shoot, IAA makes cells get longer.</b> The shaded side grows more, so the shoot bends towards the light.", { s: [, , 0], b: [, , 1], t: [, , 0], l: [, , 0], ...go("a", [[162, 140], [168, 150], [162, 160], [168, 170], [164, 180], [168, 190], [162, 198], [174, 122]]), e: [, , 1] }]] });

SCENE("massflow", "Moving sugar in the phloem", { bg: `<rect x="150" y="40" width="40" height="164" rx="6" stroke-width="3" style="fill:${wash(P, 14)};stroke:${P}"/><rect x="220" y="40" width="40" height="164" rx="6" stroke-width="3" style="fill:${wash(S, 14)};stroke:${S}"/>` + [80, 122, 164].map(y => L(`M222 ${y}H230M236 ${y}H244M250 ${y}H258`, S, 4)).join("") + T(170, 28, "xylem", "middle") + T(240, 28, "phloem", "middle"),
 it: { a: bx("leaf|(source)", N, 338, 70, 86, 48), r: bx("root|(sink)", Y, 338, 180, 86, 48), ...many("s", 6, i => sq(S, 312 + i % 3 * 22, i < 3 ? 104 : 118, 1, 13)), ...many("w", 4, i => ion("H₂O", P, 170, 70 + i * 34, 1, 34)), p: say("high|pressure", 104, 76, 0, 13, S), q: say("low|pressure", 104, 180, 0, 13), d: raw(Ar(282, 90, 282, 164, I, 6), 0, 0, 0) },
 st: [["<b>Two sets of tubes.</b> Xylem carries water up. Phloem carries sucrose. The leaf makes sucrose (red squares).", {}],
 ["<b>Sucrose is pumped into the phloem</b> by active transport. That takes ATP.", go("s", [[232, 60], [248, 60], [232, 72], [248, 72], [232, 98], [248, 98]])],
 ["<b>The phloem's water potential falls,</b> so water moves in from the xylem by osmosis.", { w0: [214, 66], w1: [214, 96], p: [, , 1] }],
 ["<b>All that water makes a high pressure at the top.</b> The bottom has a lower pressure, so everything flows down.", { ...go("s", [[232, 130], [248, 140], [232, 152], [248, 176], [232, 184], [248, 192]]), w0: [240, 112], w1: [240, 150], d: [, , 1], q: [, , 1] }],
 ["<b>At the root, sucrose is taken out</b> to be used or stored as starch. Water goes back to the xylem.", { ...go("s", [[312, 214], [334, 214], [356, 214], [312, 228], [334, 228], [356, 228]]), w0: [176, 174], w1: [176, 196] }]] });

SCENE("transpiration", "How water gets up a plant", { bg: R(0, 200, 400, 40, wash(Y, 30)) + `<rect x="180" y="52" width="40" height="160" rx="6" stroke-width="3" style="fill:${wash(P, 14)};stroke:${P}"/>` + F("M184 58Q110 4 40 40Q90 88 184 72z", N) + F("M216 58Q290 4 360 40Q310 88 216 72z", N) + T(228, 140, "xylem") + T(8, 230, "soil"),
 it: { ...many("w", 6, i => ion("H₂O", P, 200, 78 + i * 24, 1, 34)), v: ion("H₂O", P, 90, 46, 1, 34), v2: ion("H₂O", P, 310, 46, 1, 34), r: ion("H₂O", P, 110, 222, 1, 34), r2: ion("H₂O", P, 300, 222, 1, 34), u: raw(Ar(158, 180, 158, 100, S, 6), 0, 0, 0), h: say("hydrogen bonds hold|the water together", 80, 130, 0, 12), t: say("evaporates", 60, 100, 0, 12.5) },
 st: [["<b>Xylem is a long, hollow tube</b> from the roots to the leaves, full of water.", {}],
 ["<b>Water evaporates from the leaves</b> through tiny holes called stomata. This is transpiration.", { v: [40, 14, .5], v2: [360, 14, .5], t: [70, 92, 1] }],
 ["<b>More water moves out of the xylem to replace it.</b> That pulls on the water below.", { w0: [150, 60], t: [, , 0], u: [, , 1], v: [, , 0], v2: [, , 0] }],
 ["<b>Water molecules stick to each other,</b> so the whole column moves up together.", { h: [, , 1], w1: [200, 78], w2: [200, 102], w3: [200, 126], w4: [200, 150], w5: [200, 174], r: [184, 206] }],
 ["<b>The roots take in more by osmosis.</b> Wind, warmth and light make it all go faster.", { r: [200, 198], r2: [214, 222], h: [, , 0] }]] });

SCENE("cardiacsteps", "One heartbeat", { bg: "",
 it: { h: raw(F("M-100 -46Q-104 -88 -50 -84Q-10 -92 0 -76Q10 -92 50 -84Q104 -88 100 -46Q104 40 40 92Q12 108 -10 90Q-96 40 -100 -46z", wash(G, 70), I), 200, 128), ra: raw(R(-34, -20, 68, 42, wash(P, 45), 12, `stroke="currentColor" stroke-width="3"`) + lines("atrium", 12), 154, 84), la: raw(R(-34, -20, 68, 42, wash(S, 40), 12, `stroke="currentColor" stroke-width="3"`) + lines("atrium", 12), 246, 84), rv: raw(F("M-36 -30H34V46Q-34 20 -36 -30z", wash(P, 45), I) + `<g transform="translate(2 -10)">${lines("ventricle", 11.5)}</g>`, 156, 146), lv: raw(F("M36 -30H-34V56Q32 20 36 -30z", wash(S, 40), I) + `<g transform="translate(-2 -10)">${lines("ventricle", 11.5)}</g>`, 244, 146), ...many("v", 2, i => raw(L("M-20 0H20", I, 7), 154 + i * 92, 111)), ...many("o", 2, i => raw(L("M-20 -4L-8 8M20 -4L8 8", I, 6), 154 + i * 92, 108, 0)), ...many("d", 6, i => dot(i < 3 ? P : S, i < 3 ? 140 + i * 14 : 232 + (i - 3) * 14, 30, 1, 6)), l: say("to the lungs", 64, 34, 0, 12.5, P), b: say("to the body", 336, 34, 0, 12.5, S), s: say("lub", 366, 140, 0, 24, S), s2: say("dub", 366, 140, 0, 24, S) },
 st: [["<b>The heart is relaxed.</b> Blood fills the atria. Teal blood is low in oxygen and red blood is full of it.", go("d", [[136, 98], [154, 98], [172, 98], [228, 98], [246, 98], [264, 98]])],
 ["<b>The atria contract.</b> The valves open and blood is pushed into the ventricles.", { ra: [, , 1, .86], la: [, , 1, .86], ...all("v", 2, 0), ...all("o", 2, 1), ...go("d", [[140, 156], [156, 166], [172, 160], [228, 156], [244, 170], [260, 156]]) }],
 ["<b>The ventricles start to contract.</b> Pressure goes up and slams the valves shut: lub.", { ra: [, , 1, 1], la: [, , 1, 1], ...all("v", 2, 1), ...all("o", 2, 0), rv: [, , 1, .92], lv: [, , 1, .92], s: [, , 1] }],
 ["<b>Blood is forced out.</b> The right side sends it to the lungs. The left side sends it round the body, so its wall is thicker.", { ...go("d", [[60, 60], [40, 76], [84, 52], [340, 60], [360, 76], [316, 52]]), l: [, , 1], b: [, , 1], s: [, , 0], rv: [, , 1, .84], lv: [, , 1, .84] }],
 ["<b>The ventricles relax.</b> The valves to the arteries shut: dub. Then it all starts again.", { rv: [, , 1, 1], lv: [, , 1, 1], ...all("d", 6, 0), l: [, , 0], b: [, , 0], s2: [, , 1] }]] });

SCENE("nephronsteps", "How a kidney makes urine", { bg: L("M88 64C130 64 130 40 154 40C178 40 172 78 196 78C214 78 214 60 214 60V176Q214 196 230 196Q246 196 246 176V60C246 40 270 36 284 56C296 74 322 40 340 60V226", I, 24) + L("M88 64C130 64 130 40 154 40C178 40 172 78 196 78C214 78 214 60 214 60V176Q214 196 230 196Q246 196 246 176V60C246 40 270 36 284 56C296 74 322 40 340 60V226", wash(Y, 30), 18) + O(62, 64, 32, wash(S, 30), `stroke-width="3" stroke="currentColor"`) + L("M46 52Q62 40 76 54Q62 66 48 70Q62 84 78 74", S, 7),
 it: { ...many("g", 2, i => sq(Y, 56 + i * 14, 62, 1, 11)), ...many("w", 6, i => dot(P, 48 + i % 3 * 14, i < 3 ? 56 : 74, 1, 5.5)), ...many("u", 3, i => dot(I, 54 + i * 9, 84, 1, 5)), pr: raw(R(-16, -10, 32, 20, S, 6) + lines("protein", 7.5, BG), 40, 38), k: say("yellow glucose|teal water|dark urea", 66, 150, 1, 12.5), b: say("back to|the blood", 156, 108, 0, 12.5), ad: ion("ADH", S, 376, 120, 0), ur: say("urine", 300, 226, 0, 14) },
 st: [["<b>Blood arrives in a knot of capillaries</b> at high pressure.", {}],
 ["<b>Filtration.</b> Small molecules are squeezed into the tube: glucose, water, urea and salts. Proteins and blood cells are too big.", { ...go("g", [[110, 58], [124, 48]]), ...go("w", [[116, 66], [134, 54], [144, 42], [104, 64], [152, 40], [96, 62]]), ...go("u", [[128, 60], [140, 48], [110, 68]]) }],
 ["<b>All the glucose is taken back,</b> by active transport, with some of the water.", { ...go("g", [[150, 84], [166, 84]]), b: [, , 1], ...go("w", [[186, 72], [200, 78], [214, 90], [140, 88], [214, 120], [214, 140]]), ...go("u", [[194, 78], [214, 106], [214, 160]]) }],
 ["<b>The loop makes the middle of the kidney salty.</b> That will help to pull water out.", { ...go("g", [[, , 0], [, , 0]]), b: [, , 0], w3: [, , 0], ...go("w", [[246, 170], [246, 140], [246, 110], , [250, 60], [284, 56]]), ...go("u", [[230, 196], [246, 90], [266, 44]]) }],
 ["<b>The last tube decides how much water you keep.</b> ADH makes it leakier, so more water goes back.", { ad: [, , 1], ...go("w", [[312, 110], [312, 140], [312, 170], , [340, 90], [340, 130]]), ...go("u", [[340, 110], [340, 150], [340, 180]]) }],
 ["<b>What's left is urine:</b> urea, extra salts and the water you don't need.", { w4: [340, 200], w5: [340, 216], ...go("u", [[340, 176], [340, 190], [340, 224]]), ur: [, , 1] }]] });

SCENE("pcrsteps", "PCR: copying DNA", { bg: "",
 it: { t: bx("95 °C", S, 52, 32, 76, 34, 0, 16), t2: bx("55 °C", P, 52, 32, 76, 34, 0, 16), t3: bx("72 °C", Y, 52, 32, 76, 34, 0, 16), a: raw(R(-110, -7, 220, 14, I, 5), 220, 104), b: raw(R(-110, -7, 220, 14, G, 5), 220, 124), ...many("h", 8, i => raw(L("M0 -3V3", I, 3), 128 + i * 26, 114)), p1: raw(R(0, -6, 44, 12, S, 5), 110, 12, 0), p2: raw(R(-44, -6, 44, 12, S, 5), 330, 228, 0), pl: say("primers", 280, 20, 0, 13, S), n1: drw("M154 88H330", P, 14), n2: drw("M286 188H110", P, 14), po: bx("DNA polymerase", Y, 160, 126, 116, 28, 0), c: say("1 becomes 2, then 4, 8, 16 ...", 220, 138, 0, 15) },
 st: [["<b>One piece of DNA.</b> You want millions of copies.", {}],
 ["<b>95 °C: heat it.</b> The hydrogen bonds break and the strands separate.", { t: [, , 1], a: [, 70], b: [, 206], ...all("h", 8, 0) }],
 ["<b>55 °C: cool it.</b> Short primers stick to the start of each strand.", { t: [, , 0], t2: [, , 1], p1: [110, 88, 1], p2: [330, 188, 1], pl: [, 120, 1] }],
 ["<b>72 °C: DNA polymerase gets to work.</b> It starts at each primer and builds a new strand.", { t2: [, , 0], t3: [, , 1], pl: [, , 0], po: [220, 138, 1], n1: [, , 1], n2: [, , 1] }],
 ["<b>Two copies from one.</b> Repeat 30 times and you have about a billion.", { po: [, , 0], c: [, , 1], t3: [, , 0] }]] });

SCENE("geneticeng", "Making human insulin in bacteria", { bg: "",
 it: { b: raw(`<rect x="-62" y="-42" width="124" height="84" rx="40" stroke-width="3" style="fill:${wash(N, 40)};stroke:${I}"/>`, 300, 160), d: raw(R(-120, -9, 80, 18, I, 5) + R(40, -9, 80, 18, I, 5), 200, 40), g: raw(R(-40, -9, 80, 18, S, 3) + lines("insulin gene", 11.5, BG), 200, 40), s1: ion("cut", Y, 160, 76, 0, 34), s2: ion("cut", Y, 240, 76, 0, 34), pl: raw(`<circle r="34" fill="none" stroke-width="12" style="stroke:${P}"/>` + lines("plasmid", 11.5), 90, 160), po: raw(L("M-14 -31A34 34 0 1 0 14 -31", P, 12) + lines("plasmid", 11.5), 90, 160, 0), l: ion("ligase", Y, 160, 200, 0), bl: say("bacterium", 300, 222, 1, 12.5), ...many("i", 6, i => dot(S, 300, 160, 0, 6)), il: say("insulin", 352, 96, 0, 14, S) },
 st: [["<b>The human insulin gene is red.</b> Below it are a plasmid (a ring of DNA) and a bacterium.", {}],
 ["<b>A restriction enzyme cuts out the gene.</b>", { s1: [, , 1], s2: [, , 1] }],
 ["<b>The same enzyme cuts the plasmid,</b> so the sticky ends match.", { g: [200, 84], s1: [, , 0], s2: [, , 0], d: [, , .3], pl: [, , 0], po: [, , 1] }],
 ["<b>Ligase joins the gene into the plasmid.</b>", { g: [90, 126, 1, .5], l: [160, 180, 1] }],
 ["<b>The plasmid goes into a bacterium.</b>", { l: [, , 0], po: [300, 162, 1, .8], g: [300, 135, 1, .4], bl: [, , 1] }],
 ["<b>The bacterium reads the gene and makes human insulin.</b> It multiplies, so you get a lot.", { ...go("i", [[256, 128], [348, 130], [250, 190], [350, 190], [320, 104], [276, 104]]), il: [, 72, 1] }]] });

const bar = (c, t) => L("M0 -14V14", c, 7) + (t ? L("M0 5V14", t, 7) : "");
SCENE("meiosissteps", "Meiosis: making sex cells", { bg: "",
 it: { c: raw(cell(120, 96), 200, 74), c1: raw(cell(104, 84), 110, 74, 0), c2: raw(cell(104, 84), 290, 74, 0), ...many("q", 4, i => raw(cell(72, 62), 56 + i * 96, 190, 0)), A: raw(chr(S), 182, 60), B: raw(chr(P), 218, 60), D: raw(`<g transform="scale(.7)">${chr(S)}</g>`, 182, 94), E: raw(`<g transform="scale(.7)">${chr(P)}</g>`, 218, 94), ...Object.fromEntries([[S, P], [P, S]].flatMap(([m, n], j) => [0, 1].flatMap(k => [["g" + (j * 2 + k), raw(bar(m, k ? n : 0), 110 + j * 180, 60, 0)], ["k" + (j * 2 + k), raw(`<g transform="scale(.7)">${bar(n, 0)}</g>`, 110 + j * 180, 92, 0)]]))), x: raw(L("M0 0L6 14", P, 6.5), 190, 60, 0), y: raw(L("M0 0L-6 14", S, 6.5), 210, 60, 0), l: say("2 pairs", 330, 40, 1, 14), l2: say("4 cells, all different,|half the chromosomes", 200, 122, 0, 13) },
 st: [["<b>A body cell with two pairs of chromosomes.</b> Red came from one parent and teal from the other. The DNA has copied itself, so each is an X.", {}],
 ["<b>Matching chromosomes pair up</b> and swap pieces. That's crossing over.", { A: [190], B: [210], D: [192], E: [208], l: [, , 0], x: [, , 1], y: [, , 1] }],
 ["<b>First division: the pairs separate.</b> Which one goes to which side is random.", { c: [, , 0], c1: [, , 1], c2: [, , 1], x: [110, 60], y: [290, 60], A: [110, 60], E: [110, 92], B: [290, 60], D: [290, 92] }],
 ["<b>Second division: each X is pulled in half.</b>", { c1: [, , .25], c2: [, , .25], x: [, , 0], y: [, , 0], A: [, , 0], B: [, , 0], D: [, , 0], E: [, , 0], ...all("q", 4, 1), ...go("g", [[56, 178], [152, 178], [248, 178], [344, 178]]), ...go("k", [[56, 206], [152, 206], [248, 206], [344, 206]]) }],
 ["<b>Four cells, each with half the number.</b> They're all genetically different, so brothers and sisters aren't the same.", { l2: [, 90, 1], c1: [, , 0], c2: [, , 0] }]] });

SCENE("carboncycle", "The carbon cycle", { bg: R(0, 170, 400, 70, wash(Y, 28)) + `<rect x="130" y="16" width="140" height="42" rx="20" stroke-width="2.6" style="fill:${wash(P, 18)};stroke:${P}"/>` + T(200, 42, "CO₂ in the air", "middle", 14),
 it: { p: bx("plants", N, 70, 130, 84, 40), a: bx("animals", G, 200, 130, 84, 40), d: bx("decomposers", Y, 200, 206, 108, 34), f: bx("fossil fuels", I, 336, 206, 100, 34), a1: dra("M130 44Q70 50 70 106", P), a2: dra("M114 130H156", S), a3: dra("M206 108V62", S), a4: dra("M86 108Q92 76 146 58", S), a5: dra("M200 152V186", I), a6: dra("M254 200Q306 190 300 120Q296 66 266 54", S), a7: dra("M340 186Q350 60 274 40", S), l1: say("photo-|synthesis", 38, 78, 0, 11.5), l3: say("respiration", 248, 84, 0, 11.5), l7: say("burning", 377, 130, 0, 11.5), l2: say("eaten", 135, 148, 0, 11.5) },
 st: [["<b>There's carbon in the air,</b> in living things and underground. It keeps moving between them.", {}],
 ["<b>Photosynthesis takes CO₂ out of the air.</b> It's the only arrow going into plants.", { a1: [, , 1], l1: [, , 1] }],
 ["<b>Animals eat plants,</b> and the carbon goes with the food.", { a2: [, , 1], l2: [, , 1] }],
 ["<b>Everything respires.</b> That puts CO₂ back.", { a3: [, , 1], a4: [, , 1], l3: [, , 1] }],
 ["<b>Dead things and waste are broken down.</b> Decomposers respire too.", { a5: [, , 1], a6: [, , 1] }],
 ["<b>Burning fossil fuels</b> lets out carbon that was locked away for millions of years. That's why CO₂ in the air is rising.", { a7: [, , 1], l7: [, , 1] }]] });

SCENE("nitrogensteps", "The nitrogen cycle", { bg: R(0, 150, 400, 90, wash(Y, 28)) + `<rect x="130" y="14" width="140" height="38" rx="19" stroke-width="2.6" style="fill:${wash(P, 18)};stroke:${P}"/>` + T(200, 38, "N₂ in the air", "middle", 14),
 it: { a: bx("ammonium|NH₄⁺", S, 70, 196, 96, 42), n: bx("nitrates|NO₃⁻", P, 220, 196, 90, 42), p: bx("plants", N, 268, 108, 80, 36), c: bx("animals", G, 360, 108, 70, 36), a1: dra("M130 40Q50 60 60 170", P), l1: say("fixing", 40, 104, 0, 12), a2: dra("M122 196H170", I), l2: say("nitrifying", 146, 163, 0, 11.5), a3: dra("M232 172L258 130", N), a4: dra("M310 108H324", S), a5: dra("M360 130Q356 232 200 232Q120 236 90 222", S), l5: say("decomposers", 312, 168, 0, 11.5), a6: dra("M206 172Q176 110 190 56", S), l6: say("denitrifying", 146, 118, 0, 11.5, S) },
 st: [["<b>Most of the air is nitrogen gas,</b> but plants can't use it. They need nitrates from the soil to make proteins.", {}],
 ["<b>Nitrogen-fixing bacteria</b> in the soil and in some roots turn N₂ into ammonium.", { a1: [, , 1], l1: [, , 1] }],
 ["<b>Nitrifying bacteria</b> turn ammonium into nitrates.", { a2: [, , 1], l2: [, , 1] }],
 ["<b>Plants take in nitrates and make proteins.</b> Animals eat the plants.", { a3: [, , 1], a4: [, , 1] }],
 ["<b>Decomposers break down waste and dead things</b> and put ammonium back into the soil.", { a5: [, , 1], l5: [, , 1] }],
 ["<b>Denitrifying bacteria undo the good work.</b> In waterlogged soil they turn nitrates back into N₂.", { a6: [, , 1], l6: [, , 1] }]] });

SCENE("lightsteps", "The light-dependent reaction", { bg: T(8, 20, "Stroma") + T(392, 232, "Inside the thylakoid", "end") + mem(100, [[52, 118], [164, 206], [236, 262], [308, 372]], wash(N, 60)),
 it: { c: raw(R(-32, -36, 64, 72, N, 12) + lines("chloro-|phyll", 11.5, BG), 85, 123), k: bx("carrier", P, 185, 123, 44, 60, 1, 10), k2: raw(R(-12, -30, 24, 60, wash(P, 25), 8, `stroke="currentColor" stroke-width="2"`), 249, 123), s: raw(R(-30, -36, 60, 72, Y, 12) + lines("ATP|synthase", 11.5, DK), 340, 123), l: raw(L("M0 0L10 14L0 22L12 40", Y, 6), 60, 26, 0), e: ion("e⁻", S, 85, 110, 0, 24), e2: ion("e⁻", S, 105, 200, 0, 24), w: ion("H₂O", P, 60, 200, 0), ox: ion("½O₂", I, 30, 200, 0), ...many("h", 5, i => ion("H⁺", S, 186 + i * 16, 50, 0, 25)), atp: ion("ATP", Y, 340, 56, 0), na: ion("reduced NADP", P, 250, 48, 0) },
 st: [["<b>This is a thylakoid membrane,</b> inside a chloroplast. It has chlorophyll, carriers and ATP synthase in it.", {}],
 ["<b>Light hits chlorophyll.</b> An electron gets enough energy to leave.", { l: [, , 1], e: [85, 78, 1] }],
 ["<b>Water is split to replace it.</b> That gives electrons, H⁺ and oxygen. This is photolysis.", { l: [, , 0], w: [90, 208, 1], ox: [40, 180, 1], e2: [100, 172, 1] }],
 ["<b>The electron passes along the carriers.</b> It loses energy at each one, and that energy pumps H⁺ in.", { w: [, , 0], e2: [, , 0], e: [185, 84], ...go("h", [[150, 200], [180, 190], [210, 204], [240, 192], [270, 206]]) }],
 ["<b>At the end, NADP takes the electron</b> and becomes reduced NADP.", { e: [249, 72, 0], na: [, , 1], ox: [, , 0] }],
 ["<b>H⁺ has built up inside.</b> It rushes out through ATP synthase, and that makes ATP.", { h3: [340, 180], h4: [340, 196], h2: [310, 200], atp: [, , 1] }],
 ["<b>ATP and reduced NADP go to the stroma,</b> to make sugar in the Calvin cycle.", { atp: [330, 26], na: [220, 26], h3: [370, 70, .5], h4: [370, 48, .5] }]] });

SCENE("respsteps", "Aerobic respiration, stage by stage", { bg: T(8, 20, "Cytoplasm") + `<rect x="130" y="34" width="262" height="196" rx="60" stroke-width="4" style="fill:${wash(G, 30)};stroke:${I}"/><rect x="146" y="50" width="230" height="164" rx="48" stroke-width="3" style="fill:${wash(Y, 14)};stroke:${S}"/>` + T(262, 74, "matrix", "middle", 11.5),
 it: { g: ion("glucose 6C", P, 62, 56), p1: ion("pyruvate 3C", P, 62, 110, 0), p2: ion("pyruvate 3C", P, 62, 140, 0), a1: ion("+2 ATP", Y, 62, 176, 0), ac: ion("acetyl CoA 2C", P, 214, 98, 0), kr: raw(`<circle r="32" fill="none" stroke-width="7" style="stroke:${P}"/>` + lines("Krebs|cycle", 12.5), 240, 158, 0), ...many("c", 3, i => ion("CO₂", I, 180, 120, 0, 34)), a2: ion("+2 ATP", Y, 240, 200, 0), nd: ion("reduced NAD", S, 318, 98, 0), ...many("h", 4, i => dot(S, 330, 120, 0, 5)), o: ion("O₂", P, 420, 160), w: ion("H₂O", P, 340, 190, 0), a3: ion("+28 ATP", Y, 330, 146, 0), n: say("1 glucose → about 32 ATP", 262, 24, 0, 14) },
 st: [["<b>Start with one glucose,</b> outside the mitochondrion.", {}],
 ["<b>Glycolysis.</b> Glucose splits into two pyruvates. You gain 2 ATP. No oxygen is needed.", { g: [62, 56, .25], p1: [, , 1], p2: [, , 1], a1: [, , 1] }],
 ["<b>Link reaction.</b> Pyruvate goes into the matrix, loses a CO₂ and becomes acetyl CoA.", { p1: [150, 98, 0], p2: [150, 98, 0], ac: [, , 1], c0: [164, 128, 1] }],
 ["<b>Krebs cycle.</b> It loses the rest of its carbon as CO₂ and fills up reduced NAD. You gain 2 more ATP.", { kr: [, , 1], ac: [214, 98, .35], c0: [120, 206], c1: [170, 150, 1], c2: [180, 184, 1], a2: [, , 1], nd: [, , 1] }],
 ["<b>Oxidative phosphorylation.</b> Reduced NAD gives its electrons to the inner membrane, which pumps H⁺ across.", { nd: [330, 98], ...go("h", [[384, 100], [384, 116], [384, 132], [384, 148]]) }],
 ["<b>H⁺ flows back through ATP synthase</b> and makes about 28 ATP. Most of it comes from here.", { ...go("h", [[362, 118], [350, 124], [362, 134], [348, 136]]), a3: [318, 146, 1] }],
 ["<b>Oxygen takes the used electrons</b> and makes water. Without oxygen, all of this backs up and stops.", { o: [352, 178, 1], w: [310, 190, 1], n: [, , 1], ...all("h", 4, 0) }]] });

SCENE("dissociation", "Haemoglobin loading and unloading", { bg: AX("oxygen around it (pO₂)", "% full", 190, 200, 388),
 it: { hb: raw(R(-66, -22, 132, 44, G, 16), 88, 80), ...many("s", 4, i => raw(R(-12, -12, 24, 24, BG, 6, `stroke="currentColor" stroke-width="3"`), 38 + i * 33, 80)), ...many("o", 4, i => ion("O₂", S, 38 + i * 33, 140 + i % 2 * 26, 1, 25)), l: say("haemoglobin", 88, 44, 1, 13), g1: drw("M190 200C224 196 236 190 250 160", S), g2: drw("M250 160C268 110 280 52 330 40L386 34", S), g3: drw("M190 200C250 198 268 180 292 130C310 80 330 54 386 42", P), p1: ion("tissues", I, 262, 186, 0), p2: ion("lungs", I, 356, 66, 0), c: ion("CO₂", P, 88, 190, 0), b: say("curve moves right", 332, 160, 0, 12, P) },
 st: [["<b>One haemoglobin has room for four oxygens.</b>", {}],
 ["<b>The first is hard to load.</b> The curve starts off almost flat.", { o0: [38, 80], g1: [, , 1] }],
 ["<b>Loading the first changes its shape,</b> so the next ones slip in easily. The curve gets steep.", { ...go("o", [, [71, 80], [104, 80], [137, 80]]), g2: [, , 1] }],
 ["<b>In the lungs there's lots of oxygen,</b> so it fills up. In the tissues there's little, so it lets go.", { p1: [, , 1], p2: [, , 1], o2: [120, 150], o3: [150, 160] }],
 ["<b>Working muscles release CO₂.</b> That makes haemoglobin hold on less tightly. The whole curve moves to the right: the Bohr effect.", { c: [, , 1], g3: [, , 1], b: [, , 1], o1: [60, 146] }]] });

SCENE("tumour", "How a tumour forms", { bg: "",
 it: { ...many("n", 8, i => raw(cell(56, 46, G, 45) + O(0, 0, 8, I), 40 + i * 62 - (i > 5 ? 372 : 0), i > 5 ? 128 : 82)), m: raw(cell(56, 46, S, 80) + O(0, 0, 11, I), 226, 82, 0), ...many("t", 8, i => raw(cell(50, 42, S, 80) + O(0, 0, 11, I), 226, 82, 0)), v: raw(R(-200, -16, 400, 32, wash(S, 25)), 200, 212), vl: say("blood vessel", 56, 216, 1, 12), z: raw(cell(40, 32, S, 80), 226, 150, 0), l: say("mutation", 226, 40, 0, 13, S), b: say("benign: stays put", 72, 160, 0, 13), k: say("malignant: spreads", 68, 160, 0, 13, S) },
 st: [["<b>Normal cells divide only when they're needed.</b> Their genes keep it under control.", { n6: [, , 0], n7: [, , 0] }],
 ["<b>One cell gets a mutation</b> in a gene that controls division.", { m: [, , 1], l: [, , 1] }],
 ["<b>It divides when it shouldn't.</b> So do its daughters.", { l: [, , 0], ...go("t", [[186, 118], [236, 124]]) }],
 ["<b>A lump of abnormal cells builds up:</b> a tumour.", go("t", [, , [212, 150], [262, 144], [168, 150], [276, 104], [190, 80], [250, 78]])],
 ["<b>If it stays in one place, it's benign.</b>", { b: [, , 1] }],
 ["<b>If cells break off and travel in the blood, it's malignant:</b> cancer. They can start new tumours elsewhere.", { b: [, , 0], k: [, , 1], z: [330, 212, 1] }]] });

SCENE("gel", "Gel electrophoresis", { bg: `<rect x="80" y="30" width="240" height="176" rx="8" stroke-width="3" style="fill:${wash(P, 14)};stroke:${I}"/>` + [120, 180, 240].map(x => R(x - 16, 38, 40, 10, I, 3)).join(""),
 it: { ...many("a", 3, i => raw(R(-18, -4, 36, 8, S, 3), 124, 43)), ...many("b", 3, i => raw(R(-18, -4, 36, 8, S, 3), 184, 43)), ...many("c", 3, i => raw(R(-18, -4, 36, 8, S, 3), 244, 43)), n: ion("−", I, 200, 16, 0, 40), p: ion("+", S, 200, 222, 0, 40), l1: say("long", 356, 82, 0, 13), l2: say("short", 358, 180, 0, 13), t: say("child", 124, 222, 0, 12), t2: say("man A", 184, 222, 0, 12), t3: say("man B", 244, 222, 0, 12), ar: raw(Ar(46, 60, 46, 180, I, 5), 0, 0, 0) },
 st: [["<b>DNA is cut into pieces</b> and put in the wells at the top of a slab of gel.", {}],
 ["<b>Switch on a current.</b> DNA is negatively charged, so it moves towards the positive end.", { n: [, , 1], p: [, , 1], ar: [, , 1], ...go("a", [[124, 60], [124, 72], [124, 86]]), ...go("b", [[184, 60], [184, 72], [184, 86]]), ...go("c", [[244, 60], [244, 74], [244, 84]]) }],
 ["<b>Short pieces slip through the gel faster,</b> so they go further.", { ...go("a", [[124, 82], [124, 126], [124, 176]]), ...go("b", [[184, 82], [184, 150], [184, 176]]), ...go("c", [[244, 100], [244, 140], [244, 186]]), l1: [, , 1], l2: [, , 1] }],
 ["<b>The pattern of bands is a DNA profile.</b> Here's a child and two men. Who could be the father?", { t: [, , 1], t2: [, , 1], t3: [, , 1], p: [, , 0] }],
 ["<b>Man A.</b> He shares two bands with the child. The child's other band must come from the mother.", { ...all("c", 3, .2), a1: [, , .3], b1: [, , .3], t3: [, , .3] }]] });

SCENE("digeststeps", "What digestion does", { bg: R(8, 40, 384, 84, wash(G, 40), 36) + T(24, 32, "inside the gut") + R(8, 136, 384, 14, wash(S, 40), 6) + T(24, 172, "gut wall") + R(8, 186, 384, 44, wash(S, 18), 18) + T(376, 178, "blood", "end"),
 it: { ...many("s", 4, i => raw(R(-12, -9, 25, 18, P, 4), 50 + i * 24, 66)), ...many("p", 4, i => dot(S, 174 + i * 20, 66, 1, 10)), ...many("f", 3, i => raw(R(0, -4, 44, 8, Y, 4), 300, 54 + i * 13)), fg: raw(R(-9, -21, 14, 42, I, 4), 300, 67), a: say("starch", 86, 106, 1, 12.5), b: say("protein", 208, 106, 1, 12.5), c: say("fat", 318, 106, 1, 12.5), e1: say("amylase", 86, 48, 0, 12), e2: say("protease", 208, 48, 0, 12), e3: say("lipase", 330, 42, 0, 12), n1: say("glucose", 86, 208, 0, 12), n2: say("amino acids", 200, 208, 0, 12), n3: say("fatty acids,|glycerol", 326, 208, 0, 11) },
 st: [["<b>Food is made of big molecules.</b> They're too big to get through the gut wall.", {}],
 ["<b>Amylase cuts starch into sugars.</b>", { e1: [, 46, 1], ...go("s", [[38, 70], [70, 70], [102, 70], [134, 70]]) }],
 ["<b>Protease cuts protein into amino acids.</b> It starts in the stomach, where acid gives it the right pH.", { e2: [, 46, 1], ...go("p", [[172, 70], [198, 70], [224, 70], [250, 70]]) }],
 ["<b>Bile breaks fat into tiny drops. Then lipase cuts it</b> into fatty acids and glycerol.", { e3: [, 46, 1], fg: [282, 72], ...go("f", [[306, 60], [330, 74], [306, 88]]) }],
 ["<b>Now they're small enough to pass through the wall</b> into the blood.", { a: [, , 0], b: [, , 0], c: [, , 0], ...go("s", [[46, 192], [72, 192], [98, 192], [124, 192]]), ...go("p", [[168, 192], [190, 192], [212, 192], [234, 192]]), ...go("f", [[290, 190], [340, 190], [316, 196]]), fg: [276, 206, 1, .6], n1: [, 216, 1], n2: [, 216, 1], n3: [, 214, 1], ...{ e1: [, , 0], e2: [, , 0], e3: [, , 0] } }]] });
})();
