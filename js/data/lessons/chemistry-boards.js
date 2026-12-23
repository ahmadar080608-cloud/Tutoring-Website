/* 1. Points added to the first 31 A-level Chemistry lessons after reading every page of Chemrevise guides 1.1–1.6, 1.9 and 1.10.
   2. Where each lesson sits on the Edexcel and OCR A specifications, what's AQA only, and extra sections for those boards.
      ref  = place on the spec; no = boards that don't need the lesson; extra = teaching and questions shown only for those boards. */
(function(){
const A = window.LESSONS.chemistry.alevel;
const P = (t, id) => A[t].parts.find(p => p.id === id);
const add = (t, id, x) => { const p = P(t, id); if (x.ms) p.ms = [...(p.ms || []), ...x.ms]; if (x.more) p.body.push(...x.more); if (x.qs) p.qs.push(...x.qs); };

add("al-atomic", "tof", { ms: ["dissolved in a **volatile, polar solvent**", "**fine needle** at **high voltage**"] });
add("al-atomic", "ram", { more: ["**Naming a peak.** If you're asked which species causes a peak, give its **mass number and charge**, such as ²⁴Mg⁺. The charge is easy to forget, and it's part of the mark."] });
add("al-atomic", "config", { more: ["**The first row of the d-block.** You may be asked for any of these:", { table: [["Atom", "Configuration", "Common ion", "Configuration"], ["Sc", "[Ar] 3d¹ 4s²", "Sc³⁺", "[Ar]"], ["Ti", "[Ar] 3d² 4s²", "Ti³⁺", "[Ar] 3d¹"], ["V", "[Ar] 3d³ 4s²", "V³⁺", "[Ar] 3d²"], ["Cr", "[Ar] 3d⁵ 4s¹", "Cr³⁺", "[Ar] 3d³"], ["Mn", "[Ar] 3d⁵ 4s²", "Mn²⁺", "[Ar] 3d⁵"], ["Fe", "[Ar] 3d⁶ 4s²", "Fe³⁺", "[Ar] 3d⁵"], ["Co", "[Ar] 3d⁷ 4s²", "Co²⁺", "[Ar] 3d⁷"], ["Ni", "[Ar] 3d⁸ 4s²", "Ni²⁺", "[Ar] 3d⁸"], ["Cu", "[Ar] 3d¹⁰ 4s¹", "Cu²⁺", "[Ar] 3d⁹"], ["Zn", "[Ar] 3d¹⁰ 4s²", "Zn²⁺", "[Ar] 3d¹⁰"]] }],
  qs: [["m", 1, 2, "Which is the electron configuration of a Cu²⁺ ion? (Z = 29)", "[Ar] 3d⁹", "[Ar] 3d⁸ 4s¹", "[Ar] 3d⁷ 4s²", "[Ar] 3d¹⁰", "Copper is [Ar] 3d¹⁰ 4s¹. It loses the 4s electron and then one 3d."]] });
add("al-amount", "solutions", { ms: ["**jet space filled** before starting", "**swirl** and add **dropwise**", "titres recorded to **2 decimal places** (0.05 cm³)"],
  more: ["**The small details that earn marks in a titration question:**", { list: ["Touch the tip of the pipette on the surface of the liquid, so the right amount is delivered.", "Put a **white tile** under the flask to see the colour change.", "If the jet has an air bubble that fills during the titration, the titre comes out **too large**.", "Use a **conical flask**, not a beaker, so you can swirl without spilling.", "Use only a **few drops** of indicator. Indicators are weak acids, so too much changes the result.", "Record the start and end readings in a table, each to 2 decimal places ending in 0 or 5."] },
    "**Equations you should be able to write:** H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O, CH₃COOH + NaOH → CH₃COONa + H₂O, NaHCO₃ + HCl → NaCl + CO₂ + H₂O, and Na₂CO₃ + 2HCl → 2NaCl + CO₂ + H₂O."],
  qs: [["m", 1, 2, "The jet of a burette has an air bubble that fills with solution during a titration. What happens to the titre?", "It is too large", "It is too small", "It doesn't change", "It is zero", "Some of the volume went into filling the jet, not into the flask."]] });
add("al-amount", "yield", { more: ["In a series of experiments, the ones with the **smallest readings** have the **largest percentage uncertainty**. Weighing by difference (before and after tipping out) is more accurate than weighing once."] });
add("al-bonding", "polarity", { more: ["As a rough guide on the Pauling scale: a difference below about 0.3 is **non-polar covalent**, about 0.3 to 1.7 is **polar covalent**, and above about 1.7 is **ionic**. Polar bonds pull electrons unevenly, so you can call it an **unequal distribution of electrons**."], ms: ["**unequal distribution** of electrons"] });
add("al-bonding", "imf", { more: ["Van der Waals forces act between **molecules and noble gas atoms**. Never mention them for an ionic compound."] });
add("al-energetics", "calorimetry", { ms: ["stir so the **whole solution** is at the **same temperature**"],
  more: ["**More details for the method:** rinse the cup and pipettes with the solutions they'll hold, then dry the cup. If you're mixing two solutions, measure **both** starting temperatures and use the **average**.", "**If you aren't told what's in excess**, work out the moles of both reactants, and use the balanced equation to find the limiting one before you divide."] });
add("al-energetics", "bonds", { more: ["**The harder version.** You can find an enthalpy of **formation** from bond enthalpies if you also have the enthalpy of **atomisation** of carbon, C(s) → C(g). Turn all the elements into gaseous atoms, then turn those atoms into the compound:", { key: "ΔfH = Σ(elements to gaseous atoms) − Σ(bonds in the compound)" }],
  qs: [["n", 4, 3, "Calculate the enthalpy of formation of ethane, 2C(s) + 3H₂(g) → C₂H₆(g), in kJ mol⁻¹. C(s) → C(g) = +715. Bond enthalpies: H–H 436, C–C 348, C–H 412.", -82, 0.5, "(2 × 715) + (3 × 436) = 2738. 348 + (6 × 412) = 2820. 2738 − 2820 = −82."]] });
add("al-kinetics", "factors", { more: ["**On a Maxwell–Boltzmann curve, a catalyst looks like this:**", { svg: "mbcat" }, "**Careful with concentration.** More molecules have energy ≥ Ea, because there are more molecules altogether. But the **proportion** is the same. Only a higher temperature raises the proportion."],
  qs: [["m", 1, 3, "The concentration of a gas is doubled at constant temperature. What happens to the proportion of molecules with energy ≥ Ea?", "It stays the same", "It doubles", "It halves", "It quadruples", "The number doubles, but so does the total."]] });
add("al-kinetics", "measuring", { ms: ["the amount of sulfur is **fixed and constant**"],
  more: ["**Reading a set of rate curves:**", { svg: "curves" }, { list: ["**A** has the same starting concentration as B but twice the volume. Same initial gradient, twice the product.", "**B** is the original.", "**C** has a lower temperature or a lower surface area. Slower, but the same amount of product."] },
    "**Why 1 ÷ time works with the thiosulfate reaction:** the cross disappears when the same fixed amount of sulfur has formed each time. It's only an approximation to the rate, because it doesn't measure a concentration.",
    "**A typical set of mixtures for the iodine clock.** The total is the same every time, and only the iodide changes:", { table: [["Run", "KI / cm³", "Water / cm³", "H₂SO₄ / cm³", "Na₂S₂O₃ / cm³", "Starch / cm³"], ["1", "5", "20", "25", "5", "1"], ["2", "10", "15", "25", "5", "1"], ["3", "15", "10", "25", "5", "1"], ["4", "20", "5", "25", "5", "1"], ["5", "25", "0", "25", "5", "1"]] },
    "Add the hydrogen peroxide last and start the timer. The fastest runs have the **largest percentage error**, because the times are so short."] });
add("al-kinetics", "orders", { more: ["**Rate against concentration for each order:**", { svg: "rateconc" }, "**On the log graph**, log(rate) = log k + n log[A]. The gradient is n and the **intercept is log k**."],
  qs: [["t", 3, 3, "Exp 1: [X] 0.050, [Y] 0.10, rate 2.0 × 10⁻⁶. Exp 2: [X] 0.10, [Y] 0.10, rate 4.0 × 10⁻⁶. Exp 3: [X] 0.20, [Y] 0.20, rate 3.2 × 10⁻⁵. Find the order with respect to X and Y, showing your reasoning.", "Exp 1 to 2: [X] doubles and the rate doubles, so first order in X (1). Exp 2 to 3: both double and the rate goes up 8 times. X accounts for × 2, so Y accounts for × 4 (1). Second order in Y (1)."]] });
add("al-kinetics", "arrhenius", { qs: [["t", 3, 3, "k = 1.50 × 10⁻³ s⁻¹ at 320 K and Ea = 80.0 kJ mol⁻¹. Calculate the Arrhenius constant, A, with its units. (R = 8.31)", "Ea/RT = 80 000 ÷ (8.31 × 320) = 30.08 (1). A = k ÷ e^(−30.08) (1) = 1.7 × 10¹⁰ s⁻¹ (1)."]] });
add("al-kinetics", "rds", { more: ["**When the slow step uses an intermediate.** Suppose step 1 is A + B → X (fast), and step 2 is X + C → products (slow). At first you'd write rate = k[X][C]. But X is an intermediate, so replace it with what made it: **rate = k[A][B][C]**."],
  qs: [["t", 2, 3, "Step 1 (fast): 2P → X. Step 2 (slow): X + Q → R. Write the rate equation and explain your answer.", "rate = k[P]²[Q] (1). X is an intermediate, so it is replaced by the two P molecules that form it (1)."]] });
add("al-equilibria", "lechat", { ms: ["to **reduce the temperature** / **reduce the pressure**", "shifts to the **left** or **right**, giving a **lower** or **higher yield**"],
  more: ["**\"Position of equilibrium\"** describes what's in the mixture. If it's \"to the left\" or \"favours the reactants\", there's mostly reactant.", "**A full-mark answer has four parts:** it shifts to **oppose** the change, **which direction** that is and **why** (endothermic, or fewer moles of gas), whether that's **left or right**, and what happens to the **yield**."] });
add("al-equilibria", "industry", { ms: ["**high electrical energy costs for pumping**", "**equipment** to withstand the pressure is **expensive**", "no net **annual** carbon emissions to the atmosphere"] });
add("al-equilibria", "kc", { more: ["**The titration calculation, step by step.** Moles of NaOH = moles of H⁺ in 25.0 cm³. Multiply by 10 for the whole 250 cm³. Take away the H⁺ from the catalyst, which is **2 × the moles of H₂SO₄**. That leaves the ethanoic acid at equilibrium. The amount that reacted gives you the ester and the water."],
  qs: [["n", 5, 3, "0.400 mol of ethanoic acid and 0.320 mol of ethanol reach equilibrium with 1.00 × 10⁻³ mol of H₂SO₄ catalyst. The mixture is made up to 250 cm³, and 25.0 cm³ needs 32.0 cm³ of 0.500 mol dm⁻³ NaOH. Calculate Kc for making the ester.", 4.75, 0.06, "H⁺ in 250 cm³ = 0.160. Minus 0.00200 gives 0.158 mol of acid. 0.242 mol reacted, so ester = water = 0.242 and ethanol = 0.0780. Kc = 0.242² ÷ (0.158 × 0.0780) = 4.75."]] });
add("al-equilibria", "kp", { more: ["**Explaining why Kp doesn't change with pressure.** For N₂ + 3H₂ ⇌ 2NH₃, raising the pressure makes the bottom of the Kp expression bigger than the top, because it has more powers of pressure in it. The mixture isn't at equilibrium any more. It shifts to the right, so the top grows and the bottom shrinks, until the original value of Kp is restored."] });

/* ---------- other boards ---------- */
const R = (t, map) => Object.entries(map).forEach(([id, [edexcel, ocrA, no]]) => { const p = P(t, id); p.at = { edexcel, ocrA }; if (no) p.no = no; });
R("al-atomic", { particles: ["Topic 1", "2.1.1"], tof: ["Topic 1", "2.1.1", { edexcel: "You need to know how to read a mass spectrum, but not how a time of flight machine works.", ocrA: "You need to know how to read a mass spectrum, but not how a time of flight machine works." }], ram: ["Topic 1", "2.1.1"], config: ["Topic 1", "2.2.1"], ionisation: ["Topic 1", "3.1.1"] });
R("al-amount", { moles: ["Topic 5", "2.1.3"], formulae: ["Topic 5", "2.1.3"], gas: ["Topic 5", "2.1.3"], reacting: ["Topic 5", "2.1.2 and 2.1.3"], solutions: ["Topic 5", "2.1.3 and 2.1.4"], yield: ["Topic 5", "2.1.3"] });
R("al-bonding", { ionic: ["Topic 2", "2.2.2"], covalent: ["Topic 2", "2.2.2 and 3.1.1"], structures: ["Topic 2", "2.2.2 and 3.1.1"], shapes: ["Topic 2", "2.2.2"], polarity: ["Topic 2", "2.2.2"], imf: ["Topic 2", "2.2.2"] });
R("al-energetics", { enthalpy: ["Topic 8", "3.2.1"], calorimetry: ["Topic 8", "3.2.1"], hess: ["Topic 8", "3.2.1"], bonds: ["Topic 8", "3.2.1"] });
R("al-kinetics", { collision: ["Topic 9", "3.2.2"], factors: ["Topic 9", "3.2.2"], measuring: ["Topics 9 and 16", "3.2.2 and 5.1.1"], orders: ["Topic 16", "5.1.1"], arrhenius: ["Topic 16", "5.1.1"], rds: ["Topic 16", "5.1.1"] });
R("al-equilibria", { lechat: ["Topic 10", "3.2.3"], industry: ["Topic 10", "3.2.3"], kc: ["Topics 10 and 11", "3.2.3 and 5.1.2"], kp: ["Topic 11", "5.1.2"] });
R("al-redox", { states: ["Topic 3", "2.1.5"], half: ["Topics 3 and 14", "2.1.5 and 5.2.3"], cells: ["Topic 14", "5.2.3"], potentials: ["Topic 14", "5.2.3"], batteries: ["Topic 14", "5.2.3"] });
R("al-thermo", { bornhaber: ["Topic 13", "5.2.1"], lattice: ["Topic 13", "5.2.1"], solution: ["Topic 13", "5.2.1"], entropy: ["Topic 13", "5.2.2"], gibbs: ["Topic 13", "5.2.2"] });
R("al-acids", { strong: ["Topic 12", "5.1.3"], kw: ["Topic 12", "5.1.3"], weak: ["Topic 12", "5.1.3"], mixing: ["Topic 12", "5.1.3"], curves: ["Topic 12", "5.1.3"], buffers: ["Topic 12", "5.1.3"] });

const X = (t, id, boards, body, qs) => { P(t, id).extra = { boards, body, qs }; };
X("al-kinetics", "orders", ["edexcel", "ocrA"], [
  "**Half-life.** The half-life, t½, is the time taken for the concentration of a reactant to halve. Read several in a row from a concentration–time graph:",
  { list: ["**Constant** half-lives: **first order**. The half-life doesn't depend on the concentration.", "Half-lives that get **longer**: second order.", "Half-lives that get **shorter**: zero order. The graph is a straight line."] },
  "For a first order reaction, you can also get the rate constant from it:", { key: "k = ln 2 ÷ t½" },
  "If a reactant or product is **coloured**, such as iodine reacting with propanone, you can follow the reaction with a **colorimeter**."],
  [["n", 2, 2, "A first order reaction has a half-life of 120 s. Calculate k in s⁻¹.", 0.00578, 0.00003, "0.693 ÷ 120 = 5.78 × 10⁻³ s⁻¹."],
   ["m", 1, 1, "Successive half-lives of a reactant are 40 s, 40 s and 40 s. What is the order?", "First", "Zero", "Second", "Third", "The half-life is constant."]]);
X("al-thermo", "gibbs", ["edexcel"], [
  "**Total entropy.** You also have to look at the surroundings:", { key: "ΔS(total) = ΔS(system) + ΔS(surroundings), where ΔS(surroundings) = −ΔH ÷ T" },
  "Change ΔH into **joules** first. A reaction is feasible if **ΔS(total) is positive**. An exothermic reaction heats the surroundings, so it raises their entropy.",
  "**Linking to equilibrium:**", { key: "ΔG = −RT ln K" },
  "Here ΔG has to be in **J mol⁻¹**. If ΔG is negative, K is greater than 1 and there are mostly products. K above about 10¹⁰ is treated as going to completion, and below about 10⁻¹⁰ as not happening."],
  [["n", 3, 2, "ΔH = −92.0 kJ mol⁻¹ and ΔS(system) = −199 J K⁻¹ mol⁻¹ at 298 K. Calculate ΔS(total) in J K⁻¹ mol⁻¹.", 110, 1, "ΔS(surroundings) = 92 000 ÷ 298 = +309. 309 − 199 = +110."],
   ["n", 2, 3, "ΔG = −32.7 kJ mol⁻¹ at 298 K. Calculate ln K. (R = 8.31)", 13.2, 0.1, "32 700 ÷ (8.31 × 298) = 13.2."]]);
X("al-acids", "buffers", ["edexcel", "ocrA"], [
  "**The buffer in your blood.** Blood is kept between pH **7.35 and 7.45** by carbonic acid and hydrogencarbonate ions:", { key: "H₂CO₃ ⇌ H⁺ + HCO₃⁻" },
  { list: ["Extra H⁺ reacts with **HCO₃⁻**, so the equilibrium shifts left. The carbonic acid becomes CO₂, which you breathe out.", "Extra OH⁻ reacts with H⁺, so more **H₂CO₃** dissociates and the equilibrium shifts right."] }],
  [["t", 3, 2, "Explain how the carbonic acid–hydrogencarbonate buffer controls blood pH when H⁺ ions are added.", "H⁺ reacts with HCO₃⁻ (1). H₂CO₃ ⇌ H⁺ + HCO₃⁻ shifts to the left (1), removing most of the added H⁺, so pH hardly changes (1)."]]);
X("al-redox", "potentials", ["edexcel", "ocrA"], [
  "**Redox titrations.** Manganate(VII) ions oxidise Fe²⁺ in acid:", { key: "MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 4H₂O + 5Fe³⁺" },
  "It doesn't need an indicator. MnO₄⁻ is purple and Mn²⁺ is nearly colourless, so with manganate in the burette the end point is the first **permanent pale pink**. Use dilute **sulfuric acid**. HCl would be oxidised to chlorine, and nitric acid would oxidise the Fe²⁺.",
  "**Iodine–thiosulfate titrations** find the amount of an oxidising agent. It makes iodine from I⁻, and the iodine is titrated:", { key: "2S₂O₃²⁻ + I₂ → 2I⁻ + S₄O₆²⁻" },
  "Add **starch near the end**, when the solution is pale yellow. The blue-black colour then disappears at the end point."],
  [["n", 3, 2, "25.0 cm³ of a solution of Fe²⁺ needs 22.4 cm³ of 0.0200 mol dm⁻³ MnO₄⁻. Calculate the concentration of Fe²⁺ in mol dm⁻³.", 0.0896, 0.0002, "4.48 × 10⁻⁴ × 5 = 2.24 × 10⁻³ mol in 0.0250 dm³."],
   ["m", 1, 2, "Why is starch added only near the end point of an iodine–thiosulfate titration?", "Too much of the iodine would stay bound to the starch", "Starch reacts with thiosulfate", "Starch oxidises iodide", "It would dissolve too quickly", "The complex breaks up slowly if there's a lot of iodine."]]);
X("al-redox", "batteries", ["edexcel", "ocrA"], [
  "**In acid**, the hydrogen fuel cell has different half-equations but the same overall reaction and the same EMF:",
  { list: ["Negative: H₂ → 2H⁺ + 2e⁻", "Positive: O₂ + 4H⁺ + 4e⁻ → 2H₂O"] }],
  [["t", 2, 2, "Write the two half-equations for a hydrogen–oxygen fuel cell with an acidic electrolyte.", "H₂ → 2H⁺ + 2e⁻ (1). O₂ + 4H⁺ + 4e⁻ → 2H₂O (1)."]]);
})();
