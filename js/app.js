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
const fmt=s=>esc(s).replace(/\[\[img:(https:\/\/remnote-user-data\.s3\.amazonaws\.com\/[^\]\s]+)\]\]/g,'<img class="card-img" src="$1" alt="" loading="lazy">').replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/`(.+?)`/g,'<code class="mono">$1</code>').replace(/\n/g,"<br>");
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
  myCards(s,l,t).forEach((c,i)=>{const [kind,f,b,,src,m,d]=c;if(kind==="q")out.push({q:f,type:"text",ms:b,m,d,src:"cards",from:src,cid:i});});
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
  myCards(s,l,t).forEach((c,i)=>{const [kind,f,b,x,src]=c;out.push({id:`b:${s}:${l}:${t}:m${i}`,f,b,x:x||"",type:kind==="c"?"cloze":"qa",topic:tp.t,src,mine:1});});
  return out;}
function revisionCards(s,l,t){const cs=myCards(s,l,t);if(!cs.length)return "";
  const groups={};cs.forEach(c=>{(groups[c[4]||"Cards"]=groups[c[4]||"Cards"]||[]).push(c);});
  const item=c=>{const [kind,f,b,x]=c;return kind==="c"?`<li class="rc-fact">${fmt(x)}</li>`:`<li><details class="rc"><summary>${fmt(f)}</summary><div class="rc-a">${fmt(b)}</div></details></li>`;};
  return `<div class="block revision"><div class="row-between"><h2>Revision cards</h2><span class="muted small">${cs.length} card${cs.length>1?"s":""} · tap a question to see the answer</span></div>
    ${Object.entries(groups).map(([g,list],gi)=>`<details class="rc-group" ${gi===0?"open":""}><summary><b>${esc(g)}</b><span class="muted small">${list.length}</span></summary><ol class="rc-list">${list.map(item).join("")}</ol></details>`).join("")}
    <div class="cta-inline"><button class="btn small" data-go="cards">Study these as flashcards</button><button class="btn small ghost" data-go="practise">Practise exam questions</button></div></div>`;}
function myCards(s,l,t){return l==="alevel"?(((window.MYCARDS||{})[s]||{})[t]||[]):[];}

/* ---------- activity, XP & streak ---------- */
const dayKey=d=>{d=d||new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");};
function track(xp){const a=store.get("act",{}),k=dayKey();a[k]=(a[k]||0)+xp;store.set("act",a);}
function activity(){const a={...store.get("act",{})};store.get("exams",[]).forEach(e=>{const k=dayKey(new Date(e.date));a[k]=a[k]||1;});return a;}
const totalXP=()=>Object.values(store.get("act",{})).reduce((x,y)=>x+y,0);
function streak(){const a=activity();let d=new Date(),n=0;if(!a[dayKey(d)])d.setDate(d.getDate()-1);while(a[dayKey(d)]){n++;d.setDate(d.getDate()-1);}return n;}

/* ---------- icons (line style, like the Detox site) ---------- */
const IC={
 home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
 book:'<path d="M12 6c-2.5-2-6-2.5-9-2v15c3-.5 6.5 0 9 2 2.5-2 6-2.5 9-2V4c-3-.5-6.5 0-9 2z"/><path d="M12 6v15"/>',
 cards:'<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
 exam:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',
 tools:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
 swap:'<path d="M4 8h14l-3-3M20 16H6l3 3"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
 notes:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h7"/>',
 q:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17.5v.01"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 play:'<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5z"/>',
 chev:'<path d="M9 6l6 6-6 6"/>',
 flame:'<path d="M12 3c1 4 6 5.5 6 11a6 6 0 0 1-12 0c0-3 1.5-4.5 3-6 .5 2 1.5 3 2.5 3C11 8 11 5.5 12 3z"/>',
 star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.5 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
 menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
 maths:'<path d="M4 20h16L4 4z"/><path d="M4 14h4v6"/>',
 chemistry:'<path d="M9 3h6M10 3v6l-5.5 9.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3"/><path d="M7.5 15h9"/>',
 biology:'<path d="M5 19C5 10 10 5 20 4c-1 10-6 15-15 15z"/><path d="M5 19l8-8"/>',
 physics:'<circle cx="12" cy="12" r="1.5"/><ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)"/>'};
const ic=(n,c="")=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||""}</svg>`;
ORDER.forEach(k=>{if(S[k])S[k].icon=`<span class="subj-ic" style="--c:var(--${k})">${ic(k)}</span>`;});
const LOGO=`<svg class="logo" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="var(--accent)"/><path d="M32 23c-5-4-11-5-17-4v24c6-1 12 0 17 4 5-4 11-5 17-4V19c-6-1-12 0-17 4z" fill="none" stroke="#f4f1ec" stroke-width="3.6" stroke-linejoin="round"/><path d="M32 23v24" stroke="#f4f1ec" stroke-width="3.6"/><path d="M46 7l1.8 3.7 3.7 1.8-3.7 1.8L46 18l-1.8-3.7-3.7-1.8 3.7-1.8z" fill="#131816"/></svg>`;

/* ---------- themes (same set as the Detox and Arabic sites) ---------- */
const THEMES=[["sand","Sand","#f4f1ec","#e0603f"],["night","Night","#0d0f0e","#ea6c4a"],["madinah","Madinah","#fbfaf6","#b8892b"],["ocean","Ocean","#eef4f9","#1d4e89"],["desert","Desert","#f5ebdc","#b4532a"],["autumn","Autumn","#120a04","#d97f22"],["ink","Ink","#ffffff","#111111"]];
const getTheme=()=>{try{const t=localStorage.getItem("th-theme");return THEMES.some(x=>x[0]===t)?t:"sand"}catch(e){return "sand"}};
function setTheme(t){try{localStorage.setItem("th-theme",t)}catch(e){}document.documentElement.dataset.theme=t;$$(".theme-opt").forEach(b=>b.classList.toggle("on",b.dataset.t===t));}

/* ---------- sidebar / footer ---------- */
function header(active){
  document.documentElement.dataset.theme=getTheme();document.body.classList.add("has-side");
  const l=students(),c=cur(),st=streak();
  const navBtn=(href,icn,label,key,cls="")=>`<a href="${href}" class="nv ${cls} ${active===key?"on":""}">${ic(icn)}<span>${label}</span></a>`;
  const subs=ORDER.filter(k=>S[k]).map(k=>`<a href="${url(k,store.get("lastLevel:"+k,"gcse"))}" class="nv child ${active===k?"on":""}">${ic(k)}<span>${S[k].name}</span></a>`).join("");
  document.body.insertAdjacentHTML("afterbegin",`
  <header class="side-nav">
    <a class="brand" href="index.html">${LOGO}<span><span class="t1">Tutoring</span><span class="t2">GCSE · A-Level Hub</span></span></a>
    <div class="head-search"><span class="sico">${ic("search")}</span><input id="hq" placeholder="Search" autocomplete="off" aria-label="Search topics"><kbd>Ctrl K</kbd><div class="results" id="hres" hidden></div></div>
    <nav>
      ${navBtn("index.html","home","Overview","home")}
      <div class="nv-group">${ic("book")}<span>Subjects</span></div>${subs}
      ${navBtn("flashcards.html","cards","Flashcards","flash")}
      ${navBtn("exams.html","exam","Exams","exams")}
      ${navBtn("compare.html","swap","GCSE vs A-level","compare")}
      ${navBtn("tools.html","tools","Session tools","tools")}
      ${navBtn("students.html","users","Students","students")}
    </nav>
    <div class="side-foot">
      <div class="side-stats"><span>${ic("star")} ${totalXP()} XP</span><span>${ic("flame")} ${st} day${st===1?"":"s"}</span></div>
      <div class="side-row"><label class="stu-sel">${ic("users")}<select id="stuSel" aria-label="Current student">${l.map(s=>`<option value="${s.id}" ${s.id===c.id?"selected":""}>${esc(s.name)}</option>`).join("")}<option value="__new">+ Add student…</option></select></label><button class="gear" id="gear" aria-label="Theme" title="Theme">${ic("gear")}</button></div>
    </div>
  </header>
  <div class="top-bar"><a class="brand" href="index.html">${LOGO}<span><span class="t1">Tutoring</span><span class="t2">GCSE · A-Level Hub</span></span></a><button class="gear" id="msearch" aria-label="Search">${ic("search")}</button><button class="gear" id="gear2" aria-label="Theme">${ic("gear")}</button></div>
  <nav class="tab-bar">
    <a href="index.html" class="${active==="home"?"on":""}">${ic("home")}<span>Overview</span></a>
    <button id="tbsub" class="${ORDER.includes(active)?"on":""}">${ic("book")}<span>Subjects</span></button>
    <a href="flashcards.html" class="${active==="flash"?"on":""}">${ic("cards")}<span>Cards</span></a>
    <a href="exams.html" class="${active==="exams"?"on":""}">${ic("exam")}<span>Exams</span></a>
    <button id="tbmore">${ic("menu")}<span>More</span></button>
  </nav>
  <div class="modal-bg" id="thm" hidden><div class="modal"><div class="row-between"><span class="label">Theme</span><button class="gear" id="thx" aria-label="Close">✕</button></div>
    <div class="theme-grid">${THEMES.map(([k,n,b,a])=>`<button class="theme-opt ${getTheme()===k?"on":""}" data-t="${k}"><span class="sw" style="background:linear-gradient(135deg,${b} 55%,${a} 55%)"></span>${n}</button>`).join("")}</div></div></div>`);
  $("#stuSel").onchange=e=>{if(e.target.value==="__new"){const n=prompt("Student's name?");if(n&&n.trim()){const id="s"+Date.now();raw.set("students",[...students(),{id,name:n.trim()}]);raw.set("cur",id);}location.reload();return;}raw.set("cur",e.target.value);location.reload();};
  const thm=$("#thm");[$("#gear"),$("#gear2")].forEach(g=>g.onclick=()=>thm.hidden=false);$("#thx").onclick=()=>thm.hidden=true;thm.onclick=e=>{if(e.target===thm)thm.hidden=true;};
  $$(".theme-opt").forEach(b=>b.onclick=()=>setTheme(b.dataset.t));
  const openSide=()=>document.body.classList.toggle("nav-open");$("#tbsub").onclick=openSide;$("#tbmore").onclick=openSide;
  document.addEventListener("click",e=>{if(document.body.classList.contains("nav-open")&&!e.target.closest(".side-nav,.tab-bar"))document.body.classList.remove("nav-open");});
  searchBox($("#hq"),$("#hres"));
  const focusSearch=()=>{if(innerWidth<=900)document.body.classList.add("nav-open");$("#hq").focus();};
  $("#msearch").onclick=e=>{e.stopPropagation();focusSearch();};
  document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();focusSearch();}if(e.key==="Escape"){thm.hidden=true;document.body.classList.remove("nav-open");}});
  document.body.insertAdjacentHTML("beforeend",`<footer class="site-foot"><div class="wrap"><span>Tutoring Hub · GCSE &amp; A-level Maths, Chemistry, Biology and Physics for every major exam board.</span><span class="muted">Progress is saved in this browser for each student. Back it up from <a href="students.html">Students → Export</a>.</span></div></footer>`);
}

/* ---------- HOME ---------- */
function courseStats(s,l){
  const prac=store.get("practice",{});let att=0,ok=0;Object.entries(prac).forEach(([k,[g,m]])=>{if(k.startsWith(s+":"+l+":")){ok+=g;att+=m;}});
  const exs=store.get("exams",[]).filter(e=>e.s===s&&e.l===l);
  const ts=topicsFor(s,l,getBoard(s,l));let totalQ=0,totalC=0;ts.forEach(t=>{totalQ+=questionsFor(s,l,t.id,{gen:1}).length;totalC+=cardsForTopic(s,l,t.id).length;});
  const sr=store.get("sr",{});const seen=Object.keys(sr).filter(k=>k.startsWith(`b:${s}:${l}:`)).length;
  const rs=ts.map(t=>conf(s,l,t.id)).filter(Boolean);const cv=rs.length?rs.reduce((x,c)=>x+({r:1,a:2,g:3})[c],0)/rs.length:0;
  const pcts=[];if(att)pcts.push(100*ok/att);exs.forEach(e=>pcts.push(e.pct));
  const avg=pcts.length?Math.round(pcts.reduce((a,b)=>a+b,0)/pcts.length):null;
  const done=ts.filter(t=>isDone(s,l,t.id)).length;
  return {att:att+exs.length,totalQ,avg,seen,totalC,conf:cv?(cv>=2.5?["g","Confident"]:cv>=1.7?["a","Getting there"]:["r","Not yet"]):null,done,total:ts.length};}
const defaultCourses=()=>ORDER.filter(k=>S[k]).map(s=>({s,l:store.get("homeLevel","gcse")}));
function home(){
  header("home");const c=cur();
  const last=store.get("lastTopic",null);
  const lastT=last&&S[last.s]&&findTopic(last.s,last.l,last.t);
  let next=null;if(lastT){next=topicsFor(last.s,last.l,getBoard(last.s,last.l)).find(t=>!isDone(last.s,last.l,t.id)&&t.id!==last.t);}
  const reds=[];ORDER.forEach(s=>Object.keys(S[s].levels).forEach(l=>topicsFor(s,l).forEach(t=>{if(conf(s,l,t.id)==="r")reds.push({s,l,t});})));
  const courses=store.get("courses",null)||defaultCourses();
  const act=activity();const mon=new Date();mon.setDate(mon.getDate()-((mon.getDay()+6)%7));
  const week=["M","T","W","T","F","S","S"].map((d,i)=>{const x=new Date(mon);x.setDate(mon.getDate()+i);const k=dayKey(x);return `<span class="day ${act[k]?"hit":""} ${k===dayKey()?"today":""}" title="${x.toDateString()}">${d}</span>`;}).join("");
  const st=streak(),xp=totalXP();const hr=new Date().getHours();const greet=hr<12?"Good morning":hr<18?"Good afternoon":"Good evening";
  const rows=courses.filter(x=>S[x.s]&&S[x.s].levels[x.l]).map(({s,l})=>{const k=courseStats(s,l),bd=getBoard(s,l),b=S[s].levels[l].boards.find(x=>x.id===bd);
    const pc=k.avg==null?"":k.avg>=70?"good":k.avg>=40?"mid":"low";
    return `<a class="course-row" href="${url(s,l)}"><span class="cr-sub">${S[s].icon}<span><b>${S[s].name}</b><small>${LEVELS[l]} · ${b?esc(b.short||b.name):"All boards"}</small></span></span>
      <span class="cr-num"><em class="lbl">Questions</em><span>${k.att}<i> / ${k.totalQ}</i></span>${k.avg==null?`<span class="tilde">–</span>`:`<span class="score ${pc}">${k.avg}%</span>`}</span>
      <span class="cr-num"><em class="lbl">Flashcards</em><span>${k.seen}<i> / ${k.totalC}</i></span>${k.conf?`<span class="score rag-${k.conf[0]}">${k.conf[1]}</span>`:`<span class="tilde">–</span>`}</span>
      <span class="cr-num hide-sm"><span>${k.done}<i> / ${k.total}</i></span></span><span class="chev">${ic("chev")}</span></a>`;}).join("");
  const subjCards=ORDER.filter(k=>S[k]).map(k=>`<div class="card subj-card">${S[k].icon}<h3>${S[k].name}</h3><p>${esc(S[k].blurb)}</p><div class="levels">${Object.keys(S[k].levels).map(l=>`<a class="btn ${l==="gcse"?"":"ghost"} small" href="${url(k,l)}">${LEVELS[l]}</a>`).join("")}</div></div>`).join("");
  const animCount=Object.keys(window.ANIMS||{}).length;
  $("#app").innerHTML=`
  <div class="wrap home">
    <div class="hero-dark">
      <div><span class="label acc">${greet}</span><h1>${esc(c.name)}</h1><p>${xp} XP earned · ${st}-day streak${reds.length?` · <a href="students.html">${reds.length} topic${reds.length>1?"s":""} to revisit</a>`:""}</p></div>
      <div class="hero-week"><span class="label">This week</span><div class="week">${week}</div></div>
    </div>
    <div class="card upnext"><div class="row-between"><span class="label">Up next</span>${lastT?`<a class="more" href="${url(last.s,last.l)}">${S[last.s].name} →</a>`:""}</div>
      ${lastT?`<a class="next-item" href="${url(last.s,last.l,last.t)}">${S[last.s].icon}<span><small>Continue · ${LEVELS[last.l]}</small><b>${esc(lastT.t)}</b></span>${ic("chev","end")}</a>`:`<p class="muted" style="margin:.4em 0 0">Open any topic and it will appear here, so you can pick up where the last lesson finished.</p>`}
      ${next?`<a class="next-item soft" href="${url(last.s,last.l,next.id)}">${ic("book","pad")}<span><small>Not taught yet</small><b>${esc(next.t)}</b></span>${ic("chev","end")}</a>`:""}
    </div>
    <div class="card flush">
      <div class="card-head"><span class="label">Courses · ${courses.length}</span><button class="more" id="manage">Manage →</button></div>
      <div class="course-row head"><span>Subject</span><span>Questions / avg score</span><span>Flashcards / confidence</span><span class="hide-sm">Topics taught</span><span></span></div>
      ${rows||`<p class="empty">No courses yet. Use <b>Manage</b> to add some.</p>`}
    </div>
    <div class="modal-bg" id="mdlg" hidden><div class="modal"><div class="row-between"><span class="label">Manage courses</span><button class="gear" id="mx" aria-label="Close">✕</button></div><p class="muted small">Pick what ${esc(c.name)} studies and the exam board for each.</p>
      ${ORDER.filter(k=>S[k]).map(s=>Object.keys(S[s].levels).map(l=>{const on=courses.some(x=>x.s===s&&x.l===l),bd=getBoard(s,l);return `<div class="mrow"><label class="chk"><input type="checkbox" data-c="${s}:${l}" ${on?"checked":""}> ${S[s].name} ${LEVELS[l]}</label><select class="sel" data-b="${s}:${l}"><option value="all">All boards</option>${S[s].levels[l].boards.map(b=>`<option value="${b.id}" ${b.id===bd?"selected":""}>${esc(b.name)}</option>`).join("")}</select></div>`;}).join("")).join("")}
      <div class="row-center"><button class="btn" id="msave">Save</button></div></div></div>
    <div class="section-label"><span class="label">Subjects</span></div>
    <div class="grid four">${subjCards}</div>
    <div class="section-label"><span class="label">Study tools</span></div>
    <div class="grid tiles">
      <a class="tile" href="${url("maths","gcse","circle-theorems","animate")}">${ic("play","t-ic")}<span><b>Animations</b><small>${animCount} interactive simulations</small></span>${ic("chev","end")}</a>
      <a class="tile" href="flashcards.html">${ic("cards","t-ic")}<span><b>Flashcards</b><small>Built-in decks and your own</small></span>${ic("chev","end")}</a>
      <a class="tile" href="exams.html?mode=mini">${ic("target","t-ic")}<span><b>Target test</b><small>10-question mini tests</small></span>${ic("chev","end")}</a>
      <a class="tile" href="exams.html?mode=full">${ic("clock","t-ic")}<span><b>Mock exams</b><small>Timed papers with mark schemes</small></span>${ic("chev","end")}</a>
      <a class="tile" href="compare.html">${ic("swap","t-ic")}<span><b>GCSE vs A-level</b><small>What changes and how topics link</small></span>${ic("chev","end")}</a>
      <a class="tile" href="tools.html">${ic("tools","t-ic")}<span><b>Session tools</b><small>Whiteboard, timer, graph plotter</small></span>${ic("chev","end")}</a>
    </div>
  </div>`;
  const dlg=$("#mdlg");$("#manage").onclick=()=>dlg.hidden=false;$("#mx").onclick=()=>dlg.hidden=true;dlg.onclick=e=>{if(e.target===dlg)dlg.hidden=true;};
  $("#msave").onclick=()=>{const sel=$$("[data-c]").filter(x=>x.checked).map(x=>{const [s,l]=x.dataset.c.split(":");return {s,l};});store.set("courses",sel);$$("[data-b]").forEach(x=>{const [s,l]=x.dataset.b.split(":");setBoard(s,l,x.value);});location.reload();};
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
  <div class="wrap">
    <div class="crumbs top"><a href="index.html">Home</a> / ${sub.name} / ${LEVELS[l]}</div>
    <div class="subject-hub" style="--c:var(--${s})">
      <div class="hub-title">${sub.icon}<div><span class="label">${LEVELS[l]}</span><h1>${sub.name}</h1></div><div class="tabs lvl-tabs">${Object.keys(sub.levels).map(k=>`<a class="${k===l?"on":""}" href="${url(s,k)}">${LEVELS[k]}</a>`).join("")}</div></div>
      <span class="label choose">Choose your exam board</span>
      <div class="board-tabs"><button data-b="all" class="${board==="all"?"on":""}">All boards</button>${lv.boards.map(b=>`<button data-b="${b.id}" class="${b.id===board?"on":""}" title="${esc(b.name)}">${esc(b.short||b.name)}</button>`).join("")}</div>
      <span class="label choose" id="reslab"></span>
      <div class="grid tiles">
        <a class="tile" href="#units">${ic("notes","t-ic")}<span><b>Revision Notes</b><small>Every topic, with worked examples</small></span>${ic("chev","end")}</a>
        <a class="tile" href="exams.html?mode=topic&s=${s}&l=${l}">${ic("q","t-ic")}<span><b>Exam Questions</b><small>Topic questions by difficulty</small></span>${ic("chev","end")}</a>
        <a class="tile" href="flashcards.html?s=${s}&l=${l}">${ic("cards","t-ic")}<span><b>Flashcards</b><small>Spaced repetition</small></span>${ic("chev","end")}</a>
        <a class="tile" href="exams.html?mode=mini&s=${s}&l=${l}">${ic("target","t-ic")}<span><b>Target Test</b><small>10-question mini test</small></span>${ic("chev","end")}</a>
        <a class="tile" href="exams.html?mode=full&s=${s}&l=${l}">${ic("clock","t-ic")}<span><b>Mock Exams</b><small>Timed full paper</small></span>${ic("chev","end")}</a>
        <a class="tile" href="compare.html#${s}">${ic("swap","t-ic")}<span><b>GCSE vs A-level</b><small>How the topics link up</small></span>${ic("chev","end")}</a>
      </div>
    </div>
    <div class="toolbar">
      ${hasGrades?`<select id="grade" class="sel" aria-label="Grade"><option value="">All grades</option><option value="f">Foundation (grades 1–5)</option><option value="h">Higher (grades 4–9)</option><option value="7">Grade 7+ topics</option></select>`:""}
      <select id="show" class="sel" aria-label="Show"><option value="">All topics</option><option value="todo">Not taught yet</option><option value="done">Taught</option><option value="r">Not yet confident</option><option value="a">Getting there</option><option value="g">Confident</option></select>
      <input id="filter" placeholder="Filter topics…">
    </div>
    <div class="progress"><span id="bar"></span></div><div class="muted small" id="barlab" style="margin:6px 0 16px"></div>
    <div id="boardinfo"></div><div id="units"></div>
  </div>`;
  const qCount={};topicsFor(s,l).forEach(t=>qCount[t.id]=questionsFor(s,l,t.id,{gen:1}).length);
  const render=()=>{const f=$("#filter").value.trim().toLowerCase(),show=$("#show").value,gr=$("#grade")?$("#grade").value:"";const b=lv.boards.find(x=>x.id===board);
    $("#reslab").textContent=(b?(b.short||b.name):"All boards")+" resources";
    $("#boardinfo").innerHTML=b?`<div class="block board-block"><h2>${esc(b.name)} · spec ${esc(b.code)}</h2>${b.papers?`<p><b>Exams:</b> ${esc(b.papers)}</p>`:""}${b.practicals?`<p><b>Practicals:</b> ${esc(b.practicals)}</p>`:""}${b.note?`<p class="muted">${esc(b.note)}</p>`:""}<p><a href="${b.url}" target="_blank" rel="noopener">Find the specification and past papers on the board's website →</a></p></div>`:`<p class="muted">Showing every topic. Pick a board to see its spec code and hide topics it doesn't cover.</p>`;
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
  $$(".board-tabs button").forEach(x=>x.onclick=()=>{board=x.dataset.b;setBoard(s,l,board);$$(".board-tabs button").forEach(y=>y.classList.toggle("on",y===x));render();});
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
  const tabs=[["learn","Learn"],an.length?["animate",`▶ Animation${an.length>1?"s":""} (${an.length})`]:null,["practise","Practise"],["cards","Flashcards"],["notes","Lesson notes"]].filter(Boolean);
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
        ${t.x?`<div class="block idea"><h2>In a nutshell</h2>${t.x.split("\n").map(x=>`<p>${fmt(x)}</p>`).join("")}</div>`:""}
        ${t.p?`<div class="block"><h2>Key points</h2><ul class="points">${t.p.map(x=>`<li>${fmt(x)}</li>`).join("")}</ul></div>`:""}
        ${t.an?`<div class="block analogy"><h2>Analogy</h2><p style="margin:0">${fmt(t.an)}</p></div>`:""}
        ${t.ex?`<div class="block example"><h2>Worked example</h2><div class="mono">${fmt(t.ex)}</div></div>`:""}
        ${revisionCards(s,l,id)}
        ${t.mis?`<div class="block"><h2>Common mistakes</h2><ul class="points">${t.mis.map(x=>`<li>${fmt(x)}</li>`).join("")}</ul></div>`:""}
        ${bnotes.length?`<div class="block"><h2>Exam board notes</h2><ul class="points">${bnotes.map(([k,v])=>`<li><b>${esc((lv.boards.find(b=>b.id===k)||{short:k}).short)}:</b> ${fmt(v)}</li>`).join("")}</ul></div>`:""}
        ${an.length?`<div class="block cta no-print"><b>See it move:</b> ${an.length} interactive animation${an.length>1?"s":""} for this topic. <button class="btn coral" data-go="animate">Open animations ▶</button></div>`:""}
        <div class="block cta no-print"><b>Ready to test it?</b> <button class="btn" data-go="practise">Practise questions</button> <a class="btn ghost" href="exams.html?mode=mini&s=${s}&l=${l}&t=${id}">Mini test on this topic</a> <button class="btn ghost" onclick="print()">Print notes</button></div>
      </section>
      <section data-pane="animate">${an.map((a,k)=>`<div class="sim" id="sim${k}" data-anim="${a}"></div>`).join("")}</section>
      <section data-pane="practise"><div class="block"><div class="row-between"><h2>Practice questions</h2><span>${s==="maths"||((window.QGEN_SCI||{})[s]||{})[id]||myCards(s,l,id).some(c=>c[0]==="q")?`<button class="btn coral" id="newq">↻ New questions</button>`:""}</span></div><p class="muted small">Answers are marked as you go. Numbers are accepted within rounding. Written answers are self-marked against the mark scheme.</p><div id="qlist"></div></div></section>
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
  function renderQs(){const all=questionsFor(s,l,id,{gen:6}).map(prepare);const own=shuffle(all.filter(q=>q.src==="cards")).slice(0,8);const items=[...all.filter(q=>q.src!=="cards"),...own];const box=$("#qlist");
    box.innerHTML=items.map((q,k)=>`<div class="question" data-k="${k}">${questionHTML(q,k)}<div class="qactions"><button class="btn small" data-check>Check</button><button class="btn ghost small" data-ms>Mark scheme</button><span class="verdict"></span></div><div class="ms" hidden><b>Mark scheme:</b> ${fmt(msText(q))}</div></div>`).join("")||`<p class="muted">No questions yet for this topic.</p>`;
    $$(".question",box).forEach(div=>{const q=items[+div.dataset.k];const v=$(".verdict",div);
      $("[data-ms]",div).onclick=()=>{$(".ms",div).hidden=!$(".ms",div).hidden;};
      $("[data-check]",div).onclick=()=>{let inp;if(q.type==="mcq"){const c=$("input:checked",div);if(!c){v.textContent="Pick an option first.";return;}inp=c.value;}else inp=$(".ansbox",div).value;
        const m=mark(q,inp);$(".ms",div).hidden=false;if(m===null){v.innerHTML=`Compare with the mark scheme. <button class="btn small" data-self="1">Got it</button> <button class="btn small ghost" data-self="0">Not yet</button>`;
          $$("[data-self]",v).forEach(b=>b.onclick=()=>{const ok=b.dataset.self==="1";div.classList.toggle("right",ok);div.classList.toggle("wrong",!ok);v.innerHTML=ok?`<span class="ok">✓ Got it</span>`:`<span class="bad">✗ Revisit this one</span>`;
            const h=store.get("practice",{});const key=`${s}:${l}:${id}`;h[key]=h[key]||[0,0];h[key][0]+=ok?1:0;h[key][1]+=1;store.set("practice",h);track(ok?10:2);});return;}
        v.innerHTML=m?`<span class="ok">✓ Correct (${m}/${q.m})</span>`:`<span class="bad">✗ Not quite (0/${q.m})</span>`;div.classList.toggle("right",!!m);div.classList.toggle("wrong",!m);
        const h=store.get("practice",{});const key=`${s}:${l}:${id}`;h[key]=h[key]||[0,0];h[key][0]+=m?1:0;h[key][1]+=1;store.set("practice",h);track(m?10:2);};});}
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

window.TH={myCards,track,streak,totalXP,setTheme,ic,S,ORDER,LEVELS,qs,$,$$,esc,fmt,shuffle,raw,store,students,cur,topicsFor,findTopic,anims,url,isDone,conf,getBoard,setBoard,questionsFor,prepare,mark,msText,questionHTML,DIFF,cardsForTopic,header,home,subject,topic,searchBox};
})();
