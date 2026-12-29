/* International GCSE extras: what Edexcel International GCSE (4MA1) and Cambridge IGCSE (0580) examine that isn't on the old Maths Genie list.
   Numbered 9.1 onwards. ref gives each board's own specification number. */
(function(){
const { geo, graph, venn, tab } = MD, R = (x, d = 2) => +x.toFixed(d), PI = Math.PI, rad = d => d * PI / 180, on = (r, a) => [r * Math.cos(rad(a)), r * Math.sin(rad(a))];
const ED = ["igcse_ed"], CI = ["cie"], BO = ["igcse_ed", "cie"], X = (id, o) => MG(id, { mg: "", grade: "", hi: true, ...o });

X("9.1", { t: "Types of number", ref: "C1.1, E1.1", only: CI, hi: false,
  goals: ["Name the different types of number", "Tell rational numbers from irrational ones", "Find a reciprocal"],
  body: [
    { table: [["Name", "What it means", "Examples"], ["natural number", "a counting number", "1, 2, 3, 4"], ["integer", "any whole number, including negatives", "−4, 0, 17"], ["prime", "exactly two factors, 1 and itself", "2, 3, 5, 7, 11"], ["square", "a whole number times itself", "1, 4, 9, 16"], ["cube", "a whole number times itself three times", "1, 8, 27, 64"], ["rational", "can be written as a fraction", "{3//4}, 0.2, 5, 0.333..."], ["irrational", "can't be written as a fraction", "π, √2, √7"]] },
    "**Rational** has the word **ratio** in it: it's any number you can write as one integer over another. That includes every integer (5 = {5//1}), every decimal that stops, and every decimal that repeats.",
    "**Irrational** numbers have decimals that go on for ever with no pattern. The square root of any whole number that isn't a square is irrational, and so is π. Watch out for roots that do work out: √49 = 7 is rational.",
    "The **reciprocal** of a number is 1 divided by it. The reciprocal of 4 is {1//4}, and for a fraction you flip it: the reciprocal of {2//5} is {5//2}. A number times its reciprocal is always 1. Zero doesn't have one.",
    { key: "1 isn't a prime, because it has only one factor. 2 is the only even prime." }],
  an: "Rational numbers are the ones you can hit exactly on a ruler if you're allowed to divide it into equal parts. However finely you divide it, a mark will never land exactly on √2.",
  eg: { q: "From the list 27, √36, √8, {4//9}, 29, write down (a) a prime (b) a cube number (c) an irrational number.", steps: [
    ["(a) 29", "Its only factors are 1 and 29."], ["(b) 27", "3 × 3 × 3 = 27."], ["√36 = 6, so it's rational", "Work out roots before you decide."], ["(c) √8", "8 isn't a square number, so its root never ends or repeats."]] },
  tryit: { q: "Is 0.454545... rational or irrational?", a: "Rational. It repeats, so it can be written as a fraction: {5//11}." },
  mis: ["Calling every square root irrational. √25 is 5.", "Thinking a long decimal must be irrational. If it repeats, it's rational.", "Counting 1 as a prime."],
  qs: [
    ["m", 1, 1, "Which of these is irrational?", "√10", "√16", "{7//3}", "0.25", "10 isn't a square number."],
    ["m", 1, 1, "Which of these is **not** an integer?", "2.5", "−8", "0", "√9", "√9 is 3."],
    ["n", 1, 1, "Write down the prime number between 24 and 30.", 29, 0, "25, 27 and 28 all have other factors, and so does 26."],
    ["n", 1, 2, "What is the reciprocal of 0.2?", 5, 0, "1 ÷ 0.2."],
    ["a", 1, 2, "What is the reciprocal of 1{3//4}?", "{4//7}", "1{3//4} = {7//4}. Flip it."],
    ["n", 2, 2, "Which number between 50 and 70 is both a square number and a cube number?", 64, 0, "8² = 64 and 4³ = 64."],
    ["t", 2, 3, "Tom says that √2 × √8 must be irrational, because both numbers are irrational. Is he right?", "√2 × √8 = √16 (1) = 4, which is rational, so he's wrong (1)."]] });

const three = (T, alt) => geo({ w: 320, maxh: 290, pad: 18, items: [{ poly: [[-6, -5.2], [6, -5.2], [6, 5.6], [-6, 5.6]] }, { circle: [[-1.6, 1.2], 3] }, { circle: [[1.6, 1.2], 3] }, { circle: [[0, -1.5], 3] }, { text: [-3.9, 4.2], s: "A", c: "mv" }, { text: [3.9, 4.2], s: "B", c: "mv" }, { text: [3.1, -3.6], s: "C", c: "mv" }, ...T.map(([x, y, s]) => ({ text: [x, y], s: String(s) }))], alt });
X("9.2", { t: "Set language and notation", ref: "1.5, C1.2, E1.2", only: BO, hi: false,
  goals: ["Read and write set notation", "Shade and describe regions of a Venn diagram", "Use n(A) and subsets"],
  body: [
    "A **set** is a collection of things, called its **elements** or members. You can list them in curly brackets: A = {1, 3, 5, 7}. Order doesn't matter, and nothing is listed twice.",
    { table: [["Symbol", "Say it as", "Example with A = {1, 2, 3} and B = {3, 4}"], ["∈", "is an element of", "2 ∈ A"], ["∉", "is not an element of", "4 ∉ A"], ["n(A)", "the number of elements in A", "n(A) = 3"], ["∩", "intersection: in both", "A ∩ B = {3}"], ["∪", "union: in either or both", "A ∪ B = {1, 2, 3, 4}"], ["ξ or E", "the universal set: everything we're looking at", ""], ["A′", "the complement: everything not in A", ""], ["∅", "the empty set, with nothing in it", ""], ["⊆", "is a subset of", "{1, 2} ⊆ A"], ["⊂", "is a proper subset of (and isn't the whole of it)", "{1, 2} ⊂ A"]] },
    "**Subsets.** If everything in B is also in A, then B is a subset of A. On a Venn diagram, circle B is drawn completely inside circle A.",
    "**Rules in brackets.** {x : x is even, 0 < x < 10} is read \"the set of all x **such that** x is even and between 0 and 10\". It's {2, 4, 6, 8}.",
    { fig: venn({ shade: ["a"], alt: "Venn diagram with only the left part of A shaded" }), cap: "A ∩ B′: in A **and not** in B." },
    "**Combining symbols.** Work out the bracket first. For (A ∪ B)′, find everything in the circles, then take what's **outside** them. If you're unsure, shade A one way and B another. ∩ is where the shadings overlap, and ∪ is anywhere with any shading.",
    { fig: three([[-3.2, 2.2, 6], [3.2, 2.2, 5], [0, -3.1, 4], [0, 2.7, 3], [-1.9, -.7, 2], [1.9, -.7, 1], [0, .5, 7], [4.8, -4.4, 9]], "Three overlapping circles A, B and C. A only 6, B only 5, C only 4, A and B only 3, A and C only 2, B and C only 1, all three 7, outside 9"), cap: "With three sets, start from the very middle and work outwards. Here n(A ∩ B) = 3 + 7 = 10." },
    { anim: "venn" },
    { key: "∩ looks like an n, for \"and\". ∪ looks like a u, for \"union\"." }],
  an: "A guest list. ∈ asks whether your name is on the list. ∩ is the people invited to both parties. ∪ is everyone who's invited to at least one. ∅ is a party that nobody came to.",
  eg: { q: "E = {integers from 1 to 12}, A = {multiples of 3} and B = {even numbers}. List the elements of A ∩ B′, and find n((A ∪ B)′).", steps: [
    ["A = {3, 6, 9, 12} and B = {2, 4, 6, 8, 10, 12}", "Write out both sets, using only numbers from 1 to 12."],
    ["A ∩ B′ = {3, 9}", "In A but not in B, so leave out 6 and 12."],
    ["A ∪ B = {2, 3, 4, 6, 8, 9, 10, 12}", "In either or both. Don't repeat 6 and 12."],
    ["(A ∪ B)′ = {1, 5, 7, 11}", "What's left in E."],
    ["n((A ∪ B)′) = 4", "n means count them. The answer is a number, not a list."]] },
  tryit: { q: "P = {factors of 12} and Q = {factors of 18}. Find P ∩ Q.", a: "P = {1, 2, 3, 4, 6, 12} and Q = {1, 2, 3, 6, 9, 18}, so P ∩ Q = {1, 2, 3, 6}." },
  mis: ["Giving a list when the question asks for n(...).", "Mixing up ∩ and ∪.", "Mixing up ∈ and ⊂. An element is in a set. A subset is a set itself, so it has curly brackets."],
  qs: [
    ["m", 1, 1, "A = {2, 4, 6, 8}. Which statement is true?", "4 ∈ A", "5 ∈ A", "4 ⊂ A", "n(A) = 8", "4 is one of the elements. (⊂ is for sets, not single elements.)"],
    ["n", 1, 1, "A = {letters in the word BANANA}. What is n(A)?", 3, 0, "{B, A, N}. Nothing is listed twice."],
    ["m", 1, 1, "Which notation describes the shaded region?" + venn({ shade: ["b"], alt: "Venn diagram with only the part of B outside A shaded" }), "A′ ∩ B", "A ∩ B′", "A ∪ B", "(A ∩ B)′", "In B and not in A."],
    ["n", 2, 2, "n(E) = 40, n(A) = 22, n(B) = 15 and n(A ∩ B) = 6. What is n((A ∪ B)′)?", 9, 0, "n(A ∪ B) = 22 + 15 − 6 = 31, and 40 − 31 = 9."],
    ["a", 2, 2, "E = {integers from 1 to 10}, P = {prime numbers} and O = {odd numbers}. List the elements of P ∩ O.", "3, 5, 7", "P = {2, 3, 5, 7}. Leave out 2, because it's even."],
    ["m", 1, 2, "A ∩ B = ∅. What does that tell you?", "A and B have nothing in common", "A and B are the same", "A is inside B", "Both sets are empty", "The circles don't overlap."],
    ["n", 2, 2, "Use the diagram. What is n(A ∩ C)?" + three([[-3.2, 2.2, 6], [3.2, 2.2, 5], [0, -3.1, 4], [0, 2.7, 3], [-1.9, -.7, 2], [1.9, -.7, 1], [0, .5, 7], [4.8, -4.4, 9]], "Three circles. A only 6, B only 5, C only 4, A and B only 3, A and C only 2, B and C only 1, all three 7, outside 9"), 9, 0, "2 + 7. Being in B as well doesn't stop you being in A and C."],
    ["n", 4, 3, "30 people play at least one of tennis, golf and chess. 5 play all three. 9 play tennis and golf, 8 play golf and chess and 7 play tennis and chess (these all include the 5). 17 play tennis and 15 play golf. How many play only chess?", 7, 0, "Tennis and golf only 4, golf and chess only 3, tennis and chess only 2. Tennis only 17 − 11 = 6 and golf only 15 − 12 = 3. 30 − (5 + 4 + 3 + 2 + 6 + 3) = 7."]] });

X("9.3", { t: "Timetables and time zones", ref: "C1.15, E1.15", only: CI, hi: false,
  goals: ["Read a timetable", "Work with time zones", "Change a decimal time into hours and minutes"],
  body: [
    "**Time zones.** When it's midday in London it's already evening in Tokyo. Places to the **east** are ahead (add hours) and places to the **west** are behind (subtract).",
    "**Journeys between time zones** have two steps, and the trick is to keep them apart:",
    { list: ["Work out the **arrival time in the time zone you left from**, by adding the journey time.", "**Then** change it to local time by adding or subtracting the difference."] },
    "If you go past 24:00, take off 24 and it's the next day. If you go below 00:00, add 24 and it's the day before.",
    "**Decimal hours.** Your calculator might say 2.4 hours. That's **not** 2 hours 40 minutes. The 0.4 is 0.4 of an hour: 0.4 × 60 = 24 minutes, so it's 2 hours 24 minutes.",
    "**Timetables.** Each column is one bus or train. Go down a column to follow one journey, and across a row to see when they stop at one place.",
    { key: "1 day = 24 h, 1 hour = 60 min, 1 minute = 60 s, 1 year = 365 days." }],
  an: "Imagine that your watch doesn't change on the plane. When you land, it tells you how long you've been travelling. Only then do you wind it on or back to match the clock on the airport wall.",
  eg: { q: "A plane leaves Dubai at 21:40 and takes 7 hours 35 minutes to fly to London. London is 4 hours behind Dubai. What is the local time when it lands?", steps: [
    ["21:40 + 7 h = 28:40", "Add the hours first."], ["28:40 + 35 min = 29:15", "40 + 35 = 75 minutes, which is another hour and 15 minutes."], ["29:15 − 24:00 = 05:15 the next day", "This is Dubai time."], ["05:15 − 4 h = 01:15", "London is behind, so subtract."]] },
  tryit: { q: "Change 3.7 hours into hours and minutes.", a: "0.7 × 60 = 42, so it's 3 hours 42 minutes." },
  mis: ["Reading 2.5 hours as 2 hours 50 minutes.", "Adding the time difference when the place is behind.", "Using a calculator to subtract times as if they were ordinary decimals."],
  qs: [
    ["n", 1, 1, "How many minutes are there in 1.6 hours?", 96, 0, "1.6 × 60."],
    ["m", 1, 1, "Sydney is 11 hours ahead of London. It's 15:20 in London. What time is it in Sydney?", "02:20 the next day", "04:20 the same day", "02:20 the same day", "03:20 the next day", "15:20 + 11 h = 26:20."],
    ["m", 2, 2, "New York is 5 hours behind London. It's 03:10 on Tuesday in London. When is it in New York?", "22:10 on Monday", "08:10 on Tuesday", "22:10 on Tuesday", "10:10 on Monday", "03:10 is 27:10 on Monday, and 27:10 − 5 = 22:10."],
    ["n", 2, 2, "Use the timetable. How many minutes does the 08:25 bus take from Mill Lane to the station?" + tab([["Mill Lane", "08:10", "08:25", "08:50"], ["School", "08:22", "08:39", "09:02"], ["Station", "08:41", "09:03", "09:21"]], "row"), 38, 0, "08:25 to 09:03."],
    ["m", 3, 2, "A flight leaves at 09:50 and takes 6 h 25 min. The place it lands in is 3 hours ahead. What is the local time when it lands?", "19:15", "16:15", "13:15", "18:75", "09:50 + 6:25 = 16:15, then add 3 hours."],
    ["m", 1, 2, "A calculator gives a time of 4.35 hours. What is that?", "4 h 21 min", "4 h 35 min", "4 h 58 min", "4 h 12 min", "0.35 × 60 = 21."],
    ["n", 3, 3, "A plane flies 3240 km and takes from 22:45 to 03:15 the next day, with no change of time zone. What is its average speed, in km/h?", 720, 0, "4.5 hours. 3240 ÷ 4.5."]] });

X("9.4", { t: "Exponential growth and decay", ref: "E1.17", only: CI,
  goals: ["Recognise exponential growth and decay", "Use a multiplier with a power", "Find how long something takes"],
  body: [
    "Something grows **exponentially** when it's multiplied by the **same number** in every equal period of time. It isn't adding the same amount each time. That's why it gets faster and faster.",
    { key: "Amount after n periods = starting amount × (multiplier)ⁿ" },
    { table: [["What happens each period", "Multiplier"], ["grows by 6%", "1.06"], ["falls by 15%", "0.85"], ["doubles", "2"], ["halves", "0.5"]] },
    { fig: graph({ x: [0, 10, 2], y: [0, 400, 100], h: 220, w: 330, xl: "Time", yl: "Amount", fns: [{ f: x => 100 * 1.15 ** x }, { f: x => 100 * .75 ** x, c: "gl2" }], alt: "Growth curve rising more and more steeply from 100, and decay curve falling from 100 towards zero" }), cap: "Growth (multiplier 1.15) and decay (multiplier 0.75), both starting at 100. The decay curve gets closer to zero but never reaches it." },
    "**What does n count?** It counts the number of periods, not always years. If bacteria double every 20 minutes, then in 2 hours there are 6 periods, so n = 6.",
    "**How long until...?** Try values of n until you pass the target. Show at least the value just before and the value just after.",
    { anim: "compound" }],
  an: "Fold a piece of paper in half again and again. Each fold only doubles it, but after 10 folds it's over a thousand sheets thick. Doubling looks slow at first, and then it isn't.",
  eg: { q: "A town has 24 000 people. The population falls by 3% each year. After how many complete years will it first be below 20 000?", steps: [
    ["Multiplier = 1 − 0.03 = 0.97", "Losing 3% leaves 97%."], ["24 000 × 0.97ⁿ < 20 000", "Write what you're looking for."], [`n = 5: 24 000 × 0.97⁵ = ${Math.round(24000 * .97 ** 5)}`, "Not yet."], [`n = 6: 24 000 × 0.97⁶ = ${Math.round(24000 * .97 ** 6)}`, "This is the first one below 20 000."], ["6 years", "Showing both values proves it."]] },
  tryit: { q: "A car costs $18 000 and loses 12% of its value every year. What is it worth after 4 years, to the nearest dollar?", a: `18 000 × 0.88⁴ = $${Math.round(18000 * .88 ** 4).toLocaleString("en-GB")}` },
  mis: ["Taking the same amount off each time. The percentage is of the new value.", "Using 0.12 as the multiplier for a 12% fall. It's 0.88.", "Using n for the number of hours when the period isn't an hour."],
  qs: [
    ["n", 1, 1, "Something falls by 7% each year. What is the multiplier?", .93, 0, "1 − 0.07."],
    ["n", 2, 1, "A population of 5000 grows by 4% each year. What is it after 10 years, to the nearest whole number?", Math.round(5000 * 1.04 ** 10), 1, "5000 × 1.04¹⁰."],
    ["n", 2, 2, "There are 50 bacteria. The number doubles every 30 minutes. How many are there after 4 hours?", 12800, 0, "8 periods: 50 × 2⁸."],
    ["n", 2, 2, "The mass of a radioactive substance halves every 6 days. It starts at 80 g. What mass is left after 30 days, in grams?", 2.5, 0, "5 periods: 80 × 0.5⁵."],
    ["n", 3, 3, "A value of 600 grows by 8% each year. After how many complete years is it first more than 1000?", 7, 0, `600 × 1.08⁶ = ${(600 * 1.08 ** 6).toFixed(1)} and 600 × 1.08⁷ = ${(600 * 1.08 ** 7).toFixed(1)}.`],
    ["n", 3, 3, "A machine's value falls exponentially from $4000 to $2560 in 2 years. By what percentage does it fall each year?", 20, 0, "4000 × m² = 2560, so m² = 0.64 and m = 0.8."],
    ["m", 1, 1, "Which of these is exponential?", "A number that is multiplied by 1.2 every hour", "A number that goes up by 50 every hour", "The height of a stone dropped from a cliff", "The cost of apples at $2 each", "The same multiplier each time."]] });

X("9.5", { t: "Solving equations with graphs", ref: "3.3E, C2.10, E2.10", only: BO, hi: false,
  goals: ["Solve an equation by reading where a graph crosses a line", "Work out which line to draw", "Give answers to a sensible accuracy"],
  body: [
    "A graph of y = (something in x) shows you the value of y for every x. So **solving** x² − 2x − 1 = 2 just means asking: **where on the curve is y equal to 2?** Draw the line y = 2 and read off x where they meet.",
    { fig: graph({ x: [-2, 4, 1], y: [-3, 7, 1], w: 320, h: 330, fns: [{ f: x => x * x - 2 * x - 1 }], lines: [[-2, 2, 4, 2, "gl2"]], pts: [[-1, 2, ""], [3, 2, ""]], alt: "The curve y = x² − 2x − 1 and the line y = 2, meeting at x = −1 and x = 3" }), cap: "x² − 2x − 1 = 2 has the solutions x = −1 and x = 3." },
    "**When the line isn't given**, you have to find it. You've drawn y = x² − 2x − 1 and you're asked to solve x² − 3x − 2 = 0. **Rearrange the equation until one side is exactly the curve you've drawn.**",
    { list: ["Start with what you want to solve: x² − 3x − 2 = 0.", "You need x² − 2x − 1 on the left. You have −3x and need −2x, so **add x** to both sides. You have −2 and need −1, so **add 1**.", "x² − 2x − 1 = x + 1.", "So draw the line **y = x + 1** and read off the x values where it crosses the curve."] },
    "The number of **solutions** is the number of places where they cross. If they don't meet, there aren't any.",
    { anim: "graphtypes" },
    { key: "Left side: your curve. Right side: the line to draw. Read the x values, not the points." }],
  an: "The curve is a hillside, and you're asked where the ground is 200 m up. You hold a level line at 200 m and see where it touches the hill. If the line slopes, it's the same idea: where does the ramp meet the hill?",
  eg: { q: "The graph of y = x³ − 4x has been drawn. Find the equation of the line you'd draw to solve x³ − 5x + 2 = 0.", steps: [
    ["x³ − 5x + 2 = 0", "Start from the equation to solve."], ["Add x: x³ − 4x + 2 = x", "This turns −5x into the −4x that's in the curve."], ["Subtract 2: x³ − 4x = x − 2", "Now the left side is exactly the curve."], ["Draw y = x − 2", "The x values where it meets the curve are the solutions."]] },
  tryit: { q: "You've drawn y = x² + x. Which line solves x² − 3 = 0?", a: "Add x + 3 to both sides: x² + x = x + 3. Draw y = x + 3." },
  mis: ["Giving coordinates when the question asks for solutions. It only wants x.", "Changing only one side when rearranging.", "Reading the scale carelessly. Check what each small square is worth."],
  qs: [
    ["a", 2, 1, "Use the graph to solve x² − 2x − 1 = −1. Give both answers." + graph({ x: [-2, 4, 1], y: [-3, 7, 1], w: 310, h: 310, fns: [{ f: x => x * x - 2 * x - 1 }], alt: "The curve y = x² − 2x − 1" }), "0, 2", "Read across at y = −1."],
    ["m", 2, 1, "You've drawn y = x² − 3x. Which line do you draw to solve x² − 3x − 4 = 0?", "y = 4", "y = −4", "y = 3x + 4", "y = 0", "x² − 3x = 4."],
    ["a", 2, 2, "You've drawn y = x² + 2x. What is the equation of the line you draw to solve x² + x − 3 = 0?", "y = x + 3", "Add x and add 3 to both sides: x² + 2x = x + 3."],
    ["a", 2, 2, "You've drawn y = x² − 5. What is the equation of the line you draw to solve x² − 2x − 1 = 0?", "y = 2x − 4", "Add 2x and subtract 4: x² − 5 = 2x − 4."],
    ["a", 3, 3, "You've drawn y = x³ − x. What is the equation of the line you draw to solve x³ + 2x − 6 = 0?", "y = 6 − 3x", "Subtract 3x and add 6: x³ − x = −3x + 6."],
    ["m", 1, 2, "The line y = k doesn't touch the curve y = x² − 2x − 1. What does that tell you about x² − 2x − 1 = k?", "It has no solutions", "It has one solution", "It has two solutions", "k = 0", "Solutions are where they meet."],
    ["n", 2, 3, "The curve y = x² − 2x − 1 has its lowest point at (1, −2). For how many values of x is x² − 2x − 1 = −2?", 1, 0, "The line y = −2 just touches the curve at its lowest point."]] });

X("9.6", { t: "Sketching curves", ref: "E2.11", only: CI,
  goals: ["Sketch quadratics and cubics from their factors", "Sketch reciprocal and exponential curves", "Mark roots, turning points and asymptotes"],
  body: [
    "A **sketch** isn't a plotted graph. It needs the right **shape** in the right **place**, with the important points labelled. No graph paper and no table.",
    { list: ["**Where does it cross the y-axis?** Put x = 0.", "**Where does it cross the x-axis?** Put y = 0. These are the **roots**, and they come from the factors.", "**What shape is it?** Look at the highest power and its sign.", "**Turning point?** For a quadratic, it's half way between the roots, or use completing the square."] },
    { fig: graph({ x: [-3, 4, 1], y: [-6, 10, 4], h: 250, w: 310, nums: false, grid: false, fns: [{ f: x => (x + 2) * (x - 1) * (x - 3) }], pts: [[-2, 0, "−2", -14, 16], [1, 0, "1", 12, -6], [3, 0, "3", 12, 16], [0, 6, "6", 12, -4]], alt: "A cubic curve crossing the x-axis at −2, 1 and 3 and the y-axis at 6" }), cap: "y = (x + 2)(x − 1)(x − 3). Each bracket gives a root. At x = 0, y = 2 × −1 × −3 = 6." },
    "**Repeated factors.** In y = x(x − 2)², the bracket is squared, so the curve **touches** the x-axis at 2 and turns back, instead of crossing.",
    "An **asymptote** is a line that a curve gets closer and closer to but never reaches. y = {k//x} has two: the x-axis and the y-axis. y = {k//x} + 3 is moved up 3, so its horizontal one is y = 3. y = aˣ has the x-axis, and y = aˣ + 2 has y = 2.",
    { fig: graph({ x: [-4, 4, 1], y: [-1, 7, 1], h: 230, w: 300, nums: false, grid: false, fns: [{ f: x => 2 ** x + 1 }], lines: [[-4, 1, 4, 1, "gl"]], pts: [[0, 2, "2", 14, 2]], texts: [], alt: "The curve y = 2 to the x plus 1, with a dashed asymptote at y = 1, crossing the y-axis at 2" }), cap: "y = 2ˣ + 1. The dashed line y = 1 is its asymptote." },
    { anim: "graphtypes" },
    { key: "Label where it crosses both axes, and draw asymptotes as dashed lines." }],
  an: "Drawing a face as a quick cartoon. You don't measure anything, but the eyes, nose and mouth have to be there and in the right order, or nobody will recognise it.",
  eg: { q: "Sketch y = x² − 6x + 5, labelling the important points.", steps: [
    ["x = 0: y = 5", "It crosses the y-axis at (0, 5)."], ["x² − 6x + 5 = (x − 1)(x − 5)", "Factorise to find the roots: 1 and 5."], ["Turning point at x = 3", "Half way between 1 and 5."], ["y = 9 − 18 + 5 = −4", "So the lowest point is (3, −4)."], ["Draw a smooth U through these points", "x² is positive, so it's a U and not an upside-down one."]] },
  tryit: { q: "Where does y = (x + 4)(x − 1)² cross or touch the axes?", a: "It crosses the x-axis at −4 and touches it at 1. At x = 0, y = 4 × 1 = 4." },
  mis: ["Giving the roots the wrong sign: (x + 2) gives −2.", "Letting the curve cross its asymptote or bend away from it.", "Drawing the turning point of a cubic in line with the middle of the roots. That only works for quadratics."],
  qs: [
    ["a", 1, 1, "Where does y = (x − 3)(x + 7) cross the y-axis? Write the coordinates.", "(0, −21)", "−3 × 7."],
    ["a", 2, 1, "Write down the x values where y = (x + 5)(x − 2)(x − 4) crosses the x-axis.", "−5, 2, 4", "Each bracket is 0 in turn."],
    ["a", 3, 2, "Find the turning point of y = (x − 2)(x − 8).", "(5, −9)", "Half way between 2 and 8 is 5, and 3 × −3 = −9."],
    ["m", 1, 2, "What is the horizontal asymptote of y = 3ˣ − 4?", "y = −4", "y = 0", "y = 3", "x = −4", "3ˣ gets close to 0, so y gets close to −4."],
    ["m", 1, 2, "What does the graph of y = (x − 1)²(x + 3) do at x = 1?", "Touches the x-axis and turns back", "Crosses the x-axis", "Crosses the y-axis", "Has an asymptote", "The factor is squared."],
    ["m", 1, 1, "Which equation could this be?" + graph({ x: [-3, 3, 1], y: [-6, 6, 2], h: 210, w: 270, nums: false, grid: false, fns: [{ f: x => -x * (x - 2) * (x + 2) }], alt: "A cubic that comes down from top left, goes up in the middle and ends at bottom right, crossing at −2, 0 and 2" }), "y = −x(x − 2)(x + 2)", "y = x(x − 2)(x + 2)", "y = −x²(x − 2)", "y = −(x − 2)(x + 2)", "It goes downhill from left to right overall, so the x³ is negative, and it has three roots."],
    ["t", 3, 3, "Describe the graph of y = {4//x} + 1: its shape, its asymptotes and where it crosses the x-axis.", "Two separate curves, in the shape of a reciprocal graph (1). Asymptotes x = 0 and y = 1 (1). It crosses the x-axis at x = −4 (1)."]] });

X("9.7", { t: "Adding up an arithmetic series", ref: "3.1C", only: ED,
  goals: ["Use the first term and the common difference", "Find the sum of the first n terms", "Work backwards from a sum"],
  body: [
    "An arithmetic **sequence** goes up by the same amount each time. When you **add the terms up**, it's called a **series**.",
    "We call the first term **a** and the common difference **d**. The nth term is **a + (n − 1)d**. It's n − 1 because you've only added d that many times by then: to get to the 10th term you take 9 steps.",
    { key: "Sₙ = {n//2}[2a + (n − 1)d]" },
    "**Where does it come from?** To add 1 to 100, pair the first with the last: 1 + 100, 2 + 99, 3 + 98. Each pair makes 101 and there are 50 pairs, so the total is 5050. In any arithmetic series the pairs all have the same total, first + last, and there are {n//2} of them.",
    "So if you already know the **last term** L, there's a quicker version: Sₙ = {n//2}(a + L).",
    "**Finding one term from sums:** the 10th term is S₁₀ − S₉, because S₁₀ has exactly one more term in it.",
    "**Working backwards** usually gives simultaneous equations (if you don't know a and d) or a quadratic (if you don't know n). If it's a quadratic, n must be a positive whole number.",
    { anim: "sequence" }],
  an: "Stack two identical staircases together, one upside down on top of the other. They make a rectangle. Its area is easy, and your staircase is exactly half of it.",
  eg: { q: "The 5th term of an arithmetic series is 23 and the 12th term is 58. Find the sum of the first 20 terms.", steps: [
    ["a + 4d = 23 and a + 11d = 58", "Use a + (n − 1)d for each one."], ["7d = 35, so d = 5", "Subtract the equations."], ["a = 23 − 20 = 3", "Put d back in."], ["S₂₀ = {20//2}[2 × 3 + 19 × 5]", "Substitute into the formula."], ["= 10 × 101 = 1010", "Work out the bracket first."]] },
  tryit: { q: "Find the sum of the first 30 terms of 4, 7, 10, 13, ...", a: "a = 4 and d = 3. S = 15 × (8 + 87) = 15 × 95 = 1425." },
  mis: ["Using nd instead of (n − 1)d.", "Forgetting that 2a is inside the bracket.", "Getting the sign of d wrong when the terms go down."],
  qs: [
    ["n", 2, 1, "An arithmetic series has first term 5 and common difference 4. What is the 15th term?", 61, 0, "5 + 14 × 4."],
    ["n", 2, 1, "An arithmetic series has first term 5 and common difference 4. What is the sum of the first 15 terms?", 495, 0, "{15//2}(10 + 56) = 7.5 × 66."],
    ["n", 2, 2, "Find the sum of the even numbers from 2 to 100.", 2550, 0, "50 terms: 25 × (2 + 100)."],
    ["n", 3, 2, "Find the sum of the first 25 terms of 80, 77, 74, ...", 1100, 0, "d = −3. {25//2}(160 − 72) = 12.5 × 88."],
    ["n", 3, 2, "The sum of the first n terms of a series is n² + 3n. What is the 8th term?", 18, 0, "S₈ − S₇ = 88 − 70."],
    ["n", 4, 3, "The first term of an arithmetic series is 7 and the common difference is 2. The sum of the first n terms is 160. Find n.", 10, 0, "{n//2}(14 + 2n − 2) = n² + 6n = 160, so (n + 16)(n − 10) = 0."],
    ["n", 5, 3, "The 3rd term of an arithmetic series is 13 and the sum of the first 10 terms is 205. Find the common difference.", 3, 0, "a + 2d = 13 and 5(2a + 9d) = 205, so 2a + 9d = 41. Double the first and subtract: 5d = 15."]] });

X("9.8", { t: "Cubic and exponential sequences", ref: "C2.7, E2.7", only: CI, hi: false,
  goals: ["Recognise cubic and exponential sequences", "Find their nth terms by comparing", "Combine simple sequences"],
  body: [
    "The quickest way with these is to **know the basic sequences** and compare.",
    { table: [["nth term", "First five terms"], ["n²", "1, 4, 9, 16, 25"], ["n³", "1, 8, 27, 64, 125"], ["2ⁿ", "2, 4, 8, 16, 32"], ["3ⁿ", "3, 9, 27, 81, 243"]] },
    "**Which type is it?** Look at the differences.",
    { list: ["First differences all the same: **linear**.", "Second differences all the same: **quadratic**.", "Third differences all the same: **cubic**.", "Each term **multiplied** by the same number: **exponential**. The differences never settle down."] },
    "**Cubic:** 3, 10, 29, 66, 127. Compare with n³: 1, 8, 27, 64, 125. Each term is 2 more, so it's n³ + 2.",
    "**Exponential** (Extended): the nth term is **a × rⁿ⁻¹**, where a is the first term and r is the multiplier. For 5, 15, 45, 135: a = 5 and r = 3, so it's 5 × 3ⁿ⁻¹.",
    "**Combinations.** 3, 8, 17, 32, 57... isn't any of these on its own, but it might be two added together. Try taking away 2ⁿ: 1, 4, 9, 16, 25. That's n², so the nth term is n² + 2ⁿ.",
    { anim: "sequence" },
    { key: "Write n³ or 2ⁿ underneath and look at what's different." }],
  an: "Recognising a tune. Once you know the original well, you can tell straight away that someone's playing it in a higher key. n³ + 2 is the cube numbers, moved up 2.",
  eg: { q: "Find the nth term of 6, 12, 24, 48, 96, ...", steps: [
    ["12 ÷ 6 = 2, 24 ÷ 12 = 2, 48 ÷ 24 = 2", "Each term is multiplied by 2, so it's exponential."], ["a = 6 and r = 2", "The first term and the multiplier."], ["nth term = 6 × 2ⁿ⁻¹", "Use a × rⁿ⁻¹."], ["Check n = 4: 6 × 2³ = 48", "Right."], ["Or 3 × 2ⁿ", "6 × 2ⁿ⁻¹ is the same as 3 × 2ⁿ. Either gets the marks."]] },
  tryit: { q: "Find the nth term of 0, 7, 26, 63, 124, ...", a: "Compare with 1, 8, 27, 64, 125. Each is 1 less, so it's n³ − 1." },
  mis: ["Using rⁿ instead of rⁿ⁻¹, which makes every term one place out.", "Assuming that any sequence that isn't linear is quadratic.", "Not checking the answer with n = 1 and n = 2."],
  qs: [
    ["n", 1, 1, "The nth term of a sequence is n³ − 4. What is the 5th term?", 121, 0, "125 − 4."],
    ["a", 2, 1, "Find the nth term of 6, 13, 32, 69, 130, ...", "n³ + 5", "Compare with 1, 8, 27, 64, 125."],
    ["a", 2, 2, "Find the nth term of 2, 16, 54, 128, 250, ...", "2n³", "Each term is double a cube number."],
    ["n", 2, 2, "A sequence is 4, 12, 36, 108, ... What is the 7th term?", 2916, 0, "4 × 3⁶."],
    ["m", 2, 2, "What is the nth term of 7, 14, 28, 56, ...?", "7 × 2{^n−1}", "7 × 2{^n}", "14{^n−1}", "7n²", "The first term is 7 and the multiplier is 2. With n = 1 it has to give 7."],
    ["m", 2, 3, "What is the nth term of 80, 40, 20, 10, ...?", "80 × 0.5{^n−1}", "80 × 2{^n−1}", "80 × 0.5{^n}", "80 − 40n", "The multiplier is one half."],
    ["m", 3, 3, "What is the nth term of 3, 6, 11, 20, 37, ...?", "2{^n} + n", "2{^n} + 1", "n² + 2", "3 × 2{^n−1}", "Take away 2, 4, 8, 16, 32 and you're left with 1, 2, 3, 4, 5."]] });

X("9.9", { t: "Domain, range and mappings", ref: "3.2A to 3.2C, E2.13", only: BO,
  goals: ["Use f(x) and f : x ↦ notation", "Find the range from a domain", "Say which values can't be in the domain"],
  body: [
    "A **function** is a rule where every input gives exactly **one** output. You can write the same function as f(x) = 2x + 3 or as **f : x ↦ 2x + 3**, which is read \"f maps x to 2x + 3\".",
    { list: ["The **domain** is the set of all the inputs, the x values you're allowed to use.", "The **range** is the set of all the outputs, the values that come out."] },
    { fig: geo({ w: 320, maxh: 230, pad: 16, items: [{ ell: [[0, 0], 1.7, 3] }, { ell: [[7, 0], 1.7, 3] }, ...[["−2", 1.8, "5", 1.8], ["0", .6, "1", -.6], ["1", -.6, "2", .6], ["2", -1.8, "5", 1.8]].flatMap(([a, y, b, z]) => [{ line: [[.5, y], [6.4, z]], head: "end" }, { text: [0, y], s: a }]), { text: [7, 1.8], s: "5" }, { text: [7, .6], s: "2" }, { text: [7, -.6], s: "1" }, { text: [-1.9, 0], s: "" }, { text: [8.9, 0], s: "" }, { text: [0, -3.3], s: "" }, { text: [0, 3.6], s: "domain", c: "mv" }, { text: [7, 3.6], s: "range", c: "mv" }], alt: "Mapping diagram for x squared plus 1: −2 and 2 both map to 5, 0 maps to 1, and 1 maps to 2" }), cap: "A mapping diagram for f(x) = x² + 1. Two inputs can share an output, but one input can't have two outputs." },
    "**Finding a range.** If the domain is a short list, work out each output. If it's an interval, think about the graph. For f(x) = x² with domain −1 ≤ x ≤ 3, the range is **not** 1 to 9. The curve dips down to 0 in between, so the range is 0 ≤ f(x) ≤ 9.",
    "**Values that must be left out.** Two things can't be done: **dividing by 0**, and **square rooting a negative number**.",
    { list: ["f(x) = {5//x − 4}: x can't be 4.", "f(x) = √(x − 3): x − 3 has to be 0 or more, so x ≥ 3."] },
    "**Inverse functions** swap the two. The domain of f⁻¹ is the range of f, and the range of f⁻¹ is the domain of f.",
    { anim: "funcmachine" },
    { key: "Domain: what goes in. Range: what comes out." }],
  an: "A vending machine. The domain is the list of coins it accepts. Put in anything else and it's rejected. The range is everything that could come out of the slot.",
  eg: { q: "f(x) = x² − 4x + 7 for all values of x. Find the range of f.", steps: [
    ["f(x) = (x − 2)² − 4 + 7 = (x − 2)² + 3", "Complete the square."], ["(x − 2)² is never less than 0", "A square can't be negative."], ["So the smallest value of f(x) is 3", "It happens when x = 2."], ["Range: f(x) ≥ 3", "It can be as big as you like, but never below 3."]] },
  tryit: { q: "f(x) = 10 − 3x with domain {0, 2, 5}. Find the range.", a: "f(0) = 10, f(2) = 4 and f(5) = −5. The range is {−5, 4, 10}." },
  mis: ["Mixing up domain and range.", "Only checking the ends of the domain. The lowest point could be in the middle.", "Writing the range with x. It should be f(x) or y."],
  qs: [
    ["n", 1, 1, "g : x ↦ 4x − 7. Work out g(5).", 13, 0, "20 − 7."],
    ["a", 2, 1, "f(x) = x² − 3 with domain {−2, 0, 3}. List the range, smallest first.", "−3, 1, 6", "f(−2) = 1, f(0) = −3 and f(3) = 6."],
    ["n", 1, 1, "f(x) = {6//2x − 5}. Which value of x must be left out of the domain?", 2.5, 0, "2x − 5 = 0."],
    ["a", 2, 2, "h(x) = √(x + 8). What values of x can be in the domain? Write an inequality.", "x ≥ −8", "x + 8 can't be negative. Type ≥ as >=."],
    ["m", 2, 2, "f(x) = x² with domain −4 ≤ x ≤ 2. What is the range?", "0 ≤ f(x) ≤ 16", "4 ≤ f(x) ≤ 16", "−16 ≤ f(x) ≤ 4", "f(x) ≥ 0", "It's biggest at x = −4, and it goes down to 0 at x = 0."],
    ["m", 2, 2, "f(x) = (x + 1)² − 6 for all x. What is the range?", "f(x) ≥ −6", "f(x) ≥ −1", "f(x) ≤ −6", "f(x) ≥ 6", "The square is never less than 0."],
    ["m", 1, 1, "Which mapping is **not** a function?", "1 ↦ 3 and 1 ↦ 5", "1 ↦ 3 and 2 ↦ 3", "1 ↦ 1 and 2 ↦ 2", "1 ↦ 5 and 2 ↦ 4", "One input can't have two outputs."],
    ["a", 3, 3, "f(x) = 2x + 1 with domain 0 ≤ x ≤ 4. What is the domain of f⁻¹? Write an inequality.", "1 ≤ x ≤ 9", "It's the range of f: f(0) = 1 and f(4) = 9."]] });

const st = (f, g, o = {}) => graph({ x: [-6, 6, 2], y: [-6, 6, 2], sub: 2, w: 300, fns: [{ f }, { f: g, c: "gl2" }], ...o }), bas = x => .5 * (x + 2) * (x - 2);
X("9.10", { t: "Stretching graphs: af(x) and f(ax)", ref: "3.3B, 3.3C", only: ED,
  goals: ["Stretch a graph up and down with af(x)", "Stretch or squash it sideways with f(ax)", "Work out the new coordinates"],
  body: [
    "You've already moved graphs with f(x) + a and f(x + a). **Multiplying** by a number stretches them instead.",
    { table: [["New equation", "What happens", "Point (x, y) goes to"], ["y = af(x)", "stretch parallel to the y-axis, scale factor a", "(x, ay)"], ["y = f(ax)", "stretch parallel to the x-axis, scale factor {1//a}", "({x//a}, y)"]] },
    { fig: st(bas, x => 2 * bas(x), { alt: "A U-shaped curve through −2 and 2 with lowest point −2, and a steeper one through the same roots with lowest point −4" }), cap: "y = f(x) in green and y = **2f(x)** in red. Every height is doubled. The points on the x-axis don't move, because 2 × 0 = 0." },
    { fig: st(bas, x => bas(2 * x), { alt: "A U-shaped curve through −2 and 2, and a narrower one through −1 and 1 with the same lowest point" }), cap: "y = **f(2x)** in red. Every x value is halved. The point on the y-axis doesn't move." },
    "It's the same pattern as before. A number **outside** changes y, and does what you'd expect. A number **inside** changes x, and does the **opposite**: f(2x) makes it half as wide, and f({1//2}x) makes it twice as wide.",
    "**With sine and cosine:** y = 3 sin x goes up to 3 and down to −3. y = sin 2x still goes between −1 and 1, but fits two whole waves into 360°.",
    { anim: "transform" },
    { key: "Outside: multiply y. Inside: divide x." }],
  an: "f(2x) is like playing a video at double speed. Everything still happens, in the same order and just as big, but it's all over in half the time.",
  eg: { q: "The graph of y = f(x) has a turning point at (6, −4). Find the turning point of (a) y = 3f(x) (b) y = f(3x) (c) y = f({1//2}x) + 1", steps: [
    ["(a) (6, −12)", "The 3 is outside, so multiply y by 3."], ["(b) (2, −4)", "The 3 is inside, so divide x by 3."], ["(c) x: 6 ÷ {1//2} = 12", "Dividing by a half doubles it."], ["y: −4 + 1 = −3, so (12, −3)", "Then the + 1 outside moves it up."]] },
  tryit: { q: "The point (8, 5) is on y = f(x). Which point must be on y = f(4x)?", a: "Divide x by 4: (2, 5)." },
  mis: ["Making f(2x) twice as wide. It's half as wide.", "Multiplying both coordinates.", "Moving the points that should stay where they are."],
  qs: [
    ["a", 1, 1, "y = f(x) has a turning point at (4, −3). What is the turning point of y = 2f(x)?", "(4, −6)", "Multiply y by 2."],
    ["a", 1, 1, "y = f(x) has a turning point at (4, −3). What is the turning point of y = f(2x)?", "(2, −3)", "Divide x by 2."],
    ["a", 1, 2, "y = f(x) has a turning point at (4, −3). What is the turning point of y = f({1//3}x)?", "(12, −3)", "Dividing by a third is multiplying by 3."],
    ["m", 1, 2, "What is the greatest value of y = 5 sin x?", "5", "1", "90", "{1//5}", "sin x goes up to 1, and 5 × 1 = 5."],
    ["n", 1, 2, "How many complete waves does y = cos 3x have from 0° to 360°?", 3, 0, "It repeats three times as fast."],
    ["m", 2, 2, "The green curve is y = f(x). What is the red one?" + st(bas, x => bas(x / 2), { alt: "A green U-shaped curve through −2 and 2 and a red one twice as wide through −4 and 4 with the same lowest point" }), "y = f({1//2}x)", "y = f(2x)", "y = 2f(x)", "y = {1//2}f(x)", "It's twice as wide and the same height."],
    ["a", 2, 3, "y = f(x) has a turning point at (6, 2). What is the turning point of y = 4f(x) − 3?", "(6, 5)", "4 × 2 − 3 = 5."]] });

const cu = x => x * x / 2;
X("9.11", { t: "Gradient of a curve", ref: "3.3D, 3.4A, E2.12", only: BO,
  goals: ["Draw a tangent and find its gradient", "Say what the gradient means", "Know why it's an estimate"],
  body: [
    "A straight line has the same steepness all the way along. A **curve** doesn't: its gradient is different at every point. So you have to ask for the gradient **at** a point.",
    "The gradient of a curve at a point is the gradient of the **tangent** there: the straight line that **just touches** the curve and goes the same way as it at that point.",
    { fig: graph({ x: [0, 6, 1], y: [0, 16, 2], h: 290, w: 320, fns: [{ f: cu }, { f: x => 4 * x - 8, from: 2, to: 6, c: "gl2" }], pts: [[4, 8, "P", -12, -6]], lines: [[3, 4, 5, 4, "gl"], [5, 4, 5, 12, "gl"]], alt: "A curve with a tangent at P(4, 8), and a gradient triangle 2 across and 8 up" }), cap: "The tangent at P goes up 8 for 2 across, so the gradient at P is 8 ÷ 2 = 4." },
    { list: ["Put your ruler on the point and turn it until there's the same gap between the ruler and the curve on each side.", "Draw a **long** tangent.", "Make a **big** triangle using two points on the **line** (not on the curve).", "Gradient = change in y ÷ change in x. Downhill is negative."] },
    "It's only an **estimate**, because you drew the tangent by eye. Differentiation, which comes next, gives the exact value.",
    "**What does it mean?** The gradient tells you how fast y is changing compared with x. Use the units of the axes: on a distance–time graph it's the speed at that moment, and on a speed–time graph it's the acceleration.",
    { anim: "tangent" },
    { key: "Two points on the tangent, far apart. Read the scales carefully." }],
  an: "Driving round a bend at night. At any moment your headlights point in a perfectly straight line, in the direction you're going right then. That beam is the tangent.",
  eg: { q: "The tangent to a curve at x = 3 goes through (1, 14) and (5, 2). Estimate the gradient of the curve at x = 3.", steps: [
    ["Change in y = 2 − 14 = −12", "Second minus first."], ["Change in x = 5 − 1 = 4", "In the same order."], ["Gradient = −12 ÷ 4 = −3", "It's negative, so the curve is going downhill there."]] },
  tryit: { q: "On a graph of depth (cm) against time (minutes), the gradient of the tangent at t = 10 is 0.8. What does that mean?", a: "At 10 minutes, the depth is increasing at 0.8 cm per minute." },
  mis: ["Joining two points on the curve. That's a chord, which gives the average between them.", "Counting squares without checking the scale.", "Forgetting the minus sign when it slopes down."],
  qs: [
    ["n", 2, 1, "The tangent at a point goes through (2, 1) and (6, 13). What is the gradient of the curve there?", 3, 0, "12 ÷ 4."],
    ["n", 2, 1, "The tangent at a point goes through (0, 9) and (6, 0). What is the gradient of the curve there?", -1.5, 0, "−9 ÷ 6."],
    ["n", 3, 2, "Use the tangent drawn to estimate the gradient of the curve at x = 2." + graph({ x: [0, 5, 1], y: [0, 10, 1], h: 300, w: 300, fns: [{ f: cu }, { f: x => 2 * x - 2, from: 1, to: 5, c: "gl2" }], pts: [[2, 2, ""]], alt: "The curve with a tangent at x = 2, going through (1, 0) and (5, 8)" }), 2, .1, "The tangent goes through (1, 0) and (5, 8)."],
    ["m", 1, 1, "What is a tangent to a curve?", "A straight line that just touches it at a point", "A line joining two points on it", "A line at 90° to it", "The highest point on it", "It has the same direction as the curve at that point."],
    ["m", 1, 2, "On a speed–time graph, what does the gradient of the tangent give you?", "The acceleration at that moment", "The distance travelled", "The average speed", "The top speed", "It's how quickly the speed is changing."],
    ["t", 1, 2, "Why is a gradient found by drawing a tangent only an estimate?", "The tangent is drawn by eye, so it might not be exactly right (1)."],
    ["t", 2, 3, "The gradient of a curve is 0 at a point. What does the tangent look like there, and what might be happening?", "The tangent is horizontal (1). It could be a highest or lowest point of the curve (1)."]] });

X("9.12", { t: "Differentiation", ref: "3.4B, 3.4C, E2.12", only: BO,
  goals: ["Differentiate powers of x", "Find the exact gradient at a point", "Find where a curve has a given gradient"],
  body: [
    "**Differentiating** turns the equation of a curve into a formula for its **gradient**. No drawing, and the answer is exact. If y is the curve, the gradient formula is written **{dy//dx}**, and said \"dee y by dee x\".",
    { key: "If y = axⁿ then {dy//dx} = anxⁿ⁻¹" },
    "In words: **multiply by the power, then take 1 off the power.**",
    { table: [["y", "{dy//dx}", "Why"], ["x³", "3x²", "bring the 3 down, power goes to 2"], ["5x²", "10x", "5 × 2 = 10, power goes to 1"], ["7x", "7", "the line y = 7x has a gradient of 7"], ["4", "0", "a flat line has no gradient"]] },
    "**Several terms:** do each one separately. y = 2x³ − 5x² + 3x − 8 gives {dy//dx} = 6x² − 10x + 3.",
    "**Get it into powers first.** Expand brackets: x(x + 4) = x² + 4x. Divide through: {x³ + 2x//x} = x² + 2.",
    "**Fractions like {1//x}** (Edexcel): write them with a negative power. {3//x²} = 3x⁻². Multiply by −2 and take 1 off the power: −6x⁻³, which is −{6//x³}. Taking 1 off −2 gives −3, not −1.",
    "**Gradient at a point:** differentiate, then put in the **x** value. **Where the gradient is something:** put {dy//dx} equal to it and solve for x, then use the curve's equation to find y.",
    { anim: "tangent" }],
  an: "The equation of the curve is a map of the hill. {dy//dx} is a different map of the same hill, one that tells you how steep it is wherever you stand.",
  eg: { q: "A curve has the equation y = x³ − 6x + 2. Find (a) the gradient at x = 3 (b) the points where the gradient is 6.", steps: [
    ["{dy//dx} = 3x² − 6", "Differentiate each term. The 2 disappears."], ["(a) x = 3: 27 − 6 = 21", "Put x into {dy//dx}, not into y."], ["(b) 3x² − 6 = 6", "Now put the gradient equal to 6."], ["x² = 4, so x = 2 or x = −2", "Two answers, because of the square root."], ["x = 2: y = 8 − 12 + 2 = −2. x = −2: y = −8 + 12 + 2 = 6", "Go back to the curve for y."], ["(2, −2) and (−2, 6)", "The question asked for points."]] },
  tryit: { q: "Differentiate y = 4x³ − x² + 9x − 1", a: "{dy//dx} = 12x² − 2x + 9" },
  mis: ["Leaving the constant in. It differentiates to 0.", "Putting the x value into y instead of {dy//dx}.", "Differentiating a product bracket by bracket. Expand it first."],
  qs: [
    ["a", 2, 1, "Differentiate y = x⁴ + 3x²", "4x³ + 6x", "Multiply by the power, then take 1 off."],
    ["a", 2, 1, "Differentiate y = 5x³ − 2x² + 7x − 4", "15x² − 4x + 7", "The −4 goes to 0."],
    ["n", 3, 2, "Find the gradient of y = x² − 5x + 1 at the point where x = 4.", 3, 0, "{dy//dx} = 2x − 5."],
    ["a", 3, 2, "y = (x + 3)(x − 2). Find {dy//dx}.", "2x + 1", "Expand first: x² + x − 6."],
    ["n", 3, 2, "The gradient of y = 3x² − 4x is 14 at one point. What is its x-coordinate?", 3, 0, "6x − 4 = 14."],
    ["a", 4, 3, "Find the point on y = x² − 6x + 11 where the gradient is 2.", "(4, 3)", "2x − 6 = 2, so x = 4. Then y = 16 − 24 + 11."],
    ["a", 4, 3, "Find the equation of the tangent to y = x² + 1 at the point where x = 3.", "y = 6x − 8", "The gradient is 6 and the point is (3, 10): 10 = 18 + c."],
    ["n", 4, 3, "The curve y = x³ + kx has a gradient of 7 at x = 2. Find k.", -5, 0, "3x² + k = 12 + k = 7."]] });

X("9.13", { t: "Turning points and using calculus", ref: "3.4C to 3.4E, E2.12", only: BO,
  goals: ["Find stationary points", "Decide if each is a maximum or a minimum", "Use this to find the biggest or smallest value of something"],
  body: [
    "At the top of a hill or the bottom of a dip, a curve is flat for a moment. The gradient there is **0**. These are called **turning points** or **stationary points**.",
    { fig: graph({ x: [-3, 3, 1], y: [-6, 6, 2], sub: 2, w: 300, h: 290, fns: [{ f: x => x ** 3 - 3 * x + 1 }], lines: [[-2.1, 3, .1, 3, "gl"], [-.1, -1, 2.1, -1, "gl"]], pts: [[-1, 3, "maximum", -8, -10], [1, -1, "minimum", 14, 18]], alt: "A cubic with a maximum at (−1, 3) and a minimum at (1, −1), and flat dashed tangents at both" }), cap: "y = x³ − 3x + 1. The tangents at both turning points are flat." },
    { list: ["Find {dy//dx}.", "Put it equal to **0** and solve for x.", "Put each x into the **curve** to find y.", "Decide whether it's a **maximum** or a **minimum**."] },
    "**Maximum or minimum?** Use the shape of the graph. A quadratic with a positive x² is a U, so it has a minimum. A cubic with a positive x³ goes up, over, down and up again, so the turning point on the **left** is the maximum and the one on the right is the minimum. With a negative x³, it's the other way round.",
    "**Another way** (useful on Cambridge papers): differentiate again to get {d²y//dx²}, and put the x value in. **Negative means maximum**, and positive means minimum. Or check the gradient just before and just after the point.",
    "**Real problems.** If something has to be as big or as small as possible, write it in terms of **one** letter, differentiate, and put it equal to 0.",
    { anim: "polyroots" },
    { key: "Turning point: {dy//dx} = 0" }],
  an: "Throw a ball straight up. At the very top it stops for an instant, between going up and coming down. That instant, when it isn't doing either, is the turning point.",
  eg: { q: "A farmer has 60 m of fence and makes a rectangular pen against a wall, so only three sides need fence. Find the greatest area.", steps: [
    ["Let the two short sides be x. The long side is 60 − 2x", "The three sides use up all 60 m."], ["A = x(60 − 2x) = 60x − 2x²", "Write the area with only x in it."], ["{dA//dx} = 60 − 4x", "Differentiate."], ["60 − 4x = 0, so x = 15", "It's flat at the maximum. −2x² gives an upside-down U, so it is a maximum."], ["A = 15 × 30 = 450 m²", "The question asks for the area, so go back and work it out."]] },
  tryit: { q: "Find the turning point of y = x² − 8x + 3.", a: "2x − 8 = 0, so x = 4. y = 16 − 32 + 3 = −13. It's a minimum at (4, −13)." },
  mis: ["Stopping at x when the question asks for the point.", "Putting the x value into {dy//dx} to find y. It always gives 0.", "Dividing by x and losing the answer x = 0. Factorise instead."],
  qs: [
    ["a", 3, 1, "Find the turning point of y = x² + 6x + 4.", "(−3, −5)", "2x + 6 = 0, so x = −3, and y = 9 − 18 + 4."],
    ["m", 1, 1, "What is the gradient at a turning point?", "0", "1", "−1", "It depends on the curve", "The tangent is flat."],
    ["a", 3, 2, "Find the x-coordinates of the turning points of y = x³ − 12x + 5.", "−2, 2", "3x² − 12 = 0, so x² = 4."],
    ["a", 4, 2, "Find the coordinates of the maximum point of y = x³ − 12x + 5.", "(−2, 21)", "The one on the left: −8 + 24 + 5."],
    ["n", 3, 2, "The height of a ball is h = 20t − 5t² metres after t seconds. What is its greatest height, in metres?", 20, 0, "20 − 10t = 0, so t = 2, and 40 − 20 = 20."],
    ["m", 1, 2, "At a turning point, {d²y//dx²} = −6. What kind is it?", "A maximum", "A minimum", "Neither", "You can't tell", "Negative means maximum."],
    ["a", 5, 3, "Find the coordinates of both turning points of y = 2x³ − 3x² + 1. Give the one with the smaller x first.", "(0, 1), (1, 0)", "6x² − 6x = 6x(x − 1) = 0."],
    ["n", 5, 3, "A box with an open top is made from a 24 cm square of card, by cutting squares of side x cm from the corners and folding up the sides. The volume is V = 4x³ − 96x² + 576x. Find the value of x that gives the greatest volume.", 4, 0, "12x² − 192x + 576 = 0, so x² − 16x + 48 = 0 and x = 4 or 12. At 12 there would be nothing left."]] });

X("9.14", { t: "Motion with calculus", ref: "3.4E", only: ED,
  goals: ["Get velocity and acceleration by differentiating", "Find when something stops or turns round", "Find the greatest velocity or distance"],
  body: [
    "**Velocity** is how fast the displacement changes, and **acceleration** is how fast the velocity changes. \"How fast it changes\" is exactly what differentiating finds.",
    { key: "s → differentiate → v → differentiate → a" },
    { table: [["", "Symbol", "How to get it"], ["displacement from O", "s", "given"], ["velocity", "v", "{ds//dt}"], ["acceleration", "a", "{dv//dt}"]] },
    "**What the words mean:**",
    { list: ["\"At rest\" or \"stops for a moment\": **v = 0**.", "\"Changes direction\": v = 0, and the sign of v is different on each side.", "\"Passes through O\": **s = 0**.", "\"Initially\" or \"at the start\": **t = 0**.", "\"Greatest velocity\": the velocity is at a turning point, so **a = 0**."] },
    "**Signs matter.** A negative velocity means it's moving back the other way. **Speed** is the size of the velocity, without the sign.",
    "Watch out for **total distance**. If it turns round, add up the parts separately. Going 5 m out and 3 m back is a displacement of 2 m but a distance of 8 m.",
    { anim: "vtgraph" }],
  an: "The dashboard of a car. The milometer gives distance. The speedometer tells you how fast the milometer is changing. The push you feel in your back tells you how fast the speedometer is changing.",
  eg: { q: "A particle moves along a line. Its displacement from O after t seconds is s = t³ − 9t² + 24t metres. Find when it's at rest, and its acceleration at t = 5.", steps: [
    ["v = {ds//dt} = 3t² − 18t + 24", "Differentiate s."], ["At rest: 3t² − 18t + 24 = 0", "At rest means v = 0."], ["t² − 6t + 8 = 0, so (t − 2)(t − 4) = 0", "Divide by 3, then factorise."], ["t = 2 and t = 4 seconds", "It stops twice."], ["a = {dv//dt} = 6t − 18", "Differentiate v."], ["At t = 5: a = 12 m/s²", "Substitute at the end."]] },
  tryit: { q: "v = 12t − 3t². Find the greatest velocity.", a: "a = 12 − 6t = 0, so t = 2. v = 24 − 12 = 12 m/s." },
  mis: ["Putting numbers in before differentiating.", "Putting s = 0 when the question says \"at rest\".", "Forgetting to add the separate parts when it turns round."],
  qs: [
    ["a", 2, 1, "s = 4t² − 3t + 1. Find an expression for v in terms of t.", "8t − 3", "Differentiate."],
    ["n", 2, 1, "s = t³ − 2t. What is the velocity when t = 3, in m/s?", 25, 0, "v = 3t² − 2."],
    ["n", 3, 2, "s = 2t³ − 5t². What is the acceleration when t = 2, in m/s²?", 14, 0, "v = 6t² − 10t, so a = 12t − 10."],
    ["n", 3, 2, "s = 6t² − t³ for t > 0. At what time is it at rest?", 4, 0, "12t − 3t² = 3t(4 − t) = 0."],
    ["n", 3, 2, "s = t³ − 7t² + 10t. After it starts from O, when does it first go through O again, in seconds?", 2, 0, "t(t − 2)(t − 5) = 0."],
    ["n", 4, 3, "v = 18t − 3t². What is the greatest velocity, in m/s?", 27, 0, "a = 18 − 6t = 0, so t = 3 and v = 54 − 27."],
    ["n", 5, 3, "s = t² − 6t. How far does it travel altogether in the first 5 seconds, in metres?", 13, 0, "v = 2t − 6, so it turns at t = 3, where s = −9. At t = 5, s = −5. That's 9 out and 4 back."]] });

const sym = (P, L, alt) => geo({ w: 260, maxh: 220, items: [{ poly: P, fill: true }, ...L.map(l => ({ line: l, dash: true }))], alt }), reg = (n, r, a0 = 90) => Array.from({ length: n }, (_, i) => on(r, a0 + i * 360 / n));
X("9.15", { t: "Symmetry", ref: "4.3, C4.5, E4.5", only: BO, hi: false,
  goals: ["Find lines of symmetry", "Give the order of rotational symmetry", "Recognise planes and axes of symmetry in solids (Cambridge)"],
  body: [
    "A shape has a **line of symmetry** if you can fold it along the line and the two halves match exactly. It's a mirror line.",
    { fig: sym(reg(6, 3), [0, 1, 2, 3, 4, 5].map(i => [on(3.7, 90 + i * 30), on(3.7, 270 + i * 30)]), "A regular hexagon with six lines of symmetry"), cap: "A regular hexagon has 6 lines of symmetry: 3 through corners and 3 through the middles of sides." },
    "The **order of rotational symmetry** is how many times a shape looks the same in one full turn. If it only looks right when it's back where it started, the order is **1**, which means that it has no rotational symmetry.",
    { table: [["Shape", "Lines of symmetry", "Order of rotation"], ["square", "4", "4"], ["rectangle", "2", "2"], ["parallelogram", "0", "2"], ["rhombus", "2", "2"], ["kite", "1", "1"], ["isosceles trapezium", "1", "1"], ["equilateral triangle", "3", "3"], ["regular polygon with n sides", "n", "n"]] },
    "The **parallelogram** is the one that catches people out. It looks symmetrical, but it doesn't fold. Cut one out and try.",
    "**In 3D** (Cambridge Extended), solids have **planes** of symmetry instead of lines: flat cuts that leave two mirror-image halves. A cuboid with all its sides different has 3. An **axis** of symmetry is a line you can spin the solid around. A cylinder, a cone and a sphere look the same all the way round.",
    { anim: "symmetry3d" },
    { key: "Use tracing paper: draw round the shape, put your pencil in the middle, turn it and count." }],
  an: "Line symmetry is a butterfly, with one wing the reflection of the other. Rotational symmetry is a windmill. It has no mirror line, but it looks the same every quarter turn.",
  eg: { q: "How many planes of symmetry does a square-based pyramid have?", steps: [
    ["Look at the square base from above", "The top of the pyramid is over the middle."], ["A square has 4 lines of symmetry", "2 through the middles of the sides and 2 along the diagonals."], ["Each one makes a vertical cut through the top point", "Both halves match."], ["A horizontal cut doesn't work", "The top part is a smaller pyramid, which doesn't match the bottom."], ["4 planes of symmetry", "The same as the number of lines on the base."]] },
  tryit: { q: "Which capital letters out of H, S, T and N have rotational symmetry of order 2?", a: "H, S and N. (H has 2 lines of symmetry as well. S and N have none.)" },
  mis: ["Drawing the diagonals of a rectangle as lines of symmetry. They aren't: try folding one.", "Giving an order of 0. The smallest is 1.", "Forgetting the diagonal lines of a square."],
  qs: [
    ["n", 1, 1, "How many lines of symmetry does a regular pentagon have?", 5, 0, "One through each corner."],
    ["n", 1, 1, "What is the order of rotational symmetry of a parallelogram?", 2, 0, "It looks the same after half a turn."],
    ["m", 1, 1, "Which shape has exactly 1 line of symmetry?", "Kite", "Rectangle", "Parallelogram", "Rhombus", "It runs down the middle between the equal sides."],
    ["m", 1, 2, "Which shape has rotational symmetry but no lines of symmetry?", "Parallelogram", "Square", "Kite", "Rectangle", "It turns onto itself but doesn't fold."],
    ["n", 1, 2, "What is the order of rotational symmetry of this shape?" + geo({ w: 220, maxh: 200, items: [{ poly: [0, 90, 180, 270].flatMap(a => [on(.9, a + 45 - 90), on(3.2, a), on(.9, a + 45)]).filter((p, i) => i % 3 !== 0), fill: true }], alt: "A four-pointed star" }), 4, 0, "It fits onto itself every 90°."],
    ["n", 1, 2, "How many planes of symmetry does a cuboid have if its length, width and height are all different? (Cambridge Extended)", 3, 0, "One half way along each direction."],
    ["n", 2, 3, "How many planes of symmetry does a prism have if its cross-section is an equilateral triangle? (Cambridge Extended)", 4, 0, "3 from the triangle, and 1 half way along the length."]] });

const net = (S, alt, o = {}) => geo({ w: 300, maxh: 260, items: S.map(p => ({ poly: p.p, s: p.s, fill: p.f })), alt, ...o }), rec = (x, y, w, h, s) => ({ p: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], s });
X("9.16", { t: "Nets", ref: "4.10C, C4.2, E4.2", only: BO, hi: false,
  goals: ["Recognise the net of a solid", "Draw an accurate net", "Use a net to find a surface area"],
  body: [
    "A **net** is a flat shape that folds up to make a solid. It shows every face once, joined along the edges.",
    { fig: net([rec(0, 0, 5, 2, ["5 cm", "", "", "2 cm"]), rec(0, 2, 5, 3), rec(0, 5, 5, 2), rec(0, 7, 5, 3, ["", "", "", "3 cm"]), rec(-2, 2, 2, 3), rec(5, 2, 2, 3)], "The net of a cuboid 5 cm by 3 cm by 2 cm: a column of four rectangles with one on each side"), cap: "A net of a cuboid that is 5 cm by 3 cm by 2 cm." },
    { list: ["**Cuboid:** 6 rectangles in 3 matching pairs.", "**Triangular prism:** 2 triangles and 3 rectangles.", "**Square-based pyramid:** 1 square and 4 triangles.", "**Cylinder:** 2 circles and 1 rectangle. The rectangle is as long as the **circumference** of the circle."] },
    "**Will it fold up?** Pick one face to be the bottom and imagine folding the others. Edges that meet have to be the **same length**, and no two faces can land in the same place.",
    "**Surface area** is just the area of the net. Drawing one, even roughly, stops you missing a face.",
    { anim: "nets3d" },
    { key: "Count the faces first. Then check that touching edges match." }],
  an: "Open out a cereal box and lay it flat on the table. That's a net, with a few extra flaps for the glue.",
  eg: { q: "A square-based pyramid has a base of side 6 cm. Each triangular face has a height of 5 cm. Sketch its net and find the surface area.", steps: [
    ["One square, with a triangle on each side", "The base of each triangle is a side of the square, 6 cm."], ["Square: 6 × 6 = 36 cm²", "The base."], ["Each triangle: ½ × 6 × 5 = 15 cm²", "Use the height of the triangle, not the height of the pyramid."], ["36 + 4 × 15 = 96 cm²", "Add all five faces."]] },
  tryit: { q: "How many faces should be in the net of a hexagonal prism?", a: "8: two hexagons and six rectangles." },
  mis: ["Missing the top or the back face.", "Making the rectangle of a cylinder as long as the diameter instead of the circumference.", "Drawing two faces that would overlap when folded."],
  qs: [
    ["m", 1, 1, "Which solid has a net made of 2 triangles and 3 rectangles?", "Triangular prism", "Square-based pyramid", "Cuboid", "Tetrahedron", "The triangles are the two ends."],
    ["n", 1, 1, "How many squares are there in the net of a cube?", 6, 0, "One for each face."],
    ["n", 3, 2, "A cuboid is 5 cm by 3 cm by 2 cm. What is the area of its net, in cm²?", 62, 0, "2(15 + 10 + 6)."],
    ["n", 2, 2, "A cylinder has a radius of 4 cm. How long is the rectangle in its net, in cm, to 1 decimal place?", R(8 * PI, 1), .05, "2 × π × 4."],
    ["m", 2, 2, "Does this fold up to make a cube?" + net([rec(0, 0, 2, 2), rec(2, 0, 2, 2), rec(4, 0, 2, 2), rec(6, 0, 2, 2), rec(2, 2, 2, 2), rec(4, 2, 2, 2)], "Four squares in a row, with two more squares next to each other on the same side"), "No, two squares would land in the same place", "Yes", "No, it has too few squares", "No, it has too many squares", "The two squares on top would both be the lid, and there'd be no bottom."],
    ["n", 4, 3, "A triangular prism has ends that are right-angled triangles with sides of 3 cm, 4 cm and 5 cm. It's 10 cm long. What is the area of its net, in cm²?", 132, 0, "2 × 6 + 30 + 40 + 50."]] });

const CO = [0, 0], cir = (it, alt) => geo({ w: 270, pad: 26, items: [{ circle: [CO, 5] }, ...it], alt });
X("9.17", { t: "Chords and tangents", ref: "4.6A, 4.6B, E4.8", only: BO, hi: false, tier: { cie: "Extended only." },
  goals: ["Use the symmetry facts about chords and tangents", "Combine them with Pythagoras", "Give the reasons"],
  body: [
    "Draw a chord and a line from the centre, and you always get something symmetrical. That gives four facts.",
    { fig: cir([{ line: [on(5, 215), on(5, 325)] }, { line: [CO, [0, -2.868]], dash: true }, { line: [CO, on(5, 325)] }, { pt: CO, label: "O" }, { pt: on(5, 215), label: "A", dx: -13, dy: 10 }, { pt: on(5, 325), label: "B", dx: 13, dy: 10 }, { pt: [0, -2.868], label: "M", dy: 18 }, { ang: [on(5, 325), [0, -2.868], CO], right: true }], "A circle with centre O and a chord AB. The line from O to the midpoint M meets the chord at a right angle"), cap: "The line from the centre at right angles to a chord **cuts it in half**: AM = MB." },
    { list: ["The **perpendicular bisector** of any chord goes through the **centre**.", "**Equal chords** are the **same distance** from the centre.", "A **tangent** meets the radius at **90°**.", "The two **tangents from a point** outside are **equal in length**, and the line from that point to the centre cuts the angle between them in half."] },
    { fig: geo({ w: 320, maxh: 230, pad: 26, items: [{ circle: [CO, 3] }, { line: [[8, 0], on(3, 67.98)], ticks: 1 }, { line: [[8, 0], on(3, -67.98)], ticks: 1 }, { line: [CO, on(3, 67.98)] }, { line: [CO, on(3, -67.98)] }, { line: [CO, [8, 0]], dash: true }, { pt: CO, label: "O", dx: -12, dy: 5 }, { pt: [8, 0], label: "T", dx: 12, dy: 5 }, { pt: on(3, 67.98), label: "A", dy: -9 }, { pt: on(3, -67.98), label: "B", dy: 20 }, { ang: [[8, 0], on(3, 67.98), CO], right: true }, { ang: [[8, 0], on(3, -67.98), CO], right: true }], alt: "Two equal tangents TA and TB to a circle with centre O, with right angles at A and B" }), cap: "TA = TB. The triangles OAT and OBT are mirror images." },
    "Because there are so many right angles, **Pythagoras** and **trigonometry** come up all the time. Draw in a radius to make a right-angled triangle.",
    { anim: "circletheorem" },
    { key: "If you're stuck, join the centre to every point on the circle." }],
  an: "Fold a paper circle so that the two ends of a chord meet. The fold line is the perpendicular bisector, and it has to go through the middle, because the two halves of the circle match.",
  eg: { q: "A chord of length 24 cm is 5 cm from the centre of a circle. Find the radius.", steps: [
    ["Half the chord is 12 cm", "The perpendicular from the centre cuts the chord in half."], ["Draw the radius to the end of the chord", "It makes a right-angled triangle with sides of 5 and 12."], ["r² = 5² + 12² = 169", "Pythagoras: the radius is the hypotenuse."], ["r = 13 cm", "√169."]] },
  tryit: { q: "TA and TB are tangents. TA = 3x − 1 and TB = x + 9. Find the length of each tangent.", a: "They're equal: 3x − 1 = x + 9, so x = 5 and each is 14." },
  mis: ["Using the whole chord in Pythagoras instead of half.", "Assuming a line from the centre cuts a chord in half when it isn't at 90°.", "Saying \"it looks equal\" instead of giving the reason."],
  qs: [
    ["n", 3, 1, "A circle has a radius of 10 cm. A chord is 6 cm from the centre. How long is the chord, in cm?", 16, 0, "√(100 − 36) = 8, which is half of it."],
    ["n", 2, 1, "Two tangents from T touch a circle at A and B. Angle ATB = 50°. What is angle TAB, in degrees?", 65, 0, "TA = TB, so the triangle is isosceles: (180 − 50) ÷ 2."],
    ["m", 1, 1, "Two chords in a circle are the same length. What else is true?", "They're the same distance from the centre", "They're parallel", "They cross at the centre", "They're both diameters", "One turns onto the other about the centre."],
    ["n", 3, 2, "A chord is 14 cm long, and the radius of the circle is 25 cm. How far is the chord from the centre, in cm?", 24, 0, "√(625 − 49)."],
    ["n", 3, 2, "TA is a tangent of length 15 cm. The radius OA is 8 cm. How long is OT, in cm?", 17, 0, "There's a right angle at A: 64 + 225 = 289."],
    ["n", 4, 3, "Two parallel chords of lengths 16 cm and 12 cm are on opposite sides of the centre of a circle of radius 10 cm. How far apart are they, in cm?", 14, 0, "They're 6 cm and 8 cm from the centre."],
    ["t", 2, 2, "Explain how to find the centre of a circle using two chords.", "Draw the perpendicular bisector of each chord (1). The centre is where they cross, because both bisectors go through it (1)."]] });

X("9.18", { t: "Intersecting chords", ref: "4.6A", only: ED,
  goals: ["Use the rule when chords cross inside a circle", "Use it when they meet outside", "Set up and solve an equation"],
  body: [
    "When two chords cross, the lengths on each side of the crossing point are connected by a very neat rule.",
    { fig: cir([{ line: [on(5, 160), on(5, 340)] }, { line: [on(5, 60), on(5, 230)] }, { pt: on(5, 160), label: "A", dx: -13 }, { pt: on(5, 340), label: "B", dx: 13 }, { pt: on(5, 60), label: "C", dx: 6 }, { pt: on(5, 230), label: "D", dy: 20, dx: -4 }, { text: [.9, .55], s: "P", c: "mv" }], "Two chords AB and CD crossing at P inside a circle"), cap: "Crossing **inside**." },
    { key: "AP × PB = CP × PD" },
    "The rule still works when the chords are extended and meet **outside** the circle.",
    { fig: geo({ w: 320, maxh: 230, pad: 24, items: [{ circle: [CO, 3] }, { line: [[8, -1], on(3, 145.5)] }, { line: [[8, -1], on(3, 215)] }, { pt: [8, -1], label: "P", dx: 12, dy: 6 }, { pt: on(3, 145.5), label: "A", dx: -11, dy: -4 }, { pt: on(3, 215), label: "D", dx: -11, dy: 12 }, { pt: [2.89, .8], label: "B", dy: -10 }, { pt: [2.56, -1.565], label: "C", dy: 20 }], alt: "Two lines from P outside a circle. One meets the circle at B then A, the other at C then D" }), cap: "Meeting **outside**: PB × PA = PC × PD. Always measure **from P**." },
    "This is where most mistakes happen. PA is the **whole** length from P to the far side, not just the part inside the circle. If PB = 4 and AB = 5, then PA = 9.",
    "**Why is it true?** Join A to C and B to D. Triangles APC and DPB have the same angles (angles in the same segment, and vertically opposite angles), so they're similar. Matching sides are in the same ratio, and rearranging that gives the rule.",
    "If one of the lines is a **tangent** from P, touching at T, both of its distances are PT, so PT² = PA × PB.",
    { anim: "circletheorem" }],
  an: "Slide the crossing point along a chord. As one piece gets longer the other gets shorter, but the two multiplied together always match the other chord. It's like rectangles that all have the same area.",
  eg: { q: "Chords AB and CD, when extended, meet at P outside a circle. PB = 6 cm, AB = 4 cm and PC = 5 cm. Find CD.", steps: [
    ["PA = 6 + 4 = 10 cm", "Measure from P all the way to A."], ["PB × PA = PC × PD", "The rule, starting from P each time."], ["6 × 10 = 5 × PD, so PD = 12", "60 ÷ 5."], ["CD = 12 − 5 = 7 cm", "PD goes all the way from P, so take off PC."]] },
  tryit: { q: "Two chords cross inside a circle. One is cut into 3 cm and 8 cm. A part of the other is 4 cm. Find the rest of it.", a: "3 × 8 = 4 × x, so x = 6 cm." },
  mis: ["Using the part inside the circle (AB) instead of the whole of PA.", "Adding instead of multiplying.", "Multiplying one part of each chord together."],
  qs: [
    ["n", 2, 1, "Two chords cross inside a circle. One is cut into 9 cm and 4 cm. One part of the other is 6 cm. What is the rest of it, in cm?", 6, 0, "36 ÷ 6."],
    ["n", 2, 1, "P is outside a circle. PB = 3 cm, PA = 12 cm and PC = 4 cm. What is PD, in cm?", 9, 0, "3 × 12 = 4 × 9."],
    ["n", 3, 2, "P is outside a circle. PB = 5 cm, AB = 7 cm and PC = 6 cm. What is CD, in cm?", 4, 0, "PA = 12, so 60 = 6 × PD and PD = 10. Then 10 − 6."],
    ["n", 3, 2, "PT is a tangent from P. A line from P cuts the circle at B and A, with PB = 4 cm and PA = 9 cm. How long is PT, in cm?", 6, 0, "PT² = 36."],
    ["n", 4, 3, "Two chords cross inside a circle. One is cut into x cm and (x + 5) cm. The other is cut into 4 cm and 6 cm. Find x.", 3, 0, "x² + 5x − 24 = 0, so (x + 8)(x − 3) = 0."],
    ["n", 4, 3, "A chord 10 cm long is cut into two parts by a diameter, which it meets at right angles. The shorter part of the diameter is 2 cm. What is the radius, in cm?", 7.25, 0, "The chord is halved: 5 × 5 = 2 × y, so y = 12.5. The diameter is 14.5."]] });

const elev = (o) => geo({ w: 320, maxh: 200, items: o, alt: "A right-angled triangle with a horizontal line, a vertical height and a marked angle" });
X("9.19", { t: "Angles of elevation and depression", ref: "4.8B, E6.2", only: BO,
  goals: ["Know where each angle is measured from", "Draw the right diagram from words", "Solve problems with two triangles"],
  body: [
    "Both angles are measured **from the horizontal**, never from the vertical.",
    { list: ["Angle of **elevation**: look straight ahead, then tilt your head **up**.", "Angle of **depression**: look straight ahead, then tilt your head **down**."] },
    { fig: geo({ w: 320, maxh: 200, items: [{ line: [[0, 0], [8, 0]] }, { line: [[8, 0], [8, 4.6]] }, { line: [[0, 0], [8, 4.6]] }, { line: [[8, 4.6], [1, 4.6]], dash: true }, { ang: [[8, 0], [0, 0], [8, 4.6]], label: "e" }, { ang: [[1, 4.6], [8, 4.6], [0, 0]], label: "d" }, { ang: [[0, 0], [8, 0], [8, 4.6]], right: true }, { pt: [0, 0], label: "boat", dy: 20 }, { pt: [8, 4.6], label: "top of cliff", dy: -9, dx: -10 }], alt: "A boat and a cliff. The angle of elevation e at the boat and the angle of depression d at the top of the cliff are alternate angles" }), cap: "e is the angle of elevation from the boat. d is the angle of depression from the cliff." },
    "The two horizontal lines are **parallel**, so e and d are alternate angles: **they're equal**. That's useful, because the angle of depression is outside your triangle. Move it down to the other end, where it's inside.",
    "Then it's ordinary SOHCAHTOA. The height is usually **opposite** and the distance along the ground is **adjacent**, so it's nearly always **tan**.",
    "**Two triangles.** Find the side they share first, and keep the full value on your calculator for the second one.",
    { anim: "sohcahtoa" },
    { key: "Draw it. Mark the horizontal. Measure the angle from there." }],
  an: "Two friends wave to each other, one on the beach and one on a cliff. One looks up by exactly as much as the other looks down.",
  eg: { q: "From the top of a 45 m cliff, the angle of depression of a boat is 28°. How far is the boat from the foot of the cliff?", steps: [
    ["Angle at the boat = 28°", "Alternate angles, because the horizontals are parallel."], ["45 is opposite, and the distance d is adjacent", "Label from the 28° angle."], ["tan 28° = {45//d}", "O and A, so use tan."], [`d = {45//tan 28°} = ${R(45 / Math.tan(rad(28)), 1)} m`, "The unknown is on the bottom, so divide."]] },
  tryit: { q: "You stand 30 m from a tree. The angle of elevation of the top is 35°. How tall is the tree?", a: `30 × tan 35° = ${R(30 * Math.tan(rad(35)), 1)} m` },
  mis: ["Putting the angle of depression inside the top of the triangle. That angle is 90° minus it.", "Measuring from the vertical.", "Forgetting to add the height of the person's eyes, if the question gives it."],
  qs: [
    ["n", 2, 1, "From a point 50 m from the foot of a tower, the angle of elevation of the top is 42°. How tall is the tower, in metres, to 1 decimal place?", R(50 * Math.tan(rad(42)), 1), .05, "50 × tan 42°."],
    ["n", 2, 1, "A 6 m flagpole has a shadow 9 m long. What is the angle of elevation of the Sun, in degrees, to 1 decimal place?", R(Math.atan(6 / 9) * 180 / PI, 1), .05, "tan x = {6//9}."],
    ["m", 1, 1, "The angle of elevation of B from A is 37°. What is the angle of depression of A from B?", "37°", "53°", "143°", "127°", "They're alternate angles."],
    ["n", 3, 2, "From the top of an 80 m building, the angle of depression of a car is 33°. How far is the car from the building, in metres, to 1 decimal place?", R(80 / Math.tan(rad(33)), 1), .05, "80 ÷ tan 33°."],
    ["n", 3, 2, "A boy's eyes are 1.5 m above the ground. He stands 20 m from a tree, and the angle of elevation of the top is 40°. How tall is the tree, in metres, to 1 decimal place?", R(20 * Math.tan(rad(40)) + 1.5, 1), .05, "20 × tan 40° + 1.5."],
    ["n", 4, 3, "From the top of a 60 m cliff, the angles of depression of two boats, in line with the foot of the cliff, are 50° and 30°. How far apart are they, in metres, to 1 decimal place?", R(60 / Math.tan(rad(30)) - 60 / Math.tan(rad(50)), 1), .05, "{60//tan 30°} − {60//tan 50°}."]] });

const tg = (f, o) => graph({ x: [0, 360, 90], y: [-1, 1, 1], h: 210, w: 340, fns: [{ f }], ...o });
X("9.20", { t: "Trigonometric equations", ref: "E6.4", only: CI,
  goals: ["Solve sin x = k, cos x = k and tan x = k", "Find every answer from 0° to 360°", "Rearrange first when you need to"],
  body: [
    "If you ask your calculator for sin⁻¹(0.5) it says 30°. But 150° has a sine of 0.5 as well. A trig equation usually has **two** answers between 0° and 360°, and it's your job to find the second.",
    { fig: tg(d => Math.sin(rad(d)), { lines: [[0, .5, 360, .5, "gl2"], [30, 0, 30, .5, "gl"], [150, 0, 150, .5, "gl"]], alt: "The sine curve with the line y = 0.5 crossing it at 30 and 150 degrees" }), cap: "sin x = 0.5 at 30° and at 150°." },
    { table: [["Equation", "First answer (calculator)", "Second answer"], ["sin x = k", "x", "180 − x"], ["cos x = k", "x", "360 − x"], ["tan x = k", "x", "180 + x"]] },
    "**If the calculator gives a negative angle,** for sin x = −0.4 say, you get −23.6°. That's outside 0° to 360°. Use the rule: 180 − (−23.6) = 203.6°. Then add 360 to the negative one: 336.4°.",
    "**Rearrange first.** 3 cos x + 2 = 0 becomes cos x = −{2//3}. Get the sin, cos or tan on its own before you use the inverse button.",
    { anim: "trigcircle" },
    { key: "Sketch the graph, draw the line and count the crossings. That's how many answers you need." }],
  an: "Ask when a big wheel carriage is 20 m up. There are two answers, once on the way up and once on the way down. If you only give one, you've missed half the ride.",
  eg: { q: "Solve 5 sin x + 2 = 0 for 0° ≤ x ≤ 360°.", steps: [
    ["sin x = −0.4", "Subtract 2, then divide by 5."], ["sin⁻¹(−0.4) = −23.6°", "This isn't between 0° and 360°."], ["−23.6 + 360 = 336.4°", "A full turn brings you back to the same place."], ["180 − (−23.6) = 203.6°", "The other place where the sine has this value."], ["x = 203.6° or 336.4°", "The sine curve is below the axis from 180° to 360°, so both make sense."]] },
  tryit: { q: "Solve tan x = 1 for 0° ≤ x ≤ 360°.", a: "45°, and 180 + 45 = 225°." },
  mis: ["Giving only one answer.", "Using 180 − x for cosine. It's 360 − x.", "Pressing the inverse button before rearranging."],
  qs: [
    ["a", 2, 1, "Solve cos x = 0.5 for 0° ≤ x ≤ 360°. Give both answers.", "60, 300", "360 − 60."],
    ["a", 3, 1, "Solve sin x = 0.8 for 0° ≤ x ≤ 360°. Give both answers to 1 decimal place.", "53.1, 126.9", "180 − 53.1."],
    ["a", 3, 2, "Solve tan x = 3 for 0° ≤ x ≤ 360°. Give both answers to 1 decimal place.", "71.6, 251.6", "180 + 71.6."],
    ["a", 3, 2, "Solve 4 cos x = −1 for 0° ≤ x ≤ 360°. Give both answers to 1 decimal place.", "104.5, 255.5", "cos x = −0.25."],
    ["a", 4, 3, "Solve 3 sin x + 1 = 0 for 0° ≤ x ≤ 360°. Give both answers to 1 decimal place.", "199.5, 340.5", "sin⁻¹(−{1//3}) = −19.5°."],
    ["n", 1, 2, "How many solutions does sin x = 1.4 have?", 0, 0, "Sine never goes above 1."],
    ["m", 1, 2, "For which value of k does cos x = k have only one solution from 0° to 360°?", "−1", "0", "1", "0.5", "Only at 180°. (cos x = 1 happens at both 0° and 360°.)"]] });

const amb = (() => { const A = 35, b = 9, a = 6, h = b * Math.sin(rad(A)), d = Math.sqrt(a * a - h * h), m = b * Math.cos(rad(A)), Cc = [m, h]; return geo({ w: 320, maxh: 210, items: [{ line: [[0, 0], [m + d + 1, 0]] }, { line: [[0, 0], Cc], label: "9 cm", side: 1 }, { line: [Cc, [m + d, 0]], label: "6 cm", side: 1 }, { line: [Cc, [m - d, 0]], dash: true }, { ang: [[9, 0], [0, 0], Cc], label: "35°", r: 34 }, { pt: [m + d, 0], label: "B₁", dy: 20 }, { pt: [m - d, 0], label: "B₂", dy: 20 }, { pt: Cc, label: "C", dy: -9 }, { pt: [0, 0], label: "A", dx: -12, dy: 6 }], alt: "Angle A is 35 degrees and AC is 9 cm. The 6 cm side from C can reach the base line in two places, B1 and B2" }); })();
X("9.21", { t: "The sine rule: when there are two answers", ref: "E6.5", only: CI,
  goals: ["Recognise when a triangle could be drawn in two ways", "Find both possible angles", "Know when one has to be rejected"],
  body: [
    "You know two sides and an angle that **isn't between them**. Sometimes there are **two different triangles** that fit. This is called the **ambiguous case**.",
    { fig: amb, cap: "AC = 9 cm, BC = 6 cm and angle A = 35°. The 6 cm side can swing like a door and touch the base in two places." },
    "It happens because sin x = sin(180° − x). When the sine rule gives you sin B = 0.860, your calculator says 59.4°, but 180 − 59.4 = 120.6° has the same sine.",
    { list: ["Use the sine rule to find the angle in the ordinary way.", "Work out **180 minus** that angle.", "**Test it:** add it to the angle you were given. If the total is **less than 180°**, there's room for a third angle and both triangles exist. If it's 180° or more, throw it away."] },
    "If the question says that the angle is **obtuse** or **acute**, or gives you a diagram, choose the one that fits. If it says \"find the two possible values\", give both.",
    "A quick check: the ambiguous case can only happen when the side **opposite** the angle you know is the **shorter** of the two.",
    { anim: "anytriangle" },
    { key: "Second angle = 180 − first. Keep it only if the angles still fit into 180°." }],
  an: "Tell two people \"walk 9 km from A, then 6 km more, and finish on the road\". They could follow your instructions perfectly and end up in two different places.",
  eg: { q: "In triangle ABC, AC = 9 cm, BC = 6 cm and angle BAC = 35°. Find the two possible sizes of angle ABC.", steps: [
    ["{sin B//9} = {sin 35°//6}", "AC = 9 is opposite B, and BC = 6 is opposite A."], [`sin B = {9 sin 35°//6} = ${(9 * Math.sin(rad(35)) / 6).toFixed(4)}`, "Multiply by 9."], [`B = ${R(Math.asin(9 * Math.sin(rad(35)) / 6) * 180 / PI, 1)}°`, "The acute answer, from the calculator."], [`180 − 59.4 = 120.6°`, "The obtuse one with the same sine."], ["120.6 + 35 = 155.6, which is less than 180", "So this triangle exists too, and both answers are right."]] },
  tryit: { q: "The sine rule gives angle P = 40° (acute), and angle Q = 150° is given. Could P be 140° instead?", a: "No. 140 + 150 is more than 180, so there's no such triangle." },
  mis: ["Stopping at the calculator's answer.", "Giving both without checking that they fit.", "Trying this with the cosine rule. It doesn't need it, because an obtuse angle gives a negative cosine."],
  qs: [
    ["n", 1, 1, "sin x = sin 48°, and x is obtuse. What is x, in degrees?", 132, 0, "180 − 48."],
    ["n", 3, 2, "In triangle ABC, AC = 11 cm, BC = 8 cm and angle A = 40°. Angle B is obtuse. Find angle B, in degrees, to 1 decimal place.", R(180 - Math.asin(11 * Math.sin(rad(40)) / 8) * 180 / PI, 1), .05, "sin B = {11 sin 40°//8}, which gives 62.1° or 117.9°."],
    ["m", 2, 2, "The sine rule gives an angle of 25°, and another angle in the triangle is 160°. What about the second possible answer, 155°?", "Reject it, because 155 + 160 is more than 180", "Keep it, because sin 155° = sin 25°", "Reject it, because it's obtuse", "Keep both", "It wouldn't leave room in the triangle."],
    ["m", 1, 2, "When can there be two possible triangles?", "Two sides and an angle that isn't between them", "Three sides", "Two sides and the angle between them", "Two angles and a side", "The side opposite the known angle can swing to two positions."],
    ["a", 4, 3, "In triangle PQR, PR = 10 cm, QR = 7 cm and angle P = 38°. Find the two possible sizes of angle Q, to 1 decimal place.", "61.6, 118.4", "sin Q = {10 sin 38°//7} = 0.8795... Both fit: 118.4 + 38 = 156.4."],
    ["n", 2, 3, "In triangle ABC, AC = 6 cm, BC = 9 cm and angle A = 50°. How many different triangles are possible?", 1, 0, "sin B = 0.5107, so B = 30.7° or 149.3°. But 149.3 + 50 is more than 180."]] });

X("9.22", { t: "Length of a line segment", ref: "E3.4", only: CI,
  goals: ["Find the distance between two points", "Leave it as an exact surd", "Use it to prove things about shapes"],
  body: [
    "The straight line between two points is the **hypotenuse** of a right-angled triangle. One short side is the difference in x, and the other is the difference in y. So it's just Pythagoras.",
    { fig: graph({ x: [0, 8, 1], y: [0, 7, 1], w: 310, h: 280, lines: [[1, 2, 7, 5, "gc"], [1, 2, 7, 2, "gl"], [7, 2, 7, 5, "gl"]], pts: [[1, 2, "A(1, 2)", 4, 18], [7, 5, "B(7, 5)", -6, -10]], alt: "A(1, 2) and B(7, 5) joined by a line, with a right-angled triangle 6 across and 3 up" }), cap: "6 across and 3 up, so AB = √(6² + 3²) = √45 = 3√5." },
    { key: "Length = √((x₂ − x₁)² + (y₂ − y₁)²)" },
    "It doesn't matter which point you start from. If a difference is negative, it's positive once you've squared it.",
    "**What it's used for.** Two equal lengths show that a triangle is isosceles. The distance from the centre to a point on a circle is the radius. And if a² + b² = c² for the three sides, there's a right angle."],
  an: "A crow flying from A to B goes in a straight line. You have to walk along one street and up another. Pythagoras works out the crow's journey from yours.",
  eg: { q: "A is (−3, 4), B is (1, 7) and C is (4, 3). Show that triangle ABC is isosceles and right-angled.", steps: [
    ["AB² = 4² + 3² = 25", "1 − (−3) = 4, and 7 − 4 = 3."], ["BC² = 3² + (−4)² = 25", "4 − 1 = 3, and 3 − 7 = −4."], ["AB = BC = 5, so it's isosceles", "Two equal sides."], ["AC² = 7² + (−1)² = 50", "4 − (−3) = 7, and 3 − 4 = −1."], ["25 + 25 = 50, so there's a right angle at B", "Pythagoras works, with AC as the hypotenuse."]] },
  tryit: { q: "Find the length of the line from (2, −1) to (10, 5).", a: "√(8² + 6²) = √100 = 10." },
  mis: ["Forgetting the square root at the end.", "Slipping up with negatives: 3 − (−4) = 7.", "Adding the coordinates instead of subtracting. That's for the midpoint."],
  qs: [
    ["n", 2, 1, "Find the distance from (1, 3) to (4, 7).", 5, 0, "√(9 + 16)."],
    ["n", 2, 1, "Find the distance from (−2, 5) to (10, 0).", 13, 0, "√(144 + 25)."],
    ["a", 3, 2, "Find the exact length of the line from (1, 1) to (5, 9). Give your answer in the form a√b.", "4√5", "√(16 + 64) = √80."],
    ["n", 2, 2, "A circle has its centre at (3, −2) and goes through (6, 2). What is its radius?", 5, 0, "√(9 + 16)."],
    ["a", 4, 3, "The distance from (2, 1) to (k, 9) is 10. Find both possible values of k.", "8, −4", "(k − 2)² + 64 = 100, so k − 2 = ±6."],
    ["m", 3, 3, "A(0, 0), B(4, 2) and C(3, 4). Which angle is a right angle?", "The one at B", "The one at A", "The one at C", "None of them", "AB² = 20, BC² = 5 and AC² = 25. AC is the hypotenuse, so the right angle is opposite it."]] });

X("9.23", { t: "Magnitude and position vectors", ref: "5.1, E7.3, E7.4", only: BO,
  goals: ["Find the magnitude of a vector", "Use position vectors", "Find the vector from one point to another"],
  body: [
    "A vector has a **direction** and a size. The size, or length of the arrow, is called its **magnitude** or **modulus**. It's written with straight lines: |**a**| or |AB→|.",
    { fig: graph({ x: [0, 5, 1], y: [0, 5, 1], w: 270, h: 260, lines: [[0, 0, 4, 3, "gc"], [0, 0, 4, 0, "gl"], [4, 0, 4, 3, "gl"]], pts: [[4, 3, "", 0, 0]], alt: "The vector 4 across and 3 up, drawn as the hypotenuse of a right-angled triangle" }), cap: "|{v:4,3}| = √(4² + 3²) = 5" },
    { key: "|{v:x,y}| = √(x² + y²)" },
    "A magnitude is a length, so it's **never negative**: |{v:−4,3}| is 5 as well.",
    "**Position vectors.** The position vector of A is the vector from the **origin** to A: OA→. If A is (3, 7), then OA→ = {v:3,7}. The numbers are the same, but one is a place and the other is a journey.",
    "**From one point to another:** AB→ = OB→ − OA→. It's **finish minus start**, because you go back from A to O and then out to B.",
    { list: ["Multiplying a vector by k multiplies its magnitude by k: |3**a**| = 3|**a**|.", "But |**a** + **b**| is **not** |**a**| + |**b**|, unless they point the same way. Add the vectors first, then find the magnitude."] },
    { anim: "vectors2d" }],
  an: "\"Walk 4 blocks east and 3 blocks north\" is the vector. \"You'll be 5 blocks away\" is the magnitude. Someone told only the magnitude could be anywhere on a circle.",
  eg: { q: "A is (−1, 5) and AB→ = {v:7,−3}. Find the coordinates of B and the distance of B from the origin.", steps: [
    ["OB→ = OA→ + AB→", "Go to A first, then along AB."], ["= {v:−1,5} + {v:7,−3} = {v:6,2}", "Add the tops and add the bottoms."], ["B is (6, 2)", "Turn the position vector back into coordinates."], ["|OB→| = √(36 + 4) = √40", "The distance from O is the magnitude."], ["= 2√10, or 6.32", "Exact or 3 significant figures."]] },
  tryit: { q: "P is (2, 9) and Q is (7, −3). Find PQ→ and its magnitude.", a: "{v:5,−12}. √(25 + 144) = 13." },
  mis: ["Working out start minus finish.", "Writing |{v:−4,3}| = √(−16 + 9). Squaring a negative gives a positive.", "Adding two magnitudes when you should add the vectors first."],
  qs: [
    ["n", 2, 1, "Find |{v:6,−8}|.", 10, 0, "√(36 + 64)."],
    ["n", 2, 1, "Find |{v:−5,−12}|.", 13, 0, "√(25 + 144)."],
    ["m", 1, 1, "A is (4, 1) and B is (9, 3). What is AB→?", "{v:5,2}", "{v:−5,−2}", "{v:13,4}", "{v:2,5}", "Finish minus start."],
    ["a", 2, 2, "C is (3, −2) and CD→ = {v:−4,6}. What are the coordinates of D?", "(−1, 4)", "3 − 4 and −2 + 6."],
    ["n", 3, 2, "**a** = {v:2,3} and **b** = {v:4,5}. Find |**a** + **b**|.", 10, 0, "{v:6,8}."],
    ["n", 2, 2, "|**a**| = 7. What is |−2**a**|?", 14, 0, "Twice as long, in the opposite direction. A length can't be negative."],
    ["a", 3, 3, "|{v:k,5}| = 13. Find both possible values of k.", "12, −12", "k² + 25 = 169."],
    ["a", 4, 3, "ABCD is a parallelogram. A is (1, 2), B is (4, 8) and C is (9, 7). Find the coordinates of D.", "(6, 1)", "AD→ = BC→ = {v:5,−1}."]] });

X("9.24", { t: "Frustums and parts of solids", ref: "E5.5, C5.5", only: CI,
  goals: ["Find the volume of a frustum", "Work with solids joined together or cut in half", "Find the surface area without counting hidden faces"],
  body: [
    "A **frustum** is what's left when you cut the top off a cone or a pyramid, parallel to the base. A bucket, a lampshade and a paper cup are all frustums.",
    { key: "Frustum = big cone − small cone" },
    "The small cone that was cut off is **similar** to the big one. Use that to find a missing height or radius: the ratio of the radii is the same as the ratio of the heights.",
    { anim: "frustum3d" },
    { list: ["Cone: V = {1//3}πr²h, and the curved surface = πrl", "Pyramid: V = {1//3} × base area × h", "Sphere: V = {4//3}πr³, and the surface = 4πr²", "Hemisphere: **half** the sphere, and don't forget the flat circle for the surface"] },
    "**Solids joined together.** For volume, add them. For **surface area**, only count what you could **touch**. When a cone sits on a hemisphere, the circle where they join is hidden, so leave it out.",
    "**Curved surface of a frustum:** big cone πRL minus small cone πrl. Then add the circles at the ends if it's solid."],
  an: "A traffic cone with the tip missing. It's hard to measure what's there directly, but easy to imagine the whole cone and take away the bit that isn't.",
  eg: { q: "A frustum is made by cutting a cone of height 15 cm and base radius 6 cm, parallel to the base and 10 cm above it. Find the volume of the frustum in terms of π.", steps: [
    ["The small cone has a height of 15 − 10 = 5 cm", "The cut is 10 cm up, so 5 cm is removed."], ["{r//6} = {5//15}, so r = 2 cm", "Similar triangles."], ["Big cone: {1//3} × π × 36 × 15 = 180π", "The whole cone."], ["Small cone: {1//3} × π × 4 × 5 = {20//3}π", "The part cut off."], ["180π − {20//3}π = {520//3}π cm³", "Subtract, and leave it in terms of π."]] },
  tryit: { q: "A solid hemisphere has a radius of 5 cm. Find its total surface area in terms of π.", a: "Curved part 2π × 25 = 50π, plus the flat circle 25π. Total 75π cm²." },
  mis: ["Subtracting the heights and using one cone formula with an average radius.", "Leaving out the flat face of a hemisphere, or including a hidden one.", "Mixing up the slant height l with the vertical height h."],
  qs: [
    ["n", 3, 1, "A cone has a height of 12 cm and a radius of 8 cm. The top 3 cm is cut off. What is the radius of the small cone, in cm?", 2, 0, "{3//12} of 8."],
    ["n", 4, 2, "A cone has a height of 12 cm and a radius of 8 cm. The top 3 cm is cut off, parallel to the base. What is the volume of the frustum, to the nearest cm³?", Math.round(PI * (64 * 12 - 4 * 3) / 3), 1, "256π − 4π = 252π."],
    ["n", 3, 2, "A solid is a cylinder of radius 3 cm and height 10 cm with a hemisphere of radius 3 cm on top. What is its volume, to the nearest cm³?", Math.round(90 * PI + 18 * PI), 1, "90π + 18π."],
    ["n", 4, 3, "What is the total surface area of that solid (the cylinder of radius 3 cm and height 10 cm with a hemisphere on top), to the nearest cm²?", Math.round(9 * PI + 60 * PI + 18 * PI), 1, "Base 9π + curved side 60π + hemisphere 18π. The circle where they join is hidden."],
    ["m", 1, 1, "A plane cuts the top off a pyramid, parallel to its base. What is the part at the bottom called?", "A frustum", "A prism", "A hemisphere", "A sector", "It works for pyramids and cones."],
    ["a", 5, 3, "A cone has a height of 20 cm. It's cut half way up, parallel to the base. What fraction of the volume is in the bottom part?", "{7//8}", "The top cone is similar with scale factor {1//2}, so its volume is {1//8} of the whole."]] });

X("9.25", { t: "Quartiles and the interquartile range", ref: "6.2B, 6.2C, E9.3", only: BO,
  goals: ["Find the quartiles of a list", "Work out the interquartile range", "Compare two sets of data"],
  body: [
    "The **range** tells you how spread out the data is, but one odd value can wreck it. The **interquartile range** (IQR) looks only at the **middle half**, so unusual values at the ends don't affect it.",
    { list: ["Put the data **in order**.", "The **median** is the middle value.", "The **lower quartile** (LQ) is a quarter of the way in.", "The **upper quartile** (UQ) is three quarters of the way in.", "**IQR = UQ − LQ**"] },
    "For n values in order, the lower quartile is the {n + 1//4}th value, the median is the {n + 1//2}th, and the upper quartile is the {3(n + 1)//4}th. If you land half way between two values, take the number half way between them.",
    { fig: geo({ w: 340, maxh: 130, pad: 14, items: ["3", "5", "6", "8", "9", "11", "12", "15", "16", "20", "28"].map((s, i) => ({ text: [i * 1.2, 0], s, c: [2, 5, 8].includes(i) ? "mv" : "ma" })).concat([[2, "LQ"], [5, "median"], [8, "UQ"]].flatMap(([i, s]) => [{ line: [[i * 1.2, -.5], [i * 1.2, -1.1]] }, { text: [i * 1.2, -1.6], s }])), alt: "Eleven numbers in order with the 3rd, 6th and 9th marked as lower quartile, median and upper quartile" }), cap: "11 values, so use the 3rd, 6th and 9th: LQ = 6, median = 11 and UQ = 16. The IQR is 10." },
    "**Comparing two sets** needs two sentences. Compare the **medians** (which is higher **on average**), and compare the **IQRs** (which is more **consistent**: a smaller IQR means less spread). Say what it means in the story, not just which number is bigger.",
    { anim: "averages" },
    { key: "Average and spread, both in context." }],
  an: "To judge how much a class usually spends on lunch, ignore the quarter who spend least and the quarter who spend most. The IQR is how much the ordinary people in the middle differ.",
  eg: { q: "Here are 15 waiting times in minutes: 4, 7, 8, 8, 10, 12, 13, 15, 16, 16, 19, 21, 24, 25, 40. Find the interquartile range.", steps: [
    ["They're already in order, and n = 15", "Always check this first."], ["LQ is the {16//4} = 4th value: 8", "Count along the list."], ["UQ is the {48//4} = 12th value: 21", "Three quarters of 16."], ["IQR = 21 − 8 = 13 minutes", "The 40 hasn't affected it. The range is 36."]] },
  tryit: { q: "Find the IQR of 9, 2, 5, 14, 7, 11, 3.", a: "In order: 2, 3, 5, 7, 9, 11, 14. LQ is the 2nd value, 3. UQ is the 6th value, 11. IQR = 8." },
  mis: ["Forgetting to put the data in order.", "Giving the position (the 4th) as the answer instead of the value.", "Saying \"the IQR is smaller\" without saying what it means."],
  qs: [
    ["n", 2, 1, "Find the lower quartile of 2, 5, 6, 9, 10, 13, 17.", 5, 0, "The 2nd value."],
    ["n", 2, 1, "Find the interquartile range of 2, 5, 6, 9, 10, 13, 17.", 8, 0, "13 − 5."],
    ["n", 3, 2, "Find the interquartile range of 21, 14, 30, 18, 25, 16, 11, 19, 27, 22, 15.", 10, 0, "In order: 11, 14, 15, 16, 18, 19, 21, 22, 25, 27, 30. 25 − 15."],
    ["m", 1, 1, "Why is the IQR sometimes better than the range?", "It isn't affected by unusually big or small values", "It's always bigger", "It uses every value", "It's an average", "It only looks at the middle half."],
    ["m", 1, 2, "Team A's scores have an IQR of 4 and Team B's have an IQR of 11. What does that tell you?", "Team A is more consistent", "Team A scores more", "Team B is better", "Team B played more games", "A smaller IQR means less spread."],
    ["t", 2, 2, "Class X has a median of 62 and an IQR of 9. Class Y has a median of 55 and an IQR of 20. Compare their results.", "Class X did better on average, because its median is higher (1). Class X's marks were more consistent, because its IQR is smaller (1)."],
    ["n", 3, 3, "Seven numbers in order are 3, 5, x, 10, 12, 16, 20. The interquartile range is 11, and the mean is 10.5. What is x, to 1 decimal place?", 7.5, 0, "The total is 7 × 10.5 = 73.5, and the others add up to 66."]] });

const cp = [[0, 0], [20, 6], [40, 24], [60, 62], [80, 92], [100, 100]];
X("9.26", { t: "Percentiles", ref: "E9.6", only: CI,
  goals: ["Say what a percentile means", "Read one from a cumulative frequency curve", "Work backwards from a value"],
  body: [
    "Quartiles split the data into quarters. **Percentiles** split it into hundredths. The **90th percentile** is the value that 90% of the data is **at or below**.",
    "You already know some: the lower quartile is the 25th percentile, the median is the 50th, and the upper quartile is the 75th.",
    { fig: graph({ x: [0, 100, 20], y: [0, 100, 20], sub: 2, h: 300, w: 330, xl: "Mark", yl: "Cumulative frequency", fns: [{ f: x => { let i = 0; while (i < 4 && x > cp[i + 1][0]) i++; const [a, p] = cp[i], [b, q] = cp[i + 1]; return p + (q - p) * (x - a) / (b - a); } }], pts: cp.map(p => [...p]), lines: [[0, 92, 80, 92, "gl"], [80, 92, 80, 0, "gl"]], alt: "Cumulative frequency polygon for 100 marks through (20, 6), (40, 24), (60, 62) and (80, 92), with a dashed line across from 92 and down to 80" }), cap: "100 students. The 92nd percentile is a mark of 80." },
    { list: ["Work out that percentage **of the total frequency**.", "Go across from that number on the **side** axis to the curve.", "Go **down** and read off the value."] },
    "**The other way round:** to find what percentile a value is, go up from it, read the cumulative frequency, and turn that into a percentage of the total.",
    { anim: "cumfreq" },
    { key: "The percentage goes on the side axis. The answer comes from the bottom one." }],
  an: "If a baby is on the 70th percentile for height, line up 100 babies of the same age in order. This one would be about 70th from the shortest.",
  eg: { q: "240 people ran a race. How do you find the time for the 15th percentile, and what does it mean?", steps: [
    ["15% of 240 = 36", "Find the position. It isn't 15 unless the total is 100."], ["Go across from 36 to the curve, then down", "Read off the time."], ["15% of the runners took this time or less", "A low percentile is a short time, so these are the fastest runners."]] },
  tryit: { q: "On the graph above, what percentage of students scored more than 40?", a: "24 scored 40 or less, so 76 scored more: 76%." },
  mis: ["Reading across from 90 when the total isn't 100.", "Reading the answer from the side axis.", "Forgetting to subtract when the question says \"more than\"."],
  qs: [
    ["m", 1, 1, "What does it mean if 34 kg is the 80th percentile?", "80% of the values are 34 kg or less", "80% of the values are more than 34 kg", "34% of the values are 80 kg", "The heaviest is 34 kg", "Percentiles count up from the smallest."],
    ["n", 1, 1, "There are 180 values. Which cumulative frequency gives the 65th percentile?", 117, 0, "65% of 180."],
    ["n", 1, 1, "Which percentile is the same as the lower quartile?", 25, 0, "A quarter is 25%."],
    ["n", 2, 2, "There are 60 people, and 42 of them are 170 cm or shorter. What percentile is 170 cm?", 70, 0, "42 ÷ 60 = 0.7."],
    ["n", 2, 2, "120 students take a test. Those above the 85th percentile get a prize. How many prizes are there?", 18, 0, "15% of 120."],
    ["n", 3, 3, "On a cumulative frequency graph with a total of 200, the 10th percentile is 32 and the 90th percentile is 71. How many values lie between 32 and 71?", 160, 0, "80% of 200."]] });

X("9.27", { t: "Factorising by grouping", ref: "E2.2", only: CI,
  goals: ["Factorise four terms in pairs", "Factorise cubics with x as a factor", "Choose the right method"],
  body: [
    "Some expressions have **four terms** and nothing that goes into all of them, like ax + bx + 3a + 3b. Take them **two at a time**.",
    { list: ["Split it into two pairs: (ax + bx) + (3a + 3b).", "Factorise each pair: x(a + b) + 3(a + b).", "**The brackets match.** So (a + b) is a common factor: **(a + b)(x + 3)**."] },
    "If the brackets don't match, change the order of the terms and try again. If they're the same but with opposite signs, take out a negative: −2(x − 5) instead of 2(5 − x).",
    "**Cubics** in this course always have an **x** in every term. Take it out first, and what's left is a quadratic: x³ − 5x² + 6x = x(x² − 5x + 6) = x(x − 2)(x − 3).",
    "**Which method?** Ask these in order, and keep going until nothing more comes out:",
    { list: ["Is there a **common factor**? Take it out first, always.", "**Two terms**, both squares, with a minus? Difference of two squares.", "**Three terms**? A quadratic: two brackets.", "**Four terms**? Grouping."] },
    { anim: "areagrid" },
    { key: "Expand your answer to check it. It takes ten seconds." }],
  an: "Two friends each buy an apple and a banana, and three more people do the same. You could list all ten pieces of fruit, or say \"5 lots of (apple + banana)\". Grouping spots that everyone bought the same pair.",
  eg: { q: "Factorise completely 6xy − 9x + 4y − 6", steps: [
    ["(6xy − 9x) + (4y − 6)", "Two pairs."], ["3x(2y − 3) + 2(2y − 3)", "Take the biggest factor out of each. The brackets match."], ["(2y − 3)(3x + 2)", "Take out the common bracket."], ["Check: 6xy + 4y − 9x − 6", "The same four terms, in a different order."]] },
  tryit: { q: "Factorise completely 2x³ − 18x", a: "2x(x² − 9) = 2x(x + 3)(x − 3)" },
  mis: ["Stopping at x(a + b) + 3(a + b). That's still an addition, so it isn't factorised.", "Getting the sign wrong in the second pair.", "Not looking for a common factor first."],
  qs: [
    ["a", 2, 1, "Factorise px + py + 4x + 4y", "(x + y)(p + 4)", "p(x + y) + 4(x + y)."],
    ["a", 2, 2, "Factorise ab − 5a + 2b − 10", "(b − 5)(a + 2)", "a(b − 5) + 2(b − 5)."],
    ["a", 2, 2, "Factorise completely x³ + 7x² + 12x", "x(x + 3)(x + 4)", "Take out x first."],
    ["a", 3, 2, "Factorise completely 5x³ − 20x", "5x(x + 2)(x − 2)", "5x(x² − 4)."],
    ["a", 3, 3, "Factorise 2ax − 6bx − ay + 3by", "(a − 3b)(2x − y)", "2x(a − 3b) − y(a − 3b)."],
    ["m", 1, 1, "What's the first thing to look for when you factorise anything?", "A common factor", "Two squares", "Four terms", "Two numbers that add to the middle", "It makes everything after it easier."],
    ["a", 4, 3, "Simplify {x² − 4//xy + 2y − 3x − 6}", "{x − 2//y − 3}", "The bottom is y(x + 2) − 3(x + 2) = (x + 2)(y − 3). Type it as (x-2)/(y-3)."]] });

X("9.28", { t: "Equations with the unknown in the power", ref: "2.1, C2.4, E2.4", only: BO, hi: false,
  goals: ["Solve equations like 2ˣ = 32", "Write both sides as powers of the same number", "Deal with fractions and roots"],
  body: [
    "In 2ˣ = 32 the unknown is the **power**. You need to ask: 2 to the power of what makes 32? Since 2⁵ = 32, x = 5.",
    { key: "Same base on both sides? Then the powers must be equal." },
    { list: ["Write **both sides** as powers of the **same number**.", "Use the index laws to tidy each side into a single power.", "**Put the powers equal** and solve."] },
    "To solve 9ˣ = 27, you can't get from 9 to 27 with a whole-number power. But both are powers of 3: 9 = 3² and 27 = 3³. So 3²ˣ = 3³, which gives 2x = 3 and x = 1.5.",
    "**Fractions and roots** are powers too. {1//8} = 2⁻³, √5 = 5 to the power {1//2}, and anything to the power 0 is 1.",
    "It helps to know these by heart:",
    { table: [["Base", "Powers"], ["2", "2, 4, 8, 16, 32, 64, 128"], ["3", "3, 9, 27, 81, 243"], ["4", "4, 16, 64, 256"], ["5", "5, 25, 125, 625"]] },
    { anim: "indices" }],
  an: "Comparing $5 with 400 pence. You can't tell anything until they're in the same money. The base is the currency. Once both sides use the same one, you can compare the powers directly.",
  eg: { q: "Solve 4ˣ⁺¹ = {1//8}", steps: [
    ["4 = 2² and {1//8} = 2⁻³", "Both are powers of 2."], ["(2²)ˣ⁺¹ = 2⁻³", "Swap them in."], ["2²ˣ⁺² = 2⁻³", "Multiply the powers: 2 × (x + 1)."], ["2x + 2 = −3", "The bases match, so the powers are equal."], ["x = −2.5", "Solve the equation."]] },
  tryit: { q: "Solve 5ˣ × 5³ = 5¹⁰", a: "Add the powers: x + 3 = 10, so x = 7." },
  mis: ["Dividing 32 by 2 to get 16. The x isn't multiplying.", "Multiplying only part of the power: (2²)ˣ⁺¹ is 2²ˣ⁺², not 2²ˣ⁺¹.", "Forgetting that 1 is any number to the power 0."],
  qs: [
    ["n", 1, 1, "Solve 3{^x} = 81", 4, 0, "3⁴ = 81."],
    ["n", 1, 1, "Solve 7{^x} = 1", 0, 0, "Anything to the power 0 is 1."],
    ["n", 2, 1, "Solve 2{^x} = {1//16}", -4, 0, "16 = 2⁴."],
    ["n", 2, 2, "Solve 5{^2x} = 625", 2, 0, "5⁴ = 625, so 2x = 4."],
    ["n", 3, 2, "Solve 8{^x} = 32", 5 / 3, .01, "2³ˣ = 2⁵, so 3x = 5. (Give a decimal to 2 decimal places, or a fraction.)"],
    ["n", 3, 2, "Solve 2{^x} × 4 = 2⁹", 7, 0, "4 = 2², so x + 2 = 9."],
    ["n", 3, 3, "Solve 9{^x−1} = 27", 2.5, 0, "2(x − 1) = 3."],
    ["n", 4, 3, "Solve 2{^x+3} = 4{^x}", 3, 0, "x + 3 = 2x."]] });
})();
