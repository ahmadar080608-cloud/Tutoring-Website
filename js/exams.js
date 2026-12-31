/* Exams: topic questions, mini tests, full timed exams (test builder), marking, results history */
(function(){
const {S,ORDER,LEVELS,qs,$,$$,esc,fmt,shuffle,store,cur,topicsFor,findTopic,isDone,conf,getBoard,questionsFor,prepare,mark,msText,questionHTML,url,header}=TH;
header("exams");
let mode=qs.get("mode")||"mini";
const st={s:qs.get("s")||"maths",l:qs.get("l")||"gcse",pick:qs.get("t")?"pick":"all",sel:new Set(qs.get("t")?[qs.get("t")]:[]),tier:store.get(`tier:${qs.get("s")||"maths"}:${qs.get("l")||"gcse"}`,"")||"all",marks:60,mins:0,diff:"mix",n:10,src:"all"};
/* Keep the subject and level to ones this student does. */
const fit=()=>{const ss=TH.mySubjects();if(!ss.includes(st.s))st.s=ss[0];const ls=TH.myLevels(st.s);if(!ls.includes(st.l))st.l=ls[0];};
{const a=st.s+st.l;fit();if(a!==st.s+st.l){st.tier=store.get(`tier:${st.s}:${st.l}`,"")||"all";st.sel.clear();st.pick="all";}}
let paper=null,timer=null,left=0,paused=false;

$("#app").innerHTML=`
<div class="page-head"><div class="wrap"><div class="crumbs"><a href="index.html">Home</a> / Exams</div><h1>Exams &amp; questions</h1>
<p>Topic questions, quick mini tests and timed full exams built from your chosen topics. Maths questions are freshly generated every time. Results are saved for <b>${esc(cur().name)}</b>.</p></div></div>
<div class="wrap" style="padding-top:20px">
  <div class="tabbar big no-print">${[["topic","Topic questions"],["mini","Mini test"],["full","Full exam"],["history","Results"]].map(([k,l])=>`<button data-m="${k}">${l}</button>`).join("")}</div>
  <div id="pane"></div>
</div>`;
$$(".tabbar button").forEach(b=>b.onclick=()=>{if(paper&&!confirm("Leave this exam? Your answers will be lost."))return;stop();paper=null;mode=b.dataset.m;history.replaceState(null,"",`exams.html?mode=${mode}&s=${st.s}&l=${st.l}`);render();});
function stop(){clearInterval(timer);timer=null;}

/* ---------- setup ---------- */
function topicPicker(){const board=getBoard(st.s,st.l);const ts=topicsFor(st.s,st.l,board);
  return `<div class="row2"><label class="mini-label">Subject<select id="es" class="sel">${TH.mySubjects().map(k=>`<option value="${k}" ${k===st.s?"selected":""}>${S[k].icon} ${S[k].name}</option>`).join("")}</select></label>
  <label class="mini-label">Level<select id="el" class="sel">${TH.myLevels(st.s).map(k=>`<option value="${k}" ${k===st.l?"selected":""}>${LEVELS[k]}</option>`).join("")}</select></label></div>
  <p class="muted small">Exam board: <b>${board==="all"?"all boards":esc((S[st.s].levels[st.l].boards.find(b=>b.id===board)||{name:board}).name)}</b> (change it on the <a href="${url(st.s,st.l)}">subject page</a>).</p>
  <div class="seg" id="pk">${[["all","All topics"],["taught","Taught topics"],["weak","Not-yet-confident topics"],["pick","Choose topics"]].map(([k,l])=>`<button data-v="${k}" class="${st.pick===k?"on":""}">${l}</button>`).join("")}</div>
  ${st.pick==="pick"?`<div class="topic-checks">${ts.map(t=>`<label class="chk"><input type="checkbox" value="${t.id}" ${st.sel.has(t.id)?"checked":""}> ${esc(t.t)}</label>`).join("")}</div>`:""}`;}
function bindPicker(){$("#es").onchange=e=>{st.s=e.target.value;fit();st.sel.clear();render();};$("#el").onchange=e=>{st.l=e.target.value;st.sel.clear();render();};
  $$("#pk button").forEach(b=>b.onclick=()=>{st.pick=b.dataset.v;render();});$$(".topic-checks input").forEach(i=>i.onchange=()=>{i.checked?st.sel.add(i.value):st.sel.delete(i.value);});}
function chosenTopics(){let ts=topicsFor(st.s,st.l,getBoard(st.s,st.l));
  if(st.pick==="taught")ts=ts.filter(t=>isDone(st.s,st.l,t.id));if(st.pick==="weak")ts=ts.filter(t=>["r","a"].includes(conf(st.s,st.l,t.id)));if(st.pick==="pick")ts=ts.filter(t=>st.sel.has(t.id));
  if(st.tier!=="all"&&st.s==="maths"&&st.l==="gcse")ts=ts.filter(t=>{if(!t.g)return true;const [lo,hi]=t.g.split("–").map(Number);return st.tier==="f"?lo<=5:hi>=4;});return ts;}

function render(){$$(".tabbar button").forEach(b=>b.classList.toggle("on",b.dataset.m===mode));
  if(mode==="history")return historyPane();
  if(mode==="topic")return topicPane();
  const full=mode==="full";const gm=st.s==="maths"&&st.l==="gcse";
  $("#pane").innerHTML=`<div class="exam-setup"><div class="block">
    <h2>${full?"Build a full exam":"Mini test"}</h2>
    <p class="muted">${full?"Choose topics and length. Questions are ordered easiest to hardest, like a real paper, with a timer and a mark scheme at the end.":"10 quick questions from your chosen topics, about 15 minutes. A good warm-up or end-of-lesson check."}</p>
    ${topicPicker()}
    ${full?`<div class="row3">
      ${gm?`<label class="mini-label">Tier<select id="tier" class="sel"><option value="all">Mixed</option><option value="f" ${st.tier==="f"?"selected":""}>Foundation (grades 1–5)</option><option value="h" ${st.tier==="h"?"selected":""}>Higher (grades 4–9)</option></select></label>`:""}
      <label class="mini-label">Total marks<select id="marks" class="sel">${[30,40,50,60,80,100].map(m=>`<option ${m===st.marks?"selected":""}>${m}</option>`).join("")}</select></label>
      <label class="mini-label">Difficulty<select id="diff" class="sel"><option value="mix">Mixed (exam-style)</option><option value="1">Mostly easy</option><option value="3">Mostly hard</option></select></label>
      <label class="mini-label">Time (minutes, 0 = auto)<input id="mins" type="number" min="0" max="200" value="${st.mins}" class="sel"></label></div>`:
    `<div class="row3"><label class="mini-label">Questions<select id="n" class="sel">${[5,10,15,20].map(n=>`<option ${n===st.n?"selected":""}>${n}</option>`).join("")}</select></label></div>`}
    ${st.l==="alevel"&&TH.myCards&&["biology","chemistry","maths"].includes(st.s)?`<div class="row3"><label class="mini-label">Questions from<select id="src" class="sel"><option value="all">Everything (site + revision cards)</option><option value="cards" ${st.src==="cards"?"selected":""}>Revision cards only (past-paper style, self-marked)</option><option value="site" ${st.src==="site"?"selected":""}>Site questions only (auto-marked)</option></select></label></div>`:""}
    <div class="row-center" style="justify-content:flex-start;margin-top:12px"><button class="btn coral big" id="go">Start ${full?"exam":"mini test"} ▶</button><span class="muted small" id="tc"></span></div>
  </div></div>`;
  bindPicker();
  const upd=()=>{$("#tc").textContent=`${chosenTopics().length} topics selected`;};
  if(full){const t=$("#tier");if(t)t.onchange=e=>{st.tier=e.target.value;upd();};$("#marks").onchange=e=>st.marks=+e.target.value;$("#diff").value=st.diff;$("#diff").onchange=e=>st.diff=e.target.value;$("#mins").oninput=e=>st.mins=+e.target.value||0;}
  else $("#n").onchange=e=>st.n=+e.target.value;
  if($("#src"))$("#src").onchange=e=>st.src=e.target.value;
  $$(".topic-checks input,#pk button").forEach(x=>x.addEventListener("click",()=>setTimeout(upd,0)));upd();
  $("#go").onclick=()=>{const ts=chosenTopics();if(!ts.length){alert("No topics match. Choose some topics first.");return;}build(ts,full);};}

/* ---------- build a paper ---------- */
function build(ts,full){
  const gen=Math.max(4,Math.ceil((full?st.marks/2:st.n)*1.5/ts.length));const pools=ts.map(t=>shuffle(questionsFor(st.s,st.l,t.id,{gen}).map(prepare)).filter(q=>!(st.src==="cards"&&q.src!=="cards")&&!(st.src==="site"&&q.src==="cards")).filter(q=>!(q.hi&&full&&st.tier==="f")).filter(q=>{if(!full||st.diff==="mix")return true;return st.diff==="1"?q.d<=2:q.d>=2;}));
  const items=[];let marks=0,guard=0;const target=full?st.marks:Infinity,count=full?Infinity:st.n;
  const order=shuffle(pools.map((_,i)=>i));let k=0;
  while(items.length<count&&marks<target&&guard++<2000){const i=order[k++%order.length];const q=pools[i].shift();if(!q){if(pools.every(p=>!p.length))break;continue;}
    if(full&&q.src==="check"&&Math.random()<0.5)continue;items.push(q);marks+=q.m;}
  if(full)items.sort((a,b)=>(a.d-b.d)||(a.m-b.m));
  const total=items.reduce((a,q)=>a+q.m,0);
  const mins=full?(st.mins||Math.round(total*(st.l==="gcse"?1.1:1.3))):Math.max(5,Math.round(items.length*1.5));
  paper={full,items,total,mins,s:st.s,l:st.l,started:Date.now(),title:`${S[st.s].name} ${LEVELS[st.l]} ${full?"exam":"mini test"}`};paper.short=full&&total<st.marks*0.9?total:0;left=mins*60;paused=false;sit();}

/* ---------- sit the paper ---------- */
function sit(){const p=paper;const calc=p.s==="maths"&&p.l==="gcse"?"Calculator allowed unless the question says otherwise.":"";
  $("#pane").innerHTML=`<div class="exam-bar no-print"><b>${esc(p.title)}</b><span>${p.items.length} questions · ${p.total} marks</span><span class="timer" id="tm"></span><button class="btn ghost small" id="pause">⏸ Pause</button><button class="btn ghost small" onclick="print()">Print paper</button><button class="btn coral small" id="sub">Finish &amp; mark</button></div>
  <div class="paper"><div class="paper-head"><h2>${esc(p.title)}</h2><div class="muted">Name: <b>${esc(cur().name)}</b> · ${new Date().toLocaleDateString("en-GB")} · Time allowed: ${p.mins} minutes · Total: ${p.total} marks</div><p class="small">Answer all questions. Show your working. ${calc}</p>${p.short?`<p class="small muted no-print">ℹ️ Only ${p.total} marks of questions are available for the topics you chose. Pick more topics for a longer paper.</p>`:""}</div>
  ${p.items.map((q,i)=>`<div class="question paperq" data-k="${i}">${questionHTML(q,i)}<div class="muted small topic-tag">${esc(q.topic)}</div></div>`).join("")}
  <div class="row-center no-print"><button class="btn coral big" id="sub2">Finish &amp; mark ✓</button></div></div>
  <div class="print-only ms-print"><h2>Mark scheme</h2>${p.items.map((q,i)=>`<p><b>${i+1}.</b> [${q.m}] ${fmt(msText(q))}</p>`).join("")}</div>`;
  const tick=()=>{if(paused)return;left--;const m=Math.floor(Math.abs(left)/60),s=Math.abs(left)%60;const el=$("#tm");if(!el)return stop();el.textContent=`${left<0?"+":""}${m}:${String(s).padStart(2,"0")} ${left<0?"over time":"left"}`;el.classList.toggle("late",left<0);el.classList.toggle("warn",left>=0&&left<120);};
  stop();tick();timer=setInterval(tick,1000);
  $("#pause").onclick=()=>{paused=!paused;$("#pause").textContent=paused?"▶ Resume":"⏸ Pause";$(".paper").classList.toggle("blur",paused);};
  $("#sub").onclick=$("#sub2").onclick=()=>{if(confirm("Finish and mark this paper?"))markPaper();};
  scrollTo({top:0});}

/* ---------- marking ---------- */
function markPaper(){stop();const p=paper;const used=Math.round((Date.now()-p.started)/60000);
  p.items.forEach((q,i)=>{const div=$(`.paperq[data-k="${i}"]`);let inp="";if(q.type==="mcq"){const c=$("input:checked",div);inp=c?c.value:"";q.given=c?q.opts[+c.value]:"(no answer)";}else{inp=$(".ansbox",div).value;q.given=inp||"(no answer)";}
    q.got=q.type==="text"?null:(inp===""?0:mark(q,inp));});
  const needSelf=p.items.some(q=>q.got===null);
  $("#pane").innerHTML=`<div class="block"><h2>${needSelf?"Step 2: self-mark the written answers":"Marked"}</h2><p class="muted">Time used: ${used} of ${p.mins} minutes. ${needSelf?"Number and multiple-choice answers are marked automatically. For written answers, compare with the mark scheme and award marks.":""}</p></div>
  ${p.items.map((q,i)=>`<div class="question ${q.got===null?"":q.got?"right":"wrong"}" data-k="${i}">${questionHTML(q,i)}
    <div class="given"><b>Answer given:</b> ${esc(q.given)}</div><div class="ms"><b>Mark scheme:</b> ${fmt(msText(q))}</div>
    <div class="award">${q.got===null?`<label>Marks awarded: <select data-aw="${i}" class="sel">${[...Array(q.m+1)].map((_,k)=>`<option value="${k}">${k}</option>`).join("")}</select> / ${q.m}</label>`:`<b>${q.got} / ${q.m}</b> ${q.got?"✓":"✗"}`}</div></div>`).join("")}
  <div class="row-center"><button class="btn coral big" id="fin">See results →</button></div>`;
  $$(".paperq input,.question input,.question textarea").forEach(x=>x.disabled=true);
  $("#fin").onclick=()=>{$$("[data-aw]").forEach(sel=>p.items[+sel.dataset.aw].got=+sel.value);results(used);};scrollTo({top:0});}

const gradeOf=(pct,l)=>l==="gcse"?(pct>=80?"9":pct>=70?"8":pct>=60?"7":pct>=50?"6":pct>=42?"5":pct>=34?"4":pct>=25?"3":pct>=15?"2":pct>=5?"1":"U"):(pct>=80?"A*":pct>=70?"A":pct>=60?"B":pct>=50?"C":pct>=40?"D":pct>=30?"E":"U");
function results(used){const p=paper;const got=p.items.reduce((a,q)=>a+(q.got||0),0);const pct=Math.round(100*got/p.total);const gr=gradeOf(pct,p.l);
  const by={};p.items.forEach(q=>{by[q.t]=by[q.t]||{t:q.topic,got:0,max:0};by[q.t].got+=q.got||0;by[q.t].max+=q.m;});
  const rows=Object.entries(by).map(([id,v])=>({id,...v,pct:Math.round(100*v.got/v.max)})).sort((a,b)=>a.pct-b.pct);
  const hist=store.get("exams",[]);hist.unshift({date:Date.now(),type:p.full?"Full exam":"Mini test",s:p.s,l:p.l,got,max:p.total,pct,grade:gr,mins:used,topics:Object.fromEntries(rows.map(r=>[r.id,[r.got,r.max]]))});store.set("exams",hist.slice(0,200));TH.track(10+got*5);p.items.forEach(q=>TH.recordAttempt(p.s,p.l,q.t,(q.got||0)>=q.m*0.6,{q}));
  $("#pane").innerHTML=`<div class="result-hero block"><div><div class="muted small">${esc(p.title)} · ${esc(cur().name)}</div><div class="big-score">${got} / ${p.total}</div><div class="muted">${pct}% · ${used} minutes</div></div>
    <div class="grade-badge"><span class="muted small">Rough grade</span><b>${gr}</b></div></div>
  <p class="muted small">The rough grade uses a simple percentage scale. Real grade boundaries change every year and differ by board and tier, so treat it as a guide only.</p>
  <div class="grid two"><div class="block"><h2>Strengths &amp; weaknesses</h2>${rows.map(r=>`<div class="bar-row"><a href="${url(p.s,p.l,r.id)}">${esc(r.t)}</a><div class="hbar"><span style="width:${r.pct}%;background:${r.pct>=70?"var(--ok)":r.pct>=40?"var(--amber)":"var(--coral)"}"></span></div><span class="small">${r.got}/${r.max}</span></div>`).join("")}</div>
  <div class="block"><h2>What next</h2>${rows.filter(r=>r.pct<70).slice(0,5).map(r=>`<p>Revisit <a href="${url(p.s,p.l,r.id)}"><b>${esc(r.t)}</b></a>: <a href="${url(p.s,p.l,r.id,"animate")}">animation</a> · <a href="${url(p.s,p.l,r.id,"practise")}">practise</a> · <a href="flashcards.html?s=${p.s}&l=${p.l}&t=${r.id}">flashcards</a></p>`).join("")||"<p>Excellent: every topic scored 70% or more. Try a harder paper.</p>"}
  <button class="btn" id="rag">Update confidence ratings from these results</button><p class="muted small">Below 40% → not yet, 40–69% → getting there, 70%+ → confident.</p></div></div>
  <div class="row-center"><button class="btn coral" id="again">Try another</button><a class="btn ghost" href="exams.html?mode=history">See all results</a></div>`;
  $("#rag").onclick=()=>{rows.forEach(r=>store.set(`conf:${p.s}:${p.l}:${r.id}`,r.pct>=70?"g":r.pct>=40?"a":"r"));$("#rag").textContent="✓ Ratings updated";};
  $("#again").onclick=()=>{paper=null;render();};paper=null;}

/* ---------- topic questions ---------- */
function topicPane(){const ts=topicsFor(st.s,st.l,getBoard(st.s,st.l));const t=st.sel.size?[...st.sel][0]:ts[0].id;
  $("#pane").innerHTML=`<div class="block"><h2>Topic questions</h2><p class="muted">Pick a topic and difficulty. Each question has a mark scheme; maths ones are new every time you press refresh.</p>
  <div class="row3"><label class="mini-label">Subject<select id="es" class="sel">${TH.mySubjects().map(k=>`<option value="${k}" ${k===st.s?"selected":""}>${S[k].name}</option>`).join("")}</select></label>
  <label class="mini-label">Level<select id="el" class="sel">${TH.myLevels(st.s).map(k=>`<option value="${k}" ${k===st.l?"selected":""}>${LEVELS[k]}</option>`).join("")}</select></label>
  <label class="mini-label">Topic<select id="et" class="sel">${ts.map(x=>`<option value="${x.id}" ${x.id===t?"selected":""}>${esc(x.t)}</option>`).join("")}</select></label>
  <label class="mini-label">Difficulty<select id="ed" class="sel"><option value="">All</option><option value="1">Easy</option><option value="2">Medium</option><option value="3">Hard</option></select></label></div>
  <button class="btn coral" id="refresh">↻ New set</button></div><div id="tq"></div>`;
  $("#es").onchange=e=>{st.s=e.target.value;fit();st.sel.clear();topicPane();};$("#el").onchange=e=>{st.l=e.target.value;st.sel.clear();topicPane();};$("#et").onchange=e=>{st.sel=new Set([e.target.value]);draw();};$("#ed").onchange=draw;$("#refresh").onclick=draw;
  function draw(){const id=$("#et").value,d=$("#ed").value;let items=questionsFor(st.s,st.l,id,{gen:8}).map(prepare);if(d)items=items.filter(q=>q.d==+d);
    $("#tq").innerHTML=items.map((q,k)=>`<div class="question block" data-k="${k}">${questionHTML(q,k)}<div class="qactions"><button class="btn small" data-check>Check</button><button class="btn ghost small" data-ms>Mark scheme</button><span class="verdict"></span></div><div class="ms" hidden><b>Mark scheme:</b> ${fmt(msText(q))}</div></div>`).join("")||`<p class="muted">No questions at this difficulty. Try "All".</p>`;
    $$("#tq .question").forEach(div=>{const q=items[+div.dataset.k];const v=$(".verdict",div);$("[data-ms]",div).onclick=()=>{$(".ms",div).hidden=!$(".ms",div).hidden;};
      $("[data-check]",div).onclick=()=>{let inp;if(q.type==="mcq"){const c=$("input:checked",div);if(!c){v.textContent="Pick an option first.";return;}inp=c.value;}else inp=$(".ansbox",div).value;const m=mark(q,inp);$(".ms",div).hidden=false;
        if(m===null){v.textContent="Compare with the mark scheme.";return;}v.innerHTML=m?`<span class="ok">✓ Correct</span>`:`<span class="bad">✗ Not quite</span>`;div.classList.toggle("right",!!m);div.classList.toggle("wrong",!m);};});}
  draw();}

/* ---------- history ---------- */
function historyPane(){const h=store.get("exams",[]);
  $("#pane").innerHTML=`<div class="block"><h2>Results for ${esc(cur().name)}</h2>${h.length?`<table class="tbl"><thead><tr><th>Date</th><th>Type</th><th>Subject</th><th>Score</th><th>%</th><th>Rough grade</th><th>Time</th></tr></thead><tbody>${h.map(r=>`<tr><td>${new Date(r.date).toLocaleDateString("en-GB")}</td><td>${r.type}</td><td>${S[r.s]?S[r.s].name:r.s} ${LEVELS[r.l]||""}</td><td>${r.got}/${r.max}</td><td><div class="hbar sm"><span style="width:${r.pct}%"></span></div>${r.pct}%</td><td><b>${r.grade}</b></td><td>${r.mins} min</td></tr>`).join("")}</tbody></table>
  <p class="muted small">See topic-by-topic strengths and weaknesses on the <a href="students.html">student dashboard</a>.</p><button class="btn ghost small" id="clr">Clear history</button>`:`<p class="muted">No results yet. Try a <a href="exams.html?mode=mini">mini test</a>.</p>`}</div>`;
  const c=$("#clr");if(c)c.onclick=()=>{if(confirm("Delete all exam results for this student?")){store.set("exams",[]);historyPane();}};}

window.addEventListener("beforeunload",e=>{if(paper){e.preventDefault();e.returnValue="";}});
render();
if(qs.get("t")&&mode==="mini"){setTimeout(()=>$("#go")&&$("#go").click(),0);}
})();
