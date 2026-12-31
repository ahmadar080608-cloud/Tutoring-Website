/* Veloce core: students, storage, questions, flashcard sources, header and the home / subject / topic pages.
   Content: js/data/*.js · Animations: js/anims*.js · Questions: js/q-*.js */
(function(){
const S=window.SUBJECTS||{};
const ORDER=["maths","chemistry","biology","physics"];
const LEVELS={gcse:"GCSE",alevel:"A-level"};
const qs=new URLSearchParams(location.search);
const $=(sel,el=document)=>el.querySelector(sel);
const $$=(sel,el=document)=>[...el.querySelectorAll(sel)];
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmt=s=>esc(s).replace(/\[\[img:(https:\/\/remnote-user-data\.s3\.amazonaws\.com\/[^\]\s]+)\]\]/g,'<img class="card-img" src="$1" alt="" loading="lazy">').replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/`(.+?)`/g,'<code class="mono">$1</code>').replace(/\{\^([^{}]+)\}/g,"<sup>$1</sup>").replace(/(\d)\^([−-]?\d+|[a-z](?![a-z]))/g,"$1<sup>$2</sup>").replace(/\{v:([^{},]+),([^{},]+)\}/g,'<span class="cv"><span>$1</span><i>,</i><span>$2</span></span>').replace(/\{_([^{}]+)\}/g,"<sub>$1</sub>").replace(/\{([^{}]+?)\/\/([^{}]+?)\}/g,'<span class="fr"><span>$1</span><i>/</i><span>$2</span></span>').replace(/\{(\d+),(-?\d+),([A-Za-z]+)\}/g,(_,a,z,x)=>`<span class="nuc"><span class="nz"><sup>${a}</sup><sub>${z.replace("-","−")}</sub></span>${x}</span>`).replace(/\[\[mf:(\w+)\]\]/g,(_,k)=>`<span class="mfig">${(window.MF||{})[k]||""}</span>`).replace(/\n/g,"<br>");
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};

/* ---------- storage, namespaced per student ---------- */
const CL=window.CLOUD||{on:false};
const sidOf=k=>{const m=/^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}):(.+)$/.exec(k);return m?[m[1],m[2]]:null;};
const raw={get(k,d){try{const v=localStorage.getItem("th:"+k);return v===null?d:JSON.parse(v);}catch(e){return d;}},
  set(k,v){try{localStorage.setItem("th:"+k,JSON.stringify(v));}catch(e){}const p=CL.me&&sidOf(k);if(p)CL.queue(p[0],p[1],v);},
  del(k){try{localStorage.removeItem("th:"+k);}catch(e){}const p=CL.me&&sidOf(k);if(p)CL.queue(p[0],p[1],null,true);}};
/* Signed in: a tutor's list is their students (plus "Just me" for their own practice); a student only has themselves. */
/* Tutor view: signed-in tutors always; without accounts, whoever switches it on in this browser. */
const tutorView=()=>CL.me?CL.me.role==="tutor":!!raw.get("tutorView",false);
const teachingSomeone=()=>tutorView()&&!(CL.me&&cur().id===CL.me.id);
function students(){if(CL.me){if(CL.me.role==="student")return[{id:CL.me.id,name:CL.me.name}];return[...CL.roster.map(s=>({id:s.id,name:s.name})),{id:CL.me.id,name:"Just me (no student)"}];}
  let l=raw.get("students",null);if(!l||!l.length){l=[{id:"s1",name:"My student"}];raw.set("students",l);raw.set("cur","s1");
  try{Object.keys(localStorage).filter(k=>/^th:(done|board):/.test(k)).forEach(k=>{localStorage.setItem("th:s1:"+k.slice(3),localStorage.getItem(k));});}catch(e){}}return l;}
const cur=()=>{const l=students();const c=raw.get("cur",l[0].id);return l.find(s=>s.id===c)||l[0];};
const store={get:(k,d)=>raw.get(cur().id+":"+k,d),set:(k,v)=>raw.set(cur().id+":"+k,v),del:k=>raw.del(cur().id+":"+k)};
const doneKey=(s,l,t)=>`done:${s}:${l}:${t}`;
const isDone=(s,l,t)=>store.get(doneKey(s,l,t),false);
const conf=(s,l,t)=>store.get(`conf:${s}:${l}:${t}`,"");
const getBoard=(s,l)=>store.get(`board:${s}:${l}`,"all");
const setBoard=(s,l,b)=>store.set(`board:${s}:${l}`,b);

/* ---------- content helpers ---------- */
/* Boards with their own version of a topic (title, notes and quick questions) get that version. */
const fitT=(s,l,t)=>{const x=window.FIT?window.FIT.topic(s,l,getBoard(s,l),t):t;return window.FULL?FULL.topicFor(s,l,x):x;};
/* topics grouped and ordered for a board (js/data/layouts.js); anything not placed goes to "Other topics" */
function unitsFor(s,l,board){const lv=S[s]&&S[s].levels[l];if(!lv)return[];
  const all={};lv.units.forEach(u=>u.topics.forEach(t=>all[t.id]=fitT(s,l,t)));
  const lay=((window.LAYOUTS||{})[s]||{})[l]||{};const rows=lay[board]||lay.default;
  if(!rows)return lv.units.map(u=>({grp:"",name:u.name,topics:u.topics}));
  const used=new Set();const out=rows.map(([grp,name,ids])=>{const labelled=ids.some(x=>Array.isArray(x));
    const entries=labelled?ids.map(x=>Array.isArray(x)?{label:x[0],topic:all[x[1]]}:{label:null,topic:all[x]}).filter(e=>e.topic):null;
    const raw=ids.map(x=>Array.isArray(x)?x[1]:x);
    return {grp,name,entries,topics:raw.filter(i=>all[i]&&!used.has(i)&&used.add(i)).map(i=>all[i])};});
  const rest=Object.values(all).filter(t=>!used.has(t.id));if(rest.length)out.push({grp:"More",name:"Other topics",topics:rest});
  return out;}
const gone=(s,l,id,part)=>!!(window.FULL&&FULL.gone(s,l,id,part));
function topicsFor(s,l,board,every){const out=[];if(!board)board=getBoard(s,l);
  unitsFor(s,l,board).forEach(u=>u.topics.forEach(t=>{if(board&&board!=="all"&&t.only&&!t.only.includes(board))return;if(!every&&gone(s,l,t.id))return;out.push({...t,unit:u.name,grp:u.grp});}));return out;}
const findTopic=(s,l,id)=>topicsFor(s,l,"all",true).find(t=>t.id===id);
const anims=t=>[].concat(t.anim||[]).filter(a=>(window.ANIMS||{})[a]);
const url=(s,l,t,tab,part)=>t?`topic.html?s=${s}&l=${l}&t=${t}${tab?"&tab="+tab:""}${part?"&part="+part:""}`:`subject.html?s=${s}&l=${l}`;

/* ---------- questions ---------- */
function questionsFor(s,l,t,{gen=3}={}){const topic=findTopic(s,l,t);if(!topic)return[];const out=[];
  const G=((s==="maths"?window.QGEN:(window.QGEN_SCI||{})[s])||{})[t]||[];
  const per=s==="maths"?Math.max(1,Math.ceil(gen/Math.max(1,G.length))):1;
  G.forEach((f,i)=>{for(let k=0;k<per;k++){try{const q=f();q.src="gen";q.fid=i;out.push(q);}catch(e){}}});
  (((window.QBANK||{})[s]||{})[t]||[]).forEach(b=>{const [d,q,right,...rest]=b;const ex=rest.pop();out.push({q,type:"mcq",opts:[right,...rest],ans:0,ms:ex,m:1,d,src:"bank"});});
  if(window.FULL)out.push(...FULL.questions(s,l,t));
  if(window.FIT&&window.FIT.has(s,l,getBoard(s,l))){const b=getBoard(s,l);for(let i=out.length-1;i>=0;i--)if((out[i].src==="gen"||out[i].src==="bank")&&!window.FIT.question(s,l,b,out[i]))out.splice(i,1);}
  if(topic.q&&!(window.FIT&&!window.FIT.question(s,l,getBoard(s,l),{q:topic.q,ms:topic.a})))out.push({q:topic.q,type:"text",ms:topic.a,m:2,d:2,src:"check"});
  const mix=window.FULL?FULL.mix(s,l,t):"";if(mix)for(let i=out.length-1;i>=0;i--)if(out[i].src!=="spec"){if(mix==="cut")out.splice(i,1);else out[i].hi=true;}
  myCards(s,l,t).forEach((c,i)=>{const [kind,f,b,,src,m,d]=c;if(kind==="q")out.push({q:f,type:"text",ms:b,m,d,src:"cards",from:src,cid:i});});
  return out.map(q=>({...q,s,l,t,topic:topic.t}));}
function prepare(q){if(q.type!=="mcq"||q._ready)return q;const idx=shuffle(q.opts.map((_,i)=>i));return{...q,opts:idx.map(i=>q.opts[i]),ans:idx.indexOf(q.ans),_ready:true};}
const DIFF=["","Easy","Medium","Hard"];
function mark(q,input){if(q.acc)return window.MX&&MX.same(input,q.acc)?q.m:0;if(q.type==="num"){const v=parseFloat(String(input).replace("−","-").replace(/[^0-9.eE+\-]/g,""));if(!isFinite(v))return 0;return Math.abs(v-q.ans)<=q.tol?q.m:0;}
  if(q.type==="mcq")return +input===q.ans?q.m:0;return null;}
function questionHTML(q,i,{showMarks=true,name="q"+i}={}){
  const head=`<div class="qhead"><span class="qnum">${i+1}</span><span class="badge ${["","g","","r"][q.d]||""}">${DIFF[q.d]||""}</span>${showMarks?`<span class="marks">[${q.m} mark${q.m>1?"s":""}]</span>`:""}</div>`;
  let body=`<p class="qtext">${fmt(q.q)}</p>`;
  if(q.type==="mcq")body+=`<div class="opts">${q.opts.map((o,k)=>`<label class="opt"><input type="radio" name="${name}" value="${k}"><span>${fmt(o)}</span></label>`).join("")}</div>`;
  else if(q.type==="num")body+=q.acc?`<input class="ansbox" name="${name}" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="${/[²³⁴-⁹]|\{\^/.test(q.ans)?"Type a power with ^, so x² is x^2":/√/.test(q.ans)?"Type a root as sqrt, so √2 is sqrt2":/\/\//.test(q.ans)?"Type a fraction with /, so ¾ is 3/4":"Your answer"}">`:`<input class="ansbox" name="${name}" inputmode="decimal" placeholder="Your answer">`;
  else body+=`<textarea class="ansbox" name="${name}" rows="3" placeholder="Write your answer, then check it against the mark scheme"></textarea>`;
  return head+body;}
const msText=q=>q.type==="mcq"?`Answer: ${q.opts[q.ans]}. ${q.ms||""}`:q.type==="num"?`Answer: ${q.ans}. ${q.ms||""}`:(q.ms||"");

/* ---------- flashcard sources ---------- */
function cardsForTopic(s,l,t){const tp=findTopic(s,l,t);if(!tp)return[];const out=[];let k=0;
  if(tp.fit)return tp.fc.map(c=>({id:`b:${s}:${l}:${t}:${c.u}`,f:c.f,b:c.b,type:"qa",topic:tp.t}));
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
/* One spaced-repetition rating: 0 again, 1 hard, 2 good, 3 easy. */
function rateCard(id,r){const DAY=864e5,BOX=[0,1,3,7,14,30],R=store.get("sr",{}),c=R[id]||{box:0,due:0};
  if(r===0){c.box=0;c.due=Date.now();}else if(r===1)c.due=Date.now()+DAY;else{c.box=Math.min(BOX.length-1,c.box+(r===3?2:1));const dte=daysToExam(),cap=dte&&dte>0?Math.max(1,Math.round(dte*0.15)):99;c.due=Date.now()+Math.min(BOX[c.box],cap)*DAY;}
  c.last=Date.now();R[id]=c;store.set("sr",R);track(2);}
function bindConf(div){$$("[data-conf]",div).forEach(b=>b.onclick=()=>{$$("[data-conf]",div).forEach(x=>x.classList.toggle("on",x===b));div.dataset.conf=b.dataset.conf;});}
function confOf(div){return div.dataset.conf==null?null:+div.dataset.conf;}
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
  pencil:'<path d="M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3"/>',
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
const LOGO=`<svg class="logo" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="11" fill="#0F5C5C"/><path transform="translate(23.5 25) rotate(48) scale(0.78)" d="M0 -18C2 -17 3 -15 3.2 -12C8 -14 18 -12 28 1C20 -2.5 12 -3 4 -1.5C4.2 3 3.5 7 2.8 10C4 15 6.5 21 9.5 27C5.5 22 2 17 0 13.5C-2 17 -5.5 22 -9.5 27C-6.5 21 -4 15 -2.8 10C-3.5 7 -4.2 3 -4 -1.5C-12 -3 -20 -2.5 -28 1C-18 -12 -8 -14 -3.2 -12C-3 -15 -2 -17 0 -18z" fill="#FFFFFF"/></svg>`;

/* ---------- learning record: attempts, mastery, mistakes, weekly goal ----------
   Mastery ladder (Khan-style): Attempted → Familiar → Proficient → Mastered.
   "Mastered" needs strong recent accuracy AND correct answers on two different days (delayed recall). */
const LEVELS_M=["Not started","Attempted","Familiar","Proficient","Mastered"];
function recordAttempt(s,l,t,ok,o={}){const lg=store.get("log",[]);lg.push({k:`${s}:${l}:${t}`,ok:ok?1:0,c:o.c==null?null:o.c,ts:Date.now()});store.set("log",lg.slice(-4000));
  if(!ok&&o.q){const ms=store.get("mistakes",[]);const sig=(o.q.q||"").slice(0,120);if(!ms.some(m=>!m.fixed&&m.sig===sig)){ms.unshift({s,l,t,sig,q:o.q,ts:Date.now(),fixed:0,c:o.c==null?null:o.c});store.set("mistakes",ms.slice(0,300));}}}
function mastery(s,l,t){const k=`${s}:${l}:${t}`;const a=store.get("log",[]).filter(x=>x.k===k);if(!a.length)return 0;
  const last=a.slice(-8),acc=last.reduce((x,y)=>x+y.ok,0)/last.length;
  const days=new Set(a.filter(x=>x.ok).map(x=>dayKey(new Date(x.ts))));const lastOk=Math.max(0,...a.filter(x=>x.ok).map(x=>x.ts));
  let lv=1;if(a.length>=3&&acc>=.5)lv=2;if(a.length>=5&&acc>=.7)lv=3;if(lv===3&&acc>=.8&&days.size>=2)lv=4;
  if(lv===4&&Date.now()-lastOk>40*864e5)lv=3;return lv;}
function weekDays(){const act=activity();const mon=new Date();mon.setHours(0,0,0,0);mon.setDate(mon.getDate()-((mon.getDay()+6)%7));let n=0;for(let i=0;i<7;i++){const d=new Date(mon);d.setDate(mon.getDate()+i);if(act[dayKey(d)])n++;}return n;}
const weekGoal=()=>store.get("weekGoal",4);
const examDate=()=>store.get("examDate","");
function daysToExam(){const d=examDate();if(!d)return null;return Math.ceil((new Date(d+"T09:00")-Date.now())/864e5);}
function attemptsThisWeek(){const mon=new Date();mon.setHours(0,0,0,0);mon.setDate(mon.getDate()-((mon.getDay()+6)%7));return store.get("log",[]).filter(x=>x.ts>=mon.getTime()).length;}

/* ---------- reading settings (theme, size, font, spacing) ---------- */
const THEMES=[["paper","Paper","#FBF8F3","#0F5C5C"],["sepia","Sepia","#F4ECDD","#7A4E2D"],["night","Night","#16181A","#5FB3A8"],["contrast","High contrast","#FFFFFF","#000000"],["system","Match device","#FBF8F3","#16181A"]];
const readPrefs=()=>{try{return JSON.parse(localStorage.getItem("th-read")||"{}")}catch(e){return {}}};
const getTheme=()=>{try{return localStorage.getItem("th-theme")||"paper"}catch(e){return "paper"}};
function applyRead(){const d=document.documentElement,t=getTheme(),r=readPrefs();d.dataset.theme=t==="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"night":"paper"):t;["size","font","space"].forEach(k=>{if(r[k])d.dataset[k]=r[k];else delete d.dataset[k];});}
function setTheme(t){try{localStorage.setItem("th-theme",t)}catch(e){}applyRead();}
function setRead(k,v){const r=readPrefs();r[k]=v;try{localStorage.setItem("th-read",JSON.stringify(r))}catch(e){}applyRead();}
IC.aa='<path d="M3 19l5-14 5 14M5 14h6"/><path d="M15 19v-.5a3 3 0 0 1 3-3h3V19M21 15.5v-2a2.5 2.5 0 0 0-5 0"/>';
IC.review='<path d="M4 12a8 8 0 1 1 2.3 5.7"/><path d="M4 18v-6h6"/>';

/* ---------- sidebar / footer ---------- */
function header(active){
  applyRead();document.body.classList.add("has-side");
  const l=students(),c=cur(),wd=weekDays(),wg=weekGoal();const role=CL.me?CL.me.role:"";const tv=tutorView();document.body.classList.toggle("tutor-view",tv);
  const hwDue=role==="student"?CL.cachedHomework(CL.me.id).filter(h=>h.status!=="done").length:0;
  const openMist=store.get("mistakes",[]).filter(m=>!m.fixed).length;
  const navBtn=(href,icn,label,key,extra="")=>`<a href="${href}" class="nv ${active===key?"on":""}" ${active===key?'aria-current="page"':""}>${ic(icn)}<span>${label}</span>${extra}</a>`;
  const subs=mySubjects().map(k=>`<a href="${url(k,myLevel(k))}" class="nv child ${active===k?"on":""}" style="--c:var(--${k})"><i class="dot-s"></i><span>${S[k].name}</span></a>`).join("");
  const dots=Array.from({length:7},(_,i)=>`<i class="${i<wd?"on":""} ${i===wg-1?"goal":""}"></i>`).join("");
  document.body.insertAdjacentHTML("afterbegin",`
  <a class="skip-link" href="#app">Skip to content</a>
  <header class="side-nav">
    <a class="brand" href="index.html">${LOGO}<span><span class="t1">Veloce</span><span class="t2">GCSE &amp; A-level</span></span></a>
    <div class="head-search"><span class="sico">${ic("search")}</span><input id="hq" placeholder="Search topics" autocomplete="off" aria-label="Search topics"><kbd>Ctrl K</kbd><div class="results" id="hres" hidden></div></div>
    <nav aria-label="Main">
      ${tv?`
      ${navBtn("index.html","home","Teaching","home")}
      <div class="nv-group" id="pickLbl">Teaching now</div>
      <div class="stu-list" role="group" aria-labelledby="pickLbl">${l.map(s=>{const me=CL.me&&s.id===CL.me.id;return `<button class="nv stu-pick ${s.id===c.id?"on":""} ${me?"none":""}" data-stu="${s.id}" ${s.id===c.id?'aria-current="true"':""}><i class="ava" aria-hidden="true">${me?"–":esc((s.name.trim()[0]||"?").toUpperCase())}</i><span>${me?"No student":esc(s.name)}</span></button>`;}).join("")}</div>
      <button class="nv stu-add" id="stuAdd"><i class="ava" aria-hidden="true">+</i><span>Add a student</span></button>
      ${navBtn("students.html","users","Homework and profiles","students")}
      ${teachingSomeone()?navBtn("review.html","review",esc(c.name.split(" ")[0])+"'s review","review",openMist?`<b class="nbadge" title="Mistakes to fix">${openMist}</b>`:""):""}
      <div class="nv-group">Subjects</div>${subs}
      <div class="nv-group">More</div>
      ${navBtn("tools.html","tools","Whiteboard and tools","tools")}
      ${navBtn("compare.html","swap","GCSE vs A-level","compare")}
      ${navBtn("about.html","book","About this site","about")}
`:`
      ${navBtn("index.html","home","Home","home")}
      ${navBtn("review.html","review","Review","review",openMist?`<b class="nbadge" title="Mistakes to fix">${openMist}</b>`:"")}
      <div class="nv-group">Subjects</div>${subs}
      <div class="nv-group">Practise</div>
      ${navBtn("flashcards.html","cards","Flashcards","flash")}
      ${navBtn("exams.html","exam","Exams","exams")}
      <div class="nv-group">More</div>
      ${myCourses()?"":navBtn("compare.html","swap","GCSE vs A-level","compare")}
      ${navBtn("tools.html","tools","Session tools","tools")}
      ${role==="student"?navBtn("homework.html","exam","Homework","homework",hwDue?`<b class="nbadge" title="Homework to do">${hwDue}</b>`:""):navBtn("students.html","users",role==="tutor"?"My students":"Students","students")}
      ${navBtn("about.html","book","About this site","about")}
`}
    </nav>
    <div class="side-foot">
      ${tv?"":`<a class="week-mini" href="review.html?tab=plan" title="Days practised this week (goal ${wg})"><span class="wdots">${dots}</span><span><b>${wd}/${wg}</b> days this week</span></a>`}
      <div class="side-row">${role==="student"?`<span class="stu-sel me-name">${ic("users")}<span>${esc(CL.me.name)}</span></span>`:tv?"":`<label class="stu-sel" title="Current student">${ic("users")}<select id="stuSel" aria-label="Current student">${l.map(s=>`<option value="${s.id}" ${s.id===c.id?"selected":""}>${esc(s.name)}</option>`).join("")}<option value="__new">+ Add student…</option></select></label>`}<button class="gear" id="gear" aria-label="Reading settings" title="Reading settings">${ic("aa")}${tv?"<span>Reading settings</span>":""}</button></div>
      <div class="acct">${CL.me?`<span>${role==="tutor"?"Tutor: ":""}<b>${esc(CL.me.name||CL.me.username||"")}</b> · <span id="syncState" class="muted">Saved</span></span><button class="more" id="signout">Sign out</button>`:`<span class="muted">${tv?"Tutor view":"Saved in this browser"}</span><span class="row2" style="gap:10px">${CL.on?`<a class="more" href="login.html">Sign in</a>`:""}<button class="more" id="tvSwitch">${tv?"Student view":"I'm a tutor"}</button></span>`}</div>
      ${role!=="student"?`<button class="lesson-btn" id="lessonOn" title="Hide the menus for teaching on a shared screen (L)">${ic("play")}<span>Lesson mode</span></button>`:""}
    </div>
  </header>
  <div class="top-bar"><a class="brand" href="index.html">${LOGO}<span><span class="t1">Veloce</span></span></a><button class="gear" id="msearch" aria-label="Search">${ic("search")}</button><button class="gear" id="gear2" aria-label="Reading settings">${ic("aa")}</button></div>
  <nav class="tab-bar" aria-label="Main">
    <a href="index.html" class="${active==="home"?"on":""}">${ic("home")}<span>${tv?"Teaching":"Home"}</span></a>
    ${tv?`<a href="students.html" class="${active==="students"?"on":""}">${ic("users")}<span>Students</span></a>`:`<a href="review.html" class="${active==="review"?"on":""}">${ic("review")}<span>Review</span></a>`}
    <button id="tbsub" class="${ORDER.includes(active)?"on":""}">${ic("book")}<span>Subjects</span></button>
    ${tv?`<a href="tools.html" class="${active==="tools"?"on":""}">${ic("tools")}<span>Tools</span></a>`:`<a href="flashcards.html" class="${active==="flash"?"on":""}">${ic("cards")}<span>Cards</span></a>`}
    <button id="tbmore">${ic("menu")}<span>More</span></button>
  </nav>
  <div class="modal-bg" id="thm" hidden><div class="modal" role="dialog" aria-label="Reading settings"><div class="row-between"><h2 class="m0">Reading settings</h2><button class="gear" id="thx" aria-label="Close">✕</button></div>
    <p class="label">Colours</p><div class="theme-grid">${THEMES.map(([k,n,b,a])=>`<button class="theme-opt ${getTheme()===k?"on":""}" data-t="${k}"><span class="sw" style="background:linear-gradient(135deg,${b} 58%,${a} 58%)"></span>${n}</button>`).join("")}</div>
    ${[["size","Text size",[["","Standard"],["l","Large"],["xl","Larger"]]],["font","Font",[["","Atkinson Hyperlegible"],["lexend","Lexend"],["system","System font"]]],["space","Spacing",[["","Normal"],["wide","Wide"]]]].map(([k,lab,o])=>`<p class="label">${lab}</p><div class="seg" data-k="${k}">${o.map(([v,n])=>`<button data-v="${v}" class="${(readPrefs()[k]||"")===v?"on":""}">${n}</button>`).join("")}</div>`).join("")}
    <p class="muted small">Saved on this device. Atkinson Hyperlegible and Lexend are designed for easy reading; wide spacing can help with dyslexia.</p></div></div>`);
  if($("#tvSwitch"))$("#tvSwitch").onclick=()=>{raw.set("tutorView",!tv);location.href=tv?"index.html":"index.html";};
  if($("#signout"))$("#signout").onclick=async()=>{if(!confirm("Sign out? Your work is saved to your account."))return;await CL.signOut();location.href="index.html";};
  const lessonSet=v=>{document.body.classList.toggle("lesson-mode",v);try{sessionStorage.setItem("veloce:lesson",v?"1":"")}catch(e){}};
  if(!$("#lessonOff"))document.body.insertAdjacentHTML("beforeend",`<button class="lesson-off" id="lessonOff">Exit lesson mode</button>`);
  if(active!=="login")document.body.insertAdjacentHTML("beforeend",`<button class="board-fab no-print" data-board title="Whiteboard (W)" aria-label="Whiteboard">${ic("pencil")}</button>`);
  if($("#lessonOn"))$("#lessonOn").onclick=()=>lessonSet(true);$("#lessonOff").onclick=()=>lessonSet(false);
  try{if(sessionStorage.getItem("veloce:lesson")&&role!=="student")lessonSet(true);}catch(e){}
  document.addEventListener("keydown",e=>{if(e.key.toLowerCase()==="l"&&!e.ctrlKey&&!e.metaKey&&!/input|textarea|select/i.test(e.target.tagName)&&role!=="student")lessonSet(!document.body.classList.contains("lesson-mode"));});
  const addStudent=()=>{if(CL.me){location.href="students.html#add";if(/students\.html$/.test(location.pathname))location.reload();return;}const n=prompt("Student's name?");if(n&&n.trim()){const id="s"+Date.now();raw.set("students",[...students(),{id,name:n.trim()}]);raw.set("cur",id);}location.reload();};
  const switchTo=id=>{raw.set("cur",id);
    // If the open page is for a subject this student doesn't do, go to the start page instead.
    const go=()=>{const s=qs.get("s"),lv=qs.get("l")||"gcse";if(s&&S[s]&&!studies(s,lv))location.href="index.html";else location.reload();};
    if(CL.me)CL.pull(id).catch(()=>{}).finally(go);else go();};
  if($("#stuSel"))$("#stuSel").onchange=e=>{if(e.target.value==="__new"){addStudent();return;}e.target.disabled=true;switchTo(e.target.value);};
  $$("[data-stu]").forEach(b=>b.onclick=()=>{if(b.dataset.stu===c.id){document.body.classList.remove("nav-open");return;}$$("[data-stu]").forEach(x=>{x.disabled=true;x.classList.toggle("on",x===b);});switchTo(b.dataset.stu);});
  if($("#stuAdd"))$("#stuAdd").onclick=addStudent;
  const thm=$("#thm");[$("#gear"),$("#gear2")].forEach(g=>g.onclick=()=>{thm.hidden=false;$(".theme-opt.on",thm)?.focus();});$("#thx").onclick=()=>thm.hidden=true;thm.onclick=e=>{if(e.target===thm)thm.hidden=true;};
  $$(".theme-opt").forEach(b=>b.onclick=()=>{setTheme(b.dataset.t);$$(".theme-opt").forEach(x=>x.classList.toggle("on",x===b));});
  $$("#thm .seg").forEach(g=>$$("button",g).forEach(b=>b.onclick=()=>{setRead(g.dataset.k,b.dataset.v);$$("button",g).forEach(x=>x.classList.toggle("on",x===b));}));
  const openSide=()=>document.body.classList.toggle("nav-open");$("#tbsub").onclick=openSide;$("#tbmore").onclick=openSide;
  document.addEventListener("click",e=>{if(document.body.classList.contains("nav-open")&&!e.target.closest(".side-nav,.tab-bar"))document.body.classList.remove("nav-open");});
  searchBox($("#hq"),$("#hres"));
  const focusSearch=()=>{if(innerWidth<=900)document.body.classList.add("nav-open");$("#hq").focus();};
  $("#msearch").onclick=e=>{e.stopPropagation();focusSearch();};
  document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();focusSearch();}if(e.key==="Escape"){thm.hidden=true;document.body.classList.remove("nav-open");}});
  document.body.insertAdjacentHTML("beforeend",`<footer class="site-foot"><div class="wrap"><span>I made this for the students I tutor. <a href="about.html">About this site</a>.</span><span class="muted">${CL.me?"Your progress is saved to your account, so it's there on any device.":`Progress is saved in this browser, one record per student. ${CL.on?`<a href="login.html">Sign in</a> to keep it on any device.`:`Back it up from <a href="students.html">Students</a>, then Export.`}`} Last updated December 2026.</span></div></footer>`);
}

/* ---------- HOME ---------- */
function courseStats(s,l){
  const ts=topicsFor(s,l,getBoard(s,l));const lad=[0,0,0,0,0];ts.forEach(t=>lad[mastery(s,l,t.id)]++);
  const lg=store.get("log",[]).filter(x=>x.k.startsWith(s+":"+l+":"));const last=lg.slice(-30);
  const avg=last.length?Math.round(100*last.reduce((a,x)=>a+x.ok,0)/last.length):null;
  const sr=store.get("sr",{});const seen=Object.keys(sr).filter(k=>k.startsWith(`b:${s}:${l}:`)).length;
  const due=Object.entries(sr).filter(([k,v])=>k.startsWith(`b:${s}:${l}:`)&&v.due<=Date.now()).length;
  return {att:lg.length,avg,seen,due,lad,total:ts.length,done:ts.filter(t=>isDone(s,l,t.id)).length};}
/* Students only see the courses they study. A tutor sees the picked student's courses (from their profile), and everything when nobody is picked.
   Anyone with no courses set sees everything. */
const courseOf=(s,l)=>((store.get("profile",null)||{}).courses||[]).find(c=>c.s===s&&c.l===l);
/* Spec code, papers and the board's own page. Shown with a student's courses, not on the topic list. */
function specInfo(s,l){const c=courseOf(s,l),bd=(c&&c.board)||getBoard(s,l),b=S[s].levels[l].boards.find(x=>x.id===bd);if(!b)return "";
  return `<details class="spec"><summary>${S[s].name} ${LEVELS[l]}: ${esc(b.name)}, spec ${esc(b.code)}</summary>${b.papers?`<p>${esc(b.papers)}</p>`:""}${b.practicals?`<p>${esc(b.practicals)}</p>`:""}${b.note?`<p class="muted">${esc(b.note)}</p>`:""}<p><a href="${b.url}" target="_blank" rel="noopener">Specification and past papers on the board's website</a></p></details>`;}
const specList=()=>{const h=(myCourses()||[]).map(c=>specInfo(c.s,c.l)).join("");return h?`<section class="sec"><div class="sec-head"><h2>Exam specifications</h2></div>${h}</section>`:"";};
function myCourses(){const tv=tutorView();if(tv&&!teachingSomeone())return null;const p=tv&&store.get("profile",null);const c=(p&&p.courses&&p.courses.length?p.courses:store.get("courses",null)||[]).filter(x=>S[x.s]&&S[x.s].levels[x.l]);return c.length?c:null;}
const studies=(s,l)=>{const c=myCourses();return !c||c.some(x=>x.s===s&&(!l||x.l===l));};
const mySubjects=()=>ORDER.filter(k=>S[k]&&studies(k));
const myLevels=s=>Object.keys(S[s].levels).filter(l=>studies(s,l));
const myLevel=s=>{const v=myLevels(s),last=store.get("lastLevel:"+s,"gcse");return v.includes(last)?last:v[0]||last;};
const defaultCourses=()=>ORDER.filter(k=>S[k]).map(s=>({s,l:store.get("homeLevel","gcse")}));
function home(){
  if(tutorView()&&window.TUTOR&&TUTOR.home){header("home");TUTOR.home();return;}
  header("home");const c=cur();
  const last=store.get("lastTopic",null);
  const lastT=last&&S[last.s]&&findTopic(last.s,last.l,last.t);
  let next=null;if(lastT){next=topicsFor(last.s,last.l).find(t=>!isDone(last.s,last.l,t.id)&&t.id!==last.t);}
  const courses=store.get("courses",null)||defaultCourses();
  const act=activity();const mon=new Date();mon.setDate(mon.getDate()-((mon.getDay()+6)%7));
  const week=["M","T","W","T","F","S","S"].map((d,i)=>{const x=new Date(mon);x.setDate(mon.getDate()+i);const k=dayKey(x);return `<span class="day ${act[k]?"hit":""} ${k===dayKey()?"is-today":""}" title="${x.toDateString()}${act[k]?" · practised":""}">${d}</span>`;}).join("");
  const hr=new Date().getHours();const greet=hr<12?"Good morning":hr<18?"Good afternoon":"Good evening";
  const wd=weekDays(),wg=weekGoal(),dte=daysToExam();
  const sr=store.get("sr",{}),dueCards=Object.values(sr).filter(x=>x.due<=Date.now()).length;
  const mist=store.get("mistakes",[]).filter(m=>!m.fixed).length;
  const rev=window.LEARN?LEARN.nextReviews():{due:[],weak:[]};
  const wkMsg=wd>=wg?"Weekly goal reached. Anything more is a bonus.":wd?`${wg-wd} more day${wg-wd>1?"s":""} to reach this week's goal.`:"A short session today starts this week's goal.";
  const prof=store.get("profile",null);const focus=((prof&&prof.focus)||[]).map(f=>({...f,T:findTopic(f.s,f.l,f.t)})).filter(f=>f.T&&S[f.s]);
  const rows=courses.filter(x=>S[x.s]&&S[x.s].levels[x.l]).map(({s,l})=>{const k=courseStats(s,l),bd=getBoard(s,l),b=S[s].levels[l].boards.find(x=>x.id===bd);const pc0=prof&&(prof.courses||[]).find(x=>x.s===s&&x.l===l);
    const pc=k.avg==null?"":k.avg>=70?"good":k.avg>=40?"mid":"low";
    return `<a class="course-row" href="${url(s,l)}" style="--c:var(--${s})"><span class="cr-sub">${S[s].icon}<span><b>${S[s].name}</b><small>${LEVELS[l]} · ${b?esc(b.short||b.name):"All boards"}${pc0&&pc0.tier?` · ${pc0.tier==="h"?"Higher":"Foundation"}`:""}${pc0&&pc0.target?` · aiming for ${esc(pc0.target)}`:""}</small></span></span>
      <span class="cr-lad"><em class="lbl">Mastery</em>${window.LEARN?LEARN.ladder(s,l).html:""}<small>${k.lad[4]} of ${k.total} mastered</small></span>
      <span class="cr-num"><em class="lbl">Recent accuracy</em>${k.avg==null?`<span class="tilde">Not started</span>`:`<span class="score ${pc}">${k.avg}%</span><small class="muted">${k.att} answers</small>`}</span>
      <span class="cr-num hide-sm"><span>${k.due?`<b>${k.due}</b> cards due`:`<span class="muted">${k.seen} cards seen</span>`}</span></span><span class="chev">${ic("chev")}</span></a>`;}).join("");
  const subjCards=ORDER.filter(k=>S[k]).map(k=>`<li style="--c:var(--${k})"><i class="dot-s"></i><b>${S[k].name}</b>${Object.keys(S[k].levels).map(l=>`<a href="${url(k,l)}">${LEVELS[l]}</a>`).join(`<span class="muted">·</span>`)}</li>`).join("");
  $("#app").innerHTML=`
  <div class="wrap home">
    <section class="hero">
      <div class="hero-main">
        <p class="eyebrow-t">${greet}${c.name==="My student"?"":", "+esc(c.name.split(" ")[0])}</p>
        <h1>${lastT?`Pick up <em class="pen-u">${esc(lastT.t)}</em> where you left off.`:`What are we <span class="pen-u">working on</span> today?`}</h1>
        <p class="lede">${wkMsg}${dte!=null&&dte>=0?` <b>${dte} days</b> until your exam.`:""}</p>
        <div class="hero-act">${lastT?`<a class="btn big" href="${url(last.s,last.l,last.t)}">Continue: ${esc(lastT.t)}</a>`:`<a class="btn big" href="${url(courses[0].s,courses[0].l)}">Open ${LEVELS[courses[0].l]} ${S[courses[0].s].name}</a>${myCourses()?"":`<a class="btn ghost" href="#subjects">Pick another subject</a>`}`}${next?`<a class="btn ghost" href="${url(last.s,last.l,next.id)}">Next: ${esc(next.t)}</a>`:""}</div>
      </div>
      <aside class="today card">
        <div class="row-between"><span class="label">Today</span><a class="more" href="review.html?tab=plan">Plan →</a></div>
        <a class="today-item" href="review.html?tab=now">${ic("target")}<span><b>Do Now</b><small>8 mixed questions · about 10 min</small></span>${ic("chev","end")}</a>
        <a class="today-item" href="flashcards.html">${ic("cards")}<span><b>${dueCards} flashcard${dueCards===1?"":"s"} due</b><small>Spaced review keeps them fresh</small></span>${ic("chev","end")}</a>
        <a class="today-item" href="review.html?tab=mistakes">${ic("review")}<span><b>${mist} mistake${mist===1?"":"s"} to fix</b><small>Confident-but-wrong ones first</small></span>${ic("chev","end")}</a>
        ${rev.due.length?`<a class="today-item" href="${url(rev.due[0].s,rev.due[0].l,rev.due[0].t.id,"practise")}">${ic("clock")}<span><b>Due for review</b><small>${esc(rev.due[0].t.t)}${rev.due.length>1?` and ${rev.due.length-1} more`:""}</small></span>${ic("chev","end")}</a>`:""}
        <div class="week-row"><span class="label">This week</span><div class="week">${week}</div><small class="muted">${wd} of ${wg} days</small></div>
      </aside>
    </section>
    ${prof&&(prof.goal||focus.length)?`<section class="sec from-tutor"><div class="tutor-note">${prof.goal?`<span class="hand">Your goal</span><p class="m0">${esc(prof.goal)}</p>`:""}
      ${focus.length?`<p class="${prof.goal?"":"m0"}" style="margin-top:${prof.goal?"14px":"0"}"><b>Your tutor wants you to work on:</b> ${focus.map(f=>`<a href="${url(f.s,f.l,f.t)}">${esc(f.T.t)}</a>`).join(", ")}.</p>`:""}</div></section>`:""}
    <section class="sec"><div class="sec-head"><h2>Your courses</h2><button class="more" id="manage">Manage courses →</button></div>
      <div class="card flush course-table"><div class="course-row head"><span>Course</span><span>Mastery</span><span>Recent accuracy</span><span class="hide-sm">Flashcards</span><span></span></div>
      ${rows||`<p class="empty">No courses yet. Use <b>Manage courses</b> to add some.</p>`}</div></section>
    <div class="modal-bg" id="mdlg" hidden><div class="modal"><div class="row-between"><h2 class="m0">Manage courses</h2><button class="gear" id="mx" aria-label="Close">✕</button></div><p class="muted small">Pick what ${esc(c.name)} studies and the exam board for each. Topics are then grouped the way that board's specification does it.</p>
      ${ORDER.filter(k=>S[k]).map(s=>Object.keys(S[s].levels).map(l=>{const on=courses.some(x=>x.s===s&&x.l===l),bd=getBoard(s,l);return `<div class="mrow"><label class="chk"><input type="checkbox" data-c="${s}:${l}" ${on?"checked":""}> ${S[s].name} ${LEVELS[l]}</label><select class="sel" data-b="${s}:${l}"><option value="all">All boards</option>${S[s].levels[l].boards.map(b=>`<option value="${b.id}" ${b.id===bd?"selected":""}>${esc(b.name)}</option>`).join("")}</select></div>`;}).join("")).join("")}
      <div class="row-center"><button class="btn" id="msave">Save</button></div></div></div>
    ${myCourses()?"":`<section class="sec" id="subjects"><div class="sec-head"><h2>All subjects</h2></div><ul class="subj-list">${subjCards}</ul></section>`}
    ${specList()}
    <section class="sec method"><div class="cols"><div class="method-txt"><h2>How I'd use this site</h2><p class="lede">When I revised, rereading my notes felt like work but most of it was gone a week later. What actually stuck was testing myself, coming back a few days later, and going over what I got wrong.</p></div>
      <ol class="method-steps"><li><b>Do the lesson.</b> It's in short steps, and ends with a few questions to check it went in.</li><li><b>Answer questions before you feel ready.</b> Say how sure you are first, so you find the things you only think you know.</li><li><b>Come back in a few days.</b> Do Now and the flashcards bring old topics back for you.</li><li><b>Clear your mistake log.</b> A topic only counts as mastered once you've got it right on two different days.</li></ol></div></section>
  </div>`;
  const dlg=$("#mdlg");$("#manage").onclick=()=>dlg.hidden=false;$("#mx").onclick=()=>dlg.hidden=true;dlg.onclick=e=>{if(e.target===dlg)dlg.hidden=true;};
  $("#msave").onclick=()=>{const sel=$$("[data-c]").filter(x=>x.checked).map(x=>{const [s,l]=x.dataset.c.split(":");return {s,l};});store.set("courses",sel);$$("[data-b]").forEach(x=>{const [s,l]=x.dataset.b.split(":");setBoard(s,l,x.value);});location.reload();};
}
function searchBox(input,box){const all=[];mySubjects().forEach(s=>myLevels(s).forEach(l=>topicsFor(s,l).forEach(t=>all.push({s,l,t}))));
  input.addEventListener("input",()=>{const q=input.value.trim().toLowerCase();if(q.length<2){box.hidden=true;return;}
    const hits=all.filter(x=>(x.t.t+" "+(x.t.s||"")+" "+x.t.unit+" "+(x.t.p||[]).join(" ")).toLowerCase().includes(q)).slice(0,25);
    box.innerHTML=hits.length?hits.map(x=>`<a href="${url(x.s,x.l,x.t.id)}">${S[x.s].icon} ${esc(x.t.t)}<br><small>${S[x.s].name} · ${LEVELS[x.l]} · ${esc(x.t.unit)}</small></a>`).join(""):`<a>No topics found</a>`;box.hidden=false;});
  document.addEventListener("click",e=>{if(!box.contains(e.target)&&e.target!==input)box.hidden=true;});}

/* ---------- SUBJECT ---------- */
function subject(){
  const s=qs.get("s"),l=qs.get("l")||"gcse";
  if(!S[s]||!S[s].levels[l]){header();$("#app").innerHTML=`<p class="empty">Subject not found. <a href="index.html">Go home</a></p>`;return;}
  header(s);store.set("lastLevel:"+s,l);const sub=S[s],lv=sub.levels[l];document.title=`${sub.name} ${LEVELS[l]} · Veloce`;
  let board=getBoard(s,l);if(board!=="all"&&!lv.boards.find(b=>b.id===board))board="all";
  // Once a student's course has a board in their profile, there's nothing to choose here.
  const pc=myCourses()?courseOf(s,l)||{}:{};if(pc.board&&lv.boards.find(b=>b.id===pc.board)){board=pc.board;if(getBoard(s,l)!==board)setBoard(s,l,board);}const fixed=!!pc.board&&board!=="all";
  const hasGrades=topicsFor(s,l).some(t=>t.g);
  $("#app").innerHTML=`
  <div class="wrap">
    <div class="crumbs top"><a href="index.html">Home</a> / ${sub.name} / ${LEVELS[l]}</div>
    <div class="subject-hub" style="--c:var(--${s})">
      <div class="hub-title">${sub.icon}<div><span class="label">${[LEVELS[l],fixed&&(lv.boards.find(b=>b.id===board)||{}).name,fixed&&pc.tier?(pc.tier==="h"?"Higher":"Foundation"):""].filter(Boolean).map(esc).join(" · ")}</span><h1>${sub.name}</h1></div>${myLevels(s).length>1?`<div class="tabs lvl-tabs">${myLevels(s).map(k=>`<a class="${k===l?"on":""}" href="${url(s,k)}">${LEVELS[k]}</a>`).join("")}</div>`:""}</div>
      ${fixed?"":`<span class="label choose">Exam board</span>
      <div class="board-tabs"><button data-b="all" class="${board==="all"?"on":""}">All boards</button>${lv.boards.map(b=>`<button data-b="${b.id}" class="${b.id===board?"on":""}" title="${esc(b.name)}">${esc(b.short||b.name)}</button>`).join("")}</div>`}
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
    
    $("#boardinfo").innerHTML=b?"":`<p class="muted">Showing every topic. Pick a board to hide topics it doesn't cover.${s==="maths"&&l==="gcse"?" The two International GCSE boards also have extra lessons, such as calculus and sets, which show when you pick one of them.":""}</p>`;
    let total=0,done=0;
    let lastGrp=null;const seenT=new Set();
    $("#units").innerHTML=unitsFor(s,l,board).map(u=>{const ts=u.topics.filter(t=>{if(board!=="all"&&t.only&&!t.only.includes(board))return false;if(gone(s,l,t.id))return false;if(f&&!(t.t+" "+(t.s||"")).toLowerCase().includes(f))return false;const d=isDone(s,l,t.id),c=conf(s,l,t.id);
        if(show==="todo"&&d)return false;if(show==="done"&&!d)return false;if(["r","a","g"].includes(show)&&c!==show)return false;
        if(gr&&t.g){const [lo,hi]=t.g.split("–").map(Number);if(gr==="f"&&lo>5)return false;if(gr==="h"&&hi<4)return false;if(gr==="7"&&hi<7)return false;}return true;});
      if(u.entries){const keep=u.entries.filter(e=>{const t=e.topic;if(board!=="all"&&t.only&&!t.only.includes(board))return false;const no=(e.label||"").split(" ")[0],g=+no.split(".")[0];if(/^\d+\.\d+$/.test(no)){if(gone(s,l,t.id,no))return false;const ps=window.FULL?(FULL.get(s,l,t.id)||{parts:[]}).parts:[],p=ps.find(x=>x.id===no);if(gr==="f"&&(p?p.hi:g>5))return false;if(gr==="h"&&g<4)return false;if(gr==="7"&&g<7)return false;}if(f&&!(e.label+" "+t.t+" "+(t.s||"")).toLowerCase().includes(f))return false;const d=isDone(s,l,t.id),c=conf(s,l,t.id);
          if(show==="todo"&&d)return false;if(show==="done"&&!d)return false;if(["r","a","g"].includes(show)&&c!==show)return false;return true;});
        if(!keep.length)return "";
        keep.forEach(e=>{if(!seenT.has(e.topic.id)){seenT.add(e.topic.id);total++;if(isDone(s,l,e.topic.id))done++;}});
        const gh=u.grp!==lastGrp?`${lastGrp!==null?"</div>":""}${u.grp?`<div class="grp-head">${esc(u.grp)}</div>`:""}<div class="unit-grid">`:"";lastGrp=u.grp;
        return `${gh}<div class="unit mg"><h2>${esc(u.name)} <span class="count">${keep.length} item${keep.length>1?"s":""}</span></h2><ol class="mg-list">${keep.map(e=>{const t=e.topic,d=isDone(s,l,t.id),c=conf(s,l,t.id),m=e.label.match(/^(\d+\.\d+)\s+(.*)$/);
          const own=m&&window.FULL&&(FULL.get(s,l,t.id)||{parts:[]}).parts.find(p=>p.id===m[1]&&p.only);const pt=m&&window.FULL&&(FULL.get(s,l,t.id)||{parts:[]}).parts.some(p=>p.id===m[1])?m[1]:"",pd=pt?store.get(`lessonParts:${s}:${l}:${t.id}`,[]).includes(pt):d;
          return `<li><a class="${pd?"done":""}" href="${url(s,l,t.id,"",pt)}">${m?`<span class="mg-n">${m[1]}</span>`:""}<span class="mg-t"><b>${esc(own?own.t:m?m[2]:e.label)}</b><small>${esc(t.t)}</small></span>${c?`<span class="rag ${c}" title="Confidence"></span>`:""}<span class="tick" title="${pd?"Done":"Not done yet"}"></span></a></li>`;}).join("")}</ol></div>`;}
      if(!ts.length)return"";
      const cards=ts.map(t=>{const d=isDone(s,l,t.id),c=conf(s,l,t.id);total++;if(d)done++;const na=anims(t).length;const nq=qCount[t.id];
        return `<a class="topic-card ${d?"done":""}" href="${url(s,l,t.id)}"><span class="tick" title="${d?"Taught":"Not taught yet"}"></span><strong>${esc(t.t)}</strong><small>${esc(t.s||"")}</small>
        <div class="badges">${t.g?`<span class="badge grade">Grade ${t.g}</span>`:""}${na?`<span class="badge">▶ ${na}</span>`:""}${nq?`<span class="badge g">${nq}${s==="maths"?"+":""} Qs</span>`:""}${c?`<span class="rag ${c}" title="Confidence"></span>`:""}${t.only?`<span class="badge g">${t.only.map(x=>(lv.boards.find(b=>b.id===x)||{short:x}).short).join(", ")} only</span>`:""}</div></a>`;}).join("");
      const gh=u.grp!==lastGrp?`${lastGrp!==null?"</div>":""}${u.grp?`<div class="grp-head">${esc(u.grp)}</div>`:""}<div class="unit-grid">`:"";lastGrp=u.grp;
      return `${gh}<div class="unit"><h2>${esc(u.name)} <span class="count">${ts.length} topic${ts.length>1?"s":""}</span></h2><div class="grid topics">${cards}</div></div>`;}).join("")+(lastGrp!==null?"</div>":"")||`<p class="empty">No topics match these filters.</p>`;
    $("#bar").style.width=total?(100*done/total)+"%":"0";$("#barlab").textContent=`${done} of ${total} shown topics taught for ${cur().name}`;};
  $$(".board-tabs button").forEach(x=>x.onclick=()=>{board=x.dataset.b;setBoard(s,l,board);$$(".board-tabs button").forEach(y=>y.classList.toggle("on",y===x));render();});
  if($("#grade")){const tr=store.get(`tier:${s}:${l}`,"");if(tr)$("#grade").value=tr;}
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
  const tabs=[["lesson","Lesson"],["learn","Notes"],an.length?["animate",`Animation${an.length>1?"s":""}`]:null,["cards","Flashcards"],["practise","Exam questions"],["notes",CL.me&&CL.me.role==="student"?"Notes from lessons":"Write a note"]].filter(Boolean);
  const MAIN=["lesson","cards","practise"]; // the rest sit under More
  let tab=qs.get("tab")||"lesson";if(!tabs.find(x=>x[0]===tab))tab="lesson";
  $("#app").innerHTML=`
  <div class="page-head topic-head" style="--c:var(--${s})"><div class="wrap">
    <div class="crumbs"><a href="${url(s,l)}">${LEVELS[l]} ${sub.name}</a><span id="crumbT"></span></div>
    <h1>${esc(t.t)}</h1>
  </div></div>
  <div class="wrap topic-layout">
    <main>
      <div class="tab-row no-print"><div class="tabbar">${tabs.filter(x=>MAIN.includes(x[0])).map(([k,lab])=>`<button data-tab="${k}">${lab}</button>`).join("")}</div>
        <details class="tab-more" id="tabMore"><summary>More</summary><div>${tabs.filter(x=>!MAIN.includes(x[0])).map(([k,lab])=>`<button data-tab="${k}">${lab}</button>`).join("")}</div></details></div>
      <section data-pane="lesson" class="no-print"><div id="lessonBox"></div></section>
      <section data-pane="lesson" class="no-print"><div class="block after"><div id="after"></div>
        <div class="after-end"><div class="rag-pick"><span>How confident ${tutorView()?`is ${teachingSomeone()?esc(cur().name.trim().split(" ")[0]):"the student"}`:"are you"}?</span>${[["r","Not yet"],["a","Getting there"],["g","Confident"]].map(([k,lab])=>`<button data-c="${k}" class="rag-btn ${k} ${conf(s,l,id)===k?"on":""}">${lab}</button>`).join("")}</div><button class="btn" id="done"></button></div></div></section>
      <section data-pane="learn">${window.FULL?FULL.reading(s,l,id):""}
        <div class="lesson-bar no-print"><span class="muted small">Lesson · about ${Math.max(5,Math.round(((t.x||"").length+(t.p||[]).join(" ").length+(t.ex||"").length)/180))} min</span><button class="more" id="skip">Know this already? Skip to practice →</button></div>
        <div id="warmup" class="no-print"></div>
        ${(()=>{const kt=[...new Set((t.p||[]).flatMap(x=>(x.match(/\*\*(.+?)\*\*/g)||[]).map(y=>y.replace(/\*\*/g,""))))];return kt.length?`<div class="block terms"><h2>Key terms</h2><div class="term-chips">${kt.map(k=>`<span class="term">${esc(k)}</span>`).join("")}</div></div>`:"";})()}
        ${t.x?`<div class="block idea"><h2>In a nutshell</h2>${t.x.split("\n").map(x=>`<p>${fmt(x)}</p>`).join("")}</div>`:""}
        ${t.p?`<div class="block"><h2>Key points</h2><ul class="points">${t.p.map(x=>`<li>${fmt(x)}</li>`).join("")}</ul></div>`:""}
        <div id="checkself" class="no-print"></div>
        ${t.an?`<div class="block analogy"><h2>Analogy</h2><p style="margin:0">${fmt(t.an)}</p></div>`:""}
        ${t.ex?(()=>{const st=t.ex.split("\n").filter(x=>x.trim());return `<div class="block example"><div class="row-between"><h2>Worked example</h2>${st.length>1?`<button class="btn small ghost no-print" data-step>Show next step</button>`:""}</div><p class="muted small no-print" style="margin:.2em 0 .6em">Before each reveal, try to say what the next step will be.</p><ol class="steps mono">${st.map((x,i)=>`<li ${i>1?"hidden":""}>${fmt(x)}</li>`).join("")}</ol></div>`;})():""}
        ${t.x?`<div class="block explain no-print" id="explain"><h2>Explain it back</h2><p class="muted small" style="margin:.2em 0 .6em">In your own words, explain the big idea of this topic as if teaching a friend. Then compare with the notes. Spotting what you left out is where the learning happens.</p><textarea id="exta" class="notes" rows="4" placeholder="Type your explanation…"></textarea><div class="row2"><button class="btn small" id="exgo">Compare with the notes</button></div><div id="excmp" class="rc-a" hidden>${t.x.split("\n").map(x=>`<p>${fmt(x)}</p>`).join("")}</div></div>`:""}
        ${revisionCards(s,l,id)}
        ${t.mis?`<div class="block mist-block"><h2>Mistakes I see a lot</h2><ul class="points">${t.mis.map(x=>`<li>${fmt(x)}</li>`).join("")}</ul></div>`:""}
        ${bnotes.length?`<div class="block"><h2>Exam board notes</h2><ul class="points">${bnotes.map(([k,v])=>`<li><b>${esc((lv.boards.find(b=>b.id===k)||{short:k}).short)}:</b> ${fmt(v)}</li>`).join("")}</ul></div>`:""}
        ${an.length?`<div class="block cta no-print"><b>See it move:</b> ${an.length} interactive animation${an.length>1?"s":""} for this topic. <button class="btn coral" data-go="animate">Open animations ▶</button></div>`:""}
        <div class="block cta no-print"><b>Ready to test it?</b> <button class="btn" data-go="practise">Exam questions</button> <a class="btn ghost" href="exams.html?mode=mini&s=${s}&l=${l}&t=${id}">Mini test on this topic</a> <button class="btn ghost" onclick="print()">Print notes</button></div>
      </section>
      <section data-pane="animate">${an.map((a,k)=>`<div class="sim" id="sim${k}" data-anim="${a}"></div>`).join("")}</section>
      <section data-pane="practise"><div class="block"><div class="row-between"><h2>Exam questions</h2><span>${s==="maths"||((window.QGEN_SCI||{})[s]||{})[id]||myCards(s,l,id).some(c=>c[0]==="q")?`<button class="btn coral" id="newq">↻ New questions</button>`:""}</span></div><p class="muted small">Answers are marked as you go. Numbers are accepted within rounding. Written answers are self-marked against the mark scheme.</p><div id="qlist"></div></div></section>
      <section data-pane="cards"><div class="block"><div class="row-between"><h2>Flashcards for this topic</h2><span class="muted small" id="fcinfo"></span></div><div id="fcmini"></div></div></section>
      <section data-pane="notes"><div class="block"><h2>${CL.me&&CL.me.role==="student"?"Notes on this topic":`Notes on this topic for ${esc(cur().name)}`}</h2><p class="muted small">${CL.me?(CL.me.role==="student"?"You and your tutor can both read and edit these.":teachingSomeone()?`<b>${esc(cur().name)} can read these.</b> For notes only you can see, use <a href="students.html#notes">My notes</a>.`:"Saved to your account."):"What you covered, mistakes to go back to, homework set. Saved in this browser."}</p><textarea id="notes" rows="10" class="notes" placeholder="e.g. 14 Dec: covered the alternate segment theorem; struggled to give reasons. HW: 10 exam questions and the flashcards."></textarea><div class="muted small" id="saved"></div></div></section>
      <div class="prevnext no-print">${prev?`<a class="btn ghost" href="${url(s,l,prev.id)}">← ${esc(prev.t)}</a>`:"<span></span>"}${next?`<a class="btn ghost" href="${url(s,l,next.id)}">${esc(next.t)} →</a>`:"<span></span>"}</div>
    </main>
  </div>`;
  const btn=$("#done");const paint=()=>{const d=isDone(s,l,id);btn.textContent=d?"✓ Taught":"Mark as taught";btn.className="btn "+(d?"light":"coral");};
  btn.onclick=()=>{store.set(doneKey(s,l,id),!isDone(s,l,id));paint();};paint();
  $$(".rag-btn").forEach(b=>b.onclick=()=>{const v=conf(s,l,id)===b.dataset.c?"":b.dataset.c;store.set(`conf:${s}:${l}:${id}`,v);$$(".rag-btn").forEach(x=>x.classList.toggle("on",x.dataset.c===v));});
  let animsInit=false,qInit=false,fcInit=false,lsInit=false;
  const show=k=>{$(".topic-layout").classList.toggle("is-wide",k==="animate");const tm=$("#tabMore"),hid=tabs.find(x=>x[0]===k&&!MAIN.includes(k));tm.open=false;tm.classList.toggle("on",!!hid);$("summary",tm).textContent=hid?hid[1]:"More";$$(".tab-row [data-tab]").forEach(b=>b.classList.toggle("on",b.dataset.tab===k));$$("[data-pane]").forEach(p=>p.hidden=p.dataset.pane!==k);history.replaceState(null,"",url(s,l,id,k==="lesson"?"":k));if(k==="lesson")after();if(k==="lesson"&&!lsInit&&window.LEARN){lsInit=true;LEARN.lesson($("#lessonBox"),s,l,id);}
    if(k==="animate"&&!animsInit){animsInit=true;$$(".sim").forEach(el=>{const A=(window.ANIMS||{})[el.dataset.anim];A?KIT.mount(el,el.dataset.anim,"h2"):el.remove();});}
    if(k==="practise"&&!qInit){qInit=true;renderQs();}
    if(k==="cards"&&!fcInit){fcInit=true;miniCards();}};
  $$(".tab-row [data-tab]").forEach(b=>b.onclick=()=>show(b.dataset.tab));document.addEventListener("click",e=>{if(!e.target.closest("#tabMore"))$("#tabMore").open=false;});if(window.LEARN)LEARN.topic(s,l,id);$$("[data-go]").forEach(b=>b.onclick=()=>{show(b.dataset.go);scrollTo({top:0,behavior:"smooth"});});
  function renderQs(){const all=questionsFor(s,l,id,{gen:6}).map(prepare);const own=shuffle(all.filter(q=>q.src==="cards")).slice(0,8);const items=[...all.filter(q=>q.src!=="cards"),...own].sort((a,b)=>a.d-b.d||a.m-b.m);const box=$("#qlist");
    box.innerHTML=items.map((q,k)=>`<div class="question" data-k="${k}">${questionHTML(q,k)}<div class="conf-row no-print"><span>How sure are you?</span><button type="button" data-conf="2">Sure</button><button type="button" data-conf="1">Unsure</button><button type="button" data-conf="0">Guessing</button></div><div class="qactions"><button class="btn small" data-check>Check</button><button class="btn ghost small" data-ms>Mark scheme</button><span class="verdict"></span></div><div class="ms" hidden><b>Mark scheme:</b> ${fmt(msText(q))}</div></div>`).join("")||`<p class="muted">No questions yet for this topic.</p>`;
    $$(".question",box).forEach(div=>{const q=items[+div.dataset.k];const v=$(".verdict",div);bindConf(div);
      $("[data-ms]",div).onclick=()=>{$(".ms",div).hidden=!$(".ms",div).hidden;};
      $("[data-check]",div).onclick=()=>{let inp;if(q.type==="mcq"){const c=$("input:checked",div);if(!c){v.textContent="Pick an option first.";return;}inp=c.value;}else inp=$(".ansbox",div).value;
        const m=mark(q,inp);$(".ms",div).hidden=false;if(m===null){v.innerHTML=`Compare with the mark scheme. <button class="btn small" data-self="1">Got it</button> <button class="btn small ghost" data-self="0">Not yet</button>`;
          $$("[data-self]",v).forEach(b=>b.onclick=()=>{const ok=b.dataset.self==="1";div.classList.toggle("right",ok);div.classList.toggle("wrong",!ok);v.innerHTML=ok?`<span class="ok">✓ Got it</span>`:`<span class="bad">✗ Revisit this one</span>`;
            const h=store.get("practice",{});const key=`${s}:${l}:${id}`;h[key]=h[key]||[0,0];h[key][0]+=ok?1:0;h[key][1]+=1;store.set("practice",h);track(ok?10:2);recordAttempt(s,l,id,ok,{q,c:confOf(div)});});return;}
        v.innerHTML=m?`<span class="ok">✓ Correct (${m}/${q.m})</span>`:`<span class="bad">✗ Not quite (0/${q.m})</span>`;div.classList.toggle("right",!!m);div.classList.toggle("wrong",!m);
        const h=store.get("practice",{});const key=`${s}:${l}:${id}`;h[key]=h[key]||[0,0];h[key][0]+=m?1:0;h[key][1]+=1;store.set("practice",h);track(m?10:2);recordAttempt(s,l,id,!!m,{q,c:confOf(div)});};});}
  const nq=$("#newq");if(nq)nq.onclick=renderQs;
  /* The three things to do after a lesson, with how far this student has got, and one button to set them as homework. */
  function after(){const box=$("#after");if(!box)return;const cards=cardsForTopic(s,l,id),sr=store.get("sr",{}),seen=cards.filter(c=>sr[c.id]).length,due=cards.filter(c=>sr[c.id]&&sr[c.id].due<=Date.now()).length;
    const lg=store.get("log",[]).filter(x=>x.k===`${s}:${l}:${id}`),ok=lg.reduce((a,x)=>a+x.ok,0),tests=store.get("exams",[]).filter(r=>r.s===s&&r.l===l&&r.topics&&r.topics[id]&&Object.keys(r.topics).length===1);
    const row=(n,h,sub,act)=>`<li><b class="an">${n}</b><span><b>${h}</b><small>${sub}</small></span>${act}</li>`;const first=esc(cur().name.trim().split(" ")[0]);
    box.innerHTML=`<h2>After the lesson</h2><ol class="after-list">
      ${cards.length?row(1,"Flashcards",seen?`${seen} of ${cards.length} seen${due?`, ${due} due again now`:""}`:`${cards.length} cards on this topic`,`<button class="btn ghost small" data-tabgo="cards">${seen?"Review":"Start"}</button>`):""}
      ${row(cards.length?2:1,"Exam questions",lg.length?`${lg.length} answered, ${Math.round(100*ok/lg.length)}% right`:"With mark schemes, marked as you go",`<button class="btn ghost small" data-tabgo="practise">${lg.length?"Do more":"Start"}</button>`)}
      ${row(cards.length?3:2,"10-question test",tests.length?`Best so far ${Math.max(...tests.map(r=>r.pct))}%`:"Marked at the end, with a score",`<a class="btn ghost small" href="exams.html?mode=mini&s=${s}&l=${l}&t=${id}">${tests.length?"Try again":"Start"}</a>`)}</ol>
      ${teachingSomeone()&&CL.me?`<form class="after-hw" id="afhw"><b>Set as homework for ${first}:</b>${cards.length?`<label class="chk"><input type="checkbox" name="cards" checked> Flashcards</label>`:""}<label class="chk"><input type="checkbox" name="questions" checked> 10 exam questions</label><label class="chk"><input type="checkbox" name="test"> Test</label><label class="af-due">Due <input type="date" name="due"></label><button class="btn small">Set homework</button><span class="form-msg" id="afm"></span></form>`:""}`;
    $$("[data-tabgo]",box).forEach(b=>b.onclick=()=>{show(b.dataset.tabgo);scrollTo({top:0,behavior:"smooth"});});
    const f=$("#afhw");if(f)f.onsubmit=async e=>{e.preventDefault();const m=$("#afm"),items=["cards","questions","test"].filter(k=>f[k]&&f[k].checked).map(k=>({kind:k,s,l,t:id,...(k==="cards"?{n:Math.min(20,cards.length)}:k==="questions"?{n:10}:{})}));
      if(!items.length){m.textContent="Tick at least one.";m.className="form-msg bad";return;}m.textContent="Saving…";m.className="form-msg";
      try{await CL.setHomework({student_id:cur().id,title:t.t,note:"",items,due:f.due.value||null});m.textContent="Set.";m.className="form-msg good";}catch(err){m.textContent=err.message;m.className="form-msg bad";}};}
  /* Flashcards inside the lesson. Ratings use the same schedule as the Flashcards page, so they count for homework. */
  function miniCards(){const all=cardsForTopic(s,l,id),box=$("#fcmini");let q=[],flip=false,n=0;
    if(!all.length){box.innerHTML=`<p class="muted">No cards for this topic yet.</p>`;return;}
    const load=()=>{const R=store.get("sr",{}),now=Date.now();q=all.filter(c=>!R[c.id]||R[c.id].due<=now);n=0;flip=false;};
    const info=()=>{const R=store.get("sr",{});$("#fcinfo").textContent=`${all.filter(c=>R[c.id]).length} of ${all.length} seen`;};
    const draw=()=>{info();const c=q[0];
      if(!c){box.innerHTML=`<div class="done-box"><h2>${n?"That's all of them for now":"Nothing due yet"}</h2><p class="muted">Cards you found hard come back sooner.</p><div class="row-center"><button class="btn ghost" id="fagain">Go through them all again</button><button class="btn" data-q>Exam questions</button></div></div>`;
        $("#fagain").onclick=()=>{q=[...all];n=0;draw();};$("[data-q]",box).onclick=()=>show("practise");return;}
      box.innerHTML=`<div class="flashcard ${flip?"flipped":""}" id="fc"><div class="fc-inner"><div class="fc-face front"><span class="muted small">${c.type==="cloze"?"Fill the gap":"Question"} · ${q.length} left</span><div class="fc-text">${fmt(c.f)}</div><span class="muted small">Click to see the answer</span></div><div class="fc-face back"><span class="muted small">Answer</span><div class="fc-text">${fmt(c.b)}</div>${c.x?`<div class="muted small">${fmt(c.x)}</div>`:""}</div></div></div>
      <div class="rate row-center" ${flip?"":"hidden"}><span class="muted small">How well did you know it?</span><button class="btn rate-again" data-r="0">Again</button><button class="btn rate-hard" data-r="1">Hard</button><button class="btn rate-good" data-r="2">Good</button><button class="btn rate-easy" data-r="3">Easy</button></div>
      <div class="row-center" ${flip?"hidden":""} id="fshow"><button class="btn" id="fflip">Show answer</button></div>`;
      const turn=()=>{flip=!flip;$("#fc").classList.toggle("flipped",flip);$(".rate",box).hidden=!flip;$("#fshow").hidden=flip;};$("#fc").onclick=turn;$("#fflip").onclick=turn;
      $$("[data-r]",box).forEach(b=>b.onclick=()=>{const r=+b.dataset.r;rateCard(c.id,r);q.shift();if(r===0)q.push(c);n++;flip=false;draw();});};
    load();draw();}
  const nk=`notes:${s}:${l}:${id}`;const ta=$("#notes");ta.value=store.get(nk,"");let tmo;ta.oninput=()=>{clearTimeout(tmo);tmo=setTimeout(()=>{store.set(nk,ta.value);$("#saved").textContent="Saved ✓";},400);};
  show(tab);
}

window.TH={rateCard,specList,myCourses,studies,mySubjects,myLevels,myLevel,getBoard,tutorView,teachingSomeone,recordAttempt,mastery,LEVELS_M,weekDays,weekGoal,examDate,daysToExam,attemptsThisWeek,bindConf,confOf,activity,dayKey,unitsFor,myCards,track,streak,totalXP,setTheme,ic,S,ORDER,LEVELS,qs,$,$$,esc,fmt,shuffle,raw,store,students,cur,topicsFor,findTopic,anims,url,isDone,conf,getBoard,setBoard,questionsFor,prepare,mark,msText,questionHTML,DIFF,cardsForTopic,header,home,subject,topic,searchBox};
})();
