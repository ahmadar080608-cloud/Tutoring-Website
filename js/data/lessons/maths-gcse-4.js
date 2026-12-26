/* GCSE Maths, Grade 4: lessons 4.1 to 4.20 */
(function(){
const { geo, graph, nline, tab, bars } = MD, R = (x, d = 2) => +x.toFixed(d), PI = Math.PI, rad = d => d * PI / 180;
const at = ([x, y], l, d) => [x + l * Math.cos(rad(d)), y + l * Math.sin(rad(d))];

MG("4.1", { t: "Compound interest and depreciation", ref: "R9, R16", mg: "compound-interest.php", pdf: "4-compound-interest.pdf",
  goals: ["Work out compound interest over several years", "Work out how something loses value", "Compare compound with simple interest"],
  body: [
    "With **simple** interest you earn the same amount every year, because it's always worked out on the money you started with. With **compound** interest, each year's interest is added on, and the next year you earn interest **on the interest** as well.",
    { table: [["£1000 at 10%", "Simple", "Compound"], ["After 1 year", "£1100", "£1100"], ["After 2 years", "£1200", "£1210"], ["After 3 years", "£1300", "£1331"]] },
    "You could work it out a year at a time, but there's a quicker way. Adding 10% is the same as multiplying by 1.1. Doing that three times is × 1.1 × 1.1 × 1.1, which is **× 1.1³**.",
    { key: "Final amount = starting amount × multiplier{^number of years}" },
    "**Depreciation** means losing value. The method is the same but the multiplier is less than 1. A car that loses 15% a year keeps 85% of its value, so multiply by 0.85 each year.",
    "If the rate changes, use a different multiplier for those years. 5% for the first year and 3% for the next two: × 1.05 × 1.03².",
    "To find **how many years** it takes to reach an amount, try different powers on your calculator until you go past it.",
    { anim: "compound" }],
  an: "Rolling a snowball down a hill. The bigger it gets, the more snow it picks up on each turn. Simple interest is throwing the same handful of snow at it each time.",
  eg: { q: "Priya puts £4500 in an account paying 2.4% compound interest a year. How much interest does she earn in 5 years?", steps: [
    ["Multiplier = 1.024", "100% + 2.4% = 102.4%. Be careful: 1.24 would be 24%."],
    ["4500 × 1.024⁵ = 5066.55...", "The power is the number of years."],
    ["5066.55 − 4500 = £566.55", "The question asks for the interest, not the total, so take off what she started with."]] },
  tryit: { q: "A van costs £18 000. It loses 20% of its value in the first year and 12% in each year after that. What is it worth after 3 years?", a: "18 000 × 0.8 × 0.88² = £11 151.36." },
  mis: ["Multiplying by the number of years instead of using a power.", "Using 1.24 for 2.4%, or 1.5 for 5%.", "Giving the total when the question asks for the interest."],
  qs: [
    ["n", 2, 1, "£2000 is invested at 3% compound interest a year. How much is there after 2 years, in pounds?", R(2000 * 1.03 ** 2), 0, "2000 × 1.03²."],
    ["n", 3, 1, "£650 is invested at 4% compound interest a year. How much is there after 6 years? Give your answer in pounds, to the nearest penny.", R(650 * 1.04 ** 6), .006, "650 × 1.04⁶."],
    ["n", 3, 2, "A motorbike is worth £3600. It loses 18% of its value each year. What is it worth after 3 years? Give your answer in pounds, to the nearest penny.", R(3600 * .82 ** 3), .006, "3600 × 0.82³."],
    ["m", 1, 1, "What is the multiplier for a 6.5% decrease?", "0.935", "0.35", "1.065", "0.65", "100% − 6.5% = 93.5%."],
    ["n", 3, 2, "A house is worth £240 000. It goes up by 5% one year and down by 2% the next. What is it worth then, in pounds?", 240000 * 1.05 * .98, 0, "240 000 × 1.05 × 0.98."],
    ["n", 3, 3, "£5000 is invested at 3.5% compound interest a year. How many whole years does it take to be worth more than £6000?", 6, 0, "5000 × 1.035⁵ = £5938.43 and 5000 × 1.035⁶ = £6146.28."],
    ["t", 4, 3, "Omar has £3000 to save for 4 years. Bank A pays 2.5% compound interest a year. Bank B pays 4% for the first year and then 2% compound interest a year. Which bank is better? Show your working.", "Bank A: 3000 × 1.025⁴ = £3311.44 (2). Bank B: 3000 × 1.04 × 1.02³ = £3310.97 (1). Bank A is better, by 47p (1)."]] });

MG("4.2", { t: "Laws of indices", ref: "A4, N6, N7", mg: "indices.php", pdf: "4-indices.pdf",
  goals: ["Multiply and divide powers", "Work out a power of a power", "Use the powers 0 and −1"],
  body: [
    "The laws of indices are shortcuts for counting. a³ × a² means (a × a × a) × (a × a). That's five a's, so it's a⁵. You **add** the powers.",
    { table: [["Law", "Why", "Example"], ["Multiplying: add", "you have more of them", "a³ × a⁵ = a⁸"], ["Dividing: subtract", "some cancel", "a⁹ ÷ a² = a⁷"], ["Power of a power: multiply", "groups of groups", "(a³)⁴ = a¹²"], ["Power 0", "it always equals 1", "a⁰ = 1"], ["Power 1", "just the number", "a¹ = a"], ["Negative power", "one over", "a⁻² = 1/a²"]] },
    "They only work when the **base** is the same. a³ × b² can't be simplified.",
    "When there are **numbers in front**, deal with them in the ordinary way and use the laws on the letters. 3a² × 5a⁴ = 15a⁶: multiply 3 by 5, but add 2 and 4. For a bracket, everything inside gets the power: (2a³)⁴ = 2⁴ × a¹² = 16a¹².",
    "Why is a⁰ equal to 1? Look at the pattern 2³ = 8, 2² = 4, 2¹ = 2. It halves each time, so 2⁰ = 1, 2⁻¹ = {1//2} and 2⁻² = {1//4}. A negative power doesn't make the answer negative.",
    { anim: "indices" },
    { key: "Numbers in front: ordinary × and ÷. Powers: + and −." }],
  an: "Think of the power as how many identical boxes you're carrying. Pick up 3 and then 5 more and you have 8. Put 2 down and you have 6.",
  eg: { q: "Simplify {(3x²y)³ × 2x//6x⁴y}", steps: [
    ["(3x²y)³ = 27x⁶y³", "Cube everything inside: 3³ = 27, x² becomes x⁶, y becomes y³."],
    ["27x⁶y³ × 2x = 54x⁷y³", "x is x¹, so add 1 to the power."],
    ["54x⁷y³ ÷ 6x⁴y", "Now divide each part."],
    ["9x³y²", "54 ÷ 6 = 9, 7 − 4 = 3 and 3 − 1 = 2."]] },
  tryit: { q: "Find n if 5² × 5{^n} = 5¹⁰ ÷ 5³", a: "The right side is 5⁷. 2 + n = 7, so n = 5." },
  mis: ["Multiplying the powers when you should add: a³ × a² isn't a⁶.", "Adding the numbers in front: 3a² × 5a⁴ isn't 8a⁶.", "Saying 7⁰ = 0, or 4⁻¹ = −4."],
  qs: [
    ["a", 1, 1, "Simplify m⁴ × m³", "m⁷", "4 + 3."],
    ["a", 1, 1, "Simplify p¹² ÷ p⁴", "p⁸", "12 − 4."],
    ["a", 1, 1, "Simplify (t⁵)³", "t¹⁵", "5 × 3."],
    ["a", 2, 2, "Simplify 4x³ × 7x²", "28x⁵", "4 × 7 = 28 and 3 + 2 = 5."],
    ["a", 2, 2, "Simplify {20a⁸b³//5a²b}", "4a⁶b²", "20 ÷ 5 = 4, 8 − 2 = 6 and 3 − 1 = 2."],
    ["a", 2, 2, "Simplify (2y⁴)³", "8y¹²", "2³ = 8 and 4 × 3 = 12."],
    ["n", 1, 1, "Work out 9⁰", 1, 0, "Any number (except 0) to the power 0 is 1."],
    ["a", 1, 2, "Write 5⁻² as a fraction.", "{1//25}", "One over 5²."],
    ["n", 2, 3, "3{^x} × 3⁴ = 3¹¹. What is x?", 7, 0, "x + 4 = 11."],
    ["n", 2, 3, "Write 4 × 8 as a power of 2. What is the power?", 5, 0, "2² × 2³ = 2⁵."]] });

MG("4.3", { t: "Prime factors, HCF and LCM", ref: "N4", mg: "HCFLCM.php", pdf: "4-HCF-and-LCM.pdf",
  goals: ["Write a number as a product of prime factors", "Find the highest common factor and lowest common multiple", "Recognise which one a word problem needs"],
  body: [
    "Every whole number bigger than 1 can be built by multiplying primes together, and there's only one way to do it. To find it, draw a **factor tree**: split the number into any two factors, and keep splitting until every branch ends in a prime.",
    "72 splits into 8 × 9, then 8 = 2 × 2 × 2 and 9 = 3 × 3. So 72 = 2 × 2 × 2 × 3 × 3 = 2³ × 3². \"Product\" means multiply, so write the × signs in.",
    { anim: "factortree" },
    "The **HCF** is the biggest number that divides into both. The **LCM** is the smallest number that both divide into. For small numbers just list them. For bigger ones, put the prime factors in a **Venn diagram**, with the shared ones in the middle.",
    { fig: MD.venn({ A: "60", B: "72", a: "5", ab: "2, 2, 3", b: "2, 3", alt: "Venn diagram: 5 only in 60, 2, 2 and 3 in the middle, 2 and 3 only in 72" }), cap: "60 = 2 × 2 × 3 × 5 and 72 = 2 × 2 × 2 × 3 × 3." },
    { list: ["**HCF:** multiply the **middle**: 2 × 2 × 3 = 12.", "**LCM:** multiply **everything**: 5 × 2 × 2 × 3 × 2 × 3 = 360."] },
    "In word problems, \"when will they next happen together?\" is an **LCM**. \"The largest equal groups or tiles with none left over\" is an **HCF**.",
    { key: "HCF is smaller than (or equal to) your numbers. LCM is bigger (or equal)." }],
  an: "Prime factors are a number's ingredients. The HCF is made from the ingredients both recipes share. The LCM is the shopping list that lets you make either one.",
  eg: { q: "One lighthouse flashes every 24 seconds and another every 36 seconds. They flash together at midnight. When do they next flash together?", steps: [
    ["This is an LCM", "You want the first time that's in both times tables."],
    ["24 = 2³ × 3 and 36 = 2² × 3²", "Write each as a product of primes."],
    ["Middle: 2, 2, 3. Only 24: 2. Only 36: 3", "Sort them into a Venn diagram."],
    ["2 × 2 × 2 × 3 × 3 = 72 seconds", "Multiply everything. They flash together at 1 minute 12 seconds past midnight."]] },
  tryit: { q: "A = 2⁴ × 3 × 7 and B = 2² × 3² × 5. Find the HCF of A and B.", a: "They share two 2s and one 3. The HCF is 2² × 3 = 12." },
  mis: ["Leaving 1 or a number that isn't prime (such as 9) at the end of a branch.", "Listing the primes with commas instead of multiplying them.", "Mixing up HCF and LCM. The names are misleading: the HIGHEST common factor is a small number."],
  qs: [
    ["m", 2, 1, "Which is 84 as a product of its prime factors?", "2² × 3 × 7", "4 × 3 × 7", "2 × 6 × 7", "2 × 3² × 7", "84 = 4 × 21 = 2 × 2 × 3 × 7."],
    ["n", 2, 1, "Find the HCF of 48 and 60.", 12, 0, "48 = 2⁴ × 3 and 60 = 2² × 3 × 5. They share 2² × 3."],
    ["n", 2, 1, "Find the LCM of 18 and 24.", 72, 0, "18, 36, 54, 72 and 24, 48, 72."],
    ["n", 3, 2, "P = 2³ × 3² × 5 and Q = 2 × 3³ × 7. Find the HCF of P and Q.", 18, 0, "2 × 3²."],
    ["n", 3, 2, "Bus A leaves every 15 minutes and bus B every 20 minutes. Both leave at 9:00 am. How many minutes is it before they next leave together?", 60, 0, "The LCM of 15 and 20."],
    ["n", 3, 2, "Burgers come in packs of 8 and buns in packs of 12. What is the smallest number of packs of burgers you can buy so that there are the same number of burgers and buns?", 3, 0, "The LCM is 24, and 24 ÷ 8 = 3."],
    ["n", 2, 3, "Find the HCF of 36, 60 and 84.", 12, 0, "All three share 2² × 3."],
    ["t", 3, 3, "Two numbers have an HCF of 6 and an LCM of 60. Neither of them is 6 or 60. What are they? Show how you know.", "The numbers are 12 and 30 (2). 12 = 6 × 2 and 30 = 6 × 5, so the HCF is 6 and the LCM is 6 × 2 × 5 = 60 (1)."]] });

const trip = (o = {}) => graph({ x: [0, 5, 1], y: [0, 60, 10], h: 270, w: 330, xl: "Time (hours)", yl: "Distance from home (km)", lines: [[0, 0, 1, 40, "gc"], [1, 40, 2.5, 40, "gc"], [2.5, 40, 3, 60, "gc"], [3, 60, 5, 0, "gc"]], sub: 2, alt: "Distance–time graph: 40 km in the first hour, a stop until 2.5 hours, 60 km from home at 3 hours, home at 5 hours", ...o });
const taxi = () => graph({ x: [0, 10, 2], y: [0, 25, 5], sub: 2, h: 250, w: 330, xl: "Distance (miles)", yl: "Cost (£)", fns: [{ f: x => 5 + 2 * x }], alt: "Cost of a taxi: a straight line from £5 at 0 miles to £25 at 10 miles" });
MG("4.4", { t: "Real-life and distance–time graphs", ref: "A14, R11, R14", mg: "real-graphs.php", pdf: "4-real-life-graphs.pdf",
  goals: ["Read a distance–time graph", "Find a speed from its slope", "Say what the start and the slope mean on any real-life graph"],
  body: [
    "A distance–time graph tells the story of a journey. Time goes along the bottom and the distance **from a starting place** goes up the side.",
    { fig: trip(), cap: "Out, a stop, further out, and home again." },
    { list: ["**Sloping up:** moving away. Steeper means faster.", "**Flat:** stopped. The time passes but the distance doesn't change.", "**Sloping down:** coming back."] },
    "The **speed** is the slope: distance ÷ time for that part. In the first part it's 40 ÷ 1 = 40 km/h. In the third part it's 20 km in half an hour, which is also 40 km/h. On the way home it's 60 ÷ 2 = 30 km/h.",
    "**Average speed** is the total distance ÷ the total time, including stops. Here that's (60 + 60) ÷ 5 = 24 km/h.",
    "Other graphs work the same way. On a graph of **cost** against miles, where the line starts on the side is the **fixed charge** you pay before you go anywhere. The slope is the **cost for each mile**.",
    { key: "The slope tells you \"how much of the up thing for each one of the across thing\"." }],
  an: "Imagine someone holding one end of a very long tape measure while you walk away with the other. The graph shows how much tape is out. If you stop, it stays the same.",
  eg: { q: "The graph shows the cost of a taxi. What is the fixed charge, and how much is each mile?" + taxi(), steps: [
    ["Fixed charge = £5", "Read the cost at 0 miles, where the line starts."],
    ["10 miles costs £25", "Pick another point that's easy to read, as far from the first as you can."],
    ["25 − 5 = £20 for 10 miles", "Take off the fixed charge to see what the miles cost."],
    ["20 ÷ 10 = £2 for each mile", "That's the slope of the line."]] },
  tryit: { q: "Use the distance–time graph at the top. How long was the stop, in minutes?", a: "The line is flat from 1 hour to 2.5 hours. That's 1.5 hours, or 90 minutes." },
  mis: ["Thinking the graph is a picture of a hill.", "Reading a sloping-down line as slowing down. It means coming back.", "Leaving stops out of the time when you work out an average speed."],
  qs: [
    ["n", 1, 1, "How far from home was the cyclist after 1 hour, in km?" + trip(), 40, 0, "Up from 1 hour, then across."],
    ["n", 2, 2, "What was the cyclist's speed on the way home, in km/h?" + trip(), 30, 0, "60 km in 2 hours."],
    ["m", 1, 1, "What does a flat line on a distance–time graph mean?", "Not moving", "Moving at a steady speed", "Slowing down", "Going back home", "The distance isn't changing."],
    ["n", 2, 2, "Use the graph. How much more does a 9-mile taxi ride cost than a 4-mile ride, in pounds?" + taxi(), 10, .5, "£23 − £13."],
    ["n", 2, 2, "A tank holds 90 litres. A graph of the volume against time falls in a straight line from 90 to 0 in 15 minutes. How fast is the water flowing out, in litres a minute?", 6, 0, "90 ÷ 15."],
    ["n", 3, 3, "Mia walks 6 km in 1.5 hours, stops for 30 minutes and then walks 4 km in 1 hour. What is her average speed for the whole trip, to 1 decimal place, in km/h?", 3.3, 0, "10 km ÷ 3 hours = 3.33..."],
    ["t", 3, 3, "A petrol graph shows that a car has 45 litres at the start of a journey and 30 litres after 200 km. How much further can it go before it runs out? Write down one thing you have to assume.", "It uses 15 litres for 200 km (1). 30 litres lasts another 400 km (1). Assume it keeps using petrol at the same rate (1)."]] });

MG("4.5", { t: "Inequalities", ref: "A22", mg: "inequalities.php", pdf: "4-inequalities.pdf",
  goals: ["Show an inequality on a number line", "List the whole numbers that fit", "Solve an inequality"],
  body: [
    "An inequality describes a whole **range** of numbers instead of one. The open end of the sign faces the bigger side: x > 3 means \"x is bigger than 3\".",
    { list: ["< less than", "> greater than", "≤ less than or equal to", "≥ greater than or equal to"] },
    "On a **number line**, an open circle means the number itself isn't included (< or >). A filled circle means it is (≤ or ≥).",
    { fig: nline({ from: -5, to: 5, step: 1, span: [-2, 3], marks: [[-2, "open"], [3, "closed"]], alt: "Number line with an open circle at −2 joined to a filled circle at 3" }), cap: "−2 < x ≤ 3. The integers that fit are −1, 0, 1, 2 and 3." },
    "**Integers** are whole numbers, including negative ones and zero.",
    "**Solve** an inequality exactly like an equation: do the same to both sides. 3x + 4 < 19 gives 3x < 15, so x < 5. Keep the sign all the way through. Don't change it into an equals sign.",
    "There's one extra rule. If you multiply or divide both sides by a **negative** number, the sign turns round. 2 < 5, but −2 > −5. You can avoid this by moving the x term to the other side: 7 − 2x > 1 becomes 7 > 1 + 2x, so 6 > 2x and x < 3.",
    { key: "Treat it like an equation, but keep the sign, and flip it if you × or ÷ by a negative." }],
  an: "\"You must be at least 1.2 m to ride\" is h ≥ 1.2. Someone who is exactly 1.2 m gets on. \"Under 12s only\" is a < 12, and a 12-year-old doesn't get in.",
  eg: { q: "x is an integer and −7 < 2x − 1 ≤ 5. Find all the possible values of x.", steps: [
    ["−6 < 2x ≤ 6", "Add 1 to all three parts."],
    ["−3 < x ≤ 3", "Divide all three parts by 2."],
    ["−2, −1, 0, 1, 2, 3", "−3 isn't included because the sign is <. 3 is included because the sign is ≤."]] },
  tryit: { q: "Solve 5x − 8 ≥ 2x + 7", a: "3x − 8 ≥ 7, so 3x ≥ 15 and x ≥ 5." },
  mis: ["Writing x = 5 as the final answer instead of x < 5.", "Mixing up open and filled circles.", "Leaving out 0 or the negative numbers when listing integers."],
  qs: [
    ["a", 2, 1, "Write down the inequality shown." + nline({ from: -5, to: 5, step: 1, span: [-1, null], marks: [[-1, "closed"]], alt: "Number line with a filled circle at −1 and an arrow to the right" }), "x ≥ −1", "A filled circle includes −1. To type ≥, use >=."],
    ["a", 2, 1, "Write down the inequality shown." + nline({ from: -5, to: 5, step: 1, span: [-3, 2], marks: [[-3, "closed"], [2, "open"]], alt: "Number line with a filled circle at −3 joined to an open circle at 2" }), "−3 ≤ x < 2", "Filled at −3, open at 2."],
    ["a", 2, 1, "n is an integer and −4 ≤ n < 1. Write down all the possible values of n.", "−4, −3, −2, −1, 0", "−4 is included and 1 isn't."],
    ["a", 2, 2, "Solve 4x + 3 > 23", "x > 5", "4x > 20."],
    ["a", 2, 2, "Solve 6x − 5 ≤ 2x + 9", "x ≤ 3.5", "4x ≤ 14."],
    ["a", 3, 2, "Solve 3(x − 2) < 12", "x < 6", "3x − 6 < 12, so 3x < 18."],
    ["a", 3, 3, "Solve 10 − 3x ≥ 4", "x ≤ 2", "10 ≥ 4 + 3x, so 6 ≥ 3x."],
    ["a", 3, 3, "n is an integer and 5 < 3n ≤ 15. Write down all the possible values of n.", "2, 3, 4, 5", "1.66... < n ≤ 5."]] });

MG("4.6", { t: "Forming and solving equations", ref: "A21, A17", mg: "forming-and-solving-equations.php", pdf: "4-forming-and-solving-equations.pdf",
  goals: ["Turn a shape or a story into an equation", "Solve it", "Answer the question that was actually asked"],
  body: [
    "These questions give you algebra in disguise. There's always a fact you're expected to know that lets you write an **equals sign**. Finding that fact is the first step.",
    { table: [["You're given", "The fact to use"], ["angles in a triangle", "they add up to 180°"], ["angles on a straight line", "they add up to 180°"], ["a perimeter", "all the sides added together"], ["an equilateral triangle or a square", "the sides are equal"], ["a rectangle", "opposite sides are equal"], ["an area", "length × width, or ½ × base × height"]] },
    "**Step 1:** write the equation. **Step 2:** collect like terms and solve. **Step 3:** go back and read the question. If it asks for the largest angle, x isn't the answer: put x into the expression.",
    "For a story, let x be the thing you know least about, and write the others in terms of it. \"Ann has twice as many as Bob, and Cal has 5 more than Ann\": Bob x, Ann 2x, Cal 2x + 5.",
    { key: "Find the fact, write the equation, solve it, then re-read the question." }],
  an: "A detective doesn't start by arresting someone. They collect the clues, work out how they fit together, and only then name the answer. The equation is the clues fitted together.",
  eg: { q: "The angles of a triangle are (2x + 10)°, (3x − 5)° and (x + 25)°. Find the size of the largest angle.", steps: [
    ["2x + 10 + 3x − 5 + x + 25 = 180", "Angles in a triangle add up to 180°."],
    ["6x + 30 = 180", "Collect like terms: 2x + 3x + x, and 10 − 5 + 25."],
    ["6x = 150, so x = 25", "Solve it."],
    ["60°, 70° and 50°", "Put x = 25 into each expression."],
    ["The largest is 70°", "This is what the question asked for. They add up to 180, so it checks."]] },
  tryit: { q: "The top of a rectangle is (4x + 1) cm long and the bottom is (6x − 9) cm long. Find x, and then the length of the rectangle.", a: "Opposite sides are equal, so 4x + 1 = 6x − 9. That gives 10 = 2x, so x = 5. The length is 4 × 5 + 1 = 21 cm." },
  mis: ["Stopping at x when the question asks for a length, an angle or a perimeter.", "Forgetting some of the sides of a rectangle. The perimeter uses all four.", "Writing an expression without an equals sign. You can't solve that."],
  qs: [
    ["n", 3, 1, "A triangle has angles of x°, 2x° and 3x°. Find x.", 30, 0, "6x = 180."],
    ["n", 3, 2, "The perimeter of this triangle is 41 cm. Find x." + geo({ w: 300, items: [{ poly: [[0, 0], [9, 0], [3.5, 5]], s: ["3x + 2", "2x + 5", "x + 4"] }], alt: "A triangle with sides 3x + 2, 2x + 5 and x + 4" }), 5, 0, "6x + 11 = 41."],
    ["n", 4, 2, "An isosceles triangle has two equal sides of (5x − 3) cm and (2x + 9) cm. The third side is 10 cm. Find its perimeter, in cm.", 44, 0, "5x − 3 = 2x + 9, so x = 4. The equal sides are 17 cm: 17 + 17 + 10 = 44."],
    ["n", 3, 2, "Ben is x years old. Cara is 3 years older than Ben. Dan is twice as old as Cara. Their ages add up to 49. How old is Ben?", 10, 0, "x + x + 3 + 2x + 6 = 49, so 4x = 40."],
    ["n", 4, 3, "A rectangle has a length of (3x + 1) cm and a width of (x + 5) cm. Its perimeter is 44 cm. Find its area, in cm².", 117, 0, "8x + 12 = 44, so x = 4. 13 × 9 = 117."],
    ["n", 3, 3, "A right-angled triangle has a base of 8 cm and a height of (2x − 1) cm. Its area is 36 cm². Find x.", 5, 0, "4(2x − 1) = 36, so 2x − 1 = 9."],
    ["t", 4, 3, "Angles ABD and DBC are on a straight line. Angle ABD = (4x + 20)° and angle DBC = (2x + 10)°. Show that angle ABD is twice angle DBC.", "4x + 20 + 2x + 10 = 180 (1). 6x = 150, so x = 25 (1). ABD = 120° and DBC = 60° (1). 120 = 2 × 60 (1). (Or: 4x + 20 = 2(2x + 10).)"]] });

const dots = (k) => { const it = []; for (let n = 1; n <= 3; n++){ const o = [0, 4, 9.2][n - 1]; for (let i = 0; i <= n; i++) it.push({ pt: [o + i, 0] }); for (let i = 1; i <= n; i++) it.push({ pt: [o, i] }); it.push({ text: [o + n / 2, -1.2], s: "Pattern " + n }); } return geo({ items: it, w: 330, pad: 20, alt: "Patterns 1, 2 and 3 made from 3, 5 and 7 dots in an L-shape" }); };
MG("4.7", { t: "Sequences and the nth term", ref: "A23, A24, A25", mg: "sequences.php", pdf: "4-sequences.pdf",
  goals: ["Continue a sequence and give its rule", "Find the nth term of an arithmetic sequence", "Decide whether a number is in a sequence"],
  body: [
    "A sequence is a list of numbers that follows a rule. The **term-to-term** rule says how to get from one to the next, such as \"add 4\". That's fine for the next few, but no use for the 100th.",
    "The **nth term** is a rule that jumps straight to any position. If the nth term is 4n + 3, then the 100th term is 4 × 100 + 3 = 403.",
    "If a sequence goes up by the same amount each time it's **arithmetic**. To find its nth term, look at 7, 11, 15, 19. It goes up in 4s, so start with **4n**, the 4 times table: 4, 8, 12, 16. Compare them. Each term is 3 more, so the nth term is **4n + 3**.",
    { table: [["n", "1", "2", "3", "4"], ["Sequence", "7", "11", "15", "19"], ["4n", "4", "8", "12", "16"], ["Difference", "+3", "+3", "+3", "+3"]] },
    "To check whether a number is in the sequence, put the nth term equal to it and solve. Is 95 in it? 4n + 3 = 95 gives n = 23, a whole number, so yes: it's the 23rd term. If n isn't whole, the number isn't there.",
    { list: ["**Geometric:** multiply each time, such as 3, 6, 12, 24.", "**Fibonacci-type:** add the last two terms, such as 1, 1, 2, 3, 5, 8.", "**Square, cube and triangular numbers:** 1, 4, 9, 16; 1, 8, 27, 64; 1, 3, 6, 10."] },
    { anim: "sequence" },
    { key: "The number in front of n is what it goes up by. Then adjust to fit the first term." }],
  an: "Houses on a street are numbered 7, 11, 15... To find the 50th house you could walk past every one, or use the rule and drive straight there.",
  eg: { q: "Find the nth term of 20, 17, 14, 11, ...", steps: [
    ["It goes down by 3, so −3n", "Going down means the number in front is negative."],
    ["−3n gives −3, −6, −9, −12", "Write out the −3 times table."],
    ["−3 + 23 = 20", "What do you add to −3 to reach the first term? 23."],
    ["23 − 3n", "Check with n = 4: 23 − 12 = 11. It works."]] },
  tryit: { q: "The nth term of a sequence is n² + 2. Write down the first three terms and say whether 50 is in the sequence.", a: "3, 6, 11. n² + 2 = 50 means n² = 48. 48 isn't a square number, so 50 isn't in it." },
  mis: ["Writing n + 4 for a sequence that goes up in 4s. It's 4n.", "Using the first term as the number to add: 7, 11, 15 isn't 4n + 7.", "Saying a number is in the sequence without checking that n is a whole number."],
  qs: [
    ["a", 2, 1, "Find the nth term of 5, 8, 11, 14, ...", "3n + 2", "Up in 3s, and 3 + 2 = 5."],
    ["a", 2, 2, "Find the nth term of 1, 7, 13, 19, ...", "6n − 5", "Up in 6s, and 6 − 5 = 1."],
    ["a", 2, 2, "Find the nth term of 30, 26, 22, 18, ...", "34 − 4n", "Down in 4s, and −4 + 34 = 30."],
    ["n", 1, 1, "The nth term of a sequence is 5n − 8. What is the 20th term?", 92, 0, "100 − 8."],
    ["n", 2, 2, "Here is a Fibonacci-type sequence: 4, 7, 11, 18, ... What is the 6th term?", 47, 0, "11 + 18 = 29, then 18 + 29 = 47."],
    ["n", 2, 2, "The patterns are made from dots. How many dots are in Pattern 10?" + dots(), 21, 0, "3, 5, 7: the nth term is 2n + 1."],
    ["t", 2, 2, "The nth term of a sequence is 6n + 1. Is 85 in the sequence? Explain.", "6n + 1 = 85, so 6n = 84 and n = 14 (1). Yes, it's the 14th term, because n is a whole number (1)."],
    ["n", 3, 3, "The nth term of a sequence is 50 − 7n. What is the first negative term?", -6, 0, "50 − 7n < 0 when n > 7.14, so n = 8: 50 − 56 = −6."]] });

MG("4.8", { t: "Expanding and factorising single brackets", ref: "A4", mg: "expanding-and-factorising.php", pdf: "4-expanding-and-factorising.pdf",
  goals: ["Multiply out a bracket", "Expand two brackets and simplify", "Factorise fully"],
  body: [
    "**Expanding** means multiplying out. Everything inside is multiplied by what's outside. 3(x + 4) means 3 lots of (x + 4), which is 3x + 12.",
    "With a letter outside, use powers: x(2x − 5) = 2x² − 5x. With a **negative** outside, every sign inside changes: −2(x − 3) = −2x + 6.",
    "If there are two brackets added or subtracted, expand each one and then collect like terms: 4(x + 3) − 2(x − 1) = 4x + 12 − 2x + 2 = 2x + 14.",
    "**Factorising** is the reverse: putting brackets back in. Look for the biggest thing that goes into **every** term and put it outside. In 12x + 18, the biggest number is 6: 6(2x + 3).",
    "\"Factorise fully\" is a warning that there's more than one thing to take out. In 10x² − 15x both terms have a 5 and an x: 5x(2x − 3). Check by expanding it in your head.",
    { anim: "areagrid" },
    { key: "Expand to check a factorisation. If nothing else comes out of the bracket, it's done fully." }],
  an: "3(burger + chips) is an order for three meals: 3 burgers and 3 portions of chips. Nobody would bring you 3 burgers and 1 portion of chips.",
  eg: { q: "Factorise fully 8x²y − 12xy²", steps: [
    ["Numbers: 4", "The biggest number that goes into 8 and 12."],
    ["Letters: x and y", "Both terms have at least one x and one y."],
    ["4xy goes outside", "Put it all together."],
    ["4xy(2x − 3y)", "Divide each term by 4xy to find what's left inside."]] },
  tryit: { q: "Expand and simplify 5(2x + 3) − 3(x − 4)", a: "10x + 15 − 3x + 12 = 7x + 27. Look at the last term: −3 × −4 = +12." },
  mis: ["Only multiplying the first term: 3(x + 4) isn't 3x + 4.", "Missing the sign change with a negative outside.", "Not taking everything out: 2(6x + 9) isn't fully factorised."],
  qs: [
    ["a", 1, 1, "Expand 5(x − 3)", "5x − 15", "5 × x and 5 × −3."],
    ["a", 2, 1, "Expand 3x(2x + 5)", "6x² + 15x", "3x × 2x = 6x² and 3x × 5 = 15x."],
    ["a", 1, 1, "Factorise 7x + 21", "7(x + 3)", "7 goes into both."],
    ["a", 2, 2, "Factorise fully 15y − 20y²", "5y(3 − 4y)", "Both terms have a 5 and a y."],
    ["a", 2, 2, "Expand and simplify 4(x + 2) + 3(2x − 1)", "10x + 5", "4x + 8 + 6x − 3."],
    ["a", 2, 2, "Expand and simplify 6(x + 1) − 2(x − 5)", "4x + 16", "6x + 6 − 2x + 10."],
    ["a", 2, 3, "Factorise fully 18a²b + 24ab", "6ab(3a + 4)", "6, a and b go into both."],
    ["n", 3, 3, "5(x + 4) − 2x is the same as 3x + k. What is k?", 20, 0, "5x + 20 − 2x = 3x + 20."]] });

const rt = (b, h, s, o = {}) => geo({ w: 280, maxh: 250, items: [{ poly: [[0, 0], [b, 0], [0, h]], s }, { ang: [[b, 0], [0, 0], [0, h]], right: true }], alt: "A right-angled triangle with sides labelled " + s.filter(Boolean).join(", "), ...o });
MG("4.9", { t: "Pythagoras' theorem", ref: "G6, G20", mg: "pythagoras.php", pdf: "4-pythagoras.pdf",
  goals: ["Find the longest side of a right-angled triangle", "Find one of the shorter sides", "Spot right-angled triangles hidden in other shapes"],
  body: [
    "In a right-angled triangle, the longest side is opposite the right angle and is called the **hypotenuse**. If you draw a square on each side, the two smaller squares together have exactly the same area as the biggest one.",
    { key: "a² + b² = c², where c is the hypotenuse" },
    { anim: "pythag" },
    "**To find the hypotenuse:** square both, **add**, square root. For sides of 6 and 8: 36 + 64 = 100, and √100 = 10.",
    "**To find a shorter side:** square both, **subtract** the smaller from the bigger, square root. For a hypotenuse of 13 and a side of 5: 169 − 25 = 144, and √144 = 12.",
    "Check that the hypotenuse is the longest side when you've finished. If it isn't, you've added when you should have subtracted, or the other way round.",
    "Right-angled triangles hide in other places. The diagonal of a rectangle makes two. The height of an isosceles triangle cuts the base in half and makes two. A ladder against a wall makes one, and so does a journey north and then east.",
    "It works backwards as well: if a² + b² does equal c², the triangle must have a right angle."],
  an: "Cutting across a field instead of walking round two sides of it. Pythagoras tells you exactly how long the short cut is.",
  eg: { q: "An isosceles triangle has sides of 10 cm, 10 cm and 12 cm. Find its area.", steps: [
    ["Half the base = 6 cm", "The height splits it into two identical right-angled triangles."],
    ["h² = 10² − 6² = 64", "The 10 cm side is the hypotenuse, so subtract."],
    ["h = 8 cm", "Take the square root."],
    ["Area = ½ × 12 × 8 = 48 cm²", "Now use the whole base with the height."]] },
  tryit: { q: "A 4 m ladder has its foot 1.5 m from a wall. How far up the wall does it reach, to 2 decimal places?", a: "The ladder is the hypotenuse. 4² − 1.5² = 16 − 2.25 = 13.75, and √13.75 = 3.71 m." },
  mis: ["Adding when you're looking for a shorter side.", "Forgetting to square root at the end.", "Doubling instead of squaring: 6² is 36, not 12."],
  qs: [
    ["n", 3, 1, "Find x, to 1 decimal place." + rt(9, 5, ["9 cm", "x", "5 cm"]), R(Math.sqrt(106), 1), 0, "81 + 25 = 106, and √106 = 10.29..."],
    ["n", 3, 1, "Find x." + rt(8, 6, ["x", "17 cm", "8 cm"]), 15, 0, "289 − 64 = 225."],
    ["n", 3, 2, "Find x, to 1 decimal place." + rt(7, 5, ["7.5 cm", "11 cm", "x"]), R(Math.sqrt(121 - 56.25), 1), 0, "121 − 56.25 = 64.75, and √64.75 = 8.04..."],
    ["n", 3, 2, "A rectangle is 12 cm by 7 cm. How long is its diagonal, in cm, to 1 decimal place?", R(Math.sqrt(193), 1), 0, "144 + 49 = 193."],
    ["n", 3, 2, "A boat sails 9 km north and then 14 km east. How far is it from where it started, in km, to 1 decimal place?", R(Math.sqrt(277), 1), 0, "81 + 196 = 277."],
    ["n", 4, 3, "Find the perimeter of this trapezium, in cm." + geo({ w: 320, items: [{ poly: [[0, 0], [14, 0], [8, 8], [0, 8]], s: ["14 cm", "", "8 cm", "8 cm"] }, { ang: [[14, 0], [0, 0], [0, 8]], right: true }, { ang: [[0, 0], [0, 8], [8, 8]], right: true }], alt: "A trapezium with parallel sides 14 cm and 8 cm and a height of 8 cm" }), 40, 0, "The sloping side is √(6² + 8²) = 10. 14 + 10 + 8 + 8 = 40."],
    ["n", 3, 3, "A square has a diagonal of 10 cm. What is its area, in cm²?", 50, 0, "s² + s² = 100, so s² = 50."],
    ["t", 3, 3, "A triangle has sides of 7 cm, 9 cm and 11 cm. Is it right-angled? Show your working.", "7² + 9² = 49 + 81 = 130 (1). 11² = 121 (1). They're different, so it isn't right-angled (1)."]] });

const par = (a, labs, o = {}) => { const x1 = 3, x2 = x1 + 4 / Math.tan(rad(a)), A = [x1, 0], B = [x2, 4], e = .9; const it = [{ line: [[0, 0], [10, 0]], arrow: 1 }, { line: [[0, 4], [10, 4]], arrow: 1 }, { line: [at(A, 2, a + 180), at(B, 2, a)] }]; const pos = { bl: [B, a, 180], br: [B, a, 0], bi: [B, a + 180, 0], bj: [B, a + 180, 180], ar: [A, a, 0], al: [A, a, 180], ai: [A, a + 180, 0], aj: [A, a + 180, 180] }; Object.entries(labs).forEach(([k, l]) => { const [P, d1, d2] = pos[k]; it.push({ ang: [at(P, 2, d1), P, at(P, 2, d2)], label: l }); }); return geo({ w: 300, items: it, pad: 14, alt: "Two parallel lines crossed by another line, with angles marked " + Object.values(labs).join(", "), ...o }); };
MG("4.10", { t: "Angles in parallel lines", ref: "G3", mg: "angles-parallel.php", pdf: "4-angles-in-parallel-lines.pdf",
  goals: ["Recognise alternate, corresponding and co-interior angles", "Find missing angles in several steps", "Give the correct reason each time"],
  body: [
    "Parallel lines never meet, and small arrows on a diagram show which lines are parallel. When another line crosses them, it makes the same angles at both crossings.",
    { fig: par(62, { bj: "a", ar: "b" }) },
    "In that picture, a and b are **alternate** angles. They're on opposite sides of the crossing line, inside the parallel lines, in a Z shape. **Alternate angles are equal.**",
    { fig: par(62, { br: "c", ar: "b" }, {}) },
    "Here c and b are **corresponding** angles. They're in the same position at each crossing, in an F shape. **Corresponding angles are equal.**",
    { fig: par(62, { bi: "d", ar: "e" }) },
    "And d and e are **co-interior** (or allied) angles. They're on the **same** side of the crossing line, inside the parallel lines, in a C shape. These aren't equal: **co-interior angles add up to 180°.**",
    { anim: "parallel" },
    "You'll often need the ordinary rules too: straight lines, triangles, isosceles triangles and vertically opposite angles.",
    { key: "In the exam write \"alternate angles are equal\". \"Z angles\" doesn't get the mark." }],
  an: "Two identical zebra crossings on the same straight road. If you walk across the first one at an angle and keep going, you cross the second at exactly the same angle.",
  eg: { q: "Find angle x. Give reasons." + (() => { const B = [3, 0], a = 70, t = 4 / Math.tan(rad(a)), A = [3 + t, 4], C = [B[0] + 3.765, 0]; return geo({ w: 320, items: [{ line: [[0, 4], [9, 4]], arrow: 1 }, { line: [[0, 0], [9, 0]], arrow: 1 }, { line: [B, A] }, { line: [A, C] }, { ang: [[0, 4], A, B], label: "70°" }, { ang: [B, C, A], label: "x" }, { ang: [B, A, C], label: "50°" }], pad: 16, alt: "Two parallel lines with a triangle between them. An angle of 70 degrees is next to the triangle at the top, the top angle of the triangle is 50 degrees, and x is at the bottom right" }); })(), steps: [
    ["Bottom left of the triangle = 70°", "Alternate angles are equal."],
    ["x = 180 − 70 − 50", "Angles in a triangle add up to 180°."],
    ["x = 60°", "Two steps, so two reasons are needed."]] },
  tryit: { q: "In a parallelogram one angle is 112°. Find the other three.", a: "The one next to it is 180 − 112 = 68°, because co-interior angles add up to 180°. Opposite angles are equal, so they're 68°, 112° and 68°." },
  mis: ["Saying co-interior angles are equal. They add up to 180°.", "Writing \"parallel lines\" as the reason. You need the name of the rule.", "Using these rules when the lines aren't marked parallel."],
  qs: [
    ["n", 1, 1, "Find x." + par(58, { bj: "x", ar: "58°" }), 58, 0, "Alternate angles are equal."],
    ["n", 1, 1, "Find x." + par(65, { ar: "65°", br: "x" }), 65, 0, "Corresponding angles are equal."],
    ["n", 2, 2, "Find x." + par(72, { ar: "72°", bl: "x" }), 108, 0, "The corresponding angle is 72°, and angles on a straight line add up to 180°."],
    ["n", 2, 1, "Two co-interior angles are 3x° and 105°. Find x.", 25, 0, "3x + 105 = 180."],
    ["m", 1, 1, "What are these two angles called?" + par(55, { bi: "p", ar: "q" }), "Co-interior", "Alternate", "Corresponding", "Vertically opposite", "They're on the same side of the crossing line, between the parallel lines. They add up to 180°."],
    ["n", 3, 2, "Two alternate angles are (4x + 10)° and (6x − 20)°. How big is each angle, in degrees?", 70, 0, "4x + 10 = 6x − 20, so x = 15. 4 × 15 + 10 = 70."],
    ["t", 3, 3, "ABCD is a parallelogram. Angle DAB is 64°. E is on DC so that DE = DA. Find angle DEA. Give reasons.", "Angle ADC = 180 − 64 = 116°, because co-interior angles add up to 180° (1). Triangle ADE is isosceles, so its other two angles are equal (1). Angle DEA = (180 − 116) ÷ 2 = 32° (1)."]] });

const reg = (n, r = 5, rot = 0) => [...Array(n)].map((_, i) => at([0, 0], r, 90 + rot + 360 * i / n));
MG("4.11", { t: "Angles in polygons", ref: "G3, G1", mg: "angles-polygons.php", pdf: "4-angles-in-polygons.pdf",
  goals: ["Find the sum of the interior angles", "Find the angles of a regular polygon", "Work out how many sides a polygon has"],
  body: [
    "A **polygon** is a shape with straight sides. **Regular** means that all its sides and all its angles are equal. The names to know are pentagon (5), hexagon (6), heptagon (7), octagon (8), nonagon (9) and decagon (10).",
    "Pick one corner and draw lines to all the others. You split the shape into triangles, always **two fewer than the number of sides**. Each triangle has 180°.",
    { fig: geo({ w: 220, items: [{ poly: reg(6), fill: true }, ...[2, 3, 4].map(i => ({ line: [reg(6)[0], reg(6)[i]], dash: true }))], pad: 14, alt: "A hexagon split into 4 triangles from one corner" }), cap: "A hexagon makes 4 triangles, so its angles add up to 4 × 180 = 720°." },
    { key: "Sum of interior angles = (n − 2) × 180°" },
    "An **exterior** angle is the one you turn through at each corner if you walk round the edge. By the time you get back you've turned all the way round once, so the **exterior angles always add up to 360°**, however many sides there are.",
    "At each corner, the interior and exterior angles make a straight line: **interior + exterior = 180°**.",
    "For a **regular** polygon, the exterior angle is the quickest way in: exterior = 360 ÷ n. And if you know the angle, n = 360 ÷ exterior.",
    { anim: "polygon" }],
  an: "Drive a car round a roundabout with corners. At each corner you turn the wheel by the exterior angle. Once you're facing the way you started, you've turned 360° in total.",
  eg: { q: "The interior angle of a regular polygon is 156°. How many sides does it have?", steps: [
    ["Exterior = 180 − 156 = 24°", "Interior and exterior make a straight line."],
    ["n = 360 ÷ 24", "The exterior angles add up to 360° and they're all the same."],
    ["15 sides", "It has to be a whole number, so this is a good check."]] },
  tryit: { q: "Four angles of a pentagon are 100°, 95°, 120° and 130°. Find the fifth.", a: "The sum is (5 − 2) × 180 = 540°. The four add up to 445°, so the fifth is 95°." },
  mis: ["Using 360° as the sum of the interior angles. That's for a quadrilateral, or for exterior angles.", "Dividing 360 by the interior angle.", "Assuming a polygon is regular when the question doesn't say so."],
  qs: [
    ["n", 2, 1, "What do the interior angles of an octagon add up to, in degrees?", 1080, 0, "6 × 180."],
    ["n", 2, 1, "Find the exterior angle of a regular decagon, in degrees.", 36, 0, "360 ÷ 10."],
    ["n", 2, 2, "Find the interior angle of a regular nonagon, in degrees.", 140, 0, "360 ÷ 9 = 40, and 180 − 40 = 140."],
    ["n", 2, 2, "The exterior angle of a regular polygon is 18°. How many sides does it have?", 20, 0, "360 ÷ 18."],
    ["n", 2, 2, "The interior angle of a regular polygon is 150°. How many sides does it have?", 12, 0, "Exterior 30°, and 360 ÷ 30 = 12."],
    ["n", 3, 2, "A hexagon has angles of x°, x°, 2x°, 2x°, 100° and 140°. Find x.", 80, 0, "6x + 240 = 720."],
    ["n", 4, 3, "A square and a regular pentagon share a side. Find angle x between them." + (() => { const s = 4, S = [[0, 0], [s, 0], [s, -s], [0, -s]], P1 = [s, 0], p = [[0, 0], [s, 0]]; let d = 0, c = [s, 0]; const Pp = [[0, 0], [s, 0]]; let ang = 0; for (let i = 0; i < 3; i++){ ang += 72; c = at(c, s, ang); Pp.push(c); } return geo({ w: 280, maxh: 330, items: [{ poly: S }, { poly: Pp }, { ang: [[s, -s], [s, 0], Pp[2]], label: "x" }], alt: "A regular pentagon sitting on top of a square. x is the angle outside both shapes at the corner where they meet" }); })(), 162, 0, "Square 90° and pentagon 108°. 360 − 198 = 162."],
    ["t", 3, 3, "Can a regular polygon have an interior angle of 130°? Explain.", "The exterior angle would be 50° (1). 360 ÷ 50 = 7.2 (1). That isn't a whole number, so no (1)."]] });

const pris = (pts, dx, dy, s, extra = [], o = {}) => { const b = pts.map(([x, y]) => [x + dx, y + dy]); return geo({ w: 320, items: [...pts.map((p, i) => ({ line: [p, b[i]], dash: (o.hide || []).includes(i), label: "" })), ...b.map((p, i) => ({ line: [p, b[(i + 1) % b.length]], dash: (o.hidden || []).includes(i) })), { poly: pts, fill: true, s }, ...extra].filter(i => !(o.clean && i.dash && !i.label && i.line)), alt: o.alt }); };
const cuboid = (w, h, d, s, alt) => pris([[0, 0], [w, 0], [w, h], [0, h]], d, d * .7, [s[0], "", "", s[1]], [{ line: [[w, 0], [w + d, d * .7]], label: s[2], side: -1 }], { hide: [0], hidden: [0, 3], alt });
const triP = (b, h, d, s, alt, ap = 0) => pris([[0, 0], [b, 0], [ap, h]], d, d * .5, [s[0], "", ""], [{ line: [[b, 0], [b + d, d * .5]], label: s[2], side: -1 }, ...(ap ? [{ line: [[ap, 0], [ap, h]], dash: true, label: s[1], side: -1 }] : [{ line: [[0, 0], [0, h]], label: s[1], side: 1 }, { ang: [[b, 0], [0, 0], [0, h]], right: true }])], { hide: [0], hidden: [0, 2], alt, clean: ap });
MG("4.12", { t: "Surface area", ref: "G17, G16", mg: "surfacearea.php", pdf: "4-surface-area.pdf",
  goals: ["Find the surface area of a cuboid", "Find the surface area of other prisms", "Solve problems about painting and covering"],
  body: [
    "**Surface area** is the total area of all the faces: how much paper you'd need to cover a solid with no overlaps. It's an area, so the units are cm² or m².",
    "The method is simply to **find every face and add them up**. The skill is not missing any. Say how many faces there are before you start and tick them off.",
    { fig: cuboid(7, 4, 3, ["7 cm", "4 cm", "3 cm"], "A cuboid 7 cm by 4 cm by 3 cm"), cap: "A cuboid has 6 faces, in 3 matching pairs." },
    { table: [["Faces", "Area of one", "Two of them"], ["Front and back", "7 × 4 = 28", "56"], ["Top and bottom", "7 × 3 = 21", "42"], ["Left and right", "4 × 3 = 12", "24"], ["Total", "", "122 cm²"]] },
    "A **triangular prism** has 5 faces: 2 triangles and 3 rectangles. The rectangles all have the same length as the prism, and their widths are the three sides of the triangle. If you're missing one of those sides you may need **Pythagoras**.",
    "For **paint** questions: find the total area, divide by the area that one tin covers, and round **up** to a whole number of tins.",
    { key: "Count the faces first. Cuboid 6, triangular prism 5." }],
  an: "Cut a cereal box along its edges and lay it out flat. The surface area is the area of all that cardboard.",
  eg: { q: "Find the surface area of this prism." + triP(6, 8, 6, ["6 cm", "8 cm", "15 cm"], "A right-angled triangular prism. The triangle has sides 6 cm and 8 cm and the prism is 15 cm long"), steps: [
    ["Sloping side = √(6² + 8²) = 10 cm", "You need all three sides of the triangle, so use Pythagoras."],
    ["2 triangles: 2 × ½ × 6 × 8 = 48", "One at each end."],
    ["3 rectangles: 6 × 15 + 8 × 15 + 10 × 15 = 90 + 120 + 150 = 360", "Each side of the triangle has a rectangle joined to it."],
    ["48 + 360 = 408 cm²", "Five faces altogether."]] },
  tryit: { q: "A cube has a surface area of 150 cm². How long is each edge?", a: "150 ÷ 6 = 25 cm² for one face, and √25 = 5 cm." },
  mis: ["Working out the volume instead.", "Missing the faces you can't see: the back, the bottom and the far side.", "Using the perpendicular height instead of the sloping side for a rectangle."],
  qs: [
    ["n", 3, 1, "Find the surface area of this cuboid, in cm²." + cuboid(9, 5, 4, ["9 cm", "5 cm", "4 cm"], "A cuboid 9 cm by 5 cm by 4 cm"), 202, 0, "2(45 + 36 + 20)."],
    ["n", 2, 1, "Find the surface area of a cube with edges of 7 cm, in cm².", 294, 0, "6 × 49."],
    ["n", 4, 2, "Find the surface area of this prism, in cm²." + triP(3, 4, 6, ["3 cm", "4 cm", "10 cm"], "A right-angled triangular prism. The triangle has sides 3 cm and 4 cm and the prism is 10 cm long"), 132, 0, "The sloping side is 5. Triangles 12, rectangles 30 + 40 + 50."],
    ["n", 4, 2, "A box is 2 m by 1.5 m by 1 m. All six faces are painted. One tin covers 5 m². How many tins are needed?", 3, 0, "2(3 + 2 + 1.5) = 13 m². 13 ÷ 5 = 2.6, so 3."],
    ["n", 4, 3, "Find the surface area of this prism, in cm²." + triP(12, 8, 7, ["12 cm", "8 cm", "20 cm"], "An isosceles triangular prism. The triangle has base 12 cm and height 8 cm and the prism is 20 cm long", 6), 736, 0, "The sloping sides are √(6² + 8²) = 10. Triangles 2 × 48 = 96. Rectangles 240 + 200 + 200 = 640."],
    ["m", 1, 1, "How many faces does a triangular prism have?", "5", "3", "6", "4", "2 triangles and 3 rectangles."],
    ["n", 3, 3, "A cuboid has a square base with sides of 6 cm. Its total surface area is 264 cm². What is its height, in cm?", 8, 0, "Top and bottom are 72. 264 − 72 = 192, which is 4 sides of 6h: 24h = 192."]] });

MG("4.13", { t: "Volume of a prism", ref: "G16, G14", mg: "volume.php", pdf: "4-volume-of-a-prism.pdf",
  goals: ["Find the volume of a cuboid and other prisms", "Work backwards to a missing length", "Solve filling and packing problems"],
  body: [
    "**Volume** is how much space a solid takes up, measured in cubes: cm³ or m³.",
    "A **prism** is a solid that's the same shape all the way through, like a loaf that gives identical slices. That shape is called the **cross-section**.",
    { key: "Volume of a prism = area of cross-section × length" },
    { fig: triP(6, 5, 6, ["6 cm", "5 cm", "11 cm"], "A triangular prism with a base of 6 cm, a height of 5 cm and a length of 11 cm", 3), cap: "Cross-section: ½ × 6 × 5 = 15 cm². Volume: 15 × 11 = 165 cm³." },
    "For a cuboid that's just length × width × height. For anything else, find the area of the end first, using whatever you know about triangles, trapeziums or L-shapes, and then multiply by the length.",
    "To go **backwards**, divide. If the volume is 240 cm³ and the cross-section is 30 cm², the length is 8 cm.",
    "In **filling** questions, 1 cm³ = 1 ml and 1000 cm³ = 1 litre. In **packing** questions, don't divide the volumes. Work out how many fit along each edge and multiply, because you can't squash boxes into gaps.",
    { anim: "shapes" }],
  an: "A stack of identical coins. The area of one coin tells you how big each layer is, and the height of the stack tells you how many layers there are.",
  eg: { q: "A water tank is a cuboid 80 cm by 50 cm by 60 cm. Water flows in at 8 litres a minute. How long does it take to fill?", steps: [
    ["80 × 50 × 60 = 240 000 cm³", "Find the volume of the tank."],
    ["240 000 ÷ 1000 = 240 litres", "1 litre is 1000 cm³."],
    ["240 ÷ 8 = 30 minutes", "Divide by how much goes in each minute."]] },
  tryit: { q: "Boxes 20 cm by 30 cm by 40 cm are packed in a van space 2 m by 1.5 m by 1.2 m. How many fit?", a: "200 ÷ 20 = 10, 150 ÷ 30 = 5 and 120 ÷ 40 = 3. 10 × 5 × 3 = 150 boxes." },
  mis: ["Forgetting the ½ in a triangular cross-section.", "Mixing units, such as metres with centimetres.", "Multiplying by the wrong length. The length is the distance between the two identical ends."],
  qs: [
    ["n", 2, 1, "Find the volume of this cuboid, in cm³." + cuboid(8, 3, 5, ["8 cm", "3 cm", "5 cm"], "A cuboid 8 cm by 3 cm by 5 cm"), 120, 0, "8 × 3 × 5."],
    ["n", 3, 1, "Find the volume of this prism, in cm³." + triP(7, 6, 6, ["7 cm", "6 cm", "12 cm"], "A right-angled triangular prism with a base of 7 cm, a height of 6 cm and a length of 12 cm"), 252, 0, "½ × 7 × 6 = 21, and 21 × 12 = 252."],
    ["n", 3, 2, "A prism has a trapezium as its cross-section. The parallel sides are 5 cm and 9 cm and the height is 4 cm. The prism is 15 cm long. Find its volume, in cm³.", 420, 0, "½ × 14 × 4 = 28, and 28 × 15 = 420."],
    ["n", 2, 2, "A cuboid has a volume of 360 cm³. It is 9 cm long and 5 cm wide. What is its height, in cm?", 8, 0, "360 ÷ 45."],
    ["n", 4, 2, "A fish tank is 60 cm by 30 cm by 40 cm. A bucket holds 9 litres. How many buckets does it take to fill the tank?", 8, 0, "72 000 cm³ = 72 litres, and 72 ÷ 9 = 8."],
    ["n", 4, 3, "A cube has a surface area of 384 cm². What is its volume, in cm³?", 512, 0, "384 ÷ 6 = 64, so each edge is 8. 8³ = 512."],
    ["n", 3, 3, "A tank with a base of 50 cm by 40 cm has water 25 cm deep. 12 litres are poured out. How deep is the water now, in cm?", 19, 0, "12 000 ÷ 2000 = 6 cm lower."]] });

const cyl = (r, h, s, o = {}) => geo({ w: 240, maxh: 260, pad: 30, items: [{ ell: [[0, h], r, r * .28] }, { ell: [[0, 0], r, r * .28], back: true }, { line: [[-r, 0], [-r, h]] }, { line: [[r, 0], [r, h]], label: s[1], side: -1 }, { line: [[0, h], [r, h]], label: "" }, { text: [r * .45, h + r * .13], s: s[0] }, { pt: [0, h] }], alt: `A cylinder with radius ${s[0]} and height ${s[1]}`, ...o });
MG("4.14", { t: "Cylinders", ref: "G16, G17, N8", mg: "cylinders.php", pdf: "4-cylinders.pdf",
  goals: ["Find the volume of a cylinder", "Find its surface area", "Work backwards to the radius or height"],
  body: [
    "A cylinder is a prism with a circle for its cross-section. So its volume is the area of the circle × the height.",
    { key: "Volume = πr²h" },
    { fig: cyl(4, 6, ["4 cm", "9 cm"]), cap: "π × 4² × 9 = 144π = 452.4 cm³ (1 d.p.)" },
    "For the **surface area**, imagine a tin of beans. There's a circle at the top and another at the bottom: 2 × πr². Then there's the label. Peel it off and flatten it, and it's a **rectangle**. Its height is the height of the tin, and its width is the distance round the tin, 2πr. So the label is 2πrh.",
    { key: "Total surface area = 2πr² + 2πrh" },
    "\"Curved surface area\" means only the label. If a tank has no lid, there's only one circle. Read the question to see which parts to count.",
    "To work **backwards**, put in what you know and solve. V = 200 and h = 5: π × r² × 5 = 200, so r² = 200 ÷ 5π = 12.73... and r = 3.57.",
    "If the answer is wanted **in terms of π**, treat π like a letter: 144π is finished."],
  an: "A cylinder is a stack of circular beer mats. Each mat has an area of πr². The height tells you how tall the stack is.",
  eg: { q: "A cylinder has a diameter of 10 cm and a height of 12 cm. Find its total surface area, to 3 significant figures.", steps: [
    ["r = 5 cm", "You've been given the diameter, so halve it."],
    ["Two circles: 2 × π × 5² = 50π", "Top and bottom."],
    ["Curved part: 2 × π × 5 × 12 = 120π", "Distance round × height."],
    ["170π = 534.07...", "Add the parts. Keep π until the end."],
    ["534 cm²", "Round once, at the end."]] },
  tryit: { q: "A cylinder has a volume of 300π cm³ and a radius of 5 cm. What is its height?", a: "π × 25 × h = 300π. Divide by π: 25h = 300, so h = 12 cm." },
  mis: ["Using the diameter instead of the radius.", "Forgetting one or both of the circles in the surface area.", "Mixing up the two formulas. Volume has three lengths multiplied together (r × r × h). Area only ever has two."],
  qs: [
    ["n", 2, 1, "Find the volume of this cylinder in cm³, to 1 decimal place." + cyl(3, 6, ["3 cm", "11 cm"]), R(99 * PI, 1), 0, "π × 9 × 11 = 99π."],
    ["a", 2, 1, "A cylinder has a radius of 6 cm and a height of 5 cm. Write its volume in cm³ in terms of π.", "180π", "π × 36 × 5."],
    ["n", 3, 2, "Find the total surface area of a cylinder with a radius of 4 cm and a height of 7 cm, in cm², to 1 decimal place.", R(88 * PI, 1), 0, "32π + 56π = 88π."],
    ["n", 3, 2, "A cylinder has a volume of 500 cm³ and a height of 8 cm. Find its radius in cm, to 2 decimal places.", R(Math.sqrt(500 / (8 * PI))), 0, "r² = 500 ÷ 8π = 19.89..."],
    ["n", 4, 3, "A half-cylinder has a radius of 5 cm and a length of 20 cm. Find its volume in cm³, to the nearest whole number.", Math.round(250 * PI), 0, "½ × π × 25 × 20 = 250π."],
    ["n", 4, 3, "A round water tank has a radius of 60 cm and a height of 1 m. Water flows in at 15 litres a minute. How long does it take to fill, to the nearest minute?", Math.round(PI * 3600 * 100 / 1000 / 15), 0, "π × 60² × 100 = 1 130 973 cm³ = 1131 litres. 1131 ÷ 15 = 75.4."],
    ["m", 1, 2, "What shape is the curved surface of a cylinder when you flatten it out?", "A rectangle", "A circle", "A trapezium", "A sector", "Think of the label on a tin."],
    ["a", 3, 3, "A cylinder has a height of 10 cm and a curved surface area of 80π cm². Write its volume in cm³ in terms of π.", "160π", "2πr × 10 = 80π, so r = 4. π × 16 × 10 = 160π."]] });

MG("4.15", { t: "Constructions and loci", ref: "G2", mg: "loci-and-construction.php", pdf: "4-loci-and-construction.pdf", no: ["igcse_ed", "cie"],
  goals: ["Construct triangles and bisectors with a ruler and compasses", "Know what each locus looks like", "Shade a region that fits several rules"],
  body: [
    "A **construction** is an accurate drawing done with only a ruler, a pencil and a pair of compasses. **Leave your arcs in.** They're the proof that you did it properly, and rubbing them out loses marks.",
    { fig: geo({ w: 280, items: [{ line: [[0, 0], [8, 0]] }, { arc: [[0, 0], 5.5, 25, 65] }, { arc: [[0, 0], 5.5, -65, -25] }, { arc: [[8, 0], 5.5, 115, 155] }, { arc: [[8, 0], 5.5, 205, 245] }, { line: [[4, -5], [4, 5]], bold: true }, { pt: [0, 0], label: "A", dx: -10 }, { pt: [8, 0], label: "B", dx: 10 }], alt: "A line AB with arcs from each end crossing above and below, and the perpendicular bisector through the crossings" }), cap: "Perpendicular bisector: same-sized arcs from A and B, then join the crossings." },
    { fig: geo({ w: 280, items: [{ line: [[0, 0], [9, 0]] }, { line: [[0, 0], at([0, 0], 9, 50)] }, { arc: [[0, 0], 4, -8, 58] }, { arc: [[4, 0], 3.4, 30, 80] }, { arc: [at([0, 0], 4, 50), 3.4, -30, 20] }, { line: [[0, 0], at([0, 0], 9.5, 25)], bold: true }], alt: "An angle with arcs and its bisector" }), cap: "Angle bisector: one arc across both arms, then an arc from each crossing. Join the corner to where they meet." },
    "A **triangle** from three sides: draw one side, open the compasses to the length of the second and draw an arc from one end, then do the third from the other end. Join up. With three equal sides you get 60° angles, and bisecting one gives you 30°.",
    "A **locus** (plural loci) is the set of all points that follow a rule. There are four:",
    { table: [["The rule", "What it looks like"], ["a fixed distance from a point", "a circle"], ["a fixed distance from a line", "two parallel lines with round ends"], ["the same distance from two points", "the perpendicular bisector"], ["the same distance from two lines", "the angle bisector"]] },
    "For **region** questions, draw the locus for each rule, then shade the part that fits them all. Use the scale to change real distances into centimetres first.",
    { key: "Two points: perpendicular bisector. Two lines: angle bisector. One point: circle." }],
  an: "A goat tied to a post by a 5 m rope can eat all the grass inside a circle. The edge of the bald patch is a locus: every place that's exactly 5 m from the post.",
  eg: { q: "A mast must be nearer to town P than town Q, and less than 30 km from Q. The scale is 1 cm to 10 km, and P and Q are 5 cm apart on the map. Describe how to find the region.", steps: [
    ["Construct the perpendicular bisector of PQ", "Every point on it is the same distance from P and Q."],
    ["Use the side with P on it", "Nearer to P than Q."],
    ["Draw a circle of radius 3 cm with centre Q", "30 km is 3 cm on this scale. Inside it is less than 30 km away."],
    ["Shade where they overlap", "Inside the circle and on P's side of the bisector."]] },
  tryit: { q: "What is the locus of points that are 2 cm from a straight line 6 cm long?", a: "Two lines, each 6 cm long and 2 cm away on either side, joined by a semicircle of radius 2 cm at each end. It looks like a running track." },
  mis: ["Rubbing out the construction arcs.", "Changing the width of the compasses half way through a bisector.", "Shading the wrong side. Test one point against the rule."],
  qs: [
    ["m", 1, 1, "Which construction gives all the points that are the same distance from two points A and B?", "The perpendicular bisector of AB", "A circle with centre A", "The bisector of angle A", "A line parallel to AB", "Every point on it is as far from A as from B."],
    ["m", 1, 1, "Which construction gives all the points that are the same distance from two lines that meet?", "The angle bisector", "The perpendicular bisector", "A circle", "A parallel line", "It cuts the angle in half."],
    ["m", 1, 1, "What is the locus of points exactly 4 cm from a point P?", "A circle with radius 4 cm", "A square with sides of 4 cm", "Two parallel lines", "A circle with diameter 4 cm", "Every point is the same distance from P."],
    ["t", 3, 2, "Describe how to construct a triangle with sides of 7 cm, 5 cm and 4 cm.", "Draw a 7 cm line (1). Open the compasses to 5 cm and draw an arc from one end, then 4 cm and draw an arc from the other end (1). Join the point where the arcs cross to both ends of the line (1)."],
    ["t", 2, 2, "Describe how to construct an angle of 30°.", "Construct an equilateral triangle to get a 60° angle (1). Bisect it (1)."],
    ["n", 1, 2, "A map has a scale of 1 cm to 5 km. A signal reaches 22.5 km from a transmitter. What radius of circle should be drawn, in cm?", 4.5, 0, "22.5 ÷ 5."],
    ["t", 3, 3, "ABCD is a rectangular garden. A tree must be nearer to side AB than to side AD, and more than 3 m from corner C. Describe how to find the region.", "Draw the bisector of angle BAD (1). Draw a circle, or an arc, of radius 3 m to scale with centre C (1). The region is on AB's side of the bisector and outside the circle (1)."]] });

const brg = (d, o = {}) => { const B = [7 * Math.sin(rad(d)), 7 * Math.cos(rad(d))]; return geo({ w: 290, maxh: 330, pad: 26, items: [{ line: [[0, 0], [0, 4]], head: "end" }, { line: [B, [B[0], B[1] + 4]], head: "end" }, { line: [[0, 0], B], bold: true }, { arc: [[0, 0], 1.4, 90 - d, 90] }, { text: [1.4 * 1.55 * Math.sin(rad(d / 2)), 1.4 * 1.55 * Math.cos(rad(d / 2))], s: o.l || d + "°", c: "mg" }, { pt: [0, 0], label: "A", dx: -13, dy: 5 }, { pt: B, label: "B", dx: 13, dy: 12 }, { text: [0, 4.6], s: "N", c: "mv" }, { text: [B[0], B[1] + 4.6], s: "N", c: "mv" }], alt: `Point B on a bearing of ${o.l || d + " degrees"} from A, with north lines at both` }); };
MG("4.16", { t: "Bearings", ref: "G15, R2", mg: "bearings.php", pdf: "4-bearings.pdf",
  goals: ["Measure and draw a bearing", "Find the bearing back again", "Fix a position using two bearings"],
  body: [
    "A bearing is a way of giving a direction as an angle. There are three rules, and you need all of them.",
    { list: ["Measure from the **north** line.", "Go **clockwise**.", "Use **three figures**: 7° is written 007°, and 65° is 065°."] },
    { fig: brg(65), cap: "B is on a bearing of 065° from A." },
    "The word **from** tells you where to stand. \"The bearing of B from A\" means stand at **A**, face north, and turn clockwise until you're looking at B.",
    "For bearings over 180°, an ordinary protractor won't reach. Measure the angle anticlockwise from north and take it from 360°.",
    "**Going back.** To find the bearing of A from B when you know the bearing of B from A, you turn right round, which is 180°. If the bearing is less than 180°, add 180. If it's more, subtract 180. So from B back to A is 065 + 180 = 245°. This works because the two north lines are parallel.",
    "To find a point from **two bearings**, draw a line on the first bearing from one place and on the second from the other. It's where they cross.",
    { anim: "bearings" },
    { key: "Put your pencil on the word after \"from\". Draw north there." }],
  an: "Air traffic control says \"turn to zero-nine-zero\". It means the same thing to every pilot in the world: a quarter turn clockwise from north, so due east.",
  eg: { q: "The bearing of a ship from a lighthouse is 312°. What is the bearing of the lighthouse from the ship?", steps: [
    ["Now you're standing on the ship", "The word after \"from\" has changed."],
    ["312 is more than 180, so subtract", "You're facing exactly the opposite way, which is a turn of 180°."],
    ["312 − 180 = 132°", "Adding would give 492°, which is more than a full turn."]] },
  tryit: { q: "What is the bearing of (a) due west (b) south-east?", a: "(a) 270° (b) 135°, half way between east (090°) and south (180°)." },
  mis: ["Writing 65° instead of 065°.", "Measuring from the wrong place. Check the word after \"from\".", "Going anticlockwise."],
  qs: [
    ["m", 1, 1, "What is the bearing of due east?", "090°", "90", "270°", "180°", "A quarter turn clockwise from north, with three figures."],
    ["n", 2, 1, "The bearing of Q from P is 048°. What is the bearing of P from Q, in degrees?", 228, 0, "48 + 180."],
    ["n", 2, 2, "The bearing of T from S is 295°. What is the bearing of S from T, in degrees?", 115, 0, "295 − 180."],
    ["n", 1, 1, "B is due east of A, and then 30° further round towards the south. What is the bearing of B from A, in degrees?" + brg(120, { l: "x" }), 120, 0, "Due east is 090°, and 90 + 30 = 120."],
    ["n", 1, 2, "An angle measured anticlockwise from north to a tower is 75°. What is the tower's bearing, in degrees?", 285, 0, "360 − 75."],
    ["n", 2, 2, "On a map with a scale of 1 cm to 3 km, a boat is 6.5 cm from a harbour on a bearing of 200°. How far is it from the harbour, in km?", 19.5, 0, "6.5 × 3. The bearing isn't needed."],
    ["n", 3, 3, "B is due east of A. C is due south of B, and BC = AB. What is the bearing of C from A, in degrees?", 135, 0, "East is 090°, and angle BAC is 45°."],
    ["t", 2, 2, "Give two things that are wrong with this: \"The bearing is 80° anticlockwise.\"", "Bearings are measured clockwise (1). They need three figures (1)."]] });

const sq = (cells, o = {}) => cells.map(([x, y]) => ({ poly: [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]], fill: true }));
const iso = (cubes) => { const it = [], pr = ([x, y, z]) => [(x - y) * .87, (x + y) * -.5 + z]; [...cubes].sort((a, b) => (a[0] + a[1] + a[2]) - (b[0] + b[1] + b[2])).forEach(([x, y, z]) => { const p = (a, b, c) => pr([x + a, y + b, z + c]); it.push({ poly: [p(0, 0, 1), p(1, 0, 1), p(1, 1, 1), p(0, 1, 1)], hole: true }, { poly: [p(1, 0, 0), p(1, 1, 0), p(1, 1, 1), p(1, 0, 1)], hole: true, fill: true }, { poly: [p(0, 1, 0), p(1, 1, 0), p(1, 1, 1), p(0, 1, 1)], hole: true }); }); return it; };
const S1 = [[0, 1, 0], [1, 1, 0], [2, 1, 0], [0, 0, 0], [0, 0, 1], [0, 1, 1]];
MG("4.17", { t: "Plans and elevations", ref: "G13, G12", mg: "plans-and-elevations.php", pdf: "4-plans-and-elevations.pdf", no: ["igcse_ed", "cie"],
  goals: ["Draw the plan and elevations of a solid", "Build up a solid from its views", "Use the measurements correctly"],
  body: [
    "A solid can be drawn flat by looking at it from three directions. The **plan** is the view from directly above. The **front elevation** is the view from the front. The **side elevation** is the view from the side.",
    { fig: geo({ w: 250, pad: 12, items: iso([[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 0, 1]]), alt: "Four cubes: three in a row with one on top of the back one" }), cap: "Three cubes in a row, with one on top at the back end." },
    { fig: geo({ w: 330, pad: 16, items: [...sq([[0, 0], [1, 0], [2, 0]]), { text: [1.5, -.6], s: "Plan" }, ...sq([[5, 0], [6, 0], [7, 0], [5, 1]]), { text: [6.5, -.6], s: "Long side" }, ...sq([[10, 0], [10, 1]]), { text: [10.5, -.6], s: "End" }], alt: "Plan: three squares in a row. Side view: an L-shape of four squares. End view: two squares on top of each other" }), cap: "The same solid, seen from three directions." },
    "Everything is drawn **flat**, as if you had one eye closed and were a long way away. You don't draw any sloping depth lines. If the height changes, show it on the plan with a **solid line** where the edge is.",
    "The views have to agree with each other. The front elevation and the plan have the same **width**. The front and side elevations have the same **height**.",
    "Common ones to know: a **cone** has a circle for its plan and triangles for its elevations. A **cylinder** has a circle and rectangles. A **square-based pyramid** has a square with its diagonals drawn in, and triangles.",
    "To sketch the solid from its views, start with the plan as the floor and use the elevations to see how high each part goes.",
    { key: "Plan = bird's eye. Same widths, same heights, no depth." }],
  an: "An architect's drawings. The plan shows where the rooms are, as if you'd lifted the roof off. The elevations show what you'd see standing in the street.",
  eg: { q: "A square-based pyramid has a base with sides of 6 m and a height of 5 m. Using a scale of 1 cm to 1 m, describe its plan and front elevation.", steps: [
    ["Plan: a 6 cm square", "From above you see the whole base."],
    ["Draw both diagonals", "They're the sloping edges, meeting at the top point in the middle."],
    ["Front elevation: a triangle", "From the front you see one sloping face."],
    ["Base 6 cm, height 5 cm", "Use the vertical height of the pyramid, not the length of the sloping edge."]] },
  tryit: { q: "A solid's plan is a circle. Both elevations are rectangles. What is it?", a: "A cylinder. If the elevations were triangles, it would be a cone. If they were circles, a sphere." },
  mis: ["Drawing a 3D picture instead of a flat view.", "Making the plan a different width from the front elevation.", "Leaving out a line on the plan where the height changes."],
  qs: [
    ["m", 1, 1, "What is the plan of a solid?", "The view from above", "The view from the front", "The view from the side", "Its net", "Plan is the bird's-eye view."],
    ["m", 1, 1, "A solid has a circle as its plan and a triangle as its front elevation. What is it?", "A cone", "A cylinder", "A pyramid", "A triangular prism", "A pyramid with a square base would have a square as its plan."],
    ["n", 1, 2, "This solid is made from cubes with edges of 1 cm. How many squares are there in its plan?" + geo({ w: 250, pad: 12, items: iso([[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0]]), alt: "A 2 by 2 layer of cubes with one more cube on top at the back corner" }), 4, 0, "The bottom layer is 2 by 2, and the extra cube sits above one of them."],
    ["n", 2, 2, "A cuboid's plan is 8 cm by 3 cm. Its front elevation is 8 cm by 5 cm. What is its volume, in cm³?", 120, 0, "8 × 3 × 5."],
    ["n", 2, 3, "The plan of a solid is a 4 cm by 10 cm rectangle. The front elevation is a triangle with a base of 4 cm and a height of 6 cm. The side elevation is a rectangle 10 cm by 6 cm. What is the volume of the solid, in cm³?", 120, 0, "It's a triangular prism: ½ × 4 × 6 × 10."],
    ["t", 3, 2, "Describe the plan, front elevation and side elevation of a cylinder standing upright with a radius of 3 cm and a height of 7 cm.", "Plan: a circle of radius 3 cm (1). Front elevation: a rectangle 6 cm wide and 7 cm high (1). Side elevation: the same rectangle (1)."],
    ["m", 1, 2, "The front elevation of a solid is 6 cm wide. Which other view must also be 6 cm wide?", "The plan", "The side elevation", "Neither", "Both", "Front and plan share the width. Front and side share the height."]] });

MG("4.18", { t: "Averages from frequency tables", ref: "S4", mg: "mean-tables.php", pdf: "4-averages-from-frequency-tables.pdf",
  goals: ["Find the mean from a frequency table", "Find the median and mode from one", "Estimate the mean of grouped data"],
  body: [
    "A frequency table is a shorter way to write a long list. \"3 goals, frequency 5\" means 3, 3, 3, 3, 3. So the total for that row is 3 × 5 = 15.",
    { table: [["Goals (x)", "Frequency (f)", "f × x"], ["0", "4", "0"], ["1", "7", "7"], ["2", "6", "12"], ["3", "3", "9"], ["Total", "20", "28"]] },
    "**Mean** = total of f × x ÷ total frequency = 28 ÷ 20 = 1.4 goals. Divide by the number of matches, not by the number of rows.",
    "**Mode** is the value with the biggest frequency: 1 goal. **Median:** there are 20 matches, so the middle is between the 10th and 11th. Count down the frequencies: 4, then 11. The 10th and 11th are both in the \"1\" row, so the median is 1.",
    "When the data is **grouped**, you don't know the exact values, so use the **midpoint** of each group instead. That's why the answer is only an **estimate** of the mean.",
    { table: [["Time, t (min)", "Frequency", "Midpoint", "f × midpoint"], ["0 < t ≤ 10", "6", "5", "30"], ["10 < t ≤ 20", "9", "15", "135"], ["20 < t ≤ 40", "5", "30", "150"], ["Total", "20", "", "315"]] },
    "Estimated mean = 315 ÷ 20 = 15.75 minutes. For grouped data you can give the **modal class** (the group with the highest frequency) and the class that **contains the median**.",
    { key: "Add a column for f × x. Total of that ÷ total frequency." }],
  an: "To add up a jar of coins you wouldn't count them one by one. You'd say \"7 pound coins is £7, 6 two-pound coins is £12\". Multiply each row, then add.",
  eg: { q: "Estimate the mean weight." + tab([["Weight, w (kg)", "Frequency"], ["0 < w ≤ 4", "3"], ["4 < w ≤ 8", "10"], ["8 < w ≤ 12", "7"]]), steps: [
    ["Midpoints: 2, 6, 10", "Half way through each group."],
    ["3 × 2 = 6, 10 × 6 = 60, 7 × 10 = 70", "Multiply each midpoint by its frequency."],
    ["6 + 60 + 70 = 136", "This estimates the total weight."],
    ["136 ÷ 20 = 6.8 kg", "Divide by the number of things, 3 + 10 + 7."]] },
  tryit: { q: "Use the table in the example. Which class contains the median?", a: "There are 20 values, so look for the 10th and 11th. The first class has 3 and the first two have 13, so both are in 4 < w ≤ 8." },
  mis: ["Dividing by the number of groups.", "Adding up the midpoints and dividing.", "Giving the highest frequency as the mode. The mode is the value it belongs to."],
  qs: [
    ["n", 3, 1, "Find the mean number of pets." + tab([["Pets", "Frequency"], ["0", "8"], ["1", "6"], ["2", "4"], ["3", "2"]]), 1, 0, "0 + 6 + 8 + 6 = 20, and 20 ÷ 20 = 1."],
    ["n", 1, 1, "What is the mode?" + tab([["Shoe size", "Frequency"], ["5", "6"], ["6", "11"], ["7", "14"], ["8", "9"]]), 7, 0, "14 is the highest frequency, and it belongs to size 7."],
    ["n", 2, 2, "What is the median?" + tab([["Shoe size", "Frequency"], ["5", "6"], ["6", "11"], ["7", "14"], ["8", "10"]]), 7, 0, "There are 41 values, so it's the 21st. 6, 17, 31: it's in size 7."],
    ["n", 4, 2, "Estimate the mean time, in minutes." + tab([["Time, t (min)", "Frequency"], ["0 < t ≤ 20", "5"], ["20 < t ≤ 40", "12"], ["40 < t ≤ 60", "8"]]), 32.4, 0, "50 + 360 + 400 = 810, and 810 ÷ 25 = 32.4."],
    ["n", 4, 3, "Estimate the mean height in cm, to 1 decimal place." + tab([["Height, h (cm)", "Frequency"], ["140 < h ≤ 150", "7"], ["150 < h ≤ 155", "12"], ["155 < h ≤ 165", "15"], ["165 < h ≤ 180", "6"]]), R((145 * 7 + 152.5 * 12 + 160 * 15 + 172.5 * 6) / 40, 1), 0, "Midpoints 145, 152.5, 160, 172.5. 6280 ÷ 40 = 157."],
    ["t", 1, 1, "Why is a mean worked out from grouped data only an estimate?", "The exact values aren't known, so midpoints are used instead (1)."],
    ["n", 3, 3, "The mean of this data is 2. What is the missing frequency, n?" + tab([["Score", "Frequency"], ["1", "9"], ["2", "5"], ["3", "3"], ["4", "n"]]), 3, 0, "9 + 10 + 9 + 4n = 2(17 + n), so 28 + 4n = 34 + 2n and n = 3."]] });

MG("4.19", { t: "Probability tables and expected results", ref: "P2, P3, P4, P5", mg: "probability2.php", pdf: "4-probability-and-relative-frequency.pdf",
  goals: ["Find a missing probability in a table", "Estimate how many times something will happen", "Use relative frequency"],
  body: [
    "The probabilities of everything that could happen **add up to 1**. If a table has one gap, add up the rest and subtract from 1.",
    { fig: tab([["Colour", "Red", "Blue", "Green", "Yellow"], ["Probability", "0.25", "0.4", "x", "0.15"]], "row"), cap: "x = 1 − 0.8 = 0.2" },
    "If two are missing and one is **twice** the other, use algebra: x + 2x is whatever is left. If they're **equal**, share what's left between them.",
    "To estimate **how many times** something will happen, multiply the probability by the number of tries. A spinner with P(red) = 0.25 spun 200 times should land on red about 0.25 × 200 = 50 times. It's an estimate. You'd be surprised to get exactly 50.",
    "Sometimes you can't work out a probability by counting, such as whether a drawing pin lands point up. Then you do an experiment. The **relative frequency** is how many times it happened ÷ how many times you tried. The **more tries**, the better the estimate.",
    "If a dice lands on 6 far more often than {1//6} of the time over a lot of rolls, it's probably **biased**.",
    { anim: "probsim" },
    { key: "Expected number = probability × number of tries." }],
  an: "A footballer who has scored 8 of her last 10 penalties will probably score about 40 of the next 50. You can't say which ones, and it might be 38 or 43. But it won't be 5.",
  eg: { q: "A biased spinner lands on A, B, C or D. P(A) = 0.3 and P(B) = 0.1. P(C) is twice P(D). It's spun 250 times. Estimate how many times it lands on C.", steps: [
    ["C and D together: 1 − 0.4 = 0.6", "All the probabilities add up to 1."],
    ["2x + x = 0.6, so x = 0.2", "Let P(D) be x, so P(C) is 2x."],
    ["P(C) = 0.4", "Twice 0.2."],
    ["0.4 × 250 = 100", "Multiply by the number of spins."]] },
  tryit: { q: "A dice is rolled 60 times and lands on 4 eighteen times. Do you think it's fair?", a: "A fair dice should give about {1//6} × 60 = 10. 18 is a lot more, so it might be biased. More rolls would make you surer." },
  mis: ["Dividing instead of multiplying to find the expected number.", "Saying an expected number has to happen.", "Adding badly: 0.25 + 0.4 + 0.15 isn't 0.44."],
  qs: [
    ["n", 2, 1, "Find the missing probability." + tab([["Score", "1", "2", "3", "4"], ["Probability", "0.3", "0.15", "?", "0.35"]], "row"), .2, 0, "1 − 0.8."],
    ["n", 2, 1, "The probability that a seed grows is 0.85. How many would you expect to grow out of 400?", 340, 0, "0.85 × 400."],
    ["n", 3, 2, "The probabilities of green and blue are equal. Find the probability of blue." + tab([["Colour", "Red", "White", "Green", "Blue"], ["Probability", "0.36", "0.2", "", ""]], "row"), .22, 0, "0.44 is left, and 0.44 ÷ 2 = 0.22."],
    ["n", 2, 2, "A coin is flipped 80 times and lands on heads 52 times. What is the relative frequency of heads?", .65, 0, "52 ÷ 80."],
    ["n", 3, 3, "A bag has red, blue and green counters. P(red) = 0.45 and P(blue) = 0.35. There are 16 green counters. How many counters are there altogether?", 80, 0, "P(green) = 0.2, and 16 ÷ 0.2 = 80."],
    ["n", 4, 3, "P(win) = 0.2. P(lose) is three times P(draw). A team plays 40 games. How many would you expect them to lose?", 24, 0, "0.8 is 4 parts, so P(lose) = 0.6. 0.6 × 40 = 24."],
    ["t", 2, 2, "Amy flips a drawing pin 20 times. Ben flips it 500 times. Whose results give a better estimate of the probability that it lands point up? Why?", "Ben's (1), because he did more trials (1)."]] });

const scat = (o = {}) => graph({ x: [0, 10, 2], y: [0, 100, 20], h: 270, w: 330, sub: 2, xl: "Hours of revision", yl: "Test mark", cross: true, pts: [[1, 28], [2, 38], [2.5, 32], [3, 46], [4, 50], [5, 54], [5.5, 66], [6.5, 64], [7, 78], [8, 80], [9, 88]].map(([a, b]) => [a, b]), alt: "Scatter graph of test marks against hours of revision. The points go up from left to right", ...o });
MG("4.20", { t: "Scatter graphs", ref: "S6", mg: "scatter-graphs.php", pdf: "4-scatter-graphs.pdf", no: ["igcse_ed"],
  goals: ["Describe correlation", "Draw a line of best fit and use it", "Know when a prediction can't be trusted"],
  body: [
    "A scatter graph shows whether two things are connected. Each cross is one person (or car, or day), placed by its two measurements.",
    { fig: scat({ lines: [[.5, 24.5, 9.8, 93, "gc"]] }), cap: "More revision goes with higher marks: positive correlation." },
    { list: ["**Positive correlation:** as one goes up, the other goes up.", "**Negative correlation:** as one goes up, the other goes down.", "**No correlation:** no pattern."] },
    "A **line of best fit** is a straight ruler line that follows the direction of the points, with roughly the same number on each side. It doesn't have to go through (0, 0), or through any of the points.",
    "To **estimate**, go up from the value you know to the line and then across. Don't go to the nearest cross. Draw the lines on the graph, because they can be worth a mark.",
    "An **outlier** is a point that doesn't fit the pattern, well away from the rest. Ignore it when you draw the line.",
    "Predicting **inside** the range of the data (interpolation) is fairly safe. Going **outside** it (extrapolation) isn't, because the pattern might not carry on. This line would give 40 hours of revision a mark of over 300.",
    "And **correlation doesn't prove cause**. Ice cream sales and sunburn go up together, but ice cream doesn't burn you. Hot weather causes both.",
    { anim: "scatter" },
    { key: "Describe the correlation in words about the real things: \"the more they revise, the higher the mark\"." }],
  an: "Watch people with umbrellas and people in puddles. They turn up together. But opening an umbrella doesn't make puddles.",
  eg: { q: "Use the line of best fit above to estimate the mark for someone who revised for 6 hours. Is the estimate reliable?", steps: [
    ["Go up from 6 hours to the line", "Use the line, not the nearest cross."],
    ["Across to about 65 marks", "Anything close to this would be accepted."],
    ["Yes, it's reliable", "6 hours is inside the range of the data, and the points are close to the line."]] },
  tryit: { q: "A scatter graph of a car's age against its value slopes down. What kind of correlation is that, and what does it mean?", a: "Negative correlation. The older the car, the less it's worth." },
  mis: ["Joining the crosses up.", "Forcing the line of best fit through the origin.", "Writing \"positive\" when the question asks you to describe the **relationship**. Use words about the real things."],
  qs: [
    ["m", 1, 1, "What type of correlation does this show?" + graph({ x: [0, 10, 2], y: [0, 10, 2], h: 220, w: 290, cross: true, pts: [[1, 9], [2, 7.8], [3, 8], [4, 6.3], [5, 5.6], [6, 5], [7, 3.4], [8, 3], [9, 1.6]], alt: "Scatter graph with points going down from left to right" }), "Negative", "Positive", "None", "Curved", "As one goes up the other goes down."],
    ["m", 1, 1, "Which pair would you expect to have no correlation?", "House number and height of the owner", "Height and shoe size", "Temperature and sales of coats", "Speed and time taken", "A house number can't affect how tall someone is."],
    ["n", 2, 2, "Use the line of best fit to estimate the mark for 4 hours of revision." + scat({ lines: [[0, 21, 10, 93, "gc"]] }), 50, 4, "Up from 4 to the line, then across. Anything from 46 to 54 is fine."],
    ["a", 1, 2, "One point is an outlier. Write down its coordinates." + graph({ x: [0, 10, 2], y: [0, 10, 2], h: 240, w: 300, sub: 2, cross: true, pts: [[1, 1.5], [2, 3], [3, 2.8], [4, 4.4], [5, 5], [6, 6.4], [7, 6.8], [8, 8.4], [9, 9], [8, 2]], alt: "Scatter graph with points going up, and one point at 8 across and 2 up that does not fit" }), "(8, 2)", "It's a long way below the pattern."],
    ["t", 2, 2, "The data in a scatter graph goes from 10 °C to 25 °C. Jan uses the line of best fit to predict sales at 38 °C. Why might this not be reliable?", "38 °C is outside the range of the data (1), so the pattern might not carry on (1)."],
    ["t", 2, 3, "A study finds that children with bigger feet are better at reading. Lee says, \"Big feet make you a better reader.\" Explain why he's wrong.", "Correlation doesn't mean that one causes the other (1). Older children have bigger feet and also read better (1)."],
    ["t", 2, 2, "Give two mistakes someone might make when drawing a line of best fit.", "Any two: joining the points up (1), making it go through the origin when it shouldn't (1), not using a ruler (1), having most of the points on one side (1). Maximum 2 marks."]] });
})();
