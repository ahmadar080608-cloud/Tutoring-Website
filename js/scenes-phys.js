/* Physics scenes. */
(function(){
const { S, P, I, G, BG, Y, N, DK, wash, lines, ion, bx, raw, dot, sq, ball, drw, dra, T, R, O, L, F, Ar, AX, many, go, all, say } = SCN;
const lamp = (x, y) => `<circle cx="${x}" cy="${y}" r="17" stroke-width="4" style="fill:${BG};stroke:${I}"/>` + L(`M${x - 12} ${y - 12}L${x + 12} ${y + 12}M${x + 12} ${y - 12}L${x - 12} ${y + 12}`, I, 3), cell = (x, y) => R(x - 9, y - 16, 18, 32, "var(--s-bg)") + L(`M${x - 6} ${y - 20}V${y + 20}`, I, 3) + L(`M${x + 6} ${y - 10}V${y + 10}`, I, 7), wv = (x0, y, n, w, a) => { let d = `M${x0} ${y}`; for (let i = 0; i < n; i++) d += `q${w / 4} ${-a} ${w / 2} 0t${w / 2} 0`; return d; };

SCENE("circuitsteps", "Series and parallel", { bg: L("M40 50H170V190H40z", I, 5) + cell(105, 50) + lamp(105, 190) + L("M230 50H360V190H230z", I, 5) + cell(295, 50) + lamp(295, 190) + T(105, 20, "series", "middle", 14) + T(295, 20, "parallel", "middle", 14),
 it: { b1: raw(lamp(170, 120), 0, 0, 0), b2: raw(L("M230 122H360", I, 5) + lamp(295, 122), 0, 0, 0), ...many("e", 4, i => ion("e⁻", Y, [70, 40, 70, 140][i], [50, 120, 190, 190][i], 1, 22)), ...many("f", 4, i => ion("e⁻", Y, [260, 230, 250, 340][i], [50, 90, 190, 190][i], 1, 22)), v1: ion("3 V", S, 170, 88, 0, 34), v2: ion("3 V", S, 105, 160, 0, 34), v3: ion("6 V", S, 330, 98, 0, 34), v4: ion("6 V", S, 338, 164, 0, 34), l1: say("same current|everywhere", 105, 112, 0, 12.5), l2: say("current splits", 295, 90, 0, 12.5), x: say("one breaks: all go out", 105, 228, 0, 12), y: say("the other stays on", 295, 228, 0, 12) },
 st: [["<b>Two circuits, each with a 6 V battery and one lamp.</b>", {}],
 ["<b>Add a second lamp to each.</b> On the left it's in the same loop. On the right it gets its own branch.", { b1: [, , 1], b2: [, , 1] }],
 ["<b>In series there's only one path.</b> The current is the same all the way round.", { l1: [, , 1], ...go("e", [[40, 90], [60, 190], [150, 190], [150, 50]]) }],
 ["<b>In parallel the current splits</b> between the branches, then joins up again.", { l2: [, , 1], ...go("f", [[230, 90], [256, 122], [250, 190], [334, 190]]) }],
 ["<b>In series the voltage is shared.</b> The two lamps get 3 V each.", { v1: [, , 1], v2: [, , 1], l1: [105, 100] }],
 ["<b>In parallel every branch gets the full 6 V,</b> so the lamps are brighter.", { v3: [, , 1], v4: [, , 1], l2: [, , 0] }],
 ["<b>That's why houses are wired in parallel.</b> If one lamp breaks, the rest still work.", { x: [, , 1], y: [, , 1], l1: [, , 0] }]] });

SCENE("gridsteps", "How electricity gets to your house", { bg: L("M66 120H340", I, 5) + R(14, 90, 60, 60, I, 6) + T(44, 124, "power", "middle", 11.5, 700, BG) + T(44, 138, "station", "middle", 11.5, 700, BG) + L("M200 170L186 206M200 170L214 206M186 120L200 80L214 120M200 80V206M176 104H224", I, 4) + R(330, 110, 50, 44, wash(Y, 60), 4) + F("M322 112L355 82L388 112z", S, I) + T(355, 138, "home", "middle", 11.5),
 it: { a: bx("step-up", P, 120, 120, 64, 34, 0, 12), b: bx("step-down", P, 280, 120, 74, 34, 0, 12), v1: ion("25 kV", S, 90, 70, 0, 50), v2: ion("400 kV", S, 200, 54, 0, 60), v3: ion("230 V", S, 312, 70, 0, 50), i: raw(R(-34, -4, 68, 8, Y, 4), 200, 120, 0), h: raw([-20, 0, 20].map(x => L(`M${x} 0q6 -8 0 -16t0 -16`, S, 4)).join(""), 160, 104, 0), l: say("big current: wires get hot", 200, 226, 0, 12.5, S), k: say("small current: little heat wasted", 200, 226, 0, 12.5) },
 st: [["<b>A power station makes electricity.</b> It has to travel a long way to your house.", {}],
 ["<b>A big current makes the wires hot,</b> and that wastes energy.", { h: [, , 1], l: [, , 1], v1: [, , 1] }],
 ["<b>So a step-up transformer raises the voltage</b> to about 400 kV.", { a: [, , 1], v2: [, , 1] }],
 ["<b>For the same power, a higher voltage means a smaller current.</b> The wires lose much less heat.", { h: [, , 0], l: [, , 0], k: [, , 1] }],
 ["<b>400 kV would be deadly in a house.</b> A step-down transformer brings it to 230 V.", { b: [, , 1], v3: [, , 1] }]] });

SCENE("staticsteps", "Static electricity", { bg: "",
 it: { b: raw(`<ellipse rx="56" ry="66" stroke-width="4" style="fill:${wash(S, 40)};stroke:${I}"/>` + F("M-8 64L8 64L0 74z", I), 110, 110), j: bx("wool jumper", P, 300, 110, 120, 130), w: bx("", I, 350, 110, 60, 200, 0), wl: say("wall", 350, 230, 0, 13), ...many("p", 5, i => ion("+", S, 262 + i % 3 * 38, i < 3 ? 62 : 134, 1, 24)), ...many("e", 5, i => ion("−", Y, 262 + i % 3 * 38, i < 3 ? 86 : 158, 1, 24)), ...many("q", 3, i => ion("−", Y, 340, 70 + i * 40, 0, 24)), ...many("r", 3, i => ion("+", S, 332, 70 + i * 40, 0, 24)), k: say("negative", 110, 206, 0, 14), l: say("positive", 300, 206, 0, 14) },
 st: [["<b>A balloon and a wool jumper.</b> Both have equal + and −, so they're neutral. (Only the jumper's charges are shown.)", {}],
 ["<b>Rub them together.</b> Friction moves electrons from the wool to the balloon.", { b: [190, 110], ...go("e", [[164, 84], [186, 106], [164, 130]]) }],
 ["<b>The balloon has extra electrons, so it's negative.</b> The wool has lost them, so it's positive.", { b: [110, 110], ...go("e", [[90, 84], [116, 106], [92, 130]]), k: [, , 1], l: [, , 1] }],
 ["<b>Only electrons move.</b> The positive charges never do.", {}],
 ["<b>Hold it near a wall.</b> It pushes the wall's electrons away, so the surface is left positive.", { j: [, , 0], ...all("p", 5, 0), e3: [, , 0], e4: [, , 0], l: [, , 0], w: [, , 1], wl: [, , 1], ...go("r", [[332, 70], [332, 110], [332, 150]]), ...go("q", [[366, 70], [366, 110], [366, 150]]) }],
 ["<b>Opposite charges attract,</b> so the balloon sticks.", { b: [262, 110], ...go("e", [[284, 84], [300, 106], [284, 130]]), k: [262, 206, 0] }]] });

SCENE("penetration", "What stops each type of radiation", { bg: [["paper", 150, 6, Y], ["aluminium", 235, 14, P], ["lead", 322, 34, I]].map(([t, x, w, c]) => R(x - w / 2, 30, w, 176, c, 3) + T(x, 224, t, "middle", 12.5)).join("") + [60, 118, 176].map(y => R(8, y - 18, 44, 36, G, 6)).join(""),
 it: { a: dra("M54 60H140", S, 6), b: dra("M54 118H222", S, 5), c: dra("M54 176H300", S, 4), d: dra("M344 176H390", S, 2), la: say("α", 30, 60, 1, 20), lb: say("β", 30, 118, 1, 20), lc: say("γ", 30, 176, 1, 20), ka: say("helium nucleus:|big and slow", 92, 26, 0, 11.5), kb: say("electron", 96, 100, 0, 11.5), kc: say("wave", 96, 158, 0, 11.5) },
 st: [["<b>Three sources, three barriers.</b> Which radiation gets through what?", {}],
 ["<b>Alpha is stopped by a sheet of paper.</b> It's big and has a 2+ charge, so it runs into things quickly.", { a: [, , 1], ka: [, , 1] }],
 ["<b>Beta goes through paper,</b> but a few millimetres of aluminium stops it.", { b: [, , 1], kb: [, , 1] }],
 ["<b>Gamma goes through both.</b> You need thick lead or concrete, and even then a little gets through.", { c: [, , 1], d: [, , 1], kc: [, , 1] }],
 ["<b>The order for ionising is the opposite way round.</b> Alpha ionises the most, gamma the least.", {}]] });

SCENE("photoelectric", "The photoelectric effect", { bg: R(0, 160, 400, 80, G) + T(392, 226, "zinc", "end", 15) ,
 it: { ...many("e", 6, i => ion("e⁻", P, 50 + i * 56, 180, 1, 26)), r: raw(L(wv(-60, 0, 3, 40, 16), S, 5), 120, 90, 0), r2: raw(L(wv(-60, 0, 3, 40, 16), S, 5), 220, 70, 0), v: raw(L(wv(-60, 0, 6, 20, 16), "#7a4fa3", 5), 150, 90, 0), v2: raw(L(wv(-60, 0, 6, 20, 16), "#7a4fa3", 5), 260, 80, 0), lr: say("red light: low frequency", 200, 30, 0, 14, S), lv: say("ultraviolet: high frequency", 200, 30, 0, 14, "#7a4fa3"), n: say("nothing, however bright", 200, 130, 0, 13), q: say("hf = φ + ½mv²", 200, 130, 0, 17) },
 st: [["<b>A metal has electrons near its surface.</b> They're held in, and need some energy to escape.", {}],
 ["<b>Shine red light on it.</b> Each photon has too little energy, so nothing comes out.", { r: [, , 1], lr: [, , 1], n: [, , 1] }],
 ["<b>Make it brighter.</b> That's more photons, but each one is still too weak. Still nothing.", { r2: [, , 1] }],
 ["<b>Now use ultraviolet.</b> The frequency is higher, so each photon has more energy.", { r: [, , 0], r2: [, , 0], lr: [, , 0], n: [, , 0], v: [, , 1], lv: [, , 1] }],
 ["<b>One photon gives all of its energy to one electron,</b> and the electron escapes straight away.", { v: [160, 150, 0], e2: [250, 84] }],
 ["<b>Part of the energy gets it out</b> (the work function, φ). The rest is its kinetic energy.", { q: [, , 1] }],
 ["<b>Brighter UV means more electrons per second,</b> but each has the same maximum energy.", { v2: [, , 0], e4: [330, 80], q: [160, 130] }]] });

SCENE("levelsteps", "Electrons and energy levels", { bg: [[200, "n = 1"], [110, "n = 2"], [60, "n = 3"]].map(([y, t]) => L(`M90 ${y}H290`, I, 6) + T(80, y + 5, t, "end", 14)).join("") + Ar(320, 210, 320, 40, I, 4) + T(330, 120, "energy", "start", 13),
 it: { e: ion("e⁻", S, 190, 200, 1, 28), p: raw(L(wv(-40, 0, 4, 20, 13), P, 5), 46, 150, 0), q: raw(L(wv(-40, 0, 4, 20, 13), P, 5), 240, 150, 0), q2: raw(L(wv(-40, 0, 2, 40, 13), S, 5), 250, 84, 0), n: say("photon in", 48, 178, 0, 12), o: say("photon out", 258, 178, 0, 12) },
 st: [["<b>An electron in an atom can only have certain energies.</b> It can't be in between.", {}],
 ["<b>A photon arrives</b> with exactly the energy of the gap.", { p: [, , 1], n: [, , 1] }],
 ["<b>The electron absorbs it and jumps up.</b> The photon is gone.", { p: [180, 160, 0], n: [, , 0], e: [190, 110] }],
 ["<b>It doesn't stay up for long.</b> It drops back and gives the energy out as a photon.", { e: [190, 200], q: [264, 150, 1], o: [, , 1] }],
 ["<b>A big drop gives a high-frequency photon.</b> A small drop gives a lower one. So each element has its own set of colours.", { e: [190, 110], q: [, , 0], o: [, , 0], q2: [, , 1] }]] });

SCENE("lenssteps", "How a converging lens makes an image", { bg: L("M0 130H400", I, 2) + `<path d="M200 40Q228 130 200 220Q172 130 200 40z" stroke-width="4" style="fill:${wash(P, 35)};stroke:${I}"/>` + O(270, 130, 5, I) + T(270, 150, "F", "middle", 13) + O(130, 130, 5, I) + T(130, 150, "F", "middle", 13),
 it: { o: raw(Ar(60, 130, 60, 80, P, 7) + T(60, 150, "object", "middle", 13), 0, 0), a: drw("M60 80H200L340 180", S, 4), b: drw("M60 80L340 180", Y, 4), i: raw(Ar(340, 130, 340, 178, P, 7) + T(340, 120, "image", "middle", 13), 0, 0, 0), k: say("real, upside down", 334, 216, 0, 13) },
 st: [["<b>An object in front of a converging lens.</b> F marks the focal point on each side.", {}],
 ["<b>Ray 1 goes in parallel,</b> then bends through the focal point.", { a: [, , 1] }],
 ["<b>Ray 2 goes straight through the middle.</b> It doesn't bend.", { b: [, , 1] }],
 ["<b>Where they cross is the top of the image.</b>", { i: [, , 1] }],
 ["<b>The image is upside down, and real,</b> because the rays actually meet there. You could show it on a screen.", { k: [, , 1] }]] });

SCENE("refraction", "Why light bends", { bg: R(0, 120, 400, 120, wash(P, 35)) + T(12, 24, "air: fast", "start", 14) + T(12, 226, "glass: slow", "start", 14) + L("M0 120H400", I, 4),
 it: { n: raw(L("M200 20V220", I, 2.4, 'stroke-dasharray="6 7"') + T(206, 32, "normal", "start", 12), 0, 0, 0), a: dra("M90 20L200 120", S, 6), g: drw("M200 120L310 220", S, 2), b: dra("M200 120L262 224", S, 6), la: say("big angle", 156, 56, 0, 12), lb: say("smaller angle", 262, 164, 0, 12) , sp: say("slows down, so it bends|towards the normal", 302, 64, 0, 12.5) },
 st: [["<b>Light travels more slowly in glass</b> than in air.", {}],
 ["<b>A ray reaches the glass at an angle.</b> Draw a normal, at 90° to the surface.", { a: [, , 1], n: [, , 1] }],
 ["<b>One edge of the ray gets there first,</b> so it slows down first. That turns the ray, like a car hitting mud with one wheel.", { g: [, , .5] }],
 ["<b>So it bends towards the normal.</b> The thin line is where it would have gone.", { b: [, , 1], g: [, , 1], sp: [, , 1] }],
 ["<b>Going back into air it speeds up,</b> and bends away from the normal.", {}]] });

SCENE("starlife", "The life of a star", { bg: L("M40 120H130M130 120L190 66H380M130 120L190 180H380", wash(I, 30), 4),
 it: { a: raw(O(0, 0, 22, wash(P, 45)) + O(-14, 8, 14, wash(P, 45)) + O(14, 8, 15, wash(P, 45)), 34, 118), b: raw(O(0, 0, 18, Y), 118, 120, 0), r: raw(O(0, 0, 30, S), 210, 66, 0), w: raw(`<circle r="9" stroke-width="3" style="fill:${BG};stroke:${I}"/>`, 286, 66, 0), k: raw(O(0, 0, 10, I), 362, 66, 0), s: raw(O(0, 0, 40, S), 206, 180, 0), n: raw(F("M0 -34L9 -11L32 -14L15 3L26 25L3 14L-14 32L-13 8L-35 0L-13 -9L-16 -31L0 -17z", Y, I), 292, 180, 0), h: raw(O(-14, 0, 6, P) + O(12, 0, 15, I), 362, 180, 0), la: say("nebula", 34, 158, 1, 12), lb: say("main sequence", 118, 156, 0, 12), lr: say("red giant", 210, 24, 0, 12), lw: say("white dwarf", 278, 44, 0, 12), lk: say("black dwarf", 360, 44, 0, 12), ls: say("red supergiant", 206, 232, 0, 12), ln: say("supernova", 292, 232, 0, 12), lh: say("neutron star|or black hole", 360, 219, 0, 11.5), m1: say("like our Sun", 112, 66, 0, 12), m2: say("much bigger", 112, 186, 0, 12) },
 st: [["<b>Every star starts as a cloud of dust and gas.</b> Gravity pulls it together, and it gets hotter.", {}],
 ["<b>When it's hot enough, hydrogen fuses into helium.</b> It's now a main sequence star, and it stays like this for billions of years.", { b: [, , 1], lb: [, , 1] }],
 ["<b>What's next depends on its size.</b> A star like the Sun swells into a red giant when its hydrogen runs out.", { r: [, , 1], lr: [, , 1], m1: [, , 1] }],
 ["<b>Its outer layers drift away.</b> What's left is a white dwarf, which slowly cools and goes dark.", { w: [, , 1], lw: [, , 1], k: [, , 1], lk: [, , 1] }],
 ["<b>A much bigger star becomes a red supergiant.</b>", { s: [, , 1], ls: [, , 1], m2: [, , 1] }],
 ["<b>Then it explodes: a supernova.</b> This is where elements heavier than iron are made.", { n: [, , 1], ln: [, , 1] }],
 ["<b>It leaves a neutron star.</b> If the star was really massive, it leaves a black hole.", { h: [, , 1], lh: [, , 1] }]] });

SCENE("redshiftsteps", "Red-shift and the Big Bang", { bg: O(40, 120, 13, P) + T(40, 154, "us", "middle", 13),
 it: { ...many("g", 3, i => raw(`<ellipse rx="22" ry="11" transform="rotate(-20)" style="fill:${wash(Y, 60)}"/>` + L("M-24 9Q-20 -10 0 -3Q8 2 2 5M24 -9Q20 10 0 3Q-8 -2 -2 -5", I, 3.4), [110, 170, 230][i], [60, 180, 110][i])), s: raw(["#84b", "#47c", "#4a4", "#dd2", "#e90", "#d33"].map((q, i) => R(110 + i * 38, 208, 38, 22, q)).join(""), 0, 0, 0), l: raw(R(176, 206, 5, 26, I) + R(214, 206, 5, 26, I), 0, 0, 0), ...many("a", 3, i => raw(Ar(0, 0, [22, 40, 66][i], 0, S, 5), [170, 240, 300][i], [60, 180, 110][i], 0)), k: say("further = faster", 300, 40, 0, 14, S) },
 st: [["<b>Look at three galaxies</b> at different distances from us.", {}],
 ["<b>Split up their light.</b> There are dark lines where elements have absorbed some of it.", { s: [, , 1], l: [, , 1], g1: [, 160], a1: [, 160] }],
 ["<b>The lines are further towards the red than they should be.</b> The waves have been stretched.", { l: [44] }],
 ["<b>So the galaxies are moving away from us.</b>", { ...all("a", 3, 1), ...go("g", [[134, 60], [204, 160], [264, 110]], 1) }],
 ["<b>The further away they are, the faster they're going.</b> Space itself is expanding.", { k: [, , 1] }],
 ["<b>Run it backwards and everything was once in one place.</b> That's evidence for the Big Bang.", { ...all("a", 3, 0), k: [, , 0], ...go("g", [[76, 96], [80, 138], [92, 116]]) }]] });

SCENE("chainreaction", "Nuclear fission", { bg: "",
 it: { u: ball("U", P, 110, 120, 30), n: ball("n", Y, 24, 120, 11), k1: ball("Kr", S, 110, 120, 19, 0), k2: ball("Ba", S, 110, 120, 22, 0), ...many("m", 3, i => ball("n", Y, 110, 120, 11, 0)), u1: ball("U", P, 270, 50, 26), u2: ball("U", P, 270, 190, 26), ...many("q", 6, i => ball("n", Y, 270, i < 3 ? 50 : 190, 11, 0)), h: say("+ lots of energy", 110, 24, 0, 14, S), c: raw(R(-9, -90, 18, 180, I, 5), 200, 120, 0), cl: say("control rod absorbs neutrons", 200, 228, 0, 13), b1: ball("Kr", S, 270, 50, 17, 0), b2: ball("Kr", S, 270, 190, 17, 0), c1: ball("Ba", S, 270, 50, 19, 0), c2: ball("Ba", S, 270, 190, 19, 0) },
 st: [["<b>A slow neutron heads for a uranium-235 nucleus.</b>", {}],
 ["<b>The nucleus absorbs it</b> and becomes unstable.", { n: [110, 120, 0], u: [, , 1, 1.15] }],
 ["<b>It splits into two smaller nuclei,</b> and gives out energy and two or three neutrons.", { u: [, , 0], k1: [80, 74, 1], k2: [84, 170, 1], ...go("m", [[156, 90], [160, 120], [156, 150]], 1), h: [, , 1] }],
 ["<b>Those neutrons hit more uranium.</b>", { m0: [250, 60, 0], m2: [250, 180, 0], m1: [230, 120] }],
 ["<b>Each of those splits too.</b> This is a chain reaction, and it grows very fast.", { u1: [, , 0], u2: [, , 0], b1: [250, 32, 1], c1: [272, 78, 1], b2: [250, 160, 1], c2: [272, 204, 1], ...go("q", [[330, 30], [346, 54], [330, 80], [330, 160], [346, 186], [330, 212]], 1) }],
 ["<b>In a reactor, control rods soak up the spare neutrons.</b> That keeps the reaction steady.", { c: [, , 1], cl: [, , 1], m1: [200, 120, 0] }]] });

SCENE("heatingcurve", "What happens when you heat ice", { bg: AX("time", "temperature") + L("M40 140H390M40 74H390", wash(I, 35), 2, 'stroke-dasharray="5 6"') + T(384, 134, "0 °C", "end", 11.5) + T(66, 68, "100 °C", "start", 11.5),
 it: { a: drw("M54 174L92 140", P, 6), b: drw("M92 140H160", S, 6), c: drw("M160 140L226 74", P, 6), d: drw("M226 74H326", S, 6), e: drw("M326 74L366 34", P, 6), la: say("solid", 84, 176, 0, 13), lb: say("melting", 126, 122, 0, 13, S), lc: say("liquid", 226, 116, 0, 13), ld: say("boiling", 276, 58, 0, 13, S), le: say("gas", 374, 58, 0, 13) },
 st: [["<b>Start with ice below 0 °C.</b>", {}],
 ["<b>Heat it, and the temperature goes up.</b> The particles vibrate more.", { a: [, , 1], la: [, , 1] }],
 ["<b>At 0 °C it stops rising,</b> even though you're still heating it. The energy is breaking bonds, so the ice melts.", { b: [, , 1], lb: [, , 1] }],
 ["<b>Once it's all water, the temperature goes up again.</b>", { c: [, , 1], lc: [, , 1] }],
 ["<b>At 100 °C it goes flat again.</b> It takes longer this time, because the particles have to separate completely.", { d: [, , 1], ld: [, , 1] }],
 ["<b>Now it's all steam,</b> and the temperature can rise again.", { e: [, , 1], le: [, , 1] }]] });

SCENE("induction", "Making electricity with a magnet", { bg: [0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="${190 + i * 20}" cy="110" rx="12" ry="44" fill="none" stroke-width="5" style="stroke:${Y}"/>`).join("") + L("M190 154V206H210M290 154V206H270", I, 4) + `<circle cx="240" cy="200" r="28" stroke-width="4" style="fill:${BG};stroke:${I}"/>`,
 it: { m: raw(R(-60, -18, 60, 36, S, 4) + R(0, -18, 60, 36, P, 4) + `<g transform="translate(-30 0)">${lines("S", 16, BG)}</g><g transform="translate(30 0)">${lines("N", 16, BG)}</g>`, 70, 110), n: raw(L("M0 10V-16", S, 5), 240, 204), nl: raw(L("M0 10L-18 -8", S, 5), 240, 204, 0), nr: raw(L("M0 10L18 -8", S, 5), 240, 204, 0), a: raw(Ar(0, 0, 50, 0, I, 5), 90, 72, 0), b: raw(Ar(50, 0, 0, 0, I, 5), 90, 72, 0), l: say("not moving: no voltage", 98, 200, 0, 12.5), k: say("faster, stronger magnet|or more turns: bigger voltage", 94, 196, 0, 12) },
 st: [["<b>A magnet, a coil of wire and a voltmeter.</b> Nothing is moving, so it reads zero.", {}],
 ["<b>Push the magnet in.</b> The field through the coil changes, and that makes a voltage.", { m: [200, 110], a: [, , 1], n: [, , 0], nr: [, , 1] }],
 ["<b>Stop.</b> The magnet is inside the coil, but nothing is changing. The voltage goes back to zero.", { a: [, , 0], n: [, , 1], nr: [, , 0], l: [, , 1] }],
 ["<b>Pull it out.</b> There's a voltage again, but the other way round.", { m: [70, 110], b: [, , 1], n: [, , 0], nl: [, , 1], l: [, , 0] }],
 ["<b>To get a bigger voltage,</b> move it faster, use a stronger magnet, or add more turns.", { b: [, , 0], n: [, , 1], nl: [, , 0], k: [, , 1] }]] });

SCENE("transformer", "How a transformer works", { bg: `<path d="M110 50H290V190H110zM150 88V152H250V88z" fill-rule="evenodd" stroke-width="3" style="fill:${G};stroke:${I}"/>` + [0, 1, 2].map(i => L(`M102 ${98 + i * 22}H158`, S, 8)).join("") + [0, 1, 2, 3, 4, 5].map(i => L(`M242 ${92 + i * 11.4}H298`, P, 6)).join("") + L("M102 98H40M102 142H40", S, 4) + L("M298 92H360M298 149H360", P, 4) + T(200, 212, "iron core", "middle", 12.5),
 it: { a: raw(L(wv(-22, 0, 1, 44, 24), S, 5), 40, 120, 0), f: raw(Ar(140, 70, 260, 70, I, 5) + Ar(260, 171, 140, 171, I, 5), 0, 0, 0), b: raw(L(wv(-22, 0, 1, 44, 46), P, 5), 360, 120, 0), la: say("a.c. in", 40, 76, 0, 13, S), lb: say("a.c. out", 360, 72, 0, 13, P), n1: say("3 turns", 60, 176, 0, 13, S), n2: say("6 turns", 346, 176, 0, 13, P), q: say("twice the turns, twice the voltage", 200, 28, 0, 13.5) },
 st: [["<b>Two coils on one iron core.</b> They aren't joined by any wire.", {}],
 ["<b>Alternating current goes through the first coil.</b> It keeps changing direction.", { a: [, , 1], la: [, , 1] }],
 ["<b>That makes a magnetic field in the iron</b> which keeps changing too.", { f: [, , 1] }],
 ["<b>The changing field passes through the second coil</b> and induces a voltage in it.", { b: [, , 1], lb: [, , 1] }],
 ["<b>More turns on the second coil means a higher voltage.</b> That's a step-up transformer.", { n1: [, , 1], n2: [, , 1], q: [, , 1] }],
 ["<b>It has to be a.c.</b> With d.c. the field wouldn't change, so nothing would be induced.", {}]] });

SCENE("fma", "Newton's second law", { bg: L("M10 176H390", I, 5),
 it: { b: raw(R(-34, -52, 68, 52, P, 8) + `<g transform="translate(0 -26)">${lines("2 kg", 15, BG)}</g>`, 70, 173), b2: raw(R(-34, -52, 68, 52, P, 8) + `<g transform="translate(0 -26)">${lines("2 kg", 15, BG)}</g>`, 70, 121, 0), f: raw(Ar(0, 0, 50, 0, S, 8), 108, 148, 0), g: raw(Ar(0, 0, 100, 0, S, 8), 108, 148, 0), l: say("10 N", 134, 128, 0, 14, S), m: say("20 N", 158, 128, 0, 14, S), a: ion("a = 5 m/s²", I, 200, 210, 0, 110), c: ion("a = 10 m/s²", I, 200, 210, 0, 110), q: say("F = m × a", 300, 50, 0, 22) },
 st: [["<b>A 2 kg box on a smooth floor.</b> Nothing is pushing it, so it stays still.", {}],
 ["<b>Push it with 10 N.</b> It speeds up by 5 m/s every second.", { f: [, , 1], l: [, , 1], a: [, , 1] }],
 ["<b>Double the force and the acceleration doubles.</b>", { f: [, , 0], l: [, , 0], g: [, , 1], m: [, , 1], a: [, , 0], c: [, , 1] }],
 ["<b>Now double the mass.</b> The same 20 N only gives 5 m/s² again.", { b2: [, , 1], c: [, , 0], a: [, , 1] }],
 ["<b>That's F = ma.</b> More force, more acceleration. More mass, less.", { q: [, , 1] }]] });

SCENE("terminal", "Terminal velocity", { bg: "",
 it: { m: raw(O(0, -24, 10, I) + R(-12, -14, 24, 30, P, 8) + L("M-12 -8L-28 -20M12 -8L28 -20M-6 16L-14 30M6 16L14 30", I, 6), 110, 110), c: raw(F("M-60 0Q0 -66 60 0Q30 -12 0 0Q-30 -12 -60 0z", Y, I) + L("M-58 0L-10 44M58 0L10 44", I, 2.4), 110, 48, 0), w: raw(Ar(0, 0, 0, 54, S, 7) + `<g transform="translate(12 40)">${T(0, 0, "weight", "start", 12.5, 700, S)}</g>`, 110, 146), ...Object.fromEntries([[1, 22], [2, 54], [3, 84]].map(([i, h]) => ["d" + i, raw(Ar(0, 0, 0, -h, P, 7), 186, 118, 0)])), dl: say("drag", 214, 96, 0, 12.5, P), ax: raw(AX("time", "speed", 246, 200, 390, 40), 0, 0), a: drw("M248 198C262 110 280 84 312 82", S, 5), b: drw("M312 82H332", S, 5), e: drw("M332 82C336 150 340 166 352 168H384", S, 5) },
 st: [["<b>A skydiver jumps.</b> At first the only force is weight, so they speed up.", {}],
 ["<b>As they get faster, drag grows.</b> The resultant force gets smaller, so they speed up more slowly.", { d1: [, , 1], dl: [, , 1], a: [, , .55] }],
 ["<b>Drag grows until it equals weight.</b> The forces balance, so the speed stays the same. This is terminal velocity.", { d1: [, , 0], d2: [, , 1], a: [, , 1], b: [, , 1] }],
 ["<b>The parachute opens.</b> Drag is suddenly much bigger than weight, so they slow down.", { c: [, , 1], d2: [, , 0], d3: [, , 1], e: [, , .5] }],
 ["<b>Drag shrinks as they slow,</b> until it balances weight again. Now the terminal velocity is much lower, and safe to land.", { d3: [, , 0], d2: [, , 1], e: [, , 1] }]] });

SCENE("petsteps", "How a PET scan works", { bg: `<circle cx="200" cy="120" r="104" fill="none" stroke-width="18" style="stroke:${wash(I, 35)}"/><ellipse cx="200" cy="120" rx="66" ry="50" stroke-width="4" style="fill:${wash(G, 70)};stroke:${I}"/>` + T(306, 24, "ring of detectors", "start", 11.5),
 it: { t: raw(O(0, 0, 15, wash(S, 45)), 226, 112), ...many("g", 3, i => ion("FDG", Y, [30, 30, 30][i], [90, 120, 150][i], 0, 36)), p: ion("e⁺", S, 226, 104, 0, 26), e: ion("e⁻", P, 258, 128, 0, 26), a: dra("M226 112L292 60", I, 4), b: dra("M226 112L112 202", I, 4), l: say("gamma", 262, 70, 0, 11.5), d1: dot(Y, 288, 64, 0, 8), d2: dot(Y, 121, 194, 0, 8), k: say("line between the|two detectors", 336, 204, 0, 11.5) },
 st: [["<b>The patient is given a radioactive tracer.</b> It's like glucose, with a positron emitter attached.", go("g", [[40, 90], [40, 120], [40, 150]], 1)],
 ["<b>Cells that use lots of glucose take up the most,</b> such as a tumour (red).", go("g", [[204, 104], [224, 126], [180, 132]])],
 ["<b>The tracer decays and gives out a positron,</b> e⁺.", { ...all("g", 3, 0), p: [, , 1] }],
 ["<b>It meets an electron almost straight away.</b>", { e: [234, 118, 1], p: [220, 108] }],
 ["<b>They annihilate.</b> Their mass becomes two gamma photons going in opposite directions.", { e: [, , 0], p: [, , 0], a: [, , 1], b: [, , 1] }],
 ["<b>Two detectors go off at nearly the same time.</b> The tracer must be on the line between them. Millions of these lines build up the picture.", { d1: [, , 1], d2: [, , 1], k: [, , 1] }]] });

SCENE("electromagnet", "Making an electromagnet stronger", { bg: "",
 it: { n: raw(R(-110, -13, 220, 26, G, 5, `stroke="currentColor" stroke-width="3"`) + `<g transform="translate(-76 0)">${lines("iron", 12)}</g>`, 210, 90, 0), ...many("t", 8, i => raw(L("M0 -24Q12 0 0 24", S, 7), 150 + i * 18, 90, i % 2 ? 0 : 1)), w: raw(L("M150 114V190H176M276 114V190H226", I, 4) + cell(200, 190) + L("M176 190H192M208 190H226", I, 4), 0, 0), ...many("c", 8, i => raw(L("M-9 4V-6Q0 -14 9 -6V4", I, 4), 60 + i * 38, 226)), a: say("picks up 0 clips", 330, 160, 1, 12.5), b: say("picks up a few", 330, 160, 0, 12.5), d: say("picks up lots", 330, 160, 0, 12.5) },
 st: [["<b>A coil with a current in it is a magnet,</b> but a weak one.", {}],
 ["<b>Put an iron core inside.</b> The field gets much stronger.", { n: [, , 1], a: [, , 0], b: [, , 1], c7: [330, 104], c6: [308, 112] }],
 ["<b>Add more turns.</b> Stronger again.", { ...all("t", 8, 1), b: [, , 0], d: [, , 1], c5: [320, 124], c4: [98, 110], c3: [84, 100] }],
 ["<b>Or use a bigger current.</b>", { c0: [96, 126], c2: [112, 118] }],
 ["<b>Switch it off and everything drops.</b> That's why they're useful: scrapyard cranes, bells, relays.", { d: [, , 0], a: [, , 1], ...go("c", [[60, 226], , [136, 226], [174, 226], [212, 226], [250, 226], [288, 226], [326, 226]]) }]] });

SCENE("motor", "How a motor turns", { bg: R(14, 50, 70, 130, S, 8) + T(49, 124, "N", "middle", 30, 700, BG) + R(316, 50, 70, 130, P, 8) + T(351, 124, "S", "middle", 30, 700, BG) + O(200, 115, 5, I),
 it: { f: raw([80, 115, 150].map(y => Ar(92, y, 306, y, wash(I, 35), 2.4)).join(""), 0, 0, 0), c: raw(L("M-62 0H62", I, 7), 200, 115), ct: raw(L("M-44 -44L44 44", I, 7), 200, 115, 0), cv: raw(L("M0 -62V62", I, 7), 200, 115, 0), a: ion("●", Y, 138, 115, 1, 26), b: ion("✕", Y, 262, 115, 1, 26), u: raw(Ar(0, 0, 0, -46, S, 7), 138, 98, 0), d: raw(Ar(0, 0, 0, 46, S, 7), 262, 132, 0), l: say("current towards you ●   away ✕", 200, 235, 1, 12), k: say("swap the current here", 200, 24, 0, 13, S) },
 st: [["<b>A coil between two magnets,</b> seen from the end. You see where the wire comes out and goes in.", {}],
 ["<b>The field goes from north to south.</b>", { f: [, , 1] }],
 ["<b>There's a force on each side of the coil.</b> The currents go opposite ways, so one is pushed up and one down.", { u: [, , 1], d: [, , 1] }],
 ["<b>The coil turns.</b>", { c: [, , 0], ct: [, , 1], a: [156, 71], b: [244, 159], u: [156, 54], d: [244, 176] }],
 ["<b>When it's upright, the forces can't turn it any more.</b> A split-ring commutator swaps the current round here.", { ct: [, , 0], cv: [, , 1], a: [200, 53], b: [200, 177], u: [, , 0], d: [, , 0], k: [, , 1] }],
 ["<b>So the push is always the same way round,</b> and it keeps spinning.", { cv: [, , 0], ct: [, , 0], c: [, , 1], a: [262, 115], b: [138, 115], u: [262, 98, 0], d: [138, 132, 0], k: [, , 0] }]] });

})();
