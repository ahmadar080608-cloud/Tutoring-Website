(function(){
const T=(id,t,s,p,an,x={})=>Object.assign({id,t,s,p,an},x);
window.SUBJECTS.biology={
name:"Biology",icon:"🧬",blurb:"Cells, organisms, genetics and ecosystems, from GCSE through to A-level.",
levels:{
gcse:{boards:BOARDS.biology.gcse,intro:"The units follow AQA's order. Edexcel, OCR, Eduqas and Cambridge cover the same biology in a different order.",units:[
{name:"Cell biology",topics:[
T("cells","Cell structure","Animal, plant and bacterial cells; eukaryotes vs prokaryotes.",
 ["Animal: nucleus, cytoplasm, cell membrane, mitochondria, ribosomes.","Plant adds: cell wall (cellulose), chloroplasts, permanent vacuole.","Bacteria (prokaryotes): no nucleus; DNA loop and plasmids; cell wall.","Magnification = image size ÷ actual size."],
 "A cell is a factory: the nucleus is the manager's office, mitochondria are the power station, ribosomes are the assembly line.",
 {q:"An image is 30 mm long; magnification ×1500. Find the actual size in μm.",a:"30 ÷ 1500 = 0.02 mm = 20 μm."}),
T("microscopy","Microscopy & specialised cells","Light vs electron microscopes; cell differentiation.",
 ["Electron microscopes have higher magnification and **resolution**.","Specialised cells: sperm (tail, mitochondria), root hair (large surface), xylem (hollow, lignin).","Differentiation: cells become specialised; most animal cells lose this ability early."],
 "Resolution is the difference between a blurry and a sharp photo of the same size: zoom alone doesn't add detail."),
T("mitosis","Cell division & stem cells","Cell cycle, mitosis and uses of stem cells.",
 ["Cell cycle: DNA replicates, organelles copy, then mitosis separates chromosomes, cytoplasm divides.","Mitosis makes two genetically identical cells for growth and repair.","Stem cells: embryonic (any cell type), adult bone marrow (some types), plant meristems.","Ethical issues and rejection risk; therapeutic cloning."],
 "Mitosis is photocopying a whole book, then splitting the copies into two identical folders.",
 {q:"Why are cells produced by mitosis genetically identical?",a:"The DNA is copied exactly before division and one copy of each chromosome goes to each cell."}),
T("transport","Diffusion, osmosis & active transport","How substances move in and out of cells.",
 ["Diffusion: net movement from high to low concentration, passive.","Osmosis: diffusion of **water** across a partially permeable membrane, from dilute to concentrated solution.","Active transport: against the gradient, needs energy (respiration).","Exchange surfaces: large surface area, thin, good blood supply, ventilated."],
 "Diffusion is people spreading out of a packed train onto an empty platform; active transport is pushing your way back on against the crowd.",
 {anim:"diffusion",q:"A potato chip loses mass in a sugar solution. Explain why.",a:"The solution is more concentrated than the cell contents, so water leaves the cells by osmosis."})
]},
{name:"Organisation",topics:[
T("digestion","Digestion & enzymes","Enzymes, the digestive system and food tests.",
 ["Lock and key: substrate fits the active site.","Amylase: starch → sugars. Protease: protein → amino acids. Lipase: lipids → fatty acids + glycerol.","Denatured at high temperature or wrong pH: active site changes shape.","Food tests: iodine (starch), Benedict's (sugars), biuret (protein), Sudan III (lipids)."],
 "An enzyme is a key-cutting machine that only works on one shape of key; heat it too much and it warps.",
 {anim:"enzyme",q:"Why does enzyme activity drop sharply above the optimum temperature?",a:"The active site changes shape (denatures), so the substrate no longer fits."}),
T("heart","Heart, blood & circulation","Double circulation, blood vessels and blood.",
 ["Double circulation: lungs and body. Right side pumps deoxygenated blood to the lungs.","Arteries: thick muscular walls, high pressure. Veins: valves. Capillaries: one cell thick.","Red cells (haemoglobin, no nucleus), white cells, platelets, plasma.","Coronary heart disease: stents, statins, transplants."],
 "Double circulation is two delivery loops from one depot: a quick run to the lungs to collect oxygen, then a long round of the body to drop it off.",
 {q:"Why does the left ventricle have a thicker wall than the right?",a:"It pumps blood all round the body, so it needs higher pressure."}),
T("plant-organs","Plant tissues & transport","Leaf structure, xylem, phloem, transpiration.",
 ["Xylem carries water and minerals up (dead, lignified). Phloem carries sugars both ways (translocation).","Transpiration increases with temperature, light, wind; decreases with humidity.","Guard cells open and close stomata."],
 "Transpiration is drinking through a straw: water evaporating from the leaves pulls a column of water up the stem."),
T("disease-noncomm","Non-communicable disease","Risk factors, cancer and lifestyle.",
 ["Risk factors: smoking, diet, alcohol, obesity, exercise.","Benign tumours stay put; malignant ones spread (metastasise).","Correlation between a risk factor and disease doesn't prove cause."])
]},
{name:"Infection & response",topics:[
T("pathogens","Pathogens & disease","Viruses, bacteria, fungi and protists.",
 ["Viruses: measles, HIV, TMV. Bacteria: salmonella, gonorrhoea. Fungi: rose black spot. Protist: malaria.","Spread by air, water, direct contact, vectors.","Prevent: hygiene, isolation, vaccination, destroying vectors."],
 "Pathogens are uninvited guests; each one has its own way of getting through the door."),
T("immune","Immune system, vaccines & antibiotics","Defences, white blood cells, vaccination, drugs.",
 ["Non-specific: skin, nose, trachea cilia, stomach acid.","White blood cells: phagocytosis, antibodies, antitoxins.","Vaccines: dead/inactive pathogen → memory cells → faster secondary response.","Antibiotics kill bacteria, not viruses. Resistance develops by natural selection.","Drug trials: preclinical, then low-dose healthy volunteers, then double-blind with placebo."],
 "A vaccine is a 'wanted' poster: the immune system learns the face so it catches the real criminal immediately.",
 {q:"Why shouldn't antibiotics be prescribed for a cold?",a:"Colds are caused by viruses, which antibiotics don't affect, and overuse increases resistance."})
]},
{name:"Bioenergetics",topics:[
T("photosynthesis","Photosynthesis","Equation, limiting factors and inverse square law.",
 ["6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (light, chlorophyll). Endothermic.","Limiting factors: light intensity, CO₂ concentration, temperature, chlorophyll.","Light intensity ∝ 1/distance² (Higher)."],
 "A limiting factor is the slowest worker on an assembly line: speeding up anyone else doesn't help.",
 {q:"A lamp moves from 10 cm to 20 cm from a plant. What happens to light intensity?",a:"It falls to a quarter."}),
T("respiration","Respiration & metabolism","Aerobic and anaerobic respiration, exercise.",
 ["Aerobic: glucose + oxygen → carbon dioxide + water (lots of energy, in mitochondria).","Anaerobic in muscles: glucose → lactic acid. In yeast: ethanol + CO₂ (fermentation).","Oxygen debt: oxygen needed to break down lactic acid after exercise."],
 "Anaerobic respiration is using a credit card: quick energy now, but you have to pay back the oxygen debt later.")
]},
{name:"Homeostasis & response",topics:[
T("nervous","Nervous system & reflexes","Receptor → sensory → relay → motor → effector.",
 ["Reflexes are fast and automatic; they bypass the conscious brain.","Synapse: a chemical diffuses across the gap.","Eye and brain structures (triple)."],
 "A reflex arc is a shortcut through the back streets that skips the city centre (the brain).",
 {q:"Why is a reflex faster than a voluntary response?",a:"It doesn't involve the conscious part of the brain; the signal passes through a relay neurone in the spinal cord."}),
T("hormones","Hormones, blood glucose & reproduction","Endocrine system, diabetes, menstrual cycle, contraception.",
 ["Insulin lowers blood glucose (glucose → glycogen); glucagon raises it (Higher).","Type 1: no insulin made. Type 2: cells don't respond.","Menstrual cycle: FSH, LH, oestrogen, progesterone.","Negative feedback: thyroxine and adrenaline (Higher)."],
 "Blood glucose control is a thermostat: too high, insulin switches the 'cooling'; too low, glucagon switches the 'heating'."),
T("kidney","Kidneys & thermoregulation (triple)","Water balance, ADH, dialysis, body temperature.",
 ["Kidneys filter blood then reabsorb useful substances.","ADH makes kidney tubules reabsorb more water.","Dialysis vs transplant.","Hot: sweating, vasodilation. Cold: shivering, vasoconstriction."])
]},
{name:"Inheritance, variation & evolution",topics:[
T("meiosis","Reproduction & meiosis","Sexual vs asexual reproduction; gametes.",
 ["Meiosis makes four genetically different haploid gametes.","Fertilisation restores the diploid number (46 in humans).","Asexual: one parent, clones, fast."],
 "Meiosis shuffles two decks of cards and deals a half-deck to each gamete, so every hand is different."),
T("genetics","DNA & genetic inheritance","Genes, alleles, Punnett squares and genetic disorders.",
 ["DNA: double helix polymer; gene = section coding for a protein.","Dominant alleles show with one copy; recessive need two.","Homozygous/heterozygous; genotype/phenotype.","Cystic fibrosis (recessive), polydactyly (dominant); sex determination XX/XY."],
 "Alleles are two versions of the same recipe; a dominant recipe always gets cooked if it's in the book.",
 {anim:"punnett",q:"Two carriers of cystic fibrosis (Ff) have a child. P(child has CF)?",a:"FF, Ff, Ff, ff → 1 in 4 (25%)."}),
T("evolution","Variation, evolution & selection","Natural selection, selective breeding, genetic engineering.",
 ["Variation comes from genes and environment; mutations create new alleles.","Natural selection: variation → competition → best adapted survive and reproduce → allele passed on.","Selective breeding by humans; genetic engineering inserts genes using enzymes and vectors.","Evidence: fossils, antibiotic resistance. Classification and the three-domain system."],
 "Natural selection is a filter, not a designer: it keeps whatever happens to work and lets the rest fall through.",
 {q:"Explain how antibiotic resistance spreads.",a:"A mutation makes some bacteria resistant; the antibiotic kills the rest; resistant ones survive and reproduce, passing on the allele."})
]},
{name:"Ecology",topics:[
T("ecosystems","Ecosystems & interdependence","Communities, adaptations, food chains and sampling.",
 ["Biotic and abiotic factors.","Predator–prey cycles lag behind each other.","Quadrats and transects for sampling; mean per quadrat × area.","Adaptations: structural, behavioural, functional; extremophiles."],
 "An ecosystem is a Jenga tower: pull out one species and others wobble.",
 {q:"10 quadrats of 0.25 m² find a mean of 4 daisies each. Estimate daisies in a 200 m² field.",a:"16 per m² × 200 = 3,200."}),
T("cycles","Cycles & biodiversity","Carbon and water cycles, decomposition, human impact.",
 ["Carbon cycle: photosynthesis takes CO₂ in; respiration, combustion and decay release it.","Decomposers recycle nutrients; decay faster when warm, moist, with oxygen.","Biodiversity threatened by deforestation, pollution, global warming.","Pyramids of biomass; only about 10% transferred per trophic level (triple)."],
 "The carbon cycle is a bank: carbon is deposited and withdrawn by different organisms, but the total stays the same.")
]}
]},
alevel:{boards:BOARDS.biology.alevel,intro:"Core A-level biology shared across boards. Edexcel A (SNAB) and OCR B teach the same content through contexts.",units:[
{name:"Biological molecules",topics:[
T("al-carbs","Carbohydrates & lipids","Monosaccharides, glycosidic bonds, starch, glycogen, cellulose, triglycerides, phospholipids.",
 ["Condensation forms glycosidic bonds; hydrolysis breaks them.","α-glucose → starch (amylose, amylopectin) and glycogen; β-glucose → cellulose (microfibrils).","Triglyceride: glycerol + 3 fatty acids (ester bonds). Phospholipid: hydrophilic head, hydrophobic tails.","Tests: Benedict's for reducing sugars; non-reducing after acid hydrolysis; emulsion test."],
 "Polysaccharides are bead necklaces: starch is coiled for compact storage, cellulose is laid straight and cross-linked like rope."),
T("al-proteins","Proteins & enzymes","Amino acids, protein structure, enzyme action and inhibition.",
 ["Primary → secondary (H-bonds: α-helix, β-sheet) → tertiary (H, ionic, disulfide) → quaternary.","Induced fit model.","Competitive inhibitors bind the active site; non-competitive bind elsewhere and change its shape.","Factors: temperature, pH, substrate and enzyme concentration."],
 "Induced fit is a handshake: the enzyme's active site moulds slightly around the substrate as it binds.",
 {anim:"enzyme",q:"How can you tell competitive inhibition from a graph?",a:"Adding more substrate overcomes it: Vmax is still reached at high substrate concentration."}),
T("al-nucleic","Nucleic acids, ATP & water","DNA and RNA structure, semi-conservative replication, ATP.",
 ["Nucleotide: pentose, phosphate, base. Complementary pairing A–T, C–G via hydrogen bonds.","Semi-conservative replication: DNA helicase and DNA polymerase.","ATP → ADP + Pi releases energy; small, soluble, quick release.","Water: polar, high specific heat, solvent, cohesion."],
 "Semi-conservative replication is copying a zip: unzip it and build a new half onto each side, so every copy keeps one original half.")
]},
{name:"Cells & membranes",topics:[
T("al-cells","Cell structure & microscopy","Eukaryotic organelles, prokaryotes, viruses, cell fractionation.",
 ["Know the structure and function of the nucleus, RER, SER, Golgi, lysosomes, mitochondria, chloroplasts.","Prokaryotes: 70S ribosomes, plasmids, capsule, no membrane-bound organelles.","Cell fractionation: homogenise, filter, ultracentrifuge (cold, isotonic, buffered).","Resolution: TEM > SEM > light."],
 "Making a protein is a production line: ribosomes on the RER build it, the Golgi packages and labels it, vesicles deliver it."),
T("al-membranes","Membranes & transport","Fluid mosaic, diffusion, osmosis (water potential), active transport, co-transport.",
 ["Fluid mosaic model: phospholipid bilayer with proteins, cholesterol, glycoproteins.","Water potential ψ: water moves from higher (less negative) to lower ψ.","Facilitated diffusion uses channel/carrier proteins.","Co-transport: sodium–glucose in the ileum."],
 "Water potential is how 'free' the water is; water always flows downhill from free to less free.",
 {anim:"diffusion"}),
T("al-cellcycle","Cell cycle, mitosis & meiosis","Stages, chromosome behaviour and variation.",
 ["Mitosis: prophase, metaphase, anaphase, telophase (PMAT).","Mitotic index = cells in mitosis ÷ total cells.","Meiosis: crossing over and independent segregation create variation.","Uncontrolled mitosis: cancer."]),
T("al-immunity","Immune system","Antigens, phagocytes, T and B cells, antibodies, HIV, vaccines.",
 ["Phagocytosis → antigen presentation → helper T cells → clonal selection of B cells → plasma cells make antibodies.","Antibody: quaternary protein with variable region specific to an antigen.","Primary vs secondary response; active vs passive immunity; herd immunity.","Monoclonal antibodies; ELISA test."],
 "Helper T cells are the generals: they recognise the enemy and order the B cell factories to produce the right weapon.")
]},
{name:"Exchange & transport",topics:[
T("al-exchange","Gas exchange","Surface area to volume, lungs, gills, insects, leaves.",
 ["Larger organisms have smaller SA:V, so need specialised surfaces.","Fick's law: rate ∝ surface area × difference in concentration ÷ thickness.","Fish gills use countercurrent flow.","Ventilation: diaphragm and intercostals change pressure."],
 "Countercurrent flow is two queues passing in opposite directions: each person always meets someone with a bit less, so exchange never stops."),
T("al-haemoglobin","Haemoglobin & circulation","Oxygen dissociation curves, Bohr effect, heart and vessels.",
 ["Cooperative binding gives an S-shaped curve.","Bohr effect: more CO₂ → curve shifts right → oxygen unloads more readily.","Cardiac cycle; cardiac output = stroke volume × heart rate.","Tissue fluid forms at the arteriole end by hydrostatic pressure."],
 "The Bohr shift is a delivery driver who drops parcels more readily in the busiest streets: the active, CO₂-rich tissues."),
T("al-plant-transport","Plant transport","Cohesion–tension, translocation (mass flow).",
 ["Xylem: cohesion–tension theory, transpiration pull.","Phloem: mass flow from source to sink.","Evidence: ringing experiments, radioactive tracers, aphid stylets."])
]},
{name:"Genetics, variation & evolution",topics:[
T("al-protein-synth","Protein synthesis & gene expression","Transcription, splicing, translation; epigenetics.",
 ["Transcription: RNA polymerase makes pre-mRNA; introns spliced out in eukaryotes.","Translation: tRNA anticodons pair with mRNA codons on ribosomes.","Genetic code: triplet, degenerate, non-overlapping, universal.","Gene expression: transcription factors, RNAi, epigenetic methylation and acetylation."],
 "DNA is the master cookbook locked in the library (nucleus); mRNA is a photocopied recipe taken to the kitchen (ribosome)."),
T("al-inheritance","Inheritance","Monohybrid, dihybrid, sex linkage, codominance, epistasis, chi-squared.",
 ["Dihybrid cross of heterozygotes → 9:3:3:1.","Sex-linked genes are on the X chromosome; males show recessive traits more often.","Autosomal linkage changes expected ratios.","χ² = Σ(O − E)²/E; compare with the critical value at p = 0.05."],
 "Linked genes are passengers in the same car: they tend to arrive together unless crossing over swaps them.",
 {anim:"punnett"}),
T("al-popgen","Population genetics & evolution","Hardy–Weinberg, selection, speciation.",
 ["p + q = 1; p² + 2pq + q² = 1.","Directional, stabilising and disruptive selection.","Allopatric and sympatric speciation; genetic drift in small populations."],
 "Hardy–Weinberg is the 'nothing happens' baseline: if real frequencies change, something (selection, migration, drift) is going on.",
 {q:"q² = 0.04. Find the frequency of heterozygotes.",a:"q = 0.2, p = 0.8, 2pq = 0.32."}),
T("al-diversity","Genetic diversity, taxonomy & biodiversity","Genetic diversity, adaptation, classification, courtship and measuring biodiversity.",
 ["**Genetic diversity** is the number of different alleles of genes in a population; it allows natural selection to happen.","Adaptations can be **anatomical**, **physiological** or **behavioural**.","Taxonomy: domain, kingdom, phylum, class, order, family, genus, species. Binomial name = genus + species.","Courtship behaviour lets an animal recognise its own species, a mate of the opposite sex, and one that is sexually mature.","**Index of diversity** d = N(N − 1) / Σn(n − 1); it accounts for both species richness and evenness.","Relatedness can be compared using DNA base sequences, mRNA sequences and amino acid sequences."],
 "A gene pool is a box of mixed Lego: the more kinds of brick in it, the more new things the population can build when the environment changes."),
T("al-biotech","Gene technology","PCR, restriction enzymes, recombinant DNA, sequencing, gene therapy.",
 ["PCR: denature 95 °C, anneal ~55 °C, extend 72 °C (Taq polymerase).","Restriction enzymes cut at specific sites, leaving sticky ends; ligase joins.","Genetic fingerprinting: gel electrophoresis of VNTRs.","Gene therapy and GMO ethics."]),
T("al-gene-expression","Control of gene expression","Mutations, stem cells, transcription factors, epigenetics, RNA interference and cancer.",
 ["Gene **mutations**: substitution, addition, deletion, duplication, inversion, translocation. Additions and deletions cause a **frameshift**.","Stem cells: **totipotent**, **pluripotent**, multipotent, unipotent. Only part of the DNA is translated in specialised cells.","**Transcription factors** move into the nucleus and bind the promoter region to switch transcription on or off; oestrogen works this way.","**Epigenetics**: increased methylation of DNA or decreased acetylation of histones represses transcription.","**RNA interference**: siRNA/miRNA binds mRNA so it is broken down or not translated.","Tumour suppressor genes slow division; proto-oncogenes stimulate it. Mutation or abnormal methylation can cause cancer."],
 "Gene expression is a light switch board: every cell has the same wiring (DNA), but transcription factors and epigenetic tags decide which lights are on.")
]},
{name:"Energy & ecosystems",topics:[
T("al-photosynthesis","Photosynthesis","Light-dependent and light-independent reactions.",
 ["Light-dependent (thylakoids): photolysis, ATP and reduced NADP made.","Calvin cycle (stroma): CO₂ + RuBP → 2 GP (Rubisco) → TP → glucose and RuBP regenerated.","Limiting factors and agricultural use."],
 "The light-dependent reaction charges the batteries (ATP, NADPH); the Calvin cycle spends them to build sugar."),
T("al-respiration","Respiration","Glycolysis, link reaction, Krebs cycle, oxidative phosphorylation.",
 ["Glycolysis (cytoplasm): glucose → 2 pyruvate, net 2 ATP.","Link reaction and Krebs cycle (matrix): CO₂ released, NAD and FAD reduced.","Oxidative phosphorylation: electron transport chain, chemiosmosis through ATP synthase; oxygen the final acceptor.","Anaerobic: lactate or ethanol to regenerate NAD."],
 "Chemiosmosis is a hydroelectric dam: protons are pumped up behind the membrane, then flow back through ATP synthase turbines."),
T("al-ecosystems","Ecosystems & nutrient cycles","Energy transfer, productivity, nitrogen and phosphorus cycles, succession.",
 ["NPP = GPP − respiratory losses.","Nitrogen cycle: fixation, ammonification, nitrification, denitrification.","Succession: pioneer species → climax community.","Mark–release–recapture: N = (M × C)/R."],
 "Succession is a neighbourhood being gentrified: each wave of residents changes it so the next wave can move in.",
 {q:"30 beetles marked; later 40 caught, 6 marked. Estimate the population.",a:"30 × 40/6 = 200."})
]},
{name:"Control & coordination",topics:[
T("al-nerves","Nerve impulses & synapses","Resting and action potentials, saltatory conduction, synapses.",
 ["Resting potential −70 mV maintained by Na⁺/K⁺ pump.","Depolarisation: Na⁺ channels open; repolarisation: K⁺ out.","Myelination: saltatory conduction between nodes of Ranvier.","Synapse: Ca²⁺ in → vesicles release acetylcholine → diffuses → binds receptors."],
 "An action potential is a Mexican wave round a stadium: each section stands up only after the one beside it does."),
T("al-muscles","Muscle contraction","Sliding filament theory.",
 ["Ca²⁺ moves tropomyosin, exposing binding sites on actin.","Myosin heads bind, power stroke, ATP detaches and re-cocks the head.","I band and H zone shorten; A band stays the same."]),
T("al-homeostasis","Homeostasis","Blood glucose, osmoregulation, negative feedback.",
 ["Second messenger model: adrenaline/glucagon → cAMP.","Loop of Henle creates a salt gradient in the medulla; ADH increases aquaporins in the collecting duct.","Negative feedback restores; positive feedback amplifies."],
 "Negative feedback is cruise control; positive feedback is a microphone squealing near a speaker."),
T("al-plant-responses","Plant & animal responses","Tropisms, IAA, taxes and kineses.",
 ["IAA moves to the shaded side of shoots, causing cell elongation there → bends toward light.","In roots, IAA inhibits elongation.","Taxis: directional; kinesis: non-directional change in movement speed."])
]},
{name:"Skills & exam practice",topics:[
T("al-bio-practicals","Required practicals & skills","The 12 AQA required practicals, data handling and statistics.",
 ["RP1 enzyme rate · RP2 root tip squash (mitosis) · RP3 water potential · RP4 membrane permeability (beetroot) · RP5 dissection · RP6 aseptic technique / antimicrobials","RP7 chromatography of pigments · RP8 dehydrogenase (DCPIP) · RP9 respirometer · RP10 taxis/kinesis choice chamber · RP11 glucose calibration curve · RP12 sampling (quadrats, mark-release-recapture)","**Independent** variable is changed, **dependent** is measured, **control** variables are kept the same.","Repeats let you spot anomalies and calculate a mean; **standard deviation** shows spread.","Statistical tests: **chi-squared** (observed vs expected categories), **Student's t-test** (two means), **Spearman's rank** (correlation)."],
 "A practical is a recipe being tested: change one ingredient, measure the result, keep everything else the same, and bake it more than once.",{only:["aqa"]}),
T("al-bio-papers","Past-paper & evaluation questions","Mixed past-paper, data and evaluation questions across the whole course.",
 ["Read the command word: **describe** says what happens, **explain** says why, **suggest** applies knowledge to a new context, **evaluate** weighs evidence both ways.","Quote data with units, and compare using numbers (e.g. 'rose from 12% to 30%').","For evaluation questions, comment on sample size, repeats, controls, correlation vs causation, and whether the conclusion goes beyond the data."],
 "Exam questions are a lock: the command word tells you the shape of the key.",{only:["aqa"]})
]}
]}
}};
})();
