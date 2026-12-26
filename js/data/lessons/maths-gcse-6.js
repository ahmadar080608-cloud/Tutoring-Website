/* GCSE Maths, Grade 6 (Higher tier): lessons 6.1 to 6.13 */
(function(){
const { geo, graph, tab, box } = MD, R = (x, d = 2) => +x.toFixed(d), PI = Math.PI, rad = d => d * PI / 180, at = ([x, y], l, d) => [x + l * Math.cos(rad(d)), y + l * Math.sin(rad(d))];
const G = o => graph({ x: [-6, 6, 2], y: [-6, 6, 2], sub: 2, w: 320, ...o }), F = (p, l) => ({ p, label: l, fill: true, c: "ax" });

MG("6.1", { t: "Recurring decimals to fractions", ref: "N10", mg: "recurring.php", pdf: "6-recurring-decimals.pdf",
  goals: ["Read and write recurring decimals with dots", "Turn a recurring decimal into a fraction using algebra", "Set the proof out so that it gets every mark"],
  body: [
    "A **recurring** decimal has digits that repeat for ever. Dots show which ones. 0.4̇ means 0.444... and 0.2̇7̇ means 0.272727... If there are three or more repeating digits, the dots go on the first and last: 0.1̇35̇ is 0.135135...",
    "To go from a fraction to a decimal, divide. {5//11} = 5 ÷ 11 = 0.4545... = 0.4̇5̇.",
    "Going the other way needs a clever trick. You make **two numbers with exactly the same digits after the point**, then subtract so that the endless part cancels out.",
    { list: ["Let x be the decimal, and write out several digits.", "Multiply by 10, 100 or 1000 to get another number with the same recurring part. If **one** digit repeats use 10, if **two** repeat use 100.", "Subtract. The recurring part disappears.", "Solve for x and simplify."] },
    "For x = 0.7272...: 100x = 72.7272... Subtract: 99x = 72, so x = {72//99} = {8//11}.",
    "If there's a digit that **doesn't** repeat, as in 0.583̇, one multiplication isn't enough. Use 10x and 100x, or 100x and 1000x, so that the digits after the point match.",
    { key: "The two numbers must match perfectly after the decimal point, or nothing cancels." }],
  an: "Two endless trains with identical carriages, one a few carriages ahead. Line them up and take one from the other, and all that's left is the few carriages at the front.",
  eg: { q: "Prove algebraically that 0.41̇6̇ = {206//495}", steps: [
    ["x = 0.4161616...", "Write out enough digits to see the pattern. Only the 1 and the 6 repeat."],
    ["10x = 4.161616...", "Move the 4, which doesn't repeat, in front of the point."],
    ["1000x = 416.161616...", "Move on by two more places, because two digits repeat. The parts after the point now match."],
    ["990x = 412", "Subtract: 1000x − 10x, and 416 − 4."],
    ["x = {412//990} = {206//495}", "Divide the top and bottom by 2. This is what you had to prove."]] },
  tryit: { q: "Write 0.38̇ as a fraction in its simplest form.", a: "x = 0.3888... 10x = 3.888... 100x = 38.888... 90x = 35, so x = {35//90} = {7//18}." },
  mis: ["Subtracting x from 10x when two digits repeat. The digits don't line up.", "Writing 0.38̇ as if both digits repeated.", "Not writing enough digits to show the pattern. \"0.4̇\" on its own doesn't show the cancelling."],
  qs: [
    ["a", 2, 1, "Write 0.7̇ as a fraction.", "{7//9}", "10x − x = 7, so 9x = 7."],
    ["a", 3, 1, "Write 0.4̇5̇ as a fraction in its simplest form.", "{5//11}", "99x = 45, and {45//99} = {5//11}."],
    ["a", 3, 2, "Write 0.12̇ (0.1222...) as a fraction in its simplest form.", "{11//90}", "100x − 10x = 12 − 1 = 11, so 90x = 11."],
    ["a", 3, 2, "Write 0.6̇48̇ (0.648648...) as a fraction in its simplest form.", "{24//37}", "999x = 648, and {648//999} = {24//37}."],
    ["m", 1, 1, "x = 0.3636... What should you multiply by before you subtract x?", "100", "10", "1000", "99", "Two digits repeat."],
    ["t", 3, 3, "Prove algebraically that 0.27̇ (0.2777...) = {5//18}.", "x = 0.2777..., 10x = 2.777..., 100x = 27.777... (1). 90x = 25 (1). x = {25//90} = {5//18} (1)."],
    ["a", 3, 3, "Write 1.3̇ × 0.4̇ as a fraction in its simplest form.", "{16//27}", "1.3̇ = {4//3} and 0.4̇ = {4//9}."]] });

MG("6.2", { t: "Fractional and negative indices", ref: "N7", mg: "indices2.php", pdf: "6-fractional-and-negative-indices.pdf",
  goals: ["Work out negative powers, including of fractions", "Work out fractional powers", "Solve equations where the unknown is a power"],
  body: [
    "A **negative** power means **one over** (the reciprocal). 5⁻² = {1//5²} = {1//25}. For a fraction, flip it: ({2//3})⁻² = ({3//2})² = {9//4}. The answer isn't negative.",
    "A **unit fraction** power is a **root**. The power {1//2} is a square root and {1//3} is a cube root. Why? x{^1/2} × x{^1/2} = x¹, so it's the number that multiplies by itself to make x.",
    "For other fractions, the **bottom is the root and the top is the power**. 8{^2/3}: cube root of 8 is 2, then 2² = 4. **Do the root first**, because it keeps the numbers small.",
    { table: [["Part of the power", "What to do"], ["minus sign", "flip it (one over)"], ["bottom number", "take that root"], ["top number", "raise it to that power"]] },
    "If all three are there, do them one at a time in that order. 16{^−3/4}: flip to get {1//16{^3/4}}, the fourth root of 16 is 2, and 2³ = 8. The answer is {1//8}.",
    "To solve an equation such as 4{^x} = 32, write both sides as powers of the **same number**: 2{^2x} = 2⁵, so 2x = 5 and x = 2.5.",
    { anim: "indices" },
    { key: "Flip, root, power." }],
  an: "A tree. The root is at the bottom and the power (the branches) is at the top. x{^2/3}: bottom 3 for the root, top 2 for the power.",
  eg: { q: "Work out ({27//64}){^−2/3}", steps: [
    ["({64//27}){^2/3}", "The minus sign flips the fraction."],
    ["Cube root: {4//3}", "The 3 on the bottom means cube root. ∛64 = 4 and ∛27 = 3."],
    ["({4//3})² = {16//9}", "The 2 on the top means square."]] },
  tryit: { q: "Solve 9{^x} = 27", a: "3{^2x} = 3³, so 2x = 3 and x = 1.5." },
  mis: ["Making the answer negative: 5⁻² isn't −25.", "Multiplying by the fraction: 8{^2/3} isn't 8 × {2//3}.", "Mixing up the top and bottom of the power."],
  qs: [
    ["n", 1, 1, "Work out 49{^1/2}", 7, 0, "√49."],
    ["n", 1, 1, "Work out 125{^1/3}", 5, 0, "∛125."],
    ["a", 1, 1, "Write 4⁻³ as a fraction.", "{1//64}", "One over 4³."],
    ["n", 2, 2, "Work out 27{^2/3}", 9, 0, "∛27 = 3, and 3² = 9."],
    ["n", 2, 2, "Work out 81{^3/4}", 27, 0, "The fourth root of 81 is 3, and 3³ = 27."],
    ["a", 2, 2, "Work out 25{^−1/2}. Give your answer as a fraction.", "{1//5}", "One over √25."],
    ["a", 2, 3, "Work out ({8//125}){^−2/3}. Give your answer as a fraction.", "{25//4}", "Flip: {125//8}. Cube root: {5//2}. Square: {25//4}."],
    ["n", 2, 3, "Solve 8{^x} = 16. Give your answer to 2 decimal places.", 1.33, 0, "2{^3x} = 2⁴, so x = {4//3}."],
    ["n", 2, 3, "2{^x} = {1//32}. What is x?", -5, 0, "{1//32} = 2⁻⁵."]] });

MG("6.3", { t: "The product rule for counting", ref: "N5", mg: "product-rule-for-counting.php", pdf: "6-product-rule.pdf", no: ["igcse_ed", "cie"],
  goals: ["Count combinations by multiplying", "Decide whether choices can be repeated", "Know when to divide by 2"],
  body: [
    "When there are too many outcomes to list, you can count them by **multiplying**. If there are 4 starters and 6 mains, each starter can go with any of the 6 mains, so there are 4 × 6 = 24 meals.",
    { key: "Multiply the number of choices at each stage" },
    "**Can things repeat?** For a 3-digit code using 0 to 9, each digit has 10 choices: 10 × 10 × 10 = 1000. If no digit can be used twice, the choices go down each time: 10 × 9 × 8 = 720.",
    "**Does the order matter?** Choosing a captain and then a vice-captain from 12 players is 12 × 11 = 132, because Amy and Ben is different from Ben and Amy. But choosing **a pair** to play together counts each pair twice, so **divide by 2**: 66.",
    "Handshakes and league matches are both pairs. If 10 people all shake hands with each other, that's 10 × 9 ÷ 2 = 45 handshakes.",
    "If there's a **restriction**, deal with it first. For even 3-digit numbers, choose the last digit first, then fill in the others.",
    { key: "Order doesn't matter for a pair? Divide by 2." }],
  an: "Getting dressed: 5 shirts and 3 pairs of trousers. For each shirt you could wear any of the 3 pairs, so there are 5 lots of 3. That's 15 outfits from only 8 things.",
  eg: { q: "How many 3-digit even numbers have all their digits different and use only 1, 2, 3, 4, 5?", steps: [
    ["Last digit: 2 choices (2 or 4)", "It has to be even, so deal with the restriction first."],
    ["First digit: 4 choices", "One digit has been used, so 4 are left."],
    ["Middle digit: 3 choices", "Two have been used."],
    ["2 × 4 × 3 = 24", "Multiply."]] },
  tryit: { q: "There are 8 teams in a league. Each team plays every other team twice, once at home and once away. How many matches are there?", a: "8 × 7 = 56. Home and away are different, so the order matters and you don't halve it." },
  mis: ["Adding the choices instead of multiplying.", "Forgetting to reduce the choices when things can't be used twice.", "Not dividing by 2 when choosing a pair."],
  qs: [
    ["n", 2, 1, "A menu has 5 starters, 7 mains and 4 desserts. How many different three-course meals are there?", 140, 0, "5 × 7 × 4."],
    ["n", 2, 1, "A code is made from one letter (A to Z) and then two digits (0 to 9). Digits can repeat. How many codes are there?", 2600, 0, "26 × 10 × 10."],
    ["n", 2, 2, "A class of 24 students chooses a president and a secretary. In how many ways can it be done?", 552, 0, "24 × 23."],
    ["n", 2, 2, "15 people are at a meeting. Each shakes hands with everyone else once. How many handshakes are there?", 105, 0, "15 × 14 ÷ 2."],
    ["n", 2, 2, "How many ways can 5 different books be arranged on a shelf?", 120, 0, "5 × 4 × 3 × 2 × 1."],
    ["n", 3, 3, "How many 4-digit odd numbers are there?", 4500, 0, "First digit 9 choices (not 0), then 10, then 10, then 5 for the last: 9 × 10 × 10 × 5."],
    ["t", 3, 3, "There are 9 boys and some girls in a club. One boy and one girl are chosen. Kim says there are 114 ways to do it. Could she be right? Explain.", "The number of ways is 9 × the number of girls (1). 114 ÷ 9 = 12.66... (1). That isn't a whole number, so she can't be right (1)."]] });

MG("6.4", { t: "Repeated percentage change", ref: "R16, R9", mg: "repeated-percentage-change.php", pdf: "6-repeated-percentage-change.pdf",
  goals: ["Combine several percentage changes", "Work back to a starting amount", "Find an unknown percentage rate"],
  body: [
    "Every percentage change is a multiplication, so several in a row is just several multipliers. Down 10% and then down another 20% is × 0.9 × 0.8 = × 0.72. That's a **28%** decrease, not 30%.",
    "It isn't 30% because the second 20% is taken off a **smaller** amount.",
    { key: "Final = start × multiplier{^n}" },
    "Whatever the question asks for, write that equation down with the numbers you know. Then solve it for the one you don't.",
    { table: [["You want", "Do this"], ["the final amount", "multiply"], ["the start", "divide by multiplier to the power n"], ["the rate", "divide, take the nth root, then change to a percentage"]] },
    "**Finding the rate.** A town grows from 40 000 to 48 000 in 5 years. 40 000 × m⁵ = 48 000, so m⁵ = 1.2. Take the **fifth root**: m = 1.0371... That's an increase of 3.7% a year. It isn't 20 ÷ 5 = 4%, because of the compounding.",
    "You may not be told a starting amount. \"The value halves in 5 years\" means m⁵ = 0.5. If it helps, pretend it starts at 100.",
    { anim: "compound" }],
  an: "If you know a photo was enlarged by the same amount 5 times and ended up 1.2 times bigger, dividing by 5 won't tell you the setting. Each enlargement worked on the one before. You need the number that multiplies itself 5 times to make 1.2.",
  eg: { q: "Nia invests £4000. She gets 3% compound interest in the first year and then x% a year for 2 years. She ends up with £4286.45. Find x, to 1 decimal place.", steps: [
    ["4000 × 1.03 × m² = 4286.45", "Write out everything that happens to the money."],
    ["m² = 4286.45 ÷ 4120 = 1.0404...", "Divide by 4000 × 1.03."],
    ["m = √1.0404... = 1.0200...", "Two years at the same rate, so take the square root."],
    ["x = 2.0", "1.02 is 102%, which is an increase of 2%."]] },
  tryit: { q: "After 4 years at 5% compound interest, an account has £3038.77. How much was put in?", a: "3038.77 ÷ 1.05⁴ = £2500 (to the nearest pound)." },
  mis: ["Adding the percentages together.", "Dividing the total percentage by the number of years to get the rate.", "Forgetting to subtract 1: a multiplier of 1.037 is 3.7%, not 103.7%."],
  qs: [
    ["n", 2, 1, "A price goes up by 20% and then up by another 10%. What is the overall percentage increase?", 32, 0, "1.2 × 1.1 = 1.32."],
    ["n", 2, 2, "A number of bacteria goes up by 30% every hour. What is the percentage increase over 3 hours, to 1 decimal place?", R((1.3 ** 3 - 1) * 100, 1), 0, "1.3³ = 2.197."],
    ["n", 3, 2, "Eli has £6753.05 after 4 years at 3% compound interest. How much did he put in, to the nearest pound?", Math.round(6753.05 / 1.03 ** 4), 0, "6753.05 ÷ 1.03⁴ = 5999.99..., so £6000."],
    ["n", 3, 3, "A car loses x% of its value each year. It loses half its value in 4 years. Find x, to 1 decimal place.", R((1 - .5 ** .25) * 100, 1), 0, "m⁴ = 0.5, so m = 0.8408..."],
    ["n", 3, 3, "A population doubles in 9 years, growing by the same percentage each year. What is the percentage growth each year, to 1 decimal place?", R((2 ** (1 / 9) - 1) * 100, 1), 0, "m⁹ = 2, so m = 1.0800..."],
    ["n", 4, 3, "£2500 is invested for 3 years. The rate is 4% in the first year and x% a year after that. The final amount is £2705.04. Find x, to 1 decimal place.", R((Math.sqrt(2705.04 / 2600) - 1) * 100, 1), .05, "2705.04 ÷ 2600 = 1.0404, and the square root is 1.02."],
    ["t", 3, 2, "A shop cuts its prices by 25% and then by another 20%. The sign says \"45% off!\" Is it right? Show your working.", "0.75 × 0.8 (1) = 0.6 (1). That's 40% off, so the sign is wrong (1)."]] });

MG("6.5", { t: "Expanding three brackets", ref: "A4", mg: "expanding-triple-brackets.php", pdf: "6-expanding-triple-brackets.pdf",
  goals: ["Expand three brackets step by step", "Keep the terms organised", "Cube a bracket"],
  body: [
    "There's nothing new here. You just do it in **two stages**. Multiply two of the brackets, simplify, then multiply the answer by the third.",
    "For (x + 2)(x + 4)(x − 1): first (x + 2)(x + 4) = x² + 6x + 8. Then multiply **every** term of that by x, and every term by −1.",
    { table: [["×", "x²", "+6x", "+8"], ["x", "x³", "6x²", "8x"], ["−1", "−x²", "−6x", "−8"]] },
    "Collect like terms: x³ + 6x² − x² + 8x − 6x − 8 = x³ + 5x² + 2x − 8.",
    "The grid is worth drawing, because it stops you missing any of the six multiplications.",
    "For (x + 3)³, write it out: (x + 3)(x + 3)(x + 3). It certainly isn't x³ + 27.",
    "**Two quick checks.** The number on the end should be the three end numbers multiplied together: 2 × 4 × −1 = −8. And if you put x = 1 in both versions, you should get the same: 3 × 5 × 0 = 0, and 1 + 5 + 2 − 8 = 0.",
    { key: "Simplify after the first two brackets before you go on." }],
  an: "(x + a)(x + b) is the area of a rectangle. Multiply by a third bracket and you've got the volume of a box. The eight pieces inside are like the pieces of a cut-up cube.",
  eg: { q: "Expand and simplify (2x + 1)(x − 3)²", steps: [
    ["(x − 3)² = x² − 6x + 9", "Start with the squared bracket. Write it as (x − 3)(x − 3)."],
    ["2x(x² − 6x + 9) = 2x³ − 12x² + 18x", "Multiply every term by 2x."],
    ["1(x² − 6x + 9) = x² − 6x + 9", "And every term by 1."],
    ["2x³ − 11x² + 12x + 9", "Collect: −12 + 1 = −11 and 18 − 6 = 12."]] },
  tryit: { q: "Expand and simplify (x + 5)(x − 5)(x + 2)", a: "(x + 5)(x − 5) = x² − 25. Times (x + 2) gives x³ + 2x² − 25x − 50." },
  mis: ["Multiplying the first bracket by both of the others and adding the results.", "Missing some of the six products.", "Losing track of minus signs."],
  qs: [
    ["a", 3, 1, "Expand and simplify (x + 1)(x + 2)(x + 3)", "x³ + 6x² + 11x + 6", "(x² + 3x + 2)(x + 3)."],
    ["a", 3, 2, "Expand and simplify (x − 1)(x + 4)(x + 2)", "x³ + 5x² + 2x − 8", "(x² + 3x − 4)(x + 2)."],
    ["a", 3, 2, "Expand and simplify (x − 2)(x − 3)(x + 5)", "x³ − 19x + 30", "(x² − 5x + 6)(x + 5) = x³ + 5x² − 5x² − 25x + 6x + 30."],
    ["a", 3, 2, "Expand and simplify (x + 4)(x − 4)(x − 1)", "x³ − x² − 16x + 16", "(x² − 16)(x − 1)."],
    ["a", 3, 3, "Expand and simplify (x + 2)³", "x³ + 6x² + 12x + 8", "(x² + 4x + 4)(x + 2)."],
    ["a", 3, 3, "Expand and simplify (2x − 1)(x + 3)(3x + 2)", "6x³ + 19x² + x − 6", "(2x² + 5x − 3)(3x + 2) = 6x³ + 4x² + 15x² + 10x − 9x − 6."],
    ["n", 1, 1, "What number is on the end when you expand (x − 2)(x + 6)(x − 5)?", 60, 0, "−2 × 6 × −5."]] });

MG("6.6", { t: "Parallel and perpendicular lines", ref: "A9", mg: "parallel-and-perpendicular-lines.php", pdf: "6-parallel-and-perpendicular-lines.pdf",
  goals: ["Find the gradient of a perpendicular line", "Find the equation of a parallel or perpendicular line", "Show that two lines are parallel or perpendicular"],
  body: [
    "**Parallel** lines have the **same** gradient.",
    "**Perpendicular** lines cross at 90°. Their gradients are **negative reciprocals**: flip it and change the sign. If one is 2, the other is −{1//2}. If one is −{3//4}, the other is {4//3}.",
    { key: "m₁ × m₂ = −1 for perpendicular lines" },
    { fig: G({ fns: [{ f: x => 2 * x + 1 }, { f: x => 3 - x / 2, c: "gl2" }], texts: [[3.6, 5.4, "y = 2x + 1"], [-3.6, 5.7, "y = −½x + 3"]], alt: "The lines y = 2x + 1 and y = −½x + 3 crossing at right angles" }), cap: "2 × −{1//2} = −1, so they're perpendicular." },
    "**Why?** Turn a line through 90° and \"2 across, 5 up\" becomes \"5 across, 2 down\". The across and up have swapped places, and one has changed direction.",
    "To find an equation: get the gradient of the line you're given (rearrange if y isn't by itself), work out the new gradient, then put the point into y = mx + c.",
    "To **show** that lines are parallel or perpendicular, find both gradients. Then say that they're equal, or that they multiply to make −1.",
    { anim: "straightline" }],
  an: "The two arms of a set square. However you tilt it, the corner stays at 90°. As one arm gets steeper, the other gets flatter, and they always slope opposite ways.",
  eg: { q: "Find the equation of the line perpendicular to 3x + y = 5 that goes through (6, 1).", steps: [
    ["y = −3x + 5, so the gradient is −3", "Get y by itself first."],
    ["Perpendicular gradient = {1//3}", "Flip −3 to get −{1//3}, and change the sign."],
    ["1 = {1//3} × 6 + c, so c = −1", "Put in the point (6, 1)."],
    ["y = {1//3}x − 1", "Check: −3 × {1//3} = −1."]] },
  tryit: { q: "A is (1, 2), B is (5, 10) and C is (9, 8). Show that AB is perpendicular to BC.", a: "Gradient of AB = 8 ÷ 4 = 2. Gradient of BC = −2 ÷ 4 = −{1//2}. 2 × −{1//2} = −1, so they're perpendicular." },
  mis: ["Only flipping, or only changing the sign. You need both.", "Reading the gradient before rearranging.", "Using the old value of c. The new line has its own."],
  qs: [
    ["a", 1, 1, "What is the gradient of a line perpendicular to y = 5x − 2?", ["−{1//5}", "−0.2", "-1/5"], "Flip and change the sign."],
    ["a", 2, 1, "Find the equation of the line parallel to y = 4x + 7 that goes through (0, −3).", "y = 4x − 3", "Same gradient, and c = −3."],
    ["n", 2, 2, "A line is perpendicular to 2y = x + 6. What is its gradient?", -2, 0, "2y = x + 6 has a gradient of {1//2}."],
    ["a", 3, 2, "Find the equation of the line perpendicular to y = −{1//3}x + 2 that goes through (2, 1).", "y = 3x − 5", "m = 3, and 1 = 6 + c."],
    ["m", 2, 2, "Which line is perpendicular to y = {2//3}x + 1?", "2y = −3x + 4", "3y = 2x − 5", "y = {3//2}x", "2y = 3x + 1", "The gradient has to be −{3//2}."],
    ["a", 4, 3, "P is (−1, 4) and Q is (3, 6). Find the equation of the line through Q that is perpendicular to PQ.", "y = −2x + 12", "The gradient of PQ is {1//2}, so m = −2. 6 = −6 + c."],
    ["n", 4, 3, "A is (2, 1), B is (6, 3) and C is (4, k). Angle ABC is 90°. Find k.", 7, 0, "The gradient of AB is {1//2}, so BC is −2. {k − 3//4 − 6} = −2, so k − 3 = 4."]] });

const reg = (o) => graph({ x: [-1, 7, 1], y: [-1, 7, 1], w: 300, ...o });
MG("6.7", { t: "Inequalities on graphs", ref: "A22", mg: "inequalities-on-graphs.php", pdf: "6-inequalities-regions.pdf",
  goals: ["Shade a region given by inequalities", "Write down the inequalities for a region", "Know when to use a dashed line"],
  body: [
    "An inequality with x and y in it, such as y ≤ 2x + 1, is true for a whole **region** of the grid: everything on one side of a line.",
    { list: ["**Draw the line** as if it were an equals sign.", "Use a **solid** line for ≤ or ≥, because points on it count. Use a **dashed** line for < or >, because they don't.", "**Test a point** to see which side you want. (0, 0) is the easiest, as long as it isn't on the line.", "Do the same for each inequality. The region R is where **all** of them are true."] },
    "For y ≤ 2x + 1, try (0, 0): 0 ≤ 1 is true, so (0, 0) is on the side you want.",
    { fig: reg({ polys: [{ p: [[1, 0], [6, 0], [1, 5]], fill: true, nostroke: true }], lines: [[1, -1, 1, 7, "gc"], [-1, 0, 7, 0, "gc"], [-1, 7, 7, -1, "gc"]], texts: [[2.6, 1.6, "R"], [1.7, 6.3, "x = 1"], [5.4, 2, "x + y = 6"]], alt: "A triangle R bounded by x = 1, y = 0 and x + y = 6" }), cap: "R is x ≥ 1, y ≥ 0 and x + y ≤ 6." },
    "To **write the inequalities** from a picture, find the equation of each line first. Then pick any point inside the region and see which way each sign has to go.",
    "Some questions ask for the **integer points** in a region: mark every grid crossing inside it. Points on a dashed line don't count.",
    { key: "Solid: included. Dashed: not included. Test a point, don't guess." }],
  an: "Fences on a map. Each inequality is a fence with a \"keep to this side\" sign. The only place you're allowed is where you obey every sign.",
  eg: { q: "Describe the region that satisfies y < 4, x ≥ 0 and y ≥ x + 1. List the integer points in it.", steps: [
    ["Lines: y = 4 dashed, x = 0 solid, y = x + 1 solid", "The < gives a dashed line."],
    ["Below y = 4, to the right of the y-axis, on or above y = x + 1", "Test (0, 2): 2 < 4, 0 ≥ 0 and 2 ≥ 1 are all true."],
    ["x = 0: y = 1, 2, 3", "y has to be at least 1 and less than 4."],
    ["x = 1: y = 2, 3 and x = 2: y = 3", "y is at least x + 1."],
    ["(0, 1), (0, 2), (0, 3), (1, 2), (1, 3), (2, 3)", "Six points altogether."]] },
  tryit: { q: "Is the point (2, 5) in the region x + y ≤ 7, y > 2x?", a: "2 + 5 = 7, and 7 ≤ 7 is true. 5 > 4 is true. Both hold, so yes." },
  mis: ["Assuming that \"y >\" always means shade above without testing, when the line isn't written as y = ...", "Using solid lines for everything.", "Shading the parts you don't want without saying so. Label the region R."],
  qs: [
    ["m", 1, 1, "What kind of line do you draw for y > 3x − 1?", "Dashed", "Solid", "Curved", "Vertical", "Points on the line aren't included."],
    ["m", 1, 1, "Which point satisfies y ≤ x − 2?", "(5, 1)", "(1, 1)", "(3, 4)", "(0, 0)", "1 ≤ 3 is true."],
    ["m", 2, 2, "Which three inequalities describe R?" + reg({ polys: [{ p: [[0, 0], [4, 0], [4, 4]], fill: true, nostroke: true }], lines: [[-1, -1, 7, 7, "gc"], [4, -1, 4, 7, "gc"], [-1, 0, 7, 0, "gc"]], texts: [[2.8, 1.2, "R"], [6.3, 5.4, "y = x"], [4.8, 6.4, "x = 4"]], alt: "A triangle R below y = x, to the left of x = 4 and above the x-axis" }), "y ≤ x, x ≤ 4, y ≥ 0", "y ≥ x, x ≤ 4, y ≥ 0", "y ≤ x, x ≥ 4, y ≥ 0", "y ≤ x, x ≤ 4, y ≤ 0", "Test (3, 1): 1 ≤ 3, 3 ≤ 4 and 1 ≥ 0."],
    ["n", 3, 2, "How many points with whole-number coordinates satisfy x ≥ 1, y ≥ 1 and x + y ≤ 4?", 6, 0, "(1, 1), (1, 2), (1, 3), (2, 1), (2, 2), (3, 1)."],
    ["n", 3, 3, "How many points with whole-number coordinates satisfy x > 0, y ≥ x and y < 4?", 6, 0, "(1, 1), (1, 2), (1, 3), (2, 2), (2, 3), (3, 3)."],
    ["t", 4, 3, "Describe how to draw the region y ≥ 1, x < 5 and y ≤ 2x − 1.", "Draw y = 1 solid (1), x = 5 dashed (1) and y = 2x − 1 solid (1). Shade the part above y = 1, to the left of x = 5 and below y = 2x − 1 (1)."]] });

MG("6.8", { t: "Similar shapes: area and volume", ref: "R12, G19", mg: "similar-shapes-area-volume.php", pdf: "6-similar-shapes2.pdf",
  goals: ["Find area and volume scale factors", "Go from a volume or area back to a length", "Solve problems with frustums and mixed information"],
  body: [
    "Double every side of a square and its area isn't doubled. It's **4 times** as big, because you've doubled it in two directions. Double the edges of a cube and its volume is **8 times** as big: three directions.",
    { table: [["Scale factor for", "In general", "If lengths are × 3"], ["length", "k", "× 3"], ["area", "k²", "× 9"], ["volume", "k³", "× 27"]] },
    "Everything goes through the **length** scale factor. If you're given areas, square root to get back to it. If you're given volumes, cube root. Then square or cube to get to wherever you're going.",
    "Two similar bottles hold 250 ml and 2000 ml. The volume scale factor is 2000 ÷ 250 = 8. The length scale factor is ∛8 = 2. So the area scale factor is 2² = 4: the label on the big one is 4 times the area.",
    "**Mass** goes up with volume, if they're made of the same material.",
    "A **frustum** is a cone with its top cut off. The small cone you removed is similar to the whole one. Find both volumes and subtract.",
    { anim: "similar" },
    { key: "Length k, area k², volume k³. Always go through k." }],
  an: "A giant 10 times your height would need 100 times as much skin but would weigh 1000 times as much. That's why giants couldn't really stand up: their legs would only be 100 times as thick.",
  eg: { q: "Two similar vases have surface areas of 180 cm² and 405 cm². The smaller one has a volume of 240 cm³. Find the volume of the larger one.", steps: [
    ["Area scale factor = 405 ÷ 180 = 2.25", "Start with the pair you know."],
    ["Length scale factor = √2.25 = 1.5", "Square root to get back to length."],
    ["Volume scale factor = 1.5³ = 3.375", "Cube to get to volume."],
    ["240 × 3.375 = 810 cm³", "Multiply, because you want the larger one."]] },
  tryit: { q: "Two similar cones have heights of 6 cm and 9 cm. The larger has a volume of 270 cm³. Find the volume of the smaller.", a: "Length scale factor 1.5, volume scale factor 3.375. 270 ÷ 3.375 = 80 cm³." },
  mis: ["Using the length scale factor for an area or a volume.", "Dividing the area scale factor by 2 instead of square rooting.", "Going straight from area to volume without finding the length scale factor."],
  qs: [
    ["n", 2, 1, "Two similar shapes have lengths in the ratio 1 : 4. The smaller has an area of 5 cm². What is the area of the larger, in cm²?", 80, 0, "5 × 4²."],
    ["n", 2, 1, "Two similar solids have lengths in the ratio 2 : 3. The smaller has a volume of 40 cm³. What is the volume of the larger, in cm³?", 135, 0, "40 × 1.5³."],
    ["n", 3, 2, "Two similar jugs have volumes of 64 cm³ and 1000 cm³. The smaller is 8 cm tall. How tall is the larger, in cm?", 20, 0, "The cube root of 15.625 is 2.5, and 8 × 2.5 = 20."],
    ["n", 3, 2, "Two similar boxes have surface areas of 72 cm² and 200 cm². The larger has a length of 15 cm. What is the matching length on the smaller, in cm?", 9, 0, "200 ÷ 72 = 2.77..., and its square root is {5//3}. 15 ÷ {5//3} = 9."],
    ["n", 4, 3, "Two similar statues have masses of 2 kg and 54 kg. It takes 0.3 litres of paint to cover the smaller. How many litres are needed for the larger?", 2.7, 0, "The volume scale factor is 27, so length is 3 and area is 9. 0.3 × 9 = 2.7."],
    ["a", 4, 3, "A cone has a radius of 6 cm and a height of 12 cm. The top 6 cm is cut off. Find the volume of the frustum that is left, in terms of π.", "126π", "The whole cone is 144π. The top is similar with a scale factor of {1//2}, so it's 144π ÷ 8 = 18π."],
    ["m", 1, 1, "The area scale factor is 49. What is the volume scale factor?", "343", "7", "98", "147", "√49 = 7, and 7³ = 343."]] });

MG("6.9", { t: "Enlarging with negative scale factors", ref: "G7, G8", mg: "negative-enlargement.php", pdf: "6-enlargement-negative-scale-factor.pdf", no: ["igcse_ed"],
  goals: ["Enlarge a shape by a negative scale factor", "Describe one fully", "Find the single transformation that does the same as two"],
  body: [
    "A negative scale factor works like a positive one, except that you go to the **other side of the centre**. The shape ends up **upside down** as well.",
    "For each corner, find how to get from the centre to it. Multiply that by the scale factor, and count from the centre again. With centre (1, 1) and scale factor −2, the corner (3, 2) is 2 right and 1 up. That becomes 4 left and 2 down, so it goes to (−3, −1).",
    { fig: G({ polys: [F([[1, 1], [3, 1], [1, 2]], "A"), F([[-2, -2], [-6, -2], [-2, -4]], "B")], pts: [[0, 0, "O", 9, 14]], lines: [[1, 2, -2, -4, "gl"], [3, 1, -6, -2, "gl"]], alt: "Triangle A in the top right and its enlargement B, twice as big and upside down, in the bottom left, with lines through the origin" }), cap: "Scale factor −2, centre (0, 0). The lines through matching corners all go through the centre." },
    "To **describe** one, look at the size: B is twice as big, so it's 2. It's upside down on the other side, so it's −2. Join matching corners with straight lines, and they cross **at the centre**.",
    "A scale factor of **−1** is the same as a rotation of 180° about the centre. −{1//2} gives a smaller shape, upside down.",
    "**Two transformations in a row.** Draw both and then compare the first shape with the last. A reflection in the y-axis and then in the x-axis is the same as a rotation of 180° about (0, 0).",
    { anim: "transform2d" },
    { key: "Negative: through the centre and out the other side." }],
  an: "A pinhole camera. Light from the scene goes in straight lines through a tiny hole and makes a picture on the back wall. It's a different size and upside down, because every line crosses at the hole.",
  eg: { q: "Triangle T has corners (2, 1), (4, 1) and (4, 2). Enlarge it by scale factor −{1//2} with centre (0, −1).", steps: [
    ["From (0, −1): (2, 2), (4, 2), (4, 3)", "Work out the journey from the centre to each corner: x − 0 and y + 1."],
    ["× −{1//2}: (−1, −1), (−2, −1), (−2, −1.5)", "Multiply each journey."],
    ["Corners: (−1, −2), (−2, −2), (−2, −2.5)", "Start from the centre (0, −1) and add."]] },
  tryit: { q: "The point (5, −2) is enlarged by scale factor −3 with centre (0, 0). Where does it go?", a: "(−15, 6)." },
  mis: ["Measuring from the origin when the centre is somewhere else.", "Getting the size right but not turning it upside down.", "Leaving out the centre when describing it."],
  qs: [
    ["a", 1, 1, "The point (3, 4) is enlarged by scale factor −2, centre (0, 0). Where does it go?", "(−6, −8)", "Multiply both by −2."],
    ["a", 2, 2, "The point (4, 5) is enlarged by scale factor −1, centre (2, 1). Where does it go?", "(0, −3)", "2 right and 4 up becomes 2 left and 4 down from (2, 1)."],
    ["m", 2, 2, "Describe the transformation from A to B." + G({ polys: [F([[1, 1], [2, 1], [2, 2]], "A"), F([[-3, -3], [-6, -3], [-6, -6]], "B")], alt: "A small triangle A in the top right and a bigger upside-down triangle B in the bottom left" }), "Enlargement, scale factor −3, centre (0, 0)", "Enlargement, scale factor 3, centre (0, 0)", "Rotation of 180° about (0, 0)", "Enlargement, scale factor −2, centre (0, 0)", "3 times as big, upside down and on the other side of (0, 0)."],
    ["m", 1, 2, "An enlargement with scale factor −1 is the same as", "a rotation of 180°", "a reflection", "a translation", "no change", "Every point goes the same distance through the centre."],
    ["a", 2, 3, "The point (−3, 6) is enlarged by scale factor −{1//3}, centre (3, 0). Where does it go?", "(5, −2)", "6 left and 6 up becomes 2 right and 2 down."],
    ["t", 3, 3, "A shape is reflected in the line y = x and then in the x-axis. Describe the single transformation that does the same thing. (Try the point (1, 0) and the point (0, 1).)", "(1, 0) goes to (0, 1) and then (0, −1) (1). It's a rotation of 90° clockwise (1) about (0, 0) (1)."]] });

const C = [0, 0], rr = 5, pt = a => at(C, rr, a);
const circ = (as, items, o = {}) => geo({ w: 250, pad: 22, items: [{ circle: [C, rr] }, ...items], ...o });
const V = (a, s) => ({ pt: pt(a), label: s, dot: false, dx: 13 * Math.cos(rad(a)), dy: -13 * Math.sin(rad(a)) + 5 });
MG("6.10", { t: "Circle theorems", ref: "G10, G9", mg: "circle-theorems.php", pdf: "6-circle-theorems.pdf",
  goals: ["Know all the circle theorems", "Use them to find angles", "Write reasons that get the marks"],
  body: [
    "These are facts about angles that are always true in a circle. You need to recognise the picture **and** know the words, because most questions ask for reasons.",
    { fig: circ([], [{ line: [pt(210), pt(75)] }, { line: [pt(330), pt(75)] }, { line: [pt(210), C] }, { line: [pt(330), C] }, { pt: C }, { ang: [pt(210), pt(75), pt(330)], label: "x" }, { ang: [pt(210), C, pt(330)], label: "2x" }], { alt: "An arrowhead: the angle at the centre is 2x and the angle at the edge is x" }), cap: "The angle at the **centre** is twice the angle at the **circumference**." },
    { fig: circ([], [{ line: [pt(180), pt(0)] }, { line: [pt(180), pt(60)] }, { line: [pt(0), pt(60)] }, { pt: C }, { ang: [pt(180), pt(60), pt(0)], right: true }], { alt: "A triangle on a diameter with a right angle at the edge" }), cap: "The angle in a **semicircle** is 90°." },
    { fig: circ([], [{ line: [pt(210), pt(110)] }, { line: [pt(330), pt(110)] }, { line: [pt(210), pt(55)] }, { line: [pt(330), pt(55)] }, { ang: [pt(210), pt(110), pt(330)], label: "x" }, { ang: [pt(210), pt(55), pt(330)], label: "x" }], { alt: "A bow tie: two angles at the edge from the same chord are both x" }), cap: "Angles in the **same segment** are equal." },
    { fig: circ([], [{ poly: [pt(200), pt(320), pt(40), pt(120)] }, { ang: [pt(120), pt(200), pt(320)], label: "a" }, { ang: [pt(320), pt(40), pt(120)], label: "b" }], { alt: "A quadrilateral with all four corners on the circle and opposite angles a and b" }), cap: "Opposite angles in a **cyclic quadrilateral** add up to 180°: a + b = 180°." },
    { fig: circ([], [{ line: [pt(270), pt(40)] }, { line: [pt(40), pt(150)] }, { line: [pt(150), pt(270)] }, { line: [[-6, -5], [6, -5]] }, { ang: [[6, -5], pt(270), pt(40)], label: "x" }, { ang: [pt(270), pt(150), pt(40)], label: "x" }], { alt: "A triangle in a circle with a tangent at its bottom corner. The angle between the tangent and a side equals the angle in the far corner" }), cap: "**Alternate segment theorem**: the angle between a tangent and a chord equals the angle in the alternate segment." },
    { list: ["A **tangent** meets a **radius** at 90°.", "Two **tangents** from the same point are **equal in length**.", "The line from the centre **perpendicular to a chord** cuts it in half."] },
    "Look out for hidden **isosceles triangles**. Any two radii make one.",
    { anim: "circletheorem" },
    { key: "Write the theorem in words. \"Arrowhead\" or \"bow tie\" doesn't get the mark." }],
  an: "Watching a stage from the back wall of a round theatre. Wherever you sit along that curve, the stage takes up the same angle of your view. That's angles in the same segment.",
  eg: { q: "A, B and C are on a circle with centre O. The tangent at A meets the line OB extended at T. Angle ACB = 32°. Find angle ATO. Give reasons.", steps: [
    ["Angle AOB = 2 × 32 = 64°", "The angle at the centre is twice the angle at the circumference."],
    ["Angle OAT = 90°", "A tangent meets a radius at 90°."],
    ["Angle ATO = 180 − 90 − 64 = 26°", "Angles in a triangle add up to 180°."]] },
  tryit: { q: "ABCD is a cyclic quadrilateral. Angle A is 3x and angle C is x + 40. Find x.", a: "Opposite angles add up to 180°: 4x + 40 = 180, so x = 35." },
  mis: ["Halving when you should double. The angle at the centre is the bigger one.", "Using the cyclic quadrilateral rule when one of the corners is the centre.", "Giving numbers without reasons."],
  qs: [
    ["n", 2, 1, "O is the centre. Find x." + circ([], [{ line: [pt(210), pt(80)] }, { line: [pt(330), pt(80)] }, { line: [pt(210), C] }, { line: [pt(330), C] }, { pt: C, label: "O", dy: 16, dx: 0 }, { ang: [pt(210), pt(80), pt(330)], label: "x" }, { ang: [pt(210), C, pt(330)], label: "118°", r: 24 }], { alt: "The angle at the centre is 118 degrees and the angle at the edge is x" }), 59, 0, "The angle at the centre is twice the angle at the circumference."],
    ["n", 2, 1, "AB is a diameter. Find x." + circ([], [{ line: [pt(180), pt(0)] }, { line: [pt(180), pt(70)] }, { line: [pt(0), pt(70)] }, V(180, "A"), V(0, "B"), { pt: C }, { ang: [pt(0), pt(180), pt(70)], label: "35°" }, { ang: [pt(180), pt(0), pt(70)], label: "x" }], { alt: "A triangle on diameter AB with an angle of 35 degrees at A and x at B" }), 55, 0, "The angle in a semicircle is 90°, so 180 − 90 − 35."],
    ["n", 2, 2, "Find x." + circ([], [{ poly: [pt(200), pt(320), pt(40), pt(120)] }, { ang: [pt(120), pt(200), pt(320)], label: "x" }, { ang: [pt(320), pt(40), pt(120)], label: "97°" }], { alt: "A cyclic quadrilateral with opposite angles x and 97 degrees" }), 83, 0, "Opposite angles in a cyclic quadrilateral add up to 180°."],
    ["n", 2, 2, "The line at the bottom is a tangent. Find x." + circ([], [{ line: [pt(270), pt(30)] }, { line: [pt(30), pt(140)] }, { line: [pt(140), pt(270)] }, { line: [[-6, -5], [6, -5]] }, { ang: [[6, -5], pt(270), pt(30)], label: "60°" }, { ang: [pt(270), pt(140), pt(30)], label: "x" }], { alt: "A tangent makes an angle of 60 degrees with a chord. x is in the opposite corner of the triangle" }), 60, 0, "The alternate segment theorem."],
    ["n", 3, 2, "TA and TB are tangents to a circle with centre O. Angle ATB = 48°. Find angle AOB, in degrees.", 132, 0, "OATB is a quadrilateral with two right angles: 360 − 90 − 90 − 48."],
    ["n", 3, 3, "A tangent of length 12 cm is drawn from T to a circle with a radius of 5 cm. How far is T from the centre, in cm?", 13, 0, "The tangent and radius meet at 90°: 5² + 12² = 13²."],
    ["n", 3, 3, "O is the centre. A and B are on the circle and angle OAB = 28°. C is on the major arc AB. Find angle ACB, in degrees.", 62, 0, "OA = OB, so angle AOB = 180 − 56 = 124°. Half of that is 62°."],
    ["t", 4, 3, "A, B, C and D are on a circle. Angle ABD = 41° and angle BDC = 35°. AC and BD cross at X. Find angle AXB and give reasons.", "Angle ACD = 41° (1), because angles in the same segment are equal (1). Angle DXC = 180 − 35 − 41 = 104° (1). Angle AXB = 104°, because vertically opposite angles are equal (1)."]] });

const cfp = [[0, 0], [10, 4], [20, 15], [30, 38], [40, 62], [50, 75], [60, 80]];
const sm = (P) => x => { let i = 0; while (i < P.length - 2 && x > P[i + 1][0]) i++; const m = P.map((p, j) => { if (j === 0) return (P[1][1] - p[1]) / (P[1][0] - p[0]); if (j === P.length - 1) return (p[1] - P[j - 1][1]) / (p[0] - P[j - 1][0]); return 2 / ((P[j + 1][0] - p[0]) / (P[j + 1][1] - p[1]) + (p[0] - P[j - 1][0]) / (p[1] - P[j - 1][1])); }), h = P[i + 1][0] - P[i][0], t = (x - P[i][0]) / h; return P[i][1] * (1 + 2 * t) * (1 - t) ** 2 + m[i] * h * t * (1 - t) ** 2 + P[i + 1][1] * t * t * (3 - 2 * t) + m[i + 1] * h * t * t * (t - 1); };
const cf = (o = {}) => graph({ x: [0, 60, 10], y: [0, 80, 10], sub: 2, h: 320, w: 340, xl: "Time (minutes)", yl: "Cumulative frequency", fns: [{ f: sm(cfp) }], pts: cfp.map(p => [...p]), alt: "Cumulative frequency curve through (10, 4), (20, 15), (30, 38), (40, 62), (50, 75) and (60, 80)", ...o });
const med = (() => { const f = sm(cfp), inv = y => { let a = 0, b = 60; for (let i = 0; i < 50; i++){ const m = (a + b) / 2; f(m) < y ? a = m : b = m; } return (a + b) / 2; }; return { q1: inv(20), m: inv(40), q3: inv(60), at45: f(45) }; })();
MG("6.11", { t: "Cumulative frequency", ref: "S3, S4", mg: "cumulative.php", pdf: "6-cumulative-frequency.pdf",
  goals: ["Complete a cumulative frequency table and draw the graph", "Estimate the median and the interquartile range", "Estimate how many are above or below a value"],
  body: [
    "**Cumulative** means adding up as you go. Cumulative frequency is a running total: how many values are **up to** that point.",
    { table: [["Time, t (min)", "Frequency", "Up to", "Cumulative frequency"], ["0 < t ≤ 10", "4", "10", "4"], ["10 < t ≤ 20", "11", "20", "15"], ["20 < t ≤ 30", "23", "30", "38"], ["30 < t ≤ 40", "24", "40", "62"], ["40 < t ≤ 50", "13", "50", "75"], ["50 < t ≤ 60", "5", "60", "80"]] },
    "Plot each total at the **top end** of its group, because that's where you've counted everyone in it. Join the points with a smooth curve. It should always go up, in a stretched S shape.",
    { fig: cf({ lines: [[0, 40, med.m, 40, "gl"], [med.m, 40, med.m, 0, "gl"]] }), cap: "80 people, so the median is at the 40th: about 31 minutes." },
    { list: ["**Median:** go across from **half** of the total, then down.", "**Lower quartile (LQ):** a quarter of the way up.", "**Upper quartile (UQ):** three quarters of the way up.", "**Interquartile range (IQR)** = UQ − LQ. It shows how spread out the middle half is."] },
    "To find **how many are more than** a value, go up from it and across. That gives how many are **below** it, so subtract from the total.",
    { anim: "cumfreq" },
    { key: "Plot at the end of each group, not the middle." }],
  an: "Counting people into a stadium. At 1 pm there are 4000 inside, at 2 pm 15 000. The number never goes down. The time when it was half full is the median arrival time.",
  eg: { q: "Use the graph above to estimate the interquartile range.", steps: [
    ["LQ: a quarter of 80 is 20", "Go across from 20 to the curve, then down."],
    [`About ${Math.round(med.q1)} minutes`, "Read it off the bottom axis."],
    ["UQ: three quarters of 80 is 60", "Go across from 60, then down."],
    [`About ${Math.round(med.q3)} minutes`, "Read this one off too."],
    [`IQR = ${Math.round(med.q3)} − ${Math.round(med.q1)} = ${Math.round(med.q3) - Math.round(med.q1)} minutes`, "Subtract. Anything close to this would be marked right."]] },
  tryit: { q: "Use the graph above to estimate how many people took more than 45 minutes.", a: `Up from 45 and across gives about ${Math.round(med.at45)}. That's how many took less. 80 − ${Math.round(med.at45)} = ${80 - Math.round(med.at45)} people.` },
  mis: ["Plotting at the midpoints. That's for frequency polygons.", "Finding half of the top number on the axis instead of half of the total.", "Giving the number below when the question asks for the number above."],
  qs: [
    ["n", 1, 1, "The frequencies are 5, 12, 18, 9 and 6. What is the third cumulative frequency?", 35, 0, "5 + 12 + 18."],
    ["m", 1, 1, "The group 20 < x ≤ 30 has a cumulative frequency of 41. Which point do you plot?", "(30, 41)", "(25, 41)", "(20, 41)", "(41, 30)", "At the top end of the group."],
    ["n", 2, 2, "120 people are shown on a cumulative frequency graph. At what cumulative frequency do you read off the upper quartile?", 90, 0, "Three quarters of 120."],
    ["n", 2, 2, "Use the graph to estimate the median, in minutes." + cf(), R(med.m, 0), 2, "Across from 40, then down."],
    ["n", 2, 2, "Use the graph to estimate how many people took 25 minutes or less." + cf(), Math.round(sm(cfp)(25)), 3, "Up from 25, then across."],
    ["n", 2, 3, "The lower quartile of some data is 18 and the interquartile range is 15. What is the upper quartile?", 33, 0, "18 + 15."],
    ["t", 3, 3, "Median wait at Hospital A: 42 min, IQR 30 min. Median wait at Hospital B: 35 min, IQR 12 min. Compare the waiting times.", "On average, people wait less time at B (1), because the median is lower: 35 instead of 42 (1). Waiting times at B are more consistent, because the IQR is smaller (1)."]] });

MG("6.12", { t: "Box plots", ref: "S4", mg: "box-plots.php", pdf: "6-box-plots.pdf", no: ["igcse_ed", "cie"],
  goals: ["Draw a box plot", "Find the quartiles of a list", "Compare two sets of data"],
  body: [
    "A box plot shows a set of data using just **five numbers**: the lowest value, the lower quartile, the median, the upper quartile and the highest value.",
    { fig: box({ rows: [[[12, 27, 35, 42, 55]]], x: [0, 60, 10], xl: "Height (cm)", alt: "Box plot from 12 to 55 with quartiles at 27 and 42 and the median at 35" }), cap: "Lowest 12, LQ 27, median 35, UQ 42, highest 55." },
    "The **box** holds the middle half of the data. The lines coming out of it (the whiskers) reach to the lowest and highest values. Each of the four sections has **a quarter of the data** in it. A longer section doesn't have more people in it. They're just more spread out.",
    "**From a list**, put it in order and find the median. The lower quartile is the median of the bottom half, and the upper quartile is the median of the top half. For n values the positions are {n + 1//4}, {n + 1//2} and {3(n + 1)//4}.",
    "**To compare** two box plots you need two sentences, and both need numbers and a meaning:",
    { list: ["Compare the **medians**: \"On average the girls were faster, because their median (14 min) is lower than the boys' (18 min).\"", "Compare the **spread**, with the IQR or the range: \"The boys' times varied more, because their IQR (8) is bigger than the girls' (6).\""] },
    { key: "One comment about average, one about spread, and both in the context of the question." }],
  an: "A one-line summary of a whole crowd: where it starts, where it ends, and where the middle half is standing.",
  eg: { q: "Find the five numbers for a box plot: 7, 3, 12, 9, 15, 4, 8, 20, 11, 6, 10", steps: [
    ["3, 4, 6, 7, 8, 9, 10, 11, 12, 15, 20", "Put them in order. There are 11."],
    ["Median: the 6th value = 9", "(11 + 1) ÷ 2 = 6."],
    ["LQ: the 3rd value = 6", "(11 + 1) ÷ 4 = 3."],
    ["UQ: the 9th value = 12", "3 × 3 = 9."],
    ["Lowest 3, highest 20", "That's everything you need to draw it."]] },
  tryit: { q: "A box plot has an IQR of 14, an upper quartile of 63 and a range of 40. The lowest value is 38. Find the lower quartile and the highest value.", a: "LQ = 63 − 14 = 49. Highest = 38 + 40 = 78." },
  mis: ["Saying that a longer section has more data in it.", "Comparing numbers without saying what they mean.", "Finding quartiles without putting the list in order."],
  qs: [
    ["n", 1, 1, "What is the interquartile range?" + box({ rows: [[[8, 16, 25, 40, 58]]], x: [0, 60, 10], xl: "Score", alt: "Box plot with lowest 8, quartiles 16 and 40, median 25 and highest 58" }), 24, 0, "40 − 16."],
    ["n", 1, 1, "What is the median?" + box({ rows: [[[22, 34, 46, 50, 58]]], x: [0, 60, 10], xl: "Mass (kg)", alt: "Box plot with lowest 22, quartiles 34 and 50, median 46 and highest 58" }), 46, 0, "The line inside the box."],
    ["n", 2, 2, "Find the upper quartile: 2, 5, 5, 7, 8, 10, 13, 14, 14, 17, 19, 21, 22, 25, 30", 21, 0, "15 values, so it's the 12th."],
    ["n", 1, 2, "80 people are shown on a box plot. How many are above the upper quartile?", 20, 0, "A quarter of them."],
    ["n", 2, 2, "The lowest value is 14, the range is 37 and the IQR is 12. What is the highest value?", 51, 0, "14 + 37. The IQR isn't needed."],
    ["t", 4, 3, "Compare the marks of the two classes." + box({ rows: [[[10, 22, 30, 36, 48], "Class A"], [[18, 32, 38, 42, 54], "Class B"]], x: [0, 60, 10], xl: "Mark", alt: "Class A: 10, 22, 30, 36, 48. Class B: 18, 32, 38, 42, 54" }), "Class B did better on average (1), because its median is 38 and Class A's is 30 (1). Class A's marks are more spread out (1), because its IQR is 14 and Class B's is 10 (1)."],
    ["m", 1, 1, "Which part of a box plot shows the middle 50% of the data?", "The box", "The whiskers", "The line in the box", "The left whisker and the box", "It runs from the lower quartile to the upper quartile."]] });

MG("6.13", { t: "Capture and recapture", ref: "S1, S5", mg: "capture-recapture.php", pdf: "6-capture-recapture-ws.pdf", no: ["igcse_ed", "cie"],
  goals: ["Estimate a population from two samples", "Explain why the method works", "State the assumptions"],
  body: [
    "How do you count the fish in a lake? You can't see them all, but you can estimate. Catch some, **mark** them, let them go, wait for them to mix, and catch some more. The fraction that are marked in the second catch tells you roughly what fraction of the **whole lake** you marked.",
    { list: ["Catch a sample and mark them all. Say 40.", "Let them go and wait.", "Catch a second sample. Say 50, and 8 of them are marked."] },
    "In the second sample, {8//50} are marked. If that's typical of the whole lake, then {40//N} = {8//50}, so N = {40 × 50//8} = 250 fish.",
    { key: "Population = {first sample × second sample//number marked in the second}" },
    "It only works if some things are true, and you're usually asked for one of these **assumptions**:",
    { list: ["The population hasn't changed: none have been born, died, arrived or left.", "The marked ones have mixed in properly with the rest.", "The marks haven't come off.", "Every one is equally likely to be caught."] },
    "If some of the marks came off, you'd find too few marked ones, so your estimate would be **too big**."],
  an: "Stir 10 blue sprinkles into a jar of white ones and shake it. Take out a spoonful. If one in twenty is blue, there must be about 200 sprinkles in the jar.",
  eg: { q: "Mo catches 60 beetles, marks them and lets them go. The next day he catches 45 and finds that 9 are marked. Estimate the population, and give one assumption.", steps: [
    ["{9//45} = {1//5} of the second sample are marked", "This is an estimate for the whole population."],
    ["60 is about {1//5} of the population", "Because he marked 60 altogether."],
    ["60 × 5 = 300 beetles", "The same as 60 × 45 ÷ 9."],
    ["Assume that no beetles were born, died, arrived or left", "Any one of the assumptions is fine."]] },
  tryit: { q: "30 birds are ringed. Later 48 are caught, and 5 have rings. Estimate the number of birds.", a: "30 × 48 ÷ 5 = 288 birds." },
  mis: ["Adding the two samples together.", "Dividing by the second sample instead of by the number that were marked.", "Giving an assumption that's too vague, such as \"it was fair\"."],
  qs: [
    ["n", 3, 1, "50 fish are marked. Later 80 are caught and 10 are marked. Estimate the number of fish.", 400, 0, "50 × 80 ÷ 10."],
    ["n", 3, 2, "24 frogs are tagged. Later 35 are caught and 7 have tags. Estimate the number of frogs.", 120, 0, "24 × 35 ÷ 7."],
    ["n", 3, 3, "There are about 600 deer in a park. 75 are tagged. A ranger then catches 40. How many would you expect to be tagged?", 5, 0, "{75//600} = {1//8}, and {1//8} of 40 = 5."],
    ["t", 1, 1, "Give one assumption you make when you use the capture–recapture method.", "Any one: the population hasn't changed; the marks haven't come off; the marked ones have mixed with the rest; all are equally likely to be caught (1)."],
    ["m", 1, 3, "Some of the tags fall off before the second sample. What happens to the estimate?", "It's too big", "It's too small", "It stays the same", "It becomes 0", "Fewer tagged ones are found, and you divide by that number."]] });
})();
