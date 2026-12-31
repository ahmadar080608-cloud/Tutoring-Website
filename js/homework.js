/* Homework: what each item asks for, where it links, and how far the student has got.
   Progress is worked out from the student's own record (lessons finished, answers logged,
   flashcards reviewed, tests taken since the homework was set), so nobody has to tick boxes. */
(function(){
const KINDS = {
  lesson:    { name: "Do the lesson",            unit: "",          needN: false },
  questions: { name: "Answer exam questions",       unit: "questions", needN: true, def: 10 },
  cards:     { name: "Review flashcards",        unit: "cards",     needN: true, def: 20 },
  test:      { name: "Take a 10-question test",  unit: "",          needN: false },
  paper:     { name: "Do a full exam paper",     unit: "",          needN: false }      // whole course, so no topic
};
function rec(sid, k, d){ try{ const v = localStorage.getItem("th:" + sid + ":" + k); return v === null ? d : JSON.parse(v); }catch(e){ return d; } }
function topicName(it){ if (it.kind === "paper") return "topics from the whole course"; const t = TH.findTopic(it.s, it.l, it.t); return t ? t.t : it.t; }
function label(it){
  const k = KINDS[it.kind] || KINDS.lesson, sub = TH.S[it.s] ? TH.S[it.s].name + " " + TH.LEVELS[it.l] : "";
  return { what: k.needN ? `${it.kind === "cards" ? "Review" : "Answer"} ${it.n} ${k.unit}` : k.name, topic: topicName(it), sub };
}
function link(it){
  if (it.kind === "lesson") return TH.url(it.s, it.l, it.t, "lesson");
  if (it.kind === "questions") return TH.url(it.s, it.l, it.t, "practise");
  if (it.kind === "cards") return TH.url(it.s, it.l, it.t, "cards");
  if (it.kind === "paper") return `exams.html?mode=full&s=${it.s}&l=${it.l}`;
  return `exams.html?mode=mini&s=${it.s}&l=${it.l}&t=${it.t}`;
}
function progress(it, sid, since){
  since = new Date(since).getTime();
  if (it.kind === "lesson"){ const d = rec(sid, `lessonDone:${it.s}:${it.l}:${it.t}`, 0); return { done: d >= since, text: d >= since ? "Finished" : "Not finished" }; }
  if (it.kind === "questions"){
    const a = rec(sid, "log", []).filter(x => x.k === `${it.s}:${it.l}:${it.t}` && x.ts >= since);
    const ok = a.reduce((n, x) => n + x.ok, 0);
    return { done: a.length >= it.n, n: a.length, text: `${Math.min(a.length, it.n)} of ${it.n}` + (a.length ? ` · ${Math.round(100 * ok / a.length)}% right` : "") };
  }
  if (it.kind === "cards"){
    const pre = `b:${it.s}:${it.l}:${it.t}:`, sr = rec(sid, "sr", {});
    const n = Object.entries(sr).filter(([id, c]) => id.startsWith(pre) && (c.last || 0) >= since).length;
    return { done: n >= it.n, n, text: `${Math.min(n, it.n)} of ${it.n}` };
  }
  if (it.kind === "paper"){
    const p = rec(sid, "exams", []).filter(r => r.type === "Full exam" && r.s === it.s && r.l === it.l && new Date(r.date).getTime() >= since);
    return { done: !!p.length, text: p.length ? `Done · best ${Math.max(...p.map(r => r.pct))}%` : "Not taken" };
  }
  const ex = rec(sid, "exams", []).filter(r => r.s === it.s && r.l === it.l && new Date(r.date).getTime() >= since && r.topics && r.topics[it.t]);
  const best = ex.length ? Math.max(...ex.map(r => r.pct)) : null;
  return { done: !!ex.length, text: ex.length ? `Done · best ${best}%` : "Not taken" };
}
function summary(hw, sid){
  const ps = (hw.items || []).map(it => progress(it, sid, hw.created_at));
  return { ps, done: ps.filter(p => p.done).length, total: ps.length };
}
const due = d => { if (!d) return ""; const days = Math.round((new Date(d + "T23:59") - Date.now()) / 864e5);
  const s = new Date(d + "T12:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  return days < 0 ? `was due ${s}` : days === 0 ? "due today" : days === 1 ? "due tomorrow" : `due ${s}`; };
window.HW = { KINDS, label, link, progress, summary, due };
})();
