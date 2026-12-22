/* Edexcel GCSE Physics (1PH0), Topic 6 Radioactivity: full lessons, spec points 6.1 to 6.46.
   LESSONS[subject][level][topic] = { board, code, unit, parts: [lesson, ...] }
   lesson: { id, t, ref, triple, goals, body, an, eg, tryit, mis, qs }
   body: "text" | {key} | {list} | {table:[head,...rows]} | {anim} | {svg}
   qs: ["m",marks,diff,q,right,wrong,wrong,wrong,why] | ["n",marks,diff,q,answer,tolerance,working] | ["t",marks,diff,q,mark scheme]
   {A,Z,X} in any text is written as a nuclide, e.g. {226,88,Ra}. */
(function(){
const L = window.LESSONS = window.LESSONS || {}; const P = (L.physics = L.physics || {}); const G = (P.gcse = P.gcse || {});
const base = { board: "edexcel", code: "1PH0", unit: "Topic 6: Radioactivity" };

G.radiation = { ...base, parts: [
{ id: "atom", t: "Inside the atom", ref: "6.1–6.6",
  goals: ["Describe the structure of an atom and give its rough size", "Give the relative mass and charge of each particle", "Read nuclear notation and explain what an isotope is"],
  body: [
    "Everything around you is made of atoms, and every atom has the same basic plan. In the middle is a tiny **nucleus** made of **protons** and **neutrons**. Around it, a long way out, are the **electrons**.",
    "The word \"tiny\" matters. An atom is about 1 × 10⁻¹⁰ m across, but its nucleus is more than ten thousand times smaller than that. Even so, nearly all of the atom's **mass** is in the nucleus, because protons and neutrons are nearly 2000 times heavier than electrons. So an atom is mostly empty space with a very small, very heavy centre. Small molecules are about the same size as atoms, around 10⁻¹⁰ m.",
    { table: [["Particle", "Relative mass", "Relative charge", "Where"], ["Proton", "1", "+1", "Nucleus"], ["Neutron", "1", "0", "Nucleus"], ["Electron", "1/1835 (almost nothing)", "−1", "Outside the nucleus"], ["Positron", "1/1835", "+1", "Only made in some decays"]] },
    "Atoms are **neutral**: they have no overall charge. That's because an atom has the same number of protons (+1 each) as electrons (−1 each), so the charges cancel out.",
    "We write a nucleus like this: {23,11,Na}. The top number is the **mass number** (or nucleon number): protons plus neutrons together. The bottom number is the **atomic number** (or proton number): protons only. To find the neutrons, take the bottom number away from the top one.",
    "The proton number decides which element it is. Every sodium atom has 11 protons, and if it had 12 it would be magnesium. But the number of neutrons can change. Atoms of the same element with different numbers of neutrons are called **isotopes**.",
    { key: "Isotopes have the same number of protons but different numbers of neutrons." },
    { anim: "atom" }],
  an: "If an atom were the size of a football stadium, the nucleus would be about the size of a pea on the centre spot, and nearly all of the stadium's weight would be in that pea.",
  eg: { q: "Carbon-14 is written {14,6,C}. How many protons, neutrons and electrons does a neutral atom of it have?", steps: [
    ["Protons = 6", "The bottom number is the proton number, so you can read this straight off."],
    ["Neutrons = 14 − 6 = 8", "The top number counts protons and neutrons, so take the protons away."],
    ["Electrons = 6", "The atom is neutral, so the number of electrons has to match the number of protons."]] },
  tryit: { q: "Chlorine has two common isotopes, {35,17,Cl} and {37,17,Cl}. Give the number of neutrons in each, and explain why they are isotopes.", a: "35 − 17 = 18 neutrons and 37 − 17 = 20 neutrons. They're isotopes because they have the same number of protons (17) but different numbers of neutrons." },
  mis: ["Saying isotopes have different numbers of electrons or protons. Only the neutrons change.", "Using the mass number as the number of neutrons. You must subtract the protons first."],
  qs: [
    ["m", 1, 1, "Roughly how big is an atom?", "10⁻¹⁰ m", "10⁻¹⁵ m", "10⁻³ m", "10⁻⁶ m", "10⁻¹⁵ m is roughly the size of a nucleus, which is far smaller."],
    ["m", 1, 1, "Where is most of the mass of an atom?", "In the nucleus", "In the electrons", "Spread evenly through the atom", "In the empty space", "Protons and neutrons are nearly 2000 times heavier than electrons."],
    ["n", 1, 1, "How many neutrons are in {23,11,Na}?", 12, 0, "23 − 11 = 12."],
    ["n", 1, 2, "How many neutrons are in {238,92,U}?", 146, 0, "238 − 92 = 146."],
    ["m", 1, 1, "Two atoms are isotopes of the same element. What is different about them?", "The number of neutrons", "The number of protons", "The number of electrons", "The charge on the nucleus", "Same protons, different neutrons."],
    ["m", 1, 2, "Which particle has a relative mass of 1/1835 and a charge of +1?", "Positron", "Proton", "Electron", "Neutron", "A positron has the mass of an electron but a positive charge."],
    ["t", 2, 2, "Explain why an atom has no overall charge.", "It has equal numbers of protons and electrons (1). Protons are +1 and electrons are −1, so the charges cancel (1)."],
    ["t", 3, 2, "Compare the nuclei of {12,6,C} and {14,6,C}.", "Both have 6 protons (1). Carbon-12 has 6 neutrons (1). Carbon-14 has 8 neutrons (1)."]] },

{ id: "models", t: "Electrons, ions and how the model changed", ref: "6.7–6.9, 6.17",
  goals: ["Explain what happens when an electron absorbs or gives out radiation", "Explain how an atom becomes a positive ion", "Describe how evidence changed our model of the atom"],
  body: [
    "Electrons don't float about just anywhere. They orbit at certain **set distances** from the nucleus, called energy levels or shells. These distances are different for different elements.",
    "An electron can move between levels. If the atom **absorbs** electromagnetic radiation, an electron can jump to a **higher** level, further from the nucleus. When it drops back **down**, the atom **emits** electromagnetic radiation. If an electron takes in enough energy, it can leave the atom altogether.",
    { key: "An atom that loses one or more outer electrons becomes a positive ion." },
    "It becomes positive because it now has more protons than electrons. Radiation that can knock electrons off atoms is called **ionising** radiation, and that idea runs through the rest of this topic.",
    "Scientists didn't always picture the atom like this. The model changed because new evidence didn't fit the old one:",
    { list: ["**Plum pudding model.** After the electron was discovered, scientists pictured a ball of positive charge with electrons dotted through it.", "**Rutherford's nuclear model.** His team fired alpha particles at very thin gold foil. If the plum pudding model were right, they should all have gone nearly straight through. Most did, but some bent, and a very few bounced back.", "**Bohr's model.** Bohr suggested that electrons orbit at set distances. This explained why atoms only give out certain colours of light."] },
    "Learn what each gold foil result tells you, because the exam asks for the result **and** the reason:",
    { table: [["What they saw", "What it showed"], ["Most alpha particles went straight through", "Most of the atom is empty space"], ["A few were deflected", "The nucleus is positive, so it repels positive alpha particles"], ["A very small number bounced back", "The nucleus is tiny and holds most of the mass"]] },
    { anim: "goldfoil" }],
  an: "Imagine throwing tennis balls at a hidden object behind a curtain. If nearly all of them fly through but one comes straight back at you, there must be something small and solid in there.",
  eg: { q: "In the gold foil experiment, a very small number of alpha particles bounced back. Explain what this showed about the atom. (2 marks)", steps: [
    ["To turn an alpha particle round, it must hit something with a lot of mass and positive charge.", "Alpha particles are heavy and fast, so something light like an electron couldn't stop one."],
    ["So the mass and positive charge are concentrated in a nucleus. (1)", "This is the main conclusion, so say it clearly."],
    ["Only a very small number came back, so the nucleus must be very small. (1)", "The words \"very small number\" in the question are your clue to the second mark."]] },
  tryit: { q: "A lithium atom has 3 protons and 3 electrons. It absorbs radiation and loses one electron. What is its charge now, and what do we call it?", a: "It has 3 protons and 2 electrons, so its charge is +1. It's called a positive ion." },
  mis: ["Saying the alpha particles \"bounced off electrons\". They were repelled by the positive nucleus.", "Saying an electron moves up a level when it gives out radiation. It moves up when it absorbs and down when it emits."],
  qs: [
    ["m", 1, 1, "What happens to an electron when an atom absorbs electromagnetic radiation?", "It can move to a higher energy level", "It moves into the nucleus", "It becomes a proton", "It moves to a lower energy level", "Absorb: up. Emit: down."],
    ["m", 1, 1, "How does an atom become a positive ion?", "It loses electrons", "It gains electrons", "It gains protons", "It loses neutrons", "Losing negative charge leaves it positive overall."],
    ["m", 1, 1, "In the plum pudding model, the atom is…", "a ball of positive charge with electrons in it", "a nucleus with orbiting electrons", "a ball of neutrons", "mostly empty space", "There was no nucleus in this model."],
    ["m", 1, 2, "What showed that atoms are mostly empty space?", "Most alpha particles passed straight through the foil", "Some alpha particles bounced back", "Electrons were found in atoms", "The gold foil became radioactive", "If the atom were solid throughout, few would get through."],
    ["m", 1, 2, "What did Bohr add to the nuclear model?", "Electrons orbit at set distances", "The nucleus contains neutrons", "Atoms are neutral", "The nucleus is positive", "Set distances mean set energy levels."],
    ["t", 2, 2, "Explain why some alpha particles were deflected when they passed close to a gold nucleus.", "The nucleus and the alpha particle are both positive (1), and like charges repel (1)."],
    ["t", 4, 3, "Explain how the results of the gold foil experiment led scientists to replace the plum pudding model.", "The plum pudding model predicted alpha particles would pass through with little deflection (1). Most went straight through, so the atom is mostly empty space (1). Some were deflected, so the positive charge is concentrated in one place (1). Very few bounced back, so the nucleus is very small and contains most of the mass (1)."]] },

{ id: "types", t: "Alpha, beta, gamma and neutrons", ref: "6.10–6.11, 6.15–6.16",
  goals: ["Say what each type of radiation is made of", "Compare how far each travels and how strongly it ionises", "Work out the type of radiation from what stops it"],
  body: [
    "Some nuclei are **unstable**. Sooner or later, an unstable nucleus gives out radiation to become more stable. This is **radioactive decay**, and it is a **random** process: nobody can say which nucleus will go next, or when.",
    "There are five kinds of radiation you need to know:",
    { list: ["**Alpha (α):** two protons and two neutrons stuck together. That's the same as a helium nucleus, {4,2,He}.", "**Beta minus (β⁻):** a fast electron that comes from the **nucleus**.", "**Beta plus (β⁺):** a fast positron from the nucleus.", "**Gamma (γ):** an electromagnetic wave. It has no mass and no charge.", "**Neutrons (n):** some very unstable nuclei throw out a neutron."] },
    "Alpha, beta minus, beta plus and gamma are all **ionising**: they can knock electrons off the atoms they hit. But they aren't equally good at it. Every time radiation ionises an atom it loses some energy, so radiation that ionises a lot gets stopped quickly.",
    { key: "The more strongly it ionises, the less far it gets." },
    { table: [["", "Alpha", "Beta", "Gamma"], ["Ionising power", "Strong", "Moderate", "Weak"], ["Range in air", "A few cm", "Up to about 1 m or more", "Very long"], ["Stopped by", "Paper or skin", "A few mm of aluminium", "Reduced by thick lead or metres of concrete"]] },
    "You can explain this table instead of just learning it. Alpha is big and has a charge of +2, so it hits and pulls at lots of atoms on its way through. It uses up its energy fast and stops. Gamma has no charge and no mass, so it slips past most atoms without touching them.",
    { anim: "penetration" }],
  an: "Alpha is like a bus driving through a busy market: it hits everything and stops almost at once. Beta is like a bike. Gamma is like a fly, which gets right across without bumping into anyone.",
  eg: { q: "A detector near a source reads 500 counts per minute. With paper in the way it reads 500. With 5 mm of aluminium it reads 20, which is the background level. What does the source emit?", steps: [
    ["Paper made no difference, so there is no alpha.", "Alpha would have been stopped, and the count would have dropped."],
    ["Aluminium brought the count down to background, so everything from the source was stopped.", "A few millimetres of aluminium stops beta."],
    ["Gamma would have gone through the aluminium, so there is no gamma.", "If gamma were there too, the count would stay above background."],
    ["The source emits beta only.", "Check each type in turn and rule it in or out. That is what earns the marks."]] },
  tryit: { q: "Another source reads 800. With paper it drops to 300. With aluminium it stays at 300. With thick lead it drops to 40. What does it emit?", a: "Alpha and gamma. Paper cut the count, so there's alpha. Aluminium made no further difference, so there's no beta. Lead cut it again, so there's gamma." },
  mis: ["Saying beta comes from the electron shells. It is made in the nucleus.", "Saying lead stops all gamma. It reduces it a lot, but some can still get through."],
  qs: [
    ["m", 1, 1, "An alpha particle is the same as…", "a helium nucleus", "a fast electron", "a hydrogen nucleus", "an electromagnetic wave", "Two protons and two neutrons."],
    ["m", 1, 1, "Which type of radiation is an electromagnetic wave?", "Gamma", "Alpha", "Beta minus", "Neutron", "It has no mass and no charge."],
    ["m", 1, 1, "Which is the most strongly ionising?", "Alpha", "Beta minus", "Gamma", "They are all the same", "It's the heaviest and has the biggest charge."],
    ["m", 1, 1, "What is the least you need to stop beta radiation?", "A few mm of aluminium", "A sheet of paper", "A few cm of air", "Several metres of concrete", "Paper stops alpha but not beta."],
    ["m", 1, 2, "Radioactive decay is random. This means…", "you can't predict when a particular nucleus will decay", "all nuclei decay at the same time", "decay speeds up when heated", "half-life changes every time", "It's unpredictable for one nucleus, but there's a pattern for large numbers."],
    ["t", 2, 2, "Explain why alpha radiation has a much shorter range in air than gamma radiation.", "Alpha is much more strongly ionising (1), so it loses its energy over a shorter distance (1)."],
    ["t", 2, 2, "Describe the difference between a beta minus and a beta plus particle.", "Beta minus is an electron, with charge −1 (1). Beta plus is a positron, with charge +1 (1)."],
    ["t", 3, 3, "You have a source, a detector, paper and aluminium sheets. Describe how to show the source emits only beta radiation.", "Measure the background count and the count from the source (1). Put paper between them: the count doesn't change, so there's no alpha (1). Put a few mm of aluminium between them: the count falls to background, so there's beta but no gamma (1)."]] },

{ id: "background", t: "Background radiation and measuring it", ref: "6.12–6.14",
  goals: ["Say what background radiation is and where it comes from", "Describe two ways to detect radiation", "Correct a count rate for background"],
  body: [
    "Switch on a radiation detector in an empty room and it will still click. That's **background radiation**: low-level radiation that is around us all the time.",
    "Most of it is natural, and it comes from two directions:",
    { list: ["**From the Earth:** rocks such as granite contain uranium. Uranium decays and makes **radon**, a radioactive gas that seeps out of the ground. Radon is the biggest source in the UK. Food and living things give out a little too.", "**From space:** cosmic rays, which come mostly from the Sun and from exploding stars."] },
    "A smaller part comes from people, mainly hospital X-rays and scans, with a tiny amount from nuclear power and old weapons tests. Background is different in different places. It's higher in Cornwall, for example, because of the granite there.",
    "There are two ways to detect radiation that you need to know:",
    { list: ["**Photographic film** goes darker the more radiation it absorbs. People who work with radiation wear film badges to check their dose.", "**A Geiger–Müller (GM) tube** makes a click or adds to a counter each time radiation enters it. The number of counts per second or per minute is the **count rate**."] },
    { key: "Corrected count rate = measured count rate − background count rate" },
    "Always take the background away before you use a measurement. Otherwise you're counting radiation that didn't come from your source."],
  an: "It's like weighing flour in a bowl. The scales show flour plus bowl, so you take off the bowl to find out how much flour you really have.",
  eg: { q: "A GM tube records 90 counts in 5 minutes with no source. With a source it records 258 counts per minute. Find the corrected count rate.", steps: [
    ["Background = 90 ÷ 5 = 18 counts per minute", "The background was counted over 5 minutes, so change it to counts per minute first."],
    ["Corrected = 258 − 18 = 240 counts per minute", "Now both are in the same units, so you can subtract."]] },
  tryit: { q: "Background is measured as 120 counts in 4 minutes. A source gives 410 counts per minute. Find the corrected count rate.", a: "Background = 120 ÷ 4 = 30 counts per minute. Corrected = 410 − 30 = 380 counts per minute." },
  mis: ["Subtracting the total background count without changing it to the same time first.", "Saying background radiation is mainly from nuclear power stations. That's a tiny part of it."],
  qs: [
    ["m", 1, 1, "What is background radiation?", "Low-level radiation that is always around us", "Radiation only found near power stations", "Radiation used in hospitals", "Radiation from mobile phones", "It comes mostly from natural sources."],
    ["m", 1, 1, "Which is the largest source of background radiation in the UK?", "Radon gas", "Nuclear power", "Cosmic rays", "Food", "Radon comes from uranium in rocks."],
    ["m", 1, 1, "What happens to photographic film when it absorbs radiation?", "It gets darker", "It gets lighter", "It clicks", "It melts", "The more radiation, the darker it gets."],
    ["n", 1, 1, "Background is 22 counts per minute. A source reads 350 counts per minute. What is the corrected count rate, in counts per minute?", 328, 0, "350 − 22 = 328."],
    ["n", 2, 2, "Background is 75 counts in 3 minutes. A source reads 625 counts per minute. What is the corrected count rate, in counts per minute?", 600, 0, "75 ÷ 3 = 25 per minute. 625 − 25 = 600."],
    ["t", 2, 1, "Give one source of background radiation from the Earth and one from space.", "Earth: radon gas, or rocks such as granite, or food (1). Space: cosmic rays (1)."],
    ["t", 2, 2, "Explain why background radiation should be measured several times, or for a long time.", "Radioactive decay is random, so the count varies (1). Repeating or counting for longer gives a more reliable average (1)."]] },

{ id: "equations", t: "Decay equations", ref: "6.18–6.22",
  goals: ["Describe what happens in the nucleus in each type of decay", "Say how the mass and proton numbers change", "Balance a nuclear equation"],
  body: [
    "When a nucleus decays, its numbers change, and it often turns into a different element. If you know what leaves the nucleus, you can work out what's left.",
    { list: ["**Alpha decay:** the nucleus loses 2 protons and 2 neutrons.", "**Beta minus decay:** a **neutron** turns into a **proton** and an electron. The electron shoots out, and the proton stays.", "**Beta plus decay:** a **proton** turns into a **neutron** and a positron. The positron shoots out, and the neutron stays.", "**Gamma:** after a decay, the protons and neutrons often rearrange. The spare energy leaves as a gamma wave. No particles are lost.", "**Neutron emission:** the nucleus loses one neutron."] },
    { table: [["Decay", "Mass number", "Proton number"], ["Alpha", "down 4", "down 2"], ["Beta minus", "no change", "up 1"], ["Beta plus", "no change", "down 1"], ["Gamma", "no change", "no change"], ["Neutron", "down 1", "no change"]] },
    "Beta minus is the one people get wrong, because the proton number goes **up** when something leaves. Think about what happened: a neutron became a proton, so there is one more proton than before. The total of protons and neutrons hasn't changed.",
    "In equations, alpha is written {4,2,He}, beta minus is {0,-1,e} and beta plus is {0,1,e}.",
    { key: "The top numbers must add up to the same on both sides, and so must the bottom numbers." }],
  an: "Balancing a nuclear equation is like checking your change in a shop. What you handed over has to equal what you got back plus what you spent, for the pounds and for the pence.",
  eg: { q: "Radium-226 decays by alpha emission: {226,88,Ra} → Rn + {4,2,He}. Find the mass number and proton number of the radon.", steps: [
    ["Top: 226 = A + 4, so A = 222", "Work along the top row first. The totals must match."],
    ["Bottom: 88 = Z + 2, so Z = 86", "Then do the same for the bottom row."],
    ["{226,88,Ra} → {222,86,Rn} + {4,2,He}", "Check it: 222 + 4 = 226 and 86 + 2 = 88."]] },
  tryit: { q: "Carbon-14 decays by beta minus emission: {14,6,C} → N + {0,-1,e}. Find the mass number and proton number of the nitrogen.", a: "Top: 14 = A + 0, so A = 14. Bottom: 6 = Z − 1, so Z = 7. The nitrogen is {14,7,N}." },
  mis: ["Making the proton number go down in beta minus decay. It goes up by 1.", "Forgetting that the bottom number of a beta minus particle is −1."],
  qs: [
    ["m", 1, 1, "In beta minus decay…", "a neutron becomes a proton and an electron", "a proton becomes a neutron and a positron", "two protons and two neutrons leave", "only energy leaves", "The electron is thrown out and the proton stays."],
    ["m", 1, 1, "What happens to the proton number in alpha decay?", "It goes down by 2", "It goes down by 4", "It goes up by 1", "It stays the same", "Two of the four particles lost are protons."],
    ["m", 1, 2, "What happens to the mass number in beta plus decay?", "It stays the same", "It goes up by 1", "It goes down by 1", "It goes down by 4", "A proton becomes a neutron, so the total is the same."],
    ["n", 1, 1, "{238,92,U} emits an alpha particle. What is the mass number of the new nucleus?", 234, 0, "238 − 4 = 234."],
    ["n", 1, 2, "{131,53,I} emits a beta minus particle. What is the proton number of the new nucleus?", 54, 0, "A neutron becomes a proton: 53 + 1 = 54."],
    ["n", 1, 2, "{22,11,Na} emits a beta plus particle. What is the proton number of the new nucleus?", 10, 0, "A proton becomes a neutron: 11 − 1 = 10."],
    ["n", 2, 3, "{238,92,U} emits one alpha particle and then two beta minus particles. What is the final proton number?", 92, 0, "Alpha: 92 − 2 = 90. Two beta minus: 90 + 2 = 92. It's an isotope of uranium again."],
    ["t", 2, 2, "Complete the equation: {210,84,Po} → Pb + {4,2,He}. Give the mass number and proton number of the lead.", "Mass number 206 (1). Proton number 82 (1)."],
    ["t", 2, 2, "Explain why emitting gamma radiation doesn't change the element.", "Gamma is an electromagnetic wave with no mass or charge (1), so the number of protons doesn't change (1)."]] }
]};

G["half-life"] = { ...base, parts: [
{ id: "halflife", t: "Activity and half-life", ref: "6.23–6.27",
  goals: ["Say what activity and half-life mean", "Do half-life calculations", "Find a half-life from a graph"],
  body: [
    "The **activity** of a source is how many of its nuclei decay each second. It's measured in **becquerels (Bq)**: 1 Bq is one decay per second.",
    "As time goes on, the activity falls. Each decay uses up an unstable nucleus, so there are fewer left to decay.",
    "You can't predict when one nucleus will decay, because decay is random. But a source has billions of billions of nuclei, and with numbers that big a clear pattern appears: the activity always halves in the same amount of time. That time is the **half-life**.",
    { key: "Half-life is the time taken for half the unstable nuclei in a sample to decay, or for the activity to halve." },
    "The amount never drops by the same **number** each time. It drops by the same **fraction**. Starting from 800 Bq, one half-life takes you to 400, the next to 200, then 100. Each step is half of what was there, not half of what you started with.",
    "To find a half-life from a graph: pick a starting activity, halve it, go across to the curve and then down to the time axis. Repeat it from another starting point to check.",
    { svg: "halflife" },
    { anim: "decay" }],
  an: "Imagine a room of 1000 people who each flip a coin every minute, and anyone who gets heads leaves. You can't say who will go next, but you know about 500 will be left after one minute and about 250 after two.",
  eg: { q: "A source has an activity of 640 Bq and a half-life of 3 hours. What is its activity after 9 hours?", steps: [
    ["Number of half-lives = 9 ÷ 3 = 3", "Always find how many half-lives fit into the time first."],
    ["640 → 320 → 160 → 80", "Halve once for each half-life. Count the arrows, not the numbers: three arrows, three half-lives."],
    ["Activity = 80 Bq", "Check it's sensible: three half-lives leaves one eighth, and 640 ÷ 8 = 80."]] },
  tryit: { q: "The activity of a source falls from 1200 Bq to 75 Bq in 20 minutes. What is its half-life?", a: "1200 → 600 → 300 → 150 → 75 is 4 half-lives. 20 ÷ 4 = 5 minutes." },
  mis: ["Counting the numbers instead of the arrows. 80 → 40 → 20 is two half-lives, not three.", "Thinking everything is gone after two half-lives. A quarter is still there.", "Forgetting to take away background before halving."],
  qs: [
    ["m", 1, 1, "What is the unit of activity?", "Becquerel (Bq)", "Sievert (Sv)", "Joule (J)", "Hertz (Hz)", "1 Bq is one decay per second."],
    ["n", 2, 1, "A source has an activity of 400 Bq and a half-life of 2 days. What is its activity in Bq after 4 days?", 100, 0, "4 ÷ 2 = 2 half-lives. 400 → 200 → 100."],
    ["n", 2, 2, "A source has an activity of 960 Bq and a half-life of 6 hours. What is its activity in Bq after 24 hours?", 60, 0, "24 ÷ 6 = 4 half-lives. 960 → 480 → 240 → 120 → 60."],
    ["n", 2, 2, "The activity of a source falls from 800 Bq to 100 Bq in 15 minutes. What is its half-life in minutes?", 5, 0, "800 → 400 → 200 → 100 is 3 half-lives. 15 ÷ 3 = 5."],
    ["n", 2, 2, "What percentage of the unstable nuclei is left after 3 half-lives?", 12.5, 0.01, "100 → 50 → 25 → 12.5."],
    ["n", 3, 3, "A detector reads 340 counts per minute near a source. Background is 20 counts per minute. The half-life is 8 days. What will the detector read after 16 days, in counts per minute?", 100, 0, "Corrected: 340 − 20 = 320. Two half-lives: 320 → 160 → 80. Add the background back: 80 + 20 = 100."],
    ["n", 2, 3, "A bone has one eighth of the carbon-14 found in living bone. The half-life of carbon-14 is 5700 years. How old is the bone, in years?", 17100, 0, "1 → 1/2 → 1/4 → 1/8 is 3 half-lives. 3 × 5700 = 17 100."],
    ["t", 2, 1, "What is meant by half-life?", "The time taken (1) for half the unstable nuclei in a sample to decay, or for the activity to halve (1)."],
    ["t", 2, 3, "Radioactive decay is random. Explain why half-life can still be used to predict the activity of a source.", "A source contains a very large number of nuclei (1), so on average the same fraction decays in each equal time (1)."]] },

{ id: "uses", t: "Uses of radioactivity", ref: "6.28P", triple: true,
  goals: ["Describe five uses of radioactivity", "Match the type of radiation to the job", "Match the half-life to the job"],
  body: [
    "Every use of radioactivity comes down to two choices: **which type** of radiation, and **how long** a half-life. If you can explain those two choices, you can answer nearly any question on uses, even one you've never seen.",
    { list: ["**Smoke alarms** use alpha. Alpha ionises the air inside the alarm, so a small current flows. Smoke absorbs the alpha, the current drops and the alarm goes off. The half-life is long, so it works for years.", "**Irradiating food** uses gamma. It kills bacteria, so food lasts longer. The food doesn't become radioactive.", "**Sterilising equipment** uses gamma. It kills microbes on things like syringes, even through sealed packaging and without heating them.", "**Tracing and gauging thickness.** A tracer in a pipe shows where it leaks. In a paper mill, beta passes through the sheet to a detector: if the paper gets thicker, less gets through and the rollers squeeze harder.", "**Diagnosing and treating cancer** uses gamma to see inside the body, and gamma or beta to kill cancer cells."] },
    { key: "Ask two questions: does it need to get through something, and how long does it need to last?" },
    "For the paper mill, alpha would be stopped completely by the paper and gamma would pass straight through whatever the thickness. Only beta is **partly** absorbed, so only beta changes when the thickness changes."],
  an: "Choosing a source is like choosing a torch for a job. You need the right brightness to get through, and a battery that lasts long enough but isn't still on when you've finished.",
  eg: { q: "A water company wants to find a leak in an underground pipe using a radioactive tracer. Explain what type of radiation and what half-life it should use. (4 marks)", steps: [
    ["Gamma (1), because it can pass through the soil to a detector on the surface. (1)", "Alpha and beta would be stopped by the ground. Always link the type to what it must get through."],
    ["A half-life of a few hours or days (1), so it lasts long enough to find the leak but doesn't stay in the water for long. (1)", "Give both sides: not too short to do the job, and not so long that it's a danger afterwards."]] },
  tryit: { q: "Explain why beta radiation is used to check the thickness of paper, but not alpha or gamma.", a: "Alpha would be stopped completely by the paper. Gamma would pass through whatever the thickness. Beta is partly absorbed, so the amount getting through changes when the thickness changes." },
  mis: ["Saying irradiated food becomes radioactive. It doesn't.", "Giving a type of radiation without saying why. The reason is usually worth its own mark."],
  qs: [
    ["m", 1, 1, "Which type of radiation is used in smoke alarms?", "Alpha", "Beta", "Gamma", "Neutrons", "It ionises air well and can't get out of the case."],
    ["m", 1, 1, "Why is gamma used to sterilise sealed surgical equipment?", "It passes through the packaging and kills microbes", "It heats the equipment", "It is strongly ionising and stopped by the packaging", "It makes the equipment radioactive", "Nothing has to be opened or heated."],
    ["m", 1, 2, "Why should the source in a smoke alarm have a long half-life?", "So its activity stays steady for years", "So it gives out more radiation", "So it's cheaper", "So it stops working quickly", "A short half-life would mean replacing it often."],
    ["m", 1, 2, "The paper in a mill gets thinner. What happens to the beta count rate on the other side?", "It goes up", "It goes down", "It stays the same", "It drops to zero", "Less beta is absorbed, so more gets through."],
    ["t", 3, 2, "Explain how a smoke alarm works.", "Alpha radiation ionises the air, so a current flows (1). Smoke absorbs the alpha, so there's less ionisation (1). The current falls and sets off the alarm (1)."],
    ["t", 2, 2, "Give one benefit of irradiating food and explain why it is safe to eat.", "It kills bacteria, so the food lasts longer (1). The food is irradiated, not contaminated, so it doesn't become radioactive (1)."]] },

{ id: "dangers", t: "Dangers: irradiation and contamination", ref: "6.29, 6.30P–6.32",
  goals: ["Explain how ionising radiation harms the body", "Tell irradiation and contamination apart", "Explain safety precautions, with reasons"],
  body: [
    "Ionising radiation is dangerous because of what it does to living cells. When it knocks electrons off atoms in a cell, it can damage the DNA. A big dose can **kill cells** and cause burns or sickness. A smaller dose can cause a **mutation** in the DNA, which may lead to cancer later.",
    "There are two ways to be exposed, and the exam nearly always asks for the difference:",
    { table: [["Irradiation", "Contamination"], ["Radiation from a source outside reaches you", "Radioactive material gets on you or inside you"], ["You don't become radioactive", "You carry the radioactive material with you"], ["Stops when you move away or block the source", "Carries on until the material is removed or decays"], ["Gamma is the biggest worry, as it gets through skin", "Alpha is the worst inside the body, as it is strongly ionising"]] },
    { key: "Irradiation: the radiation reaches you. Contamination: the source reaches you." },
    "This explains something that seems odd. Alpha is the **least** dangerous outside the body, because skin stops it. It's the **most** dangerous inside, because all its energy goes into a few nearby cells.",
    "Precautions work by cutting your exposure in one of these ways:",
    { list: ["**Distance:** use tongs, and never point a source at anyone.", "**Time:** keep it out for as short a time as you can.", "**Shielding:** store sources in lead-lined boxes, and stand behind a screen.", "**Stopping contamination:** wear gloves, and don't eat or drink nearby."] },
    "In hospitals, a patient's dose is kept as low as possible while still doing the job. Staff are there every day, so their doses would add up. That's why they leave the room or stand behind a screen, and wear badges that record their dose.",
    "**Half-life affects the danger too (separate Physics).** A source with a short half-life is very active at first but soon becomes safe. A source with a long half-life can stay hazardous for thousands of years, so it has to be stored securely for all that time."],
  an: "Irradiation is like standing near a bonfire: you feel the heat, but it stops when you walk away. Contamination is like getting a hot ember stuck in your pocket.",
  eg: { q: "A teacher picks up a sealed alpha source with tongs. Compare the risk of irradiation and contamination. (3 marks)", steps: [
    ["Irradiation risk is low: alpha only travels a few centimetres in air and can't get through skin. (1)", "Use what you know about alpha's range."],
    ["Contamination risk is low because the source is sealed and she isn't touching it. (1)", "Use the details in the question: \"sealed\" and \"tongs\" are there to be used."],
    ["If the source leaked and she breathed it in, the risk would be high, because alpha is strongly ionising inside the body. (1)", "A comparison should say what would make one of them worse."]] },
  tryit: { q: "Fruit is exposed to gamma rays to kill bacteria. Has it been irradiated or contaminated? Is it radioactive afterwards?", a: "It has been irradiated. No radioactive material has got onto it, so it isn't radioactive afterwards." },
  mis: ["Saying something becomes radioactive when it's irradiated. Being irradiated by alpha, beta or gamma doesn't do that.", "Writing \"wear protective clothing\" with no reason. Say what it stops: gloves stop contamination, but they don't stop gamma."],
  qs: [
    ["m", 1, 1, "Radioactive dust gets on a worker's hands. This is…", "contamination", "irradiation", "ionisation", "sterilisation", "The source itself is on them."],
    ["m", 1, 2, "Which type of radiation is most dangerous inside the body?", "Alpha", "Beta", "Gamma", "They are all equal", "It is strongly ionising and is absorbed by nearby cells."],
    ["m", 1, 1, "How can ionising radiation cause cancer?", "It can mutate the DNA in cells", "It cools cells down", "It removes oxygen from blood", "It makes cells radioactive", "Ionisation can damage DNA."],
    ["m", 1, 2, "Why does a radiographer leave the room during an X-ray?", "Their dose from many patients would add up", "The patient is radioactive", "The machine is noisy", "X-rays only work with one person there", "One dose is small, but they'd get one every time."],
    ["t", 2, 1, "Describe the difference between irradiation and contamination.", "Irradiation is being exposed to radiation from a source outside (1). Contamination is when radioactive material gets on or in an object or person (1)."],
    ["t", 3, 2, "Give two precautions a teacher should take with a radioactive source, and explain one of them.", "Any two for 1 mark each: use tongs, keep it in a lead-lined box, keep the time short, don't point it at people. Explanation (1), e.g. tongs increase the distance, so less radiation reaches the hand."],
    ["t", 6, 3, "Compare the hazards of irradiation and contamination by an alpha source and by a gamma source.", "Six marks for a clear, linked answer covering most of these. Alpha outside the body: low risk, stopped by skin and a few cm of air. Gamma outside: higher risk, passes into the body. Alpha inside: very high risk, strongly ionising, all absorbed by nearby cells. Gamma inside: lower risk than alpha, weakly ionising and much of it escapes. Irradiation stops when you move away or shield the source. Contamination carries on until the material is removed or decays."]] },

{ id: "medicine", t: "Radiation in medicine", ref: "6.33P–6.35P", triple: true,
  goals: ["Compare treating tumours from inside and outside the body", "Explain how tracers and PET scans work", "Explain why PET isotopes are made close to the hospital"],
  body: [
    "It seems strange to treat cancer with something that can cause cancer. It works because radiation kills cells, and doctors can aim it so that the tumour gets a big dose and healthy cells get a small one. This is **radiotherapy**.",
    { table: [["", "External", "Internal"], ["How", "Gamma rays are aimed at the tumour from outside", "A radioactive source is put in or next to the tumour"], ["Radiation", "Gamma", "Usually beta (or alpha)"], ["Good", "No surgery needed", "Less damage to healthy tissue, as the radiation doesn't travel far"], ["Bad", "Some healthy tissue is hit on the way through", "Something has to be put into the body, and the patient may need to keep away from others for a while"]] },
    "In external treatment, the beam is fired from **several directions**, all crossing at the tumour. The tumour gets every beam, but the healthy tissue on each path only gets one.",
    "**Tracers** are used for diagnosis, which means finding out what's wrong. The patient swallows or is injected with a radioactive substance that builds up in a certain organ. It gives out gamma, which leaves the body and is detected. Bright spots show where a lot has collected.",
    "**PET scans** use a tracer that emits **positrons**. When a positron meets an electron, they destroy each other and make **two gamma rays that travel in opposite directions**. Detectors around the patient pick up both rays, and a computer works out where they came from. Cancer cells use a lot of glucose, so radioactive glucose collects in tumours.",
    { key: "PET isotopes have short half-lives, so they must be made close to the hospital. Otherwise most would decay on the way." }],
  an: "Firing beams from several directions is like several torches pointing at one spot on a wall. Each beam is dim on its own, but the place where they all meet is bright.",
  eg: { q: "Fluorine-18 is used in PET scans. Its half-life is 110 minutes. Explain why it is made close to the hospital. Use a calculation in your answer. (3 marks)", steps: [
    ["Say the journey takes 330 minutes. 330 ÷ 110 = 3 half-lives.", "Pick a time that gives a whole number of half-lives to keep the sum easy."],
    ["1 → 1/2 → 1/4 → 1/8, so only one eighth is left. (1)", "Use the same method as in the half-life lesson."],
    ["Most of it has decayed (1), so there may not be enough activity left for a clear scan. (1)", "Link the number back to the reason. A calculation alone doesn't explain anything."]] },
  tryit: { q: "Explain why a medical tracer should emit gamma, not alpha, and have a half-life of a few hours.", a: "Gamma can get out of the body to be detected and is weakly ionising. Alpha would be absorbed inside and is strongly ionising, so it would harm cells. A few hours is long enough to do the scan, but short enough that the patient isn't exposed for long." },
  mis: ["Saying a PET scanner detects positrons. It detects the gamma rays made when positrons meet electrons.", "Mixing up diagnosis (finding the problem) and treatment (fixing it)."],
  qs: [
    ["m", 1, 1, "What does a PET tracer emit?", "Positrons", "Alpha particles", "Neutrons", "Protons", "PET stands for positron emission tomography."],
    ["m", 1, 2, "What is made when a positron meets an electron?", "Two gamma rays in opposite directions", "One alpha particle", "A neutron", "Two beta particles", "That lets the scanner work out where they came from."],
    ["m", 1, 2, "Why is external gamma radiotherapy fired from several directions?", "So healthy tissue gets a lower dose than the tumour", "So it finishes faster", "So the patient becomes radioactive", "So the gamma turns into beta", "The beams only overlap at the tumour."],
    ["n", 2, 2, "A PET isotope has a half-life of 20 minutes. What percentage is left after 1 hour?", 12.5, 0.01, "60 ÷ 20 = 3 half-lives. 100 → 50 → 25 → 12.5."],
    ["t", 4, 3, "Compare internal and external radiotherapy for treating tumours.", "Internal: a source is placed in or near the tumour (1), so less healthy tissue is damaged, but something must be put into the body (1). External: gamma is aimed from outside (1), so no surgery is needed, but it passes through healthy tissue (1)."],
    ["t", 2, 2, "Explain why isotopes used in PET scans are made close to the hospital.", "They have short half-lives (1), so they would decay too much on a long journey (1)."]] }
]};

G["fission-fusion"] = { ...base, parts: [
{ id: "power", t: "Is nuclear power a good idea?", ref: "6.36P–6.37P", triple: true,
  goals: ["Name three nuclear reactions that release energy", "Give advantages and disadvantages of nuclear power", "Write a balanced evaluation"],
  body: [
    "Nuclei store energy, and there are three kinds of nuclear reaction that can release it: **fission** (a large nucleus splits), **fusion** (small nuclei join) and **radioactive decay**. Today's nuclear power stations all use fission.",
    "Whether we should use nuclear power is a real argument, and the exam expects you to give both sides:",
    { table: [["For", "Against"], ["No carbon dioxide while it's making electricity, so it doesn't add to climate change then", "The waste is radioactive, and some stays hazardous for thousands of years"], ["A tiny amount of fuel gives a huge amount of energy", "Accidents are rare but can be very serious, as at Chernobyl"], ["Works day and night, whatever the weather", "Building and safely taking apart a power station costs a lot and takes years"], ["Few accidents for the energy it makes", "Many people worry about it, partly because radiation can't be seen"]] },
    "Be careful with the first point. The power station makes no carbon dioxide **while it runs**, but building it and mining the uranium do.",
    { key: "An \"evaluate\" question needs points for, points against and a conclusion that follows from them." }],
  an: "Nuclear power is a bit like flying. Accidents are rare, but they make the news and people remember them, so it can feel more dangerous than something that harms more people quietly.",
  eg: { q: "Evaluate the use of nuclear power to generate electricity. (6 marks)", steps: [
    ["For: no carbon dioxide while generating, so it helps limit climate change. A little fuel gives a lot of energy, and it runs in all weathers.", "Two or three points, each with a \"so\" or \"because\"."],
    ["Against: the waste stays radioactive for a very long time, so it must be stored safely. Accidents are rare but serious. It's expensive to build and take apart.", "Give about the same number of points on the other side."],
    ["Conclusion: nuclear power is worth using to cut carbon dioxide, as long as the waste can be stored safely.", "Take a side and give a reason. Either side can get full marks."]] },
  tryit: { q: "Give one environmental advantage and one environmental disadvantage of nuclear power compared with burning coal.", a: "Advantage: no carbon dioxide while generating, so it adds less to climate change. Disadvantage: it makes radioactive waste that has to be stored safely for a very long time." },
  mis: ["Saying nuclear power is renewable. Uranium will run out one day.", "Saying the \"smoke\" from cooling towers is pollution. It's water vapour and droplets."],
  qs: [
    ["m", 1, 1, "Which reaction do today's nuclear power stations use?", "Fission", "Fusion", "Combustion", "Beta decay", "Large nuclei are split."],
    ["m", 1, 1, "Which is an advantage of nuclear power?", "No carbon dioxide is made while generating", "It makes no waste", "Uranium is renewable", "Power stations are cheap to build", "It does make waste, and uranium is finite."],
    ["m", 1, 1, "What is the main problem with nuclear waste?", "It can stay radioactive for a very long time", "It makes carbon dioxide", "It explodes in air", "It can't be moved", "It has to be stored safely for all that time."],
    ["t", 3, 1, "Name three types of nuclear reaction that can be a source of energy.", "Fission (1), fusion (1), radioactive decay (1)."],
    ["t", 2, 2, "Suggest why some people are worried about living near a nuclear power station.", "Any two for 1 mark each: fear of an accident releasing radioactive material; radiation can't be seen or felt; concern about waste; memory of past accidents."]] },

{ id: "fission", t: "Fission and the nuclear reactor", ref: "6.38P–6.42P", triple: true,
  goals: ["Describe the fission of uranium-235", "Explain a controlled chain reaction", "Say what each part of a reactor does"],
  body: [
    "**Fission** means splitting. A slow neutron hits a uranium-235 nucleus and is absorbed. The nucleus becomes very unstable and splits into **two smaller nuclei** (called daughter nuclei), **two or three more neutrons**, and a lot of **energy**.",
    "Those new neutrons can hit other uranium nuclei and split them too, which releases more neutrons, and so on. This is a **chain reaction**. If it isn't controlled, it grows faster and faster. In a reactor, it's held steady so that, on average, **one** neutron from each fission goes on to cause one more.",
    { anim: "chainreaction" },
    "Each part of the reactor has one job:",
    { table: [["Part", "What it does", "Why"], ["Fuel rods", "Hold the uranium", "This is where fission happens"], ["Moderator (e.g. water or graphite)", "Slows neutrons down", "Slow neutrons are more likely to be absorbed by U-235"], ["Control rods (e.g. boron)", "Absorb neutrons", "Push them in and fewer neutrons are left, so it slows down. Pull them out and it speeds up"], ["Coolant", "Carries the heat away", "The heat is used to make steam"]] },
    "The energy ends up as electricity like this: heat from the reactor → water boils to steam → steam turns a **turbine** → the turbine turns a **generator** → electricity. After the first step, it works the same way as a coal or gas power station.",
    { key: "The moderator slows neutrons down. The control rods absorb them." },
    "The daughter nuclei are nearly always **radioactive**. That's where nuclear waste comes from."],
  an: "The moderator is like slowing down a ball so it can be caught. The control rods are like taking players off the pitch so there are fewer balls in play.",
  eg: { q: "{235,92,U} + {1,0,n} → {144,56,Ba} + Kr + 3{1,0,n}. Find the mass number and proton number of the krypton.", steps: [
    ["Top on the left: 235 + 1 = 236", "Don't forget the neutron that started it."],
    ["Top on the right: 144 + A + 3 = 236, so A = 89", "Three neutrons have a mass number of 1 each, so that's 3 altogether."],
    ["Bottom: 92 = 56 + Z, so Z = 36", "Neutrons have no charge, so they add nothing to the bottom row."],
    ["The krypton is {89,36,Kr}.", "Check: 144 + 89 + 3 = 236 and 56 + 36 = 92."]] },
  tryit: { q: "The control rods are pushed further into a reactor. Explain what happens to the energy it releases each second.", a: "The rods absorb more neutrons, so fewer neutrons go on to cause fission. There are fewer fissions each second, so less energy is released each second." },
  mis: ["Saying the moderator slows down the reaction. It slows down the neutrons, which keeps the reaction going.", "Leaving out the neutrons when describing what fission makes."],
  qs: [
    ["m", 1, 1, "What starts the fission of a uranium-235 nucleus in a reactor?", "It absorbs a neutron", "It absorbs a proton", "It is heated", "It loses an electron", "A slow neutron is absorbed."],
    ["m", 1, 1, "What is the job of the moderator?", "To slow neutrons down", "To absorb neutrons", "To speed neutrons up", "To turn the turbine", "Slow neutrons are more likely to cause fission."],
    ["m", 1, 1, "What is the job of the control rods?", "To absorb neutrons", "To slow neutrons down", "To hold the fuel", "To carry heat away", "That controls how fast the reaction goes."],
    ["n", 2, 2, "In a chain reaction with no control, each fission causes 2 more. Starting with 1 fission, how many fissions happen in the 5th stage? (Stage 1 is the first fission.)", 16, 0, "1, 2, 4, 8, 16."],
    ["n", 2, 3, "{235,92,U} + {1,0,n} → {141,56,Ba} + {92,36,Kr} + neutrons. How many neutrons are released?", 3, 0, "236 − 141 − 92 = 3."],
    ["t", 3, 1, "Describe what is produced when a uranium-235 nucleus undergoes fission.", "Two smaller (daughter) nuclei (1), two or more neutrons (1), and energy (1)."],
    ["t", 3, 2, "Explain what is meant by a controlled chain reaction.", "Neutrons from one fission go on to cause further fissions (1). Control rods absorb some of the neutrons (1), so on average one neutron from each fission causes another and the rate stays steady (1)."],
    ["t", 4, 2, "Describe how energy from a nuclear reactor is used to generate electricity.", "Fission releases energy that heats a coolant or water (1). Water is turned into steam (1). The steam turns a turbine (1). The turbine turns a generator (1)."]] },

{ id: "fusion", t: "Nuclear fusion", ref: "6.43P–6.46P", triple: true,
  goals: ["Describe fusion and where it happens", "Explain why it needs very high temperature and pressure", "Compare fusion with fission"],
  body: [
    "**Fusion** means joining. Two small nuclei join to make a larger one, and energy is released. It's what makes stars shine: in the Sun, hydrogen nuclei join together to make helium.",
    "A small amount of **mass is lost** in fusion. That lost mass is released as energy.",
    "If fusion gives so much energy, why don't we use it? The problem is that nuclei are **positive**, and positive charges **repel** each other. This is called electrostatic repulsion. To join, two nuclei have to get extremely close, and the nearer they get, the harder they push apart.",
    "The way round it is to make them move very fast, so they crash together before they can be pushed apart. That means **very high temperatures**, millions of degrees. **High pressure** helps too, because it packs the nuclei closer together so they collide more often.",
    { key: "Fusion needs high temperature and pressure to overcome the repulsion between positive nuclei." },
    "The Sun manages this because its huge mass squeezes its core. On Earth, it's very hard. No solid container could touch something that hot, so scientists hold it in place with strong magnetic fields. It takes so much energy to do this that no fusion power station supplies electricity yet.",
    { table: [["", "Fission", "Fusion"], ["What happens", "A large nucleus splits", "Small nuclei join"], ["Fuel", "Uranium-235", "Forms of hydrogen"], ["Conditions", "A neutron is absorbed", "Very high temperature and pressure"], ["Used in", "Nuclear power stations", "Stars"], ["Waste", "Radioactive daughter nuclei", "Helium, with much less long-lived waste"]] }],
  an: "Fusion is like pushing together two strong magnets that repel. Move them slowly and they slide apart. Slam them together fast enough and they touch.",
  eg: { q: "Explain why nuclear fusion doesn't happen at low temperatures and pressures. (3 marks)", steps: [
    ["Nuclei are positively charged, so they repel each other. (1)", "Start with the reason. \"Electrostatic repulsion\" is the phrase to use."],
    ["At low temperatures they move too slowly to get close enough to join. (1)", "Link temperature to speed."],
    ["At low pressures they are far apart, so they rarely collide. (1)", "The question says temperatures and pressures, so deal with both."]] },
  tryit: { q: "Give two differences between nuclear fission and nuclear fusion.", a: "Any two: fission splits a large nucleus, while fusion joins small ones. Fission uses uranium, while fusion uses hydrogen. Fission can be started by a neutron, while fusion needs very high temperature and pressure." },
  mis: ["Mixing up the words. Fission is splitting. Fusion is joining, as in \"fused together\".", "Saying \"atoms repel\". It's the positive nuclei that repel."],
  qs: [
    ["m", 1, 1, "What happens in nuclear fusion?", "Small nuclei join to make a larger one", "A large nucleus splits", "An atom gains electrons", "A nucleus emits gamma only", "Fuse means join."],
    ["m", 1, 1, "Where does fusion happen naturally?", "In stars", "In rocks", "In nuclear power stations", "In the Earth's core", "It's the energy source for stars."],
    ["m", 1, 2, "Why do nuclei repel each other?", "They are both positively charged", "They are both neutral", "They are both negatively charged", "They have different masses", "Like charges repel."],
    ["n", 1, 2, "{2,1,H} + {3,1,H} → He + {1,0,n}. What is the mass number of the helium?", 4, 0, "2 + 3 = 5, and 5 − 1 = 4."],
    ["t", 2, 2, "Explain why high pressure makes fusion more likely.", "The nuclei are closer together (1), so they collide more often (1)."],
    ["t", 3, 3, "Explain why there are no fusion power stations supplying electricity yet.", "Very high temperatures and pressures are needed to overcome repulsion (1). It's difficult to keep these conditions going or to contain something so hot (1). So far it's hard to get more useful energy out than is put in (1)."],
    ["t", 4, 2, "Compare nuclear fission and nuclear fusion.", "Both release energy from nuclei (1). Fission splits a large nucleus but fusion joins small ones (1). Fission can start when a neutron is absorbed but fusion needs very high temperature and pressure (1). Fission products are radioactive waste but fusion mainly makes helium (1)."]] }
]};
})();
