TH.header("tools");
/* ---- Whiteboard ---- */
(function(){
  const c=document.getElementById("wb"),ctx=c.getContext("2d");
  let color="#16201d",size=3,erase=false,grid=false,strokes=[],cur=null;
  function fit(){const d=devicePixelRatio||1;c.width=c.clientWidth*d;c.height=c.clientHeight*d;ctx.setTransform(d,0,0,d,0,0);draw();}
  function draw(){ctx.clearRect(0,0,c.clientWidth,c.clientHeight);
    if(grid){ctx.strokeStyle="#e3efe9";ctx.lineWidth=1;for(let x=0;x<c.clientWidth;x+=20){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,c.clientHeight);ctx.stroke();}for(let y=0;y<c.clientHeight;y+=20){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(c.clientWidth,y);ctx.stroke();}}
    strokes.concat(cur?[cur]:[]).forEach(s=>{ctx.globalCompositeOperation=s.erase?"destination-out":"source-over";ctx.strokeStyle=s.color;ctx.lineWidth=s.size;ctx.lineCap="round";ctx.lineJoin="round";ctx.beginPath();s.pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));if(s.pts.length===1)ctx.lineTo(s.pts[0][0]+.1,s.pts[0][1]);ctx.stroke();});
    ctx.globalCompositeOperation="source-over";}
  const pt=e=>{const b=c.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top];};
  c.addEventListener("pointerdown",e=>{c.setPointerCapture(e.pointerId);cur={color,size:erase?size*5:size,erase,pts:[pt(e)]};draw();});
  c.addEventListener("pointermove",e=>{if(!cur)return;cur.pts.push(pt(e));draw();});
  const end=()=>{if(cur){strokes.push(cur);cur=null;draw();}};c.addEventListener("pointerup",end);c.addEventListener("pointercancel",end);
  document.querySelectorAll(".swatch").forEach(b=>b.onclick=()=>{document.querySelectorAll(".swatch").forEach(x=>x.classList.remove("on"));b.classList.add("on");color=b.dataset.c;erase=false;document.getElementById("wberase").classList.remove("coral");});
  document.getElementById("wbsize").oninput=e=>size=+e.target.value;
  document.getElementById("wberase").onclick=e=>{erase=!erase;e.target.classList.toggle("coral",erase);};
  document.getElementById("wbgrid").onclick=()=>{grid=!grid;draw();};
  document.getElementById("wbundo").onclick=()=>{strokes.pop();draw();};
  document.getElementById("wbclear").onclick=()=>{if(strokes.length&&confirm("Clear the whiteboard?")){strokes=[];draw();}};
  document.getElementById("wbsave").onclick=()=>{const t=document.createElement("canvas");t.width=c.width;t.height=c.height;const x=t.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,t.width,t.height);x.drawImage(c,0,0);const a=document.createElement("a");a.download="whiteboard.png";a.href=t.toDataURL("image/png");a.click();};
  addEventListener("resize",fit);fit();
})();
/* ---- Timer ---- */
(function(){
  const d=document.getElementById("tdisp"),go=document.getElementById("tgo");
  let total=300,left=300,run=false,sw=false,last=0;
  const show=()=>{const s=Math.max(0,Math.round(sw?left:left));const m=Math.floor(s/60),x=s%60;d.textContent=`${String(m).padStart(2,"0")}:${String(x).padStart(2,"0")}`;d.style.color=!sw&&left<=0?"#e2523c":"";};
  function tick(t){if(!run)return;const dt=(t-last)/1000;last=t;left+=sw?dt:-dt;if(!sw&&left<=0){left=0;run=false;go.textContent="Start";beep();}show();requestAnimationFrame(tick);}
  function beep(){try{const a=new AudioContext(),o=a.createOscillator();o.frequency.value=880;o.connect(a.destination);o.start();setTimeout(()=>{o.stop();a.close();},600);}catch(e){}}
  go.onclick=()=>{run=!run;go.textContent=run?"Pause":"Start";if(run){last=performance.now();requestAnimationFrame(tick);}};
  document.getElementById("treset").onclick=()=>{run=false;go.textContent="Start";left=sw?0:total;show();};
  document.getElementById("tsw").onclick=e=>{sw=!sw;e.target.textContent=sw?"Countdown mode":"Stopwatch mode";run=false;go.textContent="Start";left=sw?0:total;show();};
  document.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{sw=false;document.getElementById("tsw").textContent="Stopwatch mode";total=left=+b.dataset.m*60;run=false;go.textContent="Start";show();});
  show();
})();
/* ---- Graph plotter ---- */
(function(){
  const c=document.getElementById("gp"),ctx=c.getContext("2d"),rd=document.getElementById("gread");
  const ids=["g1","g2","gx0","gx1","gy0","gy1"].map(i=>document.getElementById(i));
  function compile(src){
    let s=src.trim().toLowerCase(); if(!s) return null;
    if(!/^[0-9x+\-*/^().,\s a-z]*$/.test(s)) return null;
    s=s.replace(/(^|[(+\-*/^,])\s*-\s*/g,"$1(-1)*").replace(/\^/g,"**").replace(/(\d)\s*([a-z(])/g,"$1*$2").replace(/\)\s*([x(\d])/g,")*$1").replace(/x\s*\(/g,"x*(");
    s=s.replace(/\b(sin|cos|tan|sqrt|log|ln|abs|exp|pi|e)\b/g,m=>({ln:"Math.log",log:"Math.log10",pi:"Math.PI",e:"Math.E"}[m]||"Math."+m));
    if(/[a-wyz]/.test(s.replace(/Math\.[a-zA-Z0-9]+/g,""))) return null;
    try{const f=new Function("x","return "+s);f(1);return f;}catch(e){return null;}
  }
  function draw(mx){
    const d=devicePixelRatio||1,W=c.clientWidth,H=c.clientHeight;c.width=W*d;c.height=H*d;ctx.setTransform(d,0,0,d,0,0);
    let [x0,x1,y0,y1]=ids.slice(2).map(i=>+i.value);if(!(x1>x0))x1=x0+1;if(!(y1>y0))y1=y0+1;
    const X=x=>(x-x0)/(x1-x0)*W,Y=y=>H-(y-y0)/(y1-y0)*H;
    ctx.strokeStyle="#e3efe9";ctx.lineWidth=1;const st=Math.max(1,Math.round((x1-x0)/12));
    for(let x=Math.ceil(x0);x<=x1;x+=st){ctx.beginPath();ctx.moveTo(X(x),0);ctx.lineTo(X(x),H);ctx.stroke();}
    const sty=Math.max(1,Math.round((y1-y0)/12));for(let y=Math.ceil(y0);y<=y1;y+=sty){ctx.beginPath();ctx.moveTo(0,Y(y));ctx.lineTo(W,Y(y));ctx.stroke();}
    ctx.strokeStyle="#0f3d33";ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(0,Y(0));ctx.lineTo(W,Y(0));ctx.moveTo(X(0),0);ctx.lineTo(X(0),H);ctx.stroke();
    ctx.fillStyle="#5b6b66";ctx.font="11px Inter";for(let x=Math.ceil(x0);x<=x1;x+=st)if(x)ctx.fillText(x,X(x)+2,Math.min(H-3,Math.max(12,Y(0)+12)));for(let y=Math.ceil(y0);y<=y1;y+=sty)if(y)ctx.fillText(y,Math.min(W-20,Math.max(2,X(0)+3)),Y(y)-2);
    const fs=[[ids[0],"#ff6f59"],[ids[1],"#2f6fd6"]].map(([i,col])=>{const f=compile(i.value);i.style.background=i.value.trim()&&!f?"#ffe4de":"";return f&&[f,col];}).filter(Boolean);
    fs.forEach(([f,col])=>{ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.beginPath();let pen=false,py=0;for(let i=0;i<=W;i++){const x=x0+(x1-x0)*i/W,y=f(x);if(!isFinite(y)||Math.abs(Y(y)-py)>H&&pen){pen=false;}if(!isFinite(y)){continue;}pen?ctx.lineTo(i,Y(y)):ctx.moveTo(i,Y(y));pen=true;py=Y(y);}ctx.stroke();});
    if(mx!=null){const x=x0+(x1-x0)*mx/W;ctx.strokeStyle="rgba(0,0,0,.2)";ctx.beginPath();ctx.moveTo(mx,0);ctx.lineTo(mx,H);ctx.stroke();
      rd.textContent=`x = ${x.toFixed(2)}   `+fs.map(([f,col],k)=>{const y=f(x);if(isFinite(y)){ctx.fillStyle=col;ctx.beginPath();ctx.arc(mx,Y(y),4,0,7);ctx.fill();}return `y${k+1} = ${isFinite(y)?y.toFixed(3):"undefined"}`;}).join("   ");}
  }
  ids.forEach(i=>i.addEventListener("input",()=>draw()));
  c.addEventListener("pointermove",e=>draw(e.clientX-c.getBoundingClientRect().left));
  c.addEventListener("pointerleave",()=>draw());
  addEventListener("resize",()=>draw());draw();
})();
