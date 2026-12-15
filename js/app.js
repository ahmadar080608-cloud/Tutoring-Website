/* Tutoring Hub core: students, storage, questions, flashcard sources, header and the home / subject / topic pages.
   Content: js/data/*.js · Animations: js/anims*.js · Questions: js/q-*.js */
(function(){
const S=window.SUBJECTS||{};
const ORDER=["maths","chemistry","biology","physics"];
const LEVELS={gcse:"GCSE",alevel:"A-level"};
const qs=new URLSearchParams(location.search);
const $=(sel,el=document)=>el.querySelector(sel);
const $$=(sel,el=document)=>[...el.querySelectorAll(sel)];
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmt=s=>esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/`(.+?)`/g,'<code class="mono">$1</code>').replace(/\n/g,"<br>");
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};

/* ---------- storage, namespaced per student ---------- */
const raw={get(k,d){try{const v=localStorage.getItem("th:"+k);return v===null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem("th:"+k,JSON.stringify(v));}catch(e){}},del(k){try{localStorage.removeItem("th:"+k);}catch(e){}}};
function students(){let l=raw.get("students",null);if(!l||!l.length){l=[{id:"s1",name:"My student"}];raw.set("students",l);raw.set("cur","s1");
  try{Object.keys(localStorage).filter(k=>/^th:(done|board):/.test(k)).forEach(k=>{localStorage.setItem("th:s1:"+k.slice(3),localStorage.getItem(k));});}catch(e){}}return l;}
const cur=()=>{const l=students();const c=raw.get("cur",l[0].id);return l.find(s=>s.id===c)||l[0];};
const store={get:(k,d)=>raw.get(cur().id+":"+k,d),set:(k,v)=>raw.set(cur().id+":"+k,v),del:k=>raw.del(cur().id+":"+k)};
const doneKey=(s,l,t)=>`done:${s}:${l}:${t}`;
const isDone=(s,l,t)=>store.get(doneKey(s,l,t),false);
const conf=(s,l,t)=>store.get(`conf:${s}:${l}:${t}`,"");
const getBoard=(s,l)=>store.get(`board:${s}:${l}`,"all");
const setBoard=(s,l,b)=>store.set(`board:${s}:${l}`,b);

/* ---------- content helpers ---------- */
function topicsFor(s,l,board){const lv=S[s]&&S[s].levels[l];if(!lv)return[];const out=[];
  lv.units.forEach(u=>u.topics.forEach(t=>{if(board&&board!=="all"&&t.only&&!t.only.includes(board))return;out.push({...t,unit:u.name});}));return out;}
const findTopic=(s,l,id)=>topicsFor(s,l).find(t=>t.id===id);
const anims=t=>[].concat(t.anim||[]).filter(a=>(window.ANIMS||{})[a]);
const url=(s,l,t,tab)=>t?`topic.html?s=${s}&l=${l}&t=${t}${tab?"&tab="+tab:""}`:`subject.html?s=${s}&l=${l}`;

/* ---------- questions ---------- */
function questionsFor(s,l,t,{gen=3}={}){const topic=findTopic(s,l,t);if(!topic)return[];const out=[];
  const G=((s==="maths"?window.QGEN:(window.QGEN_SCI||{})[s])||{})[t]||[];
  const per=s==="maths"?Math.max(1,Math.ceil(gen/Math.max(1,G.length))):1;
  G.forEach((f,i)=>{for(let k=0;k<per;k++){try{const q=f();q.src="gen";q.fid=i;out.push(q);}catch(e){}}});
  (((window.QBANK||{})[s]||{})[t]||[]).forEach(b=>{const [d,q,right,...rest]=b;const ex=rest.pop();out.push({q,type:"mcq",opts:[right,...rest],ans:0,ms:ex,m:1,d,src:"bank"});});
  if(topic.q)out.push({q:topic.q,type:"text",ms:topic.a,m:2,d:2,src:"check"});
  return out.map(q=>({...q,s,l,t,topic:topic.t}));}
function prepare(q){if(q.type!=="mcq"||q._ready)return q;const idx=shuffle(q.opts.map((_,i)=>i));return{...q,opts:idx.map(i=>q.opts[i]),ans:idx.indexOf(q.ans),_ready:true};}
const DIFF=["","Easy","Medium","Hard"];
function mark(q,input){if(q.type==="num"){const v=parseFloat(String(input).replace("−","-").replace(/[^0-9.eE+\-]/g,""));if(!isFinite(v))return 0;return Math.abs(v-q.ans)<=q.tol?q.m:0;}
  if(q.type==="mcq")return +input===q.ans?q.m:0;return null;}
function questionHTML(q,i,{showMarks=true,name="q"+i}={}){
  const head=`<div class="qhead"><span class="qnum">${i+1}</span><span class="badge ${["","g","","r"][q.d]||""}">${DIFF[q.d]||""}</span>${showMarks?`<span class="marks">[${q.m} mark${q.m>1?"s":""}]</span>`:""}</div>`;
  let body=`<p class="qtext">${fmt(q.q)}</p>`;
  if(q.type==="mcq")body+=`<div class="opts">${q.opts.map((o,k)=>`<label class="opt"><input type="radio" name="${name}" value="${k}"><span>${fmt(o)}</span></label>`).join("")}</div>`;
  else if(q.type==="num")body+=`<input class="ansbox" name="${name}" inputmode="decimal" placeholder="Your answer">`;
  else body+=`<textarea class="ansbox" name="${name}" rows="3" placeholder="Write your answer, then check it against the mark scheme"></textarea>`;
  return head+body;}
const msText=q=>q.type==="mcq"?`Answer: ${q.opts[q.ans]}. ${q.ms||""}`:q.type==="num"?`Answer: ${q.ans}. ${q.ms||""}`:(q.ms||"");

/* ---------- flashcard sources ---------- */
function cardsForTopic(s,l,t){const tp=findTopic(s,l,t);if(!tp)return[];const out=[];let k=0;
  (tp.p||[]).forEach(p=>{const m=[...p.matchAll(/\*\*(.+?)\*\*/g)];if(!m.length)return;out.push({id:`b:${s}:${l}:${t}:${k++}`,f:p.replace(/\*\*(.+?)\*\*/g,"_____"),b:m.map(x=>x[1]).join(" · "),x:p.replace(/\*\*/g,""),type:"cloze",topic:tp.t});});
  if(tp.q)out.push({id:`b:${s}:${l}:${t}:${k++}`,f:tp.q,b:tp.a,type:"qa",topic:tp.t});
  (((window.QBANK||{})[s]||{})[t]||[]).forEach(b=>{out.push({id:`b:${s}:${l}:${t}:${k++}`,f:b[1],b:b[2],x:b[b.length-1],type:"qa",topic:tp.t});});
  if(tp.an)out.push({id:`b:${s}:${l}:${t}:${k++}`,f:`Give an analogy for: ${tp.t}`,b:tp.an,type:"qa",topic:tp.t});
  return out;}

/* ---------- header / footer ---------- */
function header(active){
  const l=students(),c=cur();
  const subj=ORDER.filter(k=>S[k]).map(k=>`<a href="${url(k,store.get("lastLevel:"+k,"gcse"))}" class="${active===k?"on":""}">${S[k].icon} ${S[k].name}</a>`).join("");
  document.body.insertAdjacentHTML("afterbegin",`
  <header class="site-head"><div class="wrap">
    <a class="brand" href="index.html"><span class="dot">✦</span><span>Tutoring Hub</span></a>
    <button class="menu-btn" aria-label="Menu" onclick="document.body.classList.toggle('nav-open')">☰</button>
    <nav class="nav">
      <div class="dd"><button class="${ORDER.includes(active)?"on":""}">Subjects ▾</button><div class="dd-menu">${subj}<a href="compare.html">↔ GCSE vs A-level</a></div></div>
      <a href="flashcards.html" class="${active==="flash"?"on":""}">Flashcards</a>
      <a href="exams.html" class="${active==="exams"?"on":""}">Exams</a>
      <a href="tools.html" class="${active==="tools"?"on":""}">Tools</a>
      <a href="students.html" class="${active==="students"?"on":""}">Students</a>
    </nav>
    <div class="student-pill" title="Everything you tick, rate or score is saved for this student">
      <span>👤</span><select id="stuSel" aria-label="Current student">${l.map(s=>`<option value="${s.id}" ${s.id===c.id?"selected":""}>${esc(s.name)}</option>`).join("")}<option value="__new">+ Add student…</option></select>
    </div>
  </div></header>`);
  $("#stuSel").onchange=e=>{if(e.target.value==="__new"){const n=prompt("Student's name?");if(n&&n.trim()){const id="s"+Date.now();raw.set("students",[...students(),{id,name:n.trim()}]);raw.set("cur",id);}location.reload();return;}raw.set("cur",e.target.value);location.reload();};
  $$(".dd>button").forEach(b=>b.onclick=e=>{e.stopPropagation();b.parentElement.classList.toggle("open");});document.addEventListener("click",()=>$$(".dd").forEach(d=>d.classList.remove("open")));
  document.body.insertAdjacentHTML("beforeend",`<footer class="site-foot"><div class="wrap"><div><b>Tutoring Hub</b>. GCSE &amp; A-level Maths, Chemistry, Biology and Physics for every major exam board.</div><div class="muted">Progress, notes, flashcards and exam results are saved in this browser for each student. Use <a href="students.html">Students → Export</a> to back them up or move them to another device.</div></div></footer>`);
}

/* ---------- HOME ---------- */
function home(){
  header("home");const c=cur();
  const lvl=store.get("homeLevel","gcse");
  const last=store.get("lastTopic",null);
  const lastT=last&&S[last.s]&&findTopic(last.s,last.l,last.t);
  let next=null;if(lastT){next=topicsFor(last.s,last.l,getBoard(last.s,last.l)).find(t=>!isDone(last.s,last.l,t.id)&&t.id!==last.t);}
  const reds=[];ORDER.forEach(s=>Object.keys(S[s].levels).forEach(l=>topicsFor(s,l).forEach(t=>{if(conf(s,l,t.id)==="r")reds.push({s,l,t});})));
  const cards=ORDER.filter(k=>S[k]).map(k=>{const sub=S[k],bd=getBoard(k,lvl),lv=sub.levels[lvl];const ts=topicsFor(k,lvl,bd);const dn=ts.filter(t=>isDone(k,lvl,t.id)).length;
    const opts=[`<option value="all">All boards</option>`,...lv.boards.map(b=>`<option value="${b.id}" ${b.id===bd?"selected":""}>${esc(b.name)}</option>`)].join("");
    return `<div class="card subject-card" style="--c:var(--${k})"><div class="sc-top"><span class="icon">${sub.icon}</span><h2>${sub.name}</h2></div><p>${esc(sub.blurb)}</p>
      <label class="mini-label">Exam board<select data-board="${k}">${opts}</select></label>
      <div class="progress slim"><span style="width:${ts.length?100*dn/ts.length:0}%"></span></div><div class="muted small">${dn} of ${ts.length} topics taught</div>
      <div class="levels"><a class="btn" href="${url(k,lvl)}">Open ${LEVELS[lvl]} →</a><a class="pill" href="exams.html?mode=mini&s=${k}&l=${lvl}">Mini test</a><a class="pill" href="flashcards.html?s=${k}&l=${lvl}">Flashcards</a></div></div>`;}).join("");
  const animCount=Object.keys(window.ANIMS||{}).length;
  $("#app").innerHTML=`
  <div class="hero"><div class="wrap hero-grid">
    <div>
      <div class="eyebrow">Teaching: <b>${esc(c.name)}</b></div>
      <h1>Everything for today's lesson, in one place.</h1>
      <p>Notes with analogies, ${animCount} interactive animations, flashcards, topic questions and timed exams for GCSE and A-level Maths, Chemistry, Biology and Physics, filtered to your exam board.</p>
      <div class="search"><input id="q" placeholder="Search any topic… e.g. circle theorems, moles, osmosis, half-life" autocomplete="off"><div class="results" id="res" hidden></div></div>
    </div>
    <div class="hero-card">
      <h3>Start here</h3>
      <p class="muted small">Pick the level, then each subject's exam board below. Not sure of the board? It's printed on the front of the student's past papers.</p>
      <div class="seg" id="lvl"><button data-l="gcse" class="${lvl==="gcse"?"on":""}">GCSE</button><button data-l="alevel" class="${lvl==="alevel"?"on":""}">A-level</button></div>
      ${lastT?`<a class="resume" href="${url(last.s,last.l,last.t)}"><span class="muted small">Continue where you left off</span><b>${esc(lastT.t)}</b><span class="muted small">${S[last.s].name} ${LEVELS[last.l]}</span></a>`:""}
      ${next?`<a class="resume next" href="${url(last.s,last.l,next.id)}"><span class="muted small">Up next (not taught yet)</span><b>${esc(next.t)}</b></a>`:""}
      ${reds.length?`<div class="muted small" style="margin-top:8px">🔴 ${reds.length} topic${reds.length>1?"s":""} rated "not yet". <a href="students.html">See the dashboard</a></div>`:""}
    </div>
  </div></div>
  <div class="wrap">
    <div class="grid subjects">${cards}</div>
    <section><h2 class="section-title">Learn → Practise → Test</h2><div class="grid features">
      <a class="card feature" href="${url("maths",lvl,lvl==="gcse"?"circle-theorems":"al-diff","animate")}"><div class="icon">🎛️</div><h3>Interactive animations</h3><p>${animCount} simulations, including at least one for every maths topic. Drag points and sliders to see why the rules work.</p></a>
      <a class="card feature" href="flashcards.html"><div class="icon">🃏</div><h3>Flashcards <span class="badge">NEW</span></h3><p>Ready-made fill-the-gap and Q&amp;A cards for every topic, plus your own decks, with spaced repetition.</p></a>
      <a class="card feature" href="exams.html"><div class="icon">📝</div><h3>Mini tests &amp; full exams <span class="badge">NEW</span></h3><p>Topic questions by difficulty, 10-question mini tests, and a timed full-exam builder with mark schemes.</p></a>
      <a class="card feature" href="students.html"><div class="icon">📊</div><h3>Strengths &amp; weaknesses</h3><p>Each student gets their own progress, confidence ratings, lesson notes and exam history.</p></a>
      <a class="card feature" href="compare.html"><div class="icon">↔️</div><h3>GCSE vs A-level</h3><p>What changes at A-level in each subject, and which GCSE topics lead into which A-level topics.</p></a>
      <a class="card feature" href="tools.html"><div class="icon">🧰</div><h3>Session tools</h3><p>Whiteboard, lesson timer and graph plotter for live lessons.</p></a>
    </div></section>
  </div>`;
  searchBox($("#q"),$("#res"));
  $$("#lvl button").forEach(b=>b.onclick=()=>{store.set("homeLevel",b.dataset.l);location.reload();});
  $$("[data-board]").forEach(sel=>sel.onchange=()=>{setBoard(sel.dataset.board,lvl,sel.value);location.reload();});
}
function searchBox(input,box){const all=[];ORDER.filter(k=>S[k]).forEach(s=>Object.keys(S[s].levels).forEach(l=>topicsFor(s,l).forEach(t=>all.push({s,l,t}))));
  input.addEventListener("input",()=>{const q=input.value.trim().toLowerCase();if(q.length<2){box.hidden=true;return;}
    const hits=all.filter(x=>(x.t.t+" "+(x.t.s||"")+" "+x.t.unit+" "+(x.t.p||[]).join(" ")).toLowerCase().includes(q)).slice(0,25);
    box.innerHTML=hits.length?hits.map(x=>`<a href="${url(x.s,x.l,x.t.id)}">${S[x.s].icon} ${esc(x.t.t)}<br><small>${S[x.s].name} · ${LEVELS[x.l]} · ${esc(x.t.unit)}</small></a>`).join(""):`<a>No topics found</a>`;box.hidden=false;});
  document.addEventListener("click",e=>{if(!box.contains(e.target)&&e.target!==input)box.hidden=true;});}

/* ---------- SUBJECT ---------- */
function subject(){
  const s=qs.get("s"),l=qs.get("l")||"gcse";
  if(!S[s]||!S[s].levels[l]){header();$("#app").innerHTML=`<p class="empty">Subject not found. <a href="index.html">Go home</a></p>`;return;}
  header(s);store.set("lastLevel:"+s,l);const sub=S[s],lv=sub.levels[l];document.title=`${sub.name} ${LEVELS[l]} · Tutoring Hub`;
  let board=getBoard(s,l);if(board!=="all"&&!lv.boards.find(b=>b.id===board))board="all";
  const hasGrades=topicsFor(s,l).some(t=>t.g);
  $("#app").innerHTML=`
  <div class="page-head" style="--c:var(--${s})"><div class="wrap">
    <div class="crumbs"><a href="index.html">Home</a> / ${sub.name}</div>
    <h1>${sub.icon} ${sub.name} · ${LEVELS[l]}</h1><p>${esc(lv.intro||sub.blurb)}</p>
    <div class="head-actions"><a class="btn coral" href="exams.html?mode=mini&s=${s}&l=${l}">📝 Mini test</a><a class="btn light" href="exams.html?mode=full&s=${s}&l=${l}">⏱ Full exam</a><a class="btn light" href="flashcards.html?s=${s}&l=${l}">🃏 Flashcards</a><a class="btn light" href="compare.html#${s}">↔ GCSE vs A-level</a></div>
  </div></div>
  <div class="wrap">
    <div class="toolbar">
      <div class="tabs">${Object.keys(sub.levels).map(k=>`<a class="${k===l?"on":""}" href="${url(s,k)}">${LEVELS[k]}</a>`).join("")}</div>
      <select id="board" class="sel" aria-label="Exam board"><option value="all">All boards</option>${lv.boards.map(b=>`<option value="${b.id}" ${b.id===board?"selected":""}>${esc(b.name)}</option>`).join("")}</select>
      ${hasGrades?`<select id="grade" class="sel" aria-label="Grade"><option value="">All grades</option><option value="f">Foundation (grades 1–5)</option><option value="h">Higher (grades 4–9)</option><option value="7">Grade 7+ topics</option></select>`:""}
      <select id="show" class="sel" aria-label="Show"><option value="">All topics</option><option value="todo">Not taught yet</option><option value="done">Taught</option><option value="r">🔴 Not yet confident</option><option value="a">🟠 Getting there</option><option value="g">🟢 Confident</option></select>
      <input id="filter" placeholder="Filter topics…">
    </div>
    <div class="progress"><span id="bar"></span></div><div class="muted small" id="barlab" style="margin:6px 0 16px"></div>
    <div id="boardinfo"></div><div id="units"></div>
  </div>`;
  const qCount={};topicsFor(s,l).forEach(t=>qCount[t.id]=questionsFor(s,l,t.id,{gen:1}).length);
  const render=()=>{const f=$("#filter").value.trim().toLowerCase(),show=$("#show").value,gr=$("#grade")?$("#grade").value:"";const b=lv.boards.find(x=>x.id===board);
    $("#boardinfo").innerHTML=b?`<div class="block board-block"><h2>📋 ${esc(b.name)} · spec ${esc(b.code)}</h2>${b.papers?`<p><b>Exams:</b> ${esc(b.papers)}</p>`:""}${b.practicals?`<p><b>Practicals:</b> ${esc(b.practicals)}</p>`:""}${b.note?`<p class="muted">${esc(b.note)}</p>`:""}<p><a href="${b.url}" target="_blank" rel="noopener">Find the specification and past papers on the board's website →</a></p></div>`:`<p class="muted">Showing every topic. Pick a board to see its spec code and hide topics it doesn't cover.</p>`;
    let total=0,done=0;
    $("#units").innerHTML=lv.units.map(u=>{const ts=u.topics.filter(t=>{if(board!=="all"&&t.only&&!t.only.includes(board))return false;if(f&&!(t.t+" "+(t.s||"")).toLowerCase().includes(f))return false;const d=isDone(s,l,t.id),c=conf(s,l,t.id);
        if(show==="todo"&&d)return false;if(show==="done"&&!d)return false;if(["r","a","g"].includes(show)&&c!==show)return false;
        if(gr&&t.g){const [lo,hi]=t.g.split("–").map(Number);if(gr==="f"&&lo>5)return false;if(gr==="h"&&hi<4)return false;if(gr==="7"&&hi<7)return false;}return true;});
      if(!ts.length)return"";
      const cards=ts.map(t=>{const d=isDone(s,l,t.id),c=conf(s,l,t.id);total++;if(d)done++;const na=anims(t).length;const nq=qCount[t.id];
        return `<a class="topic-card ${d?"done":""}" href="${url(s,l,t.id)}"><span class="tick" title="${d?"Taught":"Not taught yet"}"></span><strong>${esc(t.t)}</strong><small>${esc(t.s||"")}</small>
        <div class="badges">${t.g?`<span class="badge grade">Grade ${t.g}</span>`:""}${na?`<span class="badge">▶ ${na}</span>`:""}${nq?`<span class="badge g">${nq}${s==="maths"?"+":""} Qs</span>`:""}${c?`<span class="rag ${c}" title="Confidence"></span>`:""}${t.only?`<span class="badge g">${t.only.map(x=>(lv.boards.find(b=>b.id===x)||{short:x}).short).join(", ")} only</span>`:""}</div></a>`;}).join("");
      return `<div class="unit"><h2>${esc(u.name)} <span class="count">${ts.length} topics</span></h2><div class="grid topics">${cards}</div></div>`;}).join("")||`<p class="empty">No topics match these filters.</p>`;
    $("#bar").style.width=total?(100*done/total)+"%":"0";$("#barlab").textContent=`${done} of ${total} shown topics taught for ${cur().name}`;};
  $("#board").onchange=e=>{board=e.target.value;setBoard(s,l,board);render();};
  ["#filter","#show","#grade"].forEach(id=>{const e=$(id);if(e)e.oninput=e.onchange=render;});render();
}

/* ---------- TOPIC ---------- */
function topic(){
  const s=qs.get("s"),l=qs.get("l")||"gcse",id=qs.get("t");const sub=S[s];const lv=sub&&sub.levels[l];
  const list=lv?topicsFor(s,l,getBoard(s,l)):[];const i=list.findIndex(t=>t.id===id);const t=list[i]||(lv&&findTopic(s,l,id));
  if(!t){header();$("#app").innerHTML=`<p class="empty">Topic not found. <a href="index.html">Go home</a></p>`;return;}
  header(s);store.set("lastTopic",{s,l,t:id});store.set("lastLevel:"+s,l);document.title=`${t.t} · ${sub.name} ${LEVELS[l]}`;
  const board=getBoard(s,l);const bnotes=t.board?Object.entries(t.board).filter(([k])=>board==="all"||k===board):[];
  const an=anims(t);const prev=i>0?list[i-1]:null,next=i>=0?list[i+1]:null;
  const tabs=[["learn","📝 Learn"],an.length?["animate",`▶ Animation${an.length>1?"s":""} (${an.length})`]:null,["practise","✏️ Practise"],["cards","🃏 Flashcards"],["notes","🗒 Lesson notes"]].filter(Boolean);
  let tab=qs.get("tab")||"learn";if(!tabs.find(x=>x[0]===tab))tab="learn";
  const side=list.map(x=>`<li class="${x.id===id?"cur":""} ${isDone(s,l,x.id)?"done":""}"><a href="${url(s,l,x.id)}">${esc(x.t)}</a>${conf(s,l,x.id)?` <span class="rag ${conf(s,l,x.id)}"></span>`:""}</li>`).join("");
  $("#app").innerHTML=`
  <div class="page-head" style="--c:var(--${s})"><div class="wrap">
    <div class="crumbs"><a href="index.html">Home</a> / <a href="${url(s,l)}">${sub.name} ${LEVELS[l]}</a> / ${esc(t.unit)}</div>
    <h1>${esc(t.t)}</h1>${t.s?`<p>${fmt(t.s)}</p>`:""}
    <div class="head-actions">${t.g?`<span class="badge grade big">Grade ${t.g}</span>`:""}
      <button class="btn" id="done"></button>
      <div class="rag-pick"><span class="small">${esc(cur().name)}'s confidence:</span>${[["r","Not yet"],["a","Getting there"],["g","Confident"]].map(([k,lab])=>`<button data-c="${k}" class="rag-btn ${k} ${conf(s,l,id)===k?"on":""}">${lab}</button>`).join("")}</div>
    </div>
  </div></div>
  <div class="wrap topic-layout">
    <main>
      <div class="tabbar no-print">${tabs.map(([k,lab])=>`<button data-tab="${k}" class="${k===tab?"on":""}">${lab}</button>`).join("")}</div>
      <section data-pane="learn">
        ${t.x?`<div class="block idea"><h2>📖 In a nutshell</h2>${t.x.split("\n").map(x=>`<p>${fmt(x)}</p>`).join("")}</div>`:""}
        ${t.p?`<div class="block"><h2>Key points</h2><ul class="points">${t.p.map(x=>`<li>${fmt(x)}</li>`).join("")}</ul></div>`:""}
        ${t.an?`<div class="block analogy"><h2>💡 Analogy</h2><p style="margin:0">${fmt(t.an)}</p></div>`:""}
        ${t.ex?`<div class="block example"><h2>✏️ Worked example</h2><div class="mono">${fmt(t.ex)}</div></div>`:""}
        ${t.mis?`<div class="block"><h2>⚠️ Common mistakes</h2><ul class="points">${t.mis.map(x=>`<li>${fmt(x)}</li>`).join("")}</ul></div>`:""}
        ${bnotes.length?`<div class="block"><h2>🧭 Exam board notes</h2><ul class="points">${bnotes.map(([k,v])=>`<li><b>${esc((lv.boards.find(b=>b.id===k)||{short:k}).short)}:</b> ${fmt(v)}</li>`).join("")}</ul></div>`:""}
        ${an.length?`<div class="block cta no-print"><b>See it move:</b> ${an.length} interactive animation${an.length>1?"s":""} for this topic. <button class="btn coral" data-go="animate">Open animations ▶</button></div>`:""}
        <div class="block cta no-print"><b>Ready to test it?</b> <button class="btn" data-go="practise">Practise questions</button> <a class="btn ghost" href="exams.html?mode=mini&s=${s}&l=${l}&t=${id}">Mini test on this topic</a> <button class="btn ghost" onclick="print()">🖨 Print notes</button></div>
      </section>
      <section data-pane="animate">${an.map((a,k)=>`<div class="sim" id="sim${k}" data-anim="${a}"></div>`).join("")}</section>
      <section data-pane="practise"><div class="block"><div class="row-between"><h2>Practice questions</h2><span>${s==="maths"||((window.QGEN_SCI||{})[s]||{})[id]?`<button class="btn coral" id="newq">↻ New questions</button>`:""}</span></div><p class="muted small">Answers are marked as you go. Numbers are accepted within rounding. Written answers are self-marked against the mark scheme.</p><div id="qlist"></div></div></section>
      <section data-pane="cards"><div class="block"><div class="row-between"><h2>Flashcards for this topic</h2><a class="btn ghost" href="flashcards.html?s=${s}&l=${l}&t=${id}">Open in flashcard trainer →</a></div><div id="fcmini"></div></div></section>
      <section data-pane="notes"><div class="block"><h2>Lesson notes for ${esc(cur().name)}</h2><p class="muted small">Private notes for this topic, e.g. what you covered, mistakes to revisit or homework set. Saved automatically in this browser.</p><textarea id="notes" rows="10" class="notes" placeholder="e.g. 14 Dec: covered the alternate segment theorem; struggled to give reasons. HW: Maths Genie Q3–6."></textarea><div class="muted small" id="saved"></div></div></section>
      <div class="prevnext no-print">${prev?`<a class="btn ghost" href="${url(s,l,prev.id)}">← ${esc(prev.t)}</a>`:"<span></span>"}${next?`<a class="btn ghost" href="${url(s,l,next.id)}">${esc(next.t)} →</a>`:"<span></span>"}</div>
    </main>
    <aside class="side"><div class="block"><h3>${sub.name} ${LEVELS[l]}</h3><ol>${side}</ol></div></aside>
  </div>`;
  const btn=$("#done");const paint=()=>{const d=isDone(s,l,id);btn.textContent=d?"✓ Taught":"Mark as taught";btn.className="btn "+(d?"light":"coral");};
  btn.onclick=()=>{store.set(doneKey(s,l,id),!isDone(s,l,id));paint();const li=$(".side li.cur");li&&li.classList.toggle("done",isDone(s,l,id));};paint();
  $$(".rag-btn").forEach(b=>b.onclick=()=>{const v=conf(s,l,id)===b.dataset.c?"":b.dataset.c;store.set(`conf:${s}:${l}:${id}`,v);$$(".rag-btn").forEach(x=>x.classList.toggle("on",x.dataset.c===v));});
  let animsInit=false,qInit=false,fcInit=false;
  const show=k=>{$$(".tabbar button").forEach(b=>b.classList.toggle("on",b.dataset.tab===k));$$("[data-pane]").forEach(p=>p.hidden=p.dataset.pane!==k);history.replaceState(null,"",url(s,l,id,k==="learn"?"":k));
    if(k==="animate"&&!animsInit){animsInit=true;$$(".sim").forEach(el=>{const A=(window.ANIMS||{})[el.dataset.anim];el.innerHTML=`<h2>▶ ${esc(A.title)}</h2>${A.help?`<p class="muted" style="margin-top:0">${esc(A.help)}</p>`:""}<div class="sim-body"></div>`;try{A.init($(".sim-body",el));}catch(e){console.error(e);el.remove();}});}
    if(k==="practise"&&!qInit){qInit=true;renderQs();}
    if(k==="cards"&&!fcInit){fcInit=true;miniCards();}};
  $$(".tabbar button").forEach(b=>b.onclick=()=>show(b.dataset.tab));$$("[data-go]").forEach(b=>b.onclick=()=>{show(b.dataset.go);scrollTo({top:0,behavior:"smooth"});});
  function renderQs(){const items=questionsFor(s,l,id,{gen:6}).map(prepare);const box=$("#qlist");
    box.innerHTML=items.map((q,k)=>`<div class="question" data-k="${k}">${questionHTML(q,k)}<div class="qactions"><button class="btn small" data-check>Check</button><button class="btn ghost small" data-ms>Mark scheme</button><span class="verdict"></span></div><div class="ms" hidden><b>Mark scheme:</b> ${fmt(msText(q))}</div></div>`).join("")||`<p class="muted">No questions yet for this topic.</p>`;
    $$(".question",box).forEach(div=>{const q=items[+div.dataset.k];const v=$(".verdict",div);
      $("[data-ms]",div).onclick=()=>{$(".ms",div).hidden=!$(".ms",div).hidden;};
      $("[data-check]",div).onclick=()=>{let inp;if(q.type==="mcq"){const c=$("input:checked",div);if(!c){v.textContent="Pick an option first.";return;}inp=c.value;}else inp=$(".ansbox",div).value;
        const m=mark(q,inp);$(".ms",div).hidden=false;if(m===null){v.innerHTML="Compare with the mark scheme below.";return;}
        v.innerHTML=m?`<span class="ok">✓ Correct (${m}/${q.m})</span>`:`<span class="bad">✗ Not quite (0/${q.m})</span>`;div.classList.toggle("right",!!m);div.classList.toggle("wrong",!m);
        const h=store.get("practice",{});const key=`${s}:${l}:${id}`;h[key]=h[key]||[0,0];h[key][0]+=m?1:0;h[key][1]+=1;store.set("practice",h);};});}
  const nq=$("#newq");if(nq)nq.onclick=renderQs;
  function miniCards(){const cards=cardsForTopic(s,l,id);let k=0,flip=false;const box=$("#fcmini");
    const draw=()=>{if(!cards.length){box.innerHTML=`<p class="muted">No cards for this topic yet.</p>`;return;}const c=cards[k];
      box.innerHTML=`<div class="flashcard ${flip?"flipped":""}" id="fc"><div class="fc-inner"><div class="fc-face front"><span class="muted small">${c.type==="cloze"?"Fill the gap":"Question"} · ${k+1}/${cards.length}</span><div class="fc-text">${fmt(c.f)}</div><span class="muted small">Click to flip</span></div><div class="fc-face back"><span class="muted small">Answer</span><div class="fc-text">${fmt(c.b)}</div>${c.x?`<div class="muted small">${fmt(c.x)}</div>`:""}</div></div></div>
      <div class="row-center"><button class="btn ghost" id="fprev">←</button><button class="btn" id="fflip">Flip</button><button class="btn ghost" id="fnext">→</button><button class="btn ghost" id="fadd">+ Save to my deck</button></div>`;
      $("#fc").onclick=$("#fflip").onclick=()=>{flip=!flip;$("#fc").classList.toggle("flipped",flip);};
      $("#fprev").onclick=()=>{k=(k-1+cards.length)%cards.length;flip=false;draw();};$("#fnext").onclick=()=>{k=(k+1)%cards.length;flip=false;draw();};
      $("#fadd").onclick=()=>{const decks=store.get("decks",[]);let d=decks.find(x=>x.id==="lessons");if(!d){d={id:"lessons",name:"Saved from lessons",cards:[]};decks.unshift(d);}d.cards.push({id:"c"+Date.now(),f:c.f,b:c.b});store.set("decks",decks);$("#fadd").textContent="✓ Saved";};};draw();}
  const nk=`notes:${s}:${l}:${id}`;const ta=$("#notes");ta.value=store.get(nk,"");let tmo;ta.oninput=()=>{clearTimeout(tmo);tmo=setTimeout(()=>{store.set(nk,ta.value);$("#saved").textContent="Saved ✓";},400);};
  show(tab);
}

window.TH={S,ORDER,LEVELS,qs,$,$$,esc,fmt,shuffle,raw,store,students,cur,topicsFor,findTopic,anims,url,isDone,conf,getBoard,setBoard,questionsFor,prepare,mark,msText,questionHTML,DIFF,cardsForTopic,header,home,subject,topic,searchBox};
})();
