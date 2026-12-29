/* Chemistry scenes. */
(function(){
const { S, P, I, G, BG, Y, N, DK, wash, lines, ion, bx, raw, dot, sq, ball, drw, dra, T, R, O, L, F, Ar, AX, many, go, all, say } = SCN;
const ring = (r, w = 3) => `<circle r="${r}" fill="none" stroke-width="${w}" style="stroke:${I}"/>`, atom = (l, c, x, y, r = 22, o = 1) => ball(l, c, x, y, r, o), beaker = (x, y, w, h, lvl, c = P) => R(x + 3, y + h - lvl, w - 6, lvl - 2, wash(c, 22), 6) + L(`M${x} ${y}V${y + h - 10}Q${x} ${y + h} ${x + 10} ${y + h}H${x + w - 10}Q${x + w} ${y + h} ${x + w} ${y + h - 10}V${y}`, I, 4);

SCENE("ionicbond", "Ionic bonding", { bg: "",
 it: { a: raw(ring(62) + ring(34) + O(0, 0, 20, S) + lines("Na", 15, BG), 110, 122), a2: raw(ring(34) + O(0, 0, 20, S) + lines("Na", 15, BG), 110, 122, 0), b: raw(ring(62) + ring(34) + O(0, 0, 20, P) + lines("Cl", 15, BG), 292, 122), ...many("x", 8, i => dot(S, 110 + 34 * Math.cos(i * Math.PI / 4), 122 + 34 * Math.sin(i * Math.PI / 4), 1, 5)), ...many("y", 8, i => dot(P, 292 + 34 * Math.cos(i * Math.PI / 4), 122 + 34 * Math.sin(i * Math.PI / 4), 1, 5)), ...many("z", 7, i => dot(P, 292 + 62 * Math.cos((i + 5) * Math.PI / 4), 122 + 62 * Math.sin((i + 5) * Math.PI / 4), 1, 5.5)), e: dot(S, 172, 122, 1, 7), p: say("Na⁺", 110, 208, 0, 20, S), m: say("Cl⁻", 292, 208, 0, 20, P), l: say("1 electron too many", 110, 24, 1, 13), l2: say("1 electron short", 292, 24, 1, 13), at: raw(Ar(152, 206, 186, 206, I, 5) + Ar(246, 206, 212, 206, I, 5), 0, 0, 0) },
 st: [["<b>Sodium has 1 electron in its outer shell.</b> Chlorine has 7. Both would be more stable with a full outer shell.", {}],
 ["<b>Sodium gives its outer electron to chlorine.</b>", { e: [230, 122], a: [, , 0], a2: [, , 1], l: [, , 0], l2: [, , 0] }],
 ["<b>Sodium has lost a negative electron,</b> so it's now positive: Na⁺.", { p: [, , 1] }],
 ["<b>Chlorine has gained one,</b> so it's negative: Cl⁻.", { m: [, , 1] }],
 ["<b>Opposite charges attract.</b> That strong attraction is the ionic bond.", { at: [, , 1] }]] });

SCENE("covalentbond", "Covalent bonding", { bg: "",
 it: { a: raw(ring(56) + O(0, 0, 18, P) + lines("H", 16, BG), 100, 100), b: raw(ring(56) + O(0, 0, 18, S) + lines("H", 16, BG), 300, 100), e: dot(P, 156, 100, 1, 8), f: dot(S, 244, 100, 1, 8), l: say("Each has 1 electron.|It wants 2.", 200, 204, 1, 13), l2: say("a shared pair", 200, 204, 0, 14), m: raw(lines("H", 30) + L("M22 0H58", I, 5) + `<g transform="translate(80 0)">${lines("H", 30)}</g>`, 160, 206, 0) },
 st: [["<b>Two hydrogen atoms.</b> Each one needs one more electron for a full shell.", {}],
 ["<b>They move together</b> until their shells overlap.", { a: [156, 100], b: [244, 100], e: [200, 86], f: [200, 114], l: [, , 0] }],
 ["<b>They share the two electrons.</b> Both atoms can now count two in their shell.", { l2: [, , 1] }],
 ["<b>Both nuclei are attracted to the shared pair.</b> That holds the molecule together. You draw it as one line.", { l2: [, , 0], m: [, , 1] }]] });

SCENE("isotopes", "What isotopes are", { bg: "",
 it: { a: raw(ring(70), 110, 112), b: raw(ring(70), 290, 112), e1: dot(I, 180, 112), e2: dot(I, 360, 112), p1: ball("+", S, 110, 112), p2: ball("+", S, 290, 112), n: ball("n", G, 290, 40, 15, 0), n2: ball("n", G, 340, 20, 15, 0), l1: say("hydrogen-1", 110, 208, 1, 14), l2: say("hydrogen-1", 290, 208, 1, 14), l3: say("hydrogen-2", 290, 208, 0, 14), l4: say("hydrogen-3", 290, 208, 0, 14), k: say("neutron", 234, 40, 0, 12) },
 st: [["<b>Two hydrogen atoms.</b> Each has 1 proton and 1 electron.", {}],
 ["<b>Give one of them a neutron.</b> It's heavier now, but it's still hydrogen because it still has 1 proton.", { n: [306, 122, 1], p2: [278, 106], l2: [, , 0], l3: [, , 1] }],
 ["<b>These are isotopes:</b> same number of protons, different numbers of neutrons.", {}],
 ["<b>Add another neutron</b> and you get a third isotope. The mass goes up again.", { n2: [290, 92, 1], p2: [276, 116], n: [304, 118], l3: [, , 0], l4: [, , 1] }],
 ["<b>They react in the same way,</b> because they have the same electrons. Only the mass is different.", {}]] });

SCENE("collision", "Why reactions go faster", { bg: "",
 it: { bo: raw(R(-14, -4, 28, 8, I, 4), 200, 130, 0), ...many("a", 3, i => atom("A", P, [60, 120, 70][i], [60, 130, 190][i], 16)), ...many("b", 3, i => atom("B", S, [340, 290, 330][i], [70, 140, 190][i], 16)), ...many("c", 4, i => atom(i % 2 ? "B" : "A", i % 2 ? S : P, [200, 180, 230, 150][i], [40, 210, 200, 80][i], 16, 0)), l: say("too gentle: they bounce off", 200, 24, 0, 13), l2: say("enough energy: they react", 200, 24, 0, 13, S), h: ion("hotter", Y, 200, 222, 0), m: ion("more concentrated", Y, 200, 222, 0, 136), f: raw([0, 60, 120, 180, 240, 300].map(q => `<path d="M0 -26V-38" stroke-width="4" stroke-linecap="round" transform="rotate(${q})" style="stroke:${Y}"/>`).join(""), 200, 130, 0) },
 st: [["<b>To react, particles have to collide.</b>", {}],
 ["<b>A gentle collision does nothing.</b> They bounce apart.", { a1: [180, 130], b1: [220, 130], l: [, , 1] }],
 ["<b>A collision with enough energy makes a product.</b> That energy is the activation energy.", { l: [, , 0], l2: [, , 1], bo: [, , 1], f: [, , 1], a1: [184, 130], b1: [216, 130] }],
 ["<b>Heat them up.</b> They move faster, so they collide more often, and more collisions have enough energy.", { l2: [, , 0], f: [, , 0], h: [, , 1], a0: [130, 66], b0: [166, 66], a2: [240, 180], b2: [276, 180] }],
 ["<b>Or squeeze more in.</b> Higher concentration means more collisions every second.", { h: [, , 0], m: [, , 1], ...go("c", [[230, 40], [90, 130], [320, 60], [60, 190]]) }]] });

SCENE("equilibrium", "Dynamic equilibrium", { bg: `<rect x="20" y="40" width="360" height="130" rx="16" stroke-width="4" style="fill:${wash(BG, 80)};stroke:${I}"/>` + L("M200 54V156", I, 2, 'stroke-dasharray="5 7"'),
 it: { ...many("a", 8, i => sq(P, 50 + i % 4 * 36, i < 4 ? 80 : 126, 1, 24)), ...many("b", 8, i => ball("", S, 222 + i % 4 * 36 + 12, i < 4 ? 80 : 126, 13, 0)), f: raw(Ar(0, 0, 70, 0, P, 6), 165, 196), r: raw(Ar(70, 0, 0, 0, S, 6), 165, 214, 0), l: say("reactants", 100, 28, 1, 13, P), l2: say("products", 300, 28, 1, 13, S), k: say("Same speed both ways", 324, 206, 0, 13), h: ion("add more reactant", Y, 84, 206, 0, 132) },
 st: [["<b>Start with only reactants,</b> in a sealed container.", {}],
 ["<b>They turn into products.</b>", { a0: [, , 0], a1: [, , 0], a4: [, , 0], b0: [, , 1], b1: [, , 1], b4: [, , 1] }],
 ["<b>Products start turning back.</b> At first this is slow, because there aren't many.", { r: [, , 1] }],
 ["<b>Both directions reach the same speed.</b> The amounts stop changing, but the reactions haven't stopped. This is dynamic equilibrium.", { k: [, , 1], a5: [, , 0], b5: [, , 1] }],
 ["<b>Now disturb it.</b> Add more reactant.", { h: [, , 1], k: [, , 0], a0: [, , 1], a1: [, , 1], a4: [, , 1] }],
 ["<b>It shifts to use up what you added,</b> and makes more product. It always works against the change.", { a0: [, , 0], a1: [, , 0], b2: [, , 1], b6: [, , 1], h: [, , 0] }]] });

SCENE("electrosteps", "Electrolysis of molten lead bromide", { bg: beaker(90, 90, 220, 136, 108, Y) + R(140, 50, 18, 140, I, 4) + R(242, 50, 18, 140, I, 4) + L("M149 50V24H188M212 24H251V50", I, 4) + L("M188 12V36M212 6V42", I, 5) + T(120, 60, "+", "middle", 24, 700, S) + T(280, 62, "−", "middle", 26, 700, P) + T(70, 82, "anode", "middle") + T(332, 82, "cathode", "middle"),
 it: { ...many("p", 3, i => ion("Pb²⁺", P, [180, 221, 180][i], [112, 140, 168][i])), ...many("b", 4, i => ion("Br⁻", S, [221, 180, 221, 200][i], [112, 140, 168, 200][i])), g: raw(F("M-14 -8H14V8H-14z", I) + lines("Pb", 11, BG), 290, 208, 0), ...many("q", 2, i => raw(`<circle r="12" style="fill:${wash(S, 45)};stroke:${S}" stroke-width="2.4"/>` + lines("Br₂", 10), 122, 160 - i * 26, 0)), ...many("e", 2, i => ion("e⁻", Y, 149, 40, 0, 24)), l: say("gains electrons|to make lead", 345, 28, 0, 12), l2: say("loses electrons|to make bromine", 55, 28, 0, 12) },
 st: [["<b>Lead bromide has been melted,</b> so its ions can move. If it were solid, they'd be stuck and nothing would happen.", {}],
 ["<b>Switch on.</b> Positive lead ions go to the negative electrode, the cathode.", { ...go("p", [[276, 130], [276, 160], [276, 190]]) }],
 ["<b>Negative bromide ions go to the positive electrode,</b> the anode.", go("b", [[122, 124], [122, 150], [122, 176], [122, 202]])],
 ["<b>At the cathode, lead ions gain electrons.</b> They turn into lead metal. Gaining electrons is reduction.", { p2: [, , 0], p1: [, , 0], g: [, , 1], l: [, , 1] }],
 ["<b>At the anode, bromide ions lose electrons.</b> They turn into bromine. Losing electrons is oxidation.", { b0: [, , 0], b1: [, , 0], b2: [, , 0], b3: [, , 0], ...go("q", [[122, 130], [122, 104]]), l2: [, , 1] }],
 ["<b>The electrons go round through the wire.</b> The compound has been split into its elements.", { e0: [170, 24, 1], e1: [232, 24, 1] }]] });

SCENE("displacesteps", "Displacement: zinc in copper sulfate", { bg: beaker(110, 40, 180, 186, 150),
 it: { z: raw(R(-24, -76, 48, 152, G, 6, `stroke="currentColor" stroke-width="3"`) + `<g transform="translate(0 -60)">${lines("zinc", 13)}</g>`, 200, 124), ...many("c", 4, i => ion("Cu²⁺", P, i % 2 ? 258 : 142, 110 + (i > 1 ? 60 : 0) + i % 2 * 20)), ...many("n", 4, i => ion("Zn²⁺", I, 200, 120 + i * 22, 0)), ...many("k", 6, i => raw(R(-9, -9, 18, 18, S, 5), i % 2 ? 226 : 174, 110 + Math.floor(i / 2) * 34, 0)), l: say("blue solution", 60, 160, 1, 12.5, P), l2: say("copper", 338, 120, 0, 13, S), l3: say("the blue fades", 60, 160, 0, 12.5) },
 st: [["<b>Zinc is put in copper sulfate solution.</b> Cu²⁺ ions make it blue.", {}],
 ["<b>Zinc is more reactive than copper.</b> Each zinc atom gives two electrons to a copper ion.", { ...go("c", [[166, 110], [234, 130], [166, 170], [234, 190]]) }],
 ["<b>The copper ions become copper metal</b> and coat the zinc.", { ...all("c", 4, 0), ...all("k", 6, 1), l2: [, , 1] }],
 ["<b>The zinc atoms become Zn²⁺</b> and go into the solution. They're colourless, so the blue fades.", { ...go("n", [[140, 120], [262, 110], [140, 180], [262, 180]]), l: [, , 0], l3: [, , 1] }],
 ["<b>Zinc lost electrons,</b> so it was oxidised. <b>Copper gained them,</b> so it was reduced.", {}]] });

SCENE("cellsteps", "How a cell makes electricity", { bg: beaker(30, 110, 130, 110, 80) + beaker(240, 110, 130, 110, 80) + L("M82 84V40H176M224 40H318V84", I, 4) + `<circle cx="200" cy="40" r="22" stroke-width="4" style="fill:${BG};stroke:${I}"/>` + T(200, 46, "V", "middle", 17) + L("M128 170V124Q128 104 148 104H252Q272 104 272 124V170", I, 16) + L("M128 170V124Q128 104 148 104H252Q272 104 272 124V170", wash(Y, 40), 10) + T(200, 94, "salt bridge", "middle", 12),
 it: { z: raw(R(-15, -52, 30, 104, G, 5, `stroke="currentColor" stroke-width="3"`) + lines("Zn", 13), 82, 134), c: raw(R(-15, -52, 30, 104, S, 5, `stroke="currentColor" stroke-width="3"`) + lines("Cu", 13, BG), 318, 134), ...many("n", 2, i => ion("Zn²⁺", I, 82, 170, 0)), ...many("u", 2, i => ion("Cu²⁺", P, 346, 168 + i * 28)), ...many("e", 3, i => ion("e⁻", Y, 82, 74, 0, 24)), a: say("oxidation", 82, 20, 0, 13), b: say("reduction", 320, 20, 0, 13), v: say("+1.10 V", 200, 150, 0, 18, S) },
 st: [["<b>Two metals, each in a solution of its own ions.</b> A wire and a salt bridge join them.", {}],
 ["<b>Zinc loses electrons more easily.</b> Atoms leave the metal as Zn²⁺.", { ...go("n", [[56, 180], [60, 204]]), a: [, , 1] }],
 ["<b>The electrons go round the wire</b> to the copper. That's the current.", go("e", [[120, 40], [262, 40], [318, 66]])],
 ["<b>Cu²⁺ ions take them</b> and become copper metal.", { u0: [318, 168, 0], b: [, , 1], e2: [318, 100, 0] }],
 ["<b>Ions move through the salt bridge</b> to keep both sides balanced. Without it, the current stops.", {}],
 ["<b>The voltmeter reads 1.10 V.</b> The further apart the metals are in reactivity, the bigger the voltage.", { v: [, , 1] }]] });

SCENE("distilsteps", "Fractional distillation of crude oil", { bg: `<rect x="130" y="14" width="110" height="212" rx="24" stroke-width="4" style="fill:${wash(BG, 70)};stroke:${I}"/>` + [66, 108, 150, 192].map(y => L(`M130 ${y}H168M202 ${y}H240`, I, 4)).join("") + T(92, 164, "hot", "end", 14, 700, S) + T(92, 34, "cool", "end", 14, 700, P) + Ar(40, 200, 124, 200, I, 5) + T(20, 188, "crude oil"),
 it: { ...["petrol", "kerosene", "diesel", "bitumen"].flatMap((n, i) => []).length ? {} : {}, ...many("s", 4, i => raw(R(-10, -5, 20, 10, Y, 5), 24 + i * 16, 210)), ...many("m", 4, i => raw(R(-17, -5, 34, 10, P, 5), 26 + i * 18, 222)), ...many("l", 3, i => raw(R(-26, -5, 52, 10, I, 5), 32 + i * 24, 234)), a: bx("petrol", Y, 312, 50, 90, 28, 0), b: bx("diesel", P, 312, 130, 90, 28, 0), c: bx("bitumen", I, 312, 212, 90, 28, 0), o: raw(Ar(244, 50, 262, 50) + Ar(244, 130, 262, 130) + Ar(244, 212, 262, 212), 0, 0, 0) },
 st: [["<b>Crude oil is a mixture of hydrocarbons:</b> short, medium and long chains.", {}],
 ["<b>It's heated until most of it is a gas,</b> and goes into the bottom of the column.", { ...go("s", [[160, 200], [180, 180], [206, 200], [190, 212]]), ...go("m", [[164, 180], [196, 168], [214, 186], [166, 214]]), ...go("l", [[186, 222], [180, 206], [190, 190]]) }],
 ["<b>The longest chains have the highest boiling points.</b> They condense first and stay at the bottom.", { ...go("l", [[160, 214], [208, 214], [184, 204]]) }],
 ["<b>Medium chains rise until it's cool enough,</b> and condense there.", go("m", [[154, 142], [216, 142], [154, 128], [216, 128]])],
 ["<b>The shortest chains go nearly to the top</b> before they condense.", go("s", [[150, 58], [172, 46], [198, 46], [220, 58]])],
 ["<b>Each level is run off separately.</b> Short chains burn well, so they're fuels. Long ones are used on roads.", { a: [, , 1], b: [, , 1], c: [, , 1], o: [, , 1] }]] });

SCENE("crackingsteps", "Cracking", { bg: "",
 it: { ...many("c", 8, i => ball("C", I, 60 + i * 40, 90, 15)), ...many("b", 7, i => raw(R(-10, -4, 20, 8, I, 3), 80 + i * 40, 90)), h: ion("heat + catalyst", Y, 200, 34, 0, 120), d: raw(R(-10, -8, 20, 5, S, 2) + R(-10, 3, 20, 5, S, 2), 0, 0, 0), l: say("a long alkane", 200, 140, 1, 13), a: say("alkane: a good fuel", 124, 160, 0, 13), k: say("alkene: has C=C,|used to make plastics", 306, 160, 0, 13, S) },
 st: [["<b>A long hydrocarbon.</b> There's plenty of it in crude oil, but not much demand.", { l: [, , 1] }],
 ["<b>Heat it and pass it over a catalyst.</b>", { h: [, , 1], l: [, , 0] }],
 ["<b>A carbon–carbon bond breaks.</b>", { b4: [, , 0], ...go("c", [[40, 90], [80, 90], [120, 90], [160, 90], [200, 90], [270, 90], [310, 90], [350, 90]]), ...go("b", [[60, 90], [100, 90], [140, 90], [180, 90], , [290, 90], [330, 90]]) }],
 ["<b>One piece ends up with a double bond.</b> There weren't enough hydrogens to go round.", { b5: [, , 0], d: [290, 90, 1], h: [, , 0] }],
 ["<b>You get a shorter alkane and an alkene.</b> Both are more useful than what you started with.", { a: [, , 1], k: [, , 1] }]] });

SCENE("polysteps", "Addition polymerisation", { bg: "",
 it: { ...Object.fromEntries([0, 1, 2].flatMap(i => [["a" + i, ball("C", I, 60 + i * 124, 110, 17)], ["b" + i, ball("C", I, 104 + i * 124, 110, 17)], ["d" + i, raw(R(-9, -9, 18, 5, S, 2) + R(-9, 4, 18, 5, S, 2), 82 + i * 124, 110)], ["s" + i, raw(R(-9, -4, 18, 8, I, 2), 82 + i * 124, 110, 0)]])), ...many("j", 4, i => raw(R(-23, -4, 46, 8, P, 2), 20 + i * 124, 110, 0)), h: raw([60, 104, 184, 228, 308, 352].map(x => L(`M${x} 91V74M${x} 129V146`, I, 4) + T(x, 68, "H", "middle", 14) + T(x, 162, "H", "middle", 14)).join(""), 0, 0), l: say("3 ethene monomers", 200, 28, 1, 15), l2: say("part of poly(ethene)", 200, 28, 0, 15), n: raw(L("M36 62H28V158H36M128 62H136V158H128", S, 4) + T(146, 170, "n", "middle", 18, 700, S), 0, 0, 0) },
 st: [["<b>Three ethene molecules.</b> Each has a double bond (red).", {}],
 ["<b>The double bonds open up.</b> One of the two bonds breaks.", { ...all("d", 3, 0), ...all("s", 3, 1) }],
 ["<b>Each carbon now has a spare bond,</b> so it joins to the next molecule.", { ...all("j", 4, 1), j3: [388, 110, 1], l: [, , 0], l2: [, , 1] }],
 ["<b>This happens thousands of times</b> and makes a very long chain. Nothing else is made.", {}],
 ["<b>To draw it, show one repeating unit</b> in brackets, with bonds going through them and an n.", { n: [, , 1] }]] });

SCENE("saltsteps", "Making a pure, dry salt", { bg: "",
 it: { b: raw(beaker(-60, -50, 120, 110, 74), 120, 130), ac: say("sulfuric acid", 120, 214, 1, 12.5), f: raw(F("M-56 -40H56L8 20V46H-8V20z", wash(G, 50), I), 290, 74, 0), ...many("p", 6, i => raw(R(-8, -8, 16, 16, I, 3), 80 + i * 16, 30, 0)), pl: say("copper oxide", 230, 40, 0, 12.5), e: raw(F("M-60 -14Q0 40 60 -14z", wash(P, 40), I), 290, 170, 0), fl: raw(F("M0 -20Q14 0 0 14Q-14 0 0 -20z", Y), 290, 214, 0), ...many("c", 5, i => raw(F("M0 -11L10 0L0 11L-10 0z", P), 250 + i * 20, 168, 0)), l: say("filter", 366, 74, 0, 13), l2: say("evaporate gently", 290, 130, 0, 12), l3: say("blue copper sulfate crystals", 290, 130, 0, 13, P) },
 st: [["<b>Warm some acid.</b> This makes the reaction faster.", {}],
 ["<b>Add copper oxide until no more will react.</b> The extra sits at the bottom. That means that all the acid has been used up.", { ...go("p", [[90, 172], [108, 176], [128, 174], [146, 172], [100, 164], [138, 162]]), pl: [, , 1] }],
 ["<b>Filter off the extra copper oxide.</b>", { f: [, , 1], l: [, , 1], ...go("p", [[276, 64], [290, 70], [304, 64], [284, 80], [298, 82], [290, 54]]), pl: [, , 0], e: [, , 1], b: [, , .3], ac: [, , .3] }],
 ["<b>Heat the solution gently</b> to evaporate about half of the water.", { fl: [, , 1], l2: [, , 1], f: [, , 0], l: [, , 0], ...all("p", 6, 0) }],
 ["<b>Leave it to cool.</b> Crystals form. Dry them with filter paper.", { fl: [, , 0], l2: [, , 0], ...go("c", [[256, 162], [274, 170], [292, 174], [310, 170], [326, 162]]), l3: [, , 1] }]] });

SCENE("chromatography", "Paper chromatography", { bg: L("M130 20V216Q130 228 142 228H258Q270 228 270 216V20", I, 4) + R(133, 200, 134, 26, wash(P, 35), 6) + `<rect x="160" y="20" width="80" height="196" stroke-width="2.4" style="fill:${BG};stroke:${I}"/>` + L("M160 188H240", I, 2) + T(122, 192, "pencil line", "end", 11.5),
 it: { w: raw(R(161, 60, 78, 140, wash(P, 22)) + L("M160 188H240", I, 2), 0, 0, 0), s: raw(L("M160 60H240", P, 3) + T(286, 64, "solvent front", "start", 11.5), 0, 0, 0), k: dot(I, 200, 188, 1, 8), a: dot(Y, 200, 188, 0, 8), b: dot(S, 200, 188, 0, 8), c: dot(P, 200, 188, 0, 8), r: raw(L("M252 188V96M246 188H258M246 96H258", S, 3) + T(286, 146, "9.2 cm", "start", 13, 700, S), 0, 0, 0), q: raw(L("M150 188V60M144 188H156M144 60H156", P, 3) + T(120, 130, "12.8 cm", "end", 13, 700, P), 0, 0, 0), f: say("Rf = 9.2 ÷ 12.8|= 0.72", 336, 200, 0, 11.5) },
 st: [["<b>A spot of ink goes on a pencil line.</b> The line is above the solvent, or the ink would wash off.", {}],
 ["<b>The solvent soaks up the paper</b> and carries the ink with it.", { w: [, , 1], s: [, , 1], k: [, , 0], a: [, 150, 1], b: [, 156, 1], c: [, 170, 1] }],
 ["<b>The colours separate.</b> The ones that dissolve better in the solvent go further.", { a: [, 72], b: [, 96], c: [, 150] }],
 ["<b>Three spots means the ink had three substances.</b> A pure one gives one spot.", {}],
 ["<b>Measure to work out the Rf value:</b> how far the spot went ÷ how far the solvent went.", { r: [, , 1], q: [, , 1], f: [, , 1] }]] });

SCENE("greenhouse", "The greenhouse effect", { bg: R(0, 196, 400, 44, N) + R(0, 96, 400, 24, wash(P, 25)) + T(392, 90, "atmosphere", "end", 11.5) + T(200, 224, "Earth", "middle", 15, 700, BG) + O(30, 24, 30, Y),
 it: { a: dra("M70 40L150 186", Y, 7), u1: dra("M190 186L214 30", S, 6), u2: dra("M260 186L276 122", S, 6), d2: dra("M276 100L330 184", S, 6), ...many("c", 8, i => ion("CO₂", I, 60 + i * 44, 108, i % 3 ? 0 : 1, 34)), l: say("short wavelength|goes through", 62, 162, 0, 12), l2: say("long wavelength (infrared)", 312, 30, 0, 12, S), l3: say("sent back|down", 366, 142, 0, 12) },
 st: [["<b>The Sun sends out short-wavelength radiation.</b> It passes through the atmosphere.", { a: [, , 1], l: [, , 1] }],
 ["<b>The ground absorbs it and warms up.</b> Then it gives out infrared, which has a longer wavelength.", { u1: [, , 1], l2: [, , 1], l: [, , 0] }],
 ["<b>Greenhouse gases absorb some of the infrared</b> and send it out again in all directions. Some comes back down.", { u2: [, , 1], d2: [, , 1], l3: [, , 1] }],
 ["<b>This keeps the Earth warm enough to live on.</b>", {}],
 ["<b>But burning fuel adds more CO₂.</b> More infrared is sent back, and the Earth gets warmer.", all("c", 8, 1)]] });

SCENE("buffersteps", "How a buffer works", { bg: beaker(40, 24, 320, 196, 168),
 it: { ...many("a", 4, i => ion("HA", P, 90 + i * 46, 100, 1, 34)), ...many("b", 4, i => ion("A⁻", G, 90 + i * 46, 160, 1, 34)), h: ion("H⁺", S, 330, 6, 0, 28), o: ion("OH⁻", Y, 330, 6, 0, 32), w: ion("H₂O", I, 320, 130, 0), l: say("lots of weak acid", 200, 74, 1, 12.5), l2: say("lots of its salt", 200, 190, 1, 12.5), ph: say("pH 4.7", 322, 200, 1, 18) },
 st: [["<b>A buffer has plenty of two things:</b> a weak acid (HA) and its salt, which gives A⁻.", {}],
 ["<b>Add some acid.</b> Here comes an H⁺.", { h: [320, 100, 1] }],
 ["<b>A⁻ mops it up</b> and becomes HA. The pH hardly moves.", { h: [250, 146, 0], b3: [, , 0], a3: [228, 130], l: [, 74] }],
 ["<b>Now add some alkali.</b> Here comes an OH⁻.", { o: [320, 100, 1] }],
 ["<b>HA gives it an H⁺,</b> which makes water and A⁻. The pH hardly moves again.", { o: [, , 0], w: [, , 1], a3: [, , 0], b3: [, , 1] }],
 ["<b>It works because there's a big store of both.</b> The ratio of HA to A⁻ barely changes.", { a3: [228, 100, 1], w: [, , 0] }]] });

SCENE("radicalsteps", "Free radical substitution", { bg: "",
 it: { c1: ball("Cl", P, 60, 110, 22), c2: ball("Cl", P, 104, 110, 22), uv: raw(L("M0 0L14 14L2 24L18 42", Y, 7) + `<g transform="translate(38 14)">${lines("UV", 15)}</g>`, 66, 20, 0), d1: dot(S, 60, 80, 0, 5), d2: dot(S, 126, 88, 0, 5), m: ball("CH₃", I, 250, 110, 26), h: ball("H", G, 292, 110, 17), dm: dot(S, 250, 74, 0, 5), x: ball("Cl", P, 330, 200, 22, 0), y: ball("Cl", P, 374, 200, 22, 0), t: say("Initiation", 200, 226, 0, 15), t2: say("Propagation", 200, 226, 0, 15), t3: say("Termination", 200, 226, 0, 15) },
 st: [["<b>Chlorine and methane.</b> In the dark, nothing happens.", {}],
 ["<b>Initiation.</b> UV light splits Cl₂. Each Cl keeps one electron (red dot). They're radicals, and very reactive.", { uv: [, , 1], c1: [40, 110], c2: [130, 110], d1: [40, 80, 1], d2: [130, 80, 1], t: [, , 1] }],
 ["<b>Propagation, step 1.</b> A chlorine radical takes an H from methane. Now methane is the radical.", { uv: [, , 0], t: [, , 0], t2: [, , 1], c2: [146, 60], h: [182, 60], d2: [, , 0], dm: [, , 1] }],
 ["<b>Propagation, step 2.</b> The CH₃ radical takes a Cl from another Cl₂. That makes a new Cl radical, so it all goes round again.", { x: [296, 110, 1], y: [360, 170, 1], dm: [360, 140, 1] }],
 ["<b>Termination.</b> Two radicals meet and pair up. That chain stops.", { t2: [, , 0], t3: [, , 1], c1: [330, 170], y: [372, 170], d1: [, , 0], dm: [, , 0] }]] });

SCENE("goldfoil", "Rutherford's gold foil experiment", { bg: T(200, 230, "gold foil", "middle"),
 it: { s: raw(R(-22, -16, 44, 32, I, 6) + lines("α", 18, BG), 34, 118), pl: raw([60, 118, 176].map(y => O(200, y, 28, wash(S, 40)) + [[-10, -8], [8, 10], [10, -10], [-8, 10]].map(([a, b]) => O(200 + a, y + b, 3.5, I)).join("")).join(""), 0, 0), nu: raw([60, 118, 176].map(y => `<circle cx="200" cy="${y}" r="28" fill="none" stroke-width="2.4" stroke-dasharray="5 6" style="stroke:${I}"/>` + O(200, y, 6, S)).join(""), 0, 0, 0), a: dra("M62 88H372", P, 5), b: dra("M62 148H372", P, 5), c: dra("M62 110H196L330 24", Y, 5), d: dra("M62 122H192L92 200", S, 5), l: say("most go straight through", 316, 172, 0, 12.5, P), l2: say("a few bend", 352, 46, 0, 12.5), l3: say("very few bounce back", 86, 218, 0, 12.5, S), m: say("plum pudding model", 200, 18, 1, 13), m2: say("nuclear model", 200, 18, 0, 13) },
 st: [["<b>People thought atoms were like a plum pudding:</b> a ball of positive charge with electrons dotted through it.", {}],
 ["<b>Rutherford's team fired alpha particles at gold foil.</b> Most went straight through. So atoms are mostly empty space.", { a: [, , 1], b: [, , 1], l: [, , 1] }],
 ["<b>A few bent.</b> Something positive was pushing them away.", { c: [, , 1], l2: [, , 1] }],
 ["<b>About 1 in 8000 bounced back.</b> It must have hit something tiny, heavy and positive.", { d: [, , 1], l3: [, , 1] }],
 ["<b>So the model changed.</b> The positive charge and nearly all the mass are in a tiny nucleus in the middle.", { pl: [, , 0], nu: [, , 1], m: [, , 0], m2: [, , 1] }]] });

SCENE("energyprofile", "Exothermic and endothermic", { bg: AX("progress of reaction", "energy"),
 it: { r: raw(L("M60 90H130", P, 6) + T(64, 82, "reactants"), 0, 0), h: drw("M130 90C170 90 176 40 206 40C240 40 240 160 290 160", S, 5), p: raw(L("M290 160H370", P, 6) + T(300, 180, "products"), 0, 0, 0), ea: raw(Ar(206, 90, 206, 44, I, 4) + L("M130 90H214", I, 2, 'stroke-dasharray="4 5"') + T(232, 44, "activation energy", "start", 12), 0, 0, 0), dh: raw(Ar(340, 92, 340, 154, Y, 5) + L("M214 90H350", I, 2, 'stroke-dasharray="4 5"') + T(348, 122, "energy", "start", 11.5) + T(348, 136, "out", "start", 11.5), 0, 0, 0), k: drw("M130 90C166 90 176 66 206 66C240 66 240 160 290 160", N, 5), kl: say("with a catalyst", 116, 58, 0, 12, N), h2: drw("M130 150C170 150 180 36 215 36C245 36 250 80 290 80", S, 5), din: raw(Ar(376, 150, 376, 88, P, 5) + L("M130 150H384", I, 2, `stroke-dasharray="4 5"`) + T(366, 130, "energy in", "end", 12), 0, 0, 0) },
 st: [["<b>The reactants have some energy</b> stored in their bonds.", {}],
 ["<b>They need a push to get started.</b> That's the activation energy, the height of the hill.", { h: [, , .5], ea: [, , 1] }],
 ["<b>The products end up lower.</b> They have less energy than the reactants had.", { h: [, , 1], p: [, , 1] }],
 ["<b>The difference is given out as heat.</b> The surroundings warm up: exothermic.", { dh: [, , 1] }],
 ["<b>A catalyst makes the hill lower.</b> The start and the finish don't change.", { k: [, , 1], kl: [, , 1] }],
 ["<b>If the products were higher than the reactants,</b> energy would be taken in. The surroundings would cool down: endothermic.", { h: [, , 0], k: [, , 0], kl: [, , 0], ea: [, , 0], dh: [, , 0], r: [0, 60], p: [0, -80], h2: [, , 1], din: [, , 1] }]] });

SCENE("tofsteps", "Time of flight mass spectrometer", { bg: `<rect x="10" y="70" width="380" height="90" rx="16" stroke-width="4" style="fill:${wash(BG, 80)};stroke:${I}"/>` + L("M110 74V156M170 74V156", I, 3) + ["ionise", "accelerate", "drift", "detect"].map((q, i) => T([60, 140, 260, 362][i], 60, q, "middle", 12.5)).join("") + R(368, 84, 12, 62, Y, 3),
 it: { a: ball("35", P, 60, 100, 13), b: ball("37", S, 60, 134, 16), ap: say("+", 78, 88, 0, 16), bp: say("+", 82, 120, 0, 16), e: say("same kinetic energy for both", 200, 190, 0, 14), g: raw(L("M120 228H380", I, 3) + L("M210 225V194", P, 7) + L("M270 225V214", S, 7) + T(210, 188, "35", "middle", 11.5) + T(270, 208, "37", "middle", 11.5), 0, 0, 0) },
 st: [["<b>Two isotopes of chlorine,</b> with masses 35 and 37.", {}],
 ["<b>Ionise.</b> Each atom loses an electron and becomes a 1+ ion.", { ap: [, , 1], bp: [, , 1] }],
 ["<b>Accelerate.</b> An electric field gives them all the same kinetic energy.", { a: [140, 100], b: [140, 134], ap: [158, 88], bp: [162, 120], e: [, , 1] }],
 ["<b>Drift.</b> With the same energy, the lighter one is faster. It pulls ahead.", { a: [310, 100], b: [240, 134], ap: [328, 88], bp: [262, 120], e: [, , 0] }],
 ["<b>Detect.</b> The lighter one arrives first. Each ion picks up an electron, and that makes a tiny current.", { a: [356, 100], ap: [, , 0], b: [290, 134], bp: [312, 120] }],
 ["<b>The spectrum shows a peak for each mass.</b> The height tells you how much there is.", { b: [354, 134], bp: [, , 0], g: [, , 1] }]] });

SCENE("complexcolour", "Why complexes are coloured", { bg: "",
 it: { c: ball("Cu²⁺", P, 90, 120, 24), ...many("l", 6, i => ball("", I, 90 + 150 * Math.cos(i * Math.PI / 3), 120 + 150 * Math.sin(i * Math.PI / 3), 10, 0)), ...many("d", 5, i => raw(R(-17, -4, 34, 8, I, 3), 210 + i * 40, 120)), e: dot(S, 210, 106, 1, 7), g: raw(Ar(0, 40, 0, -40, Y, 5) + `<g transform="translate(20 0)">${T(0, 5, "ΔE", "start", 15)}</g>`, 344, 116, 0), w: raw(["#d33", "#e90", "#dd2", "#4a4", "#47c", "#84b"].map((q, i) => R(150 + i * 17, 14, 17, 18, q)).join("") + T(262, 28, "white light in", "start", 12), 0, 0, 0), o: raw(["#4a4", "#47c", "#84b"].map((q, i) => R(200 + i * 17, 208, 17, 18, q)).join("") + T(262, 222, "the rest: it looks blue", "start", 12), 0, 0, 0), t: say("5 d orbitals", 290, 150, 1, 13) },
 st: [["<b>A copper(II) ion has five d orbitals.</b> At first they all have the same energy.", {}],
 ["<b>Six ligands come in and bond to it.</b>", go("l", [0, 1, 2, 3, 4, 5].map(i => [90 + 50 * Math.cos(i * Math.PI / 3), 120 + 50 * Math.sin(i * Math.PI / 3)]))],
 ["<b>They split the d orbitals into two levels.</b> The gap is ΔE.", { ...go("d", [[220, 160], [260, 160], [300, 160], [250, 80], [290, 80]]), e: [260, 146], g: [, , 1], t: [, 184] }],
 ["<b>White light hits it.</b> An electron absorbs just the right energy to jump the gap.", { w: [, , 1], e: [270, 66] }],
 ["<b>That colour is missing from the light that comes out.</b> You see what's left. Here red and orange are absorbed, so it looks blue.", { o: [, , 1] }]] });

SCENE("acidrain", "How acid rain forms", { bg: R(0, 206, 400, 34, N) + R(20, 146, 70, 60, I, 4) + R(32, 100, 16, 50, I, 3) + R(62, 112, 16, 40, I, 3) + F("M250 60Q236 30 270 28Q290 6 320 24Q356 16 356 46Q376 66 346 74H264Q244 76 250 60z", BG, I),
 it: { ...many("s", 3, i => ion("SO₂", Y, 46, 124, 0, 34)), l: say("fuel with sulfur in it", 72, 226, 1, 12, BG), o: ion("O₂", P, 200, 60, 0), ...many("a", 3, i => ion("H₂SO₄", S, 280 + i * 30, 50, 0, 50)), ...many("r", 6, i => raw(L("M4 -8L-4 8", S, 5), 262 + i * 18, 90, 0)), t: raw(L("M0 0V-40", I, 6) + F("M-22 -30L0 -80L22 -30z", N, I), 330, 206), t2: raw(L("M0 0V-54M0 -30L-14 -44M0 -36L14 -52", I, 5), 330, 206, 0), k: ion("limestone + water spray", P, 178, 126, 0, 160) },
 st: [["<b>Coal and oil contain a little sulfur.</b>", {}],
 ["<b>Burn them, and the sulfur burns too.</b> It makes sulfur dioxide.", go("s", [[60, 60], [96, 36], [130, 56]])],
 ["<b>In the clouds it reacts with oxygen and water</b> and becomes sulfuric acid.", { ...go("s", [[258, 48], [300, 40], [336, 54]], 0), o: [230, 90, 1], ...go("a", [[276, 50], [328, 50], ,]) }],
 ["<b>It falls as acid rain.</b> This kills trees and fish, and wears away limestone buildings.", { ...go("r", [[262, 110], [282, 130], [302, 116], [322, 110], [342, 126], [360, 112]]), o: [, , 0], t: [, , 0], t2: [, , 1] }],
 ["<b>To stop it,</b> take the sulfur out of the fuel first, or spray the waste gases with something alkaline.", { k: [, , 1], ...all("r", 6, 0), ...all("a", 3, 0), t: [, , 1], t2: [, , 0] }]] });

SCENE("habersteps", "The Haber process", { bg: `<rect x="130" y="40" width="140" height="84" rx="16" stroke-width="4" style="fill:${wash(G, 60)};stroke:${I}"/>` + T(200, 62, "reactor: iron catalyst", "middle", 11.5) + L("M270 82H320V150M250 190H200V124", I, 5),
 it: { n: ion("N₂", P, 30, 60), ...many("h", 3, i => ion("H₂", S, 30 + i * 32, 100)), l: say("from the air", 70, 38, 1, 11.5), l2: say("from natural gas", 64, 126, 1, 11.5), c: raw(`<rect x="-66" y="-32" width="132" height="64" rx="14" stroke-width="4" style="fill:${wash(P, 30)};stroke:${I}"/>` + `<g transform="translate(0 -18)">${lines("cooler", 12)}</g>`, 320, 186), ...many("a", 2, i => ion("NH₃", Y, 180 + i * 42, 84, 0)), t: bx("450 °C|200 atm", Y, 76, 186, 90, 46, 0), nn: ion("N₂", P, 180, 100, 0), hh: ion("H₂", S, 220, 100, 0) },
 st: [["<b>You need nitrogen and hydrogen.</b>", {}],
 ["<b>They go into the reactor</b> at a high pressure and 450 °C. Iron is the catalyst.", { n: [152, 92], ...go("h", [[184, 92], [216, 92], [248, 92]]), t: [, , 1] }],
 ["<b>Some of it turns into ammonia.</b> The reaction is reversible, so some is left over.", { n: [, , 0], ...all("h", 3, 0), ...all("a", 2, 1), nn: [152, 110, 1], hh: [248, 110, 1] }],
 ["<b>It's all cooled down.</b> Ammonia turns to liquid and is run off.", go("a", [[300, 196], [342, 196]])],
 ["<b>Leftover nitrogen and hydrogen go round again,</b> so nothing is wasted.", { nn: [226, 190], hh: [200, 148] }],
 ["<b>Why 450 °C?</b> Cooler would give more ammonia, but much too slowly. It's a compromise.", { t: [, , 1, 1.15] }]] });

SCENE("watersteps", "Making water safe to drink", { bg: [0, 1, 2, 3].map(i => `<rect x="${12 + i * 97}" y="70" width="86" height="100" rx="12" stroke-width="3.4" style="fill:${wash(P, 16)};stroke:${I}"/>`).join("") + ["screen", "settle", "filter", "sterilise"].map((q, i) => T(55 + i * 97, 60, q, "middle", 13)).join(""),
 it: { sc: raw([0, 1, 2, 3, 4].map(i => L(`M${64 + i * 8} 76V164`, I, 2.4)).join(""), 0, 0), sa: raw(R(207, 118, 84, 50, wash(Y, 60), 8) + T(249, 148, "sand", "middle", 11.5), 0, 0), w: raw(R(-16, -9, 32, 18, P, 9), 34, 100), ...many("b", 3, i => raw(R(-9, -5, 18, 10, N, 4), 28 + i * 8, 124 + i * 14)), ...many("d", 4, i => sq(I, 26 + i * 8, 90 + i * 6, 1, 7)), ...many("g", 4, i => dot(S, 40 + i * 5, 110 + i * 8, 1, 3.5)), c: ion("chlorine", Y, 346, 24, 0), l: say("microbes (red)", 346, 200, 0, 12), k: say("clean", 346, 200, 0, 14, P) },
 st: [["<b>Water from a river</b> has leaves, grit and microbes in it.", {}],
 ["<b>A screen catches the big things,</b> like leaves and sticks.", { w: [92, 100], ...go("d", [[98, 110], [102, 124], [92, 134], [104, 98]]), ...go("g", [[106, 140], [94, 116], [100, 90], [106, 130]]) }],
 ["<b>In a tank, grit sinks to the bottom.</b>", { w: [150, 100], ...go("d", [[130, 162], [144, 162], [158, 162], [172, 162]]), ...go("g", [[140, 120], [152, 130], [164, 112], [156, 142]]) }],
 ["<b>Sand and gravel filter out the small bits.</b>", { w: [248, 96], ...go("g", [[236, 106], [248, 110], [260, 104], [256, 92]]) }],
 ["<b>Microbes are too small to filter.</b> They go through.", { w: [340, 110], ...go("g", [[330, 130], [342, 140], [354, 128], [362, 146]]), l: [, , 1] }],
 ["<b>Chlorine, ozone or UV light kills them.</b> Now it's safe to drink. It's potable, not pure: it still has salts in it.", { c: [346, 90, 1], ...all("g", 4, 0), l: [, , 0], k: [, , 1] }]] });

SCENE("limiting", "Which reactant runs out first?", { bg: T(16, 24, "2Mg + O₂ → 2MgO", "start", 14),
 it: { ...many("m", 4, i => ball("Mg", S, 50 + i * 42, 80, 17)), ...many("o", 3, i => raw(`<circle cx="-10" r="13" style="fill:${P}"/><circle cx="10" r="13" style="fill:${P}"/>` + lines("O₂", 12, BG), 256 + i * 52, 80)), ...many("p", 4, i => raw(`<circle cx="-9" r="15" style="fill:${S}"/><circle cx="13" r="11" style="fill:${P}"/>`, 60 + i * 60, 180, 0)), l: say("magnesium: limiting", 124, 124, 0, 13, S), l2: say("oxygen: in excess", 312, 124, 0, 13, P), q: say("4 MgO, and 1 O₂ left over", 200, 222, 0, 14) },
 st: [["<b>4 magnesium atoms and 3 oxygen molecules.</b> Each O₂ needs 2 Mg.", {}],
 ["<b>The first O₂ takes 2 magnesiums.</b>", { m0: [51, 180, 0], m1: [111, 180, 0], o0: [80, 180, 0], p0: [, , 1], p1: [, , 1] }],
 ["<b>The second takes the other 2.</b>", { m2: [171, 180, 0], m3: [231, 180, 0], o1: [200, 180, 0], p2: [, , 1], p3: [, , 1] }],
 ["<b>There's no magnesium left, so it stops.</b> Magnesium is the limiting reactant. Oxygen is in excess.", { l: [, , 1], l2: [, , 1] }],
 ["<b>The limiting reactant decides how much you make.</b> Adding more oxygen wouldn't help.", { q: [, , 1] }]] });

SCENE("alkali", "Group 1 metals in water", { bg: R(20, 130, 360, 96, wash(P, 24), 14) + L("M20 96V214Q20 226 32 226H368Q380 226 380 214V96", I, 4),
 it: { m: ball("Na", S, 90, 122, 18), k: ball("K", S, 90, 122, 20, 0), ...many("h", 6, i => raw(`<circle r="7" stroke-width="2.6" style="fill:${BG};stroke:${I}"/>`, 200, 120, 0)), f: raw(F("M0 -34Q18 -8 0 8Q-18 -8 0 -34z", "#8a6fc0"), 200, 96, 0), ...many("o", 4, i => ion("OH⁻", "#7a4fa3", 200, 160, 0, 36)), l: say("fizzing: hydrogen", 210, 48, 0, 13), l2: say("indicator goes purple: alkali", 200, 208, 0, 13), l3: say("lilac flame", 296, 60, 0, 13), e: raw(lines("Li, then Na, then K: more reactive", 14), 200, 28, 0) },
 st: [["<b>Drop a small piece of sodium in water.</b> It floats.", {}],
 ["<b>It fizzes and shoots across the surface.</b> The bubbles are hydrogen.", { m: [260, 120], ...go("h", [[230, 104], [216, 90], [246, 88], [202, 108], [232, 74], [262, 84]]), l: [, , 1] }],
 ["<b>The water becomes alkaline,</b> because it makes sodium hydroxide.", { ...go("o", [[120, 170], [180, 180], [250, 168], [316, 180]]), l2: [, , 1] }],
 ["<b>Try potassium.</b> It reacts so fast that the hydrogen catches fire.", { m: [, , 0], ...all("h", 6, 0), l: [, , 0], k: [200, 122, 1], f: [, , 1], l3: [, , 1] }],
 ["<b>Why does it get more violent going down the group?</b> The outer electron is further from the nucleus, so it's lost more easily.", { e: [, , 1] }]] });
})();
