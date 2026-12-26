/* GCSE Maths, Grade 1: lessons 1.1 to 1.13 */
(function(){
const { geo, graph, pict, nline, tab, sum } = MD, R = (x, d = 2) => +x.toFixed(d);

MG("1.1", { t: "Addition and subtraction", ref: "N2", mg: "addition-and-subtraction.php", pdf: "1-addition-and-subtraction.pdf",
  goals: ["Add and subtract whole numbers in columns", "Add and subtract decimals and money", "Do a calculation that mixes adding and subtracting"],
  body: [
    "Column addition works because we only ever add things of the same size: ones with ones, tens with tens, tenths with tenths. So the first job, every time, is to **line up the place values**. If there is a decimal point, line up the points and everything else falls into place.",
    { fig: sum(["  4 7 6 8", "+   5 5 4"], "5 3 2 2", ""), cap: "8 + 4 = 12, so write 2 and carry 1. Then 6 + 5 + 1 = 12, and so on." },
    "Start on the **right**. When a column adds to 10 or more, you write the ones digit and carry the ten to the next column, because ten ones make one ten.",
    "For subtraction, the bigger number goes on top. If the top digit is too small, **exchange**: take 1 from the next column to the left, which is worth 10 in the column you're in. If that column is a zero, go further left first.",
    { fig: sum(["  6 3 . 4 0", "− 2 7 . 8 5"], "3 5 . 5 5", ""), cap: "63.4 has no hundredths, so write 63.40 to fill the gap." },
    "A whole number has an invisible point at the end: 45 is the same as 45.00. Write the zeros in before you subtract a decimal from it.",
    { key: "Line up the decimal points and fill the gaps with zeros." }],
  an: "Exchanging is like paying with a £10 note when you only have notes and need coins. You swap one note for ten £1 coins. You still have the same money, but now you can hand over the coins.",
  eg: { q: "Work out 30 − 12.46 + 5.7", steps: [
    ["30.00 − 12.46 = 17.54", "Adding and subtracting have the same importance, so work from left to right. Write 30 as 30.00 so there are digits to subtract from."],
    ["17.54 + 5.70 = 23.24", "Now add 5.7. Write it as 5.70 so the tenths sit under the tenths."],
    ["Check: 30 − 12 + 6 = 24", "Rounding gives about 24, so 23.24 is sensible."]] },
  tryit: { q: "Work out 82.1 − 45.36", a: "82.10 − 45.36 = 36.74. The most common slip is leaving the hundredths column with nothing in it and just writing 6." },
  mis: ["Lining numbers up on the right when they have different numbers of decimal places. 24.5 + 3.62 is 28.12, not 6.07.", "Taking the smaller digit from the bigger one, whichever is on top. In 52 − 27 the ones are 2 − 7, not 7 − 2.", "Doing the adding first in 30 − 12 + 5. Go left to right: 18 + 5 = 23."],
  qs: [
    ["n", 2, 1, "Work out 386 + 57", 386 + 57, 0, "6 + 7 = 13, carry 1. 8 + 5 + 1 = 14, carry 1. 3 + 1 = 4."],
    ["n", 2, 1, "Work out 3420 − 716", 3420 - 716, 0, "Exchange a ten for the ones column and a thousand for the hundreds column."],
    ["n", 2, 2, "Work out 47.35 + 8.9", R(47.35 + 8.9), 0, "Write 8.9 as 8.90 and line up the points."],
    ["n", 2, 2, "Work out 71 − 26.4", R(71 - 26.4), 0, "71.0 − 26.4."],
    ["n", 2, 2, "Aisha pays for a £13.65 book with a £20 note. How much change should she get, in pounds?", R(20 - 13.65), 0, "20.00 − 13.65 = £6.35."],
    ["n", 2, 2, "Work out 2045 + 318 + 96", 2045 + 318 + 96, 0, "Add all three in one column sum, or two at a time."],
    ["n", 2, 3, "Work out 90 − 23.8 − 14.65", R(90 - 23.8 - 14.65), 0, "90 − 23.8 = 66.2, then 66.20 − 14.65 = 51.55."],
    ["m", 1, 2, "Which answer to 6.2 + 0.45 is right?", "6.65", "10.7", "6.47", "1.07", "Line up the points: 6.20 + 0.45."]] });

MG("1.2", { t: "Multiplication and division", ref: "N2", mg: "multiplication-and-division.php", pdf: "1-multiplication-and-division.pdf",
  goals: ["Multiply by one-digit and two-digit numbers", "Divide using short division", "Multiply and divide with decimals"],
  body: [
    "To multiply by a one-digit number, multiply each digit in turn from the right and carry as you go. To multiply by a two-digit number, **split it into tens and ones**. So 37 × 24 means 37 × 4 and 37 × 20, added together.",
    { fig: sum(["    3 7", "×   2 4", "  1 4 8", "  7 4 0"], "  8 8 8", ""), cap: "148 is 37 × 4. 740 is 37 × 20. The 0 is there because you're multiplying by 20, not 2." },
    "Short division (the bus stop method) works from the **left**. Ask how many times the divisor goes into each digit, write that above, and carry any remainder onto the next digit. If it doesn't go in at all, write 0.",
    "For **decimals multiplied together**, ignore the points, do the whole-number sum, then put the point back. The answer has as many decimal places as the two numbers had in total. So 0.6 × 0.07: 6 × 7 = 42, three decimal places altogether, which gives 0.042.",
    "To **divide by a decimal**, change it into a whole number first. Multiply both numbers by 10 (or 100) until the one you're dividing by is whole. 8.4 ÷ 0.3 is the same as 84 ÷ 3 = 28.",
    { key: "Multiplying both numbers in a division by 10 doesn't change the answer." }],
  an: "How many 30p sweets can you buy for £8.40? It doesn't matter whether you think in pounds (8.40 ÷ 0.30) or pence (840 ÷ 30). You get 28 sweets either way.",
  eg: { q: "Work out 4.3 × 2.6", steps: [
    ["43 × 26", "Take the points out and treat it as whole numbers."],
    ["43 × 6 = 258 and 43 × 20 = 860", "Split 26 into 6 and 20."],
    ["258 + 860 = 1118", "Add the two parts."],
    ["11.18", "4.3 and 2.6 have one decimal place each, so two in total. A quick check: 4 × 3 = 12, which is close."]] },
  tryit: { q: "Work out 9.12 ÷ 0.4", a: "Multiply both numbers by 10 to get 91.2 ÷ 4 = 22.8. It should be bigger than 9.12, because you're finding how many 0.4s fit into it." },
  mis: ["Forgetting the 0 when multiplying by the tens digit.", "Only multiplying one of the numbers by 10 before dividing. Do the same to both.", "Leaving a gap in short division. 618 ÷ 6 is 103, not 13."],
  qs: [
    ["n", 2, 1, "Work out 247 × 6", 247 * 6, 0, "6 × 7 = 42, 6 × 4 + 4 = 28, 6 × 2 + 2 = 14."],
    ["n", 2, 1, "Work out 952 ÷ 7", 952 / 7, 0, "7 into 9 goes 1 remainder 2, 7 into 25 goes 3 remainder 4, 7 into 42 goes 6."],
    ["n", 2, 2, "Work out 58 × 34", 58 * 34, 0, "58 × 4 = 232 and 58 × 30 = 1740. Total 1972."],
    ["n", 2, 2, "Work out 5.72 × 4", R(5.72 * 4), 0, "572 × 4 = 2288, then two decimal places."],
    ["n", 2, 2, "Work out 25.8 ÷ 6", R(25.8 / 6), 0, "6 into 25 goes 4 remainder 1, then 6 into 18 goes 3."],
    ["n", 2, 3, "Work out 3.7 × 0.24", R(3.7 * .24, 3), 0, "37 × 24 = 888. Three decimal places in total, so 0.888."],
    ["n", 2, 3, "Work out 7.35 ÷ 0.05", R(7.35 / .05), 0, "Multiply both by 100: 735 ÷ 5 = 147."],
    ["m", 1, 2, "Which of these is the same as 6.4 ÷ 0.08?", "640 ÷ 8", "64 ÷ 8", "6.4 ÷ 8", "640 ÷ 80", "Multiply both numbers by 100."]] });

MG("1.3", { t: "Time", ref: "N13, G14", mg: "time.php", pdf: "1-time.pdf",
  goals: ["Change between hours and minutes", "Add times and find how long something takes", "Read a timetable"],
  body: [
    "Time doesn't work in tens. There are **60 minutes in an hour**, so a calculator and column addition will mislead you. The safest method is to count in jumps.",
    "To change hours to minutes, multiply by 60. To change minutes to hours, divide by 60. If it doesn't divide exactly, use your 60 times table: 200 minutes is 3 lots of 60 (180) with 20 left over, so 3 hours 20 minutes.",
    { table: [["Part of an hour", "Decimal", "Minutes"], ["Quarter", "0.25", "15"], ["Half", "0.5", "30"], ["Three quarters", "0.75", "45"], ["One tenth", "0.1", "6"]] },
    "To find the time between two times, jump to the **next whole hour** first, then count the hours, then the minutes left. From 10:35 to 13:10 is 25 minutes to 11:00, 2 hours to 13:00, then 10 minutes: 2 hours 35 minutes.",
    "In a **timetable**, each column is one train or bus. Read down a column to follow a journey. To arrive by a certain time, go along the row for where you're getting off and find the latest time that isn't too late, then go up that column.",
    { key: "0.5 hours is 30 minutes. It is not 50 minutes." }],
  an: "Counting time is like walking along stepping stones. Step to the nearest big stone (the hour) first, stride along the big stones, then take small steps to finish.",
  eg: { q: "A film starts at 17:50 and lasts 135 minutes. What time does it finish?", steps: [
    ["135 minutes = 2 hours 15 minutes", "Two lots of 60 is 120, and 15 are left."],
    ["17:50 + 2 hours = 19:50", "Add the hours first."],
    ["19:50 + 10 minutes = 20:00", "Use 10 of the 15 minutes to reach the next hour."],
    ["20:00 + 5 minutes = 20:05", "Add the 5 minutes that are left."]] },
  tryit: { q: "Leo's walk takes three quarters of an hour. Mina's takes 38 minutes. How much longer is Leo's walk?", a: "Three quarters of an hour is 45 minutes. 45 − 38 = 7 minutes longer." },
  mis: ["Reading 2.5 hours as 2 hours 5 minutes or 2 hours 50 minutes. It is 2 hours 30 minutes.", "Subtracting times in columns as if 100 minutes made an hour.", "Picking the train that leaves nearest the time you want, without checking when it arrives."],
  qs: [
    ["n", 1, 1, "How many minutes are there in 4 hours?", 240, 0, "4 × 60 = 240."],
    ["n", 1, 1, "Change 420 minutes to hours.", 7, 0, "420 ÷ 60 = 7."],
    ["m", 1, 1, "What is 3.25 hours in hours and minutes?", "3 hours 15 minutes", "3 hours 25 minutes", "3 hours 2 minutes", "3 hours 40 minutes", "0.25 × 60 = 15 minutes."],
    ["m", 2, 2, "Sam leaves home at 08:45. He drives for 1 hour 50 minutes and stops for 25 minutes. What time does he arrive?", "11:00", "10:35", "10:50", "11:10", "08:45 + 1 h 50 min = 10:35. Add 25 minutes to get 11:00."],
    ["n", 2, 2, "A lesson starts at 13:40 and ends at 15:05. How many minutes long is it?", 85, 0, "20 minutes to 14:00, 60 minutes to 15:00, then 5 minutes."],
    ["n", 1, 2, "Here is part of a bus timetable." + tab([["Park Road", "09:12", "09:42", "10:12"], ["High Street", "09:26", "09:56", "10:26"], ["Station", "09:51", "10:21", "10:51"]], "row") + "How many minutes does the first bus take from Park Road to the Station?", 39, 0, "From 09:12 to 09:51 is 39 minutes."],
    ["m", 2, 3, "Here is part of a bus timetable." + tab([["Park Road", "09:12", "09:42", "10:12"], ["High Street", "09:26", "09:56", "10:26"], ["Station", "09:51", "10:21", "10:51"]], "row") + "Tia must be at the Station by 10:30. It takes her 8 minutes to walk to Park Road. What is the latest time she can leave home?", "09:34", "09:42", "10:04", "09:04", "The latest bus that arrives by 10:30 gets in at 10:21 and leaves Park Road at 09:42. 8 minutes before that is 09:34."],
    ["t", 3, 3, "A train leaves at 14:35 and takes 2 hours 48 minutes. The station is 15 minutes from the theatre. The show starts at 17:45. Does Ben get there in time? Show your working.", "14:35 + 2 h 48 min = 17:23 (1). 17:23 + 15 min = 17:38 (1). Yes, he arrives 7 minutes early (1)."]] });

MG("1.4", { t: "Metric conversions", ref: "R1, G14", mg: "metric-conversions.php", pdf: "1-metric-conversions.pdf",
  goals: ["Remember the metric facts for length, mass and capacity", "Decide whether to multiply or divide", "Convert decimals as well as whole numbers"],
  body: [
    "The metric system is built on 10, 100 and 1000, and the start of each word tells you the size. **Kilo** means a thousand, so a kilometre is 1000 metres. **Centi** means a hundredth, so there are 100 centimetres in a metre. **Milli** means a thousandth, so there are 1000 millilitres in a litre.",
    { table: [["Length", "Mass", "Capacity"], ["10 mm = 1 cm", "1000 g = 1 kg", "1000 ml = 1 litre"], ["100 cm = 1 m", "1000 kg = 1 tonne", "1 cm³ = 1 ml"], ["1000 m = 1 km", "", ""]] },
    "The only decision is whether to multiply or divide. Ask: **will I have more of the new unit, or fewer?** Going from a big unit to a small one, you need more of them, so multiply. Going from small to big, you need fewer, so divide.",
    "For example, 3.4 kg in grams: grams are smaller, so there will be more of them. 3.4 × 1000 = 3400 g. And 250 cm in metres: metres are bigger, so there will be fewer. 250 ÷ 100 = 2.5 m.",
    { key: "Big unit to small unit: multiply. Small unit to big unit: divide." }],
  an: "Changing £5 into pennies gives you a big pile, because pennies are small. Changing pennies back to pounds gives you a small pile. Same money, different number of coins.",
  eg: { q: "Change 0.75 litres into millilitres.", steps: [
    ["1 litre = 1000 ml", "Milli means a thousandth, so 1000 of them make one litre."],
    ["Multiply", "A millilitre is smaller than a litre, so there will be more of them."],
    ["0.75 × 1000 = 750 ml", "The digits move three places to the left."]] },
  tryit: { q: "A plank is 86 mm wide. What is that in centimetres?", a: "10 mm = 1 cm, and centimetres are bigger, so divide. 86 ÷ 10 = 8.6 cm." },
  mis: ["Multiplying when you should divide. Check that the answer makes sense: a person isn't 17 000 m tall.", "Using 100 for millimetres to centimetres. It's 10.", "Thinking 1.05 m is 15 cm or 150 cm. It's 105 cm."],
  qs: [
    ["n", 1, 1, "Change 6 km to metres.", 6000, 0, "6 × 1000."],
    ["n", 1, 1, "Change 9000 g to kilograms.", 9, 0, "9000 ÷ 1000."],
    ["n", 1, 1, "Change 45 cm to millimetres.", 450, 0, "45 × 10."],
    ["n", 1, 2, "Change 830 cm to metres.", 8.3, 0, "830 ÷ 100."],
    ["n", 1, 2, "Change 2.06 kg to grams.", 2060, 0, "2.06 × 1000."],
    ["n", 1, 2, "Change 350 ml to litres.", .35, 0, "350 ÷ 1000."],
    ["n", 2, 3, "A jug holds 1.8 litres. How many 150 ml glasses can be filled from it?", 12, 0, "1.8 litres = 1800 ml. 1800 ÷ 150 = 12."],
    ["t", 2, 3, "Which is longer, 0.4 km or 4500 cm? Show how you decide.", "0.4 km = 400 m and 4500 cm = 45 m (1). 0.4 km is longer (1)."]] });

const pizza = (n, k) => { let i = [{ circle: [[0, 0], 5] }]; for (let j = 0; j < n; j++){ const a = 90 - 360 * j / n; if (j < k) i.push({ arc: [[0, 0], 5, a - 360 / n, a], fill: true }); i.push({ line: [[0, 0], [5 * Math.cos(a * Math.PI / 180), 5 * Math.sin(a * Math.PI / 180)]] }); } return geo({ items: i, w: 170, pad: 8, alt: `A circle cut into ${n} equal parts with ${k} shaded` }); };
MG("1.5", { t: "Writing, simplifying and ordering fractions", ref: "N1, N2, R3", mg: "writing-fractions.php", pdf: "2-writing-simplifying-and-ordering-fractions.pdf",
  goals: ["Write one amount as a fraction of another", "Simplify a fraction and spot equal fractions", "Put fractions in order of size"],
  body: [
    "A fraction tells you how many equal parts you have. The bottom number, the **denominator**, says how many equal parts the whole was cut into. The top number, the **numerator**, says how many of them you've got.",
    { fig: pizza(8, 6), cap: "6 out of 8 parts are shaded, so {6//8}. That's the same amount as {3//4}." },
    "Multiply the top and bottom by the same number and the fraction looks different but is **the same size**. Going the other way, dividing top and bottom by the same number, is called **simplifying**. {18//24} divided by 6 on the top and bottom gives {3//4}. A fraction is in its simplest form when nothing bigger than 1 goes into both.",
    "To write one number as a fraction of another, put the part on top of the whole. If 7 out of 30 students walk to school, the fraction is {7//30}. Watch for units: 40 minutes out of 2 hours is {40//120}, which is {1//3}.",
    "To **order** fractions, give them all the same denominator, then compare the tops. For {2//3}, {5//8} and {3//4}, use 24: they become {16//24}, {15//24} and {18//24}, so the order is {5//8}, {2//3}, {3//4}.",
    { key: "Same denominator first. Then the bigger numerator is the bigger fraction." }],
  an: "Cutting a pizza into more slices doesn't give you more pizza. Two slices out of four and four slices out of eight fill you up exactly the same.",
  eg: { q: "Put {7//10}, {3//5}, {2//3} in order, smallest first.", steps: [
    ["Common denominator: 30", "10, 5 and 3 all go into 30."],
    ["{21//30}, {18//30}, {20//30}", "Multiply the top by whatever you multiplied the bottom by: ×3, ×6 and ×10."],
    ["{3//5}, {2//3}, {7//10}", "18 is smallest and 21 is biggest. Write the fractions as they were in the question."]] },
  tryit: { q: "There are 9 red pens, 12 blue pens and 15 black pens in a box. What fraction are blue? Give your answer in its simplest form.", a: "There are 36 pens altogether. {12//36} = {1//3}. A common slip is {12//24}, which leaves the blue pens out of the total." },
  mis: ["Thinking a bigger denominator means a bigger fraction. Eighths are smaller than thirds, because the whole is cut into more pieces.", "Stopping too soon when simplifying. {12//30} to {6//15} isn't finished: it's {2//5}.", "Using the other part instead of the whole on the bottom."],
  qs: [
    ["a", 1, 1, "Write {15//25} in its simplest form.", "{3//5}", "Divide the top and bottom by 5."],
    ["a", 1, 2, "Write {28//42} in its simplest form.", "{2//3}", "Divide the top and bottom by 14."],
    ["m", 1, 2, "Which fraction is **not** equal to {2//5}?", "{8//25}", "{4//10}", "{6//15}", "{20//50}", "{8//25} would need to be {10//25}."],
    ["a", 2, 2, "In a class there are 14 boys and 16 girls. What fraction of the class are boys? Give your answer in its simplest form.", "{7//15}", "14 + 16 = 30, and {14//30} = {7//15}."],
    ["m", 2, 2, "Which list goes from smallest to largest?", "{1//2}, {5//9}, {2//3}", "{1//2}, {2//3}, {5//9}", "{5//9}, {1//2}, {2//3}", "{2//3}, {5//9}, {1//2}", "Use 18: {9//18}, {10//18}, {12//18}."],
    ["a", 2, 3, "A ticket went up from £40 to £46. Write the increase as a fraction of the original price, in its simplest form.", "{3//20}", "The increase is £6. {6//40} = {3//20}."],
    ["t", 3, 3, "Which is closer to 1, {5//6} or {7//8}? Show your working.", "The gaps to 1 are {1//6} and {1//8} (1). {1//8} is smaller than {1//6} (1). So {7//8} is closer (1)."],
    ["t", 3, 3, "Put these in order, smallest first: {3//4}, {7//12}, {5//6}, {2//3}.", "Common denominator 12: {9//12}, {7//12}, {10//12}, {8//12} (2). Order: {7//12}, {2//3}, {3//4}, {5//6} (1)."]] });

MG("1.6", { t: "Place value", ref: "N1, N2", mg: "place-value.php", pdf: "1-place-value.pdf",
  goals: ["Say what any digit is worth, in whole numbers and decimals", "Write large numbers in figures", "Put decimals in order of size"],
  body: [
    "We only have ten digits, 0 to 9, but we can write any number at all because a digit's value depends on **where it is**. Each column is worth ten times the one on its right.",
    { table: [["Thousands", "Hundreds", "Tens", "Ones", ".", "Tenths", "Hundredths"], ["5", "0", "3", "8", ".", "2", "6"]] },
    "In 5038.26 the 3 is worth 3 tens, or 30. The 2 is worth 2 tenths, or 0.2. The 0 matters too: it holds the hundreds column open. Without it, 5038 would turn into 538.",
    "For large numbers, group the digits in threes from the right. A million is 1 000 000. So 4.7 million is 4.7 × 1 000 000 = 4 700 000.",
    "To order decimals, compare one column at a time from the left, or give them all the **same number of decimal places** by adding zeros on the end. For 0.4, 0.35 and 0.406, write 0.400, 0.350 and 0.406. Now it's easy to see that 0.35 is smallest and 0.406 is largest.",
    { key: "More digits doesn't mean a bigger decimal. 0.6 is bigger than 0.58." }],
  an: "A digit is like a player whose shirt number stays the same but whose pay depends on their position. A 7 in the hundreds position earns 700. The same 7 in the hundredths position earns 0.07.",
  eg: { q: "Put these in order, smallest first: 0.72, 0.7, 0.072, 0.702", steps: [
    ["0.720, 0.700, 0.072, 0.702", "Write each with three decimal places. Zeros on the end don't change a decimal."],
    ["72, 700, 702, 720", "Now compare them as if they were whole numbers of thousandths."],
    ["0.072, 0.7, 0.702, 0.72", "Write them as they appeared in the question."]] },
  tryit: { q: "What is the value of the 6 in 48.063?", a: "It's in the second column after the point, so it's worth 6 hundredths: 0.06." },
  mis: ["Saying the 4 in 3472 is worth 4. It's worth 400.", "Thinking 0.15 is bigger than 0.3 because 15 is bigger than 3.", "Writing 2 million 50 thousand as 2 50 000. Each group after the first needs three digits: 2 050 000."],
  qs: [
    ["n", 1, 1, "What is the value of the 8 in 28 156?", 8000, 0, "It's in the thousands column."],
    ["n", 1, 1, "What is the value of the 5 in 17.253?", .05, 0, "It's in the hundredths column."],
    ["n", 1, 1, "Write 6.2 million in figures.", 6200000, 0, "6.2 × 1 000 000 = 6 200 000."],
    ["m", 1, 1, "Which number has a 9 in the hundreds column?", "4921", "9412", "4291", "4219", "The hundreds are the third digit from the right."],
    ["m", 1, 2, "Which list is in order, smallest first?", "0.09, 0.19, 0.2, 0.91", "0.2, 0.09, 0.19, 0.91", "0.09, 0.2, 0.19, 0.91", "0.91, 0.2, 0.19, 0.09", "Write them all with two decimal places: 0.09, 0.19, 0.20, 0.91."],
    ["n", 1, 2, "Here are four number cards: 3, 8, 1, 6. What is the smallest **even** 4-digit number you can make using each card once?", 1368, 0, "Start with the smallest digits, but it has to end in an even number: 1368."],
    ["n", 2, 3, "Use the digits 2, 5, 7 and 9 once each to make two 2-digit numbers. What is the largest total you can get?", 95 + 72, 0, "The two largest digits go in the tens: 95 + 72 = 167. (97 + 52 is only 149.)"],
    ["n", 1, 2, "Write three hundred and four thousand and twenty in figures.", 304020, 0, "304 thousand, then 020."]] });

MG("1.7", { t: "Rounding", ref: "N15", mg: "rounding.php", pdf: "1-rounding.pdf",
  goals: ["Round to the nearest 10, 100 or 1000", "Round to a number of decimal places", "Round to a number of significant figures"],
  body: [
    "Rounding swaps a number for a simpler one that is close to it. Whatever you're rounding to, the method is the same. Find the last digit you're keeping. Look at **the next digit**. If it's 5 or more, round up. If it's 4 or less, leave the digit alone.",
    { fig: nline({ from: 3400, to: 3500, step: 10, every: 5, marks: [[3470, "dot", "3470"]] }), cap: "3470 is closer to 3500 than to 3400, so to the nearest hundred it's 3500." },
    "**Decimal places** are counted from the decimal point. 6.2784 to 2 decimal places: keep 6.27, and the next digit is 8, so it rounds up to 6.28.",
    "**Significant figures** are counted from the first digit that isn't zero. In 0.05062 the first significant figure is the 5, the second is the 0 after it, and the third is the 6. Zeros at the front only show where the point is.",
    "The rounded number must be about the same size as the one you started with, so fill any empty whole-number columns with zeros. 48 316 to 2 significant figures is 48 000, not 48.",
    { anim: "rounding" },
    { key: "Look only at the very next digit. Ignore everything after it." }],
  an: "You're on a road between two towns. Rounding is walking to the nearer one. If you're exactly half way, everyone has agreed to walk up to the higher one.",
  eg: { q: "Round 0.07968 to 2 significant figures.", steps: [
    ["0.0**79**68", "The zeros at the front don't count. The first two significant figures are 7 and 9."],
    ["Next digit: 6", "6 is 5 or more, so round up."],
    ["0.080", "79 goes up to 80. Keep the 0 on the end: it shows you've given 2 significant figures."]] },
  tryit: { q: "Round 7349.5 (a) to 1 significant figure and (b) to the nearest hundred.", a: "(a) 7000, because the digit after the 7 is 3. (b) 7300, because the digit after the 3 is 4." },
  mis: ["Rounding in stages. 3.446 to 1 decimal place is 3.4. Going to 3.45 first and then 3.5 is wrong.", "Losing the size of the number: 5823 to 1 significant figure is 6000, not 6.", "Counting zeros at the front as significant figures."],
  qs: [
    ["n", 1, 1, "Round 2674 to the nearest hundred.", 2700, 0, "The digit after the 6 is 7, so round up."],
    ["n", 1, 1, "Round 18 449 to the nearest thousand.", 18000, 0, "The digit after the 8 is 4, so it stays."],
    ["n", 1, 1, "Round 9.274 to 1 decimal place.", 9.3, 0, "The digit after the 2 is 7."],
    ["n", 1, 2, "Round 0.6385 to 3 decimal places.", .639, 0, "The digit after the 8 is 5, so round up."],
    ["n", 1, 2, "Round 53 628 to 2 significant figures.", 54000, 0, "53 and the next digit is 6."],
    ["n", 1, 2, "Round 0.00847 to 1 significant figure.", .008, 0, "The first significant figure is 8, and the next digit is 4."],
    ["m", 1, 3, "What is 4.997 to 2 decimal places?", "5.00", "4.99", "5", "4.100", "4.99 rounds up to 5.00. Write both zeros to show 2 decimal places."],
    ["n", 1, 3, "Round 30.462 to 3 significant figures.", 30.5, 0, "3, 0, 4 are the first three figures, and the next digit is 6."]] });

MG("1.8", { t: "Negative numbers", ref: "N1, N2", mg: "negativenumbers.php", pdf: "1-negative-numbers.pdf",
  goals: ["Add and subtract with negative numbers", "Multiply and divide with negative numbers", "Solve temperature questions"],
  body: [
    "Negative numbers sit to the left of zero on a number line. The further left, the smaller, so −8 is smaller than −3.",
    { fig: nline({ from: -8, to: 8, step: 1, every: 2, marks: [[-3, "dot", "start"], [4, "dot", "end"]] }), cap: "−3 + 7: start at −3 and move 7 to the right. You land on 4." },
    "**Adding** moves you right and **subtracting** moves you left. When two signs are next to each other, turn them into one. Adding a negative is the same as subtracting: 5 + −2 = 5 − 2 = 3. Subtracting a negative is the same as adding: 5 − −2 = 5 + 2 = 7.",
    "For **multiplying and dividing**, do the sum without the signs, then decide the sign. If the signs are the same, the answer is positive. If they're different, it's negative.",
    { table: [["Signs", "Example", "Answer"], ["+ and +", "4 × 3", "12"], ["− and −", "−4 × −3", "12"], ["+ and −", "4 × −3", "−12"], ["− and +", "−12 ÷ 3", "−4"]] },
    { key: "\"Two minuses make a plus\" is only for signs that touch, or for multiplying and dividing. −5 − 3 is still −8." }],
  an: "Think of positive numbers as money and negative numbers as debt. If someone takes away a £5 debt from you, you're £5 better off. That's why subtracting a negative adds.",
  eg: { q: "Work out −6 − −10 + −3", steps: [
    ["−6 + 10 − 3", "Deal with the touching signs first. − − becomes +, and + − becomes −."],
    ["−6 + 10 = 4", "Start at −6 and go 10 to the right."],
    ["4 − 3 = 1", "Then 3 to the left."]] },
  tryit: { q: "At midnight it was −7 °C. By noon it had gone up by 12 degrees. By 8 pm it had dropped 9 degrees from there. What was the temperature at 8 pm?", a: "−7 + 12 = 5, then 5 − 9 = −4. It was −4 °C." },
  mis: ["Writing −5 − 3 = 8 because \"two minuses make a plus\". The signs aren't touching, so go further left: −8.", "Finding the difference between −4 and 9 as 5. It's 13, because you cross zero.", "Putting −2 before −9 when ordering from smallest."],
  qs: [
    ["n", 1, 1, "Work out −4 + 9", 5, 0, "Start at −4 and go 9 right."],
    ["n", 1, 1, "Work out 3 − 11", -8, 0, "Start at 3 and go 11 left."],
    ["n", 1, 2, "Work out −2 − −8", 6, 0, "−2 + 8 = 6."],
    ["n", 1, 1, "Work out −7 × 6", -42, 0, "Different signs, so negative."],
    ["n", 1, 1, "Work out −45 ÷ −9", 5, 0, "Same signs, so positive."],
    ["n", 1, 2, "Fill in the missing number: ___ × −8 = 56", -7, 0, "56 ÷ −8 = −7."],
    ["n", 1, 2, "Work out −2 × 5 × −3", 30, 0, "−2 × 5 = −10, then −10 × −3 = 30."],
    ["n", 1, 2, "One night it was −11 °C in Oslo and 6 °C in London. What was the difference in temperature, in degrees?", 17, 0, "11 up to zero and then 6 more."],
    ["n", 2, 3, "Here is a sequence: 13, 8, 3, −2, ... What is the 7th term?", -17, 0, "Subtract 5 each time: −2, −7, −12, −17."]] });

MG("1.9", { t: "Powers and roots", ref: "N6", mg: "squares-cubes-and-roots.php", pdf: "1-powers-and-roots.pdf",
  goals: ["Work out squares, cubes and higher powers", "Find square roots and cube roots", "Recognise square and cube numbers"],
  body: [
    "A power is a short way of writing repeated multiplication. 5³ means 5 × 5 × 5. The small number, the **index**, tells you how many 5s are multiplied together.",
    { list: ["**Square numbers:** 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225", "**Cube numbers:** 1, 8, 27, 64, 125 and 1000", "**Powers of 2:** 2, 4, 8, 16, 32, 64, 128"] },
    "They're called squares and cubes because of the shapes. A 5 by 5 square holds 25 small squares. A 5 by 5 by 5 cube holds 125 small cubes.",
    "A **root** goes backwards. √49 asks \"which number times itself makes 49?\", so it's 7. ∛27 asks \"which number, used three times in a multiplication, makes 27?\", so it's 3.",
    "Squaring a negative gives a positive, because a negative times a negative is positive: (−6)² = 36. On a calculator you must type the brackets. Without them it squares the 6 and then puts the minus on, giving −36.",
    "Powers of 10 are the easiest: the index tells you how many zeros to write. 10⁵ = 100 000.",
    { key: "3⁴ means 3 × 3 × 3 × 3 = 81. It doesn't mean 3 × 4." }],
  an: "The power is an instruction to a photocopier: it says how many copies of the number to print, and then you multiply all the copies together.",
  eg: { q: "Work out 2⁴ + √81 − 4²", steps: [
    ["2⁴ = 2 × 2 × 2 × 2 = 16", "Four 2s multiplied: 4, 8, 16."],
    ["√81 = 9", "Because 9 × 9 = 81."],
    ["4² = 16", "4 × 4."],
    ["16 + 9 − 16 = 9", "Now add and subtract from left to right."]] },
  tryit: { q: "Work out 5³ − ∛64", a: "5³ = 125 and ∛64 = 4, because 4 × 4 × 4 = 64. So 125 − 4 = 121." },
  mis: ["Multiplying by the power: 6² is 36, not 12.", "Halving to find a square root: √16 is 4, not 8.", "Mixing up 2³ = 8 and 3² = 9."],
  qs: [
    ["n", 1, 1, "Work out 7²", 49, 0, "7 × 7."],
    ["n", 1, 1, "Work out √121", 11, 0, "11 × 11 = 121."],
    ["n", 1, 1, "Work out 2⁵", 32, 0, "2 × 2 × 2 × 2 × 2."],
    ["n", 1, 2, "Work out ∛125", 5, 0, "5 × 5 × 5 = 125."],
    ["a", 1, 1, "Write 8 × 8 × 8 × 8 × 8 × 8 as a power of 8.", "8⁶", "There are six 8s."],
    ["n", 1, 2, "Work out 3.6 × 10³", 3600, 0, "10³ = 1000."],
    ["m", 1, 2, "Which of these is both a square number and a cube number?", "64", "27", "16", "36", "8 × 8 = 64 and 4 × 4 × 4 = 64."],
    ["n", 2, 3, "Work out 10² − 3³ × 2", 100 - 54, 0, "10² = 100 and 3³ = 27. Multiply before subtracting: 100 − 54 = 46."]] });

MG("1.10", { t: "BIDMAS: the order of operations", ref: "N3", mg: "BIDMAS.php", pdf: "1-the-order-of-operations.pdf",
  goals: ["Do the operations in the right order", "Work with brackets and powers", "Put brackets in to make a sum correct"],
  body: [
    "What is 2 + 3 × 4? One person might say 20 and another 14. Maths would be useless if both were allowed, so everyone follows the same order.",
    { list: ["**B**rackets", "**I**ndices (powers and roots)", "**D**ivision and **M**ultiplication, from left to right", "**A**ddition and **S**ubtraction, from left to right"] },
    "So 2 + 3 × 4 = 2 + 12 = 14, because the multiplying comes first.",
    "Division and multiplication are **equally important**. So are addition and subtraction. When only those are left, work from left to right. 20 − 8 + 3 is 12 + 3 = 15. If you add first you get 9, which is wrong.",
    "A long fraction line works like brackets. In {8 + 10//5 − 2}, work out the top (18) and the bottom (3) before you divide: 6.",
    { key: "Write a new line for each step and do just one operation on it." }],
  an: "It's like getting dressed. Socks and shoes can't go on in any order you fancy. Everyone puts socks on first, and nobody gets confused.",
  eg: { q: "Work out 50 − (3 + 4)² ÷ 7 + 2", steps: [
    ["50 − 7² ÷ 7 + 2", "Brackets first: 3 + 4 = 7."],
    ["50 − 49 ÷ 7 + 2", "Then the power: 7² = 49."],
    ["50 − 7 + 2", "Then the division: 49 ÷ 7 = 7."],
    ["45", "Adding and subtracting from left to right: 43 + 2 = 45."]] },
  tryit: { q: "Put brackets in to make this true: 6 + 4 × 5 − 2 = 30", a: "(6 + 4) × (5 − 2) = 10 × 3 = 30. Without brackets it would be 6 + 20 − 2 = 24." },
  mis: ["Working from left to right all the way: 5 + 2 × 6 is 17, not 42.", "Adding before subtracting because A comes before S. They're equal, so go left to right.", "Squaring too much: 2 × 3² is 2 × 9 = 18, not 36."],
  qs: [
    ["n", 1, 1, "Work out 7 + 5 × 3", 22, 0, "5 × 3 = 15, then add 7."],
    ["n", 1, 1, "Work out (12 − 4) × 6", 48, 0, "Brackets first: 8 × 6."],
    ["n", 1, 1, "Work out 24 − 12 ÷ 4", 21, 0, "12 ÷ 4 = 3, then 24 − 3."],
    ["n", 1, 2, "Work out 3 × 4² − 8", 40, 0, "4² = 16, 3 × 16 = 48, 48 − 8 = 40."],
    ["n", 1, 2, "Work out 18 − 7 + 5", 16, 0, "Left to right: 11 + 5."],
    ["n", 2, 2, "Work out {30 + 6//2 × 6}", 3, 0, "36 on the top and 12 on the bottom."],
    ["n", 2, 3, "Work out 100 ÷ (2 + 3)² + √36", 10, 0, "100 ÷ 25 = 4, then 4 + 6 = 10."],
    ["m", 1, 2, "Which one is equal to 27?", "3 × (4 + 5)", "3 × 4 + 5", "3 + 4 × 5", "(3 + 4) × 5", "4 + 5 = 9 and 3 × 9 = 27. The others are 17, 23 and 35."],
    ["t", 2, 3, "Put brackets in each one to make it true.\n(a) 20 − 6 − 3 = 17\n(b) 2 × 3 + 5² = 56", "(a) 20 − (6 − 3) = 17 (1). (b) 2 × (3 + 5²) = 2 × 28 = 56 (1)."]] });

MG("1.11", { t: "Factors, multiples and primes", ref: "N4", mg: "factors-multiples-and-primes.php", pdf: "1-factors-multiples-and-primes.pdf",
  goals: ["List the multiples of a number", "Find every factor of a number", "Recognise prime numbers"],
  body: [
    "The **multiples** of a number are the answers in its times table. The multiples of 7 are 7, 14, 21, 28 and so on. They go on for ever.",
    "The **factors** of a number are the whole numbers that divide into it exactly. Find them in **pairs**, starting from 1. For 24: 1 × 24, 2 × 12, 3 × 8, 4 × 6. The next number to try is 5, which doesn't work, and then 6, which we already have. So we've found them all: 1, 2, 3, 4, 6, 8, 12, 24.",
    "A **prime number** has exactly two factors: 1 and itself. The primes up to 30 are 2, 3, 5, 7, 11, 13, 17, 19, 23 and 29.",
    "Two facts about primes catch people out. **1 isn't prime**, because it only has one factor. And **2 is the only even prime**, because 2 divides into every other even number.",
    "To test whether a number is prime, try dividing it by 2, 3, 5 and 7. If none of them goes in, and the number is under 121, it's prime. 51 looks prime, but 51 = 3 × 17.",
    { key: "Factors fit into a number. Multiples come out of its times table." }],
  an: "You have 12 chairs and want equal rows. 1 row of 12, 2 rows of 6 and 3 rows of 4 all work, so 1, 2, 3, 4, 6 and 12 are factors. With 13 chairs you can only make one long row. That's a prime.",
  eg: { q: "Write down all the factors of 36.", steps: [
    ["1 × 36, 2 × 18, 3 × 12, 4 × 9", "Work through 1, 2, 3, 4 in order so nothing is missed. 5 doesn't go in."],
    ["6 × 6", "The pair repeats, so you can stop here. Only write the 6 once."],
    ["1, 2, 3, 4, 6, 9, 12, 18, 36", "Nine factors. Square numbers always have an odd number of factors."]] },
  tryit: { q: "Write down two prime numbers that add up to 24.", a: "5 + 19, 7 + 17 or 11 + 13. 1 + 23 doesn't count, because 1 isn't prime." },
  mis: ["Swapping factors and multiples. The factors of 10 are 1, 2, 5, 10. The multiples are 10, 20, 30...", "Leaving out 1 and the number itself.", "Calling 1, 9, 15, 21, 27, 39, 51 or 57 prime."],
  qs: [
    ["a", 2, 1, "Write down all the factors of 20.", "1, 2, 4, 5, 10, 20", "1 × 20, 2 × 10, 4 × 5."],
    ["n", 1, 1, "Write down the multiple of 8 between 50 and 60.", 56, 0, "7 × 8 = 56."],
    ["a", 2, 2, "Write down all the prime numbers between 20 and 40.", "23, 29, 31, 37", "Odd numbers that aren't in the 3, 5 or 7 times tables."],
    ["m", 1, 1, "Which of these is a prime number?", "43", "49", "39", "33", "49 = 7 × 7, 39 = 3 × 13 and 33 = 3 × 11."],
    ["n", 1, 2, "What is the first even multiple of 9?", 18, 0, "9 is odd, and 18 is even."],
    ["a", 2, 3, "Two different prime numbers add up to 15. What are they?", "2, 13", "One of them has to be 2, because two odd numbers make an even total."],
    ["a", 2, 3, "Write down the two **odd** numbers that are factors of 45 and multiples of 9.", "9, 45", "The factors of 45 are 1, 3, 5, 9, 15, 45. Only 9 and 45 are multiples of 9."],
    ["t", 2, 3, "Kai says, \"If you add 1 to a prime number, the answer is never prime.\" Is he right? Give a reason.", "No (1). 2 is prime and 2 + 1 = 3, which is also prime (1)."]] });

const g6 = { x: [-6, 6, 2], y: [-6, 6, 2], sub: 2, w: 320 };
MG("1.12", { t: "Coordinates", ref: "A8, G11", mg: "coordinates.php", pdf: "1-coordinates.pdf",
  goals: ["Read and plot points in all four quadrants", "Find the midpoint between two points", "Recognise lines like x = 3 and y = −2"],
  body: [
    "A pair of coordinates is a set of directions from the middle of the grid, called the **origin**. The first number, x, says how far to go **across**. The second, y, says how far to go **up or down**. Negative x means left, and negative y means down.",
    { fig: graph({ ...g6, pts: [[3, 4, "A"], [-4, 2, "B"], [-2, -5, "C"], [5, -3, "D"]], alt: "A grid with A at 3, 4, B at −4, 2, C at −2, −5 and D at 5, −3" }), cap: "A is (3, 4), B is (−4, 2), C is (−2, −5) and D is (5, −3)." },
    "The **midpoint** of a line is exactly half way along it. Find it by averaging: add the two x values and halve, then add the two y values and halve. The midpoint of (1, 3) and (7, 5) is (4, 4).",
    "Every point on a **vertical** line has the same x value, so its equation is x = a number. Every point on a **horizontal** line has the same y value, so its equation is y = a number.",
    { fig: graph({ ...g6, lines: [[3, -6, 3, 6, "gc"], [-6, -2, 6, -2, "gl2"]], texts: [[4.2, 5.2, "x = 3"], [-4.4, -1.4, "y = −2"]], alt: "The vertical line x = 3 and the horizontal line y = −2" }), cap: "x = 3 goes up and down, even though the x-axis goes across." },
    { key: "Along the corridor, then up the stairs: x first, then y." }],
  an: "It's like finding a seat in a cinema. You need the row and the seat number, and you need them in the right order. (3, 5) and (5, 3) are different places.",
  eg: { q: "P is (−3, 5) and Q is (7, −1). Find the midpoint of PQ.", steps: [
    ["x: (−3 + 7) ÷ 2 = 2", "Add the two x values and halve. This is the middle of −3 and 7."],
    ["y: (5 + −1) ÷ 2 = 2", "Do the same with the y values."],
    ["(2, 2)", "Write it as a pair, with x first."]] },
  tryit: { q: "A is (−2, 1), B is (3, 1) and C is (3, −4). ABCD is a square. What are the coordinates of D?", a: "D is under A and level with C, so it's (−2, −4)." },
  mis: ["Writing (y, x). Always go across first.", "Thinking x = 4 is horizontal because the x-axis is. Every point on x = 4 has 4 as its x value, so it's vertical.", "Halving the difference and forgetting to add it on when finding a midpoint."],
  qs: [
    ["a", 1, 1, "Write down the coordinates of P." + graph({ ...g6, pts: [[-3, 4, "P"]], alt: "A point P on a grid" }), "(−3, 4)", "3 to the left and 4 up."],
    ["a", 1, 1, "Write down the coordinates of Q." + graph({ ...g6, pts: [[5, -2, "Q"]], alt: "A point Q on a grid" }), "(5, −2)", "5 to the right and 2 down."],
    ["a", 2, 2, "Find the midpoint of (2, 9) and (8, 1).", "(5, 5)", "(2 + 8) ÷ 2 = 5 and (9 + 1) ÷ 2 = 5."],
    ["a", 2, 2, "Find the midpoint of (−4, 3) and (1, −7).", "(−1.5, −2)", "(−4 + 1) ÷ 2 = −1.5 and (3 − 7) ÷ 2 = −2."],
    ["m", 1, 2, "What is the equation of this line?" + graph({ ...g6, lines: [[-4, -6, -4, 6, "gc"]], alt: "A vertical line crossing the x-axis at −4" }), "x = −4", "y = −4", "y = −4x", "x = 4", "Every point on it has an x value of −4."],
    ["m", 1, 1, "Which point is on the line y = 5?", "(2, 5)", "(5, 2)", "(5, 0)", "(5, −5)", "The y value has to be 5."],
    ["a", 2, 3, "M is the midpoint of AB. A is (1, 2) and M is (4, 6). Find the coordinates of B.", "(7, 10)", "From A to M is 3 across and 4 up. Do the same again from M."]] });

MG("1.13", { t: "Pictograms", ref: "S2", mg: "pictograms.php", pdf: "1-pictograms.pdf",
  goals: ["Read a pictogram using its key", "Work with part symbols", "Complete a pictogram from data"],
  body: [
    "A pictogram shows data with small pictures. The **key** tells you how many things each picture stands for, and it's the first place to look.",
    { fig: pict([["Mon", 3], ["Tue", 2.5], ["Wed", 4.25], ["Thu", 1.75]], "8 books", "Pictogram of books borrowed. Monday 3 symbols, Tuesday 2 and a half, Wednesday 4 and a quarter, Thursday 1 and three quarters"), cap: "Books borrowed from a library." },
    "Here a full circle is 8 books, so half a circle is 4, a quarter is 2 and three quarters is 6. Monday is 3 × 8 = 24. Tuesday is 2 × 8 + 4 = 20. Wednesday is 4 × 8 + 2 = 34. Thursday is 8 + 6 = 14.",
    "To **draw** one, go the other way: divide the number by the key. For 28 books, 28 ÷ 8 = 3.5, so draw three and a half circles.",
    "If a question gives you the total, find everything you can read, add it up, and subtract from the total to get the missing row.",
    { key: "Count the symbols, then multiply by the key. Don't just count the symbols." }],
  an: "The key is like the exchange rate for the pictures. Knowing you have three and a half pictures is no use until you know what one is worth.",
  eg: { q: "In the library pictogram, 100 books were borrowed from Monday to Friday. How many circles should be drawn for Friday?", steps: [
    ["24 + 20 + 34 + 14 = 92", "Change each row into books and add them up."],
    ["100 − 92 = 8", "What's left must be Friday's."],
    ["8 ÷ 8 = 1 circle", "Divide by the key to get back to pictures."]] },
  tryit: { q: "A key says one square stands for 20 cars. How would you show 65 cars?", a: "65 ÷ 20 = 3.25, so draw three whole squares and a quarter of a square." },
  mis: ["Counting symbols and forgetting the key.", "Reading half a symbol as \"half a thing\" instead of half of the key.", "Drawing symbols of different sizes or not lined up, or leaving out the key."],
  qs: [
    ["n", 1, 1, "How many cakes were sold on Saturday?" + pict([["Fri", 2], ["Sat", 4.5], ["Sun", 3.25]], "4 cakes"), 18, 0, "4 × 4 + 2 = 18."],
    ["n", 1, 1, "How many cakes were sold on Sunday?" + pict([["Fri", 2], ["Sat", 4.5], ["Sun", 3.25]], "4 cakes"), 13, 0, "3 × 4 + 1 = 13."],
    ["n", 2, 2, "How many cakes were sold altogether?" + pict([["Fri", 2], ["Sat", 4.5], ["Sun", 3.25]], "4 cakes"), 39, 0, "8 + 18 + 13 = 39."],
    ["n", 1, 2, "One symbol stands for 12 people. How many symbols show 54 people?", 4.5, 0, "54 ÷ 12 = 4.5."],
    ["n", 2, 2, "One team scored 30 goals, shown with 5 symbols. Another team has 3.5 symbols. How many goals did that team score?", 21, 0, "30 ÷ 5 = 6 goals each, and 3.5 × 6 = 21."],
    ["n", 3, 3, "The pictogram shows emails sent. The total for all four days was 150. How many were sent on Thursday?" + pict([["Mon", 3], ["Tue", 4.5], ["Wed", 2], ["Thu", null]], "10 emails"), 55, 0, "30 + 45 + 20 = 95, and 150 − 95 = 55."],
    ["t", 2, 2, "Give two things a pictogram needs so that people can read it correctly.", "Any two: a key saying what one symbol stands for (1), symbols that are all the same size (1), labels for each row (1), symbols evenly spaced and lined up (1). Maximum 2 marks."]] });
})();
