/* How topics are grouped and ordered for each exam board.
   Sciences follow Access Tuition's topic lists (accesstuition.com) for the boards it covers.
   Maths follows the Edexcel specification and Pearson Edexcel textbook chapters.
   Format: LAYOUTS[subject][level][board] = [[group, unit name, [topic ids]], ...]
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
    ["Year 12", "Topic 3 – Redox 1", ["al-redox"]],
    ["Year 12", "Topic 4 – Inorganic Chemistry and the Periodic Table", ["al-group2", "al-group7", "al-periodicity"]],
    ["Year 12", "Topic 5 – Formulae, Equations and Amount of Substance", ["al-amount"]],
    ["Year 12", "Topic 6 – Organic Chemistry 1", ["al-organic-basics", "al-alkanes", "al-alkenes", "al-alcohols"]],
    ["Year 12", "Topic 7 – Modern Analytical Techniques 1", ["al-analysis"]],
    ["Year 12", "Topic 8 – Energetics 1", ["al-energetics"]],
    ["Year 12", "Topic 9 – Kinetics 1", ["al-kinetics"]],
    ["Year 12", "Topic 10 – Equilibrium 1", ["al-equilibria"]],
    ["Year 13", "Topic 12 – Acids and Bases", ["al-acids"]],
    ["Year 13", "Topic 13 – Energetics 2", ["al-thermo"]],
    ["Year 13", "Topic 15 – Transition Metals", ["al-transition"]],
    ["Year 13", "Topic 17 – Organic Chemistry 2", ["al-acids-esters"]],
    ["Year 13", "Topic 18 – Organic Chemistry 3", ["al-aromatic", "al-nitrogen", "al-synthesis"]]]);
  set("chemistry", "alevel", ["ocrA"], [
    ["OCR A", "Topic 1 – Foundations in Chemistry", ["al-atomic", "al-amount", "al-bonding"]],
    ["OCR A", "Topic 2 – Periodic Table and Energy", ["al-periodicity", "al-group2", "al-group7", "al-energetics", "al-kinetics", "al-equilibria"]],
    ["OCR A", "Topic 3 – Core Organic Chemistry", ["al-organic-basics", "al-alkanes", "al-alkenes", "al-alcohols"]],
    ["OCR A", "Topic 4 – Physical Chemistry and Transition Elements", ["al-acids", "al-thermo", "al-redox", "al-transition"]],
    ["OCR A", "Topic 5 – Organic Chemistry and Analysis", ["al-aromatic", "al-acids-esters", "al-nitrogen", "al-synthesis", "al-analysis"]]]);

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

  /* ---------- Maths (Edexcel specification order) ---------- */
  set("maths", "gcse", ["default"], [
    ["Edexcel GCSE (1MA1)", "Number", ["place-value", "primes", "fdp", "indices", "surds", "bounds"]],
    ["Edexcel GCSE (1MA1)", "Algebra", ["expand-factorise", "rearrange", "proof", "functions", "straight-line", "graphs-other", "linear-eq", "quadratics", "simultaneous", "sequences"]],
    ["Edexcel GCSE (1MA1)", "Ratio, Proportion and Rates of Change", ["ratio", "proportion", "percent-change", "compound-measures", "rates-graphs"]],
    ["Edexcel GCSE (1MA1)", "Geometry and Measures", ["constructions", "angles", "similarity", "transformations", "circle-theorems", "area-volume", "pythag", "trig", "sine-cosine", "vectors"]],
    ["Edexcel GCSE (1MA1)", "Probability", ["prob-basics", "tree-venn"]],
    ["Edexcel GCSE (1MA1)", "Statistics", ["sampling", "charts", "histograms", "averages"]]]);
  set("maths", "alevel", ["default"], [
    ["Pure Mathematics", "Pure Year 1", ["al-quadratics", "al-lines-circles", "al-polynomials", "al-proof", "al-binomial", "al-trig-identities", "al-vectors", "al-diff", "al-integration", "al-logs"]],
    ["Pure Mathematics", "Pure Year 2", ["al-partial", "al-functions", "al-sequences", "al-radians", "al-parametric", "al-diff-rules", "al-numerical", "al-diffeq"]],
    ["Statistics", "Statistics Year 1", ["al-data", "al-probability", "al-binomial-dist", "al-hypothesis"]],
    ["Statistics", "Statistics Year 2", ["al-normal"]],
    ["Mechanics", "Mechanics Year 1", ["al-suvat", "al-forces"]],
    ["Mechanics", "Mechanics Year 2", ["al-moments", "al-friction", "al-projectiles"]],
    ["Exam practice", "Past-paper Practice", ["al-maths-papers"]]]);
  return L;
})();
