/* Students: profiles, dashboard (progress, confidence, exam history, weak topics, notes), export/import */
(function(){
const {S,ORDER,LEVELS,$,$$,esc,raw,store,students,cur,topicsFor,isDone,conf,url,header}=TH;
header("students");
const CL=window.CLOUD||{};
if(CL.me&&CL.me.role==="student"){location.href="homework.html";return;}
function render(){const list=students(),c=cur();
  const levels=[];ORDER.forEach(s=>Object.keys(S[s].levels).forEach(l=>{const ts=topicsFor(s,l);const done=ts.filter(t=>isDone(s,l,t.id)).length;const rag={r:0,a:0,g:0};ts.forEach(t=>{const v=conf(s,l,t.id);if(v)rag[v]++;});if(done||rag.r+rag.a+rag.g)levels.push({s,l,ts:ts.length,done,rag});}));
  const ex=store.get("exams",[]);
  const agg={};ex.forEach(r=>Object.entries(r.topics||{}).forEach(([t,[g,m]])=>{const k=r.s+":"+r.l+":"+t;agg[k]=agg[k]||{s:r.s,l:r.l,t,g:0,m:0};agg[k].g+=g;agg[k].m+=m;}));
  const prac=store.get("practice",{});Object.entries(prac).forEach(([k,[g,m]])=>{const [s,l,t]=k.split(":");agg[k]=agg[k]||{s,l,t,g:0,m:0};agg[k].g+=g;agg[k].m+=m;});
  const weak=Object.values(agg).filter(x=>x.m>=2).map(x=>({...x,pct:Math.round(100*x.g/x.m)})).sort((a,b)=>a.pct-b.pct).slice(0,10);
  const reds=[];ORDER.forEach(s=>Object.keys(S[s].levels).forEach(l=>topicsFor(s,l).forEach(t=>{if(conf(s,l,t.id)==="r")reds.push({s,l,t});})));
  const notes=[];try{Object.keys(localStorage).filter(k=>k.startsWith(`th:${c.id}:notes:`)).forEach(k=>{const [, , ,s,l,t]=k.split(":");const v=JSON.parse(localStorage.getItem(k));const tp=topicsFor(s,l).find(x=>x.id===t);if(v&&tp)notes.push({s,l,t:tp,v});});}catch(e){}
  const tname=(s,l,id)=>{const t=topicsFor(s,l).find(x=>x.id===id);return t?t.t:id;};
  const chart=ex.slice(0,20).reverse();
  const dash=`    <h2 class="section-title">Dashboard: ${esc(c.name)}</h2>
    <div class="grid two">
      <div class="block"><h2>Progress</h2>${levels.length?levels.map(x=>`<div class="bar-row"><a href="${url(x.s,x.l)}">${S[x.s].icon} ${S[x.s].name} ${LEVELS[x.l]}</a><div class="hbar"><span style="width:${100*x.done/x.ts}%"></span></div><span class="small">${x.done}/${x.ts}</span></div><div class="small muted" style="margin:-4px 0 8px 2px">${x.rag.r} · ${x.rag.a} · ${x.rag.g}</div>`).join(""):`<p class="muted">Nothing yet. Open a topic and press <b>Mark as taught</b>, or rate their confidence.</p>`}</div>
      <div class="block"><h2>Mastery ladder</h2><p class="muted small">Mastered = high accuracy on two different days. <a href="review.html?tab=plan">See what's due for review →</a></p>${(TH.ORDER.flatMap(s=>Object.keys(S[s].levels).map(l=>[s,l]))).map(([s,l])=>{const g=LEARN.ladder(s,l);return g.cnt.slice(1).some(Boolean)?`<div class="lad-row"><span>${S[s].name} ${LEVELS[l]}</span>${g.html}<small class="muted">${g.cnt[4]} / ${g.total}</small></div>`:"";}).join("")||`<p class="muted">No answers recorded yet.</p>`}</div>
      <div class="block"><h2>Confidence vs accuracy</h2>${LEARN.calibration()}</div>
      <div class="block"><h2>Exam scores</h2>${chart.length?`<div class="spark">${chart.map(r=>`<div class="sb" title="${new Date(r.date).toLocaleDateString("en-GB")} · ${r.type} · ${S[r.s]?.name||""}: ${r.pct}%"><span style="height:${Math.max(3,r.pct)}%;background:${r.pct>=70?"var(--ok)":r.pct>=40?"var(--amber)":"var(--coral)"}"></span><i>${r.pct}</i></div>`).join("")}</div><p class="muted small">Last ${chart.length} tests, oldest first. <a href="exams.html?mode=history">Full history →</a></p>`:`<p class="muted">No tests yet. <a href="exams.html?mode=mini">Try a mini test</a>.</p>`}</div>
      <div class="block"><h2>Weakest topics (from tests &amp; practice)</h2>${weak.length?weak.map(w=>`<div class="bar-row"><a href="${url(w.s,w.l,w.t)}">${esc(tname(w.s,w.l,w.t))}</a><div class="hbar"><span style="width:${w.pct}%;background:${w.pct>=70?"var(--ok)":w.pct>=40?"var(--amber)":"var(--coral)"}"></span></div><span class="small">${w.pct}%</span></div>`).join(""):`<p class="muted">Answer some practice or exam questions to see this.</p>`}</div>
      <div class="block"><h2>Rated "not yet"</h2>${reds.length?`<ul class="points">${reds.map(x=>`<li><a href="${url(x.s,x.l,x.t.id)}">${esc(x.t.t)}</a> <span class="muted small">${S[x.s].name} ${LEVELS[x.l]}</span></li>`).join("")}</ul><a class="btn small" href="exams.html?mode=mini&s=${reds[0].s}&l=${reds[0].l}">Mini test on weak topics</a>`:`<p class="muted">None. Rate topics on each topic page.</p>`}</div>
    </div>
    <div class="block"><h2>Lesson notes</h2>${notes.length?notes.map(n=>`<div class="note"><a href="${url(n.s,n.l,n.t.id,"notes")}"><b>${esc(n.t.t)}</b></a> <span class="muted small">${S[n.s].name} ${LEVELS[n.l]}</span><div class="small">${esc(n.v).replace(/\n/g,"<br>")}</div></div>`).join(""):`<p class="muted">No notes yet. Use the <b>Lesson notes</b> tab on any topic.</p>`}</div>
`;
  if(CL.me&&CL.me.role==="tutor"){TUTOR.render(()=>dash);return;}
  $("#app").innerHTML=`
  <div class="page-head"><div class="wrap"><div class="crumbs"><a href="index.html">Home</a> / ${TH.tutorView()?"My students":"Students"}</div><h1>${TH.tutorView()?"My students":"Students"}</h1><p>${TH.tutorView()?"Pick a student, fill in their profile, and see how they're getting on.":"Each student has their own progress, confidence ratings, flashcard schedule, lesson notes and exam results."}</p></div></div>
  <div class="wrap" style="padding-top:20px">
    <div class="block"><div class="row-between"><h2>Your students</h2><div><button class="btn coral small" id="add">+ Add student</button> <label class="btn ghost small">Import<input type="file" id="imp" accept=".json" hidden></label></div></div>
      <div class="stu-list">${list.map(s=>`<div class="stu ${s.id===c.id?"on":""}"><button data-pick="${s.id}" class="stu-name">${esc(s.name)}${s.id===c.id?" <span class='badge g'>current</span>":""}</button><span><button class="btn ghost small" data-ren="${s.id}">Rename</button> <button class="btn ghost small" data-exp="${s.id}">Export</button> ${list.length>1?`<button class="btn ghost small" data-del="${s.id}">Delete</button>`:""}</span></div>`).join("")}</div>
      <p class="muted small">Data is stored in this browser only. Export a student to back them up, or import the file on another device.${CL.on?` Or <a href="login.html?as=tutor">sign in as a tutor</a> to give each student their own login and keep everything synced.`:""}</p></div>
${TH.tutorView()&&window.PROFILE?`<div class="block" id="about"><h2>About ${esc(c.name)}</h2><div id="aboutBox"></div></div>`:""}
${dash}  </div>`;
  if($("#aboutBox")){PROFILE.form($("#aboutBox"),c.id,c.name);if(location.hash==="#about")setTimeout(()=>$("#about").scrollIntoView(),50);}
  $("#add").onclick=()=>{const n=prompt("Student's name?");if(n&&n.trim()){const id="s"+Date.now();raw.set("students",[...students(),{id,name:n.trim()}]);raw.set("cur",id);location.reload();}};
  $$("[data-pick]").forEach(b=>b.onclick=()=>{raw.set("cur",b.dataset.pick);location.reload();});
  $$("[data-ren]").forEach(b=>b.onclick=()=>{const l=students();const s=l.find(x=>x.id===b.dataset.ren);const n=prompt("New name?",s.name);if(n&&n.trim()){s.name=n.trim();raw.set("students",l);location.reload();}});
  $$("[data-del]").forEach(b=>b.onclick=()=>{const l=students();const s=l.find(x=>x.id===b.dataset.del);if(!confirm(`Delete ${s.name} and all their progress, notes and results? This can't be undone (export first if unsure).`))return;
    Object.keys(localStorage).filter(k=>k.startsWith(`th:${s.id}:`)).forEach(k=>localStorage.removeItem(k));raw.set("students",l.filter(x=>x.id!==s.id));if(raw.get("cur")===s.id)raw.set("cur",l.find(x=>x.id!==s.id).id);location.reload();});
  $$("[data-exp]").forEach(b=>b.onclick=()=>{const s=students().find(x=>x.id===b.dataset.exp);const data={};Object.keys(localStorage).filter(k=>k.startsWith(`th:${s.id}:`)).forEach(k=>data[k.slice(`th:${s.id}:`.length)]=localStorage.getItem(k));
    const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify({tutoringHub:1,name:s.name,data},null,1)],{type:"application/json"}));a.download=`${s.name.replace(/[^\w ]+/g,"")} tutoring data.json`;a.click();});
  $("#imp").onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{try{const j=JSON.parse(t);if(!j.tutoringHub)throw 0;const id="s"+Date.now();Object.entries(j.data).forEach(([k,v])=>localStorage.setItem(`th:${id}:${k}`,v));raw.set("students",[...students(),{id,name:j.name+" (imported)"}]);raw.set("cur",id);location.reload();}catch(_){alert("That file isn't a Veloce export.");}});};
}
render();
})();
