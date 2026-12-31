/* Flashcards: built-in decks for every topic + your own decks, three study modes, spaced repetition per student */
(function(){
const {S,ORDER,LEVELS,qs,$,$$,esc,fmt,shuffle,store,cur,topicsFor,cardsForTopic,isDone,header}=TH;
header("flash");
const BOX=[0,1,3,7,14,30];const DAY=864e5;
const sr=()=>store.get("sr",{});const setSr=v=>store.set("sr",v);
const decks=()=>store.get("decks",[]);const setDecks=v=>store.set("decks",v);
const C0=(TH.myCourses()||store.get("courses",null)||[])[0]||{s:"maths",l:"gcse"};
let src=qs.get("deck")?"mine":"built",subj=qs.get("s")||C0.s,lvl=qs.get("l")||(qs.get("s")?"gcse":C0.l),sel=new Set(qs.get("t")?[qs.get("t")]:[]),deckId=qs.get("deck")||"";
const fit=()=>{const ss=TH.mySubjects();if(!ss.includes(subj))subj=ss[0];const ls=TH.myLevels(subj);if(!ls.includes(lvl))lvl=ls[0];};
{const a=subj+lvl;fit();if(a!==subj+lvl)sel.clear();}
if(!sel.size)topicsFor(subj,lvl).forEach(t=>sel.add(t.id));
let cset=qs.get("set")||"all",inOrder=true,mode="flip",dueOnly=false,queue=[],card=null,flipped=false,stats={seen:0,good:0};

$("#app").innerHTML=`
<div class="page-head"><div class="wrap"><div class="crumbs"><a href="index.html">Home</a> / Flashcards</div><h1>Flashcards</h1>
<p>Ready-made decks for every topic: fill-the-gap cards made from the key points, plus question cards. Or make your own decks. Ratings are saved for <b>${esc(cur().name)}</b>, and cards you find hard come back sooner.</p></div></div>
<div class="wrap fc-layout">
  <aside class="block fc-side">
    <div class="seg" id="src"><button data-v="built">Built-in decks</button><button data-v="mine">My decks</button></div>
    <div id="srcPane"></div>
  </aside>
  <main>
    <div class="block">
      <div class="toolbar" style="margin:0 0 12px">
        <select id="mode" class="sel"><option value="flip">Flip &amp; rate</option><option value="type">Type the answer</option><option value="cloze">Fill-the-gap only</option></select>
        <label class="chk"><input type="checkbox" id="due"> Today’s review only (due cards + up to 20 new)</label>
        <button class="btn coral" id="start">▶ Start studying</button>
        <span class="muted small" id="qinfo"></span>
      </div>
      <div id="study"><p class="muted">Every topic is picked to start with. Untick any you don't want, then press <b>Start studying</b>.</p></div>
    </div>
  </main>
</div>`;

/* ---------- sources ---------- */
function paintSrc(){$$("#src button").forEach(b=>b.classList.toggle("on",b.dataset.v===src));src==="built"?builtPane():minePane();updateInfo();}
$$("#src button").forEach(b=>b.onclick=()=>{src=b.dataset.v;paintSrc();});
function builtPane(){
  const ts=topicsFor(subj,lvl);
  $("#srcPane").innerHTML=`<div class="row2"><select id="fs" class="sel">${TH.mySubjects().map(k=>`<option value="${k}" ${k===subj?"selected":""}>${S[k].name}</option>`).join("")}</select><select id="fl" class="sel">${TH.myLevels(subj).map(k=>`<option value="${k}" ${k===lvl?"selected":""}>${LEVELS[k]}</option>`).join("")}</select></div>
  ${lvl==="alevel"&&["biology","chemistry","maths"].includes(subj)?`<div class="row2"><select id="cset" class="sel" aria-label="Card set"><option value="all">All cards</option><option value="mine" ${cset==="mine"?"selected":""}>Revision cards (RemNote)</option><option value="site" ${cset==="site"?"selected":""}>Site cards only</option></select><select id="cord" class="sel" aria-label="Order"><option value="1">In spec order</option><option value="0" ${inOrder?"":"selected"}>Shuffled</option></select></div>`:""}
  <div class="row2 small"><button class="btn ghost small" id="all">All</button><button class="btn ghost small" id="taught">Taught only</button><button class="btn ghost small" id="none">None</button></div>
  <div class="topic-checks">${ts.map(t=>`<label class="chk"><input type="checkbox" value="${t.id}" ${sel.has(t.id)?"checked":""}> ${esc(t.t)} <span class="muted small">(${setFilter(cardsForTopic(subj,lvl,t.id)).length})</span></label>`).join("")}</div>`;
  if($("#cset"))$("#cset").onchange=e=>{cset=e.target.value;builtPane();updateInfo();};if($("#cord"))$("#cord").onchange=e=>{inOrder=e.target.value==="1";};
  $("#fs").onchange=e=>{subj=e.target.value;fit();sel.clear();builtPane();updateInfo();};$("#fl").onchange=e=>{lvl=e.target.value;sel.clear();builtPane();updateInfo();};
  $$(".topic-checks input").forEach(i=>i.onchange=()=>{i.checked?sel.add(i.value):sel.delete(i.value);updateInfo();});
  $("#all").onclick=()=>{ts.forEach(t=>sel.add(t.id));builtPane();updateInfo();};$("#none").onclick=()=>{sel.clear();builtPane();updateInfo();};
  $("#taught").onclick=()=>{sel.clear();ts.filter(t=>isDone(subj,lvl,t.id)).forEach(t=>sel.add(t.id));builtPane();updateInfo();};}
function minePane(){
  const ds=decks();if(deckId&&!ds.find(d=>d.id===deckId))deckId="";if(!deckId&&ds.length)deckId=ds[0].id;const d=ds.find(x=>x.id===deckId);
  $("#srcPane").innerHTML=`<div class="deck-list">${ds.map(x=>`<button class="deck ${x.id===deckId?"on":""}" data-id="${x.id}"><b>${esc(x.name)}</b><span class="muted small">${x.cards.length} cards</span></button>`).join("")||`<p class="muted small">No decks yet.</p>`}</div>
  <div class="row2"><button class="btn small" id="newDeck">+ New deck</button><label class="btn ghost small">Import<input type="file" id="imp" accept=".json,.txt,.csv" hidden></label></div>
  ${d?`<hr><div class="row-between"><input id="dname" class="sel" value="${esc(d.name)}" style="flex:1"><button class="btn ghost small" id="exp">Export</button><button class="btn ghost small" id="delDeck">Delete</button></div>
  <form id="addCard" class="add-card"><textarea id="cf" rows="2" placeholder="Front (question or term)" required></textarea><textarea id="cb" rows="2" placeholder="Back (answer)" required></textarea><button class="btn coral small">+ Add card</button></form>
  <details><summary class="small">Paste many cards at once</summary><p class="muted small">One card per line: <code class="mono">front | back</code></p><textarea id="bulk" rows="4" style="width:100%"></textarea><button class="btn small" id="addBulk">Add these cards</button></details>
  <div class="card-table">${d.cards.map((c,i)=>`<div class="ct-row"><div><b>${esc(c.f)}</b><div class="muted small">${esc(c.b)}</div></div><button class="x" data-i="${i}" title="Delete card">✕</button></div>`).join("")||`<p class="muted small">No cards in this deck yet.</p>`}</div>`:""}`;
  $$(".deck").forEach(b=>b.onclick=()=>{deckId=b.dataset.id;minePane();updateInfo();});
  $("#newDeck").onclick=()=>{const n=prompt("Deck name?","My deck");if(!n)return;const id="d"+Date.now();setDecks([...decks(),{id,name:n,cards:[]}]);deckId=id;minePane();updateInfo();};
  $("#imp").onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(txt=>{let deck;try{const j=JSON.parse(txt);deck={id:"d"+Date.now(),name:j.name||f.name,cards:(j.cards||j).map((c,i)=>({id:"c"+Date.now()+i,f:c.f||c.front,b:c.b||c.back})).filter(c=>c.f&&c.b)};}
    catch(_){deck={id:"d"+Date.now(),name:f.name.replace(/\.\w+$/,""),cards:txt.split(/\r?\n/).map((ln,i)=>{const [a,...b]=ln.split(/\s*[|\t,]\s*/);return{id:"c"+Date.now()+i,f:a&&a.trim(),b:b.join(", ").trim()};}).filter(c=>c.f&&c.b)};}
    setDecks([...decks(),deck]);deckId=deck.id;minePane();updateInfo();});};
  if(!d)return;
  const save=fn=>{const all=decks();const x=all.find(y=>y.id===deckId);fn(x);setDecks(all);minePane();updateInfo();};
  $("#dname").onchange=e=>save(x=>x.name=e.target.value||"Untitled deck");
  $("#delDeck").onclick=()=>{if(confirm(`Delete the deck "${d.name}"?`)){setDecks(decks().filter(x=>x.id!==deckId));deckId="";minePane();updateInfo();}};
  $("#exp").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify({name:d.name,cards:d.cards.map(c=>({f:c.f,b:c.b}))},null,1)],{type:"application/json"}));a.download=d.name.replace(/[^\w ]+/g,"")+".json";a.click();};
  $("#addCard").onsubmit=e=>{e.preventDefault();const f=$("#cf").value.trim(),b=$("#cb").value.trim();if(f&&b)save(x=>x.cards.push({id:"c"+Date.now(),f,b}));};
  $("#addBulk").onclick=()=>{const lines=$("#bulk").value.split(/\r?\n/).map(l=>l.split("|")).filter(p=>p.length>1&&p[0].trim());save(x=>lines.forEach((p,i)=>x.cards.push({id:"c"+Date.now()+i,f:p[0].trim(),b:p.slice(1).join("|").trim()})));};
  $$(".ct-row .x").forEach(b=>b.onclick=()=>save(x=>x.cards.splice(+b.dataset.i,1)));}

function setFilter(cs){const on=lvl==="alevel"&&["biology","chemistry","maths"].includes(subj);return !on||cset==="all"?cs:cs.filter(c=>cset==="mine"?c.mine:!c.mine);}
function pool(){let cards=[];
  if(src==="built"){const order=topicsFor(subj,lvl).map(t=>t.id).filter(t=>sel.has(t));order.forEach(t=>cards.push(...setFilter(cardsForTopic(subj,lvl,t))));}
  else{const d=decks().find(x=>x.id===deckId);if(d)cards=d.cards.map(c=>({...c,id:`c:${d.id}:${c.id}`,type:"qa",topic:d.name}));}
  if(mode==="cloze")cards=cards.filter(c=>c.type==="cloze");
  const R=sr(),now=Date.now();if(dueOnly){cards=cards.filter(c=>!R[c.id]||R[c.id].due<=now);let fresh=0;cards=cards.filter(c=>R[c.id]||fresh++<20);}return cards;}
function updateInfo(){const p=pool();const R=sr(),now=Date.now();const due=p.filter(c=>!R[c.id]||R[c.id].due<=now).length;$("#qinfo").textContent=`${p.length} cards selected · ${due} due now`;}
$("#mode").onchange=e=>{mode=e.target.value;updateInfo();};$("#due").onchange=e=>{dueOnly=e.target.checked;updateInfo();};

/* ---------- study ---------- */
$("#start").onclick=()=>{queue=(src==="built"&&inOrder)?pool():shuffle(pool());stats={seen:0,good:0,total:queue.length};if(!queue.length){$("#study").innerHTML=`<p class="muted">No cards to study. Pick some topics or a deck${dueOnly?", or untick 'due only'":""}.</p>`;return;}next();};
function next(){card=queue.shift();flipped=false;if(!card){done();return;}draw();}
function draw(){const R=sr()[card.id];const left=queue.length+1;
  const type=mode==="type";
  $("#study").innerHTML=`<div class="fc-meta"><span class="badge g">${esc(card.topic||"")}</span><span class="muted small">${left} left · box ${R?R.box:0}</span></div>
  <div class="flashcard big ${flipped?"flipped":""}" id="fc"><div class="fc-inner"><div class="fc-face front"><span class="muted small">${card.type==="cloze"?"Fill the gap":"Question"}</span><div class="fc-text">${fmt(card.f)}</div>${type?"":`<span class="muted small">Click or press space to flip</span>`}</div>
  <div class="fc-face back"><span class="muted small">Answer</span><div class="fc-text">${fmt(card.b)}</div>${card.x?`<div class="muted small">${fmt(card.x)}</div>`:""}</div></div></div>
  ${type&&!flipped?`<form id="tf" class="row-center"><input id="ta" class="ansbox" placeholder="Type your answer" autocomplete="off" style="max-width:420px"><button class="btn">Check</button></form>`:""}
  <div id="typed" class="row-center"></div>
  <div class="rate row-center" ${flipped?"":"hidden"}><span class="muted small">How well did you know it?</span><button class="btn rate-again" data-r="0">Again</button><button class="btn rate-hard" data-r="1">Hard</button><button class="btn rate-good" data-r="2">Good</button><button class="btn rate-easy" data-r="3">Easy</button></div>`;
  const flip=()=>{if(type&&!flipped)return;flipped=!flipped;$("#fc").classList.toggle("flipped",flipped);$(".rate").hidden=!flipped;};
  $("#fc").onclick=flip;
  if(type&&!flipped){$("#ta").focus();$("#tf").onsubmit=e=>{e.preventDefault();const norm=s=>String(s).toLowerCase().replace(/<[^>]+>/g,"").replace(/[^a-z0-9.\-+/²³]+/g," ").trim();const a=norm($("#ta").value),b=norm(card.b);
    const typed=$("#ta").value;const ok=a&&(b.includes(a)&&a.length>=Math.min(3,b.length)||a.includes(b));flipped=true;$("#fc").classList.add("flipped");$("#tf").remove();$("#typed").innerHTML=ok?`<span class="ok">✓ Looks right</span>`:`<span class="bad">You wrote: ${esc(typed)||"(nothing)"}</span>`;$(".rate").hidden=false;};}
  $$(".rate button").forEach(b=>b.onclick=()=>rate(+b.dataset.r));}
function rate(r){const R=sr();const c=R[card.id]||{box:0,due:0};
  if(r===0){c.box=0;c.due=Date.now();queue.push(card);}else if(r===1){c.due=Date.now()+DAY;}else{c.box=Math.min(BOX.length-1,c.box+(r===3?2:1));const dte=TH.daysToExam();const cap=dte&&dte>0?Math.max(1,Math.round(dte*0.15)):99;c.due=Date.now()+Math.min(BOX[c.box],cap)*DAY;}
  c.last=Date.now();R[card.id]=c;setSr(R);TH.track(2);stats.seen++;if(r>=2)stats.good++;updateInfo();next();}
function done(){$("#study").innerHTML=`<div class="done-box"><h2>Session complete</h2><p>${stats.seen} ratings · ${stats.good} known well (${stats.seen?Math.round(100*stats.good/stats.seen):0}%).</p><p class="muted">Cards rated Good or Easy come back in 1–30 days; Hard tomorrow; Again straight away.</p><button class="btn coral" onclick="document.getElementById('start').click()">Study again</button></div>`;}
document.addEventListener("keydown",e=>{if(!card||e.target.tagName==="INPUT"||e.target.tagName==="TEXTAREA")return;if(e.code==="Space"){e.preventDefault();$("#fc")&&$("#fc").click();}if(flipped&&["1","2","3","4"].includes(e.key))rate(+e.key-1);});
paintSrc();
if(qs.get("t")){$("#start").click();}
})();
