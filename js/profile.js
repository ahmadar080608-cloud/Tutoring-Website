/* "About <student>": the questions a tutor fills in for each student.
   Shared answers are saved in the student's own record ("profile") and set up their site:
   their courses, exam boards, tier, exam date and weekly goal, plus target grades and focus topics.
   Private answers are for the tutor only: in the cloud they sit in tutor_notes.answers (row-level
   security keeps them from the student); without accounts they stay in this browser. */
(function(){
const { S, ORDER, LEVELS, $, $$, esc, topicsFor, findTopic } = TH;
const CL = window.CLOUD || {};

const YEARS = ["Year 7","Year 8","Year 9","Year 10","Year 11","Year 12","Year 13","Resitting","Adult learner"];
const GCSE_GRADES = ["9","8","7","6","5","4","3","2","1","U"], AL_GRADES = ["A*","A","B","C","D","E","U"];
const PRIVATE = [
  ["lessonTime", "Lesson day and time", "text", "e.g. Tuesdays 5–6pm, online"],
  ["parent", "Parent or guardian, and how to reach them", "text", "e.g. Mrs Patel, prefers WhatsApp"],
  ["hard", "What do they find hard?", "area", "Topics, skills, exam technique…"],
  ["works", "What works well in lessons?", "area", "e.g. needs a worked example first; likes being quizzed"],
  ["needs", "Access arrangements or learning needs", "text", "e.g. 25% extra time, dyslexia, uses a reader"],
  ["confidence", "Confidence in the subject", "select", ["", "Anxious", "Unsure", "Fairly confident", "Confident"]],
  ["interests", "Interests (to use in examples)", "text", "e.g. football, Minecraft, cooking"],
  ["started", "Started tutoring", "date"]
];

/* ----- reading and saving ----- */
const rec = (sid, k, d) => { try { const v = localStorage.getItem("th:" + sid + ":" + k); return v === null ? d : JSON.parse(v); } catch(e){ return d; } };
const shared = sid => rec(sid, "profile", null);
const customQs = () => TH.raw.get((CL.me ? CL.me.id + ":" : "") + "intakeQs", []);
const setCustomQs = qs => TH.raw.set((CL.me ? CL.me.id + ":" : "") + "intakeQs", qs);
async function getPrivate(sid){
  if (CL.me){ const n = await CL.getNote(sid); return (n && n.answers) || {}; }
  return TH.raw.get("private:" + sid, {});
}
async function savePrivate(sid, a){
  if (CL.me) return CL.saveAnswers(sid, a);
  TH.raw.set("private:" + sid, a);
}
/* Write the shared answers into the student's record, and set the site up from them. */
function applyShared(sid, p){
  const put = (k, v) => TH.raw.set(sid + ":" + k, v);
  p.updated = Date.now(); put("profile", p);
  if (p.courses && p.courses.length){
    put("courses", p.courses.map(c => ({ s: c.s, l: c.l })));
    p.courses.forEach(c => { if (c.board) put(`board:${c.s}:${c.l}`, c.board); if (c.tier) put(`tier:${c.s}:${c.l}`, c.tier); });
  }
  if (p.examDate) put("examDate", p.examDate);
  if (p.perWeek) put("weekGoal", +p.perWeek);
}
const filled = p => !!(p && (p.year || (p.courses && p.courses.length) || p.goal));

/* Short line for lists: "Year 11 · Maths GCSE (AQA, Higher) 5→7 · Chemistry …" */
function oneLine(p){
  if (!p) return "";
  const cs = (p.courses || []).map(c => { const sub = S[c.s]; if (!sub) return "";
    const b = sub.levels[c.l] && sub.levels[c.l].boards.find(x => x.id === c.board);
    const bits = [b && (b.short || b.name), c.tier === "h" ? "Higher" : c.tier === "f" ? "Foundation" : ""].filter(Boolean).join(", ");
    return `${sub.name} ${LEVELS[c.l]}${bits ? ` (${bits})` : ""}${c.current && c.target ? ` ${c.current}→${c.target}` : c.target ? `, target ${c.target}` : c.current ? `, working at ${c.current}` : ""}`; }).filter(Boolean);
  return [p.year, ...cs].filter(Boolean).join(" · ");
}
const courseOf = (p, s, l) => p && (p.courses || []).find(c => c.s === s && c.l === l);

/* ----- the form ----- */
async function form(box, sid, name, opts = {}){
  const first = esc(name.split(" ")[0]);
  const p = Object.assign({ year: "", courses: [], examDate: "", perWeek: 4, goal: "", focus: [] }, shared(sid) || {});
  box.innerHTML = `<p class="muted">Loading…</p>`;
  let priv = {};
  try { priv = await getPrivate(sid); } catch(e){ priv = {}; }
  const courseRow = (c = {}) => {
    const opts2 = ORDER.flatMap(s => Object.keys(S[s].levels).map(l => `<option value="${s}:${l}" ${c.s === s && c.l === l ? "selected" : ""}>${S[s].name} ${LEVELS[l]}</option>`)).join("");
    return `<div class="pc-row" data-course><label>Course<select class="sel" data-cs>${opts2}</select></label>
      <label>Exam board<select class="sel" data-cb></select></label>
      <label data-tierwrap>Tier<select class="sel" data-ct><option value="">Not sure yet</option><option value="h">Higher</option><option value="f">Foundation</option></select></label>
      <label>Working at<select class="sel" data-cc></select></label>
      <label>Target<select class="sel" data-cg></select></label>
      <button type="button" class="btn ghost small" data-crm aria-label="Remove course">✕</button></div>`;
  };
  const q = (k, label, type, ph, val) => {
    val = val == null ? "" : val;
    const inp = type === "area" ? `<textarea data-q="${k}" rows="2" class="notes" placeholder="${esc(ph || "")}">${esc(val)}</textarea>`
      : type === "select" ? `<select data-q="${k}" class="sel">${ph.map(o => `<option ${o === val ? "selected" : ""}>${esc(o)}</option>`).join("")}</select>`
      : `<input data-q="${k}" type="${type === "date" ? "date" : "text"}" value="${esc(val)}" placeholder="${esc(ph || "")}">`;
    return `<label class="pq"><span>${esc(label)}</span>${inp}</label>`;
  };
  const cqs = customQs();
  box.innerHTML = `<form id="pform" class="pform">
    <section class="psec"><h3>Shared with ${first}</h3>
      <p class="muted small">This sets up ${first}'s site: their courses, exam boards, tier, exam countdown and weekly goal. ${first} can see these answers.</p>
      <div class="pgrid">
        <label class="pq"><span>School year</span><select class="sel" name="year"><option value="">Choose…</option>${YEARS.map(y => `<option ${y === p.year ? "selected" : ""}>${y}</option>`).join("")}</select></label>
        <label class="pq"><span>Date of their first exam</span><input type="date" name="examDate" value="${esc(p.examDate || "")}"></label>
        <label class="pq"><span>Days a week to practise (their goal)</span><select class="sel" name="perWeek">${[1,2,3,4,5,6,7].map(n => `<option ${+p.perWeek === n ? "selected" : ""}>${n}</option>`).join("")}</select></label>
      </div>
      <div class="pq"><span>What they study with you</span><div id="pcourses">${(p.courses.length ? p.courses : [{}]).map(courseRow).join("")}</div>
        <button type="button" class="more" id="paddc">+ Add a course</button></div>
      <label class="pq"><span>What do they want from tutoring? (in their words if you can)</span><textarea name="goal" rows="2" class="notes" placeholder="e.g. Get a 7 in maths so I can take A-level chemistry">${esc(p.goal || "")}</textarea></label>
      <div class="pq"><span>Topics to focus on</span><p class="muted small" style="margin:0">These show on ${first}'s home page and come up more in their Do Now quizzes.</p>
        <div class="chips" id="pfocus"></div>
        <div class="row2" style="gap:8px;flex-wrap:wrap"><select class="sel" id="pfsel" style="max-width:420px"></select><button type="button" class="btn ghost small" id="pfadd">Add</button></div></div>
    </section>
    <section class="psec private"><h3>Only you see these</h3>
      <p class="muted small">${CL.me ? `Saved to your account and never shown to ${first}.` : "Saved in this browser only."}</p>
      <div class="pgrid">${PRIVATE.map(([k, l, t, ph]) => q(k, l, t, ph, priv[k])).join("")}</div>
      <div id="pcustom">${cqs.map(c => `<div class="pcq">${q("c_" + c.id, c.q, "text", "", (priv.custom || {})[c.id])}<button type="button" class="more" data-cqrm="${c.id}" title="Remove this question for all students">Remove question</button></div>`).join("")}</div>
      <div class="row2" style="gap:8px;margin-top:6px"><input id="pcqnew" placeholder="Add your own question, e.g. Which school do they go to?" style="flex:1;min-width:0"><button type="button" class="btn ghost small" id="pcqadd">Add question</button></div>
      <p class="muted small">Questions you add here appear for all your students.</p>
    </section>
    <p class="row2" style="gap:12px"><button class="btn">Save ${first}'s profile</button><span class="form-msg" id="pmsg"></span></p>
  </form>`;
  const F = $("#pform", box);
  // courses
  const wireCourse = row => {
    const cs = $("[data-cs]", row), cb = $("[data-cb]", row), ct = $("[data-ct]", row), cc = $("[data-cc]", row), cg = $("[data-cg]", row);
    const init = (p.courses || []).find(c => row.dataset.init === c.s + ":" + c.l) || {};
    const fill = (keep) => { const [s, l] = cs.value.split(":"); const lv = S[s].levels[l];
      cb.innerHTML = `<option value="all">Not sure / all</option>` + lv.boards.map(b => `<option value="${b.id}">${esc(b.name)}</option>`).join("");
      const G = l === "gcse" ? GCSE_GRADES : AL_GRADES;
      [cc, cg].forEach(x => x.innerHTML = `<option value="">–</option>` + G.map(g => `<option>${g}</option>`).join(""));
      $("[data-tierwrap]", row).style.visibility = l === "gcse" ? "" : "hidden";
      if (l !== "gcse") ct.value = "";
      if (keep){ cb.value = keep.board || TH.raw.get(`${sid}:board:${s}:${l}`, "all"); ct.value = keep.tier || ""; cc.value = keep.current || ""; cg.value = keep.target || ""; }
      refreshFocus(); };
    cs.onchange = () => fill(); $("[data-crm]", row).onclick = () => { if ($$("[data-course]", F).length > 1){ row.remove(); refreshFocus(); } };
    fill(init);
  };
  $$("[data-course]", F).forEach((r, i) => { const c = p.courses[i]; if (c) r.dataset.init = c.s + ":" + c.l; });
  // focus topics
  let focus = (p.focus || []).slice();
  const readCourses = () => $$("[data-course]", F).map(r => { const [s, l] = $("[data-cs]", r).value.split(":");
    return { s, l, board: $("[data-cb]", r).value, tier: $("[data-ct]", r).value, current: $("[data-cc]", r).value, target: $("[data-cg]", r).value }; });
  function refreshFocus(){
    const sel = $("#pfsel", F); if (!sel) return; const cs = readCourses();
    sel.innerHTML = cs.map(c => `<optgroup label="${S[c.s].name} ${LEVELS[c.l]}">${topicsFor(c.s, c.l, c.board || "all").map(t => `<option value="${c.s}:${c.l}:${t.id}">${esc(t.t)}</option>`).join("")}</optgroup>`).join("");
    $("#pfocus", F).innerHTML = focus.map((f, i) => { const t = findTopic(f.s, f.l, f.t); return t ? `<span class="chip">${esc(t.t)} <small class="muted">${S[f.s].name}</small><button type="button" data-frm="${i}" aria-label="Remove">✕</button></span>` : ""; }).join("") || `<span class="muted small">None yet.</span>`;
    $$("[data-frm]", F).forEach(b => b.onclick = () => { focus.splice(+b.dataset.frm, 1); refreshFocus(); });
  }
  $$("[data-course]", F).forEach(wireCourse);
  $("#paddc", F).onclick = () => { $("#pcourses", F).insertAdjacentHTML("beforeend", courseRow()); const rows = $$("[data-course]", F); wireCourse(rows[rows.length - 1]); };
  $("#pfadd", F).onclick = () => { const v = $("#pfsel", F).value; if (!v) return; const [s, l, t] = v.split(":"); if (!focus.some(f => f.s === s && f.l === l && f.t === t)) focus.push({ s, l, t }); refreshFocus(); };
  refreshFocus();
  // custom questions
  // Adding or removing a question changes the page in place, so nothing typed so far is lost.
  const wireRm = b => b.onclick = () => { if (!confirm("Remove this question for all your students? Answers already given are kept but hidden.")) return; setCustomQs(customQs().filter(c => c.id !== b.dataset.cqrm)); b.closest(".pcq").remove(); };
  $("#pcqadd", F).onclick = () => { const inp = $("#pcqnew", F), v = inp.value.trim(); if (!v) return; const c = { id: "q" + Date.now().toString(36), q: v.slice(0, 120) };
    setCustomQs([...customQs(), c]); $("#pcustom", F).insertAdjacentHTML("beforeend", `<div class="pcq">${q("c_" + c.id, c.q, "text", "", "")}<button type="button" class="more" data-cqrm="${c.id}" title="Remove this question for all students">Remove question</button></div>`);
    wireRm($(`[data-cqrm="${c.id}"]`, F)); inp.value = ""; $(`[data-q="c_${c.id}"]`, F).focus(); };
  $("#pcqnew", F).onkeydown = e => { if (e.key === "Enter"){ e.preventDefault(); $("#pcqadd", F).click(); } };
  $$("[data-cqrm]", F).forEach(wireRm);
  // save
  F.onsubmit = async e => {
    e.preventDefault(); const msg = $("#pmsg", F); msg.textContent = "Saving…"; msg.className = "form-msg";
    const courses = readCourses().filter((c, i, a) => a.findIndex(x => x.s === c.s && x.l === c.l) === i);
    const sh = { year: F.year.value, examDate: F.examDate.value, perWeek: +F.perWeek.value, goal: F.goal.value.trim(), courses, focus };
    const pv = {}; PRIVATE.forEach(([k]) => { const el = $(`[data-q="${k}"]`, F); pv[k] = el.value.trim(); });
    pv.custom = Object.assign({}, priv.custom || {}); customQs().forEach(c => { const el = $(`[data-q="c_${c.id}"]`, F); if (el) pv.custom[c.id] = el.value.trim(); });
    try { applyShared(sid, sh); await savePrivate(sid, pv); if (CL.flush) await CL.flush();
      msg.textContent = `Saved. ${first}'s site is set up to match.`; msg.className = "form-msg good"; opts.onSave && opts.onSave(sh);
    } catch(err){ msg.textContent = "Not saved: " + err.message; msg.className = "form-msg bad"; }
  };
}
window.PROFILE = { form, shared, oneLine, filled, courseOf, getPrivate, PRIVATE };
})();
