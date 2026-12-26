/* GCSE Maths, Grade 3: lessons 3.1 to 3.20 */
(function(){
const { geo, graph, nline, tree, tab } = MD, R = (x, d = 2) => +x.toFixed(d), PI = Math.PI;

MG("3.1", { t: "Error intervals", ref: "N15", mg: "error-intervals.php", pdf: "3-error-intervals.pdf",
  goals: ["Find the smallest and largest values a rounded number could have been", "Write an error interval with the right inequality signs", "Do the same for a truncated number"],
  body: [
    "If someone tells you a bag weighs 6 kg to the nearest kilogram, it probably isn't exactly 6 kg. An **error interval** is the range of values it could really be.",
    "Find the values half way to the numbers on each side. To the nearest whole number, the ones next to 6 are 5 and 7, so half way gives 5.5 and 6.5.",
    { fig: nline({ from: 5, to: 7, step: .1, every: 5, span: [5.5, 6.5], marks: [[5.5, "closed"], [6.5, "open"]], alt: "Number line from 5 to 7 showing 5.5 up to but not including 6.5" }), cap: "5.5 ≤ x < 6.5" },
    "The signs matter. 5.5 rounds **up** to 6, so it's included and gets ≤. But 6.5 rounds up to 7, so it isn't included and gets <. It's always ≤ on the left and < on the right.",
    "A quick way: take the rounding unit, **halve it**, then subtract and add. For 4.8 to 1 decimal place the unit is 0.1 and half is 0.05, so 4.75 ≤ x < 4.85. For 7000 to 1 significant figure the unit is 1000 and half is 500, so 6500 ≤ x < 7500.",
    "**Truncating** is different. It means chopping the digits off without rounding. 3.79 truncated to 1 decimal place is 3.7. So if a number is 3.7 after truncating, it started at 3.7 or more but less than 3.8: 3.7 ≤ x < 3.8.",
    { key: "Rounded: half a unit each side. Truncated: from the number itself up to one whole unit more." }],
  an: "Your age works by truncating. You say you're 15 from your 15th birthday until the day before your 16th. Nobody rounds up to 16 at fifteen and a half.",
  eg: { q: "A number y is 0.360 correct to 3 decimal places. Write down the error interval for y.", steps: [
    ["Unit = 0.001", "3 decimal places means thousandths. The 0 on the end tells you how accurate it is."],
    ["Half a unit = 0.0005", "The real value can be up to this far away on each side."],
    ["0.360 − 0.0005 = 0.3595 and 0.360 + 0.0005 = 0.3605", "Subtract for the lower end and add for the upper."],
    ["0.3595 ≤ y < 0.3605", "The lower end is included and the upper end isn't."]] },
  tryit: { q: "A number n is 52.6 after it has been truncated to 1 decimal place. Write the error interval for n.", a: "52.6 ≤ n < 52.7. With truncating the lower end is the number itself." },
  mis: ["Writing 6.49 as the upper end. 6.4999 also rounds to 6, so use 6.5 with a < sign.", "Using ≤ at both ends.", "Halving the wrong unit. For 4.8 the unit is 0.1, not 1."],
  qs: [
    ["n", 1, 1, "A plank is 83 cm long, to the nearest centimetre. What is its shortest possible length, in cm?", 82.5, 0, "Half a centimetre less than 83."],
    ["a", 2, 1, "A number x is 7.4 to 1 decimal place. Write the error interval for x.", "7.35 ≤ x < 7.45", "Half of 0.1 is 0.05. To type ≤, use <=."],
    ["a", 2, 2, "A number x is 2.16 to 2 decimal places. Write the error interval for x.", "2.155 ≤ x < 2.165", "Half of 0.01 is 0.005."],
    ["a", 2, 2, "A number x is 400 to 1 significant figure. Write the error interval for x.", "350 ≤ x < 450", "The unit is 100, so half is 50."],
    ["a", 2, 2, "A number x is truncated to 1 decimal place. The result is 9.3. Write the error interval for x.", "9.3 ≤ x < 9.4", "Truncating chops digits off, so x starts at 9.3."],
    ["m", 1, 2, "A crowd is 6200 to the nearest hundred. What is the largest number of people there could be?", "6249", "6250", "6299", "6200", "6250 would round up to 6300. People are whole numbers, so the largest is 6249."],
    ["t", 2, 3, "Ola says, \"8.0 and 8 have the same error interval.\" Is she right? Explain.", "No (1). 8.0 is to 1 decimal place, so 7.95 ≤ x < 8.05. 8 is to the nearest whole number, so 7.5 ≤ x < 8.5 (1)."]] });

MG("3.2", { t: "Adding, subtracting, multiplying and dividing fractions", ref: "N2, N8", mg: "fractions.php", pdf: "3-fractions.pdf",
  goals: ["Add and subtract fractions", "Multiply and divide fractions", "Work with mixed numbers"],
  body: [
    "You can only **add or subtract** fractions when the parts are the same size, which means the same denominator. {2//3} + {1//4}: change both to twelfths. {8//12} + {3//12} = {11//12}. The denominators don't get added, because twelfths plus twelfths are still twelfths.",
    "**Multiplying** is the easiest one. Top × top, bottom × bottom: {3//5} × {2//7} = {6//35}. The word \"of\" means the same thing: half of a third is {1//2} × {1//3} = {1//6}. You can cancel before you multiply if a top and a bottom share a factor.",
    "To **divide**, keep the first fraction, change ÷ to ×, and flip the second. {3//4} ÷ {2//5} = {3//4} × {5//2} = {15//8}. Flipping works because dividing by a half is the same as asking how many halves there are, and that's twice as many.",
    "**Mixed numbers** like 2{3//5} need to be changed into top-heavy fractions first. 2 wholes are 10 fifths, plus 3 more is 13 fifths: {13//5}. Turn it back at the end if the question asks for a mixed number: {15//8} = 1{7//8}.",
    { table: [["To...", "First", "Then"], ["add or subtract", "same denominator", "add or subtract the tops"], ["multiply", "nothing needed", "tops together, bottoms together"], ["divide", "flip the second one", "multiply"]] },
    { key: "Mixed numbers become top-heavy fractions before you do anything else." }],
  an: "You can't add 2 pounds and 3 euros and say you have 5 of something. You change them into the same currency first. A common denominator is the same currency for fractions.",
  eg: { q: "Work out 3{1//4} ÷ 1{5//8}", steps: [
    ["{13//4} ÷ {13//8}", "Make both top-heavy: 3 × 4 + 1 = 13 and 1 × 8 + 5 = 13."],
    ["{13//4} × {8//13}", "Keep the first, change the sign, flip the second."],
    ["{8//4}", "The 13s cancel."],
    ["2", "Simplify."]] },
  tryit: { q: "Work out 2{1//3} − 1{3//4}. Give your answer as a fraction.", a: "{7//3} − {7//4} = {28//12} − {21//12} = {7//12}." },
  mis: ["Adding the bottoms: {1//2} + {1//3} is {5//6}, not {2//5}.", "Finding a common denominator when multiplying. You don't need one.", "Flipping the first fraction, or both, when dividing."],
  qs: [
    ["a", 2, 1, "Work out {1//4} + {2//5}", "{13//20}", "{5//20} + {8//20}."],
    ["a", 2, 1, "Work out {5//6} − {3//8}", "{11//24}", "{20//24} − {9//24}."],
    ["a", 2, 1, "Work out {4//9} × {3//10}. Give your answer in its simplest form.", "{2//15}", "{12//90} = {2//15}."],
    ["a", 2, 2, "Work out {2//7} ÷ {4//5}. Give your answer in its simplest form.", "{5//14}", "{2//7} × {5//4} = {10//28} = {5//14}."],
    ["a", 3, 2, "Work out 1{2//3} × 2{1//10}. Give your answer as a top-heavy fraction in its simplest form.", "{7//2}", "{5//3} × {21//10} = {105//30} = {7//2}, which is 3{1//2}."],
    ["m", 3, 2, "Work out 2{3//4} + 1{5//6}", "4{7//12}", "3{8//10}", "3{7//12}", "4{5//12}", "{11//4} + {11//6} = {33//12} + {22//12} = {55//12} = 4{7//12}."],
    ["a", 3, 3, "Ed spends {2//5} of his money on rent and {1//4} on food. What fraction does he have left?", "{7//20}", "{8//20} + {5//20} = {13//20}, and 1 − {13//20} = {7//20}."],
    ["n", 3, 3, "A jug holds 3{3//4} litres. A glass holds {3//8} of a litre. How many glasses can be filled?", 10, 0, "{15//4} ÷ {3//8} = {15//4} × {8//3} = 10."]] });

MG("3.3", { t: "Estimating", ref: "N14, N15", mg: "estimating.php", pdf: "3-estimation.pdf",
  goals: ["Estimate an answer by rounding to 1 significant figure", "Divide by a decimal in an estimate", "Say whether an estimate is too big or too small"],
  body: [
    "An estimate is a quick, rough answer that you get by swapping awkward numbers for easy ones. The rule in exams is to round **every number to 1 significant figure** before doing anything else.",
    "{6.3 × 49.2//0.52} becomes {6 × 50//0.5} = {300//0.5} = 600. The exact answer is 596.07..., so the estimate is very close.",
    "Dividing by a decimal catches people out. **Dividing by 0.5 is the same as multiplying by 2**, because there are two halves in every whole. Dividing by 0.2 is multiplying by 5. Dividing by 0.1 is multiplying by 10. If you forget, make the bottom a whole number: {300//0.5} = {3000//5} = 600.",
    "**Too big or too small?** If you rounded numbers up in a multiplication or addition, the answer is too big: an **overestimate**. If you rounded them down, it's an **underestimate**. Be careful with the number you divide by. Making it bigger makes the answer smaller.",
    { key: "Show the rounded numbers. Most of the marks are for that line." }],
  an: "It's what you do in a shop. Three things at £3.95, £6.10 and £1.99 come to about £12, so you know a tenner won't be enough. You don't need the exact pennies to know that.",
  eg: { q: "A gardener earns £11.85 an hour and works 38 hours a week. (a) Estimate what she earns in a year of 52 weeks. (b) Is your estimate too big or too small?", steps: [
    ["£11.85 ≈ £10, 38 ≈ 40, 52 ≈ 50", "Round each to 1 significant figure."],
    ["10 × 40 × 50 = £20 000", "4 × 5 = 20, and then count the zeros."],
    ["Compare the changes", "11.85 went down a lot (about 16%). 38 went up a little (about 5%). 52 went down a little."],
    ["Too small", "Overall the numbers were rounded down more than up. The exact figure is £23 415.60."]] },
  tryit: { q: "Estimate {78.4 × 3.12//0.197}", a: "{80 × 3//0.2} = {240//0.2} = 1200. Dividing by 0.2 is the same as multiplying by 5." },
  mis: ["Working out the exact answer and rounding it. You get no marks for that.", "Rounding 0.52 to 1 or to 0. To 1 significant figure it's 0.5.", "Halving instead of doubling when you divide by 0.5."],
  qs: [
    ["n", 2, 1, "Estimate 31.2 × 5.87 by rounding each number to 1 significant figure.", 180, 0, "30 × 6."],
    ["n", 2, 1, "Estimate 612 ÷ 19.4 by rounding each number to 1 significant figure.", 30, 0, "600 ÷ 20."],
    ["n", 3, 2, "Estimate {4.89 × 28.3//0.47} by rounding each number to 1 significant figure.", 300, 0, "{5 × 30//0.5} = {150//0.5} = 300."],
    ["n", 3, 2, "Estimate {21.6 + 38.9//0.213} by rounding each number to 1 significant figure.", 300, 0, "{20 + 40//0.2} = {60//0.2} = 300."],
    ["m", 1, 2, "What is 40 ÷ 0.1?", "400", "4", "0.4", "40.1", "There are ten tenths in every whole."],
    ["n", 3, 3, "Estimate the area of a circle with a radius of 5.8 cm. Use π ≈ 3 and round the radius to 1 significant figure. Give your answer in cm².", 108, 0, "3 × 6² = 3 × 36 = 108."],
    ["t", 3, 3, "Rory estimates 4.8 × 19.1 as 5 × 20 = 100. Is this an overestimate or an underestimate? Give a reason.", "Overestimate (1). Both numbers were rounded up (1), so the product is bigger than the exact answer (1)."],
    ["t", 4, 3, "A tap fills 6.2 litres every minute. A pool holds 28 700 litres. Estimate how many hours it takes to fill the pool. Show your working.", "6.2 ≈ 6 and 28 700 ≈ 30 000 (1). 30 000 ÷ 6 = 5000 minutes (1). 5000 ÷ 60 (1) ≈ 83 hours, or about 80 hours (1)."]] });

MG("3.4", { t: "Writing and simplifying ratio", ref: "R4, R3, N11", mg: "writing-simplifying-ratio.php", pdf: "3-writing-and-simplifying-ratio.pdf",
  goals: ["Write a ratio in the right order", "Simplify it, including when the units are different", "Write a ratio in the form 1 : n, and link ratios to fractions"],
  body: [
    "A ratio compares the sizes of two or more parts. If there are 4 cats and 7 dogs, the ratio of cats to dogs is 4 : 7. **Order matters**: the numbers go in the same order as the words.",
    "Simplify a ratio like a fraction, by dividing every part by the same number. 18 : 24 divided by 6 is 3 : 4. With three parts, divide all three: 10 : 15 : 25 = 2 : 3 : 5.",
    "If there are **units**, make them the same first and then leave them out. 40p : £2 is 40 : 200, which is 1 : 5. If there are fractions or decimals, multiply to get rid of them: 0.5 : 3 = 1 : 6.",
    "For the form **1 : n**, divide both sides by the first number, even if the other one ends up as a decimal: 4 : 10 = 1 : 2.5.",
    "To turn a ratio into a **fraction of the whole**, add the parts to get the denominator. In 3 : 5 there are 8 parts, so the first is {3//8} of the total, not {3//5}. {3//5} compares the first part with the second.",
    { key: "Same order as the words. Same units before you simplify." }],
  an: "Squash that says \"1 part squash to 4 parts water\" works for a glass or a swimming pool. A ratio is about how the parts compare, not how much you've got.",
  eg: { q: "Ali has twice as many books as Bea. Bea has 3 times as many books as Cai. Write the ratio of Ali's books to Bea's to Cai's.", steps: [
    ["Let Cai have 1", "Start with the person who has the fewest. Picking an easy number makes it simple."],
    ["Bea has 3 × 1 = 3", "3 times as many as Cai."],
    ["Ali has 2 × 3 = 6", "Twice as many as Bea."],
    ["6 : 3 : 1", "Write them in the order the question asks for."]] },
  tryit: { q: "Write 750 g : 2 kg as a ratio in its simplest form.", a: "2 kg = 2000 g, so 750 : 2000. Divide both by 250 to get 3 : 8." },
  mis: ["Writing the numbers in the wrong order.", "Simplifying before the units match: 40p : £2 isn't 20 : 1.", "Using the other part as the denominator. In 3 : 5 the first part is {3//8} of the whole."],
  qs: [
    ["a", 1, 1, "Write 28 : 36 in its simplest form.", "7 : 9", "Divide both by 4."],
    ["a", 2, 1, "There are 12 girls and 18 boys in a class. Write the ratio of boys to girls in its simplest form.", "3 : 2", "Boys come first: 18 : 12."],
    ["a", 2, 2, "Write 45 minutes : 2 hours as a ratio in its simplest form.", "3 : 8", "45 : 120, then divide by 15."],
    ["a", 1, 2, "Write 5 : 12 in the form 1 : n.", "1 : 2.4", "Divide both by 5."],
    ["a", 1, 2, "The ratio of red to blue counters is 4 : 7. What fraction of the counters are red?", "{4//11}", "4 + 7 = 11 parts altogether."],
    ["a", 2, 2, "{3//10} of a group are adults. The rest are children. Write the ratio of adults to children.", "3 : 7", "If {3//10} are adults, {7//10} are children."],
    ["a", 2, 3, "Sam has 4 times as many stickers as Tia. Tia has half as many as Umar. Write the ratio of Sam's to Tia's to Umar's.", "4 : 1 : 2", "Let Tia have 1. Sam has 4 and Umar has 2."],
    ["n", 2, 3, "The ratio 15 : n is the same as 6 : 10. What is n?", 25, 0, "6 to 15 is × 2.5, and 10 × 2.5 = 25."]] });

MG("3.5", { t: "Sharing in a ratio", ref: "R5, R6", mg: "ratio.php", pdf: "3-sharing-ratio.pdf",
  goals: ["Share an amount in a given ratio", "Work back from one share to the others", "Use the difference between two shares"],
  body: [
    "Almost every ratio question comes down to the same thing: **find the value of one part**. What changes is what you're told.",
    { table: [["You're told", "Example, ratio 3 : 5", "One part"], ["the total", "they share £40", "40 ÷ 8 = £5"], ["one share", "the first gets £12", "12 ÷ 3 = £4"], ["the difference", "the second gets £14 more", "14 ÷ 2 = £7"]] },
    "For the **total**, add the parts together. For **one share**, use that person's number of parts. For the **difference**, subtract the parts. Then multiply one part by whatever you need.",
    "Drawing boxes helps. For 3 : 5, draw 3 boxes for the first person and 5 for the second. Every box is worth the same amount. You can see that the difference is 2 boxes.",
    "Check by adding the shares up, or by simplifying them to see whether you get back to the ratio.",
    { anim: "ratiobar" },
    { key: "Read carefully: is the number you're given the total, one share, or the difference?" }],
  an: "Dealing cards: \"3 for you, 5 for me, 3 for you, 5 for me\". Each round uses up 8 cards. Work out how many rounds you can do, and you know what everyone ends up with.",
  eg: { q: "Jay, Kim and Lou share some money in the ratio 2 : 5 : 4. Kim gets £21 more than Jay. How much do they share altogether?", steps: [
    ["5 − 2 = 3 parts", "The difference between Kim and Jay is 3 parts."],
    ["3 parts = £21, so 1 part = £7", "Divide to find one part."],
    ["2 + 5 + 4 = 11 parts", "The question asks for the total."],
    ["11 × 7 = £77", "Check: Jay has £14 and Kim has £35, which is £21 more."]] },
  tryit: { q: "The angles in a triangle are in the ratio 2 : 3 : 7. Find the largest angle.", a: "The total is 180° and there are 12 parts, so 1 part is 15°. The largest is 7 × 15 = 105°." },
  mis: ["Dividing by one of the numbers in the ratio instead of the total number of parts.", "Treating one person's share as the total.", "Giving one share when the question asks for the total, or the other way round."],
  qs: [
    ["n", 2, 1, "Share £72 in the ratio 5 : 4. What is the larger share, in pounds?", 40, 0, "72 ÷ 9 = 8, and 5 × 8 = 40."],
    ["n", 3, 1, "Share 150 sweets in the ratio 1 : 2 : 3. What is the largest share?", 75, 0, "150 ÷ 6 = 25, and 3 × 25 = 75."],
    ["n", 2, 2, "Amy and Ben share some money in the ratio 3 : 7. Amy gets £24. How much does Ben get, in pounds?", 56, 0, "24 ÷ 3 = 8, and 7 × 8 = 56."],
    ["n", 3, 2, "Green paint is made from blue and yellow in the ratio 3 : 5. There are 18 more litres of yellow than blue. How many litres of green paint is that?", 72, 0, "2 parts = 18, so 1 part is 9. 8 parts = 72."],
    ["n", 3, 2, "Concrete is made from cement, sand and gravel in the ratio 1 : 2 : 4. How many kg of sand are in 350 kg of concrete?", 100, 0, "350 ÷ 7 = 50, and 2 × 50 = 100."],
    ["n", 4, 3, "Zoe has £90. She shares it with her brother in the ratio 7 : 3 and keeps the larger share. She then spends {2//9} of her share. How much does she have left, in pounds?", 49, 0, "Her share is £63. {2//9} of 63 is 14, and 63 − 14 = 49."],
    ["n", 4, 3, "A drink is made from juice and water in the ratio 2 : 7. Max has 300 ml of juice and 980 ml of water. What is the most drink he can make, in ml?", 1260, 0, "The juice allows 150 ml for each part and the water allows 140 ml. The water runs out first, so 9 × 140 = 1260."],
    ["t", 3, 3, "A bag has red and blue counters in the ratio 4 : 5. Lena says, \"There could be 30 counters in the bag.\" Is she right? Explain.", "No (1). There are 9 parts (1), so the total has to be a multiple of 9, and 30 isn't (1)."]] });

const cook = tab([["Makes 12 pancakes"], ["240 g flour"], ["2 eggs"], ["600 ml milk"], ["30 g butter"]]);
MG("3.6", { t: "Proportion: recipes", ref: "R5, R7, R10", mg: "recipe-questions.php", pdf: "3-proportion.pdf",
  goals: ["Scale a recipe up or down", "Find the most you can make from what you have", "Choose the quickest route"],
  body: [
    "In a recipe everything stays in **direct proportion**. If you make twice as many, you need twice as much of everything. If you make a third as many, you need a third.",
    "**One method that always works:** divide to find the amount for one, then multiply by how many you want. This is called the unitary method.",
    { fig: cook },
    "For 30 pancakes: flour for one is 240 ÷ 12 = 20 g, so for 30 it's 20 × 30 = 600 g. A quicker way here is to notice that 30 is 12 + 12 + 6, which is two and a half times the recipe: 240 × 2.5 = 600 g.",
    "When you have a cupboard with a fixed amount of each ingredient, work out **how many you could make from each one separately**. The answer is the **smallest**, because you stop when the first ingredient runs out.",
    { key: "Limited ingredients: work out each one, then take the smallest." }],
  an: "If you have 10 slices of bread and 3 slices of cheese, you can only make 3 cheese sandwiches. It doesn't matter how much bread you have. The first thing to run out decides.",
  eg: { q: "Using the pancake recipe above, Mo has 1 kg of flour, 7 eggs, 1.8 litres of milk and 100 g of butter. What is the most pancakes he can make?", steps: [
    ["Flour: 1000 ÷ 240 = 4.16 batches", "Change 1 kg to 1000 g first."],
    ["Eggs: 7 ÷ 2 = 3.5. Milk: 1800 ÷ 600 = 3. Butter: 100 ÷ 30 = 3.33", "Do the same for the others."],
    ["Milk is the smallest: 3 batches", "The milk runs out first."],
    ["3 × 12 = 36 pancakes", "Change batches back into pancakes."]] },
  tryit: { q: "A recipe for 8 people uses 300 g of rice. How much is needed for 14 people?", a: "300 ÷ 8 = 37.5 g each, and 37.5 × 14 = 525 g." },
  mis: ["Adding instead of multiplying. Going from 12 to 18 people isn't \"add 6 g\" to each ingredient. It's × 1.5.", "Using the ingredient you have most of.", "Mixing up kg and g."],
  qs: [
    ["n", 2, 1, "This recipe makes 12 pancakes. How much milk is needed for 18 pancakes, in ml?" + cook, 900, 0, "600 × 1.5."],
    ["n", 2, 2, "This recipe makes 12 pancakes. How much flour is needed for 7 pancakes, in g?" + cook, 140, 0, "240 ÷ 12 = 20, and 20 × 7 = 140."],
    ["n", 2, 2, "This recipe makes 12 pancakes. Ada uses 75 g of butter. How many pancakes does she make?" + cook, 30, 0, "75 ÷ 30 = 2.5 batches, and 2.5 × 12 = 30."],
    ["n", 2, 1, "5 pens cost £3.25. How much do 8 pens cost, in pounds?", 5.2, 0, "£0.65 each, times 8."],
    ["n", 3, 2, "A machine makes 420 bolts in 6 minutes. How long does it take to make 1750 bolts, in minutes?", 25, 0, "70 a minute, and 1750 ÷ 70 = 25."],
    ["n", 3, 3, "16 biscuits need 200 g of flour and 120 g of sugar. Eve has 650 g of flour and 330 g of sugar. What is the most biscuits she can make?", 44, 0, "Flour: 12.5 g each, so 52. Sugar: 7.5 g each, so 44. The sugar runs out first."],
    ["t", 3, 3, "A recipe for 6 people needs 450 g of potatoes. Finn has 1.4 kg of potatoes. Does he have enough for 20 people? Show your working.", "450 ÷ 6 = 75 g each (1). 75 × 20 = 1500 g (1). No, because 1.4 kg is only 1400 g (1)."]] });

MG("3.7", { t: "Percentages of amounts", ref: "R9, N12, R16", mg: "percentages.php", pdf: "3-percentages.pdf",
  goals: ["Find a percentage with and without a calculator", "Increase or decrease by a percentage", "Work out simple interest"],
  body: [
    "**Without a calculator**, build the percentage out of easy ones. 50% is half. 10% is ÷ 10. 5% is half of that. 1% is ÷ 100. So 35% of 80 is 3 lots of 10% (24) plus 5% (4), which is 28.",
    "**With a calculator**, change the percentage to a decimal and multiply. 17% of 240 = 0.17 × 240 = 40.8. \"Of\" means multiply.",
    "To **increase or decrease** by a percentage, find the percentage and then add it or take it off. A quicker way is a **multiplier**. After a 12% increase you have 112% of what you started with, so multiply by 1.12. After a 12% decrease you have 88%, so multiply by 0.88.",
    "**Simple interest** is the same amount every year, worked out on the money you started with. £500 at 3% a year simple interest earns £15 each year, so £60 in 4 years.",
    "To write one number **as a percentage** of another, make a fraction and multiply by 100: 27 out of 45 is {27//45} × 100 = 60%.",
    { key: "Up 8%: × 1.08. Down 8%: × 0.92." }],
  an: "10% is like a £10 note, 5% is a £5 note and 1% is a £1 coin. You can pay any amount by picking the right mixture.",
  eg: { q: "A laptop costs £650 plus 20% VAT. In a sale there is 15% off the total. What is the sale price?", steps: [
    ["£650 × 1.2 = £780", "Adding 20% gives 120% of the price."],
    ["£780 × 0.85 = £663", "Taking 15% off leaves 85%. It's 15% of the £780, not of the £650."],
    ["Check: 15% of 780 is 78 + 39 = 117, and 780 − 117 = 663", "10% plus 5%, done the other way."]] },
  tryit: { q: "Work out 65% of £320 without a calculator.", a: "50% is 160. 10% is 32. 5% is 16. Total £208." },
  mis: ["Finding 20% by dividing by 20. 20% is a fifth, so divide by 5.", "Using 1.8 for an 8% increase. It's 1.08.", "Stopping at the percentage when the question asks for the new price."],
  qs: [
    ["n", 1, 1, "Work out 30% of 90", 27, 0, "10% is 9."],
    ["n", 2, 1, "Work out 45% of 160", 72, 0, "40% is 64 and 5% is 8."],
    ["n", 2, 1, "Work out 7% of £38.50. Give your answer in pounds, to the nearest penny.", 2.7, 0, "0.07 × 38.5 = 2.695, which rounds to £2.70."],
    ["n", 2, 2, "Increase £240 by 15%. Give your answer in pounds.", 276, 0, "240 × 1.15."],
    ["n", 2, 2, "A £85 jacket is reduced by 20%. What is the sale price, in pounds?", 68, 0, "85 × 0.8."],
    ["n", 3, 2, "Bella puts £1200 in an account that pays 2.5% simple interest each year. How much interest does she earn in 3 years, in pounds?", 90, 0, "2.5% of 1200 is 30, and 3 × 30 = 90."],
    ["n", 2, 2, "Theo gets 34 out of 40 in a test. What is that as a percentage?", 85, 0, "{34//40} × 100."],
    ["t", 3, 3, "A £60 game is sold in two shops. Shop A takes off {1//4}. Shop B takes off 10%, and then another 15% off the new price. Which shop is cheaper? Show your working.", "Shop A: £45 (1). Shop B: £54, then £54 × 0.85 = £45.90 (1). Shop A is cheaper, by 90p (1)."]] });

MG("3.8", { t: "Percentage change", ref: "R9", mg: "percentage-change.php", pdf: "3-percentage-change.pdf",
  goals: ["Work out a percentage increase or decrease", "Work out percentage profit and loss", "Know which number to divide by"],
  body: [
    "Going from £10 to £15 and going from £100 to £105 are both a £5 rise, but the first is a much bigger deal. A percentage change compares the change with **what you started with**.",
    { key: "Percentage change = {change//original} × 100" },
    "The steps never change. Subtract to find the **change**. Divide by the **original**, which is the older or starting value. Multiply by 100.",
    "For **profit and loss**, the original is what was paid for it, the cost price. If you buy something for £40 and sell it for £52, the profit is £12 and the percentage profit is {12//40} × 100 = 30%.",
    "If you buy in bulk and sell one at a time, work out the total money in and the total money out first, then compare the two totals.",
    "Going up and then down by the same percentage **doesn't** bring you back. £100 up 10% is £110. Then down 10% is £99, because the second 10% is of a bigger number."],
  an: "If you grow 10 cm it hardly shows on a tree, but it's amazing on a mouse. How big a change feels depends on how big you were at the start.",
  eg: { q: "Dev buys a box of 60 lollies for £15. He sells 45 of them for 40p each and the rest for 20p each. Work out his percentage profit.", steps: [
    ["45 × 40p = £18 and 15 × 20p = £3", "Find the money he gets from each group."],
    ["£18 + £3 = £21", "This is the total he takes."],
    ["Profit = 21 − 15 = £6", "Subtract what he paid."],
    ["{6//15} × 100 = 40%", "Divide by the cost, not by the amount he took."]] },
  tryit: { q: "The population of a village falls from 640 to 560. What is the percentage decrease?", a: "The change is 80. {80//640} × 100 = 12.5% decrease." },
  mis: ["Dividing by the new amount instead of the original.", "Forgetting to subtract, and finding {new//original} × 100.", "Giving the change in pounds when the question asks for a percentage."],
  qs: [
    ["n", 2, 1, "A phone bill goes from £20 to £23. What is the percentage increase?", 15, 0, "{3//20} × 100."],
    ["n", 2, 1, "A car goes down in value from £8000 to £6800. What is the percentage decrease?", 15, 0, "{1200//8000} × 100."],
    ["n", 3, 2, "Kai buys a bike for £160 and sells it for £212. What is his percentage profit?", 32.5, 0, "{52//160} × 100."],
    ["n", 3, 2, "A house was bought for £245 000 and sold for £259 000. What was the percentage profit? Give your answer to 1 decimal place.", R(14 / 245 * 100, 1), 0, "{14 000//245 000} × 100 = 5.714..."],
    ["n", 4, 3, "Fay buys 24 cans for £9.60. She sells them all for 55p each. What is her percentage profit?", 37.5, 0, "24 × 55p = £13.20. The profit is £3.60, and {3.60//9.60} × 100 = 37.5."],
    ["m", 1, 2, "Sales went from 50 to 80. Which calculation gives the percentage increase?", "{30//50} × 100", "{30//80} × 100", "{80//50} × 100", "{50//80} × 100", "The change goes on top and the original goes on the bottom."],
    ["t", 3, 3, "A shop puts the price of a £200 table up by 20%, then takes 20% off in a sale. The owner says, \"It's back to £200.\" Is he right? Show your working.", "£200 × 1.2 = £240 (1). £240 × 0.8 = £192 (1). No, it's £8 less, because the second 20% is of a bigger amount (1)."]] });

MG("3.9", { t: "Exchange rates", ref: "R1, R10, R11", mg: "exchange-rates.php", pdf: "3-exchange-rates.pdf",
  goals: ["Change pounds into another currency", "Change it back again", "Compare prices in two countries"],
  body: [
    "An exchange rate tells you what one unit of a currency is worth in another. £1 = €1.15 means that every pound gets you 1.15 euros.",
    "**From pounds to the other currency, multiply.** You have 250 lots of £1, and each one is worth €1.15: 250 × 1.15 = €287.50.",
    "**From the other currency back to pounds, divide.** How many lots of €1.15 are there in €92? 92 ÷ 1.15 = £80.",
    "To **compare two prices**, change one of them so that they're both in the same currency. It doesn't matter which one you change. Give the final answer in the currency the question asks for.",
    "Always ask whether the answer makes sense. If £1 is worth more than one euro, you should end up with more euros than pounds. If your answer goes the wrong way, you've multiplied when you should have divided.",
    { key: "£ to foreign: ×. Foreign to £: ÷. (When the rate is given as £1 = ...)" }],
  an: "It's like swapping stickers in a playground where one gold sticker is worth 3 silver ones. Hand over 5 gold and you get 15 silver. To get back to gold you count how many 3s you have.",
  eg: { q: "A watch costs £140 in London and $165 in New York. The exchange rate is £1 = $1.25. In which city is it cheaper, and by how much in pounds?", steps: [
    ["165 ÷ 1.25 = £132", "Change the New York price into pounds, because the answer has to be in pounds."],
    ["£132 < £140", "Now they can be compared."],
    ["140 − 132 = £8", "It's cheaper in New York, by £8."]] },
  tryit: { q: "£1 = 185 yen. A hotel costs 27 750 yen a night. How much is a 3-night stay in pounds?", a: "27 750 ÷ 185 = £150 a night. 3 × 150 = £450." },
  mis: ["Multiplying in both directions.", "Comparing prices in different currencies without changing one.", "Forgetting to round money to 2 decimal places."],
  qs: [
    ["n", 2, 1, "£1 = €1.18. Change £350 into euros.", 413, 0, "350 × 1.18."],
    ["n", 2, 1, "£1 = $1.30. Change $520 into pounds.", 400, 0, "520 ÷ 1.3."],
    ["n", 2, 2, "£1 = 42.5 Turkish lira. A meal costs 1020 lira. How much is that in pounds?", 24, 0, "1020 ÷ 42.5."],
    ["n", 4, 2, "£1 = €1.20. Isla changes £500 into euros and spends €474. She changes the rest back at the same rate. How many pounds does she get?", 105, 0, "€600 − €474 = €126, and 126 ÷ 1.2 = 105."],
    ["n", 3, 3, "A pair of trainers costs £72 in England and €81.60 in Spain. £1 = €1.20. How much cheaper are they in Spain, in pounds?", 4, 0, "81.60 ÷ 1.2 = £68."],
    ["m", 2, 2, "£1 = $1.25. A bank only gives $20 notes. Nia has £200. What is the most $20 notes she can get?", "12", "13", "10", "12.5", "200 × 1.25 = $250, and 250 ÷ 20 = 12.5, so 12 whole notes."],
    ["t", 3, 3, "In London you can get £1 = $1.27. In New York you can get $1 = £0.78. Where do you get more dollars for £300? Show your working.", "London: 300 × 1.27 = $381 (1). New York: 300 ÷ 0.78 = $384.62 (1). You get more in New York (1)."]] });

const inch = (n = {}) => graph({ x: [0, 10, 2], y: [0, 25, 5], sub: 2, h: 270, w: 320, xl: "inches", yl: "centimetres", fns: [{ f: x => 2.5 * x }], alt: "Conversion graph: a straight line from 0, 0 to 10 inches, 25 centimetres", ...n });
MG("3.10", { t: "Conversions and units", ref: "R1, R11, G14, A14", mg: "conversions-and-units.php", pdf: "3-conversions-and-units.pdf",
  goals: ["Read a conversion graph in both directions", "Convert units of area and volume", "Convert a speed such as km/h to m/s"],
  body: [
    "A **conversion graph** is a straight line that changes one unit into another. Go up from the axis you know to the line, then across to the axis you want.",
    { fig: inch({ lines: [[6, 0, 6, 15, "gl"], [0, 15, 6, 15, "gl"]] }), cap: "Up from 6 inches, then across: about 15 cm." },
    "If the number is **off the graph**, read an easy smaller value and scale it. 10 inches is 25 cm, so 40 inches is 4 × 25 = 100 cm.",
    "**Area** units trip people up. 1 m = 100 cm, but 1 m² is a square 100 cm by 100 cm, so it's 100 × 100 = **10 000 cm²**. And 1 m³ is 100 × 100 × 100 = **1 000 000 cm³**. In the same way, 1 cm² = 100 mm² and 1 cm³ = 1000 mm³.",
    "For a **speed**, change one unit at a time. 72 km/h: 72 km is 72 000 m, so it's 72 000 m in an hour. An hour is 60 × 60 = 3600 seconds, so 72 000 ÷ 3600 = 20 m/s.",
    { key: "Square the length conversion for area. Cube it for volume." }],
  an: "Tile a square metre of floor with 1 cm tiles. You'd need 100 along the bottom, and then 100 rows of them. That's 10 000 tiles, not 100.",
  eg: { q: "A field has an area of 0.35 km². What is that in m²?", steps: [
    ["1 km = 1000 m", "Start with the length."],
    ["1 km² = 1000 × 1000 = 1 000 000 m²", "Square it for area."],
    ["0.35 × 1 000 000 = 350 000 m²", "Metres squared are smaller, so there are more of them: multiply."]] },
  tryit: { q: "Change 15 m/s to km/h.", a: "In an hour: 15 × 3600 = 54 000 m. 54 000 ÷ 1000 = 54 km/h." },
  mis: ["Using 100 for m² to cm². It's 10 000.", "Reading the wrong axis.", "Dividing by 60 instead of 3600 for hours to seconds."],
  qs: [
    ["n", 1, 1, "Use the graph to change 4 inches to centimetres." + inch(), 10, .5, "Up from 4 and across to 10."],
    ["n", 1, 2, "Use the graph to change 20 cm to inches." + inch(), 8, .2, "Across from 20 and down to 8."],
    ["n", 2, 2, "Use the graph to change 60 inches to centimetres." + inch(), 150, 5, "10 inches is 25 cm, and 25 × 6 = 150."],
    ["n", 1, 2, "Change 3 m² to cm².", 30000, 0, "3 × 10 000."],
    ["n", 1, 2, "Change 850 mm² to cm².", 8.5, 0, "1 cm² = 100 mm²."],
    ["n", 1, 3, "Change 2.4 cm³ to mm³.", 2400, 0, "1 cm³ = 1000 mm³."],
    ["n", 3, 3, "Change 90 km/h to m/s.", 25, 0, "90 000 ÷ 3600."]] });

MG("3.11", { t: "Scale drawings and maps", ref: "R2, G15", mg: "scale-drawing.php", pdf: "3-scale-drawings.pdf",
  goals: ["Use a scale like 1 : 50 000", "Go from the map to real life and back", "Estimate a height from a picture"],
  body: [
    "A scale of **1 : 50 000** means that 1 cm on the map is 50 000 cm in real life. The units are the same on both sides, so you can use any unit you like. Centimetres are best, because that's what you measure with.",
    "**Map to real life: multiply.** 6 cm on the map is 6 × 50 000 = 300 000 cm. Then change to sensible units: ÷ 100 gives 3000 m, and ÷ 1000 gives 3 km.",
    "**Real life to map: divide.** But change the real distance to centimetres first. 8 km = 8000 m = 800 000 cm, and 800 000 ÷ 50 000 = 16 cm.",
    "A shortcut worth knowing: 1 km is 100 000 cm. So at 1 : 100 000, 1 cm on the map is 1 km. At 1 : 50 000, 1 cm is half a kilometre.",
    "Some scales are written with units, like \"1 cm represents 5 m\". Those are easier: just multiply by 5 and the answer is in metres.",
    "In **estimating** questions, a man stands next to a building. Take the man's height as about 1.8 m, measure how many times taller the building is, and multiply.",
    { key: "km to cm is × 100 000." }],
  an: "Toy cars often say 1 : 43 on the bottom. The real car is 43 times longer. Lay 43 of the toys end to end and you'd have the length of the real thing.",
  eg: { q: "Two towns are 14 km apart. How far apart are they on a map with a scale of 1 : 200 000?", steps: [
    ["14 km = 14 000 m = 1 400 000 cm", "Change to centimetres first: × 1000, then × 100."],
    ["1 400 000 ÷ 200 000 = 7", "The map is smaller, so divide by the scale."],
    ["7 cm", "A sensible length for a map."]] },
  tryit: { q: "A model plane is 18 cm long. Its scale is 1 : 250. How long is the real plane, in metres?", a: "18 × 250 = 4500 cm = 45 m." },
  mis: ["Leaving the answer in centimetres when the question wants km.", "Dividing by 1000 to get from cm to km. It's 100 000.", "Multiplying when going from real life to the map."],
  qs: [
    ["n", 2, 1, "A map has a scale of 1 cm to 4 km. Two villages are 7.5 cm apart on the map. How far apart are they really, in km?", 30, 0, "7.5 × 4."],
    ["n", 3, 2, "A map has a scale of 1 : 25 000. A path is 12 cm long on the map. How long is the real path, in km?", 3, 0, "12 × 25 000 = 300 000 cm = 3 km."],
    ["n", 2, 1, "A model car is 9 cm long. The scale is 1 : 50. How long is the real car, in metres?", 4.5, 0, "9 × 50 = 450 cm."],
    ["n", 3, 2, "A map has a scale of 1 : 40 000. A lake is 2 km long. How long is it on the map, in cm?", 5, 0, "200 000 ÷ 40 000."],
    ["n", 2, 2, "In a photo a man is 2 cm tall and a tree is 9 cm tall. The man is really 1.8 m tall. Estimate the real height of the tree, in metres.", 8.1, .2, "The tree is 4.5 times as tall: 4.5 × 1.8."],
    ["a", 2, 3, "On a map, 5 cm stands for 1 km. Write the scale in the form 1 : n.", "1 : 20000", "5 cm : 100 000 cm = 1 : 20 000. Type it without spaces in the number."],
    ["n", 3, 3, "A rectangular field is 6 cm by 4 cm on a plan with a scale of 1 : 2000. What is the perimeter of the real field, in metres?", 400, 0, "120 m by 80 m, so 2 × 200 = 400."]] });

MG("3.12", { t: "Best buys", ref: "R5, R11, N13", mg: "best-buys.php", pdf: "3-best-buys.pdf",
  goals: ["Compare the value of different packs", "Choose a sensible amount to compare", "Write a clear conclusion"],
  body: [
    "To decide which pack is better value, you need a **fair comparison**. Either compare the price of the same amount, or compare how much you get for the same money.",
    "**Price for one unit.** Divide the price by the amount. 6 rolls for £2.70 is 45p each. 9 rolls for £3.78 is 42p each. The lower price is better value.",
    "**Same amount.** Sometimes it's easier without a calculator to match the sizes. 6 and 9 both go into 18: 3 packs of 6 cost £8.10 and 2 packs of 9 cost £7.56. The 9-pack wins again.",
    "Either works, but **say what you worked out** and finish with a sentence. Something like \"42p for each roll is cheaper than 45p, so the pack of 9 is better value\" gets the final mark. Numbers on their own don't.",
    "Watch out for offers: \"3 for 2\", \"20% extra free\" and \"10% off\". Work out what you really pay and what you really get before you compare.",
    { key: "Pence for each one: lowest wins. Amount for each penny: highest wins." }],
  an: "You can't tell who's the better runner if one ran 100 m and the other ran 400 m. You'd make them run the same distance. Best buys need the same trick.",
  eg: { q: "Shampoo comes in a 250 ml bottle for £2.20 and a 400 ml bottle for £3.80 with 10% off. Which is better value?", steps: [
    ["£3.80 × 0.9 = £3.42", "Find the real price of the big bottle first."],
    ["Small: 220 ÷ 250 = 0.88p for each ml", "Work in pence. It keeps the numbers friendly."],
    ["Large: 342 ÷ 400 = 0.855p for each ml", "Do the division the same way round."],
    ["The 400 ml bottle is better value", "0.855p is less than 0.88p for the same amount."]] },
  tryit: { q: "Tea bags: 80 for £2.40, or 120 for £3.48. Which is better value?", a: "240 ÷ 80 = 3p each and 348 ÷ 120 = 2.9p each. The box of 120 is better value." },
  mis: ["Picking the cheaper pack instead of the better value.", "Dividing one price by amount and the other amount by price.", "Not writing a conclusion."],
  qs: [
    ["n", 2, 1, "A pack of 12 eggs costs £2.76. How much is that for each egg, in pence?", 23, 0, "276 ÷ 12."],
    ["m", 3, 2, "Which is the best value for rice?", "5 kg for £6.50", "1 kg for £1.45", "2 kg for £2.80", "500 g for £0.75", "£1.30, £1.45, £1.40 and £1.50 for each kg."],
    ["m", 2, 2, "Juice costs £1.60 for 1 litre. Which offer is the same value?", "1.5 litres for £2.40", "2 litres for £3.00", "750 ml for £1.35", "250 ml for £0.45", "2.40 ÷ 1.5 = £1.60 a litre."],
    ["n", 2, 2, "Yoghurts cost 60p each, or 3 for the price of 2. How much is each yoghurt in the offer, in pence?", 40, 0, "3 cost £1.20."],
    ["t", 3, 2, "Coffee: a 200 g jar costs £5.40 and a 300 g jar costs £7.80. Which is better value? Show your working.", "540 ÷ 200 = 2.7p for each gram (1). 780 ÷ 300 = 2.6p for each gram (1). The 300 g jar is better value (1)."],
    ["t", 4, 3, "Box A has 400 g of cereal plus 25% extra free, for £3.50. Box B has 600 g for £4.80 with {1//8} off. Which is better value? Show your working.", "Box A: 500 g for £3.50 (1), which is 0.7p for each gram. Box B: £4.80 − £0.60 = £4.20 (1), and 420 ÷ 600 = 0.7p for each gram (1). They're the same value (1)."]] });

MG("3.13", { t: "Substitution", ref: "A2, A3", mg: "substitution.php", pdf: "3-substitution.pdf",
  goals: ["Put numbers into an expression or formula", "Deal with negatives and powers", "Use formulas from geometry and science"],
  body: [
    "Substitution means swapping a letter for a number, like bringing on a substitute in football. The letter goes off and the number takes exactly the same place.",
    "**Put brackets round the number** when you swap it in. If a = 5, then 4a becomes 4(5) = 20. It isn't 45. Brackets are even more useful for negatives: if x = −3, then x² is (−3)² = 9.",
    "Then follow **BIDMAS**. In 2x² with x = 4, square first and then double: 2 × 16 = 32. It isn't (2 × 4)² = 64, because the power only belongs to the x.",
    "Remember that letters next to each other are multiplied, and a fraction line means divide. For ½(a + b)h with a = 3, b = 7 and h = 4: ½ × 10 × 4 = 20.",
    "Take care when you subtract a negative. If p = 5 and q = −2, then p − 3q = 5 − 3(−2) = 5 + 6 = 11.",
    { key: "Brackets round every number you put in." }],
  an: "A formula is a machine with slots marked with letters. Drop the right number into each slot, turn the handle in the right order, and the answer falls out.",
  eg: { q: "s = ut + ½at². Find s when u = 6, a = −4 and t = 5.", steps: [
    ["s = (6)(5) + ½(−4)(5)²", "Swap each letter for its number, in brackets."],
    ["s = 30 + ½(−4)(25)", "Powers first: 5² = 25. Only the t is squared."],
    ["s = 30 + (−50)", "½ × −4 = −2, and −2 × 25 = −50."],
    ["s = −20", "Adding a negative is the same as subtracting."]] },
  tryit: { q: "Work out 3x² − 2y when x = −2 and y = 7.", a: "3(−2)² − 2(7) = 3 × 4 − 14 = −2." },
  mis: ["Writing 4a as 45 when a = 5.", "Squaring too much: 3x² isn't (3x)².", "Losing a minus sign: −3 squared is 9."],
  qs: [
    ["n", 2, 1, "Work out 5a + 2b when a = 4 and b = 7", 34, 0, "20 + 14."],
    ["n", 2, 1, "Work out 3m − 4n when m = 6 and n = −2", 26, 0, "18 − (−8) = 26."],
    ["n", 2, 2, "Work out 2x² when x = 5", 50, 0, "2 × 25."],
    ["n", 2, 2, "Work out p(q − 3) when p = −4 and q = 10", -28, 0, "−4 × 7."],
    ["n", 2, 2, "v = u + at. Find v when u = 12, a = 3 and t = 4.5", 25.5, 0, "12 + 13.5."],
    ["n", 2, 2, "A = ½(a + b)h. Find A when a = 7, b = 11 and h = 6", 54, 0, "½ × 18 × 6."],
    ["n", 2, 3, "Work out y² − 5y when y = −3", 24, 0, "9 − (−15) = 24."],
    ["n", 3, 3, "T = 4k − 9. Find k when T = 23", 8, 0, "4k = 32."]] });

MG("3.14", { t: "Solving equations", ref: "A17", mg: "solving-equations.php", pdf: "3-solving-equations.pdf",
  goals: ["Solve an equation with two steps", "Solve one with brackets or a fraction", "Solve one with the letter on both sides"],
  body: [
    "With two steps, think about what's been done to the letter and **undo it in reverse order**. In 3x + 4 = 19, x was multiplied by 3 and then 4 was added. So take off the 4 first (3x = 15), then divide by 3 (x = 5).",
    "**Brackets:** multiply them out first. 4(x − 2) = 20 becomes 4x − 8 = 20, so 4x = 28 and x = 7. If the outside number divides nicely, you can divide by it first: x − 2 = 5.",
    "**Fractions:** multiply both sides by the bottom to clear it. In {x + 3//2} = 7 everything on the top is over 2, so multiply by 2 first: x + 3 = 14, x = 11. In {x//2} + 3 = 7 only the x is over 2, so take off the 3 first: {x//2} = 4, x = 8.",
    "**Letters on both sides:** collect the letters on the side that has more of them. 7x − 3 = 4x + 9: take 4x from both sides to get 3x − 3 = 9. Now it's an ordinary two-step equation: 3x = 12, x = 4.",
    { anim: "balance" },
    { key: "Remove the smaller number of letters first, so you don't end up with a negative." }],
  an: "Unwrapping a present: the ribbon went on last, so it comes off first. Then the paper, then the box. The letter is inside.",
  eg: { q: "Solve 5(x + 2) = 2x − 8", steps: [
    ["5x + 10 = 2x − 8", "Multiply out the bracket. Both terms are multiplied by 5."],
    ["3x + 10 = −8", "Take 2x from both sides."],
    ["3x = −18", "Take 10 from both sides. −8 − 10 is −18."],
    ["x = −6", "Divide by 3. Check: 5 × −4 = −20, and 2 × −6 − 8 = −20."]] },
  tryit: { q: "Solve 11 − 2x = 3", a: "Add 2x to both sides: 11 = 3 + 2x. So 2x = 8 and x = 4." },
  mis: ["Dividing before you deal with the number that was added: in 3x + 4 = 19 don't start with 19 ÷ 3.", "Only multiplying the first term in a bracket.", "Changing the sign wrongly. If you take 2x off one side, take 2x off the other."],
  qs: [
    ["n", 2, 1, "Solve 4x + 7 = 31", 6, 0, "4x = 24."],
    ["n", 2, 1, "Solve 6y − 5 = 28", 5.5, 0, "6y = 33."],
    ["n", 2, 2, "Solve {w//3} − 2 = 5", 21, 0, "{w//3} = 7."],
    ["n", 2, 2, "Solve {n + 5//4} = 3", 7, 0, "n + 5 = 12."],
    ["n", 3, 2, "Solve 3(2a − 1) = 27", 5, 0, "6a − 3 = 27, so 6a = 30."],
    ["n", 3, 2, "Solve 9x − 4 = 5x + 14", 4.5, 0, "4x = 18."],
    ["n", 3, 3, "Solve 20 − 3x = 2x + 5", 3, 0, "Add 3x: 20 = 5x + 5, so 5x = 15."],
    ["n", 3, 3, "Solve 2(3x + 5) = 4(x − 2)", -9, 0, "6x + 10 = 4x − 8, so 2x = −18."]] });

const lin = (o) => graph({ x: [-3, 3, 1], y: [-6, 8, 2], h: 290, w: 260, sub: 1, ...o });
MG("3.15", { t: "Drawing straight-line graphs", ref: "A8, A9", mg: "lineargraphs.php", pdf: "3-linear-graphs.pdf",
  goals: ["Complete a table of values", "Plot the points and draw the line", "Use the graph to read off values"],
  body: [
    "An equation like y = 2x + 1 is a rule that links x and y. There are endless pairs of numbers that fit it. If you plot them, they all lie on one straight line.",
    "Make a **table of values**. Take each x, put it into the rule, and write down the y. For x = −2: 2 × −2 + 1 = −3.",
    { fig: tab([["x", "−2", "−1", "0", "1", "2", "3"], ["y", "−3", "−1", "1", "3", "5", "7"]], "row") },
    { fig: lin({ fns: [{ f: x => 2 * x + 1 }], pts: [-2, -1, 0, 1, 2, 3].map(x => [x, 2 * x + 1]), alt: "The line y = 2x + 1 with its points plotted" }), cap: "y = 2x + 1. The y values go up by 2 each time." },
    "The y values should go up or down by the **same amount** each time. If one breaks the pattern, or a point is out of line, check it. It's nearly always a slip with a negative.",
    "Draw the line with a **ruler**, right across the whole grid you've been given. Don't stop at the last point and don't join the points freehand.",
    "For a line like x + y = 4, think of pairs that add up to 4: (0, 4), (1, 3), (4, 0).",
    { key: "Three points is enough to draw a line and spot a mistake. The table usually gives you more." }],
  an: "The equation is a rule for a dance and the points are the dancers. If they all follow the rule they end up in a perfectly straight row. One out of line stands out at once.",
  eg: { q: "Complete the table for y = 3 − 2x and say where the line crosses the y-axis." + tab([["x", "−1", "0", "1", "2", "3"], ["y", "", "", "", "", ""]], "row"), steps: [
    ["x = −1: 3 − 2(−1) = 5", "Taking away −2 is adding 2."],
    ["x = 0: 3, x = 1: 1", "Carry on putting each x into the rule."],
    ["x = 2: −1, x = 3: −3", "The pattern goes down by 2 each time, so these fit."],
    ["Crosses at (0, 3)", "On the y-axis x is 0, so read off the y value there."]] },
  tryit: { q: "Is the point (4, 9) on the line y = 3x − 3?", a: "Put in x = 4: 3 × 4 − 3 = 9. Yes, it is." },
  mis: ["Slipping up with negatives in the table: 3 − 2 × −1 is 5, not 1.", "Drawing a line that stops at the first and last points when the question says from x = −3 to x = 3.", "Plotting (y, x) instead of (x, y)."],
  qs: [
    ["n", 1, 1, "y = 4x − 3. What is y when x = 2?", 5, 0, "8 − 3."],
    ["n", 1, 2, "y = 4x − 3. What is y when x = −1?", -7, 0, "−4 − 3."],
    ["n", 1, 2, "y = 6 − 3x. What is y when x = −2?", 12, 0, "6 + 6."],
    ["m", 2, 2, "Which equation does this line show?" + lin({ fns: [{ f: x => x + 2 }], alt: "A straight line through (0, 2) and (2, 4)" }), "y = x + 2", "y = 2x", "y = 2x + 2", "y = x − 2", "It goes through (0, 2), (1, 3) and (2, 4). y is always 2 more than x."],
    ["n", 1, 2, "Use the graph to find x when y = 6." + lin({ fns: [{ f: x => 2 * x + 2 }], alt: "A straight line through (−2, −2) and (3, 8)" }), 2, .1, "Go across from y = 6 to the line, then down."],
    ["m", 1, 2, "Which point is on the line x + y = 7?", "(9, −2)", "(3, 5)", "(7, 7)", "(−2, 5)", "9 + −2 = 7."],
    ["t", 4, 2, "Draw the graph of y = 2x − 3 for values of x from −1 to 4.", "Table: −5, −3, −1, 1, 3, 5 (2). Points plotted correctly (1). A straight line through all of them, drawn with a ruler from x = −1 to x = 4 (1)."]] });

MG("3.16", { t: "Circles: area and circumference", ref: "G9, G17, N8", mg: "circles.php", pdf: "3-circles-area-and-circumference.pdf",
  goals: ["Name the parts of a circle", "Find the circumference and the area", "Leave an answer in terms of π, and work with parts of circles"],
  body: [
    { fig: geo({ w: 300, items: [{ circle: [[0, 0], 5] }, { line: [[0, 0], [4.33, 2.5]], label: "radius", side: 1 }, { line: [[-5, 0], [5, 0]], dash: true, label: "" }, { line: [[-4.33, -2.5], [2.5, -4.33]], bold: true }, { line: [[-6.2, 5], [6.2, 5]] }, { text: [0, 5.75], s: "tangent" }, { text: [-2.3, .6], s: "diameter" }, { text: [-.6, -2.9], s: "chord" }, { pt: [0, 0] }], alt: "A circle with its radius, diameter, a chord and a tangent" }) },
    "The **radius** goes from the centre to the edge. The **diameter** goes all the way across through the centre, so it's twice the radius. A **chord** joins two points on the edge. A **tangent** just touches the circle. An **arc** is part of the edge, a **sector** is a pizza slice, and a **segment** is the bit cut off by a chord.",
    "However big a circle is, the distance round it is always a little over 3 times the distance across. That number is **π** (pi), about 3.142. It goes on for ever without repeating.",
    { list: ["**Circumference** = π × diameter = 2πr", "**Area** = π × radius² = πr²"] },
    "To remember which is which, area is measured in **squares**, so it's the formula with the square in it.",
    "\"In terms of π\" means don't press the π button. The area of a circle with radius 5 is π × 25 = 25π. It's exact, and it's quicker.",
    "For a **semicircle**, halve the circle's area. For its **perimeter**, halve the circumference and then add the straight edge.",
    { key: "Check whether you've been given the radius or the diameter before you do anything." }],
  an: "Wrap a string round a tin and straighten it out. It will stretch across the lid three times with a little bit left over. That works for every tin in the world.",
  eg: { q: "A semicircle has a diameter of 12 cm. Find its perimeter, correct to 1 decimal place.", steps: [
    ["Whole circumference = π × 12 = 12π", "Use π × diameter."],
    ["Half of it = 6π = 18.849...", "The curved part is only half the circle."],
    ["18.849... + 12 = 30.849...", "Add the straight edge, which is the diameter."],
    ["30.8 cm", "Round at the end."]] },
  tryit: { q: "A circle has an area of 49π cm². What is its circumference in terms of π?", a: "πr² = 49π, so r² = 49 and r = 7. The diameter is 14, so the circumference is 14π cm." },
  mis: ["Using the diameter in πr². Halve it first.", "Working out (πr)² instead of π × r². Only the r is squared.", "Leaving the straight edge out of the perimeter of a semicircle."],
  qs: [
    ["n", 2, 1, "A circle has a diameter of 9 cm. Find its circumference in cm, to 1 decimal place.", R(9 * PI, 1), 0, "9π = 28.274..."],
    ["n", 2, 1, "A circle has a radius of 4 cm. Find its area in cm², to 1 decimal place.", R(16 * PI, 1), 0, "16π = 50.265..."],
    ["a", 2, 2, "A circle has a diameter of 20 cm. Write its area in cm² in terms of π.", "100π", "The radius is 10. You can type 100pi."],
    ["m", 1, 1, "What is the name for a line that touches a circle at one point?", "Tangent", "Chord", "Radius", "Sector", "A chord cuts right through the edge at two points."],
    ["n", 3, 2, "A circular pond has a radius of 3.5 m. Edging costs £8 a metre and is only sold in whole metres. How much does it cost to go all the way round, in pounds?", 176, 0, "2 × π × 3.5 = 21.99..., so 22 metres. 22 × 8 = 176."],
    ["n", 3, 3, "A circle just fits inside a square with sides of 10 cm. Find the area of the square that is outside the circle, in cm², to 1 decimal place." + geo({ w: 200, items: [{ poly: [[0, 0], [10, 0], [10, 10], [0, 10]], fill: true, s: ["10 cm"] }, { circle: [[5, 5], 5], hole: true }], alt: "A circle inside a square of side 10 cm" }), R(100 - 25 * PI, 1), 0, "100 − 25π = 21.46..."],
    ["n", 3, 3, "Find the shaded area between the two circles, in cm², to 1 decimal place. The radii are 6 cm and 4 cm.", R(20 * PI, 1), 0, "36π − 16π = 20π = 62.83..."],
    ["n", 3, 3, "Three quarters of a circle has a radius of 8 cm. Find its perimeter in cm, to 1 decimal place.", R(12 * PI + 16, 1), 0, "{3//4} × 16π = 12π, plus two radii: 37.699... + 16."]] });

const G8 = o => graph({ x: [-6, 6, 2], y: [-6, 6, 2], sub: 2, w: 320, ...o }), F = (p, l, c) => ({ p, label: l, fill: true, c: c || "ax" });
const A1 = [[1, 1], [3, 1], [3, 2], [2, 2], [2, 4], [1, 4]], mp = (f) => A1.map(f);
MG("3.17", { t: "Transformations", ref: "G7, G24", mg: "transformations.php", pdf: "3-transformations.pdf",
  goals: ["Translate, reflect, rotate and enlarge a shape", "Describe a single transformation fully", "Know what changes and what stays the same"],
  body: [
    "There are four transformations. When you're asked to describe one, name it and give **every detail**. You only get full marks for all of it.",
    { table: [["Transformation", "What you must say"], ["Translation (a slide)", "the column vector"], ["Reflection (a flip)", "the mirror line, as an equation"], ["Rotation (a turn)", "the angle, the direction and the centre"], ["Enlargement (a resize)", "the scale factor and the centre"]] },
    "A **column vector** has the across number on top and the up number underneath. (4 over −2) means 4 right and 2 down. Negative on top is left, and negative underneath is down.",
    { fig: G8({ polys: [F(A1, "A"), F(mp(([x, y]) => [-x, y]), "B"), F(mp(([x, y]) => [-x, -y]), "C"), F(mp(([x, y]) => [x + 2, y - 6]), "D")], alt: "L-shape A in the top right, B its mirror image in the y-axis, C a half turn about the origin, D moved 2 right and 6 down" }), cap: "A to B: reflection in the y-axis. A to C: rotation of 180° about (0, 0). A to D: translation 2 right, 6 down." },
    "For a **reflection**, each corner ends up the same distance from the mirror on the other side. The mirror is often x = a number, y = a number, y = x or y = −x.",
    "For a **rotation**, use tracing paper: trace the shape, put your pencil on the centre and turn. 180° doesn't need a direction.",
    "For an **enlargement**, multiply each corner's distance from the centre by the scale factor. A scale factor of {1//2} makes the shape **smaller**. It's still called an enlargement.",
    { anim: "transform2d" },
    { key: "\"Single transformation\" means one. If you write two, you score nothing." }],
  an: "Slide a book across a desk: translation. Turn its page: reflection. Spin it round your finger: rotation. Photocopy it at 200%: enlargement.",
  eg: { q: "Describe fully the single transformation that takes P to Q." + G8({ polys: [F([[-5, 1], [-2, 1], [-2, 3]], "P"), F([[1, -5], [1, -2], [3, -2]], "Q")], alt: "Triangle P has corners (−5, 1), (−2, 1), (−2, 3). Triangle Q has corners (1, −5), (1, −2), (3, −2)" }), steps: [
    ["Same size, so it isn't an enlargement", "Rule out what you can."],
    ["(−5, 1) goes to (1, −5)", "Match the corners. The sharp corner of P matches the sharp corner of Q."],
    ["The x and y values have swapped: (−2, 3) goes to (3, −2)", "Every corner does this, and that's what the line y = x does."],
    ["Reflection in the line y = x", "Name it and give the mirror line."]] },
  tryit: { q: "A triangle has corners (1, 1), (3, 1) and (1, 2). It's enlarged by scale factor 3 from the centre (0, 0). What are the new corners?", a: "Multiply every coordinate by 3: (3, 3), (9, 3) and (3, 6). That only works because the centre is the origin." },
  mis: ["Saying \"flip\" or \"turn\" instead of reflection or rotation.", "Forgetting the centre of a rotation or enlargement.", "Writing a translation as a coordinate instead of a vector."],
  qs: [
    ["m", 2, 1, "Describe the transformation from A to B." + G8({ polys: [F([[1, 1], [4, 1], [4, 3]], "A"), F([[-5, -4], [-2, -4], [-2, -2]], "B")], alt: "Triangle A and triangle B, the same way up" }), "Translation 6 left and 5 down", "Translation 5 left and 6 down", "Rotation of 180° about (0, 0)", "Translation 6 right and 5 up", "(1, 1) moves to (−5, −4)."],
    ["m", 2, 2, "Which line is A reflected in to get B?" + G8({ polys: [F([[2, 1], [5, 1], [5, 3]], "A"), F([[0, 1], [-3, 1], [-3, 3]], "B")], alt: "Triangle A and its mirror image B" }), "x = 1", "y = 1", "the y-axis", "x = 2", "Half way between 2 and 0 is 1."],
    ["a", 1, 2, "The point (4, −3) is reflected in the x-axis. Where does it go?", "(4, 3)", "The x-axis is horizontal, so only the y value changes sign."],
    ["a", 2, 2, "The point (2, 5) is rotated 180° about (0, 0). Where does it go?", "(−2, −5)", "Both signs change."],
    ["m", 2, 2, "Describe the transformation from A to B." + G8({ polys: [F([[1, 1], [2, 1], [2, 2]], "A"), F([[3, 3], [6, 3], [6, 6]], "B")], alt: "A small triangle A and a triangle B three times as big" }), "Enlargement, scale factor 3, centre (0, 0)", "Enlargement, scale factor 2, centre (0, 0)", "Enlargement, scale factor 3, centre (1, 1)", "Enlargement, scale factor 9, centre (0, 0)", "The base goes from 1 to 3, and (1, 1) goes to (3, 3)."],
    ["a", 2, 3, "The point (6, 2) is rotated 90° clockwise about (0, 0). Where does it go?", "(2, −6)", "6 right and 2 up becomes 2 right and 6 down."],
    ["a", 3, 3, "A square has a corner at (8, 4). It's enlarged by scale factor {1//2} from the centre (2, 0). Where does that corner go?", "(5, 2)", "From the centre it's 6 right and 4 up. Halve that to 3 right and 2 up."],
    ["t", 3, 3, "Describe fully the single transformation that takes A to B." + G8({ polys: [F([[1, 1], [4, 1], [4, 3]], "A"), F([[-1, 1], [-1, 4], [-3, 4]], "B")], alt: "Triangle A has corners (1, 1), (4, 1), (4, 3). Triangle B has corners (−1, 1), (−1, 4), (−3, 4)" }), "Rotation (1), 90° anticlockwise (1), centre (0, 0) (1)."]] });

MG("3.18", { t: "Area of compound shapes", ref: "G16, G14", mg: "compound-shapes.php", pdf: "37_area-of-compound-shapes.pdf",
  goals: ["Split a shape into pieces you know", "Work out missing lengths", "Subtract an area that has been cut out"],
  body: [
    "A compound shape is made from simpler ones stuck together, or one simple shape with a piece missing. There's no new formula. You need a plan.",
    "**Split and add.** Draw a line to cut it into rectangles and triangles. Find each area, then add. There's usually more than one way to split it, and they all give the same answer.",
    { fig: geo({ w: 330, items: [{ poly: [[0, 0], [12, 0], [12, 3], [5, 3], [5, 8], [0, 8]], s: ["12 cm", "3 cm", "", "", "5 cm", "8 cm"], fill: true }, { line: [[0, 3], [5, 3]], dash: true }, { text: [6, 1.5], s: "A" }, { text: [2.5, 5.5], s: "B" }], alt: "An L-shape cut into a 12 by 3 rectangle A and a 5 by 5 square B" }), cap: "A is 12 × 3 = 36. B is 5 × (8 − 3) = 25. Total 61 cm²." },
    "The hard part is the **missing length**. B isn't 8 tall, because A takes up 3 of that. Work out what you need by subtracting, and write it on the diagram.",
    "**Take away.** If there's a hole, or a shaded part around something, find the whole area and subtract the piece you don't want. A wall with a window is the wall minus the window.",
    { key: "Write the area inside each piece as you go. Then add or subtract." }],
  an: "Carpeting an L-shaped room, you don't look for \"L-shaped carpet\". You buy two rectangles and join them.",
  eg: { q: "Find the area of this shape." + geo({ w: 330, items: [{ poly: [[0, 0], [9, 0], [9, 6], [4.5, 10], [0, 6]], s: ["9 cm", "6 cm", "", "", ""] }, { line: [[4.5, 10], [4.5, 0]], dash: true }, { text: [5.7, 3], s: "10 cm" }], alt: "A rectangle 9 cm by 6 cm with a triangle on top. The full height is 10 cm" }), steps: [
    ["Rectangle: 9 × 6 = 54 cm²", "Split it into a rectangle with a triangle on top."],
    ["Triangle height: 10 − 6 = 4 cm", "The 10 cm is the full height, so take off the rectangle."],
    ["Triangle: ½ × 9 × 4 = 18 cm²", "Its base is the top of the rectangle."],
    ["54 + 18 = 72 cm²", "Add the pieces."]] },
  tryit: { q: "A wall is 5 m by 2.5 m. It has a door 1 m by 2 m and a window 1.5 m by 0.8 m. What area needs painting?", a: "12.5 − 2 − 1.2 = 9.3 m²." },
  mis: ["Counting the overlap twice. In the L-shape, 12 × 3 plus 5 × 8 is too much.", "Forgetting the ½ for the triangle.", "Adding a hole on instead of taking it off."],
  qs: [
    ["n", 3, 1, "Find the area of this shape, in cm²." + geo({ w: 310, items: [{ poly: [[0, 0], [10, 0], [10, 4], [6, 4], [6, 9], [0, 9]], s: ["10 cm", "4 cm", "", "", "6 cm", "9 cm"] }], alt: "An L-shape with sides 10, 4, unknown, unknown, 6 and 9 cm" }), 70, 0, "10 × 4 = 40 and 6 × 5 = 30."],
    ["n", 3, 1, "Find the area of this shape, in cm²." + geo({ w: 330, items: [{ poly: [[0, 0], [13, 0], [8, 6], [0, 6]], s: ["", "", "8 cm", "6 cm"] }, { line: [[8, 6], [8, 0]], dash: true }, { line: [[0, 0], [8, 0]], label: "8 cm", side: -1 }, { line: [[8, 0], [13, 0]], label: "5 cm", side: -1 }], alt: "A rectangle 8 cm by 6 cm joined to a right-angled triangle with a base of 5 cm" }), 63, 0, "8 × 6 = 48 and ½ × 5 × 6 = 15."],
    ["n", 3, 2, "Find the shaded area, in cm²." + geo({ w: 300, items: [{ poly: [[0, 0], [12, 0], [12, 7], [0, 7]], s: ["12 cm", "", "", "7 cm"], fill: true }, { poly: [[4, 2], [9, 2], [9, 5], [4, 5]], s: ["5 cm", "3 cm"], hole: true }], alt: "A 12 cm by 7 cm rectangle with a 5 cm by 3 cm rectangle inside it" }), 69, 0, "84 − 15."],
    ["n", 3, 2, "A shape is made from a square with sides of 8 cm and a semicircle on one side. Find its area in cm², to 1 decimal place.", R(64 + 8 * PI, 1), 0, "64 + ½ × π × 4² = 64 + 25.13..."],
    ["n", 3, 3, "A triangle with a base of 14 cm and a height of 10 cm has a circle of radius 2 cm cut out of it. What area is left, in cm², to 1 decimal place?", R(70 - 4 * PI, 1), 0, "70 − 4π."],
    ["n", 4, 3, "A lawn is a 15 m by 8 m rectangle with a 3 m by 3 m patio in one corner. Grass seed covers 20 m² a box and costs £6.50. How much does it cost to seed the lawn, in pounds?", 39, 0, "120 − 9 = 111 m². 111 ÷ 20 = 5.55, so 6 boxes. 6 × 6.50 = 39."]] });

const FT = (e, a, b, n1, n2, alt) => tree(a, b, { h1: n1, h2: n2, alt, w: 330 });
MG("3.19", { t: "Frequency trees", ref: "P1", mg: "frequency-trees.php", pdf: "3-frequency-trees.pdf", no: ["igcse_ed", "cie"],
  goals: ["Complete a frequency tree", "Use it to find a probability", "Know how it's different from a probability tree"],
  body: [
    "A frequency tree sorts a group of people into smaller groups, one question at a time. The numbers on it are **how many people**, not probabilities.",
    "The total goes at the start. The first branches split it, and **the numbers at the ends of the branches add up to the number they came from**. That one rule fills in every gap.",
    { fig: tree([["", "Boys 44"], ["", "Girls 36"]], [[["", "Yes 28"], ["", "No 16"]], [["", "Yes 27"], ["", "No 9"]]], { h1: "80 students", h2: "Plays sport?", alt: "80 students split into 44 boys and 36 girls. 28 boys and 27 girls play sport. 16 boys and 9 girls do not", w: 330 }), cap: "28 + 16 = 44, 27 + 9 = 36, and 44 + 36 = 80." },
    "Fill in what the question tells you first. Then look for any place where you know two out of three numbers, and subtract or add to find the third.",
    "For a **probability**, read the question to see which group you're choosing from. P(a student plays sport) is {28 + 27//80} = {55//80}. If you already know it's a girl, the total is 36: {27//36}.",
    { key: "The branches add up to the box they came from." }],
  an: "It's like sorting laundry. One big pile goes into lights and darks, then each of those into shirts and socks. Nothing disappears, so the small piles must add up to the big one.",
  eg: { q: "120 people take a driving test. 65 are women. 40 of the women pass. 27 people fail altogether. Complete a frequency tree and find how many men pass.", steps: [
    ["Men: 120 − 65 = 55", "Split the total first."],
    ["Women who fail: 65 − 40 = 25", "The women's branches add up to 65."],
    ["Men who fail: 27 − 25 = 2", "The total number of fails is 27, and 25 of them are women."],
    ["Men who pass: 55 − 2 = 53", "The men's branches add up to 55."]] },
  tryit: { q: "In the example above, one of the 120 people is chosen at random. What is the probability that they passed?", a: "40 + 53 = 93 passed, so {93//120} = {31//40}." },
  mis: ["Writing probabilities on a frequency tree. It needs whole numbers of people.", "Putting a grand total (such as \"27 fail altogether\") on one branch.", "Using the wrong total for a probability."],
  qs: [
    ["n", 2, 1, "90 people go to a cinema. 52 are adults and the rest are children. 21 of the children buy popcorn. How many children don't buy popcorn?", 17, 0, "90 − 52 = 38, and 38 − 21 = 17."],
    ["n", 3, 2, "150 people were asked if they own a pet. 80 were women, and 47 of them do. Altogether 85 people own a pet. How many men don't own a pet?", 32, 0, "70 men. 85 − 47 = 38 men own a pet, and 70 − 38 = 32."],
    ["a", 2, 2, "Use the frequency tree. One student is chosen at random. What is the probability that it's a boy who doesn't play sport? Give your answer in its simplest form." + tree([["", "Boys 44"], ["", "Girls 36"]], [[["", "Yes 28"], ["", "No 16"]], [["", "Yes 27"], ["", "No 9"]]], { h1: "80 students", h2: "Plays sport?", alt: "80 students: 44 boys (28 yes, 16 no) and 36 girls (27 yes, 9 no)" }), "{1//5}", "{16//80} = {1//5}."],
    ["a", 2, 3, "Use the frequency tree. One **girl** is chosen at random. What is the probability that she plays sport? Give your answer in its simplest form." + tree([["", "Boys 44"], ["", "Girls 36"]], [[["", "Yes 28"], ["", "No 16"]], [["", "Yes 27"], ["", "No 9"]]], { h1: "80 students", h2: "Plays sport?", alt: "80 students: 44 boys (28 yes, 16 no) and 36 girls (27 yes, 9 no)" }), "{3//4}", "Only girls count: {27//36}."],
    ["t", 4, 2, "60 students study French or Spanish. 24 are boys. 15 of the boys study French. 22 students study Spanish. Work out all the numbers for a frequency tree that starts with boys and girls.", "Girls: 36 (1). Boys who study Spanish: 9 (1). Girls who study Spanish: 22 − 9 = 13 (1). Girls who study French: 36 − 13 = 23 (1)."],
    ["m", 1, 1, "What goes on the branches of a frequency tree?", "Numbers of people or things", "Probabilities", "Percentages that add to 100", "Angles", "That's how it differs from a probability tree."]] });

MG("3.20", { t: "Two-way tables", ref: "S2, P1, P6", mg: "two-way-tables.php", pdf: "3-two-way-tables.pdf",
  goals: ["Complete a two-way table", "Draw one yourself to solve a word problem", "Find probabilities from it"],
  body: [
    "A two-way table sorts people by **two things at once**, such as year group and favourite sport. One goes across the top and the other goes down the side.",
    { fig: tab([["", "Football", "Tennis", "Hockey", "Total"], ["Year 10", "18", "9", "13", "40"], ["Year 11", "14", "16", "5", "35"], ["Total", "32", "25", "18", "75"]], "both") },
    "Every row adds up to its total, and so does every column. To fill in a table, look for a row or column with **only one gap**. Subtract to find it. That usually opens up another one.",
    "When the grid is full, check that the bottom right corner works both ways: the row totals and the column totals should add up to the same number.",
    "The best use of these is for a wordy question that doesn't mention a table at all. If people are being split up in two different ways, **draw your own table** and put the numbers in.",
    "For a probability, the denominator is the group you're choosing from. P(a Year 11 student who plays tennis) is {16//75}. But if you choose from Year 11 only, it's {16//35}.",
    { key: "Find a line with one gap, fill it, and repeat." }],
  an: "It works like a sudoku. You never guess. You keep looking for the place where there's only one number it could be.",
  eg: { q: "200 people went on a trip by coach or train. 110 were adults. 70 adults went by coach. 85 people went by train. How many children went by coach?", steps: [
    ["Draw a table: adult/child across, coach/train down, with totals", "Two ways of splitting people, so it's a two-way table."],
    ["Children: 200 − 110 = 90. Coach: 200 − 85 = 115", "Fill in the totals first."],
    ["Children by coach: 115 − 70 = 45", "The coach row adds up to 115."],
    ["Check: adults by train 40, children by train 45, total 85", "It all fits."]] },
  tryit: { q: "Use the table above. One of the 75 students is chosen at random. What is the probability that they chose football or hockey?", a: "32 + 18 = 50, so {50//75} = {2//3}." },
  mis: ["Mixing up a row total and a column total.", "Using the grand total when the question has already told you the group.", "Trying to do a wordy question in your head instead of drawing the table."],
  qs: [
    ["n", 1, 1, "What number is missing?" + tab([["", "Tea", "Coffee", "Total"], ["Men", "12", "?", "31"], ["Women", "17", "14", "31"], ["Total", "29", "33", "62"]], "both"), 19, 0, "31 − 12."],
    ["n", 3, 2, "How many girls walk to school?" + tab([["", "Walk", "Bus", "Car", "Total"], ["Boys", "15", "", "8", "42"], ["Girls", "", "11", "", ""], ["Total", "36", "", "", "80"]], "both"), 21, 0, "36 − 15."],
    ["n", 3, 2, "How many girls come by car?" + tab([["", "Walk", "Bus", "Car", "Total"], ["Boys", "15", "", "8", "42"], ["Girls", "", "11", "", ""], ["Total", "36", "", "", "80"]], "both"), 6, 0, "Girls: 80 − 42 = 38. Girls who walk: 21. So 38 − 21 − 11 = 6."],
    ["a", 2, 2, "One person is chosen at random. What is the probability that it's a woman who drinks tea?" + tab([["", "Tea", "Coffee", "Total"], ["Men", "12", "19", "31"], ["Women", "17", "14", "31"], ["Total", "29", "33", "62"]], "both"), "{17//62}", "17 out of all 62."],
    ["n", 4, 3, "150 students each study one language: French, German or Spanish. 80 are girls. 38 girls study French. 25 boys study Spanish. 33 students study German, and 19 of them are girls. How many students study Spanish?", 48, 0, "Girls who study Spanish: 80 − 38 − 19 = 23. 23 + 25 = 48."],
    ["n", 4, 3, "60% of the 250 people at a show are adults. {2//5} of the adults are men. There are 56 boys. How many women and girls are there altogether?", 134, 0, "Adults 150, men 60, women 90. Children 100, girls 44. 90 + 44 = 134."],
    ["m", 1, 1, "A question splits people by age and by how they travel. What should you draw?", "A two-way table", "A pie chart", "A stem and leaf diagram", "A scatter graph", "People are being split up in two different ways."]] });
})();
