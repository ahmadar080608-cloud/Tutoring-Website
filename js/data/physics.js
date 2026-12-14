(function(){
const T=(id,t,s,p,an,x={})=>Object.assign({id,t,s,p,an},x);
const MED=["aqa","ocrA","cie","eduqas"];
window.SUBJECTS.physics={
name:"Physics",icon:"⚛️",blurb:"Forces, energy, waves, electricity and radioactivity, through to fields and quantum at A-level.",
levels:{
gcse:{boards:BOARDS.physics.gcse,intro:"Core physics shared by all boards. Equations to learn vs those given on an equation sheet differ by board, so check your spec.",units:[
{name:"Motion & forces",topics:[
T("motion","Speed, velocity & acceleration","Scalars and vectors, motion graphs and the equations of motion.",
 ["Speed = distance ÷ time; velocity is speed in a given direction.","a = (v − u)/t.","v² − u² = 2as.","Distance–time gradient = speed; velocity–time gradient = acceleration, area = distance."],
 "Velocity is speed with a satnav arrow attached: same speed, different direction, different velocity.",
 {anim:"tangent",q:"A car goes from 5 m/s to 25 m/s in 4 s. Find its acceleration.",a:"(25 − 5)/4 = 5 m/s²."}),
T("newton","Newton's laws","Resultant force, F = ma, inertia and action–reaction.",
 ["1st law: no resultant force → constant velocity (or at rest).","2nd law: F = ma.","3rd law: forces in pairs, equal and opposite, on **different** objects.","Weight = mg (g = 9.8 or 10 N/kg depending on board)."],
 "Inertia is why you lurch forward when a bus brakes: your body wants to carry on as it was.",
 {q:"A 1200 kg car has a resultant force of 3000 N. Find its acceleration.",a:"3000/1200 = 2.5 m/s²."}),
T("momentum","Momentum (Higher)","p = mv, conservation and force as rate of change of momentum.",
 ["p = mv (kg m/s).","Total momentum before = after in a collision or explosion.","F = (mv − mu)/t: crumple zones and airbags increase the time and reduce the force."],
 "An airbag is catching an egg with soft hands: the same change in momentum over a longer time means a smaller force.",
 {q:"A 2 kg trolley at 3 m/s hits and sticks to a 1 kg trolley at rest. Find the final speed.",a:"6 = 3v → v = 2 m/s."}),
T("stopping","Stopping distances","Thinking distance + braking distance and the factors affecting each.",
 ["Thinking distance: affected by speed, tiredness, alcohol, drugs, distractions.","Braking distance: speed, wet/icy roads, worn tyres or brakes, mass.","Braking: work done by friction = kinetic energy lost."],
 "Thinking distance is the distance you travel while your brain is still 'loading'."),
T("forces-matter","Forces, springs & moments","Hooke's law, elastic energy, moments, pressure in fluids.",
 ["F = kx up to the limit of proportionality.","Elastic potential energy = ½kx².","Moment = F × d; principle of moments.","Pressure in a liquid = hρg (triple); upthrust."],
 "A spring obeying Hooke's law is a fair shopkeeper: double the pull, double the stretch, until you break the deal at the limit.",
 {q:"A spring with k = 40 N/m stretches 0.05 m. Find the elastic energy stored.",a:"½ × 40 × 0.05² = 0.05 J."})
]},
{name:"Energy",topics:[
T("energy-stores","Energy stores & transfers","KE, GPE, work done, power and efficiency.",
 ["KE = ½mv²; GPE = mgh.","Work done = force × distance; power = energy ÷ time.","Efficiency = useful output ÷ total input.","Energy is conserved, but some is dissipated (usually as heat)."],
 "Energy is money moving between bank accounts: the total stays the same, but some always leaks away in fees (heat).",
 {q:"A 0.5 kg ball falls 3.2 m. Find its speed just before landing (g = 10).",a:"mgh = ½mv² → v = √(2 × 10 × 3.2) = 8 m/s."}),
T("energy-resources","Energy resources","Renewable vs non-renewable, reliability and environmental impact.",
 ["Non-renewable: coal, oil, gas, nuclear.","Renewable: wind, solar, hydro, tides, waves, geothermal, biofuel.","Compare: reliability, cost, pollution, land use."])
]},
{name:"Waves & the EM spectrum",topics:[
T("waves","Wave properties","Transverse and longitudinal waves, v = fλ.",
 ["Transverse: oscillations perpendicular to energy transfer (light, water). Longitudinal: parallel (sound).","v = fλ; f = 1/T.","Waves transfer energy, not matter.","Reflection, refraction (speed change at a boundary)."],
 "A Mexican wave moves round a stadium, but every fan stays in their seat: energy travels, matter doesn't.",
 {anim:"wave",q:"A wave has frequency 50 Hz and wavelength 6.8 m. Find its speed.",a:"340 m/s."}),
T("em-spectrum","Electromagnetic spectrum","Radio to gamma, uses and dangers.",
 ["Order: radio, microwaves, infrared, visible, ultraviolet, X-rays, gamma (increasing frequency).","All travel at 3 × 10⁸ m/s in a vacuum.","Higher frequency → more ionising and dangerous.","Uses: communications, cooking, thermal imaging, sterilising, medical imaging."],
 "The EM spectrum is one family of siblings: same parents (light), very different personalities depending on frequency."),
T("light","Light, lenses & colour (triple)","Refraction, lenses, ray diagrams and colour.",
 ["Converging lenses focus light; diverging spread it.","Real images can be projected; virtual can't.","Colour: objects reflect the colours we see and absorb the rest."])
]},
{name:"Radioactivity",topics:[
T("radiation","Atoms & nuclear radiation","Alpha, beta, gamma and neutron radiation; nuclear equations.",
 ["Alpha: helium nucleus, very ionising, stopped by paper.","Beta: fast electron from the nucleus, stopped by a few mm of aluminium.","Gamma: EM wave, weakly ionising, reduced by thick lead.","Alpha decay: mass −4, atomic −2. Beta: mass same, atomic +1."],
 "Alpha is a bowling ball (smashes into everything, doesn't get far); gamma is a ghost (passes through almost anything).",
 {q:"Complete: ²³⁸₉₂U → ²³⁴₉₀Th + ?",a:"⁴₂He (an alpha particle)."}),
T("half-life","Half-life & activity","Random decay, half-life graphs and calculations.",
 ["Decay is random: you can't predict which nucleus decays next.","Half-life: time for activity (or number of nuclei) to halve.","Activity is measured in becquerels (Bq).","Contamination vs irradiation."],
 "Half-life is like a bag of popcorn kernels: you can't say which pops next, but you can predict when half have popped.",
 {anim:"decay",q:"A sample has activity 800 Bq and a half-life of 3 days. Find the activity after 9 days.",a:"3 half-lives: 800 → 400 → 200 → 100 Bq."}),
T("fission-fusion","Fission & fusion (triple)","Nuclear reactors and stars.",
 ["Fission: a neutron splits a large nucleus (U-235), releasing energy and more neutrons → chain reaction.","Control rods absorb neutrons; moderator slows them.","Fusion: light nuclei join (in stars); needs very high temperature and pressure."],
 "A chain reaction is a line of dominoes that branches: each falling domino knocks over two or three more.",
 {board:{edexcel:"Edexcel does not require E = mc² at GCSE, so explain fusion and fission energy in words only."}})
]},
{name:"Space physics (triple)",topics:[
T("space","Solar system, stars & the universe","Orbits, life cycle of stars, red-shift and the Big Bang.",
 ["Gravity provides the centripetal force for orbits.","Star life cycle: nebula → protostar → main sequence → red giant → white dwarf (or supergiant → supernova → neutron star/black hole).","Red-shift: distant galaxies move away faster → evidence for an expanding universe and the Big Bang.","CMB radiation is further evidence."],
 "Red-shift is the falling pitch of a passing ambulance siren, but stretched across the universe.")
]},
{name:"Electricity & magnetism",topics:[
T("circuits","Current, potential difference & resistance","Series and parallel circuits, I–V graphs.",
 ["Q = It; V = IR; V = E/Q.","Series: same current, p.d. shared, R total = R₁ + R₂.","Parallel: same p.d., current splits, total resistance less than the smallest.","I–V graphs: resistor (straight), filament lamp (curve), diode (one direction). Thermistors and LDRs."],
 "Current is water flowing in a pipe, p.d. is the pump's push, and resistance is a narrow section of pipe.",
 {anim:"ivchar",q:"A 12 V supply drives 0.5 A through a resistor. Find R.",a:"24 Ω."}),
T("power-mains","Power & mains electricity","P = IV = I²R, energy transferred, mains supply and the National Grid.",
 ["P = IV; P = I²R; E = Pt; E = QV.","UK mains: 230 V, 50 Hz AC. Live (brown), neutral (blue), earth (green/yellow).","National Grid: step-up transformers raise the voltage so current is lower, reducing heat loss."],
 "The National Grid is a motorway: high-voltage, low-current transmission is like fewer lorries carrying the same goods, with less wear on the road.",
 {q:"A 2 kW kettle runs for 3 minutes. Find the energy transferred.",a:"2000 × 180 = 360,000 J."}),
T("static","Static electricity & electric fields (triple)","Charging by friction and electric fields."),
T("magnetism","Magnetism & electromagnetism","Fields, the motor effect and induction.",
 ["Field lines go from N to S; closer lines mean a stronger field.","Current in a wire creates a magnetic field; a solenoid makes an electromagnet.","Motor effect: F = BIL; Fleming's left-hand rule.","Generators and transformers: Vp/Vs = Np/Ns (Higher)."],
 "Fleming's left-hand rule is a finger-gun salute: First finger Field, seCond Current, thuMb Motion.",
 {q:"A transformer has 200 primary turns and 50 secondary turns. Input is 240 V. Find the output.",a:"240 × 50/200 = 60 V."})
]},
{name:"Particle model of matter",topics:[
T("density","Density & states","ρ = m/V and the particle model.",
 ["Density = mass ÷ volume.","Solids usually densest, gases least.","Measuring irregular objects: displacement (Eureka can)."],
 "Density is how tightly a suitcase is packed: the same size bag can be light or very heavy.",
 {anim:"particles",q:"A 0.6 kg stone displaces 240 cm³. Find its density in g/cm³.",a:"600/240 = 2.5 g/cm³."}),
T("heat","Specific heat & latent heat","ΔE = mcΔθ and E = mL.",
 ["Specific heat capacity: energy to raise 1 kg by 1 °C.","Latent heat: energy to change state without temperature change.","Flat parts on a heating curve are changes of state."],
 "Latent heat is paying an entrance fee: the energy goes in, but the temperature doesn't rise until you're through the door.",
 {q:"How much energy is needed to raise 2 kg of water by 15 °C? (c = 4200 J/kg °C)",a:"2 × 4200 × 15 = 126,000 J."}),
T("gas-pressure","Gas pressure","Particle motion, pressure and temperature.",
 ["Gas particles collide with the walls, exerting a force → pressure.","Higher temperature → faster particles → more frequent, harder collisions.","At constant temperature, pV = constant (Higher)."],
 "Gas pressure is hailstones on a car roof: more hail, or faster hail, means more force on the metal.",
 {anim:"particles"})
]}
]},
alevel:{boards:BOARDS.physics.alevel,intro:"Core A-level physics plus option topics. Pick a board to hide the options it doesn't cover.",units:[
{name:"Particles, quantum & waves",topics:[
T("al-particles","Particles & antiparticles","Constituents of the atom, leptons, hadrons, quarks, conservation laws.",
 ["Hadrons (baryons qqq, mesons qq̄) feel the strong force; leptons don't.","Conserve charge, baryon number, lepton number; strangeness in strong interactions.","Exchange particles: photon, W±, Z⁰, gluon.","Pair production and annihilation."],
 "Conservation laws are the accountancy of particle physics: every reaction must balance the books.",
 {board:{ocrA:"Particle physics sits in module 6 (Particles and medical physics).",edexcel:"Covered in Topic 8 (Nuclear and particle physics)."}}),
T("al-quantum","Photoelectric effect & wave–particle duality","Photons, work function, energy levels, de Broglie.",
 ["E = hf; hf = φ + KEmax.","Threshold frequency: below it, no electrons are emitted regardless of intensity.","Energy levels: photon energy = difference between levels (line spectra).","de Broglie λ = h/mv; electron diffraction shows wave behaviour."],
 "Photons are coins in a vending machine: one big coin works, but a pile of small coins (low frequency) won't buy anything however many you insert.",
 {q:"Light of frequency 1.0 × 10¹⁵ Hz hits a metal with φ = 3.0 × 10⁻¹⁹ J. Find KEmax (h = 6.63 × 10⁻³⁴).",a:"6.63 × 10⁻¹⁹ − 3.0 × 10⁻¹⁹ = 3.63 × 10⁻¹⁹ J."}),
T("al-waves","Progressive & stationary waves","Superposition, interference, diffraction, polarisation.",
 ["Path difference nλ → constructive; (n + ½)λ → destructive.","Stationary waves: nodes and antinodes; f = (1/2L)√(T/μ).","Young's double slit: w = λD/s.","Diffraction grating: d sin θ = nλ."],
 "A stationary wave is two identical queues of people walking through each other; some spots always cancel out (nodes).",
 {anim:"wave"}),
T("al-optics","Refraction & optical fibres","Snell's law, critical angle, total internal reflection.",
 ["n₁ sin θ₁ = n₂ sin θ₂.","sin C = n₂/n₁.","Cladding with lower n protects the signal; modal and material dispersion."])
]},
{name:"Mechanics & materials",topics:[
T("al-kinematics","Kinematics & projectiles","SUVAT, motion graphs and projectile motion.",
 ["Resolve velocity into horizontal (constant) and vertical (accelerating) components.","Air resistance reduces range and height; terminal velocity."],
 "A projectile runs two races at once: steady jogging sideways and a ball thrown straight up.",
 {anim:"projectile"}),
T("al-forces","Forces, moments & momentum","Newton's laws, impulse, elastic and inelastic collisions.",
 ["F = Δ(mv)/Δt; impulse = area under F–t graph.","Elastic collisions conserve KE; inelastic don't.","Centre of mass; couples and torque."]),
T("al-work-energy","Work, energy & power","W = Fs cos θ, P = Fv, efficiency.",
 ["Work done = Fs cos θ.","Power = Fv for constant velocity against resistance.","Energy conservation problems: GPE ↔ KE ↔ work against friction."]),
T("al-materials","Materials","Density, Hooke's law, stress, strain and Young modulus.",
 ["Stress = F/A; strain = ΔL/L; E = stress/strain.","Elastic strain energy = area under F–x graph = ½Fx.","Brittle, ductile, plastic behaviour; stress–strain curves."],
 "Young modulus is a material's stubbornness: how hard you have to pull to make it stretch."),
T("al-circular","Circular motion","Angular speed, centripetal force.",
 ["ω = 2πf = v/r.","a = v²/r = ω²r; F = mv²/r.","Centripetal force is not a new force; it's the resultant (tension, friction, gravity)."],
 "On a roundabout you feel flung outward, but really the seat is pulling you inward and your body wants to go straight on."),
T("al-shm","Simple harmonic motion","a = −ω²x, pendulums, springs, resonance and damping.",
 ["a = −ω²x; x = A cos ωt.","Pendulum: T = 2π√(l/g). Mass–spring: T = 2π√(m/k).","vmax = ωA; energy swaps between KE and PE.","Resonance at the natural frequency; damping reduces amplitude and broadens the peak."],
 "Resonance is pushing a child on a swing: push at exactly the right rhythm and each push adds up.",
 {anim:"pendulum",q:"Find the period of a 0.80 m pendulum (g = 9.81).",a:"2π√(0.8/9.81) = 1.79 s."})
]},
{name:"Electricity",topics:[
T("al-dc","Current, resistance & resistivity","Charge, p.d., resistivity, I–V characteristics, superconductors.",
 ["I = ΔQ/Δt; R = ρL/A.","Thermistor (NTC) resistance falls as temperature rises.","Superconductors have zero resistance below the critical temperature."],
 "Resistivity is a property of the material; resistance depends on the material **and** the shape, like how hard a corridor is to walk down.",
 {anim:"ivchar"}),
T("al-circuits","Circuits, potential dividers & EMF","Kirchhoff's laws, internal resistance.",
 ["Kirchhoff 1: current in = current out. Kirchhoff 2: Σ emf = Σ IR round a loop.","ε = I(R + r); terminal p.d. = ε − Ir.","Potential divider: Vout = Vin × R₂/(R₁ + R₂)."],
 "Internal resistance is the battery's own toll booth: some of its energy is always spent getting out of the battery.",
 {q:"A cell (ε = 1.5 V, r = 0.5 Ω) is connected to a 2.5 Ω resistor. Find the terminal p.d.",a:"I = 1.5/3 = 0.5 A. V = 0.5 × 2.5 = 1.25 V."}),
T("al-capacitors","Capacitors","Capacitance, energy stored and exponential charge/discharge.",
 ["C = Q/V; E = ½QV = ½CV².","Discharge: Q = Q₀e^(−t/RC); time constant τ = RC.","After one time constant, charge falls to 37%."],
 "A capacitor discharging is a bath emptying: fast at first when it's full, then slower and slower.",
 {anim:"decay"})
]},
{name:"Thermal & fields",topics:[
T("al-thermal","Thermal physics & ideal gases","Internal energy, specific/latent heat, gas laws, kinetic theory.",
 ["pV = nRT = NkT.","Mean KE of a molecule = 3/2 kT.","Absolute zero: 0 K = −273 °C.","Assumptions of kinetic theory."],
 "Temperature is just a measure of how fast the particles are jiggling on average.",
 {anim:"particles"}),
T("al-gravity","Gravitational fields","Newton's law of gravitation, potential, orbits.",
 ["F = GMm/r²; g = GM/r².","V = −GM/r; work done = mΔV.","Orbits: T² ∝ r³ (Kepler 3); geostationary orbits.","Escape velocity v = √(2GM/r)."],
 "Gravitational potential is depth in a well: zero at infinity and negative everywhere closer, so you need energy to climb out."),
T("al-electric","Electric fields","Coulomb's law, field strength, potential.",
 ["F = Qq/(4πε₀r²).","Uniform field: E = V/d.","Similarities and differences with gravitational fields (gravity only attracts)."]),
T("al-magnetic","Magnetic fields & induction","F = BIL, F = BQv, Faraday and Lenz, transformers.",
 ["Charged particle in a field moves in a circle: r = mv/BQ.","Faraday: ε = NΔΦ/Δt. Lenz: the induced current opposes the change.","Alternating current: Vrms = V₀/√2."],
 "Lenz's law is the universe being awkward: whatever change you make, the induced current tries to undo it.")
]},
{name:"Nuclear physics",topics:[
T("al-nuclear","Radioactivity & nuclear energy","Decay equations, half-life, A = λN, binding energy, fission and fusion.",
 ["A = λN; N = N₀e^(−λt); t½ = ln 2/λ.","Inverse-square law for gamma.","Mass defect and binding energy: ΔE = Δmc².","Binding energy per nucleon curve peaks at iron-56."],
 "Binding energy is the energy you'd have to pay to pull a nucleus completely apart, so the most tightly bound nuclei are the 'cheapest' (most stable).",
 {anim:"decay",q:"A sample has λ = 0.0231 s⁻¹. Find its half-life.",a:"ln 2/0.0231 = 30.0 s."})
]},
{name:"Options & board-specific topics",topics:[
T("al-astro","Astrophysics & cosmology","Telescopes, classifying stars, Hubble's law.",
 ["Wien's law: λmax T = 2.9 × 10⁻³ m K; Stefan's law: P = σAT⁴.","Hertzsprung–Russell diagram.","Hubble: v = H₀d; age of the universe ≈ 1/H₀."],
 "A star's colour is a thermometer: red is cooler, blue-white is hotter.",
 {board:{aqa:"Optional topic (Option A).",ocrA:"Core: module 5 (Astrophysics and cosmology).",edexcel:"Core: Topic 12 Space.",cie:"Core: Astronomy and cosmology.",eduqas:"Core: Using radiation to investigate stars."}}),
T("al-medical","Medical physics","X-rays, ultrasound, CT, PET, gamma cameras.",
 ["X-ray attenuation: I = I₀e^(−μx).","Ultrasound: acoustic impedance Z = ρc; gel reduces reflection at skin.","Tracers and gamma cameras; PET uses positron annihilation."],
 "Ultrasound imaging is echolocation: time how long a sound takes to bounce back to find how deep something is.",
 {only:MED,board:{aqa:"Optional topic (Option B).",ocrA:"Core: module 6.",cie:"Core: Medical physics.",eduqas:"Optional topic."}}),
T("al-engineering","Engineering physics","Rotational dynamics and thermodynamics/engines.",
 ["Moment of inertia, angular momentum, torque = Iα.","Heat engines, p–V diagrams and efficiency."],
 "Moment of inertia is how stubborn something is about spinning, the rotational version of mass.",{only:["aqa"]}),
T("al-turning","Turning points in physics","Discovery of the electron, wave–particle duality, special relativity.",
 ["Thermionic emission and specific charge e/m.","Millikan's oil drop experiment.","Time dilation and length contraction."],
 "",{only:["aqa"]}),
T("al-electronics","Electronics","Op-amps, digital logic and communication systems.",
 ["MOSFETs, Zener diodes, op-amp configurations.","Logic gates and counters."],
 "",{only:["aqa"]})
]}
]}
}};
})();
