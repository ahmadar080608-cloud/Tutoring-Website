/* Full lessons: one readable page per lesson (explain, worked example, your turn, practice),
   written to an exam board's specification points. Content is in js/data/lessons/. */
(function(){
const T = window.TH, { $, $$, esc, fmt, store, prepare, mark, msText, questionHTML } = T;
const get = (s, l, id) => (((window.LESSONS || {})[s] || {})[l] || {})[id];
/* Lesson questions in the site's usual question format, so exams, Do Now and homework use them too. */
function toQ(a, part, L){
  const [k, m, d, q, ...r] = a, b = { q, m, d, src: "spec", ref: part.ref };
  if (k === "m") return { ...b, type: "mcq", opts: r.slice(0, 4), ans: 0, ms: r[4] };
  if (k === "n") return { ...b, type: "num", ans: r[0], tol: r[1] || 0, ms: r[2] };
  return { ...b, type: "text", ms: r[0] };
}
const questions = (s, l, id) => { const L = get(s, l, id); return L ? L.parts.flatMap(p => p.qs.map(q => toQ(q, p, L))) : []; };

const SVG = {
  tof: () => `<figure class="fig"><svg viewBox="0 0 560 190" role="img" aria-label="A time of flight mass spectrometer: ionisation, acceleration, flight tube and detector. The lighter ion is ahead."><path d="M20 50H540V130H20z" class="ax"/><path d="M130 50V78M130 102V130M210 50V78M210 102V130" class="ax" style="stroke-width:3"/><circle cx="75" cy="90" r="9" class="gp"/><text x="75" y="118" text-anchor="middle">sample</text><path d="M145 90H195M188 84l8 6-8 6" class="gc" style="stroke-width:2"/><circle cx="300" cy="90" r="13" class="gp"/><text x="300" y="118" text-anchor="middle">heavy, slow</text><circle cx="430" cy="90" r="7" class="gp"/><text x="430" y="118" text-anchor="middle">light, fast</text><path d="M526 58V122" class="gc" style="stroke-width:7"/>${[["75", "1 Ionisation"], ["170", "2 Acceleration"], ["350", "3 Flight tube"], ["505", "4 Detector"]].map(([x, t]) => `<text x="${x}" y="34" text-anchor="middle" style="font-weight:700">${t}</text>`).join("")}<text x="280" y="160" text-anchor="middle">Everything is under vacuum</text></svg><figcaption>Every ion gets the same kinetic energy, so the lighter one reaches the detector first.</figcaption></figure>`,
  br2: () => { const b = (x, h, m, l) => `<path d="M${x} 190V${190 - h}" class="gc" style="stroke-width:6"/><text x="${x}" y="208" text-anchor="middle">${m}</text><text x="${x}" y="${182 - h}" text-anchor="middle">${l}</text>`;
    return `<figure class="fig"><svg viewBox="0 0 500 240" role="img" aria-label="Mass spectrum of bromine molecules with peaks at 158, 160 and 162 in the ratio 1 to 2 to 1."><path d="M60 20V190H470" class="ax"/>${b(150, 70, 158, "79+79")}${b(265, 140, 160, "79+81 and 81+79")}${b(380, 70, 162, "81+81")}<text x="265" y="232" text-anchor="middle">m/z</text><text x="30" y="105" text-anchor="middle" transform="rotate(-90 30 105)">Abundance</text></svg><figcaption>The middle peak is twice as tall because there are two ways to make it.</figcaption></figure>`; },
  boxes: () => { const bx = (x, n) => `<rect x="${x}" y="40" width="34" height="42" class="ax"/>${n > 0 ? `<path d="M${x + 12} 74V49M${x + 7} 55l5-7 5 7" class="gc" style="stroke-width:2.2"/>` : ""}${n > 1 ? `<path d="M${x + 23} 48V73M${x + 18} 67l5 7 5-7" class="gl" style="stroke-dasharray:none;stroke-width:2.2"/>` : ""}`;
    const row = (y, name, p) => `<g transform="translate(0 ${y})"><text x="10" y="66" style="font-weight:700">${name}</text>${bx(110, 2)}${bx(180, 2)}${bx(250, p[0])}${bx(284, p[1])}${bx(318, p[2])}<text x="127" y="102" text-anchor="middle">1s</text><text x="197" y="102" text-anchor="middle">2s</text><text x="301" y="102" text-anchor="middle">2p</text></g>`;
    return `<figure class="fig"><svg viewBox="0 0 400 210" role="img" aria-label="Electrons in boxes. Nitrogen has one electron in each 2p orbital. Oxygen has one pair and two single electrons in 2p.">${row(-25, "Nitrogen", [1, 1, 1])}${row(75, "Oxygen", [2, 1, 1])}</svg><figcaption>Nitrogen puts one electron in each 2p orbital. Oxygen has one more, so one pair has to form.</figcaption></figure>`; },
  ie3: () => { const d = [["Na", 496], ["Mg", 738], ["Al", 578], ["Si", 789], ["P", 1012], ["S", 1000], ["Cl", 1251], ["Ar", 1521]], X = i => 85 + i * 54, Y = v => 215 - (v - 400) * .155;
    return `<figure class="fig"><svg viewBox="0 0 500 270" role="img" aria-label="First ionisation energies across Period 3. They rise overall, with dips at aluminium and sulfur."><path d="M60 20V215H485" class="ax"/>${[400, 800, 1200, 1600].map(v => `<text x="52" y="${Y(v) + 4}" text-anchor="end">${v}</text>`).join("")}<path d="${d.map(([, v], i) => (i ? "L" : "M") + X(i) + " " + Y(v)).join("")}" class="gc"/>${d.map(([n, v], i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="${n === "Al" || n === "S" ? 7 : 4}" class="${n === "Al" || n === "S" ? "gp" : "gq"}"/><text x="${X(i)}" y="234" text-anchor="middle">${n}</text>`).join("")}<text x="14" y="118" text-anchor="middle" transform="rotate(-90 14 118)">First IE (kJ mol⁻¹)</text></svg><figcaption>First ionisation energies across Period 3. The two dips, at Al and S, are marked in red.</figcaption></figure>`; },
  hbond: () => { const lp = (x, y) => `<circle cx="${x - 4}" cy="${y}" r="2.6" class="gp"/><circle cx="${x + 4}" cy="${y}" r="2.6" class="gp"/>`, A = (x, y, t, d, dx, dy) => `<text x="${x}" y="${y + 7}" text-anchor="middle" class="at">${t}</text><text x="${x + dx}" y="${y + dy}" text-anchor="middle">${d}</text>`;
    return `<figure class="fig"><svg viewBox="0 0 440 190" role="img" aria-label="Two water molecules. A dashed line joins the lone pair on one oxygen to a hydrogen on the other.">${A(110, 90, "O", "δ−", -20, -10)}${A(190, 90, "H", "δ+", 0, -14)}${A(85, 155, "H", "δ+", -24, 4)}<path d="M124 90H176M104 104L91 140" class="ax" style="stroke-width:2.5"/>${lp(118, 70)}${lp(92, 110)}${A(320, 90, "O", "δ−", 22, -10)}${A(300, 155, "H", "δ+", -24, 4)}${A(380, 135, "H", "δ+", 22, 4)}<path d="M315 104L304 140M333 98L368 125" class="ax" style="stroke-width:2.5"/><g transform="rotate(90 298 90)">${lp(298, 90)}</g>${lp(322, 70)}<path d="M206 90H288" class="gl" style="stroke-width:2.5"/><text x="247" y="112" text-anchor="middle" style="font-weight:700">hydrogen bond</text></svg><figcaption>The dashed line runs from a lone pair on one oxygen to a δ+ hydrogen on the next molecule.</figcaption></figure>`; },
  halflife: () => { const X = t => 60 + t * 52, Y = a => 230 - a * .25; let d = ""; for (let i = 0; i <= 80; i++) d += (i ? "L" : "M") + X(i / 10).toFixed(1) + " " + Y(800 * Math.pow(.5, i / 20)).toFixed(1);
    const ln = (t, a) => `<path d="M60 ${Y(a)}H${X(t)}V230" class="gl"/><circle cx="${X(t)}" cy="${Y(a)}" r="4" class="gp"/>`;
    return `<figure class="fig"><svg viewBox="0 0 500 280" role="img" aria-label="Activity against time. The activity falls from 800 to 400 becquerels in 2 hours, then to 200 at 4 hours and 100 at 6 hours."><path d="M60 20V230H490" class="ax"/>${[0, 200, 400, 600, 800].map(a => `<text x="52" y="${Y(a) + 4}" text-anchor="end">${a}</text>`).join("")}${[0, 2, 4, 6, 8].map(t => `<text x="${X(t)}" y="248" text-anchor="middle">${t}</text>`).join("")}<text x="275" y="272" text-anchor="middle">Time (hours)</text><text x="16" y="125" text-anchor="middle" transform="rotate(-90 16 125)">Activity (Bq)</text>${ln(2, 400)}${ln(4, 200)}${ln(6, 100)}<path d="${d}" class="gc"/></svg><figcaption>800 to 400 takes 2 hours, and so does 400 to 200. The half-life is 2 hours.</figcaption></figure>`; }
};
const block = b => typeof b === "string" ? `<p>${fmt(b)}</p>`
  : b.key ? `<p class="fl-key">${fmt(b.key)}</p>`
  : b.list ? `<ul class="points">${b.list.map(x => `<li>${fmt(x)}</li>`).join("")}</ul>`
  : b.table ? `<div class="fl-tw"><table class="fl-t"><thead><tr>${b.table[0].map(x => `<th>${fmt(x)}</th>`).join("")}</tr></thead><tbody>${b.table.slice(1).map(r => `<tr>${r.map(x => `<td>${fmt(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`
  : b.svg ? SVG[b.svg]() : b.anim ? `<div class="sim fl-sim" data-anim="${b.anim}"></div>` : "";

function mount(box, s, l, id){
  const L = get(s, l, id), t = T.findTopic(s, l, id), pk = `lessonParts:${s}:${l}:${id}`, ak = `lessonAt:${s}:${l}:${id}`;
  let at = Math.max(0, L.parts.findIndex(p => p.id === store.get(ak, "")));
  const boardName = ((T.S[s].levels[l].boards.find(b => b.id === L.board) || {}).short || L.board).replace("Pearson ", ""), mine = T.getBoard(s, l);
  const go = i => { at = i; store.set(ak, L.parts[i].id); draw(); box.scrollIntoView({ block: "start" }); };
  function draw(){
    const p = L.parts[at], done = store.get(pk, []), qs = p.qs.map(q => prepare(toQ(q, p, L))), total = qs.reduce((n, q) => n + q.m, 0);
    box.innerHTML = `<div class="fl">
      <nav class="fl-nav" aria-label="Lessons in this topic"><ol>${L.parts.map((x, i) => `<li><button data-go="${i}" class="${i === at ? "on" : ""}" ${i === at ? 'aria-current="true"' : ""}><span class="fl-n ${done.includes(x.id) ? "done" : ""}">${done.includes(x.id) ? "✓" : i + 1}</span><span>${esc(x.t)}<small>${esc(x.ref)}</small></span></button></li>`).join("")}</ol></nav>
      <article class="fl-body">
        <p class="fl-spec">${esc(boardName)} ${esc(L.code)} · ${esc(L.unit)} · spec ${esc(p.ref)}${p.triple ? " · <b>separate ${esc(T.S[s].name)} only</b>" : ""}</p>
        ${mine !== "all" && mine !== L.board ? `<p class="muted small">This lesson was written for ${esc(boardName)}. Most of it is the same for your board, but check your own specification for differences.</p>` : ""}
        <h2>${esc(p.t)}</h2>
        <p class="label">By the end you should be able to</p><ul class="points">${p.goals.map(g => `<li>${fmt(g)}</li>`).join("")}</ul>
        <h3>The explanation</h3>${p.body.map(block).join("")}
        ${p.ms ? `<div class="fl-ms"><h4>Words the mark scheme wants</h4><ul>${p.ms.map(m => `<li>${fmt(m)}</li>`).join("")}</ul></div>` : ""}
        ${p.an ? `<div class="tutor-note"><span class="hand">Think of it like this</span>${fmt(p.an)}</div>` : ""}
        <h3>Worked example</h3><p class="fl-q">${fmt(p.eg.q)}</p>
        <ol class="fl-steps">${p.eg.steps.map(([a, w], i) => `<li ${i ? "hidden" : ""}><b>${fmt(a)}</b><span>${fmt(w)}</span></li>`).join("")}</ol>${p.eg.steps.length > 1 ? `<button class="btn ghost small" id="flstep">Show the next step</button>` : ""}
        <h3>Your turn</h3><p class="fl-q">${fmt(p.tryit.q)}</p><textarea class="notes" rows="3" placeholder="Have a go here or on paper first" aria-label="Your working"></textarea>
        <details class="fl-ans"><summary>Show the answer</summary><p>${fmt(p.tryit.a)}</p></details>
        <div class="mist-block"><h3 class="hand">Mistakes to watch for</h3><ul class="points">${p.mis.map(m => `<li>${fmt(m)}</li>`).join("")}</ul></div>
        <div class="row-between fl-ph"><h3>Practice: ${qs.length} questions, ${total} marks</h3><button class="more" id="flprint">Print as a worksheet</button></div>
        <p class="muted small" id="flscore">Your answers count towards this topic's progress.</p>
        <div id="flqs">${qs.map((q, i) => `<div class="question" data-i="${i}">${questionHTML(q, i, { name: "fl" + at + "_" + i })}<div class="qactions"><button class="btn small" data-check>Check</button><span class="verdict"></span></div><div class="ms" hidden><b>Mark scheme:</b> ${fmt(msText(q))}</div></div>`).join("")}</div>
        ${reading(s, l, id)}<div class="ls-nav">${at ? `<button class="btn ghost" data-go="${at - 1}">← ${esc(L.parts[at - 1].t)}</button>` : "<span></span>"}<button class="btn" id="flnext">${at + 1 < L.parts.length ? `Finished. Next: ${esc(L.parts[at + 1].t)} →` : "Finish this topic"}</button></div>
        <p id="flmsg" class="ok" role="status"></p>
      </article></div>`;
    $$("[data-go]", box).forEach(b => b.onclick = () => go(+b.dataset.go));
    const sb = $("#flstep", box); if (sb) sb.onclick = () => { const h = $$(".fl-steps li[hidden]", box); h[0].hidden = false; if (h.length < 2) sb.remove(); };
    $$(".fl-sim", box).forEach(el => { const A = (window.ANIMS || {})[el.dataset.anim]; if (!A){ el.remove(); return; } el.innerHTML = `<h4>${esc(A.title)}</h4>${A.help ? `<p class="muted small">${esc(A.help)}</p>` : ""}<div class="sim-body"></div>`; try { A.init($(".sim-body", el)); } catch(e){ el.remove(); } });
    let got = 0, seen = 0, out = 0;
    const settle = (div, q, m) => { const ok = m >= q.m; got += m; seen++; out += q.m; div.classList.add(ok ? "right" : "wrong"); $("[data-check]", div).remove(); T.recordAttempt(s, l, id, m >= q.m * .6, { q }); T.track(ok ? 10 : 2);
      $("#flscore", box).innerHTML = `<b>${got} out of ${out} marks</b> so far, with ${qs.length - seen} question${qs.length - seen === 1 ? "" : "s"} left.`; };
    $$("#flqs .question", box).forEach(div => { const q = qs[+div.dataset.i], v = $(".verdict", div);
      $("[data-check]", div).onclick = () => { let inp;
        if (q.type === "mcq"){ const c = $("input:checked", div); if (!c){ v.textContent = "Pick an option first."; return; } inp = c.value; } else { inp = $(".ansbox", div).value; if (!inp.trim()){ v.textContent = "Write an answer first."; return; } }
        const m = mark(q, inp); $(".ms", div).hidden = false;
        if (m === null){ $("[data-check]", div).hidden = true; v.innerHTML = `How many marks did you get? ` + Array.from({ length: q.m + 1 }, (_, k) => `<button class="btn ghost small" data-got="${k}">${k}</button>`).join(" ");
          $$("[data-got]", v).forEach(b => b.onclick = () => { const k = +b.dataset.got; v.innerHTML = `<b>${k} out of ${q.m}</b>`; settle(div, q, k); }); return; }
        v.innerHTML = m ? `<span class="ok">✓ Correct</span>` : `<span class="bad">✗ Not quite. Read the mark scheme.</span>`; settle(div, q, m); }; });
    $("#flnext", box).onclick = () => { const d = store.get(pk, []); if (!d.includes(p.id)) d.push(p.id); store.set(pk, d);
      const all = L.parts.every(x => d.includes(x.id)); if (all) store.set(`lessonDone:${s}:${l}:${id}`, Date.now());
      if (at + 1 < L.parts.length) go(at + 1); else { draw(); $("#flmsg", box).textContent = all ? "That's every lesson in this topic done." : `Saved. Still to do: ${L.parts.filter(x => !d.includes(x.id)).map(x => x.t).join(", ")}.`; } };
    $("#flprint", box).onclick = () => { let w = document.getElementById("flws"); if (!w){ w = document.createElement("div"); w.id = "flws"; document.body.appendChild(w); }
      const line = q => q.type === "mcq" ? `<p class="wo">${q.opts.map((o, k) => `<span>${"ABCD"[k]}&nbsp; ${fmt(o)}</span>`).join("")}</p>` : `<div class="wl" style="height:${q.type === "num" ? 60 : Math.min(230, 28 + q.m * 32)}px"></div>`;
      const mst = q => q.type === "mcq" ? `${"ABCD"[q.ans]}. ${fmt(q.ms || "")}` : fmt(msText(q));
      w.innerHTML = `<header><b>${esc(p.t)}</b><span>${esc(boardName)} ${esc(T.S[s].name)} ${esc(p.ref)} · ${total} marks</span></header><p>Name: ______________________ &nbsp; Date: ______________</p>${qs.map((q, i) => `<div class="wq"><p><b>${i + 1}.</b> ${fmt(q.q)} <span class="wm">[${q.m}]</span></p>${line(q)}</div>`).join("")}<section class="wa"><header><b>Answers: ${esc(p.t)}</b></header><ol>${qs.map(q => `<li>${mst(q)}</li>`).join("")}</ol></section>`;
      document.body.classList.add("print-ws"); addEventListener("afterprint", () => document.body.classList.remove("print-ws"), { once: true }); print(); };
  }
  draw();
}
/* Free PDF guides by N. Goalby at chemrevise.org, linked (not copied) from each AQA A-level Chemistry topic. */
const CR = { "al-atomic": [["1.1 Atomic structure", "2026/02/1.1-revision-guide-atomic-structure-aqa"]], "al-amount": [["1.2 Calculations", "2023/10/1.2-revision-guide-calculations-aqa"]], "al-bonding": [["1.3 Bonding", "2025/02/1.3-revision-guide-bonding-aqa"]],
  "al-energetics": [["1.4 Energetics", "2025/10/1.4-revision-guide-energetics-aqa"]], "al-kinetics": [["1.5 Reaction kinetics", "2023/02/1.5-revision-guide-reaction-kinetics-aqa"], ["1.9 Rate equations", "2023/10/1.9-revision-guide-rate-equations-aqa"]],
  "al-equilibria": [["1.6 Equilibria", "2025/10/1.6-revision-guide-equilibria-aqa"], ["1.10 Equilibrium constant Kp", "2023/10/1.10-revision-guide-equilibrium-constant-kp-aqa"]], "al-redox": [["1.7 Redox", "2018/11/1-7-revision-guide-redox-aqa"], ["1.11 Electrode potentials", "2026/02/1.11-revision-guide-electrode-potentials-aqa"]],
  "al-thermo": [["1.8 Thermodynamics", "2026/02/1.8-revision-guide-thermodynamics-aqa"]], "al-acids": [["1.12 Acid–base equilibria", "2022/01/1.12-revision-guide-acid-base-equilibria-aqa"]],
  "al-periodicity": [["2.1 Periodicity", "2019/12/2.1-revision-guide-periodicity-aqa"], ["2.4 Period 3", "2026/02/2.4-revision-guide-period-3-aqa"]], "al-group2": [["2.2 Group 2", "2025/10/2.2-revision-guide-group-2-aqa"]], "al-group7": [["2.3 Halogens", "2022/01/2.3-revision-guide-halogens-aqa"]],
  "al-transition": [["2.5 Transition metals", "2026/01/2.5-revision-guide-transition-metals-aqa-2"], ["2.6 Reactions of aqueous ions", "2025/10/2.6-revision-guide-reactions-of-aqueous-ions-aqa"]],
  "al-organic-basics": [["3.1 Introduction to organic", "2025/10/3.1-revision-guide-introduction-organic-aqa"], ["3.7 Naming and isomerism", "2024/10/3.7-revision-guide-naming-and-isomerism"]], "al-alkanes": [["3.2 Alkanes", "2026/02/3.2-revision-guide-alkanes-aqa"], ["3.3 Halogenoalkanes", "2026/02/3.3-revision-guide-halogenoalkanes-aqa"]],
  "al-alkenes": [["3.4 Alkenes", "2026/02/3.4-revision-guide-alkenes-aqa"]], "al-alcohols": [["3.5 Alcohols", "2026/01/3.5-revision-guide-alcohols-aqa"], ["3.8 Aldehydes and ketones", "2024/10/3.8-revision-guide-aldehydes-and-ketones-aqa"]], "al-acids-esters": [["3.9 Carboxylic acids and derivatives", "2024/01/3.9-revision-guide-carboxylic-acids-and-derivatives-aqa"]],
  "al-aromatic": [["3.10 Arenes", "2023/10/3.10-revision-guide-arene-chemistry-aqa"]], "al-nitrogen": [["3.11 Amines", "2026/02/3.11-revision-guide-amines-aqa-1"], ["3.12 Polymers", "2026/01/3.12-revision-guide-polymers-aqa"], ["3.13 Amino acids, proteins and DNA", "2023/05/3.13-revision-guide-amino-acids-proteins-and-dna-aqa"]],
  "al-analysis": [["3.6 Organic analysis", "2025/10/3.6-revision-guide-organic-analysis-aqa"], ["3.15 NMR", "2023/10/3.15-revision-guide-nmr"], ["3.16 Chromatography", "2019/12/3.16-revision-guide-chromatography-aqa"]], "al-synthesis": [["3.14 Organic synthesis", "2024/10/3.14-revision-guide-organic-synthesis-aqa"], ["Mechanisms summary", "2024/10/aqa-mechanisms-a-level-summary"]],
  "al-chem-practicals": [["Practical guide", "2026/02/practical-guide-aqa"]] };
const reading = (s, l, id) => { const r = s === "chemistry" && l === "alevel" && CR[id]; if (!r || !["all", "aqa"].includes(T.getBoard(s, l))) return "";
  return `<p class="reading"><b>Chemrevise notes for this topic (AQA):</b> ${r.map(([n, u]) => `<a href="https://chemrevise.org/wp-content/uploads/${u}.pdf" target="_blank" rel="noopener">${esc(n)} (PDF)</a>`).join(", ")}</p>`; };
window.FULL = { get, mount, questions, reading };
})();
