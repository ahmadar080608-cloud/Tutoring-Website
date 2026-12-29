/* How topics are grouped and ordered for each exam board.
   Sciences follow Access Tuition's topic lists (accesstuition.com) for the boards it covers.
   Maths follows the old Maths Genie revision pages (by grade for GCSE; C1–C4, S1, M1 for A-level).
   Format: LAYOUTS[subject][level][board] = [[group, unit name, [topic ids or [label, topic id]]], ...]
   "default" is used for any board without its own layout. */
window.LAYOUTS = (function () {
  const L = {};
  const set = (s, l, boards, rows) => { L[s] = L[s] || {}; L[s][l] = L[s][l] || {}; boards.forEach(b => L[s][l][b] = rows); };

  /* ---------- GCSE Biology ---------- */
  set("biology", "gcse", ["default", "aqa"], [
    ["Paper 1", "Topic 1 – Cell Biology", ["cells", "microscopy", "mitosis", "transport"]],
    ["Paper 1", "Topic 2 – Organisation", ["digestion", "heart", "disease-noncomm", "plant-organs"]],
    ["Paper 1", "Topic 3 – Infection and Response", ["pathogens", "immune"]],
    ["Paper 1", "Topic 4 – Bioenergetics", ["photosynthesis", "respiration"]],
    ["Paper 2", "Topic 5 – Homeostasis and Response", ["nervous", "hormones", "kidney"]],
    ["Paper 2", "Topic 6 – Inheritance, Variation and Evolution", ["meiosis", "genetics", "evolution"]],
    ["Paper 2", "Topic 7 – Ecology", ["ecosystems", "cycles"]]]);
  set("biology", "gcse", ["edexcel"], [
    ["Paper 1", "Topic 1 – Key Concepts", ["cells", "microscopy", "digestion", "transport"]],
    ["Paper 1", "Topic 2 – Cells and Control", ["mitosis", "nervous"]],
    ["Paper 1", "Topic 3 – Genetics", ["meiosis", "genetics"]],
    ["Paper 1", "Topic 4 – Natural Selection", ["evolution"]],
    ["Paper 2", "Topic 5 – Health and Disease", ["pathogens", "immune", "disease-noncomm"]],
    ["Paper 2", "Topic 6 – Plant Structures", ["photosynthesis", "plant-organs"]],
    ["Paper 2", "Topic 7 – Animal Co-ordination", ["hormones", "kidney"]],
    ["Paper 2", "Topic 8 – Transport in Animals", ["heart", "respiration"]],
    ["Paper 2", "Topic 9 – Ecosystems", ["ecosystems", "cycles"]]]);

  /* ---------- GCSE Chemistry ---------- */
  set("chemistry", "gcse", ["default", "aqa"], [
    ["Paper 1", "Topic 1 – Atomic Structure and the Periodic Table", ["atoms", "history-atom", "electron-config", "groups", "transition"]],
    ["Paper 1", "Topic 2 – Bonding, Structure and Properties of Matter", ["ionic", "covalent", "giant-covalent", "states"]],
    ["Paper 1", "Topic 3 – Quantitative Chemistry", ["moles", "reacting-masses", "concentration"]],
    ["Paper 1", "Topic 4 – Chemical Changes", ["reactivity", "acids", "electrolysis", "titration"]],
    ["Paper 2", "Topic 5 – Energy Changes", ["energy", "cells"]],
    ["Paper 2", "Topic 6 – The Rate of Chemical Change", ["rates", "equilibrium"]],
    ["Paper 2", "Topic 7 – Organic Chemistry", ["crude-oil", "alkenes"]],
    ["Paper 2", "Topic 8 – Chemical Analysis", ["analysis"]],
    ["Paper 2", "Topic 9 – Chemistry of the Atmosphere", ["atmosphere"]],
    ["Paper 2", "Topic 10 – Using Resources", ["resources"]]]);
  set("chemistry", "gcse", ["edexcel"], [
    ["Paper 1", "Topic 1 – Key Concepts", ["atoms", "history-atom", "electron-config", "ionic", "covalent", "giant-covalent", "moles", "reacting-masses"]],
    ["Paper 1", "Topic 2 – States of Matter and Mixtures", ["states"]],
    ["Paper 1", "Topic 3 – Chemical Changes", ["acids", "electrolysis"]],
    ["Paper 1", "Topic 4 – Extracting Metals and Equilibria", ["reactivity", "equilibrium"]],
    ["Paper 2", "Topic 5 – Transition Metals", ["transition", "concentration", "titration", "cells"]],
    ["Paper 2", "Topic 6 – Groups in the Periodic Table", ["groups"]],
    ["Paper 2", "Topic 7 – Rates of Reaction", ["rates", "energy"]],
    ["Paper 2", "Topic 8 – Fuels and Earth Science", ["crude-oil", "atmosphere"]],
    ["Paper 2", "Topic 9 – Qualitative Analysis", ["analysis", "alkenes", "resources"]]]);

  /* ---------- GCSE Physics ---------- */
  set("physics", "gcse", ["default", "aqa"], [
    ["Paper 1", "Topic 1 – Energy", ["energy-stores", "energy-resources"]],
    ["Paper 1", "Topic 2 – Electricity", ["circuits", "power-mains", "static"]],
    ["Paper 1", "Topic 3 – Particle Model of Matter", ["density", "heat", "gas-pressure"]],
    ["Paper 1", "Topic 4 – Atomic Structure", ["radiation", "half-life", "fission-fusion"]],
    ["Paper 2", "Topic 5 – Forces", ["motion", "newton", "forces-matter", "stopping", "momentum"]],
    ["Paper 2", "Topic 6 – Waves", ["waves", "em-spectrum", "light"]],
    ["Paper 2", "Topic 7 – Magnetism and Electromagnetism", ["magnetism"]],
    ["Paper 2", "Topic 8 – Space", ["space"]]]);
  set("physics", "gcse", ["edexcel"], [
    ["Paper 1", "Topic 2 – Motion and Forces", ["motion", "newton", "stopping", "momentum"]],
    ["Paper 1", "Topic 3 – Conservation of Energy", ["energy-stores", "energy-resources"]],
    ["Paper 1", "Topic 4 – Waves", ["waves"]],
    ["Paper 1", "Topic 5 – Electromagnetic Spectrum", ["em-spectrum", "light"]],
    ["Paper 1", "Topic 6 – Radioactivity", ["radiation", "half-life", "fission-fusion"]],
    ["Paper 1", "Topic 7 – Astronomy", ["space"]],
    ["Paper 2", "Topic 9 – Forces and their Effects", ["forces-matter"]],
    ["Paper 2", "Topic 10 – Electricity and Circuits", ["circuits", "power-mains"]],
    ["Paper 2", "Topic 11 – Static Electricity", ["static"]],
    ["Paper 2", "Topic 12 – Magnetism and Electromagnetic Induction", ["magnetism"]],
    ["Paper 2", "Topic 14 – Particle Model", ["density", "heat", "gas-pressure"]]]);

  /* ---------- A-level Biology (AQA) ---------- */
  set("biology", "alevel", ["default", "aqa"], [
    ["Year 12", "Topic 1 – Biological Molecules", ["al-carbs", "al-proteins", "al-nucleic"]],
    ["Year 12", "Topic 2 – Cells", ["al-cells", "al-membranes", "al-cellcycle", "al-immunity"]],
    ["Year 12", "Topic 3 – Exchange of Substances", ["al-exchange", "al-haemoglobin", "al-plant-transport"]],
    ["Year 12", "Topic 4 – Genetic Information", ["al-protein-synth", "al-diversity"]],
    ["Year 13", "Topic 5 – Energy Transfer in and Between Organisms", ["al-photosynthesis", "al-respiration", "al-ecosystems"]],
    ["Year 13", "Topic 6 – Organisms Respond to Changes in the Environment", ["al-plant-responses", "al-nerves", "al-muscles", "al-homeostasis"]],
    ["Year 13", "Topic 7 – Genetics, Populations, Evolution and Ecosystems", ["al-inheritance", "al-popgen"]],
    ["Year 13", "Topic 8 – The Control of Gene Expression", ["al-gene-expression", "al-biotech"]],
    ["Practicals & exam practice", "Practical Questions", ["al-bio-practicals"]],
    ["Practicals & exam practice", "Past-paper & Evaluation Questions", ["al-bio-papers"]]]);

  /* ---------- A-level Chemistry ---------- */
  set("chemistry", "alevel", ["default", "aqa"], [
    ["Physical Chemistry (3.1)", "Topic 1 – Atomic Structure", ["al-atomic"]],
    ["Physical Chemistry (3.1)", "Topic 2 – Amount of Substance", ["al-amount"]],
    ["Physical Chemistry (3.1)", "Topic 3 – Bonding", ["al-bonding"]],
    ["Physical Chemistry (3.1)", "Topic 4 – Energetics", ["al-energetics"]],
    ["Physical Chemistry (3.1)", "Topics 5 & 9 – Kinetics and Rate Equations", ["al-kinetics"]],
    ["Physical Chemistry (3.1)", "Topics 6 & 10 – Chemical Equilibria, Kc and Kp", ["al-equilibria"]],
    ["Physical Chemistry (3.1)", "Topics 7 & 11 – Oxidation, Reduction and Electrode Potentials", ["al-redox"]],
    ["Physical Chemistry (3.1)", "Topic 8 – Thermodynamics", ["al-thermo"]],
    ["Physical Chemistry (3.1)", "Topic 12 – Acids and Bases", ["al-acids"]],
    ["Physical Chemistry (3.1)", "Physical Practical Questions", ["al-chem-practicals"]],
    ["Inorganic Chemistry (3.2)", "Topics 1 & 4 – Periodicity and Period 3", ["al-periodicity"]],
    ["Inorganic Chemistry (3.2)", "Topic 2 – Group 2", ["al-group2"]],
    ["Inorganic Chemistry (3.2)", "Topic 3 – Group 7", ["al-group7"]],
    ["Inorganic Chemistry (3.2)", "Topics 5 & 6 – Transition Metals and Reactions of Ions", ["al-transition"]],
    ["Organic Chemistry (3.3)", "Topic 1 – Introduction to Organic Chemistry", ["al-organic-basics"]],
    ["Organic Chemistry (3.3)", "Topics 2 & 3 – Alkanes and Halogenoalkanes", ["al-alkanes"]],
    ["Organic Chemistry (3.3)", "Topic 4 – Alkenes", ["al-alkenes"]],
    ["Organic Chemistry (3.3)", "Topics 5 & 8 – Alcohols, Aldehydes and Ketones", ["al-alcohols"]],
    ["Organic Chemistry (3.3)", "Topics 6, 15 & 16 – Organic Analysis, NMR and Chromatography", ["al-analysis"]],
    ["Organic Chemistry (3.3)", "Topic 9 – Carboxylic Acids", ["al-acids-esters"]],
    ["Organic Chemistry (3.3)", "Topic 10 – Aromatic Chemistry", ["al-aromatic"]],
    ["Organic Chemistry (3.3)", "Topics 11–13 – Amines, Polymers, Amino Acids, Proteins and DNA", ["al-nitrogen"]],
    ["Organic Chemistry (3.3)", "Topic 14 – Organic Synthesis", ["al-synthesis"]],
    ["Exam practice", "Past-paper Practice", ["al-chem-papers"]]]);
  set("chemistry", "alevel", ["edexcel"], [
    ["Year 12", "Topic 1 – Atomic Structure and the Periodic Table", ["al-atomic"]],
    ["Year 12", "Topic 2 – Bonding and Structure", ["al-bonding"]],
    ["Year 12", "Topics 3 & 14 – Redox 1 and 2", ["al-redox"]],
    ["Year 12", "Topic 4 – Inorganic Chemistry and the Periodic Table", ["al-group2", "al-group7", "al-periodicity"]],
    ["Year 12", "Topic 5 – Formulae, Equations and Amount of Substance", ["al-amount"]],
    ["Year 12", "Topic 6 – Organic Chemistry 1", ["al-organic-basics", "al-alkanes", "al-alkenes", "al-alcohols"]],
    ["Year 12", "Topics 7 & 19 – Modern Analytical Techniques 1 and 2", ["al-analysis"]],
    ["Year 12", "Topic 8 – Energetics 1", ["al-energetics"]],
    ["Year 12", "Topics 9 & 16 – Kinetics 1 and 2", ["al-kinetics"]],
    ["Year 12", "Topics 10 & 11 – Equilibrium 1 and 2", ["al-equilibria"]],
    ["Year 13", "Topic 12 – Acids and Bases", ["al-acids"]],
    ["Year 13", "Topic 13 – Energetics 2", ["al-thermo"]],
    ["Year 13", "Topic 15 – Transition Metals", ["al-transition"]],
    ["Year 13", "Topic 17 – Organic Chemistry 2", ["al-acids-esters"]],
    ["Year 13", "Topic 18 – Organic Chemistry 3", ["al-aromatic", "al-nitrogen", "al-synthesis"]],
    ["Practical skills", "Core Practicals", ["al-chem-practicals"]]]);
  set("chemistry", "alevel", ["ocrA"], [
    ["OCR A", "Topic 1 – Foundations in Chemistry", ["al-atomic", "al-amount", "al-bonding"]],
    ["OCR A", "Topic 2 – Periodic Table and Energy", ["al-periodicity", "al-group2", "al-group7", "al-energetics", "al-kinetics", "al-equilibria"]],
    ["OCR A", "Topic 3 – Core Organic Chemistry", ["al-organic-basics", "al-alkanes", "al-alkenes", "al-alcohols"]],
    ["OCR A", "Topic 4 – Physical Chemistry and Transition Elements", ["al-acids", "al-thermo", "al-redox", "al-transition"]],
    ["OCR A", "Topic 5 – Organic Chemistry and Analysis", ["al-aromatic", "al-acids-esters", "al-nitrogen", "al-synthesis", "al-analysis"]],
    ["OCR A", "Practical Skills (PAGs)", ["al-chem-practicals"]]]);
  set("chemistry", "alevel", ["cie"], [
    ["Physical chemistry", "Topic 1 – Atomic Structure", ["al-atomic"]],
    ["Physical chemistry", "Topics 2 & 4 – Stoichiometry and Gases", ["al-amount"]],
    ["Physical chemistry", "Topics 3 & 4 – Bonding and Solids", ["al-bonding"]],
    ["Physical chemistry", "Topic 5 – Chemical Energetics", ["al-energetics"]],
    ["Physical chemistry", "Topics 6 & 24 – Electrochemistry", ["al-redox"]],
    ["Physical chemistry", "Topics 7 & 25 – Equilibria", ["al-equilibria", "al-acids"]],
    ["Physical chemistry", "Topics 8 & 26 – Reaction Kinetics", ["al-kinetics"]],
    ["Physical chemistry", "Topic 23 – Chemical Energetics (A Level)", ["al-thermo"]],
    ["Inorganic chemistry", "Topic 9 – Chemical Periodicity", ["al-periodicity"]],
    ["Inorganic chemistry", "Topics 10 & 27 – Group 2", ["al-group2"]],
    ["Inorganic chemistry", "Topic 11 – Group 17", ["al-group7"]],
    ["Inorganic chemistry", "Topic 12 – Nitrogen and Sulfur", ["al-nitrogen-sulfur"]],
    ["Inorganic chemistry", "Topic 28 – Transition Elements", ["al-transition"]],
    ["Organic chemistry", "Topics 13 & 29 – Introduction to Organic Chemistry", ["al-organic-basics"]],
    ["Organic chemistry", "Topics 14, 15 & 20 – Hydrocarbons and Halogenoalkanes", ["al-alkanes", "al-alkenes"]],
    ["Organic chemistry", "Topics 16 & 17 – Alcohols and Carbonyls", ["al-alcohols"]],
    ["Organic chemistry", "Topics 18 & 33 – Carboxylic Acids and Derivatives", ["al-acids-esters"]],
    ["Organic chemistry", "Topics 30, 31 & 32 – Arenes and Phenol", ["al-aromatic"]],
    ["Organic chemistry", "Topics 19, 34 & 35 – Nitrogen Compounds and Polymers", ["al-nitrogen"]],
    ["Organic chemistry", "Topics 21 & 36 – Organic Synthesis", ["al-synthesis"]],
    ["Analysis", "Topics 22 & 37 – Analytical Techniques", ["al-analysis"]],
    ["Practical skills", "Papers 3 & 5", ["al-chem-practicals"]]]);

  /* ---------- A-level Physics (AQA) ---------- */
  set("physics", "alevel", ["default", "aqa"], [
    ["Year 12", "Topic 2 – Particles and Radiation", ["al-particles", "al-quantum"]],
    ["Year 12", "Topic 3 – Waves", ["al-waves", "al-optics"]],
    ["Year 12", "Topic 4 – Mechanics", ["al-kinematics", "al-forces", "al-work-energy"]],
    ["Year 12", "Topic 5 – Materials", ["al-materials"]],
    ["Year 12", "Topic 6 – Electricity", ["al-dc", "al-circuits"]],
    ["Year 13", "Topic 7 – Further Mechanics", ["al-circular", "al-shm"]],
    ["Year 13", "Topic 8 – Thermal Physics", ["al-thermal"]],
    ["Year 13", "Topic 9 – Fields and Their Consequences", ["al-gravity", "al-electric", "al-capacitors", "al-magnetic"]],
    ["Year 13", "Topic 10 – Nuclear Physics", ["al-nuclear"]],
    ["Year 13 options", "Option A – Astrophysics", ["al-astro"]],
    ["Year 13 options", "Option B – Medical Physics", ["al-medical"]],
    ["Year 13 options", "Option C – Engineering Physics", ["al-engineering"]],
    ["Year 13 options", "Option D – Turning Points in Physics", ["al-turning"]],
    ["Year 13 options", "Option E – Electronics", ["al-electronics"]]]);

  /* ---------- Maths: the old Maths Genie order (old.mathsgenie.co.uk) ----------
     GCSE is listed by grade, numbered exactly as Maths Genie numbered it; A-level follows its old modules (C1–C4, S1, M1).
     Each entry is [Maths Genie name, site topic that teaches it]. */
  set("maths", "gcse", ["default"], [
    ["Maths Genie GCSE Revision", "Grade 1", [["1.1 Addition and Subtraction", "place-value"], ["1.2 Multiplication and Division", "place-value"], ["1.3 Time", "compound-measures"], ["1.4 Metric Conversions", "compound-measures"], ["1.5 Writing, Simplifying and Ordering Fractions", "fdp"], ["1.6 Place Value", "place-value"], ["1.7 Rounding", "place-value"], ["1.8 Negative Numbers", "place-value"], ["1.9 Powers and Roots", "indices"], ["1.10 BIDMAS", "place-value"], ["1.11 Factors and Multiples", "primes"], ["1.12 Coordinates", "straight-line"], ["1.13 Pictograms", "charts"]]],
    ["Maths Genie GCSE Revision", "Grade 2", [["2.1 Calculation Problems", "place-value"], ["2.2 Using a Calculator", "place-value"], ["2.3 Systematic Listing", "prob-basics"], ["2.4 Fractions of an Amount", "fdp"], ["2.5 Fractions, Decimals and Percentages", "fdp"], ["2.6 Simplifying Algebra", "expand-factorise"], ["2.7 Writing an Expression", "expand-factorise"], ["2.8 Function Machines", "functions"], ["2.9 Solving One Step Equations", "linear-eq"], ["2.10 Angles", "angles"], ["2.11 Area and Perimeter", "area-volume"], ["2.12 Probability", "prob-basics"], ["2.13 Frequency Polygons", "charts"], ["2.14 Averages", "averages"], ["2.15 Bar Charts", "charts"], ["2.16 Stem and Leaf", "charts"], ["2.17 Pie Charts", "charts"]]],
    ["Maths Genie GCSE Revision", "Grade 3", [["3.1 Error Intervals", "bounds"], ["3.2 Fractions", "fdp"], ["3.3 Estimating", "place-value"], ["3.4 Writing and Simplifying Ratio", "ratio"], ["3.5 Ratio", "ratio"], ["3.6 Proportion", "proportion"], ["3.7 Percentages", "percent-change"], ["3.8 Percentage Change", "percent-change"], ["3.9 Exchange Rates", "ratio"], ["3.10 Conversions and Units", "compound-measures"], ["3.11 Scale Drawings", "ratio"], ["3.12 Best Buy Questions", "ratio"], ["3.13 Substitution", "rearrange"], ["3.14 Solving Equations", "linear-eq"], ["3.15 Drawing Linear Graphs", "straight-line"], ["3.16 Area and Circumference of Circles", "area-volume"], ["3.17 Transformations", "transformations"], ["3.18 Area of Compound Shapes", "area-volume"], ["3.19 Frequency Trees", "tree-venn"], ["3.20 Two Way Tables", "prob-basics"]]],
    ["Maths Genie GCSE Revision", "Grade 4", [["4.1 Compound Interest and Depreciation", "percent-change"], ["4.2 Indices", "indices"], ["4.3 Prime Factors, HCF and LCM", "primes"], ["4.4 Real Life and Distance Time Graphs", "rates-graphs"], ["4.5 Inequalities", "linear-eq"], ["4.6 Forming and Solving Equations", "linear-eq"], ["4.7 Sequences (Nth Term)", "sequences"], ["4.8 Expanding and Factorising", "expand-factorise"], ["4.9 Pythagoras", "pythag"], ["4.10 Angles in Parallel Lines", "angles"], ["4.11 Angles in Polygons", "angles"], ["4.12 Surface Area", "area-volume"], ["4.13 Volume of a Prism", "area-volume"], ["4.14 Cylinders", "area-volume"], ["4.15 Loci and Construction", "constructions"], ["4.16 Bearings", "constructions"], ["4.17 Plans and Elevations", "area-volume"], ["4.18 Averages from Frequency Tables", "averages"], ["4.19 Probability", "prob-basics"], ["4.20 Scatter Graphs", "charts"]]],
    ["Maths Genie GCSE Revision", "Grade 5", [["5.1 Writing a Ratio as a Fraction or Linear Function", "ratio"], ["5.2 Direct and Inverse Proportion", "proportion"], ["5.3 Reverse Percentages", "percent-change"], ["5.4 Standard Form", "indices"], ["5.5 Speed and Density", "compound-measures"], ["5.6 Changing the Subject of a Formula", "rearrange"], ["5.7 Expanding and Factorising Quadratics", "expand-factorise"], ["5.8 Solving Quadratics", "quadratics"], ["5.9 Drawing Quadratic Graphs", "quadratics"], ["5.10 Drawing Other Graphs: Cubic/Reciprocal", "graphs-other"], ["5.11 Simultaneous Equations", "simultaneous"], ["5.12 Solving Simultaneous Equations Graphically", "simultaneous"], ["5.13 Midpoint of a Line Segment", "straight-line"], ["5.14 Gradient of a Line", "straight-line"], ["5.15 Equation of a Line", "straight-line"], ["5.16 Spheres and Cones", "area-volume"], ["5.17 Sector Areas and Arc Lengths", "area-volume"], ["5.18 Similar Shapes (Lengths)", "similarity"], ["5.19 SOHCAHTOA (Trigonometry)", "trig"], ["5.20 Exact trig values", "trig"], ["5.21 Vectors", "vectors"], ["5.22 Probability Trees", "tree-venn"], ["5.23 Venn Diagrams", "tree-venn"]]],
    ["Maths Genie GCSE Revision", "Grade 6", [["6.1 Recurring Decimals to Fractions", "fdp"], ["6.2 Fractional and Negative Indices", "indices"], ["6.3 The Product Rule for Counting", "prob-basics"], ["6.4 Repeated Percentage Change", "percent-change"], ["6.5 Expanding Triple Brackets", "expand-factorise"], ["6.6 Parallel and Perpendicular Lines", "straight-line"], ["6.7 Inequalities on Graphs", "graphs-other"], ["6.8 Similar Shapes (Area and Volume)", "similarity"], ["6.9 Enlarging with Negative Scale Factors", "transformations"], ["6.10 Circle Theorems", "circle-theorems"], ["6.11 Cumulative Frequency", "charts"], ["6.12 Box Plots", "charts"], ["6.13 Capture Recapture", "sampling"]]],
    ["Maths Genie GCSE Revision", "Grade 7", [["7.1 Surds", "surds"], ["7.2 Bounds", "bounds"], ["7.3 Direct and Inverse Proportion", "proportion"], ["7.4 Quadratic Formula", "quadratics"], ["7.5 Factorising Harder Quadratics", "expand-factorise"], ["7.6 Algebraic Fractions", "rearrange"], ["7.7 Rearranging Harder Formulae", "rearrange"], ["7.8 Trigonometric and Exponential Graphs", "graphs-other"], ["7.9 Inverse and Composite Functions", "functions"], ["7.10 Iteration", "functions"], ["7.11 Finding the Area of Any Triangle", "sine-cosine"], ["7.12 The Sine Rule", "sine-cosine"], ["7.13 The Cosine Rule", "sine-cosine"], ["7.14 Congruent Triangles", "similarity"], ["7.15 3d Pythagoras and Trigonometry", "pythag"], ["7.16 Histograms", "histograms"], ["7.17 Conditional Probability", "tree-venn"]]],
    ["Maths Genie GCSE Revision", "Grade 8/9", [["8.1 Quadratic Simultaneous Equations", "simultaneous"], ["8.2 Transforming Graphs y=f(x)", "functions"], ["8.3 Proof", "proof"], ["8.4 Completing the Square", "quadratics"], ["8.5 The Nth Term of a Quadratic Sequence", "sequences"], ["8.6 Quadratic Inequalities", "quadratics"], ["8.7 Velocity Time Graphs", "rates-graphs"], ["8.8 Proof of the Circle Theorems", "circle-theorems"], ["8.9 Perpendicular Lines and the equation of a tangent", "graphs-other"], ["8.10 Vectors Proof Questions", "vectors"], ["8.11 Probability Equation Questions", "tree-venn"]]],
    /* what the two International GCSE boards add (js/data/lessons/maths-gcse-10.js) */
    ["International GCSE extras", "Number and algebra", [["9.1 Types of number", "primes"], ["9.2 Set language and notation", "tree-venn"], ["9.3 Timetables and time zones", "compound-measures"], ["9.4 Exponential growth and decay", "percent-change"], ["9.7 Adding up an arithmetic series", "sequences"], ["9.8 Cubic and exponential sequences", "sequences"], ["9.27 Factorising by grouping", "expand-factorise"], ["9.28 Equations with the unknown in the power", "indices"]]],
    ["International GCSE extras", "Graphs, functions and calculus", [["9.5 Solving equations with graphs", "graphs-other"], ["9.6 Sketching curves", "graphs-other"], ["9.9 Domain, range and mappings", "functions"], ["9.10 Stretching graphs", "functions"], ["9.22 Length of a line segment", "straight-line"], ["9.11 Gradient of a curve", "igcse-calculus"], ["9.12 Differentiation", "igcse-calculus"], ["9.13 Turning points and using calculus", "igcse-calculus"], ["9.14 Motion with calculus", "igcse-calculus"]]],
    ["International GCSE extras", "Shape, trigonometry and vectors", [["9.15 Symmetry", "igcse-symmetry"], ["9.16 Nets", "area-volume"], ["9.24 Frustums and parts of solids", "area-volume"], ["9.17 Chords and tangents", "circle-theorems"], ["9.18 Intersecting chords", "circle-theorems"], ["9.19 Angles of elevation and depression", "trig"], ["9.20 Trigonometric equations", "trig"], ["9.21 The sine rule: when there are two answers", "sine-cosine"], ["9.23 Magnitude and position vectors", "vectors"]]],
    ["International GCSE extras", "Statistics", [["9.25 Quartiles and the interquartile range", "averages"], ["9.26 Percentiles", "charts"]]]]);
  set("maths", "alevel", ["default"], [
    ["Pure", "Core 1", [["Indices and Surds", "al-quadratics"], ["Algebra and Functions 1", "al-quadratics"], ["Algebra and Functions 2", "al-functions"], ["Coordinate Geometry", "al-lines-circles"], ["Sequences and Series", "al-sequences"], ["Differentiation and Integration 1", "al-diff"], ["Differentiation and Integration 2", "al-integration"]]],
    ["Pure", "Core 2", [["Factor Theorem and Remainder Theorem", "al-polynomials"], ["The Binomial Expansion", "al-binomial"], ["Sequences and Series", "al-sequences"], ["Coordinate Geometry - Circles", "al-lines-circles"], ["Logs", "al-logs"], ["Geometry - Sine Rule, Cosine Rule, Sectors, Arcs", "al-radians"], ["The Trapezium Rule", "al-numerical"], ["Differentiation and Integration", "al-diff"], ["Trigonometry", "al-trig-identities"], ["Trig Identities", "al-trig-identities"]]],
    ["Pure", "Core 3", [["Functions", "al-functions"], ["Logs", "al-logs"], ["Numerical Methods", "al-numerical"], ["Trigonometry", "al-trig-identities"], ["Differentiation", "al-diff-rules"]]],
    ["Pure", "Core 4", [["Partial Fractions and The Binomial Expansion", "al-partial"], ["Differentiation", "al-diff-rules"], ["Integration", "al-integration"], ["Parametric Equations", "al-parametric"], ["Differential Equations", "al-diffeq"], ["Vectors", "al-vectors"]]],
    ["Applied", "Statistics 1", [["Representing Data", "al-data"], ["Correlation and Regression", "al-data"], ["Probability", "al-probability"], ["Discrete Random Variables", "al-binomial-dist"], ["The Normal Distribution", "al-normal"]]],
    ["Applied", "Mechanics 1", [["SUVAT", "al-suvat"], ["Velocity Time Graphs", "al-suvat"], ["Resolving Forces", "al-forces"], ["Dynamics - F=ma", "al-forces"], ["Dynamics - Plane", "al-friction"], ["Momentum", "al-forces"], ["Moments", "al-moments"], ["Vectors", "al-vectors"]]],
    ["New since 2017", "Topics added in the current A-level", [["Proof", "al-proof"], ["Hypothesis Testing", "al-hypothesis"], ["Projectiles", "al-projectiles"]]],
    ["Exam practice", "Past-paper Practice", [["Mixed past-paper questions", "al-maths-papers"]]]]);
  return L;
})();
