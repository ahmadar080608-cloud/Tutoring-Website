/* Tutoring Hub — core renderer. Content lives in js/data/*.js, animations in js/anims.js */
(function(){
  const S = window.SUBJECTS || {};
  const ORDER = ["maths","chemistry","biology","physics"];
  const LEVELS = {gcse:"GCSE", alevel:"A-level"};
  const qs = new URLSearchParams(location.search);
  const $ = (sel,el=document)=>el.querySelector(sel);
  const esc = s => String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

  // light formatting: **bold**, `code`, line breaks
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/`(.+?)`/g,'<code class="mono">$1</code>').replace(/\n/g,"<br>");

  const store = {
    get(k,d){ try{ const v=localStorage.getItem("th:"+k); return v===null?d:JSON.parse(v);}catch(e){return d;} },
    set(k,v){ try{ localStorage.setItem("th:"+k,JSON.stringify(v)); }catch(e){} }
  };
  const doneKey=(s,l,t)=>`done:${s}:${l}:${t}`;
  const isDone=(s,l,t)=>store.get(doneKey(s,l,t),false);
  const getBoard=(s,l)=>store.get(`board:${s}:${l}`,"all");

  function topicsFor(s,l,board){
    const lv=S[s].levels[l]; const out=[];
    lv.units.forEach(u=>u.topics.forEach(t=>{
      if(board && board!=="all" && t.only && !t.only.includes(board)) return;
      out.push({...t,unit:u.name});
    }));
    return out;
  }
  const url=(s,l,t)=> t?`topic.html?s=${s}&l=${l}&t=${t}`:`subject.html?s=${s}&l=${l}`;

  function header(active){
    const links = ORDER.filter(k=>S[k]).map(k=>`<a class="sub ${active===k?"on":""}" href="${url(k,"gcse")}">${S[k].name}</a>`).join("");
    document.body.insertAdjacentHTML("afterbegin",`
      <header class="site-head"><div class="wrap">
        <a class="brand" href="index.html"><span class="dot">✦</span>Tutoring Hub</a>
        <nav class="nav">${links}<a class="${active==="tools"?"on":""}" href="tools.html">Session tools</a></nav>
      </div></header>`);
    document.body.insertAdjacentHTML("beforeend",`<footer class="site-foot"><div class="wrap">Tutoring Hub · GCSE &amp; A-level Maths, Chemistry, Biology and Physics · Progress is saved in this browser.</div></footer>`);
  }

  function searchBox(input,box){
    const all=[];
    ORDER.filter(k=>S[k]).forEach(s=>Object.keys(S[s].levels).forEach(l=>topicsFor(s,l).forEach(t=>all.push({s,l,t}))));
    input.addEventListener("input",()=>{
      const q=input.value.trim().toLowerCase();
      if(q.length<2){box.hidden=true;return;}
      const hits=all.filter(x=>(x.t.t+" "+(x.t.s||"")+" "+x.t.unit).toLowerCase().includes(q)).slice(0,25);
      box.innerHTML=hits.length?hits.map(x=>`<a href="${url(x.s,x.l,x.t.id)}">${esc(x.t.t)}<br><small>${S[x.s].name} · ${LEVELS[x.l]} · ${esc(x.t.unit)}</small></a>`).join(""):`<a>No topics found</a>`;
      box.hidden=false;
    });
    document.addEventListener("click",e=>{ if(!box.contains(e.target)&&e.target!==input) box.hidden=true; });
  }

  /* ---------- HOME ---------- */
  function home(){
    header("home");
    const cards=ORDER.filter(k=>S[k]).map(k=>{
      const sub=S[k];
      const lv=Object.keys(sub.levels).map(l=>{
        const n=topicsFor(k,l).length;
        return `<a class="pill" href="${url(k,l)}">${LEVELS[l]} <span class="n">${n} topics</span></a>`;}).join("");
      return `<div class="card subject-card" style="--c:var(--${k})"><div class="icon">${sub.icon}</div><h2>${sub.name}</h2><p>${esc(sub.blurb)}</p><div class="levels">${lv}</div></div>`;
    }).join("");
    const animCount=Object.keys(window.ANIMS||{}).length;
    $("#app").innerHTML=`
      <div class="hero"><div class="wrap">
        <h1>Everything for today's lesson, in one place.</h1>
        <p>Clear notes, analogies, check questions and interactive animations for GCSE and A-level Maths, Chemistry, Biology and Physics, for every exam board.</p>
        <div class="search"><input id="q" placeholder="Search any topic… e.g. half-life, moles, osmosis, quadratics" autocomplete="off"><div class="results" id="res" hidden></div></div>
      </div></div>
      <div class="wrap">
        <div class="grid subjects">${cards}</div>
        <section><div class="grid features">
          <div class="card feature"><div class="icon">🎛️</div><h3>${animCount} interactive animations</h3><p>Drag sliders to show what happens: waves, decay, collisions, graphs, genetics and more.</p></div>
          <div class="card feature"><div class="icon">🧭</div><h3>Every exam board</h3><p>Pick AQA, Edexcel, OCR, Eduqas or Cambridge to see its spec code and only its topics.</p></div>
          <div class="card feature"><div class="icon">✅</div><h3>Track what's taught</h3><p>Tick topics off as you cover them. Progress bars show what's left before the exam.</p></div>
          <div class="card feature"><div class="icon">🧰</div><h3>Session tools</h3><p>Whiteboard, lesson timer and graph plotter for live lessons. <a href="tools.html">Open tools →</a></p></div>
        </div></section>
      </div>`;
    searchBox($("#q"),$("#res"));
  }

  /* ---------- SUBJECT ---------- */
  function subject(){
    const s=qs.get("s"), l=qs.get("l")||"gcse";
    if(!S[s]||!S[s].levels[l]){ header(); $("#app").innerHTML=`<p class="empty">Subject not found. <a href="index.html">Go home</a></p>`; return; }
    header(s);
    const sub=S[s], lv=sub.levels[l];
    document.title=`${sub.name} ${LEVELS[l]} · Tutoring Hub`;
    let board=getBoard(s,l);
    if(board!=="all" && !lv.boards.find(b=>b.id===board)) board="all";
    const tabs=Object.keys(sub.levels).map(k=>`<a class="${k===l?"on":""}" href="${url(s,k)}">${LEVELS[k]}</a>`).join("");
    const opts=[`<option value="all">All boards</option>`].concat(lv.boards.map(b=>`<option value="${b.id}" ${b.id===board?"selected":""}>${esc(b.name)}</option>`)).join("");
    $("#app").innerHTML=`
      <div class="page-head"><div class="wrap">
        <div class="crumbs"><a href="index.html">Home</a> / ${sub.name}</div>
        <h1>${sub.icon} ${sub.name} · ${LEVELS[l]}</h1><p>${esc(lv.intro||sub.blurb)}</p>
      </div></div>
      <div class="wrap">
        <div class="toolbar">
          <div class="tabs">${tabs}</div>
          <select id="board" class="btn ghost" aria-label="Exam board">${opts}</select>
          <input id="filter" placeholder="Filter topics…">
          <div class="progress" title="Topics ticked off"><span id="bar"></span></div>
        </div>
        <div id="boardinfo"></div>
        <div id="units"></div>
      </div>`;
    const render=()=>{
      const f=$("#filter").value.trim().toLowerCase();
      const b=lv.boards.find(x=>x.id===board);
      $("#boardinfo").innerHTML=b?`<div class="block"><h2>📋 ${esc(b.name)} · spec ${esc(b.code)}</h2>${b.papers?`<p style="margin:.2em 0"><b>Exams:</b> ${esc(b.papers)}</p>`:""}${b.practicals?`<p style="margin:.2em 0"><b>Practicals:</b> ${esc(b.practicals)}</p>`:""}${b.note?`<p style="margin:.2em 0;color:var(--muted)">${esc(b.note)}</p>`:""}<p style="margin:.4em 0 0"><a href="${b.url}" target="_blank" rel="noopener">Find the specification on the board's website →</a></p></div>`
        :`<p style="color:var(--muted);margin-top:0">Showing every topic. Pick a board to see its spec code and hide topics it doesn't cover.</p>`;
      let total=0,done=0;
      $("#units").innerHTML=lv.units.map(u=>{
        const ts=u.topics.filter(t=>(board==="all"||!t.only||t.only.includes(board)) && (!f||(t.t+" "+(t.s||"")).toLowerCase().includes(f)));
        if(!ts.length) return "";
        const cards=ts.map(t=>{ const d=isDone(s,l,t.id); total++; if(d)done++;
          const badges=[t.anim?`<span class="badge">▶ Animation</span>`:"", t.only?`<span class="badge g">${t.only.map(x=>(lv.boards.find(b=>b.id===x)||{short:x}).short||x).join(", ")} only</span>`:""].join("");
          return `<a class="topic-card ${d?"done":""}" href="${url(s,l,t.id)}"><span class="tick"></span><strong>${esc(t.t)}</strong><small>${esc(t.s||"")}</small><div class="badges">${badges}</div></a>`;}).join("");
        return `<div class="unit"><h2>${esc(u.name)} <span class="count">${ts.length} topics</span></h2><div class="grid topics">${cards}</div></div>`;
      }).join("")||`<p class="empty">No topics match.</p>`;
      $("#bar").style.width=total?(100*done/total)+"%":"0";
      $("#bar").parentElement.title=`${done} of ${total} topics ticked off`;
    };
    $("#board").onchange=e=>{board=e.target.value;store.set(`board:${s}:${l}`,board);render();};
    $("#filter").oninput=render;
    render();
  }

  /* ---------- TOPIC ---------- */
  function topic(){
    const s=qs.get("s"), l=qs.get("l")||"gcse", id=qs.get("t");
    const sub=S[s]; const lv=sub&&sub.levels[l];
    const list=lv?topicsFor(s,l,getBoard(s,l)):[];
    let i=list.findIndex(t=>t.id===id);
    let t=list[i];
    if(!t && lv){ const all=topicsFor(s,l); t=all.find(x=>x.id===id); }
    if(!t){ header(); $("#app").innerHTML=`<p class="empty">Topic not found. <a href="index.html">Go home</a></p>`; return; }
    header(s);
    document.title=`${t.t} · ${sub.name} ${LEVELS[l]}`;
    const board=getBoard(s,l);
    const bnotes=t.board?Object.entries(t.board).filter(([k])=>board==="all"||k===board):[];
    const anims=[].concat(t.anim||[]);
    const prev=i>0?list[i-1]:null, next=i>=0?list[i+1]:null;
    const side=list.map(x=>`<li class="${x.id===id?"cur":""} ${isDone(s,l,x.id)?"done":""}"><a href="${url(s,l,x.id)}">${esc(x.t)}</a></li>`).join("");
    $("#app").innerHTML=`
      <div class="page-head"><div class="wrap">
        <div class="crumbs"><a href="index.html">Home</a> / <a href="${url(s,l)}">${sub.name} ${LEVELS[l]}</a> / ${esc(t.unit)}</div>
        <h1>${esc(t.t)}</h1>${t.s?`<p>${fmt(t.s)}</p>`:""}
      </div></div>
      <div class="wrap topic-layout">
        <main>
          ${t.p?`<div class="block"><h2>📝 Key points</h2><ul class="points">${t.p.map(x=>`<li>${fmt(x)}</li>`).join("")}</ul></div>`:""}
          ${t.an?`<div class="block analogy"><h2>💡 Analogy</h2><p style="margin:0">${fmt(t.an)}</p></div>`:""}
          ${anims.map((a,k)=>`<div class="sim" id="sim${k}" data-anim="${a}"></div>`).join("")}
          ${t.ex?`<div class="block example"><h2>✏️ Worked example</h2><div class="mono">${fmt(t.ex)}</div></div>`:""}
          ${t.mis?`<div class="block"><h2>⚠️ Common mistakes</h2><ul class="points">${t.mis.map(x=>`<li>${fmt(x)}</li>`).join("")}</ul></div>`:""}
          ${bnotes.length?`<div class="block"><h2>🧭 Exam board notes</h2><ul class="points">${bnotes.map(([k,v])=>`<li><b>${esc((lv.boards.find(b=>b.id===k)||{short:k}).short)}:</b> ${fmt(v)}</li>`).join("")}</ul></div>`:""}
          ${t.q?`<div class="block check" id="check"><h2>❓ Check question</h2><p style="margin-top:0">${fmt(t.q)}</p><button class="btn coral" id="reveal">Show answer</button><div class="ans">${fmt(t.a)}</div></div>`:""}
          <div class="no-print" style="display:flex;gap:8px;justify-content:center;margin-bottom:14px"><button class="btn ghost" onclick="print()">🖨 Print notes</button><button class="btn" id="done"></button></div>
          <div class="prevnext no-print">
            ${prev?`<a class="btn ghost" href="${url(s,l,prev.id)}">← ${esc(prev.t)}</a>`:"<span></span>"}
            ${next?`<a class="btn ghost" href="${url(s,l,next.id)}">${esc(next.t)} →</a>`:"<span></span>"}
          </div>
        </main>
        <aside class="side"><div class="block"><h3>${sub.name} ${LEVELS[l]}</h3><ol>${side}</ol></div></aside>
      </div>`;
    const btn=$("#done");
    const paint=()=>{const d=isDone(s,l,id);btn.textContent=d?"✓ Taught":"Mark as taught";btn.className="btn "+(d?"":"coral");};
    btn.onclick=()=>{store.set(doneKey(s,l,id),!isDone(s,l,id));paint();const li=$(".side li.cur");li&&li.classList.toggle("done",isDone(s,l,id));};
    paint();
    const r=$("#reveal"); if(r) r.onclick=()=>{const c=$("#check");c.classList.toggle("open");r.textContent=c.classList.contains("open")?"Hide answer":"Show answer";};
    document.querySelectorAll(".sim").forEach(el=>{
      const A=(window.ANIMS||{})[el.dataset.anim];
      if(!A){el.remove();return;}
      el.innerHTML=`<h2>▶ ${esc(A.title)}</h2>${A.help?`<p style="margin-top:0;color:var(--muted)">${esc(A.help)}</p>`:""}<div class="sim-body"></div>`;
      try{A.init($(".sim-body",el));}catch(e){console.error(e);el.remove();}
    });
  }

  window.TH={home,subject,topic,header,store,esc};
})();
