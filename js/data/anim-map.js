/* Where the 3D models go: first on the topic's Animation tab, and inside the lesson that teaches the idea.
   Loaded after the topics and the lessons. */
(function(){
const TOP = {
  maths: { gcse: { "area-volume": "shapes nets3d plans3d frustum3d", pythag: "pythag pythag3d", similarity: "similar", "igcse-symmetry": "symmetry3d" }, alevel: {} },
  chemistry: { gcse: { atoms: "atom3d atom", "giant-covalent": "structures", ionic: "ionicbond structures", covalent: "covalentbond vsepr molecules3d", states: "particles", alkenes: "molecules3d organicbuild ez3d", "crude-oil": "molecules3d fractional" },
    alevel: { "al-atomic": "orbitals3d ionisation atom3d", "al-bonding": "vsepr structures orbitals3d", "al-transition": "complex3d complexcolour", "al-organic-basics": "molecules3d ez3d chiral3d", "al-alkanes": "mechanism molecules3d", "al-alkenes": "mechanism ez3d orbitals3d", "al-aromatic": "molecules3d mechanism", "al-nitrogen": "chiral3d mechanism organicbuild", "al-alcohols": "molecules3d mechanism organicbuild" } },
  biology: { gcse: { digestion: "enzyme3d enzyme", heart: "heart alveoli3d", "plant-organs": "leaf3d transpiration", photosynthesis: "leaf3d photosynthesis", nervous: "reflex synapse3d", genetics: "dna3d punnett", transport: "membrane3d diffusion surfacearea" },
    alevel: { "al-proteins": "enzyme3d enzyme inhibition", "al-nucleic": "dna3d dnarep", "al-membranes": "membrane3d diffusion", "al-exchange": "alveoli3d surfacearea countercurrent leaf3d heart", "al-nerves": "actionpotential synapse3d", "al-photosynthesis": "leaf3d photosynthesis" } },
  physics: { gcse: { waves: "ripple3d wave", "em-spectrum": "emwave3d emspectrum", radiation: "atom3d penetration", "fission-fusion": "fission3d chainreaction", space: "solar3d orbit", magnetism: "field3d motor transformer induction", "gas-pressure": "particles idealgas" },
    alevel: { "al-waves": "ripple3d wave interference standing emwave3d", "al-magnetic": "field3d motor induction", "al-gravity": "solar3d orbit", "al-circular": "orbit solar3d", "al-nuclear": "fission3d decay binding atom3d" } } };
Object.entries(TOP).forEach(([s, L]) => Object.entries(L).forEach(([l, T]) => (((SUBJECTS[s] || {}).levels || {})[l] || { units: [] }).units.forEach(u => u.topics.forEach(t => { if (T[t.id]) t.anim = T[t.id].split(" "); }))));

const INTO = {
  maths: { gcse: { "4.12": "nets3d", "4.13": "shapes", "4.14": "shapes", "4.17": "plans3d", "5.16": "shapes", "6.8": "similar", "7.15": "pythag3d", "9.24": "frustum3d" } },
  chemistry: { alevel: { config: "orbitals3d", sigma: "orbitals3d", structures: "structures", isomers: "ez3d", optical: "chiral3d", "al-transition/shapes": "complex3d", ideal: "idealgas", nucsub: "mechanism", elim: "mechanism", "al-alkenes/addition": "mechanism", dehydration: "mechanism", acyl: "mechanism", esub: "mechanism", "al-aromatic/structure": "molecules3d", aminoacids: "chiral3d", "al-atomic/particles": "goldfoil" } },
  physics: { gcse: { atom: "atom3d", fission: "fission3d", fusion: "fission3d" } } };
Object.entries(INTO).forEach(([s, L]) => Object.entries(L).forEach(([l, M]) => Object.entries(((window.LESSONS || {})[s] || {})[l] || {}).forEach(([topic, X]) => X.parts.forEach(p => { const a = M[topic + "/" + p.id] || M[p.id]; if (!a || !p.body) return; const old = p.body.findIndex(b => b && b.anim);
  if (p.body.some(b => b && b.anim === a)) return; if (s === "maths" && old >= 0) p.body[old] = { anim: a }; else p.body.push({ anim: a }); }))));
})();
