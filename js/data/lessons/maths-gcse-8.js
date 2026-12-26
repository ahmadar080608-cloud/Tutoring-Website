/* GCSE Maths, Grade 8/9 (Higher tier): lessons 8.1 to 8.11 */
(function(){
const { geo, graph, tab } = MD, R = (x, d = 2) => +x.toFixed(d), PI = Math.PI, rad = d => d * PI / 180, at = ([x, y], l, d) => [x + l * Math.cos(rad(d)), y + l * Math.sin(rad(d))];

MG("8.1", { t: "Quadratic simultaneous equations", ref: "A19", mg: "simultaneous-quadratic.php", pdf: "9-quadratic-simultaneous-equations.pdf",
  goals: ["Solve a linear and a quadratic equation together", "Pair up the answers correctly", "Say what the answers mean on a graph"],
  body: [
    "When one equation has squares in it, adding or subtracting won't get rid of a letter. Use **substitution** instead.",
    { list: ["Take the **linear** equation (the one without squares) and make x or y the subject.", "**Substitute** it into the other equation, in brackets.", "Expand, simplify, and get everything equal to 0.", "Solve the **quadratic**. You'll usually get two values.", "Put each one back into the **linear** equation to find its partner."] },
    "Choose whichever letter avoids fractions. From x − 2y = 5, use x = 2y + 5.",
    "**On a graph**, x² + y² = 25 is a circle with its centre at the origin and a radius of 5. The linear equation is a straight line. The two answers are the two points where the line cuts the circle.",
    { fig: graph({ x: [-6, 6, 2], y: [-6, 6, 2], sub: 2, w: 310, fns: [{ f: x => Math.sqrt(25 - x * x), from: -5, to: 5 }, { f: x => -Math.sqrt(25 - x * x), from: -5, to: 5 }, { f: x => x + 1, c: "gl2" }], pts: [[3, 4, "(3, 4)", 26, 2], [-4, -3, "(−4, −3)", -10, -9]], alt: "The circle x² + y² = 25 and the line y = x + 1 crossing at (3, 4) and (−4, −3)" }), cap: "x² + y² = 25 and y = x + 1" },
    "If you only get one answer, the line just touches the curve: it's a **tangent**. If the quadratic has no solutions, they never meet.",
    { key: "Give the answers in pairs. \"x = 3, y = 4 or x = −4, y = −3\"." }],
  an: "Walking in a straight line across a round pond. You cross the edge twice, once going in and once coming out. Each crossing is one place, so its x and its y belong together.",
  eg: { q: "Solve x² + y² = 20 and x + y = 6", steps: [
    ["y = 6 − x", "Rearrange the linear equation."],
    ["x² + (6 − x)² = 20", "Put it in place of y, in brackets."],
    ["x² + 36 − 12x + x² = 20", "Expand. (6 − x)² has three terms."],
    ["2x² − 12x + 16 = 0, so x² − 6x + 8 = 0", "Collect everything on one side, then divide by 2."],
    ["(x − 2)(x − 4) = 0, so x = 2 or x = 4", "Factorise and solve."],
    ["x = 2, y = 4 or x = 4, y = 2", "Put each x into y = 6 − x."]] },
  tryit: { q: "Solve y = x² − 3x and y = x + 5", a: "x² − 3x = x + 5, so x² − 4x − 5 = 0 and (x − 5)(x + 1) = 0. x = 5, y = 10 or x = −1, y = 4." },
  mis: ["Squaring wrongly: (6 − x)² = 36 − 12x + x², not 36 − x².", "Finding only the x values.", "Putting x back into the quadratic equation. It can give extra answers that don't work."],
  qs: [
    ["a", 5, 1, "Solve y = x² and y = x + 6. Write the solution with the larger x as (x, y).", "(3, 9)", "x² − x − 6 = 0, so x = 3 or −2. The other solution is (−2, 4)."],
    ["a", 5, 2, "Solve x² + y² = 13 and y = x + 1. Write the solution with the larger x as (x, y).", "(2, 3)", "2x² + 2x − 12 = 0, so x = 2 or −3. The other solution is (−3, −2)."],
    ["a", 5, 2, "Solve x² + y² = 34 and x + y = 8. Write the solution with the larger x as (x, y).", "(5, 3)", "x² + (8 − x)² = 34 gives x² − 8x + 15 = 0. The other solution is (3, 5)."],
    ["a", 5, 3, "Solve x² + y² = 10 and x − 2y = 5. Write the solution with the larger x as (x, y).", "(3, −1)", "(2y + 5)² + y² = 10 gives y² + 4y + 3 = 0, so y = −1 or −3. The other solution is (−1, −3)."],
    ["m", 1, 1, "Which is the best first step for x² + y² = 50 and y − 2x = 5?", "y = 2x + 5", "y² = 50 − x²", "Add the equations", "x = y − 5", "Make y the subject of the linear equation."],
    ["m", 1, 2, "You substitute and get x² − 6x + 9 = 0. What does that tell you about the line and the curve?", "The line is a tangent to the curve", "They don't meet", "They meet at two points", "The line goes through the origin", "(x − 3)² = 0 has only one solution."],
    ["t", 5, 3, "Solve x² + y² = 29 and 2x − y = 1.", "y = 2x − 1 (1). x² + (2x − 1)² = 29 (1). 5x² − 4x − 28 = 0 (1). (5x − 14)(x + 2) = 0, so x = 2.8 or x = −2 (1). x = 2.8, y = 4.6 or x = −2, y = −5 (1)."]] });

const cur = (f, o = {}) => graph({ x: [-6, 6, 2], y: [-6, 6, 2], sub: 2, w: 310, fns: [{ f: x => (x - 2) ** 2 - 3 }, { f, c: "gl2" }], ...o });
MG("8.2", { t: "Transforming graphs: y = f(x)", ref: "A13", mg: "transforming-graphs.php", pdf: "9-transforming-graphs.pdf", no: ["cie"],
  goals: ["Translate a graph", "Reflect a graph in the axes", "Work out where a point goes"],
  body: [
    "f(x) stands for any graph at all. Changing the equation slightly moves the whole graph in a way you can predict.",
    { table: [["New equation", "What happens", "Point (x, y) goes to"], ["y = f(x) + a", "moves up by a", "(x, y + a)"], ["y = f(x + a)", "moves left by a", "(x − a, y)"], ["y = −f(x)", "reflected in the x-axis", "(x, −y)"], ["y = f(−x)", "reflected in the y-axis", "(−x, y)"]] },
    { fig: cur(x => (x + 2) ** 2 - 3, { alt: "A U-shaped curve with its lowest point at (2, −3) and the same curve moved 4 to the left" }), cap: "The green curve is y = f(x). The red one is y = f(x + 4): it has moved 4 to the **left**." },
    "**Outside the bracket** changes the **y** values, and does just what you'd expect: + 3 goes up 3.",
    "**Inside the bracket** changes the **x** values, and does the **opposite** of what you'd expect: f(x + 3) goes **left** 3, and f(x − 3) goes right 3.",
    "**Why left?** If f has its lowest point at x = 2, then f(x + 4) has its lowest point when x + 4 = 2, which is x = −2. You need a smaller x to get to the same place.",
    { fig: cur(x => -((x - 2) ** 2 - 3), { alt: "A U-shaped curve with its lowest point at (2, −3) and its reflection in the x-axis with a highest point at (2, 3)" }), cap: "y = −f(x) turns it upside down. Points on the x-axis stay where they are." },
    { anim: "transform" },
    { key: "Outside: up and down, as you'd expect. Inside: left and right, backwards." }],
  an: "Setting your alarm 30 minutes earlier doesn't change what happens in your morning. It just happens sooner. f(x + 3) is the same graph, with everything happening 3 earlier.",
  eg: { q: "The graph of y = f(x) has a turning point at (4, −1). Write down the turning point of (a) y = f(x − 2) (b) y = −f(x) + 5", steps: [
    ["(a) Inside the bracket, − 2: move right 2", "Inside does the opposite of what it looks like."],
    ["(6, −1)", "Only the x value changes."],
    ["(b) −f(x) first: (4, 1)", "Reflecting in the x-axis changes the sign of y."],
    ["Then + 5: (4, 6)", "Then move up 5."]] },
  tryit: { q: "The graph of y = x² is moved by the vector {v:3,−4}. What is its new equation?", a: "Right 3 is (x − 3) inside, and down 4 is − 4 outside: y = (x − 3)² − 4." },
  mis: ["Moving f(x + 3) to the right.", "Mixing up −f(x) and f(−x). The minus outside changes y, and the minus inside changes x.", "Changing the shape. All of these keep it the same size."],
  qs: [
    ["a", 1, 1, "y = f(x) has a turning point at (3, −2). What is the turning point of y = f(x) + 6?", "(3, 4)", "Up 6."],
    ["a", 1, 2, "y = f(x) has a turning point at (3, −2). What is the turning point of y = f(x + 5)?", "(−2, −2)", "Left 5."],
    ["a", 1, 2, "y = f(x) has a turning point at (3, −2). What is the turning point of y = −f(x)?", "(3, 2)", "Reflect in the x-axis."],
    ["a", 1, 2, "y = f(x) has a turning point at (3, −2). What is the turning point of y = f(−x)?", "(−3, −2)", "Reflect in the y-axis."],
    ["m", 2, 2, "The green curve is y = f(x). What is the equation of the red curve?" + cur(x => (x - 2) ** 2, { alt: "A green U-shaped curve with its lowest point at (2, −3) and a red one the same shape with its lowest point at (2, 0)" }), "y = f(x) + 3", "y = f(x + 3)", "y = f(x) − 3", "y = f(x − 3)", "It has moved straight up 3."],
    ["m", 2, 3, "y = sin x is moved 90° to the left. Which equation is that?", "y = sin(x + 90)", "y = sin(x − 90)", "y = sin x + 90", "y = −sin x", "Left means + inside. (It's the same graph as y = cos x.)"],
    ["a", 2, 3, "y = f(x) has a turning point at (−1, 7). What is the turning point of y = −f(x − 4)?", "(3, −7)", "Right 4, then reflect in the x-axis."]] });

MG("8.3", { t: "Algebraic proof", ref: "A6, N4", mg: "proof.php", pdf: "9-proof.pdf", no: ["cie"],
  goals: ["Write even, odd and consecutive numbers with algebra", "Prove a statement for every number", "Disprove one with a counterexample"],
  body: [
    "Trying a few numbers isn't a proof. It might fail for the next one. Algebra lets you check **every** number at once.",
    { table: [["What you want", "How to write it"], ["any whole number", "n"], ["an even number", "2n"], ["an odd number", "2n + 1 (or 2n − 1)"], ["consecutive numbers", "n, n + 1, n + 2"], ["consecutive even numbers", "2n, 2n + 2"], ["consecutive odd numbers", "2n + 1, 2n + 3"], ["a multiple of 5", "5n"], ["two different odd numbers", "2n + 1 and 2m + 1"]] },
    "**What to aim for.** To prove something is even, write it as **2(something)**. For a multiple of 8, aim for **8(something)**. For an odd number, 2(something) + 1. For a square number, (something)².",
    "**How to set it out:** write the numbers with algebra, do what the question says, expand and simplify, factorise to show what you're aiming for, and then **finish with a sentence**.",
    "If the two numbers don't have to be connected, use **different letters**. Using n for both would only prove it when they're the same.",
    "**To disprove** a statement you only need one example that doesn't work: a **counterexample**. \"All primes are odd\" is false, because 2 is prime.",
    "An **identity** (≡) is an equation that's true for every value. Start with one side and work until you reach the other. Don't move things across.",
    { anim: "dotproof" },
    { key: "End with a conclusion: \"This is 4 × a whole number, so it's a multiple of 4.\"" }],
  an: "If you check ten swans and they're all white, you haven't proved that all swans are white. But one black swan proves that they aren't.",
  eg: { q: "Prove that the difference between the squares of two consecutive odd numbers is always a multiple of 8.", steps: [
    ["2n + 1 and 2n + 3", "Two odd numbers in a row, for any whole number n."],
    ["(2n + 3)² − (2n + 1)²", "Turn the words into algebra."],
    ["(4n² + 12n + 9) − (4n² + 4n + 1)", "Expand each one, and keep the second in brackets because it's all being subtracted."],
    ["8n + 8 = 8(n + 1)", "Simplify, then factorise out the 8."],
    ["n + 1 is a whole number, so 8(n + 1) is a multiple of 8", "The conclusion gets the last mark."]] },
  tryit: { q: "Prove that the sum of any three consecutive whole numbers is a multiple of 3.", a: "n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1), which is 3 times a whole number." },
  mis: ["Testing numbers instead of using algebra.", "Losing a sign when you subtract a bracket.", "Stopping before you write a conclusion."],
  qs: [
    ["m", 1, 1, "Which of these is always odd, for any whole number n?", "2n + 5", "n + 1", "3n", "2n + 4", "2n is even, and even + odd is odd."],
    ["m", 1, 1, "Which expression stands for the product of two consecutive even numbers?", "2n(2n + 2)", "n(n + 2)", "2n(2n + 1)", "2n + 2n + 2", "The next even number after 2n is 2n + 2."],
    ["t", 3, 1, "Prove that the sum of two odd numbers is always even.", "2n + 1 + 2m + 1 (1) = 2n + 2m + 2 = 2(n + m + 1) (1). This is 2 × a whole number, so it's even (1)."],
    ["t", 3, 2, "Prove that (n + 4)² − (n − 2)² is a multiple of 12 for every whole number n.", "n² + 8n + 16 − (n² − 4n + 4) (1) = 12n + 12 (1) = 12(n + 1), which is a multiple of 12 (1)."],
    ["t", 3, 2, "Prove that the square of an odd number is always odd.", "(2n + 1)² = 4n² + 4n + 1 (1) = 2(2n² + 2n) + 1 (1). This is one more than an even number, so it's odd (1)."],
    ["t", 4, 3, "Prove that the sum of the squares of two consecutive whole numbers is always odd.", "n² + (n + 1)² (1) = n² + n² + 2n + 1 (1) = 2(n² + n) + 1 (1). This is one more than an even number, so it's odd (1)."],
    ["t", 2, 2, "Rob says, \"n² + n + 11 is prime for every whole number n.\" Find a counterexample.", "n = 10 gives 121 (1), which is 11 × 11, so it isn't prime (1). (n = 11 also works.)"],
    ["t", 3, 3, "Prove that 5(2x − 1) − 2(x − 4) ≡ 8x + 3.", "10x − 5 (1) − 2x + 8 (1) = 8x + 3 (1)."]] });

MG("8.4", { t: "Completing the square", ref: "A11, A18", mg: "completing-the-square.php", pdf: "9-completing-the-square.pdf",
  goals: ["Write a quadratic as (x + a)² + b", "Read off the turning point", "Solve an equation this way, including when there's a number in front of x²"],
  body: [
    "**Completing the square** means rewriting x² + bx + c so that x only appears once, inside a squared bracket.",
    { list: ["**Halve** the number in front of x and put it in the bracket: x² + 6x + 2 starts with (x + 3)².", "That gives x² + 6x + **9**, which has 9 too many, so **take it off**.", "Then add on the number from the end: (x + 3)² − 9 + 2 = **(x + 3)² − 7**."] },
    { key: "x² + bx + c = (x + {b//2})² − ({b//2})² + c" },
    "**The turning point.** A square can't be less than 0, so the smallest that (x + 3)² − 7 can be is −7. That happens when the bracket is 0, at x = −3. So the turning point of y = (x + 3)² − 7 is **(−3, −7)**. The x value has the opposite sign to the number in the bracket.",
    "**Solving:** (x + 3)² − 7 = 0 gives (x + 3)² = 7, so x + 3 = ±√7 and x = −3 ± √7. This is where the quadratic formula comes from.",
    "**If there's a number in front of x²**, take it out of the x² and x terms first. 2x² − 12x + 23 = 2[x² − 6x] + 23 = 2[(x − 3)² − 9] + 23 = 2(x − 3)² + 5. Remember to multiply the −9 by the 2.",
    { anim: "quadratic" }],
  an: "You have a square of carpet and two equal strips, and you put one strip along each of two sides. It's nearly a bigger square, but there's a small corner missing. You add the corner to complete it, and then take it off again to keep things fair.",
  eg: { q: "By completing the square, find the turning point of y = x² − 5x + 9.", steps: [
    ["(x − {5//2})²", "Half of −5. Fractions are fine."],
    ["(x − {5//2})² − {25//4} + 9", "Take off ({5//2})² = {25//4}."],
    ["(x − {5//2})² + {11//4}", "−{25//4} + {36//4} = {11//4}."],
    ["({5//2}, {11//4})", "The bracket is 0 when x = {5//2}. What's left is the y value."]] },
  tryit: { q: "Solve x² + 8x + 5 = 0 by completing the square. Give exact answers.", a: "(x + 4)² − 16 + 5 = 0, so (x + 4)² = 11 and x = −4 ± √11." },
  mis: ["Forgetting to subtract the square of the half.", "Getting the sign of the x-coordinate wrong. (x + 3)² means x = −3.", "Forgetting ± when you square root."],
  qs: [
    ["a", 2, 1, "Write x² + 10x + 7 in the form (x + a)² + b", "(x + 5)² − 18", "(x + 5)² − 25 + 7."],
    ["a", 2, 1, "Write x² − 4x + 9 in the form (x + a)² + b", "(x − 2)² + 5", "(x − 2)² − 4 + 9."],
    ["a", 3, 2, "Find the turning point of y = x² + 12x + 30.", "(−6, −6)", "(x + 6)² − 36 + 30."],
    ["a", 1, 1, "Write down the turning point of y = (x − 7)² + 2.", "(7, 2)", "The bracket is 0 when x = 7."],
    ["m", 3, 2, "Solve x² − 6x − 1 = 0. Give exact answers.", "3 ± √10", "−3 ± √10", "3 ± √8", "6 ± √10", "(x − 3)² = 10."],
    ["a", 4, 3, "Write 2x² + 8x + 3 in the form a(x + b)² + c", "2(x + 2)² − 5", "2[(x + 2)² − 4] + 3 = 2(x + 2)² − 8 + 3."],
    ["n", 2, 3, "What is the smallest possible value of x² − 14x + 60?", 11, 0, "(x − 7)² − 49 + 60."],
    ["t", 3, 3, "Show that x² + 6x + 11 is positive for every value of x.", "x² + 6x + 11 = (x + 3)² + 2 (1). A square is never negative (1), so it's always at least 2 (1)."]] });

MG("8.5", { t: "The nth term of a quadratic sequence", ref: "A25, A24", mg: "quadratic-nth-term.php", pdf: "8-quadratic-sequences.pdf", no: ["igcse_ed"],
  goals: ["Recognise a quadratic sequence", "Find its nth term", "Check whether a number is in it"],
  body: [
    "In an arithmetic sequence the differences are all the same. In a **quadratic** sequence the differences change, but the **second differences** (the differences between the differences) are all the same.",
    { table: [["Sequence", "5", "12", "23", "38", "57"], ["1st difference", "", "+7", "+11", "+15", "+19"], ["2nd difference", "", "", "+4", "+4", "+4"]] },
    "The nth term looks like **an² + bn + c**. Here's how to find it:",
    { list: ["**a is half of the second difference.** 4 ÷ 2 = 2, so it starts with 2n².", "Write out 2n²: 2, 8, 18, 32, 50.", "**Subtract** it from the sequence: 5 − 2 = 3, 12 − 8 = 4, 23 − 18 = 5, 38 − 32 = 6. That leaves 3, 4, 5, 6.", "Find the nth term of **what's left**: n + 2.", "Put them together: **2n² + n + 2**."] },
    "Always check with a term you haven't used much: n = 5 gives 50 + 5 + 2 = 57. Right.",
    "**Is a number in the sequence?** Put the nth term equal to it and solve the quadratic. You need a **positive whole number** for n.",
    { anim: "sequence" },
    { key: "Halve the second difference. Then subtract an² and deal with what's left." }],
  an: "A car at a steady speed covers the same distance every second: arithmetic. A car that's accelerating covers more each second, but the extra amount is always the same. That's a quadratic sequence.",
  eg: { q: "Find the nth term of 1, 3, 9, 19, 33, ...", steps: [
    ["First differences: 2, 6, 10, 14. Second: 4, 4, 4", "The second differences are the same, so it's quadratic."],
    ["a = 2, so start with 2n²", "Half of 4."],
    ["1 − 2 = −1, 3 − 8 = −5, 9 − 18 = −9, 19 − 32 = −13", "Take 2n² away from each term."],
    ["−1, −5, −9, −13 has nth term −4n + 3", "It goes down in 4s."],
    ["2n² − 4n + 3", "Check n = 5: 50 − 20 + 3 = 33."]] },
  tryit: { q: "The nth term of a sequence is n² + 3n. Is 108 in the sequence?", a: "n² + 3n − 108 = 0, so (n + 12)(n − 9) = 0. n = 9, so yes: it's the 9th term." },
  mis: ["Using the whole of the second difference as a, instead of half.", "Subtracting the wrong way round. It's sequence − an².", "Forgetting the last part (bn + c)."],
  qs: [
    ["n", 2, 1, "Here is a quadratic sequence: 2, 5, 10, 17, 26, ... What is the next term?", 37, 0, "The differences are 3, 5, 7, 9, 11."],
    ["n", 2, 1, "The nth term of a sequence is 3n² − n. What is the 6th term?", 102, 0, "108 − 6."],
    ["a", 4, 2, "Find the nth term of 4, 9, 16, 25, 36, ...", ["n² + 2n + 1", "(n + 1)²"], "The second difference is 2, so n². What's left is 3, 5, 7: 2n + 1."],
    ["a", 4, 2, "Find the nth term of 6, 13, 24, 39, 58, ...", "2n² + n + 3", "The second difference is 4. What's left is 4, 5, 6, 7: n + 3."],
    ["a", 4, 3, "Find the nth term of 0, 5, 14, 27, 44, ...", "2n² − n − 1", "The second difference is 4. What's left is −2, −3, −4: −n − 1."],
    ["a", 4, 3, "Find the nth term of 8, 9, 8, 5, 0, ...", "5 + 4n − n²", "The second difference is −2, so −n². What's left is 9, 13, 17: 4n + 5."],
    ["n", 3, 3, "The nth term of a sequence is n² + 5n − 2. Which term is equal to 64?", 6, 0, "n² + 5n − 66 = 0, so (n + 11)(n − 6) = 0."]] });

const qg = (r1, r2, inside) => { const f = x => (x - r1) * (x - r2), xs = MD.rng(r1, r2, (r2 - r1) / 30); return graph({ x: [-4, 6, 2], y: [-8, 8, 4], h: 250, w: 300, sub: 2, fns: [{ f, c: "gc" }], polys: inside ? [{ p: xs.map(x => [x, f(x)]), fill: true, nostroke: true }] : [], alt: `A U-shaped curve crossing the x-axis at ${r1} and ${r2}` }); };
MG("8.6", { t: "Quadratic inequalities", ref: "A22", mg: "quadratic-inequalities.php", pdf: "9-quadratic-inequalities.pdf", no: ["cie"],
  goals: ["Solve a quadratic inequality using a sketch", "Decide between one interval and two", "Find the integers that fit"],
  body: [
    "Solving x² − 2x − 3 < 0 means finding which values of x make it negative. The best way is to **sketch the graph** and look.",
    { list: ["Get 0 on one side.", "**Solve it as an equation** to find where it crosses the x-axis. These are called the critical values.", "**Sketch** the curve: a U shape through those points.", "**< 0** means below the axis. **> 0** means above it.", "Write down the x values."] },
    { fig: qg(-1, 3, true), cap: "x² − 2x − 3 is below 0 between −1 and 3." },
    "**Below** the axis (< 0) is the part **between** the roots, and you can write it as **one** inequality: −1 < x < 3.",
    "**Above** the axis (> 0) is the two outside parts, and that needs **two** separate inequalities: x < −1 **or** x > 3. You can't join them up.",
    "If you had to multiply by −1 to get a positive x², remember to turn the sign round.",
    "**x² < 25** isn't just x < 5. It's −5 < x < 5. And x² > 25 is x < −5 or x > 5.",
    { key: "Less than 0: between. More than 0: outside." }],
  an: "Think of the curve as a valley and the x-axis as sea level. \"Less than 0\" asks where you'd be under water: between the two shores. \"More than 0\" is the dry land on either side.",
  eg: { q: "Solve 2x² + 3x > 20", steps: [
    ["2x² + 3x − 20 > 0", "Get 0 on one side."],
    ["(2x − 5)(x + 4) = 0, so x = 2.5 or x = −4", "Solve it as an equation. 2 × −20 = −40: use 8 and −5."],
    ["A U shape crossing at −4 and 2.5", "Sketch it."],
    ["x < −4 or x > 2.5", "More than 0 means above the axis: the two outside parts."]] },
  tryit: { q: "Find the integers that satisfy x² − 5x + 4 ≤ 0.", a: "(x − 1)(x − 4) = 0. Between the roots: 1 ≤ x ≤ 4, so 1, 2, 3 and 4." },
  mis: ["Writing x < −1 and x < 3 by copying the sign for each root.", "Writing the outside parts as one: 3 < x < −1 doesn't make sense.", "Forgetting the negative root: x² < 25 isn't just x < 5."],
  qs: [
    ["a", 3, 1, "Solve x² − 7x + 10 < 0", "2 < x < 5", "Between the roots."],
    ["m", 3, 1, "Solve x² + x − 12 > 0", "x < −4 or x > 3", "−4 < x < 3", "x > −4 or x > 3", "x < −3 or x > 4", "(x + 4)(x − 3), and above the axis is outside the roots."],
    ["a", 2, 2, "Solve x² ≤ 36", "−6 ≤ x ≤ 6", "Between −6 and 6, including both. Type ≤ as <=."],
    ["m", 3, 2, "Solve x² > 4x", "x < 0 or x > 4", "x > 4", "0 < x < 4", "x > 0", "x² − 4x > 0, so x(x − 4) > 0."],
    ["a", 4, 3, "Solve 2x² − x − 6 ≤ 0", ["−{3//2} ≤ x ≤ 2", "−1.5 ≤ x ≤ 2"], "(2x + 3)(x − 2) = 0, and it's between them."],
    ["n", 4, 3, "How many integers satisfy x² − 3x − 10 < 0?", 6, 0, "−2 < x < 5: −1, 0, 1, 2, 3, 4."],
    ["t", 3, 2, "Meg solves x² − 9 > 0 and writes x > 3. What has she missed? Give the full solution.", "She has missed the part to the left of −3 (1). The roots are 3 and −3 (1), so it's x < −3 or x > 3 (1)."]] });

const vt = (o = {}) => graph({ x: [0, 20, 5], y: [0, 12, 2], h: 250, w: 340, xl: "Time (s)", yl: "Velocity (m/s)", lines: [[0, 0, 5, 10, "gc"], [5, 10, 12, 10, "gc"], [12, 10, 20, 0, "gc"]], alt: "Velocity–time graph: from 0 to 10 m/s in 5 seconds, steady until 12 seconds, then slowing to 0 at 20 seconds", ...o });
const vc = x => 12 * (1 - Math.exp(-x / 3)), V3 = [0, 2, 4, 6, 8].map(vc);
MG("8.7", { t: "Velocity–time graphs", ref: "A15, R15, A14", mg: "velocity-time-graphs.php", pdf: "9-velocity-time-graphs.pdf",
  goals: ["Find acceleration from the gradient", "Find distance from the area underneath", "Estimate both when the graph is a curve"],
  body: [
    "On a velocity–time graph the side axis is **how fast**, not how far. So a flat line means **steady speed**, not stopped.",
    { fig: vt(), cap: "Speeding up, steady at 10 m/s, then slowing down to a stop." },
    { list: ["**Gradient = acceleration**, in m/s². Speeding up is positive and slowing down is negative (deceleration).", "**Area under the graph = distance travelled**, in m."] },
    "Here the acceleration in the first part is 10 ÷ 5 = 2 m/s². The distance is the area of the trapezium: ½ × (20 + 7) × 10 = 135 m.",
    "**Why area?** At a steady 10 m/s for 7 seconds you go 70 m, which is the height × width of the rectangle. The same idea works for any shape.",
    "**When it's a curve:** for the acceleration at one moment, draw a **tangent** (a straight line that just touches the curve there) and find its gradient. For the average acceleration, join the two end points.",
    "For the area, split it into **strips** of equal width and make each one a triangle or a trapezium. If the tops of your strips are **below** the curve you get an **underestimate**, and if they're above it, an overestimate.",
    { anim: "vtgraph" },
    { key: "Gradient is acceleration. Area is distance." }],
  an: "The speedometer of a car, drawn over time. How quickly the needle moves is the acceleration. How far you've gone is how fast × how long, added up over the whole trip.",
  eg: { q: "The curve shows the velocity of a runner. Estimate the distance run in 8 seconds, using 4 strips." + graph({ x: [0, 8, 2], y: [0, 12, 2], h: 240, w: 320, xl: "Time (s)", yl: "Velocity (m/s)", fns: [{ f: vc }], lines: [0, 2, 4, 6].map((t, i) => [t, V3[i], t + 2, V3[i + 1], "gl"]).concat([2, 4, 6, 8].map((t, i) => [t, 0, t, V3[i + 1], "gl"])), alt: "A velocity curve rising quickly and then levelling off, divided into 4 strips of width 2 seconds" }), steps: [
    [`Heights: 0, ${V3.slice(1).map(v => v.toFixed(1)).join(", ")}`, "Read the curve at 0, 2, 4, 6 and 8 seconds."],
    [`Triangle: ½ × 2 × ${V3[1].toFixed(1)} = ${V3[1].toFixed(1)}`, "The first strip starts from 0."],
    [`Trapeziums: ${[1, 2, 3].map(i => `½(${V3[i].toFixed(1)} + ${V3[i + 1].toFixed(1)}) × 2 = ${(+V3[i].toFixed(1) + +V3[i + 1].toFixed(1)).toFixed(1)}`).join(", ")}`, "Each strip is 2 wide."],
    [`Total ≈ ${(+V3[1].toFixed(1) + [1, 2, 3].reduce((s, i) => s + +V3[i].toFixed(1) + +V3[i + 1].toFixed(1), 0)).toFixed(1)} m`, "Add them up."],
    ["It's an underestimate", "The tops of the strips are below the curve."]] },
  tryit: { q: "A train speeds up from 0 to 20 m/s in 40 seconds, and then travels at 20 m/s for T seconds. It goes 1000 m altogether. Find T.", a: "The triangle is ½ × 40 × 20 = 400 m. That leaves 600 m at 20 m/s, so T = 30." },
  mis: ["Reading a flat line as \"stopped\".", "Finding distance by reading off the side axis.", "Finding the gradient of a line from the origin when the question asks for a tangent."],
  qs: [
    ["n", 1, 1, "What is the acceleration in the first 5 seconds, in m/s²?" + vt(), 2, 0, "10 ÷ 5."],
    ["n", 2, 1, "What is the deceleration in the last part, in m/s²?" + vt(), 1.25, 0, "10 ÷ 8."],
    ["n", 2, 2, "How far does it travel in the first 12 seconds, in m?" + vt(), 95, 0, "½ × 5 × 10 = 25, plus 7 × 10 = 70."],
    ["n", 3, 2, "What is the average speed for the whole 20 seconds, in m/s?" + vt(), 6.75, 0, "135 m ÷ 20 s."],
    ["m", 1, 1, "What does the area under a velocity–time graph tell you?", "The distance travelled", "The acceleration", "The average speed", "The time taken", "Velocity × time."],
    ["n", 4, 3, "A car slows down steadily from 24 m/s to 0 and travels 108 m while it's doing it. How many seconds does it take?", 9, 0, "½ × t × 24 = 108."],
    ["n", 3, 3, "A curve is split into strips 5 seconds wide. The velocities at 0, 5, 10 and 15 seconds are 0, 6, 9 and 10 m/s. Use trapeziums to estimate the distance, in m.", 100, 0, "15 + 37.5 + 47.5."],
    ["t", 2, 3, "How do you estimate the acceleration at t = 4 on a curved velocity–time graph?", "Draw a tangent to the curve at t = 4 (1). Find its gradient: change in velocity ÷ change in time (1)."]] });

const C = [0, 0], pt = a => at(C, 5, a), cir = (it, alt) => geo({ w: 260, pad: 24, items: [{ circle: [C, 5] }, ...it], alt }), VL = (a, s) => ({ pt: pt(a), label: s, dot: false, dx: 13 * Math.cos(rad(a)), dy: -13 * Math.sin(rad(a)) + 5 });
MG("8.8", { t: "Proving the circle theorems", ref: "G10, G6", mg: "proof-of-circle-theorems.php", pdf: "9-proof-of-circle-theorems.pdf", no: ["igcse_ed", "cie"],
  goals: ["Prove that the angle at the centre is twice the angle at the circumference", "Use it to prove the other theorems", "Set out a geometric proof"],
  body: [
    "You already know what the circle theorems say. Here you explain **why** they're true. Nearly all of them come from one idea: **radii make isosceles triangles**.",
    { fig: cir([{ line: [pt(215), pt(80)] }, { line: [pt(320), pt(80)] }, { line: [pt(215), C] }, { line: [pt(320), C] }, { line: [pt(80), pt(260)], dash: true }, { pt: C }, VL(215, "A"), VL(320, "B"), VL(80, "C"), VL(260, "D"), { text: [.9, .35], s: "O", c: "mv" }], "Points A, B and C on a circle with centre O. A dashed line goes from C through O to D") },
    "**Theorem 1: the angle at the centre is twice the angle at the circumference.**",
    { list: ["Draw the line from C through O. Let angle OCA = x and angle OCB = y.", "OA = OC (radii), so triangle OAC is isosceles and angle OAC = x too.", "Angle AOD = 2x, because the exterior angle of a triangle equals the two opposite interior angles added together.", "In the same way, angle BOD = 2y.", "Angle AOB = 2x + 2y = 2(x + y), and angle ACB = x + y. So the angle at the centre is twice the angle at the circumference."] },
    "Once you've got that one, **the others are quick**, because you're allowed to use it:",
    { list: ["**Semicircle:** if AB is a diameter, the angle at the centre is 180°, so the angle at the circumference is half of that: 90°.", "**Same segment:** both angles are half of the same angle at the centre, so they're equal.", "**Cyclic quadrilateral:** if opposite angles are a and c, the two angles at the centre are 2a and 2c. They go all the way round, so 2a + 2c = 360° and a + c = 180°."] },
    "**Alternate segment:** the tangent makes 90° with the radius. If the angle between the tangent and the chord is x, then the angle between the chord and the radius is 90 − x. The triangle with two radii has angles 90 − x, 90 − x and 2x. The angle at the circumference is half of 2x, which is x.",
    { key: "Label one angle x, look for radii, and give a reason for every step." }],
  an: "The first theorem is the foundations of a house. It takes the most work, but once it's there you can put up the other walls quickly by standing on it.",
  eg: { q: "AB is a diameter of a circle with centre O. C is on the circumference. Prove that angle ACB = 90°, without using any other circle theorem.", steps: [
    ["Draw OC", "It splits the triangle into two, and it's another radius."],
    ["OA = OC, so angle OCA = angle OAC = x", "Radii are equal, and base angles of an isosceles triangle are equal."],
    ["OB = OC, so angle OCB = angle OBC = y", "The same reason."],
    ["x + x + y + y = 180", "Angles in triangle ABC add up to 180°."],
    ["2(x + y) = 180, so x + y = 90", "Angle ACB is x + y, so it's 90°."]] },
  tryit: { q: "Which theorem would you use to prove, in one line, that angles in the same segment are equal?", a: "The angle at the centre is twice the angle at the circumference. Both angles are half of the same centre angle." },
  mis: ["Using the theorem you've been asked to prove.", "Saying two sides are equal without the reason \"radii\".", "Only proving it for one example with numbers."],
  qs: [
    ["m", 1, 1, "Why is a triangle made from two radii and a chord isosceles?", "All radii of a circle are equal", "The chord is a diameter", "It has a right angle", "The tangent is perpendicular", "Two of its sides are radii."],
    ["m", 1, 2, "In triangle OAC, OA and OC are radii and angle OAC = x. What is angle AOC?", "180 − 2x", "2x", "90 − x", "x", "The base angles are both x."],
    ["t", 3, 1, "A, B, C and D are on a circle with centre O. C and D are on the same side of chord AB. Prove that angle ACB = angle ADB.", "Angle AOB = 2 × angle ACB (1), and angle AOB = 2 × angle ADB (1), because the angle at the centre is twice the angle at the circumference. So the two angles are equal (1)."],
    ["t", 4, 2, "ABCD is a cyclic quadrilateral in a circle with centre O. Prove that angle ABC + angle ADC = 180°.", "Let angle ABC = x and angle ADC = y (1). The two angles AOC at the centre are 2x and 2y, as the angle at the centre is twice the angle at the circumference (1). 2x + 2y = 360, because angles around a point add up to 360° (1). So x + y = 180 (1)."],
    ["t", 4, 3, "TA is a tangent to a circle with centre O. AB is a chord and angle TAB = x. C is on the major arc. Prove that angle ACB = x.", "Angle OAT = 90°, as a tangent meets a radius at 90°, so angle OAB = 90 − x (1). OA = OB (radii), so angle OBA = 90 − x (1). Angle AOB = 180 − 2(90 − x) = 2x (1). Angle ACB = half of 2x = x, as the angle at the centre is twice the angle at the circumference (1)."],
    ["t", 3, 3, "TA and TB are tangents to a circle with centre O. Prove that TA = TB.", "Angles OAT and OBT are 90°, as a tangent meets a radius at 90° (1). OA = OB (radii) and OT is common (1). The triangles are congruent (RHS), so TA = TB (1)."]] });

MG("8.9", { t: "Perpendicular lines and tangents to circles", ref: "A16, A9", mg: "equation-of-tangent.php", pdf: "9-perpendicular-lines.pdf", no: ["igcse_ed", "cie"],
  goals: ["Use the equation of a circle", "Find the equation of a tangent", "Find a perpendicular bisector"],
  body: [
    "Take any point (x, y) on a circle with its centre at the origin. Draw a right-angled triangle from the centre to it, and Pythagoras gives the **equation of the circle**:",
    { key: "x² + y² = r²" },
    "So x² + y² = 49 has a radius of 7. Remember to square root. A point is on the circle if it fits the equation. (3, 6) isn't on it, because 9 + 36 = 45. That's less than 49, so it's inside.",
    "**Tangents.** A tangent meets the radius at 90°, so their gradients are negative reciprocals.",
    { fig: graph({ x: [-6, 8, 2], y: [-6, 8, 2], sub: 2, w: 320, fns: [{ f: x => Math.sqrt(25 - x * x), from: -5, to: 5 }, { f: x => -Math.sqrt(25 - x * x), from: -5, to: 5 }, { f: x => (25 - 3 * x) / 4, c: "gl2" }], lines: [[0, 0, 3, 4, "gl"]], pts: [[3, 4, "P(3, 4)", 30, -4]], alt: "The circle x² + y² = 25 with the radius to P(3, 4) and the tangent at P" }), cap: "The radius to P has a gradient of {4//3}, so the tangent has a gradient of −{3//4}." },
    { list: ["Find the gradient of the **radius** from (0, 0) to the point: {y//x}.", "**Flip it and change the sign** for the gradient of the tangent.", "Put the **point** into y = mx + c to find c."] },
    "**Perpendicular bisector** of AB: it goes through the **midpoint** of AB, and its gradient is the negative reciprocal of the gradient of AB.",
    { key: "Radius gradient, flip and change the sign, use the point." }],
  an: "Whirl a conker round on a string and let go. It flies off along the tangent, at right angles to where the string was at that moment.",
  eg: { q: "Find the equation of the tangent to x² + y² = 40 at the point (2, 6).", steps: [
    ["Gradient of the radius = {6//2} = 3", "From (0, 0) to (2, 6)."],
    ["Gradient of the tangent = −{1//3}", "It's perpendicular to the radius."],
    ["6 = −{1//3} × 2 + c, so c = {20//3}", "6 + {2//3} = {20//3}."],
    ["y = −{1//3}x + {20//3}", "Or x + 3y = 20, after multiplying by 3."]] },
  tryit: { q: "Find the equation of the perpendicular bisector of A(1, 3) and B(5, 11).", a: "Midpoint (3, 7). The gradient of AB is 2, so use −{1//2}. 7 = −1.5 + c, so c = 8.5. y = −{1//2}x + 8.5." },
  mis: ["Giving the radius as 40 instead of √40.", "Using the gradient of the radius for the tangent.", "Using an end point instead of the midpoint for a perpendicular bisector."],
  qs: [
    ["n", 1, 1, "What is the radius of the circle x² + y² = 81?", 9, 0, "√81."],
    ["a", 2, 1, "A circle has its centre at (0, 0) and goes through (5, 12). Write its equation.", "x² + y² = 169", "25 + 144."],
    ["m", 1, 2, "Is the point (4, 5) inside, on or outside the circle x² + y² = 36?", "Outside", "Inside", "On it", "You can't tell", "16 + 25 = 41, which is more than 36."],
    ["n", 2, 2, "What is the gradient of the tangent to x² + y² = 20 at the point (4, 2)?", -2, 0, "The radius has a gradient of {1//2}."],
    ["a", 4, 2, "Find the equation of the tangent to x² + y² = 10 at the point (3, −1).", "y = 3x − 10", "The radius has a gradient of −{1//3}, so the tangent has 3. −1 = 9 + c."],
    ["a", 4, 3, "Find the equation of the perpendicular bisector of the line joining (0, 1) and (4, 9).", ["y = −{1//2}x + 6", "x + 2y = 12", "y = -0.5x + 6"], "Midpoint (2, 5) and gradient −{1//2}: 5 = −1 + c."],
    ["n", 5, 3, "The tangent to x² + y² = 25 at (3, 4) crosses the x-axis at A and the y-axis at B. Find the area of triangle OAB, to 2 decimal places.", R(.5 * 25 / 3 * 25 / 4), 0, "3x + 4y = 25, so A is ({25//3}, 0) and B is (0, {25//4})."]] });

const vf = (it, alt, o = {}) => geo({ w: 310, maxh: 250, pad: 28, items: it, alt, ...o });
MG("8.10", { t: "Vector proof", ref: "G25", mg: "vectors.php", pdf: "9-vectors.pdf",
  goals: ["Find vectors using ratios", "Prove that lines are parallel", "Prove that three points are on a straight line"],
  body: [
    "You already know how to get from one point to another by adding vectors along a route. In a proof, you work out **two vectors and compare them**.",
    { key: "If one vector is a multiple of another, they're parallel" },
    "For example, 6**a** − 4**b** = 2(3**a** − 2**b**), so it's parallel to 3**a** − 2**b** and twice as long. **Factorising** is how you show it.",
    "**Three points on a straight line** (collinear): show that XY→ and YZ→ are parallel. They also **share the point Y**, so they must be on the same straight line. You have to say both things.",
    "**Ratios.** If P is on AB with AP : PB = 2 : 3, then AP→ = {2//5}AB→. Add the parts of the ratio to get the denominator.",
    { list: ["Mark everything you know on the diagram.", "Find the whole side first, such as AB→ = −**a** + **b**.", "Take the fraction of it.", "Build the vector you want from pieces you now have.", "Simplify, factorise and write a conclusion."] },
    { anim: "vectors2d" },
    { key: "Collinear: parallel AND share a point." }],
  an: "Two people walk in exactly the same direction. That alone doesn't mean they're on the same road, because there could be two parallel roads. But if one of them starts where the other one finishes, it has to be the same road.",
  eg: { q: "OA→ = **a** and OB→ = **b**. P is on AB with AP : PB = 3 : 1. Q is such that OQ→ = {1//2}**a** + {3//2}**b**. Prove that O, P and Q are on a straight line." + vf([{ line: [[0, 0], [2, 4]], label: "a", bold: true, head: "mid" }, { line: [[0, 0], [7, 0]], label: "b", side: -1, bold: true, head: "mid" }, { line: [[2, 4], [7, 0]] }, { pt: [0, 0], label: "O", dx: -8, dy: 14 }, { pt: [2, 4], label: "A" }, { pt: [7, 0], label: "B", dy: 18 }, { pt: [5.75, 1], label: "P", dx: 10, dy: -6 }], "Triangle OAB with P on AB, three quarters of the way from A to B"), steps: [
    ["AB→ = −**a** + **b**", "From A back to O, then to B."],
    ["AP→ = {3//4}(−**a** + **b**)", "3 parts out of 4."],
    ["OP→ = **a** − {3//4}**a** + {3//4}**b** = {1//4}**a** + {3//4}**b**", "O to A, then A to P."],
    ["OQ→ = 2({1//4}**a** + {3//4}**b**) = 2 OP→", "Factorise OQ so that OP appears."],
    ["OQ is parallel to OP and they share the point O, so O, P and Q are on a straight line", "Both halves of the reason are needed."]] },
  tryit: { q: "In triangle OAB, M is the midpoint of OA and N is the midpoint of OB. OA→ = 2**a** and OB→ = 2**b**. Prove that MN is parallel to AB.", a: "MN→ = −**a** + **b**. AB→ = −2**a** + 2**b** = 2(−**a** + **b**) = 2MN→. AB is a multiple of MN, so they're parallel (and AB is twice as long)." },
  mis: ["Using {2//3} for a ratio of 2 : 3. It's {2//5} of the whole.", "Getting the sign wrong when going against an arrow.", "Saying the points are collinear because the vectors are parallel, without mentioning the shared point."],
  qs: [
    ["m", 2, 1, "OA→ = **a**, OB→ = **b** and AP : PB = 1 : 2, with P on AB. What is AP→?", "{1//3}(**b** − **a**)", "{1//2}(**b** − **a**)", "{1//3}(**a** − **b**)", "{2//3}(**b** − **a**)", "P is {1//3} of the way from A to B."],
    ["m", 3, 2, "OA→ = **a**, OB→ = **b** and AP : PB = 1 : 2, with P on AB. What is OP→?", "{2//3}**a** + {1//3}**b**", "{1//3}**a** + {2//3}**b**", "{4//3}**a** − {1//3}**b**", "{1//3}**b** − {1//3}**a**", "**a** + {1//3}(**b** − **a**)."],
    ["m", 1, 1, "Which vector is parallel to 2**a** − 3**b**?", "−4**a** + 6**b**", "3**a** − 2**b**", "2**a** + 3**b**", "4**a** − 5**b**", "It's −2 times it."],
    ["n", 4, 2, "OA→ = 3**a** and OB→ = 5**b**. P is on AB with AP : PB = 2 : 3. OP→ = k(9**a** + 10**b**). Find k as a decimal.", .2, 0, "3**a** + {2//5}(5**b** − 3**a**) = {9//5}**a** + 2**b** = {1//5}(9**a** + 10**b**)."],
    ["t", 3, 2, "XY→ = 3**a** − 6**b** and YZ→ = 5**a** − 10**b**. Prove that X, Y and Z are on a straight line.", "XY→ = 3(**a** − 2**b**) and YZ→ = 5(**a** − 2**b**) (1), so they're parallel (1). They share the point Y, so X, Y and Z are on a straight line (1)."],
    ["t", 4, 3, "OABC is a parallelogram. OA→ = **a** and OC→ = **c**. M is the midpoint of AB. N is on OB with ON : NB = 2 : 1. Prove that C, N and M are on a straight line.", "OB→ = **a** + **c**, so ON→ = {2//3}**a** + {2//3}**c** (1). CN→ = {2//3}**a** − {1//3}**c** = {1//3}(2**a** − **c**) (1). CM→ = −**c** + **a** + {1//2}**c** = {1//2}(2**a** − **c**) (1). They're parallel and share the point C, so C, N and M are on a straight line (1)."]] });

MG("8.11", { t: "Probability equation questions", ref: "P8, P9, A18, A21", mg: "probability-equation-questions.php", pdf: "9-probability-equation.pdf",
  goals: ["Write probabilities in terms of n", "Turn a probability into a quadratic equation", "Solve it and reject the answer that doesn't make sense"],
  body: [
    "These questions join three topics together: tree diagrams, algebraic fractions and quadratics. Each step is something you can already do. The skill is doing them in order.",
    "The story is usually the same. There are n counters in a bag, some of them are red, two are taken **without replacement**, and you're told the probability of something. Find n.",
    { list: ["**Write the probabilities** using n. If 6 out of n are red, the first is {6//n} and the second is {5//n − 1}.", "**Multiply** them and put the answer equal to the probability you're given.", "**Cross-multiply** to get rid of the fractions.", "**Rearrange** into a quadratic equal to 0. In a \"show that\" question you now know exactly what to aim for.", "**Solve** it and **reject** any answer that's negative or impossible."] },
    "If you're told the **ratio** of colours instead, use it for the numbers: red : blue = 3 : 2 means 3x red and 2x blue, with 5x altogether.",
    "Remember that \"one of each\" happens in **two orders**, so double it.",
    { table: [["The bag has", "First", "Second (not replaced)"], ["n counters, 6 red", "6/n", "5/(n − 1)"], ["n red and 4 blue", "n/(n + 4)", "(n − 1)/(n + 3)"]] },
    { key: "Both the top and the bottom go down by 1 for the second pick of the same colour." }],
  an: "It's a detective story told backwards. You're told how it ended (the probability) and have to work out who was in the room at the start.",
  eg: { q: "There are n sweets in a bag. 6 of them are orange. Two are taken at random and eaten. The probability that both are orange is {1//3}. Show that n² − n − 90 = 0 and find n.", steps: [
    ["{6//n} × {5//n − 1} = {1//3}", "After one orange sweet has gone, there are 5 orange left out of n − 1."],
    ["{30//n(n − 1)} = {1//3}", "Multiply the tops and the bottoms."],
    ["90 = n(n − 1)", "Cross-multiply."],
    ["n² − n − 90 = 0", "Expand and rearrange. That's the \"show that\" part done."],
    ["(n − 10)(n + 9) = 0, so n = 10", "n = −9 is impossible, because you can't have a negative number of sweets."]] },
  tryit: { q: "A bag has x red counters and 5 blue ones. Two are taken without replacement. Write an expression for the probability that both are red.", a: "{x//x + 5} × {x − 1//x + 4} = {x(x − 1)//(x + 5)(x + 4)}." },
  mis: ["Keeping n on the bottom for the second pick.", "Forgetting to double for \"one of each\".", "Leaving a negative answer in without saying why it's rejected."],
  qs: [
    ["n", 5, 1, "A bag has n counters and 4 of them are red. Two are taken without replacement. The probability that both are red is {2//15}. Find n.", 10, 0, "{12//n(n − 1)} = {2//15}, so n² − n = 90."],
    ["n", 5, 2, "A bag has x green counters and 3 yellow ones. Two are taken without replacement. The probability that both are green is {2//7}. Find x.", 4, 0, "{x(x − 1)//(x + 3)(x + 2)} = {2//7} gives 5x² − 17x − 12 = 0, so (5x + 3)(x − 4) = 0."],
    ["n", 5, 2, "Red and blue counters are in the ratio 1 : 2. Two are taken without replacement. The probability that both are blue is {14//33}. How many counters are there altogether?", 12, 0, "{2x//3x} × {2x − 1//3x − 1} = {14//33} gives 66(2x − 1) = 42(3x − 1), so x = 4 and there are 3x counters."],
    ["n", 6, 3, "A bag has n counters. 5 are white and the rest are black. Two are taken without replacement. The probability that they're different colours is {15//28}. Find n.", 8, 0, "2 × {5//n} × {n − 5//n − 1} = {15//28} gives 3n² − 59n + 280 = 0, so (n − 8)(3n − 35) = 0. The other answer isn't a whole number."],
    ["m", 1, 1, "7 of the n counters in a bag are red. One red is taken out and kept. What is the probability that the next one is red?", "{6//n − 1}", "{7//n − 1}", "{6//n}", "{7//n}", "Both numbers go down by 1."],
    ["t", 5, 3, "There are n pens in a box and 8 are blue. Two are taken without replacement. The probability that both are blue is {4//15}. Show that n² − n − 210 = 0 and find n.", "{8//n} × {7//n − 1} = {4//15} (1). 56 × 15 = 4n(n − 1) (1). 210 = n² − n, so n² − n − 210 = 0 (1). (n − 15)(n + 14) = 0 (1). n = 15, because n can't be negative (1)."]] });
})();
