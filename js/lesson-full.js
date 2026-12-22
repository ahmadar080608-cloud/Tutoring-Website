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
        <p class="fl-spec">${esc(boardName)} ${esc(L.code)} · ${esc(L.unit)} · spec ${esc(p.ref)}${p.triple ? " · <b>separate Physics only</b>" : ""}</p>
        ${mine !== "all" && mine !== L.board ? `<p class="muted small">This lesson was written for ${esc(boardName)}. Most of it is the same for your board, but check your own specification for differences.</p>` : ""}
        <h2>${esc(p.t)}</h2>
        <p class="label">By the end you should be able to</p><ul class="points">${p.goals.map(g => `<li>${fmt(g)}</li>`).join("")}</ul>
        <h3>The explanation</h3>${p.body.map(block).join("")}
        ${p.an ? `<div class="tutor-note"><span class="hand">Think of it like this</span>${fmt(p.an)}</div>` : ""}
        <h3>Worked example</h3><p class="fl-q">${fmt(p.eg.q)}</p>
        <ol class="fl-steps">${p.eg.steps.map(([a, w], i) => `<li ${i ? "hidden" : ""}><b>${fmt(a)}</b><span>${fmt(w)}</span></li>`).join("")}</ol>${p.eg.steps.length > 1 ? `<button class="btn ghost small" id="flstep">Show the next step</button>` : ""}
        <h3>Your turn</h3><p class="fl-q">${fmt(p.tryit.q)}</p><textarea class="notes" rows="3" placeholder="Have a go here or on paper first" aria-label="Your working"></textarea>
        <details class="fl-ans"><summary>Show the answer</summary><p>${fmt(p.tryit.a)}</p></details>
        <div class="mist-block"><h3 class="hand">Mistakes to watch for</h3><ul class="points">${p.mis.map(m => `<li>${fmt(m)}</li>`).join("")}</ul></div>
        <div class="row-between fl-ph"><h3>Practice: ${qs.length} questions, ${total} marks</h3><button class="more" id="flprint">Print as a worksheet</button></div>
        <p class="muted small" id="flscore">Your answers count towards this topic's progress.</p>
        <div id="flqs">${qs.map((q, i) => `<div class="question" data-i="${i}">${questionHTML(q, i, { name: "fl" + at + "_" + i })}<div class="qactions"><button class="btn small" data-check>Check</button><span class="verdict"></span></div><div class="ms" hidden><b>Mark scheme:</b> ${fmt(msText(q))}</div></div>`).join("")}</div>
        <div class="ls-nav">${at ? `<button class="btn ghost" data-go="${at - 1}">← ${esc(L.parts[at - 1].t)}</button>` : "<span></span>"}<button class="btn" id="flnext">${at + 1 < L.parts.length ? `Finished. Next: ${esc(L.parts[at + 1].t)} →` : "Finish this topic"}</button></div>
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
window.FULL = { get, mount, questions };
})();
