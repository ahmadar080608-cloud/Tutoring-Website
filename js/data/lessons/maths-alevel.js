/* A-level Maths lessons, in the Edexcel (9MA0) chapter order. Coverage was checked against the Bicen Maths lesson booklets; the wording and the questions are our own.
   ML("P1.2a", topic, {t, goals, body, an, eg, tryit, mis, qs}). P1/P2 pure, S1/S2 statistics, M1/M2 mechanics: the number is the book's year, then the chapter.
   Each lesson files itself under its topic and adds its own row to the Edexcel list on the subject page, so the two can't drift apart.
   Question formats are the same as in maths-gcse.js. */
(function(){
const L = window.LESSONS = window.LESSONS || {}, A = ((L.maths = L.maths || {}).alevel = L.maths.alevel || {}), NAME = { P: "Pure", S: "Statistics", M: "Mechanics" };
const lay = ((window.LAYOUTS || {}).maths || {}).alevel, rows = {}, end = ["Exam practice", "Past-paper practice", [["Mixed past-paper questions", "al-maths-papers"]]]; if (lay) lay.edexcel = [end];
/* minus signs worked out by the page come out as hyphens: show a proper minus (typed answers are left alone) */
const neat = o => typeof o === "string" ? (o.includes("[[mf:") ? o : o.replace(/(^|[\s(=±{])-(?=\d)/g, "$1−")) : Array.isArray(o) ? o.map((x, i) => o[0] === "a" && i === 4 ? x : neat(x)) : o && typeof o === "object" ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, neat(v)])) : o;
window.ML = (id, topic, o) => {
  const T = A[topic] = A[topic] || { board: "edexcel", code: "9MA0", national: true, parts: [] }, [, s, y, ch] = /^([PSM])(\d)\.(\d+)/.exec(id), k = s + y;
  T.parts.push({ id, ref: `${NAME[s]} Year ${y}, Chapter ${ch}`, ...neat(o) });
  if (lay){ if (!rows[k]) lay.edexcel.splice(-1, 0, [NAME[s], `${NAME[s]} Year ${y}`, rows[k] = []]); rows[k].push([`${id} ${o.t}`, topic]); }
};
/* What the exam papers add to a lesson: MLX(id, {body, eg2, mis, qs}). It goes under "In the exam", just above the lesson's key point. */
window.MLX = (id, o) => { o = neat(o); for (const T of Object.values(A)) for (const p of T.parts) if (p.id === id){
  if (o.body){ const k = p.body.at(-1) && p.body.at(-1).key ? 1 : 0; p.body.splice(p.body.length - k, 0, { h: "In the exam" }, ...o.body); }
  if (o.eg2) p.eg2 = o.eg2; if (o.mis) p.mis = [...p.mis, ...o.mis]; if (o.qs) p.qs = [...p.qs, ...o.qs]; return; }
  throw new Error("MLX: no lesson " + id); };
})();
