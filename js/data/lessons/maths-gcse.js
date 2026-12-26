/* GCSE Maths lessons, one for each numbered item on the old Maths Genie list (1.1 to 8.11), in our own words with our own questions.
   MG("1.1", {t, ref, mg, pdf, goals, body, an, eg, tryit, mis, qs, no}) files the lesson under the topic that js/data/layouts.js gives for that number.
   ref: the numbering that AQA, Edexcel, OCR and Eduqas all share. mg / pdf: the matching Maths Genie page and question booklet. no: boards that don't examine it.
   qs: ["m",marks,diff,q,right,wrong,wrong,wrong,why] | ["n",marks,diff,q,number,tolerance,working] | ["a",marks,diff,q,typed answer or [answers],working] | ["t",marks,diff,q,mark scheme]
   In any text: {3//4} is a fraction, {^n} a power, [[mf:..]] a diagram made with MD (js/maths-draw.js). */
(function(){
const L = window.LESSONS = window.LESSONS || {}, G = ((L.maths = L.maths || {}).gcse = L.maths.gcse || {}), where = {};
(((window.LAYOUTS || {}).maths || {}).gcse || { default: [] }).default.forEach(([, , ids]) => ids.forEach(([label, topic]) => { where[label.split(" ")[0]] = topic; }));
const key = id => { const [a, b] = id.split("."); return +a * 100 + +b; };
window.MG = (id, o) => { const topic = where[id], g = +id.split(".")[0]; if (!topic) return; const T = G[topic] = G[topic] || { shared: true, board: "all", code: "", parts: [] };
  T.parts.push({ id, grade: g === 8 ? "8/9" : String(g), hi: g > 5, ...o }); T.parts.sort((a, b) => key(a.id) - key(b.id)); };
})();
