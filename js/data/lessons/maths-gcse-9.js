/* Versions of a few GCSE Maths lessons for the two international boards, where their specification asks for only part of the usual lesson.
   only: the boards that see this version. Those boards are in the "no" list of the usual one. */
(function(){
const { geo, graph } = MD, rad = d => d * Math.PI / 180, at = ([x, y], l, d) => [x + l * Math.cos(rad(d)), y + l * Math.sin(rad(d))];
const bis = geo({ w: 280, items: [{ line: [[0, 0], [8, 0]] }, { arc: [[0, 0], 5.5, 25, 65] }, { arc: [[0, 0], 5.5, -65, -25] }, { arc: [[8, 0], 5.5, 115, 155] }, { arc: [[8, 0], 5.5, 205, 245] }, { line: [[4, -5], [4, 5]], bold: true }, { pt: [0, 0], label: "A", dx: -10 }, { pt: [8, 0], label: "B", dx: 10 }], alt: "A line AB with arcs from each end crossing above and below, and the perpendicular bisector through the crossings" });
const abis = geo({ w: 280, items: [{ line: [[0, 0], [9, 0]] }, { line: [[0, 0], at([0, 0], 9, 50)] }, { arc: [[0, 0], 4, -8, 58] }, { arc: [[4, 0], 3.4, 30, 80] }, { arc: [at([0, 0], 4, 50), 3.4, -30, 20] }, { line: [[0, 0], at([0, 0], 9.5, 25)], bold: true }], alt: "An angle with arcs and its bisector" });
const T3 = [[0, 0], [7, 0], [(49 + 25 - 16) / 14, Math.sqrt(25 - ((49 + 25 - 16) / 14) ** 2)]], A2 = Math.atan2(T3[2][1], T3[2][0]) / rad(1), B2 = 180 - Math.atan2(T3[2][1], 7 - T3[2][0]) / rad(1);
const sss = geo({ w: 300, items: [{ poly: T3, s: ["7 cm", "4 cm", "5 cm"] }, { arc: [T3[0], 5, A2 - 12, A2 + 12] }, { arc: [T3[1], 4, B2 - 12, B2 + 12] }], alt: "A triangle with sides 7, 5 and 4 cm, with two arcs crossing at the top corner" });

MG("4.15", { t: "Constructions", ref: "4.5", mg: "loci-and-construction.php", pdf: "4-loci-and-construction.pdf", only: ["igcse_ed"],
  goals: ["Construct a triangle from three sides", "Construct the perpendicular bisector of a line", "Construct the bisector of an angle"],
  body: [
    "A **construction** is an accurate drawing done with only a ruler, a pencil and a pair of compasses. **Leave your arcs in.** They show that you did it properly, and rubbing them out loses marks.",
    { fig: sss, cap: "**Triangle from three sides.** Draw the 7 cm side. Open the compasses to 5 cm and draw an arc from one end, then 4 cm from the other end. The third corner is where they cross." },
    { fig: bis, cap: "**Perpendicular bisector of AB.** Open the compasses to more than half of AB. Draw arcs above and below from A. **Keep the same width** and do it from B. Join the two crossings. It cuts AB in half at 90°." },
    { fig: abis, cap: "**Angle bisector.** Draw one arc across both arms from the corner. From each crossing, draw an arc with the same width. Join the corner to where they meet." },
    "**A 60° angle** comes free with an equilateral triangle: draw a line, and use its length for both arcs. Bisect it and you have 30°.",
    { key: "Same compass width for both arcs, and leave the arcs in." }],
  an: "Two people hold the ends of equal ropes that are tied together. The knot can only be somewhere that's the same distance from both of them. That's why joining the two crossings gives you a line exactly half way between A and B.",
  eg: { q: "Construct an angle of 30° at the end A of a line AB.", steps: [
    ["Open the compasses to the length of AB", "You're going to make an equilateral triangle."],
    ["Draw an arc from A and an arc from B. They cross at C", "C is the same distance from A and B as they are from each other."],
    ["Join A to C. Angle CAB is 60°", "All the angles of an equilateral triangle are 60°."],
    ["Bisect angle CAB", "Half of 60° is 30°. Leave in all your arcs."]] },
  tryit: { q: "Why must the compasses be open to more than half of AB when you construct its perpendicular bisector?", a: "If they were less than half, the arcs from A and B wouldn't reach far enough to cross." },
  mis: ["Rubbing out the construction arcs.", "Changing the width of the compasses half way through a bisector.", "Measuring with a protractor when it says \"construct\"."],
  qs: [
    ["m", 1, 1, "What does the perpendicular bisector of AB do?", "Cuts AB in half at 90°", "Cuts angle A in half", "Goes through A at 90°", "Is parallel to AB", "Bisect means cut in half, and perpendicular means at 90°."],
    ["n", 1, 1, "An angle of 74° is bisected. How big is each part, in degrees?", 37, 0, "74 ÷ 2."],
    ["t", 3, 1, "Describe how to construct a triangle with sides of 7 cm, 5 cm and 4 cm.", "Draw a 7 cm line (1). Open the compasses to 5 cm and draw an arc from one end, then 4 cm and draw an arc from the other end (1). Join the point where the arcs cross to both ends of the line (1)."],
    ["t", 2, 2, "Describe how to construct an angle of 30°.", "Construct an equilateral triangle to get a 60° angle (1). Bisect it (1)."],
    ["m", 1, 2, "Which three lengths can't make a triangle?", "3 cm, 4 cm, 8 cm", "5 cm, 5 cm, 5 cm", "6 cm, 7 cm, 12 cm", "3 cm, 4 cm, 5 cm", "3 + 4 is less than 8, so the arcs would never cross."],
    ["t", 3, 2, "Describe how to construct the bisector of an angle.", "Draw an arc from the corner that crosses both arms (1). Draw an arc from each of those crossings, with the compasses at the same width (1). Join the corner to the point where these arcs cross (1)."],
    ["t", 2, 3, "Describe how to construct an angle of 45° without a protractor.", "Construct a perpendicular bisector to get a 90° angle (1). Bisect that angle (1)."]] });

MG("4.15", { t: "Constructing triangles", ref: "E4.2", mg: "loci-and-construction.php", only: ["cie"],
  goals: ["Construct a triangle from its three sides", "Measure lines and angles accurately"],
  body: [
    "You need to be able to construct a triangle when you know **all three sides**, using only a ruler and a pair of compasses.",
    { list: ["Draw the longest side with a ruler.", "Open the compasses to the second length. Put the point on one end and draw an arc.", "Open them to the third length and draw an arc from the other end.", "The third corner is where the arcs **cross**. Join it to both ends."] },
    { fig: sss, cap: "7 cm along the bottom, an arc of 5 cm from the left and an arc of 4 cm from the right." },
    "**Leave your arcs in.** They show the examiner that you used compasses and didn't guess.",
    "**Will it work?** The two shorter sides have to add up to more than the longest one. If they don't, the arcs never meet.",
    "You also need to measure lines to the nearest millimetre and angles to the nearest degree. For an angle, put the centre of the protractor exactly on the corner and the zero line along one arm. Then decide if it looks bigger or smaller than 90°, so that you read the right scale.",
    { key: "One ruler line, two arcs, join up. Leave the arcs in." }],
  an: "Two dogs are tied to posts at each end of a wall, one on a 5 m lead and one on a 4 m lead. The arcs are as far as each can reach. There's just one spot on that side of the wall where they can both stand with the leads tight.",
  eg: { q: "Construct triangle ABC with AB = 8 cm, AC = 6 cm and BC = 5 cm.", steps: [
    ["Draw AB, 8 cm long", "Start with the longest side."],
    ["Compasses at 6 cm, point on A, draw an arc", "C is 6 cm from A, so it's somewhere on this arc."],
    ["Compasses at 5 cm, point on B, draw an arc", "C is 5 cm from B as well."],
    ["Label the crossing C and join it to A and B", "It's the only point above AB that's on both arcs. Leave them in."]] },
  tryit: { q: "Can you construct a triangle with sides of 4 cm, 5 cm and 10 cm?", a: "No. 4 + 5 = 9, which is less than 10, so the arcs don't meet." },
  mis: ["Rubbing out the arcs.", "Measuring from the end of the ruler instead of from 0.", "Reading the wrong scale on the protractor."],
  qs: [
    ["m", 1, 1, "Which two tools do you need to construct a triangle from its three sides?", "A ruler and compasses", "A ruler and a protractor", "A protractor and compasses", "A ruler and a set square", "The compasses find the third corner."],
    ["t", 3, 1, "Describe how to construct a triangle with sides of 9 cm, 7 cm and 6 cm.", "Draw a 9 cm line (1). Draw an arc of 7 cm from one end and an arc of 6 cm from the other (1). Join the crossing to both ends (1)."],
    ["m", 1, 2, "Which three lengths can't make a triangle?", "3 cm, 4 cm, 8 cm", "5 cm, 5 cm, 5 cm", "6 cm, 7 cm, 12 cm", "3 cm, 4 cm, 5 cm", "3 + 4 is less than 8."],
    ["m", 1, 2, "You construct a triangle with three sides of 6 cm. What is each angle?", "60°", "45°", "90°", "30°", "It's equilateral, so 180 ÷ 3."],
    ["n", 2, 3, "Two sides of a triangle are 7 cm and 10 cm. The third side is a whole number of centimetres. What is the longest it could be, in cm?", 16, 0, "It has to be less than 7 + 10 = 17."]] });

const trig = (f, o = {}) => graph({ x: [0, 360, 90], y: [-1, 1, 1], h: 190, w: 340, fns: [{ f }], ...o }), sin = d => Math.sin(rad(d)), cos = d => Math.cos(rad(d)), tan = d => Math.tan(rad(d));
MG("7.8", { t: "Trigonometric graphs", ref: "3.3", mg: "harder-graphs.php", only: ["igcse_ed"],
  goals: ["Sketch y = sin x, y = cos x and y = tan x", "Use symmetry to find other angles with the same value", "Work with angles bigger than 90°"],
  body: [
    { fig: trig(sin, { alt: "The sine curve from 0 to 360 degrees" }), cap: "**y = sin x** starts at 0, and goes up to 1 at 90°." },
    { fig: trig(cos, { alt: "The cosine curve from 0 to 360 degrees" }), cap: "**y = cos x** is the same wave but starts at 1." },
    "Both go up and down between −1 and 1, and **repeat every 360°**.",
    { fig: graph({ x: [0, 360, 90], y: [-4, 4, 2], h: 220, w: 340, fns: [{ f: tan, from: 0, to: 89 }, { f: tan, from: 91, to: 269 }, { f: tan, from: 271, to: 360 }], lines: [[90, -4, 90, 4, "gl"], [270, -4, 270, 4, "gl"]], alt: "The tan curve from 0 to 360 with dashed lines at 90 and 270" }), cap: "**y = tan x** repeats every 180°. It has gaps at 90° and 270°, where it doesn't exist." },
    "**Symmetry** finds the other angle with the same value. sin 30° = 0.5, and the sine curve is symmetrical about 90°, so sin 150° = 0.5 too.",
    { list: ["sin x = sin(180 − x)", "cos x = cos(360 − x)", "tan x = tan(180 + x)"] },
    "**Transformations** work on these too. y = sin x + 2 is the sine curve moved up 2, so it goes between 1 and 3. y = 3 sin x is stretched, so it goes between −3 and 3. y = sin 2x fits two whole waves into 360°.",
    { anim: "trigcircle" },
    { key: "sin starts at 0, cos starts at 1, tan has gaps." }],
  an: "sin x is your height on a big wheel. You go up, over the top, back down past the middle, to the bottom and up again. After 360° you're back where you started and it all repeats.",
  eg: { q: "Solve cos x = 0.4 for 0° ≤ x ≤ 360°. Give your answers to 1 decimal place.", steps: [
    ["cos⁻¹(0.4) = 66.4°", "Your calculator gives the first one."],
    ["Sketch y = cos x and the line y = 0.4", "The line cuts the curve twice, so there are two answers."],
    ["360 − 66.4 = 293.6°", "The cosine curve is symmetrical about 180°."],
    ["x = 66.4° or 293.6°", "Check: cos 293.6° = 0.400."]] },
  tryit: { q: "cos 70° = 0.342. Write down another angle between 0° and 360° with the same cosine, and one whose cosine is −0.342.", a: "360 − 70 = 290°. For −0.342: 180 − 70 = 110° (or 250°)." },
  mis: ["Mixing up where sin and cos start.", "Drawing the waves with pointed tops. They're smooth.", "Giving only the calculator's answer when there are two."],
  qs: [
    ["m", 1, 1, "Which graph starts at (0, 1), reaches −1 at 180° and is back at 1 at 360°?", "y = cos x", "y = sin x", "y = tan x", "y = −cos x", "Cosine starts at its highest point."],
    ["n", 1, 1, "What is the greatest value of sin x?", 1, 0, "It happens at 90°."],
    ["n", 2, 2, "sin 40° = 0.643. What other angle between 0° and 360° has a sine of 0.643?", 140, 0, "180 − 40."],
    ["n", 2, 2, "cos 25° = 0.906. What other angle between 0° and 360° has a cosine of 0.906?", 335, 0, "360 − 25."],
    ["a", 3, 2, "Solve sin x = 0.7 for 0° ≤ x ≤ 360°. Give both answers to 1 decimal place.", "44.4, 135.6", "sin⁻¹(0.7) = 44.4°, and 180 − 44.4."],
    ["a", 3, 3, "Solve tan x = 2 for 0° ≤ x ≤ 360°. Give both answers to 1 decimal place.", "63.4, 243.4", "tan repeats every 180°."],
    ["n", 2, 3, "What is the smallest value of 4 sin x + 1?", -3, 0, "sin x is −1 at its smallest: −4 + 1."]] });

MG("7.14", { t: "Congruent shapes", ref: "4.2, E4.1", mg: "congruence.php", only: ["igcse_ed", "cie"], hi: false,
  goals: ["Know what congruent means", "Match up the sides and angles of congruent shapes", "Tell congruent from similar"],
  body: [
    "Two shapes are **congruent** if they're exactly the same shape **and size**. You could cut one out and place it on top of the other, even if you had to turn it round or flip it over.",
    "All the matching sides are equal, and all the matching angles are equal.",
    "**Similar** shapes only have to be the same shape. All their angles match, but one can be bigger. Every pair of congruent shapes is similar, but not the other way round.",
    { fig: geo({ w: 320, maxh: 200, items: [{ poly: [[0, 0], [5, 0], [1, 3]], v: ["A", "B", "C"], ticks: { 0: 1, 1: 2, 2: 3 } }, { poly: [[12, 0], [7, 0], [11, 3]], v: ["D", "E", "F"], ticks: { 0: 1, 1: 2, 2: 3 } }], alt: "Triangle ABC and its mirror image DEF, with matching sides marked" }), cap: "Triangle DEF is triangle ABC flipped over. They're congruent." },
    "**The order of the letters tells you what matches.** If ABC is congruent to DEF, then A matches D, B matches E and C matches F. So AB = DE, and angle C = angle F.",
    "**Transformations:** reflections, rotations and translations all give congruent shapes. An enlargement doesn't (unless the scale factor is 1 or −1).",
    { key: "Congruent: same shape and same size. Similar: same shape." }],
  an: "Two prints of the same photo are congruent, even if one's upside down on the table. A poster made from it is only similar.",
  eg: { q: "Triangle ABC is congruent to triangle PQR. AB = 7 cm, angle A = 50° and angle B = 60°. Find PQ and angle R.", steps: [
    ["A matches P, B matches Q and C matches R", "Read it from the order of the letters."],
    ["PQ = AB = 7 cm", "Matching sides are equal."],
    ["Angle C = 180 − 50 − 60 = 70°", "Angles in a triangle add up to 180°."],
    ["Angle R = 70°", "R matches C."]] },
  tryit: { q: "Two rectangles both have an area of 24 cm². Do they have to be congruent?", a: "No. One could be 6 cm by 4 cm and the other 8 cm by 3 cm." },
  mis: ["Thinking shapes aren't congruent because one is upside down or flipped.", "Thinking the same area means congruent.", "Matching the wrong corners. Use the order of the letters."],
  qs: [
    ["m", 1, 1, "What does congruent mean?", "The same shape and size", "The same shape but a different size", "The same area", "The same way up", "One fits exactly on the other."],
    ["m", 1, 1, "Which transformation doesn't give a congruent shape?", "Enlargement with scale factor 2", "Rotation of 90°", "Reflection", "Translation", "The size changes."],
    ["n", 1, 2, "Quadrilateral ABCD is congruent to PQRS. BC = 9 cm and CD = 5 cm. What is the length of QR, in cm?", 9, 0, "Q matches B and R matches C."],
    ["n", 2, 2, "Triangle ABC is congruent to triangle XYZ. Angle A = 35° and angle Y = 85°. What is angle C, in degrees?", 60, 0, "Angle B = angle Y = 85°, and 180 − 35 − 85 = 60."],
    ["n", 3, 3, "Triangle ABC is congruent to triangle DEF. AB = 2x + 3, DE = 4x − 7 and BC = 6 (all in cm). What is the length of AB, in cm?", 13, 0, "2x + 3 = 4x − 7, so x = 5."],
    ["t", 2, 2, "Two triangles both have angles of 40°, 60° and 80°. Are they definitely congruent? Explain.", "No (1). They're the same shape, but one could be bigger, so they're only similar (1)."]] });

MG("8.9", { t: "Perpendicular bisectors", ref: "3.3, E3.7", mg: "equation-of-tangent.php", only: ["igcse_ed", "cie"],
  goals: ["Find the equation of a perpendicular line", "Find the perpendicular bisector of two points", "Use it to solve problems"],
  body: [
    "Two lines are **perpendicular** if they meet at 90°. Their gradients multiply to make −1, so one is the **negative reciprocal** of the other: flip it and change the sign.",
    { table: [["Gradient", "Perpendicular gradient"], ["2", "−{1//2}"], ["−{3//4}", "{4//3}"], ["−5", "{1//5}"]] },
    "The **perpendicular bisector** of AB cuts AB in half at 90°. Every point on it is the same distance from A and B.",
    { fig: graph({ x: [-2, 8, 2], y: [-2, 8, 2], sub: 2, w: 300, fns: [{ f: x => 7 - x, c: "gl2" }], lines: [[1, 2, 5, 6, "gc"]], pts: [[1, 2, "A(1, 2)", 8, 18], [5, 6, "B(5, 6)", 30, 0], [3, 4, "M", 15, 5]], alt: "The line from A(1, 2) to B(5, 6) and its perpendicular bisector y = 7 − x through the midpoint M(3, 4)" }), cap: "A(1, 2) and B(5, 6) with their perpendicular bisector." },
    { list: ["Find the **midpoint** of AB: add the coordinates and halve.", "Find the **gradient** of AB.", "**Flip it and change the sign.**", "Put the midpoint into y = mx + c to find c."] },
    { key: "Midpoint and negative reciprocal. You need both." }],
  an: "Two rival ice cream vans park at A and B. Everyone walks to the nearest one. The perpendicular bisector is the border between their customers.",
  eg: { q: "Find the equation of the perpendicular bisector of A(2, 1) and B(8, 5).", steps: [
    ["Midpoint = ({2 + 8//2}, {1 + 5//2}) = (5, 3)", "The bisector goes through the middle."],
    ["Gradient of AB = {5 − 1//8 − 2} = {2//3}", "Change in y over change in x."],
    ["Perpendicular gradient = −{3//2}", "Flip it and change the sign."],
    ["3 = −{3//2} × 5 + c, so c = 10.5", "Use the midpoint, not A or B."],
    ["y = −{3//2}x + 10.5", "Or 2y + 3x = 21."]] },
  tryit: { q: "Find the equation of the perpendicular bisector of (1, 3) and (5, 11).", a: "Midpoint (3, 7). The gradient of AB is 2, so use −{1//2}. 7 = −1.5 + c, so c = 8.5. y = −{1//2}x + 8.5." },
  mis: ["Changing the sign but forgetting to flip, or the other way round.", "Using A or B instead of the midpoint.", "Reading the gradient of 2y = 3x + 1 as 3. Get y on its own first."],
  qs: [
    ["n", 1, 1, "A line has a gradient of −4. What is the gradient of a line perpendicular to it, as a decimal?", .25, 0, "{1//4}."],
    ["a", 2, 1, "Write down the midpoint of (2, 7) and (6, −1).", "(4, 3)", "Add and halve."],
    ["a", 3, 2, "Find the equation of the line perpendicular to y = 3x + 2 that goes through (6, 1).", ["y = −{1//3}x + 3", "x + 3y = 9"], "1 = −2 + c, so c = 3."],
    ["a", 4, 2, "Find the equation of the perpendicular bisector of the line joining (0, 1) and (4, 9).", ["y = −{1//2}x + 6", "x + 2y = 12", "y = -0.5x + 6"], "Midpoint (2, 5) and gradient −{1//2}: 5 = −1 + c."],
    ["a", 4, 3, "Find the equation of the perpendicular bisector of the line joining (−3, 4) and (5, 0).", ["y = 2x"], "Midpoint (1, 2). The gradient of the line is −{1//2}, so use 2: 2 = 2 + c."],
    ["n", 4, 3, "The perpendicular bisector of (1, 2) and (7, 4) crosses the x-axis at x = k. What is k?", 5, 0, "Midpoint (4, 3), gradient −3, so y = −3x + 15."]] });
})();
