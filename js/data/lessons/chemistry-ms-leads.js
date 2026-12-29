/* What each "words the mark scheme wants" phrase is for, in the same order as the phrases in the lesson.
   Lines starting + are for phrases that one exam board adds (js/data/lessons/chemistry-fit.js and chemistry-cie.js).
   Loaded after the lessons and before any lesson is shown. */
(function(){
const TXT = `
al-atomic/particles: What isotopes are | Why isotopes react the same | Mass number | Atomic number
al-atomic/tof: Electron impact ionisation | Electrospray ionisation | Acceleration | In the flight tube | At the detector | What the current shows | Preparing the sample | Injecting the sample
al-atomic/ram: Defining relative atomic mass | What it's compared with | Peak at the highest m/z | The x-axis | The y-axis
al-atomic/config: Two electrons in one orbital | Orbitals make up a | Transition metal ions | Why orbitals fill singly first
al-atomic/ionisation: First ionisation energy starts with | What is removed | What is made | Why it rises across a period | What stays the same across a period | The dip at aluminium | The dip at sulfur
al-amount/moles: Number of particles in a mole | Defining Mr | Units to use | Final answers
al-amount/formulae: Empirical formula | Molecular formula | Salts with and without water | Making sure all the water has gone
al-amount/gas: Units in pV = nRT | Name of the equation | When equal moles take up equal volumes | Why the measured volume is wrong
al-amount/ideal: What causes gas pressure | The particles themselves | Between the particles | When particles collide | When real gases act most like ideal ones
al-amount/reacting: Which reactant runs out | Going from one substance to another | Ions left out of an ionic equation | (s), (l), (g) and (aq)
al-amount/solutions: Making a standard solution | Filling to the line | After moving the solution | Before using it | Which titres to average | When the indicator changes | Adding from the burette | Preparing the burette | During the titration | Recording
al-amount/yield: How much you made | How much isn't wasted | How reliable a reading is | Making the uncertainty smaller | Measuring out a solid
al-bonding/ionic: What an ionic bond is | The structure | Why some have higher melting points | Comparing ions with equal electrons
al-bonding/covalent: Covalent bond | How a dative bond forms | Another name for a dative bond | Metallic bonding is between | Why some metals melt higher
al-bonding/sigma: How any covalent bond forms | σ bond | π bond | Where the π electrons are | Naming the mixing of orbitals
al-bonding/structures: Naming the structure | Why macromolecular melts so high | Why simple molecular melts low | When ionic substances conduct | Why metals and graphite conduct | Why graphite is soft
al-bonding/shapes: Start by counting | Why there's a shape at all | How far they move | Why some angles are smaller | What the answer must include
al-bonding/polarity: Electronegativity | Why a bond is polar | Why some molecules aren't polar | What happens then | Labelling a polar bond | What a polar bond is
al-bonding/imf: How van der Waals forces arise | Why bigger molecules boil higher | Between polar molecules | With H joined to N, O or F | Linking forces to boiling point
al-energetics/enthalpy: Enthalpy change | Enthalpy of formation | Enthalpy of combustion | Both definitions also need | Standard conditions
al-energetics/calorimetry: Why the value is too low | Another reason in combustion | What else heats up | Finding the true temperature change | Cutting heat loss | Final answer needs | Why you stir
al-energetics/hess: Hess's law: the enthalpy change is | Why it works | Using formation data | Using combustion data | Remember
al-energetics/bonds: What "mean" means | Working out ΔH | State of every substance | Why it differs from the true value
al-kinetics/collision: Activation energy | A collision works if it has | Peak of the curve | Area under the curve | Why the curve has a long tail
al-kinetics/factors: Higher concentration or pressure | So there are | Higher temperature | What a catalyst does | At the end, the catalyst is
al-kinetics/measuring: Rate of reaction | Initial rate from a graph | Rate is the tangent's | Clock reactions | A fair comparison needs | Iodine clock end point | Thiosulfate and acid
al-kinetics/orders: What k is | What m and n are | Finding one order at a time | Don't forget | Where orders come from
al-kinetics/arrhenius: From the graph, Ea | From the graph, A | Units of Ea | Units of T | What to plot
al-kinetics/rds: Rate-determining step | If it's in the rate equation, it | Its order | Made in one step and used in another
al-equilibria/lechat: At equilibrium, rates | At equilibrium, amounts | Le Chatelier's principle | Changing temperature | Raising the pressure | Adding a catalyst | What it opposes | What to conclude
al-equilibria/industry: Choosing conditions | Why not a very high pressure | Why use a catalyst | Carbon neutral | High pressure uses | High pressure needs | Carbon neutral over a year
al-equilibria/kc: What goes in Kc | How it's set out | Always work out | Before using moles | What changes the value | When there are no units
al-equilibria/kp: Partial pressure | What to include | Mole fraction is moles over | Always work out | What changes the value
al-equilibria/ksp: When it applies | What Ksp is | How to write it | An ion already there is called a | What the common ion does
al-equilibria/partition: What Kpc is | The two liquids | When it applies | Explaining a value
al-redox/states: Oxidation | Oxidising agents | Reducing agents | How to spot redox
al-redox/half: Adding two half-equations | What to balance with | Check at the end | Before adding
al-redox/cells: Salt bridge | Platinum electrode | Standard conditions | Cell notation | Voltmeter
al-redox/potentials: Predicting a reaction | So you can say | Best reducing agent | Why it might not happen
al-redox/electrolysis: What happens to an ion at an electrode | At the cathode | At the anode | Platinum or graphite | Why it must be liquid or in solution
al-redox/faraday: Charge passed | Next step | Units of time | Faraday constant | A fair experiment needs | Finding the Avogadro constant
al-redox/nernst: The equation uses the | Solids | What to say about E | Linking to free energy | Deciding if it goes
al-redox/batteries: Rechargeable cells | Fuel cells | Why hydrogen is clean | Advantage over a battery | Why hydrogen may not be clean
al-thermo/bornhaber: Atomisation makes | Lattice formation starts from | Why second electron affinity is endothermic | Drawing the cycle | Lattice enthalpy of
al-thermo/lattice: What the theoretical value assumes | Why the real value is bigger | Why some lattices are stronger | What a small, highly charged positive ion does
al-thermo/solution: Enthalpy of hydration | Lattice dissociation ends with ions | Which part of water faces the ion | Comparing ions | Why hydration is more exothermic
al-thermo/entropy: What entropy measures | Why it goes up in a reaction | Order of increasing entropy | Units | A perfect crystal
al-thermo/gibbs: A reaction is feasible when | Before you subtract | Name for "can happen" | Plotting ΔG against T | Feasible but doesn't happen
al-acids/strong: Acids and bases | What a strong acid does | Giving a pH | How many protons it gives
al-acids/kw: What Kw is | Pure water at any temperature | Why Kw rises with temperature | Units of Kw
al-acids/weak: What a weak acid does | First approximation | Second approximation | Units
al-acids/mixing: First, find the | Then divide by the | Watch out for | Shortcut
al-acids/curves: Choosing an indicator | Middle of the steep part | Before you start | Adding near the end | Flat part for a weak acid
al-acids/buffers: What a buffer does | What it contains | How it works | Why the pH hardly moves
al-periodicity/trends: Why atoms get smaller | What doesn't change | So there is a | Silicon | Phosphorus, sulfur and chlorine
al-periodicity/oxides: Naming the structures | Aluminium oxide with acids and bases | Why its pH is only about 9 | Why MgO melts so high | Why Al₂O₃ melts lower than MgO
al-periodicity/chlorides: Reacting with water | What you see | NaCl in water | SiCl₄ and PCl₅ in water | Why AlCl₃ solution is acidic
al-group2/metals: Going down the group | This also gives | Why they melt lower | What the metal acts as | CaO or CaCO₃ removing SO₂
al-group2/solubility: Why barium meals are safe | Test for sulfate | Why you acidify first | Reagent for sulfate | Mg(OH)₂ as an antacid
al-group2/stability: The trend | Why | What the metal ion does | So in the carbonate | What nitrates give off
al-group2/whysol: Down the group | Also down the group | Why hydroxides get more soluble | Why sulfates get less soluble | So overall
al-group7/halogens: The trend | What an oxidising agent does | Why it gets weaker | Why boiling points go up
al-group7/hydrides: The trend | Why | Because the bond is | And that's because | What you see with HI
al-group7/silver: Reagent | AgCl, AgBr, AgI | Checking with ammonia | Why you add nitric acid
al-group7/reducing: The trend | Why | What you see first | Two jobs of the acid | Tracking the sulfur
al-group7/chlorine: Disproportionation: the element is | Showing it | Why it goes in water | Why that's accepted | Making bleach
al-transition/complexes: Why they're transition metals | What a ligand does | The bond it makes | Why chelates are more stable | And the enthalpy change
al-transition/kstab: What Kstab is | What to leave out | Comparing two complexes | What happens to the ligands
al-transition/shapes: Name the shape | Optical isomers | Cis–trans isomers | Drawing it
al-transition/colour: When ligands join | What the energy does | So the complex | What you see | Finding a concentration
al-transition/redox: Why no indicator is needed | The end point | Which acid to use | Mole ratios | V going from +5 to +2
al-transition/catalysts: Step 1, heterogeneous | Step 2 | Step 3 | Why S₂O₈²⁻ and I⁻ are slow | Why Fe²⁺ can catalyse it | Why the rate speeds up by itself
al-transition/aqueous: Why 3+ ions are more acidic | What the ion does | So the solution | Al(OH)₃ | With excess ammonia | Describing what you see
al-organic-basics/naming: Homologous series | Each member | Numbering the chain | Displayed formula
al-organic-basics/isomers: Structural isomers | Why E–Z isomers exist | What you need for E–Z | Stereoisomers | Deciding E or Z
al-organic-basics/optical: Chiral centre | Enantiomers | Telling them apart | Racemic mixture | Why a racemic mixture forms
al-organic-basics/mech: Where a curly arrow starts | Nucleophile and electrophile | Radical | Label
al-alkanes/making: Alkene + hydrogen | Cracking | Why alkanes are unreactive | Also because
al-alkanes/oil: How fractions separate | The column has a | Why big molecules boil higher | Why we crack | Catalytic cracking | What happens in cracking
al-alkanes/burning: Where NO comes from | Why CO and soot form | Removing SO₂ | Catalytic converter | How CO₂ causes warming
al-alkanes/radical: Condition | The three stages | In ozone loss | How the radical is made | Why ozone matters | Drawing the radical
al-alkanes/nucsub: First step | Why iodoalkanes react fastest | OH⁻ conditions | Making a primary amine | Drawing the arrows
al-alkanes/sn: SN1 goes through a | SN2 goes through a | Why tertiary goes by SN1 | What sets the rate
al-alkanes/elim: Role of OH⁻ | Conditions | Drawing the middle arrow | What OH⁻ does
al-alkenes/addition: Why alkenes react | What the C=C does to Br₂ | First arrow | What forms next | Test result
al-alkenes/major: The major product is | Order of stability | Why | What to call them
al-alkenes/oxidation: Gentle conditions | Harsh conditions | What you see | What you can get
al-alkenes/h2so4: Two stages | Direct hydration catalyst | Role of the acid | Industrial conditions
al-alkenes/polymers: Drawing the polymer | Why they're unreactive | What a plasticiser does | Why PVC is stiff
al-alcohols/ethanol: Why alcohols boil higher | Fermentation needs | Why not hotter | Carbon neutral | Ethanol from plants, ethanol from oil | Fermentation, hydration
al-alcohols/making: Iodoform test | Which alcohols give it | Why alcohols are weaker acids than water | What you see
al-alcohols/oxidation: Oxidising agent | What you see | Aldehyde, or acid | Why tertiary alcohols don't | Aldehyde with Tollens' | Aldehyde with Fehling's
al-alcohols/dehydration: Catalyst | Type of reaction | Why the acid is a catalyst | Separating the layers | Drying | Final distillation
al-alcohols/carbonyls: Name of the mechanism | Drawing it | Reducing agent in equations | Why both isomers form | What you get
al-acids-esters/acids: Making an ester | The reaction is | Test for a carboxylic acid | Uses of esters | Naming an ester
al-acids-esters/acidity: Why carboxylic acids are acidic | So the | Why chloroethanoic acid is stronger | Why longer chains are weaker | Effect on the bond
al-acids-esters/hydrolysis: What alkali gives | Conditions | From fats and oils | Biodiesel is | Why use alkali
al-acids-esters/acyl: Name of the mechanism | What you see | Why industry uses the anhydride | Recrystallising | What the filtrations remove | Checking purity
al-aromatic/structure: How the ring forms | Where the electrons are | Shape | The hydrogenation evidence | Why it doesn't do addition
al-aromatic/esub: What attacks the ring | Making NO₂⁺ | Catalyst for acylation | Drawing the intermediate | Last arrow | At the end
al-aromatic/arenes: Halogenating the ring | Oxidising a side chain | Which place reacts | Why methylbenzene reacts faster
al-aromatic/directing: NH₂, OH and CH₃ | NO₂ and COOH | Explaining the speed
al-aromatic/phenol: Why phenol is so reactive | So the | What that does to bromine | What you see | Name of the product
al-aromatic/halogeno: Why chlorobenzene is unreactive | So the bond has | And the | Why acyl chlorides react fastest
al-nitrogen/amines: Why amines are bases | Why alkylamines are stronger than ammonia | Why phenylamine is weaker | Why you get a mixture | Avoiding a mixture, or making the salt | Use of quaternary salts
al-nitrogen/nitriles: Halogenoalkane to nitrile | Carbonyl to hydroxynitrile | Nitrile to acid | Name for that | Nitrile to amine
al-nitrogen/azo: Nitrobenzene to phenylamine | Making the diazonium salt | The ion made | Joining to a phenol | The group in the dye | Why it's coloured
al-nitrogen/amides: Why amides aren't basic | So the lone pair is | Hydrolysis | Reducing to an amine
al-nitrogen/condensation: What makes it condensation | Why polyamides are strong | Why they break down | So they are, unlike polyalkenes | Links in polyesters and polyamides
al-nitrogen/aminoacids: With both + and − charges | Why they're solids | What joins amino acids | Primary structure | Secondary structure | Tertiary structure | Showing the spots
al-nitrogen/electrophoresis: Why use a buffer | At one particular pH | Which way ions go | Effect of size | Effect of charge
al-nitrogen/dna: Where the substrate fits | Why only one isomer works | How a drug can work | What holds the two strands | How cisplatin joins DNA | So it
al-analysis/msir: Finding Mr | Reading an IR spectrum | Proving what it is | Spotting Cl or Br | Why high resolution helps
al-analysis/mplus1: Cause of the M+1 peak | How common it is | Heights of M and M+2 | The M peak
al-analysis/cnmr: Counting peaks | Why TMS is the standard | Choosing a solvent | Reading a peak
al-analysis/hnmr: Splitting | What n counts | Relative number of H | Ethyl group | Peak that isn't split
al-analysis/chromatography: What separates the substances | Setting up | What to mark at the end | In a column or GC | Why join it to a mass spec
al-synthesis/routes: Every step needs | Why short routes are better | Why choose this reaction | Making it greener
al-synthesis/techniques: Recrystallising | Removing impurities by shaking | Drying a liquid | Showing it's pure | Heating safely
al-chem-practicals/uncertainty: Burettes and temperature changes | Making it smaller | Getting a larger titre | If the error is too big to be uncertainty
al-chem-practicals/ions: Describing a solid | Adding more NaOH or NH₃ | Describing a gas | If nothing happens
al-chem-practicals/paper3: Tables | Titres | Heating a solid | Improving it | Graphs
al-chem-practicals/paper5: Naming variables | Making a solution | Odd result | Drawing the triangle | Types of error
al-chem-practicals/physical: Removing all the water | Moving a solution | After filling to the mark | Titrations | pH meter | Rates
al-chem-practicals/inorganicorganic: Write what you see | If nothing happens | Colour changes | Adding until no further change | Testing one unknown
al-nitrogen-sulfur/ammonia: Why nitrogen is unreactive | Also because it's a | Why ammonia is a base | The new bond in NH₄⁺ | Making ammonia in the lab | Testing for ammonia
al-nitrogen-sulfur/nox: When NO forms | Where the elements come from | How PAN forms | What PAN is part of | In making acid rain | Type of catalyst
+al-kinetics/factors: How a solid catalyst works | Why catalysts are greener | Two kinds of catalyst
+al-alkenes/polymers: Burning PVC
+al-redox/states: Disproportionation | Using oxidation numbers
+al-alkanes/burning: Why CO is toxic | Why branched alkanes boil lower
+al-alcohols/ethanol: Why small alcohols dissolve | Why long ones don't
+al-amount/reacting: Strong and weak acids | What an alkali is | How a salt forms
+al-atomic/particles: Charged particles in an electric field | How much they bend
+al-amount/moles: What masses are compared with
+al-atomic/ionisation: The dip from Group 15 to 16
+al-bonding/covalent: Covalent bond | Bond length
+al-energetics/enthalpy: Enthalpy of neutralisation
+al-thermo/entropy: What entropy is
+al-periodicity/trends: Why Al conducts better than Na | Why ions get smaller
+al-transition/complexes: Defining a transition element | Why they can bond to ligands
+al-transition/colour: Before and after ligands join | The colour you see
+al-transition/redox: Iodine titration | Its end point
+al-acids-esters/acyl: Making an acyl chloride
+al-aromatic/structure: The carbon atoms | The electrons
+al-nitrogen/aminoacids: Where it doesn't move
+al-analysis/hnmr: Finding OH and NH
+al-analysis/chromatography: Percentage in the mixture
+al-synthesis/techniques: Signs of impurity`;
const L = LESSONS.chemistry.alevel, out = window.MSLOG = [];
TXT.trim().split("\n").forEach(r => { const i = r.indexOf(":"), k = r.slice(0, i), ld = r.slice(i + 1).split("|").map(s => s.trim()), put = (a, w) => { if (a.length !== ld.length) out.push([w, a.length, ld.length]); return a.map((m, j) => ld[j] && !m.includes("§") ? ld[j] + "§" + m : m); };
  if (k[0] !== "+"){ const [t, id] = k.split("/"), p = L[t] && L[t].parts.find(x => x.id === id); if (!p || !p.ms) return out.push(["missing", k]); p.ms = put(p.ms, k); return; }
  const q = k.slice(1), all = []; Object.values(FIT.fit).forEach(f => ((f[q] || {}).ms || []).forEach(m => all.includes(m) || all.push(m))); const tagged = put(all, k); Object.values(FIT.fit).forEach(f => { if (f[q] && f[q].ms) f[q].ms = f[q].ms.map(m => { const j = all.indexOf(m); return j < 0 ? m : tagged[j]; }); }); });
/* Isotopes get a proper introduction of their own */
const P = L["al-atomic"].parts.find(x => x.id === "particles"), n = P.body.findIndex(b => typeof b === "string" && b.startsWith("**Isotopes** are"));
if (n >= 0) P.body.splice(n, 1, { h: "Isotopes" },
  "Not every atom of an element is identical. Take chlorine. Every chlorine atom has 17 protons, because that's what makes it chlorine. But about three quarters of them have 18 neutrons, and the rest have 20. These two kinds of atom are called **isotopes** of chlorine.",
  { key: "Isotopes are atoms of the same element, with the same number of protons but different numbers of neutrons." },
  { anim: "isotopes" },
  { table: [["Isotope", "Protons", "Neutrons", "Electrons", "Mass number"], ["Chlorine-35", "17", "18", "17", "35"], ["Chlorine-37", "17", "20", "17", "37"]] },
  "The number after the name is the mass number. So the atomic number is the same for both, and only the neutrons and the mass number change.",
  "**Do they react differently?** No. Both have 17 electrons in the same arrangement, and reactions are all about electrons. So isotopes have the **same chemical properties**. Their **physical properties**, such as density, are slightly different, because their masses are different.",
  "This is why the relative atomic mass of chlorine is 35.5 and not a whole number. It's the average of the two, and there's more of the lighter one. You'll work that out in the lesson on mass spectra.");
})();
