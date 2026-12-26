/* GCSE Maths, Grade 2: lessons 2.1 to 2.17 */
(function(){
const { geo, graph, bars, pie, nline, machine, tab, stem } = MD, R = (x, d = 2) => +x.toFixed(d);

MG("2.1", { t: "Calculation problems", ref: "N2, N13", mg: "calculationproblems.php", pdf: "2-calculation-problems.pdf",
  goals: ["Decide which operation a word problem needs", "Solve money problems with several steps", "Know when to round up or down at the end"],
  body: [
    "In a word problem the arithmetic is usually easy. The hard part is turning the words into sums. Read it once for the story, then again to **underline the numbers and what you're being asked for**.",
    { table: [["The words say", "You probably need to"], ["altogether, total, in all", "add"], ["change, how much more, left over", "subtract"], ["each, per, lots of", "multiply (to find the total)"], ["shared, split, how much is one", "divide"]] },
    "Keep the **units the same**. If one price is 85p and another is £1.20, change them both to pence or both to pounds before you add.",
    "Some answers have to be whole numbers. If 50 people travel in taxis that hold 4, then 50 ÷ 4 = 12.5, but you can't order half a taxi, so you need 13. If you have £50 and tickets cost £4, you can only buy 12. Ask what the answer means in real life before you round.",
    "Label each line of working, such as \"cost of pens = £3.40\". It keeps you on track, and an examiner can give you marks for it even if you slip up later.",
    { key: "Write what each sum works out. Don't just write the numbers." }],
  an: "It's like following a recipe. You don't throw everything in at once. You do one step, see what you've got, and then decide on the next.",
  eg: { q: "Nadia buys 6 pens at 45p each and 2 notebooks at £1.85 each. She pays with a £10 note. How much change does she get?", steps: [
    ["Pens: 6 × 45p = 270p = £2.70", "\"Each\" tells you to multiply. Change to pounds so it matches the notebooks."],
    ["Notebooks: 2 × £1.85 = £3.70", "Multiply again."],
    ["Total: £2.70 + £3.70 = £6.40", "Add to find what she spends."],
    ["Change: £10 − £6.40 = £3.60", "Subtract the total from what she pays."]] },
  tryit: { q: "A sofa costs £840. Ali pays a £150 deposit and the rest in 12 equal monthly payments. How much is each payment?", a: "£840 − £150 = £690 left to pay. £690 ÷ 12 = £57.50 each month." },
  mis: ["Mixing pounds and pence, such as 45 + 1.85.", "Stopping one step early. If the question asks for change, the total isn't the answer.", "Rounding down when you need enough for everybody."],
  qs: [
    ["n", 3, 1, "Oranges cost 35p each. Raj buys 8 and pays with a £5 note. How much change does he get, in pounds?", R(5 - 8 * .35), 0, "8 × 35p = £2.80, and £5 − £2.80 = £2.20."],
    ["n", 2, 1, "A café bill is made up of 2 teas at £1.95 and 3 cakes at £2.40. What is the total, in pounds?", R(2 * 1.95 + 3 * 2.4), 0, "£3.90 + £7.20 = £11.10."],
    ["n", 2, 2, "Minibuses hold 16 people. How many minibuses are needed for 130 people?", 9, 0, "130 ÷ 16 = 8.125. 8 isn't enough, so 9."],
    ["n", 3, 2, "A ribbon is 4 metres long. Pieces of 35 cm are cut from it. How many whole pieces can be cut?", 11, 0, "400 ÷ 35 = 11.4..., so 11 whole pieces."],
    ["n", 2, 2, "Tom and Jess have £94 between them. Jess has £18 more than Tom. How much does Tom have, in pounds?", 38, 0, "94 − 18 = 76, and 76 ÷ 2 = 38. Check: 38 + 56 = 94."],
    ["n", 3, 2, "Mia earns £11.80 an hour. She works 7 hours a day for 5 days. How much does she earn, in pounds?", 11.8 * 35, 0, "35 hours × £11.80 = £413."],
    ["n", 3, 3, "4 pens and 3 rulers cost £4.65. One pen costs 60p. How much does one ruler cost, in pence?", 75, 0, "4 × 60p = £2.40. £4.65 − £2.40 = £2.25. £2.25 ÷ 3 = 75p."],
    ["t", 4, 3, "Zak needs 200 cups and 200 plates for a party. Cups come in packs of 25 for £1.80. Plates come in packs of 40 for £3.10. He has £30. Does he have enough? Show your working.", "Cups: 200 ÷ 25 = 8 packs, 8 × £1.80 = £14.40 (1). Plates: 200 ÷ 40 = 5 packs, 5 × £3.10 = £15.50 (1). Total £29.90 (1). Yes, he has 10p left (1)."]] });

MG("2.2", { t: "Using a calculator", ref: "N14, N15", mg: "use-of-calculator.php", pdf: "2-using-a-calculator.pdf",
  goals: ["Use the power, root, fraction and trig buttons", "Type a long calculation in correctly", "Write down the full display before rounding"],
  body: [
    "A scientific calculator already knows BIDMAS. It does exactly what you type, though, which may not be what you meant. Most calculator mistakes are typing mistakes.",
    { table: [["To do this", "Press"], ["A square or a cube", "x² or x³"], ["Any other power", "the button with an empty box as a power, xⁿ"], ["A square root", "√"], ["A cube root", "SHIFT then √"], ["A fraction", "the button with one box above another"], ["Fraction to decimal", "S⇔D, or FORMAT on newer models"], ["Use your last answer again", "ANS"]] },
    "For a calculation written as a fraction, **use the fraction button**, or put brackets round the whole top and the whole bottom. Typing 12.4 + 6.1 ÷ 3.7 only divides the 6.1.",
    "When a question says \"write down all the figures on your calculator display\", do that, on its own line. Then round on the next line. You can get marks for the full display even if the rounding goes wrong.",
    "For trigonometry the calculator has to be in **degrees**. There should be a small D at the top of the screen. A quick test: sin 30 should be 0.5.",
    "The calculator can also handle times. 3.4 hours isn't 3 hours 40 minutes. Multiply the decimal part by 60: 0.4 × 60 = 24, so it's 3 hours 24 minutes.",
    { key: "Estimate first. If the display is nowhere near your estimate, you've typed it wrong." }],
  an: "A sat nav will take you to the wrong Newport very confidently if you type in the wrong one. A calculator is just as sure of itself. The checking is your job.",
  eg: { q: "Work out {√(18.7 + 6.4²)//3.2 − 1.75}. Write down all the figures on your display, then give the answer to 2 decimal places.", steps: [
    ["Top: √(18.7 + 40.96) = √59.66 = 7.7239...", "The root covers the whole sum, so work out what's underneath first."],
    ["Bottom: 3.2 − 1.75 = 1.45", "The fraction line groups the bottom together."],
    [String((Math.sqrt(59.66) / 1.45).toFixed(8)), "Divide without rounding anything first. This is the display."],
    ["5.33", "Round only at the end. The third decimal place is 6, so the second goes up."]] },
  tryit: { q: "Work out (4.1 − 1.35)³ and round your answer to 3 significant figures.", a: `2.75³ = 20.796875, which is 20.8 to 3 significant figures.` },
  mis: ["Dividing only the last number on the top of a fraction.", "Rounding half way through. Keep the full display, or use ANS.", "Typing −3² when you mean (−3)². The first gives −9."],
  qs: [
    ["n", 1, 1, "Work out √12.25", 3.5, 0, "3.5 × 3.5 = 12.25."],
    ["n", 1, 1, "Work out 4.6²", R(4.6 ** 2), 0, "4.6 × 4.6 = 21.16."],
    ["n", 2, 2, "Work out ∛(6.4 + 2.86 × 5). Give your answer to 2 decimal places.", R(Math.cbrt(6.4 + 14.3)), 0, "∛20.7 = 2.7457..., which rounds to 2.75."],
    ["n", 2, 2, "Work out {37.8 − 9.6//2.4 × 1.5}. Give your answer to 1 decimal place.", R(28.2 / 3.6, 1), 0, "28.2 ÷ 3.6 = 7.8333..."],
    ["n", 2, 2, "Work out 7.2 × cos 40°. Give your answer to 3 significant figures.", R(7.2 * Math.cos(40 * Math.PI / 180)), .001, "5.5155..., which rounds to 5.52. If you got −4.8 your calculator is in radians."],
    ["n", 2, 3, "Work out {√(5.3² + 7.1)//0.48}. Give your answer to 3 significant figures.", R(Math.sqrt(5.3 ** 2 + 7.1) / .48, 1), 0, "√35.19 = 5.9321..., and dividing by 0.48 gives 12.358..., so 12.4."],
    ["m", 1, 2, "What is 2.7 hours in hours and minutes?", "2 hours 42 minutes", "2 hours 70 minutes", "2 hours 7 minutes", "3 hours 10 minutes", "0.7 × 60 = 42."],
    ["m", 1, 2, "Ella wants {9 + 6//3} but types 9 + 6 ÷ 3. What does her calculator show?", "11", "5", "7", "15", "It does 6 ÷ 3 = 2 first, then adds 9. The right answer is 15 ÷ 3 = 5."]] });

MG("2.3", { t: "Systematic listing", ref: "N5, P6, P7", mg: "systematic-listing.php", pdf: "2-systematic-listing.pdf",
  goals: ["List every outcome without missing any", "Use a grid when there are two events", "Use a list to find a probability"],
  body: [
    "When a question asks for all the possible outcomes, writing them as they pop into your head nearly always misses one. Being **systematic** means following a pattern, so you can see when you've finished.",
    "**Keep the first choice fixed** while you run through all the options for the second. Then change the first choice and do it again. For a starter (soup or melon) and a main (pie, curry or fish), keep soup and go through the mains: SP, SC, SF. Then melon: MP, MC, MF. That's 6.",
    "The same idea works for number cards. With the cards 2, 5 and 8, the two-digit numbers are 25, 28, then 52, 58, then 82, 85. You can only use each card once, so 22 isn't allowed.",
    "For **two dice** or two spinners, a grid is quicker and clearer:",
    { fig: tab([["+", "1", "2", "3", "4"], ["1", "2", "3", "4", "5"], ["2", "3", "4", "5", "6"], ["3", "4", "5", "6", "7"]], "both"), cap: "Adding a 1 to 4 spinner to a 1 to 3 spinner. There are 12 outcomes, and 3 of them give a total of 5." },
    "Once you have the full list, a probability is just counting: how many outcomes you want, over how many there are.",
    { key: "Fix the first one, run through the second, then move on." }],
  an: "It's how you'd try to open a three-digit combination lock if you forgot the code: 000, 001, 002 and so on. If you try numbers at random you'll never be sure which ones you've done.",
  eg: { q: "A coin is flipped three times. List all the possible outcomes and find the probability of getting exactly two heads.", steps: [
    ["HHH, HHT, HTH, HTT", "Keep the first flip as H. Then do the same with the second flip: H, H, T, T."],
    ["THH, THT, TTH, TTT", "Now change the first flip to T and repeat the same pattern."],
    ["Two heads: HHT, HTH, THH", "Count the ones that fit."],
    ["{3//8}", "3 outcomes out of 8."]] },
  tryit: { q: "Write down all the 3-digit numbers you can make with the cards 4, 6 and 9, using each card once.", a: "469, 496, 649, 694, 946, 964. Two for each starting digit, so six altogether." },
  mis: ["Listing at random and missing one.", "Writing the same outcome twice. If you're choosing two people for a team, Ann and Bob is the same as Bob and Ann.", "Counting HT and TH as one outcome. They're different, because the flips happen in order."],
  qs: [
    ["n", 1, 1, "A menu has 4 mains and 3 desserts. How many different meals of one main and one dessert are there?", 12, 0, "Each main goes with 3 desserts: 4 × 3."],
    ["t", 2, 1, "A coin is flipped and a spinner numbered 1 to 3 is spun. List all the outcomes.", "H1, H2, H3 (1), T1, T2, T3 (1)."],
    ["n", 2, 2, "How many different 2-digit numbers can be made from the cards 1, 3, 5 and 7, using each card at most once?", 12, 0, "4 choices for the first digit and 3 for the second."],
    ["a", 2, 2, "Two ordinary dice are rolled and the scores are added. What is the probability of a total of 10 or more? Give your answer in its simplest form.", "{1//6}", "3 ways to get 10, 2 ways to get 11 and 1 way to get 12. {6//36} = {1//6}."],
    ["n", 2, 2, "Four teams play in a league. Each team plays every other team once. How many matches are there?", 6, 0, "AB, AC, AD, BC, BD, CD."],
    ["a", 3, 3, "Box A has cards 2, 3, 4. Box B has cards 5, 6, 7. One card is taken from each box and the numbers are multiplied. What is the probability that the answer is odd?", "{2//9}", "Only odd × odd is odd: 3 × 5 and 3 × 7. That's 2 out of 9."],
    ["t", 3, 3, "Use each of the digits 1, 2 and 7 once to make a 3-digit number. List all the numbers you can make, and write down the probability that one chosen at random is even.", "127, 172, 217, 271, 712, 721 (2). Two of them are even, so {2//6} or {1//3} (1)."]] });

const bar = (n, k, lab, tot) => geo({ w: 320, pad: 26, alt: `A bar cut into ${n} equal parts with ${k} shaded`, items: [...Array(n)].map((_, i) => ({ poly: [[i * 10 / n, 0], [(i + 1) * 10 / n, 0], [(i + 1) * 10 / n, 1.4], [i * 10 / n, 1.4]], fill: i < k })).concat([...Array(n)].map((_, i) => ({ text: [(i + .5) * 10 / n, .7], s: lab })), [{ text: [5, 1.95], s: tot }]) });
MG("2.4", { t: "Fractions of an amount", ref: "N12, R3", mg: "fraction-of-amount.php", pdf: "2-fractions-of-an-amount.pdf",
  goals: ["Find a fraction of an amount", "Find the whole amount when you know a fraction of it", "Solve problems with more than one fraction"],
  body: [
    "The bottom of a fraction tells you how many equal parts to share into. The top tells you how many of those parts to take. So to find a fraction of an amount, **divide by the bottom, then multiply by the top**.",
    { fig: bar(5, 3, "8", "40"), cap: "{3//5} of 40. One fifth is 40 ÷ 5 = 8, so three fifths is 3 × 8 = 24." },
    "Dividing first gives you the size of **one part**. Once you know that, any number of parts is easy. The bar above also shows that {2//5} of 40 is 16 and {4//5} is 32.",
    "To go **backwards**, when you know the part and want the whole, do the opposite. If {2//7} of a number is 18, then 2 parts are 18, so 1 part is 9, and the whole is 7 parts: 63.",
    "\"Reduced by {1//4}\" means a quarter is taken off, so {3//4} is left. Read carefully to see whether you want the part taken or the part left.",
    { key: "Find one part first. Then you can find anything." }],
  an: "It's a bar of chocolate. The bottom number tells you how many squares it snaps into. The top number tells you how many squares you're allowed to eat.",
  eg: { q: "Dan has £240. He spends {3//8} of it on clothes and {1//5} of it on food. How much is left?", steps: [
    ["Clothes: 240 ÷ 8 = 30, and 30 × 3 = £90", "One eighth, then three of them."],
    ["Food: 240 ÷ 5 = £48", "One fifth is just one part. Both fractions are of the whole £240."],
    ["90 + 48 = £138", "The total he spends."],
    ["240 − 138 = £102", "The question asks for what is left."]] },
  tryit: { q: "{4//9} of a number is 52. What is the number?", a: "4 parts are 52, so 1 part is 13. The whole number is 9 parts: 9 × 13 = 117." },
  mis: ["Dividing by the top and multiplying by the bottom.", "Finding {3//8} of a number when the question gives you {3//8} and wants the whole.", "Taking the second fraction from what's left when the question says it's of the original amount."],
  qs: [
    ["n", 1, 1, "Work out {1//6} of 42", 7, 0, "42 ÷ 6."],
    ["n", 2, 1, "Work out {3//4} of 60", 45, 0, "60 ÷ 4 = 15, and 15 × 3 = 45."],
    ["n", 2, 1, "Work out {5//7} of 91", 65, 0, "91 ÷ 7 = 13, and 13 × 5 = 65."],
    ["n", 2, 2, "{1//8} of a number is 7. What is the number?", 56, 0, "7 × 8."],
    ["n", 2, 2, "{3//5} of a number is 36. What is the number?", 60, 0, "36 ÷ 3 = 12, and 12 × 5 = 60."],
    ["n", 2, 2, "A £72 coat is reduced by {1//3}. What is the new price, in pounds?", 48, 0, "{1//3} of 72 is 24, and 72 − 24 = 48."],
    ["n", 3, 2, "Work out the difference between {2//3} of 45 and {3//10} of 80.", 6, 0, "30 − 24 = 6."],
    ["n", 3, 3, "There are 180 students in Year 11. {4//9} of them walk to school and {1//4} come by bus. The rest are driven. How many are driven?", 55, 0, "80 walk and 45 come by bus. 180 − 125 = 55."]] });

MG("2.5", { t: "Fractions, decimals and percentages", ref: "N10, N12, R9", mg: "FDP.php", pdf: "2-fractions-decimals-and-percentages.pdf",
  goals: ["Change between fractions, decimals and percentages", "Put a mixture of them in order", "Compare them to decide whether a claim is right"],
  body: [
    "Fractions, decimals and percentages are three ways of writing the same thing: a part of a whole. **Per cent** means \"out of 100\", so 35% is {35//100}, which is 0.35.",
    { table: [["Change", "How", "Example"], ["Decimal to percentage", "multiply by 100", "0.07 = 7%"], ["Percentage to decimal", "divide by 100", "62% = 0.62"], ["Percentage to fraction", "put it over 100 and simplify", "45% = 45/100 = 9/20"], ["Decimal to fraction", "read the place value", "0.125 = 125/1000 = 1/8"], ["Fraction to decimal", "top ÷ bottom", "5/8 = 5 ÷ 8 = 0.625"], ["Fraction to percentage", "make it out of 100, or go through a decimal", "7/20 = 35/100 = 35%"]] },
    "Some are worth knowing by heart: {1//2} = 50%, {1//4} = 25%, {3//4} = 75%, {1//5} = 20%, {1//10} = 10%, {1//8} = 12.5% and {1//3} = 33.3...%.",
    "Some fractions make decimals that never end, such as {1//3} = 0.333... We write a dot over the digit that repeats, 0.3̇. These are called **recurring** decimals.",
    "To put a mixture in order, **change them all to decimals** (or all to percentages). Then you're comparing like with like.",
    { anim: "fractionbar" },
    { key: "The decimal is the bridge. If you're stuck, go through it." }],
  an: "\"Half past three\", \"3:30\" and \"15:30\" are the same time written three ways. You choose whichever is easiest for the job. To compare them, you'd write them all the same way.",
  eg: { q: "Put these in order, smallest first: {3//5}, 58%, 0.6̇, {5//8}", steps: [
    ["{3//5} = 0.6", "3 ÷ 5."],
    ["58% = 0.58", "Divide by 100."],
    ["0.6̇ = 0.666...", "The dot means the 6 repeats, so it's a bit more than 0.6."],
    ["{5//8} = 0.625", "5 ÷ 8."],
    ["58%, {3//5}, {5//8}, 0.6̇", "Now it's easy to order them. Write them as they were in the question."]] },
  tryit: { q: "Priya says 8% is the same as 0.8. Is she right?", a: "No. 8 ÷ 100 = 0.08. 0.8 is 80%." },
  mis: ["Writing 4% as 0.4. It's 0.04.", "Writing {1//4} as 0.14 or 1.4. Divide the top by the bottom.", "Thinking 0.125 is bigger than 0.3 because it has more digits."],
  qs: [
    ["n", 1, 1, "Write 0.34 as a percentage.", 34, 0, "0.34 × 100."],
    ["n", 1, 1, "Write 6% as a decimal.", .06, 0, "6 ÷ 100."],
    ["a", 1, 1, "Write 0.7 as a fraction.", "{7//10}", "7 tenths."],
    ["a", 2, 2, "Write 36% as a fraction in its simplest form.", "{9//25}", "{36//100}, then divide the top and bottom by 4."],
    ["n", 1, 2, "Write {7//20} as a percentage.", 35, 0, "{7//20} = {35//100}."],
    ["n", 1, 2, "Write {3//8} as a decimal.", .375, 0, "3 ÷ 8."],
    ["m", 2, 2, "Which list is in order, smallest first?", "0.4, 42%, {3//7}, {9//20}", "{3//7}, 0.4, 42%, {9//20}", "42%, 0.4, {9//20}, {3//7}", "0.4, {3//7}, 42%, {9//20}", "0.4, 0.42, 0.428..., 0.45."],
    ["t", 3, 3, "Ben saves {3//16} of his wages. Amy saves 18% of hers. They earn the same amount. Who saves more? Show your working.", "3 ÷ 16 = 0.1875 (1), which is 18.75% (1). Ben saves more, because 18.75% is more than 18% (1)."]] });

MG("2.6", { t: "Simplifying algebra", ref: "A1, A3, A4", mg: "simplifyingalgebra.php", pdf: "2-simplifying-algebra.pdf",
  goals: ["Use algebra shorthand", "Collect like terms", "Multiply and divide terms"],
  body: [
    "In algebra a letter stands for a number we don't know yet. To keep it short we leave out the × sign and put the number first: 5 × a is written 5a, and a × b is ab. When a letter is multiplied by itself we use a power: a × a = a².",
    "**Like terms** have exactly the same letters and powers, such as 3x and 7x, or 2ab and 5ab. You can add and subtract them. 3x + 7x = 10x, because 3 lots of something plus 7 lots of it is 10 lots.",
    "You **can't** combine unlike terms. 3a + 4b is already as simple as it gets, and so is x² + x, because x² and x are different things.",
    "The sign belongs to the term **after** it. In 8a − 3b + 2a + b, collect the a terms (8a + 2a = 10a) and the b terms (−3b + b = −2b) to get 10a − 2b.",
    "**Multiplying and dividing** are different: you can always do them. Multiply the numbers, then the letters: 4a × 3b = 12ab, and 5x × 2x = 10x². To divide, write a fraction and cancel: 12xy ÷ 4x = 3y.",
    { key: "Adding: the letters must match. Multiplying: they don't have to." }],
  an: "3 apples and 2 bananas plus 4 apples makes 7 apples and 2 bananas. You wouldn't say \"9 apple-bananas\". Like terms are the same kind of fruit.",
  eg: { q: "Simplify 5x² + 3x − 2x² + 4 − 7x", steps: [
    ["5x² − 2x² = 3x²", "Collect the x² terms. The minus belongs to the 2x²."],
    ["+3x − 7x = −4x", "Collect the x terms. They're not the same as x²."],
    ["+4", "There's only one plain number."],
    ["3x² − 4x + 4", "Put it together. None of these are alike, so stop."]] },
  tryit: { q: "Simplify (a) 6m × 2n (b) 9p − 4q − 2p + 7q", a: "(a) 12mn. (b) 9p − 2p = 7p and −4q + 7q = 3q, so 7p + 3q." },
  mis: ["Writing 3a + 4b = 7ab.", "Writing x + x = x². It's 2x. It's x × x that makes x².", "Losing the sign in front of a term. Circle each term together with the sign before it."],
  qs: [
    ["a", 1, 1, "Simplify 7a + 2a − 4a", "5a", "7 + 2 − 4 = 5 lots of a."],
    ["a", 1, 1, "Simplify y × y × y", "y³", "Three ys multiplied."],
    ["a", 2, 1, "Simplify 4c + 6d + c − 2d", "5c + 4d", "4c + c = 5c and 6d − 2d = 4d."],
    ["a", 1, 2, "Simplify 5a × 3b", "15ab", "5 × 3 = 15, then a × b."],
    ["a", 1, 2, "Simplify 4x × 2x", "8x²", "4 × 2 = 8 and x × x = x²."],
    ["a", 1, 2, "Simplify 20pq ÷ 5p", "4q", "20 ÷ 5 = 4, and the p cancels."],
    ["a", 2, 2, "Simplify 3x² + 5x − x² − 8x", "2x² − 3x", "3x² − x² = 2x² and 5x − 8x = −3x."],
    ["m", 1, 1, "Which of these is **not** fully simplified?", "6a + 2b − a", "5a + 2b", "x² + 3x", "4xy", "6a − a can be collected to give 5a."],
    ["a", 2, 3, "A triangle has sides of 3x + 2, 2x − 5 and x + 9. Find an expression for its perimeter, in its simplest form.", "6x + 6", "3x + 2x + x = 6x and 2 − 5 + 9 = 6."]] });

MG("2.7", { t: "Writing an expression", ref: "A1, A3, A21", mg: "writing-an-expression.php", pdf: "2-writing-an-expression.pdf",
  goals: ["Turn a sentence into algebra", "Write an expression using two letters", "Know the words expression, equation and formula"],
  body: [
    "An **expression** is a bit of algebra with no equals sign, such as 3n + 5. It's a way of writing down a calculation before you know all the numbers.",
    "If you're not sure how to start, **pretend the letter is a number**. \"Sam is x years old and Lily is 4 years older.\" If Sam were 10, Lily would be 10 + 4. So she's x + 4.",
    { table: [["Words", "Expression"], ["6 more than n", "n + 6"], ["6 less than n", "n − 6"], ["6 lots of n, n sixes", "6n"], ["n shared between 6", "n/6 or n ÷ 6"], ["twice as many as n", "2n"], ["3 less than twice n", "2n − 3"]] },
    "For a total cost, multiply each price by how many, then add. a pens at 20p and b pencils at 15p cost 20a + 15b pence. The letters stand for **numbers of things**, not the things. a means \"how many pens\", not \"pens\".",
    "An **equation** has an equals sign and can be solved, such as 3n + 5 = 20. A **formula** is a rule linking different quantities, such as A = lw.",
    { key: "Swap the letter for an easy number, see what you'd do, then do the same thing with the letter." }],
  an: "An expression is like a taxi firm's price list: \"£3 plus £2 a mile\". You can write down 3 + 2m before anyone has told you how far they're going.",
  eg: { q: "Ava has n stickers. Ben has 7 more than Ava. Cara has twice as many as Ben. Write an expression for the total number of stickers.", steps: [
    ["Ava: n", "Start with what you're given."],
    ["Ben: n + 7", "7 more means add 7."],
    ["Cara: 2(n + 7)", "Twice as many as Ben. The brackets matter, because both parts of Ben's total are doubled."],
    ["n + n + 7 + 2n + 14 = 4n + 21", "Add them up and collect like terms."]] },
  tryit: { q: "Pens come in packs of 8 and pencils come in packs of 12. Mr Khan buys x packs of pens and y packs of pencils. How many items is that?", a: "8x + 12y. x and y are numbers of packs, so each one is multiplied by how many are in a pack." },
  mis: ["Writing \"5 less than n\" as 5 − n. It's n − 5.", "Writing n5 instead of 5n.", "Doubling only part of an amount: twice (n + 7) is 2n + 14, not 2n + 7."],
  qs: [
    ["a", 1, 1, "Kim has k marbles. She loses 9. Write an expression for how many she has now.", "k − 9", "Losing means subtract."],
    ["a", 1, 1, "Eggs come in boxes of 6. Write an expression for the number of eggs in b boxes.", "6b", "6 × b."],
    ["m", 1, 1, "Which of these is an expression?", "5x − 2", "5x − 2 = 13", "v = u + at", "x = 3", "An expression has no equals sign."],
    ["a", 1, 2, "£c is shared equally between 4 people. Write an expression for how much each person gets, in pounds.", ["{c//4}", "c ÷ 4"], "Sharing means divide."],
    ["a", 2, 2, "Apples cost 30p each and pears cost 45p each. Write an expression for the cost, in pence, of a apples and p pears.", "30a + 45p", "Price × how many, for each fruit."],
    ["a", 2, 2, "Theo is t years old. His mum is 3 years less than 4 times his age. Write an expression for his mum's age.", "4t − 3", "4 times his age, then take 3 off."],
    ["a", 3, 3, "A rectangle has a width of w cm. Its length is 5 cm more than its width. Write an expression for its perimeter in cm, in its simplest form.", "4w + 10", "w + w + (w + 5) + (w + 5)."],
    ["a", 3, 3, "Lena is x years old. Marc is 6 years older than Lena. Nina is three times as old as Marc. Write an expression for the total of their ages, in its simplest form.", "5x + 24", "x + (x + 6) + 3(x + 6) = x + x + 6 + 3x + 18."]] });

MG("2.8", { t: "Function machines", ref: "A7, N3", mg: "function-machines.php", pdf: "2-function-machines.pdf",
  goals: ["Find the output from an input", "Work backwards to find the input", "Use a function machine for a real rule"],
  body: [
    "A function machine takes a number in, does something to it, and sends a number out. With more than one box, do them **in order from left to right**.",
    { fig: machine(["× 3", "+ 5"]), cap: "Put in 4: 4 × 3 = 12, then 12 + 5 = 17. The output is 17." },
    "To work **backwards** from the output, go from right to left and do the **opposite** (the inverse) of each box. Adding undoes subtracting. Dividing undoes multiplying. If the output above is 29, then 29 − 5 = 24 and 24 ÷ 3 = 8, so the input was 8.",
    "With algebra it works the same way. Put x into the machine above and out comes 3x + 5. That gives you the rule as an expression.",
    "Real rules can be drawn like this too. If a taxi costs £4 plus £2 a mile, the machine is \"× 2\" then \"+ 4\". Working backwards tells you how far you can go for a certain amount of money.",
    { key: "Backwards means reverse the order and use the opposite operations." }],
  an: "To get dressed you put on your socks, then your shoes. To undo that you take off the shoes first, then the socks: opposite actions in the opposite order.",
  eg: { q: "In the machine below, the output is 9. What was the input?" + machine(["÷ 4", "− 3"]), steps: [
    ["9 + 3 = 12", "Start at the output. The last box was − 3, so add 3."],
    ["12 × 4 = 48", "The box before was ÷ 4, so multiply by 4."],
    ["Check: 48 ÷ 4 = 12, and 12 − 3 = 9", "Send your answer through forwards to make sure."]] },
  tryit: { q: "A machine multiplies by 5 and then subtracts 8. The input is the same as the output. What is the input?", a: "5x − 8 = x, so 4x = 8 and x = 2. Check: 2 × 5 − 8 = 2." },
  mis: ["Undoing the boxes in the same order instead of reversing them.", "Using the same operation when going backwards instead of the opposite one.", "Mixing up the input with the output. Read which one you've been given."],
  qs: [
    ["n", 1, 1, "The input is 6. What is the output?" + machine(["× 4", "− 7"]), 17, 0, "24 − 7 = 17."],
    ["n", 2, 1, "The output is 25. What is the input?" + machine(["× 4", "− 7"]), 8, 0, "25 + 7 = 32, and 32 ÷ 4 = 8."],
    ["n", 1, 2, "The input is −5. What is the output?" + machine(["+ 2", "× 6"]), -18, 0, "−5 + 2 = −3, and −3 × 6 = −18."],
    ["n", 2, 2, "The output is 11. What is the input?" + machine(["÷ 5", "+ 9"]), 10, 0, "11 − 9 = 2, and 2 × 5 = 10."],
    ["a", 1, 2, "The input is x. Write the output as an expression." + machine(["× 7", "+ 2"]), "7x + 2", "Multiply x by 7, then add 2."],
    ["n", 2, 2, "To change °C to °F, multiply by 1.8 and then add 32. What is 86 °F in °C?", 30, 0, "86 − 32 = 54, and 54 ÷ 1.8 = 30."],
    ["m", 1, 2, "An input of 3 gives 12 and an input of 5 gives 20. Which single machine does this?", "× 4", "+ 9", "× 5", "+ 15", "3 × 4 = 12 and 5 × 4 = 20. Adding 9 only works for the first."],
    ["n", 3, 3, "A plumber charges £35 plus £28 for each hour. A bill comes to £161. How many hours did she work?", 4.5, 0, "161 − 35 = 126, and 126 ÷ 28 = 4.5."]] });

MG("2.9", { t: "Solving one-step equations", ref: "A17, A3", mg: "solving-one-step-equations.php", pdf: "3-solving-one-step-equations.pdf",
  goals: ["Solve an equation with one operation", "Show the step you're doing to both sides", "Check your answer"],
  body: [
    "An equation says that two things are **equal**. Solving it means finding the number that makes it true. In x + 9 = 15 you can see the answer is 6, but writing out a method now will help you when the equations get harder.",
    "Whatever you do to one side you must do to the **other side too**, or it stops being equal. To get the letter by itself, do the opposite of what's been done to it.",
    { table: [["Equation", "What's been done to the letter", "Undo it", "Answer"], ["a + 7 = 20", "7 added", "subtract 7", "a = 13"], ["b − 4 = 11", "4 subtracted", "add 4", "b = 15"], ["6c = 42", "multiplied by 6", "divide by 6", "c = 7"], ["d/3 = 8", "divided by 3", "multiply by 3", "d = 24"]] },
    "Answers can be negative, fractions or decimals. If 4x = 10 then x = 2.5. There's nothing wrong with that.",
    "If the letter appears more than once, **collect it first**: y + y + y = 24 is 3y = 24, so y = 8.",
    { anim: "balance" },
    { key: "Put your answer back into the equation. If both sides match, you know you're right." }],
  an: "An equation is an old-fashioned pair of scales that balances. If you take 7 off one pan you have to take 7 off the other, or it tips.",
  eg: { q: "Solve {x//5} = 7", steps: [
    ["{x//5} × 5 = 7 × 5", "x has been divided by 5, so multiply both sides by 5."],
    ["x = 35", "The 5s on the left cancel."],
    ["Check: 35 ÷ 5 = 7", "It works."]] },
  tryit: { q: "Solve 12 = y − 5", a: "Add 5 to both sides: 17 = y, so y = 17. It doesn't matter which side the letter is on." },
  mis: ["Doing the same operation instead of the opposite: x + 9 = 15 doesn't give x = 24.", "Changing only one side.", "Subtracting to undo a multiplication: 5x = 45 isn't x = 40. 5x means 5 times x, so divide."],
  qs: [
    ["n", 1, 1, "Solve x + 14 = 31", 17, 0, "31 − 14."],
    ["n", 1, 1, "Solve p − 8 = 13", 21, 0, "13 + 8."],
    ["n", 1, 1, "Solve 9m = 72", 8, 0, "72 ÷ 9."],
    ["n", 1, 1, "Solve {k//6} = 4", 24, 0, "4 × 6."],
    ["n", 1, 2, "Solve 4t = 30", 7.5, 0, "30 ÷ 4."],
    ["n", 1, 2, "Solve w + 11 = 4", -7, 0, "4 − 11 = −7."],
    ["n", 2, 2, "Solve a + a + a + a = 52", 13, 0, "4a = 52."],
    ["n", 1, 2, "Solve 20 − x = 6", 14, 0, "What do you take from 20 to leave 6?"],
    ["n", 2, 3, "Solve {n//3} = −2.5", -7.5, 0, "−2.5 × 3."]] });

const ln = (x, y, l, d) => [x + l * Math.cos(d * Math.PI / 180), y + l * Math.sin(d * Math.PI / 180)];
const tri = (a, b) => { const A = [0, 0], B = [10, 0], t = Math.tan(a * Math.PI / 180), u = Math.tan(b * Math.PI / 180), x = 10 * u / (t + u); return [A, B, [x, x * t]]; };
MG("2.10", { t: "Angles", ref: "G1, G3, G15", mg: "angles.php", pdf: "2-angles.pdf",
  goals: ["Name, measure and draw angles", "Use angles on a line, round a point and in a triangle", "Give reasons for each step"],
  body: [
    "An angle measures how much you turn. A full turn is 360°. The names depend on the size: **acute** is less than 90°, a **right angle** is exactly 90°, **obtuse** is between 90° and 180°, and **reflex** is more than 180°.",
    "To **measure** with a protractor, put its centre on the point of the angle and its zero line along one arm. Then count up from the 0 on that arm. A protractor has two scales, so check: if the angle is obviously less than 90° and you've read 130°, you've used the wrong one.",
    { list: ["Angles on a **straight line** add up to **180°**.", "Angles **around a point** add up to **360°**.", "**Vertically opposite** angles are equal.", "Angles in a **triangle** add up to **180°**.", "Angles in a **quadrilateral** add up to **360°**.", "An **isosceles** triangle has two equal angles, opposite its two equal sides. An **equilateral** triangle has three angles of 60°."] },
    { fig: geo({ w: 300, items: [{ poly: tri(70, 70), v: ["B", "C", "A"], ticks: { 1: 1, 2: 1 } }, { ang: [tri(70, 70)[1], [0, 0], tri(70, 70)[2]], label: "70°" }, { ang: [[0, 0], [10, 0], tri(70, 70)[2]], label: "70°" }, { ang: [[0, 0], tri(70, 70)[2], [10, 0]], label: "40°" }], maxh: 260, alt: "Isosceles triangle ABC with base angles of 70 degrees and a top angle of 40 degrees" }), cap: "The small marks show that AB = AC. The equal angles are the two on the other side, BC." },
    "Letters name angles with three points. Angle ABC is the angle **at B**, the middle letter.",
    { key: "\"Give a reason\" means write the rule in words: \"angles on a straight line add up to 180°\"." }],
  an: "Turn on the spot. Once all the way round is 360°. If you turn to face backwards you've done 180°, which is why a straight line has 180° on each side.",
  eg: { q: "ABC is a straight line. BD = BC. Angle ABD is 128°. Find angle BDC." + (() => { const B = [0, 0], D = ln(0, 0, 6, 52), C = [6, 0]; return geo({ w: 320, items: [{ line: [[-6, 0], C] }, { line: [B, D], ticks: 1 }, { line: [D, C] }, { line: [B, C], ticks: 1 }, { ang: [[-6, 0], B, D], label: "128°" }, { ang: [B, D, C], label: "x" }, { pt: [-6, 0], label: "A", dot: false, dy: 18 }, { pt: B, label: "B", dot: false, dy: 18 }, { pt: C, label: "C", dot: false, dy: 18 }, { pt: D, label: "D", dot: false }], alt: "Line ABC with triangle BDC above it. Angle ABD is 128 degrees and x is at D" }); })(), steps: [
    ["Angle DBC = 180 − 128 = 52°", "Angles on a straight line add up to 180°."],
    ["180 − 52 = 128°", "Angles in a triangle add up to 180°, so this is left for the other two."],
    ["x = 128 ÷ 2 = 64°", "BD = BC, so the triangle is isosceles and the angles at D and C are equal."]] },
  tryit: { q: "Four angles meet at a point. Three of them are 85°, 110° and 72°. Find the fourth.", a: "85 + 110 + 72 = 267. 360 − 267 = 93°, because angles around a point add up to 360°." },
  mis: ["Assuming a diagram is accurate. If it says \"not drawn accurately\", don't measure it.", "Picking the wrong equal angles in an isosceles triangle. They're opposite the equal sides.", "Writing the sum as the reason. \"180 − 52\" is working. The reason has to be words."],
  qs: [
    ["n", 1, 1, "Find x." + geo({ w: 280, items: [{ line: [[-5, 0], [5, 0]] }, { line: [[0, 0], ln(0, 0, 4.5, 37)] }, { ang: [[5, 0], [0, 0], ln(0, 0, 4.5, 37)], label: "37°" }, { ang: [[-5, 0], [0, 0], ln(0, 0, 4.5, 37)], label: "x" }], alt: "A straight line with an angle of 37 degrees and x" }), 143, 0, "Angles on a straight line add up to 180°."],
    ["n", 2, 1, "Find x." + geo({ w: 260, items: [{ poly: tri(48, 65) }, { ang: [[10, 0], [0, 0], tri(48, 65)[2]], label: "48°" }, { ang: [[0, 0], [10, 0], tri(48, 65)[2]], label: "65°" }, { ang: [[0, 0], tri(48, 65)[2], [10, 0]], label: "x" }], alt: "A triangle with angles 48 degrees, 65 degrees and x" }), 67, 0, "180 − 48 − 65."],
    ["n", 2, 2, "Find x." + geo({ w: 260, items: [{ poly: tri(54, 54), ticks: { 1: 1, 2: 1 } }, { ang: [[10, 0], [0, 0], tri(54, 54)[2]], label: "54°" }, { ang: [[0, 0], tri(54, 54)[2], [10, 0]], label: "x" }], alt: "An isosceles triangle with a base angle of 54 degrees and x at the top" }), 72, 0, "The other base angle is also 54°. 180 − 108 = 72."],
    ["n", 2, 2, "Find x." + geo({ w: 260, items: [[90, 0], [0, -125], [-125, -200], [160, 90]].map(([a]) => ({ line: [[0, 0], ln(0, 0, 5, a)] })).concat([{ ang: [ln(0, 0, 5, 0), [0, 0], ln(0, 0, 5, 90)], right: true }, { ang: [ln(0, 0, 5, 90), [0, 0], ln(0, 0, 5, 160)], label: "70°" }, { ang: [ln(0, 0, 5, 160), [0, 0], ln(0, 0, 5, 235)], label: "75°" }, { ang: [ln(0, 0, 5, 235), [0, 0], ln(0, 0, 5, 360)], label: "x" }]), alt: "Four angles round a point: a right angle, 70 degrees, 75 degrees and x" }), 125, 0, "360 − 90 − 70 − 75."],
    ["m", 1, 1, "What type of angle is 215°?", "Reflex", "Obtuse", "Acute", "Right angle", "It's more than 180°."],
    ["n", 2, 2, "Three angles of a quadrilateral are 95°, 80° and 112°. What is the fourth angle, in degrees?", 73, 0, "360 − 287 = 73."],
    ["n", 2, 3, "An isosceles triangle has one angle of 100°. What size is each of the other two angles, in degrees?", 40, 0, "Two angles of 100° would be more than 180°, so the other two must be the equal ones: 80 ÷ 2."],
    ["t", 4, 3, "ABC is a straight line. Angle ABD is 115° and angle BCD is 50°. Show that triangle BCD is isosceles." + (() => { const B = [0, 0], C = [6, 0], t = Math.tan(65 * Math.PI / 180), u = Math.tan(50 * Math.PI / 180), x = 6 * u / (t + u), D = [x, x * t]; return geo({ w: 320, items: [{ line: [[-5, 0], C] }, { line: [B, D] }, { line: [D, C] }, { ang: [[-5, 0], B, D], label: "115°" }, { ang: [B, C, D], label: "50°" }, { pt: [-5, 0], label: "A", dot: false, dy: 18 }, { pt: B, label: "B", dot: false, dy: 18 }, { pt: C, label: "C", dot: false, dy: 18 }, { pt: D, label: "D", dot: false }], alt: "Line ABC with triangle BCD above it. Angle ABD is 115 degrees and angle BCD is 50 degrees" }); })(), "Angle DBC = 180 − 115 = 65° (1), because angles on a straight line add up to 180° (1). Angle BDC = 180 − 65 − 50 = 65° (1). Two angles are equal, so the triangle is isosceles (1)."]] });

MG("2.11", { t: "Area and perimeter", ref: "G14, G16, G17", mg: "area-perimeter.php", pdf: "2-area-and-perimeter.pdf",
  goals: ["Find the perimeter of a shape with straight sides", "Find the area of a rectangle, triangle, parallelogram and trapezium", "Work backwards from an area"],
  body: [
    "**Perimeter** is the distance all the way round the outside. It's a length, so the units are cm or m. **Area** is how much flat space there is inside. It's measured in squares, so the units are cm² or m².",
    { table: [["Shape", "Area"], ["Rectangle", "length × width"], ["Triangle", "½ × base × height"], ["Parallelogram", "base × height"], ["Trapezium", "½ × (a + b) × height"]] },
    "These formulas are connected. Cut the slanted end off a parallelogram and slide it to the other side, and you get a rectangle. Two identical triangles make a parallelogram, which is why a triangle is **half** of base × height. In a trapezium, a and b are the two **parallel** sides.",
    { fig: geo({ w: 330, items: [{ poly: [[0, 0], [10, 0], [7.5, 4], [2, 4]], s: ["10 cm", "", "5.5 cm", ""], fill: true }, { line: [[2, 0], [2, 4]], dash: true, label: "4 cm" }, { ang: [[2, 4], [2, 0], [10, 0]], right: true }], alt: "A trapezium with parallel sides 10 cm and 5.5 cm and a height of 4 cm" }), cap: "½ × (10 + 5.5) × 4 = 31 cm²." },
    "The height must be the **perpendicular height**: straight up, at right angles to the base. A slanted side is there for the perimeter, or to trip you up.",
    "To work backwards, put what you know into the formula and undo it. A triangle with area 30 cm² and base 12 cm: ½ × 12 × h = 30, so 6h = 30 and h = 5 cm.",
    { key: "Perimeter: walk round the edge. Area: carpet the floor." }],
  an: "To put a fence round a field you need the perimeter. To cover it with grass seed you need the area. Two fields can take the same length of fence but different amounts of seed.",
  eg: { q: "A square has an area of 49 cm². A rectangle 9 cm long has the same perimeter as the square. Find the area of the rectangle.", steps: [
    ["Side of square = √49 = 7 cm", "The area of a square is side × side."],
    ["Perimeter = 4 × 7 = 28 cm", "Four equal sides."],
    ["Width = 28 ÷ 2 − 9 = 5 cm", "Half the perimeter of a rectangle is one length plus one width."],
    ["Area = 9 × 5 = 45 cm²", "Same perimeter as the square, but a smaller area."]] },
  tryit: { q: "A trapezium has parallel sides of 6 m and 11 m. Its area is 51 m². Find its height.", a: "½ × (6 + 11) × h = 51, so 8.5h = 51 and h = 6 m." },
  mis: ["Forgetting the ½ for a triangle or trapezium.", "Using the slanted side instead of the perpendicular height.", "Missing out sides that aren't labelled when you find a perimeter. Work them out first."],
  qs: [
    ["n", 2, 1, "Find the area of this triangle, in cm²." + geo({ w: 300, items: [{ poly: [[0, 0], [14, 0], [5, 6]], s: ["14 cm", "", ""] }, { line: [[5, 0], [5, 6]], dash: true, label: "6 cm" }, { ang: [[5, 6], [5, 0], [14, 0]], right: true }], alt: "A triangle with base 14 cm and height 6 cm" }), 42, 0, "½ × 14 × 6."],
    ["n", 2, 1, "Find the area of this parallelogram, in cm²." + geo({ w: 320, items: [{ poly: [[0, 0], [9, 0], [12, 4], [3, 4]], s: ["9 cm", "5 cm", "", ""] }, { line: [[3, 0], [3, 4]], dash: true, label: "4 cm" }, { ang: [[3, 4], [3, 0], [9, 0]], right: true }], alt: "A parallelogram with base 9 cm, sloping side 5 cm and height 4 cm" }), 36, 0, "9 × 4. The 5 cm side isn't the height."],
    ["n", 2, 2, "Find the area of this trapezium, in cm²." + geo({ w: 320, items: [{ poly: [[0, 0], [12, 0], [8, 5], [0, 5]], s: ["12 cm", "", "8 cm", "5 cm"] }, { ang: [[12, 0], [0, 0], [0, 5]], right: true }, { ang: [[0, 0], [0, 5], [8, 5]], right: true }], alt: "A trapezium with parallel sides 12 cm and 8 cm and a height of 5 cm" }), 50, 0, "½ × (12 + 8) × 5."],
    ["n", 2, 2, "A square has an area of 81 cm². What is its perimeter, in cm?", 36, 0, "Each side is 9 cm, and 4 × 9 = 36."],
    ["n", 3, 2, "Find the perimeter of this shape, in cm." + geo({ w: 320, items: [{ poly: [[0, 0], [11, 0], [11, 3], [5, 3], [5, 8], [0, 8]], s: ["11 cm", "3 cm", "", "", "5 cm", "8 cm"] }], alt: "An L-shape with sides 11 cm, 3 cm, unknown, unknown, 5 cm and 8 cm" }), 38, 0, "The missing sides are 11 − 5 = 6 and 8 − 3 = 5. Total 11 + 3 + 6 + 5 + 5 + 8 = 38."],
    ["n", 2, 2, "A triangle has an area of 45 cm² and a base of 15 cm. What is its height, in cm?", 6, 0, "½ × 15 × h = 45, so h = 45 ÷ 7.5."],
    ["n", 2, 3, "A trapezium has parallel sides of 7 cm and 13 cm and an area of 80 cm². What is its height, in cm?", 8, 0, "½ × 20 × h = 80, so 10h = 80."],
    ["n", 3, 3, "A rectangle has a perimeter of 48 cm. Its length is 3 times its width. What is its area, in cm²?", 108, 0, "Width + length = 24, so the width is 6 and the length is 18. 6 × 18 = 108."]] });

MG("2.12", { t: "Probability and the probability scale", ref: "P1, P3, P4", mg: "probability.php", pdf: "2-writing-probability-and-the-probability-scale.pdf",
  goals: ["Place an event on the scale from 0 to 1", "Write a probability as a fraction", "Find the probability that something doesn't happen"],
  body: [
    "Probability measures how likely something is, on a scale from **0** (impossible) to **1** (certain). It can be a fraction, a decimal or a percentage. It can never be more than 1 or less than 0.",
    { fig: nline({ from: 0, to: 1, step: .25, marks: [[0, "dot", "impossible"], [.5, "dot", "even chance"], [1, "dot", "certain"]], w: 380 }), cap: "An even chance, such as getting heads, sits exactly half way." },
    "When every outcome is equally likely, count: **how many you want, over how many there are**. A bag has 3 red, 5 blue and 2 green counters. P(blue) = {5//10} = {1//2}. P(green) = {2//10} = {1//5}. P(yellow) = 0. The letter P is short for \"the probability of\".",
    "Something must happen, so the probabilities of all the outcomes **add up to 1**. That means P(not blue) = 1 − P(blue). If the chance of rain is 0.35, the chance of no rain is 0.65.",
    { key: "P(it doesn't happen) = 1 − P(it does)." }],
  an: "Imagine cutting one cake between everything that could happen. Likely things get a bigger slice. All the slices together always make exactly one cake.",
  eg: { q: "A box has 24 chocolates. 9 are milk, 7 are dark and the rest are white. One is taken at random. Find the probability that it's (a) white (b) not milk.", steps: [
    ["White: 24 − 9 − 7 = 8", "Find the missing number first."],
    ["(a) {8//24} = {1//3}", "8 out of the 24 are white."],
    ["(b) 24 − 9 = 15 aren't milk", "Or use 1 − {9//24}."],
    ["{15//24} = {5//8}", "Simplify by dividing the top and bottom by 3."]] },
  tryit: { q: "The probability that a bus is late is 0.18. What is the probability that it isn't late?", a: "1 − 0.18 = 0.82." },
  mis: ["Writing a probability as a ratio or as \"3 in 10\". Use a fraction, decimal or percentage.", "Putting the part over the other part. With 3 red and 5 blue, P(red) is {3//8}, not {3//5}.", "Saying 1 − 0.18 = 0.92."],
  qs: [
    ["a", 1, 1, "A bag has 4 red, 6 blue and 5 green counters. One is taken at random. What is the probability that it's green? Give your answer in its simplest form.", "{1//3}", "{5//15} = {1//3}."],
    ["n", 1, 1, "The probability of winning a game is 0.37. What is the probability of not winning?", .63, 0, "1 − 0.37."],
    ["m", 1, 1, "Where on the probability scale does \"rolling a number less than 7 on an ordinary dice\" go?", "1", "0", "{1//2}", "{6//7}", "Every number is less than 7, so it's certain."],
    ["a", 1, 2, "A fair spinner has 8 equal sections numbered 1 to 8. What is the probability of getting a prime number? Give your answer in its simplest form.", "{1//2}", "2, 3, 5 and 7 are prime. {4//8} = {1//2}."],
    ["a", 2, 2, "There are 20 pens in a pot. 8 are red, 3 are black and the rest are blue. One is taken at random. What is the probability that it's blue?", "{9//20}", "20 − 8 − 3 = 9."],
    ["n", 2, 2, "A spinner can land on A, B, C or D. P(A) = 0.2, P(B) = 0.35 and P(C) = 0.15. What is P(D)?", .3, 0, "1 − 0.7 = 0.3."],
    ["m", 1, 1, "Which of these can't be a probability?", "{7//5}", "0", "0.99", "3%", "{7//5} is more than 1."],
    ["n", 2, 3, "A bag has only red and yellow counters. P(red) = {3//7}. There are 12 red counters. How many are yellow?", 16, 0, "12 is 3 parts, so 1 part is 4. Yellow is 4 parts: 16."]] });

const poly = (mids, fr, x, y, xl) => graph({ x, y, h: 230, w: 330, xl, yl: "Frequency", pts: mids.map((m, i) => [m, fr[i]]), lines: mids.slice(1).map((m, i) => [mids[i], fr[i], m, fr[i + 1], "gc"]), alt: "Frequency polygon", sub: 1 });
MG("2.13", { t: "Frequency polygons", ref: "S2", mg: "frequency-polygons.php", pdf: "2-frequency-polygons.pdf", no: ["igcse_ed", "cie"],
  goals: ["Find the midpoint of a group", "Draw a frequency polygon from a grouped table", "Compare two frequency polygons"],
  body: [
    "When data is in groups, such as 10 to 20 minutes, you don't know the exact values. A frequency polygon uses the **middle of each group** to stand for everything in it.",
    "To find a midpoint, add the two ends of the group and halve. For 10 < t ≤ 20 it's (10 + 20) ÷ 2 = 15.",
    { table: [["Time, t (minutes)", "Frequency", "Midpoint"], ["0 < t ≤ 10", "4", "5"], ["10 < t ≤ 20", "11", "15"], ["20 < t ≤ 30", "8", "25"], ["30 < t ≤ 40", "2", "35"]] },
    { fig: poly([5, 15, 25, 35], [4, 11, 8, 2], [0, 40, 10], [0, 12, 2], "Time (minutes)"), cap: "Plot midpoint against frequency, then join the points with a ruler." },
    "**Use straight lines**, not a curve. Don't join the last point back to the first, and don't carry the line on past the first or last point.",
    "Frequency polygons are handy for **comparing** two sets of data on the same axes. Look at where each one peaks and how spread out it is.",
    { key: "Midpoint across, frequency up, ruler between." }],
  an: "If someone tells you a friend will arrive \"between 10 and 20 past\", your best single guess is quarter past. The midpoint is that best guess for everyone in the group.",
  eg: { q: "The table shows the heights of some plants. What points would you plot for a frequency polygon?" + tab([["Height, h (cm)", "Frequency"], ["20 < h ≤ 25", "6"], ["25 < h ≤ 30", "13"], ["30 < h ≤ 35", "9"]]), steps: [
    ["(20 + 25) ÷ 2 = 22.5", "Find the middle of the first group."],
    ["27.5 and 32.5", "The groups are all 5 wide, so add 5 each time."],
    ["(22.5, 6), (27.5, 13), (32.5, 9)", "The midpoint goes across and the frequency goes up."],
    ["Join them with straight lines", "Use a ruler, from the first point to the last."]] },
  tryit: { q: "A group is 1.5 < w ≤ 2.5 and its frequency is 7. What point do you plot?", a: "The midpoint is (1.5 + 2.5) ÷ 2 = 2, so plot (2, 7)." },
  mis: ["Plotting at the end of the group instead of the middle. That's for cumulative frequency.", "Drawing a smooth curve.", "Joining the last point back to the first."],
  qs: [
    ["n", 1, 1, "What is the midpoint of the group 40 < x ≤ 60?", 50, 0, "(40 + 60) ÷ 2."],
    ["n", 1, 2, "What is the midpoint of the group 1.2 < x ≤ 1.6?", 1.4, 0, "(1.2 + 1.6) ÷ 2."],
    ["n", 1, 1, "The frequency polygon shows the times taken by some runners. How many runners were in the group 20 < t ≤ 30?" + poly([5, 15, 25, 35], [3, 7, 10, 6], [0, 40, 10], [0, 12, 2], "Time, t (minutes)"), 10, 0, "The midpoint of that group is 25. Read up to the point."],
    ["n", 2, 2, "The frequency polygon shows the times taken by some runners. How many runners were there altogether?" + poly([5, 15, 25, 35], [3, 7, 10, 6], [0, 40, 10], [0, 12, 2], "Time, t (minutes)"), 26, 0, "3 + 7 + 10 + 6."],
    ["m", 1, 2, "How should the points on a frequency polygon be joined?", "With straight lines", "With a smooth curve", "With a line of best fit", "They shouldn't be joined", "Use a ruler from each point to the next."],
    ["t", 2, 2, "Tom draws a frequency polygon for the groups 0 to 10, 10 to 20 and 20 to 30. He plots his points at 10, 20 and 30 and joins the last point to the first. Write down two mistakes he has made.", "He should plot at the midpoints 5, 15 and 25 (1). He shouldn't join the last point to the first (1)."],
    ["t", 3, 3, "Two frequency polygons show how long customers wait in two shops. Shop A peaks at 4 minutes and goes from 2 to 6. Shop B peaks at 9 minutes and goes from 1 to 17. Compare the waiting times.", "People usually wait longer in Shop B, because its peak is at 9 minutes instead of 4 (1). Waiting times in Shop B vary more (1), because its polygon is more spread out: 1 to 17 minutes instead of 2 to 6 (1)."]] });

MG("2.14", { t: "Mean, median, mode and range", ref: "S4", mg: "averages.php", pdf: "2-averages.pdf",
  goals: ["Find the mean, median, mode and range of a list", "Use the mean to find a missing number", "Choose the best average to use"],
  body: [
    "An average is one number that stands for a whole list. There are three kinds, and the range tells you how spread out the numbers are.",
    { list: ["**Mode:** the most common value. There can be more than one, or none.", "**Median:** the middle value once the list is **in order**.", "**Mean:** add everything up and divide by how many there are.", "**Range:** biggest − smallest. This isn't an average. It measures spread."] },
    "For 4, 9, 2, 7, 4, 10: in order, 2, 4, 4, 7, 9, 10. The mode is 4. There are six numbers, so the middle is between the third and fourth: (4 + 7) ÷ 2 = 5.5. The mean is 36 ÷ 6 = 6. The range is 10 − 2 = 8.",
    "Many exam questions run backwards from the mean. The trick is that **total = mean × how many**. If 5 numbers have a mean of 8, they add up to 40, even if you don't know what they are.",
    "Which average is best? One very large or very small value pulls the **mean** a long way but hardly moves the **median**. That's why house prices are usually given as a median.",
    { anim: "averages" },
    { key: "For missing-number questions, find the totals first." }],
  an: "The mean is what everyone would get if you put all the money in a pile and shared it out equally. The median is the person standing in the middle of a line sorted by height.",
  eg: { q: "Six numbers have a mean of 9. Five of them are 4, 7, 11, 12 and 6. Find the sixth.", steps: [
    ["Total of all six = 6 × 9 = 54", "The mean is total ÷ number, so total = mean × number."],
    ["4 + 7 + 11 + 12 + 6 = 40", "Add the ones you know."],
    ["54 − 40 = 14", "The difference is the missing number."]] },
  tryit: { q: "The mean of 8 test scores is 15. Another student scores 24. What is the new mean?", a: "The old total is 8 × 15 = 120. The new total is 144, and there are now 9 scores. 144 ÷ 9 = 16." },
  mis: ["Finding the median without putting the list in order.", "Averaging two means. If the groups are different sizes you have to go back to the totals.", "Writing the range as \"3 to 12\". It's one number: 9."],
  qs: [
    ["n", 1, 1, "Find the mode: 5, 8, 3, 8, 6, 5, 8", 8, 0, "8 appears three times."],
    ["n", 2, 1, "Find the median: 12, 5, 9, 15, 3, 7, 10", 9, 0, "In order: 3, 5, 7, 9, 10, 12, 15. The 4th is the middle."],
    ["n", 2, 1, "Find the mean: 6, 11, 4, 9, 10", 8, 0, "40 ÷ 5."],
    ["n", 1, 1, "Find the range: −3, 8, 2, −7, 5", 15, 0, "8 − −7 = 15."],
    ["n", 2, 2, "Find the median: 14, 6, 9, 11, 20, 8", 10, 0, "In order: 6, 8, 9, 11, 14, 20. The middle is (9 + 11) ÷ 2."],
    ["n", 2, 2, "Four numbers have a mean of 7. Three of them are 3, 8 and 12. What is the fourth?", 5, 0, "28 − 23 = 5."],
    ["n", 3, 3, "The mean height of 10 girls is 160 cm. The mean height of 15 boys is 170 cm. What is the mean height of all 25 students, in cm?", 166, 0, "1600 + 2550 = 4150, and 4150 ÷ 25 = 166."],
    ["t", 3, 3, "Five workers earn £22 000, £23 000, £23 500, £24 000 and £90 000. Which average, the mean or the median, describes their pay better? Explain why.", "The median is £23 500 and the mean is £36 500 (1). The median is better (1), because the £90 000 is much bigger than the rest and pulls the mean up (1)."]] });

MG("2.15", { t: "Bar charts", ref: "S2", mg: "bar-charts.php", pdf: "2-bar-charts.pdf",
  goals: ["Read a bar chart and a dual bar chart", "Draw one correctly from a table", "Spot mistakes in a chart"],
  body: [
    "In a bar chart the **height** of each bar shows the frequency, which means how many. Check the scale on the side before you read anything: the lines might go up in 2s, 5s or 10s.",
    { fig: bars({ labels: ["Football", "Tennis", "Swimming", "Dance"], series: [[14, 6, 9, 4], [8, 7, 10, 13]], max: 16, step: 2, names: ["Year 10", "Year 11"], alt: "Dual bar chart of favourite activities for Year 10 and Year 11" }), cap: "A dual bar chart puts two groups side by side so you can compare them." },
    "A **dual** (or comparative) bar chart needs a **key** to show which bar is which. From this one you can see that football is more popular in Year 10 and dance is more popular in Year 11.",
    "When you draw one, you need: a scale that goes up in equal steps **from 0**, bars of **equal width** with **equal gaps**, and labels on both axes. Each of those can be worth a mark.",
    "The **mode** is the category with the tallest bar. To find a **total**, read every bar and add them up.",
    { key: "Equal widths, equal gaps, a scale starting at 0, and labels." }],
  an: "It's a race seen from the side. You can tell who's in front straight away, without reading a single number. That's what a chart is for.",
  eg: { q: "Use the bar chart above. How many more Year 11 students than Year 10 students answered the survey?", steps: [
    ["Year 10: 14 + 6 + 9 + 4 = 33", "Read each Year 10 bar. 9 is half way between 8 and 10."],
    ["Year 11: 8 + 7 + 10 + 13 = 38", "Do the same for Year 11."],
    ["38 − 33 = 5 more", "\"How many more\" means subtract."]] },
  tryit: { q: "A chart's frequency axis is marked 0, 5, 10, 20, 25. What's wrong, and why does it matter?", a: "15 is missing, so the scale doesn't go up in equal steps. Bars above 10 would look shorter than they should be compared with the others." },
  mis: ["Assuming every line on the scale is worth 1.", "Forgetting the key on a dual bar chart.", "Mixing up the most popular category (the mode) with its frequency."],
  qs: [
    ["n", 1, 1, "The bar chart shows goals scored by a team. How many goals were scored in March?" + bars({ labels: ["Jan", "Feb", "Mar", "Apr"], series: [[6, 9, 11, 4]], max: 12, step: 2, yl: "Goals" }), 11, 0, "Half way between 10 and 12."],
    ["n", 2, 1, "The bar chart shows goals scored by a team. How many goals were scored altogether?" + bars({ labels: ["Jan", "Feb", "Mar", "Apr"], series: [[6, 9, 11, 4]], max: 12, step: 2, yl: "Goals" }), 30, 0, "6 + 9 + 11 + 4."],
    ["n", 2, 2, "The bar chart shows the distances two friends ran. How much further did Ola run than Ravi over the three days, in km?" + bars({ labels: ["Mon", "Tue", "Wed"], series: [[5, 8, 6], [4, 3, 7]], max: 10, step: 2, yl: "Distance (km)", names: ["Ola", "Ravi"] }), 5, 0, "Ola ran 19 km and Ravi ran 14 km."],
    ["m", 1, 1, "What does a dual bar chart need that an ordinary one doesn't?", "A key", "A title", "Labels on the axes", "A scale", "The key shows which bar belongs to which group."],
    ["n", 2, 2, "The chart shows how many goals were scored in each match. How many matches were played?" + bars({ labels: ["0", "1", "2", "3", "4"], series: [[3, 5, 7, 4, 1]], max: 8, step: 2, yl: "Matches", xl: "Goals in the match" }), 20, 0, "3 + 5 + 7 + 4 + 1."],
    ["n", 2, 3, "The chart shows how many goals were scored in each match. How many goals were scored altogether?" + bars({ labels: ["0", "1", "2", "3", "4"], series: [[3, 5, 7, 4, 1]], max: 8, step: 2, yl: "Matches", xl: "Goals in the match" }), 35, 0, "0 × 3 + 1 × 5 + 2 × 7 + 3 × 4 + 4 × 1 = 35."],
    ["t", 3, 2, "Jo draws a bar chart. The scale goes 10, 20, 30, 50. The bars have different widths. There is no label on the frequency axis. Write down three things she should change.", "The scale should start at 0 or go up in equal steps, as 40 is missing (1). The bars should all be the same width (1). The frequency axis needs a label (1)."]] });

const SL = stem([["1", "2 5 8"], ["2", "0 3 3 7 9"], ["3", "1 4 6"], ["4", "0 5"]], "2 | 3 means 23 minutes");
MG("2.16", { t: "Stem and leaf diagrams", ref: "S2, S4", mg: "stem-and-leaf.php", pdf: "2-stem-and-leaf-diagrams.pdf", no: ["igcse_ed"],
  goals: ["Read a stem and leaf diagram", "Draw an ordered one with a key", "Use it to find the median and range"],
  body: [
    "A stem and leaf diagram sorts data into order but, unlike a bar chart, **keeps every number**. Each number is split in two. For two-digit numbers the **stem** is the tens and the **leaf** is the ones.",
    { fig: SL, cap: "Times taken by 13 students. The first row is 12, 15 and 18." },
    "The leaves go **in order**, smallest next to the stem, and are evenly spaced so you can see the shape. Repeated values are written every time: there are two 23s here.",
    "You always need a **key**, because 2 | 3 could mean 23, 2.3 or 230. There's a mark for it.",
    "Since the data is already in order, the **median** is easy: with n values it's the {n + 1//2}th one. Here (13 + 1) ÷ 2 = 7, and the 7th value is 27 minutes. The **range** is the last value minus the first: 45 − 12 = 33.",
    { key: "Draw it roughly first, then copy it out in order. Count the leaves at the end." }],
  an: "It's like a street of houses. The stem is the street name and the leaves are the house numbers. Everyone on the same street lives in the same row.",
  eg: { q: "Draw an ordered stem and leaf diagram for these weights in grams: 4.3, 5.1, 3.8, 4.7, 5.6, 4.3, 3.5, 6.0", steps: [
    ["Stems: 3, 4, 5, 6", "These are decimals, so the whole number is the stem and the tenths digit is the leaf."],
    ["3 | 8 5     4 | 3 7 3     5 | 1 6     6 | 0", "First put them in as they come."],
    ["3 | 5 8     4 | 3 3 7     5 | 1 6     6 | 0", "Now put each row in order. 6.0 still needs its 0."],
    ["Key: 4 | 3 means 4.3 g", "Add a key. Count the leaves: 8, which matches the list."]] },
  tryit: { q: "Use the diagram of 13 times above. What fraction of the students took more than half an hour?", a: "31, 34, 36, 40 and 45 are more than 30, so {5//13}." },
  mis: ["Leaving out the key.", "Not putting the leaves in order.", "Giving the median as just the leaf. If the middle leaf is 7 in the row with stem 2, the median is 27."],
  qs: [
    ["n", 1, 1, "The diagram shows some ages. What is the range?" + stem([["2", "1 4 4 8"], ["3", "0 5 7"], ["4", "2 6 9"], ["5", "3"]], "2 | 1 means 21 years"), 32, 0, "53 − 21."],
    ["n", 2, 2, "The diagram shows some ages. What is the median?" + stem([["2", "1 4 4 8"], ["3", "0 5 7"], ["4", "2 6 9"], ["5", "3"]], "2 | 1 means 21 years"), 35, 0, "There are 11 values, so the median is the 6th: 35."],
    ["a", 2, 2, "The diagram shows some ages. One person is chosen at random. What is the probability that they're over 40?" + stem([["2", "1 4 4 8"], ["3", "0 5 7"], ["4", "2 6 9"], ["5", "3"]], "2 | 1 means 21 years"), "{4//11}", "42, 46, 49 and 53."],
    ["m", 1, 1, "The key says 7 | 2 means 7.2 kg. What does 6 | 0 mean?", "6.0 kg", "60 kg", "0.6 kg", "6.2 kg", "The stem is whole kilograms and the leaf is tenths."],
    ["n", 2, 3, "The diagram shows some test marks. What is the median?" + stem([["4", "3 8"], ["5", "1 6 6 9"], ["6", "2 5"]], "4 | 3 means 43 marks"), 56, 0, "There are 8 values. The 4th and 5th are both 56."],
    ["t", 3, 2, "Draw an ordered stem and leaf diagram for: 34, 27, 41, 30, 25, 38, 27, 45, 33", "2 | 5 7 7, 3 | 0 3 4 8, 4 | 1 5: correct rows (1) with the leaves in order (1). A key, such as 2 | 5 means 25 (1)."],
    ["t", 2, 3, "A stem and leaf diagram shows 15 values. Max says, \"The median is the 7th value.\" Is he right? Explain.", "No (1). (15 + 1) ÷ 2 = 8, so it's the 8th value, with 7 on each side of it (1)."]] });

MG("2.17", { t: "Pie charts", ref: "S2", mg: "pie-charts.php", pdf: "3-pie-charts.pdf",
  goals: ["Work out the angles for a pie chart", "Read frequencies from a pie chart", "Know what a pie chart can and can't tell you"],
  body: [
    "A pie chart shows how a whole is **shared out**. The full circle is 360°, so the job is to share 360° fairly between all the people or things.",
    "First **add up the frequencies**. Then divide 360 by the total to find the angle for **one person**. Then multiply by each frequency.",
    { table: [["Drink", "Frequency", "Angle"], ["Tea", "12", "12 × 9° = 108°"], ["Coffee", "15", "15 × 9° = 135°"], ["Juice", "8", "8 × 9° = 72°"], ["Water", "5", "5 × 9° = 45°"], ["Total", "40", "360°"]] },
    { fig: pie([["Tea", 108, "108°"], ["Coffee", 135, "135°"], ["Juice", 72, "72°"], ["Water", 45, "45°"]], "Pie chart of drinks: tea 108 degrees, coffee 135, juice 72, water 45"), cap: "360 ÷ 40 = 9, so each person gets 9°." },
    "To draw it, start with a line from the centre to the top, measure the first angle from there, then measure each new angle from the line you've just drawn. Label every sector.",
    "To **read** one, go the other way: the fraction of the circle is the fraction of the people. A 90° sector is {90//360} = {1//4} of them.",
    "A pie chart shows **proportions, not amounts**. Two pie charts with the same angle for football could stand for 10 people and 1000 people. You can't compare numbers unless you know the totals.",
    { key: "360 ÷ total gives the degrees for one. Check that your angles add up to 360." }],
  an: "Sharing a pizza fairly between 40 people gives each person a 9° sliver. Then all the tea drinkers sit together, so their slivers join up into one big slice.",
  eg: { q: "In a pie chart, 150° stands for the 30 students who chose Spanish. The sector for French is 95°, and the rest is German. How many students chose German?", steps: [
    ["German angle: 360 − 150 − 95 = 115°", "The angles add up to 360°."],
    ["1 student = 150 ÷ 30 = 5°", "Use the sector where you know both the angle and the number."],
    ["115 ÷ 5 = 23 students", "See how many 5s fit into 115."]] },
  tryit: { q: "30 people were asked about pets. 11 have a dog. What angle should the dog sector be?", a: "360 ÷ 30 = 12° for each person. 11 × 12 = 132°." },
  mis: ["Using the frequency as the angle.", "Saying more people like football in Chart A because its sector is bigger, when you don't know the totals.", "Measuring every angle from the starting line instead of from the last line you drew."],
  qs: [
    ["n", 2, 1, "60 people are shown on a pie chart. 13 of them chose red. What is the angle for red, in degrees?", 78, 0, "360 ÷ 60 = 6, and 13 × 6 = 78."],
    ["n", 2, 2, "A sector of a pie chart has an angle of 80°. The chart shows 90 people. How many people does the sector stand for?", 20, 0, "{80//360} × 90 = 20."],
    ["n", 2, 2, "In this pie chart, 18 people chose cycling. How many people were asked altogether?" + pie([["Cycling", 90, "90°"], ["Running", 150, "150°"], ["Gym", 120, "120°"]], "Pie chart: cycling 90 degrees, running 150, gym 120"), 72, 0, "90° is a quarter of the circle, so 18 × 4."],
    ["n", 2, 2, "In this pie chart, 18 people chose cycling. How many chose running?" + pie([["Cycling", 90, "90°"], ["Running", 150, "150°"], ["Gym", 120, "120°"]], "Pie chart: cycling 90 degrees, running 150, gym 120"), 30, 0, "1 person is 90 ÷ 18 = 5°, and 150 ÷ 5 = 30."],
    ["a", 1, 2, "What fraction of the people chose the gym? Give your answer in its simplest form." + pie([["Cycling", 90, "90°"], ["Running", 150, "150°"], ["Gym", 120, "120°"]], "Pie chart: cycling 90 degrees, running 150, gym 120"), "{1//3}", "{120//360}."],
    ["t", 4, 2, "24 people chose a sandwich: 9 cheese, 7 tuna, 6 egg and 2 ham. Work out the angle for each one on a pie chart.", "360 ÷ 24 = 15° each (1). Cheese 135° and tuna 105° (1). Egg 90° and ham 30° (1). They add up to 360° (1)."],
    ["t", 2, 3, "In School A's pie chart the sector for \"walk\" is 120°. In School B's it's 90°. Eve says, \"More students walk at School A.\" Is she right? Explain.", "We can't tell (1). The angles show proportions, and we don't know how many students there are at each school (1)."]] });
})();
